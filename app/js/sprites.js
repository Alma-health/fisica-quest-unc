// Personajes del juego (WebP en assets/sprites/, recortados con tools/recortar.js).
// Cada región tiene 3 peleas: ENEMIGOS[0] y [1] son los comunes y ENEMIGOS[2] el jefe.
// Para sumar un monstruo, agregalo a la lista de su pelea: las regiones se los reparten en orden.
// mira: hacia dónde mira en la lámina; en la batalla el enemigo siempre queda de frente al héroe.
(function () {
  const DIR = 'assets/sprites/';
  const ENEMIGOS = [
    [{ f: 'bestia', n: 'Demonio de las sombras', mira: 'der' }],
    [{ f: 'verdugo', n: 'Verdugo infernal', mira: 'izq' }],
    [{ f: 'soberano', n: 'Soberano ancestral', mira: 'izq' }]
  ];
  globalThis.enemigo = (region, pelea) => { const l = ENEMIGOS[pelea]; return l[region % l.length] };
  globalThis.spr = e => `<img class="spr${e.mira === 'der' ? ' gira' : ''}" src="${DIR}${e.f}.webp" alt="" draggable="false">`;
  // El héroe tiene tres formas: evoluciona con las regiones superadas de cada materia (engine.js, forma())
  globalThis.FORMAS = ['Forma base', 'Despertado', 'Ascendido'];
  globalThis.heroe = k => `<img class="spr f${k}" src="${DIR}heroe${k + 1}.webp" alt="" draggable="false">`;
  globalThis.retrato = k => `<img class="retrato" src="${DIR}retrato${k + 1}.webp" alt="" draggable="false">`;
  // círculo mágico dorado, como los de los monstruos
  const marcas = Array.from({ length: 48 }, (_, i) => `<path d="M100 ${i % 4 ? 13 : 10}V${i % 4 ? 17 : 21}" transform="rotate(${i * 7.5} 100 100)"/>`).join('');
  globalThis.SELLO = `<svg class="sello" viewBox="0 0 200 200" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="100" cy="100" r="95" stroke-width="1.5"/><circle cx="100" cy="100" r="76" stroke-width="1"/>${marcas}<path d="M100 24 166 138H34ZM100 176 34 62H166Z" stroke-width=".6"/><circle cx="100" cy="100" r="38" stroke-width=".8"/></svg>`;
})();
