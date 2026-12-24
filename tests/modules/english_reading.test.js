import test from 'node:test';
import assert from 'node:assert/strict';

import readingModule from '../../public/modules/english-reading/module.js';
import { validateModuleContract } from '../../public/core/contracts.js';
import { getAllReadingPassages } from '../../public/modules/english-reading/generators.js';

function normText(s) {
  return String(s || '')
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

test('English Reading module satisfies SubjectModule v1.0 contract', () => {
  const check = validateModuleContract(readingModule);
  assert.equal(check.valid, true, check.errors.join('; '));
  assert.equal(readingModule.id, 'english-reading');
  assert.deepEqual(readingModule.supportedYears, ['year3', 'year6']);
});

test('All 12 Reading passages and 144 questions pass integrity and checkSubmission roundtrips', () => {
  const passages = getAllReadingPassages();
  assert.equal(passages.length, 12);

  let totalQuestions = 0;
  for (const p of passages) {
    assert.equal(p.questions.length, 12, `${p.id} should have 12 questions`);
    const joinedText = normText(p.paragraphs.join(' '));

    for (const q of p.questions) {
      totalQuestions += 1;
      assert.ok(q.hints?.length >= 3, `${q.id} missing 3 hints`);

      if (q.payload?.highlightTerm) {
        const term = normText(q.payload.highlightTerm);
        assert.ok(joinedText.includes(term), `${q.id} highlightTerm "${term}" missing from ${p.id}`);
      }

      if (q.interactionMode === 'mcq') {
        const ans = q.payload.answer;
        assert.ok(q.payload.options.some(o => o.id === ans), `${q.id} answer ${ans} missing from options`);
        assert.equal(readingModule.checkSubmission({ ...q, passage: p }, { choice: ans }).correct, true);
        const wrong = q.payload.options.find(o => o.id !== ans).id;
        assert.equal(readingModule.checkSubmission({ ...q, passage: p }, { choice: wrong }).correct, false);
        assert.equal(readingModule.checkSubmission({ ...q, passage: p }, { choice: '' }).correct, false);
      } else if (q.interactionMode === 'cloze') {
        const ans = q.payload.answer;
        assert.ok(q.payload.options.includes(ans), `${q.id} cloze answer missing from options`);
        assert.equal(readingModule.checkSubmission({ ...q, passage: p }, { choice: ans }).correct, true);
        const wrong = q.payload.options.find(o => o !== ans);
        assert.equal(readingModule.checkSubmission({ ...q, passage: p }, { choice: wrong }).correct, false);
      } else if (q.interactionMode === 'passage-evidence') {
        const indices = q.payload.answerSentenceIndices;
        assert.ok(indices.length >= 1, `${q.id} needs >=1 valid sentence index`);
        for (const idx of indices) {
          assert.ok(idx >= 0 && idx < p.sentences.length, `${q.id} invalid sentence index ${idx}`);
        }
        assert.equal(readingModule.checkSubmission({ ...q, passage: p }, { sentenceIndex: indices[0] }).correct, true);
        const wrongIdx = indices[0] === 0 ? 1 : 0;
        assert.equal(readingModule.checkSubmission({ ...q, passage: p }, { sentenceIndex: wrongIdx }).correct, false);
        assert.equal(readingModule.checkSubmission({ ...q, passage: p }, { sentenceIndex: null }).correct, false);
      } else if (q.interactionMode === 'find-and-copy') {
        const accepted = q.payload.acceptedAnswers;
        assert.ok(accepted.length >= 1);
        assert.ok(
          joinedText.includes(normText(accepted[0])),
          `${q.id} acceptedAnswer "${accepted[0]}" missing from passage ${p.id}`
        );
        // Exact match plus tolerated quotes/punctuation & case
        assert.equal(readingModule.checkSubmission({ ...q, passage: p }, { text: accepted[0] }).correct, true);
        assert.equal(readingModule.checkSubmission({ ...q, passage: p }, { text: `“${accepted[0].toUpperCase()}.”` }).correct, true);
        assert.equal(readingModule.checkSubmission({ ...q, passage: p }, { text: '' }).correct, false);
        assert.equal(readingModule.checkSubmission({ ...q, passage: p }, { text: 'completelywrongphrase' }).correct, false);
      } else {
        assert.fail(`Unexpected interactionMode ${q.interactionMode}`);
      }
    }
  }

  assert.equal(totalQuestions, 144);
});

test('Generator keeps 12-question single-topic sprint on one preferredPassageId without duplicates', () => {
  const seen = new Set();
  let prefId = null;
  const passagesUsed = new Set();

  for (let i = 0; i < 12; i++) {
    const q = readingModule.generateQuestion({
      yearGroup: 'year6',
      topicId: 'reading_y6_fiction',
      tier: 1,
      preferredPassageId: prefId,
      excludeKeys: seen
    });
    assert.equal(seen.has(q.contentKey), false, `Duplicate contentKey ${q.contentKey}`);
    seen.add(q.contentKey);
    if (!prefId) prefId = q.passage.id;
    passagesUsed.add(q.passage.id);
    assert.ok(q.examTags.includes('ks2-sats-reading'));
  }

  assert.equal(passagesUsed.size, 1, 'Expected all 12 items of a topic sprint/print sheet to share 1 passage');
});

test('All Reading objectives yield >= 12 unique items and Concept Lessons render animated flows', () => {
  const { objectives } = readingModule.getCurriculum();
  assert.equal(objectives.length, 10);

  for (const obj of objectives) {
    const keys = new Set();
    for (let i = 0; i < 12; i++) {
      const q = readingModule.generateQuestion({
        yearGroup: obj.yearGroup,
        topicId: obj.topicId,
        objectiveId: obj.id,
        tier: (i % 3) + 1,
        excludeKeys: keys
      });
      assert.equal(keys.has(q.contentKey), false, `Repeated key on objective ${obj.id}: ${q.contentKey}`);
      keys.add(q.contentKey);
    }

    const lesson = readingModule.getConceptLesson(obj.id);
    assert.ok(lesson, `Expected a Reading concept lesson mapped to ${obj.id}`);
    assert.equal(lesson.yearGroup, obj.yearGroup);
    assert.ok(lesson.steps.length >= 3);
    const visualHTML = lesson.steps.map(s => s.renderVisual()).join('\n');
    assert.match(visualHTML, /anim-flow-pop|anim-draw-arc|anim-flow-pulse/);
    assert.equal(lesson.tryIt.check(lesson.tryIt.initialInput).correct, false);
  }

  const infLesson = readingModule.getConceptLesson('reading.year6.inference_2d');
  assert.equal(infLesson.tryIt.check({ choice: 'hide' }).correct, true);

  const ctxLesson = readingModule.getConceptLesson('reading.year3.vocab_2a');
  assert.equal(ctxLesson.tryIt.check({ choice: 'sleep' }).correct, true);
  assert.equal(readingModule.listConceptLessons('year3').length, 2);
  assert.equal(readingModule.listConceptLessons('year6').length, 2);
});

test('formatPrintable produces safe HTML and displayAnswer for every Reading mode', () => {
  const modes = ['mcq', 'cloze', 'passage-evidence', 'find-and-copy'];
  for (const mode of modes) {
    const p = getAllReadingPassages('year6').find(pass => pass.questions.some(q => q.interactionMode === mode));
    const q = p.questions.find(item => item.interactionMode === mode);
    const printed = readingModule.formatPrintable({ ...q, passage: p }, 0);
    assert.ok(printed.html.includes('<strong>1.</strong>'), `Missing html for ${mode}`);
    assert.ok(printed.displayAnswer.length > 0, `Missing displayAnswer for ${mode}`);
  }
});
