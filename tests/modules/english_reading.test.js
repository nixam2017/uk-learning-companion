import test from 'node:test';
import assert from 'node:assert/strict';

import readingModule from '../../public/modules/english-reading/module.js';
import { validateModuleContract } from '../../public/core/contracts.js';
import { getAllReadingPassages, getAllReadingSkillItems } from '../../public/modules/english-reading/generators.js';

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

test('All 24 Reading passages and 288 questions pass integrity and checkSubmission roundtrips', () => {
  const passages = getAllReadingPassages();
  assert.equal(passages.length, 24);

  let totalQuestions = 0;
  for (const p of passages) {
    assert.equal(p.questions.length, 12, `${p.id} should have 12 questions`);
    const joinedText = normText(p.paragraphs.join(' '));

    for (const q of p.questions) {
      totalQuestions += 1;
      assert.ok(q.hints?.length >= 3, `${q.id} missing 3 hints`);
      const clues = Array.isArray(q.clueSentenceIndices) ? q.clueSentenceIndices : q.payload?.answerSentenceIndices;
      assert.ok(Array.isArray(clues) && clues.length >= 1, `${q.id} missing Stage 2 clueSentenceIndices`);
      for (const idx of clues) {
        assert.ok(idx >= 0 && idx < p.sentences.length, `${q.id} out-of-range clue index ${idx}`);
      }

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
        for (const ans of accepted) {
          assert.ok(
            joinedText.includes(normText(ans)),
            `${q.id} acceptedAnswer "${ans}" missing from passage ${p.id}`
          );
        }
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

  assert.equal(totalQuestions, 288);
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

test('All 96 Stage 1 micro-skill drills (Y3 & Y6) pass integrity, clue indices, sprint diversity & print checks', () => {
  const skills = getAllReadingSkillItems();
  assert.equal(skills.length, 96);

  for (const sk of skills) {
    assert.equal(sk.isMicroSnippet, true, `${sk.id} must set isMicroSnippet`);
    assert.ok(sk.sentences.length >= 1 && sk.sentences.length <= 4, `${sk.id} should stay concise (1-4 sentences)`);
    assert.ok(sk.clueSentenceIndex >= 0 && sk.clueSentenceIndex < sk.sentences.length, `${sk.id} invalid clue index`);

    const q = sk.question;
    const joinedText = normText(sk.paragraphs.join(' '));
    assert.ok(q.hints?.length >= 3, `${sk.id} missing 3 hints`);

    if (q.payload?.highlightTerm) {
      assert.ok(joinedText.includes(normText(q.payload.highlightTerm)), `${sk.id} missing highlightTerm`);
    }

    if (q.interactionMode === 'mcq') {
      const ans = q.payload.answer;
      assert.ok(q.payload.options.some(o => o.id === ans));
      assert.equal(readingModule.checkSubmission({ ...q, passage: sk }, { choice: ans }).correct, true);
      const wrong = q.payload.options.find(o => o.id !== ans).id;
      assert.equal(readingModule.checkSubmission({ ...q, passage: sk }, { choice: wrong }).correct, false);
    } else if (q.interactionMode === 'cloze') {
      const ans = q.payload.answer;
      assert.ok(q.payload.options.includes(ans));
      assert.equal(readingModule.checkSubmission({ ...q, passage: sk }, { choice: ans }).correct, true);
      const wrong = q.payload.options.find(o => o !== ans);
      assert.equal(readingModule.checkSubmission({ ...q, passage: sk }, { choice: wrong }).correct, false);
    } else if (q.interactionMode === 'passage-evidence') {
      const idx = q.payload.answerSentenceIndices[0];
      assert.ok(idx >= 0 && idx < sk.sentences.length);
      assert.equal(readingModule.checkSubmission({ ...q, passage: sk }, { sentenceIndex: idx }).correct, true);
      const wrongIdx = idx === 0 ? 1 : 0;
      assert.equal(readingModule.checkSubmission({ ...q, passage: sk }, { sentenceIndex: wrongIdx }).correct, false);
    } else if (q.interactionMode === 'find-and-copy') {
      const ans = q.payload.acceptedAnswers[0];
      assert.ok(joinedText.includes(normText(ans)), `${sk.id} missing "${ans}"`);
      assert.equal(readingModule.checkSubmission({ ...q, passage: sk }, { text: ans }).correct, true);
      assert.equal(readingModule.checkSubmission({ ...q, passage: sk }, { text: 'wrongxyz' }).correct, false);
    } else {
      assert.fail(`Unexpected Stage 1 mode ${q.interactionMode}`);
    }

    const printed = readingModule.formatPrintable({ ...q, passage: sk }, 0);
    assert.ok(printed.html.includes(sk.paragraphs[0].slice(0, 15)), `${sk.id} printable missing mini extract`);
  }

  // Verify Stage 1 topic sprint pulls across distinct micro-snippets rather than repeating one passage
  const seen = new Set();
  const snippetIds = new Set();
  for (let i = 0; i < 12; i++) {
    const q = readingModule.generateQuestion({
      yearGroup: 'year3',
      topicId: 'reading_y3_skill_context',
      tier: (i % 3) + 1,
      preferredPassageId: i > 0 ? [...snippetIds][0] : null,
      excludeKeys: seen
    });
    assert.equal(seen.has(q.contentKey), false);
    assert.equal(q.passage.isMicroSnippet, true);
    seen.add(q.contentKey);
    snippetIds.add(q.passage.id);
  }
  assert.equal(snippetIds.size, 12, 'Stage 1 sprint should cycle across all 12 distinct mini-extracts');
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
  assert.equal(readingModule.listConceptLessons('year3').length, 8);
  assert.equal(readingModule.listConceptLessons('year6').length, 8);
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
