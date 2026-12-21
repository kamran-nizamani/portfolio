/* global self, caches */
// The build supplies the current release's files and cache version.
const prefix = 'kamran-portfolio-';
const cacheName = prefix + '__VERSION__';
const files = ['__FILES__'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(files.map(path => new Request(path, { cache: 'reload' }))),
  ));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(key => key.startsWith(prefix) && key !== cacheName);
    await Promise.all(old.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  // Always ask for the latest HTML. Only use the shell when the network fails.
  if (request.mode === 'navigate' && !/\.[^/]+$/.test(url.pathname)) {
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(cacheName);
      return (await cache.match('/index.html')) || Response.error();
    }));
  } else if (files.includes(url.pathname) && !url.search && request.mode !== 'navigate') {
    // Use the same pathname key as addAll. A module request can have
    // a different Origin header on servers that send Vary: Origin.
    event.respondWith(caches.open(cacheName).then(async cache =>
      (await cache.match(url.pathname)) || fetch(request),
    ));
  }
});
