// Explicación visual · motor: pantalla completa con una escena 3D, pasos, control deslizante, tour y leyenda.
// No sabe nada de ninguna materia: todo sale de contenido/*.js y se dibuja con las piezas de piezas.js.
// Uso: FQ.vis.abrir({id: 'sistema-2x2', datos: {…}}). Three.js y KaTeX se bajan recién la primera vez que se abre.
(function () {
  const CDN = 'https://cdnjs.cloudflare.com/ajax/libs/';
  const LIBS = {
    three: [CDN + 'three.js/r128/three.min.js', 'sha384-CI3ELBVUz9XQO+97x6nwMDPosPR5XvsxW2ua7N1Xeygeh1IxtgqtCkGfQY9WWdHu', () => window.THREE],
    katex: [CDN + 'KaTeX/0.16.9/katex.min.js', 'sha384-XjKyOOlGwcjNTAIQHIpgOno0Hl1YQqzUOEleOLALmuqehneUG+vnGctmUb0ZY0l8', () => window.katex],
    css: [CDN + 'KaTeX/0.16.9/katex.min.css', 'sha384-n8MVd4RsNIU0tAv4ct0nTaAbDJwPJzDEaqSD1odI+WdtXRGWt2kTvGFasHpSy3SV'],
    letras: ['https://fonts.googleapis.com/css2?family=Forum&family=Inter:wght@500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;1,6..72,400&display=swap']
  };
  const ACENTO = '#F0BC4A', FOV = 35, RAD = Math.PI / 180;
  const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), suave = t => t * t * (3 - 2 * t);

  // ---------- bibliotecas ----------
  const bajando = {};
  function bajar(k) {
    const [url, integrity, hay] = LIBS[k];
    if (hay?.()) return Promise.resolve(true);
    return bajando[k] ||= new Promise(ok => {
      const css = !hay, el = document.createElement(css ? 'link' : 'script');
      if (integrity) { el.integrity = integrity; el.crossOrigin = 'anonymous' }
      if (css) { el.rel = 'stylesheet'; el.href = url } else el.src = url;
      const fin = v => { clearTimeout(reloj); if (!v) { delete bajando[k]; el.remove() } ok(v) };
      const reloj = setTimeout(() => fin(false), 20000);
      el.onload = () => fin(true); el.onerror = () => fin(false);
      document.head.append(el);
    });
  }

  // ---------- ecuaciones ----------
  // resaltado: pedazo (o lista de pedazos) del latex que va en color de acento
  function resaltar(latex, r) {
    for (const s of [].concat(r || [])) { const i = latex.lastIndexOf(s); if (i >= 0) latex = latex.slice(0, i) + `\\textcolor{${ACENTO}}{${s}}` + latex.slice(i + s.length) }
    return latex;
  }
  // sin KaTeX (sin conexión): la misma ecuación en texto común
  function plano(l) {
    l = l.replace(/\\begin\{[^}]*\}|\\end\{[^}]*\}|\\left|\\right|&/g, '').replace(/\\\\(\[[^\]]*\])?/g, '\n');
    for (let i = 0; i < 4; i++) l = l.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)').replace(/\\sqrt\{([^{}]*)\}/g, '√($1)').replace(/\\text\{([^{}]*)\}/g, '$1').replace(/\{([^{}]*)\}/g, '$1');
    const S = { cdot: '·', pm: '±', Delta: 'Δ', Rightarrow: '⇒', qquad: '   ', quad: '  ', neq: '≠', approx: '≈', theta: 'θ', mu: 'μ', perp: '⊥' };
    return l.replace(/\\([a-zA-Z]+)\s?/g, (m, n) => S[n] ?? '').replace(/\\[,;! ]/g, ' ').replace(/\^2/g, '²').replace(/_1/g, '₁').replace(/_2/g, '₂').replace(/-/g, '−').trim();
  }
  function ecuacion(el, latex, res, bloque) {
    if (window.katex) { try { katex.render(resaltar(latex, res), el, { displayMode: bloque, throwOnError: true }); return } catch (e) { console.error('KaTeX:', latex, e.message) } }
    el.textContent = plano(latex);
  }

  // una ecuación más ancha que la tarjeta se achica hasta entrar (si ni así entra, se desliza)
  function ajustar() {
    const el = $('.ev-ec'); el.style.fontSize = '';
    const k = el.clientWidth / el.scrollWidth; if (k < 1) el.style.fontSize = parseFloat(getComputedStyle(el).fontSize) * Math.max(.62, k * .95) + 'px';
  }

  // ---------- interpolación entre pasos ----------
  const hex = s => typeof s === 'string' && /^#[0-9a-f]{6}$/i.test(s);
  function mezcla(a, b, t) {
    if (a === b || b === undefined) return a;
    if (a === undefined) return b;
    if (typeof a === 'number' && typeof b === 'number') return a + (b - a) * t;
    if (Array.isArray(a) && Array.isArray(b) && a.length === b.length) return a.map((x, i) => mezcla(x, b[i], t));
    if (typeof a === 'function' && typeof b === 'function') return x => a(x) * (1 - t) + b(x) * t;
    if (hex(a) && hex(b)) return '#' + [1, 3, 5].map(i => Math.round(mezcla(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), t)).toString(16).padStart(2, '0')).join('');
    return t < .5 ? a : b;
  }
  // un objeto que está en un solo paso aparece (o se va): k va de 0 a 1
  function aparecer(o, k) {
    const x = { ...o, op: o.op * (o.tipo === 'flecha' || o.tipo === 'segmento' || o.tipo === 'curva' ? Math.min(1, k * 4) : k) };
    if (o.tipo === 'flecha' || o.tipo === 'segmento') x.hasta = mezcla(o.desde, o.hasta, k); // se dibuja desde el origen
    if (o.tipo === 'curva') x.traza = (o.traza ?? 1) * k;
    if (o.tipo === 'etiqueta') x.op = o.op * clamp(k * 2 - 1, 0, 1);
    return x;
  }
  function estado(E, p) {
    const i = clamp(Math.floor(p), 0, E.length - 1), A = E[i], t = suave(p - i);
    if (t < 1e-4 || i === E.length - 1) return { objs: [...A.objs.values()], cam: A.cam };
    const B = E[i + 1], objs = [];
    for (const [id, a] of A.objs) { const b = B.objs.get(id); objs.push(b && b.tipo === a.tipo ? { ...mezclaObj(a, b, t), id, tipo: a.tipo } : aparecer(a, 1 - t)) }
    for (const [id, b] of B.objs) { const a = A.objs.get(id); if (!a || a.tipo !== b.tipo) objs.push(aparecer(b, t)) }
    return { objs, cam: mezclaObj(A.cam, B.cam, t) };
  }
  const mezclaObj = (a, b, t) => { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = k === 'en' ? (t < .5 ? a.en : b.en) : mezcla(a[k], b[k], t); return o };
  // objetos con movimiento propio: en(t) devuelve lo que cambia en el segundo t del problema
  const enTiempo = (o, t) => o.en ? { ...o, ...o.en(t), vivo: true } : o;
  const preparar = pasos => pasos.map(p => ({ objs: new Map(FQ.vis.simples(p.escena.objetos).map(o => [o.id, o])), cam: Object.assign({ giro: 0, alto: 0 }, p.escena.camara) }));

  // ---------- pantalla ----------
  let R, $; // raíz y buscador
  function armar() {
    R = document.createElement('section');
    R.className = 'ev'; R.hidden = true; R.setAttribute('role', 'dialog'); R.setAttribute('aria-modal', 'true'); R.setAttribute('aria-labelledby', 'evNombre');
    R.innerHTML = `<div class="ev-escena"><canvas tabindex="-1" aria-hidden="true"></canvas><div class="ev-etqs" aria-hidden="true"></div></div>
      <p class="ev-aviso" role="status" hidden></p>
      <header class="ev-num"><span class="ev-paso">Paso</span><b><span class="ev-n">1</span><small>/<span class="ev-de"></span></small></b><span class="ev-nombre" id="evNombre"></span></header>
      <div class="ev-arr"><button type="button" class="ev-x">Cerrar ✕</button>
        <button type="button" class="ev-mov" hidden></button>
        <details class="ev-ley"><summary>Capas</summary><div></div><button type="button" class="ev-centrar">Volver a centrar</button></details></div>
      <article class="ev-tarj"><div class="ev-cont" aria-live="polite"><h2></h2><div class="ev-ec"></div><p class="ev-txt"></p><ul></ul><p class="ev-rec"></p></div>
        <nav><button type="button" class="ev-ant" aria-label="Paso anterior">←</button><button type="button" class="ev-sig"></button></nav></article>
      <footer class="ev-barra"><button type="button" class="ev-tour"></button><div class="ev-tira"><div class="ev-puntos"></div><input type="range" min="0" step="0.001" aria-label="Recorrer los pasos"></div></footer>`;
    document.body.append(R);
    $ = s => R.querySelector(s);
    $('.ev-x').onclick = cerrar;
    $('.ev-ant').onclick = () => { parar(); ir(paso() - 1) };
    $('.ev-sig').onclick = () => { parar(); paso() === S.n - 1 ? cerrar() : ir(paso() + 1) };
    $('.ev-tour').onclick = () => S.tour ? parar() : tour();
    $('.ev-mov').onclick = () => { S.mov = !S.mov; botonMov(); pedir() };
    $('.ev-puntos').onclick = e => { const b = e.target.closest('button'); if (b) { parar(); ir(+b.dataset.i) } };
    $('.ev-tira input').oninput = e => { parar(); S.anim = S.meta = null; mover(+e.target.value) };
    $('.ev-ley div').onchange = e => { S.capas[e.target.value] = e.target.checked; S.sucio = true; pedir() };
    $('.ev-ley').addEventListener('toggle', () => { if (S) { S.medir = true; pedir() } });
    $('.ev-centrar').onclick = () => { S.vuelta = true; pedir() };
    // en captura y sin dejar pasar: las teclas del juego (Enter, 1 a 4) no actúan mientras está abierto
    window.addEventListener('keydown', e => {
      if (!S) return;
      e.stopPropagation();
      if (e.key === 'Escape') cerrar();
      else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); parar(); ir(paso() + (e.key === 'ArrowRight' ? 1 : -1)) }
    }, true);
    addEventListener('resize', () => { if (S) { S.medir = true; ajustar(); pedir() } });
    gestos($('canvas'));
  }

  let S = null, G = null; // S: explicación abierta. G: Three.js (se crea una sola vez)
  const paso = () => Math.round(S.meta ?? S.p);

  async function abrir({ id, datos }) {
    const e = FQ.vis.lista[id]; if (!e) return console.error('No existe la explicación', id);
    if (!R) armar();
    const pasos = typeof e.pasos === 'function' ? e.pasos(datos || e.ejemplo) : e.pasos, yo = {};
    S = { yo, e, pasos, n: pasos.length, E: preparar(pasos), p: 0, meta: null, visto: -1, capas: {}, u: { g: 0, a: 0, z: 1 }, sucio: true, medir: true, mov: !quieto(), tt: 0, t0: null, foco: document.activeElement };
    // tapa el resto de la página para el teclado y los lectores de pantalla
    S.inertes = [...document.body.children].filter(x => x !== R && !x.inert && x.tagName !== 'SCRIPT'); S.inertes.forEach(x => x.inert = true);
    document.documentElement.classList.add('ev-abierto');
    $('.ev-nombre').textContent = e.titulo; $('.ev-de').textContent = S.n; $('.ev-tira input').max = S.n - 1;
    $('.ev-puntos').innerHTML = pasos.map((x, i) => `<button type="button" data-i="${i}" aria-label="Paso ${i + 1}: ${x.titulo.replace(/"/g, '')}"></button>`).join('');
    $('.ev-ley div').innerHTML = Object.entries(e.capas).map(([k, [nom, col]]) => { S.capas[k] = true; return `<label><input type="checkbox" value="${k}" checked><i style="background:${col}"></i>${nom}</label>` }).join('');
    $('.ev-ley').open = innerWidth > 760;
    R.hidden = false; R.classList.remove('plana'); aviso('Preparando la escena…'); parar(); mover(0); $('.ev-sig').focus({ preventScroll: true });
    bajar('letras');
    Promise.all([bajar('css'), bajar('katex')]).then(() => { if (S?.yo === yo) { tarjeta(true); S.sucio = true; vaciarEtqs(); pedir() } });
    const ok = await bajar('three');
    if (S?.yo !== yo) return;
    if (!ok) return sin3d('No se pudo cargar la escena 3D. La primera vez hace falta conexión a internet. Abajo tenés todos los pasos escritos.');
    if (!G && !crear3d()) return sin3d('Este navegador no puede mostrar gráficos 3D (WebGL). Abajo tenés todos los pasos escritos.');
    aviso(''); pedir();
  }
  function aviso(t) { const a = $('.ev-aviso'); a.textContent = t; a.hidden = !t }
  function sin3d(t) { R.classList.add('plana'); aviso(t) }
  function cerrar() {
    if (!S) return; parar(); R.hidden = true; document.documentElement.classList.remove('ev-abierto');
    S.inertes.forEach(x => x.inert = false); const f = S.foco; S = null; vaciar(); if (f?.isConnected) f.focus({ preventScroll: true });
  }

  function botonMov() { const b = $('.ev-mov'); b.hidden = !S.pasos[paso()].escena.tiempo; b.textContent = S.mov ? '❚❚ Pausar movimiento' : '▶ Ver el movimiento' }
  function tarjeta(forzar) {
    const i = paso(); if (!forzar && i === S.visto) return;
    const x = S.pasos[i], c = $('.ev-cont'); S.visto = i; botonMov();
    $('.ev-n').textContent = i + 1;
    c.querySelector('h2').textContent = x.titulo; ecuacion(c.querySelector('.ev-ec'), x.latex, x.resaltado, true); ajustar();
    c.querySelector('.ev-txt').innerHTML = x.texto; c.querySelector('ul').innerHTML = (x.datos || []).map(d => `<li>${d}</li>`).join('');
    c.querySelector('.ev-rec').innerHTML = `<b>Para recordar</b> ${x.recorda}`;
    $('.ev-tarj').scrollTop = c.scrollTop = 0;
    if (!quieto()) { c.classList.remove('entra'); void c.offsetWidth; c.classList.add('entra') }
    $('.ev-ant').disabled = i === 0; $('.ev-sig').textContent = i === S.n - 1 ? 'Listo' : 'Siguiente →';
    [...$('.ev-puntos').children].forEach((b, j) => { b.classList.toggle('ya', j < i); b.setAttribute('aria-current', j === i ? 'step' : 'false') });
  }

  // ---------- moverse ----------
  function mover(p) {
    S.p = clamp(p, 0, S.n - 1); S.sucio = true; const r = $('.ev-tira input'); if (+r.value !== S.p) r.value = S.p;
    r.style.setProperty('--v', S.p / (S.n - 1) * 100 + '%'); r.setAttribute('aria-valuetext', `Paso ${paso() + 1} de ${S.n}`); tarjeta(); pedir();
  }
  function ir(i) {
    i = clamp(i, 0, S.n - 1); S.vuelta = true;
    if (quieto()) { S.meta = null; S.anim = null; return mover(i) }
    S.meta = i; S.anim = { de: S.p, a: i, t0: performance.now(), dur: 900 + 350 * Math.min(4, Math.abs(i - S.p)) }; tarjeta(); pedir();
  }
  function tour() {
    S.tour = true; $('.ev-tour').textContent = '❚❚ Pausa';
    if (paso() === S.n - 1) ir(0);
    const seguir = () => { const x = S.pasos[paso()]; S.reloj = setTimeout(() => { if (paso() === S.n - 1) return parar(); ir(paso() + 1); seguir() }, 4500 + (x.texto + (x.datos || []).join('')).length * 32) };
    seguir();
  }
  function parar() { if (!S) return; S.tour = false; clearTimeout(S.reloj); $('.ev-tour').textContent = '▶ Tour' }

  // ---------- cámara con la mano: arrastrar gira, rueda o pellizco acerca ----------
  function gestos(c) {
    const dedos = new Map(); let sep = 0;
    const dist = () => { const [a, b] = [...dedos.values()]; return Math.hypot(a.x - b.x, a.y - b.y) };
    c.addEventListener('pointerdown', e => { if (!S) return; c.setPointerCapture(e.pointerId); dedos.set(e.pointerId, { x: e.clientX, y: e.clientY }); S.vuelta = false; if (dedos.size === 2) sep = dist() });
    c.addEventListener('pointermove', e => {
      const d = dedos.get(e.pointerId); if (!d || !S) return;
      const dx = e.clientX - d.x, dy = e.clientY - d.y; d.x = e.clientX; d.y = e.clientY;
      if (dedos.size === 1) { S.u.g -= dx * .35; S.u.a += dy * .3 }
      else if (dedos.size === 2) { const n = dist(); if (sep > 0 && n > 0) S.u.z = clamp(S.u.z * sep / n, .4, 2.5); sep = n }
      pedir();
    });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) c.addEventListener(t, e => dedos.delete(e.pointerId));
    c.addEventListener('wheel', e => { e.preventDefault(); if (S) { S.vuelta = false; S.u.z = clamp(S.u.z * Math.exp(e.deltaY * .001), .4, 2.5); pedir() } }, { passive: false });
    c.addEventListener('dblclick', () => { if (S) { S.vuelta = true; pedir() } });
  }

  // ---------- Three.js ----------
  function crear3d() {
    const T = window.THREE, canvas = $('canvas'); let ren;
    try { ren = new T.WebGLRenderer({ canvas, antialias: true, alpha: true }) } catch (e) { return false }
    ren.outputEncoding = T.sRGBEncoding; ren.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    const esc = new T.Scene(), cam = new T.PerspectiveCamera(FOV, 1, .1, 1000), sol = new T.DirectionalLight('#fff3e2', .42);
    sol.position.set(4, 8, 10); esc.add(new T.HemisphereLight('#ffffff', '#8a7466', .62), sol);
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); if (S) sin3d('Se cortó la escena 3D. Cerrá y volvé a abrir la explicación.') });
    canvas.addEventListener('webglcontextrestored', () => { if (S) { R.classList.remove('plana'); aviso(''); S.sucio = S.medir = true; pedir() } });
    G = { T, ren, esc, cam, vivos: new Map(), etqs: new Map(), libre: null };
    return true;
  }
  function borrar(m) { G.esc.remove(m); m.traverse(x => { x.geometry?.dispose(); x.material?.dispose() }) }
  function vaciarEtqs() { if (!G) return; G.etqs.forEach(x => x.el.remove()); G.etqs.clear() }
  function vaciar() { if (!G) return; G.vivos.forEach(x => borrar(x.m)); G.vivos.clear(); vaciarEtqs(); G.libre = null }

  // la parte de la pantalla que no tapan la tarjeta ni las barras: ahí se centra la escena
  function libre() {
    const W = innerWidth, H = innerHeight, t = $('.ev-tarj').getBoundingClientRect(), b = $('.ev-barra').getBoundingClientRect(), n = $('.ev-num').getBoundingClientRect(), k = $('.ev-ley'), der = k.open && W > 1000 ? k.getBoundingClientRect().left : W;
    return t.width < W * .6 ? { x: t.right, y: 24, w: der - t.right, h: b.top - 24 } : { x: 0, y: n.bottom, w: W, h: t.top - n.bottom };
  }

  let cuadro = 0;
  function pedir() { if (!cuadro && S) cuadro = requestAnimationFrame(dibujar) }
  function dibujar(ahora) {
    cuadro = 0; if (!S) return; let sigue = false;
    if (S.anim) {
      const { de, a, t0, dur } = S.anim, k = clamp((ahora - t0) / dur, 0, 1);
      // el paso ya se suaviza en estado(): acá avanza parejo
      if (k < 1) sigue = true; else { S.anim = null; S.meta = null }
      mover(de + (a - de) * k); cancelAnimationFrame(cuadro); cuadro = 0;
    }
    if (!G || R.classList.contains('plana')) { if (sigue) pedir(); return }
    const { T, ren, cam } = G, u = S.u;
    if (S.vuelta) { const q = quieto() ? 0 : .86; u.g *= q; u.a *= q; u.z = 1 + (u.z - 1) * q; if (Math.abs(u.g) + Math.abs(u.a) + Math.abs(u.z - 1) * 50 > .05) sigue = true; else { u.g = u.a = 0; u.z = 1; S.vuelta = false } }
    if (S.medir) { S.medir = false; ren.setSize(innerWidth, innerHeight, false); G.libre = libre() }
    // reloj del paso: corre solo cuando el paso está quieto en pantalla; al irse, vuelve rápido al principio
    const tm = !S.anim && Math.abs(S.p - Math.round(S.p)) < 1e-4 && S.pasos[paso()].escena.tiempo;
    if (tm) {
      if (S.mov) { S.t0 ??= ahora - S.tt * 1000; let s = (ahora - S.t0) / 1000; if (s > tm.real + 1.2) { S.t0 = ahora; s = 0 } S.tt = clamp(s, 0, tm.real); sigue = true } else S.t0 = null;
      S.k = tm.dur / tm.real;
    } else { S.t0 = null; if (S.tt > .01) { S.tt *= .8; sigue = true } else S.tt = 0 }
    const est = estado(S.E, S.p), c = est.cam; est.objs = est.objs.map(o => enTiempo(o, S.tt * (S.k || 0)));
    // cámara: entra la caja del paso en la parte libre de la pantalla
    const L = G.libre, H = innerHeight, tan = Math.tan(FOV / 2 * RAD);
    const d = Math.max(c.caja[0] / (tan * L.w / H), c.caja[1] / (tan * L.h / H)) * 1.06 * u.z, esc = d * tan * Math.min(L.w, L.h) / H / u.z / 6.5;
    u.a = clamp(u.a, -85 - c.alto, 85 - c.alto);
    const g = (c.giro + u.g) * RAD, a = (c.alto + u.a) * RAD, O = new T.Vector3(...c.centro);
    cam.position.set(Math.sin(g) * Math.cos(a), Math.sin(a), Math.cos(g) * Math.cos(a)).multiplyScalar(d).add(O); cam.lookAt(O);
    cam.aspect = innerWidth / H; cam.near = d / 50; cam.far = d * 10;
    cam.setViewOffset(innerWidth, H, innerWidth / 2 - (L.x + L.w / 2), H / 2 - (L.y + L.h / 2), innerWidth, H); cam.updateMatrixWorld();

    const usados = new Set(), V = new T.Vector3(), cajas = [];
    for (const o of est.objs) {
      if (o.op < .01 || S.capas[o.capa] === false) continue; usados.add(o.id);
      if (o.tipo === 'etiqueta') {
        let x = G.etqs.get(o.id);
        if (!x) { x = { el: document.createElement('span') }; $('.ev-etqs').append(x.el); G.etqs.set(o.id, x) }
        const cont = o.latex || o.texto;
        if (x.cont !== cont) { x.cont = cont; x.el.className = 'ev-etq ' + (o.clase || ''); if (o.latex) ecuacion(x.el, o.latex, null, false); else x.el.innerHTML = cont }
        V.set(o.pos[0], o.pos[1], o.pos[2] || 0).project(cam);
        const [dx, dy] = o.desvio || [0, 0];
        let px = (V.x + 1) / 2 * innerWidth + dx, py = (1 - V.y) / 2 * H + dy;
        // los carteles no se pisan: el que llega después se corre para arriba o para abajo, lo que quede más cerca
        if (o.clase === 'caja') {
          const w = x.el.offsetWidth, h = x.el.offsetHeight + 2, y0 = py;
          if (Math.abs(V.x) < 1) px = clamp(px, w / 2 + 4, Math.max(w / 2 + 4, innerWidth - w / 2 - 4)); // ni se cortan en el borde
          const choca = y => cajas.some(c => Math.abs(c.x - px) < (c.w + w) / 2 && Math.abs(c.y - y) < (c.h + h) / 2 - .5);
          if (choca(py)) py = cajas.flatMap(c => [c.y - (c.h + h) / 2, c.y + (c.h + h) / 2]).filter(y => !choca(y)).sort((a, b) => Math.abs(a - y0) - Math.abs(b - y0))[0] ?? py;
          cajas.push({ x: px, y: py, w, h });
        }
        x.el.style.cssText = `color:${o.color || '#F3E9DC'};opacity:${V.z < 1 ? o.op : 0};transform:translate(${px.toFixed(1)}px,${py.toFixed(1)}px) translate(-50%,-50%)`;
        continue;
      }
      let x = G.vivos.get(o.id); const P = FQ.vis.piezas[o.tipo];
      if (x && x.tipo !== o.tipo) { borrar(x.m); x = null }
      if (!x) { x = { tipo: o.tipo, m: P.crear(T, o) }; G.esc.add(x.m); G.vivos.set(o.id, x) }
      if (S.sucio || o.vivo || x.esc !== esc) { P.poner(x.m, o, T, esc); x.esc = esc }
    }
    for (const [id, x] of G.vivos) if (!usados.has(id)) { borrar(x.m); G.vivos.delete(id) }
    for (const [id, x] of G.etqs) if (!usados.has(id)) { x.el.remove(); G.etqs.delete(id) }
    S.sucio = false; ren.render(G.esc, cam);
    if (sigue || S.anim) pedir();
  }

  Object.assign(FQ.vis, { abrir, cerrar, estado: (pasos, p) => estado(preparar(pasos), p), resaltar, plano });
})();
