'use strict';
/* ============ Capas del mundo: cielo, panorámica lejana, siluetas, suelo, calle, plaza, clima ============ */

/* ---- cielo ---- */
function buildSky(T) {
  return draw(W, H, () => {
    GRAD(0, 0, W, GY + 8, T.sky, max(9, fl(GY / 10)));
    R(0, GY + 8, W, H - GY - 8, T.sky[T.sky.length - 1]);
    const rng = RNG(T.z * 31 + 7);
    for (let n = 0; n < (T.stars || 0) * W * GY / 900; n++) {
      const x = rng.i(0, W - 1), y = rng.i(0, fl(GY * .8)), c = rng.chance(.3) ? GOLD : CREAM;
      P(x, y, c); if (rng.chance(.12)) { P(x - 1, y, c); P(x + 1, y, c); P(x, y - 1, c); P(x, y + 1, c); }
    }
    if (T.sun) {
      const [sx, sy, r, c, moon] = T.sun, x = rd(sx * W), y = rd(sy * GY), base = T.sky[min(T.sky.length - 1, rd(sy * (T.sky.length - 1)))];
      for (let k = 3; k > 0; k--) { const rr = r + k * 5; g.fillStyle = mix(base, c, .1 + (3 - k) * .09); for (let j = -rr; j <= rr; j++) { const hw = fl(sqrt(rr * rr - j * j)); for (let i = -hw; i <= hw; i++) if ((i + j + k) & 1 || k < 2) g.fillRect(x + i, y + j, 1, 1); } }
      E(x, y, r, r, c); E(x - fl(r * .3), y - fl(r * .3), fl(r * .35), fl(r * .35), lt(c, .4));
      if (moon) { E(x + fl(r * .35), y + fl(r * .1), fl(r * .22), fl(r * .22), dk(c, .14)); E(x - fl(r * .2), y + fl(r * .45), fl(r * .14), fl(r * .14), dk(c, .14)); P(x + 2, y - fl(r * .5), dk(c, .14)); }
    }
    if (T.aurora) for (let i = 0; i < W; i++) { const a = sin(i / 23) * 12 + sin(i / 7) * 3, hh = 16 + sin(i / 11) * 8; for (let j = 0; j < hh; j++) if ((i + j) % 2 === 0) P(i, GY * .22 + a + j, mix(T.aurora[0], T.aurora[1], j / hh)); }
  });
}
const cloudSpr = k => cache('cloud' + k, () => S(46, 16, () => { const sets = [[[2, 7, 16, 9], [12, 2, 18, 13], [26, 5, 16, 11], [0, 11, 44, 5]], [[0, 8, 14, 8], [9, 4, 14, 11], [20, 7, 12, 9], [0, 12, 34, 4]], [[4, 9, 12, 7], [12, 5, 16, 11], [0, 13, 30, 3]]][k]; for (const [x, y, w, h] of sets) EB(x, y, w, h, '#fff'); }, { ol: null }));

/* ---- siluetas en paralaje (tiras repetibles) ---- */
/* Arcoíris de bandas parejas, píxel por píxel, que se esfuma cerca del piso. cx, by = centro y base; r = radio de afuera; b = ancho de cada color */
function arcoiris(cx, by, r, b, fuerza = 1) {
  const s = cache('arcoiris' + r + ':' + b, () => draw(r * 2 + 1, r + 1, () => {
    const cs = ['#ff6a72', '#ffa24a', '#ffe566', '#7fdc7a', '#6cc0ff', '#ab8aff'];
    for (let j = 0; j <= r; j++) for (let i = 0; i <= r * 2; i++) { const k = fl((r - Math.hypot(i - r, r - j)) / b); if (k < 0 || k > 5) continue; const pie = r - j; if (pie < 18 && (pie < 6 ? (i + j) % 2 || i % 4 : pie < 12 ? (i + j) % 2 : (i % 2 && j % 2))) continue; P(i, j, cs[k]); }
  }));
  const o = g.globalAlpha; g.globalAlpha = o * fuerza; g.drawImage(s, rd(cx) - r, rd(by) - r); g.globalAlpha = o;
}
function buildStrip(o, seed, hh) {
  const w = 384, h = hh || 96, rng = RNG(seed), c = o.c, c2 = o.c2 || lt(c, .18), lit = o.lit;
  const lights=[], strip=draw(w, h, () => {
    const k = o.k;
    if (k === 'city' || k === 'low' || k === 'domes') {
      let x = 0;
      while (x < w) {
        let bw = k === 'city' ? rng.i(12, 26) : rng.i(16, 34); if (x + bw > w - 6) bw = w - x;
        const bh = k === 'city' ? rng.i(fl(h * .35), fl(h * (o.max || .95))) : rng.i(fl(h * .22), fl(h * .5));
        R(x, h - bh, bw, bh, c); R(x, h - bh, 1, bh, c2);
        if (k === 'city') { if (rng.chance(.4)) { R(x + fl(bw / 2), h - bh - rng.i(4, 12), 1, 12, c); } if (rng.chance(.3)) R(x + 3, h - bh - 3, bw - 6, 3, c); if (rng.chance(.15)) PG([[x, h - bh], [x + bw / 2, h - bh - bw * .7], [x + bw, h - bh]], c); }
        else if (o.plano) { /* La Habana: azoteas planas con pretil, tanque o antena */ R(x - 1, h - bh - 1, bw + 1, 2, c2); const q = rng.i(0, 5), a = x + rng.i(3, bw - 9); if (q < 2) { R(a, h - bh - 7, 6, 5, c); R(a + 1, h - bh - 2, 1, 2, c); R(a + 4, h - bh - 2, 1, 2, c); } else if (q === 2) { R(a + 2, h - bh - 10, 1, 9, c); R(a, h - bh - 8, 5, 1, c); } }
        else if (k === 'low') { if (rng.chance(.7)) PG([[x - 1, h - bh], [x + bw / 2, h - bh - rng.i(5, 10)], [x + bw + 1, h - bh]], dk(c, .1)); if (rng.chance(.4)) R(x + rng.i(2, bw - 4), h - bh - 7, 3, 7, c); }
        else { if (rng.chance(.45)) { const dw = min(bw - 4, 14); EB(x + fl((bw - dw) / 2), h - bh - fl(dw / 2), dw, dw, c); R(x + fl(bw / 2), h - bh - fl(dw / 2) - 4, 1, 4, c); } if (rng.chance(.25)) { const mx = x + rng.i(2, bw - 3); R(mx, h - bh - 22, 3, 22, c); PG([[mx - 1, h - bh - 22], [mx + 1.5, h - bh - 28], [mx + 4, h - bh - 22]], c); } }
        for (let yy = h - bh + 3; yy < h - 3; yy += 5) for (let xx = x + 2; xx < x + bw - 2; xx += 4) if (rng.chance(lit ? .45 : .22)) { lights.push([xx,yy]); R(xx, yy, 2, 2, lit ? (rng.chance(.7) ? '#ffd978' : '#8ff0ff') : c2); }
        x += bw + (k === 'city' ? rng.i(0, 2) : rng.i(0, 5));
      }
    } else if (k === 'hills' || k === 'dunes' || k === 'mount' || k === 'ice') {
      const a1 = rng() * 6, a2 = rng() * 6, amp = k === 'mount' || k === 'ice' ? .42 : .22;
      const prof = x => { const t = x / w * PI * 2; let v = .45 + amp * (sin(t * 2 + a1) * .5 + sin(t * 5 + a2) * .25 + sin(t * 9 + a1) * .12); if (k === 'mount' || k === 'ice') v += abs(sin(t * 3.5 + a2)) * .2 - .1; return h - fl(h * clamp(v, .08, .98)); };
      for (let x = 0; x < w; x++) {
        const y = prof(x); R(x, y, 1, h - y, c);
        if (k === 'mount' && y < h * .42) R(x, y, 1, min(h * .42 - y, 5 + (x * 7 % 3)), o.cap || '#fff');
        if (k === 'ice') { R(x, y, 1, 2, '#fff'); if (x % 9 === 0) R(x, y - 4, 1, 4, c2); }
        if (k === 'dunes' && (x + y) % 5 === 0) P(x, y + 2, c2);
        if (k === 'hills') { if (x % 3 === 0 && rng.chance(.5)) R(x, y - 1, 2, 2, c2); if (o.houses && rng.chance(.04)) { R(x, y - 5, 5, 5, o.houses); R(x, y - 6, 5, 1, dk(o.houses, .3)); P(x + 2, y - 3, c); } }
      }
    } else if (k === 'trees' || k === 'palms' || k === 'pines' || k === 'dead' || k === 'candy' || k === 'coral') {
      R(0, h - 6, w, 6, c);
      for (let x = 4; x < w - 8; x += rng.i(11, 24)) {
        const th = rng.i(fl(h * .3), fl(h * .75));
        if (k === 'trees') { R(x, h - th, 2, th, c); EB(x - 7, h - th - 8, 16, 14, c); EB(x - 3, h - th - 12, 10, 8, c); P(x - 3, h - th - 5, c2); P(x + 2, h - th - 8, c2); }
        else if (k === 'palms') { L(x, h, x + 2, h - th, c, 2); for (let a = 0; a < 6; a++) { const an = -PI * .1 - a * PI * .16, ex = x + 2 + cos(an) * 11, ey = h - th + sin(an) * 6 - 2; L(x + 2, h - th, ex, ey, c, 2); L(ex, ey, ex + (ex > x ? 2 : -2), ey + 4, c); } }
        else if (k === 'pines') { R(x, h - th, 2, th, c); for (let j = 0; j < th - 6; j += 5) PG([[x - 2 - j * .35, h - th + j + 7], [x + 1, h - th + j - 2], [x + 4 + j * .35, h - th + j + 7]], c); if (o.cap) for (let j = 0; j < th - 6; j += 5) R(x, h - th + j - 1, 2, 2, o.cap); }
        else if (k === 'dead') { L(x, h, x, h - th, c, 2); L(x, h - th * .6, x - 6, h - th * .9, c); L(x, h - th * .5, x + 7, h - th * .8, c); L(x - 6, h - th * .9, x - 8, h - th * 1.05, c); L(x + 7, h - th * .8, x + 9, h - th, c); if (rng.chance(.4)) { R(x + 9, h - 14, 5, 9, c); EB(x + 9, h - 17, 5, 6, c); } }
        else if (k === 'candy') { R(x, h - th, 2, th, c2); EB(x - 5, h - th - 9, 12, 12, (i, j) => (fl(sqrt((i - 6) * (i - 6) + (j - 6) * (j - 6))) % 3 === 0) ? c2 : c); }
        else { for (let b = 0; b < 4; b++) { const an = -PI / 2 + (b - 1.5) * .5; L(x, h, x + cos(an) * th * .7, h + sin(an) * th * .7, c, 2 + (b % 2)); EB(x + cos(an) * th * .7 - 2, h + sin(an) * th * .7 - 2, 5, 5, b % 2 ? c2 : c); } }
      }
    } else if (k === 'sea') {
      R(0, h - (o.h || 26), w, o.h || 26, c); for (let n = 0; n < 60; n++) R(rng.i(0, w - 6), h - rng.i(2, (o.h || 26) - 2), rng.i(3, 7), 1, c2);
      for (let n = 0; n < (o.boats ?? 3); n++) { const x = rng.i(10, w - 30), y = h - (o.h || 26) + rng.i(-1, 6); PG([[x, y], [x + 14, y], [x + 11, y + 4], [x + 3, y + 4]], o.boat || dk(c, .3)); R(x + 6, y - 9, 1, 9, o.boat || dk(c, .3)); PG([[x + 7, y - 9], [x + 13, y - 2], [x + 7, y - 2]], o.sail || '#fff4d8'); }
    } else if (k === 'clouds') {
      for (let x = -10; x < w; x += rng.i(14, 26)) { const r = rng.i(8, 18); EB(x, h - r - rng.i(0, 10), r * 2, r * 2, c); } R(0, h - 8, w, 8, c);
      for (let x = 0; x < w; x += rng.i(20, 40)) EB(x, h - rng.i(10, 22), rng.i(10, 18), 6, c2);
    } else if (k === 'crater') {
      for (let x = 0; x < w; x++) { const y = h - fl(h * (.28 + .08 * sin(x / w * PI * 4) + .04 * sin(x / w * PI * 14))); R(x, y, 1, h - y, c); P(x, y, c2); }
      for (let n = 0; n < 9; n++) { const x = rng.i(6, w - 20), y = h - rng.i(4, fl(h * .22)), r = rng.i(5, 12); EB(x, y, r, fl(r / 3) + 1, dk(c, .22)); R(x + 1, y, r - 2, 1, c2); }
    }
    if (o.extra) o.extra(w, h, rng, c, c2);
  });
  if(lights.length)strip.lamps=draw(w,h,()=>lights.forEach(([x,y],i)=>{if(i%3)R(x,y,2,2,i%5?'#ffda79':'#bffaff')}));
  return strip;
}

/* ---- suelo: vereda + cordón + calle (baldosa repetible de 64 px) ---- */
function buildGround(T) {
  const bh = H - GY, [wk, wc, wc2] = T.walk, [rk, rcol, rc2] = T.road, w = 64;
  return draw(w, bh, () => {
    const d = wc2 || dk(wc, .16), l = lt(wc, .22);
    R(0, 0, w, 11, wc);
    switch (wk) {
      case 'slab': for (let x = 0; x < w; x += 16) R(x, 1, 1, 10, d); R(0, 6, w, 1, d); for (let x = 8; x < w; x += 16) R(x, 6, 1, 5, d); break;
      case 'cobble': for (let j = 0; j < 3; j++) for (let x = (j % 2) * 3; x < w; x += 6) { R(x, 2 + j * 3, 5, 2, j % 2 ? l : wc); P(x + 5, 2 + j * 3, d); R(x, 4 + j * 3, 6, 1, d); } break;
      case 'wave': RF(0, 1, w, 10, (i, j) => ((j + rd(sin(i / 64 * PI * 8) * 1.6)) % 4 < 2) ? d : null); break;
      case 'vainilla': for (let x = 0; x < w; x += 8) { R(x, 1, 1, 10, d); for (let j = 2; j < 10; j += 2) R(x + 2, j, 5, 1, mix(wc, d, .5)); } break;
      case 'brick': for (let j = 0; j < 3; j++) { R(0, 3 + j * 3, w, 1, d); for (let x = (j % 2) * 4; x < w; x += 8) R(x, 1 + j * 3, 1, 3, d); } break;
      case 'wood': for (let x = 0; x < w; x += 5) { R(x, 1, 1, 10, d); if ((x / 5) % 3 === 0) P(x + 2, 5, d); } break;
      case 'sand': case 'snow': case 'moon': case 'candy': case 'seabed': { const rng = RNG(9); for (let n = 0; n < 40; n++) P(rng.i(0, w - 1), rng.i(2, 10), rng.chance(.5) ? d : l); if (wk === 'candy') for (let n = 0; n < 14; n++) P(rng.i(0, w - 1), rng.i(2, 9), rng.pick(['#ff5a9a', '#59d0ff', '#ffe94d', '#8dff8a'])); if (wk === 'moon') for (let n = 0; n < 3; n++) { const x = rng.i(3, w - 12); EB(x, rng.i(3, 7), 8, 3, d); } break; }
      case 'ice': for (let n = 0; n < 9; n++) L((n * 13) % w, 2 + (n * 5) % 7, (n * 13) % w + 5, 4 + (n * 5) % 7, l); R(0, 9, w, 2, d); break;
      case 'grass': for (let x = 0; x < w; x += 2) R(x, 0, 1, 2 + (x * 7 % 3), l); break;
      case 'stone': for (let x = 0; x < w; x += 11) { EB(x + 1, 2, 9, 8, l); EB(x + 2, 3, 7, 6, mix(wc, l, .5)); } break;
      case 'cloud': for (let x = 0; x < w; x += 8) EB(x - 2, 6, 12, 8, d); break;
    }
    R(0, 0, w, 1, T.snow ? '#fff' : l); if (T.snow) { R(0, 1, w, 1, '#fff'); for (let x = 0; x < w; x += 5) P(x + (x % 3), 2, '#fff'); }
    R(0, 11, w, 1, lt(d, .1)); R(0, 12, w, 2, dk(d, .2));
    const y0 = 14, hh = bh - y0; R(0, y0, w, hh, rcol);
    const rd2 = rc2 || dk(rcol, .15), rl = lt(rcol, .15), rng = RNG(5);
    switch (rk) {
      case 'asphalt': for (let n = 0; n < 50; n++) P(rng.i(0, w - 1), y0 + rng.i(0, hh - 1), rng.chance(.5) ? rd2 : rl); R(0, y0 + min(hh - 4, 16), 14, 2, '#f4e9c0'); R(32, y0 + min(hh - 4, 16), 14, 2, '#f4e9c0'); if (hh > 44) { R(0, y0 + 40, w, 1, rl); } break;
      case 'tram': for (let n = 0; n < 40; n++) P(rng.i(0, w - 1), y0 + rng.i(0, hh - 1), rd2); R(0, y0 + 6, w, 1, '#c9c4d6'); R(0, y0 + 14, w, 1, '#c9c4d6'); for (let x = 0; x < w; x += 8) R(x, y0 + 5, 2, 11, rd2); break;
      case 'cobble': for (let j = 0; j < hh; j += 4) for (let x = (j / 4 % 2) * 3; x < w; x += 6) { R(x, y0 + j, 5, 3, (x + j) % 12 ? rcol : rl); R(x, y0 + j + 3, 6, 1, rd2); } break;
      case 'sand': for (let n = 0; n < 70; n++) P(rng.i(0, w - 1), y0 + rng.i(0, hh - 1), rng.chance(.5) ? rd2 : rl); break;
      case 'snow': for (let n = 0; n < 30; n++) R(rng.i(0, w - 4), y0 + rng.i(1, hh - 1), rng.i(2, 5), 1, rd2); break;
      case 'water': case 'sea': for (let j = 3; j < hh; j += 5) for (let x = (j * 3) % 11; x < w; x += 16) R(x, y0 + j, 6, 1, rl); R(0, y0, w, 2, rd2); break;
      case 'dirt': for (let n = 0; n < 60; n++) R(rng.i(0, w - 3), y0 + rng.i(0, hh - 1), rng.i(1, 3), 1, rng.chance(.5) ? rd2 : rl); break;
      case 'grass': for (let n = 0; n < 60; n++) R(rng.i(0, w - 1), y0 + rng.i(0, hh - 2), 1, 2, rng.chance(.5) ? rd2 : rl); break;
      case 'void': g.clearRect(0, y0 + 6, w, hh); for (let x = 0; x < w; x += 4) R(x, y0 + 6, 3, 2 + (x * 5 % 4), rcol); break;
      case 'ice': for (let n = 0; n < 12; n++) L(rng.i(0, w - 8), y0 + rng.i(2, hh - 3), rng.i(8, w - 1), y0 + rng.i(2, hh - 3), rl); break;
    }
    if (bh > 70 && rk !== 'void' && rk !== 'water' && rk !== 'sea') { const y1 = min(bh - 20, 58); R(0, y1, w, 2, lt(d, .1)); R(0, y1 + 2, w, bh - y1, dk(wc, .32)); for (let x = 0; x < w; x += 16) R(x, y1 + 2, 1, bh, dk(wc, .42)); DI(0, bh - 30, w, 30, dk(wc, .5)); }
  });
}

/* ---- objetos de plaza: devuelven {cv,w,plats,deco} con base en y=cv.height ---- */
const PP = {
  tree(o, rng) {
    const k = o.tk || 'round', th = o.h || rng.i(40, 50), w = k === 'palm' ? 46 : k === 'cone' ? 18 : 34, cols = o.c, tr = o.trunk || '#6a4a3a';
    const cv = draw(w, th + 16, (cw, ch) => {
      const cx = fl(w / 2);
      if (k === 'palm') { L(cx - 2, ch, cx + 1, ch - th, tr, 3); for (let j = 4; j < th; j += 4) R(cx - 2 + fl(j * 3 / th), ch - j, 3, 1, dk(tr, .2)); for (let a = 0; a < 7; a++) { const an = -PI * .05 - a * PI * .15, ex = cx + 1 + cos(an) * 15, ey = ch - th + sin(an) * 8 - 3; L(cx + 1, ch - th, ex, ey, cols[a % cols.length], 2); L(ex, ey, ex + (ex > cx ? 3 : -3), ey + 6, cols[a % cols.length], 2); } if (o.coco) { EB(cx - 2, ch - th + 1, 4, 4, '#8a5a3c'); EB(cx + 2, ch - th + 2, 4, 4, '#6a4028'); } }
      else if (k === 'cone') { R(cx - 1, ch - 6, 3, 6, tr); for (let j = 0; j < th - 6; j++) { const hw = 1 + j * 7 / (th - 6); R(cx - hw + (o.wob && j % 6 < 3 ? 1 : 0), ch - th + j, hw * 2 + 1, 1, cols[fl(j / 5) % cols.length]); } if (o.star) { P(cx, ch - th - 2, GOLD); R(cx - 1, ch - th - 1, 3, 1, GOLD); } if (o.balls) for (let n = 0; n < 9; n++) P(cx + rng.i(-5, 5) * (n / 9), ch - th + 6 + n * fl((th - 12) / 9), rng.pick(['#ff5a5a', '#ffe94d', '#59a8ff'])); if (o.cap) for (let j = 0; j < th - 6; j += 6) R(cx - 1 - j * 7 / (th - 6), ch - th + j, 2 + j * 14 / (th - 6), 2, o.cap); }
      else {
        R(cx - 2, ch - th + 8, 4, th - 8, tr); R(cx - 2, ch - th + 8, 1, th - 8, lt(tr, .2)); L(cx, ch - th + 16, cx - 8, ch - th + 6, tr, 2); L(cx, ch - th + 14, cx + 8, ch - th + 5, tr, 2);
        if (k !== 'bare') { const bl = k === 'flat' ? [[0, 3, 34, 13]] : [[2, 6, 16, 14], [14, 5, 18, 14], [7, 0, 20, 16]]; for (const [x, y, ww, hh] of bl) EB(x, ch - th - 4 + y, ww, hh, (i, j) => { const v = (i * 7 + j * 13 + (i * j) % 5) % 9; return j < 2 ? cols[2 % cols.length] : v < 2 ? cols[1 % cols.length] : v === 4 && o.fl ? o.fl : cols[0]; }); }
        else { L(cx - 8, ch - th + 6, cx - 11, ch - th - 2, tr); L(cx + 8, ch - th + 5, cx + 12, ch - th - 3, tr); L(cx, ch - th + 8, cx + 1, ch - th - 4, tr, 2); }
      }
    });
    const plats = (k === 'round' || k === 'flat') ? [{ x0: 5, x1: w - 5, h: th + 2, k: 'tree' }] : [];
    return { cv, w, plats };
  },
  stall(o, rng) {
    const w = max(o.w || 38, o.who && o.sign ? tw(o.sign) + 26 : 0), cols = o.c || ['#e8455a', '#fff4d8']; // que quien atiende no tape el cartel
    const cv = draw(w, 40, (cw, ch) => {
      R(2, ch - 28, 1, 28, '#5a4a52'); R(w - 3, ch - 28, 1, 28, '#5a4a52');
      R(1, ch - 14, w - 2, 14, o.body || '#8a5a3c'); R(1, ch - 14, w - 2, 2, lt(o.body || '#8a5a3c', .25)); for (let x = 3; x < w - 2; x += 4) R(x, ch - 11, 1, 11, dk(o.body || '#8a5a3c', .18));
      const gd = o.goods || ['#ff9a2a', '#e8455a', '#7ad06a', '#ffe94d']; for (let x = 3; x < w - 5; x += 4) { EB(x, ch - 18, 4, 4, gd[(x >> 2) % gd.length]); if (o.tall) R(x + 1, ch - 23, 2, 6, gd[(x >> 2) % gd.length]); }
      if (o.sign) { const bh = max(8, th(o.sign) + 2); R(4, ch - 2 - bh, tw(o.sign) + 4, bh, '#fff4d8'); txt(o.sign, 6, ch - 2 - bh + ce((bh - 5) / 2), '#5a3a2a'); }
      drawAwning(0, w, ch - 30, cols, o.awnK); R(0, ch - 30, w, 1, o.edge || CREAM);
      if (o.who) { const p = mkPerson(o.who)[0], hh = p.height - 4; let y = ch - hh; for (const [a, n] of [[0, 20], [21, 2], [26, p.height - 26]]) { g.drawImage(p, 0, a, p.width, n, w - 17, y, p.width, n); y += n; } } // quien atiende: apoyado en el piso y 4 px más bajo (se le sacan filas del torso y de las piernas, sin deformarlo)
    });
    return { cv, w, plats: [{ x0: 0, x1: w, h: 30, k: 'awn' }] };
  },
  kiosk(o, rng) {
    const w = o.w || 28, c = o.c || '#3f8a5a';
    const cv = draw(w, 44, (cw, ch) => {
      R(2, ch - 32, w - 4, 32, c); R(2, ch - 32, 1, 32, lt(c, .25)); R(4, ch - 26, w - 8, 12, '#2b2440');
      for (let j = 0; j < 3; j++) for (let x = 5; x < w - 6; x += 4) R(x, ch - 25 + j * 4, 3, 3, ['#fff', '#ffe94d', '#ff8fab', '#7cc8ff', '#ff9a2a'][(x + j) % 5]);
      R(4, ch - 12, w - 8, 1, lt(c, .3)); if (o.sign) txt(o.sign, w / 2, ch - 10, o.signC || '#ffe9a8', 1, .5);
      PG([[0, ch - 32], [3, ch - 36], [w - 3, ch - 36], [w, ch - 32]], dk(c, .25)); R(3, ch - 36, w - 6, 1, o.edge || CREAM);
    });
    return { cv, w, plats: [{ x0: 3, x1: w - 3, h: 36, k: 'roof' }] };
  },
  lamp(o) {
    const k = ['classic', 'globe', 'lantern', 'arm', 'candy'][o.lk || 0], c = o.c || '#2f2a45', h = o.h || 44;
    const cv = draw(15, h + 4, (cw, ch) => {
      R(7, ch - h + 6, 1, h - 6, c); R(6, ch - 4, 3, 4, c); R(5, ch - 1, 5, 1, c);
      if (k === 'classic') { R(5, ch - h, 5, 6, '#ffe9a0'); R(4, ch - h - 1, 7, 1, c); R(6, ch - h - 3, 3, 2, c); R(4, ch - h + 6, 7, 1, c); P(7, ch - h + 2, '#fff'); }
      else if (k === 'globe') { EB(4, ch - h, 7, 7, '#fff4d8'); EB(0, ch - h + 6, 5, 5, '#fff4d8'); EB(10, ch - h + 6, 5, 5, '#fff4d8'); R(2, ch - h + 11, 11, 1, c); }
      else if (k === 'lantern') { R(4, ch - h, 7, 9, o.lc || '#e03a3a'); R(4, ch - h, 7, 1, GOLD); R(4, ch - h + 8, 7, 1, GOLD); R(6, ch - h + 2, 3, 5, '#ffd070'); }
      else if (k === 'arm') { R(7, ch - h + 6, 7, 1, c); R(12, ch - h + 7, 3, 3, '#ffe9a0'); }
      else if (k === 'candy') { for (let j = 0; j < h - 4; j += 2) R(7, ch - h + 6 + j, 1, 1, '#fff'); L(7, ch - h + 6, 11, ch - h + 2, '#e8455a'); L(11, ch - h + 2, 13, ch - h + 6, '#e8455a'); }
    });
    return { cv, w: 15, plats: [] };
  },
  gate(o) {
    const k = o.gk || 'torii', c = o.c || '#e03a3a', w = o.w || 46;
    const cv = draw(w, 58, (cw, ch) => {
      if (k === 'torii') { R(6, ch - 44, 4, 44, c); R(w - 10, ch - 44, 4, 44, c); R(3, ch - 38, w - 6, 3, c); R(0, ch - 48, w, 4, dk(c, .1)); R(0, ch - 49, w, 1, o.edge || CREAM); R(0, ch - 49, 2, 2, '#2b2440'); R(w - 2, ch - 49, 2, 2, '#2b2440'); R(5, ch - 3, 6, 3, '#2b2440'); R(w - 11, ch - 3, 6, 3, '#2b2440'); R(fl(w / 2) - 2, ch - 44, 4, 6, c); }
      else if (k === 'paifang') { for (const x of [4, w - 8]) { R(x, ch - 40, 4, 40, c); R(x - 1, ch - 4, 6, 4, '#c9c4d6'); } R(2, ch - 40, w - 4, 6, '#3f66c4'); for (let x = 4; x < w - 4; x += 4) P(x, ch - 37, GOLD); RF(0, ch - 48, w, 7, (i, j) => (i + j * 2) % 4 === 0 ? '#2f7a5a' : '#3fae7a'); R(0, ch - 49, w, 1, o.edge || CREAM); P(0, ch - 50, '#3fae7a'); P(w - 1, ch - 50, '#3fae7a'); }
      else if (k === 'arch') { R(2, ch - 44, 8, 44, c); R(w - 10, ch - 44, 8, 44, c); R(2, ch - 48, w - 4, 10, c); EB(10, ch - 40, w - 20, 16, '#00000000'); R(0, ch - 49, w, 2, lt(c, .2)); R(0, ch - 50, w, 1, o.edge || CREAM); for (let x = 4; x < w - 4; x += 5) R(x, ch - 44, 2, 3, dk(c, .2)); }
      else if (k === 'goal') { R(2, ch - 30, 2, 30, '#fff'); R(w - 4, ch - 30, 2, 30, '#fff'); R(2, ch - 31, w - 4, 2, '#fff'); for (let x = 5; x < w - 4; x += 4) R(x, ch - 29, 1, 29, '#ffffff55'); for (let y = 4; y < 30; y += 4) R(4, ch - y, w - 8, 1, '#ffffff55'); R(2, ch - 32, w - 4, 1, o.edge || CREAM); }
    });
    return { cv, w, plats: [{ x0: 0, x1: w, h: k === 'arch' ? 50 : k === 'goal' ? 32 : 49, k: 'gate' }] };
  },
  statue(o) {
    const w = o.w || 24, c = o.c || '#b8b8c8';
    const cv = draw(w, 60, (cw, ch) => { R(3, ch - 14, w - 6, 14, c); R(1, ch - 16, w - 2, 3, lt(c, .2)); R(1, ch - 3, w - 2, 3, dk(c, .2)); R(5, ch - 11, w - 10, 6, dk(c, .12)); g.save(); g.translate(fl(w / 2), ch - 16); (o.fig || (() => { R(-2, -18, 5, 18, o.fc || '#6a8a7a'); EB(-3, -24, 7, 7, o.fc || '#6a8a7a'); R(3, -16, 5, 2, o.fc || '#6a8a7a'); }))(); g.restore(); });
    return { cv, w, plats: [] };
  },
  fountain(o) {
    const w = 44, c = o.c || '#c9c4d6';
    const cv = draw(w, 34, (cw, ch) => { EB(0, ch - 10, w, 10, c); R(2, ch - 8, w - 4, 3, '#7cc8ff'); R(2, ch - 8, w - 4, 1, '#bfeaff'); R(19, ch - 22, 6, 14, c); EB(12, ch - 24, 20, 6, c); R(14, ch - 23, 16, 2, '#7cc8ff'); R(21, ch - 30, 2, 8, c); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) P(22 + s * i * 1.3, ch - 30 + i * i * .22, '#bfeaff'); });
    return { cv, w, plats: [] };
  },
  tower(o) {
    const w = 30, c = o.c || '#ff8fb0', c2 = o.c2 || '#59d0ff';
    const cv = draw(w, 52, (cw, ch) => { L(4, ch, 8, ch - 22, '#fff4d8', 2); L(w - 5, ch, w - 9, ch - 22, '#fff4d8', 2); L(5, ch - 6, w - 6, ch - 16, '#fff4d8'); R(3, ch - 24, w - 6, 3, c2); R(4, ch - 38, w - 8, 14, c); R(4, ch - 38, w - 8, 2, lt(c, .3)); R(8, ch - 34, 6, 6, '#bfe6ff'); R(17, ch - 34, 6, 10, dk(c, .3)); PG([[1, ch - 38], [5, ch - 43], [w - 5, ch - 43], [w - 1, ch - 38]], c2); R(5, ch - 43, w - 10, 1, o.edge || CREAM); R(fl(w / 2), ch - 50, 1, 7, '#fff4d8'); R(fl(w / 2) + 1, ch - 50, 5, 3, '#e8455a'); });
    return { cv, w, plats: [{ x0: 5, x1: w - 5, h: 43, k: 'roof' }] };
  },
  umbrella(o, rng) {
    const w = 34, cs = o.c || ['#ff5a6a', '#fff'];
    const cv = draw(w, 40, (cw, ch) => { R(16, ch - 26, 1, 26, '#e9e6ef'); for (let i = 0; i < w; i++) { const hh = fl(sqrt(max(0, 1 - ((i - w / 2 + .5) / (w / 2)) ** 2)) * 9); R(i, ch - 26 - hh + 9 - 9, 1, hh + 1, cs[fl(i / 5) % cs.length]); } R(0, ch - 26, w, 1, dk(cs[0], .2)); R(8, ch - 35 + 9 - 9 - 0, 0, 0, '#fff'); if (o.chair) { R(4, ch - 6, 12, 2, o.chair); R(3, ch - 10, 2, 6, o.chair); R(4, ch - 4, 1, 4, '#5a4a52'); R(14, ch - 4, 1, 4, '#5a4a52'); } R(10, ch - 35, 14, 1, o.edge || CREAM); });
    return { cv, w, plats: [{ x0: 10, x1: 24, h: 35, k: 'umb' }] };
  },
  // bloque genérico pisable: coral, hielo, bloque de juguete, roca, hongo, nube, caramelo
  rock(o, rng) {
    const w = o.w || rng.i(24, 40), hh = o.h || rng.pick([20, 30, 36]), cs = o.c, k = o.rk || 'blob';
    const cv = draw(w, hh + 8, (cw, ch) => {
      if (k === 'block') { R(0, ch - hh, w, hh, cs[0]); R(0, ch - hh, w, 2, lt(cs[0], .3)); R(w - 2, ch - hh, 2, hh, dk(cs[0], .2)); R(3, ch - hh + 4, w - 6, hh - 8, cs[1] || lt(cs[0], .15)); if (o.letter) txt(o.letter, w / 2, ch - hh / 2 - 3, cs[2] || '#fff', 2, .5); }
      else if (k === 'mush') { R(fl(w / 2) - 3, ch - hh + 6, 6, hh - 6, '#fff4d8'); EB(0, ch - hh, w, 16, (i, j) => j > 8 ? null : ((i * 5 + j * 3) % 11 < 2 ? '#fff' : cs[0])); R(2, ch - hh + 8, w - 4, 1, dk(cs[0], .25)); }
      else if (k === 'cloud') { EB(0, ch - hh, w, 12, '#fff'); EB(4, ch - hh - 3, w * .5, 10, '#fff'); EB(w * .4, ch - hh - 2, w * .5, 10, '#fff'); R(3, ch - hh + 8, w - 6, 3, cs[0]); }
      else { EB(0, ch - hh, w, hh * 2, (i, j) => j >= hh ? null : ((i * 7 + j * 11) % 13 < 2 ? cs[1] || lt(cs[0], .2) : (i + j * 2) % 17 === 0 ? (cs[2] || dk(cs[0], .2)) : cs[0])); R(fl(w * .18), ch - hh, fl(w * .64), 1, lt(cs[0], .35)); if (o.cap) { EB(fl(w * .1), ch - hh - 1, fl(w * .8), 6, o.cap); } }
      R(fl(w * .16), ch - hh - (k === 'cloud' ? 3 : 0), fl(w * .68), 1, o.edge || CREAM);
    });
    return { cv, w, plats: [{ x0: fl(w * .14), x1: fl(w * .86), h: hh + (k === 'cloud' ? 3 : 0), k: 'rock', bounce: o.bounce }] };
  },
  bench(o) { const c = o.c || '#3f8a5a'; return { cv: draw(22, 14, (w, ch) => { R(1, ch - 12, 20, 2, c); R(1, ch - 9, 20, 2, c); R(0, ch - 6, 22, 2, lt(c, .15)); R(2, ch - 4, 1, 4, '#3a3348'); R(19, ch - 4, 1, 4, '#3a3348'); R(2, ch - 12, 1, 8, '#3a3348'); R(19, ch - 12, 1, 8, '#3a3348'); }), w: 22, plats: [] }; },
  deco(o) { const s = o.spr(); return { cv: s, w: s.width, plats: [] }; },
  // pieza a medida de una ciudad: o.d(w, base) la dibuja; o.pl = [[x0, x1, altura]] son los lugares pisables (se marcan con el borde claro)
  custom(o) { const cv = draw(o.w, o.h, (w, ch) => { o.d(w, ch, o); for (const [x0, x1, hh] of o.pl || []) R(x0, ch - hh, x1 - x0, 1, o.edge || CREAM); }); return { cv, w: o.w, plats: (o.pl || []).map(([x0, x1, hh]) => ({ x0, x1, h: hh, k: 'prop' })) }; }
};

/* ---- partículas de ambiente ---- */
let amb = [];
function initAmb(T) {
  amb = []; const a = T.amb; if (!a) return;
  const n = rd((a[2] || 24) * W * H / 70000);
  for (let i = 0; i < n; i++) amb.push({ x: rand() * W, y: rand() * H, p: rand() * 6.28, s: .6 + rand() * .8, c: pick(a[1]) });
}
function drawAmb(T, t, dt, scroll) {
  const a = T.amb; if (!a) return; const k = a[0];
  for (const p of amb) {
    let vx = -scroll * .5, vy = 0;
    if (k === 'petal' || k === 'leaf' || k === 'confetti') { vx -= 8 * p.s; vy = 14 * p.s; p.x += sin(t * 2 + p.p) * .3; }
    else if (k === 'snow') { vx -= 5; vy = 22 * p.s; p.x += sin(t * 1.5 + p.p) * .25; }
    else if (k === 'rain') { vx -= 50; vy = 230 * p.s; }
    else if (k === 'dust') { vx -= 26 * p.s; vy = sin(t + p.p) * 3; }
    else if (k === 'bubble') { vy = -16 * p.s; p.x += sin(t * 2 + p.p) * .3; }
    else if (k === 'firefly' || k === 'spark') { vx += cos(t * .7 + p.p) * 6; vy = sin(t * .9 + p.p * 2) * 6; }
    else if (k === 'ember') { vy = -20 * p.s; vx -= 4; }
    p.x += vx * dt; p.y += vy * dt;
    if (p.x < -4) p.x += W + 8; if (p.x > W + 4) p.x -= W + 8; if (p.y > H + 4) p.y -= H + 8; if (p.y < -4) p.y += H + 8;
    if (k === 'rain') { g.fillStyle = p.c; g.fillRect(rd(p.x), rd(p.y), 1, 3); g.fillRect(rd(p.x) - 1, rd(p.y) + 3, 1, 2); }
    else if (k === 'petal' || k === 'leaf') { const w = sin(t * 4 + p.p) > 0 ? 2 : 1; R(p.x, p.y, w, 3 - w, p.c); }
    else if (k === 'confetti') R(p.x, p.y, 1, 2, p.c);
    else if (k === 'firefly' || k === 'spark') { if (sin(t * 3 + p.p * 5) > -.2) { P(p.x, p.y, p.c); if (sin(t * 3 + p.p * 5) > .7) { P(p.x - 1, p.y, p.c); P(p.x + 1, p.y, p.c); P(p.x, p.y - 1, p.c); P(p.x, p.y + 1, p.c); } } }
    else if (k === 'bubble') { P(p.x, p.y, p.c); P(p.x + 1, p.y - 1, p.c); if (p.s > 1) { P(p.x + 1, p.y, p.c); P(p.x, p.y - 1, '#fff'); } }
    else P(p.x, p.y, p.c);
  }
}
