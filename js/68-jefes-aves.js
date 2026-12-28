'use strict';
/* ============ Jefes con alas y otros que flotan ============
   animLibre: animaciones con una pose común (a: -1 toma impulso, 1 suelta el ataque; inc: giro del cuerpo) para jefes que no usan los esqueletos de dos o cuatro patas. */
function animLibre(tipo, gestos, mas = {}) {
  const O = seno, p = (g, u, q) => ({ g, u, y: 0, inc: 0, a: 0, gesto: '', boca: 0, ojo: 'abierto', cola: 0, lengua: 0, d: 0, cae: 0, aire: 0, paso: null, corre: 0, tiembla: 0, ...q }), A = {
    quieto: [6, 1.1, 1, u => p('', u, { y: O(u) * .8, cola: O(u), ojo: u > .8 ? 'cerrado' : 'abierto' })],
    camina: [8, .52, 1, u => p('camina', u, { y: -abs(O(u)) * 1.5, cola: O(u), paso: u })],
    golpe: [4, .4, 0, u => p('golpe', u, { d: 1 - u, inc: .16 * (1 - u), ojo: 'golpe', boca: .8, cola: 1 - 2 * u })],
    furia: [6, .36, 1, u => p('furia', u, { y: O(u) - 1, tiembla: O(u), ojo: 'furia', boca: 1, cola: O(u) * 1.6 })],
    salto: [4, .5, 0, u => p('salto', u, { aire: 1, y: -2, boca: .4, cola: 1 - 2 * u, inc: .1 - .2 * u })],
    mareo: [6, .8, 1, u => p('mareo', u, { y: 1, inc: O(u) * .07, ojo: 'mareo', boca: .4, lengua: 1, cola: -.8 })],
    derrota: [6, .5, 0, u => p('derrota', u, { cae: u, y: 2 * u, inc: .1 * u, ojo: 'mareo', boca: 1 - .5 * u, lengua: 1, cola: 1 - 2 * u })]
  };
  for (const n of new Set(gestos)) { A['av_' + n] = [5, .42, 0, u => p('av', u, { a: -u, gesto: n, y: 1.5 * u, cola: -u })]; A['at_' + n] = [4, .24, 0, u => p('at', u, { a: 1 - .75 * u, gesto: n, boca: 1 - .6 * u, cola: 1 - u })]; }
  if (tipo === 'charger') { A.carga = [6, .5, 0, u => p('carga', u, { a: -u, y: u, inc: .06 * u, ojo: 'furia', tiembla: O(u * 2), paso: u * .5 })]; A.corre = [6, .24, 1, u => p('corre', u, { corre: 1, paso: u, y: -abs(O(u)) * 1.2, ojo: 'furia', boca: .5, cola: O(u) })]; }
  if (tipo === 'flyer') { A.sube = [4, .28, 0, u => p('sube', u, { a: -u, inc: .15, cola: u })]; A.picada = [4, .34, 0, u => p('picada', u, { inc: -.3 * u, ojo: 'furia', boca: .6 * u, a: .6 })]; A.rasante = [4, .3, 1, u => p('rasante', u, { corre: 1, ojo: 'furia', boca: .4, cola: O(u), inc: -.08 })]; }
  for (const n in mas) { const v = mas[n]; A[n] = Array.isArray(v) ? [v[0], v[1], v[2], u => p(n, u, v[3](u, O))] : [A[n][0], A[n][1], A[n][2], (f => u => ({ ...f(u), ...v(u, O) }))(A[n][3])]; }
  return A;
}
const giraEn = (x, y, a) => { const C = cos(a), Z = sin(a); return (dx, dy) => [x + dx * C + dy * Z, y - dx * Z + dy * C]; };

/* ---------- aves que vuelan: mismo vuelo que el cóndor, con otras medidas, colores y cabeza ---------- */
function animAve() {
  const O = seno, p = q => ({ y: 0, inc: 0, ala: .3, abre: 1, pico: 0, cab: [0, 0], ojo: 'abierto', cola: 0, garra: 0, ...q }), al = (u, k) => ({ ala: cos(u * 2 * PI) * .8 * k + .1, abre: 1 - max(0, -O(u)) * .22, y: O(u) * 2.4 });
  return {
    quieto: [10, .8, 1, u => p({ ...al(u, .85), cab: [0, O(u)], cola: O(u) })],
    av_tira: [5, .42, 0, u => p({ ala: .5 + .6 * u, garra: u * .5, cab: [-2 * u, 2 * u], y: -2 * u })], at_tira: [4, .24, 0, u => p({ ala: -.9 + .5 * u, garra: 1 - u * .5, pico: .6 - .5 * u, cab: [1, 3], y: 1 })],
    av_grito: [5, .42, 0, u => p({ ala: .3 + .5 * u, abre: 1 - .3 * u, cab: [-5 * u, -3 * u], inc: .12 * u, ojo: u > .5 ? 'cerrado' : 'abierto' })], at_grito: [4, .24, 0, u => p({ ala: .7 - .4 * u, abre: 1.05, cab: [5 - 3 * u, 1], pico: 1 - .4 * u, inc: -.06, ojo: 'furia' })],
    sube: [4, .28, 0, u => p({ ala: 1 - 1.5 * u, garra: u * .6, cab: [0, 3 * u], inc: .1 })], picada: [4, .34, 0, u => p({ ala: .95 + .15 * u, abre: .62, garra: 1, cab: [2, 6 * u], inc: -.2 * u, pico: .7 * u, ojo: 'furia' })],
    rasante: [4, .3, 1, u => p({ ala: .18 + O(u) * .1, abre: .8, cab: [4, 2], inc: -.05, pico: .35, ojo: 'furia', tras: 1 })], golpe: [4, .4, 0, u => p({ ala: .5 - 1.1 * u, abre: .8, cab: [-6 + 4 * u, -4 + 3 * u], pico: .8, ojo: 'golpe', inc: .25 - .2 * u, garra: .5, suelta: 1 + u })],
    furia: [6, .36, 1, u => p({ ala: .8 + O(u) * .25, abre: 1.05, pico: .9, cab: [3, -2 + O(u)], ojo: 'furia', garra: .4, y: O(u) })], salto: [6, .4, 1, u => p({ ...al(u, 1.05), garra: .3 })],
    mareo: [6, .8, 1, u => p({ parado: 1, ala: -.42 + O(u) * .05, abre: .62, cab: [O(u) * 3, 3 + O(u)], ojo: 'mareo', pico: .4, lengua: 1, garra: .6 })], derrota: [6, .5, 0, u => p({ parado: 1, ala: .9 - 1.35 * u, abre: 1 - .35 * u, cab: [-4 + 6 * u, -4 + 8 * u], ojo: 'mareo', pico: 1 - .5 * u, lengua: 1, garra: .6, suelta: 1 + u })]
  };
}
// C: col · lejos (ala de atrás) · punta y cob (colores del ala) · env (envergadura) · cuerpo · hom hombro · pata [color, largo, atrás] · cola(D, r, q) · cab(D, r, q)
function dibujaAve(D, q, C) {
  const X = 60, G = 81, E = C.env, lp = C.pata[1], y = G - (q.parado ? lp + 9 : 14) + q.y * .6, r = giraEn(X, y, q.inc);
  const ala = (o, a, col, k0, lej) => {
    const an = a * 1.15 + .12, L1 = 18 * q.abre * k0 * E, L2 = 15 * q.abre * k0 * E, atr = q.tras ? 1.5 : .55 + (1 - abs(a)) * .55, m = [o[0] - L1 * cos(an) * atr * .55, o[1] - L1 * sin(an)], an2 = an + (a > 0 ? .1 : -.2), f = [m[0] - L2 * cos(an2) * atr * .8, m[1] - L2 * sin(an2)], pu = lej ? col : C.punta || col, cb = lej ? col : C.cob || col;
    const largo = 16 * q.abre * k0 * E, dir = Math.atan2(f[1] - m[1], f[0] - m[0]); let gi = PI - dir; while (gi > PI) gi -= 2 * PI; while (gi < -PI) gi += 2 * PI;
    for (let k = 0; k < 6; k++) { const u = (k + .5) / 6, a0 = lerp(o[0] - 3, m[0], u), b0 = lerp(o[1], m[1], u), l = (13 + u * 4) * k0 * E, h = PI - gi * .12 * u, bx = a0 + cos(h) * l, by = b0 + sin(h) * l + 2; D.tira([[a0, b0, 2.9], [lerp(a0, bx, .75), lerp(b0, by, .75), 2.5], [bx, by, 1.2]], pu); D.tira([[a0, b0, 2.4], [lerp(a0, bx, .5), lerp(b0, by, .5), 2]], cb, { sinBorde: 1 }); }
    for (let k = 5; k >= 0; k--) { const u = k / 5, h = dir + gi * (u * .8 - .06), l = largo * 1.1 * (1 - u * .2), s = [lerp(f[0], m[0], u * .8), lerp(f[1], m[1], u * .8)], e = [s[0] + cos(h) * l, s[1] + sin(h) * l]; D.tira([[...s, 2.5], [lerp(s[0], e[0], .7), lerp(s[1], e[1], .7), 2], [...e, .9]], pu); }
    D.tira([[...o, 4.3], [...m, 3.2], [...f, 2.1]], col, { tex: !lej && C.texA ? C.texA : null });
  }, hom = r(...(C.hom || [5, -4]));
  D.adorno(() => { ala([hom[0] + 4, hom[1] - 1], q.ala * .94 + .05, C.lejos, .9, 1); C.cola(D, r, q); });
  const g0 = q.garra, [pc, , atr = 0] = C.pata; for (const s of [1, 0]) { const a = r(-3 + s * 6, 6), b = q.parado ? [a[0] + 1 + s, G - 1] : [a[0] - 4 - atr * (1 - g0) + g0 * 8, min(G - 1, a[1] + 3 + g0 * (atr ? 9 : 5) - (atr ? 3 * (1 - g0) : 0))], m = [(a[0] + b[0]) / 2 - 1, (a[1] + b[1]) / 2 - 1]; D.tira([[...a, 3.1], [lerp(a[0], m[0], .7), lerp(a[1], m[1], .7), 2.2]], C.calza || C.col); D.tira([[...m, 1.2], [...b, 1.1]], pc); for (const k of g0 > .2 ? [-1, 1, 3] : [0, 2]) { D.linea(b[0], b[1], b[0] + k + 1, b[1] + 1, pc); D.punto(b[0] + k + 1, min(G, b[1] + 2), INK); } if (C.pie) C.pie(D, m); }
  D.tira(C.cuerpo.map(([a, b, k]) => [...r(a, b), k]), C.col, { tex: C.tex ? (i, j, n) => C.tex(i - X, j - y, n) : null }); if (C.pecho) C.pecho(D, r, q);
  const pt = C.cab(D, r, q); D.adorno(() => { ala(hom, q.ala, C.col, 1, 0); if (q.suelta) for (const [a, b, e] of [[-22, -22, 1], [-12, -32, -1], [-30, -8, 1]]) { const v = q.suelta - 1, fx = X + a - e * v * 8, fy = y + b + v * 12, d = e * (4 - v * 6); D.tira([[fx - 4, fy + d, .5], [fx, fy, 1.6], [fx + 4, fy - d, .4]], C.col); } });
  return { mano: r(2, 9), ...pt };
}
const jefeAve = (atq, C) => ({ w: 124, h: 116, x: 60, y: 82, atq, anim: animAve(), dibuja: (D, q) => { D.piso = q.parado ? 81 : 0; return dibujaAve(D, q, C); } });

/* 14 · Tucán Pirata del Aire: pico enorme de colores, garganta blanca y antiparras celestes */
JEFE_ART[14] = jefeAve({ drop3: 'tira', aim: 'grito' }, {
  col: '#322a48', lejos: '#1f1a32', cob: '#443a62', env: .86, pata: ['#4aa8e8', 8], cuerpo: [[-13, 2, 5], [-2, 0, 9], [8, -2, 9]], hom: [2, -5],
  cola: (D, r, q) => { for (const k of [-1, 0, 1]) D.tira([[...r(-12, 1), 3], [...r(-27, 1 + k * 2.6 + q.cola), 2.4], [...r(-31, 1 + k * 3 + q.cola), 1.2]], '#322a48'); D.tira([[...r(-11, 6), 3], [...r(-18, 6), 2]], '#e8343a'); },
  pecho: (D, r) => D.ovalo(...r(11, 1), 6.4, 7, '#fff6e0', { sinBorde: 1, solo: 1 }),
  cab: (D, r, q) => {
    const H = r(15 + q.cab[0], -12 + q.cab[1]), h = giraEn(H[0], H[1], q.inc - q.cab[1] * .02), b = q.pico * 6; D.tira([[...r(9, -5), 7], [...H, 7.4]], '#322a48'); D.ovalo(...h(1, 5), 5.6, 4.4, '#fff6e0', { sinBorde: 1, solo: 1 });
    if (b > 1) { D.poli([h(6, 2), h(22, 4), h(20, 5 + b * .7), h(6, 5)], '#8a2436', { plano: 1, sinBorde: 1 }); if (q.lengua) lenguaJefe(D, h(16, 4 + b * .5), h(20, 9 + b)); }
    D.tira([[...h(6, 3 + b * .3), 2.6], [...h(17, 4 + b * .9), 2.2], [...h(24, 6 + b), 1]], '#e8641e'); D.tira([[...h(5, -1), 4.6], [...h(15, -2), 5], [...h(23, 0), 3.8], [...h(28, 4), 1.5]], '#ffb02a', { tex: (i, j, n) => { const u = (i - H[0]) * cos(q.inc) - (j - H[1]) * sin(q.inc); return u > 23 ? tonos('#2a2238')[n] : j < H[1] - 3 && u < 21 ? tonos('#ffe45a')[n] : null; } }); D.linea(...h(9, 1.5), ...h(24, 3), '#a84a14'); for (const k of [11, 15, 19]) D.linea(...h(k, -4), ...h(k, -2), '#e8641e');
    D.ovalo(...h(1, -1), 4.8, 4.4, '#4ac0f0', { sinBorde: 1 }); ojoJefe(D, ...h(1, -1), q.ojo); return { cabeza: h(0, -7), boca: h(26, 4) };
  }
});

/* 20 · Garza Real: cuello en S, copete negro y patas larguísimas */
JEFE_ART[20] = jefeAve({ drop3: 'tira', fan: 'grito' }, {
  col: '#9aa8c4', lejos: '#5c6884', cob: '#b4c0d8', punta: '#3e4660', env: 1, pata: ['#e8a03a', 17, 30], cuerpo: [[-12, 2, 4], [-2, 1, 7.4], [7, -1, 7]], hom: [2, -4], calza: '#d8deea',
  cola: (D, r, q) => { for (const k of [-1, 0, 1]) D.tira([[...r(-11, 2), 2.8], [...r(-21, 3 + k * 2 + q.cola), 1.6]], '#7c8aa8'); },
  pecho: (D, r, q) => { for (const k of [0, 3, 6]) D.tira([[...r(8 - k, 3), 1.6], [...r(7 - k, 11 + q.cola), .7]], '#dfe6f2', { sinBorde: 1 }); },
  cab: (D, r, q) => {
    const H = r(26 + q.cab[0] * 1.6, -20 + q.cab[1] * 1.8), h = giraEn(H[0], H[1], q.inc), b = q.pico * 4, c0 = r(9, -3), c1 = r(20 + q.cab[0], -4 + q.cab[1] * .5), c2 = [lerp(c1[0], H[0], .5) - 6, lerp(c1[1], H[1], .5) - 1];
    D.tira([[...c0, 5], [...c1, 3.8], [...c2, 3.2], [...H, 3.2]], '#e4eaf4', { tex: (i, j, n) => (i * 3 + j * 5) % 11 === 0 ? '#4a5270' : null }); D.adorno(() => { D.tira([[...h(-2, -3), 1.8], [...h(-9, -5 + q.cola), 1.4], [...h(-16, -2 + q.cola * 2), .7]], '#2c3048'); });
    if (q.lengua) lenguaJefe(D, h(9, 3 + b), h(13, 7 + b)); D.tira([[...h(3, 2 + b * .3), 1.5], [...h(17, 3 + b), .7]], '#d8842a'); D.tira([[...h(3, 0), 2.3], [...h(12, .5), 1.7], [...h(20, 2), .7]], '#ffbe3a'); D.ovalo(...h(0, 0), 5, 4.4, '#f0f4fa'); D.tira([[...h(3, -3.5), 1], [...h(-4, -3), 1.6]], '#2c3048', { sinBorde: 1 }); ojoJefe(D, ...h(1, 0), q.ojo); return { cabeza: h(-1, -5), boca: h(18, 2) };
  }
});

/* 46 · Halcón del Desierto: bigotera oscura, pecho moteado y cascabeles de cetrería */
JEFE_ART[46] = jefeAve({ aim: 'grito', drop3: 'tira' }, {
  col: '#8a5e3a', lejos: '#54361f', cob: '#a87a4e', punta: '#5e3e26', env: .98, pata: ['#ffc83a', 9], calza: '#ecd8b4', cuerpo: [[-14, 2, 4.4], [-3, 0, 8], [7, -2, 8.4]], hom: [3, -5], texA: (i, j, n) => (i * 3 + j * 5) % 9 === 0 ? '#c89a68' : null,
  cola: (D, r, q) => { for (const k of [-1.5, -.5, .5, 1.5]) D.tira([[...r(-13, 2), 2.6], [...r(-27, 3 + k * 2.6 + q.cola), 2.4]], '#8a5e3a', { tex: (i) => (i + 200 >> 1) % 3 === 0 ? '#ecd8b4' : null }); },
  pecho: (D, r) => { D.tira([[...r(-4, 5), 4], [...r(8, 1), 6]], '#f4e4c4', { sinBorde: 1, solo: 1, tex: (i, j) => (i * 3 + j * 7) % 13 < 2 ? '#8a5e3a' : null }); }, pie: (D, m) => D.adorno(() => { D.caja(m[0] - 1, m[1], 3, 1, '#c8303a'); D.punto(m[0] - 2, m[1] + 1, GOLD); D.punto(m[0] - 2, m[1] + 2, GOLD); }),
  cab: (D, r, q) => {
    const H = r(17 + q.cab[0], -10 + q.cab[1]), h = giraEn(H[0], H[1], q.inc), b = q.pico * 4; D.tira([[...r(8, -5), 7], [...H, 6.6]], '#8a5e3a'); D.ovalo(...h(1, 3), 5.4, 4, '#f4e4c4', { sinBorde: 1, solo: 1 });
    if (q.lengua) lenguaJefe(D, h(7, 3 + b), h(11, 7 + b)); D.tira([[...h(5, 3 + b * .4), 1.6], [...h(9, 4 + b), .9]], '#d89a2a'); D.tira([[...h(5, 0), 2.8], [...h(9, .5), 2.2], [...h(11, 4), .8]], '#ffc83a'); D.tira([[...h(10, 2), 1.1], [...h(11, 4.5), .7]], INK, { plano: 1, sinBorde: 1 }); D.punto(...h(6, -1), INK);
    D.tira([[...h(2, 1), 1.7], [...h(1, 6), 1.1]], '#4a2e1c', { sinBorde: 1 }); D.ovalo(...h(-1, -4), 6, 2.8, '#5e3e26', { sinBorde: 1, solo: 1 }); D.ovalo(...h(-2, 0), 4.6, 3.6, '#4a2e1c', { sinBorde: 1 }); ojoJefe(D, ...h(-2, -1), q.ojo); return { cabeza: h(-1, -7), boca: h(10, 2) };
  }
});

/* ---------- aves de a pie: rodilla hacia atrás, alitas y cabeza que picotea ---------- */
function animPie(gestos) {
  const A = animLibre('hopper', gestos), con = (n, f) => { const a = A[n]; A[n] = [a[0], a[1], a[2], u => ({ cab: [0, 0], ala: 0, ...a[3](u), ...f(u) })]; }, O = seno;
  con('quieto', u => ({ cab: [O(u) * .6, O(u * 2) * .5] })); con('camina', u => ({ cab: [O(u * 2) * 3, 0] })); con('golpe', u => ({ cab: [-5 + 4 * u, -2], ala: 1 - u, inc: .2 - .18 * u })); con('furia', u => ({ cab: [2, -2], ala: .7 + O(u) * .3 })); con('salto', u => ({ ala: .8 - 1.2 * u, inc: .15 - .3 * u })); con('mareo', u => ({ cab: [O(u) * 3, 3], sent: 1 })); con('derrota', u => ({ cab: [-3 + 6 * u, -3 + 8 * u], ala: 1 - 1.2 * u, sent: u }));
  for (const n of new Set(gestos)) { con('av_' + n, n === 'canta' ? u => ({ cab: [-3 * u, 4 * u], inc: -.1 * u, ala: .3 * u }) : n === 'pisa' ? u => ({ y: -6 * u, inc: .12 * u, ala: .5 * u, alza: u }) : u => ({ cab: [-7 * u, -3 * u], inc: .15 * u })); con('at_' + n, n === 'canta' ? u => ({ cab: [2, -7 + 3 * u], inc: .25 - .1 * u, ala: 1 - .5 * u, boca: 1 }) : n === 'pisa' ? u => ({ y: 3 - 3 * u, ala: -.3, cab: [2, 3 - 3 * u] }) : u => ({ cab: [8 - 5 * u, 4 - 3 * u], inc: -.12 * (1 - u), boca: 1 - u * .5 })); }
  return A;
}
function patasAve(D, q, r, G, alt, xs, col, g, calza) { xs.forEach((x, k) => { const a = r(x, 0), s = k ? 0 : .5; let dx = 1, dy = 0; if (q.paso != null) { const u = (q.paso + s) % 1; dx = u < .5 ? 7 - u * 28 : -7 + (u - .5) * 28; dy = u < .5 ? 0 : -sin((u - .5) * 2 * PI) * 7; } if (q.aire) { dx = k ? 6 : -4; dy = -5; } if (q.alza && k) { dx = 8 * q.alza; dy = -7 * q.alza; } const f = [a[0] + dx, G - 1 + dy], c = codo(a, f, alt * .56, alt * .56, 1); c[1] = min(c[1], G - 2); D.tira([[...a, g + 2], [...c, g]], calza); D.tira([[...c, g * .7], [f[0], f[1] - 1, g * .6]], col); D.tira([[f[0] - 3, f[1], 1], [f[0] + 5, f[1], 1.1]], col); D.punto(f[0] + 6, f[1], INK); D.punto(f[0] + 1, f[1] + 1, INK); }); }
/* 7 · Galo de Barcelos: gallo de cerámica pintada, con corazones y plumas de colores */
JEFE_ART[7] = { w: 104, h: 104, x: 50, y: 99, atq: { aim: 'pica', rain: 'canta' }, anim: animPie(['pica', 'canta']), dibuja(D, q) {
  D.piso = 98; const X = 50, G = 98, N = '#2e2748', y = G - 28 + q.y + (q.sent || 0) * 13, r = giraEn(X - 3, y, q.inc);
  D.adorno(() => { const c = ['#e8344a', '#ffc83a', '#3f8ae0', '#3fb87a', '#e8344a', '#8a5ad8']; c.forEach((k, i) => { const v = q.cola * (1 + i * .2), a = -13 - i * 3.4, b = -34 + i * 7 + v; D.tira([[...r(-9, -4), 3], [...r(a - 2, b + 2), 3.4], [...r(a - 10 - i * .6, b + 7), 2.6], [...r(a - 13, b + 16), 1]], k); D.punto(...r(a - 6, b + 4), '#fff'); }); });
  patasAve(D, q, r, G, 20, [-3, 6], '#ffc83a', 2, N); D.tira([[...r(-11, -3), 7.5], [...r(0, 0), 11.5], [...r(8, -5), 9.5]], N);
  const H = r(16 + q.cab[0], -28 + q.cab[1]), h = giraEn(H[0], H[1], q.inc * .6 + (q.gesto === 'canta' && q.a > 0 ? .5 : 0)), b = q.boca * 4; D.tira([[...r(8, -6), 8.4], [...r(13, -17), 6], [...H, 5.6]], N, { tex: (i, j, n) => j > H[1] + 7 && (i + j * 2) % 6 < 2 ? tonos('#ffc83a')[n] : null });
  for (const [a, c, k] of [[-5, 7, '#e8344a'], [4, 7, '#ffc83a'], [9, 3, '#e8344a'], [-12, 2, '#3f8ae0']]) { const e = r(a, c); D.caja(e[0] - 1, e[1] - 1, 3, 3, k); D.punto(...e, '#fff'); }
  D.adorno(() => { for (const [a, c, k] of [[-5, -5, 2.6], [-1, -8, 3], [3, -8, 2.8], [6, -5, 2.2]]) D.ovalo(...h(a, c), k, k + 1, '#f0303f'); }); if (b > 1) D.tira([[...h(5, 3 + b * .4), 1.5], [...h(11, 4 + b), .7]], '#d8842a'); if (q.lengua) lenguaJefe(D, h(8, 4 + b), h(11, 8 + b)); D.tira([[...h(4, 0), 2.8], [...h(9, 1), 1.9], [...h(13, 2.5), .7]], '#ffc83a'); D.adorno(() => { D.ovalo(...h(5, 7 + q.cola * .6), 2.5, 4, '#f0303f'); D.ovalo(...h(2, 7), 2, 3.4, '#d82434'); }); D.ovalo(...h(1, 0), 4, 3.6, '#f0e4d0', { sinBorde: 1 }); ojoJefe(D, ...h(1, 0), q.ojo);
  const w = giraEn(...r(1, -5), q.inc - q.ala * 1.3); D.adorno(() => { [['#3f8ae0', 6], ['#ffc83a', 3], ['#e8344a', 0]].forEach(([c, k]) => D.tira([[...w(0, k * .5), 4], [...w(-9, k), 4], [...w(-17, k - 1), 1.6]], c)); D.ovalo(...w(-3, 2), 5, 4.4, N, { sinBorde: 1 }); for (const [a, c] of [[-5, 1], [-2, 3], [-3, -1]]) D.punto(...w(a, c), '#fff'); });
  return { cabeza: h(1, -9), boca: h(12, 2), mano: r(8, 0) };
} };

/* 35 · Kiwi Veloz: plumas como pelo, pico largo y vincha de corredor */
JEFE_ART[35] = { w: 108, h: 84, x: 46, y: 79, atq: { wave: 'pisa', fan: 'pica' }, anim: animPie(['pisa', 'pica']), dibuja(D, q) {
  D.piso = 78; const G = 78, c = '#855c3c', y = G - 24 + q.y + (q.sent || 0) * 9, r = giraEn(44, y, q.inc), pel = (i, j, n) => (i * 2 + j) % 7 === 0 ? (n === 2 ? '#7a5434' : '#b48a5e') : (i * 2 + j) % 7 === 3 && n > 0 ? '#5c3e28' : null;
  patasAve(D, q, r, G, 17, [-4, 5], '#e8b070', 2.6, c); D.adorno(() => { for (let k = 0; k < 7; k++) { const e = r(-18 + k * .8, -6 + k * 3); D.tira([[...e, 1.8], [e[0] - 4 - q.cola, e[1] + 4, .6]], c); } }); D.ovalo(...r(-3, -1), 17.5, 14, c, { rot: -q.inc - .15, tex: pel }); for (let k = 0; k < 8; k++) { const e = r(-15 + k * 3.6, 11 - abs(k - 3.5) * .7); D.tira([[...e, 1.6], [e[0] - 2, e[1] + 4, .5]], c, { sinBorde: 1 }); }
  const H = r(18 + q.cab[0], -10 + q.cab[1]), h = giraEn(H[0], H[1], q.inc - (q.cab[1] > 2 ? .25 : 0)), b = q.boca * 4; D.tira([[...r(9, -5), 9], [...H, 7.6]], c, { tex: pel }); if (q.lengua) lenguaJefe(D, h(13, 5 + b), h(16, 10 + b)); if (b > 1) D.tira([[...h(6, 3 + b * .3), 1.6], [...h(17, 8 + b), .9]], '#d8b880'); D.tira([[...h(6, 1), 2.8], [...h(14, 4), 2], [...h(24, 10), 1.1]], '#f8e8c0'); D.punto(...h(22, 9), INK); for (const k of [-1, 1, 3]) D.linea(...h(5, 3 + k * .5), ...h(8, 5 + k), '#4a3020');
  D.tira([[...h(-7, -5), 1.5], [...h(6, -5), 1.5]], '#3f8ae0', { sinBorde: 1 }); D.linea(...h(-6, -5), ...h(6, -5), '#fff'); D.adorno(() => { D.tira([[...h(-7, -4), 1.6], [...h(-14, -5 + q.cola * 2), 1.4]], '#3f8ae0'); D.tira([[...h(-7, -4), 1.4], [...h(-12, 0 + q.cola * 2), 1.2]], '#3f8ae0'); for (const k of [-3, 0, 3]) D.linea(...h(k, -7), ...h(k - 2, -11), c); }); D.ovalo(...h(2, 1), 4.4, 3.6, '#c8a478', { sinBorde: 1 }); ojoJefe(D, ...h(2, 1), q.ojo); D.adorno(() => { const w = r(0, -2); D.tira([[...w, 3], [w[0] - 6, w[1] + 2 - q.ala * 7, 2.2]], '#9c7048', { tex: pel }); });
  return { cabeza: h(-1, -8), boca: h(22, 8), mano: r(6, 6) };
} };

/* 43 · Lechuza de Atenea: gira la cabeza cuando pregunta, parada en su capitel de mármol */
JEFE_ART[43] = { w: 116, h: 112, x: 56, y: 107, atq: { fan: 'alas', pillars: 'alas' }, anim: animLibre('quiz', ['alas'], { quieto: u => ({ cab: 0 }), pregunta: [8, 1.6, 1, (u, O) => ({ cab: O(u) * .42, y: O(u * 2) * .6, cola: O(u) })], golpe: u => ({ ala: 1 - u }), furia: (u, O) => ({ ala: .8 + O(u) * .2 }), salto: (u, O) => ({ ala: O(u * 2) }), derrota: u => ({ ala: .8 - 1.1 * u }) }), dibuja(D, q) {
  D.piso = 106; const X = 56, G = 106, y = G - 40 + q.y + q.cae * 3, r = giraEn(X, y, q.inc), a = q.ala ?? (q.a ? (q.a < 0 ? -q.a * .9 : 1.1 * q.a - .3) : 0), c = '#b08a5e', o = '#7a5836', cl = '#f4e2bc';
  D.adorno(() => { for (const k of [-1, 0, 1]) D.tira([[...r(k * 3, 14), 3], [...r(k * 4, 25), 2.4]], o); }); D.poli([[X - 22, G - 14], [X + 24, G - 14], [X + 21, G], [X - 19, G]], '#e8e2d4', { tex: (i, j, n) => j > G - 11 && (i - X + 60) % 6 === 0 ? '#b4ac9c' : null }); D.poli([[X - 26, G - 19], [X + 28, G - 19], [X + 28, G - 14], [X - 26, G - 14]], '#fffaf0'); for (const s of [-1, 1]) { D.ovalo(X + 1 + s * 23, G - 14, 4, 4, '#f4eee0'); D.punto(X + 1 + s * 23, G - 14, '#a89e8c'); }
  const ala = s => { const h = r(s * 13, -9), an = a > .05 ? .5 + a * 1.1 : 0; if (an) for (let k = 5; k >= 0; k--) { const t = an + .35 - k * .33, l = 26 - k * 2; D.tira([[...h, 4], [h[0] + s * cos(t) * l * .7, h[1] - sin(t) * l * .7, 3.2], [h[0] + s * cos(t) * l, h[1] - sin(t) * l, 1.4]], k & 1 ? o : '#96704a', { tex: (i, j) => (i * 2 + j * 3) % 13 < 2 ? cl : null }); } else D.tira([[...h, 5], [h[0] + s * 4, h[1] + 12, 5.4], [h[0] + s * 1, h[1] + 25, 2.4]], o, { tex: (i, j) => (j + 200) % 5 === 0 && (i & 1) ? cl : null }); };
  D.adorno(() => { ala(-1); ala(1); }); D.ovalo(...r(0, 2), 15, 19, c); D.ovalo(...r(1, 5), 10.5, 14, cl, { sinBorde: 1, solo: 1, tex: (i, j) => { const u = j - y + 40, v = i - X + 40 + ((u / 5 | 0) & 1) * 3; return u % 5 < 2 && v % 6 < 3 ? o : null; } }); for (const s of [-7, 6]) for (const k of [0, 3, 6]) D.tira([[X + s + k - 1, G - 20, 1.3], [X + s + k, G - 17, 1.1]], '#ffb02a');
  const H = r(1, -22), h = giraEn(H[0], H[1], q.inc + (q.cab || 0)); for (const s of [-1, 1]) D.poli([h(s * 6, -10), h(s * 17, -19), h(s * 15, -4)], c); D.ovalo(...H, 17, 13.5, c); for (const s of [-1, 1]) { D.ovalo(...h(s * 7.5, 1), 8, 8, cl, { sinBorde: 1, solo: 1 }); const e = h(s * 7.5, 1); if (q.ojo === 'abierto' || q.ojo === 'furia') { D.ovalo(...e, 5.4, 5.4, q.ojo === 'furia' ? '#ff6a3a' : '#ffc82a', { sinBorde: 1 }); D.ovalo(e[0] + 1, e[1], 2.6, 2.8, INK, { plano: 1, sinBorde: 1 }); D.caja(e[0], e[1] - 2, 2, 2, '#fff'); } else { D.ovalo(...e, 5.4, 5.4, '#e8cc94', { sinBorde: 1 }); ojoJefe(D, ...e, q.ojo); } D.tira([[...h(s * 14, -8), 1.5], [...h(s * 3, -3), 1.7]], '#4a3422', { sinBorde: 1 }); }
  if (q.boca > .3) D.poli([h(-2, 6), h(3, 6), h(1, 7 + q.boca * 5)], '#8a2436', { plano: 1, sinBorde: 1 }); D.poli([h(-3, 2), h(4, 2), h(.5, 9)], '#ffb02a'); D.adorno(() => { for (const s of [-1, 1]) for (let k = 0; k < 4; k++) D.tira([[...h(s * (5 + k * 3.4), -13 + k * 1.7), 1.7], [...h(s * (8 + k * 3.4), -16 + k * 1.7), .8]], '#5fb05a'); });
  return { cabeza: h(0, -13), boca: h(2, 8), mano: r(12, -6) };
} };

/* 25 · Pez Globo Gigante: se infla para atacar; las púas también son zona de golpe */
JEFE_ART[25] = { w: 112, h: 104, x: 54, y: 92, atq: { fan: 'infla', drop3: 'escupe' }, anim: animLibre('flyer', ['infla', 'escupe'], { quieto: (u, O) => ({ inf: O(u) * .06 }), furia: (u, O) => ({ inf: .28 + O(u) * .05 }), golpe: u => ({ inf: -.2 + .15 * u }), av_infla: u => ({ inf: .34 * u }), at_infla: u => ({ inf: .1 - .25 * (1 - u) }), av_escupe: u => ({ inf: -.12 * u, inc: .1 * u }), mareo: (u, O) => ({ inf: -.24, inc: O(u) * .15 + .1 }), derrota: u => ({ inf: .3 - .62 * u, inc: .5 * u }), rasante: () => ({ inf: -.1 }), sube: u => ({ inf: .15 * u }) }), dibuja(D, q) {
  D.piso = 91; const k = 1 + (q.inf || 0), R = 21 * k, X = 52, y = 91 - max(24, R * .94 + 7 + 18 * max(0, (q.inf || 0) + .1)) + q.y - q.cae * 3, r = giraEn(X, y, q.inc), c = '#f2c62e', b = q.boca * 4;
  D.adorno(() => { for (const s of [-1, 0, 1]) D.tira([[...r(-R + 2, 0), 3.4], [...r(-R - 9, s * 7 + q.cola * 3), 3.4], [...r(-R - 14, s * 10 + q.cola * 4), 1.4]], '#f08a2a'); D.tira([[...r(-6, -R + 1), 3.4], [...r(-13, -R - 7 + q.cola), 2.4]], '#f08a2a'); });
  for (let i = 0; i < 18; i++) { const a = i / 18 * 2 * PI + .17, s = r(cos(a) * (R - 1), sin(a) * (R * .94 - 1)), l = 6 + 9 * max(0, (q.inf || 0) + .1) * 2, e = r(cos(a) * (R + l), sin(a) * (R * .94 + l)), n = [-sin(a) * 2.4, cos(a) * 2.4]; if (abs(a) < .5 || a > 5.9 || abs(a - PI) < .3) continue; D.poli([[s[0] + n[0], s[1] + n[1]], [s[0] - n[0], s[1] - n[1]], e], '#fff0b0'); }
  D.ovalo(...r(0, 0), R, R * .94, c, { tex: (i, j, n) => { const u = i - X, v = j - y; return v > R * .28 ? tonos('#fff6d8')[n] : v < -R * .35 && (u * 3 + v * 5 + 400) % 17 < 3 ? '#a8761a' : null; } }); for (const [a, e] of [[-9, -7], [2, -13], [-12, 5], [-3, 11], [8, 13], [-14, -2]]) { const s = r(a * k, e * k); D.caja(s[0], s[1], 3, 1, e > 5 ? '#e0c890' : '#c8921e'); D.punto(s[0] + 1, s[1] - 1, '#fff0b0'); }
  const f = r(-5 * k, 5); D.adorno(() => { D.tira([[...f, 3.4], [f[0] - 7, f[1] - 2 + q.cola * 4, 3.4], [f[0] - 11, f[1] - 4 + q.cola * 6, 1.6]], '#f08a2a'); D.linea(f[0] - 2, f[1], f[0] - 9, f[1] - 3 + q.cola * 5, '#b85a14'); });
  const m = r(R - 1, 4); if (q.gesto === 'escupe' && q.a < 0) D.ovalo(m[0] - 3, m[1], 6, 5, c); D.ovalo(...m, 4.4, 3.6 + b * .5, '#ff8aa0'); D.ovalo(m[0] + 1, m[1], 2, .9 + b * .5, '#8a2436', { plano: 1, sinBorde: 1 }); if (q.lengua) D.caja(m[0] + 1, m[1] + 2, 3, 4, '#ff8a9a');
  const e = r(R * .42, -7 * k); D.ovalo(...e, 6.4, 6, '#fff', { sinBorde: 0 }); if (q.ojo === 'abierto' || q.ojo === 'furia') { D.ovalo(e[0] + 2, e[1], 3.4, 3.6, q.ojo === 'furia' ? '#ff4a3a' : '#3f8ae0', { sinBorde: 1 }); D.caja(e[0] + 2, e[1] - 1, 2, 3, INK); D.punto(e[0] + 1, e[1] - 2, '#fff'); D.tira([[e[0] - 6, e[1] - 6, 1.3], [e[0] + 6, e[1] - 3, 1.3]], '#8a5c10', { sinBorde: 1 }); } else ojoJefe(D, ...e, q.ojo);
  return { cabeza: r(2, -R), boca: [m[0] + 4, m[1]], mano: r(4, R * .8) };
} };

/* 44 · Máscara de Carnaval: veneciana, con plumas que se abren, cintas y antifaz dorado */
JEFE_ART[44] = { w: 120, h: 116, x: 58, y: 98, atq: { fan: 'plumas', boomer: 'cintas', drop3: 'plumas' }, anim: animLibre('flyer', ['plumas', 'cintas'], { quieto: () => ({ ab: .5 }), furia: (u, O) => ({ ab: 1 + O(u) * .15 }), av_plumas: u => ({ ab: .5 - .5 * u }), at_plumas: u => ({ ab: 1.3 - .5 * u }), av_cintas: u => ({ inc: .3 * u, cola: -2 * u }), at_cintas: u => ({ inc: -.25 + .25 * u, cola: 3 - 3 * u }), golpe: u => ({ ab: .1 + .4 * u }), mareo: (u, O) => ({ ab: -.1, inc: O(u) * .18 }), derrota: u => ({ ab: .6 - .8 * u, inc: .4 * u, parte: u }), picada: () => ({ ab: .1 }), rasante: () => ({ ab: .2, inc: -.2 }) }), dibuja(D, q) {
  D.piso = 97; const X = 58, y = 97 - 27 + q.y, r = giraEn(X, y, q.inc), ab = q.ab ?? .5, P = ['#8a3ad0', '#e8344a', '#2fb8d8', '#ffc83a', '#2fb8d8', '#e8344a', '#8a3ad0'];
  D.adorno(() => { P.forEach((c, i) => { const a = -PI / 2 + (i - 3) * (.14 + ab * .22), l = 24 + (3 - abs(i - 3)) * 3, e = [cos(a) * l, sin(a) * l - 15], m = [cos(a) * l * .55, sin(a) * l * .55 - 15]; D.tira([[...r(cos(a) * 3, -15), 2], [...r(...m), 4], [...r(...e), 3.4], [...r(cos(a) * (l + 4) + 2, sin(a) * (l + 4) - 14), 1.4]], c); D.linea(...r(cos(a) * 5, -16), ...r(...e), lt(c, .45)); D.ovalo(...r(e[0], e[1] + 1), 1.8, 2, GOLD, { sinBorde: 1 }); });
    for (const s of [-1, 1]) for (const k of [0, 1]) { const c = k ? '#e8344a' : '#8a3ad0', v = q.cola * 3; D.tira([[...r(s * 17, -3), 2], [...r(s * (22 + k * 2), 7 + v * s), 2.2], [...r(s * (19 + k * 5), 17 - v), 2], [...r(s * (24 + k * 3), 27 + k * 2 + v), 1]], c); } });
  D.poli([r(-19, -14), r(0, -19), r(19, -14), r(19, 0), r(12, 14), r(1, 25), r(-10, 14), r(-19, 0)], '#fff4dc'); D.tira([[...r(-13, 6), 3.4], [...r(1, 18), 5], [...r(14, 6), 3.4]], '#fff4dc', { sinBorde: 1, solo: 1 });
  D.poli([r(-19, -14), r(0, -19), r(19, -14), r(19, 0), r(9, 4), r(1, -3), r(-7, 4), r(-19, 0)], '#e8b02e', { sinBorde: 1, tex: (i, j, n) => (i * 2 + j * 3 + 400) % 15 < 2 ? '#fff0a8' : (i - j + 400) % 9 === 0 ? '#a8701a' : null }); D.linea(...r(-19, 0), ...r(-7, 4), '#8a5c14'); D.linea(...r(-7, 4), ...r(1, -3), '#8a5c14'); D.linea(...r(1, -3), ...r(9, 4), '#8a5c14'); D.linea(...r(9, 4), ...r(19, 0), '#8a5c14');
  for (const s of [-8.5, 10]) { D.ovalo(...r(s, -5), 6.4, 4.6, '#3a1c50', { plano: 1, sinBorde: 1 }); ojoJefe(D, ...r(s - .5, -5), q.ojo, '#ff5a7a', '#fff'); } D.ovalo(...r(1, -14), 3, 3.4, '#e8344a'); D.punto(...r(0, -15), '#fff'); D.tira([[...r(1, 0), 1.8], [...r(3, 6), 2.6]], '#f0dcb8', { sinBorde: 1 }); D.punto(...r(4, 8), '#b89a78');
  const b = q.boca * 4; if (b > 1) D.ovalo(...r(1, 13), 5, 1.4 + b * .6, '#6a1428', { plano: 1, sinBorde: 1 }); D.tira([[...r(-4, 12 - b * .3), 1.2], [...r(1, 11 - b * .3), 1.6], [...r(7, 12 - b * .3), 1.2]], '#e0243a', { sinBorde: 1 }); if (q.lengua) D.caja(...r(1, 14), 3, 4, '#ff8a9a'); for (const [a, e] of [[-11, 7], [13, 7]]) { const m = r(a, e); D.ovalo(...m, 2.4, 2, '#ff9ab0', { sinBorde: 1, plano: 1 }); } D.punto(...r(9, 8), INK); if (q.parte) { D.linea(...r(4, -18), ...r(-1, -8), INK); D.linea(...r(-1, -8), ...r(5, 2), INK); if (q.parte > .5) D.linea(...r(5, 2), ...r(0, 14), INK); }
  return { cabeza: r(0, -19), boca: r(4, 13), mano: r(0, 22) };
} };
