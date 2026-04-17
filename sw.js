const CACHE_NAME = 'germania-v1';

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      // Tentamos baixar apenas o index.html por enquanto
      return cache.add('/index.html').catch(err => console.log("Ainda sem arquivos para cache"));
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
