// Explicaciones fáciles de 06-analisis-2: [qué te piden, "Imaginalo así", [pasos]] por generador.
// Generado con tools/extraer-explicaciones.js a partir de juegos/06-analisis-2.html; no editar a mano.
FQ.metodos('analisis2', [
 [
  [
   "Te piden calcular una integral definida de un polinomio.",
   "La integral es el área debajo de la curva, como pintar el pasto bajo una colina. La regla de Barrow dice que alcanza con una primitiva evaluada en los bordes.",
   [
    "Buscá una primitiva: xⁿ pasa a ser xⁿ⁺¹/(n + 1).",
    "Evaluala en el borde de arriba (b).",
    "Evaluala en el borde de abajo (a).",
    "Restá: F(b) − F(a)."
   ]
  ],
  [
   "Te piden la derivada de una función definida como integral, con un límite que tiene x².",
   "Derivar deshace integrar. Si el límite de arriba es algo más complicado que x, hay que multiplicar por su derivada (regla de la cadena).",
   [
    "Reemplazá t por el límite de arriba (x²) en la función de adentro.",
    "Multiplicá por la derivada del límite (2x).",
    "Reemplazá x por el número que te dan."
   ]
  ],
  [
   "Te piden el área encerrada entre y = x² e y = kx.",
   "Las dos curvas se cruzan y encierran un espacio, como una hojita. El área es la de la curva de arriba menos la de abajo.",
   [
    "Encontrá los cruces: x² = kx da x = 0 y x = k.",
    "Entre ellos la recta está arriba.",
    "Integrá (kx − x²) de 0 a k.",
    "Da k³/6."
   ]
  ],
  [
   "Te piden una integral con los límites dados vuelta y multiplicada por un número.",
   "Si recorrés el camino al revés, el área cambia de signo. Los números multiplicando pueden salir afuera de la integral.",
   [
    "Dar vuelta los límites: cambia el signo.",
    "El número que multiplica sale afuera.",
    "Multiplicá el número, el signo y el valor que te dieron."
   ]
  ],
  [
   "Preguntas de teoría sobre integrales.",
   "Integrar es sumar muchísimos rectangulitos finitos para medir un área.",
   [
    "Toda función continua en [a, b] es integrable.",
    "Primer teorema fundamental: si F(x) = ∫ₐˣ f, entonces F′ = f.",
    "Una función impar en un intervalo simétrico integra 0."
   ]
  ]
 ],
 [
  [
   "Te piden la derivada de ln(ax + b) en un punto.",
   "La derivada de ln de algo es la derivada de ese algo dividida por el algo.",
   [
    "Derivada de adentro: a.",
    "Dividila por (ax + b).",
    "Reemplazá x y simplificá."
   ]
  ],
  [
   "Algo que se duplica cada cierto tiempo: ¿cuánto vale después de un rato?",
   "Es como una colonia de bacterias: cada tanto se duplica.",
   [
    "Contá cuántas veces se duplicó: tiempo total ÷ tiempo de duplicación.",
    "Multiplicá el valor inicial por 2 esa cantidad de veces.",
    "y = y₀ · 2^(número de duplicaciones)."
   ]
  ],
  [
   "Cuentas con logaritmos y exponenciales.",
   "ln y e son operaciones opuestas: una deshace a la otra, como atar y desatar.",
   [
    "e^(ln a) = a y ln(eᵃ) = a.",
    "ln a + ln b = ln(a·b).",
    "eᵃ · eᵇ = e^(a + b).",
    "ln(algo) = 0 quiere decir que ese algo vale 1."
   ]
  ],
  [
   "Te piden la solución de y′ = k·y con un valor inicial.",
   "Si algo crece en proporción a lo que ya tiene (como los ahorros con interés), la solución es una exponencial.",
   [
    "La forma siempre es y = C·e^(kx).",
    "C es el valor inicial y(0).",
    "Escribí y = y(0)·e^(kx)."
   ]
  ],
  [
   "Preguntas sobre derivadas de exponenciales y funciones hiperbólicas.",
   "Las hiperbólicas son primas de seno y coseno, armadas con eˣ.",
   [
    "(aˣ)′ = aˣ · ln a.",
    "(senh x)′ = cosh x y (cosh x)′ = senh x, sin signo menos.",
    "cosh²x − senh²x = 1."
   ]
  ]
 ],
 [
  [
   "Te piden partir una fracción complicada en dos fracciones simples.",
   "Es como separar una mezcla en sus dos ingredientes, cada uno con su propio denominador.",
   [
    "Escribí A/(x − a) + B/(x − b).",
    "Para A: tapá (x − a) en la fracción original y reemplazá x = a.",
    "Para B: tapá (x − b) y reemplazá x = b.",
    "Simplificá."
   ]
  ],
  [
   "Te piden una integral usando sustitución.",
   "Sustituir es ponerle un sobrenombre a algo complicado para que la cuenta sea más fácil.",
   [
    "Llamá u a lo de adentro: u = x² + c.",
    "Entonces du = 2x dx.",
    "Cambiá los límites: reemplazalos en u.",
    "Integrá u du = u²/2 y evaluá."
   ]
  ],
  [
   "Te piden una primitiva (por partes, sustitución o una conocida).",
   "Buscás la función que, al derivarla, te devuelve la que tenés. Siempre podés verificar derivando.",
   [
    "Si hay un producto como x·eˣ, usá partes: ∫u dv = uv − ∫v du.",
    "Si aparece algo y su derivada, usá sustitución.",
    "Truco: derivá cada opción y fijate cuál te devuelve la función."
   ]
  ],
  [
   "Te piden la primitiva de 1/((x − a)(x − b)).",
   "Primero la partís en dos fracciones simples. Cada una se integra con un logaritmo.",
   [
    "1/((x − a)(x − b)) = (1/(a − b))·[1/(x − a) − 1/(x − b)].",
    "∫1/(x − a) dx = ln|x − a|.",
    "Juntá: (1/(a − b))·ln|(x − a)/(x − b)|."
   ]
  ]
 ],
 [
  [
   "Te piden una integral con un límite infinito o con una función que explota.",
   "Es medir un área que sigue y sigue para siempre. A veces suma un número finito y a veces es infinita.",
   [
    "Integrá con un límite móvil t.",
    "Hacé tender t a ∞ (o a 0).",
    "Si da un número, converge; si no, diverge.",
    "Regla: ∫₁^∞ 1/xᵖ converge si p > 1; ∫₀¹ 1/xᵖ converge si p < 1."
   ]
  ],
  [
   "Te piden ∫₀^∞ e^(−kx) dx.",
   "e^(−kx) baja tan rápido que, aunque el área siga para siempre, suma un número finito.",
   [
    "Una primitiva es −e^(−kx)/k.",
    "En ∞ vale 0; en 0 vale −1/k.",
    "Resultado: 1/k."
   ]
  ],
  [
   "Preguntas de teoría sobre la convergencia de integrales impropias.",
   "Para saber si un área infinita es finita, la comparás con otra que ya conocés.",
   [
    "Comparación: si f ≤ g y la de g converge, la de f también.",
    "Cerca del infinito hace falta p > 1; cerca de 0, p < 1.",
    "Si se parece a 1/x, diverge."
   ]
  ]
 ],
 [
  [
   "Te piden el número que acompaña a xᵏ en el polinomio de Taylor de una función.",
   "Taylor es imitar una función complicada con un polinomio, como dibujar una curva con piezas de Lego.",
   [
    "El coeficiente es f⁽ᵏ⁾(0)/k! (la derivada k-ésima en 0, dividida por k!).",
    "eˣ: 1/k!. sen x: solo potencias impares, con signos alternados. cos x: solo pares.",
    "ln(1 + x): ±1/k. 1/(1 − x): siempre 1."
   ]
  ],
  [
   "En un punto todas las derivadas dan 0 hasta una: ¿hay máximo, mínimo o nada?",
   "Mirás la primera derivada que no es cero: su orden y su signo deciden.",
   [
    "Si su orden es par y es positiva: mínimo.",
    "Si su orden es par y es negativa: máximo.",
    "Si su orden es impar: ni máximo ni mínimo (como x³ en 0)."
   ]
  ],
  [
   "Te piden reescribir un polinomio alrededor de otro punto, en potencias de (x − a).",
   "Es mirar el mismo polinomio desde otro lugar: Taylor centrado en a.",
   [
    "Calculá p(a): es el número suelto.",
    "Calculá p′(a): es el que acompaña a (x − a).",
    "p″/2: es el que acompaña a (x − a)²."
   ]
  ],
  [
   "Preguntas sobre aproximar con Taylor y sobre el error.",
   "El polinomio imita bien a la función cerca del centro; el resto de Lagrange dice cuánto te equivocás.",
   [
    "Para multiplicar desarrollos, multiplicá y quedate con las potencias bajas.",
    "eˣ ≈ 1 + x + x²/2 sirve para aproximar.",
    "Resto de Lagrange: f⁽ⁿ⁺¹⁾(ξ)(x − a)ⁿ⁺¹/(n + 1)!."
   ]
  ]
 ],
 [
  [
   "Te piden la suma de una serie geométrica.",
   "Es sumar algo que se achica igual cada vez, como caminar la mitad de lo que falta una y otra vez: llegás a un número fijo.",
   [
    "Desde n = 0: suma = 1/(1 − r).",
    "Desde n = 1: suma = r/(1 − r).",
    "Solo funciona si |r| < 1."
   ]
  ],
  [
   "Te piden qué serie converge (o diverge) entre varias.",
   "Una serie converge si al sumar infinitos números el total se queda en un número fijo.",
   [
    "Si los términos no van a 0, diverge seguro.",
    "1/nᵖ converge solo si p > 1 (1/n diverge).",
    "Las geométricas con |r| < 1 convergen.",
    "Alternadas que bajan a 0 convergen (Leibniz)."
   ]
  ],
  [
   "Te piden el límite del cociente aₙ₊₁/aₙ (criterio del cociente).",
   "Comparás cada término con el anterior: si se achica en una proporción menor que 1, la suma no explota.",
   [
    "Escribí aₙ₊₁ / aₙ y simplificá.",
    "Calculá el límite.",
    "Menor que 1: converge. Mayor que 1: diverge. Igual a 1: no decide."
   ]
  ],
  [
   "Preguntas de teoría sobre series.",
   "Hay reglas rápidas para saber si una serie converge.",
   [
    "Si aₙ no tiende a 0, diverge.",
    "Absolutamente convergente implica convergente.",
    "Σ(−1)ⁿ/n converge, pero no absolutamente.",
    "Telescópica: los términos del medio se cancelan."
   ]
  ]
 ],
 [
  [
   "Te piden el radio de convergencia de una serie de potencias.",
   "El radio es hasta qué distancia del centro la serie funciona, como el alcance del wifi.",
   [
    "Calculá el límite de |aₙ₊₁/aₙ|.",
    "El radio es 1 dividido por ese límite.",
    "Si el límite es 0, el radio es ∞; si es ∞, el radio es 0."
   ]
  ],
  [
   "Te piden el intervalo donde converge una serie geométrica de potencias.",
   "Es una geométrica disfrazada: converge mientras la razón sea más chica que 1 en valor absoluto.",
   [
    "La razón es (x − a)/k.",
    "Converge si |x − a| < k.",
    "El intervalo es (a − k, a + k), sin incluir los bordes."
   ]
  ],
  [
   "Te piden la suma de Σ n/kⁿ.",
   "Sale derivando la serie geométrica. Te dan la fórmula: Σ n·xⁿ = x/(1 − x)².",
   [
    "Usá x = 1/k.",
    "Reemplazá en x/(1 − x)².",
    "Simplificá: da k/(k − 1)²."
   ]
  ],
  [
   "Te preguntan qué función famosa es una serie dada.",
   "Muchas funciones se pueden escribir como sumas infinitas de potencias.",
   [
    "Σ xⁿ/n! = eˣ.",
    "Con potencias impares, factoriales y signos alternados: sen x.",
    "Con potencias pares, factoriales y signos alternados: cos x.",
    "Σ xⁿ = 1/(1 − x). Signos alternados con 1/n: ln(1 + x). Impares sin factorial: arctg x."
   ]
  ]
 ]
]);
