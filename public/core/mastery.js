/**
 * Per-objective Mastery Model, Recency Decay, and Gap Classification Engine.
 */

import { normalizeTier } from './contracts.js';

const DAY_MS = 86_400_000;
const STALE_DAYS = 14;

export function createEmptyMastery(objectiveId) {
  return {
    objectiveId,
    attempts: 0,
    firstTrySoloCount: 0,
    hintedCount: 0,
    incorrectCount: 0,
    totalDurationMs: 0,
    lastAssessedAt: 0,
    highestTierSolo: 0,
    tierStats: {
      1: { pass: 0, fail: 0, solo: 0 },
      2: { pass: 0, fail: 0, solo: 0 },
      3: { pass: 0, fail: 0, solo: 0 }
    },
    recentHistory: [],
    misconceptionTags: []
  };
}

/**
 * Immutable-style update (returns updated masteryMap copy or mutates cloned map cleanly).
 */
export function recordAttempt(masteryMap, outcome) {
  const objId = outcome.objectiveId;
  if (!objId) return masteryMap;

  const existing = masteryMap[objId]
    ? structuredClone(masteryMap[objId])
    : createEmptyMastery(objId);

  const tier = normalizeTier(outcome.tier);
  const ts = outcome.timestamp || Date.now();
  const isPass = Boolean(outcome.correct);
  const usedHint = Boolean(outcome.usedHint);
  const firstTry = outcome.firstTry !== false;
  const soloPass = isPass && !usedHint && firstTry;

  existing.attempts += 1;
  if (soloPass) existing.firstTrySoloCount += 1;
  else if (isPass) existing.hintedCount += 1;
  else existing.incorrectCount += 1;

  if (typeof outcome.durationMs === 'number' && outcome.durationMs > 0) {
    existing.totalDurationMs += Math.min(outcome.durationMs, 300_000);
  }
  existing.lastAssessedAt = Math.max(existing.lastAssessedAt || 0, ts);

  const bucket = existing.tierStats[tier] || { pass: 0, fail: 0, solo: 0 };
  if (isPass) {
    bucket.pass += 1;
    if (!usedHint) bucket.solo += 1;
  } else {
    bucket.fail += 1;
  }
  existing.tierStats[tier] = bucket;

  if (soloPass && tier > existing.highestTierSolo) {
    existing.highestTierSolo = tier;
  }

  if (outcome.misconceptionTag && !isPass) {
    existing.misconceptionTags = [...new Set([...existing.misconceptionTags, outcome.misconceptionTag])].slice(-6);
  }

  existing.recentHistory = [
    ...(existing.recentHistory || []),
    { tier, correct: isPass, usedHint, firstTry, ts }
  ].slice(-8);

  return {
    ...masteryMap,
    [objId]: existing
  };
}

/**
 * Computes raw (0..100) and decay-adjusted mastery score plus confidence level.
 */
export function computeMasteryScore(record, now = Date.now()) {
  if (!record || !record.attempts) {
    return { rawScore: 0, decayedScore: 0, confidence: 'low', daysSince: null };
  }

  const history = record.recentHistory?.length
    ? record.recentHistory
    : [{ tier: 2, correct: record.firstTrySoloCount > 0, usedHint: record.hintedCount > 0, firstTry: true }];

  const tierWeights = { 1: 0.85, 2: 1.0, 3: 1.2 };
  let weightedSum = 0;
  let weightTotal = 0;

  // More recent attempts carry slightly higher weight
  history.forEach((h, idx) => {
    const recencyWeight = 0.7 + (idx / Math.max(1, history.length - 1)) * 0.6;
    const tWeight = tierWeights[normalizeTier(h.tier)] || 1.0;
    const w = recencyWeight * tWeight;
    let earned = 0;
    if (h.correct) {
      if (!h.usedHint && h.firstTry !== false) earned = 1.0;
      else if (!h.usedHint) earned = 0.78;
      else earned = 0.52;
    }
    weightedSum += earned * w;
    weightTotal += w;
  });

  // Bonus/ceiling calibration for verified depth
  let rawScore = Math.round((weightedSum / Math.max(weightTotal, 1e-6)) * 100);
  if (record.highestTierSolo < 2 && rawScore > 78) {
    // Only Tier 1 verified solo caps rawScore so surface fluency stands out
    rawScore = 74;
  }

  const daysSince = record.lastAssessedAt ? Math.max(0, (now - record.lastAssessedAt) / DAY_MS) : 0;
  const decayPenalty = daysSince > STALE_DAYS ? Math.min(22, Math.round((daysSince - STALE_DAYS) * 1.2)) : 0;
  const decayedScore = Math.max(0, rawScore - decayPenalty);

  const confidence = record.attempts >= 4 ? 'high' : record.attempts >= 2 ? 'medium' : 'low';
  return { rawScore, decayedScore, confidence, daysSince: Math.round(daysSince) };
}

/**
 * Classifies an objective's understanding depth and pinpoints prerequisite gaps.
 */
export function classifyGap(record, objective, curriculumGraph, masteryMap, now = Date.now()) {
  if (!record || record.attempts === 0) {
    return {
      status: 'unassessed',
      priority: 55,
      score: 0,
      reason: 'Not yet evaluated in this profile.',
      recommendedTier: 2,
      recommendedObjectiveId: objective.id
    };
  }

  const { rawScore, decayedScore, daysSince } = computeMasteryScore(record, now);
  const t1 = record.tierStats?.[1] || { pass: 0, fail: 0, solo: 0 };
  const t2 = record.tierStats?.[2] || { pass: 0, fail: 0, solo: 0 };
  const t3 = record.tierStats?.[3] || { pass: 0, fail: 0, solo: 0 };

  // Check if a registered prerequisite is itself weak or failing
  let weakPrereq = null;
  if (curriculumGraph && objective.prerequisites?.length) {
    for (const prereqObj of curriculumGraph.getPrerequisites(objective.id, false)) {
      const pRec = masteryMap[prereqObj.id];
      if (pRec && pRec.attempts > 0) {
        const pScore = computeMasteryScore(pRec, now).decayedScore;
        if (pScore < 60) {
          weakPrereq = prereqObj;
          break;
        }
      }
    }
  }

  const t1Strong = t1.solo > 0 && t1.pass >= t1.fail;
  const depthWeak = (t2.fail > 0 && t2.solo <= t2.fail) || (t3.fail > 0 && t3.solo === 0) || record.highestTierSolo < 2;

  if (weakPrereq || (t1.fail > t1.pass && t1.fail > 0)) {
    return {
      status: 'critical_gap',
      priority: 95 - rawScore * 0.4,
      score: decayedScore,
      reason: weakPrereq
        ? `Struggling here and prerequisite "${weakPrereq.title}" needs reinforcement first.`
        : 'Frequent errors or low solo accuracy — needs step-by-step scaffolding.',
      recommendedTier: 1,
      recommendedObjectiveId: weakPrereq ? weakPrereq.id : objective.id
    };
  }

  if (t1Strong && depthWeak) {
    return {
      status: 'surface_fluency',
      priority: 75 - rawScore * 0.25,
      score: decayedScore,
      reason: 'Basic fluency is emerging, but reasoning/application depth needs targeted practice.',
      recommendedTier: record.highestTierSolo >= 2 ? 3 : 2,
      recommendedObjectiveId: objective.id
    };
  }

  if (rawScore < 55) {
    return {
      status: 'critical_gap',
      priority: 95 - rawScore * 0.4,
      score: decayedScore,
      reason: 'Frequent errors or low solo accuracy — needs step-by-step scaffolding.',
      recommendedTier: 1,
      recommendedObjectiveId: objective.id
    };
  }

  if (rawScore < 76) {
    return {
      status: 'surface_fluency',
      priority: 75 - rawScore * 0.25,
      score: decayedScore,
      reason: 'Basic fluency is emerging, but reasoning/application depth needs targeted practice.',
      recommendedTier: record.highestTierSolo >= 2 ? 3 : 2,
      recommendedObjectiveId: objective.id
    };
  }

  if (daysSince !== null && daysSince > STALE_DAYS) {
    return {
      status: 'stale_review',
      priority: 50 + Math.min(25, daysSince - STALE_DAYS),
      score: decayedScore,
      reason: `Last checked ${daysSince} days ago — quick spaced-review check recommended.`,
      recommendedTier: 2,
      recommendedObjectiveId: objective.id
    };
  }

  return {
    status: 'secure_mastery',
    priority: 15,
    score: decayedScore,
    reason: `Strong solo mastery verified up to Tier ${Math.max(1, record.highestTierSolo)}.`,
    recommendedTier: 3,
    recommendedObjectiveId: objective.id
  };
}

/**
 * Summarizes mastery & depth readiness grouped by (moduleId, domain).
 */
export function summarizeDomainMastery(curriculumGraph, masteryMap, filter = {}, now = Date.now()) {
  const objectives = curriculumGraph.getObjectives(filter);
  const groups = new Map();

  for (const obj of objectives) {
    const key = `${obj.moduleId}::${obj.domain}`;
    if (!groups.has(key)) {
      groups.set(key, {
        moduleId: obj.moduleId,
        moduleTitle: obj.moduleTitle,
        domain: obj.domain,
        objectiveCount: 0,
        assessedCount: 0,
        scoreSum: 0,
        criticalGaps: 0,
        surfaceGaps: 0,
        staleCount: 0,
        secureCount: 0,
        highestTierSum: 0
      });
    }
    const g = groups.get(key);
    const rec = masteryMap[obj.id];
    const gap = classifyGap(rec, obj, curriculumGraph, masteryMap, now);
    g.objectiveCount += 1;
    if (rec && rec.attempts > 0) {
      g.assessedCount += 1;
      g.scoreSum += gap.score;
      g.highestTierSum += rec.highestTierSolo || 0;
    }
    if (gap.status === 'critical_gap') g.criticalGaps += 1;
    else if (gap.status === 'surface_fluency') g.surfaceGaps += 1;
    else if (gap.status === 'stale_review') g.staleCount += 1;
    else if (gap.status === 'secure_mastery') g.secureCount += 1;
  }

  return [...groups.values()].map(g => ({
    ...g,
    coveragePct: g.objectiveCount ? Math.round((g.assessedCount / g.objectiveCount) * 100) : 0,
    readinessPct: g.assessedCount ? Math.round(g.scoreSum / g.assessedCount) : 0,
    avgDepthTier: g.assessedCount ? Number((g.highestTierSum / g.assessedCount).toFixed(1)) : 0
  }));
}
