import test from 'node:test';
import assert from 'node:assert/strict';

import scienceModule from '../../public/modules/science/module.js';
import { validateModuleContract } from '../../public/core/contracts.js';
import { getAllScienceUnits } from '../../public/modules/science/generators.js';
import { renderScienceDiagramSVG } from '../../public/modules/science/widgets.js';

function normText(s) {
  return String(s || '')
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

test('Science module conforms to SubjectModule v1.0 contract with role study', () => {
  const check = validateModuleContract(scienceModule);
  assert.equal(check.valid, true, check.errors.join('; '));
  assert.equal(scienceModule.id, 'science');
  assert.equal(scienceModule.role, 'study');
  assert.deepEqual(scienceModule.supportedYears, ['year3', 'year6']);
});

test('All 8 Science Study Units and 96 questions pass integrity and checkSubmission roundtrips', () => {
  const units = getAllScienceUnits();
  assert.equal(units.length, 8);

  let total = 0;
  for (const unit of units) {
    assert.equal(unit.questions.length, 12, `${unit.id} should have 12 questions`);
    const svg = renderScienceDiagramSVG(unit.diagramKind);
    assert.match(svg, /<svg/);
    const joined = normText(unit.paragraphs.join(' '));

    for (const q of unit.questions) {
      total += 1;
      assert.ok(q.hints?.length >= 3, `${q.id} missing 3 hints`);

      if (q.interactionMode === 'mcq') {
        const ans = q.payload.answer;
        assert.ok(q.payload.options.some(o => o.id === ans), `${q.id} answer missing`);
        assert.equal(scienceModule.checkSubmission({ ...q, studyCard: unit }, { choice: ans }).correct, true);
        const wrong = q.payload.options.find(o => o.id !== ans).id;
        assert.equal(scienceModule.checkSubmission({ ...q, studyCard: unit }, { choice: wrong }).correct, false);
        assert.equal(scienceModule.checkSubmission({ ...q, studyCard: unit }, { choice: '' }).correct, false);
      } else if (q.interactionMode === 'cloze') {
        const ans = q.payload.answer;
        assert.ok(q.payload.options.includes(ans), `${q.id} cloze answer missing`);
        assert.equal(scienceModule.checkSubmission({ ...q, studyCard: unit }, { choice: ans }).correct, true);
        const wrong = q.payload.options.find(o => o !== ans);
        assert.equal(scienceModule.checkSubmission({ ...q, studyCard: unit }, { choice: wrong }).correct, false);
      } else if (q.interactionMode === 'find-and-copy') {
        const accepted = q.payload.acceptedAnswers;
        assert.ok(accepted.length >= 1);
        assert.ok(
          joined.includes(normText(accepted[0])),
          `${q.id} acceptedAnswer "${accepted[0]}" missing from unit ${unit.id}`
        );
        assert.equal(scienceModule.checkSubmission({ ...q, studyCard: unit }, { text: accepted[0] }).correct, true);
        assert.equal(scienceModule.checkSubmission({ ...q, studyCard: unit }, { text: `“${accepted[0].toUpperCase()}.”` }).correct, true);
        assert.equal(scienceModule.checkSubmission({ ...q, studyCard: unit }, { text: '' }).correct, false);
        assert.equal(scienceModule.checkSubmission({ ...q, studyCard: unit }, { text: 'wrongtermxyz' }).correct, false);
      } else {
        assert.fail(`Unexpected Science interactionMode ${q.interactionMode}`);
      }
    }
  }

  assert.equal(total, 96);
});

test('Science objectives yield >= 12 unique items each and animated Concept Lessons work cleanly', () => {
  const { objectives } = scienceModule.getCurriculum();
  assert.equal(objectives.length, 8);

  for (const obj of objectives) {
    const keys = new Set();
    for (let i = 0; i < 12; i++) {
      const q = scienceModule.generateQuestion({
        yearGroup: obj.yearGroup,
        topicId: obj.topicId,
        objectiveId: obj.id,
        tier: (i % 3) + 1,
        excludeKeys: keys
      });
      assert.equal(keys.has(q.contentKey), false);
      keys.add(q.contentKey);
      assert.ok(q.studyCard?.diagramHTML?.includes('<svg'));
    }

    const lesson = scienceModule.getConceptLesson(obj.id);
    assert.ok(lesson, `Expected a Science concept lesson mapped to ${obj.id}`);
    assert.equal(lesson.yearGroup, obj.yearGroup);
    assert.ok(lesson.steps.length >= 3);
    assert.equal(lesson.tryIt.check(lesson.tryIt.initialInput).correct, false);
  }

  const circuitLesson = scienceModule.getConceptLesson('science.year6.electricity_circuits');
  assert.equal(circuitLesson.tryIt.check({ choice: 'dim' }).correct, true);

  const shadowLesson = scienceModule.getConceptLesson('science.year3.light_shadows');
  assert.equal(shadowLesson.tryIt.check({ choice: 'height' }).correct, true);
  assert.equal(scienceModule.listConceptLessons('year3').length, 2);
  assert.equal(scienceModule.listConceptLessons('year6').length, 2);
});

test('Science formatPrintable produces clean HTML and displayAnswer across all modes', () => {
  for (const mode of ['mcq', 'cloze', 'find-and-copy']) {
    const u = getAllScienceUnits('year6').find(unit => unit.questions.some(q => q.interactionMode === mode));
    const q = u.questions.find(item => item.interactionMode === mode);
    const printed = scienceModule.formatPrintable({ ...q, studyCard: u }, 0);
    assert.ok(printed.html.includes('<strong>1.</strong>'));
    assert.ok(printed.displayAnswer.length > 0);
  }
});
