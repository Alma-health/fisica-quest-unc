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
const TITLES = ['Aprendiz', 'Iniciado', 'Calculista', 'Hechicero', 'Mago', 'Gran Mago', 'Archimago'];
const XPL = 120, HEARTS = 5;

// ---------- sprites ----------
let uid = 0;
const SH = { blob: 'M20 92 C14 60 30 22 60 22 C90 22 106 60 100 92 Z', block: 'M26 92 L26 40 Q26 28 38 28 L82 28 Q94 28 94 40 L94 92 Z', ghost: 'M24 96 L24 54 C24 30 40 18 60 18 C80 18 96 30 96 54 L96 96 L86 88 L76 96 L66 88 L56 96 L46 88 L36 96 Z' };
function spr(r, boss) { const id = 'cl' + (++uid), body = SH[r.s]; return `<svg viewBox="0 0 120 120" aria-hidden="true"><defs><clipPath id="${id}"><path d="${body}"/></clipPath></defs><ellipse cx="60" cy="101" rx="42" ry="7" fill="#000" opacity=".3"/>${boss ? '<path d="M36 36 L26 6 L50 26 Z M84 36 L94 6 L70 26 Z" fill="#ffe14d"/>' : ''}<path d="${body}" fill="${r.c}"/><g clip-path="url(#${id})"><ellipse cx="92" cy="76" rx="42" ry="48" fill="#000" opacity=".2"/><ellipse cx="42" cy="32" rx="22" ry="11" fill="#fff" opacity=".28"/></g><circle cx="47" cy="54" r="8.5" fill="#fff"/><circle cx="73" cy="54" r="8.5" fill="#fff"/><circle cx="49" cy="56" r="3.8" fill="#14201f"/><circle cx="75" cy="56" r="3.8" fill="#14201f"/>${boss ? '<path d="M38 42 L54 47 M82 42 L66 47" stroke="#14201f" stroke-width="3.5" stroke-linecap="round"/>' : ''}<text x="60" y="86" text-anchor="middle" font-size="22" font-weight="800" fill="#14201f" opacity=".75" font-family="Nunito,sans-serif">${r.g}</text></svg>` }
const WIZ = '<svg viewBox="0 0 80 100" aria-hidden="true"><ellipse cx="40" cy="95" rx="24" ry="5" fill="#000" opacity=".3"/><path d="M18 92 L28 50 L52 50 L62 92 Z" fill="#ff7a59"/><path d="M40 50 L52 50 L62 92 L44 92 Z" fill="#000" opacity=".18"/><circle cx="40" cy="42" r="11" fill="#f2c9a0"/><path d="M33 49 Q40 62 47 49 Z" fill="#eee"/><path d="M21 36 L59 36 L44 3 Z" fill="#2f6fe0"/><path d="M44 3 L59 36 L47 36 Z" fill="#000" opacity=".2"/><circle cx="36" cy="43" r="1.8" fill="#14201f"/><circle cx="44" cy="43" r="1.8" fill="#14201f"/><path d="M64 30 L67 92" stroke="#8a5a2b" stroke-width="3.5" stroke-linecap="round"/><circle cx="64" cy="27" r="5.5" fill="#ffe14d"/></svg>';

// ---------- estado ----------
// st = { v, xp (global), free (modo libre), subj: {id: {done:[], best:{}}}, imp: [claves viejas ya importadas] }
const fresh = () => ({ v: 1, xp: 0, free: false, subj: {}, imp: [] });
let st = fresh();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch (e) {} };
const prog = s => st.subj[s.id] || (st.subj[s.id] = { done: [], best: {} });
const stars = h => h >= 5 ? 3 : h >= 3 ? 2 : 1;
const starStr = n => '★'.repeat(n) + '☆'.repeat(3 - n);
const doneCount = s => prog(s).done.filter(i => i < s.REG.length).length;
const complete = s => doneCount(s) === s.REG.length;
const starsOf = s => prog(s).done.filter(i => i < s.REG.length).reduce((a, i) => a + stars(prog(s).best[i] || 1), 0);
const unlocked = s => st.free || s.req.every(id => complete(byId[id]));
const regionOpen = (s, i) => st.free || i === 0 || prog(s).done.includes(i - 1);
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

// ---------- vistas ----------
const $ = id => document.getElementById(id);
let cur = null, B = null;

function show(view) { for (const v of ['home', 'map', 'battle']) $(v).hidden = v !== view; $('ov').hidden = true; window.scrollTo(0, 0) }

function heroHTML(extra) {
  const lv = Math.floor(st.xp / XPL) + 1, ttl = TITLES[Math.min(lv - 1, TITLES.length - 1)];
  return `${WIZ}<div><b>${ttl} · nivel ${lv}</b><div class="small">${st.xp} XP · ${extra}</div><div class="xp"><i style="width:${(st.xp % XPL) / XPL * 100}%"></i></div></div>`;
}

function renderHome() {
  const tot = SUBJ.reduce((a, s) => a + s.REG.length, 0), dn = SUBJ.reduce((a, s) => a + doneCount(s), 0);
  $('heroHome').innerHTML = heroHTML(`${dn} de ${tot} regiones`);
  $('freeBtn').setAttribute('aria-pressed', st.free);
  $('freeTxt').textContent = st.free ? 'Todas las materias y regiones abiertas para practicar. El progreso se guarda igual.' : 'Activalo para practicar cualquier materia sin correlativas.';
  $('terms').innerHTML = TERMS.map(t => `<section class="term"><h2>${t.name}</h2>${t.note ? `<p class="small">${t.note}</p>` : ''}<div class="worlds">${SUBJ.filter(s => s.cuat === t.cuat).map(worldHTML).join('')}</div></section>`).join('');
}

function worldHTML(s) {
  const open = unlocked(s), n = doneCount(s), T = s.REG.length, done = n === T;
  const status = done ? '<span class="tag ok">Completa</span>' : open ? `<span class="tag">${n ? 'En curso' : 'Jugar'}</span>` : `<span class="tag lock">🔒 Necesita ${names(s.req)}</span>`;
  return `<button class="world" data-s="${s.id}" style="--c:${s.color}" ${open ? '' : 'disabled'} aria-label="${s.name}: ${n} de ${T} regiones${open ? '' : ', bloqueada'}">
    <span class="wbadge">${s.glyph}</span><h3>${s.name}</h3><span class="small wsub">${T} regiones</span>
    <span class="wfoot"><span class="meter"><i style="width:${n / T * 100}%"></i></span>
    <span class="wstat"><span>${n}/${T} · <span class="stars">★</span> ${starsOf(s)}/${3 * T}</span>${status}</span></span></button>`;
}

function openSubject(id) { cur = byId[id]; renderMap(); show('map') }

function renderMap() {
  const s = cur, p = prog(s);
  $('mapTitle').textContent = s.name;
  $('mapDesc').textContent = s.desc;
  $('heroMap').innerHTML = heroHTML(`${doneCount(s)} de ${s.REG.length} regiones`);
  $('road').innerHTML = s.REG.map((r, i) => {
    const open = regionOpen(s, i), done = p.done.includes(i);
    return `<button class="node" data-i="${i}" ${open ? '' : 'disabled'}><span class="badge" style="--c:${r.c}">${r.g}</span><span><h3>${i + 1} · ${r.n}</h3><div class="t">${r.t}</div></span><span class="st">${open ? spr(r, true) : ''}${done ? `<span class="stars">${starStr(stars(p.best[i] || 1))}</span>` : open ? 'Jugar' : 'Bloqueada'}</span></button>`;
  }).join('');
}

// ---------- batalla ----------
function openRegion(i) {
  B = { i, ei: 0, hp: 3, max: 3, hearts: HEARTS, streak: 0, last: -1, ok: 0, tot: 0, xp0: st.xp };
  show('battle');
  $('rname').innerHTML = `<small>${cur.short}</small>${i + 1} · ${cur.REG[i].n}`;
  $('wizB').innerHTML = WIZ; setEnemy(); nextQ();
}
function setEnemy() { const r = cur.REG[B.i], boss = B.ei === 2; B.max = boss ? 5 : 3; B.hp = B.max; $('ename').textContent = r.e[B.ei] + (boss ? ' (jefe)' : ''); $('esvg').innerHTML = spr(r, boss); $('eleft').textContent = `Enemigo ${B.ei + 1} de 3`; drawBars() }
function drawBars() { $('hpbar').style.width = (B.hp / B.max * 100) + '%'; $('hearts').textContent = '♥'.repeat(B.hearts) + '♡'.repeat(HEARTS - B.hearts); $('hearts').setAttribute('aria-label', `${B.hearts} de ${HEARTS} vidas`); $('combo').textContent = B.streak >= 2 ? `Racha de ${B.streak}${B.streak >= 3 ? ' · golpe crítico' : ''}` : '' }
function nextQ() {
  const gs = cur.G[B.i]; let k;
  do { k = Math.floor(Math.random() * gs.length) } while (gs.length > 1 && k === B.last);
  B.last = k; B.q = gs[k](); B.done = false; B.hint = false;
  $('qcard').innerHTML = B.q.q;
  $('opts').innerHTML = B.q.opts.map((o, j) => `<button class="opt" data-j="${j}"><span class="small">${j + 1}</span> ${o}</button>`).join('');
  $('fb').hidden = true; $('how').hidden = true; $('hintBtn').hidden = !steps();
}
// Explicación fácil del tipo de problema actual (js/metodos): [qué te piden, "Imaginalo así", [pasos]], o null si no hay.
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
  [...$('opts').children].forEach((b, x) => { b.disabled = true; if (B.q.opts[x] === B.q.ok) b.classList.add('ok'); else if (x === j) b.classList.add('no') });
  let msg;
  if (good) {
    B.ok++; if (!B.hint) B.streak++; const dmg = !B.hint && B.streak >= 3 ? 2 : 1; B.hp = Math.max(0, B.hp - dmg); st.xp += dmg === 2 ? 15 : 10;
    msg = `<p><b>${dmg === 2 ? '¡Golpe crítico!' : '¡Correcto!'}</b> ${dmg === 2 ? '−2' : '−1'} de vida al enemigo.</p>`;
    const a = $('arena'); a.classList.remove('hit'); void a.offsetWidth; a.classList.add('hit');
    if (B.hp === 0) msg += `<p><b>Derrotaste a ${cur.REG[B.i].e[B.ei]}.</b></p>`;
  } else { B.streak = 0; B.hearts--; msg = `<p><b>Fallaste.</b> La respuesta era <b>${B.q.ok}</b>. Perdés una vida.</p>` }
  drawBars(); save();
  const fb = $('fb'); fb.className = 'fb' + (good ? '' : ' bad'); $('hintBtn').hidden = true; $('how').hidden = true;
  const how = steps() ? `<details class="steps"${good ? '' : ' open'}><summary>Explicámelo fácil</summary>${stepsHTML()}</details>` : '';
  fb.innerHTML = `${msg}<p>${B.q.exp}</p>${how}<button class="go" id="cont">Seguir</button>`; fb.hidden = false; $('cont').focus({ preventScroll: true });
}
function cont() { if (B.hearts <= 0) return result(false); if (B.hp === 0) { B.ei++; if (B.ei > 2) return result(true); setEnemy() } nextQ() }
function result(win) {
  const s = cur, i = B.i, r = s.REG[i]; let h;
  if (win) {
    const before = SUBJ.filter(x => !st.free && unlocked(x)).map(x => x.id), wasDone = complete(s), p = prog(s);
    if (!p.done.includes(i)) p.done.push(i);
    p.best[i] = Math.max(p.best[i] || 0, B.hearts); st.xp += 50; save();
    const now = complete(s), news = SUBJ.filter(x => !st.free && unlocked(x) && !before.includes(x.id));
    const n = stars(B.hearts);
    h = `<h2>¡Región superada!</h2><div class="esvg" style="margin:0 auto">${spr(r, true)}</div><p>Venciste a <b>${r.e[2]}</b> con ${B.hearts} vidas: <span class="stars">${starStr(n)}</span></p><p>${B.ok} de ${B.tot} respuestas correctas · +${st.xp - B.xp0} XP (incluye 50 de bonus).</p>`
      + (now && !wasDone ? `<p class="unlock"><b>¡Completaste ${s.name}!</b>${news.length ? ` Se desbloquea${news.length > 1 ? 'n' : ''} ${news.map(x => `<b>${x.name}</b>`).join(' y ')}.` : ''}</p>` : '')
      + `<div class="row">${i < s.REG.length - 1 ? '<button class="go" data-a="next">Siguiente región</button>' : '<button class="go" data-a="home">Mapa del año</button>'}<button class="ghost" data-a="map">Volver a ${s.short}</button></div>`;
  } else h = `<h2>Te quedaste sin vidas</h2><p>${r.e[B.ei]} sigue en pie. Llegaste con ${B.ok} de ${B.tot} correctas. Leé el pergamino y volvé a intentar.</p><div class="row"><button class="go" data-a="retry">Reintentar</button><button class="ghost" data-a="scroll">Pergamino</button><button class="ghost" data-a="map">Volver al mapa</button></div>`;
  showOv(h);
}
function showOv(h) { $('box').innerHTML = h; $('ov').hidden = false; const f = $('box').querySelector('button'); if (f) f.focus() }
function scroll() { const r = cur.REG[B ? B.i : 0]; showOv(`<h2>Pergamino</h2><h3 style="font-size:20px;margin-bottom:10px">${r.n}</h3><p>${r.th}</p><div class="row"><button class="go" data-a="close">Volver a la batalla</button></div>`) }
function toMap() { B = null; renderMap(); show('map') }
function toHome() { B = null; cur = null; renderHome(); show('home') }

// ---------- eventos ----------
$('terms').addEventListener('click', e => { const w = e.target.closest('.world'); if (w && !w.disabled) openSubject(w.dataset.s) });
$('freeBtn').addEventListener('click', () => { st.free = !st.free; save(); renderHome() });
$('toHome').addEventListener('click', toHome);
$('road').addEventListener('click', e => { const n = e.target.closest('.node'); if (n && !n.disabled) openRegion(+n.dataset.i) });
$('opts').addEventListener('click', e => { const b = e.target.closest('.opt'); if (b) answer(+b.dataset.j) });
$('fb').addEventListener('click', e => { if (e.target.id === 'cont') cont() });
$('back').addEventListener('click', toMap);
$('scrollBtn').addEventListener('click', scroll);
$('hintBtn').addEventListener('click', hint);
$('reset').addEventListener('click', () => showOv('<h2>¿Borrar progreso?</h2><p>Se pierden tu XP y las regiones superadas de todas las materias.</p><div class="row"><button class="go" data-a="reset-yes">Sí, borrar</button><button class="ghost" data-a="cancel">Cancelar</button></div>'));
$('box').addEventListener('click', e => {
  const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
  if (a === 'map') toMap();
  else if (a === 'home') toHome();
  else if (a === 'next') openRegion(B.i + 1);
  else if (a === 'retry') openRegion(B.i);
  else if (a === 'scroll') scroll();
  else if (a === 'close') { $('ov').hidden = true; if (B && B.hearts <= 0) result(false) }
  else if (a === 'cancel') $('ov').hidden = true;
  else if (a === 'reset-yes') { const imp = st.imp; st = fresh(); st.imp = imp; save(); toHome() }
});
document.addEventListener('keydown', e => {
  if (!$('ov').hidden) { if (e.key === 'Escape') $('box').querySelector('[data-a=close],[data-a=cancel]')?.click(); return }
  if (!B || $('battle').hidden) return;
  if (!B.done && e.key >= '1' && e.key <= '4') answer(+e.key - 1);
  else if (B.done && e.key === 'Enter' && document.activeElement.id !== 'cont') cont();
  else if (!B.done && (e.key === 'p' || e.key === 'P')) hint();
});

// Solo para pruebas automáticas en el navegador: la respuesta correcta de la pregunta actual.
FQ._peek = () => B && B.q ? B.q.ok : null;

// ---------- arranque ----------
const start = d => {
  if (d && typeof d.xp === 'number' && d.subj) st = d;
  else { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && typeof s.xp === 'number' && s.subj) st = Object.assign(fresh(), s) } catch (e) {} }
  migrate(); save(); renderHome();
};
window.claude?.hot?.snapshot?.(() => st);
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
})();
