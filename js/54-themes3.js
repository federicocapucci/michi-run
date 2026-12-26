'use strict';
/* ============ Temas 39 a 47 ============ */

/* ============ 39 · LOS ÁNGELES ============ */
theme(39, {
  sun: [.3, .62, 16, '#ffe0b0'], tint: ['#ff5aa0', .08], cloudC: null,
  far(w, h, a, b, c) {
    const by = h - 6; FAR.hills(w, by, a, 56, 2, 2.4); txt('HOLLYWOOD', w * .36, by - 62, '#fff4f0', 2, .5);
    const o = rd(w * .12); for (let i = -76; i <= 76; i++) { const v = rd(51 * (1 - max(0, abs(i) - 16) / 60) ** .8); R(o + i, by - v, 1, v, a); } /* el observatorio, en la punta de su loma */ R(o - 16, by - 58, 32, 8, '#f4ecd8'); FAR.dome(o, by - 58, 12, 10, '#5a8a7a'); FAR.dome(o - 12, by - 58, 6, 5, '#5a8a7a'); FAR.dome(o + 12, by - 58, 6, 5, '#5a8a7a');
    FAR.skyline(w * .54, w, by, mix(a, b, .5), 391, 20, 66, '#ffd978'); const k = rd(w * .74); R(k - 9, by - 96, 18, 96, b); EB(k - 9, by - 104, 18, 16, b); R(k - 9, by - 98, 18, 2, '#ffd978'); for (let j = by - 90; j < by; j += 5) for (let i = -7; i < 8; i += 3) if ((i + j) % 4 === 0) P(k + i, j, '#ffd978');
    for (const u of [.06, .22, .48, .52, .9, .96]) FAR.palm(rd(w * u), by, 44 + (u * 50 % 12), c);
  },
  mid: { k: 'city', lit: 1, max: .6 }, near: { k: 'palms', h: 70 },
  walk: ['slab', '#c8b8c0', '#9a8a98'], road: ['asphalt', '#443c52'],
  bld: [{ p: 3, bays: [2, 4], fl: [2, 3], wall: 'plaster', cols: ['#f0c8d0', '#c8e0e8', '#f8e0b0', '#d0c8f0', '#c8f0d8'], trim: '#fff', roof: 'step', base: 'shop', awn: .5, awnC: [['#ff5ac8', '#fff'], ['#3ad8e8', '#fff'], ['#2b2440']], signs: ['TACOS', 'DONUTS', 'MOTEL', 'STUDIO', 'VINTAGE', 'JUICE', 'RECORDS'], signC: ['#2b2440', '#b8327a', '#2a7a8a'], signT: '#fff', vsign: .7, vsignT: ['MOVIES', 'STAR', 'DINER', 'MOTEL'], vsignC: ['#ff5ac8', '#3ad8e8', '#ffd23a'], tops: ['neon', 'ant', 'ac'], lit: .4, band: 1, pipe: 0 },
  { p: 2, bay: 18, bays: [2, 3], fl: [1, 2], wall: 'plaster', cols: ['#fff8f0', '#f8ecd8', '#fff0e0'], trim: '#c8643c', win: 'arch', frame: '#8a5a3c', roof: 'tile', roofC: ['#c8643c', '#b8553a'], base: ['door', 'shop'], door: 'arch', doorC: ['#8a5a3c', '#2a7a8a'], balc: .5, rail: 'iron', pots: .7, vine: .4, pil: 0, pipe: 0, signs: ['TAQUERÍA', 'CAFÉ', 'SURF'], awn: .5, awnC: [['#2a7a8a', '#fff4d8']] },
  { p: 1, bays: [3, 4], fl: [5, 6], wall: 'glass', cols: ['#7a6ab8', '#6a8ac8', '#b87aa8'], trim: '#e8e0f4', win: 'plain', roof: 'flat', base: 'shop', signs: ['AGENCY', 'FILMS'], tops: ['ant', 'neon', 'solar'], lit: .5, pipe: 0 }],
  plaza: [{ k: 'tree', tk: 'palm', c: ['#3f8a4a', '#5aa85a'], h: 52, p: 3 }, { k: 'lamp', lk: 3, p: 1 }, { k: 'stall', c: ['#ff8a3a', '#fff'], sign: 'TACOS', goods: ['#ffd23a', '#8fd070', '#e8455a'], who: { top: '#fff', apron: '#ff8a3a', skin: SKINS[1], hat: ['cap', '#e8455a'] }, p: 2 }, { k: 'statue', c: '#3a3348', fc: '#e8b84a', p: 1 }, { k: 'kiosk', c: '#b8327a', sign: 'STAR MAPS', w: 46, p: 1 },
  { k: 'deco', spr: () => S(15, 20, (w, h) => { L(1, h, 13, 8, '#8a5a3c', 2); L(13, h, 1, 8, '#8a5a3c', 2); R(1, 9, 13, 3, '#2b2440'); R(1, 0, 2, 9, '#8a5a3c'); R(12, 0, 2, 9, '#8a5a3c'); R(1, 1, 13, 4, '#2b2440'); P(5, 3, '#fff'); P(7, 3, '#fff'); P(9, 3, '#fff'); }), p: 1 }],
  amb: ['spark', ['#ff5ac8', '#ffe94d', '#3ad8e8'], 6],
  haz: { low: ['claqueta', 'cono', 'hidrante'], move: ['skater', 'patinador', 'pelotaplaya'], air: ['gaviota', 'dron'], pop: ['paparazzi'], hang: ['hojaPalma'], veh: ['limo', 'foodtruck'], plat: ['gatoDormido', 'paloma'] },
  drop: { who: { hair: '#e8c060', top: '#ff5ac8', hat: ['cap', '#fff'] }, items: ['agua', 'maceta'], sh: '#fff' },
  traffic: [{ c: '#ff6f9a', k: 'conv', L: 50, H: 18, seat: '#fff' }, { c: '#f4f0f8', k: 'sedan', L: 56 }],
  souv: ['estrella de la fama']
});
/* ============ 40 · SANTIAGO ============ */
theme(40, {
  sun: [.18, .28, 12, '#fff8e0'],
  far(w, h, a, b, c) {
    const by = h - 6, an = mix(a, '#c8d4f0', .3); FAR.mount(w * .2, by, 300, 122, an, '#fff'); FAR.mount(w * .88, by, 280, 110, an, '#fff'); FAR.mount(w * .55, by, 360, 140, mix(an, b, .3), '#fff');
    const s = rd(w * .28); FAR.dome(s, by, 110, 46, c); R(s, by - 58, 2, 13, '#fff'); R(s - 2, by - 52, 6, 1, '#fff');
    FAR.skyline(w * .4, w, by, b, 401, 12, 40);
    const x = rd(w * .64); PG([[x - 9, by], [x - 5, by - 114], [x + 5, by - 114], [x + 9, by]], mix(b, '#bfe6ff', .4)); R(x - 3, by - 124, 6, 10, mix(b, '#bfe6ff', .4)); L(x - 5, by - 114, x - 2, by, mix(b, '#fff', .5)); R(x, by - 130, 1, 6, b);
  },
  mid: { k: 'city', max: .6 }, near: { k: 'trees', h: 56 },
  walk: ['slab', '#c0b8b0', '#948c86'], road: ['asphalt', '#4a4854'],
  bld: [{ p: 3, bays: [2, 3], fl: [1, 2], wall: 'plaster', cols: ['#f0a03a', '#e8455a', '#3fa8a0', '#8a5ad0', '#f2c230', '#5a8ad0', '#e87a9a'], trim: '#fff4d8', roof: 'cornice', base: 'shop', awn: .6, awnC: [['#fff4d8'], ['#2b2440', '#fff4d8'], ['#e8455a', '#fff']], signs: ['COMPLETOS', 'EMPANADAS', 'SOPAIPILLAS', 'MOTE', 'BOTILLERÍA', 'PISCO', 'FUENTE DE SODA'], signC: ['#2b2440', '#7a2f3f', '#2f5a4a'], balc: .5, rail: 'iron', pots: .5, box: .4, tops: ['line', 'tank', 'ant'], lamp: .4 },
  { p: 2, bays: [3, 5], fl: [3, 5], wall: 'plaster', cols: ['#e8e0d0', '#d8d0c0', '#f0e8d8', '#d0d4d8'], trim: '#fff6e4', balc: .6, balcFull: .4, rail: 'iron', roof: 'mansard', roofC: ['#5a6070', '#6a5a5a'], base: 'shop', awn: .6, awnC: [['#2f5a4a'], ['#7a2f3f', '#fff4d8']], signs: ['CAFÉ', 'LIBRERÍA', 'FARMACIA', 'ALMACÉN', 'PANADERÍA'], band: 1, tops: ['ac', 'ant'], lamp: .5 },
  { p: 1, bays: [3, 4], fl: [5, 6], wall: 'glass', cols: ['#6a9ac8', '#5a8ab8', '#8ab0d0'], trim: '#e0ecf4', win: 'plain', roof: 'flat', base: 'shop', signs: ['BANCO', 'CAFÉ'], tops: ['ant', 'ac'], lit: .3, pipe: 0 }],
  plaza: [{ k: 'tree', c: ['#5a8a4a', '#7aa85a', '#a8c87a'], p: 3 }, { k: 'tree', tk: 'cone', c: ['#2f5a3a', '#3f6a4a'], wob: 1, h: 48, p: 1 }, { k: 'kiosk', c: '#3f7a5a', sign: 'DIARIOS', p: 1 }, { k: 'stall', c: ['#74c5f4', '#fff'], sign: 'MOTE', goods: ['#e8a84a', '#c8743c'], who: { top: '#fff', apron: '#74c5f4', skin: SKINS[1] }, p: 1 }, { k: 'lamp', p: 1 }, { k: 'bench', p: 1 }, { k: 'fountain', p: 1 }],
  amb: ['leaf', ['#e8a04a', '#d07a3a', '#f0c060'], 9],
  haz: { low: ['caja', 'chinchinero', 'maceta', 'cono'], move: ['quiltro', 'sopaipilla', 'paloma'], air: ['condor'], door: ['organillero'], veh: ['micro', 'moteCarro'], plat: ['gatoDormido', 'paloma'] },
  drop: { who: { hair: '#2b2440', top: '#e8455a' }, items: ['agua', 'maceta', 'ropaC'], sh: '#3f6a8a' },
  traffic: [{ c: '#2b2440', c2: '#ffcf30', k: 'cab', L: 44, roofC: '#ffcf30', signC: '#ffcf30' }, { c: '#e8455a', c2: '#fff', k: 'bus', L: 64, stripe: '#fff', text: '506' }],
  souv: ['copihue']
});
/* ============ 41 · CUZCO ============ */
theme(41, {
  hills: { p: .44, max: 78, step: [15, 30], k: [1.7, 2.3], stairs: 5, deco: { k: 'wall', h: 17, c: ['#b8a888', '#6a5a48', '#d0c0a0', '#a09070'], stone: 1 } }, // terrazas incas con escalones de piedra
  sun: [.78, .24, 11, '#fffbe8'], clouds: 5,
  far(w, h, a, b, c) {
    const by = h - 6; FAR.mount(w * .2, by, 300, 112, mix(a, '#a8b8d8', .4), '#fff'); FAR.mount(w * .82, by, 320, 96, mix(a, b, .4));
    const x = rd(w * .5); PG([[x - 52, by], [x - 12, by - 116], [x - 2, by - 124], [x + 12, by - 100], [x + 26, by - 70], [x + 56, by]], b); PG([[x - 2, by - 124], [x + 12, by - 100], [x + 26, by - 70], [x + 10, by - 60], [x + 4, by - 90]], mix(b, a, .4));
    for (let i = 0; i < 7; i++) { const y = by - 4 - i * 7; R(x + 30 + i * 3, y, 70 - i * 9, 2, '#b8b0a0'); R(x + 30 + i * 3, y + 2, 70 - i * 9, 5, i % 2 ? '#6aa05a' : '#7ab06a'); }
    for (const [dx, dy] of [[52, 50], [64, 46], [78, 42]]) { R(x + dx, by - dy, 8, 6, '#b8b0a0'); PG([[x + dx - 1, by - dy], [x + dx + 4, by - dy - 5], [x + dx + 9, by - dy]], '#c8a050'); }
  },
  mid: { k: 'hills', houses: '#f4ecd8' }, near: { k: 'low', h: 54 },
  walk: ['cobble', '#b0a898', '#8a8072'], road: ['cobble', '#6a6258'],
  bld: [{ p: 3, bay: 17, bays: [3, 5], fl: [2, 2], wall: 'plaster', cols: ['#fff8f0', '#f8f0e0'], wall2: 'stone', cols2: ['#8a8478', '#9a9080'], trim: '#3f66c4', frame: '#3f66c4', glass: '#2a2a40', balc: .9, balcFull: .6, rail: 'wood', railC: '#3f66c4', roof: 'tile', roofC: ['#c8643c', '#b8553a'], base: ['door', 'shop'], doorC: ['#3f66c4', '#2f8a8a'], signs: ['PICANTERÍA', 'CHICHA', 'ARTESANÍAS', 'CAFÉ', 'ALPACA', 'MERCADO', 'WASI', 'PISCO'], signC: ['#7a2f3f', '#3f66c4'], lamp: .6, pots: .5, pipe: 0, pil: 0 },
  { p: 1, bay: 18, bays: [2, 3], fl: [1, 1], wall: 'adobe', cols: ['#c89a6a', '#b8885a', '#d8aa7a'], trim: '#8a5a3c', frame: '#3f66c4', roof: 'tile', roofC: ['#c8643c'], base: 'door', doorC: ['#3f66c4', '#3f8a5a'], pil: 0, pipe: 0, pots: .6 },
  { p: 1, bay: 18, bays: [3, 3], fl: [3, 3], wall: 'stone', cols: ['#a8826a', '#98725a'], trim: '#c8a888', win: 'arch', frame: '#5a3a2a', glass: '#2a2a40', roof: 'bell', base: 'door', door: 'arch', doorC: ['#5a3a2a'], pil: 0, pipe: 0 }],
  plaza: [{ k: 'fountain', c: '#a89a88', p: 1 }, { k: 'stall', c: ['#e8453a', '#ffd23a', '#3f66c4'], sign: 'ALPACA', goods: ['#e8453a', '#ffd23a', '#3f66c4', '#3fae6a', '#b84ad0'], tall: 1, who: { dress: '#e8453a', top: '#3f66c4', hair: '#2b2440', hat: ['top', '#8a5a3c', '#2b2440'], skin: SKINS[2] }, p: 2 }, { k: 'tree', c: ['#4f7a4a', '#6a9a5a', '#9ac07a'], p: 2 }, { k: 'gate', gk: 'arch', c: '#a8826a', p: 1 }, { k: 'lamp', p: 1 },
  { k: 'statue', c: '#8a8478', fig: () => { R(-2, -16, 5, 16, GOLD); EB(-3, -22, 7, 7, GOLD); R(-4, -24, 9, 2, '#fff8c8'); R(3, -15, 6, 2, GOLD); R(8, -26, 1, 20, '#c8962a'); PG([[6, -26], [8.5, -30], [11, -26]], GOLD); R(-5, -12, 3, 8, GOLD); }, p: 1 }],
  haz: { low: ['piedra', 'anfora', 'maceta'], move: ['alpaca', 'cuy'], air: ['condor'], hang: ['teja'], door: ['cholita'], veh: ['llamaAndina', 'mototaxi'], plat: ['gatoDormido', 'anfora'] },
  drop: { who: { hair: '#2b2440', top: '#e8453a', hat: ['top', '#8a5a3c', '#2b2440'], skin: SKINS[2] }, items: ['agua', 'maceta', 'ropaC'], sh: '#3f66c4' },
  traffic: [{ c: '#3f66c4', c2: '#ffd23a', k: 'beetle', L: 34 }, { c: '#fff', c2: '#e8453a', k: 'van', L: 44 }],
  souv: ['chullo']
});
/* ============ 42 · MUMBAI ============ */
theme(42, {
  sun: [.25, .55, 17, '#ffe8b0'], tint: ['#ff8a3a', .1],
  far(w, h, a, b, c) {
    const by = h - 6; FAR.skyline(w * .46, w, by, a, 421, 30, 100, '#ffe0a0'); FAR.sea(w, by, 10, '#8a9aa8', '#e0d0b8');
    const x = rd(w * .26), rr = '#c8553a'; R(x - 54, by - 50, 108, 42, b); for (let j = by - 46; j < by - 12; j += 8) for (let i = x - 50; i < x + 50; i += 6) R(i, j, 3, 5, mix(b, '#ffe0a0', .55));
    FAR.dome(x, by - 50, 24, 28, rr); R(x - 12, by - 54, 24, 6, b); R(x, by - 86, 1, 9, rr); for (const dx of [-50, 50]) { R(x + dx - 5, by - 60, 10, 12, b); FAR.dome(x + dx, by - 60, 10, 12, rr); R(x + dx, by - 76, 1, 5, rr); }
    for (const u of [.04, .44, .5]) FAR.palm(rd(w * u), by - 8, 30, c);
  },
  mid: { k: 'city', max: .9 }, near: { k: 'palms', h: 60 },
  walk: ['slab', '#c8b0a0', '#9a8272'], road: ['asphalt', '#4a424a'],
  bld: [{ p: 3, bays: [3, 5], fl: [3, 4], wall: 'plaster', cols: ['#e8c8a0', '#c8d8c0', '#e0b8b0', '#b8c8d8', '#f0d8a0', '#d8c0e0'], trim: '#fff4d8', balc: .95, balcFull: .9, rail: 'wood', railC: '#5a8a7a', awn: .7, awnC: [['#e8453a', '#fff'], ['#3f8ad0', '#ffd23a'], ['#f08a2a']], base: 'shop', signs: ['चाय', 'पान', 'दूध', 'मिठाई', 'CHAI', 'TAILOR', 'VADA PAV', 'SWEETS'], signC: ['#b8323f', '#2f5a4a', '#33407a', '#c8641a'], hsign: .4, tops: ['line', 'tank', 'dish', 'ac'], pots: .5, box: .3, ledge: .4, roof: 'flat' },
  { p: 1, bay: 18, bays: [3, 4], fl: [3, 4], wall: 'stone', cols: ['#c8a878', '#b89868', '#d8b888'], trim: '#e8d8b8', win: 'arch', frame: '#6a4a3a', roof: 'dome', domeC: ['#8a8478', '#9a6a5a'], base: 'arcade', pipe: 0, band: 1 },
  { p: 2, bays: [3, 4], fl: [4, 5], wall: 'plaster', cols: ['#f8e0b0', '#f0c8c0', '#c8e8e0', '#e8d8f0'], trim: '#fff', balc: .8, balcFull: .7, rail: 'solid', railC: '#fff', roof: 'flat', band: 1, base: 'shop', signs: ['CINEMA', 'BOLLYWOOD', 'CAFE', 'चाय'], vsign: .5, vsignT: ['CINEMA', 'HOTEL', 'EROS'], vsignC: ['#ff4a8a', '#ffd23a', '#3ad8e8'], tops: ['tank', 'ant'], pipe: 0 }],
  plaza: [{ k: 'stall', c: ['#f08a2a', '#fff'], sign: 'चाय', goods: ['#c8843a', '#fff4d8'], who: { top: '#fff4d8', hair: '#2b2440', skin: SKINS[3], stache: 1 }, p: 2 }, { k: 'tree', tk: 'palm', c: ['#3f8a4a', '#5aa85a'], coco: 1, p: 2 }, { k: 'tree', c: ['#4f7a4a', '#6a9a5a', '#8ab07a'], p: 2 }, { k: 'kiosk', c: '#2b2440', sign: 'TAXI', signC: '#ffcf30', p: 1 }, { k: 'lamp', lk: 3, p: 1 }, { k: 'umbrella', c: ['#e8453a', '#ffd23a', '#3f8ad0'], p: 1 }],
  amb: ['petal', ['#ff8a2a', '#ffd23a'], 10],
  haz: { low: ['caja', 'bolsas', 'maceta', 'barril'], move: ['bici', 'mono', 'pelotaCricket'], air: ['cuervo', 'cotorra'], hang: ['guirnalda', 'ropa'], door: ['chaiwala'], veh: ['rickshaw', 'kaaliPeeli', 'vaca'], plat: ['gatoDormido', 'cuervo'] },
  drop: { who: { hair: '#2b2440', top: '#ff4a8a', skin: SKINS[3], longHair: 1 }, items: ['agua', 'ropaC', 'maceta'], sh: '#5a8a7a' },
  traffic: [{ c: '#2b2440', c2: '#ffcf30', k: 'cab', L: 44, roofC: '#ffcf30', signC: '#ffcf30' }, { c: '#e8453a', c2: '#fff4d8', k: 'bus', L: 64, stripe: '#fff4d8', text: '138' }],
  souv: ['taza de chai']
});
/* ============ 43 · ATENAS ============ */
theme(43, {
  sun: [.82, .28, 14, '#fffbe0'],
  far(w, h, a, b, c) {
    const by = h - 6, mb = '#f4ecd8'; FAR.mount(w * .84, by, 130, 86, b); R(w * .84 - 3, by - 92, 7, 6, '#fff'); R(w * .84, by - 97, 1, 5, '#fff');
    FAR.skyline(0, w, by, mix(a, '#ffffff', .45), 431, 6, 16);
    const x = rd(w * .42); PG([[x - 116, by], [x - 84, by - 50], [x - 62, by - 60], [x + 62, by - 60], [x + 86, by - 46], [x + 116, by]], a); for (let i = -80; i < 84; i += 13) L(x + i, by - 56 + abs(i) * .08, x + i - 4, by - 8, mix(a, b, .5));
    R(x - 32, by - 64, 64, 4, mb); for (let i = 0; i < 9; i++) { R(x - 30 + i * 7, by - 84, 3, 20, mb); R(x - 29 + i * 7, by - 84, 1, 20, '#d8ccb0'); } R(x - 32, by - 88, 64, 4, mb); PG([[x - 32, by - 88], [x, by - 98], [x + 32, by - 88]], mb); PG([[x - 22, by - 89], [x, by - 95], [x + 22, by - 89]], '#d8ccb0');
    for (let i = 0; i < 4; i++) R(x - 78 + i * 6, by - 72, 2, 12, mb); R(x - 80, by - 74, 24, 2, mb);
  },
  mid: { k: 'low' }, near: { k: 'trees', c: '#5a7a5a', c2: '#a8c0a0', h: 54 },
  walk: ['stone', '#e0d8c8', '#b8b0a0'], road: ['asphalt', '#5a5a64'],
  bld: [{ p: 3, bays: [3, 5], fl: [4, 5], wall: 'plaster', cols: ['#fff8ec', '#f4ecd8', '#e8e0d0', '#f8f0e0'], trim: '#fff', win: 'plain', frame: '#e8e0d0', balc: 1, balcFull: .9, rail: 'solid', railC: '#fff', awn: .8, awnC: [['#e8a03a'], ['#3f6a9a'], ['#3f8a5a'], ['#b8323f', '#fff']], base: 'shop', signs: ['ΤΑΒΕΡΝΑ', 'ΚΑΦΕ', 'ΦΟΥΡΝΟΣ', 'ΓΥΡΟΣ', 'ΣΟΥΒΛΑΚΙ', 'ΦΑΡΜΑΚΕΙΟ', 'ΒΙΒΛΙΑ'], signC: ['#2f4a8a', '#2b2440', '#7a2f3f'], signT: '#fff', pots: .8, tops: ['solar', 'tank', 'ant', 'garden'], roof: 'flat', pipe: 0 },
  { p: 2, bays: [2, 4], fl: [2, 2], wall: 'plaster', cols: ['#f0d0a0', '#e8b8a0', '#f8e8c8', '#e0c8a8'], trim: '#fff6e4', shut: ['#3f6a9a', '#5a7a5a', '#7a4a3a'], roof: 'tile', roofC: ['#c8643c', '#b8553a'], balc: .5, rail: 'iron', base: ['door', 'shop'], doorC: ['#3f6a9a', '#5a3a2a'], signs: ['ΤΑΒΕΡΝΑ', 'ΟΥΖΕΡΙ', 'ΚΑΦΕ'], lamp: .7, band: 1, pots: .5, vine: .4, vineF: '#e84a9a' }],
  plaza: [{ k: 'gate', gk: 'arch', c: '#e8dcc8', w: 46, p: 1 }, { k: 'tree', c: ['#6a8a5a', '#8aa87a', '#b8c8a0'], trunk: '#6a5a4a', p: 3 }, { k: 'kiosk', c: '#e8b83a', sign: 'ΠΕΡΙΠΤΕΡΟ', signC: '#2b2440', w: 46, p: 1 }, { k: 'statue', c: '#e8dcc8', fc: '#f4f0e8', p: 1 }, { k: 'umbrella', c: ['#3f6a9a', '#fff'], chair: '#3f6a9a', p: 2 }, { k: 'lamp', p: 1 }],
  haz: { low: ['columna', 'anfora', 'tortugaGr', 'evzone', 'discobolo'], move: ['aceituna', 'paloma', 'vespa'], air: ['lechuza'], door: ['mozo'], plat: ['gatoDormido', 'paloma'] },
  drop: { who: { hair: '#c9c4d6', top: '#2b2440', hat: ['bun', '#c9c4d6'] }, items: ['agua', 'maceta', 'tomate'], sh: '#3f6a9a' },
  traffic: [{ c: '#ffd23a', k: 'cab', L: 44, signC: '#2b2440' }, { c: '#3f6a9a', c2: '#fff', k: 'bus', L: 60, stripe: '#fff' }],
  souv: ['lechuza']
});
/* ============ 44 · VENECIA ============ */
theme(44, {
  sun: [.72, .58, 15, '#ffe8c0'], lots: { g: .2, p: .14 }, alley: 0, boat: 'gondola',
  far(w, h, a, b, c) {
    const by = h - 6; FAR.skyline(0, w, by, a, 441, 8, 22);
    const x = rd(w * .38); R(x - 6, by - 104, 13, 100, '#c8744a'); R(x - 6, by - 104, 2, 100, '#e09a6a'); R(x - 7, by - 118, 15, 14, '#f4ecd8'); for (let i = -5; i < 6; i += 3) R(x + i, by - 114, 2, 8, b); PG([[x - 7, by - 118], [x, by - 142], [x + 8, by - 118]], '#5a8a7a'); P(x, by - 144, GOLD);
    const d = rd(w * .52); R(d - 30, by - 38, 62, 34, b); for (const dx of [-20, 0, 20]) { FAR.dome(d + dx, by - 38, 18, 15, mix(b, '#ffffff', .25)); R(d + dx, by - 58, 1, 6, GOLD); } R(d + 34, by - 30, 66, 26, '#f0c8c0'); for (let i = 0; i < 10; i++) R(d + 37 + i * 6, by - 18, 3, 12, b); R(d + 34, by - 32, 66, 2, '#fff4e8');
    const k = rd(w * .86); R(k - 20, by - 34, 40, 30, b); FAR.dome(k, by - 34, 32, 30, mix(b, '#ffffff', .2)); R(k, by - 72, 1, 8, b); FAR.dome(k + 22, by - 30, 12, 12, mix(b, '#ffffff', .2));
    FAR.sea(w, by, 16, '#5aa8b8', '#c8ecf0'); for (const u of [.08, .24, .66]) { const g2 = rd(w * u); PG([[g2, by - 9], [g2 + 16, by - 9], [g2 + 20, by - 13], [g2 + 14, by - 7], [g2 + 3, by - 7]], '#2b2440'); R(g2 + 5, by - 16, 1, 7, '#2b2440'); }
  },
  mid: { k: 'low' }, near: { k: 'sea', c: '#4a98a8', c2: '#a8dce0', h: 46, boats: 4, boat: '#2b2440' },
  walk: ['stone', '#c8c0b8', '#989088'], road: ['water', '#3f8a98'], pit: ['water', '#3f8a98'], pitPlat: 'boat',
  bld: [{ p: 3, bay: 17, bays: [2, 4], fl: [3, 4], wall: 'plaster', cols: ['#e8a898', '#e8c8a0', '#d89878', '#f0d8b8', '#c88a78', '#e0b8a8'], trim: '#fff4e8', win: 'arch', frame: '#fff4e8', shut: ['#3a5a4a', '#6a3a2a'], balc: .7, rail: 'stone', roof: 'tile', roofC: ['#b8553a', '#c8643c'], base: ['door', 'shop', 'arcade'], door: 'arch', doorC: ['#3a5a4a', '#5a3a2a'], awn: .5, awnC: [['#b8323f', '#fff4d8'], ['#3a5a4a']], signs: ['GELATO', 'OSTERIA', 'MASCHERE', 'VETRO', 'BACARO', 'CICCHETTI'], box: .5, lamp: .7, tops: ['chim'], pipe: 0, band: 1 }],
  plaza: [{ k: 'fountain', c: '#e8dcc8', p: 1 }, { k: 'lamp', lk: 1, p: 2 }, { k: 'umbrella', c: ['#fff4d8', '#b8323f'], chair: '#8a5a3c', p: 2 }, { k: 'stall', c: ['#b84ad0', '#ffd23a'], sign: 'MASCHERE', w: 44, goods: ['#fff4d8', '#e8455a', '#ffd23a', '#3ac8d8'], tall: 1, p: 1 },
  { k: 'deco', spr: () => S(20, 30, (w, h) => { for (const [x, t, c] of [[2, 4, '#c8303a'], [9, 0, '#2f5ad0'], [15, 7, '#c8303a']]) { for (let j = t; j < h; j++) R(x, j, 4, 1, ((j + x) >> 2) % 2 ? '#fff4d8' : c); EB(x, t - 2, 4, 4, GOLD); } }), p: 2 }, { k: 'bench', c: '#8a5a3c', p: 1 }],
  haz: { low: ['palina', 'murano', 'mesa', 'maceta'], move: ['paloma', 'rata'], air: ['mascara', 'gaviota'], pop: ['baldosa'], hang: ['ropa'], door: ['gondolero'], plat: ['paloma', 'gatoDormido', 'murano'] },
  drop: { who: { hair: '#4a3228', top: '#b8323f', longHair: 1 }, items: ['agua', 'ropaC', 'maceta'], sh: '#3a5a4a' },
  souv: ['máscara']
});
/* ============ 45 · ESTAMBUL ============ */
theme(45, {
  sun: [.3, .6, 16, '#ffe0a0'], tint: ['#ff8a5a', .08],
  far(w, h, a, b, c) {
    const by = h - 6; FAR.skyline(0, w, by, a, 451, 10, 30);
    const k = rd(w * .8); R(k - 7, by - 72, 15, 68, a); R(k - 9, by - 76, 19, 4, a); PG([[k - 8, by - 76], [k, by - 102], [k + 9, by - 76]], a); R(k, by - 108, 1, 6, a); for (let j = by - 66; j < by - 14; j += 12) R(k - 1, j, 3, 5, mix(a, '#ffd890', .6));
    const x = rd(w * .4); R(x - 44, by - 34, 88, 30, b); R(x - 24, by - 50, 48, 18, b); FAR.dome(x, by - 50, 46, 28, b); R(x, by - 86, 1, 9, GOLD); for (const dx of [-32, 32]) FAR.dome(x + dx, by - 34, 26, 15, b); for (const dx of [-16, 16]) FAR.dome(x + dx, by - 50, 16, 9, b);
    for (const dx of [-62, -50, 50, 62]) { R(x + dx, by - 102, 3, 98, b); PG([[x + dx - 1, by - 102], [x + dx + 1.5, by - 116], [x + dx + 4, by - 102]], b); R(x + dx - 1, by - 78, 5, 2, b); R(x + dx - 1, by - 56, 5, 2, b); }
    FAR.sea(w, by, 12, '#5a7a9a', '#f0c8a0'); const f = rd(w * .12); R(f, by - 14, 34, 5, '#fff4e8'); R(f + 6, by - 19, 20, 5, '#fff4e8'); R(f + 14, by - 25, 4, 6, '#e8553a'); R(f, by - 10, 34, 2, '#2b2440');
  },
  mid: { k: 'domes' }, near: { k: 'low', h: 56 },
  walk: ['cobble', '#b8a8a0', '#8a7a78'], road: ['tram', '#5a5060'],
  bld: [{ p: 3, bay: 16, bays: [2, 4], fl: [2, 3], wall: 'woodH', cols: ['#b8503a', '#e8c890', '#5a8a8a', '#c89a6a', '#8a5a7a', '#f0e0c0', '#6a7aa8'], trim: '#fff4d8', frame: '#fff4d8', ledge: .8, ledgeC: '#8a5a3c', roof: 'tile', roofC: ['#b8553a', '#a84a3a'], base: ['shop', 'shop', 'door'], doorC: ['#5a3a2a', '#2a7a8a'], awn: .7, awnC: [['#b8323f', '#fff4d8'], ['#2a7a8a', '#fff4d8']], signs: ['ÇAY', 'KEBAP', 'LOKUM', 'HALI', 'SİMİT', 'BALIK', 'ÇARŞI', 'HAMAM', 'BÖREK'], signC: ['#7a2f3f', '#2a5a6a', '#5a3a2a'], balc: .4, rail: 'wood', railC: '#8a5a3c', box: .4, lamp: .6, hsign: .3, vine: .3, pipe: 0 },
  { p: 1, bay: 18, bays: [3, 4], fl: [1, 2], wall: 'stone', cols: ['#c8b090', '#b8a080', '#d8c0a0'], trim: '#e8d8b8', win: 'arch', frame: '#6a4a3a', glass: '#3a2418', roof: 'dome', fin: 'luna', domeC: ['#8a9aa8', '#7a8a98'], base: 'arcade', pil: 0, pipe: 0, lamp: .8 }],
  plaza: [{ k: 'stall', c: ['#b8323f', '#e8b84a'], awnK: 'straw', sign: 'LOKUM', goods: ['#ff9ad0', '#8fe0a0', '#ffe680', '#fff'], who: { top: '#fff', hat: ['fez', '#b8323f'], skin: SKINS[1], stache: 1 }, p: 2 }, { k: 'fountain', c: '#d8c8b0', p: 1 }, { k: 'tree', c: ['#5a8a4a', '#7aa85a', '#a8c87a'], p: 2 }, { k: 'lamp', lk: 2, lc: '#e8b84a', p: 1 }, { k: 'kiosk', c: '#2a7a8a', sign: 'ÇAY', p: 1 }, { k: 'bench', c: '#8a5a3c', p: 1 }],
  amb: ['dust', ['#ffd890', '#ffe8b8'], 6],
  haz: { low: ['alfombraR', 'anfora', 'gatoDormido', 'caja'], move: ['paloma', 'simit'], air: ['gaviota'], pop: ['dondurma'], hang: ['nazar'], door: ['simitci'], veh: ['tranviaIst'], plat: ['gatoDormido', 'gatoDormido', 'paloma'] },
  drop: { who: { hair: '#2b2440', top: '#2a7a8a', stache: 1, hat: ['fez', '#b8323f'], skin: SKINS[1] }, items: ['agua', 'pescado', 'ropaC'], sh: '#8a5a3c' },
  traffic: [{ c: '#ffd23a', k: 'cab', L: 44, signC: '#2b2440' }, { c: '#c8303a', c2: '#fff4d8', k: 'bus', L: 56, stripe: '#fff4d8' }],
  souv: ['ojo turco']
});
/* ============ 46 · DUBÁI ============ */
theme(46, {
  sun: [.5, .36, 18, '#fffbe0'], cloudC: null, tint: ['#ffd08a', .06],
  far(w, h, a, b, c) {
    const by = h - 6, gl = mix(b, '#bff0ff', .45); FAR.hills(w, by, mix(a, '#fff4c8', .35), 16, 4, 1); FAR.skyline(w * .56, w, by, a, 461, 30, 88, '#bff0ff'); FAR.skyline(0, w * .3, by, a, 462, 16, 50, '#bff0ff');
    const x = rd(w * .45); for (let i = 0; i < 9; i++) { const hw = 13 - i * 1.4, y = by - (i + 1) * 16; R(x - hw + (i % 3 === 1 ? 2 : 0), y, hw * 2 - (i % 3 ? 2 : 0), 17, gl); R(x - hw + (i % 3 === 1 ? 2 : 0), y, 1, 17, mix(gl, '#ffffff', .5)); } R(x, by - 158, 1, 15, gl);
    const k = rd(w * .16); PG([[k, by], [k, by - 80], [k + 6, by - 74], [k + 26, by - 26], [k + 24, by]], '#f4f8ff'); PG([[k + 2, by], [k + 2, by - 72], [k + 20, by - 26], [k + 18, by]], '#8fd0f0'); R(k - 1, by - 92, 2, 92, '#f4f8ff'); R(k - 6, by - 66, 6, 2, '#f4f8ff');
    for (const u of [.3, .36, .94]) FAR.palm(rd(w * u), by, 28, c);
  },
  mid: { k: 'city', max: .95, h: 110 }, near: { k: 'palms', h: 62 },
  walk: ['slab', '#f0e4d0', '#c8b8a0'], road: ['asphalt', '#4a4a54'],
  bld: [{ p: 2, bays: [3, 4], fl: [5, 6], wall: 'glass', cols: ['#5ab8c8', '#4aa8c0', '#7ac8d8', '#c8a050'], trim: '#e8f4f8', win: 'plain', roof: 'flat', base: 'shop', signs: ['MALL', 'GOLD', 'ذهب', 'سوق', 'CAFÉ'], signC: ['#2b2440', '#8a6a2a'], tops: ['ant', 'ac', 'garden', 'solar'], lit: .4, pipe: 0, vsign: .3, vsignT: ['HOTEL', 'MALL'], vsignC: ['#3ad8e8', '#ffd24a'] },
  { p: 3, bay: 17, bays: [2, 4], fl: [1, 2], wall: 'adobe', cols: ['#e8c890', '#d8b878', '#f0d8a8'], trim: '#f8e8c0', win: 'arch', frame: '#7a4a2a', glass: '#3a2418', roof: 'crenel', base: ['shop', 'door'], door: 'arch', doorC: ['#7a4a2a', '#2a7a8a'], awn: .8, awnK: 'straw', awnC: [['#b8323f', '#e8b84a'], ['#2a7a8a', '#fff4d8']], signs: ['ذهب', 'سوق', 'عطور', 'بازار', 'شاي'], signC: ['#7a3a2a', '#2a5a6a'], pil: 0, pipe: 0, lamp: .7, fx(w, top, Y, rng) { if (w < 40) return; const x = rng.i(5, w - 16); R(x, Y(top) - 15, 9, 15, '#d8b878'); R(x, Y(top) - 15, 1, 15, '#f0d8a8'); for (let i = 0; i < 3; i++) R(x + 1 + i * 3, Y(top) - 13, 1, 8, '#7a4a2a'); R(x - 1, Y(top) - 17, 11, 2, '#f0d8a8'); } }],
  plaza: [{ k: 'tree', tk: 'palm', c: ['#3f8a4a', '#5aa85a'], p: 3 }, { k: 'fountain', c: '#f0e4d0', p: 1 }, { k: 'stall', c: ['#e8b84a', '#fff4d8'], awnK: 'straw', sign: 'ذهب', goods: [GOLD, '#fff8c8', '#e8a82a'], tall: 1, who: { top: '#fff', hair: '#2b2440', skin: SKINS[2], stache: 1 }, p: 2 }, { k: 'lamp', lk: 2, lc: '#3ad8e8', p: 1 },
  { k: 'statue', c: '#f0e4d0', fig: () => { EB(-6, -14, 12, 14, GOLD); R(-2, -20, 4, 7, GOLD); PG([[-3, -20], [0, -26], [3, -20]], GOLD); L(5, -9, 11, -18, GOLD, 2); L(-5, -10, -9, -14, GOLD); L(-9, -14, -6, -18, GOLD); R(-4, -9, 2, 6, '#fff8c8'); }, p: 1 }],
  amb: ['dust', ['#fff4c8', '#f0d8a0'], 12],
  haz: { low: ['lingote', 'cono', 'maceta'], move: ['robotin', 'tumbleweed'], air: ['halcon', 'dron'], pop: ['remolino', 'chorro'], veh: ['camello', 'superauto'], plat: ['gatoDormido', 'lingote'] },
  drop: { who: { hair: '#2b2440', top: '#fff', skin: SKINS[2], stache: 1 }, items: ['agua', 'ropaC'], sh: '#7a4a2a' },
  traffic: [{ c: '#ffd23a', k: 'conv', L: 50, H: 16, seat: '#2b2440' }, { c: '#f4f0f8', k: 'sedan', L: 48 }],
  souv: ['dallah']
});
/* ============ 47 · TALLIN ============ */
theme(47, {
  sun: [.2, .5, 12, '#ffe8d0'], stars: .12, clouds: 4,
  far(w, h, a, b, c) {
    const by = h - 6, rr = '#b8503a'; FAR.sea(w, by, 8, '#5a6a9a', '#a8b0d0'); FAR.hills(w, by, a, 30, 2, .4); FAR.skyline(0, w, by, mix(a, b, .5), 471, 8, 20);
    /* tres iglesias y el ayuntamiento, a la altura del resto: se tiene que ver el edificio, no solo la aguja */
    const m1 = mix(b, '#ffffff', .24), m2 = mix(b, '#ffffff', .1), cob = '#5a8a7a', luz = '#ffdf9a';
    const x = rd(w * .3); R(x + 6, by - 62, 30, 62, m2); PG([[x + 6, by - 62], [x + 12, by - 76], [x + 34, by - 76], [x + 38, by - 62]], '#a0564a'); for (const i of [14, 22, 30]) R(x + i, by - 58, 2, 6, luz); // San Olaf: nave y torre
    R(x - 7, by - 84, 15, 84, m1); R(x + 5, by - 84, 3, 84, m2); R(x - 8, by - 85, 17, 2, m2); for (const i of [-4, 2]) R(x + i, by - 80, 2, 6, luz); EB(x - 3, by - 71, 7, 7, '#fff4d8'); P(x, by - 68, INK); P(x, by - 69, INK);
    PG([[x - 6, by - 85], [x + .5, by - 112], [x + 7, by - 85]], cob); for (const i of [-8, 5]) PG([[x + i, by - 85], [x + i + 2, by - 93], [x + i + 4, by - 85]], dk(cob, .15)); R(x, by - 116, 1, 5, GOLD); R(x - 1, by - 115, 3, 1, GOLD);
    const k = rd(w * .5); R(k - 18, by - 60, 36, 60, m1); PG([[k - 19, by - 60], [k, by - 76], [k + 19, by - 60]], rr); for (const i of [-12, -5, 3, 10]) R(k + i, by - 57, 3, 6, luz); // ayuntamiento, con su torre finita
    R(k - 3, by - 90, 7, 24, m1); R(k - 5, by - 91, 11, 3, m2); R(k, by - 86, 1, 4, luz); PG([[k - 3, by - 91], [k + .5, by - 104], [k + 4, by - 91]], cob); R(k, by - 107, 1, 4, GOLD);
    /* catedral Alexander Nevsky: clara, con tres cúpulas negras de cebolla sobre tambores con ventanas; todo simétrico alrededor de n */
    const n = rd(w * .68), cup = '#3a3450', c1 = mix(b, '#ffe6d6', .56), c2 = mix(b, '#ffe6d6', .36), oc = '#b8705e', caja = (d, r, y, q, c) => R(n + d - r, by - y, r * 2 + 1, q, c);
    const cebolla = (d, y, f) => { f.forEach((r, i) => { caja(d, r, y + i, 1, cup); if (r > 2) R(n + d - r + 1, by - y - i, r > 5 ? 2 : 1, 1, '#6a6488'); }); const q = y + f.length; R(n + d, by - q - 4, 1, 5, GOLD); R(n + d - 1, by - q - 3, 3, 1, GOLD); };
    caja(0, 24, 54, 54, c2); caja(0, 24, 55, 2, oc); // cuerpo
    for (const d of [-18, 18]) { caja(d, 6, 60, 60, c1); caja(d, 7, 61, 2, oc); caja(d, 4, 69, 8, c1); caja(d, 5, 70, 1, c2); for (const i of [-2, 2]) R(n + d + i, by - 67, 1, 5, cup); cebolla(d, 71, [3, 4, 5, 5, 5, 4, 3, 2, 1, 0]); caja(d, 1, 53, 8, luz); P(n + d, by - 54, luz); caja(d, 6, 42, 1, oc); } // torres de las puntas
    EB(n - 10, by - 65, 21, 22, c1); caja(0, 10, 54, 54, c1); caja(0, 7, 78, 14, c1); caja(0, 8, 79, 2, c2); for (const i of [-4, 0, 4]) R(n + i, by - 75, 1, 7, cup); // arco del frente y tambor del medio
    EB(n - 6, by - 60, 13, 14, oc); EB(n - 5, by - 59, 11, 12, luz); caja(0, 6, 53, 1, oc); caja(0, 6, 52, 7, c1); for (const i of [-5, -1, 3]) R(n + i, by - 50, 3, 7, luz); caja(0, 10, 42, 1, oc);
    cebolla(0, 80, [6, 7, 8, 9, 9, 9, 9, 8, 7, 5, 4, 3, 2, 1, 0]);
    for (const u of [.1, .84, .93]) { const t = rd(w * u); R(t - 7, by - 46, 14, 46, mix(a, b, .5)); PG([[t - 8, by - 46], [t, by - 68], [t + 8, by - 46]], rr); R(t - 2, by - 36, 3, 5, '#2b2440'); }
  },
  mid: { k: 'low' }, near: { k: 'trees', c: '#6a4a5a', c2: '#e8a04a', h: 56 },
  walk: ['cobble', '#a8a0a8', '#7c7480'], road: ['cobble', '#5a5462'],
  bld: [{ p: 3, bay: 16, bays: [2, 3], fl: [2, 3], wall: 'plaster', cols: ['#f0d8a0', '#e8b8a0', '#c8d8c0', '#f4ecd8', '#d8c0d8', '#b8d0e0'], trim: '#fff4e8', frame: '#fff4e8', roof: 'gable', pitch: .9, roofC: ['#b8503a', '#a8453a'], base: ['shop', 'door'], door: 'arch', doorC: ['#3f6a5a', '#7a2f3f', '#33407a'], signs: ['KOHVIK', 'PAGAR', 'ÕLU', 'APTEEK', 'RAAMAT', 'KÄSITÖÖ', 'MARTSIPAN'], signC: ['#3a2a25', '#7a2f3f', '#2f4a3a'], hsign: .6, lamp: .7, box: .4, pipe: 0, lit: .2 },
  { p: 1, bay: 17, bays: [2, 2], fl: [3, 4], wall: 'stone', cols: ['#b8b0a8', '#a8a098', '#c8c0b8'], trim: '#d8d0c8', win: 'arch', frame: '#5a4a42', glass: '#2a2a40', roof: 'spire', roofC: ['#b8503a'], base: 'door', door: 'arch', doorC: ['#5a3a2a'], pil: 0, pipe: 0, lamp: .8 },
  { p: 1, bay: 16, bays: [2, 3], fl: [2, 3], wall: 'plaster', cols: ['#fff8ec', '#f4ecd8'], trim: '#8a5a3c', frame: '#8a5a3c', roof: 'step', base: ['shop', 'door'], doorC: ['#7a2f3f'], signs: ['VILL', 'MESI', 'KOHVIK'], lamp: .6, box: .5, pipe: 0 }],
  plaza: [{ k: 'tree', c: ['#e8a04a', '#c8803a', '#f0c060'], p: 3 }, { k: 'lamp', p: 2 }, { k: 'fountain', c: '#b8b0a8', p: 1 }, { k: 'bench', c: '#5a3a2a', p: 1 }, { k: 'stall', c: ['#7a2f3f', '#f4ecd8'], sign: 'VILL', goods: ['#e8455a', '#fff4d8', '#3f6a9a', '#3f8a5a'], tall: 1, who: { top: '#3f6a5a', hair: '#e8c060', hat: ['bandana', '#fff'] }, p: 1 },
  { k: 'statue', c: '#b8b0a8', fig: () => { R(0, -30, 1, 30, '#5a5a6a'); R(-2, -20, 5, 9, '#7a9a8a'); EB(-2, -25, 5, 5, '#7a9a8a'); PG([[1, -30], [8, -28], [1, -25]], '#7a9a8a'); R(-4, -18, 2, 5, '#7a9a8a'); P(0, -31, GOLD); }, p: 1 }],
  amb: ['leaf', ['#e8a04a', '#c8803a'], 12],
  haz: { low: ['armadura', 'barril', 'caja', 'maceta'], move: ['rueda', 'balaCanon', 'paloma'], air: ['cuervo'], hang: ['teja'], door: ['juglar'], veh: ['almendras'], plat: ['paloma', 'gatoDormido'] },
  drop: { who: { hair: '#e8c060', top: '#3f6a5a', longHair: 1 }, items: ['agua', 'maceta', 'vela'], sh: '#7a2f3f' },
  souv: ['mazapán']
});
