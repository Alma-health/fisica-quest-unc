// Explicaciones fáciles de 07-fisica-general-1: [qué te piden, "Imaginalo así", [pasos]] por generador.
// Generado con tools/extraer-explicaciones.js a partir de juegos/07-fisica-general-1.html; no editar a mano.
FQ.metodos('fisica1', [
 [
  [
   "Te piden la fuerza, sabiendo la masa y la aceleración, o al revés.",
   "Empujar un carrito vacío es fácil y uno lleno cuesta más. La segunda ley de Newton dice cuánto: fuerza = masa × aceleración.",
   [
    "F = m · a.",
    "Si te piden la fuerza: multiplicá la masa por la aceleración.",
    "Si te piden la aceleración: a = F / m."
   ]
  ],
  [
   "Dos fuerzas perpendiculares empujan un cuerpo: ¿cuánto vale la fuerza total?",
   "Si un amigo empuja hacia el norte y otro hacia el este, el cuerpo va en diagonal. Las fuerzas se suman como flechas, con Pitágoras.",
   [
    "Elevá cada fuerza al cuadrado.",
    "Sumalas.",
    "Sacá la raíz cuadrada."
   ]
  ],
  [
   "Caída libre o peso de un cuerpo.",
   "La Tierra tira de todo para abajo. El peso es esa fuerza, y al caer la velocidad crece con la altura.",
   [
    "Peso: P = m · g = m · 10.",
    "Velocidad al llegar al piso: v = √(2·g·h) = √(20·h).",
    "La masa no importa en la caída: una piedra y un ladrillo caen igual."
   ]
  ],
  [
   "Preguntas sobre las leyes de Newton.",
   "Primera ley: las cosas siguen como están. Tercera ley: si empujás la pared, la pared te empuja a vos.",
   [
    "Sin fuerza neta, el cuerpo sigue quieto o a velocidad constante.",
    "Acción y reacción actúan sobre cuerpos distintos.",
    "La normal no es la reacción del peso: la reacción del peso es el libro tirando de la Tierra."
   ]
  ]
 ],
 [
  [
   "Un bloque en una rampa: ¿qué aceleración tiene o cuánto vale la normal?",
   "En un tobogán, parte del peso te empuja hacia abajo por la rampa y la otra parte te aprieta contra ella.",
   [
    "A lo largo de la rampa: m·g·sen θ.",
    "Contra la rampa (la normal): m·g·cos θ.",
    "Sin rozamiento: a = g·sen θ.",
    "Con rozamiento: a = g·(sen θ − μ·cos θ)."
   ]
  ],
  [
   "Un bloque en una mesa atado a otro que cuelga de una polea.",
   "El que cuelga tira de los dos con su peso. Los dos se mueven juntos, como un trencito.",
   [
    "Aceleración: a = (peso del que cuelga) / (suma de las masas).",
    "Tensión de la cuerda: T = masa de la mesa × a.",
    "La tensión es menor que el peso del que cuelga."
   ]
  ],
  [
   "Empujás un bloque que roza contra el piso.",
   "El rozamiento es como el piso agarrándote los pies: va en contra de tu empujón.",
   [
    "Rozamiento: f = μ · m · g.",
    "Fuerza neta: tu fuerza − rozamiento.",
    "Aceleración: a = fuerza neta / masa."
   ]
  ],
  [
   "Algo gira en círculo: ¿qué fuerza hacia el centro necesita?",
   "Para girar una piedra atada a un hilo tenés que tirar del hilo hacia vos (hacia el centro). Esa es la fuerza centrípeta.",
   [
    "F = m · v² / r.",
    "Más velocidad necesita mucha más fuerza (está al cuadrado).",
    "Un radio más grande necesita menos fuerza."
   ]
  ],
  [
   "Pregunta sobre el rozamiento estático.",
   "Si empujás un mueble suavecito y no se mueve, el piso te empuja con exactamente la misma fuerza, ni más ni menos.",
   [
    "El rozamiento estático se ajusta para que el cuerpo no se mueva.",
    "Su valor máximo es μₑ · N.",
    "Si empujás más fuerte que eso, el cuerpo arranca."
   ]
  ]
 ],
 [
  [
   "¿Cómo cambia la fuerza de gravedad si cambian las masas o la distancia?",
   "La gravedad es como un abrazo invisible: más masa abraza más fuerte, y alejarse lo debilita muchísimo (al cuadrado).",
   [
    "La fuerza es proporcional a cada masa: el doble de masa, el doble de fuerza.",
    "Es inversa al cuadrado de la distancia: el doble de lejos, 4 veces menos.",
    "Multiplicá los cambios de las masas y dividí por el cambio de la distancia al cuadrado."
   ]
  ],
  [
   "¿Cuánto vale la gravedad lejos de la superficie terrestre?",
   "Cuanto más te alejás del centro de la Tierra, más débil te tira.",
   [
    "Distancia al centro: R + h.",
    "g nueva = 10 · R² / (R + h)².",
    "Si h = R, estás al doble de distancia: 10/4."
   ]
  ],
  [
   "Kepler: si la órbita es más grande, ¿cuánto más tarda el satélite en dar una vuelta?",
   "Los planetas lejanos tardan muchísimo más, porque el camino es más largo y además van más lento.",
   [
    "T² es proporcional a r³.",
    "Entonces T es proporcional a r^(3/2).",
    "Si r se multiplica por 4, T se multiplica por 4^(3/2) = 8."
   ]
  ],
  [
   "Preguntas sobre órbitas, escape y las leyes de Kepler.",
   "Para escapar de la Tierra hay que ir más rápido que para quedarse dando vueltas.",
   [
    "Velocidad de escape = √2 × velocidad orbital.",
    "Áreas iguales en tiempos iguales: se conserva el momento angular.",
    "La energía de una órbita es negativa: el satélite está atrapado."
   ]
  ]
 ],
 [
  [
   "Un resorte con una masa: ¿cuál es el período de oscilación?",
   "Un resorte duro hace rebotar rápido; una masa pesada rebota lento.",
   [
    "ω = √(k / m).",
    "Período T = 2π / ω.",
    "Simplificá."
   ]
  ],
  [
   "Te piden la velocidad máxima o la aceleración máxima de algo que oscila.",
   "El columpio va más rápido en el medio y frena del todo en los extremos, donde la aceleración es más grande.",
   [
    "Velocidad máxima = A · ω (en el centro).",
    "Aceleración máxima = A · ω² (en los extremos).",
    "A es la amplitud y ω el número que multiplica a t."
   ]
  ],
  [
   "Te piden la energía total de un resorte que oscila.",
   "La energía va y viene entre estar estirado y estar moviéndose, pero el total siempre es el mismo.",
   [
    "E = k · A² / 2.",
    "A es la amplitud (el estiramiento máximo).",
    "Es igual en todo momento."
   ]
  ],
  [
   "¿Cómo cambia el período de un péndulo si cambia el largo o la masa?",
   "Un péndulo largo, como el de un reloj de pie, va lento. Uno corto va rápido. La masa no importa.",
   [
    "T = 2π √(L / g).",
    "Si L se multiplica por n², T se multiplica por n.",
    "Cambiar la masa no cambia el período."
   ]
  ],
  [
   "Pregunta sobre el módulo de Young.",
   "Mide qué tan duro es un material para estirarse: el acero tiene un Young enorme y la goma uno chico.",
   [
    "Esfuerzo = Y × deformación relativa.",
    "F/A = Y · ΔL/L."
   ]
  ]
 ],
 [
  [
   "Una persona quieta en patines tira algo: ¿con qué velocidad retrocede?",
   "Al tirar una pelota pesada en patines, salís para atrás. Lo que le das a la pelota hacia adelante, vos lo recibís hacia atrás.",
   [
    "Al principio el momento total es 0.",
    "m₁ · v₁ = m₂ · v₂.",
    "Despejá la velocidad de la persona.",
    "Va en sentido contrario a lo que tiró."
   ]
  ],
  [
   "Te piden el centro de masa de dos cuerpos.",
   "Es el punto de equilibrio, como en un subibaja: si un chico pesa más, hay que ponerlo más cerca del medio.",
   [
    "x_cm = (m₁·x₁ + m₂·x₂) / (m₁ + m₂).",
    "Multiplicá cada masa por su posición.",
    "Sumá y dividí por la masa total."
   ]
  ],
  [
   "Una pelota rebota en una pared: ¿qué impulso recibe?",
   "El impulso es el cambio de momento. Rebotar cambia más el momento que solo frenar, porque además hay que mandarla para atrás.",
   [
    "Impulso = m · (velocidad final − velocidad inicial).",
    "Si cambia de sentido, una de las velocidades es negativa.",
    "Al rebotar, las velocidades se suman: m·(v₁ + v₂)."
   ]
  ],
  [
   "Preguntas sobre la conservación del momento.",
   "Las fuerzas de adentro de un sistema se cancelan de a pares; solo las de afuera cambian el movimiento total.",
   [
    "El momento se conserva si no hay fuerza externa neta.",
    "En una explosión, el centro de masa sigue su camino."
   ]
  ]
 ],
 [
  [
   "Te piden el producto vectorial (o producto cruz) de dos vectores.",
   "El producto cruz da una flecha perpendicular a las dos. Se calcula con un truco tipo determinante.",
   [
    "Primera componente: u₂v₃ − u₃v₂.",
    "Segunda: u₃v₁ − u₁v₃.",
    "Tercera: u₁v₂ − u₂v₁.",
    "Ojo: u × v = −(v × u)."
   ]
  ],
  [
   "Te piden el torque de una fuerza.",
   "El torque es la fuerza que hace girar. Abrir una puerta empujando lejos de las bisagras es mucho más fácil.",
   [
    "τ = r · F · sen θ.",
    "r es la distancia al eje y θ el ángulo entre la fuerza y la palanca.",
    "sen 90° = 1 y sen 30° = 1/2."
   ]
  ],
  [
   "Una patinadora cierra los brazos: ¿qué tan rápido gira?",
   "Al juntar los brazos gira más rápido, porque el momento angular se conserva.",
   [
    "L = I · ω se conserva.",
    "Si I se divide por n, ω se multiplica por n.",
    "Multiplicá las vueltas por n."
   ]
  ],
  [
   "Preguntas sobre el momento angular y las fuerzas centrales.",
   "Una fuerza que siempre apunta al centro no puede hacer girar más rápido ni más lento: no hace torque.",
   [
    "Fuerza central: no hace torque, así que L se conserva.",
    "De ahí sale la ley de las áreas de Kepler.",
    "Un par de fuerzas hace girar sin desplazar."
   ]
  ]
 ],
 [
  [
   "Te piden el trabajo o la potencia.",
   "El trabajo es empujar algo a lo largo de un camino. La potencia es qué tan rápido hacés ese trabajo.",
   [
    "Trabajo = fuerza × distancia (si empujás en la dirección del movimiento).",
    "Potencia = trabajo / tiempo.",
    "Unidades: joules (J) y watts (W)."
   ]
  ],
  [
   "Hacés trabajo sobre un cuerpo quieto: ¿qué velocidad alcanza?",
   "Todo el trabajo que hacés se convierte en energía de movimiento.",
   [
    "Trabajo = m · v² / 2.",
    "Despejá: v = √(2 · W / m)."
   ]
  ],
  [
   "Te piden la energía guardada en un resorte comprimido.",
   "Un resorte apretado guarda energía, como un juguete a cuerda.",
   [
    "U = k · x² / 2.",
    "x es cuánto se comprimió.",
    "Cuidado con los decimales: 0,2² = 0,04."
   ]
  ],
  [
   "Una montaña rusa sin rozamiento: ¿con qué velocidad pasa por abajo?",
   "La energía de altura se convierte en energía de velocidad. No importa la forma del camino, solo la altura.",
   [
    "m·g·h = m·v²/2.",
    "La masa se cancela.",
    "v = √(2·g·h) = √(20·h)."
   ]
  ],
  [
   "Preguntas sobre fuerzas conservativas y energía potencial.",
   "Conservativa es una fuerza que te devuelve toda la energía, como un resorte. El rozamiento no: la gasta en calor.",
   [
    "El trabajo de una fuerza conservativa no depende del camino.",
    "Equilibrio estable: un mínimo de la energía potencial (como una bolita en el fondo de un pozo)."
   ]
  ]
 ],
 [
  [
   "Dos cuerpos chocan y quedan pegados (choque plástico).",
   "Como dos autitos de plastilina que chocan y quedan unidos. El momento total se conserva.",
   [
    "Momento antes: m₁·v₁ + m₂·v₂.",
    "Después se mueven juntos con masa m₁ + m₂.",
    "v = (m₁·v₁ + m₂·v₂) / (m₁ + m₂)."
   ]
  ],
  [
   "Choque elástico contra un cuerpo quieto: ¿qué velocidad tiene cada uno después?",
   "Como bolas de billar: se conservan el momento y la energía de movimiento.",
   [
    "La que estaba quieta sale a: 2·m₁·v / (m₁ + m₂).",
    "La que pegó queda a: (m₁ − m₂)·v / (m₁ + m₂).",
    "Si da negativo, rebota para atrás."
   ]
  ],
  [
   "Un cuerpo quieto explota en dos pedazos: ¿a qué velocidad sale el otro?",
   "El momento era 0 antes de explotar, así que los pedazos salen para lados opuestos y se equilibran.",
   [
    "m₁ · v₁ = m₂ · v₂.",
    "Despejá v₂.",
    "Va en sentido contrario."
   ]
  ],
  [
   "Preguntas sobre los tipos de choque.",
   "En todo choque se conserva el momento. La energía de movimiento solo se conserva en los elásticos.",
   [
    "Masas iguales en un choque elástico: intercambian velocidades.",
    "Choque plástico: se pierde energía (en calor y deformación)."
   ]
  ]
 ],
 [
  [
   "Una rueda que rueda sin patinar: ¿qué velocidad tiene su centro o su punto más alto?",
   "El punto que toca el piso está quieto un instante (no patina). El centro va a v y el de arriba va al doble.",
   [
    "Velocidad del centro: v = ω · R.",
    "Punto más alto: 2 · v.",
    "Punto de contacto: 0."
   ]
  ],
  [
   "Te piden la aceleración angular.",
   "Es cuánto cambia la velocidad de giro por segundo.",
   [
    "α = (ω final − ω inicial) / tiempo.",
    "Restá las velocidades y dividí por el tiempo."
   ]
  ],
  [
   "Un cuerpo gira: ¿qué tan rápido va un punto a cierta distancia del eje?",
   "En una calesita, todos dan la vuelta al mismo tiempo, pero los de afuera recorren más camino.",
   [
    "v = ω · r.",
    "Multiplicá la velocidad angular por la distancia al eje."
   ]
  ],
  [
   "Preguntas sobre la rodadura y la rototraslación.",
   "Todo movimiento de un rígido es trasladarse más girar.",
   [
    "En la rodadura, el punto de contacto está quieto.",
    "Movimiento general = traslación del centro de masa + rotación alrededor de él."
   ]
  ]
 ],
 [
  [
   "Te preguntan el momento de inercia de una figura conocida.",
   "El momento de inercia es qué tan difícil es hacer girar algo. Cuanta más masa lejos del eje, más cuesta.",
   [
    "Disco: MR²/2. Aro: MR².",
    "Esfera maciza: 2MR²/5. Esfera hueca: 2MR²/3.",
    "Varilla por el centro: ML²/12. Por un extremo: ML²/3."
   ]
  ],
  [
   "Te piden el momento de inercia respecto de otro eje (teorema de Steiner).",
   "Si girás algo alrededor de un eje alejado del centro, cuesta más. Steiner te dice cuánto más.",
   [
    "I = I_cm + M · d².",
    "d es la distancia entre los dos ejes.",
    "Sumá."
   ]
  ],
  [
   "Te piden la aceleración angular por un torque, o la energía de algo que gira.",
   "Es la versión giratoria de F = m·a y de la energía de movimiento.",
   [
    "Torque = I · α, así que α = τ / I.",
    "Energía de rotación = I · ω² / 2."
   ]
  ],
  [
   "Preguntas sobre cuerpos que ruedan y sobre trompos.",
   "Si dos cosas ruedan por una rampa, gana la que gasta menos energía en girar.",
   [
    "Llega primero la esfera, después el disco y al final el aro.",
    "Un trompo que gira rápido no se cae: precesa (su eje da vueltas)."
   ]
  ]
 ]
]);
