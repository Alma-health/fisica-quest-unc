// Física Quest UNC · Resolución paso a paso de Introducción a la Física (cómo se escribe un tipo: js/resolucion.js).
FQ.resolver(({ t, n, N, F, fq, tl, lin, marca, simp, fm }) => {
  const s = x => ` <small>${x}</small>`, mas = k => ` ${k < 0 ? '−' : '+'} ${Math.abs(k)}`;
  // a·T² + b·T + c con los números puestos, sin los términos que valen 0
  const cuad = (a, b, c, T) => { const L = []; if (a) L.push(`${M(a)}·${T}²`); if (b) L.push(L.length ? `${mas(b)}·${T}` : `${M(b)}·${T}`); return L.join('') + (L.length ? tl(c) : M(c)) };
  const xt = (a, b, c) => `x(t) = ${poly([a, b, c], ['t²', 't', ''])}`;
  return {
    // ---------- 1 · coordenadas ----------
    distRecta({ a, b }) {
      return { ini: `<small>x₁ =</small> ${t(M(a))} &nbsp; <small>x₂ =</small> ${t(M(b))}`, p: [
        ['Restás las dos posiciones', 'Es cuánto hay que moverse para ir de una a la otra.', t(n(`${M(b)} − ${par(a)}`))],
        ['Hacés la cuenta', b < a ? 'Da negativo porque el segundo está a la izquierda.' : a < 0 ? 'Restar un negativo es sumar.' : 'El segundo está a la derecha.', b < a ? t(N(b - a)) : N(b - a), `${M(b)} − ${par(a)} = ${M(b - a)}`],
        ['Le sacás el signo', 'Una distancia nunca es negativa.', `${n(Math.abs(b - a))}${s('m')}`]] };
    },
    origen({ a, b, same }) {
      const p = [['Medís desde el nuevo origen', `El 0 ahora está en ${M(b)}. A la posición le restás eso.`, t(n(`${M(a)} − ${par(b)}`))], ['Hacés la cuenta', 'Es la coordenada si el eje apunta para el mismo lado.', same ? `${N(a - b)}${s('m')}` : t(N(a - b)), `${M(a)} − ${par(b)} = ${M(a - b)}`]];
      if (!same) p.push(['Le cambiás el signo', 'El eje se dio vuelta: lo que quedaba a la derecha ahora queda a la izquierda.', `${N(b - a)}${s('m')}`]);
      return { ini: `<small>punto en</small> ${t(M(a))} &nbsp; <small>nuevo origen en</small> ${t(M(b))}`, p };
    },
    kmh({ k, aMs }) {
      const v = 18 * k, w = 5 * k;
      return aMs ? { ini: `${t(v)}${s('km/h')}`, p: [
        ['Cambiás km por metros y horas por segundos', '1 km son 1000 m y 1 hora son 3600 s.', F(n(`${v}·1000`), n(3600))], ['Simplificás: es lo mismo que dividir por 3,6', '3600 dividido 1000 es 3,6.', t(n(`${v} : 3,6`)), '3600 : 1000 = 3,6'], ['Hacés la cuenta', 'El número baja: en un segundo se avanza menos que en una hora.', `${n(w)}${s('m/s')}`, `${v} : 3,6 = ${w}`]] }
        : { ini: `${t(w)}${s('m/s')}`, p: [
          ['Pensás cuánto avanza en una hora', 'Una hora tiene 3600 segundos.', `${t(n(`${w}·3600`))}${s('metros por hora')}`], ['Pasás los metros a kilómetros', 'Dividís por 1000. En total, es multiplicar por 3,6.', `${t(n(`${w}·3,6`))}${s('km/h')}`, '3600 : 1000 = 3,6'], ['Hacés la cuenta', 'El número sube: en una hora se avanza más que en un segundo.', `${n(v)}${s('km/h')}`, `${w}·3,6 = ${v}`]] };
    },
    // ---------- 2 · funciones de movimiento ----------
    posicion({ x0, v, t1 }) {
      return { ini: `x(${t('t')}) = ${poly([x0, v], ['', 't'])}`, p: [
        [`Cambiás t por ${t1}`, 'Te preguntan dónde está en ese instante.', `x(${t1}) = ${x0 ? `${M(x0)} ${v < 0 ? '−' : '+'} ` : ''}${t(`${x0 ? Math.abs(v) : M(v)}·${n(t1)}`)}`],
        ['Primero la multiplicación', 'Es cuánto avanzó en ese tiempo.', `x(${t1}) = ${x0 ? t(`${M(x0)}${n(tl(v * t1))}`) : `${N(v * t1)}${s('m')}`}`, `${M(v)}·${t1} = ${M(v * t1)}`],
        ...(x0 ? [['Después la suma', 'A donde empezó le agregás lo que avanzó.', `x(${t1}) = ${N(x0 + v * t1)}${s('m')}`, `${M(x0)}${tl(v * t1)} = ${M(x0 + v * t1)}`]] : [])] };
    },
    vuelve({ a, b, c, t1 }) {
      const p = [[`Igualás x(t) a ${M(c)}`, 'Buscás los instantes en que está ahí.', `${poly([a, b], ['t²', 't'])}${t(tl(c))} = ${n(M(c))}`]];
      if (c) p.push([c > 0 ? `Restás ${c} en los dos lados` : `Sumás ${-c} en los dos lados`, `El ${M(c)} se va y queda todo igualado a 0.`, `${t(poly([a, b], ['t²', 't']))} = ${n(0)}`]);
      p.push(['Sacás t de factor común', 'Los dos términos tienen t.', `${t(n('t'))}·(${t(n(poly([a, b], ['t', ''])))}) = 0`], ['Igualás cada factor a 0', 'El primero da t = 0, que ya lo sabías. El otro es el que buscás.', `${poly([a, b], ['t', ''])} = 0`], ['Despejás t', 'Pasás el número solo y dividís.', `t = ${n(t1)}${s('s')}`, `${M(-b)} : ${par(a)} = ${t1}`]);
      return { ini: xt(a, b, c), p, e: [{ t: t1 }] };
    },
    amplitud({ A }) {
      return { ini: `x(t) = ${t(A)}·cos(…)`, p: [['Mirás entre qué valores se mueve el coseno', 'Siempre va de −1 a 1, sin importar lo que tenga adentro.', `−1 ≤ ${n('cos')} ≤ 1`], [`Multiplicás todo por ${A}`, 'Es el número que está adelante.', `${n('−' + A)} ≤ x ≤ ${n(A)}`], ['Leés lo más lejos que llega', 'Es igual para los dos lados.', `${n(A)}${s('m')}`]] };
    },
    periodo({ w }, ok) {
      return { ini: `x(t) = … cos(${t(w === 1 ? 't' : w + 't')})`, p: [['Recordás cada cuánto se repite el coseno', 'Cada vez que lo de adentro aumenta 2π.', `${w === 1 ? '' : w}${t('t')} = ${n('2π')}`], [w === 1 ? 'No hay nada para despejar' : `Dividís los dos lados por ${w}`, 'Ese es el tiempo de una vuelta completa: el período.', w === 1 ? `T = ${n('2π')}` : `T = ${F('2π', n(w))}`], ...(w === 1 ? [] : [['Simplificás', `2 y ${w} se dividen por 2.`, `T = ${n(ok)}${s('s')}`]])] };
    },
    // ---------- 3 · velocidad ----------
    velMedia({ a, b, c, t1, t2 }) {
      const x = T => a * T * T + b * T + c, X = x(t2), Y = x(t1);
      return { ini: xt(a, b, c), p: [
        [`Calculás dónde está en t = ${t1}`, `Cambiás t por ${t1}.`, `x(${t1}) = ${N(Y)}`, `${cuad(a, b, c, t1)} = ${M(Y)}`], [`Calculás dónde está en t = ${t2}`, `Cambiás t por ${t2}.`, `x(${t2}) = ${N(X)}`, `${cuad(a, b, c, t2)} = ${M(X)}`],
        ['Dividís lo que avanzó por lo que tardó', 'Final menos inicial, arriba y abajo.', F(t(n(`${M(X)} − ${par(Y)}`)), t(n(`${t2} − ${t1}`)))], ['Hacés la cuenta', 'Primero las restas y después la división.', `${N(a * (t1 + t2) + b)}${s('m/s')}`, `${M(X - Y)} : ${t2 - t1} = ${M(a * (t1 + t2) + b)}`]] };
    },
    velInst({ a, b, c, T }) {
      return { ini: xt(a, b, c), p: [
        ['Derivás la posición', 'La velocidad es la derivada: el exponente baja a multiplicar y el número solo desaparece.', `v(t) = ${n(poly([2 * a, b], ['t', '']))}`], [`Cambiás t por ${T}`, 'Primero se deriva y después se reemplaza.', `v(${T}) = ${t(n(`${M(2 * a)}·${T}${tl(b)}`))}`],
        ['Hacés la cuenta', 'Si da negativo, se mueve para el lado contrario del eje.', `v(${T}) = ${N(2 * a * T + b)}${s('m/s')}`, `${M(2 * a * T)}${tl(b)} = ${M(2 * a * T + b)}`]] };
    },
    giro({ a, b, c, tv, donde }) {
      const xv = a * tv * tv + b * tv + c, p = [
        ['Derivás para tener la velocidad', 'El exponente baja a multiplicar y el número solo desaparece.', `v(t) = ${n(poly([2 * a, b], ['t', '']))}`], ['Igualás la velocidad a 0', 'Para dar la vuelta, primero tiene que frenar del todo.', `${M(2 * a)}t${t(tl(b))} = ${n(0)}`],
        ['Despejás t', 'Pasás el número solo y dividís.', `t = ${donde ? t(n(tv)) : n(tv)}${s('s')}`, `${M(-b)} : ${par(2 * a)} = ${tv}`]];
      if (donde) p.push([`Buscás la posición: cambiás t por ${tv} en x(t)`, 'Te preguntan dónde, no cuándo. Se reemplaza en la original.', `x(${tv}) = ${t(n(cuad(a, b, c, tv)))}`], ['Hacés la cuenta', 'Ahí da la vuelta.', `x(${tv}) = ${N(xv)}${s('m')}`, `${suma([a * tv * tv, b * tv, c].filter(y => y))} = ${M(xv)}`]);
      return { ini: xt(a, b, c), p };
    },
    // ---------- 4 · aceleración ----------
    acelInst({ a, b, c, T }) {
      return { ini: `x(t) = ${poly([a, b, c], ['t³', 't²', 't'])}`, p: [
        ['Derivás una vez: velocidad', 'Cada exponente baja a multiplicar y queda uno menos.', `v(t) = ${t(n(poly([3 * a, 2 * b, c], ['t²', 't', ''])))}`], ['Derivás otra vez: aceleración', 'Se deriva la velocidad, no la posición.', `a(t) = ${n(poly([6 * a, 2 * b], ['t', '']))}`],
        [`Cambiás t por ${T} y hacés la cuenta`, 'Recién al final se reemplaza.', `a(${T}) = ${N(6 * a * T + 2 * b)}${s('m/s²')}`, `${M(6 * a)}·${T}${tl(2 * b)} = ${M(6 * a * T + 2 * b)}`]] };
    },
    reposoDist: ({ a, T }) => fm(`parte quieto · a = ${a} m/s² · t = ${T} s`, 'd', 'a·t²/2', 'Aceleración constante y velocidad inicial 0: el término de la velocidad no aparece.', [`${a}·${T}²/2`, ['Resolvés el cuadrado', 'El cuadrado es solo del tiempo.', `${a}·${T * T}/2`]], a * T * T / 2, 'm'),
    reposoVel: ({ a, T }) => fm(`parte quieto · a = ${a} m/s² · t = ${T} s`, 'v', 'v₀ + a·t', 'Cada segundo la velocidad aumenta lo que dice la aceleración.', `0 + ${a}·${T}`, a * T, 'm/s'),
    frenado({ a, v0 }) {
      const d = v0 * v0 / (2 * a);
      return { ini: `<small>v₀ = ${v0} m/s · frena a ${a} m/s²</small><br>${t('d')} = <small>?</small>`, p: [
        ['Elegís la fórmula que no usa el tiempo', 'No te dan el tiempo ni te lo piden.', `${t('v²')} = v₀² − 2·a·d`], ['Ponés v = 0', 'Al final está parado.', `${n(0)} = v₀² − ${t('2·a·d')}`], ['Despejás d', '2·a·d pasa sumando y después 2·a pasa dividiendo.', `d = ${n(F(t('v₀²'), t('2·a')))}`], ['Cambiás cada letra por su número', 'El cuadrado es solo de la velocidad.', `d = ${t(F(n(v0 * v0), n(2 * a)))}`, `${v0}² = ${v0 * v0} &nbsp; 2·${a} = ${2 * a}`], ['Hacés la cuenta', 'Es lo que avanza hasta parar.', `d = ${n(d)}${s('m')}`, `${v0 * v0} : ${2 * a} = ${d}`]] };
    },
    mruv({ a, v0, x0, T }) {
      const z = a * T * T, S = 2 * (x0 + v0 * T) + z;
      return { ini: `<small>a = ${M(a)} · v₀ = ${M(v0)} · x₀ = ${M(x0)} · t = ${T}</small><br>${t('x')} = <small>?</small>`, p: [
        ['Escribís la fórmula de la posición', 'La aceleración es constante.', 'x = x₀ + v₀·t + a·t²/2'], ['Cambiás cada letra por su número', 'Los negativos van entre paréntesis.', `x = ${M(x0)} + ${t(`${n(par(v0))}·${T}`)} + ${t(`${n(par(a))}·${T}²/2`)}`],
        ['Resolvés cada término por separado', 'En el último, primero el cuadrado.', `x = ${t(`${M(x0)}${n(tl(v0 * T))} ${z < 0 ? '−' : '+'} ${n(fr(Math.abs(z), 2))}`)}`, `${M(v0)}·${T} = ${M(v0 * T)} &nbsp; ${M(a)}·${T * T}/2 = ${fr(z, 2)}`], ['Sumás', S % 2 ? 'Queda una fracción: ponés todo sobre 2.' : 'Es la posición en ese instante.', `x = ${n(fq(S, 2))}${s('m')}`, `${M(x0 + v0 * T)} ${z < 0 ? '−' : '+'} ${fr(Math.abs(z), 2)} = ${fr(S, 2)}`]] };
    },
    // ---------- 5 · en el plano ----------
    trayectoria({ a, b }, ok) {
      return { ini: lin(`x = ${a}t`, `y = ${poly([b], ['t²'])}`), p: [
        ['Despejás t de la primera', 'Querés una ecuación sin t.', `t = ${t(n(`x/${a}`))}`], ['La ponés en la segunda', 'Donde había t, va x dividido ' + a + '.', `y = ${M(b)}·${t(`(${n(`x/${a}`)})²`)}`],
        ['Resolvés el cuadrado', `Se eleva todo: la x y también el ${a}.`, `y = ${M(b)}·${n(`x²/${a * a}`)}`], ['Acomodás', 'Es una parábola.', n(ok)]] };
    },
    camino({ a, b, c, w }) {
      const ini = `${t(a)}${s('m al este')} &nbsp; ${t(b)}${s('m al norte')}`;
      return w ? { ini, p: [['Dibujás el camino', 'Este y norte forman un ángulo recto. El desplazamiento va derecho del inicio al final: es la hipotenusa.', `d = √(${t(n(`${a}² + ${b}²`))})`], ['Resolvés los cuadrados y sumás', 'Todo eso queda adentro de la raíz.', `d = ${t('√' + n(c * c))}`, `${a * a} + ${b * b} = ${c * c}`], ['Sacás la raíz', `${c}·${c} = ${c * c}.`, `d = ${n(c)}${s('m')}`]] }
        : { ini, p: [['Pensás qué te piden', 'La distancia recorrida es todo lo que caminaste, con las curvas incluidas. No es la línea recta.', t(n(`${a} + ${b}`))], ['Sumás los dos tramos', `La línea recta sería más corta: ${c} m.`, `${n(a + b)}${s('m')}`, `${a} + ${b} = ${a + b}`]] };
    },
    encuentro({ vA, vB, T, D }) {
      return { ini: lin(`<small>A:</small> x = ${t(`${vA}t`)}`, `<small>B:</small> x = ${t(`${D} − ${vB}t`)}`), p: [
        ['Igualás las dos posiciones', `Encontrarse es estar en el mismo lugar al mismo tiempo. B empieza en ${D} y va para atrás, por eso resta.`, `${vA}t = ${D}${t(` − ${vB}t`)}`], [`Sumás ${vB}t en los dos lados`, 'Juntás las t. Las velocidades se suman porque se acercan entre los dos.', `${t(n(vA + vB))}t = ${D}`, `${vA} + ${vB} = ${vA + vB}`], [`Dividís por ${vA + vB}`, 'La t queda sola.', `t = ${n(T)}${s('s')}`, `${D} : ${vA + vB} = ${T}`]], ver: `A está en ${vA}·${T} = ${vA * T}; B, en ${D} − ${vB}·${T} = ${vA * T}`, e: [{ t: T }] };
    },
    // ---------- 6 · vectores ----------
    velVector({ a, b, c, d, T }) {
      return { ini: `r(t) = (${poly([a, b], ['t', ''])}, ${poly([c, d], ['t²', ''])})`, p: [
        ['Derivás la primera componente', 'La t se va y queda el número que la acompañaba.', `v(t) = (${N(a)}, <small>?</small>)`], ['Derivás la segunda', 'El 2 baja a multiplicar.', `v(t) = (${M(a)}, ${t(n(`${M(2 * c)}t`))})`, `2·${par(c)} = ${M(2 * c)}`],
        [`Cambiás t por ${T}`, 'La primera no tiene t: no cambia.', `v(${T}) = ${n(vs([a, 2 * c * T]))}${s('m/s')}`, `${M(2 * c)}·${T} = ${M(2 * c * T)}`]] };
    },
    tiroHoriz({ h, k, v0 }) {
      const p = [['Mirás solo la caída', 'Sale horizontal: para abajo es como si la soltaras. La velocidad horizontal no influye en el tiempo.', `${h} = ${F('10·t²', 2)}`], ['Simplificás y despejás t²', '10 dividido 2 es 5. Después el 5 pasa dividiendo.', `t² = ${t(n(k * k))}`, `${h} : 5 = ${k * k}`], ['Sacás la raíz', 'Es lo que tarda en llegar al piso.', `t = ${v0 ? t(n(k)) : n(k)}${s('s')}`, `√${k * k} = ${k}`]];
      if (v0) p.push(['Ahora mirás lo horizontal', `Mientras cae, avanza siempre a ${v0} m/s.`, `x = ${t(n(`${v0}·${k}`))}`], ['Hacés la cuenta', 'Velocidad por tiempo.', `x = ${n(v0 * k)}${s('m')}`, `${v0}·${k} = ${v0 * k}`]);
      return { ini: `<small>h = ${h} m${v0 ? ` · v₀ = ${v0} m/s` : ''} · g = 10 m/s²</small><br>${t(v0 ? 'x' : 't')} = <small>?</small>`, p, e: [{ t: k }] };
    },
    alturaMax: ({ k }) => fm(`v₀ hacia arriba = ${10 * k} m/s · g = 10 m/s²`, 'h', 'v₀²/(2·g)', 'En el punto más alto la velocidad vertical es 0. De ahí sale esta fórmula.', [`${10 * k}²/(2·10)`, ['Resolvés arriba y abajo', 'El cuadrado es solo de la velocidad.', `${100 * k * k}/20`]], 5 * k * k, 'm'),
    vuelo: ({ k }) => ({ ini: `<small>v₀ hacia arriba = ${10 * k} m/s · g = 10 m/s²</small><br>${t('t')} = <small>?</small>`, p: [['Calculás cuánto tarda en frenarse subiendo', 'Pierde 10 m/s cada segundo, hasta llegar a 0.', `<small>sube</small> ${t(n(k))}${s('s')}`, `${10 * k} : 10 = ${k}`], ['Pensás en la bajada', 'Es igual que la subida pero al revés: tarda lo mismo.', `<small>sube</small> ${t(k)} <small>+ baja</small> ${t(n(k))}`], ['Sumás', 'Es el tiempo total en el aire.', `t = ${n(2 * k)}${s('s')}`, `${k} + ${k} = ${2 * k}`]] }),
    alcance: ({ k }) => fm(`v₀ = ${10 * k} m/s · θ = 45° · g = 10 m/s²`, 'x', 'v₀²·sen(2·θ)/g', 'Es la fórmula del alcance cuando sale y cae a la misma altura.', [`${10 * k}²·sen 90°/10`, ['Resolvés el cuadrado y el seno', '2·45° es 90°, y sen 90° = 1.', `${100 * k * k}·1/10`]], 10 * k * k, 'm'),
    // ---------- 7 · circular ----------
    omega: ({ T }, ok) => ({ ini: `<small>una vuelta cada</small> ${t(T)}${s('s')}`, p: [['Pensás cuánto ángulo es una vuelta', 'Una vuelta completa son 2π radianes.', `<small>ángulo</small> ${n('2π')}`], ['Dividís el ángulo por el tiempo', 'Velocidad angular es ángulo recorrido por segundo.', `ω = ${F(n('2π'), n(T))}`], [T === 1 || T === 3 ? 'Acomodás' : 'Simplificás', T === 1 ? 'Dividir por 1 no cambia nada.' : T === 3 ? 'No se puede simplificar más.' : `2 y ${T} se dividen por 2.`, `ω = ${n(ok)}${s('rad/s')}`]] }),
    velCircular: ({ w, r }) => fm(`ω = ${w} rad/s · r = ${r} m`, 'v', 'ω·r', 'Cuanto más lejos del centro, más camino hace en cada vuelta.', `${w}·${r}`, w * r, 'm/s'),
    acelCentripeta: ({ w, r }) => fm(`ω = ${w} rad/s · r = ${r} m`, 'a', 'ω²·r', 'Es la que lo hace doblar, y apunta al centro.', [`${w}²·${r}`, ['Resolvés el cuadrado', 'El cuadrado es solo de ω.', `${w * w}·${r}`]], w * w * r, 'm/s²'),
    polares({ ang }, ok) {
      const [c, se] = { 'π/6': ['√3/2', '1/2'], 'π/4': ['√2/2', '√2/2'], 'π/3': ['1/2', '√3/2'], 'π/2': ['0', '1'], '2π/3': ['−1/2', '√3/2'], 'π': ['−1', '0'], '3π/2': ['0', '−1'], '5π/6': ['−√3/2', '1/2'] }[ang];
      const [x, y] = ok.slice(1, -1).split(', ');
      return { ini: `r = ${t(2)} &nbsp; θ = ${t(ang)}`, p: [['Escribís cómo se pasa a x e y', 'El coseno da el ancho y el seno el alto. Los dos se agrandan por r.', lin('x = r·cos θ', 'y = r·sen θ')], [`Buscás el coseno y el seno de ${ang}`, 'Son valores notables.', lin(`x = 2·${t(n(`(${c})`))}`, `y = 2·${t(n(`(${se})`))}`)], ['Multiplicás', `El 2 ${c.includes('/2') ? 'se cancela con el 2 de abajo' : 'multiplica a cada uno'}.`, n(ok), `2·(${c}) = ${x} &nbsp; 2·(${se}) = ${y}`]] };
    },
    pista({ T1, T2, same }) {
      const d = same ? T2 - T1 : T1 + T2;
      return { ini: `<small>vueltas de</small> ${t(T1)} <small>y</small> ${t(T2)}${s('min')}`, p: [
        ['Calculás qué parte de la vuelta hace cada uno por minuto', `Si tarda ${T1} minutos, en uno hace 1/${T1} de vuelta.`, `${n(F(1, T1))} &nbsp; ${n(F(1, T2))}`],
        same ? ['Restás', 'Van para el mismo lado: importa cuánto le saca el rápido al lento por minuto.', t(n(F(d, T1 * T2))), `1/${T1} − 1/${T2} = ${d}/${T1 * T2}`] : ['Sumás', 'Van al revés: la vuelta la completan entre los dos.', t(n(F(d, T1 * T2))), `1/${T1} + 1/${T2} = ${d}/${T1 * T2}`],
        ['Buscás cuándo llegan a una vuelta', same ? 'Se cruzan cuando el rápido le sacó una vuelta entera. Das vuelta la fracción.' : 'Se cruzan cuando juntos suman una vuelta. Das vuelta la fracción.', `${n(F(T1 * T2, d))}${s('min')}`], ...simp(T1 * T2, d)] };
    },
    // ---------- 8 · Galileo ----------
    rioAbajo: ({ vb, vr, T, D }) => ({ ini: `<small>bote ${vb} m/s · río ${vr} m/s · recorre ${D} m</small><br>${t('t')} = <small>?</small>`, p: [['Sumás las velocidades', 'Río abajo, la corriente empuja a favor.', `v = ${t(n(vb + vr))}${s('m/s')}`, `${vb} + ${vr} = ${vb + vr}`], ['Dividís la distancia por la velocidad', 'Tiempo es distancia dividido velocidad.', `t = ${t(F(n(D), n(vb + vr)))}`], ['Hacés la cuenta', 'El resultado queda en segundos.', `t = ${n(T)}${s('s')}`, `${D} : ${vb + vr} = ${T}`]] }),
    relativa({ a, b, mas: m, q }) {
      return { ini: `<small>${q[0]}</small> ${t(a)} &nbsp; <small>${q[1]}</small> ${t(b)}${s('m/s')}`, p: [['Mirás para dónde va cada velocidad', q[2], `${m ? 'mismo sentido' : 'sentidos contrarios'}`], [m ? 'Las sumás' : 'Las restás', q[3], t(n(`${a} ${m ? '+' : '−'} ${b}`))], ['Hacés la cuenta', 'El resultado queda en m/s.', `${N(m ? a + b : a - b)}${s('m/s')}`, `${a} ${m ? '+' : '−'} ${b} = ${m ? a + b : a - b}`]] };
    },
    cruceRapidez: ({ a, b, c }) => ({ ini: `<small>bote</small> ${t(a)} &nbsp; <small>corriente</small> ${t(b)}${s('m/s')}`, p: [['Dibujás las dos velocidades', 'Una cruza y la otra va a lo largo del río: forman un ángulo recto. No se suman derecho.', `v = √(${t(n(`${a}² + ${b}²`))})`], ['Resolvés los cuadrados y sumás', 'Todo queda adentro de la raíz.', `v = ${t('√' + n(c * c))}`, `${a * a} + ${b * b} = ${c * c}`], ['Sacás la raíz', `${c}·${c} = ${c * c}.`, `v = ${n(c)}${s('m/s')}`]] }),
    cruceDeriva: ({ W, a, b }) => ({ ini: `<small>ancho ${W} m · bote ${a} m/s · corriente ${b} m/s</small><br>${t('d')} = <small>?</small>`, p: [['Calculás cuánto tarda en cruzar', 'Para cruzar solo cuenta la velocidad del bote.', `t = ${t(n(W / a))}${s('s')}`, `${W} : ${a} = ${W / a}`], ['Mirás qué hace la corriente en ese tiempo', 'Lo lleva río abajo a velocidad constante.', `d = ${t(n(`${b}·${W / a}`))}`], ['Hacés la cuenta', 'Velocidad por tiempo.', `d = ${n(b * W / a)}${s('m')}`, `${b}·${W / a} = ${b * W / a}`]] }),
    galileo: ({ x0, v, V }) => ({ ini: `x(t) = ${poly([x0, v], ['', 't'])} &nbsp; <small>S′ va a</small> ${t(M(V))}${s('m/s')}`, p: [['Leés la velocidad del cuerpo en S', 'Es el número que acompaña a la t.', `v = ${N(v)}${s('m/s')}`], ['Le restás la velocidad de S′', 'Quien está en S′ ve al cuerpo como si él estuviera quieto: descuenta su propia velocidad.', `v′ = ${t(n(`${M(v)} − ${par(V)}`))}`], ['Hacés la cuenta', V < 0 ? 'Restar un negativo es sumar.' : 'El signo dice para qué lado lo ve moverse.', `v′ = ${N(v - V)}${s('m/s')}`, `${M(v)} − ${par(V)} = ${M(v - V)}`]] })
  };
});
