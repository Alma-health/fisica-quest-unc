// Genera los íconos de la PWA (app/icons) a partir de un SVG, con Chrome o Edge en modo headless.
// Uso: node tools/iconos.js
const fs = require('fs'), path = require('path'), os = require('os');
const { execFileSync } = require('child_process');

const out = path.join(__dirname, '..', 'app', 'icons');
fs.mkdirSync(out, { recursive: true });

// El mago del juego (viewBox 80×100), sobre el fondo oscuro cálido de Yasumi.
const WIZ = '<ellipse cx="40" cy="95" rx="24" ry="5" fill="#000" opacity=".3"/><path d="M18 92 L28 50 L52 50 L62 92 Z" fill="#ff7a59"/><path d="M40 50 L52 50 L62 92 L44 92 Z" fill="#000" opacity=".18"/><circle cx="40" cy="42" r="11" fill="#f2c9a0"/><path d="M33 49 Q40 62 47 49 Z" fill="#eee"/><path d="M21 36 L59 36 L44 3 Z" fill="#2f6fe0"/><path d="M44 3 L59 36 L47 36 Z" fill="#000" opacity=".2"/><circle cx="36" cy="43" r="1.8" fill="#14201f"/><circle cx="44" cy="43" r="1.8" fill="#14201f"/><path d="M64 30 L67 92" stroke="#8a5a2b" stroke-width="3.5" stroke-linecap="round"/><circle cx="64" cy="27" r="5.5" fill="#D9783A"/>';
const star = (x, y, r) => `<path d="M${x} ${y - r} L${x + r * .3} ${y - r * .3} L${x + r} ${y} L${x + r * .3} ${y + r * .3} L${x} ${y + r} L${x - r * .3} ${y + r * .3} L${x - r} ${y} L${x - r * .3} ${y - r * .3} Z" fill="#D9783A"/>`;

// maskable: fondo a sangre y todo el dibujo dentro del círculo seguro (radio 40 %).
function svg({ maskable }) {
  const s = maskable ? 2.9 : 3.4, w = 80 * s, h = 100 * s;
  const bg = maskable ? '<rect width="512" height="512" fill="#1A1210"/>' : '<rect width="512" height="512" rx="112" fill="#1A1210"/>';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${bg}
<circle cx="256" cy="262" r="${maskable ? 170 : 196}" fill="#2A1D19"/>
${star(maskable ? 150 : 120, maskable ? 170 : 140, maskable ? 18 : 24)}${star(maskable ? 366 : 396, maskable ? 200 : 180, maskable ? 13 : 17)}${star(maskable ? 162 : 372, maskable ? 320 : 350, maskable ? 10 : 13)}
<g transform="translate(${256 - w / 2 + (maskable ? 4 : 6)} ${262 - h / 2}) scale(${s})">${WIZ}</g></svg>`;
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
