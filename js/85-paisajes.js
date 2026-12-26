'use strict';
/* ============ Paisajes propios: el fondo que define a cada ciudad (Río, Santiago, Cuzco y Bergen) ============
   PAISAJE[z] = { per, h: ancho y alto del dibujo · k: cuánto se mueve al correr · off: por dónde arranca
                  pinta(w, h): lo fijo · antes(): detrás de las montañas · vivo(x, y, h): lo que se mueve
                  doble(w, h): edificios que se desvanecen cuando llega el mismo, trepable (emblemaVe)
                  baja: cuánto se bajan las casas genéricas del fondo · barrio: casas propias en lugar de esas } */
const PAISAJE = {};
{
  const tri = u => abs((((u % 1) + 1) % 1) - .5) * 2, monte0 = (x, c, r, top, e) => top * max(0, 1 - (abs(x - c) / r) ** e); // e chico = pico; e grande = domo
  const sierra = (w, h, alto, color) => { for (let x = 0; x < w; x++) { const v = alto(x), y0 = h - rd(v); for (let y = max(0, y0); y < h; y++) { const c = color(x, y, y - y0, h - y, v); if (c) P(x, y, c); } } };
  const cara = (alto, x, d, k = .42) => { const q = x - d * k; return alto(q + 1.5) - alto(q - 1.5) > 0; }; // true = cara al sol
  const cabina = (ax, ay, bx, by, n, v, c) => { L(ax, ay, bx, by, '#4a4458'); for (let s = 0; s < n; s++) { const u = (1 - cos(t * v + s / n * PI * 2)) / 2, x = rd(lerp(ax, bx, u)), y = rd(lerp(ay, by, u)); R(x, y, 1, 3, '#2f2a48'); R(x - 4, y + 3, 9, 7, '#2f2a48'); R(x - 3, y + 4, 7, 5, c); R(x - 3, y + 5, 7, 2, '#d8f0f8'); } };
  const casita = (x, y, w, h, c, r, k = 5) => { R(x, y - h, w, h, c); PG([[x - 1, y - h], [x + w / 2, y - h - k], [x + w + 1, y - h]], r); for (let j = 3; j < h - 2; j += 5) for (let i = 2; i < w - 2; i += 4) R(x + i, y - h + j, 2, 2, dk(c, .45)); };

  /* ---- Río: el Corcovado con el Cristo, la bahía de Guanabara y el Pan de Azúcar con su teleférico ---- */
  {
    const agua = 26, corc = x => monte0(x, 112, 112, 88, 1.25) + 3 * sin(x * .13) * (abs(x - 112) < 90 ? 1 : 0), urca = x => monte0(x, 352, 52, 47, 2.2), pan = x => monte0(x, 446, 40, 88, 2.5), lomas = x => 42 + 12 * sin(x / 560 * PI * 6 + 1) + 7 * sin(x / 560 * PI * 14);
    PAISAJE[14] = { per: 560, h: 124, k: .07, off: 40, baja: 104, pinta(w, h) {
      sierra(w, h, lomas, (x, y, d) => d ? '#6fbcae' : '#93d4c0');
      R(0, h - agua, w, agua, '#3fa8cc'); for (let i = 0; i < 90; i++) R((i * 53) % w, h - agua + 2 + (i * 7) % (agua - 3), 4 + i % 4, 1, i % 2 ? '#7ad0e4' : '#2f94bc');
      sierra(w, h, x => max(corc(x), x > 40 && x < 236 ? 22 + 5 * sin(x * .09) : 0), (x, y, d) => { const roca = abs(x - 116) < 17 && d < 34 && x > 104; return d === 0 ? '#a8dc98' : roca ? ((x + (d >> 3)) % 5 < 2 ? '#8a7c78' : '#a0918a') : (x * 7 + y * 11) % 13 < 2 ? '#2f7a58' : cara(corc, x, d, .3) ? '#57ac72' : '#3f8f62'; });
      const granito = c0 => (x, y, d, a, v) => { const verde = a < 13 + 4 * sin(x * .3) || (d < 4 && v > 30 && v < 60); return d === 0 ? '#e8d8cc' : verde ? ((x + y) % 5 ? '#4a9a6a' : '#357a56') : (x + fl(sin(y * .2) * 2)) % 7 === 0 ? '#7c6c70' : x < c0 - 8 ? '#b8a49c' : x < c0 + 12 ? '#a08e8a' : '#867678'; };
      sierra(w, h, urca, granito(352)); sierra(w, h, pan, granito(446));
      R(348, h - 51, 9, 4, '#f4ecd8'); R(441, h - 92, 10, 4, '#f4ecd8'); R(441, h - 93, 10, 1, '#e8453a'); // estaciones
      cristoRedentor(112, h - 88);
      R(236, h - 6, 250, 6, '#f0d8a0'); R(236, h - 7, 250, 1, '#fff4d8');
    }, vivo(x, y, h) {
      cabina(x + 353, y + h - 51, x + 445, y + h - 91, 2, .3, '#ffd23a');
      for (let i = 0; i < 4; i++) { const u = 262 + i * 22 + sin(t * .12 + i * 2) * 14, v = y + h - 14 - (i % 2) * 7; PG([[x + u, v], [x + u, v - 9], [x + u + 6, v]], '#fff'); R(x + u - 3, v, 10, 2, ['#e8453a', '#ffd23a', '#3f66c4', '#fff'][i]); } // veleros
    } };
    TH[14].mid = { ...TH[14].mid, h: 46 };
  }

  /* ---- Santiago: la muralla nevada de los Andes, la torre Costanera y el cerro San Cristóbal ---- */
  {
    const andes = x => { const u = x / 640; return 60 + 26 * tri(u * 5 + .2) + 17 * tri(u * 11 + .6) + 8 * tri(u * 23 + .3) + 4 * tri(u * 51); }, cerro = x => monte0(x, 470, 96, 48, 1.4);
    PAISAJE[40] = { per: 640, h: 128, k: .07, off: 60, baja: 92, pinta(w, h) {
      sierra(w, h, andes, (x, y, d, a) => { const sol = cara(andes, x, d), nieve = a > 54 + 9 * sin(x * .21) + 6 * sin(x * .53 + 1) - (sol ? 0 : 6); return d === 0 ? '#ffffff' : nieve ? (sol ? '#fbfdff' : '#b4c6e8') : a < 34 ? (sol ? '#93a0c8' : '#8492bc') : sol ? '#98949f' : '#6f7299'; });
      for (let j = 0; j < 12; j++) for (let x = j & 1; x < w; x += 2) P(x, h - 40 + j, '#c4d0ec'); R(0, h - 28, w, 28, '#b8c6e4'); // bruma del valle
      sierra(w, h, cerro, (x, y, d) => d === 0 ? '#a0c480' : (x * 5 + y * 9) % 11 < 2 ? '#4c7a58' : cara(cerro, x, d) ? '#74a468' : '#5c8c5e');
      R(468, h - 62, 5, 13, '#fff'); R(469, h - 65, 3, 3, '#fff'); R(466, h - 58, 9, 1, '#fff'); R(466, h - 50, 9, 3, '#d8d0c4'); // la Virgen
      const rng = RNG(4040); for (let x = 60; x < 330; x += rng.i(9, 15)) { const a = rng.i(18, 42); R(x, h - a, rng.i(8, 12), a, '#8796c4'); R(x, h - a, 1, a, '#a8b6dc'); for (let y = h - a + 3; y < h; y += 5) R(x + 3, y, 3, 2, '#b8ccec'); }
      PG([[192, h], [195, h - 88], [200, h - 94], [209, h - 94], [213, h - 88], [216, h]], '#6f9cc8'); PG([[192, h], [195, h - 88], [200, h - 94], [202, h - 94], [201, h]], '#a4d0ec'); for (let y = h - 86; y < h; y += 4) R(196, y, 18, 1, '#5880b0'); R(199, h - 97, 11, 3, '#d8ecf8'); // Costanera
    }, vivo(x, y, h) { cabina(x + 548, y + h - 14, x + 476, y + h - 48, 2, .28, '#e8453a'); } };
    TH[40].mid = { ...TH[40].mid, max: .42 };
  }

  /* ---- Cuzco: el Ausangate nevado, los cerros con andenes, Sacsayhuamán y los techos de teja ---- */
  {
    const nev = x => { const u = x / 560; return max(0, monte0(x, 330, 200, 104, .95) + 9 * tri(u * 19) + 6 * tri(u * 37 + .4) - 8); }, atras = x => { const u = x / 560 * PI * 2; return 50 + 11 * sin(u * 2 + 1) + 6 * sin(u * 5); }, cerro = x => { const u = x / 560 * PI * 2; return max(monte0(x, 118, 130, 66, 1.9), 26 + 9 * sin(u * 3 + 3) + 4 * sin(u * 7)); };
    PAISAJE[41] = { per: 560, h: 122, k: .07, off: 20, antes() { const n = MU.noche(); if (n < .95) arcoiris(W * .5, GY - 14 + rd(camYE() * .2), min(126, GY - 62), 3, .7 * (1 - n)); }, pinta(w, h) {
      sierra(w, h, nev, (x, y, d, a) => { const sol = cara(nev, x, d), n = a > 50 + 8 * sin(x * .3); return d === 0 ? '#fff' : n ? (sol ? '#fafdff' : '#aebfe0') : sol ? '#9a94a8' : '#7c7a98'; });
      sierra(w, h, atras, (x, y, d) => d === 0 ? '#c4b880' : cara(atras, x, d) ? '#a49a6a' : '#8c865e');
      sierra(w, h, cerro, (x, y, d) => d === 0 ? '#b4c878' : d > 9 && d % 8 === 0 ? '#c4b088' : d > 9 && d % 8 === 1 ? '#6c6440' : cara(cerro, x, d) ? '#8cac5c' : '#74944f'); // andenes
      for (let k = 0; k < 3; k++) for (let i = 0; i < 9; i++) { const x = 76 + i * 9 + k * 2, y = h - 62 + k * 6 + (i % 2 ? 2 : 0); R(x, y - 5, 9, 5, i % 2 ? '#a89c94' : '#c4b8ac'); R(x, y - 5, 9, 1, '#e4d8c8'); R(x + 4, y - 4, 1, 4, '#80746e'); } // Sacsayhuamán, en zigzag
      R(178, h - 58, 3, 11, '#fff'); R(174, h - 56, 11, 2, '#fff'); R(178, h - 61, 3, 3, '#fff'); R(176, h - 47, 7, 3, '#d8d0c4'); // Cristo Blanco
    }, barrio: { per: 512, h: 66, k: .29, y: 45, pinta(w, h) { // la ciudad trepa por la ladera, toda de teja
      const rng = RNG(4141); for (let f = 0; f < 4; f++) for (let x = -6 + f * 5; x < w - 8; x += rng.i(15, 24)) { const y = 26 + f * 13 + rng.i(-3, 3), a = rng.i(13, 19), c = rng.pick(['#f4e8d4', '#e4d0b0', '#d8b890', '#fff6e8']); R(x, y - 11, a, 40, dk(c, .12 - f * .03)); R(x, y - 11, 2, 40, lt(c, .3)); PG([[x - 2, y - 10], [x + 3, y - 16], [x + a - 3, y - 16], [x + a + 2, y - 10]], f % 2 ? '#c0603c' : '#ac5038'); for (let i = 0; i < a; i += 3) R(x + i, y - 15, 1, 5, '#8c3c2c'); for (let i = 3; i < a - 3; i += 5) { R(x + i, y - 7, 3, 4, '#4a6a8a'); R(x + i - 1, y - 3, 5, 1, '#6a4a34'); } }
      const X = 210, c = '#b8805e', d = '#98644c'; R(X, 8, 54, 58, c); for (const q of [0, 42]) { R(X + q, -2, 12, 60, c); R(X + q, -2, 2, 60, lt(c, .3)); R(X + q + 3, 3, 6, 7, d); EB(X + q + 1, -8, 10, 12, d); } R(X + 22, 26, 10, 40, '#5a3a30'); EB(X + 22, 20, 10, 12, '#5a3a30'); R(X + 12, 14, 30, 2, lt(c, .3)); EB(X + 23, 6, 8, 8, '#f4d8a0'); // la Catedral
    } } };
    TH[41].near = { ...TH[41].near, h: 34 };
  }

  /* ---- Bergen: montes con bosque sobre el fiordo, el funicular Fløibanen y las casas de colores de Bryggen ---- */
  {
    const lejos = x => { const u = x / 600; return 62 + 22 * tri(u * 4 + .1) + 11 * tri(u * 9 + .4) + 5 * tri(u * 21); }, monte = x => max(monte0(x, 190, 190, 80, 1.7), monte0(x, 430, 130, 60, 1.6), 22 + 4 * sin(x / 600 * PI * 6)) + 1.5 * sin(x * .7);
    PAISAJE[22] = { per: 600, h: 122, k: .07, off: 70, pinta(w, h) {
      sierra(w, h, lejos, (x, y, d, a) => { const sol = cara(lejos, x, d), n = a > 70 + 7 * sin(x * .27); return d === 0 ? '#d8f0f0' : n ? (sol ? '#e4f4f4' : '#9cc0cc') : sol ? '#4a7f8c' : '#3a6a7c'; });
      sierra(w, h, monte, (x, y, d) => d < 2 && x % 3 === 0 ? '#1f5a52' : (x * 3 + y * 7) % 9 < 2 ? '#1f5a52' : (x + fl(y / 3)) % 5 === 0 ? '#3f8a72' : cara(monte, x, d) ? '#35796a' : '#2a6a60');
      const rng = RNG(2222); for (let i = 0; i < 74; i++) { const x = rng.i(60, 540), v = monte(x), y = h - rng.i(8, max(10, fl(min(44, v * .62)))); casita(x, y, rng.i(5, 7), 5, rng.pick(['#fff', '#f4e8d0', '#c8503a', '#e8b04a', '#fff']), '#5a4048', 3); }
      L(238, h - 10, 204, h - 78, '#c8b898', 2); for (let i = 0; i < 12; i++) R(204 + i * 3 - 1, h - 77 + i * 5.7, 4, 1, '#5a4a4a'); R(196, h - 86, 14, 7, '#f4ecd8'); R(195, h - 88, 16, 2, '#c8503a'); // vía y estación de Fløyen
    }, antes() { // auroras, solo por encima de las montañas
      const f = MU.vivo[22]; if (!f) return; g.save(); g.beginPath(); g.rect(0, 0, W, GY - 60); g.clip(); f(-10, GY + 4); g.restore();
    }, vivo(x, y, h) { for (const s of [0, 1]) { const u = (1 - cos(t * .3 + s * PI)) / 2, px = rd(x + lerp(237, 206, u)), py = rd(y + h - lerp(13, 77, u)); R(px - 4, py - 6, 10, 8, '#2b2440'); R(px - 3, py - 5, 8, 6, s ? '#e8453a' : '#3f7ad0'); R(px - 2, py - 4, 6, 2, '#ffe9a8'); } }, // los dos vagones
    barrio: { per: 512, h: 80, k: .29, y: 56, pinta(w, h) { // Bryggen, pegado al agua
      const rng = RNG(1702), cs = ['#c8402e', '#e8a03a', '#f4ecdc', '#a8382c', '#d8722e', '#f0c860', '#8a3030']; R(0, 48, w, h - 48, '#2a7284'); for (let i = 0; i < 80; i++) R((i * 47) % w, 49 + (i * 5) % 30, 5, 1, i % 2 ? '#5ab0b8' : '#1f5a6a');
      let i = 0; for (let x = 0; x < w - 8; x += 21, i++) { const a = 19, y = 48, al = 26 + (i * 5) % 7, c = cs[(i * 3 + (i >> 2)) % 7]; if (i % 8 === 7) continue; R(x, y - al, a, al, c); PG([[x, y - al], [x + a / 2, y - al - 13], [x + a, y - al]], c); L(x - 1, y - al, x + a / 2, y - al - 14, '#4a343c', 2); L(x + a / 2, y - al - 14, x + a, y - al, '#4a343c', 2); for (let q = 2; q < a; q += 3) R(x + q, y - al + 1, 1, al, dk(c, .1)); for (let j = -5; j < al - 9; j += 8) for (const q of j < 0 ? [8] : [3, 8, 13]) { R(x + q - 1, y - al + j, 5, 6, '#fff4e0'); R(x + q, y - al + j + 1, 3, 4, rng.chance(.5) ? '#ffd880' : '#3a4a6a'); } R(x + 7, y - 7, 5, 7, '#4a343c'); }
      R(0, 47, w, 2, '#6a4a3a'); // muelle
    } } };
  }

  Object.assign(MU, { tri, monte0, sierra, cara, cabina }); // las usan también los mundos secretos (87 a 89)

  /* ---- enganche con el dibujo del fondo ---- */
  const capa = p => cache('paisaje' + p.id, () => draw(p.per, p.h, p.pinta));
  for (const z0 in PAISAJE) { PAISAJE[z0].id = z0; if (PAISAJE[z0].barrio) PAISAJE[z0].barrio.id = z0 + 'b'; TH[z0].far = () => { }; }
  const sk0 = skyline280, dl0 = districtLine, mt0 = mountainTransit;
  mountainTransit = cy => { if (!PAISAJE[z]) mt0(cy); }; // sin cables ni vías cruzando toda la ciudad
  skyline280 = function (cy, open) {
    const p = PAISAJE[z]; if (!p) return sk0(cy, open); if (open) return; const y = GY - p.h + 6 + rd(cy * .27), rico = richArt(); if (rico && p.antes) p.antes(); const ve = p.doble ? emblemaVe() : 0;
    for (let x = -(fl(viewX() * p.k + p.off) % p.per); x < W; x += p.per) { g.drawImage(capa(p), x, y); if (ve > 0) { const a = g.globalAlpha; g.globalAlpha = a * ve; g.drawImage(cache('paisaje' + p.id + 'd', () => draw(p.per, p.h, p.doble)), x, y); g.globalAlpha = a; } if (rico && p.vivo) p.vivo(x, y, p.h); }
    if (rico && (z === 40 || z === 41) && MU.vivo[z]) { const a = g.globalAlpha; MU.vivo[z](-10, GY + 4 + rd(cy * .2), MU.noche()); g.globalAlpha = a; } // volantines y cóndores
  };
  districtLine = function (cy, open) {
    const p = PAISAJE[z]; if (!p) return dl0(cy, open); if (open) return; if (!p.barrio) return dl0(cy + p.baja, open);
    const q = p.barrio, s = capa(q); for (let x = -(fl(viewX() * q.k) % q.per); x < W; x += q.per) g.drawImage(s, x, GY - q.y + rd(cy * .45));
  };
}
