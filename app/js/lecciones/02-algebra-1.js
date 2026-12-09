// Lecciones de Álgebra I: una por región, se muestran antes de los ejercicios.
// [qué estamos viendo, "Imaginalo así", [lo que tenés que saber]]
FQ.lecciones('algebra1', [
 // 1 Conjuntos, relaciones y funciones
 ['Los conjuntos son colecciones de elementos. Con ellos se arma todo lo demás: las relaciones (qué elementos están conectados con cuáles) y las funciones (relaciones donde a cada elemento le toca exactamente uno).',
  'Un conjunto es una caja de juguetes. Una relación es dibujar flechas entre juguetes ("este es amigo de aquel"). Una función es cuando cada juguete tira una sola flecha, ni más ni menos.',
  ['<b>Operaciones:</b> A ∪ B junta todo, A ∩ B deja lo que está en las dos, A − B deja lo de A que no está en B, y A △ B deja lo que está en una sola de las dos.',
   '<b>Subconjuntos:</b> un conjunto de n elementos tiene 2ⁿ subconjuntos (incluyendo el vacío y él mismo).',
   '<b>Producto cartesiano:</b> A × B son todos los pares (a, b). Si A tiene m elementos y B tiene n, hay m·n pares.',
   '<b>Propiedades de una relación:</b> reflexiva (cada uno con sí mismo), simétrica (si a va con b, b va con a), transitiva (si a va con b y b con c, entonces a va con c).']],
 // 2 Números reales
 ['Los números reales son todos los números de la recta: enteros, fracciones y también los como √2 o π. Vamos a ver sus reglas básicas, el valor absoluto y cómo resolver desigualdades.',
  'La recta real es una regla infinita. El valor absoluto |x| es la distancia de x al 0, sin importar si está a la izquierda o a la derecha: |−3| = 3 porque está a 3 pasos del 0.',
  ['<b>Axiomas:</b> son las reglas de juego (conmutativa, asociativa, distributiva, neutro, inverso). Cada propiedad tiene su nombre.',
   '<b>|x − a| < b:</b> quiere decir "x está a menos de b de distancia de a". Se resuelve como a − b < x < a + b.',
   '<b>Desigualdades:</b> se despejan como ecuaciones, pero si multiplicás o dividís por un negativo, el signo se da vuelta. −2x < 6 → x > −3.',
   '<b>Intervalos:</b> (a, b) no incluye los bordes, [a, b] sí los incluye.']],
 // 3 Enteros e inducción
 ['La inducción es una forma de demostrar que algo vale para todos los números naturales 1, 2, 3… sin revisarlos uno por uno. También vamos a usar fórmulas para sumar muchos números de golpe.',
  'Es como una fila infinita de fichas de dominó. Si tirás la primera (caso base) y cada ficha tira a la siguiente (paso inductivo), se caen todas.',
  ['<b>Caso base:</b> probás que la fórmula vale para n = 1.',
   '<b>Paso inductivo:</b> suponés que vale para n (hipótesis inductiva) y demostrás que entonces vale para n + 1.',
   '<b>Sumas famosas:</b> 1 + 2 + … + n = n(n + 1)/2; 1 + 3 + 5 + … (n impares) = n²; 1 + 2 + 4 + … + 2ⁿ = 2ⁿ⁺¹ − 1.',
   '<b>Sucesiones recursivas:</b> cada término se calcula con el anterior. Vas paso a paso desde el primero.']],
 // 4 Divisibilidad
 ['Vamos a estudiar cuándo un número entero divide a otro, cómo se reparten con resto, y a encontrar el máximo común divisor y el mínimo común múltiplo.',
  'Dividir es repartir caramelos: 17 caramelos entre 5 chicos da 3 a cada uno y sobran 2. El cociente es 3 y el resto es 2. El resto siempre es más chico que la cantidad de chicos y nunca es negativo.',
  ['<b>División entera:</b> a = b·q + r con 0 ≤ r < |b|. Ojo con los negativos: −17 = 5·(−4) + 3, así que el resto es 3.',
   '<b>MCD:</b> el número más grande que divide a los dos. Se calcula rápido con el algoritmo de Euclides: dividís, te quedás con el resto, y repetís.',
   '<b>MCM:</b> el múltiplo común más chico. mcm(a, b) = a·b / mcd(a, b).',
   '<b>Primos:</b> solo se dividen por 1 y por sí mismos. Todo número se escribe como producto de primos, y con eso contás sus divisores.',
   '<b>Bézout:</b> el mcd se puede escribir como a·s + b·t, y los s y t salen de hacer Euclides para atrás.']],
 // 5 Aritmética modular
 ['La aritmética modular es hacer cuentas mirando solo el resto. "a ≡ b (mod n)" quiere decir que a y b dan el mismo resto al dividir por n. Sirve para trabajar con números gigantes sin calcularlos.',
  'Es la aritmética del reloj. Si son las 10 y pasan 5 horas, son las 3, no las 15: en el reloj, 15 ≡ 3 (mod 12). Solo importa en qué número cae la aguja.',
  ['<b>Podés reducir en cada paso:</b> para sumar o multiplicar módulo n, primero achicás cada número a su resto.',
   '<b>Pequeño teorema de Fermat:</b> si p es primo y no divide a a, entonces a^(p−1) ≡ 1 (mod p). Sirve para bajar potencias enormes.',
   '<b>φ(n):</b> cuántos números del 1 al n no comparten divisores con n. Para un primo p, φ(p) = p − 1.',
   '<b>Ecuaciones a·x ≡ b (mod n):</b> se buscan con el inverso de a, que existe si mcd(a, n) = 1.',
   '<b>Teorema chino del resto:</b> si te piden un número con dos restos a la vez (con módulos coprimos), siempre hay uno y se encuentra probando o combinando.']],
 // 6 Números complejos
 ['Los complejos agrandan los números reales agregando i, un número que cumple i² = −1. Con ellos toda ecuación polinómica tiene solución. Vamos a sumarlos, multiplicarlos y verlos como flechas en el plano.',
  'Un complejo a + bi es un punto en un mapa: a pasos para la derecha y b pasos para arriba. Multiplicar por i es girar la flecha un cuarto de vuelta.',
  ['<b>Multiplicar:</b> como polinomios, y cada vez que aparece i² lo cambiás por −1. (1 + 2i)(3 + i) = 3 + i + 6i + 2i² = 1 + 7i.',
   '<b>Módulo:</b> |a + bi| = √(a² + b²), el largo de la flecha.',
   '<b>Argumento:</b> el ángulo de la flecha con el eje horizontal.',
   '<b>Potencias de i:</b> se repiten cada 4: i, −1, −i, 1. Para iⁿ mirás el resto de n al dividir por 4.',
   '<b>De Moivre:</b> para elevar a una potencia, elevás el módulo y multiplicás el ángulo. Raíces n-ésimas: hay n, repartidas en círculo.']],
 // 7 Combinatoria
 ['La combinatoria es el arte de contar sin hacer la lista entera: de cuántas formas se elige un grupo, se ordena una fila o se arma una palabra.',
  'Si tenés 3 remeras y 2 pantalones, podés vestirte de 3·2 = 6 formas: por cada remera, elegís un pantalón. Esa idea de multiplicar las opciones es la base de todo.',
  ['<b>Ordenar n cosas:</b> n! = n·(n − 1)·…·1 formas. 3! = 6.',
   '<b>Elegir k entre n sin importar el orden:</b> C(n, k) = n! / (k!·(n − k)!).',
   '<b>Anagramas con letras repetidas:</b> n! dividido por el factorial de cada repetición. "ANA" tiene 3!/2! = 3.',
   '<b>Binomio de Newton:</b> en (a + b)ⁿ, el término con aᵏ lleva C(n, k) adelante.',
   '<b>Palomar:</b> si metés más palomas que agujeros, en algún agujero hay al menos dos.']],
]);
