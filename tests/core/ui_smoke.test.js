import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadModuleRegistry } from '../../public/core/registry.js';
import { createDefaultWorkspace } from '../../public/core/storage.js';
import { createEvaluationSession, submitEvaluationAnswer, buildGapReport } from '../../public/core/diagnostic.js';
import { renderHomeScreen } from '../../public/core/ui/home.js';
import { renderEvaluateView } from '../../public/core/ui/evaluate_view.js';
import { renderPlannerView } from '../../public/core/ui/planner_view.js';
import { renderPrintView } from '../../public/core/ui/print_view.js';
import { renderSettingsView } from '../../public/core/ui/settings_view.js';
import { renderStageScreen, renderPracticeSummary, initQuestionInput } from '../../public/core/ui/stage.js';
import { findConceptLesson, renderLessonView } from '../../public/core/ui/lesson_view.js';

test('all core UI screens render cleanly across Maths and English SPaG modules', async () => {
  const publicDir = path.resolve(process.cwd(), 'public');
  const manifestJson = JSON.parse(await fs.readFile(path.join(publicDir, 'modules.json'), 'utf8'));
  const registry = await loadModuleRegistry({
    manifestUrl: './modules.json',
    baseUrl: pathToFileURL(path.join(publicDir, 'index.html')).href,
    fetcher: async () => ({ ok: true, json: async () => manifestJson }),
    importer: url => import(url)
  });

  const workspace = createDefaultWorkspace(new Date(Date.UTC(2026, 11, 19)));
  const profile = workspace.profiles[0];
  profile.yearGroup = 'year6';

  const homeHTML = renderHomeScreen({
    workspace,
    profile,
    registry,
    selectedModuleFilter: 'all'
  });
  assert.ok(homeHTML.includes('Mathematics'));
  assert.ok(homeHTML.includes('English SPaG'));
  assert.ok(homeHTML.includes('Random Evaluation'));

  const session = createEvaluationSession({
    mode: 'pulse',
    scope: { yearGroup: 'year6' },
    count: 4,
    curriculumGraph: registry.curriculum,
    masteryMap: {},
    upcomingTests: workspace.upcomingTests,
    getModule: id => registry.getModule(id)
  });

  const q = session.currentQuestion;
  const mod = registry.getModule(q.moduleId);
  const stageHTML = renderStageScreen({
    stageState: {
      mode: 'evaluation',
      evalSession: session,
      currentQuestion: q,
      outcomes: [null, null, null, null],
      inputState: initQuestionInput(q, mod, workspace.settings),
      hintStep: 1,
      hintState: { regrouped: false },
      dockMode: 'numpad',
      feedback: null,
      solvedCurrent: false,
      wrongAttemptOnCurrent: false,
      timerEnabled: true,
      elapsedSeconds: 12,
      strokes: []
    },
    registry,
    settings: workspace.settings
  });
  assert.ok(stageHTML.includes('module-question-mount'));
  assert.ok(stageHTML.includes('00:12'));

  let done = false;
  while (!done) {
    const res = submitEvaluationAnswer(session, { correct: false, usedHint: false, firstTry: false }, registry.curriculum, id => registry.getModule(id));
    done = res.finished;
  }
  const report = buildGapReport(session, registry.curriculum);

  const evalHTML = renderEvaluateView({ workspace, profile, registry, lastGapReport: report });
  assert.ok(evalHTML.includes('Depth &amp; Gap Analysis'));

  const plannerHTML = renderPlannerView({ workspace, profile, registry });
  assert.ok(plannerHTML.includes('KS2 SATs: Maths Paper 1'));

  const printHTML = renderPrintView({
    registry,
    profile,
    printState: { moduleId: 'english-spag', topicId: null, rung: 'core', gapSpecs: null, items: [] }
  });
  assert.ok(printHTML.includes('Answer Key / Mark Scheme'));

  const settingsHTML = renderSettingsView({ workspace, profile, registry });
  assert.ok(settingsHTML.includes('Pluggable Subject Modules'));

  const summaryHTML = renderPracticeSummary({
    stageState: { label: 'Mixed Test Prep', outcomes: [{ correct: true, usedHint: false, firstTry: true }], timerEnabled: false },
    registry
  });
  assert.ok(summaryHTML.includes('Session Complete'));

  // Verify wrong-answer stage exposes both Check Answer retry and Skip/Next button in Practice & Evaluation
  const wrongPracticeHTML = renderStageScreen({
    stageState: {
      mode: 'practice',
      items: [q, q],
      currentIdx: 0,
      currentQuestion: q,
      outcomes: [null, null],
      inputState: initQuestionInput(q, mod, workspace.settings),
      hintStep: 0,
      hintState: { regrouped: false },
      dockMode: 'numpad',
      feedback: { kind: 'warn', text: 'Not quite' },
      solvedCurrent: false,
      wrongAttemptOnCurrent: true,
      timerEnabled: false,
      elapsedSeconds: 0,
      strokes: []
    },
    registry,
    settings: workspace.settings
  });
  assert.ok(wrongPracticeHTML.includes('check-answer-btn'));
  assert.ok(wrongPracticeHTML.includes('skip-wrong-next-btn'));

  const wrongEvalHTML = renderStageScreen({
    stageState: {
      mode: 'evaluation',
      evalSession: session,
      currentQuestion: q,
      outcomes: [null, null, null, null],
      inputState: initQuestionInput(q, mod, workspace.settings),
      hintStep: 0,
      hintState: { regrouped: false },
      dockMode: 'numpad',
      feedback: { kind: 'warn', text: 'Not quite' },
      solvedCurrent: false,
      wrongAttemptOnCurrent: true,
      timerEnabled: false,
      elapsedSeconds: 0,
      strokes: []
    },
    registry,
    settings: workspace.settings
  });
  assert.ok(wrongEvalHTML.includes('check-answer-btn'));
  assert.ok(wrongEvalHTML.includes('skip-wrong-next-btn'));
  assert.ok(wrongEvalHTML.includes('Record Gap'));

  // Verify Concept Lesson screen & end-of-sprint/end-of-eval concept lesson pointers
  const lesson = findConceptLesson(registry, 'maths.year6.written.long_mult');
  assert.ok(lesson);
  const lessonHTML = renderLessonView({
    lessonState: { lesson, stepIdx: 0, playing: false, tryInput: {}, tryFeedback: null, returnScreen: 'evaluate' },
    registry,
    yearGroup: 'year6'
  });
  assert.ok(lessonHTML.includes('Why Long Multiplication Needs a 0 Placeholder'));
  assert.ok(lessonHTML.includes('<svg'));
  assert.ok(lessonHTML.includes('lesson-play-btn'));
  assert.ok(lessonHTML.includes('lesson-replay-btn'));
  assert.ok(lessonHTML.includes('anim-flow-pop'));

  const longMultQ = registry.getModule('maths').generateQuestion({ yearGroup: 'year6', objectiveId: 'maths.year6.written.long_mult', tier: 2 });
  const missedSummaryHTML = renderPracticeSummary({
    stageState: {
      label: 'Long Mult Sprint',
      items: [longMultQ],
      outcomes: [{ correct: false, usedHint: false, firstTry: false }],
      timerEnabled: false
    },
    registry
  });
  assert.ok(missedSummaryHTML.includes('Concepts Worth Reviewing'));
  assert.ok(missedSummaryHTML.includes('data-open-lesson="maths.year6.written.long_mult"'));
});
