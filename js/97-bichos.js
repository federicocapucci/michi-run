'use strict';
/* ============ Enemigos y personajes con un poco más de cariño ============
   Un punto medio entre lo que había (siluetas planas) y el michi: mismas medidas, mismo contorno, pero con volumen, ojos con brillo, patas con articulación y plumas.
   1) moldes nuevos para cuadrúpedos, aves y personas (40-things.js); 2) un sombreado suave para todos los demás; 3) algunos muy vistos, a mano. */

/* ---- cuadrúpedos: los puntos bx, by, hx, hy son los mismos de antes, porque muchos bichos dibujan cosas encima ----
   Devuelve 6 cuadros: 0 a 3 el paso (las patas van en diagonal, como en un trote de verdad), 4 el salto estirado y 5 agachado.
   TALLA -1 o 1 dibuja al mismo animal más chico o más grande (97-ataques): cambian las medidas, no la escala. */
let TALLA = 0;
mkQuad = function (o) {
  const q0 = TALLA, ch = q0 < 0, gr = q0 > 0, gd = (o.L || 14) > 12 && (o.leg ?? 5) > 4 ? 2 : 1, L0 = (o.L || 14) + (ch ? -2 * gd : gr ? 3 : 0), Hh = max(3, (o.H || 7) + (ch ? -gd : q0)), leg = max(1, (o.leg ?? 5) + (ch ? -gd : q0)), // gd: a los grandes la cría les sale bastante más chica
    neck = o.neck ? max(1, o.neck + (ch && o.neck > 2 ? -1 : gr && o.neck > 2 ? 1 : 0)) : 0, hd = (o.head || 5) + (gr && o.head > 4 ? 1 : ch && gd > 1 ? -1 : 0), horn = o.horn || 0;
  const c = ch ? lt(o.c, .12) : gr ? dk(o.c, .1) : o.c, cl = lt(c, .22), cd = dk(c, .16), cdd = dk(c, .32);
  const w = L0 + hd + 9 + (o.snout || 0), h = Hh + leg + neck + fl(hd / 2) + 4 + horn + (o.hump || 0), A = leg > 5 ? 3 : leg > 2 ? 2 : 1, alto = leg > 3;
  const fr = k => S(w, h, () => {
    const paso = k < 4, sube = alto && (k === 1 || k === 3) ? 1 : k === 5 && leg > 2 ? -1 : 0; // el lomo sube al juntar las patas y baja al agacharse
    const bx = 5, by = h - leg - Hh - sube, lc = o.legC || cd, lej = dk(lc, .26), pez = dk(o.legC || c, .5);
    // pata: cadera x, de atrás o de adelante, fase del paso. El muslo es del color del cuerpo; la de atrás dobla el corvejón hacia atrás y la de adelante, la rodilla hacia adelante
    const pata = (x, atras, fase, col, pie, muslo) => {
      let dx, up; if (paso) { const n = (k + fase) % 4; dx = [A, 0, -A, 0][n]; up = n === 3 ? (leg > 4 ? 2 : 1) : 0; } else if (k === 4) { dx = atras ? -A - 1 : A + 1; up = max(1, fl(leg * .35)); } else { dx = atras ? -1 : 1; up = 0; }
      const y0 = h - leg - 1 - sube, n = h - up - y0; if (n < 1) return;
      const dob = leg > 4 ? (atras ? -1 : up ? 1 : 0) : 0;
      for (let j = 0; j < n; j++) { const u = n > 1 ? j / (n - 1) : 1, xx = x + rd(dx * u + dob * sin(u * PI)), m = alto && u < .4; R(xx - (m && atras ? 1 : 0), y0 + j, m ? 3 : 2, 1, m ? muslo : col); if (alto && j > 1 && u > .4 && u < .6) P(xx + 1, y0 + j, dk(col, .16)); }
      if (leg > 3) R(x + dx, h - up - 1, up ? 2 : 2 + (atras ? 0 : 1) * (leg > 5 ? 1 : 0), 1, pie);
    };
    const mz = dk(c, .24), cola = [0, 1, 0, -1, -2, 1][k];
    pata(bx + 4, 1, 0, lej, dk(pez, .2), mz); pata(bx + L0 - 5, 0, 2, lej, dk(pez, .2), mz);
    if (o.tail === 'long') { TL([[bx + 1, by + 2], [bx - 2, by + 5 + cola]], cd, 2); R(bx - 3, by + 5 + cola, 2, 2, cdd); }
    else if (o.tail === 'bush') { const tc = o.tailC || o.c2 || c, y = by - 3 + max(-1, cola); EB(bx - 5, y, 7, 7, tc); EB(bx - 4, y, 4, 3, lt(tc, .3)); }
    else if (o.tail === 'short') { R(bx - 1, by + 1, 2, 2, c); P(bx - 1, by + 1, cl); }
    else if (o.tail === 'up') { const m = k === 4 ? 0 : cola; TL([[bx + 1, by + 2], [bx - 1 - (k === 4 ? 2 : 0), by - 3 + (k === 4 ? 2 : m)]], c, 2); P(bx - 1 - (k === 4 ? 2 : 0), by - 3 + (k === 4 ? 2 : m), cl); }
    if (o.hump) { EB(bx + fl(L0 / 2) - 4, by - o.hump + 1, 8, o.hump + 3, c); R(bx + fl(L0 / 2) - 2, by - o.hump + 1, 3, 1, cl); }
    if (o.cruz) EB(bx + L0 - 10, by - 2, 9, 7, c); // la cruz alta del alce
    EB(bx, by, L0, Hh, c); if (Hh > 4) { EB(bx + 1, by + ce(Hh * .55), L0 - 2, fl(Hh * .45), cd); EB(bx + 1, by, L0 - 3, ce(Hh * .5), c); R(bx + 3, by, max(1, L0 - 7), 1, cl); R(bx + 2, by + 1, 2, 1, cl); } // lomo claro y panza en sombra
    if (o.cruz) R(bx + L0 - 8, by - 2, 4, 1, cl);
    if (Hh > 5 && alto) { EB(bx, by + 1, 6, Hh, c); EB(bx + L0 - 6, by + 1, 6, Hh, c); R(bx + 5, by + fl(Hh / 2), 1, 2, cd); } // anca y pecho
    if (o.belly) { EB(bx + 2, by + fl(Hh * .55), L0 - 4, ce(Hh * .45), o.c2); R(bx + 3, by + Hh - 1, L0 - 6, 1, dk(o.c2, .14)); }
    if (o.spots) for (let i = 0; i < L0 - 2; i += 3) { const y = by + 1 + (i * 5) % max(1, Hh - 2); P(bx + 1 + i, y, o.c2); if (Hh > 6 && i % 2) P(bx + 2 + i, y, o.c2); }
    if (o.stripes) for (let i = 2; i < L0 - 2; i += 3) R(bx + i, by + (i % 2), 1, Hh - 3, o.c2);
    if (o.pack) { const x = bx + fl(L0 / 2) - 4; R(x, by - 2, 8, 6, o.pack); R(x, by - 2, 8, 1, lt(o.pack, .35)); R(x, by + 3, 8, 1, dk(o.pack, .3)); R(x + 3, by - 2, 1, 6, dk(o.pack, .3)); P(x + 1, by, GOLD); P(x + 6, by, GOLD); for (let q = 0; q < 8; q += 2) P(x + q, by + 4, GOLD); }
    pata(bx + 1, 1, 2, lc, pez, cd); pata(bx + L0 - 3, 0, 0, lc, pez, cd);
    const hx = bx + L0 - 2, hy = by - neck - fl(hd / 2) + (neck > 1 ? sube : 0) + (k === 5 ? 1 : 0), hc = (o.headC && o.headC !== o.c ? o.headC : c), hl = lt(hc, .22); // con cuello, la cabeza queda quieta mientras el lomo sube
    if (neck) { PG([[bx + L0 - 5, by + 2], [hx, hy + hd - 1], [hx + 3, hy + hd - 1], [bx + L0, by + 4]], c); if (neck > 1) L(hx + 2, hy + hd, bx + L0 - 1, by + 3, cd); }
    if (o.barba) R(hx + 2, hy + hd, 2, 3, cdd);
    if (o.antler) asta(hx + 5, hy, dk(o.hornC || '#e9dcc0', .22), o.antler, 1);
    if (o.ear === 'long' || o.ear === 'up') { const n = o.ear === 'long' ? 4 : 2; R(hx + 3, hy - n + 1, 1, n, dk(hc, .22)); }
    EB(hx, hy, hd + 2, hd, hc); if (hd > 3) { R(hx + 1, hy, hd - 1, 1, hl); R(hx + 1, hy + hd - 1, hd - 1, 1, dk(hc, .16)); }
    if (o.hocico) { EB(hx + hd - 2, hy + 2, o.snout + 3, hd - 1, o.snoutC); R(hx + hd - 1, hy + 2, o.snout, 1, lt(o.snoutC, .25)); } // hocico largo y caído
    else if (o.snout) { const sc = o.snoutC || o.c2 || c, sh = max(2, fl(hd / 2)), sy = hy + fl(hd / 2) - 1; R(hx + hd, sy, o.snout, sh, sc); R(hx + hd, sy, o.snout, 1, lt(sc, .3)); if (sh > 1) P(hx + hd + 1, sy + sh - 1, dk(sc, .35)); }
    const ox = hx + hd - (o.hocico ? 3 : 1); if (hd > 4) { R(ox, hy + 1, 1, 2, INK); P(ox - 1, hy + 1, '#fff'); if (!o.snout) P(hx + hd - 1, hy + hd - 2, '#f0909c'); } else P(ox, hy + 1, INK); P(hx + hd + (o.hocico ? 0 : 1) + (o.snout || 0), hy + fl(hd / 2) + (o.hocico ? 1 : 0), o.nose || INK);
    if (o.ear === 'up') { R(hx + 1, hy - 2, 2, 3, hc); P(hx + 2, hy - 1, '#f0a0a8'); }
    else if (o.ear === 'long') { R(hx + 1, hy - 4, 2, 5, hc); R(hx + 2, hy - 3, 1, 3, '#e8b0a8'); P(hx + 1, hy - 4, hl); }
    else if (o.ear === 'flop') { const e = o.earC || o.c2 || dk(c, .25), m = k === 4 ? -1 : 0; R(hx + m, hy + 1 + m, 2, 4, e); P(hx + m, hy + 1 + m, lt(e, .3)); }
    else if (o.ear === 'round') { const e = o.earC || o.c2 || c; EB(hx, hy - 2, 4, 4, e); P(hx + 1, hy - 1, dk(e, .22)); }
    else if (o.ear === 'lado') { R(hx - 2, hy + 1, 3, 2, cd); P(hx - 2, hy + 1, cl); }
    if (o.antler) asta(hx + 1, hy, o.hornC || '#e9dcc0', o.antler, 0);
    else if (horn) { const q = o.hornC || '#e9dcc0'; R(hx + 2, hy - horn, 1, horn, q); R(hx + 4, hy - horn + 1, 1, horn - 1, dk(q, .18)); }
    if (o.mask) { R(hx + hd - 2, hy + 1, 3, 2, o.mask); P(hx + hd - 1, hy + 1, '#fff'); }
    if (o.extra) o.extra(bx, by, hx, hy, k, h);
  });
  return [0, 1, 2, 3, 4, 5].map(fr);
};
/* cornamenta: 'palma', la pala ancha del alce, o ramas de ciervo. lejos = la del otro lado, más corta */
function asta(x, y, c, tipo, lejos) {
  const l = lt(c, .3);
  if (tipo === 'palma') { if (lejos) { for (const [i, j, n] of [[0, 2, 2], [0, 3, 4], [0, 4, 5]]) R(x + i, y - j, n, 1, c); for (const i of [1, 3, 5]) P(x + i, y - 5, c); }
    else { for (const [i, j, n] of [[-1, 1, 2], [-2, 2, 4], [-5, 3, 7], [-6, 4, 8]]) R(x + i, y - j, n, 1, c); for (const i of [-6, -4, -2, 0]) R(x + i, y - 6, 1, 2, i > -6 ? c : l); R(x - 5, y - 4, 3, 1, l); P(x + 2, y - 3, c); }
  } else { for (const [i, j] of [[0, 1], [0, 2], [-1, 3], [-1, 4], [-2, 5], [1, 3], [2, 4], ...(lejos ? [] : [[-3, 3], [-2, 6], [0, 5]])]) P(x + i, y - j, j > 4 ? l : c); }
}

/* ---- aves ---- */
mkBird = function (o) {
  const L0 = o.L || 9, Hh = o.H || 6, leg = o.leg ?? 2, neck = o.neck || 0, beak = o.beak ?? 2, c = o.c, wc = o.wing || dk(c, .2), wl = lt(wc, .24), wd = dk(wc, .28), hc = o.headC || c, bc = o.beakC || '#f2a53a';
  const w = L0 + beak + 5, h = Hh + leg + neck + 8;
  const fr = k => S(w, h, () => {
    const bx = 3, by = h - leg - Hh, lc = o.legC || '#f08a3a', tc = o.tailC || wc;
    if (k < 2) { const a = bx + fl(L0 * .4) + (k ? 1 : -1), b = bx + fl(L0 * .4) + 2 + (k ? -1 : 1); R(a, h - leg, 1, leg, dk(lc, .2)); R(b, h - leg, 1, leg, lc); if (leg > 1) { P(a + 1, h - 1, dk(lc, .2)); P(b + 1, h - 1, lc); } } else R(bx + 2, by + Hh - 1, 2, 1, lc);
    R(bx - 3, by + 1, 4, 2, tc); P(bx - 3, by + 2, dk(tc, .3)); R(bx - 2, by + 1, 2, 1, lt(tc, .22));
    EB(bx, by, L0, Hh, c); R(bx + 2, by + Hh - 1, L0 - 4, 1, dk(c, .2)); if (o.belly) EB(bx + 1, by + fl(Hh / 2), L0 - 2, ce(Hh / 2), o.belly); else { R(bx + L0 - 4, by + fl(Hh / 2), 2, 2, lt(c, .25)); }
    if (k === 2) { PG([[bx + 1, by + 2], [bx + L0 - 2, by + 2], [bx + fl(L0 / 2) - 2, by - 6]], wc); L(bx + 2, by + 1, bx + fl(L0 / 2) - 2, by - 5, wl); L(bx + fl(L0 / 2), by + 1, bx + fl(L0 / 2) - 1, by - 3, wd); }
    else if (k === 3) { PG([[bx + 1, by + 2], [bx + L0 - 2, by + 2], [bx + fl(L0 / 2) - 1, by + Hh + 3]], wc); R(bx + 2, by + 2, L0 - 5, 1, wl); L(bx + fl(L0 / 2), by + 4, bx + fl(L0 / 2) - 1, by + Hh + 1, wd); }
    else { const a = L0 - 3, b = max(2, Hh - 2); EB(bx + 1, by + 1, a, b, wc); R(bx + 2, by + 1, a - 2, 1, wl); for (let i = 1; i < a - 2; i += 2) P(bx + 1 + i, by + b, wd); if (b > 3) R(bx + 1, by + b - 1, 2, 1, wd); } // ala plegada con plumas
    const hx = bx + L0 - 3 + (k === 1 ? 1 : 0), hy = by - neck - 2; /* cabecea al caminar */ if (neck) { R(hx + 1, hy + 3, 2, neck + 1, o.neckC || hc); P(hx + 2, hy + 4, lt(o.neckC || hc, .22)); } else R(hx + 1, hy + 4, 3, 1, lt(hc, .28));
    EB(hx, hy, 5, 5, hc); R(hx + 1, hy, 2, 1, lt(hc, .3)); P(hx + 3, hy + 1, o.eye || INK); if (!o.eye) P(hx + 2, hy + 1, '#fff'); R(hx + 5, hy + 2, beak, o.beakH || 1, bc); P(hx + 5, hy + 2, lt(bc, .35)); if (beak > 1) P(hx + 5, hy + 3, dk(bc, .3));
    if (o.crest) { R(hx + 1, hy - 2, 3, 2, o.crest); P(hx + 1, hy - 2, lt(o.crest, .35)); } if (o.wattle) P(hx + 4, hy + 4, o.wattle);
  });
  return { walk: [fr(0), fr(1)], fly: [fr(2), fr(3)] };
};

/* ---- personas: se dibuja encima del molde de antes, para no perder sombreros ni accesorios ---- */
{
  const persona0 = mkPerson;
  mkPerson = function (o) {
    const skin = o.skin || SKINS[0], top = o.top || '#e8455a', bot = o.bot || '#3a4a7a', hair = o.hair || '#4a3228', al = lt(hair, .3);
    return persona0(o).map((cv, k) => {
      const x = cv.getContext('2d'), n = cv.pt || 0, m = parseInt(top.slice(1), 16), p1 = (i, j, c) => { x.fillStyle = c; x.fillRect(i + 1, j + 1 + n, 1, 1); }, im = x.getImageData(0, 0, cv.width, cv.height).data, es = (i, j, c) => { const q = ((j + 1 + n) * cv.width + i + 1) * 4, v = parseInt(c.slice(1, 7), 16); return im[q + 3] && im[q] === v >> 16 && im[q + 1] === (v >> 8 & 255) && im[q + 2] === (v & 255); }, si = (i, j, c, d) => { if (es(i, j, c)) p1(i, j, d); }; void m;
      const bx = 5, by = 7; for (let j = 6; j < 17; j++) { si(bx + 6, by + j, top, dk(top, .18)); si(bx + 5, by + j, top, dk(top, .09)); si(bx, by + j, top, lt(top, .22)); si(bx - 1, by + j, top, dk(top, .12)); si(bx + 7, by + j, top, dk(top, .24)); } si(bx + 3, by + 6, top, skin); si(bx + 2, by + 6, top, lt(top, .4)); si(bx + 4, by + 6, top, lt(top, .4)); // cuello y pliegues
      for (let j = 14; j < 20; j++) for (let i = -1; i < 9; i++) { si(bx + i, by + j, bot, i > 3 ? dk(bot, .14) : bot); } for (let i = 0; i < 7; i++) si(bx + i, by + 14, top, dk(top, .3)); if (o.dress) for (let j = 11; j < 20; j++) { for (let i = 4; i < 10; i++) si(bx + i, by + j, o.dress, dk(o.dress, .13)); si(bx + 1, by + j, o.dress, lt(o.dress, .22)); si(bx + 3, by + j, o.dress, dk(o.dress, .08)); }
      if (o.apron) { for (let j = 8; j < 17; j++) si(bx + 5, by + j, o.apron, dk(o.apron, .14)); si(bx + 2, by + 13, o.apron, lt(o.apron, .3)); si(bx + 3, by + 13, o.apron, lt(o.apron, .3)); }
      si(bx + 2, by, hair, al); si(bx + 3, by, hair, al); si(bx + 1, by + 1, hair, al); si(bx, by + 4, hair, dk(hair, .2)); // brillo del pelo
      if (es(bx + 4, by + 3, INK)) { si(bx + 5, by + 4, skin, dk(skin, .14)); si(bx + 3, by + 5, skin, '#f08a8a'); si(bx + 5, by + 5, skin, '#b8505a'); si(bx + 4, by + 2, skin, dk(hair, .1)); si(bx + 6, by + 2, skin, dk(hair, .1)); } for (let j = 2; j < 7; j++) si(bx + 1, by + j, skin, lt(skin, .2)); return cv;
    });
  };
}

/* ---- sombreado suave para el resto: luz en el borde de arriba, sombra en el de abajo ---- */
{
  const PROPS = ['ax', 'ay', 'nw', 'nh', 'pt', 'top', 'top2', 'tx0', 'tx1'], hecho = new WeakMap(), kI = parseInt(INK.slice(1), 16), rI = kI >> 16, gI = kI >> 8 & 255, bI = kI & 255;
  const volumen = cv => {
    if (!cv || !cv.getContext || cv.wh) return cv; if (hecho.has(cv)) return hecho.get(cv); const w = cv.width, h = cv.height, src = cv.getContext('2d').getImageData(0, 0, w, h), p = src.data, op = (i, j) => i >= 0 && j >= 0 && i < w && j < h && p[(j * w + i) * 4 + 3] > 200, tinta = (i, j) => { const q = (j * w + i) * 4; return p[q] === rI && p[q + 1] === gI && p[q + 2] === bI; }, fuera = (i, j) => !op(i, j) || (tinta(i, j) && (!op(i, j - 1) || !op(i, j + 1) || !op(i - 1, j) || !op(i + 1, j)));
    let bor = 0, neg = 0; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (op(i, j) && (!op(i - 1, j) || !op(i + 1, j) || !op(i, j - 1) || !op(i, j + 1))) { bor++; if (tinta(i, j)) neg++; } if (!bor || neg / bor < .55) { hecho.set(cv, cv); return cv; } // vapor, luces y sogas quedan como están
    const out = mk(w, h), x = out.getContext('2d'), im = x.createImageData(w, h), d = im.data; d.set(p); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!op(i, j) || tinta(i, j)) continue; const a = fuera(i, j - 1), b = fuera(i, j + 1), c = fuera(i + 1, j); if (a && b) continue; let f = 0; if (a) f = .2; else if (b) f = -.17; else if (c) f = -.09; else if (fuera(i, j + 2)) f = -.07; if (!f) continue; const q = (j * w + i) * 4; for (let n = 0; n < 3; n++) d[q + n] = f > 0 ? p[q + n] + (255 - p[q + n]) * f : p[q + n] * (1 + f) + (n === 2 ? -f * 26 : 0); }
    x.putImageData(im, 0, 0); for (const n of PROPS) if (cv[n] !== undefined) out[n] = cv[n]; hecho.set(cv, out); return out;
  };

  /* ---- a mano: los que más se ven ---- */
  HZ.gatoDormido.f = () => [0, 1].map(k => S(14, 7 + k, (w, h) => { const c = '#f2a452', l = '#ffd08a', d = '#c8742c'; EB(0, 1, 13, h - 1, c); EB(2, 1, 8, 3, l); for (const x of [2, 5]) R(x, 1 + (x > 3 ? 0 : 1), 1, 3, d); R(1, h - 1, 9, 1, d); TL([[1, h - 2], [4, h - 1], [8, h - 1]], '#e08a3c', 2); R(8, h - 2, 2, 1, '#fff4dc'); EB(8, h - 6, 6, 5, c); R(9, h - 6, 3, 1, l); P(8, h - 7, c); P(9, h - 7, c); P(12, h - 7, c); P(12, h - 6, '#ffb0a8'); R(10, h - 4, 2, 1, INK); P(13, h - 4, '#ff8a9a'); P(12, h - 3, '#fff4dc'); }));
  { const b = HZ.burro; b.f = () => mkQuad({ L: 16, H: 8, leg: 6, neck: 3, head: 5, c: '#a4907e', c2: '#f0e2cc', ear: 'long', tail: 'long', snout: 3, snoutC: '#f0e2cc', pack: '#3f6cd0', belly: 1, extra: (bx, by, hx, hy) => { for (let i = 0; i < 4; i++) R(hx - 1 - i * .8, hy + i * 1.6, 2, 2, '#5a463c'); R(hx + 1, hy - 1, 2, 1, '#5a463c'); L(hx + 5, hy + 1, hx + 5, hy + 4, '#c8303e'); R(hx + 1, hy + 4, 5, 1, '#c8303e'); P(hx + 1, hy + 5, GOLD); EB(bx + 10, by - 5, 4, 4, '#ff7aa4'); EB(bx + 6, by - 5, 4, 4, '#ffd23a'); R(bx + 5, by - 3, 9, 1, '#4a9a4e'); } }); } // el burrito de Santorini lleva flores

  for (const id in HZ) { const d = HZ[id], f0 = d.f, y0 = d.fly; if (!f0 || d.b === 'boat') continue; d.f = () => { const r = f0(); return Array.isArray(r) ? r.map(volumen) : r; }; if (typeof y0 === 'function') d.fly = () => { const r = y0(); return Array.isArray(r) ? r.map(volumen) : r; }; }
}

/* Todo lo sólido que lastima lleva contorno: esto es lo que se había dibujado sin él (sogas con cosas colgadas, vallas y guirnaldas).
   Luces, cortinas de hielo y telarañas quedan sin contorno a propósito. */
for (const id of ['pulpo', 'ropa', 'bacalao', 'nazar', 'guirnalda', 'alfombraVentana', 'mototaxi', 'ramaEspinas', 'limbo', 'shimenawa', 'cordaVe', 'estandartes', 'guirnaldaTul', 'cintaObra', 'alfombrasColg', 'iceGate', 'banderinesParis', 'collarCuentas', 'regalizBarra', 'guirnaldaLuz', 'alabardas', 'lianaHueso'])
  if (HZ[id]) { const f0 = HZ[id].f; HZ[id].f = () => f0().map(s => outline(s)); }
/* Los chorros y lo demás que brota del piso y lastima también: sin borde negro parecían adorno (pedido de Fede). */
for (const id of ['chorro', 'vapor', 'baldosa', 'petardos', 'ola', 'petroleo', 'wok', 'lava', 'remolino', 'pocion', 'baldazo', 'chorroPlasma', 'chorroHielo', 'chorroChoco', 'manoTinta', 'vaporTaller', 'chispaMagica', 'chorroLava'])
  if (HZ[id]) { const f0 = HZ[id].f; HZ[id].f = () => f0().map(s => outline(s)); }
/* Todo lo que se mueve se dibuja mirando a la DERECHA y el juego lo espeja, porque avanza hacia el gato. Estos se habían dibujado al revés y andaban marcha atrás. */
for (const id of ['pteroBebe', 'luciernagon', 'compi', 'ciempies', 'pezGloboFiesta', 'ratonCuerda', 'abejaMiel', 'pajaroCuerda', 'dragoncito', 'cometita', 'cometaRas', 'paletaCohete', 'zorroNival', 'morena', 'liebreNieve', 'avionMadera', 'plumaVeloz', 'perroAzotea'])
  if (HZ[id]) { const f0 = HZ[id].f; HZ[id].f = () => f0().map(flipX); }
/* Tallin: el escudo suelto en el piso no se entendía (pedido de Fede). Ahora lo lleva un lobo caballero: el lobo es el animal nacional de Estonia. Mira a la izquierda, hacia el gato, porque está quieto. */
if (HZ.local47) {
  const CP = ['.........rr.........', '........rrrrr.......', '....g..hhhhrrr......', '....gg.hhhhhgrr.....', '....gwghhhhhgg......', '....ggggghhhgg......', '...gggykggghhH......', 'kkgggggggwwhhH......', 'kwwwwwwggwwwHH......', '.wkkkkwwwwwHH.......', '...wwwwwwwHH........', '.......hhhhH........', '.......hhhhHg.......', '.......hhhhHggg.....', '.......hhhhHH...gg..', '.......rrrrrr..ggG..', '.......rrrrrrgggG...', '.......rrrrrrggG....', '.......gg..gg.......', '.......gg..gg.......', '......bbb.bbb.......'];
  const ES = ['ooooooo', 'omWWmmo', 'omWWmmo', 'oWWWWWo', 'oWWWWWo', 'omWWmmo', '.omWWo.', '..oWo..', '...o...'], EP = ['.s.', '.s.', '.s.', '.s.', '.s.', '.s.', '.s.', '.s.', 'ooo', '.b.', '.g.'];
  const co = { r: '#e0364a', g: '#767c90', G: '#5a5f72', y: '#ffd23a', w: '#f0e8e0', k: INK, h: '#d4d7e4', H: '#9ba0b4', b: '#6a4a34', o: '#f2c23c', m: '#a52e54', W: '#fff', s: '#f2f4fc' }, pinta = (F, x0, y0) => F.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (co[r[x]]) P(x0 + x, y0 + y, co[r[x]]); });
  Object.assign(HZ.local47, { f: () => [0, 1].map(k => S(20, 21, () => { pinta(EP, 14, 3 - k); pinta(CP, 0, 0); pinta(ES, 0, 12 - k); })), k: 'flee', hb: [13, 16], fps: 3 });
}
