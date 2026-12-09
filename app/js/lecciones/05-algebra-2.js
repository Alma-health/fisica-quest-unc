// Lecciones de Álgebra II: una por región, se muestran antes de los ejercicios.
// [qué estamos viendo, "Imaginalo así", [lo que tenés que saber]]
FQ.lecciones('algebra2', [
 // 1 Cuerpos y números complejos
 ['Un cuerpo es un conjunto de números donde podés sumar, restar, multiplicar y dividir (salvo por 0) sin salirte. Los reales, los complejos y los "números de reloj" módulo un primo son cuerpos.',
  'Un cuerpo es un patio cerrado: hagas la cuenta que hagas (menos dividir por 0), el resultado sigue adentro del patio. Los enteros no son un cuerpo porque 1 ÷ 2 se escapa.',
  ['<b>ℤ/pℤ con p primo</b> es un cuerpo: todo número que no sea 0 tiene inverso. El inverso de a es el número que multiplicado por a da 1 en el reloj de p.',
   '<b>Complejos:</b> a + bi con i² = −1. Multiplicás como polinomios y cambiás i² por −1.',
   '<b>Conjugado:</b> el conjugado de a + bi es a − bi, y z·z̄ = a² + b² (siempre un número real).',
   '<b>Forma polar:</b> un complejo es un largo (módulo) y un ángulo (argumento). Para elevar, elevás el largo y multiplicás el ángulo.']],
 // 2 Sistemas y matrices
 ['Una matriz es una tabla de números. Sirve para escribir sistemas de ecuaciones de forma ordenada y resolverlos con operaciones entre filas.',
  'Una matriz es como una planilla de Excel. Multiplicar matrices es cruzar cada fila de la primera con cada columna de la segunda, como combinar una lista de precios con una lista de cantidades.',
  ['<b>Producto:</b> el lugar (i, j) del resultado es la fila i de la primera "por" la columna j de la segunda: multiplicás lugar a lugar y sumás.',
   '<b>Tamaños:</b> (m × n)·(n × p) da m × p. Las del medio tienen que coincidir.',
   '<b>Inversa de 2×2:</b> para [[a, b], [c, d]], cambiás a y d de lugar, les cambiás el signo a b y c, y dividís todo por ad − bc.',
   '<b>Escalonar:</b> con operaciones de filas (como F₂ − k·F₁) hacés ceros abajo de la diagonal. Una fila 0 = 0 da infinitas soluciones; una fila 0 = número da ninguna.']],
 // 3 Determinantes
 ['El determinante es un número que se calcula a partir de una matriz cuadrada. Te dice si la matriz tiene inversa: si el determinante es 0, no tiene.',
  'El determinante mide cuánto agranda o achica las áreas la matriz. Si es 0, aplasta todo contra una línea, y lo aplastado no se puede "desaplastar": por eso no hay inversa.',
  ['<b>2×2:</b> det [[a, b], [c, d]] = ad − bc.',
   '<b>3×3:</b> desarrollás por una fila: cada número por el determinante 2×2 que queda al tachar su fila y columna, con signos + − +.',
   '<b>Propiedades:</b> det(AB) = det A · det B; si intercambiás dos filas cambia el signo; si multiplicás una fila por k, se multiplica por k.',
   '<b>Restarle a una fila un múltiplo de otra</b> no cambia el determinante.']],
 // 4 Espacios vectoriales
 ['Un espacio vectorial es un lugar donde podés sumar vectores y multiplicarlos por números. Vamos a ver qué es una base, qué es la dimensión y qué conjuntos son subespacios.',
  'Una base es como el juego mínimo de colores primarios: con rojo, amarillo y azul mezclados podés hacer cualquier color, y ninguno se puede armar con los otros. La dimensión es cuántos colores primarios necesitás.',
  ['<b>Linealmente independientes:</b> ninguno se puede escribir como combinación de los otros.',
   '<b>Base:</b> vectores independientes que generan todo el espacio. Su cantidad es la dimensión.',
   '<b>Coordenadas:</b> los números que multiplican a cada vector de la base para armar tu vector.',
   '<b>Subespacio:</b> tiene que contener al 0 y ser cerrado para sumas y para multiplicar por números.',
   '<b>Fórmula de la suma:</b> dim(S + T) = dim S + dim T − dim(S ∩ T).']],
 // 5 Transformaciones lineales
 ['Una transformación lineal es una función entre espacios vectoriales que respeta sumas y multiplicaciones por números. Toda transformación lineal se puede escribir como una matriz.',
  'Es como una máquina que estira, gira o aplasta el plano, pero siempre manteniendo las rectas derechas y el origen en su lugar.',
  ['<b>Matriz de T:</b> sus columnas son T aplicado a cada vector de la base.',
   '<b>Aplicar T a un vector:</b> multiplicás la matriz por el vector.',
   '<b>Núcleo:</b> los vectores que T manda a 0. <b>Imagen:</b> todo lo que T puede devolver.',
   '<b>Teorema de la dimensión:</b> dim(núcleo) + dim(imagen) = dimensión del espacio de salida.']],
 // 6 Autovalores y autovectores
 ['Un autovector es una dirección especial que la matriz no gira: solo la estira o la achica. El autovalor es cuánto la estira.',
  'Imaginá que estirás una goma elástica para los costados. Casi todos los puntos se mueven en diagonal, pero los que están sobre la línea horizontal solo se alejan, sin cambiar de dirección: esa línea es un autovector.',
  ['<b>Definición:</b> A·v = λ·v, con v distinto de 0.',
   '<b>Polinomio característico:</b> det(A − λI). Sus raíces son los autovalores. En 2×2: λ² − (traza)·λ + det.',
   '<b>Atajos:</b> la suma de los autovalores es la traza y el producto es el determinante.',
   '<b>Para verificar un autovector:</b> multiplicás A·v y te fijás si da un múltiplo de v.',
   '<b>Diagonalizable:</b> si hay una base de autovectores (por ejemplo, si los autovalores son todos distintos).']],
 // 7 Producto interno
 ['El producto interno combina dos vectores y da un número. Con él medimos largos, ángulos y decimos cuándo dos vectores son perpendiculares.',
  'El producto interno mide cuánto "apunta" un vector en la dirección del otro. Si son perpendiculares, uno no empuja nada en la dirección del otro y da 0.',
  ['<b>Producto interno usual:</b> multiplicás lugar a lugar y sumás. (1, 2)·(3, 4) = 3 + 8 = 11.',
   '<b>Norma (largo):</b> ‖v‖ = √(v·v).',
   '<b>Ortogonales:</b> su producto interno es 0.',
   '<b>Gram-Schmidt:</b> para hacer w perpendicular a v, le restás su sombra sobre v: w − (w·v / v·v)·v.',
   '<b>Cauchy-Schwarz:</b> |u·v| ≤ ‖u‖·‖v‖.']],
]);
