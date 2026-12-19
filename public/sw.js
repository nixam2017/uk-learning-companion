const CACHE_NAME = 'uk-primary-companion-v2';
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
  './core/ui/dock.js',
  './core/ui/evaluate_view.js',
  './core/ui/home.js',
  './core/ui/planner_view.js',
  './core/ui/print_view.js',
  './core/ui/settings_view.js',
  './core/ui/stage.js',
  './core/ui/standard_renderers.js',
  './modules/maths/module.js',
  './modules/maths/curriculum.js',
  './modules/maths/renderers.js',
  './modules/maths/widgets.js',
  './modules/maths/year3.js',
  './modules/maths/year6.js',
  './modules/maths/year6_reasoning.js',
  './modules/maths/year6_utils.js',
  './modules/english-spag/module.js',
  './modules/english-spag/curriculum.js',
  './modules/english-spag/generators.js',
  './modules/english-spag/spelling_data.js',
  './modules/english-spag/grammar_templates.js'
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

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  // Network-first for modules.json so newly deployed subject modules are picked up when online
  if (event.request.url.endsWith('modules.json')) {
    event.respondWith(
      fetch(event.request)
        .then(resp => {
          if (resp && resp.status === 200) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
          }
          return resp;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(resp => {
        if (resp && resp.status === 200) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return resp;
      });
    })
  );
});
