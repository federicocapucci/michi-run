'use strict';
/* ============ Mejoras por ciudad, primera tanda: Nueva York, México, Roma, Buenos Aires, Sídney, Pekín, Moscú y Córdoba ============
   Cada una suma vida en el fondo, vecinos y objetos propios en la calle, y bichos y piezas propias en su camino. */
{
  const IK = '#2b2440', st1 = (id, w, h, fn, x = {}) => hz(id, { f: () => [S(w, h, fn)], b: 'st', k: 'smash', s: 1, ...x });
  const carro = (id, c, c2, fn, x = {}) => hz(id, { f: () => [S(30, [22, 9], (w, h) => { R(1, 6, 26, 11, c); R(1, 6, 26, 2, lt(c, .3)); R(1, 15, 26, 2, dk(c, .25)); EB(3, h - 8, 8, 8, IK); EB(5, h - 6, 4, 4, '#c9c4d6'); EB(18, h - 8, 8, 8, IK); EB(20, h - 6, 4, 4, '#c9c4d6'); L(27, 8, 29, 5, c2, 2); fn(w, h); })], b: 'st', k: 0, s: 0, solid: 1, top: 17, tx: [-14, 12], hb: [22, 12], ...x });
  const chispa = (x, y, c) => { R(x - 1, y, 3, 1, c); R(x, y - 1, 1, 3, c); };
  // fuegos artificiales de noche, en varios puntos
  const fuegos = (pts, by, x) => pts.forEach(([dx, h, c], i) => { const u = (t * .45 + i * .37) % 1; if (u > .7) return; const r = 4 + u * 30; for (let q = 0; q < 14; q++) { const a = q / 14 * 6.283; P(x + dx + cos(a) * r, by - h + sin(a) * r * .9 + u * u * 14, u < .45 ? c : dk(c, .35)); if (q % 2) P(x + dx + cos(a) * r * .6, by - h + sin(a) * r * .54 + u * u * 12, '#fff4d8'); } });
  const globo = (x, y, c, c2, s = 1) => { EB(x - 9 * s, y, 18 * s, 18 * s, (i, j) => ((i / (4 * s)) | 0) % 2 ? c : c2); PG([[x - 6 * s, y + 15 * s], [x + 6 * s, y + 15 * s], [x + 2, y + 21 * s], [x - 2, y + 21 * s]], c); R(x - 2, y + 23 * s, 5, 4, '#7a4a28'); };

  /* ---- Nueva York ---- */
  MU.fondo(3, (w, by, a, b, c) => { const x = rd(w * .3), v = '#4f9a8a', d = '#2f6a68'; R(x - 11, by - 34, 22, 34, dk(b, .2)); R(x - 13, by - 36, 26, 3, b); PG([[x - 7, by - 36], [x - 4, by - 66], [x + 5, by - 66], [x + 8, by - 36]], v); PG([[x + 1, by - 36], [x + 3, by - 64], [x + 5, by - 66], [x + 8, by - 36]], d); EB(x - 3, by - 74, 7, 9, v); for (let i = -3; i <= 3; i++) L(x, by - 72, x + i * 2, by - 79 + abs(i), v); L(x + 4, by - 64, x + 9, by - 82, v, 2); R(x + 8, by - 85, 4, 2, d); R(x - 8, by - 58, 5, 8, d); });
  MU.vivo[3] = (x, by) => { const tx = x + rd((W + 260) * .3) + 10, f = sin(t * 8); EB(tx - 5, by - 96, 11, 11, '#ffb84a30'); PG([[tx - 2, by - 85], [tx + f, by - 92], [tx + 2, by - 85]], '#ffd23a'); for (const [dx, s] of [[90, .35], [250, -.28], [410, .22]]) { const a = sin(t * s + dx) * .5; g.globalAlpha = .1; PG([[x + dx - 1, by - 40], [x + dx + 1, by - 40], [x + dx + sin(a) * 170 + 11, by - 200], [x + dx + sin(a) * 170 - 11, by - 200]], '#cfe6ff'); g.globalAlpha = 1; } };
  MU.gente('pretzelero', { top: '#e9e6ef', bot: '#3a4a7a', apron: '#c8303a', hat: ['cap', '#c8303a'], stache: 1, skin: SKINS[1] }, k => { R(12, 6, 1, 17, '#8a5a3c'); for (let i = 0; i < 3; i++) { EB(10, 5 + i * 5 - k, 6, 5, '#c8803a'); P(12, 7 + i * 5 - k, '#fff'); } });
  MU.corre('rataPizza', { c: '#7a7488', tail: 'long', ear: 'round', earC: '#f0a0b0', snout: 1, nose: '#f0a0b0', extra: (bx, by) => { PG([[bx - 6, by - 1], [bx + 6, by - 4], [bx + 6, by + 1]], '#ffd23a'); R(bx + 5, by - 4, 2, 5, '#c8803a'); P(bx, by - 1, '#e8453a'); P(bx + 3, by - 2, '#e8453a'); } });
  MU.salta('mapacheNY', { c: '#8a8aa0', c2: '#5a5a72', stripes: 1, tail: 'bush', tailC: '#5a5a72', ear: 'round', earC: '#6a6a82', snout: 1, extra: (bx, by, hx, hy) => { R(hx + 2, hy + 1, 5, 2, IK); P(hx + 4, hy + 1, '#fff'); } });
  st1('cajasPizza', 17, 15, (w, h) => { for (let i = 0; i < 5; i++) { const x = i % 2; R(x, i * 3, 16, 3, '#e8d8b8'); R(x, i * 3 + 2, 16, 1, '#b8a078'); R(x + 5, i * 3, 6, 2, '#e8453a'); } });
  MU.calle(3, { low: ['pretzelero', 'cajasPizza'], move: ['rataPizza'] });
  MU.ruta(3, { hz: { rata: 'rataPizza', gatoCallejero: 'mapacheNY' }, cajas: ['caja', 'cajasPizza', 'bolsas'] });

  /* ---- Ciudad de México ---- */
  MU.vivo[5] = (x, by) => [[60, 118, '#e8455a', '#ffd23a', 1], [190, 142, '#3fae8a', '#fff4d8', .8], [330, 126, '#b84ad0', '#ff9a3a', .9], [450, 150, '#3f8ad0', '#ffd23a', .7]].forEach(([dx, h, c, c2, s], i) => globo(rd(x + dx + sin(t * .2 + i) * 9), rd(by - h + sin(t * .7 + i * 2) * 3), c, c2, s));
  MU.gente('mariachi', { top: '#2b2440', bot: '#2b2440', hat: ['sombrero', '#2b2440', '#ffd23a'], stache: 1, prop: 'guitar', skin: SKINS[1] }, () => { R(4, 12, 7, 1, '#e8455a'); P(4, 14, GOLD); P(10, 14, GOLD); P(5, 22, GOLD); P(9, 22, GOLD); });
  carro('elotero', '#3fae8a', '#fff', () => { R(13, -8, 1, 14, '#8a5a3c'); PG([[1, -3], [14, -9], [27, -3]], '#ffd23a'); PG([[9, -4], [14, -9], [19, -4]], '#e8455a'); for (let i = 0; i < 5; i++) { R(3 + i * 5, 2, 3, 5, '#ffe06a'); P(4 + i * 5, 3, '#e0a02a'); } txt('ELOTE', 14, 9, '#fff', 1, .5); });
  MU.salta('xolo', { c: '#6a5a68', tail: 'long', ear: 'long', snout: 2, snoutC: '#5a4a58', leg: 4, extra: (bx, by, hx, hy) => { R(hx - 2, hy + 4, 4, 2, '#e8455a'); P(hx - 1, hy + 6, GOLD); R(hx + 1, hy - 5, 3, 2, '#ff8a3a'); } });
  MU.corre('ajolote', { c: '#ffb0c8', legC: '#ff8fb0', tail: 'long', ear: 'none', extra: (bx, by, hx, hy) => { for (let i = 0; i < 3; i++) L(hx, hy + 1 + i, hx - 4, hy - 3 + i * 2, '#e8457a'); P(hx + 3, hy + 3, '#e8457a'); } });
  MU.rasa('colibri', 16, 12, k => { EB(3, 4, 9, 5, '#2fae7a'); EB(9, 2, 5, 5, '#e8455a'); R(13, 4, 3, 1, IK); P(12, 3, IK); PG(k ? [[5, 5], [2, 0], [9, 4]] : [[5, 6], [2, 11], [9, 7]], '#bff0ff'); R(0, 6, 4, 2, '#1f7a5a'); });
  st1('refrescos', 16, 15, () => { ['#ff8a3a', '#e8455a', '#8fe06a', '#ff8fd0'].forEach((c, i) => { R(1 + i * 4, 0, 1, 3, '#e9e6ef'); R(i * 4, 3, 3, 6, c); P(i * 4, 4, '#fff'); }); R(0, 7, 16, 8, '#c8303a'); R(0, 7, 16, 1, '#ff7a7a'); R(3, 10, 10, 3, '#fff4d8'); });
  MU.rebote('sarape', () => { for (const x of [3, 33]) R(x, 3, 2, 13, '#8a5a3c'); ['#e8455a', '#ffd23a', '#3fae8a', '#fff4d8', '#b84ad0', '#ff8a3a', '#3f8ad0'].forEach((c, i) => R(1, 1 + i, 36, 1, c)); for (let x = 2; x < 36; x += 3) R(x, 8, 1, 3, '#fff4d8'); R(1, 1, 36, 1, '#fff'); });
  MU.calle(5, { low: ['mariachi'], move: ['ajolote'], veh: ['elotero'] });
  MU.ruta(5, { hz: { gatoCallejero: 'xolo', rata: 'ajolote', vencejo: 'colibri' }, pr: { toldo: 'sarape' }, cajas: ['refrescos', 'maceta', 'cactus'] });

  /* ---- Roma ---- */
  MU.vivo[6] = (x, by) => { for (let i = 0; i < 90; i++) { const a = i * 2.4, r = 6 + (i * 7) % 34, cx = W * .55 + sin(t * .23) * W * .3, cy = by - 128 + sin(t * .41) * 14; P(cx + cos(a + t * .6) * r * (1.5 + .5 * sin(t * .5)), cy + sin(a + t * .6) * r * .42 + sin(i + t * 2) * 2, '#5a3a5a'); } }; // la bandada de estorninos
  MU.gente('gladiador', { top: '#c9a84a', bot: SKINS[1], skin: SKINS[1], hat: ['helmet', '#d8b040'] }, k => { R(5, 0, 7, 2, '#e8453a'); R(4, 1, 2, 5, '#e8453a'); R(4, 17, 8, 4, '#a8323a'); for (let x = 5; x < 12; x += 2) R(x, 18, 1, 4, '#d8b040'); L(14, 14, 16, 5 + k, '#e9e6ef', 1); R(13, 14, 4, 1, '#8a5a3c'); EB(-2, 12, 8, 10, '#a8323a'); EB(0, 15, 4, 4, '#d8b040'); });
  MU.rueda('provolone', 6, (u, v, rr) => rr > 28 ? '#d8902a' : u === 0 && v < 0 ? '#c8a04a' : '#ffe08a', { bh: 8 });
  MU.salta('gatoRomano', { c: '#e8a050', c2: '#c87a30', stripes: 1, tail: 'up', ear: 'up', head: 6, extra: (bx, by, hx, hy) => { for (let i = 0; i < 4; i++) P(hx + i * 2, hy - (i % 2), '#4a9a4a'); R(hx, hy, 6, 1, '#6aba5a'); } });
  MU.corre('ratonQueso', { c: '#a8a0b0', tail: 'long', ear: 'round', earC: '#ffc0d0', extra: (bx, by) => { PG([[bx - 3, by], [bx + 5, by - 4], [bx + 5, by]], '#ffd23a'); P(bx + 2, by - 1, '#e0a02a'); P(bx + 4, by - 2, '#e0a02a'); } });
  st1('pastaCaja', 17, 14, () => { R(0, 5, 17, 9, '#b8854a'); R(0, 5, 17, 1, '#e0b070'); R(0, 9, 17, 1, '#8a5a30'); for (let i = 0; i < 4; i++) { EB(i * 4, 0, 5, 7, ['#e8453a', '#ffd23a', '#e8453a', '#5aa84a'][i]); P(1 + i * 4, 2, '#fff'); } });
  MU.calle(6, { low: ['gladiador'], move: ['provolone'] });
  MU.ruta(6, { hz: { gatoCallejero: 'gatoRomano', rata: 'ratonQueso' }, cajas: ['maceta', 'pastaCaja', 'anfora'] });

  /* ---- Buenos Aires ---- */
  MU.vivo[8] = (x, by, n) => { const u = (t * 11) % (W + 160) - 80; R(W - u, by - 150, 18, 3, '#e9e6ef'); PG([[W - u + 6, by - 149], [W - u + 14, by - 156], [W - u + 12, by - 149]], '#c9c4d6'); R(W - u + 16, by - 154, 2, 4, '#6ab8f0'); R(W - u + 22, by - 149, 26, 1, '#ffffff60'); if (n > .3) for (let i = 0; i < 26; i++) if (sin(t * 3 + i * 4) > .2) P(x + (i * 47) % (W + 240), by - 20 - (i * 29) % 46, '#ffe9a8'); };
  MU.gente('bandoneon', { top: '#2b2440', bot: '#2b2440', hat: ['top', '#2b2440', '#c8303a'], skin: SKINS[0], stache: 1 }, k => { const o = k ? 2 : 0; R(1 - o, 13, 4, 8, '#8a2a3a'); R(12 + o, 13, 4, 8, '#8a2a3a'); for (let x = 5 - o; x < 12 + o; x += 2) R(x, 13, 1, 8, '#fff4d8'); P(2 - o, 15, GOLD); P(2 - o, 18, GOLD); P(14 + o, 15, GOLD); P(14 + o, 18, GOLD); });
  carro('manicero', '#5a3a30', '#c9c4d6', () => { EB(3, -3, 20, 14, '#3a3348'); R(3, 4, 20, 4, '#3a3348'); R(6, 0, 14, 3, '#ffd24a'); txt('MANI', 14, 9, '#ffe9a8', 1, .5); R(18, -9, 4, 8, '#5a5270'); R(17, -9, 6, 2, '#8a8298'); });
  MU.salta('gatoTanguero', { c: '#5a5478', tail: 'up', ear: 'none', head: 6, extra: (bx, by, hx, hy) => { R(hx - 1, hy - 1, 9, 1, IK); R(hx + 1, hy - 4, 5, 3, IK); R(hx + 1, hy - 2, 5, 1, '#c8303a'); R(hx - 1, hy + 5, 4, 2, '#fff'); P(hx + 5, hy + 2, '#7dff8a'); } });
  MU.corre('cuis', { c: '#b08a5a', c2: '#e8d0a0', belly: 1, tail: 'none', ear: 'round', earC: '#8a6a42', head: 5 });
  st1('facturas', 17, 13, () => { R(0, 7, 17, 6, '#d8b078'); R(0, 7, 17, 1, '#f4dcae'); for (const [x, y, c] of [[0, 2, '#e0a04a'], [6, 0, '#c87a30'], [11, 2, '#e8b05a']]) { EB(x, y, 7, 6, c); P(x + 2, y + 1, '#fff0c8'); P(x + 4, y + 2, '#fff0c8'); } }, { coins: 1 });
  MU.calle(8, { low: ['bandoneon'], move: ['cuis'], veh: ['manicero'] });
  MU.ruta(8, { hz: { gatoCallejero: 'gatoTanguero', rata: 'cuis' }, cajas: ['maceta', 'facturas', 'caja'] });

  /* ---- Sídney ---- */
  MU.vivo[9] = (x, by, n) => { if (n > .3) { g.globalAlpha = n; fuegos([[90, 120, '#ff5a7a'], [180, 140, '#ffd23a'], [270, 118, '#5ad0ff'], [360, 134, '#8dff8a']], by, x); g.globalAlpha = 1; } for (let i = 0; i < 6; i++) { const u = (t * 9 + i * 13) % (W + 60) - 30, y = by - 118 - i * 4 + sin(t * 3 + i) * 2; L(u - 4, y - (fl(t * 5 + i) % 2) * 2, u, y, '#f4f6ff'); L(u, y, u + 4, y - (fl(t * 5 + i) % 2) * 2, '#f4f6ff'); } };
  hz('koala', { f: () => [0, 1].map(k => S([16, 1], 18, (w, h) => { EB(2, 7, 12, 11, '#9a98a8'); EB(4, 10, 8, 7, '#d0ced8'); EB(2, 0, 12, 10, '#9a98a8'); for (const x of [-1, 11]) { EB(x, 0, 6, 6, '#9a98a8'); EB(x + 1, 1, 4, 4, '#ffc8d8'); } EB(6, 3, 4, 5, IK); if (k) { R(4, 4, 2, 1, IK); R(10, 4, 2, 1, IK); } else { P(5, 4, IK); P(10, 4, IK); } R(12, 8, 1, 7, '#5a9a4a'); EB(11, 5, 5, 4, '#6ab85a'); })), b: 'st', k: 'flee', s: 1, fps: .8, bounce: 1, bt: '¡BOING!' });
  MU.corre('ornitorrinco', { L: 11, H: 5, c: '#7a5238', legC: '#c8843a', c2: '#a87850', belly: 1, tail: 'none', ear: 'none', snout: 4, snoutC: '#4a4458', nose: '#4a4458', extra: (bx, by) => EB(bx - 5, by + 1, 7, 4, '#5a3a28') }, { v: 24, hb: [15, 6] });
  MU.gente('surfista', { top: '#2b8aa8', bot: '#2b8aa8', hair: '#ffe08a', longHair: 1, skin: SKINS[1] }, () => { EB(12, 1, 6, 25, '#ffd23a'); R(14, 3, 1, 21, '#e8455a'); }, { b: 'wk', v: 30, fps: 7 });
  MU.salta('posum', { c: '#a89aa8', c2: '#fff', tail: 'long', ear: 'round', earC: '#ffc0d0', snout: 1, nose: '#ff8fab', extra: (bx, by, hx, hy) => R(hx + 1, hy, 5, 1, '#fff') });
  MU.corre('equidna', { L: 9, H: 6, leg: 1, head: 3, c: '#6a4a38', tail: 'none', ear: 'none', snout: 4, snoutC: '#3a2a28', extra: (bx, by) => { for (let i = 0; i < 8; i++) L(bx + 1 + i, by + 2, bx - 1 + i, by - 2 + (i % 2), i % 2 ? '#e8d8b0' : '#c8b088'); } }, { s: 0, v: 26 });
  MU.calle(9, { low: ['koala'], move: ['ornitorrinco', 'surfista'] });
  MU.ruta(9, { hz: { gatoCallejero: 'posum', rata: 'equidna' } });

  /* ---- Pekín ---- */
  MU.vivo[11] = (x, by, n) => { for (let i = 0; i < 9; i++) { const u = (t * (3 + i % 3) + i * 41) % 150, px = x + 20 + (i * 61) % (W + 220) + sin(t * .6 + i) * 6, y = by - 40 - u; g.globalAlpha = clamp((150 - u) / 40, 0, 1) * (n > .3 ? 1 : .8); EB(px - 5, y - 4, 12, 13, '#ff9a3a28'); R(px - 2, y, 6, 6, '#ff7a3a'); R(px - 1, y - 1, 4, 1, '#ffb05a'); R(px - 1, y + 4, 4, 2, '#ffe9a0'); } g.globalAlpha = 1; };
  MU.gente('taichi', { top: '#ffffff', bot: '#ffffff', shoe: IK, hair: '#c9c4d6', beard: '#f4f6ff', skin: SKINS[0] }, k => { L(12, 13, 17, k ? 8 : 12, '#fff', 2); R(16, k ? 7 : 11, 2, 2, SKINS[0]); L(3, 13, -2, k ? 14 : 9, '#fff', 2); R(-3, k ? 13 : 8, 2, 2, SKINS[0]); R(4, 18, 8, 1, '#c8303a'); }, { fps: 1 });
  st1('dimsum', 16, 18, () => { for (let i = 0; i < 3; i++) { R(0, 4 + i * 5, 16, 4, '#d8a860'); R(0, 4 + i * 5, 16, 1, '#f4d090'); R(0, 7 + i * 5, 16, 1, '#9a7038'); } for (const x of [1, 6, 11]) { EB(x, 0, 5, 5, '#fff8ea'); P(x + 2, 0, '#e8d8c0'); } }, { coins: 1 });
  MU.corre('pandaRojo', { L: 9, H: 5, c: '#c8542a', legC: '#3a2428', tail: 'bush', tailC: '#e8a060', ear: 'round', earC: '#fff4e4', snout: 1, snoutC: '#fff4e4', head: 5, extra: (bx, by, hx, hy) => { P(hx + 2, hy + 3, '#fff4e4'); R(hx + 3, hy, 3, 1, '#fff4e4'); } });
  MU.salta('monoReal', { c: '#c89a4a', c2: '#ffe0b0', belly: 1, tail: 'long', ear: 'round', earC: '#ffc8a0', extra: (bx, by, hx, hy) => { EB(hx + 2, hy + 1, 5, 4, '#ffd8b8'); P(hx + 4, hy + 2, IK); R(hx, hy - 1, 6, 1, GOLD); P(hx + 3, hy - 2, '#e8453a'); } });
  MU.calle(11, { low: ['taichi', 'dimsum'], move: ['pandaRojo'] });
  MU.ruta(11, { hz: { gatoCallejero: 'monoReal', rata: 'pandaRojo' } });

  /* ---- Moscú ---- */
  MU.vivo[12] = (x, by) => { g.globalAlpha = .85; fuegos([[120, 126, '#ff6a8a'], [250, 144, '#7ad0ff'], [380, 122, '#ffd23a']], by, x); g.globalAlpha = 1; };
  hz('osoBalalaica', { f: () => [0, 1].map(k => S([24, 2], [27, 3], (w, h) => { const c = '#8a5a3a'; EB(4, 9, 16, 17, c); EB(7, 13, 10, 11, '#b8845a'); EB(5, 0, 14, 13, c); for (const x of [4, 16]) EB(x, -1, 5, 5, c); EB(9, 6, 8, 6, '#d8b088'); EB(11, 6, 4, 3, IK); P(8, 5, IK); P(15, 5, IK); R(4, -2, 16, 3, '#c8303a'); R(6, -3, 12, 2, '#5a4a52'); R(5, h - 3, 5, 3, dk(c, .2)); R(14, h - 3, 5, 3, dk(c, .2)); PG([[6, 21], [15, 21], [11, 13]], '#ffb347'); L(12, 15, 22, 8, '#6a4028', 1); P(11, 18, IK); L(17, 13, 13 + k * 2, 18 + k, c, 3); })), b: 'st', k: 0, s: 0, solid: 1, top: 28, tx: [-9, 9], hb: [14, 18], fps: 4 });
  st1('samovar', 14, 20, () => { EB(1, 5, 12, 11, GOLD); R(3, 4, 8, 2, '#c8902a'); EB(4, 0, 6, 5, '#fff4d8'); P(6, 2, '#e8455a'); R(3, 16, 8, 2, '#c8902a'); R(1, 18, 12, 2, '#a8702a'); R(-1, 7, 2, 4, '#c8902a'); R(13, 7, 2, 4, '#c8902a'); R(6, 12, 3, 2, IK); R(3, 7, 2, 5, '#fff0a0'); }, { k: 'launch' });
  MU.salta('perroMetro', { c: '#c8a070', c2: '#fff4d8', tail: 'up', ear: 'flop', earC: '#8a6a42', snout: 2, snoutC: '#fff4d8', leg: 4, extra: (bx, by, hx, hy) => R(hx - 2, hy + 4, 4, 2, '#3f8ad0') });
  MU.corre('ratonUshanka', { c: '#9a94a8', tail: 'long', ear: 'none', extra: (bx, by, hx, hy) => { EB(hx - 1, hy - 3, 7, 4, '#6a4a38'); R(hx - 1, hy, 2, 3, '#6a4a38'); P(hx + 2, hy - 2, '#e8453a'); } });
  MU.calle(12, { low: ['samovar'], veh: ['osoBalalaica'] });
  MU.ruta(12, { hz: { gatoCallejero: 'perroMetro', rata: 'ratonUshanka' }, cajas: ['caja', 'samovar', 'matrioska'] });

  /* ---- Córdoba ---- */
  // parapente lejano: bien chico, sin contorno y con los colores apagados por la distancia; s = 1 o .7, el más lejano (k = 0 o 1, patea)
  MU.parapente = (px, y, c, k = 0, s = 1) => g.drawImage(cache('parapente' + c + k + s, () => draw(15, 13, () => {
    const a = s < 1 ? 4 : 6, h = s < 1 ? 6 : 8, lej = q => mix(q, '#c8b4c4', s < 1 ? .45 : .28);
    for (const q of [-1, 1]) L(7 + q * (a - 1), 3, 7, h, '#ffffff70');
    for (let q = -a; q <= a; q++) { const v = rd(q * q / (a * 2.6)), f = lej(fl((q + a) / 2.5) % 2 ? '#fff4d8' : c); R(7 + q, v, 1, 2, f); P(7 + q, v + 1, dk(f, .16)); }
    P(7, h, lej('#d8453a')); R(7, h + 1, 1, 2, lej('#3a4a7a')); P(8, h + 2 + k % 2 * (s < 1 ? 0 : 1), lej('#3a4a7a')); if (s === 1) R(6, h + 1, 1, 2, lej('#3a2448'));
  })), rd(px - 7), rd(y));
  MU.vivo[13] = (x, by) => [[70, 104, '#ff5a7a', 1], [128, 114, '#ffd23a', .7], [210, 110, '#5ad0ff', 1], [292, 102, '#ff5a7a', .7], [350, 112, '#ffd23a', 1]].forEach(([dx, h, c, s], i) => MU.parapente(x + dx + sin(t * .18 + i * 2) * 20 * s, by - h + sin(t * .35 + i) * 4 * s, c, fl(t * 1.2 + i) % 2, s)); // los parapentes de Cuchi Corral, en La Cumbre
  MU.gente('estudiante', { top: '#5a3a7a', bot: '#3a4a7a', hair: '#6a3a28', longHair: 1, skin: SKINS[0] }, () => { R(1, 12, 4, 9, '#3fae8a'); R(1, 12, 4, 2, '#6ad0b0'); R(12, 14, 5, 6, '#e8455a'); R(12, 14, 5, 1, '#fff'); R(13, 13, 5, 1, '#ffd23a'); }, { b: 'wk', v: 30, fps: 7 });
  carro('choripan', '#c8442a', '#fff', () => { R(13, -8, 1, 13, '#8a8298'); PG([[1, -3], [14, -9], [27, -3]], '#6ab8f0'); PG([[9, -4], [14, -9], [19, -4]], '#fff'); for (let i = 0; i < 3; i++) { EB(2 + i * 8, 2, 8, 5, '#e8b060'); R(3 + i * 8, 3, 6, 2, '#a83a2a'); } txt('CHORI', 14, 9, '#fff', 1, .5); });
  MU.salta('lagartijaCba', { L: 10, H: 3, leg: 2, neck: 0, head: 4, c: '#5ab84a', c2: '#ffe06a', spots: 1, tail: 'long', ear: 'none', extra: (bx, by) => L(bx, by + 1, bx - 5, by + 3, '#5ab84a', 2) }, { hb: [13, 6] });
  MU.calle(13, { move: ['estudiante'], veh: ['choripan'] });
  MU.ruta(13, { hz: { gatoCallejero: 'lagartijaCba', rata: 'cuis' } });
  Object.assign(MU, { st1, carro, fuegos, globo, chispa });
}
