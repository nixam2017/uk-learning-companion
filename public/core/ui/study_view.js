/**
 * Intuitive 3-Level Study Area UI:
 *   Level 1: Subject Shelf Directory (rendered on Study Area Home)
 *   Level 2: Subject Overview & Sub-Topics Page
 *   Level 3: Comprehensive 4-Step Interactive Learning Book (Big Picture -> Core Guide -> Insights & Myth Buster -> Glossary & Quiz)
 */

import { escapeHTML, formatInlineHTML, stripInlineMarkdown } from './standard_renderers.js';
import { summarizeDomainMastery } from '../mastery.js';

const STUDY_STEPS = [
  { id: 'overview', label: '1. Big Picture' },
  { id: 'guide', label: '2. Core Guide' },
  { id: 'insights', label: '3. Insights & Spot Check' },
  { id: 'glossary', label: '4. Key Words & Check' }
];

function resolveStudyBlocks(unit) {
  const deepDiveBlocks = unit.deepDive && unit.deepDive.length
    ? unit.deepDive
    : (unit.paragraphs || []).map((pt, i) => ({
        heading: `Key Idea ${i + 1}`,
        detail: pt,
        example: ''
      }));

  const glossaryItems = unit.glossary && unit.glossary.length
    ? unit.glossary
    : (unit.keyWords || []).map(kw => ({
        term: kw,
        meaning: `Important concept covered inside ${unit.title}.`
      }));

  const didYouKnowItems = unit.didYouKnow && unit.didYouKnow.length
    ? unit.didYouKnow
    : [`Notice how ${unit.title} connects directly to everyday British habitats, history, and experiments you can spot around home and school!`];

  const mythItems = unit.myths && unit.myths.length
    ? unit.myths
    : [
        {
          myth: 'Guessing from one memory without checking key vocabulary.',
          truth: 'Re-read the numbered study points and trace why each step happens.'
        }
      ];

  return { deepDiveBlocks, glossaryItems, didYouKnowItems, mythItems };
}

/**
 * Builds step-aware, markdown-free narration text for the active Study Book step.
 */
export function buildStudyStepSpeechText(unit, stepIdx = 0) {
  if (!unit) return '';
  const idx = Math.max(0, Math.min(Number(stepIdx) || 0, STUDY_STEPS.length - 1));
  const { deepDiveBlocks, glossaryItems, didYouKnowItems, mythItems } = resolveStudyBlocks(unit);
  let parts = [];

  if (idx === 0) {
    parts = [unit.title, unit.hook || '', ...(unit.paragraphs || [])];
  } else if (idx === 1) {
    parts = [
      `${unit.title}. Detailed Topic Breakdown`,
      ...deepDiveBlocks.flatMap(blk => [
        blk.heading,
        blk.detail,
        blk.example ? `Example: ${blk.example}` : ''
      ])
    ];
  } else if (idx === 2) {
    const mc = unit.miniCheck;
    parts = [
      `${unit.title}. Did You Know?`,
      ...didYouKnowItems,
      'Watch Out! Myth versus Truth',
      ...mythItems.flatMap(m => [`Common Trap: ${m.myth}`, `Truth: ${m.truth}`]),
      mc ? `Quick Brain-Teaser: ${mc.question}` : '',
      ...(mc?.options || [])
    ];
  } else {
    parts = [
      `${unit.title}. Key Subject Vocabulary`,
      ...glossaryItems.flatMap(item => [
        `${item.term}: ${item.meaning}`,
        item.example ? `Example: ${item.example}` : ''
      ])
    ];
  }

  return stripInlineMarkdown(parts.filter(Boolean).join('. '));
}

function computeModuleStats(mod, yearGroup, registry, masteryMap, now) {
  const topics = registry.curriculum.getTopics({ moduleId: mod.id, yearGroup });
  const domStats = summarizeDomainMastery(registry.curriculum, masteryMap, { moduleIds: [mod.id], yearGroup }, now);
  const objs = registry.curriculum.getObjectives({ moduleId: mod.id, yearGroup });
  const assessedObjs = objs.filter(o => (masteryMap[o.id]?.attempts || 0) > 0);
  const avgPct = domStats.length
    ? Math.round(domStats.reduce((sum, d) => sum + d.readinessPct, 0) / domStats.length)
    : 0;
  return {
    topics,
    domStats,
    totalObjectives: objs.length,
    studiedObjectives: assessedObjs.length,
    avgPct
  };
}

/**
 * Level 1: Subject Selection Cards inside Study Area Home.
 */
export function renderStudySubjectDirectoryHTML({
  studyModules,
  yearGroup,
  registry,
  masteryMap,
  now = Date.now(),
  kidMode = false
}) {
  if (!studyModules.length) {
    return `<div class="card" style="padding:22px;">No Study Area subjects enabled yet. Ask a grown-up to enable subjects in Grown-Ups.</div>`;
  }

  return `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:4px;">
      <div>
        <strong style="font-size:1.05rem;">Explore Topics &amp; Writing Studio (${yearGroup === 'year6' ? 'Year 6' : 'Year 3'})</strong>
        <div class="brand-sub">Interactive picture books, fun facts &amp; quizzes for Science, History, Geography, Coding &amp; Writing.</div>
      </div>
      ${kidMode ? '' : '<button class="btn btn-sm" data-nav="settings">Configure Study Subjects</button>'}
    </div>

    <div class="study-subject-grid">
      ${studyModules.map(mod => {
        const stats = computeModuleStats(mod, yearGroup, registry, masteryMap, now);
        const icon = mod.icon || '📚';
        const qCount = stats.topics.length * 12;
        return `
          <article class="card study-subject-card" style="border-top:5px solid ${escapeHTML(mod.accentColor || '#0284c7')};">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
              <div style="display:flex;align-items:center;gap:12px;">
                <div class="study-icon-badge" style="background:${escapeHTML(mod.accentColor || '#0284c7')}18;color:${escapeHTML(mod.accentColor || '#0284c7')};">
                  ${escapeHTML(icon)}
                </div>
                <div>
                  <h3 style="margin:0;font-size:1.2rem;">${escapeHTML(mod.title)}</h3>
                  <span class="brand-sub">${stats.topics.length} Units · ~${qCount} Interactive Checks</span>
                </div>
              </div>
              <span class="pill">${stats.studiedObjectives}/${stats.totalObjectives} explored</span>
            </div>

            <div class="brand-sub" style="font-size:0.94rem;line-height:1.5;">
              ${escapeHTML(mod.tagline || mod.description || '')}
            </div>

            <div>
              <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:4px;">
                <span class="brand-sub">Unit Progress</span>
                <strong class="tabular-nums">${stats.avgPct}%</strong>
              </div>
              <div class="meter-track">
                <div class="meter-fill" style="width:${stats.avgPct}%;background:${escapeHTML(mod.accentColor || '#0284c7')};"></div>
              </div>
            </div>

            <button class="btn btn-primary" data-open-study-subject="${escapeHTML(mod.id)}" style="background:${escapeHTML(mod.accentColor || '#0284c7')};border-color:${escapeHTML(mod.accentColor || '#0284c7')};min-height:44px;">
              Open ${escapeHTML(mod.title)} Topics →
            </button>
          </article>
        `;
      }).join('')}
    </div>
  `;
}

/**
 * Level 2: Subject Overview + Sub-Topics List Page.
 */
export function renderStudySubjectScreen({ subjectId, workspace, profile, registry, parentUnlocked = false, now = Date.now() }) {
  const yg = profile.yearGroup || 'year3';
  const mod = registry.getModule(subjectId);
  if (!mod) {
    return `<div class="card" style="padding:20px;">Subject not found. <button class="btn btn-sm" data-study-back-subjects>← All Subjects</button></div>`;
  }

  const masteryMap = workspace.masteryByProfile[profile.id] || {};
  const stats = computeModuleStats(mod, yg, registry, masteryMap, now);
  const domByModDom = new Map(stats.domStats.map(d => [`${d.moduleId}::${d.domain}`, d]));
  const units = typeof mod.getStudyUnits === 'function' ? mod.getStudyUnits(yg) : [];
  const unitByTopic = new Map(units.map(u => [u.topicId, u]));
  const lessons = typeof mod.listConceptLessons === 'function' ? mod.listConceptLessons(yg) : [];

  return `
    <section style="display:flex;flex-direction:column;gap:16px;">
      <div class="card" style="padding:20px;border-top:5px solid ${escapeHTML(mod.accentColor || '#0284c7')};display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm" data-study-back-subjects>← All Subjects</button>
            <span class="pill pill-accent">${escapeHTML(mod.icon || '📚')} ${escapeHTML(mod.title)}</span>
            <span class="pill">${yg === 'year6' ? 'Year 6 KS2' : 'Year 3 KS2'}</span>
          </div>
          ${parentUnlocked ? `
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-sm" data-start-eval="pulse" data-eval-scope="${escapeHTML(mod.id)}">
                Mixed ${escapeHTML(mod.title)} Check (8 Qs)
              </button>
            </div>
          ` : `<span class="brand-sub">Explore the visual book first, or pick Easy, Medium, or Challenge below</span>`}
        </div>

        <div>
          <h2 style="margin:0 0 6px;font-size:1.4rem;">${escapeHTML(mod.icon || '📚')} ${escapeHTML(mod.title)} — ${yg === 'year6' ? 'Year 6' : 'Year 3'} Topics</h2>
          <div class="brand-sub">${escapeHTML(mod.description || '')}</div>
        </div>

        ${lessons.length ? `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-top:10px;border-top:1px solid var(--border);">
            <div class="brand-sub">
              <strong>📖 ${lessons.length} Animated Visual Guide${lessons.length === 1 ? '' : 's'}</strong> covering every ${yg === 'year6' ? 'Year 6' : 'Year 3'} ${escapeHTML(mod.title)} topic.
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-open-guides="${escapeHTML(mod.id)}" style="background:${escapeHTML(mod.accentColor || '#0284c7')};border-color:${escapeHTML(mod.accentColor || '#0284c7')};">
              📖 View ${escapeHTML(mod.title)} Guides (${lessons.length}) →
            </button>
          </div>
        ` : ''}
      </div>

      <div class="topic-grid">
        ${stats.topics.map(t => {
          const dom = domByModDom.get(`${t.moduleId}::${t.domain}`);
          const unit = unitByTopic.get(t.id);
          const takeaways = unit?.takeaways || unit?.paragraphs?.slice(0, 3) || [];
          const domBadge = dom && dom.assessedCount > 0
            ? `<span class="pill ${dom.readinessPct >= 75 ? 'pill-ok' : 'pill-accent'}">${escapeHTML(t.domain)} · ${dom.readinessPct}%</span>`
            : `<span class="pill">${escapeHTML(t.domain)}</span>`;

          return `
            <article class="card topic-card" style="border-top:4px solid ${escapeHTML(mod.accentColor || '#0284c7')};">
              <div style="display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <span class="brand-sub" style="font-weight:700;">${escapeHTML(unit?.genre || mod.title)}</span>
                  ${domBadge}
                </div>
                <strong style="font-size:1.08rem;">${escapeHTML(t.title)}</strong>
                <div class="brand-sub">${escapeHTML(t.subtitle)}</div>
                ${takeaways.length ? `
                  <ul class="study-takeaway-list">
                    ${takeaways.map(pt => `<li>${formatInlineHTML(pt)}</li>`).join('')}
                  </ul>
                ` : ''}
              </div>

              <div style="display:flex;flex-direction:column;gap:8px;margin-top:6px;">
                <button
                  class="btn btn-primary"
                  data-open-study-unit="${escapeHTML(t.id)}"
                  data-study-module="${escapeHTML(mod.id)}"
                  style="background:${escapeHTML(mod.accentColor || '#0284c7')};border-color:${escapeHTML(mod.accentColor || '#0284c7')};min-height:44px;"
                >
                  📖 Explore &amp; Learn →
                </button>
                <div class="rung-row">
                  <button
                    class="rung-btn"
                    data-start-topic="${escapeHTML(t.id)}"
                    data-start-module="${escapeHTML(mod.id)}"
                    data-start-rung="warmup"
                  >
                    🌱 Easy
                  </button>
                  <button
                    class="rung-btn rung-btn-featured"
                    data-start-topic="${escapeHTML(t.id)}"
                    data-start-module="${escapeHTML(mod.id)}"
                    data-start-rung="core"
                  >
                    ⚡ Medium
                  </button>
                  <button
                    class="rung-btn"
                    data-start-topic="${escapeHTML(t.id)}"
                    data-start-module="${escapeHTML(mod.id)}"
                    data-start-rung="stretch"
                  >
                    🏆 Challenge
                  </button>
                </div>
                ${parentUnlocked ? `
                  <button
                    class="btn btn-sm"
                    data-print-study-topic="${escapeHTML(t.id)}"
                    data-print-study-module="${escapeHTML(mod.id)}"
                  >
                    🖨️ Print Worksheet
                  </button>
                ` : ''}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

/**
 * Level 3: Comprehensive 4-Step Interactive Study Unit Explorer.
 */
export function renderStudyUnitScreen({ moduleId, topicId, studyUnitState, registry, parentUnlocked = false }) {
  const mod = registry.getModule(moduleId);
  const unit = mod && typeof mod.getStudyUnit === 'function' ? mod.getStudyUnit(topicId) : null;
  if (!mod || !unit) {
    return `<div class="card" style="padding:20px;">Study topic not found. <button class="btn btn-sm" data-study-back-subjects>← Study Subjects</button></div>`;
  }

  const stepIdx = Math.max(0, Math.min(studyUnitState.stepIdx || 0, STUDY_STEPS.length - 1));
  const miniAnswer = studyUnitState.miniAnswer;
  const accent = mod.accentColor || '#0284c7';

  const { deepDiveBlocks, glossaryItems, didYouKnowItems, mythItems } = resolveStudyBlocks(unit);

  let bodyHTML = '';

  if (stepIdx === 0) {
    bodyHTML = `
      <div class="study-book-section">
        ${unit.hook ? `
          <div class="study-hook-box" style="border-left-color:${escapeHTML(accent)};">
            <span class="pill pill-accent" style="margin-bottom:6px;">Real-World Wonder</span>
            <div style="font-size:1.05rem;font-weight:600;line-height:1.6;">${formatInlineHTML(unit.hook)}</div>
          </div>
        ` : ''}

        ${unit.diagramHTML ? `
          <div class="lesson-visual-box" style="padding:18px;">
            ${unit.diagramHTML}
          </div>
        ` : ''}

        <div>
          <strong style="font-size:1rem;">Core Summary Points</strong>
          <div class="study-points-list" style="margin-top:8px;">
            ${(unit.paragraphs || []).map((p, i) => `
              <p class="passage-para"><span class="passage-para-num" style="background:${escapeHTML(accent)}20;color:${escapeHTML(accent)};">${i + 1}</span>${formatInlineHTML(p)}</p>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  } else if (stepIdx === 1) {
    bodyHTML = `
      <div class="study-book-section">
        <div>
          <h3 style="margin:0 0 4px;">Detailed Topic Breakdown</h3>
          <div class="brand-sub">Explore each curriculum idea with real-world examples.</div>
        </div>
        <div class="study-deepdive-grid">
          ${deepDiveBlocks.map((blk, i) => `
            <div class="card study-concept-card" style="border-left:4px solid ${escapeHTML(accent)};">
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                <span class="passage-para-num" style="background:${escapeHTML(accent)};color:#fff;">${i + 1}</span>
                <strong style="font-size:1.04rem;">${formatInlineHTML(blk.heading)}</strong>
              </div>
              <div style="line-height:1.65;font-size:0.97rem;">${formatInlineHTML(blk.detail)}</div>
              ${blk.example ? `
                <div class="study-example-chip">
                  <strong>Example:</strong> ${formatInlineHTML(blk.example)}
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (stepIdx === 2) {
    const mc = unit.miniCheck;
    const picked = miniAnswer !== null && miniAnswer !== undefined ? Number(miniAnswer) : null;
    const isCorrect = mc && picked === mc.correctIndex;
    bodyHTML = `
      <div class="study-book-section">
        <div class="study-insights-grid">
          <div class="card" style="padding:18px;border-top:4px solid #f59e0b;display:flex;flex-direction:column;gap:10px;">
            <strong style="font-size:1.04rem;">💡 Did You Know?</strong>
            ${didYouKnowItems.map(fact => `
              <div class="stat-box" style="line-height:1.55;font-size:0.95rem;">${formatInlineHTML(fact)}</div>
            `).join('')}
          </div>

          <div class="card" style="padding:18px;border-top:4px solid #ef4444;display:flex;flex-direction:column;gap:10px;">
            <strong style="font-size:1.04rem;">⚠️ Watch Out! Myth vs Truth</strong>
            ${mythItems.map(m => `
              <div class="stat-box" style="display:flex;flex-direction:column;gap:6px;font-size:0.93rem;">
                <div style="color:var(--danger);"><strong>❌ Common Trap:</strong> ${formatInlineHTML(m.myth)}</div>
                <div style="color:var(--success);"><strong>✅ Truth:</strong> ${formatInlineHTML(m.truth)}</div>
              </div>
            `).join('')}
          </div>
        </div>

        ${mc ? `
          <div class="card" style="padding:18px;border:2px solid ${escapeHTML(accent)};display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <span class="pill pill-accent">Interactive Quick Brain-Teaser</span>
              <span class="brand-sub">Test your instinct before moving to Key Words</span>
            </div>
            <strong style="font-size:1.02rem;">${formatInlineHTML(mc.question)}</strong>
            <div class="choice-grid" style="flex-direction:column;align-items:stretch;">
              ${mc.options.map((opt, idx) => `
                <button
                  type="button"
                  class="choice-btn ${picked === idx ? 'selected' : ''}"
                  data-study-minicheck="${idx}"
                  style="text-align:left;"
                >
                  ${formatInlineHTML(opt)}
                </button>
              `).join('')}
            </div>
            ${picked !== null ? `
              <div class="banner ${isCorrect ? 'banner-ok' : 'banner-warn'}">
                ${isCorrect ? '✅ ' : '💡 '}${formatInlineHTML(mc.explanation)}
              </div>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
  } else {
    bodyHTML = `
      <div class="study-book-section">
        <div>
          <h3 style="margin:0 0 4px;">Key Subject Vocabulary</h3>
          <div class="brand-sub">Mastering exact UK curriculum words helps in class discussions and written work.</div>
        </div>

        <div class="study-glossary-grid">
          ${glossaryItems.map(item => `
            <div class="card stat-box" style="display:flex;flex-direction:column;gap:4px;">
              <strong style="color:${escapeHTML(accent)};font-size:1.02rem;">${formatInlineHTML(item.term)}</strong>
              <div style="font-size:0.93rem;line-height:1.5;">${formatInlineHTML(item.meaning)}</div>
              ${item.example ? `<div class="brand-sub"><em>“${formatInlineHTML(item.example)}”</em></div>` : ''}
            </div>
          `).join('')}
        </div>

        <div class="card" style="padding:18px;border-top:4px solid var(--success);display:flex;flex-direction:column;gap:12px;">
          <div>
            <strong style="font-size:1.08rem;">Ready to Check What Stuck?</strong>
            <div class="brand-sub">Pick any challenge level below—your visual Study Guide stays open on the left so you can look up clues anytime.</div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary" data-start-studied-quiz="warmup" data-study-topic="${escapeHTML(unit.topicId)}" data-study-module="${escapeHTML(mod.id)}">
              🌱 Practice: Easy →
            </button>
            <button class="btn" data-start-studied-quiz="core" data-study-topic="${escapeHTML(unit.topicId)}" data-study-module="${escapeHTML(mod.id)}">
              ⚡ Medium Quiz →
            </button>
            <button class="btn" data-start-studied-quiz="stretch" data-study-topic="${escapeHTML(unit.topicId)}" data-study-module="${escapeHTML(mod.id)}">
              🏆 Challenge Quiz →
            </button>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <section style="display:flex;flex-direction:column;gap:16px;">
      <div class="card" style="padding:22px;border-top:5px solid ${escapeHTML(accent)};display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button class="btn btn-sm" data-open-study-subject="${escapeHTML(mod.id)}">← ${escapeHTML(mod.title)} Topics</button>
            <span class="pill pill-accent">${escapeHTML(unit.genre || mod.title)}</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" id="study-speak-btn">🔊 Read Section</button>
            ${parentUnlocked ? `
              <button
                type="button"
                class="btn btn-sm"
                data-print-study-topic="${escapeHTML(unit.topicId)}"
                data-print-study-module="${escapeHTML(mod.id)}"
              >
                🖨️ Print Sheet
              </button>
            ` : ''}
          </div>
        </div>

        <div>
          <h2 style="margin:0 0 4px;font-size:1.38rem;">${formatInlineHTML(unit.title)}</h2>
          <div class="brand-sub">Work cleanly through all 4 steps before checking your understanding.</div>
        </div>

        <div class="tab-switch" style="flex-wrap:wrap;">
          ${STUDY_STEPS.map((st, idx) => `
            <button class="tab-btn ${idx === stepIdx ? 'active' : ''}" data-study-step="${idx}">
              ${escapeHTML(st.label)}
            </button>
          `).join('')}
        </div>

        ${bodyHTML}

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-top:12px;border-top:1px solid var(--border);">
          <button class="btn btn-sm" id="study-prev-btn" ${stepIdx === 0 ? 'disabled' : ''}>← Previous Section</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${stepIdx + 1 < STUDY_STEPS.length
              ? `<button class="btn btn-primary" id="study-next-btn">Next: ${escapeHTML(STUDY_STEPS[stepIdx + 1].label)} →</button>`
              : `<button class="btn btn-primary" style="background:var(--success);border-color:var(--success);" data-start-studied-quiz="core" data-study-topic="${escapeHTML(unit.topicId)}" data-study-module="${escapeHTML(mod.id)}">Start Knowledge Check →</button>`
            }
          </div>
        </div>
      </div>
    </section>
  `;
}
