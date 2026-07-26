const CACHE = 'orbit-v2';

// Only the app shell. The hashed build assets are cached on demand below —
// listing /src/*.jsx here was a dev-server-only path set that 404s in a
// production build.
const ASSETS = ['/', '/index.html'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;

  // API responses must never be served from cache: a cache-first policy here
  // froze live data (ISS position, bookings) at whatever was first fetched.
  if (url.pathname.startsWith('/api/')) return;

  // Navigations go network-first so a new deploy is picked up immediately,
  // falling back to the cached shell when offline.
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).catch(() =>
        caches.match(e.request).then(cached => cached || caches.match('/index.html'))
      )
    );
    return;
  }

  // Static assets are content-hashed by Vite, so cache-first is safe.
  e.respondWith(
    caches.match(e.request).then(cached =>
      cached ||
      fetch(e.request).then(res => {
        if (res.ok) {
          const clone = res.clone();
          caches.open(CACHE).then(cache => cache.put(e.request, clone));
        }
        return res;
      })
    )
  );
});
