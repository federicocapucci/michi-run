'use strict';
/* ============ Los Ángeles: dibujos del estudio de cine ============
   EST: el galpón por dentro (EST.pared) y su portón. SET.<id>: cada set de filmación, con y = 0 en el piso y hacia arriba en negativo.
   { w: ancho, n: nombre [es, en, pt], fondo(w): telón y decorado (se pinta una sola vez), piso(w, h), obst: obstáculos, pieza: a lo que se trepa, vivo(w, t): lo que se mueve }.
   Homenajes a géneros del cine con dibujos propios: nada de personajes, nombres ni logos registrados. El recorrido se arma en 99-estudio.js. */
const SET = {}, EST = {};
{
// Ayudas comunes de los sets. y = 0 es el piso; hacia arriba, negativo.
const LAC={madera:'#b8844e',maderaO:'#7a5230',maderaC:'#d8a86c',hierro:'#5a546e',hierroC:'#8a86a0',hierroO:'#352f48',luz:'#ffe9a8',cable:'#1c1626',tela:'#3a2f52',cinta:'#ffd23a',rojo:'#e8455a',crema:'#fff4dc'};
// bastidor: el telon se ve pintado sobre madera, con el canto y los puntales a la vista. Dibujar primero esto y encima la pintura.
const bastidor=(x,y,w,h,c)=>{R(x-2,y-2,w+4,h+2,LAC.madera);R(x-2,y-2,w+4,1,LAC.maderaC);R(x+w+1,y-1,1,h+1,LAC.maderaO);R(x,y,w,h,c)};
const puntal=(x,h,d=1)=>{L(x,0,x-d*h*.45,-h,LAC.maderaO,2);R(Math.min(x,x-d*6)-1,-2,10,2,LAC.maderaO);EB(x-3,-5,8,5,'#a8927a')};
// piso del estudio, igual para todos los sets, asi el paso de uno a otro no salta. y0 = desde donde se ve; nombre = lo que dice la cinta (solo si hay alto)
const pisoEstudio=(w,h,y0=0,nombre='',x0=0,x1=w)=>{
 const f=[0,4,11,22,38,60,88,124];
 f.forEach((y,i)=>{const n=min(h,f[i+1]||h)-max(y,y0),an=26+i*9,yy=max(y,y0);if(n<=0)return;R(x0,yy,x1-x0,n,i%2?'#483e5e':'#4e4465');if(y>=y0)R(x0,y,x1-x0,1,'#3b3250');for(let x=(i*31)%an;x<x1;x+=an)if(x>=x0)R(x,yy,1,n,'#3b3250');if(i>1&&n>8)for(let x=(i*47)%60+8;x<x1-14;x+=71)if(x>=x0)R(x,yy+n*.55|0,12+i,1,'#574c70')});
 if(!nombre||h<100)return;
 const c=x=>52+5*sin(x/w*4*PI),a=[];for(let x=0;x<=w;x+=5)a.push([x,c(x)]);TL(a.map(([x,y])=>[x,y+1]),'#1c1530',2);TL(a,'#3c5a80',2);TL(a,'#6488b0');for(const u of [.18,.5,.82]){const x=rd(w*u);R(x,c(x)-4,7,9,'#d8b848');R(x,c(x)-4,7,1,'#f0d878')}
 for(let q=0;q<2;q++){const x=rd(w*(q?.55:.08)),k='#b8aeb8';for(const [i,j] of [[0,72],[1,72],[0,100],[1,100]]){R(x+i*96,j,24,2,k);R(x+i*118,j===72?72:92,2,10,k)}txt(nombre,x+60,82,'#8f84a0',2,.5)}
 for(let i=0;i<9;i++){const x=rd(w*.38)+i*12,y=66+(i%2)*4;EB(x,y,4,3,'#6d6184');for(const q of [-1,1,3])R(x+q,y-2,1,1,'#6d6184')}
};
/* Interior del galpon (EST.pared) y el rincon entre sets (SET.pasillo).
   La pared son capas horneadas que se repiten, cada una con su paralaje; h = altura sobre el piso, Y(h) = pantalla. */
{
  const M0 = '#241c39', M1 = '#2f264a', M2 = '#1a1329', HI = '#463c62', HC = '#6a5f88', HO = '#2c2442', MA = '#6e4f42', MC = '#8c6850', MO = '#4a3438', LUZ = '#ffe2a0', NOCHE = '#120d1e';

  /* ---------- horneado ---------- */
  const horno = new Map();
  const lz = (k, w, h, f) => { let c = horno.get(k); if (!c) horno.set(k, c = draw(w, h, f)); return c; };
  // pose horneada: f dibuja con su origen en (ox, oy) del lienzo; se estampa con ese origen en (x, y). velo = cuanto se apaga hacia el color del muro
  const pose = (k, w, h, ox, oy, x, y, f, velo = '') => g.drawImage(lz(k, w, h, () => { g.save(); g.translate(ox, oy); f(); g.restore(); if (velo) { g.globalCompositeOperation = 'source-atop'; R(0, 0, w, h, M0 + velo); g.globalCompositeOperation = 'source-over'; } }), x - ox, y - oy);
  // capa que se repite cada P: lo que asoma por un borde vuelve a entrar por el otro. f puede ser una lista de pasadas (fondo opaco primero, objetos despues)
  const tiras = new Map();
  const capa = (id, P, par, GY, x0, W, f) => {
    let q = tiras.get(id);
    if (!q || q.GY !== GY) tiras.set(id, q = { GY, c: draw(P, GY, () => { for (const pasada of [].concat(f)) for (const d of [-P, 0, P]) { g.save(); g.translate(d, 0); pasada(P, h => GY - h); g.restore(); } }) });
    let x = -(((rd(x0 * par) % P) + P) % P); for (; x < W; x += P) g.drawImage(q.c, x, 0);
  };
  // donde cae en pantalla cada copia de algo que vive en una capa
  const copias = (P, par, x0, W, x, an, f) => { let s = x - rd(x0 * par); s = ((s + an) % P + P) % P - an; for (; s < W + an; s += P) f(s); };

  /* ---------- gente de fondo, sin contorno: x = centro, y = pies, d = hacia donde mira ---------- */
  const per = (x, y, o) => {
    const d = o.d || 1, sk = o.skin || '#e0ac88', top = o.top || '#5a6a9a', bot = o.bot || '#3c3a5c', F = (a, b, w, h, c) => R(d > 0 ? x + a : x - a - w + 1, y + b, w, h, c), st = o.paso || 0;
    if (o.sit) { F(-2, -7, 7, 3, bot); F(3, -5, 2, 5, bot); F(3, -1, 4, 1, '#241a30'); }
    else { F(-2 + st, -7, 2, 6, bot); F(1 - st, -7, 2, 6, bot); F(-2 + st, -1, 3, 1, '#241a30'); F(1 - st, -1, 3, 1, '#241a30'); }
    F(-3, -14, 7, 8, top); F(-3, -14, 1, 8, dk(top, .2));
    EB(x - 3, y - 21, 7, 7, sk); F(-3, -21, 7, 2, o.pelo || '#4a3040'); F(-3, -20, 2, 4, o.pelo || '#4a3040'); if (o.largo) F(-4, -20, 3, 8, o.pelo);
    F(1, -18, 1, 1, INK); F(3, -18, 1, 1, INK);
    if (o.gorra) { F(-3, -22, 7, 3, o.gorra); F(3, -20, 3, 1, dk(o.gorra, .25)); } if (o.vincha) { F(-1, -22, 2, 6, '#2a2238'); F(-1, -18, 2, 2, '#8a86a0'); }
    for (const [a, b] of o.manos || []) { L(x + d, y - 12, x + d * a, y + b, lt(top, .1), 2); F(a, b, 2, 2, sk); }
  };

  /* ---------- reflectores: cx = centro, y = cano del que cuelgan (11 px de alto) ---------- */
  const foco = (cx, y, k, c = LUZ) => {
    R(cx - 1, y, 2, 3, HC);
    if (k === 0) { R(cx - 5, y + 2, 1, 5, HC); R(cx + 4, y + 2, 1, 5, HC); R(cx - 4, y + 3, 8, 5, HI); R(cx - 4, y + 3, 8, 1, HC); R(cx - 4, y + 8, 8, 1, c); PG([[cx - 4, y + 8], [cx - 7, y + 12], [cx - 6, y + 12], [cx - 3, y + 8]], HC); PG([[cx + 3, y + 8], [cx + 6, y + 12], [cx + 7, y + 12], [cx + 4, y + 8]], HC); R(cx - 3, y + 9, 6, 1, '#fff6da'); }
    else if (k === 1) { EB(cx - 3, y + 2, 7, 5, HI); R(cx - 3, y + 4, 7, 6, HI); R(cx - 3, y + 4, 1, 6, HC); R(cx - 4, y + 9, 9, 1, HC); R(cx - 3, y + 10, 7, 2, c); }
    else { PG([[cx - 3, y + 2], [cx + 3, y + 2], [cx + 9, y + 9], [cx - 9, y + 9]], HI); L(cx - 3, y + 2, cx - 9, y + 8, HC); R(cx - 9, y + 9, 18, 2, '#fff0cc'); R(cx - 9, y + 11, 18, 1, c); }
  };
  const haz = (cx, y0, y1, a, b, dx, c) => { PG([[cx - a, y0], [cx + a, y0], [cx + dx + b, y1], [cx + dx - b, y1]], c); PG([[cx - a * .5, y0], [cx + a * .5, y0], [cx + dx + b * .5, y1], [cx + dx - b * .5, y1]], c); };
  const bolsa = (x, y) => { R(x - 1, y - 2, 3, 3, MC); EB(x - 4, y, 9, 5, MA); R(x - 4, y + 2, 9, 7, MA); EB(x - 5, y + 6, 11, 6, MA); R(x - 3, y + 2, 1, 7, MC); R(x - 4, y + 5, 9, 1, MO); };
  // viga en celosia
  const viga = (x, y, w, h, c, o) => { for (let i = 0; i < w; i += h) L(x + i, i / h % 2 ? y + 1 : y + h - 2, x + i + h, i / h % 2 ? y + h - 2 : y + 1, o); R(x, y, w, 2, c); R(x, y + h - 2, w, 2, c); R(x, y, w, 1, lt(c, .16)); };
  // bastidor visto de atras
  const espalda = (x, Y, w, h, s) => {
    R(x, Y(h), w, h, '#4c4056'); for (let i = 3; i < w; i += 5) R(x + i, Y(h), 1, h, '#463a50');
    R(x, Y(h), w, 2, MC); R(x, Y(h), 2, h, MC); R(x + w - 2, Y(h), 2, h, MA); R(x, Y(3), w, 3, MA); R(x, Y(h * .52), w, 2, MA); L(x + 2, Y(h * .5), x + w - 3, Y(4), MA, 2);
    if (s) { const n = tw(s, 1); R(x + w / 2 - n / 2 - 2, Y(h - 8), n + 3, 9, '#8d8290'); txt(s, x + w / 2, Y(h - 10), '#3a3048', 1, .5); }
  };
  const boton = (x, y, c) => R(x - 1, y - 1, 2, 2, c);

  /* ---------- capa 1: el muro acolchado con todo lo apoyado ---------- */
  const GAL = 86; // altura de la galeria de la pared
  const acolchado = (P, Y) => {
    for (let j = 0; Y(j) > 0; j += 16) { // acolchado
      const k = min(.6, max(0, (j - 90) / 300)), a = mix(M0, NOCHE, k), b = mix(M1, NOCHE, k), c = mix(M2, NOCHE, k);
      R(0, Y(j + 16), P, 16, a); for (let i = 0; i < P; i += 16) { R(i, Y(j + 16), 1, 16, c); R(i + 3, Y(j + 14), 10, 1, b); R(i + 2, Y(j + 13), 2, 7, b); R(i + 4, Y(j + 13), 8, 8, mix(a, b, .5)); boton(i, Y(j + 16), mix(HI, NOCHE, k)); } R(0, Y(j + 1), P, 1, c);
    }
    for (let i = 0; i < P; i += 96) { const h = Y(0); R(i - 4, 0, 9, h, HO); R(i - 4, 0, 1, h, HI); R(i + 4, 0, 1, h, M2); R(i, 0, 1, h, '#382f52'); for (let j = 6; j < h; j += 12) { R(i - 2, Y(j), 1, 1, HI); R(i + 2, Y(j), 1, 1, HI); } }
    R(0, Y(11), P, 11, '#352b4e'); R(0, Y(11), P, 1, '#54486f'); R(0, Y(8), P, 1, '#2a213f'); R(0, Y(2), P, 2, M2);
  };
  const apoyado = (P, Y) => {
    // porton corredizo con el numero
    { const x = 14, w = 68, h = 62; R(x - 6, Y(h + 5), w + 18, 3, HC); R(x - 6, Y(h + 3), w + 18, 1, M2); for (const q of [6, 58]) R(x + q, Y(h + 6), 4, 6, HI);
      R(x, Y(h), w, h, '#4a5272'); R(x, Y(h), w, 1, '#6d769a'); R(x, Y(h), 1, h, '#6d769a'); R(x + w - 1, Y(h), 1, h, '#2e3350'); for (let i = 8; i < w; i += 8) { R(x + i, Y(h - 1), 1, h - 11, '#3e4565'); R(x + i + 1, Y(h - 1), 1, h - 11, '#555e80'); }
      for (let i = 0; i < w; i++) for (let j = 0; j < 7; j++) R(x + i, Y(9 - j), 1, 1, (i + j) % 12 < 6 ? '#6e5c48' : '#2f2744');
      R(x + 20, Y(53), 28, 33, '#3c4362'); txt('7', x + 34, Y(50), '#c9b78c', 5, .5); R(x + 53, Y(42), 11, 24, '#3c4362'); R(x + 53, Y(42), 11, 1, '#2e3350'); R(x + 62, Y(42), 1, 24, '#6d769a'); R(x + 55, Y(39), 7, 6, '#8c7c5c'); R(x + 55, Y(30), 2, 3, '#c9b78c'); }
    // cartel de grabando (se enciende en vivo)
    R(24, Y(82), 48, 11, '#2a1a2c'); R(24, Y(82), 48, 1, HC); R(24, Y(72), 48, 1, M2);
    // decorados de espaldas, apoyados uno sobre otro
    espalda(102, Y, 30, 66, 'LUNA'); espalda(130, Y, 40, 56, 'CASTILLO'); espalda(171, Y, 22, 44, 'MAR');
    // tablero electrico, matafuego y reloj
    R(206, Y(48), 18, 24, '#454f68'); R(206, Y(48), 18, 1, HC); for (let i = 0; i < 6; i++) { R(208 + i % 3 * 5, Y(44 - fl(i / 3) * 9), 4, 6, '#2c3350'); R(209 + i % 3 * 5, Y(43 - fl(i / 3) * 9), 2, 2, ['#8fb08a', '#c9a24e', '#a85a62'][i % 3]); } for (const i of [2, 7, 12]) R(206 + i, Y(24), 1, 13, M2);
    R(229, Y(25), 5, 13, '#74394a'); R(229, Y(25), 1, 13, '#8c4a5a'); R(230, Y(28), 3, 3, HI); R(229, Y(20), 5, 3, '#94868c'); L(232, Y(28), 235, Y(22), M2);
    EB(209, Y(70), 13, 13, HC); EB(210, Y(69), 11, 11, '#c8bca8'); R(215, Y(67), 1, 5, INK); R(215, Y(63), 4, 1, INK);
    // escalera de la galeria: zanca, peldanos y baranda
    { const n = 14, u = 5, v = GAL / n, x = 246; PG([[x, Y(0)], [x + 4, Y(0)], [x + n * u + 4, Y(GAL)], [x + n * u - 3, Y(GAL)]], '#443962'); for (let i = 0; i < n; i++) { const yy = Y((i + 1) * v - 1); R(x + i * u, yy, 9, 2, HI); R(x + i * u, yy, 9, 1, HC); } for (let i = 0; i <= n; i += 2) R(x + i * u + 2, Y(i * v + 13), 1, 13, HI); L(x + 2, Y(13), x + n * u + 2, Y(GAL + 13), HC); }
    // utileria guardada: columnas griegas y luna de carton
    { const x = 334; R(x - 6, Y(38), 6, 38, '#665a72'); R(x + 1, Y(46), 6, 46, '#74605e'); EB(x + 1, Y(48), 6, 5, '#93807a'); EB(x - 6, Y(40), 6, 5, '#857a92'); }
    { const x = 348; R(x, Y(4), 16, 4, '#8a8094'); R(x + 1, Y(32), 14, 4, '#8a8094'); R(x + 3, Y(28), 10, 24, '#776d84'); for (const i of [4, 7, 10]) R(x + i, Y(28), 1, 24, '#625872'); R(x + 1, Y(32), 14, 1, '#a297a8'); }
    { const x = 366, y = Y(30); R(x + 9, y + 18, 2, 12, MA); EB(x, y - 2, 21, 21, '#8f8262'); EB(x + 1, y - 1, 18, 18, '#a89870'); EB(x + 4, y + 2, 4, 4, '#8f8262'); EB(x + 11, y + 8, 5, 5, '#8f8262'); EB(x + 5, y + 10, 3, 3, '#8f8262'); }
    // galeria: piso de chapa y mensulas
    R(0, Y(GAL), P, 4, HO); R(0, Y(GAL), P, 1, HC); for (let i = 2; i < P; i += 4) R(i, Y(GAL - 2), 2, 1, M2); for (let i = 0; i < P; i += 96) { L(i + 4, Y(GAL - 16), i + 18, Y(GAL - 4), HI, 2); L(i - 4, Y(GAL - 16), i - 18, Y(GAL - 4), HI, 2); }
    // cabina de control sobre la galeria
    { const x = 112, y = Y(123); R(x, y, 64, 37, '#352b4e'); R(x, y, 64, 2, HI); R(x + 4, y + 5, 40, 17, '#8d6f5c'); R(x + 4, y + 5, 40, 5, '#a68763'); for (const i of [17, 31]) R(x + i, y + 5, 1, 17, '#352b4e'); R(x + 4, y + 18, 40, 4, '#3b3048'); for (let i = 0; i < 9; i++) R(x + 6 + i * 4, y + 19, 2, 1, ['#7fa08e', '#b38a4e', '#a05a62'][i % 3]);
      for (const i of [8, 34]) { EB(x + i, y + 8, 6, 6, '#3b3048'); R(x + i - 1, y + 14, 8, 5, '#3b3048'); } EB(x + 22, y + 9, 6, 6, '#6c8590'); R(x + 24, y + 14, 2, 4, '#6c8590'); R(x + 48, y + 8, 12, 29, '#4a5272'); R(x + 50, y + 10, 8, 9, '#a68763'); R(x + 57, y + 23, 1, 3, '#c9b78c'); }
    // escalera marinera, sube hasta el techo
    { const x = 206; R(x, 0, 2, Y(GAL), HI); R(x + 11, 0, 2, Y(GAL), HI); for (let j = GAL + 4; Y(j) > 0; j += 5) R(x + 2, Y(j), 9, 1, HC); }
    // nombre pintado en el muro, gastado
    txt('ESTUDIO', 334, Y(122), '#4b4068', 2, .5); txt('MIAU', 334, Y(109), '#54486f', 2, .5);
    // conducto de aire
    if (Y(172) > 10) { const x = 256; R(x, 0, 16, Y(172), '#3b3353'); R(x, 0, 2, Y(172), HI); R(x + 14, 0, 2, Y(172), M2); for (let j = 8; j < Y(172); j += 18) R(x - 1, j, 18, 2, HI); R(x - 3, Y(172), 22, 10, HI); for (const q of [2, 5, 8]) R(x - 1, Y(172 - q), 18, 1, M2); }
  };
  const baranda = (P, Y) => { R(0, Y(GAL + 13), P, 1, HC); R(0, Y(GAL + 7), P, 1, HI); for (let i = 8; i < P; i += 16) R(i, Y(GAL + 13), 1, 13, HI); };

  /* ---------- capa 2: techo y pasarela colgante (solo cuando hay altura) ---------- */
  const PAS = 190, techo = (P, Y) => {
    const alto = Y(PAS);
    R(0, 0, P, 9, NOCHE); for (let i = 0; i < P; i += 5) R(i, 0, 2, 9, '#1f172e'); R(0, 9, P, 1, HO);
    if (alto > 90) { // cabreadas del galpon, claraboyas y viga alta con reflectores
      for (const x of [40, 200]) { R(x, 0, 44, 9, '#3f4a74'); R(x, 0, 44, 1, HC); for (let i = 0; i < 44; i += 11) R(x + i, 0, 1, 9, HI); L(x + 5, 8, x + 12, 1, '#5b6896'); L(x + 27, 8, x + 34, 1, '#5b6896'); }
      viga(0, 12, P, 16, HO, '#2a2140'); for (const x of [0, 160]) { R(x - 5, 9, 11, 22, HO); R(x - 5, 9, 1, 22, HI); }
      const y = alto - 58; for (let i = 20; i < P; i += 80) R(i, 28, 1, y - 28, HI); viga(0, y, P, 8, HI, '#3a3054'); [[30, 0], [66, 2], [104, 1], [180, 0], [222, 1], [262, 2]].forEach(([x, k], i) => { haz(x, y + 20, alto + 58, k === 2 ? 8 : 4, 17, i % 2 ? 9 : -9, '#ffe2a008'); foco(x, y + 8, k); });
    }
    for (let i = 0; i < P; i += 80) { R(i, 9, 1, alto - 9, HC); R(i - 1, alto - 16, 3, 3, HI); }
    // sogas: polea arriba, bolsa de arena abajo
    for (const [x, h] of [[26, 163], [37, 157], [186, 158], [276, 156], [287, 164]]) { R(x, 10, 1, Y(h) - 10, '#7a6656'); EB(x - 3, max(10, alto - 34), 7, 7, HI); R(x, max(13, alto - 31), 1, 1, HC); bolsa(x, Y(h)); }
    // telones enrollados
    for (const [x, w, c] of [[70, 76, '#4f6078'], [206, 56, '#77505c']]) { const y = Y(163); for (const q of [6, w - 7]) R(x + q, alto + 4, 1, y - alto - 4, '#7a6656'); R(x - 3, y + 2, w + 6, 2, MA); R(x, y, w, 7, c); R(x, y, w, 2, lt(c, .15)); R(x, y + 5, w, 2, dk(c, .25)); for (const q of [5, w / 2, w - 8]) R(x + q, y, 2, 7, '#a89a80'); }
    R(0, alto, P, 5, HO); R(0, alto, P, 1, HC); for (let i = 1; i < P; i += 4) R(i, alto + 2, 2, 2, M2); R(0, alto + 5, P, 1, M2);
  };
  const baranda2 = (P, Y) => { const y = Y(PAS); R(0, y - 14, P, 1, HC); R(0, y - 8, P, 1, HI); for (let i = 0; i < P; i += 20) R(i, y - 14, 1, 14, HI); for (const x of [58, 236]) { EB(x, y - 10, 11, 11, '#1c1530'); EB(x + 2, y - 8, 7, 7, HI); EB(x + 4, y - 6, 3, 3, '#1c1530'); } };

  /* ---------- capa 3: parrilla de luces, justo encima de los telones ---------- */
  const PAR = 142, FOCOS = [[14, 0, -14], [54, 1, 12], [92, 2, 0], [134, 0, 16], [172, 1, -12], [212, 2, 0]], luces = (P, Y) => {
    const y = Y(PAR); for (const x of [30, 150]) { R(x, 0, 1, max(0, y), HC); R(x + 3, 0, 1, max(0, y), HC); }
    FOCOS.forEach(([x, k, dx]) => haz(x, y + 17, Y(0), k === 2 ? 9 : 4, k === 2 ? 26 : 19, dx, '#ffe2a009'));
    viga(0, y, P, 6, HI, HI); for (let i = 0; i < P; i += 40) TL([[i, y + 6], [i + 9, y + 9], [i + 20, y + 10], [i + 31, y + 9], [i + 40, y + 6]], '#17102a');
    FOCOS.forEach(([x, k], i) => foco(x, y + 5, k, ['#ffe2a0', '#f2b8c0', '#ffe2a0', '#a8d0e8'][i % 4]));
  };

  EST.pared = (W, H, GY, x0 = 0) => {
    const Y = h => GY - h, alto = GY > 200;
    capa('muro', 384, .4, GY, x0, W, [acolchado, apoyado]);
    { const on = t % 6 < 5.2; copias(384, .4, x0, W, 24, 60, s => pose('aire' + on, 60, 23, 6, 6, s, Y(82), () => { if (on) for (const q of [6, 3]) R(-q, -q, 48 + q * 2, 11 + q * 2, '#e8455a12'); R(1, 1, 46, 9, on ? '#c94a56' : '#5a2c3a'); txt('EN EL AIRE', 24, 3, on ? '#ffeccc' : '#8a5a60', 1, .5); })); }
    // el sonidista de la galeria va y viene con su cana
    { const u = t * 9 % 300, d = u < 150 ? 1 : -1, xx = 215 + (d > 0 ? u : 300 - u), k = fl(t * 4) % 2; copias(384, .4, x0, W, rd(xx), 30, s => pose('sonido' + d + k, 60, 34, 30, 32, s, Y(GAL), () => { per(0, 0, { d, top: '#6d5a86', bot: '#40395c', vincha: 1, skin: '#b98a78', paso: k, manos: [[5, -13]] }); L(-d * 5, -9, d * 20, -25, HC); EB(d * 20 - 3, -28, 7, 5, '#5c5370'); })); }
    capa('baranda', 384, .4, GY, x0, W, baranda);
    if (alto) {
      capa('techo', 320, .55, GY, x0, W, techo);
      const y = Y(PAS); // tecnicos de la pasarela: uno acomoda un foco, otro tira de una soga
      { const k = fl(t * 1.5) % 2; copias(320, .55, x0, W, 112, 24, s => pose('tecA' + k, 40, 28, 12, 26, s, y, () => { per(0, 0, { d: 1, top: '#5f7a86', bot: '#40395c', gorra: '#b08a4a', skin: '#c89478', manos: [[7, -15 - k], [6, -11]] }); R(9, -18, 7, 6, HC); R(16, -19, 1, 8, HC); R(17, -18, 2, 6, LUZ); R(12, -12, 2, 12, HI); })); }
      { const k = fl(t * 2) % 2 * 2; copias(320, .55, x0, W, 180, 20, s => pose('tecB' + k, 30, 28, 12, 26, s, y, () => per(0, 0, { d: 1, top: '#8c5a5c', bot: '#40395c', pelo: '#5a4038', skin: '#d8a488', manos: [[5, -17 + k], [5, -11 - k]] }))); }
      capa('baranda2', 320, .55, GY, x0, W, baranda2);
      if (y > 90) { const k = fl(t * 1.4 / (PI / 2) * 12) % 12; copias(320, .55, x0, W, 142, 30, s => pose('aspas' + k, 28, 28, 13, 13, s, 44, () => { EB(-13, -13, 27, 27, HO); EB(-11, -11, 23, 23, NOCHE); for (let i = 0; i < 4; i++) { const b = (k / 12 + i) * PI / 2; L(0, 0, cos(b) * 9, sin(b) * 9, HI, 3); } EB(-2, -2, 5, 5, HC); })); }
    }
    capa('luces', 240, .75, GY, x0, W, luces);
    for (let i = 0; i < 9; i++) copias(240, .75, x0, W, i * 27 + rd(sin(t * .5 + i) * 4), 2, s => R(s, Y(20 + (((i * 37 - t * 3) % 100) + 100) % 100), 1, 1, '#ffe9a840')); // polvillo en la luz
    R(0, GY, W, H - GY, '#1c1530'); R(0, GY, W, 1, HI);
  };

  /* ---------- la frontera: el borde del galpon de costado. 46 de ancho; bajo el dintel (HUECO px desde el piso) queda transparente ---------- */
  const HUECO = 95;
  EST.porton = alto => lz('porton' + alto, 46, alto, (w, h) => {
    const D = h - HUECO, c = '#4a5272', l = '#5d6688', o = '#3a4160', oo = '#2a2f4a', al = '#7f8ab0', X = 23;
    // chapa acanalada; el canto izquierdo mira al estudio y el derecho recibe el sol
    R(0, 0, w, D, c); for (let x = 6; x < 40; x += 5) { R(x, 0, 1, D, o); R(x + 1, 0, 1, D, l); }
    for (let y = D - 78; y > 14; y -= 56) { R(5, y, 36, 2, o); R(5, y + 2, 36, 1, l); for (let x = 8; x < 40; x += 10) R(x, y + 4, 1, 1, al); }
    R(0, 0, 5, D, HO); R(0, 0, 1, D, M2); R(4, 0, 1, D, HI); for (let y = D - 14; y > 12; y -= 12) R(2, y, 1, 1, HC);
    R(41, 0, 5, D, '#8d86a4'); R(41, 0, 1, D, oo); R(45, 0, 1, D, '#d8c8b8'); for (let y = D - 14; y > 12; y -= 12) R(43, y, 1, 1, '#5e5878');
    // remate del techo
    R(0, 0, w, 7, '#6d5a70'); R(0, 0, w, 2, '#b89a98'); R(0, 6, w, 1, oo); for (let x = 3; x < w; x += 8) R(x, 3, 2, 2, '#4a3c54'); R(5, 7, 36, 1, o);
    if (D > 170) { // con altura: el nombre del estudio y una rejilla de aire
      const y = D - 124; R(6, y, 34, 30, o); R(6, y, 34, 1, oo); R(6, y + 29, 34, 1, l); txt('ESTUDIO', X, y + 5, '#c9b78c', 1, .5); txt('MIAU', X, y + 11, '#c9b78c', 1, .5); EB(X - 4, y + 21, 8, 6, '#f0dcb0'); for (const [a, b] of [[-6, 20], [-3, 18], [1, 18], [4, 20]]) R(X + a, y + b, 2, 2, '#f0dcb0');
      if (D > 230) { const v = y - 46; R(9, v, 28, 26, oo); R(9, v, 28, 1, '#1c1530'); for (let j = 3; j < 25; j += 4) { R(11, v + j, 24, 2, '#6d769a'); R(11, v + j, 24, 1, al); } }
    }
    // el numero
    R(9, D - 67, 28, 31, '#3c4362'); R(9, D - 67, 28, 1, oo); R(9, D - 37, 28, 1, l); txt('7', X, D - 64, '#f0d08a', 5, .5);
    // salida
    R(7, D - 33, 32, 11, '#1c3a34'); R(8, D - 32, 30, 9, '#2f9a68'); R(8, D - 32, 30, 1, '#7fe0a0'); txt('SALIDA', X, D - 30, '#eafff0', 1, .5);
    // riel con las ruedas de la puerta corrediza
    R(0, D - 19, w, 9, oo); for (const x of [6, 32]) { R(x + 3, D - 15, 2, 5, HC); EB(x, D - 19, 8, 7, '#8a86a0'); EB(x + 2, D - 17, 4, 3, '#2a2238'); } R(0, D - 13, w, 2, '#a8a2bc'); R(0, D - 13, w, 1, '#d4d0e0');
    // dintel con rayas de seguridad
    for (let i = 0; i < w; i++) for (let j = 0; j < 9; j++) R(i, D - 10 + j, 1, 1, (i + j) % 12 < 6 ? '#f0c040' : '#2a2138'); R(0, D - 10, w, 1, oo); R(0, D - 1, w, 1, '#1c1530');
  });

  /* ==================== EL PASILLO ==================== */
  const taza = (x, y) => { R(x, y, 3, 4, '#f4e8dc'); R(x, y + 1, 3, 1, '#b8606a'); };
  const perchero = x => {
    R(x, -34, 2, 32, '#9a94b0'); R(x + 47, -34, 2, 32, '#8a84a0'); R(x - 3, -4, 55, 2, '#8a84a0'); for (const q of [-3, 49]) EB(x + q, -3, 3, 3, '#2a2238');
    const tr = [ // vestuario colgado; b = hombros
      b => { PG([[b, -30], [b + 6, -30], [b + 9, -7], [b - 2, -7]], '#a83c4c'); R(b, -30, 7, 3, '#efe4d4'); R(b - 2, -9, 11, 2, '#efe4d4'); for (const q of [0, 3, 6]) R(b + q, -8, 1, 1, INK); L(b + 3, -27, b + 3, -10, '#8a2c40'); },
      b => { R(b, -30, 7, 11, '#d8c8c0'); for (const q of [-28, -25, -22]) R(b, q, 7, 1, '#4c5c94'); R(b, -19, 3, 9, '#5a4a6a'); R(b + 4, -19, 3, 9, '#5a4a6a'); R(b, -19, 7, 1, '#c8a04c'); },
      b => { R(b + 1, -30, 5, 9, '#d08aa4'); PG([[b + 1, -22], [b + 5, -22], [b + 10, -14], [b - 3, -14]], '#e8b4c4'); R(b - 2, -14, 11, 1, '#f4d4dc'); for (const q of [-1, 2, 5, 8]) R(b + q, -13, 1, 2, '#e8b4c4'); },
      b => { R(b, -30, 7, 17, '#6a9a6c'); R(b + 2, -28, 3, 14, '#c8c088'); for (const q of [-27, -23, -19]) R(b + 2, q, 3, 1, '#a8a070'); PG([[b + 5, -17], [b + 11, -9], [b + 5, -13]], '#6a9a6c'); R(b, -13, 3, 5, '#5a8a60'); R(b + 4, -13, 3, 5, '#5a8a60'); },
      b => { R(b, -30, 8, 14, '#3a3454'); R(b + 3, -30, 2, 9, '#efe4d4'); R(b + 3, -28, 2, 1, '#b04450'); R(b, -16, 3, 9, '#322c4a'); R(b + 4, -16, 3, 9, '#322c4a'); }
    ];
    tr.forEach((f, i) => { const b = x + 4 + i * 9; f(b); R(b + 3, -33, 1, 3, '#c8c0d0'); }); R(x, -34, 49, 2, '#b0aac4');
    // estante de sombreros
    R(x - 1, -41, 51, 2, LAC.maderaC); R(x - 1, -39, 51, 1, LAC.maderaO); R(x, -41, 2, 8, LAC.madera); R(x + 47, -41, 2, 8, LAC.madera);
    EB(x + 3, -49, 9, 8, '#8c7c70'); R(x + 1, -43, 13, 2, '#c8a04c'); PG([[x + 3, -45], [x, -50], [x + 5, -47]], '#efe4d4'); PG([[x + 11, -45], [x + 14, -50], [x + 9, -47]], '#efe4d4'); // casco vikingo
    R(x + 18, -46, 10, 5, '#d8a840'); for (const q of [18, 22, 26]) PG([[x + q - .5, -45], [x + q + 1, -50], [x + q + 2.5, -45]], '#d8a840'); R(x + 19, -44, 1, 1, '#c84858'); R(x + 23, -44, 1, 1, '#6ab0c0'); R(x + 27, -44, 1, 1, '#c84858'); // corona
    R(x + 34, -42, 13, 1, '#6a6294'); R(x + 36, -51, 9, 9, '#544d7a'); R(x + 36, -51, 2, 9, '#6a6294'); R(x + 36, -45, 9, 2, '#a83c4c'); // galera
    // zapatos
    for (const [q, c] of [[5, '#8c5a44'], [11, '#8c5a44'], [21, '#c85a7c'], [27, '#c85a7c'], [36, '#5a8a60'], [41, '#5a8a60']]) { R(x + q, -7, 3, 3, c); R(x + q, -5, 5, 1, c); }
  };
  const maquillaje = x => { // tocador con lamparitas; una momia a medio vendar y su maquilladora
    R(x, -39, 31, 26, '#c89aa0'); R(x, -39, 31, 1, '#ecc8c4'); R(x + 4, -35, 23, 20, '#6c86a4'); PG([[x + 4, -20], [x + 4, -28], [x + 16, -35], [x + 23, -35]], '#86a2bc');
    R(x + 9, -30, 7, 12, '#d8ccb8'); EB(x + 9, -33, 7, 7, '#d8ccb8'); // reflejo
    R(x - 2, -13, 35, 2, '#ecc8c4'); R(x - 2, -11, 35, 1, '#96666e'); R(x, -10, 2, 10, '#a87880'); R(x + 29, -10, 2, 10, '#a87880'); R(x + 20, -10, 9, 7, '#b88890'); R(x + 24, -7, 2, 1, '#f0dcc0');
    // banqueta y momia
    R(x + 5, -8, 9, 2, '#a83c4c'); R(x + 9, -6, 1, 5, '#8a84a0'); R(x + 6, -1, 7, 1, '#8a84a0');
    per(x + 9, -1, { sit: 1, top: '#dcd0b8', bot: '#dcd0b8', pelo: '#dcd0b8', skin: '#d8a080' }); for (const [b, n] of [[-14, 7], [-11, 7], [-8, 7], [-20, 7], [-17, 3]]) R(x + 6, b, n, 1, '#a89c88'); L(x + 5, -18, x + 2, -11, '#dcd0b8');
    per(x + 25, 0, { d: -1, top: '#5a8c94', bot: '#4a4468', pelo: '#a8544c', largo: 1, skin: '#e4b294' }); R(x + 23, -13, 5, 9, '#e0d4cc'); R(x + 24, -8, 3, 2, '#c8b0b4');
  };
  const astro = k => { // 22x28, pies en 27; k = taza en la boca
    const c = '#d8d8e4', s = '#a8a8c0', o = '#c8764c'; R(2, 11, 5, 11, s); R(2, 11, 5, 1, c); R(3, 14, 2, 3, '#7a7a98'); R(6, 11, 10, 11, c); R(6, 11, 2, 11, s); R(6, 21, 4, 5, c); R(12, 21, 4, 5, c); R(6, 23, 4, 1, o); R(12, 23, 4, 1, o); R(5, 25, 5, 3, '#74749a'); R(12, 25, 5, 3, '#74749a');
    R(10, 15, 5, 3, '#6c86a4'); R(11, 16, 1, 1, '#c84858'); R(13, 16, 1, 1, '#e8c05a'); R(6, 19, 10, 1, s);
    EB(5, 0, 13, 13, c); EB(8, 3, 9, 8, '#4c4468'); EB(9, 4, 7, 7, '#d8a080'); R(9, 4, 7, 1, '#4a3040'); R(12, 6, 1, 1, INK); R(15, 6, 1, 1, INK); R(6, 2, 2, 3, '#f4f4fa'); R(4, 5, 2, 4, o);
    if (k) { L(12, 14, 18, 12, s, 2); taza(17, 7); } else { L(12, 14, 18, 16, s, 2); R(13, 9, 2, 1, '#a85a58'); taza(18, 12); }
  };
  const vaquero = k => { // 22x28 mirando a la izquierda
    const h = '#9a6444'; R(7, 19, 3, 7, '#5a6690'); R(12, 19, 3, 7, '#5a6690'); R(6, 24, 4, 3, '#7a4a38'); R(11, 24, 4, 3, '#7a4a38'); R(5, 26, 5, 2, '#7a4a38'); R(10, 26, 5, 2, '#7a4a38'); R(16, 25, 1, 1, '#d8b04c');
    R(7, 11, 8, 9, '#c8685c'); R(7, 11, 2, 8, '#8a5a40'); R(12, 11, 3, 8, '#8a5a40'); R(7, 19, 8, 1, '#5a3a34'); R(9, 19, 2, 1, '#e8c05a'); R(13, 13, 1, 1, '#e8c05a');
    EB(7, 4, 8, 8, '#d49c78'); R(9, 6, 1, 1, INK); R(12, 6, 1, 1, INK); R(8, 9, 5, 1, '#5a3830'); PG([[7, 11], [14, 11], [10, 14]], '#d8b04c');
    R(2, 3, 18, 2, h); R(2, 2, 2, 1, h); R(18, 2, 2, 1, h); R(7, -1, 8, 4, h); R(7, 2, 8, 1, '#5a3830'); R(10, -1, 2, 1, '#7a4a38');
    if (k) { L(8, 13, 3, 11, '#c8685c', 2); taza(1, 8); } else { L(8, 13, 4, 16, '#c8685c', 2); taza(2, 14); } L(14, 13, 17, 16, '#c8685c', 2); L(17, 16, 14, 18, '#c8685c', 2);
  };
  const CR = 275; // eje de la grua
  const gruaBase = () => {
    R(CR - 32, -2, 66, 1, '#b0aac4'); R(CR - 32, -1, 66, 1, '#5a546e');
    R(CR - 17, -8, 34, 4, '#54507a'); R(CR - 17, -8, 34, 1, '#8a86b0'); for (const q of [-15, -8, 6, 13]) { EB(CR + q - 2, -6, 5, 5, '#2a2238'); R(CR + q, -4, 1, 1, '#8a86a0'); }
    PG([[CR - 5, -8], [CR - 2, -32], [CR + 2, -32], [CR + 5, -8]], '#6a6690'); R(CR - 2, -30, 1, 22, '#9a96bc'); R(CR - 4, -14, 8, 1, '#4a4670');
  };
  const operador = () => { // 42x34: camara y camarografo sentado al final del brazo
    R(4, 30, 22, 2, '#8a86b0'); R(6, 21, 2, 9, '#6a6690'); R(6, 26, 8, 4, '#3a3454'); per(11, 31, { sit: 1, top: '#c8904c', bot: '#4a4c78', gorra: '#4a8088', skin: '#c89070', manos: [[8, -14]] });
    R(23, 20, 2, 10, '#6a6690'); R(20, 11, 14, 9, '#4a4468'); R(20, 11, 14, 1, '#8a86a0'); R(17, 13, 3, 4, '#2a2238'); EB(19, 3, 8, 8, '#5a547a'); EB(26, 3, 8, 8, '#5a547a'); EB(21, 5, 4, 4, '#2a2238'); EB(28, 5, 4, 4, '#2a2238'); R(34, 13, 3, 5, '#6a6690'); PG([[36, 12], [40, 10], [40, 21], [36, 18]], '#2a2238'); R(37, 14, 1, 3, '#8ac0d4');
  };
  let cj; const cajas = () => cj || (cj = S(34, 28, (w, h) => { // cajones de utileria
    const c = '#b88450', o = '#8a5c38', l = '#dcb078'; R(0, 0, w, h, c); R(0, 0, w, 3, l); R(0, 0, w, 1, CREAM); R(0, 3, w, 1, o);
    for (const y of [10, 17, 24]) R(0, y, w, 1, o); R(0, 3, 3, h, l); R(w - 3, 3, 3, h, o); R(4, 6, 26, 9, CREAM); R(4, 14, 26, 1, '#c8b494'); txt('ÚTILES', 17, 8, '#a83c4c', 1, .5);
    EB(6, 18, 8, 8, '#5a3a30'); R(8, 20, 1, 1, '#ffe9a8'); R(11, 20, 1, 1, '#ffe9a8'); R(9, 23, 2, 1, '#ffe9a8'); for (const [x, y] of [[1, 5], [1, 26], [w - 2, 5], [w - 2, 26]]) R(x, y, 1, 1, '#f4dcb0'); PG([[22, 25], [25.5, 18], [29, 25]], '#e8455a'); R(25, 20, 1, 3, '#fff'); R(25, 24, 1, 1, '#fff');
  }));
  const claqueta = () => S(13, 14, () => { const n = '#38304e'; R(0, 0, 13, 5, n); for (const x of [0, 5, 10]) for (let j = 0; j < 3; j++) R(x + j, 3 - j, 2, 1, '#fff'); R(0, 5, 13, 9, n); R(0, 5, 13, 1, '#8a84a8'); txt('7', 2, 8, '#ffd23a'); R(6, 8, 5, 1, '#fff'); R(6, 10, 4, 1, '#fff'); R(6, 12, 5, 1, '#8a84a8'); });
  const rollo = () => S(20, 13, () => { const c = '#e8843a', o = '#a8502c', l = '#ffb46a'; EB(0, 5, 20, 8, o); EB(0, 3, 20, 8, c); EB(1, 3, 18, 6, l); EB(1, 4, 18, 6, c); EB(1, 1, 18, 7, o); EB(1, 0, 18, 7, c); EB(2, 0, 16, 5, l); EB(3, 1, 14, 5, c); EB(6, 2, 8, 3, '#5a2c34'); R(15, 9, 3, 3, '#38304e'); R(18, 9, 2, 1, '#e8e4f0'); R(18, 11, 2, 1, '#e8e4f0'); });
  const carro = k => S(20, 15, () => { // carrito del cafe: rueda y se salta, del alto del gato
    const l = '#f4f0fa', o = '#7a7694'; R(1, 6, 17, 2, l); R(1, 7, 17, 1, o); R(1, 8, 1, 3, '#b8b4cc'); R(17, 8, 1, 3, '#b8b4cc'); R(2, 8, 15, 3, '#4a4468'); R(1, 11, 17, 2, l); R(1, 12, 17, 1, o); R(17, 4, 2, 2, '#e8455a'); R(18, 2, 2, 3, '#e8455a');
    R(2, 1, 5, 5, '#e8455a'); R(2, 1, 5, 1, '#ff9aa4'); R(3, 0, 3, 1, '#e8e4f0'); R(3, 3, 3, 2, CREAM); R(7, 2, 1, 2, '#e8455a'); // termo
    EB(9, 1, 7, 5, '#ffd9a0'); R(9, 2, 7, 2, '#ff8aa8'); R(10, 1, 5, 1, '#ff8aa8'); R(12, 0, 1, 1, '#e8455a'); R(10, 2, 1, 1, '#fff'); R(13, 3, 1, 1, '#fff'); // torta
    EB(3, 8, 4, 3, '#ffb03a'); EB(8, 8, 4, 3, '#8ad06a'); EB(13, 8, 3, 3, '#ff6a7a');
    for (const x of [2, 13]) { R(x - 1, 11, 6, 2, '#38304e'); EB(x, 11, 4, 4, '#6a6490'); R(x + 1, 12, 2, 2, '#2a2238'); P(x + (k ? 2 : 1), 12, '#fff'); P(x + (k ? 1 : 2), 13, '#fff'); }
  });

  // cable que serpentea por el piso
  const cable = (x0, x1, f, c, l) => { const a = []; for (let x = x0; x <= x1; x += 6) a.push([x, f(x)]); TL(a.map(([x, y]) => [x, y + 1]), '#1c1530', 2); TL(a, c, 2); TL(a, l); };
  const cinta = (x, y, c) => { L(x, y, x + 8, y + 4, c, 2); L(x + 8, y, x, y + 4, c, 2); };

  const VELO = '5c';
  SET.pasillo = {
    w: 380, n: ['Entre sets', 'Between sets', 'Entre sets'],
    // vestuario | maquillaje | el cafe (vivo) | la camara en grua | cajones. Todo horneado y con un velo, asi lo que se juega resalta
    fondo(w) {
      pose('pasillo', w, 60, 0, 60, 0, 0, () => { perchero(9); maquillaje(98); gruaBase(); }, VELO);
      if (!SET.enJuego) g.drawImage(cajas(), 330, -28);
    },
    piso(w, h) {
      R(0, 0, w, h, '#4a4060'); const f = [0, 4, 11, 22, 38, 60, 88, 124]; // tablones que se agrandan hacia el frente
      f.forEach((y, i) => { if (y >= h) return; const n = min(h, f[i + 1] || h) - y, an = 26 + i * 9; R(0, y, w, n, i % 2 ? '#483e5e' : '#4e4465'); R(0, y, w, 1, '#3b3250'); for (let x = (i * 31) % an; x < w; x += an) R(x, y, 1, n, '#3b3250'); if (i > 1) for (let x = (i * 47) % 60 + 8; x < w - 14; x += 71) R(x, y + n * .55, 12 + i, 1, '#574c70'); });
      R(0, 0, w, 1, '#f0dcc0'); R(0, 1, w, 1, '#b89aa0'); R(0, 2, w, 1, '#6a5a78'); R(0, 3, w, 1, '#332a48');
      // rieles del travelling
      for (let x = 232; x < w - 14; x += 11) { R(x, 10, 6, 11, '#7a5a50'); R(x, 10, 6, 1, '#9a7460'); } for (const y of [11, 18]) { R(228, y, w - 238, 2, '#8e88a6'); R(228, y, w - 238, 1, '#b4aec6'); R(228, y + 2, w - 238, 1, '#2f2744'); for (const x of [226, w - 12]) R(x, y - 2, 3, 5, '#a8525e'); }
      // cables pegados con cinta y marcas de actores
      const c1 = x => 15 + sin(x / 15) * 4, c2 = x => 52 + sin(x / w * 4 * PI) * 5; cable(-6, 216, c1, '#9a5c40', '#b87a54'); for (const x of [24, 118, 196]) { R(x, c1(x) - 3, 5, 8, '#d8b848'); R(x, c1(x) - 3, 5, 1, '#f0d878'); }
      cinta(72, 26, '#e8c848'); cinta(184, 26, '#6ac0c8');
      if (h < 50) return;
      for (let i = 0; i < 7; i++) { const x = 112 + i * 13, y = 34 + (i % 2) * 5; EB(x, y, 4, 3, '#6d6184'); for (const q of [-1, 1, 3]) R(x + q, y - 2, 1, 1, '#6d6184'); } // huellas de gato
      cable(-6, w + 6, c2, '#3c5a80', '#6488b0'); for (const x of [50, 180, 300]) { R(x, c2(x) - 4, 7, 9, '#d8b848'); R(x, c2(x) - 4, 7, 1, '#f0d878'); }
      // rectangulo de cinta: aca va el proximo decorado
      for (const [x, n] of [[14, 'LUNA'], [204, 'SELVA']]) { const a = 70, b = 100, k = '#b8aeb8'; R(x, a, 24, 2, k); R(x + 96, a, 24, 2, k); R(x, a, 2, 10, k); R(x + 118, a, 2, 10, k); R(x, b - 10, 2, 10, k); R(x + 118, b - 10, 2, 10, k); R(x, b - 2, 24, 2, k); R(x + 96, b - 2, 24, 2, k); txt(n, x + 60, a + 10, '#8f84a0', 2, .5); }
    },
    obst: [{ x: 144, f: () => claqueta() }, { x: 218, f: () => rollo() }, { x: 70, f: carro }],
    pieza: { x: 330, f: cajas },
    vivo(w, t) {
      // lamparitas del tocador (7 pasos) y la maquilladora con su brocha
      { const q = fl(t * 3) % 7; pose('lamp' + q, 38, 44, 3, 43, 98, 0, () => { const c = n => n % 7 ? '#e8d0a0' : '#a8785c'; for (let i = 0; i < 6; i++) EB(1 + i * 5.2, -39, 3, 3, c(i + q)); for (let i = 0; i < 3; i++) for (const x of [1, 27]) EB(x, -33 + i * 6, 3, 3, c(i * 2 + q)); R(-3, -42, 37, 30, '#ffe2a010'); }); }
      { const k = fl(t * 4) % 2; pose('brocha' + k, 20, 20, 0, 26, 98 + 10, 0, () => { g.translate(-10, 0); L(23, -12, 16 + k, -15 - k, '#6c9ea6', 2); R(13 + k, -17 - k, 3, 3, '#f0b0c0'); R(11 - k * 2, -22 - k, 1, 1, '#f8d8dc'); R(14 - k, -24, 1, 1, '#f8d8dc'); }, VELO); }
      // el astronauta y el vaquero, a los sorbos y por turnos
      const a = t % 4 < 1.6 ? 1 : 0, b = (t + 2) % 4 < 1.4 ? 1 : 0; pose('as' + a, 22, 28, 0, 28, 166, 0, () => { g.translate(0, -28); astro(a); }, VELO); pose('va' + b, 22, 30, 0, 30, 188, 0, () => { g.translate(0, -28); vaquero(b); }, VELO);
      for (let i = 0; i < 2; i++) { const u = (t * .5 + i / 2) % 1; if (!a) R(185 + sin(u * 6 + i), -18 - u * 7, 1, 2, '#ffffff38'); if (!b) R(191 + sin(u * 6 + i + 2), -16 - u * 7, 1, 2, '#ffffff38'); } // el cafe humea
      // el brazo de la grua sube y baja, siempre con la camara nivelada: una pose por pixel de altura
      const v = rd(sin(t * .5) * 5); pose('grua' + v, 84, 102, 28, 102, CR, 0, () => {
        const ex = 26, ey = -60 + v, cx = -21, cy = -11 - v * .8; L(cx, cy, ex, ey, '#54507a', 4); L(cx, cy - 2, ex, ey - 2, '#9a96bc'); EB(-4, -36, 8, 8, '#8a86b0'); EB(-2, -34, 4, 4, '#3a3454'); R(cx - 5, cy - 4, 10, 9, '#a83c4c'); R(cx - 5, cy - 4, 10, 1, '#d0707a'); R(cx - 1, cy - 1, 2, 3, '#f0dcc0');
        g.translate(ex - 14, ey - 32); operador();
      }, VELO); if (t % 1.4 < .8) R(CR + 35, v - 82, 2, 2, '#ff5a6a');
    }
  };
  // los obstaculos se dibujan una sola vez, con todos sus cuadros
  SET.pasillo.obst.forEach((o, i) => { const f = o.f, n = i === 2 ? 2 : 1; let m; o.f = t => { m ||= Array.from({ length: n }, (_, k) => f(k)); return m[n > 1 ? fl(t * 6) % n : 0]; }; });
}
// Sets A: el duelo del oeste (oeste) y el gorila mecánico de la ciudad en miniatura (mono)
{
  const CR = '#fff4dc', IK = '#2b2440';
  // persona de 21 px de alto SIN brazos (van aparte, para poder moverlos). x = centro, y = pies, d = hacia dónde mira
  const gente = (x, y, o, d = 1) => {
    const X = x - 3, piel = o.piel || '#e2a877', ropa = o.ropa, pan = o.pan || '#4a5a86', pelo = o.pelo || '#4a3228';
    R(X + 1, y - 7, 2, 6, pan); R(X + 4, y - 7, 2, 6, pan); R(X + 1 - (d < 0), y - 1, 3, 1, IK); R(X + 4 - (d < 0), y - 1, 3, 1, IK);
    R(X, y - 15, 7, 9, ropa); R(d > 0 ? X : X + 6, y - 15, 1, 9, dk(ropa, .2)); if (o.pecho) R(X + 1, y - 13, 5, 6, o.pecho); if (o.cinto) R(X, y - 8, 7, 1, o.cinto);
    EB(X, y - 21, 7, 7, piel); R(X, y - 21, 7, 2, pelo); R(d > 0 ? X : X + 6, y - 20, 1, 3, pelo);
    P(X + (d > 0 ? 4 : 2), y - 18, IK); P(X + (d > 0 ? 6 : 0), y - 18, IK);
    if (o.bigote) R(d > 0 ? X + 3 : X, y - 16, 4, 1, pelo);
    if (o.gorra) { R(X, y - 22, 7, 2, o.gorra); R(d > 0 ? X + 5 : X - 2, y - 20, 4, 1, dk(o.gorra, .2)); }
    if (o.auric) { R(X, y - 22, 7, 1, IK); R(X + 2, y - 20, 2, 3, o.auric); }
    if (o.vaq) { R(X - 3, y - 20, 13, 1, dk(o.vaq, .2)); R(X - 3, y - 21, 13, 1, o.vaq); P(X - 3, y - 22, o.vaq); P(X + 9, y - 22, o.vaq); R(X, y - 25, 7, 4, o.vaq); R(X + 3, y - 25, 1, 1, dk(o.vaq, .3)); R(X, y - 22, 7, 1, o.cinta || CR); }
  };
  const brazo = (p, c, piel = '#e2a877') => { for (let i = 0; i + 1 < p.length; i++) L(p[i][0], p[i][1], p[i + 1][0], p[i + 1][1], c, 2); const q = p[p.length - 1]; R(q[0], q[1], 2, 2, piel); };
  // lienzos ya horneados: cada pose se dibuja una sola vez, en coordenadas del set (caja x, y, w, h), y después solo se copia
  const memo = {};
  const pon = (k, x, y, w, h, fn) => g.drawImage(memo[k] ??= draw(w, h, () => { g.translate(-x, -y); fn(); }), x, y);
  // cable apoyado en el piso del estudio
  const cable = (w, y, c) => { let a = null; for (let x = 0; x <= w; x += 6) { const b = y + rd(sin(x * .05) * 2 + sin(x * .021) * 2); if (a !== null) L(x - 6, a, x, b, c); a = b; } };

  /* ==================== EL DUELO DEL OESTE ==================== */
  const ciel = ['#cf7f68', '#dc9468', '#e6aa70', '#eebd80', '#f2cd94'];
  const tabla = (x, y, w, h, c) => { R(x, y, w, h, c); for (let j = 4; j < h; j += 4) R(x, y + j, w, 1, dk(c, .14)); };
  const ventana = (x, y, w, h, m) => { R(x - 1, y - 1, w + 2, h + 2, m); R(x, y, w, h, '#5a4656'); R(x, y, w, 2, '#7a5e66'); R(x, y, 3, h, '#d8a8a0'); R(x + w - 3, y, 3, h, '#d8a8a0'); R(x + (w >> 1), y, 1, h, m); R(x - 2, y + h + 1, w + 4, 1, lt(m, .4)); };
  const salon = x => {
    const c = '#5f9088', m = '#e8d4ac', o = '#3f6a66';
    for (const [a, b, h] of [[74, -66, 66], [66, -80, 14], [54, -92, 12]]) { R(x + a, b, 5, h, LAC.madera); R(x + a + 4, b, 1, h, LAC.maderaO); } // canto de tabla cruda
    tabla(x, -66, 74, 66, c); tabla(x + 8, -80, 58, 14, c); tabla(x + 20, -92, 34, 12, c);
    for (const [a, y, w] of [[-2, -67, 11], [65, -67, 11], [6, -82, 15], [53, -82, 15], [18, -94, 38]]) { R(x + a, y, w, 2, m); R(x + a, y + 2, w, 1, o); }
    EB(x + 31, -91, 13, 10, m); EB(x + 33, -89, 8, 6, '#d88a4a'); PG([[x + 40, -86], [x + 43, -89], [x + 43, -83]], '#d88a4a'); P(x + 35, -87, IK); // la sardina de la casa
    R(x + 9, -79, 56, 14, '#5a2f3a'); R(x + 9, -79, 56, 1, m); R(x + 9, -66, 56, 1, m); txt('SALOON', x + 37, -77, '#ffd98a', 2, .5);
    ventana(x + 9, -59, 13, 13, m); ventana(x + 30, -59, 14, 13, m); ventana(x + 52, -59, 13, 13, m);
    PG([[x - 4, -33], [x + 2, -41], [x + 72, -41], [x + 78, -33]], '#a8605a'); for (let i = 0; i < 11; i++) R(x + 3 + i * 7, -40 + (i % 2), 1, 7, '#8a4a50'); R(x - 4, -33, 82, 2, m); R(x, -31, 74, 3, dk(c, .3)); // alero
    R(x + 27, -28, 20, 28, '#3a2638'); R(x + 26, -29, 22, 1, m); for (const a of [0, 1]) { const q = x + 28 + a * 9; R(q, -21, 9, 13, '#c98a50'); R(q + 1, -19, 7, 3, '#94603c'); R(q + 1, -14, 7, 3, '#94603c'); R(a ? q : q + 8, -21, 1, 13, '#7a4a34'); } // puertas vaivén
    ventana(x + 8, -23, 13, 13, m); ventana(x + 53, -23, 13, 13, m);
    for (const q of [x, x + 70]) { R(q, -31, 4, 31, m); R(q + 3, -31, 1, 31, '#b89a7a'); R(q - 1, -29, 6, 1, '#b89a7a'); }
    R(x - 2, -2, 78, 2, '#94603c'); R(x - 2, -2, 78, 1, '#c98a50');
  };
  const banco = x => {
    const c = '#d8b894', m = '#f0dcb8', o = '#a87e6a';
    R(x + 52, -62, 5, 62, LAC.madera); R(x + 56, -62, 1, 62, LAC.maderaO); PG([[x + 1, -62], [x + 30, -80], [x + 59, -62]], LAC.madera);
    PG([[x - 3, -62], [x + 26, -80], [x + 55, -62]], m); PG([[x + 5, -63], [x + 26, -77], [x + 47, -63]], o); EB(x + 21, -73, 10, 9, '#ffd98a'); EB(x + 23, -71, 6, 5, '#c98a50'); // moneda
    R(x, -62, 52, 62, c); R(x - 3, -62, 58, 2, m); R(x, -60, 52, 14, '#6a4458'); txt('BANCO', x + 26.5, -58, '#ffe6b0', 2, .5); R(x - 2, -46, 56, 2, m); R(x, -44, 52, 1, o);
    R(x + 15, -36, 22, 36, '#4a3448'); EB(x + 15, -33, 22, 22, '#8c8498'); EB(x + 18, -30, 16, 16, '#b8b0bc'); EB(x + 23, -25, 6, 6, '#5a546e'); L(x + 26, -29, x + 26, -16, '#5a546e'); L(x + 19, -22, x + 32, -22, '#5a546e'); R(x + 15, -11, 22, 11, '#8c8498'); R(x + 15, -11, 22, 1, '#5a546e'); // la puerta de caja fuerte
    for (const q of [2, 10, 37, 45]) { R(x + q, -44, 5, 42, m); R(x + q + 4, -44, 1, 42, '#c0a084'); R(x + q - 1, -44, 7, 2, '#fbeccc'); R(x + q - 1, -5, 7, 3, '#c0a084'); }
    R(x - 2, -2, 56, 2, o);
  };
  const perfil = x => { // el hotel visto de costado: no es más que una tabla
    L(x + 4, -62, x + 25, -1, LAC.maderaO, 2); L(x + 4, -34, x + 14, -34, LAC.maderaO, 2); L(x + 4, -3, x + 25, -3, LAC.maderaO, 2);
    R(x, -84, 4, 84, LAC.madera); R(x + 3, -84, 1, 84, LAC.maderaO); R(x, -84, 1, 84, '#b86a78'); R(x - 4, -86, 9, 3, '#e8d4ac'); R(x - 3, -64, 4, 2, '#e8d4ac'); R(x - 3, -34, 4, 2, '#e8d4ac'); for (const y of [-76, -52, -24]) P(x + 2, y, LAC.maderaC);
    R(x - 22, -58, 22, 1, '#5a3a3a'); R(x - 19, -57, 1, 2, '#5a3a3a'); R(x - 4, -57, 1, 2, '#5a3a3a'); R(x - 23, -55, 22, 9, '#b86a78'); txt('HOTEL', x - 12, -53, CR, 1, .5);
    EB(x + 17, -7, 13, 7, '#a8927a'); EB(x + 18, -7, 8, 3, '#c0aa8e'); R(x + 22, -9, 2, 3, '#a8927a');
  };
  const VX = 344, VY = -31; // centro del ventilador
  const pajas = a => S([17, 2], [17, 2], () => { // planta rodadora: maraña de ramas con puntas sueltas, girada a
    const c = 8, pt = (q, r) => [c + cos(q + a) * r, c + sin(q + a) * r];
    EB(1, 1, 15, 15, '#7a4a26'); for (let i = 0; i < 9; i++) { const q = i * PI / 4.5, [x, y] = pt(q, 6), [u, v] = pt(q + .5, 9.4); L(x, y, u, v, i % 2 ? '#c88c44' : '#a06a34'); }
    for (let i = 0; i < 7; i++) { const p = [0, .5, 1, 1.5, 2].map(k => pt(i * PI / 3.5 + k, 2.2 + i % 3 + k * 2.1)); for (let k = 0; k < 4; k++) L(...p[k], ...p[k + 1], ['#e8b868', '#c88c44', '#f8dc98'][i % 3]); }
  });
  const barriles = () => S(34, 28, () => {
    for (const x of [1, 18]) { R(x + 1, 4, 13, 24, '#b06a3c'); R(x, 8, 15, 16, '#b06a3c'); R(x + 2, 4, 3, 24, '#d08a50'); R(x + 11, 4, 2, 24, '#84482e'); R(x + 7, 4, 1, 24, '#84482e'); for (const y of [7, 22]) { R(x, y, 15, 2, '#6a6484'); R(x + 2, y, 3, 1, '#b8b4cc'); } }
    EB(4, 11, 9, 8, CR); EB(5, 13, 5, 4, '#5a8ab0'); PG([[9, 15], [12, 12], [12, 18]], '#5a8ab0'); EB(21, 11, 9, 8, CR); EB(22, 13, 5, 4, '#5a8ab0'); PG([[26, 15], [29, 12], [29, 18]], '#5a8ab0');
    R(0, 0, 34, 4, '#d89a5c'); R(0, 0, 34, 1, CREAM); R(0, 3, 34, 1, '#8a5232'); P(3, 2, '#8a5232'); P(30, 2, '#8a5232');
  });
  const pinta = { piel: '#c98a5c', ropa: '#7fa8c0', pan: '#e8e0d0', gorra: '#f4ecd8' }, vent = { piel: '#f6c9a0', ropa: '#d8a83a', pan: '#4a5a86', gorra: '#c84a50', pelo: '#7a4028' };
  SET.oeste = {
    w: 380, n: ['Duelo de bigotes', 'Whisker Showdown', 'Duelo de bigodes'],
    fondo(w) {
      const X = 26, W2 = 312, H2 = 116; puntal(X - 1, 70, -1);
      bastidor(X, -H2, W2, H2, ciel[4]); for (let i = 0; i < 4; i++) { R(X, -H2 + i * 18, W2, 18, ciel[i]); for (let x = 0; x < W2; x += 12) R(X + x, -H2 + i * 18 + 18, 6 + (x * 7 + i * 5) % 6, 1 + (x + i) % 2, ciel[i]); } // franjas de pincel
      EB(153, -110, 56, 56, '#eebd80'); EB(159, -104, 44, 44, '#f8dc9c'); EB(164, -99, 34, 34, (i, j) => i < 21 + [0, 3, 1, 4, 2][(j >> 1) % 5] ? '#fdeebc' : (i + j) % 8 === 0 ? '#e0c8a0' : '#f3e2c4'); // sol a medio pintar: a la derecha todavía se ve la tela cruda
      for (const [x, y, a] of [[112, -100, 26], [118, -103, 14], [218, -96, 30], [226, -99, 16]]) R(x, y, a, 3, '#f0c088');
      PG([[120, 0], [128, -44], [132, -46], [156, -46], [160, -43], [170, 0]], '#cc8468'); PG([[186, 0], [198, -58], [218, -58], [222, -55], [240, 0]], '#cc8468'); // mesetas lejanas
      for (const [x, y, a] of [[127, -38, 33], [125, -30, 38], [195, -48, 30], [193, -38, 36]]) R(x, y, a, 2, '#bc7260');
      PG([[X, 0], [X, -22], [140, -22], [160, -16], [200, -14], [240, -20], [X + W2, -26], [X + W2, 0]], '#dca468'); PG([[150, -15], [186, -14], [216, 0], [120, 0]], '#e8ba80'); // la calle pintada
      for (let x = X + 40; x < X + W2; x += 52) R(x, -H2, 1, H2, '#00000012'); // paños de tela
      puntal(133, 50); salon(34); puntal(302, 46); banco(226); perfil(306);
      // la escalera del pintor
      { const x = 196; L(x + 2, -62, x - 5, 0, '#b88a50', 2); L(x + 9, -62, x + 16, 0, '#94683c', 2); for (let i = 1; i < 8; i++) R(x + 2 - i, -62 + i * 8, 9 + i * 2, 1, '#d8b070'); R(x, -64, 13, 3, '#d8b070'); }
      // los dos duelistas, con la banana al cinto
      gente(156, 0, { ropa: '#b8504a', pan: '#5a4a6a', vaq: '#d8b078', cinta: '#8a4a3a', bigote: 1, cinto: '#4a3228' }); PG([[150, -7], [153, -15], [160, -15], [163, -7]], '#c85a50'); R(151, -9, 11, 1, '#f0d08a'); R(152, -12, 9, 1, '#5fa098');
      gente(218, 0, { ropa: '#4a4260', pan: '#6a5a50', vaq: '#3e3650', cinta: '#d85a5a', bigote: 1, cinto: '#d8a050', pelo: '#2b2028' }, -1); P(216, -12, '#ffd98a'); R(215, -11, 3, 1, '#ffd98a'); P(216, -10, '#ffd98a');
      // ventilador: tambor, pie y ruedas
      const a = VX, b = VY; PG([[a - 8, 0], [a - 1, -14], [a + 9, -14], [a + 17, 0]], '#5a546e'); PG([[a - 2, -3], [a + 1, -11], [a + 7, -11], [a + 11, -3]], '#352f48'); R(a - 10, -4, 29, 2, '#8a86a0'); EB(a - 10, -5, 6, 6, '#241c30'); EB(a + 13, -5, 6, 6, '#241c30');
      EB(a - 1, b - 25, 26, 51, '#a8843a'); R(a, b - 25, 11, 51, '#d8a83a'); R(a, b - 25, 11, 3, '#f0c860'); R(a, b + 22, 11, 4, '#a8843a'); EB(a - 13, b - 25, 26, 51, '#f0c860'); EB(a - 11, b - 22, 22, 45, '#2e2840'); R(a + 14, b - 3, 8, 7, '#5a546e');
      if (!SET.enJuego) g.drawImage(SET.oeste.pieza.f(), SET.oeste.pieza.x, -30 + 1);
    },
    piso(w, h) {
      pisoEstudio(w, h, 0, 'OESTE'); R(0, 0, w, 19, '#d09a60'); // arena volcada sobre el cemento
      for (let x = 0; x < w; x += 6) { const k = 2 + rd(3 + sin(x * .09) * 3 + sin(x * .23) * 2); R(x, 19, 6, k, '#d09a60'); R(x, 18 + k, 6, 1, '#a87448'); }
      R(0, 0, w, 3, '#ffe2a8'); R(0, 3, w, 1, '#a87448'); for (let x = 0; x < w; x += 9) { R(x + (x * 7) % 5, 6 + (x * 5) % 11, 3, 1, x % 2 ? '#e4b47a' : '#b88050'); }
      for (const x of [156, 218]) { L(x - 4, 6, x + 4, 12, LAC.rojo, 2); L(x + 4, 6, x - 4, 12, LAC.rojo, 2); } // marcas de cinta
      cable(w, 30, LAC.cable); for (let x = 60; x < w; x += 130) { const y = 30 + rd(sin(x * .05) * 2 + sin(x * .021) * 2); R(x, y - 3, 5, 7, LAC.cinta); R(x, y + 3, 5, 1, '#c89a20'); }
    },
    obst: [
      { x: 90, f: () => S(13, 14, () => { R(5, 0, 4, 12, '#4f9a5a'); R(0, 3, 3, 5, '#4f9a5a'); R(0, 7, 5, 2, '#4f9a5a'); R(10, 2, 3, 5, '#4f9a5a'); R(9, 6, 4, 2, '#4f9a5a'); R(5, 0, 1, 11, '#8ad07a'); R(0, 3, 1, 5, '#8ad07a'); R(10, 2, 1, 4, '#8ad07a'); R(8, 1, 1, 5, '#d8b080'); R(8, 8, 1, 4, '#d8b080'); P(7, 3, CR); P(7, 6, CR); P(7, 9, CR); R(5, -1, 3, 1, '#ff7a9a'); R(2, 12, 10, 2, '#b8844e'); R(2, 12, 10, 1, '#d8a86c'); }) },
      { x: 268, f: () => S(20, 13, () => { R(0, 0, 20, 13, '#e0ac48'); R(0, 0, 20, 2, '#ffe08a'); R(0, 11, 20, 2, '#b07c30'); for (let i = 0; i < 16; i++) R((i * 7) % 17, 3 + (i * 5) % 8, 3, 1, i % 2 ? '#f4cc68' : '#b88434'); for (const x of [5, 13]) { R(x, 0, 2, 13, '#b8483e'); P(x, 1, '#f08a70'); } }) },
      { x: 312, y: 0, f: t => pajas(-(fl(t * 8) % 8) * PI / 4) }
    ],
    pieza: { x: 110, f: barriles },
    vivo(w, t) {
      const n = rd(t * 11 / PI * 32) % 32; // aspas: 32 cuadros por media vuelta (a la media vuelta se repite el dibujo)
      pon('aspas' + n, VX - 14, VY - 25, 28, 51, () => {
        const a = -n * PI / 32; for (let i = 0; i < 4; i++) { const p = a + i * PI / 2, q = p + .75; PG([[VX, VY], [VX + cos(p) * 9, VY + sin(p) * 20], [VX + cos(q) * 9, VY + sin(q) * 20]], i % 2 ? '#c8c4d8' : '#9a96b0'); }
        EB(VX - 3, VY - 5, 6, 10, '#e8455a'); R(VX - 11, VY - 9, 22, 1, '#e8c060'); R(VX - 11, VY + 9, 22, 1, '#e8c060'); R(VX, VY - 22, 1, 17, '#e8c060'); R(VX, VY + 5, 1, 17, '#e8c060');
      });
      for (const [y, c, f] of [[-16, '#ff7a7a', 0], [2, '#8adcd0', 2], [17, '#ff7a7a', 4]]) for (let i = 0; i < 4; i++) R(VX - 15 - i * 3, VY + y + rd(sin(t * 14 - i * 1.3 + f) * (i * .6)), 3, 2, c); // cintas al viento
      for (let i = 0; i < 9; i++) { const q = (t * (60 + i * 7) + i * 47) % 190; R(VX - 18 - q, -2 - (i * 5) % 9 - (q * .02), 2 + i % 2, 1, '#f8dca4'); } // arena que vuela
      // operario del ventilador, empujando para que no se le escape
      const e = rd(sin(t * 9) * .6); pon('vent' + e, 360, -30, 24, 32, () => { gente(373, 0, vent, -1); brazo([[371, -14], [367, -15 + e]], vent.ropa, vent.piel); brazo([[372, -11], [366, -11 + e]], '#b8882a', vent.piel); });
      // pintor en la escalera, dándole una mano al sol
      const r = rd(sin(t * 3) * 5); pon('pinta' + r, 182, -94, 36, 36, () => {
        gente(202, -63, pinta, -1); R(200, -76, 5, 7, '#f4ecd8'); P(201, -74, '#f8dc9c'); P(203, -72, '#cf7f68');
        const y = -84 + r; brazo([[199, -76], [195, -78 + (r >> 1)]], pinta.ropa, pinta.piel); L(195, -78 + (r >> 1), 190, y + 2, '#94683c'); R(186, y - 1, 4, 7, '#ffe9a0'); R(186, y - 1, 1, 7, '#fff8d8'); R(209, -67, 5, 5, '#8a86a0'); R(209, -68, 5, 1, '#fdeebc'); L(206, -62, 210, -67, '#8a86a0');
      });
      // manos nerviosas de los duelistas y bananas
      const k = fl(t * 6) % 7 === 0 ? 1 : 0; pon('manos' + k, 156, -18, 62, 18, () => { brazo([[160, -13], [163, -9 - k]], '#a04440'); R(163, -9 - k, 2, 4, '#ffd84a'); R(164, -11 - k, 2, 3, '#ffd84a'); P(165, -12 - k, '#7a5230'); brazo([[213, -13], [211, -9 - k]], '#3e3650'); R(210, -9 - k, 2, 4, '#ffd84a'); R(209, -11 - k, 2, 3, '#ffd84a'); P(209, -12 - k, '#7a5230'); });
    }
  };

  /* ==================== EL GORILA A CUERDA ==================== */
  const F = '#6a5070', FO = '#4c3854', FC = '#8a6e8c', PI2 = '#e4bc9c', PO = '#c4947c';
  const edif = (x, w, h, c, k = 0) => { // edificio de maqueta
    R(x, -h, w, h, c); R(x + w - 3, -h, 3, h, dk(c, .18)); R(x - 1, -h - 2, w + 2, 2, lt(c, .35)); R(x, -h, w, 1, dk(c, .25));
    for (let y = -h + 5, j = 0; y < -9; y += 7, j++) for (let q = x + 3, i = 0; q < x + w - 5; q += 5, i++) R(q, y, 3, 4, (i * 3 + j * 5 + k) % 4 ? dk(c, .42) : '#ffe2a0');
    R(x + (w >> 1) - 3, -6, 5, 6, dk(c, .5)); 
  };
  const tanque = (x, y) => { R(x + 1, y - 4, 1, 4, '#6a4a44'); R(x + 7, y - 4, 1, 4, '#6a4a44'); R(x, y - 11, 9, 7, '#a87058'); R(x, y - 8, 9, 1, '#7a4c42'); PG([[x - 1, y - 11], [x + 4.5, y - 15], [x + 10, y - 11]], '#7a4c42'); };
  const engr = (r, n, a, c) => { const m = r * 2 + 1; return EB(0, 0, m, m, (i, j) => { const u = i - r, v = j - r, q = Math.hypot(u, v); if (q < 1.3) return '#3a2c44'; if (q > r - 1.4) return cos(Math.atan2(v, u) * n + a) > -.1 ? c : null; return q > r - 2.6 ? c : lt(c, .3); }); };
  const avion = (c, k) => { // avioncito de juguete, mira a la izquierda. Caja 24x13
    R(6, 0, 13, 2, lt(c, .3)); R(8, 2, 1, 3, IK); R(16, 2, 1, 3, IK); PG([[2, 5], [16, 4], [24, 6], [24, 8], [14, 10], [2, 10]], c); R(2, 8, 13, 2, dk(c, .2)); R(21, 1, 3, 6, lt(c, .3)); R(5, 9, 14, 2, lt(c, .3)); EB(10, 2, 5, 4, '#f4ecd8'); P(11, 3, IK); EB(9, 11, 3, 2, IK); R(1, 6, 2, 3, '#f4d060'); R(0, k ? 2 : 5, 1, k ? 10 : 5, '#f4ecd8'); EB(16, 5, 4, 4, '#f4ecd8'); 
  };
  const puente = () => S(58, 40, () => {
    for (const x of [4, 46]) { R(x, 6, 8, 34, '#b86a5a'); R(x, 6, 2, 34, '#dc9078'); R(x + 6, 6, 2, 34, '#8c4a48'); R(x + 3, 12, 2, 10, '#5a3440'); R(x + 3, 26, 2, 8, '#5a3440'); R(x - 2, 37, 12, 3, '#8c4a48'); R(x - 2, 37, 12, 1, '#dc9078'); }
    for (let i = 0; i < 34; i++) { const y = 26 - rd(sin((i + .5) / 34 * PI) * 15); R(12 + i, y, 1, 3, '#b86a5a'); R(12 + i, y, 1, 1, '#dc9078'); if (i % 6 === 3) R(12 + i, 7, 1, y - 7, '#8c4a48'); }
    R(0, 0, 58, 7, '#d8a088'); R(0, 0, 58, 1, CREAM); R(0, 5, 58, 2, '#8c4a48'); for (let x = 3; x < 56; x += 6) R(x, 2, 3, 2, '#a86458');
  });
  const mandos = { piel: '#8f5a3c', ropa: '#3f8a86', pan: '#4a4260', auric: '#ffd23a', pelo: '#2b2028' }, tira = { piel: '#f6c9a0', ropa: '#c8604a', pan: '#4a5a86', gorra: '#4a78a8' }, plum = { piel: '#e2a877', ropa: '#8a78b8', pan: '#5a4a50', pelo: '#a85a30' };
  const pose = t => sin(t * 1.6); // la palanca y el brazo van juntos
  SET.mono = {
    w: 380, n: ['Gorila a cuerda', 'Wind-Up Gorilla', 'Gorila de corda'],
    fondo(w) {
      const X = 28, W2 = 322, H2 = 112;
      bastidor(X, -H2, W2, H2, '#e8d6ac'); ['#6a98ac', '#86aeb4', '#a6c2b8', '#c8d0b4'].forEach((c, i) => { R(X, -H2 + i * 20, W2, 20, c); for (let x = 0; x < W2; x += 12) R(X + x, -H2 + i * 20 + 20, 6 + (x * 7 + i * 3) % 6, 1 + (x + i) % 2, c); });
      for (const [x, y, k] of [[44, -92, 1], [246, -98, 1], [300, -78, 0]]) { EB(x, y, 30, 9, '#d8dcc8'); EB(x + 6, y - 5, 16, 12, '#d8dcc8'); if (k) EB(x + 18, y - 2, 18, 9, '#d8dcc8'); }
      for (let i = 0, x = X; x < X + W2; i++) { const a = min(9 + (i * 7) % 9, X + W2 - x), h = 34 + (i * 23) % 31; R(x, -h, a, h, '#94b0ac'); if (i % 3 === 0) R(x + (a >> 1), -h - 6, 1, 6, '#94b0ac'); x += a; } // horizonte pintado
      for (let x = X + 46; x < X + W2; x += 54) R(x, -H2, 1, H2, '#00000012');
      // riel de donde cuelgan los aviones, sobre dos pies de hierro
      for (const x of [16, 356]) { R(x, -120, 3, 120, LAC.hierro); R(x, -120, 1, 120, LAC.hierroC); R(x - 5, -2, 13, 2, LAC.hierroO); L(x - 5, -2, x + 1, -14, LAC.hierroO); L(x + 7, -2, x + 1, -14, LAC.hierroO); } R(12, -122, 352, 3, LAC.hierro); R(12, -122, 352, 1, LAC.hierroC);
      // la ciudad en miniatura
      edif(36, 26, 58, '#c08a80', 1); tanque(44, -60); edif(60, 22, 40, '#d8c49c', 2); edif(84, 28, 50, '#8a90a8', 3); edif(114, 24, 34, '#cc9c78', 0); R(122, -42, 1, 6, '#5a546e'); R(119, -42, 7, 1, '#5a546e');
      edif(243, 18, 46, '#a88aa0', 2); edif(263, 27, 62, '#d8c49c', 1); tanque(271, -64); edif(292, 24, 44, '#8a90a8', 0); edif(318, 26, 56, '#c08a80', 3);
      // el rascacielos
      const cx = 198, c = '#e4cca8', piso = (a, y, h, k) => { R(cx - a, -y - h, a * 2, h, c); R(cx + a - 4, -y - h, 4, h, dk(c, .18)); R(cx - a - 1, -y - h - 2, a * 2 + 2, 2, lt(c, .4)); R(cx - a, -y - h, a * 2, 1, dk(c, .25)); for (let i = 0; i * 6 < a * 2 - 9; i++) for (let j = 0; j * 7 < h - 7; j++) R(cx - a + 4 + i * 6, -y - h + 4 + j * 7, 3, 5, (i * 3 + j * 5 + k) % 4 ? '#94786e' : '#fff0b8'); };
      piso(17, 78, 20, 3); piso(28, 40, 38, 2); piso(42, 0, 40, 1); R(cx - 8, -106, 16, 6, c); R(cx + 5, -106, 3, 6, dk(c, .2)); R(cx - 9, -107, 18, 1, lt(c, .4)); PG([[cx - 4, -107], [cx, -117], [cx + 4, -107]], '#c08a80');
      R(cx - 9, -13, 18, 13, '#6a4a58'); R(cx - 7, -11, 6, 11, '#ffe2a0'); R(cx + 1, -11, 6, 11, '#ffe2a0'); R(cx - 12, -15, 24, 2, '#c08a80');
      // el gorila, de espaldas y mirando para atrás
      const m = 170; EB(m - 20, -63, 22, 21, FO); EB(m + 3, -63, 24, 21, FO); EB(m - 18, -63, 18, 18, F); EB(m + 5, -63, 20, 18, F);
      for (const q of [m - 14, m + 9]) { EB(q, -48, 18, 7, PO); EB(q, -48, 17, 5, PI2); }
      TL([[m + 18, -84], [m + 32, -88], [m + 37, -76]], FO, 12); TL([[m + 18, -86], [m + 32, -90], [m + 37, -78]], F, 11); EB(m + 30, -79, 14, 11, PI2); for (const q of [33, 37, 41]) R(m + q, -73, 1, 5, PO); // brazo que se agarra
      EB(m - 25, -98, 50, 48, FO); EB(m - 25, -99, 48, 46, F); EB(m - 20, -98, 18, 8, FC);
      for (let i = 0; i < 7; i++) { const a = PI * (.62 + i * .13); PG([[m + cos(a) * 22, -76 + sin(a) * 19], [m + cos(a) * 27, -74 + sin(a) * 22], [m + cos(a + .16) * 22, -76 + sin(a + .16) * 19]], F); }
      R(m - 15, -83, 30, 26, '#b8a890'); R(m - 15, -83, 30, 1, '#e0d4b8'); R(m - 13, -81, 26, 22, '#2e2238'); for (const [a, b] of [[-15, -83], [13, -83], [-15, -59], [13, -59]]) R(m + a, b, 2, 2, '#8a7a70'); PG([[m + 15, -83], [m + 24, -80], [m + 24, -56], [m + 15, -57]], '#9a8a7c'); PG([[m + 16, -81], [m + 22, -79], [m + 22, -59], [m + 16, -60]], F); // tapa abierta de la espalda
      EB(m - 21, -112, 9, 10, F); EB(m + 11, -112, 9, 10, F); EB(m - 19, -110, 5, 6, PI2); EB(m + 13, -110, 5, 6, PI2); EB(m - 15, -120, 29, 32, F); EB(m - 9, -121, 16, 7, FC);
      EB(m - 15, -112, 11, 12, PI2); EB(m - 5, -112, 11, 12, PI2); EB(m - 17, -104, 25, 14, PI2); EB(m - 16, -94, 23, 4, PO); EB(m - 16, -96, 23, 4, PI2);
      EB(m - 13, -110, 7, 8, '#fffaf0'); EB(m - 3, -110, 7, 8, '#fffaf0'); R(m - 7, -102, 2, 1, FO); R(m - 4, -102, 2, 1, FO); R(m - 11, -98, 13, 1, FO); P(m - 12, -99, FO); P(m + 2, -99, FO); R(m - 8, -97, 7, 2, '#c85a68'); R(m - 6, -98, 3, 1, '#fffaf0');
      R(m - 15, -91, 30, 4, '#c8504e'); R(m - 15, -91, 30, 1, '#e87a68'); R(m + 15, -89, 6, 11, '#c8504e'); R(m + 15, -79, 6, 1, '#f0c878'); // bufanda
      // consola de palancas, con la manguera que sube al gorila
      TL([[94, -3], [138, -3], [150, -5], [150, -40], [156, -58]], LAC.cable, 2); R(74, -11, 24, 11, '#5a546e'); PG([[72, -11], [75, -16], [98, -16], [100, -11]], '#8a86a0'); R(74, -11, 24, 1, '#352f48'); R(77, -8, 8, 5, '#352f48'); R(78, -7, 6, 1, '#8adcb0'); R(78, -5, 4, 1, '#8adcb0'); for (let i = 0; i < 3; i++) R(88 + i * 3, -7, 2, 2, ['#e8455a', '#ffd23a', '#8adcb0'][i]);
      // escalerita de la que quita el polvo
      L(248, -26, 244, 0, '#b88a50', 2); L(256, -26, 260, 0, '#94683c', 2); for (let i = 1; i < 4; i++) R(248 - i, -26 + i * 7, 9 + i * 2, 1, '#d8b070'); R(246, -28, 13, 3, '#d8b070');
      if (!SET.enJuego) g.drawImage(SET.mono.pieza.f(), SET.mono.pieza.x, -41);
    },
    piso(w, h) {
      pisoEstudio(w, h, 0, 'GORILA'); R(0, 0, w, 14, '#6a6880'); R(0, 0, w, 3, '#f0e4cc'); R(0, 3, w, 1, '#46425c'); for (let x = 7; x < w; x += 14) R(x, 0, 1, 3, '#c4b4a4'); // vereda y calle de maqueta
      for (let x = 4; x < w; x += 18) R(x, 8, 9, 1, '#f0d48a'); for (let x = 176; x < 210; x += 6) R(x, 5, 3, 8, '#d8d0d0');
      R(0, 14, w, 6, LAC.madera); R(0, 14, w, 1, LAC.maderaC); R(0, 19, w, 1, LAC.maderaO); for (let x = 30; x < w; x += 76) { R(x, 15, 1, 4, LAC.maderaO); P(x - 3, 17, LAC.maderaO); P(x + 3, 17, LAC.maderaO); } R(0, 20, w, 5, '#332c46'); for (let x = 12; x < w; x += 76) { R(x, 20, 5, 7, LAC.maderaO); R(x, 20, 2, 7, LAC.madera); } // canto de la mesa de la maqueta
      cable(w, 32, LAC.cable);
    },
    obst: [
      { x: 122, f: () => S(20, 13, () => { PG([[4, 5], [6, 0], [14, 0], [17, 5]], '#f0b830'); R(0, 4, 20, 7, '#ffcf3a'); R(0, 4, 20, 1, '#fff0a0'); R(6, 1, 3, 4, '#a8e0f0'); R(11, 1, 3, 4, '#a8e0f0'); for (let x = 1; x < 19; x += 2) P(x, 7 + (x >> 1) % 2, IK); R(8, -1, 4, 1, CR); R(18, 6, 2, 2, '#fff8d8'); R(0, 6, 1, 2, '#e8455a'); R(0, 10, 20, 1, '#c08a20'); for (const x of [3, 13]) { EB(x, 8, 5, 5, '#2b2440'); P(x + 2, 10, '#c9c4d6'); } }) },
      { x: 214, f: () => S(13, 14, () => { for (const [a, b] of [[1, 0], [5, 0], [8, 0]]) { R(a + 1, b, 1, 2, '#7a5230'); R(a, b + 1, 3, 6, '#ffd84a'); R(a, b + 1, 1, 6, '#fff0a0'); } R(0, 5, 13, 9, '#c08a50'); R(0, 5, 13, 1, '#e8b878'); R(0, 9, 13, 1, '#8a5a34'); R(0, 5, 2, 9, '#d8a468'); R(11, 5, 2, 9, '#a87040'); R(0, 13, 13, 1, '#8a5a34'); }) },
      { x: 296, y: 48, f: t => { const s = S(24, 13, () => avion('#d8504e', fl(t * 14) % 2)); return draw(26, 71, () => { L(9, 0, 9, 57, '#fff4dc'); L(18, 0, 18, 57, '#fff4dc'); g.drawImage(s, 0, 56); }); } }
    ],
    pieza: { x: 284, f: puente },
    vivo(w, t) {
      const q = pose(t), m = 170;
      // engranajes de la espalda
      const k = fl(t * 8) % 8; pon('engr' + k, m - 13, -81, 25, 23, () => { g.drawImage(draw(15, 15, () => engr(7, 9, k * PI / 4, '#e0a848')), m - 13, -80); g.drawImage(draw(11, 11, () => engr(5, 7, -k * PI / 4, '#a8a4bc')), m + 1, -81); g.drawImage(draw(11, 11, () => engr(5, 7, -k * PI / 4, '#d87858')), m - 1, -70); });
      const mx = rd(-1 - q), pe = t % 3.7 < .14; if (pe) { R(m - 13, -110, 7, 8, PI2); R(m - 3, -110, 7, 8, PI2); R(m - 12, -106, 5, 1, FO); R(m - 2, -106, 5, 1, FO); } else for (const a of [-11, -1]) { R(m + a + mx, -108, 3, 4, IK); P(m + a + mx, -108, '#fff'); } // ojos: siguen a la mano
      { const a = rd(3 + abs(cos(t * 2.2)) * 7), x = m - 41, y = -64, c = '#f0c050'; pon('llave' + a, x - 1, y - 12, 22, 26, () => { R(m - 32, y - 1, 10, 3, '#c08a30'); R(m - 32, y - 1, 10, 1, c); EB(x, y - a, 10, a + 1, c); EB(x, y, 10, a + 1, '#d8a03c'); if (a > 5) { EB(x + 3, y - a + 3, 4, a - 5, '#a8c4b8'); EB(x + 3, y + 3, 4, a - 5, '#a8c4b8'); } }); } // la llave de la cuerda
      // brazo libre, movido desde la consola
      const ex = m - 40, ey = rd(-86 + q * 3), hx = rd(ex - 2 + q * 7), hy = rd(ey - 19 - abs(q) * -2);
      pon('brazo' + ey + ',' + hx + ',' + hy, 108, -122, 56, 54, () => {
        TL([[m - 17, -86], [ex, ey + 1], [hx, hy + 3]], FO, 12); TL([[m - 17, -87], [ex, ey - 1], [hx, hy + 2]], F, 10); EB(ex - 4, ey - 4, 8, 8, '#a8a4bc'); EB(ex - 2, ey - 2, 4, 4, '#5a546e');
        for (const a of [-6, -2, 2]) R(hx + a, hy - 10, 3, 7, PI2); R(hx + 6, hy - 4, 4, 3, PI2); EB(hx - 7, hy - 6, 14, 11, PI2); R(hx - 3, hy - 2, 6, 1, PO);
      });
      // aviones en sus hilos
      const pl = (x, y, c, n) => { R(x + 9, -120, 1, y + 121, '#f4ecd8'); R(x + 17, -120, 1, y + 121, '#f4ecd8'); const a = fl(t * 14) % 2; g.drawImage(memo['avion' + n + a] ??= draw(24, 13, () => avion(c, a)), x, y); };
      pl(rd(78 + sin(t * .9) * 5), rd(-92 + sin(t * 1.7) * 3), '#c87850', 1); pl(rd(236 + sin(t * .8 + 2) * 6), rd(-94 + cos(t * 1.4) * 3), '#4f8a9a', 2);
      // operario de las palancas
      const lx = rd(80 + q * 4), l2 = rd(94 - q * 3); pon('mandos' + lx + ',' + l2, 58, -30, 46, 32, () => { gente(66, 0, mandos, 1); L(80, -16, lx, -24, '#d8d4e0'); EB(lx - 2, -27, 5, 5, '#e8455a'); L(94, -16, l2, -23, '#d8d4e0'); EB(l2 - 2, -26, 5, 5, '#ffd23a'); brazo([[68, -14], [73, -14], [lx - 3, -24]], mandos.ropa, mandos.piel); });
      // la que le pasa el plumero a la ciudad
      const p = rd(sin(t * 8) * 2); pon('plumero' + p, 244, -58, 34, 34, () => { gente(252, -27, plum, 1); brazo([[256, -40], [261, -43]], plum.ropa); L(262, -43, 266 + p, -48, '#7a5230'); EB(264 + p, -55, 8, 8, '#f0b8c8'); EB(265 + p, -55, 4, 4, '#fbdce4'); });
      // el que tira de los hilos
      const u = rd(sin(t * .9) * 3); R(361, -120, 1, 113, '#e8d4a8'); pon('hilos' + u, 356, -30, 24, 32, () => { gente(369, 0, tira, -1); R(361, -30, 1, 23, '#e8d4a8'); brazo([[367, -14], [361, -19 + u]], tira.ropa, tira.piel); brazo([[368, -12], [361, -13 - u]], '#a84c3c', tira.piel); });
    }
  };
  // cada obstaculo se dibuja una sola vez por cuadro de animacion
  for (const id of ['oeste', 'mono']) { const p = SET[id].pieza, f = p.f; let c; p.f = () => c ??= f(); }
  for (const [id, claves] of [['oeste', [() => 0, () => 0, t => fl(t * 8) % 8]], ['mono', [() => 0, () => 0, t => fl(t * 14) % 2]]]) SET[id].obst.forEach((o, i) => { const f = o.f, m = {}; o.f = t => m[claves[i](t)] ??= f(t); });
}
// Sets B: el tiburón mecánico en la pileta y la calle de lluvia del musical. y = 0 es el piso; hacia arriba, negativo.
{
  const memo = {}, una = (k, fn) => memo[k] || (memo[k] = fn());
  // hornea una vez lo que no cambia (en coordenadas del set, caja x,y,w,h) y después solo lo copia
  const horno = (k, x, y, w, h, fn) => g.drawImage(una(k, () => draw(w, h, () => { g.translate(-x, -y); fn(); })), x, y);
  const PIEL = ['#eec4a0', '#d8a078', '#b47c54', '#80543c'];
  // trabajador del estudio, 21 px de alto. x = borde del torso, y = pies. o.a: manos (desde el hombro); o.d: -1 mira a la izquierda
  const obrero = (x, y, o) => {
    const d = o.d || 1, sk = PIEL[o.s || 0], T = o.top, B = o.bot || '#3a4468', H = o.pelo || '#4a3228', X = (v, n = 1) => d > 0 ? x + v : x + 7 - v - n;
    const br = (a, c) => { const hx = d > 0 ? x + 3 + a[0] : x + 3 - a[0]; L(x + 3, y - 13, hx, y - 13 + a[1], c, 2); R(hx, y - 13 + a[1], 2, 2, sk); };
    if (o.a && o.a[1]) br(o.a[1], dk(T, .3));
    R(X(1, 2), y - 7, 2, 6, B); R(X(4, 2), y - 7, 2, 6, dk(B, .2)); R(X(1, 3), y - 1, 3, 1, o.pie || '#2b2440'); R(X(4, 3), y - 1, 3, 1, o.pie || '#2b2440');
    R(x, y - 15, 7, 9, T); R(X(0, 2), y - 15, 2, 9, dk(T, .18)); if (o.chal) { R(x, y - 15, 7, 2, o.chal); R(x, y - 11, 7, 1, o.chal); }
    EB(x, y - 21, 7, 7, sk); R(x, y - 21, 7, 2, H); R(X(0), y - 21, 1, 4, H); P(X(4), y - 18, INK); P(X(6), y - 18, INK);
    if (o.gorra) { R(x, y - 22, 7, 2, o.gorra); R(X(5, 4), y - 20, 4, 1, dk(o.gorra, .25)); } if (o.vincha) { R(x, y - 20, 7, 1, '#2b2440'); R(X(1, 2), y - 19, 2, 3, '#e8455a'); }
    if (o.a) br(o.a[0], dk(T, .1));
  };
  const escalera = (x, y, w, h) => { for (let j = 5; j < h; j += 6) R(x + 1, y - j, w - 2, 1, '#8a6a4a'); R(x, y - h, 2, h, '#b08a5c'); R(x + w - 2, y - h, 2, h, '#94704a'); };
  const rollo = (x, y, c) => { EB(x, y - 9, 13, 9, c); EB(x + 2, y - 8, 9, 6, dk(c, .35)); EB(x + 3, y - 7, 7, 4, c); EB(x + 5, y - 6, 3, 2, '#241c38'); };
  const bolsa = (x, y) => { EB(x, y - 7, 12, 7, '#8a7a68'); EB(x + 1, y - 7, 9, 4, '#a8947c'); R(x + 5, y - 9, 3, 3, '#6a5a50'); };
  const equis = (x, y, c) => { L(x, y, x + 5, y + 3, c); L(x + 5, y, x, y + 3, c); };

  /* ==================== EL TIBURÓN MECÁNICO ==================== */
  const A = { t0: 62, t1: 262 }; // paredes de la pileta
  const tiburon = k => una('tib' + k, () => draw(100, 80, () => {
    const G = '#6e86a4', GO = '#4e6484', GC = '#93aac0', BL = '#e4e0d4', BO = '#bcb8b4', q = k * 5; // q: cuánto se cierra la mandíbula
    PG([[62, 14], [94, 2], [85, 24], [84, 46], [70, 46]], GO); PG([[66, 15], [92, 4], [80, 26]], '#5c7494'); // aleta
    PG([[30, 30], [54, 34], [54, 56], [28, 56 - q]], '#7a2438'); PG([[22, 47 - q], [48, 42], [50, 54], [30, 54]], '#d86a7c'); // boca y lengua
    PG([[4, 25], [12, 14], [26, 6], [42, 3], [58, 8], [72, 22], [80, 44], [82, 70], [38, 70], [44, 52], [50, 37], [30, 32], [12, 32]], G); // cabeza y cuerpo
    PG([[70, 20], [80, 44], [82, 70], [72, 70], [71, 46], [60, 12]], GO); PG([[12, 14], [26, 6], [42, 3], [54, 7], [42, 6], [27, 9], [14, 17]], GC);
    PG([[5, 26], [14, 25], [34, 28], [50, 34], [50, 38], [30, 33], [12, 32]], BL); // labio
    for (let i = 0; i < 6; i++) PG([[12 + i * 6, 31 + (i >> 1)], [17 + i * 6, 31 + (i >> 1)], [14.5 + i * 6, 37 + (i >> 1)]], '#fffdf0');
    PG([[13, 50 - q], [18, 47 - q], [50, 44], [54, 54], [54, 70], [38, 70], [32, 62], [18, 57 - q]], BL); PG([[18, 57 - q], [34, 58], [46, 60], [46, 70], [38, 70], [32, 63]], BO); // mandíbula y panza
    for (let i = 0; i < 5; i++) { const e = q ? i * .7 : 0; PG([[16 + i * 6, 49 - q + e], [21 + i * 6, 49 - q + e], [18.5 + i * 6, 43 - q + e]], '#fffdf0'); }
    R(10, 21, 2, 1, INK); // hocico
    EB(27, 11, 13, 12, GO); EB(28, 12, 11, 10, '#fffdf0'); EB(29, 14, 6, 7, INK); R(30, 15, 2, 2, '#fff'); L(26, 10, 38, 12, GO, 2); // ojo de muñeco
    for (let i = 0; i < 3; i++) L(60 + i * 4, 28 + i * 2, 58 + i * 4, 38 + i * 2, GO); // branquias
    L(48, 5, 57, 24, '#5a7090'); for (const [x, y] of [[48, 9], [51, 15], [54, 21]]) P(x, y, '#d0dae4'); // costura de la chapa con remaches
    R(59, 45, 17, 16, '#c0a868'); R(60, 46, 15, 14, '#2a2440'); // tapa abierta: engranajes a la vista
    const eng = (x, y, r, c) => { E(x, y, r, r, c); for (const [a, b] of [[r + 1, 0], [-r - 1, 0], [0, r + 1], [0, -r - 1]]) P(x + a, y + b, c); E(x, y, 1, 1, '#2a2440'); }; eng(64, 51, 3, '#d8a040'); eng(71, 55, 3, '#a8a4b8'); R(70, 47, 3, 2, k ? '#e8455a' : '#8dff8a');
    PG([[76, 45], [82, 43], [82, 59], [76, 61]], GC); R(78, 48, 1, 9, GO);
    L(33, 57 - q, 49, 65, '#4a4660', 5); L(33, 57 - q, 41, 61, '#c8c8d8', 2); R(31, 55 - q, 4, 4, '#d8a040'); // pistón de la mandíbula
    EB(42, 33, 14, 14, '#4a4660'); EB(43, 34, 12, 12, '#a8a8bc'); EB(45, 36, 8, 8, '#6a6680'); EB(47, 38, 4, 4, GOLD); for (const [x, y] of [[48, 35], [48, 44], [44, 39], [53, 39]]) P(x, y, '#3a3650'); // bisagra
    for (let x = 38; x < 82; x += 6) PG([[x, 69], [x + 6, 69], [x + 3, 74]], x < 50 ? BO : G); R(42, 71, 36, 3, '#4a4660'); R(42, 71, 36, 1, '#a8a8bc'); R(50, 74, 20, 4, '#6a6680'); // donde termina la goma y empieza el fierro
  }));
  const bote = () => una('bote', () => draw(52, 50, () => { // el actor gato, temblando
    R(37, 6, 1, 32, '#7a5230'); PG([[38, 6], [38, 14], [49, 10]], '#e07858');
    R(18, 27, 11, 12, '#e8c04a'); R(18, 27, 2, 12, '#c89a38'); R(23, 28, 1, 10, '#b08430'); // piloto amarillo
    PG([[17, 18], [18, 12], [22, 17]], '#e8a060'); PG([[25, 17], [29, 12], [30, 18]], '#e8a060'); EB(16, 15, 15, 13, '#e8a060'); EB(19, 21, 8, 6, '#fff0dc'); EB(18, 18, 4, 5, '#fff'); EB(25, 18, 4, 5, '#fff'); R(20, 20, 2, 2, INK); R(27, 20, 2, 2, INK); P(23, 22, '#d86a7c'); EB(22, 24, 3, 3, '#7a2438');
    PG([[2, 35], [50, 35], [44, 47], [9, 47]], '#a84a40'); R(2, 35, 48, 2, '#f0dcc0'); R(6, 42, 40, 1, '#7c3438'); R(8, 45, 37, 1, '#7c3438');
  }));
  const ola = k => una('ola' + k, () => draw(252, 14, () => { for (let x = 0; x < 252; x++) { const u = (x % 28) / 28, h = rd(4 + 5 * Math.pow(.5 + .5 * sin(u * 2 * PI), 1.6)) - (k ? 0 : 1), c = k ? '#3f9cac' : '#2c7c94'; R(x, 13 - h, 1, h + 1, c); R(x, 13 - h, 1, 1, k ? '#e8f8f4' : '#6ab4c0'); if (k && h > 6) R(x, 14 - h, 1, 2, '#a8dce0'); } }));
  const buzo = k => una('buzo' + k, () => draw(34, 30, () => { // traje de goma, patas de rana y tubo
    R(9, 12, 5, 11, '#e0a83a'); R(9, 12, 2, 11, '#f0c860'); R(10, 10, 3, 2, '#8a86a0');
    obrero(14, 28, { s: 1, top: '#34405c', bot: '#34405c', chal: '#e07858', pie: '#e07858', pelo: '#34405c', a: [[8 + k, k - 1], [6, 2]] });
    R(13, 27, 5, 2, '#e07858'); R(18, 27, 8, 2, '#e88a68'); R(15, 9, 7, 4, '#2a5a7c'); R(16, 10, 5, 2, '#a8e4f0'); R(12, 5, 2, 8, '#e07858');
  }));
  const muelle = () => una('muelle', () => S(58, 40, (w, h) => {
    for (const x of [3, 26, 49]) { R(x, 6, 6, h - 6, '#8a5c38'); R(x, 6, 2, h - 6, '#b07c4c'); R(x + 5, 6, 1, h - 6, '#5c3a2c'); R(x, h - 9, 6, 9, '#5a7a68'); R(x + 1, h - 11, 2, 2, '#5a7a68'); }
    L(9, 32, 25, 12, '#6e4630', 2); L(32, 12, 48, 32, '#6e4630', 2);
    R(0, 0, w, 7, '#c08a54'); R(0, 0, w, 1, CREAM); R(0, 1, w, 1, '#dcaa70'); R(0, 6, w, 1, '#6e4630'); for (let x = 7; x < w; x += 9) { R(x, 1, 1, 5, '#8a5c38'); P(x + 3, 3, '#6e4630'); }
    EB(21, 13, 16, 16, (i, j) => { const r = hypot(i - 7.5, j - 7.5); return r < 4 ? '#4a3048' : (i < 5 || i > 10) && (j < 5 || j > 10) ? '#e8455a' : '#f4ecdc'; }); L(29, 7, 29, 12, '#e8d8b0');
  }));
  const MUX = 293;

  SET.tiburon = {
    w: 380, n: ['El tiburón a cuerda', 'The Wind-Up Shark', 'O tubarão de corda'],
    fondo(w) {
      puntal(22, 92); puntal(366, 92, -1); bastidor(28, -118, 324, 118, '#e8a47c');
      { const c = ['#a86a8c', '#bc7488', '#d08482', '#e0967c', '#e8a87e', '#f0bc8a']; for (let i = 0; i < 6; i++) { R(28, -118 + i * 9, 324, 9, c[i]); if (i) for (let x = 28 + i % 2 * 4; x < 352; x += 8) R(x, -119 + i * 9, 5, 1, c[i]); } } // cielo a brochazos
      EB(56, -100, 26, 26, '#f4cc90'); EB(59, -97, 20, 20, '#fae4ac');
      for (const [x, y] of [[98, -108], [232, -96], [40, -82]]) { EB(x, y, 20, 7, '#f0c4b0'); EB(x + 5, y - 4, 12, 9, '#f0c4b0'); EB(x + 12, y + 1, 18, 6, '#f0c4b0'); R(x + 3, y + 6, 24, 1, '#d89a94'); }
      R(28, -64, 324, 64, '#4a8c9c'); R(28, -64, 324, 1, '#f8dcb0'); for (let j = 0; j < 7; j++) for (let x = 32 + (j * 17) % 23; x < 340; x += 30 + j * 3) R(x, -61 + j * 8, 9 + j, 1, j % 2 ? '#70aab0' : '#3c7a8c'); for (let j = 0; j < 4; j++) R(62 + j, -62 + j * 3, 14 - j * 2, 1, '#f4cc90');
      PG([[232, -64], [246, -71], [268, -73], [284, -68], [292, -64]], '#8a5a78'); for (const [x, h, d] of [[252, 18, 1], [264, 14, -1]]) { L(x, -71, x + d * 3, -71 - h, '#744a6c', 2); for (const [a, b] of [[-8, 3], [-7, -2], [7, -2], [9, 3]]) L(x + d * 3, -72 - h, x + d * 3 + a, -72 - h + b, '#6a5478', 2); }
      for (const x of [109, 190, 271]) { R(x, -118, 1, 118, '#00000028'); R(x + 1, -118, 1, 118, '#ffffff18'); } // uniones de los paneles
      PG([[338, -118], [352, -118], [352, -102]], LAC.madera); PG([[338, -118], [352, -102], [340, -106]], '#f8e8cc'); R(28, -119, 9, 4, LAC.cinta); // punta despegada
      // guindola del pintor
      R(284, -139, 1, 72, '#c8b088'); R(326, -139, 1, 72, '#c8b088'); R(280, -67, 51, 3, '#b08a5c'); R(280, -67, 51, 1, '#d8b888'); R(280, -64, 51, 1, '#6e5038'); R(317, -74, 7, 7, '#d8d0dc'); R(317, -74, 7, 2, '#f4dcc8'); R(318, -72, 2, 3, '#f4dcc8');
      EB(301, -103, 15, 8, '#fff0dc'); EB(306, -107, 12, 11, '#fff0dc'); EB(314, -101, 15, 7, '#fff0dc');
      // sonidista con la caña
      obrero(8, 0, { s: 2, top: '#a888c8', bot: '#6a6090', vincha: 1, pelo: '#2b2030', a: [[6, -4], [2, -7]] }); L(8, -14, 84, -89, '#8a86a0'); L(9, -14, 85, -89, '#4a4660'); EB(82, -92, 13, 6, '#4a4458'); EB(83, -92, 9, 3, '#746c84');
      // máquina de olas: motor, rueda y brazo
      R(32, -16, 26, 16, '#5c7a68'); R(32, -16, 26, 2, '#80a088'); R(55, -14, 3, 14, '#425c50'); for (let i = 0; i < 4; i++) R(35, -11 + i * 2, 9, 1, '#3a5046'); R(48, -11, 5, 5, '#2a3040'); R(34, -3, 4, 3, '#2a3040'); R(51, -3, 4, 3, '#2a3040'); R(38, -40, 5, 24, '#6a6680'); R(38, -40, 1, 24, '#8a86a0');
      // pileta
      const { t0, t1 } = A, W = t1 - t0; R(t0, -46, W, 46, '#2c7488'); for (const [y, c] of [[-36, '#286a80'], [-26, '#246076'], [-18, '#20566c']]) R(t0, y, W, 9, c); for (let x = t0 + 8; x < t1; x += 19) R(x, -16 + (x % 3), 7, 1, '#3a8494');
      R(t0, -14, W, 2, '#c8a878'); // arena del fondo
      R(142, -17, 64, 3, '#8a86a0'); R(142, -17, 64, 1, '#b8b4c8'); for (const x of [146, 200]) R(x, -20, 4, 5, '#4a4660'); 
      R(t0 - 3, -12, W + 6, 12, '#6a6680'); R(t0 - 3, -12, W + 6, 2, '#9a96b0'); R(t0 - 3, -2, W + 6, 2, '#3e3a54'); for (let x = t0 + 2; x < t1; x += 14) P(x, -8, '#b8b4c8');
      for (let x = 152; x < 196; x += 8) PG([[x, -4], [x + 4, -4], [x + 7, -9], [x + 3, -9]], '#e0b040');
      R(100, -10, 22, 7, '#e8dcc8'); txt('HONDO', 111, -9, '#4a3a54', 1, .5);
      // tablero del buzo
      PG([[284, -13], [298, -17], [298, 0], [284, 0]], '#7a5a78'); PG([[284, -13], [298, -17], [298, -15], [284, -11]], '#a884a0'); R(287, -8, 3, 3, '#8dd88a'); R(292, -9, 3, 3, '#e8c04a');
      TL([[284, -3], [276, -1], [264, -1], [262, -6]], '#2a2440', 2);
      if(!SET.enJuego) g.drawImage(muelle(), MUX - 1, -41);
      bolsa(364, 0);
    },
    piso(w, h) {
      pisoEstudio(w, h); R(28, 0, 324, h, '#a08a78');
      for (let j = 0, y = 3; y < h; j++, y += 9) { R(28, y + 8, 324, 1, '#7c685e'); R(28, y, 324, 1, '#b09a84'); for (let x = 28 + (j * 37) % 58; x < 352; x += 58) { R(x, y, 1, 8, '#7c685e'); P(x + 2, y + 4, '#6a564e'); P(x - 3, y + 4, '#6a564e'); } } // tablas mojadas
      for (const [x, y, a, b] of [[84, 8, 46, 7], [206, 14, 62, 9], [120, 25, 30, 5], [300, 7, 34, 5]]) if (y + b < h) { EB(x, y, a, b, '#5c8c98'); EB(x + 3, y + 1, a - 9, b - 3, '#7cb0b8'); R(x + a * .3, y + 2, a * .25, 1, '#d8f0ec'); }
      for (let x = 0; x < w; x++) { const y = rd(20 + 3 * sin(x / 21) + 2 * sin(x / 9)); if (y + 1 < h) R(x, y, 1, 2, '#30283e'); } // manguera de aire
      equis(180, 28, '#ffd23a'); equis(62, 12, '#ffd23a'); R(26, 3, 2, h, '#ffd23a'); R(352, 3, 2, h, '#ffd23a');
      if (h > 60) { for (let x = 0; x < w; x += 16) R(x, 46, 6, 22, '#6e5446'); for (const y of [48, 62]) { R(0, y, w, 3, '#9a96b0'); R(0, y, w, 1, '#d0ccd8'); R(0, y + 3, w, 1, '#463c54'); } EB(140, 78, 70, 11, '#5c8c98'); EB(145, 79, 54, 7, '#7cb0b8'); R(160, 81, 18, 1, '#d8f0ec'); equis(60, 84, '#e8455a'); equis(262, 82, '#ffd23a'); rollo(284, 98, '#e07858'); rollo(96, 104, '#4a4460'); }
      R(0, 0, w, 1, '#fbeccc'); R(0, 1, w, 1, '#d8bc98'); R(0, 2, w, 1, '#6a5450');
    },
    obst: [
      { x: 74, f: () => una('balde', () => S(13, 14, () => { PG([[1, 4], [12, 4], [11, 14], [2, 14]], '#4a90c8'); R(2, 5, 3, 8, '#84c0e8'); R(1, 4, 11, 2, '#c8e4f4'); PG([[3, 4], [1, 0], [5, 0], [6, 4]], '#ffb04a'); PG([[8, 4], [7, 1], [9, 0], [11, 1], [10, 4]], '#ff7a6a'); R(3, 0, 1, 3, '#ffe0a0'); EB(5, 7, 5, 4, '#fff4dc'); P(6, 8, INK); PG([[9, 9], [11, 7], [11, 11]], '#fff4dc'); })) }, // balde con pescados
      { x: 214, f: () => una('hielo', () => S(20, 13, () => { R(0, 3, 20, 10, '#e8455a'); R(0, 3, 20, 1, '#ff8a8a'); R(0, 11, 20, 2, '#b02c48'); R(0, 0, 20, 3, '#fff4dc'); R(0, 2, 20, 1, '#d0c0b8'); R(8, 1, 4, 1, '#8a86a0'); txt('FRÍO', 10, 7, '#fff4dc', 1, .5); })) }, // heladera del equipo
      { x: 150, f: t => { const k = fl(t * 6) % 2; return una('aletita' + k, () => S(20, 17, () => { PG([[3, 12], [6, 5], [14, 0], [13, 6], [16, 12]], '#6e8cb4'); PG([[6, 11], [8, 5], [13, 1], [10, 7], [10, 11]], '#a4c0dc'); R(1, 11, 18, 3, '#ffcf42'); R(1, 11, 18, 1, '#fff0a0'); for (const x of [2, 13]) { EB(x, 12, 5, 5, '#4a4660'); P(x + (k ? 1 : 3), 14, '#fff'); } R(18, 4, 1, 7, '#8a86a0'); R(17, 3, 2, 2, k ? '#ff5a6a' : '#ffb0a0'); })); } } // aleta a control remoto
    ],
    pieza: { x: MUX, f: muelle },
    vivo(w, t) {
      const { t0, t1 } = A, W = t1 - t0, s = sin(t * 1.5), y = rd(4 - 4 * s), k = sin(t * 3) > .2 ? 1 : 0, by = rd(1.6 * sin(t * 2.1));
      g.drawImage(ola(0), fl(t * 9) % 28, 0, W, 14, t0, -58, W, 14);
      const T = -116 + y; R(168, T + 74, 8, -23 - T - 74, '#e8e8f0'); R(168, T + 74, 2, -23 - T - 74, '#fff'); g.drawImage(tiburon(k), 112, T); g.drawImage(bote(), 66, -90 + by);
      R(164, -23, 16, 7, '#4a4660'); R(164, -23, 4, 7, '#8a86a0'); R(162, -25, 20, 3, '#f0b848'); R(t0, -45, W, 31, '#2f8ca044'); g.drawImage(ola(1), 27 - fl(t * 16) % 28, 0, W, 14, t0, -53, W, 14); R(t0, -39, W, 1, '#7cc4cc80');
      for (let i = 0; i < 5; i++) { const q = (t * .5 + i * .23) % 1; R(156 + i * 9 + (i % 2) * 3, -18 - q * 22, 2, 2, '#b8e8ec'); }
      horno('baranda', t0 - 3, -57, W + 6, 45, () => { R(t0 - 3, -38, W + 6, 3, '#8a86a0'); R(t0 - 3, -38, W + 6, 1, '#c0bcd0'); for (const x of [t0 - 3, 117, 217, t1]) { R(x, -38, 3, 26, '#7a7690'); R(x, -38, 1, 26, '#b0acc4'); } R(t1, -56, 2, 18, '#c8e8ec90'); R(t1, -57, 3, 1, '#e8f8f4'); });
      { const a = t * 3, cx = 40, cy = -38, hx = cx + 6 * cos(a), hy = cy + 6 * sin(a); horno('rueda', 30, -48, 21, 21, () => { E(cx, cy, 9, 9, '#b05848'); E(cx, cy, 6, 6, '#7c3c40'); }); L(cx - 6 * cos(a), cy - 6 * sin(a), hx, hy, '#d88868', 2); E(cx, cy, 1, 1, GOLD); const px = 60 + rd(3 * cos(a)); L(hx, hy, px, -50, '#c8c4d4', 2); R(px, -60, 4, 22, '#d8a040'); }
      { const q = s > 0 ? 1 : 0; horno('palanca' + q, 261, -30, 40, 32, () => { L(291, -15, 288 + q * 4, -25, '#c8c4d4', 2); EB(286 + q * 4, -29, 5, 5, '#e8455a'); g.drawImage(buzo(q), 261, -28); }); }
      { const q = fl(t * 2.5) % 2; g.drawImage(una('pintor' + q, () => draw(34, 40, () => { obrero(6, 38, { s: 0, top: '#e4dcd0', bot: '#6a86a8', gorra: '#e4dcd0', a: [[7, -9 + q * 3], [6, 0]] }); L(17, 17 + q * 3, 21, 12 + q * 4, '#a87c4c'); R(20, 8 + q * 4, 4, 4, '#fff0dc'); })), 289, -105); }
    }
  };

  /* ==================== LA CALLE DE LLUVIA ==================== */
  const FX = 190; // farol
  const ventana = (x, y, w, h, on) => { R(x - 1, y - 1, w + 2, h + 2, '#8a7a94'); R(x, y, w, h, on ? '#e8bc70' : '#3a3c66'); R(x, y, w, 2, on ? '#c08c58' : '#2c2c50'); R(x + (w >> 1), y, 1, h, '#8a7a94'); R(x, y + (h >> 1), w, 1, '#8a7a94'); R(x - 2, y + h + 1, w + 4, 2, '#a090a4'); };
  const toldo = (x, y, w, a, b) => { for (let i = 0; i < w; i += 6) { const c = (i / 6) % 2 ? a : b, n = min(6, w - i); R(x + i, y, n, 6, c); EB(x + i, y + 3, n, 6, c); } R(x, y, w, 1, '#ffffff40'); };
  const galera = (x, y, c, b) => { R(x + 2, y - 7, 6, 6, c); R(x, y - 1, 10, 1, c); R(x + 2, y - 3, 6, 1, b); };
  const gato = k => una('bailarin' + k, () => S(38, 32, () => { // k 0/1: colgado del farol hacia la derecha; 2/3: de frente. Un poco más alto que el michi, para que siga siendo un gato entre personas
    const O = '#f0a050', TJ = '#3f8cb0', TO = '#2c6488', CR = '#fff0dc', RJ = '#e8455a', RO = '#b42c48', ZA = '#4a3048';
    const cara = (x, y) => { PG([[x, y + 3], [x, y - 3], [x + 4, y + 1]], O); PG([[x + 6, y + 1], [x + 10, y - 3], [x + 10, y + 3]], O); EB(x, y, 10, 8, O); EB(x + 3, y + 4, 6, 4, CR); R(x + 2, y + 3, 2, 2, INK); R(x + 7, y + 3, 2, 2, INK); P(x + 5, y + 4, '#e06a7a'); R(x + 4, y + 6, 3, 1, '#8a2c40'); };
    const canota = (x, y) => { R(x, y + 3, 10, 1, '#f0d890'); R(x + 2, y, 6, 3, '#f0d890'); R(x + 2, y + 2, 6, 1, RJ); };
    const copa = x => { PG([[x - 9, 10], [x - 7, 5], [x - 2, 1], [x + 3, 1], [x + 8, 5], [x + 10, 10]], RJ); PG([[x - 2, 1], [x + 2, 1], [x + 3, 9], [x - 3, 9]], '#ff8a84'); PG([[x + 3, 1], [x + 8, 5], [x + 10, 10], [x + 6, 9]], RO); R(x, 0, 1, 2, '#6a4030'); };
    if (k < 2) {
      TL([[10, 25], [6, 24], [4, 20], [5, 18]], O, 2); L(11, 24, 6, 29, TO, 2); R(5, 29, 5, 3, ZA); L(13, 24, 19, k ? 27 : 25, TJ, 2); R(19, k ? 25 : 23, 3, 4, ZA); // cola, pierna firme, pierna al aire
      PG([[9, 25], [12, 18], [18, 18], [16, 26]], TJ); PG([[9, 25], [12, 18], [13, 18], [11, 26]], TO); PG([[15, 18], [18, 18], [17, 22]], CR); R(15, 18, 2, 1, RJ);
      L(12, 19, 3, 16, TO, 2); R(1, 15, 3, 3, CR); L(26, 20, 28, 9, '#6a4030'); L(18, 19, 25, 18, TJ, 2); R(25, 17, 3, 3, CR); copa(28); cara(11, 10); canota(12, 6);
    } else {
      const j = k - 2; TL([[13, 25], [8, 26], [6, 23], [7, 20]], O, 2); L(14, 25, j ? 11 : 14, 29, TO, 2); L(17, 25, j ? 17 : 21, 29, TJ, 2); R((j ? 11 : 14) - 2, 29, 4, 3, ZA); R(j ? 17 : 21, 29, 4, 3, ZA);
      R(12, 18, 8, 8, TJ); R(12, 18, 2, 8, TO); PG([[14, 18], [19, 18], [16, 22]], CR); R(15, 18, 3, 1, RJ); L(13, 19, 7, 16, TO, 2); R(5, 15, 3, 3, CR); L(19, 20, 25, 17, TJ, 2);
      L(26, 19, 26, 8, '#6a4030'); copa(26); R(25, 16, 3, 3, CR); cara(11, 11); canota(11, 7);
    }
  }, { ol: '#3a2c50' }));
  const lluvia = n => una('lluvia' + n, () => draw(110, 95, () => { for (let i = 0; i < 72; i++) { const q = (n / 10 + abs(sin(i * 12.9898) * 437.585)) % 1, e = (i * 29 % 72) / 71; R(26 + e * 23 + (e - .3) * 80 * q, 1 + q * 89, 1, 5, i % 3 ? '#a8d4f0c0' : '#ecfaff'); } }));
  const piano = () => una('piano', () => S(58, 40, (w, h) => {
    const M = '#8a4a3c', MO = '#5e2e34', MC = '#b46a4c'; R(1, 3, 56, h - 6, M); R(1, 3, 2, h - 6, MC); R(55, 3, 2, h - 6, MO); R(4, 6, 50, 12, MO); R(5, 7, 48, 10, '#743a38'); R(4, 6, 50, 1, MO);
    R(21, 5, 16, 12, '#fff4dc'); R(28, 5, 2, 12, '#d8c8b8'); for (const [x, y] of [[23, 11], [26, 9], [31, 10], [34, 8]]) { R(x, y, 2, 2, INK); R(x + 1, y - 2, 1, 3, INK); } for (const x of [9, 46]) { R(x, 9, 3, 6, '#fff4dc'); PG([[x, 9], [x + 1.5, 5], [x + 3, 9]], GOLD); R(x - 1, 15, 5, 1, GOLD); }
    R(0, 19, 58, 8, MO); R(2, 19, 54, 5, '#fffaf0'); for (let x = 5, i = 0; x < 55; x += 4, i++) { R(x, 19, 1, 5, '#b8a8b8'); if (i % 7 !== 2 && i % 7 !== 6) R(x - 1, 19, 2, 3, INK); } R(0, 24, 58, 2, MC);
    R(6, 28, 46, 7, '#743a38'); for (const x of [25, 29, 33]) R(x, h - 5, 2, 2, GOLD); for (const x of [3, 50]) { EB(x, h - 5, 5, 5, '#4a4660'); P(x + 2, h - 3, '#c8c4d4'); }
    R(0, 0, w, 4, MC); R(0, 0, w, 1, CREAM); R(0, 3, w, 1, MO);
  }));
  const PIX = 288;

  SET.lluvia = {
    w: 380, n: ['Bailando con paraguas', 'Dancing with Umbrellas', 'Dançando de guarda-chuva'],
    fondo(w) {
      puntal(22, 92); puntal(366, 92, -1); bastidor(28, -120, 324, 120, '#2c3060');
      for (const [y, h, c] of [[-120, 22, '#262852'], [-98, 18, '#2c3060'], [-80, 80, '#383c70']]) R(28, y, 324, h, c);
      for (let i = 0; i < 26; i++) P(34 + (i * 61) % 312, -117 + (i * 23) % 34, i % 3 ? '#8a90c0' : '#e8e0c8'); EB(308, -116, 20, 20, '#e8dcb0'); EB(313, -111, 5, 5, '#ccbc98'); EB(319, -104, 4, 4, '#ccbc98');
      for (const [x, a, b] of [[122, 22, 92], [146, 18, 76], [166, 26, 98], [194, 20, 82], [216, 26, 94], [244, 18, 104], [330, 22, 100]]) { R(x, -b, a, b, '#46467c'); R(x, -b, a, 1, '#5c5c92'); for (let j = 0; j < 5; j++) for (let i = 4; i < a - 4; i += 6) if ((x + i * 3 + j * 7) % 4) R(x + i, -b + 6 + j * 8, 2, 3, (i + j) % 3 ? '#6a6a9c' : '#d8b070'); }
      R(28, -119, 8, 4, LAC.cinta);
      // sombrerería
      bastidor(36, -98, 86, 98, '#8c5668'); for (let y = -95; y < -44; y += 4) for (let x = 38 + (y & 4) * 1.5; x < 114; x += 12) R(x, y, 7, 1, '#7a4a5e'); R(34, -100, 90, 4, '#c8a8a0'); R(34, -96, 90, 1, '#6a4058');
      ventana(44, -88, 14, 20, 0); ventana(100, -88, 14, 20, 1); R(103, -78, 5, 8, '#8a5a60'); PG([[102, -78], [103, -82], [106, -79], [108, -82], [109, -78]], '#8a5a60');
      R(38, -58, 82, 10, '#3c2c50'); R(38, -58, 82, 1, '#d8b070'); txt('GORROS', 101, -55, '#f4dca0', 1, .5); galera(48, -50, '#d8685c', '#f4dca0');
      R(40, -46, 50, 40, '#d8c0a8'); R(42, -44, 46, 34, '#f0c880'); R(42, -44, 46, 9, '#d8a868'); R(42, -23, 46, 2, '#a87850'); galera(46, -23, '#4a3a60', '#e07060'); galera(60, -23, '#6a90a8', '#f4e4c0'); galera(74, -23, '#b05868', '#f4dca0'); galera(52, -10, '#5c8c70', '#f4e4c0'); galera(68, -10, '#4a3a60', '#e8c04a'); R(38, -6, 54, 6, '#5c3c54');
      R(96, -44, 20, 44, '#5c3c54'); R(98, -42, 16, 42, '#4a7088'); R(100, -40, 12, 22, '#e8bc70'); R(111, -16, 2, 3, '#e8c04a'); toldo(38, -47, 80, '#d8685c', '#ecdcc0');
      // café del medio
      bastidor(130, -78, 112, 78, '#4c7080'); R(128, -80, 116, 4, '#a0b4b0'); R(128, -76, 116, 1, '#34546a'); for (let x = 134; x < 240; x += 12) R(x, -75, 1, 75, '#446676');
      R(134, -72, 104, 11, '#2c3454'); R(134, -72, 104, 1, '#d8b070'); R(134, -62, 104, 1, '#d8b070'); txt('CAFÉ', 156, -69, '#f4dca0', 1, .5); txt('BIGOTES', 218, -69, '#f4dca0', 1, .5);
      for (const x of [136, 208]) { R(x, -50, 28, 42, '#c0ccc0'); R(x + 2, -48, 24, 34, '#f0c078'); R(x + 2, -48, 24, 7, '#d8a060'); R(x + 13, -48, 1, 34, '#c0ccc0'); R(x, -8, 28, 8, '#34546a'); R(x + 4, -20, 8, 1, '#8a5848'); R(x + 7, -19, 2, 5, '#8a5848'); R(x + 6, -23, 4, 3, '#fff0dc'); EB(x + 16, -30, 8, 8, '#8a6070'); PG([[x + 16, -27], [x + 17, -32], [x + 20, -28]], '#8a6070'); PG([[x + 20, -28], [x + 23, -32], [x + 24, -27]], '#8a6070'); R(x + 16, -23, 8, 9, '#a07084'); toldo(x - 2, -52, 32, '#5c9c90', '#ecdcc0'); }
      R(172, -44, 30, 44, '#34546a'); R(174, -42, 26, 42, '#8c5044'); R(176, -40, 10, 24, '#e8b468'); R(188, -40, 10, 24, '#e8b468'); R(186, -42, 1, 42, '#5c3438');
      // tienda de música
      bastidor(250, -90, 96, 90, '#6c5c90'); R(248, -92, 100, 4, '#b0a0c0'); R(248, -88, 100, 1, '#483c6c'); for (let y = -84; y < -58; y += 6) R(250, y, 96, 1, '#62528a'); ventana(276, -82, 16, 18, 1); ventana(306, -82, 16, 18, 0);
      R(254, -60, 88, 10, '#2c2850'); R(254, -60, 88, 1, '#d8b070'); txt('MÚSICA', 298, -56, '#f4dca0', 1, .5); R(256, -46, 28, 46, '#483c6c'); R(258, -44, 24, 44, '#7c4858'); R(261, -41, 18, 20, '#e8bc70'); R(286, -44, 56, 44, '#e0b070'); toldo(286, -49, 56, '#c88848', '#ecdcc0');
      // farol
      EB(FX - 11, -84, 23, 24, '#ffe9a830'); R(FX - 6, -4, 13, 4, '#1f2440'); R(FX - 6, -4, 13, 1, '#a8c0c8'); R(FX - 3, -9, 7, 5, '#2c3452'); R(FX - 1, -66, 3, 58, '#1f2440'); R(FX - 1, -66, 1, 58, '#a8c0c8'); R(FX - 2, -30, 5, 2, '#a8c0c8'); R(FX - 6, -62, 13, 2, '#1f2440'); R(FX - 6, -62, 13, 1, '#a8c0c8'); R(FX - 4, -67, 9, 2, '#1f2440');
      PG([[FX - 5, -80], [FX + 6, -80], [FX + 4, -67], [FX - 3, -67]], '#ffe9a8'); R(FX, -78, 1, 10, '#fffdf0'); PG([[FX - 8, -80], [FX + .5, -87], [FX + 9, -80]], '#1f2440'); R(FX - 7, -81, 15, 1, '#a8c0c8'); R(FX, -89, 1, 3, '#a8c0c8'); L(FX - 5, -80, FX - 4, -68, '#1f2440'); L(FX + 5, -80, FX + 4, -68, '#1f2440');
      // regadera gigante colgada, con sus sogas
      R(112, -139, 1, 28, '#d8c090'); R(139, -139, 1, 32, '#d8c090');
      { const V = '#5a9c84', VO = '#3c7468', VC = '#8cc4a4'; TL([[108, -105], [96, -103], [95, -92], [105, -88]], VO, 4); PG([[108, -114], [142, -106], [134, -80], [102, -90]], V); PG([[136, -107], [142, -106], [134, -80], [128, -82]], VO); PG([[110, -112], [115, -111], [109, -89], [104, -90]], VC); L(107, -97, 137, -89, VO); PG([[108, -115], [142, -107], [142, -104], [108, -112]], VC); PG([[110, -115], [138, -108], [136, -107], [111, -113]], '#2c4c60');
        PG([[134, -96], [138, -88], [170, -101], [168, -107]], V); L(136, -90, 169, -102, VO, 2); L(135, -95, 167, -107, VC); PG([[164, -109], [172, -109], [182, -99], [158, -99]], VC); R(157, -99, 27, 3, V); R(157, -96, 27, 1, VO); for (let x = 160; x < 183; x += 4) R(x, -98, 2, 1, '#2c4c60');
        EB(115, -100, 10, 9, '#a8dcf0'); PG([[116, -97], [120, -105], [124, -97]], '#a8dcf0'); }
      // escalera del regador y manguera
      escalera(66, 0, 14, 72); L(79, -70, 92, 0, '#94704a', 2); R(62, -73, 20, 3, '#c8a070'); TL([[66, -78], [56, -66], [56, -30], [50, -8], [52, 0]], '#4c9460', 2);
      // camarógrafo a la izquierda
      L(17, -16, 10, 0, '#5a546e', 2); L(17, -16, 24, 0, '#5a546e', 2); R(17, -16, 2, 14, '#8a86a0'); R(12, -25, 13, 9, '#4a4660'); R(12, -25, 13, 1, '#7a7690'); EB(9, -35, 10, 10, '#5a546e'); EB(18, -34, 9, 9, '#5a546e'); EB(13, -31, 2, 2, '#c8c4d4'); EB(21, -31, 2, 2, '#c8c4d4'); R(25, -23, 4, 5, '#7a7690'); R(28, -22, 1, 3, '#a8e4f0'); obrero(1, 0, { s: 0, top: '#8c6a50', bot: '#4a4460', gorra: '#5c7c94', a: [[7, -5], [6, 0]] });
      if(!SET.enJuego) g.drawImage(piano(), PIX - 1, -41);
      rollo(360, 0, '#4c9460');
    },
    piso(w, h) {
      pisoEstudio(w, h); R(28, 0, 324, h, '#464a72');
      for (let j = 0, y = 4; y < h; j++, y += 6) for (let x = 28 - (j % 2) * 7; x < 352; x += 14) { const a = max(28, x), b = min(352, x + 13); R(a, y, b - a, 5, (x * 3 + j * 5) % 4 ? '#52577f' : '#5a608a'); R(a, y, b - a, 1, '#6c729c'); } // adoquines
      for (const [x, y, a, b, c] of [[150, 6, 84, 11, '#f0c880'], [52, 12, 52, 8, '#e0a070'], [262, 15, 58, 9, '#a898d0'], [106, 24, 44, 6, '#8cb8c0'], [212, 26, 40, 6, '#f0c880'], [60, 50, 90, 13, '#e0a070'], [190, 66, 110, 15, '#f0c880']]) if (y + b < h) { EB(x, y, a, b, '#2c345e'); EB(x + 2, y + 1, a - 6, b - 3, '#3c4a7c'); for (let j = 2; j < b - 2; j += 2) R(x + a / 2 - 8 + j % 3 * 2, y + j, 14 - j % 4, 1, c); } // charcos con las luces reflejadas
      for (let x = 0; x < 120; x++) { const y = rd(21 + 2 * sin(x / 17)); if (y + 1 < h) { R(x, y, 1, 2, '#4c9460'); P(x, y, '#80c48c'); } }
      R(26, 3, 2, h, '#ffd23a'); R(352, 3, 2, h, '#ffd23a'); if (h > 60) { for (let x = 0; x < w; x += 16) R(x, 86, 6, 20, '#3a3a5c'); for (const y of [88, 100]) { R(0, y, w, 3, '#8a86a0'); R(0, y, w, 1, '#c8c4d4'); } equis(120, 72, '#e8455a'); equis(318, 78, '#ffd23a'); rollo(170, 60, '#4c9460'); }
      R(0, 0, w, 1, '#e8e4f4'); R(0, 1, w, 2, '#9a94b4'); R(0, 3, w, 1, '#2c2c50'); for (let x = 20; x < w; x += 24) R(x, 1, 1, 2, '#6c688c');
    },
    obst: [
      { x: 86, f: () => una('hidrante', () => S(13, 14, () => { EB(3, 0, 7, 7, '#e8455a'); R(3, 3, 7, 9, '#e8455a'); R(3, 3, 2, 9, '#ff8a84'); R(9, 3, 1, 9, '#b02c48'); R(2, 3, 9, 1, '#ffcf42'); R(0, 5, 3, 4, '#ffcf42'); R(10, 5, 3, 4, '#ffcf42'); EB(5, 5, 4, 4, '#fff4dc'); P(6, 6, '#b02c48'); R(1, 11, 11, 3, '#b02c48'); R(1, 11, 11, 1, '#ff8a84'); })) },
      { x: 120, f: () => una('valija', () => S(20, 13, () => { R(8, 0, 4, 1, '#5e2e34'); R(0, 1, 20, 12, '#d8904a'); R(0, 1, 20, 1, '#ffd08a'); R(0, 12, 20, 1, '#9a5a34'); R(3, 1, 2, 12, '#8a4a3c'); R(15, 1, 2, 12, '#8a4a3c'); R(0, 6, 20, 1, '#9a5a34'); R(8, 5, 4, 3, '#ffcf42'); R(6, 9, 5, 3, '#59b0c8'); P(13, 3, '#e8455a'); R(12, 4, 3, 1, '#e8455a'); })) }, // valija de gira
      { x: 232, f: t => { const k = fl(t * 8) % 8; return una('paragua' + k, () => S(17, 17, () => { EB(0, 0, 17, 17, (i, j) => { const u = i - 8, v = j - 8, r = u * u + v * v; if (r < 3) return '#8a5a18'; const a = (Math.atan2(v, u) / PI * 4 + 8 + k / 4) % 8; return fl(a) % 2 ? '#ffd84a' : '#fff4dc'; }); })); } } // paraguas suelto que rueda
    ],
    pieza: { x: PIX, f: piano },
    vivo(w, t) {
      { const q = fl(t * 3) % 2; g.drawImage(una('regador' + q, () => draw(40, 30, () => { obrero(8, 28, { s: 1, top: '#e0b040', bot: '#e0b040', gorra: '#e0b040', pie: '#4a3a50', a: [[9, -6 + q], [5, -2]] }); L(14, 12, 23, 6 + q, '#4c9460', 2); R(22, 5 + q, 4, 3, '#c8a050'); })), 62, -101); // el de la manguera llena la regadera
        for (let i = 0; i < 9; i++) { const u = i / 8; R(88 + u * 30, -95 + q - 62 * u + 43 * u * u + (fl(t * 12) + i) % 2, 4, 2, i % 2 ? '#a8e0f4' : '#e4f8ff'); } }
      { const q = sin(t * 1.4) > 0 ? 1 : 0; horno('soga' + q, 138, -126, 148, 130, () => { L(268, -23 + q * 3, 256, -123, '#d8c090'); R(139, -124, 118, 1, '#d8c090'); E(256, -122, 2, 2, '#8a86a0'); g.drawImage(una('soguero' + q, () => draw(30, 30, () => { obrero(12, 28, { s: 3, d: -1, top: '#f0dca8', bot: '#5c84b0', gorra: '#5c84b0', a: [[2, -9 + q * 3], [2, -5 + q * 3]] }); })), 254, -28); TL([[268, -20 + q * 3], [265, -8], [268, 0]], '#d8c090', 1); }); }
      const a = t * 1.7, c = cos(a), atras = sin(a) < -.35, lado = abs(c) > .45, pie = lado ? 0 : -rd(abs(sin(t * 7)) * 2);
      let ux = FX + (c > 0 ? 26 : -26);
      const f = gato(lado ? fl(t * 5) % 2 : 2 + fl(t * 5) % 2); if (lado) { if (c > 0) g.drawImage(f, FX - 3, -37); else g.drawImage(flipX(f), FX - 36, -37); } else { g.drawImage(f, rd(FX - 16 + c * 20), -35 + pie); ux = FX + 11 + c * 20; }
      if (atras && !lado) { R(FX - 1, -60, 3, 52, '#1f2440'); R(FX - 1, -60, 1, 52, '#a8c0c8'); }
      { const n = fl(t * 14) % 10, c = lluvia(n), u = rd(ux) - 133; g.drawImage(c, 0, 0, 110, 60, 133, -95, 110, 60); if (u > 10) g.drawImage(c, 0, 60, u - 10, 35, 133, -35, u - 10, 35); if (u < 100) g.drawImage(c, u + 10, 60, 100 - u, 35, 143 + u, -35, 100 - u, 35); } // debajo del paraguas no llueve
      for (let i = 0; i < 5; i++) { const q = fl(t * 6 + i * 1.7) % 3, x = 142 + (i * 37 + fl(t * 2 + i * .57) * 13) % 96; if (q < 2) { R(x - q, -1 - q, 1, 1, '#d8f0ff'); R(x + 2 + q, -1 - q, 1, 1, '#d8f0ff'); } }
    }
  };
}
// Sets: SET.luna (cine mudo de 1900, en sepia) y SET.templo (aventura arqueológica de cartón piedra)
{
  /* ---- ayudas de este archivo ---- */
  const guarda = {}, una = (k, f) => guarda[k] || (guarda[k] = f());
  // hornea una vez lo que no cambia (en coordenadas del set, caja x,y,w,h) y después solo lo copia
  const horno = (k, x, y, w, h, fn) => g.drawImage(una(k, () => draw(w, h, () => { g.translate(-x, -y); fn(); })), x, y);
  const gente = (id, o, k = 0) => una('p' + id + k, () => sinBorde(mkPerson(o)[k]));
  const pone = (cv, x, y = 0, flip) => g.drawImage(flip ? flipX(cv) : cv, rd(x), rd(y) - cv.height); // y = dónde apoya

  /* ==================== LUNA ==================== */
  const A = '#2e2018', B1 = '#4a3424', C = '#6e5038', D = '#937050', F = '#b8946c', G = '#d8ba90', H = '#f0dcb8', Z = '#fff4dc';

  const nube = (x, y, w, c, hi) => { // recorte de cartón con borde festoneado; x,y = esquina de abajo a la izquierda
    const b = [[0, .34, 7], [.2, .38, 12], [.46, .34, 15], [.7, .3, 9]];
    for (const [d, col] of [[0, hi], [1, c]]) { for (const [u, v, h] of b) EB(x + u * w + d, y - h + d, v * w - d * 2, h + 2 - d, col); R(x + 3, y - 4 + d, w - 6, 4 - d, col); }
    R(x + 4, y - 1, w - 8, 1, mix(c, A, .3));
    EB(x + w * .54, y - 11, 9, 8, mix(c, A, .16)); EB(x + w * .54 + 2, y - 9, 6, 6, c); // rulo
  };
  const hilo = (x, y) => { R(x, -121, 1, y + 121, G); R(x - 1, y - 1, 3, 2, B1); };
  const estrella = (x, y, r, c, hi) => { // cinco puntas, centro x,y
    const p = []; for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, q = i % 2 ? r * .48 : r; p.push([x + .5 + cos(a) * q, y + .5 + sin(a) * q]); } PG(p, c); R(x - 1, y - 1, 2, 2, hi);
  };
  const cohete = (ex, ey) => { // proyectil clavado: va de la punta (ex,ey) hacia arriba a la derecha
    const ux = .77, uy = -.64, q = (a, b) => [ex + ux * a - uy * b, ey + uy * a + ux * b], cara = (l, c) => PG(l.map(v => q(...v)), c);
    cara([[-3, -10], [36, -10], [36, 10], [-3, 10]], A); cara([[-3, -9], [36, -9], [36, 9], [-3, 9]], D); cara([[-3, -9], [36, -9], [36, 3], [-3, 3]], F); cara([[-3, -7], [36, -7], [36, -3], [-3, -3]], Z);
    for (const a of [5, 26]) cara([[a, -9], [a + 2, -9], [a + 2, 9], [a, 9]], B1);
    cara([[35, -13], [41, -14], [41, 14], [35, 12]], A); cara([[36, -11], [40, -12], [40, 12], [36, 11]], C); cara([[36, -11], [40, -12], [40, 0], [36, 0]], G);
    const [vx, vy] = q(17, 0); EB(vx - 6, vy - 6, 13, 13, B1); EB(vx - 5, vy - 5, 11, 11, G); EB(vx - 4, vy - 4, 9, 9, A); // ventanilla con el gato astronauta
    R(vx - 3, vy - 1, 7, 4, H); P(vx - 3, vy - 2, H); P(vx + 3, vy - 2, H); P(vx - 2, vy - 2, H); P(vx + 2, vy - 2, H); P(vx - 1, vy, A); P(vx + 2, vy, A); P(vx + .5, vy + 2, D);
  };
  const luna = (cx, cy) => {
    EB(cx - 38, cy - 39, 84, 84, B1); for (let i = 0; i < 9; i++) { const a = -.7 + i * .27; P(cx + 3 + cos(a) * 40, cy + 2 + sin(a) * 41, F); } // canto de cartón corrugado
    EB(cx - 41, cy - 41, 82, 82, F); EB(cx - 41, cy - 41, 79, 79, G); EB(cx - 39, cy - 39, 71, 72, H);
    for (const [x, y, r] of [[-13, -36, 11], [6, -35, 6], [-36, 1, 7], [24, 18, 10], [-24, 23, 7], [2, 33, 6]]) { EB(cx + x, cy + y, r, r * .8, F); EB(cx + x + 1, cy + y + 1, r - 1, r * .8 - 1, G); }
    TL([[cx - 27, cy - 13], [cx - 22, cy - 19], [cx - 14, cy - 20], [cx - 9, cy - 17]], C, 3); // ceja levantada
    EB(cx - 27, cy - 12, 19, 15, F); EB(cx - 26, cy - 11, 17, 13, Z); EB(cx - 18, cy - 10, 8, 9, B1); EB(cx - 16, cy - 8, 5, 5, A); R(cx - 16, cy - 9, 2, 2, Z); R(cx - 25, cy + 3, 13, 1, D); R(cx - 22, cy + 5, 8, 1, G);
    PG([[cx - 3, cy - 8], [cx + 1, cy - 8], [cx + 3, cy + 8], [cx - 7, cy + 8]], G); EB(cx - 9, cy + 1, 14, 11, G); EB(cx - 8, cy + 1, 10, 8, Z); EB(cx - 7, cy + 2, 7, 6, H); R(cx - 6, cy + 10, 3, 2, C); R(cx + 1, cy + 10, 3, 2, C); // narizota
    EB(cx - 33, cy + 7, 15, 11, mix(G, F, .5)); EB(cx + 11, cy + 7, 15, 11, mix(G, F, .5));
    EB(cx - 16, cy + 16, 27, 16, C); EB(cx - 14, cy + 18, 23, 12, A); R(cx - 9, cy + 18, 5, 3, Z); R(cx - 3, cy + 18, 5, 3, Z); EB(cx - 8, cy + 24, 13, 6, F); // boca de ¡ay!
    TL([[cx - 7, cy + 35], [cx - 2, cy + 36], [cx + 3, cy + 35]], F, 1);
    for (const [x, y, r] of [[6, -14, 9], [13, -18, 10], [19, -12, 10], [15, -5, 10], [7, -6, 9], [4, -10, 7]]) EB(cx + x, cy + y, r, r, F); // plastón de crema
    for (const [x, y, r] of [[6, -15, 9], [13, -19, 10], [18, -13, 10], [14, -7, 10], [7, -8, 9], [4, -11, 7]]) EB(cx + x, cy + y, r, r, Z);
    R(cx + 10, cy + 2, 3, 7, Z); EB(cx + 9, cy + 7, 5, 5, Z); // gota de crema que chorrea
    cohete(cx + 15, cy - 8); EB(cx + 9, cy - 10, 10, 8, Z); EB(cx + 13, cy - 5, 9, 6, Z);
  };
  const hongo = (x, h, r) => { R(x - 2, -h, 5, h, G); R(x + 1, -h, 2, h, F); PG([[x - r, -h + 2], [x - r + 2, -h - r * .5], [x, -h - r * .9], [x + r - 1, -h - r * .5], [x + r + 1, -h + 2]], C); PG([[x - r + 2, -h - 1], [x - r + 4, -h - r * .5], [x - 1, -h - r * .8], [x - 3, -h - 1]], D); R(x - r, -h + 2, r * 2 + 1, 2, B1); EB(x - r * .4, -h - r * .55, 5, 4, H); EB(x + r * .4, -h - r * .3, 4, 3, H); };

  const pianola = () => S(58, 40, (w, h) => {
    R(2, 2, 54, 35, C); R(2, 2, 2, 35, D); R(54, 2, 2, 35, B1); R(0, 0, 58, 4, G); R(0, 0, 58, 1, CREAM); R(0, 3, 58, 1, D);
    R(6, 6, 46, 13, B1); R(7, 7, 13, 11, D); R(38, 7, 13, 11, D); for (const x of [8, 39]) { R(x, 8, 11, 9, C); EB(x + 3, 9, 5, 5, F); R(x + 5, 13, 1, 3, F); }
    R(22, 6, 14, 13, A); R(24, 7, 10, 11, H); for (let i = 0; i < 10; i++) R(25 + (i * 5) % 8, 8 + i, 1 + i % 2, 1, C); R(23, 7, 1, 11, F); R(34, 7, 1, 11, F); // el rollo de papel perforado
    R(0, 20, 58, 3, D); R(0, 23, 58, 4, Z); for (let x = 3; x < 58; x += 4) R(x, 23, 1, 4, F); for (let x = 2; x < 56; x += 4) if ((x / 4 | 0) % 7 !== 2 && (x / 4 | 0) % 7 !== 6) R(x, 23, 2, 2, A); R(0, 27, 58, 2, B1);
    for (const x of [2, 51]) { R(x, 29, 5, 9, D); R(x, 29, 1, 9, F); R(x - 1, 37, 7, 3, B1); } R(9, 30, 40, 7, B1); R(11, 31, 36, 5, C); R(24, 36, 3, 3, G); R(30, 36, 3, 3, G); R(7, 38, 44, 2, B1);
  });

  const camarografo = { top: Z, bot: C, skin: G, hair: B1, hat: ['cap', D], stache: 1, shoe: A }, mandon = { top: B1, bot: A, skin: H, hair: A, hat: ['top', A, F], stache: 1, shoe: A }, tramoya = { top: F, top2: Z, bot: B1, skin: G, hair: A, hat: ['beret', C], shoe: A };

  const LX = 160, LY = -73;
  SET.luna = {
    w: 360, n: ['Un gato en la Luna', 'A Cat on the Moon', 'Um gato na Lua'],
    fondo(w) {
      puntal(338, 84, 1); puntal(22, 84, -1);
      bastidor(26, -116, w - 52, 116, C);
      const cielo = ['#5c4230', '#6a4e38', '#785a40', '#88684a', '#9a7856', '#ac8a64']; // cielo pintado a brocha, por franjas
      for (let i = 0; i < 6; i++) { const y = -116 + i * 17; R(26, y, w - 52, 31, cielo[i]); if (i) for (let j = 0; j < 2; j++) DI(26, y + j * 2, w - 52, 1, cielo[i - 1], j); }
      EB(LX - 58, LY - 43, 118, 104, '#fff4dc16'); EB(LX - 50, LY - 43, 102, 94, '#fff4dc1c');
      for (let i = 0; i < 34; i++) { const x = 32 + (i * 83) % 296, y = -112 + (i * 37) % 62; P(x, y, i % 3 ? G : Z); if (i % 5 === 0) { R(x - 1, y, 3, 1, H); R(x, y - 1, 1, 3, H); } }
      EB(49, -101, 21, 21, F); EB(49, -101, 17, 17, G); R(51, -95, 13, 2, F); PG([[40, -86], [42, -83], [78, -97], [76, -100]], H); PG([[52, -94], [54, -91], [66, -96], [64, -99]], G); // planeta con anillo
      for (const x of [26, 334]) { const s = x < 99 ? 1 : -1; for (let i = 0; i < 4; i++) { const q = 9 - i * 2; R(s > 0 ? x : x - q, -116 + i * 14, q, 14, i % 2 ? C : D); } }
      PG([[26, 0], [26, -34], [36, -47], [44, -30], [57, -41], [68, -22], [84, -32], [100, -14], [130, -26], [160, -16], [196, -28], [214, -20], [232, -46], [243, -31], [256, -52], [270, -32], [288, -44], [306, -26], [320, -45], [334, -30], [334, 0]], D); // picos lunares
      for (const [x, y, d] of [[36, -47, 8], [57, -41, 10], [232, -46, 10], [256, -52, 13], [288, -44, 15], [320, -45, 12]]) PG([[x, y], [x - d, y + 17], [x - d * .4, y + 13], [x - 1, y + 19]], F);
      R(22, -124, w - 44, 4, B1); R(22, -124, w - 44, 1, F);  for (const x of [60, 180, 300]) R(x, -139, 1, 15, G); // la vara de donde cuelga todo
      for (const x of [LX - 24, LX + 22]) hilo(x, LY - 33); hilo(LX + 43, LY - 34);
      for (const x of [94, 112]) hilo(x, -93); nube(84, -84, 38, G, Z); for (const x of [229, 246]) hilo(x, -88); nube(222, -80, 34, G, Z);
      luna(LX, LY);
      for (const [x, y] of [[LX - 24, LY - 33], [LX + 22, LY - 33]]) { R(x - 2, y - 2, 5, 4, D); P(x, y, Z); }
      // tarjeta de diálogo, como en las películas mudas
      hilo(272, -106); hilo(312, -106); R(262, -107, 60, 37, F); R(263, -106, 58, 35, A); R(265, -104, 54, 31, H); R(266, -103, 52, 29, A); for (const x of [267, 313]) for (const y of [-102, -78]) { R(x, y, 4, 3, H); P(x + 1, y + 1, A); } txt('MIAU', 292, -97, Z, 2, .5); EB(288, -82, 8, 6, G); for (const x of [286, 290, 294]) EB(x, -86, 3, 4, G);
      hongo(238, 22, 13); hongo(222, 13, 9); hongo(328, 16, 9);
      // rompientes de cartón delante de la luna
      nube(126, -17, 44, F, Z); nube(158, -14, 60, F, Z); nube(136, -5, 58, G, Z);
      PG([[26, 0], [26, -9], [60, -13], [100, -8], [150, -5], [205, -8], [260, -13], [310, -9], [334, -12], [334, 0]], F); for (const [x, y, r] of [[118, -6, 14], [205, -7, 16], [172, -4, 10], [48, -8, 12]]) { EB(x, y, r, 5, C); EB(x + 1, y + 1, r - 2, 4, D); }
      // cámara a manivela sobre trípode
      for (const [a, b] of [[76, 66], [79, 79], [82, 92]]) { L(a, -22, b, -1, B1, 2); R(b - 1, -2, 4, 2, A); } R(71, -11, 17, 1, C);
      R(72, -24, 14, 2, A); R(70, -38, 18, 14, B1); R(71, -37, 16, 12, C); R(71, -37, 16, 1, F); R(88, -34, 4, 7, G); R(92, -35, 3, 9, A); R(92, -35, 3, 1, F); EB(68, -50, 12, 12, A); EB(70, -48, 8, 8, C); EB(73, -45, 2, 2, H); EB(80, -48, 10, 10, A); EB(82, -46, 6, 6, C); P(85, -43, H);
      R(54, -7, 15, 7, D); R(54, -7, 15, 1, H); R(54, -4, 15, 1, C); R(100, -8, 18, 8, D); R(100, -8, 18, 1, H); R(100, -4, 18, 1, C); R(103, -7, 1, 7, C); R(114, -7, 1, 7, C); // cajón del director
      if(!SET.enJuego) g.drawImage(una('pian', pianola), 266, -42);
    },
    piso(w, h) {
      R(0, 0, w, h, D); let y = 3, a = 7; // tablas que se agrandan hacia el espectador
      for (let j = 0; y < h; j++, a += 1.6) { const q = rd(a), c = [D, '#8a6848', '#9a7756'][j % 3]; R(0, y, w, q, c); R(0, y, w, 1, F); R(0, y + q - 1, w, 1, C); for (let x = (j * 47) % 70; x < w; x += 70 + (j % 3) * 9) { R(x, y + 1, 1, q - 2, C); P(x - 2, y + 2, B1); P(x + 2, y + 2, B1); } for (let x = (j * 31) % 53; x < w; x += 61) R(x, y + rd(q / 2), 14 + (x % 9), 1, mix(c, C, .5)); y += q; }
      R(0, 0, w, 1, Z); R(0, 1, w, 1, G); R(0, 2, w, 1, B1);
      for (const x of [130, 250]) { R(x, 7, 9, 2, Z); R(x + 3, 5, 3, 6, Z); }
      for (let x = 16; x < w; x += 41) { EB(x - 1, 16, 17, 15, B1); EB(x, 17, 15, 13, G); EB(x + 2, 19, 11, 11, F); for (const d of [3, 7, 11]) R(x + d, 18, 1, 9, D); R(x - 1, 25, 17, 6, B1); R(x, 25, 15, 1, F); EB(x + 5, 21, 5, 5, Z); } // candilejas con forma de concha
      if (h > 60) { R(0, 34, w, 2, A); for (let x = 12; x < w; x += 82) { R(x, 30, 3, 6, A); } TL([[40, 36], [44, 52], [80, 58], [128, 54]], A, 2); EB(124, 46, 28, 14, A); EB(127, 48, 22, 10, C); EB(130, 50, 16, 6, A); EB(133, 51, 10, 4, D); }
    },
    obst: [
      { x: 128, f: () => una('oE', () => S(13, 14, () => { R(5, 9, 3, 5, D); R(2, 12, 9, 2, C); R(2, 12, 9, 1, F); PG([[6.5, -1], [8.5, 3], [13.5, 4], [10, 7], [11, 12], [6.5, 9.5], [2, 12], [3, 7], [-.5, 4], [4.5, 3]], '#f2c24e'); PG([[6.5, 0], [7.5, 3], [5, 4], [3, 6], [1, 4.5], [5, 4]], '#ffe89a'); P(5, 5, INK); P(8, 5, INK); R(6, 7, 2, 1, C); P(4, 6, '#e07a6a'); P(9, 6, '#e07a6a'); })) },
      { x: 212, f: () => una('oL', () => S(20, 13, () => { for (const [x, y, c, n] of [[0, 9, '#b8605a', 20], [2, 5, '#5f9a94', 17], [0, 0, '#e0a24e', 19]]) { R(x, y, n, y ? 4 : 5, c); R(x, y, n, 1, y ? H : CREAM); R(x, y + (y ? 3 : 4), n, 1, C); R(x + 6, y + 1, 7, 2, Z); R(x + 7, y + 2, 5, 1, C); } })) },
      { x: 336, f: t => { const k = fl(t * 8) % 4; return una('oR' + k, () => S(14, 14, () => { EB(0, 0, 14, 14, '#9c4c4a'); EB(1, 1, 12, 12, '#e08a78'); for (let i = 0; i < 3; i++) { const a = k * PI / 6 + i * PI * 2 / 3; EB(5 + cos(a) * 3.6, 5 + sin(a) * 3.6, 4, 4, B1); } EB(6, 6, 2, 2, A); P(3, 2, Z); P(4, 1, Z); })); } }
    ],
    pieza: { x: 266, f: () => una('pian', pianola) },
    vivo(w, t) {
      const k = fl(t * 8) % 8, a = k * PI / 4, mx = rd(74 + cos(a) * 3), my = rd(-30 + sin(a) * 3);
      horno('manija' + k, 50, -44, 34, 40, () => { pone(gente('cam', camarografo), 53, -7); L(65, -21, mx, my, Z, 2); L(74, -30, mx, my, H); R(mx - 1, my - 1, 3, 3, G); }); // le da a la manivela
      horno('director', 96, -46, 28, 40, () => { pone(gente('dir', mandon), 98, -8); PG([[111, -21], [111, -19], [119, -16], [119, -25]], H); R(119, -25, 1, 9, D); R(108, -20, 3, 2, B1); });
      const s = rd(sin(t * 1.6) * 5), tk = fl(t * 1.6) & 1; // el tramoyista sube y baja la estrella con una soga
      R(214, -121, 1, 60 + s, G); g.drawImage(una('estrellota', () => draw(20, 20, () => { estrella(10, 10, 8, H, Z); R(8, 9, 1, 2, A); R(12, 9, 1, 2, A); })), 204, -65 + s); horno('poleas', 210, -125, 47, 8, () => { EB(210, -125, 8, 8, B1); P(213, -122, G); EB(249, -125, 8, 8, B1); P(252, -122, G); });
      R(253, -119, 1, 104, H); pone(gente('tra', tramoya, tk), 239); R(252, -21 - s, 3, 4, G); L(249, -13, 252, -18 - s, F, 2); TL([[253, -15], [256, -7], [254, -2], [260, -1]], H, 1);
      for (const [x, y, q] of [[82, -74, 0], [330, -62, 2]]) { const v = rd(sin(t + q * 2) * 2); R(x, -121, 1, 121 + y + v - 4, G); g.drawImage(una('estrellita', () => draw(14, 14, () => estrella(7, 7, 5, H, Z))), x - 7, y + v - 7); }
      for (let i = 0; i < 4; i++) { const n = (fl(t * 6) * 5 + i * 17) % 13; R(269 + n * 4, -18, 3, 4, F); } // teclas que se tocan solas
      for (let i = 0; i < 3; i++) { const q = (t * .5 + i / 3) % 1, x = 278 + i * 15 + sin(t * 3 + i) * 2, y = -46 - q * 18; R(x, y, 3, 2, Z); R(x + 2, y - 5, 1, 5, Z); if (i % 2) R(x + 2, y - 5, 3, 1, Z); }
      const r = fl(t * 9); if (r % 4 < 2) R(40 + (r * 71) % 280, -116, 1, 116, '#fff4dc28'); if (r % 7 === 0) R(26, -116, w - 52, 116, '#fff4dc0c'); // rayas de película vieja
    }
  };

  /* ==================== TEMPLO ==================== */
  const P0 = '#4a463e', P1 = '#6c665a', P2 = '#8c8472', P3 = '#aba28a', P4 = '#c9c0a2', MU1 = '#5c7a4a', MU2 = '#7c9a58', CT = '#c89a64', CTo = '#a0744a', CTc = '#e0b884', NG = '#2a2230', V0 = '#2c4a40', V1 = '#3a5e4a', V2 = '#4c7654', V3 = '#6a9460', ORO = '#f0b83a', OROC = '#ffe488', OROO = '#b87a28';

  const piedras = (x, y, w, h, s = 0, a = 9) => { // hilada de bloques pintados
    R(x, y, w, h, P2);
    for (let j = 0, yy = y; yy < y + h; j++, yy += a) { const q = min(a, y + h - yy); for (let i = 0, xx = x - ((j + s) % 2) * 8; xx < x + w; i++, xx += 17) { const x0 = max(x, xx), x1 = min(x + w, xx + 17), n = (i * 7 + j * 5 + s * 3) % 6; if (n < 2) R(x0, yy, x1 - x0, q, mix(P2, P3, .4)); else if (n === 4) R(x0, yy, x1 - x0, q, mix(P2, P1, .35)); if (xx >= x) R(xx, yy, 1, q, P1); if (n === 3 && xx > x && x1 - x0 > 12) { R(x0 + 5, yy + 3, 3, 1, P1); P(x0 + 8, yy + 4, P1); } } R(x, yy, w, 1, P3); R(x, yy + q - 1, w, 1, P1); }
  };
  const cornisa = (x, y, w) => { R(x - 2, y, w + 4, 4, P3); R(x - 2, y, w + 4, 1, P4); R(x - 2, y + 4, w + 4, 1, P0); };
  const liana = (x, y, n, s) => { let px = x, py = y; for (let i = 1; i <= n; i++) { const nx = x + rd(sin(i * .9 + s) * 2.4), ny = y + i * 7; L(px, py, nx, ny, V0, 1); px = nx; py = ny; const d = i % 2 ? 1 : -1; PG([[nx, ny - 3], [nx + d * 6, ny - 5], [nx + d * 5, ny], [nx, ny]], i % 3 ? V3 : MU2); R(nx + (d > 0 ? 1 : -4), ny - 3, 3, 1, V1); } EB(px - 2, py - 1, 4, 5, V3); };
  const hojota = (x, y, l, d, c) => { PG([[x, y], [x + d * l * .4, y - l * .55], [x + d * l, y - l * .5], [x + d * l * .7, y - l * .12]], c); L(x, y, x + d * l * .8, y - l * .4, mix(c, V0, .5)); };
  const mata = (x, l, c) => { for (const [d, k] of [[-1, 1], [1, 1]]) { hojota(x, 0, l * k, d, c); PG([[x, 0], [x + d * l * .75, -l * .2], [x + d * l * 1.05, -l * .02], [x + d * l * .7, 0]], mix(c, V0, .25)); } PG([[x - 2, 0], [x - 3, -l * .6], [x, -l], [x + 3, -l * .6], [x + 2, 0]], lt(c, .12)); R(x, -l + 3, 1, l - 3, mix(c, V0, .4)); };

  const idolo = (cx, y) => { // gato sentado de oro, visto de frente
    TL([[cx + 6, y - 2], [cx + 10, y - 3], [cx + 10, y - 9], [cx + 8, y - 11]], OROO, 2);
    PG([[cx - 8, y], [cx - 6, y - 12], [cx + 6, y - 12], [cx + 8, y]], ORO); PG([[cx + 2, y], [cx + 3, y - 12], [cx + 6, y - 12], [cx + 8, y]], OROO); R(cx - 5, y - 9, 2, 8, OROC); R(cx - 1, y - 6, 1, 6, OROO); EB(cx - 6, y - 3, 6, 3, OROC); EB(cx + 1, y - 3, 6, 3, ORO);
    PG([[cx - 8, y - 18], [cx - 7, y - 28], [cx - 1, y - 22]], ORO); PG([[cx + 8, y - 18], [cx + 7, y - 28], [cx + 1, y - 22]], ORO); PG([[cx - 6, y - 21], [cx - 6, y - 25], [cx - 3, y - 22]], OROO); PG([[cx + 6, y - 21], [cx + 6, y - 25], [cx + 3, y - 22]], OROO);
    EB(cx - 8, y - 24, 16, 13, ORO); EB(cx - 7, y - 23, 11, 8, OROC); EB(cx - 5, y - 21, 11, 8, ORO); R(cx - 5, y - 19, 3, 3, '#1f7a58'); R(cx + 2, y - 19, 3, 3, '#1f7a58'); P(cx - 5, y - 19, '#a8ffd0'); P(cx + 2, y - 19, '#a8ffd0'); R(cx - 1, y - 16, 2, 1, OROO); R(cx - 2, y - 14, 4, 1, OROO); R(cx - 5, y - 12, 10, 2, '#c8503c'); P(cx - 1, y - 11, '#8af0ff'); P(cx, y - 11, '#8af0ff');
  };

  // la bola: piedra pintada, con un remiendo de diario y un agujero donde se ve el alambre
  const BR = 31, bola = q => una('bola' + q, () => draw(BR * 2, BR * 2, () => {
    const an = q / BR, ca = cos(an), sa = sin(an);
    EB(0, 0, BR * 2, BR * 2, (i, j) => {
      const x = i - BR + .5, y = j - BR + .5, u = x * ca + y * sa, v = -x * sa + y * ca, r = sqrt(x * x + y * y), l = (-x * .55 - y * .83) / BR + (((fl(u) * 7 + fl(v) * 13) % 5) - 2) * .015;
      const hx = u + 9, hy = v - 7, hh = hx * hx / 121 + hy * hy / 90; // agujero
      if (hh < 1) { if (hh > .74) return CTc; const m = (fl(u + v + 80) % 6 === 0) || (fl(u - v + 80) % 6 === 0); if (m) return '#d4d8e0'; return fl(u + 64) % 12 < 3 ? '#7a5230' : NG; }
      if (hh < 1.3) return CTo;
      if (u > 0 && u < 19 && v > -21 && v < -5) { const e = u < 1.2 || u > 17.8 || v < -19.8 || v > -6.2; if (e) return '#b8b09c'; const f = fl(v + 40); if (f < 24 && f > 21 && u > 3 && u < 14) return '#4a4650'; if (f > 24 && f % 2 && fl(u) !== 9 && u > 2 && u < 17) return '#a09a90'; return '#f0ead8'; }
      if ((u > -3 && u < 3 && v > -23 && v < -17) || (u > 15 && u < 22 && v > -9 && v < -3)) return '#e8d070'; // cintas
      const g1 = abs(u - 12 - sin(v * .4) * 2) < .7 && v > 2 && v < 20, g2 = abs(v + 14 + sin(u * .5) * 1.6) < .7 && u < -8 && u > -24; if (g1 || g2) return P0;
      const c1 = (u - 17) ** 2 + (v - 9) ** 2 < 10, c2 = (u + 19) ** 2 + (v + 5) ** 2 < 8; if (c1 || c2) return P1;
      if (r > BR - 1.6 && l < .2) return P0; return l > .62 ? P4 : l > .22 ? P3 : l > -.3 ? P2 : l > -.68 ? P1 : P0;
    });
  }));

  const altar = () => S(58, 40, (w, h) => { // dintel sobre dos pilares, de cartón
    R(15, 9, 28, 31, NG); R(15, 9, 28, 3, '#1a1420'); R(18, 18, 22, 22, '#3a3040');
    for (const x of [2, 40]) { piedras(x, 9, 16, 31, x, 8); R(x, 9, 2, 31, P3); R(x + 14, 9, 2, 31, P1); EB(x + 3, 14, 10, 9, P1); EB(x + 4, 15, 8, 7, P4); PG([[x + 4, 17], [x + 4, 12], [x + 8, 15]], P4); PG([[x + 12, 17], [x + 12, 12], [x + 8, 15]], P4); P(x + 6, 18, INK); P(x + 9, 18, INK); R(x + 7, 20, 2, 1, P0); }
    R(0, 0, 58, 9, P3); R(0, 1, 58, 1, P4); R(0, 7, 58, 2, P1); R(0, 0, 58, 1, CREAM); for (let x = 4; x < 54; x += 8) { R(x, 3, 4, 3, P1); P(x + 1, 3, P4); }
    PG([[40, 40], [40, 29], [46, 33], [50, 40]], CT); for (let y = 32; y < 40; y += 2) R(41, y, 1 + (y - 31) * .8, 1, CTo); PG([[40, 29], [46, 33], [50, 40], [52, 38], [47, 30]], CTc); // esquina despegada: se ve el cartón
    EB(20, 27, 18, 11, V1); EB(23, 24, 12, 12, V2); EB(26, 22, 6, 7, V3); R(24, 34, 10, 6, '#a85a3c'); R(23, 33, 12, 2, '#c87850'); // helecho en maceta, guardado adentro
    R(6, 0, 7, 4, MU2); R(7, 4, 2, 4, MU2); R(11, 4, 1, 2, MU1); R(6, 0, 7, 1, CREAM);
  });

  const emp1 = { top: '#d8843c', bot: '#3f5a86', skin: SKINS[1], hat: ['cap', '#3f8a8a'] }, emp2 = { top: '#5a9a8a', bot: '#54465e', skin: SKINS[3], hat: ['bandana', '#e0a03a'], hair: '#241a28' }, pint = { top: '#f0e8dc', bot: '#6a86a8', skin: SKINS[0], hair: '#8a4a2a', longHair: 1, hat: ['cap', '#e8c04a'] }, cana = { top: '#a8506a', bot: '#3a4a6a', skin: SKINS[4], hair: '#c8803a', hat: ['beanie', '#4a86a8'] };
  const TX = 205;
  SET.templo = {
    w: 380, n: ['El ídolo de los bigotes', 'The Whiskered Idol', 'O ídolo de bigodes'],
    fondo(w) {
      puntal(w - 22, 80, 1); puntal(22, 80, -1);
      bastidor(26, -116, w - 52, 116, '#8fb49a'); const X1 = w - 26;
      for (let i = 0; i < 4; i++) { const y = -116 + i * 16, c = ['#c6d4a4', '#b2c89e', '#a0bc98', '#8fb090']; R(26, y, w - 52, 68, c[i]); if (i) DI(26, y, w - 52, 1, c[i - 1]), DI(26, y + 2, w - 52, 1, c[i - 1], 1); }
      for (let i = 0; i < 17; i++) { const x = 26 + i * 19, r = 22 + (i * 7) % 9; EB(min(x, X1 - r), -70 - (i * 11) % 17, min(r, X1 - x), 26, '#7aa286'); } R(26, -58, w - 52, 58, '#7aa286');
      for (let i = 0; i < 12; i++) { const x = 28 + i * 27; if (x < X1 - 24) { EB(x, -56 - (i * 13) % 14, 25, 24, '#5e8a70'); EB(x + 4, -54 - (i * 13) % 14, 12, 7, '#70987a'); } } R(26, -44, w - 52, 44, '#5e8a70');
      for (const [x, h, d] of [[44, 88, 1], [122, 96, -1], [334, 92, -1], [286, 100, 1]]) { for (let i = 0; i < h; i += 5) R(x + d * (i / 22 | 0), -i - 5, 4, 5, (i / 5) % 2 ? '#5c6a4c' : '#6a7856'); const px = x + d * (h / 22 | 0) + 2; for (const [a, b, e, f] of [[-9, -8, -17, 2], [9, -8, 17, 2], [-6, -13, -14, -9], [6, -13, 14, -9]]) if (px + e > 26 && px + e < X1) { TL([[px, -h], [px + a, -h + b * .7], [px + e, -h + f]], V2, 3); TL([[px, -h - 1], [px + a, -h + b * .7 - 1]], V3, 1); } EB(px - 3, -h, 3, 4, '#8a6a42'); EB(px + 1, -h + 1, 3, 4, '#8a6a42'); } // palmeras pintadas
      R(22, -124, w - 44, 4, LAC.maderaO); R(22, -124, w - 44, 1, LAC.maderaC); for (const x of [66, 190, 314]) R(x, -139, 1, 15, '#c8b088');
      // el templo: una fachada recortada con cara de gato
      const T1 = TX - 76, W1 = 152; R(T1 + W1, -33, 4, 33, CTo); R(TX + 63, -62, 4, 28, CTo); R(TX + 48, -90, 4, 28, CTo); // canto de cartón
      piedras(TX - 48, -90, 96, 28, 1); cornisa(TX - 48, -91, 96); piedras(TX - 63, -62, 126, 29, 2); cornisa(TX - 63, -63, 126); piedras(T1, -33, W1, 33, 3); cornisa(T1, -34, W1);
      for (const s of [-1, 1]) { PG([[TX + s * 40, -88], [TX + s * 36, -118], [TX + s * 10, -97], [TX + s * 10, -88]], P2); PG([[TX + s * 34, -92], [TX + s * 33, -109], [TX + s * 17, -96]], '#a86a54'); L(TX + s * 36, -117, TX + s * 11, -98, P4); }
      PG([[TX - 40, -92], [TX - 28, -100], [TX + 28, -100], [TX + 40, -92], [TX + 43, -72], [TX + 36, -56], [TX - 36, -56], [TX - 43, -72]], P3); R(TX - 28, -100, 56, 1, P4); PG([[TX - 37, -59], [TX + 37, -59], [TX + 36, -56], [TX - 36, -56]], P1);
      for (const x of [-9, -1, 7]) PG([[TX + x - 1, -99], [TX + x + 4, -99], [TX + x + 1.5, -90]], P1); // rayas de la frente
      for (const s of [-1, 1]) { const ex = TX + s * 21; EB(ex - 11, -90, 22, 17, P1); EB(ex - 9, -88, 18, 13, NG); EB(ex - 7, -87, 14, 11, '#d8a43c'); EB(ex - 5, -86, 8, 5, '#f4d070'); R(ex - 1, -87, 3, 11, NG); for (const v of [0, 5]) L(TX + s * 28, -68 + v, TX + s * 40, -71 + v * 2, P1); }
      PG([[TX - 6, -76], [TX + 6, -76], [TX, -69]], '#a86a54'); R(TX - 6, -76, 12, 1, '#c88a70'); R(TX - 1, -69, 2, 4, P1); TL([[TX - 14, -67], [TX - 8, -64], [TX, -66], [TX + 8, -64], [TX + 14, -67]], P1, 2);
      R(TX - 29, -62, 58, 62, P3); R(TX - 29, -62, 3, 62, P4); R(TX + 26, -62, 3, 62, P1); for (let y = -52; y < 0; y += 10) R(TX - 29, y, 58, 1, P1); R(TX - 22, -58, 44, 58, NG); R(TX - 18, -54, 36, 54, '#3c3040'); // puerta = boca
      PG([[TX - 9, -58], [TX + 9, -58], [TX + 19, 0], [TX - 19, 0]], '#ffe9a826'); PG([[TX - 5, -58], [TX + 5, -58], [TX + 12, 0], [TX - 12, 0]], '#ffe9a830');
      for (const s of [-1, 1]) { PG([[TX + s * 20, -58], [TX + s * 11, -58], [TX + s * 15.5, -43]], '#efe6cc'); L(TX + s * 19, -57, TX + s * 16, -46, P3); }
      R(TX - 13, -5, 26, 5, P2); R(TX - 13, -5, 26, 1, P4); R(TX - 9, -14, 18, 9, P1); R(TX - 9, -14, 3, 9, P2); EB(TX - 3, -12, 6, 6, P3); R(TX - 12, -18, 24, 4, P3); R(TX - 12, -18, 24, 1, P4); R(TX - 12, -15, 24, 1, P0); idolo(TX, -18);
      // el lado sin terminar: cartón pelado con los bloques dibujados a lápiz
      PG([[TX + 44, -33], [TX + 76, -33], [TX + 76, 0], [TX + 38, 0], [TX + 41, -8], [TX + 37, -16], [TX + 45, -24]], CT); for (const y of [-25, -17, -9]) R(TX + 46, y, 30, 1, CTo); for (const [x, y] of [[54, -33], [68, -33], [60, -25], [74, -25], [52, -17], [66, -17], [58, -9], [72, -9]]) R(TX + x, y + 1, 1, 7, CTo); PG([[TX + 48, -58], [TX + 63, -58], [TX + 63, -34], [TX + 41, -34], [TX + 46, -42], [TX + 43, -50]], CT); for (const y of [-51, -43]) R(TX + 47, y, 16, 1, CTo); for (const [x, y] of [[56, -58], [51, -51], [60, -43]]) R(TX + x, y + 1, 1, 7, CTo); cornisa(TX + 40, -34, 36);
      R(T1 + 3, -27, 15, 4, '#d8d2c4'); R(T1 + 3, -24, 15, 1, '#a8a294'); PG([[T1, 0], [T1, -11], [T1 + 11, 0]], CT); PG([[T1, -11], [T1 + 11, 0], [T1 + 13, -4], [T1 + 5, -13]], CTc); // cinta y esquina despegada
      for (const [x, y, n] of [[T1 + 20, -34, 8], [TX - 62, -63, 12], [TX - 45, -91, 14], [TX + 30, -63, 10], [TX + 50, -63, 9]]) { R(x, y, n, 2, MU2); R(x + 2, y + 2, 3, 3, MU2); R(x + n - 3, y + 2, 2, 2, MU1); }
      liana(38, -120, 8, 0); liana(58, -120, 4, 2); liana(142, -120, 7, 1); liana(154, -120, 3, 3); liana(258, -120, 5, 2); liana(272, -120, 8, 0); liana(300, -120, 6, 4); liana(342, -120, 6, 1); liana(314, -120, 3, 2);
      mata(36, 17, V2); mata(134, 13, V3); mata(288, 18, V2); mata(350, 13, V3);
      // escalera de la pintora
      for (const [a, b] of [[266, 262], [276, 280]]) L(a, -30, b, -1, '#c8905a', 2); for (const y of [-7, -14, -21]) R(264 + (-7 - y) / 6, y, 15 - (-7 - y) / 4, 2, '#e0b070'); R(264, -31, 16, 3, '#e8bc7c');
      if(!SET.enJuego) g.drawImage(una('alt', altar), 290, -42);
      L(365, -12, 356, -62, '#e0b070', 2); L(366, -12, 357, -62, '#8a5a3c');
    },
    piso(w, h) {
      R(0, 0, w, h, '#7a6c58'); let y = 3, a = 11;
      for (let j = 0; y < h; j++, a += 3) { for (let i = 0, x = -((j * 19) % 34); x < w; i++, x += 34 + j * 3) { const q = min(34 + j * 3, w - x), n = (i * 5 + j * 3) % 4; R(x, y, q, a, ['#84755f', '#7a6c58', '#8c7d66', '#75674f'][n]); R(x, y, q, 1, '#a09078'); R(x, y + a - 1, q, 1, '#54483c'); R(x + q - 1, y, 1, a, '#54483c'); if (n === 1 && q > 18) { R(x + 9, y + 4, 5, 1, '#5c5042'); R(x + 13, y + 5, 3, 1, '#5c5042'); } if (n === 3 && q > 10) { R(x, y + a - 3, 8, 2, MU1); R(x + 2, y + a - 4, 4, 1, MU2); } if (n === 2 && a > 12 && q > 30) { const cx = x + (q >> 1), cy = y + (a >> 1); EB(cx - 3, cy, 7, 5, '#5c5042'); for (const d of [-5, -1, 3]) EB(cx + d, cy - 4 + (d === -1 ? -1 : 0), 3, 3, '#5c5042'); } } y += a; }
      R(0, 0, w, 1, '#fff0c8'); R(0, 1, w, 1, '#d8c498'); R(0, 2, w, 1, '#463a34');
      for (const x of [128, 244]) { R(x, 6, 10, 2, LAC.cinta); R(x + 4, 4, 2, 6, LAC.cinta); } TL([[0, 22], [60, 24], [96, 20], [150, 25], [230, 21], [300, 25], [w, 22]], '#2a2230', 2); for (const x of [60, 230]) R(x, 20, 5, 6, LAC.cinta);
    },
    obst: [
      { x: 142, f: () => una('oT', () => S(13, 14, () => { R(1, 3, 11, 11, '#c8603c'); R(1, 3, 2, 11, '#f09a62'); R(10, 3, 2, 11, '#8a3a30'); PG([[1, 5], [1, -1], [6, 3]], '#f09a62'); PG([[12, 5], [12, -1], [7, 3]], '#c8603c'); R(3, 5, 3, 3, ORO); R(8, 5, 3, 3, ORO); P(4, 6, INK); P(9, 6, INK); R(5, 9, 4, 1, '#5ab0a0'); R(4, 10, 6, 2, INK); P(4, 10, CREAM); P(9, 10, CREAM); R(0, 12, 13, 2, '#5ab0a0'); R(0, 13, 13, 1, '#2f7470'); })) },
      { x: 232, f: () => una('oC', () => S([20, 1], [13, 3], () => { EB(1, -2, 8, 8, P2); EB(2, -2, 5, 4, P4); EB(11, -2, 8, 8, P1); EB(12, -2, 5, 4, P3); EB(6, -3, 9, 8, P3); EB(7, -3, 5, 4, P4); R(0, 3, 20, 10, '#b8844e'); R(0, 3, 20, 1, CREAM); R(0, 7, 20, 1, '#7a5230'); R(0, 12, 20, 1, '#7a5230'); R(0, 4, 2, 9, '#d8a86c'); R(18, 4, 2, 9, '#7a5230'); EB(8, 8, 5, 4, CREAM); P(8, 7, CREAM); P(10, 6, CREAM); P(12, 7, CREAM); })) },
      { x: 345, y: 24, f: t => { const k = fl(t * 4) % 2; return una('oA' + k, () => { const c = S([15, 3], [12, 24], () => { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const y = 4 + i * 2; TL([[7, y + 1], [7 + s * 6, y - 3 + i + (k ^ i & 1)], [7 + s * 8, y + 2 + i]], '#6a4a86', 1); } EB(3, 2, 9, 9, '#7a56a0'); EB(4, 2, 5, 4, '#9c78c4'); R(4, 6, 3, 3, '#fff'); R(8, 6, 3, 3, '#fff'); P(5, 7, INK); P(9, 7, INK); R(6, 10, 3, 1, '#ffb0c0'); }); const o = g; g = c.getContext('2d'); R(11, 0, 1, 26, '#e8e0f0'); g = o; return c; }); } }
    ],
    pieza: { x: 290, f: () => una('alt', altar) },
    vivo(w, t) {
      const q = rd(sin(t * 1.3) * 5), k = 1 + (fl(t * 4) & 1), bx = 62 + q; // la bola va y viene: empujan y se les vuelve
      EB(bx + 8, -3, 48, 4, '#2a223040'); g.drawImage(bola(q), bx, -BR * 2); PG([[bx + 47, 0], [bx + 57, 0], [bx + 57, -6]], LAC.maderaC);
      pone(gente('e2', emp2, k), 36 + q); L(47 + q, -14, 62 + q, -20, emp2.top, 2); R(62 + q, -22, 2, 4, SKINS[3]);
      pone(gente('e1', emp1, 3 - k), 47 + q); L(59 + q, -14, 66 + q, -13, emp1.top, 2); R(66 + q, -15, 2, 4, SKINS[1]);
      const s = (t * 1.5) % 2; if (s < 1) { P(44 + q, -25 - s * 4, '#c8f0ff'); P(56 + q, -26 - s * 3, '#c8f0ff'); }
      const b = rd(sin(t * 4) * 3); pone(gente('pi', pint), 264, -31, 1); L(267, -45, 260, -44 + b, pint.top, 2); L(259, -44 + b, 254, -46 + b, '#8a5a3c'); R(250, -48 + b, 4, 5, P2); R(249, -48 + b, 1, 5, P4); R(278, -29, 1, 3, '#5a546e'); R(275, -26, 7, 6, '#8a86a0'); R(275, -26, 7, 2, P2); // brocha y balde
      pone(gente('ca', cana), 363, 0, 1); L(366, -13, 363, -14, cana.top, 2); // el que baja la araña de goma con una caña
      const br = fl(t * 3) % 6, [dx, dy] = [[-10, -44], [8, -40], [-6, -26], [11, -30], [2, -47], [-12, -34]][br]; R(TX + dx - 2, dy, 5, 1, '#fffbe0'); R(TX + dx, dy - 2, 1, 5, '#fffbe0');
      for (let i = 0; i < 5; i++) { const v = (t * .14 + i * .21) % 1; P(TX - 12 + i * 6 + sin(t + i) * 2, -54 + v * 48, '#ffe9a8a0'); }
      for (let i = 0; i < 3; i++) { const v = (t * .16 + i * .37) % 1, x = 116 + i * 74 + sin(t * 2 + i) * 6; R(x, -112 + v * 110, 3, 1, V3); P(x + 1, -111 + v * 110, MU2); }
    }
  };
}
// Sets del estudio, archivo d: naves con pantalla verde (espacio) y laboratorio en blanco y negro (monstruo)
{
  /* ---------- gente del equipo: sin contorno, apagada, con brazos a medida ---------- */
  // o: d (1 mira a la derecha, -1 a la izquierda), top, bot, skin, hair, gorra, vincha, largo, manos [[x,y],[x,y]] medidas desde los pies
  const per = o => {
    const d = o.d || 1, r = (x, y, w, h, c) => R(d > 0 ? x : 1 - x - w, y, w, h, c), sk = o.skin || SKINS[0], bo = o.bot || '#3c4468', tp = o.top || '#4a4a5e', pi = o.paso || 0;
    const mano = (m, c) => { const X = v => d > 0 ? v : -v; const hx = X(m[0]), hy = m[1], sx = X(m[2] ?? 0); L(sx, -13, hx, hy, c, 2); R(hx, hy, 2, 2, sk); };
    if (o.manos && o.manos[1]) mano(o.manos[1], dk(tp, .25));
    r(-2 - pi, -7, 3, 7, dk(bo, .15)); r(1 + pi, -7, 3, 7, bo); r(-2 - pi, -1, 4, 1, '#1c1626'); r(1 + pi, -1, 4, 1, '#1c1626');
    r(-3, -15, 7, 9, tp); r(-3, -15, 2, 9, dk(tp, .15)); r(-3, -7, 7, 1, o.cinto || '#2a2238');
    if (o.chaleco) { r(-3, -14, 7, 2, o.chaleco); r(-3, -10, 7, 1, o.chaleco); }
    r(-3, -22, 7, 7, sk); r(-3, -23, 6, 1, o.hair || '#4a3228'); r(-3, -22, 7, 2, o.hair || '#4a3228'); r(-4, -22, 2, 5, o.hair || '#4a3228'); if (o.largo) r(-5, -21, 2, 9, o.hair || '#4a3228');
    r(1, -19, 1, 2, INK); r(3, -19, 1, 2, INK); r(1, -16, 2, 1, dk(sk, .35));
    if (o.gorra) { r(-4, -24, 7, 3, o.gorra); r(-3, -25, 5, 1, o.gorra); r(2, -22, 4, 1, dk(o.gorra, .25)); }
    if (o.auris) { r(-2, -24, 4, 1, '#1c1626'); r(-3, -21, 3, 4, '#1c1626'); r(-2, -20, 1, 2, '#8a86a0'); r(0, -16, 3, 1, '#1c1626'); }
    if (o.manos && o.manos[0]) mano(o.manos[0], lt(tp, .08));
  };
  const M = {}, memo = (k, fn) => M[k] || (M[k] = fn()); // lienzos ya horneados de este archivo
  const velo = (w, h, c) => { g.globalCompositeOperation = 'source-atop'; R(0, 0, w, h, c); g.globalCompositeOperation = 'source-over'; }; // apaga un dibujo ya hecho
  const lam = (id, w, h, fn) => memo('estD_' + id, () => draw(w, h, fn));
  const gente = (id, x, y, o) => g.drawImage(lam('p' + id, 44, 40, () => { g.translate(20, 38); per(o); }), rd(x) - 20, rd(y) - 38);
  const ruido = n => { const v = sin(n * 127.1) * 43758.5; return v - fl(v); };

  /* ==================== ESPACIO: pasillo de nave y croma verde ==================== */
  const V = '#4a9466', VO = '#3f8058', VC = '#5ca678', CEL = '#7ad8e8', AMB = '#e8b45a', RO = '#d8586a', PLA = '#b4bccc', PLO = '#7e8aa2';

  const octo = k => { const cx = 101, cy = -52, hw = 75 * k, a = 66 * k, b = 52 * k, q = 24 * k; return [[cx - hw + q, cy - a], [cx + hw - q, cy - a], [cx + hw, cy - a + q], [cx + hw, cy + b - q * .7], [cx + hw - q, cy + b], [cx - hw + q, cy + b], [cx - hw, cy + b - q * .7], [cx - hw, cy - a + q]].map(p => p.map(rd)); };
  const pasillo = () => {
    const niv = [1, .77, .59, .45, .34], cara = ['#5c6888', '#8290ae', '#94a2bc', '#4a5474', '#6a7694', '#4a5474', '#a2b0c8', '#8e9cb8'];
    niv.forEach((k, n) => {
      const A = octo(k), B = octo(niv[n + 1] || .28), s = n * .13;
      for (let e = 0; e < 8; e++) PG([A[e], A[(e + 1) % 8], B[(e + 1) % 8], B[e]], dk(cara[e], s));
      if (n < 4) { // paneles y tiras de luz en perspectiva
        const en = (e, f, q) => { const a = A[e], b = A[(e + 1) % 8], c = B[e], d = B[(e + 1) % 8], m = (u, v, w) => u + (v - u) * w; return [m(m(a[0], b[0], f), m(c[0], d[0], f), q), m(m(a[1], b[1], f), m(c[1], d[1], f), q)]; };
        for (const e of [2, 6]) { PG([en(e, .2, .25), en(e, .5, .25), en(e, .5, .85), en(e, .2, .85)], dk('#3c4668', s * .6)); PG([en(e, .62, .25), en(e, .84, .25), en(e, .84, .85), en(e, .62, .85)], dk('#66749a', s)); }
        for (const e of [1, 7]) PG([en(e, .35, .22), en(e, .65, .22), en(e, .65, .88), en(e, .35, .88)], dk('#c8f0f0', s * .7));
        PG([en(0, .4, .2), en(0, .6, .2), en(0, .6, .9), en(0, .4, .9)], dk('#dcecf0', s * .7));
        for (const f of [.3, .5, .7]) { const p = en(4, f, 0), q = en(4, f, 1); L(p[0], p[1], q[0], q[1], dk('#535f7e', s)); }
      }
    });
    niv.forEach((k, n) => { const A = octo(k), c = dk('#ccd4e2', n * .1), gr = n < 2 ? 3 : 2; for (let e = 0; e < 8; e++) { const a = A[e], b = A[(e + 1) % 8]; if (n || e !== 4) L(a[0] - 1, a[1] - (e > 2 && e < 6 ? gr - 1 : 0), b[0] - 1, b[1] - (e > 2 && e < 6 ? gr - 1 : 0), e > 2 && e < 6 ? dk(c, .3) : c, gr); } });
    // compuerta del fondo, con ojo de buey
    PG(octo(.28), '#39425f'); R(86, -66, 30, 29, '#8c98b2'); R(86, -66, 30, 2, '#b8c2d4'); R(100, -64, 2, 27, '#39425f'); EB(92, -62, 18, 18, '#d0d8e4'); EB(94, -60, 14, 14, '#181c3c'); EB(98, -56, 12, 12, '#c88a5a'); EB(98, -56, 7, 7, '#e0aa74'); R(96, -58, 1, 1, '#fff'); R(103, -59, 1, 1, '#fff');
    for (let x = 86; x < 116; x += 6) PG([[x, -37], [x + 3, -37], [x + 6, -41], [x + 3, -41]], AMB);
  };
  const croma = () => {
    R(186, -118, 164, 118, V);
    for (let i = 0; i < 12; i++) { const x = 188 + i * 14; R(x, -116, 3, 104, VO); R(x + 3, -116, 2, 100, VC); }
    R(186, -10, 164, 10, VC); R(186, -11, 164, 1, mix(V, VC, .5)); // la tela dobla y sigue por el piso
    for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const x = 197 + i * 28, y = -104 + j * 26; R(x - 3, y, 7, 1, '#e8f0c8'); R(x, y - 3, 1, 7, '#e8f0c8'); }
    R(182, -122, 172, 3, LAC.hierroC); R(182, -120, 172, 1, LAC.hierro); for (let x = 190; x < 350; x += 13) { R(x, -123, 3, 6, LAC.tela); R(x + 1, -118, 1, 2, '#c8c4d4'); }
    for (const x of [180, 352]) { R(x, -124, 3, 124, LAC.hierro); R(x, -124, 1, 124, LAC.hierroC); R(x - 4, -2, 11, 2, LAC.hierroO); }
  };
  const actor = k => { // traje de captura con pelotitas y camarita en la frente
    const n = '#3a3f58', o = '#2c3048', b = '#f4f4ea', y = k ? -1 : 0;
    L(-4, -14, -10, -20 + y, o, 3); L(-10, -20 + y, -8, -26 + y, o, 3); L(4, -14, 10, -20 - y, n, 3); L(10, -20 - y, 9, -26 - y, n, 3);
    R(-9, -29 + y, 4, 3, SKINS[2]); R(9, -29 - y, 4, 3, SKINS[2]);
    L(-3, -8, -6, -4, o, 3); R(-6, -4, 3, 4, o); L(2, -8, 5, -4, n, 3); R(5, -4, 3, 4, n); R(-7, -1, 5, 1, '#14121e'); R(5, -1, 5, 1, '#14121e');
    R(-4, -16, 9, 10, n); R(-4, -16, 2, 10, o); EB(-4, -25, 9, 9, n); R(-1, -22, 6, 5, SKINS[2]); R(1, -21, 1, 2, INK); R(4, -21, 1, 2, INK); R(1, -18, 3, 1, '#fff');
    R(3, -27, 1, 3, '#8a86a0'); R(3, -28, 6, 1, '#8a86a0'); R(8, -28, 3, 3, '#1c1626'); P(8, -27, CEL);
    for (const [px, py] of [[-9, -20], [-7, -25 + y], [11, -20], [10, -25 - y], [-2, -14], [2, -14], [0, -10], [-5, -3], [6, -3], [-2, -24], [1, -25]]) R(px, py, 2, 2, b);
  };
  const bicho = k => { // lo que se ve en el monitor: el mismo gesto, hecho monstruo espacial
    R(0, 0, 36, 24, '#1c1a40'); for (let i = 0; i < 14; i++) P(ruido(i) * 36, ruido(i + 40) * 20, i % 3 ? '#8a86b8' : '#fff'); EB(23, 2, 11, 11, '#d08858'); EB(24, 3, 6, 5, '#eab07a'); R(20, 8, 17, 1, '#f0d0a0'); R(0, 21, 36, 3, '#6a5a8a');
    const c = '#58b8b4', o = '#3a8a90', y = k ? 1 : 0; TL([[10, 14], [4, 11], [5, 5 + y]], o, 3); TL([[18, 14], [24, 11], [23, 6 - y]], c, 3); EB(8, 5, 13, 17, c); R(8, 17, 3, 5, o); R(13, 18, 3, 4, c); R(18, 17, 3, 5, c); EB(10, 7, 9, 7, '#fff'); EB(13, 8, 4, 5, '#241a3a'); P(14, 9, '#fff'); R(12, 15, 6, 2, '#1c4a5c'); P(13, 15, '#fff'); P(16, 15, '#fff'); L(11, 5, 9, 1, o); L(17, 5, 19, 1, o); R(8, 0, 2, 2, '#f0d060'); R(19, 0, 2, 2, '#f0d060');
  };
  const robot = k => { // cajas de carton pintadas de plateado; abajo, jeans y zapatillas
    const c = '#b2b8c4', o = '#868ea0', ct = '#b08856', cto = '#8a6640', sh = '#c84a58';
    R(-7, -11, 5, 9, '#47608e'); R(3, -11, 5, 9, '#5470a0'); R(-7, -4, 5, 2, '#7c96c0'); R(3, -4, 5, 2, '#7c96c0'); R(-8, -2, 7, 2, sh); R(3, k ? -3 : -2, 7, 2, sh); R(-8, -1, 7, 1, '#f0ece0'); R(3, k ? -2 : -1, 7, 1, '#f0ece0');
    for (const s of [-1, 1]) { const x = s < 0 ? -18 : 14; for (let i = 0; i < 5; i++) { R(x + (s < 0 ? 0 : 1), -31 + i * 3, 5, 2, c); R(x + 1, -29 + i * 3, 4, 1, o); } R(x, -16, 6, 4, SKINS[1]); R(x, -16, 6, 1, o); }
    R(-13, -34, 27, 23, c); R(-13, -34, 3, 23, lt(c, .25)); R(10, -34, 4, 23, o); PG([[-13, -34], [-17, -38], [-4, -37], [-2, -34]], cto); PG([[14, -34], [17, -38], [5, -37], [3, -34]], ct); R(-13, -13, 27, 2, ct); // solapas y borde sin pintar
    R(-8, -31, 16, 10, '#3a4060'); EB(-6, -30, 7, 7, '#f0ece0'); L(-3, -27, -1, -29, sh); for (let i = 0; i < 3; i++) R(3, -30 + i * 3, 3, 2, [RO, AMB, '#6cc088'][i]);
    R(-7, -19, 4, 4, ct); R(-6, -18, 2, 2, cto); PG([[2, -17], [5, -20], [8, -17]], cto); R(4, -17, 3, 3, cto); // flecha de este lado arriba
    R(-9, -49, 19, 13, c); R(-9, -49, 2, 13, lt(c, .25)); R(7, -49, 3, 13, o); R(-9, -49, 19, 1, lt(c, .4)); R(-6, -46, 5, 5, '#2a2c48'); R(2, -46, 5, 5, '#2a2c48'); R(-5, -45, 2, 2, AMB); R(3, -45, 2, 2, AMB); R(-5, -39, 11, 2, '#2a2c48'); for (let x = -4; x < 6; x += 3) R(x, -39, 1, 2, c); R(-3, -36, 7, 2, '#5a6074');
    L(0, -50, k ? 1 : 0, -54, '#5a6074'); EB(k ? -1 : -2, -57, 4, 4, RO); R(-13, -24, 4, 2, '#d8dce4'); R(6, -13, 5, 2, '#d8dce4');
  };
  const ovni = () => { // dos ensaladeras y cinta: se nota la utileria
    EB(12, 0, 22, 18, '#8cc8d4'); EB(15, 2, 7, 6, '#d4f0f0'); EB(19, 6, 8, 9, '#74b080'); R(21, 9, 1, 2, INK); R(24, 9, 1, 2, INK);
    EB(0, 9, 46, 13, '#7c849c'); EB(1, 8, 44, 9, '#b8c0d0'); EB(6, 9, 30, 4, '#d8dee8'); R(1, 15, 44, 2, '#5c647e'); EB(14, 18, 18, 6, '#5c647e'); EB(17, 20, 12, 3, AMB);
  };

  /* ---- el extraterrestre inflable: x = 0 es su eje, y = 0 el piso ---- */
  const AX = 254, A1 = '#a478cc', A2 = '#7e56a8', A3 = '#5a3a80', A4 = '#c8a4e4', A5 = '#ecd8f4', PAN = '#d4b4e2', PAO = '#b48ccc';
  const lobo = (x, y, w, h, c = A1, o = A2) => { EB(x, y, w, h, o); EB(x, y, w - max(2, rd(w * .07)), h - max(2, rd(h * .1)), c); }; // globo: la sombra queda abajo a la derecha
  const costura = (x0, y0, x1, y1, f) => { for (let y = y0; y < y1; y++) { const u = (y - y0) / (y1 - y0) * 2 - 1, x = rd(x0 + (x1 - x0) * sqrt(max(0, 1 - u * u))); P(x, y, A2); if ((y - y0) % 4 === 1) R(x + (f < 0 ? -1 : 0), y, 2, 1, A3); } };
  const manito = (x, y, d) => { for (const [a, b] of [[-7, -9], [-2, -12], [4, -9]]) lobo(x + a * d - 3, y + b, 7, 9); lobo(x - 7, y - 6, 15, 13); EB(x - 5, y - 5, 5, 4, A4); };
  const brazo = k => { // el que saluda; el hombro esta en 0,0
    const hx = [-21, -17, -12][k], hy = [-24, -27, -28][k];
    TL([[4, 2], [-8, -2], [hx, hy + 4]], A2, 12); TL([[3, 0], [-9, -4], [hx - 1, hy + 4]], A1, 9); TL([[-1, -4], [-10, -8]], A4, 2); R(hx - 5, hy + 7, 11, 1, A3); manito(hx, hy, 1);
  };
  const globo = (b, cerrado) => { // b: cuanto aire tiene (0 a 2)
    const c = -b;
    for (const s of [-1, 1]) { TL([[s * 17, -96 + c], [s * 22, -106 + c], [s * 27, -111 + c]], A2, 6); TL([[s * 17 - 1, -97 + c], [s * 22 - 1, -107 + c], [s * 27 - 1, -111 + c]], A1, 4); lobo(s * 28 - 6, -120 + c, 12, 12, '#f0cc60', '#c4943c'); EB(s * 28 - 4, -118 + c, 4, 4, '#fff0b8'); }
    TL([[36, -46], [47, -50], [52, -58]], A2, 11); TL([[36, -48], [46, -52], [51, -59]], A1, 8); R(46, -60, 11, 1, A3); manito(53, -64, -1); // brazo quieto
    for (const x of [-40, 9]) { lobo(x, -17, 31, 18); for (let i = 0; i < 3; i++) lobo(x + 1 + i * 9, -9, 10, 9, A4, A1); }
    lobo(-46 - b, -60, 92 + b * 2, 55); EB(-25, -52, 50, 45, PAO); EB(-25, -52, 48, 43, PAN); // panza
    for (const [y, m] of [[-42, 21], [-32, 24], [-22, 22], [-13, 14]]) for (let x = -m; x < m; x++) { const q = y + rd((1 - (x / m) ** 2) * 2); P(x, q, PAO); if ((x + 60) % 5 === 0) R(x, q - 1, 1, 3, PAO); }
    EB(-42 - b, -48, 10, 24, A4); EB(-39 - b, -49, 11, 26, A1); R(-40 - b, -45, 2, 6, A5);
    lobo(-41, -103 + c, 82, 62); // cabeza
    for (let x = -30; x < 31; x++) { const y = -44 + rd(-c * 0 + (1 - (x / 31) ** 2) * 3); P(x, y, A3); if ((x + 60) % 4 === 0) R(x, y - 1, 1, 3, A3); } // union de cabeza y cuerpo
    costura(0, -103 + c, -32, -42, -1); costura(0, -103 + c, 31, -42, 1); for (let y = -103 + c; y < -92 + c; y++) { P(0, y, A2); if (y % 3 === 0) R(-1, y, 3, 1, A3); }
    EB(-31, -99 + c, 20, 10, A4); EB(-30, -96 + c, 22, 10, A1); R(-24, -98 + c, 6, 2, A5); R(-16, -99 + c, 2, 1, A5);
    for (const s of [-1, 1]) { EB(s * 11 - 2, -104 + c, 5, 5, '#e8e0cc'); P(s * 11, -102 + c, A3); }
    // ojos: uno enorme y dos chicos
    const ojo = (x, y, d, p) => {
      EB(x - 1, y - 1, d + 2, d + 2, A3);
      if (cerrado) { EB(x, y, d, d, A4); for (let i = 1; i < d - 1; i++) R(x + i, y + rd(d * .55 + (1 - (2 * i / (d - 1) - 1) ** 2) * d * .2), 1, 2, A3); return; }
      EB(x, y, d, d, '#c8d0e0'); EB(x, y, d - 1, d - 2, '#fff'); const q = rd(d * .62), X = x + rd((d - q) / 2) + p, Y = y + rd((d - q) / 2) + 1; EB(X, Y, q, q, '#3a7c88'); EB(X + 1, Y + 1, q - 2, q - 2, '#241a3a'); R(X + 2, Y + 2, rd(q * .3), rd(q * .3), '#fff'); P(X + q - 4, Y + q - 4, '#b8e8e8');
    };
    ojo(-36, -84 + c, 17, -1); ojo(19, -84 + c, 17, -1); ojo(-14, -94 + c, 28, -2);
    EB(-33, -63 + c, 11, 6, '#d880b0'); EB(22, -63 + c, 11, 6, '#d880b0');
    for (let i = 0; i < 10; i++) { const m = rd(13 * sqrt(1 - (i / 10) ** 2)); R(-m, -62 + c + i, m * 2, 1, i > 5 ? '#e8789a' : '#3c2050'); } R(-14, -63 + c, 28, 1, A3); R(-8, -62 + c, 5, 4, '#fff'); R(4, -62 + c, 4, 3, '#fff');
    // parches: uno de tela y una curita
    R(-37, -28, 11, 10, '#e8b45a'); R(-37, -28, 11, 1, '#f4d088'); for (let i = 0; i < 3; i++) { R(-36 + i * 4, -30, 1, 3, A3); R(-36 + i * 4, -19, 1, 3, A3); R(-39, -27 + i * 3, 3, 1, A3); R(-28, -27 + i * 3, 3, 1, A3); }
    PG([[13, -99 + c], [17, -103 + c], [30, -92 + c], [26, -88 + c]], '#f0c8a0'); PG([[18, -96 + c], [21, -99 + c], [25, -95 + c], [22, -92 + c]], '#d8a078'); for (const [x, y] of [[16, -99], [26, -91]]) P(x, y + c, '#b07850');
    // valvula en el ombligo
    EB(-7, -31, 13, 13, '#8a86a0'); EB(-6, -30, 11, 11, '#e4e4ee'); EB(-4, -28, 7, 7, '#5a546e'); TL([[-7, -22], [-11, -19], [-12, -16]], '#6a5a88', 1); EB(-15, -17, 6, 6, '#e4e4ee'); EB(-14, -16, 3, 3, '#a8a4b8');
    // argolla de la soga
    EB(-46 - b, -38, 6, 6, '#e8e0cc'); R(-44 - b, -36, 2, 2, A3);
  };
  const bolsa = (x, y) => { EB(x, y - 9, 16, 9, '#8a6c48'); R(x + 1, y - 5, 14, 5, '#8a6c48'); EB(x, y - 9, 13, 7, '#b8966a'); R(x + 6, y - 11, 4, 3, '#a07e54'); R(x + 5, y - 9, 6, 1, '#e8dcc0'); R(x + 4, y - 5, 6, 1, '#8a6c48'); };
  const inflar = k => { // operario e inflador de pie; 0,0 = piso, a la izquierda la manguera hasta la valvula
    const y = [-16, -13, -10][k]; TL([[-11, -3], [-17, -3], [-23, -8], [-25, -15], [-24, -23]], '#2a2238', 2); R(-26, -27, 5, 5, '#e8455a'); R(-26, -27, 5, 1, '#ff8a92');
    R(-16, -2, 11, 2, '#3c3650'); R(-13, -9, 5, 7, '#d84a5c'); R(-13, -9, 1, 7, '#f08088'); R(-9, -9, 1, 7, '#a03048'); R(-11, y, 1, -9 - y, '#f4f4f4'); 
    g.save(); g.translate(k === 2 ? 0 : 1, k); per({ d: -1, top: '#e0a448', bot: '#46507a', skin: SKINS[1], hair: '#3a2630', gorra: '#d8ccb8', manos: [[9, y - k], [7, y - k]] }); g.restore(); R(-15, y, 9, 2, '#3c3650'); R(-9, y, 2, 2, SKINS[1]); g.clearRect(-4, 0, 12, 4);
  };

  SET.espacio = {
    w: 380, n: ['Naves y croma', 'Spaceship Green Screen', 'Naves e croma'],
    fondo(w, t) {
      hornear(SET.espacio);
      puntal(20, 96, -1); bastidor(26, -118, 150, 118, '#46506e');
      for (let y = -114; y < 0; y += 14) { R(26, y, 150, 1, '#3a4260'); for (const x of [30, 170]) R(x, y + 5, 2, 2, '#6a7694'); }
      pasillo();
      croma();
      // canto del decorado: termina de golpe, en madera cruda
      R(175, -120, 5, 120, LAC.madera); R(175, -120, 1, 120, LAC.maderaC); R(179, -120, 1, 120, LAC.maderaO); for (let y = -108; y < 0; y += 24) { R(174, y, 7, 3, LAC.maderaO); P(176, y + 1, LAC.maderaC); }
      // sogas que bajan de la parrilla y sostienen la cabeza del inflable
      for (const s of [-1, 1]) { const x = AX + s * 11; R(x, -138, 1, 40, '#d8c8a0'); R(x - 1, -139, 3, 3, LAC.hierroC); }
      // monitor: el actor ya convertido en monstruo
      R(160, -22, 4, 20, LAC.hierroO); R(149, -3, 26, 2, LAC.hierroO); for (const x of [149, 171]) EB(x, -3, 4, 4, '#1c1626'); R(141, -50, 42, 30, '#241e34'); R(141, -50, 42, 1, LAC.hierro); R(143, -21, 38, 1, '#3c3650'); R(151, -13, 22, 3, LAC.hierro); R(154, -15, 10, 2, '#1c1626');
      // escalera del que sostiene el plato
      for (const [a, b] of [[354, 359], [377, 371]]) L(a, -2, b, -40, '#c89a4a', 2); for (let y = -8; y > -38; y -= 7) { const q = rd((-y) * .16); R(355 + q, y, 22 - q * 2, 2, '#a87c38'); } R(357, -42, 18, 3, '#dcb060');
      const p = SET.espacio.pieza; if (!SET.enJuego) g.drawImage(p.f(), p.x, -p.f().height + 1);
    },
    piso(w, h) {
      pisoEstudio(w, h, 0, 'NAVE');
      R(26, 0, 154, 16, '#74809c'); for (let x = 26; x < 176; x += 22) { R(x, 4, 21, 10, '#66728e'); R(x + 3, 7, 15, 1, '#54607c'); R(x + 3, 10, 15, 1, '#54607c'); } R(26, 14, 154, 3, LAC.madera); R(26, 16, 154, 1, LAC.maderaO); // tarima de la nave
      R(184, 0, 170, 19, V); R(186, 19, 166, 2, VO); R(184, 9, 170, 1, VC); for (let x = 200; x < 350; x += 36) { R(x - 3, 12, 7, 1, '#e8f0c8'); R(x, 9, 1, 7, '#e8f0c8'); } for (const x of [183, 262, 346]) { R(x, 17, 9, 4, LAC.cinta); R(x + 2, 17, 1, 4, '#c89a20'); }
      R(0, 0, w, 2, '#ece6da'); R(0, 2, w, 1, '#2e283e');
      TL([[0, 25], [60, 27], [110, 23], [165, 26], [205, 24], [250, 28], [320, 25], [w, 27]], LAC.cable, 2); TL([[166, 26], [164, 19], [164, 3]], LAC.cable, 2); for (const x of [84, 232, 330]) { R(x, 21, 5, 9, LAC.cinta); R(x + 4, 21, 1, 9, '#c89a20'); }
    },
    obst: [
      { x: 64, f: t => { const k = fl(t * 8) % 2; return memo('estD_rover' + k, () => S([17, 1], [13, 3], (w, h) => { R(2, 5, 13, 4, '#d8dce8'); R(2, 5, 13, 1, '#fff'); R(3, 8, 11, 1, '#8a92aa'); R(10, 0, 5, 4, '#f0a83c'); R(12, 1, 3, 2, '#23304e'); R(11, 4, 2, 1, '#8a92aa'); R(3, 2, 6, 2, '#3a62b0'); R(5, 4, 1, 1, '#8a92aa'); for (const x of [0, 6, 12]) { EB(x, h - 5, 5, 5, '#3a3450'); P(x + (k ? 1 : 2), h - (k ? 3 : 4), '#fff'); } P(3, -1, k ? '#ff5a7a' : '#fff'); R(3, 0, 1, 2, '#8a92aa'); })); } },
      { x: 92, f: () => memo('estD_roca', () => S(13, 14, (w, h) => { PG([[1, h], [0, 8], [3, 2], [8, 0], [12, 3], [13, 10], [11, h]], '#a88cc0'); PG([[1, 8], [3, 2], [8, 0], [9, 3], [5, 5]], '#d0b8e0'); EB(7, 5, 4, 4, '#7c6498'); EB(3, 8, 3, 3, '#7c6498'); R(8, 10, 5, 4, '#fff4dc'); R(9, 11, 3, 1, '#e8455a'); PG([[1, h], [1, 11], [4, h]], '#fff'); })) },
      { x: 114, f: () => memo('estD_consola', () => S(20, 13, (w, h) => { PG([[0, h], [2, 2], [18, 2], [20, h]], '#c4cad8'); R(1, 0, 18, 3, '#eef0f6'); PG([[3, 8], [4, 4], [16, 4], [17, 8]], '#28304e'); for (let i = 0; i < 4; i++) R(5 + i * 3, 5, 2, 2, ['#ff5a6e', '#ffd24a', '#5ae0f0', '#7ae08a'][i]); R(2, 10, 16, 1, '#8a92aa'); R(8, 9, 5, 4, '#c8965a'); R(8, 9, 5, 1, '#e8bc84'); })) }
    ],
    pieza: { x: 303, f: () => memo('estD_capsula', () => S(58, 40, (w, h) => { // capsula de escape: de frente brilla, de costado es madera terciada
      R(3, 5, 52, h - 7, '#c2c8d6'); R(3, 5, 52, 3, '#dfe4ec'); R(3, h - 9, 52, 7, '#949cb2'); R(3, h - 9, 52, 1, '#6a728c');
      R(43, 5, 12, h - 7, '#c0905a'); R(43, 5, 1, h - 7, '#6a728c'); R(45, 7, 2, h - 11, '#8a6038'); R(52, 7, 2, h - 11, '#8a6038'); L(47, h - 6, 51, 9, '#8a6038', 2); R(45, 20, 9, 2, '#8a6038');
      EB(7, 9, 22, 21, '#7c869e'); EB(9, 11, 18, 17, '#1c2246'); EB(10, 12, 16, 15, '#3c64a0'); PG([[13, 17], [15, 13], [18, 16]], '#e8a45a'); PG([[19, 16], [22, 13], [23, 17]], '#e8a45a'); EB(12, 15, 12, 11, '#e8a45a'); R(15, 19, 1, 2, INK); R(20, 19, 1, 2, INK); R(17, 22, 2, 1, '#f08a9a'); L(11, 15, 14, 12, '#d8f0f8');
      R(32, 11, 8, 11, '#2c3454'); for (let i = 0; i < 3; i++) R(34, 13 + i * 3, 4, 1, ['#5ae0f0', '#ffd24a', '#ff5a6e'][i]); R(32, 25, 8, 2, '#d8586a'); for (let x = 5; x < 40; x += 8) PG([[x, h - 3], [x + 4, h - 3], [x + 7, h - 8], [x + 3, h - 8]], '#e8b45a');
      R(6, h - 2, 8, 2, '#5a6074'); R(38, h - 2, 8, 2, '#5a6074'); R(0, 0, 58, 5, '#eef0f6'); R(0, 4, 58, 1, '#8a92aa'); R(0, 0, 58, 1, CREAM);
    })) },
    vivo(w, t) {
      const k = fl(t * 2) % 2, q = fl(t * 5) % 6, by = rd(sin(t * 1.7) * 2);
      R(98, -34, 6, 1, q % 2 ? RO : '#7a3a4a');
      g.drawImage(lam('robot' + k, 44, 60, () => { g.save(); g.translate(21, 60); robot(k); g.restore(); velo(44, 60, '#5c688850'); }), 27, -60);
      g.drawImage(lam('bicho' + k, 38, 26, () => { R(0, 0, 38, 26, '#14121e'); g.translate(1, 1); bicho(k); }), 143, -48); R(177, -22, 2, 1, q < 3 ? '#ff5a5a' : '#5a2a34');
      // el inflable: respira, pestanea y saluda
      const aire = [0, 1, 2, 2, 1, 0][fl(t * 1.6) % 6], cer = t % 3.7 > 3.52 ? 1 : 0, br = [0, 1, 2, 1][fl(t * 5) % 4];
      g.drawImage(lam('brazo' + br, 48, 56, () => { g.translate(38, 48); brazo(br); }), AX - 38 - 38, -52 - 48);
      g.drawImage(lam('globo' + aire + cer, 132, 126, () => { g.translate(62, 125); globo(aire, cer); }), AX - 62, -125);
      g.drawImage(lam('lastre', 24, 40, () => { L(5, 2, 9, 22, '#d8c8a0'); bolsa(1, 40); bolsa(3, 32); }), AX - 48, -39);
      const f = [0, 0, 1, 2, 2, 1][fl(t * 7) % 6]; g.drawImage(lam('inflar' + f, 40, 34, () => { g.translate(30, 33); inflar(f); }), AX + 26 - 30, -33);
      g.drawImage(lam('actor' + k, 32, 32, () => { g.save(); g.translate(14, 32); actor(k); g.restore(); velo(32, 32, '#4a946626'); }), 183, -32);
      // el plato con su cana, y quien la sostiene
      g.drawImage(lam('cana', 60, 80, () => { L(56, 66, 12, 1, '#7a5a34', 2); L(12, 1, 2, 20, '#e8e4d8'); L(12, 1, 22, 20, '#e8e4d8'); }), 318, -117 + by); g.drawImage(lam('ovni', 46, 26, ovni), 307, -103 + by);
      for (let i = 0; i < 6; i++) R(311 + i * 7, -88 + by, 3, 2, (i + q) % 3 ? '#4a5270' : i % 2 ? AMB : CEL);
      gente('plato', 367, -42, { d: -1, top: '#b06848', bot: '#46507a', skin: SKINS[1], gorra: '#3c4468', manos: [[2, -11], [-6, -9]] });
    }
  };

  /* ==================== MONSTRUO: laboratorio en blanco y negro ==================== */
  const N = ['#1e1e24', '#2e2e36', '#42424c', '#585862', '#70707a', '#8c8c96', '#aaaab2', '#cacad0', '#ececee'], G = '#6ae88a', GO = '#3aa85c';
  const pared = () => {
    for (let j = 0; j < 10; j++) for (let i = -1; i < 12; i++) { // piedra
      const x = 26 + i * 30 + (j % 2) * 15, y = -118 + j * 12, x0 = max(26, x), x1 = min(354, x + 29); if (x1 <= x0) continue;
      const c = mix(N[2], N[3], ruido(i * 7 + j * 13) * .7); R(x0, y, x1 - x0, 11, c); R(x0, y, x1 - x0, 1, lt(c, .1)); if (ruido(i + j * 31) > .8) R(x0 + 5, y + 5, 6, 1, N[1]);
    }
    for (const x of [30, 98, 338]) { R(x, -118, 12, 118, N[4]); R(x, -118, 3, 118, N[5]); R(x + 10, -118, 2, 118, N[2]); R(x - 2, -112, 16, 4, N[5]); R(x - 2, -108, 16, 1, N[2]); R(x - 2, -7, 16, 7, N[4]); R(x - 2, -7, 16, 1, N[6]); }
  };
  const bobina = x => {
    R(x - 11, -8, 23, 8, N[1]); R(x - 11, -8, 23, 1, N[4]); R(x - 8, -14, 17, 6, N[3]); R(x - 8, -14, 17, 1, N[5]); R(x - 5, -11, 3, 2, G); R(x + 3, -11, 3, 2, N[6]);
    R(x - 5, -92, 11, 78, N[4]); for (let y = -90; y < -15; y += 4) { R(x - 7, y, 15, 2, N[6]); R(x - 7, y, 4, 2, N[8]); R(x + 4, y, 4, 2, N[4]); R(x - 5, y + 2, 11, 2, N[2]); }
    EB(x - 12, -99, 25, 9, N[4]); EB(x - 12, -100, 25, 7, N[6]); R(x - 1, -104, 3, 5, N[5]); EB(x - 5, -113, 11, 11, N[6]); EB(x - 4, -112, 5, 5, N[8]);
  };
  const gatote = () => { // 60x86, de frente; despues se inclina junto con la mesa
    const A = '#b0b0ba', AO = '#8a8a96', B = '#dcdce2', C = '#74747f', Z = '#1e1e26';
    const cost = (x0, y0, n, v) => { for (let i = 0; i < n; i++) v ? (R(x0, y0 + i * 4, 1, 3, Z), R(x0 - 2, y0 + 1 + i * 4, 5, 1, Z)) : (R(x0 + i * 4, y0, 3, 1, Z), R(x0 + 1 + i * 4, y0 - 2, 1, 5, Z)); };
    R(2, 0, 56, 86, N[6]); R(2, 0, 56, 1, N[8]); R(2, 0, 1, 86, N[8]); R(4, 2, 52, 82, N[0]); R(5, 3, 50, 80, N[1]); for (const y of [4, 80]) for (const x of [6, 52]) R(x, y, 2, 2, N[6]);
    // patas y cola
    TL([[44, 68], [53, 66], [55, 58], [51, 52]], C, 5); R(50, 57, 6, 2, B); R(48, 65, 3, 5, B);
    EB(14, 62, 14, 18, A); EB(32, 62, 14, 18, C); EB(12, 72, 16, 11, B); EB(32, 72, 16, 11, A); for (const x of [15, 19, 23]) R(x, 74, 2, 3, AO); EB(17, 78, 6, 4, AO); for (const x of [35, 39, 43]) R(x, 74, 2, 3, C); EB(37, 78, 6, 4, C);
    // cuerpo de retazos
    EB(13, 32, 34, 42, A); EB(20, 42, 20, 28, B); R(34, 52, 9, 9, C); R(35, 53, 7, 7, '#8a8a94'); for (const [x, y] of [[33, 54], [33, 58], [42, 54], [42, 58], [36, 51], [40, 51], [36, 61], [40, 61]]) R(x, y, 2, 1, Z); cost(27, 48, 4, 1);
    EB(5, 38, 11, 23, A); EB(4, 52, 13, 11, B); R(7, 56, 1, 4, AO); R(10, 57, 1, 4, AO); R(13, 56, 1, 4, AO); EB(44, 38, 11, 23, C); EB(43, 52, 13, 11, A); R(46, 56, 1, 4, C); R(49, 57, 1, 4, C); R(52, 56, 1, 4, C); R(5, 47, 11, 1, Z); R(7, 45, 1, 5, Z); R(12, 45, 1, 5, Z); R(44, 44, 10, 2, B); R(44, 48, 10, 2, B);
    // babero de papel del maquillaje
    PG([[17, 33], [43, 33], [46, 42], [30, 47], [14, 42]], N[8]); L(18, 41, 21, 35, N[7]); L(42, 41, 39, 35, N[7]); L(30, 45, 30, 37, N[7]);
    // cabeza enorme
    PG([[8, 18], [9, 0], [24, 9]], A); PG([[12, 13], [12, 5], [19, 10]], '#d6b8be'); PG([[52, 18], [51, 0], [36, 9]], C); PG([[48, 13], [48, 5], [41, 10]], '#88888f'); PG([[51, 0], [51, 5], [47, 3]], N[6]);
    EB(6, 5, 48, 33, A); EB(6, 21, 20, 14, B); EB(31, 21, 21, 14, B); for (let y = 6; y < 22; y++) { const m = sqrt(max(0, 1 - ((y + .5 - 21.5) / 16.5) ** 2)) * 24; R(36, y, 30 + m - 36, 1, C); } cost(35, 6, 4, 1); // retazo de la frente
    R(27, 7, 2, 5, AO); R(23, 8, 2, 4, AO); 
    EB(12, 14, 14, 14, Z); EB(13, 15, 12, 12, '#fff'); EB(16, 17, 8, 9, Z); R(17, 18, 3, 3, '#fff'); R(21, 23, 1, 1, '#fff');
    EB(37, 13, 14, 14, Z); EB(38, 14, 12, 12, G); EB(41, 16, 7, 8, Z); R(42, 17, 3, 3, '#fff');
    R(28, 25, 6, 2, '#4a4a54'); R(29, 27, 4, 1, '#4a4a54'); TL([[23, 30], [26, 32], [30, 30], [35, 32], [39, 30]], Z, 1); R(34, 32, 2, 3, '#fff'); EB(10, 28, 8, 4, '#b4a0a8'); EB(43, 28, 8, 4, '#b4a0a8');
    for (const [x, d] of [[9, -1], [51, 1]]) { L(x, 27, x + d * 8, 25, N[8]); L(x, 30, x + d * 8, 31, N[8]); }
    // correas flojas
    R(4, 64, 52, 4, N[2]); R(4, 64, 52, 1, N[4]); R(26, 63, 7, 6, N[7]); R(28, 65, 3, 2, N[1]);
  };
  const INC = 14; // cuanto se corre la mesa de abajo hacia arriba
  const mesaCv = () => memo('estD_mesa', () => { const a = draw(60, 86, gatote); return draw(76, 86, () => { for (let y = 0; y < 86; y++) g.drawImage(a, 0, y, 60, 1, rd((85 - y) / 85 * INC), y, 60, 1); }); });
  const MX = 140, MY = -98;
  const marco = () => { R(271, -114, 3, 64, N[6]); R(251, -82, 44, 3, N[6]); R(244, -50, 58, 4, N[7]); R(244, -46, 58, 1, N[1]); };
  const ventana = () => {
    R(247, -110, 52, 64, N[6]); EB(247, -118, 52, 20, N[6]); R(247, -110, 3, 64, N[7]); EB(251, -114, 44, 20, N[0]); R(251, -106, 44, 56, N[0]);
    R(251, -84, 44, 34, N[1]); for (const [x, y, a, b] of [[252, -107, 24, 9], [268, -102, 26, 10], [255, -92, 20, 8], [272, -86, 22, 8]]) { EB(x, y, a, b, N[3]); EB(x + 2, y, a - 6, b - 4, N[4]); }
    PG([[251, -50], [251, -60], [262, -66], [272, -57], [284, -64], [295, -56], [295, -50]], N[0]); R(264, -72, 6, 14, N[0]); PG([[262, -72], [267, -79], [272, -72]], N[0]); R(266, -69, 2, 3, G); // castillo de carton
    marco();
  };
  const chapa = k => { // la chapa de los truenos, ondulada segun el momento
    for (let y = 0; y < 52; y++) { const o = rd(sin(y * .16 + k * 2.1) * y * .075); for (let i = 0; i < 6; i++) R(8 + o + i * 4, y, 4, 1, [N[7], N[8], N[6], N[5], N[6], N[4]][(i + fl(y * .05 + k)) % 6]); R(8 + o, y, 1, 1, N[8]); R(31 + o, y, 1, 1, N[3]); }
    R(10, 2, 2, 2, N[1]); R(28, 2, 2, 2, N[1]);
  };
  const maquilladora = k => { per({ d: -1, top: '#d0d0d6', bot: '#5a5a66', skin: SKINS[1], hair: '#2a2228', largo: 1, cinto: '#d8d8dc', manos: [[k ? 10 : 12, k ? -17 : -19], [4, -8]] }); const x = k ? -11 : -13, y = k ? -19 : -21; EB(x - 3, y - 2, 6, 6, '#fff'); EB(x - 2, y - 1, 3, 3, N[7]); R(-7, -9, 5, 3, N[1]); R(-6, -9, 3, 1, N[7]); };

  // rayo (12 dibujos que se repiten), relampago y bocanadas de humo, horneados una sola vez
  const rayo = q => {
    let a = [130, -108]; for (let i = 1; i <= 8; i++) { const b = [130 + i * 11.8, i === 8 ? -108 : -110 + rd(ruido(q * 3 + i) * 12) - (i % 2 ? 4 : 0)]; L(a[0], a[1] - 1, b[0], b[1] - 1, GO, 3); L(a[0], a[1], b[0], b[1], '#dcffe4', 1); a = b; }
    for (const [x, s] of [[119, -1], [236, 1]]) TL([[x, -108], [x + s * 4, -112 + q % 3 * 2], [x + s * 8, -108 - q % 2 * 4]], G, 1);
  };
  const relampago = () => { R(251, -106, 44, 42, '#ececee66'); TL([[284, -106], [278, -94], [284, -92], [276, -76]], '#ffffff', 2); marco(); };
  const NH = 26, humo = n => { const f = n / NH, m = 5 + f * 13; EB(0, 0, m, m * .8, ['#dcdce2a0', '#dcdce288', '#dcdce260', '#dcdce238', '#dcdce218'][fl(f * 5)]); };
  // pasa una vez por todas las poses para que ninguna se dibuje en plena carrera
  const hornear = s => { if (s.listo) return; s.listo = 1; const o = g; g = mk(1, 1).getContext('2d'); try { for (let i = 0; i < 480; i++) { s.vivo(s.w, i / 24); for (const b of s.obst) b.f(i / 24); } s.pieza.f(); } finally { g = o; } };

  SET.monstruo = {
    w: 380, n: ['Laboratorio del miaustruo', 'Meownster Lab', 'Laboratório do miaustro'],
    fondo(w, t) {
      hornear(SET.monstruo);
      puntal(20, 96, -1); puntal(360, 96, 1); bastidor(26, -118, 328, 118, N[1]); pared(); ventana();
      // estante con frascos
      for (const y of [-84, -56]) { R(45, y, 50, 3, N[6]); R(45, y + 3, 50, 1, N[1]); for (const x of [48, 89]) PG([[x, y + 3], [x + 4, y + 3], [x, y + 8]], N[1]); }
      EB(48, -99, 13, 15, N[6]); EB(49, -98, 11, 13, N[7]); R(50, -93, 9, 7, GO); EB(52, -94, 5, 5, N[8]); P(54, -92, N[0]); R(51, -101, 7, 3, N[2]); // ojo en frasco
      R(65, -96, 9, 12, N[7]); R(65, -96, 2, 12, N[8]); R(64, -98, 11, 2, N[2]); TL([[69, -87], [71, -90], [68, -92]], N[3], 2);
      PG([[78, -84], [84, -93], [84, -99], [87, -99], [87, -93], [93, -84]], N[7]); PG([[79, -85], [82, -89], [89, -89], [92, -85]], G); R(83, -100, 5, 1, N[8]);
      for (let i = 0; i < 6; i++) { const q = 13 + (i * 5) % 6; R(48 + i * 5, -56 - q, 4, q, N[[3, 5, 2, 6, 4, 3][i]]); R(48 + i * 5, -53 - q, 4, 1, N[7]); } EB(80, -68, 13, 11, N[7]); R(83, -59, 7, 3, N[7]); R(83, -65, 3, 3, N[0]); R(88, -65, 3, 3, N[0]); PG([[80, -65], [81, -71], [85, -67]], N[7]); PG([[93, -65], [92, -71], [88, -67]], N[7]); // calavera de gato
      bobina(124); bobina(230);
      // mesa inclinada: pie, engranaje y gato
      PG([[160, 0], [166, -40], [178, -40], [186, 0]], N[1]); R(154, -4, 40, 4, N[1]); R(154, -4, 40, 1, N[4]); g.drawImage(mesaCv(), MX, MY + 8);
      // banquito y valija de la maquilladora
      for (const [a, b] of [[202, 207], [222, 217]]) L(a, -2, b, -34, '#a88a5a', 2); for (let y = -7; y > -32; y -= 7) { const q = rd(-y * .14); R(203 + q, y, 20 - q * 2, 2, '#8a6c42'); } R(204, -36, 18, 3, '#c8a870');
      // portico de la chapa
      R(306, -92, 3, 92, LAC.hierro); R(306, -92, 1, 92, LAC.hierroC); R(301, -2, 13, 2, LAC.hierroO); R(306, -94, 34, 3, LAC.hierroC); R(337, -94, 3, 94, LAC.hierro); R(332, -2, 13, 2, LAC.hierroO); for (const x of [312, 330]) R(x, -91, 1, 6, '#d8d4c8');
      // maquina de humo
      R(62, -14, 24, 11, N[2]); R(62, -14, 24, 2, N[5]); R(64, -10, 9, 4, N[0]); R(65, -9, 2, 2, G); R(69, -9, 2, 2, N[6]); PG([[82, -14], [90, -22], [95, -17], [86, -7]], N[4]); L(89, -23, 95, -17, N[7], 2); EB(64, -4, 5, 5, N[0]); EB(80, -4, 5, 5, N[0]); R(66, -20, 14, 6, N[7]); R(66, -20, 14, 1, N[8]); R(70, -22, 6, 2, N[1]); txt('H2O', 68, -19, N[1]); TL([[62, -10], [58, -9], [57, -1]], LAC.cable, 2);
      const p = SET.monstruo.pieza; if (!SET.enJuego) g.drawImage(p.f(), p.x, -p.f().height + 1);
    },
    piso(w, h) {
      pisoEstudio(w, h, 0, 'MIEDO');
      R(26, 0, 328, 21, N[3]); for (let j = 0; j < 3; j++) for (let i = 0; i < 17; i++) if ((i + j) % 2) R(26 + i * 20, 3 + j * 6, min(20, 354 - 26 - i * 20), 6, N[5]); R(26, 20, 328, 3, LAC.madera); R(26, 22, 328, 1, LAC.maderaO); // damero sobre tarima
      R(0, 0, w, 2, '#ececee'); R(0, 2, w, 1, N[0]);
      TL([[0, 27], [58, 29], [120, 26], [190, 30], [260, 26], [320, 29], [w, 27]], LAC.cable, 2); for (const [x, y] of [[57, 28], [124, 26], [230, 27]]) R(x, 3, 2, y - 3, LAC.cable); for (const x of [90, 200, 296]) { R(x, 24, 5, 9, LAC.cinta); R(x + 4, 24, 1, 9, '#c89a20'); }
    },
    obst: [
      { x: 96, f: () => memo('estD_frasco', () => S(13, 14, (w, h) => { R(2, 0, 9, 3, N[3]); R(2, 0, 9, 1, N[6]); R(1, 3, 11, h - 3, N[7]); R(2, 4, 9, h - 6, G); R(2, 4, 9, 2, N[8]); EB(4, 7, 6, 4, N[8]); PG([[4, 9], [2, 7], [2, 11]], N[8]); P(8, 8, N[0]); R(2, 5, 1, 7, '#e8ffee'); R(1, h - 2, 11, 2, N[4]); })) },
      { x: 116, f: () => memo('estD_bateria', () => S(20, 13, (w, h) => { R(0, 3, 20, h - 3, '#e0a83a'); R(0, 3, 20, 2, '#ffe08a'); R(0, h - 2, 20, 2, '#9a6a24'); for (const x of [2, 14]) { R(x, 0, 4, 3, x < 9 ? '#e8455a' : '#4a90c8'); R(x + 1, 0, 2, 1, N[8]); } EB(3, 6, 6, 5, N[8]); L(5, 9, 7, 7, N[0]); R(11, 7, 3, 3, G); R(15, 7, 3, 3, N[1]); R(8, 0, 4, 1, N[2]); })) },
      { x: 214, f: t => { const k = fl(t * 6) % 2; return memo('estD_cerebro' + k, () => S([15, 3], [13, 1], (w, h) => { EB(0, 0, 15, 11, '#d87a98'); EB(0, 0, 9, 7, '#ffc4d0'); EB(6, 0, 8, 7, '#f0a0b6'); EB(1, 4, 7, 6, '#f0a0b6'); TL([[2, 2], [4, 2], [4, 4], [6, 4]], '#a84a70', 1); TL([[7, 0], [7, 3], [9, 5], [7, 7], [4, 7]], '#a84a70', 1); TL([[10, 2], [12, 3]], '#a84a70', 1); EB(8, 5, 4, 4, '#fff'); EB(12, 5, 3, 4, '#fff'); R(10, 6, 1, 2, N[0]); R(13, 6, 1, 2, N[0]); R(2 + k, h - 3, 3, 2, N[3]); R(9 - k, h - 3, 3, 2, N[3]); R(1 + k, h - 1, 5, 1, G); R(9 - k, h - 1, 5, 1, G); R(-2, 5, 2, 1, N[6]); R(-3, k ? 2 : 4, 2, k ? 7 : 3, G); })); } }
    ],
    pieza: { x: 243, f: () => memo('estD_tablero', () => S(58, 40, (w, h) => { // tablero de mando con palancas
      R(2, 5, 54, h - 5, N[5]); R(2, 5, 3, h - 5, N[7]); R(53, 5, 3, h - 5, N[3]); R(2, h - 4, 54, 4, N[2]); R(2, 8, 54, 1, N[3]);
      for (const x of [7, 23]) { EB(x, 11, 14, 14, N[1]); EB(x + 1, 12, 12, 12, N[8]); L(x + 7, 18, x + (x < 10 ? 10 : 4), 14, N[0]); R(x + 6, 17, 2, 2, N[0]); for (const [a, b] of [[2, 17], [4, 14], [9, 14]]) P(x + a, b, N[3]); }
      R(40, 11, 12, 16, N[1]); R(42, 13, 8, 8, GO); TL([[42, 17], [44, 17], [45, 14], [47, 19], [48, 17], [50, 17]], '#c8ffd4', 1); R(42, 23, 2, 2, N[6]); R(45, 23, 2, 2, G); R(48, 23, 2, 2, N[6]);
      for (let i = 0; i < 4; i++) { const x = 7 + i * 9; R(x, 28, 5, 7, N[1]); R(x + 1, i % 2 ? 28 : 32, 3, 3, i === 2 ? G : N[7]); } R(44, 30, 8, 4, N[8]); R(45, 31, 6, 1, N[1]); R(45, 33, 4, 1, N[4]);
      R(0, 0, 58, 5, N[7]); R(0, 4, 58, 1, N[3]); R(0, 0, 58, 1, CREAM);
    })) },
    vivo(w, t) {
      const q = fl(t * 9), k = fl(t * 3) % 2, ray = (t * .55) % 1 < .45, fz = ray && q % 3 !== 2, z = q % 12;
      // rayo entre las bobinas, por arriba del gato
      g.drawImage(lam('rayo' + z, 142, 26, () => { g.translate(-106, 122); rayo(z); }), 106, -122);
      if (fz) g.drawImage(lam('relampago', 60, 72, () => { g.translate(-243, 116); relampago(); }), 243, -116); // tormenta
      // el operario y su chapa
      const c = ray ? q % 3 : 0; g.drawImage(lam('chapa' + c, 42, 54, () => chapa(c)), 301, -87);
      gente('trueno' + (c % 2), 346, 0, { d: -1, top: '#a8a8b2', bot: '#5a5a68', skin: SKINS[2], gorra: '#dcdce2', paso: c % 2, manos: [[14, c % 2 ? -31 : -34], [12, c % 2 ? -26 : -24]] });
      if (ray) for (let i = 0; i < 3; i++) R(340 + i * 3, -66 - i * 4, 1, 5 + i * 4, N[8]);
      // maquillaje
      g.drawImage(lam('maq' + k, 44, 40, () => { g.translate(20, 38); maquilladora(k); }), 193, -74); if (k) for (const [x, y] of [[199, -62], [204, -65], [201, -50]]) R(x, y, 2, 1, '#ffffffc0');
      // humo
      for (let i = 0; i < 8; i++) { const f = (t * .22 + i / 8) % 1, n = fl(f * NH), m = 5 + f * 13; g.drawImage(lam('humo' + n, 20, 16, () => humo(n)), rd(93 + f * 26 - m * .3), rd(-24 - f * 34 - m * .5 + (i % 2) * 3)); }
      if ((t * .31) % 1 < .05) g.drawImage(lam('guino', 16, 15, () => { EB(0, 0, 15, 14, '#dcdce2'); R(2, 8, 11, 1, N[0]); }), MX + 22, MY + 22);
    }
  };
}
/* ============ El final: la pasarela detrás del cartel del cerro ============
   Se ve HOLLYWOOD desde atrás: de izquierda a derecha D O O W Y L L O H, cada letra espejada.
   Partes sueltas para el juego (la ciudad puede ir más lenta que las letras):
     SET.cartel.cielo(W,H,hz)     cielo de pantalla completa, y=0 arriba; hz = fila del horizonte
     SET.cartel.ciudad(w)         ciudad, mar y muelle (y=0 el piso)      SET.cartel.ciudadViva(w,t) lo que se mueve de eso
     SET.cartel.cerro(w)          lomada con matas al pie del cartel
     SET.cartel.letras(w)         todas las letras que entren en w; con w = SET.cartel.largo pasan las nueve
     SET.cartel.letrasVivas(t)    los dos operarios y los focos */
{
  const HZ = -94, ALTO = 64, PIE = -15, HUECO = 22;
  const FE = '#3f2a58', FE2 = '#806c9c', FE3 = '#a596bc', SOMBRA = '#c3b2d4', FOCO = '#ffe9a8', BORDE = '#ffd6b4';
  const TIPOS = { D: 46, O: 48, W: 62, Y: 48, L: 40, H: 48 };
  let cur = 18; const LETRAS = [...'HOLLYWOOD'].reverse().map((c, i) => { const o = { c, w: TIPOS[c], x: cur, dy: [0, 1, -1, 0, 1, 0, -1, 1, 0][i] }; cur += o.w + HUECO; return o; });
  const LARGO = cur + 4, guardado = {}, una = (k, f) => guardado[k] || (guardado[k] = f());

  /* ---- cielo ---- */
  const nube = (x, y, l, c, luz) => { R(x + l * .3, y - 3, l * .3, 1, c); R(x + l * .18, y - 2, l * .56, 1, c); R(x + l * .06, y - 1, l * .82, 1, c); R(x, y, l, 2, c); R(x + l * .1, y + 2, l * .74, 1, luz); R(x + l * .3, y + 3, l * .3, 1, luz); };
  const cielo = (W, H, hz = H - (H > 300 ? 112 : 36) + HZ) => {
    const TR = [[0, '#ffe6a0'], [9, '#ffcf8c'], [20, '#ffab7e'], [34, '#f58482'], [52, '#d8658e'], [78, '#a4509a'], [112, '#71429a'], [160, '#4b3488'], [230, '#33276c']];
    const tono = d => { let i = 0; while (i < TR.length - 2 && d > TR[i + 1][0]) i++; const [a, p] = TR[i], [b, q] = TR[i + 1]; return mix(p, q, min(1, rd((d - a) / (b - a) * 4) / 4)); };
    let ant = null; for (let y = H - 1; y >= 0; y--) { const c = tono(max(0, hz - y)); R(0, y, W, 1, c); if (ant && c !== ant) { for (let x = y & 1; x < W; x += 2) P(x, y, ant); if (y > 0) for (let x = 0; x < W; x += 4) P(x + (y & 2), y - 1, ant); y--; if (y >= 0) { R(0, y, W, 1, c); for (let x = 1; x < W; x += 4) P(x, y, ant); } } ant = c; }
    for (let i = 0; i < 90; i++) { const x = (i * 83 + (i * i) % 37) % W, y = hz - 112 - (i * 47) % 230; if (y > 0) { P(x, y, i % 4 ? '#c8b0e0' : '#fff4d8'); if (i % 11 === 0) { P(x - 1, y, '#a48ac8'); P(x + 1, y, '#a48ac8'); P(x, y - 1, '#a48ac8'); P(x, y + 1, '#a48ac8'); } } }
    { const x = rd(W * .2), y = hz - 172; if (y > 4) EB(x, y, 18, 18, (i, j) => (i - 13) ** 2 + (j - 6.5) ** 2 < 62 ? null : i < 3 ? '#fff8e6' : '#ffe8c0'); }
    for (let r = 0; r * 380 < W; r++) for (const [x, d, l, k] of [[16, 27, 74, 0], [62, 41, 48, 1], [196, 36, 62, 0], [236, 23, 40, 0], [318, 44, 70, 1], [128, 62, 92, 1], [250, 80, 84, 2], [22, 92, 70, 2], [150, 122, 96, 3], [296, 140, 70, 3], [40, 146, 54, 3], [220, 190, 80, 4]])
      nube(rd(r * 380 + x), rd(hz - d), l, ['#e8788a', '#b8588e', '#87489a', '#5d3b92', '#453180'][k], ['#ffd79a', '#ff9f8a', '#d8689a', '#8f58a8', '#6a4aa0'][k]);
  };

  /* ---- la ciudad allá abajo ---- */
  const solX = w => rd(w * .73), ruedaX = w => rd(w * .885), costa = (y, w) => w * (.6 + .0034 * (y - HZ) + .00007 * (y - HZ) ** 2);
  const palma = (x, h, c, luz, q = 1) => { // tronco apenas curvo y hojas que caen
    const tx = x + rd(h * .05), ty = -h; TL([[x, 0], [x + 1, -h * .5], [tx, ty]], c, 2); for (let j = 8; j < h - 6; j += 6) P(x + (j > h / 2 ? 1 : 0), -j, luz);
    for (const [a, b, e, f] of [[-6, -6, -12, -1], [-8, -2, -13, 5], [-5, 1, -8, 9], [6, -6, 12, -1], [8, -2, 13, 5], [5, 1, 8, 9], [0, -7, 3, -10]]) { TL([[tx, ty], [tx + a * q, ty + b * q]], c, 2); L(tx + a * q, ty + b * q, tx + e * q, ty + f * q, c); L(tx + a * q, ty + b * q + 1, tx + e * q, ty + f * q + 1, c); L(tx + a * q * .6, ty + b * q * .6 + 2, tx + a * q * 1.2, ty + (b + 4) * q, c); if (b < -3) L(tx + a * .5 * q, ty + b * .5 * q - 1, tx + a * q, ty + b * q - 1, luz); }
    EB(tx - 2, ty - 1, 5, 4, c);
  };
  const torre = (x, y, n, h, k, c) => { // k: remate. Lado derecho dorado por el sol
    const luz = mix(c, '#ff9f8a', .55), vz = '#ffdf9a'; R(x, y - h, n, h, c); R(x + n - 2, y - h, 2, h, luz); R(x, y - h, n, 1, luz);
    if (k === 1) { R(x + 2, y - h - 4, n - 4, 4, c); R(x + n - 4, y - h - 4, 2, 4, luz); R(x + 4, y - h - 7, n - 8, 3, c); R(x + rd(n / 2), y - h - 14, 1, 7, c); P(x + rd(n / 2), y - h - 15, '#ff6a6a'); }
    if (k === 2) { EB(x, y - h - 5, n, 11, c); EB(x + n - 4, y - h - 2, 4, 7, luz); }
    if (k === 3) PG([[x, y - h], [x + n, y - h - 8], [x + n, y - h]], luz);
    if (k === 4) { R(x + 2, y - h - 2, 3, 2, c); R(x + 3, y - h - 8, 1, 6, c); }
    for (let j = y - h + 3; j < y - 3; j += 3) for (let i = x + 2; i < x + n - 3; i += 2) if ((i * 7 + j * 5 + n) % 6 < 2 && (i * j) % 5) P(i, j, vz);
  };
  const pintaCiudad = w => {
    const vx = w * .37, fondoC = ['#d87a8a', '#a4588c', '#6c3c7c', '#48285f', '#3a2152']; GRAD(0, HZ, w, -HZ, fondoC, 14);
    // sierra al fondo, del lado de tierra
    for (let x = 0; x < w * .6; x++) { const u = 1 - x / (w * .6), v = rd((5 + 4 * sin(x * .05) + 2 * sin(x * .13 + 1)) * min(1, u * 3)); R(x, HZ - v, 1, v + 1, '#b8608c'); P(x, HZ - v, '#f0948c'); }
    // el mar, con la estela del sol
    for (let y = HZ; y < -8; y++) { const x = rd(costa(y, w)), d = y - HZ; R(x, y, w - x, 1, mix('#f4a08c', '#5a4a96', min(1, rd(d / 5) / 8))); R(x - 1 - d * .07, y, 1 + d * .07, 1, '#e8a48e'); R(x, y, 1 + d * .02, 1, '#ffe8cc'); }
    const sx = solX(w); EB(sx - 20, HZ - 20, 41, 40, (i, j) => j < 20 && (i + j) % 2 ? '#ffdc98' : null); EB(sx - 15, HZ - 15, 31, 30, (i, j) => j < 15 ? j > 11 ? '#ffe08c' : '#fff6cc' : null);
    for (let d = 1; d < 80; d += 2) { const n = 26 - d * .16 - (d * 5) % 9, x = sx - n / 2 + (d * 7) % 5 - 2; if (x > costa(HZ + d, w) + 3) R(x, HZ + d, n, 1, d < 26 ? '#fff0b8' : '#ffc89a'); }
    for (let i = 0; i < 46; i++) { const y = HZ + 3 + (i * 13) % 70, x = costa(y, w) + 6 + (i * 53) % (w * .4); if (x < w) R(x, y, 3 + i % 5, 1, i % 3 ? '#c0709a' : '#ffb8a0'); }
    // manzanas en perspectiva: de lejos a cerca, con las avenidas encendidas que van al centro
    const fila = k => 96 / (1 + k * .3), N = 22;
    for (let i = -30; i <= 30; i++) { const x1 = vx + i * 44 + 22; for (let y = HZ + 6; y < 0; y++) { const s = (y - HZ + 2) / 96, x = vx + (x1 - vx) * s; if (x < 0 || x > costa(y, w) - 6) continue; if (s * 44 < 5 && i % 3) continue; R(x - s * 2.5, y, max(1, s * 5), 1, i % 3 ? '#7c4680' : '#c86e80'); } }
    for (let k = N; k >= 0; k--) {
      const d = fila(k), y = HZ + d - 2, s = d / 96, lej = min(1, k / 13), c0 = mix('#4a2c68', '#b4648e', lej), lim = costa(y, w) - 8;
      R(0, y, max(0, lim), max(1, s * 3), mix('#8a4e84', '#e08a88', lej));
      if (s * 44 < 6) { for (let x = 1 + k % 3; x < lim; x += 3) P(x, y - 1, (x * 5 + k) % 4 ? '#ffc890' : '#fff0c0'); continue; }
      for (let i = -30; i <= 30; i++) for (let m = 0; m < 2; m++) {
        const x = rd(vx + (i * 44 - 17 + m * 18) * s), n = rd((12 + (i * i + m * 3 + k) % 4) * s), a = rd((5 + (i * 5 + k * 3 + m * 7 + 90) % 8 + ((i * 7 + k * 5 + m + 90) % 9 ? 0 : 7)) * s); if (x + n < 0 || x > w || x + n > lim) continue;
        const c = mix(c0, ['#a8588a', '#5a3a86', '#8a4a86'][(i + k + m + 60) % 3], .18), v = (i * 3 + k + m * 2 + 90) % 5;
        if (v === 0 && s > .3) { for (const q of [0, n * .5]) { const e = rd(7 * s); EB(x + q, y - e - 1, e, e, mix('#3f5a68', '#b4648e', lej)); } continue; } // plazoleta con árboles
        R(x, y - a, n, a, c); R(x, y - a, n, 1, mix(c, '#ff9f9a', .34)); if (n > 4) R(x + n - 1, y - a, 1, a, mix(c, '#ff9f8a', .26));
        if (a > 4) for (let q = y - a + 3; q < y - 1; q += 3) for (let p = x + 2; p < x + n - 2; p += 3) { if ((p * 5 + q * 3 + i + 99) % 5 < 3) R(p, q, s > .7 ? 2 : 1, 1, '#ffd98c'); }
      }
      if (s > .16) for (let x = k * 5 % 7; x < lim; x += rd(5 + 8 * s)) P(x, y + 1, (x + k) % 3 ? '#fff0c0' : '#ff8a7a'); // faroles y autos
    }
    for (let i = -8; i <= 12; i++) { const X = (i * 44 + 22); for (let d = 14; d < 96; d += 2 + d * .07) { const s = (d + 2) / 96, x = vx + X * s, y = HZ + d; if (x > 0 && x < costa(y, w) - 8) { if (i % 3 === 0) R(x - s * 3, y, max(2, s * 6), 1, '#d87a80'); P(x - s * 2, y, '#fff0c0'); if (s > .3) P(x + s * 2, y, i % 2 ? '#ffb87a' : '#fff0c0'); } } } // avenidas encendidas
    // palmeras chiquitas sobre la costanera
    for (const y of [-82, -74, -64, -53, -40, -26]) { const x = rd(costa(y, w)) - 7, h = rd(5 + (y - HZ) * .2); if (x < w - 4) { R(x, y - h, 1, h, '#4a2a5e'); L(x - 3, y - h + 1, x, y - h, '#4a2a5e'); L(x + 3, y - h + 1, x, y - h, '#4a2a5e'); R(x - 1, y - h - 1, 3, 1, '#4a2a5e'); } }
    // vapor de la tarde sobre lo lejano
    for (let x = 0; x < w * .6; x += 2) { P(x, HZ + 2, '#ffb09a'); P(x + 1, HZ + 4, '#e8908e'); }
    // el centro: por delante del vapor y de las luces lejanas, con manzanas bajas al pie
    { const x = rd(vx) - 48, c = '#7a4488', d = '#643a7e'; for (const [q, n, h, k] of [[4, 9, 17, 0], [21, 10, 24, 4], [43, 11, 30, 0], [66, 10, 25, 3], [84, 9, 18, 0]]) torre(x + q, -82, n, h, k, mix(c, '#d8708c', .35)); for (const [q, n, h, k] of [[-6, 9, 12, 0], [12, 11, 24, 3], [30, 13, 37, 2], [50, 14, 40, 1], [73, 12, 28, 4], [91, 10, 15, 0]]) torre(x + q, -80, n, h, k, d); for (let q = 0; q < 124; q += 6) { const n = 5 + q % 4, a = 2 + (q * 7 + 3) % 5; R(x - 14 + q, -79 - a, n, a + 2, q % 4 ? '#8a4c86' : '#a05a8a'); R(x - 14 + q, -79 - a, n, 1, '#d88890'); if (a > 3) P(x - 12 + q, -77 - a + 1, '#ffd98c'); } }
    // el muelle con la rueda, la montaña rusa y la casita
    { const a = rd(costa(-85, w)) - 4, b = min(w - 2, rd(w * .97)), y = -86, m = '#5e3468', rx = ruedaX(w); R(a, y, b - a, 2, m); R(a, y, b - a, 1, '#ffb890'); for (let x = a + 5; x < b; x += 5) R(x, y + 2, 1, 5, m);
      L(rx, -101, rx - 7, y, m); L(rx, -101, rx + 7, y, m); for (let i = 0; i < 60; i++) P(rx + cos(i * PI / 30) * 12, -101 + sin(i * PI / 30) * 12, '#7a3f78');
      const cx = rx - 38; for (let i = 0; i < 24; i++) { const v = rd(5 + 4 * sin(i * .55 + .5)); if (i % 4 === 0) R(cx + i, y - v, 1, v, '#8a4a78'); R(cx + i, y - v - 1, 1, 2, m); } }
  };
  const ciudad = w => { const c = una('ciudad' + w, () => draw(w, 150, () => { g.save(); g.translate(0, 150); pintaCiudad(w); g.restore(); })); g.drawImage(c, 0, -150); }; // en un lienzo: se dibuja una vez y no se sale del tramo
  const ciudadViva = (w, tt) => {
    const rx = ruedaX(w); for (let i = 0; i < 8; i++) { const a = i * PI / 4 + tt * .25, x = rx + cos(a) * 12, y = -101 + sin(a) * 12; if (i < 4) L(rx * 2 - x, -202 - y, x, y, '#7a3f78'); R(x - 1, y - 1, 2, 2, ['#fff0b8', '#ff7a7a', '#7ae0d8', '#ffd24a'][i % 4]); } // rueda
    const vx = w * .37; for (let i = 0; i < 8; i++) { const ida = i % 2, u = (tt * .06 + i * .37) % 1, s = .12 + .85 * (ida ? u : 1 - u) ** 1.6, x = vx + ([-3, 0, 3, -6][i >> 1] * 44 + 22 + (ida ? 1 : -1)) * s, y = HZ - 2 + 96 * s; if (x > 0 && x < costa(y, w) - 6 && (y > -77 || abs(x - vx) > 64)) R(x, y, s > .5 ? 2 : 1, 1, ida ? '#fff6d0' : '#ff5a5a'); } // autos por las avenidas
    if (tt % 1.6 < .8) P(rd(vx) + 9, -135, '#ff9a8a');
    const ax = (tt * 7) % (w + 60) - 30; R(ax, -129, 6, 1, '#fff0d8'); P(ax + 1, -130, '#fff0d8'); if (tt % 1 < .5) P(ax + 6, -129, '#ff6a6a'); // avioncito
  };

  /* ---- el cerro al pie del cartel ---- */
  const loma = x => rd(12 + 2.5 * sin(x * .045) + 1.5 * sin(x * .11 + 2));
  const mata = (x, y, n, c, luz) => { EB(x, y - n * .6, n, n * .7, c); EB(x + n * .3, y - n * .85, n * .6, n * .6, c); for (let i = 0; i < n * .5; i++) P(x + n * .4 + (i * 5) % rd(n * .5), y - n * .8 + (i * 3) % rd(n * .5 + 1), luz); };
  const cerro = w => {
    for (let x = 0; x < w; x++) { const v = loma(x); R(x, -v, 1, v, '#52304e'); R(x, -v, 1, 1, '#e08a72'); R(x, -v + 1, 1, 1, '#8a4a5a'); if ((x * 7) % 11 < 3) R(x, -v + 4 + (x * 5) % 6, 2, 1, '#6e4058'); }
    for (let x = 4; x < w; x += 31) { mata(x + (x * 7) % 9, -1, 11 + x % 4, '#3c3a50', '#7a6a62'); if ((x / 31 | 0) % 2) mata(x + 12, 0, 8, '#4a4654', '#a8806a'); }
  };

  /* ---- las letras, de atrás ---- */
  const forma = (c, w, h) => { const T = 13, q = 11, oct = (x, y, a, b, e, izq) => PG(izq ? [[x + e, y], [x + a - e, y], [x + a, y + e], [x + a, y + b - e], [x + a - e, y + b], [x + e, y + b], [x, y + b - e], [x, y + e]] : [[x, y], [x + a - e, y], [x + a, y + e], [x + a, y + b - e], [x + a - e, y + b], [x, y + b]], '#fff');
    if (c === 'O' || c === 'D') { oct(0, 0, w, h, c === 'D' ? 16 : q, c === 'O'); g.globalCompositeOperation = 'destination-out'; oct(T, T, w - 2 * T, h - 2 * T, c === 'D' ? 9 : 6, c === 'O'); g.globalCompositeOperation = 'source-over'; }
    if (c === 'W') PG([[0, 0], [14, 0], [19, 38], [25, 8], [37, 8], [43, 38], [48, 0], [62, 0], [50, h], [38, h], [31, 32], [24, h], [12, h]], '#fff');
    if (c === 'Y') PG([[0, 0], [15, 0], [24, 24], [33, 0], [48, 0], [31, 39], [31, h], [17, h], [17, 39]], '#fff');
    if (c === 'L') { R(0, 0, T, h, '#fff'); R(0, h - T, w, T, '#fff'); }
    if (c === 'H') { R(0, 0, T, h, '#fff'); R(w - T, 0, T, h, '#fff'); R(0, h / 2 - 7, w, T, '#fff'); }
  };
  const MX = 8, MY = 8; // margen del lienzo de cada letra para caños y focos
  const letra = i => una('L' + i, () => { const { c, w } = LETRAS[i], h = ALTO, cw = w + MX * 2, ch = MY + h + 16;
    const cara = draw(w, h, () => {
      g.save(); g.translate(w, 0); g.scale(-1, 1); forma(c, w, h); g.restore(); // de atrás: espejada
      const d = g.getImageData(0, 0, w, h).data, hay = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 40;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (hay(x, y)) {
        let k = mix(SOMBRA, '#9a86b8', rd(y / h * 4) / 5); if (x % 6 === 0) k = dk(k, .12); else if (x % 6 === 1) k = lt(k, .16); // chapa acanalada
        if (y % 16 === 15) k = dk(k, .2); if (y % 16 === 13 && x % 6 === 3) k = '#6a5688'; // juntas y remaches
        if (i === 3 && x > 31 && y < 22 + [0, 2, 1, 4, 1, 0, 3][(x >> 1) % 7]) k = x % 6 === 0 ? '#eee2ee' : '#fffaf2'; // lo recién pintado
        if (!hay(x, y - 1)) k = BORDE; else if (!hay(x + 1, y)) k = BORDE; else if (!hay(x + 2, y)) k = '#ecc8c8'; else if (!hay(x, y + 1) || !hay(x - 1, y)) k = '#7e6a9e'; P(x, y, k); }
    });
    return draw(cw, ch, () => {
      const p0 = MX + 6, p1 = MX + w - 8, v0 = MY + 6, v1 = MY + h / 2, v2 = MY + h - 7;
      const cano = (a, b) => { for (const x of [p0, p1]) { R(x, MY - 3, 2, ch - MY + 3, a); R(x + 1, MY - 3, 1, ch - MY + 3, b); } for (const y of [v0, v1, v2]) { R(MX - 3, y, w + 6, 2, a); R(MX - 3, y, w + 6, 1, b); } };
      const cruz = a => { L(p0 + 1, v1 + 1, p1, v2, a); L(p1, v1 + 1, p0 + 1, v2, a); };
      cruz(FE); cano(FE, FE2); g.drawImage(cara, MX, MY); 
      g.globalCompositeOperation = 'source-atop'; for (const x of [p0, p1]) { R(x, MY + 1, 2, h - 2, FE2); R(x, MY + 1, 1, h - 2, FE3); R(x + 2, MY + 1, 1, h - 2, '#5e487c30'); } for (const y of [v0, v1, v2]) { R(MX - 3, y, w + 6, 2, FE2); R(MX - 3, y, w + 6, 1, FE3); } g.globalCompositeOperation = 'source-over';
      for (const x of [p0, p1]) { for (const y of [v0, v1, v2]) { R(x - 1, y - 1, 4, 4, FE); P(x, y, FE3); } R(x - 2, ch - 3, 6, 3, '#a08a96'); R(x - 2, ch - 3, 6, 1, '#d8b0a4'); } // nudos y zapatas
      L(p0, v2 + 2, p0 - 8, ch - 3, FE, 2); L(p1, v2 + 2, p1 + 8, ch - 3, FE, 2); // puntales
      if (i % 3 === 0) { const x = c === 'W' ? MX + 13 : p1 - 7, a = MY + (c === 'D' ? 1 : h - 16); for (let y = a; y < ch; y += 4) R(x, y, 6, 1, FE); R(x, a, 1, ch - a, FE); R(x + 6, a, 1, ch - a, FE); } // escalerita fija
      for (let x = 3; x < w - 1; x += 7) { let y = 0; const d = cara.getContext('2d').getImageData(x, 0, 1, 12).data; while (y < 12 && d[y * 4 + 3] < 40) y++; if (y < 12) { R(MX + x, MY + y - 1, 1, 1, FE); R(MX + x - 1, MY + y - 3, 3, 2, FOCO); P(MX + x, MY + y - 4, '#fff8e0'); } } // focos en el canto de arriba
    }); });
  const base = i => PIE - ALTO + LETRAS[i].dy; // y del borde de arriba
  const paloma = (x, y, d = 1) => { EB(x, y - 5, 7, 4, '#d8cce6'); R(x + 1, y - 4, 4, 1, '#9c8cb8'); R(x + (d > 0 ? 5 : 0), y - 7, 2, 3, '#8a7aa8'); P(x + (d > 0 ? 7 : -1), y - 6, '#ffb84a'); R(x + (d > 0 ? -2 : 7), y - 4, 2, 1, '#9c8cb8'); P(x + 2, y - 1, '#e87a6a'); P(x + 4, y - 1, '#e87a6a'); };
  const letras = w => {
    LETRAS.forEach((o, i) => { if (o.x > w) return; g.drawImage(letra(i), o.x - MX, base(i) - MY); });
    for (let i = 0; i + 1 < LETRAS.length && LETRAS[i + 1].x < w; i++) { const a = LETRAS[i].x + LETRAS[i].w + 3, b = LETRAS[i + 1].x - 3, y = base(i) + 33; TL([[a, y], [(a + b) / 2, y + 5], [b, y - LETRAS[i].dy + LETRAS[i + 1].dy]], '#2a1a3e', 1); } // cable de letra a letra
    { const o = LETRAS[2], y = base(2); paloma(o.x + 16, y - 3); paloma(o.x + 26, y - 3, -1); }
    { const x = LETRAS[1].x + 34; for (let y = -62; y < 0; y += 4) R(x, y, 7, 1, '#d8a86c'); R(x - 1, -64, 1, 64, '#8a5a38'); R(x + 7, -64, 1, 64, '#b8844e'); } // escalera de mano del electricista
    { const o = LETRAS[3], x = o.x + 28, y = -38; for (const q of [3, 34]) { R(x + q, base(3) - 3, 1, y - base(3) + 3, '#2a1a3e'); R(x + q - 1, base(3) - 4, 4, 3, '#8a86a0'); } R(x, y, 38, 3, LAC.madera); R(x, y, 38, 1, LAC.maderaC); R(x, y - 8, 38, 1, '#e8c04a'); R(x, y - 8, 1, 8, '#e8c04a'); R(x + 37, y - 8, 1, 8, '#e8c04a'); R(x + 27, y - 6, 6, 6, '#8a86a0'); R(x + 27, y - 6, 6, 2, '#fffaf2'); R(x + 28, y - 4, 1, 3, '#fffaf2'); } // guindola con su balde
  };
  const gente = () => una('gente', () => { const f = o => sinBorde(mkPerson(o)[0]); return [f({ top: '#e8944a', bot: '#4a5a92', hat: ['helmet', '#ffd24a'], skin: SKINS[1] }), f({ top: '#f4ead8', bot: '#5a8ab0', hat: ['cap', '#e8556a'], skin: SKINS[2], hair: '#2b2440', longHair: 1 })]; });
  const letrasVivas = tt => {
    const [el, pi] = gente();
    { const x = LETRAS[1].x + 28, y = base(1), on = tt % 4 > 1.2 && (tt % 4 > 1.6 || fl(tt * 12) % 2); g.drawImage(el, x, -80); // electricista: enrosca el foco y prende
      const m = fl(tt * 5) % 2; L(x + 13, -65, x + 16 + m, y + 1, '#e8944a', 2); R(x + 16 + m, y - 1, 2, 2, SKINS[1]); if (on) { EB(x + 11, y - 13, 13, 13, '#ffe9a838'); EB(x + 14, y - 10, 7, 7, '#ffe9a870'); } EB(x + 15, y - 7, 5, 5, on ? '#fff8d8' : '#8a7aa0'); R(x + 16, y - 2, 3, 1, '#5a4a6e'); }
    { const o = LETRAS[3], x = o.x + 29, r = -61 + rd(sin(tt * 2.2) * 6); g.drawImage(pi, x, -67); L(x + 13, -52, x + 19, r + 3, '#8a5a38'); R(x + 12, -54, 3, 2, '#f4ead8'); R(x + 14, r + 1, 11, 1, '#5a4a6e'); R(x + 15, r, 9, 3, '#fffaf2'); R(x + 15, r + 3, 9, 1, '#6a5688'); R(x + 24, r, 1, 4, '#6a5688'); }
    for (let i = 0; i < 6; i++) { const o = LETRAS[(i * 2) % 5], n = fl(tt * 1.5 + i) % 5; EB(o.x + 3 + n * 7 - 2, base((i * 2) % 5) - 5, 5, 5, '#ffe9a850'); } // focos que titilan
  };

  /* ---- lo que se juega ---- */
  const generador = () => una('gen', () => S(34, 28, (w, h) => {
    R(0, 0, w, 4, LAC.madera); R(0, 0, w, 1, CREAM); R(0, 3, w, 1, LAC.maderaO); R(11, 1, 1, 2, LAC.maderaO); R(23, 1, 1, 2, LAC.maderaO);
    R(2, 4, w - 4, 18, '#e8b03a'); R(2, 4, w - 4, 1, '#a87420'); R(2, 5, 1, 17, '#ffd878'); R(w - 4, 5, 2, 17, '#b87c24'); R(2, 20, w - 4, 2, '#b87c24');
    R(5, 7, 11, 10, '#5a3a4a'); for (let j = 8; j < 17; j += 2) R(6, j, 9, 1, '#c88a3a'); // rejilla
    EB(18, 7, 6, 6, CREAM); L(20, 10, 22, 8, '#e8455a'); R(25, 7, 3, 3, '#e8455a'); R(25, 11, 3, 3, '#5ac07a'); PG([[21, 14], [18, 18], [21, 18], [19, 21], [25, 17], [22, 17], [24, 14]], '#fff8d8');
    R(4, 22, w - 8, 2, LAC.hierroO); for (const x of [4, w - 11]) { EB(x, 21, 7, 7, '#2b2440'); EB(x + 2, 23, 3, 3, '#c9c4d6'); } R(13, 24, 9, 2, LAC.hierro); }));
  const balde = () => una('balde', () => S(13, 14, () => { L(9, 0, 7, 5, '#c88a4a', 2); R(9, 0, 3, 2, '#8a5a38'); EB(0, 2, 11, 5, '#d8d0e0'); EB(1, 3, 9, 3, '#fffdf6'); R(1, 5, 10, 9, '#6ab0d0'); R(1, 5, 2, 9, '#a0d8e8'); R(9, 5, 2, 9, '#3f7aa0'); R(1, 9, 10, 3, CREAM); R(4, 10, 4, 1, '#e8708a'); R(3, 5, 2, 4, '#fffdf6'); R(6, 5, 1, 6, '#fffdf6'); R(8, 5, 2, 2, '#fffdf6'); R(0, 13, 12, 1, '#fffdf6'); }));
  const cajon = () => una('cajon', () => S(20, 13, (w, h) => { R(0, 3, w, h - 3, LAC.madera); R(0, 3, w, 1, CREAM); R(0, 7, w, 1, LAC.maderaO); R(0, 12, w, 1, LAC.maderaO); R(0, 4, 2, 9, LAC.maderaC); R(18, 4, 2, 9, LAC.maderaO); for (const x of [2, 8, 14]) { EB(x, -1, 5, 5, FOCO); P(x + 1, 0, '#ffffff'); } R(0, 3, w, 1, CREAM); EB(7, 5, 6, 6, CREAM); R(9, 7, 2, 2, '#e8a83a'); R(9, 9, 2, 1, INK); }));
  const rollo = q => una('rollo' + q, () => S(15, 15, () => EB(0, 0, 15, 15, (i, j) => { const u = i - 7, v = j - 7, r = u * u + v * v; if (r < 3) return INK; if (r > 40) return i + j > 17 ? '#7a7698' : '#e8e4f0'; for (let k = 0; k < 3; k++) { const a = k * PI * 2 / 3 + q * PI / 6; if ((u - cos(a) * 4) ** 2 + (v - sin(a) * 4) ** 2 < 4.2) return '#4a3a5e'; } return i + j > 17 ? '#a8a4c0' : '#c8c4dc'; })));

  SET.cartel = {
    w: 380, largo: LARGO, LETRAS, cielo, ciudad, ciudadViva, cerro, letras, letrasVivas, letra,
    n: ['Detrás del cartel', 'Behind the Sign', 'Atrás do letreiro'],
    fondo(w) {
      g.save(); g.translate(0, -330); cielo(w, 330, 330 + HZ); g.restore();
      ciudad(w); palma(11, 104, '#40264e', '#a85a72'); palma(w - 14, 112, '#40264e', '#a85a72'); cerro(w); letras(w);
      const p = SET.cartel.pieza, f = p.f(); TL([[p.x + 34, -4], [p.x + 44, -2], [w - 14, -2]], LAC.cable, 1); TL([[p.x + 2, -6], [p.x - 8, -2], [LETRAS[1].x + 44, -2]], LAC.cable, 1); g.drawImage(f, p.x, -f.height);
    },
    piso(w, h) { // tablones, viga de hierro y, abajo, la ladera
      for (let y = 0; y < h; y++) R(0, y, w, 1, mix('#6a3d54', '#2e1a3c', min(1, rd(y / 8) / 10)));
      for (let i = 0; i < w * h / 190; i++) { const x = (i * 61) % w, y = 16 + (i * 37) % max(1, h - 16), n = 4 + i % 6; R(x, y, n, 1, i % 3 ? '#7e4a5a' : '#a8625e'); R(x + 1, y + 1, n - 1, 1, '#3a2044'); }
      for (let i = 0; i < w * h / 1100; i++) { const x = (i * 97 + 20) % w, y = 30 + (i * 53) % max(1, h - 26); if (i % 3 === 2) { for (const d of [-5, -3, 0, 3, 5]) L(x, y, x + d, y - 7 + abs(d) * .6, d < 0 ? '#5a7a72' : '#86a084'); } else mata(x, y, 10 + i % 5, '#403c54', i % 2 ? '#8a7466' : '#6a6464'); } // matas y agaves
      if (h > 60) for (let x = 14; x < w; x += 118) { const y = 62 + (x * 3) % 22; PG([[x, y + 13], [x + 4, y + 3], [x + 13, y], [x + 24, y + 4], [x + 29, y + 13]], '#7a5468'); PG([[x + 4, y + 3], [x + 13, y], [x + 24, y + 4], [x + 14, y + 6]], '#c0786e'); R(x + 14, y + 6, 1, 7, '#5a3a54'); const mx = x + 58, my = y + 12; EB(mx - 3, my - 3, 25, 17, '#8a5260'); EB(mx, my, 19, 16, '#1c1030'); R(mx - 3, my + 11, 25, 5, '#8a5260'); R(mx + 5, my - 1, 2, 6, '#a890a8'); R(mx + 11, my - 1, 2, 6, '#a890a8'); EB(mx + 4, my + 4, 10, 8, '#a890a8'); P(mx + 6, my + 6, INK); P(mx + 11, my + 6, INK); R(mx + 8, my + 8, 2, 1, '#ff9aa8'); } // piedras y la madriguera del conejo
      R(0, 0, w, 1, '#fff0c8'); R(0, 1, w, 2, '#d8a064'); R(0, 3, w, 2, '#8a5638'); for (let x = 0; x < w; x += 16) { R(x, 1, 1, 4, '#6a3e30'); P(x + 3, 2, '#7a4a34'); P(x + 13, 2, '#7a4a34'); }
      R(0, 5, w, 2, '#2a1838'); R(0, 7, w, 2, '#7a6894'); R(0, 7, w, 1, '#b0a0c4'); R(0, 16, w, 2, '#6a5884'); R(0, 16, w, 1, '#9484ac'); R(0, 18, w, 1, '#2a1838');
      for (let x = 0; x < w; x += 20) { L(x + 1, 9, x + 10, 15, '#6a5884'); L(x + 19, 9, x + 10, 15, '#6a5884'); R(x, 7, 2, 11, '#9484ac'); }
      for (let x = 30; x < w; x += 80) { R(x, 18, 3, min(26, h - 18), '#6a5884'); R(x, 18, 1, min(26, h - 18), '#9484ac'); if (h > 44) { R(x - 3, 43, 9, 4, '#a08a96'); R(x - 3, 43, 9, 1, '#d8b0a4'); } }
    },
    obst: [{ x: 140, f: balde }, { x: 196, f: cajon }, { x: 340, f: tt => rollo(fl(tt * 8) % 4) }],
    pieza: { x: 287, f: generador },
    vivo(w, t) { ciudadViva(w, t); letrasVivas(t); }
  };
}
}
