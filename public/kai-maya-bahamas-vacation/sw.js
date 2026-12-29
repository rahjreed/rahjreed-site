const PREFIX = 'r2g2-kai-maya-vacation-';
const CACHE = PREFIX + '__VACATION_REVISION__';
const ROOT = new URL('./', self.registration.scope);
const FILES = ['index.html', 'manifest.webmanifest', 'pwa.js', 'pwa.css', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const urls = new Map(FILES.map(file => {
  const url = new URL(file, ROOT);
  return [url.pathname, url.href];
}));
urls.set(ROOT.pathname, new URL('index.html', ROOT).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(
    FILES.map(file => new Request(new URL(file, ROOT), { cache: 'reload' }))
  )));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== ROOT.origin || !urls.has(url.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const canonical = urls.get(url.pathname);
    // Installation metadata must not be trapped in an old app cache.
    if (url.pathname === new URL('manifest.webmanifest', ROOT).pathname) {
      try {
        const fresh = await fetch(event.request, { cache: 'no-store' });
        if (fresh.ok) {
          await cache.put(canonical, fresh.clone()).catch(() => {});
          return fresh;
        }
        const fallback = await cache.match(canonical);
        return fallback || fresh;
      } catch (error) {
        const fallback = await cache.match(canonical);
        if (fallback) return fallback;
        throw error;
      }
    }
    const hit = await cache.match(canonical);
    if (hit) return hit;
    return fetch(event.request);
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'ACTIVATE_VACATION_UPDATE') event.waitUntil(self.skipWaiting());
});
