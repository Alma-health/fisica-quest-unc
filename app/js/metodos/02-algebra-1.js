// Cómo resolver cada tipo de problema de Álgebra I.
FQ.metodos('algebra1', [
// 1 Conjuntos, relaciones y funciones
[
 ['Recorré los elementos de A y de B uno por uno.', 'A ∪ B: los que están en alguno. A ∩ B: los que están en los dos.', 'A − B: los de A que no están en B. A △ B: los que están en uno solo, (A − B) ∪ (B − A).', 'Escribí el resultado sin repetir elementos.'],
 ['Producto cartesiano: cada par (a, b) elige a en A y b en B, así que |A × B| = |A|·|B|.', 'Partes: cada elemento de A está o no está en un subconjunto (2 opciones por elemento), así que |P(A)| = 2^|A|.', 'Reemplazá los cardinales y calculá.'],
 ['Reflexiva: fijate que estén (1, 1), (2, 2) y (3, 3). Si falta uno, no es reflexiva.', 'Simétrica: por cada (a, b) tiene que estar (b, a).', 'Transitiva: por cada (a, b) y (b, c) tiene que estar (a, c). Revisá todas las cadenas.', 'Compará con las afirmaciones y elegí la verdadera.'],
],
// 2 Números reales
[
 ['Mirá qué operación aparece (suma, producto u orden).', 'Cambiar el orden: conmutatividad. Cambiar los paréntesis: asociatividad. Repartir un producto sobre una suma: distributividad.', 'Algo que no cambia nada (0 o 1): neutro. Algo que da 0 o 1: inverso.', 'Si habla de < : compatibilidad del orden con la suma o el producto, o transitividad.'],
 ['|x − a| < r quiere decir que x está a distancia menor que r de a.', 'Eso es a − r < x < a + r. Ojo: |x + 2| = |x − (−2)|, así que a = −2.', 'Con < el intervalo es abierto; con ≤, cerrado. Con > es el complemento: dos semirrectas.'],
 ['Pasá el término independiente al otro lado cambiándole el signo.', 'Dividí por el coeficiente de x.', 'Si ese coeficiente es negativo, la desigualdad se da vuelta (< pasa a >).', 'Verificá con un valor de la solución.'],
],
// 3 Enteros e inducción
[
 ['Usá la fórmula de Gauss: 1 + 2 + … + n = n(n + 1)/2.', 'Identificá n (el último sumando).', 'Reemplazá y calculá.'],
 ['La suma de los primeros n impares es n².', 'Encontrá n: el último impar es 2n − 1, así que n = (último + 1)/2.', 'Calculá n².'],
 ['1 + 2 + 4 + … + 2ⁿ⁻¹ = 2ⁿ − 1 (suma geométrica de razón 2).', 'Contá cuántos sumandos hay: si el último es 2ᵏ, hay n = k + 1.', 'Calculá 2ⁿ − 1.'],
 ['Escribí los términos iniciales que te dan.', 'Aplicá la regla para obtener el siguiente, uno por uno.', 'Seguí hasta el término pedido, anotando cada valor para no perderte.'],
 ['Inducción: caso base P(1) y paso inductivo P(k) ⇒ P(k + 1).', 'Inducción fuerte: en el paso suponés P(1), …, P(k) a la vez.', 'Buena ordenación: todo subconjunto no vacío de ℕ tiene mínimo (en ℤ no vale).'],
],
// 4 Divisibilidad
[
 ['Buscá el mayor múltiplo de b que no se pase de a: q = parte entera de a/b.', 'El resto es r = a − b·q.', 'Chequeá 0 ≤ r < |b|. Si a es negativo, bajá q uno más para que r no quede negativo.'],
 ['Algoritmo de Euclides: dividí el mayor por el menor y quedate con el resto.', 'Repetí dividiendo el divisor anterior por ese resto.', 'Cuando el resto da 0, el mcd es el último resto no nulo.'],
 ['Calculá primero mcd(a, b) con Euclides.', 'Usá mcm(a, b) = a·b / mcd(a, b).', 'Simplificá dividiendo antes de multiplicar para que la cuenta sea más corta.'],
 ['Factorizá el número en primos: n = p^a · q^b · …', 'Cada divisor elige un exponente de 0 a a para p, de 0 a b para q, etc.', 'La cantidad de divisores es (a + 1)(b + 1)…'],
 ['Hacé Euclides anotando cada división: a = b·q + r.', 'Despejá los restos: r = a − b·q.', 'Arrancá del mcd y reemplazá hacia atrás hasta escribirlo como s·a + t·b.', 'Verificá la cuenta. (También sirve probar valores chicos de s y t.)'],
 ['Para ver si n es primo, alcanza con probar los primos p ≤ √n.', 'Usá criterios rápidos: 2 (par), 3 (suma de cifras), 5 (termina en 0 o 5), 11 (suma alternada).', 'Si ninguno divide, es primo. Los que caen suelen ser productos de dos primos como 7·23.'],
],
// 5 Aritmética modular
[
 ['Si p es primo y no divide a a, Fermat dice a^(p−1) ≡ 1 (mod p).', 'Dividí el exponente por p − 1: n = (p − 1)·q + r.', 'Entonces aⁿ ≡ a^r (mod p): calculá esa potencia chica y reducí.'],
 ['Si mcd(a, m) = 1, la ecuación ax ≡ b (mod m) tiene una sola solución.', 'Probá x = 0, 1, 2, … hasta que a·x deje resto b, o buscá el inverso de a módulo m.', 'Verificá que a·x − b sea múltiplo de m.'],
 ['Si p es primo, φ(p) = p − 1.', 'Si n = pᵏ, φ(n) = pᵏ − pᵏ⁻¹.', 'Si n = a·b con a y b coprimos, φ(n) = φ(a)·φ(b).'],
 ['La última cifra es el resto módulo 10.', 'Calculá las últimas cifras de a¹, a², a³, … hasta que se repitan (ciclo de largo 1, 2 o 4).', 'Dividí el exponente por el largo del ciclo y usá el resto para elegir la cifra.'],
 ['Listá los números que cumplen la congruencia con el módulo más grande: r, r + m, r + 2m, …', 'Quedate con el primero que también cumple la otra congruencia.', 'Como los módulos son coprimos, la solución es única módulo su producto.'],
 ['Teorema de Wilson: si p es primo, (p − 1)! ≡ −1 (mod p).', 'Como resto entre 0 y p − 1, −1 es p − 1.'],
 ['Como 10 ≡ 1 (mod 9), un número es congruente a la suma de sus cifras.', 'Sumá las cifras (y si da grande, volvé a sumar).', 'El resto es esa suma módulo 9. (Para 3 vale lo mismo; para 11 se usa la suma alternada.)'],
],
// 6 Números complejos
[
 ['Distribuí como con polinomios: (a + bi)(c + di) = ac + adi + bci + bd·i².', 'Usá i² = −1: la parte real es ac − bd.', 'La parte imaginaria es ad + bc.', 'Cuidado con los signos negativos.'],
 ['El módulo es la distancia al origen: |a + bi| = √(a² + b²).', 'Elevá al cuadrado parte real e imaginaria (los signos no importan).', 'Sumá y sacá la raíz.'],
 ['Las potencias de i se repiten cada 4: i¹ = i, i² = −1, i³ = −i, i⁴ = 1.', 'Dividí el exponente por 4 y mirá el resto.', 'iⁿ = i^resto (con i⁰ = 1).'],
 ['Ubicá z en el plano: el signo de la parte real e imaginaria te dice el cuadrante.', 'Calculá el ángulo de referencia con tg θ = |b|/|a| (1 → π/4, 1/√3 → π/6, √3 → π/3).', 'Ajustalo al cuadrante: II → π − θ, III → π + θ, IV → 2π − θ.'],
 ['Pasá z a forma polar: módulo r y argumento θ.', 'De Moivre: zⁿ = rⁿ(cos nθ + i sen nθ).', 'Calculá cos nθ y sen nθ y volvé a forma binómica.'],
 ['zⁿ = 1 tiene exactamente n soluciones complejas distintas: las raíces n-ésimas de la unidad.', 'Son los vértices de un polígono regular de n lados centrado en 0.', 'Por simetría (o porque el coeficiente de zⁿ⁻¹ en zⁿ − 1 es 0), su suma es 0 si n > 1.'],
],
// 7 Combinatoria
[
 ['¿Importa el orden? En una comisión, no: es una combinación.', 'C(n, k) = n! / (k!·(n − k)!).', 'Simplificá antes de multiplicar: C(7, 4) = 7·6·5/(3·2·1).'],
 ['Contá las letras: n en total.', 'Anotá cuántas veces se repite cada letra.', 'Permutaciones con repetición: n! dividido por el factorial de cada repetición.'],
 ['Binomio de Newton: (a + b)ⁿ = Σ C(n, k)·aᵏ·bⁿ⁻ᵏ.', 'Elegí k para que la potencia de x sea la pedida.', 'Multiplicá C(n, k) por los coeficientes de a y b elevados a sus potencias.'],
 ['Principio del palomar: pensá el peor caso.', 'Con k medias de cada uno de los m colores todavía no tenés k + 1 iguales: son m·k medias.', 'Una más obliga a repetir: la respuesta es m·k + 1.'],
 ['Funciones de A (k elementos) en B (n elementos): cada elemento elige imagen libremente, nᵏ.', 'Inyectivas: las imágenes no se repiten, n·(n − 1)·…·(n − k + 1) = n!/(n − k)!.', 'Si k > n no hay inyectivas.'],
],
]);
