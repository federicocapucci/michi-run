'use strict';
/* ============ caminos especiales, segunda parte ============
   Fushimi Inari (Kioto), los canales (Venecia), la Gran Muralla (Pekín) y el metro (Moscú). */
{
  const { ed, IR, swoop, kite, hut, legs, agua, arcos } = RK, toldo = RK.toldo, salida = RK.salida;
  // fábricas de piezas chicas: todas miden lo mismo que la pieza de Nueva York a la que reemplazan
  const st13 = (id, fn, s) => hz(id, { f: () => [S(13, 14, fn)], b: 'st', k: 0, s: s || 0 });          // se salta (chimenea)
  const st20 = (id, fn) => hz(id, { f: () => [S(20, 13, fn)], b: 'st', k: 0, s: 1 });                  // se salta o se pisa (aire)
  const barra = (id, fn) => hz(id, { f: () => [S(38, 22, fn, { ol: null })], b: 'hg', y: [0, 0], hb: [26, 10], by: 7, k: 0, s: 0 }); // se pasa deslizando (cable)
  const flota = (id, w, h, fn) => hz(id, { f: () => [0, 1].map(k => S(w, h, () => fn(k))), b: 'fl', v: 22, y: [15, 18], ry: 15, hb: [w - 3, min(4, h - 2)], amp: 2, k: 'smash', s: 1, coins: 3, fps: 4 }); // pasa a la altura de un salto (dron)
  const comba = (c, t) => { L(4, 3, 12, 8, c, t); L(12, 8, 19, 10, c, t); L(19, 10, 26, 8, c, t); L(26, 8, 34, 3, c, t); };
  const postes = (c, d, h) => { for (const x of [1, 34]) { R(x, 2, 3, h - 2, c); R(x + 2, 2, 1, h - 2, d); } };
  const torre2 = fn => () => ({ pl: [[0, 42, 22], [6, 36, 47]], cv: S(42, 53, fn) }); // pieza de dos niveles (tanque)
  const tabla = (h, c, d) => { R(0, h - 24, 42, 3, c); R(0, h - 24, 42, 1, ed()); R(0, h - 22, 42, 1, d); R(6, h - 47, 30, 3, c); R(6, h - 47, 30, 1, ed()); R(6, h - 45, 30, 1, d); }; // los dos pisos de esa pieza

  /* ---------- Kioto: Fushimi Inari. Se corre por arriba del túnel de torii, con el bosque de cedros atrás ---------- */
  const V = '#e0452a', VD = '#a82c1a', VL = '#ff7a50', K = '#241a2a', PD = '#8a8478', PL = '#b4ac9c';
  st13('toroChico', (w, h) => { R(5, 9, 3, h - 9, PD); R(3, h - 2, 7, 2, PD); R(2, 4, 9, 5, PL); R(4, 5, 5, 3, '#ffd978'); R(6, 5, 1, 3, PD); PG([[0, 4], [6, 0], [13, 4]], PD); R(5, 0, 3, 1, PL); });
  st20('barrilesSake', (w, h) => { for (const [x, y] of [[0, 5], [10, 5], [5, 0]]) { R(x, y, 10, 8, '#f4e8c8'); R(x, y, 10, 1, '#c8a878'); R(x, y + 7, 10, 1, '#c8a878'); R(x + 3, y + 2, 4, 4, V); P(x + 5, y + 4, '#fff'); R(x + 9, y + 1, 1, 6, '#d8c8a0'); } });
  barra('shimenawa', (w, h) => { postes(V, VD, h); for (const x of [0, 33]) R(x, h - 3, 5, 3, K); comba('#e8d8a8', 3); comba('#c8b078', 1); for (const [x, y] of [[9, 9], [16, 12], [22, 12], [29, 9]]) { R(x, y, 2, 3, '#fff'); R(x + 1, y + 3, 2, 3, '#fff'); R(x, y + 6, 2, 2, '#fff'); } });
  flota('farolFlota', 8, 9, k => { R(1, 1, 6, 7, k ? '#ff8a50' : '#ff7038'); R(2, 2, 4, 5, '#ffe9a8'); R(1, 0, 6, 1, K); R(1, 8, 6, 1, K); R(3, 3, 2, 3, V); });
  Object.assign(ROOF_PROPS, {
    toriiDoble: torre2((w, h) => { // un torii grande de piedra y madera: se sube al travesaño y después a la viga de arriba
      for (const x of [6, 32]) { R(x, h - 46, 4, 46, V); R(x, h - 46, 1, 46, VL); R(x + 3, h - 46, 1, 46, VD); R(x - 1, h - 4, 6, 4, K); }
      R(0, h - 24, 42, 3, V); R(0, h - 24, 42, 1, ed()); R(0, h - 22, 42, 1, VD); R(19, h - 44, 4, 20, V); R(17, h - 38, 8, 8, K); R(18, h - 37, 6, 6, '#ffd24a'); R(4, h - 47, 34, 2, K); R(6, h - 47, 30, 1, ed()); R(2, h - 45, 38, 2, V); P(2, h - 48, K); P(39, h - 48, K);
      R(12, h - 20, 18, 1, '#e8d8a8'); for (const x of [15, 20, 25]) { P(x, h - 19, '#fff'); P(x + 1, h - 18, '#fff'); } }),
    hokora: hut('#b07a4a', '#8a5a3c', '#d09a6a', '#3f7a5a', '#2f5a44', V, VD),
    emaRack: () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { // tablillas de deseos colgadas
      legs(h, '#6a4028'); R(0, 0, 58, 3, '#6a4028'); R(0, 0, 58, 1, ed()); R(2, 9, 54, 1, '#e8d8a8'); R(2, 16, 54, 1, '#e8d8a8');
      for (let j = 0; j < 2; j++) for (let x = 3 + j * 3; x < 52; x += 7) { const y = 4 + j * 7; PG([[x, y + 2], [x + 3, y], [x + 6, y + 2], [x + 6, y + 6], [x, y + 6]], '#e8c890'); R(x + 2, y + 3, 2, 2, (x + j) % 3 ? V : K); } }) }),
    toldoInari: () => toldo(V),
    salidaInari: () => salida({ wall: '#b07a4a', line: '#8a5a3c', cap: '#3f7a5a', capS: '#2f5a44', frame: '#f4e8c8', door: V, plain: 1 }),
    toroPiedra: () => ({ pl: [], cv: S(13, 22, (w, h) => { R(5, 11, 3, h - 11, PD); R(2, h - 3, 9, 3, PD); R(2, 5, 9, 6, PL); R(4, 6, 5, 4, '#ffd978'); R(6, 6, 1, 4, PD); PG([[0, 5], [6, 1], [13, 5]], PD); R(5, 0, 3, 2, PL); EB(1, 3, 11, 9, '#ffd97820'); }) }),
    zorroInari: () => ({ pl: [], cv: S(14, 20, (w, h) => { R(1, h - 5, 12, 5, PD); R(1, h - 5, 12, 1, PL); EB(3, 5, 8, 11, PL); EB(4, 0, 6, 7, PL); PG([[4, 2], [4, -2], [6, 1]], PL); PG([[9, 2], [10, -2], [8, 1]], PL); P(5, 3, K); P(8, 3, K); R(4, 8, 6, 3, V); P(7, 6, '#ffd24a'); L(10, 12, 13, 6, PL, 2); }) })
  });
  roofCity(0, { p: .6, secs: 26, st: 'inari', entry: 'pasillo', say: 'FUSHIMI INARI ↓', h0: 44, back: '#16301f', lit: ['#ffb060'] }, {
    noFar: 1, loft: 'cuervo', pHigh: .3, pDeco: .6, hs: { flat: 1, min: 36, max: 60, steps: [8, 12, -8, -12, 0, 6, -6] }, pas: pasGen('INARI', V, K, K),
    hz: { chimenea: 'toroChico', aireTecho: 'barrilesSake', cablePelado: 'shimenawa', basquet: 'temari', halconTecho: 'cuervoTecho', dronTecho: 'farolFlota' },
    pr: { caseta: 'hokora', tanque: 'toriiDoble', cartel: 'emaRack', palomar: 'santuario', toldo: 'toldoInari', salida: 'salidaInari' },
    statics: ['chim', 'chim', 'aire', 'cable', 'cable', 'cajas'], cajas: ['maceta', 'caja', 'cono'], deco: ['toroPiedra', 'zorroInari', 'bonsai', 'toroPiedra'],
    hh: seg => seg.h + 14,
    canvas(c) { const { w, hh, rng } = c; // una hilera de torii pegados: la viga negra de arriba es el piso
      R(0, 8, w, hh - 8, '#2a1826'); for (let x = 7; x < w; x += 11) R(x, 14, 2, hh, '#5a2420'); R(0, 13, w, 3, VD);
      for (let x = 2; x < w - 4; x += 11) { R(x, 8, 5, hh - 8, V); R(x, 8, 1, hh - 8, VL); R(x + 4, 8, 1, hh - 8, VD); R(x - 1, hh - 6, 7, 6, K); if (rng.chance(.55)) for (let y = 20; y < hh - 9; y += 4) R(x + 2, y, 1, 2 + rng.i(0, 1), K); }
      R(0, 4, w, 4, V); R(0, 4, w, 1, VL); R(0, 7, w, 1, VD); R(-1, 0, w + 2, 4, K); R(0, 0, w, 2, ed()); },
    over(camX, cy) { const ys = GY + 14 + cy, o = ((fl(camX) % 22) + 22) % 22; R(0, ys, W, H - ys, '#8a8478'); R(0, ys, W, 2, PL); for (let x = -o; x < W; x += 22) { R(x, ys + 2, 1, 7, '#6a665c'); R(x + 11, ys + 9, 1, 8, '#6a665c'); EB(x + 4, ys + 3, 6, 2, '#6a8a5a'); } R(0, ys + 9, W, 1, '#6a665c'); }, // el sendero de piedra
    rope(w, hh, top, ha, hb, rng) { return draw(w, hh, () => { R(0, 1, 3, top - ha, V); R(w - 3, 1, 3, top - hb, V); R(0, 0, w, 3, '#e8d8a8'); R(1, 0, w - 2, 1, ed()); R(0, 3, w, 1, '#c8b078'); for (let x = 8; x < w - 8; x += 10 + rng.i(0, 4)) { R(x, 4, 2, 3, '#fff'); R(x + 1, 7, 2, 3, '#fff'); } }); },
    back: { cvH: 240, par: .5, draw(c, lits, rng) { R(0, 0, 384, 240, c); for (let i = 0; i < 50; i++) EB(rng.i(-10, 380), rng.i(0, 150), 20 + rng.i(0, 30), 10 + rng.i(0, 12), rng.pick(['#1f4a2c', '#255834', '#1a3a26', '#2f6a3c'])); // cedros y bambú
      for (let x = 6; x < 384; x += 22 + rng.i(0, 18)) { const tw2 = 5 + rng.i(0, 5); R(x, 30, tw2, 210, '#2a2018'); R(x, 30, 1, 210, '#4a3828'); }
      for (let x = 14; x < 384; x += 9 + rng.i(0, 22)) { R(x, 60 + rng.i(0, 40), 2, 180, '#3f8a4a'); for (let y = 70; y < 240; y += 14) R(x, y + rng.i(0, 5), 2, 1, '#2f6a3a'); }
      for (let x = 30; x < 384; x += 90 + rng.i(0, 40)) { const y = 150 + rng.i(0, 20); R(x, y, 26, 3, '#7a2a1c'); R(x + 3, y + 3, 3, 40, '#7a2a1c'); R(x + 20, y + 3, 3, 40, '#7a2a1c'); EB(x + 9, y + 12, 8, 8, lits[0] + '50'); } } } // torii lejanos y faroles
  });

  /* ---------- Venecia: los canales, desde el agua. De góndola en góndola y por los muelles; atrás, los palacios ---------- */
  st13('bricola', (w, h) => { for (const [x, t] of [[1, 3], [5, 0], [9, 4]]) { R(x, t, 3, h - t, '#6a4a30'); R(x, t, 1, h - t, '#8a6444'); R(x, t, 3, 1, '#f4e8c8'); } R(0, 8, 13, 2, '#e8d8a8'); R(0, 9, 13, 1, '#c8b078'); });
  st20('cassaPesce', (w, h) => { R(0, 4, 20, h - 4, '#b07a4a'); R(0, 4, 20, 1, '#d09a6a'); for (let x = 4; x < 20; x += 5) R(x, 5, 1, h - 5, '#8a5a3c'); R(17, 5, 3, h - 5, '#8a5a3c'); for (const [x, c] of [[2, '#8fb8e0'], [8, '#c9c4d6'], [13, '#8fb8e0']]) { EB(x, 1, 6, 4, c); P(x + 4, 2, IR); P(x - 1, 2, c); } });
  barra('cordaVe', (w, h) => { for (const x of [1, 34]) { R(x, 0, 3, h, '#f4f6ff'); for (let y = 1; y < h; y += 6) R(x, y, 3, 3, '#e03a3a'); R(x, 0, 3, 1, '#ffd24a'); } comba('#c8b078', 3); comba('#e8d8a8', 1); EB(17, 11, 5, 5, '#e8553a'); });
  flota('mascaraFlota', 11, 9, k => { EB(0, 0, 11, 8, '#f4f6ff'); EB(2, 2, 3, 3, IR); EB(6, 2, 3, 3, IR); R(1, 0, 9, 1, '#ffd24a'); P(5, 6, '#e8455a'); PG([[9, 0], [11, k ? -2 : -1], [10, 2]], '#b06ad8'); P(1, 5, '#ffd24a'); P(9, 5, '#ffd24a'); });
  Object.assign(ROOF_PROPS, {
    casotto: torre2((w, h) => { // caseta de los gondoleros sobre pilotes
      for (const x of [3, 37]) R(x, h - 22, 2, 22, '#6a4a30'); L(4, h - 20, 37, h - 2, '#6a4a30'); L(37, h - 20, 4, h - 2, '#6a4a30');
      R(8, h - 45, 26, 21, '#3f7a5a'); for (let x = 12; x < 34; x += 5) R(x, h - 45, 1, 21, '#2f5a44'); R(8, h - 45, 2, 21, '#5a9a7a'); R(14, h - 40, 14, 10, IR); R(15, h - 39, 12, 8, '#ffe9a8'); R(20, h - 39, 2, 8, IR); EB(17, h - 36, 3, 4, '#3a2a1a'); R(16, h - 38, 5, 1, '#f4e8c8');
      tabla(h, '#b07a4a', '#8a5a3c'); for (let x = 1; x < 42; x += 5) R(x, h - 30, 1, 6, '#f4f6ff'); R(0, h - 30, 42, 1, '#e03a3a'); R(20, 0, 1, 6, '#c9c4d6'); PG([[21, 0], [27, 2], [21, 4]], '#b8283a'); P(23, 2, '#ffd24a'); }),
    edicola: hut('#e8a090', '#c87868', '#f4c0b0', '#c8643a', '#9a4628', '#3f7a5a', '#2f5a44'),
    ponticello: arcos('#f4ece0', '#d8ccb8', '#b8683a'),
    toldoVe: () => toldo('#b8283a'),
    salidaVe: () => salida({ wall: '#e8a090', line: '#c87868', cap: '#f4ece0', capS: '#d8ccb8', frame: '#f4ece0', door: '#3f7a5a', plain: 1 }),
    fanale: () => ({ pl: [], cv: S(17, 30, (w, h) => { R(8, 9, 1, h - 9, IR); R(6, h - 2, 5, 2, IR); R(2, 8, 13, 1, IR); for (const x of [1, 6, 12]) { EB(x, x === 6 ? 0 : 3, 5, 6, '#ffb0c8'); EB(x + 1, x === 6 ? 1 : 4, 3, 3, '#fff0f4'); R(x + 2, x === 6 ? 6 : 9, 1, 2, IR); } }) })
  });
  roofCity(44, { p: .6, secs: 26, st: 'canal', entry: 'pasillo', say: 'CANAL GRANDE ↓', h0: 10, back: '#3f8a9a', lit: ['#ffe0a0'] }, {
    noFar: 1, pHigh: .3, pDeco: .5, pas: pasGen('CANALE', '#e8a090', '#f4ece0', '#3f7a5a'),
    hs: { flat: 1, min: 6, max: 14, steps: [0, 2, -2, 4, -4], noGapRope: 1, len: (n, sp) => rand() < .58 ? { len: max(96, sp * 1.3) + rand() * 30, tag: 'g' } : null },
    hz: { chimenea: 'bricola', aireTecho: 'cassaPesce', vapor: 'bricola', cablePelado: 'cordaVe', basquet: 'futbol', halconTecho: 'gaviotaTecho', dronTecho: 'mascaraFlota' },
    pr: { caseta: 'edicola', tanque: 'casotto', cartel: 'ponticello', toldo: 'toldoVe', salida: 'salidaVe' },
    statics: ['chim', 'aire', 'cable', 'cajas'], cajas: ['maceta', 'caja', 'anfora'], deco: ['fanale', 'huerta', 'mesitaParis'],
    hh: seg => seg.h + 2,
    canvas(c) { const { w, hh, rb } = c;
      if (rb.tag === 'g') { // una góndola: casco negro, filete dorado, asientos rojos
        PG([[0, 0], [w, 0], [w - 3, 3], [w - 12, hh], [14, hh], [3, 4]], '#1a1424'); R(4, 3, w - 8, 1, '#ffd24a'); R(0, 0, w, 2, ed()); for (let x = 18; x < w - 22; x += 16) { R(x, 4, 9, 3, '#b8283a'); R(x, 4, 9, 1, '#e8455a'); } PG([[w, 0], [w - 6, 0], [w - 2, 5]], '#c9c4d6'); R(8, 5, w - 22, 1, '#3a3048'); return; }
      R(0, 3, w, hh - 3, '#8a5a3c'); for (let x = 0; x < w; x += 9) R(x, 0, 1, 4, '#6a4028'); R(0, 0, w, 3, '#b07a4a'); R(0, 0, w, 1, ed()); R(0, 3, w, 1, '#6a4028'); for (let x = 5; x < w - 4; x += 22) { R(x, 4, 4, hh, '#6a4a30'); R(x, 4, 1, hh, '#8a6444'); } }, // muelle de tablas sobre pilotes
    under(camX, cy) { agua(GY - 1 + cy, '#3f8a9a', '#8fd0d8', '#e8f8f8', camX); },
    back: { cvH: 250, par: .75, vpar: .9, draw(c, lits, rng) { const wl = 206; let x = 0; // palacios sobre el agua: arcos ojivales, balcones, chimeneas de embudo y postes de amarre
      while (x < 384) { const bw = min(384 - x, 44 + rng.i(0, 36)), bh = 110 + rng.i(0, 70), top = wl - bh, col = rng.pick(['#e8a090', '#e8c890', '#d87a5a', '#f0dcc0', '#c8885a', '#e8b8a0']), tr = '#f4ece0';
        R(x, top, bw, bh, col); R(x, top, bw, 3, tr); R(x + bw - 3, top, 3, bh, dk(col, .16)); R(x, wl - 9, bw, 9, dk(col, .3)); R(x, wl - 9, bw, 1, '#5a8a6a');
        for (let y = top + 12, f = 0; y < wl - 30; y += 28, f++) for (let q = x + 5; q < x + bw - 9; q += 11) { PG([[q, y + 5], [q + 3, y], [q + 6, y + 5]], tr); R(q, y + 5, 7, 11, tr); R(q + 1, y + 6, 5, 10, rng.chance(.25) ? lits[0] : '#3a4a6a'); if (f === 1) { R(q - 1, y + 16, 9, 1, tr); R(q - 1, y + 13, 1, 3, tr); R(q + 7, y + 13, 1, 3, tr); } }
        const dx = x + rd(bw / 2) - 4; PG([[dx, wl - 9], [dx, wl - 20], [dx + 4, wl - 25], [dx + 8, wl - 20], [dx + 8, wl - 9]], '#3a2a1a'); R(dx - 2, wl - 9, 12, 2, tr);
        if (rng.chance(.6)) { const cx2 = x + 6 + rng.i(0, bw - 16); R(cx2 + 1, top - 10, 3, 10, col); PG([[cx2 - 1, top - 14], [cx2 + 6, top - 14], [cx2 + 4, top - 10], [cx2 + 1, top - 10]], col); }
        for (const q of [x + 4, x + bw - 8]) { R(q, wl - 22, 2, 24, '#f4f6ff'); for (let y = wl - 21; y < wl; y += 5) R(q, y, 2, 2, rng.chance(.5) ? '#e03a3a' : '#3f6fd0'); } x += bw; }
      R(0, wl, 384, 44, c); for (let i = 0; i < 30; i++) R(rng.i(0, 376), wl + 2 + rng.i(0, 36), 5 + rng.i(0, 8), 1, '#8fd0d8'); } }
  });

  /* ---------- Pekín: la Gran Muralla. Arriba de la muralla, que sube y baja en escalones; atrás, las montañas ---------- */
  const M1 = '#9a9488', M2 = '#7e786c', M3 = '#b8b2a4';
  st13('farolRojoM', (w, h) => { R(6, 9, 1, h - 9, '#6a4028'); R(3, h - 2, 7, 2, '#6a4028'); EB(1, 1, 11, 9, '#e03a3a'); R(4, 0, 5, 1, '#ffd24a'); R(4, 9, 5, 1, '#ffd24a'); R(6, 2, 1, 7, '#ff8a6a'); R(3, 4, 7, 1, '#a82020'); P(6, 11, '#ffd24a'); });
  st20('tamborM', (w, h) => { R(1, 3, 18, h - 5, '#c8282a'); R(1, 3, 18, 2, '#f4e8c8'); R(1, h - 4, 18, 2, '#f4e8c8'); for (let x = 3; x < 19; x += 4) { P(x, 5, '#ffd24a'); P(x, h - 5, '#ffd24a'); } R(17, 5, 2, h - 9, '#8a1a1c'); R(2, h - 2, 3, 2, '#6a4028'); R(15, h - 2, 3, 2, '#6a4028'); EB(7, 5, 6, 4, '#ffd24a'); });
  barra('estandartes', (w, h) => { postes('#6a4028', '#4a2c18', h); comba('#e8d8a8', 1); for (const [x, y, c] of [[7, 7, '#e03a3a'], [13, 10, '#ffd24a'], [19, 11, '#e03a3a'], [25, 9, '#ffd24a'], [30, 6, '#e03a3a']]) PG([[x, y], [x + 5, y], [x + 2, y + 6]], c); });
  kite('cometaDragon', '#e03a3a', '#ffd24a', '#ffd24a');
  Object.assign(ROOF_PROPS, {
    atalaya: torre2((w, h) => { // torre de vigilancia
      R(2, h - 22, 38, 22, M1); R(8, h - 46, 26, 22, M1); for (let y = h - 43; y < h; y += 5) { R(2, y, 38, 1, M2); } R(2, h - 22, 2, 22, M3); R(36, h - 22, 4, 22, M2); R(8, h - 46, 2, 22, M3); R(31, h - 46, 3, 22, M2);
      PG([[16, h], [16, h - 10], [21, h - 14], [26, h - 10], [26, h]], '#2b2440'); for (const x of [12, 19, 26]) { R(x, h - 40, 4, 8, '#2b2440'); EB(x, h - 42, 4, 4, '#2b2440'); }
      tabla(h, M3, M2); for (let x = 0; x < 42; x += 8) R(x, h - 29, 5, 5, M1); for (let x = 7; x < 35; x += 7) R(x, h - 51, 4, 4, M1); R(20, 0, 1, 4, '#6a4028'); PG([[21, 0], [27, 1], [21, 3]], '#e03a3a'); }),
    garitaM: hut(M1, M2, M3, '#3f7a5a', '#2f5a44', '#c8282a', '#8a1a1c'),
    puertaM: arcos(M3, M1, M2),
    almenara: () => ({ pl: [[1, 35, 27]], loft: 1, cv: S(36, 34, (w, h) => { // almenara: la hoguera de aviso; al acercarse, los cuervos salen volando
      R(4, 9, 28, h - 9, M1); for (let y = 13; y < h; y += 5) R(4, y, 28, 1, M2); R(4, 9, 2, h - 9, M3); R(28, 9, 4, h - 9, M2); R(0, 6, 36, 3, M3); R(1, 6, 34, 1, ed()); R(0, 8, 36, 1, M2); PG([[13, h], [13, h - 9], [18, h - 13], [23, h - 9], [23, h]], '#2b2440');
      R(13, 3, 10, 3, '#3a3442'); PG([[14, 3], [16, -2 + 2], [18, 2], [20, -1 + 1], [22, 3]], '#ff8a2a'); PG([[16, 3], [18, 1], [20, 3]], '#ffe94d'); }) }),
    toldoM: () => toldo('#e03a3a', '#ffd24a'),
    salidaM: () => salida({ wall: M1, line: M2, cap: M3, capS: M2, frame: M3, door: '#c8282a' }),
    leonPiedra: () => ({ pl: [], cv: S(16, 18, (w, h) => { R(1, h - 5, 14, 5, M2); R(1, h - 5, 14, 1, M3); EB(3, 5, 10, 9, M3); EB(4, 0, 9, 8, M3); for (const [x, y] of [[4, 1], [6, 0], [9, 0], [11, 1], [3, 4], [12, 4]]) EB(x, y, 3, 3, M1); P(7, 4, IR); P(10, 4, IR); R(7, 6, 4, 1, IR); EB(11, 10, 4, 4, M1); }) }),
    canonM: () => ({ pl: [], cv: S(24, 11, (w, h) => { R(3, 2, 18, 5, '#3a3442'); R(3, 2, 18, 1, '#5a546e'); R(20, 1, 3, 7, '#3a3442'); R(1, 3, 3, 3, '#2b2440'); EB(6, 5, 7, 6, '#6a4028'); EB(8, 7, 3, 2, '#8a5a3c'); R(4, h - 2, 14, 2, '#6a4028'); }) }),
    banderaM: () => ({ pl: [], cv: S(14, 30, (w, h) => { R(1, 0, 1, h, '#6a4028'); R(0, h - 2, 4, 2, '#6a4028'); PG([[2, 1], [14, 3], [12, 8], [14, 13], [2, 15]], '#e03a3a'); R(4, 5, 6, 1, '#ffd24a'); R(4, 9, 6, 1, '#ffd24a'); R(6, 4, 2, 8, '#ffd24a'); }) })
  });
  roofCity(11, { p: .6, secs: 26, st: 'muralla', entry: 'pasillo', say: 'LA GRAN MURALLA ↓', h0: 20, back: '#3f5a44', lit: ['#ffd978'] }, {
    noFar: 1, loft: 'cuervo', pHigh: .28, pDeco: .55, hs: { flat: 1, min: 8, max: 64, steps: [12, 16, -12, -16, 8, -8, 16, -16, 0] }, pas: pasGen('MURALLA', M1, M3, '#c8282a'),
    hz: { chimenea: 'farolRojoM', aireTecho: 'tamborM', vapor: 'farolRojoM', cablePelado: 'estandartes', basquet: 'temari', halconTecho: 'halconTecho', dronTecho: 'cometaDragon' },
    pr: { caseta: 'garitaM', tanque: 'atalaya', cartel: 'puertaM', palomar: 'almenara', toldo: 'toldoM', salida: 'salidaM' },
    statics: ['chim', 'aire', 'aire', 'cable', 'cajas'], cajas: ['caja', 'barril', 'maceta'], deco: ['leonPiedra', 'canonM', 'banderaM'],
    canvas(c) { const { w, hh, rng } = c; // la muralla: almenas arriba, ladrillo gris abajo
      R(0, 12, w, hh - 12, M1); for (let y = 17, k = 0; y < hh; y += 5, k++) { R(0, y, w, 1, M2); for (let x = (k % 2) * 6; x < w; x += 12) R(x, y - 5, 1, 5, M2); } for (let i = 0; i < w / 40; i++) EB(rng.i(0, w - 12), rng.i(20, 80), rng.i(5, 12), 3, '#8a9a6a');
      R(0, 0, w, 12, '#5a544a'); for (let x = 1; x < w - 4; x += 13) { R(x, 0, 9, 12, M3); R(x, 0, 9, 2, ed()); R(x + 8, 2, 1, 10, M1); R(x + 4, 5, 1, 4, '#5a544a'); } R(0, 0, w, 1, ed()); R(0, 12, w, 1, M2); R(0, 12, 3, hh, M3); R(w - 4, 12, 4, hh, M2); },
    back: { cvH: 200, cvW: 768, par: .4, draw(c, lits, rng) { // sierras, con la muralla serpenteando por las crestas
      const ridge = (y0, amp, col, wall) => { let py = y0; for (let x = 0; x < 768; x += 4) { const y = rd(y0 + sin(x / 61 + y0) * amp + sin(x / 23 + y0 * 2) * amp * .35); R(x, y, 4, 200 - y, col); if (wall) { R(x, y - 3, 4, 3, '#b8b2a4'); if (x % 16 === 0) R(x, y - 5, 2, 2, '#b8b2a4'); if (x % 128 === 64) { R(x - 3, y - 12, 10, 12, '#a8a294'); R(x - 4, y - 14, 12, 2, '#8a8478'); R(x, y - 9, 3, 4, '#3a3442'); } } py = y; } };
      ridge(70, 22, '#6a8a8a'); ridge(100, 26, '#557a66', 1); ridge(135, 20, c, 0); for (let i = 0; i < 160; i++) { const x = rng.i(0, 760), y = 120 + rng.i(0, 70); EB(x, y, 6 + rng.i(0, 6), 5 + rng.i(0, 4), rng.pick(['#2f5a3a', '#4a7a4a', '#c8703a', '#e8a03a', '#3f6a44'])); } } }
  });

  /* ---------- Moscú: el metro. Se corre por los techos de los vagones, dentro de una estación de mármol y arañas ---------- */
  flota('avionPapel', 11, 6, k => { PG([[0, 2], [11, 0], [7, 5]], '#f4f6ff'); PG([[11, 0], [7, 5], [5, 3 + k]], '#c9c4d6'); });
  Object.assign(ROOF_PROPS, {
    equipoMetro: torre2((w, h) => { // equipo de ventilación del vagón, de dos cuerpos
      R(2, h - 22, 38, 22, '#8a8e9c'); R(2, h - 22, 2, 22, '#c9c4d6'); R(36, h - 22, 4, 22, '#5a5e70'); for (let x = 6; x < 36; x += 3) R(x, h - 17, 1, 12, '#5a5e70'); R(4, h - 4, 34, 4, '#3a3e50'); for (let x = 4; x < 38; x += 6) PG([[x, h], [x + 3, h - 4], [x + 6, h - 4], [x + 3, h]], '#ffd24a');
      R(8, h - 46, 26, 22, '#b8bcc8'); R(8, h - 46, 2, 22, '#e4e8f0'); R(31, h - 46, 3, 22, '#8a8e9c'); EB(13, h - 43, 16, 16, '#3a3e50'); EB(15, h - 41, 12, 12, '#5a5e70'); L(15, h - 35, 27, h - 35, '#8a8e9c'); L(21, h - 41, 21, h - 29, '#8a8e9c'); tabla(h, '#6a6e7c', '#3a3e50'); R(20, 0, 2, 6, '#8a8e9c'); EB(19, 0, 4, 3, '#ff5a5a'); }),
    cajaMetro: hut('#8a8e9c', '#5a5e70', '#c9c4d6', '#3a3e50', '#2b2440', '#2f6ab8', '#1f4a88'),
    cartelMetro: () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { // cartel de la estación
      legs(h, '#5a546e'); R(0, 0, 58, 20, '#2b2440'); R(1, 1, 56, 18, '#1f3a6a'); R(2, 2, 54, 1, '#ffd24a'); R(2, 17, 54, 1, '#ffd24a'); R(0, 0, 58, 1, ed()); txt('МОСКВА', 29, 5, '#ffffff', 1, .5); for (let x = 8; x < 52; x += 6) P(x, 13, '#ffd24a'); R(6, 12, 46, 1, '#c8282a'); }) }),
    salidaMetro: () => salida({ wall: '#2f6ab8', line: '#1f4a88', cap: '#c9c4d6', capS: '#8a8e9c', frame: '#e4e8f0', door: '#8a8e9c', plain: 1 })
  });
  roofCity(12, { p: .6, secs: 26, st: 'metro', entry: 'pasillo', say: 'МЕТРО ↓', h0: 30, back: '#2a2030', lit: ['#ffe9a8'] }, {
    noFar: 1, indoor: 1, pHigh: .26, pDeco: .4, hs: { flat: 1, min: 26, max: 34, steps: [0, 0, 4, -4], len: (n, sp) => max(270, sp * 3.2) + rand() * 70 }, pas: pasGen('МЕТРО', '#8a2a3a', '#e8dcc8', '#c8282a'),
    hz: { chimenea: 'ventTokio', dronTecho: 'avionPapel' },
    pr: { caseta: 'cajaMetro', tanque: 'equipoMetro', cartel: 'cartelMetro', salida: 'salidaMetro' },
    statics: ['chim', 'aire', 'vapor', 'cable', 'cable', 'cajas'], enemies: ['palomas', 'rata', 'rata', 'gato', 'basquet', 'dron'], high: ['soga', 'tanque', 'tanque', 'palomar', 'andamio', 'cartel'], deco: ['canos', 'claraboya', 'canos'],
    hh: seg => seg.h + 20,
    canvas(c) { const { w, hh, rng } = c, A = '#2f6ab8', B2 = '#1f4a88', L2 = '#5a94e0'; // un vagón: techo redondeado, ventanillas encendidas, puertas y abajo los bogies
      R(2, 8, w - 4, hh - 18, A); R(2, 8, w - 4, 2, L2); R(2, hh - 16, w - 4, 3, '#e8ecf4'); R(2, hh - 13, w - 4, 3, B2);
      for (let x = 10; x < w - 26; x += 22) { if ((x - 10) % 88 === 44) { R(x, 12, 16, hh - 26, B2); R(x + 1, 13, 6, hh - 34, '#ffe9a8'); R(x + 9, 13, 6, hh - 34, '#ffe9a8'); R(x + 7, 12, 2, hh - 26, '#1a3a70'); } else { R(x, 12, 16, 11, '#1a2a50'); R(x + 1, 13, 14, 9, '#ffe9a8'); R(x + 1, 13, 14, 2, '#fff8d8'); if (rng.chance(.6)) { const px = x + 3 + rng.i(0, 7); R(px, 17, 4, 5, '#3a3048'); EB(px, 14, 4, 4, '#3a3048'); } } }
      R(0, 0, w, 3, ed()); R(0, 2, w, 6, '#8a94a8'); R(0, 2, w, 1, '#b4bcd0'); R(0, 7, w, 1, '#5a6478'); R(0, 2, 3, 7, '#5a6478'); R(w - 3, 2, 3, 7, '#5a6478'); for (let x = 14; x < w - 10; x += 30) R(x, 4, 12, 2, '#5a6478');
      R(4, hh - 10, w - 8, 4, '#2b2440'); for (const x of [16, w - 44]) { R(x, hh - 8, 28, 5, '#3a3e50'); for (const q of [x + 2, x + 16]) { EB(q, hh - 9, 10, 10, '#2b2440'); EB(q + 3, hh - 6, 4, 4, '#8a8e9c'); } } R(0, 14, 2, hh - 26, '#3a3e50'); R(w - 2, 14, 2, hh - 26, '#3a3e50'); },
    over(camX, cy) { const ys = GY + 20 + cy, o = ((fl(camX) % 10) + 10) % 10; R(0, ys, W, H - ys, '#3a3442'); R(0, ys, W, 2, '#c9c4d6'); R(0, ys + 2, W, 1, '#8a8e9c'); for (let x = -o; x < W; x += 10) R(x, ys + 4, 6, 3, '#5a4a3a'); R(0, ys + 9, W, 2, '#ffd24a'); R(0, ys + 11, W, H, '#8a7a6a'); }, // la vía y el borde del andén
    rope(w, hh, top, ha, hb, rng) { return draw(w, hh, () => { R(0, 0, 2, top - ha + 1, '#5a5e70'); R(w - 2, 0, 2, top - hb + 1, '#5a5e70'); R(1, 0, w - 2, 1, ed()); R(1, 1, w - 2, 1, '#3a3e50'); for (let x = 8; x < w - 6; x += 10) { R(x, 2, 1, 2, '#3a3e50'); EB(x - 1, 4, 3, 3, rng.pick(['#ffe9a8', '#ff8a8a', '#8fd6ff'])); } }); }, // un cable con lamparitas
    back: { cvH: 250, par: .7, vpar: .9, draw(c, lits, rng) { const fl2 = 206; // la estación: bóveda blanca, arañas, pilares de mármol y mosaicos
      R(0, 0, 384, 60, '#f4ece0'); for (let x = 0; x < 384; x += 24) { R(x, 0, 1, 60, '#d8ccb8'); EB(x + 6, 14, 12, 10, '#e8dcc8'); } R(0, 56, 384, 4, '#c8a050'); R(0, 60, 384, fl2 - 60, '#5a2a34');
      for (let x = 0; x < 384; x += 96) { R(x, 60, 34, fl2 - 60, '#e8dcc8'); R(x, 60, 3, fl2 - 60, '#fff8ea'); R(x + 30, 60, 4, fl2 - 60, '#c8bca4'); for (let i = 0; i < 9; i++) L(x + rng.i(4, 28), 70 + rng.i(0, 120), x + rng.i(4, 28), 70 + rng.i(0, 120), '#d0c0b0'); R(x - 2, fl2 - 12, 38, 12, '#8a7a6a'); R(x - 2, 60, 38, 6, '#c8a050');
        R(x + 6, 78, 22, 30, '#c8a050'); R(x + 8, 80, 18, 26, rng.pick(['#3f6ab8', '#b8283a', '#2f8a5a'])); EB(x + 12, 84, 10, 10, '#ffd24a'); R(x + 10, 96, 14, 8, '#f4e8c8'); // mosaico
        EB(x + 34, 62, 62, 60, '#3a1a24'); R(x + 34, 92, 62, fl2 - 92, '#3a1a24'); EB(x + 38, 66, 54, 52, '#6a3440'); R(x + 38, 92, 54, fl2 - 104, '#6a3440');
        R(x + 64, 20, 2, 26, '#c8a050'); EB(x + 52, 42, 26, 12, '#c8a050'); for (const q of [54, 60, 66, 72]) { EB(x + q, 50, 5, 6, lits[0]); } EB(x + 46, 40, 38, 24, lits[0] + '30'); } // araña
      R(0, fl2 - 2, 384, 46, '#8a7a6a'); for (let x = 0; x < 384; x += 16) R(x + (x % 32 ? 0 : 8), fl2, 8, 6, '#a89888'); } }
  });
  Object.assign(RK, { st13, st20, barra, flota, comba, postes, torre2, tabla });
}
