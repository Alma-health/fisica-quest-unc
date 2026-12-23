// Explicación visual · distancia entre dos puntos: dos flechas que se suman y Pitágoras con sus cuadrados.
// datos: A = (x1, y1), B = (x2, y2).
FQ.explicacion({
  id: 'distancia', materia: 'nivelacion', titulo: 'Distancia entre dos puntos',
  capas: { ejes: ['Ejes y números', '#A89C90'], flechas: ['Flechas', '#6FB7E8'], cuadrados: ['Cuadrados', '#9FCBA8'], valores: ['Nombres y valores', '#F3E9DC'] },
  ejemplo: { x1: -2, y1: -1, x2: 2, y2: 2 },
  pasos({ x1, y1, x2, y2 }) {
    const { n, p } = FQ.vis.tex, AZUL = '#6FB7E8', VERDE = '#9FCBA8', AC = '#F08A45';
    const dx = x2 - x1, dy = y2 - y1, a = Math.abs(dx), b = Math.abs(dy), c = Math.hypot(a, b), sx = Math.sign(dx), sy = Math.sign(dy);
    const A = [x1, y1, 0], B = [x2, y2, 0], C = [x2, y1, 0], O = [0, 0, 0], num = x => M(String(+x.toFixed(2)).replace('.', ','));
    const lim = (u, v) => [Math.min(u, v, 0) - 1.5, Math.max(u, v, 0) + 1.5];
    const ejes = { id: 'graf', tipo: 'grafico', x: lim(x1, x2), y: lim(y1, y2) };
    const pt = (id, P, color, txt, d) => [{ id, tipo: 'punto', capa: 'valores', color, pos: P, radio: .2 }, { id: 'n' + id, tipo: 'etiqueta', capa: 'valores', color, pos: P, texto: txt, desvio: d, clase: 'caja' }];
    const pts = [...pt('A', A, '#F3E9DC', `A ${M(`(${x1}, ${y1})`)}`, [-sx * 48, sy * 22]), ...pt('B', B, '#F3E9DC', `B ${M(`(${x2}, ${y2})`)}`, [sx * 48, -sy * 22])];
    const puntos = pts.filter(o => o.tipo === 'punto');
    const f = (id, desde, hasta, color, grosor) => ({ id, tipo: 'flecha', capa: 'flechas', color, desde, hasta, grosor });
    const et = (id, P, texto, color, desvio = [0, 0]) => ({ id, tipo: 'etiqueta', capa: 'valores', color, pos: P, texto, desvio, clase: 'caja' });
    const medio = (P, Q) => P.map((v, i) => (v + Q[i]) / 2);
    const h = f('h', A, C, AZUL), v = f('v', C, B, VERDE), hip = f('hip', A, B, AC, .065);
    const nh = et('nh', medio(A, C), num(a), AZUL, [0, sy * 22]), nv = et('nv', medio(C, B), num(b), VERDE, [sx * 24, 0]);
    // cuadrado apoyado en el lado PQ; w es la dirección en la que se extiende (hacia vos: parado; hacia afuera: acostado)
    const cuad = (id, P, Q, w, l, color) => { const m = medio(P, Q); return { id, tipo: 'plano', capa: 'cuadrados', color, vidrio: .28, centro: m.map((x, i) => x + w[i] * l / 2), u: P.map((x, i) => (Q[i] - x) / 2), v: w.map(x => x * l / 2) } };
    const Z = [0, 0, 1], W = [[0, -sy, 0], [sx, 0, 0], [-sx * b / c, sy * a / c, 0]], lados = [['q1', A, C, a, AZUL], ['q2', C, B, b, VERDE], ['q3', A, B, c, AC]];
    const parados = lados.map(([id, P, Q, l, col]) => cuad(id, P, Q, Z, l, col)), acostados = lados.map(([id, P, Q, l, col], i) => cuad(id, P, Q, W[i], l, col));
    const areas = acostados.map((q, i) => et('ar' + i, q.centro, [a, b, c].map(l => num(l * l))[i], lados[i][4]));
    const { encuadre } = FQ.vis, cerca = encuadre([A, B, O], 2), ampl = encuadre(acostados.flatMap(q => [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([s, t]) => q.centro.map((x, i) => x + s * q.u[i] + t * q.v[i]))), 1);
    // el lado desde donde se mira depende de para dónde sube el triángulo: así el cuadrado naranja nunca queda de canto
    const paradoCam = { centro: [ampl.centro[0], ampl.centro[1], c / 3], caja: [Math.max(a, b, c) * .95 + 1, Math.max(a, b, c) * .95 + 1], giro: -38 * sx * sy, alto: 28 };
    const lado = d => d > 0 ? 'derecha' : 'izquierda', alt = d => d > 0 ? 'arriba' : 'abajo';
    return [
      { titulo: 'Los dos puntos', latex: `A = (${n(x1)};\\ ${n(y1)}) \\qquad B = (${n(x2)};\\ ${n(y2)})`, resaltado: [`(${n(x1)};\\ ${n(y1)})`, `(${n(x2)};\\ ${n(y2)})`],
        texto: 'Cada punto tiene dos números: cuánto está para el costado (x) y cuánto para arriba o para abajo (y). Querés saber cuánto mide el camino derecho de A a B.',
        datos: ['Primero va la x, después la y.', 'Un número negativo es para la izquierda o para abajo.'], recorda: 'Un punto es una dirección: tanto en x, tanto en y.',
        escena: { objetos: [ejes, ...pts], camara: { ...cerca, giro: -18, alto: 16 } } },
      { titulo: 'Cuánto te movés para el costado', latex: `\\Delta x = x_2 - x_1 = ${n(x2)} - ${p(x1)} = ${n(dx)}`, resaltado: `${n(x2)} - ${p(x1)} = ${n(dx)}`,
        texto: `Salís de A y caminás solo en horizontal hasta quedar ${sy > 0 ? 'debajo' : 'arriba'} de B. Restás las x: la de llegada menos la de salida.`,
        datos: [`Te movés ${num(a)} hacia la ${lado(dx)}.`, 'El triángulo Δ se lee «delta» y quiere decir «cuánto cambió».'], recorda: 'Lo que cambió = final − inicial.',
        escena: { objetos: [ejes, ...pts, h, nh], camara: { ...cerca, giro: -8, alto: 10 } } },
      { titulo: 'Cuánto te movés para arriba o abajo', latex: `\\Delta y = y_2 - y_1 = ${n(y2)} - ${p(y1)} = ${n(dy)}`, resaltado: `${n(y2)} - ${p(y1)} = ${n(dy)}`,
        texto: 'Ahora caminás en vertical hasta llegar a B. Hacés la misma resta con las y.',
        datos: [`Te movés ${num(b)} hacia ${alt(dy)}.`, 'Una flecha y después la otra: así se suman flechas.'], recorda: 'Todo movimiento se puede partir en uno horizontal y uno vertical.',
        escena: { objetos: [ejes, ...pts, h, v, nh, nv], camara: { ...cerca, giro: 8, alto: 10 } } },
      { titulo: 'Aparece un triángulo rectángulo', latex: 'd^2 = (\\Delta x)^2 + (\\Delta y)^2', resaltado: 'd^2',
        texto: 'El camino derecho, el naranja, cierra un triángulo con un ángulo recto. Por eso vale Pitágoras. Sobre cada lado se levanta un cuadrado: girá la escena para verlos.',
        datos: ['El lado que buscás, d, es el más largo: la hipotenusa.', 'd² es el área del cuadrado naranja.'], recorda: 'Pitágoras vale cuando hay un ángulo recto, y acá siempre lo hay.',
        escena: { objetos: [{ ...ejes, op: .5 }, ...puntos, h, v, hip, ...parados], camara: paradoCam } },
      { titulo: 'Sumás las áreas', latex: `d^2 = ${n(a)}^2 + ${n(b)}^2 = ${n(a * a)} + ${n(b * b)} = ${n(a * a + b * b)}`, resaltado: `${n(a * a)} + ${n(b * b)} = ${n(a * a + b * b)}`,
        texto: `Los cuadrados se acuestan sobre el plano. El azul y el verde juntos ocupan lo mismo que el naranja: ${num(a * a)} + ${num(b * b)} = ${num(a * a + b * b)}.`,
        datos: ['El signo ya no importa: al elevar al cuadrado, siempre da positivo.', `No es ${num(a)} + ${num(b)} = ${num(a + b)}: eso sería ir doblando en la esquina.`], recorda: 'Se suman los cuadrados de los lados, no los lados.',
        escena: { objetos: [{ ...ejes, op: .35 }, h, v, hip, ...acostados, ...areas], camara: { ...ampl, giro: 0, alto: 0 } } },
      { titulo: 'Sacás la raíz', latex: `d = \\sqrt{${n(a * a + b * b)}} = ${n(c)}`, resaltado: `= ${n(c)}`,
        texto: `El área del cuadrado naranja es ${num(a * a + b * b)}. Su lado es la raíz: ${num(c)}. Eso mide el camino derecho de A a B.`,
        datos: [`La flecha azul más la verde dan la naranja: mide ${num(c)}.`, 'Si vas de B a A, la distancia es la misma.'], recorda: 'Distancia = √(cambio en x² + cambio en y²).',
        escena: { objetos: [ejes, ...pts, { ...h, op: .45 }, { ...v, op: .45 }, { ...hip, grosor: .085 }, et('nd', medio(A, B), `d = ${num(c)}`, AC, [-sx * 34, -sy * 22])], camara: { ...cerca, giro: -14, alto: 12 } } }
    ];
  }
});
