import test from 'node:test';
import assert from 'node:assert/strict';
import { validateModuleContract, normalizeTier } from '../../public/core/contracts.js';
import spagModule from '../../public/modules/english-spag/module.js';

test('english-spag module passes SubjectModule v1.0 contract validation', () => {
  const res = validateModuleContract(spagModule);
  assert.equal(res.valid, true, res.errors.join('; '));
});

test('english-spag generates valid Year 3 and Year 6 questions with 3 hints and accurate checking across all modes', () => {
  const curr = spagModule.getCurriculum();
  assert.ok(curr.topics.length >= 8);
  assert.ok(curr.objectives.length >= 16);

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
      assert.ok(q.promptText.length > 0);
      assert.ok(q.speechText.length > 0);
      seenModes.add(q.interactionMode);

      if (q.interactionMode === 'token-select') {
        const rightIdx = q.payload.answerIndices[0];
        const wrongIdx = rightIdx === 0 ? 1 : 0;
        assert.equal(spagModule.checkSubmission(q, { selectedIndex: rightIdx }).correct, true);
        assert.equal(spagModule.checkSubmission(q, { selectedIndex: wrongIdx }).correct, false);
      } else if (q.interactionMode === 'cloze') {
        assert.equal(spagModule.checkSubmission(q, { choice: q.payload.answer }).correct, true);
        assert.equal(spagModule.checkSubmission(q, { choice: '__wrong__' }).correct, false);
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
});
