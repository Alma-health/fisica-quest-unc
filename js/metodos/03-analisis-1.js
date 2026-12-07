// Explicaciones fáciles de 03-analisis-1: [qué te piden, "Imaginalo así", [pasos]] por generador.
// Generado con tools/extraer-explicaciones.js a partir de juegos/03-analisis-1.html; no editar a mano.
FQ.metodos('analisis1', [
 [
  [
   "Te piden los x que cumplen |x − a| < b.",
   "El valor absoluto mide distancias. |x − a| < b es como un perro atado a un poste en a con una correa de largo b: solo puede andar cerca del poste.",
   [
    "Encontrá el poste a (cuidado con el signo: |x + 2| tiene el poste en −2).",
    "El largo de la correa es b.",
    "El perro puede estar entre a − b y a + b.",
    "Con «<» los extremos no entran: usá paréntesis."
   ]
  ],
  [
   "Te piden resolver una desigualdad con x² (por ejemplo, ≥ 0 o < 0).",
   "La parábola es una U. Toca el piso en dos puntos (las raíces). Entre las raíces está bajo el piso (negativa) y afuera está arriba (positiva).",
   [
    "Encontrá las raíces (dos números que sumen y multipliquen lo que corresponde).",
    "Si te piden < 0: la respuesta es entre las raíces.",
    "Si te piden > 0 o ≥ 0: la respuesta es afuera de las raíces.",
    "Si hay «=», las raíces entran (corchetes [ ])."
   ]
  ],
  [
   "Te piden el supremo o el ínfimo de un conjunto.",
   "El supremo es el techo más bajo que podés poner sin que nadie lo atraviese. El ínfimo es el piso más alto. A veces alguien toca el techo (máximo) y a veces nadie llega (solo supremo).",
   [
    "Escribí algunos elementos del conjunto para ver cómo se portan.",
    "Fijate hacia dónde se acercan cuando n crece.",
    "El supremo es el número más chico que queda arriba de todos.",
    "El ínfimo es el más grande que queda abajo de todos."
   ]
  ],
  [
   "Preguntas de teoría sobre los números reales.",
   "Los reales no tienen agujeros: es una recta completa, sin huecos.",
   [
    "Arquimediana: siempre hay un natural más grande que cualquier número que pienses.",
    "Completitud: todo conjunto que tiene techo tiene un techo mínimo (supremo).",
    "Si s es supremo, cualquier cosa un poquito más chica que s ya no es techo."
   ]
  ]
 ],
 [
  [
   "Te piden componer funciones: calcular f(g(x)) o g(f(x)) en un número.",
   "Componer es como una fábrica con dos máquinas en fila: el número entra a la primera, sale transformado y entra a la segunda.",
   [
    "En (f ∘ g)(k), la primera máquina es g (la de la derecha).",
    "Calculá g(k).",
    "Ese resultado metelo en f.",
    "En (g ∘ f) es al revés: primero f y después g."
   ]
  ],
  [
   "Te piden la función inversa de f.",
   "La inversa es la máquina que deshace lo que hizo f, como un botón de deshacer.",
   [
    "Escribí y = f(x).",
    "Despejá x: pasá todo lo que no es x al otro lado.",
    "Te queda x = (algo con y).",
    "Cambiá el nombre de la letra: esa es f⁻¹(x)."
   ]
  ],
  [
   "Te piden el dominio: qué números se pueden poner en la función.",
   "Hay dos cosas prohibidas: dividir por cero y sacar raíz cuadrada de un número negativo.",
   [
    "Si hay una raíz, lo de adentro tiene que ser ≥ 0.",
    "Si hay una fracción, el de abajo tiene que ser distinto de 0.",
    "Si la raíz está abajo, lo de adentro tiene que ser > 0.",
    "Resolvé esas condiciones."
   ]
  ],
  [
   "Te preguntan si una función es par, impar o ninguna.",
   "Par es como una mariposa: igual de los dos lados del espejo, f(−x) = f(x). Impar es como una hélice: del otro lado queda al revés, f(−x) = −f(x).",
   [
    "Cambiá cada x por −x.",
    "Simplificá: (−x)² = x², (−x)³ = −x³, cos(−x) = cos x, sen(−x) = −sen x.",
    "Si da igual que f(x): par.",
    "Si da −f(x): impar. Si no da ninguna de las dos: ni par ni impar."
   ]
  ],
  [
   "Te piden el seno o el coseno de un ángulo conocido.",
   "Usá la ruedita de radio 1: el coseno es cuánto vas a la derecha y el seno, cuánto subís.",
   [
    "Pasá el ángulo a grados (π = 180°).",
    "Recordá: sen 30° = 1/2, sen 45° = √2/2, sen 60° = √3/2.",
    "Fijate en qué cuarto de la rueda está para saber el signo.",
    "Puntos clave: 90° es (0, 1), 180° es (−1, 0) y 270° es (0, −1)."
   ]
  ]
 ],
 [
  [
   "Te piden a qué número se acerca una fracción con n cuando n se hace enorme.",
   "Cuando n es gigante, solo importa el término más grande de arriba y de abajo. Los demás son como hormigas al lado de un elefante.",
   [
    "Mirá el exponente más grande arriba y abajo.",
    "Si son iguales: el límite es el cociente de los números que los acompañan.",
    "Si el de abajo es más grande: tiende a 0.",
    "Si el de arriba es más grande: se va a +∞ o −∞ (según los signos)."
   ]
  ],
  [
   "Te piden el límite de rⁿ.",
   "Multiplicar muchas veces por un número chico (entre −1 y 1) lo achica hasta casi nada. Por uno grande, explota.",
   [
    "Si |r| < 1: tiende a 0.",
    "Si r > 1: tiende a +∞.",
    "Si r = 1: siempre vale 1.",
    "Si r ≤ −1: salta de signo y no tiene límite."
   ]
  ],
  [
   "Te piden el límite de (1 + k/n)ⁿ.",
   "Es el límite más famoso: aparece el número e ≈ 2,718, como cuando un banco te da intereses todo el tiempo.",
   [
    "Recordá: (1 + x/n)ⁿ tiende a eˣ.",
    "Mirá cuánto vale el número de arriba (k).",
    "El resultado es eᵏ.",
    "Si es (1 − k/n)ⁿ, da e⁻ᵏ."
   ]
  ],
  [
   "Una sucesión definida con una raíz que crece y te preguntan a qué número llega.",
   "Si la sucesión se calma y llega a un número L, al final aₙ y aₙ₊₁ valen los dos L. Así sacás L de una ecuación.",
   [
    "Reemplazá aₙ y aₙ₊₁ por L.",
    "Queda L = √(c + L).",
    "Elevá al cuadrado: L² = c + L, o sea L² − L − c = 0.",
    "Resolvé y quedate con la solución positiva."
   ]
  ],
  [
   "Preguntas de teoría sobre sucesiones.",
   "Una sucesión es una fila infinita de números. Converger es que se acerquen cada vez más a un número fijo.",
   [
    "Si crece y tiene techo, converge al techo (supremo).",
    "Bolzano-Weierstrass: si está acotada, alguna parte de la fila converge.",
    "En ℝ, Cauchy (los términos se acercan entre sí) es lo mismo que converger.",
    "Algo que va a 0 por algo acotado va a 0."
   ]
  ]
 ],
 [
  [
   "Te piden un límite que da 0/0, con una fracción de polinomios.",
   "0/0 es un disfraz: el número existe pero está escondido. Hay que sacarle la máscara factorizando.",
   [
    "Factorizá el numerador: tiene a (x − a) como factor.",
    "Tachá (x − a) arriba y abajo.",
    "Reemplazá x por a en lo que queda.",
    "Ese es el límite."
   ]
  ],
  [
   "Te piden límites con sen(kx) cuando x va a 0.",
   "El truco estrella: sen(u)/u tiende a 1 cuando u va a 0. Hay que acomodar la fracción para que aparezca.",
   [
    "Para sen(kx)/x: multiplicá y dividí por k. Queda k·sen(kx)/(kx), y eso tiende a k.",
    "Para sen(kx)/sen(mx): da k/m.",
    "Recordá: sen(algo)/(ese mismo algo) → 1."
   ]
  ],
  [
   "Un límite con una raíz que da 0/0.",
   "Multiplicá por el conjugado (la misma expresión con el signo del medio cambiado): eso hace desaparecer la raíz.",
   [
    "Multiplicá arriba y abajo por (√(x + k²) + k).",
    "Arriba queda (x + k²) − k² = x.",
    "Tachá x arriba y abajo.",
    "Reemplazá x = 0: da 1/(2k)."
   ]
  ],
  [
   "Te piden una asíntota vertical u horizontal.",
   "Una asíntota es una pared invisible a la que la función se acerca muchísimo sin tocarla nunca.",
   [
    "Vertical: donde el de abajo se hace 0 (y el de arriba no).",
    "Horizontal: mirá a qué se acerca cuando x es gigante.",
    "En (ax + p)/(x − q): vertical en x = q, horizontal en y = a."
   ]
  ],
  [
   "Te piden un límite lateral de 1/(x − a).",
   "Si te acercás a a por la derecha, x − a es un número positivo chiquito. Dividir 1 por algo chiquito da algo enorme.",
   [
    "Por la derecha (+): x − a es positivo chiquito, así que da +∞.",
    "Por la izquierda (−): x − a es negativo chiquito, así que da −∞.",
    "Si los dos lados no coinciden, el límite común no existe."
   ]
  ],
  [
   "Preguntas sobre límites notables.",
   "Son límites famosos que conviene saber de memoria, como las tablas de multiplicar.",
   [
    "sen x / x → 1 cuando x → 0.",
    "(1 − cos x)/x² → 1/2 cuando x → 0.",
    "(1 + 1/x)ˣ → e cuando x → ∞.",
    "sen x / x → 0 cuando x → ∞ (el seno queda chico y x crece)."
   ]
  ]
 ],
 [
  [
   "Te piden el valor de k para que una función por partes no tenga saltos.",
   "Continua es poder dibujarla sin levantar el lápiz. Las dos partes tienen que encontrarse en el punto de unión.",
   [
    "Calculá la primera fórmula en el punto de unión.",
    "Calculá la segunda fórmula en ese punto (aparece k).",
    "Igualá las dos.",
    "Despejá k."
   ]
  ],
  [
   "Una función con un agujerito en un punto, y te piden con qué número taparlo.",
   "La fracción da 0/0 en ese punto, pero cerca de ahí se porta bien. Hay que poner el número al que se acerca.",
   [
    "Factorizá: x² − r² = (x − r)(x + r).",
    "Tachá (x − r).",
    "Queda x + r; reemplazá x = r.",
    "El número para tapar el agujero es 2r."
   ]
  ],
  [
   "Te piden en qué intervalo hay seguro una raíz (teorema de Bolzano).",
   "Si caminás de un lugar bajo el piso (negativo) a uno arriba del piso (positivo) sin saltar, tenés que cruzar el piso en algún momento.",
   [
    "Probá la función en los extremos de cada intervalo.",
    "Buscá el intervalo donde en un extremo da negativo y en el otro positivo.",
    "Ahí hay una raíz.",
    "Esta función siempre crece, así que la raíz es única."
   ]
  ],
  [
   "Preguntas de teoría sobre funciones continuas.",
   "Las funciones continuas son caminos sin saltos, y tienen superpoderes en los intervalos cerrados.",
   [
    "Weierstrass: en [a, b] alcanza un máximo y un mínimo.",
    "Valores intermedios: pasa por todos los valores entre f(a) y f(b).",
    "|x| tiene un pico pero no un salto: es continua."
   ]
  ]
 ],
 [
  [
   "Te piden la derivada de un polinomio en un número.",
   "La derivada es la velocidad con que crece la función. Para potencias hay una regla: el exponente baja adelante y se le resta 1.",
   [
    "Derivá cada término: axⁿ pasa a ser n·a·xⁿ⁻¹.",
    "Los números solos desaparecen (su derivada es 0).",
    "Reemplazá x por el número.",
    "Calculá."
   ]
  ],
  [
   "Te piden derivar (ax + b)ⁿ con la regla de la cadena.",
   "Es como una muñeca rusa: derivás la de afuera y después multiplicás por la derivada de la de adentro.",
   [
    "Derivada de afuera: n·(ax + b)ⁿ⁻¹.",
    "Derivada de adentro: a.",
    "Multiplicá las dos.",
    "Reemplazá x."
   ]
  ],
  [
   "Te piden la derivada de una fracción.",
   "Hay una regla para cocientes: (de abajo × derivada de arriba − de arriba × derivada de abajo) dividido por el de abajo al cuadrado.",
   [
    "Identificá arriba (u) y abajo (v).",
    "Calculá u′ y v′.",
    "Armá (u′v − uv′)/v².",
    "Reemplazá el número y simplificá."
   ]
  ],
  [
   "Te piden la recta tangente a una curva en un punto.",
   "La tangente es la recta que besa la curva en ese punto, yendo en la misma dirección.",
   [
    "Calculá f(x₀): la altura del punto.",
    "Calculá f′(x₀): la pendiente.",
    "Usá y = f′(x₀)(x − x₀) + f(x₀).",
    "Ordená para que quede y = mx + b."
   ]
  ],
  [
   "Preguntas sobre derivadas que conviene saber de memoria y sobre primitivas.",
   "Hay derivadas famosas, como las tablas de multiplicar del cálculo. La primitiva va al revés: buscás qué función, al derivarla, da la que tenés.",
   [
    "(sen x)′ = cos x y (cos x)′ = −sen x.",
    "(tg x)′ = 1/cos²x y (arctg x)′ = 1/(1 + x²).",
    "(√x)′ = 1/(2√x).",
    "Primitiva: derivá cada opción y fijate cuál te devuelve la función original."
   ]
  ]
 ],
 [
  [
   "Te dan f′ factorizada y te preguntan dónde f sube, dónde baja o dónde tiene un máximo.",
   "f′ es el velocímetro: si es positiva, la función sube; si es negativa, baja. Donde cambia de subir a bajar hay una cima (máximo).",
   [
    "Las raíces de f′ dividen la recta en pedazos.",
    "Con (x − r)(x − s): es positiva afuera de las raíces y negativa entre ellas.",
    "Sube afuera, baja entre las raíces.",
    "Máximo en la raíz más chica (sube y después baja); mínimo en la más grande."
   ]
  ],
  [
   "Te piden un límite 0/0 usando L'Hôpital.",
   "Cuando da 0/0, podés derivar arriba y abajo por separado y volver a intentar. Es como hacer zoom.",
   [
    "Fijate que dé 0/0.",
    "Derivá el de arriba y derivá el de abajo (por separado, no como cociente).",
    "Calculá el nuevo límite.",
    "Si vuelve a dar 0/0, repetí."
   ]
  ],
  [
   "Te piden el punto c del teorema del valor medio para x².",
   "En algún momento del viaje, tu velocidad exacta coincide con tu velocidad promedio.",
   [
    "Calculá la pendiente promedio: (f(b) − f(a))/(b − a).",
    "Para x² eso da a + b.",
    "La derivada es 2c; igualá 2c = a + b.",
    "c = (a + b)/2: el punto del medio."
   ]
  ],
  [
   "Te piden el punto de inflexión: donde la curva cambia de curvatura.",
   "Es donde la curva cambia de forma de sonrisa a forma de tristeza, o al revés.",
   [
    "Calculá f″ (derivá dos veces).",
    "Igualá f″ = 0.",
    "Despejá x.",
    "Fijate que f″ cambie de signo ahí."
   ]
  ],
  [
   "Te piden el valor máximo o mínimo de f en un intervalo cerrado.",
   "El más alto o el más bajo puede estar en una cima, en un valle o en los bordes del camino. Hay que revisar a todos los candidatos.",
   [
    "Buscá dónde f′ = 0 (dentro del intervalo).",
    "Calculá f en esos puntos.",
    "Calculá f en los dos extremos.",
    "Compará: el mayor es el máximo y el menor es el mínimo."
   ]
  ],
  [
   "Preguntas de teoría sobre la derivada.",
   "La derivada te dice mucho de la forma de la función.",
   [
    "Rolle: si arrancás y terminás a la misma altura, en algún momento la pendiente fue 0.",
    "f′ = 0 no siempre es un extremo (x³ en 0 no lo es).",
    "f″ > 0 es forma de sonrisa (convexa)."
   ]
  ]
 ]
]);
