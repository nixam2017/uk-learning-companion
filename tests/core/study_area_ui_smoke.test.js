import test from 'node:test';
import assert from 'node:assert/strict';

import mathsModule from '../../public/modules/maths/module.js';
import spagModule from '../../public/modules/english-spag/module.js';
import readingModule from '../../public/modules/english-reading/module.js';
import scienceModule from '../../public/modules/science/module.js';
import { CurriculumGraph } from '../../public/core/curriculum.js';
import { renderHomeScreen } from '../../public/core/ui/home.js';
import { renderEvaluateView } from '../../public/core/ui/evaluate_view.js';
import { renderSettingsView } from '../../public/core/ui/settings_view.js';
import { renderStageScreen } from '../../public/core/ui/stage.js';
import { createStandardInputState } from '../../public/core/ui/standard_renderers.js';
import { buildPrintableItems, renderPrintView } from '../../public/core/ui/print_view.js';
import { createDefaultWorkspace } from '../../public/core/storage.js';

test('Home, Evaluate, Settings, Stage, and Print separate Core Exam Prep vs Science Study Area cleanly', () => {
  const mods = [mathsModule, spagModule, readingModule, scienceModule];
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

  // 1. Default Core tab shows Exam Core (3) + Study Area switcher button, and keeps Science cards in Study tab
  const coreHomeHTML = renderHomeScreen({
    workspace: ws,
    profile: prof,
    registry,
    selectedModuleFilter: 'all',
    homeArea: 'core'
  });
  assert.match(coreHomeHTML, /Exam Core &amp; SATs \(3\)/);
  assert.match(coreHomeHTML, /Study Area \(1\)/);
  assert.match(coreHomeHTML, /Mathematics/);
  assert.doesNotMatch(coreHomeHTML, /Plants &amp; Water Transport/);

  // 2. Study Area tab shows Science Study cards without Exam SATs countdown pressure
  const studyHomeHTML = renderHomeScreen({
    workspace: ws,
    profile: prof,
    registry,
    selectedModuleFilter: 'all',
    homeArea: 'study'
  });
  assert.match(studyHomeHTML, /Broader Curriculum Study Area/);
  assert.match(studyHomeHTML, /Plants &amp; Water Transport/);
  assert.match(studyHomeHTML, /Quick Check: Science/);
  assert.doesNotMatch(studyHomeHTML, /Start Today’s Tailored Prep/);

  // 3. Evaluate view shows Core Domain Heatmap separately from Study Area Progress
  const evalHTML = renderEvaluateView({
    workspace: ws,
    profile: prof,
    registry,
    lastGapReport: null
  });
  assert.match(evalHTML, /Core Exam Content Domain Depth Heatmap/);
  assert.match(evalHTML, /Study Area Domain Progress/);
  assert.match(evalHTML, /Eval: Science/);

  // 4. Settings allows toggling Study modules on/off cleanly
  const settingsHTML = renderSettingsView({
    workspace: ws,
    profile: prof,
    registry
  });
  assert.match(settingsHTML, /data-toggle-module="science"/);
  assert.match(settingsHTML, /Show in Study Area on Home/);

  ws.settings.hiddenModules = ['science'];
  const hiddenHomeHTML = renderHomeScreen({
    workspace: ws,
    profile: prof,
    registry,
    selectedModuleFilter: 'all',
    homeArea: 'study'
  });
  assert.doesNotMatch(hiddenHomeHTML, /Plants &amp; Water Transport/);

  // 5. Stage Phase 1 Study-First Cover + Phase 2 Open-Book Science Check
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

  // 6. Shared-unit Science Print Worksheet includes illustrated Study Guide box above Q1..Q12
  const printState = {
    moduleId: 'science',
    topicId: 'sci_y6_circuits',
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
  assert.match(printHTML, /Circuit Symbols/);
  assert.match(printHTML, /<svg/);
  assert.match(printHTML, /<strong>1\.<\/strong>/);
  assert.doesNotMatch(printHTML, /undefined/);
});
