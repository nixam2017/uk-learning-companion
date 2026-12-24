/**
 * English Reading & Comprehension Question Generator.
 * Prioritises passage cohesion (`preferredPassageId`) for Sprints, Print Sheets, and Evaluations
 * while guaranteeing zero repeated `contentKey` values via `excludeKeys`.
 */

import { normalizeHint, normalizeTier } from '../../core/contracts.js';
import { READING_OBJECTIVES } from './curriculum.js';
import { Y3_PASSAGES } from './passages_y3.js';
import { Y6_PASSAGES } from './passages_y6.js';

const ALL_PASSAGES = [...Y3_PASSAGES, ...Y6_PASSAGES];
const OBJ_MAP = new Map(READING_OBJECTIVES.map(o => [o.id, o]));

const ALL_ITEMS = ALL_PASSAGES.flatMap(passage =>
  passage.questions.map(q => ({
    passage,
    question: q,
    contentKey: `reading:${passage.id}:${q.id}`
  }))
);

function shuffleWithRng(list, rng) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function closestTierSubset(items, targetTier) {
  if (!items.length) return items;
  let bestDist = Infinity;
  for (const item of items) {
    const dist = Math.abs(item.question.tier - targetTier);
    if (dist < bestDist) bestDist = dist;
  }
  return items.filter(item => Math.abs(item.question.tier - targetTier) === bestDist);
}

function clonePayload(q, rng) {
  const p = q.payload || {};
  if (q.interactionMode === 'mcq') {
    return {
      ...p,
      options: (p.options || []).map(o => ({ ...o }))
    };
  }
  if (q.interactionMode === 'cloze') {
    return {
      ...p,
      sentenceParts: [...(p.sentenceParts || ['', ''])],
      options: shuffleWithRng(p.options || [], rng)
    };
  }
  if (q.interactionMode === 'passage-evidence') {
    return {
      ...p,
      answerSentenceIndices: [...(p.answerSentenceIndices || [])]
    };
  }
  if (q.interactionMode === 'find-and-copy') {
    return {
      ...p,
      acceptedAnswers: [...(p.acceptedAnswers || [])]
    };
  }
  return { ...p };
}

function buildHints(q, passage) {
  const src = Array.isArray(q.hints) ? q.hints : [];
  return [
    src[0] || `Re-read "${passage.title}" carefully for clues.`,
    src[1] || 'Look closely at the named paragraph or stanza.',
    src[2] || q.explanation || 'Check the exact wording in the passage.'
  ].map(h => normalizeHint(h));
}

export function getAllReadingPassages(yearGroup = null) {
  if (!yearGroup) return ALL_PASSAGES;
  return ALL_PASSAGES.filter(p => p.yearGroup === yearGroup);
}

export function generateReadingQuestion(req = {}) {
  const rng = typeof req.rng === 'function' ? req.rng : Math.random;
  const targetTier = normalizeTier(req.tier || 2);
  const yearGroup = req.yearGroup === 'year6' ? 'year6' : 'year3';
  const excludeSet = req.excludeKeys instanceof Set
    ? req.excludeKeys
    : new Set(Array.isArray(req.excludeKeys) ? req.excludeKeys : []);

  const byYear = ALL_ITEMS.filter(it => it.passage.yearGroup === yearGroup);
  const yearPool = byYear.length ? byYear : ALL_ITEMS;
  const freshInYear = yearPool.filter(it => !excludeSet.has(it.contentKey));

  const pickFrom = candidateGroups => {
    for (const group of candidateGroups) {
      if (group.length > 0) {
        const balanced = closestTierSubset(group, targetTier);
        return balanced[Math.floor(rng() * balanced.length)];
      }
    }
    return null;
  };

  let chosen = null;

  if (req.objectiveId) {
    const objId = req.objectiveId;
    const objFresh = freshInYear.filter(it => it.question.objectiveId === objId);
    chosen = pickFrom([
      req.preferredPassageId
        ? objFresh.filter(it => it.passage.id === req.preferredPassageId && it.question.tier === targetTier)
        : [],
      req.preferredPassageId
        ? objFresh.filter(it => it.passage.id === req.preferredPassageId)
        : [],
      req.topicId
        ? objFresh.filter(it => it.passage.topicId === req.topicId && it.question.tier === targetTier)
        : [],
      objFresh.filter(it => it.question.tier === targetTier),
      objFresh,
      req.topicId ? freshInYear.filter(it => it.passage.topicId === req.topicId) : [],
      freshInYear,
      yearPool.filter(it => it.question.objectiveId === objId),
      yearPool
    ]);
  } else if (req.topicId) {
    const tFresh = freshInYear.filter(it => it.passage.topicId === req.topicId);
    chosen = pickFrom([
      req.preferredPassageId
        ? tFresh.filter(it => it.passage.id === req.preferredPassageId && it.question.tier === targetTier)
        : [],
      req.preferredPassageId
        ? tFresh.filter(it => it.passage.id === req.preferredPassageId)
        : [],
      tFresh.filter(it => it.question.tier === targetTier),
      tFresh,
      freshInYear,
      yearPool.filter(it => it.passage.topicId === req.topicId),
      yearPool
    ]);
  } else {
    chosen = pickFrom([
      req.preferredPassageId
        ? freshInYear.filter(it => it.passage.id === req.preferredPassageId && it.question.tier === targetTier)
        : [],
      req.preferredPassageId
        ? freshInYear.filter(it => it.passage.id === req.preferredPassageId)
        : [],
      freshInYear.filter(it => it.question.tier === targetTier),
      freshInYear,
      yearPool
    ]);
  }

  const { passage, question, contentKey } = chosen;
  const objMeta = OBJ_MAP.get(question.objectiveId);
  const actualTier = normalizeTier(question.tier);

  return {
    id: `${question.id}_${Math.floor(rng() * 1e6).toString(36)}`,
    contentKey,
    moduleId: 'english-reading',
    objectiveId: question.objectiveId,
    yearGroup: passage.yearGroup,
    domain: objMeta?.domain || passage.domain,
    topicId: passage.topicId,
    tier: actualTier,
    patternTag: `${passage.domain}_${objMeta?.domain || 'comp'}_${question.interactionMode}`,
    examTags: passage.yearGroup === 'year6' ? ['ks2-sats-reading'] : [],
    kind: question.interactionMode,
    interactionMode: question.interactionMode,
    usesNumpad: false,
    marks: question.marks || 1,
    expectedSeconds: actualTier === 1 ? 35 : actualTier === 2 ? 50 : 70,
    promptText: question.promptText,
    speechText: question.promptText,
    hints: buildHints(question, passage),
    explanation: question.explanation || '',
    passage: {
      id: passage.id,
      title: passage.title,
      genre: passage.genre,
      paragraphs: [...passage.paragraphs],
      sentences: passage.sentences.map(s => ({ ...s }))
    },
    payload: clonePayload(question, rng)
  };
}
