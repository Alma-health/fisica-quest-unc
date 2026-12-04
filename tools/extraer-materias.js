// Migración única: lee los 7 juegos de juegos/*.html y escribe app/js/materias/*.js
// con solo los datos (REG) y los generadores (G) de cada materia.
// Uso: node tools/extraer-materias.js   (sobrescribe los archivos de app/js/materias)
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');

// Constantes propias de una materia que no van al módulo compartido (son texto o datos, no helpers).
const KEEP = ['G10', 'AUG', 'LIMS'];
// Todo lo demás que defina un juego antes de `const G=[` tiene que existir en helpers.js.
const shared = fs.readFileSync(path.join(root, 'app/js/helpers.js'), 'utf8');
const sharedNames = new Set([...shared.matchAll(/^(?:const|function) ([A-Za-z0-9_]+)/gm)].map(m => m[1]));

const META = [
  { file: '01-nivelacion.html', id: 'nivelacion', legacy: 'nq1', name: 'Curso de Nivelación', short: 'Nivelación', cuat: 0, req: [], color: '#b9e769', glyph: '½' },
  { file: '02-algebra-1.html', id: 'algebra1', legacy: 'aq1', name: 'Álgebra I', short: 'Álgebra I', cuat: 1, req: ['nivelacion'], color: '#6fd3ff', glyph: '≡' },
  { file: '03-analisis-1.html', id: 'analisis1', legacy: 'an1q1', name: 'Análisis Matemático I', short: 'Análisis I', cuat: 1, req: ['nivelacion'], color: '#ff9f43', glyph: 'f′' },
  { file: '04-intro-fisica.html', id: 'introfisica', legacy: 'ifq1', name: 'Introducción a la Física', short: 'Intro a la Física', cuat: 1, req: ['nivelacion'], color: '#ff7fbf', glyph: 'v' },
  { file: '05-algebra-2.html', id: 'algebra2', legacy: 'a2q1', name: 'Álgebra II', short: 'Álgebra II', cuat: 2, req: ['algebra1'], color: '#a99bff', glyph: 'λ' },
  { file: '06-analisis-2.html', id: 'analisis2', legacy: 'an2q1', name: 'Análisis Matemático II', short: 'Análisis II', cuat: 2, req: ['analisis1'], color: '#ef5a6f', glyph: '∫' },
  { file: '07-fisica-general-1.html', id: 'fisica1', legacy: 'fg1q1', name: 'Física General I', short: 'Física General I', cuat: 2, req: ['introfisica', 'analisis1'], color: '#ffd166', glyph: 'F' },
];

for (const m of META) {
  const html = fs.readFileSync(path.join(root, 'juegos', m.file), 'utf8');
  const gen = html.split('//GEN-START')[1].split('//GEN-END')[0];
  const [helpers, body] = gen.split('\nconst G=[');
  const keep = [];
  for (const line of helpers.split('\n')) {
    const n = (line.match(/^(?:const|function) ([A-Za-z0-9_]+)/) || [])[1];
    if (!n) continue;
    if (KEEP.includes(n)) keep.push(line);
    else if (!sharedNames.has(n)) throw new Error(`${m.file}: el helper ${n} no está en helpers.js`);
  }
  const reg = html.match(/\nconst REG=\[[\s\S]*?\n\];/)[0].trim();
  const desc = html.match(/<h1>[^<]*<\/h1><p>([^<]*)<\/p>/)[1];
  const { file, ...meta } = m;
  const out = `// ${m.name} · extraído de juegos/${file}. Solo datos (REG) y generadores (G).
// Cada generador devuelve {q, ok, opts, exp}; los helpers están en js/helpers.js.
(function () {
${keep.join('\n')}${keep.length ? '\n' : ''}
const G=[${body.trimEnd()}

${reg}

FQ.subject(Object.assign(${JSON.stringify({ ...meta, desc })}, { G, REG }));
})();
`;
  const name = file.replace('.html', '.js');
  fs.writeFileSync(path.join(root, 'app/js/materias', name), out);
  console.log('ok', name, keep.length ? `(propias: ${keep.map(l => l.split('=')[0].slice(6)).join(', ')})` : '');
}
