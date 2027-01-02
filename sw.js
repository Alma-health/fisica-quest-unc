// Service worker de Física Quest UNC: la app funciona sin conexión.
// Al cambiar cualquier archivo de la app, subí VERSION para que los usuarios reciban la actualización.
const VERSION = 'fq-v26';
const SHELL = [
  './', './index.html', './manifest.webmanifest', './css/app.css',
  './js/helpers.js', './js/sprites.js', './assets/sprites/heroe1.webp', './assets/sprites/heroe2.webp', './assets/sprites/heroe3.webp', './assets/modelos/heroe1.bin', './assets/modelos/heroe1.webp', './assets/modelos/heroe3.bin', './assets/modelos/heroe3.webp', './assets/modelos/bestia.bin', './assets/modelos/bestia.webp', './assets/modelos/verdugo.bin', './assets/modelos/verdugo.webp', './assets/modelos/soberano.bin', './assets/modelos/soberano.webp',
  './assets/sprites/retrato1.webp', './assets/sprites/retrato2.webp', './assets/sprites/retrato3.webp',
  './assets/sprites/bestia.webp', './assets/sprites/verdugo.webp', './assets/sprites/soberano.webp',
  './assets/video/victoria.mp4', './assets/audio/evolucion1.m4a', './assets/audio/evolucion2.m4a',
  './js/evolucion.js', './js/golpes.js', './js/engine.js', './js/reliquia.js', './js/lib/three.min.js', './js/mundo/aspecto.js', './js/mundo/motor.js', './js/mundo/islas/01-nivelacion.js', './js/pwa.js',
  './js/materias/01-nivelacion.js', './js/materias/02-algebra-1.js', './js/materias/03-analisis-1.js',
  './js/materias/04-intro-fisica.js', './js/materias/05-algebra-2.js', './js/materias/06-analisis-2.js',
  './js/materias/07-fisica-general-1.js',
  './js/metodos/01-nivelacion.js', './js/metodos/02-algebra-1.js', './js/metodos/03-analisis-1.js',
  './js/metodos/04-intro-fisica.js', './js/metodos/05-algebra-2.js', './js/metodos/06-analisis-2.js',
  './js/metodos/07-fisica-general-1.js',
  './js/lecciones/01-nivelacion.js', './js/lecciones/02-algebra-1.js', './js/lecciones/03-analisis-1.js',
  './js/lecciones/04-intro-fisica.js', './js/lecciones/05-algebra-2.js', './js/lecciones/06-analisis-2.js',
  './js/lecciones/07-fisica-general-1.js', './js/videos.js', './js/borrador.js', './js/resolucion.js',
  './js/resoluciones/02-algebra-1.js', './js/resoluciones/03-analisis-1.js', './js/resoluciones/04-intro-fisica.js',
  './js/resoluciones/05-algebra-2.js', './js/resoluciones/06-analisis-2.js', './js/resoluciones/07-fisica-general-1.js',
  './explicacion-visual/estilo.css', './explicacion-visual/piezas.js', './explicacion-visual/motor.js', './explicacion-visual/contenido/sistema-2x2.js', './explicacion-visual/contenido/distancia.js', './explicacion-visual/contenido/cuadratica.js',
  './explicacion-visual/contenido/tiro-horizontal.js', './explicacion-visual/contenido/tiro-oblicuo.js', './explicacion-visual/contenido/plano-inclinado.js',
  './assets/reliquia/r1.webp', './assets/reliquia/r2.webp', './assets/reliquia/r3.webp', './assets/reliquia/r4.webp',
  './assets/reliquia/r5.webp', './assets/reliquia/r6.webp', './assets/reliquia/r7.webp', './assets/reliquia/r8.webp',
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
  const rango = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') || '');
  if (rango) { e.respondWith(caches.match(url.pathname, { ignoreSearch: true }).then(hit => hit ? parte(hit, +rango[1], rango[2]) : fetch(req))); return }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => {
    if (r.ok) caches.open(VERSION).then(c => c.put(req, r.clone()));
    return r;
  })));
});

// El navegador pide los videos por partes; Safari no los reproduce si no se le contesta con un 206.
async function parte(hit, desde, hasta) {
  const b = await hit.blob(), fin = hasta ? Math.min(+hasta, b.size - 1) : b.size - 1;
  if (desde > fin) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${b.size}` } });
  return new Response(b.slice(desde, fin + 1), { status: 206, headers: { 'Content-Type': hit.headers.get('Content-Type') || 'video/mp4', 'Content-Range': `bytes ${desde}-${fin}/${b.size}`, 'Content-Length': fin + 1 - desde, 'Accept-Ranges': 'bytes' } });
}
