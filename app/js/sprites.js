// Sprites del juego: ilustraciones (WebP transparentes de 512 px) en assets/sprites/.
// Hay 4 monstruos que rotan por región (troll, gárgola, diablillo de fuego y demonio), cada uno con
// su versión de jefe (corona, aura, ojos rojos, cuernos más grandes). El color de la región (r.c)
// se logra girando el tono de la imagen base, así el diseño no cambia entre regiones.
(function () {
  const DIR = 'assets/sprites/';
  // tono y saturación aproximados del color propio de cada ilustración
  const KINDS = [
    { f: 'troll', h: 95, s: .55, l: .55 },
    { f: 'gargola', h: 32, s: .3, l: .68 },
    { f: 'diablillo', h: 42, s: .9, l: .6 },
    { f: 'demonio', h: 340, s: .65, l: .58 },
  ];
  function hsl(hex) {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, l = (mx + mn) / 2;
    if (!d) return { h: 0, s: 0, l };
    const s = d / (1 - Math.abs(2 * l - 1));
    const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return { h: (h * 60 + 360) % 360, s, l };
  }
  // filtro CSS que lleva la ilustración al color de la región
  function tint(k, c) {
    const t = hsl(c);
    let dh = Math.round(t.h - k.h); if (dh > 180) dh -= 360; if (dh < -180) dh += 360;
    const sat = Math.min(2.4, Math.max(.6, t.s / k.s)), br = Math.min(1.3, Math.max(.85, t.l / k.l));
    return Math.abs(dh) < 12 && Math.abs(sat - 1) < .25 && Math.abs(br - 1) < .08 ? '' : `filter:hue-rotate(${dh}deg) saturate(${sat.toFixed(2)}) brightness(${br.toFixed(2)})`;
  }
  globalThis.spr = function (r, boss) {
    const i = typeof cur !== 'undefined' && cur && cur.REG ? Math.max(0, cur.REG.indexOf(r)) : 0;
    const k = KINDS[i % 4];
    return `<img class="spr" src="${DIR}${k.f}${boss ? '-jefe' : ''}.webp" alt="" draggable="false" style="${tint(k, r.c)}">`;
  };
  globalThis.WIZ = `<img class="spr wiz" src="${DIR}mago.webp" alt="" draggable="false">`;
})();
