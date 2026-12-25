'use strict';
/* ============ Plazas: monumentos, portales y puestos con más detalle ============
   Reemplaza las piezas más viejas (la estatua genérica, los portales planos, el kiosco, la fuente, la sombrilla...).
   Las medidas y los lugares pisables son los mismos de antes: solo cambia el dibujo. */
{
  const hueco = f => { g.globalCompositeOperation = 'destination-out'; f(); g.globalCompositeOperation = 'source-over'; };
  // figura por filas de letras, centrada y apoyada en y = 0. c = color base, con luz arriba y a la izquierda y sombra abajo y a la derecha; d, k = más oscuro; l = más claro; otras letras, en pal
  const figura = (rows, c, pal = {}) => {
    const n = max(...rows.map(r => r.length)), x0 = -fl(n / 2), y0 = -rows.length, hay = (i, j) => { const q = rows[j] && rows[j][i]; return q && q !== '.'; };
    rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const q = r[i]; if (q === '.') continue; const b = pal[q] || (q === 'd' ? dk(c, .2) : q === 'k' ? dk(c, .42) : q === 'l' ? lt(c, .4) : c); P(x0 + i, y0 + j, !hay(i, j - 1) ? lt(b, .3) : !hay(i - 1, j) ? lt(b, .18) : !hay(i + 1, j) ? dk(b, .24) : !hay(i, j + 1) ? dk(b, .16) : b); } });
  };

  /* ---- la estatua: pedestal con molduras y placa, y arriba la figura de cada ciudad ---- */
  PP.statue = o => {
    const w = o.w || 24, c = o.c || '#b8b8c8', l = lt(c, .3), d = dk(c, .18), dd = dk(c, .34);
    const cv = draw(w, 60, (cw, ch) => {
      R(4, ch - 14, w - 8, 11, c); R(4, ch - 14, 1, 11, l); R(w - 6, ch - 14, 2, 11, d); R(2, ch - 16, w - 4, 1, l); R(3, ch - 15, w - 6, 1, c); R(4, ch - 14, w - 8, 1, d); // cuerpo y cornisa
      R(2, ch - 4, w - 4, 2, c); R(2, ch - 4, w - 4, 1, l); R(0, ch - 2, w, 2, d); R(0, ch - 2, w, 1, c); R(0, ch - 1, w, 1, dd); // escalones
      R(7, ch - 11, w - 14, 5, dd); R(8, ch - 10, w - 16, 3, '#c9a04a'); for (let x = 9; x < w - 9; x += 2) P(x, ch - 9, '#7a5a2a'); // placa
      g.save(); g.translate(fl(w / 2), ch - 16); (o.fig || (() => figura(FIG.augusto, o.fc || '#8aa294')))(); g.restore();
    });
    return { cv, w, plats: [] };
  };
  const FIG = {
    augusto: ['....kkk......', '...kkkkk...c.', '...ccccc..cc.', '...cckcc..cc.', '....ccc..cc..', '...cccccccc..', '..ccccccc....', '..cdcccdc....', '.ccdcccdc....', '.ccddcddc....', '.cc.cccdd....', '.c.dcccdcd...', '...dccdccd...', '...ccdccdd...', '...cdccdcd...', '...cdcdccd...', '...dcdccdc...', '...dcdcdcc...', '...ccccccc...', '....cc.cc....', '....cc.cc....', '...ccc.ccc...'],
    navegante: ['...kkkkk.....', '..kkkkkkk....', '....ccc...g..', '....cck..g.g.', '....ccc.g.g.g', '...ddd...g.g.', '..ccccc...g..', '.cccccccccc..', '.ccdcccd.....', '.ccdcccd.....', 'kcc.ccc......', 'kcccgggc.....', 'kkccccccc....', 'kkcccdccc....', 'kkccddddc....', 'kkcc...cc....', '.kcc...cc....', '..cc...cc....', '..cc...cc....', '.kkk...kkk...'],
    trompeta: ['...kkkkk......', '..kkkkkkk.....', '....ccc.......', '....cckggggggg', '....cccgg.gggg', '.....c..c..gg.', '...ccccccc....', '..cccccc......', '..cdcccd......', '..cdcccd......', '..cc.ccd......', '...cccdd......', '...ccccc......', '...dddddd.....', '...cc.ccc.....', '...cc..cc.....', '...cc..cc.....', '..ccc..cc.....', '..cc...ccc....', '..kkk..kkk....'],
    leonEscudo: ['.....kkkkk...', '....kkkcckk..', '...kkkccckcc.', '...kkkcccccc.', '...kkkkcccc..', '...kkkkkcc...', '....ckkkkc...', '...ccckkcc...', '..ccccccccggg', '..ccccccccgrg', '.cccccccccgrg', '.ccccccc.cgrg', '.cccccccc.cg.', 'ccccccccc.cc.', 'c.ccccccc.cc.', 'cc.cccccccccc', '.ccccccc.cccc'],
    leon: ['.....kkkkk...', '....kkkcckk..', '...kkkccckcc.', '...kkkcccccc.', '...kkkkcccc..', '...kkkkkcc...', '....ckkkkc...', '...ccckkcc...', '..cccccccc...', '..ccccccccc..', '.cccccccccc..', '.ccccccc.cc..', '.cccccccc.cc.', 'ccccccccc.cc.', 'c.ccccccc.cc.', 'cc.cccccccccc', '.ccccccc.cccc'],
    discobolo: ['..........ggg.', '.........ggggg', '....kk....ccg.', '...kccc..cc...', '...cckc.cc....', '....ccccc.....', '.....cccc.....', '....ccccc.....', '...ccccc......', '..ccccc.......', '.cc.cccc......', '.c..cccccc....', '.cc.cc.ccccc..', '..ccc.....cc..', '....cc....cc..', '....cc...cc...', '...cc....cc...', '...cc.....cc..', '...ccc....ccc.'],
    bastet: ['...c....c..', '...cc..cc..', '...cccccc..', '..cccccccc.', '..ccgcccgc.', '..cccccccc.', '...cccccc..', '...gggggg..', '...cggggc..', '..cccccccc.', '..cccccccc.', '.ccccccccc.', '.ccccccccc.', '.ccccccccc.', '.cccccckcc.', '.cccccckcc.', 'ccccccckcc.', 'ckcccccckccc', 'cccccccccccc'],
    bota: ['.ccc...ccc....', '.ccccccccc....', '.cdccgccdc....', '.ccdcgcdcc....', '.cccdgdccc....', '.ccccgcccc....', '.cccdgdccc....', '..cdcgcdc.....', '..cccgccc.....', '..cccccccc....', '..ccccccccccc.', '..cccccdcccccc', '..cccccccccccc', '.kkkkkkkkkkkkk', '.kk..kkkkkkkk.', '.kk...........'],
    inca: ['.....ggggg.....', '....ggdgdgg....', '...ggggggggg.l.', '....ccccc...lll', '....ckckc....l.', '....ccccc....d.', '.....ccc.....d.', '...ddddddd...d.', '..dcdddddccccc.', '..cddlllddd..d.', '..cdddddddd..d.', '..c.lllll....d.', '....ddddd....d.', '...ddddddd...d.', '...dldldld...d.', '....cc.cc....d.', '....cc.cc....d.', '....cc.cc....d.', '...ggg.ggg...d.'],
    dallah: ['......cc......', '......cc......', '.....cccc.....', '....cccccc....', '.....cccc.....', '..d..cccc..kkk', '.dd.ccccccck.k', '.dddcccccc...k', '..ddcccccc...k', '...cclllccc..k', '..cccccccccc.k', '..cccdcdccckk.', '.ccccccccccc..', '.ccclllllccc..', '..cccccccccc..', '...ccccccc....', '..ccccccccc...'],
    caballero: ['...r.........', '..rr..w......', '..lcc.wbbbbbb', '.lcccdwnnnnnn', '.lkkkdwffffff', '.lcccdw......', '..ccc.w......', '.cccccw......', 'cccccccc.....', 'cclcccdw.....', 'cclcccdw.....', 'cc.ccc.w.....', 'c..kgk.w.....', '..cccccw.....', '..cccccw.....', '..cc.ccw.....', '..cc.ccw.....', '..lc.lcw.....', '..cc.ccw.....', '.ccc.ccc.....']
  };
  const OR = '#d8a83a', BR = '#6f8f82', MA = '#efe8d8', monum = (q, fig, c) => { for (const o of TH[q].plaza) if (o.k === 'statue') { o.fig = fig; if (c) o.c = c; } };
  monum(2, () => figura(FIG.bastet, '#4a4258', { g: '#ffd23a' }));
  monum(6, () => figura(FIG.augusto, MA), '#c9b894');
  monum(7, () => figura(FIG.navegante, BR, { g: OR }), '#d0c8b8');
  monum(10, () => { // protea, la flor del Cabo
    L(0, 0, 0, -12, '#4f8a4a', 2); PG([[0, -3], [-9, -9], [-3, -9]], '#5a9a52'); PG([[1, -4], [10, -11], [4, -10]], '#4f8a4a'); for (const i of [-4, 4, -3, 3, -2, 2, -1, 1, 0]) PG([[i * .9 - 2, -10], [i * 2.5, -27 + abs(i) * 2], [i * .9 + 2, -10]], i % 2 ? '#e8609a' : '#ff8fb8'); for (const i of [-4, -2, 0, 2, 4]) P(i * 2.5, -26 + abs(i) * 2, '#ffd8e8'); EB(-5, -17, 10, 9, '#fff0d8'); EB(-3, -17, 5, 4, '#ffffff'); R(-4, -9, 8, 2, '#c84a80');
  }, '#b8ac98');
  monum(12, () => { // el cohete y su estela
    for (let j = 0; j < 31; j++) { const u = j / 31, m = -5 + u * u * 8, hw = 7 * (1 - u) ** 1.5 + 1; R(m - hw, -1 - j, hw * 2, 1, j % 5 === 4 ? '#94a0b4' : '#c4d0e0'); R(m - hw, -1 - j, 1, 1, '#f4f8ff'); R(m + hw - 1, -1 - j, 1, 1, '#7a869c'); } PG([[2, -31], [2, -39], [4.5, -44], [7, -39], [7, -31]], '#dce6f2'); R(2, -38, 1, 7, '#ffffff'); R(6, -38, 1, 7, '#8a96ac'); PG([[2, -34], [-1, -29], [2, -30]], '#d8404a'); PG([[7, -34], [9, -29], [7, -30]], '#a82a3a'); R(4, -38, 2, 2, '#3f6ab8');
  }, '#9a96a8');
  monum(23, () => figura(FIG.trompeta, '#7a6448', { g: OR }), '#d0c4b0');
  monum(31, () => figura(FIG.bota, '#a8623a', { g: '#ffe0a0' }));
  monum(32, () => { // el semáforo del gatito que camina
    R(-1, -10, 3, 10, '#5a5a6a'); R(-1, -10, 1, 10, '#8a8a9a'); R(-6, -32, 13, 23, '#2b2838'); R(-6, -32, 13, 1, '#5a5670'); R(-6, -32, 1, 23, '#46425a'); EB(-4, -30, 9, 9, '#4a2028'); EB(-3, -29, 4, 4, '#6a2c34'); EB(-4, -20, 9, 9, '#123a28'); for (const [i, j, n] of [[-3, -17, 1], [-3, -16, 5], [-2, -15, 5], [-2, -14, 1], [2, -14, 1], [1, -18, 1], [3, -18, 1], [1, -17, 3], [-2, -13, 1], [3, -13, 1]]) R(i, j, n, 1, '#5affa0'); R(-6, -22, 13, 1, '#17141f');
  }, '#a8a8b4');
  monum(36, () => figura(FIG.leonEscudo, '#b8ae9a', { g: '#efe8d8', r: '#d0404a' }), '#d9d0b8');
  monum(37, () => figura(FIG.leon, '#5c5266'), '#b0aca8');
  monum(39, () => { // la estrella de la fama
    PG([[-3, 0], [-1, -12], [2, -12], [4, 0]], '#b8862a'); R(-1, -12, 1, 12, '#ffe08a'); const q = (r, k = 0) => Array.from({ length: 10 }, (_, i) => { const a = -PI / 2 + i * PI / 5, z1 = i % 2 ? r * .45 : r; return [.5 + k + cos(a) * z1, -23 + k + sin(a) * z1]; }); PG(q(13, 1), '#a8741e'); PG(q(12), OR); PG(q(7), '#ffe28a'); P(-2, -25, INK); P(3, -25, INK); R(0, -22, 2, 1, INK);
  }, '#4a4460');
  monum(41, () => figura(FIG.inca, '#d8a63a', { g: '#ffd870' }), '#9a9084');
  monum(43, () => figura(FIG.discobolo, '#f4efe4', { g: '#c9a04a' }), '#d8ccb4');
  monum(46, () => figura(FIG.dallah, '#e8b84a'), '#efe2cc');
  monum(47, () => figura(FIG.caballero, '#a8b0c4', { r: '#d8404a', w: '#7a5a3c', b: '#3f7ad0', n: '#2b2440', f: '#ffffff', g: GOLD }), '#b8b0a8');

  /* ---- portales ---- */
  const gate0 = PP.gate;
  PP.gate = o => {
    const k = o.gk || 'torii', c = o.c || '#e03a3a', w = o.w || 46, l = lt(c, .28), d = dk(c, .22), dd = dk(c, .42), borde = o.edge || CREAM, m = fl(w / 2), r = gate0(o);
    r.cv = draw(w, 58, (cw, ch) => {
      const poste = (x, y, n, a) => { R(x, y, n, a, c); R(x, y, 1, a, l); R(x + n - 1, y, 1, a, d); };
      if (k === 'torii') {
        for (const x of [7, w - 12]) { poste(x, ch - 44, 5, 44); R(x - 1, ch - 6, 7, 6, '#2f2a40'); R(x - 1, ch - 6, 7, 1, '#5a5470'); R(x - 1, ch - 1, 7, 1, '#1c1828'); }
        R(3, ch - 36, w - 6, 4, c); R(3, ch - 36, w - 6, 1, l); R(3, ch - 33, w - 6, 1, d); for (const x of [5, w - 14]) R(x, ch - 37, 2, 6, d); // travesaño, con cuñas
        R(2, ch - 44, w - 4, 3, c); R(2, ch - 42, w - 4, 1, d); R(0, ch - 48, w, 4, '#3a3450'); R(0, ch - 46, w, 1, '#57506e'); for (const x of [0, w - 3]) R(x, ch - 50, 3, 3, '#3a3450'); // dintel oscuro con puntas levantadas
        R(m - 4, ch - 42, 8, 10, '#2b2440'); R(m - 3, ch - 41, 6, 8, GOLD); R(m - 1, ch - 40, 2, 6, '#7a4a1e'); R(m - 2, ch - 38, 4, 1, '#7a4a1e'); // placa
        for (let i = 0; i < w - 26; i++) P(13 + i, ch - 31 + rd(sin(i / (w - 27) * PI) * 3), i % 3 ? '#f0dca8' : '#c8a868'); for (const u of [.25, .5, .75]) { const x = 13 + rd((w - 27) * u), y = ch - 30 + rd(sin(u * PI) * 3); R(x, y, 2, 2, '#fff'); R(x - 1, y + 2, 2, 2, '#fff'); R(x, y + 4, 2, 1, '#e4e0ee'); } // soga y papeles
      } else if (k === 'paifang') {
        const V = '#2f8a68', VL = '#5fc496', VD = '#1f5a4c'; for (const x of [5, w - 10]) { poste(x, ch - 38, 5, 38); R(x - 1, ch - 6, 7, 6, '#c9c4d6'); R(x - 1, ch - 6, 7, 1, '#f0ecf8'); R(x - 1, ch - 2, 7, 2, '#8a86a0'); R(x, ch - 30, 5, 1, GOLD); }
        R(3, ch - 39, w - 6, 7, '#2f56b0'); R(3, ch - 39, w - 6, 1, GOLD); R(3, ch - 33, w - 6, 1, GOLD); for (let x = 5; x < w - 6; x += 5) { P(x, ch - 36, '#7ad0ff'); P(x + 1, ch - 37, GOLD); P(x + 1, ch - 35, GOLD); P(x + 2, ch - 36, '#7ad0ff'); }
        for (let x = 4; x < w - 4; x += 4) { R(x, ch - 41, 3, 2, d); P(x + 1, ch - 41, GOLD); } // ménsulas
        PG([[0, ch - 42], [5, ch - 48], [w - 5, ch - 48], [w, ch - 42]], V); for (let x = 4; x < w - 3; x += 3) L(x < m ? x + 1 : x - 1, ch - 48, x, ch - 43, x % 2 ? VL : VD); R(0, ch - 42, w, 1, VD); for (const x of [0, w - 2]) { R(x, ch - 44, 2, 2, VL); P(x ? w - 1 : 0, ch - 45, GOLD); }
        R(m - 7, ch - 40, 14, 9, dd); R(m - 6, ch - 39, 12, 7, GOLD); for (const x of [-4, 1]) { R(m + x, ch - 38, 3, 1, dd); R(m + x + 1, ch - 38, 1, 5, dd); R(m + x, ch - 36, 3, 1, dd); }
        for (const x of [12, w - 17]) { R(x + 2, ch - 32, 1, 3, '#7a2f2f'); EB(x, ch - 29, 5, 6, '#ff5a3a'); R(x + 1, ch - 28, 1, 4, '#ffb070'); R(x + 1, ch - 30, 3, 1, GOLD); R(x + 1, ch - 23, 3, 1, GOLD); R(x + 2, ch - 22, 1, 3, GOLD); } // faroles
      } else if (k === 'arch') {
        R(1, ch - 46, w - 2, 46, c); for (let j = 0, y = ch - 34; y < ch - 4; y += 5, j++) for (let x = 1 + (j % 2) * 4; x < w - 2; x += 8) { R(x, y, 1, 5, d); R(x - 6, y, 7, 1, d); } // sillares
        for (const x of [2, w - 7]) { R(x, ch - 36, 5, 32, c); R(x, ch - 36, 2, 32, l); R(x + 2, ch - 36, 1, 32, d); R(x + 4, ch - 36, 1, 32, dd); R(x - 1, ch - 38, 7, 2, l); R(x - 1, ch - 5, 7, 2, l); } R(0, ch - 3, w, 3, d); R(0, ch - 3, w, 1, l);
        R(0, ch - 49, w, 2, l); R(0, ch - 47, w, 1, d); R(1, ch - 40, w - 2, 1, l); R(1, ch - 39, w - 2, 1, d); for (let x = 3; x < w - 3; x += 4) R(x, ch - 47, 2, 1, dd); R(m - 11, ch - 45, 22, 4, d); for (let x = m - 9; x < m + 9; x += 3) R(x, ch - 44, 2, 2, l); // cornisa e inscripción
        const a = w - 24, x = 12; EB(x - 2, ch - 34, a + 4, a + 4, l); R(x - 2, ch - 34 + fl(a / 2) + 2, a + 4, 34, c); R(x - 2, ch - 34 + fl(a / 2) + 2, 2, 30, l); R(x + a, ch - 34 + fl(a / 2) + 2, 2, 30, d); hueco(() => { EB(x, ch - 32, a, a, '#000'); R(x, ch - 32 + fl(a / 2), a, 40, '#000'); }); R(m - 2, ch - 36, 4, 5, l); R(m + 1, ch - 36, 1, 5, d); P(m - 1, ch - 32, d);
        if (!['#3a2c48', '#7a7494'].includes(c)) for (const [i, j] of [[3, 12], [4, 9], [w - 5, 20], [w - 4, 17], [w - 6, 15]]) { P(i, ch - j, '#6a9a52'); P(i + 1, ch - j + 1, '#4f7a42'); }
      } else {
        for (const x of [2, w - 4]) { R(x, ch - 30, 2, 30, '#fff'); R(x + 1, ch - 30, 1, 30, '#c4ccdc'); } R(2, ch - 31, w - 4, 2, '#fff'); R(4, ch - 29, w - 8, 1, '#c4ccdc'); // arco con la red en profundidad
        for (let x = 5; x < w - 4; x += 3) L(x, ch - 29, x + (m - x) * .12, ch - 1, '#ffffff66'); for (let y = 4; y < 29; y += 3) R(4, ch - y, w - 8, 1, '#ffffff48'); R(4, ch - 1, w - 8, 1, '#ffffffa0');
        EB(m + 5, ch - 7, 7, 7, '#fff'); R(m + 8, ch - 5, 2, 2, INK); P(m + 6, ch - 6, INK); P(m + 10, ch - 2, INK); P(m + 6, ch - 2, '#c4ccdc'); // la pelota
      }
      R(0, ch - (k === 'arch' ? 50 : k === 'goal' ? 32 : 49), w, 1, borde);
    }); return r;
  };

  /* ---- kiosco, fuente, torre del guardavidas, sombrilla y banco ---- */
  const kiosk0 = PP.kiosk, fuente0 = PP.fountain, torre0 = PP.tower, somb0 = PP.umbrella, banco0 = PP.bench, farol0 = PP.lamp;
  PP.kiosk = (o, rng) => {
    const r = kiosk0(o, rng), w = o.w || 28, c = o.c || '#3f8a5a', l = lt(c, .28), d = dk(c, .24), dd = dk(c, .42);
    r.cv = draw(w, 44, (cw, ch) => {
      R(2, ch - 32, w - 4, 32, c); R(2, ch - 32, 1, 32, l); R(w - 4, ch - 32, 2, 32, d); R(1, ch - 2, w - 2, 2, dd);
      R(4, ch - 27, w - 8, 13, '#2b2440'); R(4, ch - 27, w - 8, 3, '#4a3f5e'); for (let j = 0; j < 2; j++) { for (let x = 5; x < w - 7; x += 4) { const q = ['#fff4e0', '#ffd23a', '#ff8fab', '#7cc8ff', '#ff9a4a', '#8fe0a0'][(x + j * 5) % 6]; R(x, ch - 24 + j * 5, 3, 4, q); R(x, ch - 24 + j * 5, 3, 1, lt(q, .4)); P(x + 1, ch - 22 + j * 5, dk(q, .4)); } R(4, ch - 20 + j * 5, w - 8, 1, '#7a5a44'); } // revistas en sus estantes
      R(1, ch - 14, w - 2, 2, '#c89a62'); R(1, ch - 14, w - 2, 1, '#f0cc94'); R(1, ch - 12, w - 2, 1, dd); // mostrador
      if (o.sign) { R(4, ch - 11, w - 8, 8, dd); R(4, ch - 11, w - 8, 1, l); txt(o.sign, w / 2, ch - 10 + (th(o.sign) > 6 ? -1 : 0), o.signC || '#ffe9a8', 1, .5); } else for (let x = 5; x < w - 6; x += 6) { R(x, ch - 10, 5, 7, d); R(x, ch - 10, 5, 1, l); }
      R(3, ch - 36, w - 6, 3, d); R(1, ch - 34, w - 2, 2, dd); for (let x = 0; x < w; x++) { const q = fl(x / 4) % 2 ? '#fff4e0' : l; R(x, ch - 32, 1, 4, q); if (x % 4 === 1 || x % 4 === 2) P(x, ch - 28, dk(q, .14)); P(x, ch - 32, dk(q, .12)); } // toldo con ondas
      R(3, ch - 36, w - 6, 1, o.edge || CREAM);
    }); return r;
  };
  PP.fountain = o => {
    const r = fuente0(o), c = o.c || '#c9c4d6', l = lt(c, .35), d = dk(c, .16), dd = dk(c, .32), A = '#5ab4ec', AL = '#c4f0ff';
    r.cv = draw(44, 34, (w, ch) => {
      EB(0, ch - 11, w, 7, l); EB(2, ch - 10, w - 4, 5, A); for (const x of [6, 14, 27, 35]) R(x, ch - 8 + x % 2, 4, 1, AL); R(1, ch - 6, w - 2, 4, c); R(1, ch - 6, w - 2, 1, l); for (let x = 4; x < w - 3; x += 5) R(x, ch - 5, 1, 3, d); R(3, ch - 2, w - 6, 2, dd); R(0, ch - 7, 2, 2, l); R(w - 2, ch - 7, 2, 2, d); // pileta
      R(19, ch - 21, 6, 13, c); R(19, ch - 21, 2, 13, l); R(24, ch - 21, 1, 13, dd); R(18, ch - 15, 8, 2, l); R(17, ch - 9, 10, 2, d); EB(11, ch - 24, 22, 7, c); EB(11, ch - 25, 22, 4, l); EB(13, ch - 24, 18, 3, A); R(14, ch - 19, 16, 1, dd); // plato
      R(20, ch - 29, 4, 6, c); R(20, ch - 29, 1, 6, l); EB(19, ch - 32, 6, 4, l); P(22, ch - 33, '#fff');
      for (const s of [-1, 1]) { for (let i = 0; i < 8; i++) P(22 + s * (2 + i), ch - 33 + i * i * .2, i % 2 ? AL : '#fff'); for (let j = 0; j < 11; j++) { P(22 + s * 11, ch - 20 + j, j % 3 ? AL : '#ffffff'); if (j > 6) P(22 + s * 12, ch - 20 + j, '#c4f0ff90'); } R(22 + s * 11 - 1, ch - 9, 3, 1, '#fff'); }
    }); return r;
  };
  PP.tower = o => {
    const r = torre0(o), c = o.c || '#ff8fb0', c2 = o.c2 || '#59d0ff', W0 = '#fff4d8', WD = '#c8b496', l = lt(c, .3), d = dk(c, .2);
    r.cv = draw(30, 52, (w, ch) => {
      for (const [a, b] of [[4, 8], [w - 5, w - 9]]) { L(a, ch, b, ch - 22, W0, 2); L(a + 1, ch, b + 1, ch - 22, WD); } L(6, ch - 5, w - 9, ch - 17, WD); L(w - 7, ch - 5, 9, ch - 17, W0); for (let j = 2; j < 22; j += 4) R(12, ch - j, 6, 1, W0); R(11, ch - 22, 1, 22, WD); R(18, ch - 22, 1, 22, WD); // patas y escalera
      R(1, ch - 24, w - 2, 3, W0); R(1, ch - 22, w - 2, 1, WD); R(4, ch - 38, w - 8, 14, c); for (let j = 3; j < 14; j += 3) R(4, ch - 38 + j, w - 8, 1, d); R(4, ch - 38, 1, 14, l); R(w - 6, ch - 38, 2, 14, d); // casilla de tablas
      R(7, ch - 35, 8, 7, W0); R(8, ch - 34, 6, 5, '#8fd8f4'); L(8, ch - 30, 11, ch - 34, '#e4faff'); R(18, ch - 35, 6, 11, W0); R(19, ch - 34, 4, 10, dk(c2, .15)); P(22, ch - 29, GOLD); for (let x = 1; x < w - 1; x += 4) R(x, ch - 28, 1, 4, W0); R(1, ch - 28, 4, 1, W0); R(w - 5, ch - 28, 4, 1, W0);
      PG([[0, ch - 37], [5, ch - 43], [w - 5, ch - 43], [w, ch - 37]], c2); for (let x = 5; x < w - 4; x += 5) L(x, ch - 43, x + (x - w / 2) * .3, ch - 38, dk(c2, .2)); R(0, ch - 38, w, 1, dk(c2, .3)); EB(w - 12, ch - 27, 6, 6, '#ff6a4a'); R(w - 10, ch - 25, 2, 2, c); // salvavidas
      R(5, ch - 43, w - 10, 1, o.edge || CREAM); R(15, ch - 51, 1, 8, W0); PG([[16, ch - 51], [23, ch - 49], [16, ch - 46]], '#e8455a'); R(16, ch - 51, 3, 1, '#ff8a9a');
    }); return r;
  };
  PP.umbrella = (o, rng) => {
    const r = somb0(o, rng), cs = o.c || ['#ff5a6a', '#fff'];
    r.cv = draw(34, 40, (w, ch) => {
      R(16, ch - 26, 2, 26, '#f0ecf4'); R(17, ch - 26, 1, 26, '#a8a2b8'); R(13, ch - 2, 8, 2, '#8a8498'); R(13, ch - 2, 8, 1, '#c4bed0');
      for (let i = 0; i < w; i++) { const u = (i - 16.5) / 17, a = rd(sqrt(max(0, 1 - u * u)) * 9), v = (u + 1) * 3.49, q = cs[fl(v) % cs.length], b = i % 5 === 0 ? 0 : 1; R(i, ch - 26 - a, 1, a + 1 + b, u > .5 ? dk(q, .16) : u < -.45 ? lt(q, .16) : q); if (v % 1 < .15) R(i, ch - 26 - a + 1, 1, a, dk(q, .22)); P(i, ch - 26 + b, dk(q, .26)); } // gajos, sombra y volado
      if (o.chair) { const c = o.chair, d = dk(c, .28); R(3, ch - 12, 2, 8, c); P(3, ch - 12, lt(c, .4)); R(3, ch - 6, 10, 2, c); R(3, ch - 6, 10, 1, lt(c, .3)); R(4, ch - 4, 1, 4, d); R(11, ch - 4, 1, 4, d); R(19, ch - 11, 13, 2, '#f4ecdc'); R(19, ch - 10, 13, 1, '#c4b8a4'); R(25, ch - 9, 1, 8, '#8a8498'); R(22, ch - 1, 7, 1, '#8a8498'); R(21, ch - 14, 3, 3, '#ff8a4a'); P(23, ch - 15, '#fff'); R(27, ch - 13, 3, 2, '#fff'); } // silla, mesita y un jugo
      R(16, ch - 37, 2, 2, GOLD); R(10, ch - 35, 14, 1, o.edge || CREAM);
    }); return r;
  };
  PP.bench = o => { const c = o.c || '#3f8a5a', l = lt(c, .3), d = dk(c, .24), k = '#3a3348', r = banco0(o); r.cv = draw(22, 14, (w, ch) => { for (const [y, x, n] of [[13, 1, 20], [10, 1, 20], [6, 0, 22]]) { R(x, ch - y, n, 2, c); R(x, ch - y, n, 1, l); P(x + n - 1, ch - y + 1, d); } R(0, ch - 4, 22, 1, d); for (const x of [2, 18]) { R(x, ch - 13, 2, 9, k); R(x, ch - 4, 2, 4, k); R(x - 1, ch - 1, 4, 1, k); P(x, ch - 12, '#8a849c'); } R(0, ch - 9, 2, 1, k); R(20, ch - 9, 2, 1, k); }); return r; };
  PP.lamp = o => { const r = farol0(o), k = o.lk || 0; if (k === 4) return r; const c = o.c || '#2f2a45', h = o.h || 44, o0 = g; g = r.cv.getContext('2d'); try { const ch = r.cv.height; R(8, ch - h + 12, 1, h - 16, lt(c, .22)); R(6, ch - 12, 4, 8, c); R(6, ch - 12, 1, 8, lt(c, .3)); R(5, ch - 13, 6, 1, lt(c, .2)); R(4, ch - 3, 8, 3, c); R(4, ch - 3, 8, 1, lt(c, .3)); R(6, ch - fl(h / 2), 4, 1, lt(c, .2)); } finally { g = o0; } return r; };

  /* ---- letras y carteles ---- */
  const letra = (q, c, k, n) => draw(k * 3 + 3, k * 5 + 2, () => { txt(q, 2, 1, dk(c, .4), k); txt(q, 1, 1, dk(c, .28), k); const b = draw(k * 3, k * 5, (w, h) => { txt(q, 0, 0, c, k); g.globalCompositeOperation = 'source-atop'; R(0, 0, w, 2, lt(c, .35)); R(0, 0, 1, h, lt(c, .2)); for (let i = 0; i < 26; i++) R((i * 7 + n) % w, 3 + (i * 5) % (h - 4), 2, 1, i % 3 ? lt(c, .16) : dk(c, .1)); R(0, h - 2, w, 2, dk(c, .16)); }); g.drawImage(b, 0, 0); });
  const cambia = (q, w, h, nota, d) => { const o = TH[q].plaza.find(p => p.k === 'custom' && p.w === w && p.h === h); if (o) o.d = d; };
  cambia(14, 46, 26, 'RIO', (w, ch) => { [['R', '#2fae6a'], ['I', '#ffc83a'], ['O', '#3f8ae0']].forEach(([q, c], i) => g.drawImage(letra(q, c, 4, i * 3), 1 + i * 15, ch - 25)); R(0, ch - 4, w, 4, '#f4ecdc'); for (let x = 0; x < w; x++) P(x, ch - 3 + rd(sin(x * .7)), '#3a3448'); R(0, ch - 1, w, 1, '#b8ac98'); }); // letras de esmalte sobre la vereda ondulada
  cambia(3, 26, 30, 'MIAU', (w, ch) => { R(1, ch - 3, 24, 3, '#6a6880'); R(1, ch - 3, 24, 1, '#a8a6c0'); R(1, ch - 26, 24, 23, '#a82038'); R(2, ch - 26, 22, 22, '#e8344a'); R(2, ch - 26, 22, 1, '#ff8a94'); R(2, ch - 26, 1, 22, '#ff6a78'); txt('MI', 14, ch - 24, '#8a1830', 2, .5); txt('MI', 13, ch - 25 + 1, '#fff4e0', 2, .5); txt('AU', 14, ch - 13, '#8a1830', 2, .5); txt('AU', 13, ch - 13, '#fff4e0', 2, .5); }); // escultura de letras MIAU
}
