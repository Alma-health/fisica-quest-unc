// Lecciones de Introducción a la Física: una por región, se muestran antes de los ejercicios.
// [qué estamos viendo, "Imaginalo así", [lo que tenés que saber]]
FQ.lecciones('introfisica', [
 // 1 Sistemas de coordenadas
 ['Para describir dónde está algo necesitás un punto de referencia y una regla. Eso es un sistema de coordenadas: un cero, una dirección positiva y una unidad.',
  'Es como decir "estoy a 3 cuadras de la plaza, para el lado del río". La plaza es el cero, "para el lado del río" es la dirección positiva y la cuadra es la unidad.',
  ['<b>Coordenada:</b> el número que te dice dónde está algo sobre la recta. Puede ser negativa si está del otro lado del cero.',
   '<b>Distancia entre dos cuerpos:</b> la resta de sus coordenadas, en valor absoluto: |x₂ − x₁|.',
   '<b>Mover el cero:</b> si corrés el cero d unidades hacia adelante, todas las coordenadas bajan d.',
   '<b>Unidades:</b> para pasar de km/h a m/s dividís por 3,6; de m/s a km/h multiplicás por 3,6.']],
 // 2 Funciones de movimiento
 ['El movimiento se describe con una función x(t) que te dice dónde está el cuerpo en cada momento t. Leer esa función (o su gráfico) es entender cómo se mueve.',
  'x(t) es como el diario de viaje de una hormiga: para cada hora anota en qué lugar de la regla estaba.',
  ['<b>Movimiento uniforme:</b> x(t) = x₀ + v·t. x₀ es dónde arranca y v cuánto avanza por segundo.',
   '<b>Para saber dónde está:</b> reemplazás t en la fórmula.',
   '<b>Vuelve al inicio</b> cuando x(t) = x₀.',
   '<b>Gráfico x contra t:</b> si es una recta, la velocidad es constante; si sube, avanza; si baja, retrocede; si es horizontal, está quieto.',
   '<b>Oscilación:</b> x(t) = A cos(ωt) va y viene entre −A y A.']],
 // 3 Velocidad
 ['La velocidad dice qué tan rápido cambia la posición. Vamos a distinguir la velocidad media (en un intervalo) de la velocidad instantánea (en un momento exacto).',
  'La velocidad media es como el promedio de un viaje: "tardé 2 horas en hacer 160 km, fui a 80 km/h". La instantánea es lo que marca el velocímetro en un momento justo.',
  ['<b>Velocidad media:</b> v = (x₂ − x₁)/(t₂ − t₁). Es la pendiente entre dos puntos del gráfico.',
   '<b>Velocidad instantánea:</b> la derivada de x(t). Si x = 3t², v = 6t.',
   '<b>El cuerpo se da vuelta</b> cuando la velocidad se hace 0 y cambia de signo.']],
 // 4 Aceleración
 ['La aceleración dice qué tan rápido cambia la velocidad. Con aceleración constante hay fórmulas muy útiles para saber cuánto recorre un auto que arranca o frena.',
  'Pisar el acelerador cambia lo que marca el velocímetro; frenar también es acelerar, pero para atrás. La aceleración es "cuánto cambia el velocímetro por segundo".',
  ['<b>Aceleración:</b> a = derivada de v(t), o la derivada segunda de x(t).',
   '<b>Con a constante:</b> v = v₀ + a·t y x = x₀ + v₀·t + ½·a·t².',
   '<b>Sin el tiempo:</b> v² = v₀² + 2·a·d. Sirve para frenadas: si para (v = 0), d = v₀²/(2a).',
   '<b>Signos:</b> si la aceleración va contra la velocidad, el cuerpo frena.']],
 // 5 Cinemática en el plano
 ['Ahora el movimiento es en dos dimensiones: hay una x y una y. Cada una se mueve por su lado y juntas dibujan el camino (la trayectoria).',
  'Mirá un barco desde un mapa: se mueve hacia el este y hacia el norte al mismo tiempo. Si anotás cuánto va para cada lado, podés dibujar su recorrido.',
  ['<b>Distancia entre puntos:</b> √((x₂ − x₁)² + (y₂ − y₁)²).',
   '<b>Trayectoria:</b> despejás t de x(t) y lo reemplazás en y(t). Te queda y en función de x.',
   '<b>Desplazamiento vs. distancia:</b> el desplazamiento es en línea recta del inicio al final; la distancia recorrida es todo lo que caminaste.',
   '<b>Encuentro:</b> dos cuerpos se encuentran cuando están en el mismo lugar al mismo tiempo: igualás sus posiciones y despejás t.']],
 // 6 Vectores r, v y a
 ['Posición, velocidad y aceleración son vectores: tienen tamaño y dirección. Con ellos estudiamos tiros: piedras que caen, pelotas que se lanzan en diagonal.',
  'Un tiro es dos películas a la vez: de costado la pelota avanza parejo, sin frenar; de arriba a abajo sube, frena y cae como si la soltaras. La gravedad solo tira para abajo.',
  ['<b>Velocidad:</b> derivás cada componente de r(t) por separado.',
   '<b>Rapidez:</b> el tamaño de la velocidad, √(vₓ² + v_y²).',
   '<b>Tiro horizontal:</b> el tiempo de caída sale de la altura: h = ½·g·t². En ese tiempo avanza vₓ·t.',
   '<b>Tiro oblicuo:</b> en la altura máxima la velocidad vertical es 0. Alcance = v₀²·sen(2θ)/g.',
   '<b>La aceleración</b> es siempre g hacia abajo, en todo el vuelo.']],
 // 7 Movimiento circular
 ['Cuando algo gira en círculo, aunque vaya siempre igual de rápido, está acelerando: cambia de dirección todo el tiempo. Vamos a medir qué tan rápido gira y hacia dónde acelera.',
  'Atá una piedra a un hilo y hacela girar. El hilo tira la piedra hacia el centro todo el tiempo: esa es la aceleración centrípeta. Si soltás el hilo, la piedra sale derecho.',
  ['<b>Velocidad angular:</b> ω = 2π/T, donde T es lo que tarda en dar una vuelta.',
   '<b>Rapidez:</b> v = ω·r.',
   '<b>Aceleración centrípeta:</b> a = v²/r = ω²·r, apunta al centro.',
   '<b>Polares a cartesianas:</b> x = r·cos θ, y = r·sen θ.']],
 // 8 Transformaciones de Galileo
 ['La velocidad depende de quién mire. Alguien en un tren y alguien en el andén ven moverse la misma cosa a distinta velocidad. Las transformaciones de Galileo dicen cómo pasar de un punto de vista al otro.',
  'Si caminás a 1 m/s dentro de un tren que va a 20 m/s, para alguien en el andén vos vas a 21 m/s. Si caminás para atrás, a 19 m/s.',
  ['<b>Sumar velocidades:</b> velocidad vista desde el suelo = velocidad dentro del vehículo + velocidad del vehículo.',
   '<b>Bote en un río:</b> a favor de la corriente, las velocidades se suman; en contra, se restan.',
   '<b>Cruzar un río:</b> la corriente te arrastra de costado mientras cruzás. Las dos velocidades se combinan como lados de un triángulo rectángulo.',
   '<b>La aceleración</b> es la misma para todos los observadores que se mueven parejo entre sí.']],
]);
