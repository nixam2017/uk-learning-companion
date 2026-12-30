/**
 * Core Interactive Concept Lesson Viewer ("I Do" Visual Worked Steps -> "We Do" Guided Check -> "You Do" Practice).
 * Surfaced at the end of tests/evaluations, from Practice Summary, or proactively from Topic cards (never mid-test).
 */

import { escapeHTML, formatInlineHTML } from './standard_renderers.js';

export function findConceptLessonById(registry, lessonId, yearGroup = null) {
  if (!registry || !lessonId) return null;
  for (const m of registry.listModules()) {
    if (typeof m.listConceptLessons === 'function') {
      const found = m.listConceptLessons(yearGroup).find(l => l.id === lessonId);
      if (found) return found;
    }
  }
  return null;
}

export function findConceptLesson(registry, objectiveId) {
  if (!registry || !objectiveId) return null;
  const obj = registry.curriculum.getObjective(objectiveId);
  const mod = obj ? registry.getModule(obj.moduleId) : null;
  if (mod && typeof mod.getConceptLesson === 'function') {
    const lesson = mod.getConceptLesson(objectiveId);
    if (lesson) return lesson;
  }
  for (const m of registry.listModules()) {
    if (typeof m.getConceptLesson === 'function') {
      const lesson = m.getConceptLesson(objectiveId);
      if (lesson) return lesson;
    }
  }
  return null;
}

export function findConceptLessonForTopic(registry, moduleId, yearGroup, topicId) {
  const mod = registry.getModule(moduleId);
  if (!mod || typeof mod.getConceptLesson !== 'function') return null;
  const objs = registry.curriculum.getObjectives({ moduleId, yearGroup, topicId });
  for (const obj of objs) {
    const lesson = mod.getConceptLesson(obj.id);
    if (lesson) return lesson;
  }
  return null;
}

export function listAvailableLessons(registry, yearGroup) {
  const lessons = [];
  const seen = new Set();
  for (const m of registry.listModules()) {
    if (typeof m.listConceptLessons === 'function') {
      for (const l of m.listConceptLessons(yearGroup)) {
        if (!seen.has(l.id)) {
          seen.add(l.id);
          lessons.push(l);
        }
      }
    }
  }
  return lessons;
}

export function renderLessonView({ lessonState, registry, yearGroup }) {
  const lesson = lessonState.lesson;
  if (!lesson) return '';

  const steps = lesson.steps || [];
  const hasTryIt = Boolean(lesson.tryIt);
  const totalTabs = steps.length + (hasTryIt ? 1 : 0);
  const stepIdx = Math.max(0, Math.min(lessonState.stepIdx || 0, totalTabs - 1));
  const isTryStep = hasTryIt && stepIdx === steps.length;
  const currentStep = !isTryStep ? steps[stepIdx] : null;
  const sameModuleLessons = listAvailableLessons(registry, yearGroup)
    .filter(l => l.moduleId === lesson.moduleId);
  const activeMod = registry.getModule(lesson.moduleId);
  const backLabel = lessonState.returnScreen === 'guides' ? '← Back to Guides' : '← Back';

  const tabsHTML = [
    ...steps.map((s, i) => `
      <button class="tab-btn ${stepIdx === i ? 'active' : ''}" data-lesson-step="${i}">
        ${i + 1}. ${escapeHTML(s.shortLabel || s.label)}
      </button>
    `),
    ...(hasTryIt ? [`
      <button class="tab-btn ${isTryStep ? 'active' : ''}" data-lesson-step="${steps.length}">
        Try It Together
      </button>
    `] : [])
  ].join('');

  const isPlaying = Boolean(lessonState.playing);
  const stepDurationMs = lessonState.stepDurationMs || 6500;

  const bodyHTML = !isTryStep && currentStep
    ? `
      <div class="lesson-stage">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
          <div>
            <div class="lesson-step-meta">Step ${stepIdx + 1} of ${steps.length}${isPlaying ? ' · Reading Pace' : ''}</div>
            <div class="lesson-step-title">${formatInlineHTML(currentStep.label)}</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <button class="btn btn-sm" id="lesson-replay-btn" title="Replay this step’s animation">↻ Replay Step</button>
            ${steps.length > 1 ? `
              <button class="btn btn-sm ${isPlaying ? 'btn-warning' : 'btn-primary'}" id="lesson-play-btn">
                ${isPlaying ? '⏸ Pause Flow' : '▶ Play Flow'}
              </button>
            ` : ''}
          </div>
        </div>
        ${isPlaying ? `
          <div class="lesson-progress-track" aria-hidden="true">
            <div class="lesson-progress-fill" style="animation-duration:${stepDurationMs}ms;"></div>
          </div>
        ` : ''}
        <div class="lesson-visual-box">
          ${currentStep.renderVisual()}
        </div>
        <div class="lesson-explain">${formatInlineHTML(currentStep.explanation)}</div>
      </div>
    `
    : `
      <div class="lesson-stage">
        <div class="lesson-step-title">Try One Together (“We Do”)</div>
        <div style="font-size:1.02rem;font-weight:600;text-align:center;">${formatInlineHTML(lesson.tryIt.promptText)}</div>
        <div class="lesson-visual-box">
          ${lesson.tryIt.render(lessonState.tryInput || {})}
        </div>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-primary" id="lesson-try-check-btn">Check Together</button>
          <button class="btn btn-primary" id="lesson-practice-btn" style="background:var(--success);border-color:var(--success);">
            Practice This Concept (5 Qs) →
          </button>
        </div>
        ${lessonState.tryFeedback ? `
          <div class="banner ${lessonState.tryFeedback.kind === 'ok' ? 'banner-ok' : 'banner-warn'}">
            ${formatInlineHTML(lessonState.tryFeedback.text)}
          </div>
        ` : ''}
      </div>
    `;

  const navRowHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-top:8px;border-top:1px solid var(--border);">
      <button class="btn btn-sm" id="lesson-prev-btn" ${stepIdx === 0 ? 'disabled' : ''}>← Previous Step</button>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${stepIdx + 1 < totalTabs
          ? `<button class="btn btn-primary" id="lesson-next-btn">${stepIdx + 1 === steps.length ? 'Try One Together →' : 'Next Step →'}</button>`
          : `<button class="btn btn-primary" id="lesson-practice-btn" style="background:var(--success);border-color:var(--success);">Practice This Concept →</button>`
        }
      </div>
    </div>
  `;

  return `
    <section style="display:flex;flex-direction:column;gap:16px;">
      <div class="card" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <button class="btn btn-sm" id="lesson-back-btn">${backLabel}</button>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <span class="pill pill-accent">${formatInlineHTML(lesson.patternName)}</span>
            ${lesson.keyReference ? `<span class="pill">${formatInlineHTML(lesson.keyReference)}</span>` : ''}
          </div>
        </div>

        <div>
          <h2 style="margin:0 0 4px;font-size:1.3rem;">${formatInlineHTML(lesson.title)}</h2>
          <div class="brand-sub">${formatInlineHTML(lesson.summary)}</div>
        </div>

        <div class="tab-switch" style="flex-wrap:wrap;">${tabsHTML}</div>

        ${bodyHTML}
        ${navRowHTML}
      </div>

      <div class="card" style="padding:16px;display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <strong style="font-size:0.95rem;">More ${escapeHTML(activeMod?.title || '')} Guides (${ygLabel(yearGroup)})</strong>
          <button type="button" class="btn btn-sm" data-open-guides="${escapeHTML(lesson.moduleId || 'all')}">
            📖 Browse Full Guide Library →
          </button>
        </div>
        ${sameModuleLessons.length > 1 ? `
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${sameModuleLessons.map(l => `
              <button type="button" class="btn btn-sm ${l.id === lesson.id ? 'btn-primary' : ''}" data-open-lesson-id="${escapeHTML(l.id)}" data-open-lesson-module="${escapeHTML(l.moduleId)}">
                📖 ${formatInlineHTML(l.shortLabel || l.title)}
              </button>
            `).join('')}
          </div>
        ` : ''}
      </div>
    </section>
  `;
}

function ygLabel(yearGroup) {
  return yearGroup === 'year6' ? 'Year 6' : 'Year 3';
}
