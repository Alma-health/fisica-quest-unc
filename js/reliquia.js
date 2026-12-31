// Reliquia 3D del inicio: siete piezas, una por materia, que caen y se arman al bajar.
// Son 72 cuadros ya renderizados (tools/reliquia.js), en 8 láminas de 3 × 3. El scroll no mueve los cuadros: pide uno,
// y un cabezal va a buscarlo; cuanto más lejos está, más rápido corre.
(() => {
  const N = 72, POR = 9, L = 512, CADA = 9, LLEGA = 10; // la pieza k (desde la segunda) toca su lugar en el cuadro LLEGA + 9(k − 2)
  const c = document.getElementById('reliC'), caja = document.getElementById('reli'), txt = document.getElementById('reliT'), anio = document.getElementById('anio');
  if (!c || !FQ.subjects) return;
  const x = c.getContext('2d'), hojas = [], quieto = matchMedia('(prefers-reduced-motion: reduce)'), nombres = FQ.subjects.slice().sort((a, b) => a.cuat - b.cuat).map(s => s.short || s.name);
  let cabeza = 0, meta = 0, antes = 0, corre = 0, dib = -1, pieza = -1, pedido = false;
  c.width = c.height = L;

  function cargar() {
    if (pedido) return; pedido = true;
    // primero la lámina que se está mirando, después las demás de a una
    const orden = [...Array(N / POR).keys()].sort((a, b) => Math.abs(a - meta / POR) - Math.abs(b - meta / POR));
    (async () => { for (const k of orden) { const i = new Image(); i.src = `assets/reliquia/r${k + 1}.webp`; try { await i.decode(); hojas[k] = i; dib = -1; pedir() } catch (e) { /* sin esa lámina queda el cuadro anterior */ } } })();
  }
  function calcular() {
    const r = anio.getBoundingClientRect(), H = innerHeight, ancho = getComputedStyle(caja).order === '2'; // en pantalla ancha va al costado y acompaña toda la lista
    const desde = H * (ancho ? .55 : .62), hasta = ancho ? Math.min(-120, H - r.height) : -caja.offsetHeight * .22;
    meta = quieto.matches ? N - 1 : Math.min(1, Math.max(0, (desde - r.top) / (desde - hasta))) * (N - 1);
    if (r.top < H * 1.6) cargar();
  }
  function pedir() { if (!corre) { antes = performance.now(); corre = requestAnimationFrame(paso) } }
  function paso(t) {
    corre = 0; if (!c.offsetParent) return; const dt = Math.min(.05, Math.max(0, (t - antes) / 1000)); antes = t;
    const d = meta - cabeza, v = 60 * Math.max(1, (Math.abs(d) / 60) ** 1.4) * dt; cabeza = quieto.matches || Math.abs(d) <= v ? meta : cabeza + Math.sign(d) * v;
    const f = Math.round(cabeza), h = hojas[Math.floor(f / POR)];
    if (f !== dib && h) { dib = f; const i = f % POR; x.clearRect(0, 0, L, L); x.drawImage(h, i % 3 * L, Math.floor(i / 3) * L, L, L, 0, 0, L, L) }
    const k = f < LLEGA ? 0 : Math.min(6, 1 + Math.floor((f - LLEGA) / CADA)), fin = f >= N - 6;
    if ((fin ? 7 : k) !== pieza) { pieza = fin ? 7 : k; txt.innerHTML = fin ? '<b>La reliquia completa</b><span>Siete materias, siete piezas</span>' : `<b>${nombres[k]}</b><span>Pieza ${k + 1} de 7</span>`; caja.classList.toggle('lista', fin) }
    if (Math.abs(meta - cabeza) > .01) corre = requestAnimationFrame(paso);
  }
  const mover = () => { if (!anio.offsetParent) return; calcular(); pedir() };
  addEventListener('scroll', mover, { passive: true }); addEventListener('resize', mover); quieto.addEventListener?.('change', mover);
  new IntersectionObserver(mover).observe(caja); // también al volver al inicio desde un mapa
  mover();
  FQ.reliquia = { estado: () => ({ cabeza, meta, pieza, hojas: hojas.filter(Boolean).length }) };

  // las tarjetas de materias se inclinan hacia el puntero (solo con mouse)
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    let ult = null; const soltar = () => { if (ult) { ult.style.removeProperty('--rx'); ult.style.removeProperty('--ry'); ult = null } };
    document.addEventListener('pointermove', e => {
      const w = e.target.closest?.('.world:not(:disabled)'); if (w !== ult) soltar(); if (!w || quieto.matches) return; ult = w;
      const r = w.getBoundingClientRect(); w.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 9 + 'deg'); w.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 9 + 'deg');
    });
    document.addEventListener('pointerleave', soltar);
  }
})();
