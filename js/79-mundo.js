'use strict';
/* ============ Mejoras por ciudad: herramientas compartidas y El Cairo ============ */
const MU = {
  // animales de los caminos: g = salta (gato), r = corre (rata), v = pasa rasante. o = opciones de mkQuad
  salta: (id, o, x = {}) => hz(id, { f: () => mkQuad({ L: 9, H: 5, leg: 3, neck: 1, head: 5, ...o }), b: 'hp', v: 26, bh: 15, per: .85, hb: [12, 9], k: 'flee', s: 1, ...x }),
  corre: (id, o, x = {}) => hz(id, { f: () => mkQuad({ L: 8, H: 4, leg: 2, head: 4, ...o }), b: 'wk', v: 44, hb: [11, 7], k: 'flee', s: 1, fps: 10, ...x }),
  rasa: (id, w, h, fn, x = {}) => hz(id, { f: () => [0, 1].map(k => S([w, 1], [h, 1], () => fn(k))), b: 'fl', v: 70, y: [7, 9], amp: 1, hb: [w - 4, 8], k: 'flee', s: 1, fps: 10, ...x }),
  gente: (id, p, fn, x = {}) => hz(id, { f: () => { const f = mkPerson(p); return [0, 1].map(k => S([18, 6], [28, 4], () => { g.drawImage(f[x.b === 'wk' ? 1 + k : 0], 0, -1); if (fn) fn(k); })); }, b: 'st', k: 0, s: 0, hb: [8, 20], fps: 2, ...x }),
  rueda: (id, r, col, x = {}) => hz(id, { f: () => [0, 1, 2, 3].map(q => S(2 * r + 1, 2 * r + 1, () => EB(0, 0, 2 * r + 1, 2 * r + 1, (i, j) => { let u = i - r, v = j - r; for (let n = 0; n < q; n++) [u, v] = [v, -u]; const c = col(u, v, u * u + v * v); return !c ? null : i + j > r * 2.9 ? dk(c, .25) : i + j < r * .9 ? lt(c, .3) : c; }))), b: 'rl', v: 28, k: 'launch', s: 1, ...x }),
  // suma obstáculos a la calle de una ciudad
  calle: (z0, o) => { const H0 = TH[z0].haz; for (const c in o) H0[c] = [...new Set([...(H0[c] || []), ...o[c]])]; },
  // cambia bichos y piezas del camino de una ciudad
  ruta: (z0, o) => { const s = ROOF_ST[TH[z0].roofs.st]; s.hz = { ...s.hz, ...o.hz }; s.pr = { ...s.pr, ...o.pr }; if (o.cajas) s.cajas = o.cajas; if (o.deco) s.deco = [...(s.deco || ['claraboya', 'antena', 'canos', 'huerta']), ...o.deco]; },
  // dibuja algo más en el fondo fijo de la ciudad
  fondo: (z0, fn) => { const f0 = TH[z0].far; TH[z0].far = (w, h, a, b, c) => { f0(w, h, a, b, c); fn(w, h - 6, a, b, c); }; },
  vivo: {}, // vivo[ciudad] = (x, by, n): animación sobre el fondo; x = borde izquierdo del fondo, by = su base, n = cuánto hay de noche (0 a 1)
  noche: () => dayPart() === 'noche' ? 1 : sky.live ? sky.night || 0 : 0,
  tr: (es, en, pt) => { I18N.en[es] = en; I18N.pt[es] = pt; },
  adorno: (id, w, h, fn) => { ROOF_PROPS[id] = () => ({ pl: [], cv: S(w, h, fn) }); },
  rebote: (id, fn) => { ROOF_PROPS[id] = () => ({ pl: [[1, 37, 14, 'b']], cv: S(38, 16, fn) }); },
  mirador: (id, fn) => { ROOF_PROPS[id] = () => ({ pl: [[3, 45, 22, 'c'], [1, 47, 45]], cv: S(48, 46, (w, h) => { fn(w, h); R(0, 1, 48, 1, T.edge || CREAM); }) }); }
};
{ const s0 = skyline280; skyline280 = function (cy, open) { const f = MU.vivo[z]; if (f && L_far && richArt() && !(roofMode && RS().noFar)) { const o = g.globalAlpha, q = [3, 20, 23].includes(z) ? emblemaVe() : 1; g.globalAlpha = o * q; /* antorcha, molinos y faro se van con su emblema */ if (q > .03 || z === 3) for (const x of z === 16 ? [-10] : lejosX()) { g.globalAlpha = o * q; f(x, GY + 4 + rd(cy * .2), MU.noche()); } /* acompaña a cada copia del fondo; la niebla de San Francisco no depende de él */ g.globalAlpha = o; } return s0(cy, open); }; }

/* ---------- El Cairo, fondo: las pirámides de Guiza detrás de las casas (más bajas) y el aire que ondula por el calor ---------- */
{
  const guiza = () => cache('guiza', () => draw(512, 110, (w, h) => {
    const pir = (x, r, top) => { // hiladas de piedra, con una cara al sol y otra en sombra
      const y0 = h - top, L1 = '#f0b868', L2 = '#dc9c50', D1 = '#b87240', D2 = '#a4603a';
      for (let j = 0; j < top; j++) { const y = y0 + j, half = r * j / top, m = x + half * .22, b = fl(j / 5) % 2; R(x - half, y, m - x + half, 1, j % 5 === 4 ? L2 : L1); R(m, y, x + half - m, 1, j % 5 === 4 ? D2 : D1); for (let q = x - half + b * 4 + 3; q < m - 1; q += 9) if (j % 5 !== 4) P(q, y, L2); }
      R(x - 1, y0, 2, 2, '#fff0c0');
    };
    for (let x = 0; x < w; x++) { const y = h - 26 - rd(5 * sin(x / w * PI * 4) + 3 * sin(x / w * PI * 10 + 1)); R(x, y, 1, h - y, '#e8a85c'); P(x, y, '#ffd890'); }
    pir(214, 50, 62); pir(120, 88, 96); pir(292, 34, 42); pir(330, 15, 21); pir(438, 58, 70);
    for (let x = 0; x < w; x++) { const y = h - 15 - rd(4 * sin(x / w * PI * 6 + 2)); R(x, y, 1, h - y, '#d08a4c'); P(x, y, '#f4b870'); }
    for (const [x, s] of [[20, 1], [31, 1], [44, 1], [368, -1], [380, -1]]) { const y = h - 25; EB(x, y, 8, 4, '#7a4630'); EB(x + 2, y - 2, 4, 4, '#7a4630'); R(x + 1, y + 3, 1, 4, '#7a4630'); R(x + 6, y + 3, 1, 4, '#7a4630'); L(x + (s > 0 ? 7 : 0), y + 1, x + (s > 0 ? 10 : -3), y - 3, '#7a4630'); R(x + (s > 0 ? 10 : -5), y - 4, 3, 1, '#7a4630'); } // camellos
  }));
  const sk0 = skyline280, dl0 = districtLine;
  skyline280 = function (cy, open) { if (z !== 2) return sk0(cy, open); if (open) return; const s = guiza(); for (let x = -(fl(viewX() * .1) % s.width); x < W; x += s.width) g.drawImage(s, x, GY - 112 + rd(cy * .27)); };
  districtLine = function (cy, open) {
    if (z !== 2) return dl0(cy, open); dl0(cy + 82, open); // las casas del fondo, más abajo
    const heat = 1 - MU.noche() * .85, y1 = GY + rd(cy * .3), cv = g.canvas; if (open || !richArt() || heat < .2) return;
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); // calor: corre cada fila del fondo un píxel hacia un lado u otro. De noche se calma
    for (let y = max(0, y1 - 92); y < min(cv.height, y1); y++) { const u = 1 - (y1 - y) / 92, dx = rd((sin(y * .3 - t * 4.5) * 1.1 + sin(y * .11 + t * 2.3) * .5) * min(1, u * 1.6) * heat); if (dx) g.drawImage(cv, 0, y, cv.width, 1, dx, y, cv.width, 1); }
    for (let i = 0; i < 4; i++) { const u = (t * .22 + i / 4) % 1, y = y1 - 10 - u * 66; g.globalAlpha = .16 * sin(u * PI) * heat; g.fillStyle = '#fff0c0'; for (let x = 0; x < cv.width; x += 4) g.fillRect(x, rd(y + sin(x * .09 + t * 2.4 + i * 2) * 2.5), 4, 2); }
    g.restore();
  };
}

/* ---------- El Cairo: el camino especial ahora es el interior de la pirámide ---------- */
{
  const B = '#927048', BD = '#5f452c', BL = '#c0a070', IK = '#2b1a18', AZ = '#2a7a9a', RJ = '#c8442a', { st13, st20, barra, flota, torre2, tabla } = RK, ed = () => T.edge || CREAM;
  const glifo = (x, y, i, c) => { R(x, y, 1, 1, c); [() => { EB(x, y, 6, 4, c); P(x + 2, y + 1, IK); R(x + 2, y + 4, 1, 3, c); }, () => { R(x + 2, y + 3, 1, 5, c); R(x, y + 3, 5, 1, c); EB(x + 1, y - 1, 3, 4, c); P(x + 2, y + 1, B); }, () => { for (let k = 0; k < 3; k++) L(x, y + k * 3, x + 6, y + k * 3, c); }, () => { PG([[x, y + 7], [x + 3, y], [x + 7, y + 7]], c); }, () => { EB(x, y + 2, 5, 4, c); R(x + 4, y, 2, 3, c); R(x + 1, y + 6, 1, 2, c); R(x + 3, y + 6, 1, 2, c); }][i % 5](); };
  st13('canope', (w, h) => { EB(1, 4, 11, 11, '#f0dcb0'); R(2, h - 3, 9, 3, '#d8b880'); R(3, 7, 7, 1, AZ); R(3, 10, 7, 1, RJ); EB(3, 0, 7, 6, '#3a3040'); P(3, 0, '#3a3040'); P(9, 0, '#3a3040'); P(5, 3, GOLD); P(8, 3, GOLD); R(3, 5, 7, 1, GOLD); }, 1);
  st20('cofreOro', (w, h) => { R(0, 5, 20, h - 5, '#8a4a28'); EB(0, 0, 20, 11, GOLD); R(0, 5, 20, 2, '#c8902a'); R(0, h - 1, 20, 1, '#5a2e18'); for (const x of [2, 16]) R(x, 5, 2, h - 5, '#c8902a'); R(9, 5, 3, 4, IK); for (const [x, y] of [[4, 2], [8, 0], [13, 1]]) EB(x, y, 4, 3, '#fff0a0'); P(11, 1, '#59d0ff'); P(6, 3, '#ff5a7a'); });
  barra('telarana', (w, h) => { for (const x of [1, 34]) { R(x, 0, 3, h, BD); R(x, 0, 1, h, B); R(x - 1, 0, 5, 2, BL); } for (const [y0, m] of [[2, 6], [4, 10], [7, 13]]) { L(4, y0, 19, m, '#f0f0ff'); L(19, m, 34, y0, '#f0f0ff'); } for (const x of [10, 19, 28]) L(x, 1, 19, 13, '#d0d0e8'); EB(17, 11, 5, 5, IK); P(18, 13, '#ff4a5a'); P(20, 13, '#ff4a5a'); });
  flota('ojoHorus', 14, 10, k => { EB(0, 1, 13, 7, '#fff4d8'); EB(4, 2, 5, 5, AZ); R(6, 3, 2, 2, IK); R(0, 0, 13, 1, GOLD); L(4, 7, 3, 9, GOLD); L(9, 7, 12, 9 - k, GOLD); });
  hz('escorpion', { f: () => [0, 1].map(k => S([15, 1], [10, 1], () => { const c = '#a84626'; EB(3, 5, 9, 5, c); L(4, 6, 1, 4, c, 2); L(1, 4, 2, 0, c, 2); P(4, 0, '#ffb03a'); L(11, 7, 14, 5 + k, c); R(13, 3 + k, 2, 2, c); for (let i = 0; i < 3; i++) P(5 + i * 2 + k, 9, c); R(5, 6, 5, 1, '#d8703a'); P(11, 6, GOLD); })), b: 'wk', v: 40, hb: [11, 7], k: 'flee', s: 1, fps: 10 });
  MU.salta('gatoMomia', { c: '#f0e4c8', legC: '#d8c8a0', tail: 'up', ear: 'up', head: 6, extra: (bx, by, hx, hy) => { for (let i = 1; i < 8; i += 3) L(bx + i, by, bx + i + 2, by + 4, '#b8a478'); R(hx + 1, hy + 3, 6, 1, '#b8a478'); R(hx + 4, hy + 1, 2, 2, '#7dff8a'); } });
  MU.rasa('murciTumba', 18, 9, k => { const c = '#5a3a6a'; EB(6, 2, 6, 6, c); P(7, 1, c); P(11, 1, c); P(8, 4, '#ffd23a'); P(10, 4, '#ffd23a'); for (const d of [-1, 1]) PG([[9 + d * 3, 4], [9 + d * 9, k ? 0 : 7], [9 + d * 6, k ? 6 : 9]], '#7a5a90'); });
  Object.assign(ROOF_PROPS, {
    sarcofago: () => ({ pl: [[0, 34, 28]], cv: S(34, 28, (w, h) => { R(0, 0, 34, 3, BL); R(0, 0, 34, 1, ed()); R(1, 3, 32, h - 3, BD); PG([[9, h], [9, 9], [12, 4], [22, 4], [25, 9], [25, h]], GOLD); EB(12, 4, 10, 10, '#2a5aa0'); EB(14, 6, 6, 7, '#e0a870'); P(15, 9, IK); P(18, 9, IK); R(16, 13, 2, 3, IK); for (let y = 16; y < h; y += 3) R(10, y, 14, 1, y % 2 ? AZ : RJ); L(12, 21, 17, 16, '#c8902a', 2); L(22, 21, 17, 16, '#c8902a', 2); for (const x of [2, 27]) glifo(x, 9, x === 2 ? 2 : 3, RJ); }) }),
    anubis: torre2((w, h) => { R(0, h - 22, 42, 22, B); R(0, h - 22, 2, 22, BL); R(39, h - 22, 3, 22, BD); for (let i = 0; i < 4; i++) glifo(5 + i * 9, h - 16, i + 1, i % 2 ? RJ : AZ); R(10, h - 45, 22, 21, BD); R(14, h - 38, 14, 14, IK); EB(16, h - 45, 9, 10, IK); R(24, h - 41, 6, 3, IK); PG([[16, h - 43], [17, h - 50], [20, h - 44]], IK); PG([[21, h - 44], [23, h - 50], [25, h - 43]], IK); P(23, h - 41, GOLD); R(14, h - 34, 14, 3, GOLD); R(14, h - 33, 14, 1, AZ); tabla(h, BL, BD); }),
    altarGato: () => ({ pl: [[1, 35, 27]], loft: 1, cv: S(36, 34, (w, h) => { R(4, 9, 28, h - 9, B); R(4, 9, 2, h - 9, BL); R(29, 9, 3, h - 9, BD); R(0, 6, 36, 3, BL); R(1, 6, 34, 1, ed()); R(2, h - 4, 32, 4, BD); EB(14, 14, 9, 14, IK); EB(15, 10, 8, 8, IK); P(15, 9, IK); P(22, 9, IK); P(17, 13, GOLD); P(20, 13, GOLD); R(15, 18, 7, 2, GOLD); for (const x of [7, 27]) { R(x, 20, 2, 8, '#fff4d8'); P(x, 18, '#ffb347'); P(x + 1, 19, '#ffe94d'); } }) }),
    dintel: () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { for (const x of [2, 47]) { R(x, 9, 9, h - 9, B); R(x, 9, 2, h - 9, BL); R(x + 7, 9, 2, h - 9, BD); for (let y = 14; y < h - 6; y += 9) glifo(x + 2, y, y + x, y % 2 ? RJ : AZ); } R(0, 0, 58, 10, B); R(0, 0, 58, 1, ed()); R(0, 1, 58, 2, BL); R(0, 9, 58, 1, BD); EB(25, 3, 8, 6, RJ); for (const d of [-1, 1]) for (let i = 0; i < 4; i++) R(29 + d * (5 + i * 4) - 1, 4 + (i >> 1), 4, 2, i % 2 ? AZ : GOLD); }) }),
    salidaTumba: () => RK.salida({ wall: B, line: BD, cap: BL, capS: BD, frame: GOLD, door: AZ, plain: 1 })
  });
  MU.rebote('sistro', () => { R(2, 1, 34, 4, '#2a5aa0'); for (let x = 3; x < 36; x += 6) R(x, 1, 3, 4, GOLD); R(1, 0, 36, 2, '#fff4d8'); EB(3, 4, 32, 9, RJ); R(6, 6, 26, 1, '#ff8a6a'); for (const x of [4, 31]) { R(x, 10, 3, 6, GOLD); R(x - 1, 14, 5, 2, '#c8902a'); } });
  MU.mirador('andamioTumba', (w, h) => { for (const x of [3, 23, 42]) { R(x, 1, 3, h - 1, '#8a5a30'); R(x, 1, 1, h - 1, '#b8844a'); } L(6, h - 3, 23, h - 21, '#6a4020'); L(26, h - 21, 42, h - 3, '#6a4020'); R(0, 1, 48, 3, '#a87038'); R(0, 3, 48, 1, '#6a4020'); for (const x of [3, 23, 42]) R(x - 1, 5, 5, 2, '#e8d8a8'); EB(12, h - 7, 8, 7, '#a8602a'); EB(30, h - 7, 8, 7, '#a8602a'); });
  MU.adorno('antorcha', 9, 26, (w, h) => { R(3, 10, 3, h - 10, '#6a4020'); R(1, 8, 7, 3, '#c8902a'); PG([[1, 8], [2, 3], [4, 0], [7, 4], [8, 8]], '#ff8a2a'); PG([[3, 8], [4, 3], [6, 8]], '#ffe94d'); R(1, h - 2, 7, 2, BD); });
  MU.adorno('vasijas', 26, 13, (w, h) => { for (const [x, y, c] of [[0, 3, '#a8502a'], [9, 0, '#d8a050'], [18, 4, '#3a7a8a']]) { EB(x, y + 2, 8, h - y - 2, c); R(x + 2, y, 4, 3, c); R(x, y + 5, 8, 1, CREAM); } });
  hz('escarabajoRueda', { f: () => mkBall({ r: 6, c: '#9a6a3a', k: 'rock' }), b: 'rl', v: 30, bh: 6, k: 'launch', s: 1 });
  roofCity(2, { p: .6, secs: 26, st: 'piramide', entry: 'pasillo', say: 'LA PIRÁMIDE ↓', h0: 40, back: '#1c1010', lit: ['#ffb84a'] }, {
    indoor: 1, noFar: 1, loft: 'murciTumba', pHigh: .3, pDeco: .55, hs: { flat: 1, min: 32, max: 58, steps: [8, 12, -8, -12, 0, 6, -6] }, pas: pasGen('PIRAMIDE', B, BL, RJ),
    hz: { chimenea: 'canope', aireTecho: 'cofreOro', vapor: 'cobra', cablePelado: 'telarana', basquet: 'escarabajoRueda', halconTecho: 'murcielago', dronTecho: 'ojoHorus', rata: 'escorpion', gatoCallejero: 'gatoMomia', vencejo: 'murciTumba', paloma: 'escarabajo' },
    pr: { caseta: 'sarcofago', tanque: 'anubis', cartel: 'dintel', palomar: 'altarGato', toldo: 'sistro', andamio: 'andamioTumba', salida: 'salidaTumba' },
    statics: ['chim', 'aire', 'vapor', 'cable', 'cajas'], cajas: ['anfora', 'canope', 'lingote'], deco: ['antorcha', 'vasijas', 'antorcha'], hh: seg => seg.h + 14,
    canvas(c) { const { w, hh, rb, ed: e } = c, k = rb.seed % 3; // bloques, friso de jeroglíficos y nichos
      R(0, 0, w, hh, B); for (let y = 28, j = 0; y < hh; y += 11, j++) { R(0, y, w, 1, BD); for (let x = (j % 2) * 13; x < w; x += 26) { R(x, y, 1, 11, BD); R(x + 1, y + 1, 24, 1, '#a88458'); } }
      R(0, 4, w, 3, AZ); R(0, 7, w, 1, GOLD); R(0, 8, w, 14, '#a88c5c'); R(0, 22, w, 1, GOLD); R(0, 23, w, 3, RJ); for (let x = 5, i = rb.seed; x < w - 8; x += 11, i++) glifo(x, 11, i * 7 % 11, [RJ, AZ, '#3a7a3a', IK][i % 4]);
      if (k) for (let x = 34; x < w - 24; x += 86) { if (k === 1) { EB(x, 30, 16, 14, IK); R(x, 36, 16, hh - 36, IK); EB(x + 4, 36, 8, 9, '#cfc4a6'); R(x + 3, 44, 10, hh, '#cfc4a6'); for (let y = 38; y < hh; y += 3) L(x + 3, y + 2, x + 12, y, '#8a7f66'); R(x + 5, 39, 2, 2, IK); R(x + 9, 39, 2, 2, IK); P(x + 6, 40, '#7dff8a'); P(x + 9, 40, '#7dff8a'); } else { R(x, 32, 22, hh - 32, IK); EB(x + 1, hh - 8, 20, 14, GOLD); for (let i = 0; i < 6; i++) P(x + 3 + i * 3, hh - 5 - i % 3, '#fff6b0'); } }
      R(0, 0, w, 2, e); R(0, 2, w, 2, BL); R(0, 0, 2, hh, BL); R(w - 3, 4, 3, hh, BD); },
    over(camX, cy) { const y = GY + 14 + cy; R(0, y, W, H - y, '#4e3826'); R(0, y, W, 2, '#7a5a3a'); for (let x = -(((fl(camX) % 34) + 34) % 34); x < W; x += 34) { EB(x, y - 2, 20, 6, '#5e4630'); R(x + 9, y + 9, 12, 1, '#38281c'); if ((x + fl(camX)) % 102 === 0) { EB(x + 16, y + 4, 7, 6, '#d8d0bc'); P(x + 18, y + 6, IK); P(x + 21, y + 6, IK); R(x + 24, y + 9, 6, 1, '#d8d0bc'); } }
      // penumbra con luz alrededor del gato: oscurece piedra y fondo, no los obstáculos
      g.drawImage(cache('penumbra' + W + 'x' + H, () => draw(W, H, () => { for (let yy = 0; yy < H; yy += 4) for (let xx = 0; xx < W; xx += 4) { const d = hypot((xx - CX) * .85, (yy - GY + 62) * 1.05), q = clamp(fl((d - 42) / 14), 0, 7); if (q) { g.fillStyle = 'rgba(8,4,16,' + q * .088 + ')'; g.fillRect(xx, yy, 4, 4); } } })), 0, 0);
      for (let i = 0; i < 7; i++) { const p = ((i * 67 - camX * .5) % (W + 60) + W + 60) % (W + 60) - 30, yy = GY - 96 - (i * 37) % 48 + cy; if (sin(t * .9 + i * 2.3) > -.2 && abs(p - CX) > 44 && sin(t * 5 + i * 9) > -.93) for (const d of [0, 5]) { R(p + d, yy, 2, 2, i % 3 ? '#ffd23a' : '#ff4a4a'); P(p + d + 1, yy, '#fff'); } } // ojos en la oscuridad
      for (let i = 0; i < 5; i++) { const p = ((i * 83 - camX * 1.1 + t * 7) % (W + 160) + W + 160) % (W + 160) - 110; EB(p, y - 9 - i % 2 * 4, 108, 14, '#a8d0b816'); } }, // niebla baja
    rope(w, hh, top, ha, hb) { return draw(w, hh, () => { R(0, 1, 3, top - ha, BD); R(w - 3, 1, 3, top - hb, BD); R(0, 0, w, 1, ed()); R(0, 1, w, 2, '#8a5a30'); for (let x = 5; x < w - 4; x += 6) { R(x, 1, 1, 3, '#5a3418'); if (x % 4 < 2) R(x + 1, 4, 1, 3, '#c8b078'); } }); },
    back: { cvH: 470, cvW: 768, par: .5, draw(c, lits, rng) { const D = '#2e1e1e', DD = '#1c1216';
      R(0, 0, 768, 470, D); for (let y = 0, j = 0; y < 470; y += 16, j++) { R(0, y, 768, 1, DD); for (let x = (j % 2) * 16; x < 768; x += 32) { R(x, y, 1, 16, DD); if (rng.chance(.3)) R(x + 1, y + 1, 31, 15, rng.chance(.5) ? '#362422' : '#271a1b'); } }
      for (let i = 0; i < 4; i++) { const x = i * 192 + 60; // mural pintado
        R(x, 270, 104, 84, '#80603c'); R(x, 270, 104, 3, AZ); R(x, 351, 104, 3, RJ); for (let q = 0; q < 9; q++) glifo(x + 5 + q * 11, 277, q * 3 + i, q % 2 ? RJ : '#2a5a7a'); EB(x + 42, 290, 20, 20, '#a83a22'); for (let a = 0; a < 7; a++) L(x + 52, 308, x + 52 + cos(.4 + a * .39) * 30, 310 + sin(.4 + a * .39) * 26, '#a87a3a');
        for (const [d, sk] of [[-1, '#8a4a28'], [1, '#3a2830']]) { const m = x + 52 + d * 34; R(m - 4, 322, 8, 16, '#b8a47c'); R(m - 5, 312, 10, 11, sk); EB(m - 4, 302, 8, 9, sk); R(m + (d > 0 ? -7 : 3), 306, 4, 2, sk); R(m - 4, 301, 8, 3, d > 0 ? AZ : GOLD); L(m, 314, m - d * 12, 310, sk, 2); R(m - 3, 338, 2, 13, sk); R(m + 2, 338, 2, 13, sk); } for (let q = 0; q < 3; q++) { let u = x + 12 + rng.i(0, 80), v = 272; for (let s = 0; s < 6; s++) { const n = u + rng.i(-7, 7); L(u, v, n, v + 9, DD); u = n; v += 9; } } } // grietas
      for (let x = 0; x < 768; x += 192) { R(x + 8, 60, 30, 410, '#6e4f30'); R(x + 8, 60, 5, 410, '#8f6c44'); R(x + 32, 60, 6, 410, '#4a3422'); PG([[x, 60], [x + 46, 60], [x + 38, 90], [x + 8, 90]], '#3a8a7a'); for (let q = 0; q < 5; q++) L(x + 6 + q * 9, 62, x + 12 + q * 5, 88, '#ffd24a'); for (const y of [100, 250, 372]) { R(x + 8, y, 30, 4, RJ); R(x + 8, y + 5, 30, 4, AZ); R(x + 8, y + 10, 30, 2, GOLD); } for (let y = 122; y < 240; y += 14) glifo(x + 19, y, y / 14 | 0, '#3a2418'); for (let y = 270; y < 366; y += 14) glifo(x + 19, y, (y / 14 | 0) + 2, '#3a2418'); }
      for (const x of [250, 634]) PG([[x, 0], [x + 26, 0], [x - 40, 470], [x - 110, 470]], '#b8d8c010'); },
    motion(x, by) { for (let i = 0; i < 4; i++) for (const d of [46, 176]) { const px = x + i * 192 + d, py = by + 330; if (px < -20 || px > W + 20) continue; const f = sin(t * 9 + i * 3 + d) * 1.5; EB(px - 14, py - 20, 30, 30, '#ff9a3a18'); EB(px - 8, py - 14, 18, 18, '#ffb84a26'); R(px, py, 3, 10, '#5a3418'); R(px - 1, py - 1, 5, 2, '#c8902a'); PG([[px - 1, py - 1], [px + f, py - 9 - abs(f)], [px + 4, py - 1]], '#ff8a2a'); PG([[px, py - 1], [px + 1, py - 6], [px + 3, py - 1]], '#ffe94d'); } } } // antorchas
  });
  MU.tr('LA PIRÁMIDE ↓', 'THE PYRAMID ↓', 'A PIRÂMIDE ↓'); MU.tr('LA PIRÁMIDE', 'THE PYRAMID', 'A PIRÂMIDE');
  MU.gente('lamparero', { dress: '#f4ecd8', top: '#f4ecd8', skin: SKINS[2], hair: IK, hat: ['fez', RJ], stache: 1 }, k => { R(12, 11, 5, 1, SKINS[2]); L(16, 11, 16, 14, GOLD); EB(13, 14, 7, 7, k ? '#ffd24a' : '#ff9a4a'); R(14, 13, 5, 1, '#c8902a'); R(15, 21, 3, 1, '#c8902a'); });
  MU.calle(2, { low: ['lamparero'], move: ['gatoCallejero'], air: ['halcon'] });
}
