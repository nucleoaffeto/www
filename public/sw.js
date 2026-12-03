/* ================================================
   NÚCLEO AFFETO — service worker (app instalável + modo offline)

   Estratégia (pensada para nunca mostrar conteúdo desatualizado):
   - Páginas, CSS e JS: sempre tenta a internet primeiro; a cópia guardada só é usada sem conexão.
   - Imagens: mostra a cópia guardada (se houver) e atualiza em segundo plano.
   - Sem internet e página nunca visitada: mostra a página "sem conexão" no idioma do endereço.
   - Só arquivos do próprio site; Google Tag Manager, fontes e mapa (outros domínios) não passam por aqui.

   Ao mudar a lista PRECACHE ou as páginas offline, aumente VERSION para os aparelhos atualizarem.
   ================================================ */

const VERSION = 'v1';
const PRECACHE = `affeto-precache-${VERSION}`;
const RUNTIME = `affeto-runtime-${VERSION}`;

// Páginas "sem conexão" (uma por idioma) e arquivos básicos para elas aparecerem com o visual do site
const OFFLINE_PAGES = { en: '/en/offline/', es: '/es/offline/', pt: '/offline/' };
const PRECACHE_URLS = [
  ...Object.values(OFFLINE_PAGES),
  '/css/style.css',
  '/js/script.js',
  '/img/logos/logo-nucleo-affeto-horizontal-300x101.png',
  '/favicon.ico',
  '/icon-192.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(PRECACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

// Remove caches de versões anteriores
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== PRECACHE && k !== RUNTIME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const offlinePageFor = (url) => {
  const lang = url.pathname.split('/')[1];
  return OFFLINE_PAGES[lang] || OFFLINE_PAGES.pt;
};

// Internet primeiro; guarda a resposta para usar quando estiver offline
async function networkFirst(request) {
  const cache = await caches.open(RUNTIME);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch (error) {
    // ignoreSearch: /css/style.css?v=abc usa a cópia de /css/style.css se a versão exata não estiver guardada
    const cached = (await caches.match(request)) || (await caches.match(request, { ignoreSearch: true }));
    if (cached) return cached;
    throw error;
  }
}

// Cópia guardada na hora; atualiza em segundo plano
async function staleWhileRevalidate(request) {
  const cache = await caches.open(RUNTIME);
  const cached = await cache.match(request);
  const network = fetch(request)
    .then((response) => {
      if (response.ok) cache.put(request, response.clone());
      return response;
    })
    .catch(() => cached);
  return cached || network;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Páginas
  if (request.mode === 'navigate') {
    event.respondWith(
      networkFirst(request).catch(async () => (await caches.match(offlinePageFor(url))) || Response.error()),
    );
    return;
  }

  // Imagens
  if (request.destination === 'image') {
    event.respondWith(staleWhileRevalidate(request));
    return;
  }

  // CSS, JS, manifesto e demais arquivos do site
  event.respondWith(networkFirst(request));
});
