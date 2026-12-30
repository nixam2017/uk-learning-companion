/**
 * UK Statutory SATs Calendar & Custom "Upcoming Tests" Readiness Planner.
 */

import { classifyGap, computeMasteryScore } from './mastery.js';

const DAY_MS = 86_400_000;

function toISODate(date) {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Computes the 2nd Monday of May for a given year (typical DfE KS2 SATs week start).
 */
export function getSecondMondayOfMay(year) {
  const may1 = new Date(Date.UTC(year, 4, 1));
  const day = may1.getUTCDay(); // 0=Sun..6=Sat
  const firstMondayDate = day === 1 ? 1 : ((8 - day) % 7) + 1;
  return new Date(Date.UTC(year, 4, firstMondayDate + 7));
}

/**
 * Computes the 2nd Monday of June for a given year (typical Year 4 MTC window start).
 */
function getSecondMondayOfJune(year) {
  const june1 = new Date(Date.UTC(year, 5, 1));
  const day = june1.getUTCDay();
  const firstMondayDate = day === 1 ? 1 : ((8 - day) % 7) + 1;
  return new Date(Date.UTC(year, 5, firstMondayDate + 7));
}

/**
 * Generates editable UK statutory SATs / MTC calendar presets relative to referenceDate.
 */
export function getDefaultStatutoryTests(referenceDate = new Date()) {
  const ref = new Date(referenceDate);
  let satsYear = ref.getUTCFullYear();
  let satsMon = getSecondMondayOfMay(satsYear);
  const satsThu = new Date(satsMon.getTime() + 3 * DAY_MS);
  if (ref.getTime() > satsThu.getTime() + DAY_MS) {
    satsYear += 1;
    satsMon = getSecondMondayOfMay(satsYear);
  }

  const satsTue = new Date(satsMon.getTime() + 1 * DAY_MS);
  const satsWed = new Date(satsMon.getTime() + 2 * DAY_MS);
  const satsThuFinal = new Date(satsMon.getTime() + 3 * DAY_MS);

  let mtcYear = ref.getUTCFullYear();
  let mtcStart = getSecondMondayOfJune(mtcYear);
  if (ref.getTime() > mtcStart.getTime() + 14 * DAY_MS) {
    mtcYear += 1;
    mtcStart = getSecondMondayOfJune(mtcYear);
  }

  return [
    {
      id: 'preset_ks2_sats_gps',
      title: `KS2 SATs: English GPS (Papers 1 & 2)`,
      targetDate: toISODate(satsMon),
      yearGroup: 'year6',
      scope: { yearGroup: 'year6', examTags: ['ks2-sats-gps-p1', 'ks2-sats-gps-p2'] },
      targetMasteryPct: 80,
      dailyTargetQuestions: 8,
      isStatutoryPreset: true
    },
    {
      id: 'preset_ks2_sats_spelling',
      title: `KS2 SATs: English Paper 2 (Spelling)`,
      targetDate: toISODate(satsMon),
      yearGroup: 'year6',
      scope: { yearGroup: 'year6', examTags: ['ks2-sats-gps-p2'] },
      targetMasteryPct: 85,
      dailyTargetQuestions: 10,
      isStatutoryPreset: true
    },
    {
      id: 'preset_ks2_sats_reading',
      title: `KS2 SATs: English Reading`,
      targetDate: toISODate(satsTue),
      yearGroup: 'year6',
      scope: { yearGroup: 'year6', examTags: ['ks2-sats-reading'] },
      targetMasteryPct: 80,
      dailyTargetQuestions: 6,
      isStatutoryPreset: true
    },
    {
      id: 'preset_ks2_sats_maths_p1',
      title: `KS2 SATs: Maths Paper 1 (Arithmetic)`,
      targetDate: toISODate(satsWed),
      yearGroup: 'year6',
      scope: { yearGroup: 'year6', examTags: ['ks2-sats-maths-p1'] },
      targetMasteryPct: 85,
      dailyTargetQuestions: 8,
      isStatutoryPreset: true
    },
    {
      id: 'preset_ks2_sats_maths_reasoning',
      title: `KS2 SATs: Maths Papers 2 & 3 (Reasoning)`,
      targetDate: toISODate(satsThuFinal),
      yearGroup: 'year6',
      scope: { yearGroup: 'year6', examTags: ['ks2-sats-maths-p2p3'] },
      targetMasteryPct: 80,
      dailyTargetQuestions: 6,
      isStatutoryPreset: true
    },
    {
      id: 'preset_y4_mtc',
      title: `Year 4 Multiplication Tables Check (MTC)`,
      targetDate: toISODate(mtcStart),
      yearGroup: 'year4',
      scope: { yearGroup: 'year4', examTags: ['y4-mtc'] },
      targetMasteryPct: 90,
      dailyTargetQuestions: 10,
      isStatutoryPreset: true
    }
  ];
}

export function daysUntilDate(isoDate, now = Date.now()) {
  if (!isoDate) return null;
  const targetMs = Date.parse(`${isoDate}T09:00:00Z`);
  if (Number.isNaN(targetMs)) return null;
  return Math.max(0, Math.ceil((targetMs - now) / DAY_MS));
}

export function determinePrepPhase(daysRemaining) {
  if (daysRemaining === null) return 'foundation';
  if (daysRemaining <= 7) return 'taper';
  if (daysRemaining <= 21) return 'consolidation';
  return 'foundation';
}

/**
 * Evaluates a learner's current readiness against a test's curriculum blueprint.
 */
export function computeTestReadiness(test, curriculumGraph, masteryMap, now = Date.now()) {
  const scopeFilter = {
    yearGroup: test.scope?.yearGroup || test.yearGroup,
    moduleIds: test.scope?.moduleIds,
    domains: test.scope?.domains,
    examTags: test.scope?.examTags,
    objectiveIds: test.scope?.objectiveIds
  };

  let objectives = curriculumGraph.getObjectives(scopeFilter);
  // Fallback if examTags weren't tagged yet on custom year scopes
  if (!objectives.length && test.yearGroup) {
    objectives = curriculumGraph.getObjectives({ yearGroup: test.yearGroup });
  }

  const daysRemaining = daysUntilDate(test.targetDate, now);
  const phase = determinePrepPhase(daysRemaining);

  let scoreSum = 0;
  let assessedCount = 0;
  const criticalGaps = [];
  const surfaceGaps = [];
  const staleItems = [];
  const untouched = [];
  const secure = [];

  for (const obj of objectives) {
    const rec = masteryMap[obj.id];
    const gap = classifyGap(rec, obj, curriculumGraph, masteryMap, now);
    if (rec && rec.attempts > 0) {
      assessedCount += 1;
      scoreSum += computeMasteryScore(rec, now).decayedScore;
    }

    if (gap.status === 'critical_gap') criticalGaps.push({ objective: obj, gap });
    else if (gap.status === 'surface_fluency') surfaceGaps.push({ objective: obj, gap });
    else if (gap.status === 'stale_review') staleItems.push({ objective: obj, gap });
    else if (gap.status === 'unassessed') untouched.push({ objective: obj, gap });
    else secure.push({ objective: obj, gap });
  }

  // Readiness reflects both score on assessed objectives and coverage of blueprint
  const total = objectives.length;
  const avgScore = assessedCount ? scoreSum / assessedCount : 0;
  const coverageRatio = total ? assessedCount / total : 0;
  const readinessPct = total ? Math.round(avgScore * (0.45 + 0.55 * coverageRatio)) : 0;

  criticalGaps.sort((a, b) => b.gap.priority - a.gap.priority);
  surfaceGaps.sort((a, b) => b.gap.priority - a.gap.priority);

  return {
    test,
    daysRemaining,
    phase,
    totalObjectives: total,
    assessedCount,
    readinessPct,
    criticalGaps,
    surfaceGaps,
    staleItems,
    untouched,
    secure,
    objectiveIds: objectives.map(o => o.id)
  };
}

/**
 * Selects the most urgent active test for a yearGroup (or overall) and builds Today's Prep Plan.
 */
export function generateTodayPrepPlan(tests, curriculumGraph, masteryMap, { yearGroup = null, now = Date.now(), count = 6 } = {}) {
  const candidates = (tests || [])
    .filter(t => !yearGroup || t.yearGroup === yearGroup)
    .map(t => computeTestReadiness(t, curriculumGraph, masteryMap, now))
    .filter(r => r.totalObjectives > 0)
    .sort((a, b) => {
      const da = a.daysRemaining ?? 999;
      const db = b.daysRemaining ?? 999;
      if (da !== db) return da - db;
      return a.readinessPct - b.readinessPct;
    });

  if (!candidates.length) return null;

  const focus = candidates[0];
  const targetCount = focus.test.dailyTargetQuestions || count;
  const specs = [];
  const used = new Set();

  const pushSpec = (obj, tier, reason) => {
    if (specs.length >= targetCount) return;
    const key = `${obj.id}:${tier}`;
    if (used.has(key)) return;
    used.add(key);
    specs.push({ objectiveId: obj.id, moduleId: obj.moduleId, yearGroup: obj.yearGroup, tier, reason });
  };

  if (focus.phase === 'foundation') {
    for (const item of focus.criticalGaps) {
      const targetObj = curriculumGraph.getObjective(item.gap.recommendedObjectiveId) || item.objective;
      pushSpec(targetObj, item.gap.recommendedTier, 'Fix foundation gap');
    }
    for (const item of focus.untouched) {
      pushSpec(item.objective, 2, 'Check untested syllabus area');
    }
    for (const item of focus.surfaceGaps) {
      pushSpec(item.objective, item.gap.recommendedTier, 'Build reasoning depth');
    }
  } else if (focus.phase === 'consolidation') {
    for (const item of focus.surfaceGaps) {
      pushSpec(item.objective, item.gap.recommendedTier, 'Deepen to reasoning tier');
    }
    for (const item of focus.criticalGaps) {
      pushSpec(item.objective, item.gap.recommendedTier, 'Reinforce priority gap');
    }
    for (const item of focus.staleItems) {
      pushSpec(item.objective, 2, 'Spaced review');
    }
    for (const item of focus.untouched) {
      pushSpec(item.objective, 2, 'Cover remaining blueprint');
    }
  } else {
    // Taper (< 7 days): timed mixed exam simulation prioritizing shaky + high-value areas
    const pool = [...focus.criticalGaps, ...focus.surfaceGaps, ...focus.staleItems, ...focus.untouched, ...focus.secure];
    for (const item of pool) {
      pushSpec(item.objective, focus.phase === 'taper' ? 2 : item.gap.recommendedTier, 'Timed test readiness');
    }
  }

  // Top up if blueprint had fewer objectives than targetCount
  let idx = 0;
  const allPool = [...focus.criticalGaps, ...focus.surfaceGaps, ...focus.untouched, ...focus.secure];
  while (specs.length < targetCount && allPool.length > 0) {
    const item = allPool[idx % allPool.length];
    specs.push({
      objectiveId: item.objective.id,
      moduleId: item.objective.moduleId,
      yearGroup: item.objective.yearGroup,
      tier: idx % 2 === 0 ? 2 : 3,
      reason: 'Spiral test practice'
    });
    idx += 1;
  }

  return {
    test: focus.test,
    readiness: focus,
    phase: focus.phase,
    timedPacing: focus.phase === 'taper',
    specs
  };
}
