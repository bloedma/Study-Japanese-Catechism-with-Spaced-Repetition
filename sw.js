// Shokyouri service worker — offline cache, network-first for the page itself
const CACHE = 'catechism-v2';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png',
  'icon-maskable-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Page: network-first so updates on GitHub show up; cache is the offline fallback.
  if (e.request.mode === 'navigate' || e.request.url.endsWith('manifest.webmanifest')) {
    e.respondWith(fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request.mode === 'navigate' ? 'index.html' : 'manifest.webmanifest', copy));
      return r;
    }).catch(() => caches.match(e.request.mode === 'navigate' ? 'index.html' : 'manifest.webmanifest')));
    return;
  }
  // Everything else: cache-first.
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
