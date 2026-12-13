// Test de generadores: llama N veces a cada generador de cada materia y comprueba que
//  - cada generador tenga su explicación fácil en js/metodos: [qué te piden, analogía, [pasos]];
//  - haya siempre 4 opciones distintas y `ok` esté entre ellas;
//  - no aparezcan NaN, undefined, null, Infinity ni decimales con punto.
// Cada materia corre en un worker con timeout, para detectar bucles do...while colgados.
// Uso: node test/generadores.test.js [veces=5000] [timeoutSeg=120]
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const APP = path.join(__dirname, '..', 'app', 'js');
const N = +process.argv[2] || 5000;
const TIMEOUT = (+process.argv[3] || 120) * 1000;

function loadSubject(file) {
  const ctx = vm.createContext({ console });
  vm.runInContext(fs.readFileSync(path.join(APP, 'helpers.js'), 'utf8'), ctx, { filename: 'helpers.js' });
  vm.runInContext(fs.readFileSync(path.join(APP, 'materias', file), 'utf8'), ctx, { filename: file });
  const met = path.join(APP, 'metodos', file);
  if (fs.existsSync(met)) vm.runInContext(fs.readFileSync(met, 'utf8'), ctx, { filename: 'metodos/' + file });
  const lec = path.join(APP, 'lecciones', file);
  if (fs.existsSync(lec)) vm.runInContext(fs.readFileSync(lec, 'utf8'), ctx, { filename: 'lecciones/' + file });
  vm.runInContext(fs.readFileSync(path.join(APP, 'videos.js'), 'utf8'), ctx, { filename: 'videos.js' });
  const s = ctx.FQ.subjects[0]; s.HOW = ctx.FQ.how[s.id]; s.LEC = ctx.FQ.lec[s.id]; s.VID = ctx.FQ.vid[s.id]; s.VT = ctx.FQ.VT; return s;
}

const BAD = /\b(NaN|undefined|null|Infinity)\b/;
const DOT_DECIMAL = /\d\.\d/;

// Anatomía del problema (obligatoria en las materias con anatomia: true):
// {d: [datos], u: qué te piden, o: tipo, t: trampa, p: [pasos]}, sin textos vacíos.
function checkAnat(an) {
  if (!an || typeof an !== 'object') return ['falta la anatomía (5.º argumento de Q)'];
  const errs = [], txt = x => typeof x === 'string' && x.trim();
  if (!Array.isArray(an.d) || !an.d.every(txt)) errs.push('anatomía: d tiene que ser una lista de textos');
  for (const k of ['u', 'o', 't']) if (!txt(an[k])) errs.push(`anatomía: ${k} vacío`);
  if (!Array.isArray(an.p) || !an.p.length || !an.p.every(txt)) errs.push('anatomía: p tiene que tener al menos un paso');
  for (const s of [...(an.d || []), an.u, an.o, an.t, ...(an.p || [])].map(String)) {
    if (BAD.test(s)) errs.push('anatomía: valor inválido en: ' + s.slice(0, 120));
    if (DOT_DECIMAL.test(s)) errs.push('anatomía: decimal con punto en: ' + s.slice(0, 120));
  }
  return errs;
}

function check(r, anat) {
  const errs = [];
  if (!r || typeof r !== 'object') return ['no devolvió un objeto'];
  if (anat || r.an) errs.push(...checkAnat(r.an));
  for (const k of ['q', 'ok', 'exp']) if (typeof r[k] !== 'string' || !r[k]) errs.push(`${k} vacío o no es texto`);
  if (!Array.isArray(r.opts) || r.opts.length !== 4) errs.push(`opts tiene ${r.opts && r.opts.length} elementos`);
  else {
    if (new Set(r.opts).size !== 4) errs.push('opciones repetidas: ' + JSON.stringify(r.opts));
    if (!r.opts.includes(r.ok)) errs.push('ok no está entre las opciones');
  }
  const all = [r.q, r.ok, r.exp, ...(r.opts || [])].map(String);
  for (const s of all) {
    if (BAD.test(s)) errs.push('valor inválido en: ' + s.slice(0, 120));
    if (DOT_DECIMAL.test(s)) errs.push('decimal con punto en: ' + s.slice(0, 120));
  }
  return errs;
}

if (!isMainThread) {
  const s = loadSubject(workerData.file);
  const fails = [];
  if (s.G.length !== s.REG.length) fails.push(`G tiene ${s.G.length} regiones y REG ${s.REG.length}`);
  if (!s.VID || s.VID.length !== s.REG.length) fails.push('js/videos.js no tiene una entrada por región');
  else s.VID.forEach((v, ri) => { if (!v.q || v.g.length !== s.G[ri].length) fails.push(`región ${ri + 1}: videos.js tiene ${v.g.length} ejercicios y G ${s.G[ri].length}`); v.g.flat().forEach(id => { if (!s.VT[id]) fails.push(`video ${id} sin título en FQ.VT`) }) });
  if (!s.LEC) fails.push('falta js/lecciones/' + workerData.file);
  else {
    if (s.LEC.length !== s.REG.length) fails.push(`lecciones tiene ${s.LEC.length} regiones y REG ${s.REG.length}`);
    const txt = x => typeof x === 'string' && x.trim() && !BAD.test(x);
    s.LEC.forEach((l, ri) => { if (!(Array.isArray(l) && l.length === 3 && txt(l[0]) && txt(l[1]) && Array.isArray(l[2]) && l[2].length >= 2 && l[2].every(txt))) fails.push(`región ${ri + 1}: la lección tiene que ser [qué estamos viendo, analogía, [lo que tenés que saber]]`) });
  }
  if (!s.HOW) fails.push('falta js/metodos/' + workerData.file);
  else {
    if (s.HOW.length !== s.G.length) fails.push(`metodos tiene ${s.HOW.length} regiones y G ${s.G.length}`);
    s.G.forEach((gs, ri) => {
      const h = s.HOW[ri] || [];
      if (h.length !== gs.length) fails.push(`región ${ri + 1}: ${gs.length} generadores y ${h.length} métodos`);
      h.forEach((e, gi) => {
        const txt = x => typeof x === 'string' && x.trim() && !BAD.test(x);
        const ok = Array.isArray(e) && e.length === 3 && txt(e[0]) && txt(e[1]) && Array.isArray(e[2]) && e[2].length && e[2].every(txt);
        if (!ok) fails.push(`región ${ri + 1}, explicación ${gi + 1}: tiene que ser [qué te piden, analogía, [pasos]] sin textos vacíos ni inválidos`);
      });
    });
  }
  let calls = 0;
  s.G.forEach((gs, ri) => gs.forEach((gen, gi) => {
    parentPort.postMessage({ at: `región ${ri + 1}, generador ${gi + 1}` });
    const seen = new Set();
    for (let k = 0; k < workerData.n; k++) {
      let errs;
      try { errs = check(gen(), s.anatomia); } catch (e) { errs = ['excepción: ' + e.message]; }
      calls++;
      for (const e of errs) {
        const key = `región ${ri + 1}, generador ${gi + 1}: ${e}`;
        if (!seen.has(e) && seen.size < 3) { seen.add(e); fails.push(key); }
      }
    }
  }));
  parentPort.postMessage({ done: true, fails, calls, name: s.name });
} else {
  const files = fs.readdirSync(path.join(APP, 'materias')).filter(f => f.endsWith('.js')).sort();
  let failed = false;
  const runs = files.map(file => new Promise(resolve => {
    const w = new Worker(__filename, { workerData: { file, n: N } });
    let at = 'cargando';
    const t = setTimeout(() => { failed = true; console.log(`✗ ${file}: timeout de ${TIMEOUT / 1000} s en ${at} (¿bucle colgado?)`); w.terminate(); resolve(); }, TIMEOUT);
    w.on('message', m => {
      if (m.at) at = m.at;
      if (m.done) {
        clearTimeout(t);
        if (m.fails.length) { failed = true; console.log(`✗ ${file} (${m.name}):`); m.fails.forEach(f => console.log('   ' + f)); }
        else console.log(`✓ ${file} (${m.name}): ${m.calls} llamadas`);
        resolve();
      }
    });
    w.on('error', e => { clearTimeout(t); failed = true; console.log(`✗ ${file}: ${e.message}`); resolve(); });
  }));
  Promise.all(runs).then(() => { console.log(failed ? '\nFALLÓ' : '\nTodo bien'); process.exit(failed ? 1 : 0); });
}
