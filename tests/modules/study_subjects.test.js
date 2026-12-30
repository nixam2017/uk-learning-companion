import test from 'node:test';
import assert from 'node:assert/strict';

import historyModule from '../../public/modules/history/module.js';
import geographyModule from '../../public/modules/geography/module.js';
import computingModule from '../../public/modules/computing/module.js';
import writingModule from '../../public/modules/english-writing/module.js';
import { validateModuleContract } from '../../public/core/contracts.js';

const STUDY_MODULES = [historyModule, geographyModule, computingModule, writingModule];

function normText(s) {
  return String(s || '')
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

test('History, Geography, Computing & English Writing conform to SubjectModule v1.0 with role study', () => {
  for (const mod of STUDY_MODULES) {
    const check = validateModuleContract(mod);
    assert.equal(check.valid, true, `${mod.id}: ${check.errors.join('; ')}`);
    assert.equal(mod.role, 'study', `${mod.id} role`);
    assert.deepEqual(mod.supportedYears, ['year3', 'year6']);
    assert.ok(mod.icon, `${mod.id} missing icon`);
    assert.ok(mod.tagline, `${mod.id} missing tagline`);
    assert.ok(mod.accentColor, `${mod.id} missing accentColor`);
  }
});

test('All 28 Study Units (336 questions across History, Geography, Computing & English Writing) pass full checks', () => {
  let grandTotal = 0;

  for (const mod of STUDY_MODULES) {
    const expectedUnits = mod.id === 'computing' ? 10 : mod.id === 'geography' ? 7 : 6;
    const expectedQuestions = expectedUnits * 12;
    const { topics, objectives } = mod.getCurriculum();
    assert.equal(topics.length, expectedUnits, `${mod.id} should have ${expectedUnits} topics`);
    assert.equal(objectives.length, expectedUnits, `${mod.id} should have ${expectedUnits} objectives`);

    const units = mod.getStudyUnits();
    assert.equal(units.length, expectedUnits, `${mod.id} should have ${expectedUnits} units`);

    let modTotal = 0;
    for (const unit of units) {
      assert.ok(unit.questions.length >= 12, `${mod.id}/${unit.id} should have >= 12 questions`);

      const rich = mod.getStudyUnit(unit.topicId);
      assert.ok(rich.diagramHTML.includes('<svg'), `${mod.id}/${unit.id} missing SVG diagram`);
      assert.ok(unit.hook?.length > 15, `${mod.id}/${unit.id} missing hook`);
      assert.ok(unit.takeaways?.length >= 3, `${mod.id}/${unit.id} missing takeaways`);
      assert.ok(unit.deepDive?.length >= 3, `${mod.id}/${unit.id} missing deepDive cards`);
      assert.ok(unit.didYouKnow?.length >= 2, `${mod.id}/${unit.id} missing didYouKnow`);
      assert.ok(unit.myths?.length >= 2, `${mod.id}/${unit.id} missing myths`);
      assert.ok(unit.miniCheck?.options?.length >= 3, `${mod.id}/${unit.id} missing miniCheck`);
      assert.ok(
        unit.miniCheck.correctIndex >= 0 && unit.miniCheck.correctIndex < unit.miniCheck.options.length,
        `${mod.id}/${unit.id} invalid miniCheck.correctIndex`
      );
      assert.ok(unit.glossary?.length >= 4, `${mod.id}/${unit.id} missing glossary`);

      const joined = normText(unit.paragraphs.join(' '));

      for (const q of unit.questions) {
        modTotal += 1;
        grandTotal += 1;
        assert.ok(q.hints?.length >= 3, `${q.id} missing 3 hints`);

        if (q.interactionMode === 'mcq') {
          const ans = q.payload.answer;
          assert.ok(q.payload.options.some(o => o.id === ans), `${q.id} answer missing`);
          assert.equal(mod.checkSubmission({ ...q, studyCard: unit }, { choice: ans }).correct, true);
          const wrong = q.payload.options.find(o => o.id !== ans).id;
          assert.equal(mod.checkSubmission({ ...q, studyCard: unit }, { choice: wrong }).correct, false);
          assert.equal(mod.checkSubmission({ ...q, studyCard: unit }, { choice: '' }).correct, false);
        } else if (q.interactionMode === 'cloze') {
          const ans = q.payload.answer;
          assert.ok(q.payload.options.includes(ans), `${q.id} cloze answer missing`);
          assert.equal(mod.checkSubmission({ ...q, studyCard: unit }, { choice: ans }).correct, true);
          const wrong = q.payload.options.find(o => o !== ans);
          assert.equal(mod.checkSubmission({ ...q, studyCard: unit }, { choice: wrong }).correct, false);
        } else if (q.interactionMode === 'find-and-copy') {
          const accepted = q.payload.acceptedAnswers;
          assert.ok(accepted.length >= 1, `${q.id} missing acceptedAnswers`);
          for (const ans of accepted) {
            assert.ok(
              joined.includes(normText(ans)),
              `${q.id} acceptedAnswer "${ans}" missing from ${mod.id}/${unit.id} study paragraphs`
            );
          }
          assert.equal(mod.checkSubmission({ ...q, studyCard: unit }, { text: accepted[0] }).correct, true);
          assert.equal(mod.checkSubmission({ ...q, studyCard: unit }, { text: `“${accepted[0].toUpperCase()}.”` }).correct, true);
          assert.equal(mod.checkSubmission({ ...q, studyCard: unit }, { text: '' }).correct, false);
          assert.equal(mod.checkSubmission({ ...q, studyCard: unit }, { text: 'wronganswerxyz' }).correct, false);
        } else {
          assert.fail(`Unexpected interactionMode ${q.interactionMode} in ${q.id}`);
        }
      }
    }

    assert.ok(modTotal >= expectedQuestions, `${mod.id} should contain >= ${expectedQuestions} questions, got ${modTotal}`);
  }

  assert.ok(grandTotal >= 464, `Expected >= 464 enriched study questions, got ${grandTotal}`);
});

test('Every objective in History, Geography, Computing & English Writing generates >= 12 unique items, Lessons & Printable HTML', () => {
  for (const mod of STUDY_MODULES) {
    const { objectives } = mod.getCurriculum();

    for (const obj of objectives) {
      const keys = new Set();
      for (let i = 0; i < 12; i++) {
        const q = mod.generateQuestion({
          yearGroup: obj.yearGroup,
          topicId: obj.topicId,
          objectiveId: obj.id,
          tier: (i % 3) + 1,
          excludeKeys: keys
        });
        assert.equal(keys.has(q.contentKey), false, `Duplicate contentKey in ${obj.id}`);
        keys.add(q.contentKey);
        assert.ok(q.studyCard?.diagramHTML?.includes('<svg'), `${obj.id} generated item missing SVG`);
      }

      const lesson = mod.getConceptLesson(obj.id);
      assert.ok(lesson, `Expected concept lesson mapped to ${obj.id}`);
      assert.equal(lesson.yearGroup, obj.yearGroup);
      assert.ok(lesson.steps.length >= 3, `${lesson.id} missing 3+ animated steps`);
      for (const st of lesson.steps) {
        const visual = st.renderVisual();
        assert.ok(typeof visual === 'string' && visual.length > 20, `${lesson.id} step visual empty`);
      }
      assert.equal(lesson.tryIt.check(lesson.tryIt.initialInput).correct, false);
      const renderedTry = lesson.tryIt.render(lesson.tryIt.initialInput);
      const matches = [...renderedTry.matchAll(/data-lesson-choice="([^"]+)"/g)].map(m => m[1]);
      assert.ok(matches.length >= 2, `${lesson.id} tryIt missing interactive choices`);
      assert.ok(
        matches.some(choice => lesson.tryIt.check({ choice }).correct === true),
        `${lesson.id} tryIt has no winning choice`
      );
    }

    const minLessons = mod.id === 'computing' ? 2 : 1;
    assert.ok(mod.listConceptLessons('year3').length >= minLessons, `${mod.id} missing year3 lessons`);
    assert.ok(mod.listConceptLessons('year6').length >= minLessons, `${mod.id} missing year6 lessons`);
    if (mod.id === 'computing') {
      assert.equal(mod.listConceptLessons('year3').length, 5, 'computing Y3 should expose all 5 Y3 topic guides');
      assert.equal(mod.listConceptLessons('year6').length, 5, 'computing Y6 should expose all 5 Y6 topic guides');
      for (const yg of ['year3', 'year6']) {
        const mcqs = mod.getStudyUnits(yg).flatMap(u => u.questions).filter(q => q.interactionMode === 'mcq');
        const counts = { A: 0, B: 0, C: 0, D: 0 };
        for (const q of mcqs) counts[q.payload.answer] = (counts[q.payload.answer] || 0) + 1;
        for (const l of ['A', 'B', 'C', 'D']) {
          const share = counts[l] / mcqs.length;
          assert.ok(share >= 0.15 && share <= 0.35, `computing ${yg} MCQ option ${l} skewed (${counts[l]}/${mcqs.length})`);
        }
      }
    }

    for (const mode of ['mcq', 'cloze', 'find-and-copy']) {
      const unit = mod.getStudyUnits().find(u => u.questions.some(q => q.interactionMode === mode));
      assert.ok(unit, `${mod.id} missing mode ${mode}`);
      const q = unit.questions.find(item => item.interactionMode === mode);
      const printed = mod.formatPrintable({ ...q, studyCard: unit }, 0);
      assert.ok(printed.html.includes('<strong>1.</strong>'));
      assert.ok(printed.displayAnswer.length > 0);
      assert.doesNotMatch(printed.html, /\*\*|`/);
    }

    // Regression check for US spelling leaks in Study Units
    for (const u of mod.getStudyUnits()) {
      const blob = JSON.stringify({
        title: u.title,
        hook: u.hook,
        takeaways: u.takeaways,
        deepDive: u.deepDive,
        didYouKnow: u.didYouKnow,
        myths: u.myths,
        miniCheck: u.miniCheck,
        glossary: u.glossary,
        paragraphs: u.paragraphs,
        questions: u.questions
      });
      assert.doesNotMatch(
        blob,
        /\b(harbor|sneakers|traveling|visualize|civilization|pressurized|binary math|meter sticks|SVG center|toward center)\b/i,
        `US spelling leak found in ${mod.id}/${u.id}`
      );
    }
  }
});
