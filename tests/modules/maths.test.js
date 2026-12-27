import test from 'node:test';
import assert from 'node:assert/strict';
import { validateModuleContract, normalizeTier } from '../../public/core/contracts.js';
import mathsModule from '../../public/modules/maths/module.js';
import {
  renderAnalogClockSVG,
  renderBaseTenHTML,
  renderFractionCompareHTML,
  renderPerimeterGridSVG,
  renderAngleSVG,
  renderLinePairSVG,
  renderBarChartSVG,
  renderMissingAnglePuzzleSVG,
  renderRatioBarHTML,
  renderLineGraphSVG,
  renderPieChartSVG,
  renderCoordinateGridSVG
} from '../../public/modules/maths/widgets.js';

test('maths module conforms to SubjectModule v1.0 contract and generates valid questions across all topics/tiers', () => {
  const contract = validateModuleContract(mathsModule);
  assert.equal(contract.valid, true, contract.errors.join('; '));

  const curr = mathsModule.getCurriculum();
  assert.equal(curr.topics.filter(t => t.yearGroup === 'year3').length, 7);
  assert.equal(curr.topics.filter(t => t.yearGroup === 'year6').length, 7);

  for (const topic of curr.topics) {
    for (const rung of topic.rungs) {
      for (let i = 0; i < 6; i++) {
        const q = mathsModule.generateQuestion({
          yearGroup: topic.yearGroup,
          topicId: topic.id,
          tier: normalizeTier(rung.id),
          rng: Math.random
        });
        assert.equal(q.moduleId, 'maths');
        assert.equal(q.topicId, topic.id);
        assert.equal(q.hints.length, 3);
        assert.ok(q.objectiveId.startsWith('maths.'));
        assert.ok(q.promptText.length > 0);
        assert.ok(q.speechText.length > 0);
      }
    }
  }
});

test('Year 3 Maths objectives validate grid mult, perimeter, angles, fractions, and comparing', () => {
  const gridQ = mathsModule.generateQuestion({
    yearGroup: 'year3',
    topicId: 'multdiv',
    tier: 3,
    patternTag: 'y3_grid_mult'
  });
  const p = gridQ.payload;
  assert.equal(p.kind, 'grid-multiplication');
  assert.equal(mathsModule.checkSubmission(gridQ, { partTens: p.partTens, partOnes: p.partOnes, value: String(p.answer) }).correct, true);
  assert.match(
    mathsModule.checkSubmission(gridQ, { partTens: p.partTens, partOnes: p.partOnes, value: String(p.answer + 1) }).message,
    /grid parts/
  );

  const perimQ = mathsModule.generateQuestion({ yearGroup: 'year3', topicId: 'measure', tier: 1 });
  assert.equal(perimQ.kind, 'grid-perimeter');
  assert.equal(mathsModule.checkSubmission(perimQ, { value: String(perimQ.payload.answer) }).correct, true);

  const angleQ = mathsModule.generateQuestion({ yearGroup: 'year3', topicId: 'geomstats', tier: 1 });
  assert.equal(angleQ.kind, 'angle-classify');
  assert.equal(mathsModule.checkSubmission(angleQ, { choice: angleQ.payload.answer }).correct, true);

  const cmpQ = mathsModule.generateQuestion({ yearGroup: 'year3', topicId: 'placevalue', tier: 3 });
  assert.equal(cmpQ.kind, 'compare-symbol');
  assert.equal(mathsModule.checkSubmission(cmpQ, { symbol: cmpQ.payload.answer }).correct, true);
});

test('Year 6 SATs Paper 1 & Reasoning support 2-mark method marks, equivalent fractions, and 4-quadrant coords', () => {
  const lmQ = mathsModule.generateQuestion({ yearGroup: 'year6', topicId: 'y6_written', tier: 2 });
  const lm = lmQ.payload;
  assert.equal(lm.kind, 'long-multiplication');
  const full = mathsModule.checkSubmission(lmQ, { row1: lm.row1, row2: lm.row2, value: String(lm.answer) });
  assert.equal(full.correct, true);
  assert.equal(full.marksAwarded, 2);
  assert.equal(full.maxMarks, 2);

  const partial = mathsModule.checkSubmission(lmQ, { row1: lm.row1, row2: lm.row2, value: String(lm.answer + 10) });
  assert.equal(partial.correct, false);
  assert.equal(partial.marksAwarded, 1);
  assert.match(partial.message, /1 method mark/);

  const reasonQ = mathsModule.generateQuestion({ yearGroup: 'year6', topicId: 'y6_ratio', tier: 2 });
  const reason = reasonQ.payload;
  assert.equal(reason.kind, 'two-step-reasoning');
  assert.equal(mathsModule.checkSubmission(reasonQ, { step1: reason.step1Answer, value: String(reason.answer) }).marksAwarded, 2);
  assert.equal(mathsModule.checkSubmission(reasonQ, { step1: reason.step1Answer, value: String(reason.answer + 5) }).marksAwarded, 1);

  const fracQ = mathsModule.generateQuestion({ yearGroup: 'year6', topicId: 'y6_fdp', tier: 2 });
  const frac = fracQ.payload;
  assert.equal(frac.kind, 'fraction-pair');
  assert.equal(mathsModule.checkSubmission(fracQ, { num: frac.num * 2, den: frac.den * 2 }).correct, true);

  const coordQ = mathsModule.generateQuestion({ yearGroup: 'year6', topicId: 'y6_geometry', tier: 2 });
  const coord = coordQ.payload;
  assert.equal(coord.kind, 'coord-plot');
  assert.equal(mathsModule.checkSubmission(coordQ, { x: coord.answer.x, y: coord.answer.y }).correct, true);
  assert.equal(mathsModule.checkSubmission(coordQ, { x: coord.startPoint.x, y: coord.startPoint.y }).correct, false);
});

test('Maths printable formatter and all SVG/HTML manipulatives render cleanly', () => {
  const coordQ = mathsModule.generateQuestion({ yearGroup: 'year6', topicId: 'y6_geometry', tier: 2 });
  const printed = mathsModule.formatPrintable(coordQ, 0);
  assert.ok(printed.html.includes('1.'));
  assert.ok(printed.displayAnswer.startsWith('('));

  // Verify all visual/manipulative Maths kinds retain diagrams or worksheet scaffolding when printed
  const visualChecks = [
    [{ yearGroup: 'year3', topicId: 'geomstats', tier: 1 }, /<svg/],
    [{ yearGroup: 'year3', topicId: 'geomstats', tier: 2 }, /<svg/],
    [{ yearGroup: 'year3', topicId: 'geomstats', tier: 3, patternTag: 'y3_lines' }, /<svg/],
    [{ yearGroup: 'year3', topicId: 'measure', tier: 1 }, /<svg/],
    [{ yearGroup: 'year3', topicId: 'timemoney', tier: 1 }, /<svg/],
    [{ yearGroup: 'year3', topicId: 'timemoney', tier: 3 }, /Total = ________ p/],
    [{ yearGroup: 'year3', topicId: 'placevalue', tier: 1 }, /Hundreds/],
    [{ yearGroup: 'year3', topicId: 'fractions', tier: 1 }, /Shade /],
    [{ yearGroup: 'year6', topicId: 'y6_geometry', tier: 1 }, /<svg/],
    [{ yearGroup: 'year6', topicId: 'y6_geometry', tier: 2 }, /<svg/],
    [{ yearGroup: 'year6', topicId: 'y6_stats', tier: 2 }, /<svg/],
    [{ yearGroup: 'year6', topicId: 'y6_stats', tier: 3 }, /<svg/]
  ];
  for (const [req, pattern] of visualChecks) {
    const q = mathsModule.generateQuestion(req);
    const out = mathsModule.formatPrintable(q, 0);
    assert.match(out.html, pattern, `Expected visual printable markup for ${q.kind}`);
  }

  assert.ok(renderAnalogClockSVG(3, 45).includes('<svg'));
  assert.ok(renderBaseTenHTML({ hundreds: 2, tens: 4, ones: 7 }).includes('Hundreds (2)'));
  assert.ok(renderFractionCompareHTML({ num: 1, den: 2, eqNum: 2, eqDen: 4 }).includes('1/4'));
  assert.ok(renderPerimeterGridSVG(5, 3, 'cm').includes('5 cm'));
  assert.ok(renderAngleSVG(90).includes('<polyline'));
  assert.ok(renderLinePairSVG('parallel').includes('<svg'));
  assert.ok(renderBarChartSVG(['A', 'B'], [4, 8]).includes('<rect'));
  assert.ok(renderMissingAnglePuzzleSVG('line', [65]).includes('65°'));
  assert.ok(renderRatioBarHTML({ rA: 2, rB: 3, partVal: 5 }).includes('Part A'));
  assert.ok(renderLineGraphSVG(['9am', '10am'], [10, 14]).includes('<polyline'));
  assert.ok(renderPieChartSVG([{ label: 'Walk', pct: 25, color: '#000' }, { label: 'Bus', pct: 75, color: '#333' }]).includes('<path'));
  assert.ok(renderCoordinateGridSVG({ x: 2, y: 3 }, { x: -2, y: 3 }).includes('data-coord-x="-2"'));
});

test('Maths CPA concept lessons render visual models and validate Try-It interactive checks', () => {
  const y3Lessons = mathsModule.listConceptLessons('year3');
  const y6Lessons = mathsModule.listConceptLessons('year6');
  assert.ok(y3Lessons.length >= 2);
  assert.ok(y6Lessons.length >= 3);

  for (const lesson of [...y3Lessons, ...y6Lessons]) {
    assert.ok(lesson.steps.length >= 3);
    for (const step of lesson.steps) {
      const html = step.renderVisual();
      assert.ok(html.length > 20, `Expected non-empty visual in ${lesson.id}:${step.shortLabel}`);
    }
    assert.ok(lesson.tryIt);
    assert.ok(lesson.tryIt.render(lesson.tryIt.initialInput || {}).length > 20);
  }

  const acrossZero = mathsModule.getConceptLesson('maths.year3.addsub.across_zero');
  assert.equal(acrossZero.tryIt.check({ tens: '9', ans: '155' }).correct, true);
  assert.equal(acrossZero.tryIt.check({ tens: '0', ans: '155' }).correct, false);
  assert.ok(acrossZero.steps[2].renderVisual().includes('anim-draw-arc'));

  const areaGrid = mathsModule.getConceptLesson('maths.year3.multdiv.grid_2x1');
  assert.equal(areaGrid.tryIt.check({ p1: '120', p2: '24', total: '144' }).correct, true);

  const longMult = mathsModule.getConceptLesson('maths.year6.written.long_mult');
  assert.equal(longMult.tryIt.check({ r1: '170', r2: '680', total: '850' }).correct, true);
  assert.match(longMult.tryIt.check({ r1: '170', r2: '68', total: '238' }).message, /0 placeholder/);

  const barRatio = mathsModule.getConceptLesson('maths.year6.ratio.share_2step');
  assert.equal(barRatio.tryIt.check({ onePart: '5', larger: '25' }).correct, true);

  const fracUnlike = mathsModule.getConceptLesson('maths.year6.fdp.unlike_add_sub');
  assert.equal(fracUnlike.tryIt.check({ n1: '3', n2: '2', totalNum: '5' }).correct, true);

  // Verify multi-field Maths keyboard field advancement
  const lm = mathsModule.generateQuestion({ yearGroup: 'year6', topicId: 'y6_written', tier: 2 });
  let lmState = mathsModule.createCustomInputState(lm);
  assert.equal(lmState.activeField, 'row1');
  lmState = mathsModule.handleNumpadKey(lm, lmState, '7');
  const step1 = mathsModule.advanceField(lm, lmState, 1, {}, true);
  assert.equal(step1.moved, true);
  assert.equal(step1.nextInput.activeField, 'row2');
  const step2 = mathsModule.advanceField(lm, { ...step1.nextInput, row2: '70' }, 1, {}, true);
  assert.equal(step2.moved, true);
  assert.equal(step2.nextInput.activeField, 'value');
  const atEnd = mathsModule.advanceField(lm, { ...step2.nextInput, value: '77' }, 1, {}, true);
  assert.equal(atEnd.moved, false);
});

