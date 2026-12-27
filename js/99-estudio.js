'use strict';
/* ============ Los Ángeles: el estudio de cine ============
   El camino alternativo de la ciudad. Se entra a un galpón de filmación, se cruzan corriendo varios sets y se sale por atrás del cartel de Hollywood.
   Los dibujos están en 99-estudio-sets.js (SET y EST); acá se arma el recorrido. Todo va al nivel del piso y sin pozos: cada set es un tramo.
   Los sets salen de un mazo: no se repite ninguno hasta que pasaron todos. El cartel es siempre el final (Fede: es lo que más le gustó). */
{
  const LA = 39, SETS = ['oeste', 'mono', 'tiburon', 'lluvia', 'luna', 'templo', 'espacio', 'monstruo'], PAD = 48, TOPE = 142;
  SET.enJuego = 1; // las piezas y los obstáculos los pone el juego, no el telón
  const mz = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = fl(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- obstáculos y piezas de cada set ---------- */
  // [clase, cuadros por segundo del dibujo]. st0: se salta; st1: se salta o se pisa; rl: rueda; wk: camina; hg: cuelga, se pasa deslizando
  const CLASE = { pasillo: ['st0', 'st1', 'wk6'], oeste: ['st0', 'st1', 'rl4'], mono: ['st1', 'st0', 'hg14'], tiburon: ['st0', 'st1', 'wk6'], lluvia: ['st0', 'st1', 'rl4'], luna: ['st0', 'st1', 'rl8'], templo: ['st0', 'st1', 'hg4'], espacio: ['wk8', 'st0', 'st1'], monstruo: ['st0', 'st1', 'wk6'], cartel: ['st0', 'st1', 'rl8'] };
  const HILOS = { mono: [9, 18], templo: [null] };
  const hzDe = (id, k) => 'estudio' + id[0].toUpperCase() + id.slice(1) + k;
  for (const id in CLASE) CLASE[id].forEach((c, k) => {
    const o = SET[id].obst[k], b = c.slice(0, 2), fps = +c.slice(2), n = b === 'st' ? 1 : b === 'rl' ? 4 : 2;
    const cuadros = () => Array.from({ length: n }, (_, i) => o.f(i / (fps || 1) + .01));
    if (b === 'st') hz(hzDe(id, k), { f: cuadros, b, k: 0, s: fps });
    else if (b === 'hg') hz(hzDe(id, k), { f: () => cuadros().map(s => cuelga(s, HILOS[id])), b, y: [7, 7], hb: [15, 9], by: 0, k: 0, s: 0, fps: 8 });
    else hz(hzDe(id, k), { f: cuadros, b, v: b === 'rl' ? 30 : 26, k: 'launch', s: 1, fps: b === 'rl' ? 9 : 6, noflip: 1 });
  });
  const cuelga = (s, hilos) => { const h = 116, c = draw(s.width, h, () => { for (const x of hilos) R(x ?? (s.width >> 1), 0, 1, h - s.height + 2, '#fff4dc'); g.drawImage(s, 0, h - s.height); }); c.ax = s.ax ?? s.width >> 1; c.ay = h; return c; }; // el hilo sigue hasta la parrilla de luces
  for (const id in CLASE) ROOF_PROPS['estudio' + id] = () => { const cv = SET[id].pieza.f(); return { pl: [[0, cv.width - 2, cv.height - 2]], cv }; };

  /* ---------- lienzos: cada set se pinta una sola vez ---------- */
  const telon = id => cache('estT' + id, () => { const w = SET[id].w; return draw(w, TOPE, () => { g.translate(0, TOPE); SET[id].fondo(w, 0); }); });
  const suelo = (id, w) => cache('estP' + id + w + 'x' + (H - GY), () => draw(w, H - GY + 4, () => SET[id].piso(w, H - GY + 4)));
  const cielo = () => cache('estC' + W + 'x' + H, () => draw(W, H + PAD, () => SET.cartel.cielo(W, H + PAD, GY + PAD - 94)));
  const letrero = () => cache('estL', () => draw(SET.cartel.largo, TOPE, () => { g.translate(0, TOPE); SET.cartel.letras(SET.cartel.largo); }));
  const cerro = w => cache('estM' + w, () => draw(w, 40, () => { g.translate(0, 40); SET.cartel.cerro(w); }));

  /* ---------- recorrido ---------- */
  let mazo = [], guion = [], ultimo = 0; // ultimo: dónde quedó el último peligro
  const elige = n => { const l = []; while (l.length < n) { if (!mazo.length) { mazo = mz(SETS); if (l.length) mazo = mazo.filter(q => !l.includes(q)); } l.push(mazo.pop()); } return l; };
  function escribe(sp) { // qué se cruza en esta visita
    const n = clamp(rd((sp * T.roofs.secs - SET.pasillo.w - SET.cartel.largo) / 400), 3, 5), l = elige(n); if (n > 3) l.splice(2, 0, 'pasillo');
    return ['pasillo', ...l, 'cartel', 'fin'];
  }
  function reparte(s, id, sp) { // los obstáculos de un set
    const h = s.h, diff = min(1, stage / 6), aire = max(78, sp * (.9 - diff * .16)), p = SET[id].pieza, pw = p.f().width - 2, a = s.x0 + p.x, b = a + pw, orden = mz([0, 1, 2]);
    let x = max(s.x0 + 34, ultimo + aire + rand() * 24), i = 0, abajo = pw < 50 || rand() < .4;
    while (x < s.x1 - 14) {
      if (x > a - 26 && x < b + sp * .45) { // donde está la pieza: arriba, monedas; abajo, a veces algo para esquivar
        const m = (a + b) / 2; if (!abajo && x <= m) { abajo = true; const k = CLASE[id].indexOf('st0'); addHz(hzDe(id, k), m, h); ultimo = m; } x = max(b + sp * .45, ultimo + aire); continue;
      }
      const k = orden[i++ % 3], c = CLASE[id][k].slice(0, 2), d = HZ[id === 'cartel' && c === 'rl' && rand() < .5 ? 'pumaLA' : hzDe(id, k)]; // en el cerro del cartel anda un puma
      if (c === 'st') { addHz(d.id, x, h); coinArc(x, h + 34, 3, 11); }
      else if (c === 'hg') { addHz(d.id, x, h, { base: h + 7 }); for (let q = -1; q <= 1; q++) addObj({ t: 'coin', x: x + q * 11, h: h + 3 }); }
      else addHz(d.id, x + d.v * (W - CX) / (sp + d.v), h);
      ultimo = x; x += 12 + aire + rand() * 34;
    }
  }
  const tramo0 = addRoofBlock; addRoofBlock = function () {
    if (z !== LA) return tramo0();
    const sp = speedNow(), primero = !roofN, zen = zenWalk();
    if (primero) {
      guion = escribe(sp); ultimo = genX; const largo = guion.reduce((q, id) => q + (id === 'fin' ? 0 : id === 'cartel' ? SET.cartel.largo : SET[id].w), 0);
      for (const id of guion) if (SET[id] && id !== 'cartel') { telon(id); suelo(id, SET[id].w); draw(1, 1, () => { for (let i = 0; i < 24; i++) SET[id].vivo(SET[id].w, t + i * .27); }); } { const t1 = t; draw(1, 1, () => { for (let i = 0; i < 12; i++) { t = t1 + i * .4; EST.pared(W, H + PAD, GY + PAD, i * 90); } }); t = t1; } cielo(); letrero(); SET.cartel.ciudad(W + 170); EST.porton(clamp(GY + PAD, 180, 470)); // con la pantalla todavía a oscuras
      if (roofEnd < 1e9) roofEnd = genX + largo; if (gmode !== 'endless' && roofEnd < 1e9) portalX = max(portalX, roofEnd + sp * 6 + 1000 + clearLen());
    }
    let id = guion.shift(); if (id === 'fin' && roofEnd >= 1e9) { guion = escribe(sp); id = guion.shift(); } // el paseo sin final vuelve a entrar al estudio
    const fin = id === 'fin', w = fin ? rd(max(440, sp * 2.2 + W)) : id === 'cartel' ? SET.cartel.largo : SET[id].w, h = 0;
    const s = { x0: genX, x1: genX + w, h, z, rb: { seed: seedN++, wc: '#4e4465', trim: '#d9c9b0', vx0: genX, climb: null, tag: null, set: id, ext: fin || id === 'cartel' ? 1 : 0, cv: suelo(fin ? 'cartel' : id, w) } };
    terr.push(s); roofN++; roofH = h; genX += w;
    if (fin) { const dx = s.x0 + max(170, sp * 2.2); putProp('salida', dx, h, false); roofExitX = dx - 2; for (let x = s.x0 + 40; x < dx - 34; x += 14) if (abs(x - (dx - 2 - CHEST_DX)) > 15) addObj({ t: 'coin', x, h: h + 9 }); genHold = true; return; }
    const p = SET[id].pieza; putProp('estudio' + id, s.x0 + p.x + p.f().width / 2, h, !zen); if (zen) return;
    if (primero) { for (let i = 0; i < 5; i++) addObj({ t: 'coin', x: s.x0 + CX + 110 + i * 13, h: h + 9 }); ultimo = s.x0 + CX + 40 + sp * 1.4; } else { reparte(s, id, sp); roofPower(s, h); }
  };

  /* ---------- dibujo ---------- */
  function escena(camX, cy) {
    const F = GY + cy, segs = terr.filter(s => s.rb && s.rb.set && s.x1 - camX > -30 && s.x0 - camX < W + 30), fuera = segs.filter(s => s.rb.ext);
    let xa = 1e9, xb = -1e9; for (const s of fuera) { xa = min(xa, s.x0); xb = max(xb, s.x1); }
    const a = rd(xa - camX), b = rd(xb - camX), pega = fuera.length && terr.some(s => s.rb && !s.rb.ext && s.x0 === xb);
    if (!fuera.length || a > 0 || (b < W && pega)) { // el galpón
      if (cy > PAD) R(0, 0, W, cy - PAD, '#1a1430'); g.save(); g.translate(0, cy - PAD); EST.pared(W, H + PAD, GY + PAD, fl(camX) + 2000); g.restore();
      for (const s of segs) if (!s.rb.ext) { const x = rd(s.x0 - camX), q = s.rb.set; if (x > W || x + SET[q].w < 0) continue; g.drawImage(telon(q), x, F - TOPE); }
    }
    if (!fuera.length) return;
    // afuera: el cielo quieto, la ciudad que pasa despacio, y el cerro con las letras vistas de atrás
    const i0 = max(0, a), i1 = pega ? min(W, b) : W; if (i1 > i0) {
      g.save(); g.beginPath(); g.rect(i0, 0, i1 - i0, H); g.clip(); if (cy > PAD) R(0, 0, W, cy - PAD, '#33276c'); g.drawImage(cielo(), 0, cy - PAD);
      const cw = W + 170, inicio = terr.find(s => s.rb && s.rb.set === 'cartel' && s.x1 > camX - 700) || fuera[0], u = -rd(clamp((camX + W - inicio.x0) * .1, 0, 170));
      g.save(); g.translate(u, F); SET.cartel.ciudad(cw); SET.cartel.ciudadViva(cw, t); g.restore();
      for (const s of fuera) { const x = rd(s.x0 - camX), w = s.x1 - s.x0; g.drawImage(cerro(w), x, F - 40); if (s.rb.set === 'cartel') { g.drawImage(letrero(), x, F - TOPE); g.save(); g.translate(x, F); SET.cartel.letrasVivas(t); g.restore(); } }
      g.restore();
    }
    const alto = clamp(GY + PAD, 180, 470); for (const x of pega ? [a, b] : [a]) if (x > -30 && x < W + 30) { const q = EST.porton(alto); R(x - 2, F - 97, 5, 97, '#352f48'); R(x - 1, F - 97, 2, 97, '#8a86a0'); g.drawImage(q, x - 23, F - q.height); }
  }
  function vivos(camX, cy) { for (const s of terr) if (s.rb && s.rb.set && !s.rb.ext) { const x = rd(s.x0 - camX), q = SET[s.rb.set]; if (x > W || x + q.w < 0) continue; g.save(); g.translate(x, GY + cy); q.vivo(q.w, t); g.restore(); } } // operarios, agua y luces: delante de las piezas y detrás del gato
  roofCity(LA, { p: .6, secs: 26, st: 'estudio', entry: 'pasillo', say: 'EL ESTUDIO ↓', h0: 0, back: '#221c3c', lit: ['#ffe9a8'] }, {
    indoor: 1, noFar: 1, pas: pasGen('THE STUDIO', '#6a5a86', '#f4e4c8', '#e8455a'), hs: { flat: 1 }, pr: { salida: 'salidaLA' }, under: escena, over: vivos
  });
  ROOF_PROPS.salidaLA = () => RK.salida({ wall: '#f4f6ff', line: '#c9c4d6', cap: '#8a8e9c', capS: '#5a5e70', frame: '#ffffff', door: '#3f6fd0', plain: 1 });
  MU.tr('EL ESTUDIO ↓', 'THE STUDIO ↓', 'O ESTÚDIO ↓'); MU.tr('EL ESTUDIO', 'THE STUDIO', 'O ESTÚDIO');
  onResize.push(() => { for (const s of terr) if (s.rb && s.rb.set) s.rb.cv = null; });
  { const f0 = roofCanvas; roofCanvas = function (s) { return s.rb.set ? suelo(s.rb.ext ? 'cartel' : s.rb.set, s.x1 - s.x0) : f0(s); }; } // al girar el celular el piso se vuelve a pintar
  { const f0 = drawRoofBack; drawRoofBack = function () { if (z !== LA) f0(); }; } // el fondo entero lo pinta escena
  { const f0 = drawScene; drawScene = function (dt) { if (z !== LA || !roofMode) return f0(dt); const v = sky.live; sky.live = 0; try { f0(dt); } finally { sky.live = v; } }; } // adentro no se hace de noche, y en el cartel siempre es la tarde
  { const f0 = caminoFoto; caminoFoto = function (i) { // la foto del menú: el gorila mecánico
    if (i !== LA || caminoFoto[i]) return caminoFoto[i] || f0(i);
    const old = [z, T, W, H, GY, CX, camY, camE, dist, terr], keys = new Set(SC.keys());
    try {
      W = 220; H = 125; GY = H - 12; CX = 60; z = i; T = TH[i]; camY = camE = 0; dist = 0; terr = [{ x0: 0, x1: SET.mono.w, h: 0, z: i, rb: { set: 'mono', ext: 0 } }];
      return caminoFoto[i] = draw(W, H, () => { escena(86, 0); g.drawImage(suelo('mono', SET.mono.w), -86, GY); vivos(86, 0); });
    } finally { [z, T, W, H, GY, CX, camY, camE, dist, terr] = old; for (const k of SC.keys()) if (!keys.has(k)) SC.delete(k); }
  }; }
}
