const cacheName = 'cyberquest-shell-3';
const assets = [
  '/', '/style.css', '/app.mjs', '/study.mjs', '/labs.mjs', '/linux-academy.mjs',
  '/content/catalog.mjs', '/content/objectives.mjs', '/content/bank.mjs', '/content/cases.mjs',
  '/manifest.webmanifest', '/assets/icon-192.png', '/assets/icon-512.png', '/assets/apple-touch.png',
];
const assetPaths = new Set(assets.slice(1));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const entries = await Promise.all(assets.map(async path => {
      const request = new Request(new URL(path, self.location.origin), { cache: 'reload', credentials: 'same-origin' });
      const response = await fetch(request);
      if (!response.ok || response.redirected || new URL(response.url).origin !== self.location.origin) {
        throw new Error('Unable to cache ' + path);
      }
      const type = response.headers.get('content-type') || '';
      if (path.endsWith('.mjs') && !/javascript|ecmascript/i.test(type)) throw new Error('Unexpected module response');
      if (path === '/' && !(await response.clone().text()).includes('id="offline-status"')) throw new Error('Unexpected app shell');
      return [request, response];
    }));
    const cache = await caches.open(cacheName);
    await Promise.all(entries.map(([request, response]) => cache.put(request, response)));
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('cyberquest-shell-') && name !== cacheName).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type !== 'check-offline') return;
  event.waitUntil((async () => {
    let ready = false;
    try {
      const cache = await caches.open(cacheName);
      ready = (await Promise.all(assets.map(path => cache.match(path)))).every(Boolean);
    } finally {
      event.source?.postMessage({ type: 'offline-status', ready });
    }
  })());
});

async function navigate(request) {
  try {
    // Let the host enforce sign-in on every online launch.
    const response = await fetch(request, { cache: 'no-store' });
    if (!response.ok || response.redirected || response.type === 'opaqueredirect') return response;
    if (!(await response.clone().text()).includes('id="offline-status"')) return response;
    const cache = await caches.open(cacheName);
    return (await cache.match('/')) || response;
  } catch {
    const cache = await caches.open(cacheName);
    return (await cache.match('/')) || new Response('Open CyberQuest online to prepare offline access.', { status: 503 });
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.search) return;
  if (request.mode === 'navigate' && (url.pathname === '/' || url.pathname === '/index.html')) {
    event.respondWith(navigate(request));
  } else if (assetPaths.has(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      return (await cache.match(request)) || fetch(request);
    })());
  }
});
