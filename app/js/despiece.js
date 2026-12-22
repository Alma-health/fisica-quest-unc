// Física Quest UNC · Despiece (vista explotada) de las ecuaciones del Curso de Nivelación.
// Toma la expresión de la pregunta (lo que está en negrita) y la separa en capas, como un plano de piezas:
//   1 · todo junto  →  2 · sus dos lados  →  3 · sus términos  →  4 · las piezas de cada término.
// Cada pieza lleva un cartel que dice qué es. Con el botón o la barra se desarma y se vuelve a armar.
// Si la pregunta no tiene una expresión que se pueda leer (lógica, conjuntos, problemas con palabras), no se muestra.
(function () {
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
  const VARS = 'xyzkt';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const mm = s => String(s).replace(/-/g, '−');
  const supH = e => `<sup>${mm(e)}</sup>`;

  // ---------- de HTML a texto ----------
  function plain(h) {
    return h.replace(/<sup>(.*?)<\/sup>/g, (m, x) => '^' + x.replace(/<[^>]+>/g, '') + ' ')
      .replace(/<br\s*\/?>/g, ' ').replace(/<\/?[a-z][^>]*>/gi, '')
      .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
  }
  // las expresiones candidatas: lo que está en <b>; si no hay, lo marcado como dato
  function candidates(qh) {
    const pick = re => [...qh.matchAll(re)].map(m => plain(m[1])).filter(Boolean);
    let c = pick(/<b>([\s\S]*?)<\/b>/g);
    if (!c.length) c = pick(/<span class="ad">([\s\S]*?)<\/span>/g);
    return c;
  }

  // ---------- fichas (tokens) ----------
  function lex(s) {
    const T = []; let i = 0;
    while (i < s.length) {
      const c = s[i], rest = s.slice(i); let m;
      if (/\s/.test(c)) { i++; continue }
      if ((m = /^\d+(?:,\d+)?/.exec(rest))) { T.push({ t: 'n', v: m[0] }); i += m[0].length; continue }
      if ((m = /^(sen|cos|tg)(?![a-zñ])/.exec(rest))) { T.push({ t: 'f', v: m[1] }); i += m[1].length; continue }
      if (/[a-zA-Z]/.test(c)) {
        const nx = s[i + 1] || '';
        if (/[a-zA-Z]/.test(nx) && !(VARS.includes(c) && VARS.includes(nx))) return null; // es una palabra, no una cuenta
        if (!VARS.includes(c) && !(/[A-Zfgh]/.test(c) && /^\s*\(/.test(s.slice(i + 1)))) return null; // A, B, m: conjuntos o unidades
        T.push({ t: 'v', v: c }); i++; continue;
      }
      if (c in SUP) { let e = ''; while (s[i] in SUP) e += SUP[s[i++]]; T.push({ t: 'e', v: e }); continue }
      if (c === '^') { m = /^\^\s*([−-]?\d+)/.exec(rest); if (!m) return null; T.push({ t: 'e', v: m[1].replace('−', '-') }); i += m[0].length; continue }
      if (c === '+' || c === '-' || c === '−') { T.push({ t: 'o', v: c === '+' ? '+' : '−' }); i++; continue }
      if (c === '·' || c === '*' || c === '×') { T.push({ t: 'o', v: '·' }); i++; continue }
      if (c === '/') { T.push({ t: 'o', v: '/' }); i++; continue }
      if ('=≤≥<>≠'.includes(c)) { T.push({ t: 'r', v: c }); i++; continue }
      if (c === '(' || c === ')') { T.push({ t: c }); i++; continue }
      if (c === '√') { T.push({ t: 'sq' }); i++; continue }
      if (c === 'π') { T.push({ t: 'n', v: 'π' }); i++; continue }
      if (c === '°') { T.push({ t: 'deg' }); i++; continue }
      return null;
    }
    return T;
  }

  // ---------- árbol: paréntesis, raíces, funciones, exponentes ----------
  function tree(T) {
    let p = 0;
    function seq(close) {
      const out = [];
      while (p < T.length) {
        const k = T[p];
        if (k.t === ')') { if (!close) throw 0; p++; return out }
        p++;
        if (k.t === '(') { out.push({ t: 'g', c: seq(true) }); continue }
        if (k.t === 'e') { const last = out[out.length - 1]; if (!last || last.t === 'o' || last.t === 'r') throw 0; last.e = k.v; continue }
        if (k.t === 'deg') { const last = out[out.length - 1]; if (!last) throw 0; last.deg = true; continue }
        out.push(k);
      }
      if (close) throw 0;
      return out;
    }
    let items; try { items = seq(false) } catch (e) { return null }
    // f(…), P(x), sen(…) y √… se juntan con lo que tienen adelante
    const fold = a => {
      const o = [];
      for (let j = 0; j < a.length; j++) {
        const x = a[j]; if (x.t === 'g') x.c = fold(x.c);
        const nx = a[j + 1];
        if ((x.t === 'f' || (x.t === 'v' && /[A-Zfgh]/.test(x.v))) && nx?.t === 'g' && !x.e) { nx.c = fold(nx.c); o.push({ t: 'call', v: x.v, c: nx.c, e: nx.e, fn: x.t === 'f' }); j++; continue }
        if (x.t === 'sq' && nx && nx.t !== 'o' && nx.t !== 'r') { if (nx.t === 'g') nx.c = fold(nx.c); o.push({ t: 'root', c: nx, e: nx.e }); delete nx.e; j++; continue }
        if (x.t === 'sq') return null;
        o.push(x);
      }
      return o;
    };
    return fold(items);
  }

  // ---------- texto de vuelta ----------
  function txt(a) {
    let o = '';
    a.forEach((x, j) => {
      const prev = a[j - 1];
      if (x.t === 'o' && (x.v === '+' || x.v === '−')) o += j === 0 || prev?.t === 'o' || prev?.t === 'r' ? x.v : ` ${x.v} `;
      else if (x.t === 'r') o += ` ${x.v} `;
      else o += one(x);
    });
    return o.trim();
  }
  function one(x) {
    let b;
    if (x.t === 'n' || x.t === 'v') b = esc(x.v);
    else if (x.t === 'o') b = x.v;
    else if (x.t === 'g') b = `(${txt(x.c)})`;
    else if (x.t === 'call') b = `${x.v}(${txt(x.c)})`;
    else if (x.t === 'root') b = '√' + one(x.c);
    else b = '';
    return b + (x.e ? supH(x.e) : '') + (x.deg ? '°' : '');
  }

  // ---------- partes ----------
  function splitRel(items) { const mem = [[]], rel = []; for (const x of items) { if (x.t === 'r') { rel.push(x.v); mem.push([]) } else mem[mem.length - 1].push(x) } return { mem, rel } }
  function terms(items) {
    const out = []; let cur = null;
    items.forEach((x, j) => {
      const prev = items[j - 1];
      if (x.t === 'o' && (x.v === '+' || x.v === '−') && (!prev || prev.t !== 'o')) { cur = { s: x.v, c: [] }; out.push(cur); return }
      if (!cur) { cur = { s: '', c: [] }; out.push(cur) }
      cur.c.push(x);
    });
    return out.filter(t => t.c.length);
  }
  const hasVar = x => x.t === 'v' ? VARS.includes(x.v) : x.c ? (Array.isArray(x.c) ? x.c.some(hasVar) : hasVar(x.c)) : false;
  function degOf(a, v) {
    let d = 0;
    for (const x of a) {
      const e = x.e && /^\d+$/.test(x.e) ? +x.e : 1;
      if (x.t === 'v' && x.v === v) d += e;
      else if (x.t === 'g') d += Math.max(0, ...terms(x.c).map(t => degOf(t.c, v))) * e;
    }
    return d;
  }
  // "x − 3" o "x + 2": el número que lo hace 0
  function zeroOf(a) {
    const t = terms(a); if (t.length !== 2) return null;
    const [p, q] = t;
    if (p.s === '−' || p.c.length !== 1 || p.c[0].t !== 'v' || p.c[0].e || q.c.length !== 1 || q.c[0].t !== 'n' || q.c[0].e) return null;
    return { v: p.c[0].v, r: (q.s === '−' ? '' : '−') + q.c[0].v };
  }
  // monomio: [número] [variable [exp]] → {deg, k} para leer a, b, c o m, b
  function mono(t, v) {
    let k = 1, d = 0;
    for (const x of t.c) {
      if (x.t === 'n' && !x.e && x.v !== 'π') { if (d) return null; k *= +x.v.replace(',', '.') }
      else if (x.t === 'v' && x.v === v) d += x.e ? +x.e : 1;
      else if (x.t === 'o' && x.v === '·') continue;
      else return null;
    }
    return { d, k: t.s === '−' ? -k : k };
  }
  const num = k => mm(Number.isInteger(k) ? k : String(k).replace('.', ','));

  // ---------- carteles ----------
  const GR = { 1: 'lineal: lleva la x sola', 2: 'cuadrático: lleva x²', 3: 'cúbico: lleva x³', 4: 'de grado 4: lleva x⁴' };
  function termLabel(t, ctx) {
    const top = t.c;
    const slash = top.findIndex(x => x.t === 'o' && x.v === '/');
    if (slash > 0) return ['fr', hasVar({ c: top.slice(slash + 1) }) ? 'Fracción con x abajo: por eso es fraccionaria' : 'Fracción: numerador arriba, denominador abajo'];
    if (top.length === 1 && top[0].t === 'call') return ['fn', top[0].fn ? `${top[0].v === 'sen' ? 'Seno' : top[0].v === 'cos' ? 'Coseno' : 'Tangente'} de un ángulo` : `${top[0].v}(${txt(top[0].c)}): el nombre, se lee «${top[0].v} de ${plain(txt(top[0].c))}»`];
    if (top.length === 1 && top[0].t === 'root') return ['rt', 'Raíz: se busca qué número multiplicado por sí mismo da lo de adentro'];
    if (top.length === 1 && top[0].t === 'g' && !top[0].e) { const z = zeroOf(top[0].c); return ['pa', 'Paréntesis: un solo bloque' + (z ? `. Vale 0 cuando ${z.v} = ${mm(z.r)}` : '')] }
    if (top.some(x => x.t === 'g' || x.t === 'call' || x.t === 'root')) return ['pr', 'Producto: un número por un bloque. Todo junto es un solo término'];
    if (top.length > 1 && top.every(x => x.t === 'n' || (x.t === 'o' && x.v === '·'))) return ['pr', 'Producto de números'];
    if (!ctx.vars.length) return ['nu', top.some(x => x.e) ? 'Potencia: una base con su exponente' : 'Número'];
    const vs = [...new Set(top.filter(x => x.t === 'v').map(x => x.v))];
    if (!vs.length) return ['in', 'Término independiente: el número solo, sin letra'];
    if (vs.includes('k')) return ['k', 'Término con k: k es el número que tenés que encontrar'];
    const v = vs.includes(ctx.main) ? ctx.main : vs[0], d = degOf(top, v);
    if (v === 'y' && ctx.yfun && top.length === 1) return ['va', 'y: lo que da la cuenta del otro lado'];
    if (v !== ctx.main) return [degOf(top, v) >= 2 ? 'l2' : 'l1', `Término con ${v}${degOf(top, v) >= 2 ? sup(degOf(top, v)) : ''}: la otra incógnita`];
    return [d >= 2 ? 'l2' : 'l1', 'Término ' + (GR[d] || `de grado ${d}`)];
  }
  function pieces(t, ctx) {
    const out = [], top = t.c, many = ctx.vars.length > 0;
    if (t.s) out.push({ h: t.s, l: t.s === '−' ? 'Menos: este término resta' : 'Más: este término suma', k: 'sg' });
    const slash = top.findIndex(x => x.t === 'o' && x.v === '/');
    if (slash > 0) {
      const a = top.slice(0, slash), b = top.slice(slash + 1);
      const bb = b.length === 1 && b[0].t === 'g' ? b[0].c : null, z = bb && zeroOf(bb);
      out.push({ h: txt(a), l: 'Numerador: lo de arriba', k: 'nm' }, { h: '/', l: 'La raya: divide', k: 'op' },
        { h: txt(b), l: 'Denominador: no puede valer 0' + (z ? `, así que ${z.v} ≠ ${mm(z.r)}` : ''), k: 'dn' });
      return out;
    }
    top.forEach((x, j) => {
      const nx = top[j + 1], follows = nx && nx.t !== 'o';
      if (x.t === 'n') {
        if (x.e) out.push({ h: esc(x.v), l: `Base ${x.v}: el número que se multiplica`, k: 'nu' }, { h: supH(x.e), l: `Exponente ${mm(x.e)}: ${x.v} multiplicado ${mm(x.e)} veces`, k: 'ex' });
        else out.push({ h: esc(x.v) + (x.deg ? '°' : ''), l: x.deg ? 'Ángulo en grados' : follows && many ? `Coeficiente ${x.v}: multiplica a lo que sigue` : follows ? `${x.v}: multiplica a lo que sigue` : x.v === 'π' ? 'π: media vuelta, 180°' : 'Número', k: follows ? 'cf' : 'nu' });
      } else if (x.t === 'v') {
        const L = x.v === 'k' ? 'k: el número que no conocés' : x.v === 'y' && ctx.yfun ? 'y: el valor que sale para cada x' : x.v === ctx.main ? (ctx.rel ? `${x.v}: la incógnita, el número que buscás` : `${x.v}: la variable`) : `${x.v}: la otra incógnita`;
        out.push({ h: esc(x.v), l: L, k: 'va' });
        if (x.e) out.push({ h: supH(x.e), l: `Exponente ${mm(x.e)}: ${x.v} multiplicada ${mm(x.e)} veces (${Array(+x.e || 1).fill(x.v).join('·')})`, k: 'ex' });
      } else if (x.t === 'o') out.push({ h: x.v, l: x.v === '·' ? 'Por: multiplica' : 'Divide', k: 'op' });
      else if (x.t === 'g') {
        const z = zeroOf(x.c);
        out.push({ h: `(${txt(x.c)})`, l: 'Paréntesis: se resuelve como un solo bloque' + (z ? `. Vale 0 cuando ${z.v} = ${mm(z.r)}` : ''), k: 'pa' });
        if (x.e) out.push({ h: supH(x.e), l: `Exponente ${mm(x.e)}: el bloque entero multiplicado por sí mismo`, k: 'ex' });
      } else if (x.t === 'root') {
        out.push({ h: '√', l: 'Raíz cuadrada', k: 'rt' }, { h: one(x.c), l: 'Radicando: lo que está adentro de la raíz', k: 'nu' });
        if (x.e) out.push({ h: supH(x.e), l: `Exponente ${mm(x.e)}`, k: 'ex' });
      } else if (x.t === 'call') {
        out.push({ h: x.v, l: x.fn ? (x.v === 'sen' ? 'Seno' : x.v === 'cos' ? 'Coseno' : 'Tangente') : `${x.v}: el nombre de la función`, k: 'fn' }, { h: `(${txt(x.c)})`, l: x.fn ? 'El ángulo' : `Lo que va adentro: se reemplaza cada x por ${plain(txt(x.c))}`, k: 'pa' });
        if (x.e) out.push({ h: supH(x.e), l: `Exponente ${mm(x.e)}`, k: 'ex' });
      }
    });
    return out;
  }
  const REL = { '=': 'Igual: los dos lados valen lo mismo', '<': 'Menor que', '>': 'Mayor que', '≤': 'Menor o igual que', '≥': 'Mayor o igual que', '≠': 'Distinto de' };

  // ---------- la ficha técnica ----------
  function ficha(E, ctx) {
    const out = [], e = E[0];
    if (ctx.sys) return [['Tipo', 'Sistema de 2 ecuaciones'], ['El igual', 'Lo que hacés de un lado, lo hacés del otro'], ['Incógnitas', ctx.vars.join(' e ')], ['Cómo se arma', 'Las dos ecuaciones se cumplen a la vez: buscás un par (x, y) que sirva para las dos']];
    const flat = JSON.stringify(E.map(x => x.items));
    if (!ctx.vars.length && /"t":"call","v":"(sen|cos|tg)"/.test(flat)) return [['Tipo', 'Valor de una función trigonométrica'], ['Cómo se arma', 'El nombre (sen, cos o tg) y, entre paréntesis, el ángulo'], ['Recordá', 'π = 180°']];
    if (!ctx.vars.length && /"v":"π"/.test(flat)) return [['Tipo', 'Ángulo en radianes'], ['Recordá', 'π = 180°: cambiás π por 180 y hacés la cuenta']];
    if (!ctx.vars.length && e.items.length === 1 && e.items[0].t === 'call') return [['Tipo', 'Evaluar una función'], ['Cómo se hace', `Reemplazás cada x de la fórmula por ${plain(txt(e.items[0].c))}`]];
    if (!ctx.vars.length) return [['Tipo', 'Cuenta con números'], ['Orden', 'Paréntesis → potencias y raíces → productos y divisiones → sumas y restas']];
    const v = ctx.main;
    const all = e.mem.flatMap(m => terms(m));
    const frac = all.some(t => { const s = t.c.findIndex(x => x.t === 'o' && x.v === '/'); return s > 0 && hasVar({ c: t.c.slice(s + 1) }) });
    const d = Math.max(0, ...all.map(t => degOf(t.c, v)));
    out.push(['Incógnita' + (ctx.vars.length > 1 ? 's' : ''), ctx.vars.join(', ')]);
    if (ctx.rel && !ctx.yfun) out.push(['El igual', 'Lo que hacés de un lado, lo hacés del otro']);
    // y = … : recta o parábola
    const lhsY = e.mem.length === 2 && e.mem[0].length === 1 && e.mem[0][0].t === 'v' && e.mem[0][0].v === 'y' && !e.mem[0][0].e;
    const side = lhsY ? terms(e.mem[1]) : e.mem.length === 2 && txt(e.mem[1]) === '0' ? terms(e.mem[0]) : e.mem.length === 1 ? terms(e.mem[0]) : null;
    const ms = side && side.map(t => mono(t, 'x'));
    const co = ms && ms.every(Boolean) ? ms.reduce((o, m) => (o[m.d] = (o[m.d] || 0) + m.k, o), {}) : null;
    if (lhsY && co && d === 1) { out.push(['Tipo', 'Recta'], ['Pendiente m', num(co[1] || 0) + ' (lo que acompaña a x)'], ['Ordenada b', num(co[0] || 0) + ' (donde corta al eje y)']); return out }
    if (lhsY && co && d === 2) { out.push(['Tipo', 'Parábola'], ['a, b, c', `a = ${num(co[2] || 0)}, b = ${num(co[1] || 0)}, c = ${num(co[0] || 0)}`]); return out }
    if (frac) out.push(['Tipo', 'Fraccionaria: hay x en un denominador'], ['Antes de empezar', 'Anotá qué valores de x hacen 0 el denominador: esos no pueden ser solución']);
    else if (d === 4 && all.every(t => degOf(t.c, v) % 2 === 0)) out.push(['Grado', '4'], ['Tipo', 'Bicuadrática: solo x⁴, x² y números'], ['Truco', 'Llamás t = x² y queda una cuadrática en t']);
    else if (d === 2 && Math.max(0, ...all.map(t => degOf(t.c, 'y'))) === 2) out.push(['Tipo', 'Circunferencia: tiene x² e y²'], ['Truco', 'Completás cuadrados para ver el centro y el radio']);
    else if (d === 2) out.push(['Grado', '2'], ['Tipo', ctx.rel ? 'Cuadrática' : 'Polinomio de grado 2']);
    else if (d === 1) out.push(['Grado', '1'], ['Tipo', ctx.rel ? 'Lineal: se despeja la x' : 'Polinomio de grado 1']);
    else if (d) out.push(['Grado', String(d)], ['Tipo', `Polinomio de grado ${d}`]);
    if (co && d === 2 && !frac) out.push(['a, b, c', `a = ${num(co[2] || 0)} (con x²), b = ${num(co[1] || 0)} (con x), c = ${num(co[0] || 0)} (solo)`]);
    else if (co && d >= 3) out.push(['Coeficientes', Array.from({ length: d + 1 }, (_, i) => num(co[d - i] || 0)).join(', ') + ' (de x' + supH(d) + ' para abajo; un 0 si falta una potencia)']);
    if (/"t":"root","c":\{[^]*"v":"x"/.test(flat)) out.push(['Ojo', 'Lo de adentro de la raíz no puede ser negativo']);
    if (E[1] && !E[1].rel.length) { const z = E[1].items.length === 1 && E[1].items[0].t === 'g' && zeroOf(E[1].items[0].c); if (z) out.push(['Divisor', `(${txt(E[1].items[0].c)}) vale 0 cuando x = ${mm(z.r)}: ese número es el que usás`]) }
    out.push(['Términos', String(all.filter(t => txt(t.c) !== '0').length)]);
    return out;
  }

  // ---------- armar las capas ----------
  function build(qh) {
    const exprs = [];
    for (const c of candidates(qh)) {
      const T = lex(c); if (!T || T.length < 2) continue;
      if (!T.some(t => t.t === 'o' || t.t === 'r' || t.t === 'e' || t.t === 'sq' || t.t === 'v')) continue;
      const items = tree(T); if (!items) continue;
      const { mem, rel } = splitRel(items);
      if (mem.some(m => !m.length)) continue;
      exprs.push({ items, mem, rel });
      if (exprs.length === 2) break;
    }
    if (!exprs.length) return null;
    const vars = [...new Set(exprs.flatMap(e => JSON.stringify(e.items).match(/"t":"v","v":"([xyzkt])"/g) || []).map(s => s.slice(-2, -1)))].sort((a, b) => VARS.indexOf(a) - VARS.indexOf(b));
    const ctx = { vars: vars.filter(v => v !== 'k'), main: vars.includes('x') ? 'x' : vars.find(v => v !== 'k') || 'x', rel: exprs.some(e => e.rel.length) };
    if (vars.includes('k')) ctx.vars.push('k');
    const sys = ctx.sys = exprs.length === 2 && exprs.every(e => e.rel[0] === '=');
    ctx.yfun = exprs.every(e => e.mem.length === 2 && e.mem[0].length === 1 && e.mem[0][0].t === 'v' && e.mem[0][0].v === 'y' && !e.mem[0][0].e);
    const role = (e, i) => {
      if (sys) return `Ecuación ${i + 1}`;
      const one = e.items.length === 1 && e.items[0];
      if (i && one?.t === 'g') { const z = zeroOf(one.c); return 'El divisor' + (z ? `: vale 0 cuando x = ${mm(z.r)}` : '') }
      if (exprs.length === 2 && !i) return e.rel.length ? 'El polinomio' : 'El polinomio que se divide';
      return e.rel[0] === '=' ? (ctx.yfun ? 'La fórmula entera' : 'La ecuación entera') : e.rel.length ? 'La inecuación entera' : 'La expresión entera';
    };
    const L0 = exprs.map((e, i) => ({ h: txt(e.items), l: role(e, i), k: 'all' }));
    const layers = [{ t: sys ? 'El sistema' : 'Todo junto', g: L0.map(x => [x]) }];
    const anyRel = exprs.some(e => e.rel.length);
    const multi = exprs.some(e => e.mem.some(m => terms(m).length > 1));
    if (anyRel) layers.push({
      t: 'Sus dos lados', g: exprs.map((e, i) => !e.rel.length ? [{ h: txt(e.items), l: L0[i].l + ' (no tiene =)', k: 'all' }] : e.mem.flatMap((m, j) => {
        const ts = terms(m), solo = ts.length === 1 ? termLabel(ts[0], ctx) : null;
        const side = e.mem.length === 2 ? (j ? 'Lado derecho' : 'Lado izquierdo') : `Parte ${j + 1}`;
        const zero = txt(m) === '0' ? ': vale 0. La ecuación está igualada a cero' : '';
        const chip = { h: txt(m), l: side + (zero || (solo && multi ? ' · ' + solo[1].split(':')[0] : '')), k: 'mem' };
        return j < e.rel.length ? [chip, { h: e.rel[j], l: REL[e.rel[j]] || 'Compara', k: 'rel' }] : [chip];
      }))
    });
    if (multi || !anyRel) layers.push({
      t: 'Sus términos', g: exprs.map(e => e.mem.flatMap((m, j) => {
        const ts = terms(m).map(t => { const [k, l] = termLabel(t, ctx); return { h: (t.s === '−' ? '−' : t.s === '+' ? '+' : '') + txt(t.c), l, k } });
        return j < e.rel.length ? [...ts, { h: e.rel[j], l: '', k: 'rel gap' }] : ts;
      })), note: multi ? 'Los términos se separan donde hay un + o un − afuera de los paréntesis.' : ''
    });
    const P = exprs.map(e => e.mem.flatMap((m, j) => {
      const ps = terms(m).map(t => { const c = pieces(t, ctx); return c.length > 1 ? { k: 'box', c } : c[0] });
      return j < e.rel.length ? [...ps, { h: e.rel[j], l: '', k: 'rel gap' }] : ps;
    }));
    // si las piezas son las mismas que la capa anterior, no hace falta
    const prev = layers[layers.length - 1].g.flat().filter(x => x.l).map(x => x.h).join('|');
    if (P.flat().flatMap(x => x.k === 'box' ? x.c : [x]).filter(x => x.l).map(x => x.h).join('|') !== prev) layers.push({ t: 'Las piezas', g: P });
    if (layers.length < 2) return null;
    return { layers, ficha: ficha(exprs, ctx) };
  }

  // ---------- HTML ----------
  function html(q) {
    const B = q && build(q.q || ''); if (!B) return '';
    const chip = c => c.k === 'box' ? `<span class="xbox">${c.c.map(chip).join('')}</span>` : c.k.includes('gap') && !c.h ? '<span class="xgap"></span>' : `<span class="xc x-${c.k.split(' ')[0]}" tabindex="0"><span class="xh">${c.h}</span>${c.l ? `<span class="xl2">${c.l}</span>` : ''}</span>`;
    return `<div class="dsp" style="--s:0"><div class="xp-top"><p class="xpt">Despiece</p>`
      + `<button type="button" class="pill xpb">Desarmar</button></div>`
      + `<label class="xps"><span class="small">Separar</span><input type="range" min="0" max="100" value="0" aria-label="Separar las piezas"></label>`
      + `<div class="xstage"><div class="xstack">${B.layers.map((L, i) => `<div class="xlay" style="--i:${i}"><p class="xlt">${i + 1} · ${L.t}</p><div class="xrow">${L.g.map(g => `<div class="xgrp">${g.map(chip).join('')}</div>`).join('<span class="xsep"></span>')}</div>${L.note ? `<p class="xnote">${L.note}</p>` : ''}</div>`).join('')}</div></div>`
      + `<dl class="xfi">${B.ficha.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`
      + `<p class="small xhelp">Tocá «Desarmar» o mové la barra: la cuenta se abre en capas y cada pieza dice qué es.</p></div>`;
  }

  // ---------- movimiento ----------
  function layout(xp) {
    const s = +xp.style.getPropertyValue('--s') || 0, lays = [...xp.querySelectorAll('.xlay')], stack = xp.querySelector('.xstack');
    let y = 0, h0 = 0;
    const lift = Math.sin(Math.PI * s);                       // a mitad de camino la pila se inclina, como si la abrieras
    stack.style.transform = `rotateX(${lift * 18}deg)`;
    lays.forEach((l, i) => {
      const h = l.offsetHeight;
      l.style.top = (i ? y * s : 0) + 'px';
      l.style.opacity = i ? Math.min(1, s * 1.4) : 1;
      l.style.transform = `translateZ(${-i * 46 * lift}px)`;
      if (!i) h0 = h;
      y += h + 14;
    });
    stack.style.height = (h0 + (y - h0 - 14) * s) + 'px';
    xp.classList.toggle('open', s > .55);
    xp.querySelector('.xpb').textContent = s > .5 ? 'Volver a armar' : 'Desarmar';
    xp.querySelector('input').value = Math.round(s * 100);
  }
  function setS(xp, s) { xp.style.setProperty('--s', s); layout(xp) }
  function animate(xp, to) {
    const from = +xp.style.getPropertyValue('--s') || 0, t0 = performance.now(), D = 900;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setS(xp, to);
    const step = now => { const k = Math.min(1, (now - t0) / D), e = k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2; setS(xp, from + (to - from) * e); if (k < 1) requestAnimationFrame(step) };
    requestAnimationFrame(step);
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('.xpb'); if (!b) return;
    const xp = b.closest('.dsp'); animate(xp, (+xp.style.getPropertyValue('--s') || 0) > .5 ? 0 : 1);
  });
  document.addEventListener('input', e => { const r = e.target.closest('.xps input'); if (r) setS(r.closest('.dsp'), r.value / 100) });
  // cuando aparece un despiece nuevo (lección, ejemplo nuevo, batalla), se acomoda
  const fix = () => document.querySelectorAll('.dsp').forEach(layout);
  new MutationObserver(m => { if (m.some(r => [...r.addedNodes].some(n => n.nodeType === 1 && (n.matches?.('.dsp') || n.querySelector?.('.dsp'))))) requestAnimationFrame(fix) }).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('resize', fix);
  document.addEventListener('toggle', e => { if (e.target.querySelector?.('.dsp')) requestAnimationFrame(fix) }, true);

  FQ.xp = { build, html, ok: q => !!(q && build(q.q || '')) };
})();
