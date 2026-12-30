/**
 * Random Evaluation Launcher, Gap Diagnosis Report & Curriculum Depth Heatmap.
 */

import { summarizeDomainMastery, classifyGap } from '../mastery.js';
import { escapeHTML } from './standard_renderers.js';
import { findConceptLesson, listAvailableLessons } from './lesson_view.js';

export function renderEvaluateView({
  workspace,
  profile,
  registry,
  lastGapReport,
  now = Date.now()
}) {
  const yg = profile.yearGroup || 'year3';
  const masteryMap = workspace.masteryByProfile[profile.id] || {};
  const hiddenSet = new Set(workspace.settings?.hiddenModules || []);
  const getRole = m => (typeof registry.getModuleRole === 'function' ? registry.getModuleRole(m.id) : m.role || 'core');
  const modules = registry.listModules().filter(m => !hiddenSet.has(m.id));
  const coreModIds = modules.filter(m => getRole(m) === 'core').map(m => m.id);
  const studyModIds = modules.filter(m => getRole(m) !== 'core').map(m => m.id);
  const coreDomainSummary = summarizeDomainMastery(registry.curriculum, masteryMap, { yearGroup: yg, moduleIds: coreModIds }, now);
  const studyDomainSummary = studyModIds.length
    ? summarizeDomainMastery(registry.curriculum, masteryMap, { yearGroup: yg, moduleIds: studyModIds }, now)
    : [];
  const allObjectives = registry.curriculum.getObjectives({ yearGroup: yg, roles: ['core'] });

  const allGaps = allObjectives
    .map(obj => ({
      obj,
      gap: classifyGap(masteryMap[obj.id], obj, registry.curriculum, masteryMap, now)
    }))
    .filter(x => x.gap.status === 'critical_gap' || x.gap.status === 'surface_fluency' || x.gap.status === 'stale_review')
    .sort((a, b) => b.gap.priority - a.gap.priority);

  const reportHTML = lastGapReport
    ? `
      <div class="card" style="padding:20px;display:flex;flex-direction:column;gap:14px;border:2px solid var(--primary);">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <span class="pill pill-accent">Latest Evaluation Report (${escapeHTML(lastGapReport.mode.toUpperCase())})</span>
            <h2 style="margin:6px 0 2px;">Depth &amp; Gap Analysis (${lastGapReport.totalQuestions} Questions)</h2>
            <div class="brand-sub">
              Solo first-try: <strong>${lastGapReport.soloPct}%</strong> ·
              Marks: <strong class="tabular-nums">${lastGapReport.marksEarned}/${lastGapReport.maxMarks}</strong>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${lastGapReport.remediationSpecs.length ? `
              <button class="btn btn-primary" id="launch-remediation-btn">Launch Tailored Gap Sprint (${lastGapReport.remediationSpecs.length} Qs) →</button>
              <button class="btn" id="print-gap-sheet-btn">Print Gap Worksheet</button>
            ` : `<span class="pill pill-ok">No urgent gaps detected in this sample!</span>`}
          </div>
        </div>

        <div class="stat-grid">
          <div class="stat-box">
            <div class="brand-sub">Critical / Foundation Gaps</div>
            <div style="font-size:1.6rem;font-weight:800;color:var(--danger);" class="tabular-nums">${lastGapReport.criticalGaps.length}</div>
            <div class="brand-sub">Need scaffolded rebuild or prerequisite check</div>
          </div>
          <div class="stat-box">
            <div class="brand-sub">Surface Fluency Only</div>
            <div style="font-size:1.6rem;font-weight:800;color:var(--warning);" class="tabular-nums">${lastGapReport.surfaceGaps.length}</div>
            <div class="brand-sub">Fluency ok; stretch to Tier 2/3 reasoning</div>
          </div>
          <div class="stat-box">
            <div class="brand-sub">Verified Strengths</div>
            <div style="font-size:1.6rem;font-weight:800;color:var(--success);" class="tabular-nums">${lastGapReport.strengths.length}</div>
            <div class="brand-sub">Demonstrated solo understanding</div>
          </div>
        </div>

        ${lastGapReport.criticalGaps.length || lastGapReport.surfaceGaps.length ? `
          <div style="display:flex;flex-direction:column;gap:8px;">
            <strong style="font-size:0.95rem;">Tailored Gap Breakdown</strong>
            ${lastGapReport.criticalGaps.map(item => {
              const targetId = item.rootCauseObjective ? item.rootCauseObjective.id : item.objective.id;
              const lesson = findConceptLesson(registry, targetId) || findConceptLesson(registry, item.objective.id);
              return `
                <div class="stat-box" style="border-left:4px solid var(--danger);">
                  <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;">
                    <strong>${escapeHTML(item.objective.title)}</strong>
                    <span class="pill pill-danger">Critical Gap</span>
                  </div>
                  <div class="brand-sub" style="margin-top:4px;">${escapeHTML(item.gap.reason)}</div>
                  ${item.rootCauseObjective ? `<div class="brand-sub" style="color:var(--primary);margin-top:4px;">↳ Root prerequisite to practice first: <strong>${escapeHTML(item.rootCauseObjective.title)}</strong></div>` : ''}
                  ${lesson ? `<div style="margin-top:8px;"><button class="btn btn-sm" data-open-lesson="${escapeHTML(lesson.objectiveId)}">📖 Learn Concept: ${escapeHTML(lesson.shortLabel || lesson.patternName)} →</button></div>` : ''}
                </div>
              `;
            }).join('')}
            ${lastGapReport.surfaceGaps.map(item => {
              const lesson = findConceptLesson(registry, item.objective.id);
              return `
                <div class="stat-box" style="border-left:4px solid var(--warning);">
                  <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;">
                    <strong>${escapeHTML(item.objective.title)}</strong>
                    <span class="pill pill-warn">Depth Gap (Tier ${item.gap.recommendedTier})</span>
                  </div>
                  <div class="brand-sub" style="margin-top:4px;">${escapeHTML(item.gap.reason)}</div>
                  ${lesson ? `<div style="margin-top:8px;"><button class="btn btn-sm" data-open-lesson="${escapeHTML(lesson.objectiveId)}">📖 Review Visual Pattern: ${escapeHTML(lesson.shortLabel || lesson.patternName)} →</button></div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}
      </div>
    `
    : '';

  return `
    <section style="display:flex;flex-direction:column;gap:16px;">
      <div class="card" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <h2 style="margin:0 0 4px;">Random Evaluations &amp; Curriculum Depth (${yg.toUpperCase()})</h2>
            <div class="brand-sub">Run an adaptive diagnostic across all subjects or isolate a single module to surface gaps.</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-primary" data-start-eval="pulse" data-eval-scope="all">Pulse Check · All Subjects (8 Qs)</button>
            <button class="btn" data-start-eval="deep" data-eval-scope="all">Deep Diagnostic (14 Qs)</button>
            <button class="btn" data-start-spelling="dictation">🔊 Spelling Dictation (8 Words)</button>
            <button class="btn" data-start-spelling="sats-mock">${yg === 'year6' ? '🏆 SATs Paper 2 Mock (20 Words)' : '🏆 Y3/4 Spelling Check (12 Words)'}</button>
            ${modules.map(m => `
              <button class="btn btn-sm" data-start-eval="pulse" data-eval-scope="${escapeHTML(m.id)}">Eval: ${escapeHTML(m.title)}</button>
            `).join('')}
          </div>
        </div>
      </div>

      ${reportHTML}

      <div class="card" style="padding:20px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <h3 style="margin:0;font-size:1.05rem;">Core Exam Content Domain Depth Heatmap</h3>
          ${allGaps.length ? `<button class="btn btn-sm btn-primary" id="practice-all-gaps-btn">Practice Top Priority Gaps (${Math.min(6, allGaps.length)} Qs)</button>` : ''}
        </div>
        <div class="stat-grid">
          ${coreDomainSummary.map(d => `
            <div class="stat-box">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <strong>${escapeHTML(d.moduleTitle)} · ${escapeHTML(d.domain)}</strong>
                <span class="pill ${d.readinessPct >= 75 ? 'pill-ok' : d.assessedCount ? 'pill-warn' : ''}">
                  ${d.assessedCount ? `${d.readinessPct}%` : 'New'}
                </span>
              </div>
              <div class="meter-track" style="margin:8px 0;"><div class="meter-fill" style="width:${d.readinessPct}%;"></div></div>
              <div class="brand-sub">
                Covered ${d.assessedCount}/${d.objectiveCount} · Avg Depth Tier: ${d.avgDepthTier || '–'} · Gaps: ${d.criticalGaps + d.surfaceGaps}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      ${studyDomainSummary.length ? `
        <div class="card" style="padding:20px;display:flex;flex-direction:column;gap:12px;border-top:4px solid #0284c7;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <h3 style="margin:0;font-size:1.05rem;">Study Area Domain Progress (Non-Exam Subjects)</h3>
              <div class="brand-sub">Tracked independently from Core SATs readiness.</div>
            </div>
          </div>
          <div class="stat-grid">
            ${studyDomainSummary.map(d => `
              <div class="stat-box">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <strong>${escapeHTML(d.moduleTitle)} · ${escapeHTML(d.domain)}</strong>
                  <span class="pill ${d.readinessPct >= 75 ? 'pill-ok' : d.assessedCount ? 'pill-accent' : ''}">
                    ${d.assessedCount ? `${d.readinessPct}%` : 'Unstudied'}
                  </span>
                </div>
                <div class="meter-track" style="margin:8px 0;"><div class="meter-fill" style="width:${d.readinessPct}%;background:#0284c7;"></div></div>
                <div class="brand-sub">
                  Studied ${d.assessedCount}/${d.objectiveCount} · Avg Depth Tier: ${d.avgDepthTier || '–'}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
      ${(() => {
        const lessons = listAvailableLessons(registry, yg);
        if (!lessons.length) return '';
        return `
          <div class="card" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
            <div>
              <strong style="font-size:1rem;">Visual Concept Toolkit (${escapeHTML(yg.toUpperCase())})</strong>
              <div class="brand-sub">Explore interactive visual models before practising or after reviewing gaps.</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${lessons.map(l => `
                <button class="btn btn-sm" data-open-lesson="${escapeHTML(l.objectiveId)}">📖 ${escapeHTML(l.shortLabel || l.title)}</button>
              `).join('')}
            </div>
          </div>
        `;
      })()}
    </section>
  `;
}
