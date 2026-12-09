// Lecciones de Análisis Matemático I: una por región, se muestran antes de los ejercicios.
// [qué estamos viendo, "Imaginalo así", [lo que tenés que saber]]
FQ.lecciones('analisis1', [
 // 1 Números reales
 ['Arrancamos por los números reales: cómo se ordenan, cómo se resuelven desigualdades y qué son el supremo y el ínfimo de un conjunto.',
  'Pensá en un conjunto de números como un grupo de chicos en una escalera. El supremo es el escalón más bajo que queda por encima de todos (aunque nadie esté parado ahí). El ínfimo, el más alto que queda por debajo de todos.',
  ['<b>|x − a| < b</b> quiere decir que x está a menos de b de distancia de a: a − b < x < a + b.',
   '<b>Desigualdades con x²:</b> buscás las raíces, las marcás en la recta y mirás el signo en cada pedazo.',
   '<b>Supremo:</b> la menor cota superior. Puede no pertenecer al conjunto: el supremo de (0, 1) es 1.',
   '<b>Axioma de completitud:</b> todo conjunto no vacío y acotado arriba tiene supremo en los reales.']],
 // 2 Funciones
 ['Vamos a trabajar con funciones: componerlas (una adentro de otra), invertirlas, ver dónde están definidas y reconocer si son pares o impares.',
  'Componer es encadenar máquinas: el jugo que sale de la primera máquina entra en la segunda. f(g(x)) quiere decir "primero g, después f".',
  ['<b>Composición:</b> para f(g(2)), calculás g(2) primero y ese resultado lo metés en f.',
   '<b>Inversa:</b> la máquina que deshace lo que hizo f. Se despeja x de y = f(x) y se cambian los nombres.',
   '<b>Dominio:</b> sin dividir por 0, sin raíz par de negativos, sin logaritmo de cosas ≤ 0.',
   '<b>Par:</b> f(−x) = f(x), simétrica como un espejo (x²). <b>Impar:</b> f(−x) = −f(x) (x³).']],
 // 3 Sucesiones
 ['Una sucesión es una lista infinita de números a₁, a₂, a₃… Lo que nos importa es a dónde van cuando n se hace enorme: su límite.',
  'Imaginá que caminás hacia una pared dando cada vez la mitad del paso anterior. Nunca llegás, pero te acercás todo lo que quieras: la pared es el límite.',
  ['<b>Fracciones con n:</b> dividís arriba y abajo por la mayor potencia de n. Si los grados son iguales, el límite es el cociente de los coeficientes principales.',
   '<b>rⁿ:</b> si |r| < 1 va a 0; si r = 1 queda en 1; si r > 1 se va a infinito.',
   '<b>(1 + k/n)ⁿ → eᵏ.</b> Es la definición del número e.',
   '<b>Sucesión monótona y acotada:</b> siempre converge. Para encontrar el límite L, reemplazás aₙ y aₙ₊₁ por L en la fórmula.']],
 // 4 Límites de funciones
 ['El límite pregunta a qué valor se acerca f(x) cuando x se acerca a un número, aunque la función no esté definida justo ahí.',
  'Es como acercarte a una puerta con los ojos entrecerrados: no importa lo que hay exactamente en la puerta, importa qué ves a medida que te acercás.',
  ['<b>Si reemplazar da un número,</b> ese es el límite.',
   '<b>Si da 0/0,</b> hay que simplificar: factorizar y tachar, o multiplicar por el conjugado si hay raíces.',
   '<b>Límite notable:</b> sen(x)/x → 1 cuando x → 0. Por eso sen(kx)/x → k.',
   '<b>Asíntotas:</b> vertical donde la función explota (denominador 0); horizontal, el valor al que va cuando x → ±∞.',
   '<b>Laterales:</b> desde la izquierda y desde la derecha pueden dar distinto, sobre todo en 1/(x − a).']],
 // 5 Funciones continuas
 ['Una función es continua si su gráfico se puede dibujar sin levantar el lápiz: sin saltos ni agujeros. Vamos a ver cómo "tapar" agujeros y qué teoremas valen para estas funciones.',
  'Una función continua es un camino sin pozos ni escalones. Si arrancás abajo del suelo y terminás arriba, en algún momento cruzaste el suelo (eso es Bolzano).',
  ['<b>Continua en a:</b> el límite en a existe y es igual a f(a).',
   '<b>Funciones por partes:</b> para que no haya salto, las dos fórmulas tienen que dar lo mismo en el punto de cambio.',
   '<b>Agujero (discontinuidad evitable):</b> se tapa poniendo f(a) igual al límite.',
   '<b>Bolzano:</b> si f es continua y cambia de signo entre a y b, tiene una raíz en el medio.']],
 // 6 Derivadas
 ['La derivada mide qué tan rápido cambia una función: es la pendiente de la recta tangente en cada punto. Vamos a aprender las reglas para calcularla.',
  'Si f(x) es la posición de un auto, la derivada es el velocímetro: no te dice dónde estás, sino qué tan rápido te estás moviendo en ese instante.',
  ['<b>Potencias:</b> (xⁿ)′ = n·xⁿ⁻¹. (x³)′ = 3x².',
   '<b>Regla de la cadena:</b> derivás la de afuera, dejás la de adentro igual, y multiplicás por la derivada de la de adentro. ((2x + 1)³)′ = 3(2x + 1)²·2.',
   '<b>Cociente:</b> (f/g)′ = (f′g − fg′)/g².',
   '<b>Recta tangente en a:</b> y = f(a) + f′(a)(x − a).',
   '<b>Para saber de memoria:</b> (sen x)′ = cos x, (cos x)′ = −sen x, (eˣ)′ = eˣ, (ln x)′ = 1/x.']],
 // 7 Significado de la derivada
 ['La derivada te cuenta cómo es el gráfico: dónde sube, dónde baja, dónde tiene máximos y mínimos y hacia dónde se curva. También sirve para calcular límites difíciles.',
  'Imaginá que vas en bici por una montaña. Si la derivada es positiva, estás subiendo; si es negativa, bajando; si es cero, estás en la cima o en el fondo de un valle.',
  ['<b>f′ > 0:</b> f crece. <b>f′ < 0:</b> f decrece. Donde f′ cambia de signo hay máximo o mínimo.',
   '<b>L\'Hôpital:</b> si un límite da 0/0 o ∞/∞, podés derivar arriba y abajo por separado.',
   '<b>Valor medio:</b> hay un punto c donde la pendiente de la tangente es igual a la pendiente promedio entre a y b.',
   '<b>Inflexión:</b> donde f″ cambia de signo, la curva pasa de "taza" a "montaña" o al revés.',
   '<b>Máximo y mínimo en [a, b]:</b> comparás los valores en los bordes y en los puntos donde f′ = 0.']],
]);
