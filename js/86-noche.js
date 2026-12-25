'use strict';
/* ============ Cielo de noche: cada ciudad con su luna y sus estrellas, en lugar del sol ============
   LUNA[z] = [forma, color, radio, extra]
   forma: llena · gibosa · media · fina (creciente) · cuna (acostada, como se la ve cerca del ecuador)
          en el hemisferio sur la parte iluminada queda del otro lado, igual que en la realidad
   extra: conejo (la figura que se ve en Asia) · halo (niebla o frío) · estrella (Estambul) · via (Vía Láctea bien marcada) */
const LUNA = {
  0: ['llena', '#fff0d0', 13, 'conejo'], 1: ['fina', '#fff6e0', 10], 2: ['cuna', '#ffe8b0', 11, 'via'], 4: ['media', '#fffbe8', 11], 5: ['llena', '#ffd8a0', 12, 'conejo'], 6: ['gibosa', '#fff2d8', 11], 7: ['fina', '#fffbe8', 11],
  8: ['fina', '#fff6e4', 11], 9: ['gibosa', '#fff4dc', 12], 10: ['media', '#fff8e4', 11], 11: ['llena', '#ffe4a8', 13, 'conejo'], 13: ['media', '#fff4d8', 11, 'via'], 14: ['cuna', '#fff6d8', 12], 15: ['llena', '#ffe0c8', 12], 16: ['gibosa', '#f4f0e4', 11, 'halo'],
  17: ['fina', '#fff0d0', 11], 18: ['gibosa', '#fff6dc', 11], 19: ['media', '#f0f4ff', 10], 20: ['llena', '#fff0d4', 11, 'halo'], 23: ['cuna', '#fff2cc', 11], 26: ['llena', '#d8f4ff', 13], 28: ['llena', '#ffd8ec', 13], 31: ['llena', '#ffb878', 14], 32: ['fina', '#f8f4e4', 10],
  33: ['llena', '#fff0dc', 12, 'conejo'], 34: ['cuna', '#ffe8b0', 12], 35: ['fina', '#fffbe8', 11, 'via'], 36: ['media', '#fff0d0', 11], 37: ['gibosa', '#e8ecf4', 11, 'halo'], 38: ['cuna', '#fff6d8', 12, 'via'], 39: ['llena', '#ffd0a0', 12], 40: ['gibosa', '#f8faff', 11, 'via'],
  41: ['media', '#fbfdff', 11, 'via'], 42: ['cuna', '#ffdca0', 12], 43: ['llena', '#fffbe4', 12], 44: ['gibosa', '#ffe8d8', 12], 45: ['fina', '#fff4d0', 12, 'estrella'], 46: ['cuna', '#fff0c8', 11, 'via'], 47: ['media', '#f0f4ff', 10, 'halo'], 49: ['llena', '#e4ffd0', 15, 'via']
};
const SUR = [8, 9, 10, 13, 14, 35, 40, 41]; // hemisferio sur
{
  const conejo = ['..#.#...', '..#.#...', '..###...', '.#####..', '.#######', '..######', '..#####.', '...#.#..']; // orejas arriba y el mortero al lado
  const lugar = () => { const s = T.sun || [.75, .3]; return [rd(s[0] * W), rd(clamp(s[1], .2, .36) * GY)]; };
  function pintarLuna(x, y, zz, fondo) {
    const [forma, c, r, extra] = LUNA[zz], lado = SUR.includes(zz) ? -1 : 1, som = mix(fondo, c, .13), mancha = dk(c, .16);
    for (let k = extra === 'halo' ? 5 : 3; k > 0; k--) { const rr = r + k * 4; g.fillStyle = mix(fondo, c, extra === 'halo' ? .05 + (5 - k) * .035 : .04 + (3 - k) * .05); for (let j = -rr; j <= rr; j++) { const hw = fl(sqrt(rr * rr - j * j)); for (let i = -hw; i <= hw; i++) if ((i + j + k) & 1 || k < 2) g.fillRect(x + i, y + j, 1, 1); } }
    const luz = (i, j) => { // ¿este píxel está iluminado?
      const u = i * lado; if (forma === 'llena') return true; if (forma === 'media') return u > -.5 + (j * lado) * .12; if (forma === 'gibosa') return (u - r * .34) ** 2 + j * j < (r * 1.06) ** 2;
      if (forma === 'cuna') return (i + r * .12) ** 2 + (j + r * .55) ** 2 > (r * .98) ** 2; return (u + r * .55) ** 2 + (j + r * .16) ** 2 > (r * .96) ** 2;
    };
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = i * i + j * j; if (d > r * r + r * .6) continue; P(x + i, y + j, luz(i, j) ? d > (r - 1.4) ** 2 && i + j > 0 ? mancha : i + j < -r * .9 ? lt(c, .5) : c : som); }
    if (extra === 'conejo') conejo.forEach((f, j) => [...f].forEach((q, i) => { if (q === '#') P(x - 4 + i, y - 4 + j, dk(c, .22)); }));
    else for (const [a, b, q] of [[.35, .1, .24], [-.2, .42, .16], [.1, -.45, .14], [-.4, -.1, .12]]) { const i = rd(a * r), j = rd(b * r), n = max(1, rd(q * r)); for (let v = -n; v <= n; v++) for (let u = -n; u <= n; u++) if (u * u + v * v <= n * n && luz(i + u, j + v) && (i + u) ** 2 + (j + v) ** 2 < (r - 1) ** 2) P(x + i + u, y + j + v, mancha); }
    if (extra === 'estrella') { const X = x + r + 7, Y = y; R(X - 3, Y, 7, 1, c); R(X, Y - 3, 1, 7, c); R(X - 1, Y - 1, 3, 3, '#fff'); }
  }
  const astro = (x, y, c, n) => { P(x, y, c); if (n) { const d = mix(c, '#2a3070', .5); P(x - 1, y, d); P(x + 1, y, d); P(x, y - 1, d); P(x, y + 1, d); } };
  // Cruz del Sur con sus dos punteros, u Osa Mayor
  const dibujo = (x, y, sur) => { for (const [a, b, n] of sur ? [[0, 0, 1], [3, 15, 1], [-5, 8, 1], [7, 6, 1], [4, 9, 0], [-17, 13, 1], [-25, 15, 1]] : [[0, 0, 1], [9, -2, 1], [16, 2, 1], [23, 6, 1], [25, 15, 1], [38, 16, 1], [39, 6, 1]]) astro(x + a, y + b, '#ffffff', n); };
  function buildNight(zz) {
    const s = T.sky, n = [mix(s[0], '#050820', .8), mix(s[1] || s[0], '#0e1444', .76), mix(s[2] || s[0], '#2a2c66', .66)], [mx, my] = lugar(), rng = RNG(zz * 97 + 13), extra = LUNA[zz][3];
    return draw(W, H, () => {
      GRAD(0, 0, W, GY + 8, n, max(9, fl(GY / 10))); R(0, GY + 8, W, H - GY - 8, n[2]);
      const libre = (x, y, m) => (x - mx) ** 2 + (y - my) ** 2 > (LUNA[zz][2] + m) ** 2;
      if (extra === 'via') for (let i = 0; i < W * 5; i++) { const x = rng.i(0, W), y = rd(GY * .62 - x * .34 * (GY / W) + (rng() + rng() + rng() - 1.5) * GY * .22); if (y > 0 && y < GY * .8 && libre(x, y, 16)) P(x, y, mix(n[1], rng.pick(['#c8c0ff', '#ffd8e8', '#b8e0ff']), .2 + rng() * .25)); }
      for (let i = 0; i < W * GY / (extra === 'halo' ? 420 : 210); i++) { const x = rng.i(0, W - 1), y = rng.i(0, fl(GY * .82)); if (libre(x, y, 12)) astro(x, y, rng.pick(['#ffffff', '#fff4d8', '#cfe0ff', '#ffe0b8']), rng.chance(.1)); }
      if (extra !== 'halo') dibujo(mx < W / 2 ? rd(W * .68) : rd(W * .22), rd(GY * .13), SUR.includes(zz));
      pintarLuna(mx, my, zz, mix(n[0], n[1], .4));
    });
  }
  // cuánta noche hay (0 a 1). Las ciudades que ya son nocturnas tienen su propia luna y no cambian
  window.nocheN = () => !LUNA[z] ? 0 : sky.tint === '#99a1ea' ? 1 : sky.live ? sky.night || 0 : 0;
  window.cieloNoche = () => { // dibuja el cielo nocturno encima del de día, con la transparencia que toque
    const n = nocheN(); if (n <= .01) return; const a = g.globalAlpha; g.globalAlpha = a * n; g.drawImage(cache('noche' + z + ':' + W + 'x' + H, () => buildNight(z)), 0, 0);
    if (richArt() && n > .6) {
      for (let i = 0; i < 9; i++) if (sin(t * (1.6 + i * .3) + i * 2) > .55) astro((i * 83 + z * 29) % W, 8 + (i * 47 + z * 13) % fl(GY * .5), '#ffffff', 1); // titilan
      const u = (t + z * 3) % 13; if (u < .7) { const x = rd(W * (.25 + (fl((t + z * 3) / 13) * .37) % .6) + u * 90), y = rd(GY * .1 + u * 34); for (let k = 0; k < 11; k++) P(x - k * 2, y - rd(k * .75), k < 3 ? '#fff' : k < 7 ? '#cfe0ff' : '#6a78b8'); } // estrella fugaz
    }
    g.globalAlpha = a;
  };
}
