// Explicación visual · tiro oblicuo desde el suelo. datos: k y pide.
//   pide 'altura' o 'vuelo': la velocidad vertical es 10k (la horizontal no la dan: se dibuja una cualquiera).
//   pide 'alcance': sale a 45° con rapidez 10k.
FQ.explicacion({
  id: 'tiro-oblicuo', materia: 'intro-fisica', titulo: 'Tiro oblicuo',
  capas: { ejes: ['Ejes y números', '#A89C90'], piedra: ['El proyectil', '#F0BC4A'], camino: ['Trayectoria', '#6FB7E8'], costado: ['Velocidad de costado', '#9FCBA8'], vertical: ['Velocidad vertical', '#E8876B'], valores: ['Nombres y valores', '#F3E9DC'] },
  ejemplo: { k: 3, pide: 'altura' },
  pasos({ k, pide }) {
    const AZUL = '#6FB7E8', VERDE = '#9FCBA8', ROJO = '#E8876B', AC = '#F0BC4A', BL = '#F3E9DC', al = pide === 'alcance';
    const uy = al ? 10 * k * Math.SQRT1_2 : 10 * k, ux = al ? uy : 6 * k, T = uy / 5, H = uy * uy / 20, X = ux * T, tiempo = FQ.vis.reloj(T);
    const px = t => ux * t, py = t => Math.max(0, uy * t - 5 * t * t), seg = t => `t = ${dec(t.toFixed(1))} s`, uno = x => dec(x.toFixed(1)), tex1 = x => x.toFixed(1).replace('.', '{,}');
    const x1 = X * 1.1, y1 = H * 1.25, ejes = { id: 'graf', tipo: 'grafico', x: [0, x1], y: [0, y1] };
    const camino = { id: 'cam', tipo: 'curva', capa: 'camino', color: AZUL, grosor: .045, f: x => Math.max(0, uy * x / ux - 5 * (x / ux) ** 2), x: [0, X] };
    const bola = { id: 'bol', tipo: 'punto', capa: 'piedra', color: AC, radio: .26, pos: [0, 0, 0], en: t => ({ pos: [px(t), py(t), 0] }) };
    const cron = { id: 'cro', tipo: 'etiqueta', capa: 'valores', color: BL, clase: 'caja', pos: [0, 0, 0], desvio: [0, 24], texto: seg(0), en: t => ({ texto: seg(t), pos: [px(t), py(t), 0] }) };
    const e = Math.max(X, H) * .24 / uy, no0 = v => Math.abs(v) < .02 * uy ? .02 * uy * (v < 0 ? -1 : 1) : v;
    const fl = (id, capa, color, f, grosor = .05) => ({ id, tipo: 'flecha', capa, color, grosor, ...f(0), en: f });
    const vel = fl('v', 'piedra', AC, t => ({ desde: [px(t), py(t), 0], hasta: [px(t) + ux * e, py(t) + (uy - 10 * t) * e, 0] }));
    const vx = fl('vx', 'costado', VERDE, t => ({ desde: [px(t), py(t), 0], hasta: [px(t) + ux * e, py(t), 0] }));
    const vy = fl('vy', 'vertical', ROJO, t => ({ desde: [px(t), py(t), 0], hasta: [px(t), py(t) + no0(uy - 10 * t) * e, 0] }));
    const et = (id, pos, latex, color, desvio) => ({ id, tipo: 'etiqueta', capa: 'valores', color, pos, latex, desvio, clase: 'caja' });
    const base = FQ.vis.encuadre([[0, 0], [x1, y1]], Math.max(x1, y1) * .08), cam = (giro, alto) => ({ ...base, giro, alto });
    const cima = { id: 'cima', tipo: 'punto', capa: 'piedra', color: AC, radio: .26, pos: [X / 2, H, 0] }, alt = { id: 'alt', tipo: 'segmento', capa: 'vertical', color: ROJO, grosor: .03, desde: [X / 2, 0, 0], hasta: [X / 2, H, 0] };
    const llega = { id: 'lle', tipo: 'punto', capa: 'piedra', color: AC, radio: .26, pos: [X, 0, 0] }, lejos = { id: 'lej', tipo: 'flecha', capa: 'costado', color: VERDE, grosor: .05, desde: [0, 0, 0], hasta: [X, 0, 0] };
    const h = 5 * k * k, R = 10 * k * k;
    const medio = al
      ? { titulo: 'Repartís la velocidad', latex: `v_x = v_y = ${10 * k} \\cdot \\frac{\\sqrt{2}}{2} \\approx ${tex1(uy)}`, resaltado: `\\approx ${tex1(uy)}`,
        texto: 'A 45° la velocidad se reparte igual: lo mismo para el costado que para arriba. Una mitad decide cuánto tiempo vuela y la otra, cuánto avanza.',
        datos: [`Sube durante v<sub>y</sub>/g ≈ ${uno(uy / 10)} s y vuela el doble: ≈ ${uno(T)} s.`], recorda: 'A 45° las dos componentes son iguales.' }
      : { titulo: 'Arriba de todo, la vertical es cero', latex: `v_y = ${10 * k} - 10t = 0 \\Rightarrow t = ${k}`, resaltado: `t = ${k}`,
        texto: `La gravedad le saca 10 m/s por segundo a la velocidad vertical. Empieza en ${10 * k}, así que tarda ${k} s en quedarse sin nada: ese es el punto más alto.`,
        datos: ['La velocidad de costado sigue igual: la piedra no se frena del todo.', 'La aceleración ahí arriba sigue siendo g.'], recorda: 'Punto más alto: vertical cero, no velocidad cero.' };
    const fin = {
      altura: { titulo: 'Cuánto subió', latex: `H = \\frac{v_y^2}{2g} = \\frac{${100 * k * k}}{20} = ${h}`, resaltado: `= ${h}`, texto: `Desde ${10 * k} m/s hasta 0 en ${k} s: el promedio es ${5 * k} m/s. En ${k} s sube ${5 * k} · ${k} = ${h} m.`,
        datos: ['No depende de la velocidad de costado.', `Respuesta: ${h} m.`], recorda: 'Altura máxima: velocidad vertical al cuadrado sobre 2g.', objs: [cima, alt, et('nH', [X / 2, H / 2, 0], `H = ${h}\\text{ m}`, ROJO, [52, 0])] },
      vuelo: { titulo: 'Bajar tarda lo mismo que subir', latex: `t = 2 \\cdot \\frac{v_y}{g} = 2 \\cdot ${k} = ${2 * k}`, resaltado: `= ${2 * k}`, texto: `La curva es simétrica: ${k} s para arriba y ${k} s para abajo. En total está ${2 * k} s en el aire.`,
        datos: ['Vale porque sale del suelo y vuelve al suelo.', `Respuesta: ${2 * k} s.`], recorda: 'Tiempo de vuelo = el doble del tiempo de subida.', objs: [cima, { ...alt, op: .6 }, llega, et('ns', [X / 4, H * .75, 0], `${k}\\text{ s}`, AZUL, [-34, -10]), et('nb', [X * .75, H * .75, 0], `${k}\\text{ s}`, AZUL, [34, -10])] },
      alcance: { titulo: 'Hasta dónde llega', latex: `R = \\frac{v_0^2 \\cdot \\operatorname{sen} 90°}{g} = \\frac{${100 * k * k}}{10} = ${R}`, resaltado: `= ${R}`, texto: `Avanza ≈ ${uno(ux)} m por segundo durante ≈ ${uno(T)} s. Con las cuentas exactas da ${R} m.`,
        datos: ['El doble de 45° es 90°, y su seno vale 1: es lo máximo.', `Respuesta: ${R} m.`], recorda: 'Desde el suelo, 45° es el ángulo que llega más lejos.', objs: [llega, lejos, et('nR', [X / 2, 0, 0], `R = ${R}\\text{ m}`, AC, [0, 26])] }
    }[pide];
    const { objs, ...ultimo } = fin;
    return [
      { titulo: 'Sube, se frena y vuelve', latex: al ? `v_0 = ${10 * k}\\text{ m/s}, \\qquad \\theta = 45°` : `v_y = ${10 * k}\\text{ m/s}`, resaltado: al ? '45°' : `${10 * k}`,
        texto: 'La flecha es la velocidad: apunta hacia donde va el proyectil en cada instante. Al subir se inclina, arriba queda acostada y después apunta para abajo.',
        datos: ['El reloj marca los segundos del problema, no los tuyos.', ...(al ? [] : ['No te dan la velocidad de costado: dibujamos una cualquiera.'])], recorda: 'La velocidad siempre es tangente al camino.',
        escena: { tiempo, objetos: [ejes, camino, vel, bola, cron], camara: cam(-18, 12) } },
      { titulo: 'La partís en dos', latex: 'v_x = \\text{constante}, \\qquad v_y = v_{0y} - g t', resaltado: '- g t',
        texto: 'La flecha verde no cambia nunca: de costado nada la empuja. La roja se achica, llega a cero arriba y crece para abajo.',
        datos: ['Costado: velocidad constante.', 'Vertical: igual que tirar algo derecho para arriba.'], recorda: 'La gravedad solo toca la parte vertical.',
        escena: { tiempo, objetos: [ejes, camino, vx, vy, bola, cron], camara: cam(0, 0) } },
      { ...medio, escena: { objetos: [ejes, camino, ...(al ? [] : [cima, { id: 'vxc', tipo: 'flecha', capa: 'costado', color: VERDE, grosor: .05, desde: [X / 2, H, 0], hasta: [X / 2 + ux * e, H, 0] }, et('n0', [X / 2, H, 0], 'v_y = 0', ROJO, [0, -26])]), ...(al ? [vx, vy, vel].map(({ en, ...o }) => o) : [])], camara: al ? { centro: [ux * e * .9, uy * e * .75, 0], caja: [ux * e * 1.5, uy * e * 1.2], giro: -8, alto: 6 } : cam(8, 8) } },
      { ...ultimo, escena: { objetos: [ejes, camino, ...objs], camara: cam(-8, 10) } },
      { titulo: 'Comprobás mirando el reloj', latex: { altura: `y(${k}) = ${10 * k} \\cdot ${k} - 5 \\cdot ${k}^2 = ${h}`, vuelo: `y(${2 * k}) = ${10 * k} \\cdot ${2 * k} - 5 \\cdot ${2 * k}^2 = 0`, alcance: `R = v_x \\cdot t \\approx ${tex1(ux)} \\cdot ${tex1(T)} \\approx ${R}` }[pide], resaltado: [],
        texto: { altura: `Ponés t = ${k} en la altura y da ${h} m, lo mismo que con la fórmula.`, vuelo: `Ponés t = ${2 * k} en la altura y da 0: está otra vez en el suelo.`, alcance: 'Velocidad de costado por tiempo de vuelo da lo mismo. Usamos ≈ porque los decimales están cortados.' }[pide],
        datos: ['Mirá el movimiento entero y fijate que coincida.'], recorda: 'Si las dos cuentas dan lo mismo, vas bien.',
        escena: { tiempo, objetos: [ejes, camino, bola, cron, ...objs.filter(o => o.id !== 'cima' && o.id !== 'lle').map(o => ({ ...o, op: .55 }))], camara: cam(-14, 14) } }
    ];
  }
});
