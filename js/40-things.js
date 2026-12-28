'use strict';
/* ============ Fábrica de sprites: aves, animales, pelotas, personas, vehículos y objetos ============
   Todos miran hacia la derecha; el motor los espeja cuando caminan hacia el jugador. */

/* ---- aves ---- o:{L,H,leg,neck,beak,c,wing,belly,beakC,legC,headC,crest,tailC,beakH} */
function mkBird(o) {
  const L = o.L || 9, Hh = o.H || 6, leg = o.leg ?? 2, neck = o.neck || 0, beak = o.beak ?? 2;
  const w = L + beak + 5, h = Hh + leg + neck + 8;
  const fr = k => S(w, h, () => {
    const bx = 3, by = h - leg - Hh, lc = o.legC || '#f08a3a';
    if (k < 2) { R(bx + fl(L * .4) + (k ? 1 : -1), h - leg, 1, leg, lc); R(bx + fl(L * .4) + 2 + (k ? -1 : 1), h - leg, 1, leg, lc); }
    else { R(bx + 2, by + Hh - 1, 2, 1, lc); }
    R(bx - 3, by + 1, 4, 2, o.tailC || o.wing || o.c);
    EB(bx, by, L, Hh, o.c); if (o.belly) EB(bx + 1, by + fl(Hh / 2), L - 2, ce(Hh / 2), o.belly);
    if (k === 2) PG([[bx + 1, by + 2], [bx + L - 2, by + 2], [bx + fl(L / 2) - 2, by - 6]], o.wing || dk(o.c, .2));
    else if (k === 3) PG([[bx + 1, by + 2], [bx + L - 2, by + 2], [bx + fl(L / 2) - 1, by + Hh + 3]], o.wing || dk(o.c, .2));
    else EB(bx + 1, by + 1, L - 3, max(2, Hh - 2), o.wing || dk(o.c, .2));
    const hx = bx + L - 3, hy = by - neck - 2;
    if (neck) R(hx + 1, hy + 3, 2, neck + 1, o.neckC || o.headC || o.c);
    EB(hx, hy, 5, 5, o.headC || o.c); P(hx + 3, hy + 1, o.eye || INK);
    R(hx + 5, hy + 2, beak, o.beakH || 1, o.beakC || '#f2a53a');
    if (o.crest) R(hx + 1, hy - 2, 3, 2, o.crest);
    if (o.wattle) P(hx + 4, hy + 4, o.wattle);
  });
  return { walk: [fr(0), fr(1)], fly: [fr(2), fr(3)] };
}
/* ---- pingüino y otros erguidos ---- */
function mkUpright(o) {
  const fr = k => S(11, o.h || 13, (w, h) => {
    R(3 + (k ? 1 : 0), h - 2, 2, 2, o.legC || '#f2a53a'); R(6 - (k ? 1 : 0), h - 2, 2, 2, o.legC || '#f2a53a');
    EB(1, 3, 9, h - 4, o.c); EB(3, 5, 6, h - 7, o.belly || '#fff');
    EB(2, 0, 7, 6, o.c); P(6, 2, o.eye || '#fff'); R(8, 3, 2, 1, o.beakC || '#f2a53a');
    R(k ? 0 : 1, 6, 1, 4, o.c);
    if (o.extra) o.extra(w, h, k);
  });
  return [fr(0), fr(1)];
}
/* ---- cuadrúpedos ---- o:{L,H,leg,neck,head,c,c2,ear,tail,hump,horn,antler,snout,spots,pack,belly,legC} */
function mkQuad(o) {
  const L = o.L || 14, Hh = o.H || 7, leg = o.leg ?? 5, neck = o.neck || 0, hd = o.head || 5, horn = o.horn || 0;
  const w = L + hd + 9 + (o.snout || 0), h = Hh + leg + neck + fl(hd / 2) + 4 + horn + (o.hump || 0);
  const fr = k => S(w, h, () => {
    const bx = 5, by = h - leg - Hh, lc = o.legC || dk(o.c, .18);
    R(bx + 3 + (k ? 1 : -1), h - leg, 2, leg, dk(lc, .2)); R(bx + L - 6 + (k ? -1 : 1), h - leg, 2, leg, dk(lc, .2));
    if (o.tail === 'long') TL([[bx + 1, by + 2], [bx - 2, by + 5 + (k ? 1 : 0)]], o.c, 2);
    else if (o.tail === 'bush') EB(bx - 5, by - 3 + (k ? 1 : 0), 7, 7, o.tailC || o.c2 || o.c);
    else if (o.tail === 'short') R(bx - 1, by + 1, 2, 2, o.c);
    else if (o.tail === 'up') TL([[bx + 1, by + 2], [bx - 1, by - 3 + (k ? 1 : 0)]], o.c, 2);
    EB(bx, by, L, Hh, o.c);
    if (o.hump) EB(bx + fl(L / 2) - 4, by - o.hump + 1, 8, o.hump + 3, o.c);
    if (o.belly) EB(bx + 2, by + fl(Hh * .55), L - 4, ce(Hh * .45), o.c2);
    if (o.spots) for (let i = 0; i < L - 2; i += 3) P(bx + 1 + i, by + 1 + (i * 5) % max(1, Hh - 2), o.c2);
    if (o.stripes) for (let i = 2; i < L - 2; i += 3) R(bx + i, by + 1, 1, Hh - 3, o.c2);
    if (o.pack) { R(bx + fl(L / 2) - 4, by - 2, 8, 6, o.pack); R(bx + fl(L / 2) - 4, by + 3, 8, 1, dk(o.pack, .3)); R(bx + fl(L / 2) - 1, by - 2, 1, 6, dk(o.pack, .3)); }
    R(bx + 1 + (k ? -1 : 1), h - leg, 2, leg, lc); R(bx + L - 3 + (k ? 1 : -1), h - leg, 2, leg, lc);
    const hx = bx + L - 2, hy = by - neck - fl(hd / 2);
    if (neck) PG([[bx + L - 5, by + 2], [hx, hy + hd - 1], [hx + 3, hy + hd - 1], [bx + L, by + 4]], o.c);
    EB(hx, hy, hd + 2, hd, o.headC || o.c);
    if (o.snout) R(hx + hd, hy + fl(hd / 2) - 1, o.snout, max(2, fl(hd / 2)), o.snoutC || o.c2 || o.c);
    P(hx + hd - 1, hy + 1, INK); P(hx + hd + 1 + (o.snout || 0), hy + fl(hd / 2), o.nose || INK);
    if (o.ear === 'up') { R(hx + 1, hy - 2, 2, 3, o.c); }
    else if (o.ear === 'long') { R(hx + 1, hy - 4, 2, 5, o.c); R(hx + 3, hy - 3, 1, 3, dk(o.c, .15)); }
    else if (o.ear === 'flop') { R(hx, hy + 1, 2, 4, o.earC || o.c2 || dk(o.c, .25)); }
    else if (o.ear === 'round') { EB(hx, hy - 2, 4, 4, o.earC || o.c2 || o.c); }
    if (horn) { const hc = o.hornC || '#e9dcc0'; R(hx + 2, hy - horn, 1, horn, hc); R(hx + 4, hy - horn + 1, 1, horn - 1, hc); if (o.antler) { P(hx + 1, hy - horn + 1, hc); P(hx + 3, hy - horn, hc); P(hx + 5, hy - horn + 1, hc); P(hx + 1, hy - horn - 1, hc); } }
    if (o.mask) R(hx + hd - 2, hy + 1, 3, 2, o.mask), P(hx + hd - 1, hy + 1, '#fff');
    if (o.extra) o.extra(bx, by, hx, hy, k);
  });
  return [fr(0), fr(1)];
}
/* ---- pelotas y cosas que ruedan: 8 cuadros, un giro completo ---- */
// col(u, v, rr) = color del punto (u, v) de la pelota sin girar. La luz y la sombra no giran. El dibujo no puede ser igual en los cuatro lados, o el giro no se ve.
function giro(r, col, n = 8, vuelta = 2 * PI) {
  const d = r * 2 + 1;
  return Array.from({ length: n }, (_, q) => { const an = q * vuelta / n, C = cos(an), Z = sin(an); return S(d, d, () => EB(0, 0, d, d, (i, j) => {
    const x = i - r, y = j - r, c = col(rd(x * C + y * Z), rd(y * C - x * Z), x * x + y * y);
    return !c ? null : i + j > r * 2.9 ? dk(c, .25) : i + j < r * .9 ? lt(c, .3) : c;
  })); });
}
function mkBall(o) {
  const r = o.r, cerca = (u, v, l, k) => l.some(([x, y]) => hypot(u - x * r, v - y * r) < k * r), gajo = (u, v, n) => fl((Math.atan2(v, u) + PI) / (2 * PI) * n) % n;
  return giro(r, (u, v, rr) => {
    let c = o.c;
    switch (o.k) {
      case 'soccer': if (cerca(u, v, [[-.1, -.15], [.95, .3], [-.6, .85], [-.9, -.6], [.55, -.95]], .34)) c = '#2b2440'; break;
      case 'beach': c = rr < 3 ? '#fff' : ['#ff5a6a', '#fff', '#ffd23a', '#fff', '#4fb8e6', '#fff'][gajo(u, v, 6)]; break;
      case 'basket': if (v === 0 || abs(hypot(u, abs(v) - r * 1.15) - r * .7) < .55) c = '#5a2a1a'; break;
      case 'cheese': if (cerca(u, v, [[.4, -.35], [-.5, .25], [.25, .6]], .24)) c = dk(o.c, .3); if (rr > (r - 1.2) * (r - 1.2)) c = o.c2 || '#e08a2a'; break;
      case 'barrel': if (abs(u) === r - 2 || abs(u) === 1) c = '#4a3228'; else if ((v + r) % 3 === 0) c = dk(o.c, .15); break;
      case 'snow': if (cerca(u, v, [[-.45, .2], [.5, -.45], [.15, .7]], .26)) c = '#a9cfe8'; break;
      case 'orange': if (v < -r + 2 && abs(u) < 2) c = '#3f9a52'; else if ((u * 3 + v * 5) % 7 === 0) c = lt(o.c, .25); break;
      case 'coco': if (cerca(u, v, [[-.3, -.55], [.35, -.5], [.05, -.05]], .2)) c = '#2b1a12'; else if ((u + v) % 3 === 0) c = dk(o.c, .12); break;
      case 'temari': c = u === 0 || v === 0 ? '#fff4d8' : ['#ff5a7a', '#ffd23a', '#4fb8e6', '#7ad06a'][(u > 0 ? 1 : 0) + (v > 0 ? 2 : 0)]; break;
      case 'jaw': c = ['#ff5a9a', '#ffe94d', '#59d0ff', '#8dff8a', '#c08aff'][fl(sqrt(rr) * .8 + (Math.atan2(v, u) + PI) / (2 * PI) * 5) % 5]; break;
      case 'donut': if (rr < r * r * .12) return null; c = rr < r * r * .7 ? ((u * 7 + v * 3) % 5 === 0 ? ['#fff', '#ffe94d', '#59d0ff'][(abs(u) + abs(v)) % 3] : (o.c2 || '#ff8fc0')) : o.c; break;
      case 'tumble': if ((u * u + v) % 3 && (u + v * v) % 4) return rr > r * r * .6 ? o.c : null; break;
      case 'rock': if (cerca(u, v, [[-.5, -.35], [.5, .35], [.1, -.75]], .24)) c = o.m || dk(o.c, .3); break;
      case 'wheel': c = rr < r * r * .25 ? '#c9c4d6' : v === 0 && rr < r * r * .6 ? '#c9c4d6' : '#2b2440'; break;
      case 'pump': if (abs(u) === 2 || abs(u) === r - 1) c = dk(o.c, .18); break;
      case 'yarn': if (abs(hypot(u - r * .6, v) - r * .8) < .6) c = dk(o.c, .35); else if ((u + v) % 3 === 0) c = dk(o.c, .2); break;
      case 'caracol': { const q = (sqrt(rr) + (Math.atan2(v, u) + PI) / (2 * PI) * 3) % 3; if (q < 1) c = dk(o.c, .35); break; }
    }
    return c;
  });
}
/* ---- personas ---- o:{skin,hair,hat:[tipo,color,color2],top,bot,dress,prop,apron} cuadros: 0 quieto, 1-2 paso */
const SKINS = ['#f6c9a0', '#e2a877', '#c98a5c', '#8f5a3c', '#ffd9b8', '#6f4530'];
function drawHat(k, c, c2, x, y) { // x,y = esquina sup. izq. de la cabeza (6×6)
  switch (k) {
    case 'beret': EB(x - 1, y - 2, 8, 4, c); P(x + 3, y - 3, c); break;
    case 'cap': EB(x, y - 2, 6, 4, c); R(x + 4, y, 4, 1, dk(c, .2)); break;
    case 'sombrero': R(x - 3, y, 12, 1, c); EB(x, y - 4, 6, 5, c); R(x, y - 1, 6, 1, c2 || '#d9483f'); break;
    case 'top': R(x, y - 5, 6, 5, c); R(x - 1, y, 8, 1, c); R(x, y - 2, 6, 1, c2 || '#c8405e'); break;
    case 'ushanka': EB(x - 1, y - 3, 8, 6, c); R(x - 1, y + 1, 2, 4, c); R(x + 5, y + 1, 2, 4, c); break;
    case 'straw': R(x - 2, y, 10, 1, c); EB(x, y - 3, 6, 4, c); break;
    case 'chef': EB(x - 1, y - 6, 8, 6, '#fff'); R(x, y - 2, 6, 3, '#fff'); break;
    case 'cone': PG([[x - 3, y + 1], [x + 3, y - 4], [x + 9, y + 1]], c); break;
    case 'fez': R(x + 1, y - 4, 4, 4, c); P(x + 5, y - 3, INK); break;
    case 'beanie': EB(x, y - 3, 6, 5, c); R(x, y, 6, 1, c2 || lt(c, .3)); P(x + 3, y - 4, c2 || '#fff'); break;
    case 'elf': PG([[x, y + 1], [x + 3, y - 6], [x + 6, y + 1]], c); P(x + 3, y - 7, c2 || '#fff'); R(x, y, 6, 1, c2 || '#fff'); break;
    case 'hood': EB(x - 1, y - 2, 8, 8, c); break;
    case 'bandana': R(x, y - 1, 6, 2, c); R(x - 2, y, 2, 2, c); break;
    case 'helmet': EB(x - 1, y - 2, 8, 5, c); R(x - 1, y + 1, 8, 1, dk(c, .3)); break;
    case 'crown': R(x, y - 2, 6, 2, GOLD); P(x, y - 3, GOLD); P(x + 3, y - 3, GOLD); P(x + 5, y - 3, GOLD); break;
    case 'flower': P(x + 1, y - 1, c); P(x + 2, y - 2, c); P(x + 3, y - 1, c); P(x + 2, y - 1, '#ffe94d'); break;
    case 'bun': EB(x + 1, y - 3, 4, 4, c); break;
    case 'feather': R(x, y - 1, 6, 2, c2 || GOLD); for (let i = 0; i < 5; i++) R(x + i, y - 5 + abs(i - 2), 1, 4 - abs(i - 2), [c, '#ffd23a', '#4fd0ff', '#ff6fb0', c][i]); break;
  }
}
function mkPerson(o) {
  const skin = o.skin || SKINS[0], top = o.top || '#e8455a', bot = o.bot || '#3a4a7a', hair = o.hair || '#4a3228';
  const fr = k => S(16, 28, () => {
    const x = 5, y = 7, st = k === 1 ? 1 : k === 2 ? -1 : 0;
    if (!o.dress) { R(x + 1 + st, y + 14, 2, 6, bot); R(x + 4 - st, y + 14, 2, 6, bot); R(x + 1 + st, y + 20, 3, 1, o.shoe || '#2b2440'); R(x + 4 - st, y + 20, 3, 1, o.shoe || '#2b2440'); }
    else { PG([[x + 1, y + 11], [x - 1 - abs(st), y + 20], [x + 8 + abs(st), y + 20], [x + 6, y + 11]], o.dress); R(x + 2 + st, y + 20, 2, 1, skin); R(x + 4 - st, y + 20, 2, 1, skin); if (o.dress2) for (let i = 0; i < 3; i++) R(x - 1 + i * 3, y + 18, 2, 2, o.dress2); }
    R(x, y + 6, 7, 9, top); if (o.apron) R(x + 1, y + 8, 5, 9, o.apron); if (o.top2) for (let j = 7; j < 14; j += 2) R(x, y + j, 7, 1, o.top2);
    if (o.wide) { EB(x - 3, y + 5, 13, 13, top); EB(x - 1, y + 14, 9, 5, o.bot); }
    R(x - 1, y + 7, 1, 5 - (o.prop === 'tray' ? 3 : 0), top); R(x + 7, y + 7, 1, 5, top); P(x - 1, y + 12, skin); P(x + 7, y + 12, skin);
    EB(x, y, 7, 7, skin); R(x, y, 7, 2, hair); R(x, y, 1, 4, hair); if (o.longHair) R(x - 1, y + 1, 2, 7, hair);
    P(x + 4, y + 3, INK); P(x + 6, y + 3, INK); if (o.stache) R(x + 4, y + 5, 3, 1, hair); if (o.beard) R(x + 2, y + 5, 5, 2, o.beard);
    if (o.hat) drawHat(o.hat[0], o.hat[1], o.hat[2], x, y);
    switch (o.prop) {
      case 'tray': R(x - 2, y + 6, 1, 3, top); R(x - 5, y + 4, 8, 1, '#d9d4c8'); R(x - 4, y + 1, 2, 3, '#ffe9a8'); R(x - 1, y + 2, 2, 2, '#ff8f6a'); break;
      case 'broom': L(x + 9, y + 4, x + 11, y + 18, '#8a5a3c'); R(x + 9, y + 18, 5, 3, '#e9c46a'); break;
      case 'baguette': L(x + 7, y + 13, x + 11, y + 4, '#e0a85a', 2); break;
      case 'camera': R(x + 7, y + 8, 4, 3, '#2b2440'); P(x + 10, y + 9, '#8fd6ff'); break;
      case 'guitar': EB(x + 3, y + 10, 6, 6, '#c9803a'); L(x + 7, y + 11, x + 11, y + 6, '#6a4028'); P(x + 5, y + 12, INK); break;
      case 'balloon': L(x + 8, y + 11, x + 10, y + 1, '#fff'); EB(x + 8, y - 6, 6, 7, o.propC || '#ff5a7a'); break;
      case 'fan': PG([[x + 8, y + 11], [x + 13, y + 7], [x + 13, y + 12]], o.propC || '#e8455a'); break;
      case 'bag': R(x + 7, y + 12, 4, 5, o.propC || '#e9c46a'); break;
      case 'stick': L(x + 8, y + 11, x + 13, y + 2, '#8a8aa0'); R(x + 12, y, 3, 3, '#2b2440'); break;
      case 'umbrella': R(x + 9, y, 1, 13, '#3a3348'); PG([[x + 3, y], [x + 9.5, y - 5], [x + 16, y]], o.propC || '#e8455a'); break;
      case 'fish': EB(x + 8, y + 10, 6, 3, '#9ab8d0'); PG([[x + 13, y + 11], [x + 15, y + 9], [x + 15, y + 13]], '#9ab8d0'); break;
      case 'gift': R(x + 7, y + 9, 5, 5, o.propC || '#e8455a'); R(x + 9, y + 9, 1, 5, '#ffe94d'); break;
      case 'maraca': R(x + 8, y + 8, 1, 4, '#8a5a3c'); EB(x + 7, y + 4, 4, 5, '#e8455a'); break;
      case 'hockey': L(x + 8, y + 9, x + 12, y + 20, '#c9a070'); R(x + 11, y + 20, 4, 1, '#c9a070'); break;
      case 'surf': EB(x + 8, y - 2, 5, 22, o.propC || '#59d0ff'); R(x + 10, y, 1, 18, '#fff'); break;
      case 'kite': L(x + 8, y + 10, x + 14, y - 4, '#fff'); break;
    }
  });
  return [fr(0), fr(1), fr(2)];
}
// busto de vecino para las ventanas
function mkBust(o) {
  return S([12, 2], [12, 7], () => { const x = 2, y = 3; R(x - 1, y + 6, 9, 3, o.top || '#e8455a'); EB(x, y, 7, 7, o.skin || SKINS[0]); R(x, y, 7, 2, o.hair || '#4a3228'); R(x + 6, y, 1, 4, o.hair || '#4a3228'); if (o.longHair) R(x + 6, y + 1, 2, 6, o.hair || '#4a3228'); P(x + 1, y + 3, INK); P(x + 3, y + 3, INK); if (o.stache) R(x, y + 5, 3, 1, o.hair); if (o.hat) drawHat(o.hat[0], o.hat[1], o.hat[2], x, y); }, { ol: null });
}
/* ---- vehículos: devuelven lienzo con .top (altura del techo) y .tx0/.tx1 (zona pisable) ---- */
function mkCar(o) {
  const LN = o.L || 46, k = o.k || 'sedan', c = o.c, c2 = o.c2 || dk(c, .2), Hh = o.H || (k === 'bus' || k === 'tram' || k === 'cable' ? 34 : k === 'van' ? 26 : 20);
  const cv = S(LN, [Hh, k === 'tram' ? 9 : k === 'cab' ? 4 : 0], (w, h) => {
    const wheel = x => { EB(x - 4, h - 8, 8, 8, '#2b2440'); EB(x - 2, h - 6, 4, 4, o.hub || '#c9c4d6'); };
    const glass = o.glass || '#bfe6ff';
    if (k === 'bus' || k === 'tram' || k === 'cable' || k === 'train') {
      R(0, 3, w, h - 7, c); R(0, 3, w, 2, lt(c, .3)); R(0, h - 10, w, 6, c2); R(1, 1, w - 2, 2, o.roofC || dk(c, .3));
      const n = fl((w - 8) / 9); for (let i = 0; i < n; i++) { const x = 4 + i * 9; if (k === 'cable' && i > 0 && i < n - 1 && (i % 3)) { R(x, 7, 7, h - 17, dk(c, .55)); continue; } R(x, 7, 7, 10, glass); R(x, 7, 7, 1, lt(glass, .4)); if (o.heads && i % 2) { R(x + 2, 12, 3, 5, o.heads[i % o.heads.length]); } }
      if (o.stripe) R(0, 19, w, 2, o.stripe); if (o.text) { const q = tw(o.text) + 4; R(fl((w - q) / 2), 19, q, 8, '#2b2440'); if (o.mir) { g.save(); g.translate(w, 0); g.scale(-1, 1); } txt(o.text, w / 2, 21, '#ffe9a8', 1, .5); if (o.mir) g.restore(); }
      R(w - 2, 20, 2, 3, '#ffe9a8'); R(0, 20, 1, 3, '#ff5a5a');
      if (k === 'tram') { R(fl(w / 2), -4, 1, 5, INK); L(fl(w / 2), -4, fl(w / 2) + 6, -8, INK); }
      if (k !== 'train') { wheel(9); wheel(w - 9); } else { for (let x = 6; x < w - 3; x += 9) { EB(x - 3, h - 6, 6, 6, '#2b2440'); } }
      R(0, h - 4, w, 1, '#00000035');
    } else {
      const roofL = k === 'beetle' ? fl(LN * .52) : k === 'van' ? LN - 8 : fl(LN * .5), rx = k === 'van' ? 2 : fl((LN - roofL) / 2) - (k === 'classic' ? 2 : 0), rh = Hh - 13;
      if (k === 'beetle') { EB(1, 5, w - 2, h - 6, c); EB(rx, 0, roofL, 14, c); EB(rx + 3, 2, roofL - 6, 8, glass); R(rx + fl(roofL / 2), 2, 1, 8, c); }
      else {
        R(0, rh, w, h - rh - 4, c); R(0, rh, w, 2, lt(c, .3));
        if (k !== 'conv') { PG([[rx + (k === 'van' ? 0 : 3), 0], [rx + roofL - 4, 0], [rx + roofL, rh], [rx, rh]], c); R(rx + 3, 0, roofL - 7, 1, lt(c, .3)); PG([[rx + 4, 2], [rx + roofL - 5, 2], [rx + roofL - 2, rh], [rx + 2, rh]], glass); R(rx + fl(roofL / 2), 2, 1, rh - 2, c); if (k === 'van') R(rx + fl(roofL / 4), 2, 1, rh - 2, c); }
        else { R(rx + roofL - 4, rh - 5, 1, 5, glass); R(rx + 4, rh - 3, 5, 3, o.seat || '#8a3340'); R(rx + 12, rh - 3, 5, 3, o.seat || '#8a3340'); }
        if (k === 'classic') { PG([[0, rh], [0, rh - 4], [6, rh]], c); R(0, rh + 3, w, 1, '#e9e6ef'); R(w - 3, rh + 5, 3, 2, '#e9e6ef'); R(0, rh + 5, 2, 2, '#e9e6ef'); }
        if (k === 'cab') { R(rx + fl(roofL / 2) - 3, -3, 7, 3, o.signC || '#ffe94d'); for (let i = 4; i < w - 4; i += 4) R(i, rh + 5, 2, 2, (i >> 2) & 1 ? '#2b2440' : c); }
      }
      R(0, h - 8, w, 3, c2); R(w - 2, h - 12, 2, 2, '#ffe9a8'); R(0, h - 12, 1, 2, '#ff5a5a'); wheel(9); wheel(w - 10);
    }
  });
  const big = k === 'bus' || k === 'tram' || k === 'cable' || k === 'train';
  cv.top = big ? Hh - 1 : k === 'conv' ? 13 : Hh; cv.tx0 = big ? -LN / 2 + 1 : k === 'conv' ? -LN / 2 : k === 'van' ? -LN / 2 + 2 : -LN * .27; cv.tx1 = big ? LN / 2 - 1 : k === 'conv' ? LN / 2 : k === 'van' ? LN / 2 - 6 : LN * .25;
  if (!big && k !== 'conv') { cv.top2 = 7; }
  if (o.text && !o.mir) cv._f = flipX(mkCar({ ...o, mir: 1 })); // al ir para el otro lado, el número no se lee al revés
  return cv;
}
/* ---- moneda y premios ---- */
const coinFrames = () => cache('coin', () => [7, 7, 5, 3, 2, 1, 2, 3, 5, 7].map((w, i) => S(7, 9, () => { const x = fl((7 - w) / 2); EB(x, 0, w, 9, '#c9781e'); if (w > 1) { EB(x, 0, w, 8, GOLD); if (w > 3) { R(x + fl(w / 2), 2, 1, 4, '#e8961e'); R(x+1+(i===1?1:0),2,1,i===1?3:1,'#fff8c8'); } } }, { ax: 3, ay: 9 })));
const ITEMS = {};
/* íconos de los poderes: un mapa de letras por dibujo. Luz arriba a la izquierda, sombra abajo a la derecha */
const mapaSpr = (filas, pal) => S(filas[0].length, filas.length, () => filas.forEach((f, y) => { for (let x = 0; x < f.length; x++) if (pal[f[x]]) P(x, y, pal[f[x]]); }));
ITEMS.melon = () => mapaSpr([
  'gwrrrrrrrrrrrwg',
  'gwrhhrrkrrrrdwg',
  'gwrhrrrrrrkrdwg',
  '.gwrrkrrkrrdwG.',
  '.gwrrrrrrrrdwG.',
  '..gwrrrkrrdwG..',
  '..ggwrrrrdwGG..',
  '...ggwwwwwGG...',
  '....gggggGG....',
  '......GGG......'
], { r: '#ff5a6e', h: '#ffb0b8', d: '#dc3a58', k: INK, w: '#e8ffc8', g: '#4fc25e', G: '#24803f' });
ITEMS.armor = () => mapaSpr([
  'yyyyyyyyyyyyo',
  'ybbbbbbBBBBBo',
  'ybhbbbbBBBBBo',
  'ybhbwbwBwBBBo',
  'ybbbbbbBBBBBo',
  'ybbbbwwwBBBBo',
  '.ybbwwwwwBBo.',
  '.ybbbwwwBBBo.',
  '..ybbbbBBBo..',
  '...ybbbBBo...',
  '....ybbBo....',
  '.....ybo.....',
  '......o......'
], { y: '#ffe27a', o: '#c98a2a', b: '#5fb4f5', B: '#2f74cc', h: '#c8ecff', w: '#ffffff' });
ITEMS.star = () => mapaSpr([
  '.......y.......',
  '......yyy......',
  '......yyy......',
  '.....yhyyo.....',
  'yyyyyhyyyyooooo',
  '.yhhyyyyyyyyoo.',
  '..yyykyyykyoo..',
  '...yykyyykyo...',
  '...yypyyypyo...',
  '...yyyyyyyyo...',
  '..yyyyyoyyyoo..',
  '..yyyo...oyoo..',
  '.yyo.......ooo.',
  '.oo.........oo.'
], { y: '#ffe04a', h: '#fff8c8', o: '#f09a2a', k: INK, p: '#ff8a7a' });
ITEMS.magnet = () => mapaSpr([
  '...rrrrrrr...',
  '.rrhhhrrrrrd.',
  '.rhhrrrrrrdd.',
  'rhhrrrrrrrrdd',
  'rhrrr...rrrdd',
  'rhrr.....rrdd',
  'rhrr.....rrdd',
  'rhrr.....rrdd',
  'rhrr.....rrdd',
  'wwws.....wwss',
  'wwws.....wwss',
  'wwws.....wwss'
], { r: '#ee3f4a', h: '#ffa0a0', d: '#a81f3c', w: '#f4f2fa', s: '#a9a6c0' });
ITEMS.wings = () => mapaSpr([
  '.ww............',
  'wwwww..........',
  '.bwwwww........',
  'wwwwwwww.......',
  '.bbwwwwwrrrr...',
  '...bwwwwrhhr...',
  '....bbwwrrrw...',
  '....rbbrrrwrr..',
  '....rrrrrrrwrr.',
  '....drrrrrrrrpp',
  '....ddddddddppp',
  '....wwwwwwwwwww',
  '....sssssssssss'
], { r: '#ff4f6e', h: '#ffa9b8', d: '#c02a50', p: '#ffd0d8', w: '#ffffff', b: '#a8d4f8', s: '#b8bcd6' });
ITEMS.fire0 = () => mapaSpr([
  '......R......',
  '.....RR......',
  '.....RoR.....',
  '..R.RooR.....',
  '..RRRooRR..R.',
  '.RRooooooRRR.',
  '.RooooooooRR.',
  'RRoooyyooooRR',
  'RooooyyyoooRR',
  'RoooyyyyyooRR',
  'RooyyycyyyoRR',
  '.RoyycccyyoR.',
  '..RyyccccyR..',
  '...RRyyyRR...'
], { R: '#e23a1e', o: '#ff8226', y: '#ffc93a', c: '#fff6c0' });
ITEMS.fire1 = () => mapaSpr([
  '.......R.....',
  '......RR.....',
  '.....RoR.....',
  '.....RooR....',
  '.R..RRooRRR..',
  '.RRRooooooRR.',
  '.RRooooooooR.',
  'RRooooyyoooRR',
  'RRoooyyyooooR',
  'RRooyyyyyoooR',
  'RRoyyycyyyooR',
  '.RoyycccyyoR.',
  '..RyccccyyR..',
  '...RRyyyRR...'
], { R: '#e23a1e', o: '#ff8226', y: '#ffc93a', c: '#fff6c0' });
ITEMS.hearts = () => mapaSpr([
  '..rrr...rrr..',
  '.rhhrr.rrrrd.',
  'rhhrrrrrrrrrd',
  'rhrrrrwrrrrrd',
  'rrrrrrwrrrrdd',
  'rrrrwwwwwrrdd',
  '.rrrrrwrrrdd.',
  '..rrrrwrrdd..',
  '...rrrrrdd...',
  '....rrrdd....',
  '.....rdd.....',
  '......d......'
], { r: '#ff4f72', h: '#ffc0cc', d: '#bf2560', w: '#ffffff' });
ITEMS.rain = () => mapaSpr([
  '.....www.......',
  '...wwwwwww.....',
  '..wwwwwwwwww...',
  '.wwwwwwwwwwwww.',
  'wwwwwwwwwwwwwww',
  'bwwwwwwwwwwwwbb',
  '.bbbbbbbbbbbbb.',
  '...y.......r...',
  '..yyy.....rrr..',
  '...y...c...r...',
  '......ccc......',
  '.......c.......'
], { w: '#f0f9ff', b: '#86bdf0', y: '#ffd84a', r: '#ff6a8a', c: '#59e0d0' });
// alita del talón (doble salto): apunta hacia atrás y aletea en dos cuadros; ax/ay = donde se prende al pie
const alitaSpr = () => cache('alita', () => [['w.w..', 'wwww.', '.wwwb', '...b.'], ['.....', '.....', 'wwwwb', '.wwb.']].map(f => { const c = mapaSpr(f, { w: '#ffffff', b: '#a8d4f8' }); c.ax = 5; c.ay = 4; return c; }));
const fireSpr = () => cache('fireball', () => [0, 1].map(k => S(15, 9, () => { PG([[0, 4 + k], [5, 1], [9, 0], [14, 4], [9, 8], [5, 7 - k]], '#ff5a2a'); PG([[4, 4], [8, 2], [13, 4], [8, 6]], '#ff9a2a'); EB(8, 2, 5, 5, '#ffe94d'); P(11, 4, '#fff'); })));
const itemSpr = k => cache('it' + k, ITEMS[k]);
/* los mismos poderes en chico, para la calle, los techos y el marcador (los grandes quedan en la tiendita y las tarjetas) */
const MINI = {
  melon: () => mapaSpr([
    'gwrrrrrrrwg',
    'gwrhrrkrdwg',
    '.gwrkrrdwG.',
    '..gwrkdwG..',
    '...gwwwG...',
    '....GGG....'
  ], { r: '#ff5a6e', h: '#ffb0b8', d: '#dc3a58', k: INK, w: '#e8ffc8', g: '#4fc25e', G: '#24803f' }),
  armor: () => mapaSpr([
    'yyyyyyyyo',
    'ybbbbBBBo',
    'ybhbwBBBo',
    'ybbwwwBBo',
    'ybbwwwBBo',
    '.ybbbBBo.',
    '..ybbBo..',
    '...ybo...',
    '....o....'
  ], { y: '#ffe27a', o: '#c98a2a', b: '#5fb4f5', B: '#2f74cc', h: '#c8ecff', w: '#ffffff' }),
  star: () => mapaSpr([
    '.....y.....',
    '....yyy....',
    '....yhy....',
    'yyyyhyyyooo',
    '.yyyyyyyyo.',
    '..yykykyo..',
    '..yykykyo..',
    '..yyyyyoo..',
    '.yyyo.oyoo.',
    '.yo.....oo.'
  ], { y: '#ffe04a', h: '#fff8c8', o: '#f09a2a', k: INK }),
  wings: () => mapaSpr([
    'w.w........',
    'wwww.rrr...',
    '.www.rhr...',
    '..bb.rrr...',
    '....rrrwr..',
    '....rrrrwrr',
    '....drrrrrp',
    '....wwwwwww',
    '....sssssss'
  ], { r: '#ff4f6e', h: '#ffa9b8', d: '#c02a50', p: '#ffd0d8', w: '#ffffff', b: '#a8d4f8', s: '#b8bcd6' }),
  fire0: () => mapaSpr([
    '....R....',
    '...RR....',
    '...RoR...',
    '.R.RooR..',
    '.RRoooRR.',
    'RRooyooRR',
    'RooyyyooR',
    'RoyycyyoR',
    '.RyyccyR.',
    '..RyyyR..'
  ], { R: '#e23a1e', o: '#ff8226', y: '#ffc93a', c: '#fff6c0' }),
  fire1: () => mapaSpr([
    '.....R...',
    '....RR...',
    '...RoR...',
    '..RooR.R.',
    '.RRoooRR.',
    'RRooyooRR',
    'RooyyyooR',
    'RoyycyyoR',
    '.RyccyyR.',
    '..RyyyR..'
  ], { R: '#e23a1e', o: '#ff8226', y: '#ffc93a', c: '#fff6c0' }),
  magnet: () => mapaSpr([
    '..rrrrr..',
    '.rhhrrrd.',
    'rhrrrrrdd',
    'rhr...rdd',
    'rhr...rdd',
    'rhr...rdd',
    'wws...wss',
    'wws...wss'
  ], { r: '#ee3f4a', h: '#ffa0a0', d: '#a81f3c', w: '#f4f2fa', s: '#a9a6c0' })
};
const miniSpr = k => MINI[k] ? cache('mini' + k, MINI[k]) : itemSpr(k);
/* ---- objetos fijos comunes ---- */
const PROP = {
  crate: (c = '#db7939') => S(14, 13, (w, h) => { R(0, 0, w, h, c); R(1, 1, w - 2, h - 2, lt(c, .2)); for (let i = 3; i < w - 2; i += 4) R(i, 1, 1, h - 2, c); R(0, 0, w, 2, dk(c, .25)); R(0, h - 2, w, 2, dk(c, .25)); L(1, h - 2, w - 2, 1, dk(c, .3)); }),
  barrel: (c = '#a8683a') => S(11, 14, (w, h) => { EB(0, 0, w, h, c); R(1, 2, w - 2, h - 4, c); for (let i = 2; i < w - 1; i += 3) R(i, 1, 1, h - 2, dk(c, .18)); R(0, 3, w, 1, '#4a3628'); R(0, h - 4, w, 1, '#4a3628'); }),
  cone: () => S(9, 11, (w, h) => { PG([[3, 0], [6, 0], [8, h - 2], [1, h - 2]], '#ff7a2a'); R(2, 4, 5, 2, '#fff'); R(0, h - 2, w, 2, '#e85a1a'); }),
  hydrant: (c = '#e8455a') => S(9, 12, (w, h) => { R(2, 2, 5, h - 2, c); EB(1, 0, 7, 5, c); R(0, 5, 9, 3, dk(c, .15)); R(1, h - 2, 7, 2, dk(c, .25)); P(4, 6, '#ffe9a8'); P(3, 1, lt(c, .4)); }),
  pot: (c = '#c8643c', f = '#ff5a7a') => S(11, 14, (w, h) => { PG([[1, h - 7], [10, h - 7], [8, h], [3, h]], c); R(0, h - 8, w, 2, lt(c, .2)); EB(1, 0, 9, 8, '#3f9a52'); P(3, 2, f); P(6, 1, f); P(8, 4, f); P(4, 5, '#6fc86a'); }),
  cactus: () => S(13, 18, (w, h) => { R(5, 2, 4, h - 2, '#3f9a52'); EB(5, 0, 4, 5, '#3f9a52'); R(1, 6, 2, 6, '#3f9a52'); R(1, 10, 5, 2, '#3f9a52'); R(11, 4, 2, 7, '#3f9a52'); R(8, 9, 5, 2, '#3f9a52'); for (let j = 3; j < h - 1; j += 3) { P(6, j, '#c8f0a0'); P(8, j + 1, '#2f7a42'); } P(6, 0, '#ff6fb0'); }),
  snowman: () => S(13, 19, (w, h) => { EB(0, h - 10, 13, 10, '#fff'); EB(2, h - 16, 9, 8, '#fff'); R(3, 0, 7, 4, '#2b2440'); R(2, 3, 9, 1, '#2b2440'); P(5, 6, INK); P(8, 6, INK); R(9, 7, 3, 1, '#ff8a3a'); R(2, 9, 9, 1, '#e8455a'); P(6, 12, INK); P(6, 15, INK); EB(1, h - 4, 11, 4, '#d9e9f5'); }),
  tomb: () => S(11, 14, (w, h) => { EB(0, 0, w, 10, '#8a8aa0'); R(0, 5, w, h - 5, '#8a8aa0'); R(1, 5, 1, h - 5, '#a8a8c0'); txt('RIP', 1, 5, '#4a4a60'); R(0, h - 2, w, 2, '#5a5a70'); }),
  gift: (c = '#e8455a', r = '#ffe94d') => S(12, 12, (w, h) => { R(0, 3, w, h - 3, c); R(0, 3, w, 2, lt(c, .25)); R(5, 3, 2, h - 3, r); R(0, 6, w, 1, r); P(4, 1, r); P(7, 1, r); R(3, 2, 2, 1, r); R(7, 2, 2, 1, r); }),
  amphora: () => S(10, 15, (w, h) => { EB(0, 4, w, 10, '#c8743c'); R(3, 0, 4, 5, '#c8743c'); R(2, 0, 6, 1, '#e09a5a'); R(1, 8, 8, 1, '#3a2418'); for (let i = 2; i < 8; i += 2) P(i, 9, '#3a2418'); R(3, h - 1, 4, 1, '#8a4a2a'); P(0, 3, '#c8743c'); P(9, 3, '#c8743c'); }),
  table: (c = '#fff4d8') => S(22, 13, (w, h) => { R(5, 3, 12, 2, c); R(5, 5, 12, 1, dk(c, .2)); R(10, 6, 2, h - 7, '#8a8298'); R(8, h - 1, 6, 1, '#8a8298'); for (const [x, f] of [[0, 1], [17, -1]]) { R(x + (f > 0 ? 0 : 4), 2, 1, 6, '#3f8a5a'); R(x, 7, 5, 2, '#3f8a5a'); R(x, 9, 1, 4, '#2f6a45'); R(x + 4, 9, 1, 4, '#2f6a45'); } R(8, 0, 2, 3, '#ffb347'); R(12, 1, 2, 2, '#ff5a7a'); }),
  bin: (c = '#3f8a5a') => S(10, 14, (w, h) => { R(1, 2, 8, h - 2, c); R(0, 0, w, 3, dk(c, .2)); R(2, 5, 1, h - 7, dk(c, .2)); R(5, 5, 1, h - 7, dk(c, .2)); R(7, 5, 1, h - 7, dk(c, .2)); }),
  bags: () => S(15, 10, (w, h) => { EB(0, 2, 9, 8, '#3a3348'); EB(6, 0, 9, 10, '#2b2440'); P(3, 2, '#5a5270'); P(10, 1, '#5a5270'); P(4, 1, '#3a3348'); P(10, 0, '#2b2440'); }),
  pinata: () => S(15, 13, (w, h) => { EB(2, 3, 11, 8, (i, j) => ['#ff5a9a', '#ffe94d', '#59d0ff', '#8dff8a'][(i >> 1) % 4]); R(11, 0, 3, 5, '#ff5a9a'); R(12, 0, 3, 2, '#ffe94d'); P(13, 1, INK); R(3, 10, 2, 3, '#59d0ff'); R(9, 10, 2, 3, '#ff5a9a'); R(0, 4, 3, 2, '#8dff8a'); }),
  lion: () => S(14, 16, (w, h) => { R(0, h - 3, w, 3, '#8a8aa0'); EB(1, 5, 10, 9, '#b8b8c8'); EB(6, 0, 8, 8, '#b8b8c8'); EB(7, 1, 6, 6, '#d6d6e0'); P(9, 3, INK); P(11, 3, INK); R(10, 5, 2, 1, INK); R(2, 10, 2, 4, '#9a9ab0'); R(8, 10, 2, 4, '#9a9ab0'); EB(9, 9, 4, 4, '#e8455a'); }),
  daruma: () => S(11, 12, (w, h) => { EB(0, 0, w, h, '#e03a3a'); EB(2, 2, 7, 6, '#ffe9d0'); P(3, 4, INK); P(7, 4, INK); R(3, 3, 2, 1, INK); R(6, 3, 2, 1, INK); R(4, 6, 3, 1, INK); R(3, 9, 5, 1, GOLD); }),
  matry: (c = '#e03a3a') => S(11, 15, (w, h) => { EB(0, 4, w, 11, c); EB(1, 0, 9, 9, c); EB(3, 2, 5, 5, '#ffe0c0'); P(4, 4, INK); P(6, 4, INK); R(4, 1, 3, 1, '#ffd23a'); EB(3, 8, 5, 5, '#ffd23a'); P(5, 10, '#e8455a'); R(1, 13, 9, 1, dk(c, .2)); }),
  pumpkin: () => S(13, 11, (w, h) => { EB(0, 2, w, 9, '#f08a2a'); R(3, 2, 1, 9, '#d06a1a'); R(9, 2, 1, 9, '#d06a1a'); R(6, 0, 2, 3, '#3f9a52'); PG([[2, 5], [5, 5], [3.5, 3]], INK); PG([[8, 5], [11, 5], [9.5, 3]], INK); R(3, 8, 7, 1, INK); P(5, 7, INK); P(8, 7, INK); }),
  cupcake: () => S(11, [12, 2], (w, h) => { PG([[1, 6], [10, 6], [8, h], [3, h]], '#e9a85a'); for (let i = 2; i < 9; i += 2) R(i, 7, 1, 4, '#c98a3a'); EB(0, 1, 11, 7, '#ff8fc0'); EB(2, 0, 7, 4, '#ffb0d6'); P(5, -1, '#e8455a'); R(5, 0, 1, 1, '#e8455a'); P(3, 3, '#fff'); P(7, 2, '#ffe94d'); }),
  surf: (c = '#59d0ff') => S(18, 22, (w, h) => { EB(1, 0, 6, h, c); R(3, 2, 1, h - 4, '#fff'); EB(7, 2, 6, h - 2, '#ffd23a'); R(9, 5, 2, 3, '#ff5a6a'); EB(12, 4, 6, h - 4, '#ff8fab'); R(14, 6, 1, h - 8, '#fff'); }),
  spring: () => S(13, 9, (w, h) => { R(0, 0, w, 2, '#ff5a7a'); R(0, 0, w, 1, '#ffb0c0'); for (let j = 2; j < h - 1; j += 2) { R(2 + (j % 4 ? 0 : 1), j, 8, 1, '#c9c4d6'); } R(1, h - 2, 11, 2, '#5a5270'); }),
  cushion: (c = '#7cc8ff') => S(16, 7, (w, h) => { EB(0, 0, w, h + 2, c); R(1, 3, w - 2, 1, lt(c, .35)); P(4, 2, '#fff'); P(11, 2, '#fff'); }),
  shards: (c = '#c8643c') => S(12, 6, (w, h) => { PG([[0, h], [2, 2], [5, h]], c); PG([[5, h], [7, 1], [9, h]], lt(c, .2)); R(9, h - 2, 3, 2, c); P(4, 1, '#3f9a52'); P(8, 0, '#ff5a7a'); R(2, h - 1, 8, 1, '#6a4a3a'); }),
  puddle: () => S(16, 3, (w, h) => { EB(0, 0, w, 4, '#8fd6ff'); R(4, 1, 5, 1, '#e0f6ff'); }, { ol: null }),
  snowpile: () => S(14, 7, (w, h) => { EB(0, 0, w, h * 2, '#fff'); EB(2, 3, 7, 6, '#d9e9f5'); }),
  duneBug: () => S(1, 1, () => { })
};
const prop = (k, ...a) => cache('pr' + k + a.join(), () => PROP[k](...a));

// Emblemas de viaje y tránsito decorativo
const cityFlags = {};
for(const [id, places] of Object.entries(CLOTH_CITY)) if(+id<=40) for(const place of places) cityFlags[place]=FLAGS[id-12];
cityFlags[8]=cityFlags[13]=(x,y)=> y===0||y===3?'#6fbfff':x===2||x===3?'#ffc42a':'#fff';
function tripFlag(x,y){
  const color=cityFlags[z]; if(!color)return;
  x=rd(x);y=rd(y);R(x-1,y-1,14,10,INK);
  for(let i=0;i<6;i++)for(let j=0;j<4;j++)R(x+i*2,y+j*2,2,2,color(i,j));
}
function cityFleet(){
 if(typeof secretFleet==='function'){const own=secretFleet(z);if(own)return own}
 const boats={4:['sail','ferry','launch'],20:['canal','launch','ferry'],22:['ferry','sail','launch'],23:['launch','sail','ferry'],38:['sail','launch','canoe'],44:['gondola','ferry','launch']};
 if(boats[z])return boats[z].map((kind,i)=>({kind,c:['#ff7061','#ffca46','#56dfce'][(i+z)%3]}));
 if(!isCity(z))return [];
 const more={
 0:'van/eee6ce cab/24263a beetle/ef8882',1:'beetle/d55450 cab/29283c',2:'cab/f4eee1 van/59aedd pickup/e6ae60',3:'bus/306aca sedan/9796ac',5:'bus/a33358 van/f8eee8',6:'van/64b9d9 cab/fff9ee',7:'cab/222638 beetle/f57d65',8:'bus/3c9c76 sedan/a9bcd4',9:'pickup/ffc846 van/4cbae1 conv/ff7950',10:'pickup/e3c194',11:'bus/c33342 cab/eaba30',12:'cab/ffcb23 van/7b9bcd',13:'bus/ee6435 pickup/e4e8f0',14:'van/5cd6c6 pickup/ffb438 conv/ff8679',15:'conv/70f1de pickup/f4ecaf',16:'van/fff4cf conv/e95551',17:'beetle/72bfbd',18:'bus/de3d49',19:'cab/fcbd35',21:'van/f7f6ec cab/242340',31:'pickup/bf3c38 pickup/33659b',32:'cab/f1e6bd',33:'van/f2f4fa',34:'tuk/278edd tuk/e94066',35:'pickup/36679a',36:'van/cba070',37:'double/e33b49 cab/18172b',39:'pickup/ff7246 classic/60dec6',40:'van/eee8ce',41:'bus/df4339',42:'tuk/282539 tuk/2eaa70',43:'beetle/65c1d9',45:'tram/b6333d',46:'conv/f54745 cab/f5e4c3',47:'tram/519ecd van/f1e8da cab/fac83f'};
 const list=(T.traffic||[]).slice();
 for(const spec of (more[z]||'').split(' ').filter(Boolean)){
   const [k,c]=spec.split('/');list.push({k,c:'#'+c,L:({bus:61,tram:58,beetle:34,van:44})[k]||45,stripe:CREAM,heads:['#754343','#60384d','#be7445'],text:({13:'30',8:'60',3:'M5'})[z]});
 }
 return list;
}
function streetSprite(o){
 if(o.spr)return o.spr();
 const c=o.c;
 if(o.kind)return S(o.kind==='canoe'?38:54,27,(w,h)=>{
   const k=o.kind, narrow=k==='gondola'||k==='canoe', hull=k==='gondola'?INK:c;
   PG([[0,19],[w-1,19],[w-8,25],[6,25]],hull);R(5,21,w-11,2,narrow?'#d89351':CREAM);
   if(k==='sail'){R(24,0,1,20,INK);PG([[22,1],[22,17],[6,17]],CREAM);PG([[26,4],[42,17],[26,17]],c);R(24,0,6,2,c)}
   else if(narrow){L(10,10,1,26,'#a86a38');R(10,9,4,10,CREAM);R(10,12,4,2,INK);R(10,16,4,2,INK);R(10,5,4,4,'#e69866');R(8,4,8,2,GOLD);if(k==='gondola'){L(w-6,21,w-1,13,INK);R(w-3,12,3,4,INK)}}
   else{const cabin=k==='launch'?19:38;R(8,11,cabin,8,CREAM);R(6,9,cabin+4,2,c);for(let i=10;i<7+cabin-3;i+=6)R(i,12,4,5,'#45769c');if(k==='ferry'){R(14,4,21,5,CREAM);R(15,5,18,3,'#5497ae');R(11,2,4,7,c)}}
 });
 if(o.k==='double')return S(58,32,()=>{R(0,1,58,27,c);R(2,0,54,1,CREAM);for(let y of [3,15])for(let x=3;x<56;x+=8)R(x,y,6,7,'#a7dafa');R(0,12,58,1,GOLD);R(44,15,5,13,INK);for(let x of [9,49]){EB(x-4,24,8,8,INK);EB(x-2,26,4,4,CREAM)}});
 if(o.k==='pickup'||o.k==='tuk')return S(o.k==='pickup'?47:30,22,(w,h)=>{
 R(0,11,w,8,c);R(1,11,w-2,1,lt(c,.4));R(w-25,2,17,10,c);R(w-23,3,13,7,'#a0dded');R(w-18,3,1,7,INK);R(w-2,13,2,3,CREAM);
 if(o.k==='tuk'){R(0,0,24,4,GOLD);R(1,4,3,9,c);R(5,4,10,8,INK);R(0,14,26,2,GOLD)}
 for(let x of [7,w-7]){EB(x-4,14,8,8,INK);EB(x-2,16,4,4,'#c4c4de')}
 });
 return mkCar(o);
}

ITEMS.bonus = () => S(13,12,()=>{
  for(const [x,y] of [[0,3],[5,0]]){EB(x,y,8,10,'#db7730');EB(x,y,8,8,GOLD);R(x+3,y+2,2,5,'#ed923e');R(x+1,y+2,2,1,'#fff');}
  R(8,9,5,1,CREAM);R(10,7,1,5,CREAM);
});

// Cortes distintos para reconocer las gemas incluso sin distinguir el color.
function cutGem(blue) {
  const palette = blue ? ['#2848a2','#158edf','#30dfff','#a9fbff','#fff'] :
    ['#940e4b','#d71259','#ff315b','#ff9291','#fff'];
  const rows = blue ? ['..344433..','.34233223.','3432332223','1111111111','.12233221.','..123321..','...1221...','....11....'] :
    ['..33332..','.3442221.','342111221','321222210','211232210','011222110','001111100','.0001000.','..00000..'];
  return S(rows[0].length,rows.length,()=>rows.forEach((row,y)=>[...row].forEach((v,x)=>{if(v!=='.')P(x,y,palette[+v]);})));
}
ITEMS.ruby = () => cutGem(false);
ITEMS.diamond = () => cutGem(true);
const patas4 = (k, y, h, w, l) => { for (const [x, f, c, pie] of l) { const q = (k + f) % 4, dx = [1, 0, -1, 0][q], up = q === 3 ? 2 : 0; R(x + dx, y, w, h - up, c); if (pie) R(x + dx, y + h - up - 1, w, 1, pie); } }; // las cuatro patas de un animal grande dibujado a mano: x, fase (0 o 2), color, uña
