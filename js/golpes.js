// Efectos de la batalla: chispas en cada golpe y enemigos que se deshacen en brasas al caer.
// Uso: FQ.golpe('golpe' | 'critico' | 'ko' | 'dolor'). Un solo canvas sobre la arena, sin bibliotecas; se apaga solo al terminar.
(() => {
  const TAU = Math.PI * 2, r = (a, b) => a + Math.random() * (b - a), MAX = 900;
  let P = [], ondas = [], cuadro = 0, antes = 0, luz = null;

  // resplandor ya dibujado: estirarlo cuesta mucho menos que desenfocar en cada cuadro
  function brillo() {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,244,214,1)'); g.addColorStop(.3, 'rgba(255,196,96,.5)'); g.addColorStop(1, 'rgba(220,130,30,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return c;
  }
  // dónde quedó dibujado el personaje dentro de su recuadro (object-fit: contain, apoyado abajo)
  function figura(img, arena) {
    const b = img.getBoundingClientRect(), a = arena.getBoundingClientRect(), k = Math.min(b.width / img.naturalWidth, b.height / img.naturalHeight) || 0, w = img.naturalWidth * k, h = img.naturalHeight * k;
    return { x: b.right - a.left - w, y: b.bottom - a.top - h, w, h, gira: img.classList.contains('gira') };
  }
  // colores y lugares del enemigo, para que las brasas salgan de su silueta
  function muestra(img, f, n) {
    const w = 64, h = Math.max(1, Math.round(w * f.h / f.w)), c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d'); x.drawImage(img, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data, l = [];
    for (let i = 0; i < w * h; i++) if (d[i * 4 + 3] > 120) l.push([(f.gira ? w - 1 - i % w : i % w) / w, Math.floor(i / w) / h, d[i * 4], d[i * 4 + 1], d[i * 4 + 2]]);
    return Array.from({ length: Math.min(n, l.length) }, () => l[Math.floor(Math.random() * l.length)]);
  }
  function chispas(x, y, n, v, colores) {
    for (let i = 0; i < n; i++) { const an = r(0, TAU), q = v * r(.25, 1); P.push({ t: 0, vida: r(.3, .75), x, y, vx: Math.cos(an) * q, vy: Math.sin(an) * q - v * .15, g: v * 1.5, c: colores[i % colores.length], a: r(1.2, 3), raya: true }) }
  }

  FQ.golpe = tipo => {
    const c = document.getElementById('golpes'), arena = c?.parentElement; if (!c || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const img = arena.querySelector(tipo === 'dolor' ? '#wizB .spr' : '#esvg .spr'); if (!img?.naturalWidth) return;
    const W = arena.clientWidth, H = arena.clientHeight, dpr = Math.min(2, devicePixelRatio || 1); if (!W) return;
    if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr) }
    luz ||= brillo(); if (P.length > MAX) P = []; const f = figura(img, arena), x = f.x + f.w * .45, y = f.y + f.h * .45, V = Math.min(W, H) * 1.5, ORO = ['#FFF6DA', '#FFCB5E', '#F0BC4A'];
    if (tipo === 'dolor') setTimeout(() => { chispas(x, y, 26, V * .7, ['#FF8A6B', '#E2543B', '#FFD0B8']); arranca() }, 200);
    else setTimeout(() => {
      const fuerte = tipo !== 'golpe'; chispas(x, y, fuerte ? 70 : 30, V * (fuerte ? 1.25 : .85), ORO); ondas.push({ t: 0, x, y, r: f.w * (fuerte ? .6 : .32), vida: fuerte ? .55 : .35 });
      if (tipo === 'ko') {
        let l; try { l = muestra(img, f, 420) } catch (e) { l = Array.from({ length: 220 }, () => [r(.2, .8), r(.1, .95), 240, 188, 74]) } // con doble clic (file://) el navegador no deja leer la imagen
        for (const [u, v, a, b, d] of l) P.push({ t: -(1 - v) * .1 - v * .5 - r(0, .15), vida: r(.8, 1.7), x: f.x + u * f.w, y: f.y + v * f.h, vx: r(-14, 14), vy: r(-20, -90), g: -40, c: `rgb(${a},${b},${d})`, a: r(1.5, 3.6), brasa: true, s: r(0, TAU) });
      }
      arranca();
    }, 230);
  };

  function arranca() { if (!cuadro) { antes = performance.now(); cuadro = requestAnimationFrame(dibuja) } }
  function dibuja(ahora) {
    const c = document.getElementById('golpes'), x = c.getContext('2d'), dt = Math.min(.04, (ahora - antes) / 1000); antes = ahora; cuadro = 0;
    const dpr = c.width / (c.parentElement.clientWidth || c.width); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height);
    if (!c.offsetParent) { P = []; ondas = []; return }                                         // se fue de la batalla
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.globalCompositeOperation = 'lighter'; x.lineCap = 'round';
    ondas = ondas.filter(o => (o.t += dt) < o.vida);
    for (const o of ondas) { const k = o.t / o.vida, q = o.r * (.2 + .8 * (1 - (1 - k) ** 3)); x.globalAlpha = (1 - k) * .8; x.strokeStyle = '#FFE3A3'; x.lineWidth = 6 * (1 - k) + 1; x.beginPath(); x.arc(o.x, o.y, q, 0, TAU); x.stroke(); x.globalAlpha = (1 - k) * .7; x.drawImage(luz, o.x - q, o.y - q, q * 2, q * 2) }
    P = P.filter(p => (p.t += dt) < p.vida);
    for (const p of P) {
      if (p.t < 0) { if (p.brasa) { x.globalAlpha = .8; x.fillStyle = p.c; x.fillRect(p.x, p.y, p.a, p.a) } continue }
      const k = p.t / p.vida; p.vy += p.g * dt; p.vx *= 1 - 1.6 * dt; p.x += (p.vx + (p.brasa ? Math.sin(p.t * 5 + p.s) * 22 : 0)) * dt; p.y += p.vy * dt;
      if (p.raya) { x.globalAlpha = 1 - k; x.strokeStyle = p.c; x.lineWidth = p.a * (1 - k); x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.vx * .035, p.y - p.vy * .035); x.stroke() }
      else { const q = p.a * (1 - k * .6); x.globalAlpha = (1 - k) * .95; x.fillStyle = k < .25 ? p.c : '#FFC25A'; x.fillRect(p.x, p.y, q, q); x.globalAlpha = (1 - k) * .4 * Math.min(1, k * 4); x.drawImage(luz, p.x - q * 2.4, p.y - q * 2.4, q * 5.8, q * 5.8) }
    }
    x.globalAlpha = 1; if (P.length || ondas.length) cuadro = requestAnimationFrame(dibuja);
  }
})();
