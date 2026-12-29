// Bad Books service worker: makes the app open offline.
// After you change index.html, bump VERSION so phones pick up the update.
const VERSION = 'shelf-v79';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './pdf.min.js',
  './pdf.worker.min.js',
  './icon-192.png?v=79',
  './icon-512.png?v=79',
  './apple-touch-icon.png?v=79',
  './lib3d.js?v=79',
  './scene.js?v=79',
  './voice.js?v=79',
  './assets/voice/annoyed-01.m4a',
  './assets/voice/annoyed-02.m4a',
  './assets/voice/annoyed-03.m4a',
  './assets/voice/annoyed-04.m4a',
  './assets/voice/annoyed-05.m4a',
  './assets/voice/annoyed-06.m4a',
  './assets/voice/annoyed-07.m4a',
  './assets/voice/annoyed-08.m4a',
  './assets/voice/annoyed-09.m4a',
  './assets/voice/annoyed-10.m4a',
  './assets/voice/annoyed-11.m4a',
  './assets/voice/calm-01.m4a',
  './assets/voice/calm-02.m4a',
  './assets/voice/calm-03.m4a',
  './assets/voice/calm-04.m4a',
  './assets/voice/calm-05.m4a',
  './assets/voice/calm-06.m4a',
  './assets/voice/calm-07.m4a',
  './assets/voice/calm-08.m4a',
  './assets/voice/calm-09.m4a',
  './assets/voice/calm-10.m4a',
  './assets/voice/cross-01.m4a',
  './assets/voice/cross-02.m4a',
  './assets/voice/cross-03.m4a',
  './assets/voice/cross-04.m4a',
  './assets/voice/cross-05.m4a',
  './assets/voice/cross-06.m4a',
  './assets/voice/cross-07.m4a',
  './assets/voice/dazed-01.m4a',
  './assets/voice/dazed-02.m4a',
  './assets/voice/dazed-03.m4a',
  './assets/voice/dazed-04.m4a',
  './assets/voice/dazed-05.m4a',
  './assets/voice/dazed-06.m4a',
  './assets/voice/furious-01.m4a',
  './assets/voice/furious-02.m4a',
  './assets/voice/furious-03.m4a',
  './assets/voice/nervous-01.m4a',
  './assets/voice/nervous-02.m4a',
  './assets/voice/nervous-03.m4a',
  './assets/voice/nervous-04.m4a',
  './assets/voice/nervous-05.m4a',
  './assets/voice/nervous-06.m4a',
  './assets/voice/nervous-07.m4a',
  './assets/voice/nervous-08.m4a',
  './assets/voice/nervous-09.m4a',
  './assets/voice/nervous-10.m4a',
  './assets/voice/nervous-11.m4a',
  './assets/voice/ouch-01.m4a',
  './assets/voice/ouch-02.m4a',
  './assets/voice/ouch-03.m4a',
  './assets/voice/ouch-04.m4a',
  './assets/voice/ouch-05.m4a',
  './assets/voice/ouch-06.m4a',
  './assets/voice/ouch-07.m4a',
  './assets/voice/ouch-08.m4a',
  './assets/voice/ouch-09.m4a',
  './assets/voice/ouch-10.m4a',
  './assets/voice/ouch-11.m4a',
  './assets/voice/ouch-12.m4a',
  './assets/voice/ouch-13.m4a',
  './assets/voice/ouch-14.m4a',
  './assets/voice/ouch-15.m4a',
  './assets/voice/panicked-01.m4a',
  './assets/voice/panicked-02.m4a',
  './assets/voice/panicked-03.m4a',
  './assets/voice/panicked-04.m4a',
  './assets/voice/panicked-05.m4a',
  './assets/voice/panicked-06.m4a',
  './assets/voice/panicked-07.m4a',
  './assets/voice/panicked-08.m4a',
  './assets/voice/panicked-09.m4a',
  './assets/voice/panicked-10.m4a',
  './assets/voice/panicked-11.m4a',
  './assets/voice/panicked-12.m4a',
  './assets/voice/panicked-13.m4a',
  './assets/voice/presenting-01.m4a',
  './assets/voice/presenting-02.m4a',
  './assets/voice/presenting-03.m4a',
  './assets/voice/screaming-01.m4a',
  './assets/voice/screaming-02.m4a',
  './assets/voice/screaming-03.m4a',
  './assets/voice/wailing-01.m4a',
  './assets/voice/wailing-02.m4a',
  './assets/voice/wailing-03.m4a',
  './assets/voice/wailing-04.m4a',
  './books.js?v=79',
  './stats.js?v=79',
  './repair.js?v=79',
  './arrange.js?v=79',
  './margins.js?v=79',
  './marks.js?v=79',
  './backup.js?v=79',
  './unrar.js',
  './unrar.wasm',
  './assets/wood.jpg',
  './assets/wood_bump.jpg',
  './assets/scene-fire.jpg?v=79',
  './assets/scene-rain.jpg?v=79',
  './assets/scene-park.jpg?v=79'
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
