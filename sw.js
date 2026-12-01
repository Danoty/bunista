const CACHE = 'bunista-publication-13';
const FILES = ["./assets/bunista-share.jpg","./site-discovery.js?v=5.3","./assets/bunista-crest-v48.ico","./assets/bunista-crest-v48.png","./loan-data.js?v=5.3","./assets/brochure-cover.jpg","./notices.html","./downloads.html","./downloads.js?v=5.3","./management.html","./index.html","./membership.html","./site.webmanifest","./404.html","./styles.css?v=5.3","./knowledge.js?v=5.3","./studio.css?v=5.3","./edition.css?v=5.3","./app.html","./script.js?v=5.3","./tools.html","./studio.js?v=5.3","./assistant.html","./about.html","./contact.html","./products.html","./assets/icon-512.png","./assets/logo.png","./assets/app-qr.png","./assets/icon-192.png","./assets/bunista-united-we-grow-premium.jpg"];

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
    const options = /\.(?:css|js)$/.test(url.pathname) || url.pathname.endsWith('/downloads.html') ? { ignoreSearch: true } : undefined;
    const cached = await cache.match(request, options);
    if (cached) return cached;
    return request.mode === 'navigate' ? await cache.match('./index.html') || Response.error() : Response.error();
  }));
});



