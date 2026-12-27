'use strict';
/* ============ Los Ángeles: del cerro al mar ============
   Fondo (cerro con el cartel y casas, centro, muelle), la cuadra del teatro (trepable) con las estrellas en la vereda
   y las dos tiendas caras, y la actriz que saluda. Todo lo del fondo va sin contorno y con colores apagados. */
{
  const LA = 39, OSC = '#4a2a5a', MURO = '#f4dcd4', MURO2 = '#d8aab4', LUZ = '#ffd98a', AGUA = '#7ad0d8', ORO = '#e8b84a';

  /* ---- fondo lejano ---- */
  // loma redonda centrada en c que cierra con la vuelta de la tira; onda = rugosidad que también cierra
  const pico = (x, c, an, al, w) => { let d = abs(x - c) % w; d = min(d, w - d); const u = max(0, 1 - d / an); return al * u * u * (3 - 2 * u); };
  const onda = (x, w, k, ph, a) => sin(x / w * 2 * PI * k + ph) * a;
  const lomas = (w, by, f, c, luz) => { for (let x = 0; x < w; x++) { const v = rd(f(x)); R(x, by - v, 1, v + 12, c); if (f(x + 3) - f(x - 3) > 1) R(x, by - v, 1, 2, luz); } };
  const cartel = (cx, by, f) => { // cada letra clavada en la ladera, con sus postes
    const s = 'HOLLYWOOD'; let x = rd(cx - tw(s, 2) / 2 - 4);
    [...s].forEach((q, i) => { const n = tw(q, 2), v = rd(f(cx) - 27 + (f(x + n / 2) - f(cx)) * .22) + [0, 1, 0, -1, 0, 1, 0, 0, -1][i], y = by - v - 10; R(x + 1, y + 10, 1, 4, '#3c2250'); R(x + n - 2, y + 10, 1, 4, '#3c2250'); txt(q, x + 1, y + 1, '#4a2858', 2); txt(q, x, y, '#fff6ee', 2); x += n + 3; });
  };
  const antena = (x, y, h) => { L(x - 3, y, x, y - h, OSC); L(x + 3, y, x, y - h, OSC); for (let j = 3; j < h; j += 4) R(x - 1, y - j, 3, 1, OSC); P(x, y - h - 1, '#ff6a5a'); };
  const casa = (x, y, k) => { // y = pie de la casa. 0: sobre pilotes; 1: dos pisos con pileta; 2: de tejas con torre
    x = rd(x); y = rd(y);
    if (k === 0) { R(x + 2, y - 4, 1, 6, OSC); R(x + 8, y - 4, 1, 7, OSC); R(x + 14, y - 4, 1, 5, OSC); R(x, y - 5, 17, 2, MURO2); R(x + 1, y - 10, 15, 5, LUZ); for (let i = 4; i < 16; i += 4) R(x + i, y - 10, 1, 5, MURO2); R(x - 1, y - 12, 20, 2, MURO); }
    else if (k === 1) { R(x, y - 6, 20, 6, MURO); R(x + 2, y - 5, 8, 4, LUZ); R(x + 5, y - 5, 1, 4, MURO2); R(x + 15, y - 4, 3, 4, OSC); R(x + 6, y - 13, 12, 6, MURO2); R(x + 7, y - 12, 10, 4, LUZ); R(x + 11, y - 12, 1, 4, MURO2); R(x + 5, y - 14, 15, 2, MURO); R(x - 1, y - 7, 22, 1, MURO); R(x - 9, y - 1, 9, 2, AGUA); R(x - 9, y - 1, 9, 1, '#c8f4f0'); }
    else { R(x, y - 8, 16, 8, MURO); PG([[x - 2, y - 7], [x + 2, y - 11], [x + 15, y - 11], [x + 18, y - 7]], '#c8685a'); R(x + 12, y - 15, 6, 15, MURO); PG([[x + 11, y - 14], [x + 15, y - 18], [x + 19, y - 14]], '#c8685a'); for (const i of [2, 6]) R(x + i, y - 6, 3, 5, LUZ); R(x + 14, y - 11, 2, 3, LUZ); }
  };
  const cupula = (x, y, r, h) => { // media esfera de cobre sobre su tambor; y = donde apoya
    for (let j = 0; j < h; j++) { const n = rd(r * Math.sqrt(1 - (j / h) ** 2)); R(x - n, y - j - 1, n * 2 + 1, 1, '#5f8f86'); R(x - n, y - j - 1, max(1, n * .7), 1, '#86b4a4'); R(x + n - fl(n / 3), y - j - 1, fl(n / 3) + 1, 1, '#48706e'); }
  };
  const observatorio = (o, y) => { // terraza, dos alas bajas con su cupulita y la rotonda grande al medio
    R(o - 19, y - 1, 39, 5, '#a87890'); R(o - 19, y - 2, 39, 1, MURO); for (let i = -17; i < 19; i += 4) R(o + i, y, 1, 4, '#8a5a7c');
    R(o - 15, y - 8, 31, 6, MURO); R(o - 15, y - 8, 31, 1, '#fff6ee'); R(o + 11, y - 7, 5, 5, MURO2); for (const i of [-10, -7, 7, 10]) R(o + i, y - 6, 1, 3, LUZ);
    for (const d of [-13, 13]) { R(o + d - 2, y - 11, 5, 9, MURO); R(o + d + 2, y - 11, 1, 9, MURO2); cupula(o + d, y - 11, 2, 3); }
    R(o - 5, y - 13, 11, 11, MURO); R(o + 4, y - 13, 2, 11, MURO2); R(o - 6, y - 13, 13, 1, '#fff6ee'); R(o - 1, y - 6, 3, 4, OSC); for (const i of [-3, 0, 3]) R(o + i, y - 11, 1, 3, LUZ);
    cupula(o, y - 13, 5, 6); R(o + 1, y - 18, 1, 4, '#2f4a50'); R(o, y - 20, 1, 1, MURO);
  };
  const centro = (q, by, c0) => { [38, 50, 43, 60, 46, 79, 52, 65].forEach((h, i) => { const n = [11, 12, 10, 14, 11, 17, 12, 13][i], c = mix(c0, '#f07a8a', .18 + [0, .12, .05][i % 3]); R(q, by - h, n, h + 10, c); R(q, by - h, 1, h + 10, lt(c, .14)); if (i === 5) { EB(q, by - h - 7, n, 14, c); R(q, by - h - 1, n, 1, LUZ); } else if (i % 4 === 3) R(q + n / 2, by - h - 8, 1, 8, c); for (let j = by - h + 4; j < by - 34; j += 5) for (let k = q + 2; k < q + n - 2; k += 3) if ((k * 7 + j * 3) % 5 < 2) P(k, j, LUZ); q += n + 1; }); };
  const MAR = 60, muelleX = w => rd(w * .675), RUEDA = [42, 70, 17]; // horizonte del mar; dónde empieza el muelle; rueda: x desde el muelle, altura del centro y radio
  TH[LA].far = (w, h, a, b, c) => {
    const by = h - 6, e = min(1, w / 580), mar = mix('#5a78b8', a, .35), cerro = mix(a, b, .42);
    const f0 = x => 24 + pico(x, w * .2, 150 * e, 86, w) + pico(x, w * .5, 70 * e, 46, w) + onda(x, w, 13, 1, 2), f1 = x => 32 + pico(x, w * .27, 150 * e, 68, w) + min(28, pico(x, w * .05, 66, 42, w)) + onda(x, w, 9, .5, 2) + onda(x, w, 17, 1, 1);
    R(0, by - MAR, w, MAR + 12, mar); R(0, by - MAR, w, 1, '#ffc8a8'); for (let i = 0; i < 70; i++) R((i * 47) % w, by - MAR + 3 + (i * 11) % 36, 3 + i % 6, 1, mix(mar, '#ffb8a0', .45));
    const p0 = muelleX(w), p1 = p0 + 146, py = by - 50, ma = '#5a3560'; for (let i = 0; i < 13; i++) R(p0 + 22 - (i * 5) % 7, by - MAR + 1 + i * 2, 14 - (i * 3) % 8, 1, '#ffe0a8'); // reflejo del sol
    lomas(w, by, f0, mix(a, '#f58a8c', .24), mix(a, '#ffb09a', .45)); centro(rd(w * .44), by, b); lomas(w, by, f1, cerro, mix(cerro, '#ff9a8a', .35));
    for (let i = 0; i < 24; i++) { const x = w * .15 + (i * 37) % (w * .3); if (f1(x) > 60) L(x, by - f1(x) + 9, x + (i % 2 ? 4 : -4), by - f1(x) + 20, mix(cerro, b, .4)); } // surcos
    antena(rd(w * .335), by - f1(w * .335) + 1, 16); cartel(w * .27, by, f1); observatorio(rd(w * .05), by - rd(f1(w * .05)) + 1);
    for (const [u, d, k] of [[.12, 20, 2], [.165, 34, 0], [.24, 47, 1], [.315, 46, 2], [.375, 22, 0], [.41, 34, 1]]) { const x = w * u; casa(x, by - f1(x + 8) + d, k); EB(x - 5, by - f1(x - 4) + d - 9, 3, 9, OSC); EB(x + 20, by - f1(x + 20) + d - 1, 6, 4, '#5e3468'); }
    R(p0, py, p1 - p0, 3, '#8a5a6a'); R(p0, py, p1 - p0, 1, '#e0a090'); for (let x = p0 + 2; x < p1; x += 7) { R(x, py + 3, 1, 20, ma); if (x + 6 < p1) L(x, py + 4, x + 6, py + 11, ma); } // muelle
    const rx = p0 + RUEDA[0], ry = by - RUEDA[1]; for (let i = 0; i < 72; i++) P(rx + cos(i * PI / 36) * RUEDA[2], ry + sin(i * PI / 36) * RUEDA[2], '#ffc0a8'); L(rx, ry, rx - 9, py, ma, 2); L(rx, ry, rx + 9, py, ma, 2); EB(rx - 2, ry - 2, 5, 5, LUZ);
    const riel = x => { const d = x - p0 - 66; return rd(py - 13 - (d < 30 ? 10 : 6) * sin(d / (d < 30 ? 9.5 : 7.6) - .6)); }; for (let x = p0 + 66; x < p0 + 122; x++) { const y = riel(x), y2 = riel(x + 1); if ((x - p0) % 5 === 0) R(x, y + 2, 1, py - y - 2, '#a86a80'); R(x, min(y, y2), 1, abs(y2 - y) + 2, '#e8c05a'); }
    for (const [d, k] of [[3, '#6ac0c8'], [13, '#e8828a']]) { R(p0 + d, py - 7, 9, 7, MURO); PG([[p0 + d - 1, py - 6], [p0 + d + 4, py - 12], [p0 + d + 10, py - 6]], k); R(p0 + d + 3, py - 4, 3, 4, LUZ); }
    for (const [x, n] of [[p0 - 20, 38], [p0 - 6, 42], [p0 + 156, 40]]) if (x + 16 < w) FAR.palm(x, by - 26, n, c);
  };
  { // la rueda gira despacio, junto con los reflectores de siempre. La base de la tira queda 16 px más arriba que la de lo animado
    const v0 = MU.vivo[LA]; MU.vivo[LA] = (x, by, n) => {
      const cx = x + muelleX(L_far.width) + RUEDA[0], cy = by - 16 - RUEDA[1], r = RUEDA[2]; if (cx > -30 && cx < W + 30) for (let i = 0; i < 12; i++) { const a = i * PI / 6 + t * .18, px = cx + cos(a) * r, py = cy + sin(a) * r; L(cx, cy, px, py, '#8a4a78'); R(px - 1, py - 1, 3, 3, ['#e8707a', '#e8c05a', '#6ac0c8'][i % 3]); }
      v0(x, by, n);
    };
  }

  /* ---- la cuadra del teatro ---- */
  const teatro = {
    n: 'Teatro Chino', w: 148, h: 122, fama: 1, p: [[2, 40, 28], [108, 146, 28], [0, 42, 50], [106, 148, 50], [28, 120, 76], [57, 91, 106]],
    d(w, h, Y) {
      const re = '#b8323a', br = '#3f7a6c', bl = '#6aa890', bd = '#2a544e', st = '#e8d0b0', sd = '#c0a088', cx = w / 2;
      for (const s of [0, 1]) { // alas con afiches, alero y torrecita
        const x = s ? w - 42 : 0, tx = x + 21; EM.muro(x, Y(48), 42, 48, st, 'grande', s + 3); R(x, Y(50), 42, 3, '#fbe8cc'); R(x, Y(47), 42, 1, '#00000030'); for (let i = 0; i < 4; i++) R(x + 5 + i * 9, Y(43), 5, 6, i % 2 ? '#d8685a' : br);
        R(x + 7, Y(24), 28, 20, ORO); R(x + 8, Y(23), 26, 18, s ? '#4a86b8' : '#d8685a');
        if (s) { PG([[x + 9, Y(8)], [x + 18, Y(19)], [x + 27, Y(8)]], '#2f5a7a'); EB(x + 24, Y(21), 6, 6, '#ffe9a8'); R(x + 8, Y(9), 26, 4, '#2a3a5a'); } else { EB(x + 15, Y(20), 12, 11, '#ffe0a8'); PG([[x + 15, Y(17)], [x + 16, Y(22)], [x + 20, Y(19)]], '#ffe0a8'); PG([[x + 22, Y(19)], [x + 26, Y(22)], [x + 27, Y(17)]], '#ffe0a8'); P(x + 18, Y(15), INK); P(x + 23, Y(15), INK); P(x + 20, Y(13), '#e8506a'); R(x + 8, Y(9), 26, 4, '#7a2a3a'); }
        PG([[x + 1, Y(26)], [x + 5, Y(30)], [x + 37, Y(30)], [x + 41, Y(26)]], br); R(x + 2, Y(28), 38, 1, bl); R(x + 1, Y(26), 40, 1, bd);
        PG([[tx - 15, Y(50)], [tx - 9, Y(57)], [tx + 9, Y(57)], [tx + 15, Y(50)]], br); R(tx - 9, Y(58), 18, 1, ORO); R(tx - 6, Y(66), 12, 8, re); R(tx - 4, Y(64), 3, 5, LUZ); R(tx + 1, Y(64), 3, 5, LUZ); PG([[tx - 10, Y(65)], [tx, Y(75)], [tx + 10, Y(65)]], br); L(tx - 9, Y(66), tx, Y(75), bl); R(tx, Y(79), 1, 5, ORO);
      }
      R(cx - 32, Y(72), 64, 72, '#8a2a38'); R(cx - 23, Y(68), 46, 68, '#5a1c30'); EM.muro(cx - 13, Y(62), 26, 40, sd, 'grande', 8);
      { const k = '#8a6a5a', l = '#d8bca0'; TL([[cx - 8, Y(26)], [cx + 7, Y(28)], [cx + 7, Y(35)], [cx - 6, Y(37)], [cx - 6, Y(43)], [cx, Y(45)]], k, 3); EB(cx - 7, Y(58), 15, 13, k); PG([[cx - 7, Y(53)], [cx - 6, Y(61)], [cx - 1, Y(57)]], k); PG([[cx + 2, Y(57)], [cx + 7, Y(61)], [cx + 8, Y(53)]], k); R(cx - 4, Y(53), 2, 2, ORO); R(cx + 3, Y(53), 2, 2, ORO); R(cx - 1, Y(50), 3, 1, l); L(cx - 5, Y(50), cx - 10, Y(48), l); L(cx + 5, Y(50), cx + 10, Y(48), l); } // relieve: el gato dragón
      R(cx - 13, Y(20), 26, 20, '#2b1830'); for (const d of [-12, 1]) { R(cx + d, Y(19), 11, 19, re); R(cx + d, Y(19), 11, 1, '#e0584a'); R(cx + d + 2, Y(15), 7, 6, LUZ); R(cx + d + (d < 0 ? 9 : 1), Y(8), 1, 3, ORO); }
      for (const s of [-1, 1]) { const x = cx + s * 27 - 5; EM.colu(x, Y(72), 10, 72, '#d03a40'); R(x - 1, Y(74), 12, 3, ORO); R(x - 1, Y(4), 12, 4, sd); for (let j = 14; j < 68; j += 13) R(x, Y(j), 10, 1, ORO); }
      PG([[cx - 46, Y(73)], [cx - 32, Y(82)], [cx + 32, Y(82)], [cx + 46, Y(73)]], br); R(cx - 46, Y(76), 92, 4, bl); R(cx - 46, Y(73), 92, 2, br); R(cx - 46, Y(71), 92, 1, ORO); L(cx - 46, Y(75), cx - 51, Y(80), bl, 2); L(cx + 46, Y(75), cx + 51, Y(80), bd, 2);
      PG([[cx - 32, Y(82)], [cx - 16, Y(105)], [cx + 16, Y(105)], [cx + 32, Y(82)]], br); for (let i = -27; i <= 27; i += 6) L(cx + i, Y(82), cx + i * .54, Y(104), bd); L(cx - 31, Y(82), cx - 16, Y(104), bl, 2); R(cx - 17, Y(106), 34, 3, ORO); for (const s of [-1, 1]) { L(cx + s * 17, Y(105), cx + s * 22, Y(110), ORO, 2); R(cx + s * 13 - 1, Y(112), 2, 6, ORO); } R(cx - 1, Y(114), 2, 8, ORO);
      R(cx - 22, Y(92), 44, 11, '#2b1830'); R(cx - 22, Y(92), 44, 1, ORO); R(cx - 22, Y(82), 44, 1, ORO); txt('PREMIERE', cx, Y(89), '#ffe9a8', 1, .5); for (const d of [-19, -7, 5, 17]) { EB(cx + d - 1, Y(70), 5, 6, '#e8744a'); P(cx + d + 1, Y(68), '#ffe9a8'); } EM.piso(w, h);
    },
    vivo(x, y, h) { // lamparitas del cartel y flashes en la puerta
      const cx = x + 74, k = fl(t * 4); for (let i = 0; i < 12; i++) for (const v of [94, 80]) P(cx - 22 + i * 4, y + h - v, (i + k) % 3 ? '#a8743a' : '#fff2b0'); const q = (t * .7) % 2; if (q < .1) EM.halo(cx - 30 + (fl(t * .35) * 23) % 60, y + h - 18, 12, 12, '#ffffff', .7);
    }
  };
  LM[LA].push(teatro);
  const joyeria = { n: 'Joyería Bijoux', w: 66, h: 80, p: [[0, 66, 37], [0, 66, 68]], d(w, h, Y) {
    const c = '#f6eee6', k = '#2b2440'; EM.muro(0, Y(66), w, 66, c, 'grande', 4); EM.corn(2, Y(68), w - 4, c); PG([[w / 2 - 16, Y(68)], [w / 2, Y(77)], [w / 2 + 16, Y(68)]], c); L(w / 2 - 16, Y(69), w / 2, Y(77), '#fff'); EB(w / 2 - 3, Y(74), 6, 5, ORO);
    for (const x of [8, 27, 46]) { EM.arco(x, Y(61), 11, 20, '#fff', '#4a5a8a'); R(x + 2, Y(54), 2, 10, '#a8c8f0'); EM.bal(x - 2, Y(43), 15, ORO); } R(0, Y(37), w, 11, k); R(0, Y(27), w, 1, ORO); txt('BIJOUX', w / 2, Y(34), ORO, 1, .5);
    for (const x of [4, 44]) { R(x, Y(25), 18, 20, ORO); R(x + 1, Y(24), 16, 18, '#3a2a5a'); R(x + 1, Y(24), 16, 2, '#ffe9a8'); R(x + 3, Y(11), 12, 5, '#c86a8a'); EB(x + 5, Y(18), 8, 6, '#f4dce8'); R(x + 7, Y(15), 4, 4, '#3a2a5a'); PG([[x + 7, Y(12)], [x + 9, Y(9)], [x + 11, Y(12)]], '#8af0ff'); }
    R(26, Y(25), 14, 25, ORO); R(27, Y(24), 12, 24, k); R(28, Y(23), 5, 21, '#6a8ac0'); R(34, Y(23), 4, 21, '#4a6aa0'); R(32, Y(12), 1, 4, ORO); for (const x of [21, 41]) { EB(x, Y(17), 5, 6, '#4a9a5a'); EB(x, Y(11), 5, 6, '#3f8a4a'); R(x + 1, Y(5), 3, 5, '#fff'); } EM.piso(w, h);
  } };
  const moda = { n: 'Couture Miau', w: 80, h: 66, p: [[0, 80, 35], [0, 80, 57]], d(w, h, Y) {
    const c = '#f4b8c4', k = '#2b2440', wt = '#fff4ee'; EM.muro(0, Y(54), w, 54, c, 'liso'); R(0, Y(57), w, 4, wt); R(0, Y(53), w, 1, '#00000030'); for (let x = 2; x < w - 10; x += 16) { R(x, Y(51), 12, 14, wt); R(x + 1, Y(50), 10, 12, '#6a5a9a'); R(x + 2, Y(49), 3, 6, '#c8b8f0'); R(x + 6, Y(50), 1, 12, wt); }
    R(3, Y(34), w - 6, 30, wt); R(5, Y(24), w - 10, 22, '#4a3468'); R(5, Y(24), w - 10, 2, '#ffe0b0'); const vestido = (x, q) => { R(x + 2, Y(20), 2, 3, '#e8c8b8'); PG([[x, Y(16)], [x + 6, Y(16)], [x + 4, Y(12)], [x + 8, Y(4)], [x - 2, Y(4)], [x + 2, Y(12)]], q); }; vestido(10, '#e8c05a'); vestido(22, '#d8506a'); vestido(56, '#6ac0c8'); EB(65, Y(10), 7, 6, '#e88ab0'); R(67, Y(12), 3, 2, '#e88ab0'); R(64, Y(4), 9, 2, wt);
    R(34, Y(24), 15, 24, wt); R(36, Y(22), 11, 22, k); R(37, Y(21), 4, 19, '#8a7ac0'); R(42, Y(21), 4, 19, '#6a5aa0'); for (let x = 2; x < w - 2; x += 6) { const n = min(6, w - 2 - x); PG([[x, Y(35)], [x + n, Y(35)], [x + n, Y(26)], [x + n / 2, Y(24)], [x, Y(26)]], (x - 2) / 6 % 2 ? wt : k); } R(w / 2 - 18, Y(45), 36, 9, k); txt('COUTURE', w / 2, Y(43), '#ffe9a8', 1, .5); R(w / 2 - 13, Y(65), 26, 8, wt); txt('MIAU', w / 2, Y(63), '#d0406a', 1, .5); EM.piso(w, h);
  } };
  teatro.anexos = [joyeria, moda];
  { // las dos tiendas van pegadas al teatro, y desde ahí vuelve a haber obstáculos
    const a0 = addLandmark; addLandmark = function (def) {
      a0(def); if (def !== teatro) return;
      for (const q of teatro.anexos) {
        const cv = cache('tienda' + q.w, () => draw(q.w, q.h, () => { q.d(q.w, q.h, v => q.h - v); for (const [x0, x1, h] of q.p) R(x0, q.h - h, x1 - x0, 1, T.edge); })), lot = { x: genX, w: q.w, cv, pl: [] };
        for (const [x0, x1, h] of q.p) lot.pl.push(addPlat({ x0: genX + x0, x1: genX + x1, h, k: 'lm' })); for (const p of lot.pl) p.ok = true; lots.push(lot);
        const x0 = genX; genX += q.w + 6; lastKind = 'b'; if (!demo) coinsOn(lot, .5); populate(x0, genX, lot);
      }
    };
  }
  { // estrellas en la vereda, solo en la cuadra del teatro
    const losa = cache('losaFama', () => draw(15, 11, () => { R(0, 0, 15, 11, '#54485e'); R(0, 0, 15, 1, '#75687e'); for (const [i, j, n] of [[7, 1, 1], [6, 2, 3], [1, 3, 13], [3, 4, 9], [4, 5, 7], [3, 6, 9], [3, 7, 3], [9, 7, 3], [2, 8, 2], [11, 8, 2]]) R(i, j, n, 1, '#d8828c'); R(6, 4, 3, 2, '#e8c480'); }));
    const g0 = drawGround; drawGround = function (camX, cy) {
      g0(camX, cy); if (z !== LA || roofMode) return;
      for (const l of lots) if (l.lm === teatro) for (let x = ce((l.x - 60) / 32) * 32; x < l.x + l.w + 170; x += 32) { const s = rd(x - camX); if (s < -16 || s > W) continue; if (terr.some(q => q.pit && q.x0 < x + 16 && q.x1 > x - 1)) continue; g.drawImage(losa, s, GY + cy + EY(x) + 1); }
    };
  }

  /* ---- la actriz: melena, lentes, vestido con cola y su premio ---- */
  // 22 px de alto, como los demás personajes de la vereda. Los colores de las otras versiones están en 99-gente
  const ACTRIZ = ['....hhhhh........g..', '...hhiihhh......ggg.', '...hisssshh......g..', '...hssssshh......s..', '...hkkskkhh......s..', '...hwkskwhh.....ss..', '...hsssssHh.....s...', '..hhsspssHh....ss...', '..hhH.s.Hhhs..ss....', '..hhbbsbbhhsssss....', '..hbcbbcbbsss.......', '...srrrrrb..........', '..ssrlrrrd..........', '..s.rlrrd...........', '..ss.yyyy...........', '...srrlrrd..........', '....rrlrrrd.........', '....rrlrsrd.........', '....rrlrsrrd........', '...rrrrrsrrrd.......', '...rrrrrsyrrrdd.....', '..dddddd.yyddddddd..'];
  const ROPA = { h: '#ffd860', i: '#fff0a0', H: '#d89a38', s: '#f8cda8', k: '#241830', w: '#9ab0e8', p: '#e0304a', r: '#e8344e', l: '#ff7a88', d: '#a81e42', g: '#ffc832', b: '#ffb0d0', c: '#fff', y: '#ffc832' };
  HZ.estrella.pinta = c => { const q = { ...ROPA, ...c }; return [0, 1].map(k => S(22, 22, () => ACTRIZ.forEach((r, j) => [...r].forEach((n, i) => { if (q[n]) P(i + 3 + (k && j < 9 && i > 13 ? -1 : 0), j, q[n]); })))); };
  HZ.estrella.f = () => HZ.estrella.pinta({});
}
