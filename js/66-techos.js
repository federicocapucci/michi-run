'use strict';
/* ============ modo techos ============
   Segunda forma de la ciudad, optativa. Aparece un cartel con una flecha y una escalera de edificios cada vez más altos: quien la trepa
   llega a los techos, y quien sigue de largo continúa por la calle como siempre. Al llegar arriba, un poste pasa por delante de la pantalla: de un lado queda la ciudad de siempre y del otro aparece la de arriba.
   Ahí se corre por azoteas largas, vistas de cerca. El gato mide lo mismo; lo que crece es el mundo: cada edificio lleva varios segundos
   y tiene dos caminos. Por abajo, chimeneas, aires, vapor y tendederos. Por arriba, casetas de escalera, sogas de ropa por las que se camina
   (algunas cruzan de un edificio a otro), palomares, andamios, tanques de agua con pasarela, carteles y toldos que hacen rebotar.
   No se ve la calle ni los balcones. Caer cuesta un corazón, como cualquier pozo. Al final otro poste devuelve al gato a la calle. */
// Qué ciudades tienen techos. p = en qué parte de las visitas aparece el tramo (0,6 = 60%); secs = cuánto dura arriba; st = estilo (fachada, fondo, piezas y bichos propios).
// Nueva York es el estilo base; las demás ciudades están en 66-techos2.js y solo cambian lo que las hace distintas.
const ROOF_CITIES = { 3: { p: .6, secs: 26, st: 'ny', back: '#221c46', lit: '#ffd978' } };
const ROOF_ST = { ny: { fe: .5, esc: 1 } };
const RK = {}; // utilidades de dibujo que comparten los archivos de estilos
const RS = () => ROOF_ST[T.roofs && T.roofs.st] || ROOF_ST.ny;
const rhz = id => (RS().hz && RS().hz[id]) || id; // el obstáculo o bicho que le toca a esta ciudad
function roofCity(zz, cfg, st) { ROOF_CITIES[zz] = cfg; if (st) ROOF_ST[cfg.st] = st; if (TH[zz]) TH[zz].roofs = cfg; }
for (const k in ROOF_CITIES) if (TH[k]) TH[k].roofs = ROOF_CITIES[k];
const ROOF_LIFT = 46;
let roofClimb = 0, roofDrop = false; // subida pendiente por balcones (en px) y si se viene de una bajada grande
let roofRopeEnd = -1e9; // dónde termina la última soga tendida entre dos edificios
let roofDown = null; // bajada por la escalera: el gato entra a la puerta, la pantalla se oscurece y aparece en la calle
let roofCalm = 0; // hasta esta x la calle no pone peligros ni pozos
let roofMode = false, roofNext = 0, roofTrig = null, roofEnd = 0, roofExitX = null, roofH = 0, roofN = 0, roofLast = '', roofHigh = false, wipe = null, noCat = false;
let roofPas = null; // pasillo a un camino especial: mientras el gato pasa por delante, deslizar lo mete adentro
function roofReset() { roofPas = null; roofCalm = 0; roofDown = null; noCat = false; roofMode = false; roofNext = 0; roofTrig = null; roofExitX = null; wipe = null; }
// Se sortea una sola vez por visita a la ciudad: si no sale, no se vuelve a intentar hasta 2600 px más adelante (en un viaje normal, eso ya es otra ciudad; en Sin fin, la próxima vuelta).
function roofRoll() {
  if(!save.offered.includes(z))return true;
  if (rand() < T.roofs.p) return true; roofNext = genX + 2600; return false; }
const inTrench = x => terr.some(q => q.roof && x >= q.x0 && x < q.x1);

/* ---------- obstáculos y piezas de azotea ---------- */
hz('aireTecho', { f: () => [S(20, 13, (w, h) => { R(0, 1, 20, 11, '#b8bcc8'); R(0, 1, 20, 2, '#e4e8f0'); R(17, 3, 3, 9, '#8a8e9c'); EB(2, 3, 10, 9, '#5a5e70'); EB(4, 5, 6, 5, '#8a8e9c'); L(4, 5, 9, 9, '#3a3e50'); L(9, 5, 4, 9, '#3a3e50'); for (const y of [4, 7, 10]) R(14, y, 2, 1, '#5a5e70'); R(1, 12, 3, 1, '#5a5e70'); R(16, 12, 3, 1, '#5a5e70'); })], b: 'st', k: 0, s: 1 });
hz('chimenea', { f: () => [S(13, 14, (w, h) => { R(1, 4, 11, h - 4, '#8a4638'); R(1, 4, 2, h - 4, '#b56a4a'); R(10, 4, 2, h - 4, '#6a3428'); for (let y = 7; y < h; y += 4) R(1, y, 11, 1, '#6a3428'); for (let y = 5; y < h; y += 8) { P(5, y, '#6a3428'); P(8, y + 4, '#6a3428'); } R(0, 0, 13, 4, '#6f4a52'); R(0, 0, 13, 1, '#d9c9b0'); R(3, 1, 7, 2, '#2b2440'); })], b: 'st', k: 0, s: 0 });
// La ropa tendida nunca lastima: por las sogas se camina. Lo que hay que pasar deslizando es un cable pelado, con chispas y cartel de peligro.
hz('cablePelado', { f: () => [0, 1].map(k => S(38, 22, (w, h) => {
  R(1, 2, 3, h - 2, '#6a4028'); R(34, 2, 3, h - 2, '#6a4028'); R(1, 2, 1, h - 2, '#8a5a3c'); R(34, 2, 1, h - 2, '#8a5a3c'); R(0, 0, 5, 3, '#e4e8f0'); R(33, 0, 5, 3, '#e4e8f0'); R(0, 3, 5, 1, '#8a8e9c'); R(33, 3, 5, 1, '#8a8e9c');
  L(4, 3, 12, 8, '#2b2440', 2); L(12, 8, 19, 10, '#2b2440', 2); L(19, 10, 26, 8, '#2b2440', 2); L(26, 8, 34, 3, '#2b2440', 2);
  const sx = k ? 22 : 15; for (const [dx, dy, c] of [[0, 0, '#fff'], [-2, 2, '#ffe94d'], [2, 1, '#ffe94d'], [-1, 4, '#ff8a2a'], [3, 4, '#ffe94d'], [1, -2, '#ffe94d'], [-3, -1, '#fff'], [0, 6, '#ffe94d']]) P(sx + dx, 11 + dy, c);
  PG([[11, h - 1], [16, h - 10], [21, h - 1]], '#ffd24a'); R(15, h - 7, 2, 3, INK); P(15, h - 3, INK); P(16, h - 3, INK); // cartel de peligro
}, { ol: null })), b: 'hg', y: [0, 0], hb: [14, 8], by: 7, k: 0, s: 0, fps: 8 });
// Enemigos del aire. El dron pasa por arriba de la cabeza: solo molesta si saltás, y si lo pisás o lo pateás suelta monedas. El halcón baja en picada: hay que deslizar o patearlo.
hz('dronTecho', { f: () => [0, 1].map(k => S(19, 9, (w, h) => { R(2, 3, 15, 4, '#3a4662'); R(2, 3, 15, 1, '#6a7a9a'); R(7, 6, 5, 3, '#2b2440'); P(9, 7, '#ff5a5a'); for (const x of [1, 14]) { R(x + 1, 1, 2, 2, '#8a8e9c'); R(k ? x - 1 : x, 0, k ? 6 : 4, 1, '#c9c4d6'); } P(3, 5, '#8dfff6'); P(15, 5, '#8dfff6'); })), b: 'fl', v: 22, y: [15, 18], ry: 15, amp: 2, k: 'smash', s: 1, coins: 3, fps: 12 });
hz('halconTecho', { f: () => bird('halT', { L: 12, c: '#8a6a4a', wing: '#5a4030', headC: '#6a4a36', beak: 3, beakC: '#ffc83a', legC: '#ffc83a', tailC: '#4a3426' }).fly, b: 'sw', k: 'flee', s: 1 });
// Más enemigos que se mueven: el gato callejero avanza a los saltos, el vencejo pasa rasante (deslizar, saltar o patear), y además ratas y una pelota que rebota.
hz('gatoCallejero', { f: () => [0, 1].map(k => S(16, 11, (w, h) => { const c = '#4a4458', d = '#34304a';
  if (k) { EB(2, 2, 12, 6, c); EB(0, 0, 7, 6, c); PG([[1, 1], [1, -2 + 2], [3, 1]], c); PG([[5, 1], [6, 0], [6, 2]], c); R(3, 7, 2, 4, d); R(10, 6, 2, 5, d); L(13, 3, 15, 0, c, 2); P(2, 3, '#ffe94d'); P(4, 3, '#ffe94d'); }
  else { EB(3, 4, 12, 7, c); EB(0, 2, 8, 7, c); PG([[1, 3], [1, 0], [3, 2]], c); PG([[5, 2], [7, 0], [7, 3]], c); R(4, 9, 2, 2, d); R(11, 9, 2, 2, d); L(14, 7, 15, 3, c, 2); R(2, 5, 2, 1, '#ffe94d'); R(5, 5, 2, 1, '#ffe94d'); P(4, 7, '#f0a0b0'); } })), b: 'hp', noflip: true, v: 26, bh: 15, per: .85, k: 'flee', s: 1 });
hz('vencejo', { f: () => bird('ven', { L: 9, c: '#3a3458', wing: '#5a5478', headC: '#2b2440', beakC: '#f2a53a', legC: '#f0726a' }).fly, b: 'fl', v: 70, y: [7, 9], amp: 1, k: 'flee', s: 1, fps: 12 });
// Ventanas del edificio de al lado: cada tanto alguien sacude una alfombra (se pasa deslizando) o tira un baldazo (se pasa saltando). Avisan con un «!».
hz('alfombraVentana', { f: () => [0, 1, 2].map(k => S(22, 25, (w, h) => { if (!k) return; R(1, 0, 20, 2, '#f4c8a0'); R(3, 0, 3, 3, '#f4c8a0'); R(16, 0, 3, 3, '#f4c8a0'); const len = k === 1 ? 6 : h - 3; R(1, 2, 20, len, '#b8283a'); R(3, 4, 16, max(1, len - 4), '#e8455a'); if (k === 2) { for (let y = 7; y < h - 4; y += 6) { R(6, y, 10, 2, '#ffd24a'); P(10, y + 3, '#fff'); } for (let x = 1; x < 21; x += 3) R(x, h - 1, 1, 1, '#ffd24a'); for (const [x, y] of [[0, 14], [21, 9], [20, 20]]) P(x, y, '#fff4d8'); } }, { ol: null })), b: 'pp', per: 2.6, duty: .42, hbA: [18, 20], hbI: [0, 0], k: 0, s: 0 });
hz('baldazo', { f: () => [0, 1, 2].map(k => S(14, 32, (w, h) => { if (!k) return; R(4, 0, 7, 6, '#8a8e9c'); R(4, 0, 7, 1, '#c9c4d6'); R(3, 1, 1, 3, '#c9c4d6'); if (k === 1) { P(7, 7, '#8fd6ff'); P(8, 9, '#8fd6ff'); } else { R(5, 6, 5, h - 12, '#8fd6ffd0'); R(6, 6, 2, h - 12, '#d8f2ff'); EB(0, h - 9, 14, 9, '#8fd6ffd0'); EB(3, h - 7, 6, 4, '#d8f2ff'); P(1, h - 11, '#d8f2ff'); P(12, h - 12, '#d8f2ff'); } }, { ol: null })), b: 'pp', per: 2.9, duty: .34, hbA: [10, 13], hbI: [0, 0], k: 0, s: 0 });
// pared del edificio vecino, con su ventana abierta (de ahí salen la alfombra y el baldazo)
const mkMedianera = p => ({ pl: [], cv: S(60, 62, (w, h) => {
  const wc = p.wall || '#6f4a52', ln = p.line || '#5a3a44', cap = p.cap || '#d9c9b0', capS = p.capS || '#a89878', fr = p.frame || '#d9c9b0', sh = p.shut || '#3f7a5a', shD = p.shutD || '#2f5a44';
  R(0, 4, 60, h - 4, wc); if (p.plain) { for (let y = 12; y < h; y += 9) R(0, y, 60, 1, ln); } else { for (let y = 9; y < h; y += 5) R(0, y, 60, 1, ln); for (let y = 4, k = 0; y < h; y += 5, k++) for (let x = (k % 2) * 6; x < 60; x += 12) R(x, y, 1, 5, ln); }
  R(0, 4, 2, h - 4, p.hi || '#8a6068'); R(55, 4, 5, h - 4, p.sh || '#4a2e38');
  R(-1, 0, 62, 5, cap); R(-1, 4, 62, 1, capS); R(18, 12, 24, 22, fr); R(20, 14, 20, 18, '#1a1030'); R(20, 14, 20, 6, '#ffe9a8'); R(20, 20, 20, 12, '#ffd978'); R(16, 34, 28, 3, fr); R(16, 36, 28, 1, capS);
  R(12, 13, 6, 20, sh); R(42, 13, 6, 20, sh); for (let y = 15; y < 32; y += 3) { R(13, y, 4, 1, shD); R(43, y, 4, 1, shD); } R(50, 6, 2, h - 6, '#8a8e9c');
}) });
// toldo de terraza: hace rebotar bien alto
const mkToldo = (c, c2) => ({ pl: [[1, 37, 14, 'b']], cv: S(38, 16, (w, h) => {
  for (const x of [2, 34]) R(x, 3, 2, h - 3, '#c9c4d6'); PG([[0, 1], [38, 1], [36, 6], [19, 8], [2, 6]], c2 || '#fff8f0'); for (let x = 1; x < 37; x += 8) PG([[x, 1], [x + 4, 1], [x + 4, 7 - abs(19 - x - 2) * .1], [x, 7 - abs(19 - x) * .1]], c); R(0, 0, 38, 2, '#fff');
  for (let x = 2; x < 36; x += 4) P(x, 7, c); R(8, h - 5, 22, 5, '#8a5a3c'); R(8, h - 5, 22, 1, '#b07a4a'); EB(12, h - 8, 5, 4, '#5aa85a'); EB(22, h - 8, 5, 4, '#3f8a4a');
}) });
// puerta de la escalera: por acá se baja a la calle
const mkSalida = p => ({ pl: [], cv: S(26, 28, (w,h) => {
  const wall=p.wall||'#ad6049',shade=p.line||'#743b41',trim=p.frame||'#ffdfa3',door=p.door||'#407e91';
  // Cornisa y marco de la salida.
  R(2,4,22,24,wall); R(21,5,3,23,shade);
  for(let y=9;y<27;y+=5){R(2,y,4,1,shade);R(20,y,3,1,shade)}
  R(0,2,26,3,p.cap||'#d9a277');R(2,1,22,1,trim);R(1,5,24,1,p.capS||shade);
  R(5,8,16,20,trim);R(6,9,14,18,'#000000');
  PG([[18,10],[22,12],[22,27],[18,26]],INK);R(18,11,3,15,door);R(18,11,1,15,lt(door,.28));P(20,19,GOLD);
  R(4,27,18,1,trim);
  // Señal de descenso sobre el dintel. Los escalones van de arriba a la izquierda hacia abajo a la derecha.
  R(5,0,16,10,INK);R(6,1,14,8,'#096054');
  for(let i=0;i<3;i++)R(7+3*i,3+2*i,3,5-2*i,'#ffffff');
  R(16,2,1,4,'#ffdf59');
  for(let i=0;i<3;i++)R(14+i,4+i,5-2*i,1,'#ffdf59');
}) });
RK.toldo = mkToldo; RK.salida = mkSalida;
const ROOF_PROPS = {
  medianera: () => mkMedianera({}),
  tanque: () => ({ pl: [[0, 42, 22], [6, 36, 47]], cv: S(42, 53, (w, h) => { // tanque de agua con pasarela y escalerita
    for (const x of [8, 32]) R(x, h - 22, 2, 22, '#5a546e'); L(9, h - 20, 32, h - 2, '#5a546e'); L(32, h - 20, 9, h - 2, '#5a546e');
    R(0, h - 24, 42, 3, '#6a6480'); R(0, h - 24, 42, 1, T.edge || CREAM); for (let x = 1; x < 42; x += 5) R(x, h - 30, 1, 6, '#5a546e'); R(0, h - 30, 42, 1, '#5a546e');
    R(7, 7, 28, h - 31, '#8a5a3c'); for (let x = 10; x < 35; x += 4) R(x, 7, 1, h - 31, '#6a4028'); R(7, 7, 3, h - 31, '#b07a4a'); for (const y of [11, 19, 26]) R(6, y, 30, 1, '#3a3442');
    PG([[5, 7], [21, 1], [37, 7]], '#4a4458'); PG([[5, 7], [21, 1], [21, 3], [11, 7]], '#6a6480'); R(6, 6, 30, 1, T.edge || CREAM); R(20, 0, 2, 2, '#c9c4d6');
    R(36, 8, 1, h - 31, '#c9c4d6'); R(40, 8, 1, h - 31, '#c9c4d6'); for (let y = 10; y < h - 24; y += 4) R(36, y, 5, 1, '#c9c4d6');
  }) }),
  palomar: () => ({ pl: [[1, 35, 27]], loft: 1, cv: S(36, 34, (w, h) => { // palomar: al acercarse, las palomas salen volando
    for (const x of [3, 31]) R(x, h - 10, 2, 10, '#6a4028'); R(2, h - 11, 32, 2, '#6a4028');
    R(2, 9, 32, h - 20, '#b07a4a'); R(2, 9, 32, 1, '#d09a6a'); for (let x = 7; x < 34; x += 6) R(x, 10, 1, h - 21, '#8a5a3c');
    for (const x of [6, 17, 28]) { EB(x - 2, 13, 7, 8, '#2b2440'); R(x - 2, 21, 7, 1, '#d09a6a'); } EB(15, 15, 5, 5, '#8f93ad'); P(18, 16, INK);
    PG([[0, 9], [18, 4], [36, 9]], '#8a4638'); R(0, 7, 36, 2, '#6f4a52'); R(1, 6, 34, 1, T.edge || CREAM);
    for (const x of [8, 24]) { EB(x, 1, 6, 5, '#8f93ad'); EB(x + 4, 0, 3, 3, '#5a7a8c'); P(x + 7, 1, '#f2a53a'); }
  }) }),
  andamio: () => ({ pl: [[3, 45, 22, 'c'], [1, 47, 45]], cv: S(48, 46, (w, h) => { // andamio: la tabla de abajo es floja
    for (const x of [2, 23, 44]) { R(x, 1, 2, h - 1, '#8a8e9c'); R(x, 1, 1, h - 1, '#c9c4d6'); } L(3, h - 2, 23, h - 22, '#6a6e7c'); L(24, h - 2, 44, h - 22, '#6a6e7c'); L(3, h - 24, 23, 2, '#6a6e7c'); L(44, h - 24, 24, 2, '#6a6e7c');
    R(0, 1, 48, 3, '#b8854a'); R(0, 1, 48, 1, T.edge || CREAM); R(0, 3, 48, 1, '#7a5230'); for (let x = 9; x < 44; x += 11) R(x, 2, 1, 2, '#7a5230');
    R(30, h - 8, 8, 8, '#3f8ae8'); R(30, h - 8, 8, 2, '#7ab4ff'); L(30, h - 8, 34, h - 13, '#c9c4d6'); L(38, h - 8, 34, h - 13, '#c9c4d6');
  }) }),
  toldo: () => mkToldo('#e8455a'),
  caseta: () => ({ pl: [[0, 34, 28]], cv: S(34, 28, (w, h) => { // salida de escalera
    R(0, 2, 34, h - 2, '#8a4638'); for (let y = 6; y < h; y += 4) R(0, y, 34, 1, '#6a3428'); R(30, 2, 4, h - 2, '#6a3428'); R(0, 0, 34, 3, '#d9c9b0'); R(0, 2, 34, 1, '#a89878');
    R(6, 9, 11, h - 9, '#3a4a6a'); R(7, 10, 9, h - 10, '#4a5a8a'); P(14, 19, '#ffd24a'); R(21, 8, 7, 6, '#2b2440'); R(22, 9, 5, 4, '#ffe9a8'); EB(9, 4, 5, 4, '#ffd978');
  }) }),
  cartel: () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { // cartel publicitario
    for (const x of [8, 48]) { R(x, 18, 2, h - 18, '#5a546e'); L(x - 4, h - 1, x, h - 9, '#5a546e'); L(x + 5, h - 1, x + 1, h - 9, '#5a546e'); }
    R(0, 0, 58, 20, '#2b2440'); R(1, 1, 56, 18, '#e8455a'); R(1, 1, 56, 2, '#ff8a9a'); EB(5, 4, 12, 12, '#ffd24a'); EB(8, 7, 2, 2, INK); EB(12, 7, 2, 2, INK); R(9, 11, 5, 1, INK); PG([[5, 6], [6, 2], [9, 5]], '#ffd24a'); PG([[17, 6], [16, 2], [13, 5]], '#ffd24a');
    txt('MIAU', 21, 5, '#fff'); txt('COLA', 21, 12, '#ffe94d'); for (const x of [4, 20, 36, 52]) { R(x, 0, 2, 1, '#ffe9a8'); }
  }) }),
  salida: () => mkSalida({}),
  claraboya: () => ({ pl: [], cv: S(30, 9, (w, h) => { PG([[0, h], [5, 1], [25, 1], [30, h]], '#5a6e96'); PG([[2, h - 1], [6, 2], [24, 2], [28, h - 1]], '#8fd6ff'); for (const x of [10, 15, 20]) R(x, 2, 1, h - 3, '#5a6e96'); R(7, 3, 2, 1, '#fff'); R(12, 4, 2, 1, '#fff'); R(0, h - 1, 30, 1, '#3a4662'); }) }),
  antena: () => ({ pl: [], cv: S(18, 30, (w, h) => { R(8, 4, 2, h - 4, '#8a8e9c'); R(2, 6, 14, 1, '#c9c4d6'); R(4, 10, 10, 1, '#c9c4d6'); R(6, 14, 6, 1, '#c9c4d6'); L(9, 4, 15, 0, '#c9c4d6'); L(9, 4, 3, 0, '#c9c4d6'); R(5, h - 3, 8, 3, '#5a546e'); P(9, 3, '#ff5a5a'); }) }),
  canos: () => ({ pl: [], cv: S(44, 9, (w, h) => { R(0, 3, 44, 4, '#8a8e9c'); R(0, 3, 44, 1, '#c9c4d6'); for (const x of [6, 22, 38]) { R(x, 2, 3, 6, '#6a6e7c'); R(x, 7, 3, 2, '#5a546e'); } R(40, 0, 4, 4, '#8a8e9c'); EB(39, 0, 6, 3, '#b8bcc8'); }) }),
  huerta: () => ({ pl: [], cv: S(30, 13, (w, h) => { /* cajón de madera con plantitas separadas: tomates y lechugas */ for (let i = 0; i < 4; i++) { const x = 1 + i * 7; if (i % 2) { EB(x, 2, 7, 6, '#4f9a4a'); EB(x + 1, 2, 4, 3, '#8fd06a'); } else { R(x + 3, 0, 1, 7, '#2f7a42'); R(x + 1, 1, 5, 2, '#4f9a4a'); R(x, 4, 7, 2, '#3f8a4a'); P(x + 1, 3, '#ff4f5a'); P(x + 5, 3, '#ff4f5a'); P(x + 3, 5, '#ff4f5a'); } } R(0, 7, 30, 6, '#a8703f'); R(0, 7, 30, 1, '#d9a066'); R(0, 10, 30, 1, '#7a4a2a'); for (const x of [0, 14, 28]) R(x, 7, 2, 6, '#c98d54'); }) })
};
const roofProp = k => { const m = (RS().pr && RS().pr[k]) || k; return cache('rprop' + m, () => { const r = ROOF_PROPS[m](); if (k !== 'salida' && !r.pl.length) r.cv = sinBorde(r.cv); /* adorno: no se pisa ni lastima */ return r; }); }; // cada ciudad puede cambiar una pieza por la suya, del mismo tamaño
// soga de ropa por la que se camina: de x0 a x1, a la altura top; los postes bajan hasta el techo de cada punta (ha y hb)
function putRope(x0, x1, top, ha, hb, coins) {
  const w = rd(x1 - x0), e = min(ha, hb), hh = top - e + 1, rng = RNG(seedN++ * 331 + 9), cs = ['#fff', '#ff8fab', '#7cc8ff', '#ffd23a', '#8fe0a0', '#ff9a5a', '#c8a0ff'];
  const cv = RS().rope ? RS().rope(w, hh, top, ha, hb, rng) : draw(w, hh, () => {
    R(0, 0, 2, top - ha + 1, '#8a8e9c'); R(w - 2, 0, 2, top - hb + 1, '#8a8e9c'); R(0, 0, 3, 2, '#c9c4d6'); R(w - 3, 0, 3, 2, '#c9c4d6');
    R(1, 0, w - 2, 1, T.edge || CREAM); R(1, 1, w - 2, 1, '#8a8478');
    for (let x = 8; x < w - 12; x += 9 + rng.i(0, 5)) { const c = rng.pick(cs), k = rng.i(0, 3);
      if (k === 0) { R(x, 2, 7, 6, c); R(x - 1, 2, 9, 2, c); R(x, 2, 7, 1, dk(c, .15)); } else if (k === 1) { R(x, 2, 6, 4, c); R(x, 6, 2, 6, c); R(x + 4, 6, 2, 6, c); } else if (k === 2) { R(x, 2, 8, 10, c); R(x, 2, 8, 1, dk(c, .15)); R(x + 6, 3, 2, 9, dk(c, .1)); } else { R(x, 2, 3, 6, c); R(x + 1, 7, 4, 2, c); }
      P(x + 1, 1, '#8a5a3c'); }
  });
  const pl = addPlat({ x0: x0 + 1, x1: x1 - 1, h: top, k: 'rope' }); pl.ok = true; lots.push({ x: x0, w, cv, pl: [pl], e, rprop: 1, flutter: !RS().rope });
  if (coins) for (let x = x0 + 14; x < x1 - 8; x += 15) addObj({ t: 'coin', x, h: top + 9 });
  return pl;
}
function putProp(k, x, h, coins) {
  const pr = roofProp(k), w = pr.cv.width, lot = { x: x - w / 2, w, cv: pr.cv, pl: [], e: h, rprop: 1 };
  if (!pr.pl.length && k !== 'salida' && k !== 'medianera') lot.backdrop = true; // adorno: además va apagado
  if (pr.loft) lot.loft = 1; if (pr.tree) lot.tree = 1;
  for (const [a, b, ph, fl2] of pr.pl) { const pl = addPlat({ x0: lot.x + 1 + a, x1: lot.x + 1 + b, h: h + ph, k: fl2 === 'c' ? 'plank' : 'prop', bounce: fl2 === 'b', crumble: fl2 === 'c' ? 1 : 0 }); pl.ok = true; lot.pl.push(pl); if (coins) { const n = min(4, fl((b - a - 6) / 11)); for (let i = 0; i < n; i++) addObj({ t: 'coin', x: (pl.x0 + pl.x1) / 2 + (i - (n - 1) / 2) * 11, h: pl.h + 9 }); } }
  lots.push(lot); return lot;
}

/* ---------- la subida: un cartel y una escalera de edificios. Es optativa: la calle sigue por abajo ---------- */
const roofSign = () => cache('roofSign2', () => S(22, 34, (w, h) => { // cartel con flecha hacia arriba
  R(10, 17, 2, h - 17, '#8a8aa0'); R(10, 17, 1, h - 17, '#c9c4d6'); R(7, h - 2, 8, 2, '#5a546e'); R(1, 0, 20, 18, '#ffd24a'); R(1, 0, 20, 2, '#fff0a0'); R(1, 16, 20, 2, '#d8a020'); PG([[11, 3], [18, 10], [13, 10], [13, 15], [9, 15], [9, 10], [4, 10]], INK);
}));
let roofTopH = 0, roofTopX = 0; // altura del último techo de la escalera y dónde termina: quien pasa por ahí a esa altura, sube; quien pasa por abajo, sigue por la calle
// Entrada por pasillo (caminos especiales): un hueco iluminado entre dos edificios, con su cartel. El tramo de calle queda sin obstáculos,
// así nadie desliza ahí por accidente. Quien desliza mientras pasa por delante, entra; quien no, sigue por la calle. No se frena la ciudad: sigue armándose.
// el cartel va en el idioma del lugar; los mundos secretos no tienen uno propio: [es, en, pt] sigue al del jugador. Las letras altas (chino, árabe…) piden un cartel más alto, que sube por encima de la cornisa
const pasGen = (label, a, b, acc) => () => { const letra = Array.isArray(label) ? words280(...label) : label, sube = max(0, th(letra) - 5, /[À-Ý]/.test(letra) ? 1 : 0); return draw(50, 52 + sube, () => { g.translate(0, sube);
  R(0, 6, 50, 46, a); R(0, 6, 3, 46, lt(a, .15)); R(46, 6, 4, 46, dk(a, .2)); for (let y = 14; y < 52; y += 8) R(0, y, 50, 1, dk(a, .12)); R(-1, 3, 52, 4, b); R(0, 6, 50, 1, dk(b, .3));
  PG([[9, 52], [9, 26], [13, 19], [20, 15], [30, 15], [37, 19], [41, 26], [41, 52]], '#1a1030'); PG([[12, 52], [12, 27], [16, 21], [21, 18], [29, 18], [34, 21], [38, 27], [38, 52]], '#3a2a50'); PG([[16, 52], [18, 34], [32, 34], [34, 52]], '#ffd978'); PG([[19, 52], [20, 40], [30, 40], [31, 52]], '#ffe9a8'); // el pasillo, con luz al fondo
  for (let i = 0; i < 3; i++) R(15 + i * 2, 49 - i * 3, 20 - i * 4, 1, '#b8862a'); R(7, 24, 2, 28, b); R(41, 24, 2, 28, b); R(24, 19, 2, 5, '#2b2440'); EB(22, 23, 6, 6, '#ffe9a8'); EB(20, 21, 10, 10, '#ffe9a830');
  const tw2 = tw(letra), y = 6 - sube, x = max(0, 24 - fl(tw2 / 2) - 3), w = min(50 - x, tw2 + 6); R(x, y, w, 9 + sube, acc); R(x, y, w, 1, lt(acc, .35)); R(x, 14, w, 1, dk(acc, .3)); txt(letra, x + fl((w - tw2) / 2), WD[letra] ? y + 2 + fl(sube / 2) : 8, '#fff');
}); };
const pasCartel = () => cache('rpas' + z + LANG, RS().pas || pasGen(['ATAJO', 'SHORTCUT', 'ATALHO'], '#8a7a9a', '#d9c9b0', '#e8455a'));
// arriba de la entrada, la tecla que hay que apretar y para qué: ↓ ENTRAR. Se hunde como en la guía, y queda dorada mientras deslizar te mete adentro
function pasBoton() {
  const cerca = !!roofPas && !roofDown && !wipe && dist >= roofPas.x0 - speedNow() * .12;
  document.body.classList.toggle('entra', cerca && state === 'run'); // en táctil también se enciende el botón Deslizar de verdad
  if (!roofPas || roofDown || wipe || zenWalk()) return;
  const l = lots.find(q => q.pas && q.x === roofPas.x0 + 16); if (!l) return;
  const s = words280('ENTRAR', 'ENTER', 'ENTRAR'), w = tw(s) + 23, cx = rd(l.x + l.w / 2 - (viewX() - CX)), x = cx - (w >> 1), y = GY + rd(camY) + EY(l.x + l.w / 2) - l.cv.height - 23, on = cerca || t % .8 < .32 ? 1 : 0; if (x > W + 4 || x + w < -4) return;
  R(x - 1, y - 1, w + 2, 18, cerca ? GOLD : INK); R(x, y, w, 16, '#1a1030'); PG([[cx - 5, y + 16], [cx + 5, y + 16], [cx, y + 21]], cerca ? GOLD : INK);
  R(x + 3, y + 3 + on, 11, 10 - on, '#8a5a3c'); R(x + 3, y + 3 + on, 11, 9, on ? GOLD : CREAM); txt('↓', x + 8.5, y + 5 + on, INK, 1, .5); txt(s, x + 18, y + 6, cerca ? GOLD : CREAM);
}
function addRoofPass() {
  const stl = RS(), sp = speedNow(), cv = pasCartel(), w = cv.width;
  genX += 8; const x = genX; lots.push({ x, w, cv, pl: [], roofSay: 1, pas: 1 }); genX += w + 8;
  roofPas = { x0: x - 16, x1: x + w + 16 };
  for (const o of objs) if ((o.t === 'hz' || o.t === 'drop') && !o.onPl && o.x > x - (o.d && (o.d.b === 'vh' || o.d.solid) ? 460 : 100)) { o.gone = true; if (o.pl) o.pl.dead = true; if (o.pl2) o.pl2.dead = true; } // tampoco vehículos que vengan llegando ni nada que pase volando
  objs = objs.filter(o => !o.gone || o.x < dist + W * .5);
  for (let i = 0; i < 4; i++) addObj({ t: 'coin', x: x + w / 2 + (i - 1.5) * 12, h: 5 }); // monedas a ras del piso: se juntan deslizando
  hzNext = max(hzNext, x + w + 16 + max(160, sp * 1.9)); vehNext = max(vehNext, x + w + 360); roofNext = genX + 2600; lastKind = 'b'; // lo que camina hacia el gato arranca lo bastante lejos como para no llegar al pasillo antes que él
}
function addRoofStairs() {
  if (T.roofs.entry === 'pasillo') return addRoofPass();
  const sign = roofSign(); lots.push({ x: genX + 4, w: sign.width, cv: sign, pl: [], roofSay: 1 }); genX += sign.width + 10;
  const tint = B => { if (T.tint) { const x = B.cv.getContext('2d'); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = T.tint[1]; x.fillStyle = T.tint[0]; x.fillRect(0, 0, B.cv.width, B.cv.height); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; } };
  let streetX = genX; const roofs = [];
  [1, 2, 3, 4, 5].forEach((nf, i) => {
    const st = pickW(T.bld), rng = RNG(seedN++ * 7919 + z * 131);
    const B = building({ ...st, roof: 'flat' }, T, rng, { fl: nf, bays: i === 4 ? 4 : 3, cap: 150 }); // techo plano en todas las ciudades: cada escalón sube lo mismo (28 px) y el primero queda a 30 de la calle
    tint(B); if (i === 3) streetX = genX;
    const lot = { x: genX, w: B.w, cv: B.cv, B, pl: [] };
    for (const q of B.plats.slice().sort((a, b) => a.h - b.h)) { const pl = addPlat({ x0: genX + q.x0, x1: genX + q.x1, h: q.h, k: q.k }); if (q.k === 'roof') { pl.ok = true; lot.roof = pl; } lot.pl.push(pl); }
    lots.push(lot);
    const rf = lot.roof, len = rf.x1 - rf.x0, nc = min(3, fl((len - 14) / 13)); roofs.push(rf);
    for (let j = 0; j < nc; j++) addObj({ t: 'coin', x: rf.x0 + len / 2 + (j - (nc - 1) / 2) * 13, h: rf.h + 9 });
    if (i === 4) { roofTrig = rf.x0 + 8; roofTopH = rf.h; roofTopX = rf.x1; } // al pisar el último techo empieza el cambio
    genX += B.w + (i < 4 ? 4 + fl(rand() * 4) : 0);
  });
  for (let i = 1; i < roofs.length; i++) coinArc((roofs[i - 1].x1 + roofs[i].x0) / 2, roofs[i].h + 17, 2, 9); // un par de monedas más en cada salto de la subida
  for (let i = 0; i < 7; i++) { // la ciudad sigue allá arriba: más edificios altos, pegados
    const st = pickW(T.bld), rng = RNG(seedN++ * 7919 + z * 131); const B = building(st, T, rng, { fl: 5 + (i % 3 === 1 ? 1 : 0), bays: rng.i(3, 4), cap: 150 });
    tint(B); genX += 3 + fl(rand() * 6); const lot = { x: genX, w: B.w, cv: B.cv, B, pl: [] };
    for (const q of B.plats) { const pl = addPlat({ x0: genX + q.x0, x1: genX + q.x1, h: q.h, k: q.k }); if (q.k === 'roof') pl.ok = true; lot.pl.push(pl); }
    lots.push(lot); genX += B.w;
  }
  // Por abajo la calle sigue como siempre. Frente a los tres primeros escalones queda libre (para tomar carrera, o por si alguien se cae); después vuelve lo de cualquier calle.
  populate(streetX, genX, { x: streetX, pl: [], B: null });
  roofNext = genX + 2600; genHold = true; lastKind = 'b'; // se espera a ver por dónde va el gato: si sube, lo que sigue lo arma el modo techos; si no, la ciudad continúa
}

/* ---------- la cortina: un poste pasa por delante; a su izquierda sigue la escena vieja y a su derecha ya está la nueva ---------- */
function startWipe(fn) {
  const og = g, c = cat; g = ctx; noCat = true; drawScene(0); noCat = false; g = og; // foto de la escena vieja, sin el gato
  const old = mk(W, H); old.getContext('2d').drawImage(C, 0, 0);
  wipe = { t: 0, dur: .62, old, sx: CX, sy: GY - c.y + rd(camY), sp: speedNow() };
  fn(); sfx('dive');
}
function roofTick(dt) {
  const c = cat;
  if (!wipe && !roofMode && roofTrig !== null) {
    if (dist >= roofTrig && c.y >= roofTopH - 1 && (c.gr || dist >= roofTrig + 46)) { roofTrig = null; startWipe(roofEnter); } // llegó arriba: cambia la escena
    else if (dist > roofTopX + 10 && c.y < roofTopH - 1) { roofTrig = null; genHold = false; } // pasó por abajo: la ciudad sigue por la calle
  }
  if (roofPas && !roofMode && !roofDown && !wipe) {
    if (dist > roofPas.x1 || !T.roofs) roofPas = null; // pasó de largo
    else if (dist >= roofPas.x0 && c.gr && !c.on && c.slide > 0) { roofPas = null; roofDown = { t: 0, swapped: false, step: 0, up: 1 }; noCat = true; sfx('door'); } // se metió
  }
  if (!wipe && !roofDown && roofMode && roofExitX !== null && dist >= roofExitX) { roofExitX = null; roofDown = { t: 0, swapped: false, step: 0 }; noCat = true; sfx('door'); }
  if (wipe) { wipe.t += dt; if (wipe.t >= wipe.dur) wipe = null; }
  if(roofMode){floatBoats(dt);chestTick()}
  if (roofMode) for (const l of lots) if (l.loft && !l.said && l.x - dist < 52) { // el palomar se alborota
    l.said = 1; sfx('flee'); frames(HZ.paloma); const fly = RS().loft ? frames(HZ[RS().loft]) : HZ.paloma.fly(); for (let i = 0; i < 5; i++) fx.push({ frames: fly, x: l.x + 6 + i * 6, h: l.e + 30, vx: speedNow() + 30 + rand() * 90, vy: 50 + rand() * 70, d: 1.6, g: -50 });
  }
}
// mientras baja, el juego espera: 0,3 s para oscurecer, pasos por la escalera, y 0,3 s para volver a ver
function roofStairs(dt) {
  const d = roofDown; if (!d) return false;
  d.t += dt;
  if (!d.swapped && d.t >= .3) { d.swapped = true; if (d.up) roofEnter(); else { winRoute(); roofLeave(); const pr = streetDoor(z); lots.push({ x: dist - fl(pr.cv.width/2), w: pr.cv.width, cv: pr.cv, pl: [], rprop: 1 }); } }
  if (d.swapped && d.step < 4 && d.t >= .34 + d.step * .1) { beep(520 - d.step * 70, .07, 420 - d.step * 70, .06, 'square'); d.step++; } // pasitos bajando
  if (d.t >= .78) noCat = false;
  if (d.t >= 1.05) { roofDown = null; sfx('door'); }
  return true;
}
function drawWipe() {
  pasBoton();
  if (roofDown) { const u = roofDown.t, a = u < .3 ? u / .3 : u < .75 ? 1 : max(0, 1 - (u - .75) / .3), o = g.globalAlpha; g.globalAlpha = a; R(0, 0, W, H, '#120a26');
    if(T.roofs)passage291(u,roofDown.up);
    g.globalAlpha = o; }
  if (!wipe) return;
  const pw = max(30, rd(W * .13)), u = wipe.t / wipe.dur, xl = rd(W + 6 - u * (W + pw + 60)), c = cat, pc = '#151033', hl = barrios[z]?.paint || '#463f8c', md = '#241e52';
  if (xl > 0) { // a la izquierda del poste la ciudad de antes sigue pasando
    g.save(); g.beginPath(); g.rect(0, 0, xl, H); g.clip(); g.drawImage(wipe.old, -rd(wipe.sp * wipe.t), 0);
    B(petSprite(wearNow(), 'run', fl(c.run / 7) % 6), wipe.sx, wipe.sy, false); g.restore();
  }
  R(xl + pw, 0, 7, H, '#00000038'); R(xl, 0, pw, H, pc); R(xl, 0, 3, H, hl); R(xl + 3, 0, 2, H, md); R(xl + pw - 5, 0, 5, H, '#0b0920');
  for (const y of [rd(H * .34), rd(H * .68)]) { R(xl - 2, y, pw + 4, 7, md); R(xl - 2, y, pw + 4, 1, hl); R(xl - 2, y + 6, pw + 4, 1, '#0b0920'); for (let x = xl + 3; x < xl + pw - 2; x += 8) P(x, y + 3, hl); }
  const center=xl+fl(pw/2),mid=rd(H*.5);
  R(xl+3,mid-14,pw-6,28,hl);R(xl+5,mid-12,pw-10,24,pc);
  for(let i=0;i<3;i++){
    const yy=mid+6-i*6;
    L(center-5,yy,center,yy-4,CREAM,2);L(center,yy-4,center+5,yy,CREAM,2);
  }
  const ay = rd(H * .13), aw = rd(pw * 1.5); // cruceta con aisladores y farol
  R(xl - aw, ay, pw + aw * 2, 8, pc); R(xl - aw, ay, pw + aw * 2, 1, hl); L(xl, ay + 30, xl - aw + 6, ay + 8, pc, 3); L(xl + pw, ay + 30, xl + pw + aw - 6, ay + 8, pc, 3);
  for (const x of [xl - aw + 4, xl - rd(aw / 2), xl + pw + rd(aw / 2) - 4, xl + pw + aw - 9]) { R(x, ay - 7, 5, 7, md); R(x - 1, ay - 5, 7, 2, hl); }
  const lx = xl - aw + 2; R(lx, ay + 8, 2, 8, pc); PG([[lx - 6, ay + 22], [lx + 1, ay + 15], [lx + 8, ay + 22]], md); EB(lx - 4, ay + 21, 11, 7, '#ffe9a8'); EB(lx - 10, ay + 17, 23, 17, '#ffe9a830');
}

/* ---------- entrar y salir ---------- */
function roofEnter() {
  const c = cat, cfg = T.roofs;
  for (const l of lots) if (l.lm && l.x > dist) lmDone = max(0, lmDone - 1); if (objs.some(o => o.k === 'souv' && o.x > dist)) souvPlaced = false; roofPas = null;
  lots = []; plats = []; objs = objs.filter(o => o.t === 'coin' && o.mag); terr = []; fires = [];
  routeClean=true; routeOpen=false; routeClock=0; cat.queue=0;
  lastRoofDeco="";roofDeck=[];riseDeck=[];lastRise=0;lastLayout="";
  if (!demo && gmode !== 'zen') stat('techos');
  roofMode = true; roofH = cfg.h0 ?? 14; roofN = 0; roofLast = ''; roofHigh = false; roofRopeEnd = -1e9; roofClimb = 0; roofDrop = false; genHold = false; genX = dist - CX - 40;
  roofEnd = dist + speedNow() * cfg.secs; roofExitX = null;
  if (gmode !== 'endless') portalX = max(portalX, roofEnd + speedNow() * 6 + 1000 + clearLen()); // la ciudad se alarga lo que dura el tramo de arriba: a la vuelta quedan calle, edificio emblemático y portal
  c.y = roofH; c.vy = 0; c.gr = true; c.on = null; c.drop = null; c.rescue = 0; c.fast = c.boom = c.superJ = false; c.slide = 0; camY = 0; inv = max(inv, .8);
  gen(); gen();
}
function roofLeave(noGen) {
  const c = cat, was = roofMode && !noGen;
  roofMode = false; roofExitX = null; roofTrig = null;
  lots = []; plats = []; objs = objs.filter(o => o.t === 'coin' && o.mag); terr = []; fires = [];
  genHold = false; genX = dist - CX - 40; lastKind = ''; roofNext = dist + 2600; roofCalm = dist + speedNow() * 3; hzNext = max(hzNext, roofCalm); // al volver a la calle, tres segundos sin peligros ni pozos
  if (was) { c.y = 0; c.vy = 0; c.gr = true; c.on = null; c.drop = null; c.rescue = 0; c.fast = c.boom = c.superJ = false; c.slide = 0; camY = 0; inv = max(inv, .8); gen(); gen(); }
}

/* ---------- el mundo de arriba: azoteas largas con sus obstáculos ---------- */
function addRoofBlock() {
  const sp = speedNow(), first = !roofN, last = genX >= roofEnd, h = roofH, st = T.bld[0], stl = RS(), rng = RNG(seedN++ * 6151 + z * 17), vx0 = genX;
  let climb = null;
  if (roofClimb) { // edificio bastante más alto: se sube por su frente, piso por piso
    // Los pisos miden 40 px y hay un nivel cada 20: a la altura de cada piso, un balcón frente a las ventanas; a mitad de piso, un toldo (o un descanso de la escalera de incendios).
    const D = roofClimb, hA = h - D, n = D / 20 - 1, pitch = 30 * ce(max(44, sp * .5) / 30), bw = pitch + 30, cw = 81 + n * pitch; roofClimb = 0; // pitch va en columnas de ventanas (30 px)
    terr.push({ x0: genX, x1: genX + cw, pit: 1, rgap: 1, z });
    addPlat({ x0: genX + 2, x1: genX + cw - 6, h: hA, k: 'ledge', noDrop: 1 }).ok = true; addPlat({ x0: genX, x1: genX + cw + 3, h, k: 'roof', noDrop: 1 }).ok = true;
    for (let j = 1; j <= n; j++) { const b = addPlat({ x0: genX + 35 + (j - 1) * pitch, x1: genX + 35 + (j - 1) * pitch + bw, h: hA + 20 * j, k: 'balc', noDrop: 1 }); b.ok = true; for (const u of [.4, .6]) addObj({ t: 'coin', x: b.x0 + bw * u, h: b.h + 9 }); if (j % 2 === 0 && rand() < .4) { const o = addHz(pick(stl.balc || ['paloma']), b.x0 + bw * .85, b.h, { still: 1 }); if (o) o.onPl = b; } } /* el bicho del balcón se queda en su lugar: antes caminaba y podía salirse del balcón */
    for (let x = genX + 10; x < genX + cw - 20; x += 16) addObj({ t: 'coin', x, h: h + 9 });
    climb = { D, n, pitch, bw, cw, fe: rand() < (RS().fe ?? .5) }; genX += cw;
  }
  let tag = null, lenS = null; if (!first && !last && stl.hs && stl.hs.len) { const q = stl.hs.len(roofN, sp); if (q) { lenS = rd(q.len ?? q); tag = q.tag ?? null; } } // tramos de largo propio (una góndola, una letra)
  const city=skyline294[T.roofs.st], urban=city&&!zenWalk()&&!demo;
  const excursion=(z===32||z===20)&&!zenWalk()&&!demo&&!last;
  const plan=excursion?excursionPlan(first,sp):urban&&!last?urbanPlan(city,first,sp):null;
  const len = plan ? plan.len : last ? rd(max(440, sp * 2.2 + W)) : first ? max(330 + CX, rd(CX + 40 + sp * 4.6)) : lenS ?? rd(max(250, sp * 3.4) + rand() * 250);
  const seg = { x0: genX, x1: genX + len, h, z, rb: { seed: seedN, wc: rng.pick(stl.walls || st.cols), trim: stl.trim || (Array.isArray(st.trim) ? st.trim[0] : st.trim) || '#d9c9b0', esc: rng.chance(.4), vx0, climb, tag } };
  terr.push(seg); roofN++;
  if (last) { const dx = seg.x0 + max(170, sp * 2.2); putProp('salida', dx, h, false); roofExitX = dx - 2; for (let x = seg.x0 + 40; x < dx - 34; x += 14) if (abs(x - (dx - 2 - CHEST_DX)) > 15) addObj({ t: 'coin', x, h: h + 9 }); genX += len; genHold = true; return; } /* el último edificio no tiene obstáculos: solo la puerta para bajar */
  if(excursion){
    excursionFill(seg,plan,sp);genX+=len;excursionGap(h,sp);return;
  }
  if (stl.stops && routeFeature(seg,first,sp)) {
    if(!zenWalk())roofPower(seg,h);
    if(zenWalk()){genX+=len;return;}
  }else if(zenWalk()){
    const deco=stl.deco||['antena','huerta','claraboya'];
    if(deco.length&&tag!=='g')for(let x=genX+48;x<genX+len-26;x+=89)putProp(pick(deco),x,h,false);
    genX+=len;return
  } else if (stl.bob && tag === "g") {
    for(let x=seg.x0+18;x<seg.x1-12;x+=15)addObj({t:"coin",x,h:h+9});
  } else if(plan&&plan.kind!=='classic')urbanFill(seg,plan,city,sp);
  else roofFill(seg,first,sp);
  genX+=len;
  if(urban){urbanGap(city,sp,h,climb);return}
  // el próximo edificio: casi igual, bastante más alto (se trepa por balcones) o bastante más bajo (se cae a su techo)
  const r = rand(); let nh; roofDrop = false;
  const hs = stl.hs || {}, hMin = hs.min ?? 0, hMax = hs.max ?? 124;
  if (hs.flat) nh = clamp(h + pick(hs.steps || [8, 12, -8, -12, 0]), hMin, hMax); // caminos a ras: solo desniveles chicos
  else if (h <= (hs.climbBelow ?? 46) && r < (hs.pClimb ?? .6) && genX < roofEnd) { roofClimb = pick(hs.climbs || (h > 30 ? [40, 80, 80] : [40, 80, 80, 120])); nh = h + roofClimb; } // más de la mitad de las veces que se puede, toca trepar
  else if (h >= (hs.dropAbove ?? 56) && r < .7) { nh = max(hMin, h - pick(hs.drops || [40, 56, 70, 90])); roofDrop = true; }
  else nh = clamp(h + (rand() < (h > hMax * .5 ? .3 : h < hMin + 8 ? .8 : .5) ? pick([8, 12, 12]) : pick([-10, -14, -20])), hMin, hMax);
  const gap = clamp(rd(sp * (.3 + rand() * (nh > h ? .03 : .09))), 24, 58); // el hueco: como mucho dos tercios de lo que alcanza un salto mantenido, y más corto si después hay que subir
  terr.push({ x0: genX, x1: genX + gap, pit: 1, rgap: 1, z });
  if (!roofClimb && !roofDrop && !(stl.hs && stl.hs.noGapRope) && rand() < .4 && nh - h <= 8) { putRope(genX - 58, genX + gap + 50, max(h, nh) + 26, h, nh, true); roofRopeEnd = genX + gap + 50; } // a veces una soga cruza de un edificio al otro: se puede pasar caminando
  else coinArc(genX + gap / 2, (roofClimb ? h : max(h, nh)) + 30, 3, 10);
  genX += gap; roofH = nh;
}
// hasta dónde se puede caer y a qué altura deja el globo, según los techos que haya cerca
function roofPitY() { let m = 1e9; for (const q of terr) if (q.rb && q.x1 > dist - 260 && (q.rb.vx0 ?? q.x0) < dist + 260) m = min(m, q.rb.climb ? q.h - q.rb.climb.D : q.h); return (m === 1e9 ? 0 : m) - 45; } // en un edificio que se trepa, el piso de referencia es la cornisa de abajo, no el techo
function roofRescueY() { let m = 0; for (const q of terr) if (q.rb && q.x1 > dist - 40 && (q.rb.vx0 ?? q.x0) < dist + 240) m = max(m, q.h); return m + 38; }
// Cada azotea alterna tramos «por abajo» (obstáculos del techo) y tramos «por arriba» (cosas a las que se sube).
// Lo de arriba casi siempre tiene algo abajo: quien sube lo esquiva y junta más monedas.
// Reglas para que nada sea imposible, a la velocidad que haya en ese momento:
//  · un grupo de obstáculos solo se arma si un salto mantenido lo pasa con un tercio de margen (si no, va uno solo);
//  · entre un peligro y el siguiente queda al menos un segundo de carrera;
//  · el arranque de cada edificio y su final quedan libres, para caer y para tomar carrera;
//  · al llegar a los techos hay un buen tramo sin nada que quite vida.
const roofAir = hh => { const v = JUMP_V * (T.jm || 1), G = GRAV * (T.g || 1), q = v * v - 2 * G * (hh + 3); return q > 0 ? 2 * sqrt(q) / G : 0; }; // segundos que un salto mantenido pasa por encima de esa altura
function roofFill(seg, first, sp) {
  const roofDropIn = roofDrop, h = seg.h, diff = min(1, stage / 6), end = seg.x1 - max(74, sp * .95) - (skyline294[T.roofs.st]?30:0); // el final queda libre para tomar carrera
  const stl = RS(), AH = (id, xx, hh2, e) => addHz(rhz(id), xx, hh2, e);
  const statics = stl.statics || ['chim', 'aire', 'vapor', 'cable', 'cajas', 'ventana'], enemies = stl.enemies || ['palomas', 'rata', 'gato', 'vencejo', 'basquet', 'halcon', 'dron'], high = stl.high || ['soga', 'toldo', 'tanque', 'palomar', 'andamio', 'cartel'], cajas = stl.cajas || ['caja', 'cono', 'bolsas'], deco = stl.deco || ['claraboya', 'antena', 'canos', 'huerta'];
  const fits = (span, hh) => span + 8 <= sp * roofAir(hh) * .66, rest = () => max(74, sp * (.88 - diff * .16)) + rand() * 30; // cuánto queda libre entre una cosa y la siguiente
  const lowHz = x => { const k = pick(['chim', 'aire', 'vapor']); AH(k === 'chim' ? 'chimenea' : k === 'aire' ? 'aireTecho' : 'vapor', x, h); };
  const enemy = (k, x) => { // devuelve cuánto lugar ocupa
    if ((k === 'vencejo' || k === 'dron' || k === 'halcon') && end - x < sp * 2.6) k = pick(['rata', 'gato', 'palomas']); // nada que venga volando cerca del final del edificio: ahí hay que estar atento al salto
    if(skyline294[T.roofs.st] && seg.x1-x < sp*1.7+18){
      AH('paloma',x,h,{still:1});return 20;
    }
    if (k === 'palomas') { const n = fits(12 + 8, 8) ? 2 : 1; for (let i = 0; i < n; i++) AH('paloma', x + 34 + i * 12, h); return 34 + n * 12; }
    if (k === 'rata') { AH('rata', x + sp * .9, h); return sp * .55; }
    if (k === 'gato') { AH('gatoCallejero', x + sp * .85, h); return sp * .55; }
    if (k === 'basquet') { AH('basquet', x + sp * .9, h); return sp * .55; }
    if (k === 'vencejo') { const vv = HZ[rhz('vencejo')].v, meet = (W - CX) / (sp + vv) * vv; AH('vencejo', x + 30 + meet, 0, { base: h + 7 + rand() * 2 }); for (let i = 0; i < 3; i++) addObj({ t: 'coin', x: x + 16 + i * 12, h: h + 3 }); return 56; }
    if (k === 'dron') { const dd = HZ[rhz('dronTecho')], meet = (W - CX) / (sp + dd.v) * dd.v; AH('dronTecho', x + 40 + meet, 0, { base: h + (dd.ry ?? 15) + rand() * 3 }); for (let i = 0; i < 5; i++) addObj({ t: 'coin', x: x + 10 + i * 13, h: h + 9 }); return 84; }
    AH('halconTecho', x + sp * 1.5, 0, { b0: h }); for (let i = 0; i < 4; i++) addObj({ t: 'coin', x: x + 20 + i * 13, h: h + 9 }); return sp * 1.5;
  };
  let x = max(seg.x0 + max(66, sp * 1.25) + (roofDropIn ? sp * .45 : 0), roofRopeEnd + sp * 1.1), calm = first ? seg.x0 + CX + 40 + sp * 2.8 : 0; // calm: hasta ahí, nada que lastime
  if (first) { for (let i = 0; i < 5; i++) addObj({ t: 'coin', x: seg.x0 + CX + 70 + i * 13, h: h + 9 }); x = seg.x0 + CX + 150; }
  let lastCat = '', fresh = true;
  while (x < end) {
    const room = end - x, safe = x < calm, r = rand(), pH = stl.pHigh ?? .24; let k, cat2; // pHigh: qué tan seguido aparece algo a lo que subirse
    if (safe) { if (room > 150) { cat2 = 'high'; do k = pick(['soga', 'tanque', 'palomar', 'andamio']); while (k === roofLast); } else { for (let i = 0; i < 4; i++) addObj({ t: 'coin', x: x + i * 13, h: h + 9 }); x += 80; continue; } }
    else if (r < pH && room > 150 && lastCat !== 'high') { cat2 = 'high'; do k = pick(high); while (k === roofLast); }
    else if (r < pH + .36) { cat2 = 'static'; do k = pick(statics); while (k === roofLast); }
    else if (r < .94) { cat2 = 'enemy'; do k = pick(fresh && seg.rb.climb ? ['palomas', 'rata', 'gato', 'basquet'] : enemies); while (k === roofLast); } // recién trepado, nada que venga volando de frente
    else { cat2 = 'calm'; k = 'soguita'; }
    roofLast = k; lastCat = cat2; if (cat2 !== 'enemy') fresh = false;
    if (cat2 === 'enemy') { x += enemy(k, x); fresh = false; }
    else if (k === 'soga') { // caseta de escalera y, desde su techo, una soga larga
      const len = clamp(room - 90, 80, 96 + fl(rand() * 60)); putProp('caseta', x + 17, h, false); putRope(x + 30, x + 30 + len, h + 27, h, h, true);
      if (!safe) lowHz(x + 30 + len * .45); x += 30 + len; // el peligro va bajo la soga, lejos de donde se baja
    } else if (k === 'toldo') { // rebote: las monedas siguen el vuelo y el tanque espera la caída
      putProp('toldo', x + 19, h, false); for (const tt of [.22, .38, .54, .7]) addObj({ t: 'coin', x: x + 19 + sp * tt, h: h + 22 + 430 * tt - 440 * tt * tt });
      if (room > 230) { putProp('tanque', x + 19 + sp * .86, h, true); x += sp * .86 + 42; } else x += 19 + sp * .98;
    } else if (k === 'tanque') { putProp('tanque', x + 21, h, true); x += 44; }
    else if (k === 'palomar') { putProp('palomar', x + 18, h, true); if (room > 190 && rand() < .7) { putRope(x + 34, x + 34 + 70, h + 26, h, h, true); if (!safe) lowHz(x + 66); x += 104; } else x += 38; }
    else if (k === 'andamio') { putProp('andamio', x + 24, h, true); addObj({ t: 'coin', x: x + 14, h: h + 9 }); addObj({ t: 'coin', x: x + 34, h: h + 9 }); x += 50; }
    else if (k === 'cartel') { putProp('cartel', x + 29, h, true); AH('vapor', x + 29, h); x += 60; }
    else if (k === 'cable') { if (26 + 6 <= sp * .62 * .8) { AH('cablePelado', x + 19, 0, { base: h }); for (let i = -1; i <= 1; i++) addObj({ t: 'coin', x: x + 19 + i * 10, h: h + 3 }); x += 38; } else { AH('aireTecho', x, h); x += 18; } } // cable pelado: se pasa deslizando
    else if (k === 'soguita') { const len = 46 + fl(rand() * 22); if (room > len + sp * .4) { putRope(x, x + len, h + 21, h, h, true); x += len; } else { for (let i = 0; i < 3; i++) addObj({ t: 'coin', x: x + i * 13, h: h + 9 }); x += 30; } } // soga corta: no lastima, se le puede saltar encima
    else if (k === 'ventana') { // pared del vecino: alfombra (deslizar) o baldazo (saltar)
      putProp('medianera', x + 30, h, false); if (rand() < .5) AH('alfombraVentana', x + 30, h + 7); else { AH('baldazo', x + 30, h); coinArc(x + 30, h + 34, 3, 11); } x += 60; }
    else if (k === 'vapor') { AH('vapor', x, h); coinArc(x, h + 40, 3, 11); x += 10; }
    else if (k === 'chim') { AH('chimenea', x, h); coinArc(x + 2, h + 34, 3, 11); if (rand() < .3 + diff * .3 && room > 130 && fits(26 + 9, 11)) { AH('chimenea', x + 26, h); x += 26; } x += 10; }
    else if (k === 'aire') { AH('aireTecho', x, h); coinArc(x, h + 32, 3, 11); if (rand() < .4 && fits(20 + 16, 10)) { AH('aireTecho', x + 20, h); x += 20; } x += 14; }
    else if (k === 'cajas') { AH(pick(cajas), x, h); if (rand() < .5 && fits(15 + 12, 11)) { AH(pick(cajas.slice(0, 2)), x + 15, h); x += 15; } x += 10; }
    // combinación: después de un obstáculo quieto, a veces viene un bicho enseguida (cada vez más seguido con las etapas)
    if (cat2 === 'static' && !safe && k !== 'ventana' && k !== 'cable' && rand() < .22 + diff * .38 && end - x > sp * 1.6) { x += max(58, sp * .62); x += enemy(pick(['palomas', 'rata', 'gato']), x); lastCat = 'enemy'; }
    const gap = rest();
    if (rand() < (stl.pDeco ?? .4) && x + gap * .5 < end - 30 && (cat2 === 'static' || (stl.pDeco && cat2 !== 'high'))) putProp(pick(deco), x + gap * .5, h, false); // adornos
    x += gap;
  }
  roofPower(seg, h);
}
// mejoras en los techos: las mismas que en la calle (las compradas, y la estrella siempre), sobre algo a lo que haya que subir si lo hay
function roofPower(seg, h) {
  if (seg.x1 <= pickNext) return;
  const ow = id => save.owned.includes(id), pool = [], sp = speedNow();
  if (ow('pw-life')) pool.push(['melon', 4]); if (ow('pw-shield')) pool.push(['armor', 3]);
  if (ow('jump2') && !djUses && !objs.some(o => o.k === 'wings')) pool.push(['wings', 1.8]);
  if (ow('pw-fire') && !fireShots && !objs.some(o => o.k === 'fire')) pool.push(['fire', 1.1]);
  pool.push(['star', pool.length ? 1.5 : 1]);
  let tot = 0; for (const q of pool) tot += q[1]; let r = rand() * tot, k = 'star'; for (const q of pool) { r -= q[1]; if (r <= 0) { k = q[0]; break; } }
  const cand = plats.filter(q => q.ok && !q.crumble && !q.bounce && (q.k === 'prop' || q.k === 'rope') && q.x0 >= seg.x0 && q.x1 <= seg.x1 && q.x1 - q.x0 > 16), q = cand.length ? pick(cand) : null;
  const rain = plv('pw-rain'), x = q ? (q.x0 + q.x1) / 2 : seg.x0 + 34, y = q ? q.h + 18 : h + 28, pair = rain >= 2 && rand() < .25;
  objs = objs.filter(o => !(o.t === 'coin' && abs(o.x - x) < 12 && abs(o.h - y) < 14)); // sin monedas encimadas
  addObj({ t: 'item', k, x: pair ? x - 9 : x, h: y });
  if (pair) { const other = pool.filter(v => v[0] !== k); addObj({ t: 'item', k: other.length ? pick(other)[0] : k, x: x + 9, h: y }); }
  pickNext = seg.x1 + sp * (pool.length > 1 ? 8 + rand() * 5 : 16 + rand() * 8) * (rain ? .6 : 1) * (1 - mod('items'));
}

/* ---------- dibujo de las azoteas: el edificio visto de cerca ---------- */
// Cada estilo puede traer su pared (wall), su remate (crown, que devuelve dónde arranca la primera fila de ventanas), su ventana (win) y sus extras.
// Las ventanas van en columnas cada 30 px y ocupan de y-4 a y+25, así los balcones de las subidas caen siempre en una línea de piso.
function roofWallNY(c) { const { w, hh, wc } = c;
  R(0, 10, w, hh - 10, wc); for (let y = 16; y < hh; y += 6) R(0, y, w, 1, dk(wc, .1)); for (let y = 10, k = 0; y < hh; y += 6, k++) for (let x = (k % 2) * 7; x < w; x += 14) R(x, y, 1, 6, dk(wc, .1));
  R(0, 10, 3, hh, lt(wc, .12)); R(w - 4, 10, 4, hh, dk(wc, .22)); }
function roofCrownNY(c) { const { w, tr, ed } = c; // cornisa y borde de la azotea (por arriba corre el gato)
  R(0, 0, w, 3, ed); R(0, 3, w, 2, dk(tr, .25)); R(-1, 5, w + 2, 5, tr); R(0, 9, w, 1, dk(tr, .3)); for (let x = 3; x < w - 3; x += 7) R(x, 6, 3, 3, dk(tr, .16)); R(0, 10, w, 2, '#00000030'); return 24; }
function roofWinNY(c, x, y) { const { rng, tr } = c, lit = rng.chance(.4), gl = lit ? rng.pick(['#ffe9a8', '#ffd978', '#fff0c0']) : rng.pick(['#3a4a6a', '#2f3f5e', '#44547a']);
  R(x - 1, y - 3, 18, 3, tr); R(x - 1, y - 3, 18, 1, lt(tr, .3)); R(x, y, 16, 22, dk(tr, .1)); R(x + 1, y + 1, 14, 20, gl); R(x + 7, y + 1, 2, 20, dk(tr, .1)); R(x + 1, y + 10, 14, 1, dk(tr, .1));
  if (lit) { R(x + 1, y + 1, 14, 3, lt(gl, .5)); if (rng.chance(.4)) { R(x + 2, y + 13, 5, 8, dk(gl, .3)); EB(x + 2, y + 9, 5, 5, dk(gl, .3)); } } else { L(x + 3, y + 8, x + 6, y + 3, lt(gl, .3)); }
  R(x - 2, y + 22, 20, 2, tr); R(x - 2, y + 24, 20, 1, '#00000035');
  if (rng.chance(.16)) { R(x + 2, y + 15, 12, 7, '#b8bcc8'); R(x + 2, y + 15, 12, 1, '#e4e8f0'); for (let q = x + 4; q < x + 13; q += 2) R(q, y + 17, 1, 4, '#8a8e9c'); }
  else if (rng.chance(.14)) { R(x - 1, y + 20, 18, 4, '#8a5a3c'); for (let q = x; q < x + 16; q += 4) EB(q, y + 16, 5, 5, q % 8 ? '#3f8a4a' : '#5aa85a'); } }
function roofCanvas(seg) {
  const stl0 = RS(), w = rd(seg.x1 - (seg.rb.vx0 ?? seg.x0)), hh = stl0.hh ? stl0.hh(seg) : max(190, H - GY + 70) + seg.h, rb = seg.rb, rng = RNG(rb.seed * 911 + 5), wc = rb.wc, tr = rb.trim, stl = RS();
  const cv = stl.canvas ? draw(w, hh, () => stl.canvas({ w, hh, wc, tr, rng, rb, h: seg.h, ed: T.edge || CREAM })) : draw(w, hh, () => {
    const pitch = 30, n = rb.climb ? max(1, fl((w - 36) / pitch) + 1) : max(1, fl((w - 14) / pitch)), x0 = rb.climb ? 12 : fl((w - n * pitch) / 2) + 7, fh = rb.climb ? 40 : 38;
    const c = { w, hh, wc, tr, rng, rb, climb: rb.climb, ed: T.edge || CREAM, pitch, n, x0, fh, h: seg.h }; c.wb = stl.wb ? stl.wb(c) : hh - 10;
    (stl.wall || roofWallNY)(c);
    const y0 = rb.climb ? ((stl.crown || roofCrownNY)(c), 14) : (stl.crown || roofCrownNY)(c); c.y0 = y0;
    const win = stl.win || roofWinNY;
    for (let row = 0, y = y0; y < c.wb; row++, y += fh) for (let i = 0; i < n; i++) win(c, x0 + i * pitch, y, row, i);
    if (rb.climb) { // zona de subida: cornisa del piso donde se cae, niveles cada medio piso y el pilar donde termina
      const { D, n, pitch: cp, bw, cw, fe } = rb.climb, ed = c.ed, lv = stl.lv || {}, ir = lv.ir || '#2b2440', a1 = lv.aw || '#e8455a', a2 = lv.aw2 || '#fff8f0';
      R(cw - 6, 10, 6, D + 6, dk(wc, .34)); R(cw - 6, 10, 1, D + 6, lt(wc, .12)); R(cw - 7, D + 7, 8, 3, dk(tr, .2));
      for (let k = 1; 40 * k < hh - 20; k++) if (40 * k !== D) { R(0, 40 * k, w, 1, dk(wc, .16)); } // línea de cada piso
      R(0, D, cw - 6, 2, ed); R(0, D + 2, cw - 6, 2, dk(tr, .25)); R(0, D + 4, cw - 6, 3, tr); R(0, D + 7, cw - 6, 1, '#00000035'); for (let x = 3; x < cw - 10; x += 7) R(x, D + 5, 3, 1, dk(tr, .16));
      for (let j = 1; j <= n; j++) { const xa = 35 + (j - 1) * cp, y = D - 20 * j, piso = j % 2 === 0;
        if (fe) { // escalera de incendios: rejas de hierro; en cada piso, descanso con baranda; a mitad de piso, descanso chico; escaleritas entre uno y otro
          const lx = xa + 5; R(lx, y + 3, 1, 17, ir); R(lx + 6, y + 3, 1, 17, ir); for (let q = y + 5; q < y + 20; q += 3) R(lx, q, 7, 1, ir);
          if (piso) { for (let q = xa; q <= xa + bw; q += 4) R(q, y - 9, 1, 9, ir); R(xa, y - 10, bw + 1, 1, ir); R(xa, y - 5, bw + 1, 1, ir); }
          else { R(xa, y - 6, 1, 6, ir); R(xa + bw, y - 6, 1, 6, ir); R(xa, y - 7, bw + 1, 1, ir); }
          R(xa, y, bw + 1, 1, ed); R(xa, y + 1, bw + 1, 2, ir); for (let q = xa + 1; q < xa + bw; q += 2) P(q, y + 3, ir);
          if (j === n) { const ux = xa + bw - 12; R(ux, y - 20, 1, 20, ir); R(ux + 6, y - 20, 1, 20, ir); for (let q = y - 18; q < y; q += 3) R(ux, q, 7, 1, ir); } // el último tramo, hasta el techo
        } else if (piso) { // balcón frente a las ventanas de ese piso
          if (lv.panel) { R(xa, y - 8, bw, 8, lv.panel); R(xa, y - 9, bw, 1, lt(lv.panel, .35)); for (let q = xa; q < xa + bw; q += 10) R(q, y - 8, 1, 8, dk(lv.panel, .3)); } // baranda ciega
          else { for (let q = xa + 1; q < xa + bw; q += 4) R(q, y - 8, 1, 8, ir); R(xa, y - 9, bw, 1, ir); if (lv.curl) for (let q = xa + 3; q < xa + bw - 3; q += 8) { P(q, y - 5, ir); P(q + 2, y - 4, ir); P(q + 4, y - 5, ir); } }
          R(xa, y, bw, 2, ed); R(xa, y + 2, bw, 2, dk(tr, .3)); for (const q of [xa + 3, xa + rd(bw / 2) - 1, xa + bw - 5]) R(q, y + 4, 2, 3, dk(tr, .3));
          for (let q = xa + 8; q < xa + bw - 10; q += 22) { R(q, y - 4, 8, 4, '#8a5a3c'); EB(q - 1, y - 8, 6, 5, '#3f8a4a'); EB(q + 4, y - 9, 6, 6, '#5aa85a'); if (lv.flor) { P(q + 1, y - 8, lv.flor); P(q + 6, y - 9, lv.flor); P(q + 8, y - 7, lv.flor); } } // macetas
        } else { // toldo sobre las ventanas del piso de abajo
          for (let q = xa; q < xa + bw; q += 6) { R(q, y, 3, 7, a1); R(q + 3, y, 3, 7, a2); P(q + 1, y + 7, a1); } R(xa, y, bw, 1, ed); R(xa, y + 1, bw, 1, dk(a1, .25)); R(xa, y + 1, 1, 8, '#c9c4d6'); R(xa + bw - 1, y + 1, 1, 8, '#c9c4d6');
        }
      }
    }
    if (stl.esc && rb.esc && w > 150 && !rb.climb) { // escalera de incendios
      const ex = x0 + pitch * (1 + rng.i(0, max(0, n - 3))) - 6, ic = '#2b2440';
      for (let y = 46, k = 0; y < hh; y += 38, k++) { R(ex, y, 40, 2, ic); R(ex, y - 9, 40, 1, ic); for (let q = ex; q <= ex + 40; q += 5) R(q, y - 9, 1, 9, ic); if (k % 2) L(ex + 4, y + 2, ex + 36, y + 30, ic); else L(ex + 36, y + 2, ex + 4, y + 30, ic); }
    }
    if (stl.extra) stl.extra(c);
    if(skyline294[T.roofs.st]&&!rb.climb)roofFront294(c,seg.z);
  });
  if (T.tint) { const x = cv.getContext('2d'); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = T.tint[1]; x.fillStyle = T.tint[0]; x.fillRect(0, 0, cv.width, cv.height); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; }
  return cv;
}
// otras azoteas más lejos, en silueta: cada ciudad con lo suyo arriba (tanques, chimeneas, cúpulas, carteles)
const roofBack = () => cache('roofBack' + z, () => draw((RS().back && RS().back.cvW) || 384, (RS().back && RS().back.cvH) || 90, () => {
  const c = T.roofs.back, lits = [].concat(T.roofs.lit), rng = RNG(77 + z), stl = RS(), bk = stl.back || {}; let x = 0;
  if (bk.draw) return bk.draw(c, lits, rng);
  while (x < 354) { const w0 = (bk.w || 34) + rng.i(0, bk.dw || 40), w = 381 - x - w0 < 36 ? 381 - x : w0 /* la última llega hasta la punta */, h = (bk.h || 30) + rng.i(0, bk.dh || 50), top = 90 - h; R(x, top, w, h, c); R(x, top, w, 2, lt(c, .14));
    if (bk.top) bk.top(x, top, w, c, rng);
    else if (rng.chance(.5)) { const tx = x + 6 + rng.i(0, max(0, w - 22)); R(tx + 2, top - 8, 1, 8, c); R(tx + 9, top - 8, 1, 8, c); R(tx, top - 18, 12, 10, c); PG([[tx - 1, top - 18], [tx + 6, top - 23], [tx + 13, top - 18]], c); } else if (rng.chance(.5)) R(x + rng.i(4, w - 6), top - 12, 1, 12, c);
    for (let yy = top + 6; yy < 86; yy += 7) for (let xx = x + 4; xx < x + w - 4; xx += 6) if (rng.chance(bk.lit ?? .22)) R(xx, yy, 2, 3, lits.length > 1 ? rng.pick(lits) : lits[0]);
    x += w + rng.i(2, bk.gap ?? 10); }
}));
function drawRoofBack() {
  const bk=roofBack(), bo=RS().back || {}, bw=bk.width;
  const offset=fl(viewX()*(bo.par??.6)), left=-((offset%bw+bw)%bw);
  const by=GY+44-bk.height+rd(camY*(bo.vpar??.8));
  // En pantallas altas, prolongar el techo del interior en vez de mostrar el cielo.
  if(RS().indoor && by>0){
    R(0,0,W,by,'#e8dcc8');
    for(let x=left;x<W;x+=24)R(x,0,2,by,'#d8ccb8');
    R(0,by-5,W,5,'#c8a050');
  }
  for(let x=left;x<W;x+=bw){
    g.drawImage(bk,x,by);
    if(bo.motion)bo.motion(x,by);
  }
  R(0,by+bk.height,W,H,T.roofs.back);
}
function drawRoofs(camX, cy) {
  for (const s of terr) { if (!s.rb) continue; const v0 = s.rb.vx0 ?? s.x0, xa = rd(v0 - camX); if (xa > W || xa + (s.x1 - v0) < 0) continue; g.drawImage(s.rb.cv || (s.rb.cv = roofCanvas(s)), xa, GY - s.h + cy); }
  if (RS().over) RS().over(camX, cy); // lo que va por delante del piso: la vereda, los troncos
}
