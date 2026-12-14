// Física Quest UNC · Borrador: una hoja para hacer cuentas (una por región, se guarda sola),
// teclas con símbolos que el celular no tiene a mano y una calculadora que acepta x para probar valores.
// Se muestra en la lección y en la batalla. Usa FQ.ctx() del motor para saber la materia y la región.
(function () {
'use strict';
const $ = id => document.getElementById(id);
const pad = $('pad'), btn = $('padBtn'), txt = $('padText');
const KEY = 'fq-borrador';
let notes = {}; try { notes = JSON.parse(localStorage.getItem(KEY)) || {} } catch (e) {}
for (const k of Object.keys(notes)) if (!/^[ql]:/.test(k)) delete notes[k]; // hojas de la versión anterior
let where = '';

// ---------- calculadora ----------
// Acepta + − · × * / ÷ ^ ² ³ √ ( ) π e, coma o punto decimal, multiplicación implícita (2x, 3(x+1), 2√5)
// y funciones sen/sin, cos, tg/tan, ln, log, raiz/sqrt, abs. Los ángulos de sen, cos y tg van en grados.
function calc(src, xv) {
  const s = src.replace(/−|–/g, '-').replace(/[·×*]/g, '*').replace(/÷/g, '/').replace(/,/g, '.').replace(/\s+/g, '');
  let i = 0;
  const peek = () => s[i], eat = c => s[i] === c && (i++, true);
  const err = m => { throw new Error(m) };
  const FN = { sen: d => Math.sin(d * Math.PI / 180), sin: d => Math.sin(d * Math.PI / 180), cos: d => Math.cos(d * Math.PI / 180),
    tg: d => Math.tan(d * Math.PI / 180), tan: d => Math.tan(d * Math.PI / 180), ln: Math.log, log: Math.log10, raiz: Math.sqrt, sqrt: Math.sqrt, abs: Math.abs };
  function expr() { let v = term(); for (;;) { if (eat('+')) v += term(); else if (eat('-')) v -= term(); else return v } }
  function term() {
    let v = unary();
    for (;;) {
      if (eat('*')) v *= unary(); else if (eat('/')) { const d = unary(); if (d === 0) err('No se puede dividir por 0'); v /= d }
      else if (i < s.length && /[0-9.(a-zπ√]/i.test(peek())) v *= unary(); // multiplicación implícita
      else return v;
    }
  }
  function unary() { if (eat('-')) return -unary(); if (eat('+')) return unary(); return power() }
  function power() {
    let b = atom();
    for (;;) {
      if (eat('²')) b = b ** 2; else if (eat('³')) b = b ** 3;
      else if (eat('^')) { const e = unary(); b = b ** e } else return b;
    }
  }
  function atom() {
    const c = peek();
    if (c === undefined) err('Falta algo al final');
    if (eat('(')) { const v = expr(); if (!eat(')')) err('Falta cerrar un paréntesis'); return v }
    if (eat('√')) return Math.sqrt(power());
    if (eat('π')) return Math.PI;
    if (/[0-9.]/.test(c)) { const m = s.slice(i).match(/^\d*\.?\d+(e[+-]?\d+)?|^\d+\.?/); i += m[0].length; return parseFloat(m[0]) }
    const w = s.slice(i).match(/^[a-zá]+/i);
    if (w) {
      const name = w[0].toLowerCase().replace('á', 'a');
      const f = Object.keys(FN).sort((a, b) => b.length - a.length).find(k => name.startsWith(k));
      if (f) { i += f.length; return FN[f](power()) }
      if (name[0] === 'x') { i++; if (xv === null) err('Usás x: poné un valor en "Probar con x ="'); return xv }
      if (name[0] === 'e') { i++; return Math.E }
      if (name.startsWith('pi')) { i += 2; return Math.PI }
      err(`No conozco "${w[0]}"`);
    }
    err(`No entiendo "${c}"`);
  }
  if (!s) err('Escribí una cuenta');
  const v = expr();
  if (i < s.length) err(s[i] === ')' ? 'Sobra un paréntesis' : `No entiendo "${s[i]}"`);
  if (!isFinite(v)) err('El resultado no es un número (¿raíz de un negativo?)');
  return v;
}
FQ.calc = calc;
const fmt = v => { const r = Math.round(v * 1e9) / 1e9; let t = String(r).replace('.', ','); if (r < 0) t = '−' + t.slice(1); return t };

function run() {
  const e = $('padExpr').value.trim(), xs = $('padX').value.trim().replace(',', '.').replace('−', '-');
  const xv = xs === '' ? null : Number(xs);
  const out = document.createElement('button'); out.className = 'padline';
  try {
    if (xs !== '' && !isFinite(xv)) throw new Error('El valor de x no es un número');
    const v = calc(e, xv), withX = /x/i.test(e.replace(/max|exp/gi, ''));
    out.textContent = `${e}${withX ? `  (con x = ${fmt(xv)})` : ''}  =  ${fmt(v)}`;
    out.dataset.v = out.textContent;
  } catch (err) { out.textContent = `${e || '…'} → ${err.message}`; out.classList.add('bad') }
  $('padRes').prepend(out);
  while ($('padRes').children.length > 12) $('padRes').lastChild.remove();
}

// ---------- hoja ----------
// ---------- teclado del borrador ----------
// Teclado propio con números, x, y y símbolos: los campos usan inputmode="none", así el celular no abre
// el teclado de letras. El botón ABC lo abre cuando querés escribir palabras; 123 vuelve a este teclado.
function store() { notes[where] = txt.value; if (!txt.value) delete notes[where]; try { localStorage.setItem(KEY, JSON.stringify(notes)) } catch (e) {} }
const FIELDS = [txt, $('padExpr'), $('padX')];
let field = txt; // último campo donde estabas escribiendo
function insert(t) {
  const el = field, a = el.selectionStart ?? el.value.length, b = el.selectionEnd ?? a;
  el.value = el.value.slice(0, a) + t + el.value.slice(b);
  el.selectionStart = el.selectionEnd = a + t.length; el.focus();
  if (el === txt) store();
}
function backspace() {
  const el = field; let a = el.selectionStart ?? el.value.length; const b = el.selectionEnd ?? a;
  if (a === b) { if (!a) return; a-- }
  el.value = el.value.slice(0, a) + el.value.slice(b);
  el.selectionStart = el.selectionEnd = a; el.focus();
  if (el === txt) store();
}
function abc(on) {
  pad.classList.toggle('abc', on);
  for (const f of FIELDS) f.inputMode = on ? (f === $('padX') ? 'decimal' : 'text') : 'none';
  const el = field; el.blur(); el.focus(); // el celular muestra u oculta su teclado al volver a enfocar
  $('padKeys').querySelector('[data-a=abc]').textContent = on ? '123' : 'ABC';
}
const ROWS = [
  ['a:abc:ABC', 'x', 'y', '²', '³', '√', 'a:del:⌫'],
  ['7', '8', '9', '(', ')', '^', '÷'],
  ['4', '5', '6', '·', '−', '+', '≤'],
  ['1', '2', '3', '=', 'π', '±', '≥'],
  ['0', ',', 'a:sp:espacio:3', 'a:nl:↵ Enter:2'],
];
$('padKeys').innerHTML = ROWS.map((r, i) => `<div class="krow k${i}">${r.map(k => {
  if (!k.startsWith('a:')) return `<button type="button" data-k="${k}"${/\d/.test(k) ? ' class="num"' : ''}>${k}</button>`;
  const [, act, label, span] = k.split(':');
  return `<button type="button" data-a="${act}" class="kact"${span ? ` style="grid-column:span ${span}"` : ''}>${label}</button>`;
}).join('')}</div>`).join('');
// pointerdown + preventDefault: el foco se queda en el campo donde estabas escribiendo
$('padKeys').addEventListener('pointerdown', e => { if (e.target.closest('button')) e.preventDefault() });
$('padKeys').addEventListener('mousedown', e => { if (e.target.closest('button')) e.preventDefault() });
$('padKeys').addEventListener('click', e => {
  const bt = e.target.closest('button'); if (!bt) return;
  if (bt.dataset.k) return insert(bt.dataset.k);
  ({ del: backspace, sp: () => insert(' '), nl: () => field === txt ? insert('\n') : run(), abc: () => abc(!pad.classList.contains('abc')) })[bt.dataset.a]();
});
for (const f of FIELDS) { f.inputMode = 'none'; f.addEventListener('focus', () => { field = f }) }
txt.addEventListener('input', store);
$('padEq').addEventListener('click', run);
$('padExpr').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); run() } });
$('padX').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); run() } });
$('padRes').addEventListener('click', e => { const l = e.target.closest('.padline'); if (l?.dataset.v) { txt.value += (txt.value && !txt.value.endsWith('\n') ? '\n' : '') + l.dataset.v + '\n'; store() } });
$('padClear').addEventListener('click', () => { if (!txt.value || confirm('¿Borrar todo lo que escribiste en esta hoja?')) { txt.value = ''; store() } });

// ---------- qué hoja va ----------
// En la batalla, una hoja por ejercicio: cuando aparece una pregunta nueva, la hoja empieza vacía.
// Solo se guarda la del ejercicio actual (si cerrás y volvés al mismo ejercicio, sigue ahí).
// En la lección, una hoja por región.
const hash = t => { let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36) };
function keyOf(c) { return c.b ? 'q:' + hash(c.b.q.q) : 'l:' + c.s.id + ':' + c.i }
function sync() {
  const c = FQ.ctx?.(); if (!c?.s) return;
  const k = keyOf(c);
  if (k !== where) {
    if (k.startsWith('q:')) for (const o of Object.keys(notes)) if (o.startsWith('q:') && o !== k) delete notes[o];
    where = k; txt.value = notes[k] || ''; $('padRes').innerHTML = ''; store();
  }
  $('padWhere').textContent = c.b ? 'Ejercicio actual' : `Lección · ${c.i + 1}. ${c.s.REG[c.i].n}`;
  // El enunciado queda arriba de la hoja (en el celular la pregunta de atrás queda tapada).
  const q = $('padQ');
  if (c.b) {
    q.innerHTML = `<div class="padqt">${c.b.q.q}</div>` + (c.b.done ? '<p class="small">Ya respondiste. Cerrá el borrador para ver la corrección.</p>'
      : `<div class="padopts">${c.b.q.opts.map((o, j) => `<button type="button" data-j="${j}">${o}</button>`).join('')}</div><p class="small padhint2">Tocá una opción para responder.</p>`);
    q.hidden = false;
  } else q.hidden = true;
}
$('padQ').addEventListener('click', e => {
  const b = e.target.closest('[data-j]'); if (!b) return;
  open(false); document.querySelector(`#opts .opt[data-j="${b.dataset.j}"]`)?.click();
});

// ---------- abrir y cerrar ----------
const small = () => matchMedia('(max-width: 900px)').matches;
function open(on) {
  pad.hidden = !on; btn.setAttribute('aria-expanded', on); document.body.classList.toggle('padon', on);
  if (on) { sync(); fit(); field = txt; txt.focus({ preventScroll: true }) } // con inputmode none no se abre el teclado de letras
  else if (pad.classList.contains('abc')) abc(false);
}
// Con el teclado del celular abierto, la hoja se achica al espacio visible en vez de quedar tapada.
const vv = window.visualViewport;
function fit() {
  if (pad.hidden || !vv || !small()) { pad.style.height = ''; pad.style.top = ''; return }
  pad.style.height = vv.height + 'px'; pad.style.top = vv.offsetTop + 'px';
}
vv?.addEventListener('resize', fit); vv?.addEventListener('scroll', fit);
// Mientras escribís, se esconden la calculadora y el pie para que la hoja tenga más lugar.
pad.addEventListener('focusin', e => pad.classList.toggle('typing', e.target === txt));
pad.addEventListener('focusout', () => setTimeout(() => { if (document.activeElement !== txt) pad.classList.remove('typing') }, 50));

btn.addEventListener('click', () => open(pad.hidden));
$('padClose').addEventListener('click', () => open(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pad.hidden && $('ov').hidden) open(false) });

// El botón aparece solo en la lección y en la batalla. Si cambia la pregunta con el borrador abierto, cambia la hoja.
function onView() {
  const c = FQ.ctx?.(), show = !!c?.view;
  btn.hidden = !show; if (!show) open(false); else if (!pad.hidden) sync();
}
const mo = new MutationObserver(onView);
for (const id of ['lesson', 'battle', 'home', 'map']) mo.observe($(id), { attributes: true, attributeFilter: ['hidden'] });
new MutationObserver(() => { if (!pad.hidden) sync() }).observe($('qcard'), { childList: true });
onView();
})();
