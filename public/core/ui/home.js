/**
 * Companion Home Launchpad:
 * - Core & Exam Prep (Today's Test Prep + Core Random Evaluations)
 * - Dedicated Study Area for broader UK National Curriculum subjects (e.g. Science)
 * - Subject-filterable Curriculum Topic Grid
 */

import { generateTodayPrepPlan } from '../planner.js';
import { summarizeDomainMastery } from '../mastery.js';
import { escapeHTML } from './standard_renderers.js';
import { findConceptLessonForTopic } from './lesson_view.js';
import { renderStudySubjectDirectoryHTML } from './study_view.js';

export function renderHomeScreen({
  workspace,
  profile,
  registry,
  selectedModuleFilter = 'all',
  homeArea = 'core',
  now = Date.now()
}) {
  const yg = profile.yearGroup || 'year3';
  const masteryMap = workspace.masteryByProfile[profile.id] || {};
  const hiddenSet = new Set(workspace.settings?.hiddenModules || []);
  const getRole = m => (typeof registry.getModuleRole === 'function' ? registry.getModuleRole(m.id) : m.role || 'core');

  const allModules = registry.listModules().filter(m => !hiddenSet.has(m.id));
  const coreModules = allModules.filter(m => getRole(m) === 'core');
  const studyModules = allModules.filter(m => getRole(m) !== 'core');

  const activeArea = homeArea === 'study' && studyModules.length > 0 ? 'study' : 'core';
  const visibleModules = activeArea === 'study' ? studyModules : coreModules;
  const visibleIds = new Set(visibleModules.map(m => m.id));

  const prepPlan = generateTodayPrepPlan(workspace.upcomingTests, registry.curriculum, masteryMap, {
    yearGroup: yg,
    now,
    count: workspace.settings.sprintLength || 6
  });

  const effectiveFilter = selectedModuleFilter !== 'all' && visibleIds.has(selectedModuleFilter)
    ? selectedModuleFilter
    : 'all';

  const topics = registry.curriculum.getTopics({
    yearGroup: yg,
    moduleId: effectiveFilter === 'all' ? undefined : effectiveFilter,
    roles: activeArea === 'study' ? ['study', 'optional'] : ['core']
  }).filter(t => visibleIds.has(t.moduleId));

  const domainStats = summarizeDomainMastery(registry.curriculum, masteryMap, { yearGroup: yg }, now);
  const domainByModDom = new Map(domainStats.map(d => [`${d.moduleId}::${d.domain}`, d]));

  const phaseLabels = {
    foundation: 'Foundation & Gap Repair',
    consolidation: 'Consolidation & Reasoning Depth',
    taper: 'Exam Taper · Timed Pacing'
  };

  const prepCardHTML = prepPlan
    ? `
      <div class="card hero-card">
        <div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px;">
            <span class="pill pill-accent">Upcoming Test Focus</span>
            <span class="pill tabular-nums">${prepPlan.readiness.daysRemaining} days left</span>
            <span class="pill">${escapeHTML(phaseLabels[prepPlan.phase] || 'Active Prep')}</span>
          </div>
          <h2 style="margin:0 0 6px;font-size:1.25rem;">${escapeHTML(prepPlan.test.title)}</h2>
          <div class="brand-sub" style="margin-bottom:10px;">
            Readiness: <strong class="tabular-nums">${prepPlan.readiness.readinessPct}%</strong> ·
            ${prepPlan.readiness.criticalGaps.length} critical gap(s) ·
            ${prepPlan.readiness.surfaceGaps.length} depth gap(s)
          </div>
          <div class="meter-track"><div class="meter-fill" style="width:${prepPlan.readiness.readinessPct}%;"></div></div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button class="btn btn-primary" id="start-today-prep-btn">Start Today’s Tailored Prep (${prepPlan.specs.length} Qs) →</button>
          <button class="btn" data-nav="planner">Manage Test Dates</button>
        </div>
      </div>
    `
    : `
      <div class="card hero-card">
        <div>
          <span class="pill pill-accent" style="margin-bottom:8px;">UK National Curriculum · ${yg.toUpperCase()}</span>
          <h2 style="margin:0 0 6px;font-size:1.25rem;">Daily Learning Companion</h2>
          <div class="brand-sub">Add an upcoming test date or run a mixed practice sprint across core subjects.</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button class="btn" data-nav="planner">+ Add Upcoming Test</button>
        </div>
      </div>
    `;

  const evalCardHTML = `
    <div class="card hero-card">
      <div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px;">
          <span class="pill pill-warn">Diagnostic Engine</span>
          <span class="pill">Stratified + Adaptive Depth</span>
        </div>
        <h2 style="margin:0 0 6px;font-size:1.25rem;">Random Evaluation &amp; Gap Finder</h2>
        <div class="brand-sub">
          Samples randomly across Maths, SPaG &amp; Reading, steps up to Tier 3 reasoning on solo passes, and traces prerequisite gaps.
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        <button class="btn btn-primary" data-start-eval="pulse" data-eval-scope="all">Quick Pulse (8 Qs) →</button>
        <button class="btn" data-start-eval="deep" data-eval-scope="all">Deep Diagnostic (14 Qs)</button>
        <button class="btn" data-nav="evaluate">Gap Report</button>
      </div>
    </div>
  `;

  const studyHeroHTML = `
    <div class="card hero-card" style="grid-column:1 / -1;border-top:4px solid #0284c7;">
      <div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px;">
          <span class="pill pill-accent">Broader Curriculum Study Area</span>
          <span class="pill">Study Guide First · Self-Paced</span>
        </div>
        <h2 style="margin:0 0 6px;font-size:1.25rem;">Explore &amp; Study Subjects (${yg === 'year6' ? 'Year 6' : 'Year 3'})</h2>
        <div class="brand-sub">
          Practise non-SATs subjects like Science at your own pace without affecting SATs Exam readiness. Read each visual study guide first, then check what stuck.
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        ${studyModules.map(m => `
          <button class="btn btn-primary" data-start-eval="pulse" data-eval-scope="${escapeHTML(m.id)}">
            Quick Check: ${escapeHTML(m.title)} →
          </button>
        `).join('')}
        <button class="btn" data-nav="settings">Configure Study Subjects</button>
      </div>
    </div>
  `;

  const areaSwitchHTML = studyModules.length > 0
    ? `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <div class="tab-switch">
          <button class="tab-btn ${activeArea === 'core' ? 'active' : ''}" data-home-area="core">
            Exam Core &amp; SATs (${coreModules.length})
          </button>
          <button class="tab-btn ${activeArea === 'study' ? 'active' : ''}" data-home-area="study">
            📚 Study Area (${studyModules.length})
          </button>
        </div>
        <span class="brand-sub">${activeArea === 'study' ? 'Teacher-assessed & wider National Curriculum topics' : 'Statutory SATs & Core Maths, SPaG, Reading'}</span>
      </div>
    `
    : '';

  const moduleTabs = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:1rem;">${activeArea === 'study' ? 'Study Topics' : 'Curriculum Topics'}</strong>
        <div class="tab-switch">
          <button class="tab-btn ${effectiveFilter === 'all' ? 'active' : ''}" data-filter-module="all">
            ${activeArea === 'study' ? `All Study (${visibleModules.length})` : `All Core (${visibleModules.length})`}
          </button>
          ${visibleModules.map(m => `
            <button class="tab-btn ${effectiveFilter === m.id ? 'active' : ''}" data-filter-module="${escapeHTML(m.id)}">${escapeHTML(m.title)}</button>
          `).join('')}
        </div>
      </div>
      <span class="brand-sub">${activeArea === 'study' ? 'Visual Study Card -> Recall, Apply & Challenge' : 'Warm-up = Fluency · Core = Application · Stretch = Reasoning'}</span>
    </div>
  `;

  const topicCardsHTML = topics.map(t => {
    const dom = domainByModDom.get(`${t.moduleId}::${t.domain}`);
    const domBadge = dom && dom.assessedCount > 0
      ? `<span class="pill ${dom.readinessPct >= 75 ? 'pill-ok' : 'pill-warn'}">${escapeHTML(t.domain)} · ${dom.readinessPct}%</span>`
      : `<span class="pill">${escapeHTML(t.domain)}</span>`;
    const lesson = findConceptLessonForTopic(registry, t.moduleId, yg, t.id);

    return `
      <div class="card topic-card" style="border-top:4px solid ${escapeHTML(t.accentColor || 'var(--primary)')};">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
            <span class="brand-sub" style="font-weight:700;">${escapeHTML(t.moduleTitle)}</span>
            <div style="display:flex;gap:6px;align-items:center;">
              ${lesson ? `<button class="btn btn-sm" style="min-height:28px;padding:2px 8px;font-size:0.75rem;" data-open-lesson="${escapeHTML(lesson.objectiveId)}" title="Visual concept lesson">📖 Learn</button>` : ''}
              ${domBadge}
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
            <strong style="font-size:1rem;">${escapeHTML(t.title)}</strong>
            ${t.sample ? `<span class="pill tabular-nums">${escapeHTML(t.sample)}</span>` : ''}
          </div>
          ${t.paper ? `<div class="brand-sub" style="color:var(--primary);font-weight:600;margin-bottom:4px;">${escapeHTML(t.paper)}</div>` : ''}
          <div class="brand-sub">${escapeHTML(t.subtitle)}</div>
        </div>
        <div class="rung-row">
          ${(t.rungs || []).map(r => `
            <button class="rung-btn" data-start-topic="${escapeHTML(t.id)}" data-start-module="${escapeHTML(t.moduleId)}" data-start-rung="${escapeHTML(r.id)}" title="${escapeHTML(r.desc || '')}">
              ${escapeHTML(r.label)}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');

  return `
    <section>
      ${areaSwitchHTML}
      ${activeArea === 'study'
        ? `
          <div class="hero-grid">${studyHeroHTML}</div>
          ${renderStudySubjectDirectoryHTML({
            studyModules,
            yearGroup: yg,
            registry,
            masteryMap,
            now
          })}
        `
        : `
          <div class="hero-grid">${prepCardHTML}${evalCardHTML}</div>
          ${moduleTabs}
          <div class="topic-grid">${topicCardsHTML || '<div class="card" style="padding:20px;">No topics enabled for this section and year group.</div>'}</div>
        `}
    </section>
  `;
}
