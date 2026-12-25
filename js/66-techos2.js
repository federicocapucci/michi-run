'use strict';
/* ============ modo techos · más ciudades ============
   Cada ciudad cambia lo que la hace distinta: la fachada vista de cerca, la silueta del fondo, las piezas a las que se sube,
   los obstáculos del techo y algunos bichos. Todo lo que reemplaza a una pieza de Nueva York mide lo mismo que ella,
   así las reglas de «nada imposible» valen igual en todas partes. */
{
  const ed = () => T.edge || CREAM, IR = '#2b2440';
  const swoop = (id, o) => hz(id, { f: () => bird(id, o).fly, b: 'sw', k: 'flee', s: 1 }); // baja en picada: deslizar o patear
  swoop('cuervoTecho', { L: 12, c: '#2b2440', wing: '#3f3860', headC: '#2b2440', beak: 3, beakC: '#6a6280', legC: '#2b2440', eye: '#fff', tailC: '#1a1030' });
  swoop('gaviotaTecho', { L: 12, c: '#f4f6ff', wing: '#a8b0c8', headC: '#ffffff', beak: 3, beakC: '#ffb347', legC: '#ffb347', tailC: '#5a6078' });
  hz('cotorraTecho', { f: () => bird('cotT', { L: 9, c: '#5fd36a', wing: '#3fae52', headC: '#5fd36a', beakC: '#ffb347', belly: '#b8f08a', tailC: '#3f8ad0', legC: '#8a8e9c' }).fly, b: 'fl', v: 70, y: [7, 9], amp: 1, k: 'flee', s: 1, fps: 12 });

  /* ---------- París: techos de zinc, mansardas y chimeneas de barro ---------- */
  const Z = '#8794b8', ZD = '#6b789c', ZL = '#b4c0dc';
  hz('potes', { f: () => [S(13, 14, (w, h) => { // la hilera de chimeneas de barro sobre su murete
    R(0, 6, 13, h - 6, '#e0d2b4'); R(0, 6, 2, h - 6, '#f3ead8'); R(11, 6, 2, h - 6, '#bfae8c'); R(0, 10, 13, 1, '#bfae8c'); R(0, 5, 13, 2, Z); R(0, 5, 13, 1, ZL);
    for (const [x, y] of [[1, 1], [5, 0], [9, 2]]) { R(x, y, 3, 5 - y, '#c8603a'); R(x, y, 1, 5 - y, '#e88a5a'); R(x, y, 3, 1, '#8a3a24'); }
  })], b: 'st', k: 0, s: 0 });
  hz('ventZinc', { f: () => [S(20, 13, (w, h) => { // caja de ventilación de zinc con sus sombreritos
    R(0, 5, 20, h - 5, Z); R(0, 5, 20, 1, ZL); R(17, 6, 3, h - 6, ZD); for (const x of [5, 11]) R(x, 6, 1, h - 6, ZD); R(0, h - 1, 20, 1, ZD);
    for (const x of [2, 11]) { R(x + 2, 2, 3, 3, ZD); PG([[x - 1, 3], [x + 3, 0], [x + 8, 3]], ZL); R(x - 1, 3, 9, 1, ZD); }
  })], b: 'st', k: 0, s: 1 });
  hz('globoRojo', { f: () => [0, 1].map(k => S(9, 17, (w, h) => { // el globo rojo: pasa a la altura de un salto; si lo reventás, suelta monedas
    EB(0, 0, 9, 10, '#e8455a'); EB(1, 1, 4, 4, '#ff9aa8'); P(2, 2, '#fff'); R(4, 10, 1, 1, '#b8283a'); L(4, 11, k ? 5 : 3, 14, '#fff8f0'); L(k ? 5 : 3, 14, 4, 17, '#fff8f0');
  })), b: 'fl', v: 22, y: [6, 9], ry: 6, hb: [7, 5], by: 9, amp: 2, k: 'smash', s: 1, coins: 3, fps: 3 });
  swoop('cornejaTecho', { L: 12, c: '#3a3458', wing: '#565078', headC: '#2b2440', beak: 3, beakC: '#8a8e9c', legC: '#2b2440', eye: '#fff', tailC: '#2b2440' });
  Object.assign(ROOF_PROPS, {
    lucarna: () => ({ pl: [[0, 34, 28]], cv: S(34, 28, (w, h) => { // buhardilla de zinc: se le salta encima
      R(0, 2, 34, h - 2, Z); for (let x = 5; x < 34; x += 6) R(x, 3, 1, h - 3, ZD); R(30, 2, 4, h - 2, ZD); R(0, 0, 34, 3, ZL); R(0, 0, 34, 1, ed()); R(0, 2, 34, 1, ZD);
      PG([[6, 9], [17, 4], [28, 9]], '#fff6e4'); R(6, 9, 22, 1, '#d8c8a8'); R(8, 10, 18, h - 10, '#fff6e4'); R(10, 12, 14, h - 14, '#3a4a6a'); R(10, 12, 14, 3, '#8fb8e0'); R(16, 12, 2, h - 14, '#fff6e4'); R(10, 19, 14, 1, '#fff6e4');
      R(7, h - 2, 20, 2, '#d8c8a8'); for (const x of [10, 15, 20]) { EB(x, h - 6, 4, 4, '#3f8a4a'); P(x + 1, h - 6, '#e8455a'); P(x + 3, h - 5, '#ff8fab'); }
    }) }),
    verriere: () => ({ pl: [[0, 42, 22], [6, 36, 47]], cv: S(42, 53, (w, h) => { // taller de pintor con techo de vidrio, sobre un cuerpo de piedra
      R(0, h - 22, 42, 22, '#e6d8bd'); for (let y = h - 15; y < h; y += 7) R(0, y, 42, 1, '#cdbd9c'); R(0, h - 22, 2, 22, '#f3ead8'); R(38, h - 22, 4, 22, '#cdbd9c');
      R(15, h - 15, 12, 15, '#2f5a4a'); R(16, h - 14, 10, 14, '#3f7a62'); R(16, h - 14, 10, 4, '#8fb8e0'); P(24, h - 7, '#ffd24a');
      R(8, h - 46, 26, 22, '#2b3a5a'); R(9, h - 45, 24, 20, '#8fb8e0'); for (let x = 14; x < 33; x += 6) R(x, h - 45, 1, 20, '#2b3a5a'); for (const y of [h - 39, h - 32]) R(9, y, 24, 1, '#2b3a5a'); R(10, h - 44, 3, 4, '#d8f0ff'); R(22, h - 37, 3, 4, '#d8f0ff');
      L(27, h - 26, 29, h - 36, '#8a5a3c'); L(31, h - 26, 29, h - 36, '#8a5a3c'); R(26, h - 35, 6, 6, '#fff6e4'); R(27, h - 34, 4, 4, '#ffbfaa'); /* el caballete, adentro */
      R(0, h - 24, 42, 3, Z); R(0, h - 24, 42, 1, ed()); for (let x = 1; x < 42; x += 4) R(x, h - 30, 1, 6, IR); R(0, h - 30, 42, 1, IR); R(0, h - 27, 42, 1, IR);
      R(6, h - 47, 30, 3, Z); R(6, h - 47, 30, 1, ed()); R(6, h - 45, 30, 1, ZD); R(20, 0, 1, 6, IR); R(18, 1, 5, 1, IR); P(22, 0, IR); P(18, 2, IR); /* veleta */
    }) }),
    cartelParis: () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { // letras sueltas sobre una estructura de hierro, como en los techos de París
      const c = '#3a3f5e'; for (const x of [5, 28, 51]) R(x, 2, 2, h - 2, c); L(6, h - 1, 28, 22, c); L(29, 22, 51, h - 1, c); L(6, 22, 28, h - 1, c); L(29, h - 1, 51, 22, c); R(5, 21, 48, 1, c);
      R(0, 0, 58, 3, c); R(0, 0, 58, 1, ed()); R(2, 4, 54, 14, '#241a3c'); txt('CAFÉ', 29, 6, '#ffd24a', 2, .5); for (let x = 4; x < 55; x += 6) P(x, 4, '#ffe9a8');
      EB(22, 24, 9, 9, IR); PG([[22, 26], [22, 21], [25, 24]], IR); PG([[30, 26], [30, 21], [27, 24]], IR); P(24, 27, '#ffe94d'); P(28, 27, '#ffe94d'); L(31, 32, 35, 27, IR, 2); /* el gato negro */
    }) }),
    medianeraParis: () => mkMedianera({ wall: '#e6d8bd', line: '#cdbd9c', hi: '#f3ead8', sh: '#bfae8c', cap: Z, capS: ZD, frame: '#fff6e4', shut: '#8794b8', shutD: '#6b789c', plain: 1 }),
    salidaParis: () => mkSalida({ wall: Z, line: ZD, cap: ZL, capS: ZD, frame: '#fff6e4', door: '#3f7a62', plain: 1 }),
    toldoParis: () => mkToldo('#2f4a8a'),
    mesitaParis: () => ({ pl: [], cv: S(26, 13, (w, h) => { // mesita de bistró para dos
      R(9, 5, 8, 1, '#fff'); R(9, 6, 8, 1, '#c9c4d6'); R(12, 7, 2, h - 8, '#3a3f5e'); R(10, h - 1, 6, 1, '#3a3f5e'); R(11, 1, 1, 4, '#3f7a5a'); P(11, 0, '#2f5a44'); R(14, 3, 1, 2, '#e8455a');
      for (const x of [1, 20]) { R(x, 7, 5, 1, '#3f7a5a'); R(x ? (x > 9 ? x + 4 : x) : 0, 1, 1, 6, '#3f7a5a'); R(x, 8, 1, h - 8, '#3f7a5a'); R(x + 4, 8, 1, h - 8, '#3f7a5a'); P(x + 2, 3, '#3f7a5a'); }
    }) }),
    caballeteParis: () => ({ pl: [], cv: S(14, 18, (w, h) => { // caballete con un cuadro de la torre
      L(3, h, 6, 2, '#8a5a3c'); L(11, h, 8, 2, '#8a5a3c'); R(7, 0, 1, h - 3, '#8a5a3c'); R(1, 3, 12, 10, '#fff6e4'); R(2, 4, 10, 5, '#ae99ef'); R(2, 9, 10, 3, '#ffbfaa'); R(6, 5, 2, 7, '#3a3f5e'); P(5, 11, '#3a3f5e'); P(8, 11, '#3a3f5e'); R(5, 9, 4, 1, '#3a3f5e'); R(1, 13, 12, 1, '#6a4028');
    }) })
  });
  roofCity(1, { p: .6, secs: 26, st: 'paris', back: '#6d629e', lit: ['#ffd9a0', '#ffe9c0'] }, {
    fe: 0, balc: ['paloma', 'gatoDormido'], walls: ['#efe3cc', '#e6d8bd', '#f3ead8'], trim: '#fff6e4', lv: { aw: '#2f4a8a', flor: '#e8455a', curl: 1 },
    hz: { chimenea: 'potes', aireTecho: 'ventZinc', basquet: 'queso', halconTecho: 'cornejaTecho', dronTecho: 'globoRojo' },
    pr: { caseta: 'lucarna', tanque: 'verriere', cartel: 'cartelParis', medianera: 'medianeraParis', salida: 'salidaParis', toldo: 'toldoParis' },
    statics: ['chim', 'chim', 'aire', 'vapor', 'cable', 'cajas', 'ventana'], cajas: ['maceta', 'caja', 'cono'], deco: ['claraboya', 'mesitaParis', 'caballeteParis', 'antena', 'huerta'],
    wall(c) { const { w, hh, wc } = c; R(0, 10, w, hh - 10, wc); for (let y = 18; y < hh; y += 8) R(0, y, w, 1, dk(wc, .07)); R(0, 10, 3, hh, lt(wc, .1)); R(w - 4, 10, 4, hh, dk(wc, .16)); },
    crown(c) { const { w, tr, x0, n, pitch, rng } = c;
      if (c.climb) { R(0, 0, w, 3, ed()); R(0, 3, w, 3, Z); R(0, 5, w, 1, ZD); R(-1, 6, w + 2, 4, tr); R(0, 9, w, 1, dk(tr, .3)); R(0, 10, w, 2, '#00000030'); return 14; }
      R(0, 0, w, 3, ed()); R(0, 3, w, 1, ZD); R(0, 4, w, 40, Z); for (let x = 4; x < w; x += 8) R(x, 4, 1, 40, ZD); R(0, 4, w, 1, ZL); R(0, 4, 3, 40, ZL); R(w - 4, 4, 4, 40, ZD); // la mansarda de zinc
      for (let i = 0; i < n; i++) { const x = x0 + i * pitch; // una buhardilla por columna de ventanas
        if (rng.chance(.2)) { EB(x + 1, 16, 14, 14, tr); EB(x + 3, 18, 10, 10, rng.chance(.4) ? '#ffe9a8' : '#3f4f74'); R(x + 7, 18, 2, 10, tr); R(x + 3, 22, 10, 1, tr); continue; } // ojo de buey
        const lit = rng.chance(.35), gl = lit ? rng.pick(['#ffe9a8', '#ffd978']) : rng.pick(['#3f4f74', '#4a5a80']);
        PG([[x - 3, 15], [x + 8, 8], [x + 19, 15]], tr); R(x - 3, 14, 22, 2, dk(tr, .12)); R(x - 1, 16, 18, 26, tr); R(x + 1, 18, 14, 22, gl); R(x + 7, 18, 2, 22, tr); R(x + 1, 28, 14, 1, tr);
        if (lit) R(x + 1, 18, 14, 3, lt(gl, .5)); else L(x + 3, 25, x + 6, 20, lt(gl, .3)); R(x - 2, 42, 20, 2, dk(tr, .15)); }
      R(-1, 44, w + 2, 4, tr); R(0, 44, w, 1, lt(tr, .3)); R(0, 48, w, 1, dk(tr, .3)); for (let x = 2; x < w - 2; x += 5) R(x, 49, 3, 2, dk(tr, .14)); R(0, 51, w, 2, '#00000028'); return 60; },
    win(c, x, y, row) { const { rng, tr } = c, lit = rng.chance(.3), gl = lit ? rng.pick(['#ffe9a8', '#ffd978', '#ffdcb0']) : rng.pick(['#3f4f74', '#34446a', '#4a5a80']);
      R(x - 2, y - 3, 20, 2, tr); R(x + 6, y - 4, 4, 2, dk(tr, .12)); R(x - 1, y - 1, 18, 25, tr); R(x + 1, y + 1, 14, 22, gl); R(x + 7, y + 1, 2, 22, tr); R(x + 1, y + 8, 14, 1, tr); R(x + 1, y + 15, 14, 1, tr);
      if (lit) R(x + 1, y + 1, 14, 3, lt(gl, .5)); else L(x + 3, y + 7, x + 6, y + 3, lt(gl, .3));
      const run = row % 3 === 0 && !c.climb, xa = run ? x - 7 : x - 2, bw = run ? 30 : 20; // en algunos pisos el balcón de hierro es corrido
      R(xa, y + 23, bw, 2, tr); R(xa, y + 25, bw, 1, '#00000030'); R(xa, y + 15, bw, 1, IR); for (let q = xa; q < xa + bw; q += 2) R(q, y + 16, 1, 7, IR); for (let q = xa + 2; q < xa + bw - 2; q += 6) R(q, y + 19, 3, 1, IR);
      if (rng.chance(.25)) for (let q = x; q < x + 15; q += 4) { EB(q, y + 12, 4, 4, '#3f8a4a'); P(q + 1, y + 12, '#e8455a'); P(q + 3, y + 13, '#ff8fab'); } }, // geranios
    back: { w: 40, dw: 40, h: 34, dh: 36, lit: .14,
      top(x, top, w, c, rng) { PG([[x, top], [x + 4, top - 10], [x + w - 4, top - 10], [x + w, top]], lt(c, .08)); R(x + 4, top - 10, w - 8, 1, lt(c, .22)); for (let q = x + 8; q < x + w - 10; q += 11) { R(q, top - 8, 5, 6, c); R(q + 1, top - 7, 3, 4, rng.chance(.3) ? '#ffd9a0' : dk(c, .22)); }
        const tx = x + 5 + rng.i(0, max(0, w - 26)); R(tx, top - 17, 16, 7, c); R(tx, top - 17, 16, 1, lt(c, .2)); for (let i = 0; i < 5; i++) R(tx + 1 + i * 3, top - 20 - (i % 2), 2, 3 + (i % 2), '#a8644e'); } }
  });

  /* ---------- Buenos Aires: terrazas con tanque, parrilla y ropa tendida ---------- */
  hz('parrilla', { f: () => [0, 1].map(k => S(13, 14, (w, h) => { // parrilla de ladrillo, con los chorizos al fuego
    R(1, 6, 11, h - 6, '#b86a4a'); R(1, 6, 2, h - 6, '#d08a62'); R(10, 6, 2, h - 6, '#8a4638'); for (const y of [9, 12]) R(1, y, 11, 1, '#8a4638'); R(4, 9, 5, h - 9, '#2b2440'); R(5, h - 2, 3, 2, '#ff8a2a'); P(6, h - 3, k ? '#ffe94d' : '#ff8a2a');
    R(0, 5, 13, 1, '#3a3442'); R(0, 4, 13, 1, '#8a8e9c'); for (const x of [2, 6, 10]) { R(x - 1, 3, 3, 1, '#c8452a'); P(x - 1, 3, '#e8755a'); } P(k ? 3 : 4, 1, '#c9c4d6'); P(k ? 8 : 7, 0, '#e4e8f0'); P(k ? 10 : 11, 2, '#c9c4d6');
  })), b: 'st', k: 0, s: 0, fps: 4 });
  Object.assign(ROOF_PROPS, {
    tanqueBA: () => ({ pl: [[0, 42, 22], [6, 36, 47]], cv: S(42, 53, (w, h) => { // el tanque de agua sobre su torre, con losa y baranda
      R(4, h - 22, 34, 22, '#e8dcc8'); R(4, h - 22, 3, 22, '#f6eedc'); R(34, h - 22, 4, 22, '#c8bca4'); for (let y = h - 15; y < h; y += 7) R(4, y, 34, 1, '#d0c4ac');
      R(15, h - 14, 12, 14, '#2f6a4a'); R(16, h - 13, 10, 13, '#3f8a5a'); for (let y = h - 11; y < h; y += 3) R(16, y, 10, 1, '#2f6a4a'); P(24, h - 6, '#ffd24a');
      R(8, h - 45, 26, 21, '#b8bcc8'); R(8, h - 45, 4, 21, '#dfe3ec'); R(29, h - 45, 5, 21, '#8a8e9c'); for (const y of [h - 38, h - 31]) R(8, y, 26, 1, '#8a8e9c'); R(14, h - 43, 2, 17, '#cfd3de');
      R(0, h - 24, 42, 3, '#b86a4a'); R(0, h - 24, 42, 1, ed()); for (let x = 1; x < 42; x += 5) R(x, h - 30, 1, 6, '#3a3442'); R(0, h - 30, 42, 1, '#3a3442');
      R(6, h - 47, 30, 3, '#8a8e9c'); R(6, h - 47, 30, 1, ed()); R(36, h - 44, 1, 20, '#c9c4d6'); R(40, h - 44, 1, 20, '#c9c4d6'); for (let y = h - 42; y < h - 24; y += 4) R(36, y, 5, 1, '#c9c4d6');
      R(19, 1, 2, 5, '#8a8e9c'); R(17, 0, 6, 2, '#b8bcc8'); /* el flotante */
    }) }),
    casetaBA: () => ({ pl: [[0, 34, 28]], cv: S(34, 28, (w, h) => { // salida de escalera encalada, con puerta de chapa verde
      R(0, 2, 34, h - 2, '#f0e8d8'); R(0, 2, 2, h - 2, '#fffaf0'); R(30, 2, 4, h - 2, '#d0c4ac'); R(0, 0, 34, 3, '#b86a4a'); R(0, 0, 34, 1, ed()); R(0, 2, 34, 1, '#8a4638'); for (let x = 3; x < 34; x += 5) P(x, 1, '#8a4638');
      R(6, 9, 11, h - 9, '#2f6a4a'); R(7, 10, 9, h - 10, '#3f8a5a'); for (let y = 12; y < h; y += 3) R(7, y, 9, 1, '#2f6a4a'); P(14, 19, '#ffd24a'); R(21, 8, 8, 7, '#2b2440'); R(22, 9, 6, 5, '#8fd6ff'); R(25, 9, 1, 5, '#2b2440'); EB(9, 4, 5, 4, '#ffd978');
    }) }),
    cartelBA: () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { // cartel de yerba
      for (const x of [8, 48]) { R(x, 18, 2, h - 18, '#5a546e'); L(x - 4, h - 1, x, h - 9, '#5a546e'); L(x + 5, h - 1, x + 1, h - 9, '#5a546e'); }
      R(0, 0, 58, 20, '#2b2440'); R(1, 1, 56, 18, '#2f8a4a'); R(1, 1, 56, 2, '#5ad08a'); EB(4, 7, 12, 11, '#8a5a3c'); EB(5, 8, 5, 5, '#b07a4a'); R(6, 6, 8, 2, '#c9c4d6'); EB(7, 4, 6, 3, '#9ad05a'); L(12, 6, 16, 2, '#e4e8f0'); P(16, 2, '#e4e8f0');
      txt('YERBA', 21, 5, '#fff'); txt('MICHI', 21, 12, '#ffe94d'); for (const x of [4, 20, 36, 52]) R(x, 0, 2, 1, '#ffe9a8');
    }) }),
    medianeraBA: () => mkMedianera({ wall: '#e8bfa8', line: '#d0a48c', hi: '#f4d4c0', sh: '#b88c74', cap: '#fff6e4', capS: '#d0c4ac', frame: '#fff6e4', plain: 1 }),
    salidaBA: () => mkSalida({ wall: '#f0e8d8', line: '#d0c4ac', cap: '#b86a4a', capS: '#8a4638', frame: '#fff6e4', door: '#3f8a5a', plain: 1 }),
    toldoBA: () => mkToldo('#2f8a4a'),
    pelopincho: () => ({ pl: [], cv: S(30, 11, (w, h) => { // la pileta de lona
      R(0, 3, 30, h - 3, '#2f6fd0'); R(0, 3, 30, 1, '#ffffff'); R(2, 4, 26, 3, '#8fd6ff'); R(4, 5, 5, 1, '#fff'); R(15, 5, 4, 1, '#fff'); for (const x of [0, 9, 19, 28]) R(x, 2, 2, h - 2, '#c9c4d6'); EB(20, 0, 6, 5, '#ffd23a'); P(25, 2, '#ff8a2a'); P(23, 1, INK);
    }) }),
    reposera: () => ({ pl: [], cv: S(26, 13, (w, h) => { // reposera, termo y mate
      L(2, h - 1, 13, 2, '#8a5a3c'); L(12, h - 1, 5, 6, '#8a5a3c'); L(4, 7, 11, 7, '#59b8ff', 2); L(11, 7, 14, 1, '#59b8ff', 2); P(6, 7, '#fff'); P(9, 7, '#fff'); P(13, 4, '#fff');
      R(18, 5, 3, h - 5, '#e8455a'); R(18, 4, 3, 1, '#c9c4d6'); R(19, 2, 1, 2, '#c9c4d6'); EB(22, 9, 4, 4, '#8a5a3c'); R(22, 9, 4, 1, '#9ad05a'); L(24, 9, 25, 6, '#e4e8f0');
    }) })
  });
  roofCity(8, { p: .6, secs: 26, st: 'ba', back: '#7388bd', lit: ['#566aa2', '#566aa2', '#8fa4d8'] }, {
    fe: 0, balc: ['paloma', 'gatoDormido'], walls: ['#e8dcc8', '#e8bfa8', '#cfd8e2', '#e6cf96', '#d8ccb8'], trim: '#fff6e4', lv: { aw: '#2f8a4a', flor: '#ff8fab' },
    hz: { chimenea: 'parrilla', basquet: 'futbol', vencejo: 'cotorraTecho', dronTecho: 'barrilete' },
    pr: { caseta: 'casetaBA', tanque: 'tanqueBA', cartel: 'cartelBA', medianera: 'medianeraBA', salida: 'salidaBA', toldo: 'toldoBA' },
    high: ['soga', 'soga', 'toldo', 'tanque', 'tanque', 'palomar', 'andamio', 'cartel'], cajas: ['caja', 'maceta', 'bolsas'], deco: ['pelopincho', 'reposera', 'antena', 'huerta', 'canos'],
    wall(c) { const { w, hh, wc } = c; R(0, 10, w, hh - 10, wc); for (let y = 14, k = 0; y < hh; y += 8, k++) { R(0, y, k % 2 ? 7 : 5, 7, lt(wc, .16)); R(w - (k % 2 ? 8 : 6), y, k % 2 ? 8 : 6, 7, dk(wc, .12)); } }, // esquinas almohadilladas
    crown(c) { const { w, tr, wc } = c, b = c.climb ? 4 : 7; // pretil con balaustres
      R(0, 0, w, 3, ed()); R(0, 3, w, b, dk(wc, .3)); for (let x = 1; x < w; x += 4) { R(x, 3, 2, b, tr); P(x, 3 + fl(b / 2), dk(tr, .16)); } R(-1, 3 + b, w + 2, 3, tr); R(0, 5 + b, w, 1, dk(tr, .3)); R(0, 6 + b, w, 2, '#00000028'); return c.climb ? 14 : 27; },
    win(c, x, y) { const { rng, tr } = c, G = '#3f7a5a', GD = '#2f5a44', st = rng.i(0, 3), lit = rng.chance(.2), gl = lit ? '#ffe9a8' : rng.pick(['#4a6a8a', '#3f5a7a']);
      R(x - 2, y - 3, 20, 2, tr); R(x - 1, y - 1, 18, 24, tr); R(x + 1, y + 1, 14, 21, gl); R(x + 7, y + 1, 2, 21, tr); if (!lit) L(x + 3, y + 8, x + 6, y + 3, lt(gl, .3));
      if (st <= 1) { const ph = st ? 21 : 10; R(x + 1, y + 1, 14, ph, G); for (let q = y + 2; q < y + ph; q += 2) R(x + 1, q, 14, 1, GD); R(x + 7, y + 1, 2, ph, GD); } // persiana baja o a medias
      else if (st === 2) { R(x - 5, y, 4, 22, G); R(x + 17, y, 4, 22, G); for (let q = y + 2; q < y + 21; q += 3) { R(x - 4, q, 2, 1, GD); R(x + 18, q, 2, 1, GD); } } // postigos abiertos
      if (rng.chance(.5)) { R(x - 5, y + 23, 26, 2, tr); R(x - 5, y + 25, 26, 1, '#00000030'); R(x - 5, y + 14, 26, 1, IR); for (let q = x - 5; q < x + 21; q += 2) R(q, y + 15, 1, 8, IR);
        if (rng.chance(.6)) { EB(x - 3, y + 10, 6, 6, '#3f8a4a'); EB(x + 13, y + 11, 6, 5, '#5aa85a'); P(x - 1, y + 10, '#ff8fab'); P(x + 15, y + 12, '#ffd23a'); } } // balcón con plantas
      else { R(x - 2, y + 23, 20, 2, tr); R(x - 2, y + 25, 20, 1, '#00000030');
        if (!c.climb && rng.chance(.45)) { R(x + 2, y + 27, 12, 7, '#e4e8f0'); R(x + 2, y + 27, 12, 1, '#fff'); EB(x + 3, y + 28, 5, 5, '#8a8e9c'); P(x + 5, y + 30, '#5a5e70'); R(x + 10, y + 29, 3, 1, '#8a8e9c'); R(x + 10, y + 31, 3, 1, '#8a8e9c'); R(x + 14, y + 30, 1, 9, '#6a6e7c'); } } }, // aire acondicionado
    back: { w: 30, dw: 44, h: 26, dh: 44, lit: .2,
      top(x, top, w, c, rng) { const r = rng.i(0, 9), tx = x + 4 + rng.i(0, max(0, w - 20));
        if (r < 5) { R(tx + 1, top - 5, 1, 5, c); R(tx + 8, top - 5, 1, 5, c); R(tx, top - 14, 10, 9, c); R(tx - 1, top - 15, 12, 1, lt(c, .2)); R(tx + 4, top - 17, 2, 2, c); } // tanque
        else if (r < 7 && w > 34) { EB(tx, top - 10, 16, 20, c); R(tx, top, 16, 4, c); R(tx + 7, top - 16, 2, 7, c); EB(tx + 5, top - 13, 6, 5, c); R(tx + 3, top - 6, 2, 1, lt(c, .2)); } // cúpula
        else { R(tx + 4, top - 13, 1, 13, c); R(tx + 1, top - 11, 7, 1, c); R(tx + 2, top - 8, 5, 1, c); } } }
  });

  /* ---------- Barcelona: azotea modernista, chimeneas con casco y trencadís ---------- */
  const TR = ['#59b8ff', '#ffd23a', '#f2a53a', '#5aa85a', '#e8455a', '#3f8ad0', '#ffffff'], ST = '#f3ead8', STS = '#d8c8a8', STD = '#b8a888';
  const chips = (list) => { for (const [x, y, c] of list) P(x, y, c); };
  hz('guerrero', { f: () => [S(13, 14, (w, h) => { // chimeneas con casco de guerrero, forradas de mosaico
    R(1, 7, 6, h - 7, ST); R(1, 7, 1, h - 7, '#fffaf0'); R(6, 7, 1, h - 7, STS); PG([[0, 8], [1, 2], [4, 0], [7, 2], [8, 8]], ST); R(2, 4, 2, 2, IR); R(5, 4, 2, 2, IR); P(4, 1, '#fffaf0'); R(7, 3, 1, 5, STS);
    R(9, 10, 4, h - 10, '#e6d8bd'); PG([[8, 11], [9, 7], [11, 6], [13, 8], [13, 11]], '#e6d8bd'); P(10, 9, IR); P(12, 9, IR); R(12, 10, 1, h - 10, STS);
    chips([[2, 10, '#59b8ff'], [5, 12, '#f2a53a'], [3, 12, '#5aa85a'], [10, 12, '#e8455a'], [4, 9, '#ffd23a']]);
  })], b: 'st', k: 0, s: 0 });
  hz('respiradero', { f: () => [S(20, 13, (w, h) => { // respiradero ondulado de mosaico blanco
    PG([[0, h], [0, 6], [3, 3], [7, 5], [10, 2], [14, 5], [17, 3], [20, 6], [20, h]], ST); R(0, h - 2, 20, 2, STS); R(18, 6, 2, h - 6, STS); EB(7, 6, 6, 5, IR); EB(8, 7, 4, 3, '#4a4458');
    chips([[2, 7, '#59b8ff'], [4, 10, '#f2a53a'], [15, 7, '#5aa85a'], [16, 10, '#e8455a'], [14, 10, '#59b8ff'], [3, 5, '#ffd23a'], [17, 5, '#ffd23a'], [10, 3, '#e8455a']]);
  })], b: 'st', k: 0, s: 1 });
  Object.assign(ROOF_PROPS, {
    badalot: () => ({ pl: [[0, 42, 22], [6, 36, 47]], cv: S(42, 53, (w, h) => { // la torre de la escalera, retorcida y forrada de mosaico
      PG([[0, h], [0, h - 20], [3, h - 23], [39, h - 23], [42, h - 20], [42, h]], ST); R(38, h - 20, 4, 20, STS);
      PG([[14, h], [15, h - 9], [18, h - 15], [21, h - 17], [24, h - 15], [27, h - 9], [28, h]], IR); PG([[16, h], [17, h - 8], [21, h - 14], [25, h - 8], [26, h]], '#4a4458'); R(20, h - 6, 2, 6, '#ffd978');
      PG([[6, h - 24], [8, h - 45], [34, h - 45], [36, h - 24]], ST); for (let k = 0; k < 5; k++) L(7 + k * 6, h - 25, 12 + k * 6, h - 45, STS); PG([[31, h - 45], [34, h - 45], [36, h - 24], [33, h - 24]], STS);
      EB(17, h - 40, 8, 10, IR); EB(18, h - 39, 6, 8, '#59b8ff'); R(21, h - 39, 1, 8, IR);
      R(0, h - 24, 42, 2, ST); R(0, h - 24, 42, 1, ed()); R(0, h - 22, 42, 1, STD); R(6, h - 47, 30, 2, ST); R(6, h - 47, 30, 1, ed()); R(6, h - 45, 30, 1, STD);
      for (let x = 2; x < 41; x += 3) P(x, h - 23, TR[(x * 7) % 6]); for (let x = 8; x < 35; x += 3) P(x, h - 46, TR[(x * 5) % 6]);
      chips([[4, h - 12, '#59b8ff'], [9, h - 6, '#ffd23a'], [33, h - 9, '#5aa85a'], [36, h - 15, '#e8455a'], [11, h - 30, '#f2a53a'], [28, h - 33, '#59b8ff'], [13, h - 38, '#5aa85a']]);
      R(20, 0, 2, 6, ST); R(17, 2, 8, 2, ST); P(20, 0, '#ffd23a'); /* la cruz de cuatro brazos */
    }) }),
    arcoBCN: () => ({ pl: [[0, 34, 28]], cv: S(34, 28, (w, h) => { // caseta de mosaico con puerta en arco
      R(0, 2, 34, h - 2, ST); R(0, 2, 2, h - 2, '#fffaf0'); R(30, 2, 4, h - 2, STS); R(0, 0, 34, 3, ST); R(0, 0, 34, 1, ed()); for (let x = 1; x < 33; x += 2) P(x, 3 + (x % 4 ? 0 : 1), TR[(x * 3) % 6]); R(0, 5, 34, 1, STD);
      PG([[5, h], [6, h - 11], [9, h - 17], [12, h - 19], [15, h - 17], [18, h - 11], [19, h]], IR); PG([[7, h], [8, h - 10], [12, h - 16], [16, h - 10], [17, h]], '#4a5a8a'); P(15, h - 7, '#ffd24a');
      EB(22, 9, 8, 8, IR); EB(23, 10, 6, 6, '#59b8ff'); R(26, 10, 1, 6, IR); R(23, 13, 6, 1, IR); chips([[3, 12, '#59b8ff'], [24, 22, '#ffd23a'], [28, 20, '#e8455a'], [2, 22, '#5aa85a']]);
    }) }),
    pontBCN: () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { // puente de arcos de mosaico: se cruza por arriba
      for (const x of [0, 19, 38]) { R(x, 6, 3, h - 6, ST); R(x + 17, 6, 3, h - 6, STS); R(x + 3, 6, 14, 3, ST);
        PG([[x + 3, 6], [x + 10, 6], [x + 10, 9], [x + 7, 12], [x + 5, 18], [x + 4, 26], [x + 3, 26]], ST); PG([[x + 17, 6], [x + 10, 6], [x + 10, 9], [x + 13, 12], [x + 15, 18], [x + 16, 26], [x + 17, 26]], STS); }
      R(0, 0, 58, 6, ST); R(0, 0, 58, 1, ed()); R(0, 5, 58, 1, STD); for (let x = 1; x < 57; x += 2) P(x, 2 + (x % 4 ? 0 : 1), TR[(x * 3) % 6]);
      chips([[1, 14, '#59b8ff'], [20, 20, '#ffd23a'], [39, 16, '#5aa85a'], [56, 22, '#e8455a'], [1, 30, '#f2a53a'], [39, 32, '#59b8ff']]);
    }) }),
    medianeraBCN: () => mkMedianera({ wall: '#f0d8a0', line: '#d8bc80', hi: '#fae8bc', sh: '#c8ac70', cap: ST, capS: STS, frame: '#fff4e0', shut: '#3f8a5a', shutD: '#2f6a44', plain: 1 }),
    salidaBCN: () => mkSalida({ wall: ST, line: STS, cap: '#59b8ff', capS: '#3f8ad0', frame: '#fff4e0', door: '#4a5a8a', plain: 1 }),
    toldoBCN: () => mkToldo('#e8455a', '#ffd23a'),
    drac: () => ({ pl: [], cv: S(26, 10, (w, h) => { // lagarto de mosaico
      EB(5, 3, 15, 7, '#59b8ff'); EB(0, 4, 8, 6, '#3f8ad0'); L(18, 7, 25, 9, '#3f8ad0', 2); R(6, h - 1, 3, 1, '#f2a53a'); R(15, h - 1, 3, 1, '#f2a53a'); P(2, 6, INK); P(1, 8, '#e8455a');
      chips([[7, 5, '#ffd23a'], [10, 4, '#f2a53a'], [13, 6, '#5aa85a'], [16, 5, '#ffd23a'], [9, 7, '#ffffff'], [12, 4, '#ffffff'], [15, 7, '#e8455a'], [20, 8, '#ffd23a']]);
    }) }),
    bancoBCN: () => ({ pl: [], cv: S(40, 10, (w, h) => { // banco ondulado
      PG([[0, h], [0, 4], [4, 2], [9, 4], [14, 2], [19, 4], [24, 2], [29, 4], [34, 2], [40, 4], [40, h]], ST); R(0, 6, 40, 1, STS); R(0, h - 2, 40, 2, STS);
      for (let x = 1; x < 39; x += 2) P(x, 4 + (x % 5 ? 1 : 0), TR[(x * 3) % 6]); for (let x = 3; x < 38; x += 5) P(x, h - 3, TR[(x * 7) % 6]);
    }) })
  });
  roofCity(18, { p: .6, secs: 26, st: 'bcn', back: '#58a3c4', lit: ['#3c82a6', '#3c82a6', '#8fd0e8'] }, {
    fe: 0, balc: ['paloma', 'gatoDormido'], walls: ['#f0d8a0', '#e8c4b0', '#b8e0d8', '#e8dcc0', '#d8c8e0'], trim: '#fff4e0', lv: { aw: '#e8455a', aw2: '#ffd23a', curl: 1, flor: '#e8455a' },
    hz: { chimenea: 'guerrero', aireTecho: 'respiradero', basquet: 'futbol', halconTecho: 'gaviotaTecho', vencejo: 'cotorraTecho' },
    pr: { caseta: 'arcoBCN', tanque: 'badalot', cartel: 'pontBCN', medianera: 'medianeraBCN', salida: 'salidaBCN', toldo: 'toldoBCN' },
    statics: ['chim', 'chim', 'aire', 'aire', 'vapor', 'cajas', 'ventana', 'cable'], high: ['soga', 'toldo', 'tanque', 'tanque', 'palomar', 'andamio', 'cartel', 'cartel'], cajas: ['maceta', 'caja', 'cono'], deco: ['drac', 'bancoBCN', 'huerta', 'antena'],
    wall(c) { const { w, hh, wc } = c, d = lt(wc, .24); R(0, 10, w, hh - 10, wc); for (let y = 16, k = 0; y < hh; y += 9, k++) for (let x = 6 + (k % 2) * 6; x < w - 4; x += 12) { P(x, y, d); P(x - 1, y + 1, d); P(x + 1, y + 1, d); P(x, y + 2, d); } R(0, 10, 3, hh, lt(wc, .1)); R(w - 4, 10, 4, hh, dk(wc, .16)); }, // esgrafiado
    crown(c) { const { w, tr, rng } = c;
      if (!c.climb) for (let x = 0; x < w; x += 12) { EB(x, 5, 12, 12, tr); EB(x + 4, 11, 4, 4, rng.pick(TR)); } // festón
      R(0, 0, w, 3, ed()); R(0, 3, w, 5, '#fff8ea'); for (let x = 0; x < w; x += 2) for (const y of [3, 5]) if (rng.chance(.75)) R(x, y + (x % 4 ? 0 : 1), 2, 2, rng.pick(TR)); R(0, 8, w, 2, tr); R(0, 9, w, 1, dk(tr, .25));
      if (c.climb) { R(0, 10, w, 2, '#00000028'); return 14; } R(0, 17, w, 1, '#00000020'); return 30; },
    win(c, x, y) { const { rng, tr } = c, lit = rng.chance(.15), gl = lit ? '#ffe9a8' : rng.pick(['#3f6a8a', '#4a7a9a', '#35607e']), bl = rng.chance(.4), PV = '#3f8a5a', PD = '#2f6a44';
      EB(x - 1, y - 4, 18, 14, tr); R(x - 1, y + 3, 18, 20, tr); EB(x + 1, y - 2, 14, 12, gl); R(x + 1, y + 4, 14, 18, gl); R(x + 7, y - 2, 2, 24, tr); R(x + 1, y + 6, 14, 1, tr); if (!lit) L(x + 3, y + 11, x + 6, y + 7, lt(gl, .3));
      if (bl) { R(x + 1, y + 2, 14, 11, PV); for (let q = y + 3; q < y + 13; q += 2) R(x + 1, q, 14, 1, PD); }
      R(x - 5, y + 23, 26, 2, tr); R(x - 5, y + 25, 26, 1, '#00000030'); R(x - 6, y + 13, 28, 1, IR); R(x - 6, y + 19, 28, 1, IR); for (let q = x - 5; q < x + 21; q += 3) { R(q, y + 14, 1, 5, IR); R(q + (q < x + 8 ? -1 : 1), y + 19, 1, 4, IR); } // balcón panzón de hierro
      if (bl) { R(x, y + 12, 16, 9, PV); for (let q = y + 13; q < y + 21; q += 2) R(x, q, 16, 1, PD); R(x, y + 21, 16, 1, '#8a5a3c'); } // la persiana, colgada por fuera de la baranda
      else if (rng.chance(.45)) { EB(x - 4, y + 9, 6, 5, '#5aa85a'); EB(x + 14, y + 9, 6, 5, '#3f8a4a'); P(x - 2, y + 9, '#e8455a'); P(x + 16, y + 10, '#ffd23a'); } },
    back: { w: 30, dw: 40, h: 24, dh: 40, lit: .2,
      top(x, top, w, c, rng) { const r = rng.i(0, 9), tx = x + 4 + rng.i(0, max(0, w - 22));
        if (r < 4) for (let i = 0; i < 3; i++) { const q = tx + i * 5, hh2 = 8 + (i % 2) * 3; R(q + 1, top - hh2, 2, hh2, c); PG([[q, top - hh2], [q + 1, top - hh2 - 4], [q + 3, top - hh2 - 4], [q + 4, top - hh2]], c); P(q + 2, top - hh2 - 2, lt(c, .3)); } // chimeneas con casco
        else if (r < 6) { PG([[tx, top], [tx + 2, top - 13], [tx + 10, top - 13], [tx + 12, top]], c); R(tx + 5, top - 18, 2, 5, c); R(tx + 3, top - 16, 6, 2, c); } // torre de escalera con su cruz
        else if (r < 8) { R(tx + 5, top - 16, 2, 16, c); for (const [a, b] of [[-5, -3], [5, -3], [-4, 2], [4, 2], [0, -5]]) L(tx + 6, top - 16, tx + 6 + a, top - 16 + b, c, 2); } // palmera
        else R(tx, top - 7, 14, 7, c); } }
  });

  /* ---------- Tokio: carteles de neón, compresores, cables y un santuario en la terraza ---------- */
  const NEON = ['#ff5ab4', '#59d0ff', '#ffe94d', '#7dff8a'];
  hz('ventTokio', { f: () => [S(13, 14, (w, h) => { // ventilador de techo, de acero
    R(4, 7, 5, h - 7, '#8a8e9c'); R(4, 7, 1, h - 7, '#c9c4d6'); R(8, 7, 1, h - 7, '#5a5e70'); R(2, h - 2, 9, 2, '#5a5e70'); EB(0, 0, 13, 9, '#b8bcc8'); R(0, 5, 13, 2, '#6a6e7c'); R(3, 1, 5, 1, '#e4e8f0'); for (let x = 1; x < 12; x += 2) P(x, 6, '#3a3e50'); P(6, 0, '#ff5a5a');
  })], b: 'st', k: 0, s: 0 });
  Object.assign(ROOF_PROPS, {
    tanqueTokio: () => ({ pl: [[0, 42, 22], [6, 36, 47]], cv: S(42, 53, (w, h) => { // tanque de paneles sobre estructura de acero
      for (const x of [8, 32]) R(x, h - 22, 2, 22, '#5a546e'); L(9, h - 20, 32, h - 2, '#5a546e'); L(32, h - 20, 9, h - 2, '#5a546e'); R(4, h - 4, 34, 4, '#3a3e50');
      R(7, h - 46, 28, 22, '#e8e4d4'); R(7, h - 46, 28, 1, '#fffaf0'); R(31, h - 45, 4, 21, '#c0bca8'); for (const x of [14, 21, 28]) R(x, h - 46, 1, 22, '#b0ac98'); for (const y of [h - 39, h - 32]) R(7, y, 28, 1, '#b0ac98');
      for (const x of [10, 17, 24]) for (const y of [h - 43, h - 36, h - 29]) { P(x, y, '#fffaf0'); P(x + 1, y + 1, '#c0bca8'); }
      R(0, h - 24, 42, 3, '#6a6480'); R(0, h - 24, 42, 1, ed()); for (let x = 1; x < 42; x += 5) R(x, h - 30, 1, 6, '#5a546e'); R(0, h - 30, 42, 1, '#5a546e');
      R(6, h - 47, 30, 2, '#8a8e9c'); R(6, h - 47, 30, 1, ed()); R(36, h - 44, 1, 20, '#c9c4d6'); R(40, h - 44, 1, 20, '#c9c4d6'); for (let y = h - 42; y < h - 24; y += 4) R(36, y, 5, 1, '#c9c4d6');
      R(20, 1, 1, 5, '#8a8e9c'); EB(19, 0, 3, 3, '#ff5a5a'); /* luz roja */
    }) }),
    expendedoras: () => ({ pl: [[0, 34, 28]], cv: S(34, 28, (w, h) => { // dos máquinas expendedoras encendidas
      const m = (x, c, hi, d) => { R(x, 2, 17, h - 2, c); R(x, 2, 17, 1, hi); R(x + 15, 3, 2, h - 3, d); R(x + 2, 5, 12, 12, '#1a1030'); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) R(x + 3 + i * 3, 6 + j * 4, 2, 3, ['#59d0ff', '#ffe94d', '#7dff8a', '#ff8fab'][(i + j) % 4]); R(x + 2, 18, 8, 3, '#fff'); R(x + 12, 18, 2, 4, '#2b2440'); R(x + 2, 23, 12, 3, d); };
      m(0, '#e03a3a', '#ff7a7a', '#8a2020'); m(17, '#e8ecf4', '#ffffff', '#8fa0c0'); R(0, 0, 34, 3, '#3a3348'); R(0, 0, 34, 1, ed()); R(16, 3, 1, h - 3, '#2b2440');
    }) }),
    neonTokio: () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { // cartel de neón: «ramen» y «gato»
      for (const x of [8, 48]) { R(x, 18, 2, h - 18, '#5a546e'); L(x - 4, h - 1, x, h - 9, '#5a546e'); L(x + 5, h - 1, x + 1, h - 9, '#5a546e'); }
      R(0, 0, 58, 20, '#2b2440'); R(1, 1, 56, 18, '#140c2a'); R(2, 2, 54, 1, '#ff5ab4'); R(2, 17, 54, 1, '#ff5ab4'); R(2, 2, 1, 16, '#ff5ab4'); R(55, 2, 1, 16, '#ff5ab4'); R(0, 0, 58, 1, ed());
      [...'ラーメン'].forEach((ch, k) => kana(ch, 5 + k * 8, 5, '#ff8ad0')); R(37, 4, 1, 12, '#59d0ff'); [...'ネコ'].forEach((ch, k) => kana(ch, 40 + k * 8, 5, '#8dfff6'));
    }) }),
    santuario: () => ({ pl: [[1, 35, 27]], loft: 1, cv: S(36, 34, (w, h) => { // santuario de terraza con su torii: por la viga de arriba se camina, y los cuervos salen volando
      const r = '#e03a3a', d = '#a82020';
      R(13, h - 4, 10, 4, '#8a8e9c'); R(13, h - 4, 10, 1, '#c9c4d6'); R(14, h - 12, 8, 8, '#b07a4a'); R(16, h - 10, 4, 6, '#2b2440'); P(18, h - 7, '#ffd24a'); PG([[11, h - 12], [18, h - 17], [25, h - 12]], '#3f7a5a'); R(11, h - 12, 14, 1, '#2f5a44');
      for (const x of [5, 28]) { R(x, 9, 3, h - 9, r); R(x + 2, 9, 1, h - 9, d); R(x - 1, h - 3, 5, 3, '#3a3348'); } R(3, 13, 30, 2, r); R(3, 14, 30, 1, d);
      R(0, 6, 36, 2, '#2b2440'); R(1, 6, 34, 1, ed()); R(1, 8, 34, 2, r); R(1, 9, 34, 1, d); P(0, 5, '#2b2440'); P(35, 5, '#2b2440');
      R(8, 16, 20, 1, '#f4e8c8'); for (const x of [11, 17, 23]) { P(x, 17, '#fff'); P(x + 1, 18, '#fff'); P(x, 19, '#fff'); }
    }) }),
    medianeraTokio: () => mkMedianera({ wall: '#4a4668', line: '#3a3656', hi: '#5e5a80', sh: '#2f2c48', cap: '#8a8e9c', capS: '#5a5e70', frame: '#6a6890', shut: '#3a4aa0', shutD: '#2a3680', plain: 1 }),
    salidaTokio: () => mkSalida({ wall: '#56607e', line: '#444e6a', cap: '#8a8e9c', capS: '#5a5e70', frame: '#c9c4d6', door: '#8a8e9c', plain: 1 }),
    toldoTokio: () => mkToldo('#3a4aa0'),
    farolitos: () => ({ pl: [], cv: S(36, 17, (w, h) => { // guirnalda de faroles de papel
      R(1, 0, 1, h, '#5a546e'); R(34, 0, 1, h, '#5a546e'); L(1, 1, 18, 5, '#2b2440'); L(18, 5, 34, 1, '#2b2440');
      for (const [x, y] of [[5, 3], [11, 5], [17, 6], [23, 5], [29, 3]]) { R(x, y, 4, 6, '#e03a3a'); R(x, y, 4, 1, '#2b2440'); R(x, y + 5, 4, 1, '#2b2440'); R(x + 1, y + 2, 2, 2, '#ffe94d'); }
    }) }),
    bonsai: () => ({ pl: [], cv: S(16, 14, (w, h) => { // bonsái en su maceta
      R(3, h - 4, 10, 4, '#3a4aa0'); R(3, h - 4, 10, 1, '#6a7ad0'); R(2, h - 5, 12, 1, '#2a3680'); L(8, h - 5, 6, h - 9, '#6a4028', 2); L(6, h - 9, 10, h - 11, '#6a4028'); EB(0, 2, 9, 5, '#3f8a4a'); EB(7, 0, 9, 5, '#5aa85a'); EB(4, 5, 6, 3, '#3f8a4a');
    }) })
  });
  roofCity(21, { p: .6, secs: 26, st: 'tokio', back: '#1d1750', lit: ['#ff5ab4', '#59d0ff', '#ffe94d', '#ffe9a8', '#ffe9a8', '#bfe8ff'] }, {
    fe: .65, loft: 'cuervo', balc: ['maneki', 'paloma'], walls: ['#3a3f5e', '#4a4668', '#2f3552', '#5a5070', '#56607e'], trim: '#6a6890', lv: { aw: '#3a4aa0', panel: '#7a86a8' },
    hz: { chimenea: 'ventTokio', basquet: 'robotin', halconTecho: 'cuervoTecho' },
    pr: { caseta: 'expendedoras', tanque: 'tanqueTokio', cartel: 'neonTokio', palomar: 'santuario', medianera: 'medianeraTokio', salida: 'salidaTokio', toldo: 'toldoTokio' },
    statics: ['aire', 'aire', 'cable', 'cable', 'chim', 'vapor', 'cajas', 'ventana'], enemies: ['dron', 'dron', 'halcon', 'gato', 'rata', 'vencejo', 'basquet', 'palomas'], high: ['soga', 'toldo', 'tanque', 'palomar', 'palomar', 'andamio', 'cartel', 'cartel'],
    cajas: ['maneki', 'cono', 'caja'], deco: ['farolitos', 'bonsai', 'antena', 'canos', 'claraboya'],
    wall(c) { const { w, hh, wc } = c; R(0, 10, w, hh - 10, wc); for (let y = 15; y < hh; y += 5) R(0, y, w, 1, dk(wc, .09)); for (let x = 9; x < w; x += 10) R(x, 10, 1, hh, dk(wc, .09)); R(0, 10, 3, hh, lt(wc, .12)); R(w - 4, 10, 4, hh, dk(wc, .22)); }, // azulejos
    crown(c) { const { w, tr } = c; R(0, 0, w, 3, ed()); R(0, 3, w, 4, '#8a8e9c'); R(0, 3, w, 1, '#c9c4d6'); for (let x = 5; x < w; x += 12) R(x, 4, 1, 3, '#5a5e70'); R(-1, 7, w + 2, 3, dk(tr, .2)); R(0, 10, w, 2, '#00000030'); return c.climb ? 14 : 22; },
    win(c, x, y) { const { rng, tr } = c, fr = '#23263c', lit = rng.chance(.55), gl = lit ? rng.pick(['#bfe8ff', '#ffe9a8', '#fff0c0', '#ff9ad0', '#8dfff6', '#ffe9a8']) : rng.pick(['#1c2038', '#232a48']);
      R(x - 3, y - 1, 22, 15, fr); R(x - 2, y, 20, 13, gl); R(x + 4, y, 1, 13, fr); R(x + 11, y, 1, 13, fr);
      if (lit) { if (rng.chance(.5)) for (let q = y + 1; q < y + 8; q += 2) R(x - 2, q, 20, 1, dk(gl, .18)); else { R(x + 6, y + 6, 4, 7, dk(gl, .45)); EB(x + 6, y + 3, 4, 4, dk(gl, .45)); } } else L(x, y + 6, x + 3, y + 2, lt(gl, .25));
      R(x - 4, y + 14, 24, 1, tr);
      if (rng.chance(.4)) { R(x, y + 16, 12, 8, '#b8bcc8'); R(x, y + 16, 12, 1, '#e4e8f0'); EB(x + 1, y + 17, 6, 6, '#5a5e70'); EB(x + 3, y + 19, 2, 2, '#8a8e9c'); for (const q of [18, 20, 22]) R(x + 9, y + q, 2, 1, '#5a5e70'); R(x - 1, y + 24, 14, 1, fr); R(x + 13, y + 18, 1, 12, '#6a6e7c'); } }, // compresor en su ménsula
    extra(c) { const { w, hh, rng, x0, n, pitch, y0, fh } = c, from = c.climb ? ce((c.climb.cw - x0) / pitch) + 1 : 0; // carteles verticales de neón, lejos de la zona de subida
      for (let i = from; i < n - 1; i++) if (rng.chance(.4)) { const word = rng.pick(['ラーメン', 'ネコ', 'ネコ', 'メン']), col = rng.pick(NEON), sx = x0 + i * pitch + 19, sy = y0 + 2 + rng.i(0, 1) * fh, len = word.length * 10 + 3;
        R(sx - 3, sy + 3, 3, 1, '#5a5e70'); R(sx - 3, sy + len - 4, 3, 1, '#5a5e70'); R(sx, sy, 9, len, '#140c2a'); R(sx, sy, 9, 1, col); R(sx, sy + len - 1, 9, 1, col); R(sx, sy, 1, len, dk(col, .35)); R(sx + 8, sy, 1, len, dk(col, .35));
        [...word].forEach((ch, k) => { const yy = sy + 2 + k * 10; if (ch === 'ー') R(sx + 4, yy + 1, 1, 7, col); else kana(ch, sx + 1, yy, col); }); }
      R(w - 9, 10, 2, hh, '#565a72'); for (let y = 30; y < hh; y += 40) R(w - 10, y, 4, 2, '#3a3e50'); },
    back: { w: 24, dw: 30, h: 38, dh: 46, lit: .34, gap: 5,
      top(x, top, w, c, rng) { const r = rng.i(0, 9), tx = x + 2 + rng.i(0, max(0, w - 24));
        if (r < 4 && w > 26) { R(tx + 3, top - 4, 1, 4, c); R(tx + 17, top - 4, 1, 4, c); R(tx, top - 15, 22, 11, c); R(tx + 1, top - 14, 20, 9, rng.pick(['#b03a8a', '#2f8ab8', '#b89a30', '#3a9a6a'])); R(tx + 3, top - 11, 16, 1, '#ffffff60'); R(tx + 3, top - 8, 10, 1, '#ffffff60'); } // cartel luminoso
        else if (r < 7) { R(tx + 4, top - 18, 1, 18, c); R(tx + 2, top - 13, 5, 1, c); R(tx + 3, top - 9, 3, 1, c); P(tx + 4, top - 19, '#ff5a5a'); } // antena con luz roja
        else R(tx, top - 6, 10, 6, c); } }
  });

  /* ============ segunda tanda: La Habana, Ciudad de México, El Cairo, Estambul, Londres y Roma ============ */
  // ventana con opciones: arco, vitral de medio punto, postigos, balcón, jardinera, reja, guillotina, celosía de madera, aire acondicionado
  const mkWin = o => (c, x, y) => { const { rng, tr } = c, lit = rng.chance(o.lit ?? .2), gl = lit ? rng.pick(o.litC || ['#ffe9a8', '#ffd978']) : rng.pick(o.glass || ['#4a6a8a', '#3f5a7a']), fr = o.frame || tr, sc = o.shut ? rng.pick(o.shut) : null, st = rng.i(0, 3), top = o.arch ? 4 : 1;
    if (o.mash && rng.chance(o.mash)) { const m = '#8a5a3c', md = '#5a3418'; R(x - 3, y - 2, 22, 27, md); R(x - 2, y - 1, 20, 25, m); for (let q = 0; q < 20; q += 2) for (let v = 0; v < 24; v += 2) if ((q + v) % 4 === 0) P(x - 2 + q, y + v, md); R(x - 4, y - 3, 24, 2, m); R(x - 4, y + 24, 24, 2, m); R(x + 3, y + 8, 10, 8, md); R(x + 4, y + 9, 8, 6, '#2b2440'); return; }
    if (o.arch) { EB(x - 1, y - 4, 18, 14, fr); R(x - 1, y + 3, 18, 20, fr); EB(x + 1, y - 2, 14, 12, gl); R(x + 1, y + 4, 14, 18, gl); if (o.fan) { R(x + 2, y, 4, 4, '#e8455a'); R(x + 6, y - 1, 4, 5, '#ffd23a'); R(x + 10, y, 4, 4, '#3f8ad0'); } R(x + 1, y + 4, 14, 1, fr); }
    else { R(x - 2, y - 3, 20, 2, o.lintel || fr); R(x - 1, y - 1, 18, 24, fr); R(x + 1, y + 1, 14, 21, gl); }
    R(x + 7, y + top, 2, 22 - top, fr); if (o.sash) { R(x + 1, y + 11, 14, 1, fr); R(x + 4, y + 1, 1, 21, fr); R(x + 11, y + 1, 1, 21, fr); R(x + 1, y + 6, 14, 1, fr); R(x + 1, y + 16, 14, 1, fr); }
    if (lit) R(x + 1, y + top + 1, 14, 2, lt(gl, .5)); else L(x + 3, y + 10, x + 6, y + 6, lt(gl, .3));
    if (sc) { const sd = dk(sc, .25);
      if (st <= 1) { const ph = st ? 21 - top : 9; R(x + 1, y + top + 1, 14, ph, sc); for (let q = y + top + 2; q < y + top + ph; q += 2) R(x + 1, q, 14, 1, sd); R(x + 7, y + top + 1, 2, ph, sd); }
      else if (st === 2) { R(x - 5, y + top - 1, 4, 23 - top, sc); R(x + 17, y + top - 1, 4, 23 - top, sc); for (let q = y + top + 1; q < y + 21; q += 3) { R(x - 4, q, 2, 1, sd); R(x + 18, q, 2, 1, sd); } } }
    if (o.grille && st === 3) { for (let q = x + 2; q < x + 15; q += 3) R(q, y + 2, 1, 20, IR); R(x + 1, y + 7, 14, 1, IR); R(x + 1, y + 15, 14, 1, IR); } // reja de hierro
    if (rng.chance(o.balc ?? 0)) { R(x - 5, y + 23, 26, 2, tr); R(x - 5, y + 25, 26, 1, '#00000030'); R(x - 5, y + 14, 26, 1, IR); for (let q = x - 5; q < x + 21; q += 2) R(q, y + 15, 1, 8, IR);
      if (rng.chance(.6)) { EB(x - 3, y + 10, 6, 6, '#3f8a4a'); EB(x + 13, y + 11, 6, 5, '#5aa85a'); P(x - 1, y + 10, o.flor || '#ff8fab'); P(x + 15, y + 12, '#ffd23a'); } }
    else { R(x - 2, y + 23, 20, 2, tr); R(x - 2, y + 25, 20, 1, '#00000030');
      if (rng.chance(o.box ?? 0)) { R(x - 1, y + 20, 18, 3, '#8a5a3c'); for (let q = x; q < x + 16; q += 4) { EB(q, y + 16, 5, 5, q % 8 ? '#3f8a4a' : '#5aa85a'); P(q + 2, y + 16, o.flor || '#ff8fab'); } }
      else if (!c.climb && rng.chance(o.ac ?? 0)) { R(x + 2, y + 27, 12, 7, '#e4e8f0'); R(x + 2, y + 27, 12, 1, '#fff'); EB(x + 3, y + 28, 5, 5, '#8a8e9c'); R(x + 10, y + 29, 3, 1, '#8a8e9c'); R(x + 10, y + 31, 3, 1, '#8a8e9c'); R(x + 14, y + 30, 1, 9, '#6a6e7c'); } } };
  // revoque con manchas del tiempo
  const stucco = (n, extra) => c => { const { w, hh, wc, rng } = c; R(0, 10, w, hh - 10, wc); for (let i = 0; i < w * n / 100; i++) { const x = rng.i(0, w - 12), y = rng.i(14, hh - 14); EB(x, y, rng.i(6, 16), rng.i(3, 7), rng.chance(.5) ? dk(wc, .06) : lt(wc, .1)); } if (extra) extra(c); R(0, 10, 3, hh, lt(wc, .1)); R(w - 4, 10, 4, hh, dk(wc, .16)); };
  // remate de tejas (o pizarra): n hileras y abajo una cornisa
  const tejas = (a, d, rows) => c => { const { w, tr } = c, n = c.climb ? 1 : (rows || 3); R(0, 0, w, 3, ed()); for (let r = 0; r < n; r++) { const y = 3 + r * 4; R(0, y, w, 4, a); R(0, y + 3, w, 1, d); for (let x = (r % 2) * 3; x < w; x += 6) { R(x, y, 1, 3, d); P(x + 3, y + 1, lt(a, .2)); } }
    const y = 3 + n * 4; R(-1, y, w + 2, 3, tr); R(0, y, w, 1, lt(tr, .3)); R(0, y + 2, w, 1, dk(tr, .3)); R(0, y + 3, w, 2, '#00000028'); return c.climb ? 14 : y + (rows ? 9 : 13); };
  const balaustres = c => { const { w, tr, wc } = c, b = c.climb ? 4 : 7; R(0, 0, w, 3, ed()); R(0, 3, w, b, dk(wc, .3)); for (let x = 1; x < w; x += 4) { R(x, 3, 2, b, tr); P(x, 3 + fl(b / 2), dk(tr, .16)); } R(-1, 3 + b, w + 2, 3, tr); R(0, 5 + b, w, 1, dk(tr, .3)); R(0, 6 + b, w, 2, '#00000028'); return c.climb ? 14 : 27; };
  const kite = (id, a, b, tail) => hz(id, { f: () => [0, 1].map(k => S(11, 19, (w, h) => { // barrilete: pasa a la altura de un salto; si lo reventás, suelta monedas
    PG([[5, 0], [11, 5], [5, 12], [0, 5]], a); PG([[5, 0], [11, 5], [5, 5]], b); PG([[0, 5], [5, 5], [5, 12]], b); R(5, 0, 1, 12, '#8a5a3c'); R(0, 5, 11, 1, '#8a5a3c'); EB(4, 4, 3, 3, '#ffd23a');
    L(5, 12, k ? 7 : 4, 15, '#fff8f0'); L(k ? 7 : 4, 15, 5, 19, '#fff8f0'); P(k ? 7 : 3, 15, tail); P(k ? 5 : 6, 18, tail);
  })), b: 'fl', v: 22, y: [6, 9], ry: 6, hb: [8, 5], by: 9, amp: 2, k: 'smash', s: 1, coins: 3, fps: 3 }); /* la parte que lastima queda por debajo de las sogas: quien camina por arriba no lo toca, igual que con el dron */
  kite('barrilete', '#3fa0f0', '#ffffff', '#e8455a'); kite('papalote', '#e8455a', '#3f6fd0', '#ffffff'); kite('papaloteMX', '#f06a8a', '#ffd23a', '#3fa8d8'); kite('cometaCairo', '#e03a3a', '#2b2440', '#ffffff');
  const legs = (h, c) => { for (const x of [8, 48]) { R(x, 18, 2, h - 18, c); L(x - 4, h - 1, x, h - 9, c); L(x + 5, h - 1, x + 1, h - 9, c); } };
  const hut = (wall, sh, hi, cap, capS, door, doorD, extra) => () => ({ pl: [[0, 34, 28]], cv: S(34, 28, (w, h) => { // caseta de escalera con los colores de la ciudad
    R(0, 2, 34, h - 2, wall); R(0, 2, 2, h - 2, hi); R(30, 2, 4, h - 2, sh); R(0, 0, 34, 3, cap); R(0, 0, 34, 1, ed()); R(0, 2, 34, 1, capS);
    R(6, 9, 11, h - 9, doorD); R(7, 10, 9, h - 10, door); for (let y = 12; y < h; y += 3) R(7, y, 9, 1, doorD); P(14, 19, '#ffd24a'); R(21, 8, 8, 7, '#2b2440'); R(22, 9, 6, 5, '#8fd6ff'); R(25, 9, 1, 5, '#2b2440'); EB(9, 4, 5, 4, '#ffd978'); if (extra) extra(w, h);
  }) });

  /* ---------- La Habana ---------- */
  hz('sillon', { f: () => [S(13, 14, (w, h) => { // sillón de mimbre
    R(3, 0, 2, 10, '#b07a4a'); R(3, 0, 6, 1, '#d09a6a'); for (let y = 2; y < 8; y += 2) R(5, y, 3, 1, '#d09a6a'); R(8, 0, 1, 8, '#b07a4a'); R(3, 8, 9, 2, '#d09a6a'); R(4, 6, 8, 1, '#b07a4a'); R(11, 6, 1, 3, '#b07a4a'); R(4, 10, 1, 3, '#8a5a3c'); R(10, 10, 1, 3, '#8a5a3c'); R(2, 13, 10, 1, '#6a4028'); P(1, 12, '#6a4028'); P(12, 12, '#6a4028');
  })], b: 'st', k: 0, s: 0 });
  hz('gallinero', { f: () => [S(20, 13, (w, h) => { // gallinero de azotea
    R(0, 3, 20, h - 3, '#b07a4a'); R(0, 3, 20, 1, '#d09a6a'); R(17, 4, 3, h - 4, '#8a5a3c'); PG([[-1, 4], [10, 0], [21, 4]], '#8a8e9c'); R(0, 3, 20, 1, '#5a5e70'); R(2, 6, 10, h - 7, '#2b2440'); for (let x = 4; x < 12; x += 3) R(x, 6, 1, h - 7, '#8a8e9c'); R(2, 9, 10, 1, '#8a8e9c');
    EB(4, 7, 6, 5, '#fff8f0'); P(9, 7, '#e8455a'); P(10, 9, '#f2a53a'); P(8, 8, INK); R(14, 6, 4, h - 6, '#8a5a3c'); P(15, 9, '#ffd24a');
  })], b: 'st', k: 0, s: 1 });
  Object.assign(ROOF_PROPS, {
    tanqueHabana: () => ({ pl: [[0, 42, 22], [6, 36, 47]], cv: S(42, 53, (w, h) => { // tanque azul sobre su base de bloques
      R(4, h - 22, 34, 22, '#d8d0c0'); R(4, h - 22, 3, 22, '#ece6d8'); R(34, h - 22, 4, 22, '#b8b0a0'); for (let y = h - 16; y < h; y += 6) R(4, y, 34, 1, '#b8b0a0'); for (let y = h - 22, k = 0; y < h; y += 6, k++) for (let x = 8 + (k % 2) * 6; x < 36; x += 12) R(x, y, 1, 6, '#b8b0a0');
      R(8, h - 45, 26, 21, '#2f6fd0'); R(8, h - 45, 4, 21, '#59a0f0'); R(29, h - 45, 5, 21, '#1f4fa0'); for (const y of [h - 40, h - 35, h - 30]) R(8, y, 26, 1, '#1f4fa0');
      R(0, h - 24, 42, 3, '#b8b0a0'); R(0, h - 24, 42, 1, ed()); for (let x = 1; x < 42; x += 5) R(x, h - 30, 1, 6, '#3a3442'); R(0, h - 30, 42, 1, '#3a3442');
      R(6, h - 47, 30, 3, '#1f4fa0'); R(6, h - 47, 30, 1, ed()); R(36, h - 44, 1, 20, '#c9c4d6'); R(40, h - 44, 1, 20, '#c9c4d6'); for (let y = h - 42; y < h - 24; y += 4) R(36, y, 5, 1, '#c9c4d6'); R(19, 1, 4, 5, '#59a0f0'); R(18, 0, 6, 2, '#1f4fa0');
    }) }),
    casetaHabana: hut('#7ad8d0', '#5ab8b0', '#a0ece4', '#fff8e8', '#d8ccb0', '#f4f6ff', '#b8c0d0', (w, h) => { EB(24, 20, 5, 3, '#e8dcc8'); EB(2, 14, 3, 5, '#e8dcc8'); }),
    cartelHabana: () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { // cartel pintado a mano, con palmera y sol
      legs(h, '#5a546e'); R(0, 0, 58, 20, '#2b2440'); R(1, 1, 56, 18, '#2fa8b8'); R(1, 1, 56, 2, '#7ad8d0'); R(1, 13, 56, 6, '#f8d868'); EB(42, 4, 11, 11, '#ffb347'); R(8, 6, 2, 12, '#8a5a3c'); for (const [a, b] of [[-6, 2], [6, 2], [-5, -3], [5, -3], [0, -4]]) L(9, 6, 9 + a, 6 + b, '#2f8a4a', 2);
      txt('HABANA', 17, 4, '#fff'); txt('MICHI', 17, 11, '#b8283a'); for (const x of [4, 20, 36, 52]) R(x, 0, 2, 1, '#ffe9a8');
    }) }),
    medianeraHabana: () => mkMedianera({ wall: '#f8a0b0', line: '#e08898', hi: '#fcc0cc', sh: '#c87888', cap: '#fff8e8', capS: '#d8ccb0', frame: '#fff8e8', shut: '#3f8ad0', shutD: '#2f6aa8', plain: 1 }),
    salidaHabana: () => mkSalida({ wall: '#f8d868', line: '#d8b848', cap: '#fff8e8', capS: '#d8ccb0', frame: '#fff8e8', door: '#3f8ad0', plain: 1 }),
    toldoHabana: () => mkToldo('#f08a2a'),
    congas: () => ({ pl: [], cv: S(18, 14, (w, h) => { // tumbadoras
      PG([[1, 3], [7, 3], [6, h], [2, h]], '#c8452a'); R(1, 2, 6, 2, '#f4e8c8'); R(2, 7, 4, 1, '#ffd24a'); R(2, 10, 4, 1, '#ffd24a'); PG([[9, 1], [17, 1], [16, h], [10, h]], '#e8853a'); R(9, 0, 8, 2, '#f4e8c8'); R(10, 5, 6, 1, '#ffd24a'); R(10, 9, 6, 1, '#ffd24a');
    }) })
  });
  roofCity(23, { p: .6, secs: 26, st: 'habana', back: '#3f9ab8', lit: ['#2f7a98', '#2f7a98', '#8fdcec'] }, {
    fe: 0, balc: ['paloma', 'gatoDormido'], walls: ['#f8a0b0', '#7ad8d0', '#f8d868', '#f4c8a0', '#b8d8f0'], trim: '#fff8e8', lv: { aw: '#f08a2a', flor: '#e8455a' },
    hz: { chimenea: 'sillon', aireTecho: 'gallinero', basquet: 'coco', halconTecho: 'gaviotaTecho', dronTecho: 'papalote' },
    pr: { caseta: 'casetaHabana', tanque: 'tanqueHabana', cartel: 'cartelHabana', medianera: 'medianeraHabana', salida: 'salidaHabana', toldo: 'toldoHabana' },
    high: ['soga', 'soga', 'toldo', 'tanque', 'palomar', 'palomar', 'andamio', 'cartel'], cajas: ['caja', 'cono', 'bolsas'], deco: ['congas', 'huerta', 'antena', 'canos', 'claraboya'],
    wall: stucco(5, c => { for (let i = 0; i < c.w / 60; i++) EB(c.rng.i(0, c.w - 14), c.rng.i(20, c.hh - 20), c.rng.i(8, 14), c.rng.i(5, 9), '#e8dcc8'); }), crown: balaustres,
    win: mkWin({ arch: 1, fan: 1, shut: ['#f4f6ff', '#3f8ad0', '#2f8a7a'], balc: .5, box: .2, lit: .12, glass: ['#3f6a8a', '#4a7a9a'], flor: '#e8455a' }),
    back: { w: 30, dw: 40, h: 24, dh: 40, lit: .2,
      top(x, top, w, c, rng) { const r = rng.i(0, 9), tx = x + 4 + rng.i(0, max(0, w - 20));
        if (r < 4) { R(tx, top - 3, 10, 3, c); R(tx + 1, top - 11, 8, 8, '#3a7ab8'); R(tx, top - 12, 10, 1, lt(c, .2)); } // tanque azul
        else if (r < 7) { R(tx + 5, top - 16, 2, 16, c); for (const [a, b] of [[-6, -2], [6, -2], [-5, 3], [5, 3], [0, -5]]) L(tx + 6, top - 16, tx + 6 + a, top - 16 + b, c, 2); } // palma
        else { R(tx + 4, top - 12, 1, 12, c); R(tx + 1, top - 10, 7, 1, c); } } }
  });

  /* ---------- Ciudad de México ---------- */
  hz('cilindros', { f: () => [S(13, 14, (w, h) => { // cilindros de gas
    EB(0, 2, 6, 5, '#8a8e9c'); R(0, 4, 6, h - 4, '#8a8e9c'); R(0, 4, 1, h - 4, '#c9c4d6'); R(5, 4, 1, h - 4, '#5a5e70'); R(0, 8, 6, 1, '#5a5e70'); R(2, 0, 2, 3, '#c8452a'); R(1, h - 1, 4, 1, '#5a5e70');
    EB(7, 3, 6, 5, '#e8853a'); R(7, 5, 6, h - 5, '#e8853a'); R(7, 5, 1, h - 5, '#ffb070'); R(12, 5, 1, h - 5, '#b8602a'); R(7, 9, 6, 1, '#b8602a'); R(9, 1, 2, 3, '#5a5e70'); R(8, h - 1, 4, 1, '#b8602a');
  })], b: 'st', k: 0, s: 0 });
  hz('lavadero', { f: () => [S(20, 13, (w, h) => { // lavadero de cemento
    R(0, 4, 20, h - 6, '#b8bcc8'); R(0, 4, 20, 1, '#dfe3ec'); R(17, 5, 3, h - 7, '#8a8e9c'); R(1, 5, 8, 4, '#8a8e9c'); for (let x = 1; x < 9; x += 2) L(x, 8, x + 1, 5, '#dfe3ec'); R(11, 5, 6, 4, '#59b8ff'); R(12, 6, 3, 1, '#d8f2ff');
    R(1, h - 2, 3, 2, '#8a8e9c'); R(16, h - 2, 3, 2, '#8a8e9c'); R(15, 1, 1, 3, '#c9a53a'); R(13, 1, 3, 1, '#c9a53a'); EB(3, 2, 5, 3, '#ff8fab');
  })], b: 'st', k: 0, s: 1 });
  hz('perroAzotea', { f: () => [0, 1].map(k => S(16, 11, (w, h) => { const c = '#b07a4a', d = '#8a5a3c'; // perro de azotea: avanza a los saltos, ladrando
    if (k) { EB(3, 2, 11, 6, c); EB(0, 0, 7, 6, c); R(1, -1 + 1, 2, 3, d); R(4, 8, 2, 3, d); R(11, 7, 2, 4, d); L(13, 3, 15, 0, c, 2); P(2, 2, INK); R(0, 4, 2, 1, INK); P(1, 5, '#e8455a'); }
    else { EB(4, 3, 11, 7, c); EB(0, 2, 7, 6, c); R(1, 1, 2, 3, d); R(5, 9, 2, 2, d); R(12, 9, 2, 2, d); L(14, 6, 15, 2, c, 2); P(2, 4, INK); R(0, 6, 2, 1, INK); R(3, 8, 4, 1, '#e8455a'); } })), b: 'hp', v: 26, bh: 15, per: .85, k: 'flee', s: 1 });
  Object.assign(ROOF_PROPS, {
    tinaco: () => ({ pl: [[0, 42, 22], [6, 36, 47]], cv: S(42, 53, (w, h) => { // tinaco negro sobre su base de tabique
      R(4, h - 22, 34, 22, '#b86a4a'); for (let y = h - 18; y < h; y += 4) R(4, y, 34, 1, '#8a4638'); for (let y = h - 22, k = 0; y < h; y += 4, k++) for (let x = 6 + (k % 2) * 5; x < 38; x += 10) R(x, y, 1, 4, '#8a4638'); R(4, h - 22, 2, 22, '#d08a62'); R(34, h - 22, 4, 22, '#8a4638');
      R(8, h - 45, 26, 21, '#2b2440'); R(8, h - 45, 3, 21, '#565070'); R(30, h - 45, 4, 21, '#1a1030'); for (const y of [h - 41, h - 37, h - 33, h - 29]) R(8, y, 26, 1, '#4a4458'); R(13, h - 43, 2, 17, '#3f3860');
      R(0, h - 24, 42, 3, '#8a8e9c'); R(0, h - 24, 42, 1, ed()); for (let x = 1; x < 42; x += 5) R(x, h - 30, 1, 6, '#3a3442'); R(0, h - 30, 42, 1, '#3a3442');
      R(6, h - 47, 30, 3, '#3f3860'); R(6, h - 47, 30, 1, ed()); R(36, h - 44, 1, 20, '#c9a53a'); R(36, h - 44, 4, 1, '#c9a53a'); R(39, h - 44, 1, 20, '#c9a53a'); R(18, 1, 6, 5, '#3f3860'); R(17, 0, 8, 2, '#565070');
    }) }),
    cuartoAzotea: hut('#f06a8a', '#c84a6a', '#f890a8', '#f8b838', '#d89a20', '#3fa8d8', '#2f88b8'),
    cartelMX: () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { // cartel de taquería
      legs(h, '#5a546e'); R(0, 0, 58, 20, '#2b2440'); R(1, 1, 56, 18, '#b03a6a'); R(1, 1, 56, 2, '#f06a8a'); PG([[3, 14], [5, 8], [10, 5], [15, 8], [17, 14]], '#f8c848'); R(5, 8, 10, 2, '#5aa85a'); R(6, 10, 2, 2, '#e8455a'); R(11, 10, 2, 2, '#8a5a3c'); R(4, 13, 13, 1, '#d8a020');
      txt('TACOS', 21, 5, '#fff'); txt('MICHI', 21, 12, '#ffe94d'); for (let x = 3; x < 56; x += 5) P(x, 18, ['#ffd23a', '#3fa8d8', '#7dd87a'][x % 3]);
    }) }),
    medianeraMX: () => mkMedianera({ wall: '#3fa8d8', line: '#2f8ab8', hi: '#6ac8f0', sh: '#2a7aa0', cap: '#fff4d8', capS: '#d8ccb0', frame: '#fff4d8', shut: '#f06a8a', shutD: '#c84a6a', plain: 1 }),
    salidaMX: () => mkSalida({ wall: '#f8b838', line: '#d89a20', cap: '#f06a8a', capS: '#c84a6a', frame: '#fff4d8', door: '#3fa8d8', plain: 1 }),
    toldoMX: () => mkToldo('#f06a8a', '#ffd23a'),
    nopalera: () => ({ pl: [], cv: S(24, 15, (w, h) => { // macetas con nopales
      for (const x of [1, 14]) { R(x, h - 5, 9, 5, '#c8703a'); R(x, h - 5, 9, 1, '#e8905a'); R(x - 1, h - 6, 11, 1, '#9a4628'); }
      EB(2, 4, 6, 7, '#3f8a4a'); EB(6, 1, 5, 6, '#5aa85a'); P(8, 1, '#e8455a'); P(3, 4, '#e8455a'); EB(15, 2, 6, 9, '#5aa85a'); EB(19, 5, 5, 5, '#3f8a4a'); P(17, 2, '#ffd23a'); P(22, 5, '#e8455a'); for (const [x, y] of [[4, 7], [8, 4], [17, 6], [21, 7]]) P(x, y, '#d8f0c0');
    }) })
  });
  roofCity(5, { p: .6, secs: 26, st: 'cdmx', back: '#6a4a9a', lit: ['#ffd978', '#ffb060', '#ffd978'] }, {
    fe: 0, balc: ['paloma', 'gatoDormido'], walls: ['#f06a8a', '#f8b838', '#3fa8d8', '#7dc87a', '#e8853a', '#b88ad8'], trim: '#fff4d8', lv: { aw: '#f06a8a', aw2: '#ffd23a', flor: '#e8455a' },
    hz: { chimenea: 'cilindros', aireTecho: 'lavadero', basquet: 'futbol', gatoCallejero: 'perroAzotea', dronTecho: 'papaloteMX' },
    pr: { caseta: 'cuartoAzotea', tanque: 'tinaco', cartel: 'cartelMX', medianera: 'medianeraMX', salida: 'salidaMX', toldo: 'toldoMX' },
    enemies: ['palomas', 'rata', 'gato', 'gato', 'vencejo', 'basquet', 'halcon', 'dron'], high: ['soga', 'soga', 'toldo', 'tanque', 'tanque', 'palomar', 'andamio', 'cartel'], cajas: ['caja', 'cono', 'bolsas'], deco: ['nopalera', 'huerta', 'antena', 'canos'],
    wall: stucco(3),
    crown(c) { const { w, tr, wc } = c, cs = ['#f06a8a', '#ffd23a', '#3fa8d8', '#7dd87a', '#f08a2a', '#b06ad8']; R(0, 0, w, 3, ed()); R(0, 3, w, 4, dk(wc, .14)); R(-1, 7, w + 2, 3, tr); R(0, 9, w, 1, dk(tr, .3)); R(0, 10, w, 2, '#00000028'); if (c.climb) return 14;
      R(0, 13, w, 1, '#fff8f0'); for (let x = 2, k = 0; x < w - 6; x += 7, k++) { const q = cs[k % 6]; R(x, 14, 6, 5, q); P(x, 18, wc); P(x + 5, 18, wc); P(x + 2, 16, dk(q, .3)); P(x + 3, 15, dk(q, .3)); P(x + 3, 17, dk(q, .3)); } return 30; }, // papel picado
    win: mkWin({ grille: 1, balc: .25, box: .5, lit: .15, flor: '#e8455a', glass: ['#3a4a7a', '#44548a'] }),
    back: { w: 28, dw: 36, h: 22, dh: 38, lit: .18,
      top(x, top, w, c, rng) { const r = rng.i(0, 9), tx = x + 3 + rng.i(0, max(0, w - 20));
        if (r < 5) { R(tx, top - 4, 10, 4, c); R(tx + 1, top - 12, 8, 8, dk(c, .45)); R(tx, top - 13, 10, 1, dk(c, .2)); } // tinaco
        else if (r < 8) { for (const q of [0, 4, 9, 13]) R(tx + q, top - 7 - (q % 3), 1, 7 + (q % 3), dk(c, .2)); } // varillas de la obra que nunca termina
        else { R(tx + 4, top - 12, 1, 12, c); R(tx + 1, top - 10, 7, 1, c); } } }
  });

  /* ---------- El Cairo ---------- */
  hz('parabolica', { f: () => [S(13, 14, (w, h) => { // antena parabólica
    R(5, 8, 2, h - 9, '#5a5e70'); R(3, h - 1, 7, 1, '#5a5e70'); EB(0, 0, 12, 10, '#dfe3ec'); EB(2, 2, 8, 6, '#b8bcc8'); L(6, 5, 11, 1, '#5a5e70'); R(10, 0, 2, 2, '#3a3e50'); P(3, 3, '#fff');
  })], b: 'st', k: 0, s: 0 });
  hz('tinajas', { f: () => [S(20, 13, (w, h) => { // tinajas de barro en su banco
    R(0, h - 2, 20, 2, '#6a4028'); for (const [x, y] of [[0, 2], [7, 0], [14, 2]]) { EB(x, y + 2, 6, h - 4 - y, '#c8703a'); R(x + 1, y, 4, 3, '#c8703a'); R(x + 1, y, 4, 1, '#9a4628'); R(x + 1, y + 4, 1, 4, '#e8905a'); }
  })], b: 'st', k: 0, s: 1 });
  Object.assign(ROOF_PROPS, {
    torrePalomas: () => ({ pl: [[0, 42, 22], [6, 36, 47]], cv: S(42, 53, (w, h) => { // torre de palomas de madera sobre una base de adobe
      R(2, h - 22, 38, 22, '#d8a060'); R(2, h - 22, 3, 22, '#f0c888'); R(36, h - 22, 4, 22, '#b88848'); for (let y = h - 17; y < h; y += 5) R(2, y, 38, 1, '#b88848'); PG([[16, h], [16, h - 11], [21, h - 15], [26, h - 11], [26, h]], '#5a3418'); R(18, h - 9, 6, 9, '#8a5a3c');
      R(8, h - 46, 26, 22, '#6a4028'); for (let x = 8; x < 34; x += 5) R(x, h - 46, 1, 22, '#b07a4a'); for (let y = h - 43; y < h - 24; y += 5) R(8, y, 26, 1, '#b07a4a'); for (let x = 10; x < 32; x += 5) for (let y = h - 41; y < h - 26; y += 5) R(x, y, 2, 2, '#2b2440');
      R(0, h - 24, 42, 3, '#b88848'); R(0, h - 24, 42, 1, ed()); for (let x = 1; x < 42; x += 5) R(x, h - 29, 1, 5, '#6a4028'); R(0, h - 29, 42, 1, '#6a4028');
      R(6, h - 47, 30, 2, '#b07a4a'); R(6, h - 47, 30, 1, ed()); for (const x of [10, 27]) { EB(x, 1, 6, 5, '#8f93ad'); EB(x + 4, 0, 3, 3, '#5a7a8c'); P(x + 7, 1, '#f2a53a'); }
    }) }),
    casetaCairo: hut('#d8a060', '#b88848', '#f0c888', '#f8dca0', '#d0b070', '#3f8a8a', '#2f6a6a'),
    cartelCairo: () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { // cartel de café, en árabe
      legs(h, '#5a546e'); R(0, 0, 58, 20, '#2b2440'); R(1, 1, 56, 18, '#1f5a4a'); R(2, 2, 54, 1, '#ffd24a'); R(2, 17, 54, 1, '#ffd24a'); R(2, 2, 1, 16, '#ffd24a'); R(55, 2, 1, 16, '#ffd24a'); R(0, 0, 58, 1, ed());
      txt('مقهى', 20, 7, '#ffe9a8'); PG([[6, 6], [12, 6], [11, 10], [12, 14], [6, 14], [7, 10]], '#f4e8c8'); R(7, 8, 4, 5, '#b8503a'); R(5, 15, 8, 1, '#ffd24a'); P(9, 4, '#fff'); P(10, 3, '#fff');
    }) }),
    medianeraCairo: () => mkMedianera({ wall: '#e8b870', line: '#d09a58', hi: '#f4cc8c', sh: '#b88848', cap: '#f8dca0', capS: '#d0b070', frame: '#8a5a3c', shut: '#6a4028', shutD: '#4a2c18', plain: 1 }),
    salidaCairo: () => mkSalida({ wall: '#d8a060', line: '#b88848', cap: '#f8dca0', capS: '#d0b070', frame: '#f8dca0', door: '#3f8a8a', plain: 1 }),
    toldoCairo: () => mkToldo('#b8323f', '#f8dca0'),
    narguile: () => ({ pl: [], cv: S(22, 14, (w, h) => { // narguile y almohadón
      EB(2, 8, 6, 6, '#3f8a8a'); R(4, 2, 2, 7, '#c9a53a'); R(3, 0, 4, 2, '#8a5a3c'); P(4, 0, '#ff8a2a'); L(7, 10, 13, 7, '#b8323f'); R(12, 9, 10, 5, '#b8323f'); R(12, 9, 10, 1, '#ffd24a'); R(12, 13, 10, 1, '#8a2030'); P(16, 11, '#ffd24a');
    }) }),
    platos: () => ({ pl: [], cv: S(26, 13, (w, h) => { // más parabólicas
      for (const [x, s] of [[0, 0], [14, 2]]) { R(x + 5, 7 + s, 2, h - 7 - s, '#5a5e70'); EB(x, s, 12, 9, '#dfe3ec'); EB(x + 2, s + 2, 8, 5, '#b8bcc8'); L(x + 6, s + 4, x + 10, s, '#5a5e70'); }
    }) })
  });
  roofCity(2, { p: .6, secs: 26, st: 'cairo', back: '#b06038', lit: ['#8a4628', '#8a4628', '#ffe9a8'] }, {
    fe: 0, balc: ['paloma', 'gatoDormido'], walls: ['#e8b870', '#d8a060', '#f0c888', '#e0a868'], trim: '#f8dca0', lv: { aw: '#b8323f', aw2: '#f8dca0', flor: '#ff8fab' },
    hz: { chimenea: 'parabolica', aireTecho: 'tinajas', basquet: 'escarabajo', dronTecho: 'cometaCairo' },
    pr: { caseta: 'casetaCairo', tanque: 'torrePalomas', cartel: 'cartelCairo', medianera: 'medianeraCairo', salida: 'salidaCairo', toldo: 'toldoCairo' },
    statics: ['chim', 'chim', 'aire', 'vapor', 'cable', 'cajas', 'ventana'], enemies: ['palomas', 'palomas', 'rata', 'gato', 'gato', 'vencejo', 'basquet', 'halcon', 'dron'], high: ['soga', 'toldo', 'tanque', 'tanque', 'palomar', 'palomar', 'andamio', 'cartel'],
    cajas: ['anfora', 'caja', 'barril'], deco: ['narguile', 'platos', 'antena', 'canos'],
    wall: stucco(3, c => { const { w, hh, rng } = c; for (let y = 16; y < hh; y += 6) R(0, y, w, 1, dk(c.wc, .06)); for (let i = 0; i < w / 70; i++) { const x = rng.i(4, w - 30), y = 20 + 6 * rng.i(2, fl(hh / 6) - 6), ww = rng.i(14, 26), h2 = 6 * rng.i(2, 4); R(x, y, ww, h2, '#b8684a'); for (let q = y; q < y + h2; q += 3) R(x, q, ww, 1, '#8a4630'); for (let q = y, k = 0; q < y + h2; q += 3, k++) for (let v = x + (k % 2) * 3; v < x + ww; v += 6) R(v, q, 1, 3, '#8a4630'); } }), // adobe con parches de ladrillo a la vista
    crown(c) { const { w, tr } = c; R(0, 0, w, 3, ed()); R(0, 3, w, 6, tr); for (let x = 0; x < w; x += 6) { P(x + 1, 6, '#3f8a8a'); P(x + 2, 5, '#3f8a8a'); P(x + 3, 4, '#3f8a8a'); P(x + 4, 5, '#b8503a'); P(x + 5, 6, '#b8503a'); P(x, 7, '#b8503a'); } R(0, 9, w, 1, dk(tr, .3)); R(0, 10, w, 2, '#00000028'); return c.climb ? 14 : 24; },
    win: mkWin({ arch: 1, frame: '#f8dca0', shut: ['#8a5a3c', '#6a4028', '#3f8a8a'], mash: .22, ac: .4, balc: .2, lit: .12, glass: ['#3a4a5a', '#4a5a6a'] }),
    back: { w: 28, dw: 36, h: 20, dh: 34, lit: .14,
      top(x, top, w, c, rng) { const r = rng.i(0, 9), tx = x + 3 + rng.i(0, max(0, w - 20));
        if (r < 5) { for (const q of [0, 9]) { R(tx + q + 3, top - 5, 1, 5, c); EB(tx + q, top - 10, 8, 6, lt(c, .25)); } } // parabólicas
        else if (r < 7) { R(tx + 4, top - 22, 3, 22, c); EB(tx + 3, top - 26, 5, 6, c); R(tx + 2, top - 14, 7, 2, c); R(tx + 5, top - 29, 1, 4, c); } // minarete
        else R(tx, top - 6, 12, 6, c); } }
  });

  /* ---------- Estambul ---------- */
  hz('chimeneaIst', { f: () => [S(13, 14, (w, h) => { // chimenea otomana con sombrerete de plomo
    R(2, 5, 9, h - 5, '#b8503a'); R(2, 5, 2, h - 5, '#d8704a'); R(9, 5, 2, h - 5, '#8a3a2a'); for (const y of [8, 11]) R(2, y, 9, 1, '#8a3a2a'); PG([[1, 5], [6, 0], [12, 5]], '#8a94a8'); R(1, 5, 11, 1, '#5a6478'); R(4, 6, 2, 2, INK); R(7, 6, 2, 2, INK); P(6, 0, '#ffd24a');
  })], b: 'st', k: 0, s: 0 });
  hz('cupulin', { f: () => [S(20, 13, (w, h) => { // una de las cupulitas de plomo del bazar
    PG([[0, h], [1, 7], [4, 3], [8, 1], [12, 1], [16, 3], [19, 7], [20, h]], '#8a94a8'); EB(4, 3, 7, 4, '#b4bcd0'); R(0, h - 2, 20, 2, '#6a7488'); for (const x of [5, 10, 15]) L(x, h - 2, 10, 1, '#6a7488'); R(9, 0, 2, 2, '#ffd24a');
  })], b: 'st', k: 0, s: 1 });
  Object.assign(ROOF_PROPS, {
    cupula: () => ({ pl: [[0, 42, 22], [10, 32, 47]], cv: S(42, 53, (w, h) => { // cúpula de plomo sobre un tambor de piedra: se sube al tambor y después a la punta
      PG([[8, h - 24], [8, h - 34], [10, h - 41], [14, h - 46], [28, h - 46], [32, h - 41], [34, h - 34], [34, h - 24]], '#8a94a8'); PG([[8, h - 24], [8, h - 34], [10, h - 41], [14, h - 46], [17, h - 46], [13, h - 40], [12, h - 24]], '#b4bcd0'); PG([[30, h - 24], [31, h - 38], [28, h - 46], [32, h - 41], [34, h - 34], [34, h - 24]], '#6a7488');
      for (const x of [17, 25]) L(x, h - 25, x + (x < 21 ? 1 : -1), h - 45, '#6a7488');
      R(2, h - 22, 38, 22, '#c8b090'); for (let y = h - 16; y < h; y += 9) R(2, y, 38, 2, '#b8604a'); R(2, h - 22, 3, 22, '#e0c8a8'); R(36, h - 22, 4, 22, '#a89070'); for (const x of [8, 18, 28]) { EB(x, h - 16, 6, 8, '#2b2440'); R(x, h - 12, 6, 10, '#2b2440'); R(x + 1, h - 11, 4, 8, '#ffd978'); }
      R(0, h - 24, 42, 3, '#b8503a'); R(0, h - 24, 42, 1, ed()); R(10, h - 47, 22, 2, '#6a7488'); R(10, h - 47, 22, 1, ed()); R(20, 0, 2, 6, '#ffd24a'); EB(18, 0, 6, 4, '#ffd24a'); EB(20, 0, 5, 3, '#8a94a8'); /* el remate con su media luna */
    }) }),
    cayHane: hut('#c8b090', '#a89070', '#e0c8a8', '#b8503a', '#8a3a2a', '#5a8a8a', '#3a6a6a', (w, h) => { for (let y = 12; y < h; y += 9) R(0, y, 30, 2, '#b8604a'); R(6, 9, 11, h - 9, '#3a6a6a'); R(7, 10, 9, h - 10, '#5a8a8a'); P(14, 19, '#ffd24a'); R(21, 8, 8, 7, '#2b2440'); R(22, 9, 6, 5, '#ffd978'); R(23, 11, 1, 3, '#b8323f'); R(26, 11, 1, 3, '#b8323f'); }),
    cartelIst: () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { // cartel de té
      legs(h, '#5a546e'); R(0, 0, 58, 20, '#2b2440'); R(1, 1, 56, 18, '#8a2a3a'); R(2, 2, 54, 1, '#ffd24a'); R(2, 17, 54, 1, '#ffd24a'); R(0, 0, 58, 1, ed());
      PG([[6, 5], [13, 5], [11, 9], [13, 14], [6, 14], [8, 9]], '#f4e8c8'); PG([[8, 7], [11, 7], [10, 9], [11, 13], [8, 13], [9, 9]], '#b8503a'); R(4, 15, 11, 1, '#ffd24a'); P(9, 3, '#fff'); P(10, 2, '#fff');
      txt('ÇAY', 21, 5, '#fff', 2); 
    }) }),
    medianeraIst: () => mkMedianera({ wall: '#c8b090', line: '#b8604a', hi: '#e0c8a8', sh: '#a89070', cap: '#b8503a', capS: '#8a3a2a', frame: '#fff4d8', shut: '#5a8a8a', shutD: '#3a6a6a', plain: 1 }),
    salidaIst: () => mkSalida({ wall: '#c8b090', line: '#b8604a', cap: '#b8503a', capS: '#8a3a2a', frame: '#fff4d8', door: '#5a8a8a', plain: 1 }),
    toldoIst: () => mkToldo('#b8323f', '#f4e8c8'),
    alfombras: () => ({ pl: [], cv: S(30, 17, (w, h) => { // alfombras tendidas al sol
      R(1, 0, 1, h, '#8a5a3c'); R(28, 0, 1, h, '#8a5a3c'); R(1, 1, 28, 1, '#8a5a3c'); R(4, 2, 10, 12, '#b8323f'); R(5, 3, 8, 10, '#e8553a'); R(7, 5, 4, 6, '#ffd24a'); R(8, 6, 2, 4, '#33407a'); for (let x = 4; x < 14; x += 2) P(x, 14, '#f4e8c8');
      R(16, 2, 10, 11, '#33407a'); R(17, 3, 8, 9, '#5a6ab0'); R(19, 5, 4, 5, '#f4e8c8'); R(20, 6, 2, 3, '#b8323f'); for (let x = 16; x < 26; x += 2) P(x, 13, '#f4e8c8');
    }) }),
    teDeco: () => ({ pl: [], cv: S(20, 12, (w, h) => { // mesita con vasos de té
      R(3, 5, 12, 1, '#c9a53a'); R(2, 6, 14, 1, '#8a5a3c'); R(4, 7, 1, h - 7, '#8a5a3c'); R(13, 7, 1, h - 7, '#8a5a3c'); for (const x of [5, 10]) { R(x, 2, 3, 3, '#b8503a'); P(x, 3, '#f4e8c8'); P(x + 2, 3, '#f4e8c8'); R(x, 1, 3, 1, '#f4e8c8'); } R(16, 8, 4, 1, '#b8323f'); R(17, 9, 1, 3, '#6a4028'); R(19, 9, 1, 3, '#6a4028');
    }) })
  });
  roofCity(45, { p: .6, secs: 26, st: 'estambul', back: '#6a3a6e', lit: ['#ffd978', '#ffb060'] }, {
    fe: 0, balc: ['gatoDormido', 'paloma'], walls: ['#c8b090', '#b8a080', '#d8c0a0', '#e8c890'], trim: '#fff4d8', lv: { aw: '#b8323f', aw2: '#f4e8c8', curl: 1, flor: '#e8455a' },
    hz: { chimenea: 'chimeneaIst', aireTecho: 'cupulin', basquet: 'simit', halconTecho: 'gaviotaTecho' },
    pr: { caseta: 'cayHane', tanque: 'cupula', cartel: 'cartelIst', medianera: 'medianeraIst', salida: 'salidaIst', toldo: 'toldoIst' },
    statics: ['chim', 'aire', 'aire', 'vapor', 'cable', 'cajas', 'ventana'], enemies: ['palomas', 'rata', 'gato', 'gato', 'vencejo', 'basquet', 'halcon', 'halcon', 'dron'], high: ['soga', 'toldo', 'tanque', 'tanque', 'palomar', 'andamio', 'cartel'],
    cajas: ['anfora', 'caja', 'cono'], deco: ['alfombras', 'teDeco', 'antena', 'huerta'],
    wall(c) { const { w, hh, wc } = c; R(0, 10, w, hh - 10, wc); for (let y = 16; y < hh; y += 9) { R(0, y, w, 2, '#b8604a'); R(0, y + 2, w, 1, dk(wc, .1)); } R(0, 10, 3, hh, lt(wc, .1)); R(w - 4, 10, 4, hh, dk(wc, .16)); }, // piedra y ladrillo en franjas
    crown: tejas('#c0583a', '#8a3a2a'),
    win: mkWin({ arch: 1, shut: ['#5a8a8a', '#8a5a3c', '#5a8a8a'], balc: .2, box: .3, lit: .3, glass: ['#3a4a6a', '#44547a'], flor: '#e8455a' }),
    back: { w: 30, dw: 36, h: 20, dh: 32, lit: .2,
      top(x, top, w, c, rng) { const r = rng.i(0, 9), tx = x + 3 + rng.i(0, max(0, w - 24));
        if (r < 5) { EB(tx, top - 9, 18, 18, c); R(tx, top, 18, 3, c); R(tx + 8, top - 13, 2, 5, c); EB(tx + 3, top - 7, 5, 4, lt(c, .2)); } // cúpula
        else if (r < 7) { R(tx + 4, top - 24, 3, 24, c); PG([[tx + 3, top - 24], [tx + 5, top - 31], [tx + 8, top - 24]], c); R(tx + 2, top - 15, 7, 2, c); } // minarete
        else for (const q of [2, 9]) { R(tx + q, top - 7, 4, 7, c); PG([[tx + q - 1, top - 7], [tx + q + 2, top - 10], [tx + q + 5, top - 7]], c); } } }
  });

  /* ---------- Londres ---------- */
  hz('potesLondres', { f: () => [S(13, 14, (w, h) => { // chimenea de ladrillo con sus sombreretes
    R(0, 6, 13, h - 6, '#8a5a4a'); R(0, 6, 2, h - 6, '#a87060'); R(11, 6, 2, h - 6, '#6a4034'); for (const y of [9, 12]) R(0, y, 13, 1, '#6a4034'); R(-1, 5, 15, 2, '#d8ccb8'); R(0, 5, 13, 1, '#fff4e8');
    for (const [x, y, c] of [[1, 2, '#d8b070'], [5, 0, '#c8603a'], [9, 1, '#d8b070']]) { R(x, y, 3, 5 - y, c); R(x, y, 1, 5 - y, lt(c, .25)); R(x, y, 3, 1, dk(c, .3)); }
  })], b: 'st', k: 0, s: 0 });
  hz('linterna', { f: () => [S(20, 13, (w, h) => { // lucernario de vidrio
    PG([[1, h - 2], [4, 2], [16, 2], [19, h - 2]], '#8fb8e0'); PG([[1, h - 2], [4, 2], [8, 2], [6, h - 2]], '#d8f0ff'); for (const x of [6, 10, 14]) L(x, 2, x + (x < 10 ? -2 : x > 10 ? 2 : 0), h - 2, '#fff4e8'); R(4, 1, 12, 1, '#fff4e8'); R(1, 6, 18, 1, '#fff4e8'); R(0, h - 2, 20, 2, '#5a6478'); R(0, h - 2, 20, 1, '#8a94a8');
  })], b: 'st', k: 0, s: 1 });
  hz('paraguasTecho', { f: () => [0, 1].map(k => S(13, 17, (w, h) => { // un paraguas que se voló: pasa a la altura de un salto
    PG([[0, 6], [2, 2], [6, 0], [10, 2], [12, 6]], '#2b2440'); PG([[0, 6], [2, 2], [5, 0], [4, 6]], '#4a4458'); for (const x of [0, 4, 8]) { P(x, 6, '#2b2440'); } R(6, 6, 1, 9, '#8a5a3c'); R(k ? 4 : 7, 15, 3, 1, '#8a5a3c'); P(k ? 4 : 9, 14, '#8a5a3c'); P(6, 0, '#c9c4d6');
  })), b: 'fl', v: 22, y: [5, 8], ry: 5, hb: [10, 5], by: 10, amp: 2, k: 'smash', s: 1, coins: 3, fps: 3 });
  Object.assign(ROOF_PROPS, {
    chimeneon: () => ({ pl: [[0, 42, 22], [6, 36, 47]], cv: S(42, 53, (w, h) => { // la gran chimenea de la casa, con su hilera de sombreretes
      const br = (x, y, ww, hh2) => { R(x, y, ww, hh2, '#8a5a4a'); for (let q = y + 3; q < y + hh2; q += 4) R(x, q, ww, 1, '#6a4034'); for (let q = y, k = 0; q < y + hh2; q += 4, k++) for (let v = x + 2 + (k % 2) * 5; v < x + ww; v += 10) R(v, q, 1, 4, '#6a4034'); R(x, y, 2, hh2, '#a87060'); R(x + ww - 3, y, 3, hh2, '#6a4034'); };
      br(2, h - 22, 38, 22); br(8, h - 45, 26, 21); R(15, h - 12, 12, 12, '#2b2440'); R(16, h - 11, 10, 11, '#b8283a'); P(24, h - 5, '#ffd24a'); R(17, h - 9, 8, 3, '#8a1a2a');
      R(0, h - 24, 42, 3, '#8a94a8'); R(0, h - 24, 42, 1, ed()); R(6, h - 47, 30, 3, '#d8ccb8'); R(6, h - 47, 30, 1, ed()); R(6, h - 45, 30, 1, '#a89c88');
      for (let i = 0; i < 6; i++) { const x = 8 + i * 5, c = i % 2 ? '#c8603a' : '#d8b070'; R(x, 1 + (i % 3 ? 1 : 0), 3, 5 - (i % 3 ? 1 : 0), c); R(x, 1 + (i % 3 ? 1 : 0), 3, 1, dk(c, .3)); }
    }) }),
    casetaLondres: () => ({ pl: [[0, 34, 28]], cv: S(34, 28, (w, h) => { // salida de escalera de ladrillo, con puerta negra
      R(0, 2, 34, h - 2, '#8a5a4a'); for (let y = 6; y < h; y += 4) R(0, y, 34, 1, '#6a4034'); R(0, 2, 2, h - 2, '#a87060'); R(30, 2, 4, h - 2, '#6a4034'); R(0, 0, 34, 3, '#d8ccb8'); R(0, 0, 34, 1, ed()); R(0, 2, 34, 1, '#a89c88');
      R(5, 7, 13, h - 7, '#fff4e8'); R(7, 11, 9, h - 11, '#1a1030'); R(8, 12, 7, h - 13, '#2b2440'); EB(7, 6, 9, 6, '#8fb8e0'); R(11, 7, 1, 4, '#fff4e8'); P(14, 19, '#ffd24a'); P(11, 15, '#ffd24a'); R(22, 9, 7, 9, '#fff4e8'); R(23, 10, 5, 7, '#3a4a6a'); R(25, 10, 1, 7, '#fff4e8'); R(23, 13, 5, 1, '#fff4e8');
    }) }),
    cartelLondres: () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { // cartel de té
      legs(h, '#5a546e'); R(0, 0, 58, 20, '#2b2440'); R(1, 1, 56, 18, '#1f3a6a'); R(2, 2, 54, 1, '#b8283a'); R(2, 17, 54, 1, '#b8283a'); R(0, 0, 58, 1, ed());
      R(5, 8, 9, 6, '#fff4e8'); R(6, 14, 7, 1, '#fff4e8'); R(4, 15, 11, 1, '#d8ccb8'); R(14, 9, 2, 1, '#fff4e8'); R(15, 10, 1, 2, '#fff4e8'); R(14, 12, 2, 1, '#fff4e8'); R(6, 9, 7, 1, '#b8703a'); P(8, 6, '#c9c4d6'); P(9, 5, '#c9c4d6'); P(10, 6, '#c9c4d6'); P(9, 3, '#c9c4d6');
      txt('TEA', 21, 5, '#fff4e8'); txt('TIME', 21, 12, '#ffd24a'); txt('5', 46, 6, '#fff4e8', 2);
    }) }),
    medianeraLondres: () => mkMedianera({ wall: '#8a5a4a', line: '#6a4034', hi: '#a87060', sh: '#5a3428', cap: '#fff4e8', capS: '#c8bca8', frame: '#ffffff', shut: '#2b2440', shutD: '#1a1030' }),
    salidaLondres: () => mkSalida({ wall: '#8a5a4a', line: '#6a4034', cap: '#fff4e8', capS: '#c8bca8', frame: '#ffffff', door: '#b8283a' }),
    toldoLondres: () => mkToldo('#b8283a'),
    tetera: () => ({ pl: [], cv: S(22, 13, (w, h) => { // mesita con el té servido
      R(1, 6, 20, 1, '#fff'); R(2, 7, 18, 2, '#e8ecf4'); for (let x = 3; x < 20; x += 3) P(x, 9, '#e8ecf4'); R(4, 7, 1, h - 7, '#6a4028'); R(17, 7, 1, h - 7, '#6a4028'); EB(4, 1, 7, 5, '#3f8ad0'); R(11, 3, 2, 1, '#3f8ad0'); P(12, 2, '#3f8ad0'); R(3, 2, 1, 3, '#3f8ad0'); R(6, 0, 3, 1, '#2f6aa8'); R(14, 3, 4, 3, '#fff'); P(18, 4, '#fff'); R(14, 3, 4, 1, '#b8703a'); P(15, 1, '#c9c4d6');
    }) })
  });
  roofCity(37, { p: .6, secs: 26, st: 'londres', back: '#77839e', lit: ['#5f6b86', '#5f6b86', '#ffe9a8'] }, {
    fe: 0, balc: ['paloma', 'gatoDormido'], walls: ['#8a5a4a', '#7a4a3e', '#9a6a52', '#c8a878', '#b89868'], trim: '#fff4e8', lv: { aw: '#b8283a', flor: '#ffd23a' },
    hz: { chimenea: 'potesLondres', aireTecho: 'linterna', basquet: 'futbol', halconTecho: 'cuervoTecho', dronTecho: 'paraguasTecho' },
    pr: { caseta: 'casetaLondres', tanque: 'chimeneon', cartel: 'cartelLondres', medianera: 'medianeraLondres', salida: 'salidaLondres', toldo: 'toldoLondres' },
    statics: ['chim', 'chim', 'chim', 'aire', 'vapor', 'cable', 'cajas', 'ventana'], cajas: ['caja', 'cono', 'bolsas'], deco: ['tetera', 'claraboya', 'antena', 'canos', 'huerta'],
    crown: tejas('#5f6a82', '#465068'),
    win: mkWin({ sash: 1, lintel: '#fff4e8', box: .3, balc: .08, lit: .35, glass: ['#2f3a52', '#3a465e'], flor: '#e8455a' }),
    back: { w: 32, dw: 30, h: 26, dh: 30, lit: .22,
      top(x, top, w, c, rng) { PG([[x, top], [x + 5, top - 7], [x + w - 5, top - 7], [x + w, top]], dk(c, .08)); for (const tx of [x + 4, x + w - 16]) { R(tx, top - 14, 11, 9, c); R(tx - 1, top - 15, 13, 1, lt(c, .2)); for (let i = 0; i < 4; i++) R(tx + 1 + i * 3, top - 18 - (i % 2), 2, 3 + (i % 2), i % 2 ? '#b0705a' : '#c0a070'); } } }
  });

  /* ---------- Roma ---------- */
  hz('comignolo', { f: () => [S(13, 14, (w, h) => { // comignolo: chimenea romana con su techito de tejas
    R(2, 6, 9, h - 6, '#e8a85a'); R(2, 6, 2, h - 6, '#f4c078'); R(9, 6, 2, h - 6, '#b87832'); R(4, 8, 5, 2, INK); PG([[0, 6], [6, 1], [13, 6]], '#c8643a'); for (const x of [3, 6, 9]) L(x, 5, 6, 1, '#9a4628'); R(0, 6, 13, 1, '#9a4628');
  })], b: 'st', k: 0, s: 0 });
  hz('macetones', { f: () => [S(20, 13, (w, h) => { // macetones con hierbas y un limonero
    for (const x of [0, 7, 14]) { PG([[x, 8], [x + 6, 8], [x + 5, h], [x + 1, h]], '#c8703a'); R(x, 7, 6, 2, '#e8905a'); } EB(0, 3, 6, 5, '#5aa85a'); EB(6, 0, 8, 8, '#3f8a4a'); EB(14, 3, 6, 5, '#5aa85a'); for (const [x, y] of [[8, 2], [11, 4], [9, 5]]) P(x, y, '#ffe94d'); P(2, 4, '#b06ad8'); P(17, 4, '#ff8fab');
  })], b: 'st', k: 0, s: 1 });
  hz('pizzaTecho', { f: () => [0, 1].map(k => S(15, 7, (w, h) => { // una pizza voladora
    EB(0, 0, 15, 7, '#e8b85a'); EB(1, 1, 13, 5, '#e8553a'); for (const [x, y, c] of k ? [[4, 2, '#fff8e0'], [9, 3, '#fff8e0'], [6, 4, '#3f8a4a'], [11, 2, '#3f8a4a']] : [[3, 3, '#fff8e0'], [8, 2, '#fff8e0'], [10, 4, '#3f8a4a'], [5, 2, '#3f8a4a']]) R(x, y, 2, 1, c);
  })), b: 'fl', v: 22, y: [15, 18], ry: 15, hb: [11, 4], amp: 2, k: 'smash', s: 1, coins: 3, fps: 6 });
  Object.assign(ROOF_PROPS, {
    altana: () => ({ pl: [[0, 42, 22], [6, 36, 47]], cv: S(42, 53, (w, h) => { // altana: terracita con pérgola y parra
      R(2, h - 22, 38, 22, '#e8a85a'); R(2, h - 22, 3, 22, '#f4c078'); R(36, h - 22, 4, 22, '#b87832'); EB(6, h - 17, 8, 5, '#f4c078'); PG([[16, h], [16, h - 10], [21, h - 14], [26, h - 10], [26, h]], '#2f5a44'); R(18, h - 9, 6, 9, '#3f7a5a'); P(22, h - 5, '#ffd24a');
      for (const x of [8, 32]) { R(x, h - 46, 2, 22, '#8a5a3c'); R(x, h - 46, 1, 22, '#b07a4a'); } R(14, h - 30, 14, 1, '#fff'); R(20, h - 29, 2, 5, '#6a4028'); R(17, h - 33, 1, 3, '#3f7a5a'); R(23, h - 32, 2, 2, '#e8455a');
      R(0, h - 24, 42, 3, '#c8643a'); R(0, h - 24, 42, 1, ed()); for (let x = 1; x < 42; x += 3) R(x, h - 29, 1, 5, '#f8e0b8'); R(0, h - 30, 42, 1, '#f8e0b8');
      R(6, h - 47, 30, 2, '#8a5a3c'); R(6, h - 47, 30, 1, ed()); for (let x = 7; x < 35; x += 4) { EB(x, h - 46, 5, 4 + (x % 3), '#3f8a4a'); if (x % 8 === 3) EB(x + 1, h - 42, 3, 4, '#8a4aa8'); } EB(10, 1, 7, 5, '#5aa85a'); EB(24, 0, 8, 6, '#3f8a4a');
    }) }),
    casetaRoma: hut('#e8a85a', '#b87832', '#f4c078', '#c8643a', '#9a4628', '#3f7a5a', '#2f5a44'),
    cartelRoma: () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { // cartel de pizzería
      legs(h, '#5a546e'); R(0, 0, 58, 20, '#2b2440'); R(1, 1, 56, 18, '#b8283a'); R(1, 1, 56, 2, '#e8553a'); R(1, 16, 19, 3, '#2f8a4a'); R(20, 16, 18, 3, '#fff8f0'); R(0, 0, 58, 1, ed());
      PG([[4, 5], [16, 7], [6, 15]], '#e8b85a'); PG([[6, 7], [14, 8], [7, 13]], '#ffd978'); R(8, 8, 2, 2, '#e8553a'); R(11, 9, 2, 1, '#e8553a'); P(8, 11, '#3f8a4a');
      txt('PIZZA', 21, 4, '#fff'); txt('MIAO', 21, 10, '#ffe94d');
    }) }),
    medianeraRoma: () => mkMedianera({ wall: '#e8a85a', line: '#d08a42', hi: '#f4c078', sh: '#b87832', cap: '#c8643a', capS: '#9a4628', frame: '#f8e0b8', plain: 1 }),
    salidaRoma: () => mkSalida({ wall: '#f0c078', line: '#d8a458', cap: '#c8643a', capS: '#9a4628', frame: '#f8e0b8', door: '#3f7a5a', plain: 1 }),
    toldoRoma: () => mkToldo('#e8853a'),
    limonero: () => ({ pl: [], cv: S(16, 21, (w, h) => { // limonero en maceta
      PG([[3, h - 6], [13, h - 6], [11, h], [5, h]], '#c8703a'); R(2, h - 7, 12, 2, '#e8905a'); R(7, h - 12, 2, 6, '#6a4028'); EB(1, 1, 14, 10, '#3f8a4a'); EB(3, 0, 8, 6, '#5aa85a'); for (const [x, y] of [[4, 5], [9, 3], [11, 7], [6, 8]]) { P(x, y, '#ffe94d'); P(x + 1, y, '#ffe94d'); }
    }) })
  });
  roofCity(6, { p: .6, secs: 26, st: 'roma', back: '#9a7a8e', lit: ['#7a5a6e', '#7a5a6e', '#ffe0a0'] }, {
    fe: 0, balc: ['gatoDormido', 'paloma'], walls: ['#e8a85a', '#d98a4a', '#f0c078', '#e3d3b0', '#e8b890'], trim: '#f8e0b8', lv: { aw: '#e8853a', flor: '#e8455a' },
    hz: { chimenea: 'comignolo', aireTecho: 'macetones', basquet: 'futbol', halconTecho: 'gaviotaTecho', dronTecho: 'pizzaTecho' },
    pr: { caseta: 'casetaRoma', tanque: 'altana', cartel: 'cartelRoma', medianera: 'medianeraRoma', salida: 'salidaRoma', toldo: 'toldoRoma' },
    high: ['soga', 'toldo', 'toldo', 'tanque', 'tanque', 'palomar', 'andamio', 'cartel'], cajas: ['anfora', 'caja', 'cono'], deco: ['limonero', 'mesitaParis', 'antena', 'antena', 'huerta'],
    wall: stucco(5), crown: tejas('#d0703f', '#9a4628'),
    win: mkWin({ shut: ['#3f7a5a', '#8a5a3c', '#5a7a4a'], balc: .3, box: .35, lit: .15, glass: ['#4a5a7a', '#3f4f6e'], flor: '#e8455a' }),
    back: { w: 32, dw: 36, h: 22, dh: 34, lit: .18,
      top(x, top, w, c, rng) { const r = rng.i(0, 9), tx = x + 3 + rng.i(0, max(0, w - 22)); PG([[x, top], [x + 4, top - 5], [x + w - 4, top - 5], [x + w, top]], mix ? mix(c, '#c8643a', .35) : c);
        if (r < 3) { EB(tx, top - 14, 16, 20, c); R(tx + 7, top - 19, 2, 6, c); EB(tx + 5, top - 17, 6, 4, c); } // cúpula
        else if (r < 6) { R(tx + 7, top - 15, 2, 12, c); EB(tx, top - 21, 16, 8, dk(c, .1)); } // pino
        else for (const q of [1, 6, 10]) { R(tx + q, top - 13 + (q % 4), 1, 9 - (q % 4), c); R(tx + q - 2, top - 12 + (q % 4), 5, 1, c); } } } // antenas
  });
  Object.assign(RK, { ed, IR, swoop, kite, hut, mkWin, stucco, tejas, legs, chips, balaustres });
}
