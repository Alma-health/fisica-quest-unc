// Renderiza la reliquia 3D (tools/reliquia.html) y guarda sus láminas en app/assets/reliquia.
// Uso: node tools/reliquia.js            → 8 láminas de 9 cuadros
//      node tools/reliquia.js prueba x.webp → una hoja de prueba con 12 cuadros
const { spawn } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', PT = 9471, espera = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'reliquia-')), url = 'file:///' + path.join(__dirname, 'reliquia.html').replace(/\\/g, '/').replace(/ /g, '%20');
  const ch = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + PT, '--user-data-dir=' + perfil, url]);
  try {
    let t; for (let i = 0; i < 40 && !t; i++) { await espera(300); t = await fetch(`http://127.0.0.1:${PT}/json`).then(r => r.json()).then(l => l.find(x => x.type === 'page')).catch(() => null) }
    const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r); let id = 0; const P = {}; ws.onmessage = e => { const m = JSON.parse(e.data); P[m.id]?.(m) };
    const ev = async x => { const r = await new Promise(r => { P[++id] = r; ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression: x, returnByValue: true, awaitPromise: true } })) }); if (r.result.exceptionDetails) throw Error(r.result.exceptionDetails.exception.description); return r.result.result.value };
    for (let i = 0; i < 40 && !await ev('typeof lamina === "function"'); i++) await espera(300);
    const guardar = (f, d) => { fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64')); console.log(f, Math.round(fs.statSync(f).size / 1024) + ' KB') };
    if (process.argv[2] === 'prueba') return guardar(process.argv[3], await ev(`lamina([0,8,12,18,26,34,42,50,56,60,64,71], 4, 400, '#070605', .9)`));
    const dir = path.join(__dirname, '..', 'app', 'assets', 'reliquia'); fs.mkdirSync(dir, { recursive: true });
    for (let k = 0; k < 8; k++) guardar(path.join(dir, `r${k + 1}.webp`), await ev(`lamina([...Array(9)].map((_, i) => ${k * 9} + i), 3, 512)`));
  } finally { ch.kill(); await espera(600); try { fs.rmSync(perfil, { recursive: true, force: true }) } catch (e) { } process.exit() }
})();
