'use strict';
/* ============ París: mejoras de la calle y de los techos ============ */
{
  const IK = '#2b2440', st = ROOF_ST.paris, GR = '#3f7a62', GD = '#2f5a4a', GL = '#6aa88a';

  /* ---- 1 · la Torre Eiffel: con sus patas, arcos y pisos; de noche se enciende, titila y gira el faro ---- */
  const TH_ = 140; // alto de la torre
  // c = hierro, c2 = lado iluminado, c3 = huecos del entramado. La curva es la real: las patas se abren abajo y arriba es casi una aguja.
  const half = u => 31 * Math.exp(-3.9 * u) + 1.2;
  const eiffel = (x, by, c, c2, c3) => {
    for (let j = 0; j < TH_; j++) {
      const u = j / TH_, y = by - j, o = rd(half(u)), split = u < .43, n = split ? rd(o * lerp(.42, .3, u / .43)) : 0;
      for (let i = -o; i <= o; i++) {
        if (split && abs(i) < n) continue; // el hueco entre las patas
        const edge = abs(i) === o || (split && abs(i) === n), k = u < .43 ? 5 : 4, br = (i + j) % k === 0 || ((i - j) % k + k) % k === 0;
        P(x + i, y, edge ? (i < 0 ? c2 : c) : br ? c : c3);
      }
      if (!split && j % 9 === 0) R(x - o, y, o * 2 + 1, 1, c);
    }
    for (let i = -17; i <= 17; i++) { const q = sqrt(max(0, 1 - (i / 18) ** 2)), y = by - 11 - rd(11 * q); R(x + i, y, 1, 2, c2); R(x + i, y + 2, 1, 1, c); } // arco de la base
    for (const [u, w, h] of [[.2, 37, 5], [.43, 19, 4], [.94, 7, 3]]) { const y = by - rd(TH_ * u) - h, xx = x - fl(w / 2); R(xx + 1, y + 1, w - 2, h - 1, c); R(xx, y, w, 1, c2); for (let q = xx + 2; q < xx + w - 1; q += 3) R(q, y + 2, 1, h - 3, c3); R(xx + 1, y + h - 1, w - 2, 1, c3); }
    R(x - 2, by - TH_ - 1, 5, 4, c); R(x - 2, by - TH_ - 1, 5, 1, c2); EB(x - 1, by - TH_ - 4, 3, 4, c2); R(x, by - TH_ - 14, 1, 11, c2);
  };
  const EX = .53; // en qué parte del fondo va la torre
  const far0 = TH[1].far, lat0 = FAR.lattice;
  TH[1].far = (w, h, a, b, c) => { FAR.lattice = (x, by) => eiffel(rd(w * EX), by, mix(c, b, .35), mix(b, '#ffd8e0', .28), mix(b, a, .55)); try { far0(w, h, a, b, c); } finally { FAR.lattice = lat0; } };
  const sky0 = skyline280;
  skyline280 = function (cy, open) {
    if (z !== 1) return sky0(cy, open);
    cache('skyline280-1', () => draw(384, 96, () => { // techos bajos y un arco, en vez de agujas: no tapan la torre
      const rng = RNG(815), tn = mix(T.pal[4], T.pal[2], .5), hi = lt(tn, .14);
      for (let x = 0; x < 384;) { const w = min(384 - x, 24 + rng.i(0, 24)), y = 62 + rng.i(0, 16); R(x, y, w, 96 - y, tn); PG([[x, y], [x + 4, y - 8], [x + w - 4, y - 8], [x + w, y]], tn); R(x + 4, y - 8, w - 8, 1, hi); for (let q = x + 7; q < x + w - 8; q += 8) R(q, y - 5, 3, 4, hi); R(x + w - 12, y - 13, 7, 6, tn); for (let i = 0; i < 3; i++) R(x + w - 11 + i * 2, y - 15, 1, 2, tn); x += w; }
      R(150, 40, 34, 50, tn); R(148, 40, 38, 3, hi); R(150, 48, 34, 1, hi);
    }));
    if (L_far && !(roofMode && RS().noFar)) {
      const n = sky.live ? clamp((sky.night - .2) / .5, 0, 1) : sky.tint === '#99a1ea' ? 1 : 0, x = -rd(clamp((viewX() - cityX0) * .065, 0, 240)) - 10 + rd((W + 260) * EX), by = GY + 4 + rd(cy * .2);
      if (n > 0 && x > -60 && x < W + 60) {
        const o0 = g.globalAlpha, o = o0 * emblemaVe(), s = cache('eiffelLuz', () => draw(72, 160, () => eiffel(36, 154, '#ffb84a', '#fff0b0', '#c8782a')));
        const a = t * .55, dx = cos(a), len = 150; g.globalAlpha = o * n * .16 * (.55 + .45 * abs(dx)); PG([[x, by - TH_ - 1], [x + dx * len, by - TH_ - 22], [x + dx * len, by - TH_ + 12]], '#fff6d0');
        g.globalAlpha = o * min(1, n * 1.05); g.drawImage(s, x - 36, by - 154);
        g.globalAlpha = o * n; for (let i = 0; i < 40; i++) { const u = (i * .618) % 1, hw = half(u) * .85; if (sin(t * 7 + i * 5.3) > .72) { const px = x + ((i * 37) % 21 - 10) / 10 * hw, py = by - u * TH_; R(px - 1, py, 3, 1, '#fff6c0'); R(px, py - 1, 1, 3, '#fff'); } }
        g.globalAlpha = o0;
      }
    }
    return sky0(cy, open);
  };
  const line0 = districtLine;
  districtLine = function (cy, open) { return line0(z === 1 ? cy + 56 : cy, open); }; // la hilera de edificios del medio, más baja

  /* ---- 2 · el fondo de los techos: Montmartre, el molino y Notre-Dame ---- */
  st.back = { cvH: 160, cvW: 768, draw(c, lits, rng) {
    const m1 = mix(c, '#c8a8d8', .45), m2 = mix(c, '#e8d8f0', .62), m3 = dk(c, .12);
    for (let x = 60; x < 350; x++) { const y = 82 + rd(46 * ((x - 205) / 145) ** 2); R(x, y, 1, 160 - y, m3); } // la colina
    for (let i = 0; i < 26; i++) { const x = 90 + rng.i(0, 220), y = 88 + rd(46 * ((x - 205) / 145) ** 2) + rng.i(0, 20); R(x, y, 9, 9, mix(c, '#a888b8', .3)); PG([[x - 1, y], [x + 4, y - 5], [x + 10, y]], c); if (rng.chance(.5)) R(x + 3, y + 3, 2, 3, lits[0]); }
    R(180, 62, 50, 24, m2); R(180, 62, 50, 2, m1); for (const x of [187, 199, 211]) { R(x, 72, 8, 14, m3); EB(x, 68, 8, 8, m3); } // Sacré-Cœur
    const dome = (x, y, w, h) => { EB(x - w / 2, y - h, w, h * 2, (i, j) => j < h ? (i < w * .35 ? m2 : m1) : null); R(x - w / 2 + 1, y, w - 2, 6, m2); R(x, y - h - 5, 1, 6, m2); };
    dome(186, 58, 11, 11); dome(224, 58, 11, 11); R(195, 46, 20, 18, m2); for (let x = 197; x < 214; x += 4) R(x, 50, 2, 8, m3); dome(205, 46, 22, 24);
    PG([[452, 104], [456, 74], [470, 74], [474, 104]], mix('#c83a4a', c, .35)); PG([[453, 75], [463, 62], [473, 75]], mix('#8a2434', c, .3)); R(446, 100, 34, 60, mix('#c83a4a', c, .45)); for (const [x, y] of [[461, 82], [461, 93]]) R(x, y, 4, 5, lits[0]); R(450, 110, 26, 7, IK); txt('MOULIN', 463, 111, '#ffd978', 1, .5); // el molino
    R(600, 68, 56, 60, m1); for (const x of [600, 638]) { R(x, 44, 18, 84, m1); R(x, 44, 18, 2, m2); R(x + 4, 50, 3, 14, m3); R(x + 11, 50, 3, 14, m3); R(x, 68, 18, 2, m2); } EB(621, 72, 14, 14, m3); EB(623, 74, 10, 10, lits[0]); R(627, 74, 1, 10, m3); R(623, 78, 10, 1, m3); PG([[660, 78], [664, 24], [668, 78]], m1); R(656, 78, 60, 40, m1); PG([[656, 78], [664, 66], [708, 66], [716, 78]], mix(c, '#7a8ab0', .4)); // Notre-Dame
    let x = 0; while (x < 768) { const w = min(768 - x, 40 + rng.i(0, 40)), h = 30 + rng.i(0, 26), top = 160 - h; // mansardas
      R(x, top, w, h, c); PG([[x, top], [x + 4, top - 10], [x + w - 4, top - 10], [x + w, top]], lt(c, .1)); R(x + 4, top - 10, w - 8, 1, lt(c, .26)); for (let q = x + 8; q < x + w - 10; q += 11) { R(q, top - 8, 5, 6, c); R(q + 1, top - 7, 3, 4, rng.chance(.35) ? '#ffd9a0' : dk(c, .22)); }
      if (w > 28) { const tx = x + 5 + rng.i(0, w - 26); R(tx, top - 17, 16, 7, c); R(tx, top - 17, 16, 1, lt(c, .2)); for (let i = 0; i < 5; i++) R(tx + 1 + i * 3, top - 20 - (i % 2), 2, 3 + (i % 2), '#b8705a'); }
      for (let yy = top + 6; yy < 156; yy += 7) for (let xx = x + 4; xx < x + w - 4; xx += 6) if (rng.chance(.16)) R(xx, yy, 2, 3, rng.pick(lits)); x += w; }
  }, motion(x, by) { const cx = x + 463, cy = by + 72; if (cx < -30 || cx > W + 30) return; for (let i = 0; i < 4; i++) { const a = t * .7 + i * PI / 2, c = cos(a), s = sin(a); L(cx, cy, cx + c * 22, cy + s * 22, '#f4dcc8'); for (let q = 7; q < 22; q += 4) L(cx + c * q, cy + s * q, cx + c * q - s * 5, cy + s * q + c * 5, '#f4dcc8'); L(cx + c * 7 - s * 5, cy + s * 7 + c * 5, cx + c * 22 - s * 5, cy + s * 22 + c * 5, '#f4dcc8'); } EB(cx - 2, cy - 2, 5, 5, '#ffd24a'); } }; // las aspas giran

  /* ---- 3 · bichos con acento francés ---- */
  hz('rataBaguette', { f: () => mkQuad({ L: 8, H: 4, leg: 2, head: 4, c: '#8a84a0', tail: 'long', ear: 'round', earC: '#f0a0b0', snout: 1, nose: '#f0a0b0', extra: (bx, by) => { L(bx - 4, by - 2, bx + 8, by - 4, '#e0a04a', 2); for (const q of [-2, 2, 6]) P(bx + q, by - 2 - (q > 0 ? 1 : 0), '#fff0c8'); } }), b: 'wk', v: 46, hb: [11, 7], k: 'flee', s: 1, fps: 10 });
  hz('gatoBohemio', { f: () => mkQuad({ L: 9, H: 5, leg: 3, neck: 1, head: 6, c: '#4a4470', tail: 'up', ear: 'none', extra: (bx, by, hx, hy) => { EB(hx - 1, hy - 3, 9, 4, '#e8455a'); P(hx + 3, hy - 4, '#e8455a'); R(hx - 1, hy + 5, 5, 2, '#fff4d8'); R(hx - 2, hy + 6, 2, 3, '#e8455a'); P(hx + 5, hy + 1, '#ffe94d'); } }), b: 'hp', v: 26, bh: 15, per: .85, hb: [12, 9], k: 'flee', s: 1 });

  /* ---- 4 · piezas de techo: fuera conos, andamio y cable; entran Guimard, banderines, vino y macarons ---- */
  hz('cajaVino', { f: () => [S(15, 15, (w, h) => { for (const x of [2, 6, 10]) { R(x + 1, 0, 1, 4, '#2f5a3a'); R(x, 3, 3, 5, '#3f7a4a'); P(x + 1, 0, '#c8303a'); P(x, 4, '#8ac090'); } R(0, 6, w, h - 6, '#b8804a'); R(0, 6, w, 1, '#e0b070'); R(0, 10, w, 1, '#7a5230'); R(0, h - 1, w, 1, '#7a5230'); R(5, 8, 5, 5, '#fff4d8'); EB(6, 9, 3, 3, '#8a2a4a'); })], b: 'st', k: 'smash', s: 1 });
  hz('macarons', { f: () => [S(11, 17, () => { [['#ff9ac0', 13], ['#8fd8a0', 9], ['#ffd978', 5], ['#c8a0ff', 1]].forEach(([c, y], i) => { const x = i % 2; R(x, y, 10, 4, c); R(x + 1, y, 8, 1, lt(c, .5)); R(x, y + 2, 10, 1, '#fff4e4'); }); })], b: 'st', k: 'smash', s: 1, coins: 1 });
  RK.barra('banderinesParis', (w, h) => { RK.postes(GR, GD, h); for (const x of [0, 33]) EB(x, 0, 5, 4, '#ffd24a'); RK.comba('#e9e6ef', 1); [[6, 6, '#2f5ab8'], [12, 9, '#ffffff'], [18, 11, '#e8455a'], [24, 9, '#2f5ab8'], [29, 6, '#ffffff']].forEach(([x, y, c]) => { PG([[x, y], [x + 6, y], [x + 3, y + 7]], IK); PG([[x + 1, y], [x + 5, y], [x + 3, y + 5]], c); }); });
  Object.assign(ROOF_PROPS, {
    guimard: () => ({ pl: [[3, 45, 22, 'c'], [1, 47, 45]], cv: S(48, 46, (w, h) => { // marquesina de hierro y vidrio
      for (const x of [3, 42]) { R(x, 4, 3, h - 4, GR); R(x, 4, 1, h - 4, GL); R(x - 1, h - 4, 5, 4, GD); } for (const [x, d] of [[6, 1], [41, -1]]) { L(x, 14, x + d * 7, 5, GR, 2); L(x, h - 6, x + d * 6, h - 14, GD); L(x + d * 6, h - 14, x, h - 20, GD); }
      R(1, 2, 46, 4, '#8fd6e8'); for (let x = 7; x < 46; x += 7) R(x, 2, 1, 4, GR); R(0, 1, 48, 2, GR); R(0, 1, 48, 1, T.edge || CREAM); R(0, 6, 48, 1, GD);
      R(11, 9, 26, 9, '#ffe9a8'); R(11, 9, 26, 1, GR); R(11, 17, 26, 1, GR); txt('METRO', 24, 11, GD, 1, .5); for (const x of [6, 38]) { EB(x, 8, 5, 6, '#ff8a3a'); P(x + 1, 9, '#ffe9a8'); }
      for (let x = 7; x < 42; x += 5) R(x, h - 12, 1, 12, GR); R(6, h - 13, 36, 1, GL); R(6, h - 5, 36, 1, GD); }) }),
    acordeonista: () => ({ pl: [], cv: S(20, 28, () => { g.drawImage(mkPerson({ top: '#ffffff', top2: '#2f4a8a', bot: IK, hat: ['beret', '#c8303a'], stache: 1, hair: '#4a3228' })[0], 0, -1); R(4, 14, 11, 7, IK); for (let x = 6; x < 13; x += 2) R(x, 14, 1, 7, '#e8455a'); R(3, 13, 3, 9, '#c8303a'); R(13, 13, 3, 9, '#c8303a'); P(4, 15, '#fff'); P(4, 18, '#fff'); P(14, 16, '#fff'); }) }),
    gramofono: () => ({ pl: [], cv: S(17, 18, (w, h) => { R(3, h - 6, 11, 6, '#8a5a3c'); R(3, h - 6, 11, 1, '#b07a4a'); R(2, h - 1, 13, 1, '#5a3a25'); R(5, h - 8, 7, 2, IK); L(9, h - 8, 7, 7, '#c8962a', 2); PG([[6, 9], [0, 1], [9, 0], [14, 5]], '#ffd24a'); PG([[5, 6], [2, 2], [8, 1]], '#c8802a'); }) })
  });
  if (HZ.localRoof1) Object.assign(HZ.localRoof1, { f: () => [S(18, 17, (w, h) => { R(1, 6, 16, h - 6, '#e6d8bd'); R(1, 6, 2, h - 6, '#fff6e4'); R(14, 6, 3, h - 6, '#bfae8c'); for (const y of [10, 14]) R(1, y, 16, 1, '#cdbd9c'); R(0, 5, 18, 2, '#8794b8'); R(0, 5, 18, 1, '#b4c0dc'); for (const [x, y] of [[2, 1], [6, 0], [10, 1], [14, 2]]) { R(x, y, 3, 5 - y, '#c8603a'); R(x, y, 1, 5 - y, '#e88a5a'); R(x, y, 3, 1, '#8a3a24'); } })] });
  Object.assign(st.hz, { rata: 'rataBaguette', gatoCallejero: 'gatoBohemio', cablePelado: 'banderinesParis' });
  st.pr.andamio = 'guimard'; st.cajas = ['cajaVino', 'maceta', 'macarons']; st.deco = ['claraboya', 'mesitaParis', 'caballeteParis', 'acordeonista', 'gramofono', 'huerta'];

  /* ---- 5 · la calle: un mimo, macarons que ruedan y un puesto de libros al que te podés subir ---- */
  hz('mimo', { f: () => [0, 1].map(k => S(20, 28, () => { g.drawImage(mkPerson({ top: '#ffffff', top2: IK, bot: IK, skin: '#ffffff', hair: IK, hat: ['beret', IK] })[0], 0, -1); R(4, 12, 9, 1, '#e8455a'); P(10, 12, '#e8455a'); R(12, 14 - k * 2, 4, 2, '#fff'); R(15, 11 - k * 2, 3, 5, '#fff'); R(1, 13 + k * 2, 4, 2, '#fff'); R(0, 10 + k * 2, 3, 5, '#fff'); })), b: 'st', k: 0, s: 0, hb: [8, 20], fps: 1.6 });
  hz('macaronRueda', { f: () => [0, 1, 2, 3].map(q => S(12, 12, () => EB(0, 0, 12, 12, (i, j) => { const u = i - 5.5, v = j - 5.5, a = q * PI / 4, d = u * cos(a) + v * sin(a); return abs(d) < 1.4 ? '#fff4e4' : i + j < 8 ? '#ffc0d8' : i + j > 16 ? '#d86a94' : '#ff9ac0'; }))), b: 'rl', v: 26, bh: 12, k: 'launch', s: 1 });
  hz('bouquiniste', { f: () => [S(36, 23, (w, h) => { // puesto verde de libros, a orillas del Sena
    R(0, 0, w, 3, GR); R(0, 0, w, 1, GL); R(1, 3, 2, 8, GD); R(w - 3, 3, 2, 8, GD); R(3, 3, w - 6, 8, '#1f3a30'); const cs = ['#e8455a', '#ffd24a', '#5a8ae0', '#fff4d8', '#b06ad8', '#ff8a3a'];
    for (let x = 4, i = 0; x < w - 5; i++) { const b = 2 + i % 2, t0 = i * 7 % 3; R(x, 4 + t0, b, 7 - t0, cs[i * 5 % 6]); P(x, 5 + t0, '#ffffff90'); x += b; } R(0, 11, w, 6, GR); R(0, 11, w, 1, GL); R(0, 16, w, 1, GD); for (const x of [5, 15, 25]) { R(x, 12, 6, 4, '#fff4d8'); R(x + 1, 13, 4, 1, '#a8a0b0'); } R(3, 17, 2, h - 17, GD); R(w - 5, 17, 2, h - 17, GD); R(3, 20, w - 6, 1, GD); })], b: 'st', k: 0, s: 0, solid: 1, top: 23, tx: [-18, 18], hb: [30, 15] });
  const H1 = TH[1].haz; H1.low = [...H1.low, 'mimo']; H1.move = [...H1.move, 'macaronRueda']; H1.veh = [...(H1.veh || []), 'bouquiniste'];
}
