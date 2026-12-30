import test from 'node:test';
import assert from 'node:assert/strict';
import mathsModule from '../../public/modules/maths/module.js';
import spagModule from '../../public/modules/english-spag/module.js';

test('Sprint 10 — Y4/Y5 Bridge pack works for both Year 3 stretch & Year 6 gap-fill', () => {
  const mathsObjs = [
    ['year3', 'maths.year3.bridge.mtc_tables'],
    ['year3', 'maths.year3.bridge.decimal_hundredths'],
    ['year6', 'maths.year6.bridge.mtc_tables'],
    ['year6', 'maths.year6.bridge.decimal_hundredths']
  ];
  for (const [yg, objectiveId] of mathsObjs) {
    const seen = new Set();
    for (let i = 0; i < 10; i++) {
      const q = mathsModule.generateQuestion({ yearGroup: yg, objectiveId, tier: (i % 3) + 1, excludeKeys: seen });
      assert.equal(q.objectiveId, objectiveId);
      assert.equal(q.hints.length, 3);
      seen.add(q.contentKey);
      const sub = q.payload.kind === 'choice-mcq' ? { choice: q.payload.answer } : { value: String(q.payload.answer) };
      assert.equal(mathsModule.checkSubmission(q, sub).correct, true);
    }
    assert.ok(seen.size >= 8, `Expected high uniqueness for ${objectiveId}`);
  }

  const spagObjs = [
    ['year3', 'spag.year3.bridge.fronted_adverbials'],
    ['year3', 'spag.year3.bridge.plural_se'],
    ['year6', 'spag.year6.bridge.fronted_adverbials'],
    ['year6', 'spag.year6.bridge.plural_se']
  ];
  for (const [yg, objectiveId] of spagObjs) {
    const seen = new Set();
    for (let i = 0; i < 10; i++) {
      const q = spagModule.generateQuestion({ yearGroup: yg, objectiveId, tier: 2, excludeKeys: seen });
      assert.equal(q.objectiveId, objectiveId);
      assert.equal(q.hints.length, 3);
      assert.equal(seen.has(q.contentKey), false);
      seen.add(q.contentKey);
      assert.equal(spagModule.checkSubmission(q, { choice: q.payload.answer }).correct, true);
    }
  }
});
