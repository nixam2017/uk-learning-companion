import test from 'node:test';
import assert from 'node:assert/strict';

import scienceModule from '../../public/modules/science/module.js';
import { validateModuleContract } from '../../public/core/contracts.js';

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

test('All 16 Science Study Units (10 statutory + 6 Y4/Y5 bridge) pass integrity, rich UI & checkSubmission checks', () => {
  const units = scienceModule.getStudyUnits();
  assert.equal(units.length, 16);

  let total = 0;
  for (const unit of units) {
    assert.ok(unit.questions.length >= 12, `${unit.id} should have >= 12 questions`);

    const richUnit = scienceModule.getStudyUnit(unit.topicId);
    assert.ok(richUnit.diagramHTML.includes('<svg'), `${unit.id} missing SVG diagram`);
    assert.ok(unit.hook?.length > 15, `${unit.id} missing hook`);
    assert.ok(unit.takeaways?.length >= 3, `${unit.id} missing takeaways`);
    assert.ok(unit.deepDive?.length >= 3, `${unit.id} missing deepDive cards`);
    assert.ok(unit.didYouKnow?.length >= 2, `${unit.id} missing didYouKnow facts`);
    assert.ok(unit.myths?.length >= 2, `${unit.id} missing myth vs truth pairs`);
    assert.ok(unit.miniCheck?.options?.length >= 3, `${unit.id} missing miniCheck`);
    assert.ok(unit.glossary?.length >= 4, `${unit.id} missing glossary`);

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
        for (const ans of accepted) {
          assert.ok(
            joined.includes(normText(ans)),
            `${q.id} acceptedAnswer "${ans}" missing from unit ${unit.id}`
          );
        }
        assert.equal(scienceModule.checkSubmission({ ...q, studyCard: unit }, { text: accepted[0] }).correct, true);
        assert.equal(scienceModule.checkSubmission({ ...q, studyCard: unit }, { text: `“${accepted[0].toUpperCase()}.”` }).correct, true);
        assert.equal(scienceModule.checkSubmission({ ...q, studyCard: unit }, { text: '' }).correct, false);
        assert.equal(scienceModule.checkSubmission({ ...q, studyCard: unit }, { text: 'wrongtermxyz' }).correct, false);
      } else {
        assert.fail(`Unexpected Science interactionMode ${q.interactionMode}`);
      }
    }
  }

  assert.ok(total >= 192, `Expected >= 192 science questions, got ${total}`);
});

test('All 16 Science objectives yield >= 12 unique items and animated Concept Lessons work cleanly', () => {
  const { objectives } = scienceModule.getCurriculum();
  assert.equal(objectives.length, 16);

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
  assert.equal(scienceModule.listConceptLessons('year3').length, 8);
  assert.equal(scienceModule.listConceptLessons('year6').length, 8);
});

test('Science formatPrintable produces clean HTML and displayAnswer across all modes', () => {
  for (const mode of ['mcq', 'cloze', 'find-and-copy']) {
    const u = scienceModule.getStudyUnits('year6').find(unit => unit.questions.some(q => q.interactionMode === mode));
    const q = u.questions.find(item => item.interactionMode === mode);
    const printed = scienceModule.formatPrintable({ ...q, studyCard: u }, 0);
    assert.ok(printed.html.includes('<strong>1.</strong>'));
    assert.ok(printed.displayAnswer.length > 0);
  }
});
