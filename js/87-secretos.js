'use strict';
/* ============ Mundos secretos, primera parte: Órbita violeta, Bahía coral e Islas resorte ============
   Acá está lo de la calle: un fondo propio en movimiento (PAISAJE) y las criaturas y objetos de cada mundo.
   Los otros seis están en 88-secretos2.js y 89-secretos3.js. Los caminos y los tramos de calle, en 99-secreto-*.js. */

/* ---------- herramientas ---------- */
const SX = {
  // obstáculos: quieto chico (se salta), quieto ancho (se pisa), barra (se desliza), flotante (monedas), picada, manso, caminante
  chico: (id, fn, s) => hz(id, { f: () => [S(13, 14, fn)], b: 'st', k: 0, s: s || 0 }), ancho: (id, fn) => hz(id, { f: () => [S(20, 13, fn)], b: 'st', k: 0, s: 1 }),
  barra: (id, fn) => hz(id, { f: () => [0, 1].map(k => S(38, 22, (w, h) => fn(w, h, k), { ol: null })), b: 'hg', y: [0, 0], hb: [14, 8], by: 7, k: 0, s: 0, fps: 8 }),
  flota: (id, w, h, fn) => hz(id, { f: () => [0, 1].map(k => S([w, 2], [h, 2], () => fn(k))), b: 'fl', v: 22, y: [15, 18], ry: 15, hb: [w - 3, min(4, h - 2)], amp: 2, k: 'smash', s: 1, coins: 3, fps: 4 }),
  picada: (id, w, h, fn) => hz(id, { f: () => [0, 1].map(k => S([w, 2], [h, 2], () => fn(k))), b: 'sw', k: 'flee', s: 1, hb: [w - 6, h - 4] }),
  manso: (id, w, h, fn, x = {}) => hz(id, { f: () => [0, 1].map(k => S([w, 2], [h, 2], () => fn(k))), b: 'st', k: 'flee', s: 1, fps: 3, ...x }),
  camina: (id, w, h, fn, x = {}) => hz(id, { f: () => [0, 1].map(k => S([w, 3], [h, 3], () => fn(k))), b: 'wk', v: 40, k: 'flee', s: 1, fps: 8, hb: [w - 5, h - 3], ...x }),
  color: {}
};
// colores del cartel de paso de cada mundo
Object.entries({24: ['#e8455a', '#5ae8ff'], 25: ['#1a8a9a', '#5ae0d8'], 26: ['#4a7ae8', '#ffd23a'], 27: ['#5a4ac8', '#7dffd8'], 28: ['#6a3420', '#ffd05a'], 29: ['#2f6a4a', '#8dff8a'], 30: ['#22704a', '#ffd05a'], 48: ['#5a2a8a', '#ffd05a'], 49: ['#d8401a', '#ff8a2a']}).forEach(([i, [paint, light]]) => { SX.color[i] = { paint, light }; });
{ const p0 = passage291; passage291 = function (u, up) { const c = SX.color[z]; if (!c || barrios[z]) return p0(u, up); barrios[z] = c; try { p0(u, up); } finally { delete barrios[z]; } }; } // el cartel de paso usa los colores del barrio, que estos mundos no tienen

/* ==================== 24 · ÓRBITA VIOLETA · la base lunar ==================== */
{
  const M = '#b8b2d4', MD = '#7a7298', ML = '#ece8ff', IK = '#1c1838', C = '#5ae8ff', RJ = '#ff5a7a', AM = '#ffd24a';
  SX.chico('tuboOxigeno', (w, h) => { EB(1, 0, 11, 6, ML); R(1, 3, 11, h - 3, M); R(1, 3, 3, h - 3, ML); R(9, 3, 3, h - 3, MD); R(1, 6, 11, 2, RJ); R(5, 0, 3, 2, MD); txt('O', 5, 9, IK); });
  gush('chorroPlasma', '#7a7298', '#8a5aff', '#c8f8ff', 2.4);
  MU.rueda('robotBola', 7, (u, v, r) => r > 40 ? MD : v > -2 && v < 2 ? RJ : u > 1 && u < 5 && v < -2 ? C : ML, { v: 30 });
  SX.picada('ovniCaza', 22, 10, k => { EB(6, 0, 10, 8, C); EB(8, 1, 4, 3, '#fff'); EB(0, 3, 22, 6, M); R(2, 5, 18, 1, ML); for (let i = 0; i < 4; i++) R(3 + i * 5, 7, 2, 1, (i + k) % 2 ? AM : RJ); });
  SX.camina('roboRata', 15, 9, k => { EB(0, 1, 12, 7, M); EB(9, 2, 6, 5, ML); P(12, 3, RJ); R(1, 7, 4, 2, IK); R(8, 7, 4, 2, IK); P(2 + k, 8, C); P(9 + k, 8, C); L(0, 4, -3, 2 + k, MD); R(3, 0, 1, 2, MD); P(3, -1, k ? C : RJ); });
  MU.rasa('cometita', 20, 8, k => { EB(0, 1, 7, 6, '#fff'); EB(1, 2, 4, 3, C); PG([[5, 0], [20, 3 + k], [5, 7]], '#8a6aff'); PG([[5, 2], [14, 3 + k], [5, 6]], '#c8f8ff'); });
  SX.manso('alienBebe', 13, 12, k => { EB(1, 2 + k, 11, 9 - k, '#7dff9a'); EB(3, 3 + k, 3, 4, IK); EB(7, 3 + k, 3, 4, IK); P(4, 4 + k, '#fff'); P(8, 4 + k, '#fff'); L(4, 2 + k, 3, -1 + k, '#5ad07a'); L(9, 2 + k, 10, -1 + k, '#5ad07a'); P(3, -1 + k, AM); P(10, -1 + k, AM); R(5, 8 + k, 3, 1, '#2f8a4a'); });
  MU.calle(24, { low: ['alienBebe', 'tuboOxigeno'], move: ['robotBola', 'roboRata'], air: ['ovniCaza'] });
  const cr = x => 20 + 12 * MU.tri(x / 640 * 4 + .1) + 9 * MU.tri(x / 640 * 9 + .4) + 4 * MU.tri(x / 640 * 23); // sierra lunar con cúpulas habitadas y un cohete que despega
  PAISAJE[24] = { id: 24, per: 640, h: 96, k: .1, off: 30, pinta(w, h) {
    MU.sierra(w, h, x => cr(x) + 12, (x, y, d) => d === 0 ? '#a89ae0' : MU.cara(cr, x, d) ? '#6a5ab0' : '#4a3d8c');
    MU.sierra(w, h, x => 17 + 5 * sin(x / w * PI * 6) + 2 * sin(x / w * PI * 22), (x, y, d) => d === 0 ? '#c8b8f8' : (x * 3 + y * 5) % 13 === 0 ? '#5a4a98' : '#7a69bc'); for (const [x, r] of [[60, 16], [250, 22], [410, 14], [560, 20]]) { EB(x - r, h - 12, r * 2, 6, '#4a3d8c'); EB(x - r + 1, h - 11, r * 2 - 2, 4, '#5a4a9a'); R(x - r + 2, h - 7, r * 2 - 4, 1, '#d8c8ff'); }
    for (const [x, r] of [[140, 22], [176, 15], [330, 26], [480, 18]]) { EB(x - r, h - 16 - r, r * 2, r * 2, (i, j) => j > r ? null : i < r * .5 ? '#c8f4ff' : '#7ac8f0'); R(x - r - 1, h - 17, r * 2 + 2, 7, M); R(x - r - 1, h - 17, r * 2 + 2, 1, ML); for (let q = -r + 4; q < r - 3; q += 6) R(x + q, h - 14, 3, 2, AM); R(x, h - 17 - r, 1, r, '#5aa0d0'); R(x - r + 3, h - 17 - r / 2, r * 2 - 6, 1, '#5aa0d0'); EB(x - 5, h - 23, 5, 6, '#3fae5a'); EB(x + 2, h - 24, 6, 7, '#5ad07a'); R(x, h - 24 - r, 1, 7, ML); P(x, h - 25 - r, RJ); }
    R(191, h - 14, 113, 3, M); R(191, h - 14, 113, 1, ML); R(236, h - 58, 3, 46, MD); for (let y = h - 56; y < h - 14; y += 6) { L(238, y, 246, y + 5, MD); R(246, y, 2, 6, MD); } R(238, h - 40, 12, 2, MD); // torre de lanzamiento
    for (const x of [400, 580]) { R(x, h - 30, 2, 20, MD); EB(x - 11, h - 46, 24, 18, ML); EB(x - 8, h - 43, 18, 12, M); L(x, h - 37, x + 8, h - 48, IK); P(x + 8, h - 48, RJ); }
  }, vivo(x, y, h) {
    const u = (t % 14) / 14, e = u < .35 ? 0 : (u - .35) ** 2 * 420, X = x + 258, Y = y + h - 14 - e;
    if (Y > -40) { if (u > .3) for (let i = 0; i < 9; i++) EB(X - 6 + sin(i * 9 + t * 5) * (4 + i), Y + i * 5 - 1, 5 + i, 5, i < 3 ? '#ffd24a' : '#ffffff' + ['', '', '', 'b0', '90', '70', '58', '40', '28'][i]); PG([[X - 5, Y - 24], [X, Y - 36], [X + 5, Y - 24]], RJ); R(X - 5, Y - 24, 10, 22, ML); R(X + 2, Y - 24, 3, 22, M); EB(X - 3, Y - 20, 5, 5, '#2a6ab0'); PG([[X - 5, Y - 9], [X - 10, Y], [X - 5, Y - 2]], RJ); PG([[X + 5, Y - 9], [X + 10, Y], [X + 5, Y - 2]], RJ); }
    for (const [a, s] of [[370, 1], [520, 1.6]]) { const q = (t * 9 * s) % 90, b = abs(sin(t * 1.4 * s)) * 12; EB(x + a + q, y + h - 22 - b, 6, 6, '#fff'); R(x + a + q + 2, y + h - 20 - b, 4, 2, AM); R(x + a + q, y + h - 16 - b, 6, 5, ML); R(x + a + q, y + h - 11 - b, 2, 3, ML); R(x + a + q + 4, y + h - 11 - b, 2, 3, ML); } // astronautas a los saltos
    if (fl(t * 2) % 2) for (const a of [140, 330, 480]) P(x + a, y + h - 39, '#fff');
  } };
}

/* ==================== 25 · BAHÍA CORAL · el naufragio ==================== */
{
  const W1 = '#8a5a34', WD = '#5a3620', WL = '#c08a50', IK = '#101c34', OR = '#ffc83a', AL = '#3fa86a', TE = '#5ae0d8';
  const alga = (x, y, n, c = AL) => { for (let i = 0; i < n; i++) R(x + rd(sin(i * .9) * 1.4), y - i * 2, 2, 2, c); };
  SX.ancho('cofreAbierto', (w, h) => { PG([[1, 6], [3, 0], [18, 0], [19, 6]], WD); EB(3, 2, 14, 8, OR); for (const [x, y] of [[5, 4], [9, 2], [13, 4]]) P(x, y, '#fff8c0'); P(7, 4, '#ff5a7a'); P(12, 3, TE); R(0, 6, 20, h - 6, W1); R(0, 6, 20, 1, WL); for (const x of [2, 16]) R(x, 6, 2, h - 6, OR); R(9, 7, 3, 3, OR); });
  SX.picada('mantaRaya', 26, 12, k => { PG([[13, 0], [26, k ? 9 : 4], [17, 8], [13, 12], [9, 8], [0, k ? 9 : 4]], '#3a5a9a'); PG([[13, 2], [20, 6], [13, 9], [6, 6]], '#5a80c8'); P(10, 3, '#fff'); P(16, 3, '#fff'); L(13, 10, 24, 12, '#3a5a9a'); });
  SX.flota('caballitoMar', 11, 16, k => { EB(3, 0, 7, 6, OR); R(8, 3, 4, 2, OR); P(8, 2, IK); EB(2, 5, 7, 7, '#ffb03a'); PG([[3, 1], [1, 4], [2, 8]], '#ff7a3a'); L(4, 11, 5, 14 + k, OR, 2); L(5, 14 + k, 8, 14, OR); PG([[2, 6], [-1, 7 + k], [2, 10]], '#ffe08a'); });
  hz('pulpito', { f: () => [0, 1].map(k => S([15, 1], [13, 2], () => { EB(2, 0, 12, 10, '#e86ab0'); EB(4, 1, 5, 4, '#ffa8d8'); R(5, 5, 2, 2, IK); R(9, 5, 2, 2, IK); P(7, 8, '#a83a7a'); for (let i = 0; i < 4; i++) L(3 + i * 3, 9, 1 + i * 4 + (k ? 1 : -1), 13, '#c84a92', 2); })), b: 'hp', v: 24, bh: 16, per: .9, k: 'flee', s: 1, hb: [10, 9] });
  MU.rasa('morena', 26, 8, k => { TL([[24, 5 - k], [17, 3 + k], [10, 5 - k], [5, 4]], '#5a9a3a', 4); EB(0, 1, 9, 6, '#7ac04a'); P(3, 2, OR); R(0, 5, 5, 1, IK); P(1, 4, '#fff'); });
  SX.manso('estrellaMar', 13, 11, k => { PG([[6.5, 0], [8, 4], [13, 4], [9, 7], [11, 11], [6.5, 9], [2, 11], [4, 7], [0, 4], [5, 4]], '#ff7a5a'); P(5, 5, IK); P(8, 5, IK); if (k) P(6, 7, IK); for (const [x, y] of [[6, 2], [3, 5], [10, 5], [4, 9], [9, 9]]) P(x, y, '#ffc0a0'); });
  MU.calle(25, { low: ['cofreAbierto', 'estrellaMar'], move: ['pulpito'], air: ['caballitoMar', 'mantaRaya'] });
  const ar = x => 24 + 9 * sin(x / 640 * PI * 6 + 1) + 6 * sin(x / 640 * PI * 14) + 3 * sin(x / 640 * PI * 34); // arrecife y las ruinas de una ciudad hundida
  PAISAJE[25] = { id: 25, per: 640, h: 104, k: .1, off: 40, pinta(w, h) {
    MU.sierra(w, h, x => ar(x) + 20, (x, y, d) => d === 0 ? '#3aa0c8' : '#1f6ea8'); const rng = RNG(2525), P1 = '#5aa8c8', P2 = '#8ad0e0', P3 = '#2f7aa4';
    const col = (x, a, rota) => { R(x - 2, h - 24, 13, 4, P1); for (let y = h - 24 - a; y < h - 24; y++) R(x + (rota ? fl((h - y) / 26) : 0), y, 9, 1, P1); R(x + 1, h - 24 - a, 2, a, P2); R(x + 6, h - 24 - a, 2, a, P3); if (!rota) R(x - 2, h - 27 - a, 13, 4, P2); };
    for (let i = 0; i < 5; i++) col(236 + i * 21, 46); R(230, h - 80, 108, 7, P1); R(230, h - 80, 108, 2, P2); PG([[228, h - 80], [284, h - 100], [340, h - 80]], P1); PG([[228, h - 80], [284, h - 100], [284, h - 97], [240, h - 80]], P2); EB(277, h - 93, 14, 11, P3); // el templo
    col(120, 30, 1); col(146, 18, 1); col(520, 34, 1); EB(540, h - 40, 26, 28, P1); EB(545, h - 36, 6, 7, P3); EB(556, h - 36, 6, 7, P3); R(549, h - 24, 10, 2, P3); R(548, h - 42, 10, 3, P2); // cabeza de estatua
    MU.sierra(w, h, x => ar(x) - 6, (x, y, d) => d === 0 ? '#6ac0c8' : (x * 5 + y * 3) % 11 === 0 ? '#2a6a9a' : '#2f80ac');
    for (let x = 6; x < w; x += rng.i(13, 26)) { const y = h - ar(x) + 8, c = rng.pick(['#e85a90', '#ff9a5a', '#b86ae0', '#ffd05a', '#ff7ab8']), a = rng.i(8, 20), k = rng.i(0, 2); if (k === 0) { L(x, y, x, y - a, c, 2); for (const d of [-1, 1]) L(x, y - a * .4, x + d * 5, y - a * .8, c, 2); } else if (k === 1) { EB(x - 6, y - a * .6, 13, a * .7, c); for (let q = -4; q < 6; q += 3) R(x + q, y - a * .5, 1, 5, dk(c, .25)); } else for (let q = 0; q < 3; q++) R(x + q * 4, y - a + q * 3, 3, a, q % 2 ? lt(c, .2) : c); }
  }, vivo(x, y, h) { // bosque de algas, medusas y un cardumen
    for (const q of [40, 90, 190, 390, 460, 600]) { const n = 13 + q % 5; for (let i = 0; i < n; i++) { const a = x + q + sin(t * 1.4 + i * .35 + q) * i * .55, b = y + h - 14 - i * 5; R(a, b, 3, 5, '#1f7a6a'); if (i % 2) R(a + 3, b + 1, 4, 2, '#2f9a7a'); else R(a - 4, b + 1, 4, 2, '#2f9a7a'); } }
    for (let i = 0; i < 3; i++) { const a = x + 160 + i * 190, b = y + 24 + i * 9 + sin(t * .8 + i * 2) * 12; EB(a, b, 15, 11, '#ffb0e8a0'); EB(a + 2, b + 1, 7, 4, '#fff0fa'); for (let q = 0; q < 4; q++) L(a + 2 + q * 4, b + 9, a + 2 + q * 4 + sin(t * 2 + q) * 2, b + 19, '#ff9ae0a0'); }
    const s = (t * 14) % 820 - 90; for (let i = 0; i < 9; i++) EB(x + s - (i * 17) % 50, y + 40 + (i * 11) % 26, 6, 3, '#d8f8ff');
  } };
}

/* ==================== 26 · ISLAS RESORTE · el cuarto de juegos ==================== */
{
  const IK = '#3a2a5a', RO = '#ff5a6a', AZ = '#4a9aff', AM = '#ffd23a', VE = '#5ad06a', MA = '#c88a4a', ML = '#eab878', MD = '#8a5a34';
  const cubo = (x, y, s, c, l) => { R(x, y, s, s, c); R(x, y, s, 2, lt(c, .4)); R(x + s - 2, y, 2, s, dk(c, .2)); R(x, y + s - 2, s, 2, dk(c, .25)); if (l) txt(l, x + fl(s / 2), y + fl(s / 2) - 2, '#fff', 1, .5); };
  SX.chico('cuboLetra', () => cubo(0, 1, 13, RO, 'A'));
  SX.barra('collarCuentas', (w, h) => { for (const x of [1, 33]) { R(x, 0, 4, h, MA); R(x, 0, 1, h, ML); EB(x - 1, -1, 6, 6, RO); } for (let i = 0; i < 8; i++) { const x = 4 + i * 4, y = 4 + rd(sin((i + .5) / 8 * PI) * 7); EB(x, y, 5, 5, [RO, AM, AZ, VE][i % 4]); P(x + 1, y + 1, '#fff'); } });
  MU.rueda('pelotaPlaya', 7, (u, v) => [RO, '#fff', AZ, '#fff', AM, '#fff'][fl((Math.atan2(v, u) + PI) / (PI * 2) * 6) % 6], { v: 26, bh: 22 });
  SX.picada('avionPapel', 22, 10, k => { PG([[0, 6], [22, 0], [12, 10]], '#fff'); PG([[0, 6], [22, 0], [9, 7]], '#d8e4f8'); PG([[9, 7], [22, 0], [12, 10]], '#b8c8e8'); if (k) R(20, 8, 4, 1, '#ffffffa0'); });
  SX.flota('pezGloboFiesta', 15, 14, k => { EB(0, 0, 13, 11, '#ff9ad0'); EB(2, 1, 5, 4, '#ffd8ee'); PG([[12, 5], [16, 2], [16, 9]], '#ff6ab0'); P(4, 4, IK); R(6, 11, 1, 2, '#ff6ab0'); L(6, 12, 7 + k, 15, '#fff'); });
  SX.camina('ratonCuerda', 16, 11, k => { EB(1, 3, 12, 8, '#b8b8d8'); EB(0, 4, 6, 6, '#d8d8f0'); EB(3, 0, 5, 5, '#ff9ac0'); P(1, 6, IK); P(-1, 7, RO); R(3, 10, 2, 1, IK); R(9, 10, 2, 1, IK); L(12, 6, 15, 6, AM); for (const d of [k ? -3 : -1, k ? 3 : 1]) R(15, 6 + d - (d > 0 ? 2 : 0), 2, 2, AM); L(13, 9, 18, 10 - k * 2, '#ff9ac0'); });
  MU.rasa('cometaRas', 24, 10, k => { PG([[0, 5], [7, 0], [14, 5], [7, 10]], RO); PG([[0, 5], [7, 0], [7, 5]], AM); PG([[7, 5], [14, 5], [7, 10]], AZ); L(14, 5, 18, 4 + k * 2, '#fff'); L(18, 4 + k * 2, 24, 6 - k * 2, '#fff'); R(17, 3 + k * 2, 2, 2, VE); R(21, 4, 2, 2, AM); });
  SX.manso('soldadito', 11, 16, k => { R(2, 0, 7, 5, IK); R(2, 4, 7, 1, AM); R(3, 5, 5, 3, '#ffd8b0'); P(4, 6, IK); P(6, 6, IK); R(2, 8, 7, 4, RO); R(5, 8, 1, 4, '#fff'); R(3, 12, 2, 3, AZ); R(6, 12, 2, 3, AZ); R(1, 15, 9, 1, VE); L(9, 8, 10, 2 + k, MD); });
  MU.adorno('trompo', 16, 17, () => { R(7, 0, 2, 4, ML); EB(0, 3, 16, 9, RO); R(0, 6, 16, 2, AM); PG([[3, 11], [13, 11], [8, 17]], AZ); });
  MU.calle(26, { low: ['cuboLetra', 'soldadito'], move: ['pelotaPlaya', 'ratonCuerda'], air: ['avionPapel', 'pezGloboFiesta'] });
  PAISAJE[26] = { id: 26, per: 660, h: 150, k: .1, off: 20, pinta(w, h) { // archipiélago flotante con cascadas y resortes entre islas
    const isla = (x, y, r, c = '#6ad86a') => { PG([[x - r, y], [x + r, y], [x + r * .55, y + r * .5], [x + r * .1, y + r * .95], [x - r * .45, y + r * .55]], '#c87a5a'); PG([[x - r, y], [x - r * .1, y], [x + r * .1, y + r * .95], [x - r * .45, y + r * .55]], '#e89a72'); for (let q = -r + 6; q < r - 6; q += 9) R(x + q, y + 6 + abs(q * 7) % 9, 4, 1, '#a85c44'); EB(x - r - 1, y - 5, r * 2 + 2, 11, c); EB(x - r + 2, y - 5, r * 2 - 6, 5, lt(c, .35)); };
    const res = (x, y0, y1) => { for (let y = y0; y < y1; y += 4) L(x - 5, y, x + 5, y + 2, '#c8d0e8', 2); R(x - 6, y0 - 2, 13, 3, '#ff5a6a'); }, arb = (x, y) => { R(x, y - 11, 3, 11, '#8a5a3c'); EB(x - 7, y - 24, 17, 16, '#3fae6a'); EB(x - 5, y - 23, 9, 7, '#7ae08a'); };
    isla(70, 74, 44); res(120, 60, 112); isla(166, 112, 40, '#8ae06a'); isla(290, 58, 60); res(366, 50, 100); isla(410, 100, 34, '#ffb0d8'); isla(520, 70, 52); isla(612, 116, 30, '#8ae06a'); res(576, 66, 112);
    arb(50, 70); arb(98, 72); arb(500, 66); arb(180, 108); for (const [x, y, c] of [[270, 54, '#ff6a7a'], [312, 54, '#ffd23a'], [540, 66, '#6ab8ff'], [400, 96, '#c88aff']]) { R(x - 8, y - 17, 17, 17, c); R(x - 8, y - 17, 3, 17, '#ffffff50'); PG([[x - 11, y - 17], [x, y - 30], [x + 12, y - 17]], '#fff'); PG([[x, y - 30], [x + 12, y - 17], [x + 4, y - 17]], '#d8e4f8'); R(x - 2, y - 8, 5, 8, '#8a5a3c'); EB(x - 2, y - 15, 5, 5, '#fff8c0'); }
    EB(280, h - 34, 100, 40, '#ffffff90'); EB(60, h - 26, 130, 40, '#ffffff90'); EB(440, h - 28, 150, 40, '#ffffff90');
  }, vivo(x, y) { // cascadas, globos y una pelota que rebota de isla en isla
    for (const [a, b, n] of [[250, 60, 74], [548, 72, 64], [88, 76, 60]]) { for (let i = 0; i < n; i += 2) R(x + a, y + b + i, 5 + i / n * 3, 2, (i + fl(t * 30)) % 8 < 4 ? '#bff0ff' : '#8ad8ff'); for (let i = 0; i < 4; i++) EB(x + a - 6 + i * 4 + sin(t * 6 + i) * 2, y + b + n - 3, 7, 6, '#ffffffb0'); }
    for (let i = 0; i < 4; i++) { const a = x + ((t * (5 + i) + i * 170) % 660), b = y + 18 + (i * 29) % 50 + sin(t + i) * 6, c = ['#ff5a6a', '#ffd23a', '#4a9aff', '#c86ae8'][i]; EB(a, b, 17, 20, c); EB(a + 3, b + 2, 5, 9, '#ffffff80'); R(a + 7, b, 3, 20, '#ffffff60'); L(a + 4, b + 19, a + 6, b + 25, '#fff'); L(a + 12, b + 19, a + 10, b + 25, '#fff'); R(a + 5, b + 25, 7, 5, '#c88a4a'); }
    const u = (t * .8) % 2, k = u < 1 ? u : 2 - u; EB(x + 115 + k * 40, y + 46 - sin(k * PI) * 36, 10, 10, '#ffd23a');
  } };
}
