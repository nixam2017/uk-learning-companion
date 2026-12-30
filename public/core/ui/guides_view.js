/**
 * Dedicated Visual Guides Library — organized cleanly by Subject and Topic.
 * Kid-friendly, calm, zero-jargon hub reachable from Today, Explore, Subjects, and Grown-Ups
 * without adding extra buttons to Option 1's 3-button Kid top bar.
 */

import { escapeHTML, formatInlineHTML } from './standard_renderers.js';
import { listAvailableLessons } from './lesson_view.js';

const SUBJECT_ICONS = {
  maths: '➕',
  'english-reading': '📖',
  'english-spag': '✍️',
  'english-writing': '📝',
  science: '🔬',
  history: '🏛️',
  geography: '🌍',
  computing: '💻'
};

function matchesLessonExactToTopic(lesson, topic, topicObjIds) {
  if (lesson.topicId) return lesson.topicId === topic.id;
  return topicObjIds.has(lesson.objectiveId);
}

function matchesLessonFallbackToTopic(lesson, topicObjIds) {
  return Array.isArray(lesson.coversObjectives) && lesson.coversObjectives.some(id => topicObjIds.has(id));
}

export function groupGuidesBySubjectAndTopic({ registry, workspace, profile, subjectFilter = 'all', searchQuery = '' }) {
  const yg = profile.yearGroup || 'year3';
  const masteryMap = workspace.masteryByProfile?.[profile.id] || {};
  const hiddenSet = new Set(workspace.settings?.hiddenModules || []);
  const q = String(searchQuery || '').trim().toLowerCase();

  const modules = registry.listModules().filter(m => !hiddenSet.has(m.id));
  const allLessons = listAvailableLessons(registry, yg);

  const subjectGroups = [];
  let totalGuides = 0;

  for (const mod of modules) {
    const modLessons = allLessons.filter(l => l.moduleId === mod.id);
    if (!modLessons.length) continue;

    const topics = registry.curriculum.getTopics({ moduleId: mod.id, yearGroup: yg });
    const objs = registry.curriculum.getObjectives({ moduleId: mod.id, yearGroup: yg });
    const placedLessonIds = new Set();
    const matchedByTopicId = new Map();

    // Pass 1: exact topicId or primary objectiveId match (prevents broad coversObjectives stealing another topic's primary lesson)
    for (const topic of topics) {
      const topicObjIds = new Set(objs.filter(o => o.topicId === topic.id).map(o => o.id));
      const exact = modLessons.filter(l => !placedLessonIds.has(l.id) && matchesLessonExactToTopic(l, topic, topicObjIds));
      exact.forEach(l => placedLessonIds.add(l.id));
      matchedByTopicId.set(topic.id, exact);
    }

    // Pass 2: assign any remaining unplaced lessons via coversObjectives
    for (const topic of topics) {
      const topicObjIds = new Set(objs.filter(o => o.topicId === topic.id).map(o => o.id));
      const extra = modLessons.filter(l => !placedLessonIds.has(l.id) && matchesLessonFallbackToTopic(l, topicObjIds));
      if (extra.length) {
        extra.forEach(l => placedLessonIds.add(l.id));
        matchedByTopicId.set(topic.id, [...(matchedByTopicId.get(topic.id) || []), ...extra]);
      }
    }

    const topicGroups = [];
    for (const topic of topics) {
      const topicObjIds = new Set(objs.filter(o => o.topicId === topic.id).map(o => o.id));
      const matched = matchedByTopicId.get(topic.id) || [];
      if (!matched.length) continue;

      const filtered = matched.filter(l => {
        if (!q) return true;
        const hay = `${mod.title} ${topic.title} ${topic.domain} ${l.title} ${l.shortLabel || ''} ${l.patternName || ''} ${l.summary || ''}`.toLowerCase();
        return hay.includes(q);
      });
      if (!filtered.length) continue;

      const topicTried = [...topicObjIds].some(oid => (masteryMap[oid]?.attempts || 0) > 0);
      topicGroups.push({
        topic,
        lessons: filtered,
        topicTried,
        primaryObjectiveId: [...topicObjIds][0] || matched[0].objectiveId
      });
    }

    // Any extra lessons not tied to a topic card go cleanly under a General Strategies group
    const leftovers = modLessons.filter(l => !placedLessonIds.has(l.id)).filter(l => {
      if (!q) return true;
      const hay = `${mod.title} ${l.title} ${l.shortLabel || ''} ${l.patternName || ''} ${l.summary || ''}`.toLowerCase();
      return hay.includes(q);
    });
    if (leftovers.length) {
      topicGroups.push({
        topic: {
          id: `${mod.id}_general`,
          title: 'Core Patterns & Strategies',
          domain: mod.title,
          sample: ''
        },
        lessons: leftovers,
        topicTried: false,
        isGeneral: true
      });
    }

    const filteredCount = topicGroups.reduce((sum, g) => sum + g.lessons.length, 0);
    totalGuides += modLessons.length;

    if (subjectFilter === 'all' || subjectFilter === mod.id) {
      if (topicGroups.length > 0) {
        subjectGroups.push({
          module: mod,
          icon: SUBJECT_ICONS[mod.id] || mod.icon || '📘',
          totalModuleGuides: modLessons.length,
          filteredCount,
          topicGroups
        });
      }
    }
  }

  const moduleCounts = modules
    .map(m => ({
      id: m.id,
      title: m.title,
      icon: SUBJECT_ICONS[m.id] || m.icon || '📘',
      accent: m.accentColor || 'var(--primary)',
      count: allLessons.filter(l => l.moduleId === m.id).length
    }))
    .filter(m => m.count > 0);

  return {
    totalGuides,
    moduleCounts,
    subjectGroups
  };
}

export function renderGuidesView({
  workspace,
  profile,
  registry,
  subjectFilter = 'all',
  searchQuery = ''
}) {
  const yg = profile.yearGroup || 'year3';
  const masteryMap = workspace.masteryByProfile?.[profile.id] || {};
  const { totalGuides, moduleCounts, subjectGroups } = groupGuidesBySubjectAndTopic({
    registry,
    workspace,
    profile,
    subjectFilter,
    searchQuery
  });

  const shownCount = subjectGroups.reduce((sum, sg) => sum + sg.filteredCount, 0);

  return `
    <section style="display:flex;flex-direction:column;gap:18px;">
      <!-- Guides Library Hero Header -->
      <div class="card guides-hero-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">
              <span class="pill pill-accent">📖 Visual Guides Library</span>
              <span class="pill">${yg === 'year6' ? 'Year 6 · Upper KS2' : 'Year 3 · Lower KS2'}</span>
              <span class="pill pill-ok tabular-nums">${totalGuides} Interactive Guides</span>
            </div>
            <h1 style="margin:2px 0 6px;font-size:1.45rem;">Learn Every Topic Step by Step</h1>
            <div class="brand-sub" style="font-size:0.95rem;max-width:650px;">
              Animated visual flows, memory hooks, and a gentle “Try It Together” check for every topic — organised neatly by subject before you practise.
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" data-kid-nav="today">← Today</button>
            <button type="button" class="btn btn-sm" data-kid-nav="explore">🗺️ Explore</button>
          </div>
        </div>

        <div class="guides-controls-row">
          <div class="guides-filter-strip" role="tablist" aria-label="Filter visual guides by subject">
            <button
              type="button"
              class="btn btn-sm ${subjectFilter === 'all' ? 'btn-primary' : ''}"
              data-guides-filter="all"
              aria-pressed="${subjectFilter === 'all' ? 'true' : 'false'}"
            >
              All (${totalGuides})
            </button>
            ${moduleCounts.map(mc => `
              <button
                type="button"
                class="btn btn-sm ${subjectFilter === mc.id ? 'btn-primary' : ''}"
                data-guides-filter="${escapeHTML(mc.id)}"
                aria-pressed="${subjectFilter === mc.id ? 'true' : 'false'}"
              >
                ${escapeHTML(mc.icon)} ${escapeHTML(mc.title)} (${mc.count})
              </button>
            `).join('')}
          </div>

          <input
            type="search"
            id="guides-search-input"
            class="input-ctl guides-search-input"
            value="${escapeHTML(searchQuery)}"
            placeholder="Search guides (e.g. fractions, spelling, volcanoes)…"
            aria-label="Search visual guides"
          />
        </div>
      </div>

      ${subjectGroups.length === 0 ? `
        <div class="card" style="padding:24px;text-align:center;display:flex;flex-direction:column;gap:10px;align-items:center;">
          <strong style="font-size:1.1rem;">No guides matched “${escapeHTML(searchQuery)}”</strong>
          <div class="brand-sub">Try clearing the search box or switching to All Subjects.</div>
          <button type="button" class="btn btn-sm btn-primary" id="guides-clear-search-btn">Show All Guides</button>
        </div>
      ` : ''}

      ${subjectGroups.map(sg => {
        const accent = sg.module.accentColor || 'var(--primary)';
        return `
          <div class="card guides-subject-section" style="border-top:5px solid ${escapeHTML(accent)};">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <div class="study-icon-badge" style="background:${escapeHTML(accent)}18;color:${escapeHTML(accent)};">
                  ${escapeHTML(sg.icon)}
                </div>
                <div>
                  <h2 style="margin:0;font-size:1.22rem;">${escapeHTML(sg.module.title)}</h2>
                  <div class="brand-sub">${sg.topicGroups.length} topic${sg.topicGroups.length === 1 ? '' : 's'} · ${sg.filteredCount} visual guide${sg.filteredCount === 1 ? '' : 's'}</div>
                </div>
              </div>
              <button type="button" class="btn btn-sm" data-open-subject="${escapeHTML(sg.module.id)}">
                Open ${escapeHTML(sg.module.title)} Topics →
              </button>
            </div>

            <div class="guides-topic-stack">
              ${sg.topicGroups.map(tg => `
                <div class="guides-topic-block">
                  <div class="guides-topic-head">
                    <div>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                        <span class="pill" style="font-size:0.74rem;">${escapeHTML(tg.topic.domain || sg.module.title)}</span>
                        <strong style="font-size:1.02rem;">${escapeHTML(tg.topic.title)}</strong>
                        ${tg.topicTried ? '<span class="pill pill-ok" style="font-size:0.72rem;">Practised</span>' : ''}
                      </div>
                      ${tg.topic.sample ? `<div class="brand-sub" style="margin-top:2px;">e.g. ${escapeHTML(tg.topic.sample)}</div>` : ''}
                    </div>
                    ${!tg.isGeneral ? `
                      <button
                        type="button"
                        class="btn btn-sm"
                        data-start-topic="${escapeHTML(tg.topic.id)}"
                        data-start-module="${escapeHTML(sg.module.id)}"
                        data-start-rung="core"
                      >
                        ⚡ Practise Topic
                      </button>
                    ` : ''}
                  </div>

                  <div class="guides-lesson-grid">
                    ${tg.lessons.map(l => {
                      const objDone = (masteryMap[l.objectiveId]?.attempts || 0) > 0;
                      return `
                        <article class="guide-lesson-card" style="border-left:4px solid ${escapeHTML(accent)};">
                          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                            <span class="pill pill-accent" style="font-size:0.72rem;">${formatInlineHTML(l.patternName || 'Visual Flow')}</span>
                            ${objDone ? '<span class="pill pill-ok" style="font-size:0.72rem;">✓ Tried</span>' : `<span class="brand-sub" style="font-size:0.75rem;">${(l.steps || []).length} steps</span>`}
                          </div>
                          <strong style="font-size:0.98rem;line-height:1.35;">${formatInlineHTML(l.shortLabel || l.title)}</strong>
                          <div class="brand-sub" style="font-size:0.86rem;line-height:1.45;flex:1;">
                            ${formatInlineHTML(l.summary || '')}
                          </div>
                          <button
                            type="button"
                            class="btn btn-sm btn-primary"
                            data-open-lesson-id="${escapeHTML(l.id)}"
                            data-open-lesson-module="${escapeHTML(sg.module.id)}"
                            style="background:${escapeHTML(accent)};border-color:${escapeHTML(accent)};align-self:flex-start;"
                          >
                            🎬 Open Visual Guide →
                          </button>
                        </article>
                      `;
                    }).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }).join('')}

      ${shownCount > 0 ? `<div class="brand-sub" style="text-align:center;">Showing ${shownCount} of ${totalGuides} interactive visual guides for ${yg === 'year6' ? 'Year 6' : 'Year 3'}.</div>` : ''}
    </section>
  `;
}
