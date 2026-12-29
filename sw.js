/* Service worker: guarda la aplicación para usarla sin conexión (los PDF del DEMRE se abren desde su sitio). */
var CACHE = 'entrenador-v12';
var ARCHIVOS = [
  './', './index.html', './manifest.webmanifest', './css/styles.css',
  './js/data/pruebas.js', './js/data/temario.js', './js/data/preguntas-numeros-algebra.js', './js/data/preguntas-geometria-datos.js',
  './js/data/preguntas-pedagogia.js', './js/data/demre-oficiales.js', './js/data/ecep-anteriores.js', './js/data/ecep-parvularia.js', './js/data/ecep-disciplinas.js', './js/data/ecep-basica.js', './js/data/ecep-media.js', './js/data/ecep-especial.js', './js/data/paes-lectora.js', './js/data/paes-historia.js', './js/data/paes-ciencias.js', './js/propias.js', './js/banco-oficial.js', './js/store.js', './js/config-nube.js', './js/nube.js', './js/graficos.js',
  './js/juegos.js', './js/app.js', './js/ensayos.js', './js/archivos.js', './js/perfiles.js', './js/cuenta.js', './js/vendor/supabase.js', './icons/icon-192.png', './icons/icon-512.png'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ARCHIVOS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
/* Red primero (para recibir actualizaciones) y caché si no hay conexión. */
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    var copia = r.clone();
    caches.open(CACHE).then(function (c) { c.put(e.request, copia); });
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
