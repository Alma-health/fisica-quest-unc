// Animación de evolución del héroe: carga energía, se vuelve silueta, estalla y aparece la forma nueva.
// Cada cuadro depende solo del tiempo t (en segundos): así va igual en cualquier teléfono y se puede probar.
// El estallido cae en T, el mismo instante que en el sonido (assets/audio, hechos con ElevenLabs).
(() => {
  const FORMA = { 1: { T: 2.4, rayos: 14, chispas: 90, ondas: 2, tiembla: 7, audio: 'assets/audio/evolucion1.m4a' }, 2: { T: 3.2, rayos: 24, chispas: 170, ondas: 4, tiembla: 13, audio: 'assets/audio/evolucion2.m4a' } };
  const azar = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x) };   // siempre el mismo valor para el mismo n
  const lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), paso = (a, b, x) => { x = lim((x - a) / (b - a)); return x * x * (3 - 2 * x) }, sale = x => 1 - (1 - lim(x)) ** 3;
  const TAU = Math.PI * 2;

  const carga = src => new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = mal; i.src = src });
  function silueta(img) {
    const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
    const x = c.getContext('2d'); x.drawImage(img, 0, 0); x.globalCompositeOperation = 'source-in';
    const g = x.createLinearGradient(0, 0, 0, c.height); g.addColorStop(0, '#FFFDF2'); g.addColorStop(1, '#FFD978'); x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
    return c;
  }
  // resplandor redondo ya dibujado: estirarlo cuesta mucho menos que desenfocar en cada cuadro
  function brillo() {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,240,196,1)'); g.addColorStop(.25, 'rgba(255,205,110,.55)'); g.addColorStop(.6, 'rgba(214,146,36,.16)'); g.addColorStop(1, 'rgba(180,110,10,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); return c;
  }

  // o = { x, W, H, de, a, sDe, sA, luz, n } — n: 1 despierta, 2 asciende
  function cuadro(o, t) {
    const { x, W, H, luz, n } = o, F = FORMA[n], T = F.T, d = t - T, car = lim(t / T), alto = Math.min(H * .57, W * 1.3), cx = W / 2, piso = H * .7, cy = piso - alto * .5;
    x.setTransform(o.dpr, 0, 0, o.dpr, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.fillStyle = '#070604'; x.fillRect(0, 0, W, H);
    const fuerza = d < 0 ? car ** 3 * F.tiembla * .6 : F.tiembla * 1.6 * Math.exp(-d * 4.5), k = Math.floor(t * 30);
    x.translate((azar(k) - .5) * 2 * fuerza, (azar(k + 500) - .5) * 2 * fuerza);
    const luzEn = (px, py, r, al) => { x.globalAlpha = lim(al); x.drawImage(luz, px - r, py - r, r * 2, r * 2) };
    const fig = (img, al, e = 1) => { if (al <= 0) return; const h = alto * e, w = h * img.width / img.height; x.globalAlpha = lim(al); x.drawImage(img, cx - w / 2, piso - h, w, h) };
    x.globalCompositeOperation = 'lighter';
    const vivo = d < 0 ? car ** 2 : .75 + .25 * Math.exp(-d);
    luzEn(cx, cy, alto * (.5 + .5 * vivo), .12 + .5 * vivo);

    // haces de luz que giran detrás del héroe, desde el estallido
    if (d > 0) { const al = paso(0, .25, d) * (.16 + .3 * Math.exp(-d * 1.2)), R = Math.hypot(W, H);
      for (let i = 0; i < F.rayos; i++) { const an = i / F.rayos * TAU + t * .12 * (i % 2 ? 1 : -.6), ab = .02 + .05 * azar(i + 9); const g = x.createRadialGradient(cx, cy, alto * .1, cx, cy, R * .62); g.addColorStop(0, '#FFD98A'); g.addColorStop(1, 'rgba(190,120,20,0)');
        x.globalAlpha = al * (.5 + .5 * azar(i + 40)); x.fillStyle = g; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(an - ab) * R, cy + Math.sin(an - ab) * R); x.lineTo(cx + Math.cos(an + ab) * R, cy + Math.sin(an + ab) * R); x.fill() } }

    // círculo mágico en el piso
    x.save(); x.translate(cx, piso - alto * .015); x.scale(1, .26); x.strokeStyle = '#E8B84A'; const rs = alto * .46 * (.6 + .4 * sale(t / .9)) * (d > 0 ? 1 + .12 * Math.exp(-d * 3) : 1), as = paso(0, .5, t) * (.35 + .6 * vivo);
    x.globalAlpha = as; x.lineWidth = 2; for (const q of [1, .8, .4]) { x.beginPath(); x.arc(0, 0, rs * q, 0, TAU); x.stroke() }
    x.rotate(t * (.4 + 1.6 * car)); x.lineWidth = 1.4; for (const g of [0, Math.PI]) { x.beginPath(); for (let i = 0; i < 3; i++) x.lineTo(Math.cos(g + i * TAU / 3) * rs * .8, Math.sin(g + i * TAU / 3) * rs * .8); x.closePath(); x.stroke() }
    x.beginPath(); for (let i = 0; i < 36; i++) { const an = i / 36 * TAU, r = i % 3 ? .86 : .83; x.moveTo(Math.cos(an) * rs * r, Math.sin(an) * rs * r); x.lineTo(Math.cos(an) * rs * .95, Math.sin(an) * rs * .95) } x.stroke(); x.restore();

    // llamas del aura, detrás del héroe
    for (let i = 0; i < 26; i++) { const v = .55 + .7 * azar(i), f = (t * v + azar(i + 70)) % 1, an = (azar(i + 30) - .5) * alto * .5, sube = f * alto * (.5 + .45 * vivo); luzEn(cx + an * (1 - f * .55), piso - alto * .04 - sube, alto * (.17 - .12 * f), (1 - f) * .34 * vivo) }

    // el héroe: se aclara hasta ser silueta; al final late entre las dos formas y con el estallido queda la nueva
    x.globalCompositeOperation = 'source-over';
    const bl = paso(.42, .8, car);
    if (d < 0) { fig(o.de, bl < 1 ? paso(0, .4, t) : 0); const lat = car > .8 ? paso(.35, .65, .5 - .5 * Math.cos((car - .8) / .2 * Math.PI * 3)) : 0; fig(o.sDe, bl * (1 - lat)); fig(o.sA, bl * lat) }
    else { const e = 1 + .1 * Math.exp(-d * 5); fig(o.a, 1, e); fig(o.sA, 1 - paso(.12, .85, d), e) }

    x.globalCompositeOperation = 'lighter'; x.lineCap = 'round';
    // chispas que entran mientras carga
    if (d < 0) for (let i = 0; i < F.chispas; i++) { const nace = azar(i) * T * .86, vida = .5 + .5 * azar(i + 200), f = (t - nace) / vida; if (f < 0 || f > 1) continue;
      const an = azar(i + 300) * TAU, R = alto * (.5 + .55 * azar(i + 400)), r = R * (1 - f ** 2), r2 = R * (1 - Math.max(0, f - .09) ** 2), gi = f * .9; x.globalAlpha = Math.sin(f * Math.PI) * .95; x.strokeStyle = i % 4 ? '#FFD371' : '#FFF6DA'; x.lineWidth = 1 + 1.8 * azar(i + 600);
      x.beginPath(); x.moveTo(cx + Math.cos(an + gi) * r, cy + Math.sin(an + gi) * r); x.lineTo(cx + Math.cos(an + gi - .06) * r2, cy + Math.sin(an + gi - .06) * r2); x.stroke() }
    else {
      // chispas que salen, y brasas que quedan subiendo
      for (let i = 0; i < F.chispas; i++) { const vida = .7 + 1.1 * azar(i + 20), f = d / vida; if (f > 1) continue; const an = azar(i + 300) * TAU, V = alto * (.5 + 1.1 * azar(i + 410)), r = V * sale(f), r2 = V * sale(f - .06); x.globalAlpha = 1 - f; x.strokeStyle = i % 3 ? '#FFCB5E' : '#FFF6DA'; x.lineWidth = 1 + 2.4 * azar(i + 600) * (1 - f);
        x.beginPath(); x.moveTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r + f * f * 40); x.lineTo(cx + Math.cos(an) * r2, cy + Math.sin(an) * r2 + f * f * 40); x.stroke() }
      for (let i = 0; i < F.ondas; i++) { const f = (d - i * .13) / .95; if (f <= 0 || f >= 1) continue; const r = alto * (.2 + 1.15 * sale(f)); x.globalAlpha = (1 - f) * .8; x.strokeStyle = '#FFE3A3'; x.lineWidth = 9 * (1 - f) + 1; x.beginPath(); x.ellipse(cx, piso - alto * .03, r, r * .26, 0, 0, TAU); x.stroke(); if (!i) { x.globalAlpha *= .6; x.beginPath(); x.arc(cx, cy, r * .9, 0, TAU); x.stroke() } }
      for (let i = 0; i < 30; i++) { const f = (d * (.12 + .14 * azar(i)) + azar(i + 90)) % 1; luzEn(W * azar(i + 120) + Math.sin(t + i) * 12, H * (1 - f), 3 + 5 * azar(i + 150), paso(.3, 1.2, d) * Math.sin(f * Math.PI) * .9) }
    }

    // rayos de la segunda evolución, pegados al cuerpo
    if (n === 2 && (d < 0 ? car > .3 : d < 1.1)) { const kr = Math.floor(t * 9); for (let i = 0; i < 4; i++) { if (azar(kr * 7 + i) < .4) continue; let an = azar(kr * 3 + i * 5) * TAU, px = cx + Math.cos(an) * alto * .12, py = cy + Math.sin(an) * alto * .3; const f = (t * 9) % 1;
      x.globalAlpha = (1 - f) * (d < 0 ? car : 1 - d / 1.1); x.strokeStyle = '#FFEFC0'; x.lineWidth = 2.4 * (1 - f * .5); x.beginPath(); x.moveTo(px, py); for (let j = 0; j < 7; j++) { an += (azar(kr * 11 + i * 17 + j) - .5) * 1.7; px += Math.cos(an) * alto * .055; py += Math.sin(an) * alto * .055; x.lineTo(px, py) } x.stroke() } }

    // un solo destello, sin parpadeos
    if (d > -.12) { x.globalCompositeOperation = 'source-over'; x.setTransform(o.dpr, 0, 0, o.dpr, 0, 0); x.globalAlpha = d < 0 ? paso(-.12, 0, d) * .9 : .9 * Math.exp(-d * 5); x.fillStyle = '#FFF4D2'; x.fillRect(0, 0, W, H) }
    x.globalAlpha = 1;
  }

  // ---------- sonido: el teléfono solo lo permite después de un toque, por eso se prepara en cada toque ----------
  let ac = null, fuente = null, sonando = 0; const oidos = {};
  const abre = () => { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume().catch(() => {}) } catch { ac = null } };
  const trae = n => oidos[n] ||= fetch(FORMA[n].audio).then(r => r.arrayBuffer()).then(b => new Promise((ok, mal) => ac.decodeAudioData(b, ok, mal))).catch(() => { delete oidos[n]; return null });
  const calla = () => { sonando++; try { fuente?.stop() } catch { } fuente = null };
  async function suena(n, ahora) { calla(); const yo = sonando; abre(); if (!ac) return; const b = await trae(n); if (!b || yo !== sonando) return; const t = ahora(); if (t >= b.duration) return; fuente = ac.createBufferSource(); fuente.buffer = b; fuente.connect(ac.destination); fuente.start(0, Math.max(0, t)) }

  // Muestra la animación y llama a sigue() una sola vez, pase lo que pase.
  let cerrar = null;
  async function evolucion({ de, a, son, alSon, sigue }) {
    const $ = id => document.getElementById(id), el = $('evo'), cv = $('evoC'), n = Math.max(1, Math.min(2, a)), T = FORMA[n].T;
    let raf = 0, listo = false; const fin = () => { if (listo) return; listo = true; cerrar = null; cancelAnimationFrame(raf); calla(); removeEventListener('resize', mide); el.hidden = true; sigue() };
    const o = { x: cv.getContext('2d'), n, luz: null }, mide = () => { o.dpr = Math.min(devicePixelRatio || 1, 2); o.W = innerWidth; o.H = innerHeight; cv.width = o.W * o.dpr; cv.height = o.H * o.dpr };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return fin();
    try {
      const tope = new Promise((_, mal) => setTimeout(mal, 4000, 'tarda'));
      [o.de, o.a] = await Promise.race([Promise.all([de, a].map(k => carga(`assets/sprites/heroe${k + 1}.webp`))), tope]);
      o.sDe = silueta(o.de); o.sA = silueta(o.a); o.luz = brillo();
    } catch { return fin() }
    const b = $('evoSon'), ponSon = () => { b.textContent = son ? 'Silenciar' : 'Activar sonido'; b.setAttribute('aria-pressed', son) };
    $('evoN').textContent = FORMAS[a]; el.classList.remove('sale'); $('evoOk').textContent = 'Saltar'; ponSon(); mide(); addEventListener('resize', mide);
    cerrar = fin; $('evoOk').onclick = fin; el.hidden = false; $('evoOk').focus();
    const t0 = performance.now(), ahora = () => (performance.now() - t0) / 1000;
    b.onclick = () => { son = !son; alSon(son); ponSon(); son ? suena(n, ahora) : calla() };
    if (son) suena(n, ahora);
    (function va() {
      if (listo) return; const t = ahora();
      try { cuadro(o, t) } catch { return fin() }
      if (t > T + .5 && !el.classList.contains('sale')) { el.classList.add('sale'); $('evoOk').textContent = 'Seguir' }
      raf = requestAnimationFrame(va);
    })();
  }
  FQ.evo = { ver: evolucion, cuadro, silueta, brillo, carga, FORMA, prepara: abre, abierta: () => !!cerrar, cerrar: () => cerrar?.() };
})();
