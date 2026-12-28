'use strict';
/* ============ Más ciudades (31 en adelante) ============
   Dallas, Berlín, Seúl, Bangkok, Auckland, Florencia, Londres, Hawái, Los Ángeles, Santiago, Cuzco, Mumbai,
   Atenas, Venecia, Estambul, Dubái y Tallin. Los mundos 24 a 30 siguen siendo los secretos. */
CITY.push(['Dallas', 'EE. UU.'], ['Berlín', 'Alemania'], ['Seúl', 'Corea del Sur'], ['Bangkok', 'Tailandia'], ['Auckland', 'Nueva Zelanda'], ['Florencia', 'Italia'],
  ['Londres', 'Reino Unido'], ['Hawái', 'EE. UU.'], ['Los Ángeles', 'EE. UU.'], ['Santiago', 'Chile'], ['Cuzco', 'Perú'], ['Mumbai', 'India'],
  ['Atenas', 'Grecia'], ['Venecia', 'Italia'], ['Estambul', 'Turquía'], ['Dubái', 'Emiratos Árabes'], ['Tallin', 'Estonia']);
PALS.push(...['3a2a7a d8607a ffc070 8a4a7a 5a3468 2e2046 ffd24a c8553a', '4a78b8 9cc4e0 f4ecd8 8aa0b8 5f7896 34465e ffcc33 b8604a', '2a2a78 9a5ac0 ffb0a0 6a4aa0 46347c 221a4c ff5aa0 5a4a9a',
  'e06a3a ffb040 fff0a0 d8804a a85440 5e2c3c ffd84a 2f8a6a', '2a8ad8 7ad0f0 e8fff0 5aa8b8 3a7e8a 1e4a58 ffffff 4aa86a', '5a8ad0 f0c8a0 fff0c0 c89a78 9a6a58 5a3a3e ffdc8a c8643c',
  '5a6a8a a8b4c4 e8e4dc 8a94a8 626c84 363e54 e03a3a 9a5a48', '1a8ae0 5ad8f0 fff6c0 4ab8a8 2a8a78 185048 ff7a9a f0a040', '6a3a9a f07a8a ffd08a a85a8a 743c74 3c2250 ff5ac8 e8884a',
  '3a70c8 a8c8f0 ffe8d0 8a98c0 5e6a98 343c64 ffb03a b85a4a', '1f4aa8 5aa0e8 e8f4ff 6a8a70 4e6a50 2e4034 e8453a c8743c', 'd8703a f8a85a ffe0a0 c88a6a 9a5e58 54303e ff4a8a 2a8a8a',
  '2a7ad8 8ad0f8 fff8d8 9ab8c8 6a8ea8 3a5270 ffffff c8a060', '6a6ac0 f0a0a0 ffe0b0 b888a8 86607e 4a3454 4ac8c0 d88a5a', '8a3a7a f08a5a ffd890 a8607a 76405e 40243c 3ac8d8 c8553a',
  'e8a050 ffd08a fff4c8 d8a070 b07a50 6a4638 3ad8e8 ffd24a', '3a4a9a a890d0 ffd0b0 7a78a8 56547e 2e2c4e ff9a4a b8503a'].map(s => s.split(' ').map(c => '#' + c)));

/* ---- ayudas ---- */
// carrito de vendedor pisable: toldo a rayas, mercadería y dos ruedas
const cartSpr = (c1, c2, body, goods) => S(26, 28, (w, h) => {
  R(12, 0, 1, 14, '#5a4a52'); PG([[0, 6], [12.5, 0], [25, 6]], c1); PG([[4, 6], [8, 2], [12, 6]], c2); PG([[14, 6], [18, 2], [22, 6]], c2);
  R(3, 14, 20, 10, body); R(3, 14, 20, 2, lt(body, .25)); for (let i = 0; i < 4; i++) EB(5 + i * 4, 10, 4, 5, goods[i % goods.length]);
  EB(4, 22, 6, 6, '#2b2440'); EB(16, 22, 6, 6, '#2b2440'); P(6, 24, '#c9c4d6'); P(18, 24, '#c9c4d6');
});
const cart = (id, c1, c2, body, goods) => hz(id, { f: () => [cartSpr(c1, c2, body, goods)], b: 'st', k: 0, s: 0, solid: 1, top: 22, tx: [-12, 12], hb: [20, 14] });
// chorro que sale del suelo: reposo, aviso y activo
const gush = (id, base, c, c2, per = 2.2) => hz(id, { f: () => [0, 1, 2].map(k => S(13, [30, 3], (w, h) => { EB(0, h - 4, 13, 4, base); R(3, h - 3, 7, 1, dk(base, .4)); if (k) { const t = k === 2 ? 24 : 6; R(4, h - 4 - t, 5, t, c); R(6, h - 4 - t, 1, t, c2); EB(2, h - 8 - t, 9, 6, c); P(1, h - 4 - t, c2); P(11, h - 6 - t, c2); P(6, h - 10 - t, c2); } }, { ol: null })), b: 'pp', per, duty: .42, hbA: [8, 26], hbI: [0, 0], k: 0, s: 0 });

/* ---- 31 Dallas ---- */
hz('armadillo', { f: () => [0, 1].map(k => S(17, 9, (w, h) => { EB(2, 0, 11, 9, '#b8a090'); for (let i = 4; i < 12; i += 2) R(i, 1, 1, 6, '#8a7468'); PG([[12, 4], [17, 6], [12, 8]], '#c8b0a0'); P(14, 5, INK); R(13, 2, 1, 2, '#c8b0a0'); R(0, 6, 3, 1, '#8a7468'); R(4 + k, 8, 2, 1, '#8a7468'); R(9 - k, 8, 2, 1, '#8a7468'); })), b: 'wk', v: 16, k: 'launch', s: 1 });
hz('tumbleweed', { f: () => mkBall({ r: 7, c: '#c8a060', k: 'tumble' }), b: 'rl', v: 42, bh: 10, k: 'launch', s: 1 });
hz('toro', { f: () => mkQuad({ L: 18, H: 9, leg: 6, neck: 1, head: 6, c: '#c8744a', c2: '#fff4d8', tail: 'long', spots: 1, snout: 2, snoutC: '#f0d8c0', extra: (bx, by, hx, hy) => { L(hx - 5, hy - 1, hx + 9, hy - 1, '#f4ecd8', 2); P(hx - 6, hy - 2, '#f4ecd8'); P(hx + 10, hy - 2, '#f4ecd8'); } }), b: 'vh', v: -14, solid: 1, top: 18, tx: [-10, 5], anim: 1, face: 1 });
hz('stetson', { f: () => [0, 1].map(k => S(13, 6, () => { EB(3, k, 7, 6, '#c9a070'); R(0, 4 + k, 13, 2, '#a8804a'); P(0, 3 + k, '#a8804a'); P(12, 3 + k, '#a8804a'); R(3, 3 + k, 7, 1, '#7a2f3f'); })), b: 'fl', v: 24, y: [6, 24], amp: 4, k: 'launch', s: 1 });
hz('pickup', { f: () => [mkCar({ c: '#c8453a', c2: '#8a2a25', k: 'classic', L: 52 })], b: 'vh', v: 0, solid: 1 });
gush('petroleo', '#4a4458', '#2b2440', '#5a5270', 2.4);
/* ---- 32 Berlín ---- */
/* Oso pintado de Berlín, de frente y con los brazos en alto y una bufanda con los colores de la ciudad: media figura por píxel, se espeja sobre la última columna (19 x 22). Lo usan el obstáculo y la plaza. */
const OSO_B = ['.bb..bbb..', 'bllb.blbbb', 'bllb.bbbbb', 'bbbbbbbbbb', '.bbbbbkbbb', '.bbbbbkbll', '.dbbbbblkk', '..dbbbblkk', '...bbbblll', '...rrrrrrr', '...yyyyyyy', '...rrrrrrr', '...bbbblll', '...bbbllll', '...bbbllll', '...bbbblll', '...dbbbbbb', '...bbbbbd.', '...bbbbb..', '...dbbbd..', '.ssssssssss', '.gggggggggg'].map(f => f.slice(0, 10));
const osoPinta = (x0, y0, c) => OSO_B.forEach((f, y) => { for (let x = 0; x < 19; x++) { const q = c[f[x < 10 ? x : 18 - x]]; if (q) P(x0 + x, y0 + y, q); } });
hz('osoBerlin', { f: () => [S(19, 22, () => osoPinta(0, 0, { b: '#3f8ad0', d: '#2f6aa8', l: '#a8d4f8', k: INK, y: '#fff4ea', r: '#e0303a', s: '#b0b0c0', g: '#8a8aa0' }))], b: 'st', k: 0, s: 0, hb: [11, 17] });
hz('brezel', { f: () => [0, 1].map(k => S(11, 9, () => { EB(0, k, 11, 9 - k, '#c8843a'); EB(2, 2 + k, 3, 3, '#00000000'); EB(6, 2 + k, 3, 3, '#00000000'); R(5, 4, 1, 4, '#c8843a'); P(2, 1, '#fff'); P(8, 1, '#fff'); P(5, k, '#fff'); })), b: 'fl', v: 22, y: [6, 30], amp: 5, k: 'launch', s: 1 });
hz('trabi', { f: () => [mkCar({ c: '#8fd0c0', c2: '#6aa898', k: 'beetle', L: 38 })], b: 'vh', v: 0, solid: 1 });
hz('tranviaAmarillo', { f: () => [mkCar({ c: '#ffd23a', c2: '#2b2440', k: 'tram', L: 66, stripe: '#2b2440', text: 'M10', textC: '#2b2440', heads: SKINS })], b: 'vh', v: -40, solid: 1 });
hz('bolaEspejos', { f: () => [0, 1].map(k => S(13, 13, () => { EB(0, 0, 13, 13, (i, j) => ((i >> 1) + (j >> 1) + k) % 3 === 0 ? '#fff' : ((i >> 1) + (j >> 1)) % 2 ? '#b8c8e8' : '#8a9ac8'); R(5, 0, 3, 1, '#5a5270'); })), b: 'rp', lowTo: 6, hb: [11, 11], k: 0, s: 0, rope: '#c9c4d6', yoyo: 1, fps: 6 });
/* ---- 33 Seúl ---- */
hz('onggi', { f: () => [S(11, 13, (w, h) => { EB(0, 2, 11, 11, '#6a4028'); R(2, 0, 7, 3, '#5a3420'); R(1, 0, 9, 1, '#8a5a3c'); R(2, 5, 1, 5, '#8a5a3c'); R(3, h - 1, 5, 1, '#4a2a18'); })], b: 'st', k: 'smash', s: 1, p: 1, coins: 1 });
hz('repartidor', { f: () => [0, 1].map(k => motoSpr(k, { body: '#e8e6ef', top: '#3fd0a0', hat: '#2b2440', bot: '#3a3348', skin: SKINS[0], box: '#3fd0a0' })), b: 'wk', v: 62, k: 0, s: 0, hb: [14, 16], fps: 10 });
hz('kpop', { f: () => P_({ top: '#ff5aa0', bot: '#fff', hair: '#ff9ad0', skin: SKINS[4], shoe: '#fff' }, [1, 2]), b: 'st', k: 0, s: 0, fps: 6, door: 1 });
hz('lotoFarol', { f: () => [0, 1].map(k => S(11, 10, () => { EB(1, 2, 9, 8, k ? '#ff9ad0' : '#ff7ab8'); PG([[0, 4], [2, 0], [4, 4]], '#ffc4dc'); PG([[3, 3], [5.5, -1], [8, 3]], '#ffc4dc'); PG([[7, 4], [9, 0], [11, 4]], '#ffc4dc'); EB(4, 4, 3, 4, '#ffe9a0'); })), b: 'fl', v: 12, y: [6, 44], amp: 6, k: 'launch', s: 1 });
/* ---- 34 Bangkok ---- */
hz('tuktuk', { f: () => [S(34, [24, 2], (w, h) => { EB(1, h - 7, 7, 7, '#2b2440'); EB(24, h - 7, 7, 7, '#2b2440'); P(4, h - 4, '#c9c4d6'); P(27, h - 4, '#c9c4d6'); R(2, h - 13, 26, 8, '#3f66c4'); R(2, h - 13, 26, 2, '#ffd23a'); R(26, h - 12, 6, 7, '#3f66c4'); R(30, h - 9, 3, 2, '#ffe9a8'); R(3, 0, 26, 3, '#ffd23a'); R(3, 2, 26, 1, '#e03a3a'); R(4, 3, 1, h - 16, '#c9c4d6'); R(17, 3, 1, h - 16, '#c9c4d6'); R(27, 3, 1, h - 15, '#c9c4d6'); EB(20, 5, 6, 6, SKINS[2]); R(20, 10, 6, 4, '#fff'); R(6, 8, 9, 6, '#e03a3a'); })], b: 'vh', v: -28, solid: 1, top: 24, tx: [-13, 12], hb: [30, 18] });
hz('elefante', { f: () => [0, 1, 2, 3].map(n => S(38, [27, 2], (w, h) => { const c = '#9a98a8', d = '#84829a', k = n >> 1; L(3, 9, n % 2, 16, d, 2); patas4(n, 18, 9, 5, [[9, 0, '#6c6a82', '#d8cdb4'], [15, 2, '#6c6a82', '#d8cdb4']]); EB(2, 3, 25, 18, c); patas4(n, 17, 10, 5, [[4, 2, d, '#fff4d8'], [20, 0, d, '#fff4d8']]); R(8, 3, 13, 9, '#e03a3a'); R(8, 11, 13, 1, GOLD); for (let i = 9; i < 21; i += 2) P(i, 13, GOLD); EB(21, 1, 14, 14, c); EB(19, 3, 8, 12, d); P(30, 6, INK); TL([[32, 9], [35, 17], [33, 24 - k]], c, 3); R(29, 13, 4, 1, '#fff4d8'); R(24, 0, 6, 2, GOLD); })), b: 'vh', v: -9, solid: 1, top: 24, tx: [-14, 3], hb: [30, 20], fps: 5, face: 1 });
hz('durian', { f: () => mkBall({ r: 6, c: '#a8b84a', k: 'rock' }), b: 'rl', v: 26, bh: 6, k: 'launch', s: 0 });
hz('mono', { f: () => mkQuad({ L: 8, H: 6, leg: 3, neck: 1, head: 5, c: '#a8744a', c2: '#f0d8b0', tail: 'long', ear: 'up', snout: 1, snoutC: '#f0d8b0' }), b: 'hp', v: 22, bh: 16, per: .7, k: 'flee', s: 1 });
hz('wok', { f: () => [0, 1, 2].map(k => S(17, [30, 2], (w, h) => { R(2, h - 12, 13, 9, '#8a8aa0'); R(2, h - 12, 13, 2, '#b8b8c8'); EB(1, h - 4, 5, 4, '#2b2440'); EB(11, h - 4, 5, 4, '#2b2440'); EB(3, h - 16, 11, 6, '#3a3348'); R(13, h - 15, 4, 1, '#3a3348'); if (k) { const t = k === 2 ? 14 : 4; PG([[4, h - 15], [8.5, h - 16 - t], [13, h - 15]], '#ff8a2a'); PG([[6, h - 15], [8.5, h - 14 - t * .6], [11, h - 15]], '#ffe94d'); } }, { ol: null })), b: 'pp', per: 2, duty: .4, hbA: [11, 28], hbI: [13, 12], k: 0, s: 0 });
hz('barcaLarga', { f: () => [S(46, [10, 6], (w, h) => { PG([[0, 2], [w - 6, 3], [w, -4], [w - 3, 4], [w - 8, h], [6, h]], '#8a5a3c'); R(2, 3, w - 10, 1, '#c9a070'); R(w - 2, -6, 2, 3, '#e03a3a'); P(w - 1, -7, '#ffd23a'); R(10, 0, 14, 3, '#3f9a52'); R(10, 0, 14, 1, '#ffd23a'); R(0, 0, 3, 2, '#5a4a52'); })], b: 'boat', top: 7, tx: [-20, 16] });
/* ---- 35 Auckland ---- */
hz('kiwi', { f: () => bird('kiw', { L: 8, H: 7, leg: 3, beak: 5, c: '#8a6a4a', wing: '#7a5a3e', beakC: '#e8d8b0', legC: '#c9a070', belly: '#a88a62' }).walk, b: 'wk', v: 16, k: 'flee', s: 1 });
hz('oveja', { f: () => mkQuad({ L: 12, H: 8, leg: 4, neck: 0, head: 5, c: '#fff', legC: '#3a3348', ear: 'flop', earC: '#3a3348', tail: 'short', extra: (bx, by, hx, hy) => { for (let i = 0; i < 5; i++) EB(bx - 1 + i * 3, by - 2 + (i % 2), 5, 5, '#fff'); EB(hx, hy + 1, 5, 5, '#3a3348'); P(hx + 3, hy + 2, '#fff'); EB(hx - 1, hy - 2, 6, 4, '#fff'); } }), b: 'wk', v: 8, k: 'flee', s: 1, bounce: 1, bv: 360, bt: '¡BEEE!' });
hz('rugby', { f: () => mkBall({ r: 5, c: '#8a5a3c', k: 'coco' }), b: 'rl', v: 36, bh: 26, k: 'launch', s: 1 });
hz('bungy', { f: () => [S(9, 21, () => { R(4, 0, 1, 4, '#fff'); R(2, 3, 2, 7, '#3a4a7a'); R(5, 3, 2, 7, '#3a4a7a'); R(2, 9, 5, 6, '#ffd23a'); EB(1, 14, 7, 7, SKINS[0]); R(1, 19, 7, 2, '#e8a04a'); P(3, 16, INK); P(5, 16, INK); R(0, 10, 2, 6, '#ffd23a'); R(7, 10, 2, 6, '#ffd23a'); })], b: 'rp', lowTo: 6, hb: [8, 18], k: 0, s: 0, rope: '#fff', yoyo: 1 });
/* ---- 36 Florencia ---- */
hz('david', { f: () => [S(11, [26, 2], (w, h) => { R(0, h - 6, 11, 6, '#d9d0b8'); R(0, h - 6, 11, 1, '#f4eede'); R(3, 8, 5, 8, '#f4f0e8'); R(3, 15, 2, 6, '#f4f0e8'); R(6, 15, 2, 6, '#f4f0e8'); EB(3, 2, 5, 6, '#f4f0e8'); R(3, 1, 5, 2, '#d9d4c8'); R(1, 8, 2, 6, '#f4f0e8'); R(8, 8, 2, 4, '#f4f0e8'); R(8, 6, 2, 2, '#f4f0e8'); P(6, 4, '#a8a498'); R(5, 10, 1, 4, '#d9d4c8'); })], b: 'st', k: 0, s: 0, hb: [8, 22] });
hz('porcellino', { f: () => [S(17, 13, (w, h) => { R(0, h - 2, 17, 2, '#8a8aa0'); EB(1, 2, 12, 9, '#8a6a3a'); EB(9, 3, 7, 7, '#8a6a3a'); R(14, 7, 3, 2, '#e8c060'); P(12, 5, INK); PG([[9, 3], [11, 0], [12, 4]], '#6a4a25'); R(2, 9, 2, 2, '#6a4a25'); R(9, 9, 2, 2, '#6a4a25'); for (let i = 3; i < 9; i += 2) P(i, 2, '#a88a52'); })], b: 'st', k: 0, s: 1, coins: 1 });
cart('gelatiere', '#ff8fab', '#fff', '#f4ecd8', ['#ff8fab', '#8fe0a0', '#ffe680', '#c9a8ff']);
hz('golondrina', { f: () => bird('gol', { L: 9, c: '#2f3a6a', wing: '#1f2848', belly: '#fff4d8', beakC: '#2b2440', legC: '#2b2440', tailC: '#1f2848' }).fly, b: 'sw', k: 'flee', s: 1 });
/* ---- 37 Londres ---- */
hz('busRojo', { f: () => [S(64, 36, (w, h) => { R(0, 1, w, h - 6, '#d02a2a'); R(0, 1, w, 2, '#f06a5a'); R(0, 17, w, 2, '#a81f1f'); for (let i = 0; i < 6; i++) { R(3 + i * 10, 5, 8, 8, '#bfe6ff'); R(3 + i * 10, 5, 8, 1, '#fff'); if (i < 5) { R(3 + i * 10, 21, 8, 7, '#bfe6ff'); if (i % 2) R(5 + i * 10, 24, 3, 4, SKINS[i % 6]); } } R(54, 20, 8, 10, '#bfe6ff'); R(20, 14, 24, 4, '#ffe9a8'); for (let x = 22; x < 42; x += 3) P(x, 16, '#2b2440'); for (const x of [12, 50]) { EB(x - 5, h - 9, 9, 9, '#2b2440'); EB(x - 2, h - 6, 4, 4, '#c9c4d6'); } R(w - 2, h - 9, 2, 3, '#ffe9a8'); })], b: 'vh', v: -34, solid: 1, top: 35, tx: [-30, 30], hb: [60, 30] });
hz('cabNegro', { f: () => [mkCar({ c: '#2b2440', c2: '#3a3348', k: 'cab', L: 46, signC: '#ffd23a' })], b: 'vh', v: 0, solid: 1 });
hz('cabinaRoja', { f: () => [S(13, 28, (w, h) => { R(0, 2, 13, h - 2, '#d02a2a'); EB(0, 0, 13, 6, '#d02a2a'); R(1, 4, 11, 3, '#fff4d8'); for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) R(2 + i * 5, 9 + j * 4, 4, 3, '#bfe6ff'); R(0, h - 3, 13, 3, '#a81f1f'); R(0, 2, 1, h - 2, '#f06a5a'); })], b: 'st', k: 0, s: 0, solid: 1, top: 28, tx: [-6, 7], hb: [11, 22] });
hz('guardia', { f: () => [0, 1].map(k => S(16, [28, 6], () => { g.drawImage(mkPerson({ top: '#d02a2a', bot: '#2b2440', skin: SKINS[0], hair: '#2b2440' })[k ? 1 : 0], -1, -1); EB(4, -6, 9, 12, '#2b2440'); R(5, 4, 7, 1, GOLD); R(5, 13, 7, 1, '#fff'); R(13, 6, 1, 14, '#5a4a52'); }, { ol: null })), b: 'st', k: 0, s: 0, hb: [8, 24], fps: 1 });
hz('corgi', { f: () => mkQuad({ L: 11, H: 5, leg: 2, neck: 1, head: 5, c: '#e8a050', c2: '#fff4d8', ear: 'up', tail: 'short', snout: 2, snoutC: '#fff4d8' }), b: 'wk', v: 24, k: 'flee', s: 1 });
hz('buzon', { f: () => [S(9, 15, (w, h) => { R(1, 2, 7, h - 2, '#d02a2a'); EB(0, 0, 9, 5, '#d02a2a'); R(2, 5, 5, 1, '#2b2440'); R(0, h - 2, 9, 2, '#2b2440'); R(1, 2, 1, h - 4, '#f06a5a'); R(3, 8, 3, 3, '#fff4d8'); })], b: 'st', k: 0, s: 1 });
/* ---- 38 Hawái ---- */
hz('tiki', { f: () => [S(11, 20, (w, h) => { R(1, 0, 9, h, '#8a5a3c'); R(1, 0, 1, h, '#a8744a'); R(0, 0, 11, 3, '#6a4028'); R(2, 5, 3, 3, '#fff4d8'); R(6, 5, 3, 3, '#fff4d8'); P(3, 6, INK); P(7, 6, INK); R(2, 4, 3, 1, '#4a2a18'); R(6, 4, 3, 1, '#4a2a18'); R(4, 9, 3, 2, '#6a4028'); R(2, 12, 7, 4, '#4a2a18'); for (let i = 2; i < 9; i += 2) R(i, 12, 1, 2, '#fff4d8'); R(0, h - 2, 11, 2, '#6a4028'); })], b: 'st', k: 0, s: 1 });
hz('honu', { f: () => [0, 1].map(k => S(19, 9, (w, h) => { EB(2, 0, 13, 8, '#3f8a5a'); for (const [x, y] of [[5, 2], [9, 1], [12, 3], [7, 4]]) R(x, y, 2, 2, '#2f6a45'); EB(13, 2, 6, 5, '#6ab87a'); P(17, 3, INK); R(3 + k, 7, 4, 2, '#6ab87a'); R(11 - k, 7, 4, 2, '#6ab87a'); R(0, 5, 3, 2, '#6ab87a'); })), b: 'wk', v: 6, k: 0, s: 1, fps: 2 });
hz('pina', { f: () => [0, 1].map(k => S(9, [12, 5], () => { EB(0, 0, 9, 12, (i, j) => (i + j) % 3 === 0 ? '#c8902a' : '#f0c040'); for (const dx of [-2, 0, 2]) L(4, 0, 4 + dx + (k ? dx / 2 : 0), -5, '#3f9a52', 2); })), b: 'hp', v: 12, bh: 12, per: .8, k: 'launch', s: 1 });
hz('hula', { f: () => P_({ dress: '#5ab84a', dress2: '#8fd070', top: '#e8455a', hair: '#2b2440', longHair: 1, hat: ['flower', '#ff8fab'], skin: SKINS[2] }, [1, 2]), b: 'st', k: 0, s: 0, fps: 4 });
hz('tabla', { f: () => [prop('surf')], b: 'st', k: 'launch', s: 0 });
gush('lava', '#3a2a35', '#ff6a2a', '#ffe94d', 2.3);
/* ---- 39 Los Ángeles ---- */
hz('paparazzi', { f: () => [0, 1, 2].map(k => S(24, [28, 4], (w, h) => { g.drawImage(mkPerson({ top: '#2b2440', bot: '#3a3348', hair: '#8a5a3c', skin: SKINS[0], hat: ['cap', '#2b2440'] })[0], 6, 0); R(8, 13, 6, 4, '#3a3348'); R(6, 14, 3, 2, '#8a8aa0'); if (k === 1) P(5, 13, '#fff'); if (k === 2) { for (let a = 0; a < 8; a++) L(7, 15, 7 + cos(a * PI / 4) * 11, 15 + sin(a * PI / 4) * 11, a % 2 ? '#fff' : '#fff8c0'); EB(2, 10, 11, 11, '#fff'); } }, { ol: null })), b: 'pp', per: 2.3, duty: .22, hbA: [20, 22], hbI: [8, 20], k: 0, s: 0 });
hz('limo', { f: () => [mkCar({ c: '#f4f0f8', c2: '#c9c4d6', k: 'sedan', L: 76 })], b: 'vh', v: 0, solid: 1 });
hz('foodtruck', { f: () => [mkCar({ c: '#ff8a3a', c2: '#fff4d8', k: 'van', L: 54, H: 28 })], b: 'vh', v: 0, solid: 1 });
hz('claqueta', { f: () => [S(13, 12, (w, h) => { R(0, 4, 13, 8, '#2b2440'); R(1, 6, 11, 1, '#fff'); R(1, 9, 7, 1, '#fff'); g.save(); g.translate(0, 4); g.rotate(-.3); R(0, -3, 13, 3, '#fff'); for (let i = 1; i < 13; i += 4) R(i, -3, 2, 3, '#2b2440'); g.restore(); })], b: 'st', k: 'launch', s: 1 });
hz('hojaPalma', { f: () => [S(15, 8, () => { L(0, 1, 14, 6, '#3f8a4a', 2); for (let i = 2; i < 14; i += 2) { L(i, 1 + i * .35, i - 2, 5 + i * .3, '#5aa85a'); L(i, 1 + i * .35, i + 2, -1 + i * .3, '#5aa85a'); } })], b: 'ice', debris: 'trapo', bits: ['#3f8a4a', '#5aa85a'] });
/* ---- 40 Santiago ---- */
hz('quiltro', { f: () => mkQuad({ L: 11, H: 5, leg: 4, neck: 1, head: 5, c: '#5a4a42', c2: '#c9a070', ear: 'flop', tail: 'up', snout: 2, snoutC: '#c9a070' }), b: 'wk', v: 20, k: 'flee', s: 1 });
hz('condor', { f: () => bird('con', { L: 13, H: 6, c: '#2b2440', wing: '#3a3348', beak: 2, beakC: '#e8d8b0', legC: '#8a8aa0', neckC: '#fff', crest: '#c86a6a', tailC: '#2b2440' }).fly, b: 'sw', k: 'flee', s: 1 });
hz('micro', { f: () => [mkCar({ c: '#f2c230', c2: '#fff4d8', k: 'bus', L: 66, stripe: '#e8455a', text: '210', heads: SKINS, roofC: '#fff4d8' })], b: 'vh', v: -34, solid: 1 });
hz('organillero', { f: () => [0, 1].map(k => S(22, [28, 2], () => { g.drawImage(mkPerson({ top: '#7a2f3f', bot: '#3a3348', hair: '#c9c4d6', hat: ['top', '#2b2440', '#7a2f3f'], stache: 1 })[0], 0, 0); R(12, 12, 9, 9, '#c8743c'); R(12, 12, 9, 2, GOLD); for (let i = 13; i < 20; i += 2) R(i, 15, 1, 4, '#ffe9a8'); R(15, 21, 2, 7, '#5a4a52'); R(20, 14 + k * 2, 2, 1, '#2b2440'); EB(15, 6 - k, 5, 5, '#3fae6a'); P(19, 7 - k, '#ffd23a'); }, { ol: null })), b: 'st', k: 0, s: 0, hb: [14, 20], fps: 3, door: 1 });
hz('chinchinero', { f: () => [0, 1].map(k => S(20, [28, 2], () => { g.drawImage(mkPerson({ top: '#3f66c4', bot: '#2b2440', hair: '#2b2440', hat: ['top', '#2b2440', '#e03a3a'], skin: SKINS[1] })[1 + k], 4, 0); EB(0, 9, 8, 9, '#e03a3a'); EB(1, 10, 6, 7, '#fff4d8'); R(2, 7, 4, 2, GOLD); L(9, 14, 3 + k * 2, 8, '#8a5a3c'); })), b: 'st', k: 0, s: 0, hb: [10, 20], fps: 6 });
hz('sopaipilla', { f: () => mkBall({ r: 5, c: '#e8a84a', k: 'cheese' }), b: 'rl', v: 30, k: 'launch', s: 1 });
cart('moteCarro', '#74c5f4', '#fff', '#fff4d8', ['#e8a84a', '#c8743c', '#ffd23a']);
/* ---- 41 Cuzco ---- */
hz('llamaAndina', { f: () => mkQuad({ L: 14, H: 8, leg: 7, neck: 7, head: 5, c: '#f4ecd8', c2: '#c9a070', ear: 'up', tail: 'short', snout: 2, pack: '#e8453a', extra: (bx, by, hx, hy) => { P(hx + 1, hy - 2, '#e8453a'); P(hx + 3, hy - 2, '#ffd23a'); R(bx + 4, by + 1, 7, 1, '#ffd23a'); R(bx + 4, by + 3, 7, 1, '#3f66c4'); } }), b: 'vh', v: -12, solid: 1, top: 18, tx: [-8, 3], anim: 1, face: 1 });
hz('alpaca', { f: () => mkQuad({ L: 11, H: 8, leg: 4, neck: 4, head: 5, c: '#c9a070', ear: 'up', tail: 'short', snout: 1, extra: (bx, by, hx, hy) => { for (let i = 0; i < 4; i++) EB(bx + i * 3, by - 1, 5, 5, '#d8b488'); EB(hx, hy - 2, 5, 4, '#d8b488'); } }), b: 'wk', v: 12, k: 'flee', s: 1 });
hz('cuy', { f: () => mkQuad({ L: 7, H: 4, leg: 1, neck: 0, head: 4, c: '#e8a050', c2: '#fff4d8', spots: 1, ear: 'up' }), b: 'hp', v: 28, bh: 6, per: .4, k: 'flee', s: 1 });
hz('cholita', { f: () => P_({ dress: '#e8453a', dress2: '#ffd23a', top: '#3f66c4', hair: '#2b2440', longHair: 1, hat: ['top', '#8a5a3c', '#2b2440'], skin: SKINS[2] }, [0, 0]), b: 'st', k: 0, s: 0, door: 1 });
hz('piedra', { f: () => [S(20, 16, (w, h) => { PG([[1, 0], [18, 1], [20, 9], [19, h], [0, h], [0, 6]], '#a89a88'); PG([[2, 1], [17, 2], [18, 6], [2, 5]], '#c0b4a0'); L(8, 2, 9, h, '#7a6e60'); L(0, 9, 8, 10, '#7a6e60'); L(9, 7, 20, 8, '#7a6e60'); L(14, 8, 13, h, '#7a6e60'); })], b: 'st', k: 0, s: 0, solid: 1, top: 16, tx: [-9, 9], hb: [16, 11] });
hz('mototaxi', { f: () => [mkCar({ c: '#3f66c4', c2: '#ffd23a', k: 'beetle', L: 34 })], b: 'vh', v: 0, solid: 1 });
/* ---- 42 Mumbai ---- */
hz('rickshaw', { f: () => [S(30, [22, 2], (w, h) => { EB(1, h - 7, 7, 7, '#2b2440'); EB(21, h - 7, 7, 7, '#2b2440'); P(4, h - 4, '#c9c4d6'); P(24, h - 4, '#c9c4d6'); PG([[2, h - 5], [2, 4], [6, 0], [22, 0], [28, h - 10], [29, h - 5]], '#2b2440'); PG([[3, 4], [6, 1], [21, 1], [24, 7], [3, 7]], '#ffd23a'); R(4, 8, 8, 6, '#bfe6ff'); R(15, 8, 8, 6, '#bfe6ff'); EB(16, 9, 5, 5, SKINS[3]); R(27, h - 9, 2, 2, '#ffe9a8'); R(3, h - 7, 22, 2, '#ffd23a'); })], b: 'vh', v: -26, solid: 1, top: 22, tx: [-11, 8], hb: [26, 16] });
hz('kaaliPeeli', { f: () => [mkCar({ c: '#2b2440', c2: '#ffcf30', k: 'cab', L: 44, signC: '#ffcf30', roofC: '#ffcf30' })], b: 'vh', v: 0, solid: 1 });
/* vaca sagrada: cebú con joroba, cuernos altos, papada, ubres, manchas y collar de caléndulas. Mira a la derecha */
hz('vaca', { f: () => [0, 1, 2, 3].map(n => S(34, 25, () => {
  const c = '#f8f0de', d = '#d4c8b8', d2 = '#a89c98', m = '#b07a52', p = '#f0aca4', cu = '#6a6480', pz = '#4a3a3a', k = n % 2;
  R(3, 9, 2, 1, d); R(2 - k, 10, 1, 7, d); EB(1 - k, 16, 3, 5, m); // cola con mechón
  patas4(n, 16, 9, 3, [[9, 0, d2, pz], [18, 2, d2, pz]]);
  R(6, 7, 17, 11, c); R(5, 8, 19, 9, c); R(6, 16, 17, 2, d); EB(16, 3, 8, 8, c); // cuerpo y joroba
  EB(6, 8, 7, 6, m); EB(14, 11, 5, 4, m); R(10, 18, 4, 2, p); P(10, 20, p); P(13, 20, p); // manchas y ubres
  patas4(n, 16, 9, 3, [[6, 2, c, pz], [21, 0, c, pz]]);
  PG([[20, 6], [26, 5], [28, 12], [22, 16]], c); PG([[22, 13], [28, 11], [25, 18]], d); // cuello y papada
  R(25, 5, 6, 7, c); R(29, 7, 4, 6, p); R(29, 6, 3, 1, c); P(32, 9, '#b8706a'); R(30, 11, 3, 1, '#b8706a'); R(28, 7, 1, 2, INK); // cabeza y hocico
  R(21, 6, 4, 2, m); P(22, 7, p); // oreja caída
  for (const [x, q] of [[25, -1], [30, 1]]) { R(x, 3, 1, 2, cu); R(x + q, 1, 1, 3, cu); P(x, 0, '#ffd24a'); } // cuernos con la punta dorada
  [[21, 9], [21, 11], [22, 13], [24, 14], [26, 14]].forEach(([x, y], i) => R(x, y, 2, 2, i % 2 ? '#ffd23a' : '#ff8a2a'));
})), b: 'vh', v: -8, solid: 1, top: 18, tx: [-9, 4], anim: 1, face: 1, fps: 5 });
hz('pelotaCricket', { f: () => mkBall({ r: 4, c: '#c8303a', k: 'temari' }), b: 'rl', v: 46, bh: 14, k: 'launch', s: 1 });
hz('guirnalda', { f: () => [S(44, 13, (w, h) => { for (let i = 0; i < w; i++) { const y = rd(sin(i / (w - 1) * PI) * 6); EB(i - 1, y, 3, 3, i % 4 < 2 ? '#ff8a2a' : '#ffd23a'); if (i % 11 === 5) { R(i, y + 2, 1, 6, '#3f9a52'); EB(i - 1, y + 7, 3, 3, '#e8455a'); } } }, { ol: null })], b: 'hg', y: [6, 6], hb: [30, 11], k: 0, s: 0 });
hz('chaiwala', { f: () => [0, 1].map(k => S(20, [28, 2], () => { g.drawImage(mkPerson({ top: '#fff4d8', bot: '#8a5a3c', hair: '#2b2440', skin: SKINS[3], stache: 1 })[0], 0, 0); R(13, 13, 6, 6, '#b8b8c8'); R(13, 13, 6, 1, '#e9e6ef'); L(19, 14, 20, 12 - k, '#b8b8c8'); R(15, 11, 2, 2, '#b8b8c8'); if (k) { P(16, 8, '#fff'); P(17, 6, '#fff'); } })), b: 'st', k: 0, s: 0, hb: [12, 20], fps: 2, door: 1 });
/* ---- 43 Atenas ---- */
hz('lechuza', { f: () => bird('lec', { L: 8, H: 7, c: '#b89a6a', wing: '#8a6a42', belly: '#f0dcb0', beak: 1, beakC: '#e8b84a', eye: '#ffd23a', legC: '#e8b84a' }).fly, b: 'sw', k: 'flee', s: 1 });
hz('evzone', { f: () => P_({ top: '#fff', dress: '#fff', dress2: '#e9e6ef', bot: '#fff', hair: '#2b2440', hat: ['fez', '#b8323f'], shoe: '#b8323f', skin: SKINS[1], stache: 1 }, [1, 2]), b: 'st', k: 0, s: 0, hb: [8, 20], fps: 1.4 });
hz('tortugaGr', { f: () => [0, 1].map(k => S(14, 8, (w, h) => { EB(1, 0, 10, 7, '#8a7a3a'); for (const [x, y] of [[3, 2], [6, 1], [8, 3]]) R(x, y, 2, 2, '#c8b060'); EB(10, 3, 4, 4, '#a8a060'); P(12, 4, INK); R(2 + k, 6, 2, 2, '#a8a060'); R(8 - k, 6, 2, 2, '#a8a060'); })), b: 'wk', v: 4, k: 0, s: 1, fps: 2 });
hz('aceituna', { f: () => mkBall({ r: 5, c: '#5a7a3a', k: 'rock', m: '#e8453a' }), b: 'rl', v: 30, bh: 5, k: 'launch', s: 1 });
hz('discobolo', { f: () => [0, 1].map(k => S(18, [26, 2], (w, h) => { R(2, h - 5, 14, 5, '#d9d0b8'); R(2, h - 5, 14, 1, '#f4eede'); R(6, 9, 5, 8, '#f4f0e8'); R(6, 16, 2, 5, '#f4f0e8'); R(9, 16, 2, 5, '#f4f0e8'); EB(6, 3, 5, 6, '#f4f0e8'); R(6, 2, 5, 2, '#d9d4c8'); if (k) { L(11, 10, 16, 5, '#f4f0e8', 2); EB(14, 1, 5, 5, '#c8b060'); } else { L(6, 10, 1, 7, '#f4f0e8', 2); EB(-2, 3, 5, 5, '#c8b060'); } })), b: 'sh', per: 2.4, proj: 'discoTiro', k: 0, s: 0, hb: [10, 20], fps: 1 });
hz('discoTiro', { f: () => [S(7, 3, () => { EB(0, 0, 7, 3, '#c8b060'); R(2, 0, 3, 1, '#f0dc90'); })], b: 'proj', k: 'smash', s: 1 });
/* ---- 44 Venecia ---- */
hz('gondola', { f: () => [S(48, [9, 9], (w, h) => { PG([[0, 0], [5, 4], [w - 6, 4], [w, -3], [w - 3, 6], [w - 10, h], [8, h], [2, 5]], '#2b2440'); R(4, 4, w - 12, 1, GOLD); PG([[w - 2, -8], [w + 1, -5], [w - 2, -2]], '#c9c4d6'); R(w - 3, -8, 2, 9, '#c9c4d6'); R(0, -4, 2, 5, '#2b2440'); R(14, 1, 10, 3, '#b8323f'); R(14, 1, 10, 1, '#e05a6a'); })], b: 'boat', top: 6, tx: [-20, 18] });
hz('mascara', { f: () => [0, 1].map(k => S(12, [9, 5], () => { EB(1, 0, 10, 8, '#fff4d8'); PG([[1, 4], [6, 9], [11, 4]], '#fff4d8'); R(3, 2, 2, 2, INK); R(7, 2, 2, 2, INK); R(1, 0, 10, 1, GOLD); P(6, 5, GOLD); L(10, 0, 12 + k, -5, '#b84ad0', 2); L(9, 0, 9 + k, -5, '#e8455a'); })), b: 'fl', v: 18, y: [6, 36], amp: 6, k: 'launch', s: 1, fps: 3 });
hz('palina', { f: () => [S(5, 24, (w, h) => { for (let j = 0; j < h; j++) R(0, j, 5, 1, ((j + 2) >> 2) % 2 ? '#fff4d8' : '#c8303a'); R(0, 0, 1, h, '#00000030'); EB(0, -2, 5, 5, GOLD); })], b: 'st', k: 0, s: 1 });
hz('murano', { f: () => [S(9, 13, (w, h) => { EB(0, 4, 9, 9, (i, j) => (i + j * 2) % 5 < 2 ? '#3ac8d8' : (i * 3 + j) % 7 < 2 ? '#ff8fab' : '#59a8ff'); R(3, 0, 3, 5, '#59a8ff'); R(2, 0, 5, 1, '#bfeaff'); P(2, 6, '#fff'); R(2, h - 1, 5, 1, '#2f6a9a'); })], b: 'st', k: 'smash', s: 0, p: 1, coins: 2 });
hz('gondolero', { f: () => P_({ top: '#fff', top2: '#2b2440', bot: '#2b2440', hair: '#4a3228', hat: ['straw', '#e9c46a', '#b8323f'], skin: SKINS[1] }, [0, 0]), b: 'st', k: 0, s: 0, door: 1 });
/* ---- 45 Estambul ---- */
hz('simitci', { f: () => P_({ top: '#fff', bot: '#3a3348', apron: '#b8323f', prop: 'tray', stache: 1, hair: '#2b2440', hat: ['fez', '#b8323f'], skin: SKINS[1] }, [0, 0]), b: 'st', k: 0, s: 0, door: 1 });
hz('simit', { f: () => mkBall({ r: 5, c: '#c8843a', k: 'donut' }), b: 'rl', v: 28, k: 'launch', s: 1 });
hz('tranviaIst', { f: () => [mkCar({ c: '#c8303a', c2: '#fff4d8', k: 'tram', L: 58, stripe: '#fff4d8', text: 'T2', textC: '#fff4d8', heads: SKINS })], b: 'vh', v: -34, solid: 1 });
hz('nazar', { f: () => [S(40, 16, (w, h) => { L(0, 1, w - 1, 1, '#d9d4c8'); for (const x of [5, 19, 33]) { R(x, 1, 1, 3, '#d9d4c8'); EB(x - 4, 4, 9, 10, '#2f5ad0'); EB(x - 2, 6, 5, 6, '#fff'); EB(x - 1, 7, 3, 4, '#59c8f0'); P(x, 9, INK); } }, { ol: null })], b: 'hg', y: [6, 6], hb: [26, 12], k: 0, s: 0 });
hz('dondurma', { f: () => [0, 1, 2].map(k => S(22, [30, 4], (w, h) => { g.drawImage(mkPerson({ top: '#b8323f', top2: GOLD, bot: '#2b2440', hair: '#2b2440', hat: ['fez', '#b8323f'], stache: 1, skin: SKINS[1] })[0], 6, 2); R(0, h - 12, 9, 12, '#c9c4d6'); R(0, h - 12, 9, 2, '#e9e6ef'); const t = k === 2 ? 20 : k ? 8 : 3; L(8, h - 13, 4, h - 13 - t, '#8a8aa0', 2); EB(2, h - 18 - t, 5, 5, '#fff4d8'); PG([[2, h - 14 - t], [4.5, h - 10 - t], [7, h - 14 - t]], '#e8a84a'); })), b: 'pp', per: 2.1, duty: .4, hbA: [9, 30], hbI: [14, 18], k: 0, s: 0 });
hz('alfombraR', { f: () => [S(16, 11, (w, h) => { for (const [x, y, c] of [[0, 5, '#b8323f'], [8, 5, '#33407a'], [4, 0, '#2a7a8a']]) { EB(x, y, 8, 6, c); EB(x + 2, y + 1, 4, 4, '#e8b84a'); P(x + 3, y + 2, c); } })], b: 'st', k: 'launch', s: 1 });
/* ---- 46 Dubái ---- */
hz('superauto', { f: () => [mkCar({ c: '#ffd23a', c2: '#c8962a', k: 'conv', L: 52, H: 16, seat: '#2b2440' })], b: 'vh', v: 0, solid: 1 });
hz('halcon', { f: () => bird('hal', { L: 10, H: 6, c: '#8a6a4a', wing: '#5a4030', belly: '#f4ecd8', beak: 2, beakC: '#ffd23a', eye: '#ffd23a', legC: '#ffd23a', tailC: '#5a4030' }).fly, b: 'sw', k: 'flee', s: 1 });
hz('remolino', { f: () => [0, 1, 2].map(k => S(17, [30, 2], (w, h) => { EB(3, h - 3, 11, 3, '#e8c078'); if (k) { const t = k === 2 ? 26 : 8; for (let j = 0; j < t; j += 2) { const ww = 3 + j * (k === 2 ? .5 : .4); R(8 - ww / 2 + sin(j * .9) * 2, h - 3 - j, ww, 1, j % 4 ? '#e8c078' : '#f8dca0'); } } }, { ol: null })), b: 'pp', per: 2.5, duty: .4, hbA: [10, 26], hbI: [0, 0], k: 0, s: 0 });
hz('lingote', { f: () => [S(13, 7, (w, h) => { PG([[2, 0], [11, 0], [13, h], [0, h]], GOLD); PG([[2, 0], [11, 0], [10, 2], [3, 2]], '#fff8c8'); R(1, h - 1, 11, 1, '#c8962a'); P(9, 3, '#fff8c8'); })], b: 'st', k: 'smash', s: 1, p: 1, coins: 3 });
/* ---- 47 Tallin ---- */
hz('armadura', { f: () => [S(13, [24, 2], (w, h) => { R(1, h - 3, 11, 3, '#8a8aa0'); R(4, 8, 5, 8, '#b8b8c8'); R(4, 8, 1, 8, '#e9e6ef'); R(4, 15, 2, 6, '#9a9ab0'); R(7, 15, 2, 6, '#9a9ab0'); EB(4, 1, 5, 7, '#b8b8c8'); R(5, 4, 3, 1, INK); R(6, -2, 1, 3, '#e03a3a'); R(2, 8, 2, 6, '#9a9ab0'); R(9, 8, 2, 6, '#9a9ab0'); R(11, 0, 1, h - 3, '#8a5a3c'); PG([[10, 0], [11.5, -3], [13, 0]], '#e9e6ef'); EB(0, 10, 5, 6, '#c8303a'); P(2, 12, GOLD); })], b: 'st', k: 0, s: 0, hb: [9, 20] });
hz('rueda', { f: () => mkBall({ r: 7, c: '#8a5a3c', k: 'wheel' }), b: 'rl', v: 34, k: 'launch', s: 1 });
hz('balaCanon', { f: () => mkBall({ r: 4, c: '#3a3348', k: 'rock', m: '#9a94b0' }), b: 'rl', v: 50, bh: 8, k: 'launch', s: 1 });
hz('juglar', { f: () => P_({ top: '#3f8a5a', top2: '#ffd23a', bot: '#b8323f', hair: '#c8a060', hat: ['feather', '#3f8a5a', '#e03a3a'], prop: 'guitar', skin: SKINS[0] }, [0, 1]), b: 'st', k: 0, s: 0, fps: 3, door: 1 });
cart('almendras', '#b8323f', '#fff4d8', '#8a5a3c', ['#c8843a', '#a86a2a']);
