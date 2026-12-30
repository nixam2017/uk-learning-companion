import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadModuleRegistry } from '../../public/core/registry.js';
import { createDefaultWorkspace, createProfileRecord, savePausedSession, updateProfileRecord } from '../../public/core/storage.js';
import { createEvaluationSession, submitEvaluationAnswer, buildGapReport } from '../../public/core/diagnostic.js';
import { renderHomeScreen, buildDailyMissionSpecs } from '../../public/core/ui/home.js';
import { renderExploreSubjectScreen } from '../../public/core/ui/explore_view.js';
import {
  buildParentMultiplicationChallenge,
  renderParentGateScreen,
  renderParentSubnav,
  renderParentHubScreen
} from '../../public/core/ui/parent_view.js';
import { renderEvaluateView } from '../../public/core/ui/evaluate_view.js';
import { renderPlannerView } from '../../public/core/ui/planner_view.js';
import { renderPrintView } from '../../public/core/ui/print_view.js';
import { renderSettingsView } from '../../public/core/ui/settings_view.js';
import { renderStageScreen, renderPracticeSummary, initQuestionInput } from '../../public/core/ui/stage.js';
import { findConceptLesson, renderLessonView } from '../../public/core/ui/lesson_view.js';
import { renderProfileSwitcherScreen, describePausedSession } from '../../public/core/ui/profile_view.js';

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

  const todayHTML = renderHomeScreen({
    workspace,
    profile,
    registry,
    homeArea: 'today'
  });
  assert.ok(todayHTML.includes('Ready for Today’s Adventure'));
  assert.ok(todayHTML.includes('Start Today’s Mission'));
  assert.ok(todayHTML.includes('Browse All Subjects'));

  const fallbackMission = buildDailyMissionSpecs({ ...workspace, upcomingTests: [] }, profile, registry);
  assert.equal(fallbackMission.specs.length, workspace.settings.sprintLength);

  const exploreHTML = renderHomeScreen({
    workspace,
    profile,
    registry,
    homeArea: 'explore'
  });
  assert.ok(exploreHTML.includes('Mathematics'));
  assert.ok(exploreHTML.includes('English SPaG'));
  assert.ok(exploreHTML.includes('Open Mathematics →'));

  const mathsSubjectHTML = renderExploreSubjectScreen({
    subjectId: 'maths',
    workspace,
    profile,
    registry
  });
  assert.ok(mathsSubjectHTML.includes('Mathematics Topics'));
  assert.ok(mathsSubjectHTML.includes('🌱 Easy'));
  assert.ok(mathsSubjectHTML.includes('⚡ Medium'));
  assert.ok(mathsSubjectHTML.includes('🏆 Challenge'));

  const ch = buildParentMultiplicationChallenge(1);
  assert.equal(ch.answer, ch.a * ch.b);
  assert.ok(ch.choices.includes(ch.answer));
  const gateHTML = renderParentGateScreen({ challenge: ch, wrongAttempt: true });
  assert.ok(gateHTML.includes('Grown-Ups Only'));
  assert.ok(gateHTML.includes(`What is ${ch.a} × ${ch.b}?`));
  assert.ok(gateHTML.includes('Almost!'));

  const subnavHTML = renderParentSubnav({ activeScreen: 'parent-hub', profile, workspace });
  assert.ok(subnavHTML.includes('lock-parent-btn'));
  assert.ok(subnavHTML.includes('theme-toggle-btn'));
  assert.ok(subnavHTML.includes('parent-profile-select'));

  const hubHTML = renderParentHubScreen({ workspace, profile, registry, lastGapReport: null });
  assert.ok(hubHTML.includes('Grown-Up Workbench'));
  assert.ok(hubHTML.includes('Random Evaluations'));
  assert.ok(hubHTML.includes('data-year-btn="year3"'));

  const session = createEvaluationSession({
    mode: 'pulse',
    scope: { yearGroup: 'year6', moduleIds: ['maths', 'english-spag'] },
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
  assert.ok(plannerHTML.includes('Statutory calendar milestone'));

  const printHTML = renderPrintView({
    registry,
    profile,
    printState: { moduleId: 'english-spag', topicId: null, rung: 'core', gapSpecs: null, items: [] }
  });
  assert.ok(printHTML.includes('Answer Key / Mark Scheme'));

  const settingsHTML = renderSettingsView({ workspace, profile, registry });
  assert.ok(settingsHTML.includes('Pluggable Subject Modules'));
  assert.ok(settingsHTML.includes('set-parent-gate'));
  assert.ok(settingsHTML.includes('data-year-btn="year3"'));
  assert.ok(settingsHTML.includes('edit-profile-form'));
  assert.ok(settingsHTML.includes('edit-profile-pin'));
  assert.ok(settingsHTML.includes('set-launch-picker'));
  assert.ok(settingsHTML.includes('delete-profile-btn'));

  const settingsConfirmHTML = renderSettingsView({
    workspace,
    profile,
    registry,
    settingsActionState: { confirmDeleteId: profile.id, confirmReset: true, savedNotice: 'Saved!' }
  });
  assert.ok(settingsConfirmHTML.includes('confirm-delete-profile-btn'));
  assert.ok(settingsConfirmHTML.includes('confirm-reset-profile-btn'));
  assert.ok(settingsConfirmHTML.includes('Saved!'));

  const freshWs = createDefaultWorkspace(new Date(Date.UTC(2026, 11, 27)));
  updateProfileRecord(freshWs, 'learner_1', { pin: '2468' });
  savePausedSession(freshWs, 'learner_1', {
    kind: 'practice',
    label: 'Light & Shadows',
    items: [{ id: '1' }, { id: '2' }, { id: '3' }],
    currentIdx: 1,
    outcomes: [{ correct: true }, null, null]
  });
  const pausedDesc = describePausedSession(freshWs.pausedSessionByProfile.learner_1);
  assert.equal(pausedDesc.title, 'Light & Shadows');
  assert.match(pausedDesc.progressText, /Question 2 of 3/);

  const profilesHTML = renderProfileSwitcherScreen({
    workspace: freshWs,
    activeProfile: freshWs.profiles[0],
    inSessionWarning: true
  });
  assert.ok(profilesHTML.includes('Who’s learning today?'));
  assert.ok(profilesHTML.includes('part-way through an activity'));
  assert.ok(profilesHTML.includes('Year 3 Explorer'));
  assert.ok(profilesHTML.includes('Year 6 Explorer'));
  assert.ok(profilesHTML.includes('Paused: Light &amp; Shadows'));
  assert.ok(profilesHTML.includes('data-resume-profile="learner_1"'));
  assert.ok(profilesHTML.includes('🔐 PIN'));
  assert.ok(profilesHTML.includes('data-switch-profile="learner_1"'));
  assert.ok(profilesHTML.includes('data-switch-profile="learner_2"'));
  assert.doesNotMatch(profilesHTML, /Print Sheet|Test Dates|Tier [123]|Stratified/);

  const pinPadHTML = renderProfileSwitcherScreen({
    workspace: freshWs,
    activeProfile: freshWs.profiles[1],
    pinPromptProfile: freshWs.profiles[0],
    pinEntry: '24',
    pinError: true
  });
  assert.ok(pinPadHTML.includes('Passcode Check'));
  assert.ok(pinPadHTML.includes('data-kid-pin-digit="7"'));
  assert.ok(pinPadHTML.includes('Almost!'));

  const todayResumeHTML = renderHomeScreen({
    workspace: freshWs,
    profile: freshWs.profiles[0],
    registry,
    homeArea: 'today'
  });
  assert.ok(todayResumeHTML.includes('Pick Up: Light &amp; Shadows'));
  assert.ok(todayResumeHTML.includes('id="resume-paused-btn"'));
  assert.ok(todayResumeHTML.includes('id="discard-paused-btn"'));

  const summaryHTML = renderPracticeSummary({
    stageState: { label: 'Mixed Test Prep', outcomes: [{ correct: true, usedHint: false, firstTry: true }], timerEnabled: false, parentUnlocked: false },
    registry
  });
  assert.ok(summaryHTML.includes('Session Complete'));
  assert.ok(summaryHTML.includes('Keep Exploring!'));
  assert.doesNotMatch(summaryHTML, /Try a Random Eval|Probe deeper gaps/);

  const parentSummaryHTML = renderPracticeSummary({
    stageState: { label: 'Mixed Test Prep', outcomes: [{ correct: true, usedHint: false, firstTry: true }], timerEnabled: false, parentUnlocked: true },
    registry
  });
  assert.ok(parentSummaryHTML.includes('View Gaps'));
  assert.ok(parentSummaryHTML.includes('Try a Random Eval'));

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

  // Verify Phase 2 Family Sync UI in Grown-Ups Settings & subnav (and absence in Kid Mode)
  const unlinkedSettingsHTML = renderSettingsView({
    workspace,
    profile,
    registry,
    syncConfig: { enabled: false, familyCode: '', endpoint: 'https://uk-learning-sync.samueltvsub.workers.dev' },
    syncStatus: { state: 'idle', error: '' }
  });
  assert.ok(unlinkedSettingsHTML.includes('Cross-Device Family Sync'));
  assert.ok(unlinkedSettingsHTML.includes('sync-create-btn'));
  assert.ok(unlinkedSettingsHTML.includes('sync-join-form'));

  const connectedCfg = {
    enabled: true,
    familyCode: 'OWL-ABCD-2345-6789',
    endpoint: 'https://uk-learning-sync.samueltvsub.workers.dev',
    revision: 2,
    lastSyncedAt: Date.now()
  };
  const connectedSettingsHTML = renderSettingsView({
    workspace,
    profile,
    registry,
    syncConfig: connectedCfg,
    syncStatus: { state: 'idle', revision: 2, lastSyncedAt: Date.now(), error: '' }
  });
  assert.ok(connectedSettingsHTML.includes('OWL-ABCD-2345-6789'));
  assert.ok(connectedSettingsHTML.includes('sync-now-btn'));
  assert.ok(connectedSettingsHTML.includes('sync-unlink-btn'));
  assert.ok(connectedSettingsHTML.includes('sync-delete-cloud-btn'));

  const syncedSubnavHTML = renderParentSubnav({
    activeScreen: 'parent-hub',
    profile,
    workspace,
    syncConfig: connectedCfg,
    syncStatus: { state: 'idle', lastSyncedAt: Date.now() }
  });
  assert.ok(syncedSubnavHTML.includes('Synced'));

  assert.ok(!todayHTML.includes('Cross-Device Family Sync'));
  assert.ok(!todayHTML.includes('OWL-ABCD-2345-6789'));
  assert.ok(!exploreHTML.includes('Cross-Device Family Sync'));

  // Sprint 04: Verify unambiguous "+ Add New Student" vs "Edit Selected Student" layout & feedback banners
  const dualStudentWs = createDefaultWorkspace(new Date(Date.UTC(2026, 11, 28)));
  const y3Kid = createProfileRecord(dualStudentWs, { name: 'Maya', yearGroup: 'year3', avatar: '🦋', pin: '1234' });
  const y6Kid = createProfileRecord(dualStudentWs, { name: 'Sam', yearGroup: 'year6', avatar: '🦁', pin: '5678' });
  const hardenedSettingsHTML = renderSettingsView({
    workspace: dualStudentWs,
    profile: y6Kid,
    registry,
    settingsActionState: {
      profileNotice: 'Added Sam (Year 6 SATs)! 4 learners saved.',
      profileError: 'Example warning check',
      editError: 'PIN warning check',
      savedNotice: 'Saved changes to Sam!'
    }
  });
  assert.ok(hardenedSettingsHTML.includes('+ Add New Student'));
  assert.ok(hardenedSettingsHTML.includes('new-profile-pin'));
  assert.ok(hardenedSettingsHTML.includes('Edit Selected Student:'));
  assert.ok(hardenedSettingsHTML.includes('Save Changes to Sam'));
  assert.ok(hardenedSettingsHTML.includes('Reset Sam’s Progress'));
  assert.ok(hardenedSettingsHTML.includes('Remove Sam'));
  assert.ok(hardenedSettingsHTML.includes('Maya'));
  assert.ok(hardenedSettingsHTML.includes('Added Sam (Year 6 SATs)!'));
  assert.ok(hardenedSettingsHTML.includes('Example warning check'));
  assert.ok(hardenedSettingsHTML.includes('PIN warning check'));
  assert.ok(hardenedSettingsHTML.includes('Saved changes to Sam!'));
  // Add section appears BEFORE Edit section so parents never mistakenly overwrite existing student when adding
  assert.ok(hardenedSettingsHTML.indexOf('add-profile-form') < hardenedSettingsHTML.indexOf('edit-profile-form'));
  // Both created profiles show in the roster
  assert.ok(hardenedSettingsHTML.includes(`data-switch-profile="${y3Kid.id}"`));
  assert.ok(hardenedSettingsHTML.includes(`data-switch-profile="${y6Kid.id}"`));

  // Spelling Test Studio UI in Explore -> English SPaG, Weekly School List in Settings, & Dictation/Diff in Stage
  dualStudentWs.customSpellingLists.year6 = {
    title: 'Friday Y6 List',
    words: ['accommodate', 'necessary', 'rhythm'],
    updatedAt: Date.now()
  };
  const spagExploreHTML = renderExploreSubjectScreen({
    subjectId: 'english-spag',
    workspace: dualStudentWs,
    profile: y6Kid,
    registry
  });
  assert.ok(spagExploreHTML.includes('Spelling Test Studio'));
  assert.ok(spagExploreHTML.includes('data-start-spelling="options"'));
  assert.ok(spagExploreHTML.includes('data-start-spelling="gap"'));
  assert.ok(spagExploreHTML.includes('data-start-spelling="dictation"'));
  assert.ok(spagExploreHTML.includes('data-start-spelling="proofread"'));
  assert.ok(spagExploreHTML.includes('data-start-spelling="mixed"'));
  assert.ok(spagExploreHTML.includes('data-start-spelling="sats-mock"'));
  assert.ok(spagExploreHTML.includes('Friday Y6 List'));

  const customListSettingsHTML = renderSettingsView({
    workspace: dualStudentWs,
    profile: y6Kid,
    registry
  });
  assert.ok(customListSettingsHTML.includes('custom-spelling-form'));
  assert.ok(customListSettingsHTML.includes('accommodate, necessary, rhythm'));

  const spellQ = registry.getModule('english-spag').generateQuestion({
    yearGroup: 'year6',
    spellingMode: 'dictation'
  });
  const spellStageHTML = renderStageScreen({
    stageState: {
      mode: 'practice',
      label: 'Spelling Test',
      items: [spellQ],
      currentIdx: 0,
      currentQuestion: spellQ,
      outcomes: [null],
      inputState: { typed: 'test' },
      submission: { text: 'test' },
      hintStep: 0,
      hintState: {},
      dockMode: 'numpad',
      feedback: {
        kind: 'warn',
        text: 'Not quite.',
        diff: [{ ch: 'a', status: 'match' }, { ch: 'm', status: 'missing' }]
      },
      solvedCurrent: false,
      wrongAttemptOnCurrent: true,
      timerEnabled: false,
      elapsedSeconds: 0,
      strokes: []
    },
    registry,
    settings: dualStudentWs.settings
  });
  assert.ok(spellStageHTML.includes('spell-diff-tile match'));
  assert.ok(spellStageHTML.includes('spell-diff-tile missing'));
  assert.ok(spellStageHTML.includes('Clear Word'));

  const spellSummaryHTML = renderPracticeSummary({
    stageState: {
      label: 'Mixed Spelling Test',
      items: [spellQ],
      outcomes: [{ correct: false, usedHint: false, firstTry: false }],
      timerEnabled: false
    },
    registry
  });
  assert.ok(spellSummaryHTML.includes('Words to Practise Again'));
  assert.ok(spellSummaryHTML.includes('retry-missed-spelling-btn'));
});
