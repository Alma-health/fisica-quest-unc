// Mundo 3D de cada materia: una isla con un camino, una parada por región, el héroe que avanza y un guardián en cada parada.
// El paisaje de cada materia está en js/mundo/islas/. Three.js (js/lib/) se carga recién al abrir el primer mundo.
// El motor del juego (engine.js) llama a FQ.mundo.abrir(datos); si algo falla, queda la lista de siempre.
(() => {
  FQ.islas = {};
  const $ = id => document.getElementById(id), quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) };
  const mezcla = (a, b, t) => a + (b - a) * t;
  // ruido suave y repetible: la isla es siempre la misma
  const azar = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s) };
  const ruido = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = suave(0, 1, x - i), v = suave(0, 1, y - j); return mezcla(mezcla(azar(i, j), azar(i + 1, j), u), mezcla(azar(i, j + 1), azar(i + 1, j + 1), u), v) };

  const RUIDO = `float hz(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
        float rz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hz(i),hz(i+vec2(1,0)),f.x),mix(hz(i+vec2(0,1)),hz(i+vec2(1,1)),f.x),f.y);}`; // el mismo ruido, para los materiales
  let T, ren, cam, C = null, corre = 0, antes = 0, D = null, sel = 0, lentos = 0, calidad = 2, carga;
  const mundos = {};

  function three() {
    return carga ||= new Promise((ok, mal) => { if (globalThis.THREE) return ok(); const s = document.createElement('script'); s.src = 'js/lib/three.min.js'; s.onload = ok; s.onerror = () => { carga = null; mal(new Error('sin Three.js')) }; document.head.append(s) })
      .then(() => { T = globalThis.THREE; if (!ren) iniciar() });
  }
  const col = c => new T.Color(c).convertSRGBToLinear();

  function iniciar() {
    ren = new T.WebGLRenderer({ canvas: $('mundoC'), antialias: true, powerPreference: 'high-performance' });
    ren.outputEncoding = T.sRGBEncoding; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.15; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap;
    cam = new T.PerspectiveCamera(46, 1, 1, 160);
    $('mundoC').addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(corre); corre = 0; D?.falla?.() });
    gestos(); addEventListener('resize', medir);
  }

  // ---------- taller: muchas piezas simples unidas en una sola malla, con el color en los vértices ----------
  function taller() {
    const P = [], m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler();
    const t = {
      // pon(geometría, color, [x,y,z], [rotación], escala o [sx,sy,sz])
      pon(g, c, p, r = [0, 0, 0], s = 1) { s = Array.isArray(s) ? s : [s, s, s]; m.compose(new T.Vector3(...p), q.setFromEuler(e.set(...r)), new T.Vector3(...s)); const n = g.index ? g.toNonIndexed() : g.clone(); n.applyMatrix4(m); P.push([n, col(c)]); return t },
      caja: (w, h, d) => new T.BoxGeometry(w, h, d), cil: (a, b, h, n = 16) => new T.CylinderGeometry(a, b, h, n), cono: (r, h, n = 16) => new T.ConeGeometry(r, h, n),
      bola: (r, n = 14) => new T.SphereGeometry(r, n, Math.ceil(n * .7)), aro: (r, g, n = 40, arco = 6.2832) => new T.TorusGeometry(r, g, 10, n, arco), 
      // roca de caras filosas: una forma simple con los vértices corridos (los compartidos se corren igual)
      tosca(g, fuerza, semilla = 1) { g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.round(p.getX(i) * 50), b = Math.round(p.getY(i) * 50), d = Math.round(p.getZ(i) * 50), k = j => (azar(a + semilla * 7 + j * 13, b + d * 3.7 + j) - .5) * 2 * fuerza; p.setXYZ(i, p.getX(i) + k(1), p.getY(i) + k(2), p.getZ(i) + k(3)) } g.computeVertexNormals(); return g },
      roca: (r, n = 1) => t.tosca(new T.IcosahedronGeometry(r, 1), r * .2, n), pico: (r, h, n = 1) => t.tosca(new T.CylinderGeometry(r * .08, r, h, 7, 5), r * .24, n),
      tubo: (pts, r, n = 30) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), n, r, 8, false),
      malla(mat) {
        let n = 0; for (const [g] of P) n += g.attributes.position.count;
        const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), cl = new Float32Array(n * 3); let o = 0;
        for (const [g, c] of P) { pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); for (let i = 0; i < g.attributes.position.count; i++) cl.set([c.r, c.g, c.b], (o + i) * 3); o += g.attributes.position.count; g.dispose() }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setAttribute('color', new T.BufferAttribute(cl, 3));
        const k = new T.Mesh(g, mat || piedra(new T.MeshStandardMaterial({ vertexColors: true, roughness: .78 }))); k.castShadow = k.receiveShadow = true; return k;
      }
    };
    return t;
  }

  // desgaste: manchas y relieve fino calculados en el momento, sin imágenes
  function piedra(m) {
    m.onBeforeCompile = s => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;varying vec3 vN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;vN=normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;varying vec3 vN;' + RUIDO + 'float gr(vec3 p){return rz(p.xy*3.1+p.z*2.3)*.6+rz(p.zy*8.3+p.x*5.1)*.4;}')
        .replace('#include <color_fragment>', '#include <color_fragment>\nfloat g0=gr(vW);diffuseColor.rgb*=.62+.66*g0;')
        .replace('#include <normal_fragment_maps>', 'vec3 gd=vec3(gr(vW+vec3(.05,0,0)),gr(vW+vec3(0,.05,0)),gr(vW+vec3(0,0,.05)))-g0;normal=normalize(normal-(viewMatrix*vec4(gd*1.5,0.)).xyz);');
    };
    m.customProgramCacheKey = () => 'piedra'; return m;
  }

  // ---------- construir un mundo ----------
  function construir(id, n) {
    const I = FQ.islas[id], esc = new T.Scene(), M = { I, esc, anima: [], paradas: [] };
    const cielo = document.createElement('canvas'); cielo.width = 4; cielo.height = 256; { const x = cielo.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256); I.cielo.forEach((c, i) => g.addColorStop(i / (I.cielo.length - 1), c)); x.fillStyle = g; x.fillRect(0, 0, 4, 256) }
    esc.background = new T.CanvasTexture(cielo); esc.background.encoding = T.sRGBEncoding; esc.fog = new T.Fog(col(I.niebla), 40, 95);
    esc.add(new T.HemisphereLight(col(I.luzCielo), col(I.luzSuelo), I.ambiente ?? .62));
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
    const alto = M.alto = (x, z) => {
      let h = I.altura(x, z, ruido, suave), d = 1e9, y = 0;
      for (let i = 0; i <= NC; i += 3) { const p = pts[i], q = (p.x - x) ** 2 + (p.z - z) ** 2; if (q < d) { d = q; y = p.y } }
      h = mezcla(y, h, suave(.7, 2.1, Math.sqrt(d)));
      for (const [px, pz, r, py] of I.plazas) h = mezcla(py, h, suave(r, r + 1.1, Math.hypot(x - px, z - pz)));
      // los ríos cortan todo, hasta el camino: ahí va un puente
      for (const r of rios) { let m = 1e9; for (const p of r.pts) m = Math.min(m, (p.x - x) ** 2 + (p.z - z) ** 2); m = Math.sqrt(m) + (ruido(x * 1.3, z * 1.3) - .5) * .5; if (m < r.ancho + 1) h = mezcla(Math.min(h, -1.1), h, suave(r.ancho - .25, r.ancho + .55, m)) }
      return h;
    };
    const [x0, x1, z0, z1] = I.caja, paso = .22, nx = Math.round((x1 - x0) / paso), nz = Math.round((z1 - z0) / paso);
    const gT = new T.PlaneGeometry(x1 - x0, z1 - z0, nx, nz); gT.rotateX(-Math.PI / 2); gT.translate((x0 + x1) / 2, 0, (z0 + z1) / 2);
    const P = gT.attributes.position; for (let i = 0; i < P.count; i++) P.setY(i, alto(P.getX(i), P.getZ(i))); gT.computeVertexNormals();
    const mT = new T.MeshStandardMaterial({ roughness: 1 }), cs = I.suelo.map(col);
    const reloj = { value: 0 }; M.anima.push(t => reloj.value = t);
    mT.onBeforeCompile = s => {
      s.uniforms.t = reloj;
      cs.forEach((c, i) => s.uniforms['s' + i] = { value: c });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;varying vec3 vN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;vN=normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vW;varying vec3 vN;uniform vec3 s0,s1,s2,s3,s4;uniform float t;${RUIDO}
        float gr(vec2 p){return rz(p*2.1)*.55+rz(p*5.7)*.3+rz(p*13.)*.15;}`)
        .replace('#include <color_fragment>', `
        float onda=sin(6.2832*(rz(vW.xz*.2)*3.4+vW.y*.9));
        vec3 piso=mix(s0,s1,smoothstep(-.12,.12,onda));
        piso*=.95+.1*rz(vW.xz*1.7);
        float veta=sin(vW.y*13.+rz(vW.xz*.8)*3.);
        vec3 roca=mix(s2,s3,smoothstep(-.25,.25,veta))*(.9+.2*rz(vec2(vW.x+vW.z,vW.y*2.)*2.));
        piso=mix(piso,s4,1.-smoothstep(.1,.42,vW.y));
        diffuseColor.rgb=mix(roca,piso,smoothstep(.62,.8,normalize(vN).y));
        float g0=gr(vW.xz+vW.y*.7);diffuseColor.rgb*=.6+.75*g0;`)
        .replace('#include <normal_fragment_maps>', 'vec2 gd=vec2(gr(vW.xz+vec2(.05,0.)+vW.y*.7),gr(vW.xz+vec2(0.,.05)+vW.y*.7))-g0;normal=normalize(normal-(viewMatrix*vec4(gd.x,0.,gd.y,0.)).xyz*3.2);')
        .replace('#include <emissivemap_fragment>', I.lava ? `
        float gri=abs(rz(vW.xz*.62+rz(vW.xz*1.9)*.55)-.5),zona=smoothstep(.56,.74,rz(vW.xz*.21+9.));
        float vena=smoothstep(.022,.004,gri)*zona*smoothstep(.8,.95,normalize(vN).y)*(.65+.35*sin(t*1.4+vW.x+vW.z));
        totalEmissiveRadiance+=vec3(1.7,.34,.03)*vena+vec3(.26,.045,.006)*smoothstep(.07,.0,gri)*zona;
        totalEmissiveRadiance+=vec3(.55,.085,.008)*pow(smoothstep(1.7,-.1,vW.y),2.4)*(.8+.2*sin(t*.9+vW.x*.7));` : '');
    };
    const suelo = new T.Mesh(gT, mT); suelo.receiveShadow = true; esc.add(suelo);

    // mar: cada vértice sabe cuán hondo es, así la espuma sigue la costa
    const gM = new T.PlaneGeometry(240, 240, 1, 1), gC = new T.PlaneGeometry(x1 - x0, z1 - z0, 90, 150); gC.rotateX(-Math.PI / 2); gC.translate((x0 + x1) / 2, 0, (z0 + z1) / 2); gM.rotateX(-Math.PI / 2);
    const poner = (g, f) => { const p = g.attributes.position, a = new Float32Array(p.count); for (let i = 0; i < p.count; i++) a[i] = f(p.getX(i), p.getZ(i)); g.setAttribute('hondo', new T.BufferAttribute(a, 1)) };
    poner(gC, (x, z) => Math.max(-1.6, alto(x, z))); poner(gM, () => -1.6);
    const uM = { t: { value: 0 }, a: { value: col(I.mar[0]) }, b: { value: col(I.mar[1]) }, fc: { value: col(I.niebla) }, fn: { value: 40 }, ff: { value: 95 } };
    const mM = new T.ShaderMaterial({ uniforms: uM, vertexShader: 'attribute float hondo;varying float vH,vF;varying vec2 vP;void main(){vH=hondo;vP=position.xz;vec4 m=modelViewMatrix*vec4(position,1.);vF=-m.z;gl_Position=projectionMatrix*m;}',
      fragmentShader: `varying float vH,vF;varying vec2 vP;uniform float t,fn,ff;uniform vec3 a,b,fc;
      float o(vec2 p){return sin(p.x*1.3+t*.7+sin(p.y*.9+t*.4)*1.6)*sin(p.y*1.7-t*.5+sin(p.x*.7)*1.4);}
      void main(){vec3 c=mix(a,b,smoothstep(-1.5,-.15,vH));float w=o(vP);c+=.05*smoothstep(.55,.9,w);
      float l=sin(vH*9.+t*1.1+w*.9);c=mix(c,vec3(.93,.97,.95),smoothstep(.72,.92,l)*smoothstep(-.95,-.25,vH)*.7+smoothstep(-.16,-.02,vH)*.85);
      gl_FragColor=vec4(mix(c,fc,smoothstep(fn,ff,vF)),1.);gl_FragColor=linearToOutputTexel(gl_FragColor);}` });
    // lava: costras oscuras que se corren despacio sobre el fondo encendido; más viva contra la orilla
    if (I.lava) mM.fragmentShader = `varying float vH,vF;varying vec2 vP;uniform float t,fn,ff;uniform vec3 a,b,fc;${RUIDO}
      void main(){vec2 p=vP*.55+vec2(t*.035,t*.05);vec2 q=p+vec2(rz(p*1.3+t*.05),rz(p*1.3+7.-t*.04))*1.1;float n=rz(q)*.6+rz(q*2.7)*.28+rz(q*6.1)*.12;
      float orilla=smoothstep(-1.5,-.5,vH);float calor=smoothstep(mix(.4,.66,orilla),mix(.16,.3,orilla),n)+.5*smoothstep(-1.,-.1,vH);float grieta=smoothstep(mix(.022,.05,orilla),.0,abs(rz(q*1.6)-.5));
      vec3 c=mix(a*(.6+.8*rz(q*9.)),b,clamp(calor*.75+grieta*.55,0.,1.));c+=vec3(.9,.42,.08)*smoothstep(.85,1.35,calor+grieta*.4);c=mix(c,c*.35+fc*.65,smoothstep(fn,ff,vF));
      gl_FragColor=linearToOutputTexel(vec4(min(c,1.),1.));}`;
    const mar = new T.Mesh(gC, mM), lejos = new T.Mesh(gM, mM); mar.position.y = .02; lejos.position.y = -.08; esc.add(lejos, mar); M.anima.push(t => uM.t.value = t); M.niebla = (a, b) => { esc.fog.near = uM.fn.value = a; esc.fog.far = uM.ff.value = b };

    // camino de piedras: borde, camino gris y, encima, el tramo ya ganado en dorado
    const cinta = (ancho, sube) => { const g = new T.BufferGeometry(), v = [], u = [], ix = [], t = new T.Vector3(); for (let i = 0; i <= NC; i++) { t.subVectors(pts[Math.min(NC, i + 1)], pts[Math.max(0, i - 1)]); const k = Math.hypot(t.x, t.z) || 1, a = -t.z / k * ancho / 2, b = t.x / k * ancho / 2, p = pts[i]; v.push(p.x + a, p.y + sube, p.z + b, p.x - a, p.y + sube, p.z - b); u.push(0, largo[i] / 1.3, 1, largo[i] / 1.3); if (i) { const q = i * 2; ix.push(q - 2, q, q - 1, q - 1, q, q + 1) } } g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); return g };
    const lam = document.createElement('canvas'); lam.width = lam.height = 128; { const x = lam.getContext('2d'); x.fillStyle = '#4c453f'; x.fillRect(0, 0, 128, 128); for (let f = 0; f < 4; f++) for (let k = -1; k < 3; k++) { const w = 47, a = k * 52 + f % 2 * 26 + 4, b = f * 32 + 2, j = i => azar(f * 5 + (k + 3) % 2.5, i) * 7; x.fillStyle = ['#ffffff', '#d9d2c6', '#c2bab0', '#eee7da'][(f * 3 + (k + 2) % 2 * 2) % 4]; x.beginPath(); x.moveTo(a + j(1), b + j(2) * .6); x.lineTo(a + w - j(3), b + j(4) * .5); x.lineTo(a + w, b + 27 - j(5)); x.lineTo(a + 4 + j(6), b + 28); x.closePath(); x.fill() } }
    const tx = new T.CanvasTexture(lam); tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.encoding = T.sRGBEncoding; tx.anisotropy = 4;
    const tira = (w, y, c, map, mat = T.MeshStandardMaterial) => { const m = new T.Mesh(cinta(w, y), new mat({ color: col(c), ...(map && { map }), side: T.DoubleSide, ...(mat === T.MeshStandardMaterial ? { roughness: 1 } : {}) })); m.receiveShadow = true; esc.add(m); return m };
    tira(.98, .03, I.senda[1]); tira(.76, .05, I.senda[0], tx); M.oro = tira(.76, .07, '#F0B93C', tx, T.MeshLambertMaterial); M.oro.material.emissive = col('#8A5A0C');
    M.ganado = s => { let k = 0; while (k < NC && largo[k + 1] <= s) k++; M.oro.geometry.setDrawRange(0, k * 6); M.oroS = s };

    // paradas
    const tJ = taller(), tB = taller(); // tB: lo que brilla solo (brasas, ventanas, runas)
    puentes(M, tJ, alto);
    idx.forEach((ic, i) => {
      const p = new T.Vector3(...I.camino[ic].slice(0, 3)), g = new T.Group(); g.position.copy(p); g.position.y += .05;
      tJ.pon(tJ.cil(.98, 1.14, .3, 12), '#57504C', [p.x, p.y + .02, p.z]); for (let k = 0; k < 8; k++) { const w = k / 8 * 6.283 + .39; tJ.pon(tJ.caja(.2, .16, .12), '#D9A441', [p.x + Math.cos(w) * 1, p.y + .12, p.z + Math.sin(w) * 1], [0, -w, 0]) }
      const base = new T.Mesh(new T.CylinderGeometry(.8, .88, .16, 32), new T.MeshStandardMaterial({ roughness: .45 })); base.position.y = .18; base.castShadow = base.receiveShadow = true;
      const cara = document.createElement('canvas'); cara.width = cara.height = 128; const tc = new T.CanvasTexture(cara); tc.encoding = T.sRGBEncoding; tc.anisotropy = 4;
      const tapa = new T.Mesh(new T.CircleGeometry(.72, 32), new T.MeshBasicMaterial({ map: tc, toneMapped: false })); tapa.rotation.x = -Math.PI / 2; tapa.position.y = .265; tapa.receiveShadow = true;
      const halo = new T.Mesh(new T.RingGeometry(.95, 1.3, 40), new T.MeshBasicMaterial({ color: col('#FFF0B8'), transparent: true, opacity: 0, depthWrite: false })); halo.rotation.x = -Math.PI / 2; halo.position.y = .2;
      g.add(base, tapa, halo); esc.add(g);
      M.paradas.push({ p, s: sP[i], g, base, halo, cara, tc, pinta(est) { const x = cara.getContext('2d'), C = { hecha: ['#F6C95A', '#3A2405', '#D89A22'], sig: ['#FFF6DC', '#7A1F12', '#D2402A'], abierta: ['#F4E8CC', '#4A3414', '#B98A3C'], cerrada: ['#A79F90', '#5E574B', '#7C7468'] }[est]; x.fillStyle = C[0]; x.fillRect(0, 0, 128, 128); x.fillStyle = C[1]; x.font = '500 74px Cinzel, Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(est === 'hecha' ? '✓' : i + 1, 64, 70); tc.needsUpdate = true; base.material.color.copy(col(C[2])); this.est = est } });
    });
    I.armar({ T, M, t: tJ, b: tB, taller, piedra, alto, col, azar, ruido, suave });
    esc.add(tJ.malla()); { const m = tB.malla(new T.MeshBasicMaterial({ vertexColors: true })); m.castShadow = m.receiveShadow = false; esc.add(m) } resplandor(M); nubes(M); chispas(M);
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
    const u = M.halosU = { t: { value: 0 }, e: { value: 600 } }, m = new T.Points(g, new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'attribute vec3 tono,tam;uniform float t,e;varying vec3 k;void main(){k=tono*(1.-.22*tam.y*(.5+.5*sin(t*7.+tam.z*2.3)*sin(t*3.1+tam.z)));vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=min(tam.x*e/-m.z,900.);gl_Position=projectionMatrix*m;}', fragmentShader: 'varying vec3 k;void main(){float d=max(0.,1.-2.*length(gl_PointCoord-.5));gl_FragColor=vec4(k*d*d*d,1.);}' }));
    m.frustumCulled = false; M.esc.add(m); M.anima.push(s => u.t.value = s);
  }

  function nubes(M) {
    const t = taller(), g = new T.Group(); M.I.nubes.forEach(([x, y, z, s], i) => { for (let k = 0; k < 6; k++) t.pon(t.bola(1, 12), M.I.nube?.[0] || '#FFFFFF', [x + (k - 2.5) * .85 * s, y + azar(i, k) * .35 * s, z + (azar(k, i) - .5) * s], [0, 0, 0], [(.7 + azar(k, i + 4) * .6) * s, (.38 + azar(i, k + 7) * .25) * s, .7 * s]) });
    const m = t.malla(new T.MeshLambertMaterial({ vertexColors: true, emissive: col(M.I.nube?.[1] || '#9FB4C8'), transparent: true, opacity: .93 })); m.castShadow = m.receiveShadow = false; g.add(m); M.esc.add(g); M.anima.push(s => g.position.x = Math.sin(s * .05) * 2.2);
  }

  // brasas y polvo: un solo conjunto de puntos que se reutiliza
  function chispas(M) {
    const N = 220, g = new T.BufferGeometry(), p = new Float32Array(N * 3).fill(-99), c = new Float32Array(N * 4), z = new Float32Array(N), V = Array.from({ length: N }, () => ({ v: 0 })); let sig = 0;
    g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('tono', new T.BufferAttribute(c, 4)); g.setAttribute('tam', new T.BufferAttribute(z, 1));
    const u = { e: { value: 600 } }, m = new T.Points(g, new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader: 'attribute vec4 tono;attribute float tam;uniform float e;varying vec4 k;void main(){k=tono;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=tam*e/-m.z;gl_Position=projectionMatrix*m;}', fragmentShader: 'varying vec4 k;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(k.rgb,k.a*smoothstep(.5,.25,d));}' })); m.frustumCulled = false; M.esc.add(m); M.puntos = u;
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
    const piel = new T.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: I.villano ? .62 : I.aura ? .95 : .8, roughness: .72, metalness: .08, skinning: true }), filo = new T.MeshBasicMaterial({ color: new T.Color(1, .55, .12).multiplyScalar(I.villano ? .6 : 1), side: T.BackSide, skinning: true, toneMapped: false });
    // uG: grosor del filo · uV: cuánto se deshizo (al vencerlo se consume por pedazos con borde encendido)
    const uV = { value: 0 }, deshace = (m, gr) => { m.onBeforeCompile = s => { s.uniforms.uV = uV; s.uniforms.uG = { value: gr };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uG;varying vec3 vQ;').replace('#include <begin_vertex>', 'vQ = position; vec3 transformed = position + normal * uG;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uV;varying vec3 vQ;').replace('#include <dithering_fragment>', '#include <dithering_fragment>\nif(uV>0.){vec3 q=floor(vQ*26.);float h=fract(sin(dot(q,vec3(12.99,78.23,37.72)))*43758.5)*.75+.25*(vQ.y*.5+.5);if(h<uV*1.1)discard;if(h<uV*1.1+.1)gl_FragColor.rgb=vec3(1.,.62,.18);}') } };
    deshace(piel, 0); deshace(filo, I.aura ? .011 : I.villano ? .0035 : .0065);
    const m = new T.SkinnedMesh(geo, piel), o = new T.SkinnedMesh(geo, filo); m.add(H[0]); m.updateMatrixWorld(true); const esq = new T.Skeleton(H); m.bind(esq); o.bind(esq, m.bindMatrix); m.castShadow = true; m.frustumCulled = o.frustumCulled = !!I.villano;
    const k = alto / I.alto; cuerpo.scale.setScalar(k); m.position.set(-I.centro[0], -I.centro[1], -I.centro[2]); o.position.copy(m.position); cuerpo.add(m, o); g.add(cuerpo);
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
      sombra(si) { piel.color.setScalar(si ? .5 : 1); piel.emissiveIntensity = si ? .3 : I.villano ? .62 : I.aura ? .95 : .8; filo.color.setRGB(1, .55, .12).multiplyScalar(si ? .3 : I.villano ? .6 : 1) } }; // los bloqueados quedan en penumbra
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
  let W = 1, H = 1;
  function medir() {
    const c = $('mundoC'); if (!C || !c.offsetParent) return; W = c.clientWidth; H = c.clientHeight; ren.setPixelRatio(Math.min(devicePixelRatio || 1, calidad)); ren.setSize(W, H, false);
    cam.aspect = W / H; const tapa = $('mcard').offsetHeight * (W < 720 ? 1 : .35); cam.setViewOffset(W, H, 0, tapa * .36, W, H); C.puntos.e.value = (C.halosU || C.puntos).e.value = H * ren.getPixelRatio() / (2 * Math.tan(cam.fov * Math.PI / 360)); pedir();
  }
  function ver(k) {
    const M = C, meta = Math.min(M.largo[M.largo.length - 1], Math.max(0, M.hs + M.pan)); M.camS += (meta - M.camS) * k;
    const p = M.en(M.camS), alto = suave(1.15, .6, W / H), ang = mezcla(.52, .6, alto) - .1 * suave(.55, 1, M.camS / M.largo[M.largo.length - 1]), ancho = mezcla(17, 10.6, alto), dist = Math.max(15.5, ancho / (2 * Math.tan(cam.fov * Math.PI / 360) * cam.aspect));
    const o = new T.Vector3(p.x * .45, p.y + .7, p.z - 1.6); cam.position.set(o.x, o.y + Math.sin(ang) * dist, o.z + Math.cos(ang) * dist); cam.lookAt(o); cam.updateProjectionMatrix(); M.niebla(dist + 20, dist + 62);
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
    M.paradas.forEach((q, i) => { q.halo.material.opacity = q.est === 'sig' ? .45 + .35 * Math.sin(M.t * 3) : i === sel ? .55 : 0; q.halo.scale.setScalar(q.est === 'sig' ? 1 + .08 * Math.sin(M.t * 3) : 1) });
    ver(quieto.matches ? 1 : 1 - Math.exp(-dt * 4.2)); ren.render(M.esc, cam);
    // teléfono lento: primero menos puntos por píxel, después sin sombras
    if (crudo > .036 && crudo < .5) lentos++; else lentos = Math.max(0, lentos - .5);
    if (lentos > 50 && calidad > .8) { lentos = 0; if (calidad > 1) calidad = calidad > 1.5 ? 1.5 : 1; else { calidad = .8; ren.shadowMap.enabled = false; M.esc.traverse(o => { if (o.material) [].concat(o.material).forEach(m => m.needsUpdate = true) }) } medir() }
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
