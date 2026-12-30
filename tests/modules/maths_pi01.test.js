import test from 'node:test';
import assert from 'node:assert/strict';
import mathsModule from '../../public/modules/maths/module.js';
import { toRoman } from '../../public/modules/maths/year3_extra.js';
import { renderLessonView, findConceptLessonById } from '../../public/core/ui/lesson_view.js';

test('Sprint 05 — Year 3 statutory Maths gaps generate valid unique questions, SVGs & printables', () => {
  assert.equal(toRoman(4), 'IV');
  assert.equal(toRoman(14), 'XIV');
  assert.equal(toRoman(49), 'XLIX');
  assert.equal(toRoman(94), 'XCIV');

  const targets = [
    'maths.year3.placevalue.roman',
    'maths.year3.fractions.tenths',
    'maths.year3.timemoney.24h_duration',
    'maths.year3.timemoney.money_change',
    'maths.year3.geomstats.pictogram_tally',
    'maths.year3.geomstats.shapes_3d',
    'maths.year3.geomstats.hv_lines'
  ];

  for (const objectiveId of targets) {
    const seen = new Set();
    for (let i = 0; i < 12; i++) {
      const q = mathsModule.generateQuestion({
        yearGroup: 'year3',
        objectiveId,
        tier: (i % 3) + 1,
        excludeKeys: seen
      });
      assert.equal(q.objectiveId, objectiveId);
      assert.equal(q.hints.length, 3, `Expected 3 hints on ${objectiveId}`);
      assert.ok(q.contentKey, `Missing contentKey on ${objectiveId}`);
      seen.add(q.contentKey);

      const printable = mathsModule.formatPrintable(q, i);
      assert.ok(printable.html.length > 20);
      assert.ok(printable.displayAnswer.length > 0);

      // Verify grading accepts exact answer
      const p = q.payload;
      if (p.kind === 'choice-mcq') {
        assert.equal(mathsModule.checkSubmission(q, { choice: p.answer }).correct, true);
        assert.equal(mathsModule.checkSubmission(q, { choice: '__wrong__' }).correct, false);
      } else if (p.kind === 'analog-clock') {
        assert.equal(mathsModule.checkSubmission(q, { hour: p.answer.hour, minute: p.answer.minute }).correct, true);
      } else {
        assert.equal(mathsModule.checkSubmission(q, { value: String(p.answer) }).correct, true);
      }
    }
    assert.ok(seen.size >= 2, `Expected multiple distinct items for ${objectiveId}`);
  }
});

test('Sprint 05 — lesson_view chips render inline code instead of raw backticks', () => {
  const fakeLesson = {
    id: 'test_backtick_lesson',
    moduleId: 'maths',
    title: 'Test `repeat N` Loop',
    patternName: 'Demo',
    summary: 'Demo',
    steps: [{ shortLabel: 'Step 1', label: '1', renderVisual: () => '<div>visual ok</div>', explanation: 'ok' }],
    tryIt: { prompt: 'p', render: () => '<div>try ok</div>', check: () => ({ correct: true, message: 'ok' }) }
  };
  const fakeRegistry = {
    getModule: () => ({ title: 'Maths' }),
    listModules: () => [{
      id: 'maths',
      title: 'Maths',
      listConceptLessons: () => [fakeLesson]
    }]
  };
  const html = renderLessonView({
    lessonState: { lesson: fakeLesson, stepIdx: 0, playing: false, tryInput: {}, tryFeedback: null, returnScreen: 'guides' },
    registry: fakeRegistry,
    yearGroup: 'year3'
  });
  assert.ok(html.includes('<code class="inline-code">repeat N</code>'));
  assert.ok(!html.includes('`repeat N`'));
  assert.equal(typeof findConceptLessonById, 'function');
});

test('Sprint 06 — Year 6 statutory Maths SATs gaps generate valid unique questions, SVGs & printables', () => {
  const targets = [
    'maths.year6.number.primes_factors',
    'maths.year6.number.decimals_3dp',
    'maths.year6.fdp.equiv_chain',
    'maths.year6.measure.miles_km',
    'maths.year6.ratio.scale_factor',
    'maths.year6.measure.parallelogram',
    'maths.year6.geometry.circles',
    'maths.year6.geometry.angles_extra',
    'maths.year6.geometry.nets_3d'
  ];

  for (const objectiveId of targets) {
    const seen = new Set();
    for (let i = 0; i < 12; i++) {
      const q = mathsModule.generateQuestion({
        yearGroup: 'year6',
        objectiveId,
        tier: (i % 3) + 1,
        excludeKeys: seen
      });
      assert.equal(q.objectiveId, objectiveId);
      assert.equal(q.hints.length, 3, `Expected 3 hints on ${objectiveId}`);
      assert.ok(q.contentKey);
      seen.add(q.contentKey);

      const printable = mathsModule.formatPrintable(q, i);
      assert.ok(printable.html.length > 20);
      assert.ok(printable.displayAnswer.length > 0);

      const p = q.payload;
      if (p.kind === 'choice-mcq') {
        assert.equal(mathsModule.checkSubmission(q, { choice: p.answer }).correct, true);
        assert.equal(mathsModule.checkSubmission(q, { choice: '__wrong__' }).correct, false);
      } else {
        assert.equal(mathsModule.checkSubmission(q, { value: String(p.answer) }).correct, true);
      }
    }
    assert.ok(seen.size >= 3, `Expected distinct items for ${objectiveId}`);
  }
});
