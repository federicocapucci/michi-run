'use strict';
/* ============ Jefes de cuatro patas ============
   Un solo esqueleto (cadera, lomo, pecho, cuello, cabeza y cuatro patas con rodilla) y, por animal, medidas, colores, cabeza y adornos.
   Formato de las animaciones: 68-boss-partes.js. En `cab`, r(dx, dy) es un punto de la cabeza, que gira entera con el gesto. */
const seno = u => sin(u * 2 * PI);
// gestos comunes: tirar con la cabeza, pararse en dos patas y pisar, embestir, saltar
function animCuatro(tipo, m = 1) {
  const B0 = { y: 0, inc: 0, cu: 0, ca: 0, boca: 0, ojo: 'abierto', cola: 0, paso: null, gal: 0, echado: 0, aire: 0, coz: 0, lengua: 0 }, p = o => ({ ...B0, ...o }), O = seno;
  const A = {
    quieto: [6, 1.1, 1, u => p({ y: O(u) * .8 * m, cu: O(u) * .04, ca: -O(u) * .05, cola: O(u), ojo: u > .8 ? 'cerrado' : 'abierto' })],
    camina: [8, .52, 1, u => p({ y: -abs(O(u)) * 1.6 * m, paso: u, cu: O(u * 2) * .04, cola: O(u) * 1.5 })],
    av_tiro: [5, .42, 0, u => p({ y: 2 * u * m, inc: .08 * u, cu: .28 * u, ca: .3 * u, cola: -u, ojo: u > .6 ? 'cerrado' : 'abierto' })],
    at_tiro: [4, .24, 0, u => p({ y: 1 - u, cu: -.42 + .36 * u, ca: -.1 + .1 * u, boca: 1 - .6 * u, cola: 2 - 2 * u })],
    av_pisa: [5, .42, 0, u => p({ inc: .62 * u, cu: -.1 * u, ca: -.15 * u, y: u * m, cola: -2 * u, boca: .3 * u })],
    at_pisa: [4, .24, 0, u => p({ inc: -.1 + .1 * u, y: 3 * (1 - u) * m, cu: -.2 + .2 * u, boca: .8 - .7 * u, cola: 2 - 2 * u, ojo: 'furia' })],
    golpe: [4, .4, 0, u => p({ inc: .3 - .25 * u, cu: .3 - .3 * u, ca: .4 - .4 * u, boca: .9 - .5 * u, ojo: 'golpe', cola: 2 - 3 * u })],
    furia: [6, .36, 1, u => p({ inc: .42 + O(u) * .05, cu: .1, ca: .15 + O(u) * .08, boca: 1, ojo: 'furia', cola: O(u) * 2 })],
    salto: [4, .5, 0, u => p({ inc: .3 - .5 * u, aire: 1, cu: -.05 + .15 * u, boca: .4, cola: 2 - 3 * u })],
    mareo: [6, .8, 1, u => p({ echado: 1, cu: -.2 + O(u) * .1, ca: -.1 + O(u, .2) * .12, boca: .4, ojo: 'mareo', cola: -1, lengua: 1 })],
    derrota: [6, .5, 0, u => p({ echado: min(1, u * 1.6), inc: .35 * (1 - u), cu: .3 - .75 * u, ca: .2 - .3 * u, boca: 1 - .5 * u, ojo: 'mareo', cola: 2 - 3 * u, lengua: 1 })]
  };
  if (tipo === 'charger') { A.carga = [6, .5, 0, u => p({ y: 2 * u * m, inc: -.1 * u, cu: -.5 * u, ca: -.25 * u, ojo: 'furia', escarba: u, cola: -2 * u })]; A.corre = [6, .28, 1, u => p({ y: -abs(O(u)) * 4 * m, inc: O(u) * .09, paso: u, gal: 1, cu: -.42, ca: -.2, ojo: 'furia', cola: 2 + O(u), boca: .3 })]; }
  if (tipo === 'hopper') { A.camina = [8, .44, 1, A.camina[3]]; }
  return A;
}
/* C: L medio largo · alt patas · r radios [cadera, lomo, pecho] · cu [largo, ángulo, r0, r1] del cuello · ca ángulo de la cabeza · g grosor de pata · zan zancada */
function dibujaCuatro(D, q, C, X, G) {
  const { L: M, alt, r: [r0, r1, r2] } = C, baja = q.echado * (alt - 5), yb = G - alt - min(r0, r2) * .35 + baja + q.y, A = [X - M, yb], N = [X - M + 2 * M * cos(q.inc), yb - 2 * M * sin(q.inc) - (C.sube || 0)], m = [(A[0] + N[0]) / 2, (A[1] + N[1]) / 2 + (C.hunde ?? 1)];
  const largo = alt * .58, g = C.g || 3.4, zan = C.zan || 7;
  const pata = (h, del, lej) => {
    let dx = del ? 1 : 0, dy = 0, u;
    if (q.paso != null) { u = (q.paso + (q.gal ? (del ? .5 : 0) + (lej ? .1 : 0) : (del ? .25 : 0) + (lej ? .5 : 0))) % 1; const z0 = q.gal ? zan * 1.7 : zan; dx = u < .5 ? z0 - u * 4 * z0 : -z0 + (u - .5) * 4 * z0; dy = u < .5 ? 0 : -sin((u - .5) * 2 * PI) * alt * .38; }
    if (q.aire) { dx = del ? 9 : -9; dy = -alt * (del ? .4 : .2); } else if (del && q.inc > .12) { dx = 7 + (lej ? 3 : 0); dy = -alt * min(.75, q.inc * 1.5) - max(0, G - alt - h[1] - 3) * .8; }
    if (q.escarba && del && !lej) { dx = -8 * abs(sin(q.escarba * PI * 2)); dy = -4 * abs(sin(q.escarba * PI * 2)); }
    if (q.echado) { dx = lerp(dx, del ? 10 : 9, q.echado); dy *= 1 - q.echado; }
    const f = [h[0] + dx, min(G - 1.6, G - 1.6 + dy)], k = codo(h, f, largo, largo, del ? -1 : 1); k[1] = min(k[1], G - 3); const c = lej ? dk(C.pata || C.col, .22) : C.pata || C.col;
    D.tira([[...h, g + (del ? 1 : 2.4)], [...k, g * .78], [f[0], f[1] - 1.5, g * .68]], c, { tex: C.texP ? (i, j, n) => C.texP(i - f[0], f[1] - j, n) : null }); D.tira([[f[0] - .6, f[1], 1.8 * (g / 3.4)], [f[0] + 1.8, f[1], 1.7 * (g / 3.4)]], C.casco || '#3a2c34');
  };
  const r = (h, a) => (dx, dy) => [h[0] + dx * cos(a) + dy * sin(a), h[1] - dx * sin(a) + dy * cos(a)], ctx = { A, N, m, q, G, X, r: r(m, q.inc) };
  const ac = C.cu[1] + q.inc * .55 + q.cu, n0 = [N[0] + (C.nx ?? 2), N[1] - (C.ny ?? 3)], H = [n0[0] + C.cu[0] * cos(ac), min(G - (C.piso || 8), n0[1] - C.cu[0] * sin(ac))], a = (C.ca || 0) + q.ca + q.inc * .35, rc = r(H, a);
  Object.assign(ctx, { H, n0, rc }); D.adorno(() => C.cola && C.cola(D, ctx)); pata([A[0] + 4, A[1] + 2], 0, 1); pata([N[0] - 1, N[1] + 2], 1, 1); if (C.atras) C.atras(D, ctx);
  D.tira([[...A, r0], [...m, r1], [...N, r2]], C.col, { tex: C.tex ? (i, j, n) => C.tex(i - m[0], j - m[1], n) : null }); pata([A[0] - 1, A[1] + 1], 0, 0); pata([N[0] - 4, N[1] + 2], 1, 0);
  if (!C.sobre) D.tira([[...n0, C.cu[2]], [...H, C.cu[3]]], C.col, { tex: C.texC || null, sinBorde: C.liso }); if (C.montura) C.montura(D, ctx); if (C.sobre) D.tira([[...n0, C.cu[2]], [...H, C.cu[3]]], C.col, { tex: C.texC || null });
  const pt = C.cab(D, rc, q, ctx) || {}; return { cabeza: pt.cabeza || rc(0, -8), boca: pt.boca || rc(12, 3), mano: pt.mano || pt.boca || rc(12, 3) };
}
const jefeCuatro = (tipo, atq, C) => ({ w: C.w || 124, h: C.h || 112, x: C.x || 54, y: (C.h || 112) - 5, atq, anim: animCuatro(tipo, C.m), dibuja: (D, q) => { D.piso = (C.h || 112) - 6; return dibujaCuatro(D, q, C, C.x || 54, (C.h || 112) - 6); } });
const lenguaJefe = (D, a, b) => D.adorno(() => D.tira([[...a, 1.6], [...b, 1.8]], '#ff8a9a')), bocaJefe = (D, p) => D.poli(p, '#8a2436', { plano: 1, sinBorde: 1 });

/* 4 · Burro Bravo: burro santorinés, con albardas llenas de naranjas */
JEFE_ART[4] = jefeCuatro('charger', { lob3: 'tiro', roll: 'pisa' }, {
  L: 13, alt: 21, r: [10, 9.5, 9.5], cu: [15, .95, 7, 5], ca: -.25, g: 3.3, col: '#8d8078', casco: '#3a2f36',
  texP: (i, h, n) => h < 9 ? tonos('#c9bcae')[n] : null, tex: (i, j, n) => j > 5 ? tonos('#cfc3b4')[max(1, n)] : null,
  cola: (D, { A, q }) => { D.tira([[A[0] - 8, A[1] - 3, 1.8], [A[0] - 13, A[1] + 4 - q.cola, 1.4], [A[0] - 14 - q.cola, A[1] + 13 - q.cola * 2, 1.4]], '#8d8078'); D.tira([[A[0] - 14 - q.cola, A[1] + 13 - q.cola * 2, 2.6], [A[0] - 15 - q.cola * 1.5, A[1] + 19 - q.cola * 2, 1.4]], '#4a3c3c'); },
  montura: (D, { r, q }) => {
    D.poli([r(-9, -10), r(9, -10), r(11, 2), r(-11, 2)], '#3f6fd0'); D.poli([r(-10, -3), r(10, -3), r(10.5, -1), r(-10.5, -1)], '#fff', { sinBorde: 1, plano: 1 }); for (let k = -10; k < 11; k += 4) D.linea(...r(k, 2), ...r(k, 5), '#ffd23a');
    const c = r(0, 5); D.poli([r(-8, 1), r(8, 1), r(6, 12), r(-6, 12)], '#c08a4a', { tex: (i, j, n) => (i + j) % 4 === 0 ? '#8a5c2c' : (i - j) % 4 === 0 ? '#e0b070' : null }); D.adorno(() => { for (const [a, b] of [[-5, 0], [5, 0], [0, -1]]) D.ovalo(...r(a, b), 3, 3, '#ff9a2a'); D.punto(...r(0, -4), '#3f9a52'); }); return c;
  },
  cab: (D, r, q) => {
    const oreja = (x, c, s) => { const v = q.ojo === 'mareo' ? -.9 : q.ojo === 'furia' ? -.6 : 0, b = r(x, -4), e = r(x - 3 + v * 9 + s, -18 - v * 6); D.tira([[...b, 2], [(b[0] + e[0]) / 2 - 1, (b[1] + e[1]) / 2, 3.1], [...e, 1]], c); D.linea(...r(x, -7), (b[0] + e[0] * 2) / 3, (b[1] + e[1] * 2) / 3, '#e8b8b0'); };
    oreja(2, '#766a64', 4); D.tira([[...r(-12, 14), 2], [...r(-8, 4), 2.4], [...r(-3, -6), 2.6]], '#4a3c3c', { sinBorde: 1 });
    const b = q.boca * 5; if (b > 1) { bocaJefe(D, [r(4, 3), r(15, 4), r(13, 6 + b), r(4, 6)]); D.tira([[...r(4, 5 + b * .4), 2.4], [...r(13, 6 + b), 2.4]], '#e8dfd0'); if (q.lengua) lenguaJefe(D, r(12, 5 + b), r(16, 9 + b)); }
    D.tira([[...r(-1, -1), 7], [...r(6, 1), 5.6], [...r(13, 2.5), 4.6]], '#8d8078'); D.tira([[...r(11, 2.6), 4.9], [...r(15, 3.2), 4.4]], '#f0e8da', { sinBorde: 1 }); D.punto(...r(17, 1.5), INK); D.punto(...r(17, 2.5), INK); if (b <= 1) D.linea(...r(12, 6), ...r(18, 5.5), INK);
    if (b > 1) for (const k of [12, 14]) D.punto(...r(k, 7), '#fff'); D.ovalo(...r(3, -2.5), 4.6, 3.8, '#efe6d8', { sinBorde: 1 }); ojoJefe(D, ...r(3, -2), q.ojo); oreja(-3, '#8d8078', 0);
    return { cabeza: r(1, -8), boca: r(16, 4) };
  }
});

/* 31 · Toro Longhorn: cuernos larguísimos, joroba y manchas */
JEFE_ART[31] = jefeCuatro('charger', { wave: 'pisa', roll: 'tiro' }, {
  w: 136, x: 58, L: 16, alt: 18, r: [11, 11, 13], sube: 2, cu: [12, .35, 10, 7], ca: -.35, g: 3.8, col: '#b0603a', casco: '#3a2c34', nx: 4, piso: 9,
  tex: (i, j, n) => hypot((i + 9) / 8, (j + 4) / 6) < 1 || hypot((i - 5) / 5, (j - 5) / 5) < 1 || (i > 11 && i < 16 && j < -3) ? tonos('#f4e8d4')[n] : null, texP: (i, h, n) => h < 7 ? tonos('#f4e8d4')[n] : null,
  cola: (D, { A, q, G }) => { const y = min(G - 9, A[1] + 13 - q.cola * 5), a = max(0, A[1] + 13 - q.cola * 5 - y) * .5; D.tira([[A[0] - 9, A[1] - 6, 1.9], [A[0] - 15 - a * .5, min(y - 4, A[1] + 1 - q.cola * 2), 1.4], [A[0] - 15 - q.cola * 2 - a, y, 1.2]], '#b0603a'); D.tira([[A[0] - 15 - q.cola * 2 - a, y, 2.4], [A[0] - 16 - q.cola * 2.5 - a, y + 6, 1.4]], '#4a2a24'); },
  cab: (D, r, q) => {
    const cuerno = (s, c) => { const p = s > 0 ? [[3, -6, 2.6], [11, -10, 2.4], [20, -12, 1.9], [27, -19, .7]] : [[-3, -6, 2.6], [-11, -11, 2.4], [-20, -14, 1.9], [-26, -22, .7]]; D.tira(p.map(([a, b, k]) => [...r(a, b), k]), c, { tex: (i, j, n) => { const e = r(p[3][0], p[3][1]); return hypot(i - e[0], j - e[1]) < 7 ? tonos('#5a4438')[n] : null; } }); };
    cuerno(1, '#dccfb0'); D.tira([[...r(-6, -3), 3], [...r(-12, 0), 1.6]], '#8f4a2c');
    const b = q.boca * 5; if (b > 1) { bocaJefe(D, [r(3, 4), r(13, 6), r(11, 8 + b), r(3, 8)]); D.tira([[...r(2, 7 + b * .4), 3], [...r(11, 9 + b), 2.6]], '#d8c4a8'); if (q.lengua) lenguaJefe(D, r(11, 7 + b), r(16, 11 + b)); }
    D.tira([[...r(-1, -1), 8.2], [...r(5, 3), 6.6], [...r(11, 6), 5.4]], '#b0603a', { tex: (i, j, n) => { const e = r(3, -5), f = r(9, 1), dx = f[0] - e[0], dy = f[1] - e[1]; return abs((i - e[0]) * dy - (j - e[1]) * dx) / hypot(dx, dy) < 1.8 && i > e[0] - 1 ? tonos('#f4e8d4')[n] : null; } });
    D.ovalo(...r(12, 6.5), 5.2, 4.6, '#e0b49c'); D.punto(...r(15, 4.5), INK); D.punto(...r(14, 4.5), INK); D.adorno(() => { const n = r(15, 9); D.linea(n[0] - 2, n[1], n[0] - 2, n[1] + 3, GOLD); D.linea(n[0] - 2, n[1] + 3, n[0] + 1, n[1] + 3, GOLD); D.linea(n[0] + 1, n[1] + 3, n[0] + 1, n[1], GOLD); });
    if (q.ojo === 'furia') D.adorno(() => { D.ovalo(...r(20, 5), 2.6, 2, '#ffffff', { plano: 1 }); D.ovalo(...r(24, 3), 1.8, 1.5, '#ffffff', { plano: 1 }); }); D.ovalo(...r(-2, -7), 5, 3, '#8f4a2c'); ojoJefe(D, ...r(3, -1), q.ojo); cuerno(-1, '#f0e4c8');
    return { cabeza: r(-1, -10), boca: r(15, 7) };
  }
});

/* 30 · Reno Rebelde: cornamenta con ramas, nariz roja, cuello blanco y bufanda con cascabeles */
JEFE_ART[30] = jefeCuatro('charger', { lob3: 'tiro', roll: 'pisa' }, {
  h: 118, L: 12, alt: 22, r: [9, 8.5, 9.5], cu: [15, .95, 7.5, 5.4], ca: -.2, g: 2.9, col: '#8f5c3a', casco: '#2f2630', texC: (i, j, n) => tonos('#efe3d0')[n],
  tex: (i, j, n) => j > 4 ? tonos('#e0cdb0')[max(1, n)] : i < -17 ? tonos('#efe3d0')[n] : null, texP: (i, h, n) => h < 6 ? tonos('#efe3d0')[n] : null,
  cola: (D, { A, q }) => D.tira([[A[0] - 7, A[1] - 5, 3], [A[0] - 12, A[1] - 8 - q.cola * 2, 2.4]], '#f8f0e4'),
  montura: (D, { n0, H, q }) => { const l = (u, d) => [lerp(n0[0], H[0], u) + d, lerp(n0[1], H[1], u) + d * .5]; D.tira([[...l(.42, -6), 2.6], [...l(.34, 6), 2.6]], '#2fa05a'); D.adorno(() => { D.tira([[...l(.4, -5), 2.2], [l(.4, -5)[0] - 7, l(.4, -5)[1] + 3 - q.cola * 3, 2.4], [l(.4, -5)[0] - 12, l(.4, -5)[1] + 7 - q.cola * 4, 1.8]], '#2fa05a'); for (const u of [-3, 1, 5]) D.ovalo(l(.34, u)[0], l(.34, u)[1] + 3, 1.7, 1.7, GOLD); }); },
  cab: (D, r, q) => {
    const asta = (s, c) => { const o = s ? 4 : -1, P = (a, b) => r(a + o, b); D.tira([[...P(-2, -6), 1.9], [...P(-7, -14), 1.7], [...P(-6, -23), 1.5], [...P(1, -29), .9]], c); for (const [a, b, e, f] of [[-6, -13, 3, -17], [-7, -19, -14, -24], [-6, -23, -10, -30]]) D.tira([[...P(a, b), 1.4], [...P(e, f), .8]], c, { sinBorde: 1 }); };
    asta(1, '#c4a884'); D.tira([[...r(-5, -4), 2.6], [...r(-12, -4 + (q.ojo === 'mareo' ? 4 : 0)), 1.2]], '#6f4428');
    const b = q.boca * 4.5; if (b > 1) { bocaJefe(D, [r(3, 3), r(12, 4), r(11, 5 + b), r(3, 6)]); D.tira([[...r(3, 5 + b * .4), 2.1], [...r(11, 6 + b), 1.9]], '#e8d8bc'); if (q.lengua) lenguaJefe(D, r(10, 5 + b), r(14, 9 + b)); }
    D.tira([[...r(-1, -1), 6.6], [...r(6, 1), 4.8], [...r(12, 2.5), 3.9]], '#8f5c3a'); D.tira([[...r(8, 4), 2.4], [...r(12, 4), 2.6]], '#e8d8bc', { sinBorde: 1 }); D.ovalo(...r(15, 1), 3.4, 3.2, '#ff3a3a'); D.punto(...r(14, 0), '#ffd0d0'); D.ovalo(...r(3, -2), 4.2, 3.6, '#d8b890', { sinBorde: 1 }); ojoJefe(D, ...r(3, -2), q.ojo); asta(0, '#ecd8b4');
    return { cabeza: r(1, -8), boca: r(15, 4) };
  }
});

/* 13 · Cabrito Serrano: cuernos curvos hacia atrás, barbita y cencerro */
JEFE_ART[13] = jefeCuatro('hopper', { roll: 'pisa', wave: 'pisa' }, {
  L: 10, alt: 17, r: [9, 9, 9.5], cu: [12, .85, 7, 5.4], ca: -.15, g: 3, col: '#f2ebdf', casco: '#3a3038',
  tex: (i, j, n) => hypot((i + 6) / 7, (j + 3) / 6) < 1 || hypot((i - 8) / 4, (j - 4) / 5) < 1 ? tonos('#a8703f')[n] : j > 6 && (i & 3) === 0 ? '#d8ccbc' : null, texP: (i, h, n) => h < 8 ? tonos('#a8703f')[n] : null,
  cola: (D, { A, q }) => D.tira([[A[0] - 7, A[1] - 6, 3], [A[0] - 12, A[1] - 12 - q.cola * 2, 1.6]], '#f2ebdf'),
  cab: (D, r, q, { n0 }) => {
    const cu = (s, c) => D.tira([[...r(-1 + s, -5), 2.9], [...r(-4 + s, -13), 2.7], [...r(-12 + s, -17), 2.2], [...r(-19 + s, -12), .9]], c, { tex: (i, j) => (i * 2 + j) % 5 === 0 ? '#6a5240' : null });
    cu(4, '#9a7c5c'); D.tira([[...r(9, 6), 2], [...r(8, 14 - q.boca * 2), .9]], '#f2ebdf');
    const b = q.boca * 4.5; if (b > 1) { bocaJefe(D, [r(3, 3), r(12, 3), r(11, 5 + b), r(3, 6)]); D.tira([[...r(3, 5 + b * .4), 2.2], [...r(11, 5 + b), 2]], '#f2ebdf'); if (q.lengua) lenguaJefe(D, r(10, 5 + b), r(14, 9 + b)); }
    D.tira([[...r(-1, -1), 6.8], [...r(5, .5), 5.4], [...r(11, 2), 4.2]], '#f2ebdf'); D.ovalo(...r(12, 2.4), 3.6, 3.4, '#f0c8b8', { sinBorde: 1 }); D.punto(...r(14, 1), INK); if (b <= 1) D.linea(...r(9, 5), ...r(14, 4.4), INK);
    D.tira([[...r(-4, -2), 2.6], [...r(-12, 1 + (q.ojo === 'mareo' ? 4 : 0)), 1.5]], '#a8703f'); ojoJefe(D, ...r(3, -2), q.ojo); cu(0, '#c4a27c');
    const k = [n0[0] + 5, n0[1] + 1]; D.tira([[k[0] - 6, k[1] - 5, 1.4], [k[0] + 3, k[1] + 1, 1.4]], '#e8304a'); D.adorno(() => { D.poli([[k[0], k[1] + 1], [k[0] + 5, k[1] + 1], [k[0] + 7, k[1] + 8], [k[0] - 2, k[1] + 8]], GOLD); D.punto(k[0] + 2, k[1] + 8, INK); });
    return { cabeza: r(1, -8), boca: r(14, 3) };
  }
});

/* 37 · Corgi Real: patas cortísimas, orejas enormes, capa de armiño */
JEFE_ART[37] = jefeCuatro('hopper', { bomb: 'tiro', mobs: 'pisa' }, {
  h: 92, L: 15, alt: 11, r: [10.5, 10, 11], cu: [9, .75, 9.5, 8], g: 3.6, zan: 5, col: '#e8963a', casco: '#fff4e4', texP: (i, h, n) => h < 9 ? tonos('#fff4e4')[n] : null,
  tex: (i, j, n) => j > 3 || i > 17 ? tonos('#fff4e4')[n] : null, texC: (i, j, n) => tonos('#fff4e4')[n],
  cola: (D, { A, q }) => D.ovalo(A[0] - 10, A[1] - 7 - q.cola, 4.4, 4, '#e8963a'),
  montura: (D, { r, n0, q }) => { D.poli([r(-20 - q.cola, 8 - q.cola * 2), r(-19, -8), r(-6, -12), r(16, -12), r(14, 6)], '#c0243a', { tex: (i, j, n) => (i * 3 + j * 5) % 29 === 0 ? GOLD : null }); for (let k = 0; k < 8; k++) { const e = r(-20 + k * 5 - q.cola * (1 - k / 8), 8 - q.cola * 2 * (1 - k / 8) - k * .3); D.ovalo(...e, 3, 2.6, '#fffaf0', { sinBorde: k > 0 }); D.punto(e[0], e[1], INK); } D.tira([[n0[0] - 6, n0[1] - 7, 3], [n0[0] - 4, n0[1] + 2, 3.2], [n0[0] + 3, n0[1] + 7, 3]], '#fffaf0'); D.ovalo(n0[0] + 5, n0[1] + 7, 2.8, 2.8, GOLD); D.punto(n0[0] + 5, n0[1] + 7, '#e8304a'); },
  cab: (D, r, q) => {
    const or = (x, e, c) => { const v = q.ojo === 'mareo' ? 5 : 0; D.poli([r(x - 5, -5), r(x + e - v, -20 + v), r(x + 5, -7)], c); D.poli([r(x - 2, -7), r(x + e * .8 - v * .8, -16 + v), r(x + 2.5, -8)], '#ffb0b0', { sinBorde: 1, plano: 1 }); }; or(-5, -3, '#e8963a'); or(8, 3, '#e8963a');
    const b = q.boca * 5; if (b > 1) { D.ovalo(...r(9, 6 + b * .4), 5, 2.4 + b * .5, '#fff4e4'); D.ovalo(...r(10, 5 + b * .4), 3.6, 1.6 + b * .4, '#8a2436', { plano: 1, sinBorde: 1 }); lenguaJefe(D, r(10, 6 + b * .5), r(11, 7 + b + (q.lengua ? 3 : 0))); }
    D.ovalo(...r(1, -1), 11, 9.4, '#e8963a'); D.poli([r(2, -10), r(6, -10), r(8, 0), r(1, 0)], '#fff4e4', { sinBorde: 1 }); D.ovalo(...r(-3, 5), 7, 4, '#fff4e4', { sinBorde: 1, solo: 1 }); D.tira([[...r(6, 3), 5], [...r(12, 3), 3.7]], '#fff4e4', { sinBorde: 1 }); D.ovalo(...r(15, 1), 2.4, 2, INK, { plano: 1 }); D.punto(...r(14.5, 0), '#b8a8c0'); if (b <= 1) { D.linea(...r(8, 6), ...r(14, 5.4), INK); D.punto(...r(8, 5), INK); }
    ojoJefe(D, ...r(-1, -2), q.ojo); ojoJefe(D, ...r(8, -2), q.ojo); return { cabeza: r(2, -10), boca: r(14, 5) };
  }
});

/* 1 · Madame Caniche: pompones recortados, moño y collar de perlas */
JEFE_ART[1] = jefeCuatro('hopper', { fan: 'tiro', bomb: 'tiro' }, {
  L: 10, alt: 20, r: [7, 6.5, 11], cu: [15, 1.15, 6, 4.5], g: 2.4, col: '#f4dfe8', casco: '#5a4a6a', hunde: 0,
  cola: (D, { A, q }) => { D.tira([[A[0] - 5, A[1] - 4, 1.5], [A[0] - 11, A[1] - 14 - q.cola, 1.5]], '#f4dfe8'); rizo(D, A[0] - 12, A[1] - 19 - q.cola * 2, 6); },
  montura: (D, { A, N, G, q }) => { rizo(D, A[0] - 1, A[1] - 1, 8); rizo(D, N[0] + 1, N[1] - 1, 11.5); },
  cab: (D, r, q, { n0, H }) => {
    D.adorno(() => { const l = hypot(H[0] - n0[0], H[1] - n0[1]) || 1, a = (H[0] - n0[0]) / l, e = (H[1] - n0[1]) / l; for (let k = 0; k < 5; k++) { const v = k * 2.7 - 4, w = -sin(k / 4 * PI) * 2; D.ovalo(lerp(n0[0], H[0], .55) - e * v + a * w, lerp(n0[1], H[1], .55) + a * v + e * w, 1.7, 1.7, '#fff0c0'); } });
    const b = q.boca * 4.5; if (b > 1) { bocaJefe(D, [r(3, 3), r(13, 3), r(12, 4 + b), r(3, 5)]); D.tira([[...r(3, 4 + b * .4), 1.8], [...r(12, 5 + b), 1.4]], '#f4dfe8'); if (q.lengua) lenguaJefe(D, r(11, 4 + b), r(15, 8 + b)); }
    D.tira([[...r(0, 0), 6], [...r(7, 1), 3.4], [...r(14, 2), 2.5]], '#fff4f8'); D.ovalo(...r(17, 1), 2, 1.8, INK, { plano: 1 }); if (b <= 1) D.linea(...r(8, 4), ...r(14, 4), '#e0608a'); ojoJefe(D, ...r(4, -1), q.ojo, '#7ac8f0'); D.linea(...r(6, -4), ...r(8, -6), INK);
    const v = q.ojo === 'mareo' ? 2 : 0; D.tira([[...r(-4, -3), 3], [...r(-7 - q.cu * 8, 5 + v), 4.2], [...r(-7 - q.cu * 10, 11 + v), 4]], '#f0cfdd'); rizo(D, ...r(-7 - q.cu * 10, 11 + v), 4.4, '#f0cfdd'); rizo(D, ...r(-1, -10), 8.6);
    D.adorno(() => { const m = r(-8, -14); D.poli([[m[0], m[1]], [m[0] - 8, m[1] - 6], [m[0] - 7, m[1] + 5]], '#ff4a8a'); D.poli([[m[0], m[1]], [m[0] + 7, m[1] - 7], [m[0] + 8, m[1] + 3]], '#ff4a8a'); D.ovalo(...m, 2.2, 2.2, '#ffb0d0'); });
    return { cabeza: r(0, -17), boca: r(15, 3) };
  }
});
// pompón de rulos
function rizo(D, x, y, r, c = '#fffafc') { for (let k = 0; k < 7; k++) { const a = k * PI * 2 / 7 + .4; D.ovalo(x + cos(a) * r * .55, y + sin(a) * r * .55, r * .5, r * .5, c, { sinBorde: 1 }); } D.ovalo(x, y, r * .78, r * .78, c, { sinBorde: 1, tex: (i, j, n) => (i * 3 + j * 7) % 11 === 0 ? '#e4c4d6' : null }); }

/* 41 · Llama Escupidora: cuello largo, orejas de banana, manta tejida y borlas */
JEFE_ART[41] = jefeCuatro('thrower', { aim: 'tiro', fan: 'tiro', lob3: 'tiro' }, {
  h: 120, L: 12, alt: 19, r: [11, 10.5, 11], cu: [27, 1.42, 8, 5.4], g: 3.2, col: '#efe2c8', casco: '#4a3a3a', nx: 1, ny: 4, piso: 16,
  tex: (i, j, n) => (i * 5 + j * 3) % 13 === 0 && n > 0 ? '#d4c2a0' : null, texC: (i, j, n) => (i * 3 + j * 5) % 11 === 0 ? '#d4c2a0' : null, texP: (i, h, n) => h < 7 ? tonos('#cdb692')[n] : null,
  cola: (D, { A, q }) => D.tira([[A[0] - 8, A[1] - 6, 4], [A[0] - 14, A[1] - 7 - q.cola * 2, 3.2], [A[0] - 16, A[1] - 2 - q.cola, 2]], '#efe2c8'),
  montura: (D, { r, n0, H }) => { D.poli([r(-11, -12), r(9, -12), r(11, 5), r(-13, 5)], '#d8342f', { tex: (i, j) => { const v = j - r(0, 0)[1]; return v > -6 && v < -3 ? '#ffd23a' : v > -2 && v < 2 ? ((i >> 1) + (j | 0)) % 3 === 0 ? '#fff' : '#3f66c4' : v > 2 && v < 4 ? '#3fae6a' : null; } }); D.adorno(() => { for (let k = -12; k < 12; k += 4) D.linea(...r(k, 5), ...r(k, 9), '#ffd23a'); }); const l = u => [lerp(n0[0], H[0], u), lerp(n0[1], H[1], u)]; D.tira([[l(.62)[0] - 6, l(.62)[1] - 1, 1.6], [l(.62)[0] + 6, l(.62)[1] + 1, 1.6]], '#3f66c4'); D.adorno(() => { D.tira([[l(.62)[0] + 5, l(.62)[1] + 3, 2], [l(.62)[0] + 6, l(.62)[1] + 8, 2.4]], '#ff5a9a'); }); },
  cab: (D, r, q) => {
    const or = (x, s, c) => { const v = q.ojo === 'furia' || q.ojo === 'mareo' ? -6 : 0; D.tira([[...r(x, -4), 1.9], [...r(x - 1 + v * .5, -11), 2.4], [...r(x + 2 + v + s, -17 - v * .7), .9]], c); D.adorno(() => { const b = r(x - 1 + v * .5, -8); D.punto(...b, '#ff5a9a'); D.punto(b[0], b[1] + 1, '#ff5a9a'); }); }; or(3, 1, '#d8c8a8');
    const b = q.boca * 4; if (b > 1) { bocaJefe(D, [r(4, 3), r(12, 3), r(11, 4 + b), r(4, 5)]); D.tira([[...r(4, 5 + b * .4), 2], [...r(11, 5 + b), 1.8]], '#efe2c8'); if (q.lengua) lenguaJefe(D, r(10, 4 + b), r(14, 8 + b)); }
    D.ovalo(...r(0, -1), 7, 6.4, '#efe2c8'); D.tira([[...r(4, 1), 4.8], [...r(11, 2), 3.8]], '#e0cfae', { sinBorde: 1 }); D.punto(...r(13, 0), INK); D.punto(...r(13, 1), INK); if (b <= 1) D.linea(...r(8, 5), ...r(14, 4), INK); if (q.cu > .15 && b <= 1) D.ovalo(...r(7, 4), 4, 3.4, '#e0cfae'); // junta saliva en el cachete
    ojoJefe(D, ...r(3, -2), q.ojo); D.ovalo(...r(-1, -7), 4.6, 3.4, '#f8eedc', { sinBorde: 1 }); or(-3, 0, '#efe2c8'); return { cabeza: r(0, -9), boca: r(14, 3) };
  }
});

/* 34 · Elefante Real: orejas que se mueven, trompa articulada, manto y frente bordada */
JEFE_ART[34] = jefeCuatro('thrower', { wave: 'pisa', fan: 'trompa', roll: 'trompa' }, {
  w: 146, h: 124, x: 56, m: .7, L: 14, alt: 17, r: [16, 17, 15.5], cu: [13, .55, 11, 11], ca: 0, g: 5.6, zan: 5, col: '#8f8ea6', casco: '#d8d4dc', nx: 4, ny: 5, piso: 18, hunde: 0,
  cola: (D, { A, q }) => { D.tira([[A[0] - 14, A[1] - 6, 1.6], [A[0] - 19, A[1] + 4 - q.cola, 1.2], [A[0] - 20 - q.cola, A[1] + 12, 1]], '#8f8ea6'); D.ovalo(A[0] - 20 - q.cola, A[1] + 14, 1.8, 2.6, '#4a4458'); },
  tex: (i, j, n) => (i * 7 + j * 11) % 37 === 0 ? '#7a7992' : null,
  montura: (D, { r }) => { D.poli([r(-15, -17), r(10, -19), r(12, 4), r(-17, 5)], '#c82840', { tex: (i, j, n) => { const v = j - r(0, 0)[1]; return v > 0 && v < 3 ? GOLD : v < -1 && (i * 2 + j * 3) % 12 < 2 ? GOLD : null; } }); D.adorno(() => { for (let k = -15; k < 13; k += 5) D.ovalo(...r(k, 7), 1.8, 2.4, GOLD); }); },
  cab: (D, r, q) => {
    const t0 = q.tr ?? 0, T0 = t0 > 0 ? [[10, 2, 5.4], [18, 4 - t0 * 3, 4.6], [24, -2 - t0 * 10, 3.8], [25 + t0 * 5, -9 - t0 * 16, 3], [31 + t0 * 4, -13 - t0 * 14, 2.6]] : [[10, 2, 5.4], [15, 9, 4.8], [16 + q.cola, 18, 4], [19 + q.cola * 1.5, 24, 3.2], [24 + q.cola, 25, 2.6]], G = 117;
    const P = T0.map(([a, b, k]) => { const e = r(a, b); return [e[0], min(e[1], G - k), k]; });
    if (q.boca > .2) { D.tira([[...r(0, 9), 3.6], [...r(8, 12 + q.boca * 3), 2.8]], '#8f8ea6'); D.ovalo(...r(6, 9 + q.boca), 3.6, 1.6 + q.boca * 1.6, '#8a2436', { plano: 1, sinBorde: 1 }); } D.ovalo(...r(0, -1), 13, 12, '#8f8ea6'); D.tira(P, '#8f8ea6', { tex: (i, j, n) => (j + (i >> 2)) % 4 === 0 && n > 0 ? '#7a7992' : null }); D.tira([[...r(6, 8), 2.2], [...r(13, 13), 1.8], [...r(21, 11), .8]], '#fff4dc');
    D.poli([r(-6, -13), r(9, -12), r(9, -6), r(5, 0), r(0, -7)], '#c82840', { sinBorde: 1 }); D.linea(...r(-5, -12), ...r(5, -1), GOLD); D.linea(...r(9, -11), ...r(5, 0), GOLD); D.ovalo(...r(5, -6), 1.8, 1.8, '#3fc8d8', { sinBorde: 1 }); ojoJefe(D, ...r(7, 1), q.ojo);
    const o = q.ojo === 'furia' ? 5 : q.cola * 1.4, e = r(-6, 1); D.poli([r(-3, -10), r(-12 - o, -13), r(-19 - o, -5), r(-17 - o, 7), r(-9 - o * .5, 13), r(-3, 6)], '#a3a2ba'); D.poli([r(-6, -6), r(-12 - o, -9), r(-15 - o, -3), r(-13 - o, 5), r(-8, 8)], '#d8a8b4', { sinBorde: 1 });
    return { cabeza: r(1, -13), boca: P[4], mano: P[4] };
  }
});
Object.assign(JEFE_ART[34].anim, (() => { const A = JEFE_ART[34].anim, con = (n, f) => { const a = A[n]; A[n] = [a[0], a[1], a[2], u => ({ ...a[3](u), ...f(u) })]; }; con('furia', () => ({ tr: 1 })); con('golpe', u => ({ tr: .8 - .8 * u })); con('salto', () => ({ tr: .5 })); con('av_pisa', u => ({ tr: u, inc: .34 * u })); con('furia', () => ({ inc: .2 })); return { av_trompa: [5, .42, 0, u => ({ ...A.quieto[3](0), tr: 0, cola: 3 * u, cu: -.15 * u, ca: -.12 * u })], at_trompa: [4, .24, 0, u => ({ ...A.quieto[3](0), tr: 1 - .6 * u, cu: .1, ca: .15 - .1 * u, boca: 1 - u })] }; })());

/* 5 · Gran Alebrije: mezcla de gato, dragón y ciervo, pintado a mano con puntos y grecas */
JEFE_ART[5] = jefeCuatro('hopper', { fan: 'tiro', pillars: 'pisa' }, {
  w: 130, h: 120, L: 12, alt: 16, r: [9.5, 9.5, 10], cu: [13, .8, 7, 6], g: 3.4, col: '#ff5a9a', casco: '#ff9a2a',
  tex: (i, j, n) => { const a = ((i + 40) % 8) - 4, b = ((j + 40 + (((i + 40) / 8 | 0) & 1) * 4) % 8) - 4, d = abs(a) + abs(b); return d < 1.5 ? '#fff' : d < 3 ? '#ffe23a' : d < 4 ? '#3f3a90' : tonos('#ff5a9a')[n]; },
  texC: (i, j, n) => (i + j) % 6 < 2 ? tonos('#ffe23a')[n] : (i + j) % 6 < 3 ? '#fff' : tonos('#2fb0f0')[n], texP: (i, h, n) => h % 6 < 2 ? tonos('#ffe23a')[n] : tonos('#2fb87a')[n],
  cola: (D, { A, q }) => { const p = [[A[0] - 7, A[1] - 2, 4.4], [A[0] - 17, A[1] + 2, 3.8], [A[0] - 23 - q.cola, A[1] - 7, 3.2], [A[0] - 19 - q.cola * 2, A[1] - 16, 2.4]]; for (const k of [0, 1, 2]) for (const u of [.2, .7]) { const x = lerp(p[k][0], p[k + 1][0], u), y = lerp(p[k][1], p[k + 1][1], u); D.ovalo(x - 2, y - 3, 2, 3, '#ff9a2a', { sinBorde: 1 }); } D.tira(p, '#2fb0f0', { tex: (i, j, n) => (i + j * 2) % 7 < 2 ? '#ffe23a' : null }); D.ovalo(p[3][0] + 2, p[3][1] - 3, 4, 3.4, '#ff5a9a'); },
  atras: (D, { m, q }) => ala5(D, m[0] + 4, m[1] - 6, q, .85, '#7a3ac8'), montura: (D, { m, q }) => ala5(D, m[0] - 1, m[1] - 6, q, 1, '#a84ae0'),
  cab: (D, r, q) => {
    const cu = (s, c) => { D.tira([[...r(-2 + s, -6), 2.2], [...r(-6 + s, -14), 2], [...r(-3 + s, -22), 1.6], [...r(3 + s, -25), .9]], c, { tex: (i, j) => j % 4 === 0 ? '#fff' : null }); D.tira([[...r(-6 + s, -14), 1.5], [...r(-12 + s, -18), .8]], c, { sinBorde: 1 }); }; cu(6, '#2a8ad0');
    D.poli([r(-6, -3), r(-13, -9), r(-11, 2)], '#2fb87a'); const b = q.boca * 5; if (b > 1) { bocaJefe(D, [r(2, 3), r(13, 3), r(12, 5 + b), r(2, 6)]); D.tira([[...r(2, 5 + b * .4), 2.6], [...r(12, 6 + b), 2.2]], '#ffe23a'); lenguaJefe(D, r(9, 5 + b * .6), r(15 + (q.lengua ? 1 : 0), 7 + b)); }
    D.ovalo(...r(0, -1), 8.6, 8, '#ff9a2a', { tex: (i, j) => (i * 3 + j * 4) % 13 === 0 ? '#fff' : null }); D.tira([[...r(5, 1), 5], [...r(12, 1.6), 3.9]], '#ffe23a', { sinBorde: 1, tex: (i, j) => (i + j * 2) % 7 === 0 ? '#ff5a9a' : null }); D.ovalo(...r(15, 0), 2, 1.8, '#3f3a90', { plano: 1 }); if (b <= 1) { D.linea(...r(8, 5), ...r(15, 4), INK); } for (const k of [8, 11, 14]) D.punto(...r(k, b > 1 ? 4 : 5.6), '#fff');
    D.ovalo(...r(3, -2), 5, 4.4, '#2fb0f0', { sinBorde: 1 }); ojoJefe(D, ...r(3, -2), q.ojo); cu(-1, '#3fc8ff'); return { cabeza: r(1, -10), boca: r(14, 4) };
  }
});
function ala5(D, x, y, q, e, c) { D.adorno(() => { const s = q.aire ? 1 : q.ojo === 'mareo' ? -.5 : .55 + q.cola * .15, P = (a, b) => [x + a * e, y + b * e * s]; D.poli([P(2, 0), P(-6, -22), P(-14, -30), P(-15, -21), P(-22, -22), P(-19, -13), P(-24, -10), P(-14, -4), P(-6, 2)], c, { tex: (i, j, n) => (i * 3 + j * 5) % 17 === 0 ? '#ffe23a' : null }); for (const [a, b, k] of [[-14, -30, '#ffe23a'], [-22, -22, '#3fc8ff'], [-24, -10, '#7dff7a']]) D.linea(...P(0, -1), ...P(a * .9, b * .9), k); }); }
