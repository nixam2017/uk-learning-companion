/**
 * Option 1 Grown-Ups Mode:
 *   - Friendly multiplication gate to keep kid browsing distraction-free
 *   - Sub-navigation across Overview, Gap Finder, Test Dates, Print Sheets & Settings
 */

import { generateTodayPrepPlan } from '../planner.js';
import { summarizeDomainMastery, classifyGap } from '../mastery.js';
import { defaultAvatarForYear } from '../storage.js';
import { escapeHTML } from './standard_renderers.js';
import { summarizeProfileStats } from './profile_view.js';

const GATE_FACTS = [
  { a: 6, b: 7, distractors: [36, 48, 49] },
  { a: 7, b: 8, distractors: [49, 54, 64] },
  { a: 8, b: 9, distractors: [64, 78, 81] },
  { a: 6, b: 9, distractors: [45, 56, 63] },
  { a: 7, b: 9, distractors: [56, 64, 72] }
];

export function buildParentMultiplicationChallenge(idx = Math.floor(Math.random() * GATE_FACTS.length)) {
  const fact = GATE_FACTS[Math.abs(idx) % GATE_FACTS.length];
  const answer = fact.a * fact.b;
  const choices = [answer, ...fact.distractors].sort((x, y) => x - y);
  return {
    a: fact.a,
    b: fact.b,
    answer,
    choices
  };
}

export function renderParentGateScreen({ challenge, wrongAttempt = false }) {
  const ch = challenge || buildParentMultiplicationChallenge(1);
  return `
    <section class="parent-gate-wrap">
      <div class="card parent-gate-card">
        <div class="parent-lock-icon" aria-hidden="true">🔒</div>
        <div>
          <span class="pill pill-accent">Grown-Ups Only</span>
          <h2 style="margin:8px 0 4px;">Open Parent &amp; Teacher Workbench</h2>
          <div class="brand-sub">
            Keeps test countdowns, gap reports, printable worksheets, year switching, and settings tucked out of your child’s everyday space.
          </div>
        </div>

        <div class="stat-box" style="padding:14px;">
          <div class="brand-sub" style="margin-bottom:4px;">Quick grown-up check:</div>
          <strong style="font-size:1.3rem;">What is ${ch.a} × ${ch.b}?</strong>
        </div>

        <div class="parent-gate-choices">
          ${ch.choices.map(val => `
            <button type="button" class="btn parent-gate-btn" data-parent-gate-choice="${val}">
              ${val}
            </button>
          `).join('')}
        </div>

        ${wrongAttempt ? `
          <div class="banner banner-warn">
            Almost! Tap the right answer to ${ch.a} × ${ch.b} to unlock Grown-Up tools.
          </div>
        ` : ''}

        <div style="display:flex;justify-content:center;padding-top:4px;">
          <button type="button" class="btn btn-sm" data-nav="home">← Back to Kid Space</button>
        </div>
      </div>
    </section>
  `;
}

function formatSyncBadge(syncConfig, syncStatus = {}) {
  if (!syncConfig?.enabled) return '';
  const state = syncStatus.state || 'idle';
  if (state === 'syncing') {
    return '<span class="pill pill-accent" title="Syncing family progress">⏳ Syncing…</span>';
  }
  if (state === 'error') {
    const err = syncStatus.error || 'Offline — changes kept safely on this device';
    return `<span class="pill pill-warn" title="${escapeHTML(err)}">⚠️ Sync paused</span>`;
  }
  const lastTs = syncStatus.lastSyncedAt || syncConfig.lastSyncedAt || 0;
  const timeStr = lastTs
    ? new Date(lastTs).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    : '';
  return `<span class="pill pill-ok" title="Cross-device Family Sync active">${timeStr ? `☁️ Synced ${escapeHTML(timeStr)}` : '☁️ Family Sync'}</span>`;
}

export function renderParentSubnav({ activeScreen, profile, workspace, syncConfig = null, syncStatus = {} }) {
  const yg = profile.yearGroup || 'year3';
  const tabs = [
    { id: 'parent-hub', label: '🏠 Overview' },
    { id: 'evaluate', label: '📊 Gap Finder' },
    { id: 'planner', label: '📅 Test Dates' },
    { id: 'print', label: '🖨️ Print Sheet' },
    { id: 'settings', label: '⚙️ Settings' }
  ];

  const profiles = Array.isArray(workspace?.profiles) ? workspace.profiles : [profile];
  const avatar = profile.avatar || defaultAvatarForYear(yg);
  const syncBadge = formatSyncBadge(syncConfig, syncStatus);

  return `
    <div class="card parent-subnav no-print">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <span class="pill pill-accent">🔓 Grown-Ups</span>
        ${syncBadge}
        ${profiles.length > 1 ? `
          <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.84rem;font-weight:700;">
            <span>Learner:</span>
            <select id="parent-profile-select" class="input-ctl" style="min-height:44px;padding:6px 10px;font-weight:700;" aria-label="Switch active child profile">
              ${profiles.map(p => {
                const av = p.avatar || defaultAvatarForYear(p.yearGroup);
                const yLabel = p.yearGroup === 'year6' ? 'Year 6' : 'Year 3';
                return `<option value="${escapeHTML(p.id)}" ${p.id === profile.id ? 'selected' : ''}>${escapeHTML(av)} ${escapeHTML(p.name)} (${escapeHTML(yLabel)})</option>`;
              }).join('')}
            </select>
          </label>
        ` : `<span class="brand-sub">${escapeHTML(avatar)} ${escapeHTML(profile.name)} · ${yg === 'year6' ? 'Year 6 SATs' : 'Year 3'}</span>`}
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        ${tabs.map(t => `
          <button type="button" class="btn btn-sm ${activeScreen === t.id ? 'btn-primary' : ''}" data-nav="${t.id}">
            ${t.label}
          </button>
        `).join('')}
        <button type="button" class="btn btn-sm" id="theme-toggle-btn">
          ${workspace.settings.theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
        <button type="button" class="btn btn-sm btn-warning" id="lock-parent-btn">
          🔒 Lock &amp; Kid Mode
        </button>
      </div>
    </div>
  `;
}

export function renderParentHubScreen({ workspace, profile, registry, lastGapReport, now = Date.now() }) {
  const yg = profile.yearGroup || 'year3';
  const masteryMap = workspace.masteryByProfile[profile.id] || {};
  const yearSummaries = registry.curriculum.getYearGroupSummary().filter(y => y.active);
  const prepPlan = generateTodayPrepPlan(workspace.upcomingTests, registry.curriculum, masteryMap, {
    yearGroup: yg,
    now,
    count: workspace.settings.sprintLength || 6
  });

  const coreStats = summarizeDomainMastery(registry.curriculum, masteryMap, { yearGroup: yg, roles: ['core'] }, now);
  const assessedCore = coreStats.filter(d => d.assessedCount > 0);
  const avgCorePct = assessedCore.length
    ? Math.round(assessedCore.reduce((sum, d) => sum + d.readinessPct, 0) / assessedCore.length)
    : 0;
  const openGapCount = coreStats.reduce((sum, d) => sum + d.criticalGaps + d.surfaceGaps, 0);

  const unseenCoreObjectives = registry.curriculum
    .getObjectives({ yearGroup: yg, roles: ['core'] })
    .filter(o => {
      const st = classifyGap(masteryMap[o.id], o, registry.curriculum, masteryMap, now).status;
      return st === 'critical_gap' || st === 'surface_fluency';
    }).length;

  return `
    <section style="display:flex;flex-direction:column;gap:16px;">
      <!-- Child & Year Control Card -->
      <div class="card" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
          <div>
            <h2 style="margin:0 0 4px;">${escapeHTML(profile.avatar || defaultAvatarForYear(yg))} ${escapeHTML(profile.name)}’s Grown-Up Workbench</h2>
            <div class="brand-sub">Manage ${escapeHTML(profile.name)}’s year group, test calendar, readiness gaps, printable sheets, and visible subjects.</div>
          </div>

          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="brand-sub" style="font-weight:700;">${escapeHTML(profile.name)}’s School Year:</span>
            <div class="tab-switch">
              ${yearSummaries.map(y => `
                <button type="button" class="tab-btn ${yg === y.id ? 'active' : ''}" data-year-btn="${escapeHTML(y.id)}">
                  ${escapeHTML(y.shortLabel)}
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding-top:8px;border-top:1px solid var(--border);justify-content:space-between;">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="brand-sub" style="font-weight:700;">Switch Child Profile:</span>
            ${workspace.profiles.map(p => {
              const av = p.avatar || defaultAvatarForYear(p.yearGroup);
              const { stars } = summarizeProfileStats(workspace, p);
              const yShort = p.yearGroup === 'year6' ? 'Year 6' : 'Year 3';
              return `
                <button type="button" class="btn btn-sm ${p.id === profile.id ? 'btn-primary' : ''}" data-switch-profile="${escapeHTML(p.id)}">
                  ${escapeHTML(av)} ${escapeHTML(p.name)} (${escapeHTML(yShort)} · ⭐ ${stars})
                </button>
              `;
            }).join('')}
          </div>
          <button type="button" class="btn btn-sm" data-nav="settings">+ Add / Edit Learners</button>
        </div>
      </div>

      <!-- Readiness & Active Mission Summary -->
      <div class="hero-grid">
        <div class="card hero-card">
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px;">
              <span class="pill pill-accent">Next Test Focus</span>
              ${prepPlan ? `<span class="pill tabular-nums">${prepPlan.readiness.daysRemaining} days left</span>` : ''}
            </div>
            <h3 style="margin:0 0 6px;">${prepPlan ? escapeHTML(prepPlan.test.title) : 'No Active Test Scheduled'}</h3>
            <div class="brand-sub" style="margin-bottom:10px;">
              ${prepPlan
                ? `Readiness: <strong>${prepPlan.readiness.readinessPct}%</strong> · ${prepPlan.readiness.criticalGaps.length} foundation gap(s) · ${prepPlan.readiness.surfaceGaps.length} depth gap(s)`
                : 'Add a school assessment or SATs date to steer Today’s Mission automatically.'}
            </div>
            ${prepPlan ? `<div class="meter-track"><div class="meter-fill" style="width:${prepPlan.readiness.readinessPct}%;"></div></div>` : ''}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${prepPlan ? `<button type="button" class="btn btn-primary btn-sm" id="start-today-prep-btn">Run Tailored Prep (${prepPlan.specs.length} Qs) →</button>` : ''}
            <button type="button" class="btn btn-sm" data-nav="planner">Manage Test Dates</button>
          </div>
        </div>

        <div class="card hero-card">
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px;">
              <span class="pill ${openGapCount ? 'pill-warn' : 'pill-ok'}">Diagnostic Snapshot</span>
              <span class="pill">${unseenCoreObjectives} priority topic(s)</span>
            </div>
            <h3 style="margin:0 0 6px;">Random Evaluations &amp; Gaps</h3>
            <div class="brand-sub">
              Assessed Core average: <strong>${assessedCore.length ? `${avgCorePct}%` : 'Not yet checked'}</strong>.
              ${lastGapReport ? `Last check: ${lastGapReport.soloPct}% first-try across ${lastGapReport.totalQuestions} questions.` : 'Run a mixed check to spot gaps before teaching.'}
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" data-start-eval="pulse" data-eval-scope="all">Quick Pulse (8 Qs)</button>
            <button type="button" class="btn btn-sm" data-start-eval="deep" data-eval-scope="all">Deep Check (14 Qs)</button>
            <button type="button" class="btn btn-sm" data-nav="evaluate">View Full Heatmap →</button>
          </div>
        </div>
      </div>

      <!-- 4 Workbench Shortcuts -->
      <div class="stat-grid">
        <button type="button" class="card stat-box parent-tile-btn" data-nav="evaluate">
          <strong style="font-size:1rem;">📊 Gap Finder &amp; Depth</strong>
          <div class="brand-sub">Inspect Maths, English &amp; Study progress heatmaps cleanly.</div>
        </button>
        <button type="button" class="card stat-box parent-tile-btn" data-nav="planner">
          <strong style="font-size:1rem;">📅 Upcoming Test Dates</strong>
          <div class="brand-sub">Edit SATs / school test dates feeding Today’s daily mission.</div>
        </button>
        <button type="button" class="card stat-box parent-tile-btn" data-nav="print">
          <strong style="font-size:1rem;">🖨️ Printable Paper Sheets</strong>
          <div class="brand-sub">Build 2-page PDF worksheets + answer keys for any subject.</div>
        </button>
        <button type="button" class="card stat-box parent-tile-btn" data-nav="settings">
          <strong style="font-size:1rem;">⚙️ Profiles &amp; Settings</strong>
          <div class="brand-sub">Add children, toggle subjects, export backups &amp; configure gate.</div>
        </button>
      </div>
    </section>
  `;
}
