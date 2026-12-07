// Cómo resolver cada tipo de problema de Álgebra II.
FQ.metodos('algebra2', [
// 1 Cuerpos y números complejos
[
 ['Buscás x con a·x ≡ 1 (mod p).', 'Probá x = 1, 2, 3, … multiplicando por a y reduciendo módulo p.', 'El que deja resto 1 es el inverso. (Existe siempre que p sea primo y a ≠ 0.)'],
 ['Distribuí: (a + bi)(c + di) = ac + adi + bci + bd·i².', 'Usá i² = −1: parte real ac − bd, parte imaginaria ad + bc.', 'Cuidado con los signos de cada término.'],
 ['z̄ es el conjugado: cambiá el signo de la parte imaginaria.', '(a + bi)(a − bi) = a² + b²: siempre da un real no negativo.', 'Es |z|²: sumá los cuadrados de las dos partes.'],
 ['Pasá z a forma polar: módulo r = √(a² + b²) y argumento θ.', 'De Moivre: zⁿ = rⁿ(cos nθ + i sen nθ).', 'Reducí nθ restando vueltas de 2π y evaluá cos y sen.'],
 ['Mirá los signos de la parte real e imaginaria: te dicen el cuadrante.', 'Ángulo de referencia: tg θ = |b|/|a| (1 → π/4, 1/√3 → π/6). Si a = 0, es π/2 o 3π/2.', 'Ajustá: II → π − θ, III → π + θ, IV → 2π − θ.'],
 ['zⁿ = 1 tiene exactamente n raíces distintas: e^(2πik/n) con k = 0, …, n − 1.', 'Forman un polígono regular de n lados en la circunferencia unidad.', 'Si n > 1 suman 0 (el coeficiente de zⁿ⁻¹ en zⁿ − 1 es 0).'],
 ['Un cuerpo pide que todo elemento no nulo tenga inverso multiplicativo (y que el producto conmute).', 'ℤ/nℤ es cuerpo solo si n es primo (si n = a·b, a no tiene inverso).', 'ℚ, ℝ y ℂ son cuerpos; ℤ, los polinomios y las matrices no.'],
],
// 2 Sistemas y matrices
[
 ['La entrada (i, j) de A·B es la fila i de A por la columna j de B.', 'Multiplicá entrada a entrada y sumá: a₁b₁ + a₂b₂.', 'Repetí para cada lugar. En general A·B ≠ B·A.'],
 ['Para 2×2: calculá det A = ad − bc.', 'Intercambiá a y d, y cambiá el signo de b y c.', 'Dividí todo por det A. Verificá que A·A⁻¹ = I.'],
 ['Mirá la matriz escalonada fila por fila.', 'Una fila (0 … 0 | c) con c ≠ 0 es imposible: sin solución.', 'Si hay un pivote por cada incógnita: solución única.', 'Si faltan pivotes (sin filas imposibles): infinitas soluciones, con variables libres.'],
 ['F₂ → F₂ − k·F₁ cambia solo la fila 2.', 'Multiplicá la fila 1 por k.', 'Restáselo a la fila 2 entrada por entrada.'],
 ['A·B existe si las columnas de A coinciden con las filas de B.', 'El resultado tiene las filas de A y las columnas de B.', '(m×n)·(n×p) = m×p.'],
],
// 3 Determinantes
[
 ['Para 2×2: det = a·d − b·c.', 'Primero la diagonal principal, después restá la otra.', 'Cuidado al restar un número negativo.'],
 ['Desarrollá por una fila o columna (mejor la que tenga más ceros).', 'Cada entrada multiplica el determinante 2×2 que queda al tachar su fila y su columna.', 'Los signos alternan: + − + en la primera fila.', 'Sumá los tres términos.'],
 ['det(A·B) = det A · det B.', 'det(Aᵀ) = det A.', 'det(k·A) = kⁿ·det A si A es n×n (cada fila se multiplica por k).', 'det(A⁻¹) = 1/det A.'],
 ['A no es invertible exactamente cuando det A = 0.', 'Calculá el determinante dejando k como incógnita.', 'Igualá a 0 y despejá k.'],
 ['Intercambiar dos filas cambia el signo del determinante.', 'Sumar a una fila un múltiplo de otra no lo cambia.', 'Multiplicar una fila por k lo multiplica por k.', 'A es invertible ⇔ det A ≠ 0 ⇔ filas LI ⇔ Ax = 0 solo tiene la solución 0.'],
],
// 4 Espacios vectoriales
[
 ['Tres vectores de ℝ³ son LI si el determinante de la matriz que forman es ≠ 0.', 'Atajos: si uno es múltiplo de otro, o es la suma de otros, o es el vector 0, son LD.', 'También podés escalonar: son LI si quedan tantos pivotes como vectores.'],
 ['Generado por vectores: escalonalos; la dimensión es la cantidad de vectores LI que quedan.', 'Definido por ecuaciones: dim = n − (cantidad de ecuaciones independientes).', 'Espacios conocidos: dim ℝⁿ = n, dim ℝ^(m×n) = m·n, polinomios de grado ≤ n: n + 1.'],
 ['Escribí v = a·b₁ + b·b₂ con a y b desconocidos.', 'Igualá componente a componente: queda un sistema 2×2.', 'Resolvelo: las coordenadas son (a, b).'],
 ['Teorema de la dimensión para subespacios: dim(S + T) = dim S + dim T − dim(S ∩ T).', 'Reemplazá los datos.', 'Chequeá que no supere la dimensión del espacio ambiente.'],
 ['Un subespacio tiene que contener al 0.', 'Tiene que ser cerrado por suma: si u y v están, u + v también.', 'Y cerrado por escalares: si v está, k·v también para todo k (también negativos).', 'Las soluciones de un sistema homogéneo siempre son un subespacio.'],
],
// 5 Transformaciones lineales
[
 ['Calculá T de cada vector de la base canónica: T(1, 0) y T(0, 1).', 'Esas imágenes son las columnas de la matriz.', 'Truco: los coeficientes de x van en la primera columna y los de y en la segunda.'],
 ['T(v) = A·v.', 'Cada coordenada del resultado es una fila de A por v (producto interno).', 'El resultado tiene tantas coordenadas como filas tiene A.'],
 ['Teorema de la dimensión: dim Nu(T) + dim Im(T) = dim del dominio.', 'El dominio es el espacio de salida (en T: ℝⁿ → ℝᵐ, es n).', 'Despejá la que falta.'],
 ['El núcleo son los v con A·v = 0.', 'Escalonás: si las filas son proporcionales queda una sola ecuación, por ejemplo x − 4y = 0.', 'Despejá x = 4y y tomá y = 1: el núcleo lo genera (4, 1).'],
 ['T es lineal si T(u + v) = T(u) + T(v) y T(k·v) = k·T(v); en particular T(0) = 0.', 'Descartá las que suman constantes, elevan al cuadrado o multiplican variables.', 'Isomorfos ⇔ misma dimensión. Semejantes ⇔ B = P⁻¹AP (mismo operador, otra base).'],
],
// 6 Autovalores y autovectores
[
 ['Para 2×2, el polinomio característico es λ² − (tr A)λ + det A.', 'tr A es la suma de la diagonal; det A = ad − bc.', 'Resolvé la cuadrática: sus raíces son los autovalores.'],
 ['p(λ) = det(A − λI).', 'Para 2×2 queda λ² − (tr A)λ + det A.', 'Calculá traza y determinante y reemplazá.'],
 ['Multiplicá A por cada vector candidato.', 'Es autovector si el resultado es un múltiplo del mismo vector: A·v = λ·v.', 'El múltiplo λ es su autovalor. El vector 0 nunca cuenta.'],
 ['El determinante es el producto de los autovalores (con multiplicidad).', 'La traza es la suma de los autovalores.', 'Multiplicá o sumá según lo que te pidan.'],
 ['λ es autovalor ⇔ det(A − λI) = 0.', 'Autovalores distintos dan autovectores LI: n autovalores distintos ⇒ diagonalizable.', 'Si un autovalor se repite, es diagonalizable solo si su autoespacio tiene la dimensión de la multiplicidad.'],
],
// 7 Producto interno
[
 ['Multiplicá coordenada a coordenada: x₁y₁ + x₂y₂ + x₃y₃.', 'Sumá los productos.', 'Cuidado con los signos negativos.'],
 ['‖v‖ = √⟨v, v⟩ = √(x² + y² + z²).', 'Elevá cada coordenada al cuadrado (siempre da positivo).', 'Sumá y sacá la raíz.'],
 ['Ortogonales ⇔ producto interno 0.', 'Calculá ⟨u, v⟩ dejando k como incógnita.', 'Igualá a 0 y despejá k.'],
 ['Calculá ⟨u₂, u₁⟩ y ‖u₁‖².', 'El coeficiente es c = ⟨u₂, u₁⟩/‖u₁‖².', 'w₂ = u₂ − c·u₁.', 'Verificá que ⟨w₂, u₁⟩ = 0.'],
 ['El ángulo cumple cos θ = ⟨u, v⟩/(‖u‖·‖v‖). Si el producto interno es 0, θ = π/2.', 'Cauchy-Schwarz: |⟨u, v⟩| ≤ ‖u‖·‖v‖ (igualdad solo si son LD).', 'Base ortonormal: vectores ortogonales entre sí y de norma 1.'],
],
]);
