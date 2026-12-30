import test from 'node:test';
import assert from 'node:assert/strict';
import { validateModuleContract } from '../../public/core/contracts.js';
import spagModule from '../../public/modules/english-spag/module.js';
import { getSpagCandidateCount, generateSpellingTestSession } from '../../public/modules/english-spag/generators.js';
import {
  buildMaskedPattern,
  buildDictationSegments,
  computeLetterDiff,
  getSpellingWordCounts,
  getSpellingPool
} from '../../public/modules/english-spag/spelling_data.js';
import { parseCustomSpellingWords, createDefaultWorkspace } from '../../public/core/storage.js';
import { mergeWorkspaces } from '../../public/core/sync.js';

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

test('spelling bank covers 100% of DfE Year 3/4 and Year 5/6 statutory lists plus KS1 bridge & homophones', () => {
  const counts = getSpellingWordCounts();
  assert.ok(counts.ks1Bridge >= 18);
  assert.ok(counts.y34Statutory >= 98);
  assert.ok(counts.y56Statutory >= 100);
  assert.ok(counts.homophones >= 28);

  const poolWords = new Set(
    getSpellingPool()
      .map(i => (i.word || i.answer || i.correction || '').toLowerCase())
      .filter(Boolean)
  );

  const requiredY34 = [
    'accident', 'actual', 'address', 'answer', 'appear', 'arrive', 'believe', 'bicycle', 'breath', 'breathe',
    'build', 'busy', 'business', 'calendar', 'caught', 'centre', 'century', 'certain', 'circle', 'complete',
    'consider', 'continue', 'decide', 'describe', 'different', 'difficult', 'disappear', 'early', 'earth', 'eight',
    'eighth', 'enough', 'exercise', 'experience', 'experiment', 'extreme', 'famous', 'favourite', 'february', 'forward',
    'forwards', 'fruit', 'grammar', 'group', 'guard', 'guide', 'heard', 'heart', 'height', 'history',
    'imagine', 'increase', 'important', 'interest', 'island', 'knowledge', 'learn', 'length', 'library', 'material',
    'medicine', 'mention', 'minute', 'natural', 'naughty', 'notice', 'occasion', 'opposite', 'ordinary', 'particular',
    'peculiar', 'perhaps', 'popular', 'position', 'possess', 'possession', 'possible', 'potatoes', 'pressure', 'probably',
    'promise', 'purpose', 'quarter', 'question', 'recent', 'regular', 'reign', 'remember', 'sentence', 'separate',
    'special', 'straight', 'strange', 'strength', 'suppose', 'surprise', 'therefore', 'though', 'although', 'thought',
    'through', 'various', 'weight', 'woman', 'women'
  ];
  const requiredY56 = [
    'accommodate', 'accompany', 'according', 'achieve', 'aggressive', 'amateur', 'ancient', 'apparent', 'appreciate', 'attached',
    'available', 'average', 'awkward', 'bargain', 'bruise', 'category', 'cemetery', 'committee', 'communicate', 'community',
    'competition', 'conscience', 'conscious', 'controversy', 'convenience', 'correspond', 'criticise', 'curiosity', 'definite', 'desperate',
    'determined', 'develop', 'dictionary', 'disastrous', 'embarrass', 'environment', 'equip', 'equipped', 'equipment', 'especially',
    'exaggerate', 'excellent', 'existence', 'explanation', 'familiar', 'foreign', 'forty', 'frequently', 'government', 'guarantee',
    'harass', 'hindrance', 'identity', 'immediate', 'immediately', 'individual', 'interfere', 'interrupt', 'language', 'leisure',
    'lightning', 'marvellous', 'mischievous', 'muscle', 'necessary', 'neighbour', 'nuisance', 'occupy', 'occur', 'opportunity',
    'parliament', 'persuade', 'physical', 'prejudice', 'privilege', 'profession', 'programme', 'pronunciation', 'queue', 'recognise',
    'recommend', 'relevant', 'restaurant', 'rhyme', 'rhythm', 'sacrifice', 'secretary', 'shoulder', 'signature', 'sincere',
    'sincerely', 'soldier', 'stomach', 'sufficient', 'suggest', 'symbol', 'system', 'temperature', 'thorough', 'twelfth',
    'variety', 'vegetable', 'vehicle', 'yacht'
  ];

  const missingY34 = requiredY34.filter(w => !poolWords.has(w));
  const missingY56 = requiredY56.filter(w => !poolWords.has(w));
  assert.deepEqual(missingY34, [], `Missing Y3/4 statutory words: ${missingY34.join(', ')}`);
  assert.deepEqual(missingY56, [], `Missing Y5/6 statutory words: ${missingY56.join(', ')}`);
});

test('spelling test studio modes, letter diff, SATs Paper 2 mock, lessons, print script & custom lists work end-to-end', () => {
  // Pure helpers
  const masked = buildMaskedPattern('necessary', 'DfE Y5/6 List');
  assert.ok(masked.missingCount >= 2 && masked.missingCount <= 4);
  assert.ok(masked.display.includes('_'));

  const segs = buildDictationSegments('accommodate', 'The hostel can ', ' forty hikers.');
  assert.equal(segs.length, 3);
  assert.ok(segs[0].includes('blank'));
  assert.equal(segs[1], 'accommodate');
  assert.ok(segs[2].includes('accommodate'));

  const diff = computeLetterDiff('accomodate', 'accommodate');
  assert.ok(diff.some(d => d.status === 'match'));
  assert.ok(diff.some(d => d.status === 'missing' && d.ch === 'm'));

  // All 4 dedicated modes + mixed + SATs Paper 2 mock (20 unique words!)
  for (const mode of ['options', 'gap', 'dictation', 'proofread', 'mixed']) {
    const items = generateSpellingTestSession({ mode, yearGroup: 'year6', count: 8 });
    assert.equal(items.length, 8);
    assert.equal(new Set(items.map(q => q.contentKey)).size, 8);
    if (mode === 'options') {
      assert.ok(items.every(q => q.interactionMode === 'cloze'));
      assert.ok(items.every(q => q.objectiveId.includes('.homophones') ? q.payload.options.length >= 2 : q.payload.options.length === 4));
    }
    if (mode === 'gap') assert.ok(items.every(q => q.interactionMode === 'spell-input' && q.payload.variant === 'gap' && q.payload.maskedPattern));
    if (mode === 'dictation') assert.ok(items.every(q => q.interactionMode === 'spell-input' && q.payload.variant === 'dictation' && q.payload.dictationSegments.length === 3));
    if (mode === 'proofread') assert.ok(items.every(q => q.interactionMode === 'token-select' && q.payload.correction));
  }

  const mockY6 = generateSpellingTestSession({ mode: 'sats-mock', yearGroup: 'year6' });
  assert.equal(mockY6.length, 20);
  assert.equal(new Set(mockY6.map(q => q.payload.word.toLowerCase())).size, 20);
  const printedMock = spagModule.formatPrintable(mockY6[0], 0);
  assert.ok(!printedMock.html.toLowerCase().includes(mockY6[0].payload.word.toLowerCase()), 'Pupil sheet must not leak target word');
  assert.ok(printedMock.displayAnswer.includes('Read:'), 'Page 2 mark scheme should include read-aloud script');

  const wrongRes = spagModule.checkSubmission(mockY6[0], { text: 'zzwrong' });
  assert.equal(wrongRes.correct, false);
  assert.ok(Array.isArray(wrongRes.diff) && wrongRes.diff.length > 0);

  const mockY3 = generateSpellingTestSession({ mode: 'sats-mock', yearGroup: 'year3' });
  assert.equal(mockY3.length, 12);
  assert.equal(new Set(mockY3.map(q => q.payload.word.toLowerCase())).size, 12);

  // Concept lessons & interactive checks
  const lessonsY3 = spagModule.listConceptLessons('year3');
  const lessonsY6 = spagModule.listConceptLessons('year6');
  assert.equal(lessonsY3.length, 7);
  assert.equal(lessonsY6.length, 8);
  for (const l of [...lessonsY3, ...lessonsY6]) {
    assert.ok(l.steps.length >= 3);
    assert.ok(l.steps.every(s => s.renderVisual().length > 20));
    assert.equal(typeof l.tryIt.check, 'function');
  }

  // Custom weekly school spelling list parsing, generation & sync merging
  const parsed = parseCustomSpellingWords('separate, necessary\naccommodate; "rhythm", separate, 123bad');
  assert.deepEqual(parsed, ['separate', 'necessary', 'accommodate', 'rhythm']);
  const customItems = generateSpellingTestSession({
    mode: 'custom',
    yearGroup: 'year3',
    customWords: parsed,
    customListTitle: 'Friday Test'
  });
  assert.equal(customItems.length, 4);
  assert.ok(customItems.every(q => q.isCustomSpelling));

  const wsLocal = createDefaultWorkspace(new Date('2026-12-30T10:00:00Z'));
  const wsRemote = createDefaultWorkspace(new Date('2026-12-30T10:00:00Z'));
  wsRemote.customSpellingLists.year3 = { title: 'Friday Test', words: parsed, updatedAt: 9999 };
  const merged = mergeWorkspaces(wsLocal, wsRemote);
  assert.deepEqual(merged.customSpellingLists.year3.words, parsed);
});
