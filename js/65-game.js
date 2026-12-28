'use strict';
/* ============ Motor del juego: estado, generación de niveles, física, objetos y dibujo ============ */
let gravK = () => 1; // gravedad del lugar donde está el gato (99-mecanicas)
const BASE_SPEED = 104, GRAV = 880, JUMP_V = 288, CAT_H = 9, SLIDE_H = 4;
let state = 'cover', T = null, z = 0, t = 0, clock = 0, dist = 0, camY = 0, shake = 0;
let score = 0, money = 0, life = 1, coinSlot = 0, stage = 0, suit = false, power = 0, inv = 0, elapsed = 0, newBest = false, hitsRun = 0;
let cat = {}, lots = [], plats = [], objs = [], fx = [], floats = [], terr = [];
let genX = 0, cityX0 = 0, portalX = 0, hzNext = 0, pickNext = 0, pickI = 0, souvPlaced = false, lastKind = '', seedN = 1, vehNext = 0, demo = false;
let L_sky, L_far, L_mid, L_near, L_ground, cruce = null, flash = 0, banner = 0, bannerTxt = ['', ''];
let boss = null, face = 1, bossStage = -1, introT = 0, overT = 0;
let guiaOn = false, guiaT = 0, guiaVista = false; // guía de movimientos: el juego espera hasta que se toca algo. guiaVista: ya salió desde que se abrió el juego
// en la pelea con un jefe el gato no corre solo: se mueve con izquierda/derecha (teclas o botones táctiles)
let inL = 0, inR = 0, tL = 0, tR = 0;
// posición que mira la cámara: el gato, salvo en la pelea con un jefe (cámara fija)
let finalMap = null, finalCamera = null;
const viewX = () => finalCamera ?? (boss ? boss.cam + CX - frenaX(boss) : dist);
// modo de juego: tour (vuelta al mundo) · endless (una ciudad sin fin) · zen (paseo sin daño) · rush (jefe tras jefe)
let gmode = 'tour', modeCity = -1;
const BOSS_CADA = 2; // un jefe cada tantas ciudades (la 2.ª, la 4.ª, la 6.ª...)
const bossCity = () => !demo && (gmode === 'rush' || (gmode === 'tour' && stage % BOSS_CADA === BOSS_CADA - 1));
const clearLen = () => bossCity() ? W + 30 : 190;
let boomT = 0; // inmunidad cortita después de un BOOM
let djUses = 0, djMax = 2, fireShots = 0, bless = 0, fires = [], lmDone = 0, lastPortalX = -1e9, lastCity = 0, trip = [], chosen = -1, beforeKeys = 0, notice = '', noteT = 0, traffic = [], clouds = [];
// nivel (0 a 3) de cada poder comprado en la tienda
const plv = id => max((save.plv && save.plv[id]) || 0, save.owned.includes(id) || id === 'pw-star' ? 1 : 0); // la estrella viene de nivel 1
const MAGNET_REACH = [0, 20, 28, 36];
// Lo que suman la mascota elegida (PERKS) y las cartas de esta partida (runMods). Ver 84-mascotas.js
let runMods = {}, airCd = 0; // airCd: espera del doble salto del conejito
const mod = k => demo || gmode === 'zen' || typeof PERKS === 'undefined' ? 0 : ((PERKS[save.wear[0]] || PERKS[0]).m[k] || 0) + (runMods[k] || 0);
const maxLife = () => 1 + min(2, plv('pw-hearts')) + mod('life');
const baseRate = lv => .78 + min(lv, 14) * .055 + min(max(lv - 14, 0), 12) * .024;
const zenWalk = () => gmode === 'zen' && !demo; // paseo: el gato camina, no junta nada y nadie lo toca
const ZEN_PACE = .306, ZEN_TIME = 2; // paso del gato en el paseo, y cuántas veces más lento pasan el día y el clima
const zenStay = () => zenWalk() && save.zenStay; // paseo sin portal: la misma ciudad para siempre
let lapX0 = 0; // desde dónde se reparten los edificios emblemáticos (se renueva en cada vuelta a la misma ciudad)
// Primeras tres ciudades o tramos de 40 s. La cuarta recupera la curva original.
const openingPace = [.85, .90, .95];
const runRate = lv => baseRate(lv) * (openingPace[lv] ?? 1);
const speedNow = () => {
  if (zenWalk()) return BASE_SPEED * ZEN_PACE;
  if (demo) return BASE_SPEED * baseRate(stage) * .45;
  return BASE_SPEED * (gmode === 'rush' ? baseRate(stage) : runRate(stage));
};
// El visor mide el ritmo de la ciudad respecto al arranque, sin efectos temporales.
const paceLabel = lv => Number((runRate(lv) / runRate(0)).toFixed(2)) + '×';
const cityLen = () => zenWalk() ? 3000 : 4300 + min(stage, 6) * 260;
const say = (m, d = 1.6) => { notice = m; noteT = d; };
const pickW = arr => { let s = 0; for (const a of arr) s += a.p || 1; let r = rand() * s; for (const a of arr) { r -= a.p || 1; if (r <= 0) return a; } return arr[0]; };

/* ---------- capas ---------- */
// Cada capa del fondo tiene su franja de altura, para que ninguna tape a la de atrás: cielo > emblemas lejanos > horizonte > medio > barrio > árboles.
// FRANJAS: altura (px sobre la vereda) que puede tener el grueso de cada capa; las puntas sueltas (torres, cúpulas) pasan un poco. alta = ciudades de rascacielos.
const FRANJAS = { horizonte: 50, medio: 42, barrio: 33, cerca: 23 }, FRANJAS_ALTAS = { horizonte: 74, medio: 57, barrio: 40, cerca: 25 }, RASCACIELOS = [3, 15, 19, 21, 31, 33, 46], franjaPx = new Map();
const LEJOS_SUBE = { 6: 26, 9: 24, 17: 14, 20: 20, 39: 16 }; // ciudades con emblemas lejanos bajitos: se suben para que asomen sobre el horizonte
// cuántos píxeles hay que bajar la tira s para que entre en su franja; base = a qué altura del dibujo está la vereda
function franja(k, s, base) {
  if (!isCity(z)) return 0; const id = k + z; if (franjaPx.has(id)) return franjaPx.get(id);
  const w = s.width, h = s.height, d = s.getContext('2d').getImageData(0, 0, w, h).data, a = [];
  for (let x = 0; x < w; x += 2) { let y = 0; while (y < h && d[(y * w + x) * 4 + 3] < 128) y++; a.push(base - y); }
  a.sort((p, q) => p - q); const v = max(0, rd(a[fl(a.length * .72)] - (RASCACIELOS.includes(z) ? FRANJAS_ALTAS : FRANJAS)[k])); franjaPx.set(id, v); return v;
}
// El emblema lejano se desvanece a medida que se acerca el de verdad (el que se trepa), y vuelve cuando quedó atrás: nunca se ven los dos juntos.
// CON_DOBLE: ciudades donde el del fondo es el mismo edificio. SUELTO: las que además tienen paisaje que tiene que quedarse (el Fuji, las colinas toscanas).
const CON_DOBLE = [0, 1, 3, 6, 9, 12, 16, 18, 20, 23, 31, 34, 35, 36, 38, 43, 45, 46], SUELTO = [0, 36], dobleEst = { v: 1, z: -1, t: 0 };
let sinEmblema = false, L_farSin = null; // sinEmblema: lo mira el dibujo del fondo para no pintar el emblema
function emblemaVe() { // 1 = se ve entero, 0 = no se ve
  if (!CON_DOBLE.includes(z)) return 1; let v = 1; const cx = viewX() - CX;
  for (const l of lots) if (l.lm) { const a = l.x - cx, b = a + l.w, d = a > W ? a - W : b < 0 ? -b : 0; v = min(v, clamp((d - 12) / 110, 0, 1)); }
  const e = dobleEst, dt = t - e.t; if (e.z !== z || dt < 0 || dt > .5) e.v = v; else e.v += clamp(v - e.v, -dt * 1.6, dt * 1.6); e.z = z; e.t = t; return e.v;
}
/* La capa más lejana también se repite sin fin. Para que no se note la unión: lo que se sale por una punta entra por la otra
   (el cable de un puente, media palmera), las lomas cierran solas (FAR.cierra) y, en FALDA, la loma que queda cortada baja del otro lado. */
const FALDA = [7, 16];
function lejosTira(w, h, fn) {
  FAR.ancho = w;
  try { return draw(w, h, () => {
    for (const d of [-w, w]) { g.save(); g.translate(d, 0); fn(w, h); g.restore(); }
    fn(w, h); if (!FALDA.includes(z)) return;
    const px = g.getImageData(0, 0, w, h).data, tope = x => { let y = 0; while (y < h && px[(y * w + x) * 4 + 3] < 200) y++; return y; }, a = tope(0), b = tope(w - 1), izq = a > b, x0 = izq ? w - 1 : 0, y0 = min(a, b); // izq: la alta es la punta derecha y baja sobre el principio
    const col = y => { const i = (min(h - 1, y) * w + x0) * 4; return 'rgb(' + px[i] + ',' + px[i + 1] + ',' + px[i + 2] + ')'; }, c = col(y0 + 2), M = 130;
    g.save(); g.globalCompositeOperation = 'destination-over'; for (let k = 0; k < M; k++) { const y = y0 + rd((h - y0) * (1 - cos(k / M * PI)) / 2 + sin(k / 7) * min(1.5, k / 20)); R(izq ? k : w - 1 - k, y, 1, h - y, c); } g.restore();
  }); } finally { FAR.ancho = 0; }
}
let lejosDa = 0; // lo ya recorrido en las vueltas anteriores de Sin fin: ahí cityX0 se corre, pero el fondo sigue de largo
function lejosX() { const w = L_far.width, o = rd((viewX() - cityX0 + lejosDa) * .065) + 10, x = -(((o % w) + w) % w); return x + w < W ? [x, x + w] : [x]; } // dónde va cada copia que se ve
function buildLayers() {
  if (!T) return; const pal = T.pal, key = z + ':' + W + 'x' + H;
  L_sky = cache('sky' + key, () => buildSky(T));
  L_far = cache('far' + key, () => lejosTira(W + 260, 170, (w, h) => { if (T.far) T.far(w, h, pal[3], pal[4], pal[5]); }));
  L_farSin = SUELTO.includes(z) ? cache('farSin' + key, () => { sinEmblema = true; try { return lejosTira(W + 260, 170, (w, h) => T.far(w, h, pal[3], pal[4], pal[5])); } finally { sinEmblema = false; } }) : null;
  L_mid = T.mid ? cache('mid' + z, () => buildStrip({ c: isCity(z) ? mix(pal[4], pal[2], .4) : pal[4], c2: mix(pal[4], pal[2], isCity(z) ? .58 : .35), ...T.mid }, z * 13 + 3, T.mid.h || 96)) : null;
  L_near = T.near ? cache('near' + z, () => buildStrip({ c: pal[5], c2: mix(pal[5], pal[6], .4), ...T.near }, z * 17 + 5, T.near.h || 64)) : null;
  L_ground = cache('gr' + key, () => buildGround(T));
  initAmb(T);
  traffic = [];
  const fleet=cityFleet(), start=fl(rand()*fleet.length);
  for(let lane=0;lane<2 && fleet.length;lane++){
    const c={fleet, index:(start+lane)%fleet.length,x:W*(lane?.87:.26),v:(lane?-1:1)*(fleet[0].kind?19:38+rand()*19),lane};
    c.cv=cache('road:'+z+':'+c.index,()=>streetSprite(fleet[c.index]));traffic.push(c);
  }
  clouds = []; for (let i = 0; i < (T.clouds ?? 4); i++) clouds.push({ x: rand() * W, y: 8 + rand() * GY * .45, k: i % 3, v: 2 + rand() * 3 });
}
onResize.push(() => { finalMap = null; if (T) buildLayers(); });
let nextVista = Infinity;
function enterCity(zz, x0) {
  nextVista = [10,22,40].includes(zz) ? x0+720 : Infinity;
  if (roofMode) roofLeave(true); // si se cambia de ciudad estando arriba, se vuelve a la calle
  lmT=0;raptorGap=0;roofNext=0;routeReward=0; z = zz; T = TH[z]; cityX0 = lapX0 = x0; lejosDa = 0; portalX = demo ? x0 + cityLen() : gmode === 'endless' || zenStay() ? 1e9 : gmode === 'rush' ? x0 + 2 * W + 190 : x0 + cityLen(); genX = max(genX, x0); genHold = false; souvPlaced = false; lmDone = 0; lastKind = ''; hzNext = x0 + (stage ? 230 : 340); pickNext = x0 + (!demo && plv('pw-rain') ? 252 : 420); vehNext = x0 + 500;
  rollSky(zz); buildLayers(); if (typeof musicSync === 'function') musicSync();
}

/* ---------- terreno ---------- */
/* Relieve: en algunas ciudades (T.hills) la calle sube y baja. La partida sigue midiendo todas las alturas desde el
   piso de cada lugar, así la física y la dificultad no cambian; el relieve solo corre el dibujo hacia arriba o abajo
   según la x. Los lotes (edificios, plazas, pozos) quedan siempre en un tramo llano: la altura cambia solo en las rampas. */
let hills = [], curE = 0, camE = 0, hillDir = 1; // hills: nodos {x, e} ordenados; curE: altura donde se está generando
function elev(x) {
  const n = hills.length; if (!n) return 0; if (x <= hills[0].x) return hills[0].e;
  for (let i = 1; i < n; i++) { const b = hills[i]; if (x < b.x) { const a = hills[i - 1]; let u = (x - a.x) / (b.x - a.x); if (b.st) { const k = max(1, rd(abs(b.e - a.e) / b.st)); u = fl(u * k) / k; } return a.e + (b.e - a.e) * u; } } // con st sube en peldaños
  return hills[n - 1].e;
}
const EY = x => hills.length ? rd(camE - elev(x)) : 0; // cuánto se corre en pantalla lo que está en x
function addRamp(de, quiet) {
  const Hc = T.hills || {}, kk = Hc.k || [2.3, 3.5], w = max(Hc.stairs ? 20 : 34, rd(abs(de) * lerp(kk[0], kk[1], rand()))), x0 = genX; // k: cuántos px de largo por cada px de altura
  if (!hills.length || hills[hills.length - 1].x < x0) hills.push({ x: x0, e: curE });
  curE += de; hills.push({ x: x0 + w, e: curE, st: Hc.stairs });
  const lot = { x: x0, w, pl: [], ramp: de, z }; lots.push(lot); genX += w; lastKind = 'r';
  if (demo) return;
  if (quiet) { for (let x = x0 + 14; x < genX - 8; x += 15) addObj({ t: 'coin', x, h: 9 }); } else populate(x0, genX, lot);
}
// corta el relieve en x (para los trucos que saltan de ciudad): de ahí en adelante se vuelve a generar
function cutHills(x) { if (!hills.length) return; const e = elev(x); hills = hills.filter(n => n.x < x); hills.push({ x, e }); curE = e; }
function groundH(x) { let h = 0; for (const s of terr) if (x >= s.x0 && x < s.x1) { if (s.pit) return null; h = max(h, s.h); } return h; }
const isPitNear = (x, m) => terr.some(s => s.pit && x > s.x0 - m && x < s.x1 + m);

/* ---------- generación ---------- */
function addPlat(p) {
  p.ok = p.h <= 44 || plats.some(q => q.ok && q.h < p.h && p.h - q.h <= 38 && q.x0 < p.x1 - 6 && q.x1 > p.x0 - 60);
  plats.push(p); return p;
}
let cleanRun = 0, achT = 0, warping = false;
let bud = { x: 0, h: 20 }; // compañero: lugar y estado (84-companeros.js)
/* clima y hora del día: la misma ciudad a veces de noche, al atardecer, con lluvia o con nieve. Solo cambia lo que se ve */
let sky = { name: '', tint: null, rain: 0, snow: 0 }, drops = [];
const SNOWY = [0, 1, 3, 11, 12, 19, 20, 21, 22, 32, 33, 37, 40, 47], DRY = [2, 46];
const lum = hex => { const n = parseInt(hex.slice(1, 7), 16); return (.3 * (n >> 16) + .59 * ((n >> 8) & 255) + .11 * (n & 255)) / 255; };
function rollSky(zz) {
  sky = { name: '', tint: null, rain: 0, snow: 0 }; drops = [];
  if(!demo && isCity(zz) && (gmode==='zen'||gmode==='endless')){sky.live=true;return}
  if (demo || !isCity(zz) || (save.games || 0) < 2) return; // las dos primeras partidas, todo como siempre
  const Tz = TH[zz], dark = !!Tz.dark || lum(Tz.sky[0]) < .3, r = rand(), names = [];
  if (r < .15) { sky.tint = '#ffb88a'; names.push('Atardecer'); } else if (r < .3 && !dark) { sky.tint = '#99a1ea'; names.push('Noche'); }
  if (!DRY.includes(zz) && !(Tz.amb && Tz.amb[0] === 'snow') && rand() < .2) { if (SNOWY.includes(zz) && rand() < .5) { sky.snow = 1; names.push('Nieve'); } else { sky.rain = 1; names.push('Lluvia'); if (!sky.tint) sky.tint = '#c2cbdc'; } }
  sky.name = names.join(' y ').toUpperCase(); const n = sky.rain ? 70 : sky.snow ? 55 : 0; for (let i = 0; i < n; i++) drops.push({ x: rand() * (W + 60), y: rand() * H, v: sky.rain ? 190 + rand() * 80 : 18 + rand() * 16, p: rand() * 6.28 });
}
const skyTag = () => sky.name ? ' · ' + sky.name : '';
function drawSky(dt, scroll) {
  const oldAlpha=g.globalAlpha;
  if(sky.live)g.globalAlpha*=sky.amount;
  if (drops.length) { for (const d of drops) { d.y += d.v * dt; d.x -= scroll * .6 + (sky.rain ? d.v * .28 * dt : sin(t * 1.4 + d.p) * .25); if (d.y > H) { d.y = -4; d.x = (sky.live ? (d.x+87)%(W+60) : rand() * (W + 60)); } if (d.x < -6) d.x += W + 60; if (sky.rain) { g.fillStyle = '#d8e6ff90'; g.fillRect(rd(d.x), rd(d.y), 1, 3); g.fillRect(rd(d.x) + 1, rd(d.y) - 2, 1, 2); } else { g.fillStyle = '#ffffffd0'; g.fillRect(rd(d.x), rd(d.y), d.v > 26 ? 2 : 1, d.v > 26 ? 2 : 1); } } }
  g.globalAlpha=oldAlpha;
  if (sky.tint) { g.globalCompositeOperation = 'multiply'; g.fillStyle = sky.tint === '#99a1ea' ? '#ccd0fc' : sky.tint; /* el cielo de noche ya es oscuro: el tinte va más suave para que brille la luna */ g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; }
} // para los logros: ciudades seguidas sin golpes
let genHold = false, forceCity = false; // forceCity: el truco de elegir ciudad deja empezar en cualquiera
function gen() { let n = 0; while (!genHold && genX < dist + W + 180 && n++ < 8) nextLot(); }
function nextLot() {
  if (roofMode) return addRoofBlock(); // modo techos: el mundo son azoteas largas
  // relieve: antes del tramo final (y en una ciudad llana que hereda altura) la calle baja hasta el nivel del portal
  const Hc = T.hills;
  if (curE > 0 && !demo && (!Hc || genX > portalX - clearLen() - curE * 3 - 170)) return addRamp(-curE, true);
  // antes del portal queda un tramo despejado, sin edificios ni plataformas
  if (!demo && genX >= portalX - clearLen()) return void (genHold = true);
  const quiet = demo || genX - cityX0 < (stage ? 190 : 360) || genX > portalX - clearLen() - 140 || genX < roofCalm, Lw = T.lots || {}, r = rand();
  if (!quiet && genX>=nextVista && genX<portalX-clearLen()-550 && lastKind!=='g' && lastKind!=='k'){
    nextVista=genX+1900;
    return scenicStop();
  }
  if (!quiet && Hc && lastKind !== 'r' && lastKind !== 'k' && genX < portalX - clearLen() - 420 && rand() < Hc.p) { // una cuesta
    if (curE <= 0) hillDir = 1; else if (curE >= Hc.max) hillDir = -1; else if (rand() < .25) hillDir = -hillDir;
    const de = clamp(curE + hillDir * rd(lerp(Hc.step[0], Hc.step[1], rand())), 0, Hc.max) - curE;
    if (abs(de) >= 8) return addRamp(de);
  }
  if (!quiet && T.roofs && !zenWalk() && (T.roofs.entry === 'pasillo' || (!Hc && curE <= 0)) && lastKind !== 'g' && genX > max(roofNext, cityX0 + cityLen() * .28) && genX < portalX - clearLen() - 1500 && roofRoll()) return addRoofStairs();
  if (!quiet && r < (Lw.g ?? .09) && lastKind !== 'g' && T.pit && (demo || gmode !== 'zen')) return addPit();
  if (!quiet && r < (Lw.g ?? .09) + (Lw.p ?? .15) && lastKind !== 'p' && T.plaza) return addPlaza();
  const lm = LM[z];
  if (!quiet && lm && lmDone < lm.length && genX > lapX0 + cityLen() * (lmDone + 1) / (lm.length + 1) - 120) return addLandmark(lm[lmDone++]);
  addBuilding(quiet);
}
// Una cornisa amplia al azar, dentro del alcance de un salto sostenido.
function souvenirLedge(lot) {
  const ceiling = jumpTop() - 4;
  const l = lot.pl.filter(p => p.ok && !p.bounce && !p.crumble && p.h >= 16 &&
    p.h <= ceiling && p.x1-p.x0 >= 26);
  return l.length ? pick(l) : undefined;
}
function placeSouvenir(p, fallbackX) {
  const x = p ? (p.x0+p.x1)/2 : fallbackX;
  // la altura cambia en cada partida: desde el piso hasta lo que alcanza un salto común desde la calle
  const hi = min(jumpTop() + 17, 80), lo = objs.some(o => o.t === 'hz' && abs(o.x - x) < 34) ? min(28, hi) : 14;
  let h = lo + rand() * (hi - lo); for (const q of plats) if (q.x0 < x + 8 && q.x1 > x - 8 && abs(h - q.h - 3) < 9) h = q.h + 12 <= hi ? q.h + 12 : q.h - 8; // sin quedar cortado por una cornisa
  objs = objs.filter(o=>o.t!=='coin'||abs(o.x-x)>13||abs(o.h-h)>12);
  addObj({t:'item',k:'souv',x,h});
  souvPlaced = true;
}
function addLandmark(def) {
  const cv = cache('lm' + z + def.n, () => draw(def.w, def.h, () => {
    def.d(def.w, def.h, v => def.h - v, T.pal);
    for (const [x0, x1, h] of def.p) { R(x0, def.h - h, x1 - x0, 1, T.edge); if (T.snow) R(x0, def.h - h - 1, x1 - x0, 2, '#fff'); }
  }));
  genX += 14; const lot = { x: genX, w: def.w, cv, pl: [], lm: def };
  for (const p of def.p.slice().sort((a, b) => a[2] - b[2])) { const pl = addPlat({ x0: genX + p[0], x1: genX + p[1], h: p[2], k: 'lm', bounce: p[3] }); pl.ok = true; lot.pl.push(pl); }
  lots.push(lot);
  const top = lot.pl[lot.pl.length - 1];
  for (const pl of lot.pl) if (pl !== top) addObj({ t: 'coin', x: (pl.x0 + pl.x1) / 2, h: pl.h + 9 });
  if (!souvPlaced && T.souv) placeSouvenir(souvenirLedge(lot), genX + def.w/2);
  else for (let i = -1; i <= 1; i++) addObj({ t: 'coin', x: (top.x0 + top.x1) / 2 + i * 10, h: top.h + 10 });
  genX += def.w + 14; lastKind = 'l'; hzNext = max(hzNext, genX + 30);
}
function addBuilding(quiet) {
  const st = pickW(T.bld), rng = RNG(seedN++ * 7919 + z * 131), B = (T.levanta || building)(st, T, rng); /* T.levanta: La Habana, edificios venidos abajo */
  if (T.tint) { const x = B.cv.getContext('2d'); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = T.tint[1]; x.fillStyle = T.tint[0]; x.fillRect(0, 0, B.cv.width, B.cv.height); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; }
  const lot = { x: genX, w: B.w, cv: B.cv, B, pl: [] };
  for (const p of B.plats.slice().sort((a, b) => a.h - b.h)) lot.pl.push(addPlat({ x0: genX + p.x0, x1: genX + p.x1, h: p.h, k: p.k }));
  lots.push(lot); const x0 = genX; genX += B.w;
  if (!quiet && !zenWalk() && rand() < .2) { // callejón ancho con un tablón flojo que se cae al pisarlo
    const gap = 34 + fl(rand() * 24), h = B.top <= 58 && rand() < .6 ? B.top : pick([30, 58]);
    lot.pl.push(addPlat({ x0: genX - 3, x1: genX + gap + 3, h, k: 'plank', crumble: 1 })); genX += gap; lastKind = 'k';
  } else { if (rand() < (T.alley ?? .3)) genX += 6 + fl(rand() * 18); lastKind = 'b'; }
  if (!quiet) populate(x0, genX, lot); else if (!demo) coinsOn(lot, .3);
}
function addPlaza() {
  const items = [], n = 2 + fl(rand() * 3), rng = RNG(seedN++ * 104729); let w = 10, hayUno = lots.some(l => l.uni); // uni: monumento único, no se ven dos a la vez
  for (let i = 0; i < n; i++) { let e = pickW(T.plaza); if (e.uni) { if (hayUno) e = pickW(T.plaza.filter(q => !q.uni)); else hayUno = true; } const pr = PP[e.k]({ edge: T.edge, ...e }, rng); if (!pr.plats.length) pr.cv = sinBorde(pr.cv); items.push({ pr, x: w, e }); w += pr.w + 8 + fl(rand() * 22); }
  const hh = max(...items.map(i => i.pr.cv.height)), cv = draw(w, hh, () => { for (const it of items) g.drawImage(it.pr.cv, it.x, hh - it.pr.cv.height); });
  const lot = { x: genX, w, cv, pl: [], plaza: 1, uni: items.some(i => i.e.uni) };
  for (const it of items) for (const p of it.pr.plats) lot.pl.push(addPlat({ x0: genX + it.x + p.x0, x1: genX + it.x + p.x1, h: p.h, k: p.k, bounce: p.bounce }));
  lots.push(lot); const x0 = genX; genX += w; lastKind = 'p'; populate(x0, genX, lot);
}
function addPit() {
  const sp = speedNow(), w = clamp(rd(sp * .36 * (T.gap || 1)), 30, 70), x0 = genX + 26;
  for (const o of objs) if ((o.t === 'hz' || o.t === 'drop') && o.x > x0 - 100 && !o.onPl && !(o.d && o.d.b === 'fl')) { o.gone = true; if (o.pl) o.pl.dead = true; if (o.pl2) o.pl2.dead = true; }
  objs = objs.filter(o => !o.gone || o.x < dist + W * .5);
  terr.push({ x0, x1: x0 + w, pit: 1, z });
  lots.push({ x: genX, w: w + 52, pit: [x0, x0 + w] });
  const mid = x0 + w / 2;
  if (T.pitPlat === 'boat' && rand() < .6) addHz(T.boat || 'bote', mid, -3);
  else if (T.pitPlat === 'stone') { addPlat({ x0: mid - 7, x1: mid + 7, h: 2, k: 'stone', lily: 1 }); }
  for (let i = -2; i <= 2; i++) addObj({ t: 'coin', x: mid + i * 11, h: 35 - i*i * 4 });
  genX += w + 52; lastKind = 'g'; hzNext = max(hzNext, genX + sp * .5);
}
function addObj(o) {
  if (zenWalk() && (o.t === 'coin' || o.t === 'item')) return o;
  if (o.t === 'coin') {
    // Conservar una de cada dos posiciones mantiene el dibujo de los arcos.
    if (coinSlot++ % 2) return o;
    const level = plv('pw-coins');
    if (level && rand() < (level === 1 ? .06 : .09)) o.value = level === 1 ? 5 : 10;
  }
  objs.push(o);
  return o;
}
/* vecina asomada al balcón: sostiene la cuerda de la canasta */
const vecinaSpr = n => cache('vecina' + n, () => S(11, 12, () => { const p = ['#2b2440', '#8a8a96', '#5a3a2a'][n - 1], r = ['#e8455a', '#ffd23a', '#fff4d8'][n - 1]; EB(1, 0, 7, 7, p); EB(2, 1, 6, 6, SKINS[3]); R(2, 1, 6, 2, p); P(6, 4, INK); R(1, 7, 7, 5, r); L(6, 8, 10, 10, SKINS[3], 2); }));
let haciaAve = () => false; // ¿la caída va derecho a un pájaro de una bandada? (97-ataques)
const CUELGA = ['ice', 'rp', 'pd', 'hg']; // lo que cae o cuelga (carámbanos, sogas, péndulos, tendederos): en el paseo no aparece
function addHz(id, x, h, extra) {
  const d = (extra && extra.vr) || HZ[id]; if (!d || zenWalk() && CUELGA.includes(d.b)) return null; // vr: la misma ficha en otra talla (97-ataques)
  const o = { t: 'hz', d, x, h: h ?? 0, ph: rand() * 6.28, x0: x, tm: 0, st: 0, ...extra };
  if(d.b==='sw'){o.h=(o.b0||0)+78;o.ox=.32*max(0,x-dist-speedNow()*1.45-30)}
  if (d.b === 'fl' || d.b === 'hg') { const yy = d.y || [14, 40]; o.h = o.base = extra && extra.base != null ? extra.base : yy[0] + rand() * (yy[1] - yy[0]); }
  if (d.b === 'pp' && d.y) o.h = d.y[0] + rand() * (d.y[1] - d.y[0]);
  if (d.b === 'vh' || d.solid || d.b === 'boat') {
    const f = frames(d)[0], top = d.top ?? f.top ?? sprH(f) - 2, tx = d.tx || [f.tx0 ?? -sprW(f) / 2 + 2, f.tx1 ?? sprW(f) / 2 - 2];
    o.top = top; o.tx = tx; o.pl = addPlat({ x0: x + tx[0], x1: x + tx[1], h: (d.fly || o.h) + top, o, k: 'veh' }); o.pl.ok = true;
    if (f.top2) { o.pl2 = addPlat({ x0: x - sprW(f) / 2 + 1, x1: x + sprW(f) / 2 - 1, h: o.h + sprH(f) - f.top2 - 1, o, k: 'veh' }); o.pl2.ok = true; }
    if (d.fly) o.h = d.fly;
  }
  objs.push(o); return o;
}
function coinArc(x, h, n = 3, sp = 12) { for (let i = 0; i < n; i++) { const u = i - (n - 1) / 2; addObj({ t: 'coin', x: x + u * sp, h: h - u * u * 5 }); } }
function coinsOn(lot, p) {
  for (const pl of lot.pl) {
    if (!pl.ok || rand() > p) continue; const len = pl.x1 - pl.x0, n = min(4, fl((len - 8) / 13));
    for (let i = 0; i < n; i++) addObj({ t: 'coin', x: pl.x0 + len / 2 + (i - (n - 1) / 2) * 13, h: pl.h + 9 });
  }
}
function populate(x0, x1, lot) {
  const sp = zenWalk() ? BASE_SPEED * .6 : speedNow(), diff = zenWalk() ? 0 : min(1, stage / 7), Hh = T.haz, gapK = T.gap || 1;
  let x = max(hzNext, x0 + 8);
  while (x < x1 - 4) {
    if (isPitNear(x, 44)) { x += 30; continue; }
    const cats = [['low', 3], ['move', 2 + diff * 2], ['air', 1.6 + diff], ['pop', 1.3], ['drop', lot.B && lot.B.wins.some(w => lot.x + w.x >= x && w.h < 82) ? 2.2 : 0], ['door', lot.B && lot.B.doors.some(dd => lot.x + dd.x >= x) ? 1 : 0], ['rope', lot.B && lot.B.top >= 50 && x <= lot.x + lot.B.w - 10 ? 1 : 0], ['pend', 1], ['hang', lot.B ? .9 : 0], ['veh', x > vehNext ? 1.6 : 0]]
      .filter(c => c[1] > 0 && !(zenWalk() && ['drop', 'rope', 'pend', 'hang'].includes(c[0])) && (c[0] === 'drop' ? T.drop : Hh[c[0]] && Hh[c[0]].length));
    if (!cats.length) break;
    let tot = 0; for (const c of cats) tot += c[1]; let r = rand() * tot, cls = cats[0][0]; for (const c of cats) { r -= c[1]; if (r <= 0) { cls = c[0]; break; } }
    let gap = sp * (lerp(1.32, .8, diff) + rand() * .5) * gapK, gh = groundH(x) || 0;
    if (cls === 'drop') {
      const w = lot.B.wins.filter(w => lot.x + w.x >= x && w.h < 82)[0]; x = lot.x + w.x;
      addObj({ t: 'drop', x, h: w.h, w, item: pick(T.drop.items), st: 0, tm: 0 }); w.used = 1;
    } else if (cls === 'door') {
      const dd = lot.B.doors.filter(dd => lot.x + dd.x >= x)[0]; x = lot.x + dd.x; addHz(pick(Hh.door), x, 0, { hid: 1 });
    } else if (cls === 'veh') {
      const id = pick(Hh.veh), d = HZ[id], f = frames(d)[0], o = addHz(id, x + sprW(f) / 2 + 20, gh);
      vehNext = x + 520 + rand() * 500; gap += sprW(f) + 40 + (d.v < 0 ? -d.v * 2.2 : 0);
      for (let i = -1; i <= 1; i++) addObj({ t: 'coin', x: o.x + i * 12, h: (d.fly || gh) + o.top + 9, ride: o, rx: i * 12 });
      if (d.cls === 'carpet') gap = sp * .7;
    } else {
      const id = pick(Hh[cls]), d = HZ[id];
      if (cls === 'rope') { /* cuelga de algo: un balcón con su vecina o una viga en la pared, siempre por debajo del techo */
        const bl = d.balcon ? lot.B.plats.filter(q => q.k === 'balc' && q.h >= 40 && q.h <= 100 && lot.x + q.x1 - 8 >= x).pop() : null; if (bl) x = max(x, lot.x + bl.x0 + 8);
        addHz(id, x, 0, { ah: bl ? bl.h : min(lot.B.top - 7, lot.B.viga || 92), vec: bl ? 1 + fl(rand() * 3) : 0 });
      } else if (cls === 'pend' || cls === 'hang') { const ah = lot.B ? min(lot.B.top, 100) : 70; addHz(id, x, d.b === 'ice' ? min(ah, 86) - 13 : 0, { ah }); }
      else if (cls === 'air') { const o = addHz(id, x + (d.b === 'sw' ? 60 : 0), 0, d.b === 'fl' && d.y && d.y[0] < 20 && rand() < .6 ? { base: 6 + rand() * 2 } : {}); if (o && o.largo) gap += o.largo; /* una bandada reserva la calle que ocupa */ else if (rand() < .2) coinArc(x - 26, 9, 2, 12); }
      else {
        const o = addHz(id, x, gh); const sH = sprH(frames(d)[0]);
        if (d.b !== 'pp' && rand() < .85) coinArc(x, gh + clamp(sH + 21, 32, 43), 5, 10);
        if (cls === 'low' && !d.solid && sH < 18 && rand() < (T.hills ? .16 : .32) * diff && !isPitNear(x + 30, 50)) addHz(pick(Hh.low.filter(q => !HZ[q].solid && sprH(frames(HZ[q])[0]) < 18).concat([id])), x + 22 + rand() * 6, gh);
        if (d.v) gap += d.v * 270 / (sp + d.v);
      }
    }
    if (lot.ramp) gap += sp * .22;
    x += gap;
  }
  hzNext = max(hzNext, x);
  /* plataformas del lote */
  for (const pl of lot.pl) {
    if (!pl.ok) continue; const len = pl.x1 - pl.x0;
    const hx = pl.x0 + len * (.5 + rand() * .3);
    if (len >= 54 && Hh.plat && rand() < .2 + .3 * diff && !objs.some(o => o.t === 'hz' && !o.onPl && abs(o.x - hx) < 60)) { const o = addHz(pick(Hh.plat), hx, pl.h); if (o) { o.onPl = pl; coinArc(hx, pl.h + 31); } }
    else if (rand() < .72) { const n = min(4, fl((len - 8) / 13)); for (let i = 0; i < n; i++) addObj({ t: 'coin', x: pl.x0 + len / 2 + (i - (n - 1) / 2) * 13, h: pl.h + 9 }); }
  }
  /* poderes: solo aparecen los que se desbloquearon en la tienda (la estrella sale siempre) */
  if (x1 > pickNext) {
    const ow = id => save.owned.includes(id), pool = [];
    if (ow('pw-life')) pool.push(['melon', 4]); if (ow('pw-shield')) pool.push(['armor', 3]);
    if (ow('jump2') && !djUses && !objs.some(o => o.k === 'wings')) pool.push(['wings', 1.8]);
    if (ow('pw-fire') && !fireShots && !objs.some(o => o.k === 'fire')) pool.push(['fire', 1.1]);
    pool.push(['star', pool.length ? 1.5 : 1]);
    let tot = 0; for (const q of pool) tot += q[1]; let r = rand() * tot, k = 'star'; for (const q of pool) { r -= q[1]; if (r <= 0) { k = q[0]; break; } }
    const cand = lot.pl.filter(p => p.ok && p.h >= 30 && p.x1 - p.x0 > 16 && !p.crumble), p = cand.length ? pick(cand) : null;
    const rain = !demo && plv('pw-rain'), x = p ? (p.x0+p.x1)/2 : x0+20, h = p ? p.h+18 : 30;
    const pair = rain >= 2 && rand() < .25;
    addObj({t:'item', k, x:pair ? x-9 : x, h});
    if (pair) {
      const other = pool.filter(q => q[0] !== k);
      addObj({t:'item', k:other.length ? pick(other)[0] : k, x:x+9, h});
    }
    pickNext = x1 + sp * (pool.length > 1 ? 8 + rand()*5 : 16 + rand()*8) * (rain ? .6 : 1) * (1 - mod('items'));
  }
  /* resortes sueltos para saltar más alto */
  if (!zenWalk() && rand() < .17) { const sx = x0 + 10 + rand() * max(1, x1 - x0 - 20); if (!isPitNear(sx, 30) && !objs.some(o => o.t === 'hz' && abs(o.x - sx) < 34)) addHz('resorte', sx, groundH(sx) || 0); }
  if (!souvPlaced && x0 > cityX0 + cityLen() * .62 && T.souv) {
    const p = souvenirLedge(lot);
    if (p || x0 > cityX0 + cityLen() * .7) placeSouvenir(p,(x0+x1)/2);
  }
}

/* ---------- inicio de partida ---------- */
function shuffled(except) {
  const a = TH.map((c, i) => i).filter(available);
  for (let j = a.length - 1; j > 0; j--) { const k = fl(rand() * (j + 1));[a[k], a[j]] = [a[j], a[k]]; }
  if (a[0] === except && a.length > 1) { const k = 1 + fl(rand() * (a.length - 1));[a[0], a[k]] = [a[k], a[0]]; }
  return a;
}
// Sólo se pondera la salida. El resto conserva el orden de la mezcla.
function startWeight(i) {
  const visits = visitTotal(i);
  const weight = visits === 0 ? 2 : 1 + max(0, 5 - visits) / 16;
  return isCity(i) ? weight : weight * .5;
}
function randomStart(pool) {
  const eligible = pool.filter(i => !save.recentStarts.includes(i) && (isCity(i) || save.visited.length > 3)); // quien recién empieza sale siempre desde una ciudad
  if (!eligible.length) return pool[0];
  let ticket = rand() * eligible.reduce((sum, i) => sum + startWeight(i), 0);
  for (const i of eligible) {
    ticket -= startWeight(i);
    if (ticket < 0) return i;
  }
  return eligible[eligible.length - 1];
}
function visit() { save.visits[z] = visitTotal(z) + 1; if (!save.visited.includes(z)) save.visited.push(z); if (!trip.length) trip = refillTrip(); write(); }
// Al terminar la vuelta se mezcla de nuevo. En zen solo entran lugares ya visitados; si hay uno solo, se repite.
function refillTrip() {
  const all = shuffled(z);
  if (gmode === 'rush') { const won = all.filter(i => save.bosses.includes(i)); if (won.length > 1 && won[0] === z) won.push(won.shift()); return won.length ? won : all; } // solo jefes ya vencidos
  if (gmode !== 'zen') return all;
  const known = all.filter(i => i !== z && save.visited.includes(i)); return known.length ? known : [z];
}
function resetWorld() {
  coinSlot = 0; guiaOn = false;
  clearChain();hitStop=routeReward=0;
  finalMap = finalCamera = null; shake = 0;
  lots = []; plats = []; objs = []; fx = []; floats = []; terr = []; genX = 0; roofReset(); genHold = false; lastPortalX = -1e9; djUses = fireShots = bless = boomT = 0; djMax = 2; fires = []; boss = null; ring = null; face = 1; bossStage = -1; dist = 0; camY = 0; bud = { x: -16, h: save.wear[7] === 5 ? 0 : 20 } /* la ranita espera en el piso */; hills = []; curE = camE = 0; hillDir = 1; cruce = null; flash = 0;
  cat = { y: 0, vy: 0, gr: true, on: null, jumps: 0, slide: 0, kick: 0, kcd: 0, held: false, coy: 0, fast: false, drop: null, lastDown: -9, run: 0 };
}
function startDemo(zz) { demo = true; resetWorld(); stage = 0; enterCity(zz, 0); portalX = 1e9; gen(); }
function startRun() {
  demo = false; runMods = {}; culpa = null; borraPend(); resetWorld(); score = money = stage = power = inv = elapsed = hitsRun = 0; life = maxLife(); suit = false; newBest = false; pickI = 0; notice = ''; noteT = 0; cleanRun = 0;
  if (chosen < 0 && (gmode === 'endless' || gmode === 'zen') && modeCity >= 0) chosen = modeCity; // «otra vez» repite la ciudad elegida
  beforeKeys = keyCount();
  if (gmode === 'rush' && !rushOpen()) gmode = 'tour'; // bloqueado hasta vencer a RUSH_NEED jefes distintos
  trip = shuffled();
  if (gmode === 'rush') trip = trip.filter(i => save.bosses.includes(i));
  if (gmode === 'zen') {
    trip = trip.filter(i => save.visited.includes(i));
    if (!trip.length) { gmode = 'tour'; trip = shuffled(); }
  }
  const zz = chosen >= 0 && (forceCity || available(chosen)) ? chosen : randomStart(trip);
  trip = trip.filter(i => i !== zz);
  chosen = -1; forceCity = false;
  save.lastStart = zz;
  save.recentStarts = [zz, ...save.recentStarts.slice(0, 4)];
  enterCity(zz, 0); visit(); gen();
  banner = 2.6; bannerTxt = [TH[z].name.toUpperCase(), TH[z].country.toUpperCase() + skyTag()];
  if (gmode === 'rush') say('BOSS RUSH · JEFE TRAS JEFE', 3); else if (gmode === 'zen') say('MODO ZEN · A PASEAR', 3); else if (gmode === 'endless') say('SIN FIN · CADA VEZ MÁS RÁPIDO', 3);
  // la guía sale en la primera partida desde que se abre el juego, y siempre a quien recién empieza; en «otra vez» se arranca directo. Contra los jefes, los controles los muestra su propio cartel
  introT = guiaT = 0; guiaOn = !save.noGuia && gmode !== 'zen' && gmode !== 'rush' && (!guiaVista || save.visited.length < 4);
}
function cierraGuia() { if (guiaT < .4) return; guiaOn = false; guiaVista = true; introT = .25; sfx('ui'); } // el primer toque solo arranca: no salta ni patea. Los .4 s evitan cerrarla con el mismo toque de «Jugar»
function nextCity() {
  const og = g, old = mk(W, H); drawScene(0); g = og; old.getContext('2d').drawImage(C, 0, 0); // foto de la ciudad que queda atrás
  const nx = portalX + 70; lastPortalX = portalX; lastCity = z;
  cruce = { t: 0, old };
  // de la ciudad vieja no queda nada a la vista: ni vereda, ni casas, ni pozos
  lots = lots.filter(l => l.x + l.w > dist); terr = terr.filter(q => q.x1 > dist); plats = plats.filter(p => p.x1 > dist - 20); objs = objs.filter(o => o.x > dist);
  if (!warping && gmode !== 'zen') { save.portals = (save.portals || 0) + 1; if (gmode === 'tour') { cleanRun++; save.clean = max(save.clean || 0, cleanRun); } }
  stage++; const zz = trip.shift(); enterCity(zz, nx); visit();
  flash = 1; banner = 2.6; bannerTxt = [TH[z].name.toUpperCase(), TH[z].country.toUpperCase() + skyTag()];
  sfx('portal'); for (let i = 0; i < 40; i++) { const a = i * 2.4, s = 40 + rand() * 120; fx.push({ x: dist, h: cat.y + 12, vx: cos(a) * s, vy: sin(a) * s + 40, c: [GOLD, CREAM, '#75fff9', '#ff99be'][i % 4], d: .6 + rand() * .5, s: 2 }); }
}

// el cruce: la ciudad nueva se abre en círculo desde el portal, sobre la foto de la vieja. Mientras tanto el mundo espera
const CRUCE_T = .6;
function cruceTick(dt) {
  cruce.t += dt; for (const p of fx) { p.x += (p.vx || 0) * dt; p.h += (p.vy || 0) * dt; p.d -= dt; } fx = fx.filter(p => p.d > 0);
  if (cruce.t >= CRUCE_T) cruce = null;
}
function drawCruce() {
  if (!cruce) return; if (cruce.old.width !== W || cruce.old.height !== H) { cruce = null; return; } // giraron la pantalla
  const cx = rd(lastPortalX - viewX() + CX), y0 = GY - 19 + rd(camY) + EY(lastPortalX), u = clamp(cruce.t / CRUCE_T, 0, 1), r = Math.hypot(max(cx, W - cx), max(y0, H - y0)) * u ** 1.7, rx = 6 + r, ry = 16 + r;
  const medio = (y, k) => { const v = (y + 1 - y0) / (ry + k); return abs(v) < 1 ? rd((rx + k) * Math.sqrt(1 - v * v)) : -1; };
  g.save(); g.beginPath();
  for (let y = 0; y < H; y += 2) { const m = medio(y, 0); if (m < 0) g.rect(0, y, W, 2); else { if (cx - m > 0) g.rect(0, y, cx - m, 2); if (cx + m < W) g.rect(cx + m, y, W - cx - m, 2); } }
  g.clip(); g.drawImage(cruce.old, 0, 0); g.restore();
  for (const [a, b, c] of [[3, 6, '#75fff9'], [0, 3, CREAM]]) for (let y = 0; y < H; y += 2) { // borde de luz
    const m = medio(y, b); if (m < 0) continue; const n = max(0, medio(y, a)); R(cx - m, y, m - n, 2, c); R(cx + n, y, m - n, 2, c);
  }
}

// salto de ciudad para los trucos de prueba: pone el portal donde está el gato y limpia lo que había adelante,
// así la ciudad nueva empieza enseguida y no queda un tramo vacío
function warpCity() {
  portalX = dist; genX = dist; genHold = false; cutHills(dist);
  objs = objs.filter(o => o.x < dist + 30); lots = lots.filter(l => l.x + l.w < dist + 60); plats = plats.filter(p => p.x1 < dist + 60); terr = terr.filter(q => q.x1 < dist + 60);
  warping = true; nextCity(); warping = false;
}

/* ---------- acciones ---------- */
function doJump() {
  if (guiaOn && state === 'run') return cierraGuia();
  if (state !== 'run' || zenWalk() || roofDown) return; const c = cat, base = 1 + (T.swim ? 1 : 0) + (mod('air') && airCd <= 0 ? 1 : 0), maxJ = base + (djUses > 0 || c.djAir ? djMax - 1 : 0);
  let sup = false;
  if (c.gr || c.coy > 0) {
    sup = c.gr && c.slide > 0 && c.slideT >= SUPER_WAIT; // movimiento de habilidad: deslizar un instante y saltar da un salto 1,6 veces más alto
    if (c.kick > 0) c.airKick = true; c.vy = JUMP_V * (sup ? SUPER_JUMP : 1) * (T.jm || 1) * (1 + mod('jump')); c.jumps = 1; c.gr = false; c.coy = 0; c.on = null; sfx(sup ? 'super' : 'jump'); puff(dist - 4, c.y, 3);
    if (sup) { fx.push({ ring: 15, x: dist, h: c.y + 1, vx: 0, vy: 0, g: 0, d: .24, d0: .24, tint: '#8dfff6' }); puff(dist, c.y, 7, '#8dfff6'); floatTxt('¡SÚPER!', dist, c.y + 30, '#8dfff6'); }
  }
  else if (c.jumps < maxJ) { if (c.jumps >= base && !c.djAir) { c.djAir = true; djUses--; if (!djUses) say(djMax > 2 ? 'ÚLTIMO TRIPLE SALTO' : 'ÚLTIMO DOBLE SALTO', 1.6); } c.vy = JUMP_V * .9 * (T.jm || 1); c.jumps++; if (mod('air') && airCd <= 0 && c.jumps === base) airCd = 6; sfx('jump2'); puff(dist, c.y, 4, '#fff'); }
  else {
    if(c.vy<0&&!c.boom&&!c.fast&&!c.rescue){c.queue=.12;c.queueHeld=true;c.queueTouch=false;return true}
    return;
  }
  c.queue=0;c.spring=.075;c.land=0;
  c.slide = 0; c.fast = c.boom = false; c.superJ = sup; c.minRise = 0; c.manualJump = c.held = true; return true;
}
function releaseJump() { cat.queueHeld=false;cat.held = false; }
const SUPER_WAIT = .2; // hay que llevar al menos 0,2 s deslizando en el piso para que el salto sea súper
const SUPER_JUMP = 1.28, BOOM_NEED = .8, BOOM_VY = 90, BOOM_REACH = 24; // el súper salto sube 1,28² ≈ 1,6 veces; el BOOM pide estar en la cima del salto (casi sin subir) y al 80% de la altura del salto máximo; rompe a 24 px
const jumpTop = () => (JUMP_V * (T.jm || 1)) ** 2 / (2 * GRAV * (T.g || 1) * gravK()); // altura del salto normal completo en este mundo
function floorUnder(c) { // piso o plataforma que el gato tiene debajo
  let f = groundH(dist); if (f === null) f = -1e9;
  for (const p of plats) if (!p.dead && p !== c.drop && dist >= p.x0 - 5 && dist <= p.x1 + 5 && p.h <= c.y + .5 && p.h > f) f = p.h;
  return f;
}
// BOOM: saltar y deslizar en el aire. Al caer hace una mini explosión, rompe lo que esté al lado y da 0,2 s de inmunidad.
function boomLand(x, h) {
  impact280(.04);if(richArt())fx.push({ring:42,x,h:h+1,vx:0,vy:0,g:0,d:.46,d0:.46,tint:'#ff9279'});
  const c = cat; boomT = .2; shake = max(shake, .16); c.slide = .38; sfx('boom'); // queda agachado: pasada la espera, da para encadenar un súper salto
  fx.push({ ring: 30, x, h: h + 1, vx: 0, vy: 0, g: 0, d: .36, d0: .36 });
  burst(x, h + 3, ['#fff', '#ffe94d', '#ff8a2a'], 14);
  for (let i = 0; i < 14; i++) { const sd = i % 2 ? 1 : -1; fx.push({ x: x + sd * (3 + rand() * 6), h: h + 1 + rand() * 3, vx: sd * (50 + rand() * 120) + (boss ? 0 : speedNow() * .5), vy: 8 + rand() * 40, c: i % 3 ? '#fff4d8' : '#d8c8a8', d: .3 + rand() * .25, s: 2 + (i % 2), g: 70 }); }
  for (let i = 0; i < 6; i++) fx.push({ x: x + rand() * 16 - 8, h: h + 4, vx: (boss ? 0 : speedNow()) + rand() * 30 - 15, vy: 120 + rand() * 120, c: i % 2 ? '#ffe94d' : '#fff', d: .16 + rand() * .1, len: 4 + fl(rand() * 5), g: 0 });
  floatTxt('¡BOOM!', x, h + 26, '#ffe94d');
  for (const o of objs) {
    if (o.gone || (o.t !== 'hz' && o.t !== 'fall')) continue; const hb = hurtBox(o); if (!hb) continue;
    if (abs(o.x + (o.ox || 0) - x) - hb[0] / 2 < BOOM_REACH && hb[2] < h + 22 && hb[2] + hb[1] > h - 8) defeat(o, 'boom');
  }
  const b = boss; if (b && !b.dead && !b.hidden && b.soft && b.hitT <= 0 && abs(b.x - x) < b.w / 2 + BOOM_REACH && b.h < h + 22) bossHit();
}
const DROP_HOLD_SECONDS = .35;
function dropThrough(c) {
  c.downHold = null;
  c.lastDown = -9;
  c.drop = c.on; c.gr = false; c.on = null;
  c.y -= 1; c.vy = -60; sfx('drop');
}
const SLIDE_PX = 64; // en las primeras ciudades se va lento: la deslizada dura más para cubrir siempre lo mismo
function doSlide(source) {
  if (guiaOn && state === 'run') return cierraGuia();
  if (state !== 'run' || zenWalk()) return;
  const c = cat;
  c.downHold = null;
  if (!c.gr) { // caída rápida; solo desde cerca de la altura máxima del salto se vuelve BOOM, para que no se pueda repetir pegado al piso
    if (!c.boom && !c.fast && c.vy <= BOOM_VY && c.y - floorUnder(c) >= jumpTop() * BOOM_NEED) { c.boom = true; c.boomY = c.y; sfx('dive'); puff(dist, c.y + 8, 4, '#fff'); }
    c.fast = true; c.slide = .4; return;
  }
  const platform = c.on && !c.on.o && !c.on.dead && !c.on.noDrop ? c.on : null; // de cornisas y balcones no se baja atravesándolos
  if (platform && elapsed - c.lastDown < .4) { dropThrough(c); return; }
  c.slide = max(roofMode && RS().ice ? .78 : .62, boss ? 0 : SLIDE_PX / speedNow()) * (1 + mod('slide')); sfx('slide'); c.lastDown = elapsed;
  if (platform) c.downHold = {source, platform, until:elapsed + DROP_HOLD_SECONDS};
}
function releaseDown(source) {
  if (cat.downHold?.source === source) cat.downHold = null;
}
function cancelDown() { cat.downHold = null; cat.lastDown = -9; }
function updateDown(c) {
  const hold = c.downHold;
  if (!hold) return;
  // Nunca transferir la pulsación a otro piso al caer o saltar.
  if (!c.gr || c.on !== hold.platform || c.on.dead || !c.slide) c.downHold = null;
  else if (elapsed + 1e-9 >= hold.until) dropThrough(c);
}
function doKick() {
  if (guiaOn && state === 'run') return cierraGuia();
  if (state !== 'run' || cat.kcd > 0 || zenWalk()) return;
  if (!cat.gr) { if (cat.airKick) return; cat.airKick = true; } // una patada por salto
  cat.kick = .24; cat.kcd = .46; cat.slide = 0; sfx('kick');
  if (fireShots > 0) { fireShots--; for (const vy of plv('pw-fire') >= 3 ? [0, 105, -80] : [0]) fires.push({ x: dist + 8 * face, h: cat.y + 5, vx: face * (speedNow() + 250), vy, left: W - CX + 16 }); sfx('fire'); if (!fireShots) say('ÚLTIMA BOLA DE FUEGO', 1.6); }
}

/* ---------- efectos ---------- */
function puff(x, h, n = 4, c = '#fff4d8') { for (let i = 0; i < n; i++) fx.push({ x: x + rand() * 6 - 3, h: h + rand() * 3, vx: -20 - rand() * 30, vy: 10 + rand() * 30, c, d: .25 + rand() * .2, s: 1 + (i % 2) }); }
function burst(x, h, c, n = 10) { for (let i = 0; i < n; i++) fx.push({ x, h, c: Array.isArray(c) ? c[i % c.length] : c, vx: rand() * 150 - 60, vy: rand() * 160, d: .35 + rand() * .3, s: 1 + (i % 2), g: 420 }); }
function floatTxt(s, x, h, c = GOLD) { floats.push({ s, x, h, c, d: .9 }); }
function fling(spr, x, h, vx, vy, spin = 9) { fx.push({ spr, x, h, vx, vy, d: 1.6, g: 520, rot: 0, spin }); }
function sprColors(spr) { if (spr._cols) return spr._cols; const d = spr.getContext('2d').getImageData(0, 0, spr.width, spr.height).data, m = {}; for (let i = 0; i < d.length; i += 16) if (d[i + 3] > 200) { const k = hex(d[i], d[i + 1], d[i + 2]); m[k] = (m[k] || 0) + 1; } return spr._cols = Object.keys(m).sort((a, b) => m[b] - m[a]).slice(0, 4); }

// lo último que lo golpeó: se dibuja en el GAME OVER («Te atrapó»). o = obstáculo; sin él, el jefe de turno o una caída
let culpa = null;
const GOLPE_T = .7, OVER_T = 2.8; // vuelo del gato y, después, el cartel de GAME OVER
function damage(pit, o) {
  if ((gmode === 'zen' || save.invicto) && !demo) return false; // en zen nada lastima; con el truco de invencible, tampoco
  if (!pit && (inv > 0 || power > 0 || bless > 0 || boomT > 0)) return false;
  inv = 1.5; shake = .25; cleanRun = 0;
  if (suit && !pit) { suit = false; cat.roto = ROTO_T; const lv = plv('pw-shield'); if (lv >= 2) bless = max(bless, 3); if (lv >= 3) { money += 10; score += 50; floatTxt('+10', dist, cat.y + 26, GOLD); for (let i = 0; i < 10; i++) fx.push({ coin: 1, x: dist, h: cat.y + 10, vx: rand() * 120 - 30, vy: 90 + rand() * 90, d: .7, g: 420 }); sfx('coin'); } say(lv >= 3 ? '¡EL ESCUDO TE SALVÓ! +10 MONEDAS' : '¡EL ESCUDO TE SALVÓ!'); sfx('armor'); burst(dist, cat.y + 10, ['#9fd8ff', '#fff']); return true; }
  clearChain();if(roofMode)routeClean=false;rumble(32);life--; burst(dist, cat.y + 10, '#ff5077'); sfx('hit');
  if (life <= 0) { culpa = pit ? { pozo: 1 } : o ? { o } : boss ? { jefe: z } : null; if (culpa) culpa.pic = retrato(culpa); gameOver(); return true; }
  return true;
}
function gameOver() {
  const run = { points: fl(score), earned: money, zone: z, animal: save.wear[0], skin: save.skins[save.wear[0]], time: fl(elapsed), date: Date.now(), record: false, mode: gmode };
  newBest = anotaPartida(run);
  // Al dejar de ejecutar tick, el temblor del golpe ya no se extinguiría.
  shake = hitStop = 0; finalCamera = viewX(); finalMap = null;
  overT = OVER_T + (culpa ? GOLPE_T : 0); mode('over'); /* el jefe queda para la imagen final; lo borra resetWorld */ write(); setTimeout(() => { if (state === 'over') sfx('over'); }, culpa ? 450 : 0);
}
// suma una partida terminada al guardado: monedas, récord del modo e historial. Devuelve si fue récord
function anotaPartida(run) {
  const bk = run.mode === 'endless' ? 'bestEndless' : run.mode === 'rush' ? 'bestRush' : 'best'; // cada modo guarda su propio récord
  run.record = run.points > (save[bk] || 0); if (run.record && bk === 'best') { save.previous = save.best; save.bestDate = run.date; }
  save.money += run.earned; save.earned = (save.earned || 0) + run.earned; save[bk] = max(save[bk] || 0, run.points); save.rich = max(save.rich, run.earned); save.games++;
  if (run.mode === 'tour') { save.runs.unshift(run); save.runs.length = min(save.runs.length, 100); save.top = [...save.top, run].sort((a, b) => b.points - a.points).slice(0, 10); }
  borraPend(); return run.record;
}
// Si el celular cierra el juego con una partida abierta, no se pierde: queda anotada como pendiente y se cobra al volver a abrirlo (ver cobraPend).
// Va en una clave aparte (michiRun1Pend) para que una pestaña vieja, al cerrarse, no pise el progreso hecho en otra.
let pendVisto = ''; // lo último que se anotó: no se repite si la partida no avanzó
function borraPend() { pendVisto = ''; try { localStorage.removeItem(saveKey + 'Pend'); } catch { } }
function guardaPend() {
  if (demo || gmode === 'zen' || !['run', 'pause', 'pick'].includes(state) || (!money && fl(score) < 1)) return;
  const v = fl(score) + '|' + money; if (v === pendVisto) return; pendVisto = v;
  const p = { points: fl(score), earned: money, zone: z, animal: save.wear[0], skin: save.skins[save.wear[0]], time: fl(elapsed), date: Date.now(), mode: gmode }; try { localStorage[saveKey + 'Pend'] = JSON.stringify(p); } catch { }
}
function defeat(o, how) {
  const d = o.d, k = d.k, spr = curSpr(o), sx = o.x + (o.ox || 0), sh = o.h + (o.oy || 0);
  if (!k) return false;
  if(z===49&&d===HZ.huevoDino&&!zenWalk()&&!demo){
    if(raptorGap<=0){score+=20;floatTxt('+20',sx,sh+38,'#9affe2')}
    raptorGap=4;
  }
  if(richArt()&&k==='smash')for(const sign of [-1,1])fx.push({spr:sign<0?spr:flipX(spr),x:sx,h:sh+5,vx:sign*36,vy:88,g:510,d:.15,spin:sign*9,rot:0});
  o.gone = true; save.hits++; hitsRun++;
  if (k === 'flee') { const fd = frames(d), fl2 = d.fly ? d.fly() : fd.length === 6 ? fd.slice(4) : fd; fx.push({ frames: fl2, x: sx, h: sh + 4, vx: face * (boss ? 110 + rand() * 40 : speedNow() + 30 + rand() * 40), vy: 120, d: 3, g: -60, flip: 0 }); /* siempre hacia arriba y más rápido que el gato: sale por el borde de arriba, nunca queda atrás */ burst(sx, sh + 6, sprColors(spr), 6); floatTxt('+'+chainPoints(15), sx, sh + 18); sfx('flee'); }
  else if (k === 'launch') { if (boss) bossAmmo(spr, sx, sh + 6); else fling(spr, sx, sh + 6, 240, 190); floatTxt((d.gol?'¡GOL! ':'')+'+'+chainPoints(d.gol?25:15), sx, sh + 18, d.gol ? '#7dff8a' : GOLD); sfx(d.gol ? 'gol' : 'launch'); burst(sx, sh + 6, GOLD, 5); }
  else { if (boss && how !== 'fire') bossAmmo(spr, sx, sh + 6); burst(sx, sh + 6, sprColors(spr), 14); floatTxt('+'+chainPoints(10), sx, sh + 18); sfx('smash'); if (d.coins) { money += d.coins; score += d.coins * 5; for (let i = 0; i < d.coins; i++) fx.push({ coin: 1, x: sx, h: sh + 8, vx: rand() * 80 - 20, vy: 120 + rand() * 80, d: .7, g: 500 }); floatTxt('+' + d.coins + ' ◉', sx, sh + 28, GOLD); } }
  if (o.pl) o.pl.dead = true; if (o.pl2) o.pl2.dead = true;
  return true;
}
const curSpr = o => { const f = frames(o.d); return f[o.fr | 0] || f[0]; };

/* ---------- actualización ---------- */
function tick(dt) {
  if (guiaOn && !demo) { guiaT += dt; cat.idle = true; return; } // el mundo espera quieto
  if (cruce) return cruceTick(dt); // cruzando el portal
  step280(dt);
  if (roofStairs(dt)) return; // bajando por la escalera del edificio: el mundo espera
  const c = cat, sp = speedNow();
  elapsed += dt; const wdt = dt;
  if (!demo) { if (zenWalk()) save.zenT = (save.zenT || 0) + dt; achT -= dt; if (achT <= 0) { achT = 1; if (typeof checkAch === 'function') checkAch(); } }
  power = max(0, power - dt); inv = max(0, inv - dt); bless = max(0, bless - dt); boomT = max(0, boomT - dt); introT = max(0, introT - dt); noteT -= dt; banner = max(0, banner - dt);
  c.kick = max(0, c.kick - dt); c.roto = max(0, (c.roto || 0) - dt); c.kcd = max(0, c.kcd - dt); c.slide = max(0, c.slide - dt); c.coy = max(0, c.coy - dt);
  const mv = boss ? (inR || tR ? 1 : 0) - (inL || tL ? 1 : 0) || frenaU(boss) : 1; if (boss && mv) face = mv < 0 ? -1 : 1; c.mv = mv; c.idle = boss && !mv;
  clock += wdt; const prevDist = dist; dist += sp * wdt * (boss ? mv : face); c.run += sp * wdt * abs(mv); if (!demo && !boss && gmode !== 'zen') score += wdt * 13 * (1 + mod('score'));
  if (!demo && gmode === 'endless') { stage = fl(elapsed / 40); if (dist > cityX0 + cityLen()) { const n = cityLen(); cityX0 += n; lejosDa += n; lapX0 = cityX0; lmDone = 0; souvPlaced = false; } } // sin fin: más rápido cada 40 s y el edificio emblemático vuelve a pasar
  if (zenStay() && dist > lapX0 + cityLen()) { lapX0 += cityLen(); lmDone = 0; } // paseo en una sola ciudad: cityX0 no se mueve, así el fondo lejano no pega un salto
  if (!demo && !boss && dist >= portalX) nextCity(); // durante la pelea con un jefe no se cruza el portal
  if (!boss && bossCity() && bossStage !== stage) { arenaCerca(); if (dist >= arenaCam() + CX - frenaLargo()) { startBoss(); boss.fr0 = -wdt; } } // este cuadro ya avanzó: el frenado cuenta desde el próximo
  if (boss) { bossTick(dt, wdt, sp); if (state !== 'run') return; } else gen();
  roofTick(dt);
  if (roofMode && (RS().stops||z===20)) moveFeatures();
  /* objetos */
  for (const o of objs) if (o.t === 'hz') updHz(o, wdt, sp); else if (o.t === 'drop') updDrop(o, wdt, sp); else if (o.t === 'fall') updFall(o, wdt); else if (o.ride) { o.x = o.ride.x + o.rx; o.h = o.ride.h + o.ride.top + 9; if (o.ride.gone) o.gone = true; }
  for (const f of fires) {
    f.x += f.vx * wdt; f.left -= 250 * wdt; if (f.vy) { f.h += f.vy * wdt; if (f.h < 4) { f.h = 4; f.vy = 0; } if (f.h > GY + 40 && !f.draco) f.left = 0; }
    if (f.hair) { // bola de pelo: suelta pelitos y se deshace con lo primero que toca, lo venza o no. La llama del dragoncito (draco) hace lo mismo
      if (rand() < .25 && !f.draco) fx.push({ x: f.x - 3, h: f.h + rand() * 3 - 1, vx: sp - 10, vy: 6 + rand() * 12, c: pick(['#ffab52', '#c86a2a', '#ffe0b0']), d: .25, s: 1, g: 40 });
      for (const o of objs) {
        if ((o.t !== 'hz' && o.t !== 'fall') || o.gone || o.hid || o.d.bounce) continue; const hb = hurtBox(o); if (!hb) continue;
        if (abs(o.x + (o.ox || 0) - f.x) < hb[0] / 2 + 4 && f.h + 4 > hb[2] && f.h - 3 < hb[2] + hb[1]) { f.left = 0; burst(f.x, f.h, ['#ffab52', '#c86a2a', '#ffe0b0'], 10); defeat(o, 'fire'); break; }
      }
      continue;
    }
    if (rand() < .7) fx.push({ x: f.x - 4, h: f.h + rand() * 4 - 2, vx: sp - 20, vy: rand() * 30, c: pick(['#ffe94d', '#ff8a2a', '#ff5a2a']), d: .22 + rand() * .15, s: 1 + fl(rand() * 2), g: -40 });
    for (const o of objs) { if ((o.t !== 'hz' && o.t !== 'fall') || o.gone || o.hid || !o.d.k) continue; const hb = hurtBox(o); if (!hb) continue; const ox = o.x + (o.ox || 0); if (abs(ox - f.x) < hb[0] / 2 + 6 && f.h + 6 > hb[2] && f.h - 5 < hb[2] + hb[1]) defeat(o, 'fire'); }
  }
  fires = fires.filter(f => f.left > 0);
  for (const p of plats) if (p.tmr) { p.tmr -= dt; if (p.tmr <= 0) { p.dead = true; sfx('smash'); const n = ce((p.x1 - p.x0) / 12); for (let i = 0; i < n; i++) fx.push({ spr: plankSpr(12), x: p.x0 + 6 + i * 12, h: p.h + 2, vx: sp * .3 + rand() * 30 - 15, vy: 20 + rand() * 40, d: 1.4, g: 560, rot: 0, spin: rand() * 8 - 4 }); burst((p.x0 + p.x1) / 2, p.h, ['#c9a070', '#8a5a3c'], 8); } }
  for (const l of lots) if (l.roofSay && !l.said && l.x - dist < max(W*.72,speedNow()*1.7)) { l.said = 1; if(!save.offered.includes(z)){save.offered.push(z);write()} if (gmode === 'zen') say('✦ ' + tr(routeTitle(z)).toUpperCase() + ' ✦', 2.6); else { lmName = (T.roofs && T.roofs.say) || 'TECHOS ↑'; lmT = LM_SECS; } } // mismo cartel que el del edificio principal, en el idioma del jugador
  if (lmT > 0) lmT -= dt;
  for (const l of lots) if (l.lm && !l.said && l.x - dist < W * (gmode === 'zen' ? .55 : .85)) { l.said = 1; if (gmode === 'zen') say('✦ ' + l.lm.n.toUpperCase() + ' ✦', 2.6); else { lmName = l.lm.n; lmT = LM_SECS; } } // en el paseo, solo el nombre chico
  /* física de la mascota */
  updateDown(c);
  const G = GRAV * (T.g || 1) * gravK(), prevY = c.y;
  if (c.on && c.on.o) { c.y = c.on.h; }
  if (c.minRise > 0) c.minRise -= dt;
  if (!c.held && !c.superJ && !(c.minRise > 0) && c.vy > 120) c.vy = 120; // el súper salto no se corta al soltar
  c.vy -= G * dt; if (c.fast) c.vy = min(c.vy, c.boom ? -430 : -360); c.vy = max(c.vy, -560);
  if(z===25&&!boss&&!demo&&!zenWalk()&&!c.fast&&!c.gr&&c.y<80&&abs(dist-currentX())<14){
    c.vy=max(c.vy,min(230,c.vy+dt*980));c.minRise=max(.025,c.minRise||0);
  }
  let ny = c.y + c.vy * dt, floor = -1e9, on = null; const py = c.y;
  const gh = groundH(dist);
  if (gh !== null && py >= gh - 7.5) { floor = gh; }
  else if (gh !== null && py < gh - 7.5 && py > -8) {
    if (damage()) { if (state !== 'run') return; }
    if (roofMode && gh - py > 16) { ny = min(gh + 2, py + 330 * dt); c.vy = ny >= gh + 2 ? 130 : 0; if (rand() < .6) puff(dist + 3, py, 1); } // pared alta: trepa a los arañazos en vez de aparecer arriba de golpe
    else { ny = gh + 2; c.vy = 150; }
  }
  for (const p of plats) {
    if (p.dead || p === c.drop) continue;
    if (dist >= p.x0 - 5 && dist <= p.x1 + 5 && py >= p.h - .5 && ny <= p.h && c.vy <= 0 && p.h > floor && !haciaAve(p.h)) { floor = p.h; on = p; }
  }
  if (c.drop && py < c.drop.h - 6) c.drop = null;
  if (ny <= floor) {
    const dive = !c.gr && c.boom && c.boomY - floor >= jumpTop() * BOOM_NEED - .01;
    ny = floor; if (!c.gr) { c.land=.1; puff(dist, ny, 3); if (c.vy < -200 && !dive) sfx('land'); }
    c.vy = 0; c.gr = true; c.jumps = 0; c.on = on; c.fast = c.boom = c.superJ = false; c.coy = .12; c.airKick = false; c.djAir = false;
    if (dive) { boomLand(dist, floor); if (state !== 'run') return; if (on && on.crumble) on.tmr = min(on.tmr || 1, .06); } // la madera floja se parte en el acto
    if (on && on.crumble && !on.tmr) { on.tmr = .55; sfx('creak'); }
    if (on && on.bounce) { c.vy = 430; c.gr = false; c.on = null; c.jumps = 1; c.manualJump = false; c.held = true; sfx('boing'); }
    if (on && on.lily) on.h = 2;
  } else { if (c.gr) c.coy = .12; c.gr = false; c.on = null; }
  c.y = ny;bufferedJump(c);
  { const was = c.slideT || 0; c.slideT = c.gr && c.slide > 0 ? was + dt : 0; if (was < SUPER_WAIT && c.slideT >= SUPER_WAIT && !zenWalk()) puff(dist + 2, c.y + 3, 4, '#8dfff6'); } // chispa celeste: el súper salto ya está listo
  if (!c.gr && c.superJ && c.vy > 0) fx.push({ x: dist - 3 + rand() * 6, h: c.y + rand() * 9, vx: 0, vy: -15, c: pick(['#8dfff6', '#fff', '#ffe94d']), d: .22 + rand() * .12, s: 1 + fl(rand() * 2), g: 0 });
  if (!c.gr && c.boom) fx.push({ x: dist + rand() * 10 - 5, h: c.y + 9 + rand() * 9, vx: boss ? 0 : sp, vy: -160, c: pick(['#fff', '#ffe94d', '#ff8a2a']), d: .1, len: 4 + fl(rand() * 5), g: 0 });
  if (c.y < (roofMode ? roofPitY() : -40)) { // cayó a un pozo
    if (damage(true)) { if (state !== 'run') return; }
    c.y = 70; c.vy = 60; c.rescue = 1.2; inv = 2.2; say('¡UPA!'); sfx('rescue');
    if (roofMode) c.y = roofRescueY(); // en las azoteas el globo sube hasta pasar el techo más alto que haya cerca
    if (inTrench(dist)) { let top = 0; for (const p of plats) if (!p.dead && p.k === 'roof' && p.x1 > dist - 10 && p.x0 < dist + 90) top = max(top, p.h); c.y = top + 24; c.vy = 0; c.rescue = 1.5; } // en los techos, el globo te sube hasta arriba
  }
  if (c.rescue > 0) { c.rescue -= dt; if (groundH(dist) === null) c.vy = max(c.vy, 20); if (c.rescue <= 0 && inTrench(dist) && floorUnder(c) < 0) c.rescue = .15; } // no te suelta hasta tener un techo abajo
  if (c.gr && c.slide > 0 && fl(c.run / 9) !== fl((c.run - sp * wdt) / 9)) puff(dist - 8, c.y, 1);
  const low = c.slide > 0 && c.gr, ch = low ? SLIDE_H : CAT_H;
  // Radio en píxeles del juego alrededor del michi.
  const reach = MAGNET_REACH[plv('pw-magnet')] + mod('magnet');
  if (reach && !demo && !zenWalk()) for (const o of objs) {
    if (o.gone || o.t!=='coin') continue;
    const dx = o.x - dist, dy = o.h - (c.y + 5);
    if (!o.mag && dx * dx + dy * dy <= reach * reach + 1e-9) { o.mag = 1; fx.push({ x: o.x, h: o.h, vx: sp, vy: 0, c: '#fff8c0', d: .18, s: 2, g: 0 }); }
    if (o.mag) { const k = min(1, dt * (5 + o.mag * 9)); o.mag = min(2, o.mag + dt * 2); o.x += (dist + face * 3 - o.x) * k + sp * dt * .6 * (boss ? mv : face); o.h += (c.y + 5 - o.h) * k; if (abs(o.x - dist) < 9 && abs(o.h - c.y - 5) < 10) collect(o); }
  }
  if (!demo && (save.wear[7] | 0)) moveBud(dt, sp); /* compañero: 84-companeros.js */
  /* colisiones */
  for (const o of objs) {
    if (o.gone) continue; const dx = (o.x + (o.ox || 0) - dist) * face;
    if (dx > 60 || dx < -40) continue;
    if (o.t === 'coin' || o.t === 'item') {
      const souvenir = o.k === 'souv';
      const mag = power > 0 ? 26 : souvenir ? 19 : 11;
      if (abs(dx) <= mag && o.h >= c.y - 6 - (power > 0 ? 14 : 0) && o.h <= c.y + ch + 12 + (power > 0 ? 14 : souvenir ? 5 : 0)) collect(o);
      continue;
    }
    if ((o.t !== 'hz' && o.t !== 'fall') || zenWalk()) continue;
    const d = o.d, hb = hurtBox(o); if (!hb) continue;
    const [bw, bh, bb] = hb, hx0 = dx - bw / 2, hx1 = dx + bw / 2, hy0 = bb, hy1 = bb + bh;
    // en picada rompe lo que toca
    if (c.boom && !c.gr && d.k && hx0 < 9 && hx1 > -9 && hy1 > c.y - 5 && hy0 < c.y + ch + 2) { if (defeat(o, 'boom')) continue; }
    // patada
    if (c.kick > .04 && d.k && hx0 < 21 + mod('kick') && hx1 > 0 && hy1 > c.y - 4 && hy0 < c.y + 18) { if (defeat(o, 'kick')) continue; }
    // pisotón
    if (d.s && c.vy < -30 && prevY >= hy1 - 3 && c.y <= hy1 + 2 && hx0 < 5 && hx1 > -5 && !c.gr) {
      c.vy = d.superBounce ? 400 : 250; c.jumps = min(c.jumps, 1); c.manualJump = false; c.held = true; c.fast = c.boom = false; sfx('stomp'); puff(dist, c.y, 4, '#fff');
      if (!defeat(o, 'stomp')) { score += 5; } continue;
    }
    if (hx0 < 3 && hx1 > -3 && hy0 < c.y + ch - 1 && hy1 > c.y + 1) {
      if (c.on && c.on.o === o) continue;
      if (d.bounce) { c.vy = d.bv || 300; c.gr = false; c.on = null; c.jumps = 1; c.manualJump = false; c.held = true; sfx('boing'); floatTxt(d.bt || '¡BOING!', dist, c.y + 26, '#fff'); if (d.bt) { const fd = frames(d); o.gone = true; fx.push({ frames: fd.length === 6 ? fd.slice(4) : fd, x: o.x, h: o.h + 4, vx: 120, vy: 150, d: 1.4, g: 420 }); } continue; }
      if (power > 0) { if (!defeat(o, 'kick')) { } continue; }
      if (damage(false, o)) { if (state !== 'run') return; if (d.k && !d.solid) { o.gone = true; burst(o.x, o.h + 6, sprColors(curSpr(o)), 8); } }
    }
  }
  objs = objs.filter(o => !o.gone && o.x - viewX() > -CX - 120);
  plats = plats.filter(p => !p.dead && p.x1 - viewX() > -CX - 60);
  lots = lots.filter(l => l.x + l.w - viewX() > -CX - 40);
  terr = terr.filter(s => s.x1 - viewX() > -CX - 80);
  /* cámara */
  const target = max(0, c.y + 58 - GY);
  if (roofMode) roofCam(c, target, dt); else camY += (target - camY) * min(1, dt * 7);
  if (hills.length) { // sigue la altura de la calle; si adelante baja, baja antes para que se vea a dónde se va
    let m = elev(dist); for (let x = dist + 16; x <= dist + (W - CX) * .8; x += 16) m = min(m, elev(x));
    camE += (m - camE) * min(1, dt * 4);
    while (hills.length > 1 && hills[1].x < viewX() - CX - 300) hills.shift();
    if (hills.length === 1 && !hills[0].e && abs(camE) < .5 && hills[0].x < viewX() - CX - 300) { hills = []; camE = 0; }
  }
  /* efectos */
  for (const p of fx) { p.x += p.vx * dt; p.h += p.vy * dt; p.vy -= (p.g ?? 300) * dt; p.d -= dt; if (p.spin) p.rot += p.spin * dt; }
  fx = fx.filter(p => p.d > 0);
  for (const f of floats) { f.h += 26 * dt; f.d -= dt; } floats = floats.filter(f => f.d > 0);
  shake = max(0, shake - dt);
}
// En los techos: tras un ratito en la misma altura, la cámara deja al michi en el medio de la pantalla, así se ve la ciudad y no solo el edificio.
// Los saltos cortos no la mueven; si se va muy arriba o muy abajo lo sigue enseguida, y si adelante hay un techo bastante más bajo, baja antes para que se vea dónde caer.
let camRef = 0, camWait = 0;
function roofCam(c, top, dt) {
  if (c.gr) camRef = c.y;
  const want = max(0, camRef + H * .58 - GY), go = (v, k) => { camY += (v - camY) * min(1, dt * k); };
  let low = 1e9; for (const s of terr) if (s.rb && s.x0 < dist + (W - CX) * .85 && s.x1 > dist) low = min(low, s.h);
  const cap = max(top, low + H - 28 - GY), bottom = max(0, c.y + H - 46 - GY);
  if (camY < top) go(top, 7); else if (camY > bottom) go(bottom, 7); else if (camY > cap) go(cap, 3.2);
  else if (abs(want - camY) < 1) camWait = 0;
  else { if (c.gr) camWait += dt; if (camWait > .45) go(min(want, cap), 2.4); }
}
let comboTop = 0, bookCards = null, MAZO = null; // mejor cadena de golpes de esta partida; sección y lista de cartas (84-mascotas y 84-tarjetas)
const tope = (k, v) => { const st = save.st || (save.st = {}); return st[k] = max(st[k] || 0, v); }; // guarda la mejor marca
const stat = (k, n = 1) => { const st = save.st || (save.st = {}); st[k] = (st[k] || 0) + n; }; // contadores para los desafíos del día
function collect(o) {
  o.gone = true; const x = o.x, h = o.h;
  if (o.t === 'coin' && gmode === 'zen' && !demo) { sfx('coin'); burst(x,h,GOLD,richArt()?6:3);if(richArt())burst(x,h,CREAM,2); return; }
  if (o.t === 'coin') {
    const value = (o.value || 1) + (mod('luck') && rand() < mod('luck') ? 1 : 0), color = value >= 10 ? '#44ebff' : value >= 5 ? '#ff4165' : GOLD;
    money += value;
    if (value > 1) floatTxt('+' + value, x, h + 12, color);
    score += 5; stat('coins',value); sfx('coin'); burst(x,h,color,richArt()?6:3);
    if(richArt())burst(x,h,CREAM,2);
    return;
  }
  const k = o.k; stat(k === 'souv' ? 'souvs' : 'pows');
  if (k === 'star') { power = [5, 5, 8, 12][plv('pw-star')]; say('✦ INVENCIBLE ' + power + ' S'); sfx('star'); }
  else if (k === 'melon') {
    save.fruit++;
    const heal = min(maxLife()-life, 1);
    if (heal > 0) { life += heal; say('♥ +' + heal); }
    else { score += 15; say('SANDÍA +15'); }
    sfx('melon');
  }
  else if (k === 'armor') { suit = true; say('ESCUDO EQUIPADO'); sfx('armor'); }
  else if (k === 'wings') { const lv = plv('jump2'); djUses = lv >= 2 ? 10 : 5; djMax = lv >= 3 ? 3 : 2; say((lv >= 3 ? '✦ TRIPLE SALTO ×' : '✦ DOBLE SALTO ×') + djUses, 2.2); sfx('star'); }
  else if (k === 'fire') { const lv = plv('pw-fire'); fireShots = max(fireShots, lv >= 3 ? 10 : lv === 2 ? 6 : 3); say((lv >= 3 ? '¡FUEGO TRIPLE ×' : '¡PATADA DE FUEGO ×') + fireShots + '!', 2.4); sfx('fire'); }
  else if (k === 'souv') { score += 25; const nw = !save.souv.includes(z); if (nw) { save.souv.push(z); write(); } say((nw ? '¡SOUVENIR NUEVO! ' : 'SOUVENIR ') + T.souv[0].toUpperCase() + ' +25', 2.4); sfx('souv'); }
  if (k !== 'souv') noteT = min(noteT, 1.15);
  burst(x, h, ['#64ffff', '#fff', GOLD], 12);
}
// Zona de golpe sacada del dibujo: solo el cuerpo. Las colas, los picos, los cuernos y las puntas finas no lastiman. Quien trae hb la tiene medida a mano.
const cajaDe = d => cache('caja' + d.id, () => {
  const s = frames(d)[0], w = s.width, h = s.height, p = s.getContext('2d').getImageData(0, 0, w, h).data, co = new Array(w).fill(0), fi = new Array(h).fill(0);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (p[(j * w + i) * 4 + 3] > 120) { co[i]++; fi[j]++; }
  const mc = Math.max(...co) * .3, mf = Math.max(...fi) * .34; let a = 0, b = w - 1, y = 0; while (a < b && co[a] < mc) a++; while (b > a && co[b] < mc) b--; while (y < h - 1 && fi[y] < mf) y++;
  return [clamp(b - a - 2, 4, max(4, sprW(s) - 6)), clamp(s.ay - y - 2, 4, max(4, sprH(s) - 5))];
});
function hurtBox(o) { if(spectral(o))return null; // [ancho, alto, base]
  const d = o.d, f = curSpr(o);
  if (o.hid || d.b === 'boat' || d.cls === 'carpet') return null;
  if (d.b === 'pp') { const a = o.act ? d.hbA : d.hbI; return a && a[0] ? [a[0], a[1], o.h] : null; }
  const hb = d.hb || (o.t !== 'fall' && ['wk', 'hp', 'fl', 'sw', 'st', 'vh'].includes(d.b) && !f.wh ? cajaDe(d) : [max(4, sprW(f) - 6), max(4, sprH(f) - 5)]);
  if (o.fallIn || ['pd', 'rp', 'hp', 'wk', 'rl'].includes(d.b)) return [hb[0], hb[1], o.h + (d.by || 0) + (o.oy || 0)]; // lo que salta se lleva su zona para arriba
  if (d.solid) return [hb[0], min(hb[1], o.top - 5), o.h];
  return [hb[0], hb[1], o.h + (d.by || 0)];
}
function updHz(o, dt, sp) {
  const calm = zenWalk(); if (calm) dt *= .5; // en el paseo todos andan tranquilos y nadie ataca
  const d = o.d, dx = o.x - dist, fps = d.fps || 6; o.tm += dt;
  const active = dx < W - CX + 24;
  if (o.hid) { if (dx < sp * 1.5 + 10) { o.hid = 0; o.em = .4; sfx('door'); if (!zenWalk()) floats.push({ s: '!', x: o.x, h: 34, c: '#ff5a5a', d: .6 }); } return; }
  if (o.em > 0) o.em -= dt;
  switch (d.b) {
    case 'wk': if (active && !o.still) { const n = frames(d).length, v = d.v * (o.vk || 1); o.x -= v * dt; o.fr = n === 6 ? (o.tm * clamp(v * .4, 5, 13)) % 4 : (o.tm * fps * (o.vk || 1)) % 2; } break;
    case 'rl': if (active) { o.x -= d.v * (o.vk || 1) * dt * (hills.length ? clamp(1 + (elev(o.x + 6) - elev(o.x - 6)) / 12 * 1.5, .7, 1.5) : 1); o.fr = giraFr(o); if (d.bh) o.oy = abs(sin(o.tm * 4.2 + o.ph)) * d.bh; } break;
    case 'hp': if (active) { const u = (o.tm / d.per + o.ph) % 1; o.oy = u < .7 ? sin(u / .7 * PI) * d.bh : 0; if (u < .7) o.x -= d.v * (o.vk || 1) * dt / .7; o.fr = frames(d).length === 6 ? (u < .58 ? 4 : u < .78 ? 5 : u > .92 ? 5 : 0) : u < .7 ? 1 : 0; } break;
    case 'fl': o.x -= d.v * (o.vk || 1) * dt; o.h = o.base + sin(clock * 2.3 + o.ph) * (d.amp || 4); o.fr = (o.tm * fps) % frames(d).length; if (d.ghost) o.al = .55 + .4 * sin(clock * 3 + o.ph); break;
    case 'sw': {
      o.fr=(o.tm*8)%frames(d).length;
      const base=o.b0||0;
      if(calm){o.ox=0;o.x-=40*dt;o.h=base+78+6*sin(clock*1.3+o.ph);break} // pasa volando alto, sin tirarse en picada
      if(!o.st){
        // El punto de ataque sigue fijo. El ave llega en vuelo desde la derecha.
        const lead=max(0,dx-(sp*1.45+30));
        o.ox=lead*.32;
        o.h=base+78+min(1,lead/46)*(6*sin(clock*2.7+o.ph)+3);
        if(lead===0){o.st=1;o.u=0;sfx('swoop')}
      }else{
        o.u+=dt/1.5;o.x-=46*dt;
        const u=o.u;
        o.h=base+(u<.72?6+72*(1-u/.72)**2:6+90*((u-.72)/.28)**2);
        if(u>1.3)o.gone=true;
      }
      break;
    }
    case 'pp': { const per = calm ? d.per * 2 : d.per, u = ((clock + o.ph) % per) / per; o.act = u < d.duty; o.fr = o.act ? 2 : u > 1 - .34 / d.per ? 1 : 0; if (o.act && !o.was && dx < W - CX && dx > -20) sfx('pop'); o.was = o.act; break; }
    case 'rp': { const hi = max(d.lowTo + 6, (o.ah || 70) - sprH(frames(d)[0]) - 2), lo = calm ? max(d.lowTo, min(d.yoyo ? hi - 16 : hi, 34)) : d.lowTo; /* en el paseo queda colgando por encima del gato */ if (!o.st) { o.oy = hi; if (dx < sp * 1.7) o.st = 1; } else if (o.st === 1) { if (o.reb === undefined) { o.oy = max(lo, (o.oy ?? hi) - 150 * dt); if (d.yoyo && o.oy <= lo) o.reb = o.tm; } else o.oy = min(hi, lo + sin((o.tm - o.reb) * 3) ** 2 * 16); /* yoyo: baja una sola vez y desde ahí rebota parejo */ if (dx < -26) o.st = 2; } else o.oy = min(hi, o.oy + 90 * dt); o.fr = (o.tm * fps) % frames(d).length; break; }
    case 'pd': { const a = sin(clock * 2.6 + o.ph) * (d.amp || .75), ah = d.ah || 50; o.ox = sin(a) * d.len; o.oy = ah - cos(a) * d.len - sprH(frames(d)[0]) + 4; o.ang = a; break; }
    case 'vh': { o.x -= d.v * (o.vk || 1) * dt; if (d.fly) o.h = d.fly + sin(clock * 2 + o.ph) * 3; if (d.anim || d.fps) { const n = frames(d).length; o.fr = n === 6 ? (o.tm * 6 * (o.vk || 1)) % 4 : (o.tm * (d.fps || 5)) % n; } break; }
    case 'boat': o.h = -3 + sin(clock * 2 + o.ph) * 1.2; break;
    case 'ice': {
      if (calm) break; // no se cae
      if (!o.st) { if (dx < sp * (sqrt(2 * o.h / 520) + .4)) { o.st = 1; o.vy = 0; o.ox = 0; } else if (dx < sp * 1.6) o.ox = fl(t * 20) % 2; }
      else { o.vy = (o.vy || 0) - 520 * dt; o.h += o.vy * dt; const gh2 = groundH(o.x); if (o.h <= (gh2 ?? -50)) { o.gone = true; burst(o.x, 2, d.bits || ['#bfeaff', '#fff'], 8); sfx('smash'); if (gh2 !== null) addHz(d.debris || 'carambanoP', o.x, gh2); } }
      break;
    }
    case 'sh': { if (calm) { o.fr = 0; break; } o.fr = (o.tm % d.per) > d.per - .35 ? 1 : 0; if (dx > 50 && dx < 230 && o.tm > (o.next || 1)) { o.next = o.tm + d.per; const p = addHz(d.proj, o.x - 8, o.h + 20); p.vx = -(dx - 10) / .9 + sp; p.vy = 190; } break; }
    case 'proj': o.x += o.vx * dt; o.vy -= 520 * dt; o.h += o.vy * dt; o.fr = (o.tm * 10) % frames(d).length; if (o.h < 0) { o.gone = true; burst(o.x, 1, '#fff', 5); } break;
    default: if (d.fps) { const n = frames(d).length; o.fr = n === 6 ? fl(o.tm * d.fps) % 2 * 5 : (o.tm * d.fps) % n; } /* un animal quieto respira: baja y sube */
  }
  if (o.pl) { o.pl.x0 = o.x + o.tx[0]; o.pl.x1 = o.x + o.tx[1]; o.pl.h = o.h + o.top; if (o.pl2) { o.pl2.x0 = o.x - sprW(curSpr(o)) / 2 + 1; o.pl2.x1 = o.x + sprW(curSpr(o)) / 2 - 1; } }
  if (o.onPl && (o.x < o.onPl.x0 + 3 || o.x > o.onPl.x1 - 3)) { if (d.b === 'wk') o.x = clamp(o.x, o.onPl.x0 + 3, o.onPl.x1 - 3); }
}
/* vecinos que tiran cosas por la ventana */
function updDrop(o, dt, sp) {
  const it = DROPS[o.item], dx = o.x - dist, tf = sqrt(2 * (o.h - 4) / it.g);
  if (o.st === 0 && dx < sp * (tf + it.lead + .55)) { o.st = 1; o.tm = 0; sfx('window'); }
  else if (o.st === 1) { o.tm += dt; if (o.tm > .55) { o.st = 2; objs.push({ t: 'fall', d: it, x: o.x + 1, h: o.h - 4, vy: 0, it: o.item, fr: 0 }); sfx('throw'); } }
  else if (o.st === 2) { o.tm += dt; }
}
function updFall(o, dt) {
  const it = o.d; if (o.land) { o.tm += dt; if (it.stay && o.tm > it.stay) o.gone = true; return; }
  o.vy -= it.g * dt; if (it.float) o.vy = max(o.vy, -it.float); o.h += o.vy * dt; if (it.float) o.ox = sin(clock * 5) * 3;
  const gh = groundH(o.x) ?? -60;
  if (o.h <= gh) {
    o.h = gh; sfx(it.sfx || 'smash');
    if (it.then === 'splash') { burst(o.x, gh + 2, ['#8fd6ff', '#e0f6ff', '#fff'], 16); o.land = 1; o.tm = 0; o.fr = 1; }
    else if (it.then === 'coins') { o.gone = true; for (let i = -1; i <= 1; i++) addObj({ t: 'coin', x: o.x + i * 10, h: gh + 8 }); burst(o.x, gh + 4, ['#ff5a9a', '#ffe94d', '#59d0ff'], 12); }
    else if (it.then) { o.gone = true; burst(o.x, gh + 3, it.bits || '#c8643c', 8); addHz(it.then, o.x, gh); }
    else { o.gone = true; burst(o.x, gh + 3, it.bits || '#fff', 8); }
  }
}
// objetos que caen de las ventanas
const DROPS = {
  maceta: { f: () => [prop('pot')], g: 520, lead: .42, then: 'cascotes', bits: ['#c8643c', '#3f9a52'] },
  agua: { f: () => [S(9, 12, () => { EB(0, 2, 9, 10, '#8fd6ff'); PG([[1, 5], [4.5, 0], [8, 5]], '#8fd6ff'); P(3, 6, '#fff'); }), S(22, 9, () => { for (let i = 0; i < 5; i++) L(11, 8, 1 + i * 5, 2 + abs(i - 2) * 2, '#8fd6ff', 2); EB(4, 6, 14, 4, '#bfeaff'); }, { ol: null })], g: 520, lead: .12, then: 'splash', stay: .45 },
  ropaC: { f: () => [S(14, 10, () => { PG([[0, 2], [14, 0], [13, 8], [7, 10], [1, 8]], '#fff'); R(2, 3, 10, 1, '#d9e9f5'); R(3, 6, 8, 1, '#d9e9f5'); })], g: 300, float: 55, lead: .3, then: 'trapo' },
  pescado: { f: () => [S(13, 6, () => { EB(0, 0, 10, 6, '#9ab8d0'); PG([[9, 3], [13, 0], [13, 6]], '#7a98b0'); P(2, 2, INK); R(4, 4, 4, 1, '#d0e0ec'); })], g: 520, lead: .4, then: 'pez' },
  nieve: { f: () => [prop('snowpile')], g: 520, lead: .4, then: 'monton', bits: '#fff' },
  regalo: { f: () => [prop('gift', '#3fae6a', '#e8455a')], g: 460, lead: .4, then: 'coins' },
  dulces: { f: () => [S(9, 9, () => { EB(1, 1, 7, 7, '#ff5a9a'); PG([[0, 0], [2, 4], [0, 8]], '#ffe94d'); PG([[9, 0], [7, 4], [9, 8]], '#ffe94d'); P(3, 3, '#fff'); })], g: 420, lead: .4, then: 'coins' },
  futon: { f: () => [prop('cushion')], g: 320, float: 80, lead: .35, then: 'colchon' },
  coco: { f: () => mkBall({ r: 5, c: '#8a5a3c', k: 'coco' }), g: 560, lead: .45, then: 'coco' },
  tomate: { f: () => [S(7, 7, () => { EB(0, 1, 7, 6, '#e8453a'); R(2, 0, 3, 1, '#3f9a52'); P(2, 2, '#ff8a7a'); }), S(16, 5, () => { EB(0, 1, 16, 5, '#e8453a'); P(3, 0, '#e8453a'); P(11, 0, '#e8453a'); }, { ol: null })], g: 520, lead: .12, then: 'splash', stay: .45 },
  vela: { f: () => [S(7, 12, () => { R(2, 4, 3, 8, '#fff4d8'); PG([[1, 4], [3.5, 0], [6, 4]], '#ffb347'); P(3, 2, '#ffe94d'); })], g: 520, lead: .4, then: 'llama' },
  alfajor: { f: () => [S(9, 6, () => { EB(0, 0, 9, 6, '#6a4028'); R(0, 2, 9, 2, '#fff4d8'); P(2, 1, '#8a5a3c'); })], g: 420, lead: .4, then: 'coins' }
};
for (const k in DROPS) { DROPS[k].id = 'drop_' + k; DROPS[k].k = DROPS[k].k ?? 'launch'; }
hz('carambanoP', { f: () => [S(7, 10, () => { PG([[0, 0], [7, 0], [3.5, 10]], '#bfeaff'); R(2, 0, 2, 5, '#fff'); R(0, 9, 7, 1, '#e8f8ff'); })], b: 'st', k: 'smash', s: 0 });
const plankSpr = w => { const [a, b, c] = T.tabla || ['#b8854a', '#e0b070', '#7a5230']; return cache('plank' + w + a, () => S(w, 4, () => { R(0, 0, w, 4, a); R(0, 0, w, 1, b); R(0, 3, w, 1, c); P(2, 1, c); P(w - 3, 2, c); })); }; // tabla floja; T.tabla: sus colores en ese mundo (hielo)
hz('cascotes', { f: () => [prop('shards')], b: 'st', k: 'smash', s: 1 });
hz('trapo', { f: () => [S(14, 5, () => { EB(0, 0, 14, 7, '#fff'); R(2, 2, 9, 1, '#d9e9f5'); })], b: 'st', k: 'launch', s: 1 });
hz('pez', { f: () => [0, 1].map(k => S(13, 7, () => { g.translate(0, k); EB(0, 0, 10, 6, '#9ab8d0'); PG([[9, 3], [13, 0 + k], [13, 6 - k]], '#7a98b0'); P(2, 2, INK); })), b: 'st', k: 'launch', s: 1, fps: 6 });
hz('monton', { f: () => [prop('snowpile')], b: 'st', k: 'smash', s: 1 });
hz('colchon', { f: () => [prop('cushion')], b: 'st', k: 0, s: 0, bounce: 1 });
hz('llama', { f: () => [0, 1].map(k => S(9, 11, () => { PG([[0, 11], [2, 4 - k], [4.5, 6], [6, k], [9, 11]], '#ff8a2a'); PG([[2, 11], [4.5, 5 + k], [7, 11]], '#ffe94d'); }, { ol: null })), b: 'st', k: 0, s: 0, fps: 8 });

/* ---------- dibujo ---------- */
const camYE = () => camY + camE + (roofMode ? ROOF_LIFT : 0); // en los techos la cámara está arriba: el fondo queda más abajo
function drawBack(routeY = rd(camY)) {
  const camY = camYE(); // al subir una cuesta el fondo queda más abajo, como visto desde arriba
  g.drawImage(L_sky, 0, 0); if(sky.live){travelLight();travelSky()} else cieloNoche(); // de noche, luna y estrellas en vez del sol (86-noche.js)
  const nub = nublado(); if (nub > 0) cieloGris(nub);
  if (T.cloudC && nub < 1) for (const c of clouds) { const s = cache('cl' + c.k + T.cloudC, () => tinted(cloudSpr(c.k), T.cloudC)); g.globalAlpha = 1 - nub; g.drawImage(s, rd(c.x), rd(c.y + camY * .1)); g.globalAlpha = 1; }
  if (L_far && !(roofMode && RS().noFar)) {
    const y=GY-L_far.height+10+rd(camY*.2)-(richArt()?LEJOS_SUBE[z]||0:0);
    if(z===15){
      // El contador de tramos se reinicia en Sin fin. La costa sigue el mundo continuo.
      const width=L_far.width, offset=fl(viewX()*.065)+10;
      for(let x=-((offset%width+width)%width);x<W;x+=width)g.drawImage(L_far,x,y);
    }else{
      const v=emblemaVe(), o=g.globalAlpha;
      for(const x of lejosX()){
        if(v<1&&SUELTO.includes(z)&&L_farSin)g.drawImage(L_farSin,x,y);
        if(v>0){g.globalAlpha=o*v;g.drawImage(L_far,x,y);g.globalAlpha=o;}
      }
    }
  }
  const openR = roofMode && (RS().open || RS().noFar); // caminos a cielo abierto (la playa): no se ven los edificios de cerca
  if(z===29)hauntedSky(camY);
  skyline280(camY,openR);
  if(z===40 || z===10 || z===22) mountainTransit(camY);
  if (L_mid && !openR && (z!==15||!richArt())) { const o = fl(viewX() * .2) % 384, y = GY - L_mid.height + 6 + rd(camY * .35) + franja('medio', L_mid, L_mid.height - 6); for (let x = -o; x < W; x += 384) cityStrip(L_mid, x, y); }
  districtLine(camY,openR);
  if (L_near && !openR) { const o = fl(viewX() * .45) % 384, y = GY - L_near.height + 4 + rd(camY * .6) + franja('cerca', L_near, L_near.height - 4); for (let x = -o; x < W; x += 384) cityStrip(L_near, x, y); }
  if(!roofMode&&hills.length&&L_near){
    // El pie del barrio continúa hasta la calle más baja, incluso al coronar una cuesta.
    const baseY=GY+4+rd(camY*.6);
    R(0,baseY,W,routeY+rd(camE)+GY-baseY+1,T.pal[5]);
  }
  if (roofMode) {
    drawRoofBack();
    // Trenes, agua y letreros lejanos detrás de las plataformas y la salida.
    if(RS().under)RS().under(viewX()-CX,routeY);
    if(RS().stops)cityAmbience(viewX()-CX,routeY);
  }
  horizon280(camY);
}
function drawGround(camX, cy) {
  if (roofMode) return drawRoofs(camX, cy);
  const bh = H - GY, y = GY + cy;
  // en una ciudad con relieve y mar (o canal) en vez de calle, el agua queda siempre al nivel de abajo: entre la vereda y el agua se ve el muro
  const sea = hills.length && (T.road[0] === 'sea' || T.road[0] === 'water') ? y + rd(camE) + 14 : null, wallC = dk(T.walk[1], .1), wallD = dk(T.walk[1], .26);
  const tile1 = (cv, xa, xb, yy) => {
    if (xb <= xa) return; g.save(); g.beginPath(); g.rect(xa, yy, xb - xa, H - yy + 2); g.clip(); const o = ((fl(camX) % 64) + 64) % 64;
    for (let x = -o; x < W; x += 64) if (x + 64 > xa && x < xb) g.drawImage(cv, x, yy);
    if (yy + bh < H) { g.drawImage(cv, 0, cv.height - 2, 64, 2, xa, yy + bh, xb - xa, H - yy - bh + 2); }
    if (sea !== null && yy + 14 < sea) {
      R(xa, yy + 14, xb - xa, sea - yy - 14, wallC); for (let j = yy + 19; j < sea; j += 6) R(xa, j, xb - xa, 1, wallD);
      for (let x = -o; x < W; x += 64) if (x + 64 > xa && x < xb) g.drawImage(cv, 0, 14, 64, cv.height - 14, x, sea, 64, cv.height - 14);
      if (sea + cv.height - 14 < H) g.drawImage(cv, 0, cv.height - 2, 64, 2, xa, sea + cv.height - 14, xb - xa, H - sea - cv.height + 16);
    }
    g.restore();
  };
  // con relieve el piso se dibuja por tramos de igual altura (en las rampas, de a pocas columnas)
  const tile = (cv, xa, xb) => { if (!hills.length) return tile1(cv, xa, xb, y); let x = xa; while (x < xb) { const e = EY(camX + x); let x2 = x + 1; while (x2 < xb && EY(camX + x2) === e) x2++; tile1(cv, x, x2, y + e); x = x2; } };
  tile(L_ground, 0, W);
  const rk = T.road[0];
  if (rk === 'void' && L_near) { const o = fl(dist * .7) % 384; for (let x = -o; x < W; x += 384) g.drawImage(L_near, x, y + 16); }
  if (rk === 'water' || rk === 'sea') { const c = lt(T.road[1], .3); for (let i = 0; i < 14; i++) { const xx = ((i * 53 - t * (10 + i % 3 * 5) - camX * .3) % (W + 20) + W + 20) % (W + 20) - 10; R(xx, (sea !== null ? sea - 14 : y + EY(camX + xx)) + 17 + (i * 7) % max(4, bh - 22), 4 + i % 3, 1, c); } }
  const y0 = y;
  for (const s of terr) {
    const xa = rd(s.x0 - camX), xb = rd(s.x1 - camX); if (xb < 0 || xa > W) continue;
    const Tz = TH[s.z ?? z], pc = Tz.pit, y = y0 + EY(s.x0), cyE = max(0, H - y - bh);
    if (s.pit && s.roof) { // zanja de obra del tramo de techos: tierra, estratos y un caño
      const e0 = dk(Tz.walk[1], .5), e1 = dk(Tz.walk[1], .66), w = xb - xa;
      R(xa, y, w, H - y + 2, e0); R(xa, y, w, 3, dk(Tz.walk[1], .3)); DI(xa, y + 3, w, 5, e1);
      for (let j = y + 13; j < H; j += 10) R(xa, j, w, 1, e1);
      for (let wx = ce(s.x0 / 34) * 34; wx < s.x1 - 6; wx += 34) { const x = rd(wx - camX); if (x > -8 && x < W) { R(x, y + 17 + (wx % 3) * 10, 5, 3, e1); R(x + 15, y + 33 + (wx % 4) * 9, 4, 2, dk(Tz.walk[1], .4)); } }
      const py = y + min(26, bh - 8); R(xa, py, w, 5, '#5a6a7e'); R(xa, py, w, 1, '#8c9cb0'); R(xa, py + 4, w, 1, '#3a4658');
      for (let wx = ce(s.x0 / 52) * 52; wx < s.x1; wx += 52) { const x = rd(wx - camX); if (x > -4 && x < W) { R(x, py - 1, 3, 7, '#6e7e92'); R(x, py - 1, 3, 1, '#a0b0c4'); } }
      R(xa, y + rd(bh * .62), w, H, '#0000002c');
      R(xa - 2, y, 2, 14, dk(Tz.walk[1], .3)); R(xb, y, 2, 14, lt(Tz.walk[1], .1));
    } else if (s.pit) {
      if (pc[0] === 'void') { g.drawImage(L_sky, xa, GY - 4, xb - xa, 1, xa, y, xb - xa, bh + cyE); }
      else { const yw = sea !== null && pc[0] === 'water' ? max(y, sea - 14) : y; if (yw > y) R(xa, y, xb - xa, yw - y, dk(Tz.walk[1], .45)); R(xa, yw, xb - xa, max(0, H - yw), pc[1]); if (pc[0] === 'water') { R(xa, yw + 3, xb - xa, 2, lt(pc[1], .3)); for (let i = xa + ((fl(t * 6)) % 6); i < xb - 2; i += 6) R(i, yw + 8 + (i % 3) * 5, 3, 1, lt(pc[1], .25)); } else { DI(xa, y, xb - xa, 6, dk(pc[1], .4)); } }
      R(xa - 2, y, 2, 14, dk(Tz.walk[1], .3)); R(xb, y, 2, 14, lt(Tz.walk[1], .1));
    } else if (s.h > 0) { R(xa, y - s.h, xb - xa, s.h, dk(Tz.walk[1], .12)); R(xa, y - s.h, xb - xa, 2, lt(Tz.walk[1], .25)); for (let j = 5; j < s.h; j += 5) R(xa, y - s.h + j, xb - xa, 1, dk(Tz.walk[1], .25)); }
  }
  for (const p of plats) if (p.lily) { const x = rd(p.x0 - camX), y = y0 + EY(p.x0); EB(x, y - 3, p.x1 - p.x0, 5, '#b8b8c8'); R(x + 2, y - 3, p.x1 - p.x0 - 4, 1, CREAM); }
}
let enEspera = () => guiaOn; // el gato está quieto aunque la partida esté abierta (84-mascotas.js le suma la cuenta regresiva de la pausa)
const avance = () => (demo || (state === 'run' && !enEspera())) && !boss ? speedNow() : 0; // velocidad con la que se corre lo que no depende de dist: tránsito, clima y partículas
let autoVivo = null; // ruedas, faros y humo de los vehículos (96-autos.js)
function drawTraffic(dt, cy) {
  if (roofMode) return;
  const bh = H - GY; if (bh < 30) return;
  for (const c of traffic) {
    c.x += (c.v - avance()) * dt * (state === 'pause' ? 0 : 1);
    if(c.x < -60 || c.x > W+60){
      c.x+=(c.x<0?1:-1)*(W+120);
      do {c.index=(c.index+1)%c.fleet.length} while(c.fleet.length>2 && traffic.some(q=>q!==c && q.index===c.index));
      c.cv=cache('road:'+z+':'+c.index,()=>streetSprite(c.fleet[c.index]));
    }
    const wx=viewX()-CX+c.x, hw=c.cv.width/2, wet=!!c.fleet[0].kind;
    if(inTrench(wx-hw)||inTrench(wx+hw)||terr.some(q=>q.rgap&&q.x1>wx-hw&&q.x0<wx+hw))continue; // la calle está cortada (zanja o pozo ancho): no pasa nadie
    const y=GY+cy+(wet?rd(camE)+rd(sin(t*3+c.lane)):max(EY(wx-hw),EY(wx+hw)))+min(bh-2,34+c.lane*15);
    const scale=min(1,(min(bh-2,34+c.lane*15)-5)/c.cv.height), w=rd(c.cv.width*scale), h=rd(c.cv.height*scale);
    if(wet)for(let i=0;i<3;i++)R(c.x+(c.v<0?1:-1)*(w/2+i*5),y-3+i,4,1,'#fff9');
    g.drawImage(c.v<0?flipX(c.cv):c.cv,rd(c.x-w/2),rd(y-h),w,h);
    if(autoVivo&&richArt())autoVivo(c.cv,rd(c.x-w/2),rd(y-h),scale,c.v<0,state==='pause'?0:abs(c.v)+20);
  }
}
function drawObj(o, camX, cy) {
  cy += EY(o.x + (o.ox || 0));
  const sx = o.x + (o.ox || 0) - camX, sy = GY - o.h - (o.oy || 0) + cy;
  if (sx < -90 || sx > W + 90) return;
  if (o.t === 'coin' && o.value) {
    B(itemSpr(o.value === 10 ? 'diamond' : 'ruby'),sx,sy+4);
    if (fl(t*5+o.x)%5===0) spark280(sx+4,sy-4);
    return;
  }
  if (o.t === 'coin') { const f = coinFrames(); const n=fl(t*14+o.x*.05)%f.length;B(f[n],sx,sy+4);if(richArt()&&n===1&&fl(t+o.x)%3===0)spark280(sx+3,sy-4); return; }
  if (o.t === 'item') {
    const bob = sin(t * 4 + o.x) * 2, bc = { melon: '#ff8fa8', armor: '#9fd8ff', star: '#ffe94d', wings: '#e0f4ff', fire: '#ff8a2a', souv: '#ffd24a' }[o.k] || '#ffffff';
    const br = o.k === 'souv' ? 11 : 8; EB(sx - br, sy - br + bob, br * 2 + 1, br * 2 + 1, bc + (fl(t * 6) % 2 ? '70' : '50')); EB(sx - br + 2, sy - br + 2 + bob, br * 2 - 3, br * 2 - 3, '#2a184a70'); if (br > 8) { R(sx - 5, sy - 8 + bob, 4, 1, '#ffffffc0'); P(sx - 7, sy - 6 + bob, '#ffffffc0'); } // burbuja del poder
    if (o.k === 'fire') { B(miniSpr('fire' + (fl(t * 8) % 2)), sx, sy + 5 + bob); return; }
    if (o.k === 'souv') { B(souvSpr(z), sx, sy + 6 + bob); if (fl(t * 6) % 2) P(sx + 7, sy - 8 + bob, '#fff'); }
    else { const s = miniSpr(o.k); B(s, sx, sy + fl(s.height / 2) - 1 + bob); }
    return;
  }
  if (o.t === 'drop') {
    if (o.st >= 1 && o.tm < 1.6) {
      const w = o.w, x0 = rd(sx - w.ww / 2), y0 = rd(GY - o.h - w.wh / 2 + cy) - 1, op = o.st === 1 ? min(1, o.tm / .25) : 1;
      R(x0, y0, w.ww, w.wh + 1, '#2b2038'); R(x0 - 3, y0 - 1, 3, w.wh + 2, T.drop.sh || '#5a7a5a'); R(x0 + w.ww, y0 - 1, 3, w.wh + 2, T.drop.sh || '#5a7a5a');
      const bust = cache('bust' + z, () => mkBust(T.drop.who)); g.drawImage(bust, x0 + fl(w.ww / 2) - 8, y0 + w.wh - rd(10 * op) - 7);
      R(x0 - 1, y0 + w.wh, w.ww + 2, 2, CREAM);
      if (o.st === 1) { const f = DROPS[o.item].f()[0]; g.drawImage(f, x0 + fl(w.ww / 2) - fl(f.width / 2), y0 - f.height + 6 + rd(sin(t * 20) * 1)); if (fl(t * 8) % 2) txo('!', sx - 1, y0 - 18, '#ff5a5a', INK, 2, .5); }
    }
    return;
  }
  const d = o.d, f0 = cache('df' + (o.it || d.id), d.f), f = f0[fl(o.fr || 0) % f0.length] || f0[0];
  if (o.t === 'fall') { B(f, sx, sy + (o.land ? 0 : 0)); return; }
  if (o.hid) return;
  if (d.b === 'ice' && o.ah) { const y = GY - min(o.ah, 86) + cy, x = o.x - camX; R(x - 8, y - 4, 17, 4, INK); R(x - 7, y - 3, 15, 2, '#8fa8c8'); R(x - 7, y - 4, 15, 2, '#f4fbff'); } // cornisa con nieve: el carámbano cuelga de ahí
  if (d.b === 'pd') { const ax = o.x - camX, ay = GY - (d.ah || 50) + cy; L(ax, ay, sx, sy - sprH(f) + 3, '#d9d4c8'); R(ax - 2, ay - 2, 5, 2, '#5a4a52'); }
  if (d.b === 'rp') { const ay = GY - (o.ah || 70) + cy; if (o.vec) B(vecinaSpr(o.vec), sx - 4, ay); else { R(sx - 6, ay - 3, 13, 3, '#5a4a52'); R(sx - 6, ay - 3, 13, 1, '#8a7078'); EB(sx - 2, ay - 2, 5, 5, '#c9c4d6'); } L(sx, ay, sx, sy - sprH(f) + 2, d.rope || '#d9d4c8'); }
  if(spectral(o)){if(richArt())P(sx,sy-7,CREAM);return}
  if (o.al != null) g.globalAlpha = clamp(o.al, .15, 1);
  const mirror = (d.b === 'wk' || d.b === 'rl' || d.b === 'hp' || d.b === 'fl' || d.b === 'sw' || d.b === 'proj' || d.b === 'sh') ? !d.noflip : !!d.flip;
  if (o.em > 0) { g.save(); g.beginPath(); g.rect(sx - 30, sy - 60, 60, 60 - rd(o.em / .4 * 4)); g.clip(); B(f, sx, sy + rd(o.em / .4 * 10), mirror && !d.face); g.restore(); }
  else if (d.b === 'hg') B(f, sx, sy + 1);
  else if (f.wh) { const back = d.v > 0; B(f, sx, sy, back); if (autoVivo && richArt()) { const q = back ? flipX(f) : f; autoVivo(f, rd(sx) - (q.ax ?? fl(q.width / 2)), rd(sy) - (q.ay ?? q.height), 1, back, d.v && !zenWalk() ? abs(d.v) : 0); } } // están dibujados mirando a la derecha: con v negativa avanzan hacia ahí, igual que el michi; solo se espeja el que viene de frente
  else B(f, sx, sy, d.face ? false : mirror);
  g.globalAlpha = 1;
  if (d.b === 'pp' && o.fr === 1 && fl(t * 10) % 2 && !zenWalk()) txo('!', sx, sy - f.height - 6, '#ffe94d', INK, 1, .5);
  if (d.id === 'resorte' && fl(t * 3) % 2) txo('↑', sx - 1, sy - 17, '#7dff8a', INK, 1, .5);
}
// talón del pie de atrás en la caja de 24×18 de drawPet (20-pets): [x, y]. lejos = la otra pata, que solo se ve al correr o quieto
function talonDe(pose, f, lejos) {
  if (pose === 'run' || pose === 'idle') { const ph = (f % 6) / 6 * 2 * PI - (lejos ? .8 : 0), mv = pose === 'run'; return [(lejos ? 7 : 5) - (mv ? rd(1.25 * sin(ph)) : 0), 17 - (mv ? max(0, rd(-1.1 * cos(ph))) : 0)]; }
  return lejos ? null : { jump: [3, 14], slide: [2, 17], kick: [6, 17], land: [4, 17], spring: [4, 17] }[pose] || [5, 17];
}
// lo más alto de la cabeza (con gorro y todo) en un dibujo de la mascota: [x hacia adelante, y desde los pies]. Se mide una vez por dibujo
const COPETE = new WeakMap();
function copete(spr) {
  let q = COPETE.get(spr); if (q) return q;
  const w = spr.width, h = spr.height, d = spr.getContext('2d').getImageData(0, 0, w, h).data, x0 = max(0, spr.ax), x1 = min(w, spr.ax + 9);
  let y = 0; for (; y < h - 1; y++) { let hay = false; for (let x = x0; x < x1; x++) if (d[(y * w + x) * 4 + 3] > 200) hay = true; if (hay) break; }
  COPETE.set(spr, q = [4, spr.ay - y]); return q;
}
const llamita = () => cache('llamita', () => [['..r.', '.rr.', 'rryr', 'ryyr', '.yy.'], ['.r..', '.rr.', 'rrrr', 'ryyr', '.yy.'], ['....', '.rr.', 'rryr', 'ryyr', '.yy.']].map(m => mapaSpr(m, { r: '#ff7a2a', y: '#ffe94d' })));
// el escudo que se parte: aparece entero, se raja y las dos mitades caen a los costados mientras el aura salta en pedacitos
const ROTO_T = .5, ESC_M = ['yyyyyyyyy', 'ybbbbbBBy', 'ybwbbbBBy', 'ybwbbbBBy', 'ybbbbbBBy', 'ybbbbbBBy', '.ybbbBBy.', '..ybbBy..', '...yyy...'], RAJA = [5, 4, 4, 5, 5, 4, 3, 4, 4];
const escRoto = () => cache('escRoto', () => [0, 1, 2].map(k => mapaSpr(ESC_M.map((f, y) => [...f].map((c, x) => k === 0 ? (x === RAJA[y] ? 'w' : c) : (x < RAJA[y]) === (k === 1) ? c : '.').join('')), { y: '#ffe27a', b: '#5fb4f5', B: '#2f74cc', w: '#fff' })));
function escudoRoto(u, x, y) {
  const [todo, izq, der] = escRoto(), v = max(0, (u - .3) / .7);
  for (let q = 0; q < 12; q++) { const an = q * PI / 6 + .2, r = 11 + u * 13; if (u < .75 || q % 2) R(x + cos(an) * r, y + sin(an) * r + u * u * 6, u < .5 ? 2 : 1, u < .5 ? 2 : 1, q % 2 ? '#9fd8ff' : '#fff'); }
  if (!v) return B(todo, x + (fl(u * 40) % 2), y + 5);
  if (v > .75 && fl(t * 24) % 2) return; /* se apagan titilando */
  const dy = rd(-9 * v + 22 * v * v), dx = rd(2 + 9 * v); B(izq, x - dx, y + 5 + dy); B(der, x + dx, y + 5 + dy);
}
function drawCat(camX, cy) {
  if (noCat) return; // foto de la escena para la cortina: sin el gato
  cy += EY(cat.on && cat.on.o ? cat.on.o.x : dist); // sobre un vehículo, a la altura del vehículo
  const c = cat, sx = rd(dist - camX), sy = GY - c.y + cy;
  const pose = c.kick > 0 ? 'kick' : (c.slide > 0 && c.gr) ? 'slide' : c.land>0&&c.gr?'land':c.spring>0&&!c.gr?'spring':c.gr&&c.on&&c.on.x1-dist<8&&c.on.x1>=dist?'edge': !c.gr ? (c.vy > 30 ? 'jump' : 'fall') : c.idle ? 'idle' : (state === 'run' || demo) ? 'run' : 'idle';
  const f = pose === 'run' ? fl(c.run / 7) % 6 : pose === 'idle' ? fl(t * 3) % 4 : 0;
  const spr = petSprite(wearNow(), inv > 1.1 && !power ? 'hurt' : pose, f, pose === 'idle' && (t % 3.2) < .15);
  catMotion(c,sx,sy,cy);
  // sombra
  let sh = groundH(dist); for (const p of plats) if (!p.dead && dist >= p.x0 - 4 && dist <= p.x1 + 4 && p.h <= c.y + .5 && (sh === null || p.h > sh)) sh = p.h;
  if (sh !== null) { const w = clamp(7 - (c.y - sh) * .07, 3, 7); g.fillStyle = '#1a103055'; g.fillRect(rd(sx - w / 2), GY - sh + cy, rd(w), 2); }
  if (!power && bless > 0 && (bless > .8 || fl(t * 12) % 2)) { EB(sx - 9, sy - 16, 19, 18, '#9fd8ff48'); EB(sx - 7, sy - 14, 15, 14, '#ffffff30'); }
  if (c.rescue > 0) { EB(sx - 5, sy - 30, 11, 13, '#ff5a7a'); P(sx - 2, sy - 27, '#ffb0c0'); L(sx, sy - 17, sx, sy - 12, '#fff'); }
  if ((inv > 0 && !power && fl(t * 16) % 2) && state === 'run') g.globalAlpha = .35;
  if (djUses > 0) { const p = talonDe(pose, f, true); if (p) B(alitaSpr()[fl(t * 10 + 1) % 2], sx + face * (p[0] - 9), sy + p[1] - 18, face < 0); } // doble salto: alita del pie de atrás más lejano, detrás del gato
  B(spr, sx, sy + 1, face < 0);
  if (djUses > 0) { const p = talonDe(pose, f); B(alitaSpr()[fl(t * 10) % 2], sx + face * (p[0] - 9), sy + p[1] - 18, face < 0); } // y la del pie de adelante
  if (suit) { g.globalAlpha = 1; for (let q = 0; q < 16; q++) { const an = q * PI / 8 + t * 1.5; P(sx + cos(an) * 11, sy - 6 + sin(an) * 10, q % 2 ? '#9fd8ff' : '#fff'); } } // burbuja del escudo
  if (power > 0 && (power > 1.5 || fl(t * 10) % 2)) { const an = t * 5; txo('✦', sx + cos(an) * 12 - 2, sy - 8 + sin(an) * 9, fl(t * 8) % 2 ? '#ffe94d' : '#fff', INK); } // invencible: una sola estrellita girando; parpadea cuando se acaba
  g.globalAlpha = 1;
  if (c.kick > 0) { const k = 1 - c.kick / .24; for (let i = 0; i < 3; i++) R(sx + face * (10 + k * 6 + i * 2) - (face < 0 ? 4 - i : 0), sy - 7 + i * 2, 4 - i, 1, i === 1 ? '#fff' : GOLD); }
  if (fireShots > 0) { const q = copete(spr); B(llamita()[fl(t * 9) % 3], sx + face * q[0], sy + 1 - q[1] - 2, face < 0); } // patada de fuego lista: una llamita arriba de la cabeza
  if (c.roto > 0) escudoRoto(1 - c.roto / ROTO_T, sx, sy - 7);
}
function wearNow() { const w = (typeof pendingWear !== 'undefined' && pendingWear) || save.wear; return [w[0], w[1], w[2], w[3], w[4], pendingWear?.[5] ?? save.skins[w[0]]]; }

// detrás de la vereda de una cuesta: seto con cerquita, muro (liso, de azulejos o de piedra) o nieve, según T.hills.deco
function drawRamp(l, camX, cy) {
  const Tz = TH[l.z ?? z], hc = Tz.hills || {}, dc = hc.deco || {}, k = dc.k || 'hedge', c = dc.c || ['#3f7a4a', '#5a9a5a', '#fff', '#ff8fb0'], xa = max(0, rd(l.x - camX)), xb = min(W, rd(l.x + l.w - camX)), hh0 = dc.h || 15;
  for (let xs = xa; xs < xb; xs++) {
    const wx = fl(xs + camX), ys = GY + cy + EY(wx), q = ((wx * 7919) % 23 + 23) % 23;
    if (k === 'hedge') {
      const hh = hh0 + rd(sin(wx * .37) * 1.6 + sin(wx * .11) * 2.4);
      R(xs, ys - hh, 1, hh, c[0]); P(xs, ys - hh, c[1]); if (wx % 3 === 0) P(xs, ys - hh + 2 + q % 4, c[1]); P(xs, ys - hh - 1, INK);
      if (q === 4 || q === 15) P(xs, ys - hh + 3 + q % 5, c[3]);
      if (wx % 5 < 2) { R(xs, ys - 9, 1, 9, c[2]); if (wx % 5 === 0) P(xs, ys - 10, c[2]); } else { P(xs, ys - 7, c[2]); P(xs, ys - 3, c[2]); }
    } else if (k === 'snow') {
      const hh = hh0 + rd(sin(wx * .21) * 3 + sin(wx * .07) * 4);
      R(xs, ys - hh, 1, hh, c[0]); R(xs, ys - hh, 1, 2, c[1]); if ((wx + q) % 7 === 0) P(xs, ys - hh + 4 + q % 5, c[2]); if (q === 9) R(xs, ys - 3 - q % 3, 1, 2, c[2]); P(xs, ys - hh - 1, c[3] || INK);
    } else { // muro: c = [base, junta, remate], tile = colores de azulejo, stone = piedras grandes, fl = flores arriba
      const top = ys - hh0; R(xs, top, 1, hh0, c[0]); R(xs, top, 1, 2, c[2]); P(xs, top - 1, INK);
      if (dc.tile) { for (let r = 0, yy = top + 3; yy + 3 <= ys; r++, yy += 4) if (((wx % 4) + 4) % 4 !== 3) R(xs, yy, 1, 3, dc.tile[((fl(wx / 4) * 3 + r * 5 + (fl(wx / 4) * r) % 3) % dc.tile.length + dc.tile.length) % dc.tile.length]); }
      else if (dc.stone) { for (let r = 0, yy = top + 2; yy < ys; r++, yy += 6) { R(xs, yy + 5, 1, 1, c[1]); if ((((wx + r * 5 + (r % 2) * 3) % 11) + 11) % 11 === 0) R(xs, yy, 1, 5, c[1]); else if (q % 5 === 0) P(xs, yy + 1 + q % 3, c[3] || c[1]); } }
      else { if (wx % 9 === 0) R(xs, top + 3, 1, hh0 - 3, c[1]); R(xs, ys - 3, 1, 1, c[1]); }
    }
  }
  if (dc.fl && k === 'wall') for (let n = 0, N = l.w < 18 ? 0 : max(1, fl(l.w / 50)); n < N; n++) { // matas floridas que cuelgan del muro: tres copas, cada una a la altura de su escalón
    const cx = l.x + l.w * (n + .5) / N; if (cx < camX - 30 || cx > camX + W + 30) continue;
    for (const [dx, r, up] of l.w < 26 ? [[0, 2, 7]] : l.w < 38 ? [[-5, 0, 5], [3, 2, 7]] : [[-9, 0, 5], [9, 1, 5], [0, 2, 8]]) { const s = flowerPuff(dc.fl, r), wx = cx + dx; g.drawImage(s, rd(wx - camX) - fl(s.width / 2), GY + cy + EY(wx) - hh0 - up); }
  }
}
const flowerPuff = (c, r) => cache('mata' + c[0] + r, () => { // r: 0 y 1 a los costados, 2 la del medio
  const w = [13, 12, 17][r], h = [11, 10, 14][r], hoja = '#3f7a4a', som = dk(c[0], .2);
  return draw(w, h + 5, () => {
    EB(0, 1, w, h, (i, j) => { const v = (i * 7 + j * 11 + i * j * 3 + r * 5) % 13; return v < 2 ? hoja : v < 4 && j < h * .7 ? c[1] : j > h * .62 || v === 7 ? som : c[0]; });
    for (const [x, n] of r === 2 ? [[4, 4], [8, 2], [12, 3]] : [[4, 2], [8, 3]]) { R(x, h, 1, n, hoja); P(x, h + n, c[0]); P(x + 1, h + n - 1, c[1]); } // ramitas que caen
    P(fl(w * .3), 0, c[0]); P(fl(w * .65), 0, c[1]);
  });
});
function render(dt) {
  if (state !== 'over') {
    drawScene(dt);
    if (state === 'run' || state === 'pause') drawHUD();
    else if (state === 'cover' || state === 'home') drawLogo();
    return;
  }
  // Congelar sólo el escenario. El título y la mascota tienen su propia animación.
  if (!finalMap) {
    noCat = !!culpa; drawScene(0); noCat = false; // con vuelo, el gato se dibuja aparte
    finalMap = mk(W,H);
    finalMap.getContext('2d').drawImage(C,0,0);
  }
  g = ctx;
  g.drawImage(finalMap,0,0);
  drawOver();
}
function drawScene(dt) {
  g = ctx; const cy = rd(camY), camX = viewX() - CX, sx = shake > 0 ? rd((rand() - .5) * 4) : 0;
  g.save(); if (sx) g.translate(sx, 0);
  drawBack();
  if(sky.live){
    const a=g.globalAlpha;
    g.globalAlpha=a*sky.night*.34;R(0,0,W,H,'#212054');g.globalAlpha=a*(sky.dusk*.12+sky.dawn*.08);R(0,0,W,H,'#ff9668');
    if(sky.kind==='fog'){g.globalAlpha=a*sky.amount*.28;R(0,0,W,H,'#cfddee');for(let i=0;i<8;i++)R((i*83+elapsed*6)%(W+110)-110,GY-35-i*10,110,7,'#f3f6ff')}
    g.globalAlpha=a;
  }
  for (const l of lots) if(l.feature) drawFeature(l,camX,cy); else if (l.ramp) drawRamp(l, camX, cy); else if (l.cv) { const x = rd(l.x - camX); if(x<W&&x+l.cv.width>0){
    const y=GY-l.cv.height+cy+EY(l.x+l.w/2)-(l.e||0);
    if(l.backdrop){g.drawImage(l.fondo||(l.fondo=tinted(l.cv,mix(T.sky[0],T.sky[T.sky.length-1],.6),.26)),x,y)}
    else if(l.flutter&&richArt())flutter(l,x,y);else g.drawImage(l.cv,x,y);
    if(l.vista)vistaMotion(l.vista,x,y);
    if(l.lm&&l.lm.vivo&&richArt())l.lm.vivo(x,y,l.cv.height); // lo que se mueve en el edificio emblemático (91-emblemas.js)
  } }
  for (const p of plats) if ((p.crumble || p.arena) && p.k!=='feature' && !p.skin && !p.dead) { // las del jefe (skin) las dibuja bossDraw
    const x0 = rd(p.x0 - camX), w = rd(p.x1 - p.x0), y = GY - p.h + cy + EY((p.x0 + p.x1) / 2) + (p.tmr ? (fl(t * 40) % 2) : 0);
    if (x0 > W || x0 + w < 0) continue;
    R(x0, y, w, 4, '#b8854a'); R(x0, y, w, 1, T.edge); R(x0, y + 3, w, 1, '#7a5230'); for (let i = 9; i < w - 4; i += 11) { R(x0 + i, y + 1, 1, 3, '#7a5230'); P(x0 + i - 3, y + 2, '#7a5230'); }
    L(x0 + 3, y + 4, x0 + 3, y + 8, '#d9d4c8'); L(x0 + w - 4, y + 4, x0 + w - 4, y + 8, '#d9d4c8');
    if (p.crumble && !p.tmr && fl(t * 2) % 2) txo('!', x0 + w / 2, y - 9, '#ffe94d', INK, 1, .5);
  }
  if(z===29)hauntedMist(camX,cy);
  drawGround(camX, cy);
  if(barrios[z] && !roofMode && richArt()){
    const night=districtLight();
    if(night>0){g.save();g.globalAlpha=.29*night;R(0,0,W,H,"#171339");g.restore()}
  }
  if (ring && !demo) drawRing(camX, cy); // tribuna y decorado de la pelea
  scenery280(camX,cy);routeSignal(camX,cy);
  drawPortals(camX, cy);
  for (const o of objs) if (o.t === 'drop') drawObj(o, camX, cy);
  for (const o of objs) if (o.t === 'hz' && (o.d.b === 'vh' || o.d.solid || o.d.b === 'boat')) drawObj(o, camX, cy);
  for (const o of objs) if (o.t !== 'drop' && !(o.t === 'hz' && (o.d.b === 'vh' || o.d.solid || o.d.b === 'boat'))) drawObj(o, camX, cy);
  if (boss) bossDraw(camX, cy + EY(portalX - 30));
  drawCat(camX, cy);
  if (!demo && (save.wear[7] | 0)) drawBud(camX, cy);
  drawPortals(camX, cy, true); // la mitad de adelante tapa al gato mientras cruza
  sidewalkLife(camX,cy);
  for (const f of fires) B(f.hair && !f.draco ? itemSpr('pelito' + fl(t * 10) % 2) : fireSpr()[fl(t * 14) % 2], f.x - camX, GY - f.h + cy + EY(f.x) + 4);
  for (const p of fx) {
    const x = p.x - camX, y = GY - p.h + cy + EY(p.x);
    if (p.coin) B(coinFrames()[fl(t * 18) % coinFrames().length], x, y);
    else if (p.frames) B(p.frames[fl(t * 10) % p.frames.length], x, y);
    else if (p.spr) { g.save(); g.translate(rd(x), rd(y - p.spr.height / 2)); g.rotate(p.rot); g.drawImage(p.spr, -fl(p.spr.width / 2), -fl(p.spr.height / 2)); g.restore(); }
    else if (p.ring) { // onda expansiva a ras del piso
      const u = 1 - p.d / p.d0, r = 5 + p.ring * u, a = g.globalAlpha; g.globalAlpha = a * (1 - u * u);
      if (u < .35) EB(x - r, y - 1 - r * .4, r * 2, r * .8, p.tint ? p.tint + '70' : '#ffffffa0');
      for (let i = 0; i < 44; i++) { const an = i / 44 * 6.2832; R(x + cos(an) * (r + 2) - 1, y - 1 + sin(an) * (r + 2) * .4, 2, 1, '#1a103070'); } // borde oscuro: se lee también sobre fondos claros
      for (let k = 0; k < 2; k++) { const rr = r - k * 4; if (rr > 2) for (let i = 0; i < 44; i++) { const an = i / 44 * 6.2832; R(x + cos(an) * rr - 1, y - 1 + sin(an) * rr * .4, 2, k ? 1 : 2, k ? '#ffe94d' : p.tint || '#fff'); } }
      g.globalAlpha = a;
    }
    else if (p.len) R(x, y - p.len, p.s || 1, p.len, p.c);
    else R(x, y, p.s || 1, p.s || 1, p.c);
  }
  drawTraffic(dt, cy);
  if (!(roofMode && RS().indoor)) drawAmb(T, t, state === 'pause' ? 0 : dt, avance() * dt); /* bajo techo (el metro) no llueve ni nieva */
  if (!(roofMode && RS().indoor)) drawSky(state === 'pause' ? 0 : dt, avance() * dt);
  for (const f of floats) txo(f.s, f.x - camX, GY - f.h + cy + EY(f.x), f.c, INK, 1, .5);
  if (T.fog) { g.fillStyle = T.fog; for (let i = 0; i < 5; i++) { const xx = ((i * 97 - t * 6 - camX * .15) % (W + 120) + W + 120) % (W + 120) - 60; g.globalAlpha = .28; g.fillRect(rd(xx), GY - 46 - i * 13 + cy, 90, 9); g.fillRect(rd(xx) + 12, GY - 50 - i * 13 + cy, 60, 17); } g.globalAlpha = 1; }
  if (T.dark) { g.fillStyle = T.dark; g.fillRect(0, 0, W, H); }
  if (flash > 0) { g.fillStyle = 'rgba(255,244,214,' + flash * .7 + ')'; g.fillRect(0, 0, W, H); flash = max(0, flash - dt * 1.8); }
  g.restore();
  drawCruce(); drawWipe();
}
// portal: un aro angosto con orejitas, visto de costado, para que el gato lo atraviese. La piedra toma el tono de la vereda de cada ciudad
const portalRing = zz => cache('portal' + zz, () => S([22, 3], [37, 4], () => {
  const st = mix('#efe6d6', TH[zz].walk[1], .38), d = dk(st, .3), l = lt(st, .4);
  R(1, 35, 20, 2, d); R(1, 35, 20, 1, st); // base
  EB(5, 1, 15, 35, d); // espesor
  PG([[3, 8], [4, -3], [9, 3]], st); PG([[10, 2], [15, -3], [16, 7]], st); R(5, 1, 1, 2, '#f0a0b4'); R(14, 1, 1, 2, '#f0a0b4');
  EB(2, 1, 15, 35, (i, j) => i < 2 || j < 2 ? l : st);
  g.globalCompositeOperation = 'destination-out'; EB(4, 4, 11, 29, '#000'); g.globalCompositeOperation = 'source-over';
}, { ax: 10, ay: 37 }));
// Se dibuja en dos partes: primero todo el aro y, con front, la mitad de adelante encima del gato.
// zz = ciudad donde está parado · to = ciudad del otro lado: adentro se ven los colores de su cielo
// exit = portal de salida: el aro va espejado, mirando hacia donde sale el gato, y la mitad de adelante es la izquierda
function drawPortal(x, cy, zz, to, front, exit) {
  x = rd(x); if (x < -30 || x > W + 30) return; const y = GY + cy, r = portalRing(zz), s = exit ? flipX(r) : r, half = r.width - r.ax, cut = exit ? 0 : r.ax, sx = x - s.ax, sy = y - s.ay;
  if (front) { g.drawImage(s, cut, 0, half, s.height, sx + cut, sy, half, s.height); return; }
  if (exit) x++; // el hueco también queda del otro lado
  const c = TH[to].sky, a = c[1] || c[0], b = c[2] || a, k = sin(t * 2.4) * .7;
  g.globalAlpha = .12; R(x - 1, -40, 2, y + 6, '#fff4d8'); g.globalAlpha = 1; // hilo de luz: no se puede saltar por arriba
  EB(x - 7, y - 34, 13, 31, a); EB(x - 5, y - 30, 9, 23, mix(a, b, .5)); EB(x - 4 + k, y - 26, 7, 15, b); EB(x - 2 - k, y - 22, 4, 8, lt(b, .5));
  for (let i = 0; i < 3; i++) { const u = (t * .5 + i / 3) % 1; P(x - 4 + i * 3, y - 7 - u * 22, '#fff'); }
  g.drawImage(s, sx, sy);
}
function drawPortals(camX, cy, front) {
  if (demo) return;
  if (portalX - camX < W + 40 && !boss && !(bossCity() && bossStage !== stage)) drawPortal(portalX - camX, cy + EY(portalX), z, trip[0] ?? z, front); // en ciudad con jefe aparece recién al vencerlo
  if (lastPortalX - camX > -40) drawPortal(lastPortalX - camX, cy + EY(lastPortalX), z, lastCity, front, true); // a la salida se ve la ciudad que quedó atrás
}
// cartel de controles al empezar la partida
/* Guía de movimientos: la mascota elegida hace cada uno en su cuadrito, y las teclas se hunden al mismo tiempo.
   s = segundos que dura la vuelta · k = teclas: [flecha, desde, hasta] en fracción de la vuelta · f(p) = [pose, altura] · d(p, x, y) = lo que hay alrededor (x = gato, y = piso) */
const caja280 = (x, y) => { R(x - 4, y - 8, 8, 8, INK); R(x - 3, y - 7, 6, 6, '#c8803a'); R(x - 3, y - 7, 6, 1, '#f0b060'); L(x - 3, y - 2, x + 2, y - 7, '#8a5028'); };
const aro280 = (x, y, r, c) => { for (let i = 0; i < 28; i++) { const a = i / 28 * PI * 2; P(x + cos(a) * r, y + sin(a) * r * .4, c); } };
const GUIA = [
  { n: ['SALTAR', 'JUMP', 'PULAR'], s: 1.6, k: [['↑', .2, .6]], f: p => { const u = (p - .2) / .55; return u > 0 && u < 1 ? [u < .5 ? 'jump' : 'fall', 48 * u * (1 - u)] : ['run', 0]; }, d: (p, x, y) => caja280(x + (.475 - p) * 80, y) },
  { n: ['DESLIZAR', 'SLIDE', 'DESLIZAR'], s: 1.6, k: [['↓', .25, .5]], f: p => [p > .25 && p < .75 ? 'slide' : 'run', 0], d: (p, x, y) => { const a = x + (.5 - p) * 80, w = fl(t * 9) % 2; EB(a - 5, y - 17, 10, 6, INK); EB(a - 4, y - 16, 8, 4, '#8a94b8'); P(a - 3, y - 15, '#fff'); R(a - 7, y - 15, 2, 1, GOLD); PG([[a - 1, y - 15], [a + 3, y - 15], [a + 2, w ? y - 21 : y - 10]], '#5a6490'); } },
  { n: ['PATEAR', 'KICK', 'CHUTAR'], s: 1.6, k: [['→', .4, .6]], f: p => [p > .4 && p < .6 ? 'kick' : 'run', 0], d: (p, x, y) => { if (p < .46) caja280(x + 13 + (.46 - p) * 70, y); else { const u = p - .46; if (u < .4) caja280(x + 13 + u * 110, y - 60 * u + 60 * u * u); if (u < .12) for (const [a, b] of [[0, -4], [3, 0], [-3, 0], [0, 4]]) R(x + 11 + a, y - 7 + b, 2, 2, GOLD); } } },
  { n: ['BAJAR UN PISO', 'DROP DOWN', 'DESCER'], s: 2, hold: 1, k: [['↓', .2, .52]], f: p => p < .2 ? ['run', 14] : p < .52 ? ['slide', 14] : p < .66 ? ['fall', 14 * (1 - ((p - .52) / .14) ** 2)] : ['run', 0], d: (p, x, y) => { R(x - 20, y - 14, 40, 3, '#b8854a'); R(x - 20, y - 14, 40, 1, '#f0cc94'); R(x - 20, y - 12, 40, 1, '#7a5230'); } },
  { n: ['SÚPER SALTO', 'SUPER JUMP', 'SUPER PULO'], s: 2.2, k: [['↓', .12, .36], ['↑', .38, .7]], f: p => { const u = (p - .38) / .46; return p > .12 && p <= .38 ? ['slide', 0] : u > 0 && u < 1 ? [u < .5 ? 'jump' : 'fall', 72 * u * (1 - u)] : ['run', 0]; }, d: (p, x, y) => { if (p > .24 && p < .38) for (let i = 0; i < 4; i++) if ((fl(t * 14) + i) % 3) P(x - 8 + i * 5, y - 2 - (i * 5 + fl(t * 20)) % 9, '#8dfff6'); if (p > .38 && p < .52) aro280(x, y, 4 + (p - .38) * 90, '#8dfff6'); if (p > .38 && p < .6) for (const a of [-5, 0, 5]) R(x + a, y - 5 - abs(a), 1, 7, '#8dfff6a0'); } },
  { n: ['MICHIBOMBA', 'MEOW BOMB', 'MIAU BOMBA'], s: 2.2, k: [['↑', .1, .32], ['↓', .42, .62]], f: p => { if (p < .1) return ['run', 0]; if (p < .44) { const u = (p - .1) / .34; return [u < .85 ? 'jump' : 'fall', 17 * (1 - (1 - u) ** 2)]; } if (p < .52) return ['slide', 17 * (1 - (p - .44) / .08)]; return [p < .74 ? 'slide' : 'run', 0]; }, d: (p, x, y) => {
    if (p < .52) { if (p > .1) { const q = min(1, (p - .1) / .3); caja280(x + 17 + (1 - q) * 30, y); caja280(x - 17 + (1 - q) * 30, y); } if (p > .44) for (const a of [-5, 0, 5]) R(x + a, y - 26, 1, 12, GOLD); }
    else if (p < .8) { const u = (p - .52) / .28; aro280(x, y - 1, 6 + u * 22, GOLD); aro280(x, y - 1, 3 + u * 16, '#ff8a4a'); for (let i = 0; i < 12; i++) { const a = PI + i / 11 * PI; R(x + (i % 2 ? 17 : -17) * (i > 5 ? .6 : 1) + cos(a) * u * 16, y - 4 + sin(a) * u * 16 + u * u * 10, 2, 2, ['#c8803a', '#fff4d8', '#ff8a4a'][i % 3]); } } } }
];
function drawIntro(y0) {
  const filas = W >= 336 ? 1 : 2, junto = filas === 1 || GY > 190, col = filas === 1 ? 6 : 3, n = junto ? 6 : 3, cw = min(66, fl((W - 6) / col)), ph = 53, nf = junto ? filas : 1; // si no entran las seis, van de a tres
  const lista = junto ? GUIA : fl(guiaT / 4.4) % 2 === 0 ? GUIA.slice(0, 3) : GUIA.slice(3), x0 = fl((W - cw * col) / 2), y = max(y0 + 29, nf > 1 ? fl(GY * .3) : 0), lang = words280(0, 1, 2), wear = wearNow(), t0 = guiaT;
  const o = g.globalAlpha; g.globalAlpha = o * clamp(guiaOn ? t0 / .25 : introT / .25, 0, 1);
  if (guiaOn && t0 > .4 && t0 % 1.1 < .8) txo(dispositivo === 'pad' ? words280('APRETÁ A PARA EMPEZAR', 'PRESS A TO START', 'APERTE A PARA COMEÇAR') : dispositivo === 'tactil' ? words280('TOCÁ PARA EMPEZAR', 'TAP TO START', 'TOQUE PARA COMEÇAR') : words280('APRETÁ UNA TECLA PARA EMPEZAR', 'PRESS A KEY TO START', 'APERTE UMA TECLA PARA COMEÇAR'), W / 2, y + ph * nf + 7, CREAM, INK, 1, .5);
  R(x0 - 2, y - 2, cw * col + 4, ph * nf + 3, '#1a1030e6'); R(x0 - 2, y - 2, cw * col + 4, 1, GOLD); R(x0 - 2, y + ph * nf, cw * col + 4, 1, GOLD);
  for (let i = 0; i < n; i++) {
    const m = lista[i], px = x0 + (i % col) * cw, py = y + fl(i / col) * ph, cx = px + fl(cw / 2), truco = GUIA.indexOf(m) > 3, p = (t0 / m.s) % 1, piso = py + 33, [pose, alt] = m.f(p);
    R(px + 1, py + 1, cw - 2, 35, truco ? '#4a2a6a' : '#33244e'); R(px + 1, piso, cw - 2, 3, '#7a6a94'); R(px + 1, piso, cw - 2, 1, '#b8a8d0');
    g.save(); g.beginPath(); g.rect(px + 1, py + 1, cw - 2, 35); g.clip();
    for (let q = 0; q < 5; q++) R(px + ((q * 15 - fl(t0 * 40)) % 75 + 75) % 75 - 4, piso + 2, 5, 1, '#5a4a74');
    m.d(p, cx, piso); R(cx - 5, piso, 10, 1, '#1a103070'); B(petSprite(wear, pose, pose === 'run' ? fl(t0 * 11) % 6 : 0, false), cx, piso - rd(alt) + 1); g.restore();
    const kw = 11, tot = m.k.length * kw + (m.k.length - 1) * 7; let kx = cx - fl(tot / 2);
    m.k.forEach(([q, a, b], j) => { const on = p >= a && p < b ? 1 : 0, [tq, tc] = teclaDe(q); if (j) { txt('+', kx + 2, py + 38 + 1, CREAM); kx += 7; } if (tc !== CREAM) botonPad(tq, on ? GOLD : tc, kx + 5, py + 38, on); else { R(kx, py + 36 + on, kw, 10 - on, '#8a5a3c'); R(kx, py + 36 + on, kw, 9, on ? GOLD : tc); txt(tq, kx + kw / 2, py + 38 + on, INK, 1, .5); } kx += kw;
      if (m.hold) { R(kx + 3, py + 40, 14, 3, '#5a4a74'); R(kx + 3, py + 40, rd(14 * clamp((p - a) / (b - a), 0, 1) * (p < b + .1 ? 1 : 0)), 3, GOLD); } }); // la barrita: hay que mantener apretado
    txt(m.n[lang], cx, py + 47, truco ? GOLD : CREAM, 1, .5);
  }
  g.globalAlpha = o;
}
// pantalla de fin de partida
// dibujo suelto de quien lo golpeó, recortado a su tamaño; null si fue una caída
function retrato(q) {
  if (q.pozo) return null; if (q.jefe != null) return bossFrames(q.jefe)[0];
  const o = q.o, og = g, N = 200, c = mk(N, N), x = o.x + (o.ox || 0); g = c.getContext('2d');
  try { drawObj({ ...o, st: o.d.b === 'pp' ? o.st : 0, al: null, em: 0 }, x - 90, 160 - GY + o.h + (o.oy || 0) - EY(x)); } catch { } finally { g = og; }
  const d = c.getContext('2d').getImageData(0, 0, N, N).data; let x0 = N, x1 = -1, y0 = N, y1 = -1;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (d[(j * N + i) * 4 + 3] > 40) { x0 = min(x0, i); x1 = max(x1, i); y0 = min(y0, j); y1 = max(y1, j); }
  if (x1 < x0) return null; const r = mk(x1 - x0 + 1, y1 - y0 + 1); r.getContext('2d').drawImage(c, -x0, -y0); return r;
}
// el golpe final: un instante quieto y el gato sale volando hacia atrás
function drawGolpe() {
  const k = GOLPE_T - (overT - OVER_T), q = max(0, k - .12), camX = finalCamera - CX, cy = rd(camY) + EY(dist), s = petSprite(wearNow(), 'hurt', 0);
  const x = dist - camX - (culpa.pozo ? 0 : face * 95 * q), y = GY - max(cat.y, culpa.pozo ? -6 : 0) + cy - 210 * q + 520 * q * q;
  if (k < .12 && !culpa.pozo) { const f = dist - camX + face * 7; for (const [a, b] of [[0, -11], [8, -8], [11, 0], [8, 8], [0, 11], [-8, 8], [-11, 0], [-8, -8]]) L(f + a * .5, y - 7 + b * .5, f + a, y - 7 + b, a && b ? '#ffe94d' : '#fff', 2); }
  g.save(); g.translate(rd(x), rd(y) - 7); g.rotate(-face * fl(q / .11) * PI / 2); g.drawImage(s, -s.ax, 7 - s.ay); g.restore();
}
function drawOver() {
  if (overT > OVER_T) return drawGolpe();
  const u = min(1, (OVER_T - overT) / .5), title = 'GAME OVER', sc = tw(title) * 4 < W - 16 ? 4 : tw(title) * 3 < W - 10 ? 3 : 2, y0 = fl(GY * .14);
  R(0, 0, W, H, '#140a26' + ['20', '50', '80', 'a8', 'c8'][min(4, fl(u * 4))]);
  if (overT <= 0) return; // El resumen y sus botones ya tienen su propio título.
  let x = fl((W - tw(title, sc)) / 2); for (let i = 0; i < title.length; i++) x = txo(title[i], x, y0 + rd(sin(t * 4 + i * .7) * 2) - rd((1 - u) * 40), i < 4 ? '#ff5a7a' : '#ffd24a', INK, sc, 0, sc > 2 ? 2 : 1);
  const pic = culpa && culpa.pic, aviso = culpa ? culpaTxt().toUpperCase() : '', s2 = petSprite(wearNow(), 'hurt', 0), cy = y0 + 5 * sc + (aviso ? 58 : 46), gx = fl(W / 2) - (pic ? 32 : 0); g.drawImage(s2, gx - s2.ax * 2, cy - s2.ay * 2, s2.width * 2, s2.height * 2);
  if (pic) { const e = pic.width <= 26 && pic.height <= 20 ? 2 : 1, w = pic.width * e, h = pic.height * e; g.drawImage(pic, fl(W / 2) + 32 - fl(min(w, 60) / 2), cy - h, w, h); }
  if (aviso) txo(aviso, W / 2, y0 + 5 * sc + 9, CREAM, INK, 1, .5);
  for (let i = 0; i < 3; i++) txo('✦', gx - 14 + i * 12 + rd(cos(t * 3 + i * 2) * 3), cy - 40 + rd(sin(t * 3 + i * 2) * 2), '#ffe94d', INK);
  txo(fl(score) + ' PUNTOS', W / 2, cy + 8, CREAM, INK, 2, .5); txo(money + ' MONEDAS · ' + (gmode === 'rush' ? stage + (stage === 1 ? ' JEFE' : ' JEFES') : gmode === 'endless' ? fl(elapsed) + ' SEGUNDOS' : (stage + 1) + (stage ? ' CIUDADES' : ' CIUDAD')), W / 2, cy + 24, GOLD, INK, 1, .5);
  if (newBest && fl(t * 3) % 2) txo('✦ NUEVO RÉCORD ✦', W / 2, cy + 36, '#7dff8a', INK, 1, .5);
}
// Hora del día que se ve en pantalla: 'dia', 'tarde' o 'noche'. Sale del cielo propio de la ciudad y de lo que le toque en esta visita.
const baseHour = Tz => { const top = rgb(Tz.sky[0]), mid = rgb(Tz.sky[1]), l = lum(Tz.sky[0]); return Tz.dark || l < .2 ? 'noche' : l < .27 || (l < .4 && mid[0] > mid[2] + 40) || (l < .65 && top[0] > top[2] + 60) ? 'tarde' : 'dia'; };
function dayPart() {
  const base = baseHour(T);
  if (base === 'noche' || sky.tint === '#99a1ea') return 'noche';
  if (sky.live) return sky.night > .5 ? 'noche' : max(sky.dusk || 0, sky.dawn || 0) > .35 ? 'tarde' : base;
  return sky.tint === '#ffb88a' ? 'tarde' : base;
}
const hourSpr = (h, k) => cache('hora' + h + k, () => h === 'lluvia' ? draw(9, 9, () => { // nube con gotas que caen
  R(2, 0, 5, 1, INK); R(1, 1, 7, 1, INK); R(0, 2, 9, 4, INK); R(3, 1, 3, 1, '#e4ebf5'); R(1, 3, 7, 2, '#b4bfce'); R(2, 2, 5, 1, '#e4ebf5'); R(2, 4, 6, 1, '#97a4b8');
  for (const [x, y] of k ? [[2, 6], [6, 6], [4, 7]] : [[2, 7], [6, 7], [4, 6]]) R(x, y, 1, 2, '#7cc8ff');
}) : h === 'dia' ? draw(9, 9, () => { // k alterna dos cuadros: rayos que giran, estrella que titila
  EB(1, 1, 7, 7, INK); EB(2, 2, 5, 5, '#ffd83a'); R(3, 3, 2, 1, '#fff6b0'); P(3, 4, '#fff6b0'); for (const [x, y] of k ? [[1, 1], [7, 1], [1, 7], [7, 7]] : [[4, 0], [4, 8], [0, 4], [8, 4]]) P(x, y, '#ffe070');
}) : S(7, 7, () => {
  if (h === 'tarde') { EB(0, 0, 7, 7, (i, j) => j < 4 ? (j < 2 ? '#ffd25a' : '#ff9a3a') : null); R(0, 4, 7, 1, '#ff6a7a'); R(1, 5, 5, 1, '#c84a8a'); R(2, 6, 3, 1, '#8a3a8a'); }
  else { EB(0, 0, 7, 7, (i, j) => (i - 4.5) ** 2 + (j - 2) ** 2 < 7 ? null : '#ffeeb0'); P(1, 5, '#e0c070'); if (k) P(5, 2, '#fff'); }
}));
// cartel del edificio principal: entra desde la derecha, igual que el edificio, y se va desvaneciendo
const LM_SECS = 3.2; let lmT = 0, lmName = '';
function landmarkBanner(y) { // devuelve cuánto ocupa, para que los otros avisos bajen
  if (lmT <= 0 || boss || demo) return 0;
  const s = tr(lmName).toUpperCase(), cabe = (q, k) => tw(q) * k <= W - 30; let ls = [s], sc = 2;
  if (!cabe(s, 2)) { const p = s.split(' '); let best = null; for (let i = 1; i < p.length; i++) { const c = [p.slice(0, i).join(' '), p.slice(i).join(' ')], n = max(tw(c[0]), tw(c[1])); if (!best || n < best.n) best = { c, n }; } if (best && best.n * 2 <= W - 30) ls = best.c; else sc = 1; }
  const ac = /[À-Ý]/.test(ls[0]) ? sc + 1 : 0, lh = 5 * sc + 4 + (ls.length > 1 ? ac : 0), ww = max(...ls.map(q => tw(q) * sc)) + 24, hh = ls.length * lh + 4 + (ls.length > 1 ? 0 : ac), u = clamp((LM_SECS - lmT) / .4, 0, 1), x = rd(W / 2 - ww / 2 + (1 - u) ** 3 * W * .7), o = g.globalAlpha;
  g.globalAlpha = o * clamp(lmT / .4, 0, 1); R(x, y, ww, hh, '#2b1838e0'); R(x, y, ww, 1, GOLD); R(x, y + hh - 1, ww, 1, GOLD); for (const q of [x - 2, x + ww]) R(q, y + 2, 2, hh - 4, GOLD);
  ls.forEach((q, i) => txo(q, x + ww / 2, y + 4 + ac + i * lh, GOLD, INK, sc, .5));
  g.globalAlpha = o; return hh + 4;
}
function drawHUD() {
  const y = 5 + (window.SAFE_TOP || 0);
  const nh = max(maxLife(), life); if (gmode !== 'zen') for (let i = 0; i < nh; i++) txo('♥', 5 + i * 8, y, i < life ? '#ff5a7a' : '#5a4a6a', INK);
  if (gmode !== 'zen') { txo(String(fl(score)), W / 2, y - 1, CREAM, INK, 2, .5); B(coinFrames()[0], 8, y + 19); txo(String(money), 14, y + 12, GOLD, INK); }
  // progreso de la ciudad
  const pr = clamp((dist - cityX0) / (portalX - cityX0), 0, 1), bw = min(120, W - 80), bx = fl((W - bw) / 2), by = y + 14;
  if (gmode === 'tour' || (gmode === 'zen' && !zenStay())) { R(bx - 1, by - 1, bw + 2, 4, INK); R(bx, by, bw, 2, '#5a4a7a'); R(bx, by, rd(bw * pr), 2, T.pal[6]); R(bx + bw - 1, by - 2, 2, 6, GOLD); }
  // bandera, ciudad, sol o luna, y al final la velocidad (o el modo)
  const hourOn=isCity(z) && gmode!=='rush', flagSpace=cityFlags[z] && gmode!=='rush'?16:0, hourSpace=hourOn?17:0;
  const cityLabel=gmode === 'rush' ? 'BOSS RUSH · JEFE ' + (stage + 1) : T.name.toUpperCase();
  const tailLabel=gmode === 'rush' ? '' : (hourOn ? '' : ' · ') + (gmode === 'zen' ? 'ZEN' : (gmode === 'endless' ? 'SIN FIN · ' : '') + paceLabel(stage));
  const x0=rd((W-flagSpace-tw(cityLabel)-hourSpace-tw(tailLabel))/2), x1=x0+flagSpace, x2=x1+tw(cityLabel);
  if(flagSpace)tripFlag(x0,by+5);
  txo(cityLabel, x1, by + 6, CREAM, INK);
  if(hourOn)g.drawImage(hourSpr(nublado() > .5 ? 'lluvia' : dayPart(),fl(t*1.5)%2),x2+4,by+4);
  if(tailLabel)txo(tailLabel, x2+hourSpace, by + 6, CREAM, INK);
  { // poderes activos: una ficha por cada uno, con su ícono y lo que le queda
    const ch = []; if (suit) ch.push(['armor', '']); if (djUses > 0) ch.push(['wings', '×' + djUses]); if (fireShots > 0) ch.push(['fire0', '×' + fireShots]);
    if (save.invicto) ch.push(['star', words280('SIEMPRE', 'ALWAYS', 'SEMPRE')]); if (power > 0) ch.push(['star', ce(power) + 'S']); if (bless > 0) ch.push(['armor', ce(bless) + 'S']);
    ch.forEach(([ic, tx], i) => { const yy = y + 24 + i * 13, sp2 = miniSpr(ic), ww = 15 + (tx ? tw(tx) + 4 : 0); R(3, yy, ww, 12, '#1a1030b0'); R(3, yy, ww, 1, '#ffffff30'); g.drawImage(sp2, 10 - fl(sp2.width / 2), yy + fl((13 - sp2.height) / 2)); if (tx) txo(tx, 18, yy + 4, CREAM, INK); });
    if (plv('pw-magnet')) g.drawImage(miniSpr('magnet'), 18 + tw(String(money)), y + 10);
  }
  routeHUD(y);
  if (boss) bossHUD(y);
  if ((guiaOn || introT > 0) && !demo && !boss && state !== 'pause') drawIntro(y); // en pausa la taparía a medias el cartel de la pausa
  if (guiaOn && !demo) return; // el nombre de la ciudad y los avisos, recién al arrancar
  const lmH = landmarkBanner(y + 31);
  if (noteT > 0 && notice) { const yy = y + (boss ? 48 : 33) + lmH; txo(notice, W / 2, yy, CREAM, INK, 1, .5); }
  if (banner > 0) {
    const a = banner > 2.2 ? (2.6 - banner) / .4 : banner < .4 ? banner / .4 : 1, yy = fl(GY * .2) - rd((1 - a) * 30), sc = tw(bannerTxt[0]) * 3 < W - 16 ? 3 : 2;
    g.globalAlpha = clamp(a, 0, 1); const ww = max(tw(bannerTxt[0]) * sc + (cityFlags[z]?16:0), tw(bannerTxt[1])) + 22;
    R(W / 2 - ww / 2, yy - 5, ww, 9 + sc * 5 + 9, '#2b1838d0'); R(W / 2 - ww / 2, yy - 5, ww, 1, T.pal[6]); R(W / 2 - ww / 2, yy + 12 + sc * 5, ww, 1, T.pal[6]);
    tripFlag((W-tw(bannerTxt[0])*sc-16)/2,yy+sc*2-3); txt(bannerTxt[0], W / 2+(cityFlags[z]?8:0), yy, CREAM, sc, .5); txt('✦ ' + bannerTxt[1] + ' ✦', W / 2, yy + sc * 5 + 4, T.pal[6], 1, .5); g.globalAlpha = 1;
  }
}
// el gato del logo, asomado detrás del título en la portada
const logoCat = blink => cache('logoCat' + blink, () => S([54, 12], 31, () => {
  const c = '#ffeac8', o = '#f7a62f', sh = '#f3cf9f', pk = '#ff7fa0', r1 = '#e02848', r2 = '#a81838';
  for (const [y, a] of [[17, 1], [24, 4]]) { PG([[8, y + 6], [-3, y + 6 - a], [-10, y + 1], [-9, y - 2], [-2, y], [8, y + 1]], r1); PG([[8, y + 6], [-3, y + 6 - a], [-10, y + 1], [-4, y + 3], [8, y + 4]], r2); } // bufanda al viento
  PG([[4, 18], [8, 0], [11, 0], [24, 10], [20, 20]], o); PG([[30, 10], [43, 0], [46, 0], [50, 18], [34, 20]], c);
  PG([[9, 13], [11, 4], [18, 11]], pk); PG([[36, 11], [43, 4], [45, 13]], pk);
  EB(1, 7, 52, 38, (i, j) => i + j * 1.2 < 22 ? o : i < 3 ? sh : c);
  if (blink) { R(14, 20, 7, 1, INK); R(33, 20, 7, 1, INK); }
  else for (const x of [14, 33]) { R(x, 14, 7, 10, INK); R(x + 3, 15, 3, 3, '#fff'); P(x + 2, 20, '#fff'); }
  R(7, 23, 6, 3, pk); R(41, 23, 6, 3, pk); R(25, 22, 4, 1, INK); R(26, 23, 2, 1, INK); P(27, 24, INK); R(23, 25, 3, 1, INK); R(28, 25, 3, 1, INK); R(25, 26, 4, 4, INK); R(26, 27, 2, 3, pk);
}));
const logoPaw = () => cache('logoPaw', () => S(11, 9, () => { EB(0, 0, 11, 9, '#ffeac8'); R(1, 7, 9, 1, '#f3cf9f'); R(3, 5, 1, 3, INK); R(7, 5, 1, 3, INK); }));
function drawLogo() {
  const cover = state === 'cover', sc = min(cover && GY < 150 ? 3 : 6, clamp(fl(W / 62), 3, 6)), a = 'MICHI', b = 'RUN', wa = tw(a, sc), wb = tw(b, sc), tot = wa + sc * 3 + wb, x = fl((W - tot) / 2), bob = rd(sin(t * 2) * 1.5);
  let y = max(14, fl(GY * (state === 'cover' ? .16 : .1)));
  if (cover) y = max(y, 34 + (window.SAFE_TOP || 0)); // lugar para el gato
  // en pantallas angostas el título no entra entre los botones de arriba: va debajo de la barra
  const bar = document.getElementById('top'); if (bar && !bar.hidden) { const cr = C.getBoundingClientRect(), k = W / cr.width; let l = 0, r = 1e9, bt = 0; for (const e of bar.children) { const q = e.getBoundingClientRect(); if (!q.width) continue; bt = max(bt, q.bottom); if (q.left + q.width / 2 < cr.left + cr.width / 2) l = max(l, q.right); else r = min(r, q.left); } if (cr.left + (x - 3) / k < l + 4 || cr.left + (x + tot + 3) / k > r - 4) y = max(y, ce((bt - cr.top) * k) + 6); }
  if (cover) { const s = logoCat(t % 4 < .14 ? 1 : 0), up = rd(sin(t * 2 + .8)); g.drawImage(s, 0, 0, s.width, 31 - up, fl(W / 2) - s.ax, y - 31 + bob + up, s.width, 31 - up); } // se corta donde empiezan las letras
  txt(a, x + 2, y + sc + 1 + bob, '#2b1838a0', sc); txt(b, x + wa + sc * 3 + 2, y + sc + 1 + bob, '#2b1838a0', sc);
  txo(a, x, y + bob, CREAM, INK, sc, 0, 2); txo(b, x + wa + sc * 3, y + bob, GOLD, INK, sc, 0, 2);
  for (const [s2, xx, c2] of [[a, x, '#ffd9a8'], [b, x + wa + sc * 3, '#f0902a']]) { g.save(); g.beginPath(); g.rect(xx - 2, y + bob + sc * 3, 400, sc * 2); g.clip(); txt(s2, xx, y + bob, c2, sc); g.restore(); }
  if (cover) for (const dx of [-32, 21]) g.drawImage(logoPaw(), fl(W / 2) + dx, y - 7 + bob); // patas agarradas del título
  txo('✦ VUELTA AL MUNDO ✦', W / 2, y + sc * 5 + 7 + bob, '#ffdb83', INK, 1, .5);
}

// Reloj de viaje. elapsed sólo avanza con la partida en marcha.
function travelLight(){
 if(!sky.live)return;
 const time=elapsed/(gmode==='zen'?ZEN_TIME:1), phase=time%80;
 const ramp=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
 const band=(a,b,c,d)=>ramp((phase-a)/(b-a))*(1-ramp((phase-c)/(d-c)));
 sky.night=band(21,34,51,68);
 sky.dusk=band(9,21,23,34);
 sky.dawn=band(51,63,65,78);
 const slot=fl(time/20), u=time%20;
 if(slot!==sky.slot){
   sky.slot=slot;
   const dry=DRY.includes(z)||T.amb?.[0]==='snow';
   const kind=slot%4===0?'clear':slot%4===2?'fog':dry?'clear':SNOWY.includes(z)&&slot%4===3?'snow':slot%4===3&&gmode==='endless'?'storm':'rain';
   sky.rain=kind==='rain'||kind==='storm';sky.snow=kind==='snow';sky.kind=kind;
   drops=[];const rng=RNG(z*731+slot+33);
   for(let i=0;i<(sky.rain?60:sky.snow?44:0);i++)drops.push({x:rng()*W,y:rng()*H,p:rng()*6,v:sky.rain?190+rng()*80:17+rng()*19});
 }
 sky.amount=ramp(u/4)*ramp((20-u)/4);
 sky.bolt=sky.kind==='storm'?max(0,1-abs(u-10)*2):0;
}
/* Cielo de lluvia, igual para todas las ciudades: vela gris, techo de nubes con dos formas y una nube siempre delante del sol. */
const nublado = () => roofMode && RS().indoor ? 0 : T.amb?.[0] === 'rain' ? 1 : sky.rain ? (sky.live ? sky.amount : 1) : 0;
const FORMAS = [[84, 26, [[0, 12, 30, 14], [14, 4, 28, 20], [36, 0, 26, 22], [56, 7, 27, 18]]], [58, 20, [[0, 8, 24, 12], [14, 1, 24, 17], [32, 6, 25, 13]]]];
const nubeGris = (k, n) => cache('nubeGris' + k + '_' + n, () => { // n: 0 de día a 4 de noche
  const [w, h, bolas] = FORMAS[k], c = (d, o) => mix(d, o, n / 4), cl = c('#b4bfce', '#4a5478'), me = c('#97a4b8', '#363e60'), os = c('#7c8aa2', '#272e4c');
  return S(w, h, () => { for (const [x, y, a, b] of bolas) EB(x, y, a, b, cl); for (const [x, y, a, b] of bolas) EB(x + 1, y + 3, a - 2, b - 3, me); for (const [x, y, a, b] of bolas) EB(x + 3, y + fl(b * .62), a - 5, ce(b * .38), os); }, { ol: null });
});
function cieloGris(k) {
  const a = g.globalAlpha, n = sky.live ? rd(sky.night * 4) : sky.tint === '#99a1ea' || T.dark || lum(T.sky[0]) < .3 ? (T.sun && !T.sun[4] ? 2 : 4) : 0, y0 = rd(camY * .1);
  g.globalAlpha = a * k * .62; R(0, 0, W, H, mix('#a3afc0', '#2a3152', n / 4)); g.globalAlpha = a * k;
  const fila = (f, y, paso, v) => { const o = t * v + viewX() * .02 + f * 31, i0 = fl(o / paso); for (let i = i0 - 1; i * paso - o < W + 4; i++) { const s = nubeGris((i * 7 + f & 3) === 0 ? 1 : f, n); g.drawImage(s, rd(i * paso - o), y + y0 + (i * 5 + f * 3 & 7)); } };
  fila(1, rd(GY * .15), 71, 2.2); fila(0, rd(GY * .03), 62, 3.4); fila(0, -12, 54, 4.6);
  if (T.sun) { const x = T.sun[0] * W + sin(t * .25) * 4, y = (nocheN() > .5 ? clamp(T.sun[1], .2, .36) : T.sun[1]) * GY; for (const [k2, dx, dy] of [[1, 6, -8], [0, 0, 3]]) { const s = nubeGris(k2, n); g.drawImage(s, rd(x + dx - s.width / 2), rd(y + dy - s.height / 2)); } } // de noche la luna va más arriba
  if (sky.bolt) { g.globalAlpha = a * sky.bolt; const x = fl(.73 * W), y = rd(GY * .15) + 14; L(x, y, x - 11, y + 18, CREAM); L(x - 11, y + 18, x - 3, y + 16, CREAM); L(x - 3, y + 16, x - 16, y + 38, CREAM); } // el rayo sale de la base de las nubes
  g.globalAlpha = a;
}
function travelSky(){
 const alpha=g.globalAlpha;
 function veil(a,color){if(a>0){g.globalAlpha=alpha*a;R(0,0,W,H,color)}}
 veil(.48*sky.dusk,'#f47751');veil(.44*sky.dawn,'#ffb6aa');
 if(LUNA[z]){g.globalAlpha=alpha;cieloNoche()}else veil(.82*sky.night,'#141940');
 g.globalAlpha=alpha*sky.night;
 if(!LUNA[z])for(let i=1;i<=45;i++)R(i*83%W,fl((i*47)%(GY*.53)),i%6?1:2,1,CREAM);
 veil((sky.rain?.32:0)*sky.amount,'#344366');
 g.globalAlpha=alpha;
}
function cityStrip(cv,x,y){
 g.drawImage(cv,x,y);
 if(!sky.live||!sky.night||!cv.lamps)return;
 const a=g.globalAlpha;g.globalAlpha=a*sky.night;g.drawImage(cv.lamps,x,y);g.globalAlpha=a;
}
