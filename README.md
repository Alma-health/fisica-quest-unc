# Física Quest UNC

Las 7 materias del primer año de la Licenciatura en Física (FaMAF, UNC) en una sola app.

## Estructura

```
app/
  index.html            pantallas: mapa del año, mapa de materia, batalla
  css/app.css           único CSS
  js/helpers.js         helpers unificados (R, P, Q, fr, poly, mx, cx…) + registro FQ
  js/materias/*.js      una materia por archivo: solo REG (datos) y G (generadores)
  js/metodos/*.js       explicaciones fáciles por generador (misma forma que G): [qué te piden, analogía, [pasos]]. Se generan desde juegos/ con tools/extraer-explicaciones.js
  js/engine.js          motor: mapas, batalla, sprites, progreso, migración
  js/evolucion.js       animación cuando el héroe cambia de forma; sus sonidos están en assets/audio (ElevenLabs)
  js/golpes.js          chispas de cada golpe y enemigos que se deshacen en brasas (FQ.golpe, un canvas sobre la arena)
  js/reliquia.js        reliquia 3D del inicio: siete piezas que se arman al bajar (cuadros ya renderizados en assets/reliquia)
  js/mundo/aspecto.js   aspecto de los mundos 3D: texturas dibujadas en el momento, piedra, lava, cielo, fuego y revelado de la imagen
  js/mundo/motor.js     mundo 3D de una materia: isla, camino, cámara, héroe y guardianes (si no hay 3D, queda la lista)
  assets/modelos/       personajes 3D con huesos (.bin + textura); el formato está explicado en js/mundo/motor.js. Héroe y villanos: Meshy, CC BY 4.0. Si uno falta, el motor usa el dibujo
  js/mundo/islas/       el paisaje de cada materia; para sumar una: copiar 01-nivelacion.js, cambiar el id en FQ.islas y agregarla en index.html y en sw.js
  js/lib/               Three.js r128, se carga recién al abrir la primera isla
  js/resolucion.js      «Desarmala paso a paso»: de cómo empieza la cuenta a cómo termina, las piezas y los tipos de Nivelación
  js/resoluciones/      los tipos de las otras seis materias, un archivo por materia
  assets/video/victoria.mp4  animación al superar una región (engine.js, victoria())
  explicacion-visual/   modo «Ver cómo se resuelve»: motor.js, piezas.js, estilo.css y una explicación por archivo en contenido/
juegos/                 los 7 HTML originales (solo referencia)
test/generadores.test.js
tools/extraer-materias.js  migración única desde juegos/ (no volver a correrla: pisaría arreglos)
tools/servir.js         servidor local para probar
tools/recortar.js       recorta un personaje de su lámina y lo guarda como WebP transparente
tools/reliquia.js       renderiza la reliquia 3D (escena en tools/reliquia.html) y guarda sus láminas en app/assets/reliquia
```

Para agregar o editar preguntas: tocá `app/js/materias/<materia>.js`. Cada generador devuelve `{q, ok, opts, exp}`. Si agregás un generador, agregá también su explicación en la `const K` de `juegos/<materia>.html`, en la misma posición, y corré `node tools/extraer-explicaciones.js` (el test verifica que estén todas).

## Explicación visual (3D)

Después de responder, algunas preguntas muestran **Ver cómo se resuelve**: la cuenta paso a paso con una escena 3D y los números de esa pregunta. Three.js y KaTeX se bajan de cdnjs la primera vez que se abre (ahí hace falta internet) y después quedan guardados.

Para agregar una explicación no se toca el motor:

1. Creá `app/explicacion-visual/contenido/<id>.js`:

```js
FQ.explicacion({
  id: 'mi-tema', materia: 'nivelacion', titulo: 'Mi tema',
  capas: { ejes: ['Ejes', '#A89C90'], curva: ['Curva', '#6FB7E8'] },   // leyenda: clave → [nombre, color]
  ejemplo: { a: 2 },                                                   // datos de muestra para los tests
  pasos: ({ a }) => [                                                  // o una lista fija, si no depende de los números
    { titulo: 'Qué dibuja', latex: `y = ${a}x^2`, resaltado: `${a}`,  // resaltado: pedazo exacto del latex (o lista)
      texto: 'Qué se hizo y por qué.', datos: ['Dato clave.'], recorda: 'La idea para recordar.',
      escena: {
        objetos: [
          { id: 'graf', tipo: 'grafico', x: [-3, 3], y: [0, 6] },
          { id: 'c', tipo: 'curva', capa: 'curva', color: '#6FB7E8', f: x => a * x * x, x: [-1.5, 1.5] }
        ],
        camara: { centro: [0, 3, 0], caja: [3.5, 3.5], giro: -20, alto: 15 }   // caja: medio ancho y medio alto que tienen que entrar; ángulos en grados
      } }
    // … al menos 2 pasos. El mismo id en dos pasos seguidos es el mismo objeto: se transforma de uno a otro.
  ]
});
```

2. Sumá el archivo a `app/index.html` y a `SHELL` en `app/sw.js`, y subí `VERSION`.
3. Enganchala en el generador de la materia: `return vis(Q(…), 'mi-tema', { a })`.
4. Corré `node test/explicaciones.test.js`: avisa si falta un campo, si lo resaltado no está en la ecuación o si algún número sale mal.

Piezas: `flecha` y `segmento` (desde, hasta), `punto` (pos), `plano` (centro, u, v), `curva` (f, x), `etiqueta` (pos, texto o latex), `eje` (desde, hasta, nombre), `bloque` (pos, lados, giro), `grilla` y `grafico` (x, y). Los detalles están en `piezas.js`.

### Escenas con movimiento

Cualquier pieza simple puede moverse: se le agrega `en: t => ({ lo que cambia })` y a la escena `tiempo: FQ.vis.reloj(duración)`. `t` son los segundos del problema; en pantalla dura entre 2 y 3,6 segundos y se repite.

```js
escena: { tiempo: FQ.vis.reloj(3), objetos: [
  { id: 'p', tipo: 'punto', capa: 'piedra', pos: [0, 45, 0], en: t => ({ pos: [6 * t, 45 - 5 * t * t, 0] }) }
], camara: … }
```

- En `t = 0`, `en` tiene que dar lo mismo que el objeto quieto: si no, salta al cambiar de paso (el test lo revisa).
- Con «reducir movimiento» activado en el sistema no arranca solo: queda el botón **Ver el movimiento**.
- Ejemplos: `tiro-horizontal.js`, `tiro-oblicuo.js` y `plano-inclinado.js`.

## Uso

```
node tools/servir.js          # http://localhost:5173
node test/generadores.test.js # 5000 llamadas por generador, timeout de 120 s por materia
node test/explicaciones.test.js # explicaciones visuales
node test/resolucion.test.js  # recalcula cada renglón de las resoluciones paso a paso
```

`index.html` también se puede abrir directo con doble clic (no usa módulos ES).

## Resolución paso a paso

Para que una pregunta se pueda desarmar, la pregunta lleva `r: ['tipo', {números}]` (en Nivelación, dentro de su anatomía; en las demás, el sexto dato de `Q`). El tipo se define en `app/js/resolucion.js` o, con `FQ.resolver`, en `app/js/resoluciones/`: `ini` (cómo empieza), `p` (pasos: qué hacés, por qué, cómo queda, la cuenta) y `ver` (comprobación). `t(…)` marca lo que se toca en el paso siguiente y `n(…)` lo que cambió. `test/resolucion.test.js` recalcula todas las cuentas; con un tercer argumento (`300 x`) lista lo que hay que revisar a ojo. Las preguntas de teoría no llevan resolución.

## Progreso

- Se guarda en `localStorage['fqunc1']`: XP global y `done`/`best` por materia.
- Al cargar se importan las claves viejas (`nq1`, `aq1`, `an1q1`, `ifq1`, `a2q1`, `an2q1`, `fg1q1`): se suma su XP y se unen regiones y récords. Cada clave se importa una sola vez.
- Desbloqueo: la Nivelación abre las materias del 1° cuatrimestre; Álgebra II necesita Álgebra I, Análisis II necesita Análisis I y Física General I necesita Introducción a la Física y Análisis I. El **modo libre** abre todo (materias y regiones).

## PWA (app descargable)

- `app/manifest.webmanifest`, `app/sw.js` (funciona sin conexión) y `app/js/pwa.js` (botón **Instalar la app**, ayuda para iPhone y aviso **Actualizar** cuando hay versión nueva).
- Íconos en `app/icons/`, generados con `node tools/iconos.js` (usa Chrome o Edge en modo headless).
- **Cada vez que cambies un archivo de `app/`, subí `VERSION` en `app/sw.js`** (`fq-v1` → `fq-v2`…). Si no, los usuarios instalados siguen con la versión vieja guardada.
- `node test/pwa.test.js` verifica que el service worker precachee todos los archivos y que el manifest y los íconos estén en orden.
- Para instalarla hace falta servirla por **HTTPS** (o `localhost`): abriendo `index.html` con doble clic se juega, pero no se instala ni anda sin conexión. Se puede publicar tal cual la carpeta `app/` en GitHub Pages, Netlify, Vercel o Cloudflare Pages.

## Publicación (GitHub Pages)

El sitio sale de la rama `gh-pages`, que tiene el contenido de `app/`. Para publicar cambios:

```
node test/generadores.test.js && node test/explicaciones.test.js && node test/resolucion.test.js && node test/pwa.test.js
git add -A && git commit -m "…" && git push
git push origin `git subtree split --prefix app main`:gh-pages --force
```

Acordate de subir `VERSION` en `app/sw.js` antes de publicar.

## Personajes

El héroe y los monstruos están en `app/assets/sprites/` y se reparten en `app/js/sprites.js`: cada región tiene tres peleas y `ENEMIGOS` tiene una lista por pelea (la tercera es la del jefe).

El héroe tiene tres formas (`heroe1` a `heroe3` y sus `retrato`) y evoluciona con las regiones superadas de **cada materia**: `forma()` en `engine.js` (un tercio: Despertado; dos tercios: Ascendido). Su ropa es del color del fondo de la lámina, así que se recorta con una silueta marcada a mano: `node tools/recortar.js lamina.webp heroe2 --silueta=heroe2 --caja=…` (puntos en `tools/siluetas.json`).

Para sumar un monstruo:

1. `node tools/recortar.js lamina.webp nombre --caja=0.06,0.04,0.94,0.965 --borrar=0.03,0.05,0.30,0.17` (`--caja` deja afuera el marco; `--borrar` tapa el título).
2. Agregá `{ f: 'nombre', n: 'Nombre visible', mira: 'izq' }` a la lista que corresponda.
3. Sumá el archivo a `SHELL` en `app/sw.js` y subí `VERSION`.

## Repaso

Los tipos de ejercicio que se fallan se guardan en `miss` (de 1 a 3 por tipo) y salen más seguido en esa región hasta que se responden bien sin ayuda.
