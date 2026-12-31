// Explicación visual · piezas con las que se arman las escenas. No conoce ninguna materia.
// Cada objeto de una escena es {id, tipo, capa, color, op, …}. Dos objetos con el mismo id en dos pasos
// seguidos son "el mismo": el motor pasa de uno al otro de a poco. Coordenadas: x a la derecha, y arriba, z hacia vos.
//
//   flecha    {desde, hasta, grosor}            segmento {desde, hasta, grosor}
//   eje       {desde, hasta, nombre}            punto    {pos, radio}
//   plano     {centro, u, v}  u y v: medio lado de cada dirección
//   curva     {f, x: [a, b], traza}  f: x → y;  traza: qué parte se ve, de 0 a 1
//   grafico   {x: [min, max], y: [min, max], ky}  cuadrícula, ejes y números; ky achica el eje y
//   bloque    {pos, lados: [ancho, alto, fondo], giro}  caja; giro en grados
//   etiqueta  {pos, texto | latex, desvio: [px, px]}  HTML que sigue a un punto de la escena (la dibuja el motor)
//
// Movimiento: cualquier pieza simple puede llevar en: t => ({lo que cambia}), y la escena, tiempo: FQ.vis.reloj(duración).
// t son segundos del problema. En t = 0 tiene que coincidir con el objeto quieto.
//
// Una pieza simple tiene crear(T, o) y poner(malla, o, T, esc). Una compuesta tiene partes(o) → lista de objetos.
(function () {
  const V = (T, a) => new T.Vector3(a[0], a[1], a[2] || 0);
  const mat = (T, o, extra) => new T.MeshStandardMaterial(Object.assign({ color: o.color || '#F3E9DC', roughness: .55, metalness: .05, transparent: true }, extra));
  const color = (m, c) => m.color.set(c || '#F3E9DC').convertSRGBToLinear();
  const pintar = (m, o) => { color(m, o.color); m.opacity = o.op; m.depthWrite = o.op > .95 && !m.userData.vidrio };

  // cilindro de largo 1 apoyado en el origen, para estirarlo con scale
  const cil = T => { const g = new T.CylinderGeometry(1, 1, 1, 14); g.translate(0, .5, 0); return g };
  function apuntar(g, o, T) {
    const a = V(T, o.desde), d = V(T, o.hasta).sub(a), l = d.length();
    g.visible = l > 1e-3; if (!g.visible) return 0;
    g.position.copy(a); g.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
    return l;
  }

  const piezas = {
    flecha: {
      crear(T, o) {
        const g = new T.Group(), m = mat(T, o), punta = new T.ConeGeometry(1, 1, 20); punta.translate(0, .5, 0);
        g.add(new T.Mesh(cil(T), m), new T.Mesh(punta, m)); return g;
      },
      poner(g, o, T, esc) {
        const l = apuntar(g, o, T); if (!l) return;
        const r = (o.grosor || .07) * esc, p = Math.min(r * 7, l * .5);
        g.children[0].scale.set(r, l - p * .9, r);
        g.children[1].scale.set(Math.min(r * 2.7, p * .5), p, Math.min(r * 2.7, p * .5)); g.children[1].position.y = l - p;
        pintar(g.children[0].material, o);
      }
    },
    segmento: {
      crear(T, o) { const g = new T.Group(); g.add(new T.Mesh(cil(T), mat(T, o))); return g },
      poner(g, o, T, esc) { const l = apuntar(g, o, T), r = (o.grosor || .07) * esc; if (l) g.children[0].scale.set(r, l, r); pintar(g.children[0].material, o) }
    },
    punto: {
      crear(T, o) { return new T.Mesh(new T.SphereGeometry(1, 28, 20), mat(T, o)) },
      poner(m, o, T, esc) { m.position.copy(V(T, o.pos)); m.scale.setScalar(Math.max(1e-4, (o.radio || .15) * esc * Math.min(1, .3 + o.op))); pintar(m.material, o) }
    },
    plano: {
      crear(T, o) {
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(12), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
        const m = new T.MeshBasicMaterial({ transparent: true, side: T.DoubleSide, depthWrite: false }); m.userData.vidrio = true;
        const cara = new T.Mesh(g, m), eg = new T.BufferGeometry(); eg.setAttribute('position', g.attributes.position); eg.setIndex([0, 1, 1, 2, 2, 3, 3, 0]);
        const borde = new T.LineSegments(eg, new T.LineBasicMaterial({ transparent: true })); cara.renderOrder = 1;
        cara.frustumCulled = borde.frustumCulled = false;
        const G = new T.Group(); G.add(cara, borde); return G;
      },
      poner(G, o) {
        const p = G.children[0].geometry.attributes.position, c = o.centro, { u, v } = o;
        [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([s, t], i) => p.setXYZ(i, ...[0, 1, 2].map(k => (c[k] || 0) + s * (u[k] || 0) + t * (v[k] || 0))));
        p.needsUpdate = true;
        const [a, b] = G.children; color(a.material, o.color); a.material.opacity = o.op * (o.vidrio || .2); color(b.material, o.color); b.material.opacity = o.op * .7;
      }
    },
    curva: {
      crear(T, o) { const m = new T.Mesh(new T.BufferGeometry(), mat(T, o)); m.frustumCulled = false; return m },
      poner(m, o, T, esc) {
        const t = o.traza ?? 1; m.visible = t > .01; if (!m.visible) return;
        const [a, b] = o.x, n = 80, pts = Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * t * i / n; return new T.Vector3(x, o.f(x), 0) });
        m.geometry.dispose(); m.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(pts), 120, (o.grosor || .08) * esc, 8);
        pintar(m.material, o);
      }
    },
    grilla: {
      crear(T, o) { const l = new T.LineSegments(new T.BufferGeometry(), new T.LineBasicMaterial({ color: '#F3E9DC', transparent: true })); l.frustumCulled = false; return l },
      poner(l, o, T) {
        const v = [], [x0, x1] = o.x, [y0, y1] = o.y;
        for (const x of o.xs) v.push(x, y0, 0, x, y1, 0); for (const y of o.ys) v.push(x0, y, 0, x1, y, 0);
        l.geometry.dispose(); l.geometry = new T.BufferGeometry(); l.geometry.setAttribute('position', new T.Float32BufferAttribute(v, 3)); l.material.opacity = o.op * .11;
      }
    },
    bloque: {
      crear(T, o) {
        const g = new T.BoxGeometry(1, 1, 1), G = new T.Group(); G.add(new T.Mesh(g, mat(T, o)), new T.LineSegments(new T.EdgesGeometry(g), new T.LineBasicMaterial({ transparent: true }))); return G;
      },
      poner(G, o, T) {
        G.position.copy(V(T, o.pos)); G.scale.set(...o.lados); G.rotation.z = (o.giro || 0) * Math.PI / 180;
        const [a, b] = G.children; pintar(a.material, o); color(b.material, '#FFF6DA'); b.material.opacity = o.op * .55;
      }
    },
    etiqueta: {}, // HTML: la maneja el motor

    // ---- compuestas ----
    eje: {
      partes: o => [
        { ...o, id: o.id + '/f', tipo: 'flecha', grosor: o.grosor || .022 },
        ...(o.nombre ? [{ id: o.id + '/n', tipo: 'etiqueta', capa: o.capa, color: o.color, op: o.op, pos: o.hasta, texto: `<i>${o.nombre}</i>`, desvio: o.desvio || [14, 0] }] : [])]
    },
    grafico: {
      partes(o) {
        const c = '#A89C90', ky = o.ky || 1, [x0, x1] = o.x, [y0, y1] = o.y, base = { capa: o.capa || 'ejes', color: c, op: o.op };
        const paso = L => { const e = 10 ** Math.floor(Math.log10(L / 6)); return [1, 2, 5, 10].map(k => k * e).find(k => L / k <= 8) };
        const marcas = (a, b) => { const p = Math.max(1, paso(b - a)), r = []; for (let v = Math.ceil(a / p) * p; v <= b + 1e-9; v += p) r.push(v); return r };
        const xs = marcas(x0, x1), vy = marcas(y0 / ky, y1 / ky), num = v => String(v).replace('-', '−');
        return [
          { ...base, id: o.id + '/g', tipo: 'grilla', x: o.x, y: o.y, xs, ys: vy.map(v => v * ky) },
          { ...base, id: o.id + '/x', tipo: 'eje', desde: [x0, 0, 0], hasta: [x1, 0, 0], nombre: 'x' },
          { ...base, id: o.id + '/y', tipo: 'eje', desde: [0, y0, 0], hasta: [0, y1, 0], nombre: 'y', desvio: [0, -14] },
          ...xs.filter(v => v && v < x1 - .3).map(v => ({ ...base, id: `${o.id}/x${v}`, tipo: 'etiqueta', pos: [v, 0, 0], texto: num(v), desvio: [0, 13], clase: 'num' })),
          ...vy.filter(v => v && v * ky < y1 - .3).map(v => ({ ...base, id: `${o.id}/y${v}`, tipo: 'etiqueta', pos: [0, v * ky, 0], texto: num(v), desvio: [-15, 0], clase: 'num' }))];
      }
    }
  };

  // Desarma las compuestas hasta que queden solo piezas simples, con op siempre puesto.
  const simples = objs => objs.flatMap(o => {
    const p = piezas[o.tipo]; if (!p) throw new Error(`Explicación visual: no existe la pieza "${o.tipo}" (objeto ${o.id})`);
    const x = { ...o, op: o.op ?? 1 };
    return p.partes ? simples(p.partes(x)) : [x];
  });

  // Encuadre que contiene todos los puntos dados: {centro, caja: [medio ancho, medio alto]}
  const encuadre = (pts, aire = 1) => {
    const X = pts.map(p => p[0]), Y = pts.map(p => p[1]), a = Math.min(...X), b = Math.max(...X), c = Math.min(...Y), d = Math.max(...Y);
    return { centro: [(a + b) / 2, (c + d) / 2, 0], caja: [(b - a) / 2 + aire, (d - c) / 2 + aire] };
  };

  // Reloj de una escena con movimiento. dur: segundos del problema; en pantalla dura entre 2 y 3,6 segundos.
  const reloj = dur => ({ dur, real: Math.min(3.6, Math.max(2, dur)) });

  // Ayudas para escribir LaTeX con números: decimales con coma, negativos entre paréntesis, términos con signo.
  const tex = {
    n: x => String(+(+x).toFixed(4)).replace('.', '{,}'),
    p: x => x < 0 ? `(${tex.n(x)})` : tex.n(x),
    // lineal([2, -1], ['x', 'y']) → "2x - y"
    lineal: (ks, vs) => ks.reduce((s, k, i) => { if (!k) return s; const a = Math.abs(k), t = (a === 1 && vs[i] ? '' : tex.n(a)) + vs[i]; return s + (s ? (k < 0 ? ' - ' : ' + ') : k < 0 ? '-' : '') + t }, '') || '0'
  };

  FQ.vis = { piezas, simples, encuadre, reloj, tex, lista: {} };
  // Registro: cada archivo de contenido/ llama a FQ.explicacion({id, materia, titulo, capas, pasos})
  FQ.explicacion = e => { FQ.vis.lista[e.id] = e };
})();
