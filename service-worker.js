/* ============================================================
   service-worker.js — JUGAR SIN CONEXIÓN
   ------------------------------------------------------------
   Guarda una copia del juego en el teléfono. La primera vez
   se descarga; después abre al instante y sin internet.

   ⚠️ AL CREAR UN JUEGO NUEVO, cambia el nombre de la caché
   (tres-en-raya → el nombre de tu juego). Y CADA VEZ que subas
   una versión nueva, sube el número en src/js/version.js: si no, los
   teléfonos seguirán usando la copia vieja guardada. Es la
   lección aprendida con el dominó: la versión nueva tiene
   que llegar ENTERA, nunca mezclada con archivos viejos.
   ============================================================ */

// La versión vive en src/js/version.js (única fuente):
// de ahí salen el indicador de la esquina y este nombre
// de caché. Para publicar un arreglo, basta subir ese
// número; el navegador detecta el cambio del archivo
// importado y descarga la versión nueva entera.
importScripts('./src/js/version.js');
const CACHE_NAME = 'tres-en-raya-cache-b' + globalThis.CACHE_BUILD_JUEGO;
// Los temas abiertos (arte/sonido/música) viven en su propia
// caché, que NO se borra al subir versión: un tema ya
// descargado sigue disponible sin conexión. Los archivos de
// tema (src/js/temas/tema-*.js) NO van en la lista de abajo
// a propósito: se descargan solo al elegir el tema (carga
// perezosa) y se guardan aquí al pasar por la red.
const TEMAS_CACHE = 'tres-en-raya-temas-v1';

// Todos los archivos del juego. Si añades un archivo nuevo
// (un css, un js, una imagen), añádelo también a esta lista,
// o no estará disponible sin conexión.
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.svg',
  './icons/icon-512.svg',
  './icons/maskable-512.svg',
  './src/css/base.css',
  './src/css/juego.css',
  './src/js/config.js',
  './src/js/version.js',
  './src/idiomas/es.js',
  './src/idiomas/en.js',
  './src/idiomas/fr.js',
  './src/idiomas/ro.js',
  './src/idiomas/pt.js',
  './src/idiomas/it.js',
  './src/js/idiomas.js',
  './src/js/ajustes.js',
  './src/js/recursos.js', // efectos CC0 incrustados en base64
  './src/js/sonidos.js',
  './src/js/temas.js',
  './src/js/pantallas.js',
  './src/js/logica.js',
  './src/js/juego.js',
  './src/js/practica.js',
  './src/js/desarrollador.js',
  './src/js/app.js'
];

// Instalación: guardar todos los archivos de golpe. Si uno
// falla, la instalación entera falla y se reintenta en la
// próxima visita (mejor eso que quedarse con media versión).
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

// Activación: borrar las cachés viejas DE ESTE JUEGO solo.
// El origen (p. ej. github.io) se comparte con otros
// proyectos y no hay que borrar las suyas.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName.startsWith('tres-en-raya-cache-') && cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      ))
      .then(() => self.clients.claim())
  );
});

// Peticiones: primero la copia guardada (rápido y sin red).
// Sin actualizar en segundo plano, para no mezclar archivos
// de dos versiones. La única excepción son los archivos de
// tema (carga perezosa): al descargarlos por primera vez se
// guardan en la caché de temas para jugar sin conexión.
self.addEventListener('fetch', (event) => {
  if (!event.request.url.startsWith('http')) return;

  event.respondWith(
    // ignoreSearch: los atajos (?action=...) casan con el
    // index.html guardado también sin conexión.
    caches.match(event.request, { ignoreSearch: true })
      .then((cachedResponse) => {
        if (cachedResponse) return cachedResponse;

        if (event.request.mode === 'navigate') {
          return caches.match('./index.html', { ignoreSearch: true })
            .then((shell) => shell || fetch(event.request));
        }

        return fetch(event.request).then((respuesta) => {
          const esTema = event.request.url.includes('/src/js/temas/tema-');
          if (esTema && respuesta.ok) {
            const copia = respuesta.clone();
            caches.open(TEMAS_CACHE)
              .then((cache) => cache.put(event.request, copia));
          }
          return respuesta;
        }).catch(() =>
          new Response('Sin conexión', { status: 503, statusText: 'Service Unavailable' })
        );
      })
  );
});
