'use strict';
/* ============ Paisajes propios, segunda parte: Miami, Toronto y Mumbai ============
   Mismo formato que 85-paisajes.js. Todo sin contorno y más claro cuanto más lejos. */
{
  const olas = (w, y, h, c, c2, c3) => { R(0, y, w, h, c); for (let i = 0; i < w / 6; i++) R((i * 53) % w, y + 2 + (i * 7) % max(1, h - 3), 4 + i % 5, 1, i % 2 ? c2 : c3); };
  const palma = (x, y, h, c, d) => { for (let i = 0; i < h; i++) R(x + rd(sin(i / h * 1.6) * 4), y - i, 2, 1, d); const tx = x + 4, ty = y - h; for (const [a, b] of [[-11, 2], [-8, -5], [0, -8], [9, -5], [12, 2]]) TL([[tx, ty], [tx + a * .6, ty + b - 2], [tx + a, ty + b + 3]], c, 2); };
  const torre = (x, by, w, h, c, luz, rng, p) => { R(x, by - h, w, h, c); R(x, by - h, 1, h, lt(c, .16)); for (let j = by - h + 4; j < by - 3; j += 5) for (let i = x + 2; i < x + w - 2; i += 4) if (rng.chance(p)) R(i, j, 2, 2, luz); };

  /* ---- Miami: mar abierto, los rascacielos de Brickell, un crucero y la playa con casillas de guardavidas ---- */
  PAISAJE[15] = { per: 560, h: 116, k: .07, off: 30, baja: 0, pinta(w, h) {
    const rng = RNG(1515), hz = h - 58; // hz = línea del horizonte
    for (let x = 18; x < 212;) { const a = rng.i(9, 17), q = rng.i(16, 46) - abs(x - 110) / 9; torre(x, hz + 3, a, max(10, rd(q)), rng.pick(['#e8b4c8', '#dcb0d0', '#f0c4c0', '#c8b4dc']), '#fff0d0', rng, .3); x += a + rng.i(1, 5); }
    olas(w, hz + 2, h - hz - 2, '#4cc0dc', '#8ae4ee', '#36a8cc'); R(0, hz + 2, w, 1, '#c8f4f4'); R(0, h - 26, w, 26, '#6cd4dc');
  }, antes() { MU.vivo[15](-10, GY + 4, MU.noche()); }, vivo(x, y, h) {
    const hz = y + h - 58, cx = x + 330 + rd(sin(t * .06) * 40); // crucero
    PG([[cx - 34, hz + 1], [cx + 38, hz + 1], [cx + 31, hz + 9], [cx - 29, hz + 9]], '#fbf6f2'); R(cx - 24, hz - 5, 50, 6, '#f4ecee'); R(cx - 18, hz - 10, 36, 5, '#fbf6f2'); for (let i = -20; i < 24; i += 4) R(cx + i, hz - 3, 2, 1, '#7aa8c8'); R(cx - 6, hz - 15, 6, 5, '#e88a90'); R(cx + 4, hz - 14, 5, 4, '#e88a90');
    for (let i = 0; i < 3; i++) { const u = x + 250 + i * 110 + rd(sin(t * .12 + i * 2) * 16), v = hz + 16 + i * 5; PG([[u, v], [u, v - 11], [u + 7, v]], '#fffaf0'); R(u - 3, v, 11, 2, ['#e88a90', '#e8c070', '#7ab0d8'][i]); }
  }, barrio: { per: 512, h: 52, k: .29, y: 34, pinta(w, h) {
    R(0, h - 20, w, 20, '#f4dcb0'); for (let x = 0; x < w; x++) R(x, h - 22 + rd(sin(x / w * PI * 12) * 1.4), 1, 3, '#fff4dc'); for (let i = 0; i < 70; i++) P((i * 67) % w, h - 17 + (i * 5) % 15, '#e0c294');
    for (const [x, c, d] of [[70, '#f0a0b4', '#f8e0a0'], [330, '#8ad0c0', '#f4a890']]) { for (const q of [2, 17]) R(x + q, h - 14, 2, 8, '#b08a78'); R(x, h - 16, 21, 2, '#fff4e0'); R(x + 3, h - 28, 15, 12, c); R(x + 6, h - 25, 5, 5, '#5a7a98'); PG([[x, h - 28], [x + 10, h - 35], [x + 21, h - 28]], d); L(x + 20, h - 15, x + 28, h - 7, '#fff4e0', 2); }
    for (const [x, c] of [[130, '#e88a90'], [160, '#7ab8d8'], [230, '#e8c070'], [410, '#e88a90'], [442, '#8ac8a8']]) { R(x, h - 17, 1, 11, '#c8a888'); PG([[x - 8, h - 16], [x - 4, h - 21], [x + 5, h - 21], [x + 9, h - 16]], c); R(x - 2, h - 21, 4, 5, '#fff4e0'); }
    for (const [x, q] of [[20, 34], [190, 38], [204, 30], [286, 36], [388, 33], [480, 38]]) palma(x, h - 5, q, '#5aa88a', '#a88470');
  } } };

  /* ---- Toronto: la Torre CN clarita con luces rojas, el estadio, la costa del lago y casas victorianas de colores ---- */
  PAISAJE[19] = { per: 560, h: 150, k: .07, off: 110, baja: 0, pinta(w, h) {
    const rng = RNG(1919), a1 = '#9a7cb4', a2 = '#8468a4', cl = '#cdb6d6', cs = '#b096c4', by = h;
    for (let x = 0; x < w;) { const a = rng.i(12, 24), q = rng.i(44, 72); torre(x, by, min(a, w - x), q, a1, '#c8a4b8', rng, .16); x += a + rng.i(0, 3); }
    for (let x = 24; x < w - 24;) { const a = rng.i(13, 22), q = rng.i(52, 86); if (x > 196 && x < 330) { x += a; continue; } torre(x, by, a, q, a2, '#f0cba4', rng, .26); if (rng.chance(.3)) R(x + fl(a / 2), by - q - 8, 1, 8, a2); x += a + rng.i(8, 26); }
    const X = 276; for (let j = 0; j < 104; j++) { const g0 = max(2, rd(7 * (1 - j / 104) ** 1.7)); R(X - g0, by - j, g0 * 2 + 1, 1, cl); R(X + 1, by - j, g0, 1, cs); }
    EB(X - 11, by - 112, 23, 11, cl); R(X - 10, by - 106, 21, 2, '#8a6ea8'); R(X - 7, by - 102, 15, 2, cs); R(X - 5, by - 116, 11, 5, cs); R(X - 2, by - 124, 5, 9, cl); R(X, by - 146, 1, 24, cl); // plataforma y antena
    EB(X - 72, by - 68, 58, 40, '#bfa6cc'); EB(X - 72, by - 68, 58, 40, (i, j) => (i + 60) % 14 === 0 && j < 20 ? '#a88cba' : null); R(X - 72, by - 48, 58, 48, '#9a7eb0'); R(X - 72, by - 48, 58, 2, '#d8c4dc'); // estadio
  }, antes() { MU.vivo[19](-10, GY + 4, MU.noche()); }, vivo(x, y, h) { if (fl(t * 1.4) % 2) for (const v of [145, 124, 108]) R(x + 275, y + h - v, 3, 2, '#ff8a8a'); },
  barrio: { per: 512, h: 60, k: .29, y: 40, pinta(w, h) { // Kensington y Cabbagetown: frente angosto, techo a dos aguas y arces en otoño
    const rng = RNG(191), cs = ['#a8786c', '#8c9c8c', '#b89468', '#8090b0', '#a87c94', '#b0a08c', '#74989c'];
    for (let x = 0, i = 0; x < w - 20; i++) { const a = rng.i(19, 25), q = rng.i(24, 32), c = cs[i % cs.length], ox = x + 1; R(ox, h - q, a, q, c); R(ox, h - q, 1, q, lt(c, .2)); PG([[ox - 1, h - q], [ox + a / 2, h - q - 13], [ox + a, h - q]], dk(c, .3)); PG([[ox + 3, h - q], [ox + a / 2, h - q - 9], [ox + a - 4, h - q]], lt(c, .14));
      R(ox + fl(a / 2) - 2, h - q - 5, 4, 5, '#e8cfa0'); for (const u of [3, a - 8]) { R(ox + u, h - q + 5, 5, 7, '#e4d6cc'); R(ox + u + 1, h - q + 6, 3, 5, rng.chance(.55) ? '#f0d098' : '#5c5878'); } x += a + (rng.chance(.4) ? 14 : 1); }
    for (const [x, r, c] of [[46, 9, '#c8785c'], [150, 11, '#cc9460'], [262, 9, '#b86858'], [352, 11, '#cca468'], [452, 10, '#c0705c']]) { R(x - 1, h - 20, 2, 20, '#6c5060'); EB(x - r, h - 20 - r, r * 2, r * 2 - 2, c); EB(x - r + 2, h - 19 - r, r, r - 2, lt(c, .14)); }
  } } };

  /* ---- Mumbai: el puente atirantado sobre el mar, el hotel Taj con sus cúpulas y casas de balcones de colores ---- */
  PAISAJE[42] = { per: 600, h: 124, k: .07, off: 20, baja: 0, pinta(w, h) {
    const rng = RNG(4242), a1 = '#e8b09c', hz = h - 44, pc = '#f8e4cc', ps = '#dcb8a8';
    for (let x = 0; x < 330;) { const a = rng.i(11, 20), q = rng.i(20, 62); torre(x, hz + 2, a, q, a1, '#fbdcb4', rng, .22); x += a + rng.i(1, 8); }
    olas(w, hz, 44, '#7cb8b8', '#b4dccc', '#66a4ac'); R(0, hz, w, 1, '#fbe8cc');
    for (const X of [420, 520]) { for (let i = 1; i < 9; i++) { L(X, h - 112 + i * 4, X - i * 6, hz - 1, '#f0d0bc'); L(X, h - 112 + i * 4, X + i * 6, hz - 1, '#f0d0bc'); } PG([[X - 6, hz + 12], [X - 1, h - 116], [X + 2, h - 116], [X + 7, hz + 12], [X + 3, hz + 12], [X, h - 96], [X - 2, hz + 12]], pc); R(X + 1, h - 116, 1, 20, ps); }
    R(340, hz - 2, 260, 4, pc); R(340, hz + 2, 260, 1, ps); for (let x = 350; x < 600; x += 24) R(x, hz + 3, 3, 9, ps);
    const x = 170, m = '#d8a090', cu = '#c07868', by = h - 4; R(x - 66, by - 52, 132, 52, m); R(x - 66, by - 52, 132, 2, '#f4d8bc'); for (let j = by - 46; j < by - 8; j += 9) for (let i = x - 62; i < x + 60; i += 7) { R(i, j, 4, 6, '#f4d4b0'); R(i + 1, j + 1, 2, 5, '#a87078'); }
    R(x - 15, by - 62, 30, 12, '#e4b49c'); EB(x - 13, by - 84, 26, 40, (i, j) => j < 22 ? (i < 9 ? '#d08c78' : cu) : null); R(x - 1, by - 92, 2, 9, cu); for (const d of [-60, -34, 34, 60]) { R(x + d - 6, by - 62, 12, 12, '#e4b49c'); EB(x + d - 6, by - 71, 12, 18, (i, j) => j < 9 ? cu : null); R(x + d, by - 76, 1, 6, cu); }
  }, antes() { MU.vivo[42](-10, GY + 4, MU.noche()); }, vivo(x, y, h) {
    const hz = y + h - 44; for (let i = 0; i < 3; i++) { const u = x + 380 + i * 80 + rd(sin(t * .13 + i * 2) * 14), v = hz + 16 + i * 4; PG([[u, v], [u + 1, v - 13], [u + 9, v - 3]], '#fbf0dc'); PG([[u - 8, v], [u + 10, v], [u + 6, v + 3], [u - 5, v + 3]], ['#a86858', '#508c8c', '#9c7848'][i]); }
    for (let i = 0; i < 3; i++) { const u = x + 340 + (t * 9 + i * 87) % 254; R(u, hz - 4, 5, 2, ['#c87868', '#fff4dc', '#5c9c9c'][i]); }
  }, barrio: { per: 512, h: 56, k: .29, y: 36, pinta(w, h) {
    const rng = RNG(421), cs = ['#5ca8a4', '#d88c90', '#dcb468', '#7c98bc', '#94b484', '#c08cb0', '#e0a078'];
    for (let x = 0, i = 0; x < w - 26; i++) { const a = rng.i(24, 36), q = rng.i(25, 40), c = cs[i % cs.length]; R(x, h - q, a, q, c); R(x, h - q, a, 2, lt(c, .3)); R(x, h - q, 1, q, lt(c, .18));
      for (let j = h - q + 6; j < h - 6; j += 11) { for (let u = x + 3; u < x + a - 5; u += 8) { R(u, j, 5, 6, dk(c, .34)); R(u, j, 5, 1, '#f4e4c8'); } R(x + 1, j + 7, a - 2, 1, '#f4e4c8'); }
      if (rng.chance(.5)) { R(x + 5, h - q - 6, 8, 6, '#8c7c8c'); R(x + 5, h - q - 6, 8, 1, '#b4a4ac'); } else for (let u = 0; u < 4; u++) R(x + 4 + u * 5, h - q - 5, 3, 4, ['#e88a80', '#f4ecd8', '#e8c464', '#6cb0b8'][u]); x += a + (rng.chance(.3) ? 12 : 1); }
  } } };

  for (const q of [15, 19, 42]) { const p = PAISAJE[q]; p.id = q; p.barrio.id = q + 'b'; TH[q].far = () => { }; }
  TH[19].mid = { ...TH[19].mid, h: 30 }; TH[42].mid = { ...TH[42].mid, h: 30 };
  TH[15].near = { ...TH[15].near, c: '#4f9c86', c2: '#7cc0a0' }; TH[42].near = { ...TH[42].near, c: '#6a7a68', c2: '#a89068' }; // palmeras apagadas, no negras
  TH[42].tint = ['#ff8a3a', .05]; // el aire dorado sigue, pero ya no tapa los colores
  /* más plazas, para que se vea el fondo */
  for (const [q, p] of [[15, .3], [19, .26], [42, .26]]) TH[q].lots = { ...TH[q].lots, p };
  /* casas de Toronto: ladrillo mezclado con frentes pintados */
  TH[19].bld[0] = { ...TH[19].bld[0], cols: ['#b85a42', '#5a86a8', '#d0a04a', '#a84a3a', '#d8b890', '#c86a4a', '#a86a8a'], roofC: ['#4a4a5a', '#5a4450', '#40566a'] };
  /* fachadas de Mumbai con más turquesa, rosa y verde */
  TH[42].bld[0] = { ...TH[42].bld[0], cols: ['#3fa8a4', '#e8788a', '#f0b84a', '#5a8ac8', '#7ab86a', '#b87ab8', '#f0e0c0'] };
}
