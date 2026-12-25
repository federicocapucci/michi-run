'use strict';
/* ============ Paisaje propio de Atenas: la Acrópolis sobre su roca, el Licabeto y las casas de Plaka ============
   Mismo formato que 85-paisajes.js (PAISAJE). Pocos colores planos y piezas chicas, al nivel de las otras ciudades.
   Todo lo que está arriba de la roca se apoya en CIMA. */
{
  const { sierra, monte0 } = MU, CIMA = 50, CX0 = 190, M = '#ece4d0', D = '#cbbc9e', SO = '#a39aa8', TE = '#c08468';
  const roca = x => { const d = abs(x - CX0); return d < 66 ? CIMA : max(0, CIMA - (d - 66) * 1.3); };
  const himeto = x => 40 + 5 * sin(x / 512 * PI * 4 + 1) + 3 * sin(x / 512 * PI * 10), licabeto = x => monte0(x, 408, 84, 60, 1.3);
  /* templo de frente: n columnas de 2 cada 6 px, con escalón, dintel y, si va, frontón */
  const templo = (x, y, n, alto, fr) => { const w = n * 6 - 2; R(x - 2, y - 2, w + 4, 2, M); R(x, y - 2 - alto, w, alto, SO); for (let i = 0; i < n; i++) { R(x + i * 6, y - 2 - alto, 4, alto, M); R(x + i * 6 + 3, y - 2 - alto, 1, alto, D); } R(x - 1, y - 5 - alto, w + 2, 3, M); R(x - 1, y - 3 - alto, w + 2, 1, D); if (fr) { PG([[x - 2, y - 5 - alto], [x + w / 2, y - 5 - alto - fr], [x + w + 2, y - 5 - alto]], M); PG([[x + 7, y - 6 - alto], [x + w / 2, y - 3 - alto - fr], [x + w - 7, y - 6 - alto]], D); } };

  PAISAJE[43] = { per: 512, h: 104, k: .07, off: 60, baja: 0, pinta(w, h) {
    sierra(w, h, himeto, () => '#b4c0dc');
    sierra(w, h, licabeto, (x, y, d, a) => a > 44 ? (x < 408 ? '#d0c4a8' : '#b8aa94') : x < 408 ? '#8cae8c' : '#749a80');
    R(403, h - 65, 10, 6, '#f4f0e8'); EB(405, h - 69, 6, 7, (i, j) => j < 4 ? TE : null); // la capilla
    const rng = RNG(4301); for (let x = 0; x < w; x += 13) { const q = rng.i(24, 33), c = x % 2 ? '#e4e0dc' : '#d4d2d8'; R(x, h - q, 12, q, c); for (let j = 4; j < 14; j += 5) for (const i of [3, 7]) R(x + i, h - q + j, 2, 2, '#a8aec4'); }
    sierra(w, h, roca, (x, y, d, a) => d < 2 && abs(x - CX0) < 66 ? '#e4d8bc' : a < 18 + 3 * sin(x * .16) ? '#7c9c7c' : x % 22 < 2 && d > 9 + x % 5 ? '#ae9e86' : x < CX0 + 24 ? '#ccbd9e' : '#bcac90');
  }, doble(w, h) { // aparte, para que se desvanezca cuando llega el Partenón trepable
    const y0 = h - CIMA; templo(CX0 - 26, y0, 9, 16, 10); templo(CX0 - 60, y0, 4, 10, 0); templo(CX0 + 38, y0, 4, 9, 5); // el Partenón, los Propileos y el Erecteión
  }, antes() { MU.vivo[43](-10, GY + 4, MU.noche()); }, vivo(x, y, h) { const q = y + h - CIMA; R(x + CX0 + 33, q - 18, 1, 18, '#e4e0dc'); for (let i = 0; i < 6; i++) { const v = q - 18 + (i > 2 && sin(t * 4 - i) > 0 ? 1 : 0); R(x + CX0 + 34 + i, v, 1, 4, i < 2 ? '#6c90c8' : '#f4f0e8'); R(x + CX0 + 34 + i, v + 1, 1, 1, '#6c90c8'); } }, // la bandera
  barrio: { per: 512, h: 44, k: .29, y: 30, pinta(w, h) { // Plaka: casas claras con teja
    const rn = RNG(4302), cs = ['#ece0cc', '#dcc4a4', '#e4d8d0']; for (let x = 0, i = 0; x < w - 24; i++) {
      const a = rn.i(20, 28), q = rn.i(20, 30), y = h - q; R(x, y, a, q, cs[i % 3]); R(x + a - 2, y, 2, q, dk(cs[i % 3], .1));
      if (i % 4 === 2) R(x - 1, y, a + 2, 2, '#f4f0e8'); else PG([[x - 1, y], [x + 4, y - 5], [x + a - 4, y - 5], [x + a + 1, y]], TE);
      for (let j = y + 5; j < h - 5; j += 10) for (let u = x + 4; u < x + a - 6; u += 8) R(u, j, 4, 5, '#7c8cac'); x += a + (i % 3 === 1 ? 8 : 0); }
  } } };
  { const p = PAISAJE[43]; p.id = 43; p.barrio.id = '43b'; TH[43].far = () => { }; }
  TH[43].mid = { ...TH[43].mid, h: 24 };
  TH[43].lots = { ...TH[43].lots, p: .26 }; // más plazas, para que se vea la Acrópolis
}
