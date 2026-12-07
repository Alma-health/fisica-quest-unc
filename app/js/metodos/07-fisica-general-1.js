// Cómo resolver cada tipo de problema de Física General I.
FQ.metodos('fisica1', [
// 1 Leyes de Newton
[
 ['Segunda ley: F = m·a (F es la fuerza neta).', 'Si te piden a, despejá a = F/m; si te piden F, multiplicá m·a.', 'Unidades: N = kg·m/s².'],
 ['Las fuerzas se suman como vectores, no como números.', 'Si son perpendiculares, la resultante es la hipotenusa: √(F₁² + F₂²).', 'Si tienen la misma dirección, se suman o se restan según el sentido.'],
 ['Caída libre desde una altura h: v = √(2gh) (o, con energías, mgh = mv²/2).', 'La masa no influye en la velocidad de caída.', 'El peso es P = m·g, en newtons. La masa no cambia de planeta en planeta; el peso sí.'],
 ['Primera ley: sin fuerza neta, la velocidad no cambia (reposo o movimiento rectilíneo uniforme).', 'Tercera ley: las fuerzas de acción y reacción actúan sobre cuerpos distintos.', 'El par del peso (Tierra → libro) es libro → Tierra. La normal no es su par: actúa sobre el mismo cuerpo.'],
],
// 2 Aplicaciones de Newton
[
 ['Descomponé el peso en ejes del plano: paralelo mg sen θ y perpendicular mg cos θ.', 'Normal: N = mg cos θ.', 'Sin rozamiento, a = g sen θ. Con rozamiento, a = g(sen θ − μ cos θ).', 'La masa se cancela en la aceleración.'],
 ['Tratá los dos bloques juntos: la fuerza que mueve todo es el peso del que cuelga, m₂g.', 'a = m₂g/(m₁ + m₂).', 'Para la tensión, mirá solo el bloque de la mesa: T = m₁·a.', 'La tensión siempre es menor que el peso del que cuelga.'],
 ['Calculá la normal: en un piso horizontal, N = mg.', 'Rozamiento dinámico: f = μ·N, opuesto al movimiento.', 'Fuerza neta = empuje − rozamiento.', 'a = fuerza neta / m.'],
 ['En un movimiento circular hace falta una fuerza hacia el centro.', 'F = m·v²/r (o m·ω²·r).', 'Reemplazá y dejá el resultado como fracción si no da entero.'],
 ['El rozamiento estático vale lo necesario para que no se mueva, hasta un máximo μₑN.', 'Si empujás con menos que μₑN, el rozamiento iguala tu fuerza y el bloque queda quieto.', 'Si superás μₑN, empieza a moverse y pasa a actuar el rozamiento dinámico μ_d N.'],
],
// 3 Gravitación
[
 ['F = G·m₁·m₂/d²: proporcional a cada masa e inversa al cuadrado de la distancia.', 'Multiplicá la fuerza por los factores de las masas.', 'Dividí por el cuadrado del factor de la distancia.'],
 ['La gravedad baja con el cuadrado de la distancia al centro: g(h) = g·R²/(R + h)².', 'Si h = R, la distancia al centro se duplica y g se divide por 4.', 'Escribí h como múltiplo de R y simplificá.'],
 ['Tercera ley de Kepler: T² ∝ r³.', 'Si r se multiplica por k, T se multiplica por k^(3/2) = k·√k.', 'Por ejemplo, k = 4 da 4·2 = 8.'],
 ['Órbita circular: v² = GM/r. Escape: v² = 2GM/r, o sea √2 veces la orbital.', 'La gravedad es central: conserva el momento angular, y de ahí la ley de las áreas.', 'Energía en órbita circular: E = −GMm/(2r); negativa quiere decir ligado.'],
],
// 4 Oscilaciones
[
 ['Masa y resorte: ω = √(k/m).', 'Período: T = 2π/ω.', 'Simplificá: si k/m es un cuadrado perfecto, ω es entero.'],
 ['Si x = A cos(ωt), entonces v = −Aω sen(ωt) y a = −Aω² cos(ωt).', 'Velocidad máxima: Aω (al pasar por el equilibrio).', 'Aceleración máxima: Aω² (en los extremos).'],
 ['La energía total de un oscilador es E = kA²/2.', 'Reemplazá k y la amplitud A.', 'Se conserva: es toda potencial en los extremos y toda cinética en el centro.'],
 ['Péndulo simple: T = 2π√(L/g).', 'No depende de la masa ni (para amplitudes chicas) de la amplitud.', 'Si L se multiplica por k, T se multiplica por √k.'],
 ['Módulo de Young: tensión (F/A) = Y·deformación (ΔL/L).', 'Es la ley de Hooke para sólidos.', 'Depende del material, no del tamaño de la pieza.'],
],
// 5 Momento lineal
[
 ['Si todo empieza quieto, el momento total es 0 y sigue siéndolo.', 'm₁v₁ = m₂v₂: lo que gana un cuerpo hacia adelante lo gana el otro hacia atrás.', 'Despejá la velocidad que falta.'],
 ['x_cm = (m₁x₁ + m₂x₂)/(m₁ + m₂).', 'Multiplicá cada masa por su posición y sumá.', 'Dividí por la masa total.'],
 ['Impulso = Δp = m(v_f − v_i).', 'Elegí un sentido positivo: si rebota, la velocidad de llegada es negativa.', 'Restar un negativo suma: rebotar da más impulso que solo frenar.'],
 ['El momento total cambia solo por fuerzas externas; las internas se cancelan de a pares.', 'Si la fuerza externa neta es 0, se conserva.', 'En una explosión el CM sigue la misma trayectoria que traía (la externa sigue siendo el peso).'],
],
// 6 Momento angular
[
 ['u × v = (u₂v₃ − u₃v₂, u₃v₁ − u₁v₃, u₁v₂ − u₂v₁).', 'Calculá cada componente con cuidado de los signos.', 'Verificá que el resultado sea perpendicular a u (producto interno 0).'],
 ['Torque: τ = r·F·sen θ, con θ el ángulo entre la palanca y la fuerza.', 'A 90°, sen θ = 1 y τ = r·F.', 'Si la fuerza apunta hacia el eje (θ = 0), no hay torque.'],
 ['Sin torque externo se conserva L = I·ω.', 'Si I se divide por k, ω se multiplica por k.', 'Iᵢωᵢ = I_f ω_f: despejá la que falta.'],
 ['Fuerza central: r y F paralelos, τ = r × F = 0, así que L se conserva.', 'Un par de fuerzas: fuerza neta 0 pero torque distinto de 0.', 'El cuerpo gira sin que su centro de masa acelere.'],
],
// 7 Trabajo y energía
[
 ['Trabajo: W = F·d·cos θ (θ = 0 si la fuerza va en la dirección del movimiento).', 'Potencia: P = W/t, en watts (J/s).', 'Reemplazá y calculá.'],
 ['Teorema trabajo-energía: el trabajo neto es el cambio de energía cinética.', 'Si parte del reposo, W = mv²/2.', 'Despejá v = √(2W/m).'],
 ['Energía potencial elástica: U = k·x²/2.', 'x es cuánto se comprime o estira desde el largo natural.', 'Elevá x al cuadrado antes de multiplicar (0,1² = 0,01).'],
 ['Sin rozamiento se conserva la energía mecánica: mgh = mv²/2.', 'La masa se cancela: v = √(2gh).', 'No depende de la forma del camino, solo de la diferencia de alturas.'],
 ['Conservativa: el trabajo no depende del camino (en un camino cerrado es 0) y existe U con F = −dU/dx.', 'El rozamiento no es conservativo.', 'En U(x): equilibrio donde dU/dx = 0; estable en los mínimos, inestable en los máximos.'],
],
// 8 Colisiones
[
 ['En un choque plástico quedan pegados: una sola velocidad final.', 'Conservación del momento: m₁v₁ + m₂v₂ = (m₁ + m₂)v.', 'Despejá v. Si van en sentidos opuestos, una velocidad es negativa.'],
 ['Choque elástico frontal con el segundo quieto: v₁′ = (m₁ − m₂)v/(m₁ + m₂).', 'Y v₂′ = 2m₁v/(m₁ + m₂).', 'Si v₁′ sale negativa, la primera bola rebota.'],
 ['Una explosión desde el reposo: el momento total sigue siendo 0.', 'm₁v₁ = m₂v₂, en sentidos opuestos.', 'La masa del segundo pedazo es la total menos la del primero.'],
 ['El momento se conserva en todo choque aislado.', 'Elástico: también se conserva la energía cinética. Con masas iguales, se intercambian las velocidades.', 'Plástico: se pierde energía cinética (deformación y calor).'],
],
// 9 Cinemática del rígido
[
 ['Rodar sin deslizar: v_cm = ω·R.', 'El punto de contacto está quieto; el de arriba va a 2·v_cm.', 'Usá la relación que corresponda según el dato.'],
 ['Con aceleración angular constante: α = Δω/Δt.', 'Restá la velocidad angular final menos la inicial.', 'Dividí por el tiempo.'],
 ['En un rígido todos los puntos tienen la misma ω.', 'La rapidez de cada punto es v = ω·r, con r la distancia al eje.', 'Multiplicá.'],
 ['Todo movimiento plano de un rígido es una traslación del CM más una rotación alrededor de él.', 'v_P = v_cm + ω × r_P/cm.', 'Al rodar sin deslizar, el punto de contacto es el eje instantáneo: su velocidad es 0.'],
],
// 10 Dinámica del rígido
[
 ['Recordá la tabla: aro MR², disco o cilindro macizo MR²/2, esfera maciza 2MR²/5, esfera hueca 2MR²/3.', 'Varilla: ML²/12 por el centro, ML²/3 por un extremo.', 'Más masa lejos del eje ⇒ mayor momento de inercia.'],
 ['Teorema de Steiner: I = I_cm + M·d².', 'd es la distancia entre el eje nuevo y el CM (ejes paralelos).', 'Sumá.'],
 ['Energía de rotación: K = I·ω²/2.', 'Segunda ley de rotación: τ = I·α, así que α = τ/I.', 'Elegí la fórmula según el dato y reemplazá.'],
 ['Al rodar, la energía potencial se reparte entre traslación y rotación: v² = 2gh/(1 + I/(MR²)).', 'El que tiene menor I/(MR²) va más rápido: esfera (2/5) < disco (1/2) < aro (1).', 'Precesión: el torque del peso cambia la dirección de L (dL/dt = τ) en vez de voltear al trompo.'],
],
]);
