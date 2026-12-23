// Explicación visual · sistema 2×2: dos rectas que se cortan. Método: igualar los números de la y y restar.
// datos: a1·x + b1·y = c1 ; a2·x + b2·y = c2, con solución (x0, y0).
FQ.explicacion({
  id: 'sistema-2x2', materia: 'nivelacion', titulo: 'Sistema de dos ecuaciones',
  capas: { ejes: ['Ejes y números', '#A89C90'], rectas: ['Rectas', '#6FB7E8'], paredes: ['Paredes 3D', '#9FCBA8'], solucion: ['Solución', '#F08A45'], valores: ['Nombres y valores', '#F3E9DC'] },
  ejemplo: { a1: 1, b1: 2, c1: 8, a2: 3, b2: -1, c2: 3, x0: 2, y0: 3 },
  pasos({ a1, b1, c1, a2, b2, c2, x0, y0 }) {
    const { n, p, lineal } = FQ.vis.tex, AZUL = '#6FB7E8', VERDE = '#9FCBA8', AC = '#F08A45', L = Math.max(6, Math.abs(x0) + 2, Math.abs(y0) + 2);
    const ec = (a, b, c) => `${lineal([a, b], ['x', 'y'])} = ${n(c)}`, e1 = ec(a1, b1, c1), e2 = ec(a2, b2, c2);
    const det = a1 * b2 - a2 * b1, m1 = ec(a1 * b2, b1 * b2, c1 * b2), m2 = ec(a2 * b1, b1 * b2, c2 * b1), resta = c1 * b2 - c2 * b1;
    // recta que pasa por la solución, recortada al cuadrado de lado 2L
    const corte = (a, b) => { const u = [b, -a], t = [0, 1].flatMap(k => u[k] ? [(L - [x0, y0][k]) / u[k], (-L - [x0, y0][k]) / u[k]] : []); const mas = Math.min(...t.filter(v => v > 0)), men = Math.max(...t.filter(v => v < 0)); return [men, mas].map(v => [x0 + u[0] * v, y0 + u[1] * v, 0]) };
    const r1 = corte(a1, b1), r2 = corte(a2, b2), lejos = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
    // el cartel de cada recta va en las puntas que quedan más separadas entre sí
    const [t1, t2] = r1.flatMap(P => r2.map(Q => [P, Q])).sort((x, y) => lejos(...y) - lejos(...x))[0];
    // al costado de su recta, del lado contrario a la otra
    const costado = (a, b, t, otra) => { const s = Math.sign(a * (otra[0] - t[0]) + b * (otra[1] - t[1])) || 1, h = Math.hypot(a, b); return [-s * a / h * 62, s * b / h * 24] };
    const cerca = P => [P[0] * .82 + x0 * .18, P[1] * .82 + y0 * .18, 0];
    const d1 = costado(a1, b1, t1, r2.slice().sort((P, Q) => lejos(P, t1) - lejos(Q, t1))[0]), d2 = costado(a2, b2, t2, r1.slice().sort((P, Q) => lejos(P, t2) - lejos(Q, t2))[0]);
    const recta = (id, [A, B], color, op = 1) => [
      { id: id + '-pared', tipo: 'plano', capa: 'paredes', color, op, vidrio: .16, centro: [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, 0], u: [(B[0] - A[0]) / 2, (B[1] - A[1]) / 2, 0], v: [0, 0, L / 5] },
      { id: id + '-linea', tipo: 'segmento', capa: 'rectas', color, op, desde: A, hasta: B }];
    const nombre = (id, t, latex, color) => ({ id, tipo: 'etiqueta', capa: 'valores', color, latex, pos: cerca(t), desvio: id === 'n1' ? d1 : d2, clase: 'caja' });
    const ejes = { id: 'graf', tipo: 'grafico', x: [-L, L], y: [-L, L] };
    const R1 = [...recta('r1', r1, AZUL), nombre('n1', t1, e1, AZUL)], R2 = [...recta('r2', r2, VERDE), nombre('n2', t2, e2, VERDE)];
    const tenue = [...recta('r1', r1, AZUL, .35), ...recta('r2', r2, VERDE, .35)];
    const vertical = recta('rx', [[x0, -L, 0], [x0, L, 0]], AC), cartelX = { id: 'nx', tipo: 'etiqueta', capa: 'valores', color: AC, latex: `x = ${n(x0)}`, clase: 'caja', pos: [x0, y0 > 0 ? -L * .85 : L * .85, 0] };
    const sol = { id: 'sol', tipo: 'punto', capa: 'solucion', color: AC, pos: [x0, y0, 0], radio: .24 };
    const cartel = latex => ({ id: 'ns', tipo: 'etiqueta', capa: 'valores', color: AC, latex, pos: [x0, y0, 0], desvio: [0, y0 > L - 2.5 ? 34 : -34], clase: 'caja' });
    const cam = (giro, alto) => ({ centro: [0, 0, 0], caja: [L + 1.2, L + .8], giro, alto });
    const queda = Math.abs(det) === 1 && det === 1 ? `x = ${n(x0)}` : `${lineal([det], ['x'])} = ${n(resta)} \\quad\\Rightarrow\\quad x = \\frac{${n(resta)}}{${n(det)}} = ${n(x0)}`;
    const por = k => k === 1 ? 'la dejás igual' : `la multiplicás por ${M(k)}`;
    return [
      { titulo: 'La primera ecuación es una recta', latex: e1, resaltado: e1,
        texto: 'Hay muchos pares (x, y) que cumplen esta ecuación. Si los marcás a todos, se forma una recta: la azul.',
        datos: ['Cada punto de la recta es un par que cumple la ecuación.', 'Los puntos de afuera no la cumplen.'], recorda: 'Una ecuación con x e y, sola, tiene infinitas soluciones.',
        escena: { objetos: [ejes, ...R1], camara: cam(-22, 16) } },
      { titulo: 'La segunda es otra recta', latex: `\\begin{cases} ${e1} \\\\ ${e2} \\end{cases}`, resaltado: e2,
        texto: 'La segunda ecuación también dibuja su recta: la verde. Un sistema pide las dos cosas a la vez.',
        datos: ['Azul: pares que cumplen la primera.', 'Verde: pares que cumplen la segunda.'], recorda: 'La llave { quiere decir «las dos al mismo tiempo».',
        escena: { objetos: [ejes, ...R1, ...R2], camara: cam(-14, 12) } },
      { titulo: 'Buscás el cruce', latex: `\\begin{cases} ${e1} \\\\ ${e2} \\end{cases} \\qquad (x, y) = \\text{?}`, resaltado: '(x, y) = \\text{?}',
        texto: 'El único punto que está en las dos rectas es el cruce. Ese par es la solución. Mirando se puede estimar, pero con cuentas sale exacto.',
        datos: ['Se cortan en un punto: hay una sola solución.', 'Si fueran paralelas, no habría ninguna.'], recorda: 'Resolver un sistema 2×2 es encontrar dónde se cortan dos rectas.',
        escena: { objetos: [ejes, sol, cartel('(x, y) = \\text{?}'), ...R1, ...R2], camara: cam(18, 14) } },
      { titulo: 'Igualás los números de la y', latex: `\\begin{cases} ${m1} \\\\ ${m2} \\end{cases}`, resaltado: [m1, m2],
        texto: `Querés que la y desaparezca. Para eso tiene que tener el mismo número en las dos: a la primera ecuación ${por(b2)} y a la segunda ${por(b1)}. Cada una se multiplica entera, a los dos lados del igual.`,
        datos: [`Ahora las dos tienen ${M(b1 * b2)}y.`, 'Mirá la escena: las rectas no se movieron.'], recorda: 'Multiplicar una ecuación entera por un número (que no sea 0) no cambia sus soluciones.',
        escena: { objetos: [ejes, ...recta('r1', r1, AZUL), nombre('n1', t1, m1, AZUL), ...recta('r2', r2, VERDE), nombre('n2', t2, m2, VERDE), sol], camara: cam(0, 0) } },
      { titulo: 'Restás y se va la y', latex: `\\begin{gathered} ${lineal([a1 * b2], ['x'])} - ${p(a2 * b1)}x = ${n(c1 * b2)} - ${p(c2 * b1)} \\\\[4pt] ${queda} \\end{gathered}`, resaltado: queda,
        texto: `A la primera le restás la segunda. Las y son iguales, así que se cancelan y queda una ecuación solo con x. ${det === 1 ? '' : `Dividís por ${M(det)} y tenés x.`}`,
        datos: [`«x = ${M(x0)}» también es una recta: la vertical naranja.`, 'Pasa justo por el cruce.'], recorda: 'Restar dos ecuaciones sirve para eliminar una incógnita.',
        escena: { objetos: [ejes, ...tenue, ...vertical, cartelX, sol], camara: cam(-20, 12) } },
      { titulo: 'Con x, buscás y', latex: `\\begin{gathered} ${lineal([a1], [''])} \\cdot ${p(x0)} ${b1 < 0 ? '-' : '+'} ${Math.abs(b1) === 1 ? '' : Math.abs(b1)}y = ${n(c1)} \\\\[4pt] ${b1 === 1 ? '' : `${lineal([b1], ['y'])} = ${n(c1 - a1 * x0)} \\quad\\Rightarrow\\quad `}y = ${n(y0)} \\end{gathered}`, resaltado: `y = ${n(y0)} `,
        texto: `Ponés ${M(x0)} en el lugar de x en la primera ecuación y despejás y. En el dibujo: te parás en x = ${M(x0)} y vas derecho hasta la recta azul.`,
        datos: [`Llegás a la altura ${M(y0)}.`, 'También podés usar la segunda ecuación: da lo mismo.'], recorda: 'Cuando tenés una incógnita, la reemplazás en cualquiera de las dos ecuaciones.',
        escena: { objetos: [ejes, ...recta('r1', r1, AZUL), nombre('n1', t1, e1, AZUL), ...recta('r2', r2, VERDE, .2), { id: 'sube', tipo: 'flecha', capa: 'solucion', color: AC, desde: [x0, 0, 0], hasta: [x0, y0, 0], grosor: .06 }, { id: 'cruza', tipo: 'segmento', capa: 'solucion', color: AC, desde: [x0, y0, 0], hasta: [0, y0, 0], grosor: .025 }, sol, cartel(`y = ${n(y0)}`)], camara: cam(12, 10) } },
      { titulo: 'Comprobás en la otra', latex: `\\begin{gathered} ${lineal([a2], [''])} \\cdot ${p(x0)} ${b2 < 0 ? '-' : '+'} ${Math.abs(b2)} \\cdot ${p(y0)} = ${n(c2)} \\\\[4pt] x = ${n(x0)}, \\quad y = ${n(y0)} \\end{gathered}`, resaltado: `x = ${n(x0)}, \\quad y = ${n(y0)}`,
        texto: `Reemplazás los dos números en la segunda ecuación, que es la que no usaste recién. Da ${M(c2)}, como tenía que dar: el punto está en las dos rectas.`,
        datos: [`Solución: x = ${M(x0)}, y = ${M(y0)}.`, 'Son dos números, pero es una sola solución: un punto.'], recorda: 'Comprobar lleva diez segundos y te avisa si hubo un error de signo.',
        escena: { objetos: [ejes, { ...sol, radio: .3 }, cartel(`(${n(x0)};\\ ${n(y0)})`), ...R1, ...R2], camara: cam(-10, 10) } }
    ];
  }
});
