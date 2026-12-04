// Comprueba que el service worker precachea exactamente los archivos de la app,
// que el manifest es válido y que sus íconos existen. Uso: node test/pwa.test.js
const fs = require('fs'), path = require('path');
const app = path.join(__dirname, '..', 'app');
const errs = [];

const sw = fs.readFileSync(path.join(app, 'sw.js'), 'utf8');
const shell = [...sw.match(/const SHELL = \[([\s\S]*?)\];/)[1].matchAll(/'\.\/([^']*)'/g)].map(m => m[1]).filter(Boolean);
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.relative(app, path.join(d, e.name)).replace(/\\/g, '/')]);
const files = walk(app).filter(f => f !== 'sw.js' && f !== 'icons/maskable.svg');
for (const f of shell) if (!fs.existsSync(path.join(app, f))) errs.push(`sw.js precachea ${f}, que no existe`);
for (const f of files) if (!shell.includes(f)) errs.push(`${f} no está en el SHELL de sw.js (no andaría sin conexión)`);

const html = fs.readFileSync(path.join(app, 'index.html'), 'utf8');
for (const m of html.matchAll(/(?:src|href)="([^":]+)"/g)) if (!shell.includes(m[1])) errs.push(`index.html usa ${m[1]}, que no está en el SHELL`);

let man;
try { man = JSON.parse(fs.readFileSync(path.join(app, 'manifest.webmanifest'), 'utf8')) } catch (e) { errs.push('manifest inválido: ' + e.message) }
if (man) {
  for (const k of ['name', 'short_name', 'start_url', 'display', 'icons']) if (!man[k]) errs.push(`al manifest le falta ${k}`);
  for (const i of man.icons || []) if (!fs.existsSync(path.join(app, i.src))) errs.push(`ícono ${i.src} no existe`);
  for (const s of ['192x192', '512x512']) if (!(man.icons || []).some(i => i.sizes === s && i.type === 'image/png')) errs.push(`falta ícono PNG ${s}`);
  if (!(man.icons || []).some(i => (i.purpose || '').includes('maskable'))) errs.push('falta ícono maskable');
}

if (errs.length) { errs.forEach(e => console.log('✗ ' + e)); process.exit(1) }
console.log(`✓ PWA: ${shell.length} archivos precacheados, manifest e íconos en orden`);
