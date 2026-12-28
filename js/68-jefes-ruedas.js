'use strict';
/* ============ Jefes con ruedas ============
   Las ruedas giran, la carrocería se hamaca sobre ellas y la cara va adelante. Animaciones: animLibre (68-jefes-aves.js). */
function ojoGrande(D, x, y, r, e, iris = '#ffc82a') {
  D.ovalo(x, y, r, r * .95, e === 'cerrado' ? '#d8d0c0' : '#fff'); if (e !== 'abierto' && e !== 'furia') return ojoJefe(D, x, y, e);
  D.ovalo(x + r * .25, y + .3, r * .6, r * .62, e === 'furia' ? '#ff4a3a' : iris, { sinBorde: 1 }); D.caja(rd(x + r * .25), rd(y - 1), 2, 3, INK); D.punto(x, y - r * .4, '#fff'); D.tira([[x - r, y - r - .5, 1.1], [x + r, y - r * .45, 1.1]], INK, { plano: 1, sinBorde: 1 });
}
function ruedaJefe(D, x, y, r, a, llanta = '#dfe3ee', goma = '#332c40') { D.ovalo(x, y, r, r, goma); D.ovalo(x, y, r * .6, r * .6, llanta, { sinBorde: 1 }); for (let k = 0; k < 3; k++) { const g0 = a + k * PI / 3, c = cos(g0) * r * .5, s = sin(g0) * r * .5; D.linea(x - c, y - s, x + c, y + s, dk(llanta, .35)); } D.punto(x, y, INK); }
const giroR = q => (q.paso || 0) * PI / 3;
function humoJefe(D, x, y, q) { D.adorno(() => { const n = q.corre || q.cae ? 3 : q.a < 0 || q.g === 'carga' ? 2 : 1; for (let k = 0; k < n; k++) { const v = (q.u + k / n) % 1; D.ovalo(x - 3 - v * 12, y - v * (q.cae ? 12 : 5), 1.6 + v * 2.6, 1.5 + v * 2.3, q.cae ? '#8a8496' : '#e4e0ea', { plano: 1 }); } }); }
// choque, frenada y envión: cuánto se inclina la carrocería
const incAuto = q => q.inc * .6 - (q.g === 'carga' ? .07 * q.u : 0) + (q.corre ? .05 : 0) + (q.a < 0 ? -q.a * .13 : -q.a * .09);
const poliR = (D, r, p, c, o) => D.poli(p.map(([a, b]) => r(a, b)), c, o);

/* 8 · El 60: colectivo porteño, con filetes, pasajeros y chofer apurado */
JEFE_ART[8] = { letras: 1, w: 128, h: 78, x: 60, y: 73, atq: { roll: 'frena', bomb: 'bocina' }, anim: animLibre('charger', ['frena', 'bocina']), dibuja(D, q) {
  D.piso = 72; const X = 60, G = 72, r = giraEn(X, G - 9 + q.y * .7 + q.cae * 4, incAuto(q)), b = q.boca * 5, W1 = { sinBorde: 1 }; humoJefe(D, ...r(-47, 2), q);
  poliR(D, r, [[-46, -35], [-42, -40], [41, -40], [46, -35], [49, -15], [49, 2], [-46, 2]], '#e23c50'); poliR(D, r, [[-43, -44], [39, -44], [44, -38], [-46, -38]], '#fff4d8'); poliR(D, r, [[-46, -15], [49, -15], [49, -11], [-46, -11]], '#ffd84a', W1); poliR(D, r, [[-46, -11], [49, -11], [49, -1], [-46, -1]], '#2f66c8', W1);
  for (let k = 0; k < 5; k++) { const x = -42 + k * 14; poliR(D, r, [[x, -34], [x + 11, -34], [x + 11, -19], [x, -19]], '#bfe4fa'); if (k !== 2) { D.ovalo(...r(x + 6, -23), 3, 3.4, ['#e0a878', '#8a5a3c', '', '#f0c8a0', '#b07850'][k], W1); D.ovalo(...r(x + 6, -26), 3.2, 1.8, ['#3a2c34', '#1f1a28', '', '#c88a3a', '#5a3a2a'][k], W1); } D.linea(...r(x + 1, -32), ...r(x + 4, -32), '#fff'); }
  D.adorno(() => { for (const x of [-34, -6, 8, 24]) { const c = r(x, -6); if (x === -6) continue; D.linea(c[0] - 4, c[1] + 1, c[0], c[1] - 2, '#ffd84a'); D.linea(c[0], c[1] - 2, c[0] + 4, c[1] + 1, '#ffd84a'); D.punto(c[0], c[1] + 1, '#fff'); } });
  const n = r(-9, -9); ['###.###', '#...#.#', '###.#.#', '#.#.#.#', '###.###'].forEach((f, j) => [...f].forEach((c, i) => { if (c === '#') D.punto(n[0] + (D.izq ? 6 - i : i), n[1] + j, '#fff'); }));
  poliR(D, r, [[30, -35], [43, -35], [47, -16], [30, -16]], '#bfe4fa'); D.ovalo(...r(48, -8), 1.6, 1.8, '#fff0a0'); ojoGrande(D, ...r(33, -26), 4.6, q.ojo); ojoGrande(D, ...r(42, -26), 4.6, q.ojo);
  poliR(D, r, [[33, -9 - b * .2], [50, -9 - b * .2], [50, -3 + b * .5], [34, -3 + b * .5]], '#4a4458'); if (b > 1) poliR(D, r, [[35, -7], [49, -7], [49, -4 + b * .5], [36, -4 + b * .5]], '#8a2436', { plano: 1, sinBorde: 1 }); for (let k = 0; k < 4; k++) { const e = r(36 + k * 3.6, -8 - b * .2); D.caja(e[0], e[1], 2, 2, '#fff'); if (b > 1) { const f = r(37 + k * 3.4, -5 + b * .5); D.caja(f[0], f[1], 2, 2, '#fff'); } } poliR(D, r, [[-48, -1], [51, -1], [51, 3], [-48, 3]], '#c8ccda');
  D.adorno(() => D.tira([[...r(47, -33), 1], [...r(52, -30 + q.cola), 1.6]], '#4a4458')); for (const x of [-27, 27]) { const e = r(x, 0); D.ovalo(e[0], G - 9, 10, 9, '#2a2236', W1); ruedaJefe(D, X + x, G - 8, 7.6, giroR(q)); } return { cabeza: r(26, -44), boca: r(50, -5), mano: r(30, -44) };
} };

/* 23 · Almendrón Rugiente: techo blanco, aletas y mucho cromo */
JEFE_ART[23] = { w: 132, h: 70, x: 62, y: 65, atq: { bomb: 'escape', roll: 'frena' }, anim: animLibre('charger', ['escape', 'frena']), dibuja(D, q) {
  D.piso = 64; const X = 62, G = 64, r = giraEn(X, G - 8 + q.y * .7 + q.cae * 2 - max(0, incAuto(q)) * 42, incAuto(q)), b = q.boca * 4, W1 = { sinBorde: 1 }, c = '#22b4a8'; humoJefe(D, ...r(-49, 1), q);
  D.adorno(() => D.tira([[...r(-30, -18), .8], [...r(-36 - q.cola * 2, -38), .6]], '#c8ccda')); poliR(D, r, [[-23, -18], [-13, -34], [12, -34], [24, -17]], '#f8f2e2'); poliR(D, r, [[-18, -19], [-11, -30], [-2, -30], [-2, -19]], '#bfe4fa', W1); poliR(D, r, [[1, -30], [10, -30], [19, -18], [1, -18]], '#bfe4fa', W1); D.linea(...r(-14, -21), ...r(-9, -28), '#fff'); D.linea(...r(5, -21), ...r(9, -28), '#fff');
  poliR(D, r, [[-50, -28], [-38, -20], [-20, -19], [24, -19], [42, -18], [49, -14], [50, 0], [-49, 0], [-52, -10]], c); poliR(D, r, [[-50, -11], [30, -11], [38, -8], [30, -6], [-50, -6]], '#f8f2e2', W1); D.linea(...r(-50, -11), ...r(30, -11), '#eef0f8'); D.linea(...r(-2, -18), ...r(-2, -2), '#137a74'); D.linea(...r(20, -18), ...r(18, -2), '#137a74'); D.caja(...r(-7, -14), 4, 1, '#eef0f8'); D.ovalo(...r(-50, -17), 2, 3.4, '#ff4a3a'); D.tira([[...r(24, -20), 1.3], [...r(44, -18.5), 1.3]], '#eef0f8');
  poliR(D, r, [[37, -7 - b * .3], [52, -7 - b * .3], [53, -1 + b * .4], [37, -1 + b * .4]], '#c8ccda'); if (b > 1) poliR(D, r, [[39, -5], [51, -5], [51, -2 + b * .4], [39, -2 + b * .4]], '#8a2436', { plano: 1, sinBorde: 1 }); for (let k = 0; k < 4; k++) { const e = r(39 + k * 3.4, -6 - b * .3); D.caja(e[0], e[1], 2, b > 1 ? 2 : 4, '#fff'); if (b > 1) { const f = r(40 + k * 3.2, -3 + b * .4); D.caja(f[0], f[1], 2, 2, '#fff'); } }
  poliR(D, r, [[-52, -2], [54, -2], [54, 2], [-52, 2]], '#dfe3ee'); ojoGrande(D, ...r(33, -16), 5.4, q.ojo); ojoGrande(D, ...r(45, -14), 5.4, q.ojo);
  for (const x of [-29, 27]) { D.ovalo(X + x, G - 8, 9.6, 8.6, '#1f3a48', W1); ruedaJefe(D, X + x, G - 7.4, 7.2, giroR(q), '#f4f0e4'); } return { cabeza: r(-1, -34), boca: r(52, -4), mano: r(-2, -34) };
} };

/* 42 · Rickshaw Loco: mototaxi de Mumbai, techo amarillo y guirnalda de caléndulas */
JEFE_ART[42] = { w: 108, h: 84, x: 50, y: 79, atq: { bomb: 'bocina', lob3: 'salta' }, anim: animLibre('charger', ['bocina', 'salta'], { av_salta: u => ({ y: 4 * u }), at_salta: u => ({ y: -7 + 7 * u, salta: 1 - u }) }), dibuja(D, q) {
  D.piso = 78; const X = 50, G = 78, j = q.salta ? 5 * q.salta : 0, r = giraEn(X, G - 8 - j + q.y * .7 + q.cae * 2, incAuto(q)), b = q.boca * 4, W1 = { sinBorde: 1 }; humoJefe(D, ...r(-32, 2), q);
  poliR(D, r, [[-27, -14], [-27, -42], [18, -42], [29, -16], [29, -12]], '#3a2f48'); poliR(D, r, [[-23, -17], [-23, -37], [-7, -37], [-7, -17]], '#bfe4fa'); poliR(D, r, [[-3, -14], [-3, -37], [13, -37], [22, -17], [22, -14]], '#8a7a98'); D.tira([[...r(1, -15), 3], [...r(1, -26), 2.4]], '#a84a2a'); D.tira([[...r(1, -14), 2.6], [...r(12, -14), 2.6]], '#c8603a'); D.linea(...r(19, -18), ...r(13, -24), '#d8dce8'); D.linea(...r(10, -25), ...r(16, -24), INK); D.linea(...r(-20, -20), ...r(-14, -34), '#fff');
  poliR(D, r, [[-31, -38], [-25, -51], [12, -51], [21, -38]], '#ffc62a'); poliR(D, r, [[-31, -40], [21, -40], [22, -37], [-31, -37]], '#d8921a', W1); poliR(D, r, [[-29, -16], [22, -16], [34, -20], [39, -10], [36, 1], [-29, 1]], '#3a2f48'); poliR(D, r, [[-29, -9], [30, -9], [30, -5], [-29, -5]], '#ffc62a', W1); for (let k = 0; k < 6; k++) { const e = r(-25 + k * 8, -13); D.punto(e[0], e[1], '#ff6a9a'); D.punto(e[0] - 1, e[1] + 1, '#4fd08a'); D.punto(e[0] + 1, e[1] + 1, '#4fd08a'); }
  D.adorno(() => { for (let k = 0; k < 8; k++) { const u = k / 7, e = r(-27 + u * 45, -36 + sin(u * PI * 3) ** 2 * 3 + q.cola * .6); D.ovalo(...e, 1.9, 1.9, k & 1 ? '#ff8a1e' : '#ffd84a'); } });
  D.poli([[X + 24, G - 14], [X + 40, G - 14], [X + 42, G - 7], [X + 22, G - 7]], '#ffc62a'); ojoGrande(D, ...r(27, -17), 5, q.ojo); ojoGrande(D, ...r(37, -16), 5, q.ojo); if (b > 1) D.ovalo(...r(34, -7), 5, 1.4 + b * .5, '#8a2436', { plano: 1 }); else D.linea(...r(30, -7), ...r(37, -8), '#fff'); if (b > 1) { D.caja(...r(31, -8 - b * .2), 2, 2, '#fff'); D.caja(...r(35, -8 - b * .2), 2, 2, '#fff'); }
  for (const x of [-19, 32]) ruedaJefe(D, X + x, G - 7 - j, 6.6, giroR(q)); return { cabeza: r(-6, -51), boca: r(39, -7), mano: r(-4, -50) };
} };

// moto compartida por la Vespa y el repartidor
function motoJefe(D, q, X, G, col, asiento) {
  const an = incAuto(q) * (q.a < 0 ? .9 : 1.4), r0 = giraEn(X - 21, G - 7 + min(0, q.y * .7) + q.cae * 1.5, an), r = (a, b) => r0(a + 21, b) /* gira sobre la rueda de atrás */, rd0 = an > 0 ? r(22, 0) : [X + 22, G - 7], W1 = { sinBorde: 1 }; humoJefe(D, ...r(-32, 0), q); D.tira([[...r(-14, -1), 1.8], [...r(-31, 0), 2.4]], '#b8bccc');
  ruedaJefe(D, rd0[0], min(G - 7, rd0[1]), 7, giroR(q)); ruedaJefe(D, X - 21, G - 7, 7, giroR(q)); D.tira([[...r(21, -4), 1.6], [...r(17, -26), 2]], '#c8ccda'); D.tira([[...r(14, -9), 3.4], [...r(24, -12), 4], [...r(29, -7), 2.4]], col);
  poliR(D, r, [[6, -4], [7, -10], [12, -34], [18, -35], [19, -12], [16, -4]], col); D.tira([[...r(-8, -5), 2.6], [...r(12, -5), 2.6]], col); D.tira([[...r(-25, -12), 7.4], [...r(-16, -14), 9], [...r(-6, -10), 6]], col); D.tira([[...r(-27, -9), 1.4], [...r(-9, -7), 1.4]], lt(col, .5), W1); D.tira([[...r(-28, -23), 2.6], [...r(-14, -23), 3], [...r(-5, -21), 2.4]], asiento); return r;
}
/* 6 · Vespa Furiosa: el faro es la cara, con espejitos y pañuelo */
JEFE_ART[6] = { w: 104, h: 84, x: 48, y: 79, atq: { bomb: 'escape', boomer: 'sacude' }, anim: animLibre('charger', ['escape', 'sacude']), dibuja(D, q) {
  D.piso = 78; const r = motoJefe(D, q, 48, 78, '#6fd0b8', '#8a4a34'), H = r(18 + q.a * 3, -42 - q.a * (q.a < 0 ? 0 : 2)), h = giraEn(H[0], H[1], q.inc * .6 + (q.gesto === 'sacude' ? q.a * .3 : 0)), b = q.boca * 4;
  D.adorno(() => { D.tira([[...h(-6, 5), 2], [...h(-14 - q.cola, 6 - q.cola), 2.6], [...h(-20 - q.cola * 2, 3 + q.cola * 2), 1.4]], '#e8344a', { tex: (i, j) => (i + j + 200) % 5 === 0 ? '#fff' : null }); for (const s of [-1, 1]) { D.tira([[...h(s * 5, -5), .8], [...h(s * 9 - 1, -13), .8]], '#c8ccda'); D.ovalo(...h(s * 10 - 1, -15), 3.2, 2.6, '#c8ccda'); D.punto(...h(s * 10 - 2, -16), '#fff'); } }); D.tira([[...h(-9, 2), 1.6], [...h(-3, 0), 1.6]], INK); D.ovalo(...h(0, 0), 10, 9, '#6fd0b8'); D.ovalo(...h(2, 1), 8, 7.2, '#fff2c0');
  ojoJefe(D, ...h(-1, -1), q.ojo, '#ff9a2a'); ojoJefe(D, ...h(7, -1), q.ojo, '#ff9a2a'); if (b > 1) D.ovalo(...h(3, 5), 3.6, .8 + b * .5, '#8a2436', { plano: 1, sinBorde: 1 }); else D.linea(...h(0, 5), ...h(6, 5), INK); if (q.lengua) D.caja(...h(3, 5), 3, 3, '#ff8a9a'); D.caja(...r(9, -22), 6, 3, '#fff'); return { cabeza: h(0, -9), boca: h(10, 3), mano: r(-22, -26) };
} };
/* 33 · Repartidor Turbo: casco con visor, mochila térmica y paquetes que vuelan */
JEFE_ART[33] = { w: 108, h: 96, x: 50, y: 91, atq: { boomer: 'tira', aim: 'tira' }, anim: animLibre('charger', ['tira']), dibuja(D, q) {
  D.piso = 90; const r = motoJefe(D, q, 50, 90, '#eceff6', '#3a3448'), V = '#2fb87a', W1 = { sinBorde: 1 }, c0 = r(-9, -25), h0 = r(-2 + q.a * 3 + (q.corre ? 5 : 0), -43), H = r(3 + q.a * 4 + (q.corre ? 7 : 0) + q.inc * 20, -55 + (q.corre ? 3 : 0) + q.cae * 4), h = giraEn(H[0], H[1], q.inc);
  poliR(D, r, [[-34, -46], [-14, -46], [-14, -27], [-34, -27]], V); poliR(D, r, [[-34, -46], [-14, -46], [-14, -42], [-34, -42]], '#5fe0a4', W1); D.adorno(() => { D.poli([r(-22, -40), r(-28, -34), r(-24, -34), r(-26, -29), r(-19, -36), r(-23, -36)], '#ffe23a', W1); });
  D.tira([[...r(-8, -23), 5], [...r(5, -18), 4.4], [...r(7, -8), 3.4]], '#3f4a78'); D.tira([[...r(6, -6), 2.6], [...r(12, -6), 2.4]], '#f4f0e8'); D.tira([[...c0, 6.6], [...h0, 7.2]], V); D.linea(...r(-13, -31), ...r(3, -33), '#eafff4'); D.tira([[...r(9, -37), 1.4], [...r(19, -39), 1.6]], INK);
  D.ovalo(...h(0, 0), 9.4, 9, '#3a3448'); D.tira([[...h(-6, -5), 1.4], [...h(4, -8), 1.4]], '#ff8a2a', W1); D.poli([h(-2, -4), h(9, -4), h(10, 1), h(7, 4), h(-2, 4)], '#8fe0f8', W1); D.linea(...h(0, -3), ...h(5, -3), '#fff'); ojoJefe(D, ...h(1, 0), q.ojo); ojoJefe(D, ...h(7, 0), q.ojo); if (q.lengua) D.caja(...h(3, 6), 3, 3, '#ff8a9a');
  const m = q.gesto === 'tira' ? (q.a < 0 ? r(lerp(16, -20, -q.a), lerp(-38, -56, -q.a)) : r(18 + q.a * 8, -46)) : q.d ? r(23, -42) : q.g === 'furia' ? r(25, -46 + q.tiembla * 3) : r(16, -38), e = [h0[0] + 1, h0[1] + 1], k = codo(e, m, 11, 12, 1); D.tira([[...e, 4.2], [...k, 3.6], [...m, 2.8]], V); D.ovalo(...m, 3, 3, '#3a3448'); if (q.gesto === 'tira' && q.a < 0) D.adorno(() => { D.poli([[m[0] - 5, m[1] - 9], [m[0] + 5, m[1] - 9], [m[0] + 5, m[1] - 1], [m[0] - 5, m[1] - 1]], '#d89a5a'); D.linea(m[0], m[1] - 9, m[0], m[1] - 2, '#f4d8a0'); });
  return { cabeza: h(0, -9), boca: r(24, -40), mano: m };
} };
