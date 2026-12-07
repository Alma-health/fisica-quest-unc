// Explicaciones fáciles de 02-algebra-1: [qué te piden, "Imaginalo así", [pasos]] por generador.
// Generado con tools/extraer-explicaciones.js a partir de juegos/02-algebra-1.html; no editar a mano.
FQ.metodos('algebra1', [
 [
  [
   "Te dan dos conjuntos A y B y te piden unión, intersección, diferencia o diferencia simétrica.",
   "Los conjuntos son bolsas de figuritas. Juntar bolsas, quedarte con las repetidas o sacar las que tiene tu amigo son las distintas operaciones.",
   [
    "A ∪ B (unión): todas las figuritas de las dos bolsas, sin repetir.",
    "A ∩ B (intersección): solo las que están en las dos bolsas.",
    "A − B: las de A que B no tiene.",
    "A △ B: las que están en una sola bolsa, no en las dos."
   ]
  ],
  [
   "Te preguntan cuántos subconjuntos tiene A, o cuántos pares tiene A × B.",
   "Para armar un subconjunto, a cada elemento le preguntás «¿venís o no venís?»: dos opciones por elemento. Para armar pares, combinás cada elemento de A con cada uno de B, como combinar remeras con pantalones.",
   [
    "Cantidad de subconjuntos de A: 2 multiplicado por sí mismo |A| veces, o sea 2^|A|.",
    "Cantidad de pares de A × B: |A| · |B|.",
    "Ejemplo: 3 remeras y 4 pantalones dan 3 · 4 = 12 combinaciones."
   ]
  ],
  [
   "Te dan una relación (una lista de pares) y tenés que ver si es reflexiva, simétrica o transitiva.",
   "Pensá en los pares como flechas entre amigos: (1, 2) es «1 le pasa la pelota a 2».",
   [
    "Reflexiva: cada número tiene su flecha a sí mismo: (1,1), (2,2) y (3,3) están todos.",
    "Simétrica: si está (a, b), también está la vuelta (b, a).",
    "Transitiva: si hay (a, b) y (b, c), también tiene que estar (a, c).",
    "Revisá cada regla par por par; si falta uno solo, no la cumple."
   ]
  ]
 ],
 [
  [
   "Te muestran una regla de los números reales y tenés que decir cómo se llama.",
   "Los axiomas son las reglas básicas del juego de los números, como «el orden de los sumandos no altera la suma».",
   [
    "Conmutativa: cambiar el orden (a + b = b + a).",
    "Asociativa: cambiar los paréntesis ((ab)c = a(bc)).",
    "Distributiva: repartir la multiplicación (a(b + c) = ab + ac).",
    "Neutro: el 0 en la suma y el 1 en el producto. Inverso: lo que te devuelve al neutro (−a y 1/a)."
   ]
  ],
  [
   "Te piden los x que cumplen |x − a| < b.",
   "El valor absoluto es una distancia. |x − a| < b quiere decir que x está a menos de b pasos del número a, como un perro atado con una correa de largo b.",
   [
    "Encontrá el centro a (cuidado: |x + 3| es |x − (−3)|, el centro es −3).",
    "El radio de la correa es b.",
    "Los x van desde a − b hasta a + b.",
    "Con «<» los extremos no entran: se usan paréntesis ( )."
   ]
  ],
  [
   "Te piden resolver una desigualdad con x.",
   "Es como una ecuación, pero con una trampa: si multiplicás o dividís por un número negativo, el símbolo se da vuelta, como un espejo.",
   [
    "Pasá los números sueltos al otro lado.",
    "Dividí por el número que acompaña a x.",
    "Si ese número es negativo, cambiá < por > (o al revés).",
    "Leé el resultado: x > algo o x < algo."
   ]
  ]
 ],
 [
  [
   "Te piden sumar 1 + 2 + 3 + … hasta un número n.",
   "Hay un truco del niño Gauss: juntá el primero con el último (1 + n), el segundo con el anteúltimo… todos los pares dan lo mismo.",
   [
    "Cada par suma n + 1.",
    "Hay n/2 pares.",
    "La suma es n·(n + 1)/2.",
    "Ejemplo: 1 + … + 100 = 100·101/2 = 5050."
   ]
  ],
  [
   "Te piden sumar los números impares 1 + 3 + 5 + …",
   "Es mágico: los impares arman cuadrados. 1 punto, después 3 más alrededor forman un cuadrado de 2×2, después 5 más forman uno de 3×3…",
   [
    "Contá cuántos impares estás sumando: si el último es 2n − 1, son n.",
    "La suma es n².",
    "Ejemplo: 1 + 3 + 5 + 7 = 4² = 16."
   ]
  ],
  [
   "Te piden sumar 1 + 2 + 4 + 8 + … (potencias de 2).",
   "Es como doblar un papel una y otra vez. La suma siempre da uno menos que la próxima potencia.",
   [
    "Fijate cuál es la última potencia: 2^(n−1).",
    "La suma es 2ⁿ − 1.",
    "Ejemplo: 1 + 2 + 4 + 8 = 15 = 16 − 1."
   ]
  ],
  [
   "Una sucesión donde cada número se calcula con el anterior y te piden uno de más adelante.",
   "Es como una fila de dominós: sabés cómo es el primero y la regla para pasar al siguiente, así que podés ir uno por uno.",
   [
    "Empezá con a₁ (y a₂ si te lo dan).",
    "Usá la regla para calcular a₂, a₃, a₄…",
    "Seguí hasta el término que te piden.",
    "Anotá cada valor para no perderte."
   ]
  ],
  [
   "Preguntas de teoría sobre la inducción.",
   "La inducción es como tirar una fila de dominós: si el primero cae (caso base) y cada uno tira al siguiente (paso inductivo), se caen todos.",
   [
    "Caso base: probás que vale para el primer número.",
    "Paso inductivo: suponés que vale para k y probás que vale para k + 1.",
    "Inducción fuerte: suponés que vale para todos los anteriores, no solo k.",
    "Buena ordenación: todo grupo de naturales tiene un más chico."
   ]
  ]
 ],
 [
  [
   "Te piden dividir dos enteros y dar el cociente y el resto (que nunca es negativo).",
   "Es repartir caramelos: el cociente es cuántos le tocan a cada uno y el resto es lo que sobra. El resto nunca puede ser negativo ni más grande que la cantidad de chicos.",
   [
    "Buscá cuántas veces entra b en a (el cociente q).",
    "Calculá el resto: r = a − b·q.",
    "Si a es negativo, el cociente tiene que bajar un número más para que r quede positivo.",
    "Verificá: a = b·q + r con 0 ≤ r < b."
   ]
  ],
  [
   "Te piden el máximo común divisor de dos números.",
   "El mcd es el número más grande que entra justo en los dos, como el tamaño de baldosa más grande que cubre dos pisos sin cortar.",
   [
    "Dividí el número grande por el chico y anotá el resto.",
    "Ahora dividí el chico por ese resto.",
    "Repetí hasta que el resto dé 0 (algoritmo de Euclides).",
    "El último resto que no fue 0 es el mcd."
   ]
  ],
  [
   "Te piden el mínimo común múltiplo de dos números.",
   "El mcm es el primer número donde se encuentran las tablas de los dos, como dos semáforos que se ponen en verde juntos cada tanto.",
   [
    "Calculá el mcd de los dos.",
    "Multiplicá los dos números.",
    "Dividí ese producto por el mcd.",
    "Eso es el mcm."
   ]
  ],
  [
   "Te preguntan cuántos divisores tiene un número.",
   "Todo número se arma multiplicando primos, como un Lego. Cada divisor usa algunas de esas piezas.",
   [
    "Descomponé el número en primos: 80 = 2⁴ · 5¹.",
    "A cada exponente sumale 1: (4 + 1) y (1 + 1).",
    "Multiplicá: 5 · 2 = 10 divisores.",
    "¿Por qué? Del 2 podés usar 0, 1, 2, 3 o 4 copias, y del 5, 0 o 1."
   ]
  ],
  [
   "Te piden dos enteros s y t tales que a·s + b·t dé el mcd (identidad de Bézout).",
   "Es como tener dos baldes, uno de a litros y otro de b litros: llenando y vaciando podés medir exactamente el mcd.",
   [
    "Hacé Euclides y anotá cada división.",
    "Empezá desde la anteúltima: despejá el resto.",
    "Reemplazá hacia atrás los restos anteriores.",
    "Al final te queda mcd = a·s + b·t. Verificá la cuenta."
   ]
  ],
  [
   "Te piden encontrar el número primo entre varios.",
   "Un primo es un número que solo se puede dividir por 1 y por sí mismo, como una pieza que no se puede partir.",
   [
    "Para cada número, probá dividirlo por 2, 3, 5, 7, 11, 13…",
    "Alcanza con probar hasta la raíz del número.",
    "Si alguno lo divide justo, no es primo.",
    "El que no se deja dividir por nadie es el primo."
   ]
  ]
 ],
 [
  [
   "Te piden el resto de una potencia enorme al dividir por un primo.",
   "Es como un reloj: cuando las potencias dan una vuelta completa, vuelven a empezar. El pequeño teorema de Fermat te dice cuánto tarda la vuelta.",
   [
    "Si p es primo, a^(p−1) da resto 1.",
    "Dividí el exponente por (p − 1) y quedate con el resto e.",
    "Entonces a^exponente da el mismo resto que a^e.",
    "Calculá esa potencia chiquita y dividí por p."
   ]
  ],
  [
   "Te piden resolver a·x ≡ b (mod n): qué x da resto b al multiplicarlo por a.",
   "Es aritmética de reloj: después de n vuelve a 0. Buscás qué número de horas multiplicado por a te deja la aguja en b.",
   [
    "Probá con x = 0, 1, 2, … hasta n − 1.",
    "Para cada uno calculá a·x y su resto al dividir por n.",
    "El que da resto b es la respuesta.",
    "Si mcd(a, n) = 1, hay una sola respuesta."
   ]
  ],
  [
   "Te piden φ(n), cuántos números del 1 al n no comparten divisores con n.",
   "Es contar los números «amigos» de n, los que no tienen ningún factor en común con él.",
   [
    "Si n es primo: φ(n) = n − 1.",
    "Si n = p²: φ(n) = p² − p.",
    "Si n = p·q con p y q primos distintos: φ(n) = (p − 1)(q − 1).",
    "O contalos uno por uno si n es chico."
   ]
  ],
  [
   "Te piden la última cifra de una potencia grande.",
   "La última cifra es el resto al dividir por 10. Las últimas cifras de las potencias se repiten en un ciclo, como una calesita.",
   [
    "Calculá las últimas cifras de a¹, a², a³… hasta que se repitan.",
    "Contá cuánto mide el ciclo (por ejemplo, 4).",
    "Dividí el exponente por el largo del ciclo y mirá el resto.",
    "Ese resto te dice qué cifra del ciclo toca."
   ]
  ],
  [
   "Te piden un número que cumpla dos restos a la vez (teorema chino del resto).",
   "Es como buscar un día que sea martes y además día 3 del mes: hay que encontrar el número que cumple las dos condiciones.",
   [
    "Escribí los números que cumplen la primera: r₁, r₁ + m₁, r₁ + 2m₁…",
    "Fijate cuál de esos también da resto r₂ al dividir por m₂.",
    "Ese es el número buscado.",
    "Hay uno solo entre 0 y m₁·m₂."
   ]
  ],
  [
   "Te piden el resto de (p − 1)! al dividir por un primo p.",
   "Es un truco famoso, el teorema de Wilson: siempre da uno menos que p.",
   [
    "Si p es primo, (p − 1)! da resto p − 1.",
    "Eso es lo mismo que decir −1.",
    "Ejemplo: 6! = 720, y 720 dividido 7 da resto 6."
   ]
  ],
  [
   "Te piden el resto de un número enorme al dividir por 9.",
   "Truco mágico: el resto al dividir por 9 es el mismo que el de la suma de sus cifras.",
   [
    "Sumá todas las cifras del número.",
    "Si el resultado es grande, volvé a sumar sus cifras.",
    "Dividí por 9 y quedate con el resto.",
    "Ejemplo: 9322901 → 9+3+2+2+9+0+1 = 26 → resto 8."
   ]
  ]
 ],
 [
  [
   "Te piden multiplicar dos números complejos (a + bi)(c + di).",
   "Los complejos son números con dos partes, una real y una imaginaria. La regla especial es que i·i = −1.",
   [
    "Multiplicá todo con todo (como en (a + b)(c + d)).",
    "Te quedan cuatro términos: ac, adi, bci y bd·i².",
    "Cambiá i² por −1.",
    "Juntá la parte real (sin i) y la parte con i."
   ]
  ],
  [
   "Te piden el módulo |a + bi|, la distancia del complejo al centro.",
   "Un complejo es un punto en un mapa: a pasos a la derecha y b pasos hacia arriba. El módulo es cuánto mide el camino recto desde el centro.",
   [
    "Elevá a al cuadrado.",
    "Elevá b al cuadrado.",
    "Sumalos.",
    "Sacá la raíz cuadrada (es Pitágoras)."
   ]
  ],
  [
   "Te piden calcular i elevado a un número grande.",
   "Las potencias de i dan vueltas en círculo cada 4: i, −1, −i, 1, y vuelve a empezar.",
   [
    "Dividí el exponente por 4.",
    "Quedate con el resto (0, 1, 2 o 3).",
    "Resto 0 → 1; resto 1 → i; resto 2 → −1; resto 3 → −i."
   ]
  ],
  [
   "Te piden el argumento de un complejo: el ángulo que forma con el eje horizontal.",
   "Ubicá el número como un punto en el plano. El argumento es para dónde apunta la aguja de una brújula que sale del centro.",
   [
    "Ubicá el punto (parte real, parte imaginaria).",
    "Fijate en qué cuarto del plano está.",
    "Usá los ángulos conocidos: π/4 para 45°, π/6 para 30°, π/3 para 60°.",
    "Medí el ángulo desde el eje positivo, girando contra el reloj."
   ]
  ],
  [
   "Te piden (1 + i) elevado a un número usando De Moivre.",
   "En forma polar, elevar a una potencia es fácil: el largo se eleva y el ángulo se multiplica. 1 + i mide √2 y apunta a 45°.",
   [
    "(1 + i)² = 2i: es un atajo útil.",
    "Entonces (1 + i)^(2m) = (2i)^m = 2^m · i^m.",
    "Calculá i^m con el ciclo de 4.",
    "Multiplicá por 2^m."
   ]
  ],
  [
   "Preguntas sobre raíces de la unidad o sobre cuántas soluciones tiene zⁿ = w.",
   "Las raíces n-ésimas de 1 son n puntos repartidos parejos en un círculo, como las porciones de una torta.",
   [
    "Siempre hay exactamente n raíces distintas.",
    "Forman un polígono regular.",
    "Sumadas dan 0, porque se equilibran como una balanza perfecta."
   ]
  ]
 ],
 [
  [
   "Te preguntan de cuántas formas se elige un grupo de k personas entre n.",
   "Elegir un equipo donde no importa el orden: Ana-Beto es el mismo equipo que Beto-Ana.",
   [
    "Usá combinaciones: C(n, k) = n! / (k! · (n − k)!).",
    "n! es multiplicar n·(n−1)·…·1.",
    "Una forma más fácil: multiplicá k números bajando desde n y dividí por k!.",
    "Ejemplo: C(7, 3) = 7·6·5 / (3·2·1) = 35."
   ]
  ],
  [
   "Te preguntan cuántas palabras distintas se forman mezclando las letras de una palabra.",
   "Si todas las letras fueran distintas, serían n! formas. Pero si hay letras repetidas, cambiar dos A de lugar no cambia nada, así que hay que descontar esas repeticiones.",
   [
    "Contá cuántas letras hay en total (n).",
    "Contá cuántas veces se repite cada letra.",
    "Calculá n! y dividilo por el factorial de cada repetición.",
    "Ejemplo: BANANA = 6! / (3!·2!) = 60."
   ]
  ],
  [
   "Te piden el número que acompaña a xᵏ cuando desarmás (2x + 1)ⁿ.",
   "Es elegir: de los n paréntesis, en k elegís el 2x y en el resto elegís el 1. El binomio de Newton cuenta todas esas formas.",
   [
    "Cantidad de formas de elegir: C(n, k).",
    "Cada 2x aporta un 2, así que multiplicá por 2ᵏ.",
    "El coeficiente es C(n, k) · 2ᵏ."
   ]
  ],
  [
   "Un problema del principio del palomar: cuántas cosas tenés que sacar para asegurar algo.",
   "Si tenés más palomas que nidos, alguno tiene que tener dos. Pensá en el peor caso, el de la mala suerte.",
   [
    "Imaginá la peor suerte: sacás la mayor cantidad posible sin cumplir lo pedido.",
    "Con m colores y queriendo k + 1 iguales, la peor suerte es sacar k de cada color: m·k.",
    "Una más y ya se cumple sí o sí.",
    "Respuesta: m·k + 1."
   ]
  ],
  [
   "Te preguntan cuántas funciones (o funciones inyectivas) hay entre dos conjuntos.",
   "Una función es como asignar a cada chico un asiento. Inyectiva quiere decir que no se pueden sentar dos en el mismo asiento.",
   [
    "Funciones cualesquiera: cada uno de los k elementos elige entre n opciones: nᵏ.",
    "Inyectivas: el primero tiene n opciones, el segundo n − 1, y así.",
    "Multiplicá k números bajando desde n.",
    "Ejemplo: de 2 en 5, inyectivas hay 5·4 = 20."
   ]
  ]
 ]
]);
