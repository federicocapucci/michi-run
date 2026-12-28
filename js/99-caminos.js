'use strict';
/* ============ caminos por escenas ============
   Motor común de los caminos de Río, San Francisco, Lisboa, Santorini, Cuzco, Ciudad del Cabo, Bergen y Santiago. Cada ciudad tiene su archivo (99-camino-*.js), que llama a camino(z, {...}).
   Un recorrido es: escena de inicio, unas cuantas del mazo al azar (no se repite ninguna hasta que pasaron todas), la escena final y una cola llana con la puerta de salida.
   Escena = { w, perfil, fondo(w), piso(w,h), vivo(w,t), piezas, obst, hueco }. y = 0 es el piso donde empieza la escena; hacia arriba, negativo.
     perfil: [[x, de, largo, peldaño]] la calle sube de px (o baja, si es negativo) en ese largo; con peldaño, en escalones de esa altura. Se usa el relieve del juego (hills), así que la física no cambia.
     piezas: [{x, f:()=>lienzo, pl:[[a,b,h,marca]]}] a lo que se trepa; siempre en un tramo llano. marca 'b' = rebota, 'c' = se cae.
     obst: [{f:i=>lienzo, b, n, fps, v, hb, y, por, ...}] b: st se salta, wk camina, rl rueda, hp salta, fl vuela, hg cuelga (deslizar), pp aparece y desaparece, cp compuerta, cae se desprende.
     Gravedad, cintas, nado, cruces, túneles, oscuridad y perseguidor: ver 99-mecanicas.js.
   tablas: [[x, ancho]] tablones flojos a la altura del piso (que ahí no se pinta): se caen un rato después de pisarlos.
   calle: { v, mazo, inicio, final, esc: { id: { w, fondo(w), vivo(w,t) } } } (opcional): el camino va montado en algo que anda (un tranvía). Estos paneles pasan por detrás v px/s más rápido que el piso; el final entra cuando falta poco.
   fondo y piso se pintan una vez, a oscuras, al entrar; vivo va en cada cuadro, detrás del gato. */
const CAMINO = {}; let camino;
const caminoDe = () => roofMode ? CAMINO[z] : null;
const perfilE = (e, x) => { let h = 0; for (const [x0, de, l, st] of e.perfil || []) { if (x >= x0 + l) h += de; else if (x > x0) { let u = (x - x0) / l; if (st) { const k = max(1, rd(abs(de) / st)); u = fl(u * k) / k; } h += de * u; } } return h; }; // altura del piso en x dentro de una escena
{
  const TOPE = 150, MG = 24; // alto de lo que se pinta por encima del piso; margen a los costados (una escena puede asomarse sobre la vecina)
  const mz = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = fl(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const rango = e => { let a = 0, b = 0; for (let x = 0; x <= e.w; x += 2) { const q = perfilE(e, x); a = min(a, q); b = max(b, q); } return [a, b]; };
  const hzDe = (zz, id, k) => 'cam' + zz + id + k;
  const esc = s => CAMINO[s.z].esc[s.rb.set];

  /* ---------- lienzos ---------- */
  const telon = (zz, id) => cache('camT' + zz + id, () => { const e = CAMINO[zz].esc[id], [a, b] = rango(e), up = TOPE + rd(b), cv = draw(e.w + MG * 2, up - rd(a) + 6, () => { g.translate(MG, up); e.fondo(e.w); }); cv.up = up; return cv; });
  const suelo = (zz, id) => cache('camP' + zz + id + 'x' + (H - GY), () => { const e = CAMINO[zz].esc[id], h = max(130, H - GY + 90); return draw(e.w, h, () => e.piso(e.w, h)); });
  const pieza = (zz, id, k) => cache('camZ' + zz + id + k, () => CAMINO[zz].esc[id].piezas[k].f());
  const ABAJO = 150, panel = (zz, id) => cache('camQ' + zz + id, () => { const e = CAMINO[zz].calle.esc[id]; return draw(e.w + MG * 2, TOPE + 60 + ABAJO, () => { g.translate(MG, TOPE + 60); e.fondo(e.w); }); });
  let calle = [], calleT = 0, calleP = [];
  function pasaCalle(c, camX, y0) { // paneles en fila, cada uno donde terminó el anterior
    const q = c.calle, u = camX + (elapsed - calleT) * q.v; if (!calle.length) calle.push({ x: u - 40, id: q.inicio });
    for (let f = calle[calle.length - 1]; f.x + q.esc[f.id].w < u + W + MG; f = calle[calle.length - 1]) { let id = q.final; if (avance() < .74 || roofEnd >= 1e9) { if (!calleP.length) calleP = q.mazo.slice(); id = calleP.shift(); } calle.push({ x: f.x + q.esc[f.id].w, id }); }
    while (calle.length > 1 && calle[0].x + q.esc[calle[0].id].w < u - MG) calle.shift();
    for (const k of calle) g.drawImage(panel(z, k.id), rd(k.x - u) - MG, y0 - TOPE - 60);
    for (const k of calle) { const e = q.esc[k.id]; if (!e.vivo) continue; g.save(); g.translate(rd(k.x - u), y0); e.vivo(e.w, t); g.restore(); }
  }
  const suelta = () => { for (const k of SC.keys()) if (/^cam[TPQ]\d/.test(k)) SC.delete(k); };

  /* ---------- alta de una ciudad ---------- */
  camino = function (zz, c) {
    CAMINO[zz] = c; c.pila = []; for (const id in c.esc) MECA.alta(zz, id, c.esc[id]);
    for (const id in c.esc) (c.esc[id].obst || []).forEach((o, k) => {
      if (o.b === 'cp') { hz(hzDe(zz, id, k), { b: 'cp', k: 0, s: 0, fps: 0, hb: o.hb || [12, 12], f: () => [o.f(0), o.f(1)] }); return; }
      if (o.b === 'cae') { const w = hzDe(zz, id, k); hz(w + 'r', { b: 'st', k: 'smash', s: 0, f: () => [o.resto()] }); hz(w, { b: 'ice', k: 0, s: 0, debris: w + 'r', bits: o.bits, f: () => [o.f(0)] }); return; }
      const n = o.n || (o.b === 'rl' ? 4 : o.b === 'pp' ? 3 : o.b === 'st' ? 1 : 2), { f, por, monedas, ...q } = o;
      hz(hzDe(zz, id, k), { k: o.b === 'st' || o.b === 'pp' || o.b === 'hg' ? 0 : 'launch', s: o.b === 'st' || o.b === 'pp' || o.b === 'hg' ? 0 : 1, v: 26, fps: 6, noflip: 1, y: o.b === 'hg' ? [7, 7] : [0, 0], by: 0, ...(o.b === 'hg' ? { hb: [15, 9] } : {}), ...q, f: () => Array.from({ length: n }, (_, i) => f(i)) });
    });
    ROOF_PROPS['salida' + c.st] = c.salida || (() => RK.salida({ wall: '#f4f6ff', line: '#c9c4d6', cap: '#8a8e9c', capS: '#5a5e70', frame: '#ffffff', door: '#3f6fd0', plain: 1 }));
    roofCity(zz, { p: c.p || .6, secs: c.secs || 26, st: c.st, entry: 'pasillo', say: c.say[0] + ' ↓', h0: 0, back: c.base || '#221c3c', lit: ['#ffe9a8'] }, { indoor: 1, noFar: 1, open: 1, ice: c.hielo, pas: pasGen(...c.cartel), hs: { flat: 1 }, pr: { salida: 'salida' + c.st }, under: escena, over: encima });
    MU.tr(c.say[0] + ' ↓', c.say[1] + ' ↓', c.say[2] + ' ↓'); MU.tr(c.say[0], c.say[1], c.say[2]);
  };

  /* ---------- recorrido ---------- */
  let guion = [], ultimo = 0, largoT = 1, inicioX = 0, tandas = []; // tandas: en el paseo sin fin, dónde empezó cada vuelta. La luz va y vuelve, así no salta de la noche a la mañana
  function escribe(c, sp) {
    const w = id => c.esc[id].w, resto = sp * T.roofs.secs - w(c.inicio) - w(c.final), medio = c.mazo.reduce((q, id) => q + w(id), 0) / c.mazo.length, n = clamp(rd(resto / medio), min(3, c.mazo.length), c.max || 5), l = [];
    while (l.length < n) { if (!c.pila.length) { c.pila = mz(c.mazo); const otras = c.pila.filter(id => !l.includes(id)); if (otras.length) c.pila = c.pila.filter(id => l.includes(id)).concat(otras); } /* en un mismo paso no se repite ninguna */ l.push(c.pila.pop()); }
    return [c.inicio, ...l, c.final, 'fin'];
  }
  const llano = x => abs(elev(x - 14) - elev(x + 14)) < 1;
  function reparte(s, e, id, sp) {
    if (MECA.reparte(s, e, id) || !e.obst || !e.obst.length) return;
    const h = 0, diff = min(1, stage / 6), duro = !isCity(z), aire = max(duro ? 56 : 78, sp * (.9 - diff * .16) * (duro ? .82 : 1) * /* los mundos secretos aprietan más */ (e.aire || CAMINO[z].aire || 1) * (e.hueco ? .9 : 1)), zonas = (e.piezas || []).map((p, k) => { const cv = pieza(z, id, k); return { a: s.x0 + p.x, b: s.x0 + p.x + cv.width, abajo: p.abajo, lista: 0 }; });
    const pesos = []; e.obst.forEach((o, k) => { for (let i = 0; i < (o.por || 1); i++) pesos.push(k); }); let mazo = mz(pesos), x = max(s.x0 + 30, ultimo + aire + rand() * 24);
    const fin = e.hueco || e.cruce ? s.x1 - sp * .5 : s.x1 - 12, vacios = (e.tablas || []).map(([a, n]) => [s.x0 + a - sp * .5, s.x0 + a + max(n + sp * .3, sp * .95)]).concat((e.tunel || []).map(([a, n]) => [s.x0 + a - sp * .8, s.x0 + a + n + sp * .55]), (e.sopla || []).map(([a, n]) => [s.x0 + a - sp * .3, s.x0 + a + n + max(sp, 80)])), pisa = (a, b) => ((e.hueco || e.cruce) && b > s.x1 - 8) || (e.tunel || []).some(([q, n]) => a < s.x0 + q + n && b > s.x0 + q) || (e.tablas || []).some(([q, n]) => a < s.x0 + q + n && b > s.x0 + q);
    (e.piezas || []).forEach(p => (p.pl || []).forEach(([a, b, , m]) => { if (m === 'b') vacios.push([s.x0 + p.x + a + sp * .85, s.x0 + p.x + b + sp * 1.25]); })); // donde se cae después de rebotar, nada
    while (x < fin) {
      const v = vacios.find(v => x > v[0] && x < v[1]); if (v) { x = v[1]; continue; }
      const q = zonas.find(q => x > q.a - 26 && x < q.b + sp * .42);
      if (q) { // donde hay algo para trepar: arriba, monedas; abajo, a veces un obstáculo de los que se saltan
        const m = (q.a + q.b) / 2, k = e.obst.findIndex(o => o.b === 'st'); if (!q.lista && q.abajo && k >= 0 && x <= m && rand() < .6) { addHz(hzDe(z, id, k), m, h); ultimo = m; }
        q.lista = 1; x = max(q.b + sp * .42, ultimo + aire); continue;
      }
      if (!mazo.length) mazo = mz(pesos); let k = mazo.pop(); const anda = k => ['wk', 'rl', 'fl', 'hp'].includes(e.obst[k].b);
      if (!llano(x) && !anda(k)) { const j = mazo.findIndex(anda); mazo.push(k); if (j < 0) { x += 6; continue; } k = mazo.splice(j, 1)[0]; }
      const rueda = k => ['wk', 'rl', 'hp'].includes(e.obst[k].b) && pisa(x - 30, x + e.obst[k].v * (W - CX) / (sp + e.obst[k].v)); // lo que viene por el piso no cruza un vacío
      if (rueda(k)) { const j = mazo.findIndex(k => !rueda(k) && (llano(x) || anda(k))); mazo.push(k); if (j < 0) { x += 10; if (mazo.length === 1) mazo = mz(pesos); continue; } k = mazo.splice(j, 1)[0]; } // en una escalera, solo lo que viene andando
      const o = e.obst[k], d = HZ[hzDe(z, id, k)];
      if (o.b === 'cp') addHz(d.id, x, h);
      else if (o.b === 'cae') addHz(d.id, x, h + (o.alto || 58));
      else if (o.b === 'st' || o.b === 'pp') { addHz(d.id, x, h); coinArc(x, h + 34, 3, 11); }
      else if (o.b === 'hg') { addHz(d.id, x, h, { base: h + (o.y ? o.y[0] : 7) }); for (let q = -1; q <= 1; q++) addObj({ t: 'coin', x: x + q * 11, h: h + 3 }); }
      else if (o.b === 'fl') addHz(d.id, x + d.v * max(0, x - dist) / sp, h); // vuela desde que nace, no desde que se ve: así llega justo a x
      else addHz(d.id, x + d.v * (W - CX) / (sp + d.v), h);
      ultimo = x; x += 12 + aire * MECA.aire(e, x - s.x0) + rand() * 34;
    }
  }
  const tramo0 = addRoofBlock; addRoofBlock = function () {
    const c = CAMINO[z]; if (!c) return tramo0();
    const sp = speedNow(), primero = !roofN, zen = zenWalk();
    if (primero) {
      MECA.empieza(); guion = escribe(c, sp); ultimo = genX; inicioX = genX; largoT = guion.reduce((q, id) => q + (id === 'fin' ? 0 : c.esc[id].w + MECA.largo(c.esc[id], sp)), 0); tandas = [[inicioX, largoT, 0]];
      for (const id of new Set(guion)) { const q = id === 'fin' ? 'cola' : id; telon(z, q); suelo(z, q); const e = c.esc[q]; if (e.vivo) draw(1, 1, () => { for (let i = 0; i < 24; i++) e.vivo(e.w, t + i * .27); }); (e.piezas || []).forEach((p, k) => pieza(z, q, k)); MECA.hornea(e, sp); }
      if (c.calle) { calle = []; calleP = mz(c.calle.mazo); calleT = elapsed; for (const q in c.calle.esc) { panel(z, q); const e = c.calle.esc[q]; if (e.vivo) draw(1, 1, () => { for (let i = 0; i < 24; i++) e.vivo(e.w, t + i * .27); }); } }
      if (c.lejos) draw(W, H, () => { c.lejos(GY, dist, 0); c.lejos(GY, dist, 1); }); // con la pantalla todavía a oscuras
      hills = [{ x: genX, e: 0 }]; curE = 0; camE = 0;
      if (roofEnd < 1e9) roofEnd = genX + largoT; if (gmode !== 'endless' && roofEnd < 1e9) portalX = max(portalX, roofEnd + sp * 6 + 1000 + clearLen());
    }
    let id = guion.shift(); if (id === 'fin' && roofEnd >= 1e9) { guion = escribe(c, sp); id = guion.shift(); inicioX = genX; largoT = guion.reduce((q, id) => q + (id === 'fin' ? 0 : c.esc[id].w), c.esc[id].w); tandas.push([inicioX, largoT, 1 - tandas[tandas.length - 1][2]]); if (tandas.length > 3) tandas.shift(); }
    if (id === 'fin') { // cola llana, con la puerta
      const e = c.esc.cola, dx = genX + max(170, sp * 2.2), x0 = genX, fin = genX + max(440, sp * 2.2 + W); while (genX < fin) { terr.push({ x0: genX, x1: genX + e.w, h: 0, z, rb: { vx0: genX, climb: null, set: 'cola' } }); genX += e.w; }
      putProp('salida', dx, 0, false); roofExitX = dx - 2; for (let x = x0 + 40; x < dx - 34; x += 14) if (abs(x - (dx - 2 - CHEST_DX)) > 15) addObj({ t: 'coin', x, h: 9 }); roofN++; genHold = true; return;
    }
    const e = c.esc[id], s = { x0: genX, x1: genX + e.w, h: 0, z, rb: { vx0: genX, climb: null, set: id } }; terr.push(s); roofN++; roofH = 0;
    for (const [x, de, l, st] of e.perfil || []) { const a = genX + x; if (hills[hills.length - 1].x < a) hills.push({ x: a, e: curE }); curE += de; hills.push({ x: a + l, e: curE, st }); }
    genX += e.w; if (hills[hills.length - 1].x < genX) hills.push({ x: genX, e: curE });
    (e.piezas || []).forEach((p, k) => { const cv = pieza(z, id, k), lot = { x: s.x0 + p.x, w: cv.width, cv, pl: [], e: 0, rprop: 1 }; // el lienzo de S trae 1 px de borde
      for (const [a, b, ph, m] of p.pl || [[0, cv.width - 2, cv.height - 2]]) { const pl = addPlat({ x0: lot.x + 1 + a, x1: lot.x + 1 + b, h: ph, k: m === 'c' ? 'plank' : 'prop', bounce: m === 'b', crumble: m === 'c' ? 1 : 0 }); pl.ok = true; lot.pl.push(pl); if (!zen) { const n = min(5, fl((b - a - 6) / 11)); for (let i = 0; i < n; i++) addObj({ t: 'coin', x: (pl.x0 + pl.x1) / 2 + (i - (n - 1) / 2) * 11, h: ph + 9 }); } }
      lots.push(lot); });
    for (const [x, n] of e.tablas || []) { const x0 = s.x0 + x, x1 = x0 + n; if (!zen) terr.push({ x0, x1, pit: 1, rgap: 1, z }); addPlat({ x0: x0 - 1, x1: x1 + 1, h: 0, k: zen ? 'tabla' : 'plank', crumble: zen ? 0 : 1 }).ok = true; } // en el paseo no se caen
    // un rebote dura un segundo largo: si la caída da justo en el hueco, este tramo va pegado al siguiente
    const cae = (e.piezas || []).some((p, k) => (p.pl || []).some(([a, b, , m]) => m === 'b' && s.x0 + p.x + a + sp * .85 < genX + 48 && s.x0 + p.x + b + sp * 1.2 > genX - 8));
    if (e.hueco && !zen && !cae) { const gap = clamp(rd(sp * .33), 24, 48); terr.push({ x0: genX, x1: genX + gap, pit: 1, rgap: 1, z }); coinArc(genX + gap / 2, 30, 3, 10); genX += gap; }
    if (zen) return; if (e.cruce) MECA.cruza(e, sp);
    if (primero) { for (let i = 0; i < 5; i++) addObj({ t: 'coin', x: s.x0 + CX + 110 + i * 13, h: 9 }); ultimo = s.x0 + CX + 40 + sp * 1.4; }
    reparte(s, e, id, sp); if (genX > s.x1) ultimo = max(ultimo, genX - sp * (e.cruce ? 0 : .35)); if (!primero) roofPower(s, 0); // después de un salto, un respiro
  };
  { const f0 = roofEnter; roofEnter = function () { if (CAMINO[z]) { hills = []; curE = camE = 0; } return f0(); }; }
  { const f0 = roofLeave; roofLeave = function (n) { if (CAMINO[z] && roofMode) { hills = []; curE = camE = 0; suelta(); } return f0(n); }; }

  /* ---------- dibujo ---------- */
  const ve = (camX, f) => { for (const s of terr) if (s.rb && s.rb.set && CAMINO[s.z]) { const x = rd(s.x0 - camX); if (x > W + MG || x + s.x1 - s.x0 < -MG) continue; f(s, x, esc(s)); } };
  const baseY = (s, cy) => GY + cy + rd(camE - elev(s.x0)); // dónde cae en pantalla el piso del comienzo de la escena
  const avance = () => { let q = tandas[0]; for (const k of tandas) if (dist >= k[0]) q = k; if (!q) return 0; const u = clamp((dist - q[0]) / max(1, q[1]), 0, 1); return q[2] ? 1 - u : u; };
  function escena(camX, cy) {
    const c = CAMINO[z]; if (c.lejos) c.lejos(GY + cy, camX, avance()); else R(0, 0, W, H, c.base);
    if (c.calle) pasaCalle(c, camX, GY + cy);
    ve(camX, (s, x) => { const cv = telon(s.z, s.rb.set); g.drawImage(cv, x - MG, baseY(s, cy) - cv.up); });
  }
  function encima(camX, cy) { // el piso ya está puesto: lo que se mueve
    ve(camX, (s, x, e) => { if (!e.vivo) return; g.save(); g.translate(x, baseY(s, cy)); e.vivo(e.w, t); g.restore(); });
    if (roofExitX) for (const l of lots) if (l.cv && abs(l.x + l.w / 2 - 2 - roofExitX) < 2) g.drawImage(l.cv, rd(l.x - camX), GY + cy + EY(roofExitX) - l.cv.height + 1); // la puerta, siempre a la vista
  }
  { const f0 = drawRoofs; drawRoofs = function (camX, cy) {
    const c = CAMINO[z]; if (!c) return f0(camX, cy);
    ve(camX, (s, x, e) => { const cv = suelo(s.z, s.rb.set), n = s.x1 - s.x0, i1 = min(n, W - x + 1), y0 = baseY(s, cy); let i = max(0, -x); // por tiras de la misma altura
      while (i < i1) { const h = rd(perfilE(e, i + .5)); let j = i + 1; while (j < i1 && rd(perfilE(e, j + .5)) === h) j++; const y = y0 - h; g.drawImage(cv, i, 0, j - i, cv.height, x + i, y, j - i, cv.height); if (y + cv.height < H) R(x + i, y + cv.height, j - i, H - y - cv.height, c.bajo || c.base); i = j; } });
    for (const p of plats) if (p.k === 'tabla') { const x = rd(p.x0 - camX), n = p.x1 - p.x0, y = GY + cy + EY((p.x0 + p.x1) / 2); R(x, y, n, 4, '#b8854a'); R(x, y, n, 1, CREAM); R(x, y + 3, n, 1, '#7a5230'); }
    encima(camX, cy); MECA.dibuja(camX, cy);
  }; }
  { const f0 = drawRoofBack; drawRoofBack = function () { if (!CAMINO[z]) f0(); }; }
  { const f0 = drawScene; drawScene = function (dt) { if (!caminoDe()) return f0(dt); const v = sky.live, K = T, n = K.fog, d = K.dark; sky.live = 0; K.fog = K.dark = null; try { f0(dt); } finally { sky.live = v; K.fog = n; K.dark = d; } }; } // la luz y la niebla son las de cada lugar
  { const f0 = drawCat; drawCat = function (camX, cy) { const c = caminoDe(); if (c && c.tras && !noCat) c.tras(rd(dist - camX), GY - cat.y + cy + EY(dist), cat); f0(camX, cy); if (!c) return; if (c.frente) c.frente(GY + cy, camX, avance()); if (c.oscuro) MECA.oscuro(c.oscuro, camX, cy); };  } // tras: algo que lleva el gato (esquíes); frente: niebla o ramas por delante
  { const f0 = caminoFoto; caminoFoto = function (i) {
    const c = CAMINO[i]; if (!c || caminoFoto[i]) return caminoFoto[i] || f0(i);
    const old = [z, T, W, H, GY, CX, camY, camE, dist, terr, hills, tandas, roofMode, calle, calleT, calleP], keys = new Set(SC.keys());
    try {
      W = 220; H = 125; GY = H - 14; CX = 60; z = i; T = TH[i]; camY = 0; dist = 0; roofMode = true; const [id, x0] = c.foto, e = c.esc[id]; terr = [{ x0: 0, x1: e.w, h: 0, z: i, rb: { set: id } }]; hills = [{ x: 0, e: 0 }]; camE = perfilE(e, x0 + 110); tandas = []; calle = []; calleP = []; calleT = elapsed; if (c.calle) calle.push({ x: x0 - 40, id: c.calle.foto || c.calle.inicio }); dist = x0;
      return caminoFoto[i] = draw(W, H, () => { escena(x0, 0); (e.piezas || []).forEach((p, k) => { const cv = pieza(i, id, k); g.drawImage(cv, rd(p.x - x0), GY - cv.height + 1 + rd(camE - perfilE(e, p.x + cv.width / 2))); }); drawRoofs(x0, 0); });
    } finally { [z, T, W, H, GY, CX, camY, camE, dist, terr, hills, tandas, roofMode, calle, calleT, calleP] = old; for (const k of SC.keys()) if (!keys.has(k)) SC.delete(k); }
  }; }
}
