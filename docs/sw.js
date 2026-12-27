/* M3R4K1 phone — offline app shell. Music lives in IndexedDB, not here. */
const CACHE = 'm3r4k1-v2.5.4';
const ASSETS = [
  './',
  'app.css',
  'app.js',
  'fonts/doto-latin-ext-full-normal.woff2',
  'fonts/doto-latin-full-normal.woff2',
  'fonts/space-mono-latin-400-normal.woff2',
  'fonts/space-mono-latin-700-normal.woff2',
  'fonts/space-mono-latin-ext-400-normal.woff2',
  'fonts/space-mono-latin-ext-700-normal.woff2',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'index.html',
  'manifest.webmanifest',
  'p2p.js',
  'vendor/jsQR.js',
  'vendor/jsmediatags.min.js',
  'vendor/qr.js',
  'vendor/trystero.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Share → M3R4K1: keep the shared library file for the app, then open the app
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'POST' || url.origin !== self.location.origin || !url.pathname.endsWith('/share-target')) return;
  e.respondWith((async () => {
    try {
      const fd = await e.request.formData();
      const f = fd.get('file');
      if (f && f.size) {
        const c = await caches.open('m3-share');
        await c.put('shared-file', new Response(f, { headers: { 'X-Name': encodeURIComponent(f.name || 'library.m3r4k1') } }));
      }
    } catch { /* the app will say nothing arrived */ }
    return Response.redirect(new URL('./?shared=1', self.registration.scope).href, 303);
  })());
});
// Network first (so fixes arrive straight away), cached copy when offline.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return; // never touch transfers
  if (url.pathname.includes('/next/')) return; // the new app has its own offline copy; don't mix its pages into this one
  e.respondWith((async () => {
    try {
      const ac = new AbortController();
      const t = setTimeout(() => ac.abort(), 4000);
      const res = await fetch(req, { signal: ac.signal, cache: 'no-cache' });
      clearTimeout(t);
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req.mode === 'navigate' ? './' : req, copy)); }
      return res;
    } catch {
      const hit = await caches.match(req.mode === 'navigate' ? './' : req, { ignoreSearch: true });
      return hit || caches.match('./');
    }
  })());
});
