const CACHE = 'bunista-publication-7';
const FILES = ["./assets/favicon-v47.ico","./assets/favicon-v47.png","./loan-data.js?v=4.7","./assets/brochure-cover.jpg","./notices.html","./downloads.html","./downloads.js","./management.html","./index.html","./membership.html","./site.webmanifest","./404.html","./styles.css?v=4.7","./knowledge.js?v=4.7","./studio.css?v=4.7","./edition.css?v=4.7","./app.html","./script.js?v=4.7","./tools.html","./studio.js?v=4.7","./assistant.html","./about.html","./contact.html","./products.html","./assets/icon-512.png","./assets/logo.png","./assets/app-qr.png","./assets/icon-192.png","./assets/bunista-united-we-grow-premium.jpg"];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('bunista-') && key !== CACHE).map(key => caches.delete(key))
  )));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  event.respondWith(fetch(request).catch(async () => {
    const cache = await caches.open(CACHE);
    const options = /\.(?:css|js)$/.test(url.pathname) ? { ignoreSearch: true } : undefined;
    const cached = await cache.match(request, options);
    if (cached) return cached;
    return request.mode === 'navigate' ? await cache.match('./index.html') || Response.error() : Response.error();
  }));
});

