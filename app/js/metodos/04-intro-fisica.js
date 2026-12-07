// Explicaciones fáciles de 04-intro-fisica: [qué te piden, "Imaginalo así", [pasos]] por generador.
// Generado con tools/extraer-explicaciones.js a partir de juegos/04-intro-fisica.html; no editar a mano.
FQ.metodos('introfisica', [
 [
  [
   "Te piden la distancia entre dos cuerpos que están sobre una recta.",
   "Imaginá una regla gigante en el piso. Cada cuerpo está parado en un número. La distancia es cuántos pasos hay de uno al otro, y siempre es positiva.",
   [
    "Restá las dos posiciones: x₂ − x₁.",
    "Si te da negativo, sacale el signo (valor absoluto).",
    "Esa es la distancia en metros."
   ]
  ],
  [
   "Te piden la nueva coordenada de un punto si movés el cero de la regla.",
   "Es como mover la cinta métrica: el punto no se mueve, pero el número que le toca cambia.",
   [
    "Si el sentido no cambia: nueva posición = posición vieja − dónde pusiste el nuevo cero.",
    "Si además das vuelta la regla, cambiale el signo al resultado.",
    "Cuidado con los números negativos: restar un negativo es sumar."
   ]
  ],
  [
   "Te piden pasar de km/h a m/s, o al revés.",
   "1 km son 1000 m y 1 hora son 3600 s. El número mágico para pasar de uno a otro es 3,6.",
   [
    "De km/h a m/s: dividí por 3,6.",
    "De m/s a km/h: multiplicá por 3,6.",
    "Ejemplo: 72 km/h ÷ 3,6 = 20 m/s."
   ]
  ],
  [
   "Preguntas sobre qué hace falta para ubicar algo en una recta.",
   "Para decir dónde estás en una calle hace falta saber dónde está el cero, para qué lado se cuenta y cuánto mide cada paso.",
   [
    "Origen: el cero.",
    "Sentido: para qué lado los números crecen.",
    "Unidad: cuánto mide 1 (metros, centímetros…)."
   ]
  ]
 ],
 [
  [
   "Te dan x(t) = x₀ + v·t y te preguntan dónde está el cuerpo en un tiempo.",
   "x(t) es como una receta: le das el tiempo y te devuelve la posición.",
   [
    "Reemplazá t por el número que te dan.",
    "Multiplicá v por t.",
    "Sumale x₀ (la posición inicial).",
    "Ese es el lugar, en metros."
   ]
  ],
  [
   "Te preguntan cuándo el cuerpo vuelve a pasar por el mismo lugar donde empezó.",
   "El cuerpo va, frena y vuelve. Buscás el otro momento en que la posición es la misma que al principio.",
   [
    "Igualá x(t) a la posición inicial c.",
    "El c se cancela de los dos lados.",
    "Sacá t de factor común: t·(at + b) = 0.",
    "Una solución es t = 0; la otra es la que buscás."
   ]
  ],
  [
   "Preguntas sobre un movimiento de ida y vuelta, x(t) = A cos(ωt).",
   "Es como un columpio que va y viene. A es hasta dónde llega y el período es cuánto tarda en volver.",
   [
    "La mayor distancia al origen es A (porque el coseno va de −1 a 1).",
    "El período es 2π/ω.",
    "Si ω es grande, va y viene más rápido."
   ]
  ],
  [
   "Preguntas sobre cómo leer un gráfico de posición contra tiempo.",
   "El gráfico es como una película del movimiento. Que la línea esté plana quiere decir que la posición no cambia.",
   [
    "Línea horizontal: el cuerpo está quieto.",
    "Línea inclinada: velocidad constante.",
    "Curva: la velocidad cambia (hay aceleración).",
    "El gráfico no puede tener saltos: nadie se teletransporta."
   ]
  ]
 ],
 [
  [
   "Te piden la velocidad media entre dos tiempos.",
   "La velocidad media es cuántos metros hiciste dividido por cuánto tardaste, como el promedio de un viaje.",
   [
    "Calculá la posición en el tiempo final: x(t₂).",
    "Calculá la posición en el tiempo inicial: x(t₁).",
    "Restá: x(t₂) − x(t₁).",
    "Dividí por t₂ − t₁."
   ]
  ],
  [
   "Te piden la velocidad en un instante exacto.",
   "Es lo que marca el velocímetro justo en ese momento. Se calcula derivando la posición.",
   [
    "Derivá x(t): at² pasa a 2at, bt pasa a b y el número solo desaparece.",
    "Eso es v(t).",
    "Reemplazá t por el número que te dan."
   ]
  ],
  [
   "Te preguntan cuándo o dónde el cuerpo se detiene y da la vuelta.",
   "Al tirar una pelota hacia arriba, en el punto más alto se queda quieta un instante: velocidad cero.",
   [
    "Calculá v(t) derivando.",
    "Igualá v(t) = 0 y despejá t: ese es el momento.",
    "Si te piden dónde, reemplazá ese t en x(t)."
   ]
  ]
 ],
 [
  [
   "Te piden la aceleración en un instante.",
   "La aceleración es cuánto cambia la velocidad. Se saca derivando dos veces la posición.",
   [
    "Derivá x(t): obtenés v(t).",
    "Derivá v(t): obtenés a(t).",
    "Reemplazá t."
   ]
  ],
  [
   "Un auto arranca quieto y acelera parejo: ¿qué velocidad tiene o cuánto recorrió?",
   "Cada segundo la velocidad sube lo mismo, como subir una escalera de escalones iguales.",
   [
    "Velocidad: v = a·t.",
    "Distancia recorrida: d = a·t²/2.",
    "Reemplazá y calculá."
   ]
  ],
  [
   "Un auto frena hasta parar: ¿cuántos metros recorre?",
   "Cuanto más rápido vas, muchísimo más lejos frenás: el doble de velocidad necesita cuatro veces más distancia.",
   [
    "Usá d = v₀² / (2a).",
    "v₀ es la velocidad inicial y a cuánto frena por segundo.",
    "Calculá v₀² y dividí por 2a."
   ]
  ],
  [
   "Te dan aceleración, velocidad inicial y posición inicial: ¿dónde está en un tiempo t?",
   "Es la fórmula completa del movimiento con aceleración constante: dónde empezaste, más lo que avanzás por tu velocidad, más lo extra por la aceleración.",
   [
    "Usá x = x₀ + v₀·t + a·t²/2.",
    "Reemplazá cada número.",
    "Cuidado con los signos negativos.",
    "Sumá todo."
   ]
  ]
 ],
 [
  [
   "Te piden la distancia entre dos puntos de un plano.",
   "Es Pitágoras: lo que te movés a lo ancho y a lo alto forman un triángulo, y la distancia es el lado largo.",
   [
    "Calculá Δx = x₂ − x₁.",
    "Calculá Δy = y₂ − y₁.",
    "Distancia = √(Δx² + Δy²)."
   ]
  ],
  [
   "Te dan x(t) e y(t) y te piden el camino dibujado (la trayectoria).",
   "La trayectoria es el dibujo que queda en el piso, como las huellas en la arena. Para verla hay que sacar el tiempo de en medio.",
   [
    "Despejá t de la ecuación de x: t = x/a.",
    "Reemplazá ese t en la ecuación de y.",
    "Simplificá: queda y en función de x (una parábola)."
   ]
  ],
  [
   "Te preguntan el desplazamiento o la distancia recorrida en una caminata en L.",
   "Distancia recorrida es lo que caminaste con los pies. Desplazamiento es la línea recta desde donde saliste hasta donde llegaste, como un pájaro volando.",
   [
    "Distancia recorrida: sumá todos los tramos.",
    "Desplazamiento: usá Pitágoras con los dos tramos.",
    "Ejemplo: 3 al este y 4 al norte → recorrido 7, desplazamiento 5."
   ]
  ],
  [
   "Dos cuerpos van uno hacia el otro: ¿cuándo se encuentran?",
   "Si dos amigos corren a encontrarse, la distancia entre ellos se achica con la suma de sus velocidades.",
   [
    "Sumá las dos velocidades.",
    "Dividí la distancia inicial por esa suma.",
    "Ese es el tiempo del encuentro."
   ]
  ]
 ],
 [
  [
   "Te dan el vector posición r(t) = (x(t), y(t)) y te piden la velocidad.",
   "La velocidad es una flecha con dos partes: cuánto avanzás a lo ancho y cuánto a lo alto por segundo. Se calcula derivando cada parte por separado.",
   [
    "Derivá x(t): esa es la primera componente.",
    "Derivá y(t): esa es la segunda.",
    "Reemplazá t en las dos.",
    "Escribí (vₓ, v_y)."
   ]
  ],
  [
   "Una piedra tirada horizontalmente desde una altura: ¿cuánto tarda en caer o qué tan lejos llega?",
   "Lo de arriba-abajo y lo de adelante son dos películas separadas. Hacia abajo cae como si la soltaras; hacia adelante avanza parejo.",
   [
    "Tiempo de caída: altura = 5·t² (con g = 10), despejá t.",
    "No depende de la velocidad horizontal.",
    "Distancia horizontal: velocidad horizontal × tiempo."
   ]
  ],
  [
   "Un proyectil lanzado hacia arriba: altura máxima, tiempo en el aire o alcance.",
   "La gravedad frena la subida, hasta que en la punta la velocidad hacia arriba es cero, y después baja igual que subió.",
   [
    "Altura máxima: v₀ᵧ² / 20.",
    "Tiempo de subida: v₀ᵧ / 10. Tiempo total: el doble.",
    "Alcance a 45°: v₀² / 10."
   ]
  ],
  [
   "Te piden la rapidez (el tamaño de la velocidad) sabiendo sus componentes.",
   "La rapidez es el largo de la flecha velocidad. Es Pitágoras otra vez.",
   [
    "Elevá cada componente al cuadrado.",
    "Sumalos.",
    "Sacá la raíz. Los signos no importan."
   ]
  ],
  [
   "Preguntas de teoría sobre tiro oblicuo y aceleración.",
   "En el aire, lo único que actúa es la gravedad, y siempre tira para abajo, incluso en la punta.",
   [
    "La aceleración siempre es (0, −g).",
    "Aceleración tangencial: cambia la rapidez.",
    "Aceleración normal: cambia la dirección."
   ]
  ]
 ],
 [
  [
   "Te piden la velocidad angular sabiendo cuánto tarda en dar una vuelta.",
   "Una vuelta completa son 2π radianes. La velocidad angular es cuánto giro hacés por segundo.",
   [
    "Usá ω = 2π / T.",
    "T es el tiempo de una vuelta.",
    "Simplificá: T = 4 da π/2."
   ]
  ],
  [
   "Algo gira en un círculo: ¿qué rapidez o qué aceleración hacia el centro tiene?",
   "En una calesita, los caballitos de afuera van más rápido que los de adentro, aunque todos dan la vuelta al mismo tiempo.",
   [
    "Rapidez: v = ω·r.",
    "Aceleración hacia el centro: a = ω²·r.",
    "Multiplicá los números."
   ]
  ],
  [
   "Te piden pasar de coordenadas polares (distancia y ángulo) a cartesianas (x, y).",
   "Polares es decir «caminá 2 metros mirando hacia tal ángulo». Cartesianas es decir «tanto a la derecha y tanto hacia arriba».",
   [
    "x = r · cos θ.",
    "y = r · sen θ.",
    "Usá los valores conocidos de seno y coseno.",
    "Ejemplo: r = 2, θ = π/3 da (1, √3)."
   ]
  ],
  [
   "Dos corredores en una pista redonda: ¿cuándo se vuelven a cruzar?",
   "Si van para el mismo lado, el rápido tiene que sacarle una vuelta entera al lento. Si van para lados opuestos, entre los dos completan una vuelta.",
   [
    "Mismo sentido: t = T₁·T₂ / (T₂ − T₁).",
    "Sentidos opuestos: t = T₁·T₂ / (T₁ + T₂).",
    "Reemplazá y simplificá la fracción."
   ]
  ],
  [
   "Preguntas sobre la aceleración en un movimiento circular.",
   "Aunque vayas siempre a la misma rapidez en una curva, tu dirección cambia todo el tiempo. Por eso hay aceleración, y apunta al centro.",
   [
    "La aceleración centrípeta apunta al centro del círculo.",
    "Vale v²/r.",
    "No es cero aunque la rapidez sea constante."
   ]
  ]
 ],
 [
  [
   "Un bote en un río: ¿qué tan rápido va o cuánto tarda?",
   "El agua lleva al bote como una cinta transportadora. A favor de la corriente se suman las velocidades; en contra, se restan.",
   [
    "Río abajo: velocidad del bote + velocidad del río.",
    "Río arriba: velocidad del bote − velocidad del río.",
    "Tiempo = distancia ÷ velocidad."
   ]
  ],
  [
   "Un pasajero camina dentro de un tren: ¿qué velocidad ve alguien parado en la vía?",
   "Si caminás hacia adelante en un tren, para alguien de afuera vas más rápido que el tren; si caminás hacia atrás, un poquito más lento.",
   [
    "Hacia adelante: velocidad del tren + la tuya.",
    "Hacia atrás: velocidad del tren − la tuya."
   ]
  ],
  [
   "Un bote cruza un río apuntando derecho a la otra orilla, pero la corriente lo arrastra.",
   "El bote hace dos cosas a la vez: cruza y es arrastrado. Las dos velocidades forman una L.",
   [
    "Rapidez total: Pitágoras con las dos velocidades.",
    "Tiempo para cruzar: ancho ÷ velocidad del bote.",
    "Arrastre: velocidad del río × ese tiempo."
   ]
  ],
  [
   "Un cuerpo visto desde otro sistema que también se mueve: ¿qué velocidad mide?",
   "Si vas en un auto a 60 y otro auto va a 80 al lado tuyo, lo ves alejarse a solo 20.",
   [
    "Velocidad que se ve = velocidad del cuerpo − velocidad del observador.",
    "Cuidado con los signos.",
    "v′ = v − V."
   ]
  ],
  [
   "Pregunta sobre la aceleración vista desde distintos sistemas que se mueven parejo.",
   "Si el observador se mueve sin acelerar, ve los cambios de velocidad iguales que alguien quieto.",
   [
    "Las velocidades cambian según quién mire.",
    "Las aceleraciones son iguales para todos los observadores que van a velocidad constante."
   ]
  ]
 ]
]);
