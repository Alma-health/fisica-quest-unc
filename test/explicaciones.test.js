// Comprueba las explicaciones visuales con miles de preguntas reales de cada materia:
//  - formato de cada paso, piezas que existen, ids sin repetir y capas declaradas en la leyenda;
//  - que lo resaltado esté en la ecuación y que no aparezcan NaN, undefined ni infinitos (tampoco entre dos pasos);
//  - que el punto o la respuesta final de la explicación coincida con la respuesta de la pregunta.
// Uso: node test/explicaciones.test.js [veces=300] [ruta a katex.min.js, para validar también el LaTeX]
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = path.join(__dirname, '..', 'app'), N = +process.argv[2] || 300;
const katex = process.argv[3] && require(path.resolve(process.argv[3]));
const nada = () => {};
const ctx = vm.createContext({ console, setTimeout, clearTimeout, performance, matchMedia: () => ({ matches: true }), requestAnimationFrame: nada, addEventListener: nada, document: {} });
ctx.window = ctx;
const run = f => vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), ctx, { filename: f });
run('js/helpers.js'); run('explicacion-visual/piezas.js'); run('explicacion-visual/motor.js');
const html = fs.readFileSync(path.join(APP, 'index.html'), 'utf8');
for (const f of fs.readdirSync(path.join(APP, 'explicacion-visual/contenido'))) {
  run('explicacion-visual/contenido/' + f);
  if (!html.includes(`src="explicacion-visual/contenido/${f}"`)) { console.log(`✗ ${f} no está en index.html`); process.exitCode = 1 }
}
for (const f of fs.readdirSync(path.join(APP, 'js/materias'))) run('js/materias/' + f);
const FQ = ctx.FQ, V = FQ.vis, errs = new Set(), usadas = {};

function numeros(x, donde) {
  if (typeof x === 'number' && !Number.isFinite(x)) errs.add(`${donde}: número inválido`);
  else if (typeof x === 'string' && /NaN|undefined|Infinity|null/.test(x)) errs.add(`${donde}: texto inválido: ${x.slice(0, 90)}`);
  else if (x && typeof x === 'object') for (const k of Object.keys(x)) numeros(x[k], `${donde}.${k}`);
}
function revisar(e, datos) {
  const pasos = typeof e.pasos === 'function' ? e.pasos(datos) : e.pasos;
  if (pasos.length < 2) errs.add(`${e.id}: necesita al menos 2 pasos`);
  pasos.forEach((p, i) => {
    const d = `${e.id} paso ${i + 1}`;
    for (const k of ['titulo', 'latex', 'texto', 'recorda']) if (!p[k]) errs.add(`${d}: falta ${k}`);
    if (!p.escena?.camara?.centro || !p.escena.camara.caja) errs.add(`${d}: la cámara necesita centro y caja`);
    for (const r of [].concat(p.resaltado || [])) if (!p.latex.includes(r)) errs.add(`${d}: lo resaltado no está en la ecuación: ${r} | ${p.latex}`);
    const objs = V.simples(p.escena.objetos), ids = objs.map(o => o.id);
    if (new Set(ids).size !== ids.length) errs.add(`${d}: ids repetidos: ${ids.filter((x, j) => ids.indexOf(x) !== j)}`);
    for (const o of objs) if (!e.capas[o.capa]) errs.add(`${d}: el objeto ${o.id} tiene una capa que no está en la leyenda: ${o.capa}`);
    numeros({ ...p, escena: { objs, camara: p.escena.camara } }, d);
    if (/undefined|\\[a-z]/i.test(V.plano(V.resaltar('', []) + p.latex))) errs.add(`${d}: la versión sin KaTeX queda con comandos: ${V.plano(p.latex)}`);
    if (katex) try { katex.renderToString(V.resaltar(p.latex, p.resaltado), { throwOnError: true, displayMode: true }); objs.forEach(o => o.latex && katex.renderToString(o.latex)) } catch (x) { errs.add(`${d}: LaTeX: ${x.message}`) }
    for (const t of [.2, .5, .8]) numeros(V.estado(pasos, Math.min(pasos.length - 1, i + t)), `${d} +${t}`);
  });
  return pasos;
}
// la respuesta de la pregunta tiene que salir en el último dato clave o en el dibujo final
const final = {
  'sistema-2x2': (q, d) => q.ok === ctx.eval_M(`x = ${d.x0}, y = ${d.y0}`) && d.a1 * d.x0 + d.b1 * d.y0 === d.c1 && d.a2 * d.x0 + d.b2 * d.y0 === d.c2,
  distancia: (q, d, ps) => ps.at(-1).latex.endsWith('= ' + q.ok),
  cuadratica: (q, d) => q.ok === ctx.eval_M(`x = ${Math.min(d.r, d.s)} y x = ${Math.max(d.r, d.s)}`)
};
vm.runInContext('globalThis.eval_M = M', ctx);
for (const e of Object.values(V.lista)) if (e.ejemplo) revisar(e, e.ejemplo);
for (const s of FQ.subjects) for (const g of s.G.flat()) for (let n = 0; n < N; n++) {
  const q = g(); if (!q.vis) { if (n > 20) break; continue }
  const e = V.lista[q.vis.id]; if (!e) { errs.add(`una pregunta de ${s.id} usa la explicación ${q.vis.id}, que no existe`); break }
  usadas[e.id] = (usadas[e.id] || 0) + 1;
  const ps = revisar(e, q.vis.datos);
  if (final[e.id] && !final[e.id](q, q.vis.datos, ps)) errs.add(`${e.id}: no coincide con la respuesta ${q.ok} (${JSON.stringify(q.vis.datos)})`);
}
for (const id of Object.keys(V.lista)) if (!usadas[id]) errs.add(`${id}: ninguna pregunta la usa`);
if (errs.size) { [...errs].slice(0, 25).forEach(e => console.log('✗ ' + e)); console.log(errs.size + ' errores'); process.exit(1) }
for (const [id, n] of Object.entries(usadas)) console.log(`✓ ${id}: ${n} preguntas`);
