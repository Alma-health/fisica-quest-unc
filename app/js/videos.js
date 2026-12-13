// Videos de Gerson Profe (youtube.com/@Gerson26.02) para cada tipo de ejercicio.
// FQ.VT: id del video → título. FQ.vid[materia][región] = { q: búsqueda del tema, g: [[ids] por ejercicio] }.
// Si un ejercicio no tiene video, la app ofrece buscar el tema en el canal y en YouTube.
// Los videos se eligieron buscando cada tema en el canal; si alguno no sirve, se cambia acá.
FQ.VT = {
 'BIVCTBauyDs': 'Suma de fracciones (examen)', 'pCmDlfUjeug': 'Suma de fracciones', 'hH0e1Uv2qf8': 'Operaciones con fracciones heterogéneas',
 'TLfcBpNVPPM': 'Leyes de exponentes', 'XKYHmRBw-WE': 'Leyes de exponentes: lo que todo estudiante debe saber', 'ahUhLf9xbTQ': 'División de potencias',
 'LgECngXkxOc': 'Raíz cuadrada inexacta', 'ry1X6eYx8U0': 'Suma de radicales', '83BEMnxA8b8': 'Racionalizar',
 'i0G0sDy24sA': 'Qué fácil es la jerarquía de operaciones', 'SizvOS5Jhb8': 'Jerarquía de operaciones',
 'VnyMU0TMLKI': 'Teorema del resto paso a paso', 'NB7yFKTWTqg': 'Teorema del resto', 'jEVVNQQ004s': '¿Cuánto es el residuo? Teorema del resto',
 'NdHFkUUA4Dg': 'División por el método de Ruffini', 'e6F_GoKS0mk': 'Factorización por Ruffini, método práctico', 'Zv_ze04UeHM': 'Método de Ruffini (clase)',
 'e8Vq9JY6t_8': 'Trinomio cuadrado, coeficiente 1', 'xaBXX4OXsVo': 'Domina la factorización',
 'yI3loXd4kpY': 'Suma de polinomios', 'Bw1dIOAWBRA': 'Multiplicación de polinomios', '7rLRQcyopmI': 'Suma y multiplicación de polinomios',
 'oKrUH_zm5xU': 'Ecuación de primer grado paso a paso', 'YFvZP9EH0zs': 'Ecuación de primer grado detallada',
 'D9vfxtQsbhQ': 'Método de sustitución', 'Cbya7HmNQgY': 'Eliminación de variable, método fácil', 'USLl5UPJZTU': 'El mejor método para sistemas de dos variables',
 '4g3SIqJ-5h8': 'Cómo plantear ecuaciones a partir de un problema',
 'AX5EhtrISZ8': 'El discriminante: raíces reales, iguales y complejas', 'MDme7tWGpkk': 'Fórmula general paso a paso', '1FInQMseV4I': 'Fórmula general detallada',
 'CM0Qq-QyDVI': 'Ecuación de segundo grado por factorización y fórmula general', 'pv7tPigHYyY': 'Ecuación fraccionaria detallada', 'GNk0xweK4nU': 'Ecuación fraccionaria tipo examen',
 'XJwgJiNP1gw': 'Examen de conjuntos', 'nzshMXRbKi4': 'Diferencia de conjuntos', 'baNaQDwLQs8': 'Conjuntos: sombreado',
 'FxLDbuMuNGY': 'Guía básica de inecuaciones', '177mRtlftos': 'Inecuaciones (examen)',
 'aIovVNbRMVc': 'Ecuación de la recta: punto-pendiente', 'B9tgz0PQGQw': 'Gráfica de función lineal',
 'sRR8XzPv3Ag': 'Graficá una parábola', '88lSdxlbcGY': 'Vértice de una parábola con derivadas',
 'alpTQk5mtaA': 'Dominio de una función con raíz', 'DP82stLQoEo': 'Hallar el dominio de una función con raíces',
 'YJipWJ3uWEo': 'Conversión de radianes a sexagesimales', 't60IYy-NNc8': 'Equivalencias: π = 180°',
 'scYCu1Pa788': 'Triángulos notables y razones trigonométricas', 'Da-S_hNmtFo': 'Razones trigonométricas en triángulos notables',
 'M-lyuOf62fY': 'Seno, coseno y Pitágoras', '_OC-2vknC6s': 'Aplicación de la tangente en el triángulo rectángulo',
 'zRq3j-qzwX0': 'Distancia entre dos puntos', 'M6qRtaS4gEY': 'Teorema de Pitágoras',
 'anEErynkPi8': 'Valor absoluto', 'NjwCQ8wcpI8': 'Ecuación con valor absoluto',
 'xZrfpJarh-w': 'Suma de naturales', 'REZXl7OwAC4': 'MCM y MCD', 'gzZQArq_90M': 'Cómo diferenciar el MCM y el MCD', 'VN7OK411qhk': 'Cantidad de divisores de 48',
 'gKZDkyeOuls': 'División de un factorial por otro', 'mEvu8_ThB74': 'Operaciones con factorial',
 'vJHJ1KaGou8': 'Límites: levantar la indeterminación factorizando', 'HCpYRaZ7zac': '¿Límite indeterminado?',
 'LZHAhK-u86Y': 'Derivada', 'TzxIGdfFYVs': 'Regla de la cadena', '7YzMYNbHG34': 'Las derivadas ocultas',
 'xCtcX6nH148': 'Integral definida', '60OnYOZWp8I': 'Integral definida: ¿para qué sirve?', 'PCFYuujSGJE': 'Áreas con integrales', 'PSqhUZL8H24': 'Integrales básicas',
 'oivv3AG-2FU': 'Logaritmos detallado', 'O1NtuLAs8zI': 'Ecuación con logaritmos',
};

// r(búsqueda del tema, ...videos de cada ejercicio separados por espacios; '' si no hay)
FQ.vid = (() => {
 const r = (q, ...g) => ({ q, g: g.map(s => s.split(' ').filter(Boolean)) });
 return {
  nivelacion: [
   r('fracciones potencias radicales', 'BIVCTBauyDs pCmDlfUjeug', 'TLfcBpNVPPM ahUhLf9xbTQ', 'LgECngXkxOc', 'ry1X6eYx8U0 83BEMnxA8b8', 'i0G0sDy24sA SizvOS5Jhb8'),
   r('polinomios', 'VnyMU0TMLKI NB7yFKTWTqg', 'NdHFkUUA4Dg Zv_ze04UeHM', 'VnyMU0TMLKI jEVVNQQ004s', 'e8Vq9JY6t_8 xaBXX4OXsVo', 'yI3loXd4kpY Bw1dIOAWBRA'),
   r('ecuaciones sistemas', 'oKrUH_zm5xU YFvZP9EH0zs', 'D9vfxtQsbhQ Cbya7HmNQgY', 'USLl5UPJZTU', '4g3SIqJ-5h8'),
   r('ecuación cuadrática', 'AX5EhtrISZ8', 'MDme7tWGpkk 1FInQMseV4I', 'CM0Qq-QyDVI', 'pv7tPigHYyY GNk0xweK4nU', ''),
   r('conjuntos inecuaciones', '', '', 'XJwgJiNP1gw nzshMXRbKi4', 'FxLDbuMuNGY'),
   r('función recta parábola', 'aIovVNbRMVc', 'aIovVNbRMVc', 'sRR8XzPv3Ag 88lSdxlbcGY', 'alpTQk5mtaA DP82stLQoEo', 'B9tgz0PQGQw', 'USLl5UPJZTU', ''),
   r('trigonometría', 'YJipWJ3uWEo t60IYy-NNc8', 'scYCu1Pa788 Da-S_hNmtFo', '', 'M-lyuOf62fY', '_OC-2vknC6s', 'zRq3j-qzwX0', '', ''),
  ],
  algebra1: [
   r('conjuntos', 'XJwgJiNP1gw nzshMXRbKi4', '', ''),
   r('valor absoluto inecuaciones', '', 'anEErynkPi8 NjwCQ8wcpI8', 'FxLDbuMuNGY 177mRtlftos'),
   r('sucesiones suma', 'xZrfpJarh-w', '', '', '', ''),
   r('mcm mcd divisores', '', 'REZXl7OwAC4 gzZQArq_90M', 'REZXl7OwAC4 gzZQArq_90M', 'VN7OK411qhk', '', ''),
   r('residuo', '', '', '', '', '', '', ''),
   r('números complejos', '', '', '', '', '', ''),
   r('factorial', 'gKZDkyeOuls mEvu8_ThB74', 'gKZDkyeOuls', '', '', ''),
  ],
  analisis1: [
   r('valor absoluto inecuaciones', 'anEErynkPi8', '177mRtlftos FxLDbuMuNGY', '', ''),
   r('funciones dominio', '', '', 'alpTQk5mtaA DP82stLQoEo', '', 'scYCu1Pa788'),
   r('límites', '', '', '', '', ''),
   r('límites', 'vJHJ1KaGou8 HCpYRaZ7zac', '', 'HCpYRaZ7zac', '', '', ''),
   r('límites', '', '', '', ''),
   r('derivadas', 'LZHAhK-u86Y', 'TzxIGdfFYVs', '', '', '7YzMYNbHG34'),
   r('derivadas', '', '', '', '', '', ''),
  ],
  introfisica: [
   r('cinemática', '', '', '', ''), r('cinemática', '', '', '', ''), r('velocidad', '', '', ''), r('aceleración MRUV', '', '', '', ''),
   r('cinemática', 'zRq3j-qzwX0', '', '', ''), r('tiro oblicuo', '', '', '', '', ''), r('movimiento circular', '', '', '', '', ''), r('velocidad relativa', '', '', '', '', ''),
  ],
  algebra2: [
   r('números complejos', '', '', '', '', '', '', ''), r('matrices', '', '', '', '', ''), r('determinantes', '', '', '', '', ''),
   r('espacios vectoriales', '', '', '', '', ''), r('transformaciones lineales', '', '', '', '', ''), r('autovalores', '', '', '', '', ''), r('producto interno', '', '', '', '', ''),
  ],
  analisis2: [
   r('integrales', 'xCtcX6nH148 60OnYOZWp8I', '', 'PCFYuujSGJE', 'xCtcX6nH148', ''),
   r('logaritmos', '', '', 'oivv3AG-2FU O1NtuLAs8zI', '', ''),
   r('integrales', '', '', 'PSqhUZL8H24', ''),
   r('integrales impropias', '', '', ''), r('polinomio de Taylor', '', '', '', ''), r('series', '', '', '', ''), r('series de potencias', '', '', '', ''),
  ],
  fisica1: [
   r('leyes de Newton', '', '', '', ''), r('dinámica plano inclinado', '', '', '', '', ''), r('gravitación', '', '', '', ''), r('movimiento armónico simple', '', '', '', '', ''),
   r('cantidad de movimiento', '', '', '', ''), r('torque momento angular', '', '', '', ''), r('trabajo y energía', '', '', '', '', ''), r('choques', '', '', '', ''),
   r('rodadura', '', '', '', ''), r('momento de inercia', '', '', '', ''),
  ],
 };
})();
