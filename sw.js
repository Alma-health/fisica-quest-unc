// Service worker de Física Quest UNC: la app funciona sin conexión.
// Al cambiar cualquier archivo de la app, subí VERSION para que los usuarios reciban la actualización.
const VERSION = 'fq-v15';
const SHELL = [
  './', './index.html', './manifest.webmanifest', './css/app.css',
  './js/helpers.js', './js/sprites.js', './assets/sprites/mago.webp',
  './assets/sprites/troll.webp',
  './assets/sprites/gargola.webp',
  './assets/sprites/diablillo.webp',
  './assets/sprites/demonio.webp',
  './assets/sprites/troll-jefe.webp',
  './assets/sprites/gargola-jefe.webp',
  './assets/sprites/diablillo-jefe.webp',
  './assets/sprites/demonio-jefe.webp', './js/engine.js', './js/pwa.js',
  './js/materias/01-nivelacion.js', './js/materias/02-algebra-1.js', './js/materias/03-analisis-1.js',
  './js/materias/04-intro-fisica.js', './js/materias/05-algebra-2.js', './js/materias/06-analisis-2.js',
  './js/materias/07-fisica-general-1.js',
  './js/metodos/01-nivelacion.js', './js/metodos/02-algebra-1.js', './js/metodos/03-analisis-1.js',
  './js/metodos/04-intro-fisica.js', './js/metodos/05-algebra-2.js', './js/metodos/06-analisis-2.js',
  './js/metodos/07-fisica-general-1.js',
  './js/lecciones/01-nivelacion.js', './js/lecciones/02-algebra-1.js', './js/lecciones/03-analisis-1.js',
  './js/lecciones/04-intro-fisica.js', './js/lecciones/05-algebra-2.js', './js/lecciones/06-analisis-2.js',
  './js/lecciones/07-fisica-general-1.js', './js/videos.js', './js/borrador.js', './js/despiece.js',
  './explicacion-visual/estilo.css', './explicacion-visual/piezas.js', './explicacion-visual/motor.js', './explicacion-visual/contenido/sistema-2x2.js', './explicacion-visual/contenido/distancia.js', './explicacion-visual/contenido/cuadratica.js',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png',
];
const FONTS = 'fq-fonts';
const LIBS = 'fq-libs'; // Three.js y KaTeX de cdnjs (explicación visual)

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== FONTS && k !== LIBS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// La página pide activar la versión nueva cuando el jugador toca "Actualizar".
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting() });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: se guardan la primera vez que se cargan y se sirven del caché después.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r }).catch(() => hit);
      return hit || net;
    }));
    return;
  }

  // cdnjs: la dirección lleva la versión y nunca cambia. Se guarda la primera vez que se abre una explicación visual.
  if (url.hostname === 'cdnjs.cloudflare.com') {
    e.respondWith(caches.open(LIBS).then(async c => await c.match(req) || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r })));
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Navegación: siempre el index del caché (sirve offline y con cualquier ?query).
  if (req.mode === 'navigate') {
    e.respondWith(caches.match('./index.html').then(hit => hit || fetch(req)));
    return;
  }

  // Archivos de la app: primero el caché; si falta, la red (y se guarda).
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => {
    if (r.ok) caches.open(VERSION).then(c => c.put(req, r.clone()));
    return r;
  })));
});
