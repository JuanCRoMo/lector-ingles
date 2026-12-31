/*
  SERVICE WORKER del Lector
  -------------------------
  Permite instalar la app en el teléfono y abrirla sin internet.
  - Archivos de la app (index.html, lecciones.js, íconos): primero se pide la
    versión nueva a internet; si no hay conexión, se usa la copia guardada.
    Así las actualizaciones llegan solas y la app abre aunque no haya datos.
  - Diccionario, pdf.js y fuentes: se usan desde la copia guardada si existe.
  - Las consultas a la IA (Gemini, etc.) nunca se guardan ni se tocan.
  Si cambias la lista de archivos, sube el número de VERSION.
*/
const VERSION = 'lector-v6';
const APP = ['./', './index.html', './lecciones.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-192.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(APP)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const cacheFirst = async req => {
  const hit = await caches.match(req); if (hit) return hit;
  const res = await fetch(req); if (res.ok) (await caches.open(VERSION)).put(req, res.clone()); return res;
};
const networkFirst = async req => {
  try { const res = await fetch(req); if (res.ok) (await caches.open(VERSION)).put(req, res.clone()); return res; }
  catch (e) { return (await caches.match(req)) || (await caches.match('./index.html')) || Response.error(); }
};
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (url.pathname.endsWith('/dict/en-es.json')) e.respondWith(cacheFirst(req));
    else e.respondWith(networkFirst(req));
    return;
  }
  if (/^(cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(url.hostname)) e.respondWith(cacheFirst(req));
  // Todo lo demás (APIs de IA, WordReference...) va directo a internet.
});
