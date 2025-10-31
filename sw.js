
const CACHE_NAME = 'v1_cache_pwa';

const urlsToCache = [
  '/',
  '/index.html',
  '/src/main.tsx',
  '/manifest.json',
  '/Custom/logo-16x16.png',
  '/Custom/logo-32x32.png',
  '/Custom/logo-64x64.png',
  '/Custom/logo-128x128.png',
  '/Custom/logo-192x192.png',
  '/Custom/logo-256x256.png',
  '/Custom/logo-384x384.png',
  '/Custom/logo-512x512.png',
  '/Custom/logo-1024x1024.png',
  '/browserconfig.xml',
  '/profile.jpeg',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Archivos cacheados');
        return cache.addAll(urlsToCache);
      })
      .catch(err => console.log('Falló el registro de caché', err))
  );
});

self.addEventListener('activate', e => {
  const cacheWhitelist = [CACHE_NAME];

  e.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            // Borra los demás cachés que no sean el actual
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});


self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request)
      .then(res => {
        if (res) {
          return res;
        }
        return fetch(e.request);
      })
  );
});