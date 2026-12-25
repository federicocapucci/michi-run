'use strict';
/* ============ Fachadas: edificios con pisos, ventanas, balcones, toldos y techos ============
   Todo lo que tiene una línea clara arriba se puede pisar. Alturas: planta baja 30 px, pisos de 28 px. */
const FL0 = 30, FLH = 28, flY = k => FL0 + FLH * k;
const ROOFX = { flat: 2, cornice: 3, tile: 4, pagoda: 8, thatch: 4, crenel: 6, mansard: 24, gable: 24, step: 30, bell: 30, dome: 24, onion: 38, spire: 40, none: 1, snowgable: 24 };

function wallFill(kind, x, y, w, h, c, rng) {
  R(x, y, w, h, c);
  const d = dk(c, .13), l = lt(c, .14);
  switch (kind) {
    case 'brick': for (let j = 3; j < h; j += 4) { R(x, y + j, w, 1, d); for (let i = ((j >> 2) & 1) * 4; i < w; i += 8) R(x + i, y + j - 3, 1, 3, d); } break;
    case 'stone': for (let j = 5; j < h; j += 6) { R(x, y + j, w, 1, d); for (let i = (fl(j / 6) & 1) * 5 + 2; i < w; i += 10) R(x + i, y + j - 5, 1, 5, d); } for (let n = 0; n < w * h / 200; n++) R(x + rng.i(0, w - 3), y + rng.i(0, h - 2), 2, 1, l); break;
    case 'woodH': for (let j = 3; j < h; j += 4) R(x, y + j, w, 1, d); for (let n = 0; n < w * h / 110; n++) R(x + rng.i(0, max(0, w - 5)), y + rng.i(0, h - 1), rng.i(2, 4), 1, l); break;
    case 'woodV': for (let i = 0; i < w; i += 4) { R(x + i, y, 1, h, d); if ((i >> 2) & 1) R(x + i + 1, y, 3, h, l); } break;
    case 'metal': for (let i = 0; i < w; i += 2) R(x + i, y, 1, h, (i >> 1) & 1 ? d : l); break;
    case 'tile': RF(x, y, w, h, (i, j) => { const a = i % 6, b = j % 6; return (a === 0 || b === 0) ? l : ((a === 3 && b === 3) || (a + b === 6 && a > 1 && a < 5) || (a === b && a > 1 && a < 5)) ? d : null; }); break;
    case 'adobe': for (let n = 0; n < w * h / 50; n++) R(x + rng.i(0, max(0, w - 3)), y + rng.i(0, h - 2), rng.i(1, 3), 1, rng.chance(.5) ? d : l); break;
    case 'glass': for (let j = 0; j < h; j += 7) { R(x, y + j, w, 1, d); } for (let i = 0; i < w; i += 6) R(x + i, y, 1, h, d); for (let j = 0; j < h; j += 7) for (let i = 0; i < w; i += 6) if (rng.chance(.3)) R(x + i + 1, y + j + 1, 5, 6, rng.chance(.5) ? l : lt(c, .3)); break;
    case 'panel': for (let j = 0; j < h; j += 9) R(x, y + j, w, 1, d); for (let i = 0; i < w; i += 12) R(x + i, y, 1, h, d); for (let n = 0; n < w * h / 300; n++) P(x + rng.i(0, w - 1), y + rng.i(0, h - 1), l); break;
    default: for (let n = 0; n < w * h / 240; n++) { const pw = rng.i(3, 9); R(x + rng.i(0, max(0, w - pw)), y + rng.i(0, h - 3), pw, rng.i(1, 2), rng.chance(.5) ? mix(c, d, .5) : mix(c, l, .5)); }
  }
}
function drawWin(x, y, w, h, st, rng, o = {}) {
  const fr = o.frame || st.frame || CREAM, lit = rng.chance(st.lit || 0), gc = lit ? rng.pick(st.litC || ['#ffd978', '#ffe9a8', '#ffb86a']) : (st.glass || '#3b4f7a');
  const t = st.win || 'rect';
  if (t === 'shoji') {
    R(x - 1, y - 1, w + 2, h + 2, fr); R(x, y, w, h, lit ? '#ffe9b0' : '#f3e8cc');
    for (let i = 2; i < w; i += 3) R(x + i, y, 1, h, fr); for (let j = 3; j < h; j += 4) R(x, y + j, w, 1, fr); return;
  }
  if (t === 'round') { EB(x - 1, y - 1, w + 2, w + 2, fr); EB(x, y, w, w, gc); P(x + 2, y + 2, lt(gc, .5)); R(x + fl(w / 2), y, 1, w, fr); R(x, y + fl(w / 2), w, 1, fr); return; }
  if (t === 'arch') { EB(x - 1, y - fl(w / 2) - 1, w + 2, w + 2, fr); }
  R(x - 1, y - 1, w + 2, h + 2, fr);
  if (t === 'arch') EB(x, y - fl(w / 2), w, w, gc);
  R(x, y, w, h, gc);
  if (lit) { R(x, y, w, 2, lt(gc, .5)); if (rng.chance(.3)) { R(x + 2, y + h - 5, 3, 5, dk(gc, .55)); R(x + 2, y + h - 7, 3, 3, dk(gc, .55)); } }
  else {
    L(x + 1, y + min(h - 2, 5), x + min(w - 2, 4), y + 1, lt(gc, .35));
    if (rng.chance(st.curt ?? .45)) { const cc = rng.pick(st.curtC || ['#fff4d8', '#ffd9c8', '#d6ecff', '#ffe89a']); R(x, y, 2, h, cc); R(x + w - 2, y, 2, h, cc); R(x, y, w, 2, cc); }
  }
  if (t !== 'plain') { R(x + fl(w / 2), y, 1, h, fr); if (h > 9) R(x, y + fl(h * .4), w, 1, fr); }
  if (st.lintel) R(x - 2, y - 3, w + 4, 2, st.lintel);
  R(x - 2, y + h + 1, w + 4, 1, lt(fr, .2)); R(x - 2, y + h + 2, w + 4, 1, '#00000033');
  if (o.shutC) { const sc = o.shutC; R(x - 4, y - 1, 3, h + 2, sc); R(x + w + 1, y - 1, 3, h + 2, sc); for (let j = 1; j < h; j += 2) { R(x - 4, y + j, 3, 1, dk(sc, .22)); R(x + w + 1, y + j, 3, 1, dk(sc, .22)); } }
  if (o.box) { R(x - 2, y + h - 1, w + 4, 3, st.boxC || '#8a5a3a'); for (let i = 0; i < w + 4; i++) P(x - 2 + i, y + h - 2 - (i % 3 ? 0 : 1), i % 2 ? '#4fae5a' : rng.pick(st.flow || ['#ff5a7a', '#ffd23a', '#ff8fab', '#ffffff'])); }
}
function drawRail(x, y, w, kind, c) {
  if (kind === 'stone') { R(x, y, w, 2, c); for (let i = 1; i < w - 1; i += 3) { R(x + i, y + 2, 2, 5, c); P(x + i, y + 4, dk(c, .25)); } R(x, y + 7, w, 1, dk(c, .2)); }
  else if (kind === 'wood') { R(x, y, w, 2, c); for (let i = 0; i < w; i += 3) R(x + i, y + 2, 1, 6, dk(c, .1)); R(x, y + 5, w, 1, dk(c, .2)); }
  else if (kind === 'glass') { R(x, y, w, 1, c); R(x, y + 1, w, 7, '#cfeeff66'); R(x, y + 1, 1, 7, c); R(x + w - 1, y + 1, 1, 7, c); }
  else if (kind === 'solid') { R(x, y, w, 8, c); R(x, y + 2, w, 1, dk(c, .15)); R(x, y + 7, w, 1, dk(c, .3)); }
  else { R(x, y, w, 1, c); for (let i = 0; i < w; i += 2) R(x + i, y + 1, 1, 7, c); for (let i = 1; i < w - 2; i += 4) { P(x + i, y + 3, c); P(x + i + 2, y + 5, c); } }
}
function drawAwning(x0, x1, y, cols, kind) {
  const w = x1 - x0;
  R(x0 + 1, y + 7, w - 2, 3, '#0000002b');
  for (let i = 0; i < w; i++) {
    const s = fl(i / 3), c = cols[s % cols.length];
    R(x0 + i, y, 1, 3, lt(c, .22)); R(x0 + i, y + 3, 1, 3, c);
    if (kind === 'noren') R(x0 + i, y + 6, 1, 5 + (s % 3 === 0 ? -1 : 0), i % 9 === 8 ? null || dk(c, .3) : c);
    else if (kind === 'straw') R(x0 + i, y + 6, 1, (i * 7) % 3 + 1, dk(c, .15));
    else R(x0 + i, y + 6, 1, i % 3 === 1 ? 2 : 1, dk(c, .1));
  }
  R(x0, y + 3, w, 1, dk(cols[0], .28));
}
// planta baja de una tienda / casa
function drawDoor(cx, by, st, rng, dc) {
  const t = st.door || 'rect';
  if (t === 'arch') { EB(cx - 5, by - 23, 11, 11, st.frame || CREAM); R(cx - 5, by - 18, 11, 18, st.frame || CREAM); EB(cx - 4, by - 22, 9, 9, dc); R(cx - 4, by - 17, 9, 17, dc); }
  else { R(cx - 5, by - 21, 11, 21, st.frame || CREAM); R(cx - 4, by - 20, 9, 20, dc); }
  R(cx - 3, by - 18, 3, 7, dk(dc, .18)); R(cx + 1, by - 18, 3, 7, dk(dc, .18)); R(cx - 3, by - 9, 3, 7, dk(dc, .18)); R(cx + 1, by - 9, 3, 7, dk(dc, .18));
  P(cx + 2, by - 10, GOLD); R(cx - 6, by - 1, 13, 1, '#00000030');
}

// Genera un edificio. st = receta de estilo, T = tema de la ciudad. Devuelve lienzo + plataformas + ventanas + puertas.
function building(st, T, rng, o = {}) {
  const bay = st.bay || 18, pad = st.pad ?? 3, nb = o.bays || rng.i(st.bays[0], st.bays[1]), nf = o.fl || rng.i(st.fl[0], st.fl[1]);
  const w = nb * bay + pad * 2, top = FL0 + FLH * (nf - 1), ex = (st.ex || ROOFX[st.roof] || 4) + (st.tops ? 20 : 0), CH = top + ex;
  const B = { w, top, nf, plats: [], wins: [], doors: [], st }, edge = T.edge || CREAM, snow = T.snow;
  const wc = rng.pick(st.cols), trim = st.trim ? (Array.isArray(st.trim) ? rng.pick(st.trim) : st.trim) : lt(wc, .4), Y = h => CH - h;
  const plat = (x0, x1, h, k) => { if (h > (o.cap || 124) || x1 - x0 < 8) return; B.plats.push({ x0, x1, h, k }); R(x0, Y(h), x1 - x0, 1, edge); if (snow) { R(x0, Y(h) - 1, x1 - x0, 2, '#fff'); for (let i = x0 + 1; i < x1; i += 3 + (i % 4)) P(i, Y(h) + 1, '#fff'); } };
  const rc = st.roofC ? (Array.isArray(st.roofC) ? rng.pick(st.roofC) : st.roofC) : dk(wc, .35);
  B.cv = draw(w, CH, () => {
    /* muro */
    wallFill(st.wall, 0, Y(top), w, top, wc, rng);
    if (st.wall2) wallFill(st.wall2, 0, Y(FL0), w, FL0, st.cols2 ? rng.pick(st.cols2) : dk(wc, .14), rng);
    R(0, Y(top), 1, top, lt(wc, .2)); R(w - 2, Y(top), 2, top, dk(wc, .22));
    if (pad > 2 && st.pil !== 0) { R(0, Y(top), pad - 1, top, trim); R(pad - 1, Y(top), 1, top, dk(trim, .2)); R(w - pad + 1, Y(top), pad - 1, top, dk(trim, .14)); }
    for (let k = 0; k < nf - 1; k++) { R(0, Y(flY(k)), w, 1, dk(wc, .25)); if (st.band) R(0, Y(flY(k)) - 1, w, 1, trim); }
    if (st.fx) st.fx(w, top, Y, rng, wc, trim);
    if(nf>1)localTrim(T.z,w,Y(top)+1,top-1,pad,wc,trim);
    /* balcones: qué vanos llevan */
    const balc = [];
    for (let k = 1; k < nf; k++) {
      balc[k] = [];
      if (rng.chance(st.balc || 0) && flY(k - 1) + 8 <= 124) {
        if (rng.chance(st.balcFull || 0)) for (let i = 0; i < nb; i++) balc[k][i] = 1;
        else { const n = rng.i(1, min(st.balcMax || 3, nb)), s = rng.i(0, nb - n); for (let i = s; i < s + n; i++) balc[k][i] = 1; }
      }
    }
    /* planta baja */
    let base = Array.isArray(st.base) ? rng.pick(st.base) : (st.base || 'shop'), by = CH, dbay = rng.i(0, nb - 1), dc = rng.pick(st.doorC || ['#7a4a3a', '#3f6a5a', '#8a3340', '#40507a']);
    const trade=nb>=2&&barrios[T.z]&&(base==='shop'?rng.chance(.81):rng.chance(.27))?localShop294(T.z,w-2*pad-2,rng):null;
    if(trade){base='shop';B.trade=trade.name;}
    const bx = i => pad + i * bay, awn = [];
    if (base === 'arcade') {
      R(pad, Y(26), w - pad * 2, 26, dk(wc, .55));
      for (let i = 0; i < nb; i++) { const x = bx(i); EB(x + 1, Y(27), bay - 2, 14, dk(wc, .55)); R(x + 3, Y(14), 3, 14, dk(wc, .42)); if (rng.chance(.5)) { R(x + bay - 9, Y(15), 6, 15, dk(dc, .35)); } }
      for (let i = 0; i <= nb; i++) { const x = bx(i) - 2; R(x, Y(24), 4, 24, trim); R(x + 3, Y(24), 1, 24, dk(trim, .25)); R(x - 1, Y(25), 6, 2, lt(trim, .15)); R(x - 1, Y(2), 6, 2, dk(trim, .1)); }
      R(0, Y(30), w, 3, trim); R(0, Y(27), w, 1, dk(trim, .25));
      B.doors.push({ x: bx(dbay) + fl(bay / 2) });
    } else {
      for (let i = 0; i < nb; i++) {
        const x = bx(i), cx = x + fl(bay / 2);
        if (i === dbay) {
          if (base === 'garage') { R(x + 1, Y(19), bay - 2, 19, '#e9e4dc'); for (let j = 3; j < 19; j += 4) R(x + 1, Y(19) + j, bay - 2, 1, '#bdb6aa'); R(x, Y(20), bay, 1, trim); }
          else if (base === 'noren') { R(cx - 6, Y(21), 13, 21, dk(wc, .5)); R(cx - 6, Y(21), 13, 1, trim); drawAwning(cx - 6, cx + 7, Y(21), [st.norenC || '#33407a'], 'noren'); R(cx - 1, Y(17), 3, 3, CREAM); }
          else if (base === 'stoop') { drawDoor(cx, by - 6, st, rng, dc); for (let s = 0; s < 3; s++) R(cx - 7 - s * 2, by - 6 + s * 2, 15 + s * 4, 2, s % 2 ? dk(trim, .15) : trim); }
          else drawDoor(cx, by, st, rng, dc);
          B.doors.push({ x: cx });
          if (st.lamp && rng.chance(st.lamp)) { R(cx + 7, Y(24), 1, 3, INK); R(cx + 6, Y(22), 3, 4, '#ffe9a0'); P(cx + 7, Y(23), '#fff'); }
        } else if (base === 'shop' || base === 'garage' && rng.chance(.5)) {
          const x0 = x + 1, ww = bay - 2; R(x0, Y(21), ww, 17, st.frame || CREAM); R(x0 + 1, Y(20), ww - 2, 15, st.shopGlass || '#2f3f66');
          L(x0 + 2, Y(9), x0 + 6, Y(18), lt(st.shopGlass || '#2f3f66', .3));
          for (let n = 0; n < 3; n++) { const px = x0 + 2 + n * fl((ww - 4) / 3); R(px, Y(9) - (n % 2), 3, 3 + (n % 2), rng.pick(st.goods || ['#ffb347', '#ff6f8f', '#8fe0a0', '#ffe680', '#c9a8ff'])); }
          if(trade)display294(x0+1,Y(20),ww-2,trade,i);
          R(x0, Y(5), ww, 1, dk(st.frame || CREAM, .2)); awn.push(i);
        } else if (base === 'noren') { R(x + 2, Y(18), bay - 4, 12, dk(wc, .45)); for (let q = x + 3; q < x + bay - 2; q += 2) R(q, Y(18), 1, 12, lt(wc, .1)); R(x + 1, Y(19), bay - 2, 1, trim); R(x + 1, Y(6), bay - 2, 1, trim); }
        else if (base === 'wall') { if (rng.chance(.3)) { R(cx - 3, Y(20), 7, 6, dk(wc, .45)); R(cx - 3, Y(20), 7, 1, trim); for (let q = cx - 2; q < cx + 4; q += 2) R(q, Y(19), 1, 5, trim); } }
        else { drawWin(cx - 4, Y(21), 8, 12, st, rng, { shutC: st.shut ? rng.pick(st.shut) : null, box: rng.chance(st.box || 0) }); }
      }
    }
    /* cartel y toldos */
    if (trade || base === 'shop' && st.signs && rng.chance(st.signP ?? .7)) {
      const name = trade?trade.name:rng.pick(st.signs), sw = min(w - pad * 2 - 2, tw(name) + 8), sx = fl((w - sw) / 2), sc = trade?trade.color:rng.pick(st.signC || ['#7a2f3f', '#2f5a4a', '#33407a', '#8a5a2a']);
      const bh = max(8, th(name) + 3), ty = Y(29) - ce((bh - 8) / 2);
      R(sx, ty, sw, bh, sc); R(sx, ty, sw, 1, lt(sc, .3)); R(sx, ty + bh - 1, sw, 1, dk(sc, .3)); txt(name, sx + sw / 2, ty + ce((bh - 5) / 2), st.signT || '#ffe9a8', 1, .5);
    }
    const noAwn = i => balc[1] && balc[1][i];
    if(trade&&rng.chance(st.awn||.32)){
      const left=fl((w-tw(trade.name)-8)/2),right=w-left;
      if(left>pad+2)drawAwning(pad,left,Y(30),[trade.color,CREAM],st.awnK);
      if(right<w-pad-2)drawAwning(right,w-pad,Y(30),[trade.color,CREAM],st.awnK);
      plat(pad,w-pad,30,'awn');
    }else if (!trade && rng.chance(st.awn || 0)) {
      let i = 0;
      while (i < nb) {
        if (!awn.includes(i) || noAwn(i) || rng.chance(.25)) { i++; continue; }
        let j = i; while (j < nb && awn.includes(j) && !noAwn(j) && j - i < 3) j++;
        const cols = rng.pick(st.awnC || [['#e8455a', '#fff4d8'], ['#3f8a6a', '#fff4d8'], ['#3f66c4', '#fff4d8'], ['#f0b33a']]);
        drawAwning(bx(i) - 1, bx(j) + 1, Y(30), cols, st.awnK); plat(bx(i) - 1, bx(j) + 1, 30, 'awn'); i = j;
      }
    }
    if(trade){
      for(const i of awn){
        const x=bx(i),y=Y(20);
        R(x,y,bay,2,trade.color);
        for(let u=1;u<bay-2;u+=5)R(x+u,y,2,3,CREAM);
      }
    }
    /* ventanas */
    const shutC = st.shut ? rng.pick(st.shut) : null, ww = st.ww || 8, wh = st.wh || 13;
    for (let k = 1; k < nf; k++) for (let i = 0; i < nb; i++) {
      const cx = bx(i) + fl(bay / 2), Lh = flY(k - 1), b = balc[k][i];
      if (!b && st.skip && rng.chance(st.skip)) continue;
      drawWin(cx - fl(ww / 2), b ? Y(Lh + 21) : Y(Lh + 7 + wh), ww, b ? 19 : wh, st, rng, { shutC, box: !b && rng.chance(st.box || 0) });
      if(!b)localWindow(T.z,cx-fl(ww/2),Y(Lh+7+wh),ww,wh,st);
      if (!b && k <= 3) B.wins.push({ x: cx, h: Lh + 7 + fl(wh / 2), ww, wh, k });
    }
    /* balcones */
    for (let k = 1; k < nf; k++) {
      let i = 0;
      while (i < nb) {
        if (!balc[k][i]) { i++; continue; } let j = i; while (j < nb && balc[k][j]) j++;
        const x0 = bx(i) + 1, x1 = bx(j) - 1, Lh = flY(k - 1);
        R(x0 - 1, Y(Lh), x1 - x0 + 2, 2, st.slab || dk(trim, .12)); R(x0, Y(Lh) + 2, x1 - x0, 2, '#0000002b');
        for (let q = x0 + 1; q < x1 - 1; q += 8) { R(q, Y(Lh) + 2, 2, 2, dk(trim, .3)); }
        drawRail(x0, Y(Lh + 8), x1 - x0, st.rail || 'iron', st.railC || '#2f2a45');
        if (rng.chance(st.pots || 0)) for (let q = x0 + 2; q < x1 - 3; q += rng.i(5, 9)) { R(q, Y(Lh + 8) - 2, 3, 2, '#4fae5a'); P(q + 1, Y(Lh + 8) - 3, rng.pick(st.flow || ['#ff5a7a', '#ffd23a', '#ff8fab'])); }
        plat(x0, x1, Lh + 8, 'balc'); i = j;
      }
    }
    /* cartel vertical / repisa saliente */
    if (st.vsign && rng.chance(st.vsign) && nf >= 3) {
      const s = rng.pick(st.vsignT || ['BAR', 'CAFE', 'HOTEL']), vw = max(9, ...[...s].map(ch => WD[ch] ? WD[ch][0] + 2 : 0));
      const sx = rng.chance(.5) ? pad + 1 : w - pad - vw - 1, len = rng.pick([24, 52]), c = rng.pick(st.vsignC || ['#ff3d7f', '#27d7f0', '#ffd23a', '#7dff8a']);
      R(sx, Y(34 + len), vw, len, dk(c, .72)); R(sx + 1, Y(33 + len), vw - 2, len - 2, dk(c, .5)); let yy = Y(31 + len);
      for (const ch of s) {
        const gh = WD[ch] ? WD[ch][1] : st.kana && KANA[ch] ? 9 : 5; if (yy + gh > Y(35)) break;
        if (WD[ch]) txt(ch, sx + vw / 2, yy + fl((gh - 5) / 2), c, 1, .5); else if (st.kana && KANA[ch]) kana(ch, sx + 1, yy, c); else txt(ch, sx + 3, yy + 1, c);
        yy += gh + (gh > 5 ? 1 : 2);
      }
      plat(sx, sx + vw, 34 + len, 'sign');
    }
    if (st.hsign && rng.chance(st.hsign) && nf >= 2) {
      const name = rng.pick(st.signs || ['BAR']), sw = tw(name) + 6, sx = rng.i(pad, max(pad, w - pad - sw)), c = rng.pick(st.signC || ['#7a2f3f', '#2f5a4a']);
      const bh = max(9, th(name) + 4);
      R(sx, Y(58), sw, bh, c); R(sx, Y(58) + bh - 1, sw, 1, dk(c, .3)); txt(name, sx + 3, Y(58) + ce((bh - 5) / 2), st.signT || '#ffe9a8'); R(sx + 2, Y(58) + bh, 1, 2, INK); R(sx + sw - 3, Y(58) + bh, 1, 2, INK);
      plat(sx, sx + sw, 58, 'sign');
    }
    if (st.ledge && rng.chance(st.ledge) && nf >= 2) {
      const i = rng.i(0, nb - 1), k = rng.i(1, min(nf - 1, 3)), x = bx(i) + 2, h = flY(k - 1) + 6;
      if (!balc[k][i]) { R(x, Y(h), bay - 4, 6, st.ledgeC || '#c9c4d6'); R(x, Y(h) + 5, bay - 4, 1, '#00000040'); for (let q = x + 2; q < x + bay - 6; q += 2) R(q, Y(h) + 2, 1, 2, dk(st.ledgeC || '#c9c4d6', .3)); plat(x, x + bay - 4, h, 'ledge'); }
    }
    /* techo */
    drawRoof(st, B, w, top, Y, rc, wc, trim, rng, plat, nb, bay, pad);
    /* detalles */
    if (rng.chance(st.pipe ?? .5)) { const px = pad + rng.i(1, nb - 1) * bay; R(px, Y(top) + 3, 1, top - 3, dk(wc, .4)); for (let j = 10; j < top; j += 14) R(px - 1, Y(top) + j, 3, 1, dk(wc, .5)); }
    if (rng.chance(st.vine || 0)) { const vx = rng.chance(.5) ? 1 : w - 9, vh = rng.i(20, min(top - 4, 70)); for (let n = 0; n < vh * 1.6; n++) { const yy = rng.i(0, vh), xx = vx + rng.i(0, 7 - fl(yy / vh * 4)); P(xx, by - 1 - yy, rng.chance(.3) ? '#7ad06a' : rng.chance(.12) ? (st.vineF || '#ff7fb0') : '#3f9a52'); } }
    for (let i = 0; i < w; i++) if ((i * 7 + nb) % 5 < 2) P(i, by - 1, dk(wc, .3));
    DI(0, by - 3, w, 2, dk(wc, .25));
  });
  return B;
}

function drawRoof(st, B, w, top, Y, rc, wc, trim, rng, plat, nb, bay, pad) {
  const t = st.roof || 'flat', y0 = Y(top);
  if (t === 'flat' || t === 'cornice') {
    R(0, y0, w, t === 'flat' ? 3 : 2, lt(trim, .1)); R(0, y0 + (t === 'flat' ? 3 : 2), w, 2, trim); R(0, y0 + 5 - (t === 'flat' ? 0 : 1), w, 1, '#00000035');
    if (t === 'cornice') for (let i = 1; i < w; i += 3) P(i, y0 + 4, dk(trim, .3));
    plat(0, w, top, 'roof');
  } else if (t === 'tile' || t === 'pagoda' || t === 'thatch') {
    const rh = st.roofT || 9;
    RF(0, y0 + 2, w, rh - 2, (i, j) => t === 'thatch' ? (((i * 5 + j * 3) % 7 < 2) ? dk(rc, .18) : j % 2 ? rc : lt(rc, .1)) : ((i + (j >> 1) * 2) % 4 === 0 ? dk(rc, .22) : j % 2 ? rc : lt(rc, .12)));
    R(0, y0, w, 2, lt(rc, .3)); for (let i = 0; i < w; i += 2) P(i, y0 + rh, dk(rc, .25)); R(0, y0 + rh + 1, w, 2, '#00000035');
    if (t === 'pagoda') { for (const s of [0, 1]) { const x = s ? w - 1 : 0, d = s ? -1 : 1; P(x, y0 - 1, rc); P(x, y0 - 2, rc); P(x + d, y0 - 1, rc); P(x, y0 + rh, rc); P(x, y0 + rh - 1, lt(rc, .2)); } R(fl(w / 2) - 3, y0 - 2, 6, 2, dk(rc, .2)); }
    plat(1, w - 1, top, 'roof');
  } else if (t === 'crenel') {
    R(0, y0, w, 4, trim); for (let i = 0; i < w; i += 8) R(i, y0 - 4, 4, 4, trim); R(0, y0 + 4, w, 1, '#00000035'); plat(0, w, top, 'roof');
  } else if (t === 'mansard') {
    const mh = 13; PG([[0, y0], [3, y0 - mh], [w - 3, y0 - mh], [w, y0]], rc);
    for (let j = 2; j < mh; j += 3) for (let i = 2 + (j % 2) * 2; i < w - 2; i += 4) P(i, y0 - j, dk(rc, .22));
    R(0, y0, w, 2, trim);
    for (let i = 0; i < nb; i += 2) { const cx = pad + i * bay + fl(bay / 2); R(cx - 4, y0 - 11, 9, 11, trim); R(cx - 3, y0 - 9, 7, 8, st.glass || '#3b4f7a'); R(cx, y0 - 9, 1, 8, trim); PG([[cx - 5, y0 - 11], [cx, y0 - 15], [cx + 5, y0 - 11]], dk(rc, .15)); }
    R(3, y0 - mh - 1, w - 6, 2, lt(rc, .25));
    for (let n = 0; n < 2; n++) if (rng.chance(.7)) { const cx = rng.i(8, w - 14); R(cx, y0 - mh - 7, 6, 6, '#b5654a'); R(cx - 1, y0 - mh - 8, 8, 2, '#8a4a3a'); for (let q = 0; q < 3; q++) R(cx + q * 2, y0 - mh - 11, 1, 3, '#d98a5a'); }
    plat(3, w - 3, top + mh, 'roof');
  } else if (t === 'gable' || t === 'snowgable') {
    const gh = min(ROOFX.gable - 2, fl(w / 2 * (st.pitch || .7))), m = w / 2;
    PG([[0, y0], [m, y0 - gh], [w, y0]], st.gableWall === false ? rc : wc);
    if (st.gableWall !== false) { if (st.wall === 'woodH') for (let j = 3; j < gh; j += 4) { const hw = m * (1 - j / gh); R(m - hw, y0 - j, hw * 2, 1, dk(wc, .13)); } EB(m - 3, y0 - fl(gh * .55) - 3, 6, 6, trim); EB(m - 2, y0 - fl(gh * .55) - 2, 4, 4, st.glass || '#3b4f7a'); }
    for (let s = -1; s <= 1; s += 2) for (let i = 0; i <= m + 1; i++) { const x = m + s * i - (s > 0 ? 1 : 0), y = y0 - gh + i * gh / m; R(x, y - 1, 1, 3, rc); P(x, y - 2, lt(rc, .25)); if (t === 'snowgable') R(x, y - 3, 1, 2, '#fff'); }
    R(0, y0, w, 1, dk(wc, .25));
  } else if (t === 'step' || t === 'bell') {
    const m = fl(w / 2), n = t === 'step' ? 5 : 0;
    if (t === 'step') { for (let s = 0; s < n; s++) { const hw = m - s * fl(m / (n + 1)); R(m - hw, y0 - (s + 1) * 5, hw * 2 + (w % 2), 5, wc); R(m - hw, y0 - (s + 1) * 5, hw * 2 + (w % 2), 1, trim); } }
    else { for (let j = 0; j < 22; j++) { const hw = j < 6 ? m - j * .6 : j < 16 ? (m - 4) * (1 - (j - 6) / 14) + 4 : 4 - (j - 16) * .4; R(m - hw, y0 - j - 1, hw * 2, 1, wc); P(m - hw, y0 - j - 1, trim); P(m + hw - 1, y0 - j - 1, trim); } R(m - 4, y0 - 24, 8, 2, trim); }
    EB(m - 3, y0 - 14, 6, 8, st.glass || '#3b4f7a'); R(m - 4, y0 - 6, 8, 1, trim);
    R(0, y0, w, 1, trim);
    if (st.hoist !== 0) { const hy = top + 20; R(m - 1, Y(hy) - 2, 12, 2, '#3a2a35'); R(m + 9, Y(hy), 1, 4, '#3a2a35'); P(m + 8, Y(hy) + 4, '#3a2a35'); }
  } else if (t === 'dome' || t === 'onion') {
    R(0, y0, w, 3, trim); R(0, y0 + 3, w, 1, '#00000035'); plat(0, w, top, 'roof');
    const n = t === 'onion' ? max(1, fl(w / 34)) : 1;
    for (let q = 0; q < n; q++) {
      const cx = fl(w * (q + .5) / n), c = Array.isArray(st.domeC) ? st.domeC[q % st.domeC.length] : (st.domeC || rc), dw = t === 'onion' ? 15 : min(w - 12, 24);
      if (t === 'onion') { R(cx - 4, y0 - 10, 9, 10, trim); EB(cx - 7, y0 - 26, 15, 18, (i, j) => (i + j) % 4 < 2 ? c : lt(c, .3)); PG([[cx - 3, y0 - 24], [cx + .5, y0 - 33], [cx + 4, y0 - 24]], c); R(cx, y0 - 37, 1, 5, GOLD); R(cx - 1, y0 - 35, 3, 1, GOLD); }
      else { const dh = fl(dw * .6), d0 = fl(cx - dw / 2); EB(d0, y0 - dh, dw, dh * 2, (i, j) => j >= dh ? null : (i < dw * .3 && j > 2 && j < dh - 2 && (i + j) % 3 === 0) ? lt(c, .4) : i > dw * .78 ? dk(c, .15) : c); R(d0 - 1, y0 - 1, dw + 2, 2, trim);
        const fc = st.finial || GOLD, ft = y0 - dh; // remate: cruz solo donde son iglesias (Santorini), medialuna en El Cairo y Estambul, perla en la bahía; si no, una bolita
        if (st.fin === 'cruz') { R(cx, ft - 4, 1, 4, fc); R(cx - 1, ft - 3, 3, 1, fc); }
        else if (st.fin === 'luna') { R(cx, ft - 2, 1, 2, fc); R(cx - 1, ft - 3, 3, 1, fc); R(cx - 2, ft - 6, 1, 3, fc); P(cx - 1, ft - 7, fc); P(cx + 2, ft - 4, fc); }
        else if (st.fin === 'perla') { R(cx - 3, ft - 1, 7, 1, '#ffd0e4'); R(cx - 2, ft - 5, 5, 4, '#fff0fa'); R(cx - 1, ft - 6, 3, 1, '#fff0fa'); R(cx + 1, ft - 3, 2, 2, '#d8b8e8'); P(cx - 1, ft - 4, '#fff'); }
        else { R(cx, ft - 2, 1, 2, fc); R(cx - 1, ft - 5, 3, 3, fc); P(cx - 1, ft - 5, lt(fc, .6)); } }
    }
  } else if (t === 'spire') {
    const m = fl(w / 2); PG([[2, y0], [m, y0 - 32], [w - 2, y0]], rc); for (let j = 4; j < 30; j += 4) { const hw = (m - 2) * (1 - j / 32); R(m - hw, y0 - j, hw * 2, 1, dk(rc, .2)); } R(m, y0 - 36, 1, 5, GOLD);
  } else { R(0, y0, w, 1, lt(wc, .2)); }
  /* cosas de azotea */
  const tops = st.tops || [], on = top <= 124;
  for (const tp of tops) {
    if (!rng.chance(st.topP ?? .5)) continue;
    const x = rng.i(4, max(5, w - 16)), ry = t === 'mansard' ? y0 - 13 : y0;
    if (tp === 'chim') { R(x, ry - 9, 6, 9, '#a65f48'); R(x - 1, ry - 10, 8, 2, '#7a4638'); R(x + 1, ry - 7, 1, 6, '#c47a5c'); }
    else if (tp === 'tank') { R(x + 1, ry - 4, 1, 4, INK); R(x + 9, ry - 4, 1, 4, INK); R(x, ry - 13, 11, 9, '#8a5a3c'); for (let i = 1; i < 11; i += 2) R(x + i, ry - 13, 1, 9, '#a87048'); R(x, ry - 10, 11, 1, '#4a3628'); PG([[x - 1, ry - 13], [x + 5.5, ry - 17], [x + 12, ry - 13]], '#5a4a52'); }
    else if (tp === 'ant') { R(x, ry - 13, 1, 13, '#3a3348'); R(x - 3, ry - 12, 7, 1, '#3a3348'); R(x - 2, ry - 9, 5, 1, '#3a3348'); }
    else if (tp === 'dish') { R(x + 3, ry - 5, 1, 5, '#3a3348'); EB(x, ry - 10, 8, 7, '#e9e6ef'); EB(x + 1, ry - 9, 6, 5, '#b9b4c8'); P(x + 5, ry - 10, INK); }
    else if (tp === 'flag') { R(x, ry - 15, 1, 15, '#d9d4c8'); const fc = st.flagC || ['#e8455a', '#fff', '#3f66c4']; for (let q = 0; q < fc.length; q++) R(x + 1, ry - 15 + q * 2, 8, 2, fc[q]); }
    else if (tp === 'line') { const x1 = min(w - 4, x + 26); R(x, ry - 10, 1, 10, '#5a4a52'); R(x1, ry - 10, 1, 10, '#5a4a52'); L(x, ry - 9, x1, ry - 9, '#d9d4c8'); for (let q = x + 3; q < x1 - 4; q += rng.i(5, 7)) { const c = rng.pick(['#fff', '#ff8fab', '#7cc8ff', '#ffd23a', '#8fe0a0']); R(q, ry - 8, 4, rng.i(4, 6), c); } }
    else if (tp === 'ac') { R(x, ry - 6, 9, 6, '#d6d2de'); R(x + 1, ry - 5, 4, 4, '#8f8aa0'); R(x + 6, ry - 5, 2, 1, '#8f8aa0'); }
    else if (tp === 'solar') { R(x, ry - 3, 12, 3, '#3a3348'); PG([[x, ry - 3], [x + 10, ry - 9], [x + 12, ry - 9], [x + 2, ry - 3]], '#2f5a9a'); EB(x + 7, ry - 13, 7, 5, '#d6d2de'); }
    else if (tp === 'garden') { for (let q = 0; q < 14; q += 2) { R(x + q, ry - 3 - (q * 3 % 4), 2, 3 + (q * 3 % 4), q % 4 ? '#3f9a52' : '#6fc86a'); } R(x - 1, ry - 2, 16, 2, '#a65f48'); }
    else if (tp === 'lights') { for (let q = 2; q < w - 2; q += 4) P(q, ry + 6 + ((q >> 2) & 1), ['#ff5a5a', '#ffe94d', '#5fd36a', '#59a8ff'][(q >> 2) % 4]); }
    else if (tp === 'neon') { const c = rng.pick(st.vsignC || ['#ff3d7f', '#27d7f0']); const s = rng.pick(st.signs || ['HOTEL']); const sw = tw(s) + 6; if (sw < w - 6) { const sx = rng.i(3, w - sw - 3); R(sx + 2, ry - 3, 1, 3, INK); R(sx + sw - 3, ry - 3, 1, 3, INK); const bh = max(9, th(s) + 4); R(sx, ry - 3 - bh, sw, bh, dk(c, .7)); txt(s, sx + 3, ry - 3 - bh + ce((bh - 5) / 2), c); } }
  }
}

/* ---- kana para carteles de Tokio (7×9) ---- */
const KANA = { 'ネ': [8, 4, 127, 2, 12, 26, 41, 72, 8], 'コ': [0, 127, 1, 1, 1, 1, 1, 127, 0], 'ラ': [62, 0, 127, 1, 1, 2, 4, 8, 48], 'ー': [0, 0, 0, 0, 127, 0, 0, 0, 0], 'メ': [2, 2, 34, 20, 8, 20, 34, 64, 0], 'ン': [32, 16, 1, 1, 2, 4, 8, 48, 0] };
function kana(ch, x, y, c) { const b = KANA[ch]; if (!b) return; g.fillStyle = c; for (let j = 0; j < 9; j++) for (let i = 0; i < 7; i++) if (b[j] & (64 >> i)) g.fillRect(x + i, y + j * 1 - 0, 1, 1); }
