'use strict';
/* ============ Dos mundos secretos más: 48 · Castillo Arcano (escuela de magia) y 49 · Selva Jurásica ============ */
CITY.push(['Castillo Arcano', 'Secreto'], ['Selva Jurásica', 'Secreto']);
PALS.push(...['1a1446 4a2a8a c87ad8 5a4a9a 3e3272 221a48 ffd24a 8a5ad0', '2a8a6a 7ad0a0 e8ffb0 3a8a5a 2a6a48 184a34 ff8a3a c8a050'].map(s => s.split(' ').map(c => '#' + c)));

/* ---- Castillo Arcano ---- */
hz('velaFlot', { f: () => [0, 1].map(k => S(5, [11, 4], () => { R(1, 3, 3, 8, '#fff4d8'); R(1, 3, 1, 8, '#fff'); PG([[0, 3], [2.5, -3 - k], [5, 3]], '#ffb347'); P(2, 0, '#ffe94d'); P(4, 5, '#e8dcc0'); })), b: 'fl', v: 8, y: [8, 52], amp: 5, k: 'launch', s: 1, p: 1 });
hz('libroVol', { f: () => [0, 1].map(k => S(15, [9, 3], () => { if (k) { PG([[7, 6], [0, 0], [1, 6]], '#f4ecd8'); PG([[7, 6], [14, 0], [13, 6]], '#f4ecd8'); L(0, 0, 7, 7, '#8a3a6a'); L(14, 0, 7, 7, '#8a3a6a'); } else { R(0, 3, 15, 4, '#f4ecd8'); R(0, 6, 15, 2, '#8a3a6a'); R(7, 3, 1, 5, '#5a2a4a'); } P(4, 4, INK); P(10, 4, INK); })), b: 'fl', v: 26, y: [6, 44], amp: 6, k: 'launch', s: 1, fps: 8 });
hz('escoba', { f: () => [0, 1].map(k => S(22, 7, () => { R(6, 3, 16, 1, '#8a5a3c'); PG([[7, 3], [0, k], [0, 6 - k], [7, 4]], '#e9c46a'); R(6, 2, 2, 3, '#b8323f'); P(21, 2, '#ffe94d'); })), b: 'fl', v: 50, y: [6, 30], amp: 3, k: 'launch', s: 1 });
hz('sombreroMago', { f: () => [0, 1].map(k => S(13, [13, 3], () => { PG([[2, 10], [6 + k, -2], [11, 10]], '#5a3a9a'); R(0, 10, 13, 3, '#4a2a8a'); R(3, 8, 7, 2, '#ffd24a'); P(5, 5, INK); P(8, 5, INK); P(6 + k, 0, '#ffe94d'); P(4, 3, '#c8a0ff'); })), b: 'hp', v: 16, bh: 16, per: .9, k: 'launch', s: 1 });
gush('pocion', '#3a3348', '#5ad06a', '#b8ff8a', 2.2);
hz('cuadro', { f: () => [0, 1, 2].map(k => S([15, 9], 20, (w, h) => { R(0, 0, 15, 20, '#c8962a'); R(2, 2, 11, 16, '#3a2a55'); R(1, 1, 13, 1, '#ffe07b'); EB(4, 4, 7, 7, '#f6c9a0'); R(4, 3, 7, 3, '#5a3a2a'); R(3, 11, 9, 7, '#7a2f3f'); R(5, 7, 2, 2, k ? '#ffe94d' : INK); R(8, 7, 2, 2, k ? '#ffe94d' : INK); if (k === 2) { R(11, 11, 12, 3, '#7a2f3f'); EB(21, 9, 5, 6, '#f6c9a0'); R(4, 9, 7, 1, INK); } })), b: 'pp', per: 2.6, duty: .38, y: [16, 30], hbA: [24, 14], hbI: [0, 0], k: 0, s: 0 });
hz('escaleraMagica', { f: () => [S(36, 9, (w, h) => { for (let i = 0; i < 4; i++) { R(i * 9, 6 - i * 2, 9, 3 + i * 2, '#8a84a4'); R(i * 9, 6 - i * 2, 9, 1, '#c8c2e0'); } for (let i = 2; i < 34; i += 5) P(i, 8, '#ffd24a'); })], b: 'vh', v: -22, fly: 40, top: 5, tx: [-17, 17], cls: 'carpet' });
theme(48, {
  stars: .7, sun: [.82, .2, 10, '#f4f0ff', 1], cloudC: '#6a4aa8', tint: ['#3a1a7a', .12],
  far(w, h, a, b, c) {
    const by = h - 6; FAR.mount(w * .5, by, 420, 70, a); FAR.sea(w, by, 8, '#2a2466', '#6a5ab8');
    const x = rd(w * .5); R(x - 60, by - 96, 120, 40, b); for (let i = -56; i < 60; i += 8) R(x + i, by - 100, 4, 4, b);
    for (const [dx, tw2, th] of [[-64, 14, 70], [-34, 12, 96], [0, 18, 118], [36, 12, 88], [62, 14, 74]]) { R(x + dx - tw2 / 2, by - 56 - th, tw2, th, b); PG([[x + dx - tw2 / 2 - 2, by - 56 - th], [x + dx, by - 56 - th - tw2 * 1.6], [x + dx + tw2 / 2 + 2, by - 56 - th]], c); for (let j = by - 50 - th; j < by - 62; j += 11) R(x + dx - 1, j, 3, 5, (j + dx) % 3 ? '#ffd978' : '#ffb86a'); R(x + dx, by - 56 - th - tw2 * 1.6 - 6, 1, 6, c); }
    for (let i = -50; i < 54; i += 12) R(x + i, by - 84, 3, 6, '#ffd978');
  },
  mid: { k: 'pines' }, near: { k: 'dead', h: 60 },
  walk: ['stone', '#8a84a0', '#66607c'], road: ['cobble', '#3e3a58'],
  bld: [{ p: 3, bay: 17, bays: [2, 4], fl: [2, 4], wall: 'stone', cols: ['#7a7494', '#6a6486', '#8a84a4'], trim: '#a8a2c0', win: 'arch', frame: '#3a3458', glass: '#2a2444', lit: .6, litC: ['#ffd978', '#ffb86a', '#c8a0ff'], roof: 'spire', roofC: ['#4a3a8a', '#5a2a6a'], base: ['door', 'wall'], door: 'arch', doorC: ['#5a3a2a', '#4a2a5a'], pil: 0, pipe: 0, lamp: .8, balc: .4, rail: 'stone', ledge: .5, ledgeC: '#a8a2c0' },
  { p: 1, bay: 18, bays: [3, 4], fl: [1, 2], wall: 'stone', cols: ['#6a6486', '#7a7494'], trim: '#a8a2c0', win: 'arch', frame: '#3a3458', glass: '#2a2444', lit: .7, litC: ['#ffd978'], roof: 'crenel', base: 'arcade', pil: 0, pipe: 0, lamp: 1 }],
  plaza: [{ k: 'lamp', lk: 2, lc: '#ffd24a', p: 2 }, { k: 'tree', tk: 'bare', c: ['#4a3a6a'], trunk: '#3a2a55', p: 2 }, { k: 'fountain', c: '#8a84a4', p: 1 }, { k: 'gate', gk: 'arch', c: '#7a7494', p: 1 },
  { k: 'statue', c: '#8a84a4', fig: () => { R(-3, -16, 7, 16, '#5a3a9a'); EB(-3, -22, 7, 7, '#f6c9a0'); PG([[-5, -20], [0, -32], [5, -20]], '#4a2a8a'); R(-2, -17, 5, 4, '#f4ecd8'); R(5, -24, 1, 24, '#8a5a3c'); EB(3, -28, 5, 5, '#ffd24a'); }, p: 1 }, { k: 'rock', rk: 'mush', c: ['#b84ad0'], bounce: 1, p: 1 }],
  amb: ['firefly', ['#ffd24a', '#c8a0ff'], 16],
  haz: { low: ['armadura', 'sombreroMago', 'caja'], move: ['sombreroMago'], air: ['velaFlot', 'libroVol', 'escoba', 'lechuza'], pop: ['pocion', 'cuadro'], veh: ['escaleraMagica'], pend: ['candelabro'], plat: ['gatoDormido', 'velaFlot'] },
  drop: { who: { hair: '#c9c4d6', top: '#4a3a8a', hat: ['top', '#4a3a8a', '#ffd24a'] }, items: ['vela', 'agua'], sh: '#3a3458' },
  souv: ['varita', () => { L(1, 11, 8, 3, '#8a5a3c', 2); PG([[8, 0], [9, 2], [11, 2.5], [9.5, 4], [10, 6], [8, 5], [6, 6], [6.5, 4], [5, 2.5], [7, 2]], '#ffe94d'); P(3, 3, '#c8a0ff'); P(1, 6, '#fff'); P(10, 9, '#c8a0ff'); }]
});
lm(48, {
  n: 'Torre de las Escaleras', w: 110, h: 172, p: [[6, 48, 28], [62, 104, 52], [6, 48, 76], [62, 104, 100], [28, 82, 124], [44, 66, 150]],
  d(w, h, Y) {
    const c = '#7a7494', l = '#a8a2c0'; ST(34, Y(124), 42, 124, c); R(34, Y(124), 3, 124, l); R(73, Y(124), 3, 124, '#5a5474');
    for (const v of [14, 40, 64, 88, 110]) { EB(50, Y(v + 12), 10, 10, '#2a2444'); R(50, Y(v + 7), 10, 9, '#2a2444'); R(52, Y(v + 8), 6, 8, v % 3 ? '#ffd978' : '#c8a0ff'); }
    for (const [x0, x1, v] of [[6, 48, 28], [62, 104, 52], [6, 48, 76], [62, 104, 100]]) { R(x0, Y(v), x1 - x0, 4, l); R(x0, Y(v) + 3, x1 - x0, 1, '#5a5474'); for (let x = x0 + 2; x < x1 - 1; x += 5) R(x, Y(v) - 5, 1, 5, l); R(x0, Y(v) - 6, x1 - x0, 1, l); const lx = x0 < 30 ? x0 + 2 : x1 - 3; L(lx, Y(v) + 4, x0 < 30 ? 36 : 74, Y(v) + 16, '#5a5474', 2); }
    ST(28, Y(124), 54, 6, c); R(26, Y(124), 58, 2, l); for (let x = 28; x < 82; x += 7) R(x, Y(128), 4, 4, c); ST(40, Y(150), 30, 26, c); R(44, Y(150), 22, 2, l); EB(50, Y(142), 10, 10, '#ffd978'); L(55, Y(137), 55, Y(140), INK); L(55, Y(137), 57, Y(137), INK);
    PG([[40, Y(150)], [55, Y(170)], [70, Y(150)]], '#4a3a8a'); PG([[55, Y(170)], [70, Y(150)], [62, Y(150)]], '#3a2a6a'); R(55, Y(172) - 6, 1, 8, l); PG([[56, Y(172) - 6], [62, Y(172) - 4], [56, Y(172) - 2]], '#ffd24a');
  }
});

/* ---- Selva Jurásica ---- */
hz('raptor', { f: () => [0, 1].map(k => S(24, [17, 3], (w, h) => { const c = '#5a9a4a'; TL([[6, 8], [0, 6], [-3, 9]], c, 3); EB(4, 4, 13, 9, c); R(7 + k * 2, 11, 3, 6 - k, '#3f7a3a'); R(12 - k * 2, 11, 3, 5 + k, '#3f7a3a'); PG([[14, 6], [18, -1], [24, 0], [23, 5], [17, 9]], c); R(19, 3, 5, 1, INK); for (const x of [20, 22]) P(x, 4, '#fff'); R(19, 0, 2, 2, '#ffd23a'); P(20, 1, INK); R(15, 9, 4, 2, c); for (const x of [6, 9, 12]) R(x, 4, 2, 2, '#ff8a3a'); })), b: 'wk', v: 44, k: 0, s: 1, fps: 8 });
hz('triceratops', { f: () => [0, 1].map(k => S(40, [23, 2], (w, h) => { const c = '#8aa05a', d = '#6a8042'; TL([[4, 10], [-2, 14]], c, 4); EB(2, 5, 26, 14, c); R(5 + k, 16, 6, 7, d); R(18 - k, 16, 6, 7, d); EB(22, 0, 12, 16, '#c8a050'); EB(24, 2, 8, 12, '#e8c070'); EB(26, 6, 13, 11, c); PG([[36, 12], [40, 14], [36, 16]], '#f4ecd8'); L(31, 7, 36, 0, '#f4ecd8', 2); L(28, 6, 31, -1, '#f4ecd8', 2); R(32, 10, 2, 2, INK); for (const x of [8, 14, 20]) R(x, 6, 3, 2, d); })), b: 'vh', v: -10, solid: 1, top: 19, tx: [-16, 4], hb: [32, 16], fps: 3, face: 1 });
hz('ptero', { f: () => bird('pte', { L: 12, H: 5, c: '#b8704a', wing: '#8a4a32', beak: 6, beakC: '#e8d8b0', crest: '#e03a3a', legC: '#8a4a32', belly: '#d89a6a' }).fly, b: 'sw', k: 'flee', s: 1 });
hz('huevoDino', { f: () => [S(9, 11, () => { EB(0, 0, 9, 11, '#f4ecd8'); for (const [x, y] of [[2, 3], [5, 2], [6, 6], [3, 7], [4, 5]]) R(x, y, 2, 1, '#8aa05a'); R(1, 9, 7, 1, '#d8ccb0'); })], b: 'st', k: 'smash', s: 1, p: 1, coins: 2 });
hz('carnivora', { f: () => [0, 1, 2].map(k => S(15, [26, 2], (w, h) => { const t = k === 2 ? 16 : k ? 6 : 2; R(6, h - 2 - t, 3, t + 2, '#3f9a52'); PG([[7, h - 3], [1, h - 7], [3, h - 1]], '#5ab86a'); PG([[8, h - 3], [14, h - 7], [12, h - 1]], '#5ab86a'); EB(1, h - 12 - t, 13, 11, '#e8455a'); for (const [x, y] of [[3, 3], [9, 2], [6, 6]]) P(x + 1, h - 12 - t + y, '#ffb0c0'); if (k === 2) { R(1, h - 8 - t, 13, 3, '#5a1a2a'); for (let x = 2; x < 13; x += 3) { P(x, h - 8 - t, '#fff'); P(x + 1, h - 6 - t, '#fff'); } } })), b: 'pp', per: 2.2, duty: .4, hbA: [11, 26], hbI: [9, 10], k: 0, s: 0 });
hz('amonite', { f: () => mkBall({ r: 6, c: '#c8a878', k: 'yarn' }), b: 'rl', v: 30, k: 'launch', s: 1 });
hz('libelula', { f: () => [0, 1].map(k => S(17, 7, () => { R(2, 3, 13, 1, '#3ac8a0'); EB(12, 2, 4, 3, '#2a8a70'); P(15, 3, INK); R(6, k ? 0 : 1, 6, 2, '#bff0ff'); R(5, k ? 5 : 4, 6, 2, '#bff0ff'); })), b: 'fl', v: 30, y: [6, 46], amp: 6, k: 'flee', s: 1, fps: 14 });
theme(49, {
  sun: [.2, .3, 14, '#fff8c0'], lots: { p: .34, g: .12 }, clouds: 5,
  far(w, h, a, b, c) {
    const by = h - 6; FAR.mount(w * .72, by, 240, 110, a, '#ff8a3a'); for (let i = 0; i < 5; i++) EB(w * .72 - 8 + i * 6, by - 122 - i * 10, 14 + i * 5, 10, '#ffffff' + ['90', '70', '58', '40', '28'][i]); FAR.hills(w, by, b, 34, 3, 1.4);
    for (const [u, s] of [[.22, 1], [.46, .7]]) { const x = rd(w * u); EB(x - 22 * s, by - 34 * s, 44 * s, 26 * s, c); TL([[x + 14 * s, by - 26 * s], [x + 26 * s, by - 56 * s], [x + 36 * s, by - 62 * s]], c, 5 * s); EB(x + 32 * s, by - 68 * s, 12 * s, 8 * s, c); TL([[x - 18 * s, by - 24 * s], [x - 40 * s, by - 16 * s]], c, 4 * s); for (const dx of [-14, 8]) R(x + dx * s, by - 14 * s, 7 * s, 16 * s, c); }
    for (const [u, v] of [[.1, 96], [.56, 110], [.9, 84]]) { const x = rd(w * u); L(x - 8, by - v + 3, x, by - v, c, 2); L(x, by - v, x + 8, by - v + 3, c, 2); }
    for (const u of [.04, .34, .62, .96]) FAR.palm(rd(w * u), by, 34, c);
  },
  mid: { k: 'hills' }, near: { k: 'palms', h: 72 },
  walk: ['grass', '#5aa84a', '#3f8a3a'], road: ['dirt', '#8a6a4a'], pit: ['water', '#3a8ab0'], pitPlat: 'stone',
  bld: [{ p: 2, bay: 18, bays: [2, 3], fl: [1, 3], wall: 'stone', cols: ['#8a8a70', '#7a7a62', '#9a9a80'], trim: '#a8a890', win: 'arch', frame: '#4a4a3a', glass: '#2a2a20', roof: 'flat', base: 'wall', pil: 0, pipe: 0, vine: .9, vineF: '#ff7fb0', tops: ['garden'], topP: .9, skip: .5, ledge: .6, ledgeC: '#a8a890' }],
  plaza: [{ k: 'tree', tk: 'palm', c: ['#3f8a4a', '#5aa85a'], coco: 1, p: 3 }, { k: 'tree', c: ['#2f7a4a', '#4f9a5a', '#8ac07a'], h: 50, p: 2 }, { k: 'rock', c: ['#8a8a70', '#a8a890', '#6a6a55'], p: 2 }, { k: 'rock', rk: 'mush', c: ['#e8455a'], bounce: 1, p: 1 }, { k: 'gate', gk: 'arch', c: '#f4ecd8', w: 50, p: 1 }],
  amb: ['leaf', ['#5aa84a', '#8ad06a'], 10],
  haz: { low: ['huevoDino', 'raptor'], move: ['raptor', 'amonite', 'coco'], air: ['libelula', 'ptero'], pop: ['carnivora', 'geiser'], veh: ['triceratops'], plat: ['huevoDino', 'gatoDormido'] },
  drop: { who: { hair: '#5a4a3a', top: '#c8a050', skin: SKINS[2] }, items: ['coco', 'agua'], sh: '#4a4a3a' },
  souv: ['huevo de dino', () => { EB(1, 0, 9, 12, '#f4ecd8'); for (const [x, y] of [[3, 3], [6, 2], [7, 6], [3, 7], [5, 9]]) R(x, y, 2, 1, '#5aa84a'); L(2, 5, 5, 6, '#8a7a62'); L(5, 6, 8, 4, '#8a7a62'); }]
});
lm(49, {
  n: 'Esqueleto gigante', w: 184, h: 112, p: [[0, 44, 22], [40, 112, 48], [106, 144, 72], [140, 176, 96]],
  d(w, h, Y) {
    const c = '#f4ecd8', d = '#d8ccb0';
    TL([[0, Y(18)], [22, Y(22)], [44, Y(40)], [70, Y(48)], [108, Y(48)]], c, 5); for (let x = 2; x < 44; x += 6) R(x, Y(22 + (x > 22 ? (x - 22) * .8 : 0)) - 3, 3, 4, c);
    for (const x of [52, 96]) { R(x, Y(44), 6, 44, c); R(x - 2, Y(4), 10, 4, c); R(x + 4, Y(44), 2, 44, d); EB(x - 2, Y(48), 10, 8, c); }
    for (let x = 58; x < 96; x += 6) { L(x, Y(46), x - 2, Y(22) + abs(x - 76) * .5, c, 2); } R(40, Y(48), 72, 4, c); for (let x = 42; x < 110; x += 6) R(x, Y(51), 4, 3, c);
    TL([[108, Y(48)], [124, Y(70)], [142, Y(92)], [158, Y(96)]], c, 5); for (const [x, v] of [[112, 56], [118, 64], [126, 74], [134, 84]]) R(x, Y(v) - 3, 4, 4, c); R(106, Y(72), 38, 2, d);
    EB(150, Y(102), 28, 16, c); R(164, Y(92), 14, 4, c); EB(156, Y(98), 6, 6, '#3a3040'); for (let x = 165; x < 178; x += 3) R(x, Y(89), 1, 3, c); R(140, Y(96), 36, 2, d);
  }
});
