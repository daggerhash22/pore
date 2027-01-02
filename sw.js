// Работа без интернета. Список файлов сборки и версию подставляет vite.config.js.
// Страница берётся из сети, чтобы обновления приходили сразу, а из кэша — только
// когда сеть молчит. Файлы сборки с отпечатком в имени не меняются: они из кэша.
const FILES = ["assets/liquid-BgUGEfqr.js","assets/main-DF_lQN6Q.js","assets/OrbitControls-CP86yoxo.js","assets/main-DO4MQz_c.js","assets/modulepreload-polyfill-BnyTyFZV.js","assets/physics.worker-BmxDmi6E.js","assets/surface.worker-CJJHz-n4.js","assets/worker-DGahlE41.js","assets/wound.worker-BUmovkFd.js","3d/index.html","index.html","apple-touch-icon.png","icon-192.png","icon-512.png","icon-maskable.png","manifest.webmanifest"], CACHE = 'pore-68f717e746';

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE)
  // Без отпечатка в имени — мимо кэша браузера, иначе можно запомнить старое.
  .then(cache => cache.addAll(FILES.map(file => file.startsWith('assets/') ? file : new Request(file, { cache: 'reload' }))))
  .then(() => self.skipWaiting())));

// Адрес сайта общий с другими играми, поэтому убираются только свои старые кэши.
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith('pore-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  const root = new URL('./', location).pathname, stored = key => caches.match(key, { cacheName: CACHE });
  if (request.mode === 'navigate') {
    if (url.pathname !== root && url.pathname !== root + 'index.html') return;
    const net = fetch(request.url, { cache: 'no-cache' }), late = new Promise((_, fail) => setTimeout(fail, 3000));
    e.respondWith(Promise.race([net, late])
      .then(page => { if (!page.ok) throw page; return page; })
      .catch(() => stored('index.html').then(page => page || net)));
  } else e.respondWith(stored(request).then(hit => hit || fetch(request)));
});
