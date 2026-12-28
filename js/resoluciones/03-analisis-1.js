// Física Quest UNC · Resolución paso a paso de Análisis Matemático I (cómo se escribe un tipo: js/resolucion.js).
FQ.resolver(({ t, n, N, F, fq, tl, lin, marca, simp, quitar, dividir }) => {
  // k/nᵉ con su signo, o nada si k es 0
  const so = (k, d, first) => !k ? '' : first ? `${M(k)}/${d}` : ` ${k < 0 ? '−' : '+'} ${Math.abs(k)}/${d}`;
  const L0 = lim('x→0'), NOT = 'Es un límite notable: sen u dividido u tiende a 1 cuando u tiende a 0.';
  const sus = (a, k, b) => `${M(a)}·${par(k)}${tl(b)}`; // a·k + b con los números puestos
  const der = (g, por, pasos) => ({ ini: g, p: pasos, ...(por ? { ver: por } : {}) });
  return {
    // ---------- 1 · números reales ----------
    signoCuad({ r, s, lt }) {
      const f = `(${xm(r)})(${xm(s)})`, op = lt ? '<' : '≥';
      return { ini: `${t(poly([1, -(r + s), r * s], ['x²', 'x', '']))} ${op} 0`, p: [
        ['Factorizás', `Buscás dos números que sumados den ${M(r + s)} y multiplicados ${M(r * s)}: son ${M(r)} y ${M(s)}.`, `${n(f)} ${op} 0`],
        ['Mirás el signo en cada tramo', `Los números ${M(r)} y ${M(s)} cortan la recta en tres. Entre los dos, un paréntesis es positivo y el otro negativo: da negativo. Afuera da positivo.`, marca([[`x < ${M(r)}`, 'positivo'], [`${M(r)} < x < ${M(s)}`, 'negativo'], [`x > ${M(s)}`, 'positivo']], i => lt ? i === 1 : i !== 1)],
        [lt ? 'Te quedás con lo negativo' : 'Te quedás con lo positivo y con las raíces', lt ? 'Pide menor que 0, estricto: en las raíces da 0, así que no entran.' : 'Pide mayor o igual que 0: en las raíces da 0, así que entran.', n(M(lt ? `(${r}, ${s})` : `(−∞, ${r}] ∪ [${s}, +∞)`))]] };
    },
    supInf({ j, w, k, a, b }, ok) {
      const D = [['0, &nbsp; 1/2, &nbsp; 2/3, &nbsp; 3/4, …', 'Empiezan en 0 y crecen, cada vez más cerca de 1.', 'Se acercan a 1 todo lo que quieras, aunque nunca lo tocan. No hace falta tocarlo para ser supremo.', 'El más chico es el primero, 0.'],
        ['1, &nbsp; 1/2, &nbsp; 1/3, &nbsp; 1/4, …', 'Empiezan en 1 y bajan, cada vez más cerca de 0.', 'El más grande es el primero, 1.', 'Se acercan a 0 todo lo que quieras, aunque nunca lo tocan. No hace falta tocarlo para ser ínfimo.'],
        [`${M(a)} < x ≤ ${M(b)}`, `Van desde ${M(a)} hasta ${M(b)}.`, `Ninguno se pasa de ${M(b)}, y ${M(b)} está.`, `Todos son mayores que ${M(a)}. No está en el conjunto, pero hay números tan cerca como quieras.`],
        [`−${k} < x < ${k}`, `Que x² sea menor que ${k * k} es lo mismo que estar entre −${k} y ${k}.`, `Ninguno se pasa de ${k}, y hay números tan cerca como quieras.`, `Ninguno baja de −${k}, y hay números tan cerca como quieras.`],
        ['−1, &nbsp; 1/2, &nbsp; −1/3, &nbsp; 1/4, …', 'Van alternando el signo y se achican.', 'El más grande es el segundo, 1/2. Los que siguen son más chicos.', 'El más chico es el primero, −1. Los que siguen están más cerca de 0.'],
        ['1/2, &nbsp; 2/3, &nbsp; 3/4, &nbsp; 4/5, …', 'Empiezan en 1/2 y crecen, cada vez más cerca de 1.', 'Se acercan a 1 todo lo que quieras, aunque nunca lo tocan. No hace falta tocarlo para ser supremo.', 'El más chico es el primero, 1/2.']][j];
      return { ini: `<small>${w ? 'supremo' : 'ínfimo'} de</small> A`, p: [
        [j === 2 || j === 3 ? 'Lo escribís como un tramo de la recta' : 'Escribís los primeros elementos', j === 2 || j === 3 ? 'Así se ve dónde empieza y dónde termina.' : 'Reemplazás n por 1, 2, 3 y 4.', n(D[0])],
        ['Mirás hacia dónde van', D[1], t(D[0])],
        [w ? 'Buscás el techo más bajo' : 'Buscás el piso más alto', w ? D[2] : D[3], n(ok)]] };
    },
    // ---------- 2 · funciones ----------
    compuesta({ a, b, c, k, fg }) {
      const f = x => a * x + b, g = x => x * x + c, F1 = x => sus(a, x, b), G1 = x => `${par(x)}²${tl(c)}`, [i, o, ti, to, ni, no] = fg ? [g, f, G1, F1, 'g', 'f'] : [f, g, F1, G1, 'f', 'g'], m = i(k);
      return { ini: `(${no} ∘ ${ni})(${M(k)}) = ${no}(${t(`${ni}(${M(k)})`)})`, p: [
        [`Empezás por la de adentro: ${ni}`, `Es la que recibe el ${M(k)}. Cambiás la x por ese número.`, `${ni}(${M(k)}) = ${t(n(ti(k)))}`],
        ['Hacés la cuenta', `Ese resultado es lo que entra en ${no}.`, `${ni}(${M(k)}) = ${t(N(m))}`, `${ti(k)} = ${M(m)}`],
        [`Ahora ${no}, con el ${M(m)}`, `Cambiás la x de ${no} por lo que te dio.`, `${no}(${M(m)}) = ${t(n(to(m)))}`],
        ['Hacés la cuenta', 'Es el resultado final.', N(o(m)), `${to(m)} = ${M(o(m))}`]] };
    },
    inversa({ a, b }) {
      const g = `(x${tl(-b)})`;
      return { ini: `y = ${M(a)}x${t(tl(b))}`, p: [
        [quitar(b), 'Querés despejar la x. Empezás por lo que está más lejos.', `y${n(tl(-b))} = ${t(M(a))}x`],
        [`Dividís los dos lados por ${M(a)}`, `Se divide todo el lado izquierdo, por eso va entre paréntesis.`, `${n(`(y${tl(-b)})/${M(a)}`)} = x`],
        ['Cambiás los nombres', 'La inversa se escribe con x como entrada.', `f⁻¹(x) = ${n(`${g}/${M(a)}`)}`]] };
    },
    dominio2({ i, k }, ok) {
      const q = k * k, D = [
        [`√(${t(`x² − ${q}`)})`, 'No hay raíz cuadrada de un negativo: lo de adentro tiene que ser 0 o más.', `x² − ${q} ≥ 0`, `x² ≥ ${q}`, `El cuadrado llega a ${q} en ${k} y en −${k}. Afuera de esos dos es más grande.`, 0],
        [F(1, t(`x² − ${q}`)), 'No se puede dividir por 0: lo de abajo tiene que ser distinto de 0.', `x² − ${q} ≠ 0`, `x² ≠ ${q}`, `El cuadrado vale ${q} solo en ${k} y en −${k}. Sacás esos dos.`, 1],
        [`√(${t(`${q} − x²`)})`, 'No hay raíz cuadrada de un negativo: lo de adentro tiene que ser 0 o más.', `${q} − x² ≥ 0`, `x² ≤ ${q}`, `El cuadrado llega a ${q} en ${k} y en −${k}. Entre esos dos es más chico, y los bordes entran.`, 2],
        [F(1, t(`√(${q} − x²)`)), 'Hay raíz y además está abajo: lo de adentro tiene que ser mayor que 0. Ni negativo ni 0.', `${q} − x² > 0`, `x² < ${q}`, `El cuadrado llega a ${q} en ${k} y en −${k}. Entre esos dos es más chico, y los bordes no entran.`, 3]][i];
      return { ini: `f(x) = ${D[0]}`, p: [['Buscás qué puede fallar', D[1], n(D[2])], [`Pasás el ${q} al otro lado`, 'La x² queda sola.', n(D[3])], ['Mirás qué números lo cumplen', D[4], n(ok)]] };
    },
    paridad({ f, k }, ok) {
      const D = { 'x³ − x': ['(−x)³ − (−x)', '−x³ + x'], 'x⁴ + cos x': ['(−x)⁴ + cos(−x)', 'x⁴ + cos x'], 'x² + x': ['(−x)² + (−x)', 'x² − x'], 'x·sen x': ['(−x)·sen(−x)', 'x·sen x'], 'x·cos x': ['(−x)·cos(−x)', '−x·cos x'], 'sen x + cos x': ['sen(−x) + cos(−x)', '−sen x + cos x'], '|x| − x²': ['|−x| − (−x)²', '|x| − x²'], 'x⁵ + 3x': ['(−x)⁵ + 3·(−x)', '−x⁵ − 3x'], 'x + 1': ['(−x) + 1', '−x + 1'], 'sen(x²)': ['sen((−x)²)', 'sen(x²)'], 'sen³x': ['(sen(−x))³', '−sen³x'] }[f];
      return { ini: `f(${t('x')}) = ${f}`, p: [
        ['Cambiás cada x por −x', 'Va entre paréntesis para no perder el signo.', `f(−x) = ${t(n(D[0]))}`],
        ['Simplificás los signos', `Con exponente par el menos se va; con impar, queda.${/sen|cos/.test(f) ? ' El coseno no cambia: cos(−x) = cos x. El seno sí: sen(−x) = −sen x.' : ''}`, `f(−x) = ${n(D[1])}`],
        ['Lo comparás con f(x)', ['Quedó igual a f(x): es par.', 'Quedó todo con el signo cambiado, o sea −f(x): es impar.', 'No quedó igual, y tampoco cambió todo de signo: no es ninguna de las dos.'][k], n(ok)]] };
    },
    trig({ d, s, c, sen }) {
      const a = radStr(d), fn = sen ? 'sen' : 'cos', v = sen ? s : c, [num, den] = a.split('/'), P1 = ['Pasás el ángulo a grados', 'π son 180°.', `${fn} ${n(d + '°')}`, `${num.replace('π', num === 'π' ? '180°' : '·180°')}${den ? ' : ' + den : ''} = ${d}°`];
      if (d % 90 === 0) return { ini: `${fn}(${t(a)})`, p: [P1, ['Ubicás el punto en el círculo de radio 1', `${d}° está justo sobre un eje.`, `<small>punto</small> ${n(`(${c}, ${s})`)}`], [`Leés ${sen ? 'la altura' : 'el ancho'}`, sen ? 'El seno es la segunda coordenada, la y.' : 'El coseno es la primera coordenada, la x.', n(v)]] };
      const q = Math.ceil(d / 90), r = q === 1 ? d : q === 2 ? 180 - d : q === 3 ? d - 180 : 360 - d, abs = v.replace('−', ''), neg = v !== abs;
      const p = [P1]; if (q > 1) p.push(['Buscás el ángulo parecido del primer cuadrante', `${d}° cae en el cuadrante ${q}. Medís cuánto le falta o le sobra hasta el eje horizontal.`, `${fn} ${t(n(r + '°'))}`, q === 2 ? `180° − ${d}° = ${r}°` : q === 3 ? `${d}° − 180° = ${r}°` : `360° − ${d}° = ${r}°`]);
      p.push(['Usás el valor notable', `Son los de 30°, 45° y 60°.`, q > 1 ? `${fn} ${r}° = ${t(n(abs))}` : n(abs)]);
      if (q > 1) p.push(['Le ponés el signo del cuadrante', sen ? `El seno es la altura: en el cuadrante ${q} el punto está ${neg ? 'abajo, es negativo' : 'arriba, es positivo'}.` : `El coseno es el ancho: en el cuadrante ${q} el punto está ${neg ? 'a la izquierda, es negativo' : 'a la derecha, es positivo'}.`, n(v)]);
      return { ini: `${fn}(${t(a)})`, p };
    },
    // ---------- 3 · sucesiones ----------
    limCociente({ v, a, b, c, d }, ok) {
      const de = `${M(c)}${so(d, v === 0 ? 'n' : 'n²')}`, nu = [`${M(a)}${so(b, 'n²')}`, `${M(a)}/n${so(b, 'n²')}`, `${kx(a).replace('x', 'n')}${so(b, 'n²')}`][v], p0 = [poly([a, b], ['n²', '']), poly([a, b], ['n', '']), poly([a, b], ['n³', ''])][v], q0 = v === 0 ? poly([c, d], ['n²', 'n']) : poly([c, d], ['n²', '']);
      const p = [['Dividís arriba y abajo por n²', 'Es la potencia más grande de abajo. Dividir las dos partes por lo mismo no cambia la fracción.', F(t(n(nu)), t(n(de)))],
        ['Tachás lo que tiene n abajo', 'Un número dividido algo que crece sin parar tiende a 0.', v === 2 ? `${F(t(kx(a).replace('x', 'n')), M(c))}` : F(n(v ? 0 : M(a)), n(M(c)))]];
      if (v === 0) p.push(...simp(a, c)); else if (v === 1) p.push(['Hacés la división', `0 dividido ${M(c)}.`, n(0)]);
      else p.push(['Mirás qué pasa cuando n crece', `Arriba crece sin parar y abajo queda ${M(c)}. ${a * c > 0 ? 'Los dos tienen el mismo signo: va para +∞.' : 'Tienen signos distintos: va para −∞.'}`, n(ok)]);
      return { ini: `${lim('n→∞')} ${F(p0, q0)}`, p };
    },
    limPotencia({ s }, ok) {
      const D = { '(1/2)ⁿ': ['1/2', '1/2, &nbsp; 1/4, &nbsp; 1/8, …', 'Cada uno es la mitad del anterior: se acercan a 0.'], '(−1/3)ⁿ': ['−1/3', '−1/3, &nbsp; 1/9, &nbsp; −1/27, …', 'El signo va y viene, pero cada vez están más cerca de 0.'], '2ⁿ': ['2', '2, &nbsp; 4, &nbsp; 8, &nbsp; 16, …', 'Se duplican siempre: crecen sin techo.'], '(−1)ⁿ': ['−1', '−1, &nbsp; 1, &nbsp; −1, &nbsp; 1, …', 'Saltan entre −1 y 1 para siempre: no se acercan a un solo número.'], '(−2)ⁿ': ['−2', '−2, &nbsp; 4, &nbsp; −8, &nbsp; 16, …', 'Saltan de signo y cada vez son más grandes: no se acercan a nada.'], '1ⁿ': ['1', '1, &nbsp; 1, &nbsp; 1, …', 'Son todos iguales.'] }[s];
      return { ini: `aₙ = ${s}`, p: [['Mirás qué número se eleva', 'Es el que se multiplica por sí mismo una y otra vez.', `r = ${n(D[0])}`], ['Escribís los primeros términos', 'Reemplazás n por 1, 2, 3…', t(n(D[1]))], ['Mirás hacia dónde van', D[2], n(ok)]] };
    },
    limE({ k }, ok) {
      return { ini: `${lim('n→∞')} (1 ${t(`${k < 0 ? '−' : '+'} ${Math.abs(k)}/n`)})ⁿ`, p: [
        ['Reconocés el límite notable', 'La base tiende a 1 y el exponente a infinito: no alcanza con reemplazar.', `(1 + ${t('x')}/n)ⁿ → e${sup(t('x'))}`],
        ['Comparás para saber cuánto vale x', 'Es el número que está arriba de la n, con su signo.', `x = ${N(k)}`],
        ['Lo ponés en el exponente', k === 1 ? 'e elevado a la 1 es e.' : 'Ese es el límite.', n(ok)]] };
    },
    limRecursiva({ m, c }) {
      return { ini: `aₙ₊₁ = √(${c} + aₙ)`, p: [
        ['Le ponés L al límite', 'Si la sucesión se acerca a L, el término siguiente también. Cambiás los dos por L.', `${n('L')} = ${t(`√(${c} + ${n('L')})`)}`],
        ['Elevás al cuadrado los dos lados', 'Así se va la raíz.', `${n('L²')} = ${t(n(`${c} + L`))}`],
        ['Pasás todo a un lado', 'Queda una cuadrática igualada a 0.', `${t(`L² − L − ${c}`)} = 0`],
        ['Factorizás', `Dos números que sumados den 1 y multiplicados −${c}: ${m} y −${m - 1}.`, `${n(`(L − ${m})`)}${n(`(L + ${m - 1})`)} = 0`],
        ['Elegís la que sirve', `Las soluciones son ${m} y −${m - 1}. Una raíz cuadrada no da negativo: queda la positiva.`, `L = ${n(m)}`]], ver: `√(${c} + ${m}) = √${c + m} = ${m}`, e: [{ L: m }] };
    },
    // ---------- 4 · límites ----------
    limFactor({ a, b }) {
      const l = lim('x→' + M(a));
      return { ini: `${l} ${F(poly([1, -(a + b), a * b], ['x²', 'x', '']), xm(a))}`, p: [
        [`Probás reemplazar x por ${M(a)}`, 'Da 0 arriba y 0 abajo. No es el resultado: avisa que hay algo para simplificar.', F(n(0), n(0))],
        ['Factorizás lo de arriba', `Como en ${M(a)} da 0, uno de los factores es (${xm(a)}).`, F(`${t(`(${xm(a)})`)}·${n(`(${xm(b)})`)}`, t(`(${xm(a)})`))],
        [`Simplificás (${xm(a)})`, `Está arriba y abajo. Se puede porque x se acerca a ${M(a)} pero no es ${M(a)}.`, `${l} (${t(n(xm(b)))})`],
        [`Ahora sí reemplazás x por ${M(a)}`, 'Ya no hay ninguna división por 0.', N(a - b), `${M(a)}${tl(-b) || ' − 0'} = ${M(a - b)}`]] };
    },
    limSeno({ k, m }) {
      const s = j => `sen(${kx(j)})`;
      if (m === undefined) {
        if (k === 1) return { ini: `${L0} ${F(s(1), 'x')}`, p: [['Probás reemplazar x por 0', 'Da 0 arriba y 0 abajo: hay que hacer algo más.', F(n(0), n(0))], ['Reconocés el límite notable', NOT + ' Acá u es justo x.', n(1)]] };
        return { ini: `${L0} ${F(s(k), 'x')}`, p: [['Probás reemplazar x por 0', 'Da 0 arriba y 0 abajo: hay que hacer algo más.', F(n(0), n(0))],
          [`Multiplicás arriba y abajo por ${M(k)}`, `Querés que abajo quede lo mismo que hay adentro del seno: ${kx(k)}.`, `${n(M(k))}·${t(F(s(k), n(kx(k))))}`], ['Usás el límite notable', NOT, `${M(k)}·${t(n(1))}`], ['Multiplicás', 'Es el resultado.', N(k), `${M(k)}·1 = ${M(k)}`]] };
      }
      return { ini: `${L0} ${F(s(k), s(m))}`, p: [['Probás reemplazar x por 0', 'Da 0 arriba y 0 abajo: hay que hacer algo más.', F(n(0), n(0))],
        ['A cada seno le ponés abajo lo que tiene adentro', `Para no cambiar nada, también multiplicás por ${kx(k)} arriba y por ${kx(m)} abajo.`, `${t(F(s(k), kx(k)))}·${t(F(kx(m), s(m)))}·${F(n(kx(k)), n(kx(m)))}`],
        ['Usás el límite notable en las dos primeras', 'Sen u dividido u tiende a 1, y dado vuelta también.', `${n(1)}·${n(1)}·${t(F(kx(k), kx(m)))}`],
        ['Simplificás la x', 'Está arriba y abajo.', F(N(k), N(m))], ...simp(k, m)] };
    },
    limConjugado({ k }) {
      const r = `√(x + ${k * k})`;
      return { ini: `${L0} ${F(t(`${r} − ${k}`), 'x')}`, p: [
        ['Probás reemplazar x por 0', 'Da 0 arriba y 0 abajo: hay que hacer algo más.', F(n(0), n(0)), `√${k * k} − ${k} = 0`],
        [`Multiplicás arriba y abajo por ${r} + ${k}`, 'Es lo mismo con el signo cambiado (el conjugado). Sirve para que se vaya la raíz.', F(t(`(${r} − ${k})·${n(`(${r} + ${k})`)}`), `x·${n(`(${r} + ${k})`)}`)],
        ['Resolvés arriba', `Diferencia por suma es diferencia de cuadrados: (x + ${k * k}) − ${k * k} = x.`, F(t(n('x')), `${t('x')}·(${r} + ${k})`)],
        ['Simplificás la x', 'Era lo que daba 0.', F(n(1), `${r} + ${k}`)],
        ['Ahora sí reemplazás x por 0', 'Ya no hay división por 0.', n(F(1, 2 * k)), `√${k * k} + ${k} = ${2 * k}`]] };
    },
    asintota({ a, p: b, q, vert }) {
      const nu = poly([a, b], ['x', '']), f = (x, y) => `f(x) = ${F(x, y)}`;
      if (vert) return { ini: f(nu, t(xm(q))), p: [
        ['Igualás lo de abajo a 0', 'Una asíntota vertical aparece donde se dividiría por 0.', `${xm(q)} = 0`], ['Despejás la x', 'Es el único lugar que puede ser.', `x = ${N(q)}`],
        ['Controlás que arriba no dé 0', `Da ${M(a * q + b)}, distinto de 0. Un número dividido algo casi 0 es enorme: hay asíntota.`, `x = ${N(q)}`, `${sus(a, q, b)} = ${M(a * q + b)}`]], e: [{ x: q }] };
      return { ini: f(nu, xm(q)), p: [
        ['Dividís arriba y abajo por x', 'Te interesa qué pasa cuando x es enorme.', F(n(`${M(a)}${so(b, 'x')}`), n(`1${so(-q, 'x')}`))],
        ['Tachás lo que tiene x abajo', 'Un número dividido algo enorme tiende a 0.', t(F(N(a), n(1)))], ['Hacés la división', 'La curva se acerca a esa altura.', `y = ${N(a)}`, `${M(a)} : 1 = ${M(a)}`]] };
    },
    limLateral({ a, der }, ok) {
      const e = a + (der ? .1 : -.1), z = der ? '0,1' : '−0,1';
      return { ini: `${lim('x→' + M(a) + (der ? '⁺' : '⁻'))} ${F(1, t(xm(a)))}`, p: [
        [`Elegís un número muy cerca de ${M(a)}, por ${der ? 'la derecha' : 'la izquierda'}`, `${der ? 'Un poquito más grande' : 'Un poquito más chico'}: por ejemplo ${M(dec(+e.toFixed(1)))}.`, `x = ${n(M(dec(+e.toFixed(1))))}`],
        ['Mirás qué queda abajo', `Un número chiquito y ${der ? 'positivo' : 'negativo'}.`, F(1, t(n(z)))],
        ['Te acercás más', 'Cuanto más chico es lo de abajo, más grande es el resultado. El signo no cambia.', lin(`1 : (${z}) = ${der ? 10 : '−10'}`, `1 : (${der ? '0,01' : '−0,01'}) = ${der ? 100 : '−100'}`)],
        ['Leés hacia dónde va', `Crece sin límite, ${der ? 'para el lado positivo' : 'para el lado negativo'}.`, n(ok)]] };
    },
    limCoseno: () => ({ ini: `${L0} ${F('1 − cos x', 'x²')}`, p: [
      ['Multiplicás arriba y abajo por 1 + cos x', 'Al reemplazar da 0 sobre 0. El conjugado ayuda a cambiar el coseno por un seno.', F(t(`(1 − cos x)·${n('(1 + cos x)')}`), `x²·${n('(1 + cos x)')}`)],
      ['Resolvés arriba', 'Queda 1 − cos²x, que es sen²x.', F(t(n('sen²x')), `${t('x²')}·(1 + cos x)`)],
      ['Separás en dos fracciones', 'Así aparece el límite notable, al cuadrado.', `${t(`(${n('sen x / x')})²`)}·${F(1, t('1 + cos x'))}`],
      ['Reemplazás x por 0', 'sen x / x tiende a 1, y cos 0 = 1.', `1²·${F(1, '1 + 1')} = ${n(F(1, 2))}`]] }),
    limEinf: () => ({ ini: `${lim('x→+∞')} (1 + ${t('1/x')})ˣ`, p: [
      ['Mirás qué pasa con cada parte', 'La base se acerca a 1, pero el exponente crece sin parar: se compensan, no da 1.', `(1 + ${n('0')}…)${sup(n('∞'))}`],
      ['Probás con números grandes', 'Se va acercando a un número fijo.', lin('x = 10: &nbsp; 2,594', 'x = 100: &nbsp; 2,705', 'x = 1000: &nbsp; 2,717')],
      ['Reconocés el número', 'Es el límite que define al número e ≈ 2,718.', n('e')]] }),
    limSenInf: () => ({ ini: `${lim('x→+∞')} ${F(t('sen x'), 'x')}`, p: [
      ['Mirás cuánto puede valer lo de arriba', 'El seno siempre está entre −1 y 1.', `−1 ≤ ${n('sen x')} ≤ 1`],
      ['Dividís todo por x', 'x es positivo, así que el orden no cambia.', `${t(n('−1/x'))} ≤ sen x / x ≤ ${t(n('1/x'))}`],
      ['Hacés crecer x', 'Los dos de las puntas tienden a 0 y aplastan al del medio.', n(0)]] }),
    // ---------- 5 · continuidad ----------
    contK({ a, b, c, k }) {
      const u = a * c + b, w = c * c;
      return { ini: lin(`<small>antes de ${M(c)}:</small> ${t(poly([a, b], ['x', '']))}`, `<small>desde ${M(c)}:</small> ${t('x² + k')}`), p: [
        [`Calculás a dónde llega el primer tramo en x = ${M(c)}`, `Cambiás la x por ${M(c)}.`, n(M(u)), `${sus(a, c, b)} = ${M(u)}`],
        ['Calculás dónde arranca el segundo', `También con x = ${M(c)}. Queda la k sin resolver.`, n(`${w} + k`), `${par(c)}² = ${w}`],
        ['Igualás los dos', 'Para que la curva no salte, tienen que coincidir.', `${w ? t(w) + ' + ' : ''}k = ${N(u)}`], ...(w ? [[`Restás ${w} en los dos lados`, 'La k queda sola.', `k = ${N(k)}`, `${M(u)} − ${w} = ${M(k)}`]] : [])], ver: `Con k = ${M(k)}: ${sus(a, c, b)} = ${par(c)}²${tl(k)}`, e: [{ k }] };
    },
    evitable({ r }) {
      return { ini: `f(x) = ${F(t(`x² − ${r * r}`), xm(r))}`, p: [
        ['Factorizás lo de arriba', `Es una diferencia de cuadrados: ${r * r} es ${Math.abs(r)}².`, F(`${t(`(${xm(r)})`)}·${n(`(${xm(-r)})`)}`, t(`(${xm(r)})`))],
        [`Simplificás (${xm(r)})`, `Se puede porque x no es ${M(r)}.`, `f(x) = ${n(xm(-r))}`],
        [`Mirás a dónde se acerca en x = ${M(r)}`, 'Ese es el hueco que hay que tapar.', t(N(2 * r)), `${M(r)}${tl(r)} = ${M(2 * r)}`],
        ['k tiene que ser ese número', 'Así el punto cae justo en el hueco y la curva no se corta.', `k = ${N(2 * r)}`]] };
    },
    bolzano({ m, k }) {
      const f = x => x ** 3 + x - m, L = []; for (let x = Math.min(0, k); x <= k + 1; x++) L.push(x);
      return { ini: `f(x) = x³ + x − ${m}`, p: [
        ['Probás con números enteros', 'Cambiás la x por cada uno y anotás cuánto da.', marca(L.map(x => [`f(${M(x)})`, M(f(x))]), i => L[i] >= k)],
        ['Buscás dónde cambia de signo', `En ${M(k)} ${f(k) ? 'es negativa' : 'vale 0'} y en ${k + 1} ya es positiva.`, `f(${M(k)}) = ${N(f(k))} &nbsp; f(${k + 1}) = ${N(f(k + 1))}`, `${par(k)}³${tl(k)} − ${m} = ${M(f(k))} &nbsp; ${par(k + 1)}³${tl(k + 1)} − ${m} = ${M(f(k + 1))}`],
        ['Usás Bolzano', f(k) ? 'Es continua: para pasar de negativa a positiva tiene que cruzar el 0.' : 'La raíz está justo en el borde del intervalo.', n(M(`[${k}, ${k + 1}]`))]] };
    },
    // ---------- 6 · derivadas ----------
    derPolinomio({ a, b, c, d, x0 }) {
      const D = poly([3 * a, 2 * b, c], ['x²', 'x', '']), S = [3 * a * x0 * x0, 2 * b * x0, c], v = S[0] + S[1] + S[2], x = par(x0);
      const sub = [`${M(3 * a)}·${x}²`, b && ` ${b < 0 ? '−' : '+'} ${Math.abs(2 * b)}·${x}`, tl(c)].filter(Boolean).join('');
      return { ini: `f(x) = ${poly([a, b, c, d], ['x³', 'x²', 'x', ''])}`, p: [
        ['Derivás término por término', 'El exponente baja a multiplicar y queda uno menos. El número solo desaparece.', `f′(x) = ${n(D)}`, `3·${par(a)} = ${M(3 * a)}${b ? ` &nbsp; 2·${par(b)} = ${M(2 * b)}` : ''}`],
        [`Cambiás x por ${M(x0)}`, 'Recién ahora: primero se deriva y después se reemplaza.', `f′(${M(x0)}) = ${t(n(sub))}`],
        ['Hacés la cuenta', 'Primero la potencia, después las multiplicaciones y al final las sumas.', `f′(${M(x0)}) = ${N(v)}`, `${suma(S.filter(y => y).length ? S.filter(y => y) : [0])} = ${M(v)}`]], e: [{ x: x0 }] };
    },
    derCadena({ a, b, k, x0 }) {
      const u = a * x0 + b, I0 = `(${poly([a, b], ['x', ''])})`, e = j => j === 1 ? '' : sup(j), v = k * a * u ** (k - 1);
      return { ini: `f(x) = ${t(I0)}${sup(k)}`, p: [
        ['Derivás la de afuera', `El ${k} baja a multiplicar y el exponente queda en ${k - 1}. Lo de adentro no se toca.`, `${n(k)}·${t(I0)}${n(e(k - 1))}`],
        ['Multiplicás por la derivada de lo de adentro', `La derivada de ${poly([a, b], ['x', ''])} es ${M(a)}. Esto es lo que más se olvida.`, `f′(x) = ${k}·${I0}${e(k - 1)}·${n(par(a))}`],
        [`Cambiás x por ${M(x0)}`, `Adentro da ${M(u)}.`, `f′(${M(x0)}) = ${t(`${k}·${n(par(u))}${e(k - 1)}·${par(a)}`)}`, `${sus(a, x0, b)} = ${M(u)}`],
        ['Hacés la cuenta', 'Primero la potencia y después las multiplicaciones.', `f′(${M(x0)}) = ${N(v)}`, `${k}·${par(u ** (k - 1))}·${par(a)} = ${M(v)}`]] };
    },
    derCociente({ p: a, q, x0 }) {
      const A = xm(-a), B = xm(-q), z = (x0 + q) ** 2;
      return { ini: `f(x) = ${F(A, B)}`, p: [
        ['Usás la regla del cociente', 'Derivada de arriba por la de abajo, menos la de arriba por la derivada de abajo; todo sobre la de abajo al cuadrado. Las dos derivadas valen 1.', `f′(x) = ${F(t(n(`1·(${B}) − (${A})·1`)), `(${B})²`)}`],
        ['Resolvés lo de arriba', 'Las x se cancelan.', `f′(x) = ${F(N(q - a), `(${t(B)})²`)}`, `${M(q)} − ${par(a)} = ${M(q - a)}`],
        [`Cambiás x por ${M(x0)}`, 'Solo queda x abajo.', `f′(${M(x0)}) = ${F(M(q - a), n(z))}`, `(${suma([x0, q])})² = ${z}`], ...simp(q - a, z, `f′(${M(x0)}) = `)] };
    },
    tangente({ b, c, x0 }) {
      const m = 2 * x0 + b, y0 = x0 * x0 + b * x0 + c, k = y0 - m * x0;
      return { ini: `f(x) = ${poly([1, b, c], ['x²', 'x', ''])} &nbsp; <small>en x = ${M(x0)}</small>`, p: [
        ['Derivás', 'La derivada da la inclinación en cada punto.', `f′(x) = ${n(poly([2, b], ['x', '']))}`],
        [`Calculás la pendiente en x = ${M(x0)}`, 'Es la m de la recta.', `m = ${N(m)}`, `2·${par(x0)}${tl(b)} = ${M(m)}`],
        ['Calculás la altura del punto', 'Esta vez en f, no en la derivada.', `<small>pasa por</small> ${n(pt(x0, y0))}`, `${par(x0)}²${b ? ` ${b < 0 ? '−' : '+'} ${Math.abs(b)}·${par(x0)}` : ''}${tl(c)} = ${M(y0)}`],
        ['Usás el punto para encontrar b', `En y = ${poly([m], ['x']) === '0' ? '0·x' : poly([m], ['x'])} + b, cambiás x e y por los del punto.`, `b = ${N(k)}`, `${M(y0)} − ${par(m)}·${par(x0)} = ${M(k)}`],
        ['Escribís la recta', 'La pendiente con la x, y después b.', `y = ${n(poly([m, k], ['x', '']))}`]], ver: `Con x = ${M(x0)}: ${sus(m, x0, k)} = ${M(y0)}` };
    },
    derSeno: () => der('f(x) = sen x', '', [['Escribís la definición de derivada', 'Cuánto cambia f cuando te movés un poquito h, dividido h.', F(`${t('sen(x + h)')} − sen x`, 'h')], ['Abrís el seno de la suma', 'sen(x + h) = sen x·cos h + cos x·sen h.', F(`${n('sen x·cos h + cos x·sen h')} − sen x`, 'h')], ['Agrupás', 'Lo que tiene sen x por un lado y lo que tiene cos x por el otro.', `sen x·${t(F('cos h − 1', 'h'))} + cos x·${t(F('sen h', 'h'))}`], ['Hacés tender h a 0', 'La primera fracción tiende a 0 y la segunda a 1.', `sen x·${n(0)} + cos x·${n(1)}`], ['Queda uno solo', 'Lo que se multiplica por 0 desaparece.', n('cos x')]]),
    derCoseno: () => der('f(x) = cos x', '', [['Escribís la definición de derivada', 'Cuánto cambia f cuando te movés un poquito h, dividido h.', F(`${t('cos(x + h)')} − cos x`, 'h')], ['Abrís el coseno de la suma', 'cos(x + h) = cos x·cos h − sen x·sen h. Ojo con el menos.', F(`${n('cos x·cos h − sen x·sen h')} − cos x`, 'h')], ['Agrupás', 'Lo que tiene cos x por un lado y lo que tiene sen x por el otro.', `cos x·${t(F('cos h − 1', 'h'))} − sen x·${t(F('sen h', 'h'))}`], ['Hacés tender h a 0', 'La primera fracción tiende a 0 y la segunda a 1.', `cos x·${n(0)} − sen x·${n(1)}`], ['Queda uno solo', 'El menos queda adelante.', n('−sen x')]]),
    derTangente: () => der('f(x) = tg x', '', [['La escribís como cociente', 'La tangente es seno dividido coseno.', F(n('sen x'), n('cos x'))], ['Usás la regla del cociente', 'Derivada de arriba por la de abajo, menos la de arriba por la derivada de abajo; todo sobre la de abajo al cuadrado.', F(t(n('cos x·cos x − sen x·(−sen x)')), 'cos²x')], ['Resolvés lo de arriba', 'Menos por menos da más.', F(t(n('cos²x + sen²x')), 'cos²x')], ['Usás que cos²x + sen²x = 1', 'Es Pitágoras en el círculo de radio 1.', n('1/cos²x')]]),
    derArctg: () => der('y = arctg x', '', [['La das vuelta', 'Si y es el arco tangente de x, entonces x es la tangente de y.', `${t('tg y')} = x`], ['Derivás los dos lados respecto de x', 'La derivada de tg y es 1/cos²y, y por la cadena se multiplica por y′.', `${F(1, 'cos²y')}·${n('y′')} = ${n(1)}`], ['Despejás y′', 'Pasa multiplicando.', `y′ = ${t(n('cos²y'))}`], ['Lo escribís con x', 'cos²y es 1/(1 + tg²y), y tg y es x.', n('1/(1 + x²)')]]),
    derRaiz: () => der('f(x) = √x', '', [['La escribís como potencia', 'Raíz cuadrada es elevar a 1/2.', `x${sup(n('1/2'))}`], ['Bajás el exponente y le restás 1', '1/2 − 1 = −1/2.', `${n('1/2')}·x${sup(t(n('−1/2')))}`, '1/2 − 1 = −1/2'], ['El exponente negativo pasa abajo', 'Y x elevado a 1/2 vuelve a ser √x.', n('1/(2√x)')]]),
    antiderivada: () => der('3x² + 2x', 'la derivada de x³ + x² + 5 es 3x² + 2x', [['Buscás qué derivada da 3x²', 'Al derivar, el exponente baja uno. Tiene que haber sido x³.', `${n('x³')} → 3x²`], ['Buscás qué derivada da 2x', 'Tiene que haber sido x².', `${n('x²')} → 2x`], ['Las sumás, con cualquier número al final', 'La derivada de un número solo es 0, así que se puede agregar el que quieras.', n('x³ + x² + 5')]]),
    // ---------- 7 · significado de la derivada ----------
    signoDer({ lo, hi, v }, ok) {
      return { ini: `f′(x) = ${t(`(${xm(lo)})`)}${t(`(${xm(hi)})`)}`, p: [
        ['Buscás dónde f′ vale 0', 'Un producto es 0 cuando alguno de los paréntesis es 0.', `x = ${N(lo)} &nbsp; x = ${N(hi)}`],
        ['Mirás el signo en cada tramo', 'Entre los dos, un paréntesis es positivo y el otro negativo: f′ es negativa. Afuera es positiva.', marca([[`x < ${M(lo)}`, 'f′ + , sube'], [`${M(lo)} < x < ${M(hi)}`, 'f′ − , baja'], [`x > ${M(hi)}`, 'f′ + , sube']], i => v === 1 ? i === 1 : v === 2 ? i !== 1 : i < 2)],
        v === 0 ? ['Buscás dónde deja de subir y empieza a bajar', `Eso es una cima, y pasa en ${M(lo)}. En ${M(hi)} pasa al revés: es un mínimo.`, n(ok)] : v === 1 ? ['Te quedás con el tramo que baja', 'Decreciente es donde f′ es negativa.', n(ok)] : ['Te quedás con los tramos que suben', 'Creciente es donde f′ es positiva.', n(ok)]] };
    },
    hopitalCos({ k }) {
      return { ini: `${L0} ${F(`1 − cos(${kx(k)})`, 'x²')}`, p: [
        ['Probás reemplazar x por 0', 'Da 0 sobre 0: se puede usar L’Hôpital.', F(n(0), n(0))],
        ['Derivás arriba y abajo, por separado', `Arriba, por la cadena, sale un ${M(k)} multiplicando.`, F(n(`${M(k)}·sen(${kx(k)})`), n('2x'))],
        ['Sigue dando 0 sobre 0: derivás otra vez', `Sale otro ${M(k)}: ${par(k)}·${par(k)} = ${k * k}.`, F(n(`${k * k}·${t(`cos(${kx(k)})`)}`), n(2))],
        ['Ahora sí reemplazás x por 0', 'cos 0 = 1.', n(F(k * k, 2))], ...simp(k * k, 2)] };
    },
    hopitalTg({ k }) {
      return { ini: `${L0} ${F(`tg(${kx(k)})`, 'x')}`, p: [
        ['Probás reemplazar x por 0', 'Da 0 sobre 0: se puede usar L’Hôpital.', F(n(0), n(0))],
        ['Derivás arriba y abajo, por separado', `La derivada de la tangente es 1/cos², y por la cadena se multiplica por ${M(k)}.`, F(n(`${M(k)}/${t(`cos²(${kx(k)})`)}`), n(1))],
        ['Reemplazás x por 0', 'cos 0 = 1, así que abajo queda 1.', N(k), `${M(k)} : 1² = ${M(k)}`]] };
    },
    valorMedio({ a, b }) {
      const m = a + b;
      return { ini: `f(x) = x² &nbsp; <small>en</small> [${M(a)}, ${M(b)}]`, p: [
        ['Calculás la inclinación promedio', 'Cuánto subió en total, dividido cuánto avanzó.', F(n(`${b * b} − ${a * a}`), n(b - a)), `${par(b)}² = ${b * b} &nbsp; ${par(a)}² = ${a * a} &nbsp; ${M(b)} − ${par(a)} = ${b - a}`],
        ['Hacés la cuenta', 'Esa es la pendiente que buscás.', N(m), `(${b * b} − ${a * a}) : ${b - a} = ${M(m)}`],
        ['Buscás dónde la derivada vale lo mismo', 'La derivada de x² es 2x. En el punto c es 2c.', `${t(n('2'))}c = ${M(m)}`],
        dividir(2, m, 'c')], ver: `Con c = ${M(m / 2)}: 2·${par(m / 2)} = ${M(m)}`, e: [{ c: m / 2 }] };
    },
    inflexion({ h, c }) {
      return { ini: `f(x) = ${poly([1, -3 * h, c], ['x³', 'x²', 'x'])}`, p: [
        ['Derivás una vez', 'Los exponentes bajan a multiplicar.', `f′(x) = ${n(poly([3, -6 * h, c], ['x²', 'x', '']))}`],
        ['Derivás otra vez', 'La segunda derivada dice para qué lado se curva.', `f″(x) = ${t(n(poly([6, -6 * h], ['x', ''])))}`],
        ['La igualás a 0', 'La curvatura cambia donde f″ pasa por 0.', `6x${t(tl(-6 * h))} = 0`],
        ['Despejás la x', `Antes de ${M(h)}, f″ es negativa; después, positiva. Cambia de signo: es punto de inflexión.`, `x = ${N(h)}`, `${M(6 * h)} : 6 = ${M(h)}`]], e: [{ x: h }] };
    },
    extremo({ h, a, b, w }) {
      const f = x => x * x - 2 * h * x, L = [a, h, b], g = x => `${par(x)}²${h ? ` ${h > 0 ? '−' : '+'} ${Math.abs(2 * h)}·${par(x)}` : ''}`, v = w ? Math.max(f(a), f(b)) : f(h);
      return { ini: `f(x) = ${poly([1, -2 * h], ['x²', 'x'])} &nbsp; <small>en</small> [${M(a)}, ${M(b)}]`, p: [
        ['Buscás los puntos críticos', 'Derivás e igualás a 0.', `${poly([2, -2 * h], ['x', ''])} = 0 &nbsp; → &nbsp; x = ${N(h)}`],
        ['Hacés la lista de candidatos', `El punto crítico y los dos bordes. ${M(h)} está adentro del intervalo.`, L.map(x => t(N(x))).join(' &nbsp; ')],
        ['Calculás f en cada uno', 'En f, no en la derivada.', marca(L.map(x => [`f(${M(x)})`, M(f(x))]), i => f(L[i]) === v), L.map(x => `${g(x)} = ${M(f(x))}`).join(' &nbsp; ')],
        [w ? 'Elegís el más grande' : 'Elegís el más chico', 'Te piden el valor de f, no la x.', N(v)]] };
    }
  };
});
