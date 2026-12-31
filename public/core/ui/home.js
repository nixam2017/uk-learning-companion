/**
 * Option 1 Kid Home Launchpad:
 *   - 'today': Calm, 1-click "Today's Adventure" focus with zero test jargon or topic walls
 *   - 'explore': Clean 8-Subject directory across Core Maths & English + Broader Study Topics
 */

import { generateTodayPrepPlan } from '../planner.js';
import { getPausedSession } from '../storage.js';
import { escapeHTML } from './standard_renderers.js';
import { renderExploreDirectoryHTML } from './explore_view.js';
import { describePausedSession } from './profile_view.js';
import { SURPRISE_FACTS } from '../../modules/shared/surprise_facts.js';

export function buildDailyMissionSpecs(workspace, profile, registry, now = Date.now()) {
  const yg = profile.yearGroup || 'year3';
  const masteryMap = workspace.masteryByProfile?.[profile.id] || {};
  const count = workspace.settings?.sprintLength || 6;

  const prepPlan = generateTodayPrepPlan(workspace.upcomingTests, registry.curriculum, masteryMap, {
    yearGroup: yg,
    now,
    count
  });

  if (prepPlan?.specs?.length) {
    return {
      title: prepPlan.test.title,
      specs: prepPlan.specs,
      timedPacing: Boolean(prepPlan.timedPacing),
      fromPlan: prepPlan
    };
  }

  // Fallback smart mix across enabled Core modules when no upcoming test covers the active year
  const hiddenSet = new Set(workspace.settings?.hiddenModules || []);
  const coreObjs = registry.curriculum
    .getObjectives({ yearGroup: yg, roles: ['core'] })
    .filter(o => !hiddenSet.has(o.moduleId));

  const fallbackPool = coreObjs.length
    ? coreObjs
    : registry.curriculum.getObjectives({ yearGroup: yg }).filter(o => !hiddenSet.has(o.moduleId));

  const byMod = new Map();
  for (const o of fallbackPool) {
    if (!byMod.has(o.moduleId)) byMod.set(o.moduleId, []);
    byMod.get(o.moduleId).push(o);
  }
  const modLists = [...byMod.values()];
  const specs = [];
  for (let i = 0; i < count && modLists.length; i++) {
    const list = modLists[i % modLists.length];
    const obj = list[Math.floor(i / modLists.length) % list.length];
    specs.push({
      objectiveId: obj.id,
      moduleId: obj.moduleId,
      yearGroup: yg,
      tier: 1
    });
  }

  return {
    title: 'Daily Mix Adventure',
    specs,
    timedPacing: false,
    fromPlan: null
  };
}

function summarizeKidStats(workspace, profile) {
  const pid = profile.id;
  const sprints = workspace.sprintHistoryByProfile?.[pid] || [];
  const evals = workspace.evaluationHistoryByProfile?.[pid] || [];
  const masteryMap = workspace.masteryByProfile?.[pid] || {};
  const stars = Object.values(masteryMap).reduce((sum, m) => sum + (m?.firstTrySoloCount || 0), 0);
  const triedTopics = Object.values(masteryMap).filter(m => (m?.attempts || 0) > 0).length;
  return {
    sessionsDone: sprints.length + evals.length,
    stars,
    triedTopics
  };
}

export function renderHomeScreen({
  workspace,
  profile,
  registry,
  homeArea = 'today',
  now = Date.now()
}) {
  if (homeArea === 'explore' || homeArea === 'study') {
    return `
      <section>
        ${renderExploreDirectoryHTML({ workspace, profile, registry, now })}
      </section>
    `;
  }

  const yg = profile.yearGroup || 'year3';
  const mission = buildDailyMissionSpecs(workspace, profile, registry, now);
  const stats = summarizeKidStats(workspace, profile);
  const questData = workspace.questByProfile?.[profile.id] || { unlockedFactIds: [], gems: 0 };
  const factsUnlockedCount = (questData.unlockedFactIds || []).length;
  const paused = getPausedSession(workspace, profile.id);
  const pausedSummary = describePausedSession(paused);
  const domainNames = [...new Set(
    mission.specs
      .map(s => registry.curriculum.getObjective(s.objectiveId)?.domain)
      .filter(Boolean)
  )].slice(0, 3);

  const mixSummary = domainNames.length
    ? `Today’s gentle mix: ${domainNames.join(', ')}.`
    : 'A balanced set of quick questions picked just for your year group.';

  const resumeCardHTML = pausedSummary
    ? `
      <div class="card today-resume-card">
        <div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">
            <span class="pill pill-ok">⏸️ ${escapeHTML(pausedSummary.kindLabel)}</span>
            <span class="pill">${escapeHTML(pausedSummary.progressText)}</span>
          </div>
          <strong style="font-size:1.12rem;">Pick Up: ${escapeHTML(pausedSummary.title)}</strong>
          <div class="brand-sub" style="margin-top:2px;">Your answers so far are saved safely for ${escapeHTML(profile.name)}.</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="resume-paused-btn">
            ▶ Resume Where You Left Off →
          </button>
          <button type="button" class="btn btn-sm" id="discard-paused-btn">
            ✕ Discard
          </button>
        </div>
      </div>
    `
    : '';

  return `
    <section class="today-shell">
      ${resumeCardHTML}
      <!-- Single Hero Mission Card -->
      <div class="card today-hero-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <span class="pill pill-accent">🎯 Today’s Adventure · ${yg === 'year6' ? 'Year 6' : 'Year 3'}</span>
          <span class="brand-sub">~5 minutes · ${mission.specs.length} short questions</span>
        </div>

        <div>
          <h1 class="today-hero-title">Ready for Today’s Adventure, ${escapeHTML(profile.name)}?</h1>
          <p class="brand-sub" style="font-size:0.98rem;line-height:1.55;margin:6px 0 0;">
            ${escapeHTML(mixSummary)}
          </p>
        </div>

        <div class="today-stat-strip">
          <div class="stat-box">
            <div class="brand-sub">First-Try Stars</div>
            <strong style="font-size:1.25rem;" class="tabular-nums">⭐ ${stats.stars}</strong>
          </div>
          <div class="stat-box">
            <div class="brand-sub">Missions Finished</div>
            <strong style="font-size:1.25rem;" class="tabular-nums">🏅 ${stats.sessionsDone}</strong>
          </div>
          <div class="stat-box">
            <div class="brand-sub">Topics Explored</div>
            <strong style="font-size:1.25rem;" class="tabular-nums">📚 ${stats.triedTopics}</strong>
          </div>
        </div>

        <div class="today-cta-row">
          <button type="button" class="btn btn-primary today-start-btn" id="start-today-prep-btn">
            ▶ Start Today’s Mission (${mission.specs.length} Qs) →
          </button>
          <button type="button" class="btn today-quest-btn" id="start-today-quest-btn">
            🎮 Play as Quest (Surprise Facts!)
          </button>
        </div>
      </div>

      <!-- Calm Secondary Path -->
      <div class="card today-secondary-card">
        <div>
          <strong style="font-size:1.02rem;">Want to pick a subject, learn a rule, or see surprises?</strong>
          <div class="brand-sub">
            Browse all 8 subjects, open Visual Guides, or visit your unlocked Fact Vault.
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn" id="open-fact-vault-btn">
            💎 Fact Vault (${factsUnlockedCount}/${SURPRISE_FACTS.length})
          </button>
          <button type="button" class="btn" data-open-guides="all">
            📖 Visual Guides →
          </button>
          <button type="button" class="btn" data-kid-nav="explore">
            🗺️ Browse All Subjects →
          </button>
        </div>
      </div>
    </section>
  `;
}
