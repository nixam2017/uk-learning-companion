import test from 'node:test';
import assert from 'node:assert/strict';
import { CurriculumGraph } from '../../public/core/curriculum.js';
import {
  createEvaluationSession,
  submitEvaluationAnswer,
  buildGapReport,
  serializeEvaluationSession,
  deserializeEvaluationSession
} from '../../public/core/diagnostic.js';

function makeMultiSubjectFixtures() {
  const maths = {
    contractVersion: '1.0',
    id: 'maths',
    title: 'Mathematics',
    version: '1.0.0',
    supportedYears: ['year6'],
    getCurriculum() {
      return {
        topics: [],
        objectives: [
          {
            id: 'maths.year6.fractions.prereq',
            yearGroup: 'year6',
            domain: 'FDP',
            topicId: 'y6_fdp',
            title: 'Equivalent fractions recap',
            tiers: [1, 2, 3]
          },
          {
            id: 'maths.year6.fdp.unlike',
            yearGroup: 'year6',
            domain: 'FDP',
            topicId: 'y6_fdp',
            title: 'Unlike fractions',
            prerequisites: ['maths.year6.fractions.prereq'],
            tiers: [1, 2, 3]
          },
          {
            id: 'maths.year6.algebra.eq',
            yearGroup: 'year6',
            domain: 'Algebra',
            topicId: 'y6_algebra',
            title: '2-step equations',
            tiers: [1, 2, 3]
          }
        ]
      };
    },
    generateQuestion(req) {
      return {
        id: `q_${req.objectiveId}_t${req.tier}`,
        contentKey: `key_${req.objectiveId}_t${req.tier}`,
        moduleId: 'maths',
        objectiveId: req.objectiveId,
        yearGroup: 'year6',
        domain: req.objectiveId.includes('algebra') ? 'Algebra' : 'FDP',
        topicId: 't',
        tier: req.tier,
        patternTag: req.objectiveId,
        kind: 'numeric',
        interactionMode: 'numeric',
        marks: 1,
        expectedSeconds: 30,
        promptText: `${req.objectiveId} Tier ${req.tier}`,
        speechText: 'Solve',
        hints: ['h1', 'h2', 'h3'],
        payload: { answer: 42 }
      };
    },
    checkSubmission() {
      return { correct: true, marksAwarded: 1, maxMarks: 1, message: 'ok' };
    }
  };

  const spag = {
    contractVersion: '1.0',
    id: 'english-spag',
    title: 'SPaG',
    version: '1.0.0',
    supportedYears: ['year6'],
    getCurriculum() {
      return {
        topics: [],
        objectives: [
          {
            id: 'spag.year6.grammar.passive',
            yearGroup: 'year6',
            domain: 'Grammar',
            topicId: 'passive',
            title: 'Active & passive voice',
            tiers: [1, 2, 3]
          }
        ]
      };
    },
    generateQuestion(req) {
      return {
        id: `q_${req.objectiveId}_t${req.tier}`,
        moduleId: 'english-spag',
        objectiveId: req.objectiveId,
        yearGroup: 'year6',
        domain: 'Grammar',
        topicId: 'passive',
        tier: req.tier,
        patternTag: req.objectiveId,
        kind: 'mcq',
        interactionMode: 'mcq',
        marks: 1,
        expectedSeconds: 25,
        promptText: `SPaG Tier ${req.tier}`,
        speechText: 'SPaG',
        hints: ['h1', 'h2', 'h3'],
        payload: { options: [], answer: 'a' }
      };
    },
    checkSubmission() {
      return { correct: true, marksAwarded: 1, maxMarks: 1, message: 'ok' };
    }
  };

  const modules = new Map([['maths', maths], ['english-spag', spag]]);
  const graph = new CurriculumGraph([maths, spag]);
  return { graph, getModule: id => modules.get(id) };
}

test('random evaluation samples across domains, adapts depth on solo pass, steps down on miss, and builds gap report', () => {
  const { graph, getModule } = makeMultiSubjectFixtures();
  const session = createEvaluationSession({
    mode: 'deep',
    scope: { yearGroup: 'year6' },
    count: 5,
    curriculumGraph: graph,
    masteryMap: {},
    getModule,
    rng: () => 0.42
  });

  assert.equal(session.targetCount, 5);
  assert.ok(session.currentQuestion);

  let step = 0;
  let finished = false;
  let sawEscalationOrStepDown = false;

  while (!finished && step < 10) {
    const q = session.currentQuestion;
    if (q.adaptiveReason && (q.adaptiveReason.includes('Depth check') || q.adaptiveReason.includes('Prerequisite') || q.adaptiveReason.includes('Foundation'))) {
      sawEscalationOrStepDown = true;
    }

    // Simulate missing FDP unlike fractions (triggers prerequisite step-down) and passing Algebra/SPaG solo (triggers Tier 3 depth check)
    const isFdpUnlike = q.objectiveId === 'maths.year6.fdp.unlike';
    const res = submitEvaluationAnswer(
      session,
      {
        correct: !isFdpUnlike,
        usedHint: false,
        firstTry: !isFdpUnlike,
        durationMs: 8000
      },
      graph,
      getModule,
      () => 0.42
    );
    finished = res.finished;
    step += 1;
  }

  assert.equal(finished, true);
  assert.equal(session.responses.length, 5);
  assert.equal(sawEscalationOrStepDown, true, 'Expected adaptive depth escalation or prerequisite step-down during evaluation');

  const report = buildGapReport(session, graph);
  assert.equal(report.totalQuestions, 5);
  assert.ok(report.domainBreakdown.length >= 2, 'Expected multi-domain stratified coverage');
  assert.ok(report.remediationSpecs.length >= 1, 'Expected tailored remediation plan from diagnosed gap');
  assert.ok(session.seenContentKeys.size >= 5, 'Expected diagnostic session to track seenContentKeys for deduplication');
});

test('serializeEvaluationSession & deserializeEvaluationSession resume mid-evaluation across JSON roundtrip', () => {
  const { graph, getModule } = makeMultiSubjectFixtures();
  const session = createEvaluationSession({
    mode: 'pulse',
    scope: { yearGroup: 'year6' },
    count: 4,
    curriculumGraph: graph,
    masteryMap: {},
    getModule,
    rng: () => 0.3
  });

  const step1 = submitEvaluationAnswer(
    session,
    { correct: true, usedHint: false, firstTry: true, durationMs: 4000 },
    graph,
    getModule,
    () => 0.3
  );
  assert.equal(step1.finished, false);

  const rawJson = JSON.stringify(serializeEvaluationSession(step1.session));
  const resumed = deserializeEvaluationSession(JSON.parse(rawJson));
  assert.ok(resumed.probedKeys instanceof Set);
  assert.ok(resumed.seenContentKeys instanceof Set);
  assert.equal(resumed.currentIndex, 1);

  let fin = false;
  let guard = 0;
  while (!fin && guard < 10) {
    const r = submitEvaluationAnswer(
      resumed,
      { correct: true, usedHint: false, firstTry: true, durationMs: 4000 },
      graph,
      getModule,
      () => 0.3
    );
    fin = r.finished;
    guard += 1;
  }
  assert.equal(fin, true);
  assert.equal(resumed.responses.length, 4);
});
