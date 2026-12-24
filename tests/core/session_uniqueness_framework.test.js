/**
 * End-to-End Session Flow & Uniqueness Verification Framework.
 * Walks every user flow (Topic Sprints, Random Evaluations, Test Prep Plans, Printable Sheets, Cross-Session History)
 * across all loaded modules, year groups, topics, and depth tiers to guarantee zero within-session repetitions.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { normalizeTier } from '../../public/core/contracts.js';
import { loadModuleRegistry } from '../../public/core/registry.js';
import { createEvaluationSession, submitEvaluationAnswer, buildGapReport } from '../../public/core/diagnostic.js';
import { getDefaultStatutoryTests, generateTodayPrepPlan } from '../../public/core/planner.js';
import { recordAttempt } from '../../public/core/mastery.js';
import { createDefaultWorkspace, pushRecentlySeen } from '../../public/core/storage.js';
import { buildPrintableItems } from '../../public/core/ui/print_view.js';

async function loadRealRegistry() {
  const publicDir = path.resolve(process.cwd(), 'public');
  const manifestJson = JSON.parse(await fs.readFile(path.join(publicDir, 'modules.json'), 'utf8'));
  return loadModuleRegistry({
    manifestUrl: './modules.json',
    baseUrl: pathToFileURL(path.join(publicDir, 'index.html')).href,
    fetcher: async () => ({ ok: true, json: async () => manifestJson }),
    importer: url => import(url)
  });
}

function buildQuestionSignature(q) {
  const p = q.payload || {};
  if (q.moduleId === 'english-spag') {
    return JSON.stringify({
      mode: q.interactionMode,
      prompt: q.promptText,
      parts: p.sentenceParts,
      tokens: p.tokens,
      word: p.word,
      opts: p.options
    });
  }
  if (q.moduleId === 'english-reading') {
    return JSON.stringify({
      passageId: q.passage?.id,
      mode: q.interactionMode,
      prompt: q.promptText,
      ans: p.answer ?? p.answerSentenceIndices ?? p.acceptedAnswers
    });
  }
  if (q.studyCard) {
    return JSON.stringify({
      moduleId: q.moduleId,
      studyId: q.studyCard?.id,
      mode: q.interactionMode,
      prompt: q.promptText,
      ans: p.answer ?? p.acceptedAnswers
    });
  }
  return JSON.stringify({
    kind: q.kind,
    prompt: q.promptText,
    ans: p.answer ?? p.target,
    deg: p.degrees,
    rot: p.baseRotation,
    lineKind: p.lineKind,
    cats: p.categories || p.labels,
    vals: p.values,
    slices: p.slices,
    hour: p.hour,
    min: p.minute,
    coins: (p.coins || []).map(c => c.label),
    startPoint: p.startPoint,
    given: p.given
  });
}

function assertNoDuplicatesInSession(questions, flowLabel) {
  const seenKeys = new Set();
  const seenSigs = new Set();
  questions.forEach((q, idx) => {
    assert.ok(q.contentKey, `${flowLabel} item #${idx + 1} missing contentKey`);
    assert.ok(q.objectiveId, `${flowLabel} item #${idx + 1} missing objectiveId`);
    assert.equal(q.hints.length, 3, `${flowLabel} item #${idx + 1} must have 3 progressive hints`);

    assert.equal(
      seenKeys.has(q.contentKey),
      false,
      `Duplicate contentKey in ${flowLabel} at #${idx + 1}: "${q.contentKey}"`
    );
    const sig = buildQuestionSignature(q);
    assert.equal(
      seenSigs.has(sig),
      false,
      `Duplicate question signature in ${flowLabel} at #${idx + 1}: ${sig}`
    );

    seenKeys.add(q.contentKey);
    seenSigs.add(sig);
  });
}

test('Flow 1: All Topic Sprints (count=10 across every module, year, topic & rung) produce 10 unique questions', async () => {
  const registry = await loadRealRegistry();
  const topics = registry.curriculum.getTopics();
  let totalSessions = 0;

  for (const topic of topics) {
    const mod = registry.getModule(topic.moduleId);
    for (const rung of topic.rungs) {
      const tier = normalizeTier(rung.id);
      const excludeKeys = new Set();
      const items = [];

      for (let i = 0; i < 10; i++) {
        const q = mod.generateQuestion({
          yearGroup: topic.yearGroup,
          topicId: topic.id,
          tier,
          excludeKeys
        });
        excludeKeys.add(q.contentKey || q.promptText);
        items.push(q);
      }

      assertNoDuplicatesInSession(items, `TopicSprint(${topic.moduleId}/${topic.yearGroup}/${topic.id}/${rung.id})`);
      totalSessions += 1;
    }
  }

  assert.ok(totalSessions >= 60, `Expected >= 60 topic-tier sessions verified, ran ${totalSessions}`);
});

test('Flow 2: Random Evaluations (Pulse 8q, Deep 14q, Mock 10q) produce zero repeated questions across all scopes', async () => {
  const registry = await loadRealRegistry();
  const tests = getDefaultStatutoryTests(new Date(Date.UTC(2026, 11, 19)));
  const scopes = [
    { label: 'all', filter: {} },
    { label: 'maths', filter: { moduleIds: ['maths'] } },
    { label: 'english-spag', filter: { moduleIds: ['english-spag'] } },
    { label: 'english-reading', filter: { moduleIds: ['english-reading'] } },
    { label: 'science', filter: { moduleIds: ['science'] } },
    { label: 'history', filter: { moduleIds: ['history'] } },
    { label: 'geography', filter: { moduleIds: ['geography'] } },
    { label: 'computing', filter: { moduleIds: ['computing'] } },
    { label: 'english-writing', filter: { moduleIds: ['english-writing'] } }
  ];

  for (const yearGroup of ['year3', 'year6']) {
    for (const s of scopes) {
      for (const mode of ['pulse', 'deep', 'mock']) {
        const session = createEvaluationSession({
          mode,
          scope: { yearGroup, ...s.filter },
          curriculumGraph: registry.curriculum,
          masteryMap: {},
          upcomingTests: tests,
          getModule: id => registry.getModule(id)
        });

        const served = [];
        let done = false;
        let turn = 0;

        while (!done) {
          const q = session.currentQuestion;
          assert.ok(q, `Expected currentQuestion on turn ${turn} (${yearGroup}/${s.label}/${mode})`);
          served.push(q);

          // Alternate solo passes and misses to exercise both depth escalation and prerequisite step-down
          const pass = turn % 3 !== 1;
          const res = submitEvaluationAnswer(
            session,
            { correct: pass, usedHint: false, firstTry: pass, durationMs: 7500 },
            registry.curriculum,
            id => registry.getModule(id)
          );
          done = res.finished;
          turn += 1;
        }

        assertNoDuplicatesInSession(served, `Evaluation(${yearGroup}/${s.label}/${mode})`);
        const report = buildGapReport(session, registry.curriculum);
        assert.equal(report.totalQuestions, served.length);
      }
    }
  }
});

test('Flow 3: Today Test Prep & Upcoming Test Blueprints produce zero repeated questions', async () => {
  const registry = await loadRealRegistry();
  const refDate = new Date(Date.UTC(2026, 11, 19));
  const tests = [
    ...getDefaultStatutoryTests(refDate),
    {
      id: 'custom_y3_all',
      title: 'Year 3 Mixed Half-Term Check',
      targetDate: '2027-02-10',
      yearGroup: 'year3',
      scope: { yearGroup: 'year3' },
      dailyTargetQuestions: 8
    },
    {
      id: 'custom_y6_all',
      title: 'Year 6 All-Subjects Mock',
      targetDate: '2027-04-20',
      yearGroup: 'year6',
      scope: { yearGroup: 'year6' },
      dailyTargetQuestions: 10
    }
  ];

  // Seed some critical/surface gaps so foundation & remediation paths also run
  let mastery = {};
  mastery = recordAttempt(mastery, { objectiveId: 'maths.year6.fdp.unlike_add_sub', tier: 2, correct: false, usedHint: false });
  mastery = recordAttempt(mastery, { objectiveId: 'spag.year6.spelling.statutory_y56', tier: 2, correct: false, usedHint: false });
  mastery = recordAttempt(mastery, { objectiveId: 'spag.year3.spelling.prefixes', tier: 1, correct: false, usedHint: false });

  for (const t of tests.filter(x => x.yearGroup === 'year3' || x.yearGroup === 'year6')) {
    const plan = generateTodayPrepPlan([t], registry.curriculum, mastery, {
      yearGroup: t.yearGroup,
      now: refDate.getTime(),
      count: t.dailyTargetQuestions || 8
    });
    assert.ok(plan && plan.specs.length > 0, `Expected prep plan for ${t.id}`);

    const seen = new Set();
    const items = [];
    for (const spec of plan.specs) {
      const mod = registry.getModule(spec.moduleId);
      const q = mod.generateQuestion({
        yearGroup: spec.yearGroup,
        objectiveId: spec.objectiveId,
        tier: spec.tier,
        excludeKeys: seen
      });
      seen.add(q.contentKey || q.promptText);
      items.push(q);
    }

    assertNoDuplicatesInSession(items, `TestPrep(${t.id})`);
  }
});

test('Flow 4: Printable 12-question Worksheets produce 12 unique questions across every topic & rung plus Gap Sheets', async () => {
  const registry = await loadRealRegistry();
  const topics = registry.curriculum.getTopics();

  for (const topic of topics) {
    for (const rung of topic.rungs) {
      const entries = buildPrintableItems({
        registry,
        yearGroup: topic.yearGroup,
        printState: {
          moduleId: topic.moduleId,
          topicId: topic.id,
          rung: rung.id,
          gapSpecs: null
        }
      });
      assert.equal(entries.length, 12);
      assertNoDuplicatesInSession(
        entries.map(e => e.q),
        `PrintSheet(${topic.moduleId}/${topic.yearGroup}/${topic.id}/${rung.id})`
      );
    }
  }

  // Also test cross-subject Gap Focus Sheet mode
  const gapEntries = buildPrintableItems({
    registry,
    yearGroup: 'year6',
    printState: {
      gapSpecs: [
        { moduleId: 'maths', objectiveId: 'maths.year6.fdp.unlike_add_sub', yearGroup: 'year6', tier: 2 },
        { moduleId: 'english-spag', objectiveId: 'spag.year6.spelling.statutory_y56', yearGroup: 'year6', tier: 3 },
        { moduleId: 'english-spag', objectiveId: 'spag.year6.punctuation.colons_semicolons', yearGroup: 'year6', tier: 2 }
      ]
    }
  });
  assert.equal(gapEntries.length, 12);
  assertNoDuplicatesInSession(gapEntries.map(e => e.q), 'PrintSheet(GapFocus)');
});

test('Flow 5: Cross-session rolling history prevents repeating questions across back-to-back sessions', async () => {
  const registry = await loadRealRegistry();
  const ws = createDefaultWorkspace();
  const pid = ws.activeProfileId;

  const targets = [
    { moduleId: 'english-spag', yearGroup: 'year3', topicId: 'spag_y3_spelling', tier: 1 },
    { moduleId: 'english-spag', yearGroup: 'year6', topicId: 'spag_y6_spelling', tier: 3 },
    { moduleId: 'english-reading', yearGroup: 'year3', topicId: 'reading_y3_fiction', tier: 1 },
    { moduleId: 'english-reading', yearGroup: 'year6', topicId: 'reading_y6_poetry', tier: 3 },
    { moduleId: 'science', yearGroup: 'year3', topicId: 'sci_y3_light', tier: 1 },
    { moduleId: 'science', yearGroup: 'year6', topicId: 'sci_y6_circuits', tier: 3 },
    { moduleId: 'history', yearGroup: 'year3', topicId: 'hist_y3_romans', tier: 1 },
    { moduleId: 'history', yearGroup: 'year6', topicId: 'hist_y6_greece', tier: 3 },
    { moduleId: 'geography', yearGroup: 'year3', topicId: 'geo_y3_water_rivers', tier: 1 },
    { moduleId: 'geography', yearGroup: 'year6', topicId: 'geo_y6_maps_grids', tier: 3 },
    { moduleId: 'computing', yearGroup: 'year3', topicId: 'comp_y3_algorithms', tier: 1 },
    { moduleId: 'computing', yearGroup: 'year6', topicId: 'comp_y6_selection_vars', tier: 3 },
    { moduleId: 'english-writing', yearGroup: 'year3', topicId: 'writ_y3_dialogue_openers', tier: 1 },
    { moduleId: 'english-writing', yearGroup: 'year6', topicId: 'writ_y6_atmosphere', tier: 3 },
    { moduleId: 'maths', yearGroup: 'year3', topicId: 'fractions', tier: 1 }
  ];

  for (const tgt of targets) {
    const mod = registry.getModule(tgt.moduleId);

    const runSprint = () => {
      const seen = new Set(ws.recentlySeenByProfile[pid] || []);
      const out = [];
      for (let i = 0; i < 6; i++) {
        const q = mod.generateQuestion({ ...tgt, excludeKeys: seen });
        seen.add(q.contentKey);
        out.push(q);
      }
      pushRecentlySeen(ws, pid, out.map(x => x.contentKey));
      return out;
    };

    const sprint1 = runSprint();
    const sprint2 = runSprint();
    assertNoDuplicatesInSession([...sprint1, ...sprint2], `CrossSession(${tgt.moduleId}/${tgt.topicId})`);
  }
});

test('Flow 6: Every individual curriculum objective across all modules (x all tiers) generates 10 unique items', async () => {
  const registry = await loadRealRegistry();
  const objectives = registry.curriculum.getObjectives();

  for (const obj of objectives) {
    const mod = registry.getModule(obj.moduleId);
    for (const tier of obj.tiers) {
      const seen = new Set();
      const items = [];
      for (let i = 0; i < 10; i++) {
        const q = mod.generateQuestion({
          yearGroup: obj.yearGroup,
          objectiveId: obj.id,
          tier,
          excludeKeys: seen
        });
        seen.add(q.contentKey || q.promptText);
        items.push(q);
      }
      assertNoDuplicatesInSession(items, `Objective(${obj.id}/tier=${tier})`);
    }
  }
});

