const CACHE_NAME = 'parts-hub-pwa-tempo-lunas-20261229';
const CORE_ASSETS = ['./manifest.webmanifest','./icon-192.png','./icon-512.png','./offline.html'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('parts-hub-pwa-') && k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Firebase/CDN/API tetap lewat jaringan.
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).catch(() => caches.match('./offline.html')));
    return;
  }
  if (['image','font','style','script'].includes(req.destination)) {
    event.respondWith(caches.match(req).then(hit => hit || fetch(req)));
  }
});
