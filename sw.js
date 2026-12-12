// Service Worker para Escrutinio Mesa Electoral (100% Offline + GitHub Pages HTTPS)
const CACHE_NAME = 'escrutinio-huesca-v7';

const CORE_ASSETS = [
  './',
  './index.html',
  './oficial.html',
  './manifest.json',
  './manifest-oficial.json'
];

const OCR_ASSETS = [
  './tesseract.min.js',
  './worker.min.js',
  './tesseract-core.wasm.js',
  './tesseract-core-simd.wasm.js',
  './spa.traineddata.gz'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_ASSETS);
    // Precargar archivos pesados de OCR de forma resiliente para que nunca bloquee la instalación
    await Promise.allSettled(
      OCR_ASSETS.map(url =>
        fetch(url).then(resp => {
          if (resp && resp.ok) {
            return cache.put(url, resp);
          }
        }).catch(() => {})
      )
    );
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  // Solo cachear recursos del mismo origen (evita interferir con BOE o CDNs externos)
  if (url.origin !== self.location.origin) return;

  const isHeavyAsset = /\.(wasm\.js|traineddata\.gz)$|tesseract\.min\.js|worker\.min\.js/i.test(url.pathname);

  if (isHeavyAsset) {
    // Cache-First para motor OCR y diccionario (18 MB) -> carga instantánea offline
    event.respondWith(
      caches.match(event.request).then(cached => {
        if (cached) return cached;
        return fetch(event.request).then(resp => {
          if (resp && resp.ok) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then(c => c.put(event.request, copy));
          }
          return resp;
        });
      })
    );
    return;
  }

  // Network-First para HTML y manifiestos -> recibe actualizaciones de GitHub Pages al instante y funciona offline
  event.respondWith(
    fetch(event.request).then(resp => {
      if (resp && resp.ok) {
        const copy = resp.clone();
        caches.open(CACHE_NAME).then(c => c.put(event.request, copy));
      }
      return resp;
    }).catch(() => caches.match(event.request))
  );
});
