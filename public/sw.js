const CACHE_NAME = 'uk-primary-companion-v29';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './modules.json',
  './icon.svg',
  './styles/tokens.css',
  './styles/shell.css',
  './core/app.js',
  './core/contracts.js',
  './core/curriculum.js',
  './core/diagnostic.js',
  './core/mastery.js',
  './core/planner.js',
  './core/platform.js',
  './core/registry.js',
  './core/storage.js',
  './core/sync.js',
  './core/ui/dock.js',
  './core/ui/evaluate_view.js',
  './core/ui/explore_view.js',
  './core/ui/home.js',
  './core/ui/lesson_view.js',
  './core/ui/guides_view.js',
  './core/ui/quest_view.js',
  './core/ui/parent_view.js',
  './core/ui/planner_view.js',
  './core/ui/print_view.js',
  './core/ui/profile_view.js',
  './core/ui/settings_view.js',
  './core/ui/stage.js',
  './core/ui/standard_renderers.js',
  './modules/maths/module.js',
  './modules/maths/curriculum.js',
  './modules/maths/lessons.js',
  './modules/maths/extra_lessons.js',
  './modules/maths/renderers.js',
  './modules/maths/widgets.js',
  './modules/maths/widgets_extra.js',
  './modules/maths/year3.js',
  './modules/maths/year3_extra.js',
  './modules/maths/year6.js',
  './modules/maths/year6_extra.js',
  './modules/maths/bridge_y45.js',
  './modules/maths/year6_reasoning.js',
  './modules/maths/year6_utils.js',
  './modules/english-spag/module.js',
  './modules/english-spag/curriculum.js',
  './modules/english-spag/generators.js',
  './modules/english-spag/spelling_data.js',
  './modules/english-spag/lessons.js',
  './modules/english-spag/grammar_templates.js',
  './modules/english-spag/grammar_extra.js',
  './modules/english-spag/grammar_sats_skills.js',
  './modules/english-spag/grammar_bridge_y45.js',
  './modules/english-reading/module.js',
  './modules/english-reading/curriculum.js',
  './modules/english-reading/generators.js',
  './modules/english-reading/lessons.js',
  './modules/english-reading/passages_y3.js',
  './modules/english-reading/passages_y3_extra.js',
  './modules/english-reading/passages_y6.js',
  './modules/english-reading/passages_y6_extra.js',
  './modules/english-reading/skills_y3.js',
  './modules/english-reading/skills_y6.js',
  './modules/science/module.js',
  './modules/science/curriculum.js',
  './modules/science/generators.js',
  './modules/science/lessons.js',
  './modules/science/widgets.js',
  './modules/science/units_y3.js',
  './core/ui/study_view.js',
  './modules/shared/study_engine.js',
  './modules/shared/study_enrichment.js',
  './modules/shared/lesson_engine.js',
  './modules/shared/surprise_facts.js',
  './modules/science/units_y6.js',
  './modules/science/units_y45_bridge.js',
  './modules/history/module.js',
  './modules/history/curriculum.js',
  './modules/history/widgets.js',
  './modules/history/lessons.js',
  './modules/history/units_y3.js',
  './modules/history/units_y6.js',
  './modules/geography/module.js',
  './modules/geography/curriculum.js',
  './modules/geography/widgets.js',
  './modules/geography/lessons.js',
  './modules/geography/units_y3.js',
  './modules/geography/units_y6.js',
  './modules/geography/units_europe.js',
  './modules/computing/module.js',
  './modules/computing/curriculum.js',
  './modules/computing/widgets.js',
  './modules/computing/lessons.js',
  './modules/computing/units_y3.js',
  './modules/computing/units_y6.js',
  './modules/english-writing/module.js',
  './modules/english-writing/curriculum.js',
  './modules/english-writing/widgets.js',
  './modules/english-writing/lessons.js',
  './modules/english-writing/units_y3.js',
  './modules/english-writing/units_y6.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  if (event.request.cache === 'only-if-cached' && event.request.mode !== 'same-origin') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  // Network-first (with ETag revalidation) so deployed updates appear immediately when online,
  // falling back seamlessly to cached assets when offline.
  event.respondWith(
    fetch(event.request, { cache: 'no-cache' })
      .then(resp => {
        if (resp && resp.status === 200) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return resp;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }))
  );
});
