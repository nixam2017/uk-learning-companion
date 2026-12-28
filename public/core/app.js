/**
 * UK Primary Learning Companion — Core Application Entrypoint & State Orchestrator.
 */

import { normalizeTier } from './contracts.js';
import { loadModuleRegistry } from './registry.js';
import { recordAttempt, classifyGap } from './mastery.js';
import { createEvaluationSession, submitEvaluationAnswer, buildGapReport, serializeEvaluationSession, deserializeEvaluationSession } from './diagnostic.js';
import { generateTodayPrepPlan, computeTestReadiness } from './planner.js';
import {
  loadWorkspace,
  saveWorkspace,
  exportWorkspaceSnapshot,
  importWorkspaceSnapshot,
  createDefaultWorkspace,
  pushRecentlySeen,
  defaultAvatarForYear,
  normalizeKidPin,
  getPausedSession,
  savePausedSession,
  clearPausedSession,
  createProfileRecord,
  updateProfileRecord,
  deleteProfileRecord,
  switchActiveProfile
} from './storage.js';
import { platform } from './platform.js';
import { escapeHTML } from './ui/standard_renderers.js';
import { redrawScratchpad } from './ui/dock.js';
import {
  initQuestionInput,
  renderStageScreen,
  mountStageQuestion,
  renderPracticeSummary,
  speakCurrentQuestion,
  formatClockSeconds
} from './ui/stage.js';
import { renderHomeScreen, buildDailyMissionSpecs } from './ui/home.js';
import { renderProfileSwitcherScreen } from './ui/profile_view.js';
import { renderExploreSubjectScreen } from './ui/explore_view.js';
import {
  buildParentMultiplicationChallenge,
  renderParentGateScreen,
  renderParentSubnav,
  renderParentHubScreen
} from './ui/parent_view.js';
import { renderEvaluateView } from './ui/evaluate_view.js';
import { renderPlannerView } from './ui/planner_view.js';
import { buildPrintableItems, renderPrintView } from './ui/print_view.js';
import { renderSettingsView } from './ui/settings_view.js';
import { findConceptLesson, renderLessonView } from './ui/lesson_view.js';
import { renderStudySubjectScreen, renderStudyUnitScreen, buildStudyStepSpeechText } from './ui/study_view.js';

const PARENT_SCREENS = new Set(['parent-hub', 'evaluate', 'planner', 'print', 'settings']);

let workspace = null;
let registry = null;

const uiState = {
  screen: 'home', // 'home' | 'profiles' | 'explore-subject' | 'study-subject' | 'study-unit' | 'stage' | 'summary' | 'lesson' | 'parent-gate' | 'parent-hub' | 'evaluate' | 'planner' | 'print' | 'settings'
  homeArea: 'today', // 'today' | 'explore'
  profileReturnScreen: 'home',
  profileColdLaunch: false,
  pinPromptProfileId: null,
  pinPromptAction: 'switch',
  pinEntry: '',
  pinError: false,
  moduleFilter: 'all',
  exploreSubjectId: null,
  studySubjectId: null,
  parentUnlocked: false,
  parentGateWrong: false,
  parentGateChallenge: null,
  parentIntendedScreen: 'parent-hub',
  settingsActionState: {
    confirmDeleteId: null,
    confirmReset: false,
    savedNotice: ''
  },
  studyUnit: {
    moduleId: null,
    topicId: null,
    stepIdx: 0,
    miniAnswer: null
  },
  lastGapReport: null,
  timerHandle: null,
  lessonTimerHandle: null,
  lesson: {
    lesson: null,
    stepIdx: 0,
    playing: false,
    tryInput: {},
    tryFeedback: null,
    returnScreen: 'home'
  },
  stage: {
    mode: 'practice', // 'practice' | 'evaluation'
    label: '',
    items: [],
    currentIdx: 0,
    evalSession: null,
    currentQuestion: null,
    outcomes: [],
    inputState: {},
    submission: {},
    hintStep: 0,
    hintState: { regrouped: false },
    parallelAdded: 0,
    dockMode: 'numpad',
    acknowledgedPassages: {},
    hidePassage: false,
    feedback: null,
    solvedCurrent: false,
    wrongAttemptOnCurrent: false,
    questionStartedAt: 0,
    timerEnabled: false,
    elapsedSeconds: 0,
    strokes: []
  },
  print: {
    moduleId: 'maths',
    topicId: null,
    rung: 'core',
    gapSpecs: null,
    items: []
  }
};

function activeProfile() {
  return workspace.profiles.find(p => p.id === workspace.activeProfileId) || workspace.profiles[0];
}

function activeMastery() {
  const pid = activeProfile().id;
  if (!workspace.masteryByProfile[pid]) workspace.masteryByProfile[pid] = {};
  return workspace.masteryByProfile[pid];
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', workspace.settings.theme === 'dark' ? 'dark' : 'light');
  redrawScratchpad(uiState.stage.strokes);
}

function stopTimer() {
  if (uiState.timerHandle) {
    clearInterval(uiState.timerHandle);
    uiState.timerHandle = null;
  }
}

function startTimerIfEnabled() {
  stopTimer();
  uiState.stage.elapsedSeconds = 0;
  resumeTimerIfEnabled();
}

function resumeTimerIfEnabled() {
  stopTimer();
  if (!uiState.stage.timerEnabled) return;
  uiState.timerHandle = setInterval(() => {
    uiState.stage.elapsedSeconds += 1;
    const el = document.getElementById('sats-timer-readout');
    if (el) el.textContent = formatClockSeconds(uiState.stage.elapsedSeconds);
  }, 1000);
}

function persistWorkspace() {
  saveWorkspace(workspace).catch(() => {});
}

function resetDerivedProfileUiState() {
  stopTimer();
  stopLessonFlow();
  uiState.settingsActionState = { confirmDeleteId: null, confirmReset: false, savedNotice: '' };
  uiState.lastGapReport = null;
  uiState.exploreSubjectId = null;
  uiState.studySubjectId = null;
  uiState.studyUnit = {
    moduleId: null,
    topicId: null,
    stepIdx: 0,
    miniAnswer: null
  };
  uiState.lesson = {
    lesson: null,
    stepIdx: 0,
    playing: false,
    tryInput: {},
    tryFeedback: null,
    returnScreen: 'home'
  };
  uiState.stage = {
    ...uiState.stage,
    items: [],
    currentIdx: 0,
    evalSession: null,
    currentQuestion: null,
    outcomes: [],
    feedback: null,
    solvedCurrent: false,
    wrongAttemptOnCurrent: false,
    hintStep: 0,
    strokes: []
  };
  uiState.print.gapSpecs = null;
  uiState.print.topicId = null;
  uiState.print.items = [];
}

function isStageSessionActive() {
  if (!uiState.stage.currentQuestion) return false;
  if (uiState.stage.mode === 'evaluation') {
    return Boolean(uiState.stage.evalSession && !uiState.stage.evalSession.finishedAt);
  }
  return Array.isArray(uiState.stage.items) && uiState.stage.items.length > 0 && uiState.screen !== 'summary';
}

function buildPausedSnapshotFromUiState({ saveStudyUnit = false } = {}) {
  if (isStageSessionActive() && (uiState.screen === 'stage' || uiState.screen === 'profiles' || uiState.stage.outcomes.some(o => o !== null) || Object.keys(uiState.stage.acknowledgedPassages || {}).length > 0)) {
    const isEval = uiState.stage.mode === 'evaluation';
    return {
      kind: isEval ? 'evaluation' : 'practice',
      savedAt: Date.now(),
      label: uiState.stage.label || (isEval ? 'Progress Check' : 'Practice Mission'),
      returnScreen: uiState.stage.returnScreen || (isEval ? 'parent-hub' : 'home'),
      items: isEval ? [] : structuredClone(uiState.stage.items || []),
      currentIdx: uiState.stage.currentIdx || 0,
      evalSession: isEval ? serializeEvaluationSession(uiState.stage.evalSession) : null,
      outcomes: structuredClone(uiState.stage.outcomes || []),
      inputState: structuredClone(uiState.stage.inputState || {}),
      submission: structuredClone(uiState.stage.submission || {}),
      hintStep: uiState.stage.hintStep || 0,
      hintState: structuredClone(uiState.stage.hintState || { regrouped: false }),
      parallelAdded: uiState.stage.parallelAdded || 0,
      dockMode: uiState.stage.dockMode || 'numpad',
      acknowledgedPassages: structuredClone(uiState.stage.acknowledgedPassages || {}),
      hidePassage: Boolean(uiState.stage.hidePassage),
      feedback: uiState.stage.feedback ? { ...uiState.stage.feedback } : null,
      solvedCurrent: Boolean(uiState.stage.solvedCurrent),
      wrongAttemptOnCurrent: Boolean(uiState.stage.wrongAttemptOnCurrent),
      timerEnabled: Boolean(uiState.stage.timerEnabled),
      elapsedSeconds: uiState.stage.elapsedSeconds || 0
    };
  }
  if ((saveStudyUnit || uiState.screen === 'study-unit') && uiState.studyUnit?.moduleId && uiState.studyUnit?.topicId) {
    const mod = registry?.getModule(uiState.studyUnit.moduleId);
    const unit = mod && typeof mod.getStudyUnit === 'function' ? mod.getStudyUnit(uiState.studyUnit.topicId) : null;
    return {
      kind: 'study-unit',
      savedAt: Date.now(),
      moduleId: uiState.studyUnit.moduleId,
      topicId: uiState.studyUnit.topicId,
      stepIdx: uiState.studyUnit.stepIdx || 0,
      miniAnswer: uiState.studyUnit.miniAnswer ?? null,
      title: unit?.title || uiState.studyUnit.topicId
    };
  }
  return null;
}

function checkpointActiveProfileSession(opts = {}) {
  if (!workspace) return;
  const snap = buildPausedSnapshotFromUiState(opts);
  if (!snap) return;
  savePausedSession(workspace, activeProfile().id, snap);
  persistWorkspace();
}

function resumePausedSession(paused) {
  if (!paused || typeof paused !== 'object') return false;

  if (paused.kind === 'study-unit' && paused.moduleId && paused.topicId) {
    uiState.homeArea = 'explore';
    uiState.studySubjectId = paused.moduleId;
    uiState.studyUnit = {
      moduleId: paused.moduleId,
      topicId: paused.topicId,
      stepIdx: Math.max(0, Math.min(3, Number(paused.stepIdx) || 0)),
      miniAnswer: paused.miniAnswer ?? null
    };
    navigate('study-unit');
    return true;
  }

  if (paused.kind === 'evaluation' && paused.evalSession) {
    const evalSession = deserializeEvaluationSession(paused.evalSession);
    if (!evalSession || !evalSession.currentQuestion) {
      clearPausedSession(workspace, activeProfile().id);
      persistWorkspace();
      return false;
    }
    uiState.stage = {
      ...uiState.stage,
      mode: 'evaluation',
      label: paused.label || 'Progress Check',
      returnScreen: paused.returnScreen || 'parent-hub',
      items: [],
      currentIdx: evalSession.currentIndex || 0,
      evalSession,
      currentQuestion: evalSession.currentQuestion,
      outcomes: Array.isArray(paused.outcomes) ? structuredClone(paused.outcomes) : Array(evalSession.targetCount).fill(null),
      inputState: paused.inputState ? structuredClone(paused.inputState) : initQuestionInput(evalSession.currentQuestion, registry.getModule(evalSession.currentQuestion.moduleId), workspace.settings),
      submission: paused.submission ? structuredClone(paused.submission) : {},
      hintStep: paused.hintStep || 0,
      hintState: paused.hintState ? structuredClone(paused.hintState) : { regrouped: false },
      parallelAdded: 0,
      dockMode: paused.dockMode || 'numpad',
      acknowledgedPassages: structuredClone(paused.acknowledgedPassages || {}),
      hidePassage: Boolean(paused.hidePassage),
      feedback: paused.feedback ? { ...paused.feedback } : null,
      solvedCurrent: Boolean(paused.solvedCurrent),
      wrongAttemptOnCurrent: Boolean(paused.wrongAttemptOnCurrent),
      questionStartedAt: Date.now(),
      timerEnabled: Boolean(paused.timerEnabled),
      elapsedSeconds: Number(paused.elapsedSeconds) || 0,
      strokes: []
    };
    uiState.screen = 'stage';
    resumeTimerIfEnabled();
    render();
    return true;
  }

  if (paused.kind === 'practice' && Array.isArray(paused.items) && paused.items.length > 0) {
    const idx = Math.max(0, Math.min(paused.items.length - 1, Number(paused.currentIdx) || 0));
    const currentQ = paused.items[idx];
    if (!currentQ) return false;
    uiState.stage = {
      ...uiState.stage,
      mode: 'practice',
      label: paused.label || 'Practice Mission',
      returnScreen: paused.returnScreen || 'home',
      items: structuredClone(paused.items),
      currentIdx: idx,
      evalSession: null,
      currentQuestion: currentQ,
      outcomes: Array.isArray(paused.outcomes) ? structuredClone(paused.outcomes) : Array(paused.items.length).fill(null),
      inputState: paused.inputState ? structuredClone(paused.inputState) : initQuestionInput(currentQ, registry.getModule(currentQ.moduleId), workspace.settings),
      submission: paused.submission ? structuredClone(paused.submission) : {},
      hintStep: paused.hintStep || 0,
      hintState: paused.hintState ? structuredClone(paused.hintState) : { regrouped: false },
      parallelAdded: Number(paused.parallelAdded) || 0,
      dockMode: paused.dockMode || 'numpad',
      acknowledgedPassages: structuredClone(paused.acknowledgedPassages || {}),
      hidePassage: Boolean(paused.hidePassage),
      feedback: paused.feedback ? { ...paused.feedback } : null,
      solvedCurrent: Boolean(paused.solvedCurrent),
      wrongAttemptOnCurrent: Boolean(paused.wrongAttemptOnCurrent),
      questionStartedAt: Date.now(),
      timerEnabled: Boolean(paused.timerEnabled),
      elapsedSeconds: Number(paused.elapsedSeconds) || 0,
      strokes: []
    };
    uiState.screen = 'stage';
    resumeTimerIfEnabled();
    render();
    return true;
  }

  return false;
}

function stopLessonFlow() {
  if (uiState.lessonTimerHandle) {
    clearInterval(uiState.lessonTimerHandle);
    uiState.lessonTimerHandle = null;
  }
  uiState.lesson.playing = false;
}

function startLessonFlow() {
  stopLessonFlow();
  const stepsCount = uiState.lesson.lesson?.steps?.length || 0;
  if (stepsCount <= 1) return;
  if (uiState.lesson.stepIdx >= stepsCount - 1) {
    uiState.lesson.stepIdx = 0;
  }
  uiState.lesson.playing = true;
  render();
  uiState.lessonTimerHandle = setInterval(() => {
    const count = uiState.lesson.lesson?.steps?.length || 0;
    if (uiState.screen !== 'lesson' || uiState.lesson.stepIdx + 1 >= count) {
      stopLessonFlow();
      if (uiState.screen === 'lesson') render();
      return;
    }
    uiState.lesson.stepIdx += 1;
    uiState.lesson.tryFeedback = null;
    render();
  }, 3200);
}

function navigate(screen) {
  if (screen !== 'stage') {
    stopTimer();
    platform.stopSpeech();
  }
  if (screen !== 'lesson') {
    stopLessonFlow();
  }
  if (screen !== 'settings') {
    uiState.settingsActionState = { confirmDeleteId: null, confirmReset: false, savedNotice: '' };
  }
  uiState.screen = screen;
  if (screen === 'stage' && uiState.stage.timerEnabled && !uiState.timerHandle) {
    resumeTimerIfEnabled();
  }
  render();
}

function prepareCurrentQuestion(q) {
  const prevRefId = uiState.stage.currentQuestion?.passage?.id || uiState.stage.currentQuestion?.studyCard?.id;
  const nextRefId = q?.passage?.id || q?.studyCard?.id;
  if (prevRefId !== nextRefId) {
    uiState.stage.hidePassage = false;
  }
  const mod = q ? registry.getModule(q.moduleId) : null;
  uiState.stage.currentQuestion = q;
  uiState.stage.inputState = q ? initQuestionInput(q, mod, workspace.settings) : {};
  uiState.stage.submission = {};
  uiState.stage.hintStep = 0;
  uiState.stage.hintState = { regrouped: false };
  uiState.stage.feedback = null;
  uiState.stage.solvedCurrent = false;
  uiState.stage.wrongAttemptOnCurrent = false;
  uiState.stage.strokes = [];
  uiState.stage.questionStartedAt = Date.now();
}

function startPracticeSprint({ label, items, timerEnabled = false, preAcknowledgedIds = [] }) {
  if (!items.length) return;
  const ackMap = {};
  for (const id of preAcknowledgedIds) {
    if (id) ackMap[id] = true;
  }
  const prevReturn = uiState.screen === 'stage' ? uiState.stage.returnScreen : uiState.screen;
  uiState.stage = {
    ...uiState.stage,
    mode: 'practice',
    label,
    returnScreen: prevReturn || 'home',
    items,
    currentIdx: 0,
    evalSession: null,
    outcomes: Array(items.length).fill(null),
    parallelAdded: 0,
    dockMode: 'numpad',
    acknowledgedPassages: ackMap,
    hidePassage: false,
    timerEnabled: Boolean(timerEnabled)
  };
  prepareCurrentQuestion(items[0]);
  uiState.screen = 'stage';
  startTimerIfEnabled();
  checkpointActiveProfileSession();
  render();
  if ((workspace.settings.readAloud || items[0]?.interactionMode === 'spell-input') && !items[0]?.passage && !items[0]?.studyCard) {
    speakCurrentQuestion(items[0]);
  }
}

function activeRecentlySeen() {
  const pid = activeProfile().id;
  return workspace.recentlySeenByProfile?.[pid] || [];
}

function recordSeenKeys(keys) {
  pushRecentlySeen(workspace, activeProfile().id, keys);
}

function startEvaluationSession({ mode = 'pulse', scope = {}, count = null }) {
  const yg = activeProfile().yearGroup || 'year3';
  const evalScope = { yearGroup: yg, ...scope };
  const session = createEvaluationSession({
    mode,
    scope: evalScope,
    count,
    curriculumGraph: registry.curriculum,
    masteryMap: activeMastery(),
    upcomingTests: workspace.upcomingTests,
    recentKeys: activeRecentlySeen(),
    getModule: id => registry.getModule(id)
  });

  const prevReturn = uiState.screen === 'stage' ? uiState.stage.returnScreen : uiState.screen;
  uiState.stage = {
    ...uiState.stage,
    mode: 'evaluation',
    label: mode === 'deep' ? 'Deep Diagnostic' : mode === 'mock' ? 'Test Readiness Mock' : 'Quick Pulse Check',
    returnScreen: prevReturn || 'parent-hub',
    items: [],
    currentIdx: 0,
    evalSession: session,
    outcomes: Array(session.targetCount).fill(null),
    parallelAdded: 0,
    dockMode: 'numpad',
    acknowledgedPassages: {},
    hidePassage: false,
    timerEnabled: mode === 'mock' || (yg === 'year6' && workspace.settings.satsPacing)
  };
  prepareCurrentQuestion(session.currentQuestion);
  uiState.screen = 'stage';
  startTimerIfEnabled();
  checkpointActiveProfileSession();
  render();
  if ((workspace.settings.readAloud || session.currentQuestion?.interactionMode === 'spell-input') && !session.currentQuestion?.passage && !session.currentQuestion?.studyCard) {
    speakCurrentQuestion(session.currentQuestion);
  }
}

function buildItemsFromSpecs(specs) {
  const items = [];
  const seen = new Set(activeRecentlySeen());
  const passageByMod = {};
  for (const s of specs) {
    const mod = registry.getModule(s.moduleId);
    if (!mod) continue;
    const q = mod.generateQuestion({
      yearGroup: s.yearGroup,
      objectiveId: s.objectiveId,
      tier: s.tier || 2,
      preferredPassageId: passageByMod[s.moduleId] || null,
      excludeKeys: seen
    });
    const refId = q.passage?.id || q.studyCard?.id;
    if (refId && !passageByMod[s.moduleId]) passageByMod[s.moduleId] = refId;
    seen.add(q.contentKey || q.promptText);
    items.push(q);
  }
  return items;
}

function startTopicSprint(moduleId, topicId, rung, options = {}) {
  const mod = registry.getModule(moduleId);
  if (!mod) return;
  const yg = activeProfile().yearGroup || 'year3';
  const tier = normalizeTier(rung);
  const count = workspace.settings.sprintLength || 6;
  const seen = new Set(activeRecentlySeen());
  const items = [];
  let preferredPassageId = null;
  for (let i = 0; i < count; i++) {
    const q = mod.generateQuestion({
      yearGroup: yg,
      topicId,
      tier,
      preferredPassageId,
      excludeKeys: seen
    });
    const refId = q.passage?.id || q.studyCard?.id;
    if (refId && !preferredPassageId) preferredPassageId = refId;
    seen.add(q.contentKey || q.promptText);
    items.push(q);
  }
  const topicMeta = registry.curriculum.getTopic(moduleId, yg, topicId);
  startPracticeSprint({
    label: topicMeta?.title || mod.title,
    items,
    timerEnabled: yg === 'year6' && (workspace.settings.satsPacing || topicMeta?.paper?.includes('Paper 1')),
    preAcknowledgedIds: options.preAcknowledge && preferredPassageId ? [preferredPassageId] : []
  });
}

function resolveStageSubmission() {
  const q = uiState.stage.currentQuestion;
  const mod = q ? registry.getModule(q.moduleId) : null;
  if (!q || !mod) return {};
  if (q.interactionMode === 'custom' && typeof mod.buildSubmission === 'function') {
    return mod.buildSubmission(q, uiState.stage.inputState);
  }
  return uiState.stage.submission || uiState.stage.inputState;
}

function handleCheckAnswer() {
  const q = uiState.stage.currentQuestion;
  const mod = q ? registry.getModule(q.moduleId) : null;
  if (!q || !mod) return;

  const submission = resolveStageSubmission();
  const result = mod.checkSubmission(q, submission);
  const isEval = uiState.stage.mode === 'evaluation';
  const isMock = isEval && uiState.stage.evalSession?.mode === 'mock';
  const idx = isEval ? uiState.stage.evalSession.currentIndex : uiState.stage.currentIdx;

  if (result.correct) {
    const usedHint = uiState.stage.hintStep > 0;
    const firstTry = !uiState.stage.wrongAttemptOnCurrent;
    const durationMs = Date.now() - (uiState.stage.questionStartedAt || Date.now());
    const outcome = {
      correct: true,
      marksAwarded: result.marksAwarded ?? (q.marks || 1),
      maxMarks: result.maxMarks ?? (q.marks || 1),
      usedHint,
      firstTry,
      durationMs,
      misconceptionTag: null
    };

    if (!uiState.stage.outcomes[idx]) {
      uiState.stage.outcomes[idx] = outcome;
      if (!isEval) {
        workspace.masteryByProfile[activeProfile().id] = recordAttempt(activeMastery(), {
          objectiveId: q.objectiveId,
          tier: q.tier,
          ...outcome,
          timestamp: Date.now()
        });
        persistWorkspace();
      }
    }
    uiState.stage.solvedCurrent = true;
    uiState.stage.feedback = { kind: 'ok', text: result.message };
  } else {
    uiState.stage.wrongAttemptOnCurrent = true;
    if (isMock) {
      // Exam mock grades once per item and lets learner continue
      uiState.stage.outcomes[idx] = {
        correct: false,
        marksAwarded: result.marksAwarded ?? 0,
        maxMarks: result.maxMarks ?? (q.marks || 1),
        usedHint: false,
        firstTry: false,
        durationMs: Date.now() - (uiState.stage.questionStartedAt || Date.now()),
        misconceptionTag: result.misconceptionTag || null
      };
      uiState.stage.solvedCurrent = true;
    }
    uiState.stage.feedback = { kind: 'warn', text: result.message };
  }
  checkpointActiveProfileSession();
  render();
}

function handleNextStageItem(forceMissed = false) {
  if (uiState.stage.mode === 'evaluation') {
    const session = uiState.stage.evalSession;
    const idx = session.currentIndex;
    const q = uiState.stage.currentQuestion;
    const existingOutcome = uiState.stage.outcomes[idx];

    const finalOutcome = (!forceMissed && existingOutcome)
      ? existingOutcome
      : {
          correct: false,
          marksAwarded: 0,
          maxMarks: q?.marks || 1,
          usedHint: uiState.stage.hintStep > 0,
          firstTry: false,
          durationMs: Date.now() - (uiState.stage.questionStartedAt || Date.now()),
          misconceptionTag: 'skipped_or_missed'
        };

    if (!uiState.stage.outcomes[idx]) {
      uiState.stage.outcomes[idx] = finalOutcome;
    }

    const res = submitEvaluationAnswer(
      session,
      finalOutcome,
      registry.curriculum,
      id => registry.getModule(id)
    );

    if (res.finished) {
      stopTimer();
      workspace.masteryByProfile[activeProfile().id] = session.masterySnapshot;
      recordSeenKeys(session.responses.map(r => r.question?.contentKey || r.question?.promptText));
      const report = buildGapReport(session, registry.curriculum, session.masterySnapshot);
      uiState.lastGapReport = report;
      const hist = workspace.evaluationHistoryByProfile[activeProfile().id] || [];
      hist.unshift({
        id: report.sessionId,
        at: Date.now(),
        mode: report.mode,
        totalQuestions: report.totalQuestions,
        soloPct: report.soloPct,
        criticalGaps: report.criticalGaps.length
      });
      workspace.evaluationHistoryByProfile[activeProfile().id] = hist.slice(0, 20);
      clearPausedSession(workspace, activeProfile().id);
      persistWorkspace();
      uiState.screen = 'evaluate';
      render();
      return;
    }

    prepareCurrentQuestion(res.session.currentQuestion);
    checkpointActiveProfileSession();
    render();
    if (workspace.settings.readAloud || res.session.currentQuestion?.interactionMode === 'spell-input') {
      speakCurrentQuestion(res.session.currentQuestion);
    }
    return;
  }

  // Practice Sprint mode
  const q = uiState.stage.currentQuestion;
  const idx = uiState.stage.currentIdx;
  if (forceMissed && q && !uiState.stage.outcomes[idx]) {
    const missedOutcome = {
      correct: false,
      marksAwarded: 0,
      maxMarks: q.marks || 1,
      usedHint: uiState.stage.hintStep > 0,
      firstTry: false,
      durationMs: Date.now() - (uiState.stage.questionStartedAt || Date.now()),
      misconceptionTag: 'skipped_or_missed'
    };
    uiState.stage.outcomes[idx] = missedOutcome;
    workspace.masteryByProfile[activeProfile().id] = recordAttempt(activeMastery(), {
      objectiveId: q.objectiveId,
      tier: q.tier,
      ...missedOutcome,
      timestamp: Date.now()
    });
    persistWorkspace();
  }

  if (uiState.stage.currentIdx + 1 < uiState.stage.items.length) {
    uiState.stage.currentIdx += 1;
    prepareCurrentQuestion(uiState.stage.items[uiState.stage.currentIdx]);
    checkpointActiveProfileSession();
    render();
    if (workspace.settings.readAloud || uiState.stage.currentQuestion?.interactionMode === 'spell-input') {
      speakCurrentQuestion(uiState.stage.currentQuestion);
    }
  } else {
    stopTimer();
    recordSeenKeys(uiState.stage.items.map(it => it.contentKey || it.promptText));
    const outcomes = uiState.stage.outcomes.filter(Boolean);
    const solo = outcomes.filter(o => o.correct && !o.usedHint && o.firstTry !== false).length;
    const hinted = outcomes.length - solo;
    const hist = workspace.sprintHistoryByProfile[activeProfile().id] || [];
    hist.unshift({
      at: Date.now(),
      year: activeProfile().yearGroup,
      total: uiState.stage.items.length,
      solo,
      hinted,
      seconds: uiState.stage.timerEnabled ? uiState.stage.elapsedSeconds : null
    });
    workspace.sprintHistoryByProfile[activeProfile().id] = hist.slice(0, 25);
    clearPausedSession(workspace, activeProfile().id);
    persistWorkspace();
    uiState.screen = 'summary';
    render();
  }
}

function handlePadKey(digit) {
  const q = uiState.stage.currentQuestion;
  const mod = q ? registry.getModule(q.moduleId) : null;
  if (!q || !q.usesNumpad) return;
  uiState.stage.feedback = null;

  if (q.interactionMode === 'custom' && typeof mod?.handleNumpadKey === 'function') {
    uiState.stage.inputState = mod.handleNumpadKey(q, uiState.stage.inputState, digit, workspace.settings);
  } else {
    const cur = uiState.stage.inputState.value || '';
    if (cur.length < 8) uiState.stage.inputState.value = cur + digit;
  }
  render();
}

function handleBackspace() {
  const q = uiState.stage.currentQuestion;
  const mod = q ? registry.getModule(q.moduleId) : null;
  if (!q || !q.usesNumpad) return;
  uiState.stage.feedback = null;

  if (q.interactionMode === 'custom' && typeof mod?.handleNumpadBackspace === 'function') {
    uiState.stage.inputState = mod.handleNumpadBackspace(q, uiState.stage.inputState, workspace.settings);
  } else {
    uiState.stage.inputState.value = (uiState.stage.inputState.value || '').slice(0, -1);
  }
  render();
}

function handleAdvanceHint() {
  const q = uiState.stage.currentQuestion;
  if (!q) return;
  if (uiState.stage.hintStep < q.hints.length) {
    uiState.stage.hintStep += 1;
  }
  if (
    uiState.stage.mode === 'practice' &&
    uiState.stage.hintStep === 3 &&
    uiState.stage.parallelAdded < 2 &&
    !q.isRetry
  ) {
    const mod = registry.getModule(q.moduleId);
    if (mod) {
      const seenInSprint = new Set([
        ...activeRecentlySeen(),
        ...uiState.stage.items.map(it => it.contentKey || it.promptText)
      ]);
      const retry = mod.generateQuestion({
        yearGroup: q.yearGroup,
        topicId: q.topicId,
        objectiveId: q.objectiveId,
        tier: q.tier,
        patternTag: q.patternTag,
        excludeKeys: seenInSprint
      });
      retry.isRetry = true;
      uiState.stage.items.push(retry);
      uiState.stage.outcomes.push(null);
      uiState.stage.parallelAdded += 1;
    }
  }
  checkpointActiveProfileSession();
  render();
}

function openGrownUpScreen(targetScreen = 'parent-hub') {
  if (workspace.settings.parentGate === false || uiState.parentUnlocked) {
    uiState.parentUnlocked = true;
    uiState.parentGateWrong = false;
    navigate(targetScreen);
    return;
  }
  uiState.parentIntendedScreen = targetScreen;
  uiState.parentGateWrong = false;
  uiState.parentGateChallenge = buildParentMultiplicationChallenge();
  navigate('parent-gate');
}

function renderTopbar() {
  const prof = activeProfile();
  const yg = prof.yearGroup || 'year3';

  if (PARENT_SCREENS.has(uiState.screen)) {
    return renderParentSubnav({ activeScreen: uiState.screen, profile: prof, workspace });
  }

  if (uiState.screen === 'parent-gate') {
    return `
      <header class="card topbar no-print">
        <div>
          <div class="brand-title">🦉 UK Primary Learning Companion</div>
          <div class="brand-sub">Grown-Up Verification</div>
        </div>
      </header>
    `;
  }

  const mm = activeMastery();
  const stars = Object.values(mm).reduce((sum, m) => sum + (m?.firstTrySoloCount || 0), 0);
  const avatar = prof.avatar || defaultAvatarForYear(yg);
  const profileCount = workspace.profiles?.length || 1;
  const onToday = uiState.screen === 'home' && uiState.homeArea === 'today';
  const onExplore = (uiState.screen === 'home' && uiState.homeArea === 'explore') ||
    uiState.screen === 'explore-subject' ||
    uiState.screen === 'study-subject' ||
    uiState.screen === 'study-unit';

  return `
    <header class="card topbar no-print">
      <button
        type="button"
        class="kid-identity-btn ${uiState.screen === 'profiles' ? 'kid-identity-active' : ''}"
        id="open-profile-switcher-btn"
        aria-label="Switch learner profile (currently ${escapeHTML(prof.name)}, ${yg === 'year6' ? 'Year 6' : 'Year 3'})"
      >
        <span class="kid-avatar-badge" aria-hidden="true">${escapeHTML(avatar)}</span>
        <span class="kid-identity-text">
          <span class="brand-title">${escapeHTML(prof.name)}’s Space <span aria-hidden="true" style="font-size:0.85em;opacity:0.75;">▾</span></span>
          <span class="brand-sub" style="display:block;">${yg === 'year6' ? 'Year 6' : 'Year 3'} · ⭐ ${stars} Stars${profileCount > 1 ? ' · Tap to switch' : ''}</span>
        </span>
      </button>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <button type="button" class="btn btn-sm ${onToday ? 'btn-primary' : ''}" data-kid-nav="today">🎯 Today</button>
        <button type="button" class="btn btn-sm ${onExplore ? 'btn-primary' : ''}" data-kid-nav="explore">🗺️ Explore</button>
        <button type="button" class="btn btn-sm" id="open-grownups-btn">
          ${uiState.parentUnlocked ? '🔓 Grown-Ups' : '🔒 Grown-Ups'}
        </button>
      </div>
    </header>
  `;
}

function render() {
  const root = document.getElementById('app');
  if (!root || !registry || !workspace) return;

  const prof = activeProfile();
  let body = '';

  if (uiState.screen === 'home') {
    body = renderHomeScreen({
      workspace,
      profile: prof,
      registry,
      selectedModuleFilter: uiState.moduleFilter,
      homeArea: uiState.homeArea
    });
  } else if (uiState.screen === 'profiles') {
    const inMidQuiz = uiState.profileReturnScreen === 'stage' &&
      Array.isArray(uiState.stage.items) &&
      uiState.stage.items.length > 0 &&
      uiState.stage.outcomes.some(o => o === null);
    const pinPromptProfile = uiState.pinPromptProfileId
      ? (workspace.profiles || []).find(p => p.id === uiState.pinPromptProfileId) || null
      : null;
    body = renderProfileSwitcherScreen({
      workspace,
      activeProfile: prof,
      inSessionWarning: inMidQuiz,
      pinPromptProfile,
      pinEntry: uiState.pinEntry,
      pinError: uiState.pinError,
      isColdLaunch: uiState.profileColdLaunch
    });
  } else if (uiState.screen === 'explore-subject') {
    body = renderExploreSubjectScreen({
      subjectId: uiState.exploreSubjectId,
      workspace,
      profile: prof,
      registry
    });
  } else if (uiState.screen === 'study-subject') {
    body = renderStudySubjectScreen({
      subjectId: uiState.studySubjectId,
      workspace,
      profile: prof,
      registry,
      parentUnlocked: uiState.parentUnlocked
    });
  } else if (uiState.screen === 'study-unit') {
    body = renderStudyUnitScreen({
      moduleId: uiState.studyUnit.moduleId,
      topicId: uiState.studyUnit.topicId,
      studyUnitState: uiState.studyUnit,
      registry,
      parentUnlocked: uiState.parentUnlocked
    });
  } else if (uiState.screen === 'parent-gate') {
    body = renderParentGateScreen({
      challenge: uiState.parentGateChallenge,
      wrongAttempt: uiState.parentGateWrong
    });
  } else if (uiState.screen === 'parent-hub') {
    body = renderParentHubScreen({
      workspace,
      profile: prof,
      registry,
      lastGapReport: uiState.lastGapReport
    });
  } else if (uiState.screen === 'stage') {
    body = renderStageScreen({
      stageState: uiState.stage,
      registry,
      settings: workspace.settings
    });
  } else if (uiState.screen === 'summary') {
    body = renderPracticeSummary({
      stageState: { ...uiState.stage, parentUnlocked: uiState.parentUnlocked },
      registry
    });
  } else if (uiState.screen === 'evaluate') {
    body = renderEvaluateView({
      workspace,
      profile: prof,
      registry,
      lastGapReport: uiState.lastGapReport
    });
  } else if (uiState.screen === 'planner') {
    body = renderPlannerView({
      workspace,
      profile: prof,
      registry
    });
  } else if (uiState.screen === 'print') {
    body = renderPrintView({
      registry,
      profile: prof,
      printState: uiState.print
    });
  } else if (uiState.screen === 'settings') {
    body = renderSettingsView({
      workspace,
      profile: prof,
      registry,
      settingsActionState: uiState.settingsActionState
    });
  } else if (uiState.screen === 'lesson') {
    body = renderLessonView({
      lessonState: uiState.lesson,
      registry,
      yearGroup: prof.yearGroup || 'year3'
    });
  }

  root.innerHTML = `${renderTopbar()}<main>${body}</main>`;

  if (uiState.screen === 'stage') {
    mountStageQuestion({
      stageState: uiState.stage,
      registry,
      settings: workspace.settings,
      onRender: render
    });
  }

  bindEvents();
}

function bindEvents() {
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.onclick = () => {
      const target = el.dataset.nav;
      if (target === 'print') {
        uiState.print.gapSpecs = null;
        uiState.print.items = [];
      }
      if (PARENT_SCREENS.has(target)) {
        openGrownUpScreen(target);
      } else {
        if (target === 'home') {
          uiState.parentUnlocked = false;
          uiState.homeArea = 'today';
        }
        navigate(target);
      }
    };
  });

  const openProfileBtn = document.getElementById('open-profile-switcher-btn');
  if (openProfileBtn) {
    openProfileBtn.onclick = () => {
      uiState.parentUnlocked = false;
      uiState.pinPromptProfileId = null;
      uiState.pinEntry = '';
      uiState.pinError = false;
      uiState.profileColdLaunch = false;
      checkpointActiveProfileSession({ saveStudyUnit: true });
      if (uiState.screen !== 'profiles') {
        uiState.profileReturnScreen = uiState.screen;
      }
      navigate('profiles');
    };
  }

  const profilesBackBtn = document.getElementById('profiles-back-btn');
  if (profilesBackBtn) {
    profilesBackBtn.onclick = () => {
      uiState.pinPromptProfileId = null;
      uiState.pinEntry = '';
      uiState.pinError = false;
      uiState.profileColdLaunch = false;
      navigate(uiState.profileReturnScreen || 'home');
    };
  }

  const profilesManageBtn = document.getElementById('profiles-manage-btn');
  if (profilesManageBtn) {
    profilesManageBtn.onclick = () => openGrownUpScreen('settings');
  }

  const openGrownups = document.getElementById('open-grownups-btn');
  if (openGrownups) {
    openGrownups.onclick = () => openGrownUpScreen('parent-hub');
  }

  const lockParentBtn = document.getElementById('lock-parent-btn');
  if (lockParentBtn) {
    lockParentBtn.onclick = () => {
      uiState.parentUnlocked = false;
      uiState.homeArea = 'today';
      navigate('home');
    };
  }

  document.querySelectorAll('[data-parent-gate-choice]').forEach(btn => {
    btn.onclick = () => {
      const val = Number(btn.dataset.parentGateChoice);
      if (uiState.parentGateChallenge && val === uiState.parentGateChallenge.answer) {
        uiState.parentUnlocked = true;
        uiState.parentGateWrong = false;
        navigate(uiState.parentIntendedScreen || 'parent-hub');
      } else {
        uiState.parentGateWrong = true;
        render();
      }
    };
  });

  document.querySelectorAll('[data-year-btn]').forEach(btn => {
    btn.onclick = () => {
      activeProfile().yearGroup = btn.dataset.yearBtn;
      resetDerivedProfileUiState();
      persistWorkspace();
      render();
    };
  });

  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.onclick = () => {
      workspace.settings.theme = workspace.settings.theme === 'dark' ? 'light' : 'dark';
      persistWorkspace();
      applyTheme();
      render();
    };
  }

  // Kid navigation interactions
  document.querySelectorAll('[data-kid-nav]').forEach(btn => {
    btn.onclick = () => {
      uiState.parentUnlocked = false;
      uiState.homeArea = btn.dataset.kidNav === 'explore' ? 'explore' : 'today';
      uiState.moduleFilter = 'all';
      navigate('home');
    };
  });

  document.querySelectorAll('[data-open-subject]').forEach(btn => {
    btn.onclick = () => {
      uiState.homeArea = 'explore';
      uiState.exploreSubjectId = btn.dataset.openSubject;
      navigate('explore-subject');
    };
  });

  document.querySelectorAll('[data-explore-back]').forEach(btn => {
    btn.onclick = () => {
      uiState.homeArea = 'explore';
      navigate('home');
    };
  });

  document.querySelectorAll('[data-home-area]').forEach(btn => {
    btn.onclick = () => {
      uiState.homeArea = btn.dataset.homeArea === 'study' || btn.dataset.homeArea === 'explore' ? 'explore' : 'today';
      uiState.moduleFilter = 'all';
      render();
    };
  });

  document.querySelectorAll('[data-study-back-subjects]').forEach(btn => {
    btn.onclick = () => {
      uiState.homeArea = 'explore';
      navigate('home');
    };
  });

  document.querySelectorAll('[data-open-study-subject]').forEach(btn => {
    btn.onclick = () => {
      uiState.homeArea = 'explore';
      uiState.studySubjectId = btn.dataset.openStudySubject;
      navigate('study-subject');
    };
  });

  document.querySelectorAll('[data-open-study-unit]').forEach(btn => {
    btn.onclick = () => {
      uiState.homeArea = 'explore';
      uiState.studySubjectId = btn.dataset.studyModule;
      uiState.studyUnit = {
        moduleId: btn.dataset.studyModule,
        topicId: btn.dataset.openStudyUnit,
        stepIdx: 0,
        miniAnswer: null
      };
      navigate('study-unit');
      checkpointActiveProfileSession({ saveStudyUnit: true });
    };
  });

  document.querySelectorAll('[data-study-step]').forEach(btn => {
    btn.onclick = () => {
      platform.stopSpeech();
      uiState.studyUnit.stepIdx = Number(btn.dataset.studyStep);
      checkpointActiveProfileSession({ saveStudyUnit: true });
      render();
    };
  });

  const studyPrev = document.getElementById('study-prev-btn');
  if (studyPrev) {
    studyPrev.onclick = () => {
      platform.stopSpeech();
      uiState.studyUnit.stepIdx = Math.max(0, (uiState.studyUnit.stepIdx || 0) - 1);
      checkpointActiveProfileSession({ saveStudyUnit: true });
      render();
    };
  }

  const studyNext = document.getElementById('study-next-btn');
  if (studyNext) {
    studyNext.onclick = () => {
      platform.stopSpeech();
      uiState.studyUnit.stepIdx = Math.min(3, (uiState.studyUnit.stepIdx || 0) + 1);
      checkpointActiveProfileSession({ saveStudyUnit: true });
      render();
    };
  }

  document.querySelectorAll('[data-study-minicheck]').forEach(btn => {
    btn.onclick = () => {
      uiState.studyUnit.miniAnswer = Number(btn.dataset.studyMinicheck);
      checkpointActiveProfileSession({ saveStudyUnit: true });
      render();
    };
  });

  const studySpeak = document.getElementById('study-speak-btn');
  if (studySpeak) {
    studySpeak.onclick = () => {
      const mod = registry.getModule(uiState.studyUnit.moduleId);
      const unit = mod && typeof mod.getStudyUnit === 'function'
        ? mod.getStudyUnit(uiState.studyUnit.topicId)
        : null;
      if (!unit) return;
      const speechText = buildStudyStepSpeechText(unit, uiState.studyUnit.stepIdx || 0);
      if (speechText) platform.speakText(speechText);
    };
  }

  document.querySelectorAll('[data-start-studied-quiz]').forEach(btn => {
    btn.onclick = () => startTopicSprint(
      btn.dataset.studyModule,
      btn.dataset.studyTopic,
      btn.dataset.startStudiedQuiz || 'core',
      { preAcknowledge: true }
    );
  });

  document.querySelectorAll('[data-print-study-topic]').forEach(btn => {
    btn.onclick = () => {
      uiState.print.gapSpecs = null;
      uiState.print.moduleId = btn.dataset.printStudyModule;
      uiState.print.topicId = btn.dataset.printStudyTopic;
      uiState.print.items = [];
      navigate('print');
    };
  });

  document.querySelectorAll('[data-filter-module]').forEach(btn => {
    btn.onclick = () => {
      uiState.moduleFilter = btn.dataset.filterModule;
      render();
    };
  });

  const resumePausedBtn = document.getElementById('resume-paused-btn');
  if (resumePausedBtn) {
    resumePausedBtn.onclick = () => {
      const paused = getPausedSession(workspace, activeProfile().id);
      if (paused) resumePausedSession(paused);
    };
  }

  const discardPausedBtn = document.getElementById('discard-paused-btn');
  if (discardPausedBtn) {
    discardPausedBtn.onclick = () => {
      clearPausedSession(workspace, activeProfile().id);
      persistWorkspace();
      render();
    };
  }

  const todayPrepBtn = document.getElementById('start-today-prep-btn');
  if (todayPrepBtn) {
    todayPrepBtn.onclick = () => {
      const mission = buildDailyMissionSpecs(workspace, activeProfile(), registry);
      if (!mission?.specs?.length) return;
      startPracticeSprint({
        label: mission.fromPlan ? `Today’s Mission: ${mission.title}` : mission.title,
        items: buildItemsFromSpecs(mission.specs),
        timerEnabled: mission.timedPacing || workspace.settings.satsPacing
      });
    };
  }

  document.querySelectorAll('[data-start-topic]').forEach(btn => {
    btn.onclick = () => startTopicSprint(
      btn.dataset.startModule,
      btn.dataset.startTopic,
      btn.dataset.startRung || 'core'
    );
  });

  document.querySelectorAll('[data-start-eval]').forEach(btn => {
    btn.onclick = () => {
      const scopeVal = btn.dataset.evalScope;
      const hiddenSet = new Set(workspace.settings?.hiddenModules || []);
      const coreIds = registry.listModules()
        .filter(m => {
          const role = typeof registry.getModuleRole === 'function' ? registry.getModuleRole(m.id) : (m.role || 'core');
          return role === 'core' && !hiddenSet.has(m.id);
        })
        .map(m => m.id);
      const scope = scopeVal === 'all' ? { roles: ['core'], moduleIds: coreIds } : { moduleIds: [scopeVal] };
      startEvaluationSession({ mode: btn.dataset.startEval, scope });
    };
  });

  // Stage runner interactions
  const exitBtn = document.getElementById('stage-exit-btn');
  if (exitBtn) {
    exitBtn.onclick = () => {
      checkpointActiveProfileSession();
      const target = uiState.stage.returnScreen || 'home';
      if (!PARENT_SCREENS.has(target) && target !== 'lesson' && target !== 'stage') {
        uiState.parentUnlocked = false;
      }
      navigate(target);
    };
  }

  document.querySelectorAll('[data-stage-jump]').forEach(btn => {
    btn.onclick = () => {
      if (uiState.stage.mode === 'evaluation') return;
      uiState.stage.currentIdx = Number(btn.dataset.stageJump);
      prepareCurrentQuestion(uiState.stage.items[uiState.stage.currentIdx]);
      checkpointActiveProfileSession();
      render();
    };
  });

  document.querySelectorAll('[data-dock]').forEach(btn => {
    btn.onclick = () => {
      uiState.stage.dockMode = btn.dataset.dock;
      render();
    };
  });

  document.querySelectorAll('[data-pad]').forEach(btn => {
    btn.onclick = () => handlePadKey(btn.dataset.pad);
  });

  const padClear = document.getElementById('pad-clear-btn');
  if (padClear) {
    padClear.onclick = () => {
      prepareCurrentQuestion(uiState.stage.currentQuestion);
      render();
    };
  }

  const padBack = document.getElementById('pad-back-btn');
  if (padBack) padBack.onclick = handleBackspace;

  const checkBtn = document.getElementById('check-answer-btn');
  if (checkBtn) checkBtn.onclick = handleCheckAnswer;

  const nextBtn = document.getElementById('next-problem-btn');
  if (nextBtn) nextBtn.onclick = () => handleNextStageItem(false);

  const skipWrongBtn = document.getElementById('skip-wrong-next-btn');
  if (skipWrongBtn) skipWrongBtn.onclick = () => handleNextStageItem(true);

  const hintBtn = document.getElementById('hint-advance-btn');
  if (hintBtn) hintBtn.onclick = handleAdvanceHint;

  const hideHint = document.getElementById('hide-hint-btn');
  if (hideHint) hideHint.onclick = () => { uiState.stage.hintStep = 0; render(); };

  const regroupBtn = document.querySelector('[data-toggle-regroup]');
  if (regroupBtn) {
    regroupBtn.onclick = () => {
      uiState.stage.hintState.regrouped = !uiState.stage.hintState.regrouped;
      render();
    };
  }

  const aloudBtn = document.getElementById('read-aloud-btn');
  if (aloudBtn) aloudBtn.onclick = () => speakCurrentQuestion(uiState.stage.currentQuestion);

  const startReadBtn = document.getElementById('start-reading-questions-btn');
  const activeRefId = uiState.stage.currentQuestion?.passage?.id || uiState.stage.currentQuestion?.studyCard?.id;
  if (startReadBtn && activeRefId) {
    startReadBtn.onclick = () => {
      if (!uiState.stage.acknowledgedPassages) uiState.stage.acknowledgedPassages = {};
      uiState.stage.acknowledgedPassages[activeRefId] = true;
      uiState.stage.questionStartedAt = Date.now();
      platform.stopSpeech();
      checkpointActiveProfileSession();
      render();
      if (workspace.settings.readAloud) {
        speakCurrentQuestion(uiState.stage.currentQuestion);
      }
    };
  }

  const togglePassBtn = document.getElementById('toggle-passage-btn');
  if (togglePassBtn) {
    togglePassBtn.onclick = () => {
      uiState.stage.hidePassage = !uiState.stage.hidePassage;
      render();
    };
  }

  const scratchClear = document.getElementById('scratch-clear-btn');
  if (scratchClear) scratchClear.onclick = () => { uiState.stage.strokes = []; redrawScratchpad(uiState.stage.strokes); };

  const scratchUndo = document.getElementById('scratch-undo-btn');
  if (scratchUndo) scratchUndo.onclick = () => { uiState.stage.strokes.pop(); redrawScratchpad(uiState.stage.strokes); };

  // Evaluate / Gap Report actions
  const launchRemediation = document.getElementById('launch-remediation-btn');
  if (launchRemediation && uiState.lastGapReport) {
    launchRemediation.onclick = () => {
      const items = buildItemsFromSpecs(uiState.lastGapReport.remediationSpecs);
      startPracticeSprint({ label: 'Tailored Gap Remediation', items });
    };
  }

  const printGapBtn = document.getElementById('print-gap-sheet-btn');
  if (printGapBtn && uiState.lastGapReport) {
    printGapBtn.onclick = () => {
      uiState.print.gapSpecs = uiState.lastGapReport.remediationSpecs;
      uiState.print.items = [];
      navigate('print');
    };
  }

  const practiceAllGapsBtn = document.getElementById('practice-all-gaps-btn');
  if (practiceAllGapsBtn) {
    practiceAllGapsBtn.onclick = () => {
      const yg = activeProfile().yearGroup || 'year3';
      const mm = activeMastery();
      const specs = registry.curriculum
        .getObjectives({ yearGroup: yg, roles: ['core'] })
        .map(obj => ({ obj, gap: classifyGap(mm[obj.id], obj, registry.curriculum, mm) }))
        .filter(x => x.gap.status !== 'secure_mastery' && x.gap.status !== 'unassessed')
        .sort((a, b) => b.gap.priority - a.gap.priority)
        .slice(0, 6)
        .map(x => {
          const targetObj = registry.curriculum.getObjective(x.gap.recommendedObjectiveId) || x.obj;
          return {
            objectiveId: targetObj.id,
            moduleId: targetObj.moduleId,
            yearGroup: targetObj.yearGroup,
            tier: x.gap.recommendedTier
          };
        });
      startPracticeSprint({ label: 'Priority Gap Focus', items: buildItemsFromSpecs(specs) });
    };
  }

  // Summary Print button
  const summaryPrint = document.getElementById('summary-print-btn');
  if (summaryPrint) {
    summaryPrint.onclick = () => {
      const first = uiState.stage.items[0];
      uiState.print.gapSpecs = null;
      if (first) {
        uiState.print.moduleId = first.moduleId;
        uiState.print.topicId = first.topicId;
      }
      uiState.print.items = [];
      navigate('print');
    };
  }

  // Concept Lesson navigation & interactive Try-It controls
  document.querySelectorAll('[data-open-lesson]').forEach(btn => {
    btn.onclick = () => {
      const lesson = findConceptLesson(registry, btn.dataset.openLesson);
      if (!lesson) return;
      stopLessonFlow();
      uiState.lesson = {
        lesson,
        stepIdx: 0,
        playing: false,
        tryInput: lesson.tryIt?.initialInput ? structuredClone(lesson.tryIt.initialInput) : {},
        tryFeedback: null,
        returnScreen: uiState.screen === 'lesson' ? uiState.lesson.returnScreen : uiState.screen
      };
      navigate('lesson');
    };
  });

  const lessonBackBtn = document.getElementById('lesson-back-btn');
  if (lessonBackBtn) {
    lessonBackBtn.onclick = () => navigate(uiState.lesson.returnScreen || 'home');
  }

  document.querySelectorAll('[data-lesson-step]').forEach(btn => {
    btn.onclick = () => {
      stopLessonFlow();
      uiState.lesson.stepIdx = Number(btn.dataset.lessonStep);
      uiState.lesson.tryFeedback = null;
      render();
    };
  });

  const lessonPrev = document.getElementById('lesson-prev-btn');
  if (lessonPrev) {
    lessonPrev.onclick = () => {
      stopLessonFlow();
      uiState.lesson.stepIdx = Math.max(0, uiState.lesson.stepIdx - 1);
      uiState.lesson.tryFeedback = null;
      render();
    };
  }

  const lessonNext = document.getElementById('lesson-next-btn');
  if (lessonNext) {
    lessonNext.onclick = () => {
      stopLessonFlow();
      const maxTab = (uiState.lesson.lesson?.steps?.length || 0) + (uiState.lesson.lesson?.tryIt ? 0 : -1);
      uiState.lesson.stepIdx = Math.min(maxTab, uiState.lesson.stepIdx + 1);
      uiState.lesson.tryFeedback = null;
      render();
    };
  }

  const lessonReplay = document.getElementById('lesson-replay-btn');
  if (lessonReplay) {
    lessonReplay.onclick = () => render();
  }

  const lessonPlay = document.getElementById('lesson-play-btn');
  if (lessonPlay) {
    lessonPlay.onclick = () => {
      if (uiState.lesson.playing) {
        stopLessonFlow();
        render();
      } else {
        startLessonFlow();
      }
    };
  }

  document.querySelectorAll('[data-lesson-input]').forEach(inp => {
    inp.oninput = () => {
      uiState.lesson.tryInput[inp.dataset.lessonInput] = inp.value;
    };
  });

  document.querySelectorAll('[data-lesson-choice]').forEach(btn => {
    btn.onclick = () => {
      uiState.lesson.tryInput.choice = btn.dataset.lessonChoice;
      render();
    };
  });

  const lessonTryCheck = document.getElementById('lesson-try-check-btn');
  if (lessonTryCheck && uiState.lesson.lesson?.tryIt) {
    lessonTryCheck.onclick = () => {
      const res = uiState.lesson.lesson.tryIt.check(uiState.lesson.tryInput || {});
      uiState.lesson.tryFeedback = { kind: res.correct ? 'ok' : 'warn', text: res.message };
      render();
    };
  }

  const lessonPracticeBtn = document.getElementById('lesson-practice-btn');
  if (lessonPracticeBtn && uiState.lesson.lesson) {
    lessonPracticeBtn.onclick = () => {
      const l = uiState.lesson.lesson;
      const seen = new Set(activeRecentlySeen());
      const mod = registry.getModule(l.moduleId);
      if (!mod) return;
      const items = [];
      for (let i = 0; i < 5; i++) {
        const q = mod.generateQuestion({
          yearGroup: l.yearGroup,
          objectiveId: l.objectiveId,
          tier: l.practiceTier || 2,
          excludeKeys: seen
        });
        seen.add(q.contentKey || q.promptText);
        items.push(q);
      }
      startPracticeSprint({ label: `Concept Practice: ${l.shortLabel || l.title}`, items });
    };
  }

  // Planner actions
  const addTestForm = document.getElementById('add-test-form');
  if (addTestForm) {
    addTestForm.onsubmit = e => {
      e.preventDefault();
      const title = document.getElementById('new-test-title').value.trim();
      const targetDate = document.getElementById('new-test-date').value;
      const yearGroup = document.getElementById('new-test-year').value;
      const modChoice = document.getElementById('new-test-module').value;
      if (!title || !targetDate) return;
      workspace.upcomingTests.push({
        id: `custom_${Date.now()}`,
        title,
        targetDate,
        yearGroup,
        scope: {
          yearGroup,
          ...(modChoice === 'all' ? {} : { moduleIds: [modChoice] })
        },
        targetMasteryPct: 80,
        dailyTargetQuestions: 6,
        isStatutoryPreset: false
      });
      persistWorkspace();
      render();
    };
  }

  document.querySelectorAll('[data-edit-test-date]').forEach(inp => {
    inp.onchange = () => {
      const t = workspace.upcomingTests.find(x => x.id === inp.dataset.editTestDate);
      if (t && inp.value) {
        t.targetDate = inp.value;
        persistWorkspace();
        render();
      }
    };
  });

  document.querySelectorAll('[data-delete-test]').forEach(btn => {
    btn.onclick = () => {
      workspace.upcomingTests = workspace.upcomingTests.filter(t => t.id !== btn.dataset.deleteTest);
      persistWorkspace();
      render();
    };
  });

  document.querySelectorAll('[data-practice-test]').forEach(btn => {
    btn.onclick = () => {
      const t = workspace.upcomingTests.find(x => x.id === btn.dataset.practiceTest);
      if (!t) return;
      const plan = generateTodayPrepPlan([t], registry.curriculum, activeMastery(), { yearGroup: t.yearGroup });
      if (!plan) return;
      startPracticeSprint({
        label: t.title,
        items: buildItemsFromSpecs(plan.specs),
        timerEnabled: plan.timedPacing
      });
    };
  });

  document.querySelectorAll('[data-mock-test]').forEach(btn => {
    btn.onclick = () => {
      const t = workspace.upcomingTests.find(x => x.id === btn.dataset.mockTest);
      if (!t) return;
      const r = computeTestReadiness(t, registry.curriculum, activeMastery());
      startEvaluationSession({
        mode: 'mock',
        scope: { yearGroup: t.yearGroup, objectiveIds: r.objectiveIds },
        count: Math.min(10, Math.max(4, r.objectiveIds.length))
      });
    };
  });

  // Print controls
  const pmSel = document.getElementById('print-module-select');
  const ptSel = document.getElementById('print-topic-select');
  const prSel = document.getElementById('print-rung-select');
  if (pmSel && ptSel && prSel) {
    pmSel.onchange = () => {
      uiState.print.gapSpecs = null;
      uiState.print.moduleId = pmSel.value;
      uiState.print.topicId = null;
      uiState.print.items = [];
      render();
    };
    ptSel.onchange = () => {
      uiState.print.gapSpecs = null;
      uiState.print.topicId = ptSel.value;
      uiState.print.items = [];
      render();
    };
    prSel.onchange = () => {
      uiState.print.gapSpecs = null;
      uiState.print.rung = prSel.value;
      uiState.print.items = [];
      render();
    };
  }
  const regenPrint = document.getElementById('regen-print-btn');
  if (regenPrint) regenPrint.onclick = () => { uiState.print.items = []; render(); };

  const clearGapPrint = document.getElementById('clear-gap-print-btn');
  if (clearGapPrint) clearGapPrint.onclick = () => { uiState.print.gapSpecs = null; uiState.print.items = []; render(); };

  const winPrint = document.getElementById('window-print-btn');
  if (winPrint) winPrint.onclick = () => platform.printDocument();

  // Profile switching, resume & PIN keypad (Kid Mode switcher + Grown-Ups workbench & subnav)
  const completeProfileSelection = (targetId, action = 'switch', { skipPinCheck = false } = {}) => {
    const target = (workspace.profiles || []).find(p => p.id === targetId);
    if (!target) return;
    const isSameProfile = targetId === activeProfile().id;

    if (!skipPinCheck && !uiState.parentUnlocked && target.pin && (!isSameProfile || uiState.profileColdLaunch || action === 'resume')) {
      checkpointActiveProfileSession({ saveStudyUnit: true });
      uiState.pinPromptProfileId = targetId;
      uiState.pinPromptAction = action;
      uiState.pinEntry = '';
      uiState.pinError = false;
      render();
      return;
    }

    if (!isSameProfile) {
      checkpointActiveProfileSession({ saveStudyUnit: true });
    }
    uiState.pinPromptProfileId = null;
    uiState.pinPromptAction = 'switch';
    uiState.pinEntry = '';
    uiState.pinError = false;
    uiState.profileColdLaunch = false;

    if (!switchActiveProfile(workspace, targetId)) return;
    if (!isSameProfile) {
      resetDerivedProfileUiState();
    } else {
      uiState.settingsActionState = { confirmDeleteId: null, confirmReset: false, savedNotice: '' };
    }
    persistWorkspace();

    if (action === 'resume') {
      const paused = getPausedSession(workspace, targetId);
      if (paused && resumePausedSession(paused)) return;
    }

    if (uiState.screen === 'profiles') {
      const stayExplore = uiState.profileReturnScreen === 'home' && uiState.homeArea === 'explore';
      uiState.homeArea = stayExplore ? 'explore' : 'today';
      navigate('home');
    } else {
      render();
    }
  };

  document.querySelectorAll('[data-switch-profile]').forEach(btn => {
    btn.onclick = () => completeProfileSelection(btn.dataset.switchProfile, 'switch');
  });

  document.querySelectorAll('[data-resume-profile]').forEach(btn => {
    btn.onclick = () => completeProfileSelection(btn.dataset.resumeProfile, 'resume');
  });

  const handlePinDigit = digit => {
    if (!uiState.pinPromptProfileId) return;
    if (uiState.pinEntry.length >= 4) return;
    uiState.pinEntry += String(digit);
    uiState.pinError = false;
    if (uiState.pinEntry.length === 4) {
      const target = (workspace.profiles || []).find(p => p.id === uiState.pinPromptProfileId);
      if (target && uiState.pinEntry === target.pin) {
        completeProfileSelection(target.id, uiState.pinPromptAction, { skipPinCheck: true });
        return;
      }
      uiState.pinEntry = '';
      uiState.pinError = true;
    }
    render();
  };

  document.querySelectorAll('[data-kid-pin-digit]').forEach(btn => {
    btn.onclick = () => handlePinDigit(btn.dataset.kidPinDigit);
  });

  const pinClearBtn = document.getElementById('kid-pin-clear-btn');
  if (pinClearBtn) {
    pinClearBtn.onclick = () => {
      uiState.pinEntry = '';
      uiState.pinError = false;
      render();
    };
  }

  const pinBackBtn = document.getElementById('kid-pin-back-btn');
  if (pinBackBtn) {
    pinBackBtn.onclick = () => {
      uiState.pinEntry = uiState.pinEntry.slice(0, -1);
      uiState.pinError = false;
      render();
    };
  }

  const pinCancelBtn = document.getElementById('kid-pin-cancel-btn');
  if (pinCancelBtn) {
    pinCancelBtn.onclick = () => {
      uiState.pinPromptProfileId = null;
      uiState.pinEntry = '';
      uiState.pinError = false;
      render();
    };
  }

  const parentProfSel = document.getElementById('parent-profile-select');
  if (parentProfSel) {
    parentProfSel.onchange = () => {
      checkpointActiveProfileSession({ saveStudyUnit: true });
      if (!switchActiveProfile(workspace, parentProfSel.value)) return;
      resetDerivedProfileUiState();
      persistWorkspace();
      render();
    };
  }

  const editProfForm = document.getElementById('edit-profile-form');
  if (editProfForm) {
    editProfForm.onsubmit = e => {
      e.preventDefault();
      const name = document.getElementById('edit-profile-name').value.trim();
      const avatar = document.getElementById('edit-profile-avatar').value;
      const pinInp = document.getElementById('edit-profile-pin');
      const rawPin = pinInp ? pinInp.value.trim() : '';
      if (!name) return;
      if (rawPin && !/^\d{4}$/.test(rawPin)) {
        uiState.settingsActionState = { confirmDeleteId: null, confirmReset: false, savedNotice: 'PIN must be 4 digits (or blank)' };
        render();
        return;
      }
      updateProfileRecord(workspace, activeProfile().id, { name, avatar, pin: normalizeKidPin(rawPin) });
      uiState.settingsActionState = { confirmDeleteId: null, confirmReset: false, savedNotice: 'Saved!' };
      persistWorkspace();
      render();
    };
  }

  const deleteProfBtn = document.getElementById('delete-profile-btn');
  if (deleteProfBtn) {
    deleteProfBtn.onclick = () => {
      uiState.settingsActionState = {
        confirmDeleteId: activeProfile().id,
        confirmReset: false,
        savedNotice: ''
      };
      render();
    };
  }

  const cancelDeleteProfBtn = document.getElementById('cancel-delete-profile-btn');
  if (cancelDeleteProfBtn) {
    cancelDeleteProfBtn.onclick = () => {
      uiState.settingsActionState = { ...uiState.settingsActionState, confirmDeleteId: null };
      render();
    };
  }

  const confirmDeleteProfBtn = document.getElementById('confirm-delete-profile-btn');
  if (confirmDeleteProfBtn) {
    confirmDeleteProfBtn.onclick = () => {
      const res = deleteProfileRecord(workspace, activeProfile().id);
      if (!res.deleted) return;
      resetDerivedProfileUiState();
      persistWorkspace();
      render();
    };
  }

  const newProfYearSel = document.getElementById('new-profile-year');
  const newProfAvatarSel = document.getElementById('new-profile-avatar');
  if (newProfYearSel && newProfAvatarSel) {
    newProfYearSel.onchange = () => {
      newProfAvatarSel.value = defaultAvatarForYear(newProfYearSel.value);
    };
  }

  const addProfForm = document.getElementById('add-profile-form');
  if (addProfForm) {
    addProfForm.onsubmit = e => {
      e.preventDefault();
      const name = document.getElementById('new-profile-name').value.trim();
      const yearGroup = document.getElementById('new-profile-year').value;
      const avatar = newProfAvatarSel ? newProfAvatarSel.value : null;
      if (!name) return;
      createProfileRecord(workspace, { name, yearGroup, avatar });
      resetDerivedProfileUiState();
      persistWorkspace();
      render();
    };
  }

  const rtlBox = document.getElementById('set-rtl');
  if (rtlBox) rtlBox.onchange = () => { workspace.settings.rtlEntry = rtlBox.checked; persistWorkspace(); };

  const pacingBox = document.getElementById('set-pacing');
  if (pacingBox) pacingBox.onchange = () => { workspace.settings.satsPacing = pacingBox.checked; persistWorkspace(); };

  const aloudBox = document.getElementById('set-aloud');
  if (aloudBox) aloudBox.onchange = () => { workspace.settings.readAloud = aloudBox.checked; persistWorkspace(); };

  const lenSel = document.getElementById('set-length');
  if (lenSel) lenSel.onchange = () => { workspace.settings.sprintLength = Number(lenSel.value); persistWorkspace(); };

  const gateBox = document.getElementById('set-parent-gate');
  if (gateBox) gateBox.onchange = () => { workspace.settings.parentGate = gateBox.checked; persistWorkspace(); };

  const launchPickerBox = document.getElementById('set-launch-picker');
  if (launchPickerBox) launchPickerBox.onchange = () => { workspace.settings.launchProfilePicker = launchPickerBox.checked; persistWorkspace(); };

  document.querySelectorAll('[data-toggle-module]').forEach(box => {
    box.onchange = () => {
      const id = box.dataset.toggleModule;
      const hidden = new Set(workspace.settings.hiddenModules || []);
      if (box.checked) hidden.delete(id);
      else hidden.add(id);
      workspace.settings.hiddenModules = [...hidden];
      if (!box.checked && uiState.moduleFilter === id) uiState.moduleFilter = 'all';
      persistWorkspace();
      render();
    };
  });

  const addModForm = document.getElementById('add-module-form');
  if (addModForm) {
    addModForm.onsubmit = async e => {
      e.preventDefault();
      const id = document.getElementById('custom-mod-id').value.trim().toLowerCase();
      const entry = document.getElementById('custom-mod-url').value.trim();
      if (!id || !entry) return;
      workspace.customModules = [...(workspace.customModules || []).filter(m => m.id !== id), { id, entry, enabled: true }];
      persistWorkspace();
      await reloadModules();
      render();
    };
  }

  document.querySelectorAll('[data-remove-custom-mod]').forEach(btn => {
    btn.onclick = async () => {
      workspace.customModules = (workspace.customModules || []).filter(m => m.id !== btn.dataset.removeCustomMod);
      persistWorkspace();
      await reloadModules();
      render();
    };
  });

  const exportBtn = document.getElementById('export-snapshot-btn');
  if (exportBtn) {
    exportBtn.onclick = () => {
      const blob = new Blob([exportWorkspaceSnapshot(workspace)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `uk-learning-companion-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    };
  }

  const importInp = document.getElementById('import-snapshot-input');
  if (importInp) {
    importInp.onchange = async () => {
      const file = importInp.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        workspace = importWorkspaceSnapshot(text);
        resetDerivedProfileUiState();
        persistWorkspace();
        await reloadModules();
        applyTheme();
        render();
      } catch (err) {
        alert(`Could not import backup: ${err.message}`);
      } finally {
        importInp.value = '';
      }
    };
  }

  const resetBtn = document.getElementById('reset-profile-btn');
  if (resetBtn) {
    resetBtn.onclick = () => {
      uiState.settingsActionState = { confirmDeleteId: null, confirmReset: true, savedNotice: '' };
      render();
    };
  }

  const cancelResetBtn = document.getElementById('cancel-reset-profile-btn');
  if (cancelResetBtn) {
    cancelResetBtn.onclick = () => {
      uiState.settingsActionState = { ...uiState.settingsActionState, confirmReset: false };
      render();
    };
  }

  const confirmResetBtn = document.getElementById('confirm-reset-profile-btn');
  if (confirmResetBtn) {
    confirmResetBtn.onclick = () => {
      const pid = activeProfile().id;
      workspace.masteryByProfile[pid] = {};
      workspace.evaluationHistoryByProfile[pid] = [];
      workspace.sprintHistoryByProfile[pid] = [];
      clearPausedSession(workspace, pid);
      if (workspace.recentlySeenByProfile) workspace.recentlySeenByProfile[pid] = [];
      resetDerivedProfileUiState();
      persistWorkspace();
      render();
    };
  }
}

async function reloadModules() {
  registry = await loadModuleRegistry({
    manifestUrl: './modules.json',
    customModules: workspace.customModules || []
  });
}

function tryAdvanceStageField(direction = 1, onlyIfSubsequentEmpty = false) {
  const q = uiState.stage.currentQuestion;
  const mod = q ? registry.getModule(q.moduleId) : null;
  if (!q || q.interactionMode !== 'custom' || typeof mod?.advanceField !== 'function') return false;
  const res = mod.advanceField(q, uiState.stage.inputState, direction, workspace.settings, onlyIfSubsequentEmpty);
  if (!res?.moved) return false;
  uiState.stage.inputState = res.nextInput;
  if (typeof mod.buildSubmission === 'function') {
    uiState.stage.submission = mod.buildSubmission(q, res.nextInput);
  }
  uiState.stage.feedback = null;
  render();
  return true;
}

window.addEventListener('keydown', e => {
  if (uiState.screen === 'profiles' && uiState.pinPromptProfileId) {
    if (e.key >= '0' && e.key <= '9') {
      const btn = document.querySelector(`[data-kid-pin-digit="${e.key}"]`);
      if (btn) btn.click();
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      document.getElementById('kid-pin-back-btn')?.click();
    } else if (e.key === 'Escape') {
      document.getElementById('kid-pin-cancel-btn')?.click();
    }
    return;
  }
  if (uiState.screen !== 'stage') return;
  const activeEl = document.activeElement;
  const tag = activeEl?.tagName;
  if (activeEl?.id === 'spell-text-input' || activeEl?.id === 'copy-text-input') {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (uiState.stage.solvedCurrent) handleNextStageItem(false);
      else handleCheckAnswer();
    }
    return;
  }
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

  if (e.key >= '0' && e.key <= '9') {
    handlePadKey(e.key);
  } else if (e.key === 'Backspace') {
    e.preventDefault();
    handleBackspace();
  } else if ((e.key === 'Tab' || e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowLeft') && !uiState.stage.solvedCurrent) {
    const isFieldBtn = tag !== 'BUTTON' || activeEl.matches('[data-field], [data-col], [data-clock-field]');
    if (isFieldBtn) {
      const dir = (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || (e.key === 'Tab' && e.shiftKey)) ? -1 : 1;
      if (tryAdvanceStageField(dir, false)) {
        e.preventDefault();
      }
    }
  } else if (e.key === 'Enter') {
    if (tag === 'BUTTON' || tag === 'A') return;
    e.preventDefault();
    const startReadBtn = document.getElementById('start-reading-questions-btn');
    if (startReadBtn) startReadBtn.click();
    else if (uiState.stage.solvedCurrent) handleNextStageItem(false);
    else if (tryAdvanceStageField(1, true)) return;
    else handleCheckAnswer();
  }
});

async function boot() {
  workspace = await loadWorkspace();
  if (!workspace) workspace = createDefaultWorkspace();
  await reloadModules();
  applyTheme();
  if ((workspace.profiles?.length || 0) > 1 && workspace.settings?.launchProfilePicker !== false) {
    uiState.profileColdLaunch = true;
    uiState.profileReturnScreen = 'home';
    uiState.screen = 'profiles';
  }
  render();
}

window.addEventListener('pagehide', () => {
  checkpointActiveProfileSession({ saveStudyUnit: true });
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    checkpointActiveProfileSession({ saveStudyUnit: true });
  }
});

boot();
