// Explicación visual · cuadrática x² + bx + c = 0 con dos raíces enteras: dónde la parábola corta el nivel 0.
// datos: las raíces r y s (distintas).
FQ.explicacion({
  id: 'cuadratica', materia: 'nivelacion', titulo: 'Ecuación cuadrática',
  capas: { ejes: ['Ejes y números', '#A89C90'], curva: ['Curva', '#6FB7E8'], nivel: ['Nivel 0', '#9FCBA8'], pasos: ['Centro y pasos', '#E8C872'], solucion: ['Soluciones', '#F08A45'], valores: ['Nombres y valores', '#F3E9DC'] },
  ejemplo: { r: -1, s: 3 },
  pasos({ r, s }) {
    const { n, p, lineal } = FQ.vis.tex, AZUL = '#6FB7E8', VERDE = '#9FCBA8', AM = '#E8C872', AC = '#F08A45', num = x => M(String(x).replace('.', ','));
    const r1 = Math.min(r, s), r2 = Math.max(r, s), b = -(r + s), c = r * s, D = b * b - 4 * c, d = r2 - r1, m = (r1 + r2) / 2, yv = -d * d / 4;
    const borde = 1.2, alto = borde * (d + borde), ky = Math.min(1, 6 / (alto - yv)), x0 = Math.min(0, r1 - borde) - .5, x1 = Math.max(0, r2 + borde) + .5;
    const ec = `${lineal([1, b, c], ['x^2', 'x', ''])} = 0`;
    const ejes = { id: 'graf', tipo: 'grafico', x: [x0, x1], y: [yv * ky - 1, alto * ky + .8], ky };
    const curva = { id: 'par', tipo: 'curva', capa: 'curva', color: AZUL, f: x => (x - r1) * (x - r2) * ky, x: [r1 - borde, r2 + borde] };
    const nivel = { id: 'niv', tipo: 'plano', capa: 'nivel', color: VERDE, vidrio: .16, centro: [(x0 + x1) / 2, 0, 0], u: [(x1 - x0) / 2, 0, 0], v: [0, 0, 1.6] };
    const et = (id, pos, latex, color, desvio) => ({ id, tipo: 'etiqueta', capa: 'valores', color, pos, latex, desvio, clase: 'caja' });
    const nNivel = et('nniv', [x1, 0, 1.6], '\\text{nivel } 0', VERDE, [0, 16]);
    const pt = (id, x, op = 1) => ({ id, tipo: 'punto', capa: 'solucion', color: AC, pos: [x, 0, 0], radio: .22, op });
    const sol = [pt('p1', r1), pt('p2', r2)];
    const eje = { id: 'sim', tipo: 'segmento', capa: 'pasos', color: AM, desde: [m, yv * ky, 0], hasta: [m, alto * ky, 0], grosor: .022 };
    const centro = et('nm', [m, alto * ky, 0], `\\text{centro: } ${n(m)}`, AM, [0, -16]);
    const fl = [['f1', r1], ['f2', r2]].map(([id, x]) => ({ id, tipo: 'flecha', capa: 'pasos', color: AM, desde: [m, 0, 0], hasta: [x, 0, 0], grosor: .06 }));
    const pasoN = d >= 3 ? [et('nf1', [(m + r1) / 2, 0, 0], `-${n(d / 2)}`, AM, [0, -20]), et('nf2', [(m + r2) / 2, 0, 0], `+${n(d / 2)}`, AM, [0, -20])] : [];
    const nSol = [et('s1', [r1, 0, 0], `x_1 = ${n(r1)}`, AC, [-34, 28]), et('s2', [r2, 0, 0], `x_2 = ${n(r2)}`, AC, [34, 28])];
    const base = FQ.vis.encuadre([[x0, yv * ky - 1], [x1, alto * ky + .8]], .7), cam = (giro, al) => ({ ...base, giro, alto: al });
    const evaluar = x => `${p(x)}^2 ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : `${Math.abs(b)} \\cdot `}${p(x)} ${c < 0 ? '-' : '+'} ${Math.abs(c)} = 0`;
    return [
      { titulo: 'Qué te están preguntando', latex: ec, resaltado: '= 0',
        texto: 'La parte izquierda es una cuenta que cambia según qué x pongas. Si dibujás todos los resultados, sale una curva en forma de U: la parábola. La pregunta es dónde esa curva toca el nivel 0.',
        datos: ['Resolver = encontrar los cortes con el nivel 0.', 'Como corta dos veces, hay dos soluciones.', ...(ky < 1 ? ['El eje y está achicado para que entre en pantalla.'] : [])], recorda: '«Igual a cero» quiere decir «a la altura del eje x».',
        escena: { objetos: [ejes, curva, nivel, nNivel], camara: cam(-24, 18) } },
      { titulo: 'Reconocés a, b y c', latex: `a = 1, \\quad b = ${n(b)}, \\quad c = ${n(c)}`, resaltado: [`b = ${n(b)}`, `c = ${n(c)}`],
        texto: 'Comparás con la forma general <b>ax² + bx + c = 0</b>. El número pegado a x² es a, el pegado a x es b y el que está solo es c. Cada uno se lleva su signo.',
        datos: ['Si x² no tiene número, a vale 1.', 'a es positivo: la U abre para arriba.'], recorda: 'El signo de adelante es parte del número.',
        escena: { objetos: [ejes, curva, nivel, et('na', [r2 + borde, alto * ky, 0], 'a > 0', AZUL, [0, -16])], camara: cam(-10, 10) } },
      { titulo: 'La fórmula: un centro y un paso', latex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}', resaltado: '\\pm',
        texto: 'La U es simétrica: lo de la izquierda es el reflejo de lo de la derecha. Por eso las dos soluciones están a la misma distancia del centro. El signo ± dice eso: un paso para cada lado.',
        datos: ['−b / 2a es el centro (la línea amarilla).', 'La parte con la raíz es el tamaño del paso.'], recorda: '± son dos cuentas: una con + y otra con −.',
        escena: { objetos: [ejes, curva, nivel, eje, ...fl], camara: cam(12, 14) } },
      { titulo: 'Primero, lo de adentro de la raíz', latex: `\\Delta = b^2 - 4ac = ${p(b)}^2 - 4 \\cdot 1 \\cdot ${p(c)} = ${n(D)}`, resaltado: `= ${n(D)}`,
        texto: `Se llama discriminante y se escribe Δ. Da ${num(D)}, que es positivo: la curva corta el nivel 0 en dos lugares.`,
        datos: [`${num(b)} al cuadrado es ${num(b * b)}, y 4 · 1 · ${c < 0 ? `(${num(c)})` : num(c)} es ${num(4 * c)}.`, 'Si diera 0, tocaría una vez. Si diera negativo, ninguna.'], recorda: 'El signo de Δ te dice cuántas soluciones hay antes de calcularlas.',
        escena: { objetos: [ejes, curva, { ...nivel, vidrio: .3 }, ...sol], camara: cam(-16, 20) } },
      { titulo: 'Reemplazás en la fórmula', latex: `x = \\frac{${n(-b)} \\pm \\sqrt{${n(D)}}}{2} = \\frac{${n(-b)} \\pm ${n(d)}}{2}`, resaltado: `\\frac{${n(-b)} \\pm ${n(d)}}{2}`,
        texto: `−b es ${num(-b)} (el opuesto de b) y la raíz de ${num(D)} es ${num(d)}. En el dibujo: el centro está en ${num(m)} y el paso mide ${num(d / 2)}.`,
        datos: [`Centro: ${num(-b)} / 2 = ${num(m)}.`, `Paso: ${num(d)} / 2 = ${num(d / 2)}.`], recorda: '−b es b con el signo cambiado, no siempre un negativo.',
        escena: { objetos: [ejes, curva, { ...nivel, op: .6 }, eje, centro, ...fl, ...pasoN], camara: cam(0, 0) } },
      { titulo: 'Las dos soluciones', latex: `\\begin{gathered} x_1 = \\frac{${n(-b)} - ${n(d)}}{2} = ${n(r1)} \\\\[6pt] x_2 = \\frac{${n(-b)} + ${n(d)}}{2} = ${n(r2)} \\end{gathered}`, resaltado: [`= ${n(r1)} `, `= ${n(r2)} `],
        texto: 'Hacés la cuenta dos veces: una restando y otra sumando. Son los dos cortes de la curva con el nivel 0.',
        datos: [`Restando llegás a ${num(r1)}; sumando, a ${num(r2)}.`, 'Las dos son respuesta: no te quedes con una sola.'], recorda: 'Δ positivo: dos soluciones, siempre.',
        escena: { objetos: [ejes, curva, nivel, ...fl.map(o => ({ ...o, op: .5 })), ...sol, ...nSol], camara: cam(-12, 14) } },
      { titulo: 'Comprobás', latex: `\\begin{gathered} ${evaluar(r1)} \\\\[4pt] ${evaluar(r2)} \\end{gathered}`, resaltado: [],
        texto: 'Ponés cada solución en el lugar de la x. Las dos cuentas dan 0: esos puntos están justo en el nivel 0.',
        datos: [`Otra forma de comprobar: ${num(r1)} y ${num(r2)} suman ${num(r1 + r2)} (−b) y multiplicados dan ${num(c)} (c).`], recorda: 'Una solución es un número que, puesto en la x, hace verdadera la igualdad.',
        escena: { objetos: [ejes, curva, nivel, ...sol, ...nSol], camara: cam(16, 12) } }
    ];
  }
});
