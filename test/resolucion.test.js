// Test de la resolución desarmada (js/resolucion.js): genera preguntas y recalcula cada renglón con los números reales.
//  - toda igualdad que aparece (cómo queda, la cuenta y la comprobación) tiene que cumplirse con la solución;
//  - en las cuentas sin igual (sumas, potencias, raíces) todos los renglones tienen que valer lo mismo;
//  - el último renglón tiene que decir la respuesta correcta.
// Uso: node test/resolucion.test.js [preguntas por generador=2000]
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = path.join(__dirname, '..', 'app', 'js'), N = +process.argv[2] || 2000;
const ctx = vm.createContext({ console, document: { addEventListener() {} } });
for (const f of ['helpers.js', 'resolucion.js', 'materias/01-nivelacion.js']) vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), ctx, { filename: f });
const { FQ } = ctx;

// ---------- de HTML a cuentas ----------
function partes(h) {
  if (h.includes('<table') || h.includes('d-pares')) return [];
  let a; h = h.replace(/<small>.*?<\/small>/g, ';').replace(/&nbsp;/g, ';').replace(/<sup>(.*?)<\/sup>/g, '^($1)').replace(/<\/?b>/g, '');
  do { a = h; h = h.replace(/<span class="d-[tn]">([^<]*)<\/span>/g, '$1').replace(/<span class="d-f"><span>([^<]*)<\/span><span>([^<]*)<\/span><\/span>/g, '(($1)/($2))').replace(/<span class="d-2"><span>([^<]*)<\/span><span>([^<]*)<\/span><\/span>/g, '$1;$2') } while (a !== h);
  if (/[<>]/.test(h.replace(/ [<>] /g, ''))) throw new Error('HTML sin leer: ' + h);
  return h.split(';').flatMap(s => s.split(/ y (?=\()/)).map(s => s.replace(/^\s*Con (?:x = −?\d+|k = −?\d+|el otro punto, x = −?\d+): /, '').replace(/^\s*(En la (?:ecuación|recta) 2[^:]*|\d+ conejos[^:]*|Las raíces son[^:]*|x = −?\d+ no es[^:]*): /, '').trim()).filter(Boolean);
}
const EXP = { '²': 2, '³': 3, '⁴': 4 };
function js(s, env) {
  s = s.replace(/−/g, '-').replace(/·/g, '*').replace(/ : /g, ' / ').replace(/sen 30°/g, '(0.5)').replace(/cos 60°/g, '(0.5)').replace(/°/g, '').replace(/₁/g, '1').replace(/₂/g, '2')
    .replace(/f\((x|-?\d+)\)/g, 'V').replace(/P\(-?\d+\)/g, 'V').replace(/Δx/g, 'X').replace(/Δy/g, 'Y').replace(/[²³⁴]/g, m => '**' + EXP[m]).replace(/\^\(/g, '**(');
  // −3² no existe sin paréntesis en JS: el menos de adelante se aplica después de la potencia
  s = s.replace(/√(\d+|\()/g, (m, x) => x === '(' ? 'Q(' : `Q(${x})`);
  const T = s.match(/\d+|m[12]|[a-zA-ZπΔ]|\*\*|[-+*/()]/g) || []; let resto = s.replace(/\d+|m[12]|[a-zA-ZπΔ]|\*\*|[-+*/()\s]/g, '');
  if (resto) return null;
  let o = '', prev = '';
  for (const k of T) {
    if (/^(\d|[a-zA-ZπΔ(])/.test(k) && prev && (/^(\d+|m[12]|[a-zA-PR-ZπΔ]|\))$/.test(prev))) o += '*';
    if (/^[a-zA-PR-ZπΔ]/.test(k)) { if (!(k in env)) return null; o += `(${env[k]})` } else o += k === '-' && (!prev || prev === '(') ? '-1*' : k;
    prev = k;
  }
  o = o.replace(/\/ ?-1\*(\d+)/g, '/(-$1)');
  try { return new Function('Q', 'return ' + o)(Math.sqrt) } catch (e) { throw new Error(`no pude calcular «${s}» → ${o}`) }
}
const eq = (a, b) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a));

// ---------- con qué valores se cumple cada tipo ----------
const E = {
  lineal: d => [{ x: d.x0 }], sistema: d => [{ x: d.x0, y: d.y0 }], fraccionaria: d => [{ x: d.x0 }], corral: d => [{ c: d.c, g: d.H - d.c }],
  divisible: d => [{ x: d.r, k: d.k }], cuadratica: d => [{ x: d.r }, { x: d.s }], bicuadrada: d => [d.p, -d.p, d.q, -d.q].map(x => ({ x, t: x * x })),
  factorizar: () => [{ x: 7 }], ruffini: () => [{ x: 7 }], resto: d => [{ x: d.r, V: d.r ** 3 + d.a * d.r ** 2 + d.b * d.r + d.c }],
  discriminante: d => [{ a: d.a, b: d.b, c: d.c, 'Δ': d.b ** 2 - 4 * d.a * d.c }], raicesSP: d => [{ a: d.a, b: d.b, c: d.c, x: d.r }],
  recta2: d => [{ m: d.m, b: d.b, x: d.x1, y: d.y1 }], perpendicular: d => [{ m1: d.m, m2: -1 / d.m, x: 1, y: d.m + d.b }],
  vertice: d => [{ a: d.a, b: d.b, c: d.c, x: d.h, y: d.k }], corte: d => [{ x: d.x0, y: d.y0 }],
  trozos: d => [{ x: d.z, V: d.z < d.t ? d.z ** 2 + d.c : 2 * d.z + d.d }], aRad: () => [{ 'π': 180 }], aGrados: () => [{ 'π': 180 }],
  escalera: d => [{ h: d.L / 2, d: d.L / 2 }], distancia: d => [{ X: d.x2 - d.x1, Y: d.y2 - d.y1, d: Math.hypot(d.x2 - d.x1, d.y2 - d.y1) }],
  circunferencia: d => [{ h: d.h, k: d.k, r: d.r, x: d.h + d.r, y: d.k }],
  clasificar: d => { const D = d.a1 * d.b2 - d.a2 * d.b1; return D ? [{ x: (d.c1 * d.b2 - d.c2 * d.b1) / D, y: (d.a1 * d.c2 - d.a2 * d.c1) / D }] : [] }
};
const CADENA = new Set(['sumafr', 'potencias', 'radical', 'jerarquia', 'aRad', 'aGrados']); // todos los renglones valen lo mismo
const norma = s => s.replace(/<table.*?<\/table>/g, '').replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<span class="d-f"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, '$1/$2').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, '');
const FINAL = { clasificar: ok => ({ C: ok.includes('infinitas') ? 'Infinitas' : ok.includes('sin') ? 'Sin' : 'Una' }).C, discriminante: ok => ok.startsWith('2') ? '2raíces' : ok.startsWith('1') ? '1raíz' : 'Ninguna', ruffini: ok => ok.replace(/,/g, '').replace(/\s/g, ''),
  sistema: ok => ok.replace(/[,\s]/g, ''), cuadratica: ok => ok.replace(/ y /g, '').replace(/\s/g, ''), aRad: norma, corral: ok => 'c=' + ok };

const fallas = new Map(), cuenta = {}, falla = (k, m) => { if (!fallas.has(k)) fallas.set(k, m) };
const s = FQ.subjects[0]; let total = 0;
s.G.forEach((gs, ri) => gs.forEach((gen, gi) => {
  for (let v = 0; v < N; v++) {
    const q = gen(); if (!q.an.r) continue; // algunos generadores mezclan preguntas con y sin resolución
    const [tipo, d] = q.an.r, id = `región ${ri + 1}, generador ${gi + 1} (${tipo})`; total++;
    let D; try { D = FQ.des.datos(q) } catch (e) { falla(id + 'x', `${id}: excepción ${e.message}`); continue }
    if (!D) { falla(id, `${id}: no existe el tipo`); continue }
    const C = cuenta[tipo] ||= { eqs: 0, max: 0 }; C.max = Math.max(C.max, D.p.length);
    const todo = FQ.des.html(q);
    if (/\b(NaN|undefined|null|Infinity)\b/.test(todo) || /-\d/.test(norma(todo).replace(/class="[^"]*"/g, ''))) falla(id + 'n', `${id}: valor inválido o menos sin formato en ${norma(todo).slice(0, 300)}`);
    if ((todo.match(/<(span|div|p|li|b|small)\b/g) || []).length !== (todo.match(/<\/(span|div|p|li|b|small)>/g) || []).length) falla(id + 'h', `${id}: etiquetas sin cerrar`);
    const envs = (E[tipo] || (() => [{}]))(d); let base = null;
    const ver = (h, donde, cadena) => {
      let P; try { P = partes(h) } catch (e) { return falla(id + 'p', `${id}, ${donde}: ${e.message}`) }
      for (const p of P) {
        const lados = p.split('=');
        try {
          if (lados.length > 1) {
            if (lados.some(l => !l.trim())) continue; // «h = ?»
            if (/[≥≤≠±?<>]/.test(p)) continue;
            const r = envs.map(env => lados.map(l => js(l, env)));
            if (!r.length || r[0].some(x => x === null)) continue;
            C.eqs++;
            if (!r.some(x => x.every(y => eq(y, x[0])))) falla(id + donde, `${id}, ${donde}: no se cumple «${p}» con ${JSON.stringify(d)}`);
          } else if (cadena) {
            const x = js(p, envs[0]); if (x === null) { falla(id + 'c', `${id}, ${donde}: no pude leer «${p}»`); continue }
            C.eqs++; if (base === null) base = x; else if (!eq(base, x)) falla(id + donde, `${id}, ${donde}: «${p}» da ${x} y tenía que dar ${base} con ${JSON.stringify(d)}`);
          }
        } catch (e) { falla(id + 'e', `${id}, ${donde}: ${e.message}`) }
      }
    };
    const cad = CADENA.has(tipo);
    if (tipo === 'resto') base = envs[0].V;
    ver(D.ini, 'inicio', cad);
    D.p.forEach((p, i) => { ver(p[2], `paso ${i + 1}`, cad || (tipo === 'resto' && i > 0)); if (p[3]) ver(p[3], `cuenta del paso ${i + 1}`, false) });
    if (D.ver) ver(D.ver, 'comprobación', false);
    const fin = norma(D.p[D.p.length - 1][2]), ok = (FINAL[tipo] || norma)(q.ok).replace(/\s/g, '');
    if (!fin.includes(ok)) falla(id + 'f', `${id}: termina en «${fin}» y la respuesta es «${q.ok}»`);
  }
}));
for (const [t, c] of Object.entries(cuenta)) if (!c.eqs && !['dominio', 'razon', 'ruffini'].includes(t)) falla(t, `${t}: no se pudo recalcular ningún renglón`);
for (const t of Object.keys(FQ.des.tipos)) if (!cuenta[t]) falla('u' + t, `${t}: ningún generador lo usa`);
if (fallas.size) { console.log(`✗ ${fallas.size} fallas`); for (const m of fallas.values()) console.log('   ' + m) }
else console.log(`✓ ${Object.keys(cuenta).length} tipos de resolución, ${total} preguntas, ${Object.values(cuenta).reduce((a, c) => a + c.eqs, 0)} cuentas recalculadas`);
if (process.argv[3]) console.log(cuenta);
process.exit(fallas.size ? 1 : 0);
