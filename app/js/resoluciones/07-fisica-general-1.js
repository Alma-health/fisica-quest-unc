// Física Quest UNC · Resolución paso a paso de Física General I (cómo se escribe un tipo: js/resolucion.js).
FQ.resolver(({ t, n, N, F, fq, tl, lin, marca, mat, simp, fm }) => {
  const s = x => ` <small>${x}</small>`, G = 'g = 10 m/s²', busca = (d, b) => `<small>${d}</small><br>${t(b)} = <small>?</small>`;
  // último renglón "b = a/c": división y, si hace falta, simplificar
  const cociente = (b, a, c, u, por) => [['Hacés la división', por, `${b} = ${F(N(a), N(c))}${s(u)}`], ...simp(a, c, `${b} = `)];
  return {
    // ---------- 1 · Newton ----------
    fuerza: ({ m, a }) => fm(`m = ${m} kg · a = ${a} m/s²`, 'F', 'm·a', 'Segunda ley de Newton: más masa o más aceleración piden más fuerza.', `${m}·${a}`, m * a, 'N'),
    aceleracion: ({ m, a }) => fm(`F = ${m * a} N · m = ${m} kg`, 'a', 'F/m', 'Es la segunda ley, F = m·a, con la a despejada: la m pasa dividiendo.', `${m * a}/${m}`, a, 'm/s²'),
    resultante: ({ a, b, c }) => fm(`fuerzas perpendiculares de ${a} N y ${b} N`, 'F', '√(F₁² + F₂²)', 'Forman un ángulo recto: la resultante es la hipotenusa. No se suman derecho.', [`√(${a}² + ${b}²)`, ['Resolvés los cuadrados', 'Uno por uno.', `√(${a * a} + ${b * b})`], ['Sumás adentro de la raíz', 'Primero se suma y después se saca la raíz.', `√${c * c}`]], c, 'N', `${c}·${c} = ${c * c}.`),
    caida: ({ h, k, d = 'se suelta desde' }) => fm(`${d} ${h} m · ${G}`, 'v', '√(2·g·h)', 'La energía de altura se convierte en velocidad: m·g·h = m·v²/2. La masa se cancela.', [`√(2·10·${h})`, ['Multiplicás adentro de la raíz', 'Todo eso va antes que la raíz.', `√${20 * h}`]], 10 * k, 'm/s', `${10 * k}·${10 * k} = ${20 * h}.`),
    peso: ({ m }) => fm(`m = ${m} kg · ${G}`, 'P', 'm·g', 'El peso es la fuerza con que la Tierra atrae a esa masa.', `${m}·10`, 10 * m, 'N'),
    // ---------- 2 · aplicaciones ----------
    planoLiso: () => fm(`sen θ = 3/5 · sin rozamiento · ${G}`, 'a', 'g·sen θ', 'Solo empuja la parte del peso que va a lo largo del plano: m·g·sen θ. La masa se cancela.', ['10·3/5', ['Multiplicás arriba', '10 por 3.', '30/5']], 6, 'm/s²'),
    planoNormal: ({ m }) => fm(`m = ${m} kg · cos θ = 4/5 · ${G}`, 'N', 'm·g·cos θ', 'La normal equilibra la parte del peso que aprieta contra el plano.', [`${m}·10·4/5`, ['Multiplicás arriba', `${m}·10·4.`, `${40 * m}/5`]], 8 * m, 'N'),
    planoRoce: () => ({ ini: busca(`sen θ = 3/5 · cos θ = 4/5 · μ = 1/4 · ${G}`, 'a'), p: [['Calculás lo que empuja para abajo', 'Es g·sen θ: la parte del peso a lo largo del plano, por cada kg.', `<small>baja</small> ${n(6)}`, '10·3/5 = 6'], ['Calculás lo que frena el rozamiento', 'Es μ·g·cos θ: depende de cuánto aprieta contra el plano.', `<small>frena</small> ${n(2)}`, '1/4·10·4/5 = 2'], ['Restás', 'El rozamiento va en contra del movimiento.', `a = ${t(`${n(6)} − ${n(2)}`)}`], ['Hacés la cuenta', 'La masa se canceló en todos lados.', `a = ${n(4)}${s('m/s²')}`, '6 − 2 = 4']] }),
    polea({ m1, m2, tension }) {
      const M0 = m1 + m2, p = [['Buscás qué fuerza mueve a todo', 'Solo tira el peso del que cuelga. El de la mesa no tiene rozamiento.', `F = ${n(10 * m2)}${s('N')}`, `${m2}·10 = ${10 * m2}`], ['Sumás las masas que se mueven', 'Están atados: aceleran juntos.', `m = ${n(M0)}${s('kg')}`, `${m1} + ${m2} = ${M0}`]];
      if (!tension) return { ini: busca(`mesa ${m1} kg · cuelga ${m2} kg · ${G}`, 'a'), p: [...p, ['Dividís la fuerza por la masa', 'Es la segunda ley: a = F/m.', `a = ${F(n(10 * m2), n(M0))}${s('m/s²')}`], ...simp(10 * m2, M0, 'a = ')] };
      return { ini: busca(`mesa ${m1} kg · cuelga ${m2} kg · ${G}`, 'T'), p: [...p, ['Dividís para tener la aceleración', 'Es la segunda ley: a = F/m.', `a = ${t(n(F(10 * m2, M0)))}${s('m/s²')}`], ['Mirás solo el bloque de la mesa', 'Lo único que tira de él es la cuerda. Entonces la tensión es su masa por la aceleración.', `T = ${t(`${n(m1)}·${F(10 * m2, M0)}`)}`], ['Multiplicás', 'El número multiplica a lo de arriba.', `T = ${F(n(10 * m1 * m2), M0)}${s('N')}`, `${m1}·${10 * m2} = ${10 * m1 * m2}`], ...simp(10 * m1 * m2, M0, 'T = ')] };
    },
    empujeRoce({ m, k, Fu }) {
      return { ini: busca(`F = ${Fu} N · m = ${m} kg · μ = ${dec(k / 10)} · ${G}`, 'a'), p: [['Calculás la normal', 'El piso es horizontal: sostiene todo el peso.', `N = ${t(n(10 * m))}${s('N')}`, `${m}·10 = ${10 * m}`], ['Calculás el rozamiento', 'Es μ por la normal.', `f = ${t(n(k * m))}${s('N')}`, `${dec(k / 10)}·${10 * m} = ${k * m}`], ['Restás para tener la fuerza neta', 'El rozamiento va en contra de tu empujón.', `${t(n(Fu - k * m))}${s('N')}`, `${Fu} − ${k * m} = ${Fu - k * m}`], ['Dividís por la masa', 'Segunda ley: a = F/m.', `a = ${F(n(Fu - k * m), n(m))}${s('m/s²')}`], ...simp(Fu - k * m, m, 'a = ')] };
    },
    centripeta: ({ m, v, r }) => ({ ini: busca(`m = ${m} kg · v = ${v} m/s · r = ${r} m`, 'F'), p: [['Elegís la fórmula', 'Es la fuerza que lo hace doblar, hacia el centro.', `F = ${t('m·v²/r')}`], ['Cambiás cada letra por su número', 'El cuadrado es solo de la velocidad.', `F = ${F(t(n(`${m}·${v}²`)), n(r))}`], ['Resolvés arriba', 'Primero el cuadrado.', `F = ${F(n(m * v * v), r)}${s('N')}`, `${m}·${v * v} = ${m * v * v}`], ...simp(m * v * v, r, 'F = ')] }),
    // ---------- 3 · gravitación ----------
    gravEscala({ a, d }, ok) {
      const D = d === .5 ? '1/2' : d;
      return { ini: `<small>masa por ${a} · distancia por ${D}</small><br>${t('F′')} = <small>?</small>`, p: [['Escribís la ley de gravitación', 'La fuerza crece con las masas y baja con el cuadrado de la distancia.', `F = G·${F('m₁·m₂', 'd²')}`], ['Ponés los cambios en su lugar', `La masa está arriba. La distancia está abajo y al cuadrado: el ${D} también se eleva.`, `F′ = ${F(n(a), t(n(`(${D})²`)))}·F`], ['Resolvés el cuadrado', 'Va con lo de abajo.', `F′ = ${t(F(a, n(d === .5 ? '1/4' : d * d)))}·F`], [d === .5 ? 'Dividir por 1/4 es multiplicar por 4' : 'Acomodás la fracción', d === .5 ? 'Más cerca, la fuerza es mucho mayor.' : gcd(a, d * d) > 1 ? `Dividís arriba y abajo por ${gcd(a, d * d)}.` : 'Ya no se puede simplificar más.', n(ok), d === .5 ? `${a}·4 = ${4 * a}` : `${a}/${d * d} = ${fr(a, d * d)}`]] };
    },
    gravAltura({ k }) {
      return { ini: busca(`altura h = ${k === 1 ? '' : k}R · en la superficie, 10 m/s²`, 'g'), p: [['Calculás la distancia al centro de la Tierra', 'Se mide desde el centro, no desde el piso: hay que sumar el radio.', `R + ${k === 1 ? '' : k}R = ${t(n(k + 1))}R`], ['Elevás al cuadrado', `La gravedad baja con el cuadrado de la distancia: estás ${k + 1} veces más lejos.`, `g = ${F(10, t(n(`${k + 1}²`)))}`], ['Resolvés abajo', 'Es cuántas veces más débil.', `g = ${F(10, n((k + 1) ** 2))}${s('m/s²')}`], ...simp(10, (k + 1) ** 2, 'g = ')] };
    },
    kepler({ k }) {
      return { ini: `<small>radio</small> ${t(k * k)} <small>veces más grande</small>`, p: [['Usás la tercera ley de Kepler', 'El período al cuadrado crece como el radio al cubo.', `T² = ${t(n(`${k * k}³`))}`], ['Resolvés el cubo', `${k * k} por sí mismo, tres veces.`, `T² = ${t(n(k ** 6))}`, `${k * k}³ = ${k ** 6}`], ['Sacás la raíz', 'Te piden T, no T².', `T = ${n(k ** 3)} <small>veces</small>`, `√${k ** 6} = ${k ** 3}`]] };
    },
    // ---------- 4 · oscilaciones ----------
    resorteT({ m, k, w }, ok) {
      return { ini: busca(`m = ${m} kg · k = ${k} N/m`, 'T'), p: [['Dividís k por m', 'Un resorte más duro oscila más rápido; una masa más grande, más lento.', `ω² = ${t(n(w * w))}`, `${k} : ${m} = ${w * w}`], ['Sacás la raíz', 'Es la velocidad angular de la oscilación.', `ω = ${t(n(w))}${s('rad/s')}`, `√${w * w} = ${w}`], ['Dividís 2π por ω', 'Una oscilación completa son 2π.', `T = ${F('2π', n(w))}`], [w === 1 ? 'Acomodás' : 'Simplificás', w === 1 ? 'Dividir por 1 no cambia nada.' : `2 y ${w} se dividen por 2.`, `T = ${n(ok)}${s('s')}`]] };
    },
    masMax({ A, w, ac }) {
      return { ini: `x(t) = ${t(A)}·cos(${t(w)}t)`, p: [['Leés la amplitud y ω', 'La amplitud está adelante y ω acompaña a la t.', `A = ${n(A)} &nbsp; ω = ${n(w)}`], [ac ? 'Derivás dos veces' : 'Derivás', ac ? 'Cada vez que derivás, ω sale multiplicando.' : 'ω sale multiplicando.', ac ? `a(t) = −${t(`${A}·${n(`${w}²`)}`)}·cos(${w}t)` : `v(t) = −${t(`${A}·${n(w)}`)}·sen(${w}t)`], ['Usás que el seno y el coseno llegan como mucho a 1', 'El máximo es entonces el número que está adelante, sin el signo.', t(n(ac ? `${A}·${w * w}` : `${A}·${w}`))], ['Hacés la cuenta', ac ? 'Pasa en los extremos.' : 'Pasa al cruzar por el centro.', `${n(ac ? A * w * w : A * w)}${s(ac ? 'm/s²' : 'm/s')}`, ac ? `${A}·${w * w} = ${A * w * w}` : `${A}·${w} = ${A * w}`]] };
    },
    resorteE: ({ k, A }) => fm(`k = ${k} N/m · A = ${A} m`, 'E', 'k·A²/2', 'En el extremo está quieto: toda la energía está en el resorte.', [`${k}·${A}²/2`, ['Resolvés el cuadrado', 'El cuadrado es solo de la amplitud.', `${k}·${A * A}/2`]], k * A * A / 2, 'J'),
    pendulo({ k, largo }, ok) {
      return { ini: `T = 2π·√(${t('L/g')})`, p: largo ? [['Mirás dónde está la longitud', 'Está adentro de la raíz.', `√(${t(n(`${k * k}·L`))}/g)`], ['Separás la raíz', 'La raíz de un producto es el producto de las raíces.', `${t(n('√' + k * k))}·√(L/g)`], ['Sacás la raíz', `Lo demás quedó igual que antes.`, `<small>${ok.replace(/ \d+$/, '')}</small> ${n(k)}`, `√${k * k} = ${k}`]] : [['Mirás qué aparece en la fórmula', 'Está la longitud L y la gravedad g.', `<small>depende de</small> ${n('L')} <small>y</small> ${n('g')}`], ['Buscás la masa', 'No aparece: una masa más pesada también cuesta más de mover, y se compensa.', n(ok)]] };
    },
    // ---------- 5 · momento lineal ----------
    retroceso({ m1, m2, vb, u }) {
      return { ini: busca(`persona ${m2} kg · bolsa ${m1} kg a ${vb} m/s`, 'v'), p: [['Calculás el momento al principio', 'Todo estaba quieto.', `p = ${n(0)}`], ['Escribís que al final tiene que seguir siendo 0', 'Lo que se lleva la bolsa para adelante, lo lleva la persona para atrás.', `${t(n(`${m1}·${vb}`))} = ${m2}·v`], ['Multiplicás', 'Es el momento de la bolsa.', `${n(m1 * vb)} = ${t(m2)}·v`, `${m1}·${vb} = ${m1 * vb}`], [`Dividís por ${m2}`, 'La persona es mucho más pesada: retrocede despacio.', `v = ${n(u)}${s('m/s')}`, `${m1 * vb} : ${m2} = ${u}`]], e: [{ v: u }] };
    },
    centroMasa({ m1, m2, x1, x2 }) {
      const S = m1 * x1 + m2 * x2;
      return { ini: busca(`${m1} kg en x = ${M(x1)} · ${m2} kg en x = ${M(x2)}`, 'x'), p: [['Multiplicás cada masa por su posición', 'La más pesada tira más hacia su lado.', `${N(m1 * x1)} &nbsp; ${N(m2 * x2)}`, `${m1}·${par(x1)} = ${M(m1 * x1)} &nbsp; ${m2}·${par(x2)} = ${M(m2 * x2)}`], ['Sumás los productos y sumás las masas', 'Es un promedio donde cada posición pesa según su masa.', `x = ${F(n(M(S)), n(m1 + m2))}${s('m')}`, `${M(m1 * x1)}${tl(m2 * x2)} = ${M(S)} &nbsp; ${m1} + ${m2} = ${m1 + m2}`], ...simp(S, m1 + m2, 'x = ')] };
    },
    impulso({ m, v1, v2 }) {
      return { ini: busca(`m = ${m} kg · llega a ${v1} m/s · rebota a ${v2} m/s`, 'J'), p: [['Le ponés signo a las velocidades', 'Tomás como positivo el lado hacia donde rebota. Al llegar iba al revés.', `<small>antes</small> ${n('−' + v1)} &nbsp; <small>después</small> ${n(v2)}`], ['Restás: después menos antes', 'Restar un negativo es sumar. Por eso rebotar es más fuerte que solo frenar.', `Δv = ${t(n(v1 + v2))}${s('m/s')}`, `${v2} − (−${v1}) = ${v1 + v2}`], ['Multiplicás por la masa', 'El impulso es el cambio del momento.', `J = ${n(m * (v1 + v2))}${s('N·s')}`, `${m}·${v1 + v2} = ${m * (v1 + v2)}`]] };
    },
    // ---------- 6 · momento angular ----------
    cruz({ u, v }) {
      const c = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], q = (i, j) => `${M(u[i])}·${par(v[j])} − ${par(u[j])}·${par(v[i])}`, _ = '<small>?</small>';
      return { ini: `${vs(u)} × ${vs(v)}`, p: [
        ['Ponés un vector abajo del otro', 'Así se ve qué números cruzar.', mat([u, v])],
        ['Primera: tapás la primera columna y cruzás', 'Multiplicás en diagonal para abajo y le restás la otra diagonal.', `(${N(c[0])}, ${_}, ${_})`, `${q(1, 2)} = ${M(c[0])}`],
        ['Segunda: tapás la del medio y cruzás al revés', 'Acá se empieza por la tercera columna. Es la que más se confunde.', `(${M(c[0])}, ${N(c[1])}, ${_})`, `${q(2, 0)} = ${M(c[1])}`],
        ['Tercera: tapás la última y cruzás', 'Como en la primera.', n(vs(c)), `${q(0, 1)} = ${M(c[2])}`]], ver: `por el primer vector tiene que dar 0: ${c.map((x, i) => `${par(x)}·${par(u[i])}`).join(' + ')} = 0` };
    },
    torque: ({ r, f, lab }) => fm(`r = ${r} m · F = ${f} N · ángulo ${lab}`, 'τ', 'r·F·sen θ', 'Solo cuenta la parte de la fuerza que es perpendicular a la palanca.', [`${r}·${f}·sen ${lab}`, ['Cambiás el seno por su valor', lab === '30°' ? 'sen 30° = 1/2.' : 'sen 90° = 1: aprovechás toda la fuerza.', `${r}·${f}·${lab === '30°' ? '1/2' : '1'}`]], lab === '30°' ? r * f / 2 : r * f, 'N·m'),
    patinadora({ w1, k }) {
      return { ini: `<small>gira a</small> ${t(w1)} <small>vueltas/s · I se divide por</small> ${t(k)}`, p: [['Escribís lo que se conserva', 'Nadie la hace girar desde afuera: L = I·ω no cambia.', `I·${w1} = ${n(F('I', k))}·ω`], ['Simplificás la I', 'Está en los dos lados.', `${w1} = ${t(F('ω', k))}`], [`Multiplicás por ${k}`, 'Menos inercia, más velocidad.', `ω = ${n(w1 * k)} <small>vueltas/s</small>`, `${w1}·${k} = ${w1 * k}`]] };
    },
    // ---------- 7 · trabajo y energía ----------
    trabajo: ({ f, d }) => fm(`F = ${f} N · d = ${d} m · misma dirección`, 'W', 'F·d', 'Empujás para donde se mueve: aprovechás toda la fuerza.', `${f}·${d}`, f * d, 'J'),
    potencia: ({ w, T }) => fm(`W = ${w} J · t = ${T} s`, 'P', 'W/t', 'Potencia es cuánto trabajo hacés en cada segundo.', `${w}/${T}`, w / T, 'W'),
    trabajoVel({ m, W, v }) {
      return { ini: busca(`m = ${m} kg · parte quieto · W = ${W} J`, 'v'), p: [['Igualás el trabajo a la energía de movimiento', 'Todo el trabajo se convirtió en velocidad.', `${W} = ${t(F(`${m}·v²`, 2))}`], ['Despejás v²', `El 2 pasa multiplicando y el ${m} dividiendo.`, `v² = ${t(n(v * v))}`, `2·${W} : ${m} = ${v * v}`], ['Sacás la raíz', `${v}·${v} = ${v * v}.`, `v = ${n(v)}${s('m/s')}`, `√${v * v} = ${v}`]], e: [{ v }] };
    },
    resorteU: ({ k, c }) => fm(`k = ${k} N/m · x = ${dec(c / 10)} m`, 'U', 'k·x²/2', 'Es la energía que queda guardada al comprimirlo.', [`${k}·${dec(c / 10)}²/2`, ['Resolvés el cuadrado', `El cuadrado es solo de la x: ${dec(c / 10)}·${dec(c / 10)}.`, `${k}·${dec(c * c / 100)}/2`]], k * c * c / 200, 'J'),
    // ---------- 8 · colisiones ----------
    plastico({ m1, m2, v1, v2 }) {
      const S = m1 * v1 + m2 * v2;
      return { ini: busca(`${m1} kg a ${v1} m/s · ${m2} kg a ${M(v2)} m/s · quedan pegados`, 'v'), p: [['Calculás el momento de cada uno', 'Masa por velocidad, con su signo.', `${N(m1 * v1)} &nbsp; ${N(m2 * v2)}`, `${m1}·${v1} = ${m1 * v1} &nbsp; ${m2}·${par(v2)} = ${M(m2 * v2)}`], ['Los sumás', 'En el choque, el momento total no cambia.', `p = ${t(N(S))}`, `${m1 * v1}${tl(m2 * v2)} = ${M(S)}`], ['Dividís por la masa total', `Quedan pegados: ahora es un solo cuerpo de ${m1 + m2} kg.`, `v = ${F(N(S), n(m1 + m2))}${s('m/s')}`, `${m1} + ${m2} = ${m1 + m2}`], ...simp(S, m1 + m2, 'v = ')] };
    },
    elastico({ m1, m2, v, seg }) {
      const k = seg ? 2 * m1 : m1 - m2, r = k * v / (m1 + m2);
      return { ini: busca(`${m1} kg a ${v} m/s · choca con ${m2} kg quieto`, seg ? 'v₂' : 'v₁'), p: [['Elegís la fórmula', 'Sale de conservar el momento y la energía a la vez, con el segundo quieto.', seg ? `v₂ = ${F(t('2·m₁'), t('m₁ + m₂'))}·v` : `v₁ = ${F(t('m₁ − m₂'), t('m₁ + m₂'))}·v`], ['Cambiás las masas por sus números', 'Arriba y abajo.', `${seg ? 'v₂' : 'v₁'} = ${F(N(k), n(m1 + m2))}·${t(v)}`, seg ? `2·${m1} = ${k}` : `${m1} − ${m2} = ${M(k)}`], ['Dividís la velocidad por la masa total', `${v} es múltiplo de ${m1 + m2}: da justo.`, `${seg ? 'v₂' : 'v₁'} = ${t(`${M(k)}·${n(v / (m1 + m2))}`)}`, `${v} : ${m1 + m2} = ${v / (m1 + m2)}`], ['Multiplicás', seg ? 'Sale para adelante.' : r < 0 ? 'Dio negativo: rebota para atrás.' : 'Dio positivo: sigue para adelante, más lenta.', `${seg ? 'v₂' : 'v₁'} = ${N(r)}${s('m/s')}`, `${M(k)}·${v / (m1 + m2)} = ${M(r)}`]] };
    },
    explosion({ m1, m2, v1 }) {
      const v = m1 * v1 / m2;
      return { ini: busca(`${m1} kg sale a ${v1} m/s · el otro pesa ${m2} kg`, 'v'), p: [['Calculás el momento al principio', 'Estaba quieto.', `p = ${n(0)}`], ['Los dos pedazos tienen que llevar lo mismo, para lados contrarios', 'Así el total sigue siendo 0.', `${t(n(`${m1}·${v1}`))} = ${m2}·v`], ['Multiplicás', 'Es el momento del primero.', `${n(m1 * v1)} = ${t(m2)}·v`, `${m1}·${v1} = ${m1 * v1}`], [`Dividís por ${m2}`, 'Sale para el lado contrario.', `v = ${n(v)}${s('m/s')}`, `${m1 * v1} : ${m2} = ${v}`]], e: [{ v }] };
    },
    // ---------- 9 · cinemática del rígido ----------
    rodar: ({ w, c }) => fm(`ω = ${w} rad/s · R = ${dec(c / 10)} m`, 'v', 'ω·R', 'Si no desliza, lo que avanza el centro es lo que gira el borde.', `${w}·${dec(c / 10)}`, w * c / 10, 'm/s'),
    puntoAlto: ({ v }) => ({ ini: `<small>centro a</small> ${t(v)}${s('m/s')}`, p: [['Separás el movimiento en dos', 'La rueda entera avanza, y además gira alrededor del centro.', `<small>avanza a</small> ${n(v)}${s('m/s')}`], ['Mirás cuánto aporta el giro arriba de todo', 'Como no desliza, el borde gira a la misma velocidad. Arriba apunta para adelante.', `${t(`${v} + ${n(v)}`)}`], ['Sumás', 'Abajo pasa lo contrario: se restan y da 0.', `${n(2 * v)}${s('m/s')}`, `${v} + ${v} = ${2 * v}`]] }),
    alfa({ w0, w1, T }) {
      return { ini: busca(`de ${w0} a ${w1} rad/s en ${T} s`, 'α'), p: [['Restás las velocidades', 'Final menos inicial: es cuánto cambió.', `Δω = ${t(n(w1 - w0))}${s('rad/s')}`, `${w1} − ${w0} = ${w1 - w0}`], ['Dividís por el tiempo', 'La aceleración angular es cuánto cambia en cada segundo.', `α = ${F(n(w1 - w0), n(T))}${s('rad/s²')}`], ...simp(w1 - w0, T, 'α = ')] };
    },
    // ---------- 10 · dinámica del rígido ----------
    inercia({ k }) {
      const [v, L] = { 'un disco macizo respecto de su eje': ['MR²/2', 'La masa está repartida desde el centro hasta el borde: da la mitad que un aro.'], 'un aro delgado respecto de su eje': ['MR²', 'Toda la masa está a la misma distancia R del eje: se suma directo.'], 'una esfera maciza respecto de un diámetro': ['2MR²/5', 'Mucha masa está cerca del eje: da menos que el disco.'], 'una varilla respecto de su centro': ['ML²/12', 'Ningún punto está a más de L/2 del eje: da poco.'], 'una varilla respecto de un extremo': ['ML²/3', 'La masa llega hasta L del eje: da 4 veces más que respecto del centro.'], 'una esfera hueca respecto de un diámetro': ['2MR²/3', 'Toda la masa está en la cáscara, lejos del eje: da más que la maciza.'] }[k];
      return { ini: `I = ∑ m·${t('r²')} &nbsp; <small>${k}</small>`, p: [['Mirás a qué distancia del eje está la masa', L, `<small>${k}</small>`], ['Sumás masa por distancia al cuadrado de cada pedacito', 'Esa suma es una integral. Para las formas conocidas ya está hecha.', `I = ${t('∫ r² dm')}`], ['Escribís el resultado', 'Es uno de los que conviene recordar.', `I = ${n(v)}`]] };
    },
    steiner: ({ Icm, m, d }) => fm(`I del centro = ${Icm} · M = ${m} kg · d = ${d} m`, 'I', 'I₀ + M·d²', 'Teorema de Steiner: al correr el eje, se suma la masa por la distancia al cuadrado. I₀ es la del centro de masa.', [`${Icm} + ${m}·${d}²`, ['Resolvés el cuadrado', 'Solo de la distancia.', `${Icm} + ${m}·${d * d}`], ['Multiplicás', 'Va antes que la suma.', `${Icm} + ${m * d * d}`]], Icm + m * d * d, 'kg·m²'),
    torqueAlfa: ({ i, a }) => fm(`τ = ${i * a} N·m · I = ${i} kg·m²`, 'α', 'τ/I', 'Es como F = m·a, pero para giros: τ = I·α. La I pasa dividiendo.', `${i * a}/${i}`, a, 'rad/s²'),
    rotacionK: ({ i, w }) => fm(`I = ${i} kg·m² · ω = ${w} rad/s`, 'K', 'I·ω²/2', 'Es como m·v²/2, pero para giros.', [`${i}·${w}²/2`, ['Resolvés el cuadrado', 'Solo de ω.', `${i}·${w * w}/2`]], i * w * w / 2, 'J')
  };
});
