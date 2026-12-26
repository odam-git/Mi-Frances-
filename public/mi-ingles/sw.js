// Guarda la app completa en el teléfono para que abra sin internet.
// Al cambiar cualquier archivo, sube el número de la versión.
const CACHE = 'mi-ingles-2';
const FILES = ['./index.html', './app.css', './content.js', './engine.js', './app.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
// Solo borra versiones viejas de esta app: en la misma dirección viven otras.
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('mi-ingles-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const home = new URL('./', self.registration ? self.registration.scope : location.href).pathname;
  const wanted = new URL(e.request.url).pathname === home ? './index.html' : e.request;
  e.respondWith(caches.open(CACHE).then((c) => c.match(wanted, { ignoreSearch: true })).then((hit) => hit || fetch(e.request)));
});
