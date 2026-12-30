/**
 * Unified Parametric + Static Pool Generator for KS2 English SPaG (Year 3 & Year 6 SATs GPS).
 * Supports session/cross-session deduplication via req.excludeKeys and deterministic shuffling via req.rng.
 */

import { SPAG_OBJECTIVES } from './curriculum.js';
import { getSpellingPool, buildCustomSpellingQuestion } from './spelling_data.js';
import { generateGrammarPunctuationPool } from './grammar_templates.js';
import { getExtraGrammarPunctuationPool } from './grammar_extra.js';
import { getSatsExtraSkillsPool } from './grammar_sats_skills.js';
import { getBridgeY45SpagPool } from './grammar_bridge_y45.js';

const OBJECTIVE_BY_ID = new Map(SPAG_OBJECTIVES.map(o => [o.id, o]));
const SPELLING_POOL = getSpellingPool();

function pick(arr, rng = Math.random) {
  return arr[Math.floor(rng() * arr.length)];
}

function shuffle(arr, rng = Math.random) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function uid(rng = Math.random) {
  return 'spag_' + Math.floor(rng() * 1e9).toString(36);
}

function toExcludeSet(excludeKeys) {
  if (!excludeKeys) return null;
  if (excludeKeys instanceof Set) return excludeKeys;
  if (Array.isArray(excludeKeys)) return new Set(excludeKeys);
  return null;
}

export function getSpagCandidateCount() {
  return SPELLING_POOL.length + generateGrammarPunctuationPool(Math.random).length + getExtraGrammarPunctuationPool().length + getSatsExtraSkillsPool().length + getBridgeY45SpagPool().length;
}

export function generateSpagQuestion(req = {}) {
  const rng = req.rng || Math.random;
  const targetTier = req.tier || 2;
  const yearGroup = req.yearGroup || (req.objectiveId?.includes('.year6.') ? 'year6' : 'year3');
  const excludeSet = toExcludeSet(req.excludeKeys);
  const spellingMode = req.spellingMode || null;

  const combinedPool = spellingMode
    ? SPELLING_POOL
    : [...SPELLING_POOL, ...generateGrammarPunctuationPool(rng), ...getExtraGrammarPunctuationPool(), ...getSatsExtraSkillsPool(), ...getBridgeY45SpagPool()];

  let scopeCandidates = combinedPool.filter(item => {
    const obj = OBJECTIVE_BY_ID.get(item.objectiveId);
    if (!obj) return false;
    if (req.objectiveId && item.objectiveId !== req.objectiveId) return false;
    if (!req.objectiveId && req.topicId && obj.topicId !== req.topicId) return false;
    if (!req.objectiveId && !req.topicId && obj.yearGroup !== yearGroup) return false;
    if (spellingMode && item.spellingMode !== spellingMode) return false;
    return true;
  });

  if (!scopeCandidates.length && spellingMode) {
    scopeCandidates = SPELLING_POOL.filter(item => {
      const obj = OBJECTIVE_BY_ID.get(item.objectiveId);
      return obj && obj.yearGroup === yearGroup && item.spellingMode === spellingMode;
    });
  }
  if (!scopeCandidates.length) {
    scopeCandidates = combinedPool.filter(item => OBJECTIVE_BY_ID.get(item.objectiveId)?.yearGroup === yearGroup);
  }
  if (!scopeCandidates.length) scopeCandidates = combinedPool;

  const tierCandidates = scopeCandidates.filter(c => c.tier === targetTier);
  const preferredPool = spellingMode ? scopeCandidates : (tierCandidates.length ? tierCandidates : scopeCandidates);

  let candidates = preferredPool;
  if (excludeSet && excludeSet.size > 0) {
    const wordExcluded = c => excludeSet.has(c.contentKey) || (c.word && excludeSet.has(`word:${c.word}`));
    const freshInTier = preferredPool.filter(c => !wordExcluded(c));
    if (freshInTier.length > 0) {
      candidates = freshInTier;
    } else {
      const freshByKey = preferredPool.filter(c => !excludeSet.has(c.contentKey));
      if (freshByKey.length > 0) {
        candidates = freshByKey;
      } else {
        // Fall back to fresh items in other tiers of the same topic/objective before repeating
        const freshInScope = scopeCandidates.filter(c => !excludeSet.has(c.contentKey));
        if (freshInScope.length > 0) candidates = freshInScope;
      }
    }
  }

  const chosen = pick(candidates, rng);
  const obj = OBJECTIVE_BY_ID.get(chosen.objectiveId);

  let payload;
  let speechText;

  if (chosen.interactionMode === 'token-select') {
    payload = {
      tokens: chosen.tokens,
      answerIndices: chosen.answerIndices,
      correction: chosen.correction || null,
      mnemonic: chosen.mnemonic || null
    };
    speechText = `${chosen.promptText} ${chosen.tokens.join(' ')}`;
  } else if (chosen.interactionMode === 'cloze') {
    payload = {
      sentenceParts: chosen.sentenceParts,
      options: shuffle(chosen.options, rng),
      answer: chosen.answer,
      word: chosen.word || chosen.answer,
      mnemonic: chosen.mnemonic || null
    };
    speechText = `${chosen.promptText} ${chosen.sentenceParts.join(' blank ')}`;
  } else if (chosen.interactionMode === 'spell-input') {
    payload = {
      word: chosen.word,
      sentenceParts: chosen.sentenceParts,
      ruleCue: chosen.ruleCue || 'DfE Spelling',
      variant: chosen.variant || 'dictation',
      maskedPattern: chosen.maskedPattern || null,
      dictationSegments: chosen.dictationSegments || null,
      mnemonic: chosen.mnemonic || null
    };
    speechText = chosen.speechText || `Spell the word ${chosen.word}. ${chosen.sentenceParts.join(` ${chosen.word} `)}`;
  } else {
    // MCQ: preserve explicit A/B/C/D ordering if options already have id labels
    const opts = chosen.options || [];
    payload = { options: opts, answer: chosen.answer };
    speechText = chosen.promptText;
  }

  return {
    id: uid(rng),
    contentKey: chosen.contentKey || `${obj.id}:${chosen.promptText}`,
    moduleId: 'english-spag',
    objectiveId: obj.id,
    yearGroup: obj.yearGroup,
    domain: obj.domain,
    topicId: obj.topicId,
    tier: chosen.tier,
    patternTag: obj.id,
    examTags: obj.examTags || [],
    kind: chosen.interactionMode,
    interactionMode: chosen.interactionMode,
    spellingMode: chosen.spellingMode || null,
    usesNumpad: false,
    marks: 1,
    expectedSeconds: obj.yearGroup === 'year6' ? 35 : 40,
    promptText: chosen.promptText,
    speechText,
    hints: chosen.hints,
    payload
  };
}

/**
 * Generates a word-unique Spelling Test session in any requested mode:
 * 'options' | 'gap' | 'dictation' | 'proofread' | 'mixed' | 'sats-mock' | 'custom'.
 */
export function generateSpellingTestSession({
  mode = 'mixed',
  yearGroup = 'year3',
  count = 8,
  customWords = [],
  customListTitle = 'My School Spelling List',
  excludeKeys = [],
  rng = Math.random
} = {}) {
  if (mode === 'custom' && Array.isArray(customWords) && customWords.length > 0) {
    const cleanList = [...new Set(customWords.map(w => String(w || '').trim()).filter(Boolean))].slice(0, 25);
    const chosenMode = cleanList.length ? 'mixed' : 'dictation';
    return cleanList.map((w, i) => buildCustomSpellingQuestion(w, {
      mode: chosenMode === 'mixed' ? (['options', 'gap', 'dictation'][i % 3]) : chosenMode,
      yearGroup,
      listTitle: customListTitle,
      rng,
      index: i
    }));
  }

  const targetCount = mode === 'sats-mock'
    ? (yearGroup === 'year6' ? 20 : 12)
    : Math.max(4, Math.min(25, Number(count) || 8));

  const used = new Set(excludeKeys instanceof Set ? excludeKeys : (Array.isArray(excludeKeys) ? excludeKeys : []));
  const items = [];
  const modeCycle = ['options', 'gap', 'proofread', 'dictation'];

  for (let i = 0; i < targetCount; i++) {
    const reqMode = mode === 'sats-mock'
      ? 'dictation'
      : mode === 'mixed'
        ? modeCycle[i % modeCycle.length]
        : mode;

    const q = generateSpagQuestion({
      yearGroup,
      spellingMode: reqMode,
      tier: mode === 'sats-mock' ? 3 : (reqMode === 'options' ? 1 : reqMode === 'dictation' ? 3 : 2),
      excludeKeys: used,
      rng
    });
    used.add(q.contentKey);
    if (q.payload?.word) used.add(`word:${String(q.payload.word).toLowerCase()}`);
    if (q.spellingMode === 'proofread' && q.payload?.correction) used.add(`word:${String(q.payload.correction).toLowerCase()}`);
    items.push(q);
  }
  return items;
}
