/**
 * UK SATs Calendar & Custom "Upcoming Tests" Readiness Planner View.
 */

import { computeTestReadiness } from '../planner.js';
import { escapeHTML } from './standard_renderers.js';

export function renderPlannerView({ workspace, profile, registry, now = Date.now() }) {
  const yg = profile.yearGroup || 'year3';
  const masteryMap = workspace.masteryByProfile[profile.id] || {};
  const modules = registry.listModules();
  const yearGroups = registry.curriculum.getYearGroupSummary().filter(y => y.active);

  const enriched = (workspace.upcomingTests || [])
    .map(t => computeTestReadiness(t, registry.curriculum, masteryMap, now))
    .sort((a, b) => (a.daysRemaining ?? 999) - (b.daysRemaining ?? 999));

  const phaseBadge = phase => {
    if (phase === 'taper') return '<span class="pill pill-danger">Exam Taper (&lt; 7d)</span>';
    if (phase === 'consolidation') return '<span class="pill pill-warn">Consolidation (7–21d)</span>';
    return '<span class="pill pill-accent">Foundation Building</span>';
  };

  const cardsHTML = enriched.map(r => {
    const t = r.test;
    const isCurrentYear = t.yearGroup === yg;
    return `
      <div class="card" style="padding:18px;display:flex;flex-direction:column;gap:12px;${isCurrentYear ? 'border-left:4px solid var(--primary);' : 'opacity:0.82;'}">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
          <div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">
              <span class="pill">${escapeHTML(t.yearGroup.toUpperCase())}</span>
              ${t.isStatutoryPreset ? '<span class="pill">UK Statutory</span>' : '<span class="pill pill-accent">Custom Test</span>'}
              ${phaseBadge(r.phase)}
            </div>
            <strong style="font-size:1.05rem;">${escapeHTML(t.title)}</strong>
            <div class="brand-sub" style="margin-top:4px;">
              ${r.totalObjectives > 0
                ? `${r.totalObjectives} blueprint objectives · ${r.assessedCount} assessed · ${r.criticalGaps.length} critical gap(s) · ${r.surfaceGaps.length} depth gap(s)`
                : 'Statutory calendar milestone — no Year 4 question bank loaded yet'}
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <label class="brand-sub" style="display:flex;align-items:center;gap:6px;">
              Date:
              <input type="date" class="input-ctl" data-edit-test-date="${escapeHTML(t.id)}" value="${escapeHTML(t.targetDate)}" />
            </label>
            <span class="pill pill-accent tabular-nums">${r.daysRemaining}d left</span>
          </div>
        </div>

        ${r.totalObjectives > 0 ? `
          <div>
            <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:4px;">
              <span>Blueprint Readiness</span>
              <strong class="tabular-nums">${r.readinessPct}% (Target ${t.targetMasteryPct || 80}%)</strong>
            </div>
            <div class="meter-track"><div class="meter-fill" style="width:${r.readinessPct}%;"></div></div>
          </div>
        ` : ''}

        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;align-items:center;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${r.totalObjectives > 0 ? `
              <button class="btn btn-sm btn-primary" data-practice-test="${escapeHTML(t.id)}">
                Tailored Prep Sprint →
              </button>
              <button class="btn btn-sm" data-mock-test="${escapeHTML(t.id)}">
                Timed Readiness Mock
              </button>
            ` : `<span class="brand-sub">Tracking statutory window date for reference.</span>`}
          </div>
          ${!t.isStatutoryPreset ? `<button class="btn btn-sm btn-danger" data-delete-test="${escapeHTML(t.id)}">Remove</button>` : ''}
        </div>
      </div>
    `;
  }).join('');

  return `
    <section style="display:flex;flex-direction:column;gap:16px;">
      <div class="card" style="padding:20px;display:flex;flex-direction:column;gap:12px;">
        <div>
          <h2 style="margin:0 0 4px;">SATs Dates &amp; Upcoming Tests Planner</h2>
          <div class="brand-sub">Track UK statutory SATs / MTC milestones or schedule custom school tests, quizzes, and term assessments.</div>
        </div>

        <form id="add-test-form" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(170px, 1fr));gap:10px;align-items:end;padding-top:8px;border-top:1px solid var(--border);">
          <label style="display:flex;flex-direction:column;gap:4px;">
            <span class="brand-sub">Test Title</span>
            <input type="text" id="new-test-title" class="input-ctl" placeholder="e.g. Half-Term Fractions & SPaG" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;">
            <span class="brand-sub">Target Date</span>
            <input type="date" id="new-test-date" class="input-ctl" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;">
            <span class="brand-sub">Year Group</span>
            <select id="new-test-year" class="input-ctl">
              ${yearGroups.map(y => `<option value="${escapeHTML(y.id)}" ${y.id === yg ? 'selected' : ''}>${escapeHTML(y.shortLabel)}</option>`).join('')}
            </select>
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;">
            <span class="brand-sub">Subject Scope</span>
            <select id="new-test-module" class="input-ctl">
              <option value="all">All Loaded Subjects</option>
              ${modules.map(m => `<option value="${escapeHTML(m.id)}">${escapeHTML(m.title)}</option>`).join('')}
            </select>
          </label>
          <button type="submit" class="btn btn-primary">Add Upcoming Test</button>
        </form>
      </div>

      ${cardsHTML}
    </section>
  `;
}
