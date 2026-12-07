// Cómo resolver cada tipo de problema de Análisis Matemático II.
FQ.metodos('analisis2', [
// 1 Integrales
[
 ['Buscá una primitiva término a término: ∫xⁿ dx = xⁿ⁺¹/(n + 1).', 'Regla de Barrow: ∫ₐᵇ f = F(b) − F(a).', 'Evaluá F en el límite de arriba y en el de abajo y restá (con cuidado si a es negativo).'],
 ['Si F(x) = ∫₀^g(x) f(t) dt, por el teorema fundamental y la cadena F′(x) = f(g(x))·g′(x).', 'Reemplazá t por g(x) en el integrando y multiplicá por g′(x).', 'Evaluá en el punto pedido.'],
 ['Igualá las dos curvas para hallar dónde se cortan: esos son los límites.', 'Fijate cuál está arriba en el medio (probá un punto).', 'Área = ∫ (arriba − abajo) dx entre los cortes.', 'Calculá con Barrow.'],
 ['Invertir los límites cambia el signo: ∫ᵇₐ f = −∫ₐᵇ f.', 'Las constantes salen afuera: ∫ k·f = k·∫ f.', 'Combiná las dos propiedades con el dato que te dan.'],
 ['Impar en intervalo simétrico [−a, a]: la integral da 0.', 'Toda función continua en [a, b] es integrable (acotada no alcanza).', 'Teorema fundamental: si F(x) = ∫ₐˣ f, entonces F′ = f.'],
],
// 2 Logaritmo y exponencial
[
 ['(ln u)′ = u′/u.', 'Identificá u (lo de adentro) y derivala.', 'Armá el cociente y reemplazá x.'],
 ['La solución de y′ = ky es exponencial: y = y₀·e^(kt).', 'Si se duplica cada T unidades, y(t) = y₀·2^(t/T).', 'Contá cuántas duplicaciones hay hasta t y multiplicá.'],
 ['ln u = 0 ⇔ u = 1; en general ln u = c ⇔ u = eᶜ.', 'e^(ln u) = u y ln(eᵘ) = u: se cancelan.', 'ln a + ln b = ln(ab) y eᵃ·eᵇ = eᵃ⁺ᵇ.', 'Si despejás x de un logaritmo, chequeá que lo de adentro quede positivo.'],
 ['Las soluciones de y′ = ky son y = C·e^(kx).', 'k es el número que multiplica a y en la ecuación.', 'C es el valor inicial y(0).'],
 ['(senh x)′ = cosh x y (cosh x)′ = senh x (sin signo menos).', '(aˣ)′ = aˣ·ln a, porque aˣ = e^(x ln a).', 'cosh²x − senh²x = 1.'],
],
// 3 Integración elemental
[
 ['Escribí N(x) = A(x − b) + B(x − a) multiplicando por el denominador.', 'Reemplazá x = a: se anula el término de B y despejás A.', 'Reemplazá x = b: se anula el de A y despejás B.'],
 ['Elegí u = lo de adentro, cuya derivada aparece afuera.', 'Calculá du = u′ dx y cambiá los límites: u(a) y u(b).', 'Integrá en u y evaluá con los límites nuevos.'],
 ['Producto de polinomio por eˣ o ln: por partes, ∫u dv = u·v − ∫v du.', 'Tomá como u lo que se simplifica al derivar (x o ln x).', 'tg x = sen x/cos x: sustitución u = cos x.', 'Verificá derivando la respuesta.'],
 ['Descomponé en fracciones simples: 1/((x − a)(x − b)) = c·[1/(x − a) − 1/(x − b)], con c = 1/(a − b).', 'Integrá cada término: ∫dx/(x − a) = ln|x − a|.', 'Juntá los logaritmos: ln|x − a| − ln|x − b| = ln|(x − a)/(x − b)|.'],
],
// 4 Integrales impropias
[
 ['Reemplazá el extremo problemático (∞, o el punto donde explota) por un límite.', 'Calculá la primitiva y tomá límite.', 'Si el límite es finito, converge a ese valor; si no, diverge.', 'Referencias: ∫₀¹ 1/xᵖ converge si p < 1; ∫₁^∞ 1/xᵖ si p > 1.'],
 ['Primitiva de e^(−kx): −e^(−kx)/k.', 'En ∞, e^(−kx) → 0. En 0 vale 1.', 'Resultado: 0 − (−1/k) = 1/k.'],
 ['∫₁^∞ 1/xᵖ converge si p > 1 (con p = 1 da ln x, que diverge).', '∫₀¹ 1/xᵖ converge si p < 1 (al revés).', 'Para otras funciones, comparalas con 1/xᵖ: si el cociente tiende a un número no nulo, se comportan igual.'],
],
// 5 Polinomios de Taylor
[
 ['El coeficiente de xᵏ en Taylor alrededor de 0 es f⁽ᵏ⁾(0)/k!.', 'Derivá k veces y evaluá en 0.', 'Dividí por k!. (Para eˣ todas las derivadas valen 1, así que es 1/k!.)'],
 ['Buscá la primera derivada que no se anula en c y fijate su orden n.', 'Si n es impar, no hay extremo (como x³ en 0).', 'Si n es par: mínimo si esa derivada es > 0, máximo si es < 0.'],
 ['Escribir en potencias de (x − a) es hacer el Taylor en a.', 'Calculá p(a), p′(a) y p″(a)/2.', 'p(x) = p(a) + p′(a)(x − a) + (p″(a)/2)(x − a)². (Para a = −1 es (x + 1).)'],
 ['Resto de Lagrange: Rₙ = f⁽ⁿ⁺¹⁾(ξ)(x − a)ⁿ⁺¹/(n + 1)!; sirve para acotar el error.', 'Para un producto, multiplicá los desarrollos conocidos y quedate hasta el orden pedido.', 'Para aproximar, reemplazá x en el polinomio: e^0,1 ≈ 1 + 0,1 + 0,01/2.'],
],
// 6 Series numéricas
[
 ['Geométrica: Σ rⁿ converge si |r| < 1.', 'Desde n = 0 suma 1/(1 − r); desde n = 1 suma r/(1 − r).', 'Reemplazá r y simplificá.'],
 ['Primero: si el término general no tiende a 0, diverge.', 'Compará con Σ 1/nᵖ: converge si p > 1 y diverge si p ≤ 1 (Σ 1/n, Σ 1/√n, Σ 1/ln n divergen).', 'Con factoriales o potencias n-ésimas, usá el criterio del cociente.', 'Alternadas decrecientes a 0: convergen por Leibniz.'],
 ['Calculá aₙ₊₁/aₙ y simplificá (n!/(n + 1)! = 1/(n + 1), 2ⁿ/2ⁿ⁺¹ = 1/2).', 'Tomá límite: L.', 'L < 1 converge, L > 1 diverge, L = 1 no decide.'],
 ['Si aₙ no tiende a 0, la serie diverge (al revés no vale).', 'Convergencia absoluta implica convergencia.', 'Telescópicas: separá en 1/n − 1/(n + 1); las sumas parciales se cancelan y queda 1 − 1/(N + 1).'],
],
// 7 Series de potencias
[
 ['Radio: R = 1/lim |aₙ₊₁/aₙ| usando los coeficientes aₙ (sin el xⁿ).', 'Con aₙ = 1/cⁿ queda R = c; con aₙ = cⁿ queda R = 1/c.', 'Los factores como n o 1/n no cambian el radio.'],
 ['Σ ((x − a)/c)ⁿ es geométrica: converge si |x − a| < c.', 'Eso es el intervalo (a − c, a + c). Ojo: (x + 3) quiere decir a = −3.', 'En los extremos el término vale ±1, no tiende a 0, y no converge.'],
 ['Partí de Σ xⁿ = 1/(1 − x).', 'Derivá y multiplicá por x: Σ n xⁿ = x/(1 − x)².', 'Reemplazá x por el valor que te dan (con |x| < 1).'],
 ['Recordá las series básicas: 1/(1 − x) = Σ xⁿ y eˣ = Σ xⁿ/n!.', 'ln(1 + x) = Σ (−1)ⁿ⁺¹ xⁿ/n, desde n = 1.', 'arctg x = Σ (−1)ⁿ x²ⁿ⁺¹/(2n + 1). Comparalas término a término.'],
],
]);
