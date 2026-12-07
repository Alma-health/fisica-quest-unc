// Explicaciones fáciles de 05-algebra-2: [qué te piden, "Imaginalo así", [pasos]] por generador.
// Generado con tools/extraer-explicaciones.js a partir de juegos/05-algebra-2.html; no editar a mano.
FQ.metodos('algebra2', [
 [
  [
   "Te piden el inverso de un número en ℤ/pℤ, que es aritmética de reloj.",
   "En un reloj de p horas, buscás el número que, multiplicado por el tuyo, deja la aguja en 1. Es el que te devuelve al punto de partida.",
   [
    "Probá multiplicar el número por 1, 2, 3, …",
    "A cada resultado sacale el resto al dividir por p.",
    "El que da resto 1 es el inverso.",
    "Siempre existe si p es primo."
   ]
  ],
  [
   "Te piden multiplicar dos números complejos.",
   "Los complejos tienen una parte real y una parte con i. La regla secreta es que i·i = −1.",
   [
    "Multiplicá todo con todo: (a + bi)(c + di).",
    "Cambiá i² por −1.",
    "Juntá lo que no tiene i (parte real) y lo que tiene i."
   ]
  ],
  [
   "Te piden z multiplicado por su conjugado.",
   "El conjugado es el mismo número con el signo de la i cambiado, como el reflejo en un espejo. Al multiplicarlos, la i desaparece.",
   [
    "Si z = a + bi, el conjugado es a − bi.",
    "z·z̄ = a² + b².",
    "Elevá cada parte al cuadrado y sumalas."
   ]
  ],
  [
   "Te piden calcular (1 + i) elevado a una potencia.",
   "Truco: (1 + i)² = 2i. Así podés armar potencias grandes de a dos.",
   [
    "Escribí el exponente como 2·m.",
    "(1 + i)^(2m) = (2i)^m = 2^m · i^m.",
    "i^m sigue el ciclo i, −1, −i, 1.",
    "Multiplicá."
   ]
  ],
  [
   "Te piden el ángulo (argumento) de un complejo.",
   "Ubicá el número como un punto en un mapa. El argumento es para dónde apunta una flecha que sale del centro.",
   [
    "Dibujá el punto (parte real, parte imaginaria).",
    "Mirá en qué cuarto del plano cae.",
    "Usá los ángulos conocidos (π/6, π/4, π/3, π/2).",
    "Medí desde el eje derecho, girando contra el reloj."
   ]
  ],
  [
   "Preguntas sobre raíces de la unidad.",
   "Las raíces n-ésimas de 1 son n puntos repartidos parejos en un círculo, como las porciones de una torta.",
   [
    "Hay exactamente n raíces distintas.",
    "Forman un polígono regular.",
    "Sumadas dan 0."
   ]
  ],
  [
   "Te preguntan cuál conjunto es un cuerpo.",
   "Un cuerpo es un conjunto donde podés sumar, restar, multiplicar y dividir (salvo por 0) sin salirte del conjunto.",
   [
    "Fijate si todo número distinto de 0 tiene inverso para multiplicar.",
    "ℤ no: el 2 no tiene inverso entero.",
    "ℤ/nℤ es cuerpo solo si n es primo.",
    "ℚ, ℝ y ℂ sí son cuerpos."
   ]
  ]
 ],
 [
  [
   "Te piden multiplicar dos matrices.",
   "Cada casillero del resultado sale de cruzar una fila de A con una columna de B, como cruzar una calle con una avenida.",
   [
    "Para el casillero (fila i, columna j): tomá la fila i de A y la columna j de B.",
    "Multiplicá número por número y sumá.",
    "Repetí para cada casillero.",
    "Ojo: A·B no siempre es igual a B·A."
   ]
  ],
  [
   "Te piden la inversa de una matriz 2×2.",
   "La inversa es la matriz que deshace a A, como la tecla de deshacer.",
   [
    "Intercambiá los números de la diagonal (a con d).",
    "Cambiales el signo a los otros dos (b y c).",
    "Dividí todo por el determinante (acá vale 1)."
   ]
  ],
  [
   "Te muestran un sistema ya escalonado y te preguntan cuántas soluciones tiene.",
   "La matriz escalonada es como una escalera. Mirando el último escalón sabés si hay solución.",
   [
    "Si cada incógnita tiene su escalón (pivote): una sola solución.",
    "Si la última fila es toda 0 (0 = 0): infinitas soluciones.",
    "Si la última fila dice 0 = número distinto de 0: imposible, no tiene solución."
   ]
  ],
  [
   "Te piden una operación entre filas: a una fila restarle k veces otra.",
   "Es como mezclar recetas: a la fila 2 le sacás k cucharadas de la fila 1.",
   [
    "Multiplicá cada número de la fila 1 por k.",
    "Restáselos a la fila 2, posición por posición.",
    "Si dice «+ k·F₁», sumá en vez de restar."
   ]
  ],
  [
   "Te preguntan de qué tamaño es el producto de dos matrices.",
   "Para multiplicar, las piezas del medio tienen que encajar como un enchufe: las columnas de A con las filas de B.",
   [
    "A es m×n y B es n×p: los n del medio tienen que ser iguales.",
    "El resultado es m×p: las filas de A por las columnas de B."
   ]
  ]
 ],
 [
  [
   "Te piden el determinante de una matriz 2×2.",
   "El determinante es un número que dice cuánto estira o achica la matriz las áreas.",
   [
    "Multiplicá la diagonal principal: a·d.",
    "Multiplicá la otra diagonal: b·c.",
    "Restá: ad − bc."
   ]
  ],
  [
   "Te piden el determinante de una matriz 3×3.",
   "Se arma con determinantes 2×2 más chiquitos, como abrir una caja que tiene otras cajas adentro.",
   [
    "Tomá cada número de la primera fila.",
    "Tapá su fila y su columna: te queda un 2×2.",
    "Multiplicá el número por el determinante de ese 2×2.",
    "Sumá con signos alternados: +, −, +."
   ]
  ],
  [
   "Preguntas sobre propiedades del determinante.",
   "El determinante tiene reglas que te ahorran cuentas.",
   [
    "det(A·B) = det A · det B.",
    "det(k·A) = kⁿ · det A, con n el tamaño de la matriz.",
    "det(Aᵀ) = det A.",
    "det(A⁻¹) = 1 / det A."
   ]
  ],
  [
   "Te piden k para que la matriz no tenga inversa.",
   "Una matriz no tiene inversa cuando su determinante es 0: aplasta todo y ya no se puede deshacer.",
   [
    "Calculá el determinante con k adentro.",
    "Igualalo a 0.",
    "Despejá k."
   ]
  ],
  [
   "Preguntas sobre qué le pasa al determinante con las operaciones de filas.",
   "Hay operaciones que no lo cambian, otras que le cambian el signo y otras que lo multiplican.",
   [
    "Intercambiar dos filas: cambia de signo.",
    "Sumar a una fila un múltiplo de otra: no cambia.",
    "Multiplicar una fila por k: se multiplica por k.",
    "Invertible ⇔ determinante distinto de 0."
   ]
  ]
 ],
 [
  [
   "Te piden el conjunto de vectores linealmente independiente.",
   "Son independientes si ninguno se puede armar mezclando a los otros, como colores primarios que no salen de mezclar los demás.",
   [
    "Con 2 vectores: no tienen que ser múltiplo uno del otro.",
    "Con 3 vectores en ℝ³: el determinante de la matriz que forman tiene que ser distinto de 0.",
    "Si uno es suma o múltiplo de los otros, son dependientes."
   ]
  ],
  [
   "Te preguntan la dimensión de un espacio.",
   "La dimensión es cuántas direcciones independientes hay, como los ejes de un mapa: una recta tiene 1 y un plano 2.",
   [
    "Un plano en ℝ³ (una ecuación): dimensión 2.",
    "Matrices m×n: dimensión m·n.",
    "Polinomios de grado ≤ n: dimensión n + 1.",
    "Generado por vectores: contá cuántos son independientes."
   ]
  ],
  [
   "Te piden las coordenadas de un vector en una base nueva.",
   "Es como dar una dirección con otras calles: decís cuántos pasos das en la dirección b₁ y cuántos en la b₂.",
   [
    "Planteá v = α·b₁ + β·b₂.",
    "Escribí una ecuación por cada componente.",
    "Resolvé el sistema para α y β.",
    "Las coordenadas son (α, β)."
   ]
  ],
  [
   "Te piden la dimensión de la suma de dos subespacios.",
   "Si juntás dos espacios, no podés contar dos veces la parte que comparten.",
   [
    "Usá dim(S + T) = dim S + dim T − dim(S ∩ T).",
    "Sumá las dos dimensiones.",
    "Restá la dimensión de lo que comparten."
   ]
  ],
  [
   "Te preguntan cuál de los conjuntos es un subespacio.",
   "Un subespacio es un club con tres reglas: tiene que incluir al 0, la suma de dos socios es socia y cualquier múltiplo de un socio es socio.",
   [
    "¿Contiene al vector 0? Si tiene un «+ 1», seguro que no.",
    "¿Sumar dos elementos da otro del conjunto?",
    "¿Multiplicar por cualquier número da otro del conjunto?",
    "Las ecuaciones igualadas a 0 (sin cuadrados) siempre funcionan."
   ]
  ]
 ],
 [
  [
   "Te piden la matriz de una transformación lineal.",
   "La matriz es la foto de qué hace T con los vectores básicos. Cada columna es a dónde va cada eje.",
   [
    "Calculá T(1, 0): esa es la primera columna.",
    "Calculá T(0, 1): esa es la segunda columna.",
    "Para T(x, y) = (ax + by, cx + dy), la matriz tiene filas (a b) y (c d)."
   ]
  ],
  [
   "Te piden aplicar una matriz a un vector.",
   "Cada fila de la matriz es una receta: multiplicás sus números por los del vector y sumás.",
   [
    "Tomá la primera fila y multiplicala número a número con el vector.",
    "Sumá: esa es la primera coordenada.",
    "Repetí con la segunda fila."
   ]
  ],
  [
   "Te preguntan la dimensión del núcleo o de la imagen.",
   "Teorema de la dimensión: lo que entra se reparte entre lo que se aplasta a 0 (núcleo) y lo que sale (imagen).",
   [
    "dim Nu + dim Im = dimensión de donde sale T.",
    "Si sabés una, restá para obtener la otra."
   ]
  ],
  [
   "Te piden el vector que genera el núcleo: los vectores que T manda a 0.",
   "El núcleo son los vectores que la máquina hace desaparecer.",
   [
    "Planteá A·v = 0.",
    "Como las filas son proporcionales, queda una sola ecuación: ax + by = 0.",
    "Una solución es (−b, a).",
    "Simplificá dividiendo por el mcd."
   ]
  ],
  [
   "Preguntas de teoría sobre transformaciones lineales.",
   "Una transformación lineal respeta las sumas y las multiplicaciones por números: no tiene trampas.",
   [
    "Lineal: T(u + v) = T(u) + T(v) y T(c·v) = c·T(v).",
    "Siempre manda el 0 al 0, así que sumar constantes la rompe.",
    "Espacios de igual dimensión son isomorfos.",
    "Semejantes: B = P⁻¹AP (el mismo operador en otra base)."
   ]
  ]
 ],
 [
  [
   "Te piden los autovalores de una matriz.",
   "Un autovector es una flecha que la matriz solo estira, sin girarla. El autovalor es cuánto la estira.",
   [
    "Calculá la traza (suma de la diagonal) y el determinante.",
    "El polinomio característico es λ² − traza·λ + det.",
    "Resolvé esa ecuación de segundo grado.",
    "Las soluciones son los autovalores."
   ]
  ],
  [
   "Te piden el polinomio característico de una matriz 2×2.",
   "Es el polinomio cuyas raíces son los autovalores.",
   [
    "Calculá la traza: a + d.",
    "Calculá el determinante: ad − bc.",
    "Escribí λ² − (traza)λ + det."
   ]
  ],
  [
   "Te piden cuál de los vectores es autovector.",
   "Un autovector, al multiplicarlo por la matriz, da el mismo vector estirado: un múltiplo de sí mismo.",
   [
    "Multiplicá la matriz por cada vector.",
    "Fijate si el resultado es un múltiplo del vector original.",
    "El que sí lo es, es el autovector."
   ]
  ],
  [
   "Te dan los autovalores y te piden el determinante o la traza.",
   "Atajo: los autovalores esconden la traza y el determinante.",
   [
    "Determinante = producto de los autovalores.",
    "Traza = suma de los autovalores."
   ]
  ],
  [
   "Preguntas de teoría sobre diagonalización.",
   "Diagonalizar es encontrar una base de autovectores, para que la matriz solo estire en cada dirección.",
   [
    "Autovalores distintos dan autovectores independientes, así que es diagonalizable.",
    "λ es autovalor ⇔ det(A − λI) = 0.",
    "[[1, 1], [0, 1]] no es diagonalizable: le faltan autovectores."
   ]
  ]
 ],
 [
  [
   "Te piden el producto interno de dos vectores.",
   "El producto interno mide cuánto van para el mismo lado dos flechas.",
   [
    "Multiplicá las primeras componentes.",
    "Multiplicá las segundas y las terceras.",
    "Sumá todo."
   ]
  ],
  [
   "Te piden la norma (el largo) de un vector.",
   "Es Pitágoras en tres dimensiones.",
   [
    "Elevá cada componente al cuadrado.",
    "Sumalas.",
    "Sacá la raíz."
   ]
  ],
  [
   "Te piden k para que dos vectores sean perpendiculares (ortogonales).",
   "Dos flechas son perpendiculares cuando su producto interno da 0.",
   [
    "Hacé el producto interno con k adentro.",
    "Igualalo a 0.",
    "Despejá k."
   ]
  ],
  [
   "Un paso de Gram-Schmidt: hacer un vector perpendicular a otro.",
   "Es como enderezar una flecha torcida: le sacás la sombra que proyecta sobre la otra.",
   [
    "Calculá ⟨u₂, u₁⟩ y ‖u₁‖².",
    "Dividí: c = ⟨u₂, u₁⟩ / ‖u₁‖².",
    "Calculá w₂ = u₂ − c·u₁.",
    "Verificá que ⟨w₂, u₁⟩ = 0."
   ]
  ],
  [
   "Preguntas de teoría: Cauchy-Schwarz, ángulos y bases ortonormales.",
   "El producto interno sirve para medir ángulos y largos.",
   [
    "Cauchy-Schwarz: |⟨u, v⟩| ≤ ‖u‖·‖v‖.",
    "Ángulo: cos θ = ⟨u, v⟩ / (‖u‖·‖v‖).",
    "Ortonormal: vectores perpendiculares entre sí y de largo 1."
   ]
  ]
 ]
]);
