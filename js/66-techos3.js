'use strict';
/* ============ caminos especiales ============
   Usan el mismo motor que los techos (tramos largos, huecos, piezas altas y las reglas de «nada imposible»), pero cada uno es otro lugar:
   su piso, su fondo, sus piezas y sus bichos. Se entra por un pasillo: mientras el gato pasa por delante, hay que deslizar. Quien no lo hace sigue por la calle. */
{
  const { ed, IR, swoop, kite, hut, mkWin, tejas, legs } = RK;
  // agua que se ve por los huecos y por debajo: una franja con reflejos que se mueven y, si se pide, espuma en el borde
  const agua = (y0, base, hi, foam, camX) => { if (y0 >= H) return; R(0, y0, W, H - y0, base); const t = elapsed;
    for (let k = 0; k < 4; k++) { const y = y0 + 3 + k * 7; if (y >= H) break; const o = ((fl(camX * (.9 - k * .1) + t * (10 + k * 4)) % 24) + 24) % 24; for (let x = -o; x < W; x += 24) R(x + (k % 2) * 9, y, 8 - k, 1, hi); }
    if (foam) { const o = ((fl(camX + t * 14) % 12) + 12) % 12, b = fl(t * 3) % 2; for (let x = -o; x < W; x += 12) { R(x, y0, 7, 1, foam); R(x + 2, y0 + 1 + b, 4, 1, foam); } } };
  const arcos = (st, sh, dk2) => () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { // puentecito de arcos: se cruza por arriba
    for (const x of [0, 19, 38]) { R(x, 6, 3, h - 6, st); R(x + 17, 6, 3, h - 6, sh); R(x + 3, 6, 14, 3, st);
      PG([[x + 3, 6], [x + 10, 6], [x + 10, 9], [x + 7, 12], [x + 5, 18], [x + 4, 26], [x + 3, 26]], st); PG([[x + 17, 6], [x + 10, 6], [x + 10, 9], [x + 13, 12], [x + 15, 18], [x + 16, 26], [x + 17, 26]], sh); }
    R(0, 0, 58, 6, st); R(0, 0, 58, 1, ed()); R(0, 5, 58, 1, dk2); for (let x = 6; x < 56; x += 9) R(x, 2, 1, 3, dk2);
  }) });

  /* ---------- Córdoba: La Cañada. Se corre por el paredón, con el arroyo abajo; las ramas de las tipas son las plataformas ---------- */
  const T1 = '#6a4a30', T2 = '#8a6444', TD = '#4a3220', G1 = '#3f8a4a', G2 = '#5aa85a', G3 = '#2f6a3a', S1 = '#b8a888', S2 = '#a09070', S3 = '#d0c0a0';
  swoop('benteveoTecho', { L: 11, c: '#8a6a3a', wing: '#6a4a26', headC: '#2b2440', belly: '#ffd23a', beak: 3, beakC: '#2b2440', legC: '#2b2440', eye: '#ffffff', tailC: '#6a4a26' });
  hz('horneroV', { f: () => bird('horV', { L: 9, c: '#b8703a', wing: '#8a4a26', headC: '#b8703a', beakC: '#5a3a26', belly: '#f0d0a0', legC: '#5a3a26' }).fly, b: 'fl', v: 70, y: [7, 9], amp: 1, k: 'flee', s: 1, fps: 12 });
  hz('termoMate', { f: () => [S(13, 14, (w, h) => { // termo y mate
    R(1, 2, 5, h - 2, '#3f7a5a'); R(1, 2, 1, h - 2, '#5aa87a'); R(5, 2, 1, h - 2, '#2f5a44'); R(1, 0, 5, 2, '#c9c4d6'); R(2, 6, 3, 1, '#c9c4d6'); R(6, 4, 1, 5, '#c9c4d6'); EB(7, 8, 6, 6, '#8a5a3c'); R(7, 8, 6, 1, '#9ad05a'); R(8, 7, 4, 1, '#c9c4d6'); L(11, 7, 12, 3, '#e4e8f0');
  })], b: 'st', k: 0, s: 0 });
  hz('bancoPiedra', { f: () => [S(20, 13, (w, h) => { // banco de piedra
    R(0, 4, 20, 4, S3); R(0, 4, 20, 1, '#e8dcc0'); R(0, 7, 20, 1, S2); R(2, 8, 4, h - 8, S1); R(14, 8, 4, h - 8, S1); R(5, 8, 1, h - 8, S2); R(17, 8, 1, h - 8, S2); R(1, 0, 18, 1, S2); R(1, 0, 1, 4, S2); R(18, 0, 1, 4, S2); R(6, 0, 1, 4, S2); R(13, 0, 1, 4, S2); EB(8, 2, 4, 2, G2);
  })], b: 'st', k: 0, s: 1 });
  hz('ramaEspinas', { f: () => [S(38, 22, (w, h) => { // rama con espinas, baja: se pasa deslizando
    R(1, 2, 3, h - 2, T1); R(34, 2, 3, h - 2, T1); R(1, 2, 1, h - 2, T2); R(34, 2, 1, h - 2, T2);
    L(3, 4, 12, 8, T1, 3); L(12, 8, 19, 10, T1, 3); L(19, 10, 26, 8, T1, 3); L(26, 8, 35, 4, T1, 3);
    L(4, 5, 12, 9, T2); L(26, 9, 34, 5, T2); for (const [x, y, d] of [[6, 4, -1], [10, 7, -1], [15, 9, -1], [22, 9, -1], [28, 6, -1], [32, 4, -1], [8, 9, 1], [13, 12, 1], [19, 13, 1], [25, 12, 1], [30, 9, 1]]) { R(x, y + (d < 0 ? -2 : 0), 1, 3, '#fff4d8'); P(x + 1, y + d, '#fff4d8'); P(x, y + d * 2 + (d < 0 ? 0 : 1), '#e8455a'); } /* espinas de palo borracho, con la punta roja */
  }, { ol: null })], b: 'hg', y: [0, 0], hb: [14, 8], by: 7, k: 0, s: 0 });
  Object.assign(ROOF_PROPS, {
    tipa: () => ({ tree: 1, pl: [[0, 42, 22], [6, 36, 47]], cv: S(42, 53, (w, h) => { // tipa: una rama baja y una alta
      PG([[17, h], [18, h - 30], [19, h - 47], [23, h - 47], [24, h - 30], [26, h]], T1); R(19, h - 44, 1, 42, T2); EB(19, h - 16, 4, 5, TD);
      R(0, h - 24, 42, 3, T1); R(0, h - 24, 42, 1, ed()); R(0, h - 21, 42, 1, TD); L(4, h - 22, 18, h - 12, T1, 2); L(38, h - 22, 25, h - 14, T1, 2);
      R(6, h - 47, 30, 3, T1); R(6, h - 47, 30, 1, ed()); R(6, h - 44, 30, 1, TD); L(9, h - 45, 19, h - 36, T1, 2); L(33, h - 45, 24, h - 38, T1, 2);
      for (const [x, y, ww, hh2, c] of [[-2, h - 31, 10, 7, G1], [34, h - 30, 10, 6, G2], [2, h - 53, 12, 6, G2], [28, h - 53, 13, 6, G1], [-1, h - 20, 8, 5, G3], [36, h - 20, 7, 5, G1], [10, h - 43, 7, 4, G3], [26, h - 43, 7, 4, G2]]) EB(x, y, ww, hh2, c);
      for (const [x, y] of [[4, h - 51], [10, h - 50], [31, h - 51], [37, h - 50], [1, h - 29], [39, h - 28], [12, h - 42]]) P(x, y, '#ffd23a');
    }) }),
    ramaBaja: () => ({ tree: 1, pl: [[0, 34, 28]], cv: S(34, 28, (w, h) => { // tronco con una rama gruesa arriba
      PG([[12, h], [13, 6], [20, 6], [22, h]], T1); R(14, 6, 1, h - 6, T2); R(0, 0, 34, 4, T1); R(0, 0, 34, 1, ed()); R(0, 3, 34, 1, TD); L(3, 3, 13, 12, T1, 2); L(31, 3, 21, 12, T1, 2);
      EB(15, 13, 5, 6, '#2b2440'); P(16, 15, '#ffe94d'); P(18, 15, '#ffe94d'); EB(-2, 3, 9, 6, G1); EB(27, 3, 9, 6, G2); EB(7, 4, 6, 4, G3); P(2, 5, '#ffd23a'); P(30, 6, '#ffd23a');
    }) }),
    puentecito: arcos(S3, S1, S2),
    farolNido: () => ({ pl: [[1, 35, 27]], loft: 1, cv: S(36, 34, (w, h) => { // farola de dos brazos, con un nido de hornero: al acercarse, salen volando
      R(17, 7, 2, h - 7, '#3a3f5e'); R(15, h - 4, 6, 4, '#3a3f5e'); R(14, h - 1, 8, 1, '#2b2440'); R(0, 6, 36, 2, '#3a3f5e'); R(1, 6, 34, 1, ed()); L(6, 8, 16, 16, '#3a3f5e'); L(30, 8, 19, 16, '#3a3f5e');
      for (const x of [2, 29]) { R(x, 8, 5, 7, '#2b2440'); R(x + 1, 9, 3, 5, '#ffe9a8'); PG([[x - 1, 8], [x + 2, 8], [x + 6, 8]], '#3a3f5e'); EB(x - 1, 14, 7, 4, '#ffe9a830'); }
      EB(20, 0, 9, 7, '#b8703a'); EB(21, 1, 3, 3, '#d8905a'); EB(24, 3, 3, 3, '#2b2440'); EB(9, 1, 6, 5, '#b8703a'); P(15, 2, '#5a3a26'); P(11, 2, INK);
    }) }),
    toldoFeria: () => RK.toldo('#e8853a'),
    salidaCba: () => RK.salida({ wall: S1, line: S2, cap: S3, capS: S2, frame: S3, door: '#3f7a5a', plain: 1 }),
    farolCba: () => ({ pl: [], cv: S(15, 34, (w, h) => { // la columna de piedra con su farola y sus flores
      R(5, 14, 5, h - 14, '#e8e4dc'); R(5, 14, 1, h - 14, '#ffffff'); R(9, 14, 1, h - 14, '#c0bcb0'); R(3, h - 3, 9, 3, '#d8d4c8'); R(2, 12, 11, 3, '#e8e4dc'); EB(1, 8, 13, 6, '#3f8a4a'); for (const [x, y] of [[2, 9], [6, 8], [10, 9], [12, 10]]) P(x, y, '#ffd23a');
      R(7, 5, 1, 4, '#2b2440'); R(4, 1, 7, 5, '#2b2440'); R(5, 2, 5, 3, '#ffe9a8'); PG([[3, 1], [7, -2], [11, 1]], '#2b2440'); P(7, 0, '#2b2440');
    }) }),
    tipaAlta: () => ({ tree: 1, pl: [], cv: S(52, 70, (w, h) => { // tipa grande, de adorno: tronco torcido y copa ancha
      PG([[23, h], [24, h - 22], [21, h - 38], [24, h - 40], [27, h - 24], [29, h]], T1); R(25, h - 30, 1, 30, T2); L(22, h - 38, 10, h - 52, T1, 3); L(24, h - 38, 38, h - 54, T1, 3); L(14, h - 48, 6, h - 50, T1, 2); L(34, h - 50, 44, h - 50, T1, 2);
      for (const [x, y, ww, hh2, c] of [[0, 8, 22, 14, G3], [14, 2, 24, 14, G1], [30, 8, 22, 14, G3], [4, 16, 18, 10, G1], [28, 16, 20, 10, G1], [16, 10, 20, 12, G2], [-2, 18, 12, 8, G2], [40, 18, 12, 8, G2], [8, 4, 12, 7, '#8ad05a'], [30, 4, 12, 6, '#8ad05a']]) EB(x, y, ww, hh2, c);
      for (const [x, y] of [[6, 12], [18, 6], [26, 9], [38, 12], [44, 20], [12, 20], [32, 18]]) P(x, y, '#ffd23a');
    }) }),
    matero: () => ({ pl: [], cv: S(24, 10, (w, h) => { // la merienda: mantel, termo, mate y criollitos
      R(0, h - 2, 24, 2, '#e8455a'); for (let x = 0; x < 24; x += 4) R(x, h - 2, 2, 2, '#fff'); R(3, 1, 4, h - 3, '#3f7a5a'); R(3, 0, 4, 2, '#c9c4d6'); EB(9, 3, 5, 5, '#8a5a3c'); R(9, 3, 5, 1, '#9ad05a'); L(12, 3, 13, 0, '#e4e8f0'); for (const x of [16, 19]) EB(x, 5, 3, 3, '#e8b85a');
    }) })
  });
  roofCity(13, { p: .6, secs: 26, st: 'canada', entry: 'pasillo', say: 'LA CAÑADA ↓', h0: 14, back: '#2f5a3a', lit: ['#ffd23a'] }, {
    noFar: 1, loft: 'horneroV', pHigh: .46, pDeco: .9, hs: { flat: 1, min: 6, max: 30, steps: [8, 12, -8, -12, 0, 6, -6] }, pas: pasGen('CAÑADA', S1, S3, '#3f7a5a'),
    hz: { chimenea: 'termoMate', aireTecho: 'bancoPiedra', vapor: 'chorro', cablePelado: 'ramaEspinas', basquet: 'futbol', gatoCallejero: 'perroAzotea', halconTecho: 'benteveoTecho', vencejo: 'cotorraTecho', dronTecho: 'barrilete' },
    pr: { caseta: 'ramaBaja', tanque: 'tipa', cartel: 'puentecito', palomar: 'farolNido', toldo: 'toldoFeria', salida: 'salidaCba' },
    statics: ['chim', 'aire', 'vapor', 'cable', 'cable', 'cajas'], high: ['soga', 'soga', 'tanque', 'tanque', 'tanque', 'palomar', 'cartel', 'toldo', 'andamio'], cajas: ['fernet', 'maceta', 'caja'], deco: ['tipaAlta', 'tipaAlta', 'tipaAlta', 'farolCba', 'tipaAlta', 'matero'],
    hh: seg => seg.h + 18,
    canvas(c) { const { w, hh, rng } = c, A = '#b4ac9c', B2 = '#9c9484', C2 = '#cfc8b8'; // el paredón de calicanto visto desde la vereda: piedras irregulares y una tapa gruesa de lajas
      R(0, 7, w, hh - 7, A); for (let y = 8, k = 0; y < hh; y += 6 + (k % 2), k++) { R(0, y + 5 + (k % 2), w, 1, B2); for (let x = rng.i(-6, 2); x < w; x += rng.i(8, 17)) { R(x, y, 1, 6 + (k % 2), B2); if (rng.chance(.3)) R(x + 2, y + 1, rng.i(3, 6), 2, C2); else if (rng.chance(.2)) R(x + 2, y + 2, rng.i(3, 7), 3, '#a69e8e'); } }
      for (let i = 0; i < w / 50; i++) EB(rng.i(0, w - 14), rng.i(12, max(13, hh - 5)), rng.i(6, 14), 3, '#8aa860'); // musgo
      for (let x = rng.i(8, 40); x < w - 12; x += rng.i(36, 90)) for (let k = 0; k < 3; k++) { const len = rng.i(5, 15); R(x + k * 3, 6, 2, len, k % 2 ? G1 : G3); P(x + k * 3, 6 + len, G2); } // enredadera
      for (let x = rng.i(4, 30); x < w - 8; x += rng.i(20, 60)) { R(x, hh - 3, 1, 3, G1); R(x + 2, hh - 4, 1, 4, G2); R(x + 4, hh - 2, 1, 2, G1); } // pasto al pie
      R(0, 7, 3, hh, lt(A, .12)); R(w - 4, 7, 4, hh, dk(A, .2)); R(-1, 0, w + 2, 7, C2); R(0, 0, w, 2, ed()); R(0, 6, w, 1, B2); for (let x = rng.i(6, 14); x < w; x += rng.i(11, 22)) R(x, 2, 1, 4, B2); },
    under(camX, cy) { const o = ((fl(camX * .8) % 18) + 18) % 18; R(0, GY - 12 + cy, W, 18, '#8f8778'); R(0, GY - 12 + cy, W, 3, '#b4ac9c'); for (let x = -o; x < W; x += 18) R(x, GY - 9 + cy, 1, 15, '#7a7264'); agua(GY + 5 + cy, '#5a8a7a', '#a8d0b8', '#d8f0e0', camX); }, // por los huecos: el paredón de la otra orilla y el agua
    over(camX, cy) { const ys = GY + 18 + cy; // por delante del paredón: los troncos que nacen de la vereda, y la vereda
      for (const l of lots) if (l.tree) { const x = rd(l.x + l.w / 2 - camX), yt = GY - l.e + cy; if (x < -12 || x > W + 12 || yt >= ys) continue; R(x - 3, yt, 8, ys - yt, T1); R(x - 2, yt, 1, ys - yt, T2); R(x + 3, yt, 2, ys - yt, TD); for (let y = yt + 5; y < ys - 4; y += 9) R(x - 1, y, 3, 1, TD); PG([[x - 7, ys], [x - 3, ys - 6], [x + 5, ys - 6], [x + 9, ys]], T1); }
      R(0, ys, W, H - ys, '#b8b0a4'); R(0, ys, W, 2, '#d8d0c4'); const o = ((fl(camX) % 20) + 20) % 20; for (let y = ys + 9; y < H; y += 9) R(0, y, W, 1, '#9a9288'); for (let x = -o; x < W; x += 20) for (let y = ys + 2, k = 0; y < H; y += 9, k++) R(x + (k % 2) * 10, y, 1, 7, '#9a9288'); },
    rope(w, hh, top, ha, hb, rng) { return draw(w, hh, () => { // una rama larga entre dos troncos
      R(0, 1, 3, top - ha, T1); R(w - 3, 1, 3, top - hb, T1); R(0, 1, 1, top - ha, T2); R(0, 0, w, 3, T1); R(1, 0, w - 2, 1, ed()); R(0, 3, w, 1, TD);
      for (let x = 5; x < w - 9; x += 9 + rng.i(0, 6)) { EB(x, 3, 6 + rng.i(0, 3), 4 + rng.i(0, 2), rng.pick([G1, G2, G3])); if (rng.chance(.35)) P(x + 2, 6, '#ffd23a'); } }); },
    back: { cvH: 170, draw(c, lits, rng) { const B0 = 126; // la otra orilla: edificios de departamentos y, por delante, la arboleda
      let x = -8; while (x < 384) { const bw = 38 + rng.i(0, 30), bh = 70 + rng.i(0, 56), col = rng.pick(['#d8c8a8', '#c08060', '#e0d4bc', '#b87858', '#cfc4b0']), top = B0 - bh; R(x, top, bw, bh, col); R(x, top, bw, 2, lt(col, .2)); R(x + bw - 4, top, 4, bh, dk(col, .14));
        for (let y = top + 7; y < B0 - 6; y += 9) { R(x + 2, y + 5, bw - 6, 1, dk(col, .22)); for (let q = x + 4; q < x + bw - 8; q += 8) R(q, y, 4, 4, rng.chance(.2) ? '#ffe9a8' : dk(col, .4)); } x += bw + rng.i(0, 6); }
      R(0, B0 - 8, 384, 52, dk(c, .1)); for (let k = 0; k < 2; k++) for (let tx = -6 + k * 13; tx < 384; tx += 24 + rng.i(0, 10)) { const th = 54 + rng.i(0, 26) - k * 8, ty = B0 - th; R(tx + 8, ty + 14, 4, th, dk(c, .45)); L(tx + 9, ty + 26, tx - 2, ty + 12, dk(c, .45), 2); L(tx + 10, ty + 24, tx + 22, ty + 10, dk(c, .45), 2);
        for (let j = 0; j < 7; j++) EB(tx + rng.i(-12, 12), ty + rng.i(-6, 18), 16 + rng.i(0, 12), 9 + rng.i(0, 7), [c, lt(c, .16), '#5aa85a', '#8ad05a', dk(c, .12)][(j + k) % 5]); for (let j = 0; j < 5; j++) P(tx + rng.i(-8, 26), ty + rng.i(0, 20), lits[0]); } } }
  });

  /* ---------- Florencia: Ponte Vecchio, por dentro. Se corre por los techitos de las joyerías; atrás, pegada, la pared del Corredor ---------- */
  kite('aquilone', '#b8283a', '#ffffff', '#ffd23a');
  const WD = '#5a3a22', WL = '#7a5234', WK = '#3a2412', OC = '#e8b84a', OC2 = '#d0a038', PF = '#a89878', PF2 = '#8a7a5e';
  Object.assign(ROOF_PROPS, {
    sopralzo: () => ({ pl: [[0, 42, 22], [6, 36, 47]], cv: S(42, 53, (w, h) => { // el cuartito de madera que sobresale arriba de los locales
      R(2, h - 22, 38, 22, WL); for (let x = 6; x < 40; x += 5) R(x, h - 22, 1, 22, WD); R(2, h - 22, 2, 22, '#9a6e48'); R(36, h - 22, 4, 22, WD); R(13, h - 16, 16, 12, WK); R(14, h - 15, 14, 10, '#ffe9a8'); R(20, h - 15, 2, 10, WK); for (const x of [15, 23]) { P(x + 1, h - 12, '#ffd24a'); P(x + 3, h - 9, '#ffd24a'); P(x + 2, h - 7, '#fff'); }
      R(8, h - 46, 26, 22, OC); R(8, h - 46, 2, 22, '#f4cc6a'); R(31, h - 46, 3, 22, OC2); R(14, h - 41, 14, 12, PF); R(16, h - 39, 10, 8, '#3a4a6a'); R(20, h - 39, 2, 8, PF); R(11, h - 41, 3, 12, '#3f7a5a'); R(28, h - 41, 3, 12, '#3f7a5a'); for (let y = h - 39; y < h - 30; y += 3) { R(11, y, 3, 1, '#2f5a44'); R(28, y, 3, 1, '#2f5a44'); }
      R(0, h - 24, 42, 3, '#c8643a'); R(0, h - 24, 42, 1, ed()); for (let x = 2; x < 42; x += 5) R(x, h - 23, 1, 2, '#9a4628'); R(6, h - 47, 30, 3, '#c8643a'); R(6, h - 47, 30, 1, ed()); for (let x = 8; x < 36; x += 5) R(x, h - 46, 1, 2, '#9a4628'); for (const x of [12, 26]) { EB(x, 1, 6, 5, '#3f8a4a'); P(x + 2, 1, '#e8455a'); P(x + 4, 2, '#ff8fab'); }
    }) }),
    casetaFI: hut('#e8c890', '#c8a060', '#f4dcae', '#c8643a', '#9a4628', '#3f7a5a', '#2f5a44'),
    cartelOro: () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { // cartel de joyería
      legs(h, '#5a546e'); R(0, 0, 58, 20, '#2b2440'); R(1, 1, 56, 18, '#3a2a1a'); R(2, 2, 54, 1, '#ffd24a'); R(2, 17, 54, 1, '#ffd24a'); R(0, 0, 58, 1, ed());
      EB(5, 7, 10, 9, '#ffd24a'); EB(7, 9, 6, 5, '#3a2a1a'); PG([[8, 7], [10, 3], [12, 7]], '#8dfff6'); P(10, 4, '#fff'); txt('ORO', 21, 5, '#ffd24a', 2);
    }) }),
    toldoFI: () => RK.toldo('#3f7a5a'),
    salidaFI: () => RK.salida({ wall: '#e8c890', line: '#c8a060', cap: '#c8643a', capS: '#9a4628', frame: '#f8e8c8', door: '#6a4a2a', plain: 1 })
  });
  const persona = (x, y, k) => { const sk = ['#e8b890', '#c88a60', '#f0c8a0'][k % 3], sh = ['#e8455a', '#3f8ad0', '#f4f6ff', '#7dd87a', '#ffd23a', '#b06ad8'][k % 6], pa = ['#3a4a6a', '#5a546e', '#8a5a3c', '#2b2440'][k % 4], hr = ['#3a2412', '#c8a050', '#2b2440', '#8a5a3c'][(k >> 1) % 4]; // paseantes mirando vidrieras
    R(x + 1, y - 5, 2, 5, pa); R(x + 4, y - 5, 2, 5, pa); R(x, y - 11, 7, 7, sh); R(x + 1, y - 15, 5, 5, sk); R(x + 1, y - 16, 5, 2, hr); if (k % 3 === 0) R(x - 1, y - 9, 2, 5, '#8a5a3c'); if (k % 4 === 1) R(x, y - 17, 7, 1, '#f4e8c8'); };
  roofCity(36, { p: .6, secs: 26, st: 'vecchio', entry: 'pasillo', say: 'PONTE VECCHIO ↓', h0: 46, back: '#8a7a66', lit: ['#ffe0a0'] }, {
    noFar: 1, pHigh: .3, pDeco: .5, balc: ['gatoDormido', 'paloma'], pas: pasGen('VECCHIO', '#d8b070', '#f8e8c8', '#b8283a'),
    hs: { flat: 1, min: 38, max: 62, steps: [8, 12, -8, -12, 0, 6, -6] },
    hz: { chimenea: 'comignolo', aireTecho: 'macetones', basquet: 'queso', halconTecho: 'gaviotaTecho', dronTecho: 'aquilone' },
    pr: { caseta: 'casetaFI', tanque: 'sopralzo', cartel: 'cartelOro', toldo: 'toldoFI', salida: 'salidaFI' },
    statics: ['chim', 'chim', 'aire', 'vapor', 'cable', 'cajas'], high: ['soga', 'toldo', 'toldo', 'tanque', 'tanque', 'palomar', 'andamio', 'cartel'], cajas: ['maceta', 'caja', 'anfora'], deco: ['limonero', 'huerta', 'mesitaParis'],
    hh: seg => seg.h + 14,
    canvas(c) { const { w, hh, rng } = c, n = max(1, rd(w / 56)), names = ['ORAFO', 'GIOIELLI', 'ORO', 'ARGENTO', 'PERLE', 'CORALLI', 'CAMMEI', 'MIAO', 'OREFICE']; // una hilera de joyerías: techito, cartel de tela, vidriera encendida y postigos de madera
      R(0, 10, w, hh - 10, WD);
      for (let i = 0; i < n; i++) { const xa = rd(i * w / n), xb = rd((i + 1) * w / n), sw = xb - xa, ty = rng.i(0, 2), wy = 22, wh = hh - 9 - wy;
        if (ty === 0) { R(xa, 2, sw, 8, '#c8643a'); for (let x = xa + 2; x < xb; x += 5) R(x, 2, 1, 8, '#9a4628'); R(xa, 6, sw, 1, '#9a4628'); R(xa, 2, sw, 1, '#e08a5a'); } // tejas
        else if (ty === 1) { R(xa, 2, sw, 8, WL); for (let x = xa + 3; x < xb; x += 7) R(x, 2, 1, 8, WD); R(xa, 2, sw, 1, '#9a6e48'); R(xa, 9, sw, 1, WK); } // tablas
        else { for (let x = xa; x < xb; x += 6) { R(x, 2, 3, 8, '#f8f0dc'); R(x + 3, 2, min(3, xb - x - 3), 8, i % 2 ? '#3f7a5a' : '#b8283a'); } R(xa, 9, sw, 1, '#d8ccb0'); } // lona rayada
        R(xa, 10, sw, 2, '#00000050'); R(xa, 12, 3, hh - 12, WK); R(xb - 3, 12, 3, hh - 12, WK);
        let nm = rng.pick(names); if (tw(nm) > sw - 12) nm = 'ORO'; R(xa + 4, 13, sw - 8, 8, '#f8f0dc'); R(xa + 4, 20, sw - 8, 1, '#d8ccb0'); txt(nm, xa + sw / 2, 14, WK, 1, .5);
        R(xa + 3, wy, sw - 6, wh, '#ffe9a8'); R(xa + 3, wy, sw - 6, 3, '#fff8d8'); R(xa + 3, wy + wh - 2, sw - 6, 2, '#e8c070'); // la vidriera, iluminada
        for (let y = wy + 7; y < wy + wh - 3; y += 7) { R(xa + 6, y, sw - 12, 1, '#c89a3a'); for (let x = xa + 8; x < xb - 9; x += 4) if (rng.chance(.7)) { P(x, y - 1, rng.chance(.3) ? '#ffffff' : '#ffb020'); if (rng.chance(.3)) P(x, y - 2, '#ffd24a'); } }
        if (wh > 20 && rng.chance(.6)) { const bx = xa + rng.i(8, max(9, sw - 16)); R(bx, wy + 4, 5, 9, WK); EB(bx, wy + 2, 5, 5, WK); P(bx + 1, wy + 8, '#ffd24a'); P(bx + 2, wy + 9, '#ffd24a'); P(bx + 3, wy + 8, '#ffd24a'); } // busto con collar
        PG([[xa + 3, wy], [xa + 8, wy + 3], [xa + 8, wy + wh - 3], [xa + 3, wy + wh]], WL); PG([[xb - 3, wy], [xb - 8, wy + 3], [xb - 8, wy + wh - 3], [xb - 3, wy + wh]], WL); for (let y = wy + 4; y < wy + wh - 2; y += 4) { R(xa + 4, y, 3, 1, WD); R(xb - 7, y, 3, 1, WD); } // postigos abiertos
        R(xa, hh - 9, sw, 9, WL); R(xa, hh - 9, sw, 1, '#9a6e48'); for (let x = xa + 6; x < xb - 4; x += 9) R(x, hh - 7, 6, 5, WD); R(xa + 3, wy, sw - 6, 1, WK); }
      R(0, 0, w, 2, ed()); R(0, 12, 3, hh, WK); R(w - 4, 12, 4, hh, WK); },
    over(camX, cy) { const ys = GY + 14 + cy, o = ((fl(camX) % 24) + 24) % 24; // por delante: el empedrado del puente y la gente que pasea
      R(0, ys, W, H - ys, '#a89c8c'); R(0, ys, W, 2, '#c8bcac'); for (let y = ys + 8; y < H; y += 8) R(0, y, W, 1, '#8c8072'); for (let x = -o; x < W; x += 24) for (let y = ys + 2, k = 0; y < H; y += 8, k++) R(x + (k % 2) * 12, y, 1, 6, '#8c8072');
      const k0 = fl(camX / 46) - 1; for (let k = k0; k < k0 + fl(W / 46) + 3; k++) { const hsh = ((k * 2654435761) >>> 0) % 100; if (hsh < 62) persona(rd(k * 46 + hsh % 30 - camX), ys + 3 + hsh % 4, hsh + k); } },
    back: { cvH: 260, par: 1, vpar: 1, draw(c, lits, rng) { const e = 46; // la pared del Corredor: revoque ocre, ojos de buey, ventanitas con reja y abajo piedra con arcos
      R(0, e + 12, 384, 110, OC); for (let i = 0; i < 40; i++) EB(rng.i(0, 370), e + 16 + rng.i(0, 96), 8 + rng.i(0, 14), 3 + rng.i(0, 4), rng.chance(.5) ? OC2 : '#f0c860');
      R(-2, e, 388, 8, '#c8643a'); for (let x = 0; x < 384; x += 5) R(x, e, 1, 8, '#9a4628'); R(0, e, 384, 1, '#e08a5a'); R(0, e + 8, 384, 4, WK); for (let x = 3; x < 384; x += 8) R(x, e + 8, 3, 5, WD); // alero
      for (let x = 20; x < 384; x += 48) { EB(x, e + 30, 16, 16, PF); EB(x + 2, e + 32, 12, 12, PF2); EB(x + 3, e + 33, 10, 10, '#2b3a5a'); R(x + 7, e + 33, 1, 10, PF2); R(x + 3, e + 37, 10, 1, PF2); } // ojos de buey
      for (let x = 44; x < 384; x += 48) { R(x - 1, e + 66, 12, 13, PF); R(x + 1, e + 68, 8, 9, '#2b3a5a'); for (let q = x + 2; q < x + 9; q += 2) R(q, e + 68, 1, 9, '#5a546e'); R(x + 1, e + 72, 8, 1, '#5a546e'); R(x - 2, e + 79, 14, 2, PF); } // ventanitas con reja
      for (const x of [6, 198]) { R(x, e + 12, 3, 160, '#7a7a72'); R(x, e + 12, 1, 160, '#a0a098'); for (let y = e + 30; y < 250; y += 34) R(x - 1, y, 5, 2, '#5a5a54'); } // caños de desagüe
      R(0, e + 122, 384, 5, PF); R(0, e + 122, 384, 1, '#c8b898'); R(0, e + 127, 384, 260 - e - 127, PF2); for (let y = e + 133, k = 0; y < 260; y += 7, k++) { R(0, y, 384, 1, '#746650'); for (let x = (k % 2) * 8; x < 384; x += 16) R(x, y - 6, 1, 6, '#746650'); } // piedra
      for (let x = 30; x < 384; x += 96) { EB(x, 180, 30, 30, '#3a2a22'); R(x, 195, 30, 65, '#3a2a22'); EB(x + 3, 183, 24, 24, '#8fc8e8'); R(x + 3, 195, 24, 30, '#8fc8e8'); R(x + 3, 214, 24, 46, '#6aa89a'); R(x + 3, 213, 24, 1, '#d8f0e8'); for (const q of [x + 10, x + 19]) R(q, 186, 1, 74, '#3a2a22'); } } } // arcos por los que se ve el Arno
  });

  /* ---------- Miami: la playa. Arena, orilla y mar; las olas entran por los huecos ---------- */
  hz('gaviotaPie', { f: () => bird('gavP', { c: '#f4f6ff', wing: '#a8b0c8', headC: '#ffffff', beakC: '#ffb347', legC: '#ffb347' }).walk, fly: () => bird('gavP').fly, b: 'wk', v: 14, k: 'flee', s: 1, p: 1 });
  hz('pelicanoV', { f: () => bird('pelV', { L: 11, c: '#f4f0e0', wing: '#a89878', headC: '#fff8e8', beak: 5, beakC: '#ffb347', legC: '#8a8e9c', tailC: '#8a7a5e' }).fly, b: 'fl', v: 70, y: [7, 9], amp: 1, k: 'flee', s: 1, fps: 10 });
  hz('castilloArena', { f: () => [S(13, 14, (w, h) => { // castillo de arena
    const a = '#e8c880', b = '#d0a860', c = '#f4dca0'; R(0, 8, 13, h - 8, a); R(0, 8, 13, 1, c); R(1, 4, 4, 5, a); R(8, 4, 4, 5, a); R(4, 1, 5, 8, a); for (const x of [1, 3, 8, 10]) P(x, 3, a); for (const x of [4, 6, 8]) P(x, 0, a); R(5, 10, 3, h - 10, b); R(2, 6, 1, 2, b); R(9, 6, 1, 2, b); R(12, 8, 1, h - 8, b); R(6, -3 + 3, 1, 1, IR); PG([[7, 0], [10, 1], [7, 2]], '#e8455a');
  })], b: 'st', k: 0, s: 0 });
  hz('heladerita', { f: () => [S(20, 13, (w, h) => { // conservadora con bebidas
    R(0, 4, 20, h - 4, '#3fb0e0'); R(0, 4, 20, 2, '#ffffff'); R(17, 5, 3, h - 5, '#2f8ab8'); R(0, 8, 20, 1, '#2f8ab8'); R(2, 6, 2, 2, '#c9c4d6'); R(16, 6, 2, 2, '#c9c4d6'); for (const [x, c] of [[4, '#e8455a'], [8, '#7dff8a'], [12, '#ffd23a']]) { R(x, 1, 3, 4, c); R(x + 1, 0, 1, 1, '#c9c4d6'); } R(1, h - 1, 18, 1, '#2f8ab8');
  })], b: 'st', k: 0, s: 1 });
  hz('limbo', { f: () => [0, 1].map(k => S(38, 22, (w, h) => { // la vara del limbo: se pasa por abajo
    for (const x of [1, 34]) { R(x, 2, 3, h - 2, '#c8a050'); for (let y = 6; y < h; y += 5) R(x, y, 3, 1, '#8a6a30'); R(x - 1, h - 2, 5, 2, '#8a6a30'); EB(x - 1, 0, 5, 4, k ? '#ffb347' : '#ff8a2a'); P(x + 1, k ? -1 + 1 : 1, '#ffe94d'); }
    R(3, 8, 32, 3, '#e8455a'); for (let x = 5; x < 34; x += 6) R(x, 8, 3, 3, '#ffe94d'); R(3, 8, 32, 1, '#ff8a9a');
  }, { ol: null })), b: 'hg', y: [0, 0], hb: [14, 8], by: 7, k: 0, s: 0, fps: 6 });
  hz('frisbee', { f: () => [0, 1].map(k => S(13, 5, () => { EB(0, 0, 13, 5, '#ff6a9a'); EB(k ? 3 : 2, 1, 8, 2, '#ffb0c8'); R(1, 3, 11, 1, '#c84a78'); })), b: 'fl', v: 22, y: [15, 18], ry: 15, hb: [10, 4], amp: 2, k: 'smash', s: 1, coins: 3, fps: 8 });
  Object.assign(ROOF_PROPS, {
    torreBanero: () => ({ pl: [[0, 42, 22], [6, 36, 47]], cv: S(42, 53, (w, h) => { // torre de bañero, con el bañero adentro
      const P1 = '#ff9ab8', P2 = '#8ae8d0', Wd = '#f4e8d0', Lg = '#c8a878'; for (const x of [5, 35]) R(x, h - 22, 2, 22, Lg); L(6, h - 20, 35, h - 2, Lg); L(35, h - 20, 6, h - 2, Lg);
      R(8, h - 45, 26, 21, P2); for (let x = 8; x < 34; x += 6) R(x, h - 45, 3, 21, P1); R(30, h - 44, 4, 20, '#00000020'); R(12, h - 41, 18, 11, '#2b3a5a'); R(13, h - 40, 16, 9, '#8fd6ff');
      EB(19, h - 39, 5, 5, '#e8b890'); R(19, h - 39, 5, 1, '#3a2a1a'); R(19, h - 37, 5, 1, IR); R(18, h - 34, 7, 3, '#e03a3a'); P(25, h - 36, '#ffd24a'); R(21, h - 31, 1, 1, '#8fd6ff');
      R(0, h - 24, 42, 3, Wd); R(0, h - 24, 42, 1, ed()); for (let x = 1; x < 42; x += 5) R(x, h - 30, 1, 6, '#ffffff'); R(0, h - 30, 42, 1, '#ffffff'); EB(1, h - 30, 7, 7, '#e8553a'); EB(3, h - 28, 3, 3, Wd);
      R(4, h - 47, 34, 3, '#fff0a0'); R(4, h - 47, 34, 1, ed()); R(4, h - 45, 34, 1, '#d8c070'); R(20, 0, 1, 6, '#c9c4d6'); PG([[21, 0], [27, 2], [21, 4]], '#e03a3a');
    }) }),
    kioscoPlaya: hut('#8ae8d0', '#5ac8b0', '#b0f4e4', '#e8c880', '#c8a060', '#ff9ab8', '#e07a98'),
    cartelPlaya: () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { // cartel del local de surf
      legs(h, '#c8a878'); R(0, 0, 58, 20, '#2b2440'); R(1, 1, 56, 18, '#ff6a9a'); R(1, 1, 56, 2, '#ffb0c8'); R(1, 13, 19, 6, '#3fb0e0'); EB(11, 3, 8, 8, '#ffe94d'); PG([[2, 13], [5, 7], [10, 6], [13, 9], [10, 9], [8, 13]], '#3fb0e0'); PG([[5, 7], [10, 6], [12, 8], [9, 8]], '#ffffff'); R(0, 0, 58, 1, ed());
      txt('SURF', 23, 4, '#fff'); txt('MIAU', 23, 11, '#ffe94d');
    }) }),
    muelle: () => ({ pl: [[1, 35, 27]], loft: 1, cv: S(36, 34, (w, h) => { // pedazo de muelle con gaviotas: al acercarse, salen volando
      const a = '#b08858', b = '#8a6840'; for (const x of [3, 16, 30]) { R(x, 8, 3, h - 8, b); R(x, 8, 1, h - 8, a); } L(5, h - 2, 17, 12, b); L(18, 12, 31, h - 2, b); R(0, 6, 36, 3, a); R(1, 6, 34, 1, ed()); R(0, 8, 36, 1, b); for (let x = 5; x < 36; x += 6) R(x, 7, 1, 2, b);
      for (const x of [7, 23]) { EB(x, 1, 6, 5, '#f4f6ff'); EB(x + 4, 0, 3, 3, '#ffffff'); P(x + 7, 1, '#ffb347'); R(x + 1, 3, 3, 1, '#a8b0c8'); } R(27, 9, 1, 8, '#c9c4d6'); EB(25, 16, 5, 5, '#e8553a'); R(26, 18, 3, 1, '#ffffff');
    }) }),
    sombrillon: () => ({ pl: [[1, 37, 14, 'b']], cv: S(38, 16, (w, h) => { // sombrilla grande: hace rebotar bien alto
      R(18, 3, 2, h - 3, '#c9c4d6'); PG([[0, 5], [6, 2], [19, 0], [32, 2], [38, 5], [36, 7], [2, 7]], '#ffe94d'); for (const [a, b] of [[4, 11], [17, 22], [28, 35]]) PG([[a, 6], [a + 2, 2], [b - 2, 2], [b, 6]], '#e8455a'); R(1, 6, 36, 1, '#ffffff'); for (let x = 2; x < 37; x += 4) P(x, 7, '#ffffff');
      R(3, h - 3, 13, 3, '#59b8ff'); R(3, h - 3, 13, 1, '#ffffff'); R(24, h - 4, 8, 4, '#f08a2a'); R(24, h - 4, 8, 1, '#ffb347');
    }) }),
    tiki: () => ({ pl: [[3, 45, 22, 'c'], [1, 47, 45]], cv: S(48, 46, (w, h) => { // choza de cañas: la tabla de abajo es floja
      const a = '#c8a050', b = '#8a6a30'; for (const x of [3, 23, 43]) { R(x, 1, 2, h - 1, a); for (let y = 7; y < h; y += 7) R(x, y, 2, 1, b); } L(5, h - 2, 23, h - 22, b); L(25, h - 2, 43, h - 22, b);
      R(0, 1, 48, 3, '#d8b860'); R(0, 1, 48, 1, ed()); for (let x = 0; x < 48; x += 3) R(x, 4, 2, 3 + (x % 2), '#b89840'); EB(30, h - 9, 9, 9, '#8a5a3c'); R(31, h - 9, 7, 1, '#f4e8c8'); R(34, h - 13, 1, 5, '#e8455a'); R(34, h - 13, 3, 1, '#e8455a');
    }) }),
    salidaPlaya: () => RK.salida({ wall: '#f4e8d0', line: '#d8c8a8', cap: '#8ae8d0', capS: '#5ac8b0', frame: '#ffffff', door: '#ff9ab8', plain: 1 }),
    toalla: () => ({ pl: [], cv: S(28, 8, (w, h) => { // alguien tomando sol
      R(0, h - 2, 28, 2, '#59b8ff'); for (let x = 2; x < 28; x += 6) R(x, h - 2, 3, 2, '#ffffff'); R(6, h - 5, 16, 3, '#e8b890'); R(11, h - 5, 6, 3, '#e8455a'); EB(1, h - 7, 6, 5, '#e8b890'); R(1, h - 7, 6, 2, '#6a4028'); R(2, h - 5, 4, 1, IR); R(22, h - 4, 5, 2, '#e8b890'); R(24, 0, 3, 3, '#ffe94d'); R(25, 3, 1, 2, '#c9c4d6');
    }) }),
    tablasSurf: () => ({ pl: [], cv: S(24, 28, (w, h) => { for (const [x, c, d] of [[1, '#ff6a9a', '#ffffff'], [9, '#ffe94d', '#3fb0e0'], [17, '#8ae8d0', '#e8455a']]) { PG([[x, h], [x, 8], [x + 3, 0], [x + 6, 8], [x + 6, h]], c); R(x + 3, 2, 1, h - 2, d); R(x, 14, 7, 2, d); } }) }),
    baldecito: () => ({ pl: [], cv: S(16, 10, (w, h) => { PG([[1, 3], [9, 3], [8, h], [2, h]], '#e8455a'); R(1, 3, 8, 1, '#ff8a9a'); L(1, 3, 5, 0, '#c9c4d6'); L(9, 3, 5, 0, '#c9c4d6'); L(11, h, 15, 2, '#ffd23a', 2); R(13, 0, 3, 3, '#ffd23a'); EB(10, h - 3, 5, 3, '#f4dca0'); }) }),
    palmerita: () => ({ pl: [], cv: S(26, 34, (w, h) => { L(13, h, 11, 8, '#8a5a3c', 3); for (let y = 12; y < h; y += 5) R(11, y, 3, 1, '#6a4028'); for (const [a, b] of [[-11, 2], [11, 2], [-9, -5], [9, -5], [-5, 6], [6, 6], [0, -7]]) L(11, 8, 11 + a, 8 + b, a % 2 ? G1 : G2, 2); EB(10, 8, 3, 3, '#8a5a3c'); EB(13, 9, 3, 3, '#6a4028'); }) })
  });
  roofCity(15, { p: .6, secs: 26, st: 'playa', entry: 'pasillo', say: 'LA PLAYA ↓', h0: 10, back: '#2f9ad0', lit: ['#ffffff'] }, {
    open: 1, loft: 'gaviotaTecho', pHigh: .34, pDeco: .85, hs: { flat: 1, min: 4, max: 20, steps: [4, 6, -4, -6, 0, 0, 8, -8] }, pas: pasGen('BEACH', '#8ae8d0', '#fff0a0', '#ff6a9a'),
    hz: { chimenea: 'castilloArena', aireTecho: 'heladerita', vapor: 'castilloArena', cablePelado: 'limbo', paloma: 'gaviotaPie', rata: 'cangrejo', gatoCallejero: 'perroAzotea', basquet: 'pelotaplaya', halconTecho: 'gaviotaTecho', vencejo: 'pelicanoV', dronTecho: 'frisbee' },
    pr: { caseta: 'kioscoPlaya', tanque: 'torreBanero', cartel: 'cartelPlaya', palomar: 'muelle', toldo: 'sombrillon', andamio: 'tiki', salida: 'salidaPlaya' },
    statics: ['chim', 'chim', 'aire', 'cable', 'cable', 'cajas'], high: ['toldo', 'toldo', 'tanque', 'tanque', 'palomar', 'cartel', 'andamio', 'soga'], cajas: ['cono', 'caja', 'cono'], deco: ['toalla', 'toalla', 'tablasSurf', 'baldecito', 'palmerita'],
    canvas(c) { const { w, hh, rng } = c, a = '#f4dca0', b = '#e8c880', d = '#d0a860'; // la arena, en corte
      R(0, 0, w, hh, a); for (let y = 12, k = 0; y < hh; y += 13, k++) for (let x = -4; x < w; x += 10) R(x + (k % 2) * 5, y + ((x >> 1) % 3 ? 0 : 1), 7, 1, b); R(0, 24, w, hh, '#ecd090'); for (let y = 30; y < hh; y += 13) for (let x = 0; x < w; x += 12) R(x + 3, y, 6, 1, d);
      for (let i = 0; i < w * 1.2; i++) P(rng.i(0, w - 1), rng.i(3, min(hh, 120)), rng.pick([d, '#fff4d0', b]));
      for (let x = rng.i(10, 50); x < w - 10; x += rng.i(40, 90)) { const y = rng.i(6, 20); if (rng.chance(.5)) { P(x, y, '#ff9ab8'); P(x + 1, y, '#ff9ab8'); P(x, y + 1, '#ffd0d8'); } else { P(x + 1, y, '#f08a2a'); R(x, y + 1, 3, 1, '#f08a2a'); P(x, y + 2, '#f08a2a'); P(x + 2, y + 2, '#f08a2a'); } } // caracoles y estrellas
      R(0, 0, w, 2, '#fff4d0'); PG([[0, 0], [5, 0], [0, 12]], '#d8b878'); PG([[w, 0], [w - 5, 0], [w, 12]], '#c8a060'); R(0, 12, 2, hh, '#d8b878'); R(w - 3, 12, 3, hh, '#c8a060'); },
    under(camX, cy) { agua(GY - 1 + cy, '#3fb0e0', '#9fe0f8', '#ffffff', camX); }, // el mar, que entra por los huecos
    back: { draw(c, lits, rng) { R(0, 20, 384, 70, c); R(0, 20, 384, 5, '#8de7f7'); R(0, 25, 384, 8, '#5cc8ec'); R(0, 33, 384, 10, '#45b4e4');
      for (let i = 0; i < 46; i++) { const y = 23 + rng.i(0, 62); R(rng.i(0, 378), y, 4 + rng.i(0, 8), 1, y < 36 ? '#d8f8ff' : '#7fd4f4'); }
      for (const x of [40, 196, 318]) { PG([[x, 19], [x, 6], [x + 9, 19]], '#ffffff'); PG([[x - 1, 19], [x - 1, 9], [x - 6, 19]], '#ffd0d8'); R(x - 7, 19, 18, 2, '#e8455a'); }
      R(108, 14, 36, 6, '#ffffff'); R(115, 9, 22, 5, '#ffffff'); R(120, 5, 4, 4, '#e8455a'); R(128, 6, 3, 3, '#e8455a'); for (let q = 112; q < 142; q += 4) P(q, 16, '#3fa0f0');
      EB(238, 16, 44, 9, '#f4dca0'); for (const q of [250, 268]) { R(q, 5, 1, 13, '#8a5a3c'); for (const [a, b] of [[-5, 1], [5, 1], [-4, -3], [4, -3]]) L(q, 5, q + a, 5 + b, '#3f8a4a', 2); } } }
  });
  Object.assign(RK, { agua, arcos, persona });
}
