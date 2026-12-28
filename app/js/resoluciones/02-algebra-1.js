// Física Quest UNC · Resolución paso a paso de Álgebra I (cómo se escribe un tipo: js/resolucion.js).
FQ.resolver(({ t, n, N, F, fq, tl, lin, marca, simp, quitar }) => {
  const pot = (a, k) => k === 1 ? M(a) : a + sup(k), mo = m => ` <small>(mod ${m})</small>`;
  // pares del enunciado en forma de texto
  const par2 = ([a, b]) => `(${a}, ${b})`;
  return {
    // ---------- 1 · conjuntos ----------
    conjuntos({ A, B, op }) {
      const D = A.filter(x => !B.includes(x)), D2 = B.filter(x => !A.includes(x)), I = A.filter(x => B.includes(x)), ini = `${fs(A)} ${t(op)} ${fs(B)}`;
      const vacio = L => L.length ? '' : ' No quedó ninguno: es el conjunto vacío.';
      if (op === '∪') return { ini, p: [
        ['Copiás todo lo que está en A', 'La unión junta las dos bolsas. Empezás por la primera.', n(fs(A))],
        ['Agregás lo de B que todavía no pusiste', D2.length ? `De B falta ${D2.join(', ')}. Lo que se repite se escribe una sola vez.` : 'Todo lo de B ya estaba.', n(fs([...A, ...D2]))]] };
      if (op === '∩') return { ini, p: [
        ['Revisás uno por uno los de A', 'De cada uno preguntás: ¿también está en B?', marca(A.map(x => [x, B.includes(x) ? 'está' : 'no está']), i => B.includes(A[i]))],
        ['Te quedás con los que están en los dos', `La intersección es lo repetido.${vacio(I)}`, n(fs(I))]] };
      const p = [['Revisás uno por uno los de A', 'De cada uno preguntás: ¿está en B?', marca(A.map(x => [x, B.includes(x) ? 'está en B' : 'solo en A']), i => !B.includes(A[i]))],
        ['Te quedás con los que B no tiene', `Eso es A − B.${vacio(D)}`, op === '−' ? n(fs(D)) : `A − B = ${n(fs(D))}`]];
      if (op === '△') p.push(['Hacés lo mismo al revés', `Los de B que A no tiene: B − A.${vacio(D2)}`, `B − A = ${n(fs(D2))}`], ['Juntás los dos resultados', 'Quedan los que están en una sola de las dos bolsas.', n(fs([...D, ...D2])), `${fs(D)} ∪ ${fs(D2)}`]);
      return { ini, p };
    },
    partes({ k }) {
      return { ini: `|A| = ${t(k)} &nbsp; |P(A)| = <small>?</small>`, p: [
        ['Armás un subconjunto preguntando elemento por elemento', 'Cada uno puede estar o no estar: son 2 opciones.', `<small>opciones por elemento:</small> ${n(2)}`],
        [`Multiplicás las opciones de los ${k} elementos`, 'Cada decisión se combina con todas las otras.', t(n(Array(k).fill(2).join('·')))],
        ['Hacés la cuenta', 'Entran también el vacío (nadie está) y A entero (están todos).', N(2 ** k), `2${sup(k)} = ${2 ** k}`]] };
    },
    cartesiano({ k, m }) {
      return { ini: `|A| = ${t(k)} &nbsp; |B| = ${t(m)} &nbsp; |A × B| = <small>?</small>`, p: [
        ['Pensás cómo es un par (a, b)', `El primero sale de A: ${k} opciones. El segundo sale de B: ${m} opciones.`, `(${n('a')}, ${n('b')})`],
        ['Multiplicás las opciones', `Por cada elemento de A hay ${m} pares distintos.`, t(n(`${k}·${m}`))],
        ['Hacés la cuenta', 'Esa es la cantidad de pares.', N(k * m), `${k}·${m} = ${k * m}`]] };
    },
    relacion({ rel }, ok) {
      const has = (a, b) => rel.some(p => p[0] === a && p[1] === b), f1 = [1, 2, 3].filter(x => !has(x, x)), sy = rel.find(([a, b]) => !has(b, a));
      let tr; for (const [a, b] of rel) for (const [c, d] of rel) if (!tr && c === b && !has(a, d)) tr = [a, b, d];
      const O = rel.filter(([a, b]) => a !== b);
      return { ini: `R = {${rel.map(par2).join(', ')}}`, p: [
        ['¿Es reflexiva? Buscás (1, 1), (2, 2) y (3, 3)', f1.length ? `Falta ${f1.map(x => par2([x, x])).join(' y ')}. Con que falte uno, no es.` : 'Están los tres: sí es.', marca([1, 2, 3].map(x => [par2([x, x]), has(x, x) ? 'está' : 'falta']), i => has(i + 1, i + 1))],
        ['¿Es simétrica? Cada par tiene que tener su vuelta', sy ? `Está ${par2(sy)} pero falta ${par2([sy[1], sy[0]])}: no es.` : O.length ? 'Todos tienen su vuelta: sí es.' : 'Solo hay pares (x, x), que son su propia vuelta: sí es.', O.length ? marca(O.map(([a, b]) => [par2([a, b]), has(b, a) ? 'tiene vuelta' : 'sin vuelta']), i => has(O[i][1], O[i][0])) : `<small>nada que revisar</small>`],
        ['¿Es transitiva? Si vas de a hasta b y de b hasta c, tiene que estar el directo', tr ? `Están ${par2([tr[0], tr[1]])} y ${par2([tr[1], tr[2]])}, pero falta ${par2([tr[0], tr[2]])}: no es.` : 'Cada vez que se encadenan dos pares, el directo está: sí es.', tr ? `${par2([tr[0], tr[1]])}, ${par2([tr[1], tr[2]])} → ${t(par2([tr[0], tr[2]]))} <small>falta</small>` : '<small>no falta ninguno</small>'],
        ['Comparás con las opciones', 'Solo una coincide con lo que encontraste.', n(ok)]] };
    },
    // ---------- 2 · números reales ----------
    axioma({ k }) {
      const L = { 'Conmutatividad de la suma': ['2 + 5 = 5 + 2', 'Cambió el orden de los que se suman, y nada más.'], 'Asociatividad del producto': ['(2·3)·4 = 2·(3·4)', 'El orden es el mismo: lo que se movió es el paréntesis, en una multiplicación.'], 'Distributividad': ['2·(3 + 4) = 2·3 + 2·4', 'El de afuera se repartió entre los dos del paréntesis.'],
        'Neutro de la suma': ['7 + 0 = 7', 'Sumar 0 dejó el número igual.'], 'Inverso aditivo': ['7 + (−7) = 0', 'Un número y su opuesto se anulan: dan 0.'], 'Inverso multiplicativo': [`4·${F(1, 4)} = 1`, 'Un número por su inverso da 1.'], 'Neutro del producto': ['7·1 = 7', 'Multiplicar por 1 dejó el número igual.'],
        'Compatibilidad del orden con la suma': ['2 < 5 → 2 + 3 < 5 + 3', 'Sumaste lo mismo en los dos lados y el orden no cambió.'], 'Compatibilidad del orden con el producto': ['2 < 5 → 2·3 < 5·3', 'Multiplicaste los dos lados por un positivo y el orden no cambió.'], 'Tricotomía': ['2 y 5: 2 < 5', 'Hay tres posibilidades y siempre pasa una sola.'], 'Transitividad del orden': ['2 < 5 y 5 < 9 → 2 < 9', 'El del medio hace de puente entre los otros dos.'] }[k[1]];
      return { ini: `<small>${k[0]}</small>`, p: [['Probás con números', 'Con números se ve más fácil qué está diciendo la regla.', n(L[0])], ['Mirás qué pasó de un lado al otro', L[1], `<small>${k[0]}</small>`], ['Le ponés el nombre', 'Es el que describe eso que pasó.', n(k[1])]] };
    },
    absMenor({ a, b }) {
      const c = a ? xm(a) : 'x', p = [['Leés las barras como una distancia', `|${c}| es cuánto hay entre x y ${M(a)}. Tiene que ser menos que ${b}.`, `<small>centro</small> ${N(a)} &nbsp; <small>distancia menor que</small> ${n(b)}`],
        ['Sacás las barras', `Lo de adentro tiene que quedar entre −${b} y ${b}.`, `${n(M(-b))} < x${t(tl(-a))} < ${n(b)}`]];
      if (a) p.push([a > 0 ? `Sumás ${a} en las tres partes` : `Restás ${-a} en las tres partes`, 'Así la x queda sola en el medio.', `${N(a - b)} < x < ${N(a + b)}`, `−${b} ${a > 0 ? '+' : '−'} ${Math.abs(a)} = ${M(a - b)} &nbsp; ${b} ${a > 0 ? '+' : '−'} ${Math.abs(a)} = ${M(a + b)}`]);
      p.push(['Lo escribís como intervalo', 'Con < los extremos no entran: van paréntesis.', n(M(`(${a - b}, ${a + b})`))]);
      return { ini: `|${t(c)}| < ${b}`, p };
    },
    inecuacion({ c, x0, d, e }) {
      const h = e - d, p = [];
      if (d) p.push([quitar(d), 'Sumar o restar lo mismo no cambia el sentido de la desigualdad.', `${t(M(c))}x < ${N(h)}`, `${M(e)} ${d > 0 ? '−' : '+'} ${Math.abs(d)} = ${M(h)}`]);
      p.push([`Dividís por ${M(c)} y das vuelta el signo`, 'Al dividir por un número negativo, el < se convierte en >.', `x ${n('>')} ${N(x0)}`, `${M(h)} : (${M(c)}) = ${M(x0)}`]);
      return { ini: `${M(c)}x${t(tl(d))} < ${M(e)}`, p, ver: `Con x = ${M(x0 + 1)}: ${M(c)}·${par(x0 + 1)}${tl(d)} = ${M(c * (x0 + 1) + d)}, que es menor que ${M(e)}` };
    },
    // ---------- 3 · inducción ----------
    gauss({ k }) {
      return { ini: `S = 1 + 2 + 3 + … + ${t(k)}`, p: [
        ['Escribís la suma dos veces, una al derecho y otra al revés', 'Es la misma suma: S.', lin(`S = 1 + 2 + … + ${k}`, `S = ${k} + ${k - 1} + … + 1`)],
        [`Sumás columna por columna: cada una da ${k + 1}`, `1 + ${k}, 2 + ${k - 1}, y así. Son ${k} columnas iguales.`, `2·S = ${t(n(`${k}·${k + 1}`))}`],
        ['Dividís por 2', 'Habías escrito la suma dos veces.', `S = ${N(k * (k + 1) / 2)}`, `${k}·${k + 1} = ${k * (k + 1)} &nbsp; ${k * (k + 1)} : 2 = ${k * (k + 1) / 2}`]] };
    },
    impares({ k }) {
      return { ini: `1 + 3 + 5 + … + ${t(2 * k - 1)}`, p: [
        ['Mirás qué pasa con pocos números', 'La suma da siempre la cantidad de números, al cuadrado.', lin('1 = 1²', '1 + 3 = 2²', '1 + 3 + 5 = 3²')],
        ['Contás cuántos impares hay', `El último es ${2 * k - 1}. Sumás 1 y dividís por 2.`, `<small>cantidad:</small> ${n(k)}`, `(${2 * k - 1} + 1) : 2 = ${k}`],
        ['Elevás la cantidad al cuadrado', 'Que vale siempre se prueba por inducción.', N(k * k), `${k}² = ${k * k}`]] };
    },
    sumaDos({ k }) {
      return { ini: `S = 1 + 2 + 4 + … + 2${sup(k - 1)}`, p: [
        ['Multiplicás todo por 2', 'Cada número se convierte en el siguiente de la lista.', `2·S = 2 + 4 + … + 2${sup(k)}`],
        ['Restás: 2·S menos S', `Se cancela todo lo repetido. Quedan solo el último de arriba y el 1.`, `S = ${t(n(`2${sup(k)} − 1`))}`],
        ['Hacés la cuenta', `2${sup(k)} = ${2 ** k}.`, `S = ${N(2 ** k - 1)}`, `${2 ** k} − 1 = ${2 ** k - 1}`]] };
    },
    recursiva({ a1, tp, s, k }) {
      const a = i => `a<sub>${i}</sub>`, p = [];
      for (let i = tp === 2 ? 3 : 2; i <= k; i++) p.push([`Calculás ${a(i)}`, tp === 2 ? 'Sumás los dos anteriores.' : tp ? 'El anterior por 3, menos 1.' : 'El anterior por 2, más 1.', `${a(i)} = ${i < k ? t(N(s[i])) : N(s[i])}`, tp === 2 ? `${s[i - 1]} + ${s[i - 2]} = ${s[i]}` : tp ? `3·${s[i - 1]} − 1 = ${s[i]}` : `2·${s[i - 1]} + 1 = ${s[i]}`]);
      return { ini: tp === 2 ? `${a(1)} = ${t(a1)} &nbsp; ${a(2)} = ${t(s[2])}` : `${a(1)} = ${t(a1)}`, p };
    },
    // ---------- 4 · divisibilidad ----------
    divEntera({ a, b, q, r }) {
      return { ini: `${t(M(a))} <small>dividido</small> ${b}`, p: [
        [`Buscás el múltiplo de ${b} más grande que no se pase de ${M(a)}`, `${M(b * q)} sirve; el que sigue, ${M(b * (q + 1))}, ya es más grande.${a < 0 ? ' Ojo: en los negativos, no pasarse es ir más a la izquierda.' : ''}`, `${b}·${N(q)} = ${M(b * q)}`],
        ['Restás para ver cuánto sobra', 'Lo que falta para llegar es el resto.', `r = ${n(r)}`, `${M(a)} − ${par(b * q)} = ${r}`],
        [`Controlás que el resto esté entre 0 y ${b}`, `${r} no es negativo y es menor que ${b}: está bien.`, `q = ${N(q)}, r = ${n(r)}`]], ver: `${b}·${par(q)} + ${r} = ${M(a)}` };
    },
    euclides({ A, B }) {
      const p = []; let x = A, y = B;
      while (y) { const q = Math.floor(x / y), r = x % y; p.push([`Dividís ${x} por ${y}`, r ? `Sobra ${r}. Seguís con ${y} y ${r}: tienen el mismo mcd.` : 'Dio justo: terminaste.', `${x} = ${t(y)}·${q} + ${r ? t(n(r)) : n(0)}`]);[x, y] = [y, r] }
      p.push(['Leés el mcd', 'Es el número por el que dividiste cuando el resto dio 0.', `mcd(${A}, ${B}) = ${n(x)}`]);
      return { ini: `mcd(${t(A)}, ${t(B)})`, p, ver: `${A} = ${x}·${A / x} &nbsp; ${B} = ${x}·${B / x}` };
    },
    mcm({ a, b }) {
      const g = gcd(a, b);
      return { ini: `mcm(${t(a)}, ${t(b)})`, p: [
        ['Buscás el mcd', `El número más grande que divide a los dos es ${g}.`, `mcd(${a}, ${b}) = ${n(g)}`, `${a} = ${g}·${a / g} &nbsp; ${b} = ${g}·${b / g}`],
        ['Multiplicás los dos números y dividís por el mcd', 'Al multiplicar, lo que tienen en común quedó contado dos veces. Dividiendo lo sacás.', t(F(n(`${a}·${b}`), n(g)))],
        ['Hacés la cuenta', 'Es el primer número que está en las dos tablas.', N(a * b / g), `${a * b} : ${g} = ${a * b / g}`]], ver: `${a}·${b / g} = ${a * b / g} &nbsp; ${b}·${a / g} = ${a * b / g}` };
    },
    divisores({ k, p, q, e1, e2 }) {
      return { ini: `<small>divisores de</small> ${t(k)}`, p: [
        ['Lo escribís como producto de primos', 'Lo vas dividiendo por 2, 3, 5 y 7 mientras se pueda.', `${k} = ${t(n(pot(p, e1)))}·${t(n(pot(q, e2)))}`],
        ['Contás cuántas opciones tiene cada primo', `Un divisor puede llevar de 0 a ${e1} ${e1 > 1 ? "veces" : "vez"} el ${p}: ${e1 + 1} opciones. Y de 0 a ${e2} ${e2 > 1 ? "veces" : "vez"} el ${q}: ${e2 + 1} opciones.`, t(`(${n(`${e1} + 1`)})·(${n(`${e2} + 1`)})`)],
        ['Multiplicás', 'Cada opción de un primo se combina con todas las del otro.', N((e1 + 1) * (e2 + 1)), `${e1 + 1}·${e2 + 1} = ${(e1 + 1) * (e2 + 1)}`]] };
    },
    bezout({ a, b }) {
      const p = [], ex = (r, s, u) => `${r} = ${a}·${par(s)} + ${b}·${par(u)}`; let [r0, s0, u0] = [a, 1, 0], [r1, s1, u1] = [b, 0, 1];
      while (r0 % r1) { const q = Math.floor(r0 / r1), r = r0 - q * r1, s = s0 - q * s1, u = u0 - q * u1; p.push([`Dividís ${r0} por ${r1}: sobra ${r}`, `El resto es ${r0} menos ${q} ${q > 1 ? 'veces' : 'vez'} ${r1}. Como a esos dos ya sabés escribirlos con ${a} y ${b}, también podés escribir el ${r}.`, `${n(r)} = ${a}·${n(par(s))} + ${b}·${n(par(u))}`, `${r0} − ${q}·${r1} = ${r}`]);[r0, s0, u0, r1, s1, u1] = [r1, s1, u1, r, s, u] }
      p.push([`Dividís ${r0} por ${r1}: da justo`, `Entonces el mcd es ${r1}, y ya lo tenés escrito con ${a} y ${b}. Leés los números que multiplican.`, `s = ${N(s1)}, t = ${N(u1)}`, `${r0} = ${r1}·${r0 / r1}`]);
      return { ini: `${a}·${t('s')} + ${b}·${t('t')} = ${r1}`, p, ver: ex(r1, s1, u1) };
    },
    primo({ p: P0, w }) {
      const ch = [2, 3, 5, 7, 11, 13].filter(d => d * d <= P0);
      return { ini: [P0, ...w.map(x => x[0])].sort((a, b) => a - b).join(' &nbsp; '), p: [
        ...w.map(([x, f]) => { const d = +f.split('·')[0]; return [`Probás ${x} con los primos chicos: 2, 3, 5, 7…`, `El ${d} lo divide justo. No es primo: lo descartás.`, `${x} = ${n(f)}`] }),
        [`Probás ${P0} hasta el ${ch[ch.length - 1]}`, `Alcanza con los primos que al cuadrado no se pasan de ${P0}. Ninguno da justo.`, marca(ch.map(d => [`: ${d}`, `sobra ${P0 % d}`]), () => false)],
        ['Es el que queda', 'Solo se puede dividir por 1 y por sí mismo.', n(P0)]] };
    },
    // ---------- 5 · aritmética modular ----------
    fermat({ a, k, p: m }) {
      const q = Math.floor(k / (m - 1)), e = k % (m - 1), ok = mpow(a, k, m), pasos = [];
      for (let i = 2, v = a; i <= e; i++) { pasos.push(`${v}·${a} = ${v * a} → ${v * a % m}`); v = v * a % m }
      const p = [['Usás el teorema de Fermat', `${m} es primo y no divide a ${a}: al elevar a la ${m - 1}, el resto es 1.`, `${a}${sup(n(m - 1))} ≡ ${n(1)}${mo(m)}`],
        [`Dividís el exponente por ${m - 1}`, `Cada grupo de ${m - 1} vale 1 y desaparece. Importa solo lo que sobra: ${e}.`, `${k} = ${m - 1}·${q} + ${t(n(e))}`],
        ['Cambiás la potencia grande por la chica', 'Tienen el mismo resto.', `${a}${sup(k)} ≡ ${t(n(a + sup(e)))}${mo(m)}`]];
      p.push(e > 1 ? [`Multiplicás por ${a} de a una vez, quedándote con el resto`, `Después de cada cuenta le sacás todos los ${m} que entren.`, n(ok), pasos.join('<br>')] : e ? ['Leés el resultado', `${a}${sup(1)} es ${a}, que ya es menor que ${m}.`, n(ok)] : ['Leés el resultado', 'Cualquier número elevado a la 0 es 1.', n(ok)]);
      return { ini: `${a}${sup(t(k))} <small>dividido</small> ${m}`, p };
    },
    congruencia({ a, b, m, x }) {
      let v = 1; while (a * v % m !== 1) v++; const z = v * b;
      return { ini: `${t(a)}x ≡ ${b}${mo(m)}`, p: [
        [`Buscás por cuánto multiplicar a ${a} para que el resto sea 1`, `Probás ${a}·1, ${a}·2, ${a}·3… hasta que al dividir por ${m} sobre 1.`, `${a}·${n(v)} = ${a * v} ≡ 1${mo(m)}`],
        [`Multiplicás los dos lados por ${v}`, `A la izquierda, el ${a} se convierte en 1 y la x queda sola.`, `x ≡ ${t(n(`${v}·${b}`))}${mo(m)}`],
        [`Dividís por ${m} y te quedás con el resto`, `Te piden un número entre 0 y ${m - 1}.`, `x = ${n(x)}`, `${v}·${b} = ${z} = ${m}·${Math.floor(z / m)} + ${x}`]], ver: `${a}·${x} = ${a * x} = ${m}·${Math.floor(a * x / m)} + ${a * x % m}` };
    },
    fiEuler({ k }) {
      let p = 2; while (k % p) p++; const q = k / p, ini = `φ(${t(k)})`;
      if (q === 1) return { ini, p: [['Mirás qué número es', `${k} es primo: solo lo dividen 1 y ${k}.`, `${k} <small>es primo</small>`], ['Contás los que no comparten divisores con él', `Todos los que van del 1 al ${k - 1} sirven. El único que no es el ${k}.`, t(n(`${k} − 1`))], ['Restás', 'Esa es la cantidad.', N(k - 1), `${k} − 1 = ${k - 1}`]] };
      if (q === p) return { ini, p: [['Lo escribís con primos', 'Es un primo al cuadrado.', `${k} = ${n(p + '²')}`], [`Sacás los múltiplos de ${p}`, `De los números del 1 al ${k}, comparten divisor los múltiplos de ${p}: son ${p}.`, t(n(`${k} − ${p}`)), `${k} : ${p} = ${p}`], ['Restás', 'Los que quedan son los coprimos.', N(k - p), `${k} − ${p} = ${k - p}`]] };
      return { ini, p: [['Lo escribís como producto de primos', 'Son dos primos distintos.', `${k} = ${n(`${p}·${q}`)}`], ['Restás 1 a cada primo y multiplicás', `φ de un primo es el primo menos 1, y con primos distintos se multiplican.`, t(n(`(${p} − 1)·(${q} − 1)`))], ['Hacés la cuenta', `Es cuántos números del 1 al ${k} no comparten divisores con ${k}.`, N((p - 1) * (q - 1)), `${p - 1}·${q - 1} = ${(p - 1) * (q - 1)}`]] };
    },
    ultimaCifra({ a, k }) {
      const c = []; let v = a % 10; do { c.push(v); v = v * a % 10 } while (!c.includes(v)); const L = c.length, r = k % L, ps = r || L, p = [
        [`Multiplicás por ${a} varias veces y anotás solo la última cifra`, L > 1 ? `Después de ${L} se vuelven a repetir.` : `Siempre termina en ${c[0]}.`, marca(c.map((x, i) => [x, `${a}${sup(i + 1)}`]), i => i === ps - 1)]];
      if (L > 1) p.push([`Dividís el exponente por ${L}`, `Así sabés en qué lugar de la vuelta caés.`, `${k} = ${L}·${Math.floor(k / L)} + ${t(n(r))}`]);
      p.push(['Leés la cifra', L === 1 ? 'No importa el exponente.' : r ? `Sobra ${r}: es la que está en el lugar ${r}.` : `No sobra nada: es la última de la vuelta.`, n(c[ps - 1])]);
      return { ini: `${a}${sup(t(k))}`, p };
    },
    chino({ m1, m2, r1, r2, x }) {
      const L = Array.from({ length: m1 }, (_, i) => r2 + i * m2);
      return { ini: lin(`x ≡ ${r1}${mo(m1)}`, `x ≡ ${r2}${mo(m2)}`), p: [
        ['Anotás los números que cumplen la segunda', `Empezás en ${r2} y vas sumando ${m2}, sin llegar a ${m1 * m2}.`, L.map(n).join(', ')],
        [`A cada uno lo dividís por ${m1} y mirás el resto`, `Buscás el que deja ${r1}, para que cumpla también la primera.`, marca(L.map(v => [v, `resto ${v % m1}`]), i => L[i] === x)],
        ['Te quedás con ese', `Hay uno solo entre 0 y ${m1 * m2 - 1}, porque ${m1} y ${m2} no tienen divisores en común.`, `x = ${n(x)}`]], ver: `${x} = ${m1}·${Math.floor(x / m1)} + ${r1} &nbsp; ${x} = ${m2}·${Math.floor(x / m2)} + ${r2}` };
    },
    wilson({ p: m }) {
      const vis = new Set(), pr = []; for (let i = 2; i < m - 1; i++) if (!vis.has(i)) { let j = i; while (i * j % m !== 1) j++; vis.add(i).add(j); pr.push(`${i}·${j}`) }
      return { ini: `(${m} − 1)! = 1·2·3·…·${m - 1}`, p: [
        [`Armás parejas que multiplicadas dejan resto 1`, `Como ${m} es primo, del 2 al ${m - 2} todos tienen pareja.`, pr.map(n).join(' &nbsp; ')],
        ['Cambiás cada pareja por un 1', `Se quedan sin pareja solo el 1 y el ${m - 1}.`, `(${m} − 1)! ≡ ${t(n(`1·${m - 1}`))}${mo(m)}`],
        ['Multiplicás', `Es el teorema de Wilson: da siempre uno menos que el primo.`, n(m - 1), `1·${m - 1} = ${m - 1}`]] };
    },
    restoNueve({ k }) {
      const c = String(k).split('').map(Number), s = c.reduce((a, b) => a + b, 0);
      return { ini: `${t(k)} <small>dividido</small> 9`, p: [
        ['Sumás las cifras', '10, 100, 1000… dejan resto 1 al dividir por 9. Por eso cada cifra aporta lo que vale.', t(n(s)), `${c.join(' + ')} = ${s}`],
        ['Dividís esa suma por 9', 'Deja el mismo resto que el número grande.', n(k % 9), `${s} = 9·${Math.floor(s / 9)} + ${k % 9}`]] };
    },
    // ---------- 6 · complejos (también Álgebra II) ----------
    cproducto({ a, b, c, d }) {
      return { ini: `(${t(cx(a, b))})·(${t(cx(c, d))})`, p: [
        ['Distribuís: cada uno del primero por cada uno del segundo', 'Son cuatro multiplicaciones.', `${N(a * c)}${n(tl(a * d, 'i'))}${n(tl(b * c, 'i'))}${t(n(tl(b * d, 'i²')))}`, `${M(a)}·${par(c)} = ${M(a * c)} &nbsp; ${M(a)}·${par(d)} = ${M(a * d)} &nbsp; ${M(b)}·${par(c)} = ${M(b * c)} &nbsp; ${M(b)}·${par(d)} = ${M(b * d)}`],
        ['Cambiás i² por −1', 'Así se define i. Ese término cambia de signo y deja de tener i.', `${t(`${M(a * c)}${n(tl(-b * d))}`)}${tl(a * d, 'i')}${tl(b * c, 'i')}`],
        ['Juntás los que no tienen i, y los que tienen i', 'No se mezclan entre sí.', n(cx(a * c - b * d, a * d + b * c)), `${M(a * c)}${tl(-b * d)} = ${M(a * c - b * d)} &nbsp; ${M(a * d)}${tl(b * c)} = ${M(a * d + b * c)}`]] };
    },
    norma({ v, u = '', que = 'v' }) {
      const S = v.reduce((s, x) => s + x * x, 0), r = Math.sqrt(S), b = `|${que}|`;
      return { ini: `${b} = <small>?</small>`, p: [
        ['Ponés cada número al cuadrado, dentro de una raíz', 'Es Pitágoras: el largo es la hipotenusa.', `${b} = √(${t(n(v.map(x => par(x) + '²').join(' + ')))})`],
        ['Resolvés los cuadrados', 'Siempre dan positivo, aunque el número sea negativo.', `${b} = √(${t(n(v.map(x => x * x).join(' + ')))})`],
        ['Sumás adentro de la raíz', 'Primero se suma y después se saca la raíz.', `${b} = ${t('√' + n(S))}`],
        ['Sacás la raíz', `${r}·${r} = ${S}.`, `${b} = ${n(r)}${u ? ` <small>${u}</small>` : ''}`, `√${S} = ${r}`]] };
    },
    potenciaI({ k }) {
      const u = ['1', 'i', '−1', '−i'], r = k % 4;
      return { ini: `i${sup(t(k))}`, p: [
        ['Mirás las primeras potencias', 'Se repiten cada 4: después de i⁴ = 1 empieza de nuevo.', marca([1, 2, 3, 4].map(j => [u[j % 4], `i${sup(j)}`]), j => (j + 1) % 4 === r)],
        ['Dividís el exponente por 4', 'Las vueltas enteras valen 1. Importa solo lo que sobra.', `${k} = 4·${Math.floor(k / 4)} + ${t(n(r))}`],
        ['Leés el resultado', r ? `Sobra ${r}: vale lo mismo que i${sup(r)}.` : 'No sobra nada: son todas vueltas enteras.', n(u[r])]] };
    },
    argumento({ z }) {
      const D = { '1 + i': ['(1, 1)', 1, 'π/4'], '−1 + i': ['(−1, 1)', 2, 'π/4'], '−1 − i': ['(−1, −1)', 3, 'π/4'], '1 − i': ['(1, −1)', 4, 'π/4'], '√3 + i': ['(√3, 1)', 1, 'π/6'], '1 + √3 i': ['(1, √3)', 1, 'π/3'], '−√3 + i': ['(−√3, 1)', 2, 'π/6'], 'i': ['(0, 1)', 0, 'arriba, sobre el eje vertical', 'Un cuarto de vuelta.', 'π/2'], '−1': ['(−1, 0)', 0, 'a la izquierda, sobre el eje horizontal', 'Media vuelta.', 'π'], '−i': ['(0, −1)', 0, 'abajo, sobre el eje vertical', 'Tres cuartos de vuelta.', '3π/2'] }[z];
      const p = [['Lo dibujás como un punto', `La parte sin i es la x, y lo que acompaña a i es la y. ${D[1] ? `Cae en el cuadrante ${D[1]}.` : `Queda ${D[2]}.`}`, n(D[0])]];
      if (!D[1]) return { ini: `z = ${t(z)}`, p: [...p, ['Contás cuánto giraste desde la derecha', `En sentido contrario a las agujas del reloj. ${D[3]}`, n(D[4])]] };
      const ref = D[2], den = +ref.slice(2), k = { 1: 1, 2: den - 1, 3: den + 1, 4: 2 * den - 1 }[D[1]], fin = `${k === 1 ? '' : k}π/${den}`;
      p.push(['Buscás el ángulo con el eje horizontal', { 'π/4': 'Los dos lados miden lo mismo: 45°, o sea π/4.', 'π/6': 'El alto es 1 y el ancho √3: 30°, o sea π/6.', 'π/3': 'El alto es √3 y el ancho 1: 60°, o sea π/3.' }[ref], t(n(ref))]);
      p.push(['Lo medís desde el eje de la derecha', { 1: 'En el primer cuadrante ya es ese mismo ángulo.', 2: 'En el segundo cuadrante, a media vuelta (π) le restás ese ángulo.', 3: 'En el tercer cuadrante, a media vuelta (π) le sumás ese ángulo.', 4: 'En el cuarto cuadrante, a la vuelta entera (2π) le restás ese ángulo.' }[D[1]], n(fin), D[1] === 1 ? '' : `${{ 2: 'π −', 3: 'π +', 4: '2π −' }[D[1]]} ${ref} = ${fin}`]);
      return { ini: `z = ${t(z)}`, p, e: [{ 'π': Math.PI }] };
    },
    moivre({ k }, ok) {
      const m = k / 2, v = 2 ** m, r = m % 4, w = Math.floor(m / 4), q = k / 8;
      return { ini: `(${t('1 + i')})${sup(k)}`, p: [
        ['Buscás el módulo y el ángulo de 1 + i', 'El punto (1, 1) está a distancia √2 y forma 45°, que es π/4.', `<small>módulo</small> ${t(n('√2'))} &nbsp; <small>ángulo</small> ${t(n('π/4'))}`, '√(1² + 1²) = √2'],
        [`Elevás el módulo a la ${k}`, `De a dos, √2·√2 da 2. Hay ${m} ${m > 1 ? 'parejas' : 'pareja'}.`, `<small>módulo</small> ${n(v)}`, `2${sup(m)} = ${v}`],
        [`Multiplicás el ángulo por ${k}`, `De Moivre: el módulo se eleva, el ángulo se multiplica.`, `<small>ángulo</small> ${n(m === 1 ? 'π/2' : `${m}·π/2`)}`, `${k}·π/4 = ${m}·π/2`],
        ['Mirás dónde cae', `${m} ${m === 1 ? 'cuarto' : 'cuartos'} de vuelta${w ? `: ${w === 1 ? 'una vuelta entera' : w + ' vueltas enteras'}${r ? ` y ${r} ${r > 1 ? 'cuartos' : 'cuarto'} más` : ''}` : ''}. Queda ${['a la derecha', 'arriba', 'a la izquierda', 'abajo'][r]}, en la dirección de ${['1', 'i', '−1', '−i'][r]}.`, `${n(v)}·${n(`(${['1', 'i', '−1', '−i'][r]})`)}`],
        ['Multiplicás', 'El módulo por la dirección.', n(ok)]], e: [{ 'π': Math.PI }] };
    },
    cuantasRaices({ k, w }) {
      return { ini: `z${sup(t(k))} = ${w}`, p: [
        ['Pensás el número en forma polar', `Al elevar a la ${k}, el ángulo de z se multiplica por ${k} y tiene que caer en el ángulo θ de ${w}.`, `${k}·<small>(ángulo de z)</small> = θ <small>+ vueltas enteras</small>`],
        [`Dividís por ${k}`, `Las vueltas enteras también se dividen: cada raíz está a 1/${k} de vuelta de la anterior.`, `θ/${k}, &nbsp; θ/${k} + ${t(n(`1/${k}`))} <small>de vuelta</small>, …`],
        ['Contás hasta volver al principio', `Después de ${k} pasos diste la vuelta completa y se repiten.`, n(k)]] };
    },
    sumaRaices({ k }) {
      return { ini: `z${sup(k)} = 1 &nbsp; <small>suma de las raíces</small>`, p: [
        ['Pasás todo a un lado', 'Las raíces de la unidad son las raíces de este polinomio.', `z${sup(k)} − 1 = 0`],
        [`Buscás el término con z${sup(k - 1)}`, `En un polinomio que empieza con z${sup(k)}, la suma de las raíces es el número que acompaña a z${sup(k - 1)}, con el signo cambiado. Acá ese término no está: vale 0.`, `z${sup(k)} + ${t(n(0))}·z${sup(k - 1)} + … − 1 = 0`],
        ['Leés la suma', `Tiene sentido: están repartidas parejo en un círculo y se compensan.`, n(0)]] };
    },
    // ---------- 7 · combinatoria ----------
    combinacion({ k, m }) {
      const L = Array.from({ length: k }, (_, i) => m - i), A = L.reduce((a, b) => a * b, 1), B = Array.from({ length: k }, (_, i) => k - i);
      return { ini: `<small>elegir</small> ${t(k)} <small>de</small> ${t(m)}`, p: [
        ['Elegís de a una persona, como si importara el orden', `La primera tiene ${m} opciones, la segunda ${m - 1}${k > 2 ? ' y así' : ''}.`, t(n(L.join('·'))), `${L.join('·')} = ${A}`],
        [`Dividís por ${k}!`, `Cada comisión la contaste ${fact(k)} veces: las mismas ${k} personas en distinto orden.`, t(F(n(A), n(B.join('·'))))],
        ['Hacés la cuenta', `Es C(${m}, ${k}).`, N(A / fact(k)), `${A} : ${fact(k)} = ${A / fact(k)}`]] };
    },
    permutaciones({ w }) {
      const c = {}; for (const ch of w) c[ch] = (c[ch] || 0) + 1; const R = Object.entries(c).filter(e => e[1] > 1), k = w.length, den = R.reduce((a, e) => a * fact(e[1]), 1);
      const p = [['Contás las letras', `Si fueran todas distintas, se podrían ordenar de ${k}! maneras.`, `${n(k)} <small>letras</small> → ${t(n(k + '!'))}`, `${k}! = ${fact(k)}`]];
      if (R.length) p.push(['Buscás las que se repiten', `Si cambiás de lugar dos letras iguales, la palabra es la misma. Hay que dividir por eso.`, `${F(k + '!', n(R.map(e => e[1] + '!').join('·')))}`, R.map(e => `${e[0]} <small>está ${e[1]} veces</small>`).join(' &nbsp; ')], ['Hacés la cuenta', 'Primero lo de abajo y después dividís.', N(fact(k) / den), `${fact(k)} : ${den} = ${fact(k) / den}`]);
      else p.push(['Mirás si hay repetidas', 'No hay ninguna: no hace falta dividir por nada.', n(fact(k)), `${k}! = ${fact(k)}`]);
      return { ini: t(w), p };
    },
    binomio({ k, m }) {
      const c = C(m, k);
      return { ini: `(2x + 1)${sup(m)} &nbsp; <small>término con</small> x${sup(t(k))}`, p: [
        [`Elegís de qué paréntesis sale cada x`, `Son ${m} paréntesis multiplicados. En ${k} tomás el 2x y en los demás, el 1.`, `${t(`C(${m}, ${k})`)}·(2x)${sup(k)}·1${sup(m - k)}`],
        [`Calculás C(${m}, ${k})`, `Es de cuántas formas elegís esos ${k}.`, `${n(c)}·${t(`(2x)${sup(k)}`)}`, `${m}! : (${k}!·${m - k}!) = ${c}`],
        ['Elevás el 2 y la x', 'El exponente va para los dos.', `${t(`${c}·${n(2 ** k)}`)}·x${sup(k)}`, `2${sup(k)} = ${2 ** k}`],
        ['Multiplicás los números', `Es lo que acompaña a x${sup(k)}.`, N(c * 2 ** k), `${c}·${2 ** k} = ${c * 2 ** k}`]] };
    },
    palomar({ m, k }) {
      return { ini: `<small>${m} colores, querés</small> ${t(k + 1)} <small>iguales</small>`, p: [
        ['Pensás en la peor suerte posible', `Que salgan ${k} de cada color, y ninguno llegue a ${k + 1}.`, t(n(`${m}·${k}`))],
        ['Contás cuántas sacaste', `Con ${m * k} todavía podría fallar.`, t(n(m * k)), `${m}·${k} = ${m * k}`],
        ['Sacás una más', `Sea del color que sea, ese color llega a ${k + 1}.`, N(m * k + 1), `${m * k} + 1 = ${m * k + 1}`]] };
    },
    funciones({ k, m, iny }) {
      const L = Array.from({ length: k }, (_, i) => iny ? m - i : m), r = L.reduce((a, b) => a * b, 1);
      return { ini: `<small>de</small> ${t(k)} <small>elementos a</small> ${t(m)}${iny ? ' <small>, sin repetir</small>' : ''}`, p: [
        ['Elegís la flecha del primer elemento', 'Puede ir a cualquiera.', `${n(m)} <small>opciones</small>`],
        ['Elegís las de los otros', iny ? 'Inyectiva quiere decir que no se repite el destino: cada uno tiene una opción menos.' : `Se puede repetir el destino: todos tienen ${m} opciones.`, t(n(L.join('·')))],
        ['Multiplicás', 'Cada elección se combina con todas las demás.', N(r), `${L.join('·')} = ${r}`]] };
    }
  };
});
