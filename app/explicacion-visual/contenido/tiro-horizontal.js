// Explicación visual · tiro horizontal: una piedra sale de costado y otra se suelta al mismo tiempo; llegan juntas al suelo.
// datos: h = 5k² (altura), k (segundos que tarda) y, si la pregunta es la distancia, v0.
FQ.explicacion({
  id: 'tiro-horizontal', materia: 'intro-fisica', titulo: 'Tiro horizontal',
  capas: { ejes: ['Ejes y números', '#A89C90'], piedra: ['La piedra', '#F0BC4A'], gemela: ['Piedra que se suelta', '#C9A6FF'], camino: ['Trayectoria', '#6FB7E8'], velocidad: ['Velocidad', '#9FCBA8'], valores: ['Nombres y valores', '#F3E9DC'] },
  ejemplo: { h: 45, k: 3, v0: 6 },
  pasos({ h, k, v0 }) {
    const pideX = v0 !== undefined, v = v0 ?? 6, X = v * k, AZUL = '#6FB7E8', VERDE = '#9FCBA8', AC = '#F0BC4A', AM = '#C9A6FF';
    const y = t => h - 5 * t * t, seg = t => `t = ${dec(t.toFixed(1))} s`, ancho = Math.max(X, h * .45), x1 = ancho * 1.12, y1 = h * 1.12, tiempo = FQ.vis.reloj(k);
    const ejes = { id: 'graf', tipo: 'grafico', x: [0, x1], y: [0, y1] };
    const camino = { id: 'cam', tipo: 'curva', capa: 'camino', color: AZUL, grosor: .045, f: x => h - 5 * (x / v) ** 2, x: [0, X] };
    const piedra = { id: 'pie', tipo: 'punto', capa: 'piedra', color: AC, radio: .26, pos: [0, h, 0], en: t => ({ pos: [v * t, y(t), 0] }) };
    const gemela = { id: 'gem', tipo: 'punto', capa: 'gemela', color: AM, radio: .26, pos: [0, h, 0], en: t => ({ pos: [0, y(t), 0] }) };
    const nivel = { id: 'niv', tipo: 'segmento', capa: 'gemela', color: AM, grosor: .02, op: .7, desde: [0, h, 0], hasta: [.001, h, 0], en: t => ({ desde: [0, y(t), 0], hasta: [Math.max(.001, v * t), y(t), 0] }) };
    const cron = { id: 'cro', tipo: 'etiqueta', capa: 'valores', color: '#F3E9DC', clase: 'caja', pos: [0, h, 0], desvio: [44, -22], texto: seg(0), en: t => ({ texto: seg(t), pos: [v * t, y(t), 0] }) };
    const et = (id, pos, latex, color, desvio) => ({ id, tipo: 'etiqueta', capa: 'valores', color, pos, latex, desvio, clase: 'caja' });
    const L = Math.max(ancho, h) * .2, ev = L / Math.max(v, 10 * k);                      // largo de las flechas de velocidad
    const vx = { id: 'vx', tipo: 'flecha', capa: 'velocidad', color: VERDE, grosor: .05, desde: [0, h, 0], hasta: [Math.max(v * ev, L * .3), h, 0], en: t => ({ desde: [v * t, y(t), 0], hasta: [v * t + Math.max(v * ev, L * .3), y(t), 0] }) };
    const vy = { id: 'vy', tipo: 'flecha', capa: 'velocidad', color: '#E8876B', grosor: .05, desde: [0, h, 0], hasta: [0, h - .001, 0], en: t => ({ desde: [v * t, y(t), 0], hasta: [v * t, y(t) - Math.max(.001, 10 * t * ev), 0] }) };
    const fotos = Array.from({ length: k + 1 }, (_, i) => ({ id: 'f' + i, tipo: 'punto', capa: 'piedra', color: AC, radio: .15, op: .75, pos: [v * i, y(i), 0] }));
    const fotosG = Array.from({ length: k + 1 }, (_, i) => ({ id: 'g' + i, tipo: 'punto', capa: 'gemela', color: AM, radio: .15, op: .75, pos: [0, y(i), 0] }));
    const base = FQ.vis.encuadre([[0, 0], [x1, y1]], Math.max(x1, y1) * .07), cam = (giro, alto) => ({ ...base, giro, alto });
    const alt = { id: 'alt', tipo: 'segmento', capa: 'valores', color: '#F3E9DC', grosor: .02, desde: [0, 0, 0], hasta: [0, h, 0] }, nh = et('nh', [0, h / 2, 0], `h = ${h}\\text{ m}`, '#F3E9DC', [46, 0]);
    const cae = { id: 'fin', tipo: 'punto', capa: 'piedra', color: AC, radio: .26, pos: [X, 0, 0] };
    return [
      { titulo: 'Dos piedras, una sale de costado', latex: `h = ${h}\\text{ m}, \\qquad v_{y} = 0`, resaltado: 'v_{y} = 0',
        texto: 'La piedra amarilla sale de costado. La violeta se suelta en el mismo instante, desde la misma altura. Mirá la línea que las une: <b>siempre están al mismo nivel</b>.',
        datos: ['Horizontal quiere decir que al salir no sube ni baja.', 'El reloj marca los segundos del problema, no los tuyos.', ...(pideX ? [] : ['No te dan la velocidad de costado: dibujamos una cualquiera.'])], recorda: 'Ir de costado no hace caer ni más rápido ni más lento.',
        escena: { tiempo, objetos: [ejes, camino, gemela, nivel, piedra, cron], camara: cam(-18, 12) } },
      { titulo: 'Son dos movimientos a la vez', latex: 'x = v_x \\cdot t, \\qquad y = h - \\frac{1}{2} g t^2', resaltado: ['v_x \\cdot t', '\\frac{1}{2} g t^2'],
        texto: 'De costado nada empuja a la piedra: la flecha verde no cambia. Hacia abajo tira la gravedad: la flecha roja crece cada segundo.',
        datos: ['Costado: velocidad constante.', 'Abajo: caída libre.', 'Lo único que comparten es el tiempo.'], recorda: 'Separá siempre: una cuenta para x y otra para y.',
        escena: { tiempo, objetos: [ejes, camino, vx, vy, piedra, cron], camara: cam(0, 0) } },
      { titulo: 'El tiempo sale de la caída', latex: `${h} = \\frac{1}{2} \\cdot 10 \\cdot t^2 = 5t^2`, resaltado: '5t^2',
        texto: `Para llegar al suelo tiene que bajar ${h} m. En esa cuenta no aparece la velocidad de costado. Los puntos son fotos, una por segundo: se separan cada vez más.`,
        datos: [`t² = ${h} / 5 = ${k * k}.`, `t = ${k} s, porque ${k} · ${k} = ${k * k}.`], recorda: 'Cuánto tarda se calcula solo con la altura.',
        escena: { objetos: [ejes, { ...camino, op: .4 }, ...fotosG, ...fotos, nh], camara: cam(10, 8) } },
      ...(pideX ? [
        { titulo: 'La distancia sale del costado', latex: `x = v_x \\cdot t = ${v} \\cdot ${k} = ${X}`, resaltado: `= ${X}`,
          texto: `Mientras cae, avanza ${v} m por cada segundo. Como está ${k} s en el aire, avanza ${X} m.`,
          datos: ['Es velocidad constante: distancia = velocidad · tiempo.', 'No uses la gravedad de costado: ahí no actúa.'], recorda: 'Primero el tiempo con y, después la distancia con x.',
          escena: { objetos: [ejes, camino, ...fotos.slice(0, -1), cae, { id: 'dx', tipo: 'flecha', capa: 'velocidad', color: VERDE, desde: [0, 0, 0], hasta: [X, 0, 0], grosor: .05 }, et('nx', [X, 0, 0], `x = ${X}\\text{ m}`, AC, [0, -24])], camara: cam(-10, 10) } }] : [
        { titulo: '¿Y si sale más rápido?', latex: `t = \\sqrt{\\frac{2h}{g}} = ${k}`, resaltado: `= ${k}`,
          texto: 'La piedra azul sale el doble de rápido. Cae más lejos, pero toca el suelo en el mismo instante que las otras dos.',
          datos: ['En la fórmula del tiempo no está la velocidad.'], recorda: 'Más rápido de costado = más lejos, no más tiempo.',
          escena: { tiempo, objetos: [ejes, camino, gemela, piedra, cron, { id: 'cam2', tipo: 'curva', capa: 'camino', color: AZUL, grosor: .03, op: .6, f: x => h - 5 * (x / (2 * v)) ** 2, x: [0, 2 * X] }, { id: 'rap', tipo: 'punto', capa: 'piedra', color: AZUL, radio: .26, pos: [0, h, 0], en: t => ({ pos: [2 * v * t, y(t), 0] }) }], camara: { ...FQ.vis.encuadre([[0, 0], [Math.max(x1, 2 * X * 1.05), y1]], Math.max(x1, y1) * .07), giro: -8, alto: 8 } } }]),
      { titulo: 'Comprobás', latex: pideX ? `y = ${h} - 5 \\cdot ${k}^2 = 0, \\qquad x = ${X}` : `y = ${h} - 5 \\cdot ${k}^2 = 0, \\qquad t = ${k}`, resaltado: pideX ? `x = ${X}` : `t = ${k}`,
        texto: `Ponés t = ${k} en la altura: ${h} − ${h} = 0. Da el suelo, así que el tiempo está bien.`,
        datos: [pideX ? `Respuesta: cae a ${X} m.` : `Respuesta: tarda ${k} s.`], recorda: 'Si la altura final no da 0, revisá el tiempo antes de seguir.',
        escena: { tiempo, objetos: [ejes, camino, piedra, cron], camara: cam(-14, 14) } }
    ];
  }
});
