// Test de la resolución desarmada (js/resolucion.js): genera preguntas y recalcula cada renglón con los números reales.
//  - toda igualdad que aparece (cómo queda, la cuenta y la comprobación) tiene que cumplirse con la solución;
//  - en las cuentas sin igual (sumas, potencias, raíces) todos los renglones tienen que valer lo mismo;
//  - el último renglón tiene que decir la respuesta correcta.
// Uso: node test/resolucion.test.js [preguntas por generador=2000]
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = path.join(__dirname, '..', 'app', 'js'), N = +process.argv[2] || 2000;
const ctx = vm.createContext({ console, document: { addEventListener() {} } });
const dir = d => fs.readdirSync(path.join(APP, d)).filter(f => f.endsWith('.js')).sort().map(f => d + '/' + f);
for (const f of ['helpers.js', 'resolucion.js', ...dir('resoluciones'), ...dir('materias')]) vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), ctx, { filename: f });
const { FQ } = ctx;

// ---------- de HTML a cuentas ----------
function partes(h) {
  if (h.includes('<table') || h.includes('d-pares') || h.includes('class="mx')) return [];
  if (/Σ/.test(h)) return [];
  let a; h = h.replace(/ < /g, ' ‹ ').replace(/<small>.*?<\/small>/g, ';').replace(/&nbsp;|<br>/g, ';').replace(/<sub>(.*?)<\/sub>/g, '_$1').replace(/<sup>(.*?)<\/sup>/g, '^($1)').replace(/<\/?b>/g, '');
  do { a = h; h = h.replace(/<span class="d-[tn]">([^<]*)<\/span>/g, '$1').replace(/<span class="d-f"><span>([^<]*)<\/span><span>([^<]*)<\/span><\/span>/g, '(($1)/($2))').replace(/<span class="d-2">((?:<span>[^<]*<\/span>)+)<\/span>/g, (m, x) => x.replace(/<span>/g, '').replace(/<\/span>/g, ';')) } while (a !== h);
  if (/<\/?[a-z]/.test(h)) throw new Error('HTML sin leer: ' + h);
  return h.split(/;|, (?=[a-zA-Z] = )/).flatMap(s => s.split(/ y (?=\()/)).map(s => s.replace(/^\s*Con (?:[a-zL] = −?\d+(?:\/\d+)?|el otro punto, x = −?\d+): /, '').replace(/^\s*(En la (?:ecuación|recta) 2[^:]*|\d+ conejos[^:]*|Las raíces son[^:]*|x = −?\d+ no es[^:]*): /, '').trim()).filter(Boolean);
}
const EXP = { '²': 2, '³': 3, '⁴': 4 };
function js(s, env) {
  s = s.replace(/(\d),(\d)/g, '$1.$2').replace(/([a-z])[′″]/g, '$1@').replace(/−/g, '-').replace(/sen 90°/g, '(1)').replace(/·/g, '*').replace(/ : /g, ' / ').replace(/sen 30°/g, '(0.5)').replace(/cos 60°/g, '(0.5)').replace(/°/g, '').replace(/₁/g, '1').replace(/₂/g, '2')
    .replace(/f\((x|-?\d+)\)/g, 'V').replace(/P\(-?\d+\)/g, 'V').replace(/Δx/g, 'X').replace(/Δy/g, 'Y').replace(/[²³⁴]/g, m => '**' + EXP[m]).replace(/\^\(/g, '**(');
  // −3² no existe sin paréntesis en JS: el menos de adelante se aplica después de la potencia
  s = s.replace(/√(\d+|\()/g, (m, x) => x === '(' ? 'Q(' : `Q(${x})`);
  const T = s.match(/\d+(?:\.\d+)?|m[12]|[a-zA-ZπΔαβλ]|\*\*|[-+*/()]/g) || []; let resto = s.replace(/\d+(?:\.\d+)?|m[12]|[a-zA-ZπΔαβλ]|\*\*|[-+*/()\s]/g, '');
  if (resto) return null;
  let o = '', prev = '';
  for (const k of T) {
    if (/^(\d|[a-zA-ZπΔαβλ(])/.test(k) && prev && (/^(\d+(?:\.\d+)?|m[12]|[a-zA-PR-ZπΔαβλ]|\))$/.test(prev))) o += '*';
    if (/^[a-zA-PR-ZπΔαβλ]/.test(k)) { if (!(k in env)) return null; o += `(${env[k]})` } else o += k === '-' && (!prev || prev === '(') ? '-1*' : k;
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
const norma = s => s.replace(/<table.*?<\/table>/g, '').replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<span class="d-f"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, '$1/$2').replace(/<\/?[a-z][^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, '');
const FINAL = { clasificar: ok => ({ C: ok.includes('infinitas') ? 'Infinitas' : ok.includes('sin') ? 'Sin' : 'Una' }).C, discriminante: ok => ok.startsWith('2') ? '2raíces' : ok.startsWith('1') ? '1raíz' : 'Ninguna', ruffini: ok => ok.replace(/,/g, '').replace(/\s/g, ''),
  sistema: ok => ok.replace(/[,\s]/g, ''), cuadratica: ok => ok.replace(/ y /g, '').replace(/\s/g, ''), aRad: norma, corral: ok => 'c=' + ok };

const fallas = new Map(), cuenta = {}, falla = (k, m) => { if (!fallas.has(k)) fallas.set(k, m) };
let total = 0; const sin = [];
for (const s of FQ.subjects) s.G.forEach((gs, ri) => gs.forEach((gen, gi) => {
  for (let v = 0; v < N; v++) {
    const q = gen(); if (!FQ.des.rz(q)) { const x = `${s.id} ${ri + 1}.${gi + 1}: ${q.q.replace(/<[^>]+>/g, '')}`; if (s.id !== 'nivelacion' && !sin.includes(x)) sin.push(x); continue } // algunos generadores mezclan preguntas con y sin resolución
    const [tipo, d = {}] = FQ.des.rz(q), id = `${s.id}, región ${ri + 1}, generador ${gi + 1} (${tipo})`; total++;
    let D; try { D = FQ.des.datos(q) } catch (e) { falla(id + 'x', `${id}: excepción ${e.message}`); continue }
    if (!D) { falla(id, `${id}: no existe el tipo`); continue }
    const C = cuenta[tipo] ||= { eqs: 0, max: 0 }; C.max = Math.max(C.max, D.p.length);
    const todo = FQ.des.html(q);
    if (/\b(NaN|undefined|null|Infinity)\b/.test(todo) || /-\d/.test(norma(todo).replace(/class="[^"]*"/g, ''))) falla(id + 'n', `${id}: valor inválido o menos sin formato en ${norma(todo).slice(0, 300)}`);
    if ((todo.match(/<(span|div|p|li|b|small)\b/g) || []).length !== (todo.match(/<\/(span|div|p|li|b|small)>/g) || []).length) falla(id + 'h', `${id}: etiquetas sin cerrar`);
    if (/undefined|NaN/.test(JSON.stringify(d, (k, x) => x === undefined ? 'undefined' : x))) falla(id + 'u', `${id}: faltan datos en ${JSON.stringify(d)}`);
    const envs = E[tipo] ? E[tipo](d) : D.e || [{}]; let base = null;
    const ver = (h, donde, cadena) => {
      let P; try { P = partes(h) } catch (e) { return falla(id + 'p', `${id}, ${donde}: ${e.message}`) }
      for (const p of P) {
        const lados = p.split('=');
        try {
          if (lados.length > 1) {
            if (lados.some(l => !l.trim())) continue; // «h = ?»
            if (/[≥≤≠±?‹>≈→]/.test(p)) continue;
            // de cada igualdad se comparan los lados que se pueden calcular
            const r = envs.map(env => lados.map(l => js(l, env)).filter(x => x !== null));
            if (!r.length || r[0].length < 2 || (s.id === 'nivelacion' && r[0].length < lados.length)) continue;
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
    // «compatible» muestra a propósito una igualdad imposible: 0 = k
    if (tipo !== 'compatible') ver(D.ini, 'inicio', cad);
    if (tipo !== 'compatible') D.p.forEach((p, i) => { ver(p[2], `paso ${i + 1}`, cad || (tipo === 'resto' && i > 0)); if (p[3]) ver(p[3], `cuenta del paso ${i + 1}`, false) });
    if (D.ver) ver(D.ver, 'comprobación', false);
    const fin = norma(D.p[D.p.length - 1][2]), ok = (FINAL[tipo] || norma)(q.ok).replace(/\s/g, '');
    const cabe = tipo in FINAL || s.id === 'nivelacion' ? fin.includes(ok) : (' ' + fin + ' ').split(ok).slice(0, -1).some((x, i, L) => !/[\d/,−]$/.test(x) || /[^\d]$/.test(x) && /^[^\d−√(]/.test(ok) || x === ' ') ;
    if (!cabe) falla(id + 'f', `${id}: termina en «${fin}» y la respuesta es «${q.ok}»`);
  }
}));
const sinCuenta = [];
for (const [t, c] of Object.entries(cuenta)) if (!c.eqs) sinCuenta.push(t);
if (sinCuenta.length && process.argv[3]) console.log('sin cuentas para recalcular (se revisan a ojo): ' + sinCuenta.join(', '));
if (process.argv[3]) console.log('sin resolución:\n  ' + sin.join('\n  '));
for (const t of Object.keys(FQ.des.tipos)) if (!cuenta[t]) falla('u' + t, `${t}: ningún generador lo usa`);
if (fallas.size) { console.log(`✗ ${fallas.size} fallas`); for (const m of fallas.values()) console.log('   ' + m) }
else console.log(`✓ ${Object.keys(cuenta).length} tipos de resolución, ${total} preguntas, ${Object.values(cuenta).reduce((a, c) => a + c.eqs, 0)} cuentas recalculadas`);
if (process.argv[3] === 'cuentas') console.log(cuenta);
process.exit(fallas.size ? 1 : 0);
