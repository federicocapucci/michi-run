'use strict';
/* ============ Repaso de sprites: recortes, escalas, enemigos fuera de lugar y más variedad ============
   Se carga al final: corrige obstáculos ya registrados en HZ y suma otros nuevos a las ciudades que tenían pocos. */
{
  const INKD = '#2b2440';
  const fix = (id, o) => Object.assign(HZ[id], o);
  // agranda el lienzo de un sprite que se cortaba: l = a los costados, t = arriba, b = abajo. No cambia el dibujo ni el choque.
  const room = (id, l, t, b) => {
    const f0 = HZ[id].f;
    HZ[id].f = () => {
      const base = S;
      const wide = (w, h, fn, o) => {
        const [w0, px] = Array.isArray(w) ? w : [w, 0], [h0, pt] = Array.isArray(h) ? h : [h, 0];
        return base([w0, px + l], [h0 + b, pt + t], () => { S = base; try { fn(w0, h0); } finally { S = wide; } }, o);
      };
      S = wide; try { return f0(); } finally { S = base; }
    };
  };
  // colas, brazos, pies y puntas que quedaban afuera
  for (const [id, l, t, b] of [['raptor', 4, 0, 0], ['triceratops', 4, 0, 0], ['tulipanes', 2, 0, 0], ['claqueta', 0, 3, 0], ['almeja', 0, 3, 0], ['guirnalda', 0, 0, 2],
    ['cuadro', 2, 0, 0], ['mascara', 3, 0, 0], ['discobolo', 2, 0, 0], ['babushka', 2, 0, 0], ['bailaora', 2, 0, 0], ['tanguero', 1, 0, 2], ['chaiwala', 0, 0, 1],
    ['organillero', 0, 0, 1], ['chinchinero', 0, 0, 1], ['paseaperros', 0, 0, 1], ['paparazzi', 1, 0, 1], ['dondurma', 0, 3, 1]]) room(id, l, t, b);

  /* ---- ciclistas: cada ciudad con el suyo (el sombrero de paja queda solo en Pekín) ---- */
  const bike = (k, o) => S([20, 1], [20, 1], () => {
    for (const x of [0, 12]) { EB(x, 12, 8, 8, INK); EB(x + 1, 13, 6, 6, '#accee1'); EB(x + 2, 14, 4, 4, '#53617a'); L(x + 2 + k, 14, x + 5 - k, 17, CREAM); }
    L(4, 16, 8, 10, o.frame); L(4, 16, 10, 16, o.frame); L(8, 10, 10, 16, o.frame); L(8, 10, 15, 10, o.frame); L(10, 16, 15, 10, o.frame); L(16, 16, 15, 8, INK);
    R(14, 8, 4, 1, INK); R(5, 10, 4, 1, INK);
    L(7, 9, 11, 11, o.bot, 2); L(11, 11, 9 + 2 * k, 15 - k * 2, o.bot, 2); R(9 + 2 * k, 16 - k * 2, 3, 1, CREAM);
    if (o.back) o.back();
    L(6, 7, 9, 4, o.coat, 4); L(11, 6, 14, 8, o.coat, 2); R(15, 7, 2, 2, o.skin);
    R(10, 2, 5, 5, o.skin); R(9, 2, 2, 4, o.hair); P(14, 4, INK); o.head(); if (o.front) o.front();
  });
  const rider = (id, o) => hz(id, { f: () => [0, 1].map(k => bike(k, o)), b: 'wk', v: 52, k: 0, s: 0, hb: [14, 16], fps: 9 });
  rider('biciTulipanes', { frame: '#3a4a7a', coat: '#ff8a3a', bot: '#3a4a7a', skin: SKINS[4], hair: '#e9c46a', head: () => { EB(9, 0, 6, 4, '#e9c46a'); R(8, 2, 2, 5, '#e9c46a'); },
    front: () => { R(16, 10, 4, 3, '#b07a4a'); P(16, 9, '#e8455a'); P(17, 8, '#ffd23a'); P(18, 9, '#ff8fab'); P(19, 8, '#e8455a'); } });
  rider('biciMensajero', { frame: '#7dff8a', coat: '#5a5270', bot: INKD, skin: SKINS[0], hair: '#4a3228', head: () => { EB(8, 0, 8, 4, '#ffd23a'); R(9, 2, 6, 1, '#c8962a'); },
    back: () => { R(1, 2, 6, 7, '#ff5aa0'); R(1, 2, 6, 2, '#ff9ac8'); } });
  rider('dabbawala', { frame: '#c8303a', coat: '#fff4d8', bot: '#c9c4d6', skin: SKINS[3], hair: INKD, head: () => { PG([[8, 3], [10, 0], [15, 1], [15, 3]], '#fff'); },
    back: () => { for (let i = 0; i < 3; i++) { R(0, 3 + i * 3, 5, 3, '#b8b8c8'); R(0, 3 + i * 3, 5, 1, '#f4f6ff'); } } });

  /* ---- animales que no se reconocían ---- */
  const monkey = (c, c2) => [0, 1].map(k => S([17, 1], 16, () => {
    TL([[4, 12], [1, 10], [0, 5], [2, 2]], dk(c, .2), 2); EB(3, 6, 9, 9, c); EB(6, 8, 5, 6, c2);
    R(3 - k, 13, 5, 3, dk(c, .15)); R(8 + k, 13, 4, 3, dk(c, .15)); TL([[10, 9], [14, k ? 7 : 12]], c, 2);
    EB(7, 0, 9, 8, c); EB(6, 2, 3, 4, c2); EB(10, 2, 6, 6, c2); P(11, 3, INK); P(14, 3, INK); R(12, 6, 2, 1, dk(c, .4));
  }));
  fix('mono', { f: () => monkey('#a8744a', '#f0d8b0') });
  fix('babuino', { f: () => [0, 1].map(k => S([24, 1], 17, (w, h) => {
    const c = '#9a8658', d = '#6e5e3e'; TL([[5, 6], [2, 3], [0, 8]], d, 2);
    R(6 + k, h - 6, 3, 6, d); R(14 - k, h - 6, 3, 6, d); EB(3, 5, 14, 8, c); EB(10, 2, 9, 11, '#b8a274'); R(4 - k, h - 6, 3, 6, c); R(12 + k, h - 6, 3, 6, c);
    EB(2, 6, 4, 4, '#f08a8a'); EB(14, 1, 7, 7, c); R(19, 4, 5, 3, '#5a4a42'); R(18, 2, 3, 1, d); P(19, 3, INK); P(23, 4, INK);
  })) });
  fix('carpincho', { f: () => [0, 1].map(k => S(25, 14, (w, h) => {
    const c = '#a8744a', d = '#7e5434'; R(3, h - 4, 3, 4, d); R(13, h - 4, 3, 4, d); EB(0, 2, 19, 10, c); R(3, 3, 12, 8, c); R(4, 2, 11, 1, lt(c, .2));
    R(6, h - 3, 3, 3, c); R(15, h - 3, 3, 3, c); R(16, 1, 8, 7, c); EB(14, 0, 9, 9, c); R(22, 2, 2, 6, d); R(16, k ? 0 : -1, 2, 2, d); R(19, 2, 2, 1, INK); P(23, 3, INK);
  })) });
  hz('galloCriollo', { f: () => bird('galC', { L: 9, H: 7, leg: 3, neck: 2, c: '#c8642a', wing: '#8a3a1a', crest: '#e03a3a', wattle: '#e03a3a', beakC: '#ffd23a', headC: '#e8943a', tailC: '#2f6a5a', legC: '#ffd23a' }).walk, fly: () => bird('galC').fly, b: 'hp', v: 12, bh: 14, per: .9, k: 'flee', s: 1 });
  hz('panda', { f: () => mkQuad({ L: 12, H: 8, leg: 3, head: 6, c: '#ffffff', legC: '#3a3348', ear: 'round', earC: INKD, tail: 'short', extra: (bx, by, hx, hy) => { R(bx + 7, by + 1, 3, 7, INKD); EB(hx + 3, hy + 1, 3, 3, INKD); P(hx + 4, hy + 2, '#fff'); } }), b: 'wk', v: 10, k: 'flee', s: 1, fps: 4 });

  /* ---- cosas que ruedan ---- */
  const roll = (r, col) => [0, 1, 2, 3].map(q => S(2 * r + 1, 2 * r + 1, () => EB(0, 0, 2 * r + 1, 2 * r + 1, (i, j) => {
    let u = i - r, v = j - r; for (let n = 0; n < q; n++) [u, v] = [v, -u];
    const c = col(u, v, u * u + v * v); return !c ? null : i + j > r * 2.9 ? dk(c, .25) : i + j < r * .9 ? lt(c, .3) : c;
  })));
  fix('pelotaCricket', { f: () => roll(4, (u, v) => u === 0 ? '#fff4d8' : abs(u) === 1 && v % 2 === 0 ? '#f0b0a8' : '#c8303a') });
  fix('simit', { f: () => roll(5, (u, v, rr) => rr < 4 ? null : (u * 5 + v * 3) % 4 === 0 ? '#f8e4b0' : '#b8702a') });
  fix('rueda', { f: () => roll(7, (u, v, rr) => rr > 30 ? '#6a4028' : rr < 4 ? '#3a2418' : u === 0 || v === 0 || abs(u) === abs(v) ? '#8a5a3c' : '#e0bf8a') });
  hz('gimbap', { f: () => roll(6, (u, v, rr) => rr > 21 ? '#1f4a34' : rr > 7 ? '#ffffff' : u < 0 ? (v < 0 ? '#ff9a3a' : '#5ab84a') : v < 0 ? '#ffd23a' : '#ff7a8a'), b: 'rl', v: 26, k: 'launch', s: 1 });
  fix('rugby', { f: () => [0, 1, 2, 3].map(q => S(13, 13, () => { const a = q * PI / 4; RF(0, 0, 13, 13, (i, j) => { const x = i - 6, y = j - 6, u = x * cos(a) + y * sin(a), v = y * cos(a) - x * sin(a); return (u / 6.6) ** 2 + (v / 4.2) ** 2 > 1 ? null : abs(u) > 4 ? '#fff4d8' : abs(v) < .8 && abs(u) < 2.6 ? '#ffffff' : v > 1.6 ? '#8a4a25' : '#b8683a'; }); })) });
  fix('pizza', { f: () => [0, 1, 2, 3].map(k => S(15, 7, () => { EB(0, 0, 15, 7, '#d9984a'); EB(1, 1, 13, 4, '#ffd870'); for (const x of [3, 7, 11]) R((x + k * 2) % 11 + 2, 2 + (x + k) % 2, 2, 1, '#e8453a'); P((k * 3 + 5) % 10 + 2, 2, '#3f9a52'); })) });

  /* ---- gente ---- */
  const mini = (x, b, top, bot, k) => { R(x + 1 + k, b - 5, 2, 5, bot); R(x + 4 - k, b - 5, 2, 5, bot); R(x, b - 11, 7, 6, top); EB(x + 1, b - 16, 5, 6, SKINS[0]); R(x + 1, b - 16, 5, 2, INKD); P(x + 4, b - 13, INK); };
  fix('dragon', { f: () => [0, 1].map(k => S([86, 2], [30, 6], (w, h) => {
    for (let i = 0; i < 6; i++) mini(9 + i * 11, h, i % 2 ? '#ffd23a' : '#e03a3a', INKD, (i + k) % 2);
    TL([[8, 11], [0, 7 + k]], '#ffb82a', 3);
    for (let i = 0; i < 6; i++) { const x = 6 + i * 11, y = 6 + rd(sin(i * 1.1 + k * 1.6) * 2); EB(x, y, 14, 9, i % 2 ? '#e03a3a' : '#ffb82a'); R(x + 3, y + 6, 8, 1, '#ffe94d'); PG([[x + 4, y + 1], [x + 7, y - 3], [x + 10, y + 1]], GOLD); }
    R(77, 16, 1, 14, '#8a5a3c'); EB(70, 2, 16, 15, '#e03a3a'); EB(73, 4, 6, 6, '#fff'); R(76, 6, 2, 2, INK); R(78, 10, 8, 4, '#ffe94d'); R(80, 14, 5, 2, '#fff'); P(84, 9, INK); PG([[72, 3], [70, -4], [76, 2]], GOLD); PG([[80, 2], [84, -4], [84, 3]], GOLD);
  })) });
  fix('domino', { f: () => [S(34, [20, 2], () => {
    const man = () => { R(2, 15, 5, 5, '#8a5a3c'); R(3, 13, 7, 2, '#5a6a8a'); R(8, 14, 2, 6, '#5a6a8a'); R(2, 7, 6, 7, '#fff'); R(7, 9, 4, 1, SKINS[3]); EB(2, 1, 6, 6, SKINS[3]); P(6, 4, INK); R(0, 2, 10, 1, '#e9c46a'); EB(2, -1, 6, 4, '#e9c46a'); R(2, 1, 6, 1, '#b8323f'); };
    R(12, 12, 10, 8, '#6a4028'); man(); g.save(); g.translate(34, 0); g.scale(-1, 1); man(); g.restore();
    R(9, 11, 16, 2, '#b8783c'); R(13, 13, 8, 7, '#8a5a3c'); for (const x of [12, 15, 19]) R(x, 9, 2, 2, '#fff');
  })] });
  fix('guardia', { hb: [8, 22], f: () => [0, 1].map(k => S(16, [28, 2], () => {
    g.drawImage(mkPerson({ top: '#d02a2a', bot: INKD, skin: SKINS[0], hair: INKD })[k ? 1 : 0], -1, -1);
    EB(4, -2, 9, 13, INKD); R(5, 9, 7, 1, INKD); R(5, 12, 7, 1, GOLD); R(5, 19, 7, 1, '#fff'); P(8, 15, GOLD); P(8, 17, GOLD); R(13, 7, 1, 16, '#5a4a52');
  })) });
  fix('lapida', { f: () => [S(15, 14, (w, h) => { EB(0, 0, w, 12, '#8a8aa0'); R(0, 6, w, h - 6, '#8a8aa0'); R(1, 5, 1, h - 7, '#a8a8c0'); txt('RIP', 2, 5, '#4a4a60'); R(0, h - 2, w, 2, '#5a5a70'); })] });

  /* ---- cada cosa en su lugar ---- */
  hz('khomLoi', { f: () => [0, 1].map(k => S(11, 14, () => { EB(0, 0, 11, 7, '#ffe9b0'); R(0, 3, 11, 8, '#ffd98a'); R(1, 7, 9, 4, k ? '#ffb85a' : '#ffc870'); R(1, 11, 9, 1, '#c8843a'); R(5, 10 - k, 1, 2 + k, '#ff7a2a'); R(2, 2, 1, 6, '#fff8e0'); })), b: 'fl', v: 10, y: [6, 46], amp: 6, k: 'launch', s: 1 });
  hz('aribalo', { f: () => [S(12, 16, () => { R(4, 1, 4, 5, '#a8502a'); R(3, 0, 6, 1, '#d9804a'); EB(0, 4, 12, 11, '#a8502a'); R(1, 8, 10, 3, '#fff4d8'); for (let i = 1; i < 11; i += 2) P(i, 8 + (i >> 1) % 2 * 2, INK); R(1, 9, 10, 1, '#b8323f'); R(4, 14, 4, 2, '#7a3418'); })], b: 'st', k: 'smash', s: 1, p: 1 });
  fix('mototaxi', { f: () => [streetSprite({ k: 'tuk', c: '#3f66c4' })], top: 22, tx: [-14, 8], hb: [26, 15] });

  /* ---- novedades ---- */
  hz('dosCaballos', { f: () => [mkCar({ c: '#8fb8d8', c2: '#e9e2d0', k: 'beetle', L: 38 })], b: 'vh', v: 0, solid: 1 });
  hz('chupetin', { f: () => [S(13, 22, () => { R(6, 11, 1, 11, '#fff4d8'); EB(0, 0, 13, 13, (i, j) => { const u = i - 6, v = j - 6; return fl(Math.atan2(v, u) / PI * 3 + hypot(u, v) * .55 + 9) % 2 ? '#ff5a9a' : '#fff4f8'; }); R(3, 2, 2, 1, '#fff'); })], b: 'st', k: 'launch', s: 1 });
  hz('algodon', { f: () => [0, 1].map(k => S([17, 1], 13, () => { EB(0, 4 + k, 10, 8, '#ffb0d6'); EB(7, 3, 10, 9, '#ffb0d6'); EB(3, 0, 11, 10, '#ffc8e4'); P(6, 5, INK); P(10, 5, INK); R(7, 7, 3, 1, '#c84a88'); P(5, 2, '#fff'); })), b: 'fl', v: 12, y: [8, 44], amp: 7, k: 'smash', s: 1, coins: 1 });

  const swap = (city, a, b) => { const H0 = TH[city].haz; for (const c in H0) H0[c] = H0[c].map(q => q === a ? b : q); };
  const more = (city, o) => { const H0 = TH[city].haz; for (const c in o) H0[c] = [...new Set([...(H0[c] || []), ...o[c]])]; };
  swap(20, 'bici', 'biciTulipanes'); swap(32, 'bici', 'biciMensajero'); swap(42, 'bici', 'dabbawala');
  swap(23, 'gallo', 'galloCriollo'); swap(38, 'gallo', 'galloCriollo'); // el de Barcelos es portugués
  swap(33, 'temari', 'gimbap'); swap(34, 'farolPapel', 'khomLoi'); swap(41, 'anfora', 'aribalo'); // temari y farol son japoneses; el ánfora, griega
  more(1, { veh: ['dosCaballos'], pop: ['chorro'] });
  more(2, { move: ['gatoCallejero'], air: ['halcon'] });
  more(4, { move: ['aceituna', 'paloma'] });
  more(11, { move: ['panda'] });
  more(17, { air: ['cotorra'] });
  more(20, { air: ['paraguas', 'gaviota'] });
  more(23, { air: ['pelicano'] });
  more(25, { low: ['anfora'] });
  more(27, { air: ['gaviota'] });
  more(28, { low: ['chupetin'], air: ['algodon'] });
  more(29, { low: ['barril'], move: ['rata'] });
  more(48, { move: ['gatoCallejero'] });
}
