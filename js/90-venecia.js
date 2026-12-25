'use strict';
/* ============ Venecia: el Canal Grande con vida ============
   Puentes de piedra (uno grande al que se sube o por abajo del que se pasa), gondoleros que reman en el fondo, adelante y en cada góndola que se pisa,
   palacios góticos, canales angostos y el puente de Rialto en la pared del fondo. */
{
  const IK = '#1a1424', P1 = '#f2eadb', P2 = '#d6cab6', P3 = '#a89a86', AL = '#5a8a6a', TE = '#c0603c', TD = '#8e4028', OR = '#ffd24a', RJ = '#d8343a', AZ = '#3f6fd0', PL = '#c9d0e4', WL = 222, st = ROOF_ST.canal, c0 = st.canvas;

  /* ---------- góndolas y gondoleros (a = -1 a 1, golpe del remo; d = hacia dónde van) ---------- */
  const remero = (x, y, a, d) => { // de cerca
    x = rd(x); y = rd(y); const hx = x + d * (7 + a * 2), hy = y - 15 + a * 1.5;
    R(x - 3, y - 9, 2, 9, '#262a48'); R(x + 1, y - 9, 2, 9, '#262a48'); R(x - 4 + (d > 0 ? 1 : -1), y - 1, 4, 1, IK); R(x + (d > 0 ? 1 : 0), y - 1, 4, 1, IK);
    L(hx + d * 3, hy - 6, x - d * (3 + a * 7), y + 11, '#b8783e', 2);
    R(x - 4, y - 18, 8, 9, '#fff'); for (let i = 0; i < 3; i++) R(x - 4, y - 17 + i * 3, 8, 1, RJ); R(x - 4, y - 10, 8, 2, RJ); R(x - d * 5, y - 9, 2, 4, RJ);
    L(x - d, y - 16, hx, hy, '#fff', 2); L(x + d * 2, y - 14, hx - d, hy + 4, '#f0e8e0', 2); R(hx - 1, hy - 1, 2, 2, '#e0a070'); R(hx - d - 1, hy + 3, 2, 2, '#e0a070');
    EB(x - 3, y - 25, 7, 8, '#e0a070'); P(x + d * 2, y - 21, IK); R(x + d - 1, y - 19, 3, 1, '#7a4a32'); R(x - 6, y - 24, 13, 2, '#f4d27a'); R(x - 3, y - 27, 7, 3, '#f4d27a'); R(x - 3, y - 25, 7, 1, RJ); L(x - d * 6, y - 23, x - d * 9, y - 20 + a, RJ);
  };
  const remerito = (x, y, a, d) => { // de lejos
    x = rd(x); y = rd(y); R(x - 1, y - 5, 1, 5, '#262a48'); R(x + 1, y - 5, 1, 5, '#262a48'); L(x + d * 4, y - 10, x - d * (2 + a * 4), y + 5, '#b8783e'); R(x - 2, y - 10, 5, 5, '#fff'); R(x - 2, y - 9, 5, 1, RJ); R(x - 2, y - 7, 5, 1, RJ); L(x, y - 9, x + d * 3, y - 8, '#fff');
    R(x - 1, y - 13, 3, 3, '#e0a070'); R(x - 3, y - 13, 7, 1, '#f4d27a'); R(x - 1, y - 14, 3, 1, '#f4d27a');
  };
  const gondola = (x, y, d, s, a, gente) => { // s = 1 cerca, .62 lejos
    x = rd(x); y = rd(y); const l = 36 * s, k = s, q = (u, v) => [x + d * u * l, y + v * k];
    for (let i = 0; i < 3; i++) R(x - l * .8 + i * 4, y + 4 * k + i * 2, l * 1.6 - i * 9, 1, '#d8f4f460');
    PG([q(-1.02, -11), q(-.9, -5), q(-.7, -2), q(.68, -2), q(.88, -6), q(1, -13), q(1.04, -12), q(.92, -1), q(.66, 4), q(-.66, 4), q(-.9, -1)], IK);
    L(...q(-.7, -1), ...q(.7, -1), OR); const [px, py] = q(1, -14); R(px - 1, py, 2, 9 * k, PL); for (let i = 0; i < 3; i++) R(px + (d > 0 ? 1 : -3), py + 1 + i * 3 * k, 2, 1, PL); R(px - (d > 0 ? 1 : 2), py - 1, 3, 1, PL); P(...q(-1.02, -12), OR);
    const [ax, ay] = q(.02, -3); R(ax - 6 * k, ay - 5 * k, 12 * k, 5 * k, '#b8283a'); R(ax - 6 * k, ay - 5 * k, 12 * k, 1, '#f06a78');
    if (gente) for (const [u, c, h] of [[-3, gente[0], '#5a3424'], [4, gente[1], '#e8b85a']]) { const gx = rd(ax + u * k); R(gx - 1, ay - 7 * k, max(3, 4 * k), 4 * k, c); EB(gx - 1, ay - 11 * k, max(3, 4 * k), max(3, 5 * k), '#f0b890'); R(gx - 1, ay - 11 * k, max(3, 4 * k), 1, h); }
    (s < 1 ? remerito : remero)(...q(-.62, -2), a, d);
  };

  /* ---------- piezas nuevas ---------- */
  // puente de piedra con escalones: se puede subir y cruzar por arriba, o pasar por debajo del arco
  ROOF_PROPS.ponteVe = () => ({ pl: [[0, 24, 11], [18, 46, 21], [38, 66, 30], [58, 114, 37], [106, 134, 30], [126, 154, 21], [148, 172, 11]], cv: S(172, 62, (w, h) => {
    const alto = x => x < 20 ? 11 : x < 40 ? 21 : x < 60 ? 30 : x < 112 ? 37 : x < 132 ? 30 : x < 152 ? 21 : 11;
    for (let x = 0; x < w; x++) { const y = h - alto(x), u = (x - 86) / 44, in2 = abs(u) < 1, b = in2 ? h - 27 * sqrt(1 - u * u) : h; R(x, y, 1, b - y, x < 86 ? P2 : '#c8bca8'); if (in2) { R(x, b - 4, 1, 4, fl(Math.atan2(sqrt(1 - u * u), u) * 6) % 2 ? P1 : P3); P(x, b - 1, '#8a7c6a'); } }
    for (let y = h - 8, j = 0; y > h - 36; y -= 6, j++) for (let x = (j % 2) * 6; x < w; x += 12) { const u = (x - 86) / 49; if (h - y < alto(x) - 2 && (abs(u) >= 1 || h - y > 30 * sqrt(1 - u * u) + 1)) { R(x, y, 9, 1, P3); R(x, y - 5, 1, 5, P3); } }
    for (let x = 0; x < w; x += 19) if (abs(x - 86) > 48) R(x + 3, h - 3, 7, 3, AL); EB(80, h - 37, 12, 9, P1); R(83, h - 35, 6, 5, P3); P(85, h - 34, OR); P(86, h - 33, OR); // clave con el león
    for (const [x0, x1, a] of [[0, 20, 11], [20, 40, 21], [40, 60, 30], [60, 112, 37], [112, 132, 30], [132, 152, 21], [152, 172, 11]]) { R(x0, h - a, x1 - x0, 2, P1); R(x0, h - a - 8, x1 - x0, 2, P1); for (let x = x0 + 2; x < x1 - 1; x += 5) { R(x, h - a - 6, 2, 6, P2); P(x, h - a - 6, P1); } R(x0, h - a - 10, 3, 10, P1); } // baranda de balaustres
    for (const x of [62, 107]) { R(x + 1, h - 58, 1, 13, IK); R(x - 1, h - 60, 5, 5, IK); R(x, h - 59, 3, 3, '#ffb8d0'); EB(x - 3, h - 62, 9, 9, '#ffd0e040'); }
  }) });
  const flor = (x, y, c) => { EB(x, y, 5, 4, '#3f8a4a'); P(x + 1, y, c); P(x + 3, y + 1, c); };
  MU.adorno('cavalletto', 20, 27, (w, h) => { L(3, h, 9, 1, '#8a5a34', 2); L(17, h, 11, 1, '#8a5a34', 2); R(0, 5, 20, 14, P1); R(1, 6, 18, 12, '#8ac8f0'); R(1, 13, 18, 5, '#3f8a9a'); R(3, 8, 5, 6, '#e8a090'); R(12, 9, 5, 5, '#e8c890'); PG([[6, 15], [14, 15], [12, 17], [8, 17]], IK); R(0, 19, 20, 2, '#b07a4a'); }); // el cuadro de un pintor
  MU.adorno('mesaSpritz', 22, 24, (w, h) => { PG([[0, 7], [11, 0], [22, 7]], '#f4ece0'); PG([[4, 7], [11, 0], [11, 7]], RJ); PG([[15, 7], [11, 0], [20, 7]], RJ); R(10, 5, 1, 12, IK); R(2, 15, 18, 2, '#fff'); R(10, 16, 2, h, IK); R(6, h - 2, 10, 2, IK); R(5, 10, 3, 5, '#ff8a2a'); P(5, 9, RJ); R(14, 11, 3, 4, '#ff8a2a'); P(16, 10, '#7ad06a'); });
  MU.adorno('violinista', 16, 27, (w, h) => { R(4, h - 9, 3, 9, '#2a2440'); R(9, h - 9, 3, 9, '#2a2440'); R(3, h - 19, 10, 11, '#2a2440'); R(7, h - 18, 2, 8, '#fff'); R(7, h - 18, 2, 2, RJ); EB(4, h - 27, 8, 9, '#f0b890'); R(4, h - 27, 8, 3, '#e8e4f0'); P(10, h - 23, IK); PG([[9, h - 20], [16, h - 19], [16, h - 16], [9, h - 16]], '#b05a28'); L(8, h - 14, 17, h - 24, '#e8d8a8'); L(5, h - 17, 10, h - 14, '#2a2440', 2); });
  MU.adorno('macetasVe', 28, 13, (w, h) => { R(0, 6, 28, h, '#b8623e'); R(0, 6, 28, 2, '#e08a60'); for (let x = 1; x < 26; x += 5) flor(x, 2 + x % 3, ['#ff5a7a', '#fff', '#ff9ac0'][x % 3]); });
  MU.rueda('pizzaRueda', 7, (u, v, r) => r > 40 ? '#c8803a' : r > 31 ? '#e8b060' : [[-2, -3], [3, 1], [-3, 3], [2, -4]].some(([a, b]) => hypot(u - a, v - b) < 1.7) ? '#c8303a' : (u * 3 + v * 5 & 7) === 0 ? '#4a9a4a' : '#ffdc78', { v: 30, bh: 5 });
  MU.ruta(44, { hz: { basquet: 'pizzaRueda', rata: 'cangrejo' }, deco: ['cavalletto', 'mesaSpritz', 'violinista', 'macetasVe'] });
  st.pDeco = .75;
  st.rope = (w, hh, top, ha, hb) => draw(w, hh, () => { for (const [x, a] of [[0, ha], [w - 4, hb]]) { R(x, 1, 4, top - a, '#fff'); for (let y = 2; y < top - a; y += 7) PG([[x, y], [x + 4, y + 3], [x + 4, y + 6], [x, y + 3]], x ? AZ : RJ); } R(0, 0, w, 3, '#b8283a'); R(0, 0, w, 1, T.edge || CREAM); for (let x = 5; x < w - 8; x += 9) { PG([[x, 3], [x + 8, 3], [x + 4, 9]], [RJ, '#fff', '#3fae6a'][(x / 9 | 0) % 3]); EB(x + 7, 3, 3, 3, '#ffe9a0'); } });

  /* ---------- tramos: góndola, puente de piedra, muelle ---------- */
  st.hs.len = (n, sp) => n % 3 === 2 ? { len: max(400, sp * 4), tag: 'p' } : rand() < .7 ? { len: max(96, sp * 1.3) + rand() * 30, tag: 'g' } : null; // cada tres tramos, un puente de piedra
  st.canvas = c => { const { w, hh, rb } = c; if (rb.tag === 'g') return c0(c); if (rb.tag !== 'p' && rb.seed % 3 === 0) return c0(c); // algunos muelles siguen siendo de madera
    R(0, 0, w, hh, P2); for (let x = 0, i = rb.seed; x < w; x += 17, i++) { R(x, 4, 16, hh, i % 3 ? P2 : '#cabda8'); R(x + 16, 4, 1, hh, P3); if (i % 4 === 0) { EB(x + 5, 6, 5, 5, P3); EB(x + 6, 7, 3, 3, P2); } } R(0, 0, w, 3, P1); R(0, 0, w, 1, T.edge || CREAM); R(0, 3, w, 1, P3); for (let x = 0; x < w; x += 5) R(x, hh - 3 - (x * 7 + rb.seed) % 3, 5, 5, AL); R(0, 0, 2, hh, P1); R(w - 3, 3, 3, hh, P3); }; // fondamenta de piedra, con verdín
  const rf0 = routeFeature; routeFeature = function (seg, first, sp) { return seg.rb.tag === 'p' && z === 44 ? false : rf0(seg, first, sp); };
  const fill0 = roofFill;
  roofFill = function (seg, first, sp) {
    if (z !== 44 || seg.rb.tag !== 'p') return fill0(seg, first, sp);
    const h = seg.h, x = seg.x0 + max(66, sp * 1.05) + 86, x2 = x + 86 + max(78, sp * .95); putProp('ponteVe', x, h, true);
    addHz(pick(['bricola', 'cangrejo', 'cassaPesce']), x + 8, h, { still: 1 }); for (const u of [-26, -12, 28]) addObj({ t: 'coin', x: x + u, h: h + 9 }); // por abajo hay un obstáculo; por arriba, más monedas
    if (x2 < seg.x1 - sp * .95) { if (rand() < .5) { addHz('cordaVe', x2, 0, { base: h }); for (let i = -1; i <= 1; i++) addObj({ t: 'coin', x: x2 + i * 10, h: h + 3 }); } else { addHz('bricola', x2, h); coinArc(x2, h + 34, 3, 11); } }
    putProp(pick(['violinista', 'cavalletto', 'mesaSpritz']), seg.x0 + 30, h, false); roofPower(seg, h);
  };

  /* ---------- por delante: el gondolero de cada góndola que se pisa y las que pasan por el agua ---------- */
  st.over = (camX, cy) => {
    for (const s of terr) if (s.rb && s.rb.tag === 'g') {
      const a = rd(s.x0 - camX), b = rd(s.x1 - camX), y = GY - s.h + cy; if (b < -20 || a > W + 20) continue;
      TL([[a + 12, y + 5], [a + 3, y + 2], [a - 3, y - 6]], IK, 4); P(a - 4, y - 8, OR); R(a - 5, y - 7, 2, 2, OR); TL([[b - 12, y + 5], [b - 3, y + 2], [b + 3, y - 7]], IK, 4); R(b + 2, y - 13, 2, 9, PL); for (let i = 0; i < 3; i++) R(b + 4, y - 12 + i * 3, 3, 1, PL); R(b, y - 14, 5, 1, PL);
      remero(a + 15, y, sin(t * 2.4 + s.x0), 1);
    }
    const y0 = GY + 25 + cy; if (H - GY > 26) for (let i = 0; i < 2; i++) { const d = i ? -1 : 1, per = W + 260, u = ((i * 190 + t * (i ? -26 : 15) - camX * (i ? 1.1 : .9)) % per + per) % per - 90; gondola(u, y0 + i * 9 + sin(t * 1.6 + i * 2) * 1.2, d, 1, sin(t * 2.1 + i * 2), i ? [AZ, '#f4e4d0'] : ['#ffb0c8', '#5aa88a']); }
  };

  /* ---------- la pared del fondo ---------- */
  const puentes = [[92, 84, 12, 26], [660 - 32, 72, 11, 25]], cima = (u, w, k, b) => b + k * sin(clamp(u / w, 0, 1) * PI); // canales angostos: [x, ancho, comba, altura de los apoyos]
  const RX = 362, RW = 178, rialto = u => 30 + 34 * sin(clamp(u / RW, 0, 1) * PI) ** .9;
  Object.assign(st.back, { cvH: 300, cvW: 768, par: .62, vpar: .9, draw(c, lits, rng) {
    const ogiva = (x, y, w, h, luz) => { PG([[x - 1, y + 6], [x + 1, y + 2], [x + w / 2, y - 2], [x + w - 1, y + 2], [x + w + 1, y + 6]], P1); R(x - 1, y + 5, w + 2, h - 4, P1); const g1 = luz ? rng.pick(['#ffe0a0', '#ffd07a']) : '#34466e'; PG([[x + 1, y + 7], [x + w / 2, y + 1], [x + w - 1, y + 7]], g1); R(x + 1, y + 6, w - 2, h - 6, g1); if (!luz) L(x + 2, y + 9, x + w - 2, y + 7, '#6a84b0'); };
    const pal = (x, w, h, col, sh) => { // un palacio: puerta de agua, piso noble con galería gótica, postigos, flores y tejas
      const top = WL - h, os = dk(col, .16); PG([[x - 3, top - 3], [x + 7, top - 14], [x + w - 7, top - 14], [x + w + 3, top - 3]], TE); for (let q = x + 2; q < x + w; q += 4) L(q, top - 4, q + (q < x + w / 2 ? 2 : -2), top - 13, TD); for (let q = x + 12; q < x + w - 14; q += 30 + rng.i(0, 14)) { R(q, top - 25, 5, 14, col); PG([[q - 3, top - 32], [q + 8, top - 32], [q + 5, top - 25], [q, top - 25]], P2); R(q - 3, top - 32, 11, 1, P1); }
      R(x, top, w, h, col); for (let i = 0; i < w / 14; i++) { const a = x + rng.i(4, w - 16), b = top + rng.i(8, h - 40), q = rng.i(5, 11); R(a, b, q, 5, '#b8684a'); R(a, b + 2, q, 1, '#d89070'); R(a + 3, b, 1, 5, '#d89070'); } R(x, top, 3, h, lt(col, .22)); R(x + w - 5, top, 5, h, os);
      R(x - 3, top - 4, w + 6, 4, P1); R(x - 3, top, w + 6, 1, os); for (let q = x; q < x + w; q += 5) R(q, top + 1, 2, 2, P2);
      let f = 0; for (let y = WL - 60; y > top + 6; y -= 34, f++) {
        R(x, y + 28, w, 2, P1); R(x, y + 30, w, 1, os);
        if (f === 0) { const n = fl((w - 16) / 11), a = x + fl((w - n * 11) / 2) + 1; for (let i = 0; i < n; i++) { ogiva(a + i * 11, y + 6, 8, 20, rng.chance(.45)); if (i < n - 1) { EB(a + i * 11 + 7, y, 6, 6, P1); EB(a + i * 11 + 9, y + 2, 2, 2, os); } } R(a - 4, y + 27, n * 11 + 5, 3, P1); R(a - 4, y + 19, n * 11 + 5, 2, P1); for (let q = a - 3; q < a + n * 11; q += 4) R(q, y + 21, 2, 6, P1); }
        else for (let q = x + 9 + (w % 19 >> 1); q < x + w - 14; q += 19) { ogiva(q, y + 6, 8, 17, rng.chance(.35)); R(q - 5, y + 11, 4, 12, sh); R(q + 9, y + 11, 4, 12, sh); for (let v = y + 13; v < y + 22; v += 3) { R(q - 5, v, 4, 1, dk(sh, .25)); R(q + 9, v, 4, 1, dk(sh, .25)); } R(q - 2, y + 23, 12, 2, P1); if (rng.chance(.5)) { R(q - 2, y + 22, 12, 3, TE); for (let v = 0; v < 10; v += 4) flor(q - 2 + v, y + 19, rng.pick(['#ff5a7a', '#ff9ac0', '#fff'])); } }
      }
      R(x, WL - 30, w, 30, P2); for (let y = WL - 30, j = 0; y < WL; y += 6, j++) { R(x, y, w, 1, P3); for (let q = x + (j % 2) * 7; q < x + w; q += 14) R(q, y, 1, 6, P3); } R(x, WL - 31, w, 2, P1);
      const d = x + fl(w / 2) - 8; PG([[d - 2, WL], [d - 2, WL - 17], [d + 8, WL - 27], [d + 18, WL - 17], [d + 18, WL]], P1); PG([[d + 1, WL], [d + 1, WL - 16], [d + 8, WL - 23], [d + 15, WL - 16], [d + 15, WL]], '#2a1c28'); R(d + 4, WL - 13, 9, 9, '#7a4a30'); R(d + 8, WL - 13, 1, 9, '#2a1c28'); R(d - 4, WL - 4, 24, 2, P1); R(d - 6, WL - 2, 28, 2, P2);
      for (const q of [x + 8, x + w - 17]) { R(q, WL - 21, 9, 10, P1); R(q + 1, WL - 20, 7, 8, '#2a2a44'); for (const v of [3, 5]) R(q + v, WL - 20, 1, 8, P3); } for (let q = x; q < x + w; q += 4) R(q, WL - 3 - (q * 7) % 3, 4, 6, AL);
      if (rng.chance(.6)) { R(d - 8, WL - 32, 32, 3, RJ); for (let q = d - 8; q < d + 24; q += 8) { PG([[q, WL - 29], [q + 4, WL - 29], [q + 4, WL - 23], [q, WL - 23]], RJ); PG([[q + 4, WL - 29], [q + 8, WL - 29], [q + 8, WL - 23], [q + 4, WL - 23]], '#fff'); } }
    };
    const calle = (x, w, k, b) => { // un canal angosto entre dos casas, con su puente
      const F = ['#c08a8a', '#b89a88', '#a87a80']; R(x, WL - 128, w * .4, 128, F[0]); R(x + w * .6, WL - 142, w * .4 + 1, 142, F[1]); R(x + w * .32, WL - 104, w * .36, 104, F[2]); R(x + w * .4 - 3, WL - 128, 3, 128, dk(F[0], .2)); R(x + w * .6, WL - 142, 3, 142, dk(F[1], .2)); for (const [a, e, n] of [[x + 6, x + w * .4 - 8, 120], [x + w * .6 + 7, x + w - 7, 132], [x + w * .4 + 3, x + w * .6 - 4, 98]]) for (let y = WL - n; y < WL - 46; y += 17) for (let q = a; q < e; q += 10) R(q, y, 5, 9, rng.chance(.4) ? '#ffd890' : '#5a4a6a');
      for (const [y, m] of [[WL - 96, 5], [WL - 72, 6]]) { for (let q = 0; q < w; q++) P(x + q, y + sin(q / w * PI) * m, P1); for (let q = 8; q < w - 10; q += 12) { const v = y + 1 + sin(q / w * PI) * m; R(x + q, v, 8, 7 + q % 4, ['#fff', '#ff9ab0', '#7cc8ff', '#ffd878'][(q + y) % 4]); } } // ropa tendida
      R(x, WL - 12, w, 12, '#35788a'); for (let q = 0; q < 9; q++) R(x + rng.i(2, w - 9), WL - rng.i(1, 11), 6, 1, '#7ac0cc');
      for (let q = 0; q < w; q++) { const y = WL - cima(q, w, k, b), u = (q - w / 2) / (w * .36), e = abs(u) < 1 ? WL - 3 - 22 * sqrt(1 - u * u) : WL; R(x + q, y, 1, e - y, P2); R(x + q, y, 1, 2, P1); if (abs(u) < 1) { R(x + q, e - 3, 1, 3, q % 6 < 3 ? P1 : P3); } R(x + q, y - 7, 1, 2, P1); if (q % 5 < 2) R(x + q, y - 5, 1, 5, P2); if (q % 9 === 0 && e - y > 9) R(x + q, y + 4, 1, 3, P3); }
      for (const q of [2, w - 6]) { const y = WL - cima(q, w, k, b); R(x + q, y - 11, 4, 12, P1); R(x + q + 1, y - 22, 1, 11, IK); EB(x + q - 1, y - 26, 5, 5, '#ffd0e0'); }
    };
    // lejos: la cúpula de la Salute y el campanario de San Marcos, sobre el Rialto
    const H1 = '#c8a8c0', H2 = '#dcc0d0', H3 = '#a88aa8'; R(RX, WL - 40, RW, 40, '#b898b8'); for (let q = RX; q < RX + RW; q += 13) R(q, WL - 40 - (q * 7) % 16, 12, 40, q % 2 ? H1 : '#bc9cb8'); for (const [q, r, b] of [[RX + 34, 17, 96], [RX + 66, 10, 84]]) { R(q - r, WL - b, r * 2, b, H1); EB(q - r - 1, WL - b - r * 1.2, r * 2 + 3, r * 2.4, H2); EB(q, WL - b - r * 1.1, r, r * 2.1, H1); R(q - r - 2, WL - b + r * .9, r * 2 + 5, 3, H2); R(q - 2, WL - b - r * 1.2 - 7, 5, 8, H2); R(q, WL - b - r * 1.2 - 13, 1, 6, H3); }
    { const q = RX + 134; R(q, WL - 152, 16, 152, '#c88a78'); R(q, WL - 152, 4, 152, '#dca48c'); for (const v of [7, 11]) R(q + v, WL - 148, 1, 140, '#b07464'); R(q - 2, WL - 160, 20, 3, H2); R(q - 1, WL - 157, 18, 14, H2); for (const v of [1, 6, 11]) R(q + v, WL - 154, 3, 9, H3); R(q - 1, WL - 170, 18, 10, '#c88a78'); PG([[q - 1, WL - 170], [q + 8, WL - 196], [q + 17, WL - 170]], '#8ab0a8'); PG([[q - 1, WL - 170], [q + 8, WL - 196], [q + 8, WL - 170]], '#a8ccc0'); R(q + 8, WL - 201, 1, 5, OR); }
    pal(0, 92, 142, '#e8a090', '#3f7a5a'); calle(...puentes[0]); pal(176, 78, 116, '#d87a5a', '#3a5a7a'); pal(254, 108, 154, '#f0d8a8', '#8a4a3a'); pal(540, 88, 132, '#e8b8a8', '#3f7a5a'); calle(...puentes[1]); pal(700, 68, 150, '#e0b070', '#7a3a4a');
    for (let q = 0; q < RW; q++) { // el Rialto: arco de piedra, galería de tiendas y pórtico en el medio
      const y = WL - rialto(q), u = (q - RW / 2) / (RW * .37), e = abs(u) < 1 ? WL - 2 - 46 * sqrt(1 - u * u) : WL, x = RX + q; R(x, y, 1, e - y, q < RW / 2 ? P2 : '#cabeaa'); R(x, y, 1, 2, P1); if (abs(u) < 1) R(x, e - 5, 1, 5, fl(Math.atan2(sqrt(1 - u * u), u) * 11) % 2 ? P1 : P3); R(x, y - 6, 1, 2, P1); if (q % 5 < 2) R(x, y - 4, 1, 4, P1); if (q > 16 && q < RW - 16) { R(x, y - 32, 1, 26, P1); R(x, y - 35, 1, 3, q % 4 ? TE : TD); }
    }
    for (let q = 20; q < RW - 26; q += 13) { if (abs(q + 5 - RW / 2) < 16) continue; const y = WL - rialto(q + 4); EB(RX + q, y - 28, 9, 10, '#4a3248'); R(RX + q, y - 23, 9, 17, '#4a3248'); R(RX + q + 1, y - 13, 7, 6, [RJ, AZ, '#3fae6a', OR][(q / 13 | 0) % 4]); if (q % 2) R(RX + q + 2, y - 21, 5, 4, '#ffe0a0'); }
    { const x = RX + RW / 2, y = WL - rialto(RW / 2); R(x - 17, y - 44, 34, 40, P1); PG([[x - 21, y - 44], [x, y - 58], [x + 21, y - 44]], P1); PG([[x - 15, y - 46], [x, y - 55], [x + 15, y - 46]], P2); EB(x - 10, y - 38, 21, 22, '#e8b8c8'); R(x - 10, y - 27, 21, 21, '#e8b8c8'); R(x - 17, y - 6, 34, 2, P1); EB(x - 3, y - 53, 6, 5, OR); }
    R(0, WL, 768, 80, c); for (let i = 0; i < 90; i++) R(rng.i(0, 760), WL + 1 + rng.i(0, 40), 4 + rng.i(0, 9), 1, rng.pick(['#8fd0d8', '#5aa8b4', '#e8c0a8', '#2f7484'])); for (const x of [6, 82, 184, 246, 262, 352, 548, 620, 706, 760]) { R(x, WL - 34, 3, 44, '#fff'); for (let y = WL - 33; y < WL + 8; y += 7) PG([[x, y], [x + 3, y + 3], [x + 3, y + 6], [x, y + 3]], x % 4 ? RJ : AZ); R(x - 1, WL - 37, 5, 4, OR); R(x - 1, WL + 9, 5, 1, '#d8f4f4'); }
  }, motion(x, by) { // gente que cruza los puentes, góndolas con su gondolero y destellos en el agua
    const on = (a, m = 40) => a > -m && a < W + m, w = by + WL, cs = [RJ, AZ, '#3fae6a', OR, '#b06ad8', '#fff'];
    const paseante = (u, y, i) => { R(u, y - 4, 1, 4, '#2a2440'); R(u + 2, y - 4 + fl(t * 5 + i) % 2, 1, 3, '#2a2440'); R(u - 1, y - 9, 5, 5, cs[i % 6]); R(u, y - 12, 3, 3, '#f0b890'); R(u, y - 13, 3, 1, i % 2 ? '#5a3424' : '#e8b85a'); };
    for (const [px, pw, k, b] of puentes) if (on(x + px + pw / 2, pw)) for (let i = 0; i < 2; i++) { const u = (t * (7 + i * 3) + i * 40) % pw, q = i ? pw - u : u; paseante(rd(x + px + q), rd(w - cima(q, pw, k, b)) - 1, i + px); }
    if (on(x + RX + RW / 2, RW)) for (let i = 0; i < 3; i++) { const u = (t * (6 + i * 2) + i * 60) % RW, q = i % 2 ? RW - u : u; if (q < 14 || q > RW - 16) paseante(rd(x + RX + q), rd(w - rialto(q)) - 1, i); }
    for (let i = 0; i < 26; i++) if (sin(t * 2.2 + i * 1.9) > .1) { const u = x + (i * 113) % 768; if (on(u, 10)) R(u, w + 2 + (i * 5) % 17, 5 + i % 4, 1, i % 3 ? '#b8ecf0' : '#ffe8c0'); }
    for (let i = 0; i < 3; i++) { const d = i % 2 ? -1 : 1, u = x + ((d * t * (9 + i * 3) + i * 262) % 768 + 768) % 768; if (on(u)) gondola(u, w + 7 + i * 3 + sin(t * 1.5 + i) * .8, d, .62, sin(t * 2.3 + i * 2), [['#ffb0c8', '#fff'], [OR, AZ], null][i]); }
  } });
}
