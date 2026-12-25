// Bad Books service worker: makes the app open offline.
// After you change index.html, bump VERSION so phones pick up the update.
const VERSION = 'shelf-v64';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './pdf.min.js',
  './pdf.worker.min.js',
  './icon-192.png?v=64',
  './icon-512.png?v=64',
  './apple-touch-icon.png?v=64',
  './lib3d.js?v=64',
  './scene.js?v=64',
  './books.js?v=64',
  './stats.js?v=64',
  './repair.js?v=64',
  './arrange.js?v=64',
  './unrar.js',
  './unrar.wasm',
  './assets/wood.jpg',
  './assets/wood_bump.jpg',
  './assets/scene-fire.jpg?v=64',
  './assets/scene-rain.jpg?v=64',
  './assets/scene-park.jpg?v=64'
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
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html'))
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
