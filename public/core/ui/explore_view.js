/**
 * Option 1 Kid Explore Views:
 *   - Subject Directory Shelf (Core Maths & English + Study Curriculum Subjects)
 *   - Single-Subject Topic Browser with Easy / Medium / Challenge & Visual Lessons
 */

import { summarizeDomainMastery } from '../mastery.js';
import { escapeHTML } from './standard_renderers.js';
import { findConceptLessonForTopic, listAvailableLessons } from './lesson_view.js';
import { renderStudySubjectDirectoryHTML } from './study_view.js';

const CORE_SUBJECT_META = {
  maths: {
    icon: '➕',
    pitch: 'Number skills, fractions, shapes, time, money & puzzles'
  },
  'english-reading': {
    icon: '📖',
    pitch: 'Rich stories, poems & detective clue hunting'
  },
  'english-spag': {
    icon: '✍️',
    pitch: 'Spelling patterns, punctuation & clever sentences'
  }
};

function countCoreModuleStats(mod, yearGroup, registry, masteryMap, now) {
  const topics = registry.curriculum.getTopics({ moduleId: mod.id, yearGroup });
  const objectives = registry.curriculum.getObjectives({ moduleId: mod.id, yearGroup });
  const explored = objectives.filter(o => (masteryMap[o.id]?.attempts || 0) > 0).length;
  const domStats = summarizeDomainMastery(registry.curriculum, masteryMap, { moduleIds: [mod.id], yearGroup }, now);
  const avgPct = domStats.length
    ? Math.round(domStats.reduce((sum, d) => sum + d.readinessPct, 0) / domStats.length)
    : 0;
  return {
    topicsCount: topics.length,
    totalObjectives: objectives.length,
    exploredObjectives: explored,
    avgPct
  };
}

/**
 * Clean 8-Subject Explore Directory (no topic grids or parent controls on entry).
 */
export function renderExploreDirectoryHTML({ workspace, profile, registry, now = Date.now() }) {
  const yg = profile.yearGroup || 'year3';
  const masteryMap = workspace.masteryByProfile[profile.id] || {};
  const hiddenSet = new Set(workspace.settings?.hiddenModules || []);
  const getRole = m => (typeof registry.getModuleRole === 'function' ? registry.getModuleRole(m.id) : m.role || 'core');

  const allModules = registry.listModules().filter(m => !hiddenSet.has(m.id));
  const coreModules = allModules.filter(m => getRole(m) === 'core');
  const studyModules = allModules.filter(m => getRole(m) !== 'core');
  const totalGuides = listAvailableLessons(registry, yg)
    .filter(l => !hiddenSet.has(l.moduleId)).length;

  return `
    <div style="display:flex;flex-direction:column;gap:22px;">
      <div class="card" style="padding:18px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <span class="pill pill-accent">${yg === 'year6' ? 'Year 6 · Upper KS2' : 'Year 3 · Lower KS2'}</span>
          <h2 style="margin:6px 0 4px;font-size:1.3rem;">Pick a Subject to Learn &amp; Play</h2>
          <div class="brand-sub">Tap any subject below to explore its topics, Easy / Medium / Challenge games, or open our full Guide library.</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${totalGuides ? `<button type="button" class="btn btn-sm btn-primary" data-open-guides="all">📖 Visual Guides (${totalGuides}) →</button>` : ''}
          <button type="button" class="btn btn-sm" data-kid-nav="today">← Back to Today</button>
        </div>
      </div>

      ${coreModules.length ? `
        <section style="display:flex;flex-direction:column;gap:12px;">
          <div>
            <strong style="font-size:1.05rem;">Core Maths &amp; English</strong>
            <div class="brand-sub">Everyday building blocks for number fluency, reading comprehension &amp; accurate writing.</div>
          </div>
          <div class="study-subject-grid">
            ${coreModules.map(mod => {
              const stats = countCoreModuleStats(mod, yg, registry, masteryMap, now);
              const meta = CORE_SUBJECT_META[mod.id] || { icon: mod.icon || '📘', pitch: mod.description || '' };
              const accent = mod.accentColor || 'var(--primary)';
              return `
                <article class="card study-subject-card" style="border-top:5px solid ${escapeHTML(accent)};">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                    <div style="display:flex;align-items:center;gap:12px;">
                      <div class="study-icon-badge" style="background:${escapeHTML(accent)}18;color:${escapeHTML(accent)};">
                        ${escapeHTML(meta.icon)}
                      </div>
                      <div>
                        <h3 style="margin:0;font-size:1.15rem;">${escapeHTML(mod.title)}</h3>
                        <span class="brand-sub">${stats.topicsCount} Topics · Easy to Challenge</span>
                      </div>
                    </div>
                    <span class="pill">${stats.exploredObjectives}/${stats.totalObjectives} tried</span>
                  </div>

                  <div class="brand-sub" style="font-size:0.93rem;line-height:1.48;">
                    ${escapeHTML(meta.pitch)}
                  </div>

                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:4px;">
                      <span class="brand-sub">Confidence</span>
                      <strong class="tabular-nums">${stats.avgPct}%</strong>
                    </div>
                    <div class="meter-track">
                      <div class="meter-fill" style="width:${stats.avgPct}%;background:${escapeHTML(accent)};"></div>
                    </div>
                  </div>

                  <button
                    type="button"
                    class="btn btn-primary"
                    data-open-subject="${escapeHTML(mod.id)}"
                    style="background:${escapeHTML(accent)};border-color:${escapeHTML(accent)};min-height:44px;"
                  >
                    Open ${escapeHTML(mod.title)} →
                  </button>
                </article>
              `;
            }).join('')}
          </div>
        </section>
      ` : ''}

      ${studyModules.length ? `
        <section style="display:flex;flex-direction:column;gap:12px;">
          ${renderStudySubjectDirectoryHTML({
            studyModules,
            yearGroup: yg,
            registry,
            masteryMap,
            now,
            kidMode: true
          })}
        </section>
      ` : ''}

      ${!coreModules.length && !studyModules.length ? `
        <div class="card" style="padding:20px;">No subjects are currently enabled. Ask a grown-up to enable subjects in Grown-Ups.</div>
      ` : ''}
    </div>
  `;
}

const KID_RUNG_LABELS = {
  warmup: { label: '🌱 Easy', desc: 'Gentle start & fluency' },
  core: { label: '⚡ Medium', desc: 'Everyday practice' },
  stretch: { label: '🏆 Challenge', desc: 'Stretch reasoning' }
};

/**
 * Single Core Subject Topic Browser (replaces the crowded 20-card Home topic grid).
 */
export function renderExploreSubjectScreen({ subjectId, workspace, profile, registry, questModeEnabled = false, now = Date.now() }) {
  const yg = profile.yearGroup || 'year3';
  const mod = registry.getModule(subjectId);
  if (!mod) {
    return `<div class="card" style="padding:20px;">Subject not found. <button type="button" class="btn btn-sm" data-explore-back>← All Subjects</button></div>`;
  }

  const masteryMap = workspace.masteryByProfile[profile.id] || {};
  const topics = registry.curriculum.getTopics({ moduleId: mod.id, yearGroup: yg });
  const domStats = summarizeDomainMastery(registry.curriculum, masteryMap, { moduleIds: [mod.id], yearGroup: yg }, now);
  const domByModDom = new Map(domStats.map(d => [`${d.moduleId}::${d.domain}`, d]));
  const lessons = listAvailableLessons(registry, yg).filter(l => l.moduleId === mod.id);
  const meta = CORE_SUBJECT_META[mod.id] || { icon: mod.icon || '📘', pitch: mod.description || '' };
  const accent = mod.accentColor || 'var(--primary)';

  return `
    <section style="display:flex;flex-direction:column;gap:16px;">
      <div class="card" style="padding:20px;border-top:5px solid ${escapeHTML(accent)};display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" data-explore-back>← All Subjects</button>
            <span class="pill pill-accent">${escapeHTML(meta.icon)} ${escapeHTML(mod.title)}</span>
            <span class="pill">${yg === 'year6' ? 'Year 6 KS2' : 'Year 3 KS2'}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <button
              type="button"
              class="btn btn-sm ${questModeEnabled ? 'quest-toggle-on' : ''}"
              data-toggle-quest-mode
              aria-pressed="${questModeEnabled ? 'true' : 'false'}"
            >
              🎮 Quest Mode: ${questModeEnabled ? 'ON' : 'OFF'}
            </button>
            <span class="brand-sub">${questModeEnabled ? 'Chests &amp; surprise facts enabled!' : 'Pick any topic, then choose Easy, Medium, or Challenge'}</span>
          </div>
        </div>

        <div>
          <h2 style="margin:0 0 6px;font-size:1.35rem;">${escapeHTML(meta.icon)} ${escapeHTML(mod.title)} Topics</h2>
          <div class="brand-sub">${escapeHTML(meta.pitch)}</div>
        </div>

        ${lessons.length ? `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-top:10px;border-top:1px solid var(--border);">
            <div class="brand-sub">
              <strong>📖 ${lessons.length} Animated Visual Guide${lessons.length === 1 ? '' : 's'}</strong> organised by topic — step-by-step models, memory hooks &amp; quick checks.
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-open-guides="${escapeHTML(mod.id)}" style="background:${escapeHTML(accent)};border-color:${escapeHTML(accent)};">
              📖 View ${escapeHTML(mod.title)} Guides (${lessons.length}) →
            </button>
          </div>
        ` : ''}
      </div>

      ${mod.id === 'english-spag' ? (() => {
        const customList = workspace.customSpellingLists?.[yg];
        const customWords = Array.isArray(customList?.words) ? customList.words : [];
        const mockLabel = yg === 'year6' ? '🏆 SATs Paper 2 Mock (20 Words)' : '🏆 Y3/4 Spelling Check (12 Words)';
        return `
          <div class="card spelling-studio-card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
              <div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:4px;">
                  <span class="pill pill-accent">🔊 Spelling Test Studio</span>
                  <span class="pill">${yg === 'year6' ? 'Full DfE Y5/6 List' : 'KS1 Bridge + Full DfE Y3/4 List'}</span>
                </div>
                <h3 style="margin:2px 0 4px;font-size:1.2rem;">Pick How You Want to Practise Spelling</h3>
                <div class="brand-sub">Choose options, fill in missing letters, listen &amp; spell out loud, or spot the misspelling — every word includes memory clues after you check!</div>
              </div>
              <button type="button" class="btn btn-sm btn-primary" data-start-spelling="sats-mock">${mockLabel}</button>
            </div>

            <div class="spelling-studio-grid">
              <button type="button" class="btn spelling-mode-btn" data-start-spelling="options">
                <strong>✅ Choose the Spelling</strong>
                <span class="brand-sub">Fill the blank from 4 tricky options</span>
              </button>
              <button type="button" class="btn spelling-mode-btn" data-start-spelling="gap">
                <strong>🧩 Missing Letters</strong>
                <span class="brand-sub">Fill the blank letter slots (e.g. s e p _ r a t e)</span>
              </button>
              <button type="button" class="btn spelling-mode-btn" data-start-spelling="dictation">
                <strong>🎧 Listen &amp; Spell</strong>
                <span class="brand-sub">3-step read-out sentence &amp; word typing</span>
              </button>
              <button type="button" class="btn spelling-mode-btn" data-start-spelling="proofread">
                <strong>🔎 Spot the Misspelling</strong>
                <span class="brand-sub">Tap the misspelt word in the sentence</span>
              </button>
              <button type="button" class="btn spelling-mode-btn spelling-mode-featured" data-start-spelling="mixed">
                <strong>🎲 Mixed Spelling Test</strong>
                <span class="brand-sub">10 unique words across all 4 modes</span>
              </button>
              ${customWords.length ? `
                <button type="button" class="btn spelling-mode-btn spelling-mode-custom" data-start-spelling="custom">
                  <strong>📝 ${escapeHTML(customList.title || 'My School List')}</strong>
                  <span class="brand-sub">${customWords.length} word${customWords.length === 1 ? '' : 's'} ready to test</span>
                </button>
              ` : ''}
            </div>
          </div>
        `;
      })() : ''}

      <div class="topic-grid">
        ${(() => {
          const renderCard = t => {
            const dom = domByModDom.get(`${t.moduleId}::${t.domain}`);
            const domBadge = dom && dom.assessedCount > 0
              ? `<span class="pill ${dom.readinessPct >= 75 ? 'pill-ok' : 'pill-accent'}">⭐ ${dom.readinessPct}%</span>`
              : `<span class="pill">${escapeHTML(t.domain)}</span>`;
            const lesson = findConceptLessonForTopic(registry, t.moduleId, yg, t.id);

            return `
              <article class="card topic-card" style="border-top:4px solid ${escapeHTML(accent)};">
                <div style="display:flex;flex-direction:column;gap:8px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <span class="brand-sub" style="font-weight:700;">${escapeHTML(t.domain)}</span>
                    ${domBadge}
                  </div>
                  <strong style="font-size:1.08rem;">${escapeHTML(t.title)}</strong>
                  <div class="brand-sub">${escapeHTML(t.subtitle)}</div>
                  ${lesson ? `
                    <div>
                      <button type="button" class="btn btn-sm" data-open-lesson="${escapeHTML(lesson.objectiveId)}">
                        📖 Visual Concept Guide →
                      </button>
                    </div>
                  ` : ''}
                </div>

                <div class="rung-row">
                  ${(t.rungs || []).map(r => {
                    const friendly = KID_RUNG_LABELS[r.id] || { label: r.label, desc: r.desc };
                    return `
                      <button
                        type="button"
                        class="rung-btn ${r.id === 'core' ? 'rung-btn-featured' : ''}"
                        data-start-topic="${escapeHTML(t.id)}"
                        data-start-module="${escapeHTML(t.moduleId)}"
                        data-start-rung="${escapeHTML(r.id)}"
                        title="${escapeHTML(friendly.desc || '')}"
                      >
                        ${escapeHTML(friendly.label)}
                      </button>
                    `;
                  }).join('')}
                </div>
              </article>
            `;
          };

          const hasStagedReading = topics.some(t => t.readingStage === 1);
          if (!hasStagedReading) {
            return topics.map(renderCard).join('');
          }

          const stage1Topics = topics.filter(t => t.readingStage === 1);
          const stage2Topics = topics.filter(t => t.readingStage !== 1);
          return `
            <div style="grid-column:1 / -1;display:flex;flex-direction:column;gap:12px;">
              <div>
                <span class="pill pill-ok">Stage 1 · Bite-Sized Skills (Start Here)</span>
                <h3 style="margin:6px 0 2px;font-size:1.15rem;">Step-by-Step Reading Skills</h3>
                <div class="brand-sub">Short 1–3 sentence exercises focusing on one reading skill at a time—with automatic clue highlighting.</div>
              </div>
              <div class="topic-grid">${stage1Topics.map(renderCard).join('')}</div>
            </div>

            <div style="grid-column:1 / -1;display:flex;flex-direction:column;gap:12px;margin-top:8px;">
              <div>
                <span class="pill pill-accent">Stage 2 · Full Passages &amp; Texts</span>
                <h3 style="margin:6px 0 2px;font-size:1.15rem;">Complete Stories, Facts &amp; Poems</h3>
                <div class="brand-sub">Apply every reading skill together on longer multi-paragraph texts with Read-First mode.</div>
              </div>
              <div class="topic-grid">${stage2Topics.map(renderCard).join('')}</div>
            </div>
          `;
        })()}
      </div>
    </section>
  `;
}
