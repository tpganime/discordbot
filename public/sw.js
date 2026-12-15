// ==========================================
// 🚀 FUSIONHUB MOBILE FULL-WEBSITE PWA CACHE WORKER
// ==========================================

const CACHE_NAME = 'fusionhub-v8';

// Core routes and assets to cache immediately (only same-origin valid routes)
const PRECACHE_URLS = [
  '/',
  '/commands',
  '/status',
  '/updates',
  '/index.html',
  '/logo-64.webp'
];

// Install: Pre-cache full application shell and critical routes
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_URLS).catch((err) => {
        console.warn('[ServiceWorker] Pre-cache partial fail, continuing...', err);
      });
    }).then(() => self.skipWaiting())
  );
});

// Activate: Clean up ALL old cache versions immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) {
            return caches.delete(name);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Strategy:
// 1. Live API routes (/api/): Network-First with Cache Fallback
// 2. HTML Navigations: Network-First so new deployments never reference stale hashed JS bundles
// 3. Static Hashed Assets (/assets/): Network-First / Cache validation (never cache HTML 404 rewrites as JS/CSS)
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests and non-HTTP schemes
  if (request.method !== 'GET' || !request.url.startsWith('http')) {
    return;
  }

  // Only handle same-origin requests except known static media
  const isSameOrigin = url.origin === self.location.origin;

  // Live API Endpoints: Network first, fallback to cached offline stats
  const isApiRequest = (isSameOrigin || url.origin === 'https://api.fusionhub.in' || url.origin === 'https://panel.fusionhub.in') && url.pathname.startsWith('/api/');
  if (isApiRequest) {
    event.respondWith(
      fetch(request, { cache: 'no-store' })
        .then((response) => {
          if (response.ok) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // HTML Navigations: ALWAYS Network-First to prevent stale index.html -> missing Vite chunk errors
  if (isSameOrigin && (request.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('.html'))) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok && !networkResponse.redirected) {
            const ct = networkResponse.headers.get('content-type') || '';
            if (ct.includes('text/html')) {
              const responseClone = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
            }
          }
          return networkResponse;
        })
        .catch(async () => {
          return (await caches.match(request)) || (await caches.match('/index.html')) || (await caches.match('/'));
        })
    );
    return;
  }

  // Content-hashed Vite assets (/assets/*): Cache-First only when MIME is non-HTML; fetch directly otherwise
  if (isSameOrigin && url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        if (cachedResponse) return cachedResponse;
        return fetch(request).then((networkResponse) => {
          const ct = networkResponse.headers.get('content-type') || '';
          if (networkResponse && networkResponse.ok && !ct.includes('text/html')) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
          }
          return networkResponse;
        });
      })
    );
    return;
  }

  // Other static assets: Stale-While-Revalidate
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
          }
          return networkResponse;
        })
        .catch((err) => {
          if (cachedResponse) return cachedResponse;
          throw err;
        });

      return cachedResponse || fetchPromise;
    })
  );
});
