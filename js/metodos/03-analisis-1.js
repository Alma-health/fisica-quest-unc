// Cómo resolver cada tipo de problema de Análisis Matemático I.
FQ.metodos('analisis1', [
// 1 Números reales
[
 ['Escribí |x − a| < r, con a el centro: |x + 6| = |x − (−6)|.', 'Eso quiere decir a − r < x < a + r.', 'Abierto si la desigualdad es estricta, cerrado si es ≤.'],
 ['Pasá todo a un lado y factorizá: (x − r₁)(x − r₂).', 'Si el coeficiente principal es positivo, el producto es negativo entre las raíces y positivo afuera.', '< 0 → (r₁, r₂). > 0 → (−∞, r₁) ∪ (r₂, +∞).', 'Con ≤ o ≥ las raíces entran (corchetes).'],
 ['Escribí varios elementos del conjunto o dibujalo en la recta.', 'Buscá la menor cota superior: el valor al que se acercan por arriba, aunque no se alcance.', 'Si ese valor pertenece al conjunto, además es el máximo.', 'Con el ínfimo, lo mismo por abajo.'],
 ['Completitud: todo conjunto no vacío y acotado superiormente tiene supremo en ℝ.', 'Arquimediana: ℕ no está acotado; para todo x existe n > x (de ahí 1/n → 0).', 'Caracterización del supremo: s − ε ya no es cota, así que hay un a ∈ A con a > s − ε.'],
],
// 2 Funciones
[
 ['(f ∘ g)(a) = f(g(a)): primero se aplica g, la de la derecha.', 'Calculá g(a).', 'Usá ese resultado como entrada de f.'],
 ['Escribí y = f(x).', 'Despejá x en función de y.', 'Cambiá el nombre de las variables: f⁻¹(x).', 'Verificá: f(f⁻¹(x)) tiene que dar x.'],
 ['Raíz cuadrada: lo de adentro ≥ 0. Si la raíz está en un denominador, > 0.', 'Resolvé la inecuación: x² ≤ c² da [−c, c]; x² ≥ c² da (−∞, −c] ∪ [c, +∞).', 'Escribí el dominio como intervalo o unión de intervalos.'],
 ['Calculá f(−x) reemplazando cada x por −x.', 'Si da f(x), es par (simétrica respecto del eje y).', 'Si da −f(x), es impar (simétrica respecto del origen).', 'Si no da ninguna, no es ni par ni impar. Atajos: par·par = par, impar·impar = par, par·impar = impar.'],
 ['Pasá el ángulo a grados: π = 180°.', 'Ubicá el cuadrante y su ángulo de referencia (30°, 45°, 60°).', 'Usá los valores conocidos y el signo del cuadrante: el punto es (cos, sen).'],
],
// 3 Sucesiones
[
 ['Compará el grado del numerador y del denominador.', 'Si el de abajo es mayor, tiende a 0. Si son iguales, al cociente de los coeficientes principales.', 'Si el de arriba es mayor, tiende a ±∞: el signo lo da el cociente de los coeficientes principales.', 'Para justificarlo, dividí todo por la mayor potencia de n del denominador.'],
 ['Sucesión geométrica rⁿ: mirá |r|.', '|r| < 1 → tiende a 0 (aunque alterne el signo).', 'r > 1 → +∞. r = 1 → 1.', 'r ≤ −1 → oscila y no tiene límite.'],
 ['Llevalo a la forma (1 + x/n)ⁿ.', 'Usá el límite notable (1 + x/n)ⁿ → eˣ.', 'Si es (1 − a/n)ⁿ, x = −a y da e⁻ᵃ.'],
 ['Si la sucesión converge a L, tomá límite a los dos lados de la recurrencia.', 'Te queda una ecuación en L (por ejemplo L = √(c + L), o sea L² − L − c = 0).', 'Resolvela y descartá las raíces imposibles (negativas, si los términos son positivos).'],
 ['(cero)·(acotada) → 0, porque |aₙbₙ| ≤ K|aₙ|.', 'Bolzano-Weierstrass: toda sucesión acotada tiene una subsucesión convergente.', 'Monótona y acotada ⇒ converge (al supremo si crece, al ínfimo si decrece).'],
],
// 4 Límites de funciones
[
 ['Reemplazá: si da 0/0, hay un factor (x − a) escondido arriba y abajo.', 'Factorizá el numerador (Ruffini con a o buscando raíces).', 'Simplificá el factor (x − a).', 'Ahora reemplazá x = a en lo que quedó.'],
 ['Usá el límite notable sen u / u → 1 cuando u → 0.', 'Multiplicá y dividí para armar sen(kx)/(kx): sen(kx)/x = k·sen(kx)/(kx).', 'Si hay senos arriba y abajo, armá un cociente notable con cada uno.', 'El resultado es el cociente de las constantes.'],
 ['Si aparece √(algo) − número y da 0/0, multiplicá y dividí por el conjugado.', 'Arriba queda una diferencia de cuadrados: (√(x + c) − √c)(√(x + c) + √c) = x.', 'Simplificá la x y reemplazá.'],
 ['Asíntota vertical: valores donde el denominador es 0 y el numerador no.', 'Asíntota horizontal: límite cuando x → ±∞.', 'Con igual grado arriba y abajo, y = cociente de los coeficientes principales; si abajo es mayor, y = 0.'],
 ['Mirá el signo del denominador cuando x se acerca por ese lado: por izquierda x < a, así que x − a < 0.', 'Número positivo / (algo que tiende a 0 con signo) → ±∞ con ese signo.', 'Si los laterales no coinciden, el límite sin lateral no existe.'],
 ['(1 + 1/x)ˣ → e cuando x → ∞ (no es 1).', '(1 − cos x)/x² → 1/2: multiplicá por (1 + cos x) y usá sen²x.', 'sen x / x → 0 cuando x → ∞ (acotada / infinito). Solo da 1 cuando x → 0.'],
],
// 5 Funciones continuas
[
 ['En el punto de corte, calculá el valor de cada tramo.', 'Para que sea continua, los dos tienen que coincidir.', 'Igualá y despejá k.'],
 ['Para x ≠ a, factorizá y simplificá la expresión.', 'Calculá el límite cuando x → a en lo simplificado.', 'f es continua si f(a) = ese límite: ese es k.'],
 ['Bolzano: si f es continua en [a, b] y f(a), f(b) tienen signos distintos, hay una raíz en (a, b).', 'Evaluá f en enteros consecutivos hasta que cambie el signo.', 'El intervalo es el de ese cambio de signo.'],
 ['Valores intermedios: continua en [a, b] ⇒ toma todos los valores entre f(a) y f(b).', 'Weierstrass: continua en un cerrado y acotado ⇒ alcanza máximo y mínimo.', 'Para ver si es continua en ℝ, buscá puntos donde no está definida o donde salta.'],
],
// 6 Derivadas
[
 ['Derivá término a término: (xⁿ)′ = n·xⁿ⁻¹.', 'Las constantes multiplicativas quedan y los términos constantes desaparecen.', 'Reemplazá x por el valor pedido en f′.'],
 ['Regla de la cadena: [g(x)ⁿ]′ = n·g(x)ⁿ⁻¹·g′(x).', 'No te olvides de multiplicar por la derivada de lo de adentro (el coeficiente de x).', 'Reemplazá el valor de x y calculá.'],
 ['Regla del cociente: (u/v)′ = (u′·v − u·v′)/v².', 'Escribí u, v, u′ y v′ por separado.', 'Simplificá el numerador y reemplazá x.'],
 ['La pendiente de la tangente en x = a es m = f′(a).', 'El punto de tangencia es (a, f(a)).', 'Ecuación: y = m(x − a) + f(a). Distribuí y llevala a y = mx + b.'],
 ['(sen x)′ = cos x y (cos x)′ = −sen x (ojo con el signo).', '(tg x)′ = 1/cos²x = 1 + tg²x.', '(arctg x)′ = 1/(1 + x²), (eˣ)′ = eˣ y (ln x)′ = 1/x.'],
],
// 7 Significado de la derivada
[
 ['f crece donde f′ > 0 y decrece donde f′ < 0.', 'Hallá las raíces de f′ y armá una tabla de signos.', 'Con f′ = (x − a)(x − b) y a < b: negativa entre a y b, positiva afuera.'],
 ['Comprobá que sea 0/0 (o ∞/∞).', 'Derivá numerador y denominador por separado (no es la regla del cociente).', 'Si sigue dando 0/0, volvé a derivar.', 'Reemplazá cuando ya no sea indeterminado.'],
 ['Calculá la pendiente media: (f(b) − f(a))/(b − a).', 'Igualala a f′(c).', 'Despejá c y verificá que esté en (a, b).'],
 ['Calculá f″.', 'Buscá dónde f″ = 0.', 'Hay inflexión si f″ cambia de signo ahí (cambia la concavidad).'],
 ['Calculá f′ y sus raíces (puntos críticos).', 'Quedate con los críticos que están dentro del intervalo.', 'Evaluá f en esos críticos y en los extremos a y b.', 'El mayor valor es el máximo absoluto; el menor, el mínimo.'],
 ['Rolle: continua en [a, b], derivable en (a, b) y f(a) = f(b) ⇒ hay c con f′(c) = 0.', 'f′(c) = 0 da un punto crítico, pero no siempre un extremo (x³ en 0).', 'f″ > 0: convexa (forma de ∪); f″ < 0: cóncava (forma de ∩).'],
],
]);
