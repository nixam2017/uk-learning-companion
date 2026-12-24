import test from 'node:test';
import assert from 'node:assert/strict';
import { CurriculumGraph } from '../../public/core/curriculum.js';
import { recordAttempt, computeMasteryScore, classifyGap } from '../../public/core/mastery.js';
import {
  getDefaultStatutoryTests,
  computeTestReadiness,
  generateTodayPrepPlan
} from '../../public/core/planner.js';

function makeTestCurriculum() {
  const mod = {
    contractVersion: '1.0',
    id: 'maths',
    title: 'Maths',
    version: '1.0.0',
    supportedYears: ['year3', 'year6'],
    getCurriculum() {
      return {
        topics: [],
        objectives: [
          {
            id: 'maths.year3.fractions.equiv',
            yearGroup: 'year3',
            domain: 'FDP',
            topicId: 'fractions',
            title: 'Equivalent fractions',
            tiers: [1, 2, 3]
          },
          {
            id: 'maths.year6.fdp.unlike',
            yearGroup: 'year6',
            domain: 'FDP',
            topicId: 'y6_fdp',
            title: 'Unlike fractions +/−',
            prerequisites: ['maths.year3.fractions.equiv'],
            examTags: ['ks2-sats-maths-p1'],
            tiers: [1, 2, 3]
          },
          {
            id: 'maths.year6.written.long_mult',
            yearGroup: 'year6',
            domain: 'Calculations',
            topicId: 'y6_written',
            title: 'Long multiplication',
            examTags: ['ks2-sats-maths-p1'],
            tiers: [1, 2, 3]
          }
        ]
      };
    },
    generateQuestion() {},
    checkSubmission() {}
  };
  return new CurriculumGraph([mod]);
}

test('mastery & gap classification distinguish surface fluency, prerequisite critical gaps, and staleness', () => {
  const graph = makeTestCurriculum();
  const now = Date.UTC(2026, 11, 19);
  let map = {};

  // Weak prerequisite (Year 3 equivalent fractions) + weak Year 6 unlike fractions
  map = recordAttempt(map, { objectiveId: 'maths.year3.fractions.equiv', tier: 1, correct: false, usedHint: false, timestamp: now });
  map = recordAttempt(map, { objectiveId: 'maths.year6.fdp.unlike', tier: 2, correct: false, usedHint: false, timestamp: now });

  const y6UnlikeObj = graph.getObjective('maths.year6.fdp.unlike');
  const critical = classifyGap(map['maths.year6.fdp.unlike'], y6UnlikeObj, graph, map, now);
  assert.equal(critical.status, 'critical_gap');
  assert.equal(critical.recommendedObjectiveId, 'maths.year3.fractions.equiv');

  // Surface fluency: Tier 1 solo passes cleanly, Tier 2/3 fail
  const longMultObj = graph.getObjective('maths.year6.written.long_mult');
  map = recordAttempt(map, { objectiveId: longMultObj.id, tier: 1, correct: true, usedHint: false, firstTry: true, timestamp: now });
  map = recordAttempt(map, { objectiveId: longMultObj.id, tier: 1, correct: true, usedHint: false, firstTry: true, timestamp: now });
  map = recordAttempt(map, { objectiveId: longMultObj.id, tier: 2, correct: false, usedHint: false, timestamp: now });

  const surface = classifyGap(map[longMultObj.id], longMultObj, graph, map, now);
  assert.equal(surface.status, 'surface_fluency');
  assert.equal(surface.recommendedTier, 2);

  // Stale review: secure 20 days ago becomes stale_review
  const oldTime = now - 20 * 86_400_000;
  let staleMap = {};
  staleMap = recordAttempt(staleMap, { objectiveId: longMultObj.id, tier: 2, correct: true, usedHint: false, firstTry: true, timestamp: oldTime });
  staleMap = recordAttempt(staleMap, { objectiveId: longMultObj.id, tier: 3, correct: true, usedHint: false, firstTry: true, timestamp: oldTime });
  const scoreInfo = computeMasteryScore(staleMap[longMultObj.id], now);
  assert.ok(scoreInfo.decayedScore < scoreInfo.rawScore);
  const staleGap = classifyGap(staleMap[longMultObj.id], longMultObj, graph, staleMap, now);
  assert.equal(staleGap.status, 'stale_review');
});

test('planner projects upcoming SATs dates and produces phase-aware daily prep plans', () => {
  const graph = makeTestCurriculum();
  const dec2026 = new Date(Date.UTC(2026, 11, 19));
  const presets = getDefaultStatutoryTests(dec2026);
  const p1 = presets.find(t => t.id === 'preset_ks2_sats_maths_p1');
  const readTue = presets.find(t => t.id === 'preset_ks2_sats_reading');
  assert.ok(p1);
  assert.ok(readTue);
  assert.ok(p1.targetDate.startsWith('2027-05-'), `Expected May 2027 SATs date, got ${p1.targetDate}`);
  assert.ok(readTue.targetDate.startsWith('2027-05-'), `Expected May 2027 Reading date, got ${readTue.targetDate}`);
  assert.equal(new Date(readTue.targetDate).getUTCDay(), 2, 'Reading SATs paper should sit on Tuesday');

  // Test taper phase (< 7 days out)
  const may2027Near = Date.UTC(2027, 4, 9);
  const customUrgent = {
    id: 'test_friday',
    title: 'Paper 1 Mock',
    targetDate: '2027-05-12',
    yearGroup: 'year6',
    scope: { yearGroup: 'year6', examTags: ['ks2-sats-maths-p1'] },
    dailyTargetQuestions: 4
  };

  let map = {};
  map = recordAttempt(map, { objectiveId: 'maths.year6.fdp.unlike', tier: 2, correct: false, usedHint: false, timestamp: may2027Near });
  const readiness = computeTestReadiness(customUrgent, graph, map, may2027Near);
  assert.equal(readiness.phase, 'taper');
  assert.equal(readiness.criticalGaps.length, 1);

  const plan = generateTodayPrepPlan([customUrgent], graph, map, { yearGroup: 'year6', now: may2027Near, count: 4 });
  assert.ok(plan);
  assert.equal(plan.timedPacing, true);
  assert.equal(plan.specs.length, 4);
});
