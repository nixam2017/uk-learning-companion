import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadModuleRegistry } from '../../public/core/registry.js';
import { createDefaultWorkspace } from '../../public/core/storage.js';
import { groupGuidesBySubjectAndTopic, renderGuidesView } from '../../public/core/ui/guides_view.js';
import { findConceptLessonById, listAvailableLessons, renderLessonView } from '../../public/core/ui/lesson_view.js';
import { renderHomeScreen } from '../../public/core/ui/home.js';
import { renderExploreDirectoryHTML, renderExploreSubjectScreen } from '../../public/core/ui/explore_view.js';

async function loadAllModules() {
  const publicDir = path.resolve(process.cwd(), 'public');
  const manifestJson = JSON.parse(await fs.readFile(path.join(publicDir, 'modules.json'), 'utf8'));
  return loadModuleRegistry({
    manifestUrl: './modules.json',
    baseUrl: pathToFileURL(path.join(publicDir, 'index.html')).href,
    fetcher: async () => ({ ok: true, json: async () => manifestJson }),
    importer: url => import(url)
  });
}

test('Visual Guides cover 100% of topics across all 8 modules for both Year 3 and Year 6', async () => {
  const registry = await loadAllModules();
  const ws = createDefaultWorkspace(new Date(Date.UTC(2026, 11, 30)));

  for (const yg of ['year3', 'year6']) {
    const profile = ws.profiles.find(p => p.yearGroup === yg);
    const { totalGuides, subjectGroups } = groupGuidesBySubjectAndTopic({
      registry,
      workspace: ws,
      profile,
      subjectFilter: 'all'
    });
    assert.ok(totalGuides >= 35, `Expected comprehensive guides for ${yg}, got ${totalGuides}`);

    const missing = [];
    for (const mod of registry.listModules()) {
      const sg = subjectGroups.find(g => g.module.id === mod.id);
      const topics = registry.curriculum.getTopics({ moduleId: mod.id, yearGroup: yg });
      for (const topic of topics) {
        const covered = sg?.topicGroups.some(tg => tg.topic.id === topic.id && tg.lessons.length > 0);
        if (!covered) missing.push(`${yg}:${mod.id}:${topic.id}`);
      }
    }
    assert.deepEqual(missing, [], `Topics missing visual guides: ${missing.join(', ')}`);

    // Validate every lesson renders steps, visual HTML, and interactive Try-It checks cleanly
    const seenIds = new Set();
    for (const l of listAvailableLessons(registry, yg)) {
      assert.equal(seenIds.has(l.id), false, `Duplicate lesson id ${l.id}`);
      seenIds.add(l.id);
      assert.ok(l.steps.length >= 3, `Lesson ${l.id} should have >= 3 animated steps`);
      for (const st of l.steps) {
        const html = st.renderVisual();
        assert.ok(typeof html === 'string' && html.length > 20, `Empty visual on ${l.id}`);
        assert.ok(!html.includes('undefined'), `undefined leaked in ${l.id}`);
      }
      assert.ok(l.tryIt && typeof l.tryIt.render === 'function' && typeof l.tryIt.check === 'function');
      const tryHTML = l.tryIt.render(l.tryIt.initialInput || {});
      assert.ok(tryHTML.length > 20 && !tryHTML.includes('undefined'));
    }
  }
});

test('Guides Library view, filtering, search, entry points & lesson back navigation render cleanly', async () => {
  const registry = await loadAllModules();
  const ws = createDefaultWorkspace(new Date(Date.UTC(2026, 11, 30)));
  const y3 = ws.profiles[0];
  const y6 = ws.profiles[1];

  const allHTML = renderGuidesView({ workspace: ws, profile: y6, registry, subjectFilter: 'all' });
  assert.ok(allHTML.includes('Visual Guides Library'));
  assert.ok(allHTML.includes('data-guides-filter="maths"'));
  assert.ok(allHTML.includes('data-guides-filter="english-spag"'));
  assert.ok(allHTML.includes('data-guides-filter="english-reading"'));
  assert.ok(allHTML.includes('data-guides-filter="science"'));
  assert.ok(allHTML.includes('data-guides-filter="history"'));
  assert.ok(allHTML.includes('data-guides-filter="geography"'));
  assert.ok(allHTML.includes('data-guides-filter="computing"'));
  assert.ok(allHTML.includes('data-guides-filter="english-writing"'));
  assert.ok(!allHTML.includes('undefined'));

  const filteredHTML = renderGuidesView({ workspace: ws, profile: y3, registry, subjectFilter: 'maths' });
  assert.ok(filteredHTML.includes('Fractions of Quantities'));
  assert.ok(!filteredHTML.includes('Ancient Greece'));

  const searchHitHTML = renderGuidesView({ workspace: ws, profile: y3, registry, searchQuery: 'volcano' });
  assert.ok(searchHitHTML.includes('Volcanoes'));

  const searchMissHTML = renderGuidesView({ workspace: ws, profile: y3, registry, searchQuery: 'zzz_nomatch_zzz' });
  assert.ok(searchMissHTML.includes('No guides matched'));
  assert.ok(searchMissHTML.includes('guides-clear-search-btn'));

  // Entry points from Today, Explore directory & Explore subject
  const todayHTML = renderHomeScreen({ workspace: ws, profile: y3, registry, homeArea: 'today' });
  assert.ok(todayHTML.includes('data-open-guides="all"'));

  const dirHTML = renderExploreDirectoryHTML({ workspace: ws, profile: y6, registry });
  assert.ok(dirHTML.includes('Visual Guides'));
  assert.ok(dirHTML.includes('data-open-guides="all"'));

  const spagSubjHTML = renderExploreSubjectScreen({ subjectId: 'english-spag', workspace: ws, profile: y6, registry });
  assert.ok(spagSubjHTML.includes('data-open-guides="english-spag"'));

  // Lookup by exact lesson id + Back to Guides label
  const exact = findConceptLessonById(registry, 'lesson_read_y3_poetry', 'year3');
  assert.ok(exact);
  const lessonHTML = renderLessonView({
    lessonState: { lesson: exact, stepIdx: 0, playing: false, tryInput: {}, tryFeedback: null, returnScreen: 'guides' },
    registry,
    yearGroup: 'year3'
  });
  assert.ok(lessonHTML.includes('← Back to Guides'));
  assert.ok(lessonHTML.includes('Browse Full Guide Library'));

  // Decompressed guides & calm reading-pace progress indicator
  const primesLesson = findConceptLessonById(registry, 'lesson_y6_primes_decimals_fdp', 'year6');
  assert.ok(primesLesson && primesLesson.steps.length === 6, 'Primes/HCF/LCM/FDP guide should breathe across 6 steps');
  assert.ok(primesLesson.steps[2].renderVisual().includes('lesson-worked-rows'));
  const circlesLesson = findConceptLessonById(registry, 'lesson_y6_circles_nets_angles', 'year6');
  assert.ok(circlesLesson && circlesLesson.steps.length === 5, 'Circles/angles/nets guide should split across 5 steps');
  const playingHTML = renderLessonView({
    lessonState: { lesson: primesLesson, stepIdx: 0, playing: true, stepDurationMs: 7400, tryInput: {}, tryFeedback: null, returnScreen: 'guides' },
    registry,
    yearGroup: 'year6'
  });
  assert.ok(playingHTML.includes('Step 1 of 6 · Reading Pace'));
  assert.ok(playingHTML.includes('lesson-progress-track'));
  assert.ok(playingHTML.includes('animation-duration:7400ms'));
});
