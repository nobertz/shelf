// Bad Books service worker: makes the app open offline.
// After you change index.html, bump VERSION so phones pick up the update.
const VERSION = 'shelf-v68';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './pdf.min.js',
  './pdf.worker.min.js',
  './icon-192.png?v=68',
  './icon-512.png?v=68',
  './apple-touch-icon.png?v=68',
  './lib3d.js?v=68',
  './scene.js?v=68',
  './books.js?v=68',
  './stats.js?v=68',
  './repair.js?v=68',
  './arrange.js?v=68',
  './margins.js?v=68',
  './marks.js?v=68',
  './backup.js?v=68',
  './unrar.js',
  './unrar.wasm',
  './assets/wood.jpg',
  './assets/wood_bump.jpg',
  './assets/scene-fire.jpg?v=68',
  './assets/scene-rain.jpg?v=68',
  './assets/scene-park.jpg?v=68'
];

self.addEventListener('install', e => {
  // cache: 'reload' skips the browser's HTTP cache, so an update never stores an older copy of a file
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === location.origin;
  const cdn = url.hostname === 'cdnjs.cloudflare.com';
  if (!sameOrigin && !cdn) return;

  // The page itself: try the network first so updates show up, fall back to cache offline.
  if (req.mode === 'navigate') {
    e.respondWith(
      caches.match('./index.html').then(saved => {
        const live = fetch(req).then(res => {
          if (!res.ok) { if (saved) return saved; return res; }   // (the site is having trouble: keep the copy that works)
          return res;   // (not saved here: each version saves its own page and files together, so they always match offline)
        });
        if (!saved) return live;
        // on a very slow connection, open the saved copy instead of waiting. The update is there next time
        return Promise.race([live.catch(() => saved), new Promise(ok => setTimeout(ok, 4000, saved))]);
      })
    );
    return;
  }

  // Everything else (pdf.js, icons, font/cmap files): cache first.
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
