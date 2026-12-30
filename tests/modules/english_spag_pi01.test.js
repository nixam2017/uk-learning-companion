import test from 'node:test';
import assert from 'node:assert/strict';
import { generateGrammarPunctuationPool } from '../../public/modules/english-spag/grammar_templates.js';
import { getExtraGrammarPunctuationPool } from '../../public/modules/english-spag/grammar_extra.js';
import { getSatsExtraSkillsPool } from '../../public/modules/english-spag/grammar_sats_skills.js';
import spagModule from '../../public/modules/english-spag/module.js';

test('Sprint 07 — Every existing SPaG Grammar & Punctuation objective has >= 30 unique items', () => {
  const combined = [...generateGrammarPunctuationPool(Math.random), ...getExtraGrammarPunctuationPool()];
  const byObj = new Map();
  for (const item of combined) {
    if (!byObj.has(item.objectiveId)) byObj.set(item.objectiveId, new Set());
    byObj.get(item.objectiveId).add(item.contentKey);
  }
  const required = [
    'spag.year3.grammar.word_classes',
    'spag.year3.grammar.determiners_a_an',
    'spag.year3.grammar.prepositions',
    'spag.year3.clauses.conjunctions',
    'spag.year3.tense.present_perfect',
    'spag.year3.punctuation.speech_marks',
    'spag.year3.punctuation.apostrophes',
    'spag.year6.grammar.modal_determiners',
    'spag.year6.grammar.contextual_word_class',
    'spag.year6.clauses.relative_subordinate',
    'spag.year6.grammar.passive_subjunctive',
    'spag.year6.punctuation.colons_semicolons',
    'spag.year6.punctuation.hyphens_parenthesis'
  ];
  for (const obj of required) {
    const count = byObj.get(obj)?.size || 0;
    assert.ok(count >= 30, `Expected >= 30 unique items for ${obj}, got ${count}`);
  }
  for (const item of getExtraGrammarPunctuationPool()) {
    assert.equal(item.hints.length, 3, `Expected 3 hints on ${item.contentKey}`);
  }
});

test('Sprint 08 — All 8 new KS2 SATs & IXL G&P objectives deliver >= 14 unique items & valid grading', () => {
  const pool = getSatsExtraSkillsPool();
  const byObj = new Map();
  for (const item of pool) {
    if (!byObj.has(item.objectiveId)) byObj.set(item.objectiveId, new Set());
    byObj.get(item.objectiveId).add(item.contentKey);
    assert.equal(item.hints.length, 3, `Expected 3 hints on ${item.contentKey}`);
  }
  const newObjs = [
    'spag.year3.sentences.types',
    'spag.year3.morphology.irregulars',
    'spag.year6.vocab.synonyms_antonyms',
    'spag.year6.vocab.greek_latin_roots',
    'spag.year6.grammar.subject_object',
    'spag.year6.grammar.formal_register_tags',
    'spag.year6.punctuation.bullets_ellipsis',
    'spag.year6.cohesion.adverbials'
  ];
  for (const obj of newObjs) {
    const count = byObj.get(obj)?.size || 0;
    assert.ok(count >= 14, `Expected >= 14 unique items for ${obj}, got ${count}`);
    const seen = new Set();
    for (let i = 0; i < 10; i++) {
      const q = spagModule.generateQuestion({
        yearGroup: obj.includes('.year6.') ? 'year6' : 'year3',
        objectiveId: obj,
        tier: 2,
        excludeKeys: seen
      });
      assert.equal(q.objectiveId, obj);
      assert.equal(seen.has(q.contentKey), false, `Duplicate on ${obj}`);
      seen.add(q.contentKey);
      const printable = spagModule.formatPrintable(q, i);
      assert.ok(printable.html.length > 20 && printable.displayAnswer.length > 0);
      if (q.interactionMode === 'token-select') {
        assert.equal(spagModule.checkSubmission(q, { selectedIndex: q.payload.answerIndices[0] }).correct, true);
      } else {
        assert.equal(spagModule.checkSubmission(q, { choice: q.payload.answer }).correct, true);
      }
    }
  }
});
