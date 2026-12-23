/* Guarda la web para abrirla sin internet. Con internet siempre usa lo ultimo. */
const C = 'eventos-19', BASE = ['./', 'style.css', 'app.js', 'qrcode.js', 'fonts/instrument.woff2', 'icon-192.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('eventos-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.apk')) return;
  /* solo la portada de la web: /puerta, /panel y /fiesta/... van directas a internet */
  if (r.mode === 'navigate' && u.pathname !== new URL('./', self.registration.scope).pathname && u.pathname !== new URL('./index.html', self.registration.scope).pathname) return;
  const key = r.mode === 'navigate' ? new URL('./', self.registration.scope).href : u.origin + u.pathname;
  e.respondWith((async () => {
    const c = await caches.open(C), old = await c.match(key), net = (r.mode === 'navigate' ? fetch(r.url, { cache: 'no-cache' }) : fetch(r)).then(x => { if (x.ok) e.waitUntil(c.put(key, x.clone())); return x; });
    if (!old) return net;
    net.catch(() => {});
    return Promise.race([net, new Promise((_, no) => setTimeout(no, 4000))]).catch(() => old);
  })());
});
