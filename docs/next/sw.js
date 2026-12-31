/* M3R4K1 (new): offline copy of the app.
   All files of one version are kept together and served together, so a half-updated app
   (new page + old code) can't happen. A new version is fetched in full in the background
   and used from the next start. Music is never here; it's in the app's own storage. */
const VERSION = '3.3.0-next.1';
const CACHE = 'm3next-' + VERSION;
const FILES = [
  './', 'index.html', 'next.css', 'manifest.webmanifest',
  'p2p.js', 'js/main.js', 'js/ui.js', 'js/friends.js', 'js/sounds.js', 'js/native.js', 'js/extras.js', 'js/fx.js', 'js/storage.js', 'js/util.js', 'js/db.js', 'js/store.js', 'js/listen.js', 'js/player.js', 'js/receive.js',
  '../app.css', '../vendor/jsQR.js', '../vendor/trystero.js', '../vendor/qr.js',
  '../fonts/doto-latin-ext-full-normal.woff2', '../fonts/doto-latin-full-normal.woff2',
  '../fonts/space-mono-latin-400-normal.woff2', '../fonts/space-mono-latin-700-normal.woff2',
  '../fonts/space-mono-latin-ext-400-normal.woff2', '../fonts/space-mono-latin-ext-700-normal.woff2',
  '../icons/icon-192.png', '../icons/icon-512.png', '../icons/maskable-512.png',
];
self.addEventListener('install', (e) => {
  // all or nothing: if any file fails, this version isn't installed and the previous one stays
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('m3next-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // transfers from the computer never go through here
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req.mode === 'navigate' ? './' : req, { ignoreSearch: true });
    if (hit) return hit;
    return fetch(req);
  })());
});
