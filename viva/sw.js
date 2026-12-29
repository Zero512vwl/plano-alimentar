const SCOPE = self.registration.scope;
const PREFIX = 'viva:' + SCOPE + ':';
const CACHE = PREFIX + '7';
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({type:'window'}).then(tabs =>
    tabs.find(tab=>tab.url.startsWith(SCOPE))?.focus() || self.clients.openWindow(SCOPE+'index.html')));
});
const ASSETS = [
  'conta.html', 'conta.css', 'conta.js', 'auth.js', 'cloud.js', 'sync.js',
  'index.html', 'plano.html', 'hoje.css', 'styles.css', 'viva.css',
  'viva.js', 'hoje.js', 'app.js', 'engine.js', 'recipes.js',
  'manifest.json', 'icon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable.png',
  'jakarta.woff2', 'trilha.webp', 'prato.webp'
].map(file => SCOPE + file);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll(ASSETS.map(url => new Request(url, {cache: 'no-cache'}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = url.hash = '';
  const key = url.href === SCOPE ? SCOPE + 'index.html' : url.href;
  if (!ASSETS.includes(key)) return;

  event.respondWith(caches.match(key, {cacheName: CACHE}).catch(() => null).then(async cached => {
    if (cached) return cached;
    // Uma entrada removida pelo navegador precisa voltar a funcionar offline.
    const response = await fetch(key, {cache: 'no-cache'});
    if (response.status === 200 && !response.redirected) {
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE).then(cache => cache.put(key, copy)).catch(() => {}));
    }
    return response;
  }));
});
