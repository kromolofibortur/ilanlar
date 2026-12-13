const CACHE_NAME = 'kamu-radari-v2';
const CORE_ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.svg', './data/ilanlar.json'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (url.pathname.includes('/.netlify/functions/')) {
    event.respondWith(fetch(event.request).catch(() => caches.match('./data/ilanlar.json')));
    return;
  }
  event.respondWith(
    fetch(event.request)
      .then(res => {
        if (event.request.method === 'GET' && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request).then(m => m || caches.match('./index.html')))
  );
});
