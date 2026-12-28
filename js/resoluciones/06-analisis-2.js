// Física Quest UNC · Resolución paso a paso de Análisis Matemático II (cómo se escribe un tipo: js/resolucion.js).
FQ.resolver(({ t, n, N, F, fq, tl, lin, marca, simp }) => {
  const LI = lim('n→∞'), kv = (k, v) => k === 1 ? v : k === -1 ? '−' + v : M(k) + v, e = x => `e${sup(x)}`;
  const INF = ['Cambiás el infinito por un número c que crece', 'No se puede reemplazar por infinito: calculás hasta c y después lo hacés crecer.'];
  const F3 = (al, be, ga, x) => { const L = [[al, `·${par(x)}³`], [be, `·${par(x)}²`], [ga, `·${par(x)}`]].filter(y => y[0]); return L.map(([k, v], i) => (i ? (k < 0 ? ' − ' : ' + ') + Math.abs(k) : M(k)) + v).join('') || '0' };
  return {
    // ---------- 1 · integrales ----------
    barrow({ al, be, ga, a, b }) {
      const f = x => al * x ** 3 + be * x * x + ga * x, P0 = poly([al, be, ga], ['x³', 'x²', 'x']);
      return { ini: `${I(a, b)} (${t(poly([3 * al, 2 * be, ga], ['x²', 'x', '']))}) dx`, p: [
        ['Buscás una primitiva', 'Una función que al derivarla dé lo de adentro: a cada exponente le sumás 1 y dividís por el nuevo.', `F(x) = ${n(P0)}`],
        [`La calculás en ${M(b)}`, 'Es el límite de arriba.', `F(${M(b)}) = ${N(f(b))}`, `${F3(al, be, ga, b)} = ${M(f(b))}`], [`La calculás en ${M(a)}`, 'Es el límite de abajo.', `F(${M(a)}) = ${N(f(a))}`, `${F3(al, be, ga, a)} = ${M(f(a))}`],
        ['Restás: arriba menos abajo', f(a) < 0 ? 'Regla de Barrow. Restar un negativo es sumar.' : 'Regla de Barrow, en ese orden.', N(f(b) - f(a)), `${M(f(b))} − ${par(f(a))} = ${M(f(b) - f(a))}`]] };
    },
    tfc({ c, k }) {
      const u = k * k + c;
      return { ini: `F(x) = ${I(0, 'x²')} (${poly([1, c], ['t', ''])}) dt`, p: [
        ['Cambiás t por el límite de arriba', 'Derivar una integral devuelve la función de adentro (teorema fundamental).', `${n(`(x²${tl(c)})`)}·<small>?</small>`], ['Multiplicás por la derivada de ese límite', 'El límite es x², no x: por la cadena hay que multiplicar por 2x.', `F′(x) = (x²${tl(c)})·${n('2x')}`],
        [`Cambiás x por ${M(k)}`, 'Recién ahora.', `F′(${M(k)}) = ${t(`${N(u).replace(/−\d+/, m => `(${m})`)}·${n(par(2 * k))}`)}`, `${par(k)}²${tl(c)} = ${M(u)} &nbsp; 2·${par(k)} = ${M(2 * k)}`], ['Multiplicás', 'Es el resultado.', `F′(${M(k)}) = ${N(u * 2 * k)}`, `${M(u)}·${par(2 * k)} = ${M(u * 2 * k)}`]] };
    },
    area({ k }) {
      const c = k ** 3;
      return { ini: `y = ${t('x²')} &nbsp; y = ${t(kv(k, 'x'))}`, p: [
        ['Buscás dónde se cortan', `Igualás x² = ${kv(k, 'x')}. Da 0 en x = 0 y en x = ${k}: son los límites.`, `x = ${n(0)} &nbsp; x = ${n(k)}`], ['Mirás cuál va arriba', `Entre 0 y ${k}, la recta está por encima. Integrás la de arriba menos la de abajo.`, `${I(0, k)} (${t(n(`${kv(k, 'x')} − x²`))}) dx`],
        ['Buscás la primitiva', 'A cada exponente le sumás 1 y dividís por el nuevo.', `${n(F(kv(k, 'x²'), 2))} − ${n(F('x³', 3))}`], [`Cambiás x por ${k}`, 'En 0 da todo 0.', `${t(`${n(F(c, 2))} − ${n(F(c, 3))}`)}`], ['Restás las fracciones', 'Con denominador común 6.', F(n(c), 6), `${3 * c}/6 − ${2 * c}/6 = ${c}/6`], ...simp(c, 6)] };
    },
    intProp({ a, b, c }) {
      return { ini: `${I(a, b)} f(x) dx = ${t(M(c))}`, p: [
        ['Sacás el 3 afuera', 'Un número que multiplica sale de la integral.', `${n('3')}·${t(I(b, a))} f(x) dx`], ['Das vuelta los límites', 'Están al revés que en el dato. Al darlos vuelta cambia el signo.', `3·(${n('−')}${I(a, b)} f(x) dx)`], ['Ponés el número que conocés', 'Ahora sí es la misma integral.', t(`3·(−${N(c).replace(/−\d+/, m => `(${m})`)})`)], ['Hacés la cuenta', 'Con los signos.', N(-3 * c), `3·(−${par(c)}) = ${M(-3 * c)}`]] };
    },
    impar: () => ({ ini: `${I(-2, 2)} ${t('x³')} dx`, p: [['Buscás la primitiva', 'Al exponente le sumás 1 y dividís por el nuevo.', n(F('x⁴', 4))], ['La calculás en los dos límites', 'Con exponente par, −2 da lo mismo que 2.', lin(`<small>en 2:</small> ${n(4)}`, `<small>en −2:</small> ${n(4)}`), '2⁴/4 = 4 &nbsp; (−2)⁴/4 = 4'], ['Restás', 'Lo que hay abajo del eje se cancela con lo que hay arriba.', n(0), '4 − 4 = 0']] }),
    // ---------- 2 · logaritmo y exponencial ----------
    derLn({ a, b, x0 }) {
      const u = a * x0 + b, U = poly([a, b], ['x', '']);
      return { ini: `f(x) = ln(${t(U)})`, p: [['Usás la derivada del logaritmo', 'La derivada de ln u es u′ sobre u: lo de adentro derivado, dividido lo de adentro.', `f′(x) = ${F(n(M(a)), n(U))}`], [`Cambiás x por ${M(x0)}`, 'Solo hay x abajo.', `f′(${M(x0)}) = ${F(M(a), n(u))}`, `${M(a)}·${par(x0)}${tl(b)} = ${u}`], ...simp(a, u, `f′(${M(x0)}) = `)] };
    },
    duplica({ y0, k, T, T1 }) {
      return { ini: `<small>empieza en</small> ${t(y0)} &nbsp; <small>se duplica cada</small> ${t(T)}`, p: [['Contás cuántas veces se duplica', `Dividís el tiempo total por lo que tarda cada duplicación.`, `<small>veces:</small> ${n(k)}`, `${T1} : ${T} = ${k}`], ['Multiplicás por 2 esa cantidad de veces', `No es ${y0} por 2 por ${k}: cada vez se duplica lo que ya había.`, t(`${y0}·${n('2' + sup(k))}`)], ['Hacés la cuenta', 'Primero la potencia.', n(y0 * 2 ** k), `2${sup(k)} = ${2 ** k} &nbsp; ${y0}·${2 ** k} = ${y0 * 2 ** k}`]] };
    },
    expSuma: ({ a, b }) => ({ ini: e(t(`ln ${a} + ln ${b}`)), p: [['Separás la suma del exponente', 'Sumar exponentes es multiplicar potencias.', `${t(n(e(`ln ${a}`)))}·${t(n(e(`ln ${b}`)))}`], ['Cancelás e con ln', 'Son inversos: uno deshace al otro.', t(`${n(a)}·${n(b)}`)], ['Multiplicás', 'No se suman: es lo que más se confunde.', n(a * b), `${a}·${b} = ${a * b}`]] }),
    lnProducto: ({ a, b }) => ({ ini: `ln(${t(`${e(a)}·${e(b)}`)})`, p: [['Juntás las potencias', 'Misma base que se multiplica: sumás los exponentes.', `ln(${e(t(n(`${a} + ${b}`)))})`], ['Sumás', 'Los exponentes.', `${t('ln')}(${t('e')}${sup(n(a + b))})`, `${a} + ${b} = ${a + b}`], ['Cancelás ln con e', 'Son inversos: queda el exponente.', n(a + b)]] }),
    lnCero: ({ a }) => ({ ini: `${t('ln')}(x − ${a}) = 0`, p: [['Sacás el logaritmo', 'El logaritmo vale 0 solo cuando lo de adentro es 1, porque e⁰ = 1.', `x${t(` − ${a}`)} = ${n(1)}`], [`Sumás ${a} en los dos lados`, 'La x queda sola.', `x = ${n(a + 1)}`, `1 + ${a} = ${a + 1}`]], ver: `ln(${a + 1} − ${a}) = ln 1, que es 0`, e: [{ x: a + 1 }] }),
    edo({ k, c }, ok) {
      return { ini: `y′ = ${t(M(k))}·y &nbsp; y(0) = ${t(c)}`, p: [['Reconocés la forma', 'La derivada es la misma función por un número. Eso lo cumple la exponencial.', `y = C·${e(t('k') + 'x')}`], ['Ponés el número que acompaña a la y', 'Va en el exponente, con su signo.', `y = ${t('C')}·${e(n(kv(k, 'x')))}`], ['Usás el dato: en x = 0 vale ' + c, 'e elevado a la 0 es 1, así que queda solo la C.', `${n(c)} = C·1`], ['Escribís la solución', 'Con los dos números en su lugar.', n(ok)]] };
    },
    hiperbolica: (_d, ok) => ({ ini: lin('cosh x = (eˣ + e⁻ˣ)/2', 'senh x = (eˣ − e⁻ˣ)/2'), p: [['Elevás cosh al cuadrado', 'El doble producto es 2·eˣ·e⁻ˣ = 2.', `cosh²x = ${n('(e²ˣ + 2 + e⁻²ˣ)/4')}`], ['Elevás senh al cuadrado', 'Igual, pero el del medio resta.', `senh²x = ${n('(e²ˣ − 2 + e⁻²ˣ)/4')}`], ['Los restás', 'Las exponenciales se cancelan. Queda 2 − (−2).', t(n(F(4, 4))), '2 − (−2) = 4'], ['Hacés la cuenta', 'La diferencia siempre da 1.', n(ok), '4 : 4 = 1']] }),
    derSenh: (_d, ok) => ({ ini: `senh x = ${F(`${t('eˣ')} − ${t('e⁻ˣ')}`, 2)}`, p: [['Derivás eˣ', 'Queda igual.', `eˣ → ${n('eˣ')}`], ['Derivás e⁻ˣ', 'Por la cadena sale un menos.', `e⁻ˣ → ${n('−e⁻ˣ')}`], ['Lo ponés todo junto', 'Menos por menos da más.', F(`eˣ ${n('+')} e⁻ˣ`, 2)], ['Reconocés la función', 'Es justo el coseno hiperbólico, sin ningún menos.', n(ok)]] }),
    derExpA: (_d, ok) => ({ ini: t('aˣ'), p: [['La escribís con base e', 'Porque a es e elevado a ln a.', n('e^(x·ln a)')], ['Derivás con la regla de la cadena', 'La exponencial queda igual y se multiplica por la derivada del exponente, que es ln a.', `${t('e^(x·ln a)')}·${n('ln a')}`], ['Volvés a escribir aˣ', 'Es lo mismo que al principio.', n(ok)]] }),
    // ---------- 3 · técnicas de integración ----------
    fracSimples({ a, b, m, k }) {
      const Na = m * a + k, Nb = m * b + k, P0 = poly([m, k], ['x', '']), xa = `(${xm(a)})`, xb = `(${xm(b)})`, su = x => `${M(m)}·${par(x)}${tl(k)}`;
      const fin = (L, x, y) => fr(x, y).replace(/^/, L + ' = ');
      return { ini: `${F(P0, xa + xb)} = ${F(t('A'), xm(a))} + ${F(t('B'), xm(b))}`, p: [
        [`Multiplicás todo por ${xa}${xb}`, 'Desaparecen las fracciones.', `${P0} = A·${t(xb)} + B·${t(xa)}`],
        [`Ponés x = ${M(a)}`, 'Elegís el número que hace 0 al paréntesis de la B: así queda solo la A.', `${N(Na)} = A·${n(par(a - b))}`, `${su(a)} = ${M(Na)} &nbsp; ${M(a)}${tl(-b) || ' − 0'} = ${M(a - b)}`], ['Despejás A', 'Pasa dividiendo.', `A = ${n(fq(Na, a - b))}`, `${M(Na)} : ${par(a - b)} = ${fr(Na, a - b)}`],
        [`Ponés x = ${M(b)}`, 'Ahora se anula el de la A y queda solo la B.', `${N(Nb)} = B·${n(par(b - a))}`, `${su(b)} = ${M(Nb)} &nbsp; ${M(b)}${tl(-a) || ' − 0'} = ${M(b - a)}`], ['Despejás B', 'Ya tenés las dos.', n(`${fin('A', Na, a - b)}, ${fin('B', Nb, b - a)}`), `${M(Nb)} : ${par(b - a)} = ${fr(Nb, b - a)}`]], e: [{ x: a, A: Na / (a - b), B: Nb / (b - a) }, { x: b, A: Na / (a - b), B: Nb / (b - a) }, { x: a + b + 9.5, A: Na / (a - b), B: Nb / (b - a) }] };
    },
    sustitucion({ m, c }) {
      const h = m * m + c, d = h * h - c * c;
      return { ini: `${I(0, m)} ${t('2x')}·(${t(`x² + ${c}`)}) dx`, p: [
        ['Elegís u y la derivás', `Sirve porque la derivada de x² + ${c} es 2x, y está ahí multiplicando.`, `u = ${n(`x² + ${c}`)} &nbsp; du = ${n('2x dx')}`], ['Cambiás también los límites', 'Los de antes eran valores de x: hay que pasarlos a u.', `${I(c, h)} ${t(n('u du'))}`, `0² + ${c} = ${c} &nbsp; ${m}² + ${c} = ${h}`], ['Buscás la primitiva', 'Al exponente le sumás 1 y dividís por el nuevo.', n(F('u²', 2))],
        ['Restás: arriba menos abajo', 'Regla de Barrow.', F(n(`${h * h} − ${c * c}`), 2), `${h}² = ${h * h} &nbsp; ${c}² = ${c * c}`], ['Hacés la resta', 'Todo sobre 2.', F(n(d), 2), `${h * h} − ${c * c} = ${d}`], ...simp(d, 2)] };
    },
    porPartes({ j }, ok) {
      const D = [['x·eˣ', 'x', 'eˣ dx', 'dx', 'eˣ', 'La x se simplifica al derivarla y eˣ se integra fácil.', 'x·eˣ − ∫ eˣ dx', 'x·eˣ − eˣ', 'Sacás eˣ de factor común.'], ['ln x', 'ln x', 'dx', '(1/x) dx', 'x', 'No sabés integrar ln x, pero sí derivarlo.', 'x·ln x − ∫ x·(1/x) dx', 'x·ln x − ∫ 1 dx', 'x por 1/x es 1, y la integral de 1 es x.'], ['x·sen x', 'x', 'sen x dx', 'dx', '−cos x', 'La x se simplifica al derivarla.', '−x·cos x + ∫ cos x dx', '−x·cos x + sen x', 'La integral del coseno es el seno. Lo escribís primero.']][j];
      return { ini: `∫ ${t(D[0])} dx`, p: [['Elegís u y dv', D[5], `u = ${n(D[1])} &nbsp; dv = ${n(D[2])}`], ['Derivás u e integrás dv', 'Son las otras dos piezas de la fórmula.', `du = ${n(D[3])} &nbsp; v = ${n(D[4])}`], ['Usás la fórmula: u·v − ∫ v du', 'La integral nueva es más fácil que la de antes.', D[6]], ['Resolvés la integral que quedó', j === 1 ? 'x por 1/x es 1.' : 'Es una de las conocidas.', n(D[7])], ['Acomodás', D[8], n(ok)]] };
    },
    sustPrim({ j }, ok) {
      const D = [['2x·cos(x²)', 'x²', '2x dx', 'cos u du', 'sen u', 'La derivada de x² es 2x, y está multiplicando.'], ['sen x / cos x', 'cos x', '−sen x dx', '−(1/u) du', '−ln|u|', 'Escribís tg x como cociente. La derivada de lo de abajo es casi lo de arriba: falta un menos.']][j];
      return { ini: `∫ ${t(D[0])} dx`, p: [['Elegís u', D[5], `u = ${n(D[1])} &nbsp; du = ${n(D[2])}`], ['Cambiás todo a u', 'No tiene que quedar ninguna x.', `∫ ${t(n(D[3]))}`], ['Integrás', 'Es una de las conocidas.', n(D[4])], ['Volvés a x', 'Cambiás u por lo que era.', n(ok)]] };
    },
    primArctg: (_d, ok) => ({ ini: `∫ ${F(1, t('1 + x²'))} dx`, p: [['Buscás una función con esa derivada', 'No sale con sustitución: arriba no está el 2x que haría falta.', `<small>¿</small>f′(x) = 1/(1 + x²)<small>?</small>`], ['Probás con arctg x', 'Si y = arctg x, entonces tg y = x. Derivando, y′ = cos²y.', `y′ = ${n('cos²y')}`], ['Lo escribís con x', 'cos²y es 1/(1 + tg²y), y tg y es x. Da justo lo de adentro de la integral.', `y′ = ${n('1/(1 + x²)')}`], ['Escribís la primitiva', 'Conviene recordarla.', n(ok)]] }),
    primInversa({ a, b }, ok) {
      const k = fq(1, a - b), xa = xm(a), xb = xm(b);
      return { ini: `∫ ${F(1, t(`(${xa})(${xb})`))} dx`, p: [
        ['Separás en dos fracciones', 'Con dos números que hay que encontrar.', `${F(t('A'), xa)} + ${F(t('B'), xb)}`], [`Buscás A: tapás (${xa}) y ponés x = ${M(a)}`, 'En lo que queda.', `A = ${n(k)}`, `1 : (${M(a)}${tl(-b) || ' − 0'}) = ${fr(1, a - b)}`], [`Buscás B: tapás (${xb}) y ponés x = ${M(b)}`, 'Da lo mismo con el signo cambiado.', `B = ${n(fq(1, b - a))}`, `1 : (${M(b)}${tl(-a) || ' − 0'}) = ${fr(1, b - a)}`],
        ['Integrás cada una', `La integral de 1/(x − algo) es el logaritmo. Sacás ${fr(1, a - b)} de factor común.`, `${k}·(${n(`ln|${xa}|`)} − ${n(`ln|${xb}|`)})`], ['Juntás los logaritmos', 'Una resta de logaritmos es el logaritmo del cociente.', n(ok)]] };
    },
    // ---------- 4 · impropias ----------
    impropia({ j }, ok) {
      const D = [['1/x²', 1, 0, '−1/x', '−1/c + 1', '1/c se achica hasta 0 y queda el 1.'], ['1/x³', 1, 0, '−1/(2x²)', '−1/(2c²) + 1/2', '1/(2c²) se achica hasta 0 y queda 1/2.'], ['1/x', 1, 0, 'ln x', 'ln c − ln 1', 'ln 1 es 0, pero ln c crece sin parar, aunque sea despacio.'], ['1/√x', 1, 0, '2√x', '2√c − 2', '√c crece sin parar.'], ['1/√x', 0, 1, '2√x', '2 − 2√c', '√c se achica hasta 0 y queda el 2.'], ['1/x²', 0, 1, '−1/x', '−1 + 1/c', 'Dividir 1 por algo cada vez más chico crece sin parar.'], ['1/x^(3/2)', 1, 0, '−2/√x', '−2/√c + 2', '2/√c se achica hasta 0 y queda el 2.'], [e('−2x'), 0, 0, `−${e('−2x')}/2`, `−${e('−2c')}/2 + 1/2`, 'La exponencial con exponente negativo se achica hasta 0. Queda 1/2, porque e⁰ = 1.'], [e('−x'), 0, 0, `−${e('−x')}`, `−${e('−c')} + 1`, 'La exponencial con exponente negativo se achica hasta 0. Queda 1, porque e⁰ = 1.'], ['1/(1 + x²)', 0, 0, 'arctg x', 'arctg c − arctg 0', 'arctg 0 es 0, y arctg c se acerca a π/2, su techo.']][j];
      const cero = D[2] === 1;
      return { ini: cero ? `${I(t(0), 1)} ${D[0]} dx` : `${I(D[1], t('∞'))} ${D[0]} dx`, p: [cero ? ['Cambiás el 0 por un número c que se achica', 'En 0 la función explota: calculás desde c y después lo acercás a 0.', `${I('c', 1)} ${D[0]} dx`] : [...INF, `${I(D[1], 'c')} ${D[0]} dx`], ['Buscás la primitiva', 'La función que al derivarla da lo de adentro.', n(D[3])], ['Restás: arriba menos abajo', 'Regla de Barrow.', t(n(D[4]))], [cero ? 'Acercás c a 0' : 'Hacés crecer c', D[5] + (ok === 'Diverge' ? ' No hay un número: diverge.' : ''), n(ok)]] };
    },
    impExp({ k }) {
      const q = k === 1 ? '' : k;
      return { ini: `${I(0, t('∞'))} ${e(`−${q}x`)} dx`, p: [[...INF, `${I(0, 'c')} ${e(`−${q}x`)} dx`], ['Buscás la primitiva', `Al derivar e${sup(`−${q}x`)} sale un −${k} multiplicando: lo compensás dividiendo.`, n(F(`−${e(`−${q}x`)}`, k))], ['Restás: arriba menos abajo', 'En 0 la exponencial vale 1.', `${t(F(`−${e(`−${q}c`)}`, k))} + ${n(F(1, k))}`], ['Hacés crecer c', 'La exponencial con exponente negativo se achica hasta 0.', n(fq(1, k))]] };
    },
    impP({ cero }, ok) {
      return { ini: cero ? `${I(0, 1)} 1/x${sup(t('p'))} dx` : `${I(1, '∞')} 1/x${sup(t('p'))} dx`, p: [['Buscás la primitiva', 'Al exponente −p le sumás 1 y dividís por eso. Vale si p no es 1.', F(n(`x${sup(t('1 − p'))}`), n('1 − p'))], [cero ? 'Mirás qué pasa cerca de 0' : 'Mirás qué pasa cuando x crece', cero ? 'Si 1 − p es positivo, la potencia se achica hasta 0 y converge. Si es negativo, explota.' : 'Si 1 − p es negativo, la potencia se achica hasta 0 y converge. Si es positivo, crece sin parar.', cero ? n('1 − p > 0') : n('1 − p < 0')], ['Mirás el caso p = 1', 'Ahí la primitiva es ln x, que no tiene límite: no converge.', '<small>p = 1 no entra</small>'], ['Despejás p', 'Esa es la condición.', n(ok)]] };
    },
    compara({ j }, ok) {
      const D = [['sen²x/x²', 'Lo de arriba es un seno al cuadrado: está siempre entre 0 y 1.', '0 ≤ sen²x ≤ 1', 'Dividís por x²', 'Queda más chica que una función conocida.', 'sen²x/x² ≤ 1/x²', 'La de arriba converge (p = 2, mayor que 1). La más chica también.'], ['1/(x + √x)', 'Cuando x es enorme, √x es muy chico al lado de x.', 'x + √x ≈ x', 'La comparás con 1/x', 'El cociente entre las dos tiende a 1: se comportan igual.', 'x/(x + √x) → 1', 'La de 1/x diverge (p = 1). Entonces esta también.']][j];
      return { ini: `${I(1, '∞')} ${t(D[0])} dx`, p: [['Mirás qué manda cuando x es grande', D[1], n(D[2])], [D[3], D[4], n(D[5])], ['Usás la que ya conocés', D[6], n(ok)]] };
    },
    // ---------- 5 · Taylor ----------
    taylorCoef({ f, k }, ok) {
      const D = { 'eˣ': ['Todas las derivadas de eˣ son eˣ, y en 0 valen 1.', () => 1], 'e²ˣ': ['Cada vez que derivás sale otro 2 multiplicando. En 0, la exponencial vale 1.', k => 2 ** k], 'sen x': ['Las derivadas se repiten cada 4: cos x, −sen x, −cos x, sen x. En 0 valen 1, 0, −1, 0.', k => [0, 1, 0, -1][k % 4]], 'cos x': ['Las derivadas se repiten cada 4: −sen x, −cos x, sen x, cos x. En 0 valen 0, −1, 0, 1.', k => [1, 0, -1, 0][k % 4]],
        'ln(1 + x)': ['La primera es 1/(1 + x). Después, cada derivada multiplica por −1, por −2, por −3…', k => (k % 2 ? 1 : -1) * fact(k - 1)], '1/(1 − x)': [`Las derivadas en 0 valen 1, 2, 6, 24…: son los factoriales.`, k => fact(k)], '1/(1 + x)': ['Las derivadas en 0 son los factoriales, alternando el signo.', k => (k % 2 ? -1 : 1) * fact(k)] }[f], d = D[1](k);
      return { ini: `${f} &nbsp; <small>coeficiente de</small> x${sup(t(k))}`, p: [['Escribís la fórmula del coeficiente', `La derivada número ${k} en 0, dividida ${k}!.`, F(t(`f${sup(`(${k})`)}(0)`), t(`${k}!`))], [`Calculás la derivada número ${k} en 0`, D[0], F(N(d), `${k}!`)], [`Calculás ${k}!`, k > 1 ? 'Multiplicás desde 1 hasta ese número.' : 'Es 1.', F(M(d), n(fact(k))), `${Array.from({ length: k }, (x, i) => i + 1).join('·')} = ${fact(k)}`], ...simp(d, fact(k))] };
    },
    ordenDer({ k, s }, ok) {
      return { ini: `<small>primera derivada que no da 0: la número</small> ${t(k)}<small>, y es</small> ${t(s > 0 ? 'positiva' : 'negativa')}`, p: [['Escribís cómo se ve f cerca de c', `Como las anteriores valen 0, queda un solo término: f se parece a ${s > 0 ? '' : '−'}(x − c)${sup(k)}.`, `f(c) ${s > 0 ? '+' : '−'} ${n(`(x − c)${sup(k)}`)}`], [`Mirás si ${k} es par o impar`, k % 2 ? 'Es impar: de un lado de c da positivo y del otro negativo.' : 'Es par: da positivo de los dos lados de c.', n(k % 2 ? 'impar' : 'par')], ['Mirás qué forma tiene', k % 2 ? 'De un lado sube y del otro baja: no hay ni cima ni valle.' : s > 0 ? 'Con signo más, a los dos lados f vale más que en c: es un valle.' : 'Con signo menos, a los dos lados f vale menos que en c: es una cima.', n(ok)]] };
    },
    taylorPot({ a, b, c }, ok) {
      const p0 = a * a + b * a + c, p1 = 2 * a + b, x = par(a);
      return { ini: `p(x) = ${poly([1, b, c], ['x²', 'x', ''])}`, p: [[`Calculás p(${M(a)})`, 'Es el número solo.', N(p0), `${x}²${b ? ` ${b < 0 ? '−' : '+'} ${Math.abs(b)}·${x}` : ''}${tl(c)} = ${M(p0)}`], [`Derivás y calculás p′(${M(a)})`, `p′(x) = ${poly([2, b], ['x', ''])}. Es lo que acompaña a (${xm(a)}).`, N(p1), `2·${x}${tl(b)} = ${M(p1)}`], ['Derivás otra vez y dividís por 2!', `p″ vale siempre 2. Es lo que acompaña a (${xm(a)})².`, n(1), '2 : 2 = 1'], ['Armás el polinomio', 'Cada número con su potencia. Si alguno es 0, ese término no aparece.', n(ok)]] };
    },
    taylorProd: (_d, ok) => ({ ini: `${t('eˣ')}·${t('sen x')}`, p: [['Escribís los dos desarrollos hasta x³', 'Son los que conviene recordar.', `(1 + x + ${F('x²', 2)} + …)·(x − ${F('x³', 6)} + …)`], ['Buscás el término con x y el término con x²', '1·x da x. Y x·x da x².', n('x + x²')], ['Buscás los que dan x³', 'x²/2 por x, y 1 por −x³/6. Todo lo que pase de x³ no se escribe.', t(`(${n('1/2 − 1/6')})x³`), '1/2 − 1/6 = 1/3'], ['Juntás todo', 'Ese es el polinomio de orden 3.', n(ok)]] }),
    taylorNum: (_d, ok) => ({ ini: e(t('0,1')), p: [['Escribís el polinomio de orden 2 de eˣ', 'El número que buscás es eˣ con x = 0,1.', `1 + ${t('x')} + ${F(t('x') + '²', 2)}`], ['Cambiás x por 0,1', 'Una suma simple en vez de una exponencial.', `1 + 0,1 + ${t(F(n('0,1') + '²', 2))}`], ['Resolvés el último término', 'Es una corrección chiquita.', t(`1 + 0,1 + ${n('0,005')}`), '0,1² = 0,01 &nbsp; 0,01/2 = 0,005'], ['Sumás', 'El valor real es 1,10517…: muy cerca.', n(ok), '1 + 0,1 + 0,005 = 1,105']] }),
    // ---------- 6 · series ----------
    geometrica({ p: a, q, cero }) {
      const r = fr(a, q), R = a < 0 ? `(${r})` : r;
      return { ini: `Σ (${t(r)})ⁿ <small>desde n = ${cero ? 0 : 1}</small>`, p: [['Reconocés la razón', `Cada término es el anterior por ${r}. Como está entre −1 y 1, la suma da un número.`, `r = ${n(r)}`], ['Elegís la fórmula', cero ? 'Empieza en n = 0: el primer término es 1.' : 'Empieza en n = 1: el primer término es r, por eso va r arriba.', F(cero ? 1 : t('r'), `1 − ${t('r')}`)], ['Restás abajo', a < 0 ? 'Restar un negativo es sumar.' : 'Escribís el 1 con el mismo denominador.', F(cero ? 1 : r, n(fr(q - a, q))), `1 − ${R} = ${fr(q - a, q)}`], ['Dividís las fracciones', 'Dividir por una fracción es multiplicar por ella dada vuelta.', F(N(cero ? q : a), n(q - a))], ...simp(cero ? q : a, q - a)] };
    },
    convergencia({ w, ops, ok }) {
      const D = { 'Σ 1/n²': 'Es 1/nᵖ con p = 2, mayor que 1: converge.', 'Σ 1/n^(3/2)': 'Es 1/nᵖ con p = 3/2, mayor que 1: converge.', 'Σ (−1)ⁿ/n': 'Alterna el signo y los términos se achican hasta 0: converge (Leibniz).', 'Σ 1/2ⁿ': 'Es geométrica con razón 1/2, menor que 1: converge.', 'Σ n/3ⁿ': 'El cociente entre un término y el anterior tiende a 1/3, menor que 1: converge.', 'Σ 1/n!': 'El cociente entre un término y el anterior tiende a 0: converge.', 'Σ sen(n)/n²': 'Sin el signo, es más chica que 1/n², que converge: converge.', 'Σ 1/(n² + 1)': 'Es más chica que 1/n², que converge: converge.',
        'Σ 1/n': 'Es 1/nᵖ con p = 1: diverge. Es la armónica.', 'Σ 1/√n': 'Es 1/nᵖ con p = 1/2, que no es mayor que 1: diverge.', 'Σ n/(n + 1)': 'El término tiende a 1, no a 0: diverge.', 'Σ (−1)ⁿ': 'El término salta entre −1 y 1, no tiende a 0: diverge.', 'Σ 2ⁿ/n²': 'El término crece sin parar: diverge.', 'Σ 1/ln n': 'Es más grande que 1/n, que diverge: diverge.', 'Σ cos(1/n)': 'El término tiende a cos 0 = 1, no a 0: diverge.', 'Σ 1/(2n + 1)': 'Se comporta como la mitad de 1/n: diverge.' };
      return { ini: `<small>buscás la que</small> ${t(w ? 'converge' : 'diverge')}`, p: [['Primero mirás si el término tiende a 0', 'Si no tiende a 0, diverge seguro. Si tiende a 0, todavía hay que compararla con una conocida.', 'aₙ → 0 <small>?</small>'], ...ops.filter(o => o !== ok).map(o => [`Mirás ${o}`, D[o], `<small>${o} ${w ? 'diverge' : 'converge'}: no es</small>`]), [`Mirás ${ok}`, D[ok], n(ok)]] };
    },
    cocienteSerie({ c, k }) {
      if (!k) return { ini: `aₙ = ${F(`${c}ⁿ`, 'n!')}`, p: [['Dividís el término siguiente por el actual', 'Dividir por una fracción es multiplicar por ella dada vuelta.', `${F(`${c}ⁿ⁺¹`, '(n + 1)!')}·${F('n!', `${c}ⁿ`)}`], ['Simplificás', `${c}ⁿ⁺¹ tiene un ${c} más que ${c}ⁿ, y (n + 1)! tiene un (n + 1) más que n!.`, t(F(n(c), n('n + 1')))], ['Hacés crecer n', `Arriba queda ${c} y abajo crece sin parar. Da menos que 1: la serie converge.`, n(0)]] };
      const nk = k === 1 ? 'n' : `n${sup(k)}`, n1 = k === 1 ? 'n + 1' : `(n + 1)${sup(k)}`;
      return { ini: `aₙ = ${F(nk, `${c}ⁿ`)}`, p: [['Dividís el término siguiente por el actual', 'Dividir por una fracción es multiplicar por ella dada vuelta.', `${F(n1, `${c}ⁿ⁺¹`)}·${F(`${c}ⁿ`, nk)}`], ['Simplificás', `${c}ⁿ⁺¹ tiene un ${c} más que ${c}ⁿ.`, `${t(F(n1, nk))}·${n(F(1, c))}`], ['Hacés crecer n', 'n + 1 y n son casi iguales cuando n es enorme: la primera fracción tiende a 1.', `${n(1)}·${F(1, c)}`], ['Multiplicás', 'Da menos que 1: la serie converge.', n(F(1, c))]] };
    },
    leibniz: (_d, ok) => ({ ini: `Σ ${F(t('(−1)ⁿ'), 'n')}`, p: [['Mirás si converge', 'Alterna el signo, y 1/n se achica hasta 0. Por Leibniz, converge.', `−1 + ${F(1, 2)} − ${F(1, 3)} + … <small>converge</small>`], ['Le sacás los signos', 'Para ver si converge también en valor absoluto.', `Σ ${n(F(1, 'n'))}`], ['Mirás si esa converge', 'Es la armónica (p = 1): diverge.', `Σ 1/n <small>diverge</small>`], ['Ponés el nombre', 'Converge gracias a los signos: eso es condicional.', n(ok)]] }),
    telescopica: (_d, ok) => ({ ini: `Σ ${F(1, t('n(n + 1)'))}`, p: [['Separás cada término en una resta', 'Con fracciones simples.', `${n(F(1, 'n'))} − ${n(F(1, 'n + 1'))}`, '1/2 − 1/3 = 1/6 &nbsp; 1/(2·3) = 1/6'], ['Escribís los primeros', 'Lo que resta uno lo suma el siguiente.', `(1 − ${t('1/2')}) + (${t('1/2')} − ${t('1/3')}) + (${t('1/3')} − 1/4) + …`], ['Cancelás los del medio', 'Quedan solo el primero y el último.', `1 − ${n(F(1, 'N + 1'))}`], ['Hacés crecer N', 'La fracción se achica hasta 0.', n(ok)]] }),
    // ---------- 7 · series de potencias ----------
    radio({ j, k, a }, ok) {
      const A = xm(a), D = [[`xⁿ/${k}ⁿ`, F(`|x|`, k), F(`|x|`, k), 'No queda ninguna n.', `|x| < ${k}`], ['n·xⁿ', `${F('n + 1', 'n')}·|x|`, '1·|x|', 'n + 1 y n son casi iguales cuando n es enorme.', '|x| < 1'], ['xⁿ/n!', F('|x|', 'n + 1'), '0', 'Abajo crece sin parar: da 0 para cualquier x.', '0 < 1 <small>siempre</small>'], ['n!·xⁿ', '(n + 1)·|x|', '∞', 'Crece sin parar, salvo que x sea 0.', 'x = 0 <small>nada más</small>'], [`(${A})ⁿ/(n·${k}ⁿ)`, `${F('n', 'n + 1')}·${F(`|${A}|`, k)}`, F(`|${A}|`, k), 'n y n + 1 son casi iguales cuando n es enorme.', `|${A}| < ${k}`], [`${k}ⁿ·xⁿ`, `${k}·|x|`, `${k}·|x|`, 'No queda ninguna n.', `|x| < ${fr(1, k)}`]][j];
      return { ini: `Σ ${t(D[0])}`, p: [['Dividís el término siguiente por el actual', 'En valor absoluto. Simplificás todo lo que se repite.', n(D[1])], ['Hacés crecer n', D[3], t(n(D[2]))], ['Pedís que sea menor que 1', 'Es el criterio del cociente: así converge.', n(D[4])], ['Leés el radio', j === 2 ? 'Converge para todos los x.' : j === 3 ? 'Converge en un solo punto.' : 'Es hasta dónde te podés alejar del centro.', `R = ${n(ok)}`]] };
    },
    intervaloConv({ k, a }) {
      const A = xm(a), p = [['Reconocés una geométrica', 'Todo está elevado a la n: esa es la razón.', `r = ${n(F(A, k))}`], ['Pedís que la razón esté entre −1 y 1', 'Es cuando converge una geométrica.', `${n('−1')} < ${F(A, t(k))} < ${n(1)}`], [`Multiplicás todo por ${k}`, 'Las tres partes.', `${n('−' + k)} < x${t(tl(-a))} < ${n(k)}`]];
      if (a) p.push([a > 0 ? `Sumás ${a} en las tres partes` : `Restás ${-a} en las tres partes`, 'La x queda sola en el medio.', `${N(a - k)} < x < ${N(a + k)}`, `−${k}${tl(a)} = ${M(a - k)} &nbsp; ${k}${tl(a)} = ${M(a + k)}`]);
      p.push(['Mirás los bordes', 'Ahí la razón vale 1 o −1 y los términos no se achican: diverge. Los bordes no entran.', n(M(`(${a - k}, ${a + k})`))]);
      return { ini: `Σ ${F(`(${t(A)})ⁿ`, `${t(k)}ⁿ`)}`, p };
    },
    sumaNx({ k }) {
      const q = (k - 1) ** 2;
      return { ini: `Σ ${F('n', `${t(k)}ⁿ`)}`, p: [['La comparás con la fórmula de la ayuda', `Dividir por ${k}ⁿ es multiplicar por (1/${k})ⁿ.`, `x = ${n(F(1, k))}`], [`Cambiás x por 1/${k} en la fórmula`, 'Arriba y abajo.', F(n(`1/${k}`), t(`(1 − ${n(`1/${k}`)})²`))], ['Resolvés abajo', 'Primero la resta y después el cuadrado.', F(`1/${k}`, n(`${q}/${k * k}`)), `1 − 1/${k} = ${k - 1}/${k} &nbsp; (${k - 1}/${k})² = ${q}/${k * k}`], ['Dividís las fracciones', `Multiplicás por la de abajo dada vuelta y simplificás un ${k}.`, F(n(k), n(q)), `1/${k}·${k * k}/${q} = ${k}/${q}`], ...simp(k, q)] };
    },
    queFuncion({ j, s }, ok) {
      const D = [['1 + x + x²/2 + x³/6 + …', 'Están todas las potencias, con los factoriales abajo y sin cambiar el signo.', 'Todas sus derivadas en 0 valen 1.'], ['x − x³/6 + x⁵/120 − …', 'Solo hay potencias impares, con factoriales y alternando el signo.', 'Es impar y empieza en 0, como el seno.'], ['1 − x²/2 + x⁴/24 − …', 'Solo hay potencias pares, con factoriales y alternando el signo.', 'Es par y en 0 vale 1, como el coseno.'], ['1 + x + x² + x³ + …', 'Están todas las potencias, sin nada abajo: es una geométrica de razón x.', 'La suma de una geométrica es 1 sobre 1 menos la razón.'], ['x − x²/2 + x³/3 − …', 'Abajo está el mismo número que en el exponente, sin factorial.', 'Si la derivás queda 1 − x + x² − …, que es 1/(1 + x). Y esa es la derivada del logaritmo.'], ['x − x³/3 + x⁵/5 − …', 'Solo potencias impares, con el exponente abajo y sin factorial.', 'Si la derivás queda 1 − x² + x⁴ − …, que es 1/(1 + x²). Y esa es la derivada del arco tangente.']][j];
      return { ini: s, p: [['Escribís los primeros términos', `Reemplazás n por ${j === 4 ? '1, 2, 3' : '0, 1, 2'}.`, t(n(D[0]))], ['Mirás el patrón', D[1], D[0]], ['Lo comparás con las que conocés', D[2], n(ok)]] };
    }
  };
});
