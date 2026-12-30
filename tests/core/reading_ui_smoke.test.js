import test from 'node:test';
import assert from 'node:assert/strict';

import readingModule from '../../public/modules/english-reading/module.js';
import { CurriculumGraph } from '../../public/core/curriculum.js';
import { renderStageScreen } from '../../public/core/ui/stage.js';
import { renderExploreSubjectScreen } from '../../public/core/ui/explore_view.js';
import { createDefaultWorkspace } from '../../public/core/storage.js';
import { createStandardInputState, renderStandardQuestion } from '../../public/core/ui/standard_renderers.js';
import { findConceptLesson, renderLessonView } from '../../public/core/ui/lesson_view.js';
import { buildPrintableItems, renderPrintView } from '../../public/core/ui/print_view.js';

function makeContainer() {
  return {
    innerHTML: '',
    textContent: '',
    style: {},
    querySelectorAll() {
      return [];
    },
    querySelector() {
      return null;
    }
  };
}

test('Reading UI renders Read-First screen, clean Open-Book split-pane, passage toggle, lesson, and print view', () => {
  const registry = {
    curriculum: new CurriculumGraph([readingModule]),
    modules: [readingModule],
    getModule: id => (id === 'english-reading' ? readingModule : null),
    listModules: () => [readingModule]
  };
  const settings = { evalHintPolicy: 'locked_until_miss', scratchpadOpen: false };

  // Find a passage-evidence question
  const seenEv = new Set();
  let evQ = null;
  for (let i = 0; i < 60; i++) {
    const q = readingModule.generateQuestion({
      yearGroup: 'year6',
      topicId: 'reading_y6_fiction',
      tier: (i % 3) + 1,
      excludeKeys: seenEv
    });
    seenEv.add(q.contentKey);
    if (q.interactionMode === 'passage-evidence') {
      evQ = q;
      break;
    }
  }
  assert.ok(evQ, 'Expected a passage-evidence question in year6 fiction');

  // Phase 1: Unacknowledged passage opens calm Read-First cover screen before Question 1
  const readFirstHTML = renderStageScreen({
    registry,
    settings,
    stageState: {
      mode: 'practice',
      label: 'KS2 SATs Fiction Reading',
      items: [evQ],
      currentIdx: 0,
      currentQuestion: evQ,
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
  assert.match(readFirstHTML, /read-first-card/);
  assert.match(readFirstHTML, /id="start-reading-questions-btn"/);
  assert.match(readFirstHTML, /id="passage-read-aloud-btn"/);
  assert.doesNotMatch(readFirstHTML, /id="module-question-mount"/);
  assert.doesNotMatch(readFirstHTML, /id="check-answer-btn"/);

  // Phase 2: After clicking Start Questions -> streamlined Open-Book split-pane without Maths dock clutter
  const evInput = { ...createStandardInputState(), selectedSentenceIdx: 2 };
  const stageHTML = renderStageScreen({
    registry,
    settings,
    stageState: {
      mode: 'practice',
      label: 'KS2 SATs Fiction Reading',
      items: [evQ],
      currentIdx: 0,
      currentQuestion: evQ,
      outcomes: [],
      inputState: evInput,
      submission: { sentenceIndex: 2 },
      acknowledgedPassages: { [evQ.passage.id]: true },
      hidePassage: false,
      hintStep: 0,
      feedback: null,
      locked: false,
      questionStartedAt: Date.now()
    }
  });
  assert.match(stageHTML, /reading-stage-layout/);
  assert.match(stageHTML, /passage-booklet/);
  assert.match(stageHTML, /active-cue/);
  assert.match(stageHTML, /data-evidence-idx="0"/);
  assert.match(stageHTML, /passage-sent-btn selected/);
  assert.match(stageHTML, /id="toggle-passage-btn"/);
  assert.match(stageHTML, /id="check-answer-btn"/);
  assert.doesNotMatch(stageHTML, /dock-scratch-panel/);
  assert.doesNotMatch(stageHTML, /Interactive Selection/);

  const evMount = makeContainer();
  renderStandardQuestion(evMount, evQ, {
    getInputState: () => evInput,
    setInputState() {},
    setSubmission() {},
    requestRender() {}
  });
  assert.match(evMount.innerHTML, /Selected Evidence/);

  // Collapsed Passage toggle view
  const collapsedHTML = renderStageScreen({
    registry,
    settings,
    stageState: {
      mode: 'practice',
      label: 'KS2 SATs Fiction Reading',
      items: [evQ],
      currentIdx: 0,
      currentQuestion: evQ,
      outcomes: [],
      inputState: evInput,
      acknowledgedPassages: { [evQ.passage.id]: true },
      hidePassage: true,
      hintStep: 0,
      feedback: null,
      locked: false,
      questionStartedAt: Date.now()
    }
  });
  assert.match(collapsedHTML, /reading-stage-layout passage-hidden/);
  assert.match(collapsedHTML, /passage-collapsed-bar/);
  assert.match(collapsedHTML, /Show Passage/);
  assert.match(collapsedHTML, /Tap Show Passage to pick your proving sentence/);

  // find-and-copy question in Stage + Standard Renderer
  const seenCopy = new Set();
  let copyQ = null;
  for (let i = 0; i < 12; i++) {
    const q = readingModule.generateQuestion({
      yearGroup: 'year3',
      topicId: 'reading_y3_nonfiction',
      tier: 1,
      excludeKeys: seenCopy
    });
    seenCopy.add(q.contentKey);
    if (q.interactionMode === 'find-and-copy') {
      copyQ = q;
      break;
    }
  }
  assert.ok(copyQ, 'Expected a find-and-copy question in year3 nonfiction');
  const stageCopyHTML = renderStageScreen({
    registry,
    settings,
    stageState: {
      mode: 'practice',
      label: 'Year 3 Reading',
      items: [copyQ],
      currentIdx: 0,
      currentQuestion: copyQ,
      outcomes: [],
      inputState: createStandardInputState(),
      acknowledgedPassages: { [copyQ.passage.id]: true },
      hidePassage: false,
      hintStep: 0,
      feedback: null,
      locked: false,
      questionStartedAt: Date.now()
    }
  });
  assert.match(stageCopyHTML, /reading-stage-layout/);

  const copyMount = makeContainer();
  renderStandardQuestion(copyMount, copyQ, {
    getInputState: () => createStandardInputState(),
    setInputState() {},
    setSubmission() {},
    requestRender() {}
  });
  assert.match(copyMount.innerHTML, /id="copy-text-input"/);

  // Animated Reading Concept Lesson view
  const lesson = findConceptLesson(registry, 'reading.year6.inference_2d');
  assert.ok(lesson);
  const lessonHTML = renderLessonView({
    registry,
    lessonState: { lesson, stepIdx: 1, playing: false, tryInput: lesson.tryIt.initialInput, tryFeedback: null },
    yearGroup: 'year6'
  });
  assert.match(lessonHTML, /Inference Equation/);
  assert.match(lessonHTML, /lesson-play-btn/);
  assert.match(lessonHTML, /anim-flow-pop/);

  // Shared-passage Print Sheet renders full passage box above questions
  const printState = {
    moduleId: 'english-reading',
    topicId: 'reading_y6_fiction',
    rung: 'core',
    items: [],
    gapSpecs: null
  };
  printState.items = buildPrintableItems({ registry, printState, yearGroup: 'year6' });
  assert.equal(printState.items.length, 12);
  const printHTML = renderPrintView({
    registry,
    profile: { name: 'Tester', yearGroup: 'year6' },
    printState
  });
  assert.match(printHTML, /print-sheet/);
  assert.match(printHTML, /<strong>\[1\]<\/strong>/);
  assert.match(printHTML, /<strong>1\.<\/strong>/);
  assert.doesNotMatch(printHTML, /undefined/);
  assert.match(printHTML, /Answer Key/);

  // Option A Two-Stage Reading Explore view & Stage 1 Micro-Snippet direct-to-question + evidence highlight
  const ws = createDefaultWorkspace();
  const exploreReadingHTML = renderExploreSubjectScreen({
    subjectId: 'english-reading',
    workspace: ws,
    profile: { name: 'Maya', yearGroup: 'year3' },
    registry
  });
  assert.match(exploreReadingHTML, /Stage 1 · Bite-Sized Skills/);
  assert.match(exploreReadingHTML, /Stage 2 · Full Passages/);
  assert.match(exploreReadingHTML, /1\. Word Clues &amp; Similes/);
  assert.match(exploreReadingHTML, /Year 3 Fiction &amp; Stories/);
  assert.doesNotMatch(exploreReadingHTML, /\(2a, 2b, 2d\)/);

  const skillQ = readingModule.generateQuestion({
    yearGroup: 'year3',
    topicId: 'reading_y3_skill_context',
    tier: 1
  });
  assert.equal(skillQ.passage.isMicroSnippet, true);

  // Stage 1 opens straight to the question (no Read-First cover gate)
  const stageSkillNoFeedback = renderStageScreen({
    registry,
    settings,
    stageState: {
      mode: 'practice',
      label: '1. Word Clues & Similes',
      items: [skillQ],
      currentIdx: 0,
      currentQuestion: skillQ,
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
  assert.doesNotMatch(stageSkillNoFeedback, /read-first-card/);
  assert.match(stageSkillNoFeedback, /micro-snippet-card/);
  assert.match(stageSkillNoFeedback, /id="check-answer-btn"/);
  assert.doesNotMatch(stageSkillNoFeedback, /passage-clue-mark/);
  assert.doesNotMatch(stageSkillNoFeedback, /English Reading · 2[a-h] ·/);

  // Checking answer highlights the exact proving clue sentence inside the extract
  const stageSkillWithFeedback = renderStageScreen({
    registry,
    settings,
    stageState: {
      mode: 'practice',
      label: '1. Word Clues & Similes',
      items: [skillQ],
      currentIdx: 0,
      currentQuestion: skillQ,
      outcomes: [],
      inputState: createStandardInputState(),
      acknowledgedPassages: {},
      hidePassage: false,
      hintStep: 0,
      feedback: { kind: 'warn', text: 'Look at the highlighted clue!' },
      locked: false,
      questionStartedAt: Date.now()
    }
  });
  assert.match(stageSkillWithFeedback, /passage-clue-mark/);
  assert.match(stageSkillWithFeedback, /Evidence clue highlighted below/);
});
