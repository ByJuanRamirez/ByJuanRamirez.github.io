// Service worker del SGP: recordatorios push y respaldo sin conexión.
// Solo actúa sobre /app, /login y los recursos del SGP; el portafolio pasa directo a la red.
const CACHE = 'sgp-v1';
const OFFLINE = '/sgp-offline.html';
const PRECACHE = [OFFLINE, '/sgp-192.png', '/sgp.webmanifest'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const isSgpPage = (url) => url.pathname === '/login' || url.pathname === '/app' || url.pathname.startsWith('/app/');

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // Páginas del SGP: siempre de la red (tienen datos de sesión); sin red, la página de respaldo
  if (req.mode === 'navigate' && isSgpPage(url)) {
    event.respondWith(fetch(req).catch(() => caches.match(OFFLINE)));
    return;
  }
  // Recursos con hash: primero la caché
  if (url.pathname.startsWith('/sgp-assets/')) {
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })),
    );
  }
});

self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = { body: event.data && event.data.text() }; }
  event.waitUntil(self.registration.showNotification(data.title || 'SGP', {
    body: data.body || '',
    icon: '/sgp-192.png',
    badge: '/sgp-192.png',
    tag: data.tag,
    data: { url: data.url || '/app' },
  }));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || '/app', location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if (new URL(c.url).pathname.startsWith('/app') && 'focus' in c) {
          c.navigate(target);
          return c.focus();
        }
      }
      return self.clients.openWindow(target);
    }),
  );
});
