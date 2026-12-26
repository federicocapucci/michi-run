'use strict';
/* ============ caminos especiales, tercera parte ============
   Los tulipanes (Ámsterdam), la Acrópolis (Atenas), la feria (Dallas), las dunas (Dubái), la ola (Hawái) y el cartel del cerro (Los Ángeles). */
{
  const { ed, IR, swoop, kite, hut, legs, agua, arcos, persona, st13, st20, barra, flota, comba, postes, torre2, tabla } = RK, toldo = RK.toldo, salida = RK.salida;
  const G1 = '#3f8a4a', G2 = '#5aa85a', G3 = '#2f6a3a';
  const cartel = fn => () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { legs(h, '#5a546e'); R(0, 0, 58, 20, '#2b2440'); fn(w, h); R(0, 0, 58, 1, ed()); }) });
  const arena = (a, b, d) => c => { const { w, hh, rng } = c; R(0, 0, w, hh, a); for (let y = 12, k = 0; y < hh; y += 13, k++) for (let x = -4; x < w; x += 10) R(x + (k % 2) * 5, y + ((x >> 1) % 3 ? 0 : 1), 7, 1, b); for (let i = 0; i < w * 1.1; i++) P(rng.i(0, w - 1), rng.i(3, min(hh, 120)), rng.pick([d, lt(a, .25), b])); R(0, 0, w, 2, lt(a, .3)); PG([[0, 0], [5, 0], [0, 12]], b); PG([[w, 0], [w - 5, 0], [w, 12]], d); R(0, 12, 2, hh, b); R(w - 3, 12, 3, hh, d); };

  /* ---------- Ámsterdam: los tulipanes. Diques con hileras de flores, canales por los huecos y molinos ---------- */
  const TU = ['#e8455a', '#ffd23a', '#ff8fb0', '#b06ad8', '#f08a2a', '#ffffff'];
  st13('zuecos', (w, h) => { for (const [x, c] of [[0, '#ffd23a'], [6, '#f0b820']]) { PG([[x, h], [x, h - 6], [x + 3, h - 7], [x + 7, h - 4], [x + 7, h]], c); R(x + 1, h - 6, 3, 2, '#8a5a3c'); P(x + 5, h - 2, '#e8455a'); } for (const [x, c] of [[2, TU[0]], [5, TU[2]], [9, TU[1]]]) { R(x, 3, 1, 5, G1); EB(x - 1, 0, 3, 4, c); } });
  st20('carretilla', (w, h) => { PG([[3, 5], [18, 5], [15, h - 3], [6, h - 3]], '#b07a4a'); R(3, 5, 15, 1, '#d09a6a'); EB(8, h - 5, 6, 6, '#3a3442'); EB(10, h - 3, 2, 2, '#8a8e9c'); L(0, 3, 4, 6, '#6a4028', 2); R(17, h - 2, 2, 2, '#6a4028'); for (let i = 0; i < 5; i++) { EB(4 + i * 3, 1 + (i % 2), 3, 4, TU[i]); } });
  barra('guirnaldaTul', (w, h) => { postes('#f4f6ff', '#c9c4d6', h); comba(G1, 2); for (const [x, y, i] of [[7, 7, 0], [12, 10, 1], [17, 12, 2], [22, 11, 3], [27, 9, 4], [31, 6, 0]]) { EB(x - 1, y, 4, 5, TU[i]); P(x, y + 5, G2); } });
  kite('cometaHol', '#f08a2a', '#ffffff', '#3f6fd0');
  Object.assign(ROOF_PROPS, {
    molino: torre2((w, h) => { // molino: se sube a la galería y después a la cúpula; las aspas quedan atrás
      PG([[9, h], [13, h - 46], [29, h - 46], [33, h]], '#8a5a3c'); for (let y = h - 42; y < h; y += 5) R(11, y, 20, 1, '#6a4028'); PG([[9, h], [13, h - 46], [15, h - 46], [12, h]], '#b07a4a'); R(17, h - 12, 8, 12, '#3f7a5a'); R(18, h - 34, 6, 6, '#ffe9a8'); R(20, h - 34, 2, 6, '#6a4028');
      L(21, h - 40, 2, h - 52, '#f4e8c8', 3); L(21, h - 40, 40, h - 52, '#f4e8c8', 3); L(21, h - 40, 4, h - 26, '#f4e8c8', 3); L(21, h - 40, 38, h - 26, '#f4e8c8', 3); EB(19, h - 42, 5, 5, '#3a3442'); /* aspas */
      tabla(h, '#f4f6ff', '#c9c4d6'); for (let x = 1; x < 42; x += 4) R(x, h - 29, 1, 5, '#f4f6ff'); R(0, h - 30, 42, 1, '#f4f6ff'); R(8, h - 47, 26, 2, '#3f7a5a'); }),
    cobertizo: hut('#3f7a5a', '#2f5a44', '#5a9a7a', '#c8643a', '#9a4628', '#f4f6ff', '#c9c4d6'),
    puenteHol: arcos('#f4f6ff', '#c9c4d6', '#8a8e9c'),
    nidoCiguena: () => ({ pl: [[1, 35, 27]], loft: 1, cv: S(36, 34, (w, h) => { // nido de cigüeñas sobre una rueda de carro
      R(17, 8, 2, h - 8, '#8a5a3c'); R(14, h - 2, 8, 2, '#6a4028'); R(0, 6, 36, 2, '#8a5a3c'); R(1, 6, 34, 1, ed()); for (const x of [4, 12, 22, 30]) L(x, 8, 18, 14, '#8a5a3c'); for (let x = 3; x < 33; x += 3) R(x, 3 + (x % 2), 4, 3, x % 2 ? '#c8a050' : '#8a6a30');
      EB(12, -3 + 3, 8, 5, '#f4f6ff'); R(19, 0, 1, 3, '#f4f6ff'); R(20, 0, 4, 1, '#e8455a'); R(13, 3, 4, 1, IR); }) }),
    toldoHol: () => toldo('#f08a2a'),
    salidaHol: () => salida({ wall: '#b86a4a', line: '#8a4638', cap: '#f4f6ff', capS: '#c9c4d6', frame: '#f4f6ff', door: '#3f7a5a' }),
    bicicletaHol: () => ({ pl: [], cv: S(24, 15, (w, h) => { for (const x of [0, 15]) { EB(x, h - 9, 9, 9, IR); EB(x + 2, h - 7, 5, 5, '#00000000'); } L(4, h - 5, 10, h - 11, '#e8455a'); L(10, h - 11, 19, h - 5, '#e8455a'); L(10, h - 11, 17, h - 11, '#e8455a'); L(17, h - 12, 19, h - 5, '#e8455a'); R(8, h - 13, 5, 1, IR); R(17, h - 14, 4, 1, IR); R(18, h - 12, 6, 4, '#b07a4a'); for (let i = 0; i < 3; i++) EB(18 + i * 2, h - 15, 3, 4, TU[i]); }) }),
    lecheras: () => ({ pl: [], cv: S(16, 13, (w, h) => { for (const x of [0, 8]) { R(x, 4, 7, h - 4, '#c9c4d6'); R(x, 4, 1, h - 4, '#f4f6ff'); R(x + 6, 4, 1, h - 4, '#8a8e9c'); R(x + 1, 1, 5, 3, '#c9c4d6'); R(x, 0, 7, 1, '#8a8e9c'); R(x, 8, 7, 1, '#8a8e9c'); } }) })
  });
  roofCity(20, { p: .6, secs: 26, st: 'tulipanes', entry: 'pasillo', say: 'TULIPANES ↓', h0: 10, back: '#4a8a44', lit: ['#ffffff'] }, {
    open: 1, noFar: 1, loft: 'gaviotaTecho', pHigh: .32, pDeco: .6, hs: { flat: 1, min: 4, max: 18, steps: [4, 6, -4, -6, 0, 0] }, pas: pasGen('TULPEN', '#b86a4a', '#f4f6ff', '#f08a2a'),
    hz: { chimenea: 'zuecos', aireTecho: 'carretilla', vapor: 'zuecos', cablePelado: 'guirnaldaTul', basquet: 'queso', halconTecho: 'gaviotaTecho', dronTecho: 'cometaHol' },
    pr: { caseta: 'cobertizo', tanque: 'molino', cartel: 'puenteHol', palomar: 'nidoCiguena', toldo: 'toldoHol', salida: 'salidaHol' },
    statics: ['chim', 'aire', 'cable', 'cajas'], cajas: ['caja', 'maceta', 'cono'], deco: ['bicicletaHol', 'lecheras', 'huerta'],
    canvas(c) { const { w, hh, rng } = c; R(0, 0, w, hh, '#6a4a30'); for (let y = 22; y < hh; y += 11) for (let x = 0; x < w; x += 9) R(x + ((y / 11) % 2) * 4, y, 6, 1, '#5a3c26'); R(0, 0, w, 14, G1); R(0, 0, w, 2, ed()); R(0, 13, w, 1, G3); // dique de tierra con una franja de tulipanes
      for (let x = 1, k = rng.i(0, 5); x < w - 2; x += 3) { if (x % 36 < 3) k = (k + 1 + rng.i(0, 3)) % 6; R(x, 6, 1, 6, G2); EB(x - 1, 3, 3, 4, TU[k]); } R(0, 14, 2, hh, '#8a6444'); R(w - 3, 14, 3, hh, '#4a3220'); },
    under(camX, cy) { agua(GY + 1 + cy, '#4a8ab8', '#a8d0e8', '#ffffff', camX); },
    back: { cvH:180, cvW:768, par:.45, motion:(x,y)=>dutchMotion(x,y), draw(c,lits,rng){
      const hz0=70;
      R(0,hz0,768,110,G3);
      for(let x=0;x<768;x+=16)EB(x-4,hz0-rng.i(3,8),24,10,'#53775a');
      for(let x=0;x<768;x+=128){
        for(let j=0;j<8;j++){
          const u=x+16*j,d=(j-4)*6,base=TU[(j+x/128*3)%6];
          PG([[u,71],[u+15,71],[u+15+d,180],[u+d,180]],mix(base,G3,.23));
          for(let k=0;k<32;k++){
            const dy=rng.i(2,105),xx=u+rng.i(1,12)+d*dy/109;
            R(xx,hz0+dy,dy>35?3:2,dy>40?2:1,base);
          }
        }
      }
      for(const x of [60,310,560]){
        PG([[x-10,71],[x-5,44],[x+6,44],[x+11,71]],'#703e39');
        PG([[x-9,71],[x-5,44],[x-2,44],[x-4,71]],'#ac6048');
        R(x-9,58,19,3,CREAM);R(x-3,62,6,9,'#30463d');
        PG([[x-9,45],[x,37],[x+10,45]],'#363249');
        R(x-2,51,5,5,'#ffdb88');
        for(let j=0;j<4;j++){
          const a=x+61+j*21,top=hz0-rng.i(13,24),brick=['#994838','#bf7546','#456076','#853840'][j];
          R(a,top,20,71-top,brick);
          for(let k=0;k<4;k++)R(a+k*2,top-2*k-2,20-k*4,2,brick);
          R(a+8,top-6,4,4,CREAM);
          for(let y=top+2;y<66;y+=7)for(let i=2;i<18;i+=6){R(a+i,y,4,5,CREAM);R(a+i+1,y+1,2,3,'#344a68')}
        }
        for(let i=0;i<4;i++)EB(x+158+i*8,48-i%2*4,7,23+i%2*4,G3);
      }
    }}
  });

  /* ---------- Atenas: la Acrópolis. Escalones de mármol, columnas de pie y caídas; atrás, el templo ---------- */
  const MA = '#f0e8d8', MB = '#d8ccb4', MC = '#b8a888', RO = '#b8a078';
  const col = (x, y0, y1, ww) => { R(x, y0, ww, y1 - y0, MA); for (let q = x + 1; q < x + ww - 1; q += 2) R(q, y0, 1, y1 - y0, MB); R(x + ww - 1, y0, 1, y1 - y0, MC); R(x - 1, y0, ww + 2, 2, MA); R(x - 1, y1 - 2, ww + 2, 2, MB); };
  st13('capitel', (w, h) => { R(3, 7, 7, h - 7, MA); for (const x of [5, 7]) R(x, 7, 1, h - 7, MB); R(0, 2, 13, 5, MA); EB(-1, 3, 5, 5, MB); EB(9, 3, 5, 5, MB); P(1, 5, MC); P(11, 5, MC); R(0, 2, 13, 1, '#ffffff'); R(1, h - 1, 11, 1, MC); });
  st20('tamborCaido', (w, h) => { R(1, 3, 18, h - 4, MA); for (let y = 5; y < h - 1; y += 2) R(1, y, 18, 1, MB); EB(-1, 3, 5, h - 4, MB); EB(0, 4, 3, h - 6, MC); R(18, 4, 2, h - 6, MC); R(1, 3, 18, 1, '#ffffff'); EB(8, 0, 6, 4, G2); });
  barra('cintaObra', (w, h) => { postes('#f08a2a', '#c86a1a', h); for (const x of [0, 33]) R(x, h - 2, 5, 2, '#3a3442'); comba('#ffffff', 3); for (const [x, y] of [[6, 4], [11, 7], [16, 9], [21, 9], [26, 7], [31, 4]]) R(x, y, 2, 3, '#e03a3a'); });
  swoop('buhoTecho', { L: 11, H: 7, c: '#a8845a', wing: '#7a5a3a', headC: '#c8a478', belly: '#f0dcc0', beak: 2, beakC: '#ffd23a', eye: '#ffd23a', legC: '#ffd23a', tailC: '#7a5a3a' });
  kite('cometaGr', '#3f6fd0', '#ffffff', '#ffd23a');
  Object.assign(ROOF_PROPS, {
    columnas2: torre2((w, h) => { // un muro en ruinas y, arriba, dos columnas con su dintel
      R(0, h - 22, 42, 22, MB); for (let y = h - 15; y < h; y += 7) R(0, y, 42, 1, MC); for (let y = h - 22, k = 0; y < h; y += 7, k++) for (let x = 5 + (k % 2) * 7; x < 42; x += 14) R(x, y, 1, 7, MC); R(38, h - 22, 4, 22, MC);
      col(8, h - 44, h - 24, 6); col(28, h - 44, h - 24, 6); tabla(h, MA, MC); R(6, h - 44, 30, 2, MB); for (let x = 9; x < 34; x += 6) R(x, h - 46, 3, 2, MC); EB(34, h - 26, 6, 4, G2); }),
    tamborColumna: () => ({ pl: [[0, 34, 28]], cv: S(34, 28, (w, h) => { for (let i = 0; i < 3; i++) { const y = 2 + i * 9, x = 3 + (i % 2) * 2; R(x, y, 28 - (i % 2) * 3, 9, MA); for (let q = x + 2; q < x + 26; q += 3) R(q, y + 1, 1, 7, MB); R(x, y + 8, 28, 1, MC); } R(0, 0, 34, 3, MA); R(0, 0, 34, 1, ed()); R(0, 2, 34, 1, MC); EB(26, h - 5, 8, 5, G1); }) }),
    porticoGr: () => ({ pl: [[0, 58, 40]], cv: S(58, 40, (w, h) => { for (const x of [3, 26, 49]) col(x, 8, h, 6); R(0, 0, 58, 8, MA); R(0, 0, 58, 1, ed()); R(0, 7, 58, 1, MC); for (let x = 4; x < 56; x += 8) { R(x, 2, 4, 4, MB); R(x + 1, 2, 1, 4, MC); } }) }),
    toldoGr: () => toldo('#3f6fd0'),
    salidaGr: () => salida({ wall: MA, line: MB, cap: '#3f6fd0', capS: '#2f4fa0', frame: '#ffffff', door: '#3f6fd0', plain: 1 }),
    olivo: () => ({ pl: [], cv: S(28, 28, (w, h) => { L(13, h, 11, h - 12, '#6a5a44', 4); L(11, h - 12, 6, h - 17, '#6a5a44', 2); L(12, h - 12, 20, h - 18, '#6a5a44', 2); for (const [x, y, ww, hh2, c2] of [[0, 2, 14, 10, '#7a9a6a'], [10, 0, 16, 10, '#8aaa7a'], [4, 8, 20, 8, '#6a8a5a'], [16, 6, 12, 8, '#7a9a6a']]) EB(x, y, ww, hh2, c2); for (const [x, y] of [[5, 6], [14, 3], [20, 9], [9, 12]]) P(x, y, '#3a3442'); }) }),
    cariatide: () => ({ pl: [], cv: S(11, 30, (w, h) => { R(1, h - 4, 9, 4, MB); R(2, 8, 7, h - 12, MA); for (const x of [3, 5, 7]) R(x, 12, 1, h - 16, MB); EB(2, 2, 7, 7, MA); R(2, 2, 7, 2, MC); R(0, 0, 11, 2, MA); P(4, 5, MC); P(6, 5, MC); R(1, 9, 2, 8, MA); R(8, 9, 2, 8, MA); }) })
  });
  roofCity(43, { p: .6, secs: 26, st: 'acropolis', entry: 'pasillo', say: 'ACRÓPOLIS ↓', h0: 14, back: RO, lit: ['#ffffff'] }, {
    noFar: 1, pHigh: .34, pDeco: .55, hs: { flat: 1, min: 6, max: 40, steps: [8, 12, -8, -12, 0, 6, -6] }, pas: pasGen('ΑΚΡΟΠΟΛΗ', MB, MA, '#3f6fd0'),
    hz: { chimenea: 'capitel', aireTecho: 'tamborCaido', vapor: 'capitel', cablePelado: 'cintaObra', basquet: 'futbol', halconTecho: 'buhoTecho', dronTecho: 'cometaGr' },
    pr: { caseta: 'tamborColumna', tanque: 'columnas2', cartel: 'porticoGr', toldo: 'toldoGr', salida: 'salidaGr' },
    statics: ['chim', 'chim', 'aire', 'aire', 'cable', 'cajas'], high: ['soga', 'tanque', 'tanque', 'cartel', 'cartel', 'palomar', 'andamio', 'toldo'], cajas: ['anfora', 'caja', 'maceta'], deco: ['olivo', 'cariatide', 'olivo', 'huerta'],
    canvas(c) { const { w, hh, rng } = c; R(0, 15, w, hh - 15, RO); for (let i = 0; i < w / 6; i++) { const x = rng.i(0, w - 10), y = rng.i(18, 110); R(x, y, rng.i(4, 12), 1, rng.chance(.5) ? '#a08a64' : '#d0b890'); if (rng.chance(.15)) { R(x, y - 3, 1, 3, '#9aaa6a'); R(x + 2, y - 2, 1, 2, '#9aaa6a'); } } // tres escalones de mármol sobre la roca
      for (let i = 0; i < 3; i++) { const y = i * 5; R(0, y, w, 5, i ? MB : MA); R(0, y + 4, w, 1, MC); for (let x = rng.i(4, 14); x < w; x += rng.i(16, 26)) R(x, y, 1, 4, MC); } R(0, 0, w, 2, ed()); R(0, 15, 3, hh, lt(RO, .15)); R(w - 4, 15, 4, hh, dk(RO, .18)); },
    back: { cvH: 190, cvW: 768, par: .45, draw(c, lits, rng) { const b = 150;
      for(let x=0;x<768;x+=4){
        const h=rd(34+10*sin(x*PI/96)+7*sin(x*PI/48));
        R(x,b-h,4,h,'#8fabb6');
      }
      for(let x=0;x<768;x+=12){
        const y=b-rng.i(22,36);
        R(x,y,12,25,rng.pick(['#e3ccae','#ebd7c0','#ddc4ad']));R(x,y,12,2,'#c88565');
        R(x+2,y+4,3,4,'#7c8997');R(x+7,y+4,3,4,'#7c8997');
      }
      R(0, b - 20, 768, 60, c); for (let i = 0; i < 120; i++) R(rng.i(0, 760), b - 18 + rng.i(0, 50), 4 + rng.i(0, 10), 1, rng.chance(.5) ? '#a08a64' : '#d8c098'); // la roca, olivos, cipreses y el templo
      const x0 = 250, tw2 = 270; R(x0 - 8, b - 26, tw2 + 16, 6, MB); R(x0 - 4, b - 32, tw2 + 8, 6, MA); for (let i = 0; i < 8; i++) { const x = x0 + 6 + i * 36; if (i === 5) { col(x, b - 62, b - 32, 9); continue; } col(x, b - 92, b - 32, 9); }
      R(x0, b - 104, 190, 12, MA); R(x0, b - 94, 190, 2, MB); for (let x = x0 + 4; x < x0 + 186; x += 12) R(x, b - 102, 5, 6, MB); PG([[x0, b - 104], [x0 + 95, b - 126], [x0 + 150, b - 113], [x0 + 150, b - 104]], MA); PG([[x0 + 10, b - 104], [x0 + 95, b - 121], [x0 + 140, b - 110], [x0 + 140, b - 104]], MB); R(x0 + 222, b - 104, 48, 10, MA); R(x0 + 222, b - 96, 48, 2, MB);
      for (let y = b - 90; y < b - 34; y += 12) R(x0 + 196, y, 22, 1, '#8a8e9c'); R(x0 + 196, b - 92, 1, 60, '#8a8e9c'); R(x0 + 217, b - 92, 1, 60, '#8a8e9c'); // andamio de la restauración
      for (const x of [40, 120, 200, 560, 640, 720]) { if (x % 80) { PG([[x - 5, b - 20], [x, b - 62], [x + 5, b - 20]], '#3f5a3a'); } else { R(x, b - 30, 3, 12, '#6a5a44'); EB(x - 12, b - 44, 26, 16, '#7a9a6a'); EB(x - 6, b - 48, 16, 10, '#8aaa7a'); } } } }
  });

  /* ---------- Dallas: la Feria de Texas. Por los techos de los puestos, con la vuelta al mundo y la montaña rusa atrás ---------- */
  st13('palomitas', (w, h) => { PG([[1, 5], [12, 5], [10, h], [3, h]], '#ffffff'); for (const x of [3, 7]) PG([[x, 5], [x + 2, 5], [x + 1.5, h], [x + .5, h]], '#e03a3a'); for (const [x, y] of [[1, 3], [4, 1], [7, 2], [10, 3], [5, 4], [8, 4], [3, 3]]) EB(x, y, 3, 3, '#fff0a0'); });
  st20('fardo', (w, h) => { R(0, 2, 20, h - 2, '#e8c060'); R(0, 2, 20, 1, '#fff0a0'); R(17, 3, 3, h - 3, '#c8a040'); for (let i = 0; i < 26; i++) P((i * 7) % 19, 3 + (i * 5) % (h - 4), i % 2 ? '#c8a040' : '#fff0a0'); for (const x of [5, 13]) R(x, 2, 1, h - 2, '#8a5a3c'); });
  Object.assign(ROOF_PROPS, {
    calesita: torre2((w, h) => { // calesita: se sube a la plataforma y después al techo
      R(4, h - 22, 34, 22, '#f4e8d0'); for (let x = 4; x < 38; x += 8) R(x, h - 22, 4, 22, '#e03a3a'); R(4, h - 4, 34, 4, '#ffd24a');
      for (const x of [9, 20, 31]) R(x, h - 45, 1, 21, '#ffd24a'); for (const [x, c2] of [[5, '#ffffff'], [26, '#f0a0b0']]) { EB(x, h - 38, 10, 6, c2); EB(x + 7, h - 42, 5, 5, c2); R(x + 1, h - 33, 1, 5, c2); R(x + 7, h - 33, 1, 5, c2); P(x + 10, h - 40, IR); R(x + 3, h - 38, 4, 2, '#3f6fd0'); }
      tabla(h, '#e03a3a', '#a82020'); for (let x = 6; x < 36; x += 6) { PG([[x, h - 44], [x + 3, h - 41], [x + 6, h - 44]], x % 12 ? '#ffd24a' : '#ffffff'); } for (let x = 2; x < 42; x += 4) P(x, h - 23, '#ffe94d'); R(20, 0, 2, 6, '#ffd24a'); EB(19, 0, 4, 3, '#ffe94d'); }),
    boleteria: hut('#f4e8d0', '#d8ccb0', '#ffffff', '#e03a3a', '#a82020', '#3f6fd0', '#2f4fa0'),
    cartelFeria: cartel((w, h) => { R(1, 1, 56, 18, '#1f3a8a'); for (let x = 3; x < 56; x += 5) { P(x, 2, '#ffe94d'); P(x, 17, '#ffe94d'); } PG([[9, 3], [11, 8], [16, 8], [12, 11], [14, 16], [9, 13], [4, 16], [6, 11], [2, 8], [7, 8]], '#ffffff'); txt('STATE', 21, 4, '#fff'); txt('FAIR', 21, 11, '#ffe94d'); }),
    tiroBlanco: () => ({ pl: [[1, 35, 27]], loft: 1, cv: S(36, 34, (w, h) => { // puesto de premios: al acercarse, se sueltan los globos
      R(2, 9, 32, h - 9, '#3f6fd0'); for (let x = 2; x < 34; x += 8) R(x, 9, 4, h - 9, '#ffffff'); R(0, 6, 36, 3, '#e03a3a'); R(1, 6, 34, 1, ed()); R(5, 13, 26, 12, '#1a1030'); for (const [x, c2] of [[7, '#ffd24a'], [14, '#7dff8a'], [21, '#ff8fab']]) { EB(x, 15, 6, 6, c2); P(x + 2, 17, IR); P(x + 4, 17, IR); } R(2, h - 8, 32, 2, '#ffd24a');
      for (const [x, c2] of [[4, '#e8455a'], [14, '#ffd23a'], [26, '#59b8ff']]) { EB(x, 0, 6, 6, c2); P(x + 1, 1, '#fff'); } }) }),
    toldoFeria2: () => toldo('#e03a3a'),
    salidaFeria: () => salida({ wall: '#f4e8d0', line: '#d8ccb0', cap: '#e03a3a', capS: '#a82020', frame: '#ffffff', door: '#3f6fd0', plain: 1 }),
    luzFeria: () => ({ pl: [], cv: S(13, 30, (w, h) => { R(6, 6, 1, h - 6, '#5a546e'); R(4, h - 2, 5, 2, '#5a546e'); PG([[6, 0], [8, 5], [13, 5], [9, 8], [11, 13], [6, 10], [1, 13], [3, 8], [-1, 5], [4, 5]], '#ffe94d'); P(6, 6, '#fff'); }) })
  });
  roofCity(31, { p: .6, secs: 26, st: 'feria', entry: 'pasillo', say: 'LA FERIA ↓', h0: 44, back: '#3a2a5a', lit: ['#ffe94d'] }, {
    noFar: 1, loft: 'globoRojo', pHigh: .3, pDeco: .5, hs: { flat: 1, min: 36, max: 60, steps: [8, 12, -8, -12, 0, 6, -6] }, pas: pasGen('STATE FAIR', '#e03a3a', '#ffffff', '#1f3a8a'),
    hz: { chimenea: 'palomitas', aireTecho: 'fardo', vapor: 'palomitas', cablePelado: 'estandartes', basquet: 'tumbleweed', rata: 'armadillo', dronTecho: 'globoRojo' },
    pr: { caseta: 'boleteria', tanque: 'calesita', cartel: 'cartelFeria', palomar: 'tiroBlanco', toldo: 'toldoFeria2', salida: 'salidaFeria' },
    statics: ['chim', 'aire', 'aire', 'cable', 'cajas'], cajas: ['barril', 'caja', 'cono'], deco: ['luzFeria', 'huerta', 'luzFeria'],
    hh: seg => seg.h + 14,
    canvas(c) { const { w, hh, rng } = c, n = max(1, rd(w / 58)), names = ['CORN DOG', 'TACOS', 'BBQ', 'FRIED', 'NACHOS', 'PRIZES', 'HOWDY', 'CHILI', 'SODA', 'PIE'], cs = [['#e03a3a', '#ffffff'], ['#3f6fd0', '#ffffff'], ['#ffd23a', '#e03a3a'], ['#3fae6a', '#ffffff']]; // una hilera de puestos con toldo rayado, cartel y lucecitas
      R(0, 10, w, hh - 10, '#3a2a4a');
      for (let i = 0; i < n; i++) { const xa = rd(i * w / n), xb = rd((i + 1) * w / n), sw = xb - xa, [a, b2] = cs[rng.i(0, 3)], wy = 22, wh = hh - 9 - wy;
        for (let x = xa; x < xb; x += 6) { R(x, 2, 3, 9, a); R(x + 3, 2, min(3, xb - x - 3), 9, b2); P(x + 1, 11, a); } R(xa, 2, sw, 1, lt(a, .3));
        let nm = rng.pick(names); if (tw(nm) > sw - 10) nm = 'BBQ'; R(xa + 3, 13, sw - 6, 8, '#fff8e0'); R(xa + 3, 13, sw - 6, 1, a); R(xa + 3, 20, sw - 6, 1, a); txt(nm, xa + sw / 2, 14, '#3a2a4a', 1, .5);
        R(xa + 3, wy, sw - 6, wh, '#ffe9a8'); R(xa + 3, wy, sw - 6, 2, '#fff8d8'); for (let x = xa + 5; x < xb - 5; x += 4) P(x, wy + 1, ['#e03a3a', '#ffd23a', '#3f6fd0'][(x >> 2) % 3]); // lucecitas
        for (let x = xa + 7; x < xb - 9; x += 8) { const k = rng.i(0, 3); if (k === 0) { R(x + 2, wy + 5, 1, max(2, wh - 8), '#c8a050'); EB(x, wy + 4, 5, 7, '#c87a30'); } else if (k === 1) { PG([[x, wy + wh - 3], [x + 1, wy + 5], [x + 5, wy + 5], [x + 6, wy + wh - 3]], '#e03a3a'); R(x + 1, wy + 4, 5, 2, '#ffffff'); } else if (k === 2) { EB(x, wy + 5, 6, 6, '#f0a0b0'); R(x + 2, wy + 10, 2, max(1, wh - 13), '#ffffff'); } }
        R(xa, 12, 3, hh - 12, '#f4e8d0'); R(xb - 3, 12, 3, hh - 12, '#d8ccb0'); R(xa, hh - 9, sw, 9, a); R(xa, hh - 9, sw, 1, lt(a, .3)); for (let x = xa + 4; x < xb - 3; x += 8) R(x, hh - 8, 4, 8, b2); }
      R(0, 0, w, 2, ed()); },
    over(camX, cy) { const ys = GY + 14 + cy, o = ((fl(camX) % 26) + 26) % 26; R(0, ys, W, H - ys, '#6a5a6a'); R(0, ys, W, 2, '#8a7a8a'); for (let x = -o; x < W; x += 26) { R(x, ys + 5, 12, 1, '#56485a'); R(x + 13, ys + 11, 10, 1, '#56485a'); P(x + 6, ys + 8, '#e03a3a'); P(x + 19, ys + 4, '#ffd23a'); }
      const k0 = fl(camX / 44) - 1; for (let k = k0; k < k0 + fl(W / 44) + 3; k++) { const hsh = ((k * 2246822519) >>> 0) % 100; if (hsh < 66) persona(rd(k * 44 + hsh % 28 - camX), ys + 3 + hsh % 4, hsh + k * 3); } }, // el paseo de la feria y su gente
    rope(w, hh, top, ha, hb, rng) { return draw(w, hh, () => { R(0, 0, 2, top - ha + 1, '#f4e8d0'); R(w - 2, 0, 2, top - hb + 1, '#f4e8d0'); R(1, 0, w - 2, 1, ed()); R(1, 1, w - 2, 1, '#8a8478'); for (let x = 5, k = 0; x < w - 8; x += 7, k++) PG([[x, 2], [x + 5, 2], [x + 2.5, 8]], ['#e03a3a', '#ffd23a', '#3f6fd0', '#ffffff'][k % 4]); }); },
    back: { cvH: 230, cvW: 768, par: .5, draw(c, lits, rng) { const b = 186; R(0, b - 30, 768, 80, c); // la feria al atardecer: vuelta al mundo, montaña rusa, carpas y luces
      const cx2 = 200, cy2 = b - 96, r = 74; for (let a = 0; a < 6.28; a += .02) P(rd(cx2 + cos(a) * r), rd(cy2 + sin(a) * r), '#c9c4d6'); for (let a = 0; a < 6.28; a += .02) P(rd(cx2 + cos(a) * (r - 4)), rd(cy2 + sin(a) * (r - 4)), '#8a8e9c');
      for (let i = 0; i < 16; i++) { const a = i * .3927; L(cx2, cy2, rd(cx2 + cos(a) * r), rd(cy2 + sin(a) * r), '#6a6e8c'); const gx = rd(cx2 + cos(a) * r), gy = rd(cy2 + sin(a) * r); R(gx - 3, gy, 7, 6, ['#e03a3a', '#ffd23a', '#3f6fd0', '#3fae6a'][i % 4]); P(gx, gy + 2, lits[0]); } EB(cx2 - 5, cy2 - 5, 11, 11, '#ffd24a'); L(cx2, cy2, cx2 - 30, b - 20, '#6a6e8c', 3); L(cx2, cy2, cx2 + 30, b - 20, '#6a6e8c', 3);
      let py = b - 40; for (let x = 330; x < 768; x += 3) { const y = rd(b - 70 - sin((x - 330) / 46) * 44 - sin((x - 330) / 17) * 8); R(x, y, 3, 2, '#e8dcc8'); if (x % 12 === 0) R(x, y, 1, b - 20 - y, '#8a7a8a'); py = y; }
      for (let x = 20; x < 768; x += 120) { PG([[x, b - 20], [x + 22, b - 52], [x + 44, b - 20]], '#f4e8d0'); for (let i = 0; i < 4; i++) PG([[x + i * 11, b - 20], [x + 22, b - 52], [x + i * 11 + 5, b - 20]], i % 2 ? '#e03a3a' : '#3f6fd0'); R(x + 21, b - 58, 1, 6, '#f4e8d0'); PG([[x + 22, b - 58], [x + 28, b - 56], [x + 22, b - 54]], '#ffd23a'); }
      for (let x = 0; x < 768; x += 7) P(x, b - 60 + rd(sin(x / 20) * 5), lits[0]); R(540, b - 110, 4, 90, '#5a546e'); PG([[530, b - 112], [552, b - 112], [552, b - 96], [560, b - 96], [560, b - 88], [536, b - 88], [536, b - 100], [530, b - 100]], '#ff5ab4'); R(532, b - 110, 18, 1, '#ffb0e0'); } } // y una bota de neón
  });

  /* ---------- Dubái: las dunas. Arena que sube y baja; por los huecos, arena movediza ---------- */
  st13('dallah', (w, h) => { PG([[3, h], [2, 7], [5, 3], [8, 3], [11, 7], [10, h]], '#e8b83a'); R(5, 1, 3, 2, '#e8b83a'); P(6, 0, '#fff0a0'); PG([[2, 6], [-1, 3], [1, 3], [4, 5]], '#c8982a'); L(10, 5, 12, 9, '#c8982a'); R(3, 8, 7, 1, '#c8982a'); R(4, 5, 1, 6, '#fff0a0'); R(2, h - 1, 9, 1, '#c8982a'); });
  barra('alfombrasColg', (w, h) => { postes('#8a5a3c', '#6a4028', h); comba('#e8d8a8', 1); for (const [x, y, c2] of [[6, 5, '#b8323f'], [14, 9, '#33407a'], [23, 9, '#b8323f'], [29, 6, '#3f8a8a']]) { R(x, y, 6, 7, c2); R(x + 1, y + 2, 4, 3, '#ffd24a'); R(x, y + 7, 6, 1, '#f4e8c8'); } });
  Object.assign(ROOF_PROPS, {
    torreViento: torre2((w, h) => { // torre de viento de adobe
      const a = '#e8c890', b2 = '#c8a060', d = '#a88448'; R(2, h - 22, 38, 22, a); R(2, h - 22, 2, 22, '#f8e0b0'); R(36, h - 22, 4, 22, b2); PG([[16, h], [16, h - 10], [21, h - 14], [26, h - 10], [26, h]], '#5a3418'); R(8, h - 46, 26, 22, a); R(31, h - 46, 3, 22, b2);
      for (const x of [11, 17, 23, 29]) { R(x, h - 42, 3, 14, d); R(x, h - 42, 1, 14, '#5a3418'); } for (let y = h - 20; y < h - 12; y += 3) for (let x = 5; x < 14; x += 3) P(x, y, d); tabla(h, '#f8e0b0', d); for (let x = 1; x < 42; x += 6) R(x, h - 28, 4, 4, a); for (let x = 8; x < 34; x += 5) R(x, h - 50, 3, 3, a); }),
    jaima: hut('#f4e8d0', '#d8ccb0', '#ffffff', '#b8323f', '#2b2440', '#33407a', '#232c5a'),
    cartelDubai: cartel((w, h) => { R(1, 1, 56, 18, '#1f5a4a'); R(2, 2, 54, 1, '#ffd24a'); R(2, 17, 54, 1, '#ffd24a'); txt('دبي', 30, 7, '#ffe9a8'); PG([[6, 14], [9, 5], [12, 14]], '#ffd24a'); R(8, 4, 3, 1, '#ffd24a'); }),
    halconera: () => ({ pl: [[1, 35, 27]], loft: 1, cv: S(36, 34, (w, h) => { // percha de halcones: al acercarse, levantan vuelo
      for (const x of [5, 29]) { R(x, 8, 2, h - 8, '#8a5a3c'); R(x - 2, h - 2, 6, 2, '#6a4028'); } R(0, 6, 36, 2, '#8a5a3c'); R(1, 6, 34, 1, ed()); R(3, 12, 30, 1, '#6a4028'); R(8, 14, 20, 10, '#b8323f'); R(10, 16, 16, 6, '#ffd24a'); R(13, 17, 10, 4, '#33407a');
      for (const x of [8, 22]) { EB(x, 0, 6, 6, '#8a6a4a'); EB(x + 1, -2 + 2, 4, 3, '#6a4a36'); P(x + 5, 2, '#ffc83a'); R(x + 1, 0, 4, 1, '#b8323f'); } }) }),
    toldoDubai: () => toldo('#b8323f', '#f8dca0'),
    salidaDubai: () => salida({ wall: '#e8c890', line: '#c8a060', cap: '#f8e0b0', capS: '#c8a060', frame: '#f8e0b0', door: '#3f8a8a', plain: 1 })
  });
  roofCity(46, { p: .6, secs: 26, st: 'dunas', entry: 'pasillo', say: 'LAS DUNAS ↓', h0: 14, back: '#d89a48', lit: ['#fff0c0'] }, {
    open: 1, loft: 'halconTecho', pHigh: .3, pDeco: .5, hs: { flat: 1, min: 4, max: 46, steps: [10, 14, -10, -14, 6, -6, 16, -16] }, pas: pasGen('الكثبان', '#e8c890', '#f8e0b0', '#b8323f'),
    hz: { chimenea: 'dallah', aireTecho: 'tinajas', vapor: 'dallah', cablePelado: 'alfombrasColg', basquet: 'tumbleweed', rata: 'escarabajo' },
    pr: { caseta: 'jaima', tanque: 'torreViento', cartel: 'cartelDubai', palomar: 'halconera', toldo: 'toldoDubai', salida: 'salidaDubai' },
    statics: ['chim', 'aire', 'cable', 'cajas'], cajas: ['lingote', 'cono', 'anfora'], deco: ['palmerita', 'narguile', 'palmerita'],
    canvas: arena('#f0b860', '#e0a048', '#c88838'),
    under(camX, cy) { const y0 = GY + 1 + cy, t = elapsed; if (y0 >= H) return; R(0, y0, W, H - y0, '#c08438'); for (let k = 0; k < 5; k++) { const y = y0 + 2 + k * 6, o = ((fl(camX + t * (6 + k * 3) * (k % 2 ? 1 : -1)) % 20) + 20) % 20; if (y < H) for (let x = -o; x < W; x += 20) R(x + k * 3, y, 9, 1, k % 2 ? '#a86a28' : '#d89a48'); } }, // arena movediza
    back: { cvH: 110, par: .5, draw(c, lits, rng) { const ridge = (y0, amp, col2) => { for (let x = 0; x < 384; x += 3) { const y = rd(y0 + sin(x / 61.1 * 6.283 / 6.283 * 1 + y0) * amp + sin(x * .0491 * 2 + y0) * amp * .4); R(x, y, 3, 110 - y, col2); R(x, y, 3, 1, lt(col2, .2)); } }; ridge(40, 9, '#e8b870'); ridge(60, 11, '#e0a858'); ridge(84, 8, c); // médanos y una caravana a lo lejos
      for (let i = 0; i < 4; i++) { const x = 120 + i * 16, y = 52; EB(x, y, 9, 5, '#8a5a3c'); EB(x + 2, y - 3, 4, 4, '#8a5a3c'); R(x + 7, y - 4, 2, 5, '#8a5a3c'); R(x + 1, y + 4, 1, 4, '#8a5a3c'); R(x + 6, y + 4, 1, 4, '#8a5a3c'); } for (const x of [290, 304]) { R(x, 60, 1, 14, '#6a4a30'); for (const [a, b2] of [[-5, 1], [5, 1], [-4, -3], [4, -3]]) L(x, 60, x + a, 60 + b2, '#3f7a4a', 2); } } }
  });

  /* ---------- Hawái: la ola. Sobre el mar, de tabla en tabla y por islotes de lava, con la ola detrás ---------- */
  st13('ananaHz', (w, h) => { EB(2, 5, 9, h - 5, '#f0a830'); for (let y = 7; y < h - 1; y += 3) for (let x = 3 + (y % 2); x < 10; x += 3) P(x, y, '#c87818'); for (const [a, b2] of [[-3, -4], [0, -5], [3, -4], [-2, -2], [2, -2]]) L(6, 5, 6 + a, 5 + b2, G1, 2); });
  st20('honuQuieta', (w, h) => { EB(3, 3, 14, h - 4, '#3f7a5a'); for (const [x, y] of [[6, 5], [10, 4], [13, 6], [8, 8], [12, 9]]) R(x, y, 2, 2, '#5aa87a'); EB(15, 6, 6, 5, '#8ab87a'); P(19, 7, IR); EB(0, h - 4, 5, 3, '#8ab87a'); EB(10, h - 3, 5, 3, '#8ab87a'); R(3, 3, 14, 1, '#6aba8a'); });
  hz('pezVolador', { f: () => [0, 1].map(k => S(14, 8, () => { EB(2, 2, 10, 5, '#59b8ff'); PG([[0, 4], [3, 2], [3, 6]], '#3f8ad0'); P(10, 3, IR); PG([[5, 3], [8, k ? -1 : 1], [9, 3]], '#d8f2ff'); PG([[5, 5], [8, k ? 8 : 7], [9, 5]], '#d8f2ff'); R(4, 5, 6, 1, '#d8f2ff'); })), b: 'fl', v: 70, y: [7, 9], amp: 1, k: 'flee', s: 1, fps: 10 });
  Object.assign(ROOF_PROPS, {
    totemTiki: torre2((w, h) => { // tiki de dos caras
      const a = '#8a5a3c', b2 = '#6a4028', l = '#b07a4a'; R(2, h - 22, 38, 22, a); R(2, h - 22, 3, 22, l); R(36, h - 22, 4, 22, b2); for (const x of [9, 25]) { R(x, h - 17, 8, 4, '#f4e8c8'); R(x + 3, h - 16, 2, 2, IR); } R(12, h - 9, 18, 5, IR); for (let x = 13; x < 30; x += 3) R(x, h - 9, 2, 5, '#f4e8c8'); R(19, h - 14, 4, 5, b2);
      R(8, h - 46, 26, 22, l); R(31, h - 46, 3, 22, b2); for (const x of [12, 24]) { EB(x, h - 41, 7, 6, '#f4e8c8'); EB(x + 2, h - 39, 3, 3, IR); } R(14, h - 32, 14, 4, IR); R(15, h - 31, 12, 1, '#e8455a'); R(19, h - 37, 4, 5, a); tabla(h, '#c8a050', b2); for (let x = 7; x < 35; x += 4) R(x, h - 50, 2, 3, G1); }),
    cartelAloha: cartel((w, h) => { R(1, 1, 56, 18, '#b07a4a'); for (let x = 2; x < 56; x += 7) R(x, 1, 1, 18, '#8a5a3c'); txt('ALOHA', 29, 5, '#fff8e0', 2, .5); for (const [x, c2] of [[4, '#ff8fab'], [50, '#ffd23a']]) { EB(x, 2, 5, 5, c2); P(x + 2, 4, '#fff'); } })
  });
  roofCity(38, { p: .6, secs: 26, st: 'ola', entry: 'pasillo', say: 'LA OLA ↓', h0: 6, back: '#1f8ad0', lit: ['#ffffff'] }, {
    open: 1, loft: 'gaviotaTecho', pHigh: .34, pDeco: .7, pas: pasGen('NALU', '#8ae8d0', '#fff0a0', '#f08a2a'),
    hs: { flat: 1, min: 5, max: 8, steps: [0, 1, -1, 2, -2], noGapRope: 1, len: (n, sp) => rand() < .55 ? { len: max(90, sp * 1.25) + rand() * 26, tag: 't' } : null },
    hz: { chimenea: 'ananaHz', aireTecho: 'honuQuieta', vapor: 'ananaHz', cablePelado: 'limbo', paloma: 'gaviotaPie', rata: 'cangrejo', gatoCallejero: 'perroAzotea', basquet: 'coco', halconTecho: 'gaviotaTecho', vencejo: 'pezVolador', dronTecho: 'frisbee' },
    pr: { caseta: 'kioscoPlaya', tanque: 'totemTiki', cartel: 'cartelAloha', palomar: 'muelle', toldo: 'sombrillon', andamio: 'tiki', salida: 'salidaPlaya' },
    statics: ['chim', 'aire', 'cable', 'cajas'], high: ['toldo', 'tanque', 'tanque', 'palomar', 'cartel', 'andamio', 'soga'], cajas: ['anfora', 'caja', 'cono'], deco: ['tablasSurf', 'palmerita', 'toalla', 'baldecito'],
    hh: seg => seg.rb.tag === 't' ? 6 : max(190, H - GY + 70) + seg.h,
    canvas(c) { const { w, hh, rb, rng } = c;
      if (rb.tag === 't') { const [a, b2] = [['#ff6a9a', '#ffffff'], ['#ffe94d', '#3fb0e0'], ['#8ae8d0', '#e8455a'], ['#f08a2a', '#ffffff']][rb.seed % 4]; PG([[0, 2], [5, 0], [w - 12, 0], [w, 2], [w - 12, 5], [5, 5]], a); R(4, 2, w - 14, 1, b2); for (const x of [rd(w * .3), rd(w * .6)]) R(x, 0, 4, 5, b2); R(3, 0, w - 14, 1, ed()); R(4, 5, w - 16, 1, dk(a, .3)); return; } // una tabla de surf
      R(0, 0, w, hh, '#3a3442'); for (let i = 0; i < w / 3; i++) { const x = rng.i(0, w - 8), y = rng.i(4, 100); R(x, y, rng.i(3, 9), rng.i(1, 3), rng.chance(.5) ? '#2b2440' : '#565070'); } for (let x = rng.i(6, 30); x < w - 14; x += rng.i(30, 70)) { EB(x, 4, 10, 4, '#59b8ff'); R(x + 2, 5, 4, 1, '#d8f2ff'); } for (let x = 2; x < w - 4; x += rng.i(4, 12)) R(x, 2, rng.i(2, 6), 2, rng.chance(.5) ? G1 : G2); R(0, 0, w, 2, ed()); PG([[0, 0], [6, 0], [0, 14]], '#2b2440'); PG([[w, 0], [w - 6, 0], [w, 14]], '#2b2440'); }, // islote de lava con pozas
    under(camX, cy) { agua(GY - 1 + cy, '#1f8ad0', '#7fd0f0', '#ffffff', camX); },
    over(camX, cy) { const t = elapsed, b = rd(sin(t * 3) * 2), y0 = GY - 62 + cy + b; // la ola, que viene pisando los talones
      PG([[0, H], [0, y0 + 8], [8, y0], [24, y0 + 2], [36, y0 + 12], [38, y0 + 22], [32, y0 + 26], [26, y0 + 16], [16, y0 + 13], [13, y0 + 30], [18, y0 + 52], [30, GY - 2 + cy], [44, GY + 6 + cy], [44, H]], '#1f8ad0'); PG([[0, H], [0, y0 + 22], [8, y0 + 14], [10, y0 + 34], [16, y0 + 56], [28, GY + 2 + cy], [34, H]], '#3fa8e8');
      for (const [x, y, ww] of [[4, y0 - 2, 22], [22, y0 + 3, 14], [30, y0 + 14, 9], [28, y0 + 23, 7]]) EB(x, y, ww, 6, '#ffffff'); for (let i = 0; i < 6; i++) P(34 + ((i * 7 + fl(t * 12)) % 12), y0 + 8 + i * 4, '#ffffff'); },
    back: { draw(c, lits, rng) { R(0, 18, 384, 72, c); R(0, 18, 384, 5, '#7fd8f8'); R(0, 23, 384, 8, '#4ab8ec'); for (let i = 0; i < 44; i++) { const y = 21 + rng.i(0, 64); R(rng.i(0, 378), y, 4 + rng.i(0, 8), 1, y < 34 ? '#d8f8ff' : '#6fc8f4'); }
      PG([[20, 18], [44, 2], [70, 0], [92, 8], [128, 18]], '#3f8a5a'); PG([[44, 2], [70, 0], [92, 8], [80, 10], [60, 6]], '#8a7a5e'); for (const q of [140, 152]) { EB(131,15,32,4,'#488250');R(q, 6, 1, 12, '#6a4a30'); for (const [a, b2] of [[-5, 1], [5, 1], [-4, -3], [4, -3]]) L(q, 6, q + a, 6 + b2, '#2f6a3a', 2); }
      for (const x of [230, 330]) { R(x - 8, 17, 18, 2, '#b07a4a'); PG([[x, 17], [x, 3], [x + 9, 17]], '#fff8e0'); R(x - 10, 20, 22, 1, '#8a5a3c'); } } }
  });

  /* ---------- Los Ángeles: el cartel del cerro. Por arriba de letras gigantes, con la ciudad abajo ---------- */
  const LET = { M: ['X...X', 'XX.XX', 'X.X.X', 'X...X', 'X...X'], I: ['XXXXX', '..X..', '..X..', '..X..', 'XXXXX'], C: ['.XXXX', 'X....', 'X....', 'X....', '.XXXX'], H: ['X...X', 'X...X', 'XXXXX', 'X...X', 'X...X'], W: ['X...X', 'X...X', 'X.X.X', 'XX.XX', 'X...X'], O: ['.XXX.', 'X...X', 'X...X', 'X...X', '.XXX.'], D: ['XXXX.', 'X...X', 'X...X', 'X...X', 'XXXX.'] };
  const SEQ = ['M', 'I', 'C', 'H', 'I', 0, 'W', 'O', 'O', 'D', 0];
  st13('focoCine', (w, h) => { L(6, 8, 2, h, '#5a546e'); L(6, 8, 10, h, '#5a546e'); R(6, 7, 1, h - 7, '#5a546e'); PG([[2, 2], [10, 0], [12, 6], [4, 8]], '#3a3442'); PG([[10, 0], [12, 6], [13, 5], [11, 0]], '#ffe9a8'); R(4, 3, 5, 1, '#8a8e9c'); });
  st20('sillaDirector', (w, h) => { R(3, 5, 14, 2, '#e03a3a'); R(3, 0, 14, 3, '#e03a3a'); R(5, 1, 10, 1, '#ffffff'); L(3, h, 16, 5, '#3a3442'); L(16, h, 3, 5, '#3a3442'); R(2, 0, 1, 7, '#3a3442'); R(17, 0, 1, 7, '#3a3442'); R(1, 4, 3, 1, '#3a3442'); R(16, 4, 3, 1, '#3a3442'); });
  Object.assign(ROOF_PROPS, {
    torreRadio: torre2((w, h) => { // antena de radio
      for (const [x0, x1] of [[10, 17], [32, 25]]) L(x0, h, x1, h - 47, '#c8282a', 2); for (let y = h - 6, k = 0; y > h - 46; y -= 8, k++) { const a = 10 + (h - y) * .15, b2 = 32 - (h - y) * .15; R(rd(a), y, rd(b2 - a), 1, k % 2 ? '#ffffff' : '#c8282a'); L(rd(a), y, rd(b2 - 1.2), y - 8, '#8a8e9c'); }
      tabla(h, '#8a8e9c', '#5a5e70'); EB(2, h - 34, 9, 9, '#e4e8f0'); EB(4, h - 32, 5, 5, '#8a8e9c'); R(20, 0, 2, 6, '#c8282a'); EB(19, 0, 4, 3, '#ff5a5a'); }),
    casetaLA: hut('#f4f6ff', '#c9c4d6', '#ffffff', '#8a8e9c', '#5a5e70', '#3f6fd0', '#2f4fa0'),
    cartelCine: cartel((w, h) => { R(1, 1, 56, 18, '#1a1030'); for (let x = 3; x < 56; x += 5) { P(x, 2, '#ffe94d'); P(x, 17, '#ffe94d'); } R(4, 7, 13, 9, '#3a3442'); for (let x = 4; x < 17; x += 4) PG([[x, 7], [x + 2, 4], [x + 4, 4], [x + 2, 7]], '#ffffff'); R(4, 4, 13, 1, '#3a3442'); txt('CINE', 21, 4, '#fff'); txt('MIAU', 21, 11, '#ff5ab4'); }),
    salidaLA: () => salida({ wall: '#f4f6ff', line: '#c9c4d6', cap: '#8a8e9c', capS: '#5a5e70', frame: '#ffffff', door: '#3f6fd0', plain: 1 })
  });
  roofCity(39, { p: .6, secs: 26, st: 'letras', entry: 'pasillo', say: 'EL CARTEL ↓', h0: 50, back: '#6a5a3a', lit: ['#ffe9a8', '#ffb060', '#ff9ad0'] }, {
    noFar: 1, pHigh: .3, pDeco: .5, pas: pasGen('THE SIGN', '#b89868', '#f4f6ff', '#ff5ab4'),
    hs: { flat: 1, min: 46, max: 54, steps: [0, 0, 4, -4], noGapRope: 1, len: (n, sp) => { const q = SEQ[(n - 1) % SEQ.length]; return q ? { len: max(60, sp * .85) + 6, tag: q } : null; } },
    hz: { chimenea: 'focoCine', aireTecho: 'sillaDirector', vapor: 'focoCine' },
    pr: { caseta: 'casetaLA', tanque: 'torreRadio', cartel: 'cartelCine', salida: 'salidaLA' },
    statics: ['chim', 'aire', 'cable', 'cajas'], cajas: ['claqueta', 'cono', 'caja'], deco: ['palmerita', 'antena', 'huerta'],
    hh: seg => seg.rb.tag ? seg.h + 12 : max(190, H - GY + 70) + seg.h,
    canvas(c) { const { w, hh, rb, rng } = c;
      if (rb.tag) { const gl = LET[rb.tag], cw = (w - 10) / 5, lw = '#f4f6ff', ls = '#c9c4d6'; // una letra gigante de chapa blanca, con su pasarela arriba
        for (const x of [6, rd(w / 2), w - 8]) { R(x, 6, 2, hh - 6, '#5a546e'); L(x, hh, x + 8, hh - 14, '#5a546e'); }
        for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) if (gl[j][i] === 'X') { const x = rd(5 + i * cw), y = 7 + j * 8, ww = rd(5 + (i + 1) * cw) - x; R(x, y, ww, 8, lw); for (let q = x + 2; q < x + ww; q += 4) R(q, y, 1, 8, ls); if (j === 4 || gl[j + 1][i] !== 'X') R(x, y + 7, ww, 1, '#8a8e9c'); if (i === 4 || gl[j][i + 1] !== 'X') R(x + ww - 1, y, 1, 8, '#8a8e9c'); }
        R(0, 0, w, 3, '#8a8e9c'); R(0, 0, w, 1, ed()); R(0, 3, w, 1, '#5a5e70'); for (let x = 2; x < w - 2; x += 7) R(x, 4, 1, 3, '#5a5e70'); return; }
      R(0, 0, w, hh, '#b89868'); for (let i = 0; i < w / 4; i++) { const x = rng.i(0, w - 10), y = rng.i(8, 120); R(x, y, rng.i(4, 12), 1, rng.chance(.5) ? '#a08454' : '#d0b080'); } for (let x = rng.i(2, 10); x < w - 6; x += rng.i(5, 14)) { R(x, 0, 1, 3 + rng.i(0, 2), '#c8b050'); R(x + 2, 1, 1, 3, '#a89040'); } for (let x = rng.i(20, 50); x < w - 20; x += rng.i(50, 110)) EB(x, 5, 14, 7, '#6a7a4a'); R(0, 0, w, 2, ed()); R(0, 4, 3, hh, '#d0b080'); R(w - 4, 4, 4, hh, '#8a6e44'); }, // la cresta del cerro
    under(camX, cy) { const y0 = GY + 8 + cy, o = ((fl(camX * .9) % 34) + 34) % 34; if (y0 >= H) return; R(0, y0, W, H - y0, '#8a7448'); R(0, y0, W, 1, '#a89058'); for (let x = -o; x < W; x += 34) { EB(x + 4, y0 + 3, 12, 6, '#5a6a3a'); EB(x + 20, y0 + 10, 10, 5, '#6a7a4a'); R(x + 14, y0 + 2, 1, 3, '#c8b050'); } }, // la ladera
    back: { cvH: 200, cvW: 768, par: .35, draw(c, lits, rng) { const b = 120; // la ciudad allá abajo: una grilla de luces hasta el horizonte, torres del centro y palmeras
      for(let x=0;x<768;x+=3){
        const h=rd(16+9*sin(x*PI/128)+5*sin(x*PI/48));
        R(x,81-h,3,h,'#684267');R(x,83-rd(h*.65),3,h,'#473056');
      }
      for(let x=0;x<768;x+=12){
        const h=rng.i(8,30)+(x%192<60?14:0);
        R(x,80-h,11,h,'#35254f');R(x+2,78-h,6,2,'#46305b');
        for(let y=83-h;y<78;y+=4)for(let j=2;j<10;j+=3)if(rng.chance(.42))R(x+j,y,2,1,rng.pick(lits));
      }
      R(0, b - 40, 768, 120, '#2a2040'); for (let y = b - 38, k = 0; y < 200; y += 3 + (k >> 2), k++) for (let x = (k % 2) * 3; x < 768; x += 5 + (k >> 2)) if (rng.chance(.5)) P(x + rng.i(0, 2), y, rng.pick(lits));
      for (let x = 0; x < 768; x += 64) for (let y = b - 36; y < 200; y += 2) P(rd(x + (y - b) * .5), y, '#ffb060'); for (let x = 330; x < 430; x += 9 + rng.i(0, 4)) { const hh2 = 14 + rng.i(0, 30); R(x, b - 40 - hh2, 7, hh2, '#3a2a5a'); for (let y = b - 38 - hh2; y < b - 42; y += 3) if (rng.chance(.6)) P(x + rng.i(1, 5), y, lits[0]); }
      for (let x = 20; x < 768; x += 46 + rng.i(0, 30)) { const y = 92 + rng.i(0, 14); R(x, y - 26, 1, 26, '#1a1030'); for (const [a, b2] of [[-5, 1], [5, 1], [-4, -3], [4, -3], [0, -4]]) L(x, y - 26, x + a, y - 26 + b2, '#1a1030', 2); }
      PG([[0, 200], [0, 164], [120, 150], [260, 176], [420, 158], [600, 180], [768, 164], [768, 200]], c); } }
  });
}
