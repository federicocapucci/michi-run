'use strict';
/* ============ Edificios emblemáticos redibujados, primera parte ============
   Cada uno con volumen (luz a la izquierda, sombra a la derecha), textura, detalles propios y algo que se mueve.
   EM.pone(ciudad, { w, h, p, d, vivo }): d dibuja lo fijo y vivo(x, y, h) lo que se mueve (en las fotos del pasaporte se dibuja quieto). */
let emVivo = false; // true mientras se arma el lienzo del juego: lo que se mueve no se dibuja en el lienzo fijo
const EM = {
  pone(z0, o) { const m = LM[z0][0], d0 = o.d || m.d; Object.assign(m, o); m.d = function (w, h, Y, pal) { d0.call(m, w, h, Y, pal); if (m.vivo && !emVivo) m.vivo(0, 0, h); }; },
  muro(x, y, w, h, c, k = 'sillar', sd = 1) { // pared con hiladas, piezas de tonos distintos y volumen
    x = rd(x); y = rd(y); w = rd(w); h = rd(h); R(x, y, w, h, c); const rn = RNG(sd * 97 + x * 7 + h * 3), br = k === 'ladrillo', bh = br ? 3 : k === 'grande' ? 8 : 6, bw = br ? 7 : k === 'grande' ? 16 : 11, a1 = lt(c, .12), a2 = dk(c, .08), jt = dk(c, .15);
    if (k !== 'liso') for (let j = 0, yy = y; yy < y + h; j++, yy += bh) { const hh = min(bh, y + h - yy); for (let q = x - (j % 2) * (bw >> 1); q < x + w; q += bw) { const a = max(x, q), b = min(x + w, q + bw), r = rn(); if (r < .34 && b > a) R(a, yy, b - a, hh, r < .17 ? a1 : a2); if (q + bw - 1 < x + w && q + bw - 1 >= x) R(q + bw - 1, yy, 1, hh, jt); } if (hh === bh) R(x, yy + bh - 1, w, 1, jt); }
    if (w > 7) { R(x, y, 2, h, lt(c, .3)); R(x + w - 3, y, 3, h, dk(c, .24)); R(x + w - 5, y, 2, h, dk(c, .12)); }
  },
  arco(x, y, w, h, m, dn = '#3a2a38', o = {}) { // vano con arco de medio punto, marco, clave y profundidad
    x = rd(x); y = rd(y); w = rd(w); h = rd(h); const f = o.f ?? 2, r = w / 2; if (f) { EB(x - f, y - f, w + f * 2, w + f * 2, m); R(x - f, y + r, w + f * 2, h - r, m); }
    EB(x, y, w, w, dn); R(x, y + r, w, h - r, dn); R(x, y + r, 1, h - r, lt(dn, .22)); if (w > 7) { R(x + w - 2, y + r, 2, h - r, dk(dn, .3)); R(x + 2, y + h - 3, w - 4, 3, lt(dn, .12)); }
    if (f && w > 6) { R(x + rd(r) - 1, y - f - 1, 3, f + 2, lt(m, .35)); R(x - f, y + r - 1, f, 2, lt(m, .3)); R(x + w, y + r - 1, f, 2, dk(m, .1)); }
  },
  ojiva(x, y, w, h, m, dn = '#3a2a38', f = 1) { const t0 = w * .85, ln = (e, c) => { for (let j = -e; j < h; j++) { const u = clamp((j + e) / (t0 + e), 0, 1), hw = (w / 2 + e) * (1 - (1 - u) ** 1.8); if (hw > .4) R(x + w / 2 - hw, y + j, hw * 2, 1, c); } }; if (f) ln(f, m); ln(0, dn); R(x, y + t0, 1, h - t0, lt(dn, .25)); },
  colu(x, y, w, h, c) { x = rd(x); y = rd(y); for (let i = 0; i < w; i++) { const u = (i + .5) / w; R(x + i, y, 1, h, u < .2 ? lt(c, .12) : u < .42 ? lt(c, .35) : u < .66 ? c : u < .84 ? dk(c, .14) : dk(c, .27)); } if (w > 6) for (let i = 1; i < w; i += 2) R(x + i, y + 2, 1, h - 4, '#00000014'); R(x - 1, y, w + 2, 2, lt(c, .3)); R(x - 1, y + 2, w + 2, 1, dk(c, .2)); R(x - 1, y + h - 2, w + 2, 2, dk(c, .06)); },
  corn(x, y, w, c) { R(x - 2, y, w + 4, 2, lt(c, .4)); R(x - 1, y + 2, w + 2, 1, dk(c, .1)); R(x, y + 3, w, 2, dk(c, .24)); for (let q = x; q < x + w - 1; q += 4) R(q, y + 3, 2, 1, lt(c, .2)); R(x, y + 5, w, 1, '#00000030'); },
  bal(x, y, w, c) { R(x, y, w, 1, lt(c, .4)); for (let q = x + 1; q < x + w - 1; q += 3) R(q, y + 1, 1, 4, q % 2 ? c : dk(c, .1)); for (let q = x; q < x + w; q += 19) { R(q, y - 1, 3, 6, c); R(q, y - 1, 1, 6, lt(c, .4)); } R(x, y + 5, w, 1, dk(c, .18)); },
  cup(cx, y, r, ht, c, o = {}) { // cúpula con volumen; y = fila de la base
    for (let j = 0; j < ht; j++) { const hw = r * (o.f ? o.f(j / ht) : sqrt(1 - (j / ht) ** 2)), yy = y - 1 - j; R(cx - hw, yy, hw * 2, 1, c); R(cx - hw * .82, yy, hw * .62, 1, lt(c, .22)); R(cx + hw * .3, yy, hw * .7, 1, dk(c, .14)); R(cx + hw * .72, yy, hw * .28, 1, dk(c, .28)); if (o.fila && j % o.fila === 0) R(cx - hw, yy, hw * 2, 1, '#00000022'); if (o.nerv) for (let k = 0; k <= o.nerv; k++) { const s = sin((k / o.nerv - .5) * PI); R(cx + hw * s - (s > .9 ? 1 : 0), yy, o.gn || 1, 1, o.nc || lt(c, .5)); } }
  },
  techo(pts, c) { PG(pts, c); }, // plano de tejas
  estat(x, y, h, c) { R(x - 1, y - h + 3, 3, h - 3, c); R(x - 1, y - h + 3, 1, h - 3, lt(c, .4)); R(x - 1, y - h, 3, 3, lt(c, .2)); P(x + 2, y - h + 5, c); },
  asta(x, y, h) { R(x, y - h, 1, h, '#8a8494'); P(x, y - h - 1, GOLD); },
  band(x, y, cs, w = 13, v = 0, alto = 2) { for (let i = 0; i < w; i++) { const dy = rd(sin(t * 5 - i * .55) * min(1.5, i * .22)); cs.forEach((c, j) => R(v ? x + i : x + i, y + dy + (v ? 0 : j * alto), 1, v ? alto * 3 : alto, v ? cs[fl(i / w * cs.length)] : c)); } }, // bandera al viento: franjas horizontales, o verticales con v
  piso(w, h) { for (let x = 0; x < w; x++) { if (x % 2) P(x, h - 1, '#00000050'); if (x % 4 === 0) P(x, h - 2, '#00000038'); } },
  luz: () => MU.noche(),
  halo(x, y, w, h, c, a) { const o = g.globalAlpha; g.globalAlpha = o * a * .28; for (let i = 0; i < 7; i++) { const k = 1.3 - i * .15; EB(x + w * (1 - k) / 2, y + h * (1 - k) / 2, w * k, h * k, c); } g.globalAlpha = o; } // resplandor que se desvanece hacia el borde
};
// en el juego, el lienzo fijo va sin lo que se mueve, y eso se dibuja en cada cuadro
{ const add0 = addLandmark; addLandmark = function (def) { emVivo = !!def.vivo && richArt(); try { add0(def); } finally { emVivo = false; } }; }

/* ==================== 0 · Kioto · Pagoda de Yasaka ==================== */
EM.pone(0, {
  d(w, h, Y) {
    const cx = 43, rj = '#b8402c', rd2 = '#7e2a20', tj = '#4c556e', tl = '#76819c', td = '#333a50', bl = '#f6ecd4';
    EM.muro(6, Y(5), 74, 5, '#a8a094'); R(33, Y(6), 20, 6, '#c0b8aa'); for (let i = 0; i < 3; i++) R(34 - i, Y(5) + i * 2, 18 + i * 2, 1, '#8a8276');
    for (let i = 0; i < 5; i++) {
      const bw = 25 - i * 3, ew = 40 - i * 5, b = 30 + i * 26, a = i ? 30 + (i - 1) * 26 : 5, x0 = cx - bw, hh = b - a - 8, y0 = Y(b) + 8;
      R(x0, y0, bw * 2, hh, bl); R(x0 + bw * 1.5, y0, bw * .5, hh, '#dccdb0'); R(x0, y0, bw * 2, 3, '#5a2a22'); // sombra bajo el alero
      for (let q = 0; q <= 4; q++) { const x = rd(x0 + q * (bw * 2 - 3) / 4); R(x, y0, 3, hh, rj); R(x, y0, 1, hh, '#e06a4a'); R(x + 2, y0, 1, hh, rd2); }
      const dx = rd(cx - bw / 4) + 1, dw = rd(bw / 2) - 1; if (i % 2 === 0) { R(dx, y0 + 4, dw, hh - 5, '#6a2c20'); R(dx + fl(dw / 2), y0 + 4, 1, hh - 5, '#3a1814'); P(dx + fl(dw / 2) - 1, y0 + 9, GOLD); P(dx + fl(dw / 2) + 1, y0 + 9, GOLD); } for (const s of i % 2 ? [-.5, 0, .5] : [-.72, .72]) { const wx = rd(cx + s * bw) - 2; R(wx, y0 + 5, 5, 6, '#2e5a48'); for (let q = 0; q < 5; q += 2) R(wx + q, y0 + 5, 1, 6, '#6aa088'); }
      if (i) { R(x0 - 3, Y(a) - 4, bw * 2 + 6, 1, rj); for (let x = x0 - 3; x < x0 + bw * 2 + 3; x += 3) R(x, Y(a) - 4, 1, 4, rd2); R(x0 - 3, Y(a) - 2, bw * 2 + 6, 1, rj); }
      for (let x = cx - ew + 6; x < cx + ew - 6; x += 3) { R(x, Y(b) + 7, 1, 2, '#e8a060'); R(x + 1, Y(b) + 8, 1, 1, rd2); } R(cx - bw - 5, Y(b) + 6, bw * 2 + 10, 1, rd2);
      for (let j = 0; j < 7; j++) { const hw = ew - 5 + 5 * (j / 6) ** 2 - (j > 5 ? 0 : 0), up = 0; R(cx - hw, Y(b) + j - up, hw * 2, 1, j === 0 ? tl : j === 6 ? td : tj); } // faldón
      for (let x = cx - ew + 4; x < cx + ew - 3; x += 3) { R(x, Y(b) + 1, 1, 5, tl); R(x + 1, Y(b) + 1, 1, 5, td); P(x, Y(b) + 6, '#98a2ba'); }
      for (const s of [-1, 1]) { TL([[cx + s * (ew - 5), Y(b) + 5], [cx + s * ew, Y(b) + 4], [cx + s * (ew + 2), Y(b)]], tj, 2); P(cx + s * (ew + 2), Y(b) - 1, GOLD); R(cx + s * ew, Y(b) + 7, 1, 2, GOLD); }
    }
    R(cx - 5, Y(137), 11, 3, td); R(cx - 4, Y(138), 9, 1, tl); R(cx, Y(158), 1, 21, '#c8902a'); for (let j = 0; j < 6; j++) { const q = 4 - (j >> 1); R(cx - q, Y(141 + j * 2.6), q * 2 + 1, 1, GOLD); P(cx - q, Y(141 + j * 2.6), '#fff0a0'); } EB(cx - 1, Y(159), 3, 3, '#fff0a0'); EM.piso(w, h);
  }, vivo(x, y, h) { // faroles que se hamacan en los aleros
    for (const [i, s] of [[0, -1], [0, 1], [2, -1], [2, 1]]) { const ew = 40 - i * 5, a = rd(sin(t * 2 + i + s) * .9), u = x + 43 + s * (ew - 5), v = y + h - (30 + i * 26) + 9; if (EM.luz() > .3) EB(u - 5 + a, v - 1, 11, 12, '#ff9a4a30'); R(u, v, 1, 2, '#2b1838'); R(u - 2 + a, v + 2, 5, 5, '#e8452f'); R(u - 1 + a, v + 2, 2, 5, '#ffb060'); R(u - 1 + a, v + 7, 3, 1, '#2b1838'); }
  }
});

/* ==================== 1 · París · Torre Eiffel ==================== */
EM.pone(1, {
  d(w, h, Y) {
    const c = '#8c6a54', l = '#c49c78', d = '#5c4338', cx = 66, out = v => v < 50 ? lerp(62, 33, (v / 50) ** .72) : v < 94 ? lerp(25, 13.5, (v - 50) / 44) : lerp(10.5, 1.3, ((v - 94) / 76) ** .8), leg = v => v < 50 ? lerp(19, 11, v / 50) : v < 94 ? lerp(9, 5, (v - 50) / 44) : 0;
    for (const s of [-1, 1]) { const x = cx + s * 53; EM.muro(x - 12, Y(7), 24, 7, '#c8bca8'); R(x - 13, Y(8), 26, 2, '#e8dcc8'); }
    for (let v = 7; v < 170; v++) { const o = out(v), g1 = leg(v), y = Y(v) - 1; if (g1) for (const s of [-1, 1]) { const a = s < 0 ? cx - o : cx + o - g1; R(a, y, g1, 1, v % 13 === 0 ? l : '#5c433860'); R(a, y, 2, 1, s < 0 ? l : c); R(a + g1 - 2, y, 2, 1, s < 0 ? c : d); const k = (v % 13) / 13 * (g1 - 3); R(a + 1 + k, y, 1, 1, l); R(a + g1 - 2 - k, y, 1, 1, c); } else { R(cx - o, y, o * 2, 1, '#5c433850'); R(cx - o, y, min(2, o), 1, l); R(cx + o - min(2, o), y, min(2, o), 1, d); const k = (v % 8) / 8 * max(0, o * 2 - 2); if (o > 2) { P(cx - o + k, y, l); P(cx + o - 1 - k, y, c); if (v % 8 === 0) R(cx - o, y, o * 2, 1, c); } } }
    for (let x = -36; x <= 36; x++) { const u = x / 36, y = Y(46) + 28 * (1 - sqrt(1 - u * u * .97)); R(cx + x, y, 1, 2, l); R(cx + x, y + 5, 1, 1, c); if (x % 4 === 0) R(cx + x, y + 2, 1, 3, c); } // el gran arco
    const piso = (x0, x1, v, hh) => { R(x0, Y(v), x1 - x0, hh, c); R(x0, Y(v), x1 - x0, 1, '#e4c4a0'); R(x0, Y(v) + hh - 1, x1 - x0, 1, d); for (let x = x0 + 1; x < x1 - 2; x += 4) { R(x, Y(v) + 2, 3, hh - 3, d); P(x + 1, Y(v) + 2, l); } R(x1 - 2, Y(v), 2, hh, d); for (let x = x0; x < x1; x += 3) R(x, Y(v) - 3, 1, 3, d); R(x0, Y(v) - 4, x1 - x0, 1, l); };
    piso(22, 110, 50, 8); piso(50, 82, 72, 4); piso(46, 86, 94, 7); R(cx - 6, Y(152), 12, 3, d); R(cx - 6, Y(152), 12, 1, l); R(cx - 4, Y(158), 8, 6, c); R(cx - 4, Y(158), 3, 6, l); EB(cx - 3, Y(163), 7, 6, d); R(cx, Y(174), 1, 12, l); P(cx, Y(175), '#ff5a5a');
    { const G = '#2f6a4e', gl = '#5aa080'; R(5, Y(24), 24, 24, G); R(5, Y(24), 2, 24, gl); R(26, Y(24), 3, 24, '#1e4836'); R(8, Y(17), 10, 9, '#ffe9a8'); R(8, Y(17), 10, 1, '#fff'); R(12, Y(17), 1, 9, G); R(20, Y(16), 6, 16, '#1e4836'); P(21, Y(8), GOLD); R(8, Y(7), 10, 5, '#3f7a62'); for (let x = 3; x < 31; x += 4) { R(x, Y(26), 4, 5, (x >> 2) % 2 ? '#d8303a' : '#fff4e4'); EB(x, Y(22), 4, 3, (x >> 2) % 2 ? '#d8303a' : '#fff4e4'); } R(3, Y(26), 28, 1, '#fff'); } EM.piso(w, h);
  }, vivo(x, y, h) { // de noche se enciende y centellea; siempre gira el faro
    const n = EM.luz(), cx = x + 66; if (n > .3) for (let i = 0; i < 46; i++) { const v = 10 + (i * 37) % 155, o = v < 50 ? lerp(60, 33, v / 50) : v < 94 ? lerp(25, 13, (v - 50) / 44) : lerp(10, 1, (v - 94) / 76); if (sin(t * 7 + i * 2.3) > .35) { P(cx + ((i % 2) * 2 - 1) * o * (.8 + (i % 3) * .1), y + h - v, '#fff4b0'); } } const a = sin(t * .9) * 46; if (n > .3) { g.globalAlpha = .22; PG([[cx, y + h - 163], [cx + a * 2, y + h - 178], [cx + a * 2, y + h - 158]], '#fff6d0'); g.globalAlpha = 1; } EB(cx - 1, y + h - 163, 3, 3, fl(t * 3) % 2 ? '#fff' : '#ffe08a');
  }
});

/* ==================== 2 · El Cairo · Gran Pirámide ==================== */
EM.pone(2, {
  d(w, h, Y) {
    const rn = RNG(222), L1 = ['#f2cc88', '#ecc27a', '#f6d698', '#e6b86e'], D1 = ['#c8924e', '#be8644', '#d29c58', '#b67c3e'];
    for (let i = 0; i < 7; i++) for (let k = 0; k < 2; k++) { const x0 = i * 11, x1 = w - i * 11, y = Y(14 * i + 7 * (k + 1)), m = w / 2 + 6; for (let x = x0 - (k * 5); x < x1; x += 11) { const a = max(x0, x), b = min(x1, x + 11); if (b <= a) continue; const s = a + 5 > m; R(a, y, b - a, 7, rn.pick(s ? D1 : L1)); R(a, y, b - a, 1, s ? '#dcae6c' : '#ffe6b4'); R(b - 1, y, 1, 7, s ? '#9a6430' : '#c89a58'); if (rn() < .16) R(a + 2, y + 3, 3, 2, s ? '#a87038' : '#d8aa62'); } R(x0, y + 6, x1 - x0, 1, '#a8703890'); if (k === 0) R(x0, Y(14 * i) - 2, x1 - x0, 2, i ? '#8a562a80' : '#8a562a50'); }
    for (let i = 1; i < 7; i++) { R(i * 11 - 11, Y(14 * i), 11, 1, '#fff2cc'); R(i * 11, Y(14 * i) - 14, 2, 14, '#ffeec4'); R(w - i * 11 - 2, Y(14 * i) - 14, 2, 14, '#8a5a2c'); }
    PG([[66, Y(98)], [77, Y(111)], [88, Y(98)]], '#ffd23a'); PG([[77, Y(111)], [88, Y(98)], [79, Y(98)]], '#d8902a'); L(77, Y(111), 70, Y(99), '#fff6c0');
    for (const s of [0, 1]) { R(63 + s * 25, Y(20), 5, 20, s ? '#c8924e' : '#f2cc88'); R(62 + s * 25, Y(21), 7, 2, '#ffe6b4'); } PG([[62, Y(20)], [78, Y(29)], [94, Y(20)]], '#e6b86e'); PG([[66, Y(20)], [78, Y(26)], [90, Y(20)]], '#a87038'); R(68, Y(18), 20, 18, '#24140e'); R(70, Y(16), 16, 16, '#3a2014'); for (let i = 0; i < 4; i++) R(70 + i, Y(3) - i * 3, 16 - i * 2, 2, '#6a4024'); EB(74, Y(24), 8, 4, '#2a7a9a'); P(78, Y(23), '#fff');
    for (const [x, i] of [[14, 0], [28, 1], [118, 2], [132, 3]]) { R(x + 2, Y(9), 5, 5, '#7a4a24'); [() => { EB(x + 1, Y(12), 7, 4, '#7a4a24'); }, () => { R(x + 4, Y(12), 1, 9, '#7a4a24'); R(x + 1, Y(9), 7, 1, '#7a4a24'); }, () => { PG([[x, Y(4)], [x + 4, Y(12)], [x + 8, Y(4)]], '#7a4a24'); }, () => { for (let q = 0; q < 3; q++) L(x, Y(11 - q * 3), x + 8, Y(11 - q * 3), '#7a4a24'); }][i](); }
    for (const x of [58, 95]) { R(x, Y(9), 2, 9, '#5a3420'); R(x - 1, Y(10), 4, 2, '#8a5a34'); } EM.piso(w, h);
  }, vivo(x, y, h) { for (const u of [58, 95]) { const f = fl(t * 9 + u) % 3; EB(x + u - 4, y + h - 18, 10, 10, '#ffb04a30'); PG([[x + u - 1, y + h - 10], [x + u + f - .5, y + h - 16 - f], [x + u + 3, y + h - 10]], '#ff8a2a'); P(x + u + 1, y + h - 11, '#ffe98a'); } const s = (t * .5) % 4; if (s < .5) { const q = sin(s / .5 * PI) * 5; R(x + 77 - q, y + h - 108, q * 2 + 1, 1, '#fff'); R(x + 77, y + h - 108 - q, 1, q * 2 + 1, '#fff'); } } // antorchas y un destello en la punta de oro
});

/* ==================== 3 · Nueva York · rascacielos art déco ==================== */
EM.pone(3, {
  d(w, h, Y) {
    const lit = RNG(33), tiers = [[0, 104, 0, 40], [12, 80, 40, 76], [24, 56, 76, 110], [36, 32, 110, 140]], c = '#a49aae', l = '#d6cede', d = '#6e647e', dn = '#2a2844';
    for (const [x, ww, a, b] of tiers) {
      const y = Y(b), hh = b - a; R(x, y, ww, hh, c); R(x + ww * .72, y, ww * .28, hh, dk(c, .1)); for (let q = x + 4; q < x + ww - 5; q += 8) { R(q, y + 5, 5, hh - 5, dn); for (let j = y + 6; j < y + hh - 3; j += 6) { const on = lit() < .42; R(q, j, 5, 4, on ? lit.pick(['#ffe09a', '#ffd070', '#ffeec0']) : '#465078'); if (on) R(q, j, 5, 1, '#fff6d8'); else P(q + 1, j + 1, '#7a88b4'); R(q, j + 4, 5, 2, '#565072'); } R(q - 2, y + 3, 1, hh - 3, l); R(q + 5, y + 3, 1, hh - 3, d); }
      R(x, y, 3, hh, l); R(x + ww - 4, y, 4, hh, d); R(x - 1, y, ww + 2, 2, '#f0eaf6'); R(x, y + 2, ww, 2, c); for (let q = x + 2; q < x + ww - 2; q += 6) { PG([[q, y + 5], [q + 3, y + 2], [q + 6, y + 5]], GOLD); } R(x, y + 5, ww, 1, '#00000045');
    }
    for (const [x, v, s] of [[0, 40, -1], [104, 40, 1], [12, 76, -1], [92, 76, 1]]) { PG([[x, Y(v) + 1], [x + s * 6, Y(v) - 2], [x, Y(v) + 6]], '#c8c4d8'); P(x + s * 6, Y(v) - 2, GOLD); } // águilas
    for (let i = 0; i < 4; i++) { const r = 16 - i * 3.6, y = Y(140) - i * 5; for (let j = 0; j < 9 + (i === 3 ? 3 : 0); j++) { const hw = r * sqrt(max(0, 1 - (j / 12) ** 2)); R(52 - hw, y - j - 1, hw * 2, 1, '#c8ccdc'); R(52 - hw * .7, y - j - 1, hw * .5, 1, '#f0f2fa'); R(52 + hw * .5, y - j - 1, hw * .5, 1, '#8a8ea8'); } for (let q = -1; q <= 1; q++) if (i < 3) { const u = 52 + q * r * .55; PG([[u - 2, y - 2], [u, y - 6 + abs(q)], [u + 2, y - 2]], '#ffd76a'); } R(52 - r, y - 1, r * 2, 1, '#6e7290'); }
    PG([[49, Y(163)], [52, Y(172)], [55, Y(163)]], '#dfe2ee'); PG([[52, Y(172)], [55, Y(163)], [52, Y(163)]], '#8a8ea8');
    R(36, Y(28), 32, 28, '#4a4262'); R(36, Y(28), 32, 1, l); for (let i = 0; i < 7; i++) L(52, Y(14), 52 + (i - 3) * 5, Y(27), GOLD); R(40, Y(24), 24, 3, GOLD); R(40, Y(24), 24, 1, '#fff0a0'); R(42, Y(20), 20, 20, dn); for (const x of [43, 53]) { R(x, Y(18), 8, 18, '#ffd88a'); R(x, Y(18), 8, 2, '#fff2c8'); R(x + 3, Y(18), 1, 18, '#a87a3a'); R(x, Y(9), 8, 1, '#a87a3a'); } for (const x of [33, 69]) { R(x, Y(16), 2, 16, GOLD); EB(x - 2, Y(20), 6, 6, '#fff0b0'); } EM.piso(w, h);
  }, vivo(x, y, h) { if (fl(t * 1.4) % 2) { EB(x + 50, y - 2, 5, 5, '#ff5a5a50'); P(x + 52, y, '#ff5a5a'); } const n = EM.luz(); if (n > .3) { g.globalAlpha = .13; for (const s of [-1, 1]) PG([[x + 52 + s * 30, y + h - 76], [x + 52 + s * 34, y + h - 76], [x + 52 + s * (18 + sin(t * .6) * 9), y - 20], [x + 52 + s * (4 + sin(t * .6) * 9), y - 20]], '#fff2c0'); g.globalAlpha = 1; } }
});

/* ==================== 4 · Santorini · molino y campanario ==================== */
EM.pone(4, {
  d(w, h, Y) {
    const bl = '#ffffff', s1 = '#e4eaf6', s2 = '#c2cee6', az = '#2f6fd0', ad = '#1f4f9e', al = '#6aa4f0', flor = (x, y) => { for (let i = 0; i < 22; i++) { const a = x + (i * 13) % 17, b = y + (i * 7) % 11; EB(a, b, 3, 3, i % 3 ? '#e04fa0' : '#f48ac4'); if (i % 5 === 0) P(a, b + 2, '#3f8a4a'); } };
    for (let v = 0; v < 44; v++) { const hw = lerp(17.5, 15, v / 44), y = Y(v) - 1; R(22 - hw, y, hw * 2, 1, bl); R(22 + hw * .25, y, hw * .4, 1, s1); R(22 + hw * .6, y, hw * .4, 1, s2); } for (let i = 0; i < 9; i++) R(8 + (i * 11) % 24, Y(8 + i * 4), 3, 1, s1);
    R(4, Y(44), 36, 2, bl); R(4, Y(42), 36, 1, s2); for (let j = 0; j < 19; j++) { const hw = 18 * (1 - j / 20), y = Y(44) - 1 - j; R(22 - hw, y, hw * 2, 1, j % 3 ? '#cda06a' : '#a87c48'); R(22 - hw, y, hw * .7, 1, j % 3 ? '#e8c490' : '#c8985c'); R(22 + hw * .5, y, hw * .5, 1, j % 3 ? '#a87c4c' : '#8a6238'); }
    EM.arco(17, Y(20), 10, 20, s2, az, { f: 1 }); R(21, Y(16), 1, 16, ad); P(24, Y(9), GOLD); R(28, Y(33), 6, 7, ad); R(29, Y(32), 4, 5, '#8ac8ff'); R(27, Y(26), 8, 1, bl); for (let i = 0; i < 4; i++) { R(12 - i, Y(3 - i) - 0, 20 + i * 2, 1, i % 2 ? s1 : bl); }
    R(42, Y(22), 20, 22, bl); R(57, Y(22), 5, 22, s1); R(41, Y(22), 22, 2, bl); R(42, Y(20), 20, 1, s2); R(48, Y(15), 8, 15, az); R(51, Y(15), 1, 15, ad); R(44, Y(4), 3, 4, '#c8643c'); flor(41, Y(16));
    R(66, Y(34), 56, 34, bl); R(112, Y(34), 10, 34, s1); R(118, Y(34), 4, 34, s2); R(65, Y(34), 58, 2, bl); R(66, Y(32), 56, 1, s2); EM.arco(88, Y(26), 12, 26, s2, az); R(93, Y(20), 1, 20, ad); P(91, Y(10), GOLD); P(96, Y(10), GOLD); for (const x of [72, 107]) { R(x, Y(24), 7, 10, s2); R(x + 1, Y(23), 5, 8, ad); R(x + 3, Y(23), 1, 8, al); R(x - 2, Y(24), 2, 10, az); R(x + 7, Y(24), 2, 10, az); R(x - 1, Y(13), 9, 2, '#b8623e'); EB(x, Y(16), 3, 3, '#e04fa0'); EB(x + 4, Y(16), 3, 3, '#3f8a4a'); }
    R(100, Y(40), 21, 6, bl); R(114, Y(40), 7, 6, s2); for (const x of [102, 108]) R(x, Y(39), 3, 4, ad); EM.cup(110.5, Y(40), 10.5, 12, az, { fila: 3 }); R(110, Y(57), 1, 5, bl); R(109, Y(56), 3, 1, bl);
    R(78, Y(62), 32, 28, bl); R(102, Y(62), 8, 28, s1); R(106, Y(62), 4, 28, s2); R(77, Y(62), 34, 2, bl); R(78, Y(60), 32, 1, s2); R(77, Y(36), 34, 2, bl); for (const x of [82, 96]) EM.arco(x, Y(56), 10, 18, s2, '#7ab8f0');
    R(86, Y(90), 16, 28, bl); R(97, Y(90), 5, 28, s2); R(85, Y(90), 18, 2, bl); EM.arco(90, Y(85), 8, 16, s2, '#7ab8f0'); for (const [x, y] of [[83, 91], [103, 91], [75, 63], [109, 63]]) R(x, Y(y), 3, 3, bl);
    PG([[87, Y(90)], [94, Y(98)], [101, Y(90)]], bl); PG([[94, Y(98)], [101, Y(90)], [96, Y(90)]], s2); R(93, Y(107), 2, 10, az); R(90, Y(104), 8, 2, az); R(93, Y(107), 1, 10, al); EM.piso(w, h);
  }, vivo(x, y, h) { // aspas de lona que giran y campanas que se hamacan
    const cx = x + 22, cy = y + h - 54, a0 = t * .55; for (let k = 0; k < 10; k++) { const a = a0 + k * PI / 5, ex = cx + cos(a) * 25, ey = cy + sin(a) * 25, b = a + .42; PG([[cx + cos(a) * 7, cy + sin(a) * 7], [ex, ey], [cx + cos(b) * 21, cy + sin(b) * 21]], k % 2 ? '#fff8ec' : '#f0e2cc'); L(cx, cy, ex, ey, '#7a5638'); } for (let k = 0; k < 10; k++) { const a = a0 + k * PI / 5, b = a + PI / 5; L(cx + cos(a) * 25, cy + sin(a) * 25, cx + cos(b) * 25, cy + sin(b) * 25, '#7a563890'); } EB(cx - 3, cy - 3, 7, 7, '#8a6242'); EB(cx - 1, cy - 1, 3, 3, '#e8c490');
    for (const [u, v] of [[87, 50], [101, 50], [94, 79]]) { const q = rd(sin(t * 2.4 + u) * 1.2); R(x + u, y + h - v - 4, 1, 3, '#5a4030'); EB(x + u - 2 + q, y + h - v - 2, 5, 6, '#f0b83a'); R(x + u - 3 + q, y + h - v + 3, 7, 1, '#c88a24'); P(x + u + q * 2, y + h - v + 4, '#8a5a1a'); }
  }
});

/* ==================== 5 · Ciudad de México · Pirámide del Sol ==================== */
EM.pone(5, {
  d(w, h, Y) {
    const c = ['#c4ae98', '#b8a08a'], rn = RNG(55);
    for (let i = 0; i < 5; i++) { const x0 = i * 12 + 2, x1 = w - i * 12 - 2, y = Y(16 * (i + 1)); PG([[x0 - 2, Y(16 * i)], [x0 + 2, y], [x1 - 2, y], [x1 + 2, Y(16 * i)]], c[i % 2]); for (let j = 5; j < 15; j += 4) for (let x = x0 + 2 + (j % 3) * 3; x < x1 - 6; x += 7) { const q = rn(), s = x > w * .6; R(x, y + j, 5, 3, q < .3 ? (s ? '#94806c' : '#dcc8b2') : q < .6 ? (s ? '#a08c78' : '#b09a84') : (s ? '#8a7664' : '#c8b49e')); R(x, y + j, 5, 1, s ? '#b09c88' : '#e8d6c2'); } R(x0 + 2, y, x1 - x0 - 4, 2, '#e8d8c4'); R(x0 + 2, y + 2, x1 - x0 - 4, 2, '#a8523c'); for (let x = x0 + 5; x < x1 - 6; x += 9) { R(x, y + 2, 4, 2, '#e8b84a'); } R(x0 + 1, y + 4, x1 - x0 - 2, 1, '#00000040'); R(x0 - 1, Y(16 * i) - 2, x1 - x0 + 2, 2, '#6a5a4a90'); for (let k = 0; k < 3; k++) { const x = rn.i(x0 + 4, x1 - 8); if (abs(x - 75) > 20) { EB(x, Y(16 * i) - 4, 5, 4, '#6a8a4a'); P(x + 2, Y(16 * i) - 5, '#8ab060'); } } }
    R(61, Y(80), 28, 80, '#d8c8b2'); for (let j = 0; j < 80; j += 4) { R(61, Y(j) - 4, 28, 2, '#f0e2ce'); R(61, Y(j) - 2, 28, 2, '#a8947e'); R(80, Y(j) - 4, 9, 4, '#0000001c'); } for (const x of [56, 89]) { R(x, Y(80), 5, 80, '#c0a88e'); R(x, Y(80), 1, 80, '#e8d8c4'); R(x + 4, Y(80), 1, 80, '#8a7460'); } for (const [x, s] of [[53, -1], [90, 1]]) { EB(x - 1, Y(10), 9, 10, '#4f9a6a'); R(x + (s < 0 ? -3 : 5), Y(6), 6, 4, '#4f9a6a'); R(x + (s < 0 ? -3 : 5), Y(3), 6, 1, '#fff'); P(x + 3, Y(8), '#ffe94d'); for (let k = 0; k < 4; k++) PG([[x - 1 + k * 2, Y(9)], [x + k * 2, Y(14)], [x + 1 + k * 2, Y(9)]], ['#e8453a', '#ffd23a'][k % 2]); } // serpientes emplumadas
    R(58, Y(98), 34, 18, '#c44e36'); R(58, Y(98), 3, 18, '#e87a58'); R(87, Y(98), 5, 18, '#8e3426'); R(56, Y(98), 38, 4, '#e8b84a'); R(56, Y(98), 38, 1, '#fff0a8'); for (let x = 57; x < 92; x += 6) { R(x, Y(103), 4, 5, '#e8d8c4'); R(x + 1, Y(102), 2, 3, '#a8523c'); } R(69, Y(92), 12, 12, '#2a1610'); R(68, Y(93), 14, 1, '#ffd878'); for (const x of [62, 83]) { EB(x, Y(91), 5, 5, '#3fa88a'); P(x + 2, Y(89), '#fff'); } for (const x of [60, 88]) R(x, Y(84), 3, 4, '#5a3a24'); EM.piso(w, h);
  }, vivo(x, y, h) { for (const u of [61, 89]) { const f = fl(t * 9 + u) % 3; EB(x + u - 5, y + h - 96, 11, 13, '#ffb04a30'); PG([[x + u - 1, y + h - 84], [x + u + f - 1, y + h - 91 - f], [x + u + 3, y + h - 84]], '#ff8a2a'); P(x + u + 1, y + h - 85, '#ffe98a'); } for (let i = 0; i < 4; i++) { const q = (t * .35 + i / 4) % 1; EB(x + 74 + sin(q * 6 + i) * 4, y + h - 104 - q * 16, 4 + q * 7, 3 + q * 5, 'rgba(255,250,240,' + (.4 - q * .4) + ')'); } } // copal y fuegos en el templo
});

/* ==================== 6 · Roma · Coliseo ==================== */
EM.pone(6, {
  d(w, h, Y) {
    const c = '#e6cca2', tiers = [[176, 0, 30], [134, 30, 58], [88, 58, 86]], sombra = x => 1 - sin(clamp((x + 26) / 200, 0, 1) * PI);
    for (const [ww, a, b] of tiers) {
      const y = Y(b), hh = b - a; EM.muro(0, y, ww, hh, c, 'sillar', b); PG([[ww, y], [ww + 5, y + 5], [ww + 7, y + 13], [ww + 13, y + 19], [ww + 15, Y(a)], [ww, Y(a)]], '#c89a72'); for (let j = 3; j < hh; j += 3) R(ww, y + j, 3 + j * .38, 1, '#a87854'); // corte de ladrillo roto
      for (let x = 7; x < ww - 9; x += 15) { EM.arco(x, y + 7, 9, hh - 9, '#f6e2be', '#4c2f34', { f: 1 }); if (a > 0) { R(x + 1, y + hh - 9, 7, 7, '#7a4e48'); if (x % 2) R(x + 5, y + 12, 3, hh - 16, '#f0b27a40'); } else { R(x + 2, y + hh - 6, 5, 4, '#6a444a'); } EM.colu(x - 5, y + 5, 3, hh - 5, '#f0d8b0'); }
      R(0, y, ww, 2, '#fff0d2'); R(0, y + 2, ww, 1, '#c8a878'); R(0, y + 3, ww, 1, '#8a6a4c60'); R(0, Y(a) - 2, ww, 2, '#b89468');
    }
    for (let x = 0; x < 176; x += 4) { const q = sombra(x); if (q > .1) R(x, x < 88 ? Y(86) : x < 134 ? Y(58) : Y(30), 4, x < 88 ? 86 : x < 134 ? 58 : 30, 'rgba(70,36,50,' + min(.34, q * .5) + ')'); }
    for (let x = 6; x < 84; x += 11) { R(x, Y(90), 4, 4, c); R(x, Y(90), 4, 1, '#fff0d2'); } for (const [x, v] of [[90, 60], [96, 58], [136, 32], [150, 30], [166, 0], [172, 0]]) { EB(x, Y(v) - 5, 7, 5, '#d8b88c'); R(x + 1, Y(v) - 5, 3, 1, '#fff0d2'); } for (const [x, v] of [[20, 58], [70, 30], [110, 30], [152, 14], [128, 44]]) for (let i = 0; i < 7; i++) EB(x + (i * 5) % 9, Y(v) + (i * 4) % 10, 3, 3, i % 2 ? '#6a8a4a' : '#8aaa5a');
    EM.piso(w, h);
  }, vivo(x, y, h) { const n = EM.luz(); for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) { const u = 7 + i * 15 + k * 0, v = k ? 40 : 10; if (n > .3) { g.globalAlpha = .28 + sin(t * 3 + i + k) * .06; EB(x + u, y + h - v - (k ? 9 : 9), 9, 14, '#ffb04a'); g.globalAlpha = 1; } } for (let i = 0; i < 3; i++) { const q = (t * 9 + i * 40) % 130, f = fl(t * 6 + i) % 2; if (q < 100) { L(x + q - 3, y + 4 + i * 4 - f * 2, x + q, y + 5 + i * 4, '#5a4a5a'); L(x + q, y + 5 + i * 4, x + q + 3, y + 4 + i * 4 - f * 2, '#5a4a5a'); } } } // de noche se ilumina por dentro; palomas
});

/* ==================== 8 · Buenos Aires · Casa Rosada ==================== */
EM.pone(8, {
  d(w, h, Y) {
    const c = '#eba0a4', l = '#ffd0cc', d = '#c06c7a', wt = '#fff4ec', ws = '#dcc4c4', dn = '#4a2438', gl = '#4a5c8c';
    EM.muro(0, Y(62), 176, 62, c, 'liso'); R(120, Y(62), 56, 62, '#00000010'); for (let j = 3; j < 30; j += 4) R(0, Y(j), 176, 1, '#d4828a');
    for (const x of [6, 21, 36, 51, 117, 132, 147, 162]) { EM.arco(x, Y(25), 9, 25, wt, dn, { f: 1 }); R(x + 1, Y(14), 7, 1, '#7a4a5a'); for (let q = 1; q < 9; q += 2) R(x + q, Y(14), 1, 14, '#6a3a50'); EM.arco(x, Y(56), 9, 20, wt, gl, { f: 1 }); R(x + 4, Y(53), 1, 17, wt); R(x, Y(47), 9, 1, wt); P(x + 2, Y(51), '#a8c0f0'); R(x - 3, Y(54), 2, 17, '#f6b8b8'); EM.bal(x - 2, Y(41), 13, wt); }
    R(0, Y(31), 176, 3, wt); R(0, Y(28), 176, 1, d); EM.corn(2, Y(62), 172, '#f4d4d0'); for (let x = 2; x < 172; x += 6) if (x < 62 || x > 110) { R(x, Y(66), 2, 4, wt); } R(0, Y(67), 64, 1, wt); R(112, Y(67), 64, 1, wt); for (const x of [14, 40, 134, 160]) { R(x - 2, Y(68), 5, 6, wt); EM.estat(x, Y(68), 9, '#f0dcd4'); }
    R(64, Y(86), 48, 86, '#f2aeb0'); R(64, Y(86), 3, 86, l); R(107, Y(86), 5, 86, d); for (const x of [68, 103]) EM.colu(x, Y(82), 5, 82, wt); EM.arco(75, Y(34), 26, 34, wt, dn); for (let q = 77; q < 100; q += 4) R(q, Y(22), 1, 22, '#7a4a62'); R(75, Y(22), 26, 1, '#7a4a62'); EB(82, Y(31), 12, 9, '#ffe0a040');
    EM.arco(78, Y(68), 20, 30, wt, gl); for (const q of [84, 91]) R(q, Y(66), 1, 28, wt); R(78, Y(58), 20, 1, wt); L(80, Y(50), 86, Y(60), '#8aa4dc'); R(60, Y(36), 56, 3, wt); R(60, Y(33), 56, 1, d); EM.bal(60, Y(42), 56, wt); for (const x of [63, 110]) { R(x, Y(33), 3, 5, wt); P(x + 1, Y(28), ws); }
    EM.corn(64, Y(86), 48, '#f8dcd8'); PG([[70, Y(86)], [88, Y(94)], [106, Y(86)]], wt); PG([[75, Y(87)], [88, Y(92)], [101, Y(87)]], '#eba0a4'); EB(85, Y(91), 6, 5, GOLD); EM.estat(68, Y(86), 9, wt); EM.estat(107, Y(86), 9, wt); EM.asta(88, Y(94), 14);
    for (const x of [-1, 169]) { R(x + 2, Y(20), 3, 20, '#8a6242'); for (let j = 3; j < 20; j += 3) R(x + 2, Y(j), 3, 1, '#6a4630'); for (const [a, b] of [[-7, 4], [-6, -3], [0, -7], [6, -3], [8, 4]]) TL([[x + 3, Y(20)], [x + 3 + a * .6, Y(20) + b - 3], [x + 3 + a, Y(20) + b + 2]], a < 0 ? '#4f9a5a' : '#3a7e48', 2); } EM.piso(w, h);
  }, vivo(x, y, h) { EM.band(x + 89, y + h - 108, ['#74c5f4', '#ffffff', '#74c5f4'], 14, 0, 3); P(x + 95, y + h - 104 + rd(sin(t * 5 - 3)), '#ffb81c'); for (let i = 0; i < 3; i++) { const u = x + 30 + i * 50 + rd(sin(t * .7 + i) * 3), v = y + h - 1; R(u, v - 3, 5, 3, '#8a90aa'); P(u + (sin(t * .7 + i + 1.6) > 0 ? 5 : -1), v - 4 + fl(t * 3 + i) % 2, '#5a7a8c'); } } // la bandera y las palomas de la plaza
});

/* ==================== 9 · Sídney · Ópera ==================== */
EM.pone(9, {
  d(w, h, Y) {
    EM.muro(0, Y(18), 176, 18, '#d2bca8', 'grande'); R(0, Y(18), 176, 2, '#f2e2d2'); for (let i = 0; i < 6; i++) { R(60 + i * 2, Y(16) + i * 3, 62 - i * 0, 1, '#f2e2d2'); R(60 + i * 2, Y(16) + i * 3 + 1, 62, 2, '#a8907c'); } for (const [a, b] of [[4, 54], [130, 172]]) { R(a, Y(12), b - a, 7, '#2a3a5a'); for (let x = a; x < b; x += 6) { R(x, Y(12), 5, 7, x % 4 ? '#ffd890' : '#ffe8b8'); R(x, Y(12), 5, 1, '#fff6dc'); } R(a, Y(13), b - a, 1, '#8a7462'); }
    const vela = (x0, W1, H1, s = 1) => { for (let v = 0; v < H1; v++) { const u = v / H1, y = Y(18 + v) - 1, xl = W1 * (1 - sqrt(max(0, 1 - u * u))), xf = W1 - W1 * .44 * (1 - u) ** 1.25, xg = W1 - W1 * .12 * (1 - u), X = (a, b, c) => { if (b - a > 0) R(s > 0 ? x0 + a : x0 + W1 - b, y, b - a, 1, c); };
      X(xf, xg, v % 7 === 0 ? '#5a4436' : '#e8a24a'); X(xf + (xg - xf) * .55, xg, v % 7 === 0 ? '#5a4436' : '#b8742e'); for (let q = xf + 3; q < xg; q += 5) X(q, q + 1, '#6a4c38'); X(xl, xf, '#f6f2e8'); X(xl + (xf - xl) * .1, xl + (xf - xl) * .38, '#ffffff'); X(xl + (xf - xl) * .66, xf, '#dcd6cc'); X(xf - 2, xf, '#fffdf6'); if (v % 5 === 0) X(xl + 1, xf - 2, '#cfc8bc80'); }
      for (let k = 1; k < 6; k++) { const bx = W1 * .56, a = k / 6; for (let v = 1; v < H1 - 2; v += 1) { const u = v / H1, xl = W1 * (1 - sqrt(max(0, 1 - u * u))), xf = W1 - W1 * .44 * (1 - u) ** 1.25, q = xl + (xf - xl) * a; void bx; P(s > 0 ? x0 + q : x0 + W1 - q, Y(18 + v) - 1, '#c4bcb0'); } } };
    vela(142, 32, 30, -1); vela(86, 66, 72); vela(120, 40, 40, -1); vela(44, 60, 52); vela(8, 50, 30);
    for (const [x, c] of [[24, '#e8453a'], [70, '#3f8ad0'], [112, '#ffd23a'], [156, '#3fae6a']]) { R(x, Y(24), 2, 4, c); P(x, Y(25), '#f0b890'); R(x, Y(20), 1, 2, '#2b1838'); } EM.piso(w, h);
  }, vivo(x, y, h) { // gaviotas y reflejos que recorren las velas
    const q = (t * 26) % 240 - 30; for (const [u, v] of [[34, 40], [80, 58], [122, 76]]) if (abs(q - u) < 14) { P(x + u - 4 + (q - u) * .3, y + h - v, '#fff'); R(x + u - 6 + (q - u) * .3, y + h - v + 2, 5, 1, '#ffffffd0'); } for (let i = 0; i < 3; i++) { const u = (t * 12 + i * 62) % 190, v = y + 6 + i * 7 + sin(t * 2 + i) * 3, f = sin(t * 7 + i) * 3; L(x + u - 5, v - f, x + u, v, '#fff'); L(x + u, v, x + u + 5, v - f, '#fff'); P(x + u, v + 1, '#c8ccd8'); }
    const n = EM.luz(); if (n > .3) ['#ff5a9a', '#5ad0ff', '#b86aff'].forEach((c, i) => EM.halo(x + [14, 52, 96][i], y + h - [44, 66, 84][i], [38, 48, 52][i], [28, 48, 64][i], c, .26));
  }
});

/* ==================== 36 · Florencia · Duomo ==================== */
EM.pone(36, {
  w: 184, h: 146, p: [[2, 38, 30], [2, 38, 56], [2, 38, 82], [2, 38, 110], [42, 108, 46], [104, 180, 54], [118, 166, 80], [128, 156, 102], [134, 150, 118]],
  d(w, h, Y) {
    const m = '#f8f0de', ms = '#dccfb6', gr = '#4e8468', pk = '#e4a294', dn = '#382a40', tj = '#cc6038';
    const panel = (x, y, a, b, c2 = pk) => { R(x, y, a, b, gr); R(x + 1, y + 1, a - 2, b - 2, m); if (a > 5 && b > 5) { R(x + 2, y + 2, a - 4, b - 4, c2); R(x + 2, y + 2, a - 4, 1, lt(c2, .3)); } };
    // cuerpo de la nave y ábsides
    R(100, Y(54), 80, 54, m); for (let x = 104; x < 176; x += 12) { panel(x, Y(50), 10, 12); panel(x, Y(36), 10, 16, '#f0dcc4'); } R(100, Y(38), 80, 1, gr); R(100, Y(20), 80, 2, gr); R(168, Y(54), 12, 54, '#00000018'); EM.corn(100, Y(54), 80, m);
    for (const [cx, r, b] of [[116, 13, 26], [166, 14, 28]]) { R(cx - r, Y(b), r * 2, b, m); R(cx + r * .4, Y(b), r * .6, b, ms); for (let q = -r + 2; q < r - 5; q += 7) { panel(cx + q, Y(b) + 2, 6, 7); EM.arco(cx + q + 1, Y(b) + 12, 4, b - 12, gr, dn, { f: 1 }); } R(cx - r - 1, Y(b), r * 2 + 2, 2, m); EM.cup(cx, Y(b), r, 10, tj, { nerv: 3, nc: m, fila: 3 }); }
    // tambor y cúpula de Brunelleschi
    R(112, Y(66), 60, 12, m); for (let x = 114; x < 168; x += 14) { panel(x, Y(65), 12, 10, '#f0dcc4'); EB(x + 2, Y(64), 8, 8, m); EB(x + 3, Y(63), 6, 6, dn); P(x + 4, Y(62), '#7a90c8'); } R(158, Y(66), 14, 12, '#00000022'); R(110, Y(67), 64, 2, m); R(110, Y(65), 64, 1, gr);
    const hw = v => 31 * sqrt(max(0, 1 - ((v - 66) / 57) ** 2.1)), nv = [-1, -.64, 0, .64, 1], tn = ['#e88a5c', '#d8683e', '#c4562f', '#9a3e24'];
    for (let v = 66; v < 118; v++) { const q = hw(v), y = Y(v) - 1; for (let k = 0; k < 4; k++) { R(142 + nv[k] * q, y, (nv[k + 1] - nv[k]) * q + 1, 1, v % 4 === 0 ? dk(tn[k], .14) : tn[k]); if (v % 4) for (let x = 142 + nv[k] * q + (v % 8 < 4 ? 1 : 3); x < 142 + nv[k + 1] * q; x += 5) P(x, y, lt(tn[k], .16)); } for (let k = 0; k < 5; k++) R(142 + nv[k] * q - (k > 2 ? 2 : k === 2 ? 1 : 0), y, 2, 1, k < 3 ? '#fffaf0' : ms); } for (const [a, v] of [[-.32, 78], [.32, 78], [-.32, 94], [.32, 94], [-.8, 80]]) { R(142 + a * hw(v) - 1, Y(v), 3, 3, dn); }
    // linterna, bola y cruz
    R(133, Y(120), 18, 3, m); R(133, Y(118), 18, 1, gr); R(136, Y(130), 12, 10, m); R(144, Y(130), 4, 10, ms); for (const x of [137, 141, 145]) R(x, Y(128), 2, 8, dn); for (const [a, b] of [[134, 136], [150, 148]]) L(a, Y(120), b, Y(128), m, 2); R(135, Y(131), 14, 1, '#fff'); PG([[136, Y(131)], [142, Y(139)], [148, Y(131)]], m); PG([[142, Y(139)], [148, Y(131)], [143, Y(131)]], ms); EB(140, Y(142), 5, 4, GOLD); P(141, Y(141), '#fff8c0'); R(142, Y(146), 1, 4, GOLD); R(141, Y(145), 3, 1, GOLD);
    // fachada
    R(42, Y(46), 66, 46, m); PG([[62, Y(46)], [62, Y(66)], [75, Y(74)], [88, Y(66)], [88, Y(46)]], m); L(61, Y(66), 75, Y(75), gr); L(75, Y(75), 89, Y(66), gr); PG([[66, Y(64)], [75, Y(70)], [84, Y(64)]], pk); EB(72, Y(68), 6, 5, GOLD); EB(68, Y(62), 14, 14, gr); EB(69, Y(61), 12, 12, m); EB(71, Y(59), 8, 8, '#3a5a9a'); for (let k = 0; k < 6; k++) P(75 + cos(k * 1.05) * 2.5, Y(55) + sin(k * 1.05) * 2.5, ['#ffd23a', '#ff6a7a', '#8ad0ff'][k % 3]); for (const x of [44, 94]) panel(x, Y(44), 12, 9); R(42, Y(47), 66, 1, gr);
    for (let x = 43; x < 106; x += 5) { R(x, Y(33), 4, 7, gr); R(x + 1, Y(32), 2, 6, dn); R(x + 1, Y(31), 2, 4, '#f0e2c8'); } R(42, Y(34), 66, 1, m); R(42, Y(26), 66, 2, m); R(42, Y(24), 66, 1, gr); // galería de los apóstoles
    for (const [x, a, b] of [[46, 12, 20], [67, 16, 24], [92, 12, 20]]) { PG([[x - 3, Y(b - 6)], [x + a / 2, Y(b + 8)], [x + a + 3, Y(b - 6)]], m); L(x - 3, Y(b - 6), x + a / 2, Y(b + 8), gr); L(x + a / 2, Y(b + 8), x + a + 3, Y(b - 6), gr); EB(x + a / 2 - 2, Y(b + 4), 4, 4, GOLD); EM.arco(x, Y(b), a, b, pk, '#5a3428'); EB(x + 2, Y(b) + 2, a - 4, a - 6, '#e8b84a'); R(x + a / 2 - 1, Y(b) + a / 2 - 1, 1, b - a / 2, '#2a1812'); for (let j = 4; j < b - a / 2; j += 4) { P(x + 3, Y(j), '#a8744a'); P(x + a - 4, Y(j), '#a8744a'); } }
    for (const x of [42, 61, 86, 104]) { R(x, Y(46), 4, 46, m); R(x, Y(46), 1, 46, '#fffdf4'); R(x + 3, Y(46), 1, 46, ms); for (let j = 3; j < 44; j += 6) R(x + 1, Y(j + 3), 2, 4, j % 4 ? gr : pk); PG([[x - 1, Y(46)], [x + 2, Y(52)], [x + 5, Y(46)]], m); }
    // campanario de Giotto
    R(5, Y(110), 30, 110, m); R(27, Y(110), 8, 110, '#00000016'); [[0, 30], [30, 56], [56, 82], [82, 110]].forEach(([a, b], i) => { const y = Y(b) + 5; if (i === 0) { for (let x = 9; x < 30; x += 6) { panel(x, y, 5, 9); panel(x, y + 11, 5, 8, '#f0dcc4'); } for (let x = 9; x < 30; x += 6) EB(x, Y(5), 4, 4, pk); } else { panel(8, y, 7, b - a - 8); panel(25, y, 7, b - a - 8); const ww = i === 3 ? 12 : 9; PG([[20 - ww / 2 - 2, y + 7], [20, y - 1], [20 + ww / 2 + 2, y + 7]], pk); EM.ojiva(20 - ww / 2, y + 3, ww, b - a - 12, m, dn); R(19.5, y + 9, 1, b - a - 18, m); if (i === 3) { R(17, y + 10, 1, b - a - 19, m); R(22.5, y + 10, 1, b - a - 19, m); } R(20 - ww / 2 - 1, Y(a) - 7, ww + 2, 2, m); }
      R(2, Y(b), 36, 2, '#fffdf4'); R(2, Y(b) + 2, 36, 1, gr); R(4, Y(b) + 3, 32, 1, pk); R(4, Y(b) + 4, 32, 1, '#00000030'); }); for (const x of [4, 32]) { R(x, Y(110), 4, 110, m); R(x, Y(110), 1, 110, '#fffdf4'); R(x + 3, Y(110), 1, 110, ms); for (let j = 4; j < 106; j += 7) R(x + 1, Y(j + 3), 2, 3, gr); } for (let x = 3; x < 37; x += 5) { R(x, Y(114), 3, 4, m); P(x + 1, Y(113), gr); } EM.piso(w, h);
  }, vivo(x, y, h) { // campanas que doblan y palomas alrededor de la cúpula
    const q = rd(sin(t * 3) * 1.6); EB(x + 17 + q, y + h - 100, 6, 7, '#e8a83a'); R(x + 16 + q, y + h - 94, 8, 1, '#a86e1e'); P(x + 20 + q * 2, y + h - 93, '#6a4210');
    for (let i = 0; i < 6; i++) { const a = t * .8 + i * .5, u = x + 142 + cos(a) * 42, v = y + h - 100 + sin(a) * 9 - i * 2, f = sin(t * 9 + i) * 2.4, c = sin(a) > 0 ? '#ffffff' : '#c8bccc'; L(u - 3, v - f, u, v, c); L(u, v, u + 3, v - f, c); } if (EM.luz() > .3) EM.halo(x + 104, y + h - 124, 76, 74, '#ffc06a', .18);
  }
});
