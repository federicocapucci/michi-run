'use strict';
/* ============ Mejoras por ciudad, segunda tanda: Miami, Madrid, Barcelona, Toronto, Ámsterdam, Tokio, La Habana, Dallas, Berlín y Seúl ============ */
{
  const IK = '#2b2440', { st1, carro, globo, chispa } = MU;
  // algo que cruza el cielo: v = velocidad, dir = -1 hacia la izquierda
  const cruza = (v, ancho, off, dir = 1) => { const u = (t * v + off) % (W + ancho * 2) - ancho; return rd(dir > 0 ? u : W - u); };

  /* ---- Miami ---- */
  MU.vivo[15] = (x, by) => { const px = cruza(13, 110, 0, -1), y = by - 142 + rd(sin(t) * 2); R(px, y, 14, 4, '#e8455a'); R(px + 3, y - 3, 7, 2, '#fff'); R(px + 13, y - 3, 2, 4, '#e8455a'); R(px - 1, y - 1, 1, 6, '#ffffff90'); L(px + 15, y + 2, px + 24, y + 2, '#fff'); R(px + 24, y - 3, 66, 10, '#fff8ea'); R(px + 24, y - 3, 66, 1, '#ff8fb0'); txt('MIAMI MIAU', px + 57, y, '#e8457a', 1, .5); }; // avioneta con cartel
  MU.corre('iguana', { L: 11, H: 4, leg: 2, head: 4, c: '#5ab84a', c2: '#ffd23a', spots: 1, tail: 'long', ear: 'none', extra: (bx, by) => { L(bx, by + 1, bx - 5, by + 4, '#5ab84a', 2); for (let i = 0; i < 6; i++) P(bx + i * 2, by - 1, '#ff8a3a'); } }, { v: 30, hb: [15, 6] });
  MU.gente('salvavidas', { top: '#e8453a', bot: '#e8453a', hair: '#ffe08a', skin: SKINS[2] }, () => { R(4, 14, 8, 1, '#fff'); R(7, 12, 1, 5, '#fff'); EB(12, 10, 6, 14, '#ff8a3a'); R(12, 14, 6, 2, '#fff'); R(6, 9, 7, 1, IK); });
  carro('helados', '#ff9ac0', '#fff', () => { R(13, -8, 1, 13, '#fff'); PG([[1, -3], [14, -9], [27, -3]], '#5ad0e0'); PG([[9, -4], [14, -9], [19, -4]], '#fff'); for (let i = 0; i < 4; i++) { PG([[3 + i * 6, 3], [8 + i * 6, 3], [5.5 + i * 6, 7]], '#e8b060'); EB(3 + i * 6, -1, 5, 5, ['#ff8fab', '#8fe0c0', '#ffe680', '#c8a0ff'][i]); } txt('ICE', 14, 9, '#fff', 1, .5); });
  MU.calle(15, { low: ['salvavidas'], move: ['iguana'], veh: ['helados'] });
  MU.ruta(15, { hz: { gatoCallejero: 'iguana', rata: 'cangrejo' } });

  /* ---- Madrid ---- */
  MU.vivo[17] = (x, by) => { for (let i = 0; i < 16; i++) { const u = cruza(20 + i % 4 * 4, 20, i * 37, i % 2 ? 1 : -1), y = by - 108 - (i * 17) % 46 + sin(t * 2 + i) * 6; L(u - 2, y - 1, u, y, IK); L(u, y, u + 2, y - 1, IK); } }; // vencejos
  MU.gente('barquillero', { top: '#fff4d8', bot: '#2b2440', hat: ['cap', '#5a5270'], stache: 1, skin: SKINS[0] }, () => { R(4, 11, 8, 2, '#c8303a'); EB(12, 13, 7, 11, '#c8303a'); R(12, 15, 7, 1, GOLD); R(12, 21, 7, 1, GOLD); EB(12, 11, 7, 4, '#e8b04a'); });
  st1('churros', 13, 17, () => { PG([[1, 7], [12, 7], [10, 17], [3, 17]], '#fff4d8'); R(3, 10, 7, 2, '#e8453a'); for (const [x, y] of [[2, 1], [5, 0], [8, 2]]) { R(x, y, 3, 8, '#d8902a'); R(x, y, 1, 8, '#f4c070'); } }, { coins: 1 });
  MU.salta('gatoChulapo', { c: '#8a8aa8', tail: 'up', ear: 'none', head: 6, extra: (bx, by, hx, hy) => { EB(hx - 1, hy - 2, 9, 4, '#3a3a52'); R(hx + 5, hy, 4, 1, '#2b2440'); R(hx - 1, hy + 5, 4, 2, '#e8453a'); P(hx + 5, hy + 2, '#ffe94d'); } });
  MU.corre('erizoRetiro', { L: 8, H: 5, leg: 1, head: 3, c: '#8a6a4a', tail: 'none', ear: 'none', snout: 2, snoutC: '#e8c8a0', extra: (bx, by) => { for (let i = 0; i < 7; i++) L(bx + 1 + i, by + 2, bx - 1 + i, by - 1, i % 2 ? '#5a4030' : '#c8a878'); } }, { s: 0, v: 24 });
  MU.calle(17, { low: ['barquillero', 'churros'], move: ['erizoRetiro'] });
  MU.ruta(17, { hz: { gatoCallejero: 'gatoChulapo', rata: 'erizoRetiro' } });

  /* ---- Barcelona ---- */
  MU.vivo[18] = (x, by) => { const y0 = by - 120; L(x - 20, y0 - 18, x + W + 280, y0 + 26, '#2b244090'); for (let i = 0; i < 3; i++) { const u = (t * 9 + i * 190) % (W + 300), px = x - 20 + u, y = y0 - 18 + u * 44 / (W + 300); L(px, y, px, y + 5, IK); R(px - 7, y + 5, 15, 10, '#e8453a'); R(px - 7, y + 5, 15, 2, '#ff8a7a'); R(px - 5, y + 8, 5, 4, '#bfe6ff'); R(px + 1, y + 8, 5, 4, '#bfe6ff'); } }; // teleférico del puerto
  MU.gente('castellers', { top: '#8a2a5a', bot: '#ffffff', hair: IK, skin: SKINS[1] }, k => { R(4, 16, 8, 3, IK); R(5, -3, 6, 9, '#8a2a5a'); L(5, 0, 2, -3 - k, '#8a2a5a', 2); L(10, 0, 13, -3 - k, '#8a2a5a', 2); EB(5, -4, 6, 6, SKINS[0]); R(5, -4, 6, 2, '#e8453a'); P(9, -2, IK); });
  MU.rueda('trencadis', 7, (u, v) => ['#3f8ad0', '#ffd23a', '#3fae6a', '#ff8a3a', '#fff4d8', '#b84ad0'][abs((fl((u + 9) / 3) * 5 + fl((v + 9) / 3) * 7)) % 6], { bh: 10 });
  MU.salta('dracMini', { L: 10, H: 4, leg: 2, neck: 0, head: 5, c: '#3fae9a', c2: '#ffd23a', spots: 1, tail: 'long', ear: 'none', extra: (bx, by, hx, hy) => { L(bx, by + 1, bx - 5, by - 1, '#3f8ad0', 2); for (let i = 0; i < 5; i++) P(bx + 1 + i * 2, by, ['#e8455a', '#fff4d8', '#ff8a3a'][i % 3]); } }, { hb: [14, 7] });
  MU.corre('ratoliBCN', { c: '#b0a8b8', tail: 'long', ear: 'round', earC: '#ffc0d0', extra: (bx, by) => { R(bx, by - 2, 7, 3, '#ffd23a'); R(bx, by - 1, 7, 1, '#e8453a'); } });
  MU.calle(18, { low: ['castellers'], move: ['trencadis'] });
  MU.ruta(18, { hz: { gatoCallejero: 'dracMini', rata: 'ratoliBCN' }, cajas: ['maceta', 'caja', 'cajaVino'].filter(k => HZ[k]) });

  /* ---- Toronto ---- */
  MU.vivo[19] = (x, by, n) => { for (let i = 0; i < 9; i++) { const q = i - 4, px = cruza(10, 40, 60) - abs(q) * 5, y = by - 134 + q * 4 + sin(t * 4 + i) * 1.5; L(px - 3, y - (fl(t * 4 + i) % 2) * 2, px, y, IK); L(px, y, px + 3, y - (fl(t * 4 + i) % 2) * 2, IK); } if (n > .3) for (let k = 0; k < 3; k++) for (let i = 0; i < 40; i++) { g.globalAlpha = n * .22; R(x + i * 14, by - 126 - k * 11 + sin(i * .4 + t * .5 + k) * 7, 14, 12, ['#5affb0', '#5ad0ff', '#b06aff'][k]); } g.globalAlpha = 1; }; // gansos en V y, de noche, aurora
  hz('alce', { f: () => mkQuad({ L: 18, H: 9, leg: 8, neck: 3, head: 6, c: '#7a5238', legC: '#b89a7c', cruz: 1, barba: 1, tail: 'short', ear: 'lado', snout: 3, hocico: 1, snoutC: '#946a4c', nose: '#4a3024', horn: 5, antler: 'palma', hornC: '#e8d0a0', extra: (bx, by, hx, hy) => { TL([[hx - 3, hy + 5], [hx + 1, hy + 7]], '#c8303a', 3); R(hx - 4, hy + 8, 2, 4, '#c8303a'); R(hx - 4, hy + 11, 2, 1, '#fff4d8'); } }), b: 'vh', v: -13, solid: 1, top: 19, tx: [-10, 4], anim: 1, face: 1 }); // el alce, con su bufanda
  MU.corre('castor', { L: 10, H: 6, leg: 2, head: 5, c: '#8a5a38', tail: 'none', ear: 'round', earC: '#6a4028', snout: 1, extra: (bx, by, hx, hy) => { EB(bx - 6, by + 3, 8, 4, '#4a3028'); R(hx + 5, hy + 4, 2, 2, '#fff'); } }, { v: 24, hb: [14, 8] });
  MU.gente('montado', { top: '#d02a2a', bot: '#2b2440', hat: ['cap', '#c89a5a'], skin: SKINS[0] }, () => { R(1, 6, 14, 2, '#c89a5a'); EB(4, 1, 8, 6, '#c89a5a'); R(4, 17, 8, 1, '#5a3a28'); L(4, 12, 11, 17, '#5a3a28'); P(7, 13, GOLD); P(7, 15, GOLD); });
  st1('jarabe', 13, 16, () => { for (const [x, h] of [[0, 12], [6, 15]]) { R(x + 2, 16 - h, 3, 4, '#c8303a'); R(x, 19 - h, 7, h - 3, '#c8782a'); R(x + 1, 22 - h, 5, 4, '#fff4d8'); P(x + 3, 23 - h, '#e8453a'); R(x, 19 - h, 1, h - 3, '#f0b060'); } }, { coins: 1 });
  MU.calle(19, { low: ['montado', 'jarabe'], move: ['castor'], veh: ['alce'] });
  MU.ruta(19, { hz: { gatoCallejero: 'ardilla', rata: 'castor' } });

  /* ---- Ámsterdam ---- */
  MU.vivo[20] = (x, by) => { for (const [dx, s] of [[60, 1], [330, .8]]) { const cx = x + dx, cy = by - 74 * s; PG([[cx - 9 * s, by - 20], [cx - 5 * s, cy], [cx + 5 * s, cy], [cx + 9 * s, by - 20]], '#5a3a52'); PG([[cx - 6 * s, cy], [cx, cy - 8 * s], [cx + 6 * s, cy]], '#3a2a40'); R(cx - 2, cy + 12, 4, 5, '#ffd9a0'); for (let i = 0; i < 4; i++) { const a = t * .8 + dx + i * PI / 2, c = cos(a), q = sin(a), l = 25 * s; L(cx, cy, cx + c * l, cy + q * l, '#e8c8b0'); L(cx + c * 6 - q * 4, cy + q * 6 + c * 4, cx + c * l - q * 4, cy + q * l + c * 4, '#e8c8b0'); for (let r = 8; r < l; r += 5) L(cx + c * r, cy + q * r, cx + c * r - q * 4, cy + q * r + c * 4, '#e8c8b0'); } } }; // molinos que giran
  MU.gente('quesera', { dress: '#3f66c4', top: '#ffffff', hair: '#ffe08a', longHair: 1, apron: '#ffffff', skin: SKINS[4] }, () => { PG([[3, 8], [8, 1], [13, 8]], '#fff'); R(3, 7, 2, 3, '#fff'); R(12, 7, 2, 3, '#fff'); EB(11, 13, 8, 8, '#ffb82a'); EB(12, 14, 6, 6, '#ffd84a'); });
  st1('zuecosPila', 17, 12, () => { for (const [x, y, c] of [[0, 6, '#ffd23a'], [8, 6, '#ff8a3a'], [4, 0, '#5a8ae0']]) { EB(x, y, 9, 6, c); PG([[x + 6, y + 2], [x + 10, y - 1], [x + 9, y + 5]], c); EB(x + 1, y, 4, 3, '#6a4028'); P(x + 6, y + 3, '#fff'); } }, { k: 'launch' });
  MU.salta('patoCanal', { L: 8, H: 5, leg: 2, neck: 2, head: 4, c: '#c8c4d0', legC: '#ff8a3a', headC: '#2f8a5a', tail: 'short', ear: 'none', snout: 3, snoutC: '#ffc83a', nose: '#ffc83a', extra: (bx, by, hx, hy) => R(hx - 1, hy + 4, 4, 1, '#fff') });
  MU.corre('ratonZueco', { c: '#a8a0b0', legC: '#ffd23a', tail: 'long', ear: 'round', earC: '#ffc0d0', extra: (bx, by) => { R(bx, by + 5, 4, 2, '#ffd23a'); R(bx + 5, by + 5, 4, 2, '#ffd23a'); } });
  MU.calle(20, { low: ['quesera', 'zuecosPila'], move: ['patoCanal'] });
  MU.ruta(20, { hz: { gatoCallejero: 'patoCanal', rata: 'ratonZueco' } });

  /* ---- Tokio ---- */
  MU.vivo[21] = (x, by) => { const px = cruza(5, 60, 0), y = by - 138 + rd(sin(t * .8) * 3); EB(px - 26, y, 52, 18, '#3a3060'); EB(px - 24, y + 1, 48, 11, '#5a4a90'); R(px - 6, y + 17, 13, 4, '#2b2448'); PG([[px - 26, y + 9], [px - 34, y + 2], [px - 34, y + 16]], '#4a3a78'); R(px - 17, y + 5, 34, 8, '#140a2a'); txt(fl(t / 3) % 2 ? 'MIAU' : 'TOKYO', px, y + 7, fl(t * 2) % 2 ? '#ff5ac8' : '#5affff', 1, .5); for (let i = 0; i < 18; i++) if (sin(t * 4 + i * 7) > .4) P(x + (i * 53) % (W + 240), by - 30 - (i * 31) % 60, i % 2 ? '#ff5ac8' : '#5affff'); }; // dirigible con pantalla
  MU.gente('cosplay', { top: '#ff5ac8', dress: '#5a4ae0', hair: '#5affff', longHair: 1, skin: SKINS[4] }, k => { PG([[5, 6], [5, 1], [8, 5]], '#5affff'); PG([[11, 5], [13, 1], [13, 6]], '#5affff'); L(13, 14, 17, 6, '#fff'); chispa(17, 5 - k, '#ffe94d'); });
  st1('ramen', 17, 15, () => { EB(1, 4, 15, 9, '#c8303a'); R(1, 5, 15, 2, '#fff4d8'); R(5, 13, 7, 2, '#8a2028'); EB(2, 2, 13, 5, '#ffd88a'); EB(4, 2, 4, 3, '#fff'); P(6, 3, '#ffb82a'); R(9, 2, 4, 2, '#3f8a4a'); L(12, 3, 16, 0, '#8a5a3c'); }, { coins: 1 });
  MU.salta('gatoNeon', { c: '#3a3068', tail: 'up', ear: 'up', head: 6, extra: (bx, by, hx, hy) => { R(bx + 1, by + 2, 7, 1, '#5affff'); P(hx + 1, hy - 2, '#ff5ac8'); R(hx + 3, hy + 1, 4, 2, '#5affff'); R(hx - 1, hy + 5, 4, 1, '#ff5ac8'); } });
  MU.corre('roboRaton', { c: '#c9c4d6', legC: '#5a5270', tail: 'none', ear: 'round', earC: '#5affff', extra: (bx, by, hx, hy) => { L(bx, by + 1, bx - 4, by - 3, '#8a8aa0'); P(bx - 4, by - 4, '#ff5ac8'); R(bx + 2, by + 1, 4, 1, '#5affff'); P(hx + 3, hy + 1, '#ff4a5a'); } });
  MU.calle(21, { low: ['cosplay', 'ramen'], move: ['roboRaton'] });
  MU.ruta(21, { hz: { gatoCallejero: 'gatoNeon', rata: 'roboRaton' }, cajas: ['ramen', 'maneki', 'caja'] });

  /* ---- La Habana ---- */
  MU.vivo[23] = (x, by, n) => { const lx = x + rd((W + 260) * .82), ly = by - 84; R(lx - 3, ly, 7, 64, '#e8dcc8'); R(lx - 3, ly + 20, 7, 8, '#c8605a'); R(lx - 5, ly - 2, 11, 3, '#5a4a52'); R(lx - 2, ly - 8, 5, 6, '#ffe9a8'); PG([[lx - 4, ly - 8], [lx, ly - 13], [lx + 4, ly - 8]], '#c8303a'); const a = t * .7, c = cos(a); g.globalAlpha = .1 + n * .25; PG([[lx, ly - 5], [lx + c * 170, ly - 24], [lx + c * 170, ly + 12]], '#fff6d0'); g.globalAlpha = 1; }; // faro del Morro
  MU.gente('rumbera', { dress: '#ffd23a', dress2: '#e8455a', top: '#e8455a', hair: IK, hat: ['flower', '#ff5a7a'], skin: SKINS[3] }, k => { EB(1, 20, 15, 6, '#ffd23a'); for (let i = 0; i < 5; i++) EB(1 + i * 3, 22 + (i + k) % 2, 4, 4, i % 2 ? '#e8455a' : '#fff4d8'); L(12, 13, 16, k ? 7 : 10, SKINS[3], 2); });
  hz('bicitaxi', { f: () => [0, 1].map(k => S(40, [23, 2], (w, h) => { R(1, 0, 20, 3, '#3fae8a'); R(1, 0, 20, 1, '#8fe0c8'); R(2, 3, 1, 11, '#c9c4d6'); R(19, 3, 1, 11, '#c9c4d6'); R(2, 11, 18, 6, '#ff8a3a'); R(2, 11, 18, 1, '#ffc080'); for (const x of [5, 29]) { EB(x, h - 9, 9, 9, IK); EB(x + 2, h - 7, 5, 5, '#c9c4d6'); } L(18, 16, 33, 18, '#c8303a', 2); L(28, 17, 34, 9, '#c8303a'); R(33, 8, 4, 1, IK); R(25, 7, 5, 8, '#fff'); EB(25, 1, 6, 6, SKINS[3]); R(23, 2, 10, 1, '#e9c46a'); EB(25, -1, 6, 4, '#e9c46a'); L(27, 14, 29 + k * 2, 19 - k, '#3a4a7a', 2); L(29, 9, 34, 9, '#fff'); })), b: 'vh', v: -24, solid: 1, top: 23, tx: [-19, 0], hb: [34, 14], fps: 5, face: 1 });
  MU.salta('gatoMalecon', { c: '#f4ecd8', c2: '#d89a5a', spots: 1, tail: 'up', ear: 'none', head: 6, extra: (bx, by, hx, hy) => { R(hx - 2, hy, 11, 1, '#e9c46a'); EB(hx, hy - 3, 6, 4, '#e9c46a'); R(hx, hy - 1, 6, 1, '#e8453a'); } });
  MU.corre('jutia', { L: 9, H: 5, c: '#8a6a4a', c2: '#c8a878', belly: 1, tail: 'long', ear: 'round', earC: '#6a4a32', head: 5 });
  MU.calle(23, { low: ['rumbera'], move: ['jutia'], veh: ['bicitaxi'] });
  MU.ruta(23, { hz: { gatoCallejero: 'gatoMalecon', rata: 'jutia' }, cajas: ['maceta', 'caja', 'coco'] });

  /* La Habana: de cada cuatro edificios, uno está venido abajo (esquina caída, ladrillo a la vista, ventanas tapiadas, puntales y plantas)
     y otro apenas gastado, con plantas. Se dibuja encima de un edificio común; lo que se cae también deja de pisarse. */
  let turno = 0;
  const LAD = '#b8694c', LAD2 = '#8f4a3a', VD = ['#3f9a52', '#5ab86a', '#2f7a48'];
  const ladrillo = (x, y, w, h, rng) => { for (let j = 0; j < h; j++) { const a = j && j < h - 1 ? 0 : 2, l = rng.i(0, 1) + a, r = rng.i(0, 2) + a; if (w - l - r < 2) continue; R(x + l, y + j, w - l - r, 1, j % 3 === 2 ? LAD2 : LAD); if (j % 3 < 2) for (let i = l + (fl(j / 3) % 2 ? 2 : 4); i < w - r; i += 5) P(x + i, y + j, LAD2); } };
  const cuelga = (x, y, n, rng) => { for (let j = 0; j < n; j++) { P(x + (j >> 2) % 2, y + j, VD[j % 3]); if (j % 3 === 1) P(x + (rng.chance(.5) ? 2 : -1), y + j, VD[1]); } };
  const mata = (x, y, alto) => { /* yuyos: hojas sueltas de distinto alto */ for (const [i, n, k] of [[-5, 2, 2], [-3, 4, 0], [-2, 3, 2], [0, 6, 0], [1, 4, 2], [3, 5, 0], [4, 3, 2], [6, 1, 0]]) R(x + i, y - min(n + alto - 3, 8), 1, max(1, min(n + alto - 3, 8)), VD[k]); R(x - 3, y - 2, 7, 2, VD[2]); P(x - 1, y - alto - 1, VD[1]); P(x + 4, y - alto, VD[1]); };
  TH[23].levanta = (st, T, rng) => {
    const n = turno++ % 4; if (n !== 1 && n !== 3) return building(st, T, rng);
    const roto = n === 1, B = building(roto ? { ...st, tops: 0, ex: 24, pipe: 0, pots: 0, base: 'arcade' } : st, T, rng, roto ? { fl: 3 } : {}), old = g, H = B.cv.height, Y = h => H - h, w = B.w, top = B.top, nb = rd((w - 6) / 19), cx = i => 12 + i * 19;
    g = B.cv.getContext('2d');
    try {
      if (!roto) { for (let i = 0; i < 3; i++) cuelga(rng.i(4, w - 6), Y(top) + 3, rng.i(8, 18), rng); mata(rng.i(6, w - 8), Y(top), 3); ladrillo(rng.i(3, w - 18), Y(top - 7), 13, 4, rng); return B; }
      g.save(); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = .34; R(0, Y(top), w, top, '#a89c88'); g.restore(); // pintura gastada
      for (let k = 1; k < B.nf; k++) { const Lh = 30 + 28 * (k - 1); for (let q = 0; q < nb; q++) if (rng.chance(.7)) ladrillo(3 + q * 19 + rng.i(0, 6), Y(Lh + 27), rng.i(9, 16), 5, rng); }
      const izq = rng.chance(.5), cae = 20, i0 = izq ? 0 : nb - 1; // esquina caída, en escalones
      for (let k = 1; k < B.nf; k++) for (let i = 0; i < nb; i++) { // ventanas: tapiadas o vacías
        if (!rng.chance(.55) || (k === B.nf - 1 && i === i0)) continue; const x = cx(i), y = Y(30 + 28 * (k - 1) + 21);
        R(x - 5, y, 11, 12, '#2f2a3a'); if (rng.chance(.6)) { L(x - 5, y + 2, x + 5, y + 5, '#a8845c', 2); L(x - 5, y + 9, x + 5, y + 6, '#8a6a48', 2); } else { EB(x - 4, y + 7, 9, 5, VD[2]); EB(x - 2, y + 5, 5, 5, VD[0]); }
        B.wins = B.wins.filter(q => q.x !== x || q.k !== k);
      }
      B.wins = B.wins.filter(q => q.k !== B.nf - 1 || q.x !== cx(i0));
      for (let j = 0; j < 17; j++) { const l = cae - fl(j / 3) * 3 - (j % 3 === 2 ? 1 : 0), x = izq ? 0 : w - l; g.clearRect(x, Y(top) + j, l, 1); R(izq ? l : w - l - 2, Y(top) + j, 2, 1, j % 3 ? LAD : LAD2); }
      g.clearRect(izq ? 0 : w - cae, 0, cae, Y(top)); ladrillo(izq ? 1 : w - 12, Y(top) + 17, 11, 3, rng);
      B.viga = top - 20; /* lo que cuelgue de la pared, debajo de lo caído */
      const bx = izq ? 5 : w - 6; mata(bx, Y(top) + 18, 5); mata(izq ? cae + 9 : w - cae - 10, Y(top), 4);
      for (let i = 0; i < 4; i++) cuelga(izq ? rng.i(cae + 2, w - 5) : rng.i(4, w - cae - 4), Y(top) + 3, rng.i(9, 22), rng);
      cuelga(rng.i(6, w - 8), Y(57), rng.i(6, 12), rng);
      if (!B.trade) for (let i = 0; i < nb; i++) { const x = cx(i); R(x - 1, Y(25), 2, 25, '#a8845c'); R(x + 1, Y(25), 1, 25, '#7a5a3c'); R(x - 5, Y(26), 11, 2, '#a8845c'); } // puntales
      for (const p of B.plats) if (p.k === 'roof') { if (izq) p.x0 += cae; else p.x1 -= cae; }
    } finally { g = old; }
    return B;
  };

  /* Las azoteas de La Habana, igual que la calle: de cada tres edificios, uno cuidado, uno gastado y uno venido abajo.
     Es solo dibujo: el borde de arriba, por donde se corre, queda entero. */
  ROOF_ST.habana.extra = c => {
    const { w, hh, wc, tr, x0, y0, pitch, fh, n, rb } = c, r = RNG(rb.seed * 37 + 11), grado = rb.seed % 3; if (!grado) return;
    const roto = grado === 2, techo = c.climb ? 10 : 13, xs = i => x0 + i * pitch, desde = c.climb ? fl(c.climb.cw / pitch) + 1 : 0;
    const parche = (x, y, a, h) => { for (let j = 0; j < h; j++) { const m = min(j, h - 1 - j), q = max(0, 3 - m) + r.i(0, 1), k = max(0, 3 - m) + r.i(0, 1), l = a - q - k; if (l < 3) continue; R(x + q - 1, y + j, l + 2, 1, lt(wc, .3)); R(x + q, y + j, l, 1, j % 4 === 3 ? LAD2 : LAD); if (j % 4 < 3) for (let i = q + (fl(j / 4) % 2 ? 3 : 6); i < a - k; i += 7) P(x + i, y + j, LAD2); } };
    g.save(); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = roto ? .26 : .1; R(0, techo + 2, w, hh, '#a89c88'); g.restore(); // pintura gastada
    for (let x = r.i(4, 14); x < w - 5; x += r.i(9, 26)) R(x, techo + 2, 1, r.i(5, roto ? 26 : 14), dk(wc, .16)); // chorreado de la lluvia
    for (let f = 0; y0 + f * fh < hh - 12; f++) for (let i = desde; i < n; i++) {
      const x = xs(i), y = y0 + f * fh;
      if (r.chance(roto ? .4 : .14)) parche(x - 6 + r.i(-5, 5), y + 26, r.i(18, 30), r.i(7, 10));
      if (!roto || !r.chance(.38)) continue; // ventanas tapiadas, o vacías y con plantas
      R(x - 1, y - 2, 18, 25, dk(tr, .22)); R(x + 1, y, 14, 22, '#2f2a3a');
      if (r.chance(.6)) { L(x - 1, y + 4, x + 16, y + 7, '#a8845c', 3); L(x - 1, y + 14, x + 16, y + 11, '#8a6a48', 3); L(x, y + 19, x + 15, y + 19, '#a8845c', 2); }
      else { EB(x + 1, y + 14, 9, 9, VD[2]); EB(x + 6, y + 12, 9, 10, VD[0]); EB(x + 4, y + 10, 5, 6, VD[1]); cuelga(x + 3, y + 21, r.i(5, 11), r); }
    }
    if (roto && !c.climb) for (let x = r.i(18, 60); x < w - 30; x += r.i(70, 130)) { // baranda rota: faltan columnitas y asoma el ladrillo
      const a = 4 * r.i(3, 6); R(x, 3, a, 7, dk(wc, .42)); for (let q = 1; q < a; q += 4) { const v = r.i(0, 3); if (v) R(x + q, 10 - v, 2, v, tr); } R(x + 2, 11, a - 6, 2, LAD); R(x + 4, 12, a - 11, 1, LAD2);
      let gx = x + fl(a / 2), gy = 15; for (let q = 0; q < 6 && gy < y0 + 20; q++) { const nx = gx + r.i(-4, 4), ny = gy + r.i(3, 5); L(gx, gy, nx, ny, dk(wc, .45)); gx = nx; gy = ny; } // grieta
    }
    for (let k = fl(w / (roto ? 38 : 80)); k > 0; k--) { const x = r.i(4, w - 8); cuelga(x, techo, r.i(8, roto ? 26 : 14), r); if (roto) { cuelga(x + 3, techo, r.i(5, 15), r); EB(x - 3, techo - 4, 9, 6, VD[2]); EB(x - 1, techo - 5, 6, 5, VD[0]); } }
  };
  // yuyos que crecen en las juntas del piso de la azotea: bajitos y apagados, para que no parezcan obstáculos
  const te0 = terrace280;
  terrace280 = function (camX, cy) {
    if (z === 23) for (const s of terr) if (s.rb && s.rb.seed % 3) { const y = GY + cy - s.h, r = RNG(s.rb.seed * 13); for (let x = s.x0 + 70 + r.i(0, 40); x < s.x1 - 14; x += r.i(60, 130) / (s.rb.seed % 3)) { const a = rd(x - camX); if (a > -8 && a < W + 8) for (const [i, n, k] of [[-3, 2, 2], [-2, 3, 0], [0, 5, 2], [1, 3, 0], [3, 4, 2], [4, 2, 0]]) R(a + i, y - n, 1, n, mix(VD[k], T.sky[2] || T.sky[1], .3)); } }
    te0(camX, cy);
  };

  /* ---- Dallas ---- */
  MU.vivo[31] = (x, by) => { for (const dx of [40, 300, 420]) { const px = x + dx, a = sin(t * 1.3 + dx) * .32; L(px - 6, by - 18, px, by - 44, '#3a2448', 2); L(px + 6, by - 18, px, by - 44, '#3a2448', 2); const c = cos(a) * 17, q = sin(a) * 17; L(px - c, by - 44 - q, px + c, by - 44 + q, '#3a2448', 3); EB(px + c - 3, by - 47 + q, 7, 9, '#3a2448'); L(px + c, by - 40 + q, px + c, by - 20, '#3a2448'); R(px - c - 3, by - 45 - q, 6, 6, '#5a3460'); } }; // bombas de petróleo
  MU.gente('vaquero', { top: '#c8303a', top2: '#8a2028', bot: '#3a5a9a', hat: ['cap', '#a8703a'], skin: SKINS[0], stache: 1 }, k => { R(1, 6, 14, 2, '#a8703a'); EB(4, 1, 8, 6, '#a8703a'); R(4, 5, 8, 1, '#5a3a20'); R(4, 17, 8, 1, '#8a5a30'); P(7, 17, GOLD); EB(9, -3 + k, 12, 4, '#e8c888'); L(12, 13, 14, 1, '#e8c888'); });
  carro('bbq', '#3a3048', '#c9c4d6', () => { EB(1, -2, 24, 14, '#4a4058'); R(1, 5, 24, 3, '#4a4058'); R(3, 2, 20, 2, '#ff7a2a'); for (let i = 0; i < 4; i++) R(4 + i * 5, 1, 4, 2, '#a84a2a'); R(19, -9, 4, 9, '#5a5070'); txt('BBQ', 13, 9, '#ffd23a', 1, .5); });
  MU.salta('coyote', { L: 10, leg: 4, c: '#c89a6a', c2: '#fff0d8', belly: 1, tail: 'bush', tailC: '#a87848', ear: 'long', snout: 3, snoutC: '#e8c8a0', extra: (bx, by, hx, hy) => R(hx - 2, hy + 4, 4, 2, '#e8453a') });
  MU.calle(31, { low: ['vaquero'], veh: ['bbq'] });
  MU.ruta(31, { hz: { gatoCallejero: 'coyote', rata: 'armadillo' } });

  /* ---- Berlín ---- */
  MU.vivo[32] = (x, by) => { const px = x + 330 + rd(sin(t * .4) * 5), y = by - 132 + rd(sin(t * .7) * 3); L(px, y + 26, x + 326, by - 10, '#5a6480'); globo(px, y, '#fff4d8', '#5a9ae0', 1.1); }; // el globo turístico, atado a tierra
  MU.gente('punk', { top: '#2b2440', bot: '#c8303a', hair: '#7dff6a', skin: SKINS[4], shoe: IK }, k => { for (let i = 0; i < 6; i++) R(5 + i, -3 + abs(i - 2), 1, 9 - abs(i - 2), i % 2 ? '#7dff6a' : '#4ad04a'); P(5, 14, '#c9c4d6'); P(9, 13, '#c9c4d6'); P(7, 16, '#c9c4d6'); R(12, 12, 6, 7, '#5a5270'); EB(13, 13 + k, 4, 4, IK); R(12, 12, 6, 1, '#8a8298'); });
  st1('currywurst', 17, 9, () => { PG([[0, 4], [17, 4], [14, 9], [3, 9]], '#fff4d8'); for (let i = 0; i < 4; i++) { EB(1 + i * 4, 0, 5, 5, '#c8642a'); R(2 + i * 4, 1, 3, 2, '#e8453a'); } P(6, 1, '#ffd23a'); R(14, 0, 1, 5, '#e9c46a'); }, { coins: 1 });
  MU.salta('zorroBerlin', { c: '#e8782a', c2: '#fff4e4', belly: 1, tail: 'bush', tailC: '#ffb06a', ear: 'up', snout: 2, snoutC: '#fff4e4', extra: (bx, by, hx, hy) => { R(hx - 1, hy - 1, 7, 1, IK); EB(hx - 1, hy + 1, 3, 4, IK); } });
  MU.corre('dachshund', { L: 14, H: 4, leg: 1, head: 5, c: '#8a4a28', c2: '#c87a48', tail: 'up', ear: 'flop', earC: '#5a2e18', snout: 2, snoutC: '#c87a48', extra: (bx, by) => R(bx + 3, by, 8, 2, '#3f8ad0') }, { v: 30, hb: [17, 6] });
  MU.calle(32, { low: ['punk', 'currywurst'], move: ['dachshund'] });
  MU.ruta(32, { hz: { gatoCallejero: 'zorroBerlin', rata: 'dachshund' } });

  /* ---- Seúl ---- */
  MU.vivo[33] = (x, by) => { const n = 26, f = (t * .12) % 3, cx = W * .5; for (let i = 0; i < n; i++) { const a = i / n * 6.283; let px, py; if (f < 1) { px = cos(a) * 26; py = sin(a) * 18; } else if (f < 2) { const s = sin(a) ** 3, q = 13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a); px = s * 24; py = -q * 1.4; } else { px = (i % 13 - 6) * 5; py = i < 13 ? -6 : 6; } chispa(cx + px + sin(t + i) * 1.2, by - 130 + py, f < 1 ? '#5affff' : f < 2 ? '#ff5aa0' : '#ffe94d'); } }; // espectáculo de drones
  MU.gente('hanbok', { dress: '#ff8fb8', dress2: '#ffe94d', top: '#5ad0c0', hair: IK, hat: ['bun', IK], skin: SKINS[4] }, () => { PG([[5, 13], [1, 27], [15, 27], [11, 13]], '#ff8fb8'); R(2, 25, 12, 1, '#ffe94d'); R(7, 12, 2, 8, '#e8455a'); R(11, 13, 3, 3, '#5ad0c0'); });
  st1('kimchi', 15, 16, () => { EB(0, 3, 15, 13, '#7a4a30'); R(3, 1, 9, 4, '#5a3420'); R(2, 0, 11, 2, '#8a5a3c'); R(3, 8, 9, 5, '#fff4d8'); R(4, 9, 7, 3, '#e8453a'); P(2, 7, '#a87850'); }, { coins: 1 });
  MU.salta('tigreSeul', { L: 10, H: 6, c: '#ff9a3a', c2: IK, stripes: 1, tail: 'up', ear: 'round', earC: '#fff4e4', head: 6, extra: (bx, by, hx, hy) => { EB(hx + 3, hy + 2, 5, 4, '#fff4e4'); P(hx + 6, hy + 3, '#ff8fab'); R(hx + 1, hy - 1, 5, 1, IK); R(hx + 2, hy - 3, 3, 2, IK); } });
  MU.corre('jindo', { L: 9, H: 5, leg: 3, c: '#fff4e4', tail: 'up', ear: 'up', snout: 2, snoutC: '#fff4e4', head: 5, extra: (bx, by) => { R(bx + 2, by + 1, 6, 3, '#5aa0ff'); } });
  MU.calle(33, { low: ['hanbok', 'kimchi'], move: ['jindo'] });
  MU.ruta(33, { hz: { gatoCallejero: 'tigreSeul', rata: 'jindo' } });
  MU.cruza = cruza;
}
