// Cómo resolver cada tipo de problema de Introducción a la Física.
FQ.metodos('introfisica', [
// 1 Sistemas de coordenadas
[
 ['Restá las coordenadas: x₂ − x₁.', 'Tomá valor absoluto: una distancia nunca es negativa.', 'Cuidado al restar un número negativo: −10 − 19 = −29, y |−29| = 29.'],
 ['Primero corré el origen: restá la posición del nuevo origen, x − x₀.', 'Si el eje nuevo apunta al revés, cambiá el signo: x′ = −(x − x₀).', 'Chequeá con un dibujo: ¿el punto queda del lado positivo o negativo del eje nuevo?'],
 ['1 km/h = 1000 m / 3600 s = 1/3,6 m/s.', 'De km/h a m/s: dividí por 3,6.', 'De m/s a km/h: multiplicá por 3,6.'],
 ['Una coordenada en una recta depende de tres elecciones.', 'Dónde está el 0 (origen), hacia dónde crece (sentido) y cuánto mide 1 (unidad).', 'Si cambiás cualquiera de las tres, cambia el número que describe la misma posición.'],
],
// 2 Funciones de movimiento
[
 ['La posición en el instante t es x(t).', 'Reemplazá t por el valor pedido.', 'Hacé la cuenta respetando los signos y poné la unidad (m).'],
 ['Igualá x(t) al valor de la posición: te queda una cuadrática.', 'El término constante se cancela, así que podés sacar t de factor común: t(at + b) = 0.', 'Una solución es t = 0; la otra sale de at + b = 0, o sea t = −b/a.'],
 ['En x(t) = A cos(ωt), el coseno vale entre −1 y 1.', 'La mayor distancia al origen es |A| (la amplitud).', 'El período, cada cuánto se repite, es T = 2π/ω.'],
 ['Gráfico x(t): la pendiente es la velocidad.', 'Tramo horizontal: x no cambia, el cuerpo está quieto. Recta inclinada: velocidad constante.', 'x(t) tiene que ser continua: un cuerpo no puede estar en dos lugares a la vez ni saltar.'],
],
// 3 Velocidad
[
 ['La velocidad media es desplazamiento sobre tiempo: v̄ = (x(t₂) − x(t₁))/(t₂ − t₁).', 'Calculá x en cada instante reemplazando.', 'Restá y dividí por el intervalo de tiempo.', 'Si vuelve al mismo lugar, la velocidad media es 0 aunque se haya movido.'],
 ['La velocidad instantánea es la derivada: v(t) = x′(t).', 'Derivá: (at² + bt + c)′ = 2at + b.', 'Reemplazá el instante pedido.'],
 ['El cuerpo da la vuelta cuando su velocidad es 0.', 'Derivá x(t) e igualá v(t) = 0 para hallar el instante.', 'Si piden la posición, reemplazá ese instante en x(t).'],
],
// 4 Aceleración
[
 ['Derivá x(t) para obtener v(t).', 'Derivá otra vez para obtener a(t) = v′(t) = x″(t).', 'Reemplazá el instante pedido.'],
 ['Con aceleración constante: v = v₀ + a·t.', 'Si parte del reposo, v₀ = 0.', 'Reemplazá a y t.'],
 ['Si no te dan el tiempo, usá v² = v₀² + 2a·d.', 'Al frenar hasta parar, v = 0 y la aceleración es negativa: d = v₀²/(2|a|).', 'Si querés el tiempo: t = v₀/|a|.'],
 ['Con a constante, integrando dos veces: x(t) = x₀ + v₀t + a t²/2.', 'Identificá x₀, v₀ y a con su signo.', 'Reemplazá t y sumá cada término por separado.'],
],
// 5 Cinemática en el plano
[
 ['Calculá Δx y Δy.', 'Usá Pitágoras: d = √(Δx² + Δy²).', 'Suelen salir ternas como 3-4-5, 5-12-13 o 9-12-15.'],
 ['Despejá t de la ecuación de x(t) (la lineal): t = x/k.', 'Reemplazá ese t en y(t).', 'Simplificá: queda y en función de x, que es la trayectoria.'],
 ['El desplazamiento une el punto inicial con el final, sin importar el camino.', 'Este y norte son perpendiculares: armá un triángulo rectángulo.', 'Módulo = √(este² + norte²).'],
 ['Escribí la posición de cada uno: x = x₀ + v·t, con v negativa si va a la izquierda.', 'Se encuentran cuando están en el mismo lugar: igualá x_A = x_B.', 'Despejá t. Si piden dónde, reemplazá t en cualquiera de las dos.'],
],
// 6 Vectores r, v y a
[
 ['La velocidad es la derivada del vector posición, componente a componente.', 'Derivá x(t) y después y(t) por separado.', 'Reemplazá el instante: v = (vₓ, v_y).'],
 ['Separá el movimiento: horizontal con velocidad constante y vertical en caída libre.', 'Tiempo de caída: h = g t²/2, o sea t = √(2h/g). No depende de la velocidad horizontal.', 'Distancia horizontal = vₓ·t.'],
 ['Altura máxima: arriba v_y = 0, así que h = v₀ᵧ²/(2g).', 'Tiempo en el aire (sale y llega al suelo): sube v₀ᵧ/g y baja lo mismo, t = 2v₀ᵧ/g.', 'Alcance: R = v₀² sen(2θ)/g, máximo a 45°.'],
 ['La rapidez es el módulo del vector velocidad.', 'Elevá cada componente al cuadrado (el signo no importa).', 'Sumá y sacá la raíz.'],
 ['En un tiro sin rozamiento la única fuerza es el peso: a = (0, −g) siempre, incluso arriba de todo.', 'La aceleración tangencial cambia el módulo de la velocidad (la rapidez).', 'La aceleración normal o centrípeta cambia la dirección.'],
],
// 7 Movimiento circular
[
 ['El período T es el tiempo de una vuelta completa (2π rad).', 'Velocidad angular: ω = 2π/T.', 'Si te dan frecuencia f (vueltas por segundo), ω = 2πf.'],
 ['Aceleración centrípeta: a_c = ω²·r = v²/r.', 'Si tenés ω y r, usá la primera forma; si tenés v, la segunda (v = ωr).', 'Apunta siempre hacia el centro.'],
 ['De polares a cartesianas: x = r cos θ, y = r sen θ.', 'Usá los valores de cos y sen del ángulo.', 'Al revés: r = √(x² + y²) y tg θ = y/x, cuidando el cuadrante.'],
 ['Pensá en vueltas por minuto: 1/T₁ y 1/T₂.', 'Mismo sentido: se cruzan cuando el rápido le saca una vuelta, (1/T₁ − 1/T₂)·t = 1.', 'Sentidos opuestos: entre los dos completan una vuelta, (1/T₁ + 1/T₂)·t = 1.'],
 ['En el movimiento circular uniforme la rapidez es constante pero la dirección cambia.', 'Cambiar la dirección requiere aceleración: la centrípeta, v²/r hacia el centro.', 'Por eso la aceleración nunca es cero en un movimiento circular.'],
],
// 8 Transformaciones de Galileo
[
 ['A favor de la corriente, las velocidades se suman: v = v_bote + v_río.', 'En contra (río arriba), se restan: v = v_bote − v_río.'],
 ['Adición de velocidades: velocidad respecto de la vía = velocidad del tren + velocidad dentro del tren.', 'Si el pasajero camina hacia atrás, su velocidad cuenta con signo negativo.'],
 ['El bote apunta perpendicular a la orilla y la corriente es paralela: las velocidades forman un ángulo recto.', 'Rapidez respecto de la orilla: √(v_bote² + v_río²).', 'Arrastre: tarda t = ancho/v_bote en cruzar, y en ese tiempo la corriente lo lleva v_río·t.'],
 ['Galileo: x′ = x − V·t, donde V es la velocidad de S′ respecto de S.', 'Derivando: v′ = v − V.', 'Cuidado con el signo de V: si S′ va hacia los negativos, restar V suma.'],
 ['Entre sistemas que se mueven con velocidad relativa constante, v′ = v − V con V constante.', 'Derivando otra vez, a′ = a: la aceleración es la misma en los dos sistemas.', 'La posición y la velocidad cambian; la aceleración no.'],
],
]);
