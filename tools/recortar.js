// Recorta un personaje de su lámina (fondo oscuro y liso) y lo guarda como WebP transparente en app/assets/sprites/.
// Usa Chrome o Edge en modo headless: no hay que instalar nada y la imagen no sale de la compu.
// Uso: node tools/recortar.js <imagen> <nombre> [--caja=x0,y0,x1,y1] [--fondo=gris|azul] [--alto=720] [--foto] [--salida=carpeta]
//   --caja   parte de la imagen que interesa, en fracciones de 0 a 1 (deja afuera títulos y marcos)
//   --fondo  gris: láminas grises con cuadrícula (monstruos). azul: lámina casi negra azulada (héroe)
//   --borrar título o marco para sacar, también en fracciones de la imagen: x0,y0,x1,y1 (varios separados con ;)
//   --silueta nombre de una silueta de tools/siluetas.json (puntos en píxeles de la lámina): adentro queda todo (después de un | van los huecos), afuera
//            solo el fuego, los rayos y los anillos. Para personajes con ropa del color del fondo
//   --foto   solo recorta la caja, sin quitar el fondo (retratos)
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const [img, nombre, ...r] = process.argv.slice(2), op = Object.fromEntries(r.map(x => x.replace(/^--/, '').split('=')));
if (!img || !nombre) { console.log('Uso: node tools/recortar.js <imagen> <nombre> [--caja=0,0,1,1] [--fondo=gris|azul] [--alto=720] [--foto]'); process.exit(1) }
const cfg = { caja: (op.caja || '0,0,1,1').split(',').map(Number), fondo: op.fondo || 'gris', alto: +op.alto || 720, foto: 'foto' in op, silueta: op.silueta && JSON.parse(fs.readFileSync(path.join(__dirname, 'siluetas.json')))[op.silueta], borrar: (op.borrar || '').split(';').filter(Boolean).map(b => b.split(',').map(Number)) };

function recortar(im, { caja, fondo, alto, foto, borrar, silueta }) {
  const X = Math.round(caja[0] * im.width), Y = Math.round(caja[1] * im.height), W = Math.round(caja[2] * im.width) - X, H = Math.round(caja[3] * im.height) - Y;
  const lienzo = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
  const c = lienzo(W, H), g = c.getContext('2d'); g.drawImage(im, -X, -Y);
  let bx = [0, 0, W, H];
  if (silueta) {
    const D = g.getImageData(0, 0, W, H), d = D.data, m = lienzo(W, H), q = m.getContext('2d');
    q.translate(-X, -Y); q.filter = 'blur(.7px)'; q.lineJoin = 'round'; q.lineWidth = 1.5; const [p, ...huecos] = silueta.split(' | ').map(t => new Path2D('M' + t.split(' ').join('L') + 'Z')); q.fill(p); q.stroke(p);
    q.globalCompositeOperation = 'destination-out'; huecos.forEach(h => q.fill(h));
    const S = q.getImageData(0, 0, W, H).data, suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) };
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let i = 0; i < W * H; i++) {
      const x = i % W, y = i / W | 0, R = d[i * 4], V = d[i * 4 + 1], A = d[i * 4 + 2], fx = (x + X) / im.width, fy = (y + Y) / im.height;
      // el fondo es azulado: lo cálido es brillo. Se desvanece al llegar a los bordes de la caja
      let k = suave(8, 66, R - A) * suave(36, 120, R) * suave(0, 34, Math.min(x, W - 1 - x, y));
      if (borrar.some(b => fx > b[0] && fx < b[2] && fy > b[1] && fy < b[3])) k = 0;
      const al = Math.max(S[i * 4 + 3] / 255, k); d[i * 4 + 3] = al * 255;
      if (al > .3) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) }
    }
    g.putImageData(D, 0, 0); bx = [x0, y0, x1 - x0 + 1, y1 - y0 + 1];
  } else if (!foto) {
    // tapa los títulos con el fondo que tienen justo a la derecha
    for (const b of borrar) { const w = (b[2] - b[0]) * im.width, h = (b[3] - b[1]) * im.height; g.drawImage(im, b[2] * im.width + 4, b[1] * im.height, 8, h, b[0] * im.width - X, b[1] * im.height - Y, w, h) }
    const D = g.getImageData(0, 0, W, H), d = D.data, N = W * H;
    // color del fondo en cada fila: mediana de los dos costados, unida en línea recta
    const med = a => a.sort((p, q) => p - q)[a.length >> 1], borde = Math.max(6, W * .05 | 0), F = [];
    for (let y = 0; y < H; y++) F.push([0, W - borde].map(x0 => [0, 1, 2].map(k => { const a = []; for (let j = -3; j <= 3; j++) { const yy = Math.min(H - 1, Math.max(0, y + j)); for (let x = x0; x < x0 + borde; x += 2) a.push(d[(yy * W + x) * 4 + k]) } return med(a) })));
    const pasa = new Uint8Array(N), calido = new Float32Array(N), blando = new Uint8Array(N), igual = new Uint8Array(N);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, t = x / W, f = [0, 1, 2].map(k => F[y][0][k] * (1 - t) + F[y][1][k] * t), [R, G, B] = [d[i * 4] - f[0], d[i * 4 + 1] - f[1], d[i * 4 + 2] - f[2]];
      calido[i] = R - B;
      blando[i] = fondo === 'gris' && R > -20 && G > -20 && R < 46 && G < 36 && B < 30 ? 1 : 0;
      igual[i] = Math.abs(R) < 7 && Math.abs(G) < 6 && Math.abs(B) < 7 && Math.abs(R - B) < 5 ? 1 : 0;
      pasa[i] = fondo === 'azul' ? (R - B < 3 && Math.abs(G) < 7 && R < 7 && R > -5 && B > -6 ? 1 : 0) : (R - B < 9 && R > -9 && R < 24 && Math.abs(R - G) < 7 ? 1 : 0);
    }
    // el fondo es lo que se alcanza desde los bordes sin cruzar el contorno
    const fuera = new Uint8Array(N), pila = [];
    const meter = i => { if (pasa[i] && !fuera[i]) { fuera[i] = 1; pila.push(i) } };
    for (let x = 0; x < W; x++) { meter(x); meter(N - 1 - x) } for (let y = 0; y < H; y++) { meter(y * W); meter(y * W + W - 1) }
    while (pila.length) { const i = pila.pop(), x = i % W; if (x) meter(i - 1); if (x < W - 1) meter(i + 1); if (i >= W) meter(i - W); if (i < N - W) meter(i + W) }
    // huecos cerrados (entre las piernas): manchas grandes y lisas del mismo color del fondo
    if (fondo === 'gris') { const v = new Uint8Array(N), liso = new Uint8Array(N);
      for (let y = 4; y < H - 4; y++) for (let x = 4; x < W - 4; x++) { let n = 0; for (let j = -4; j <= 4; j += 2) for (let k = -4; k <= 4; k += 2) n += igual[(y + j) * W + x + k]; liso[y * W + x] = n >= 24 ? 1 : 0 }
      for (let s = 0; s < N; s++) if (liso[s] && !fuera[s] && !v[s]) { const isla = [s]; v[s] = 1; for (let j = 0; j < isla.length; j++) { const i = isla[j]; for (const k of [i - 1, i + 1, i - W, i + W]) if (k >= 0 && k < N && liso[k] && !fuera[k] && !v[k]) { v[k] = 1; isla.push(k) } } if (isla.length > 260) isla.forEach(i => fuera[i] = 1) } }
    // pedacitos sueltos: se quedan las chispas doradas, se van las rayas y letras
    const visto = new Uint8Array(N);
    for (let s = 0; s < N; s++) if (!fuera[s] && !visto[s]) {
      const isla = [s]; visto[s] = 1; let cal = 0;
      for (let j = 0; j < isla.length; j++) { const i = isla[j], x = i % W; cal += calido[i]; for (const k of [x && i - 1, x < W - 1 && i + 1, i >= W && i - W, i < N - W && i + W]) if (k && !fuera[k] && !visto[k]) { visto[k] = 1; isla.push(k) } }
      if (isla.length < N * .004 && cal / isla.length < 45) isla.forEach(i => fuera[i] = 1);
    }
    // borde suave: promedio de 3×3, un poco hacia adentro
    const al = new Float32Array(N);
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { let s = 0; for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) s += 1 - fuera[(y + j) * W + x + k]; al[y * W + x] = Math.min(1, Math.max(0, (s / 9 - .25) / .6)) }
    // humo, niebla y brillo: se desvanecen de a poco hacia el borde en vez de cortarse
    const dist = new Int16Array(N).fill(-1), LEJOS = 26, cola = [];
    for (let i = 0; i < N; i++) if (fuera[i]) { dist[i] = 0; cola.push(i) }
    for (let j = 0; j < cola.length; j++) { const i = cola[j]; if (dist[i] >= LEJOS) continue; for (const k of [i - 1, i + 1, i - W, i + W]) if (k >= 0 && k < N && dist[k] < 0 && blando[k]) { dist[k] = dist[i] + 1; cola.push(k) } }
    for (let i = 0; i < N; i++) if (dist[i] > 0) { const t = dist[i] / LEJOS; al[i] = Math.min(al[i], t * t * (3 - 2 * t)) }
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let i = 0; i < N; i++) { d[i * 4 + 3] = al[i] * 255; if (al[i] > .5) { const x = i % W, y = i / W | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) } }
    g.putImageData(D, 0, 0); bx = [x0, y0, x1 - x0 + 1, y1 - y0 + 1];
  }
  const e = Math.min(1, alto / bx[3]), s = lienzo(Math.round(bx[2] * e), Math.round(bx[3] * e)), q = s.getContext('2d'); q.imageSmoothingQuality = 'high';
  q.drawImage(c, ...bx, 0, 0, s.width, s.height);
  document.body.textContent = `@@${s.width}x${s.height}|${s.toDataURL('image/webp', .88)}@@`;
}

const nav = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
if (!nav) throw new Error('No encontré Chrome ni Edge');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fq-recorte-')), html = path.join(tmp, 'r.html');
const tipo = { '.jpg': 'jpeg', '.jpeg': 'jpeg', '.png': 'png' }[path.extname(img).toLowerCase()] || 'webp';
fs.writeFileSync(html, `<!DOCTYPE html><body><img id="im" src="data:image/${tipo};base64,${fs.readFileSync(img).toString('base64')}"><script>onload=()=>{try{(${recortar})(document.getElementById('im'),${JSON.stringify(cfg)})}catch(e){document.body.textContent='ERROR '+e}}</script>`);
const out = execFileSync(nav, ['--headless=new', '--disable-gpu', '--user-data-dir=' + path.join(tmp, 'p'), '--dump-dom', 'file:///' + html.replace(/\\/g, '/')], { maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }).toString();
try { fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }) } catch (e) {}
const m = out.match(/@@(\d+x\d+)\|data:image\/webp;base64,([^@]+)@@/);
if (!m) { console.error('No se pudo recortar', out.slice(-300)); process.exit(1) }
const dst = path.join(op.salida || path.join(__dirname, '..', 'app', 'assets', 'sprites'), nombre + '.webp');
fs.writeFileSync(dst, Buffer.from(m[2], 'base64')); console.log('ok', nombre, m[1], (fs.statSync(dst).size / 1024 | 0) + ' KB');
