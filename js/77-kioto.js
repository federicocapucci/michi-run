'use strict';
/* ============ Kioto: mejoras de la calle y del camino de Fushimi Inari ============ */
{
  const V = '#e0452a', VD = '#a82c1a', VL = '#ff7a50', K = '#241a2a', PD = '#8a8478', PL = '#b4ac9c', st = ROOF_ST.inari;

  /* ---- 1 · el bosque: niebla, cedros sagrados, bambú y un sendero de torii que sube a lo lejos ---- */
  st.back = { cvH: 300, cvW: 768, par: .5, draw(c, lits, rng) {
    const N = 768, two = (x, w, fn) => { fn(x); if (x + w > N) fn(x - N); if (x < 0) fn(x + N); };
    GRAD(0, 66, N, 190, ['#5a7a5e', '#3c6450', '#274a3a', '#183526', c], 14); R(0, 250, N, 50, c);
    for (let i = 0; i < 95; i++) { const w = 26 + rng.i(0, 34), h = 14 + rng.i(0, 14), x = rng.i(0, N), y = 26 + rng.i(0, 46); two(x, w, u => EB(u, y, w, h, i % 3 ? '#2f5a44' : '#3f6e50')); } // copas: el borde de arriba queda irregular
    for (let x = 4; x < N - 4; x += 8 + rng.i(0, 11)) R(x, 60, 2 + rng.i(0, 1), 200, '#33584a'); // troncos en la niebla
    for (const x0 of [70, 330, 590]) for (let i = 7; i >= 0; i--) { const x = x0 + i * 13, y = 196 - i * 9, s = 1 - i * .06, col = mix(V, '#3c6450', .28 + i * .07), w = rd(24 * s), h = rd(30 * s); // el sendero que sube
      R(x + 3, y - h, 2, h + 4, col); R(x + w - 5, y - h, 2, h + 4, col); R(x + 1, y - h + 6, w - 2, 2, col); R(x - 1, y - h - 1, w + 2, 3, col); R(x - 1, y - h - 2, w + 2, 1, mix(K, '#3c6450', .3)); }
    for (let x = 18; x < N - 20; x += 44 + rng.i(0, 34)) { const w = 8 + rng.i(0, 5); // cedros
      R(x, 64, w, 206, '#2b2620'); R(x, 64, 2, 206, '#5a5040'); R(x + w - 2, 64, 2, 206, '#1c1a18'); for (let y = 70; y < 250; y += 7) R(x + 2 + rng.i(0, w - 5), y, 1, 4, '#46402f');
      PG([[x - 4, 262], [x, 236], [x + w, 236], [x + w + 4, 262]], '#2b2620'); if (rng.chance(.5)) EB(x - 1, 214 + rng.i(0, 14), 5, 12, '#4a7a44');
      if (rng.chance(.4)) { const y = 150 + rng.i(0, 14); R(x - 1, y, w + 2, 4, '#e8d8a8'); R(x - 1, y + 3, w + 2, 1, '#b8a068'); for (const u of [1, w - 3]) { R(x + u, y + 4, 2, 3, '#fff'); R(x + u + 1, y + 7, 2, 3, '#fff'); } } } // árbol sagrado, con su soga
    for (let i = 0; i < 130; i++) { const x = rng.i(0, N), y = 62 + rng.i(0, 58), w = 10 + rng.i(0, 12); two(x, w, u => { EB(u, y, w, 6, '#1f4430'); EB(u + 1, y, w - 3, 3, i % 4 ? '#3f7a4c' : '#6a9a58'); }); }
    for (let x = 8; x < N - 8; x += 15 + rng.i(0, 40)) { const top = 74 + rng.i(0, 40), g1 = rng.pick(['#5aa050', '#4a8a4a', '#7ab860']); // bambú
      R(x, top, 3, 200, g1); R(x, top, 1, 200, lt(g1, .3)); for (let y = top + 6; y < 256; y += 13) { R(x - 1, y, 5, 1, dk(g1, .4)); if (rng.chance(.35)) { const d = rng.chance(.5) ? 1 : -1; for (let q = 0; q < 3; q++) L(x + 1, y, x + 1 + d * (6 + q * 2), y - 3 + q * 3, lt(g1, .15)); } } }
    for (let x = 52; x < N - 14; x += 120 + rng.i(0, 40)) { EB(x - 9, 178, 30, 26, '#ffd97822'); R(x + 5, 194, 3, 40, PD); R(x + 1, 184, 11, 9, PL); R(x + 4, 186, 5, 5, '#ffd978'); PG([[x - 2, 184], [x + 6, 178], [x + 14, 184]], PD); R(x, 192, 13, 2, PD); } // faroles de piedra
    for (const x of [120, 400, 640]) { PG([[x, 30], [x + 22, 30], [x - 40, 256], [x - 86, 256]], '#ffe9a816'); PG([[x + 34, 30], [x + 42, 30], [x - 8, 256], [x - 26, 256]], '#ffe9a81c'); } // rayos de sol
    for (let i = 0; i < 150; i++) { const x = rng.i(0, N), y = 226 + rng.i(0, 26); L(x, y, x + rng.i(-5, 5), y - 6 - rng.i(0, 5), i % 3 ? '#3f7a44' : '#6a9a50'); }
  }, motion(x, by) { for (let i = 0; i < 16; i++) { const a = sin(t * (1.1 + i % 3 * .4) + i * 2.1); if (a > .1) { const px = x + (i * 47 + sin(t * .5 + i) * 9 + 768) % 768, py = by + 130 + (i * 31) % 96 + cos(t * .7 + i * 1.7) * 6; R(px - 1, py, 3, 1, '#ffe94d50'); R(px, py - 1, 1, 3, '#ffe94d50'); P(px, py, '#fff6a0'); } } } }; // luciérnagas

  /* ---- 2 · los habitantes del santuario ---- */
  hz('kitsune', { f: () => mkQuad({ L: 9, H: 5, leg: 3, neck: 1, head: 5, c: '#fbf6ee', legC: '#e8dcd0', tail: 'bush', tailC: '#ffffff', ear: 'up', snout: 2, snoutC: '#fbf6ee', extra: (bx, by, hx, hy) => { R(hx - 1, hy + 4, 4, 2, V); P(hx + 1, hy + 6, GOLD); P(hx + 1, hy - 2, V); P(hx + 4, hy + 2, V); } }), b: 'hp', v: 26, bh: 15, per: .85, hb: [12, 8], k: 'flee', s: 1 });
  hz('tanukiCorre', { f: () => mkQuad({ L: 9, H: 6, leg: 2, head: 6, c: '#94704c', c2: '#e8d0a8', belly: 1, tail: 'bush', tailC: '#6a4a32', ear: 'round', earC: '#4a3222', snout: 1, extra: (bx, by, hx, hy) => { R(hx + 3, hy + 1, 4, 2, '#3a2418'); P(hx + 5, hy + 1, '#fff'); } }), b: 'wk', v: 42, hb: [12, 7], k: 'flee', s: 1, fps: 10 });
  hz('kitsunebi', { f: () => [0, 1].map(k => S(12, 13, () => { PG([[1, 9], [2, 4 + k], [4, 6], [6 - k, 0], [9, 5], [11, 3 + k], [11, 9], [6, 13]], '#3f8af0'); EB(2, 5, 8, 8, '#7fd0ff'); EB(3, 7, 6, 5, '#e8fbff'); P(5, 8, INK); P(8, 8, INK); }, { ol: '#1f3a8a' })), b: 'fl', v: 70, y: [7, 9], amp: 1, hb: [8, 8], k: 'smash', s: 1, coins: 2, fps: 10 }); // fuego de zorro
  Object.assign(st.hz, { gatoCallejero: 'kitsune', rata: 'tanukiCorre', vencejo: 'kitsunebi' });

  /* ---- 3 · tres frentes que se alternan: túnel de torii, pabellón y muro con zorros ---- */
  const torii = st.canvas;
  st.canvas = c => {
    const { w, hh, rng, rb, ed: e } = c, kind = rb.seed % 3; if (!kind) return torii(c);
    if (kind === 1) { // pabellón
      R(0, 4, w, hh - 4, '#f0e4cc'); R(0, 7, w, 2, '#c8b898');
      for (let x = 15; x < w - 16; x += 44) { R(x, 13, 15, 15, VD); R(x + 1, 14, 13, 13, '#2f6a52'); for (let q = x + 3; q < x + 13; q += 3) R(q, 14, 1, 13, '#1c4636'); R(x + 1, 20, 13, 1, '#1c4636'); R(x + 1, 14, 13, 1, '#5a9a7a'); } // entre farol y farol, que cuelgan cada 44 px
      R(0, 32, w, 3, V); R(0, 32, w, 1, VL); for (let x = 34; x < w; x += 44) { R(x, 4, 4, hh, V); R(x, 4, 1, hh, VL); R(x + 3, 4, 1, hh, VD); R(x, 11, 4, 2, GOLD); R(x, 32, 4, 2, GOLD); }
      for (let x = 14; x < w - 8; x += 44) { L(x - 8, 37, x, 41, '#8a5ac0'); L(x, 41, x + 8, 37, '#8a5ac0'); R(x - 1, 41, 2, 4, '#fff'); } // tela violeta
      R(0, hh - 9, w, 9, PD); R(0, hh - 9, w, 1, PL); for (let x = 6; x < w; x += 15) R(x, hh - 8, 1, 8, '#6a665c');
    } else { // muro de piedra con musgo, nichos y zorros guardianes
      R(0, 4, w, hh - 4, PD); for (let y = 6, k = 0; y < hh; y += 9, k++) { R(0, y + 8, w, 1, '#6a665c'); for (let x = (k % 2) * 9 - 3; x < w; x += 18) { R(x, y, 1, 8, '#6a665c'); R(x + 1, y, 16, 1, '#9c9688'); } }
      for (let x = 0; x < w; x += 5) R(x, 4, 5, 2 + rng.i(0, 6), rng.chance(.5) ? '#4f8a48' : '#6aa458'); for (let i = 0; i < w / 14; i++) EB(rng.i(0, w - 10), 16 + rng.i(0, hh - 26), 6 + rng.i(0, 7), 3, '#5a8a4e');
      for (let x = 23; x < w - 20; x += 88) { EB(x - 3, 10, 24, 28, '#ffd97818'); EB(x, 12, 18, 14, K); R(x, 19, 18, 16, K); R(x - 1, 35, 20, 2, PL); // nicho
        EB(x + 4, 22, 8, 12, '#f4f0ea'); EB(x + 6, 16, 7, 6, '#f4f0ea'); R(x + 7, 14, 1, 3, '#f4f0ea'); R(x + 11, 14, 1, 3, '#f4f0ea'); P(x + 11, 18, V); R(x + 6, 22, 6, 2, V); L(x + 4, 33, x + 2, 25, '#f4f0ea', 2); R(x + 14, 30, 2, 5, '#fff4d8'); P(x + 14, 28, '#ffb347'); P(x + 15, 29, '#ffe94d'); }
    }
    R(0, 3, w, 2, kind === 1 ? V : '#6a665c'); R(-1, 0, w + 2, 4, K); R(0, 0, w, 2, e);
  };

  /* ---- 4 · piezas propias: un taiko que hace rebotar y un mirador de madera ---- */
  Object.assign(ROOF_PROPS, {
    taikoInari: () => ({ pl: [[1, 37, 14, 'b']], cv: S(38, 16, () => {
      L(5, 5, 2, 15, '#5a3a25', 2); L(32, 5, 34, 15, '#5a3a25', 2); R(4, 13, 30, 2, '#5a3a25'); EB(3, 3, 32, 12, '#b8402a'); R(4, 5, 30, 7, '#b8402a'); R(5, 6, 28, 1, '#e0654a'); R(5, 11, 28, 1, '#7a2418');
      R(1, 2, 36, 3, '#f8ecd0'); R(1, 2, 36, 1, '#fff'); for (let x = 3; x < 36; x += 4) P(x, 5, GOLD); EB(15, 6, 8, 7, K); EB(16, 7, 3, 3, GOLD); EB(19, 7, 3, 3, GOLD); EB(18, 9, 3, 3, GOLD); }) }),
    miradorInari: () => ({ pl: [[3, 45, 22, 'c'], [1, 47, 45]], cv: S(48, 46, (w, h) => {
      const a = '#8a5a3c', b = '#6a4028'; for (const x of [3, 22, 41]) { R(x, 1, 4, h - 1, a); R(x, 1, 1, h - 1, '#b07a4a'); R(x + 3, 1, 1, h - 1, b); R(x - 1, h - 3, 6, 3, PD); }
      for (const y of [12, h - 10]) { R(0, y, 48, 3, a); R(0, y, 48, 1, '#b07a4a'); R(0, y + 2, 48, 1, b); } for (const x of [9, 28]) { R(x, 15, 11, 9, V); R(x, 15, 11, 1, VL); EB(x + 3, 17, 5, 5, GOLD); }
      R(0, 1, 48, 3, V); R(0, 1, 48, 1, T.edge || CREAM); R(0, 3, 48, 1, VD); for (const x of [0, 45]) R(x, 0, 3, 3, GOLD); }) })
  });
  Object.assign(st.pr, { toldo: 'taikoInari', andamio: 'miradorInari' });
  st.cajas = ['daruma', 'maceta', 'maneki'];

  /* ---- 5 · la calle: casas bajas de madera al fondo, una maiko y un jinrikisha ---- */
  // pagoda de n pisos con aleros curvos: x = centro, by = base, w0 = medio ancho del alero de abajo, dh = alto de cada piso
  const pagoda = (x, by, n, w0, dh, p) => {
    R(x - w0 + 3, by - 3, w0 * 2 - 5, 4, p.stone); R(x - w0 + 5, by - 5, w0 * 2 - 9, 2, p.stone);
    for (let k = 0; k < n; k++) {
      const y = by - 5 - k * dh, d = rd(w0 - k * w0 * .12), bw = rd(d * .6), h = dh - 5;
      R(x - bw, y - h, bw * 2 + 1, h, p.wall); for (let q = -bw; q <= bw; q += max(4, rd(bw / 2.2))) R(x + q, y - h, 1, h, p.post); R(x + bw, y - h, 1, h, p.post);
      for (const q of [-rd(bw * .55), rd(bw * .3)]) R(x + q, y - h + 3, max(2, rd(bw * .28)), max(2, h - 5), p.lit); R(x + bw - 2, y - h, 2, h, p.shade);
      R(x - bw - 2, y - 2, bw * 2 + 5, 1, p.post); for (let q = -bw - 2; q <= bw + 2; q += 2) R(x + q, y - 2, 1, 2, p.post); // baranda
      const ey = y - h; R(x - bw - 2, ey, bw * 2 + 5, 1, p.shade); R(x - bw - 4, ey - 1, bw * 2 + 9, 1, p.post); // ménsulas
      for (let q = -d; q <= d; q++) { const u = abs(q) / d, up = rd(3.4 * u ** 3), top = rd(4 * (1 - u) ** .7); R(x + q, ey - 2 - up - top, 1, top + 1, q % 3 ? p.roof : p.tile); P(x + q, ey - 1 - up, p.edge); } // techo que se levanta en las puntas
      R(x - d - 1, ey - 6, 1, 2, p.edge); R(x + d + 1, ey - 6, 1, 2, p.edge); P(x - d, ey - 1, p.gold); P(x + d, ey - 1, p.gold); // campanitas
    }
    const ty = by - 5 - n * dh - 1; R(x, ty - 22, 1, 23, p.edge); for (let i = 0; i < 6; i++) R(x - (i < 4 ? 2 : 1), ty - 5 - i * 2, i < 4 ? 5 : 3, 1, p.gold); EB(x - 1, ty - 22, 3, 4, p.gold); R(x - 3, ty - 2, 7, 2, p.roof); // aguja con anillos
  };
  const pagTones = (far, k) => ({ stone: mix('#8a8090', far, k), wall: mix('#f4e0c8', far, k), post: mix('#c83a2a', far, k * .8), lit: '#ffd9a0', shade: mix('#5a3050', far, k), roof: mix('#3a3450', far, k * .8), tile: mix('#6a6484', far, k), edge: mix('#251c38', far, k * .7), gold: mix('#ffd24a', far, k * .5) });
  TH[0].far = (w, h, a, b) => { // el Fuji con sombra y nieve, las lomas y la gran pagoda
    const by = h - 6, fx = w * .34; FAR.mount(fx, by, 210, 112, a, '#fff4ea'); PG([[fx + 6, by - 112], [fx + 17, by - 112], [fx + 105, by], [fx + 34, by]], mix(a, b, .35)); PG([[fx + 6, by - 112], [fx + 17, by - 112], [fx + 42, by - 80], [fx + 28, by - 84], [fx + 22, by - 74], [fx + 13, by - 88]], '#e8d0dc');
    for (const [dx, y0, l] of [[-10, 78, 20], [2, 76, 15]]) PG([[fx + dx, by - y0 - 6], [fx + dx + 5, by - y0 - 6], [fx + dx + 1, by - y0 + l]], '#fff4ea');
    FAR.hills(w, by, b, 26, 5, 1); if (!sinEmblema) pagoda(rd(w * .53), by - 14, 5, 25, 18, pagTones(b, .42));
  };
  const line0 = districtLine;
  districtLine = function (cy, open) {
    if (z === 0 && richArt()) cache('district291-0', () => draw(512, 132, () => { // casas de té en vez de edificios
      const rng = RNG(4107), far = T.pal[4];
      for (let x = 0; x < 512;) { const w = min(512 - x, 30 + rng.i(0, 22)), y = 84 + rng.i(0, 12), wall = mix(rng.pick(['#8a5a48', '#a87a5a', '#74464a']), far, .5), roof = mix('#3f3450', far, .35), tl = lt(roof, .16);
        R(x, y, w, 132 - y, wall); PG([[x - 3, y], [x + 5, y - 11], [x + w - 5, y - 11], [x + w + 3, y]], roof); R(x + 4, y - 12, w - 8, 2, tl); for (let q = x + 3; q < x + w - 2; q += 4) L(q + 2, y - 9, q, y - 2, tl); R(x - 3, y - 1, w + 6, 2, dk(roof, .2));
        for (let q = x + 4; q < x + w - 8; q += 11) { const on = rng.chance(.6); R(q, y + 5, 8, 9, dk(wall, .35)); R(q + 1, y + 6, 6, 7, on ? '#ffd9a0' : lt(wall, .12)); R(q + 3, y + 6, 1, 7, dk(wall, .35)); R(q + 1, y + 9, 6, 1, dk(wall, .35)); }
        R(x - 1, y + 18, w + 2, 3, roof); for (let q = x + 5; q < x + w - 5; q += 13) { R(q, y + 21, 5, 6, '#e8553a'); R(q + 1, y + 22, 3, 3, '#ffd978'); } x += w; }
    }));
    return line0(cy, open);
  };
  hz('maiko', { f: () => [0, 1].map(k => S(22, 31, () => {
    g.drawImage(mkPerson({ dress: '#3f66c4', dress2: '#ffb0c8', top: '#3f66c4', hair: '#2b2440', hat: ['flower', '#ff7ab0'], skin: '#fff0e4' })[k], 0, 2); R(4, 18, 9, 3, '#e8455a'); R(4, 19, 9, 1, GOLD);
    R(14, 5, 1, 15, '#5a3a25'); PG([[4, 8], [14, 0], [22, 8]], '#e8455a'); PG([[10, 8], [14, 0], [17, 8]], '#fff4d8'); R(4, 7, 18, 1, '#a82a40'); })), b: 'st', k: 0, s: 0, hb: [8, 20], fps: 1.6 });
  hz('jinrikisha', { f: () => [0, 1].map(k => S(48, 26, (w, h) => {
    const wd = '#8a5a3c'; R(2, 3, 3, 12, K); R(1, 2, 24, 3, '#b8323f'); R(1, 2, 24, 1, '#ff7a80'); R(21, 5, 1, 9, wd); R(4, 11, 19, 6, '#b8323f'); R(4, 11, 19, 1, '#ff7a80'); R(3, 16, 22, 2, wd); L(22, 16, 41, 14, wd, 2);
    EB(6, h - 14, 14, 14, INK); EB(8, h - 12, 10, 10, '#d9b47a'); for (const [a, b] of k ? [[4, 4], [-4, 4]] : [[5, 0], [0, 5]]) L(13 - a, h - 7 - b, 13 + a, h - 7 + b, wd); EB(11, h - 9, 4, 4, wd);
    R(36, 9, 6, 8, '#33407a'); R(36, 14, 6, 1, '#fff'); L(37, 17, k ? 33 : 38, 23, SKINS[0], 2); L(40, 17, k ? 43 : 39, 23, SKINS[0], 2); R(k ? 33 : 38, 24, 3, 2, INK); R(k ? 43 : 39, 24, 3, 2, INK); R(40, 12, 4, 2, SKINS[0]);
    EB(36, 3, 7, 7, SKINS[0]); P(41, 6, INK); PG([[33, 4], [39, 0], [46, 4]], '#e9c46a'); })), b: 'vh', v: -30, solid: 1, top: 23, tx: [-22, 1], hb: [40, 16], fps: 6, face: 1 });
  TH[0].haz.low.push('maiko'); TH[0].haz.veh = ['jinrikisha'];
}
