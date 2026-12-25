'use strict';
/* ============ Temas 31 a 38 ============ */

/* ============ 31 · DALLAS ============ */
theme(31, {
  sun: [.24, .66, 15, '#ffe0a0'], tint: ['#ff7a4a', .08],
  far(w, h, a, b, c) {
    const by = h - 6; FAR.skyline(0, w, by, a, 311, 16, 52, '#ffd978');
    const x = rd(w * .3); R(x - 1, by - 92, 3, 92, b); R(x - 6, by - 72, 1, 72, b); R(x + 6, by - 72, 1, 72, b); R(x - 6, by - 72, 13, 1, b); E(x, by - 100, 11, 11, b); for (let q = 0; q < 14; q++) P(x + cos(q * PI / 7) * 8, by - 100 + sin(q * PI / 7) * 8, '#ffe9a8');
    const k = rd(w * .56), gr = '#6affa8'; R(k - 11, by - 104, 22, 110, b); PG([[k - 11, by - 104], [k - 5, by - 116], [k + 5, by - 116], [k + 11, by - 104]], b); R(k - 11, by - 104, 1, 104, gr); R(k + 10, by - 104, 1, 104, gr); L(k - 11, by - 104, k - 5, by - 116, gr); L(k + 10, by - 104, k + 5, by - 116, gr); R(k - 5, by - 116, 11, 1, gr);
    for (const u of [.8, .9]) { const d = rd(w * u); L(d - 9, by, d, by - 44, c); L(d + 9, by, d, by - 44, c); for (let j = 8; j < 40; j += 8) R(d - 9 + j * .2, by - j, 18 - j * .4, 1, c); }
  },
  mid: { k: 'city', lit: 1, max: .8 }, near: { k: 'low', h: 54 },
  walk: ['slab', '#c8b098', '#9a8068'], road: ['asphalt', '#4a4458'],
  bld: [{ p: 3, bay: 17, bays: [2, 3], fl: [1, 2], wall: 'woodH', cols: ['#c89a6a', '#a8744a', '#d8b888', '#8a5a3c', '#b8503a'], trim: '#fff4d8', frame: '#fff4d8', roof: 'step', base: 'shop', awn: .7, awnC: [['#b8323f', '#fff4d8'], ['#33407a', '#fff4d8']], signs: ['BBQ', 'SALOON', 'BOOTS', 'TEX-MEX', 'RODEO', 'STEAKS'], signC: ['#5a3a2a', '#7a2f3f'], balc: .5, balcFull: .6, rail: 'wood', railC: '#5a3a2a', pipe: 0, hsign: .3, tops: ['flag', 'tank'] },
  { p: 2, bays: [3, 4], fl: [2, 4], wall: 'brick', cols: ['#a8553a', '#8a4a3a', '#b86a4a'], trim: '#e8dcc8', roof: 'cornice', base: 'shop', awn: .6, signs: ['DINER', 'BANK', 'HATS', 'COFFEE'], tops: ['tank', 'ac', 'neon'], vsign: .3, vsignT: ['BAR', 'BBQ', 'HOTEL'], ledge: .4 },
  { p: 1, bays: [3, 4], fl: [5, 6], wall: 'glass', cols: ['#5a8ab8', '#4a7aa8', '#6a9ac8'], trim: '#c9d8e8', win: 'plain', roof: 'flat', base: 'shop', signs: ['OIL CO', 'BANK'], tops: ['ant', 'ac'], lit: .5, pipe: 0 }],
  plaza: [{ k: 'tree', c: ['#5a8a4a', '#7aa85a', '#a8c87a'], p: 2 }, { k: 'lamp', lk: 3, p: 1 }, { k: 'stall', c: ['#b8323f', '#fff4d8'], sign: 'BBQ', goods: ['#8a4a2a', '#c8743c'], who: { top: '#fff', apron: '#b8323f', hat: ['sombrero', '#c9a070'], stache: 1 }, p: 2 },
  { k: 'statue', c: '#b8a898', fig: () => { EB(-8, -12, 14, 9, '#8a6a4a'); EB(4, -15, 7, 7, '#8a6a4a'); L(1, -14, 14, -14, '#f4ecd8', 2); R(-7, -5, 2, 5, '#8a6a4a'); R(2, -5, 2, 5, '#8a6a4a'); }, p: 1 },
  { k: 'deco', spr: () => S(22, 46, (w, h) => { L(2, h, 10, 0, '#5a4a52', 2); L(20, h, 12, 0, '#5a4a52', 2); for (let j = 6; j < h; j += 8) { const q = j * .2; R(9 - q, j, 4 + q * 2, 1, '#5a4a52'); L(9 - q, j, 13 + q + 1.6, j + 8, '#3a3348'); } R(9, 0, 4, 3, '#b8323f'); }), p: 1 }, { k: 'bench', c: '#8a5a3c', p: 1 }],
  amb: ['dust', ['#f8dca0', '#e8c078'], 10],
  haz: { low: ['cactus', 'barril', 'armadillo', 'cono'], move: ['tumbleweed', 'armadillo'], air: ['stetson', 'cuervo'], pop: ['petroleo'], veh: ['toro', 'pickup'], plat: ['gatoDormido', 'cuervo'] },
  drop: { who: { hair: '#c8a060', top: '#b8323f', hat: ['sombrero', '#c9a070'] }, items: ['agua', 'maceta'], sh: '#5a3a2a' },
  traffic: [{ c: '#c8453a', k: 'classic', L: 50 }, { c: '#e9e6ef', k: 'van', L: 46 }],
  souv: ['bota texana', () => { R(3, 0, 5, 9, '#8a5a3c'); R(3, 0, 5, 1, '#c9a070'); PG([[3, 8], [10, 8], [11, 11], [3, 11]], '#8a5a3c'); R(3, 11, 8, 1, '#4a2a18'); R(3, 10, 2, 2, '#4a2a18'); P(5, 4, GOLD); P(6, 3, GOLD); P(6, 5, GOLD); P(7, 4, GOLD); R(4, 2, 3, 1, '#c9a070'); }]
});
/* ============ 32 · BERLÍN ============ */
theme(32, {
  sun: [.8, .3, 11, '#fff8e0'], clouds: 5,
  far(w, h, a, b, c) {
    const by = h - 6; FAR.skyline(0, w, by, a, 321, 10, 34);
    const x = rd(w * .34); PG([[x - 4, by], [x - 1, by - 92], [x + 2, by - 92], [x + 5, by]], b); E(x, by - 98, 8, 8, b); R(x - 8, by - 99, 17, 2, mix(b, '#fff', .4)); R(x, by - 142, 1, 38, b); for (let j = 0; j < 30; j += 6) R(x, by - 140 + j, 1, 3, '#e03a3a');
    const k = rd(w * .64); R(k - 36, by - 26, 72, 32, b); R(k - 40, by - 34, 9, 40, b); R(k + 31, by - 34, 9, 40, b); FAR.dome(k, by - 26, 26, 20, mix(b, '#bfe6ff', .45)); for (let i = -10; i <= 10; i += 5) L(k + i, by - 26, k + i * .3, by - 45, mix(b, '#fff', .3)); R(k, by - 54, 1, 9, b); R(k + 1, by - 54, 5, 3, '#ffd23a');
    for (let i = -28; i < 30; i += 7) R(k + i, by - 20, 3, 14, mix(b, a, .5));
  },
  mid: { k: 'city', max: .6 }, near: { k: 'trees', h: 56 },
  walk: ['slab', '#b0b0b8', '#86868e'], road: ['tram', '#55556a'],
  bld: [{ p: 3, bays: [3, 5], fl: [4, 5], wall: 'plaster', cols: ['#e8dcc0', '#d8c8a8', '#c8d0c0', '#e0c8b8', '#b8c4d0', '#f0e0b0'], trim: '#fff6e4', balc: .6, rail: 'iron', roof: 'mansard', roofC: ['#7a4a42', '#5a5a6a'], base: 'shop', awn: .6, awnC: [['#2f5a4a', '#fff4d8'], ['#c8303a', '#fff'], ['#2b2440', '#ffd23a']], signs: ['BÄCKEREI', 'DÖNER', 'KNEIPE', 'SPÄTI', 'APOTHEKE', 'CAFÉ', 'BUCHLADEN'], band: 1, pots: .4, lamp: .4, box: .4, tops: ['chim', 'ant'] },
  { p: 2, bays: [4, 6], fl: [5, 6], wall: 'panel', cols: ['#c8c8c0', '#b8c0c8', '#d0c8b8', '#a8b8c0'], trim: '#e8e8e0', win: 'plain', frame: '#f4f4ec', balc: .9, balcFull: .5, rail: 'solid', railC: '#e8a03a', roof: 'flat', base: 'shop', signs: ['IMBISS', 'KIOSK', 'CURRYWURST'], signC: ['#c8303a', '#2b2440'], tops: ['ant', 'dish', 'ac'], pipe: 0, lit: .2 },
  { p: 1, bays: [3, 4], fl: [2, 3], wall: 'brick', cols: ['#6a4a42', '#5a3a3a', '#7a5a4a'], trim: '#3a3348', win: 'arch', frame: '#2b2440', glass: '#1c2038', lit: .5, litC: ['#ff3d7f', '#27d7f0', '#b84ad0'], roof: 'cornice', base: 'garage', doorC: ['#2b2440'], signs: ['CLUB', 'TECHNO'], tops: ['chim', 'neon'], vsignC: ['#ff3d7f', '#27d7f0'], pipe: 1 }],
  plaza: [{ k: 'tree', c: ['#5a8a4a', '#7aa85a', '#a8c87a'], p: 3 }, { k: 'lamp', p: 1 }, { k: 'kiosk', c: '#c8303a', sign: 'CURRYWURST', w: 50, p: 1 }, { k: 'stall', c: ['#c8303a', '#fff'], sign: 'DÖNER', goods: ['#c8743c', '#8a4a2a'], tall: 1, who: { top: '#fff', apron: '#c8303a', stache: 1, skin: SKINS[1] }, p: 1 },
  { k: 'statue', c: '#8a8a98', w: 20, fig: () => { R(-3, -22, 7, 22, '#3a3348'); EB(-3, -20, 7, 7, '#3fd06a'); R(-1, -19, 3, 2, '#3fd06a'); R(-2, -17, 5, 3, '#3fd06a'); R(-2, -15, 2, 3, '#3fd06a'); R(1, -15, 2, 3, '#3fd06a'); R(-1, -21, 3, 1, '#3fd06a'); EB(-3, -11, 7, 7, '#5a2a2a'); }, p: 1 }, { k: 'bench', p: 1 }],
  amb: ['leaf', ['#e8a04a', '#c8803a', '#f0c060'], 10],
  haz: { low: ['osoBerlin', 'caja', 'bolsas', 'cono'], move: ['bici', 'paloma'], air: ['brezel', 'cuervo'], rope: ['bolaEspejos'], veh: ['trabi', 'tranviaAmarillo'], plat: ['paloma', 'gatoDormido'] },
  drop: { who: { hair: '#e8c060', top: '#2b2440' }, items: ['maceta', 'agua'], sh: '#5a6a7a' },
  traffic: [{ c: '#ffd23a', c2: '#2b2440', k: 'bus', L: 60, stripe: '#2b2440', text: '100' }, { c: '#8fd0c0', k: 'beetle', L: 38 }],
  souv: ['brezel', () => { EB(0, 1, 11, 10, '#c8843a'); EB(2, 3, 3, 4, '#00000000'); EB(6, 3, 3, 4, '#00000000'); R(5, 6, 1, 5, '#c8843a'); L(2, 9, 8, 4, '#a86a2a'); L(8, 9, 2, 4, '#a86a2a'); P(2, 2, '#fff'); P(8, 2, '#fff'); P(5, 1, '#fff'); }]
});
/* ============ 33 · SEÚL ============ */
theme(33, {
  stars: .3, sun: [.8, .62, 12, '#ffd0b0'], tint: ['#5a2a9a', .1], cloudC: null,
  far(w, h, a, b, c) {
    const by = h - 6; FAR.hills(w, by, a, 46, 2, .6); FAR.skyline(0, w, by, mix(a, b, .5), 331, 14, 40, '#ffd978');
    const x = rd(w * .42); R(x - 1, by - 112, 3, 60, b); R(x - 6, by - 108, 13, 3, b); R(x - 5, by - 105, 11, 6, b); R(x, by - 140, 1, 28, b); for (let i = -4; i < 5; i += 2) P(x + i, by - 103, '#ff9ad0'); P(x, by - 141, '#ff3d7f');
    const k = rd(w * .76); PG([[k - 10, by], [k - 2, by - 132], [k + 2, by - 132], [k + 10, by]], b); for (let j = by - 120; j < by; j += 5) for (let i = -6; i < 7; i += 3) if ((i * 5 + j) % 4 === 0 && abs(i) < (by - j) / 14 + 1) P(k + i, j, '#8ff0ff'); L(k - 1, by - 132, k - 1, by - 100, '#fff');
  },
  mid: { k: 'city', lit: 1, h: 100 }, near: { k: 'low', h: 58 },
  walk: ['slab', '#8a86a0', '#66627c'], road: ['asphalt', '#322e48'],
  bld: [{ p: 2, bay: 17, bays: [3, 5], fl: [1, 1], wall: 'plaster', cols: ['#f3e8cc', '#e9dcc0'], trim: '#5a3a2a', win: 'shoji', frame: '#5a3a2a', roof: 'pagoda', roofC: ['#3a3e52', '#4a4e62'], base: ['door', 'wall'], door: 'rect', doorC: ['#5a3a2a', '#2f5a4a'], pipe: 0, pil: 0, lamp: .8, fx(w, top, Y, rng) { for (let x = 3; x < w - 3; x += 4) P(x, Y(top) + 9, ['#e03a3a', '#3fae6a', '#3f8ad0'][(x >> 2) % 3]); } },
  { p: 3, bays: [2, 4], fl: [3, 5], wall: 'panel', cols: ['#4a4a6a', '#5a5478', '#3a4060', '#6a5a80', '#54607a'], trim: '#7a78a0', win: 'plain', frame: '#2a2c44', glass: '#1c2038', lit: .6, litC: ['#ffe9a8', '#8ff0ff', '#ff9ad0'], roof: 'flat', base: 'shop', awn: .3, awnC: [['#f08a2a', '#fff'], ['#33407a']], signs: ['치킨', '김밥', '커피', '약국', '분식', '식당', '노래방'], signC: ['#e03a3a', '#2b2440', '#2f5a4a', '#f08a2a'], signT: '#fff', vsign: .9, vsignT: ['노래방', '치킨', '커피', '약국', '식당'], vsignC: ['#ff5aa0', '#27d7f0', '#ffd23a', '#7dff8a'], tops: ['neon', 'ant', 'ac'], ledge: .5, shopGlass: '#ffe9a8', hsign: .5, balc: .3, rail: 'solid', railC: '#8a88a8' }],
  plaza: [{ k: 'stall', c: ['#f08a2a'], sign: '떡볶이', goods: ['#e03a3a', '#ff8a3a'], who: { top: '#fff', apron: '#f08a2a', hair: '#2b2440', hat: ['bandana', '#fff'] }, p: 2 }, { k: 'gate', gk: 'paifang', c: '#c8303a', p: 1 }, { k: 'tree', c: ['#f0c040', '#ffe070', '#fff0a0'], trunk: '#5a4a3a', p: 3 }, { k: 'lamp', lk: 2, lc: '#ff5aa0', p: 1 }, { k: 'kiosk', c: '#3fae8a', sign: '커피', p: 1 }],
  amb: ['leaf', ['#f0c040', '#ffe070'], 12],
  haz: { low: ['onggi', 'leon', 'cono'], move: ['repartidor', 'temari'], air: ['lotoFarol', 'dron', 'urraca'], hang: ['teja'], door: ['kpop'], veh: ['expendedora'], plat: ['onggi', 'gatoDormido'] },
  drop: { who: { hair: '#2b2440', top: '#ff9ad0' }, items: ['futon', 'agua'], sh: '#5a3a2a' },
  traffic: [{ c: '#f08a2a', c2: '#fff', k: 'cab', L: 44, signC: '#fff' }, { c: '#3f8ad0', c2: '#fff', k: 'bus', L: 60, stripe: '#fff' }],
  souv: ['abanico', () => { for (let q = 0; q < 7; q++) { const an = PI + q * PI / 6; PG([[5.5, 10], [5.5 + cos(an) * 7, 10 + sin(an) * 9], [5.5 + cos(an + PI / 6) * 7, 10 + sin(an + PI / 6) * 9]], q % 2 ? '#ff5aa0' : '#fff4d8'); } R(5, 9, 2, 3, '#8a5a3c'); P(5, 5, '#3f8ad0'); P(2, 7, '#3f8ad0'); P(8, 7, '#3f8ad0'); }]
});
/* ============ 34 · BANGKOK ============ */
theme(34, {
  sun: [.28, .5, 16, '#fff4c0'], tint: ['#ff9a2a', .08], lots: { g: .12 }, boat: 'barcaLarga',
  far(w, h, a, b, c) {
    const by = h - 6; FAR.skyline(0, w, by, a, 341, 18, 60); FAR.sea(w, by, 9, '#b8905a', '#e0c890');
    const k = rd(w * .74); R(k - 9, by - 126, 18, 120, a); for (let j = by - 124; j < by - 20; j += 4) for (let i = -8; i < 8; i += 3) if ((i * 3 + j * 7) % 11 < 3) P(k + i, j, '#fff4c0');
    const x = rd(w * .4); for (const [dx, s] of [[-46, .45], [46, .45], [-24, .6], [24, .6], [0, 1]]) { const cx = x + dx, hh = 104 * s; for (let i = 0; i < 6; i++) { const ww = (22 - i * 3) * s, y = by - 9 - hh * i / 8; R(cx - ww, y - hh / 8, ww * 2, hh / 8 + 1, b); R(cx - ww, y - hh / 8, ww * 2, 1, mix(b, '#fff4c0', .5)); } PG([[cx - 5 * s, by - 9 - hh * .75], [cx, by - 9 - hh], [cx + 5 * s, by - 9 - hh * .75]], b); R(cx, by - 15 - hh, 1, 7, GOLD); }
  },
  mid: { k: 'city', max: .7 }, near: { k: 'palms', h: 62 },
  walk: ['slab', '#c8b8a0', '#9a8a72'], road: ['asphalt', '#4a4250'], pit: ['water', '#7a9a5a'], pitPlat: 'boat',
  bld: [{ p: 3, bays: [2, 4], fl: [2, 4], wall: 'plaster', cols: ['#f0d8a8', '#e8c0a0', '#c8e0d0', '#f0e0c0', '#d8c8e0', '#a8d0c8'], trim: '#fff4d8', shut: ['#3f8a6a', '#8a5a3c', '#3f6a9a'], balc: .6, rail: 'iron', pots: .6, roof: 'flat', base: 'shop', awn: .85, awnC: [['#e03a3a', '#fff'], ['#3f8ad0', '#fff'], ['#ffd23a', '#3fae6a'], ['#f08a2a']], signs: ['นวด', 'กาแฟ', 'ชา', 'ตลาด', 'ข้าว', 'ผัดไทย', 'ไทย'], signC: ['#b8323f', '#2f5a4a', '#33407a', '#e8a02a'], hsign: .5, tops: ['line', 'ac', 'tank', 'dish'], ledge: .4, box: .3 },
  { p: 1, bay: 18, bays: [2, 3], fl: [1, 2], wall: 'plaster', cols: ['#fff8e8', '#fff0d8'], trim: '#e8b84a', win: 'arch', frame: '#e8b84a', glass: '#7a2a2a', roof: 'gable', roofC: ['#e0602a', '#c84a2a', '#2f8a5a'], pitch: .9, finial: GOLD, base: 'door', door: 'arch', doorC: ['#b8323f'], pil: 0, pipe: 0, band: 1 }],
  plaza: [{ k: 'stall', c: ['#e03a3a', '#ffd23a'], sign: 'ผัดไทย', goods: ['#ffd23a', '#ff8a2a', '#8fd070'], who: { top: '#fff', apron: '#3fae6a', hair: '#2b2440', skin: SKINS[2] }, p: 2 }, { k: 'tree', tk: 'palm', c: ['#3f8a4a', '#5aa85a'], coco: 1, p: 2 }, { k: 'umbrella', c: ['#e03a3a', '#ffd23a'], p: 1 }, { k: 'lamp', lk: 3, p: 1 },
  { k: 'statue', c: '#fff8e8', fig: () => { PG([[-6, 0], [0, -14], [6, 0]], GOLD); EB(-4, -16, 9, 8, GOLD); R(-1, -30, 2, 16, GOLD); R(-3, -18, 6, 1, '#fff8c8'); P(0, -31, '#fff8c8'); }, p: 1 }],
  amb: ['petal', ['#ff9a2a', '#ffd23a'], 14],
  haz: { low: ['caja', 'maceta', 'mono'], move: ['durian', 'mono'], air: ['farolPapel', 'cotorra'], pop: ['wok'], veh: ['tuktuk', 'elefante'], plat: ['gatoDormido', 'maceta'] },
  drop: { who: { hair: '#2b2440', top: '#ff8a2a', skin: SKINS[2] }, items: ['agua', 'coco', 'ropaC'], sh: '#3f8a6a' },
  traffic: [{ c: '#ff5aa0', c2: '#fff', k: 'cab', L: 44, signC: '#fff' }, { c: '#3fae6a', c2: '#ffd23a', k: 'cab', L: 44, signC: '#ffd23a' }],
  souv: ['flor de loto', () => { EB(0, 7, 11, 5, '#3f9a52'); for (const [x, c] of [[0, '#ff9ad0'], [7, '#ff9ad0'], [2, '#ffc4dc'], [5, '#ffc4dc']]) PG([[x, 8], [x + 2, 2], [x + 4, 8]], c); PG([[3, 8], [5.5, 0], [8, 8]], '#fff0f4'); P(5, 6, '#ffd23a'); }]
});
/* ============ 35 · AUCKLAND ============ */
theme(35, {
  sun: [.8, .28, 12, '#fffbe0'], clouds: 6,
  far(w, h, a, b, c) {
    const by = h - 6; FAR.mount(w * .74, by - 12, 240, 46, a); FAR.sea(w, by, 20, '#3a9ad0', '#bfeaff');
    for (const [u, s] of [[.1, 1], [.56, .7], [.88, 1.2], [.66, .9]]) { const x = rd(w * u); PG([[x, by - 8], [x, by - 8 - 16 * s], [x + 8 * s, by - 8]], '#fff'); PG([[x - 1, by - 9], [x - 1, by - 8 - 12 * s], [x - 6 * s, by - 9]], '#e8f4ff'); R(x - 5, by - 8, 12, 2, b); }
    FAR.skyline(w * .2, w * .5, by - 14, a, 351, 12, 42);
    const x = rd(w * .36); PG([[x - 3, by - 14], [x - 1, by - 108], [x + 2, by - 108], [x + 4, by - 14]], b); R(x - 6, by - 112, 13, 5, b); R(x - 8, by - 107, 17, 3, b); R(x - 4, by - 117, 9, 5, b); R(x, by - 150, 1, 34, b); P(x, by - 151, '#e03a3a'); for (let i = -6; i < 8; i += 2) P(x + i, by - 106, '#bfeaff');
  },
  mid: { k: 'hills', houses: '#fff' }, near: { k: 'trees', c: '#2f6a4a', c2: '#e03a3a', h: 56 },
  walk: ['wood', '#c8a878', '#9a7a52'], road: ['asphalt', '#4a5260'], pit: ['water', '#3a9ad0'], pitPlat: 'boat',
  bld: [{ p: 3, bay: 17, bays: [2, 3], fl: [1, 2], wall: 'woodH', cols: ['#fff', '#f4e8d0', '#c8e0e8', '#f8d8c0', '#d0e8c8', '#f0d0d8'], trim: '#fff', frame: '#fff', lintel: '#fff', roof: 'gable', roofC: ['#b8453a', '#3f6a5a', '#5a5a70', '#8a3a3a'], base: ['stoop', 'shop'], doorC: ['#b8323f', '#2f5a8a', '#3a6a5a'], balc: .7, balcFull: .8, rail: 'wood', railC: '#fff', awn: .6, awnC: [['#3f8ad0', '#fff'], ['#e8455a', '#fff']], signs: ['DAIRY', 'FISH & CHIPS', 'PIES', 'KAI', 'CAFE', 'KIA ORA'], signC: ['#2f5a8a', '#3a6a5a', '#b8323f'], box: .4, pots: .4, pipe: 0, ledge: .5, ledgeC: '#fff' },
  { p: 1, bays: [3, 4], fl: [3, 4], wall: 'glass', cols: ['#6ab0c8', '#5aa0b8', '#7ac0d8'], trim: '#e8f4f8', win: 'plain', roof: 'flat', base: 'shop', signs: ['SURF', 'GELATO', 'KAI MOANA'], tops: ['solar', 'garden', 'ant'], pipe: 0, balc: .5, rail: 'glass' }],
  plaza: [{ k: 'tree', c: ['#2f7a4a', '#e03a3a', '#3f8a5a'], fl: '#e03a3a', trunk: '#5a4a42', p: 3 }, { k: 'tree', tk: 'palm', c: ['#3f8a4a', '#5aa85a'], trunk: '#4a3a32', p: 1 }, { k: 'gate', gk: 'goal', w: 40, p: 1 }, { k: 'bench', c: '#8a5a3c', p: 1 }, { k: 'lamp', lk: 3, p: 1 }, { k: 'stall', c: ['#3f8ad0', '#fff'], sign: 'PIES', goods: ['#e8a84a', '#c8843a'], p: 1 }],
  amb: ['petal', ['#e03a3a', '#ff6a5a'], 9],
  haz: { low: ['oveja', 'cono', 'caja'], move: ['kiwi', 'rugby', 'oveja'], air: ['gaviota'], rope: ['bungy'], plat: ['gatoDormido', 'caja'] },
  drop: { who: { hair: '#c8a060', top: '#2b2440' }, items: ['agua', 'maceta'], sh: '#fff' },
  traffic: [{ c: '#fff', c2: '#3f8ad0', k: 'van', L: 46 }, { c: '#3fae6a', k: 'sedan', L: 42 }],
  souv: ['kiwi', () => { EB(0, 1, 11, 10, '#8a6a3a'); EB(1, 2, 9, 8, '#8fd060'); EB(4, 4, 3, 4, '#f4f0d0'); for (const [x, y] of [[3, 3], [7, 3], [2, 6], [8, 6], [4, 8], [6, 8], [5, 2]]) P(x, y, INK); }]
});
/* ============ 36 · FLORENCIA ============ */
theme(36, {
  sun: [.78, .56, 14, '#fff0c0'],
  far(w, h, a, b, c) {
    const by = h - 6; FAR.hills(w, by, a, 34, 3, 1); for (let i = 0; i < 9; i++) { const x = rd(w * (.04 + i * .115)), hh = 14 + (i * 7) % 10; EB(x - 2, by - 30 - hh, 5, hh + 6, c); }
    const x = rd(w * .44), wh = '#f4ecd8', rr = '#c8643c'; R(x - 44, by - 30, 88, 36, b); R(x - 44, by - 30, 88, 2, wh);
    R(x - 42, by - 88, 13, 94, wh); for (let j = by - 84; j < by; j += 12) { R(x - 42, j, 13, 1, '#8aa890'); R(x - 38, j + 3, 5, 6, b); } R(x - 43, by - 90, 15, 2, rr);
    EB(x - 12, by - 76, 46, 92, (i, j) => j > 46 ? null : (i % 9 === 0 ? wh : rr)); R(x - 14, by - 32, 50, 4, wh); R(x + 9, by - 86, 5, 10, wh); R(x + 11, by - 90, 1, 5, GOLD);
    const k = rd(w * .74); R(k - 13, by - 40, 26, 46, b); for (let i = -13; i < 13; i += 4) R(k + i, by - 44, 2, 4, b); R(k - 3, by - 84, 7, 44, b); R(k - 5, by - 90, 11, 6, b); for (let i = -5; i < 6; i += 4) R(k + i, by - 93, 2, 3, b);
  },
  mid: { k: 'low' }, near: { k: 'trees', h: 54 },
  walk: ['stone', '#c8b8a0', '#9a8a78'], road: ['cobble', '#6a5a5a'],
  bld: [{ p: 3, bays: [3, 5], fl: [3, 4], wall: 'plaster', cols: ['#e8c890', '#d8b070', '#f0d8a8', '#e0b888', '#e8d0b0'], trim: '#f8ecd0', shut: ['#4a6a4a', '#5a7a5a', '#6a4a3a'], roof: 'tile', roofC: ['#c8643c', '#b8553a'], base: ['shop', 'arcade'], awn: .5, awnC: [['#f4ecd8'], ['#3f6a4a', '#f4ecd8'], ['#7a2f3f']], signs: ['GELATERIA', 'TRATTORIA', 'ENOTECA', 'FORNO', 'CAFFÈ', 'PELLE'], balc: .4, rail: 'iron', lamp: .6, box: .4, band: 1, pots: .4 },
  { p: 1, bay: 18, bays: [3, 4], fl: [2, 3], wall: 'stone', cols: ['#b8a890', '#a89880', '#c8b8a0'], trim: '#d8ccb8', win: 'arch', frame: '#6a5a4a', roof: 'crenel', base: 'door', door: 'arch', doorC: ['#5a3a2a', '#3a2a25'], pil: 0, pipe: 0, lamp: .8 }],
  plaza: [{ k: 'fountain', c: '#d9d0b8', p: 1 }, { k: 'statue', c: '#d9d0b8', fc: '#f4f0e8', p: 1 }, { k: 'tree', tk: 'cone', c: ['#2f5a3a', '#3f6a4a'], h: 50, p: 3 }, { k: 'stall', c: ['#7a4a2a', '#f4ecd8'], sign: 'PELLE', goods: ['#8a5a3c', '#5a3a2a', '#c8843a'], tall: 1, p: 1 }, { k: 'lamp', p: 1 }, { k: 'umbrella', c: ['#f4ecd8', '#3f6a4a'], chair: '#8a5a3c', p: 1 }],
  amb: ['leaf', ['#c8a040', '#a8803a'], 8],
  haz: { low: ['david', 'porcellino', 'maceta', 'mesa'], move: ['vespa', 'queso', 'paloma'], air: ['golondrina'], hang: ['teja', 'ropa'], door: ['mozo'], veh: ['gelatiere'], plat: ['paloma', 'gatoDormido'] },
  drop: { who: { hair: '#4a3228', top: '#3f7a5a', longHair: 1 }, items: ['agua', 'tomate', 'maceta'], sh: '#4a6a4a' },
  traffic: [{ c: '#7fd0c0', k: 'beetle', L: 36 }, { c: '#e8455a', k: 'beetle', L: 36 }],
  souv: ['giglio', () => { const r = '#c8303a'; EB(4, 0, 3, 8, r); PG([[5, 7], [0, 2], [0, 6], [3, 8]], r); PG([[6, 7], [11, 2], [11, 6], [8, 8]], r); R(2, 8, 7, 1, GOLD); PG([[3, 9], [5.5, 12], [8, 9]], r); P(0, 2, r); P(10, 2, r); }]
});
/* ============ 37 · LONDRES ============ */
theme(37, {
  sun: [.2, .3, 10, '#f4f0e4'], fog: '#c8d0d8', cloudC: '#d8dce4', clouds: 6,
  far(w, h, a, b, c) {
    const by = h - 6; FAR.skyline(0, w, by, a, 371, 10, 30); FAR.sea(w, by, 10, '#6a7a8a', '#a8b4c4');
    const x = rd(w * .28); R(x - 6, by - 98, 13, 92, b); PG([[x - 8, by - 98], [x, by - 124], [x + 8, by - 98]], b); R(x, by - 132, 1, 9, b); EB(x - 5, by - 96, 11, 11, '#fff4d8'); L(x, by - 91, x, by - 94, INK); L(x, by - 91, x + 2, by - 91, INK); R(x - 7, by - 84, 15, 2, mix(b, '#fff', .3));
    R(x + 7, by - 32, 78, 26, b); for (let i = 0; i < 10; i++) { R(x + 9 + i * 8, by - 38, 2, 6, b); R(x + 11 + i * 8, by - 28, 4, 12, mix(b, a, .5)); } R(x + 80, by - 56, 8, 30, b);
    const e = rd(w * .56), ey = by - 48; for (let q = 0; q < 56; q++) { const an = q * PI / 28; P(e + cos(an) * 36, ey + sin(an) * 36, c); P(e + cos(an) * 35, ey + sin(an) * 35, c); if (q % 4 === 0) { L(e, ey, e + cos(an) * 35, ey + sin(an) * 35, mix(c, a, .6)); EB(e + cos(an) * 38 - 2, ey + sin(an) * 38 - 1, 4, 3, '#fff4d8'); } } L(e, ey, e - 14, by - 6, c, 2); L(e, ey, e + 14, by - 6, c, 2);
    const k = rd(w * .78); PG([[k - 13, by], [k - 1, by - 138], [k + 1, by - 138], [k + 13, by]], mix(b, '#bfe6ff', .3)); L(k, by - 138, k + 5, by, mix(b, '#fff', .3)); FAR.dome(w * .93, by - 26, 24, 22, b); R(w * .93 - 14, by - 28, 28, 24, b); R(w * .93, by - 56, 1, 9, b);
  },
  mid: { k: 'city', max: .6 }, near: { k: 'low', h: 56 },
  walk: ['slab', '#a8a8b0', '#7e7e88'], road: ['asphalt', '#3a3a48'],
  bld: [{ p: 3, bays: [2, 4], fl: [3, 4], wall: 'brick', cols: ['#8a5a4a', '#7a4a3e', '#9a6a52', '#c8b89a', '#6a4a42'], trim: '#fff4e8', frame: '#fff', roof: 'mansard', roofC: ['#4a4e62', '#5a5a6a'], base: ['shop', 'shop', 'stoop'], doorC: ['#2b2440', '#b8323f', '#2f5a4a', '#33407a'], awn: .5, awnC: [['#2f5a4a'], ['#7a2f3f'], ['#2b2440', '#fff4d8']], signs: ['PUB', 'FISH & CHIPS', 'TEA ROOM', 'BOOKS', 'CHEMIST', 'TAILOR', 'BAKERY'], signC: ['#2f4a3a', '#2b2440', '#7a2f3f', '#33407a'], hsign: .5, balc: .3, rail: 'iron', tops: ['chim', 'chim', 'ant'], lamp: .6, box: .5, band: 1 },
  { p: 2, bays: [2, 3], fl: [3, 4], wall: 'plaster', cols: ['#f4f0e8', '#e8e4dc', '#f8f0e0'], trim: '#fff', frame: '#fff', balc: .6, balcFull: .5, rail: 'stone', roof: 'cornice', base: 'stoop', doorC: ['#2b2440', '#b8323f', '#33407a'], pots: .3, lamp: .7, tops: ['chim'], band: 1 }],
  plaza: [{ k: 'tree', c: ['#4f7a4a', '#6a9a5a', '#9ac07a'], p: 3 }, { k: 'lamp', p: 2 }, { k: 'bench', c: '#2f4a3a', p: 1 }, { k: 'gate', gk: 'arch', c: '#d9d0b8', w: 50, p: 1 }, { k: 'fountain', p: 1 },
  { k: 'deco', spr: () => S(15, 34, (w, h) => { R(7, 12, 1, h - 12, '#2b2440'); R(5, h - 2, 5, 2, '#2b2440'); EB(1, 0, 13, 13, '#d02a2a'); EB(4, 3, 7, 7, '#fff'); R(0, 5, 15, 3, '#2f4ab8'); for (let x = 2; x < 13; x += 2) P(x, 6, '#fff'); }), p: 1 },
  { k: 'statue', c: '#8a8a98', fig: () => { EB(-8, -9, 14, 9, '#3a3348'); EB(3, -14, 8, 8, '#3a3348'); EB(2, -15, 10, 6, '#4a4458'); R(-8, -3, 4, 3, '#3a3348'); R(2, -3, 5, 3, '#3a3348'); P(8, -11, '#c9c4d6'); }, p: 1 }],
  amb: ['rain', ['#c8d8e8'], 40],
  haz: { low: ['buzon', 'guardia', 'cono', 'bolsas'], move: ['corgi', 'ardilla', 'paloma'], air: ['cuervo', 'paraguas'], veh: ['busRojo', 'cabNegro', 'cabinaRoja'], plat: ['paloma', 'gatoDormido'] },
  drop: { who: { hair: '#c9c4d6', top: '#5a7a9a', hat: ['bun', '#c9c4d6'] }, items: ['agua', 'maceta'], sh: '#2b2440' },
  traffic: [{ c: '#d02a2a', k: 'bus', L: 60, stripe: '#fff4d8', text: '11' }, { c: '#2b2440', k: 'cab', L: 44, signC: '#ffd23a' }],
  souv: ['tetera', () => { EB(1, 3, 8, 9, '#fff4f0'); R(3, 2, 4, 2, '#fff4f0'); P(5, 1, '#e8455a'); L(9, 6, 11, 4, '#fff4f0', 2); EB(-2, 5, 5, 5, '#fff4f0'); EB(-1, 6, 3, 3, '#00000000'); for (const [x, y] of [[3, 6], [6, 8], [4, 9]]) P(x, y, '#e8455a'); P(5, 6, '#3f9a52'); R(2, 11, 6, 1, '#d8c8c0'); }]
});
/* ============ 38 · HAWÁI ============ */
theme(38, {
  sun: [.78, .34, 16, '#fff8c0'], lots: { g: .11 },
  far(w, h, a, b, c) {
    const by = h - 6; FAR.mount(w * .2, by - 10, 190, 84, a, '#ff9a4a'); for (let i = 0; i < 5; i++) EB(w * .2 - 6 + i * 5, by - 104 - i * 9, 12 + i * 4, 9, '#ffffff' + ['90', '70', '58', '40', '28'][i]);
    PG([[w * .46, by - 8], [w * .56, by - 56], [w * .64, by - 48], [w * .72, by - 68], [w * .84, by - 40], [w * .98, by - 8]], b); PG([[w * .56, by - 56], [w * .6, by - 8], [w * .52, by - 8]], a); PG([[w * .72, by - 68], [w * .78, by - 8], [w * .68, by - 8]], a);
    FAR.sea(w, by, 22, '#2aa8d8', '#bff0ff'); for (const u of [.36, .42, .9, .95]) FAR.palm(rd(w * u), by - 6, 30, c);
    for (const u of [.5, .64]) { const x = rd(w * u); PG([[x, by - 10], [x + 3, by - 22], [x + 6, by - 10]], '#fff'); R(x - 2, by - 10, 10, 1, '#ff7a9a'); }
  },
  mid: { k: 'hills' }, near: { k: 'palms', h: 66 },
  walk: ['sand', '#f0dca0', '#d8bc78'], road: ['sea', '#2ab0d8'], pit: ['water', '#2ab0d8'], pitPlat: 'boat',
  bld: [{ p: 3, bay: 17, bays: [2, 3], fl: [1, 2], wall: 'woodV', cols: ['#d8b070', '#c89a58', '#e0c088'], trim: '#8a5a3c', frame: '#8a5a3c', roof: 'thatch', roofC: ['#c8a050', '#b88a3a'], base: ['shop', 'door'], doorC: ['#3f8a5a', '#e8455a'], awn: .6, awnK: 'straw', awnC: [['#c8a050', '#e0c088']], signs: ['ALOHA', 'SHAVE ICE', 'POKE', 'SURF', 'LUAU', 'MAHALO', 'UKULELE'], signC: ['#3f8a5a', '#e8455a', '#2a8ab8'], balc: .5, rail: 'wood', railC: '#8a5a3c', pipe: 0, pil: 0, tops: ['flag', 'lights'] },
  { p: 2, bay: 16, bays: [2, 3], fl: [1, 2], wall: 'woodH', cols: ['#ff8fab', '#7fd8d0', '#ffe680', '#8fc8ff', '#ffa860'], trim: '#fff', frame: '#fff', roof: 'gable', roofC: ['#fff', '#e8455a', '#3f8ad0'], base: 'shop', awn: .8, awnC: [['#fff', '#ff8fab'], ['#fff', '#3f8ad0']], signs: ['SURF', 'POKE', 'SHAVE ICE', 'ONO GRINDS'], hsign: .4, box: .4, pipe: 0 },
  { p: 1, bays: [3, 4], fl: [4, 5], wall: 'plaster', cols: ['#ffc8d0', '#fff4e8', '#c8f0e8'], trim: '#fff', balc: .9, balcFull: .8, rail: 'solid', railC: '#fff', roof: 'flat', base: 'shop', signs: ['HOTEL', 'ALOHA'], tops: ['garden', 'solar'], pots: .6, pipe: 0 }],
  plaza: [{ k: 'tree', tk: 'palm', c: ['#3f8a4a', '#5aa85a'], coco: 1, p: 3 }, { k: 'umbrella', c: ['#ff8fab', '#fff'], chair: '#3f8ad0', p: 2 }, { k: 'tower', c: '#ffe680', c2: '#e8455a', p: 1 }, { k: 'rock', c: ['#3a3040', '#5a4a58', '#2a2030'], p: 1 }, { k: 'stall', c: ['#59d0ff', '#fff'], sign: 'SHAVE ICE', w: 46, goods: ['#ff5a9a', '#59d0ff', '#ffe94d', '#8dff8a'], tall: 1, p: 1 }],
  amb: ['petal', ['#ff8fab', '#fff', '#ffd23a'], 12],
  haz: { low: ['tiki', 'tabla', 'hula'], move: ['coco', 'honu', 'gallo', 'pina'], air: ['cotorra', 'gaviota'], pop: ['ola', 'lava'], plat: ['gatoDormido', 'tiki'] },
  drop: { who: { hair: '#2b2440', top: '#e8455a', hat: ['flower', '#ffd23a'], skin: SKINS[2] }, items: ['coco', 'agua'], sh: '#8a5a3c' },
  souv: ['lei', () => { for (let q = 0; q < 10; q++) { const an = q * PI / 5; EB(4 + cos(an) * 4, 4.5 + sin(an) * 4.5, 3, 3, ['#ff8fab', '#ffd23a', '#fff'][q % 3]); } }]
});
