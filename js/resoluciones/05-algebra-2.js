// Física Quest UNC · Resolución paso a paso de Álgebra II (cómo se escribe un tipo: js/resolucion.js).
// Los complejos y la norma están en 02-algebra-1.js: se usan en las dos materias.
FQ.resolver(({ t, n, N, F, fq, tl, lin, marca, mat, simp, quitar }) => {
  const _ = '<small>?</small>', pr1 = (r, c) => r.map((x, i) => `${i ? par(x) : M(x)}·${par(c[i])}`).join(' + '); // fila por columna, escrito
  const vec = s => (s.match(/\([^)]*\)/g) || []).map(v => v.slice(1, -1).split(', ').map(x => +x.replace('−', '-')));
  const menos = (x, y) => `${M(x)} − ${par(y)}`;
  return {
    // ---------- 1 · cuerpos ----------
    inversoMod({ p: m, a, v }) {
      const L = Array.from({ length: v }, (x, i) => i + 1);
      return { ini: `${t(a)}·x ≡ 1 <small>(mod ${m})</small>`, p: [
        ['Pensás qué es el inverso', `Es el número que multiplicado por ${a} deja resto 1 al dividir por ${m}.`, `${a}·${n('x')} = <small>un múltiplo de ${m}, más 1</small>`],
        ['Probás con 1, 2, 3…', `Multiplicás por ${a} y mirás el resto.`, marca(L.map(i => [`${a}·${i} = ${a * i}`, `resto ${a * i % m}`]), i => i === v - 1)],
        ['Te quedás con el que dejó resto 1', `Como ${m} es primo, siempre hay uno y es único.`, n(v), `${a * v} = ${m}·${(a * v - 1) / m} + 1`]] };
    },
    conjugado({ a, b }) {
      return { ini: `z = ${cx(a, b)}`, p: [
        ['Escribís el conjugado', 'Le cambiás el signo solo a la parte con i.', `z̄ = ${n(cx(a, -b))}`],
        ['Los multiplicás', 'Es suma por diferencia: los términos con i se cancelan y, como i² = −1, el segundo cuadrado queda sumando.', `z·z̄ = ${t(n(`${par(a)}² + ${par(b)}²`))}`],
        ['Hacés la cuenta', 'Da siempre un número real y positivo.', `z·z̄ = ${n(a * a + b * b)}`, `${a * a} + ${b * b} = ${a * a + b * b}`]] };
    },
    // ---------- 2 · matrices ----------
    matProducto({ A, B }) {
      const C = mul(A, B), co = j => B.map(r => r[j]), p = [];
      const v = (i, j) => C.map((r, a) => r.map((x, b) => a * 2 + b < i * 2 + j ? x : a === i && b === j ? N(x) : _));
      for (const i of [0, 1]) for (const j of [0, 1]) p.push([`Fila ${i + 1} de A por columna ${j + 1} de B`, i + j ? `Va en la fila ${i + 1}, columna ${j + 1}.` : 'Multiplicás primero con primero, segundo con segundo, y sumás. Va en la fila 1, columna 1.', mat(v(i, j)), `${pr1(A[i], co(j))} = ${M(C[i][j])}`]);
      return { ini: `${mat(A)}·${mat(B)}`, p };
    },
    matInversa({ A }) {
      const [[a, b], [c, d]] = A;
      return { ini: `A = ${mat(A)}`, p: [
        ['Calculás el determinante', 'Diagonal principal menos la otra diagonal. Si diera 0, no habría inversa.', `det A = ${n(1)}`, `${M(a)}·${par(d)} − ${par(b)}·${par(c)} = 1`],
        ['Intercambiás los dos de la diagonal principal', `El ${M(a)} y el ${M(d)} cambian de lugar.`, mat([[N(d), t(M(b))], [t(M(c)), N(a)]])],
        ['Le cambiás el signo a los otros dos', 'Esos quedan en su lugar.', mat([[d, N(-b)], [N(-c), a]])],
        ['Dividís todo por el determinante', 'Es 1, así que no cambia nada.', `A⁻¹ = ${n(mat([[d, -b], [-c, a]]))}`]], ver: `A·A⁻¹, primera fila: ${M(a)}·${par(d)} + ${par(b)}·${par(-c)} = 1` };
    },
    compatible({ A, caso, k }, ok) {
      const f = A[2], v = ['x', 'y', 'z'];
      return { ini: mat(A), p: [
        ['Mirás la última fila', 'Las tres primeras columnas son x, y, z. La última es lo que va después del igual.', `(${f.map(x => n(M(x))).join(' &nbsp; ')})`],
        ['La escribís como ecuación', ['La z quedó sola.', 'No dice nada nuevo: siempre es verdad.', 'Es imposible: 0 no es igual a ese número.'][caso], [`z = ${N(f[3])}`, `${n(0)} = ${n(0)}`, `${n(0)} = ${N(k)}`][caso]],
        ['Sacás la conclusión', ['Con z sabés y, y con las dos sabés x: cada incógnita tiene un solo valor.', 'Quedan 2 ecuaciones para 3 incógnitas: z puede ser cualquiera, y por cada z hay una solución.', 'Ningún valor de x, y, z puede cumplir esa ecuación.'][caso], n(ok)]] };
    },
    filaOp({ A, k }) {
      const f = A[0], g = A[1], r = g.map((x, j) => x - k * f[j]);
      return { ini: mat(A), p: [
        [`Multiplicás la fila 1 por ${M(k)}`, 'Es una cuenta aparte: la fila 1 no cambia en la matriz.', `${M(k)}·F₁ = ${n(vs(f.map(x => k * x)))}`, f.map(x => `${M(k)}·${par(x)} = ${M(k * x)}`).join(' &nbsp; ')],
        ['Se la restás a la fila 2, número por número', 'Primero con primero, segundo con segundo, tercero con tercero.', n(vs(r)), g.map((x, j) => `${menos(x, k * f[j])} = ${M(r[j])}`).join(' &nbsp; ')]] };
    },
    tamano({ m, k, p: q }) {
      return { ini: `(${m} × ${t(k)})·(${t(k)} × ${q})`, p: [
        ['Mirás los dos números del medio', `Las columnas de A y las filas de B tienen que ser iguales. Son ${k} y ${k}: se puede multiplicar.`, `${k} = ${k}`],
        ['Tachás los del medio y quedan los de afuera', 'Las filas de A y las columnas de B.', n(`${m}×${q}`)]] };
    },
    // ---------- 3 · determinantes ----------
    det2x2({ A }) {
      const [[a, b], [c, d]] = A;
      return { ini: `det ${mat(A)}`, p: [
        ['Multiplicás la diagonal que baja', 'De arriba a la izquierda a abajo a la derecha.', N(a * d), `${M(a)}·${par(d)} = ${M(a * d)}`], ['Multiplicás la otra diagonal', 'De arriba a la derecha a abajo a la izquierda.', N(b * c), `${M(b)}·${par(c)} = ${M(b * c)}`],
        ['Restás: la primera menos la segunda', b * c < 0 ? 'Restar un negativo es sumar.' : 'En ese orden, siempre.', N(a * d - b * c), `${menos(a * d, b * c)} = ${M(a * d - b * c)}`]] };
    },
    det3x3({ A }) {
      const [[a, b, c], [e, f, g], [h, i, j]] = A, m = [f * j - g * i, e * j - g * h, e * i - f * h], d = a * m[0] - b * m[1] + c * m[2], q = (x, y, z, w) => `${M(x)}·${par(w)} − ${par(y)}·${par(z)}`;
      return { ini: `det ${mat(A)}`, p: [
        [`Primero el ${M(a)}: tapás su fila y su columna`, 'Queda una matriz de 2×2. Calculás su determinante.', `${mat([[f, g], [i, j]])} → ${N(m[0])}`, `${q(f, g, i, j)} = ${M(m[0])}`],
        [`Ahora el ${M(b)}: tapás su fila y su columna`, 'Quedan la primera y la tercera columna.', `${mat([[e, g], [h, j]])} → ${N(m[1])}`, `${q(e, g, h, j)} = ${M(m[1])}`],
        [`Ahora el ${M(c)}: tapás su fila y su columna`, 'Quedan las dos primeras columnas.', `${mat([[e, f], [h, i]])} → ${N(m[2])}`, `${q(e, f, h, i)} = ${M(m[2])}`],
        ['Multiplicás cada número por su determinante, con signos +, −, +', 'El del medio va restando. Es lo que más se olvida.', t(`${n(`${M(a)}·${par(m[0])}`)} − ${n(`${par(b)}·${par(m[1])}`)} + ${n(`${par(c)}·${par(m[2])}`)}`)],
        ['Hacés la cuenta', 'Primero las multiplicaciones.', N(d), `${M(a * m[0])} − ${par(b * m[1])} + ${par(c * m[2])} = ${M(d)}`]] };
    },
    detProp({ v, m, a, b, k }) {
      const x = a => `det A = ${t(M(a))}`;
      if (v === 0) return { ini: `${x(a)} &nbsp; det B = ${t(M(b))}`, p: [['Usás la propiedad del producto', 'El determinante de un producto es el producto de los determinantes. El tamaño no importa.', 'det(A·B) = det A · det B'], ['Ponés los números', 'Con su signo.', `det(A·B) = ${t(n(`${M(a)}·${par(b)}`))}`], ['Multiplicás', 'Es el resultado.', N(a * b), `${M(a)}·${par(b)} = ${M(a * b)}`]] };
      if (v === 1) return { ini: `${x(a)} &nbsp; <small>A es ${m}×${m}</small>`, p: [[`Pensás qué le pasa a cada fila`, `Las ${m} filas quedan multiplicadas por ${M(k)}, no una sola.`, `${m} <small>filas por</small> ${N(k)}`], ['Sacás el número una vez por cada fila', `Son ${m}: queda elevado a la ${m}.`, `det(${M(k)}A) = ${t(n(`${par(k)}${sup(m)}`))}·${par(a)}`], ['Hacés la cuenta', 'Primero la potencia.', N(k ** m * a), `${par(k)}${sup(m)} = ${M(k ** m)} &nbsp; ${M(k ** m)}·${par(a)} = ${M(k ** m * a)}`]] };
      if (v === 2) return { ini: x(a), p: [['Pensás qué es trasponer', 'Las filas pasan a ser columnas, como reflejar en la diagonal.', 'Aᵀ'], ['Probás en una de 2×2', 'Las diagonales quedan con los mismos números, así que el resultado es el mismo.', `${mat([['a', 'b'], ['c', 'd']])} → ${mat([['a', 'c'], ['b', 'd']])}`, 'a·d − b·c = a·d − c·b'], ['No cambia nada', 'Vale para cualquier tamaño.', `det(Aᵀ) = ${N(a)}`]] };
      return { ini: x(a), p: [['Escribís qué cumple la inversa', 'Una matriz por su inversa da la identidad, y la identidad tiene determinante 1.', 'det A · det(A⁻¹) = 1'], ['Ponés el número que conocés', 'Queda una ecuación.', `${t(M(a))}·det(A⁻¹) = 1`], [`Dividís por ${M(a)}`, a === 1 ? 'Dividir por 1 no cambia nada.' : a === -1 ? 'Más dividido menos da menos.' : `Es el inverso del número.`, `det(A⁻¹) = ${n(fq(1, a))}`, `1 : (${M(a)}) = ${fr(1, a)}`]] };
    },
    detCero({ c, k }) {
      return { ini: mat([[1, t('k')], [c, c * k]]), p: [
        ['Usás la condición', 'Una matriz no es invertible cuando su determinante vale 0.', 'det A = 0'], ['Escribís el determinante', 'Diagonal principal menos la otra.', `${n(`1·${par(c * k)} − ${t(`${par(c)}·k`)}`)} = 0`],
        ['Pasás el término con k al otro lado', 'Estaba restando: pasa sumando.', `${M(c * k)} = ${c === 1 ? 'k' : `${t(M(c))}·k`}`], [c === 1 ? 'Ya quedó sola' : `Dividís por ${M(c)}`, c === 1 ? 'No hay nada más que hacer.' : 'La k queda sola.', `k = ${N(k)}`, `${M(c * k)} : ${par(c)} = ${M(k)}`]], ver: `Con k = ${M(k)}: 1·${par(c * k)} − ${par(c)}·${par(k)} = 0`, e: [{ k }] };
    },
    // ---------- 4 · espacios vectoriales ----------
    independientes({ sets, ok }) {
      const S = sets.map(vec), tres = S[0].length === 3, det = tres ? det3 : det2, B = vec(ok);
      const cu = V => tres ? '' : `${M(V[0][0])}·${par(V[1][1])} − ${par(V[0][1])}·${par(V[1][0])} = ${M(det(V))}`;
      return { ini: `<small>¿cuál tiene</small> ${t('det ≠ 0')}<small>?</small>`, p: [
        ['Ponés los vectores de cada conjunto como filas de una matriz', `Si el determinante da 0, alguno sale de los otros: son dependientes. Si no da 0, son independientes.`, mat(B)],
        ...sets.map((s, i) => [s, S[i]]).filter(([s]) => s !== ok).map(([s, V]) => { const k = tres ? null : fr(...(V[0][0] ? [V[1][0], V[0][0]] : [V[1][1], V[0][1]])); return [`Probás ${s}`, tres ? 'Da 0: un vector se arma con los otros dos. Descartado.' : `Da 0: el segundo es el primero por ${k}. Descartado.`, `det = ${n(0)}`, cu(V)] }),
        [`Probás ${ok}`, 'No da 0: ninguno se arma con los demás.', `det = ${N(det(B))}`, cu(B)], ['Es ese', 'Es el único independiente.', n(ok)]] };
    },
    dimPlano({ a, b, c }) {
      return { ini: `${t(poly([a, b, c], ['x', 'y', 'z']))} = 0 &nbsp; <small>en ℝ³</small>`, p: [['Contás las variables', 'En ℝ³ hay tres: x, y, z. Sin condiciones, la dimensión es 3.', n(3)], ['Contás las ecuaciones', 'Hay una. Con ella despejás una variable a partir de las otras.', n(1)], ['Restás', 'Quedan dos variables para elegir libremente: es un plano.', n(2), '3 − 1 = 2']] };
    },
    dimMatrices({ m, k }) {
      return { ini: `<small>matrices de</small> ${t(m)} × ${t(k)}`, p: [['Pensás cuántos lugares tiene la matriz', 'Cada lugar se llena con el número que quieras, sin depender de los otros.', `${n(m)} <small>filas</small>, ${n(k)} <small>columnas</small>`], ['Multiplicás', 'Cada lugar suma una dimensión.', n(m * k), `${m}·${k} = ${m * k}`]] };
    },
    dimPolinomios({ k }) {
      return { ini: `a₀ + a₁x + … + ${t(`a${'₀₁₂₃₄₅₆'[k]}x${sup(k)}`)}`, p: [['Contás los coeficientes', `Uno por cada potencia, desde x${sup(k)} hasta x${sup(1)}: son ${k}.`, n(k)], ['Agregás el número solo', 'Es el que más se olvida: también se elige libremente.', t(`${k} + ${n(1)}`)], ['Sumás', `Una base es {1, x, …, x${sup(k)}}.`, n(k + 1), `${k} + 1 = ${k + 1}`]] };
    },
    dimGenerado({ u, w, v }) {
      return { ini: `${vs(u)}, ${vs(w)}, ${t(vs(v))}`, p: [['Buscás si alguno sale de los otros', 'Sumás los dos primeros, número por número.', `${vs(u)} + ${vs(w)} = ${n(vs(v))}`, u.map((x, i) => `${M(x)} + ${par(w[i])} = ${M(v[i])}`).join(' &nbsp; ')], ['Lo sacás', 'El tercero no agrega ninguna dirección nueva.', `${n(vs(u))}, ${n(vs(w))}`], ['Mirás si los dos que quedan son múltiplos', 'No hay un número que lleve de uno al otro: son independientes.', n(2)]] };
    },
    coordenadas({ b1, b2, v, al, be }) {
      const [p1, c] = b1, [b, d] = b2, r = v[1] - c * v[0];
      return { ini: `α·${vs(b1)} + β·${vs(b2)} = ${t(vs(v))}`, p: [
        ['Escribís una ecuación por cada componente', 'Buscás cuántas veces entra cada vector de la base.', lin(`α${tl(b, 'β')} = ${M(v[0])}`, `${c ? term(c, 'α', true) : ''}${term(d, 'β', !c)} = ${M(v[1])}`)],
        c ? [`A la segunda le restás ${c === 1 ? 'la primera' : `${M(c)} veces la primera`}`, 'Así se va la α.', `${n('β')} = ${N(r)}`, `${M(v[1])} − ${par(c)}·${par(v[0])} = ${M(r)}`] : ['La segunda no tiene α', 'Ya te da la β.', `β = ${N(be)}`],
        [`Ponés β = ${M(be)} en la primera`, 'Queda solo la α.', `α${b < 0 ? ' − ' : ' + '}${Math.abs(b) === 1 ? '' : Math.abs(b) + '·'}${n(par(be))} = ${M(v[0])}`], ['Despejás α', 'Pasás el número al otro lado.', `α = ${N(al)}`, `${M(v[0])} − ${par(b)}·${par(be)} = ${M(al)}`],
        ['Escribís las coordenadas', 'En el orden de la base: primero α y después β.', n(vs([al, be]))]], ver: `${M(al)}·${par(p1)} + ${par(be)}·${par(b)} = ${M(v[0])} &nbsp; ${M(al)}·${par(c)} + ${par(be)}·${par(d)} = ${M(v[1])}`, e: [{ 'α': al, 'β': be }] };
    },
    dimSuma({ a, b, i }) {
      return { ini: `<small>dim S =</small> ${t(a)} &nbsp; <small>dim T =</small> ${t(b)} &nbsp; <small>en común</small> ${t(i)}`, p: [['Sumás las dos dimensiones', 'Es lo que aporta cada subespacio.', t(n(a + b)), `${a} + ${b} = ${a + b}`], ['Restás lo que tienen en común', i ? `La intersección la contaste dos veces: una en S y otra en T.` : 'No tienen nada en común: no hay nada repetido.', n(a + b - i), `${a + b} − ${i} = ${a + b - i}`]] };
    },
    // ---------- 5 · transformaciones ----------
    matDeT({ a, b, c, d }) {
      return { ini: `T(x, y) = (${poly([a, b], ['x', 'y'])}, ${poly([c, d], ['x', 'y'])})`, p: [
        ['Calculás T(1, 0)', 'Cambiás x por 1 e y por 0: quedan los números que acompañan a la x.', `T(1, 0) = ${n(vs([a, c]))}`], ['Lo ponés como primera columna', 'Parado, no acostado.', mat([[N(a), _], [N(c), _]])],
        ['Calculás T(0, 1)', 'Ahora x es 0 e y es 1: quedan los que acompañan a la y.', `T(0, 1) = ${n(vs([b, d]))}`], ['Lo ponés como segunda columna', 'La matriz está completa.', mat([[a, N(b)], [c, N(d)]])]] };
    },
    matVector({ A, v }) {
      const w = A.map(r => dot(r, v));
      return { ini: `${mat(A)}·${mat(v.map(x => [x]))}`, p: [
        ['Multiplicás la primera fila por el vector', 'Primero con primero, segundo con segundo, tercero con tercero, y sumás.', `(${N(w[0])}, ${_})`, `${pr1(A[0], v)} = ${M(w[0])}`], ['Hacés lo mismo con la segunda fila', 'Da la segunda componente.', n(vs(w)), `${pr1(A[1], v)} = ${M(w[1])}`]] };
    },
    nucleoImagen({ D, r, m, nucleo }) {
      const a = nucleo ? r : D - r, x = D - a;
      return { ini: `T: ℝ${sup(t(D))} → ℝ${sup(m)} &nbsp; <small>dim ${nucleo ? 'Im' : 'Nu'} =</small> ${t(a)}`, p: [
        ['Escribís el teorema de la dimensión', 'Lo que se aplasta (núcleo) más lo que sobrevive (imagen) es todo lo que había al salir.', 'dim Nu + dim Im = dim <small>del dominio</small>'], ['Ponés los números', `El dominio es de donde sale T: ℝ${sup(D)}. El ${m} del otro lado no se usa.`, nucleo ? `dim Nu + ${t(n(r))} = ${n(D)}` : `${t(n(a))} + dim Im = ${n(D)}`],
        [`Restás ${a}`, 'Lo que falta para llegar al total.', `dim ${nucleo ? 'Nu' : 'Im'} = ${n(x)}`, `${D} − ${a} = ${x}`]] };
    },
    nucleoVector({ a, b, k }) {
      const g = gcd(a, b), y = a / g, x = -b / g;
      return { ini: `${mat([[a, b], [k * a, k * b]])}·v = 0`, p: [
        ['Escribís las dos ecuaciones', 'El núcleo son los vectores que T manda al 0.', lin(`${poly([a, b], ['x', 'y'])} = 0`, `${poly([k * a, k * b], ['x', 'y'])} = 0`)], ['Tirás la segunda', `Es la primera multiplicada por ${M(k)}: no dice nada nuevo.`, `${t(poly([a, b], ['x', 'y']))} = 0`],
        ['Intercambiás los números y le cambiás el signo a uno', 'Es un truco para que la suma dé 0 seguro.', t(n(vs([-b, a]))), `${M(a)}·${par(-b)} + ${par(b)}·${par(a)} = 0`], g > 1 ? [`Dividís los dos por ${g}`, 'Cualquier múltiplo sirve: elegís el más simple.', n(vs([x, y]))] : ['Leés el vector', 'Todos sus múltiplos también están en el núcleo.', n(vs([x, y]))]], ver: `${M(a)}·${par(x)} + ${par(b)}·${par(y)} = 0`, e: [{ x, y }] };
    },
    // ---------- 6 · autovalores ----------
    autovalores({ A, l1, l2 }, ok) {
      const T1 = l1 + l2, D = l1 * l2, [[a, b], [c, d]] = A, f = l => l ? `(λ${tl(-l)})` : 'λ';
      return { ini: `A = ${mat(A)}`, p: [
        ['Sumás la diagonal: la traza', 'Es la suma de los autovalores.', `tr A = ${N(T1)}`, `${M(a)} + ${par(d)} = ${M(T1)}`], ['Calculás el determinante', 'Es el producto de los autovalores.', `det A = ${N(D)}`, `${M(a)}·${par(d)} − ${par(b)}·${par(c)} = ${M(D)}`],
        ['Escribís el polinomio característico', 'Es λ² − (traza)·λ + determinante. Lo igualás a 0.', `${t(n(poly([1, -T1, D], ['λ²', 'λ', ''])))} = 0`], ['Factorizás', `Buscás dos números que sumados den ${M(T1)} y multiplicados ${M(D)}.`, `${n(f(l1))}${l1 && l2 ? '' : '·'}${n(f(l2))} = 0`], ['Leés las soluciones', 'Cada factor da 0 en un autovalor.', n(ok)]], e: [{ 'λ': l1 }, { 'λ': l2 }] };
    },
    polCaract({ A }, ok) {
      const [[a, b], [c, d]] = A;
      return { ini: `det ${mat([[`${M(a)} − ${t('λ')}`, b], [c, `${M(d)} − ${t('λ')}`]])}`, p: [
        ['Sumás la diagonal: la traza', 'Va a acompañar a la λ, con el signo cambiado.', `tr A = ${N(a + d)}`, `${M(a)} + ${par(d)} = ${M(a + d)}`], ['Calculás el determinante de A', 'Va a ser el número solo.', `det A = ${N(a * d - b * c)}`, `${M(a)}·${par(d)} − ${par(b)}·${par(c)} = ${M(a * d - b * c)}`],
        ['Armás el polinomio', 'λ² − (traza)·λ + determinante. Ojo con el signo de la traza.', n(ok)]] };
    },
    autovector({ A, ev, l, ops }) {
      const im = v => A.map(r => dot(r, v)), L = [...ops.map(vec).map(x => x[0]).filter(v => vs(v) !== vs(ev)), ev];
      return { ini: `${mat(A)}·v = λ·${t('v')}`, p: [
        ['Pensás qué buscás', 'Un vector que al multiplicarlo por A quede en la misma dirección: el mismo vector por un número.', `A·v = ${t(n('λ'))}·v`],
        ...L.map(v => { const w = im(v), si = v === ev, i = v[0] ? 0 : 1, r = w[i] / v[i]; return [`Probás ${vs(v)}`, si ? `Quedó multiplicado por ${M(l)} en las dos componentes: sirve.` : v[i] && Number.isInteger(r) ? `Para la ${i ? 'segunda' : 'primera'} componente habría que multiplicar por ${M(r)}, pero eso no da la otra: no sirve.` : 'Ningún número lleva de uno al otro: no sirve.', si ? n(vs(v)) : `A·${vs(v)} = ${n(vs(w))}`, si ? `A·${vs(v)} = ${vs(w)} = ${M(l)}·${vs(v)}` : A.map((r, j) => `${pr1(r, v)} = ${M(w[j])}`).join(' &nbsp; ')] })] };
    },
    autoTraza({ L, det }) {
      const r = det ? L.reduce((a, b) => a * b, 1) : L.reduce((a, b) => a + b, 0), e = det ? L.map((x, i) => i ? par(x) : M(x)).join('·') : L.map((x, i) => i ? par(x) : M(x)).join(' + ');
      return { ini: `λ: ${L.map(x => t(M(x))).join(', ')}`, p: [[det ? 'Pensás en la matriz diagonal con esos números' : 'Pensás en la matriz diagonal con esos números', 'Tiene los mismos autovalores, y también la misma traza y el mismo determinante.', mat(L.map((x, i) => L.map((y, j) => i === j ? N(x) : 0)))], [det ? 'Multiplicás la diagonal' : 'Sumás la diagonal', det ? 'El determinante es el producto de los autovalores.' : 'La traza es la suma de los autovalores.', t(n(e))], ['Hacés la cuenta', 'Con los signos.', N(r), `${e} = ${M(r)}`]] };
    },
    noDiagonal: (_d, ok) => ({ ini: `A = ${mat([[1, 1], [0, 1]])}`, p: [['Buscás los autovalores', 'Es triangular: están en la diagonal. El 1 aparece dos veces.', `λ = ${n(1)} <small>(doble)</small>`], ['Buscás los autovectores: restás 1 en la diagonal', 'Querés los vectores que esta matriz manda al 0.', `${mat([[N(0), 1], [0, N(0)]])}·v = 0`], ['Escribís la ecuación', 'La primera fila dice que la segunda componente es 0. La primera es libre.', `y = ${n(0)}`], ['Contás cuántos independientes hay', 'Son todos múltiplos de (1, 0): hay uno solo, y para diagonalizar hacían falta dos.', n(ok)]] }),
    // ---------- 7 · producto interno ----------
    interno({ u, v }) {
      const L = u.map((x, i) => x * v[i]), S = dot(u, v);
      return { ini: `⟨${vs(u)}, ${vs(v)}⟩`, p: [['Multiplicás componente por componente', 'Primero con primero, segundo con segundo, tercero con tercero.', L.map(x => n(M(x))).join(' &nbsp; '), u.map((x, i) => `${M(x)}·${par(v[i])} = ${M(L[i])}`).join(' &nbsp; ')], ['Sumás los tres resultados', 'Da un solo número, no un vector.', N(S), `${suma(L)} = ${M(S)}`]] };
    },
    ortogonalK({ a, k, b, c, d, e }) {
      const z = a * c + b * e, p = [['Escribís el producto interno igualado a 0', 'Ortogonales quiere decir que forman 90°, y ahí el producto interno vale 0.', `${t(`${M(a)}·${par(c)}`)} + ${n('k')}·${par(d)} + ${t(`${par(b)}·${par(e)}`)} = ${n(0)}`], ['Resolvés lo que no tiene k', 'Son dos multiplicaciones y una suma.', `${term(d, 'k', true)}${z ? t(n(tl(z))) : ''} = 0`, `${M(a * c)} + ${par(b * e)} = ${M(z)}`]];
      if (z) p.push([quitar(z), 'Para dejar solo al término con k.', `${d === 1 ? 'k' : term(d, 'k', true)} = ${N(-z)}`]);
      if (d !== 1) p.push([`Dividís por ${M(d)}`, 'La k queda sola.', `k = ${N(k)}`, `${M(-z)} : ${par(d)} = ${M(k)}`]); else if (!z) p.push(['Ya quedó sola', 'No hay nada más que hacer.', `k = ${N(k)}`]);
      return { ini: `(${M(a)}, ${t('k')}, ${M(b)}) ⟂ ${vs([c, d, e])}`, p, e: [{ k }] };
    },
    gramSchmidt({ u1, u2 }) {
      const d = dot(u2, u1), m = dot(u1, u1), c = d / m, w = u2.map((x, i) => x - c * u1[i]);
      return { ini: `w₂ = u₂ − ${F(t('⟨u₂, u₁⟩'), t('‖u₁‖²'))}·u₁`, p: [
        ['Calculás ⟨u₂, u₁⟩', 'Multiplicás componente por componente y sumás.', F(N(d), '‖u₁‖²'), `${pr1(u2, u1)} = ${M(d)}`], ['Calculás ‖u₁‖²', 'Es la suma de los cuadrados.', t(F(M(d), n(m))), `${u1.map(x => par(x) + '²').join(' + ')} = ${m}`],
        ['Dividís', `Es cuántas veces u₁ está metido en u₂.`, `w₂ = ${vs(u2)} − ${t(`${n(par(c))}·${vs(u1)}`)}`, `${M(d)} : ${m} = ${M(c)}`], ['Multiplicás u₁ por ese número', 'Cada componente.', `w₂ = ${vs(u2)} − ${n(vs(u1.map(x => c * x || 0)))}`],
        ['Restás componente por componente', 'Lo que queda es perpendicular a u₁.', n(vs(w)), u2.map((x, i) => `${menos(x, c * u1[i] || 0)} = ${M(w[i])}`).join(' &nbsp; ')]], ver: `⟨w₂, u₁⟩: ${pr1(w, u1)} = 0` };
    },
    angulo({ u, v }, ok) {
      const d = dot(u, v), a = dot(u, u), b = dot(v, v), r = x => Number.isInteger(Math.sqrt(x)) ? Math.sqrt(x) : '√' + x;
      return { ini: `cos θ = ${F(t('⟨u, v⟩'), t('‖u‖·‖v‖'))}`, p: [['Calculás el producto interno', 'Componente por componente, y sumás.', `cos θ = ${F(N(d), t('‖u‖·‖v‖'))}`, `${pr1(u, v)} = ${M(d)}`], ...(d ? [['Calculás los dos largos', 'La raíz de la suma de los cuadrados.', `cos θ = ${F(d, n(`${r(a)}·${r(b)}`))}`, `√(1² + 0²) = 1 &nbsp; √(1² + 1²) = √2`], ['Buscás qué ángulo tiene ese coseno', '1/√2 es lo mismo que √2/2: es un valor notable.', `θ = ${n(ok)}`]] : [['Mirás el resultado', 'Si arriba da 0, el coseno es 0. No hace falta calcular los largos.', `cos θ = ${n(0)}`], ['Buscás qué ángulo tiene coseno 0', 'Son perpendiculares.', `θ = ${n(ok)}`]])] };
    }
  };
});
