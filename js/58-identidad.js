'use strict';
/* ============ Señas propias: piezas y fondos que hacen distinta a cada ciudad ============
   Muchas ciudades compartían el mismo tipo de edificio. Acá se les suman cosas que solo existen ahí:
   ruinas en Roma y Atenas, el David y la logia en Florencia, el Oso y el Madroño en Madrid, el Muro en Berlín... */
(() => {
  const hole = f => { g.globalCompositeOperation = 'destination-out'; f(); g.globalCompositeOperation = 'source-over'; };
  // columna acanalada: x = borde izquierdo, base = y del piso, hgt = alto del fuste
  const col = (x, base, hgt, c, broken) => {
    const d = dk(c, .16), l = lt(c, .3), y = base - hgt;
    R(x - 1, base - 2, 10, 2, d); R(x, y, 8, hgt - 2, c); R(x, y, 1, hgt - 2, l); R(x + 3, y, 1, hgt - 2, d); R(x + 6, y, 1, hgt - 2, d); R(x + 7, y, 1, hgt - 2, dk(c, .3));
    if (broken) hole(() => { R(x, y, 3, 3, '#000'); R(x + 5, y, 3, 2, '#000'); R(x + 3, y, 2, 1, '#000'); }); else { R(x - 1, y - 2, 10, 2, c); R(x - 2, y - 4, 12, 2, l); }
  };
  const ivy = pts => { for (const [x, y] of pts) { P(x, y, '#5a8a4a'); P(x + 1, y + 1, '#7aa85a'); } };
  const ruin = (kind, c, p) => {
    const d = dk(c, .16), l = lt(c, .3), dd = dk(c, .34);
    if (kind === 'cols') return { k: 'custom', p, w: 60, h: 64, pl: [[1, 36, 59], [45, 55, 25]], d(w, ch) {
      R(0, ch - 3, w, 3, d); R(0, ch - 3, w, 1, c); col(4, ch - 3, 46, c); col(24, ch - 3, 46, c);
      R(1, ch - 59, 35, 6, c); R(1, ch - 54, 35, 1, d); for (let x = 3; x < 34; x += 5) R(x, ch - 57, 2, 2, d); hole(() => { R(34, ch - 59, 2, 3, '#000'); P(33, ch - 59, '#000'); });
      col(46, ch - 3, 22, c, true); R(37, ch - 7, 6, 4, c); R(37, ch - 7, 6, 1, l); P(40, ch - 5, d); ivy([[25, ch - 14], [27, ch - 20], [47, ch - 12], [5, ch - 9]]);
    } };
    if (kind === 'arch') return { k: 'custom', p, w: 64, h: 50, pl: [[0, 64, 46]], d(w, ch) {
      R(0, ch - 36, w, 36, c); R(2, ch - 46, w - 4, 10, c); R(0, ch - 37, w, 2, l); R(0, ch - 35, w, 1, d);
      for (const x of [2, 19, 42, 59]) { R(x, ch - 34, 3, 34, l); R(x + 3, ch - 34, 1, 34, d); }
      for (let x = 9; x < 55; x += 3) { P(x, ch - 43, dd); if (x % 2) P(x, ch - 40, dd); }
      R(7, ch - 31, 8, 6, d); R(49, ch - 31, 8, 6, d); EB(9, ch - 30, 4, 4, c); EB(51, ch - 30, 4, 4, c);
      hole(() => { EB(24, ch - 30, 16, 16, '#000'); R(24, ch - 22, 16, 22, '#000'); EB(6, ch - 20, 10, 10, '#000'); R(6, ch - 15, 10, 15, '#000'); EB(48, ch - 20, 10, 10, '#000'); R(48, ch - 15, 10, 15, '#000'); R(60, ch - 46, 2, 4, '#000'); P(59, ch - 46, '#000'); });
      L(44, ch - 28, 46, ch - 20, dd); ivy([[3, ch - 40], [20, ch - 8], [60, ch - 26]]);
    } };
    if (kind === 'temple') return { k: 'custom', p, w: 72, h: 62, pl: [[4, 52, 46], [54, 64, 22]], d(w, ch) {
      R(0, ch - 3, w, 3, d); R(3, ch - 6, w - 6, 3, c); R(3, ch - 6, w - 6, 1, l);
      for (const x of [7, 23, 39]) col(x, ch - 6, 30, c); col(55, ch - 6, 16, c, true);
      R(4, ch - 46, 50, 6, c); R(4, ch - 41, 50, 1, d); for (let x = 6; x < 52; x += 6) R(x, ch - 44, 3, 2, d);
      PG([[4, ch - 46], [36, ch - 58], [54, ch - 51], [54, ch - 46]], c); PG([[11, ch - 47], [36, ch - 56], [50, ch - 50], [50, ch - 47]], d); L(4, ch - 46, 36, ch - 58, l);
      R(58, ch - 10, 9, 4, c); R(58, ch - 10, 9, 1, l); ivy([[40, ch - 20], [8, ch - 12], [56, ch - 14]]);
    } };
    return { k: 'custom', p, w: 40, h: 14, d(w, ch) { // tambores caídos
      R(2, ch - 8, 15, 8, c); for (let y = ch - 7; y < ch; y += 2) R(2, y, 15, 1, d); R(16, ch - 8, 1, 8, dd); R(19, ch - 7, 9, 7, c); R(19, ch - 7, 9, 1, l); for (let y = ch - 5; y < ch; y += 2) R(19, y, 9, 1, d);
      PG([[30, ch], [31, ch - 6], [38, ch - 4], [39, ch]], c); R(30, ch - 7, 8, 1, l); for (const x of [0, 17, 28, 36]) { P(x, ch - 1, '#5a8a4a'); P(x + 1, ch - 2, '#7aa85a'); }
    } };
  };
  const push = (z, ...items) => { for (const it of items) TH[z].plaza.push(it); };
  const moreP = (z, p) => { TH[z].lots = Object.assign({}, TH[z].lots, { p }); };

  /* ---- Roma: ruinas del foro y palacios de piedra con arcadas ---- */
  { const tr = '#e2d3b4'; push(6, ruin('cols', tr, 2.4), ruin('temple', tr, 1.8), ruin('arch', tr, 1.2), ruin('drum', tr, 1.2)); moreP(6, .26);
    TH[6].bld.push({ p: 1.4, bay: 17, bays: [3, 4], fl: [2, 3], wall: 'stone', cols: ['#d9c7a3', '#cdb78f', '#e3d3b0'], trim: '#efe3c6', win: 'arch', frame: '#7a6a55', roof: 'tile', roofC: ['#b85a3a'], base: 'arcade', pil: 0, pipe: 0, lamp: .6, vine: .5, band: 1 }); }
  /* ---- Atenas: columnas y templos de mármol ---- */
  { const mb = '#f1ece0'; push(43, ruin('cols', mb, 2), ruin('temple', mb, 1.6), ruin('drum', mb, 1)); moreP(43, .22); }

  /* ---- Florencia: el David, una logia y un fondo nuevo ---- */
  const fig = (rows, x0, base, c) => { const y0 = base - rows.length, s = dk(c, .18); rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch === '.') continue; R(x0 + i, y0 + j, 1, 1, ch === 'k' ? dk(c, .3) : (r[i + 1] === '.' || r[i + 1] === undefined) ? s : c); } }); };
  const DAVID = ['...kkk...', '..kkkkk..', '..wwwwk..', '..wwww...', '...ww....', '.wwwwwww.', 'wwwwwwwww', 'ww.wwwwww', 'ww.wwww.w', 'ww.wwww..', 'ww.wwww..', 'ww.wwww..', '.w.wwww..', '...wwww..', '...wwww..', '...ww.ww.', '...ww.ww.', '...ww.ww.', '...ww..ww', '...ww..ww', '...ww..ww', '...ww..ww', '...ww..ww', '..www..www'];
  push(36, { k: 'custom', p: 2.2, w: 24, h: 62, d(w, ch) { // el David sobre su pedestal
    const st = '#d9ccb2'; R(4, ch - 22, 16, 22, st); R(2, ch - 3, 20, 3, dk(st, .2)); R(3, ch - 24, 18, 3, lt(st, .25)); R(7, ch - 18, 10, 11, dk(st, .12)); R(4, ch - 22, 1, 19, lt(st, .2));
    fig(DAVID, 7, ch - 24, '#f6f2ea');
  } }, { k: 'custom', p: 1.4, w: 80, h: 48, pl: [[0, 80, 45]], d(w, ch) { // logia de tres arcos con una estatua
    const st = '#dccdaa', d = dk(st, .16), l = lt(st, .28); R(0, ch - 42, w, 42, st); R(0, ch - 45, w, 3, l); R(0, ch - 42, w, 1, d); for (let x = 3; x < w - 2; x += 5) R(x, ch - 44, 2, 1, d);
    hole(() => { for (const x of [5, 30, 55]) { EB(x, ch - 37, 20, 20, '#000'); R(x, ch - 27, 20, 27, '#000'); } });
    for (const x of [0, 25, 50, 75]) { R(x, ch - 28, 5, 28, st); R(x, ch - 28, 1, 28, l); R(x + 4, ch - 28, 1, 28, d); R(x - 1, ch - 29, 7, 2, l); R(x - 1, ch - 2, 7, 2, d); }
    for (const x of [14, 39, 64]) EB(x, ch - 41, 3, 3, d); R(36, ch - 8, 8, 8, d); fig(['.kk.', 'wwww', '.ww.', 'wwww', 'wwww', '.ww.', '.ww.', 'w..w', 'w..w'], 38, ch - 8, '#f6f2ea');
  } });
  moreP(36, .24);
  TH[36].far = function (w, h, a, b, c) {
    const by = h - 6, wh = '#f1e6cf', rr = '#c96a44', r2 = '#a8553a', gn = '#8fa88c', st = mix('#c9b99a', a, .2), wn = '#7a5a48', hill = FAR.cierra(w, x => by - 72 * (.55 + .45 * sin(x / w * PI * 2.4 + .4) + .15 * sin(x / 9 + .4)));
    FAR.hills(w, by, a, 72, 2.4, .4); // colinas toscanas con cipreses y villas
    for (let i = 0; i < 24; i++) { const x = rd(w * (.01 + i * .042)), y = hill(x); if (i % 6 === 3) { R(x - 5, y - 5, 12, 8, wh); PG([[x - 7, y - 5], [x + 1, y - 10], [x + 9, y - 5]], rr); R(x - 1, y - 2, 2, 3, wn); } else EB(x - 1, y - 12 - i % 3 * 3, 4, 17 + i % 3 * 3, c); }
    FAR.hills(w, by, b, 22, 4.2, 2.2);
    // campanile de Giotto y el Duomo: chicos y con los colores de la silueta, apenas asomados detrás de las casas (el grande es el que se trepa)
    const cx = rd(w * .4), dx = cx + 27, le = q => mix(q, b, .62), W1 = le(wh), R1 = le(rr), R2 = le(r2), V1 = le(wn);
    if (!sinEmblema) { R(cx - 4, by - 76, 8, 82, W1); for (let j = by - 72; j < by - 18; j += 11) { R(cx - 4, j, 8, 1, le(gn)); R(cx - 1, j + 3, 2, 4, V1); } R(cx - 5, by - 78, 10, 2, R1);
    R(dx - 21, by - 36, 42, 42, W1); R(dx - 22, by - 37, 44, 1, R1); R(dx - 14, by - 46, 28, 10, W1); for (let i = -10; i <= 8; i += 6) R(dx + i, by - 43, 3, 3, V1);
    EB(dx - 17, by - 76, 34, 60, (i, j) => j > 29 ? null : (i % 8 === 0 || i === 33) ? W1 : i % 8 < 5 ? R1 : R2); R(dx - 2, by - 81, 4, 6, W1); R(dx - 1, by - 84, 2, 3, le(GOLD)); }
    // Palazzo Vecchio
    const k = rd(w * .72); R(k - 17, by - 44, 34, 50, st); for (let i = -17; i < 16; i += 4) R(k + i, by - 48, 2, 4, st); R(k - 17, by - 38, 34, 1, dk(st, .2)); for (let i = -13; i < 14; i += 7) { EB(k + i, by - 34, 4, 5, wn); R(k + i, by - 31, 4, 3, wn); EB(k + i, by - 22, 4, 5, wn); }
    R(k - 2, by - 66, 5, 22, st); R(k - 4, by - 70, 9, 5, st); for (let i = -4; i < 5; i += 3) R(k + i, by - 72, 2, 2, st); R(k - 1, by - 76, 3, 5, st); PG([[k - 2, by - 76], [k + .5, by - 80], [k + 3, by - 76]], R1); // la torre, más baja que el Duomo
    // Santa Croce, más lejos
    const s2 = rd(w * .9); R(s2 - 12, by - 34, 24, 40, mix(wh, a, .25)); PG([[s2 - 13, by - 34], [s2, by - 46], [s2 + 13, by - 34]], mix(wh, a, .25)); EB(s2 - 3, by - 34, 6, 6, wn); R(s2 + 14, by - 62, 6, 68, mix(wh, a, .25)); PG([[s2 + 13, by - 62], [s2 + 17, by - 74], [s2 + 21, by - 62]], rr);
    // el caserío de tejados rojos tapa las bases
    { const r = RNG(36); let x = 0; while (x < w) { const bw = r.i(9, 17), bh = r.i(11, 22); R(x, by - bh, bw, bh + 12, r.pick(['#e9d2a6', '#e0bd8c', '#eed9b4', '#d9b48a'])); R(x - 1, by - bh - 2, bw + 2, 3, r.pick([rr, r2])); for (let j = by - bh + 3; j < by - 2; j += 6) for (let i = x + 2; i < x + bw - 2; i += 4) R(i, j, 1, 3, wn); x += bw + r.i(0, 3); } }
    // el Arno y el Ponte Vecchio
    const px = rd(w * .05), pw = rd(w * .2), wa = '#86aebf'; R(px - 8, by - 9, pw + 16, 22, wa); for (let i = 0; i < 12; i++) R(px - 6 + (i * 17) % (pw + 8), by - 6 + (i * 5) % 8, 4, 1, lt(wa, .3));
    R(px, by - 19, pw, 7, '#d9b070'); R(px, by - 12, pw, 6, '#c9a060'); hole(() => { for (let i = 0; i < 3; i++) EB(px + 3 + i * (pw / 3), by - 13, pw / 3 - 6, 16, '#000'); });
    for (let i = 0; i < 3; i++) { R(px + 3 + i * (pw / 3), by - 6, pw / 3 - 6, 9, wa); R(px + 6 + i * (pw / 3), by - 4, 5, 1, lt(wa, .3)); }
    { const r = RNG(77); let x = px + 1; while (x < px + pw - 6) { const bw = r.i(6, 10), bh = r.i(7, 12); R(x, by - 19 - bh, bw, bh, r.pick(['#f0c060', '#e8a850', '#f4d890', '#e09848'])); R(x - 1, by - 20 - bh, bw + 2, 2, rr); R(x + 2, by - 17 - bh + 3, 2, 3, wn); if (bw > 7) R(x + 5, by - 17 - bh + 3, 2, 3, wn); x += bw + 1; } }
  };

  /* ---- Madrid: el Oso y el Madroño ---- */
  push(17, { k: 'custom', p: 1.8, w: 28, h: 58, d(w, ch) {
    const st = '#cfc6b8', br = '#6f4e3c', bl = lt('#6f4e3c', .25); R(4, ch - 12, 20, 12, st); R(2, ch - 3, 24, 3, dk(st, .2)); R(3, ch - 14, 22, 3, lt(st, .25));
    R(17, ch - 40, 3, 26, '#7a5a40'); L(18, ch - 34, 22, ch - 40, '#7a5a40'); EB(11, ch - 54, 16, 17, (i, j) => (i * 5 + j * 7) % 13 === 0 ? '#e03a3a' : (i + j * 3) % 5 === 0 ? '#5a9a4a' : '#3f7a3f');
    EB(6, ch - 36, 10, 22, br); EB(8, ch - 43, 8, 8, br); P(8, ch - 43, br); P(14, ch - 43, br); R(14, ch - 40, 4, 2, br); P(17, ch - 40, INK); P(12, ch - 40, INK); R(13, ch - 33, 5, 2, br); R(13, ch - 28, 5, 2, br); R(6, ch - 17, 4, 3, br); R(12, ch - 17, 4, 3, br); R(7, ch - 34, 1, 14, bl); P(9, ch - 42, bl);
  } }, { k: 'gate', gk: 'arch', c: '#d8cfc0', w: 50, p: .8 });
  moreP(17, .2);

  /* ---- Berlín: un tramo del Muro pintado y un oso de colores ---- */
  push(32, { k: 'custom', p: 2, w: 66, h: 38, pl: [[0, 66, 35]], d(w, ch) {
    const cc = '#cfcbc6'; R(0, ch - 32, w, 32, cc); R(0, ch - 35, w, 4, '#b4b0ac'); R(0, ch - 35, w, 1, '#dcd8d4'); R(0, ch - 2, w, 2, dk(cc, .2));
    R(1, ch - 30, 10, 27, '#59a8ff'); EB(3, ch - 27, 6, 6, '#ffd23a'); R(1, ch - 12, 10, 9, '#3fae6a');
    R(12, ch - 30, 10, 27, '#fbfbff'); for (const [x, y, ww] of [[14, 21, 2], [18, 21, 2], [13, 20, 8], [14, 18, 6], [15, 16, 4], [16, 14, 2]]) R(x, ch - y - 2, ww, 2, '#e8455a');
    R(23, ch - 30, 10, 27, '#ffd23a'); EB(24, ch - 26, 8, 12, '#e8455a'); P(27, ch - 22, '#fff'); R(27, ch - 17, 4, 1, '#2b2440'); EB(25, ch - 12, 7, 8, '#3f8ad0'); P(27, ch - 9, '#fff');
    R(34, ch - 30, 10, 27, '#8a5ad0'); EB(35, ch - 24, 8, 8, '#fff'); EB(36, ch - 23, 6, 6, '#8a5ad0'); R(39, ch - 23, 1, 6, '#fff'); P(38, ch - 19, '#fff'); P(40, ch - 19, '#fff'); for (let x = 35; x < 43; x += 2) P(x, ch - 8, '#ffd23a');
    for (let j = 0; j < 6; j++) R(45, ch - 30 + j * 4, 10, 4, ['#e8455a', '#ff9a2a', '#ffd23a', '#3fae6a', '#3f8ad0', '#8a5ad0'][j]); R(45, ch - 6, 10, 3, cc);
    R(56, ch - 30, 9, 27, '#2b2440'); L(57, ch - 10, 60, ch - 24, '#ff5a9a', 2); L(60, ch - 24, 63, ch - 12, '#7dff8a', 2); for (const [x, y] of [[58, 6], [62, 8], [61, 26]]) P(x, ch - y, '#ffe94d');
    for (let x = 11; x < w; x += 11) R(x, ch - 32, 1, 30, dk(cc, .25));
  } }, { k: 'custom', p: 1.2, w: 20, h: 36, d(w, ch) { // oso de colores con los brazos en alto
    R(3, ch - 3, 14, 3, '#8a8a98'); const bc = '#3f8ad0'; EB(5, ch - 22, 10, 16, bc); EB(6, ch - 30, 8, 9, bc); P(6, ch - 31, bc); P(13, ch - 31, bc); R(3, ch - 30, 3, 10, bc); R(14, ch - 30, 3, 10, bc); R(6, ch - 8, 3, 5, bc); R(11, ch - 8, 3, 5, bc);
    EB(7, ch - 19, 6, 8, '#ffd23a'); R(5, ch - 13, 10, 2, '#e8455a'); P(8, ch - 27, INK); P(11, ch - 27, INK); R(9, ch - 25, 2, 1, INK); R(3, ch - 31, 3, 2, '#e8455a'); R(14, ch - 31, 3, 2, '#3fae6a'); P(7, ch - 21, '#fff');
  } });
  moreP(32, .2);

  /* ---- Santiago: murales de barrio ---- */
  push(40, { k: 'custom', p: 2, w: 58, h: 34, pl: [[0, 58, 32]], d(w, ch) {
    R(0, ch - 30, w, 30, '#f2e2c4'); R(0, ch - 32, w, 3, '#b8553a'); R(0, ch - 32, w, 1, '#d87a5a'); R(0, ch - 2, w, 2, '#c8b494');
    R(2, ch - 28, 54, 24, '#74c5f4'); EB(38, ch - 27, 12, 12, '#ffb03a'); EB(40, ch - 25, 8, 8, '#ffd870');
    PG([[2, ch - 4], [14, ch - 22], [24, ch - 8], [34, ch - 26], [48, ch - 6], [56, ch - 14], [56, ch - 4]], '#8a6ab8'); PG([[11, ch - 17], [14, ch - 22], [17, ch - 17]], '#fff'); PG([[30, ch - 20], [34, ch - 26], [38, ch - 19]], '#fff');
    R(2, ch - 9, 54, 5, '#3fae6a'); for (let x = 3; x < 55; x += 4) { P(x, ch - 10, ['#e8455a', '#ffd23a', '#fff'][(x >> 2) % 3]); }
    L(18, ch - 24, 22, ch - 26, '#2b2440'); L(22, ch - 26, 26, ch - 24, '#2b2440'); P(22, ch - 25, '#2b2440');
    for (let x = 2; x < 56; x += 6) R(x, ch - 28, 3, 1, x % 12 ? '#e8455a' : '#ffd23a');
  } }, { k: 'tree', tk: 'palm', c: ['#3f8a4a', '#5aa85a'], h: 54, p: 1 });
  moreP(40, .2);

  /* ---- Barcelona: una casita de trencadís y un banco ondulado ---- */
  const MOS = ['#3f8ad0', '#ffd23a', '#e8455a', '#3fae6a', '#fbfbff', '#ff9a2a', '#59d0ff'];
  push(18, { k: 'custom', p: 1.8, w: 42, h: 68, pl: [[4, 24, 41]], d(w, ch) {
    const st = '#c9a878'; R(3, ch - 30, 34, 30, st); for (let j = 0; j < 30; j += 4) for (let x = 3 + (j % 8 ? 2 : 0); x < 36; x += 6) R(x, ch - 30 + j, 4, 3, (x + j) % 3 ? dk(st, .1) : lt(st, .12));
    EB(1, ch - 42, 38, 26, (i, j) => j > 12 ? null : (i + j) % 4 === 0 ? '#bfe3ff' : '#fbfbff'); for (let x = 1; x < 38; x += 6) EB(x, ch - 33, 7, 7, '#fbfbff');
    for (const x of [8, 22]) { EB(x, ch - 24, 7, 8, '#fbfbff'); R(x, ch - 20, 7, 8, '#fbfbff'); EB(x + 1, ch - 23, 5, 6, '#3f6a9a'); R(x + 1, ch - 20, 5, 7, '#3f6a9a'); P(x + 2, ch - 21, '#bfe3ff'); } R(15, ch - 12, 7, 12, '#6a4a3a'); EB(15, ch - 15, 7, 6, '#6a4a3a');
    for (let j = 0; j < 18; j += 3) for (let i = 0; i < 6; i += 3) R(27 + i, ch - 58 + j, 3, 3, (i + j) % 6 ? '#fbfbff' : '#3f8ad0'); EB(24, ch - 63, 12, 8, '#fbfbff'); for (const [x, y] of [[26, 61], [30, 62], [33, 60]]) P(x, ch - y, '#e8455a'); R(29, ch - 68, 2, 6, '#fbfbff'); R(27, ch - 66, 6, 2, '#fbfbff');
  } }, { k: 'custom', p: 1.6, w: 52, h: 18, pl: [[0, 52, 14]], d(w, ch) {
    for (let x = 0; x < w; x++) { const y = ch - 13 + rd(sin(x * .36) * 1.6), tl = fl(x / 4); if (x % 4 === 3) { R(x, y, 1, ch - 6 - y, '#fbfbff'); continue; } R(x, y, 1, 3, MOS[(tl * 3 + 1) % MOS.length]); R(x, y + 3, 1, ch - 6 - y - 3, MOS[(tl * 5 + 2) % MOS.length]); }
    R(0, ch - 6, w, 2, '#e8dcc8'); R(0, ch - 4, w, 4, '#c8b8a0'); R(0, ch - 4, w, 1, '#d8ccb4');
  } });
  moreP(18, .2);

  /* ---- París: columna Morris y boca de metro ---- */
  push(1, { k: 'custom', p: 1.4, w: 16, h: 54, d(w, ch) {
    const gr = '#2f5a4a'; R(3, ch - 38, 10, 38, gr); R(3, ch - 38, 1, 38, lt(gr, .3)); R(12, ch - 38, 1, 38, dk(gr, .3)); R(2, ch - 3, 12, 3, dk(gr, .25));
    R(4, ch - 34, 8, 9, '#ffd23a'); R(5, ch - 32, 6, 1, '#b8323f'); R(5, ch - 29, 4, 1, '#2b2440'); R(4, ch - 23, 8, 9, '#e8455a'); EB(6, ch - 21, 4, 4, '#fff4d8'); R(4, ch - 12, 8, 8, '#f4ecd8'); R(5, ch - 10, 6, 1, '#3f66c4'); R(5, ch - 7, 5, 1, '#3f66c4');
    R(2, ch - 40, 12, 2, dk(gr, .2)); EB(2, ch - 49, 12, 18, (i, j) => j > 8 ? null : gr); R(7, ch - 53, 2, 5, gr); P(7, ch - 54, GOLD);
  } }, { k: 'custom', p: 1.2, w: 48, h: 48, pl: [[9, 39, 37]], d(w, ch) {
    const gr = '#3f7a5a', d = dk(gr, .25);
    for (const [x, s] of [[5, 1], [42, -1]]) { R(x, ch - 30, 2, 30, gr); L(x, ch - 30, x - s * 3, ch - 40, gr, 2); EB(x - s * 3 - 2, ch - 46, 5, 7, '#e8553a'); P(x - s * 3 - 1, ch - 45, '#ffb0a0'); }
    R(9, ch - 36, 30, 10, '#f4e8c0'); R(9, ch - 36, 30, 1, gr); R(9, ch - 27, 30, 1, gr); R(9, ch - 36, 1, 10, gr); R(38, ch - 36, 1, 10, gr); txt('METRO', 24, ch - 34, d, 1, .5);
    R(8, ch - 6, 32, 6, '#2b2440'); for (let j = 1; j < 6; j += 2) R(10 + j, ch - 6 + j, 28 - j * 2, 1, '#4a4460'); R(7, ch - 14, 34, 1, gr); for (let x = 7; x < 41; x += 3) R(x, ch - 14, 1, 14, gr);
  } });
  moreP(1, .2);

  /* ================= segunda tanda: las diez ciudades más conocidas ================= */
  const cu = (p, w, h, d, pl) => ({ k: 'custom', p, w, h, d, pl });
  const grid = (rows, x0, base, pal) => { const y0 = base - rows.length; rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (pal[r[i]]) R(x0 + i, y0 + j, 1, 1, pal[r[i]]); }); };
  /* ---- Nueva York: carrito de panchos, boca de subte y escultura de letras ---- */
  push(3, cu(1.8, 34, 38, (w, ch) => {
    for (let i = 0; i < 34; i++) { const hh = rd(sqrt(max(0, 1 - ((i - 16.5) / 17) ** 2)) * 8); R(i, ch - 28 - hh, 1, hh, fl(i / 5) % 2 ? '#3f66c4' : '#ffd23a'); } R(0, ch - 28, 34, 1, '#2b2440'); R(16, ch - 28, 1, 14, '#e9e6ef');
    R(5, ch - 16, 24, 10, '#c8ccd8'); R(5, ch - 16, 24, 2, '#eef0f6'); R(7, ch - 12, 11, 4, '#e8455a'); R(8, ch - 11, 9, 1, '#ffd23a'); EB(7, ch - 6, 6, 6, '#2b2440'); EB(21, ch - 6, 6, 6, '#2b2440'); P(9, ch - 4, '#c8ccd8'); P(23, ch - 4, '#c8ccd8'); R(29, ch - 14, 3, 1, '#2b2440'); R(21, ch - 18, 6, 2, '#e8a05a'); R(22, ch - 19, 4, 1, '#c8403a');
  }, [[2, 32, 36]]), cu(1.4, 46, 40, (w, ch) => {
    const gr = '#2f6a4a'; for (const x of [4, 40]) { R(x, ch - 30, 2, 30, gr); EB(x - 2, ch - 36, 6, 6, '#fff4d8'); P(x - 1, ch - 35, '#fff'); }
    R(10, ch - 28, 26, 9, '#2b2440'); R(10, ch - 28, 26, 1, gr); txt('SUBWAY', 23, ch - 26, '#fff', 1, .5); for (const [x, c] of [[12, '#e8303a'], [16, '#ffd23a'], [20, '#3f8ad0']]) P(x, ch - 20, c);
    R(6, ch - 6, 34, 6, '#2b2440'); for (let j = 1; j < 6; j += 2) R(8 + j, ch - 6 + j, 30 - j * 2, 1, '#4a4460'); R(5, ch - 14, 36, 1, gr); for (let x = 5; x < 41; x += 3) R(x, ch - 14, 1, 14, gr);
  }, [[10, 36, 28]]), cu(1.2, 26, 30, (w, ch) => {
    R(1, ch - 2, 24, 2, '#8a8a98'); R(2, ch - 27, 22, 25, '#59a8e8'); R(2, ch - 27, 22, 1, '#9ad0ff'); R(22, ch - 27, 2, 25, '#2f8a55'); txo('LO', 12, ch - 25, '#e8303a', INK, 2, .5); txo('VE', 12, ch - 13, '#e8303a', INK, 2, .5);
  }, [[2, 24, 27]]));
  moreP(3, .2);
  /* ---- Londres: cartel redondo del subte y león de bronce ---- */
  push(37, cu(1.4, 18, 46, (w, ch) => { R(8, ch - 32, 2, 32, '#2b2440'); R(6, ch - 2, 6, 2, '#2b2440'); EB(2, ch - 46, 14, 14, '#e8303a'); EB(5, ch - 43, 8, 8, '#fff'); R(0, ch - 41, 18, 4, '#1f2f8a'); R(3, ch - 40, 12, 1, '#fff'); }),
    cu(1.6, 36, 28, (w, ch) => {
      const st = '#b8b0a4', br = '#4a4038', bl = '#6a5e52'; R(1, ch - 10, 34, 10, st); R(0, ch - 3, 36, 3, dk(st, .2)); R(0, ch - 12, 36, 3, lt(st, .25)); R(5, ch - 8, 26, 4, dk(st, .12));
      grid(['..................mmmm....', '.................mmmmmm...', '................mmmmffff..', '...bbbbbbbbbbbbbmmmmffkf..', '..bbbbbbbbbbbbbbmmmmfffff.', '.bbbbbbbbbbbbbbbbmmmfff...', 'tbbbbbbbbbbbbbbbbbmm......', 't.bbbbbbbbbbbbbbbbbbbb....', 't.bbbb.........bbbbbbbbb..'], 5, ch - 12, { b: br, m: bl, f: br, k: INK, t: br }); R(8, ch - 18, 9, 1, bl);
    }, [[8, 21, 18]]));
  moreP(37, .2);
  /* ---- Tokio: máquinas expendedoras y el perrito fiel ---- */
  push(21, cu(2, 32, 34, (w, ch) => {
    for (const [x, c] of [[1, '#e8303a'], [17, '#3f8ad0']]) { R(x, ch - 31, 14, 31, c); R(x, ch - 31, 14, 2, '#fff4d8'); R(x + 1, ch - 28, 12, 14, '#fbfbff'); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) R(x + 2 + i * 3, ch - 27 + j * 4, 2, 3, ['#e8455a', '#ffd23a', '#3fae6a', '#ff9a2a', '#59d0ff'][(i + j * 2 + x) % 5]); R(x + 1, ch - 13, 12, 3, '#2b2440'); for (let i = 0; i < 4; i++) P(x + 3 + i * 3, ch - 12, '#7dff8a'); R(x + 3, ch - 7, 8, 4, '#2b2440'); R(x + 13, ch - 31, 1, 31, dk(c, .25)); }
  }, [[1, 31, 31]]), cu(1.3, 20, 38, (w, ch) => {
    const st = '#b8b4b0', br = '#6a5038', bl = lt(br, .25); R(3, ch - 16, 14, 16, st); R(2, ch - 3, 16, 3, dk(st, .2)); R(2, ch - 18, 16, 3, lt(st, .25)); R(6, ch - 12, 8, 5, dk(st, .12));
    EB(6, ch - 31, 9, 14, br); EB(7, ch - 37, 8, 8, br); P(7, ch - 38, br); P(13, ch - 38, br); R(13, ch - 34, 3, 2, br); P(15, ch - 34, INK); P(11, ch - 35, INK); EB(3, ch - 24, 5, 5, br); R(11, ch - 21, 2, 4, bl); R(7, ch - 30, 1, 9, bl);
  }));
  moreP(21, .2);
  /* ---- Buenos Aires: la flor de metal y el buzón rojo ---- */
  push(8, cu(1.6, 46, 52, (w, ch) => {
    EB(4, ch - 7, 38, 7, '#7cc8ff'); R(8, ch - 5, 30, 1, '#bfeaff'); R(22, ch - 24, 2, 20, '#b8bcc8'); const a = '#d0d4e0', b = '#eef0f6', c = '#b0b4c4';
    PG([[22, ch - 23], [3, ch - 30], [9, ch - 39]], c); PG([[24, ch - 23], [43, ch - 30], [37, ch - 39]], c); PG([[22, ch - 23], [9, ch - 41], [17, ch - 49]], a); PG([[24, ch - 23], [37, ch - 41], [29, ch - 49]], a); PG([[21, ch - 23], [18, ch - 50], [28, ch - 50], [25, ch - 23]], b);
    for (const [x1, y1] of [[20, 40], [23, 43], [26, 40]]) L(23, ch - 26, x1, ch - y1, GOLD);
  }, [[9, 37, 41]]), cu(1.2, 14, 30, (w, ch) => { const r = '#d8303a'; R(3, ch - 22, 8, 22, r); R(3, ch - 22, 1, 22, lt(r, .3)); R(10, ch - 22, 1, 22, dk(r, .25)); EB(2, ch - 28, 10, 12, (i, j) => j > 5 ? null : r); R(2, ch - 23, 10, 2, dk(r, .2)); R(5, ch - 18, 4, 1, INK); R(5, ch - 13, 4, 3, GOLD); R(2, ch - 2, 10, 2, dk(r, .35)); }));
  /* ---- Río: letras de colores y puesto de guardavidas ---- */
  push(14, cu(1.6, 46, 26, (w, ch) => { R(0, ch - 2, 46, 2, '#c8b8a0'); txt('R', 1, ch - 23, '#3fae6a', 4); txt('I', 17, ch - 23, '#ffd23a', 4); txt('O', 33, ch - 23, '#3f8ad0', 4); for (const x of [1, 17, 33]) R(x, ch - 3, 12, 1, '#00000030'); }, [[1, 45, 23]]),
    cu(1.2, 22, 58, (w, ch) => { R(8, ch - 40, 6, 40, '#fff4e8'); R(8, ch - 40, 1, 40, '#fff'); R(13, ch - 40, 1, 40, '#d8ccc0'); R(6, ch - 3, 10, 3, '#d8ccc0'); R(2, ch - 53, 18, 14, '#ff9a3a'); R(4, ch - 50, 14, 5, '#bfe6ff'); R(1, ch - 55, 20, 2, '#fff'); R(1, ch - 40, 20, 2, '#fff'); txt('9', 11, ch - 32, '#ff9a3a', 2, .5); R(19, ch - 58, 1, 4, '#8a8a98'); R(15, ch - 58, 4, 3, '#e8303a'); }));
  /* ---- Venecia: palos de amarre y la columna del león alado ---- */
  push(44, cu(1.8, 24, 46, (w, ch) => { for (const [x, hh, c] of [[3, 40, '#d8303a'], [11, 31, '#2f55c0'], [19, 36, '#d8303a']]) { for (let j = 0; j < hh; j++) for (let i = 0; i < 3; i++) P(x + i, ch - 1 - j, (i + j) % 6 < 3 ? c : '#fbfbff'); EB(x - 1, ch - hh - 4, 5, 5, GOLD); } }),
    cu(1.2, 18, 64, (w, ch) => { const st = '#d8ccb8'; R(7, ch - 50, 4, 46, st); R(7, ch - 50, 1, 46, lt(st, .3)); R(4, ch - 4, 10, 4, dk(st, .15)); R(5, ch - 6, 8, 2, st); R(4, ch - 53, 10, 3, lt(st, .2)); const go = '#c9a04a'; R(4, ch - 58, 9, 4, go); EB(11, ch - 62, 6, 7, go); P(15, ch - 60, INK); PG([[5, ch - 58], [2, ch - 64], [9, ch - 59]], GOLD); R(4, ch - 54, 2, 1, go); R(10, ch - 54, 2, 1, go); L(4, ch - 57, 1, ch - 59, go); }));
  /* ---- Ámsterdam: bicicletas atadas y un zueco gigante ---- */
  push(20, cu(2, 46, 18, (w, ch) => { R(0, ch - 10, 46, 1, '#8a8a98'); for (const x of [0, 45]) R(x, ch - 10, 1, 10, '#8a8a98'); [['#e8455a', 1], ['#3f8ad0', 16], ['#ffd23a', 31]].forEach(([c, x]) => { for (const wx of [x, x + 7]) { EB(wx, ch - 8, 8, 8, '#2b2440'); hole(() => EB(wx + 1, ch - 7, 6, 6, '#000')); P(wx + 3, ch - 5, '#8a8a98'); } L(x + 4, ch - 4, x + 6, ch - 10, c); L(x + 6, ch - 10, x + 11, ch - 9, c); L(x + 11, ch - 11, x + 11, ch - 4, c); L(x + 4, ch - 4, x + 9, ch - 5, c); R(x + 5, ch - 12, 3, 1, '#2b2440'); R(x + 10, ch - 13, 3, 1, '#2b2440'); }); }),
    cu(1.4, 32, 20, (w, ch) => { const y = '#f2c230'; PG([[2, ch - 2], [2, ch - 12], [12, ch - 15], [20, ch - 9], [29, ch - 9], [31, ch - 5], [28, ch - 2]], y); EB(4, ch - 15, 9, 6, '#8a5a2a'); L(2, ch - 12, 12, ch - 15, '#d8303a'); R(2, ch - 3, 27, 1, dk(y, .2)); for (const [x, yy, c] of [[22, 7, '#d8303a'], [21, 6, '#d8303a'], [23, 6, '#d8303a'], [22, 5, '#3fae6a'], [22, 4, '#3fae6a']]) P(x, ch - yy, c); P(14, ch - 12, lt(y, .4)); }, [[13, 30, 10]]));
  moreP(20, .2);
  /* ---- Sídney: tablas de surf y cartel de canguros ---- */
  push(9, cu(1.8, 28, 36, (w, ch) => { R(1, ch - 12, 26, 2, '#8a5a3c'); R(2, ch - 12, 1, 12, '#8a5a3c'); R(25, ch - 12, 1, 12, '#8a5a3c'); [['#ff5a7a', 3], ['#59d0ff', 11], ['#ffe94d', 19]].forEach(([c, x]) => { EB(x, ch - 35, 7, 33, c); R(x + 3, ch - 32, 1, 27, '#fff'); R(x + 1, ch - 22, 5, 2, dk(c, .25)); }); }),
    cu(1.2, 16, 38, (w, ch) => { R(7, ch - 23, 2, 23, '#8a8a98'); PG([[8, ch - 38], [16, ch - 30], [8, ch - 22], [0, ch - 30]], '#ffd23a'); PG([[8, ch - 37], [15, ch - 30], [8, ch - 23], [1, ch - 30]], '#2b2440'); PG([[8, ch - 36], [14, ch - 30], [8, ch - 24], [2, ch - 30]], '#ffd23a'); R(6, ch - 31, 4, 2, INK); P(9, ch - 33, INK); P(10, ch - 34, INK); P(10, ch - 33, INK); R(5, ch - 29, 2, 2, INK); P(4, ch - 28, INK); P(3, ch - 27, INK); P(8, ch - 29, INK); P(9, ch - 28, INK); }));
  /* ---- Dubái: el marco dorado y una torre de viento ---- */
  push(46, cu(1.4, 42, 58, (w, ch) => { const go = '#e8b84a', gd = dk(go, .2), gl = lt(go, .35); R(2, ch - 55, 8, 55, go); R(32, ch - 55, 8, 55, go); R(2, ch - 55, 38, 7, go); R(2, ch - 5, 38, 5, gd); for (let j = 3; j < 55; j += 4) for (const x of [4, 7, 34, 37]) P(x, ch - j, (j >> 2) % 2 ? gl : gd); for (let x = 12; x < 32; x += 3) P(x, ch - 52, gl); R(2, ch - 55, 1, 55, gl); R(39, ch - 55, 1, 55, gd); R(10, ch - 48, 1, 43, gd); R(31, ch - 48, 1, 43, gl); }),
    cu(1.4, 24, 56, (w, ch) => { const ad = '#d9b98a', d = dk(ad, .2); R(3, ch - 28, 18, 28, ad); R(3, ch - 28, 18, 1, lt(ad, .25)); EB(9, ch - 16, 6, 8, d); R(9, ch - 12, 6, 12, d); R(7, ch - 52, 10, 24, ad); for (const x of [9, 13]) R(x, ch - 49, 2, 13, d); R(7, ch - 34, 10, 1, d); for (let x = 7; x < 17; x += 4) R(x, ch - 55, 2, 3, ad); for (const y of [38, 44]) { P(6, ch - y, '#6a4a3a'); P(17, ch - y, '#6a4a3a'); } R(3, ch - 22, 1, 22, lt(ad, .2)); }, [[3, 7, 28], [17, 21, 28]]));
  moreP(46, .2);
  /* ---- Estambul: el obelisco y una fuente otomana ---- */
  push(45, cu(1.3, 16, 60, (w, ch) => { const st = '#d8d0c0', ob = '#d89a8a'; R(3, ch - 14, 10, 14, st); R(2, ch - 3, 12, 3, dk(st, .2)); R(2, ch - 16, 12, 3, lt(st, .25)); for (let x = 5; x < 12; x += 2) P(x, ch - 9, dk(st, .3)); PG([[5, ch - 16], [6, ch - 54], [8, ch - 59], [10, ch - 54], [11, ch - 16]], ob); R(6, ch - 54, 1, 38, lt(ob, .25)); for (let j = 20; j < 52; j += 4) P(7 + (j >> 2) % 2, ch - j, dk(ob, .35)); }),
    cu(1.6, 36, 48, (w, ch) => { const mb = '#f1e6cf', tl = '#2f8a9a'; R(4, ch - 28, 28, 28, mb); R(4, ch - 28, 1, 28, lt(mb, .3)); for (const x of [7, 21]) { PG([[x, ch - 6], [x, ch - 17], [x + 4, ch - 22], [x + 8, ch - 17], [x + 8, ch - 6]], tl); R(x + 3, ch - 12, 2, 3, GOLD); R(x + 1, ch - 6, 6, 2, dk(mb, .2)); } R(4, ch - 25, 28, 1, GOLD); for (let x = 5; x < 31; x += 3) P(x, ch - 27, tl); PG([[0, ch - 28], [4, ch - 34], [32, ch - 34], [36, ch - 28]], '#6a7a8a'); R(0, ch - 28, 36, 1, '#8a9aa8'); EB(11, ch - 43, 14, 18, (i, j) => j > 9 ? null : '#8a9aa8'); R(17, ch - 47, 2, 5, GOLD); R(4, ch - 2, 28, 2, dk(mb, .2)); }, [[4, 32, 34]]));
  moreP(45, .2);

  /* ================= tercera tanda ================= */
  const ped = (x, w, hh, ch, c) => { R(x, ch - hh, w, hh, c); R(x - 1, ch - 3, w + 2, 3, dk(c, .2)); R(x - 1, ch - hh - 2, w + 2, 3, lt(c, .25)); };
  /* ---- Los Ángeles: cámara de cine y reflector ---- */
  push(39, cu(1.5, 24, 36, (w, ch) => { const k = '#2b2440'; L(11, ch - 18, 4, ch, k); L(12, ch - 18, 19, ch, k); R(11, ch - 18, 2, 18, k); R(6, ch - 27, 13, 9, '#4a4460'); R(6, ch - 27, 13, 1, '#6a6488'); R(19, ch - 25, 4, 5, k); P(22, ch - 23, '#8fd6ff'); EB(5, ch - 36, 8, 8, k); EB(12, ch - 35, 7, 7, k); P(8, ch - 33, '#8a8a98'); P(15, ch - 32, '#8a8a98'); R(3, ch - 24, 3, 2, '#e8303a'); }),
    cu(1.2, 20, 34, (w, ch) => { const k = '#3a3a5a'; R(4, ch - 4, 12, 4, k); L(6, ch - 4, 9, ch - 14, k, 2); L(14, ch - 4, 11, ch - 14, k, 2); EB(3, ch - 28, 14, 14, '#8a8aa8'); EB(5, ch - 26, 10, 10, '#fff4c0'); P(8, ch - 23, '#fff'); for (let i = 0; i < 6; i++) P(10 + i, ch - 29 - i, '#fff4c080'); }));
  /* ---- San Francisco: cantero en zigzag y cartel del cangrejo ---- */
  push(16, cu(1.6, 42, 18, (w, ch) => { R(0, ch - 5, 42, 5, '#b85a4a'); for (let x = 0; x < 42; x += 6) R(x, ch - 5, 1, 5, '#8a3a32'); for (let x = 0; x < 42; x++) { const hh = 6 + rd(abs(sin(x * .45)) * 5); R(x, ch - 5 - hh, 1, hh, (x >> 1) % 2 ? '#4f8a5a' : '#3f7a4a'); if (x % 3 === 0) P(x, ch - 5 - hh, ['#ff8fc0', '#c08aff', '#8fb8ff'][(x / 3) % 3 | 0]); } }, [[0, 42, 15]]),
    cu(1.2, 30, 42, (w, ch) => { R(14, ch - 24, 2, 24, '#6a4a3a'); R(2, ch - 40, 26, 17, '#f4ecd8'); R(2, ch - 40, 26, 1, '#b8323f'); R(2, ch - 24, 26, 1, '#b8323f'); const c = '#e8553a'; EB(9, ch - 36, 12, 8, c); for (const s of [-1, 1]) { L(15 + s * 5, ch - 31, 15 + s * 9, ch - 28, c); L(15 + s * 4, ch - 33, 15 + s * 9, ch - 35, c); EB(15 + s * 9 - 2, ch - 39, 4, 4, c); } P(13, ch - 37, INK); P(16, ch - 37, INK); }));
  /* ---- Kioto: farol de piedra y cañas de bambú ---- */
  push(0, cu(1.6, 16, 32, (w, ch) => { const st = '#a8a4a0', d = dk(st, .2); R(6, ch - 12, 4, 12, st); R(4, ch - 3, 8, 3, d); R(3, ch - 14, 10, 2, st); R(4, ch - 22, 8, 8, st); R(6, ch - 20, 4, 4, '#ffd070'); PG([[0, ch - 22], [8, ch - 28], [16, ch - 22]], d); R(7, ch - 31, 2, 3, st); P(5, ch - 10, '#5a8a4a'); }),
    cu(1.6, 28, 62, (w, ch) => { for (const [x, hh, c] of [[3, 58, '#6aa85a'], [9, 50, '#4f8a4a'], [15, 60, '#7ab86a'], [21, 54, '#5a9a52']]) { R(x, ch - hh, 3, hh, c); R(x, ch - hh, 1, hh, lt(c, .25)); for (let j = 8; j < hh; j += 9) R(x, ch - j, 3, 1, dk(c, .3)); for (const s of [-1, 1]) { L(x + 1, ch - hh + 6, x + 1 + s * 6, ch - hh + 2, c); L(x + 1, ch - hh + 14, x + 1 + s * 5, ch - hh + 11, c); } } }));
  /* ---- Pekín: león guardián y poste de faroles ---- */
  push(11, cu(1.5, 22, 36, (w, ch) => { const st = '#b8b0a0'; ped(4, 14, 12, ch, st); grid(['...mmmm...', '..mmmmmm..', '..mkmmkm..', '..mmmmmm..', '.bbmwwmbb.', 'bbbbbbbbbb', 'bbbbbbbbbb', '.bbbbbbbb.', '.bbb..bbb.', '.bbb..bbb.', 'bbbb..bbbb'], 6, ch - 14, { m: '#c8c0b0', k: INK, b: '#d8d0c0', w: '#fff' }); EB(13, ch - 18, 5, 5, '#e8303a'); }),
    cu(1.3, 14, 46, (w, ch) => { R(6, ch - 44, 2, 44, '#7a2f2f'); R(4, ch - 2, 6, 2, '#5a2020'); R(2, ch - 44, 10, 2, '#7a2f2f'); for (const [x, y] of [[0, 40], [9, 40], [0, 28], [9, 28]]) { EB(x, ch - y, 5, 7, '#e03a3a'); R(x + 1, ch - y, 3, 1, GOLD); R(x + 1, ch - y + 6, 3, 1, GOLD); P(x + 2, ch - y + 7, GOLD); } }));
  /* ---- Bangkok: casita de los espíritus y chedi dorado ---- */
  push(34, cu(1.5, 22, 42, (w, ch) => { R(9, ch - 20, 4, 20, '#f4ecd8'); R(6, ch - 3, 10, 3, '#d8ccb8'); R(3, ch - 22, 16, 2, '#e8303a'); R(5, ch - 31, 12, 9, '#f4ecd8'); R(9, ch - 28, 4, 6, '#7a2f2f'); PG([[1, ch - 31], [11, ch - 40], [21, ch - 31]], '#e8303a'); PG([[4, ch - 31], [11, ch - 37], [18, ch - 31]], GOLD); R(10, ch - 42, 2, 3, GOLD); P(1, ch - 32, GOLD); P(20, ch - 32, GOLD); for (const x of [5, 15]) P(x, ch - 23, '#ffd23a'); }),
    cu(1.2, 28, 52, (w, ch) => { const go = '#e8b84a', gl = lt(go, .35), gd = dk(go, .2); R(1, ch - 6, 26, 6, '#f4ecd8'); R(3, ch - 10, 22, 4, gl); for (let j = 0; j < 22; j++) { const hw = 11 - j * .42; R(14 - hw, ch - 11 - j, hw * 2, 1, j % 5 === 4 ? gd : go); } R(12, ch - 44, 4, 12, go); R(13, ch - 51, 2, 8, gl); P(13, ch - 52, '#fff'); R(5, ch - 10, 1, 4, gd); }));
  /* ---- El Cairo: una esfinge y un obelisco ---- */
  push(2, cu(1.6, 42, 28, (w, ch) => { const sa = '#d9b070', d = dk(sa, .18), l = lt(sa, .25); R(0, ch - 4, 42, 4, d); R(6, ch - 13, 30, 9, sa); R(28, ch - 8, 13, 4, sa); R(28, ch - 8, 13, 1, l); EB(2, ch - 16, 10, 10, sa); R(22, ch - 26, 10, 16, sa); PG([[19, ch - 12], [22, ch - 27], [32, ch - 27], [35, ch - 12]], d); R(24, ch - 23, 7, 9, sa); P(26, ch - 20, INK); P(29, ch - 20, INK); R(26, ch - 16, 3, 1, d); for (let j = 13; j < 26; j += 3) { P(21, ch - j, l); P(33, ch - j, l); } R(6, ch - 13, 16, 1, l); }, [[4, 22, 14]]),
    cu(1.2, 14, 56, (w, ch) => { const ob = '#e0b878'; ped(3, 8, 8, ch, '#c8a868'); PG([[4, ch - 10], [5, ch - 50], [7, ch - 55], [9, ch - 50], [10, ch - 10]], ob); R(5, ch - 50, 1, 40, lt(ob, .3)); for (let j = 14; j < 48; j += 4) { P(6 + (j >> 2) % 2, ch - j, dk(ob, .4)); if (j % 8 === 2) R(6, ch - j - 2, 2, 1, dk(ob, .4)); } P(7, ch - 55, GOLD); }));
  /* ---- Ciudad de México: papel picado y un nopal ---- */
  push(5, cu(1.8, 48, 42, (w, ch) => { for (const x of [2, 45]) R(x, ch - 40, 1, 40, '#8a5a3c'); for (let i = 0; i < 7; i++) { const x = 4 + i * 6, y = ch - 39 + rd(sin(i / 6 * PI) * 4), c = ['#e8303a', '#ffd23a', '#3fae6a', '#ff8fc0', '#3f8ad0', '#ff9a2a', '#c08aff'][i]; R(x, y, 5, 7, c); P(x + 1, y + 2, '#fff'); P(x + 3, y + 2, '#fff'); P(x + 2, y + 4, '#fff'); P(x, y + 7, c); P(x + 2, y + 7, c); P(x + 4, y + 7, c); } for (let x = 3; x < 45; x++) P(x, ch - 40 + rd(sin((x - 3) / 42 * PI) * 4), '#5a4a52'); }),
    cu(1.4, 24, 36, (w, ch) => { const gn = '#4f9a52', gd = dk(gn, .2); EB(8, ch - 18, 9, 18, gn); EB(1, ch - 26, 9, 13, gn); EB(14, ch - 30, 9, 15, gn); EB(8, ch - 35, 8, 12, gn); for (const [x, y] of [[11, 10], [4, 20], [17, 22], [11, 30], [13, 15], [6, 23], [19, 27]]) P(x, ch - y, gd); for (const [x, y] of [[3, 27], [8, 36], [20, 31], [16, 29]]) EB(x, ch - y, 3, 3, '#e8306a'); R(6, ch - 2, 13, 2, '#b8884a'); }));
  /* ---- Lisboa: el gallo de colores y un banco de azulejos ---- */
  push(7, cu(1.4, 22, 36, (w, ch) => { ped(5, 12, 8, ch, '#d8d0c0'); const k = '#2b2440'; EB(6, ch - 24, 11, 14, k); R(10, ch - 12, 2, 4, '#ffd23a'); R(13, ch - 12, 2, 4, '#ffd23a'); R(13, ch - 30, 4, 9, k); EB(12, ch - 34, 6, 6, k); R(13, ch - 36, 4, 2, '#e8303a'); P(18, ch - 31, '#ffd23a'); P(15, ch - 32, '#fff'); PG([[7, ch - 22], [1, ch - 32], [5, ch - 30], [3, ch - 36], [9, ch - 26]], k); for (const [x, y, c] of [[9, 20, '#e8303a'], [12, 17, '#ffd23a'], [8, 16, '#3f8ad0'], [13, 22, '#3fae6a'], [10, 14, '#fff'], [3, 31, '#e8303a'], [5, 33, '#ffd23a']]) P(x, ch - y, c); EB(9, ch - 22, 3, 3, '#e8303a'); }),
    cu(1.4, 38, 18, (w, ch) => { R(0, ch - 16, 38, 10, '#f4f0e4'); for (let x = 1; x < 37; x += 4) for (let y = 0; y < 2; y++) { R(x, ch - 15 + y * 4, 3, 3, (x / 4 + y | 0) % 2 ? '#3f6fc0' : '#f4f0e4'); P(x + 1, ch - 14 + y * 4, (x / 4 + y | 0) % 2 ? '#f4f0e4' : '#3f6fc0'); } R(0, ch - 17, 38, 1, '#e9c46a'); R(0, ch - 6, 38, 2, '#e8dcc8'); R(2, ch - 4, 3, 4, '#c8b8a0'); R(33, ch - 4, 3, 4, '#c8b8a0'); }, [[0, 38, 17]]));
  /* ---- Moscú: muñecas en fila y un samovar ---- */
  push(12, cu(1.6, 38, 32, (w, ch) => { for (const [x, sc, c] of [[1, 1, '#e8303a'], [15, .78, '#3f8ad0'], [27, .6, '#3fae6a']]) { const ww = rd(13 * sc), hh = rd(30 * sc); EB(x, ch - rd(hh * .62), ww, rd(hh * .62), c); EB(x + rd(ww * .15), ch - hh, rd(ww * .7), rd(hh * .5), c); EB(x + rd(ww * .27), ch - hh + rd(hh * .1), rd(ww * .46), rd(hh * .26), '#fbe0c8'); P(x + rd(ww * .4), ch - hh + rd(hh * .2), INK); P(x + rd(ww * .6), ch - hh + rd(hh * .2), INK); EB(x + rd(ww * .3), ch - rd(hh * .42), rd(ww * .4), rd(hh * .22), '#ffd23a'); P(x + rd(ww * .5), ch - rd(hh * .34), '#e8303a'); R(x + 1, ch - 2, ww - 2, 2, dk(c, .25)); } }, [[2, 13, 30]]),
    cu(1.2, 18, 30, (w, ch) => { const go = '#d8a83a', gl = lt(go, .4), gd = dk(go, .25); R(5, ch - 3, 8, 3, gd); EB(3, ch - 20, 12, 18, go); R(4, ch - 20, 1, 12, gl); R(6, ch - 22, 6, 3, gd); EB(6, ch - 28, 6, 7, '#fbfbff'); P(8, ch - 26, '#3f66c4'); P(10, ch - 25, '#3f66c4'); R(0, ch - 16, 3, 1, gd); R(0, ch - 16, 1, 5, gd); R(15, ch - 16, 3, 1, gd); R(17, ch - 16, 1, 5, gd); R(14, ch - 9, 4, 1, gd); P(17, ch - 8, gd); }));
  /* ---- Miami: flamencos de jardín y cartel de neón ---- */
  push(15, cu(1.8, 26, 30, (w, ch) => { for (const [x, f] of [[3, 1], [15, -1]]) { const c = '#ff8fb8', cx = x + 4; R(cx, ch - 12, 1, 12, '#3a3348'); EB(cx - 4, ch - 19, 9, 8, c); L(cx + f * 3, ch - 16, cx + f * 4, ch - 25, c, 2); EB(cx + f * 3 - 1, ch - 29, 4, 4, c); R(cx + f * 5 - (f < 0 ? 1 : 0), ch - 27, 2, 1, '#2b2440'); P(cx + f * 3, ch - 28, INK); P(cx - 2, ch - 16, '#ffc0d8'); } for (let x = 0; x < 26; x += 2) R(x, ch - 2 - (x % 4 ? 1 : 0), 1, 2 + (x % 4 ? 1 : 0), '#5aa85a'); }),
    cu(1.3, 18, 46, (w, ch) => { R(8, ch - 26, 2, 26, '#c8ccd8'); R(6, ch - 2, 6, 2, '#8a8aa0'); R(1, ch - 44, 16, 19, '#2b2440'); R(1, ch - 44, 16, 1, '#ff5ac8'); R(1, ch - 26, 16, 1, '#59e0ff'); R(1, ch - 44, 1, 19, '#ff5ac8'); R(16, ch - 44, 1, 19, '#59e0ff'); const y0 = ch - 42; 'OCEAN'.split('').forEach((c2, i) => { if (i < 3) txt(c2, 3 + i * 4, y0, '#ff8fe0'); else txt(c2, 5 + (i - 3) * 4, y0 + 7, '#7df0ff'); }); EB(6, ch - 30, 6, 3, '#ffe94d'); }));
  /* ---- Seúl: tótems de madera y pagoda de piedra ---- */
  push(33, cu(1.5, 22, 46, (w, ch) => { for (const [x, hh, c] of [[2, 42, '#8a5a3c'], [12, 36, '#a06a44']]) { R(x, ch - hh, 8, hh, c); R(x, ch - hh, 1, hh, lt(c, .25)); R(x - 1, ch - hh - 2, 10, 3, dk(c, .25)); R(x + 1, ch - hh + 4, 2, 2, '#fff'); R(x + 5, ch - hh + 4, 2, 2, '#fff'); P(x + 2, ch - hh + 5, INK); P(x + 5, ch - hh + 5, INK); R(x + 3, ch - hh + 7, 2, 4, dk(c, .3)); R(x + 1, ch - hh + 13, 6, 2, '#e8303a'); for (let j = 18; j < hh - 2; j += 4) P(x + 4, ch - hh + j, '#2b2440'); } }),
    cu(1.3, 22, 42, (w, ch) => { const st = '#b8b4ac', d = dk(st, .2); R(2, ch - 4, 18, 4, d); for (let i = 0; i < 4; i++) { const ww = 14 - i * 3, y = ch - 4 - (i + 1) * 8; R(11 - ww / 2, y + 3, ww, 5, st); PG([[11 - ww / 2 - 3, y + 3], [11 - ww / 2, y], [11 + ww / 2, y], [11 + ww / 2 + 3, y + 3]], d); } R(10, ch - 42, 2, 6, st); P(10, ch - 42, GOLD); }));
  /* ---- Mumbai: elefante pintado y arco de flores ---- */
  push(42, cu(1.5, 32, 30, (w, ch) => { const g1 = '#9a9aa8', gd = dk(g1, .2); ped(3, 26, 6, ch, '#d8c8a8'); EB(5, ch - 24, 18, 14, g1); R(7, ch - 12, 4, 6, g1); R(17, ch - 12, 4, 6, g1); EB(19, ch - 27, 10, 11, g1); EB(18, ch - 26, 5, 8, gd); L(27, ch - 19, 29, ch - 9, g1, 2); P(25, ch - 23, INK); R(27, ch - 17, 2, 1, '#fff'); R(8, ch - 24, 12, 7, '#e8303a'); R(8, ch - 24, 12, 1, GOLD); R(8, ch - 18, 12, 1, GOLD); for (let x = 9; x < 19; x += 3) P(x, ch - 21, '#ffd23a'); R(21, ch - 28, 6, 2, GOLD); L(5, ch - 20, 3, ch - 14, g1); }, [[7, 21, 25]]),
    cu(1.3, 42, 46, (w, ch) => { for (const x of [2, 38]) { R(x, ch - 40, 2, 40, '#8a5a3c'); } for (let x = 2; x < 40; x++) { const y = ch - 42 + rd(sin((x - 2) / 38 * PI) * 6); R(x, y, 1, 3, x % 2 ? '#ff9a2a' : '#ffd23a'); } for (const x of [2, 39]) for (let j = 0; j < 38; j += 2) P(x + (j % 4 ? 0 : 1) - (x > 20 ? 1 : 0), ch - 40 + j, j % 4 ? '#ff9a2a' : '#ffd23a'); for (let i = 0; i < 5; i++) { const x = 8 + i * 6; for (let j = 0; j < 6 + (i % 2) * 3; j++) P(x, ch - 34 + j, j % 2 ? '#ff9a2a' : '#ffd23a'); EB(x - 1, ch - 28 + (i % 2) * 3, 3, 3, '#e8306a'); } }));

  /* ================= cuarta tanda: las que faltaban ================= */
  /* ---- La Habana: tumbadoras y mesa de dominó ---- */
  push(23, cu(1.6, 28, 24, (w, ch) => { for (const [x, hh, c] of [[1, 20, '#b8553a'], [10, 23, '#d8a04a'], [19, 19, '#8a3a2a']]) { PG([[x + 1, ch], [x, ch - hh + 6], [x + 1, ch - hh], [x + 7, ch - hh], [x + 8, ch - hh + 6], [x + 7, ch]], c); R(x + 1, ch - hh, 6, 2, '#f4ecd8'); R(x, ch - hh + 6, 8, 1, '#c8ccd8'); R(x + 1, ch - 5, 6, 1, '#c8ccd8'); R(x + 2, ch - hh + 3, 1, hh - 4, lt(c, .3)); } }, [[1, 27, 21]]),
    cu(1.3, 28, 18, (w, ch) => { R(2, ch - 11, 24, 2, '#8a5a3c'); R(2, ch - 11, 24, 1, '#b8854a'); R(4, ch - 9, 2, 9, '#6a4028'); R(22, ch - 9, 2, 9, '#6a4028'); for (const [x, y] of [[6, 13], [11, 13], [16, 13], [20, 13]]) { R(x, ch - y, 4, 2, '#fbfbff'); P(x + 1, ch - y, INK); P(x + 2, ch - y + 1, INK); } R(0, ch - 8, 3, 8, '#3f8a9a'); R(25, ch - 8, 3, 8, '#e8a03a'); R(0, ch - 14, 1, 6, '#3f8a9a'); R(27, ch - 14, 1, 6, '#e8a03a'); }));
  /* ---- Hawái: canoa con flotador y cartel de bienvenida ---- */
  push(38, cu(1.6, 48, 20, (w, ch) => { const wd = '#8a5a3c'; PG([[0, ch - 12], [6, ch - 5], [40, ch - 5], [47, ch - 13], [42, ch - 10], [6, ch - 10]], wd); R(6, ch - 10, 36, 1, lt(wd, .3)); R(8, ch - 5, 32, 1, dk(wd, .3)); for (const x of [14, 30]) R(x, ch - 15, 1, 6, '#c9a070'); R(10, ch - 16, 26, 2, '#c9a070'); for (const x of [10, 34]) R(x, ch - 4, 2, 4, '#6a4028'); R(4, ch - 12, 3, 1, '#e8303a'); R(40, ch - 13, 3, 1, '#ffd23a'); }, [[6, 42, 11]]),
    cu(1.3, 34, 36, (w, ch) => { for (const x of [5, 27]) R(x, ch - 22, 2, 22, '#8a5a3c'); R(1, ch - 34, 32, 14, '#c9a070'); R(1, ch - 34, 32, 1, '#e8c890'); R(1, ch - 21, 32, 1, '#8a5a3c'); txt('ALOHA', 17, ch - 30, '#7a2f3f', 1, .5); for (const [x, c] of [[3, '#ff5a9a'], [29, '#ffd23a']]) { EB(x - 1, ch - 26, 4, 4, c); P(x, ch - 25, '#fff'); } for (let x = 0; x < 34; x += 3) R(x, ch - 36, 2, 3, x % 2 ? '#3f9a52' : '#5ab86a'); }));
  /* ---- Santorini: capillita de cúpula azul y arco de campanas ---- */
  push(4, cu(1.6, 30, 42, (w, ch) => { const wh = '#fbfaf4', bl = '#2f6fd0'; R(3, ch - 22, 24, 22, wh); R(3, ch - 22, 1, 22, '#fff'); R(26, ch - 22, 1, 22, '#d8d4c8'); EB(6, ch - 36, 18, 28, (i, j) => j > 13 ? null : bl); R(6, ch - 23, 18, 2, wh); R(14, ch - 41, 2, 6, wh); R(12, ch - 39, 6, 2, wh); EB(12, ch - 14, 6, 8, bl); R(12, ch - 10, 6, 10, bl); P(13, ch - 6, GOLD); EB(8, ch - 33, 5, 4, lt(bl, .3)); }, [[4, 26, 23]]),
    cu(1.3, 28, 46, (w, ch) => { const wh = '#fbfaf4', d = '#d8d4c8'; R(2, ch - 30, 6, 30, wh); R(20, ch - 30, 6, 30, wh); R(2, ch - 36, 24, 8, wh); hole(() => { EB(9, ch - 34, 10, 8, '#000'); R(9, ch - 30, 10, 2, '#000'); }); R(8, ch - 44, 12, 9, wh); hole(() => EB(11, ch - 42, 6, 7, '#000')); R(13, ch - 46, 2, 3, wh); R(11, ch - 45, 6, 1, wh); for (const [x, y] of [[13, 29], [13, 39]]) { R(x, ch - y - 3, 2, 3, '#c9a04a'); R(x - 1, ch - y, 4, 1, '#c9a04a'); } R(7, ch - 30, 1, 30, d); R(25, ch - 30, 1, 30, d); R(2, ch - 2, 6, 2, '#2f6fd0'); R(20, ch - 2, 6, 2, '#2f6fd0'); }));
  /* ---- Toronto: sombrilla rosa de la playa Sugar Beach y hombrecito de piedras ---- */
  push(19, cu(1.6, 36, 30, (w, ch) => { const r = '#ff7ab0', d = '#d8508c', wh = '#fbfbff'; R(17, ch - 26, 2, 26, wh); PG([[2, ch - 20], [8, ch - 26], [18, ch - 29], [28, ch - 26], [34, ch - 20]], r); PG([[12, ch - 20], [15, ch - 28], [21, ch - 28], [24, ch - 20]], lt(r, .35)); R(2, ch - 20, 33, 2, d); R(17, ch - 30, 2, 2, d); R(21, ch - 7, 12, 2, wh); L(31, ch - 7, 34, ch - 14, wh, 2); R(22, ch - 5, 2, 5, '#c8ccd8'); R(31, ch - 5, 2, 5, '#c8ccd8'); R(3, ch - 6, 10, 6, '#c9a070'); R(3, ch - 6, 10, 1, '#e8c890'); }),
    cu(1.4, 24, 30, (w, ch) => { const st = '#a8a4a0', d = dk(st, .2), l = lt(st, .25); R(4, ch - 10, 5, 10, st); R(15, ch - 10, 5, 10, st); R(3, ch - 14, 18, 4, d); R(7, ch - 20, 10, 6, st); R(1, ch - 24, 22, 4, d); R(9, ch - 29, 6, 5, st); for (const [x, y, ww] of [[4, 10, 5], [15, 10, 5], [7, 20, 10], [9, 29, 6]]) R(x, ch - y, ww, 1, l); }, [[1, 23, 24]]));
  /* ---- Ciudad del Cabo: pingüinos en la roca y marco amarillo ---- */
  push(10, cu(1.6, 36, 22, (w, ch) => { const rk = '#8a8a98'; EB(0, ch - 10, 36, 16, (i, j) => j > 9 ? null : rk); R(4, ch - 9, 12, 1, lt(rk, .3)); for (const [x, f] of [[6, 1], [16, -1], [25, 1]]) { EB(x, ch - 20, 6, 11, '#2b2440'); EB(x + 1, ch - 17, 4, 8, '#fbfbff'); R(x + (f > 0 ? 5 : -1), ch - 18, 2, 1, '#ff9a2a'); P(x + (f > 0 ? 4 : 1), ch - 19, '#fff'); R(x + 1, ch - 10, 2, 1, '#ff9a2a'); R(x + 3, ch - 10, 2, 1, '#ff9a2a'); } }, [[2, 34, 9]]),
    cu(1.3, 36, 36, (w, ch) => { const y = '#ffd23a', d = dk(y, .22); R(2, ch - 32, 32, 28, y); hole(() => R(6, ch - 28, 24, 20, '#000')); R(2, ch - 32, 32, 1, lt(y, .4)); R(6, ch - 9, 24, 1, d); R(33, ch - 32, 1, 28, d); R(5, ch - 4, 3, 4, d); R(28, ch - 4, 3, 4, d); PG([[8, ch - 9], [12, ch - 18], [24, ch - 18], [28, ch - 9]], '#5a7a8a80'); }));
  /* ---- Cuzco: cruz andina y toritos de barro ---- */
  push(41, cu(1.4, 26, 28, (w, ch) => { const st = '#b8a888', d = dk(st, .22), l = lt(st, .25); R(0, ch - 3, 26, 3, d); for (const [x, y, ww, hh] of [[9, 26, 8, 23], [5, 22, 16, 15], [1, 18, 24, 7]]) { R(x, ch - y, ww, hh, st); R(x, ch - y, ww, 1, l); } EB(10, ch - 17, 6, 6, d); for (const [x, y] of [[3, 16], [21, 16], [7, 20], [17, 20], [11, 24]]) P(x, ch - y, d); }, [[9, 17, 26]]),
    cu(1.3, 28, 20, (w, ch) => { for (const [x, c] of [[1, '#b8553a'], [15, '#8a3a2a']]) { EB(x, ch - 13, 11, 9, c); R(x + 1, ch - 5, 2, 5, c); R(x + 7, ch - 5, 2, 5, c); EB(x + 7, ch - 17, 5, 6, c); P(x + 7, ch - 18, '#f4ecd8'); P(x + 11, ch - 18, '#f4ecd8'); P(x + 10, ch - 15, INK); for (const [dx, dy, cc] of [[2, 11, '#fff'], [5, 10, '#ffd23a'], [3, 8, '#3fae6a'], [6, 12, '#fff']]) P(x + dx, ch - dy, cc); R(x + 3, ch - 14, 3, 1, '#ffd23a'); } }));
  /* ---- Córdoba: un mate gigante y cruz jesuita ---- */
  push(13, cu(1.6, 20, 34, (w, ch) => { const m = '#8a5a3c', l = lt(m, .25); ped(3, 14, 5, ch, '#c8c0b0'); EB(3, ch - 24, 14, 18, m); R(5, ch - 24, 10, 3, '#c8ccd8'); R(5, ch - 24, 10, 1, '#eef0f6'); R(5, ch - 22, 1, 12, l); EB(6, ch - 25, 8, 3, '#5a8a3a'); L(12, ch - 24, 17, ch - 33, '#c8ccd8', 2); P(17, ch - 33, '#eef0f6'); R(5, ch - 9, 10, 1, '#c8ccd8'); }, [[4, 16, 25]]),
    cu(1.2, 16, 42, (w, ch) => { const st = '#d8c8a8', d = dk(st, .2); ped(3, 10, 10, ch, st); R(7, ch - 40, 3, 30, st); R(2, ch - 32, 13, 3, st); R(7, ch - 40, 1, 30, lt(st, .3)); R(9, ch - 40, 1, 30, d); P(8, ch - 31, d); R(6, ch - 41, 5, 1, d); R(1, ch - 33, 1, 5, d); R(15, ch - 33, 1, 5, d); }));
  /* ---- Dallas: toro de cuernos largos y bomba de petróleo ---- */
  push(31, cu(1.5, 42, 28, (w, ch) => { const br = '#6f4e3c', l = lt(br, .25); ped(4, 34, 5, ch, '#b8b0a4'); R(9, ch - 18, 20, 9, br); R(9, ch - 18, 20, 1, l); for (const x of [10, 14, 23, 27]) R(x, ch - 10, 2, 5, br); EB(27, ch - 23, 9, 10, br); R(33, ch - 17, 4, 4, br); P(36, ch - 15, INK); P(31, ch - 20, INK); L(29, ch - 22, 21, ch - 27, '#f4ecd8', 2); L(34, ch - 22, 41, ch - 27, '#f4ecd8', 2); L(9, ch - 16, 6, ch - 10, br); }, [[9, 29, 19]]),
    cu(1.3, 42, 38, (w, ch) => { const k = '#3a3a5a', r = '#c8303a'; R(2, ch - 3, 38, 3, '#6a6a80'); PG([[14, ch - 3], [19, ch - 26], [22, ch - 26], [27, ch - 3], [24, ch - 3], [20, ch - 20], [17, ch - 3]], k); L(6, ch - 22, 36, ch - 30, r, 3); PG([[2, ch - 28], [8, ch - 24], [8, ch - 14], [3, ch - 16]], r); R(5, ch - 16, 1, 13, '#8a8a98'); R(33, ch - 30, 6, 8, k); EB(30, ch - 14, 9, 9, k); P(34, ch - 10, '#8a8a98'); L(36, ch - 22, 35, ch - 12, k); }));
  /* ---- Auckland: portal tallado y helecho en espiral ---- */
  push(35, cu(1.5, 38, 52, (w, ch) => { const r = '#a83a2a', d = dk(r, .25), l = lt(r, .25); for (const x of [3, 29]) { R(x, ch - 40, 6, 40, r); R(x, ch - 40, 1, 40, l); for (let j = 4; j < 38; j += 6) { EB(x + 1, ch - j - 4, 4, 4, d); P(x + 2, ch - j - 3, '#bfe3ff'); } } PG([[0, ch - 40], [19, ch - 50], [38, ch - 40], [38, ch - 36], [19, ch - 45], [0, ch - 36]], r); L(0, ch - 40, 19, ch - 50, l); for (let x = 4; x < 36; x += 5) P(x, ch - 39 - rd((1 - abs(x - 19) / 19) * 8), d); EB(16, ch - 52, 6, 7, r); P(17, ch - 50, '#bfe3ff'); P(20, ch - 50, '#bfe3ff'); }),
    cu(1.3, 20, 36, (w, ch) => { const gn = '#3f8a4a', l = '#6ab86a'; R(9, ch - 16, 2, 16, gn); for (let a = 0; a < 26; a++) { const an = a * .42, rr = 9 - a * .3; P(10 + cos(an) * rr, ch - 24 + sin(an) * rr, a % 3 ? gn : l); P(10 + cos(an) * rr + 1, ch - 24 + sin(an) * rr, gn); } for (let j = 2; j < 14; j += 3) { L(9, ch - j, 5, ch - j - 3, l); L(11, ch - j, 15, ch - j - 3, l); } }));
  /* ---- Bergen: un trol y secadero de pescado ---- */
  push(22, { uni: 1, ...cu(1.4, 32, 40, (w, h0) => { const ch = 38, v = '#8cab5e', vd = '#64803f', pe = '#a85a2a', ro = '#8a3f4a', X = (q, m) => m ? 28 - q : q; // troll de cuento, con contorno y pocos colores como los NPC
    g.drawImage(S(30, 38, () => {
      L(6, ch - 6, 1, ch - 9, vd, 2); R(0, ch - 12, 2, 4, pe); // cola
      for (const x of [8, 16]) R(x, ch - 6, 5, 6, vd);
      EB(6, ch - 19, 17, 15, ro); R(7, ch - 10, 15, 2, '#4a3a3a'); R(13, ch - 10, 3, 2, GOLD);
      for (const m of [0, 1]) { for (const [q, j, n] of [[0, 27, 2], [1, 27, 3], [2, 26, 4], [3, 26, 5], [4, 25, 5]]) R(X(q, m), ch - j, 1, n, v); R(m ? 22 : 4, ch - 17, 3, 11, v); } // orejas y brazos
      EB(5, ch - 32, 19, 17, v); R(9, ch - 17, 11, 1, vd);
      R(6, ch - 32, 17, 4, pe); for (const [q, n] of [[5, 2], [7, 4], [10, 3], [13, 6], [16, 4], [19, 5], [22, 2]]) R(q, ch - 32 - n, 2, n + 3, pe); // pelo
      for (const x of [8, 18]) { R(x, ch - 27, 3, 3, '#fff'); R(x + 1, ch - 26, 1, 2, INK); }
      EB(10, ch - 27, 9, 9, '#d08a5a'); R(12, ch - 26, 2, 2, '#f0b888'); R(9, ch - 18, 11, 1, INK); P(10, ch - 19, '#fff'); P(18, ch - 19, '#fff'); // narizota y colmillos
    }), 0, h0 - 40); }) },
    cu(1.5, 38, 36, (w, ch) => { const wd = '#8a6a4a'; for (const x of [3, 18, 33]) R(x, ch - 34, 2, 34, wd); for (const y of [34, 22]) { R(0, ch - y, 38, 2, wd); for (let x = 5; x < 34; x += 4) if (x !== 17) { R(x, ch - y + 2, 2, 7, x % 8 ? '#e8dcc0' : '#d8c8a8'); P(x, ch - y + 9, '#c8b890'); } } }, [[0, 38, 34]]));
  /* ---- Tallin: pozo con techito y estandarte ---- */
  push(47, cu(1.5, 24, 34, (w, ch) => { const st = '#a8a098', d = dk(st, .22); R(4, ch - 10, 16, 10, st); for (let x = 4; x < 20; x += 5) R(x, ch - 10, 1, 10, d); R(3, ch - 11, 18, 2, lt(st, .25)); for (const x of [5, 18]) R(x, ch - 26, 1, 16, '#6a4a3a'); PG([[2, ch - 26], [12, ch - 34], [22, ch - 26]], '#b8553a'); R(2, ch - 26, 20, 1, '#8a3a2a'); R(6, ch - 22, 12, 1, '#6a4a3a'); R(12, ch - 21, 1, 7, '#c9c4b0'); R(10, ch - 15, 5, 4, '#6a4a3a'); }, [[3, 21, 12]]),
    cu(1.2, 14, 48, (w, ch) => { R(3, ch - 46, 1, 46, '#6a4a3a'); R(2, ch - 2, 3, 2, '#3a3348'); P(3, ch - 47, GOLD); PG([[4, ch - 44], [13, ch - 44], [13, ch - 24], [8, ch - 28], [4, ch - 24]], '#4891d9'); R(4, ch - 38, 9, 5, '#2b2440'); R(4, ch - 33, 9, 5, '#fbfbff'); R(4, ch - 44, 9, 1, GOLD); }));
})();
