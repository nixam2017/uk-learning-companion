import test from 'node:test';
import assert from 'node:assert/strict';

import mathsModule from '../../public/modules/maths/module.js';
import spagModule from '../../public/modules/english-spag/module.js';
import readingModule from '../../public/modules/english-reading/module.js';
import scienceModule from '../../public/modules/science/module.js';
import historyModule from '../../public/modules/history/module.js';
import geographyModule from '../../public/modules/geography/module.js';
import computingModule from '../../public/modules/computing/module.js';
import writingModule from '../../public/modules/english-writing/module.js';
import { CurriculumGraph } from '../../public/core/curriculum.js';
import { renderHomeScreen } from '../../public/core/ui/home.js';
import { renderStudySubjectScreen, renderStudyUnitScreen, buildStudyStepSpeechText } from '../../public/core/ui/study_view.js';
import { renderEvaluateView } from '../../public/core/ui/evaluate_view.js';
import { renderSettingsView } from '../../public/core/ui/settings_view.js';
import { renderStageScreen } from '../../public/core/ui/stage.js';
import { renderLessonView } from '../../public/core/ui/lesson_view.js';
import { createStandardInputState, renderStandardQuestion } from '../../public/core/ui/standard_renderers.js';
import { buildPrintableItems, renderPrintView } from '../../public/core/ui/print_view.js';
import { createDefaultWorkspace } from '../../public/core/storage.js';

test('3-Level Study Area UI, Core separation, Stage & Print work across all 5 Study Subjects', () => {
  const mods = [
    mathsModule,
    spagModule,
    readingModule,
    scienceModule,
    historyModule,
    geographyModule,
    computingModule,
    writingModule
  ];
  const byId = new Map(mods.map(m => [m.id, m]));
  const registry = {
    curriculum: new CurriculumGraph(mods),
    modules: mods,
    moduleEntries: new Map(mods.map(m => [m.id, { id: m.id, role: m.role || 'core', resolvedEntry: `./${m.id}/module.js` }])),
    getModule: id => byId.get(id) || null,
    getModuleRole: id => byId.get(id)?.role || 'core',
    listModules: () => mods
  };

  const ws = createDefaultWorkspace();
  const prof = ws.profiles[0];

  // 1. Default Today Home shows single 1-click Adventure Mission & Explore shortcut without topic walls
  const todayHomeHTML = renderHomeScreen({
    workspace: ws,
    profile: prof,
    registry,
    homeArea: 'today'
  });
  assert.match(todayHomeHTML, /Ready for Today’s Adventure/);
  assert.match(todayHomeHTML, /Start Today’s Mission/);
  assert.match(todayHomeHTML, /Browse All Subjects/);
  assert.doesNotMatch(todayHomeHTML, /Open History Topics/);

  // 2. Explore Subjects shows clean cards for all 3 Core + 5 Study subjects without parent clutter
  const exploreHomeHTML = renderHomeScreen({
    workspace: ws,
    profile: prof,
    registry,
    homeArea: 'explore'
  });
  assert.match(exploreHomeHTML, /Core Maths &amp; English/);
  assert.match(exploreHomeHTML, /Open Mathematics →/);
  assert.match(exploreHomeHTML, /Open English Reading →/);
  assert.match(exploreHomeHTML, /Open Science Topics →/);
  assert.match(exploreHomeHTML, /Open History Topics →/);
  assert.match(exploreHomeHTML, /Open Geography Topics →/);
  assert.match(exploreHomeHTML, /Open Computing Topics →/);
  assert.match(exploreHomeHTML, /Open English Writing Topics →/);
  assert.doesNotMatch(exploreHomeHTML, /Configure Study Subjects/);
  assert.doesNotMatch(exploreHomeHTML, /Plants &amp; Water Transport/);

  // 3. Study Area Level 2 Subject Page shows Sub-Topics, Visual Lessons, Explore & Easy/Medium/Challenge
  const historySubjectHTML = renderStudySubjectScreen({
    subjectId: 'history',
    workspace: ws,
    profile: prof,
    registry
  });
  assert.match(historySubjectHTML, /← All Subjects/);
  assert.match(historySubjectHTML, /Interactive Visual Lessons:/);
  assert.match(historySubjectHTML, /Stone Age to Iron Age/);
  assert.match(historySubjectHTML, /data-open-study-unit="hist_y3_romans"/);
  assert.match(historySubjectHTML, /Explore &amp; Learn →/);
  assert.match(historySubjectHTML, /🌱 Easy/);
  assert.match(historySubjectHTML, /⚡ Medium/);
  assert.match(historySubjectHTML, /🏆 Challenge/);

  // 4. Study Area Level 3 Interactive 4-Step Learning Book across all 4 steps
  for (const [stepIdx, expectedRe] of [
    [0, /Real-World Wonder/],
    [1, /Detailed Topic Breakdown/],
    [2, /Watch Out! Myth vs Truth/],
    [3, /Key Subject Vocabulary/]
  ]) {
    const unitHTML = renderStudyUnitScreen({
      moduleId: 'history',
      topicId: 'hist_y3_romans',
      studyUnitState: { stepIdx, miniAnswer: stepIdx === 2 ? 0 : null },
      registry
    });
    assert.match(unitHTML, expectedRe);
    if (stepIdx === 0) assert.match(unitHTML, /<svg/);
    if (stepIdx === 2) assert.match(unitHTML, /Interactive Quick Brain-Teaser/);
    if (stepIdx === 3) assert.match(unitHTML, /Ready to Check What Stuck\?/);
  }

  // 5. Evaluate view shows Core Domain Heatmap separately from Study Area Progress
  const evalHTML = renderEvaluateView({
    workspace: ws,
    profile: prof,
    registry,
    lastGapReport: null
  });
  assert.match(evalHTML, /Core Exam Content Domain Depth Heatmap/);
  assert.match(evalHTML, /Study Area Domain Progress/);
  assert.match(evalHTML, /Eval: History/);
  assert.match(evalHTML, /Eval: Geography/);
  assert.match(evalHTML, /Eval: Computing/);
  assert.match(evalHTML, /Eval: English Writing/);

  // 6. Settings allows toggling any Study module on/off cleanly
  const settingsHTML = renderSettingsView({
    workspace: ws,
    profile: prof,
    registry
  });
  assert.match(settingsHTML, /data-toggle-module="science"/);
  assert.match(settingsHTML, /data-toggle-module="history"/);
  assert.match(settingsHTML, /Show in Explore Subjects/);
  assert.match(settingsHTML, /set-parent-gate/);

  ws.settings.hiddenModules = ['history'];
  const hiddenHomeHTML = renderHomeScreen({
    workspace: ws,
    profile: prof,
    registry,
    homeArea: 'explore'
  });
  assert.doesNotMatch(hiddenHomeHTML, /Open History Topics/);
  assert.match(hiddenHomeHTML, /Open Geography Topics/);

  // 7. Stage Phase 1 Study-First Cover + Phase 2 Open-Book Study Check
  const sciQ = scienceModule.generateQuestion({
    yearGroup: 'year6',
    topicId: 'sci_y6_circuits',
    tier: 1
  });
  const sciCoverHTML = renderStageScreen({
    registry,
    settings: ws.settings,
    stageState: {
      mode: 'practice',
      label: 'Electricity & Circuits',
      items: [sciQ],
      currentIdx: 0,
      currentQuestion: sciQ,
      outcomes: [],
      inputState: createStandardInputState(),
      acknowledgedPassages: {},
      hidePassage: false,
      hintStep: 0,
      feedback: null,
      locked: false,
      questionStartedAt: Date.now()
    }
  });
  assert.match(sciCoverHTML, /read-first-card/);
  assert.match(sciCoverHTML, /<svg/);
  assert.match(sciCoverHTML, /I’ve Studied This — Start Questions/);
  assert.doesNotMatch(sciCoverHTML, /SATs Exam score/);
  assert.doesNotMatch(sciCoverHTML, /id="check-answer-btn"/);

  const sciOpenHTML = renderStageScreen({
    registry,
    settings: ws.settings,
    stageState: {
      mode: 'practice',
      label: 'Electricity & Circuits',
      items: [sciQ],
      currentIdx: 0,
      currentQuestion: sciQ,
      outcomes: [],
      inputState: createStandardInputState(),
      acknowledgedPassages: { [sciQ.studyCard.id]: true },
      hidePassage: false,
      hintStep: 0,
      feedback: null,
      locked: false,
      questionStartedAt: Date.now()
    }
  });
  assert.match(sciOpenHTML, /reading-stage-layout/);
  assert.match(sciOpenHTML, /passage-booklet/);
  assert.match(sciOpenHTML, /id="check-answer-btn"/);
  assert.match(sciOpenHTML, /id="toggle-passage-btn"/);
  assert.doesNotMatch(sciOpenHTML, /dock-scratch-panel/);

  // 8. Print Worksheet works across Geography & Science with illustrated Study Guide
  const printState = {
    moduleId: 'geography',
    topicId: 'geo_y6_maps_grids',
    rung: 'core',
    items: [],
    gapSpecs: null
  };
  printState.items = buildPrintableItems({ registry, printState, yearGroup: 'year6' });
  assert.equal(printState.items.length, 12);
  const printHTML = renderPrintView({
    registry,
    profile: prof,
    printState
  });
  assert.match(printHTML, /Ordnance Survey Maps/);
  assert.match(printHTML, /<svg/);
  assert.match(printHTML, /<strong>1\.<\/strong>/);
  assert.doesNotMatch(printHTML, /undefined/);

  // 9. Step-aware Study Read-Aloud & Zero unrendered markdown (** or `) across Study Books, Questions, Hints & Lessons
  const compUnit = computingModule.getStudyUnit('comp_y6_selection_vars');
  const stepSpeeches = [0, 1, 2, 3].map(idx => buildStudyStepSpeechText(compUnit, idx));
  assert.equal(new Set(stepSpeeches).size, 4, 'Each Study Book step should generate distinct speech text');
  assert.match(stepSpeeches[1], /Detailed Topic Breakdown/);
  assert.match(stepSpeeches[2], /Myth versus Truth/);
  assert.match(stepSpeeches[3], /Key Subject Vocabulary/);
  for (const speech of stepSpeeches) {
    assert.doesNotMatch(speech, /\*\*|`/);
  }

  for (const mod of [scienceModule, historyModule, geographyModule, computingModule, writingModule]) {
    for (const u of mod.getStudyUnits()) {
      for (const stepIdx of [0, 1, 2, 3]) {
        const bookHTML = renderStudyUnitScreen({
          moduleId: mod.id,
          topicId: u.topicId,
          studyUnitState: { stepIdx, miniAnswer: stepIdx === 2 ? 0 : null },
          registry
        });
        assert.doesNotMatch(bookHTML, /\*\*|`/, `Unrendered markdown in Study Book ${mod.id}/${u.topicId} step ${stepIdx}`);
      }
      for (const q of u.questions) {
        const fullQ = mod.generateQuestion({ yearGroup: u.yearGroup, topicId: u.topicId, tier: q.tier });
        const stageHTML = renderStageScreen({
          registry,
          settings: ws.settings,
          stageState: {
            mode: 'practice',
            label: u.title,
            items: [fullQ],
            currentIdx: 0,
            currentQuestion: fullQ,
            outcomes: [],
            inputState: createStandardInputState(),
            acknowledgedPassages: { [fullQ.studyCard.id]: true },
            hidePassage: false,
            hintStep: 3,
            feedback: { kind: 'warn', text: mod.checkSubmission(fullQ, {}).message },
            solvedCurrent: false,
            wrongAttemptOnCurrent: true,
            timerEnabled: false,
            elapsedSeconds: 0,
            strokes: []
          }
        });
        assert.doesNotMatch(stageHTML, /\*\*|`/, `Unrendered markdown in Study Stage ${mod.id}/${u.topicId}`);
        const qContainer = { innerHTML: '', querySelectorAll() { return []; }, querySelector() { return null; } };
        renderStandardQuestion(qContainer, { ...q, studyCard: u }, {
          getInputState: () => createStandardInputState(),
          setInputState() {},
          setSubmission() {},
          requestRender() {}
        });
        assert.doesNotMatch(qContainer.innerHTML, /\*\*|`/, `Unrendered markdown in Question ${mod.id}/${q.id}`);
      }
    }
    for (const yg of ['year3', 'year6']) {
      for (const lesson of mod.listConceptLessons(yg)) {
        for (let stepIdx = 0; stepIdx <= lesson.steps.length; stepIdx++) {
          const lessonHTML = renderLessonView({
            lessonState: { lesson, stepIdx, playing: false, tryInput: lesson.tryIt?.initialInput || {}, tryFeedback: null },
            registry,
            yearGroup: yg
          });
          assert.doesNotMatch(lessonHTML, /\*\*|`/, `Unrendered markdown in Lesson ${mod.id}/${lesson.id} step ${stepIdx}`);
        }
      }
    }
  }
});
