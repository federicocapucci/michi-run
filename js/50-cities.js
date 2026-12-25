'use strict';
/* ============ Los primeros 31 mundos: 24 ciudades + 7 secretos (las demás ciudades están en 52-cities2.js) ============
   Cada tema define cielo, panorámica con su monumento, arquitectura, suelo, plaza, clima,
   obstáculos y vecinos propios. pal = [cielo alto, cielo medio, resplandor, lejos, medio, cerca, acento, cálido] */
const CITY = [['Kioto', 'Japón'], ['París', 'Francia'], ['El Cairo', 'Egipto'], ['Nueva York', 'EE. UU.'], ['Santorini', 'Grecia'], ['Ciudad de México', 'México'], ['Roma', 'Italia'], ['Lisboa', 'Portugal'], ['Buenos Aires', 'Argentina'], ['Sídney', 'Australia'], ['Ciudad del Cabo', 'Sudáfrica'], ['Pekín', 'China'], ['Moscú', 'Rusia'], ['Córdoba', 'Argentina'], ['Río de Janeiro', 'Brasil'], ['Miami', 'EE. UU.'], ['San Francisco', 'EE. UU.'], ['Madrid', 'España'], ['Barcelona', 'España'], ['Toronto', 'Canadá'], ['Ámsterdam', 'Países Bajos'], ['Tokio', 'Japón'], ['Bergen', 'Noruega'], ['La Habana', 'Cuba'], ['Órbita violeta', 'Secreto'], ['Bahía coral', 'Secreto'], ['Islas resorte', 'Secreto'], ['Picos de hielo', 'Secreto'], ['Valle de caramelo', 'Secreto'], ['Mansión del susto', 'Secreto'], ['Villa Navidad', 'Secreto']];
const PALS = ['563799 f078a4 ffcf88 ac538b 753f80 442756 ff667c 72447d', '4257ac ae99ef ffbfaa 9a76bd 634584 322753 85d4ed 536494', 'cc5148 ff9d41 fff397 e98746 b34939 682740 ffce68 b45543', '101741 343292 eb5eab 683b9b 362571 181438 46efff 464080', '228bd0 65e2f6 fff9cd 6dbed6 418ddd 174275 fffdf3 429dce', '4343a2 ef667d ffdd67 c05679 8e345b 4c2047 58f0b1 ca6351', '478ad2 fabb9d ffebac df9674 ac564b 5b3042 ffe8a5 c36c52', '2253a1 56c7ea fff5bc 67abca 365eaa 213665 fff7df 4486be', '483f97 77bcf8 ffe8c5 8c97cf 556499 242350 80e3ff 4a7ca2', '203180 fe8394 ffce74 ac6a9c 735185 2c215d 5cffe0 4067aa', '1e6f81 8bc990 ffdb73 66a085 377b74 233747 f7dd6b 996143', '651c49 e64646 ffbe56 c74240 92213a 421935 ffee81 228283', '151650 6361c0 f09ad8 835aa1 493b8a 231643 a2faff 692e77', '6466bf ffc094 ffd883 a376ae 715183 3c3159 ffc15c bd6551', '177fb5 65e1dc ffe390 45ada1 227f77 173f53 ffea63 33999b', '268cd4 8de7f7 fff1c2 f39b72 377988 224766 78ffff d98857', '446792 9cbcc5 ffd4ab 7894a9 496380 233450 f97045 985553', '456be0 f49e85 ffd891 c77378 864255 49283f f8d490 a04a46', '137eac 68dffe ffe295 599ccc 3e62a5 253959 ffb640 cc7650', '273474 9779da ff9a88 6456ae 3b347f 211b50 ff546a 645593', '40357c c281bc ffd088 96649b 643a7f 331f50 ffac5a b45150', '090e3e 292892 ed4797 5d3fb5 322177 160f40 27f7f8 953077', '092655 117581 82f5be 30748a 234064 172445 ffd479 94575d', '247cba 5cdace ffde8a 55b1b4 246e86 263851 ff9883 e57e62', '100f3b 3e2b85 9661ba 6755b8 483580 1c1746 8dfff6 8374d7', '3ad3dc 166ab6 142458 238db4 17558b 112755 7cfaff e46c86', '5046c5 7ddfff ffe1a4 e589a2 b95678 52235c d8ff59 f07f40', '234782 80cefa fcfaff a2def9 548ece 29417e eaffff 82d7fa', 'bf67d7 ffb4d2 fff4c4 f48dbb a34c91 632957 fff997 ff7899', '100e2b 553a89 fc8661 593774 402551 1b162e ff9940 81427e', '0c3056 177b91 a7ead2 46808b 25536a 19284c ffe35c b44353'].map(s => s.split(' ').map(c => '#' + c));
const TH = [];
function theme(i, o) { o.z = i; o.name = CITY[i][0]; o.country = CITY[i][1]; o.pal = PALS[i]; o.sky = o.sky || PALS[i].slice(0, 3); o.edge = o.edge || CREAM; o.cloudC = o.cloudC === undefined ? mix(PALS[i][2], '#ffffff', .5) : o.cloudC; TH[i] = o; }

/* más obstáculos usados por los secretos */
hz('meteorito', { f: () => [mkBall({ r: 6, c: '#8a7aa8', k: 'rock' })[0]], b: 'st', k: 'smash', s: 1 });
hz('resorte', { f: () => [prop('spring')], b: 'st', k: 0, s: 0, bounce: 1, bv: 405 });
hz('calabazaR', { f: () => mkBall({ r: 6, c: '#f08a2a', k: 'pump' }), b: 'rl', v: 30, k: 'smash', s: 1, coins: 1 });

/* ---- ayudas para dibujar monumentos lejanos (base en y=by) ---- */
const FAR = {
  mount(x, by, w, h, c, cap, jag = 0) { PG([[x - w / 2, by], [x - w * .08, by - h], [x + w * .08, by - h], [x + w / 2, by]], c); if (cap) { PG([[x - w * .19, by - h * .72], [x - w * .08, by - h], [x + w * .08, by - h], [x + w * .2, by - h * .7], [x + w * .1, by - h * .78], [x, by - h * .68], [x - w * .1, by - h * .8]], cap); } },
  hills(w, by, c, amp, f, ph = 0) { for (let x = 0; x < w; x++) { const y = by - amp * (.55 + .45 * sin(x / w * PI * f + ph)) - amp * .15 * sin(x / 9 + ph); R(x, y, 1, by - y + 12, c); } },
  skyline(x0, x1, by, c, seed, lo = 10, hi = 40, lit) { const r = RNG(seed); let x = x0; while (x < x1) { const bw = r.i(6, 14), bh = r.i(lo, hi); R(x, by - bh, bw, bh + 12, c); if (lit) for (let j = by - bh + 2; j < by; j += 4) for (let i = x + 1; i < x + bw - 1; i += 3) if (r.chance(.35)) P(i, j, lit); x += bw + r.i(0, 2); } },
  lattice(x, by, h, bw, c) { for (let j = 0; j < h; j++) { const u = j / h, hw = bw / 2 * (1 - u) ** 2.2 + 1; R(x - hw, by - j, 2, 1, c); R(x + hw - 1, by - j, 2, 1, c); if (j % 5 === 0 || u > .62) R(x - hw, by - j, hw * 2, 1, c); else if (j % 5 === 2) { P(x - hw * .4, by - j, c); P(x + hw * .4, by - j, c); } } for (const u of [.3, .56]) { const hw = bw / 2 * (1 - u) ** 2.2 + 3; R(x - hw, by - h * u, hw * 2 + 1, 3, c); } R(x, by - h - 8, 1, 9, c); },
  dome(x, by, w, h, c) { EB(x - w / 2, by - h, w, h * 2, (i, j) => j < h ? c : null); },
  sea(w, by, hh, c, c2) { R(0, by - hh, w, hh + 12, c); for (let n = 0; n < w / 5; n++) R((n * 37) % w, by - hh + 2 + (n * 13) % max(1, hh - 2), 3 + n % 4, 1, c2); },
  palm(x, by, h, c) { L(x, by, x + 2, by - h, c, 2); for (let a = 0; a < 6; a++) { const an = -PI * .08 - a * PI * .168, ex = x + 2 + cos(an) * 9, ey = by - h + sin(an) * 5 - 1; L(x + 2, by - h, ex, ey, c, 2); L(ex, ey, ex + (ex > x ? 2 : -2), ey + 4, c); } },
  pine(x, by, h, c) { R(x, by - h, 1, h, c); for (let j = 3; j < h; j += 4) PG([[x - 1 - j * .3, by - h + j + 4], [x + .5, by - h + j - 3], [x + 2 + j * .3, by - h + j + 4]], c); }
};

/* ============ 0 · KIOTO ============ */
theme(0, {
  sun: [.78, .62, 13, '#ffe6b0'], tint: ['#ff8a6a', .08],
  far(w, h, a, b, c) { const by = h - 6; FAR.mount(w * .34, by, 210, 112, a, '#fff4ea'); FAR.hills(w, by, b, 26, 5, 1); const x = rd(w * .63); for (let i = 0; i < 5; i++) { const ww = 30 - i * 4, y = by - 22 - i * 13; R(x - ww / 2 + 3, y, ww - 6, 13, b); PG([[x - ww / 2 - 3, y + 2], [x - ww / 2 + 2, y - 3], [x + ww / 2 - 2, y - 3], [x + ww / 2 + 3, y + 2]], c); P(x - ww / 2 - 4, y, c); P(x + ww / 2 + 3, y, c); } R(x, by - 100, 1, 14, c); },
  mid: { k: 'hills', houses: '#8a5a6a' }, near: { k: 'trees', c: '#c85a8a', c2: '#ffb0c8', h: 60 },
  walk: ['stone', '#b8a8a0', '#8a7a78'], road: ['dirt', '#9a8a80'], pit: ['water', '#3f8aa8'], pitPlat: 'stone',
  bld: [{ p: 3, bay: 16, bays: [3, 5], fl: [2, 2], wall: 'woodV', cols: ['#8a5a3c', '#6f4a36', '#9a6a48'], trim: '#3a2a25', win: 'shoji', frame: '#4a3228', roof: 'pagoda', roofC: ['#4a5068', '#3f4660', '#5a5a70'], base: 'noren', signs: ['お茶', 'そば', 'すし', '酒', 'うどん'], hsign: .55, signC: ['#3a2a25', '#7a2f3f', '#2f4a3a'], balc: .35, rail: 'wood', railC: '#5a3a2a', pipe: 0, lamp: .8, norenC: '#33407a', lit: .2 },
  { p: 1, bay: 16, bays: [2, 4], fl: [1, 1], wall: 'plaster', cols: ['#f3e8cc', '#e9dcc0'], trim: '#4a3228', win: 'shoji', frame: '#4a3228', roof: 'pagoda', roofC: ['#4a5068'], base: 'noren', norenC: '#b8323f', pipe: 0, lamp: 1 },
  { p: 1, bay: 16, bays: [3, 4], fl: [3, 3], wall: 'woodV', cols: ['#7a4a36'], trim: '#3a2a25', win: 'shoji', frame: '#4a3228', roof: 'pagoda', roofC: ['#3f4660'], base: 'noren', balc: .9, balcFull: .7, rail: 'wood', railC: '#b8323f', pipe: 0, norenC: '#2f5a4a' }],
  plaza: [{ k: 'gate', p: 2 }, { k: 'tree', c: ['#ff9ac0', '#ffc4dc', '#fff0f4'], trunk: '#5a3a3a', p: 3 }, { k: 'lamp', lk: 0, c: '#8a8a98', h: 30, p: 1 }, { k: 'stall', c: ['#b8323f'], awnK: 'noren', sign: 'だんご', goods: ['#ff9ac0', '#fff', '#8fd070'], tall: 1, p: 1 }],
  amb: ['petal', ['#ffb0c8', '#ffd0e0', '#fff'], 30],
  haz: { hang: ['teja'], low: ['daruma', 'tanuki', 'maceta'], move: ['temari', 'grulla'], air: ['farolPapel'], plat: ['gatoDormido', 'daruma'] },
  drop: { who: { hair: '#2b2440', top: '#b8323f', hat: ['bun', '#2b2440'] }, items: ['agua', 'futon'], sh: '#6a4a36' },
  souv: ['dango', () => { R(5, 0, 1, 11, '#c9a070'); EB(2, 0, 7, 4, '#ff9ac0'); EB(2, 3, 7, 4, '#fff'); EB(2, 6, 7, 4, '#8fd070'); }]
});
/* ============ 1 · PARÍS ============ */
theme(1, {
  sun: [.2, .5, 11, '#fff0d8'],
  far(w, h, a, b, c) { const by = h - 6; FAR.skyline(0, w, by, a, 11, 8, 22); FAR.hills(w, by, a, 14, 3, 2); FAR.dome(w * .22, by - 20, 22, 20, a); R(w * .22 - 12, by - 22, 24, 16, a); R(w * .22, by - 46, 1, 8, a); FAR.dome(w * .22 - 16, by - 18, 10, 9, a); FAR.dome(w * .22 + 16, by - 18, 10, 9, a); FAR.lattice(rd(w * .6), by, 128, 62, b); },
  mid: { k: 'low' }, near: { k: 'trees', h: 56 },
  walk: ['slab', '#b8b0b8', '#8a8290'], road: ['cobble', '#5a5468'],
  bld: [{ p: 3, bays: [3, 5], fl: [4, 5], wall: 'plaster', cols: ['#efe3cc', '#e6d8bd', '#f3ead8'], trim: '#fff6e4', balc: .8, balcFull: .5, rail: 'iron', roof: 'mansard', roofC: ['#5b6a8a', '#4f5a78'], base: 'shop', awn: .85, awnC: [['#b8323f', '#fff4d8'], ['#2f5a4a', '#3f7a62'], ['#1f3a6a', '#fff4d8']], signs: ['CAFÉ', 'BOULANGERIE', 'BISTROT', 'TABAC', 'FLEURS'], band: 1, pots: .5, lamp: .5 },
  { p: 1, bays: [2, 3], fl: [3, 3], wall: 'plaster', cols: ['#f0d8c0', '#e8c8b0'], trim: '#fff6e4', shut: ['#7a9ab8', '#8aa890'], balc: .5, roof: 'mansard', roofC: ['#5b6a8a'], base: 'shop', awn: 1, awnC: [['#e8455a', '#fff4d8']], signs: ['CRÊPES', 'FROMAGE'], box: .5 }],
  plaza: [{ k: 'tree', tk: 'flat', c: ['#5aa05a', '#7ac06a', '#a0d880'], p: 3 }, { k: 'lamp', lk: 1, p: 2 }, { k: 'kiosk', c: '#2f5a4a', sign: 'PRESSE', p: 1 }, { k: 'fountain', p: 1 }, { k: 'bench', p: 1 }],
  amb: ['leaf', ['#e8a04a', '#d07a3a', '#f0c060'], 12],
  haz: { low: ['mesa', 'caballete', 'maceta'], move: ['paloma', 'caniche', 'queso'], air: ['boina'], door: ['mozo'], plat: ['paloma', 'gatoDormido'] },
  drop: { who: { hair: '#c8a060', top: '#33407a', top2: '#fff', hat: ['beret', '#b8323f'] }, items: ['maceta', 'agua', 'ropaC'], sh: '#7a9ab8' },
  traffic: [{ c: '#8ab0c8', k: 'beetle', L: 38 }, { c: '#e9e2d0', k: 'van', L: 44 }],
  souv: ['croissant', () => { EB(0, 3, 11, 7, '#e0a04a'); EB(2, 6, 7, 5, null || '#00000000'); for (let i = 1; i < 10; i += 2) R(i, 4 + abs(5 - i) * .3, 1, 4, '#c07a2a'); P(0, 8, '#e0a04a'); P(10, 8, '#e0a04a'); }]
});
/* ============ 2 · EL CAIRO ============ */
theme(2, {
  sun: [.7, .45, 17, '#fff8c0'], cloudC: null, alley: .45,
  far(w, h, a, b, c) { const by = h - 6; FAR.hills(w, by, mix(a, PALS[2][2], .35), 12, 3); for (const [x, s] of [[.3, 62], [.5, 90], [.68, 50]]) { const cx = w * x; PG([[cx - s, by], [cx, by - s * .78], [cx + s, by]], a); PG([[cx, by - s * .78], [cx + s, by], [cx + s * .25, by]], b); } const sx = w * .84; R(sx, by - 10, 30, 10, b); EB(sx + 22, by - 22, 12, 14, b); R(sx + 24, by - 12, 8, 6, b); for (const x of [.08, .14, .92]) FAR.palm(w * x, by, 26, c); },
  mid: { k: 'domes' }, near: { k: 'palms', h: 60 },
  walk: ['sand', '#e8c078', '#c89a52'], road: ['sand', '#d8a860'],
  bld: [{ p: 3, bay: 17, bays: [2, 4], fl: [1, 3], wall: 'adobe', cols: ['#e8b870', '#d8a060', '#f0c888', '#c89058'], trim: '#f8dca0', win: 'arch', frame: '#7a4a2a', glass: '#3a2418', roof: 'crenel', base: ['door', 'shop'], door: 'arch', doorC: ['#2a7a8a', '#7a4a2a'], awn: .8, awnK: 'straw', awnC: [['#b8323f', '#e8b84a'], ['#2a7a8a', '#fff4d8'], ['#7a3a8a', '#e8b84a']], signs: ['مقهى', 'شاي', 'خبز', 'بازار', 'عطور'], signC: ['#7a3a2a'], balc: .5, rail: 'wood', railC: '#7a4a2a', pil: 0, pipe: 0, tops: ['line', 'dish', 'solar'], ledge: .3, ledgeC: '#7a4a2a' },
  { p: 1, bay: 18, bays: [2, 3], fl: [2, 2], wall: 'adobe', cols: ['#f0d8a8'], trim: '#fff0c8', win: 'arch', frame: '#2a7a8a', glass: '#1f4a5a', roof: 'dome', fin: 'luna', domeC: '#2a9aa8', base: 'door', door: 'arch', doorC: ['#2a7a8a'], pil: 0, pipe: 0 }],
  plaza: [{ k: 'tree', tk: 'palm', c: ['#3f8a4a', '#5aa85a'], coco: 1, p: 3 }, { k: 'stall', c: ['#b8323f', '#e8b84a'], awnK: 'straw', goods: ['#b8323f', '#2a7a8a', '#e8b84a', '#7a3a8a'], tall: 1, who: { top: '#fff', hat: ['fez', '#b8323f'], skin: SKINS[2], stache: 1 }, p: 2 }, { k: 'stall', c: ['#2a7a8a', '#fff4d8'], awnK: 'straw', sign: 'شاي', p: 1 }, { k: 'statue', c: '#e8c078', fig: () => { PG([[-3, 0], [0, -30], [3, 0]], '#d8a860'); P(0, -31, GOLD); }, p: 1 }],
  amb: ['dust', ['#f8dca0', '#e8c078'], 16],
  haz: { low: ['anfora', 'caja', 'barril'], move: ['escarabajo'], pop: ['cobra'], veh: ['camello', 'alfombra'], plat: ['anfora', 'gatoDormido'] },
  drop: { who: { skin: SKINS[2], top: '#fff', hat: ['fez', '#b8323f'], stache: 1 }, items: ['agua', 'ropaC'], sh: '#7a4a2a' },
  souv: ['escarabajo', () => { EB(1, 2, 9, 9, '#2a9aa8'); R(5, 3, 1, 8, '#1a6a78'); EB(3, 0, 5, 4, GOLD); P(0, 4, GOLD); P(10, 4, GOLD); P(0, 8, GOLD); P(10, 8, GOLD); P(3, 5, '#7ae0e8'); }]
});
/* ============ 3 · NUEVA YORK ============ */
theme(3, {
  stars: .7, sun: [.82, .2, 9, '#f4f0ff', 1], cloudC: null, tint: ['#2a2a7a', .16],
  far(w, h, a, b, c) { const by = h - 6; FAR.skyline(0, w, by, a, 31, 24, 70, '#ffd978'); const e = rd(w * .52); R(e - 13, by - 80, 26, 92, b); R(e - 9, by - 104, 18, 24, b); R(e - 5, by - 118, 10, 14, b); R(e, by - 140, 1, 22, b); for (let j = by - 100; j < by; j += 4) for (let i = e - 11; i < e + 12; i += 3) if ((i * 7 + j) % 5 < 2) P(i, j, '#ffd978'); const k = rd(w * .74); R(k - 9, by - 70, 18, 82, b); for (let i = 0; i < 5; i++) EB(k - 8 + i, by - 76 - i * 6, 16 - i * 2, 12, b); R(k, by - 118, 1, 16, b); for (let j = by - 66; j < by; j += 4) for (let i = k - 7; i < k + 8; i += 3) if ((i + j) % 3 === 0) P(i, j, '#8ff0ff'); },
  mid: { k: 'city', lit: 1, h: 110 }, near: { k: 'city', lit: 1, max: .7, h: 70 },
  walk: ['slab', '#8a8698', '#5a566a'], road: ['asphalt', '#3a3648'], pit: ['hole', '#120e1e'], lots: { g: .07, p: .13 },
  bld: [{ p: 3, bays: [3, 4], fl: [3, 5], wall: 'brick', cols: ['#a8523f', '#8a4638', '#b56a4a', '#6f4a52'], trim: '#d9c9b0', frame: '#e9e0d0', lintel: '#d9c9b0', roof: 'cornice', base: ['shop', 'stoop'], awn: .6, awnC: [['#2f5a4a', '#fff4d8'], ['#b8323f'], ['#3a3a5a', '#e8b84a']], signs: ['PIZZA', 'DELI', 'BAGELS', 'LAUNDRY', 'DINER'], tops: ['tank', 'ant', 'ac'], lit: .45, ledge: .6, hsign: .5, balc: .55, rail: 'iron', railC: '#1f1a2e', balcMax: 2, vsign: .2, vsignT: ['BAR', 'JAZZ', 'HOTEL'] },
  { p: 1, bays: [3, 4], fl: [5, 6], wall: 'glass', cols: ['#3a4a7a', '#4a5a8a', '#2f3f6a'], trim: '#6a7aa8', win: 'plain', skip: 1, roof: 'flat', base: 'shop', shopGlass: '#ffe9a8', signs: ['BANK', 'CAFE'], tops: ['ant', 'neon'], pil: 0, pipe: 0 }],
  plaza: [{ k: 'tree', c: ['#3f7a5a', '#5a9a6a', '#8ac08a'], p: 2 }, { k: 'lamp', lk: 3, p: 2 }, { k: 'kiosk', c: '#3a4a6a', sign: 'NEWS', p: 1 }, { k: 'bench', p: 1 }],
  haz: { low: ['hidrante', 'bolsas', 'cono'], move: ['rata', 'paloma', 'basquet'], air: ['diario'], pop: ['vapor'], veh: ['taxi', 'carrito'], plat: ['paloma', 'caja'] },
  drop: { who: { hair: '#3a2a25', top: '#3fae6a', hat: ['cap', '#3f66c4'] }, items: ['maceta', 'agua'], sh: '#3a3348' },
  traffic: [{ c: '#ffcf30', k: 'cab', L: 46 }, { c: '#ffcf30', k: 'cab', L: 46 }, { c: '#3a4a7a', k: 'van', L: 46 }],
  souv: ['pretzel', () => { EB(0, 1, 11, 10, '#c0782a'); EB(2, 3, 3, 4, '#00000000'); R(2, 4, 3, 3, '#3a2a48'); R(6, 4, 3, 3, '#3a2a48'); R(4, 8, 3, 1, '#3a2a48'); P(1, 3, '#fff'); P(9, 6, '#fff'); P(5, 2, '#fff'); }]
});
/* ============ 4 · SANTORINI ============ */
theme(4, {
  hills: { p: .46, max: 64, step: [10, 22], k: [1.9, 2.5], stairs: 3, deco: { k: 'wall', h: 13, c: ['#fbfaf4', '#d8d4c8', '#2f6fd0'], fl: ['#d8408a', '#ff8fc0'] } }, // escalinatas blancas con buganvillas
  sun: [.72, .58, 15, '#fffbe0'], cloudC: '#ffffff', alley: .5, lots: { g: 0, p: .2 },
  far(w, h, a, b, c) { const by = h - 6; FAR.sea(w, by, 34, '#2f8ae0', '#8fd0ff'); for (let i = 0; i < 16; i++) R(w * .72 - 10 + (i * 7) % 20, by - 32 + i * 2, 6 - (i % 3), 1, '#fffbe0'); FAR.hills(w * .36, by - 20, a, 18, 2, 1); PG([[w * .8, by - 30], [w * .86, by - 44], [w, by - 48], [w, by - 30]], a); const x = rd(w * .45); R(x - 4, by - 30, 9, 14, '#f4f4fa'); PG([[x - 5, by - 30], [x, by - 37], [x + 5, by - 30]], '#b8a078'); for (let k = 0; k < 4; k++) { const an = k * PI / 2 + .5; L(x, by - 33, x + cos(an) * 12, by - 33 + sin(an) * 12, '#fff'); } },
  mid: { k: 'sea', c: '#2f8ae0', c2: '#9fdcff', h: 40, boats: 4 }, near: null,
  walk: ['cobble', '#f4f0e8', '#c8c0b8'], road: ['sea', '#2f8ae0'],
  bld: [{ p: 3, bays: [2, 4], fl: [1, 3], wall: 'plaster', cols: ['#ffffff', '#f6f6fa', '#fdf8ee'], trim: '#ffffff', win: 'arch', frame: '#2f6fd0', glass: '#2a4a8a', shut: ['#2f6fd0'], roof: 'dome', fin: 'cruz', domeC: '#2f7fe0', finial: '#fff', base: 'door', doorC: ['#2f6fd0', '#1f5ab8'], door: 'arch', pipe: 0, vine: .6, vineF: '#e04fa0', box: .4, pil: 0, balc: .5, rail: 'solid', railC: '#fff', slab: '#e8e8f0' },
  { p: 3, bays: [2, 4], fl: [1, 2], wall: 'plaster', cols: ['#ffffff', '#fdf8ee', '#ffe8d8', '#f8f0ff'], trim: '#ffffff', win: 'arch', frame: '#2f6fd0', glass: '#2a4a8a', roof: 'flat', base: ['door', 'shop'], doorC: ['#2f6fd0', '#e04fa0'], door: 'arch', pipe: 0, vine: .7, vineF: '#e04fa0', pil: 0, awn: .6, awnC: [['#2f6fd0', '#fff']], signs: ['ΤΑΒΕΡΝΑ', 'ΚΑΦΕ', 'ΨΑΡΙΑ', 'ΦΟΥΡΝΟΣ'], signC: ['#2f6fd0'], signT: '#fff', balc: .6, rail: 'solid', railC: '#fff', tops: ['line', 'garden'] }],
  plaza: [{ k: 'tree', c: ['#e04fa0', '#f07ab8', '#4fa05a'], trunk: '#8a6a52', p: 2 }, { k: 'umbrella', c: ['#fff', '#2f6fd0'], chair: '#2f6fd0', p: 2 }, { k: 'tree', tk: 'cone', c: ['#3f7a5a', '#4f8a6a'], h: 44, p: 1 }, { k: 'bench', c: '#2f6fd0', p: 1 }],
  haz: { low: ['anfora', 'gatoDormido', 'maceta'], air: ['gaviota'], hang: ['pulpo'], veh: ['burro'], plat: ['gatoDormido', 'anfora'] },
  drop: { who: { hair: '#2b2440', top: '#fff', longHair: 1 }, items: ['agua', 'ropaC'], sh: '#2f6fd0' },
  souv: ['ojo azul', () => { EB(0, 0, 11, 11, '#1f4ab8'); EB(2, 2, 7, 7, '#fff'); EB(3, 3, 5, 5, '#59c0f0'); EB(4, 4, 3, 3, '#1a1a3a'); }]
});
/* ============ 5 · CIUDAD DE MÉXICO ============ */
theme(5, {
  sun: [.25, .6, 13, '#fff0b0'],
  far(w, h, a, b, c) { const by = h - 6; FAR.mount(w * .3, by, 180, 96, a, '#fff4ea'); for (let i = 0; i < 5; i++) EB(w * .3 - 6 + i * 5, by - 104 - i * 5, 10 + i * 3, 7, '#ffffffb0'); FAR.mount(w * .52, by, 190, 70, mix(a, b, .4), '#fff4ea'); FAR.skyline(0, w, by, b, 51, 6, 18); const x = rd(w * .7); R(x - 2, by - 84, 5, 84, b); R(x - 6, by - 20, 13, 20, b); R(x - 4, by - 88, 9, 4, b); PG([[x - 1, by - 88], [x - 7, by - 100], [x - 1, by - 96]], GOLD); PG([[x + 1, by - 88], [x + 7, by - 100], [x + 1, by - 96]], GOLD); R(x - 1, by - 100, 3, 12, GOLD); P(x, by - 102, GOLD); },
  mid: { k: 'low' }, near: { k: 'trees', c: '#7a4a9a', c2: '#b88ad8', h: 52 },
  walk: ['cobble', '#c8a888', '#9a7a62'], road: ['cobble', '#7a6a72'],
  bld: [{ p: 3, bays: [2, 4], fl: [1, 3], wall: 'plaster', cols: ['#f06a8a', '#f8b838', '#3fa8d8', '#f08a3a', '#8a5ad0', '#3fb88a'], trim: '#fff4d8', win: 'rect', frame: '#fff4d8', balc: .75, rail: 'iron', pots: .8, roof: 'cornice', base: 'shop', awn: .5, awnC: [['#e8455a', '#fff', '#3fae6a'], ['#f8b838', '#e8455a']], signs: ['TACOS', 'PANADERÍA', 'CANTINA', 'TORTAS', 'MERCADO'], tops: ['line', 'tank', 'garden'], box: .4, lamp: .4, fx(w, top, Y, rng) { if (rng.chance(.6)) { const y = Y(top - 4); L(0, y, w, y + 3, '#fff4d8'); for (let x = 2; x < w - 3; x += 5) R(x, y + rd(x / w * 3) + 1, 4, 4, ['#ff5a9a', '#ffe94d', '#59d0ff', '#8dff8a', '#ff9a2a', '#c08aff'][(x / 5 | 0) % 6]); } } }],
  plaza: [{ k: 'stall', c: ['#e8455a', '#fff', '#3fae6a'], sign: 'TACOS', who: { top: '#fff', apron: '#e8455a', hat: ['straw', '#e9c46a'], skin: SKINS[2], stache: 1 }, p: 2 }, { k: 'tree', c: ['#9a6ad8', '#b88ae8', '#d8b8f8'], p: 2 }, { k: 'fountain', p: 1 }, { k: 'kiosk', c: '#e8455a', sign: 'ELOTES', p: 1 }, { k: 'deco', spr: () => prop('cactus'), p: 1 }],
  amb: ['confetti', ['#ff5a9a', '#ffe94d', '#59d0ff', '#8dff8a', '#ff9a2a'], 22],
  haz: { low: ['cactus', 'caja', 'maceta'], move: ['alebrije', 'paloma'], air: ['sombreroV'], pend: ['pinata'], veh: ['vocho'], plat: ['paloma', 'maceta'] },
  drop: { who: { skin: SKINS[2], hair: '#2b2440', top: '#ff5a9a', longHair: 1, hat: ['flower', '#ffe94d'] }, items: ['dulces', 'agua', 'maceta'], sh: '#3fa8d8' },
  traffic: [{ c: '#f08fb0', c2: '#fff', k: 'beetle', L: 40 }, { c: '#3fae6a', c2: '#fff', k: 'beetle', L: 40 }],
  souv: ['taco', () => { EB(0, 1, 11, 16, (i, j) => j < 8 ? '#f0c060' : null); R(1, 1, 9, 2, '#5aa85a'); P(2, 0, '#e8455a'); P(5, 0, '#fff'); P(8, 0, '#e8455a'); P(4, 5, '#d8a040'); P(7, 6, '#d8a040'); }]
});
/* ============ 6 · ROMA ============ */
theme(6, {
  sun: [.8, .55, 14, '#fff2c8'],
  far(w, h, a, b, c) { const by = h - 6; FAR.hills(w, by, mix(a, PALS[6][2], .3), 16, 3); const x = rd(w * .52); EB(x - 58, by - 44, 116, 40, a); R(x - 58, by - 24, 116, 36, a); PG([[x + 20, by - 44], [x + 58, by - 30], [x + 58, by - 20], [x + 30, by - 30]], PALS[6][2]); for (let r = 0; r < 3; r++) for (let i = -50; i < 54; i += 9) { if (r === 2 && i > 16) continue; EB(x + i, by - 12 - r * 11, 5, 9, b); } FAR.dome(w * .2, by - 26, 34, 24, a); R(w * .2 - 20, by - 28, 40, 30, a); R(w * .2 - 1, by - 60, 3, 10, a); for (const px of [.06, .86, .93]) { const tx = w * px; R(tx, by - 40, 2, 40, c); EB(tx - 11, by - 50, 24, 12, c); } },
  mid: { k: 'low' }, near: { k: 'trees', c: '#4a5a42', h: 50 },
  walk: ['cobble', '#8a8088', '#5a5260'], road: ['cobble', '#5a5260'],
  bld: [{ p: 3, bays: [3, 5], fl: [3, 4], wall: 'plaster', cols: ['#e8a85a', '#d98a4a', '#f0c078', '#c8704a', '#e8b890'], trim: '#f8e0b8', shut: ['#4a7a5a', '#6a4a3a', '#3a5a6a'], balc: .6, rail: 'iron', pots: .7, roof: 'tile', roofC: ['#b85a3a', '#a84a32'], base: 'shop', awn: .7, awnC: [['#3f8a5a', '#fff4d8'], ['#b8323f', '#fff4d8'], ['#e8b84a']], signs: ['TRATTORIA', 'PIZZERIA', 'GELATO', 'BAR', 'FORNO'], tops: ['line', 'ant', 'garden', 'chim'], vine: .45, box: .4, lamp: .5, band: 1 }],
  plaza: [{ k: 'fountain', p: 2 }, { k: 'tree', tk: 'flat', c: ['#3f6a4a', '#4f7a5a', '#6f9a6a'], h: 50, p: 2 }, { k: 'stall', c: ['#ff8fb0', '#fff4d8'], sign: 'GELATO', goods: ['#ff8fb0', '#8fe0a0', '#ffe94d', '#c9a070'], p: 1 }, { k: 'statue', fc: '#e9e2d0', p: 1 }, { k: 'lamp', p: 1 }],
  haz: { hang: ['teja'], low: ['mesa', 'maceta', 'gatoDormido', 'anfora'], move: ['vespa', 'paloma'], air: ['pizza'], pop: ['chorro'], veh: ['columna'], plat: ['gatoDormido', 'paloma'] },
  drop: { who: { hair: '#8a8a98', top: '#3a3348', hat: ['bun', '#8a8a98'], skin: SKINS[0] }, items: ['maceta', 'tomate', 'ropaC', 'agua'], sh: '#4a7a5a' },
  traffic: [{ c: '#e8455a', k: 'beetle', L: 34 }, { c: '#7fd0c0', k: 'beetle', L: 34 }],
  souv: ['helado', () => { PG([[2, 5], [9, 5], [5.5, 12]], '#e0a85a'); EB(1, 0, 9, 7, '#ff8fb0'); EB(3, -2, 5, 5, '#fff4d8'); P(3, 2, '#ffc0d0'); P(5, 8, '#c08a42'); }]
});
/* ============ 7 · LISBOA ============ */
// medidas del puente: las usan el dibujo del fondo y los autos y luces que se mueven encima (83-ciudades4.js)
const puenteLisboa = (w, by) => {
  const x0 = rd(w * .36), x1 = rd(w * .92), a = x0 + 46, b = x1 - 46, dy = by - 68, top = by - 116;
  return { x0, x1, dy, top, torres: [a, b], cable: x => { const u = (x - a) / (b - a); return min(dy, rd(u < 0 ? top + (a - x) * 1.05 : u > 1 ? top + (x - b) * 1.05 : top + 43 * (1 - (2 * u - 1) ** 2))); } };
};
theme(7, {
  hills: { p: .34, max: 46, step: [8, 18], k: [3.6, 5], deco: { k: 'wall', h: 15, c: ['#f4f0e4', '#c8c0b0', '#e9c46a'], tile: ['#3f6fc0', '#f4f0e4', '#6a9ae0', '#f4f0e4', '#2f4f9a'] } }, // colinas suaves y largas, con azulejos
  sun: [.18, .5, 13, '#fffbe8'],
  far(w, h) { // Lisboa desde el río: el castillo en su colina, el puente 25 de Abril y, en la otra orilla, el Cristo Rey
    const by = h - 6, B = puenteLisboa(w, by), red = '#b84a52', pata = '#983a46', luz = '#d0747a', cx = rd(w * .2), st = '#dccbaa', sd = '#bba98c', gr = '#86a894', gd = '#6f947f';
    FAR.sea(w, by, 22, '#4a9ad8', '#a0d8f8');
    for (let x = rd(w * .84); x < w; x++) { const y = by - 60 + 16 * cos((x - w * .95) / (w * .11) * 1.5) - 32 * max(0, cos((x - w * .95) / (w * .11) * 1.5)); R(x, y, 1, by - y + 6, '#8fb4b4'); }
    { const x = rd(w * .95), y = by - 74; R(x - 5, y - 16, 3, 18, '#c4d2d4'); R(x + 3, y - 16, 3, 18, '#c4d2d4'); R(x - 6, y - 19, 13, 3, '#d4dfe0'); R(x - 1, y - 30, 3, 11, '#e4ecec'); R(x - 6, y - 28, 13, 2, '#e4ecec'); R(x - 1, y - 33, 3, 3, '#e4ecec'); }
    // cable, colgantes y tablero de celosía
    for (let x = B.x0; x < B.x1; x++) { const y = B.cable(x); if (x % 6 === 0) R(x, y, 1, B.dy - y, '#c86a7078'); P(x, y, red); }
    R(B.x0, B.dy, B.x1 - B.x0, 2, red); R(B.x0, B.dy + 6, B.x1 - B.x0, 1, red); for (let x = B.x0; x < B.x1; x++) P(x, B.dy + 2 + abs((x % 8) - 4), luz);
    // torres finas de dos patas, arriostradas en X (las del Golden Gate son macizas, con travesaños rectos)
    for (const x of B.torres) {
      R(x - 9, by - 24, 19, 6, '#d8d4cc');
      for (let y = B.top + 2; y < by - 24; y += 12) { if (y + 11 > B.dy - 2 && y < B.dy + 7) continue; L(x - 4, y + 1, x + 4, y + 10, red); L(x + 4, y + 1, x - 4, y + 10, red); R(x - 4, y + 11, 9, 1, red); }
      R(x - 6, B.top, 2, by - 24 - B.top, pata); R(x + 5, B.top, 2, by - 24 - B.top, pata); R(x - 7, B.top - 1, 15, 2, pata);
    }
    // colina del castillo
    const alto = x => 84 * Math.exp(-(((x - cx) / 58) ** 2) * .9) - 2 * sin(x / 7);
    for (let x = max(0, cx - 118); x < cx + 118; x++) { const y = by - alto(x); R(x, y, 1, by - y + 6, gr); if ((x * 7) % 5 < 2) R(x, y + 3 + (x * 13) % 9, 2, 2, gd); }
    const r = RNG(77); for (let n = 0; n < 46; n++) { const x = cx - 84 + r.i(0, 168), y0 = by - alto(x) + r.i(12, 46), ww = r.i(6, 10); if (y0 > by - 6) continue; R(x, y0, ww, 9, ['#f0e6d6', '#f0d9a8', '#ecc8c0', '#e4e8ec'][n % 4]); R(x - 1, y0 - 2, ww + 2, 3, '#cc8468'); P(x + 2, y0 + 3, '#8a90a8'); P(x + ww - 3, y0 + 3, '#8a90a8'); }
    { const y = by - 80; for (let k = -40; k < 40; k += 7) EB(cx + k, y - 5 + (k * k) / 190, 9, 9, k % 2 ? gd : '#5f8672');
      const muro = (x, ww, hh, c) => { R(x, y - hh, ww, hh + 3, c); R(x + ww - 2, y - hh, 2, hh + 3, sd); for (let q = 0; q < ww - 1; q += 4) R(x + q, y - hh - 2, 2, 2, c); };
      muro(cx - 33, 66, 9, st); for (const [d, ww, hh] of [[-36, 9, 14], [-17, 9, 18], [3, 10, 22], [20, 8, 15], [30, 8, 13]]) { muro(cx + d, ww, hh, st); R(cx + d + 3, y - hh + 4, 1, 4, '#8a7a68'); }
      R(cx - 5, y - 5, 5, 8, '#8a7a68'); R(cx + 7, y - 33, 1, 10, '#8a8078'); R(cx + 8, y - 33, 3, 4, '#5a9a6a'); R(cx + 11, y - 33, 4, 4, '#cc5a5a'); }
  },
  mid: { k: 'hills', houses: '#f4e8d8' }, near: { k: 'low', h: 56 },
  walk: ['wave', '#f0ece0', '#3a3a48'], road: ['tram', '#5a5868'],
  bld: [{ p: 3, bays: [2, 4], fl: [3, 4], wall: 'tile', cols: ['#4a8ad0', '#e8b83a', '#4aa88a', '#e88a9a', '#f4f0e4'], trim: '#fff8ea', frame: '#fff8ea', balc: .8, balcMax: 2, rail: 'iron', pots: .5, roof: 'tile', roofC: ['#c8603a', '#b8502a'], base: 'shop', wall2: 'stone', cols2: ['#e8dcc8'], awn: .5, awnC: [['#2f5a8a', '#fff4d8'], ['#b8323f']], signs: ['PASTELARIA', 'FADO', 'TASCA', 'LIVRARIA', 'GINJA', 'PADARIA'], tops: ['line', 'ant', 'chim'], lamp: .5 },
  { p: 1, bays: [2, 3], fl: [2, 3], wall: 'plaster', cols: ['#f8d868', '#f0a0a8', '#fff'], trim: '#fff8ea', shut: ['#3f8a6a', '#3f66a8'], balc: .6, rail: 'iron', roof: 'tile', roofC: ['#c8603a'], base: 'shop', signs: ['TASCA', 'CAFÉ'], tops: ['line'], box: .5 }],
  plaza: [{ k: 'kiosk', c: '#3f7a5a', sign: 'QUIOSQUE', w: 40, p: 2 }, { k: 'tree', c: ['#7a5ab8', '#9a7ad0', '#c0a8e8'], p: 2 }, { k: 'lamp', p: 2 }, { k: 'bench', p: 1 }, { k: 'statue', p: 1 }],
  haz: { low: ['maceta', 'caja', 'barril'], move: ['naranja', 'gallo', 'paloma'], air: ['gaviota'], hang: ['teja', 'ropa'], veh: ['tranvia'], plat: ['paloma', 'gatoDormido'] },
  drop: { who: { hair: '#8a8a98', top: '#2b2440', hat: ['hood', '#2b2440'] }, items: ['pescado', 'agua', 'ropaC', 'maceta'], sh: '#3f8a6a' },
  traffic: [{ c: '#ffcf30', c2: '#fff4d8', k: 'tram', L: 60, stripe: '#fff4d8', text: '28', textC: '#2b2440' }],
  souv: ['pastel de nata', () => { EB(0, 2, 11, 9, '#c88a3a'); EB(1, 2, 9, 6, '#ffd860'); P(3, 4, '#a85a1a'); P(6, 5, '#a85a1a'); P(7, 3, '#c07a2a'); R(1, 9, 9, 1, '#a86a2a'); }]
});
/* ============ 8 · BUENOS AIRES ============ */
theme(8, {
  sun: [.8, .5, 12, '#fff6dc'],
  far(w, h, a, b, c) { const by = h - 6; FAR.skyline(0, w, by, a, 81, 12, 44); const o = rd(w * .5); PG([[o - 5, by], [o - 3, by - 108], [o, by - 120], [o + 3, by - 108], [o + 5, by]], '#f4f0f8'); R(o + 1, by - 108, 3, 108, '#c8c0d8'); P(o, by - 90, b); const d = rd(w * .24); R(d - 22, by - 34, 44, 40, b); FAR.dome(d, by - 34, 20, 26, '#5a9a8a'); R(d, by - 68, 1, 10, '#5a9a8a'); R(d - 30, by - 22, 8, 26, b); R(d + 22, by - 22, 8, 26, b); const p = rd(w * .8); L(p - 30, by - 6, p + 40, by - 6, '#f4f0f8', 2); L(p - 6, by - 6, p + 14, by - 70, '#f4f0f8', 2); for (let i = 0; i < 7; i++) L(p + 14 - i * 2.4, by - 70 + i * 8, p + 8 + i * 5, by - 6, '#f4f0f8'); },
  mid: { k: 'city', max: .8 }, near: { k: 'trees', c: '#6a4a9a', c2: '#a88ad8', h: 56 },
  walk: ['vainilla', '#d8c898', '#a89868'], road: ['cobble', '#5a5468'],
  bld: [{ p: 2, bays: [2, 4], fl: [2, 3], wall: 'metal', cols: ['#f2c230', '#e8455a', '#2f8fd0', '#3fae6a', '#f08a2a'], trim: '#fff4d8', shut: ['#2f8fd0', '#e8455a', '#f2c230', '#3fae6a'], balc: .7, rail: 'wood', railC: '#7a3f2a', roof: 'flat', base: 'shop', awn: .5, signs: ['KIOSCO', 'BAR', 'PARRILLA', 'ALMACÉN', 'TANGO'], tops: ['line', 'ant', 'tank'], box: .3, pots: .5 },
  { p: 2, bays: [3, 5], fl: [4, 5], wall: 'plaster', cols: ['#e8dcc8', '#d8ccb8', '#f0e4d0'], trim: '#fff6e4', balc: .85, balcFull: .4, rail: 'iron', pots: .5, roof: 'dome', domeC: ['#5a6a8a'], base: 'shop', awn: .7, awnC: [['#2f5a4a', '#fff4d8'], ['#7a2f3f']], signs: ['CAFÉ', 'LIBRERÍA', 'HELADOS', 'PIZZA', 'FARMACIA'], band: 1, tops: ['ac', 'ant'], lamp: .5 },
  { p: 1, bays: [2, 3], fl: [1, 2], wall: 'brick', cols: ['#b86a4a', '#a85a42'], trim: '#e8dcc8', roof: 'cornice', base: 'shop', awn: .8, awnC: [['#74c5f4', '#fff']], signs: ['PANADERÍA', 'VERDULERÍA', 'KIOSCO'], tops: ['tank', 'line'], balc: .4 }],
  plaza: [{ k: 'tree', c: ['#8a6ad8', '#a88ae8', '#d0b8f8'], trunk: '#5a4a4a', p: 3 }, { k: 'kiosk', c: '#3f7a5a', sign: 'DIARIOS', p: 2 }, { k: 'gate', gk: 'goal', w: 44, p: 1 }, { k: 'lamp', p: 1 }, { k: 'bench', p: 1 }, { k: 'stall', c: ['#74c5f4', '#fff'], sign: 'CHORI', who: { top: '#fff', apron: '#74c5f4', skin: SKINS[1], stache: 1 }, p: 1 }],
  amb: ['petal', ['#a88ae8', '#c8b0f8'], 14],
  haz: { low: ['mesa', 'caja', 'maceta', 'tanguero'], move: ['paseaperros', 'futbol', 'paloma'], air: ['cotorra'], pop: ['baldosa'], veh: ['colectivo'], plat: ['paloma', 'gatoDormido'] },
  drop: { who: { hair: '#c8c0d0', top: '#ff8fab', hat: ['bun', '#c8c0d0'], skin: SKINS[0] }, items: ['agua', 'maceta', 'alfajor'], sh: '#3f7a5a' },
  traffic: [{ c: '#2b2440', c2: '#ffcf30', k: 'cab', L: 44, signC: '#ffcf30' }, { c: '#e8455a', c2: '#2b6fd0', k: 'bus', L: 64, stripe: '#ffe94d', text: '152' }],
  souv: ['mate', () => { EB(1, 3, 9, 9, '#8a5a3c'); R(1, 3, 9, 2, '#c9c4d6'); R(2, 4, 7, 1, '#5aa85a'); L(7, 4, 10, -2, '#c9c4d6'); P(3, 7, '#a8744a'); R(3, 11, 5, 1, '#6a4028'); }]
});
/* ============ 9 · SÍDNEY ============ */
theme(9, {
  sun: [.75, .6, 14, '#ffe8b0'],
  far(w, h, a, b, c) { const by = h - 6; FAR.sea(w, by, 20, '#3f6ab8', '#ffb0a0'); const bx = rd(w * .3); for (let x = -70; x <= 70; x++) { const y = by - 22 - 44 * (1 - (x / 70) ** 2); R(bx + x, y, 1, 2, b); P(bx + x, by - 22 - 30 * (1 - (x / 70) ** 2), b); if (x % 7 === 0) R(bx + x, y, 1, by - 22 - y, b); } R(bx - 80, by - 24, 160, 3, b); R(bx - 74, by - 40, 6, 40, b); R(bx + 68, by - 40, 6, 40, b); const ox = rd(w * .64); R(ox - 44, by - 22, 92, 8, a); for (const [dx, s] of [[-30, 26], [-12, 34], [8, 28], [26, 20], [40, 14]]) PG([[ox + dx - s * .5, by - 22], [ox + dx + s * .35, by - 22 - s], [ox + dx + s * .5, by - 22]], '#fff4ea'); },
  mid: { k: 'city', max: .7 }, near: { k: 'palms', h: 58 },
  walk: ['wood', '#c8a878', '#9a7a52'], road: ['sand', '#f0d8a0'],
  bld: [{ p: 3, bays: [2, 3], fl: [2, 2], wall: 'plaster', cols: ['#f0c8a8', '#c8e0d8', '#f8e8b8', '#e8b8c0', '#b8d0e8'], trim: '#fff', balc: 1, balcFull: 1, rail: 'iron', railC: '#fff', roof: 'flat', base: ['stoop', 'door'], tops: ['chim', 'ant'], box: .4, vine: .3, fx(w, top, Y) { for (let x = 1; x < w - 1; x += 2) P(x, Y(top) + 6 + (x % 4 ? 0 : 1), '#fff'); } },
  { p: 2, bays: [2, 3], fl: [1, 1], wall: 'woodH', cols: ['#59c8d8', '#f8d858', '#f08a7a'], trim: '#fff', roof: 'flat', base: 'shop', awn: 1, awnC: [['#fff', '#59c8d8'], ['#fff', '#f08a7a']], signs: ['SURF', 'FISH', 'JUICE'], pil: 0, pipe: 0 }],
  plaza: [{ k: 'tree', tk: 'palm', c: ['#3f8a4a', '#5aa85a'], p: 2 }, { k: 'tower', c: '#ffd23a', c2: '#e8455a', p: 2 }, { k: 'umbrella', c: ['#ffd23a', '#e8455a'], chair: '#59c8d8', p: 2 }, { k: 'deco', spr: () => prop('surf'), p: 1 }],
  haz: { low: ['cono', 'maceta', 'caja'], move: ['canguro', 'ibis', 'pelotaplaya'], air: ['urraca', 'bumeran'], plat: ['ibis', 'gatoDormido'] },
  drop: { who: { hair: '#e8c060', top: '#59c8d8', hat: ['straw', '#e9c46a'] }, items: ['agua', 'ropaC'], sh: '#fff' },
  souv: ['búmeran', () => { TL([[1, 9], [5, 2], [10, 9]], '#c98a5c', 3); P(1, 9, '#e8455a'); P(10, 9, '#e8455a'); P(5, 2, '#fff'); P(3, 6, '#ffd23a'); P(8, 6, '#ffd23a'); }]
});
/* ============ 10 · CIUDAD DEL CABO ============ */
theme(10, {
  sun: [.2, .45, 13, '#fff6c8'], alley: .5,
  far(w, h, a, b, c) { const by = h - 6, x = w * .5; PG([[x - 150, by], [x - 110, by - 78], [x - 96, by - 86], [x + 70, by - 86], [x + 86, by - 76], [x + 130, by]], a); for (let i = 0; i < 9; i++) R(x - 90 + i * 18, by - 86, 2, 20 + (i * 7) % 26, b); for (let i = 0; i < 12; i++) EB(x - 100 + i * 15, by - 94 + (i % 3) * 2, 26, 9, '#ffffffd0'); PG([[x + 110, by], [x + 150, by - 66], [x + 162, by - 70], [x + 196, by]], b); L(x + 20, by - 4, x + 60, by - 84, c); R(x + 38, by - 46, 6, 4, '#e8455a'); FAR.skyline(0, w, by, c, 101, 4, 14); },
  mid: { k: 'low' }, near: { k: 'trees', h: 50 },
  walk: ['cobble', '#a89a98', '#7a6c6c'], road: ['asphalt', '#4a4658'],
  bld: [{ p: 3, bay: 19, bays: [2, 3], fl: [1, 2], wall: 'plaster', cols: ['#ff5a9a', '#b8e03a', '#3fd0d8', '#ffd23a', '#ff8a3a', '#a86ae8', '#3fa8f0'], trim: '#fff', frame: '#fff', roof: 'cornice', base: 'stoop', doorC: ['#2b2440', '#fff', '#3a6a5a'], door: 'rect', lintel: '#fff', band: 1, pipe: 0, tops: ['line', 'dish'], lamp: .5, box: .3, shut: null }],
  plaza: [{ k: 'tree', tk: 'flat', c: ['#4a7a4a', '#5a8a52', '#8ab06a'], h: 46, p: 2 }, { k: 'tree', tk: 'palm', c: ['#3f8a4a', '#5aa85a'], p: 1 }, { k: 'stall', c: ['#ff5a9a', '#fff'], sign: 'BLOMME', goods: ['#ff6fb0', '#ffd23a', '#fff', '#ff8a3a'], tall: 1, p: 2 }, { k: 'statue', p: 1 }],
  haz: { low: ['protea', 'caja', 'barril'], move: ['pinguino', 'babuino'], air: ['gaviota'], veh: ['combi'], plat: ['pinguino', 'protea'] },
  drop: { who: { skin: SKINS[3], hair: '#2b2440', top: '#ffd23a', hat: ['bandana', '#ff5a9a'] }, items: ['agua', 'maceta'], sh: '#fff' },
  traffic: [{ c: '#fff', c2: '#3fae6a', k: 'van', L: 48 }, { c: '#ffd23a', k: 'sedan', L: 42 }],
  souv: ['protea', () => { R(5, 6, 1, 6, '#3f9a52'); for (let i = 0; i < 5; i++) PG([[5.5, 7], [1 + i * 2, 1 + abs(i - 2)], [3 + i * 2, 0 + abs(i - 2)]], i % 2 ? '#ff8fb8' : '#ff5a9a'); EB(3, 3, 5, 4, '#fff0f4'); P(7, 9, '#3f9a52'); }]
});
/* ============ 11 · PEKÍN ============ */
theme(11, {
  sun: [.25, .5, 15, '#ffe890'], cloudC: '#ffd8a0',
  far(w, h, a, b, c) { const by = h - 6; const prof = x => by - 44 - 26 * sin(x / w * PI * 3 + 1) - 10 * sin(x / w * PI * 7); for (let x = 0; x < w; x++) { const y = prof(x); R(x, y, 1, by - y + 12, a); R(x, y - 4, 1, 4, b); if (x % 4 < 2) P(x, y - 5, b); } for (const u of [.12, .34, .58, .82]) { const x = rd(w * u), y = prof(x); R(x - 5, y - 15, 10, 15, b); R(x - 6, y - 17, 12, 2, b); for (let i = -6; i < 6; i += 3) P(x + i, y - 18, b); } const tx = rd(w * .68); R(tx - 26, by - 14, 52, 20, c); for (let i = 0; i < 3; i++) { const ww = 44 - i * 11, y = by - 22 - i * 13; R(tx - ww / 2 + 4, y - 4, ww - 8, 14, '#c8404a'); PG([[tx - ww / 2 - 3, y + 2], [tx - ww / 2 + 3, y - 5], [tx + ww / 2 - 3, y - 5], [tx + ww / 2 + 3, y + 2]], '#3f6ac8'); } R(tx - 1, by - 62, 3, 6, GOLD); },
  mid: { k: 'low' }, near: { k: 'trees', c: '#b88a2a', c2: '#f0c84a', h: 50 },
  walk: ['slab', '#9a9498', '#6a6468'], road: ['asphalt', '#4a444e'],
  bld: [{ p: 3, bay: 18, bays: [3, 5], fl: [1, 2], wall: 'brick', cols: ['#8a8890', '#7a7880', '#9a9498'], trim: '#c8404a', win: 'shoji', frame: '#c8404a', roof: 'pagoda', roofC: ['#5a5e6a', '#4a4e5a'], base: ['wall', 'door'], doorC: ['#c8404a'], door: 'rect', pipe: 0, lamp: 1, pil: 0, lit: .3, fx(w, top, Y, rng) { for (let x = 5; x < w - 6; x += 12) { R(x + 1, Y(top) + 12, 1, 3, GOLD); EB(x - 1, Y(top) + 14, 5, 6, '#e03a3a'); P(x + 1, Y(top) + 20, GOLD); } } },
  { p: 1, bay: 18, bays: [2, 3], fl: [2, 3], wall: 'plaster', cols: ['#c8404a', '#b8323f'], trim: '#e8b84a', win: 'shoji', frame: '#e8b84a', roof: 'pagoda', roofC: ['#3f8a6a', '#3f6ac8'], base: 'shop', signs: ['茶', '面', '酒', '饺子', '书店', '饭店', '药'], signC: ['#2b2440'], signT: '#e8b84a', balc: .8, balcFull: .8, rail: 'wood', railC: '#e8b84a', pipe: 0, awn: .4, awnC: [['#e8b84a', '#c8404a']] }],
  plaza: [{ k: 'gate', gk: 'paifang', c: '#c8404a', w: 50, p: 2 }, { k: 'tree', c: ['#e8b83a', '#f8d860', '#fff0a0'], p: 2 }, { k: 'lamp', lk: 2, p: 2 }, { k: 'stall', c: ['#c8404a', '#e8b84a'], goods: ['#e03a3a', '#e85a3a'], tall: 1, sign: '包子', w: 44, p: 1 }],
  haz: { low: ['caja', 'maceta', 'barril'], move: ['bici'], air: ['cometa'], pend: ['farolillo'], pop: ['petardos'], veh: ['dragon', 'leon'], plat: ['gatoDormido', 'paloma'] },
  drop: { who: { hair: '#2b2440', top: '#3f6ac8', hat: ['cone', '#e9c46a'] }, items: ['agua', 'maceta'], sh: '#c8404a' },
  traffic: [{ c: '#c8404a', k: 'sedan', L: 40 }, { c: '#e9e6ef', k: 'van', L: 44 }],
  souv: ['tanghulu', () => { R(5, 0, 1, 12, '#c9a070'); for (let i = 0; i < 4; i++) { EB(2, i * 3 - 1, 7, 4, '#e03a3a'); P(3, i * 3, '#ff9a8a'); } }]
});
/* ============ 12 · MOSCÚ ============ */
theme(12, {
  stars: .6, sun: [.2, .22, 9, '#f8f4ff', 1], snow: 1, edge: '#ffffff', cloudC: null,
  far(w, h, a, b, c) { const by = h - 6; R(0, by - 16, w, 28, b); for (let x = 0; x < w; x += 6) R(x, by - 20, 3, 4, b); const k = rd(w * .22); R(k - 8, by - 70, 16, 60, b); PG([[k - 9, by - 70], [k, by - 104], [k + 9, by - 70]], '#3f8a6a'); R(k, by - 112, 1, 8, GOLD); P(k - 1, by - 110, '#ff5a5a'); P(k + 1, by - 110, '#ff5a5a'); P(k, by - 113, '#ff5a5a'); EB(k - 3, by - 62, 7, 7, '#ffe9a8'); const x = rd(w * .58), ds = [[-30, 40, '#3fae6a', '#ffe94d'], [-16, 56, '#e8455a', '#fff'], [0, 76, '#3f66c4', '#fff'], [16, 52, '#ff9a2a', '#3fae6a'], [30, 42, '#e8455a', '#ffe94d']]; R(x - 40, by - 24, 80, 30, '#b8504a'); for (const [dx, hh, c1, c2] of ds) { R(x + dx - 4, by - hh, 9, hh - 10, '#c8605a'); EB(x + dx - 7, by - hh - 13, 15, 16, (i, j) => (i + j) % 4 < 2 ? c1 : c2); PG([[x + dx - 3, by - hh - 11], [x + dx + .5, by - hh - 19], [x + dx + 4, by - hh - 11]], c1); R(x + dx, by - hh - 23, 1, 5, GOLD); } },
  mid: { k: 'city', lit: 1, max: .7 }, near: { k: 'pines', cap: '#fff', h: 60 },
  walk: ['snow', '#e8eef8', '#b8c8e0'], road: ['snow', '#c8d4ec'],
  bld: [{ p: 3, bays: [3, 5], fl: [3, 4], wall: 'plaster', cols: ['#f0d888', '#a8d8c0', '#f0b0b8', '#b8c8e8', '#f4e8d0'], trim: '#ffffff', frame: '#fff', win: 'arch', lintel: '#fff', balc: .5, rail: 'stone', railC: '#fff', roof: 'cornice', base: 'shop', signs: ['ЧАЙ', 'БЛИНЫ', 'КАФЕ', 'ТЕАТР', 'ХЛЕБ', 'КНИГИ', 'АПТЕКА'].slice(1), band: 1, lit: .55, tops: ['chim', 'ant', 'flag'], flagC: ['#fff', '#3f66c4', '#e8455a'], lamp: .6, awn: .4 },
  { p: 1, bays: [2, 2], fl: [2, 3], wall: 'plaster', cols: ['#fff', '#f4e8d0'], trim: '#e8b84a', win: 'arch', roof: 'onion', domeC: ['#e8b84a', '#3f66c4', '#3fae6a'], base: 'door', door: 'arch', doorC: ['#7a4a3a'], lit: .5 }],
  plaza: [{ k: 'tree', tk: 'cone', c: ['#2f6a5a', '#3f7a6a'], cap: '#fff', h: 46, p: 3 }, { k: 'lamp', lk: 1, p: 2 }, { k: 'kiosk', c: '#b8323f', sign: 'БЛИНЫ', p: 1 }, { k: 'deco', spr: () => prop('snowman'), p: 1 }, { k: 'statue', p: 1 }],
  amb: ['snow', ['#fff', '#e0e8f8'], 40],
  haz: { low: ['nieveMono', 'matrioska', 'caja'], move: ['nieveBola', 'trineo'], air: ['cuervo'], door: ['babushka'], hang: ['carambano'], plat: ['matrioska', 'cuervo'] },
  drop: { who: { hair: '#c8c0d0', top: '#8a3a5a', hat: ['ushanka', '#6a4a3a'] }, items: ['nieve', 'agua'], sh: '#fff' },
  traffic: [{ c: '#b8323f', c2: '#fff', k: 'tram', L: 60, stripe: '#fff' }],
  souv: ['matrioska', () => { g.drawImage(prop('matry'), -1, -3); }]
});
/* ============ 13 · CÓRDOBA ============ */
theme(13, {
  sun: [.78, .52, 13, '#fff0c0'],
  far(w, h, a, b, c) { const by = h - 6; FAR.hills(w, by, mix(a, PALS[13][1], .45), 62, 2.2, .4); FAR.hills(w, by, a, 44, 3.4, 2); FAR.hills(w, by, b, 22, 5, 1); const x = rd(w * .56); R(x - 30, by - 30, 60, 36, '#e8d0a8'); for (const dx of [-24, 24]) { R(x + dx - 7, by - 62, 14, 62, '#e8d0a8'); FAR.dome(x + dx, by - 62, 14, 9, '#c8a878'); R(x + dx, by - 76, 1, 6, '#c8a878'); EB(x + dx - 3, by - 54, 6, 9, c); EB(x + dx - 3, by - 40, 6, 9, c); } FAR.dome(x, by - 30, 30, 22, '#d8b888'); R(x, by - 58, 1, 8, '#c8a878'); EB(x - 5, by - 22, 10, 22, c); const ax = rd(w * .2); R(ax - 20, by - 26, 12, 32, '#e8d0a8'); R(ax + 8, by - 26, 12, 32, '#e8d0a8'); R(ax - 20, by - 32, 40, 8, '#e8d0a8'); EB(ax - 8, by - 26, 16, 20, a); },
  mid: { k: 'hills', houses: '#f0d8b0' }, near: { k: 'trees', h: 52 },
  walk: ['slab', '#d0b898', '#a08868'], road: ['cobble', '#6a5e68'],
  bld: [{ p: 2, bays: [3, 5], fl: [2, 3], wall: 'stone', cols: ['#e8d0a8', '#d8c098', '#f0dcb8'], trim: '#fff0d0', win: 'arch', frame: '#8a5a3c', balc: .6, rail: 'iron', pots: .6, roof: 'tile', roofC: ['#b85a3a'], base: ['arcade', 'shop'], signs: ['CRIOLLOS', 'PEÑA', 'LOMITOS', 'ALFAJORES', 'FERNET'], tops: ['line', 'ant'], lamp: .6, band: 1 },
  { p: 2, bays: [2, 4], fl: [2, 4], wall: 'brick', cols: ['#c8784a', '#b86a42', '#d88a5a'], trim: '#f0e0c8', balc: .7, balcFull: .5, rail: 'glass', railC: '#e8e0d0', roof: 'flat', base: 'shop', awn: .7, awnC: [['#74c5f4', '#fff'], ['#e8455a', '#fff'], ['#3fae6a']], signs: ['KIOSCO', 'BAR', 'HELADOS', 'CUARTETO'], tops: ['tank', 'ac', 'line'], hsign: .4 }],
  plaza: [{ k: 'fountain', p: 2 }, { k: 'tree', c: ['#4f8a4a', '#6aa85a', '#9ac87a'], p: 2 }, { k: 'gate', gk: 'goal', w: 44, p: 1 }, { k: 'kiosk', c: '#3f66a8', sign: 'KIOSCO', p: 1 }, { k: 'lamp', p: 1 }, { k: 'stall', c: ['#74c5f4', '#fff'], sign: 'CHORI', p: 1 }],
  haz: { hang: ['teja'], low: ['fernet', 'mesa', 'maceta', 'cuartetero'], move: ['cabrito', 'futbol', 'paloma'], air: ['cotorra'], pop: ['chorro', 'baldosa'], veh: ['trole'], plat: ['paloma', 'gatoDormido'] },
  drop: { who: { hair: '#3a2a25', top: '#74c5f4', top2: '#fff', skin: SKINS[1] }, items: ['agua', 'alfajor', 'maceta'], sh: '#3f7a5a' },
  traffic: [{ c: '#3fae6a', c2: '#fff4d8', k: 'tram', L: 62, stripe: '#fff4d8', text: 'A' }, { c: '#ffcf30', k: 'cab', L: 42 }],
  souv: ['alfajor', () => { EB(0, 2, 11, 9, '#6a4028'); R(0, 5, 11, 3, '#fff4d8'); EB(1, 2, 9, 4, '#8a5a3c'); P(3, 3, '#a8744a'); P(7, 3, '#a8744a'); }]
});
/* ============ 14 · RÍO DE JANEIRO ============ */
// Cristo Redentor: x = centro, y = a los pies. Cabeza con pelo y barba, mangas anchas que cuelgan, manos y túnica con pliegues
const cristoRedentor = (x, y) => {
  const a = '#fbf7ee', b = '#dcd4c6', c = '#b4a898', p = (dx, dy, w, h, k) => R(x + dx, y - dy, w, h, k); // dy = altura de arriba de la pieza
  p(-4, 0, 9, 2, c); p(-3, 1, 7, 1, b); // pedestal
  p(-2, 18, 5, 17, a); p(-3, 5, 7, 4, a); // túnica larga y angosta, apenas abierta abajo
  p(2, 17, 1, 16, b); p(3, 5, 1, 4, b); p(-1, 10, 1, 9, b); p(1, 11, 1, 10, c); // pliegues que alargan las piernas
  for (let k = 0; k < 4; k++) p(-2 + k, 16 - k, 2, 1, b); // manto cruzado
  for (const s of [-1, 1]) for (let q = 3; q < 11; q++) { const g0 = q > 8 ? 1 : q > 6 ? 4 : q > 4 ? 3 : 4; p(s * q, 18, 1, g0, a); p(s * q, 18 - g0, 1, 1, q > 8 ? b : c); } // brazos, manga que cuelga en la muñeca y mano
  p(-3, 19, 7, 1, a); p(3, 19, 1, 1, b); p(-1, 23, 3, 5, c); p(0, 22, 1, 2, a); p(0, 20, 1, 1, b); // hombros, pelo hasta los hombros, cara y barba
};
theme(14, {
  hills: { p: .5, max: 84, step: [14, 28], k: [1.5, 2], stairs: 4, deco: { k: 'wall', h: 16, c: ['#e8e0d0', '#b8b0a0', '#ffd23a'], tile: ['#e8455a', '#ffd23a', '#3fae6a', '#3f8ad0', '#e8455a', '#fff'] } }, // escaleras empinadas de mosaicos, como en las favelas
  sun: [.2, .5, 15, '#fff8c8'],
  far(w, h, a, b, c) { const by = h - 6; FAR.sea(w, by, 20, '#2f9ad0', '#a0e8f0'); const sx = rd(w * .62); EB(sx - 26, by - 86, 52, 150, (i, j) => j < 80 ? a : null); EB(sx + 22, by - 44, 50, 80, (i, j) => j < 40 ? b : null); L(sx + 4, by - 84, sx + 46, by - 42, c); R(sx + 22, by - 66, 6, 4, '#e8455a'); const cx = rd(w * .22); PG([[cx - 70, by], [cx - 10, by - 82], [cx + 4, by - 86], [cx + 60, by]], b); cristoRedentor(cx - 3, by - 88); for (const px of [.4, .46, .9, .96]) FAR.palm(w * px, by, 24, c); },
  mid: { k: 'hills', houses: '#f0a878' }, near: { k: 'palms', h: 60 },
  walk: ['wave', '#f4f0e4', '#2b2a38'], road: ['sand', '#f4dca0'],
  bld: [{ p: 3, bay: 15, bays: [2, 4], fl: [2, 4], wall: 'brick', cols: ['#e88a5a', '#f0b04a', '#5ab8d8', '#e86a8a', '#8ad06a', '#f4e8d0', '#b87ad8'], trim: '#fff4d8', ww: 6, wh: 9, frame: '#fff4d8', roof: 'flat', base: ['shop', 'door'], signs: ['SUCOS', 'AÇAÍ', 'BOTECO', 'SAMBA', 'PADARIA', 'LANCHES'], awn: .5, awnC: [['#3fae6a', '#ffd23a'], ['#fff', '#3f8ad0']], tops: ['tank', 'dish', 'line', 'ant'], topP: .7, balc: .6, rail: 'solid', railC: '#fff4d8', pil: 0, skip: .2, ledge: .4, ledgeC: '#5ab8d8' }],
  plaza: [{ k: 'tree', tk: 'palm', c: ['#3f9a4a', '#5ab85a'], coco: 1, p: 3 }, { k: 'umbrella', c: ['#ffd23a', '#3fae6a'], chair: '#fff', p: 2 }, { k: 'gate', gk: 'goal', w: 44, p: 2 }, { k: 'stall', c: ['#3fae6a', '#ffd23a'], sign: 'COCO', goods: ['#5aa85a', '#8ad06a'], p: 1 }],
  amb: ['confetti', ['#3fae6a', '#ffd23a', '#3f8ad0', '#fff'], 12],
  haz: { low: ['bailarina', 'caja', 'cono'], move: ['futbol', 'coco', 'cangrejo', 'pelotaplaya'], air: ['tucan'], veh: ['carpincho'], plat: ['tucan', 'gatoDormido'] },
  drop: { who: { skin: SKINS[3], hair: '#2b2440', top: '#ffd23a', top2: '#3fae6a' }, items: ['coco', 'agua'], sh: '#3f8ad0' },
  souv: ['agua de coco', () => { EB(0, 2, 11, 10, '#5aa85a'); EB(2, 2, 7, 4, '#f4f0e0'); L(6, 4, 9, -2, '#ff5a9a'); P(2, 7, '#7ac86a'); R(3, 11, 5, 1, '#3f8a4a'); }]
});
/* ============ 15 · MIAMI ============ */
theme(15, {
  sun: [.7, .6, 16, '#fff0c0'], cloudC: '#ffd8c8',
  far(w, h, a, b, c) { const by = h - 6; FAR.sea(w, by, 18, '#3fb8e0', '#c0f4ff'); FAR.skyline(w * .1, w * .55, by - 8, b, 151, 20, 64, '#fff1c2'); const sx = rd(w * .74); PG([[sx - 46, by - 16], [sx + 50, by - 16], [sx + 42, by - 6], [sx - 40, by - 6]], '#fff'); R(sx - 34, by - 26, 66, 10, '#fff'); R(sx - 26, by - 34, 46, 8, '#fff'); for (let i = -30; i < 30; i += 5) P(sx + i, by - 21, '#3f8ad0'); R(sx - 6, by - 42, 8, 8, '#e8455a'); R(sx + 6, by - 40, 6, 6, '#e8455a'); for (const px of [.04, .6, .94]) FAR.palm(w * px, by, 30, c); },
  mid: { k: 'city', max: .75 }, near: { k: 'palms', h: 62 },
  walk: ['slab', '#f0c8c0', '#d09a98'], road: ['asphalt', '#5a5670'],
  bld: [{ p: 3, bays: [3, 4], fl: [2, 3], wall: 'plaster', cols: ['#ff9ab8', '#8ae8d0', '#fff0a0', '#a8d8ff', '#d0b0ff', '#fff'], trim: ['#fff', '#59d0ff', '#ff5a9a'], win: 'rect', frame: '#fff', glass: '#3fa8c8', roof: 'flat', base: 'shop', band: 1, signs: ['HOTEL', 'OCEAN', 'DINER', 'CAFE', 'DECO'], signC: ['#ff5a9a', '#27c8d8', '#8a5ad0'], signT: '#fff', vsign: .5, vsignT: ['HOTEL', 'BAR', 'DECO'], vsignC: ['#ff5a9a', '#27e8f0', '#ffe94d'], tops: ['neon', 'flag', 'ant'], awn: .6, awnC: [['#ff5a9a', '#fff'], ['#27c8d8', '#fff'], ['#fff0a0', '#fff']], balc: .6, rail: 'solid', railC: '#fff', fx(w, top, Y, rng, wc, trim) { const m = fl(w / 2); R(m - 3, Y(top), 6, top - 30, trim); for (let j = 4; j < top - 30; j += 6) R(m - 3, Y(top) + j, 6, 1, wc); } }],
  plaza: [{ k: 'tree', tk: 'palm', c: ['#3fa05a', '#5ac06a'], h: 50, p: 3 }, { k: 'tower', c: '#ff9ab8', c2: '#59d0ff', p: 2 }, { k: 'umbrella', c: ['#ff5a9a', '#fff'], chair: '#27c8d8', p: 2 }],
  haz: { low: ['flamenco', 'cono'], move: ['patinador', 'pelotaplaya'], air: ['pelicano'], pop: ['caiman'], veh: ['descapotable'], plat: ['gatoDormido', 'paloma'] },
  drop: { who: { hair: '#e8c060', top: '#ff5a9a', hat: ['cap', '#27c8d8'] }, items: ['agua', 'coco'], sh: '#fff' },
  traffic: [{ c: '#ff6f9a', k: 'conv', L: 48, H: 18, seat: '#fff' }, { c: '#27c8d8', k: 'classic', L: 48 }],
  souv: ['flamenco', () => { EB(1, 5, 8, 6, '#ff8fb0'); R(8, 1, 2, 6, '#ff8fb0'); EB(6, 0, 4, 3, '#ff8fb0'); P(5, 1, '#2b2440'); R(4, 11, 1, 2, '#ff8fb0'); EB(3, 7, 4, 3, '#ffc0d0'); }]
});
/* ============ 16 · SAN FRANCISCO ============ */
theme(16, {
  sun: [.82, .5, 13, '#ffe8c8'], fog: '#e8f0f4', cloudC: '#e8f0f4',
  hills: { p: .42, max: 66, step: [12, 30] }, // calles en cuesta
  far(w, h, a, b, c) { const by = h - 6; FAR.sea(w, by, 18, '#5a8aa8', '#c0d8e0'); FAR.hills(w * .3, by - 6, a, 40, 2, 2); const x0 = rd(w * .28), x1 = rd(w * .92), dy = by - 34, red = '#e8553a'; R(x0, dy, x1 - x0, 3, red); for (const tx of [x0 + 50, x1 - 50]) { R(tx - 3, by - 112, 2, 112, red); R(tx + 2, by - 112, 2, 112, red); for (let j = by - 108; j < dy; j += 16) R(tx - 3, j, 7, 2, red); } for (let x = x0; x < x1; x++) { const u = (x - x0 - 50) / (x1 - x0 - 100), y = u < 0 ? by - 112 + (x0 + 50 - x) * 1.5 : u > 1 ? by - 112 + (x - x1 + 50) * 1.5 : by - 112 + 72 * (1 - (2 * u - 1) ** 2); R(x, min(y, dy), 1, 2, red); if (x % 4 === 0 && y < dy) R(x, y, 1, dy - y, '#e8553a70'); } const px = rd(w * .12); PG([[px - 9, by], [px, by - 78], [px + 9, by]], b); R(px, by - 88, 1, 10, b); },
  mid: { k: 'hills', houses: '#f4e0d0' }, near: { k: 'low', h: 56 },
  walk: ['slab', '#b8b8c0', '#8a8a98'], road: ['tram', '#55556a'],
  bld: [{ p: 3, bay: 16, bays: [2, 3], fl: [2, 3], wall: 'woodH', cols: ['#f0b8a0', '#a8d0d8', '#f8e0a0', '#c8b8e8', '#b8e0b8', '#f8c0d0'], trim: '#fff', frame: '#fff', lintel: '#fff', roof: 'gable', roofC: ['#5a5a70', '#7a4a4a'], base: ['garage', 'stoop'], doorC: ['#b8323f', '#2f5a8a', '#3a6a5a'], balc: .55, rail: 'solid', railC: '#fff', balcMax: 1, band: 1, pipe: 0, box: .3, ledge: .7, ledgeC: '#fff', hsign: 0 }],
  plaza: [{ k: 'tree', c: ['#4f7a5a', '#6a9a6a', '#9ac08a'], p: 2 }, { k: 'lamp', lk: 3, p: 2 }, { k: 'bench', p: 1 }, { k: 'kiosk', c: '#a8323f', sign: 'CABLE CAR', w: 46, p: 1 }, { k: 'tree', tk: 'cone', c: ['#3f6a5a', '#4f7a6a'], h: 48, p: 1 }],
  haz: { low: ['hidrante', 'loboMarino', 'cono', 'caja'], move: ['skater', 'masamadre'], air: ['gaviota'], veh: ['cablecar'], plat: ['gatoDormido', 'paloma'] },
  drop: { who: { hair: '#8a5a3c', top: '#8a5ad0', hat: ['beanie', '#e8455a'] }, items: ['maceta', 'agua'], sh: '#fff' },
  traffic: [{ c: '#a8323f', c2: '#e9c46a', k: 'cable', L: 58, roofC: '#e9c46a', stripe: '#e9c46a' }, { c: '#59a8d8', k: 'sedan', L: 42 }],
  souv: ['campanita', () => { EB(1, 1, 9, 14, (i, j) => j < 8 ? GOLD : null); R(0, 8, 11, 2, '#e8a82a'); EB(4, 9, 3, 3, '#8a5a3c'); R(4, 0, 3, 2, '#e8a82a'); P(3, 3, '#fff8c8'); }]
});
/* ============ 17 · MADRID ============ */
theme(17, {
  sun: [.2, .55, 13, '#fff0c8'],
  far(w, h, a, b, c) { const by = h - 6; FAR.skyline(0, w, by, a, 171, 10, 30); for (let i = 0; i < 4; i++) { const x = rd(w * .84) + i * 12; R(x, by - 80 - (i % 2) * 12, 8, 92, a); for (let j = by - 76; j < by; j += 5) P(x + 3, j, b); } const x = rd(w * .46); R(x - 46, by - 30, 92, 36, b); for (let i = -42; i < 44; i += 8) EB(x + i, by - 24, 5, 12, c); FAR.dome(x, by - 30, 30, 26, '#6a7a98'); R(x - 4, by - 66, 8, 10, '#6a7a98'); R(x, by - 74, 1, 8, GOLD); for (const dx of [-38, 38]) { R(x + dx - 5, by - 50, 10, 24, b); PG([[x + dx - 6, by - 50], [x + dx, by - 62], [x + dx + 6, by - 50]], '#6a7a98'); } const m = rd(w * .16); R(m - 12, by - 54, 24, 60, b); FAR.dome(m, by - 54, 22, 14, '#3a3a52'); R(m - 1, by - 80, 3, 12, GOLD); PG([[m - 5, by - 76], [m, by - 80], [m + 5, by - 76]], GOLD); },
  mid: { k: 'city', max: .6 }, near: { k: 'trees', h: 52 },
  walk: ['slab', '#c8c0c0', '#989090'], road: ['asphalt', '#4a4658'],
  bld: [{ p: 3, bays: [3, 5], fl: [4, 5], wall: 'plaster', cols: ['#f4ecd8', '#f8e0b0', '#f0d0c0', '#fff', '#e8d8c8'], trim: '#fff', balc: 1, balcFull: .7, rail: 'iron', pots: 1, flow: ['#e8455a', '#ff5a7a', '#ff8fab'], roof: 'cornice', base: 'shop', awn: .7, awnC: [['#b8323f', '#ffd23a'], ['#2f5a4a'], ['#e8b84a', '#fff4d8']], signs: ['CHURROS', 'TAPAS', 'BAR', 'JAMÓN', 'MERCADO'], band: 1, tops: ['neon', 'ant', 'flag'], flagC: ['#c8102e', '#ffc400', '#c8102e'], lamp: .6 },
  { p: 1, bays: [2, 4], fl: [3, 4], wall: 'brick', cols: ['#b85a42', '#a84a3a'], trim: '#f4ecd8', balc: .9, balcFull: .6, rail: 'iron', pots: .9, roof: 'tile', roofC: ['#8a4a3a'], base: 'shop', signs: ['BODEGA', 'TABERNA'], awn: .6, tops: ['chim'] }],
  plaza: [{ k: 'fountain', p: 2 }, { k: 'lamp', p: 2 }, { k: 'tree', c: ['#4f8a4a', '#6aa85a', '#e8455a'], fl: '#e8455a', p: 2 }, { k: 'kiosk', c: '#b8323f', sign: 'CHURROS', w: 36, p: 1 }, { k: 'bench', p: 1 }],
  haz: { hang: ['teja'], low: ['mesa', 'maceta', 'bailaora'], move: ['paloma', 'futbol'], air: ['abanico'], pop: ['chorro'], veh: ['oso'], plat: ['paloma', 'maceta'] },
  drop: { who: { hair: '#2b2440', top: '#e8455a', hat: ['flower', '#e8455a'], longHair: 1 }, items: ['maceta', 'agua', 'tomate'], sh: '#3a6a5a' },
  traffic: [{ c: '#fff', c2: '#e8455a', k: 'cab', L: 44, signC: '#3fae6a' }, { c: '#3f66c4', c2: '#fff', k: 'bus', L: 62, stripe: '#fff' }],
  souv: ['churros', () => { R(1, 6, 9, 6, '#6a3a22'); R(1, 6, 9, 1, '#fff'); R(0, 8, 1, 2, '#fff'); for (let i = 0; i < 3; i++) { L(3 + i * 2, 7, 4 + i * 2, 0, '#e0a04a', 2); P(4 + i * 2, 2, '#f0c070'); } }]
});
/* ============ 18 · BARCELONA ============ */
theme(18, {
  sun: [.78, .5, 14, '#fff6c8'],
  far(w, h, a, b, c) { const by = h - 6; FAR.sea(w, by, 16, '#2f8ac8', '#a0e0f8'); FAR.hills(w * .32, by - 4, a, 34, 2, 3); FAR.skyline(w * .3, w, by, a, 181, 8, 22); const x = rd(w * .54), sp = [[-22, 70], [-12, 96], [-2, 112], [9, 98], [19, 74], [28, 60]]; R(x - 28, by - 36, 62, 42, b); for (const [dx, hh] of sp) { for (let j = 0; j < hh; j++) { const hw = 1 + 3.2 * sin(min(1, j / hh * 1.15) * PI * .5) * (1 - j / hh) * 2.2; R(x + dx - hw, by - j, hw * 2 + 1, 1, b); if (j % 6 === 3 && hw > 2) P(x + dx, by - j, c); } P(x + dx, by - hh - 1, GOLD); P(x + dx, by - hh - 2, GOLD); } L(x + 40, by - 20, x + 46, by - 100, c); L(x + 30, by - 100, x + 62, by - 100, c); L(x + 46, by - 104, x + 62, by - 100, c); const t = rd(w * .82); EB(t - 9, by - 82, 18, 150, (i, j) => j < 76 ? ['#3f8ad0', '#e8455a', '#5ab0e8'][(i + j * 2) % 3] : null); },
  mid: { k: 'low' }, near: { k: 'palms', h: 56 },
  walk: ['wave', '#d8d0c8', '#a8a098'], road: ['asphalt', '#4a4860'],
  bld: [{ p: 3, bays: [3, 4], fl: [4, 5], wall: 'plaster', cols: ['#b8e0d8', '#f0d8a0', '#e8c0d8', '#c8d8f0', '#f4e8d0'], trim: '#fff4e0', win: 'arch', frame: '#fff4e0', glass: '#3a6a8a', balc: .95, balcFull: .5, rail: 'solid', railC: '#fff4e0', slab: '#e8dcc0', roof: 'tile', roofT: 11, roofC: ['#3fa8a0', '#5a8ad0', '#e8884a', '#8a6ad0'], base: 'shop', awn: .6, awnC: [['#e8b84a', '#b8323f'], ['#3fa8a0', '#fff4d8']], signs: ['TAPAS', 'BAR', 'FORN', 'MERCAT', 'XURROS'], tops: ['chim', 'garden'], lamp: .5, fx(w, top, Y, rng) { for (let n = 0; n < w * top / 70; n++) { const x = rng.i(2, w - 4), y = rng.i(0, top - 34); P(x, Y(top) + y, rng.pick(['#3f8ad0', '#ffd23a', '#3fae6a', '#ff8a3a', '#fff', '#e85a9a'])); if (rng.chance(.3)) P(x + 1, Y(top) + y, '#fff'); } for (let x = 0; x < w; x++) P(x, Y(top) + 12 + rd(sin(x / 5) * 1.5), '#fff4e0'); } },
  { p: 1, bays: [2, 4], fl: [3, 4], wall: 'stone', cols: ['#c8b8a0', '#b8a890'], trim: '#e8dcc8', win: 'arch', balc: .7, rail: 'iron', pots: .6, roof: 'flat', base: 'arcade', tops: ['line', 'garden'] }],
  plaza: [{ k: 'tree', tk: 'palm', c: ['#3f9a52', '#5ab86a'], p: 2 }, { k: 'stall', c: ['#ff8fb0', '#fff'], sign: 'FLORS', goods: ['#ff5a7a', '#ffd23a', '#c08aff', '#fff'], tall: 1, p: 2 }, { k: 'lamp', lk: 1, p: 2 }, { k: 'rock', rk: 'blob', c: ['#3f8ad0', '#ffd23a', '#3fae6a'], w: 34, h: 20, p: 1 }, { k: 'tree', tk: 'flat', c: ['#4f8a4a', '#6aa85a', '#9ac87a'], p: 1 }],
  haz: { hang: ['teja'], low: ['estatua', 'mesa', 'maceta'], move: ['skater', 'futbol', 'paloma'], air: ['cotorra'], pop: ['lagarto'], plat: ['paloma', 'gatoDormido'] },
  drop: { who: { hair: '#3a2a25', top: '#a8003a', top2: '#00448a' }, items: ['agua', 'maceta'], sh: '#3a6a5a' },
  traffic: [{ c: '#2b2440', c2: '#ffd23a', k: 'cab', L: 44, signC: '#3fae6a' }, { c: '#e8455a', k: 'beetle', L: 34 }],
  souv: ['lagarto', () => { EB(0, 3, 9, 6, (i, j) => ['#3f8ad0', '#ffd23a', '#3fae6a', '#ff8a3a'][(i * 3 + j * 5) % 4]); EB(6, 1, 5, 5, '#3fae6a'); P(9, 2, INK); R(1, 9, 2, 2, '#3f8ad0'); R(6, 9, 2, 2, '#3f8ad0'); }]
});
/* ============ 19 · TORONTO ============ */
theme(19, {
  sun: [.2, .5, 12, '#ffe8d0'],
  far(w, h, a, b, c) { const by = h - 6; FAR.skyline(0, w, by, a, 191, 20, 66, '#ffd8a0'); const x = rd(w * .56); PG([[x - 6, by], [x - 2, by - 96], [x + 3, by - 96], [x + 7, by]], b); EB(x - 9, by - 106, 19, 12, b); R(x - 7, by - 101, 15, 2, '#ff9a88'); R(x - 1, by - 150, 3, 46, b); R(x, by - 160, 1, 10, b); const d = rd(w * .4); FAR.dome(d, by - 6, 60, 24, mix(a, '#ffffff', .3)); R(d - 30, by - 8, 60, 14, a); },
  mid: { k: 'city', lit: 1 }, near: { k: 'trees', c: '#b84a2a', c2: '#f08a3a', h: 54 },
  walk: ['slab', '#a8a4b0', '#7a7688'], road: ['tram', '#4a465a'],
  bld: [{ p: 3, bay: 16, bays: [2, 3], fl: [2, 3], wall: 'brick', cols: ['#a84a3a', '#b85a42', '#8a3a32', '#c86a4a'], trim: '#f0e4d0', frame: '#f0e4d0', lintel: '#f0e4d0', roof: 'gable', roofC: ['#4a4a5a'], base: ['stoop', 'door'], doorC: ['#2f5a4a', '#33407a', '#b8323f'], balc: .5, balcMax: 1, rail: 'wood', railC: '#f0e4d0', pipe: 0, ledge: .6, ledgeC: '#f0e4d0', lit: .3, vine: .35, vineF: '#e8553a' },
  { p: 1, bays: [3, 4], fl: [5, 6], wall: 'glass', cols: ['#5a7a9a', '#4a6a8a'], trim: '#8aa8c8', win: 'plain', skip: 1, roof: 'flat', base: 'shop', signs: ['COFFEE', 'DONUTS', 'POUTINE', 'DÉPANNEUR', 'HOCKEY'], awn: .6, awnC: [['#b8323f', '#fff']], pil: 0, pipe: 0, tops: ['ant'], balc: .6, rail: 'glass', railC: '#c8d8e8' }],
  plaza: [{ k: 'tree', c: ['#e8553a', '#f08a3a', '#f8c84a'], p: 3 }, { k: 'gate', gk: 'goal', w: 40, p: 1 }, { k: 'lamp', lk: 3, p: 2 }, { k: 'kiosk', c: '#b8323f', sign: 'POUTINE', w: 36, p: 1 }, { k: 'bench', p: 1 }],
  amb: ['leaf', ['#e8553a', '#f08a3a', '#f8c84a'], 22],
  haz: { low: ['caja', 'cono', 'hidrante'], move: ['ganso', 'ardilla', 'disco'], air: ['cuervo'], pop: ['mapacheTacho'], veh: ['tranviaRojo'], plat: ['ardilla', 'paloma'] },
  drop: { who: { hair: '#8a5a3c', top: '#e03a3a', top2: '#2b2440', hat: ['beanie', '#e03a3a'] }, items: ['agua', 'maceta'], sh: '#f0e4d0' },
  traffic: [{ c: '#d03030', c2: '#fff', k: 'tram', L: 62, stripe: '#fff', text: 'TTC' }, { c: '#e9e6ef', k: 'van', L: 44 }],
  souv: ['hoja de arce', () => { PG([[5.5, 0], [7, 3], [10, 2], [9, 5], [11, 7], [7, 8], [5.5, 10], [4, 8], [0, 7], [2, 5], [1, 2], [4, 3]], '#e03a3a'); R(5, 9, 1, 3, '#8a2a2a'); P(5, 4, '#ff7a6a'); }]
});
/* ============ 20 · ÁMSTERDAM ============ */
theme(20, {
  sun: [.8, .55, 13, '#ffe8b8'], lots: { g: .16, p: .13 }, alley: 0,
  far(w, h, a, b, c) { const by = h - 6; FAR.skyline(0, w, by, a, 201, 8, 20); for (const [u, s] of [[.3, 1], [.76, .8]]) { const x = rd(w * u), hh = 46 * s; PG([[x - 9 * s, by], [x - 5 * s, by - hh], [x + 5 * s, by - hh], [x + 9 * s, by]], b); EB(x - 6 * s, by - hh - 6 * s, 12 * s, 12 * s, b); for (let k = 0; k < 4; k++) { const an = k * PI / 2 + .6; L(x, by - hh, x + cos(an) * 30 * s, by - hh + sin(an) * 30 * s, c, 2); L(x + cos(an) * 12 * s - sin(an) * 3, by - hh + sin(an) * 12 * s + cos(an) * 3, x + cos(an) * 30 * s - sin(an) * 3, by - hh + sin(an) * 30 * s + cos(an) * 3, c); } } const tx = rd(w * .54); R(tx - 6, by - 66, 12, 72, b); R(tx - 4, by - 84, 8, 18, b); R(tx - 3, by - 96, 6, 12, b); EB(tx - 4, by - 104, 8, 9, '#3f6ac8'); R(tx, by - 110, 1, 6, GOLD); },
  mid: { k: 'low' }, near: { k: 'trees', h: 50 },
  walk: ['brick', '#a8685a', '#7a4a42'], road: ['water', '#3f6a8a'], pit: ['water', '#3f6a8a'], pitPlat: 'boat',
  bld: [{ p: 2, bay: 16, bays: [2, 3], fl: [3, 4], wall: 'brick', cols: ['#7a3f32', '#5a3a3a', '#8a5a3a', '#4a3a4a', '#a8684a', '#3a3a48'], trim: '#fff4d8', frame: '#fff4d8', wh: 15, roof: 'step', base: 'door', doorC: ['#2f5a4a', '#b8323f', '#33407a', '#2b2440'], pipe: 0, box: .4, lit: .25, lamp: .4 },
  { p: 2, bay: 16, bays: [2, 3], fl: [3, 4], wall: 'brick', cols: ['#7a3f32', '#5a3a3a', '#8a5a3a', '#a8684a', '#c88a5a'], trim: '#fff4d8', frame: '#fff4d8', wh: 15, roof: 'bell', base: ['door', 'shop'], signs: ['KAAS', 'CAFÉ', 'FIETS', 'BAKKERIJ', 'BLOEMEN'], awn: .6, awnC: [['#e88a2a', '#fff4d8'], ['#2f5a4a']], pipe: 0, box: .4, balc: .3, balcMax: 1, hsign: .3 }],
  plaza: [{ k: 'tree', c: ['#5a8a4a', '#7aa85a', '#a8c87a'], p: 3 }, { k: 'lamp', p: 2 }, { k: 'stall', c: ['#e88a2a', '#fff4d8'], sign: 'KAAS', goods: ['#ffd23a', '#f0b82a'], p: 1 }, { k: 'stall', c: ['#e8455a', '#fff'], sign: 'TULPEN', goods: ['#e8455a', '#ffd23a', '#ff8fab', '#b84ad0'], tall: 1, p: 1 }, { k: 'bench', p: 1 }],
  haz: { low: ['tulipanes', 'caja', 'garza'], move: ['bici', 'queso', 'paloma'], rope: ['piano'], plat: ['paloma', 'gatoDormido'] },
  drop: { who: { hair: '#e8c060', top: '#e88a2a', longHair: 1 }, items: ['agua', 'maceta'], sh: '#2f5a4a' },
  souv: ['tulipán', () => { R(5, 5, 1, 7, '#3f9a52'); PG([[5, 9], [1, 6], [5, 11]], '#5ab86a'); EB(2, 0, 7, 7, '#e8455a'); P(3, 0, '#00000000'); R(4, 0, 1, 2, '#ff8a9a'); P(2, 0, '#e8455a'); P(8, 0, '#e8455a'); P(5, 0, '#e8455a'); }]
});
/* ============ 21 · TOKIO ============ */
theme(21, {
  stars: .4, sun: [.14, .2, 8, '#f8f0ff', 1], cloudC: null, tint: ['#3a1a7a', .14],
  far(w, h, a, b, c) { const by = h - 6; FAR.mount(w * .2, by, 150, 70, mix(a, PALS[21][1], .5), '#c0b0e8'); FAR.skyline(0, w, by, a, 211, 26, 76, '#ff9ad0'); FAR.lattice(rd(w * .5), by, 118, 46, '#ff5a5a'); for (let j = 0; j < 118; j += 22) R(w * .5 - 14 * (1 - j / 118) ** 2.2 - 1, by - j - 10, 28 * (1 - j / 118) ** 2.2 + 3, 5, '#fff'); const s = rd(w * .78); PG([[s - 5, by], [s - 1, by - 120], [s + 2, by - 120], [s + 6, by]], b); EB(s - 5, by - 104, 11, 8, b); R(s, by - 150, 1, 30, b); for (let j = by - 100; j < by; j += 6) P(s, j, '#27f7f8'); },
  mid: { k: 'city', lit: 1, h: 110 }, near: { k: 'city', lit: 1, max: .7, h: 72 },
  walk: ['slab', '#6a6880', '#4a4860'], road: ['asphalt', '#2f2c44'],
  bld: [{ p: 3, bays: [2, 4], fl: [3, 5], wall: 'panel', cols: ['#3a3f5e', '#4a4668', '#2f3552', '#5a5070', '#6a5a78'], trim: '#6a6890', win: 'plain', frame: '#23263c', glass: '#1c2038', lit: .65, litC: ['#ffe9a8', '#8ff0ff', '#ff9ad0'], roof: 'flat', base: 'shop', awn: .4, awnC: [['#e03a3a', '#fff'], ['#33407a']], awnK: 'noren', signs: ['ラーメン', 'すし', 'カラオケ', 'マンガ', '薬', '本'], signC: ['#e03a3a', '#2b2440'], signT: '#fff', vsign: .9, vsignT: ['ラーメン', 'ネコ', 'コーラ', 'メン'], kana: 1, tops: ['neon', 'ant', 'ac'], ledge: .6, shopGlass: '#ffe9a8', hsign: .4, balc: .4, rail: 'solid', railC: '#8a88a8' }],
  plaza: [{ k: 'stall', c: ['#e03a3a'], awnK: 'noren', sign: 'ラーメン', goods: ['#fff', '#ffe9a8'], who: { top: '#fff', hat: ['bandana', '#fff'], hair: '#2b2440' }, p: 2 }, { k: 'lamp', lk: 2, lc: '#ff3d7f', p: 2 }, { k: 'kiosk', c: '#3fae8a', sign: 'コンビニ', w: 44, p: 1 }, { k: 'tree', c: ['#ff9ac0', '#ffc4dc', '#fff0f4'], p: 1 }],
  amb: ['spark', ['#ff3d7f', '#27f7f8', '#ffe94d'], 10],
  haz: { low: ['sumo', 'maneki', 'cono'], move: ['oficinista', 'robotin'], air: ['dron', 'cuervo'], rope: ['garra'], veh: ['expendedora'], plat: ['maneki', 'cuervo'] },
  drop: { who: { hair: '#2b2440', top: '#ff9ad0' }, items: ['futon', 'agua'], sh: '#23263c' },
  traffic: [{ c: '#3fae6a', c2: '#ffe94d', k: 'cab', L: 44, signC: '#fff' }, { c: '#e9e6ef', c2: '#3f66c4', k: 'bus', L: 60, stripe: '#3f66c4' }],
  souv: ['onigiri', () => { PG([[5.5, 0], [11, 10], [0, 10]], '#fff'); EB(0, 6, 11, 6, '#fff'); R(3, 7, 5, 5, '#2b3a2a'); P(5, 3, '#e8e8f0'); }]
});
/* ============ 22 · BERGEN ============ */
theme(22, {
  cloudC: '#8aa8b8', clouds: 7, lots: { g: .13, p: .15 }, alley: .1, dark: '#0a2a4a22',
  far(w, h, a, b, c) { const by = h - 6; FAR.mount(w * .2, by, 220, 104, mix(a, PALS[22][1], .3), '#e0f0f0'); FAR.mount(w * .58, by, 260, 124, a, '#e0f0f0'); FAR.mount(w * .9, by, 200, 90, mix(a, b, .5), '#e0f0f0'); FAR.hills(w, by, b, 26, 4, 1); for (let x = 0; x < w; x += 7) FAR.pine(x + (x * 3) % 5, by - 12 - 12 * (.55 + .45 * sin(x / w * PI * 4 + 1)), 10, c); L(w * .5, by - 14, w * .62, by - 96, '#ffd479'); R(w * .55, by - 54, 7, 5, '#e8455a'); R(w * .62 - 5, by - 102, 12, 6, '#f4f0e8'); },
  mid: { k: 'sea', c: '#2a6a7a', c2: '#82d5c0', h: 34, boats: 5, sail: '#e8e0d0' }, near: { k: 'pines', h: 58 },
  walk: ['wood', '#8a6a52', '#5a4236'], road: ['water', '#1f5a6a'], pit: ['water', '#1f5a6a'], pitPlat: 'boat',
  bld: [{ p: 3, bay: 15, bays: [2, 3], fl: [3, 3], wall: 'woodV', cols: ['#b8402a', '#d89a3a', '#f0e8d8', '#a83a2a', '#c87a2a', '#8a2a22'], trim: '#fff4e0', frame: '#fff4e0', wh: 12, roof: 'gable', pitch: .9, roofC: ['#5a3a32', '#4a3a3a'], base: ['shop', 'door'], signs: ['FISK', 'KAFFE', 'ULL', 'BRØD', 'BAKERI'], signC: ['#2b2440'], doorC: ['#2f5a4a', '#33407a'], pipe: 0, lit: .5, lamp: .6, ledge: .5, ledgeC: '#5a4236', balc: .3, balcMax: 1, rail: 'wood', railC: '#5a4236' }],
  plaza: [{ k: 'stall', c: ['#e8455a', '#fff'], sign: 'FISK', goods: ['#9ab8d0', '#c8d8e8', '#e8a0a0'], who: { top: '#ffd23a', hat: ['hood', '#ffd23a'], beard: '#c8c0d0' }, p: 3 }, { k: 'tree', tk: 'cone', c: ['#2f5a4a', '#3f6a5a'], h: 46, p: 2 }, { k: 'lamp', lk: 3, p: 2 }, { k: 'deco', spr: () => prop('barrel', '#6a8aa8'), p: 1 }],
  amb: ['rain', ['#a8d8e8', '#d0f0f8'], 70],
  haz: { low: ['barril', 'caja'], move: ['cangrejo', 'barrilPez'], air: ['paraguas', 'gaviota'], pop: ['troll'], hang: ['bacalao'], plat: ['gatoDormido', 'caja'] },
  drop: { who: { hair: '#e8c060', top: '#33407a', top2: '#fff', beard: '#e8c060' }, items: ['pescado', 'agua'], sh: '#5a3a32' },
  souv: ['trol', () => { EB(1, 3, 9, 9, '#7a9a5a'); for (let i = 1; i < 10; i += 2) R(i, 0 + (i % 4 ? 1 : 0), 1, 4, '#c9a84a'); R(3, 6, 2, 2, '#fff'); R(7, 6, 2, 2, '#fff'); P(4, 7, INK); P(7, 7, INK); EB(4, 8, 3, 3, '#5a7a42'); }]
});
/* ============ 23 · LA HABANA ============ */
theme(23, {
  sun: [.78, .55, 15, '#fff0c0'],
  far(w, h, a, b, c) { const by = h - 6; FAR.sea(w, by, 20, '#2f9ac8', '#a8ecf0'); FAR.skyline(0, w * .6, by - 4, a, 231, 8, 24); const x = rd(w * .36); R(x - 44, by - 28, 88, 30, b); for (let i = -40; i < 42; i += 7) R(x + i, by - 24, 3, 22, a); R(x - 12, by - 44, 24, 18, b); FAR.dome(x, by - 44, 26, 30, b); R(x - 4, by - 82, 8, 10, b); R(x, by - 92, 1, 10, GOLD); PG([[x - 18, by - 28], [x, by - 38], [x + 18, by - 28]], b); const m = rd(w * .82); PG([[m - 40, by - 4], [m - 30, by - 22], [m + 34, by - 22], [m + 40, by - 4]], c); R(m + 10, by - 62, 8, 40, '#f4f0e0'); R(m + 8, by - 66, 12, 5, c); R(m + 11, by - 72, 6, 6, '#ffe9a0'); PG([[m + 9, by - 72], [m + 14, by - 78], [m + 19, by - 72]], c); for (const px of [.04, .1, .62, .96]) FAR.palm(w * px, by, 28, c); },
  mid: { k: 'low' }, near: { k: 'palms', h: 60 },
  walk: ['slab', '#d8c8b0', '#a89880'], road: ['sea', '#2f9ac8'],
  bld: [{ p: 3, bay: 19, bays: [2, 4], fl: [2, 3], wall: 'plaster', cols: ['#f8a0b0', '#7ad8d0', '#f8d868', '#a8e0a8', '#f8b878', '#b8b8f0'], trim: '#fff8e8', win: 'arch', frame: '#fff8e8', glass: '#3a5a6a', shut: ['#3f8a8a', '#8a5a3c', '#3f66a8'], balc: 1, balcFull: .8, rail: 'stone', railC: '#fff8e8', roof: 'cornice', base: 'arcade', tops: ['line', 'tank', 'ant'], topP: .6, band: 1, pots: .4, fx(w, top, Y, rng, wc) { for (let n = 0; n < 5; n++) { const x = rng.i(2, w - 12), y = rng.i(4, top - 40); EB(x, Y(top) + y, rng.i(5, 10), rng.i(3, 6), dk(wc, .16)); } } }],
  plaza: [{ k: 'tree', tk: 'palm', c: ['#3f9a52', '#5ab86a'], h: 52, coco: 1, p: 3 }, { k: 'lamp', p: 2 }, { k: 'stall', c: ['#f8d868', '#e8455a'], sign: 'FRUTAS', goods: ['#ffd23a', '#ff8a3a', '#8ad06a', '#e8455a'], who: { top: '#fff', skin: SKINS[3], hat: ['straw', '#e9c46a'] }, p: 2 }, { k: 'bench', p: 1 }, { k: 'statue', p: 1 }],
  haz: { low: ['domino', 'musico', 'caja'], move: ['gallo', 'coco'], pop: ['ola'], rope: ['canasta'], veh: ['almendron', 'almendron2'], plat: ['gallo', 'gatoDormido'] },
  drop: { who: { skin: SKINS[3], hair: '#2b2440', top: '#f8d868', hat: ['bandana', '#e8455a'] }, items: ['agua', 'ropaC', 'coco'], sh: '#3f8a8a' },
  traffic: [{ c: '#59c8e0', c2: '#fff', k: 'classic', L: 50 }, { c: '#ff7a8a', c2: '#fff', k: 'classic', L: 50 }, { c: '#8ad06a', c2: '#fff', k: 'classic', L: 50 }],
  souv: ['maracas', () => { L(2, 11, 4, 6, '#8a5a3c', 2); L(9, 11, 7, 6, '#8a5a3c', 2); EB(0, 0, 6, 7, '#e8455a'); EB(5, 0, 6, 7, '#ffd23a'); R(1, 3, 4, 1, '#fff'); R(6, 3, 4, 1, '#e8455a'); }]
});

/* ============ SECRETOS ============ */
/* 24 · ÓRBITA VIOLETA: poca gravedad */
theme(24, {
  stars: 1.6, cloudC: null, g: .5, gap: 1.55, lots: { g: .14, p: .3 }, alley: .8,
  far(w, h, a, b, c) { const by = h - 6, ex = rd(w * .34), ey = by - 96; E(ex, ey, 34, 34, '#3f8ae8'); for (const [dx, dy, rw, rh] of [[-14, -12, 16, 12], [8, -2, 18, 16], [-20, 12, 12, 9], [10, 20, 10, 6]]) EB(ex + dx, ey + dy, rw, rh, '#5ad08a'); for (let i = 0; i < 6; i++) R(ex - 28 + i * 9, ey - 20 + i * 7, 16, 2, '#ffffffc0'); EB(ex - 34, ey - 34, 69, 69, (i, j) => (i - 34) + (j - 34) > 26 ? '#1a1050a0' : null); const sx = rd(w * .74), sy = by - 110; E(sx, sy, 13, 13, '#f0c878'); R(sx - 13, sy - 2, 27, 1, '#d8a858'); R(sx - 12, sy + 3, 25, 1, '#d8a858'); for (let x = -24; x <= 24; x++) { const y = rd(sqrt(max(0, 1 - (x / 24) ** 2)) * 6); if (abs(x) > 13 || true) { P(sx + x, sy + y + 1, '#e8d8a8'); if (abs(x) > 12) P(sx + x, sy - y + 1, '#e8d8a8'); } } },
  mid: { k: 'crater' }, near: { k: 'crater', h: 44 },
  walk: ['moon', '#b8a8d0', '#8a7aa8'], road: ['dirt', '#7a6a98'], pit: ['hole', '#140a2e'],
  bld: [{ p: 2, bay: 18, bays: [2, 3], fl: [1, 2], wall: 'panel', cols: ['#e8e4f4', '#c8c0e0', '#d8d0ec'], trim: '#8a7ab8', win: 'round', frame: '#8a7ab8', glass: '#27c8e8', ww: 8, lit: .5, litC: ['#8dfff6', '#ffe9a8'], roof: 'dome', domeC: '#8de8ffa0'.slice(0, 7), finial: '#ff5a9a', base: 'door', doorC: ['#5a4a8a'], pil: 0, pipe: 0, tops: ['dish', 'ant', 'solar'], topP: .8 },
  { p: 1, bay: 18, bays: [2, 2], fl: [2, 3], wall: 'metal', cols: ['#c8c0e0', '#a8a0c8'], trim: '#ff5a9a', win: 'round', frame: '#5a4a8a', glass: '#27c8e8', ww: 8, lit: .6, litC: ['#8dfff6'], roof: 'spire', roofC: ['#e8455a'], base: 'door', doorC: ['#5a4a8a'], pil: 0, pipe: 0 }],
  plaza: [{ k: 'rock', c: ['#9a8ab8', '#b8a8d0', '#6a5a88'], p: 4 }, { k: 'statue', c: '#8a7aa8', fig: () => { R(0, -22, 1, 22, '#e8e4f4'); R(1, -22, 9, 6, '#e8455a'); R(1, -20, 9, 2, '#fff'); }, p: 1 }, { k: 'lamp', lk: 3, c: '#c8c0e0', p: 1 }],
  amb: ['spark', ['#fff', '#8dfff6', '#ffe94d'], 14],
  haz: { low: ['meteorito'], move: ['marciano'], air: ['asteroide', 'satelite'], veh: ['rover'], plat: ['marciano', 'meteorito'] },
  souv: ['roca lunar', () => { EB(0, 2, 11, 9, '#b8a8d0'); EB(2, 4, 4, 3, '#8a7aa8'); EB(7, 6, 3, 2, '#8a7aa8'); P(3, 3, '#e8e0f8'); P(9, 1, '#8dfff6'); P(1, 0, '#8dfff6'); }]
});
/* 25 · BAHÍA CORAL: bajo el agua, se nada */
theme(25, {
  sky: ['#3ad3dc', '#1f8ac8', '#16508a'], cloudC: null, g: .5, gap: 1.5, swim: 1, lots: { g: 0, p: .5 }, alley: .7, dark: '#0a4a9a26',
  far(w, h, a, b, c) { const by = h - 6; for (let i = 0; i < 6; i++) { g.fillStyle = '#ffffff12'; g.beginPath(); g.moveTo(w * .2 + i * 60, 0); g.lineTo(w * .2 + i * 60 + 26, 0); g.lineTo(w * .2 + i * 60 - 40, by); g.lineTo(w * .2 + i * 60 - 80, by); g.fill(); } const x = rd(w * .58); PG([[x - 60, by], [x - 50, by - 22], [x + 50, by - 30], [x + 70, by - 12], [x + 60, by]], b); R(x - 10, by - 70, 3, 46, b); R(x + 24, by - 60, 3, 34, b); PG([[x - 8, by - 66], [x + 14, by - 50], [x - 8, by - 40]], mix(b, a, .5)); for (let i = -40; i < 44; i += 12) EB(x + i, by - 18, 5, 5, c); const wx = rd(w * .22), wy = by - 92; EB(wx - 30, wy - 10, 60, 22, mix(a, b, .5)); PG([[wx - 28, wy], [wx - 44, wy - 10], [wx - 44, wy + 10]], mix(a, b, .5)); P(wx + 20, wy - 2, c); },
  mid: { k: 'coral', c: '#2a7ab8', c2: '#4a9ad0' }, near: { k: 'coral', c: '#c84a7a', c2: '#f08aa0', h: 54 },
  walk: ['seabed', '#f0d8a0', '#c8a870'], road: ['sand', '#d8b878'],
  bld: [{ p: 1, bay: 18, bays: [2, 3], fl: [1, 2], wall: 'adobe', cols: ['#f08a8a', '#f0a85a', '#c08ae0', '#5ad0b8'], trim: '#fff0d8', win: 'round', frame: '#fff0d8', glass: '#16508a', ww: 8, roof: 'dome', fin: 'perla', domeC: ['#ff8fb0'], finial: '#ffe94d', base: 'door', door: 'arch', doorC: ['#16508a'], pil: 0, pipe: 0, vine: .9, vineF: '#ffe94d' }],
  plaza: [{ k: 'rock', c: ['#f06a8a', '#ff9ab0', '#c84a6a'], p: 3 }, { k: 'rock', c: ['#f0a04a', '#ffc87a', '#c8782a'], p: 2 }, { k: 'rock', c: ['#a86ae0', '#c8a0f0', '#7a4ab8'], p: 2 }, { k: 'tree', tk: 'cone', c: ['#3fa86a', '#5ac88a'], wob: 1, trunk: '#3fa86a', h: 50, p: 3 }, { k: 'rock', rk: 'mush', c: ['#ff5a9a'], w: 30, h: 26, bounce: 1, p: 1 }],
  amb: ['bubble', ['#c0f4ff', '#fff'], 30],
  haz: { low: ['erizo'], move: ['cangrejo'], air: ['medusa'], pop: ['almeja', 'pezGlobo'], veh: ['tortuga'], plat: ['erizo', 'cangrejo'] },
  souv: ['perla', () => { EB(0, 5, 11, 7, '#c08ad0'); EB(0, 1, 11, 7, '#d8a8e8'); EB(3, 3, 5, 5, '#fff'); P(4, 4, '#ffe0f0'); for (let i = 1; i < 10; i += 2) P(i, 10, '#9a6ab0'); }]
});
/* 26 · ISLAS RESORTE: todo rebota */
theme(26, {
  sun: [.8, .3, 13, '#fff8c0'], cloudC: '#ffffff', clouds: 7, jm: 1.08, lots: { g: .2, p: .32 }, alley: .6, gap: 1.1,
  far(w, h, a, b, c) { const by = h - 6; for (let k = 0; k < 6; k++) for (let x = 0; x < 200; x++) { const u = x / 200, y = by - 20 - sin(u * PI) * (90 - k * 5); P(w * .18 + x * 1.3, y, ['#ff5a6a', '#ff9a3a', '#ffe94d', '#6ad86a', '#59b8ff', '#a87aff'][k]); P(w * .18 + x * 1.3, y + 1, ['#ff5a6a', '#ff9a3a', '#ffe94d', '#6ad86a', '#59b8ff', '#a87aff'][k]); } for (const [u, v, s] of [[.2, 60, 1], [.56, 84, 1.3], [.86, 50, .8]]) { const x = rd(w * u), y = by - v; PG([[x - 24 * s, y], [x + 24 * s, y], [x + 8 * s, y + 22 * s], [x - 6 * s, y + 18 * s]], b); R(x - 26 * s, y - 4, 52 * s, 5, '#6ad86a'); FAR.pine(x - 8 * s, y - 3, 14 * s, '#3fa86a'); R(x + 6 * s, y - 14, 8, 11, '#fff4d8'); PG([[x + 5 * s, y - 14], [x + 6 * s + 4, y - 21], [x + 6 * s + 9, y - 14]], '#e8455a'); } const bx = rd(w * .4), by2 = by - 110; EB(bx - 10, by2, 20, 24, (i, j) => ['#e8455a', '#ffe94d'][fl(i / 4) % 2]); R(bx - 3, by2 + 26, 6, 5, '#8a5a3c'); L(bx - 6, by2 + 21, bx - 3, by2 + 26, '#fff'); L(bx + 6, by2 + 21, bx + 3, by2 + 26, '#fff'); },
  mid: { k: 'clouds', c: '#ffffff', c2: '#e0f0ff', h: 70 }, near: { k: 'clouds', c: '#fff0f8', c2: '#ffd8e8', h: 40 },
  walk: ['grass', '#6ad86a', '#3fa85a'], road: ['void', '#a8683a'], pit: ['void', '#000'],
  bld: [{ p: 1, bay: 18, bays: [2, 3], fl: [1, 3], wall: 'panel', cols: ['#ff6a6a', '#ffd23a', '#59b8ff', '#6ad86a', '#ff9a3a', '#c08aff'], trim: '#fff', win: 'round', frame: '#fff', glass: '#3a5ab8', ww: 8, roof: 'gable', gableWall: false, roofC: ['#e8455a', '#3f8ad0', '#3fae6a'], base: 'door', door: 'arch', doorC: ['#8a5a3c'], pil: 0, pipe: 0, balc: .5, rail: 'solid', railC: '#fff', ledge: .6, ledgeC: '#ffd23a' }],
  plaza: [{ k: 'rock', rk: 'mush', c: ['#ff5a6a'], w: 32, h: 26, bounce: 1, p: 3 }, { k: 'rock', rk: 'block', c: ['#59b8ff', '#8ad0ff', '#fff'], letter: 'A', w: 26, h: 26, p: 2 }, { k: 'rock', rk: 'block', c: ['#ffd23a', '#ffe880', '#e8455a'], letter: 'B', w: 26, h: 36, p: 2 }, { k: 'rock', rk: 'cloud', c: ['#d8ecff'], w: 40, h: 50, p: 2 }, { k: 'tree', c: ['#3fae6a', '#6ad86a', '#b8f08a'], p: 1 }],
  amb: ['confetti', ['#fff', '#ffe94d', '#ff9ac0'], 8],
  haz: { low: ['resorte', 'tachuelas'], move: ['slinky', 'pogo'], air: ['globo'], pop: ['cajaSorpresa'], plat: ['resorte', 'slinky'] },
  souv: ['resorte', () => { for (let j = 0; j < 6; j++) { EB(1, j * 2, 9, 3, ['#ff5a9a', '#ffe94d', '#59d0ff', '#8dff8a'][j % 4]); R(3, j * 2 + 1, 5, 1, '#00000000'); } }]
});
/* 27 · PICOS DE HIELO */
theme(27, {
  hills: { p: .4, max: 96, step: [22, 44], k: [2.6, 3.4], deco: { k: 'snow', h: 13, c: ['#eaf6ff', '#ffffff', '#a8d4f4', '#6aa8d8'] } }, // laderas largas de nieve
  stars: .8, sky: ['#162a6a', '#2a5aa8', '#8ad0f0'], snow: 1, edge: '#ffffff', cloudC: null, aurora: ['#7dffb0', '#59a8ff'], lots: { g: .13, p: .3 }, alley: .6,
  far(w, h, a, b, c) { const by = h - 6; FAR.mount(w * .16, by, 200, 110, '#8ab8e0', '#fff'); FAR.mount(w * .5, by, 260, 140, '#a2d0f0', '#fff'); FAR.mount(w * .84, by, 220, 100, '#7aa8d8', '#fff'); FAR.hills(w, by, '#d8ecfa', 20, 5, 2); const x = rd(w * .62); for (const [dx, hh] of [[-16, 30], [0, 46], [16, 30]]) { R(x + dx - 6, by - hh - 10, 12, hh + 10, '#c8e8ff'); PG([[x + dx - 7, by - hh - 10], [x + dx, by - hh - 26], [x + dx + 7, by - hh - 10]], '#8ad0ff'); R(x + dx - 1, by - hh, 3, 6, '#ffe9a8'); } },
  mid: { k: 'ice', c: '#8ac0e8', c2: '#c8e8ff' }, near: { k: 'pines', c: '#2a5a7a', cap: '#fff', h: 56 },
  walk: ['ice', '#c8ecff', '#8ac8f0'], road: ['ice', '#a0d8f8'], pit: ['water', '#1a4a9a'], pitPlat: 'stone',
  bld: [{ p: 2, bay: 18, bays: [2, 3], fl: [1, 1], wall: 'stone', cols: ['#f4fbff', '#e0f0fc'], trim: '#fff', win: 'arch', frame: '#8ac8f0', glass: '#ffb347', lit: 1, litC: ['#ffd978', '#ffb347'], roof: 'dome', domeC: '#f4fbff', finial: '#59a8ff', base: 'door', door: 'arch', doorC: ['#3a5a8a'], pil: 0, pipe: 0 },
  { p: 2, bay: 18, bays: [2, 3], fl: [2, 3], wall: 'stone', cols: ['#a8d8f8', '#8ac8f0', '#c0e4fc'], trim: '#e8f8ff', win: 'arch', frame: '#e8f8ff', glass: '#3a6ab8', lit: .5, roof: 'crenel', base: 'door', door: 'arch', doorC: ['#3a5a8a'], pil: 0, pipe: 0, balc: .6, rail: 'solid', railC: '#e8f8ff', ledge: .6, ledgeC: '#e8f8ff' }],
  plaza: [{ k: 'rock', c: ['#a8dcff', '#d8f0ff', '#7ab8e8'], cap: '#fff', p: 4 }, { k: 'tree', tk: 'cone', c: ['#2a6a7a', '#3a7a8a'], cap: '#fff', h: 46, p: 3 }, { k: 'deco', spr: () => prop('snowman'), p: 1 }, { k: 'rock', rk: 'block', c: ['#8ad0ff', '#c0e8ff'], w: 30, h: 30, p: 1 }],
  amb: ['snow', ['#fff', '#d0e8ff'], 34],
  haz: { low: ['nieveMono', 'yeti'], move: ['pinguDesliza', 'nieveBola'], hang: ['carambano'], veh: ['foca'], plat: ['pinguino', 'nieveMono'] },
  drop: { who: { hair: '#fff', top: '#59a8ff', hat: ['hood', '#e8455a'] }, items: ['nieve'], sh: '#8ac8f0' },
  souv: ['bola de nieve', () => { EB(0, 0, 11, 10, '#bfe8ff'); EB(1, 1, 9, 8, '#e8f8ff'); PG([[3, 8], [5.5, 2], [8, 8]], '#3fae6a'); P(2, 3, '#fff'); P(8, 4, '#fff'); P(5, 1, '#fff'); R(1, 9, 9, 3, '#8a5a3c'); }]
});
/* 28 · VALLE DE CARAMELO */
theme(28, {
  sun: [.2, .35, 13, '#fff8d8'], cloudC: '#fff0f8', clouds: 6, lots: { g: .12, p: .3 }, alley: .6,
  far(w, h, a, b, c) { const by = h - 6; for (const [u, hh, col] of [[.2, 90, '#ffb0d0'], [.5, 120, '#ffd0a0'], [.8, 84, '#c8a8f0']]) { FAR.mount(w * u, by, 200, hh, col, '#fff8fa'); } FAR.hills(w, by, '#ff9ac0', 22, 5, 1); for (const u of [.1, .36, .64, .9]) { const x = rd(w * u); R(x, by - 44, 2, 44, '#fff'); E(x, by - 50, 11, 11, (i, j) => ['#ff5a9a', '#fff'][fl((Math.atan2(j - 11, i - 11) + PI) * 2 + sqrt((i - 11) ** 2 + (j - 11) ** 2) * .5) % 2]); } },
  mid: { k: 'candy', c: '#ff8fc0', c2: '#fff' }, near: { k: 'candy', c: '#c86ae0', c2: '#fff0a0', h: 52 },
  walk: ['candy', '#ffd0e4', '#f098c0'], road: ['dirt', '#8a4a2a'], pit: ['water', '#7a3f22'], pitPlat: 'stone',
  bld: [{ p: 1, bay: 18, bays: [2, 3], fl: [1, 2], wall: 'brick', cols: ['#b8703a', '#a86032', '#c8804a'], trim: '#fff8fa', win: 'round', frame: '#fff8fa', glass: '#ffe9a8', ww: 8, roof: 'snowgable', roofC: ['#ff8fc0', '#8ae0d0'], base: 'door', door: 'arch', doorC: ['#e8455a', '#3fae6a'], pil: 0, pipe: 0, balc: .5, rail: 'solid', railC: '#fff8fa', ledge: .6, ledgeC: '#fff8fa', fx(w, top, Y, rng) { for (let x = 3; x < w - 3; x += 6) { EB(x, Y(4) - 3, 4, 4, rng.pick(['#e8455a', '#3fae6a', '#ffe94d', '#59d0ff'])); } for (let x = 0; x < w; x++) R(x, Y(top) + 1, 1, 2 + rd(abs(sin(x / 3)) * 2), '#fff8fa'); } }],
  plaza: [{ k: 'rock', c: ['#ff8fc0', '#ffb8d8', '#e86aa0'], cap: '#fff8fa', p: 3 }, { k: 'rock', c: ['#8a5a3a', '#a8744a', '#6a3a22'], cap: '#ff8fc0', p: 2 }, { k: 'lamp', lk: 4, p: 2 }, { k: 'rock', rk: 'mush', c: ['#c86ae0'], w: 30, h: 26, bounce: 1, p: 1 }, { k: 'rock', rk: 'cloud', c: ['#ffd0e8'], w: 38, h: 46, p: 1 }],
  amb: ['confetti', ['#ff5a9a', '#59d0ff', '#ffe94d', '#8dff8a'], 16],
  haz: { low: ['cupcake'], move: ['gomita', 'bolaDura', 'dona'], pop: ['geiser'], plat: ['cupcake', 'gomita'] },
  drop: { who: { hair: '#ff8fc0', top: '#8ae0d0', hat: ['chef'] }, items: ['dulces'], sh: '#e8455a' },
  souv: ['chupetín', () => { R(5, 7, 1, 5, '#fff'); EB(0, 0, 11, 11, (i, j) => (fl(sqrt((i - 5) ** 2 + (j - 5) ** 2)) % 2) ? '#ff5a9a' : '#fff'); }]
});
/* 29 · MANSIÓN DEL SUSTO */
theme(29, {
  stars: .8, sun: [.72, .3, 18, '#fff0c0', 1], cloudC: '#3a2a5a', fog: '#8a7ac0', lots: { g: .1, p: .3 }, alley: .6,
  far: hauntedHill,
  mid: { k: 'dead' }, near: { k: 'dead', h: 60 },
  walk: ['cobble', '#5a4a6a', '#3a2c48'], road: ['dirt', '#3a2c40'], pit: ['hole', '#0c0618'],
  bld: [{ p: 1, bay: 17, bays: [2, 3], fl: [2, 3], wall: 'woodV', cols: ['#5a4a7a', '#4a3a68', '#6a4a72', '#3a3a5a'], trim: '#8a7ab0', win: 'arch', frame: '#2a2040', glass: '#1a1430', lit: .5, litC: ['#ff9940', '#8dff8a'], roof: ['spire', 'gable'][0], roofC: ['#2a2040'], base: 'door', door: 'arch', doorC: ['#2a2040'], pipe: 0, vine: .7, vineF: '#8a7ab0', balc: .6, rail: 'iron', railC: '#1a1430', ledge: .6, ledgeC: '#3a2c48', lamp: .7 },
  { p: 1, bay: 17, bays: [2, 4], fl: [2, 3], wall: 'woodV', cols: ['#5a4a7a', '#4a3a68', '#6a4a72'], trim: '#8a7ab0', win: 'arch', frame: '#2a2040', glass: '#1a1430', lit: .5, litC: ['#ff9940', '#8dff8a'], roof: 'gable', roofC: ['#2a2040'], base: 'door', door: 'arch', doorC: ['#2a2040'], pipe: 0, vine: .7, balc: .7, rail: 'iron', railC: '#1a1430', hsign: .3, signs: ['HOTEL', 'BOO'], signC: ['#2a2040'], signT: '#8dff8a' }],
  plaza: [{ k: 'tree', tk: 'bare', c: ['#2a2040'], trunk: '#2a2040', p: 3 }, { k: 'lamp', lk: 2, lc: '#3fae6a', p: 2 }, { k: 'deco', spr: () => prop('tomb'), p: 2 }, { k: 'rock', c: ['#5a4a6a', '#7a6a8a', '#3a2c48'], w: 30, h: 20, p: 1 }, { k: 'gate', gk: 'arch', c: '#3a2c48', w: 44, p: 1 }],
  amb: ['firefly', ['#8dff8a', '#ffe94d'], 14],
  haz: { low: ['calabaza'], move: ['calabazaR'], air: ['fantasma', 'murcielago'], pop: ['mano'], rope: ['arana'], pend: ['candelabro'], veh: ['lapida'], plat: ['calabaza', 'gatoDormido'] },
  drop: { who: { skin: '#e8f0e0', hair: '#fff', top: '#3a2c48', hat: ['top', '#2a2040', '#8a3aa8'] }, items: ['vela'], sh: '#2a2040' },
  souv: ['calabacita', () => { g.drawImage(prop('pumpkin'), -1, 0); }]
});
/* 30 · VILLA NAVIDAD */
theme(30, {
  stars: 1, sun: [.2, .22, 10, '#fffbe0', 1], snow: 1, edge: '#ffffff', cloudC: null, aurora: ['#a7ead2', '#3f8ad0'], lots: { g: 0, p: .3 }, alley: .6,
  far(w, h, a, b, c) { const by = h - 6; FAR.mount(w * .22, by, 220, 104, '#5a8ab0', '#fff'); FAR.mount(w * .62, by, 260, 124, '#6a9ac0', '#fff'); FAR.mount(w * .94, by, 200, 90, '#4a7aa0', '#fff'); FAR.hills(w, by, '#e0f0f8', 24, 4, 1); for (let x = 3; x < w; x += 9) FAR.pine(x + (x * 5) % 4, by - 8 - 16 * (.55 + .45 * sin(x / w * PI * 4 + 1)), 12, '#2a5a5a'); for (let i = 0; i < 9; i++) { const x = rd(w * .1 + i * w * .1), y = by - 14 - (i * 7) % 12; R(x, y, 8, 8, '#8a4a3a'); PG([[x - 2, y], [x + 4, y - 6], [x + 10, y]], '#fff'); R(x + 3, y + 3, 2, 3, '#ffe35c'); } const sx = rd(w * .5), sy = by - 150; for (let k = 0; k < 4; k++) L(sx, sy, sx + cos(k * PI / 4) * 7, sy + sin(k * PI / 4) * 7, '#ffe35c'), L(sx, sy, sx - cos(k * PI / 4) * 7, sy - sin(k * PI / 4) * 7, '#ffe35c'); },
  mid: { k: 'hills', c: '#c8e0f0', c2: '#fff', houses: '#b84a3a' }, near: { k: 'pines', c: '#1f4a4a', cap: '#fff', h: 60 },
  walk: ['snow', '#eef4fc', '#c0d4ec'], road: ['snow', '#d4e2f4'],
  bld: [{ p: 1, bay: 18, bays: [2, 3], fl: [1, 2], wall: 'woodH', cols: ['#8a4a3a', '#a85a3a', '#b8323f', '#3f7a5a', '#7a4a32'], trim: '#fff4e0', frame: '#fff4e0', win: 'rect', lit: .9, litC: ['#ffd978', '#ffe9a8'], roof: 'snowgable', roofC: ['#7a3a32', '#5a4a4a'], base: ['door', 'shop'], door: 'arch', doorC: ['#3f7a5a', '#b8323f'], signs: ['JUGUETES', 'COCOA', 'CORREO'], signC: ['#b8323f', '#3f7a5a'], pipe: 0, balc: .5, rail: 'wood', railC: '#fff4e0', ledge: .6, ledgeC: '#fff4e0', tops: ['lights'], topP: 1, box: .3, awn: .5, awnC: [['#e8455a', '#fff']], lamp: .7 }],
  plaza: [{ k: 'tree', tk: 'cone', c: ['#2f7a5a', '#3f8a6a'], cap: '#fff', balls: 1, star: 1, h: 50, p: 3 }, { k: 'lamp', lk: 4, p: 2 }, { k: 'rock', rk: 'block', c: ['#e8455a', '#ff7a8a', '#ffe94d'], w: 26, h: 24, p: 2 }, { k: 'rock', rk: 'block', c: ['#3fae6a', '#6ad08a', '#fff'], w: 30, h: 34, p: 1 }, { k: 'deco', spr: () => prop('snowman'), p: 1 }, { k: 'stall', c: ['#e8455a', '#fff'], sign: 'COCOA', goods: ['#8a5a3c', '#fff'], who: { top: '#3fae6a', hat: ['elf', '#3fae6a', '#e8455a'] }, p: 1 }],
  amb: ['snow', ['#fff', '#e8f0ff'], 42],
  haz: { low: ['regalo', 'nieveMono'], move: ['duende', 'reno', 'nieveBola'], hang: ['carambano'], veh: ['trenJuguete'], plat: ['regalo', 'gatoDormido'] },
  drop: { who: { skin: SKINS[4], top: '#3fae6a', hat: ['elf', '#3fae6a', '#e8455a'] }, items: ['regalo', 'nieve', 'dulces'], sh: '#b8323f' },
  souv: ['galleta', () => { EB(3, 0, 5, 5, '#c88a4a'); R(4, 4, 3, 5, '#c88a4a'); R(1, 5, 9, 2, '#c88a4a'); R(3, 9, 2, 3, '#c88a4a'); R(6, 9, 2, 3, '#c88a4a'); P(4, 2, INK); P(6, 2, INK); P(5, 6, '#e8455a'); P(5, 8, '#3fae6a'); R(1, 5, 1, 1, '#fff'); R(9, 5, 1, 1, '#fff'); }]
});

/* ---- secretos: condiciones para desbloquear ---- */
const MYSTERY = [
  ['Conocé 8 ciudades', 8, () => save.visited.filter(isCity).length], ['Juntá 10 souvenirs', 10, () => save.souv.length], ['Juntá 120 monedas en una partida', 120, () => save.rich],
  ['Vencé a 3 jefes', 3, () => save.bossWins || 0], ['Conocé 20 ciudades', 20, () => save.visited.filter(isCity).length],
  ['Juntá 3000 monedas en total', 3000, () => save.earned || 0], ['Juntá 25 souvenirs', 25, () => save.souv.length],
  ['Vencé a 10 jefes', 10, () => save.bossWins || 0], ['Conocé 35 ciudades', 35, () => save.visited.filter(isCity).length]
];
const SECRETS = [24, 25, 26, 27, 28, 29, 30, 48, 49]; // mundos ocultos, en el mismo orden que MYSTERY
const isCity = i => !SECRETS.includes(i);
const cityIds = () => TH.map((t, i) => i).filter(isCity);
const NAVIDAD = 30, esNavidad = (d = new Date()) => d.getMonth() === 11 ? d.getDate() >= 15 : d.getMonth() === 0 && d.getDate() <= 6; // del 15 de diciembre al 6 de enero está abierto para todos; después, solo para quien llegó a la meta
// ganado = abierto por mérito propio. La visita a Navidad en las fiestas no cuenta: si no, quedaría abierto para siempre
function ganado(i) { const m = MYSTERY[SECRETS.indexOf(i)]; return isCity(i) || save.legacySecrets.includes(i) || (i !== NAVIDAD && save.visited.includes(i)) || (!!m && m[2]() >= m[1]); }
function available(i) { return ganado(i) || (i === NAVIDAD && esNavidad()); }
function keyCount() { return SECRETS.filter(ganado).length; }
const souvSpr = i => cache('souv' + i, () => S(11, 12, TH[i].souv[1]));
