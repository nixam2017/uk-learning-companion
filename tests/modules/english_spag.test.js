import test from 'node:test';
import assert from 'node:assert/strict';
import { validateModuleContract } from '../../public/core/contracts.js';
import spagModule from '../../public/modules/english-spag/module.js';
import { getSpagCandidateCount } from '../../public/modules/english-spag/generators.js';

test('english-spag module passes SubjectModule v1.0 contract and offers large DfE question pool', () => {
  const res = validateModuleContract(spagModule);
  assert.equal(res.valid, true, res.errors.join('; '));
  assert.ok(getSpagCandidateCount() >= 450, `Expected >= 450 SPaG candidates, got ${getSpagCandidateCount()}`);
});

test('english-spag covers Year 3/4 & Year 5/6 objectives across token-select, cloze, mcq, and spell-input', () => {
  const curr = spagModule.getCurriculum();
  assert.ok(curr.topics.length >= 8);
  assert.ok(curr.objectives.length >= 19);

  const seenModes = new Set();

  for (const obj of curr.objectives) {
    for (const tier of obj.tiers) {
      const q = spagModule.generateQuestion({
        yearGroup: obj.yearGroup,
        objectiveId: obj.id,
        tier
      });
      assert.equal(q.moduleId, 'english-spag');
      assert.equal(q.objectiveId, obj.id);
      assert.equal(q.hints.length, 3);
      assert.ok(q.contentKey && q.contentKey.length > 0);
      assert.ok(q.promptText.length > 0);
      assert.ok(q.speechText.length > 0);
      seenModes.add(q.interactionMode);

      if (q.interactionMode === 'token-select') {
        const rightIdx = q.payload.answerIndices[0];
        const wrongIdx = q.payload.tokens.findIndex((_, i) => !q.payload.answerIndices.includes(i));
        assert.equal(spagModule.checkSubmission(q, { selectedIndex: rightIdx }).correct, true);
        assert.equal(spagModule.checkSubmission(q, { selectedIndex: wrongIdx }).correct, false);
      } else if (q.interactionMode === 'cloze') {
        assert.equal(spagModule.checkSubmission(q, { choice: q.payload.answer }).correct, true);
        assert.equal(spagModule.checkSubmission(q, { choice: '__wrong__' }).correct, false);
      } else if (q.interactionMode === 'spell-input') {
        assert.equal(spagModule.checkSubmission(q, { text: ` ${q.payload.word.toUpperCase()} ` }).correct, true);
        const bad = spagModule.checkSubmission(q, { text: 'wrongspell' });
        assert.equal(bad.correct, false);
        assert.equal(bad.misconceptionTag, 'spelling_pattern_error');
      } else if (q.interactionMode === 'mcq') {
        assert.equal(spagModule.checkSubmission(q, { choice: q.payload.answer }).correct, true);
        assert.equal(spagModule.checkSubmission(q, { choice: 'Z' }).correct, false);
      }

      const printed = spagModule.formatPrintable(q, 0);
      assert.ok(printed.html.includes('1.'));
      assert.ok(printed.displayAnswer.length > 0);
    }
  }

  assert.equal(seenModes.has('token-select'), true);
  assert.equal(seenModes.has('cloze'), true);
  assert.equal(seenModes.has('mcq'), true);
  assert.equal(seenModes.has('spell-input'), true);
});

test('english-spag deduplication yields 12 unique items for spelling and grammar sprints/worksheets', () => {
  const scopes = [
    { yearGroup: 'year3', topicId: 'spag_y3_spelling', tier: 3 },
    { yearGroup: 'year6', topicId: 'spag_y6_spelling', tier: 3 },
    { yearGroup: 'year3', topicId: 'spag_y3_word_classes', tier: 2 },
    { yearGroup: 'year6', topicId: 'spag_y6_punctuation', tier: 2 }
  ];

  for (const s of scopes) {
    const seen = new Set();
    for (let i = 0; i < 12; i++) {
      const q = spagModule.generateQuestion({ ...s, excludeKeys: seen });
      assert.equal(seen.has(q.contentKey), false, `Repeated contentKey "${q.contentKey}" on ${s.topicId}`);
      seen.add(q.contentKey);
    }
    assert.equal(seen.size, 12);
  }
});
