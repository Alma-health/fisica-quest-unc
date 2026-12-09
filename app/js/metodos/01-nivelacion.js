// Explicaciones fáciles de 01-nivelacion: [qué te piden, "Imaginalo así", [pasos]] por generador.
// Generado con tools/extraer-explicaciones.js a partir de juegos/01-nivelacion.html; no editar a mano.
FQ.metodos('nivelacion', [
 [
  [
   "Te piden sumar dos fracciones, como sumar pedazos de pizza.",
   "Si una pizza está cortada en 3 y otra en 5, los pedazos no son del mismo tamaño y no se pueden juntar así nomás. Primero hay que cortar las dos pizzas en pedazos iguales.",
   [
    "Buscá un número que sirva para los dos de abajo (los denominadores). Multiplicarlos entre sí siempre funciona.",
    "Cambiá cada fracción para que tenga ese número abajo: lo que multiplicás abajo, lo multiplicás arriba también.",
    "Ahora los pedazos son iguales: sumá los números de arriba y dejá el de abajo igual.",
    "Si se puede, simplificá: dividí arriba y abajo por el mismo número."
   ]
  ],
  [
   "Te piden juntar potencias que tienen la misma base, como 2⁵·2⁶/2¹.",
   "Una potencia es una torre de multiplicaciones: 2⁵ es 2·2·2·2·2, cinco dos en fila. Multiplicar torres de la misma base es poner una fila detrás de la otra; dividir es sacar dos.",
   [
    "Fijate que todas tengan la misma base (el número grande).",
    "Si se multiplican, sumá los exponentes (los numeritos de arriba).",
    "Si se divide, restá el exponente de abajo.",
    "La base no cambia nunca: solo cambia el numerito."
   ]
  ],
  [
   "Te piden encontrar el número que no se puede escribir como una fracción.",
   "Los números racionales son los que se pueden partir en pedazos exactos, como 1/2 o 3/4. Los irracionales son números rebeldes: tienen infinitos decimales que nunca se repiten, como π = 3,14159…",
   [
    "Probá cada opción: ¿se puede escribir como un número entero dividido por otro entero?",
    "Las raíces de números que son cuadrados perfectos (4, 9, 16…) dan enteros: son racionales.",
    "Los decimales que se repiten (0,333…) también son fracciones (1/3).",
    "El que no se deja escribir como fracción, como √2 o π, es el irracional."
   ]
  ],
  [
   "Te piden achicar una raíz cuadrada, por ejemplo √80 = 4√5.",
   "Pensá la raíz como una puerta: solo pueden salir los números que vienen de a pares (los cuadrados perfectos). Los que están solos se quedan adentro.",
   [
    "Buscá el cuadrado perfecto más grande que divida al número (4, 9, 16, 25, 36, 49…).",
    "Escribí el número como ese cuadrado por lo que sobra: 80 = 16·5.",
    "El cuadrado sale afuera como su raíz: √16 = 4.",
    "Lo que sobra se queda adentro: 4√5."
   ]
  ],
  [
   "Te piden hacer una cuenta larga respetando el orden correcto.",
   "Las operaciones tienen un orden, como vestirse: primero las medias y después los zapatos. Si lo hacés al revés, el resultado sale mal.",
   [
    "Primero resolvé lo que está dentro de los paréntesis.",
    "Después las potencias (lo que está elevado al cuadrado).",
    "Después las multiplicaciones y divisiones.",
    "Al final las sumas y restas, de izquierda a derecha."
   ]
  ]
 ],
 [
  [
   "Te piden el resto de dividir un polinomio por algo como (x − a), sin hacer la división entera.",
   "Hay un atajo mágico: el teorema del resto. En vez de dividir todo, alcanza con reemplazar x por un número y hacer la cuenta.",
   [
    "Buscá el número que hace 0 al divisor. Con (x − 2) es 2; con (x + 3) es −3: el signo aparece al revés.",
    "Reemplazá cada x del polinomio por ese número (si es negativo, ponelo entre paréntesis).",
    "Hacé las cuentas: potencias, multiplicaciones y sumas.",
    "El número que te da es el resto."
   ]
  ],
  [
   "Te piden dividir un polinomio por (x − a) y decir el cociente y el resto.",
   "Es como repartir caramelos: el cociente es cuánto le toca a cada uno y el resto es lo que sobra. La regla de Ruffini es una forma rápida de hacer el reparto.",
   [
    "Arriba escribí los coeficientes en fila: lo que acompaña a x², lo que acompaña a x y el número solo. Si falta alguno, poné 0.",
    "A la izquierda poné el número que hace 0 al divisor: con (x − 2) es 2, con (x + 3) es −3.",
    "Bajá el primer coeficiente tal cual.",
    "Multiplicá ese número de la izquierda por lo que bajaste, escribilo debajo del coeficiente siguiente y sumá. Repetí hasta el final.",
    "En la fila de abajo: los primeros números son el cociente (el primero acompaña a x) y el último es el resto."
   ]
  ],
  [
   "Te piden encontrar k para que el polinomio se divida exacto, sin que sobre nada.",
   "Que (x − a) divida al polinomio quiere decir que el resto es cero. Y el resto es lo que da el polinomio cuando reemplazás x por a.",
   [
    "Buscá el número que hace 0 al divisor: con (x − 2) es 2, con (x + 3) es −3.",
    "Reemplazá x por ese número en el polinomio; te queda una cuenta donde aparece k.",
    "Igualá esa cuenta a 0.",
    "Despejá k: pasá los números al otro lado y dividí."
   ]
  ],
  [
   "Te piden escribir un polinomio como una multiplicación de dos paréntesis.",
   "Factorizar es como desarmar un Lego para ver con qué piezas se armó. Buscás dos números mágicos que, sumados y multiplicados, den lo que aparece en el polinomio.",
   [
    "Mirá el polinomio x² + bx + c.",
    "Buscá dos números que multiplicados den c y sumados den b.",
    "Probá con los divisores de c hasta que encuentres el par.",
    "Escribí (x + primer número)(x + segundo número), cada uno con su signo. Ejemplo: x² − 5x + 6 da −2 y −3, así que queda (x − 2)(x − 3)."
   ]
  ],
  [
   "Te preguntan el grado (el exponente más grande) de una suma o un producto de polinomios.",
   "El grado es como la altura del edificio más alto del polinomio. Al multiplicar, los pisos se apilan; al sumar, gana el más alto.",
   [
    "Si se multiplican, sumá los grados: x³·x⁴ da x⁷.",
    "Si se suman y los grados son distintos, el resultado tiene el grado del más grande.",
    "Ejemplo: un polinomio de grado 5 más uno de grado 9 da grado 9."
   ]
  ]
 ],
 [
  [
   "Te piden encontrar el número x que hace verdadera la ecuación.",
   "Una ecuación es una balanza en equilibrio. Todo lo que hagas de un lado lo tenés que hacer del otro, así no se cae.",
   [
    "Pasá los números sueltos al otro lado haciendo la operación contraria (si suma, resta).",
    "Si x está multiplicada por un número, dividí los dos lados por ese número.",
    "Si hay un paréntesis, quitalo primero (o dividí por el número de afuera).",
    "Al final te queda x = número. Probalo reemplazando para verificar."
   ]
  ],
  [
   "Te piden encontrar dos números, x e y, que cumplan las dos ecuaciones al mismo tiempo.",
   "Son dos pistas de un mismo misterio. Cada pista sola no alcanza, pero juntas te dicen exactamente quiénes son x e y.",
   [
    "Despejá una letra de una ecuación (por ejemplo, x en función de y).",
    "Reemplazá eso en la otra ecuación: ahora queda una sola letra.",
    "Resolvé esa ecuación y encontrá esa letra.",
    "Volvé a la primera y calculá la otra letra. Verificá en las dos ecuaciones."
   ]
  ],
  [
   "Te preguntan cuántas soluciones tiene el sistema: una, infinitas o ninguna.",
   "Cada ecuación es una recta. Dos rectas pueden cruzarse en un punto (una solución), ser la misma recta (infinitas) o ser paralelas y no tocarse nunca (ninguna).",
   [
    "Fijate si los números de x e y de una ecuación son los de la otra multiplicados por el mismo número.",
    "Si no lo son: se cruzan en un punto, compatible determinado.",
    "Si lo son y el número del otro lado también: es la misma recta, infinitas soluciones.",
    "Si lo son pero el número del otro lado no: rectas paralelas, sin solución."
   ]
  ],
  [
   "Un problema de gallinas y conejos: sabés las cabezas y las patas y tenés que contar los conejos.",
   "Cada animal tiene una cabeza. Las gallinas tienen 2 patas y los conejos 4. Si todos fueran gallinas, sobrarían patas, y esas patas extra son de los conejos.",
   [
    "Imaginá que todos son gallinas: patas = 2 × cabezas.",
    "Restá eso de las patas reales: te dan las patas que sobran.",
    "Cada conejo aporta 2 patas extra, así que dividí lo que sobra por 2.",
    "Ese número es la cantidad de conejos."
   ]
  ]
 ],
 [
  [
   "Te preguntan cuántas soluciones reales tiene una ecuación con x².",
   "Hay un detective que lo sabe sin resolver nada: el discriminante Δ = b² − 4ac. Mirándolo sabés si la parábola toca el piso dos veces, una o ninguna.",
   [
    "Identificá a (el número de x²), b (el de x) y c (el que está solo).",
    "Calculá Δ = b² − 4·a·c.",
    "Si Δ es positivo: dos soluciones distintas.",
    "Si Δ es 0: una sola (doble). Si es negativo: ninguna real."
   ]
  ],
  [
   "Te piden las dos soluciones de una ecuación cuadrática.",
   "Buscás los dos lugares donde la parábola toca el piso. Un truco: dos números que sumados den lo que acompaña a x (cambiado de signo) y multiplicados den el número solo.",
   [
    "Si la ecuación es x² + bx + c = 0, buscá dos números que multiplicados den c y sumados den −b.",
    "Si no salen fácil, usá la fórmula: x = (−b ± √Δ)/(2a).",
    "Calculá la cuenta con el + y con el −: son las dos soluciones.",
    "Verificá reemplazando cada una."
   ]
  ],
  [
   "Te piden la suma o el producto de las soluciones, sin calcularlas.",
   "Hay un atajo: los mismos números de la ecuación te dicen cuánto suman y cuánto multiplican sus soluciones, sin tener que encontrarlas.",
   [
    "Identificá a, b y c en ax² + bx + c = 0.",
    "Suma de las soluciones = −b/a.",
    "Producto de las soluciones = c/a.",
    "Hacé la división y listo."
   ]
  ],
  [
   "Te piden resolver una ecuación con una fracción que tiene x abajo.",
   "Hay una regla sagrada: nunca se divide por cero. Primero anotás qué números están prohibidos y después resolvés como siempre.",
   [
    "Mirá el denominador y anotá qué valor de x lo hace cero: ese valor está prohibido.",
    "Multiplicá los dos lados por el denominador para que desaparezca la fracción.",
    "Resolvé la ecuación que queda.",
    "Fijate que la solución no sea el número prohibido."
   ]
  ],
  [
   "Te piden la solución más grande de una ecuación con x⁴ y x² (bicuadrada).",
   "Parece difícil, pero tiene un disfraz: si llamás t a x², se convierte en una ecuación cuadrática común.",
   [
    "Cambiá x² por t: te queda t² − (algo)t + (algo) = 0.",
    "Resolvé esa ecuación: te dan dos valores de t.",
    "Volvé a x: si t = 9, entonces x² = 9, o sea x = 3 o x = −3.",
    "De todas las soluciones, elegí la más grande."
   ]
  ]
 ],
 [
  [
   "Te dicen si p y q son verdaderas o falsas, y tenés que encontrar la frase compuesta que da verdadera.",
   "Las palabras lógicas son como reglas de un juego: «y» (∧) gana solo si las dos son verdad; «o» (∨) gana si al menos una es verdad; «no» (¬) da vuelta todo.",
   [
    "Reemplazá p y q por V o F.",
    "Resolvé primero los «no» (¬).",
    "Después «y» (∧): V solo si las dos son V. «O» (∨): V si alguna es V.",
    "«Si… entonces» (⇒) solo es falso cuando lo primero es V y lo segundo F."
   ]
  ],
  [
   "Te preguntan por la negación o por una frase lógica equivalente.",
   "Negar es decir lo contrario. El truco de De Morgan: cuando negás un «y», se convierte en «o», y al revés.",
   [
    "No (p y q) = (no p) o (no q).",
    "No (p o q) = (no p) y (no q).",
    "No (todos cumplen) = existe uno que no cumple.",
    "Si p entonces q es lo mismo que si no q entonces no p (la contrarrecíproca)."
   ]
  ],
  [
   "Te dan conjuntos A y B y te piden una operación: unión, intersección, diferencia o complemento.",
   "Los conjuntos son cajas con figuritas. Unir es volcar las dos cajas en una; intersecar es quedarte con las repetidas; A − B es sacarle a A lo que tiene B.",
   [
    "A ∪ B: todos los números que están en A o en B, sin repetir.",
    "A ∩ B: solo los que están en las dos.",
    "A − B: los de A que no están en B.",
    "Aᶜ (complemento): los del universo U que no están en A."
   ]
  ],
  [
   "Te piden qué punto cae adentro de una región del plano descrita con desigualdades.",
   "La región es como un patio con reglas para entrar. Cada punto (x, y) es una persona: tenés que ver quién cumple todas las reglas.",
   [
    "Tomá un punto de las opciones.",
    "Reemplazá su x y su y en cada condición.",
    "Si cumple todas, está adentro.",
    "Si falla aunque sea una, está afuera. Probá hasta encontrar el que entra."
   ]
  ]
 ],
 [
  [
   "Te piden la ecuación de la recta que pasa por dos puntos.",
   "Una recta es como un tobogán: tiene una inclinación (la pendiente m) y una altura donde corta al eje y (la ordenada b). Con dos puntos podés averiguar las dos cosas.",
   [
    "Pendiente: m = (y₂ − y₁)/(x₂ − x₁), cuánto sube por cada paso a la derecha.",
    "Usá un punto en y = mx + b para encontrar b.",
    "Escribí la ecuación con m y b.",
    "Verificá que el otro punto también cumpla."
   ]
  ],
  [
   "Te piden la pendiente de una recta paralela o perpendicular a otra.",
   "Las rectas paralelas son como las vías del tren: tienen la misma inclinación. Las perpendiculares se cruzan formando una L: una pendiente es la otra dada vuelta y con el signo cambiado.",
   [
    "Mirá la pendiente m de la recta dada (el número que acompaña a x).",
    "Paralela: misma pendiente m.",
    "Perpendicular: −1/m (la das vuelta y le cambiás el signo).",
    "Ejemplo: si m = 4, la perpendicular tiene pendiente −1/4."
   ]
  ],
  [
   "Te piden el vértice de una parábola: su punto más alto o más bajo.",
   "La parábola es como una U o una montaña, y el vértice es el fondo del valle o la cima.",
   [
    "Identificá a y b en y = ax² + bx + c.",
    "La x del vértice es −b/(2a).",
    "Reemplazá esa x en la fórmula para obtener la y.",
    "El vértice es el punto (x, y)."
   ]
  ],
  [
   "Te piden el dominio: qué números x se pueden poner en la función sin romperla.",
   "Las funciones tienen dos cosas prohibidas: dividir por cero y sacar raíz cuadrada de números negativos.",
   [
    "Si hay una fracción, el de abajo no puede ser 0: sacá ese número.",
    "Si hay una raíz cuadrada, lo de adentro tiene que ser mayor o igual a 0.",
    "Si la raíz está abajo de una fracción, tiene que ser mayor a 0 (estricto).",
    "Escribí el conjunto de los números que sí se pueden usar."
   ]
  ],
  [
   "Te preguntan cómo se mueve el gráfico cuando le sumás o restás números a la función.",
   "Es como mover un dibujo sobre la mesa. Lo de afuera lo sube o lo baja; lo de adentro del paréntesis lo corre a los costados, pero al revés de lo que parece.",
   [
    "f(x) + d: sube d. f(x) − d: baja d.",
    "f(x − c): se corre c a la derecha (aunque diga menos).",
    "f(x + c): se corre c a la izquierda.",
    "Combiná los dos movimientos."
   ]
  ],
  [
   "Te piden el punto donde se cruzan dos rectas.",
   "Es donde dos caminos se encuentran: un lugar que está en los dos caminos al mismo tiempo, así que ahí las dos rectas tienen la misma y.",
   [
    "Igualá las dos fórmulas: m₁x + b₁ = m₂x + b₂.",
    "Despejá x.",
    "Reemplazá esa x en cualquiera de las rectas para obtener y.",
    "El punto de cruce es (x, y)."
   ]
  ],
  [
   "Te dan una función que cambia de fórmula según el valor de x y te piden calcularla en un número.",
   "Es como un semáforo: según dónde estés, usás una regla u otra.",
   [
    "Mirá el número que te dan.",
    "Fijate qué condición cumple (por ejemplo, si es menor que 2 o mayor o igual).",
    "Usá solo la fórmula de esa condición.",
    "Reemplazá y calculá."
   ]
  ]
 ],
 [
  [
   "Te piden pasar un ángulo de grados a radianes, o al revés.",
   "Grados y radianes son dos idiomas para medir giros, como metros y centímetros. La clave es que media vuelta es 180° y también es π radianes.",
   [
    "De grados a radianes: multiplicá por π/180.",
    "De radianes a grados: reemplazá π por 180°.",
    "Simplificá la fracción.",
    "Ejemplo: 90° = 90·π/180 = π/2."
   ]
  ],
  [
   "Te piden el seno o el coseno de un ángulo conocido.",
   "Imaginá una ruedita de radio 1. Cada ángulo marca un punto sobre la rueda: el coseno es cuánto se corre a la derecha y el seno, cuánto sube.",
   [
    "Pasá el ángulo a grados si está en radianes.",
    "Acordate de los valores de 30°, 45° y 60°: 1/2, √2/2 y √3/2.",
    "Fijate en qué cuarto de la rueda está el ángulo para saber el signo.",
    "Arriba el seno es positivo y abajo negativo; a la derecha el coseno es positivo y a la izquierda negativo."
   ]
  ],
  [
   "Te piden la amplitud (cuánto sube y baja) o el período (cada cuánto se repite) de A sen(Bx).",
   "La función seno es una ola. A dice qué tan alta es la ola y B dice qué tan apretadas están las olas.",
   [
    "Amplitud = |A|, el número de adelante sin el signo.",
    "Período = 2π/B.",
    "Si B es grande, las olas están más juntas y el período es más corto.",
    "Ejemplo: 3 sen(2x) tiene amplitud 3 y período π."
   ]
  ],
  [
   "Te piden seno, coseno o tangente de un ángulo en un triángulo rectángulo.",
   "En un triángulo con un ángulo recto, cada lado tiene nombre según el ángulo α: el opuesto (enfrente), el adyacente (al lado) y la hipotenusa (la más larga).",
   [
    "sen α = opuesto / hipotenusa.",
    "cos α = adyacente / hipotenusa.",
    "tg α = opuesto / adyacente.",
    "Reemplazá los números y simplificá."
   ]
  ],
  [
   "Un problema de escalera apoyada en la pared con un ángulo.",
   "La escalera, la pared y el piso forman un triángulo rectángulo. La escalera es la hipotenusa.",
   [
    "La altura en la pared es el lado opuesto al ángulo del piso: escalera × sen(ángulo).",
    "La distancia al pie de la pared es el adyacente: escalera × cos(ángulo).",
    "sen 30° = 1/2 y cos 60° = 1/2.",
    "Multiplicá y listo."
   ]
  ],
  [
   "Te piden la distancia entre dos puntos del plano.",
   "Es la regla de Pitágoras: los dos puntos forman un triángulo rectángulo con lo que te movés a lo ancho y lo que te movés a lo alto.",
   [
    "Calculá cuánto cambia x: Δx = x₂ − x₁.",
    "Calculá cuánto cambia y: Δy = y₂ − y₁.",
    "Elevá cada uno al cuadrado y sumalos.",
    "Sacá la raíz cuadrada: esa es la distancia."
   ]
  ],
  [
   "Te piden el centro o el radio de una circunferencia escrita toda desarmada.",
   "La fórmula ordenada es (x − h)² + (y − k)² = r²: el centro es (h, k) y el radio es r. Hay que acomodar la desarmada para que se vea así.",
   [
    "Agrupá los términos con x y los términos con y.",
    "Completá cuadrados: x² − 4x = (x − 2)² − 4.",
    "Pasá los números sueltos al otro lado.",
    "Leé el centro (h, k), con los signos cambiados, y r = raíz del número de la derecha."
   ]
  ],
  [
   "Te piden los ángulos que cumplen una igualdad como sen x = 1/2.",
   "Buscás en la ruedita todos los lugares donde la altura (seno) o el ancho (coseno) da ese número. Casi siempre hay dos lugares en una vuelta.",
   [
    "Encontrá el ángulo conocido que da ese valor (por ejemplo, sen 30° = 1/2).",
    "Pensá en qué otro cuarto de la rueda el valor se repite.",
    "Para el seno: x y π − x. Para el coseno: x y 2π − x.",
    "Para la tangente: x y x + π."
   ]
  ]
 ]
]);
