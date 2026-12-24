/**
 * Primary Science Question Generator.
 * Attaches each unit's Study Guide (`studyCard` + SVG diagram) and guarantees
 * zero repeated `contentKey` values via `excludeKeys`.
 */

import { normalizeHint, normalizeTier } from '../../core/contracts.js';
import { Y3_SCIENCE_UNITS } from './units_y3.js';
import { Y6_SCIENCE_UNITS } from './units_y6.js';
import { renderScienceDiagramSVG } from './widgets.js';

const ALL_UNITS = [...Y3_SCIENCE_UNITS, ...Y6_SCIENCE_UNITS];

const ALL_ITEMS = ALL_UNITS.flatMap(unit =>
  unit.questions.map(q => ({
    unit,
    question: q,
    contentKey: `science:${unit.id}:${q.id}`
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
  for (const it of items) {
    const d = Math.abs(it.question.tier - targetTier);
    if (d < bestDist) bestDist = d;
  }
  return items.filter(it => Math.abs(it.question.tier - targetTier) === bestDist);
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
  if (q.interactionMode === 'find-and-copy') {
    return {
      ...p,
      acceptedAnswers: [...(p.acceptedAnswers || [])]
    };
  }
  return { ...p };
}

function buildHints(q, unit) {
  const src = Array.isArray(q.hints) ? q.hints : [];
  return [
    src[0] || `Check the "${unit.title}" Study Guide points on the left.`,
    src[1] || 'Look closely at the diagram and key vocabulary.',
    src[2] || q.explanation || 'Review the highlighted Study Guide point.'
  ].map(h => normalizeHint(h));
}

export function getAllScienceUnits(yearGroup = null) {
  if (!yearGroup) return ALL_UNITS;
  return ALL_UNITS.filter(u => u.yearGroup === yearGroup);
}

export function generateScienceQuestion(req = {}) {
  const rng = typeof req.rng === 'function' ? req.rng : Math.random;
  const targetTier = normalizeTier(req.tier || 2);
  const yearGroup = req.yearGroup === 'year6' ? 'year6' : 'year3';
  const excludeSet = req.excludeKeys instanceof Set
    ? req.excludeKeys
    : new Set(Array.isArray(req.excludeKeys) ? req.excludeKeys : []);

  const byYear = ALL_ITEMS.filter(it => it.unit.yearGroup === yearGroup);
  const yearPool = byYear.length ? byYear : ALL_ITEMS;
  const freshInYear = yearPool.filter(it => !excludeSet.has(it.contentKey));

  const pickFrom = groups => {
    for (const group of groups) {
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
    const objFresh = freshInYear.filter(it => it.unit.objectiveId === objId);
    chosen = pickFrom([
      req.preferredPassageId
        ? objFresh.filter(it => it.unit.id === req.preferredPassageId && it.question.tier === targetTier)
        : [],
      req.preferredPassageId
        ? objFresh.filter(it => it.unit.id === req.preferredPassageId)
        : [],
      objFresh.filter(it => it.question.tier === targetTier),
      objFresh,
      freshInYear,
      yearPool.filter(it => it.unit.objectiveId === objId),
      yearPool
    ]);
  } else if (req.topicId) {
    const tFresh = freshInYear.filter(it => it.unit.topicId === req.topicId);
    chosen = pickFrom([
      req.preferredPassageId
        ? tFresh.filter(it => it.unit.id === req.preferredPassageId && it.question.tier === targetTier)
        : [],
      req.preferredPassageId
        ? tFresh.filter(it => it.unit.id === req.preferredPassageId)
        : [],
      tFresh.filter(it => it.question.tier === targetTier),
      tFresh,
      freshInYear,
      yearPool.filter(it => it.unit.topicId === req.topicId),
      yearPool
    ]);
  } else {
    chosen = pickFrom([
      req.preferredPassageId
        ? freshInYear.filter(it => it.unit.id === req.preferredPassageId && it.question.tier === targetTier)
        : [],
      req.preferredPassageId
        ? freshInYear.filter(it => it.unit.id === req.preferredPassageId)
        : [],
      freshInYear.filter(it => it.question.tier === targetTier),
      freshInYear,
      yearPool
    ]);
  }

  const { unit, question, contentKey } = chosen;
  const actualTier = normalizeTier(question.tier);

  return {
    id: `${question.id}_${Math.floor(rng() * 1e6).toString(36)}`,
    contentKey,
    moduleId: 'science',
    objectiveId: unit.objectiveId,
    yearGroup: unit.yearGroup,
    domain: unit.domain,
    topicId: unit.topicId,
    tier: actualTier,
    patternTag: `${unit.domain.toLowerCase().replace(/\s+/g, '_')}_${question.interactionMode}`,
    examTags: [],
    kind: question.interactionMode,
    interactionMode: question.interactionMode,
    usesNumpad: false,
    marks: question.marks || 1,
    expectedSeconds: actualTier === 1 ? 25 : actualTier === 2 ? 35 : 50,
    promptText: question.promptText,
    speechText: question.promptText,
    hints: buildHints(question, unit),
    explanation: question.explanation || '',
    studyCard: {
      id: unit.id,
      title: unit.title,
      genre: unit.genre,
      paragraphs: [...unit.paragraphs],
      keyWords: [...(unit.keyWords || [])],
      diagramHTML: renderScienceDiagramSVG(unit.diagramKind)
    },
    payload: clonePayload(question, rng)
  };
}
