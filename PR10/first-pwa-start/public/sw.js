var CACHE_NAME = 'first-app';

// Встановлення: кешуємо файли застосунку
self.addEventListener('install', function (event) {
  console.log('[Service Worker] Встановлення...');
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll([
        '/',
        '/index.html',
        '/navigator.html',
        '/src/css/app.css',
        '/src/js/app.js',
        '/src/js/navigator.js',
        '/favicon.ico'
      ]);
    })
  );
  self.skipWaiting();
});

// Активація: беремо під контроль відкриті сторінки
self.addEventListener('activate', function (event) {
  console.log('[Service Worker] Активація...');
  event.waitUntil(self.clients.claim());
});

// Перехоплення запитів: спочатку кеш, якщо немає — мережа
self.addEventListener('fetch', function (event) {
  event.respondWith(
    caches.match(event.request).then(function (res) {
      return res || fetch(event.request);
    })
  );
});
