// Cómo resolver cada tipo de problema del Curso de Nivelación.
// Misma forma que G: una lista por región y, dentro, una lista de pasos por generador.
FQ.metodos('nivelacion', [
// 1 Números y operaciones
[
 ['Buscá un denominador común: el producto de los dos (o mejor, su mínimo común múltiplo).', 'Multiplicá cada numerador por lo que le falta a su denominador para llegar al común: a/b + c/d = (a·d + c·b)/(b·d).', 'Sumá los numeradores y dejá el denominador común.', 'Simplificá dividiendo numerador y denominador por su máximo común divisor.'],
 ['Fijate que todas las potencias tengan la misma base.', 'Al multiplicar, sumá los exponentes: aᵐ·aⁿ = aᵐ⁺ⁿ.', 'Al dividir, restá el exponente del denominador: aᵐ/aⁿ = aᵐ⁻ⁿ.', 'Dejá la base y escribí el exponente final.'],
 ['Probá escribir cada número como cociente de enteros p/q.', 'Las raíces exactas (√16, √(9/4)) y los decimales finitos o periódicos son racionales.', 'π, e y las raíces de números que no son cuadrados perfectos (√2, √3) no se pueden escribir así: son irracionales.'],
 ['Descomponé el número de adentro como (cuadrado perfecto)·(resto): 12 = 4·3, 50 = 25·2.', 'Usá √(a·b) = √a·√b.', 'Sacá afuera la raíz del cuadrado perfecto y dejá adentro el resto: √(4·3) = 2√3.'],
 ['Resolvé primero lo que está entre paréntesis.', 'Después las potencias y raíces.', 'Después productos y cocientes, de izquierda a derecha.', 'Al final sumas y restas, cuidando los signos.'],
],
// 2 Polinomios
[
 ['Teorema del resto: el resto de dividir P(x) por (x − a) es P(a).', 'Identificá a: en (x − 2) es 2; en (x + 3) es −3.', 'Reemplazá x por a en P y hacé la cuenta con cuidado de los signos.'],
 ['Escribí los coeficientes de P ordenados de mayor a menor grado, poniendo 0 en los términos que faltan.', 'Usá Ruffini con a (para x + 2, a = −2).', 'Bajá el primer coeficiente; multiplicalo por a y sumalo al siguiente; repetí hasta el final.', 'Los números de la fila de abajo (menos el último) son el cociente, que tiene un grado menos; el último es el resto.'],
 ['P es divisible por (x − a) cuando el resto es 0, o sea P(a) = 0.', 'Reemplazá x por a: te queda una ecuación lineal en k.', 'Despejá k.'],
 ['Para x² + bx + c, buscá dos números r y s con r·s = c y r + s = −b: son las raíces.', 'Empezá probando los divisores de c, con el signo que corresponda.', 'Escribí P = (x − r)(x − s) y verificá multiplicando.'],
 ['Grado de la suma: si los grados son distintos manda el mayor; si son iguales puede bajar (los términos principales se cancelan).', 'Grado del producto: se suman los grados.', 'Grado de la potencia Pⁿ: n veces el grado de P.'],
],
// 3 Ecuaciones y sistemas
[
 ['Pasá al otro lado el número que suma o resta (cambiando su signo).', 'Dividí los dos lados por el número que multiplica al paréntesis.', 'Despejá x pasando el número que queda junto a ella.', 'Verificá reemplazando en la ecuación original.'],
 ['Elegí una ecuación y despejá una incógnita (la que tenga coeficiente 1 o −1 es más cómoda).', 'Reemplazala en la otra ecuación: queda una ecuación con una sola incógnita.', 'Resolvé y volvé a reemplazar para hallar la otra.', 'Verificá el par en las dos ecuaciones. También podés sumar las ecuaciones multiplicadas para eliminar una incógnita.'],
 ['Compará los coeficientes: ¿es la segunda ecuación un múltiplo de la primera en x e y?', 'Si x e y no son proporcionales, las rectas se cortan: compatible determinado.', 'Si x, y y el término independiente son proporcionales, es la misma recta: compatible indeterminado.', 'Si x e y son proporcionales pero el término independiente no, son paralelas: incompatible.'],
 ['Poné nombre a las incógnitas: c conejos y g gallinas.', 'Cabezas: c + g = total. Patas: 4c + 2g = patas.', 'Restá a la segunda el doble de la primera: 2c = patas − 2·cabezas.', 'Despejá c y verificá que g = cabezas − c sea un entero positivo.'],
],
// 4 Cuadráticas y fraccionarias
[
 ['Identificá a, b y c en ax² + bx + c = 0 (con su signo).', 'Calculá el discriminante Δ = b² − 4ac.', 'Δ > 0: dos raíces reales distintas. Δ = 0: una raíz doble. Δ < 0: ninguna raíz real.'],
 ['Identificá a, b y c.', 'Usá la resolvente: x = (−b ± √(b² − 4ac)) / (2a).', 'Si a = 1, también podés buscar dos números que multiplicados den c y sumados den −b.', 'Verificá reemplazando cada raíz.'],
 ['Para ax² + bx + c = 0 no hace falta encontrar las raíces.', 'Suma de las raíces: x₁ + x₂ = −b/a.', 'Producto de las raíces: x₁·x₂ = c/a.'],
 ['Anotá qué valor anula el denominador: ese x no puede ser solución.', 'Multiplicá los dos lados por el denominador para sacarlo.', 'Resolvé la ecuación lineal que queda.', 'Chequeá que la solución no sea el valor prohibido.'],
 ['Es bicuadrada: cambiá t = x², así x⁴ = t².', 'Resolvé la cuadrática en t.', 'Volvé a x: de cada t ≥ 0 salen x = ±√t (si t < 0 no hay raíces reales).', 'Elegí la que pide el enunciado (la mayor, la menor…).'],
],
// 5 Lógica y conjuntos
[
 ['Reemplazá p y q por V o F en cada opción.', '¬ cambia el valor. ∧ es V solo si las dos son V. ∨ es F solo si las dos son F.', 'p ⇒ q es F solo cuando p es V y q es F. p ⇔ q es V cuando tienen el mismo valor.', 'Calculá de adentro hacia afuera y quedate con la que da V.'],
 ['De Morgan: ¬(p ∨ q) ≡ ¬p ∧ ¬q y ¬(p ∧ q) ≡ ¬p ∨ ¬q.', 'Negar cuantificadores: ¬(∀x, P(x)) ≡ ∃x, ¬P(x) y ¬(∃x, P(x)) ≡ ∀x, ¬P(x).', 'p ⇒ q es equivalente a su contrarrecíproca ¬q ⇒ ¬p (no a la recíproca ni a la contraria).'],
 ['Recorré U elemento por elemento y preguntá si está en A y si está en B.', 'A ∪ B: en A o en B. A ∩ B: en los dos. A − B: en A pero no en B.', 'Complemento Aᶜ: los de U que no están en A.', 'Escribí el resultado ordenado y sin repetir.'],
 ['Reemplazá las coordenadas (x, y) de cada punto en cada condición.', 'Un punto pertenece si cumple todas las condiciones a la vez ("y").', 'Cuidado con < y ≤: el borde entra solo con ≤ o ≥.'],
],
// 6 Funciones, rectas y parábolas
[
 ['Calculá la pendiente: m = (y₂ − y₁)/(x₂ − x₁).', 'Escribí y = mx + b y reemplazá uno de los puntos para despejar b.', 'Verificá con el otro punto.'],
 ['Paralelas: tienen la misma pendiente.', 'Perpendiculares: m₁·m₂ = −1, o sea m₂ = −1/m₁ (la inversa con el signo cambiado).', 'La ordenada al origen no importa para esto.'],
 ['Identificá a y b en y = ax² + bx + c.', 'La x del vértice es xᵥ = −b/(2a).', 'Reemplazá xᵥ en la fórmula para obtener yᵥ.'],
 ['Denominador: no puede valer 0.', 'Raíz cuadrada: lo de adentro tiene que ser ≥ 0.', 'Si la raíz está en el denominador, lo de adentro tiene que ser > 0.', 'Resolvé esas condiciones y escribí el conjunto como intervalo.'],
 ['f(x − c) corre el gráfico c a la derecha; f(x + c), c a la izquierda (al revés de lo que parece).', 'f(x) + k lo sube k; f(x) − k lo baja k.', 'Leé por separado lo de adentro (horizontal) y lo de afuera (vertical).'],
 ['Igualá las dos expresiones de y.', 'Resolvé la ecuación en x.', 'Reemplazá x en cualquiera de las dos rectas para obtener y.', 'El punto de corte es (x, y).'],
 ['Mirá en qué intervalo cae el valor pedido de x.', 'Usá solo la fórmula de ese tramo (cuidado con < y ≥ en el punto de corte).', 'Reemplazá y calculá.'],
],
// 7 Trigonometría y circunferencia
[
 ['Usá que 180° = π radianes.', 'De grados a radianes: multiplicá por π/180.', 'De radianes a grados: reemplazá π por 180° y hacé la cuenta.', 'Simplificá la fracción.'],
 ['Pasá el ángulo a grados si te resulta más fácil.', 'Ubicá el ángulo en la circunferencia: el punto es (cos, sen).', 'Usá los valores de 30°, 45° y 60° (1/2, √2/2, √3/2) y los signos de cada cuadrante.'],
 ['En f(x) = A sen(Bx), la amplitud es |A| (el signo solo refleja el gráfico).', 'El período es 2π/|B|.', 'f oscila entre −|A| y |A|.'],
 ['Ubicá el ángulo y nombrá los lados: opuesto, adyacente e hipotenusa.', 'sen = opuesto/hipotenusa, cos = adyacente/hipotenusa, tg = opuesto/adyacente.', 'Reemplazá y simplificá.'],
 ['Dibujá el triángulo: la escalera es la hipotenusa, el suelo el cateto adyacente al ángulo y la pared el opuesto.', 'Distancia al pie de la pared: hipotenusa·cos α.', 'Altura en la pared: hipotenusa·sen α.', 'Usá cos 60° = 1/2, sen 30° = 1/2, etc.'],
 ['Calculá Δx = x₂ − x₁ y Δy = y₂ − y₁.', 'Aplicá Pitágoras: d = √(Δx² + Δy²).', 'Simplificá la raíz.'],
 ['Agrupá x con x e y con y.', 'Completá cuadrados: x² + Dx = (x + D/2)² − (D/2)², igual con y.', 'Pasá las constantes al otro lado: (x − h)² + (y − k)² = r².', 'El centro es (h, k) (con el signo cambiado de lo que ves dentro del paréntesis) y el radio es √(r²).'],
 ['Ecuaciones: encontrá el ángulo del primer cuadrante con ese valor y después el otro cuadrante donde la función tiene el mismo signo.', 'Identidades: recordá sen²x + cos²x = 1, que el coseno es par (cos(−x) = cos x) y el seno impar (sen(−x) = −sen x).', 'Ante la duda, probá con un ángulo concreto como x = 0 o x = π/2.'],
],
]);
