const PREFIX = 'viva:' + self.registration.scope + ':';
const CACHE = PREFIX + '3';
const ASSETS = [
  './', './index.html', './plano.html', './hoje.css', './styles.css',
  './viva.js', './hoje.js', './app.js', './engine.js', './recipes.js',
  './manifest.json', './icon.svg', './viva.css', './jakarta.woff2',
  './trilha.webp', './prato.webp'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll(ASSETS.map(path => new Request(path, {cache: 'reload'}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.match(req, {cacheName: CACHE, ignoreSearch: true})
    .then(response => response || fetch(req)));
});
