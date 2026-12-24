/**
 * LONER ASSISTANT v2.5.1 - Service Worker
 *
 * Hand-written, Cache API only (no Workbox, no build step). Precaches the
 * full app shell (HTML/CSS/JS modules/table data/vendored libs/fonts/icons)
 * so the app works fully offline after first load, and falls back to
 * cache-first-with-network-fallback for anything else.
 *
 * IMPORTANT - cache busting: since there's no bundler to produce
 * content-hashed filenames, this CACHE_VERSION string is the only thing
 * that invalidates old precached files. It is a hash of the precached
 * files: after changing any of them run `npm run cache-version`
 * (`npm test` fails while it is out of date).
 */

const CACHE_VERSION = 'loner-f6c11f8ab1';
const CACHE_NAME = `loner-cache-${CACHE_VERSION}`;

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',

  './lib/dexie.min.js',
  './lib/quill.min.js',
  './lib/css/quill.snow.css',

  './assets/fonts/montserrat-latin.woff2',
  './assets/fonts/raleway-latin.woff2',
  './assets/fonts/raleway-extrabold.ttf',
  './assets/fonts/raleway-black.ttf',
  './assets/fonts/takota.otf',
  './assets/fonts/oswald-bold.ttf',
  './assets/fonts/dicier-round-dark.otf',
  './assets/fonts/dicier-round-heavy.otf',
  './assets/fonts/dicier-round-light.otf',

  './assets/logo.svg',
  './assets/icons-pwa/icon-192.png?v=3',
  './assets/icons-pwa/icon-512.png?v=3',
  './assets/icons-pwa/icon-maskable-512.png?v=3',
  './assets/icons-pwa/apple-touch-icon.png?v=3',

  './js/main.js',
  './js/state.js',
  './js/toast.js',
  './js/ui.js',
  './js/shortcuts.js',
  './js/oracle.js',
  './js/scenes.js',
  './js/editor.js',
  './js/tables.js',
  './js/table-manager.js',
  './js/custom-tables.js',
  './js/onboarding.js',
  './js/manual.js',
  './js/export-import.js',
  './js/campaigns.js',
  './js/characters.js',
  './js/character-generator.js',
  './js/npcs.js',
  './js/locations.js',
  './js/threads.js',
  './js/events.js',
  './js/sessions.js',
  './js/challenge-tracks.js',
  './js/leverage.js',
  './js/status-track.js',
  './js/living-world.js',
  './js/cast.js',
  './js/backstory.js',
  './js/action.js',
  './js/temporal.js',
  './js/modules.js',
  './js/pwa.js',
  './js/rules/oracle.js',
  './js/rules/cinematic.js',
  './js/rules/temporal.js',
  './js/db/database.js',
  './js/crud/modal-form.js',

  './data/table-registry.js',
  './data/tables/core-loner.js',
  './data/tables/core-inspired.js',
  './data/tables/flavors/cog-compass-inspired.js',
  './data/tables/flavors/cozy-fantasy-inspired.js',
  './data/tables/flavors/kwaidan-inspired.js',
  './data/tables/supplements/cog-compass.js',
  './data/tables/supplements/cozy-fantasy.js',
  './data/tables/supplements/kwaidan.js',
  './data/tables/supplements/arabian-nights.js',
  './data/tables/flavors/arabian-nights-inspired.js',
  './data/tables/supplements/legends-of-camelot.js',
  './data/tables/flavors/legends-of-camelot-inspired.js',
  './data/tables/supplements/cthulhu.js',
  './data/tables/flavors/cthulhu-inspired.js',
  './data/tables/supplements/galaxy-drifter.js',
  './data/tables/flavors/galaxy-drifter-inspired.js',
  './data/tables/supplements/paranormal-files.js',
  './data/tables/flavors/paranormal-files-inspired.js',
  './data/tables/supplements/the-threads-of-saga.js',
  './data/tables/flavors/the-threads-of-saga-inspired.js',
  './data/tables/supplements/pulp-adventures.js',
  './data/tables/flavors/pulp-adventures-inspired.js',
  './data/tables/supplements/pulp-heroes.js',
  './data/tables/flavors/pulp-heroes-inspired.js',
  './data/tables/supplements/savage-blades-of-xylandra.js',
  './data/tables/flavors/savage-blades-of-xylandra-inspired.js',
  './data/tables/supplements/steel-and-sorcery.js',
  './data/tables/flavors/steel-and-sorcery-inspired.js',
  './data/tables/supplements/urban-fantasy.js',
  './data/tables/flavors/urban-fantasy-inspired.js',
  './data/tables/supplements/character-emulator.js',
  './data/tables/supplements/character-builders-guide.js',
  './data/tables/supplements/the-path-not-taken.js',
  './data/tables/templates/world-builders-guide.js',
  './data/tables/supplements/celtic-fantasy.js',
  './data/tables/flavors/celtic-fantasy-inspired.js',
  './data/tables/supplements/dungeoneer.js',
  './data/tables/flavors/dungeoneer-inspired.js',
  './data/tables/supplements/mech-requiem.js',
  './data/tables/supplements/prime-time-hero.js',
  './data/tables/flavors/prime-time-hero-inspired.js',
  './data/tables/supplements/rocketpunk.js',
  './data/tables/flavors/rocketpunk-inspired.js',
  './data/tables/supplements/spacer.js',
  './data/tables/flavors/spacer-inspired.js',
  './data/tables/flavors/mech-requiem-inspired.js',
  './data/tables/supplements/lost-worlds.js',
  './data/tables/flavors/lost-worlds-inspired.js',
  './data/tables/supplements/weird-west.js',
  './data/tables/flavors/weird-west-inspired.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      // cache: 'reload' skips the browser's HTTP cache, so a new
      // CACHE_VERSION never precaches a stale copy of a changed file.
      .then((cache) => cache.addAll(PRECACHE_URLS.map(url => new Request(url, { cache: 'reload' }))))
  );
  // No skipWaiting() here: a new version waits until the user presses
  // "Update" (see js/pwa.js), so an open page never mixes old and new files.
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request).then((response) => {
        // Only cache successful, same-origin responses
        if (response.ok && new URL(event.request.url).origin === self.location.origin) {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
        }
        return response;
      }).catch(() => {
        // Offline and not cached: for navigations, fall back to the app shell
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return undefined;
      });
    })
  );
});
