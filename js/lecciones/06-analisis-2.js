// Lecciones de Análisis Matemático II: una por región, se muestran antes de los ejercicios.
// [qué estamos viendo, "Imaginalo así", [lo que tenés que saber]]
FQ.lecciones('analisis2', [
 // 1 Integrales
 ['La integral es lo contrario de la derivada y también mide el área debajo de una curva. Vamos a calcular integrales de polinomios, áreas entre curvas y usar el teorema fundamental.',
  'Si la derivada es el velocímetro, la integral es el cuentakilómetros: suma toda la velocidad a lo largo del tiempo y te dice cuánto recorriste.',
  ['<b>Primitiva de xⁿ:</b> xⁿ⁺¹/(n + 1). Sumás 1 al exponente y dividís por el nuevo exponente.',
   '<b>Regla de Barrow:</b> ∫ₐᵇ f = F(b) − F(a), donde F es una primitiva de f.',
   '<b>Área entre dos curvas:</b> integrás (la de arriba − la de abajo) entre los puntos donde se cruzan.',
   '<b>Teorema fundamental:</b> la derivada de ∫ₐ^g(x) f(t) dt es f(g(x))·g′(x).',
   '<b>Propiedades:</b> dar vuelta los límites cambia el signo; las constantes salen afuera.']],
 // 2 Logaritmo y exponencial
 ['El logaritmo y la exponencial son funciones inversas entre sí. La exponencial describe cosas que crecen multiplicándose, como bacterias o plata con interés.',
  'Si una población se duplica cada día, no crece de a 10: crece 1, 2, 4, 8, 16… Eso es crecimiento exponencial. El logaritmo responde la pregunta al revés: "¿cuántos días tardó en llegar a 16?".',
  ['<b>Reglas:</b> ln(ab) = ln a + ln b, ln(aᵏ) = k·ln a, e^(ln x) = x.',
   '<b>Derivadas:</b> (eˣ)′ = eˣ; (ln x)′ = 1/x; con la cadena, (ln(ax + b))′ = a/(ax + b).',
   '<b>Duplicación:</b> si se duplica cada T, después de un tiempo t vale y₀·2^(t/T).',
   '<b>y′ = k·y:</b> la solución es y = y₀·e^(kt).',
   '<b>Hiperbólicas:</b> (senh x)′ = cosh x y (cosh x)′ = senh x.']],
 // 3 Integración elemental
 ['No todas las integrales salen a ojo. Hay técnicas para transformarlas en otras más fáciles: sustitución, partes y fracciones simples.',
  'Es como desarmar un mueble difícil de mover: lo separás en piezas más chicas (fracciones simples) o lo rotás para que pase por la puerta (sustitución).',
  ['<b>Sustitución:</b> si ves una función y su derivada, llamás u a la de adentro. ∫ 2x·cos(x²) dx = sen(x²) + C.',
   '<b>Partes:</b> ∫ u dv = u·v − ∫ v du. Elegí como u lo que se simplifica al derivar.',
   '<b>Fracciones simples:</b> 1/((x − a)(x − b)) = A/(x − a) + B/(x − b). Encontrás A y B y cada parte integra como un logaritmo.',
   '<b>Siempre</b> podés verificar derivando tu resultado.']],
 // 4 Integrales impropias
 ['Una integral impropia es una integral con un límite infinito o con una función que explota en algún punto. Se calcula como un límite y puede dar un número (converge) o no (diverge).',
  'Es como llenar un tobogán infinito con arena. A veces el tobogán se hace tan finito que con una cantidad fija de arena alcanza (converge); otras veces no alcanza nunca (diverge).',
  ['<b>Cómo se calcula:</b> cambiás el ∞ por una letra b, integrás y después hacés b → ∞.',
   '<b>∫₀^∞ e^(−kx) dx = 1/k</b> si k > 0.',
   '<b>Criterio p:</b> ∫₁^∞ 1/xᵖ dx converge solo si p > 1.',
   '<b>Comparación:</b> si tu función es más chica que una que converge, la tuya también converge.']],
 // 5 Polinomios de Taylor
 ['El polinomio de Taylor aproxima una función complicada con un polinomio, que es fácil de calcular. Cuantos más términos, mejor la aproximación cerca del punto.',
  'Es como copiar un dibujo con piezas de Lego: primero ponés una pieza (el valor), después la inclinás (la derivada), después la curvás (la derivada segunda)… y cada vez se parece más.',
  ['<b>Coeficiente de xᵏ</b> (alrededor de 0): f⁽ᵏ⁾(0)/k!.',
   '<b>Los famosos:</b> eˣ = 1 + x + x²/2! + …; sen x = x − x³/3! + …; cos x = 1 − x²/2! + …',
   '<b>Máximos y mínimos:</b> si las derivadas dan 0 hasta la n-ésima, mirás la primera que no es 0: si su orden es par hay extremo; si es impar, no.',
   '<b>Error:</b> es más chico cuanto más cerca estás del punto y cuantos más términos usás.']],
 // 6 Series numéricas
 ['Una serie es una suma de infinitos números. A veces esa suma da un número finito (converge) y a veces crece sin parar (diverge). Vamos a aprender a distinguirlas.',
  'Si comés media torta, después un cuarto, después un octavo, y así para siempre, nunca comés más de una torta entera: ½ + ¼ + ⅛ + … = 1.',
  ['<b>Geométrica:</b> a + ar + ar² + … = a/(1 − r) si |r| < 1.',
   '<b>Si los términos no van a 0,</b> la serie diverge seguro.',
   '<b>Armónica:</b> 1 + ½ + ⅓ + … diverge, aunque los términos vayan a 0.',
   '<b>Criterio del cociente:</b> si aₙ₊₁/aₙ → L < 1 converge; si L > 1 diverge.',
   '<b>Criterio p:</b> Σ 1/nᵖ converge solo si p > 1.']],
 // 7 Series de potencias
 ['Una serie de potencias es como un polinomio infinito: Σ cₙ·xⁿ. Converge solo para algunos x, y dentro de esa zona se comporta como una función normal.',
  'Es un polinomio que nunca termina. Para algunos valores de x la suma se queda tranquila y da un número; para otros se descontrola. El radio de convergencia marca la frontera.',
  ['<b>Radio de convergencia:</b> sale del criterio del cociente o de la raíz aplicado a los coeficientes.',
   '<b>Geométrica:</b> Σ xⁿ = 1/(1 − x) para |x| < 1.',
   '<b>Derivar e integrar</b> término a término no cambia el radio.',
   '<b>Funciones famosas:</b> Σ xⁿ/n! = eˣ; Σ (−1)ⁿ x²ⁿ⁺¹/(2n + 1)! = sen x.']],
]);
