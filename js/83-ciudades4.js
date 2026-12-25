'use strict';
/* ============ Mejoras por ciudad, cuarta tanda (las de relieve): Santorini, Lisboa, Ciudad del Cabo, Río, San Francisco, Bergen, Santiago y Cuzco ============ */
{
  const IK = '#2b2440', { st1, fuegos, cruza } = MU;
  const cabina = (x0, y0, x1, y1, v, c, n = 3) => { L(x0, y0, x1, y1, '#2b244090'); for (let i = 0; i < n; i++) { const u = ((t * v / (x1 - x0)) + i / n) % 1, px = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u; L(px, y, px, y + 5, IK); R(px - 6, y + 5, 13, 9, c); R(px - 6, y + 5, 13, 2, lt(c, .4)); R(px - 4, y + 8, 4, 3, '#bfe6ff'); R(px + 1, y + 8, 4, 3, '#bfe6ff'); } };

  /* ---- Santorini ---- */
  MU.vivo[4] = (x, by) => { for (let i = 0; i < 3; i++) { const px = x + 40 + i * 150 + sin(t * .25 + i) * 14, y = by - 20; PG([[px, y - 24], [px, y - 4], [px + 14, y - 4]], '#fff'); PG([[px - 2, y - 19], [px - 2, y - 4], [px - 10, y - 4]], '#dff4ff'); R(px - 10, y - 3, 25, 3, '#3f7ad0'); } for (let i = 0; i < 7; i++) { const u = cruza(11 + i, 20, i * 43), y = by - 116 - (i * 11) % 30 + sin(t * 2 + i) * 4, k = fl(t * 5 + i) % 2 * 2; L(u - 4, y - k, u, y, '#fff'); L(u, y, u + 4, y - k, '#fff'); } }; // veleros y gaviotas
  MU.gente('novia', { dress: '#ffffff', top: '#ffffff', hair: '#8a5a3c', longHair: 1, skin: SKINS[4] }, k => { PG([[5, 14], [0, 27], [17, 27], [11, 14]], '#fff'); EB(3, 4, 6, 14, '#ffffffc0'); EB(11, 14 - k, 6, 5, '#ff8fab'); P(13, 14 - k, '#fff'); P(15, 16 - k, '#e8455a'); R(13, 18 - k, 1, 3, '#5aa85a'); });
  MU.salta('gatoIsla', { c: '#ff9a3a', c2: '#fff4e4', belly: 1, tail: 'up', ear: 'up', head: 6, extra: (bx, by, hx, hy) => { R(hx - 1, hy + 5, 4, 1, '#3f8ad0'); P(hx, hy + 6, '#fff'); P(hx + 5, hy + 2, '#5ad0ff'); } });
  st1('ensalada', 17, 11, () => { EB(0, 3, 17, 8, '#5a8ae0'); R(0, 6, 17, 1, '#fff'); for (const [x, c] of [[2, '#e8453a'], [6, '#8fd04a'], [10, '#e8453a']]) EB(x, 1, 5, 4, c); R(6, 0, 6, 3, '#fff'); P(4, 1, IK); P(12, 1, IK); }, { k: 'launch', coins: 1 });
  MU.calle(4, { low: ['novia', 'ensalada'], move: ['gatoIsla'] });

  /* ---- Lisboa ---- */
  MU.vivo[7] = (x, by, n) => { // autos sobre el puente 25 de Abril y, de noche, sus luces y el castillo iluminado
    const w = W + 260, B = puenteLisboa(w, by), l = B.x1 - B.x0;
    for (let i = 0; i < 5; i++) R(x + B.x0 + (i % 2 ? (t * 11 + i * 61) % l : l - (t * 9 + i * 61) % l), B.dy - 2, 4, 2, ['#f0d890', '#f4f0ec', '#9cc8dc', '#e8a8b0', '#c8ccd8'][i]);
    if (n > .3) { const o = g.globalAlpha; g.globalAlpha = o * n; for (let q = B.x0 + 4; q < B.x1; q += 12) P(x + q, B.cable(q), '#ffe9b0'); for (const q of B.torres) R(x + q, B.top - 3, 1, 2, fl(t * 1.5) % 2 ? '#ff6a5a' : '#a83a3a'); const c = x + rd(w * .2), y = by - CIMA_LISBOA; for (const [d, q] of [[-19, 7], [-7, 10], [5, 13], [16, 8]]) R(c + d, y - q, 1, 3, '#ffdc90'); g.globalAlpha = o * n * .22; R(c - 19, y - 6, 38, 9, '#ffc860'); g.globalAlpha = o; }
  };
  // Elevador de Santa Justa: torre de hierro con arcos en punta, cabina de madera y la pasarela de arriba. Se trepa por los balcones
  TH[7].plaza.push({ k: 'custom', uni: 1, p: 2, w: 48, h: 104, pl: [[1, 35, 30], [1, 48, 62], [0, 36, 92]], d(w, ch) {
    const m = '#7d8494', l = '#aeb6c4', d = '#565c6e', hueco = '#2c3148', ink = '#1d1830';
    R(3, ch - 92, 30, 92, ink); R(4, ch - 91, 28, 91, m); R(4, ch - 91, 2, 91, l); R(30, ch - 91, 2, 91, d);
    for (const y0 of [0, 32, 64]) { // tres cuerpos iguales
      const alt = y0 ? 25 : 26; for (const x of [7, 22]) { R(x, ch - y0 - alt + 4, 7, alt - 5, hueco); PG([[x, ch - y0 - alt + 5], [x + 3.5, ch - y0 - alt - 1], [x + 7, ch - y0 - alt + 5]], hueco); for (let j = 0; j < 14; j += 7) { L(x, ch - y0 - 3 - j, x + 6, ch - y0 - 9 - j, l); L(x + 6, ch - y0 - 3 - j, x, ch - y0 - 9 - j, m); } }
      R(15, ch - y0 - alt + 1, 6, alt - 2, ink); R(16, ch - y0 - alt + 1, 1, alt - 2, d); R(19, ch - y0 - alt + 1, 1, alt - 2, d); // guía de la cabina
    }
    R(13, ch - 54, 10, 17, ink); R(14, ch - 53, 8, 15, '#a8683a'); R(14, ch - 53, 8, 1, '#d89a5a'); R(15, ch - 50, 6, 6, '#ffe6a0'); R(18, ch - 50, 1, 6, '#a8683a'); R(14, ch - 42, 8, 1, '#7a4626'); // cabina
    R(14, ch - 13, 8, 13, ink); R(15, ch - 12, 6, 12, '#7a4626'); R(18, ch - 12, 1, 12, ink); P(17, ch - 6, GOLD); P(19, ch - 6, GOLD); // puerta
    for (const [y, x0, x1] of [[30, 1, 35], [62, 1, 48], [92, 0, 36]]) { R(x0, ch - y, x1 - x0, 5, ink); R(x0 + 1, ch - y + 1, x1 - x0 - 2, 2, l); for (let x = x0 + 2; x < x1 - 2; x += 4) { R(x, ch - y + 3, 2, 1, m); P(x, ch - y + 5, ink); } } // balcones con puntilla de hierro
    for (let q = 0; q < 12; q++) R(33, ch - 57 + q, 13 - q, 1, q % 3 ? m : ink); // ménsula de la pasarela
    for (const x of [5, 30]) { R(x, ch - 102, 1, 10, ink); EB(x - 1, ch - 104, 3, 4, '#ffe6a0'); } R(17, ch - 104, 1, 12, ink); R(18, ch - 104, 3, 5, '#3f8a5a'); R(21, ch - 104, 5, 5, '#d8303a');
  } });
  MU.gente('fadista', { dress: '#2b2440', top: '#2b2440', hair: IK, longHair: 1, skin: SKINS[0] }, () => { PG([[4, 11], [1, 22], [15, 22], [12, 11]], '#8a2a4a'); for (let i = 2; i < 15; i += 2) R(i, 22, 1, 2, '#c85a7a'); P(8, 13, GOLD); P(6, 6, '#e8453a'); P(5, 7, '#e8453a'); });
  MU.salta('gatoSardina', { c: '#8a8aa8', c2: '#5a5a78', stripes: 1, tail: 'up', ear: 'up', head: 6, extra: (bx, by, hx, hy) => { EB(hx + 5, hy + 3, 8, 3, '#9ad0e8'); P(hx + 11, hy + 4, IK); PG([[hx + 5, hy + 4], [hx + 2, hy + 2], [hx + 2, hy + 6]], '#6aa8c8'); } });
  st1('sardinas', 17, 11, () => { R(0, 4, 17, 7, '#c8303a'); R(0, 4, 17, 1, '#ff8a7a'); R(3, 7, 11, 3, '#ffd23a'); for (let i = 0; i < 3; i++) { EB(1 + i * 5, 0, 6, 5, '#9ab8d0'); P(4 + i * 5, 1, IK); } }, { k: 'launch' });
  MU.calle(7, { low: ['fadista', 'sardinas'], move: ['gatoSardina'] });

  /* ---- Ciudad del Cabo ---- */
  MU.vivo[10] = (x, by) => { const u = cruza(6, 50, 40), y = by - 112 + sin(t * .7) * 4; MU.parapente(u, y, '#ffd23a', fl(t * 1.5) % 2); }; // parapente
  { // La Montaña de la Mesa, como se la ve desde la bahía: Pico del Diablo a la izquierda, la meseta con su «mantel» de nubes y Cabeza de León a la derecha
    const PER = 540, MESA = [136, 322]; // ancho del dibujo y extremos de la meseta
    const mesa = () => cache('tableMountain', () => draw(PER, 122, (w, h) => {
      const n = x => sin(x * .9) * .8 + sin(x * .37 + 2) * 1.3, pico = (x, c, r, top, e) => top * max(0, 1 - (abs(x - c) / r) ** e);
      const alto = x => {
        let v = 0; if (x >= MESA[0] && x <= MESA[1]) v = 92 + sin(x * .06) * .8 - (abs(x - 226) < 3 ? 5 : 0); else if (x < MESA[0]) v = max(0, 92 - (MESA[0] - x) * 1.6); else v = max(0, 92 - (x - MESA[1]) * 2);
        return max(v, pico(x, 74, 80, 86, .82) + n(x) * .7, pico(x, 398, 50, 74, .9) + n(x) * .5, pico(x, 450, 66, 32, 1.5), 9 + 3 * sin(x / w * PI * 4));
      };
      for (let x = 0; x < w; x++) { // arriba, paredes de roca con grietas verticales; abajo, laderas verdes
        const v = alto(x), y0 = h - rd(v), enMesa = x >= MESA[0] - 22 && x <= MESA[1] + 16, roca = enMesa ? .5 : x < 140 ? .42 : x > 372 && x < 424 ? .3 : 0, yc = y0 + v * roca + sin(x * .31) * 4 + sin(x * .11) * 5, g1 = fl(x + sin(x * .2) * 2) % 11, sombra = x % 47 < 13;
        for (let y = y0; y < h; y++) {
          if (y < yc && v > 45) { const k = y - y0, veta = (k === 9 || k === 22) && (x * 5 + k) % 13 < 8; P(x, y, y === y0 ? '#d8d0cc' : veta ? '#857f8a' : g1 < 2 ? '#77727f' : sombra ? '#8d8791' : g1 < 7 ? '#b0a7a6' : '#a1999b'); }
          else { const u = (y - yc) / 60, q = (x * 7 + y * 3) % 17; P(x, y, y === y0 ? '#9cc48c' : q === 0 ? '#4c8468' : g1 < 3 ? '#588f6e' : u > .7 ? '#7aa988' : '#669c76'); }
        }
      }
      R(MESA[1] - 12, h - 97, 9, 5, '#e8e0d4'); R(MESA[1] - 12, h - 98, 9, 1, '#c8503a'); R(362, h - 36, 9, 5, '#e8e0d4'); R(362, h - 37, 9, 1, '#c8503a'); // estaciones del teleférico
    }));
    const nube = r => cache('mantel' + r, () => draw(r * 2 + 8, r + 5, (w, h) => { EB(0, 3, w, r, '#ffffffd8'); EB(4, 0, w * .6, r, '#ffffff'); EB(6, r - 1, w * .7, 4, '#dbe6ec90'); }));
    const cable = (x0, y) => { // el teleférico sube de la estación de abajo hasta el borde de la meseta
      const ax = x0 + 366, ay = y + 122 - 36, bx = x0 + MESA[1] - 5, by = y + 122 - 97; L(ax, ay, bx, by, '#4a4458');
      for (const s of [0, 1]) { const u = (1 - cos(t * .22 + s * PI)) / 2, cx = rd(lerp(ax, bx, u)), cyy = rd(lerp(ay, by, u)); R(cx, cyy, 1, 3, '#2f2a48'); R(cx - 4, cyy + 3, 9, 7, '#2f2a48'); R(cx - 3, cyy + 4, 7, 5, '#e8453a'); R(cx - 3, cyy + 5, 7, 2, '#d8f0f8'); }
    };
    const sk0 = skyline280, dl0 = districtLine, mt0 = mountainTransit;
    TH[10].far = (w, h) => FAR.sea(w, h - 6, 14, '#3f8a9a', '#a8dcd8');
    mountainTransit = cy => { if (z !== 10) mt0(cy); }; // el cable ya no cruza la ciudad
    districtLine = (cy, open) => dl0(z === 10 ? cy + 84 : cy, open); // casas del fondo más bajas
    skyline280 = function (cy, open) {
      if (z !== 10) return sk0(cy, open); if (open) return; const s = mesa(), y = GY - 116 + rd(cy * .27), off = fl(viewX() * .07 + 60) % PER;
      for (let x = -off; x < W; x += PER) {
        g.drawImage(s, x, y); cable(x, y); if (!richArt()) continue;
        for (let i = 0; i < 15; i++) { // el «mantel»: la nube resbala por la cima y se deshace al caer
          const u = (t * .035 + i / 15) % 1, r = 7 + (i * 5) % 5, px = x + MESA[0] - 6 + u * (MESA[1] - MESA[0] - 34), cae = max(0, sin(u * 9 + i * 1.9)) * 9; g.globalAlpha = min(1, sin(u * PI) * 2.6) * (1 - cae / 24); g.drawImage(nube(r), rd(px), rd(y + 24 - r * .6 + cae));
        }
        g.globalAlpha = 1;
      }
      if (richArt()) MU.vivo[10](0, GY + 4 + rd(cy * .2));
    };
  }
  hz('avestruz', { f: () => bird('avz', { L: 13, H: 9, leg: 9, neck: 8, beak: 3, c: '#3a3348', wing: '#2b2440', neckC: '#ffb0a8', headC: '#ffb0a8', beakC: '#e8a060', legC: '#ffb0a8', tailC: '#fff' }).walk, b: 'wk', v: 40, k: 0, s: 0, hb: [12, 20], fps: 9 });
  MU.gente('vuvuzela', { top: '#ffd23a', top2: '#3fae6a', bot: '#3fae6a', hair: IK, skin: SKINS[3] }, k => { L(12, 10, 19, 5 - k, '#e8455a', 2); R(18, 3 - k, 3, 5, '#e8455a'); if (k) { P(22, 2, '#fff'); P(23, 5, '#fff'); } });
  MU.corre('damanRoca', { L: 9, H: 6, leg: 1, head: 5, c: '#9a7450', c2: '#c8a478', belly: 1, tail: 'none', ear: 'round', earC: '#7a5838' }, { v: 34 });
  MU.calle(10, { low: ['vuvuzela'], move: ['avestruz', 'damanRoca'] });

  /* ---- Río ---- */
  MU.vivo[14] = (x, by, n) => { cabina(x + 60, by - 60, x + 250, by - 124, 12, '#e8453a', 2); if (n > .3) fuegos([[110, 130, '#ffd23a'], [330, 140, '#5affb0'], [430, 122, '#5ad0ff']], by, x); for (let i = 0; i < 5; i++) { const u = cruza(17 + i * 2, 20, i * 61, -1), y = by - 104 - i * 8 + sin(t * 3 + i) * 3, k = fl(t * 7 + i) % 2 * 3; EB(u - 3, y, 7, 3, ['#e8453a', '#3f8ad0'][i % 2]); L(u, y, u + 2, y - 4 + k * 2, '#ffd23a', 2); } }; // teleférico y guacamayos
  MU.gente('sambista', { dress: '#3fae6a', top: '#ffd23a', hair: IK, hat: ['feather', '#ff5a9a'], skin: SKINS[3] }, k => { for (let i = -3; i <= 3; i++) L(8, 4, 8 + i * 3, -4 + abs(i) + k, i % 2 ? '#ff5a9a' : '#ffd23a', 2); for (let i = 0; i < 5; i++) EB(1 + i * 3 + k, 20, 4, 6, i % 2 ? '#3fae6a' : '#ffd23a'); L(4, 13, -1, 9 + k * 3, SKINS[3], 2); L(12, 13, 17, 12 - k * 3, SKINS[3], 2); });
  MU.salta('titi', { L: 7, H: 5, leg: 3, neck: 1, head: 5, c: '#8a7058', c2: '#e8d8b8', belly: 1, tail: 'long', ear: 'none', extra: (bx, by, hx, hy) => { EB(hx - 2, hy, 4, 5, '#fff'); EB(hx + 2, hy + 1, 5, 4, '#ffd8b8'); P(hx + 4, hy + 2, IK); L(bx, by + 2, bx - 5, by - 3, '#5a4636'); } });
  st1('acai', 14, 14, () => { EB(0, 4, 14, 10, '#8a5a3c'); EB(1, 3, 12, 5, '#5a2a7a'); for (const [x, y, c] of [[2, 2, '#ffd23a'], [6, 1, '#ffd23a'], [9, 2, '#e8453a']]) EB(x, y, 4, 3, c); L(11, 4, 13, 0, '#c9c4d6'); }, { coins: 1 });
  MU.calle(14, { low: ['sambista', 'acai'], move: ['titi'] });

  /* ---- San Francisco ---- */
  MU.vivo[16] = (x, by) => { for (let k = 0; k < 4; k++) { const u = (t * (3 + k) + k * 90) % (W + 260); g.globalAlpha = .3; EB(u - 200, by - 70 + k * 11, 190, 16, '#f4f6ff'); EB(u - 150, by - 78 + k * 11, 100, 16, '#f4f6ff'); } g.globalAlpha = 1; for (let i = 0; i < 4; i++) { const p = cruza(10, 30, i * 9 + 40, -1), y = by - 124 + i * 4 + sin(t + i) * 2; EB(p, y, 10, 4, '#7a5a48'); L(p + 4, y, p + 7, y - 6 + (fl(t * 3 + i) % 2) * 8, '#5a4238', 2); L(p, y + 1, p - 5, y + 2, '#e8b060'); } }; // niebla y pelícanos
  MU.gente('hippie', { top: '#ff8a3a', top2: '#b84ad0', bot: '#5a8ae0', hair: '#a8702a', longHair: 1, skin: SKINS[0] }, k => { R(4, 7, 8, 1, '#3fae8a'); P(6, 7, '#ffd23a'); R(8, 9, 5, 2, '#b84ad0'); L(3, 13, 0, 8 - k, SKINS[0], 2); P(-1, 6 - k, SKINS[0]); P(1, 6 - k, SKINS[0]); EB(6, 15, 4, 4, '#fff'); P(7, 16, '#e8455a'); });
  hz('pelotaLobo', { f: () => mkBall({ r: 7, c: '#ff5a7a', k: 'beach' }), b: 'rl', v: 24, bh: 24, k: 'launch', s: 1 });
  st1('clamChowder', 16, 13, () => { EB(0, 4, 16, 9, '#c8803a'); EB(1, 3, 14, 5, '#e8b060'); EB(3, 3, 10, 4, '#fff8e8'); P(6, 4, '#5aa85a'); P(9, 5, '#e8a050'); L(11, 3, 14, 0, '#c9c4d6'); }, { coins: 1 });
  MU.salta('mapacheSF', { c: '#8a8aa0', c2: '#5a5a72', stripes: 1, tail: 'bush', tailC: '#5a5a72', ear: 'round', snout: 1, extra: (bx, by, hx, hy) => { R(hx + 2, hy + 1, 5, 2, IK); P(hx + 4, hy + 1, '#fff'); R(hx - 1, hy + 5, 4, 1, '#ff8a3a'); } });
  MU.calle(16, { low: ['hippie', 'clamChowder'], move: ['pelotaLobo', 'mapacheSF'] });

  /* ---- Bergen ---- */
  MU.vivo[22] = (x, by) => { for (let k = 0; k < 3; k++) for (let i = 0; i < 44; i++) { g.globalAlpha = .1 + .12 * abs(sin(i * .3 + t * .6 + k)); R(x + i * 13, by - 124 - k * 12 + sin(i * .35 + t * .4 + k) * 8, 13, 16, ['#5affb0', '#5ad0ff', '#b06aff'][k]); } g.globalAlpha = 1; const px = cruza(5, 60, 10), y = by - 20; PG([[px - 24, y - 6], [px + 24, y - 6], [px + 17, y], [px - 17, y]], '#8a5a3c'); TL([[px + 22, y - 6], [px + 28, y - 15], [px + 25, y - 18]], '#8a5a3c', 2); R(px, y - 30, 1, 24, '#5a3a28'); for (let i = 0; i < 5; i++) R(px - 12 + i * 5, y - 28, 5, 15, i % 2 ? '#fff4d8' : '#c8303a'); for (let i = 0; i < 5; i++) EB(px - 17 + i * 7, y - 8, 5, 5, i % 2 ? '#ffd23a' : '#3f66c4'); }; // auroras y un barco vikingo
  MU.gente('vikingo', { top: '#8a5a3c', bot: '#5a4a52', hair: '#e8903a', beard: '#e8903a', hat: ['helmet', '#c9c4d6'], skin: SKINS[4] }, k => { PG([[4, 6], [1, 0], [6, 4]], '#fff4d8'); PG([[11, 4], [15, 0], [13, 6]], '#fff4d8'); R(6, 12, 7, 4, '#e8903a'); L(14, 18, 16, 5 + k, '#8a5a3c', 1); PG([[15, 3 + k], [21, 2 + k], [21, 9 + k], [15, 8 + k]], '#c9c4d6'); EB(-2, 13, 8, 8, '#3f66c4'); EB(0, 15, 4, 4, '#ffd23a'); });
  MU.corre('frailecillo', { L: 7, H: 6, leg: 2, neck: 1, head: 5, c: '#2b2440', c2: '#fff', legC: '#ff8a3a', belly: 1, tail: 'short', ear: 'none', headC: '#fff', snout: 2, snoutC: '#ff7a2a', nose: '#ffd23a', extra: (bx, by, hx, hy) => { R(hx, hy, 5, 1, IK); R(hx, hy + 1, 2, 3, IK); } }, { v: 26 });
  MU.gente('pescadorBG', { top: '#ffd23a', bot: '#ffd23a', shoe: '#3fae8a', beard: '#e8e4f0', hat: ['cap', '#ffd23a'], skin: SKINS[4] }, k => { R(3, 7, 3, 3, '#ffd23a'); R(4, 17, 8, 5, '#ffd23a'); EB(12, 14 + k, 5, 9, '#9ab8d0'); PG([[12, 22 + k], [17, 22 + k], [14, 19 + k]], '#7a98b0'); P(13, 16 + k, IK); });
  MU.calle(22, { low: ['vikingo', 'pescadorBG'], move: ['frailecillo'] });

  /* ---- Santiago ---- */
  MU.vivo[40] = (x, by) => { for (const [dx, i] of [[70, 0], [200, 1], [310, 2]]) { const px = x + dx + sin(t * 1.4 + i) * 9, y = by - 122 - i * 7 + cos(t * 1.1 + i) * 5, c = ['#e8453a', '#ffffff', '#3f5ad0'][i]; L(px, y + 6, px - 15, y + 40, '#ffffff50'); PG([[px, y - 6], [px + 6, y], [px, y + 6], [px - 6, y]], c); for (let q = 0; q < 4; q++) P(px + sin(t * 4 + q) * 2, y + 8 + q * 2, '#fff'); } const u = cruza(6, 40, 20, -1), v = by - 140 + sin(t * .5) * 6; L(u - 13, v - 2, u, v, IK, 2); L(u, v, u + 13, v - 2, IK, 2); P(u - 14, v - 3, IK); P(u + 14, v - 3, IK); R(u - 2, v, 5, 3, IK); R(u - 1, v - 1, 3, 1, '#fff'); }; // volantines y un cóndor
  MU.gente('huaso', { top: '#c8303a', bot: '#2b2440', hair: IK, stache: 1, skin: SKINS[1] }, k => { R(1, 6, 15, 2, IK); R(5, 2, 7, 4, IK); PG([[3, 12], [1, 21], [15, 21], [13, 12]], '#c8303a'); for (let y = 14; y < 21; y += 3) R(2, y, 12, 1, ['#ffd23a', '#fff', '#3f8ad0'][(y - 14) / 3]); L(12, 12, 17, 7 + k * 2, '#fff', 1); PG([[16, 3 + k * 2], [21, 5 + k * 2], [17, 9 + k * 2]], '#fff'); });
  MU.rueda('sandiaRueda', 7, (u, v, rr) => rr > 38 ? '#2f8a42' : (u + 9) % 4 < 2 ? '#3fae5a' : '#2f7a3a', { v: 26, bh: 6, k: 'smash', coins: 2 });
  st1('empanadas', 18, 11, () => { R(0, 7, 18, 4, '#8a5a3c'); for (const [x, y] of [[0, 2], [9, 2], [4, 0]]) { EB(x, y, 9, 7, '#e0a04a'); EB(x + 1, y, 7, 4, '#f4c470'); for (let i = 0; i < 4; i++) P(x + 1 + i * 2, y + 6, '#a86a2a'); } }, { coins: 1 });
  MU.calle(40, { low: ['huaso', 'empanadas'], move: ['sandiaRueda'] });

  /* ---- Cuzco ---- */
  MU.vivo[41] = (x, by) => { const cols = ['#e8453a', '#ff8a3a', '#ffe94d', '#5ad06a', '#5a9ae0', '#8a5ad0']; g.globalAlpha = .4; for (let i = 0; i < 60; i++) { const a = PI + i / 60 * PI, r = 92; cols.forEach((c, k) => R(x + 300 + cos(a) * (r - k * 3), by - 34 + sin(a) * (r - k * 3), 5, 3, c)); } g.globalAlpha = 1; const u = cruza(7, 40, 0), v = by - 132 + sin(t * .6) * 6; L(u - 14, v - 3, u, v, IK, 2); L(u, v, u + 14, v - 3, IK, 2); R(u - 2, v, 5, 3, IK); R(u - 1, v - 1, 3, 1, '#fff'); }; // arcoíris y cóndor
  MU.gente('quenista', { top: '#c8303a', bot: '#3a3348', hair: IK, skin: SKINS[2] }, k => { PG([[3, 12], [0, 22], [16, 22], [13, 12]], '#c8303a'); for (let y = 14; y < 22; y += 2) R(1, y, 14, 1, ['#ffd23a', '#3fae8a', '#ff8a3a', '#5a8ae0'][(y - 14) / 2]); EB(4, 2, 8, 6, '#ff8a3a'); R(3, 6, 2, 6, '#ff8a3a'); R(12, 6, 1, 5, '#ff8a3a'); P(8, 1, '#ffd23a'); for (let i = 0; i < 5; i++) R(11 + i, 11, 1, 6 - i, '#e8c070'); if (k) { P(17, 6, '#fff'); P(19, 4, '#fff'); } });
  MU.salta('vizcacha', { L: 8, H: 6, leg: 2, neck: 0, head: 5, c: '#a89a88', c2: '#e8dcc8', belly: 1, tail: 'bush', tailC: '#8a7a68', ear: 'long', extra: (bx, by, hx, hy) => P(hx + 6, hy + 3, '#ff8fab') });
  st1('choclos', 16, 15, () => { for (const [x, c] of [[0, '#ffe06a'], [5, '#8a4a9a'], [10, '#fff0c0']]) { EB(x, 0, 6, 12, c); for (let y = 2; y < 9; y += 2) for (let q = 1; q < 5; q += 2) P(x + q, y, dk(c, .25)); PG([[x - 1, 15], [x, 6], [x + 3, 13]], '#5aa85a'); PG([[x + 7, 15], [x + 6, 6], [x + 3, 13]], '#3f8a4a'); } }, { coins: 1 });
  MU.calle(41, { low: ['quenista', 'choclos'], move: ['vizcacha'] });
}
