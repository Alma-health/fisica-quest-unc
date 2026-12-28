// Física Quest UNC · Resolución desarmada: cómo se resuelve la pregunta, desde cómo empieza hasta cómo termina.
// Cada generador que la tiene pone  r: ['tipo', {números}]  (en su anatomía o como 6.º argumento de Q) y acá está cómo se resuelve ese tipo.
// Acá están los tipos de Nivelación; los de las otras materias, en js/resoluciones.
// Un tipo devuelve { ini: cómo empieza, p: [pasos], ver: comprobación }, y cada paso es
//   [qué hacés, por qué, cómo queda, la cuenta (opcional)].
// En las cuentas,  t(…) marca la parte que se toca en el paso siguiente  y  n(…) la parte que acaba de aparecer.
(function () {
  const t = s => `<span class="d-t">${s}</span>`, n = s => `<span class="d-n">${s}</span>`;
  const F = (a, b) => `<span class="d-f"><span>${a}</span><span>${b}</span></span>`;
  const tl = (k, v = '') => term(k, v, false);                       // " + 3x", " − 2" o nada si es 0
  const dos = (a, b) => `<span class="d-2"><span>${a}</span><span>${b}</span></span>`;
  const quitar = k => k > 0 ? `Restás ${k} en los dos lados` : `Sumás ${-k} en los dos lados`;
  const quitarX = (k, v = 'x') => k > 0 ? `Restás ${term(k, v, true)} en los dos lados` : `Sumás ${term(-k, v, true)} en los dos lados`;
  const IGUAL = 'Lo que hacés de un lado lo hacés del otro, así la igualdad se mantiene.';
  // pares de enteros que multiplicados dan c: se muestran con su suma y se marca el que sirve
  function pares(c, s) {
    const L = [];
    for (let d = 1; d * d <= Math.abs(c); d++) if (c % d === 0) for (const a of [d, -d]) { const b = c / a; if (!L.some(([p, q]) => (p === a && q === b) || (p === b && q === a))) L.push([a, b]) }
    return `<span class="d-pares">${L.map(([a, b]) => `<span${a + b === s ? ' class="si"' : ''}>${M(a)} y ${M(b)} <small>suman ${M(a + b)}</small></span>`).join('')}</span>`;
  }
  // elimina la y de un sistema con los multiplicadores más chicos: devuelve los pasos hasta "Dx = E"
  function eliminar({ a1, b1, c1, a2, b2, c2 }) {
    const g = gcd(b1, b2), k1 = Math.abs(b2) / g, k2 = Math.abs(b1) / g, resta = b1 * b2 > 0;
    const A1 = a1 * k1, B1 = b1 * k1, C1 = c1 * k1, s = resta ? -1 : 1, A2 = a2 * k2, B2 = b2 * k2, C2 = c2 * k2, D = A1 + s * A2, E = C1 + s * C2;
    const ec = (a, b, c, m = x => x) => `${term(a, 'x', true)}${m(tl(b, 'y'))} = ${M(c)}`;
    const p = [], ini = dos(ec(a1, b1, c1, t), ec(a2, b2, c2, t));
    if (k1 > 1 || k2 > 1) p.push([`Multiplicás ${[k1 > 1 ? `la ecuación 1 por ${k1}` : '', k2 > 1 ? `la ecuación 2 por ${k2}` : ''].filter(Boolean).join(' y ')}`,
      `Querés que las dos tengan la misma cantidad de y, para poder sacarla. Se multiplica todo, también el número de la derecha.`, dos(ec(A1, B1, C1, x => t(n(x))), ec(A2, B2, C2, x => t(n(x))))]);
    p.push([resta ? 'Restás: ecuación 1 menos ecuación 2' : 'Sumás las dos ecuaciones', resta ? `Las dos tienen ${term(B1, 'y', true)}: al restarlas, la y desaparece.` : `Una tiene ${term(B1, 'y', true)} y la otra ${term(B2, 'y', true)}: al sumarlas, la y desaparece.`,
      `${n(D ? term(D, 'x', true) : '0')} = ${n(M(E))}`, `(${M(A1)} ${resta ? '−' : '+'} ${par(A2)})x = ${M(C1)} ${resta ? '−' : '+'} ${par(C2)}`]);
    return { ini, p, D, E };
  }
  const dividir = (D, E, v = 'x') => [`Dividís los dos lados por ${M(D)}`, `${v} está multiplicada por ${M(D)}: lo contrario de multiplicar es dividir.`, `${v} = ${n(M(E / D))}`, `${v} = ${F(M(E), M(D))}`];

  const T = {
    // ---------- 1 · números ----------
    sumafr({ a, b, c, d }) {
      const m = b === d ? b : b * d, x = b === d ? a : a * d, y = b === d ? c : c * b, s = x + y, g = gcd(s, m), p = [];
      if (b !== d) p.push([`Agrandás cada fracción hasta que las dos tengan abajo ${m}`, `Solo se pueden sumar pedazos del mismo tamaño. La primera se multiplica arriba y abajo por ${d}; la segunda, por ${b}. No cambian de valor.`, `${F(t(n(x)), n(m))} + ${F(t(n(y)), n(m))}`, `${F(`${a}·${d}`, `${b}·${d}`)} + ${F(`${c}·${b}`, `${d}·${b}`)}`]);
      p.push(['Sumás los de arriba y dejás el de abajo', `Ahora los pedazos son iguales: juntás ${x} y ${y}.`, g > 1 ? t(F(n(s), m)) : F(n(s), m), F(`${x} + ${y}`, m)]);
      if (g > 1) p.push([`Simplificás dividiendo arriba y abajo por ${g}`, `${g} es el número más grande que divide a los dos.`, n(m / g === 1 ? s / g : F(s / g, m / g)), F(`${s} : ${g}`, `${m} : ${g}`)]);
      return { ini: b === d ? `${F(t(a), b)} + ${F(t(c), d)}` : `${F(a, t(b))} + ${F(c, t(d))}`, p };
    },
    potencias({ B, a, b, c }) {
      const e = x => B + sup(x), k = a + b - c;
      return { ini: `${t(`${e(a)} · ${e(b)}`)} / ${e(c)}`, p: [
        ['Juntás las dos que se multiplican: sumás los exponentes', `${e(a)} es ${B} multiplicado ${a} veces y ${e(b)}, ${b} veces: en total, ${a + b} veces.`, t(`${n(e(a + b))} / ${e(c)}`), `${B}${sup(`${a} + ${b}`)}`],
        ['Dividís: restás el exponente de abajo', `Cada ${B} de abajo se cancela con uno de arriba.`, n(e(k)), `${B}${sup(`${a + b} − ${c}`)}`]] };
    },
    radical({ k, m, n: N }) {
      return { ini: `√${t(N)}`, p: [
        [`Partís el ${N} en ${k * k} por ${m}`, `Buscás un factor que tenga raíz exacta: ${k * k} es ${k}·${k}.`, t(`√(${n(`${k * k}·${m}`)})`)],
        ['Separás en dos raíces', 'La raíz de un producto es el producto de las raíces.', `${t(n('√' + k * k))}·${n('√' + m)}`],
        [`Resolvés la que da exacta: √${k * k} = ${k}`, `√${m} no se puede achicar más, así que queda como está.`, `${n(k)}√${m}`]],
        ver: `${k}²·${m} = ${k * k}·${m} = ${N}` };
    },
    jerarquia({ a, b, c, d }) {
      const r = c - d, q = r * r, v = b * q;
      return { ini: `${a} − ${b}·${t(`(${c} − ${d})`)}²`, p: [
        ['Primero, el paréntesis', 'Lo que está entre paréntesis se resuelve antes que todo lo demás.', `${a} − ${b}·${t(`${n(r)}²`)}`, `${c} − ${d} = ${r}`],
        ['Después, la potencia', 'Va antes que multiplicar: el ² es solo de lo que tenía el paréntesis.', `${a} − ${t(`${b}·${n(q)}`)}`, `${r}·${r} = ${q}`],
        ['Después, la multiplicación', 'Multiplicar va antes que restar.', t(`${a} − ${n(v)}`), `${b}·${q} = ${v}`],
        ['Al final, la resta', 'Es lo único que queda.', n(M(a - v))]] };
    },
    // ---------- 2 · polinomios ----------
    resto({ a, b, c, r }) {
      const V = [r ** 3, a * r * r, b * r, c], s = suma(V.filter(x => x)), R0 = V.reduce((x, y) => x + y, 0), R_ = par(r);
      const pz = (k, body) => k === 0 ? '' : ` ${k < 0 ? '−' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k) + '·'}${body}`;
      const p = [
        [`Buscás el número que hace 0 al divisor: x = ${M(r)}`, `(${xm(r)}) vale 0 cuando x = ${M(r)}. El teorema del resto dice que el resto es P(${M(r)}): no hace falta dividir.`, `P(${n(M(r))}) = ${poly([1, a, b, c], ['x³', 'x²', 'x', '']).replace(/x/g, t('x'))}`],
        [`Cambiás cada x por ${R_}`, r < 0 ? 'Como es negativo, va entre paréntesis para no perder el signo.' : 'En todos los lugares donde había una x.', `${t(n(`${R_}³`))}${a ? pz(a, t(n(`${R_}²`))) : ''}${b ? pz(b, n(r < 0 ? R_ : R_)) : ''}${tl(c)}`]];
      if (a) p.push(['Resolvés las potencias', `${R_}³ = ${M(r ** 3)} y ${R_}² = ${r * r}.${r < 0 ? ' Negativo al cubo da negativo; al cuadrado, positivo.' : ''}`, `${n(M(r ** 3))}${pz(a, n(r * r))}${b ? pz(b, R_) : ''}${tl(c)}`.replace(/( [−+] (?:\d+·)?<span class="d-n">\d+<\/span>)/, m => t(m))]);
      else p.push(['Resolvés la potencia', `${R_}³ = ${M(r ** 3)}.${r < 0 ? ' Negativo al cubo da negativo.' : ''}`, `${n(M(r ** 3))}${b ? pz(b, R_) : ''}${tl(c)}`]);
      if (a || b) p.push(['Hacés las multiplicaciones', 'Cada una con su signo.', t(n(s)), [a && `${M(a)}·${r * r} = ${M(a * r * r)}`, b && `${M(b)}·${R_} = ${M(b * r)}`].filter(Boolean).join(' &nbsp; ')]);
      if (V.filter(x => x).length > 1) p.push(['Sumás y restás todo', 'El número que da es el resto de la división.', n(M(R0))]);
      return { ini: `P(x) = ${poly([1, a, b, c], ['x³', 'x²', 'x', ''])} <small>dividido</small> ${t(`(${xm(r)})`)}`, p };
    },
    ruffini({ p: B, q: C, r }) {
      const s = B + r, u = r * s, w = C + u, _ = '';
      const tab = (f1, f2, f3) => `<table class="ruf"><tr>${['', ...f1].map(x => `<td>${x}</td>`).join('')}</tr><tr>${[M(r), ...f2].map(x => `<td>${x}</td>`).join('')}</tr><tr class="ruf-r">${['', ...f3].map(x => `<td>${x}</td>`).join('')}</tr></table>`;
      const c0 = [1, M(B), M(C)];
      return { ini: `${poly([1, B, C], ['x²', 'x', ''])} <small>dividido</small> ${t(`(${xm(r)})`)}`, p: [
        ['Armás la tabla con los números solos', `Arriba, lo que acompaña a x², a x y el número solo${B === 0 || C === 0 ? ' (si falta alguno, va un 0)' : ''}. A la izquierda, ${M(r)}, que es el número que hace 0 a (${xm(r)}).`, tab([t(n(1)), n(M(B)), n(M(C))], [_, _, _], [_, _, _])],
        ['Bajás el primero tal cual', 'El 1 pasa directo a la última fila.', tab(c0, [_, _, _], [t(n(1)), _, _])],
        [`Multiplicás por ${M(r)} y sumás`, `${M(r)}·1 = ${M(r)} va debajo del ${M(B)}. Después sumás la columna.`, tab(c0, [_, n(M(r)), _], [1, t(n(M(s))), _]), `${suma([B, r])} = ${M(s)}`],
        ['Repetís lo mismo con la última columna', `${M(r)}·${par(s)} = ${M(u)} va debajo del ${M(C)}. Sumás la columna.`, tab(c0, [_, M(r), n(M(u))], [t(1), t(M(s)), t(n(M(w)))]), `${suma([C, u])} = ${M(w)}`],
        ['Leés la última fila', `Los primeros números, 1 y ${M(s)}, son el cociente: empieza un grado más abajo, con x. El último es el resto.`, `<small>cociente</small> ${n(poly([1, s], ['x', '']))} &nbsp; <small>resto</small> ${n(M(w))}`]],
        ver: `(${xm(r)})·(${poly([1, s], ['x', ''])})${tl(w)} = ${poly([1, B, C], ['x²', 'x', ''])}` };
    },
    divisible({ r, c, k }) {
      const q = r * r, z = q + c, p = [
        [`Buscás el número que hace 0 al divisor: x = ${M(r)}`, 'Divisible quiere decir resto 0. Y por el teorema del resto, el resto es lo que da el polinomio con ese número.', `${t('x')}² + k${t('x')}${tl(c)} = ${n(0)}`],
        [`Cambiás cada x por ${par(r)}`, 'Ahora la única letra que queda es k: es una ecuación común.', `${t(n(`${par(r)}²`))} + k·${n(par(r))}${tl(c)} = 0`],
        ['Hacés las cuentas que no tienen k', `${par(r)}² = ${q}, y ${q}${tl(c)} = ${M(z)}.`, z ? `${term(r, 'k', true)}${t(n(tl(z)))} = 0` : `${term(r, 'k', true)} = 0`]];
      if (z) p.push([quitar(z), `Para dejar solo al término con k. ${IGUAL}`, `${r === 1 ? term(r, 'k', true) : t(M(r)) + 'k'} = ${n(M(-z))}`]);
      if (r !== 1) p.push(dividir(r, -z, 'k'));
      return { ini: `x² + kx${tl(c)} <small>divisible por</small> ${t(`(${xm(r)})`)}`, p, ver: `Con k = ${M(k)}: ${par(r)}² + ${par(k)}·${par(r)}${tl(c)} = 0` };
    },
    factorizar({ m, n: q }) {
      const B = m + q, C = m * q, f = u => `(${poly([1, u], ['x', ''])})`;
      return { ini: `x²${t(tl(B, 'x'))}${t(tl(C))}`, p: [
        ['Dejás listo el molde', `x² sale de x·x, así que cada paréntesis empieza con x. Falta un número en cada uno.`, `(x ${t('?')})(x ${t('?')})`],
        [`Buscás dos números que multiplicados den ${M(C)}`, `De esos pares, sirve el que además suma ${M(B)}, lo que acompaña a la x.`, pares(C, B)],
        ['Ponés cada número en su paréntesis', `Son ${M(m)} y ${M(q)}. Cada uno entra con su signo.`, `${n(f(m))}${n(f(q))}`]],
        ver: `x²${tl(q, 'x')}${tl(m, 'x')}${tl(C)} = ${poly([1, B, C], ['x²', 'x', ''])}` };
    },
    // ---------- 3 · ecuaciones y sistemas ----------
    lineal({ a, b, c, d, x0 }) {
      const e = d - c, h = x0 - b, pa = `(${xm(b)})`, p = [];
      if (c) p.push([quitar(c), `Empezás por lo que está más lejos de la x: el ${M(c)} de afuera. ${IGUAL}`, `${t(M(a))}${pa} = ${n(M(e))}`, `${M(a)}${pa} ${cs2(c)} ${cs2(-c)} = ${M(d)} ${cs2(-c)}`]);
      else p.push(['Sacás el + 0', 'Sumar 0 no cambia nada.', `${t(M(a))}${pa} = ${M(e)}`]);
      p.push(a === 1 ? ['Sacás el 1 que multiplica', 'Multiplicar por 1 no cambia nada: el paréntesis queda solo.', `x${t(tl(-b))} = ${M(h)}`]
        : [`Dividís los dos lados por ${M(a)}`, `El paréntesis está multiplicado por ${M(a)}: lo contrario es dividir.`, `x${t(tl(-b))} = ${n(M(h))}`, `${pa} = ${F(M(e), M(a))}`]);
      p.push([quitar(-b), 'Es lo último que acompaña a la x. Con esto queda sola.', `x = ${n(M(x0))}`, `x ${cs2(-b)} ${cs2(b)} = ${M(h)} ${cs2(b)}`]);
      return { ini: `${M(a)}${pa} ${t(cs2(c))} = ${M(d)}`, p, ver: `Con x = ${M(x0)}: ${M(a)}·(${par(x0)}${tl(-b)}) ${cs2(c)} = ${M(a)}·${par(h)} ${cs2(c)} = ${M(d)}` };
    },
    sistema({ a1, b1, c1, a2, b2, c2, x0, y0 }) {
      const { ini, p, D, E } = eliminar({ a1, b1, c1, a2, b2, c2 }), k = a1 * x0, e = c1 - k, ls = p[p.length - 1];
      if (D !== 1) { ls[2] = `${t(n(term(D, 'x', true)))} = ${n(M(E))}`; p.push(dividir(D, E)) }
      p.push([`Volvés a la ecuación 1 y cambiás x por ${M(x0)}`, 'Ya tenés la mitad. Ahora la única incógnita es la y.', `${t(n(`${M(a1)}·${par(x0)}`))}${tl(b1, 'y')} = ${M(c1)}`]);
      p.push(['Resolvés la multiplicación', `${M(a1)}·${par(x0)} = ${M(k)}.`, k ? `${t(n(M(k)))}${tl(b1, 'y')} = ${M(c1)}` : `${term(b1, 'y', true)} = ${M(c1)}`]);
      if (k) p.push([quitar(k), `Para dejar sola a la parte con y. ${IGUAL}`, `${b1 === 1 ? 'y' : t(term(b1, 'y', true))} = ${n(M(e))}`, `${M(c1)} ${cs2(-k)} = ${M(e)}`]);
      if (b1 !== 1) p.push(dividir(b1, e, 'y'));
      p.push(['Juntás las dos', 'La solución es el par: los dos números a la vez.', `x = ${n(M(x0))} &nbsp; y = ${n(M(y0))}`]);
      return { ini, p, ver: `En la ecuación 2, que no usaste para la y: ${M(a2)}·${par(x0)} + ${par(b2)}·${par(y0)} = ${M(c2)}` };
    },
    clasificar(d) {
      const { ini, p, D, E } = eliminar(d);
      if (D) p.push(['Mirás qué quedó', `Una ecuación con x: tiene un solo valor posible, x = ${fr(E, D)}. Y con esa x sale una sola y.`, `${n('Una solución')} <small>las rectas se cortan en un punto</small>`]);
      else if (E === 0) p.push(['Mirás qué quedó', '0 = 0 es verdad siempre, no importa cuánto valgan x e y. Las dos ecuaciones decían lo mismo.', `${n('Infinitas soluciones')} <small>es la misma recta</small>`]);
      else p.push(['Mirás qué quedó', `0 = ${M(E)} es falso siempre. Ningún par puede cumplir las dos ecuaciones.`, `${n('Sin solución')} <small>las rectas son paralelas</small>`]);
      return { ini, p };
    },
    corral({ H, L, c }) {
      return { ini: `<small>${H} cabezas y ${L} patas</small>`, p: [
        ['Pasás el problema a ecuaciones', `c son los conejos y g las gallinas. Cada animal tiene una cabeza; el conejo tiene 4 patas y la gallina, 2.`, dos(`${t('c + g')} = ${H}`, `4c + 2g = ${L}`)],
        ['Multiplicás la primera por 2', 'Así las dos tienen 2g y la podés sacar.', dos(`2c + ${t(n('2g'))} = ${n(2 * H)}`, `4c + ${t('2g')} = ${L}`)],
        ['Restás: la segunda menos la primera', 'Las gallinas desaparecen y quedan solo los conejos.', `${t(n('2c'))} = ${n(L - 2 * H)}`, `(4 − 2)c = ${L} − ${2 * H}`],
        dividir(2, L - 2 * H, 'c')], ver: `${c} conejos y ${H - c} gallinas: 4·${c} + 2·${H - c} = ${L}` };
    },
    // ---------- 4 · cuadráticas ----------
    discriminante({ a, b, c }) {
      const D = b * b - 4 * a * c;
      return { ini: `${poly([a, b, c], ['x²', 'x', ''])} = 0`, p: [
        ['Anotás a, b y c', 'a acompaña a x², b acompaña a x y c es el número solo. Si alguno no está, vale 0.', `a = ${n(M(a))} &nbsp; b = ${n(M(b))} &nbsp; c = ${n(M(c))}`],
        ['Los ponés en el discriminante, Δ = b² − 4ac', 'Es lo que va adentro de la raíz en la resolvente: decide cuántas soluciones hay.', `Δ = ${t(n(`${par(b)}²`))} − ${t(n(`4·${par(a)}·${par(c)}`))}`],
        ['Resolvés la potencia y el producto', `Ojo con los signos de a y de c.`, `Δ = ${t(`${n(b * b)} − ${n(par(4 * a * c))}`)}`],
        ['Restás', 'Restar un negativo es sumar.', `Δ = ${n(M(D))}`],
        ['Mirás el signo', D > 0 ? 'Es positivo: la raíz de Δ existe, y sumándola y restándola salen dos soluciones.' : D === 0 ? 'Es 0: sumar o restar 0 da lo mismo, así que las dos soluciones son la misma.' : 'Es negativo: no hay ningún número real que sea su raíz.', n(D > 0 ? '2 raíces distintas' : D === 0 ? '1 raíz doble' : 'Ninguna raíz real')]] };
    },
    cuadratica({ r, s }) {
      const S = r + s, C = r * s, lo = Math.min(r, s), hi = Math.max(r, s);
      return { ini: `x²${t(tl(-S, 'x'))}${t(tl(C))} = 0`, p: [
        [`Buscás dos números que multiplicados den ${M(C)}`, `Tienen que sumar ${M(S)}: lo que acompaña a la x, con el signo cambiado.`, pares(C, S)],
        ['La escribís como un producto', `Cada número entra restando: ${M(lo)} da (${xm(lo)}) y ${M(hi)} da (${xm(hi)}). Es la misma ecuación, desarmada en dos.`, `${t(n(`(${xm(lo)})`))}·${t(n(`(${xm(hi)})`))} = 0`],
        ['La partís en dos ecuaciones', 'Si un producto da 0, alguno de los dos tiene que ser 0.', dos(`x${t(tl(-lo))} = ${n(0)}`, `x${t(tl(-hi))} = ${n(0)}`)],
        ['Despejás la x en cada una', `Pasás el número al otro lado con el signo contrario.`, dos(`x = ${n(M(lo))}`, `x = ${n(M(hi))}`)]],
        ver: `${par(lo)}²${tl(-S)}·${par(lo)}${tl(C)} = 0 &nbsp;y&nbsp; ${par(hi)}²${tl(-S)}·${par(hi)}${tl(C)} = 0` };
    },
    fraccionaria({ a, b, k, x0 }) {
      const N = poly([1, a], ['x', '']), De = xm(b), D = 1 - k, R1 = -k * b, E = R1 - a, p = [
        ['Anotás qué no puede valer x', `Abajo no puede haber un 0, y ${De} da 0 cuando x = ${M(b)}.`, `${F(N, t(De))} = ${M(k)} &nbsp; <small>x ≠ ${M(b)}</small>`],
        [`Multiplicás los dos lados por ${b ? `(${De})` : 'x'}`, 'A la izquierda se cancela con lo de abajo: ya no hay fracción.', `${N} = ${t(n(`${M(k)}·(${De})`))}`]];
      p.push(['Distribuís', `El ${M(k)} multiplica a todo lo que está en el paréntesis.`, `${N} = ${t(n(term(k, 'x', true)))}${n(tl(R1))}`]);
      p.push([quitarX(k), `Para tener las x de un solo lado. ${IGUAL}`, `${n(term(D, 'x', true))}${a ? t(tl(a)) : ''} = ${M(R1)}`, `(1 ${cs2(-k)})x${tl(a)} = ${M(R1)}`]);
      if (a) p.push([quitar(a), 'Y los números del otro lado.', `${t(term(D, 'x', true))} = ${n(M(E))}`, `${M(R1)} ${cs2(-a)} = ${M(E)}`]);
      p.push(dividir(D, E));
      return { ini: `${F(N, t(De))} = ${M(k)}`, p, ver: `x = ${M(x0)} no es ${M(b)}, así que sirve: ${F(M(x0 + a), M(x0 - b))} = ${M(k)}` };
    },
    bicuadrada({ p: u, q: v }) {
      const A = Math.min(u, v), B = Math.max(u, v), S = A * A + B * B, C = A * A * B * B;
      return { ini: `${t('x⁴')} − ${S}${t('x²')} + ${C} = 0`, p: [
        ['Le ponés un nombre a x²: t = x²', 'x⁴ es (x²)², o sea t². Así se vuelve una cuadrática común.', `${n('t²')} − ${t(S)}${n('t')} + ${t(C)} = 0`],
        [`Buscás dos números que multiplicados den ${C} y sumen ${S}`, 'Son los cuadrados que aparecen en el producto.', `${n(A * A)} <small>y</small> ${n(B * B)}`, `${A * A}·${B * B} = ${C} &nbsp; ${A * A} + ${B * B} = ${S}`],
        ['Escribís las dos soluciones de t', 'Todavía no terminaste: t no es x.', dos(`t = ${n(A * A)}`, `t = ${n(B * B)}`)],
        ['Volvés a poner x² en lugar de t', 'Desarmás el cambio que hiciste al principio.', dos(`${t(n('x²'))} = ${A * A}`, `${t(n('x²'))} = ${B * B}`)],
        ['Sacás la raíz en cada una', 'Con un cuadrado hay dos posibilidades: el positivo y el negativo.', dos(`x = ${n(`±${A}`)}`, `x = ${n(`±${B}`)}`)],
        ['Elegís la mayor', 'La pregunta pide solo la más grande de las cuatro.', `x = ${n(B)}`]],
        ver: `${B}⁴ − ${S}·${B}² + ${C} = ${B ** 4} − ${S * B * B} + ${C} = 0` };
    },
    raicesSP({ a, b, c, r, s, suma: su }) {
      const N = su ? -b : c, v = su ? r + s : r * s, nm = su ? 'Suma' : 'Producto', p = [
        ['Anotás los números que usa la fórmula', `${nm} de raíces = ${su ? '−b/a' : 'c/a'}. No hace falta encontrar cada raíz.`, `a = ${n(M(a))} &nbsp; ${su ? `b = ${n(M(b))}` : `c = ${n(M(c))}`}`],
        ['Los ponés en la fórmula', su ? 'El signo menos cambia el signo de b.' : 'Cada uno con su signo.', `<small>${nm} =</small> ${t(F(n(su ? `−${par(b)}` : M(c)), n(M(a))))}`],
        ['Dividís', a === 1 ? 'Dividir por 1 no cambia nada.' : 'Cuidá los signos.', `<small>${nm} =</small> ${n(M(v))}`]];
      return { ini: `${poly([a, b, c], ['x²', 'x', ''])} = 0`, p, ver: `Las raíces son ${M(r)} y ${M(s)}: ${su ? `${par(r)} + ${par(s)}` : `${par(r)}·${par(s)}`} = ${M(v)}` };
    },
    // ---------- 6 · funciones ----------
    recta2({ m, b, x1, y1, x2, y2 }) {
      const k = m * x1, p = [
        ['Calculás la pendiente: cuánto sube dividido cuánto avanza', 'Resta de las y arriba, resta de las x abajo, en el mismo orden.', `m = ${t(F(n(M(y2 - y1)), n(M(x2 - x1))))}`, `m = ${F(`${M(y2)} − ${par(y1)}`, `${M(x2)} − ${par(x1)}`)}`],
        ['Dividís y la ponés en la recta', 'Ya tenés una de las dos cosas que faltaban.', `y = ${n(term(m, 'x', true))} + ${t('b')}`, `${M(y2 - y1)} : ${par(x2 - x1)} = ${M(m)}`],
        [`Ponés el punto ${pt(x1, y1)}`, 'La recta pasa por ahí, así que tiene que cumplirse con esa x y esa y.', `${n(M(y1))} = ${t(n(`${M(m)}·${par(x1)}`))} + b`],
        ['Resolvés la multiplicación', 'Queda una ecuación donde la incógnita es b.', k ? `${M(y1)} = ${t(n(M(k)))} + b` : `${M(y1)} = b`]];
      if (k) p.push([quitar(k), IGUAL, `${n(M(b))} = b`, `${M(y1)} ${cs2(-k)} = ${M(b)}`]);
      p.push(['Armás la recta con m y b', 'La pendiente va con la x y b va sola.', `y = ${n(poly([m, b], ['x', '']))}`]);
      return { ini: `y = ${t('m')}x + ${t('b')} <small>por</small> ${pt(x1, y1)} <small>y</small> ${pt(x2, y2)}`, p, ver: `Con el otro punto, x = ${M(x2)}: ${M(m)}·${par(x2)}${tl(b)} = ${M(y2)}` };
    },
    perpendicular({ m, b }) {
      return { ini: `y = ${t(M(m))}x${tl(b)}`, p: [
        ['Sacás la pendiente', 'Es el número que multiplica a la x. El otro no importa.', `m₁ = ${n(M(m))}`],
        ['Usás la regla: las dos pendientes multiplicadas dan −1', 'Pasa siempre que dos rectas forman un ángulo recto.', `${t(n(M(m)))}·m₂ = ${n('−1')}`],
        [`Dividís los dos lados por ${M(m)}`, 'Se da vuelta y cambia de signo.', `m₂ = ${n(fr(-1, m))}`, `m₂ = ${F('−1', M(m))}`]], ver: `${M(m)}·(${fr(-1, m)}) = −1` };
    },
    vertice({ a, b, c, h, k }) {
      const V = [a * h * h, b * h, c], p = [
        ['Anotás a, b y c', 'a va con x², b va con x y c es el número solo.', `a = ${n(M(a))} &nbsp; b = ${n(M(b))} &nbsp; c = ${n(M(c))}`],
        ['Los ponés en x = −b/(2a)', 'Esa fórmula da la x del vértice, justo en el medio de la parábola.', `x = ${t(F(n(M(-b)), n(M(2 * a))))}`, `x = ${F(`−${par(b)}`, `2·${par(a)}`)}`],
        ['Dividís: ya tenés la x', 'Falta la altura.', `x = ${n(M(h))}`],
        [`Ponés x = ${M(h)} en la parábola`, 'La y del vértice es lo que da la parábola en esa x.', `y = ${t(n(`${M(a)}·${par(h)}²`))}${b ? ` + ${t(n(`${par(b)}·${par(h)}`))}` : ''}${tl(c)}`],
        ['Hacés las cuentas', 'Primero la potencia, después los productos y al final las sumas.', `y = ${n(M(k))}`, suma(V.filter((x, i) => x || !i)) + ' = ' + M(k)],
        ['Juntás x e y', 'El vértice es un punto: lleva las dos.', n(pt(h, k))]];
      return { ini: `y = ${poly([a, b, c], ['x²', 'x', ''])}`, p };
    },
    dominio({ i, a }) {
      const X = xm(a), Y = poly([-1, a], ['x', '']), sig = ['≥', '≠', '≥', '>'][i], res = [`[${M(a)}, +∞)`, `ℝ − {${M(a)}}`, `(−∞, ${M(a)}]`, `(${M(a)}, +∞)`][i];
      const f = [`√(${t(X)})`, `1/(${t(X)})`, `√(${t(Y)})`, `1/√(${t(X)})`][i];
      const why = ['Adentro de una raíz no puede haber un número negativo.', 'No se puede dividir por 0.', 'Adentro de una raíz no puede haber un número negativo.', 'La raíz no puede ser de un negativo, y como está abajo tampoco puede dar 0.'][i];
      const p = [['Buscás qué parte puede fallar y escribís su condición', why, `${n(i === 2 ? (a ? `${t('−x')}${tl(a)}` : t('−x')) : `x${t(tl(-a))}`)} ${sig} 0`]];
      if (i === 2) { p.push(['Sumás x en los dos lados', 'Así la x queda positiva y no hay que dar vuelta el signo.', `${M(a)} ≥ ${n('x')}`]); p.push(['La leés desde la x', `${M(a)} es mayor o igual que x: dicho al revés, x es menor o igual que ${M(a)}.`, `x ≤ ${M(a)}`]) }
      else if (a) p.push([quitar(-a), 'Igual que en una ecuación: lo mismo de los dos lados.', `x ${sig} ${n(M(a))}`]);
      p.push(['Lo escribís como conjunto', ['El corchete indica que el extremo está incluido.', `Sirven todos los números menos ${M(a)}.`, 'El corchete indica que el extremo está incluido.', 'El paréntesis indica que el extremo no está incluido.'][i], n(res)]);
      return { ini: `f(x) = ${f}`, p };
    },
    corte({ m1, b1, m2, b2, x0, y0 }) {
      const D = m1 - m2, E = b2 - b1, p1 = poly([m1, b1], ['x', '']), p = [
        ['Igualás las dos rectas', 'En el punto donde se cortan, las dos tienen la misma y.', `${p1} = ${m2 ? t(term(m2, 'x', true)) + tl(b2) : M(b2)}`]];
      if (m2) p.push([quitarX(m2), `Para tener las x de un solo lado. ${IGUAL}`, `${n(term(D, 'x', true))}${b1 ? t(tl(b1)) : ''} = ${M(b2)}`, `(${suma([m1, -m2])})x${tl(b1)} = ${M(b2)}`]);
      if (b1) p.push([quitar(b1), 'Y los números del otro lado.', `${D === 1 ? 'x' : t(term(D, 'x', true))} = ${n(M(E))}`, `${M(b2)} ${cs2(-b1)} = ${M(E)}`]);
      if (D !== 1) p.push(dividir(D, E));
      p.push([`Ponés x = ${M(x0)} en la recta 1`, 'Te falta la y. Sirve cualquiera de las dos rectas.', `y = ${n(M(y0))}`, `y = ${M(m1)}·${par(x0)}${tl(b1)} = ${M(y0)}`]);
      p.push(['Juntás x e y', 'La respuesta es un punto.', n(pt(x0, y0))]);
      return { ini: dos(`y = ${t(p1)}`, `y = ${t(poly([m2, b2], ['x', '']))}`), p, ver: `En la recta 2: ${M(m2)}·${par(x0)}${tl(b2)} = ${M(y0)}` };
    },
    trozos({ z, t: lim_, c, d }) {
      const lo = z < lim_, k = lo ? c : d, w = lo ? z * z : 2 * z, p = [
        [`Comparás ${M(z)} con ${M(lim_)}`, 'Eso decide cuál de las dos fórmulas toca. Se usa una sola.', `${M(z)} ${lo ? '<' : '≥'} ${M(lim_)} &nbsp; <small>va la ${lo ? 'primera' : 'segunda'}</small>`],
        ['Copiás esa fórmula', 'La otra la dejás de lado.', `f(x) = ${lo ? `${t('x')}²` : `2${t('x')}`}${tl(k)}`],
        [`Cambiás la x por ${par(z)}`, z < 0 ? 'Como es negativo, va entre paréntesis.' : 'En el lugar de la x.', `f(${M(z)}) = ${t(n(lo ? `${par(z)}²` : `2·${par(z)}`))}${tl(k)}`],
        [lo ? 'Resolvés la potencia' : 'Resolvés la multiplicación', 'Va antes que sumar o restar.', `f(${M(z)}) = ${k ? t(n(M(w)) + tl(k)) : n(M(w))}`]];
      if (k) p.push([k > 0 ? 'Sumás' : 'Restás', 'Es lo último que queda.', `f(${M(z)}) = ${n(M(w + k))}`]);
      return { ini: `f(${t(M(z))}) = <small>?</small>`, p };
    },
    // ---------- 7 · trigonometría y circunferencia ----------
    aRad({ d }) {
      const g = gcd(d, 180), p = [['Multiplicás por π/180', '180° es lo mismo que π, así que π/180 vale 1: cambia la unidad y no el ángulo.', t(F(n(`${d}·π`), n(180)))]];
      if (g > 1) p.push([`Simplificás dividiendo arriba y abajo por ${g}`, 'π queda igual: solo se simplifican los números.', n(180 / g === 1 ? radStr(d) : F(radStr(d).split('/')[0], 180 / g)), F(`(${d} : ${g})·π`, `180 : ${g}`)]);
      return { ini: t(`${d}°`), p };
    },
    aGrados({ d }) {
      const g = gcd(d, 180), a = d / g, b = 180 / g, p = [];
      const con = (x, y) => y === 1 ? x : F(x, y), top = a === 1 ? '180°' : `${a}·180°`;
      p.push(['Cambiás π por 180°', 'Son el mismo ángulo: media vuelta.', a === 1 && b === 1 ? n('180°') : b === 1 ? t(`${a}·${n('180°')}`) : F(a === 1 ? t(n('180°')) : t(`${a}·${n('180°')}`), t(b))]);
      if (a > 1 && b > 1) p.push(['Multiplicás arriba', `${a}·180 = ${a * 180}.`, t(F(n(`${a * 180}°`), b))]);
      if (b > 1) p.push([`Dividís por ${b}`, 'Y listo, ya está en grados.', n(`${d}°`)]);
      else if (a > 1) p.push(['Multiplicás', 'Y listo, ya está en grados.', n(`${d}°`)]);
      return { ini: con(`${a === 1 ? '' : a}${t('π')}`, b), p };
    },
    razon({ fn, a, b, c }) {
      const [x, y, X, Y] = { sen: [a, c, 'opuesto', 'hipotenusa'], cos: [b, c, 'adyacente', 'hipotenusa'], tg: [a, b, 'opuesto', 'adyacente'] }[fn], g = gcd(x, y);
      const p = [['Escribís la razón que corresponde', { sen: 'El seno compara el lado de enfrente con el más largo.', cos: 'El coseno compara el lado pegado al ángulo con el más largo.', tg: 'La tangente compara los dos catetos: no usa la hipotenusa.' }[fn], `${fn} α = ${F(t(n(X)), t(n(Y)))}`],
        ['Cambiás cada lado por su medida', `El ${X} mide ${x} y ${Y === 'hipotenusa' ? 'la' : 'el'} ${Y}, ${y}.`, `${fn} α = ${g > 1 ? t(F(n(x), n(y))) : F(n(x), n(y))}`]];
      if (g > 1) p.push([`Simplificás dividiendo arriba y abajo por ${g}`, 'Es la misma fracción, más corta.', `${fn} α = ${n(y / g === 1 ? x / g : F(x / g, y / g))}`]);
      return { ini: `${t(fn)} α = <small>?</small>`, p };
    },
    escalera({ L, alto }) {
      const f = alto ? 'sen 30°' : 'cos 60°', w = alto ? 'altura' : 'distancia', v = alto ? 'h' : 'd';
      return { ini: `<small>escalera ${L} m, ángulo ${alto ? 30 : 60}°, ${w}</small> ${v} = <small>?</small>`, p: [
        [`Elegís la razón que une lo que tenés con lo que buscás: ${alto ? 'seno' : 'coseno'}`, alto ? 'La altura está enfrente del ángulo y la escalera es la hipotenusa.' : 'La distancia está pegada al ángulo y la escalera es la hipotenusa.', `${t(n(f))} = ${F(n(v), n(L))}`],
        [`Cambiás ${f} por su valor`, 'Es uno de los valores notables: 1/2.', `${n(F(1, 2))} = ${F(v, t(L))}`],
        [`Multiplicás los dos lados por ${L}`, `${v} está dividida por ${L}: lo contrario es multiplicar.`, `${n(L / 2)} = ${v}`, `${L}·${F(1, 2)} = ${v}`]], ver: `${F(L / 2, L)} = ${F(1, 2)}` };
    },
    distancia({ x1, y1, x2, y2 }) {
      const X = x2 - x1, Y = y2 - y1, s = X * X + Y * Y;
      return { ini: `<small>de</small> ${pt(x1, y1)} <small>a</small> ${pt(x2, y2)}`, p: [
        ['Restás las x y restás las y', 'Es cuánto te movés para el costado y cuánto para arriba o abajo: los catetos de un triángulo rectángulo.', dos(`Δx = ${n(M(X))}`, `Δy = ${n(M(Y))}`), `${M(x2)} − ${par(x1)} = ${M(X)} &nbsp; ${M(y2)} − ${par(y1)} = ${M(Y)}`],
        ['Los ponés en Pitágoras', 'La distancia es la hipotenusa.', `d = √(${t(n(`${par(X)}²`))} + ${t(n(`${par(Y)}²`))})`],
        ['Resolvés los cuadrados', 'Siempre dan positivo.', `d = √(${t(`${n(X * X)} + ${n(Y * Y)}`)})`],
        ['Sumás adentro de la raíz', 'La raíz no se puede repartir en la suma: primero se suma.', `d = ${t('√' + n(s))}`],
        ['Sacás la raíz', `${Math.sqrt(s)}·${Math.sqrt(s)} = ${s}.`, `d = ${n(Math.sqrt(s))}`]] };
    },
    circunferencia({ h, k, r, F: G, centro }) {
      const cu = (v, x, m = y => y) => v ? `(${x}${m(tl(-v))})²` : `${x}²`, gr = (v, x) => `${x}²${tl(-2 * v, x)}`, p = [];
      let der = -G;
      p.push([G ? `Juntás x con x, y con y, y pasás el ${M(G)} a la derecha` : 'Juntás x con x e y con y', 'Vas a armar un cuadrado con las x y otro con las y.', `${h ? t(gr(h, 'x')) : gr(h, 'x')} + ${k ? t(gr(k, 'y')) : gr(k, 'y')} = ${n(M(der))}`]);
      const paso = (v, x, izq) => { const ant = der; der += v * v; p.push([`Completás el cuadrado de ${x}: sumás ${v * v} en los dos lados`, `La mitad de ${M(-2 * v)} es ${M(-v)}, y ${par(-v)}² = ${v * v}. Con eso, ${gr(v, x)} + ${v * v} es justo (${x}${tl(-v)})².`, izq(), `${M(ant)} + ${v * v} = ${der}`.replace(/= (-\d+)$/, (m, z) => '= ' + M(z))]) };
      if (h) paso(h, 'x', () => `${n(cu(h, 'x'))} + ${k ? t(gr(k, 'y')) : gr(k, 'y')} = ${n(M(der))}`);
      if (k) paso(k, 'y', () => `${cu(h, 'x')} + ${n(cu(k, 'y'))} = ${n(M(der))}`);
      p.push(centro ? ['Leés el centro', 'Son los números de adentro de los paréntesis, con el signo cambiado. Si no hay número, es 0.', n(pt(h, k)), '(x − h)² + (y − k)² = r²']
        : ['Sacás la raíz del número de la derecha', 'Ese número es el radio al cuadrado, no el radio.', `r = ${n(r)}`, `r = √${r * r}`]);
      return { ini: `${poly([1, 1, -2 * h, -2 * k, G], ['x²', 'y²', 'x', 'y', ''])} = 0`, p };
    }
  };
  const cs2 = c => c < 0 ? '− ' + (-c) : '+ ' + c;

  // ---------- piezas para js/resoluciones, donde están los tipos de las otras materias ----------
  const N = x => n(M(x));
  const fq = (a, b) => { const [x, y] = fr(a, b).split('/'); return y ? F(x, y) : x };          // fracción simplificada, dibujada
  const lin = (...L) => `<span class="d-2">${L.map(x => `<span>${x}</span>`).join('')}</span>`; // varios renglones
  const marca = (L, si) => `<span class="d-pares">${L.map(([x, s], i) => `<span${si(i) ? ' class="si"' : ''}>${x} <small>${s}</small></span>`).join('')}</span>`;
  const mat = A => `<span class="mx${A[0].length}">${A.flat().map(x => `<span>${typeof x === 'number' ? M(x) : x}</span>`).join('')}</span>`;
  // último paso de una fracción a/b: simplificar o acomodar el signo; nada si ya está lista
  const simp = (a, b, pre = '') => { const g = gcd(a, b); return g === 1 && b > 1 ? [] : [[g > 1 && Math.abs(b) !== 1 ? 'Simplificás' : 'Acomodás el resultado', [b < 0 ? (a < 0 ? 'Menos dividido menos da más.' : a ? 'El menos se escribe arriba.' : '') : '', a === 0 ? '0 dividido cualquier número da 0.' : g > 1 ? `Dividís arriba y abajo por ${g}.` : ''].filter(Boolean).join(' ') || 'Dividir por 1 no cambia nada.', pre + n(fq(a, b))]] };
  // problemas de fórmula: datos, lo que buscás, fórmula, por qué, reemplazo (y renglones intermedios [qué, por qué, cómo queda]), resultado, unidad
  const fm = (d, b, f, pq, s, r, u = '', c = '', ver) => {
    const [s0, ...med] = [].concat(s.length && Array.isArray(s) ? s : [s]), ult = med.length ? med[med.length - 1][2] : s0, U = u ? ` <small>${u}</small>` : '';
    return { ini: `<small>${d}</small><br>${t(b)} = <small>?</small>`, p: [['Elegís la fórmula', pq, `${b} = ${t(f)}`], ['Cambiás cada letra por su número', 'Los datos salen del enunciado.', `${b} = ${med.length ? t(n(s0)) : n(s0)}`],
      ...med.map(([q, p, e], i) => [q, p, `${b} = ${n(e)}`]), ['Hacés la cuenta', c || (u ? `El resultado queda en ${u}.` : 'Es lo único que falta.'), `${b} = ${N(r)}${U}`, `${ult} = ${M(r)}`]], ver };
  };

  const rz = q => q?.r || q?.an?.r;
  const datos = q => { const r = rz(q); return r && T[r[0]] ? T[r[0]](r[1], q.ok) : null };
  function html(q) {
    const D = datos(q); if (!D) return '';
    const N = D.p.length;
    return `<div class="des" data-i="0" data-n="${N}"><div class="d-top"><p class="d-tt">Cómo se resuelve</p><p class="small d-cu" aria-live="polite">${N} pasos</p></div>`
      + `<div class="d-ba"><i></i></div>`
      + `<ol class="d-l"><li class="d-ini"><p class="d-et">Así empieza</p><div class="d-ec">${D.ini}</div></li>`
      + D.p.map(([que, por, ec, cu], i) => `<li hidden><div class="d-op"><span class="d-nu">${i + 1}</span><div><b>${que}</b><p>${por}</p>${cu ? `<div class="d-cta">${cu}</div>` : ''}</div></div>`
        + `<p class="d-et">${i === N - 1 ? 'Así termina' : 'Te queda'}</p><div class="d-ec">${ec}</div></li>`).join('')
      + `</ol><div class="d-fin" hidden><p>Respuesta: <b>${q.ok}</b></p>${D.ver ? `<p class="d-ver"><b>Comprobás:</b> ${D.ver}</p>` : ''}</div>`
      + `<p class="d-ley"><span><i class="k-t"></i>lo que vas a tocar</span><span><i class="k-n"></i>lo que cambió</span></p>`
      + `<div class="d-bt"><button type="button" class="pill" data-d="-1" disabled>Atrás</button><button type="button" class="go" data-d="1">Primer paso</button><button type="button" class="d-todo" data-d="t">Ver todo</button></div></div>`;
  }
  function ir(el, i) {
    const N = +el.dataset.n; i = Math.max(0, Math.min(N, i)); el.dataset.i = i;
    const L = [...el.querySelectorAll('.d-l>li')];
    L.forEach((li, j) => { li.hidden = j > i; li.classList.toggle('act', j === i) });
    const fin = i === N, [at, sg, td] = el.querySelectorAll('.d-bt button');
    el.querySelector('.d-fin').hidden = !fin; at.disabled = !i; td.hidden = fin;
    sg.textContent = fin ? 'Desde el principio' : i ? 'Siguiente' : 'Primer paso'; sg.dataset.d = fin ? '0' : '1';
    el.querySelector('.d-cu').textContent = i ? `Paso ${i} de ${N}` : `${N} pasos`;
    el.querySelector('.d-ba i').style.width = i / N * 100 + '%';
    return L[i];
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('.d-bt button'); if (!b) return;
    const el = b.closest('.des'), d = b.dataset.d, i = +el.dataset.i;
    const li = ir(el, d === 't' ? +el.dataset.n : d === '0' ? 0 : i + +d);
    if (d !== '0') el.dispatchEvent(new CustomEvent('desarmar', { bubbles: true }));
    const suave = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    (d === '1' || d === '-1' ? el.querySelector('.d-bt') : li).scrollIntoView({ behavior: suave, block: 'nearest' });
  });
  FQ.des = { tipos: T, datos, html, ok: q => !!T[rz(q)?.[0]], rz };
  // cada archivo de js/resoluciones suma sus tipos: FQ.resolver(piezas => ({ tipo: (números, respuesta) => ({ ini, p, ver, e }) }))
  // e (opcional): valores de las letras con los que el test comprueba cada renglón.
  FQ.resolver = f => { for (const [k, v] of Object.entries(f({ t, n, N, F, fq, tl, dos, lin, marca, mat, simp, fm, quitar, dividir }))) { if (T[k]) throw new Error('tipo de resolución repetido: ' + k); T[k] = v } };
})();
