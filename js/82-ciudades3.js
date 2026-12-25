'use strict';
/* ============ Mejoras por ciudad, tercera tanda: Bangkok, Auckland, Florencia, Londres, Hawái, Los Ángeles, Mumbai, Atenas, Venecia, Estambul, Dubái y Tallin ============ */
{
  const IK = '#2b2440', { st1, fuegos, globo, chispa, cruza } = MU;

  /* ---- Bangkok ---- */
  MU.vivo[34] = (x, by) => { for (let i = 0; i < 14; i++) { const u = (t * (4 + i % 3) + i * 29) % 160, px = x + 10 + (i * 43) % (W + 230) + sin(t * .5 + i) * 7, y = by - 36 - u; g.globalAlpha = clamp((160 - u) / 40, 0, 1); EB(px - 4, y - 3, 12, 13, '#ffd97830'); R(px, y, 5, 6, '#ffd98a'); R(px, y + 4, 5, 2, '#ff9a3a'); } g.globalAlpha = 1; }; // faroles al cielo
  MU.gente('monje', { dress: '#ff8a2a', top: '#ff8a2a', hair: SKINS[1], skin: SKINS[1] }, k => { L(4, 12, 11, 18, '#d8641a', 2); EB(11, 14 - k, 6, 5, '#5a3a28'); R(11, 14 - k, 6, 1, '#c8a070'); });
  st1('mangos', 17, 12, () => { R(0, 6, 17, 6, '#a8703a'); R(0, 6, 17, 1, '#d8a060'); for (const [x, y] of [[1, 2], [6, 0], [11, 2]]) { EB(x, y, 6, 6, '#ffb82a'); EB(x, y, 4, 3, '#ffe06a'); P(x + 3, y, '#3f8a4a'); } }, { coins: 1 });
  MU.corre('varano', { L: 13, H: 4, leg: 2, head: 4, c: '#6a7a4a', c2: '#d8d08a', spots: 1, tail: 'long', ear: 'none', snout: 2, extra: (bx, by) => L(bx, by + 1, bx - 5, by + 4, '#6a7a4a', 2) }, { v: 24, hb: [17, 6] });
  MU.calle(34, { low: ['monje', 'mangos'], move: ['varano'] });
  MU.ruta(34, { hz: { gatoCallejero: 'mono', rata: 'varano' } });

  /* ---- Auckland ---- */
  MU.vivo[35] = (x, by) => { const px = cruza(7, 60, 90), y = by - 134; PG([[px - 13, y - 2], [px + 13, y - 2], [px, y - 9]], '#ff8a3a'); L(px - 13, y - 2, px, y + 8, '#ffffffb0'); L(px + 13, y - 2, px, y + 8, '#ffffffb0'); R(px - 1, y + 7, 3, 4, IK); for (const [dx, c] of [[60, '#fff'], [170, '#ffd23a'], [300, '#fff']]) { const q = x + dx + sin(t * .3 + dx) * 12, b = by - 18; PG([[q, b - 22], [q, b - 3], [q + 13, b - 3]], c); PG([[q - 2, b - 18], [q - 2, b - 3], [q - 9, b - 3]], '#e8455a'); R(q - 9, b - 2, 22, 3, '#fff'); } }; // ala delta y veleros
  MU.gente('haka', { top: SKINS[2], bot: '#2b2440', hair: IK, skin: SKINS[2] }, k => { R(4, 16, 8, 5, '#3a3040'); for (let i = 4; i < 12; i += 2) R(i, 18, 1, 4, '#e8d8b0'); L(4, 13, -1, k ? 8 : 15, SKINS[2], 2); L(12, 13, 17, k ? 15 : 8, SKINS[2], 2); P(9, 12, IK); P(11, 13, IK); L(5, 13, 7, 15, IK); });
  st1('kiwis', 16, 13, () => { R(0, 7, 16, 6, '#b8854a'); R(0, 7, 16, 1, '#e0b070'); for (const [x, y, q] of [[0, 3, 0], [5, 0, 1], [10, 3, 0]]) { EB(x, y, 6, 6, '#8a6a3a'); if (q) { EB(x + 1, y + 1, 4, 4, '#8fd04a'); P(x + 3, y + 3, '#fff'); } } });
  MU.salta('keaLoro', { L: 8, H: 5, leg: 2, neck: 1, head: 4, c: '#5a8a4a', c2: '#ff8a3a', tail: 'short', ear: 'none', snout: 2, snoutC: '#4a4458', extra: (bx, by) => { EB(bx + 1, by, 6, 3, '#4a7a3a'); R(bx + 3, by + 3, 4, 1, '#ff8a3a'); } });
  MU.calle(35, { low: ['haka', 'kiwis'], move: ['keaLoro'] });
  MU.ruta(35, { hz: { gatoCallejero: 'keaLoro', rata: 'kiwi' } });

  /* ---- Florencia ---- */
  MU.vivo[36] = (x, by) => { const px = cruza(8, 50, 30), y = by - 130 + rd(sin(t) * 3), k = sin(t * 5) * 4; PG([[px, y], [px - 20, y - 4 + k], [px - 13, y + 5]], '#e8c890'); PG([[px, y], [px + 20, y - 4 + k], [px + 13, y + 5]], '#e8c890'); for (const d of [-1, 1]) { L(px, y, px + d * 20, y - 4 + k, '#8a5a30'); L(px, y, px + d * 13, y + 5, '#8a5a30'); } R(px - 8, y + 1, 16, 2, '#8a5a30'); R(px - 1, y + 2, 3, 5, '#c8303a'); PG([[px - 12, y + 2], [px - 18, y - 1], [px - 18, y + 5]], '#e8c890'); }; // la máquina voladora de Leonardo
  MU.gente('pintora', { dress: '#8a3a5a', top: '#8a3a5a', hair: '#a8502a', longHair: 1, hat: ['beret', '#2b2440'], skin: SKINS[0] }, k => { EB(11, 14, 8, 6, '#c89a5a'); P(13, 15, '#e8453a'); P(15, 15, '#ffd23a'); P(16, 17, '#3f8ad0'); L(3, 14, -1, 8 + k * 2, '#8a5a3c'); P(-1, 7 + k * 2, '#e8453a'); });
  st1('gelatoPila', 12, 20, () => { PG([[1, 10], [11, 10], [6, 20]], '#e8b060'); L(3, 12, 6, 18, '#c8883a'); L(9, 12, 6, 18, '#c8883a'); EB(0, 5, 12, 7, '#ff8fab'); EB(1, 2, 10, 6, '#fff4d8'); EB(2, 0, 8, 5, '#8fd8a0'); P(6, 0, '#e8453a'); }, { coins: 1 });
  MU.salta('gatoMedici', { c: '#d8d0e0', tail: 'up', ear: 'up', head: 6, extra: (bx, by, hx, hy) => { R(bx + 1, by, 7, 3, '#8a2a4a'); P(bx + 3, by + 1, GOLD); P(bx + 6, by + 1, GOLD); R(hx, hy - 1, 6, 1, GOLD); } });
  MU.calle(36, { low: ['pintora', 'gelatoPila'] });
  MU.ruta(36, { hz: { gatoCallejero: 'gatoMedici', rata: 'ratonQueso' } });

  /* ---- Londres ---- */
  const paraguas = (c, k) => cache('paraguas' + c + k, () => S([19, 3], [21, 1], () => { // k = inclinación, de -2 a 2
    const b = draw(19, 21, () => {
      EB(0, 2, 19, 18, (i, j) => j > 8 ? null : abs(i - 9) < 3 ? lt(c, .35) : i < 3 || i > 15 ? dk(c, .22) : i < 9 ? lt(c, .12) : c); // tela, por gajos
      for (const x of [1, 7, 13]) { g.clearRect(x, 10, 5, 1); g.clearRect(x + 1, 9, 3, 1); } // borde ondulado
      R(9, 0, 1, 2, INK); R(9, 11, 1, 8, '#4a3a50'); R(9, 18, 1, 2, '#c8843a'); R(10, 20, 2, 1, '#c8843a'); R(12, 18, 1, 2, '#c8843a'); // punta, bastón y mango curvo
    });
    for (let y = 0; y < 21; y++) g.drawImage(b, 0, y, 19, 1, rd((10 - y) * k * .22), y, 19, 1);
  }, { ax: 9, ay: 10, ol: '#2f2a48' }));
  MU.vivo[37] = (x, by) => { for (let i = 0; i < 5; i++) B(paraguas(['#e8455a', '#ffd23a', '#5a8ae0', '#3fae8a', '#b84ad0'][i], rd(sin(t * 1.6 + i) * 2)), cruza(9 + i * 2, 30, i * 71), by - 110 - i * 9 + sin(t * 1.3 + i) * 7); }; // paraguas que se lleva el viento
  MU.gente('detective', { top: '#8a6a48', bot: '#6a5038', hair: '#4a3228', hat: ['cap', '#8a6a48'], skin: SKINS[4] }, () => { R(3, 14, 10, 8, '#8a6a48'); for (let y = 13; y < 22; y += 3) R(3, y, 10, 1, '#6a5038'); R(3, 7, 3, 2, '#8a6a48'); L(13, 14, 17, 11, '#8a5a3c', 1); EB(15, 6, 6, 6, '#c9c4d6'); EB(16, 7, 4, 4, '#bfe6ff'); R(10, 10, 3, 1, '#5a3a20'); });
  st1('teteras', 18, 15, () => { EB(2, 3, 12, 11, '#fff4f8'); EB(5, 0, 6, 5, '#fff4f8'); P(7, 0, '#e8453a'); L(13, 9, 17, 4, '#fff4f8', 2); EB(-1, 5, 5, 7, '#fff4f8'); for (const [x, y] of [[5, 7], [9, 9], [7, 11]]) { P(x, y, '#ff5a8a'); P(x + 1, y, '#5aa85a'); } R(3, 13, 10, 2, '#5a8ae0'); }, { k: 'launch' });
  MU.salta('zorroLondon', { c: '#d86a2a', c2: '#fff4e4', belly: 1, tail: 'bush', tailC: '#ff9a5a', ear: 'none', snout: 2, snoutC: '#fff4e4', extra: (bx, by, hx, hy) => { R(hx - 2, hy, 9, 1, IK); R(hx, hy - 4, 5, 4, IK); R(hx, hy - 1, 5, 1, '#8a8298'); } });
  MU.corre('bulldog', { L: 10, H: 7, leg: 2, head: 6, c: '#e8d0b0', c2: '#fff4e4', belly: 1, tail: 'short', ear: 'flop', earC: '#a87850', extra: (bx, by, hx, hy) => { R(hx - 2, hy + 5, 4, 2, '#c8303a'); R(hx + 4, hy + 4, 4, 2, '#d8b890'); P(hx + 6, hy + 3, IK); } }, { v: 28, hb: [14, 9] });
  MU.calle(37, { low: ['detective', 'teteras'], move: ['bulldog'] });
  MU.ruta(37, { hz: { gatoCallejero: 'zorroLondon', rata: 'bulldog' } });

  /* ---- Hawái ---- */
  { // el fondo no tiene edificios: acantilados verdes con cascadas y, más cerca, selva con chozas. El hotel alto pasa a ser una posada de dos pisos
    Object.assign(TH[38].bld[2], { p: .5, fl: [2, 2], roof: 'thatch', roofC: ['#c8a050', '#b88a3a'], tops: [] });
    const cordillera = () => cache('hawaiSierra', () => draw(384, 112, (w, h) => {
      const top = x => { const a = x / w * PI * 2, r = abs(((x / 48) % 1) - .5) * 2; return 26 + 17 * sin(a * 2 + 1) + 9 * sin(a * 3 + 4) + r * 17 + 3 * sin(a * 11); };
      for (let x = 0; x < w; x++) { const y = fl(top(x)), u = (x / 48) % 1; for (let j = y; j < h; j++) { const d = (j - y) / 60, k = (x + fl(sin(j * .13 + fl(x / 9)) * 2)) % 9; P(x, j, d > 1 ? '#6db59a' : u < .5 ? (k < 3 ? '#3f8f7c' : '#4a9d86') : k < 3 ? '#58ad8c' : '#6cbf98'); } P(x, y, u < .5 ? '#5cae90' : '#a4dcae'); } // pliegues
      for (const x of [71, 214, 330]) { const y = fl(top(x)) + 9; R(x, y, 2, h, '#e4f8ff'); R(x + 2, y + 2, 1, h, '#a8dcec'); for (let j = y; j < h; j += 7) P(x + (j % 2), j, '#fff'); } // cascadas
      for (let j = 0; j < 14; j++) for (let x = (j & 1); x < w; x += 2) if (j > 6 || x % 4 < 2) P(x, h - 26 + j, '#d8f4ec90'); R(0, h - 12, w, 12, '#8ccab0'); // bruma en la base
    }));
    const selva = () => cache('hawaiSelva', () => draw(512, 100, (w, h) => {
      const rng = RNG(3838), wrap = f => { f(0); f(-w); f(w); }, copa = (x, y, r, c) => wrap(o => { EB(x + o - r, y - r * .8, r * 2, r * 1.7, c); EB(x + o - r * .7, y - r * .75, r, r * .7, lt(c, .16)); for (let i = 0; i < r; i += 3) P(x + o - r * .5 + (i * 7) % r, y - r * .3 + (i * 5) % (r * .8), dk(c, .2)); });
      for (let x = 0; x < w; x += rng.i(13, 21)) copa(x, rng.i(34, 50), rng.i(10, 16), '#3f9a76'); R(0, 48, w, 60, '#3f9a76');
      for (let x = 6; x < w; x += rng.i(34, 60)) { const y = rng.i(12, 26), b = rng.i(-6, 6); wrap(o => { L(x + o - b, 70, x + o, y, '#5a6a50', 2); for (let a = 0; a < 7; a++) { const an = -a * PI / 6, ex = x + o + cos(an) * 15, ey = y + sin(an) * 7; L(x + o, y, ex, ey, '#2f8f62', 2); L(ex, ey, ex + (ex > x + o ? 3 : -3), ey + 6, '#2f8f62', 2); } }); }
      for (let x = 0; x < w; x += rng.i(11, 19)) copa(x, rng.i(58, 70), rng.i(9, 15), rng.chance(.5) ? '#2f8462' : '#2a7658'); R(0, 68, w, 40, '#2a7658');
      for (const x of [120, 372]) { R(x, 58, 24, 16, '#a87a4a'); R(x + 9, 64, 6, 10, '#4a3a30'); PG([[x - 6, 60], [x + 12, 42], [x + 30, 60]], '#c8a050'); L(x - 6, 60, x + 12, 42, '#e8c878'); for (let i = -4; i < 28; i += 4) R(x + i, 60, 2, 2, '#a88438'); } // chozas
      for (let x = 0; x < w; x += rng.i(9, 15)) copa(x, rng.i(78, 88), rng.i(8, 12), '#226650'); R(0, 86, w, 20, '#226650');
      for (let i = 0; i < 44; i++) { const x = rng.i(0, w), y = rng.i(54, 92); R(x, y, 2, 2, rng.pick(['#ff7aa0', '#ffd23a', '#ff9a4a'])); } // flores
    }));
    const pinta = (s, k, y) => { for (let x = -(fl(viewX() * k) % s.width); x < W; x += s.width) g.drawImage(s, x, y); };
    const sk0 = skyline280, dl0 = districtLine;
    skyline280 = function (cy, open) { if (z !== 38) return sk0(cy, open); if (!open) pinta(cordillera(), .12, GY - 86 + rd(cy * .27)); };
    districtLine = function (cy, open) { if (z !== 38) return dl0(cy, open); if (!open) pinta(selva(), .29, GY - 72 + rd(cy * .45)); };
  }
  MU.vivo[38] = (x, by) => { const u = (t * .16) % 1, px = x + 300, s = sin(u * PI); if (u < .8) { const y = by - 22 - s * 26; g.save(); g.beginPath(); g.rect(px - 40, by - 90, 90, 68); g.clip(); EB(px - 9, y, 20, 40, '#3a4a6a'); EB(px - 4, y + 3, 9, 36, '#c8d4e4'); PG([[px + 9, y + 14], [px + 20, y + 4], [px + 13, y + 22]], '#3a4a6a'); P(px - 5, y + 8, '#fff'); g.restore(); for (let i = 0; i < 12; i++) R(px - 18 + i * 3.4, by - 24 - abs(sin(i * 2 + t * 6)) * 9 * s, 2, 2, '#fff'); } }; // una ballena que salta
  MU.gente('ukelele', { top: '#ff5a7a', top2: '#ffe94d', bot: '#fff4d8', hair: IK, skin: SKINS[2] }, () => { for (let i = 0; i < 5; i++) P(4 + i * 2, 12 + (i % 2), ['#ffe94d', '#fff', '#ff8fd0'][i % 3]); EB(8, 15, 7, 6, '#c8803a'); P(11, 17, IK); L(14, 16, 19, 11, '#6a4028', 1); });
  st1('shaveIce', 13, 18, () => { PG([[1, 9], [12, 9], [8, 18], [5, 18]], '#fff4d8'); EB(0, 0, 13, 13, (i, j) => j > 9 ? null : i < 4 ? '#ff5a7a' : i < 9 ? '#ffe94d' : '#5ad0ff'); P(4, 2, '#fff'); }, { coins: 1 });
  MU.corre('geckoHawai', { L: 9, H: 3, leg: 2, head: 4, c: '#7ae05a', c2: '#e8453a', spots: 1, tail: 'long', ear: 'none', extra: (bx, by) => L(bx, by + 1, bx - 4, by + 2, '#5ad0c0', 2) }, { hb: [12, 5] });
  MU.calle(38, { low: ['ukelele', 'shaveIce'], move: ['geckoHawai'] });
  MU.ruta(38, { hz: { gatoCallejero: HZ.galloCriollo ? 'galloCriollo' : 'gallo', rata: 'geckoHawai' } });

  /* ---- Los Ángeles ---- */
  MU.vivo[39] = (x, by) => { for (const [dx, s] of [[70, .5], [190, -.42], [330, .36], [440, -.55]]) { const a = sin(t * s + dx) * .6; g.globalAlpha = .16; PG([[x + dx - 2, by - 26], [x + dx + 2, by - 26], [x + dx + a * 150 + 13, by - 190], [x + dx + a * 150 - 13, by - 190]], '#fff0c8'); g.globalAlpha = 1; R(x + dx - 4, by - 28, 9, 6, '#3a2448'); R(x + dx - 3, by - 29, 7, 2, '#fff6d0'); } }; // reflectores de estreno
  MU.gente('estrella', { dress: '#e8455a', top: '#e8455a', hair: '#ffe08a', longHair: 1, skin: SKINS[4] }, k => { R(6, 9, 7, 2, IK); PG([[5, 14], [2, 27], [15, 27], [11, 14]], '#e8455a'); for (let i = 0; i < 4; i++) P(4 + i * 3, 18 + (i * 5 + k * 3) % 8, '#fff'); L(12, 13, 16, 8 - k, SKINS[4], 2); });
  MU.rueda('rollofilm', 7, (u, v, rr) => rr > 34 ? '#8a8aa0' : rr < 5 ? '#c9c4d6' : (abs(abs(u) - 3) < 1.2 && abs(abs(v) - 3) < 1.2) ? '#c9c4d6' : '#3a3348', { v: 32 });
  MU.salta('pumaLA', { L: 11, H: 5, leg: 3, c: '#d8a060', c2: '#fff0d8', belly: 1, tail: 'long', ear: 'round', earC: '#8a5a30', snout: 1, snoutC: '#fff0d8', extra: (bx, by, hx, hy) => R(hx + 3, hy + 1, 4, 2, IK) });
  MU.calle(39, { low: ['estrella'], move: ['rollofilm'] });
  MU.ruta(39, { hz: { gatoCallejero: 'pumaLA', rata: 'ardilla' } });

  /* ---- Mumbai ---- */
  MU.vivo[42] = (x, by) => { for (const [dx, h, c, i] of [[50, 118, '#ff5a7a', 0], [140, 140, '#5ad0c0', 1], [240, 122, '#ffd23a', 2], [330, 146, '#b84ad0', 3], [420, 126, '#5a8ae0', 4]]) { const px = x + dx + sin(t * .8 + i * 2) * 10, y = by - h + cos(t * 1.1 + i) * 6; L(px, y + 6, px - 18, y + 46, '#ffffff50'); PG([[px, y - 7], [px + 7, y], [px, y + 7], [px - 7, y]], c); PG([[px, y - 7], [px + 7, y], [px, y]], lt(c, .4)); R(px - 1, y + 7, 2, 3, '#fff'); } }; // guerra de barriletes
  MU.gente('bollywood', { dress: '#ff5a9a', dress2: '#ffd23a', top: '#ffd23a', hair: IK, longHair: 1, hat: ['flower', '#ff8a3a'], skin: SKINS[2] }, k => { PG([[5, 14], [1, 27], [15, 27], [11, 14]], '#ff5a9a'); R(2, 25, 12, 1, GOLD); L(4, 13, k ? -1 : 1, k ? 7 : 15, SKINS[2], 2); L(12, 13, k ? 15 : 17, k ? 15 : 7, SKINS[2], 2); L(5, 12, 11, 20, '#ff9ac0', 2); });
  st1('especias', 19, 12, () => { for (const [x, c] of [[0, '#ffb82a'], [6, '#e8453a'], [12, '#8a5a2a']]) { R(x, 6, 7, 6, '#e8d8b8'); R(x, 6, 7, 1, '#fff'); PG([[x, 6], [x + 3.5, 0], [x + 7, 6]], c); P(x + 3, 2, lt(c, .5)); } }, { coins: 1 });
  MU.corre('mangosta', { L: 11, H: 4, leg: 2, head: 4, c: '#a8845a', tail: 'bush', tailC: '#8a6a42', ear: 'round', earC: '#8a6a42', snout: 2, snoutC: '#c8a478' });
  MU.calle(42, { low: ['bollywood', 'especias'], move: ['mangosta'] });
  MU.ruta(42, { hz: { gatoCallejero: 'mono', rata: 'mangosta' } });

  /* ---- Atenas ---- */
  const pegaso = k => cache('pegaso' + k, () => S([42, 2], [36, 2], () => { // un solo Pegaso, grande y con contorno; k = momento del aleteo
    const c = '#ffffff', o = '#d4dcf0', m = '#f4b83a', q = [0, 2, 3, 2][k];
    TL([[10, 18], [5, 17 + q / 2], [1, 22 + q]], m, 4); TL([[9, 19], [5, 21], [3, 26 + q]], '#d8922a', 2);
    TL([[13, 22], [8, 26 - q], [4, 25 + q]], o, 3); TL([[27, 23], [33, 25 - q], [36, 29 - q]], o, 3); // patas de atrás
    EB(9, 14, 22, 11, c); EB(11, 20, 17, 5, o); PG([[23, 18], [28, 7], [34, 7], [31, 21]], c); EB(28, 3, 9, 8, c); PG([[33, 5], [41, 9], [40, 12], [33, 10]], c); PG([[29, 4], [30, -1], [33, 4]], c); P(34, 6, '#2b1838'); P(34, 7, '#2b1838'); P(39, 10, '#e89ab0');
    TL([[29, 3], [26, 8], [24, 14]], m, 3); TL([[13, 22], [10, 28 - q], [13, 32 - q]], c, 3); TL([[27, 22], [32, 22 + q], [30, 28 + q]], c, 3); R(12, 32 - q, 4, 2, m); R(29, 28 + q, 4, 2, m); R(3, 25 + q, 3, 2, m); R(35, 29 - q, 3, 2, m);
    const ala = [[-13, 15], [-6, 17], [2, 16], [-6, 17]][k][0]; for (let i = 4; i >= 0; i--) PG([[22 - i * 2, 16], [17 - i * 2, 17], [9 - i * 3, 15 + ala + i * (ala < 0 ? 2.4 : 1)], [13 - i * 3, 13 + ala + i * (ala < 0 ? 2.4 : 1)]], i % 2 ? o : c); L(22, 16, 13, 14 + ala, '#a8b8dc');
  }));
  MU.vivo[43] = (x, by) => { const u = rd((t * 15) % (W + 260) - 70), y = rd(by - 110 + sin(t * 1.6) * 3); if (u > W + 50) return; for (let i = 0; i < 6; i++) if (sin(t * 6 + i * 2) > -.4) chispa(u - 6 - i * 8, y + 24 + rd(sin(t * 3 + i) * 4), GOLD); g.drawImage(pegaso(fl(t * 6) % 4), u, y); }; // Pegaso cruza el cielo por debajo de los números
  MU.gente('filosofo', { dress: '#ffffff', top: '#ffffff', hair: '#d8d4e0', beard: '#f0ecf4', skin: SKINS[0] }, k => { L(4, 12, 11, 20, '#5a8ae0', 2); R(12, 13, 5, 7, '#e8d0a0'); R(12, 13, 5, 1, '#c8a060'); R(12, 19, 5, 1, '#c8a060'); if (k) { EB(13, -2, 6, 5, '#ffe94d'); R(15, 3, 2, 2, '#c9c4d6'); } });
  st1('souvlaki', 16, 17, () => { R(4, 12, 8, 5, '#8a8aa0'); R(7, 0, 1, 13, '#c9c4d6'); for (let i = 0; i < 5; i++) { const w = 6 + i; R(8 - w / 2, 1 + i * 2, w, 2, i % 2 ? '#a8502a' : '#c8703a'); } R(3, 11, 10, 1, '#5a5270'); P(7, 0, '#e8453a'); });
  MU.salta('gatoGriego', { c: '#ffffff', c2: '#ff9a3a', spots: 1, tail: 'up', ear: 'up', head: 6, extra: (bx, by, hx, hy) => { P(hx + 3, hy + 1, '#3f8ad0'); P(hx + 6, hy + 1, '#3f8ad0'); R(hx - 1, hy + 5, 4, 1, '#3f8ad0'); P(hx, hy + 6, '#3f8ad0'); } });
  MU.calle(43, { low: ['filosofo', 'souvlaki'], move: ['gatoGriego'] });
  MU.ruta(43, { hz: { gatoCallejero: 'gatoGriego', rata: 'tortugaGr' } });

  /* ---- Venecia ---- */
  MU.vivo[44] = (x, by, n) => { for (let i = 0; i < 12; i++) { const u = (t * 8 + i * 47) % (W + 80), y = by - 112 - (i * 13) % 34 + sin(t * 1.4 + i) * 8, c = ['#ff5a9a', '#ffd23a', '#5ad0ff', '#b84ad0'][i % 4]; g.globalAlpha = .9; PG([[W + 30 - u, y - 3], [W + 34 - u, y + sin(t * 5 + i) * 2], [W + 30 - u, y + 3], [W + 26 - u, y - sin(t * 5 + i) * 2]], c); } g.globalAlpha = 1; if (n > .3) fuegos([[120, 124, '#ff9ad0'], [280, 140, '#ffd23a']], by, x); }; // papelitos de carnaval
  MU.gente('carnaval', { dress: '#5a2a8a', dress2: GOLD, top: '#5a2a8a', hat: ['top', '#2b2440', GOLD], skin: '#fff4e4' }, () => { R(5, 8, 7, 3, GOLD); P(8, 9, IK); P(11, 9, IK); PG([[12, 10], [16, 12], [12, 12]], '#fff4e4'); PG([[10, 2], [17, -4], [13, 4]], '#ff5a9a'); PG([[4, 12], [0, 27], [6, 27]], '#c8303a'); });
  MU.corre('gatoMarinero', { L: 9, H: 5, leg: 3, c: '#b8b4c8', tail: 'up', ear: 'none', head: 6, extra: (bx, by, hx, hy) => { for (let i = 1; i < 8; i += 2) R(bx + i, by + 1, 1, 3, '#3f5ab8'); EB(hx, hy - 3, 7, 4, '#fff'); R(hx, hy - 1, 7, 1, '#3f5ab8'); P(hx + 5, hy + 1, '#ffe94d'); } });
  MU.calle(44, { low: ['carnaval'], move: ['gatoMarinero'] });
  MU.ruta(44, { hz: { gatoCallejero: 'gatoMarinero' } });

  /* ---- Estambul ---- */
  MU.vivo[45] = (x, by) => [[80, 120, '#e8453a', '#ffd23a'], [230, 142, '#5a8ae0', '#fff4d8'], [380, 124, '#3fae8a', '#ff8a3a']].forEach(([dx, h, c, c2], i) => globo(rd(x + dx + sin(t * .25 + i) * 8), rd(by - h + sin(t * .6 + i * 2) * 4), c, c2, i === 1 ? .8 : 1));
  MU.gente('derviche', { dress: '#ffffff', top: '#ffffff', hat: ['fez', '#c8a070'], skin: SKINS[1] }, k => { PG([[5, 14], [-3 + k, 25], [19 - k, 25], [11, 14]], '#fff'); R(-2, 24, 20, 2, k ? '#d8d8e8' : '#fff'); R(6, 0, 5, 7, '#a8784a'); L(4, 12, -1, 7, '#fff', 2); L(12, 12, 17, 9, '#fff', 2); R(4, 16, 8, 1, IK); }, { fps: 6 });
  st1('teTurco', 13, 15, () => { EB(2, 0, 9, 5, '#d8f0ff'); R(3, 2, 7, 8, '#c8402a'); R(4, 2, 1, 7, '#ff8a6a'); EB(2, 8, 9, 5, '#c8402a'); EB(0, 11, 13, 4, '#fff'); R(3, 12, 7, 1, '#e8453a'); P(11, 11, '#fff'); }, { k: 'launch', coins: 1 });
  MU.salta('gatoVan', { c: '#ffffff', c2: '#e8904a', tail: 'bush', tailC: '#e8904a', ear: 'up', head: 6, extra: (bx, by, hx, hy) => { R(hx, hy, 5, 1, '#e8904a'); P(hx + 3, hy + 2, '#5ad0ff'); P(hx + 6, hy + 2, '#ffb82a'); R(hx - 1, hy + 5, 4, 1, '#2f5ad0'); P(hx, hy + 6, '#fff'); } });
  MU.calle(45, { low: ['derviche', 'teTurco'], move: ['gatoVan'] });
  MU.ruta(45, { hz: { gatoCallejero: 'gatoVan' }, cajas: ['maceta', 'teTurco', 'alfombraR'] });

  /* ---- Dubái ---- */
  MU.vivo[46] = (x, by) => { for (let i = 0; i < 9; i++) { const h = 16 + 22 * abs(sin(t * 1.2 + i * .5)), px = x + 150 + i * 9; R(px, by - 18 - h, 2, h, '#bfeaff'); R(px, by - 18 - h, 1, h, '#fff'); EB(px - 2, by - 20 - h, 6, 4, '#e8faff'); } const q = cruza(12, 60, 50, -1), y = by - 142; R(q, y, 16, 4, '#fff'); PG([[q - 4, y + 2], [q + 1, y], [q + 1, y + 4]], '#fff'); R(q + 4, y - 3, 6, 3, '#5a6a8a'); L(q - 3, y - 4, q + 17, y - 4, '#5a5270'); R(q + 16, y + 1, 7, 1, '#c9c4d6'); }; // fuente bailarina y helicóptero
  MU.gente('halconero', { dress: '#ffffff', top: '#ffffff', skin: SKINS[1], beard: IK }, k => { EB(4, 5, 9, 6, '#fff'); R(3, 8, 3, 8, '#fff'); R(4, 7, 8, 1, IK); L(12, 13, 17, 12, '#8a5a3c', 2); EB(14, 4 - k, 6, 8, '#8a6a4a'); EB(16, 2 - k, 5, 4, '#5a4030'); P(20, 4 - k, GOLD); });
  st1('datiles', 17, 12, () => { EB(0, 5, 17, 7, GOLD); R(0, 7, 17, 1, '#c8902a'); for (const [x, y] of [[2, 2], [6, 0], [10, 1], [4, 3], [8, 3], [12, 3]]) { EB(x, y, 4, 5, '#6a3420'); P(x + 1, y + 1, '#b86a40'); } }, { coins: 2 });
  MU.salta('zorroFenec', { L: 8, H: 4, leg: 3, c: '#f4d8a0', c2: '#fff8e8', belly: 1, tail: 'bush', tailC: '#e8b878', ear: 'long', snout: 2, snoutC: '#fff8e8', extra: (bx, by, hx, hy) => { PG([[hx - 1, hy + 1], [hx - 1, hy - 7], [hx + 3, hy]], '#f4d8a0'); PG([[hx + 3, hy], [hx + 5, hy - 6], [hx + 6, hy + 1]], '#f4d8a0'); L(hx, hy, hx, hy - 4, '#ffb0a0'); } });
  MU.corre('camellito', { L: 9, H: 5, leg: 4, neck: 3, head: 4, c: '#d8a860', hump: 3, tail: 'short', ear: 'up', snout: 1, extra: (bx, by) => R(bx + 2, by - 1, 5, 3, '#e8453a') }, { v: 30, hb: [12, 12] });
  MU.calle(46, { low: ['halconero', 'datiles'], move: ['zorroFenec'] });
  MU.ruta(46, { hz: { gatoCallejero: 'zorroFenec', rata: 'camellito' } });

  /* ---- Tallin ---- */
  MU.vivo[47] = (x, by) => { const u = (t * 10) % (W + 220) - 60, px = W - u, y = by - 128 + sin(t * 1.5) * 8, k = sin(t * 6) * 8, c = '#3f7a5a', d = '#2f5a48'; if (px < W + 60 && px > -70) { TL([[px + 18, y + 3], [px + 30, y + 7], [px + 42, y + 1]], c, 3); PG([[px + 42, y - 2], [px + 49, y + 1], [px + 42, y + 5]], d); EB(px - 4, y - 2, 25, 10, c); TL([[px, y + 2], [px - 9, y - 5], [px - 15, y - 3]], c, 4); EB(px - 23, y - 8, 12, 8, c); L(px - 14, y - 8, px - 10, y - 13, '#e8d0a0'); P(px - 19, y - 5, '#ffe94d'); PG([[px + 2, y], [px + 14, y], [px + 20, y - 18 + k], [px + 6, y - 12 + k]], d); if (sin(t * .9) > .7) for (let i = 0; i < 9; i++) EB(px - 27 - i * 4, y - 5 - i % 3, 5 + i * .4, 4, i % 2 ? '#ff8a2a' : '#ffe94d'); } }; // un dragón que a veces echa fuego
  MU.gente('caballero', { top: '#b8b8c8', bot: '#9a9ab0', hat: ['helmet', '#c9c4d6'], skin: '#8a8aa0', hair: '#b8b8c8' }, k => { EB(4, 5, 9, 9, '#c9c4d6'); R(7, 9, 6, 1, IK); PG([[8, 5], [4, -3], [11, 1]], '#c8303a'); EB(-1, 13, 7, 9, '#3f66c4'); R(2, 14, 1, 7, '#fff'); R(0, 17, 5, 1, '#fff'); L(14, 15, 16, 3 + k, '#e9e6ef'); R(13, 15, 4, 1, GOLD); });
  st1('mazapanes', 17, 11, () => { R(0, 6, 17, 5, '#fff4d8'); R(0, 6, 17, 1, '#fff'); for (const [x, c] of [[1, '#ff8fab'], [6, '#8fd8a0'], [11, '#ffd23a']]) { EB(x, 1, 5, 6, c); P(x + 2, 0, '#5aa85a'); P(x + 1, 3, IK); P(x + 3, 3, IK); } }, { coins: 1 });
  MU.salta('gatoBruja', { c: '#4a3a60', tail: 'up', ear: 'none', head: 6, extra: (bx, by, hx, hy) => { R(hx - 2, hy - 1, 10, 1, '#5a2a8a'); PG([[hx, hy - 1], [hx + 1, hy - 6], [hx + 6, hy - 1]], '#5a2a8a'); R(hx, hy - 2, 6, 1, GOLD); P(hx + 5, hy + 2, '#7dff8a'); } });
  MU.corre('ratonCaballero', { c: '#a8a0b0', tail: 'long', ear: 'none', extra: (bx, by, hx, hy) => { EB(hx - 1, hy - 2, 7, 5, '#c9c4d6'); P(hx + 4, hy, IK); L(hx, hy - 2, hx - 4, hy - 4, '#e8453a'); R(bx + 1, by, 5, 3, '#c9c4d6'); } });
  MU.calle(47, { low: ['caballero', 'mazapanes'], move: ['gatoBruja'] });
  MU.ruta(47, { hz: { gatoCallejero: 'gatoBruja', rata: 'ratonCaballero' } });
}
