// Genera los íconos de la PWA (app/icons) a partir de un SVG, con Chrome o Edge en modo headless.
// Uso: node tools/iconos.js
const fs = require('fs'), path = require('path'), os = require('os');
const { execFileSync } = require('child_process');

const out = path.join(__dirname, '..', 'app', 'icons');
fs.mkdirSync(out, { recursive: true });

// El emblema que lleva el héroe en el arnés (círculo con estrella de cuatro puntas), dorado sobre negro.
// maskable: fondo a sangre y todo el dibujo dentro del círculo seguro (radio 40 %).
function svg({ maskable }) {
  const s = maskable ? .8 : 1, star = (r, k) => [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4, d = i % 2 ? r * k : r; return (i ? 'L' : 'M') + (Math.sin(a) * d).toFixed(1) + ' ' + (-Math.cos(a) * d).toFixed(1) }).join('') + 'Z';
  const marcas = Array.from({ length: 24 }, (_, i) => `<path d="M0-186V-170" transform="rotate(${i * 15})"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE29A"/><stop offset="1" stop-color="#C98E22"/></linearGradient></defs>
<rect width="512" height="512"${maskable ? '' : ' rx="112"'} fill="#050505"/>
<g transform="translate(256 256) scale(${s})"><g fill="none" stroke="#E8B84A"><circle r="198" stroke-width="8"/><circle r="158" stroke-width="4"/><g stroke-width="5">${marcas}</g></g><path d="${star(214, .17)}" fill="url(#o)"/><circle r="22" fill="#050505"/><circle r="10" fill="#FFE29A"/></g></svg>`;
}

fs.writeFileSync(path.join(out, 'icon.svg'), svg({ maskable: false }));
fs.writeFileSync(path.join(out, 'maskable.svg'), svg({ maskable: true }));

const browser = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
if (!browser) throw new Error('No encontré Chrome ni Edge');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fq-iconos-'));
const jobs = [['icon.svg', 'icon-192.png', 192], ['icon.svg', 'icon-512.png', 512], ['maskable.svg', 'maskable-512.png', 512], ['maskable.svg', 'apple-touch-icon.png', 180], ['icon.svg', 'favicon-32.png', 32]];
for (const [src, dst, n] of jobs) {
  const html = path.join(tmp, dst + '.html');
  fs.writeFileSync(html, `<!DOCTYPE html><style>html,body{margin:0;background:transparent}img{display:block;width:${n}px;height:${n}px}</style><img src="${'file:///' + path.join(out, src).replace(/\\/g, '/')}">`);
  execFileSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--default-background-color=00000000', `--window-size=${n},${n}`, `--screenshot=${path.join(out, dst)}`, 'file:///' + html.replace(/\\/g, '/')], { stdio: 'ignore' });
  console.log('ok', dst);
}
fs.rmSync(tmp, { recursive: true, force: true });
