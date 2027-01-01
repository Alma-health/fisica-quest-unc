// Física Quest UNC · motor compartido: mapa del año, mapa de cada materia, batalla,
// sprites, progreso global y migración del progreso de los 7 juegos sueltos.
(function () {
'use strict';

const SUBJ = FQ.subjects.slice().sort((a, b) => a.cuat - b.cuat);
const byId = Object.fromEntries(SUBJ.map(s => [s.id, s]));
const TERMS = [
  { cuat: 0, name: 'Curso de Nivelación', note: 'El punto de partida: abre las materias del 1° cuatrimestre.' },
  { cuat: 1, name: '1° cuatrimestre', note: '' },
  { cuat: 2, name: '2° cuatrimestre', note: 'Se desbloquean con sus correlativas del plan 2010.' },
];
const KEY = 'fqunc1';
const TITLES = ['Aprendiz', 'Iniciado', 'Calculista', 'Cazador', 'Espadachín', 'Maestro', 'Leyenda'];
const XPL = 120, HEARTS = 5;

// ---------- sprites: enemigo(), spr(), heroe(), retrato(), FORMAS y SELLO están en js/sprites.js ----------

// ---------- estado ----------
// last: última región abierta {s, i}. miss: tipos de ejercicio fallados, miss[materia][región][tipo] = 1 a 3.
// st = { v, xp (global), free (modo libre), subj: {id: {done:[], best:{}}}, imp: [claves viejas ya importadas] }
const fresh = () => ({ v: 1, xp: 0, free: false, subj: {}, imp: [], last: null, miss: {} });
let st = fresh();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch (e) {} };
const prog = s => st.subj[s.id] || (st.subj[s.id] = { done: [], best: {} });
const stars = h => h >= 5 ? 3 : h >= 3 ? 2 : 1;
const starStr = n => '★'.repeat(n) + '☆'.repeat(3 - n);
const doneCount = s => prog(s).done.filter(i => i < s.REG.length).length;
// El héroe evoluciona dentro de cada materia: despierta al superar un tercio de las regiones y asciende con dos tercios.
// Se cuenta por materia, así que al empezar una nueva vuelve a la forma base.
const pideForma = (s, k) => Math.ceil(s.REG.length * k / 3);
const forma = s => doneCount(s) >= pideForma(s, 2) ? 2 : doneCount(s) >= pideForma(s, 1) ? 1 : 0;
const complete = s => doneCount(s) === s.REG.length;
const starsOf = s => prog(s).done.filter(i => i < s.REG.length).reduce((a, i) => a + stars(prog(s).best[i] || 1), 0);
const unlocked = s => st.free || s.req.every(id => complete(byId[id]));
const regionOpen = (s, i) => st.free || i === 0 || prog(s).done.includes(i - 1);
const lista = a => a.length < 2 ? a.join() : a.slice(0, -1).join(', ') + (/^(<b>)?I/.test(a[a.length - 1]) ? ' e ' : ' y ') + a[a.length - 1];
const names = ids => { const n = ids.map(id => byId[id].short); return n.length > 1 ? n.slice(0, -1).join(', ') + ' y ' + n[n.length - 1] : n[0] };

// Importa el progreso de los juegos sueltos (nq1, aq1, …): suma su XP y une regiones y récords.
function migrate() {
  for (const s of SUBJ) {
    if (st.imp.includes(s.legacy)) continue;
    let o = null;
    try { o = JSON.parse(localStorage.getItem(s.legacy)) } catch (e) {}
    if (!o || typeof o.xp !== 'number') continue;
    st.xp += o.xp;
    const p = prog(s);
    for (const i of o.done || []) if (Number.isInteger(i) && i < s.REG.length && !p.done.includes(i)) p.done.push(i);
    for (const [k, v] of Object.entries(o.best || {})) if (+k < s.REG.length) p.best[k] = Math.max(p.best[k] || 0, +v || 0);
    st.imp.push(s.legacy);
  }
}

// ---------- repaso: lo que se falla vuelve a aparecer más seguido hasta que sale bien ----------
const missOf = (s, i) => st.miss?.[s.id]?.[i] || {};
const missCount = (s, i) => Object.values(missOf(s, i)).filter(n => n > 0).length;
function anotar(s, i, k, bien) {
  const m = ((st.miss ||= {})[s.id] ||= {})[i] ||= {}, n = Math.max(0, Math.min(3, (m[k] || 0) + (bien ? -1 : 1)));
  if (n) m[k] = n; else delete m[k];
}

// ---------- vistas ----------
const $ = id => document.getElementById(id);
let cur = null, B = null;

function show(view) { for (const v of ['home', 'map', 'lesson', 'battle']) $(v).hidden = v !== view; $('ov').hidden = true; $('vict').hidden = true; window.scrollTo(0, 0) }

function heroHTML(extra, s) {
  const lv = Math.floor(st.xp / XPL) + 1, ttl = TITLES[Math.min(lv - 1, TITLES.length - 1)];
  return `${retrato(forma(s))}<div><b>${ttl} · nivel ${lv}</b><div class="small">${st.xp} XP · ${extra}</div><div class="xp"><i style="width:${(st.xp % XPL) / XPL * 100}%"></i></div></div>`;
}

// la próxima región para jugar: sigue en la última materia si todavía le falta algo
function proxima() {
  const falta = s => s.REG.findIndex((r, i) => regionOpen(s, i) && !prog(s).done.includes(i));
  const ult = st.last && byId[st.last.s];
  for (const s of [ult, ...SUBJ]) if (s && unlocked(s) && falta(s) >= 0) return { s, i: falta(s) };
  return null;
}

function renderHome() {
  const p = proxima(), c = $('contBtn'); c.hidden = !p;
  if (p) { c.dataset.s = p.s.id; c.dataset.i = p.i; c.innerHTML = `<span>${st.xp ? 'Continuar' : 'Empezar'}</span><small>${p.s.short} · ${p.i + 1}. ${p.s.REG[p.i].n}</small>` }
  const tot = SUBJ.reduce((a, s) => a + s.REG.length, 0), dn = SUBJ.reduce((a, s) => a + doneCount(s), 0);
  const sj = proxima()?.s || byId[st.last?.s] || SUBJ[0]; // el héroe de la portada es el de la materia que sigue
  $('heroHome').innerHTML = heroHTML(`${dn} de ${tot} regiones`, sj); $('heroePort').innerHTML = heroe(forma(sj));
  $('freeBtn').setAttribute('aria-pressed', st.free);
  $('freeTxt').textContent = st.free ? 'Todas las materias y regiones abiertas para practicar. El progreso se guarda igual.' : 'Activalo para practicar cualquier materia sin correlativas.';
  $('terms').innerHTML = TERMS.map(t => `<section class="term"><h2>${t.name}</h2>${t.note ? `<p class="small">${t.note}</p>` : ''}<div class="worlds">${SUBJ.filter(s => s.cuat === t.cuat).map(worldHTML).join('')}</div></section>`).join('');
}

function worldHTML(s) {
  const open = unlocked(s), n = doneCount(s), T = s.REG.length, done = n === T;
  const status = done ? '<span class="tag ok">Completa</span>' : open ? `<span class="tag">${n ? 'En curso' : 'Jugar'}</span>` : `<span class="tag lock">🔒 Necesita ${names(s.req)}</span>`;
  return `<button class="world" data-s="${s.id}" ${open ? '' : 'disabled'} aria-label="${s.name}: ${n} de ${T} regiones${open ? '' : ', bloqueada'}">
    <span class="wbadge">${s.glyph}</span><h3>${s.name}</h3><span class="small wsub">${T} regiones</span>
    <span class="wfoot"><span class="meter"><i style="width:${n / T * 100}%"></i></span>
    <span class="wstat"><span>${n}/${T} · <span class="stars">★</span> ${starsOf(s)}/${3 * T}</span>${status}</span></span></button>`;
}

function openSubject(id) { cur = byId[id]; verMapa() }

// El mapa de una materia es su isla 3D (js/mundo/) si ya la tiene; si no, o si el jugador prefiere la lista, el camino de sellos.
// avance: región recién superada por primera vez; al volver a la isla se ve caer al guardián y el héroe camina a la próxima.
let avance = null;
const conIsla = s => !st.lista && !sinIsla && !!FQ.mundo?.hay(s.id);
let sinIsla = false; // este dispositivo no pudo mostrar 3D
function verMapa() {
  const s = cur, p = prog(s), isla = conIsla(s); renderMap();
  $('mundo').hidden = !isla; $('mapLista').hidden = isla; $('verIsla').hidden = sinIsla || !FQ.mundo?.hay(s.id); show('map'); if (!isla) { avance = null; return }
  const sig = s.REG.findIndex((r, i) => regionOpen(s, i) && !p.done.includes(i)), v = avance?.s === s.id ? avance.i : null; avance = null;
  const guardada = st.pos?.[s.id], pos = v ?? (regionOpen(s, guardada ?? -1) && guardada >= 0 ? guardada : sig < 0 ? s.REG.length - 1 : sig);
  $('mTit').textContent = s.short; $('mSub').textContent = `${doneCount(s)} de ${s.REG.length} · ${FORMAS[forma(s)]}`; $('mCarga').hidden = false; $('mcard').classList.add('espera');
  const llega = i => { (st.pos ||= {})[s.id] = i; save() };
  FQ.mundo.abrir({ id: s.id, forma: forma(s), pos, sig, vencido: v, llega, jugar: openLesson, falla: () => { sinIsla = true; if (cur === s && !$('map').hidden) verMapa() },
    guardian: i => i === s.REG.length - 1 ? 'soberano' : i % 2 ? 'verdugo' : 'bestia',
    paradas: s.REG.map((r, i) => { const n = missCount(s, i); return { n: r.n, t: r.t, hecha: p.done.includes(i), abierta: regionOpen(s, i), estrellas: starStr(stars(p.best[i] || 1)), rep: n ? `↻ ${n} ${n > 1 ? 'tipos' : 'tipo'} de ejercicio para repasar` : '' } })
  }).then(() => { if (cur === s) { $('mCarga').hidden = true; $('mcard').classList.remove('espera') } }, e => { console.warn('Isla 3D:', e); sinIsla = true; if (cur === s && !$('map').hidden) verMapa() });
}

function renderMap() {
  const s = cur, p = prog(s);
  $('mapTitle').textContent = s.name;
  $('mapDesc').textContent = s.desc;
  $('heroMap').innerHTML = heroHTML(`${doneCount(s)} de ${s.REG.length} regiones`, s);
  $('evol').innerHTML = FORMAS.map((n, k) => { const f = forma(s), falta = pideForma(s, k) - doneCount(s); return `<li class="${k === f ? 'act' : k > f ? 'falta' : ''}"><span>${heroe(k)}</span><div><b>${n}</b><small>${k === f ? 'Tu forma ahora' : k < f ? 'Superada' : `${falta > 1 ? 'Faltan' : 'Falta'} ${falta} ${falta > 1 ? 'regiones' : 'región'}`}</small></div></li>` }).join('');
  const sig = s.REG.findIndex((r, i) => regionOpen(s, i) && !p.done.includes(i));
  $('road').innerHTML = s.REG.map((r, i) => {
    const open = regionOpen(s, i), done = p.done.includes(i), rep = missCount(s, i);
    return `<button class="node${done ? ' hecha' : ''}${i === sig ? ' sig' : ''}" data-i="${i}" ${open ? '' : 'disabled'}><span class="badge">${r.g}</span><span><h3>${i + 1} · ${r.n}</h3><div class="t">${r.t}</div>${rep ? `<div class="rep">↻ ${rep} ${rep > 1 ? 'tipos' : 'tipo'} de ejercicio para repasar</div>` : ''}</span><span class="st">${done ? `<span class="stars">${starStr(stars(p.best[i] || 1))}</span>` : open ? '<span class="jugar">Jugar</span>' : '🔒<span class="oculto">Bloqueada</span>'}</span></button>`;
  }).join('');
}

// ---------- lección (antes de cada región) ----------
// L = FQ.lec[materia][región] = [qué estamos viendo, analogía, [lo que tenés que saber]]; los ejercicios salen de FQ.how.
let LI = 0, LB = false; // región de la lección y si se abrió desde una batalla en curso
// Videos de Gerson Profe (js/videos.js): miniaturas con link, y búsqueda del tema cuando no hay.
const YT = id => 'https://www.youtube.com/watch?v=' + id;
const vidCards = ids => ids.map(id => `<a class="vid" href="${YT(id)}" target="_blank" rel="noopener"><img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" loading="lazy"><span>${FQ.VT[id] || 'Video'}<small>Gerson Profe · YouTube ↗</small></span></a>`).join('');
const vidSearch = q => `<p class="small vq">Buscar más sobre «${q}»: <a href="https://www.youtube.com/@Gerson26.02/search?query=${encodeURIComponent(q)}" target="_blank" rel="noopener">en el canal de Gerson Profe ↗</a> · <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(q + ' explicación')}" target="_blank" rel="noopener">en todo YouTube ↗</a></p>`;
function vidBlock(v, ids) {
  return ids.length ? `<div class="vids">${vidCards(ids)}</div>${vidSearch(v.q)}`
    : `<p>Gerson Profe no tiene un video justo de esto. Podés buscar el tema:</p>${vidSearch(v.q)}`;
}
// Ejemplo resuelto: una pregunta nueva del mismo tipo, con sus números, resuelta paso a paso.
// Los pasos salen de la anatomía (si la tiene) o de la explicación: cada oración es un paso,
// lo que va antes de ":" es lo que hacés y lo que va después es la cuenta, y las cadenas de "=" van una por renglón.
function expSteps(e) {
  const out = [];
  for (const sent of e.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿])/)) {
    const c = sent.indexOf(': ');
    const parts = c > 0 && c < sent.length - 3 ? [sent.slice(0, c + 1), sent.slice(c + 2)] : [sent];
    for (let p of parts.flatMap(x => x.split(/,\s+(?=(?:y|así que|entonces|luego|o sea)\s)/))) {
      p = p.replace(/^(y|así que|entonces|luego|o sea)\s/, m => m[0].toUpperCase() + m.slice(1)); // no toca variables como x³
      const eq = p.split(' = ');
      out.push(eq.length >= 3 && !/, | y /.test(p) ? `<span class="chain">${eq[0]}${eq.slice(1).map(x => `<br>= ${x}`).join('')}</span>` : p);
    }
  }
  return out;
}
function example(s, i, k, avoid) {
  const gen = s.G[i]?.[k]; if (!gen) return null;
  let q; for (let n = 0; n < 12; n++) { q = gen(); if (q.q !== avoid) break }
  return q.q === avoid ? null : q;
}
function exampleHTML(s, i, k, avoid) {
  const q = example(s, i, k, avoid);
  if (!q) return '<p class="small">Este tipo de pregunta no tiene otro ejemplo distinto: mirá los pasos de «Explicámelo fácil».</p>';
  const steps = q.an?.p || expSteps(q.exp);
  const des = FQ.des?.html(q) || '';
  return `<div class="ej"><p class="ejt">Ejemplo resuelto</p><div class="ejq">${q.q}</div>`
    + (des || `<ol class="ejp">${steps.map(p => `<li>${p}</li>`).join('')}</ol>`
    + `<p class="ejr">Respuesta: <b>${q.ok}</b></p>${q.an?.p ? `<p class="small">${q.exp}</p>` : ''}`)
    + `<button type="button" class="pill ejo" data-ej="${i}:${k}">Ver otro ejemplo</button></div>`;
}
function lessonHTML(s, i) {
  const r = s.REG[i], L = FQ.lec[s.id]?.[i], H = FQ.how[s.id]?.[i] || [], V = FQ.vid?.[s.id]?.[i];
  const all = V ? [...new Set(V.g.flat())] : [];
  const sec = (t, h) => `<section class="lsec"><h3>${t}</h3>${h}</section>`;
  return `<p class="leye">Antes de pelear, leé esto</p>`
    + (L ? sec('¿Qué estamos viendo?', `<p>${L[0]}</p><p class="ki"><b>Imaginalo así:</b> ${L[1]}</p>`)
      + sec('Lo que tenés que saber', `<ul class="lkeys">${L[2].map(x => `<li>${x}</li>`).join('')}</ul>`) : '')
    + (V ? sec('Videos para entenderlo', (all.length ? '<p class="small">Videos cortos de Gerson Profe sobre los temas de esta región. Se abren en YouTube.</p>' : '') + vidBlock(V, all)) : '')
    + (H.length ? sec('Cómo se resuelve cada ejercicio', `<p class="small">En esta región te van a tocar ${H.length} tipos de ejercicio. Tocá cada uno para abrirlo o cerrarlo.</p>`
      + H.map((h, k) => `<details class="steps lex" open><summary><span class="lnum">${k + 1}</span><span>${h[0]}</span></summary><p class="ki"><b>Imaginalo así:</b> ${h[1]}</p><ol>${h[2].map(p => `<li>${p}</li>`).join('')}</ol><div class="ejbox">${exampleHTML(s, i, k)}</div>${V?.g[k]?.length ? `<p class="lvid">▶ Video: ${V.g[k].map(id => `<a href="${YT(id)}" target="_blank" rel="noopener">${FQ.VT[id]}</a>`).join(' · ')}</p>` : ''}</details>`).join('')) : '')
    + sec('Resumen para llevarte', `<p>${r.th}</p>`);
}
function openLesson(i, fromBattle) {
  LI = i; LB = !!fromBattle; show('lesson');
  $('lname').innerHTML = `<small>Lección · ${cur.short}</small>${i + 1} · ${cur.REG[i].n}`;
  $('lbody').innerHTML = lessonHTML(cur, i);
  $('lback').textContent = LB ? '← Volver a la batalla' : '← Mapa';
  for (const b of [$('lgo'), $('lgo1')]) b.textContent = LB ? 'Volver a la batalla' : b.id === 'lgo' ? '¡Entendido! A los ejercicios' : 'A los ejercicios';
}
function lessonGo() { if (LB) show('battle'); else openRegion(LI) }

// ---------- batalla ----------
function openRegion(i) {
  st.last = { s: cur.id, i }; save();
  B = { i, ei: 0, mal: new Set(), hp: 3, max: 3, hearts: HEARTS, streak: 0, last: -1, ok: 0, tot: 0, xp0: st.xp };
  show('battle');
  $('rname').innerHTML = `<small>${cur.short}</small>${i + 1} · ${cur.REG[i].n}`;
  B.f = forma(cur); $('wizB').innerHTML = heroe(B.f); $('arena').style.setProperty('--aura', doneCount(cur) / cur.REG.length); setEnemy(); nextQ();
}
// Franja que cruza la batalla en los momentos fuertes. Dura un segundo y no frena nada.
let corteT = 0;
function corte(txt, quien, img) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = $('cut'); clearTimeout(corteT); c.hidden = true; void c.offsetWidth;
  c.className = 'cut ' + quien; c.innerHTML = `<div>${img}<b>${txt}</b></div>`; c.hidden = false; corteT = setTimeout(() => c.hidden = true, 1150);
}
function setEnemy() { const r = cur.REG[B.i], boss = B.ei === 2, en = enemigo(B.i, B.ei); if (boss) $('victV').preload = 'auto'; B.max = boss ? 5 : 3; B.hp = B.max; $('ename').textContent = r.e[B.ei] + ''; $('esvg').innerHTML = spr(en); $('eleft').textContent = `${en.n} · ${boss ? 'jefe' : `enemigo ${B.ei + 1} de 3`}`;
  $('arena').className = 'arena entra' + (boss ? ' jefe' : ''); if (boss) corte('Jefe de la región', 'malo', spr(en)); drawBars() }
function drawBars() { $('hpbar').style.width = (B.hp / B.max * 100) + '%'; $('hearts').textContent = '♥'.repeat(B.hearts) + '♡'.repeat(HEARTS - B.hearts); $('hearts').setAttribute('aria-label', `${B.hearts} de ${HEARTS} vidas`); $('combo').textContent = B.streak >= 2 ? `Racha ×${B.streak}` : '' }
function nextQ() {
  const gs = cur.G[B.i]; let k;
  // los tipos que se fallaron pesan más en el sorteo; nunca dos veces seguidas el mismo
  const m = missOf(cur, B.i), bolsa = gs.flatMap((g, j) => gs.length > 1 && j === B.last ? [] : Array(1 + 2 * (m[j] || 0)).fill(j));
  k = bolsa[Math.floor(Math.random() * bolsa.length)]; $('qtag').hidden = !m[k];
  B.last = k; B.q = gs[k](); B.done = false; B.hint = false;
  $('qcard').innerHTML = B.q.q; $('qcard').classList.remove('anat');
  $('opts').innerHTML = B.q.opts.map((o, j) => `<button class="opt" data-j="${j}"><span class="small">${j + 1}</span><span>${o}</span></button>`).join('');
  $('fb').hidden = true; $('how').hidden = true; $('anat').hidden = true; $('vids').hidden = true; $('ej').hidden = true; $('xp').hidden = true; $('xpBtn').hidden = !FQ.des?.ok(B.q); $('ejBtn').hidden = false; $('vidBtn').hidden = !FQ.vid?.[cur.id]?.[B.i]; $('hintBtn').hidden = !steps(); $('anatBtn').hidden = !B.q.an;
}
// Anatomía del problema (js/materias, 5.º argumento de Q): datos, qué te piden, tipo, trampa y pasos con los números de esta pregunta.
// Antes de responder, la resolución queda plegada: abrirla cuenta como ayuda. Después de responder se muestra entera.
function anatHTML(an, after, ok) {
  const row = (cls, t, body) => `<div class="an-row ${cls}"><b>${t}</b><div>${body}</div></div>`;
  const pasos = FQ.des?.html({ an, ok }) || `<ol>${an.p.map(x => `<li>${x}</li>`).join('')}</ol>`;
  return (an.d.length ? row('an-d', 'Datos', an.d.length > 1 ? `<ul>${an.d.map(x => `<li>${x}</li>`).join('')}</ul>` : an.d[0]) : '')
    + row('an-u', 'Te piden', an.u) + row('an-o', 'Tipo', an.o) + row('an-t', 'Ojo con', an.t)
    + (after ? `<p class="kp">Resolución paso a paso</p>${pasos}`
      : `<details class="steps an-p"><summary>Ver la resolución paso a paso</summary>${pasos}</details><p class="small">Si abrís la resolución, el acierto no cuenta para la racha ni da golpe crítico.</p>`);
}
function anatomy() {
  if (!B || B.done || !B.q.an) return;
  $('anatBtn').hidden = true; $('qcard').classList.add('anat');
  const a = $('anat'); a.innerHTML = `<p class="howt">Anatomía del problema</p>${anatHTML(B.q.an, false, B.q.ok)}`; a.hidden = false;
}
// Explicación fácil del tipo de problema actual (js/metodos): [qué te piden, "Imaginalo así", [pasos]], o null si no hay.
// Video del tipo de ejercicio actual. Mirar un video no cuenta como ayuda: no se pierde la racha.
// Ejemplo del mismo tipo con otros números. No cuenta como ayuda: no corta la racha.
// Resolución desarmada (js/resolucion.js): de cómo empieza a cómo termina, un paso por vez.
// Ver los pasos antes de responder cuenta como ayuda; mirar solo cómo empieza, no.
function desarmar() {
  const el = $('xp'); if (!el.hidden) { el.hidden = true; return }
  const h = FQ.des?.html(B.q); if (!h) return;
  el.innerHTML = (B.done ? '' : '<p class="small d-av">Si ves los pasos antes de responder, el acierto no cuenta para la racha ni da golpe crítico.</p>') + h; el.hidden = false;
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
document.addEventListener('desarmar', e => { if (B && !B.done && e.target.closest('#battle')) B.hint = true });
function showExample() {
  const el = $('ej'); if (!el.hidden) { el.hidden = true; return }
  el.innerHTML = exampleHTML(cur, B.i, B.last, B.q.q); el.hidden = false;
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
// "Ver otro ejemplo", en la lección y en la batalla
document.addEventListener('click', e => {
  const b = e.target.closest('.ejo'); if (!b) return;
  const [i, k] = b.dataset.ej.split(':').map(Number);
  b.closest('.ej').outerHTML = exampleHTML(cur, i, k, B && !$('battle').hidden ? B.q.q : null);
});
function videos() {
  const v = FQ.vid?.[cur.id]?.[B.i]; if (!v) return;
  const el = $('vids'); if (!el.hidden) { el.hidden = true; return }
  const ids = v.g[B.last] || [];
  el.innerHTML = `<p class="howt">${ids.length ? 'Videos de Gerson Profe para este ejercicio' : 'Buscá un video de este tema'}</p>` + vidBlock(v, ids);
  el.hidden = false; el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
FQ.ctx = () => ({ s: cur, i: B && !$('battle').hidden ? B.i : LI, b: B && !$('battle').hidden ? B : null, view: ['lesson', 'battle'].find(v => !$(v).hidden) || '' });
function steps() { return FQ.how[cur.id]?.[B.i]?.[B.last] || null }
function stepsHTML() {
  const s = steps(); if (!s) return '';
  const [que, imag, pasos] = s;
  return `<p class="kq"><b>Qué te piden.</b> ${que}</p><p class="ki"><b>Imaginalo así.</b> ${imag}</p><p class="kp">Cómo se hace</p><ol>${pasos.map(x => `<li>${x}</li>`).join('')}</ol>`;
}
function hint() {
  if (!B || B.done || !steps()) return;
  B.hint = true; $('hintBtn').hidden = true;
  const h = $('how'); h.innerHTML = `<p class="howt">Explicado fácil</p>${stepsHTML()}<p class="small">Con la ayuda el acierto no cuenta para la racha ni da golpe crítico.</p>`; h.hidden = false;
}
function answer(j) {
  if (B.done) return; B.done = true; B.tot++;
  const good = B.q.opts[j] === B.q.ok;
  if (!good) B.mal.add(B.last); if (!good || !B.hint) anotar(cur, B.i, B.last, good);
  [...$('opts').children].forEach((b, x) => { b.disabled = true; if (B.q.opts[x] === B.q.ok) b.classList.add('ok'); else if (x === j) b.classList.add('no') });
  let msg;
  if (good) {
    B.ok++; if (!B.hint) B.streak++; const dmg = !B.hint && B.streak >= 3 ? 2 : 1; B.hp = Math.max(0, B.hp - dmg); st.xp += dmg === 2 ? 15 : 10;
    msg = `<p><b>${dmg === 2 ? '¡Golpe crítico!' : '¡Correcto!'}</b> ${dmg === 2 ? '−2' : '−1'} de vida al enemigo.</p>`;
    const a = $('arena'); a.classList.remove('hit', 'entra', 'dolor'); void a.offsetWidth; a.classList.add('hit'); if (dmg === 2) corte('¡Golpe crítico!', 'bueno', retrato(B.f));
    FQ.golpe?.(B.hp === 0 ? 'ko' : dmg === 2 ? 'critico' : 'golpe'); if (B.hp === 0) a.classList.add('ko'); if (B.hp === 0) msg += `<p><b>Derrotaste a ${cur.REG[B.i].e[B.ei]}.</b></p>`;
  } else { B.streak = 0; B.hearts--; msg = `<p><b>Fallaste.</b> La respuesta era <b>${B.q.ok}</b>. Perdés una vida. Este tipo de ejercicio te va a volver a tocar para que lo practiques.</p>`; const a = $('arena'); a.classList.remove('hit', 'entra', 'dolor'); void a.offsetWidth; a.classList.add('dolor'); FQ.golpe?.('dolor') }
  drawBars(); save();
  const fb = $('fb'); fb.className = 'fb' + (good ? '' : ' bad'); $('hintBtn').hidden = true; $('how').hidden = true; $('anatBtn').hidden = true; $('anat').hidden = true;
  const an = B.q.an; if (an) $('qcard').classList.add('anat');
  const anat = an ? `<details class="steps anat"${good ? '' : ' open'}><summary>Anatomía del problema</summary>${anatHTML(an, true, B.q.ok)}</details>` : '';
  const des = !an && FQ.des?.html(B.q); if (des) { $('xp').hidden = true; $('xpBtn').hidden = true } // queda una sola vez, debajo de la respuesta
  const res = des ? `<details class="steps"${good ? '' : ' open'}><summary>Resolución paso a paso</summary>${des}</details>` : '';
  const how = steps() ? `<details class="steps"${good || an || des ? '' : ' open'}><summary>Explicámelo fácil</summary>${stepsHTML()}</details>` : '';
  fb.innerHTML = `${msg}<p>${B.q.exp}</p>${anat}${res}${how}<div class="fbrow">${FQ.vis?.lista[B.q.vis?.id] ? '<button class="pill" id="evBtn">Ver cómo se resuelve</button>' : ''}<button class="go" id="cont">Seguir</button></div>`; fb.hidden = false; $('cont').focus({ preventScroll: true });
}
function cont() { if (B.hearts <= 0) return result(false); if (B.hp === 0) { B.ei++; if (B.ei > 2) return result(true); setEnemy() } nextQ() }
function result(win) {
  const s = cur, i = B.i, r = s.REG[i]; let h;
  const mal = [...B.mal].map(k => FQ.how[s.id]?.[i]?.[k]?.[0]).filter(Boolean);
  const repaso = mal.length ? `<div class="repaso"><b>Para repasar</b><ul>${mal.slice(0, 4).map(x => `<li>${x}</li>`).join('')}</ul></div>` : '';
  if (win) {
    const before = SUBJ.filter(x => !st.free && unlocked(x)).map(x => x.id), wasDone = complete(s), p = prog(s);
    if (!p.done.includes(i)) { p.done.push(i); avance = { s: s.id, i } }
    p.best[i] = Math.max(p.best[i] || 0, B.hearts); st.xp += 50; save();
    const f = forma(s), sube = f > B.f, sigF = f < 2 ? pideForma(s, f + 1) - doneCount(s) : 0;
    const now = complete(s), news = SUBJ.filter(x => !st.free && unlocked(x) && !before.includes(x.id));
    const n = stars(B.hearts);
    h = `<h2>¡Región superada!</h2>${sube ? `<div class="evo">${SELLO}${heroe(f)}</div><p class="evot">Evolucionaste: <b>${FORMAS[f]}</b></p>` : `<div class="gana">${SELLO}${retrato(f)}</div>`}<p>Venciste a <b>${r.e[2]}</b> con ${B.hearts} vidas: <span class="stars">${starStr(n)}</span></p><p>${B.ok} de ${B.tot} respuestas correctas · +${st.xp - B.xp0} XP (incluye 50 de bonus).</p>` + (sigF ? `<p class="small">${sigF > 1 ? `Te faltan ${sigF} regiones` : 'Te falta 1 región'} para la forma ${FORMAS[f + 1]}.</p>` : '') + repaso
      + (now && !wasDone ? `<p class="unlock"><b>¡Completaste ${s.name}!</b>${news.length ? ` Se desbloquea${news.length > 1 ? 'n' : ''} ${lista(news.map(x => `<b>${x.name}</b>`))}.` : ''} En una materia nueva, tu héroe arranca otra vez desde la forma base.</p>` : '')
      + `<div class="row">${conIsla(s) ? '<button class="go" data-a="map">Avanzar en la isla</button><button class="ghost" data-a="home">Mapa del año</button></div>' : i < s.REG.length - 1 ? '<button class="go" data-a="next">Siguiente región</button>' : '<button class="go" data-a="home">Mapa del año</button>'}${conIsla(s) ? '' : `<button class="ghost" data-a="map">Volver a ${s.short}</button></div>`}`;
  } else h = `<h2>Te quedaste sin vidas</h2><p>${r.e[B.ei]} sigue en pie. Llegaste con ${B.ok} de ${B.tot} correctas. Leé la lección y volvé a intentar.</p>${repaso}<div class="row"><button class="go" data-a="retry">Reintentar</button><button class="ghost" data-a="scroll">Ver la lección</button><button class="ghost" data-a="map">Volver al mapa</button></div>`;
  const de = B.f, a = forma(s);
  if (win) victoria(() => a > de ? FQ.evo.ver({ de, a, son: !!st.son, alSon: v => { st.son = v; save() }, sigue: () => showOv(h) }) : showOv(h)); else showOv(h);
}
// Animación de victoria: el progreso ya está guardado cuando empieza. Si no se puede ver (falla, tarda o el
// sistema pide menos movimiento) se pasa directo al resultado. El último cuadro queda de fondo.
let finVict = null;
function victoria(sigue) {
  const v = $('victV'), el = $('vict');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return sigue();
  let espera;
  finVict = () => { if (!finVict) return; finVict = null; clearTimeout(espera); v.pause(); el.classList.add('fin'); sigue() };
  sonido(!!st.son); v.currentTime = 0; el.classList.remove('fin'); el.hidden = false; $('victOk').focus();
  espera = setTimeout(() => { if (v.currentTime === 0) { el.hidden = true; finVict?.() } }, 4000);
  v.play().catch(() => { if (v.muted) { el.hidden = true; finVict?.() } else { sonido(false); v.play().catch(() => { el.hidden = true; finVict?.() }) } });
}
function sonido(on) { $('victV').muted = !on; $('victSon').textContent = on ? 'Silenciar' : 'Activar sonido'; $('victSon').setAttribute('aria-pressed', on) }
$('victV').addEventListener('ended', () => finVict?.());
$('victV').addEventListener('error', () => { $('vict').hidden = true; finVict?.() });
$('victOk').addEventListener('click', () => finVict?.());
document.addEventListener('click', () => { if (st.son) FQ.evo.prepara() }, true);   // iPhone y Android piden un toque antes de sonar
$('victSon').addEventListener('click', () => { st.son = !st.son; save(); sonido(st.son) });
function showOv(h) { $('box').innerHTML = h; $('ov').hidden = false; const f = $('box').querySelector('button'); if (f) f.focus() }
function toMap() { B = null; verMapa() }
function toHome() { B = null; cur = null; renderHome(); show('home') }

// ---------- eventos ----------
$('terms').addEventListener('click', e => { const w = e.target.closest('.world'); if (w && !w.disabled) openSubject(w.dataset.s) });
$('contBtn').addEventListener('click', e => { const { s, i } = e.currentTarget.dataset; cur = byId[s]; openLesson(+i) });
$('freeBtn').addEventListener('click', () => { st.free = !st.free; save(); renderHome() });
$('toHome').addEventListener('click', toHome);
$('mAtras').addEventListener('click', toHome);
$('mLista').addEventListener('click', () => { st.lista = true; save(); verMapa() });
$('verIsla').addEventListener('click', () => { st.lista = false; save(); verMapa() });
$('road').addEventListener('click', e => { const n = e.target.closest('.node'); if (n && !n.disabled) openLesson(+n.dataset.i) });
$('opts').addEventListener('click', e => { const b = e.target.closest('.opt'); if (b) answer(+b.dataset.j) });
$('fb').addEventListener('click', e => { if (e.target.id === 'cont') cont(); else if (e.target.id === 'evBtn') FQ.vis.abrir(B.q.vis) });
$('back').addEventListener('click', toMap);
$('scrollBtn').addEventListener('click', () => openLesson(B.i, true));
$('lback').addEventListener('click', () => LB ? show('battle') : toMap());
$('lgo').addEventListener('click', lessonGo);
$('lgo1').addEventListener('click', lessonGo);
$('hintBtn').addEventListener('click', hint);
$('anatBtn').addEventListener('click', anatomy);
$('vidBtn').addEventListener('click', videos);
$('ejBtn').addEventListener('click', showExample);
$('xpBtn').addEventListener('click', desarmar);
// "toggle" no burbujea: se escucha en captura. Abrir la resolución antes de responder cuenta como ayuda.
$('anat').addEventListener('toggle', e => { if (e.target.open && B && !B.done) B.hint = true }, true);
$('reset').addEventListener('click', () => showOv('<h2>¿Borrar progreso?</h2><p>Se pierden tu XP y las regiones superadas de todas las materias.</p><div class="row"><button class="go" data-a="reset-yes">Sí, borrar</button><button class="ghost" data-a="cancel">Cancelar</button></div>'));
$('box').addEventListener('click', e => {
  const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
  if (a === 'map') toMap();
  else if (a === 'home') toHome();
  else if (a === 'next') openLesson(B.i + 1);
  else if (a === 'retry') openRegion(B.i);
  else if (a === 'scroll') openLesson(B.i);
  else if (a === 'close') { $('ov').hidden = true; if (B && B.hearts <= 0) result(false) }
  else if (a === 'cancel') $('ov').hidden = true;
  else if (a === 'reset-yes') { const imp = st.imp; st = fresh(); st.imp = imp; save(); toHome() }
});
document.addEventListener('keydown', e => {
  if (finVict) { if (e.key === 'Escape') finVict(); return }
  if (FQ.evo.abierta()) { if (e.key === 'Escape') FQ.evo.cerrar(); return }
  if (!$('ov').hidden) { if (e.key === 'Escape') $('box').querySelector('[data-a=close],[data-a=cancel]')?.click(); return }
  if (!B || $('battle').hidden) return;
  if (e.target.closest?.('input, textarea, [contenteditable]')) return; // escribiendo en el borrador
  if (!B.done && e.key >= '1' && e.key <= '4') answer(+e.key - 1);
  else if (B.done && e.key === 'Enter' && !document.activeElement.closest('button, summary')) cont();
  else if (!B.done && (e.key === 'p' || e.key === 'P')) hint();
  else if (!B.done && (e.key === 'a' || e.key === 'A')) anatomy();
  else if (!B.done && (e.key === 'e' || e.key === 'E')) showExample();
  else if (!B.done && (e.key === 'd' || e.key === 'D')) desarmar();
});

// Solo para pruebas automáticas en el navegador: la respuesta correcta de la pregunta actual.
FQ._peek = () => B && B.q ? B.q.ok : null;

// ---------- arranque ----------
$('selloHome').innerHTML = $('selloArena').innerHTML = SELLO;
const start = d => {
  if (d && typeof d.xp === 'number' && d.subj) st = d;
  else { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && typeof s.xp === 'number' && s.subj) st = Object.assign(fresh(), s) } catch (e) {} }
  migrate(); save(); renderHome();
};
window.claude?.hot?.snapshot?.(() => st);
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
})();
