// Mundo 3D de cada materia: una isla con un camino, una parada por región, el héroe que avanza y un guardián en cada parada.
// El paisaje de cada materia está en js/mundo/islas/ y el aspecto (materiales, luz, cielo) en js/mundo/aspecto.js. Three.js (js/lib/) se carga recién al abrir el primer mundo.
// El motor del juego (engine.js) llama a FQ.mundo.abrir(datos); si algo falla, queda la lista de siempre.
(() => {
  FQ.islas = {};
  const $ = id => document.getElementById(id), quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) };
  const mezcla = (a, b, t) => a + (b - a) * t;
  // ruido suave y repetible: la isla es siempre la misma
  const azar = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s) };
  const ruido = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = suave(0, 1, x - i), v = suave(0, 1, y - j); return mezcla(mezcla(azar(i, j), azar(i + 1, j), u), mezcla(azar(i, j + 1), azar(i + 1, j + 1), u), v) };

  let T, ren, cam, A, C = null, corre = 0, antes = 0, D = null, sel = 0, lentos = 0, rapidos = 0, bajo = false, calidad = (navigator.deviceMemory || 8) < 6 ? 1.75 : 2, carga;
  const mundos = {};

  function three() {
    return carga ||= new Promise((ok, mal) => { if (globalThis.THREE) return ok(); const s = document.createElement('script'); s.src = 'js/lib/three.min.js'; s.onload = ok; s.onerror = () => { carga = null; mal(new Error('sin Three.js')) }; document.head.append(s) })
      .then(() => { T = globalThis.THREE; if (!ren) iniciar() });
  }
  const col = c => new T.Color(c).convertSRGBToLinear();

  function iniciar() {
    ren = new T.WebGLRenderer({ canvas: $('mundoC'), antialias: false, powerPreference: 'high-performance' });
    ren.outputEncoding = T.sRGBEncoding; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.5; ren.info.autoReset = false; ren.shadowMap.autoUpdate = false; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap;
    A = FQ.aspecto(T, ren); cam = new T.PerspectiveCamera(46, 1, 1, 160);
    $('mundoC').addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(corre); corre = 0; D?.falla?.() });
    gestos(); addEventListener('resize', medir);
  }

  // ---------- taller: muchas piezas simples unidas en una sola malla, con el color en los vértices ----------
  function taller() {
    const METAL = new Set(['#C8922F', '#8A6224', '#454046', '#2E2A2D', '#D9A441', '#8C2A1A']), piezas = [], P = piezas, m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler();
    const t = {
      // pon(geometría, color, [x,y,z], [rotación], escala o [sx,sy,sz])
      pon(g, c, p, r = [0, 0, 0], s = 1) { s = Array.isArray(s) ? s : [s, s, s]; m.compose(new T.Vector3(...p), q.setFromEuler(e.set(...r)), new T.Vector3(...s)); const n = g.index ? g.toNonIndexed() : g.clone(); n.applyMatrix4(m); P.push([n, col(c), METAL.has(c) ? 1 : 0]); return t },
      caja: (w, h, d) => new T.BoxGeometry(w, h, d), cil: (a, b, h, n = 16) => new T.CylinderGeometry(a, b, h, n), cono: (r, h, n = 16) => new T.ConeGeometry(r, h, n),
      bola: (r, n = 14) => new T.SphereGeometry(r, n, Math.ceil(n * .7)), aro: (r, g, n = 40, arco = 6.2832) => new T.TorusGeometry(r, g, 10, n, arco), 
      // roca de caras filosas: una forma simple con los vértices corridos (los compartidos se corren igual)
      tosca(g, fuerza, semilla = 1) { g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.round(p.getX(i) * 50), b = Math.round(p.getY(i) * 50), d = Math.round(p.getZ(i) * 50), k = j => (azar(a + semilla * 7 + j * 13, b + d * 3.7 + j) - .5) * 2 * fuerza; p.setXYZ(i, p.getX(i) + k(1), p.getY(i) + k(2), p.getZ(i) + k(3)) } g.computeVertexNormals(); return g },
      // piedra partida: una esfera cortada por planos al azar, con caras grandes y aristas netas
      partida(g, cortes, n, estira = 1) { const K = Array.from({ length: cortes }, (_, i) => { const a = azar(i, n * 3.1) * 6.283, c = azar(i + 9, n * 1.7) * 2 - 1, s = Math.sqrt(1 - c * c); return [Math.cos(a) * s, c * estira, Math.sin(a) * s, .68 + azar(i, n + 21) * .3] }); g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position; g.computeBoundingSphere(); const R = g.boundingSphere.radius; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), l = Math.hypot(x, y, z) || 1; let e = 1; for (const [a, b, c, d] of K) { const u = (x * a + y * b + z * c) / l; if (u > 0) e = Math.min(e, d / u * R / l) } p.setXYZ(i, x * e, y * e, z * e) } g.computeVertexNormals(); return g },
      roca: (r, n = 1) => t.partida(new T.IcosahedronGeometry(r, r > .5 ? 4 : r > .22 ? 3 : 1), 15, n),
      // aguja de obsidiana: cono de lados cortados, que se afina en escalones
      pico(r, h, n = 1) { const g = new T.CylinderGeometry(r * .06, r, h, 18, 7), p = g.attributes.position, L = Array.from({ length: 6 }, (_, i) => [i * 1.047 + azar(i, n) * .7, .7 + azar(i, n + 4) * .3, (azar(i, n + 8) - .3) * .5]); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) / h + .5, z = p.getZ(i), l = Math.hypot(x, z); if (l < 1e-5) continue; const a = Math.atan2(z, x), R = r * (1 - y * .94); let e = R; for (const [b, d, q] of L) { const c = Math.cos(a - b); if (c > .05) e = Math.min(e, R * (d - q * y * .6) / c) } p.setXYZ(i, x / l * e * Math.min(1, l / R), p.getY(i), z / l * e * Math.min(1, l / R)) } const q = g.toNonIndexed(); q.computeVertexNormals(); return q },
      // columna de basalto: prisma hexagonal con el canto gastado
      hex(r, h) { const g = new T.LatheGeometry([[0, h], [r * .84, h], [r, h - r * .17], [r, 0]].reverse().map(q => new T.Vector2(...q)), 6).toNonIndexed(); g.computeVertexNormals(); return g },
      tubo: (pts, r, n = 30) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), n, r, 8, false),
      // una malla por franja de la isla (de sur a norte): las que quedan fuera de la vista no se dibujan
      mallas(mat, ancho = 6) { const F = {}; for (const q of P) { q[0].computeBoundingBox(); const b = q[0].boundingBox; (F[Math.round((b.min.z + b.max.z) / 2 / ancho)] ||= []).push(q) } return Object.values(F).map(f => t.malla(mat, f)) },
      malla(mat, P = piezas) {
        let n = 0; for (const [g] of P) n += g.attributes.position.count;
        const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), cl = new Float32Array(n * 3), me = new Float32Array(n), lu = new Float32Array(n * 3); let o = 0;
        for (const [g, c, k] of P) { me.fill(k, o, o + g.attributes.position.count); pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); for (let i = 0; i < g.attributes.position.count; i++) cl.set([c.r, c.g, c.b], (o + i) * 3); o += g.attributes.position.count; g.dispose() }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setAttribute('color', new T.BufferAttribute(cl, 3)); g.setAttribute('met', new T.BufferAttribute(me, 1)); for (let i = 0; i < n; i++) lu.set([.3, .08, .012], i * 3); g.setAttribute('luz', new T.BufferAttribute(lu, 3));
        const k = new T.Mesh(g, mat || A.piedra(new T.MeshStandardMaterial({ vertexColors: true }))); k.castShadow = k.receiveShadow = true; return k;
      }
    };
    return t;
  }

  // ---------- construir un mundo ----------
  function construir(id, n) {
    const I = FQ.islas[id], esc = new T.Scene(), M = { I, esc, anima: [], paradas: [] };
    const cielo = A.cielo(I); M.cielo = cielo.malla; M.cielo.renderOrder = 4; esc.add(cielo.malla); esc.environment = cielo.entorno; esc.fog = new T.Fog(col(I.niebla), 40, 95);
    esc.add(new T.HemisphereLight(col(I.luzCielo), col(I.luzSuelo), I.ambiente ?? .62)); M.anima.push(t => A.reloj.value = t % 900);
    const sol = M.sol = new T.DirectionalLight(col(I.sol), I.fuerza ?? 1.02); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -.0006; sol.shadow.normalBias = .035;
    Object.assign(sol.shadow.camera, { left: -15, right: 15, top: 17, bottom: -17, near: 1, far: 70 }); esc.add(sol, sol.target);

    // camino: curva suave por todos los puntos; los que tienen "p" son paradas
    const curva = new T.CatmullRomCurve3(I.camino.map(p => new T.Vector3(p[0], p[1], p[2])), false, 'centripetal'), NC = 420;
    const pts = M.pts = curva.getPoints(NC), largo = M.largo = [0]; for (let i = 1; i <= NC; i++) largo[i] = largo[i - 1] + pts[i].distanceTo(pts[i - 1]);
    M.en = s => { s = Math.min(largo[NC], Math.max(0, s)); let a = 0, b = NC; while (b - a > 1) { const k = a + b >> 1; if (largo[k] <= s) a = k; else b = k } return pts[a].clone().lerp(pts[b], (s - largo[a]) / (largo[b] - largo[a] || 1)) };
    const idx = I.camino.map((p, i) => p[3] ? i : -1).filter(i => i >= 0).slice(0, n); // un punto de control está justo en i/(total − 1)
    const sP = idx.map(i => largo[Math.round(i / (I.camino.length - 1) * NC)]);

    const rios = (I.rios || []).map(r => ({ ancho: r.ancho, pts: new T.CatmullRomCurve3(r.por.map(p => new T.Vector3(p[0], 0, p[1]))).getPoints(70) }));
    // altura del terreno: la isla propone y el camino y las plazas mandan cerca de ellos
    // puntos del camino y de los ríos agrupados por franjas: cada consulta mira solo los cercanos
    const franjas = (ps, r) => { const f = {}; for (const p of ps) for (let k = Math.floor(p.z - r); k <= Math.floor(p.z + r); k++) (f[k] ||= []).push(p); return f }, fC = franjas(pts.filter((p, i) => i % 3 === 0), 2.2); for (const r of rios) r.f = franjas(r.pts, r.ancho + 1.4);
    const alto = M.alto = (x, z) => {
      let h = I.altura(x, z, ruido, suave), d = 1e9, y = 0;
      for (const p of fC[Math.floor(z)] || []) { const q = (p.x - x) ** 2 + (p.z - z) ** 2; if (q < d) { d = q; y = p.y } }
      h = mezcla(y, h, suave(.7, 2.1, Math.sqrt(d)));
      for (const [px, pz, r, py] of I.plazas) h = mezcla(py, h, suave(r, r + 1.1, Math.hypot(x - px, z - pz)));
      // los ríos cortan todo, hasta el camino: ahí va un puente
      for (const r of rios) { let m = 1e9; for (const p of r.f[Math.floor(z)] || []) m = Math.min(m, (p.x - x) ** 2 + (p.z - z) ** 2); m = Math.sqrt(m) + (ruido(x * 1.3, z * 1.3) - .5) * .5; if (m < r.ancho + 1) h = mezcla(Math.min(h, -1.1), h, suave(r.ancho - .25, r.ancho + .55, m)) }
      return h;
    };
    const [x0, x1, z0, z1] = I.caja, paso = .17, nx = Math.round((x1 - x0) / paso), nz = Math.round((z1 - z0) / paso);
    const gT = new T.PlaneGeometry(x1 - x0, z1 - z0, nx, nz); gT.rotateX(-Math.PI / 2); gT.translate((x0 + x1) / 2, 0, (z0 + z1) / 2);
    const P = gT.attributes.position; for (let i = 0; i < P.count; i++) P.setY(i, alto(P.getX(i), P.getZ(i))); gT.computeVertexNormals();
    // rincones: cuánto más bajo está cada punto que lo que lo rodea
    const fila = nx + 1, hs = new Float32Array(P.count), cerca = new Float32Array(P.count); for (let i = 0; i < P.count; i++) hs[i] = P.getY(i);
    const media = (de, r) => { const a = new Float32Array(de.length), b = new Float32Array(de.length), pasa = (x, y, n, m, s1, s2) => { for (let j = 0; j < m; j++) { let s = 0, c = 0; for (let i = -r; i < n; i++) { if (i + r < n) { s += x[j * s2 + (i + r) * s1]; c++ } if (i - r - 1 >= 0) { s -= x[j * s2 + (i - r - 1) * s1]; c-- } if (i >= 0) y[j * s2 + i * s1] = s / c } } }; pasa(de, a, fila, nz + 1, 1, fila); pasa(a, b, nz + 1, fila, fila, 1); return b };
    { const a = media(hs, 3), b = media(hs, 9); for (let i = 0; i < P.count; i++) cerca[i] = Math.max(0, (a[i] - hs[i]) * 1.5) + Math.max(0, (b[i] - hs[i]) * .5) }
    M.piso = (x, z) => { const u = Math.min(nx - 1e-3, Math.max(0, (x - x0) / (x1 - x0) * nx)), v = Math.min(nz - 1e-3, Math.max(0, (z - z0) / (z1 - z0) * nz)), i = u | 0, j = v | 0, k = j * fila + i; return mezcla(mezcla(hs[k], hs[k + 1], u - i), mezcla(hs[k + fila], hs[k + fila + 1], u - i), v - j) };
    const mT = A.terreno(I), ixT = gT.index.array; for (let f = 0, d = 26; f < nz; f += d) { const g = new T.BufferGeometry(), n = Math.min(nz, f + d), e = new T.Vector3((x0 + x1) / 2, 1.5, z0 + (f + n) / 2 * (z1 - z0) / nz); for (const k of ['position', 'normal', 'uv']) g.setAttribute(k, gT.attributes[k]); g.setIndex(new T.BufferAttribute(ixT.slice(f * nx * 6, n * nx * 6), 1)); g.boundingSphere = new T.Sphere(e, Math.hypot((x1 - x0) / 2, (n - f) / 2 * (z1 - z0) / nz, 4)); const s = new T.Mesh(g, mT); s.receiveShadow = true; s.renderOrder = 1; esc.add(s); (M.suelos ||= []).push(g) }

    // mar: cada vértice sabe cuán hondo es, así la espuma sigue la costa
    const gM = new T.PlaneGeometry(240, 240, 1, 1), gC = new T.PlaneGeometry(x1 - x0, z1 - z0, 90, 150); gC.rotateX(-Math.PI / 2); gC.translate((x0 + x1) / 2, 0, (z0 + z1) / 2); gM.rotateX(-Math.PI / 2);
    const poner = (g, f) => { const p = g.attributes.position, a = new Float32Array(p.count); for (let i = 0; i < p.count; i++) a[i] = f(p.getX(i), p.getZ(i)); g.setAttribute('hondo', new T.BufferAttribute(a, 1)) };
    poner(gC, (x, z) => Math.max(-1.6, M.piso(x, z))); poner(gM, () => -1.6);
    const uM = { t: { value: 0 }, a: { value: col(I.mar[0]) }, b: { value: col(I.mar[1]) }, fc: { value: col(I.niebla) }, fn: { value: 40 }, ff: { value: 95 } };
    const mM = I.lava ? A.lava(uM) : new T.ShaderMaterial({ uniforms: uM, vertexShader: 'attribute float hondo;varying float vH,vF;varying vec2 vP;void main(){vH=hondo;vP=position.xz;vec4 m=modelViewMatrix*vec4(position,1.);vF=-m.z;gl_Position=projectionMatrix*m;}',
      fragmentShader: `varying float vH,vF;varying vec2 vP;uniform float t,fn,ff;uniform vec3 a,b,fc;
      float o(vec2 p){return sin(p.x*1.3+t*.7+sin(p.y*.9+t*.4)*1.6)*sin(p.y*1.7-t*.5+sin(p.x*.7)*1.4);}
      void main(){vec3 c=mix(a,b,smoothstep(-1.5,-.15,vH));float w=o(vP);c+=.05*smoothstep(.55,.9,w);
      float l=sin(vH*9.+t*1.1+w*.9);c=mix(c,vec3(.93,.97,.95),smoothstep(.72,.92,l)*smoothstep(-.95,-.25,vH)*.7+smoothstep(-.16,-.02,vH)*.85);
      gl_FragColor=vec4(mix(c,fc,smoothstep(fn,ff,vF)),1.);gl_FragColor=linearToOutputTexel(gl_FragColor);}` });
    const mar = new T.Mesh(gC, mM), lejos = new T.Mesh(gM, mM); mar.renderOrder = 2; lejos.renderOrder = 3; mar.position.y = .02; lejos.position.y = -.08; esc.add(lejos, mar); M.anima.push(t => uM.t.value = t); M.niebla = (a, b) => { esc.fog.near = uM.fn.value = a; esc.fog.far = uM.ff.value = b };

    // camino de losas: una cinta que sigue la curva; el oro del tramo ganado lo pone el material
    const cinta = (ancho, sube) => { const g = new T.BufferGeometry(), v = [], u = [], ix = [], t = new T.Vector3(); for (let i = 0; i <= NC; i++) { t.subVectors(pts[Math.min(NC, i + 1)], pts[Math.max(0, i - 1)]); const k = Math.hypot(t.x, t.z) || 1, a = -t.z / k * ancho / 2, b = t.x / k * ancho / 2, p = pts[i]; v.push(p.x + a, p.y + sube, p.z + b, p.x - a, p.y + sube, p.z - b); u.push(0, largo[i] / 1.3, 1, largo[i] / 1.3); if (i) { const q = i * 2; ix.push(q - 2, q, q - 1, q - 1, q, q + 1) } } g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); return g };
    { const g = cinta(1.16, .055), m = new T.Mesh(g, A.camino(I.senda[0])); m.receiveShadow = true; esc.add(m); M.senda = m; M.ganado = s => { m.material.uS.value = M.oroS = s } }

    // paradas
    const tJ = taller(), tB = taller(); // tB: lo que brilla solo (brasas, ventanas, runas)
    puentes(M, tJ, alto);
    idx.forEach((ic, i) => {
      const p = new T.Vector3(...I.camino[ic].slice(0, 3)), g = new T.Group(); g.position.copy(p); g.position.y += .05;
      tJ.pon(tJ.cil(1.06, 1.24, .34, 8), '#3A3B42', [p.x, p.y, p.z], [0, .39, 0]).pon(tJ.aro(.9, .022, 64), '#D9A441', [p.x, p.y + .175, p.z], [Math.PI / 2, 0, 0]);
      for (let k = 0; k < 4; k++) { const w = k * Math.PI / 2 + .785; tJ.pon(tJ.hex(.085, .34), '#2E2A2D', [p.x + Math.cos(w) * 1.05, p.y + .1, p.z + Math.sin(w) * 1.05]).pon(tJ.cono(.07, .12, 6), '#D9A441', [p.x + Math.cos(w) * 1.05, p.y + .5, p.z + Math.sin(w) * 1.05]) }
      const base = new T.Mesh(new T.CylinderGeometry(.78, .84, .12, 64), new T.MeshStandardMaterial({ roughness: .3, metalness: .9 })); base.position.y = .17; base.castShadow = base.receiveShadow = true;
      const cara = document.createElement('canvas'); cara.width = cara.height = 256; const tc = new T.CanvasTexture(cara); tc.encoding = T.sRGBEncoding; tc.anisotropy = 8;
      const tapa = new T.Mesh(new T.CircleGeometry(.77, 64), new T.MeshStandardMaterial({ map: tc, emissiveMap: tc, emissive: 0xffffff, roughness: .38, metalness: .2 })); tapa.rotation.x = -Math.PI / 2; tapa.position.y = .232; tapa.receiveShadow = true;
      const halo = new T.Mesh(new T.PlaneGeometry(3.6, 3.6), new T.ShaderMaterial({ uniforms: { o: { value: 0 } }, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 q;uniform float o;void main(){float r=length(q)*1.8;float a=smoothstep(.035,.0,abs(r-1.02))*2.2+exp(-abs(r-1.)*5.)*.42*smoothstep(1.8,1.3,r);gl_FragColor=vec4(vec3(1.9,.95,.24)*a*o,1.);' + A.SALIDA + '}' })); halo.rotation.x = -Math.PI / 2; halo.position.y = .2;
      g.add(base, tapa, halo); esc.add(g);
      M.paradas.push({ p, s: sP[i], g, base, halo, cara, tc, pinta(est) { const x = cara.getContext('2d'), C = { hecha: ['#E9B44C', '#B97A1C', '#2A1804', '#E0A63C', .28], sig: ['#2A1A16', '#120B0C', '#FFC766', '#FF9A3A', 1.1], abierta: ['#2B2C33', '#15161B', '#F0D9A4', '#C8922F', .5], cerrada: ['#33353C', '#1D1E24', '#878B98', '#4A4D57', .2] }[est], f = x.createRadialGradient(128, 110, 10, 128, 128, 128);
        f.addColorStop(0, C[0]); f.addColorStop(1, C[1]); x.fillStyle = f; x.fillRect(0, 0, 256, 256); x.strokeStyle = x.fillStyle = C[2]; x.globalAlpha = .55; x.lineWidth = 2.5; x.beginPath(); x.arc(128, 128, 104, 0, 7); x.stroke(); x.lineWidth = 2; for (let k = 0; k < 48; k++) { const w = k / 48 * 6.2832, e = k % 4 ? 110 : 106; x.beginPath(); x.moveTo(128 + Math.cos(w) * e, 128 + Math.sin(w) * e); x.lineTo(128 + Math.cos(w) * 116, 128 + Math.sin(w) * 116); x.stroke() } x.globalAlpha = 1;
        if (est === 'hecha') { x.lineWidth = 13; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(88, 132); x.lineTo(118, 162); x.lineTo(172, 96); x.stroke() } else { x.font = '500 138px Cinzel, Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(i + 1, 128, 138) } tapa.material.emissiveIntensity = C[4]; tc.needsUpdate = true; base.material.color.copy(col(C[3])); this.est = est } });
    });
    const tV = []; // los volcanes llevan su propio material: las coladas salen del relieve
    I.armar({ T, M, t: tJ, b: tB, taller, piedra: A.piedra, alto, piso: M.piso, col, azar, ruido, suave, charco(x, y, z, r) { const g = new T.CircleGeometry(r, 40); g.rotateX(-Math.PI / 2); g.translate(x, y, z); g.setAttribute('hondo', new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(-.75), 1)); esc.add(new T.Mesh(g, mM)) }, volcan(x, z, r, h, y) {
      const t = taller(), g = new T.CylinderGeometry(r * .17, r, h, 132, 54, true), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const k = p.getY(i) / h + .5, a = Math.atan2(p.getZ(i), p.getX(i)), cx = Math.cos(a), sz = Math.sin(a), s = x * 3.7;
        const lomo = 1 - Math.abs(ruido(cx * 4.2 + s + 20, sz * 4.2 + k * .8 + 20) * 2 - 1), fino = ruido(cx * 11 + s + 40, sz * 11 + k * 5 + 40) - .5, perfil = mezcla(1, .17, 1 - Math.pow(Math.max(0, 1 - k), 1.55)), R = r * perfil * (1 + (lomo - .55) * .42 * (1 - k * .45) + fino * .13);
        p.setXYZ(i, cx * R, p.getY(i) + (k > .97 ? (ruido(cx * 3 + 9, sz * 3 + s + 9) - .5) * h * .13 : (ruido(cx * 6 + 30, sz * 6 + k * 9 + 30) - .5) * h * .03), sz * R) }
      g.computeVertexNormals(); t.pon(g, '#34353D', [x, y + h / 2, z], [0, Math.PI, 0]); tV.push(t.malla(A.piedra(new T.MeshStandardMaterial({ vertexColors: true }), [x, z, h, y])));
    } });
    const luces = (M.halos || []).map(([x, y, z, r, c, p]) => [x, y, z, r * 1.75, c.map(v => v * (.6 + (p ?? 1)))]); for (const r of rios) for (let i = 2; i < r.pts.length; i += 5) luces.push([r.pts[i].x, -.35, r.pts[i].z, 3.1, [1.5, .42, .06]]);
    for (const k of [...tJ.mallas(A.piedra(new T.MeshStandardMaterial({ vertexColors: true }))), ...tV]) { A.iluminar(k.geometry, luces, M.piso); esc.add(k) } A.iluminar(gT, luces, null, cerca); for (const g of M.suelos) for (const k of ['luz', 'ocl']) g.setAttribute(k, gT.attributes[k]); A.iluminar(M.senda.geometry, luces);
    { const m = tB.malla(new T.MeshBasicMaterial({ vertexColors: true, color: new T.Color(2.6, 2.2, 1.9) })); m.castShadow = m.receiveShadow = false; esc.add(m) } resplandor(M); if (M.fuegos) esc.add(A.llamas(M.fuegos)); if (I.nubes) esc.add(A.niebla(I.nubes, ...I.nube)); chispas(M);
    return M;
  }

  // donde el camino cruza un río: losas, arco y pretiles con cadenas
  function puentes(M, t, alto) {
    const { pts, largo } = M; let desde = -1;
    for (let i = 0; i < pts.length; i++) {
      const hueco = alto(pts[i].x, pts[i].z) < pts[i].y - .22; if (hueco && desde < 0) desde = i; if (hueco || desde < 0) continue;
      const a = largo[desde] - .35, b = largo[i] + .35, n = Math.ceil((b - a) / .3); desde = -1; let ant = null;
      for (let k = 0; k <= n; k++) {
        const u = k / n, p = M.en(a + (b - a) * u), q = M.en(a + (b - a) * u + .1), g = -Math.atan2(q.z - p.z, q.x - p.x), arco = .25 + 1.15 * (2 * u - 1) ** 2, nx = Math.sin(g), nz = Math.cos(g);
        t.pon(t.caja(.285, arco, 1.24), k % 2 ? '#6A605A' : '#585050', [p.x, p.y - .01 - arco / 2, p.z], [0, g, 0]);
        if (k % 3 === 0) for (const s of [-1, 1]) { const o = [p.x + nx * s * .58, p.y, p.z + nz * s * .58]; t.pon(t.caja(.17, .62, .17), '#4A4341', [o[0], o[1] + .24, o[2]], [0, g, 0]).pon(t.cono(.13, .2, 4), '#D9A441', [o[0], o[1] + .64, o[2]], [0, g + .785, 0]); if (ant) { const v = ant[s < 0 ? 0 : 1]; t.pon(t.tubo([[v[0], v[1] + .46, v[2]], [(v[0] + o[0]) / 2, (v[1] + o[1]) / 2 + .27, (v[2] + o[2]) / 2], [o[0], o[1] + .46, o[2]]], .028, 8), '#8A7A5A', [0, 0, 0]) } }
        if (k % 3 === 0) ant = [-1, 1].map(s => [p.x + nx * s * .58, p.y, p.z + nz * s * .58]);
      }
    }
  }

  // halos de luz alrededor del fuego: M.halos = [[x, y, z, tamaño, [r, g, b], parpadeo]]
  function resplandor(M) {
    const L = M.halos || []; if (!L.length) return; const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(L.flatMap(h => h.slice(0, 3)), 3)); g.setAttribute('tono', new T.Float32BufferAttribute(L.flatMap(h => h[4]), 3)); g.setAttribute('tam', new T.Float32BufferAttribute(L.flatMap((h, i) => [h[3], h[5] ?? 1, i]), 3));
    const u = M.halosU = { t: { value: 0 }, e: { value: 600 } }, m = new T.Points(g, new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'attribute vec3 tono,tam;uniform float t,e;varying vec3 k;void main(){k=tono*(1.-.22*tam.y*(.5+.5*sin(t*7.+tam.z*2.3)*sin(t*3.1+tam.z)));vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=min(tam.x*e/-m.z,900.);m.z+=tam.x*.45;gl_Position=projectionMatrix*m;}', fragmentShader: 'varying vec3 k;void main(){float d=max(0.,1.-2.*length(gl_PointCoord-.5));gl_FragColor=vec4(k*d*d*d*.3,1.);' + A.SALIDA + '}' }));
    m.frustumCulled = false; M.esc.add(m); M.anima.push(s => u.t.value = s);
  }

  // brasas y polvo: un solo conjunto de puntos que se reutiliza
  function chispas(M) {
    const N = 220, g = new T.BufferGeometry(), p = new Float32Array(N * 3).fill(-99), c = new Float32Array(N * 4), z = new Float32Array(N), V = Array.from({ length: N }, () => ({ v: 0 })); let sig = 0;
    g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('tono', new T.BufferAttribute(c, 4)); g.setAttribute('tam', new T.BufferAttribute(z, 1));
    const u = { e: { value: 600 } }, m = new T.Points(g, new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader: 'attribute vec4 tono;attribute float tam;uniform float e;varying vec4 k;varying float b;void main(){k=tono;b=step(tam,.3);vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=tam*e/-m.z;gl_Position=projectionMatrix*m;}', fragmentShader: 'varying vec4 k;varying float b;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(pow(k.rgb,vec3(2.2))*mix(1.,4.5,b),k.a*mix(pow(smoothstep(.5,.0,d),1.6)*.7,smoothstep(.5,.18,d),b));' + A.SALIDA + '}' })); m.frustumCulled = false; M.esc.add(m); M.puntos = u;
    M.suelta = (o, k, f) => { while (k--) { const i = sig++ % N; V[i] = { v: 1, x: o.x, y: o.y, z: o.z, vx: 0, vy: 0, vz: 0, dur: 1, tam: .1, c: [1, .7, .2], g: 0, ...f(Math.random) }; V[i].x += V[i].dx || 0; V[i].y += V[i].dy || 0; V[i].z += V[i].dz || 0 } };
    M.anima.push((t, dt) => { for (let i = 0; i < N; i++) { const q = V[i]; if (q.v <= 0) { c[i * 4 + 3] = 0; continue } q.v -= dt / q.dur; q.vy -= q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; p.set([q.x, q.y, q.z], i * 3); c.set([...q.c, Math.max(0, Math.min(1, q.v * 1.8)) * (q.al ?? 1)], i * 4); z[i] = q.tam * (q.crece ? 1 + (1 - q.v) * q.crece : 1) } for (const k in g.attributes) g.attributes[k].needsUpdate = true });
  }

  // ---------- personajes ----------
  // Respaldo: el dibujo del juego con espesor (varias capas de la silueta). Se usa si un personaje no tiene modelo 3D
  // o si el modelo no se pudo bajar. Mismo trato que modelo(): {g, mira(dir), paso(t, camina, dt), apaga(k), sombra(si)}.
  const texs = {}, tex = f => texs[f] ||= new Promise((ok, mal) => new T.TextureLoader().load(`assets/sprites/${f}.webp`, t => { t.encoding = T.sRGBEncoding; t.anisotropy = 4; ok(t) }, 0, mal));
  async function figura(f, alto, derecha) {
    const t = await tex(f), w = alto * t.image.width / t.image.height, geo = new T.PlaneGeometry(w, alto); geo.translate(0, alto / 2, 0);
    const g = new T.Group(), cuerpo = new T.Group(), mats = []; g.add(cuerpo);
    for (let k = 0; k < 7; k++) {
      const m = new T.MeshBasicMaterial({ map: t, alphaTest: k ? .96 : .03, side: T.DoubleSide, transparent: !k, depthWrite: !!k, toneMapped: false, color: 0xffffff }); mats.push(m);
      if (k) m.onBeforeCompile = s => s.fragmentShader = s.fragmentShader.replace('#include <alphatest_fragment>', `#include <alphatest_fragment>\ndiffuseColor.rgb=vec3(${k > 5 ? '1.,.62,.16' : '.16,.085,.016'});`);
      m.customProgramCacheKey = () => 'fig' + (k > 5 ? 2 : k ? 1 : 0);
      const c = new T.Mesh(geo, m); c.position.z = -.022 * k; if (k > 5) { c.scale.set(1 + .075 / w, 1 + .06 / alto, 1); c.position.y = -.03 } // filo dorado: despega a los personajes del fondo oscuro
      if (k === 3) { c.castShadow = true; c.customDepthMaterial = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map: t, alphaTest: .5, side: T.DoubleSide }) } cuerpo.add(c);
    }
    let giro = 0, va = 0, lado = 1;
    return { g, f, alto,
      mira(dx) { if (Math.abs(dx) > .05) { lado = Math.sign(dx) * (derecha ? 1 : -1); va = Math.sign(dx) * .45 } else va = 0 },
      paso(s, camina, dt) { giro += (va - giro) * Math.min(1, dt * 9); cuerpo.scale.x = lado; cuerpo.rotation.y = giro; const k = camina ? s * 11 : s * 1.9; cuerpo.position.y = camina ? Math.abs(Math.sin(k)) * .13 : 0; cuerpo.rotation.z = camina ? Math.sin(k) * .055 : 0; cuerpo.scale.y = camina ? 1 : 1 + Math.sin(k) * .012 },
      apaga(k) { for (const [i, m] of mats.entries()) m.alphaTest = i ? .96 + k * .04 : .03 + k * .9; cuerpo.scale.y = 1 + k * .25; g.visible = k < 1 },
      sombra(si) { mats[0].color.setScalar(si ? .55 : 1) } };
  }

  // personaje en 3D con huesos (assets/modelos): cumple el mismo trato que figura(), así que se usan igual
  // archivo: [vértices, índices] · posición i16x3/32000 · imagen u16x2 · normal i8x3 · dos huesos u8 · peso del segundo u8 · índices u16
  const MODELOS = { heroe1: { centro: [.01, -.951, -.25], alto: 1.898, huesos: [[0, 0, -.25], [-.12, -.03, -.3, 0], [-.115, -.46, -.35, 1], [.09, -.03, -.17, 0], [.14, -.46, -.2, 3], [.19, .56, -.16, 0], [0, .7, -.2, 0]] } };
  MODELOS.heroe2 = { ...MODELOS.heroe1, de: 'heroe1', aura: true }; // segunda forma: el mismo cuerpo, con resplandor
  MODELOS.heroe3 = { centro: [.05, -.951, -.2], alto: 1.898, aura: true, zancada: .44, huesos: [[.05, 0, -.2], [-.05, -.06, -.2, 0], [-.1, -.45, -.2, 1], [.13, -.06, -.2, 0], [.18, -.45, -.2, 3], [-.17, .5, -.2, 0], [.08, .7, -.2, 0], [.05, .02, -.25, 0]] };
  // villanos: [base, torso, cabeza, arma o cola]; giro = ángulo con el que se paran
  MODELOS.bestia = { centro: [0, -.535, 0], alto: 1.2, villano: true, fiera: true, giro: .85, huesos: [[0, -.5, 0], [0, 0, 0, 0], [0, .2, .46, 1], [0, .08, -.2, 1]] };
  MODELOS.verdugo = { centro: [.22, -.852, -.2], alto: 1.7, villano: true, giro: .05, huesos: [[.3, -.85, -.25], [.3, -.05, -.25, 0], [.3, .54, -.2, 1], [.1, .45, -.25, 1]] };
  MODELOS.soberano = { centro: [.04, -.95, -.2], alto: 1.898, villano: true, giro: -.13, huesos: [[.05, -.95, -.2], [.05, -.05, -.2, 0], [.08, .55, -.18, 1], [-.2, .45, -.2, 1]] };
  let luz; const brillo = () => { if (luz) return luz; const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 64; const d = x.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, '#fff'); d.addColorStop(.4, '#777'); d.addColorStop(1, '#000'); x.fillStyle = d; x.fillRect(0, 0, 64, 64); return luz = new T.CanvasTexture(c) };
  const datosM = {}, bajar = f => datosM[f] ||= Promise.all([fetch('assets/modelos/' + f + '.bin').then(r => r.ok ? r.arrayBuffer() : Promise.reject(Error(r.status))), new Promise((ok, mal) => new T.TextureLoader().load('assets/modelos/' + f + '.webp', ok, 0, mal))]).catch(e => { delete datosM[f]; throw e });
  async function modelo(f, alto) {
    const I = MODELOS[f], [b, t] = await bajar(I.de || f), n = new Uint32Array(b, 0, 2), V = n[0], g = new T.Group(), cuerpo = new T.Group(), geo = b.geo || new T.BufferGeometry();
    if (!b.geo) { b.geo = geo; /* la malla se comparte entre los villanos iguales */ t.encoding = T.sRGBEncoding; t.flipY = false; t.anisotropy = 4; t.needsUpdate = true;
    const at = (k, arr, d, norm) => geo.setAttribute(k, new T.BufferAttribute(arr, d, norm)), hh = new Uint8Array(b, 8 + V * 13, V * 2), pp = new Uint8Array(b, 8 + V * 15, V), si = new Uint8Array(V * 4), sw = new Float32Array(V * 4);
    for (let i = 0; i < V; i++) { si[i * 4] = hh[i * 2]; si[i * 4 + 1] = hh[i * 2 + 1]; sw[i * 4 + 1] = pp[i] / 255; sw[i * 4] = 1 - pp[i] / 255 }
    at('position', Float32Array.from(new Int16Array(b, 8, V * 3), v => v / 32000), 3); at('uv', new Uint16Array(b, 8 + V * 6, V * 2), 2, true); at('normal', Float32Array.from(new Int8Array(b, 8 + V * 10, V * 3), v => v / 127), 3); at('skinIndex', si, 4); at('skinWeight', sw, 4); geo.setIndex(new T.BufferAttribute(new Uint16Array(b, 8 + V * 16, n[1]), 1)); geo.boundingSphere = new T.Sphere(new T.Vector3(), 1.5) }
    const H = I.huesos.map(() => new T.Bone()); I.huesos.forEach(([x, y, z, p], i) => { const q = p == null ? [0, 0, 0] : I.huesos[p]; H[i].position.set(x - q[0], y - q[1], z - q[2]); if (p != null) H[p].add(H[i]) });
    const piel = new T.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: I.villano ? .36 : I.aura ? .95 : .8, roughness: .72, metalness: .08, skinning: true }), borde = { value: new T.Color(1, .5, .12).multiplyScalar(I.villano ? .4 : I.aura ? 1.5 : 1.25) };
    // uB: luz dorada en el contorno, despega al personaje del fondo · uV: cuánto se deshizo (al vencerlo se consume por pedazos con borde encendido)
    const uV = { value: 0 }, deshace = m => { m.onBeforeCompile = s => { s.uniforms.uV = uV; s.uniforms.uB = borde;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vQ;').replace('#include <begin_vertex>', 'vQ = position; vec3 transformed = position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uV;uniform vec3 uB;varying vec3 vQ;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nfloat bo=1.-clamp(dot(normalize(vViewPosition),normal),0.,1.);totalEmissiveRadiance+=uB*pow(bo,3.5)*(.45+.55*clamp(normal.y+.5,0.,1.));').replace('#include <dithering_fragment>', '#include <dithering_fragment>\nif(uV>0.){vec3 q=floor(vQ*26.);float h=fract(sin(dot(q,vec3(12.99,78.23,37.72)))*43758.5)*.75+.25*(vQ.y*.5+.5);if(h<uV*1.1)discard;if(h<uV*1.1+.1)gl_FragColor.rgb=vec3(1.,.62,.18);}') } };
    deshace(piel);
    const m = new T.SkinnedMesh(geo, piel); m.add(H[0]); m.updateMatrixWorld(true); const esq = new T.Skeleton(H); m.bind(esq); m.castShadow = true; m.frustumCulled = !!I.villano;
    const k = alto / I.alto; cuerpo.scale.setScalar(k); m.position.set(-I.centro[0], -I.centro[1], -I.centro[2]); cuerpo.add(m); g.add(cuerpo);
    if (I.aura) { const h = new T.Sprite(new T.SpriteMaterial({ map: brillo(), color: 0xffa030, transparent: true, opacity: .17, blending: T.AdditiveBlending, depthWrite: false })); h.scale.set(alto * 1.25, alto * 1.5, 1); h.position.set(0, alto * .56, -.8); g.add(h) }
    const REPOSO = I.giro ?? -.12, Z = I.zancada || .62; let giro = REPOSO, va = REPOSO, c = 0, fase = 0; const y0 = H[0].position.y, y1 = H[1].position.y;
    return { g, f, alto,
      mira(dx, dz) { if (I.villano) va = I.fiera ? REPOSO * (Math.sign(dx) || 1) : REPOSO + Math.sign(dx) * .2; else va = dz == null || Math.hypot(dx, dz) < .01 ? REPOSO : Math.atan2(dx, dz); if (quieto.matches) cuerpo.rotation.y = giro = va },
      paso(s, camina, dt) {
        giro += Math.atan2(Math.sin(va - giro), Math.cos(va - giro)) * Math.min(1, dt * 7); cuerpo.rotation.y = giro;
        if (I.villano) { const r = Math.sin(s * (I.fiera ? 2.3 : 1.5)), l = Math.sin(s * .7); // respira, vigila y mece el arma o la cola
          H[1].rotation.x = r * .014; H[1].position.y = y1 + r * (I.fiera ? .014 : .006); H[2].rotation.y = l * (I.fiera ? .2 : .13); H[2].rotation.x = I.fiera ? .05 + Math.sin(s * 1.3) * .07 : r * .03;
          if (I.fiera) { H[3].rotation.y = Math.sin(s * 1.7) * .22; H[3].rotation.x = Math.sin(s * 1.1) * .06 } else { H[3].rotation.x = Math.sin(s * 1.5 - .8) * .035; H[3].rotation.z = l * .015 } return }
        c += ((camina ? 1 : 0) - c) * Math.min(1, dt * 9); fase += dt * 9.5 * (camina ? 1 : .0001);
        const a = Math.sin(fase), q = Math.cos(fase), r = Math.sin(s * 1.9) * (1 - c);
        H[1].rotation.x = -a * Z * c; H[3].rotation.x = a * Z * c; if (H[7]) { H[7].rotation.x = .12 * c + Math.sin(fase * 2) * .03 * c + r * .012; H[7].rotation.z = a * .03 * c } /* abrigo */ H[2].rotation.x = Math.max(0, q) * 1.05 * c; H[4].rotation.x = Math.max(0, -q) * 1.05 * c; // la rodilla se dobla mientras la pierna pasa hacia adelante
        H[5].rotation.x = -a * .38 * c + r * .025; H[6].rotation.x = -.2 + r * .018; H[6].rotation.y = -a * .05 * c; H[0].rotation.x = .07 * c; H[0].rotation.y = a * .09 * c; H[0].position.y = y0 + (Math.abs(q) * .035 - .03) * c + r * .003 },
      apaga(v) { g.visible = v < 1; uV.value = v },
      sombra(si) { piel.color.setScalar(si ? .5 : 1); piel.emissiveIntensity = si ? .16 : I.villano ? .36 : I.aura ? .95 : .8; borde.value.setRGB(1, .5, .12).multiplyScalar(si ? .22 : .4) } }; // los bloqueados quedan en penumbra
  }
  const personaje = (f, alto, derecha) => MODELOS[f] ? modelo(f, alto).catch(() => figura(f, alto, derecha)) : figura(f, alto, derecha);

  // ---------- abrir ----------
  async function abrir(datos) {
    D = datos; await three(); if (D !== datos) return;
    await document.fonts?.load('500 74px Cinzel').catch(() => {});
    const M = mundos[D.id] ||= construir(D.id, D.paradas.length); C = M;
    const heroe = await personaje('heroe' + (D.forma + 1), 2.45, true), malos = await Promise.all(D.paradas.map((p, i) => p.hecha && D.vencido !== i ? null : personaje(D.guardian(i), D.guardian(i) === 'bestia' ? 1.9 : i === D.paradas.length - 1 ? 3.5 : 2.75, D.guardian(i) === 'bestia')));
    if (D !== datos) return;
    M.vivos?.forEach(a => M.esc.remove(a.g)); M.vivos = [heroe, ...malos.filter(Boolean)]; M.heroe = heroe; M.malos = malos; M.vivos.forEach(a => M.esc.add(a.g));
    M.paradas.forEach((q, i) => { const p = D.paradas[i]; q.pinta(p.hecha && D.vencido !== i ? 'hecha' : i === D.sig && D.vencido == null ? 'sig' : p.abierta ? 'abierta' : 'cerrada');
      if (malos[i]) { const a = malos[i]; const fin = i === malos.length - 1; a.g.position.copy(fin ? q.p : M.en(q.s + (D.guardian(i) === 'bestia' ? 2.3 : 1.75))); if (fin) a.g.position.z -= 1.6; /* corta el paso hacia la parada que sigue */ a.g.position.y = Math.max(fin ? -99 : a.g.position.y + .06, M.alto(a.g.position.x, a.g.position.z) + .02); /* en los puentes se para sobre las tablas, no en la lava */ a.mira(q.p.x - a.g.position.x); a.sombra(!p.abierta) } });
    // tramo dorado: hasta la última parada abierta en orden
    const hechas = D.paradas.findIndex((p, i) => !p.hecha || D.vencido === i), tope = hechas < 0 ? D.paradas.length - 1 : hechas; M.ganado(M.paradas[tope].s);
    M.hs = M.paradas[D.pos].s; M.ruta = null; M.pan = 0; M.fuera = 0; M.camS = M.hs; elegir(D.pos, true); medir(); ver(1); seguir();
    if (D.vencido != null) avance(D.vencido);
  }

  // victoria: el guardián se deshace, el camino se enciende y el héroe va hasta la próxima parada
  function avance(i) {
    const M = C, a = M.malos[i], q = M.paradas[i], fin = i === M.paradas.length - 1, rapido = quieto.matches; M.escena = true; tarjeta();
    const listo = () => { q.pinta('hecha'); if (a) a.g.visible = false; if (fin || !D.paradas[i + 1]?.abierta) { M.escena = false; tarjeta(); return } M.paradas[i + 1].pinta('sig'); M.malos[i + 1]?.sombra(false); ir(i + 1) };
    if (rapido) return listo();
    M.tarea = { t: 0, dur: 1.5, cada(k) { if (!a) return; a.apaga(Math.max(0, k - .15) / .85); if (k < .9) M.suelta(a.g.position, 4, r => ({ dx: (r() - .5) * 1.5, dy: r() * a.alto, dz: .15, vx: (r() - .5) * 1.2, vy: .9 + r() * 1.6, dur: .7 + r() * .7, tam: .09 + r() * .13, c: r() < .3 ? [.1, .07, .04] : [1, .5 + r() * .35, .12] })) },
      fin() { M.suelta(q.p, fin ? 110 : 40, r => { const w = r() * 6.28; return { dy: .4, vx: Math.cos(w) * (1 + r() * 2.4), vz: Math.sin(w) * (1 + r() * 2), vy: 2.5 + r() * (fin ? 6 : 2.5), g: 5, dur: 1 + r() * .9, tam: .1 + r() * .12, c: [1, .72 + r() * .2, .25] } }); listo() } };
  }

  function ir(i) {
    const M = C; if (!D.paradas[i]?.abierta || M.tarea) return; elegir(i); M.pan = 0;
    const a = M.hs, b = M.paradas[i].s; if (Math.abs(a - b) < .01) { M.escena = false; tarjeta(); return }
    if (quieto.matches) { M.hs = b; M.ganado(Math.max(M.oroS, b)); M.escena = false; D.llega(i); tarjeta(); return pedir() }
    M.ruta = { a, b, t: 0, dur: Math.min(3.2, .5 + Math.abs(b - a) / 3.6), i }; tarjeta(); pedir();
  }
  function elegir(i) { sel = i; tarjeta() }

  function tarjeta() {
    const p = D.paradas[sel], n = D.paradas.length, ocupado = !!(C.escena || C.ruta);
    $('mcN').textContent = `${sel + 1} · ${p.n}`; $('mcT').textContent = p.abierta ? p.t : `Para llegar acá, primero superá ${sel}. ${D.paradas[sel - 1].n}.`; $('mcE').innerHTML = p.hecha ? `<span class="stars">${p.estrellas}</span>` : p.abierta ? '' : 'Bloqueada';
    $('mcR').textContent = p.rep || ''; $('mcR').hidden = !p.rep; const j = $('mcJ'); j.disabled = !p.abierta || ocupado; j.textContent = p.hecha ? 'Volver a jugar' : 'Jugar'; $('mcA').disabled = !sel || ocupado; $('mcS').disabled = sel === n - 1 || ocupado;
  }
  const jugar = () => { if (D.paradas[sel].abierta && !C.escena && !C.ruta) { D.llega(sel); D.jugar(sel) } };
  const tocar = i => { if (C.escena || C.ruta || i < 0 || i >= D.paradas.length) return; if (D.paradas[i].abierta) ir(i); else { elegir(i); C.pan = C.paradas[i].s - C.hs; pedir() } };

  // ---------- cámara y cuadro a cuadro ----------
  let W = 1, H = 1, tapaY = 0;
  function medir() {
    const c = $('mundoC'); if (!C || !c.offsetParent) return; W = c.clientWidth; H = c.clientHeight; ren.setPixelRatio(Math.min(devicePixelRatio || 1, calidad)); ren.setSize(W, H, false); { const q = ren.getPixelRatio(); A.medida(Math.floor(W * q), Math.floor(H * q), q >= 1.5 ? 2 : calidad > 1 ? 4 : 0) }
    cam.aspect = W / H; const tapa = $('mcard').offsetHeight * (W < 720 ? 1 : .35); cam.setViewOffset(W, H, 0, tapa * .36, W, H); tapaY = tapa * .72 / H; C.puntos.e.value = (C.halosU || C.puntos).e.value = H * ren.getPixelRatio() / (2 * Math.tan(cam.fov * Math.PI / 360)); pedir();
  }
  function ver(k) {
    const M = C, meta = Math.min(M.largo[M.largo.length - 1], Math.max(0, M.hs + M.pan)); M.camS += (meta - M.camS) * k;
    const p = M.en(M.camS), alto = suave(1.15, .6, W / H), ang = mezcla(.52, .6, alto) - .1 * suave(.55, 1, M.camS / M.largo[M.largo.length - 1]), ancho = mezcla(17, 10.6, alto), dist = Math.max(15.5, ancho / (2 * Math.tan(cam.fov * Math.PI / 360) * cam.aspect));
    const o = new T.Vector3(p.x * .45, p.y + .7, p.z - 1.6); cam.position.set(o.x, o.y + Math.sin(ang) * dist, o.z + Math.cos(ang) * dist); cam.lookAt(o); cam.updateProjectionMatrix(); M.niebla(dist + 14, dist + 66); M.foco = .5 + tapaY * .5;
    M.sol.target.position.set(0, p.y, p.z - 3); M.sol.position.set(M.sol.target.position.x + M.I.desde[0], p.y + M.I.desde[1], p.z - 3 + M.I.desde[2]);
  }
  const pedir = () => { if (!corre) { antes = performance.now(); corre = requestAnimationFrame(cuadro) } };
  const seguir = pedir;
  function cuadro(ahora) {
    corre = 0; const M = C; if (!M || !$('mundoC').offsetParent) return; const crudo = (ahora - antes) / 1000, dt = Math.min(.05, Math.max(0, crudo)); antes = ahora; M.t = (M.t || 0) + dt;
    if (M.tarea) { const k = M.tarea; k.t += dt; k.cada(Math.min(1, k.t / k.dur)); if (k.t >= k.dur) { M.tarea = null; k.fin() } }
    let camina = false;
    if (M.ruta) {
      const r = M.ruta; r.t += dt; const k = Math.min(1, r.t / r.dur), e = k * k * (3 - 2 * k), v = M.hs; M.hs = mezcla(r.a, r.b, e); camina = k < .97; if (M.hs > M.oroS) M.ganado(M.hs);
      const ha = M.en(M.hs + Math.sign(r.b - r.a) * .3), de = M.en(v); M.heroe.mira((ha.x - de.x) * 5, (ha.z - de.z) * 5);
      if (Math.random() < dt * 22) M.suelta(M.heroe.g.position, 1, q => ({ dx: (q() - .5) * .4, dy: .08, vx: (q() - .5) * .5, vy: .3 + q() * .3, dur: .7, tam: .2, crece: 1.6, al: .5, c: M.I.polvo }));
      if (k >= 1) { M.ruta = null; M.escena = false; M.heroe.mira(0); D.llega(r.i); tarjeta() }
    }
    const h = M.en(M.hs), enPlaza = M.paradas.some(q => Math.abs(q.s - M.hs) < .85); M.sube = mezcla(M.sube ?? .3, enPlaza ? .32 : .08, Math.min(1, dt * 12)); M.heroe.g.position.set(h.x, h.y + M.sube, h.z + .12);
    if (!quieto.matches) { M.heroe.paso(M.t, camina, dt); M.malos.forEach((a, i) => a && a.g.visible && a.paso(M.t + i * 1.7, false, dt)); for (const f of M.anima) f(M.t, dt) }
    M.paradas.forEach((q, i) => { q.halo.material.uniforms.o.value = q.est === 'sig' ? .45 + .35 * Math.sin(M.t * 3) : i === sel ? .55 : 0; q.halo.scale.setScalar(q.est === 'sig' ? 1 + .08 * Math.sin(M.t * 3) : 1) });
    ver(quieto.matches ? 1 : 1 - Math.exp(-dt * 4.2)); ren.info.reset(); ren.shadowMap.needsUpdate = quieto.matches || !((M.cuenta = (M.cuenta ?? -1) + 1) % 3); /* sombras: un cuadro de cada tres */ M.cielo.position.copy(cam.position); A.dibujar(M.esc, cam, M.foco);
    // teléfono lento: primero menos puntos por píxel, después sin sombras
    if (crudo > .036 && crudo < .5) lentos++; else lentos = Math.max(0, lentos - .5);
    // teléfono con fuerza de sobra y pantalla fina: más puntos por píxel (si después no da, baja y no vuelve a subir)
    rapidos = crudo < .0185 ? rapidos + 1 : Math.max(0, rapidos - 3); if (rapidos > 150 && calidad === 2 && !bajo && devicePixelRatio > 2) { calidad = 2.5; rapidos = 0; medir() }
    if (lentos > 50 && calidad > .8) { lentos = 0; bajo = true; if (calidad > 1) calidad = calidad > 1.5 ? 1.5 : 1; else { calidad = .8; ren.shadowMap.enabled = false; M.esc.traverse(o => { if (o.material) [].concat(o.material).forEach(m => m.needsUpdate = true) }) } medir() }
    if (!quieto.matches || M.ruta || M.tarea || Math.abs(M.hs + M.pan - M.camS) > .01) corre = requestAnimationFrame(cuadro);
  }

  function gestos() {
    const c = $('mundoC'); let y0 = 0, x0 = 0, p0 = 0, mueve = false, baja = false;
    c.addEventListener('pointerdown', e => { baja = true; mueve = false; x0 = e.clientX; y0 = e.clientY; p0 = C.pan; c.setPointerCapture?.(e.pointerId) });
    c.addEventListener('pointermove', e => { if (!baja || C.ruta || C.escena) return; const d = e.clientY - y0; if (Math.hypot(d, e.clientX - x0) > 9) mueve = true; if (mueve) { C.pan = tope(p0 + d * .05); pedir() } });
    c.addEventListener('pointercancel', () => baja = false);
    c.addEventListener('pointerup', e => { if (!baja) return; baja = false; if (mueve) return; const r = c.getBoundingClientRect(), v = new T.Vector3(); let m = -1, d = Math.max(46, W * .05); C.paradas.forEach((q, i) => { v.copy(q.p).setY(q.p.y + .5).project(cam); if (v.z > 1) return; const k = Math.hypot((v.x + 1) / 2 * W - (e.clientX - r.left), (1 - v.y) / 2 * H - (e.clientY - r.top)); if (k < d) { d = k; m = i } }); if (m >= 0) tocar(m) });
    c.addEventListener('wheel', e => { e.preventDefault(); if (C.ruta || C.escena) return; C.pan = tope(C.pan - Math.sign(e.deltaY) * 1.6); pedir() }, { passive: false });
    const tope = v => Math.min(C.largo[C.largo.length - 1] - C.hs, Math.max(-C.hs, v));
    $('mcA').addEventListener('click', () => tocar(sel - 1)); $('mcS').addEventListener('click', () => tocar(sel + 1)); $('mcJ').addEventListener('click', jugar);
    document.addEventListener('keydown', e => { if (!c.offsetParent || !$('ov').hidden || e.ctrlKey || e.altKey || e.metaKey) return; if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); tocar(sel + 1) } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); tocar(sel - 1) } });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && C && c.offsetParent) pedir() });
  }

  FQ.mundo = { hay: id => !!FQ.islas[id], abrir, estado: () => C && { sel, hs: C.hs, camS: C.camS, escena: !!C.escena, camina: !!C.ruta, calidad, tri: ren.info.render.triangles, llamadas: ren.info.render.calls, pantalla: C.paradas.map(q => { const v = q.p.clone().project(cam); return [Math.round((v.x + 1) / 2 * W), Math.round((1 - v.y) / 2 * H)] }) } };
})();
