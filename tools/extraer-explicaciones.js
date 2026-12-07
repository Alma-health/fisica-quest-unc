// Saca las explicaciones fáciles (const K) de cada juego de juegos/ y las escribe en app/js/metodos/.
// Cada entrada es [qué te piden, "Imaginalo así", [pasos]], una por generador, con la misma forma que G.
// Uso: node tools/extraer-explicaciones.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const IDS = { '01-nivelacion': 'nivelacion', '02-algebra-1': 'algebra1', '03-analisis-1': 'analisis1', '04-intro-fisica': 'introfisica',
  '05-algebra-2': 'algebra2', '06-analisis-2': 'analisis2', '07-fisica-general-1': 'fisica1' };
for (const [base, id] of Object.entries(IDS)) {
  const html = fs.readFileSync(path.join(ROOT, 'juegos', base + '.html'), 'utf8');
  const i = html.indexOf('const K=');
  if (i < 0) throw new Error('No hay const K en ' + base);
  let j = html.indexOf('[', i), depth = 0, str = null, k = j;
  for (; k < html.length; k++) {
    const c = html[k];
    if (str) { if (c === '\\') k++; else if (c === str) str = null; continue; }
    if (c === '"' || c === "'" || c === '`') str = c;
    else if (c === '[') depth++;
    else if (c === ']' && --depth === 0) break;
  }
  const src = html.slice(j, k + 1);
  const K = vm.runInNewContext('(' + src + ')');
  const out = `// Explicaciones fáciles de ${base}: [qué te piden, "Imaginalo así", [pasos]] por generador.\n` +
    `// Generado con tools/extraer-explicaciones.js a partir de juegos/${base}.html; no editar a mano.\n` +
    `FQ.metodos('${id}', ${JSON.stringify(K, null, 1)});\n`;
  fs.writeFileSync(path.join(ROOT, 'app', 'js', 'metodos', base + '.js'), out);
  console.log(base, K.map(r => r.length).join(','));
}
