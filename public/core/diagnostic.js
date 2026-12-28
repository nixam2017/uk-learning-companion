/**
 * Random Stratified + Adaptive Depth Diagnostic Evaluation Engine.
 * Gauges true depth of understanding (Fluency -> Application -> Reasoning) and pinpoints prerequisite gaps.
 */

import { normalizeTier } from './contracts.js';
import { classifyGap, computeMasteryScore, recordAttempt } from './mastery.js';

const DAY_MS = 86_400_000;

function pickStartingTier(rec, obj, mode) {
  if (mode === 'mock') {
    return obj.tiers.includes(2) ? 2 : obj.tiers[0];
  }
  if (!rec || rec.attempts === 0) {
    return obj.tiers.includes(2) ? 2 : obj.tiers[0];
  }
  if (rec.highestTierSolo >= 2 && obj.tiers.includes(3)) return 3;
  if (rec.highestTierSolo === 0 && obj.tiers.includes(1)) return 1;
  return obj.tiers.includes(2) ? 2 : obj.tiers[0];
}

function scoreObjectivePriority(obj, masteryMap, testObjectiveSet, rng, now) {
  const rec = masteryMap[obj.id];
  let uncertainty = 0.95;
  let staleness = 0.6;

  if (rec && rec.attempts > 0) {
    const { rawScore, daysSince } = computeMasteryScore(rec, now);
    // Highest uncertainty near 50% mastery or low attempt counts
    const closenessTo50 = 1 - Math.abs(rawScore - 50) / 50;
    const sampleFactor = Math.max(0.2, 1 - rec.attempts / 6);
    uncertainty = 0.55 * closenessTo50 + 0.45 * sampleFactor;
    staleness = Math.min(1, (daysSince || 0) / 21);
  }

  const testRelevance = testObjectiveSet.has(obj.id) ? 1.0 : 0.2;
  const jitter = rng() * 0.25;
  return 0.4 * uncertainty + 0.3 * staleness + 0.3 * testRelevance + jitter;
}

/**
 * Generates an evaluation session with stratified domain coverage and adaptive follow-up capacity.
 */
export function createEvaluationSession({
  mode = 'pulse',
  scope = {},
  count = null,
  objectiveSpecs = null,
  curriculumGraph,
  masteryMap = {},
  upcomingTests = [],
  recentKeys = [],
  getModule,
  rng = Math.random,
  now = Date.now(),
  hintsLocked = null
}) {
  const targetCount = count || (mode === 'deep' ? 14 : mode === 'mock' ? 10 : 8);
  const lockHints = hintsLocked !== null ? hintsLocked : (mode === 'pulse' || mode === 'deep' || mode === 'mock');

  const testObjectiveSet = new Set();
  for (const t of upcomingTests || []) {
    if (!scope.yearGroup || t.yearGroup === scope.yearGroup) {
      const objs = curriculumGraph.getObjectives({
        yearGroup: t.yearGroup,
        examTags: t.scope?.examTags,
        moduleIds: t.scope?.moduleIds,
        domains: t.scope?.domains,
        objectiveIds: t.scope?.objectiveIds
      });
      objs.forEach(o => testObjectiveSet.add(o.id));
    }
  }

  let plannedSlots = [];

  if (Array.isArray(objectiveSpecs) && objectiveSpecs.length > 0) {
    plannedSlots = objectiveSpecs.slice(0, targetCount).map(spec => ({
      objectiveId: spec.objectiveId,
      tier: normalizeTier(spec.tier),
      reason: spec.reason || 'Targeted practice'
    }));
  } else {
    const candidates = curriculumGraph.getObjectives(scope);
    if (!candidates.length) {
      throw new Error('No curriculum objectives match the selected evaluation scope.');
    }

    // Group candidates by (moduleId, domain) and sort each bucket by priority descending
    const byDomain = new Map();
    for (const obj of candidates) {
      const key = `${obj.moduleId}::${obj.domain}`;
      if (!byDomain.has(key)) byDomain.set(key, []);
      byDomain.get(key).push({
        obj,
        priority: scoreObjectivePriority(obj, masteryMap, testObjectiveSet, rng, now)
      });
    }

    const domainBuckets = [...byDomain.values()].map(list => {
      list.sort((a, b) => b.priority - a.priority);
      return list;
    });
    // Sort domain buckets by highest-priority item so weakest/uncertain strands appear early
    domainBuckets.sort((a, b) => b[0].priority - a[0].priority);

    // Interleave across modules so multi-subject evaluations cover every active subject fairly
    const bucketsByModule = new Map();
    for (const bucket of domainBuckets) {
      const mid = bucket[0].obj.moduleId;
      if (!bucketsByModule.has(mid)) bucketsByModule.set(mid, []);
      bucketsByModule.get(mid).push(bucket);
    }
    const moduleLists = [...bucketsByModule.values()];
    const balancedBuckets = [];
    let bIdx = 0;
    while (balancedBuckets.length < domainBuckets.length) {
      for (const mList of moduleLists) {
        if (bIdx < mList.length) balancedBuckets.push(mList[bIdx]);
      }
      bIdx += 1;
    }

    let depth = 0;
    while (plannedSlots.length < targetCount) {
      let addedInPass = false;
      for (const bucket of balancedBuckets) {
        if (plannedSlots.length >= targetCount) break;
        if (depth < bucket.length) {
          const obj = bucket[depth].obj;
          const tier = pickStartingTier(masteryMap[obj.id], obj, mode);
          plannedSlots.push({
            objectiveId: obj.id,
            tier,
            reason: 'Stratified curriculum check'
          });
          addedInPass = true;
        }
      }
      if (!addedInPass) break;
      depth += 1;
    }

    // Top up if fewer unique objectives than targetCount
    let wrapIdx = 0;
    while (plannedSlots.length < targetCount && candidates.length > 0) {
      const obj = candidates[wrapIdx % candidates.length];
      plannedSlots.push({
        objectiveId: obj.id,
        tier: wrapIdx % 2 === 0 ? 2 : 3,
        reason: 'Follow-up check'
      });
      wrapIdx += 1;
    }
  }

  const session = {
    id: `eval_${now}_${Math.floor(rng() * 1e6).toString(36)}`,
    mode,
    scope,
    targetCount: plannedSlots.length,
    startedAt: now,
    hintsLocked: lockHints,
    timed: mode === 'mock',
    adaptiveEnabled: mode === 'pulse' || mode === 'deep',
    maxAdaptations: mode === 'deep' ? 4 : 2,
    adaptedCount: 0,
    probedKeys: new Set(),
    seenContentKeys: new Set(recentKeys || []),
    activePassageByModule: {},
    passageUseCountByModule: {},
    plannedSlots,
    responses: [],
    currentIndex: 0,
    currentQuestion: null,
    currentSlot: null,
    masterySnapshot: structuredClone(masteryMap)
  };

  session.currentQuestion = materializeSlot(session, plannedSlots[0], curriculumGraph, getModule, rng);
  session.currentSlot = plannedSlots[0];
  return session;
}

function materializeSlot(session, slot, curriculumGraph, getModule, rng) {
  const obj = curriculumGraph.getObjective(slot.objectiveId);
  if (!obj) {
    throw new Error(`Unknown objectiveId "${slot.objectiveId}" in evaluation slot.`);
  }
  const mod = getModule(obj.moduleId);
  if (!mod) {
    throw new Error(`Module "${obj.moduleId}" is not loaded.`);
  }

  session.probedKeys.add(`${obj.id}:${slot.tier}`);
  const modPassCount = session.passageUseCountByModule?.[obj.moduleId] || 0;
  const preferredPassageId = modPassCount > 0 && modPassCount < 4
    ? session.activePassageByModule?.[obj.moduleId] || null
    : null;

  const q = mod.generateQuestion({
    yearGroup: obj.yearGroup,
    topicId: obj.topicId,
    objectiveId: obj.id,
    tier: slot.tier,
    preferredPassageId,
    excludeKeys: session.seenContentKeys,
    rng
  });

  const refId = q.passage?.id || q.studyCard?.id;
  if (refId) {
    if (!session.activePassageByModule) session.activePassageByModule = {};
    if (!session.passageUseCountByModule) session.passageUseCountByModule = {};
    if (session.activePassageByModule[obj.moduleId] === refId) {
      session.passageUseCountByModule[obj.moduleId] += 1;
    } else {
      session.activePassageByModule[obj.moduleId] = refId;
      session.passageUseCountByModule[obj.moduleId] = 1;
    }
  }

  const cKey = q.contentKey || q.promptText;
  if (cKey) session.seenContentKeys.add(cKey);

  return {
    ...q,
    adaptiveReason: slot.reason
  };
}

/**
 * Records an evaluation answer, updates mastery, and optionally adapts the next probe up (depth) or down (gap root cause).
 */
export function submitEvaluationAnswer(session, outcome, curriculumGraph, getModule, rng = Math.random) {
  const q = session.currentQuestion;
  const slot = session.currentSlot;
  if (!q) return { finished: true, session };

  const record = {
    question: q,
    slot,
    objectiveId: q.objectiveId || slot.objectiveId,
    tier: normalizeTier(q.tier || slot.tier),
    correct: Boolean(outcome.correct),
    marksAwarded: outcome.marksAwarded ?? (outcome.correct ? q.marks || 1 : 0),
    maxMarks: outcome.maxMarks ?? (q.marks || 1),
    usedHint: Boolean(outcome.usedHint),
    firstTry: outcome.firstTry !== false,
    durationMs: outcome.durationMs || 0,
    misconceptionTag: outcome.misconceptionTag || null,
    timestamp: outcome.timestamp || Date.now()
  };

  session.responses.push(record);
  session.masterySnapshot = recordAttempt(session.masterySnapshot, {
    ...record,
    isEvaluation: true
  });

  // Adaptive probing: escalate on clean solo pass, step down or trace prerequisite on failure/hint dependency
  if (session.adaptiveEnabled && session.adaptedCount < session.maxAdaptations) {
    const obj = curriculumGraph.getObjective(record.objectiveId);
    const remainingStart = session.currentIndex + 1;
    const hasRemaining = remainingStart < session.plannedSlots.length;

    const findDisposableIndex = allowDisplaceUnique => {
      const seenObjectives = new Set(session.responses.map(r => r.objectiveId));
      for (let i = session.plannedSlots.length - 1; i >= remainingStart; i--) {
        const candId = session.plannedSlots[i].objectiveId;
        const appearsEarlier = session.plannedSlots.slice(remainingStart, i).some(s => s.objectiveId === candId);
        if (seenObjectives.has(candId) || appearsEarlier) return i;
      }
      return allowDisplaceUnique ? session.plannedSlots.length - 1 : -1;
    };

    const insertAdaptiveSlot = (slot, allowDisplaceUnique) => {
      if (!hasRemaining) return false;
      const dropIdx = findDisposableIndex(allowDisplaceUnique);
      if (dropIdx === -1) return false;
      session.plannedSlots.splice(dropIdx, 1);
      session.plannedSlots.splice(remainingStart, 0, slot);
      session.adaptedCount += 1;
      return true;
    };

    if (obj && record.correct && !record.usedHint && record.firstTry && record.tier < 3) {
      const nextTier = obj.tiers.includes(record.tier + 1) ? record.tier + 1 : null;
      if (nextTier && !session.probedKeys.has(`${obj.id}:${nextTier}`)) {
        insertAdaptiveSlot(
          {
            objectiveId: obj.id,
            tier: nextTier,
            reason: `Depth check (Tier ${nextTier}) after solo pass`
          },
          false
        );
      }
    } else if (obj && (!record.correct || record.usedHint)) {
      const prereqs = curriculumGraph.getPrerequisites(obj.id, false);
      const unprobedPrereq = prereqs.find(p => !session.probedKeys.has(`${p.id}:2`) && !session.probedKeys.has(`${p.id}:1`));
      if (unprobedPrereq) {
        insertAdaptiveSlot(
          {
            objectiveId: unprobedPrereq.id,
            tier: unprobedPrereq.tiers.includes(2) ? 2 : 1,
            reason: `Prerequisite check from "${obj.title}"`
          },
          true
        );
      } else if (record.tier > 1 && obj.tiers.includes(1) && !session.probedKeys.has(`${obj.id}:1`)) {
        insertAdaptiveSlot(
          {
            objectiveId: obj.id,
            tier: 1,
            reason: `Foundation check (Tier 1) after difficulty on Tier ${record.tier}`
          },
          true
        );
      }
    }
  }

  session.currentIndex += 1;
  if (session.currentIndex >= session.plannedSlots.length) {
    session.currentQuestion = null;
    session.currentSlot = null;
    session.finishedAt = Date.now();
    return { finished: true, session };
  }

  const nextSlot = session.plannedSlots[session.currentIndex];
  session.currentSlot = nextSlot;
  session.currentQuestion = materializeSlot(session, nextSlot, curriculumGraph, getModule, rng);
  return { finished: false, session };
}

/**
 * Serializes a live diagnostic evaluation session into plain JSON-safe data (converting Sets to arrays).
 */
export function serializeEvaluationSession(session) {
  if (!session || typeof session !== 'object') return null;
  return {
    ...session,
    probedKeys: [...(session.probedKeys || [])],
    seenContentKeys: [...(session.seenContentKeys || [])]
  };
}

/**
 * Rehydrates a stored JSON evaluation checkpoint back into an active session with live Sets.
 */
export function deserializeEvaluationSession(raw) {
  if (!raw || typeof raw !== 'object') return null;
  return {
    ...raw,
    probedKeys: new Set(Array.isArray(raw.probedKeys) ? raw.probedKeys : []),
    seenContentKeys: new Set(Array.isArray(raw.seenContentKeys) ? raw.seenContentKeys : []),
    plannedSlots: Array.isArray(raw.plannedSlots) ? raw.plannedSlots : [],
    responses: Array.isArray(raw.responses) ? raw.responses : []
  };
}

/**
 * Generates a structured Gap Diagnosis Report + one-click Tailored Remediation Plan.
 */
export function buildGapReport(session, curriculumGraph, masteryMap = session.masterySnapshot, now = Date.now()) {
  const responses = session.responses || [];
  const total = responses.length;
  const soloCount = responses.filter(r => r.correct && !r.usedHint && r.firstTry).length;
  const hintedCount = responses.filter(r => r.correct && (r.usedHint || !r.firstTry)).length;
  const incorrectCount = responses.filter(r => !r.correct).length;
  const marksEarned = responses.reduce((s, r) => s + (r.marksAwarded || 0), 0);
  const maxMarks = responses.reduce((s, r) => s + (r.maxMarks || 1), 0);

  const seenObjIds = [...new Set(responses.map(r => r.objectiveId))];
  const criticalGaps = [];
  const surfaceGaps = [];
  const strengths = [];

  for (const objId of seenObjIds) {
    const obj = curriculumGraph.getObjective(objId);
    if (!obj) continue;
    const rec = masteryMap[objId];
    const gap = classifyGap(rec, obj, curriculumGraph, masteryMap, now);
    const rootCauseObjective = gap.recommendedObjectiveId !== obj.id
      ? curriculumGraph.getObjective(gap.recommendedObjectiveId)
      : null;

    const entry = { objective: obj, gap, rootCauseObjective };
    if (gap.status === 'critical_gap') criticalGaps.push(entry);
    else if (gap.status === 'surface_fluency') surfaceGaps.push(entry);
    else if (gap.status === 'secure_mastery') strengths.push(entry);
    else {
      // Check session performance directly for newly seen single-attempt items
      const objResps = responses.filter(r => r.objectiveId === objId);
      const anyFailed = objResps.some(r => !r.correct);
      if (anyFailed) criticalGaps.push(entry);
      else strengths.push(entry);
    }
  }

  criticalGaps.sort((a, b) => b.gap.priority - a.gap.priority);
  surfaceGaps.sort((a, b) => b.gap.priority - a.gap.priority);

  // Domain depth summary for this evaluation
  const domainMap = new Map();
  for (const r of responses) {
    const obj = curriculumGraph.getObjective(r.objectiveId);
    const dom = obj?.domain || r.question?.domain || 'General';
    const modTitle = obj?.moduleTitle || r.question?.moduleId || 'Subject';
    const key = `${modTitle}::${dom}`;
    if (!domainMap.has(key)) {
      domainMap.set(key, { moduleTitle: modTitle, domain: dom, total: 0, solo: 0, maxTierSolo: 0 });
    }
    const d = domainMap.get(key);
    d.total += 1;
    if (r.correct && !r.usedHint && r.firstTry) {
      d.solo += 1;
      d.maxTierSolo = Math.max(d.maxTierSolo, r.tier);
    }
  }

  // Tailored Remediation Spec
  const remediationSpecs = [];
  const seenSpec = new Set();
  for (const entry of [...criticalGaps, ...surfaceGaps]) {
    const targetObj = entry.rootCauseObjective || entry.objective;
    const tier = entry.gap.recommendedTier || 1;
    const key = `${targetObj.id}:${tier}`;
    if (!seenSpec.has(key)) {
      seenSpec.add(key);
      remediationSpecs.push({
        objectiveId: targetObj.id,
        moduleId: targetObj.moduleId,
        yearGroup: targetObj.yearGroup,
        tier,
        reason: entry.rootCauseObjective
          ? `Foundation prerequisite for ${entry.objective.title}`
          : entry.gap.reason
      });
    }
  }

  return {
    sessionId: session.id,
    mode: session.mode,
    totalQuestions: total,
    soloCount,
    hintedCount,
    incorrectCount,
    marksEarned,
    maxMarks,
    accuracyPct: total ? Math.round(((soloCount + hintedCount) / total) * 100) : 0,
    soloPct: total ? Math.round((soloCount / total) * 100) : 0,
    domainBreakdown: [...domainMap.values()],
    criticalGaps,
    surfaceGaps,
    strengths,
    remediationSpecs
  };
}
