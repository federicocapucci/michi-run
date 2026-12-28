'use strict';
/* ============ Jefes articulados ============
   Cada jefe de JEFE_ART se dibuja por partes según una pose (codos, rodillas, mandíbula, alas, cola) y tiene una animación por cada cosa que hace.
   La zona de golpe sale del mismo dibujo: todo lo sólido golpea y se puede golpear; los adornos (cola, sombrero, plumas) no.
   JEFE_ART[z] = { w, h, x, y: medida del cuadro y punto de apoyo · atq: qué gesto usa cada ataque
                   anim: { nombre: [cuadros, segundos, se repite, u => pose] } · dibuja(D, p): mira a la derecha y devuelve { cabeza, boca, mano } }
   Animaciones: quieto camina golpe furia mareo derrota salto carga corre sube picada rasante, y av_X / at_X (aviso y ataque del gesto X). */
const JEFE_ART = {};

/* ---------- lienzo: formas con luz de arriba a la izquierda y borde propio donde una parte tapa a otra ---------- */
const TONOS = new Map(), tonos = c => { let r = TONOS.get(c); if (!r) { r = [lt(c, .3), c, dk(c, .28), dk(c, .6)]; TONOS.set(c, r); } return r; };
function lienzoJefe(w, h, esc = 1) { // esc: para los que se achican al partirse, que se redibujan más chicos en vez de escalar el sprite
  w = ce(w * esc); h = ce(h * esc); const M = 12, N = 6, w2 = w + M, h2 = h + N, px = new Array(w2 * h2).fill(null), so = new Uint8Array(w2 * h2), D = { solido: 1, esc }, en = (i, j) => (j + N) * w2 + i + M; // M y N: aire de más a la izquierda y arriba, para que nada se corte contra el borde
  // pinta una parte: dentro(x, y) devuelve la luz (-1 a 1) o null si el píxel queda afuera
  const parte = (x0, y0, x1, y1, col, o, dentro) => {
    x0 = max(1 - M, fl(x0)); y0 = max(1 - N, fl(y0)); x1 = min(w - 2, ce(x1)); y1 = min(h - 2, D.piso ? rd(D.piso * D.esc) : h, ce(y1)); // D.piso: nada se dibuja por debajo del suelo
    if (x1 < x0 || y1 < y0) return;
    const T0 = tonos(col), W0 = x1 - x0 + 3, luz = new Map(), id = (i, j) => (j - y0 + 1) * W0 + i - x0 + 1, borde = [];
    for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) { if (o.solo && !px[en(i, j)]) continue; const l = dentro(i, j); if (l != null) luz.set(id(i, j), l); }
    for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) if (luz.has(id(i, j)) && !o.sinBorde) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!luz.has(id(i + a, j + b)) && px[en(i + a, j + b)]) { borde.push(en(i, j)); break; }
    for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) {
      const l = luz.get(id(i, j)); if (l == null) continue; const v = l + ((i + j) & 1 ? .1 : -.1), n = o.plano ? 1 : v > .58 ? 0 : v > -.42 ? 1 : 2;
      px[en(i, j)] = (o.tex && (D.esc === 1 ? o.tex(i, j, n) : o.tex(rd(i / D.esc), rd(j / D.esc), n))) || T0[n]; if (D.solido) so[en(i, j)] = 1;
    }
    for (const q of borde) px[q] = T0[3];
  };
  const luzDe = (nx, ny) => -(nx * .42 + ny * .9);
  // tira de círculos unidos: [[x, y, radio], …]
  D.tira = (p, col, o = {}) => {
    if (D.esc !== 1) p = p.map(q => q.map(v => v * D.esc));
    let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y, r] of p) { a = min(a, x - r); b = min(b, y - r); c = max(c, x + r); d = max(d, y + r); }
    parte(a, b, c, d, col, o, (i, j) => {
      let m = 1e9, res = null; for (let k = 0; k < max(1, p.length - 1); k++) {
        const [x0, y0, r0] = p[k], [x1, y1, r1] = p[k + 1] || p[k], vx = x1 - x0, vy = y1 - y0, L = vx * vx + vy * vy, u = L ? clamp(((i - x0) * vx + (j - y0) * vy) / L, 0, 1) : 0, r = r0 + (r1 - r0) * u, ex = i - x0 - vx * u, ey = j - y0 - vy * u, q = hypot(ex, ey) - r;
        if (q < m) { m = q; res = luzDe(ex / max(r, 1), ey / max(r, 1)); }
      } return m <= .15 ? res : null;
    });
  };
  D.ovalo = (cx, cy, rx, ry, col, o = {}) => {
    if (D.esc !== 1) [cx, cy, rx, ry] = [cx, cy, rx, ry].map(v => v * D.esc);
    const C = cos(o.rot || 0), Z = sin(o.rot || 0), R0 = max(rx, ry) + 1;
    parte(cx - R0, cy - R0, cx + R0, cy + R0, col, o, (i, j) => { const x = i - cx, y = j - cy, u = (x * C + y * Z) / rx, v = (y * C - x * Z) / ry; return u * u + v * v <= 1.03 ? luzDe(u * C - v * Z, u * Z + v * C) : null; });
  };
  D.poli = (p, col, o = {}) => {
    if (D.esc !== 1) p = p.map(q => q.map(v => v * D.esc));
    const xs = p.map(q => q[0]), ys = p.map(q => q[1]), t0 = min(...ys), al = max(1, max(...ys) - t0);
    parte(min(...xs), t0, max(...xs), max(...ys), col, o, (i, j) => { let d = false; for (let a = 0, b = p.length - 1; a < p.length; b = a++) { const [x0, y0] = p[a], [x1, y1] = p[b]; if (y0 > j !== y1 > j && i < (x1 - x0) * (j - y0) / (y1 - y0) + x0) d = !d; } return d ? .7 - (j - t0) / al * 1.3 : null; });
  };
  // detalles sueltos: nunca agrandan la silueta sólida
  const pon = (x, y, c) => { if (x > -M && y > -N && x < w - 1 && y < h - 1 && !(D.piso && y > D.piso * D.esc)) px[en(x, y)] = c; };
  D.punto = (x, y, c) => pon(rd(x * D.esc), rd(y * D.esc), c);
  D.caja = (x, y, a, b, c) => { const e = D.esc, x0 = rd(x * e), y0 = rd(y * e); a = max(1, rd(a * e)); b = max(1, rd(b * e)); for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) pon(x0 + i, y0 + j, c); };
  D.linea = (x0, y0, x1, y1, c) => { const n = max(1, ce(max(abs(x1 - x0), abs(y1 - y0)))); for (let k = 0; k <= n; k++) D.punto(x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n, c); };
  D.entero = fn => { const e = D.esc; D.esc = 1; fn(); D.esc = e; };
  D.adorno = fn => { const s = D.solido; D.solido = 0; fn(); D.solido = s; };
  D.fin = (ax, ay) => {
    ax += M; ay += N; w = w2; h = h2;
    const c = mk(w, h), x = c.getContext('2d'), m = x.createImageData(w, h), q = m.data, tinta = rgb(INK), rgbDe = new Map(); let alto = h;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      let p = px[j * w + i], col = null; if (p) { col = rgbDe.get(p); if (!col) rgbDe.set(p, col = rgb(p)); } else if ((i && px[j * w + i - 1]) || (i < w - 1 && px[j * w + i + 1]) || (j && px[(j - 1) * w + i]) || (j < h - 1 && px[(j + 1) * w + i])) col = tinta;
      if (col) { const k = (j * w + i) * 4; q[k] = col[0]; q[k + 1] = col[1]; q[k + 2] = col[2]; q[k + 3] = 255; alto = min(alto, j); }
    }
    x.putImageData(m, 0, 0); c.ax = ax; c.ay = ay; c.nw = w; c.nh = ay - alto;
    // suma acumulada de lo sólido: contar píxeles de cualquier rectángulo cuesta cuatro lecturas
    const I = new Int32Array((w + 1) * (h + 1)), techo = new Int16Array(w).fill(-1); for (let j = 0; j < h; j++) for (let i = 0, f = 0; i < w; i++) { f += so[j * w + i]; I[(j + 1) * (w + 1) + i + 1] = I[j * (w + 1) + i + 1] + f; if (so[j * w + i] && techo[i] < 0) techo[i] = j; }
    c.masa = I; c.techo = techo; return c;
  };
  return D;
}
// codo o rodilla: dónde queda la articulación entre a y b con huesos de largo m y n; s elige para qué lado dobla
function codo(a, b, m, n, s) { const dx = b[0] - a[0], dy = b[1] - a[1], d = clamp(hypot(dx, dy), .01, m + n - .01), u = (m * m - n * n + d * d) / (2 * d), v = Math.sqrt(max(0, m * m - u * u)) * s, L = hypot(dx, dy) || 1; return [a[0] + dx / L * u - dy / L * v, a[1] + dy / L * u + dx / L * v]; }

/* ---------- cuadros ---------- */
// izq: solo para los que llevan algo escrito (letras: 1); el cuadro se espeja al dibujarlo, así que lo escrito va al revés
function cuadroJefe(zz, n, k, e = 1, izq = 0) {
  const J = JEFE_ART[zz], A = J.anim[n]; return cache('jart' + zz + n + k + (e < 1 ? '_' + e : '') + (izq ? 'i' : ''), () => { const D = lienzoJefe(J.w, J.h, e); D.izq = izq; const u = A[2] ? k / A[0] : A[0] > 1 ? k / (A[0] - 1) : 0, an = J.dibuja(D, A[3](u)), c = D.fin(rd(J.x * e), rd(J.y * e)); for (const q in an) an[q] = [(an[q][0] - J.x) * e, (J.y - an[q][1]) * e]; c.pt = an; return c; });
}
// el mismo cuadro sin el margen vacío, para el álbum, la trivia y «Te atrapó»
const fotoJefe = (zz, k) => cache('jfoto' + zz + k, () => {
  const f = cuadroJefe(zz, 'quieto', k), w = f.width, h = f.height, d = f.getContext('2d').getImageData(0, 0, w, h).data; let a = w, b = h, c = 0, e = 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3]) { a = min(a, i); c = max(c, i); b = min(b, j); e = max(e, j); }
  const r = mk(c - a + 1, e - b + 1); r.getContext('2d').drawImage(f, -a, -b); r.ax = f.ax - a; r.ay = f.ay - b; r.nw = r.width; r.nh = r.height; return r;
});
// se dibujan de a uno mientras el gato se acerca, así no hay tirones al empezar
const PARTIDO = [.76, .56]; // tamaños del que se parte en dos
const escJefe = zz => BOSS[zz][0] === 'quiz' && H < 260 ? .76 : 1; // en horizontal, el cuadro de la pregunta le taparía la cara
let jefeListo = -1; // solo quedan en memoria los cuadros del jefe de turno: los 50 juntos pesan más de 300 MB
function sueltaJefes(zz) { for (const k of [...SC.keys()]) { const m = /^jart(\d+)/.exec(k); if (m && +m[1] !== zz) SC.delete(k); } for (const n in JEFE_ART) if (+n !== zz) JEFE_ART[n].listo = JEFE_ART[n].cola0 = null; jefeListo = zz; }
function prepararJefe(zz) { const J = JEFE_ART[zz]; if (!J) return; if (jefeListo !== zz) sueltaJefes(zz); if (J.listo || (J.turno = !J.turno)) return; /* uno sí y uno no: cada cuadro cuesta unos 5 ms */ const L = J.cola0 || (J.cola0 = [escJefe(zz), ...(BOSS[zz][0] === 'splitter' ? PARTIDO : [])].flatMap(e => Object.entries(J.anim).flatMap(([n, a]) => Array.from({ length: a[0] }, (_, k) => [n, k, e])))), q = L.shift(); if (q) { cuadroJefe(zz, ...q); flipX(cuadroJefe(zz, ...q, J.letras ? 1 : 0)); } else J.listo = true; }
function animJefe(b) {
  const J = JEFE_ART[b.z], g0 = n => J.atq[n] || Object.values(J.atq)[0];
  if (b.dead) return 'derrota'; if (b.dolor > 0) return 'golpe'; if (b.roar > 0) return 'furia'; if (b.flee) return 'salto'; if (b.stun > 0) return 'mareo';
  if (b.st === 'enter') return b.drop ? 'salto' : 'camina'; if (b.st === 'intro') return b.tm > .5 && b.tm < 1.4 ? 'furia' : 'quieto';
  if (b.st === 'in' || b.st === 'hop') return 'salto'; if (b.ask) return 'pregunta';
  if (b.cast) return 'av_' + g0(b.cast.n); if (b.sigue > 0) return 'at_' + g0(b.gesto);
  return { walk: 'camina', tele: 'carga', dash: 'corre', thrust: 'corre', leap: 'salto', pass: 'rasante', swoop: b.h > 40 && b.tm < .3 ? 'sube' : 'picada' }[b.st] || 'quieto';
}
function moverJefe(b, dt) {
  if (!JEFE_ART[b.z]) return; b.dolor = max(0, (b.dolor || 0) - dt); b.sigue = max(0, (b.sigue || 0) - dt);
  if (b.cast) { b.gesto = b.cast.n; b.sigue = .38; } // el gesto sigue un poco después de soltar el tiro
  const izq = b.type === 'guard' ? b.dir < 0 : b.type === 'serpent' && b.st !== 'hover' ? b.side > 0 : b.st === 'hop' ? b.tx < b.x : b.st === 'walk' ? b.tx < b.x : b.type === 'charger' && b.st === 'tele' ? b.x > (b.x0 + b.x1) / 2 : ['dash', 'leap'].includes(b.st) || (b.st === 'pass' && b.lined) ? b.side > 0 : b.st === 'pass' ? b.side < 0 : dist < b.x; // mira hacia donde va, no siempre al gato
  if (b.izq == null || !(b.stun > 0 || b.dead || b.dolor > 0 || b.flee)) b.izq = b.st === 'enter' || izq;
  const J = JEFE_ART[b.z]; let n = animJefe(b); if (!J.anim[n]) n = 'quieto'; if (n !== b.an) { b.an = n; b.anT = 0; } else b.anT += dt;
}
function cuadroDe(b) { const n = b.an || 'quieto', [c, s, rep] = JEFE_ART[b.z].anim[n], k = fl((b.anT || 0) / s * c); return cuadroJefe(b.z, n, rep ? k % c : min(k, c - 1), b.esc, b.izq && JEFE_ART[b.z].letras ? 1 : 0); }

/* ---------- zona de golpe: la silueta del cuadro que se está viendo ---------- */
// cuántos píxeles sólidos hay entre x0 y x1 y entre las alturas h0 y h1 (en coordenadas del mundo)
function solidoJefe(b, x0, x1, h0, h1) {
  const f = cuadroDe(b), w = f.width, h = f.height, I = f.masa; let i0 = x0 - b.x, i1 = x1 - b.x; if (b.izq) [i0, i1] = [-i1, -i0];
  i0 = clamp(rd(i0 + f.ax), 0, w); i1 = clamp(rd(i1 + f.ax) + 1, 0, w); const j0 = clamp(rd(f.ay - (h1 - b.h)), 0, h), j1 = clamp(rd(f.ay - (h0 - b.h)), 0, h); if (i1 <= i0 || j1 <= j0) return 0;
  return I[j1 * (w + 1) + i1] - I[j0 * (w + 1) + i1] - I[j1 * (w + 1) + i0] + I[j0 * (w + 1) + i0];
}
// altura de lo más alto que hay debajo del gato, o null si no hay nada
function techoJefe(b, x0, x1) { const f = cuadroDe(b); let m = 1e9; for (let x = x0; x <= x1; x++) { const i = rd((b.izq ? b.x - x : x - b.x) + f.ax), y = i >= 0 && i < f.width ? f.techo[i] : -1; if (y >= 0) m = min(m, y); } return m < 1e9 ? b.h + f.ay - m : null; }
// borde sólido hacia un lado, a la altura del gato
function bordeJefe(b, lado, h0, h1) { for (let d = 60; d > -30; d--) { const x = b.x + lado * d; if (solidoJefe(b, x, x, h0, h1) > 0) return x; } return b.x; }
function puntoJefe(b, n) { const p = cuadroDe(b).pt[n] || cuadroDe(b).pt.boca; return [b.x + (b.izq ? -p[0] : p[0]), b.h + p[1]]; }
function medidaJefe(zz, e) { const f = cuadroJefe(zz, 'quieto', 0, e), t0 = f.techo; let a = 1e9, c = -1e9, m = 1e9; t0.forEach((y, i) => { if (y >= 0) { a = min(a, i); c = max(c, i); m = min(m, y); } }); return { w: 2 * max(f.ax - a, c - f.ax), hh: f.ay - m }; }

/* ---------- ojos, iguales en todos para que parezcan de la misma familia ---------- */
function ojoJefe(D, x, y, e, iris = '#ffd23a', L0 = INK) {
  if (D.esc !== 1) { x *= D.esc; y *= D.esc; return D.entero(() => ojoJefe(D, x, y, e, iris, L0)); }
  x = rd(x); y = rd(y); const K = 'golpe mareo cerrado'.includes(e) ? L0 : INK; // L0: color de la línea sobre pelaje oscuro
  if (e === 'mareo') { D.linea(x - 2, y - 2, x + 2, y + 2, K); D.linea(x + 2, y - 2, x - 2, y + 2, K); return; }
  if (e === 'golpe') { D.linea(x - 2, y - 2, x + 1, y, K); D.linea(x + 1, y, x - 2, y + 2, K); return; }
  if (e === 'cerrado') { D.linea(x - 2, y, x + 2, y, K); D.punto(x - 2, y - 1, K); D.punto(x + 2, y - 1, K); return; }
  D.caja(x - 2, y - 1, 5, 4, e === 'furia' ? '#ffe0d0' : '#fff'); D.caja(x, y - 1, 3, 4, e === 'furia' ? '#ff4a3a' : iris); D.caja(x + 1, y, 1, 3, K); D.punto(x, y - 1, '#fff');
  D.linea(x - 3, y - 3, x + 3, y - 1, K); D.linea(x - 3, y - 2, x + 1, y - 1, K); D.linea(x - 1, y + 3, x + 2, y + 3, K);
}

/* ============ 0 · Gran Tanuki: sombrero de paja, panza de tambor y botella, como las estatuas de Shigaraki ============ */
(() => {
  const PELO = '#9a6a42', OSC = '#4e3226', CREMA = '#f3dfb4', PAJA = '#e6bd5e';
  const base = { y: 0, inc: 0, boca: 0, ojo: 'abierto', cola: 0, md: [21, -20], mi: [-20, -17], pd: [0, 0], pi: [0, 0], som: 0, panza: 0, hoja: 0 }, p = o => ({ ...base, ...o }), O = u => sin(u * 2 * PI);
  JEFE_ART[0] = {
    w: 92, h: 92, x: 44, y: 87, atq: { lob: 'tiro', rain: 'lluvia', wave: 'tambor' },
    anim: {
      quieto: [6, 1.1, 1, u => p({ y: rd(O(u) * .9), cola: O(u) * .5, md: [21, -20 + O(u)], ojo: u > .8 ? 'cerrado' : 'abierto' })],
      camina: [8, .56, 1, u => p({ y: -abs(O(u)) * 2, inc: 2, cola: O(u), pd: [O(u) * 6, -max(0, cos(u * 2 * PI)) * 5], pi: [-O(u) * 6, -max(0, -cos(u * 2 * PI)) * 5], md: [19 - O(u) * 4, -20], mi: [-18 - O(u) * 3, -17] })],
      av_tiro: [5, .42, 0, u => p({ inc: -4 * u, y: 2 * u, md: [21 + 5 * u, -20 - 32 * u], mi: [-19, -16], hoja: 1, cola: -u, pd: [2 * u, 0] })],
      at_tiro: [4, .24, 0, u => p({ inc: 6 - 3 * u, y: 1, md: [36 - 10 * u, -33 + 12 * u], mi: [-22, -21 + 3 * u], boca: 1 - u * .6, cola: 1 - u, pd: [3, 0], pi: [-2, 0] })],
      av_lluvia: [5, .42, 0, u => p({ y: 3 * u, md: [21 - 3 * u, -20 + 3 * u], mi: [-20, -17 + 3 * u], ojo: u > .4 ? 'cerrado' : 'abierto', cola: -u })],
      at_lluvia: [4, .24, 0, u => p({ y: -3 + u * 2, md: [21, -56 + 4 * u], mi: [-20, -54 + 4 * u], boca: 1, som: -4 + 3 * u, cola: 1, hoja: 1 })],
      av_tambor: [5, .42, 0, u => p({ y: -2 * u, inc: -2 * u, md: [21 + 5 * u, -20 - 16 * u], mi: [-20 - 5 * u, -17 - 18 * u], panza: u, cola: -u })],
      at_tambor: [4, .24, 0, u => p({ y: 3 - 2 * u, md: [10 + 9 * u, -17 - 2 * u], mi: [-9 - 9 * u, -16], panza: -1 + u, boca: 1 - u * .5, cola: O(u), som: -3 * (1 - u) })],
      golpe: [4, .4, 0, u => p({ inc: -7 + 5 * u, y: 1, md: [25, -34 + 8 * u], mi: [-25, -31 + 8 * u], ojo: 'golpe', boca: .8, som: -6 * sin(u * PI), cola: 1 - u })],
      furia: [6, .36, 1, u => p({ y: -1 + O(u), md: [25, -45 + O(u) * 3], mi: [-24, -43 - O(u) * 3], ojo: 'furia', boca: 1, som: -2, cola: O(u) * 1.4 })],
      salto: [2, .3, 0, u => p({ y: -3, md: [23, -38], mi: [-23, -36], pd: [2, -3], pi: [-2, -2], boca: .5, som: -3 * u, cola: 1 })],
      mareo: [6, .8, 1, u => p({ y: 3, inc: O(u) * 4, md: [20, -8], mi: [-20, -8], pd: [5, 0], pi: [-4, 0], ojo: 'mareo', boca: .35, som: 1, cola: -.8, lengua: 1 })],
      derrota: [6, .5, 0, u => p({ y: 3 + u, inc: -5 * u, md: [24, -20 + 14 * u], mi: [-23, -18 + 12 * u], pd: [6, -3 * u], pi: [-3, -3 * u], ojo: 'mareo', boca: 1 - .5 * u, som: -13 * sin(u * PI) - 3, cola: -1, lengua: 1 })]
    },
    dibuja(D, q) {
      const X = 44, G = 86, y = q.y, cx = X + q.inc * .4, cy = G - 20 + y, hx = X + 3 + q.inc, hy = G - 42 + y, hd = [cx + 13, cy - 8], hi = [cx - 14, cy - 7], md = [X + q.md[0], G + q.md[1] + y * .5], mi = [X + q.mi[0], min(G - 17, G + q.mi[1] + y * .5)];
      D.adorno(() => { const a = q.cola; D.tira([[cx - 11, G - 10, 5], [cx - 21, G - 11 - a * 2, 7.5], [cx - 29, G - 20 - a * 5, 7], [cx - 30, G - 31 - a * 6, 3]], PELO, { tex: (i, j, n) => { const v = G - 14 - a * 4 - j; return v > 13 || (v > 4 && v < 8) ? tonos(OSC)[n] : null; } }); }); // cola gorda y anillada
      // brazo de atrás con la botella
      const ci = codo(hi, mi, 11, 11, 1); D.tira([[...hi, 5], [...ci, 4.4], [...mi, 4]], PELO); D.adorno(() => { D.linea(mi[0], mi[1] + 1, mi[0] - 1, mi[1] + 5, '#d8432f'); D.ovalo(mi[0] - 1, mi[1] + 11, 5.5, 5.5, '#f0ead8'); D.tira([[mi[0] - 1, mi[1] + 6, 2.4], [mi[0] - 1, mi[1] + 4, 2]], '#f0ead8'); D.linea(mi[0] - 5, mi[1] + 9, mi[0] + 3, mi[1] + 9, '#3f66c4'); D.caja(mi[0] - 3, mi[1] + 11, 4, 3, '#3f66c4'); D.caja(mi[0] - 2, mi[1] + 12, 2, 1, '#f0ead8'); }); D.ovalo(mi[0], mi[1], 4, 3.8, OSC);
      for (const [s, o] of [[-1, q.pi], [1, q.pd]]) { const fx = X + s * 9 + o[0], fy = G - 3 + o[1]; D.tira([[cx + s * 8, cy + 10, 6.5], [fx, fy - 2, 5]], PELO); D.tira([[fx - 2, fy, 3.4], [fx + 5, fy, 3.4]], OSC); D.punto(fx + 7, fy + 1, PELO); D.punto(fx + 4, fy + 2, PELO); }
      const pn = q.panza; D.ovalo(cx, cy, 17.5 + pn * .8, 17, PELO); D.ovalo(cx + 2, cy + 2 - pn, 13 + pn * 1.2, 12.5 + pn * .6, CREMA); D.caja(cx + 3, cy + 7, 2, 1, dk(CREMA, .45)); D.linea(cx - 5, cy - 4, cx - 2, cy - 6, '#fff8e6'); // panza de tambor
      // cabeza
      for (const s of [-1, 1]) { D.ovalo(hx + s * 10, hy - 8, 4.5, 5, PELO); D.ovalo(hx + s * 10, hy - 7, 2.4, 3, OSC, { sinBorde: 1 }); }
      D.poli([[hx - 13, hy - 2], [hx - 19, hy + 6], [hx - 13, hy + 7], [hx - 14, hy + 11], [hx - 3, hy + 10]], PELO, { sinBorde: 1 }); D.poli([[hx + 13, hy - 2], [hx + 18, hy + 6], [hx + 13, hy + 7], [hx + 13, hy + 11], [hx + 4, hy + 10]], PELO, { sinBorde: 1 });
      D.ovalo(hx, hy, 15, 11.5, PELO); D.ovalo(hx + 2, hy + 6, 11, 5, CREMA, { sinBorde: 1, solo: 1 });
      D.ovalo(hx - 6, hy + 1, 5.5, 4.4, OSC, { sinBorde: 1, rot: -.5 }); D.ovalo(hx + 9, hy + 1, 5, 4.4, OSC, { sinBorde: 1, rot: .5, solo: 1 }); // antifaz
      D.tira([[hx - 9, hy - 5, 1.2], [hx - 4, hy - 5, 1.2]], CREMA, { sinBorde: 1 }); D.tira([[hx + 7, hy - 5, 1.2], [hx + 11, hy - 4, 1.2]], CREMA, { sinBorde: 1 });
      ojoJefe(D, hx - 5, hy + 1, q.ojo); ojoJefe(D, hx + 8, hy + 1, q.ojo); if (q.ojo !== 'abierto' && q.ojo !== 'furia') for (const s of [-5, 8]) { const c = '#fff4d8', a = rd(hx + s), b = rd(hy + 1); if (q.ojo === 'cerrado') D.linea(a - 2, b, a + 2, b, c); else if (q.ojo === 'golpe') { D.linea(a - 2, b - 2, a + 1, b, c); D.linea(a + 1, b, a - 2, b + 2, c); } else { D.linea(a - 2, b - 2, a + 2, b + 2, c); D.linea(a + 2, b - 2, a - 2, b + 2, c); } }
      const bo = q.boca * 5; if (bo > 1) { D.ovalo(hx + 3, hy + 9 + bo * .3, 4.5, 1.5 + bo * .6, '#7a2030', { plano: 1 }); D.caja(hx + 1, hy + 10 + bo * .5, 4, 2, '#ff8a9a'); D.punto(hx, hy + 9, '#fff'); D.punto(hx + 6, hy + 9, '#fff'); }
      D.ovalo(hx + 3, hy + 5, 5.5, 3.6, '#fff0cc'); D.tira([[hx + 2, hy + 3, 1.5], [hx + 4, hy + 3, 1.5]], INK, { plano: 1, sinBorde: 1 }); D.punto(hx + 2, hy + 2, '#a89ab0'); if (bo <= 1) { D.linea(hx + 3, hy + 5, hx + 3, hy + 7, OSC); D.linea(hx, hy + 8, hx + 6, hy + 8, OSC); } if (q.lengua) D.caja(hx + 4, hy + 9, 3, 4, '#ff8a9a');
      // sombrero de paja y hojita mágica
      const sy = hy - 7 + q.som; D.adorno(() => { D.tira([[hx - 21, sy + 1, 1.2], [hx, sy + 2.5, 1.8], [hx + 23, sy + 1, 1.2]], '#b8883a'); D.poli([[hx - 22, sy + 1], [hx - 8, sy - 7], [hx + 1, sy - 12], [hx + 10, sy - 7], [hx + 24, sy + 1]], PAJA); D.solido = 1; D.poli([[hx - 11, sy], [hx - 6, sy - 7], [hx + 1, sy - 11], [hx + 8, sy - 7], [hx + 13, sy]], PAJA, { sinBorde: 1 }); D.solido = 0; for (const k of [-14, -7, 0, 7, 14]) D.linea(hx + 1 + k * .15, sy - 9, hx + 1 + k * 1.1, sy - 1, k > 0 ? '#c4983e' : '#cfa348'); D.linea(hx - 12, sy - 5, hx + 14, sy - 5, '#c4983e'); D.tira([[hx + 9, sy - 6, 1.6], [hx + 12, sy - 10, 3], [hx + 16, sy - 15, .6]], '#5fc45a'); D.linea(hx + 9, sy - 6, hx + 14, sy - 13, '#c8f0a0'); });
      // brazo de adelante
      const cd = codo(hd, md, 11, 11, q.md[1] < -30 ? 1 : -1); D.tira([[...hd, 5], [...cd, 4.4], [...md, 4]], PELO); D.ovalo(md[0], md[1], 4.2, 4, OSC); if (q.hoja) D.adorno(() => { D.tira([[md[0] + 1, md[1] - 4, 1.4], [md[0] + 2, md[1] - 9, 3.6], [md[0] + 6, md[1] - 16, .6]], '#5fc45a'); D.linea(md[0] + 1, md[1] - 3, md[0] + 5, md[1] - 14, '#c8f0a0'); });
      return { cabeza: [hx + 1, sy - 12], boca: [hx + 6, hy + 8], mano: md };
    }
  };
})();

/* ============ 15 · Caimán del Pantano: hocico ancho, ojos salidos, placas en el lomo y cola con cresta ============ */
(() => {
  const PIEL = '#5a8a48', OSC = '#3c6636', PANZA = '#d9dc9a', PLACA = '#365a34';
  const base = { y: 0, lomo: 0, man: .06, cab: 0, ojo: 'abierto', paso: null, cola: [0, 0, 0], estira: 0 }, p = o => ({ ...base, ...o }), O = (u, f = 0) => sin((u + f) * 2 * PI), olas = (u, a) => [O(u) * a, O(u, -.18) * a * 1.4, O(u, -.36) * a * 1.8];
  JEFE_ART[15] = {
    w: 126, h: 72, x: 58, y: 67, atq: { wave: 'coleta', pillars: 'ruge' },
    anim: {
      quieto: [6, 1.2, 1, u => p({ y: O(u) * .6, cola: olas(u, 2), man: .06 + max(0, O(u)) * .05, ojo: u > .8 ? 'cerrado' : 'abierto' })],
      camina: [8, .5, 1, u => p({ y: -abs(O(u)), paso: u, cola: olas(u, 4), cab: O(u) * .05 })],
      corre: [6, .28, 1, u => p({ y: -2 - abs(O(u)) * 3, paso: u, cola: olas(u, 5), man: .42 + O(u) * .2, cab: .04, estira: 1, ojo: 'furia' })],
      carga: [5, .5, 0, u => p({ y: 2 * u, lomo: 3 * u, cola: [-2 * u, -8 * u, -15 * u], man: .1 + .55 * u, cab: .22 * u, estira: -1 * u, ojo: 'furia' })],
      av_coleta: [5, .42, 0, u => p({ y: u, cola: [-6 * u, -18 * u, -34 * u], cab: -.08 * u, man: .1, lomo: 2 * u })],
      at_coleta: [4, .22, 0, u => p({ cola: [2, 3 - 3 * u, 5 - 5 * u], man: .5 - .4 * u, cab: .12 - .12 * u, y: -2 * (1 - u) })],
      av_ruge: [5, .42, 0, u => p({ cab: .5 * u, man: .06, lomo: 2 * u, cola: [-3 * u, -8 * u, -8 * u], ojo: u > .3 ? 'cerrado' : 'abierto' })],
      at_ruge: [4, .24, 0, u => p({ cab: .3 - .25 * u, man: .85 - .5 * u, cola: [-4, -10 + 6 * u, -14 + 10 * u], ojo: 'furia' })],
      golpe: [4, .4, 0, u => p({ y: -3 * sin(u * PI), cab: .35 - .3 * u, man: .5 - .3 * u, ojo: 'golpe', cola: [-5, -12 + 6 * u, -22 + 14 * u], lomo: 3 - 3 * u })],
      furia: [6, .36, 1, u => p({ cab: .26 + O(u) * .06, man: .75 + O(u) * .12, ojo: 'furia', cola: [-5, -14, -22 + O(u) * 8], lomo: 2 })],
      salto: [3, .5, 0, u => p({ y: -2, cab: .15 - .2 * u, man: .45, estira: 1, aire: 1, cola: [3 - 6 * u, 6 - 14 * u, 8 - 20 * u], ojo: 'furia' })],
      mareo: [6, .8, 1, u => p({ y: 2, echado: 1, cab: -.02 + O(u) * .05, man: .3 + O(u) * .05, ojo: 'mareo', cola: [2, 3, 3 + O(u) * 2], lengua: 1 })],
      derrota: [6, .5, 0, u => p({ y: 2, echado: 1, cab: .3 * (1 - u), man: .7 - .4 * u, ojo: 'mareo', cola: [-6 + 8 * u, -16 + 19 * u, -28 + 31 * u], lengua: 1 })]
    },
    dibuja(D, q) {
      const X = 56, G = 66, y = q.y, e = q.estira * 3, A = [X - 17 - e, G - 11 + y], M = [X - 2, G - 13 + y - q.lomo], N = [X + 14 + e, G - 13 + y], c = q.cola;
      const T0 = [[A[0] + 2, A[1], 7], [A[0] - 9, A[1] + 1 + c[0], 5.4], [A[0] - 20, A[1] + 3 + c[1], 3.8], [A[0] - 30, A[1] + 5 + c[2], 2.2], [A[0] - 36, A[1] + 5 + c[2] * 1.12, 1]].map(([a, b, r]) => [a, min(b, G - r), r]);
      // patas: cadera, rodilla y pie con uñas
      const pata = (hx, hy, f, lej) => {
        let dx = 0, dy = 0; if (q.paso != null) { const u = (q.paso + f) % 1; dx = u < .5 ? 7 - u * 28 : -7 + (u - .5) * 28; dy = u < .5 ? 0 : -sin((u - .5) * 2 * PI) * 5; } if (q.aire) { dx = hx < X ? -8 : 7; dy = -3; } if (q.echado) { dx = hx < X ? -7 : 7; dy = 0; }
        const col = lej ? OSC : PIEL, s = [hx + dx, G - 2 + dy], r = codo([hx, hy], s, 6, 7, hx < X ? -1 : 1); r[1] = min(r[1], G - 4); D.tira([[hx, hy, lej ? 4 : 5], [...r, 3.6], [...s, 2.4]], col); D.tira([[s[0] - 1, s[1], 1.9], [s[0] + 5, s[1] + .3, 1.6]], col); for (const k of [3, 5, 7]) D.punto(s[0] + k, s[1] + 2, '#f4ecd8');
      };
      pata(A[0] + 6, A[1] + 2, .5, 1); pata(N[0] + 2, N[1] + 2, 0, 1);
      const banda = (i, j, n) => j > G - 9 + y && n === 2 ? '#a9b070' : (i + (j >> 1)) % 11 < 3 && n < 2 ? tonos(OSC)[n] : null;
      // cresta de la cola: adorno, igual que la punta
      D.adorno(() => { for (let k = 0; k < 4; k++) for (let h = 0; h < 3; h++) { const a = T0[k], b = T0[k + 1], u = h / 3, x = lerp(a[0], b[0], u), yy = lerp(a[1], b[1], u), r = lerp(a[2], b[2], u); D.poli([[x + 3, yy - r + 2], [x - 1.5, yy - r - 3.4], [x - 3, yy - r + 2]], PLACA, { sinBorde: 1 }); } D.tira(T0.slice(2), PIEL, { tex: banda }); }); D.tira(T0.slice(0, 3), PIEL, { tex: banda, sinBorde: 1 });
      const lomo = [[...A, 7.5], [...M, 9], [...N, 8]]; for (let k = 0; k < 9; k++) { const u = k / 8 * 2, a = lomo[min(1, fl(u))], b = lomo[min(1, fl(u)) + 1], v = u - min(1, fl(u)), x = lerp(a[0], b[0], v), yy = lerp(a[1], b[1], v) - lerp(a[2], b[2], v); D.poli([[x - 3, yy + 3], [x - 1.5, yy - 2.6], [x + 3, yy + 3]], PLACA, { sinBorde: 1 }); }
      D.tira(lomo, PIEL, { tex: (i, j, n) => j > G - 8 + y ? tonos(PANZA)[j > G - 6 + y ? 2 : 1] : j > G - 17 + y && (i * 3 + j * 5) % 13 === 0 ? OSC : (i + (j >> 1)) % 14 < 4 && n < 2 ? tonos(OSC)[max(1, n)] : null });
      for (let k = 0; k < 6; k++) D.caja(A[0] + 3 + k * 5, G - 17 + y - q.lomo * .6 + (k & 1), 2, 1, tonos(PIEL)[0]);
      pata(A[0] - 1, A[1] + 1, 0); pata(N[0] - 5, N[1] + 2, .5);
      // cabeza: las dos mandíbulas giran alrededor de la misma articulación
      const J0 = [N[0] + 8, N[1] + 1], up = q.cab + q.man * .72, dn = q.cab - q.man * .34, r2 = (a, dx, dy) => [J0[0] + dx * cos(a) + dy * sin(a), J0[1] - dx * sin(a) + dy * cos(a)];
      D.tira([[...N, 7.6], [J0[0], J0[1] - 1, 7]], PIEL);
      if (q.man > .15) D.poli([r2(up, 2, 1), r2(up, 28, 2), r2((up + dn) / 2, 15, 3), r2(dn, 27, 4), r2(dn, 2, 5)], '#a8323e', { plano: 1, sinBorde: 1 });
      if (q.lengua) D.adorno(() => { const a = r2(dn, 14, 3), b = r2(dn, 29, 4); D.tira([[...a, 1.8], [...b, 2], [b[0] + 2, min(G - 2, b[1] + 4), 1.8]], '#ff8a9a'); });
      D.tira([[...r2(dn, 0, 5), 3.6], [...r2(dn, 14, 5.6), 2.8], [...r2(dn, 27, 5), 2.3]], PANZA, { tex: (i, j, n) => n === 2 ? '#a9b070' : null }); for (let k = 7; k < 28; k += 4) { const a = r2(dn, k, 2.2); D.punto(...a, '#fff'); D.punto(a[0], a[1] - 1, '#fff'); }
      D.tira([[...r2(up, -1, -2), 6.5], [...r2(up, 9, -1.6), 5], [...r2(up, 19, -.6), 4], [...r2(up, 27, -.8), 4.2]], PIEL, { tex: (i, j, n) => n < 2 && (i * 5 + j * 3) % 17 === 0 ? OSC : null }); for (let k = 8; k < 31; k += 4) { const a = r2(up, k, 4); D.punto(...a, '#fff'); D.punto(a[0], a[1] + 1, '#fff'); }
      const nz = r2(up, 28, -4.6); D.ovalo(nz[0], nz[1], 2.6, 2, PIEL, { sinBorde: 1 }); D.punto(nz[0] + 1, nz[1], INK);
      const oj = r2(up, 3, -8); D.ovalo(oj[0], oj[1], 5, 4.6, PIEL); ojoJefe(D, oj[0] + 1, oj[1] - 1, q.ojo); D.linea(...r2(up, 9, -5), ...r2(up, 13, -5), tonos(PIEL)[0]);
      return { cabeza: [oj[0], oj[1] - 5], boca: r2(q.cab, 26, 2), mano: r2(q.cab, 26, 2) };
    }
  };
})();

/* ============ 40 · Cóndor de los Andes: collar blanco, cabeza pelada con cresta, paneles blancos y plumas como dedos ============ */
(() => {
  const NEG = '#3a3450', NEG2 = '#292340', BLA = '#f4f2ee', CARA = '#c9705e', CARA2 = '#a84c48', PICO = '#ecdcb0', PATA = '#b8b4bc';
  const base = { y: 0, ala: 0, abre: 1, cab: [0, 0], pico: 0, ojo: 'abierto', garra: 0, inc: 0, cola: 0 }, p = o => ({ ...base, ...o }), O = (u, f = 0) => sin((u + f) * 2 * PI);
  // aleteo: baja con fuerza y sube plegada
  const aleteo = (u, a = 1) => ({ ala: cos(u * 2 * PI) * a, abre: u > .5 ? .72 + abs(u - .75) * 1.1 : 1, y: O(u) * 2.2 });
  JEFE_ART[40] = {
    w: 124, h: 116, x: 60, y: 82, atq: { drop3: 'plumas', fan: 'chilla' },
    anim: {
      quieto: [10, .9, 1, u => p({ ...aleteo(u, .85), cab: [0, O(u, .2)], cola: O(u) })],
      av_plumas: [5, .42, 0, u => p({ ala: .5 + .6 * u, abre: 1, garra: u * .5, cab: [-2 * u, 2 * u], y: -2 * u })],
      at_plumas: [4, .24, 0, u => p({ ala: -.9 + .5 * u, abre: 1, garra: 1 - u * .5, pico: .6 - .5 * u, cab: [1, 3], y: 1 })],
      av_chilla: [5, .42, 0, u => p({ ala: .3 + .5 * u, abre: 1 - .3 * u, cab: [-5 * u, -3 * u], inc: .12 * u, ojo: u > .5 ? 'cerrado' : 'abierto' })],
      at_chilla: [4, .24, 0, u => p({ ala: .7 - .4 * u, abre: 1.08, cab: [5 - 3 * u, 1], pico: 1 - .4 * u, inc: -.06, ojo: 'furia' })],
      sube: [4, .28, 0, u => p({ ala: 1 - 1.5 * u, abre: 1, garra: u * .6, cab: [0, 3 * u], inc: .1 })],
      picada: [4, .34, 0, u => p({ ala: .95 + .15 * u, abre: .62, garra: 1, cab: [2, 6 * u], inc: -.2 * u, pico: .7 * u, ojo: 'furia' })],
      rasante: [4, .3, 1, u => p({ ala: .18 + O(u) * .1, abre: .8, cab: [4, 2], inc: -.05, pico: .35, ojo: 'furia', tras: 1 })],
      golpe: [4, .4, 0, u => p({ ala: .5 - 1.1 * u, abre: .8, cab: [-6 + 4 * u, -4 + 3 * u], pico: .8, ojo: 'golpe', inc: .25 - .2 * u, garra: .5, suelta: 1 + u })],
      furia: [6, .36, 1, u => p({ ala: .8 + O(u) * .25, abre: 1.08, pico: .9, cab: [3, -2 + O(u)], ojo: 'furia', garra: .4, y: O(u) })],
      salto: [6, .4, 1, u => p({ ...aleteo(u, 1.05), garra: .3 })],
      mareo: [6, .8, 1, u => p({ parado: 1, ala: -.42 + O(u) * .05, abre: .62, cab: [O(u) * 3, 4 + O(u, .25)], ojo: 'mareo', pico: .4, lengua: 1, garra: .6 })],
      derrota: [6, .5, 0, u => p({ parado: 1, ala: .9 - 1.35 * u, abre: 1 - .35 * u, cab: [-4 + 6 * u, -4 + 10 * u], ojo: 'mareo', pico: 1 - .5 * u, lengua: 1, garra: .6, suelta: 1 + u })]
    },
    dibuja(D, q) {
      const X = 60, G = 81, y = G - (q.parado ? 19 : 14) + q.y * .6, C = cos(q.inc), Z = sin(q.inc), r = (dx, dy) => [X + dx * C + dy * Z, y - dx * Z + dy * C];
      // un ala: hombro, muñeca y plumas. a: -1 abajo del todo, 1 arriba del todo
      const ala = (o, a, col, k0) => {
        const an = a * 1.15 + .12, L1 = 19 * q.abre * k0, L2 = 15 * q.abre * k0, atr = q.tras ? 1.5 : .55 + (1 - abs(a)) * .55, m = [o[0] - L1 * cos(an) * atr * .55, o[1] - L1 * sin(an)], an2 = an + (a > 0 ? .1 : -.2), f = [m[0] - L2 * cos(an2) * atr * .8, m[1] - L2 * sin(an2)];
        const largo = 17 * q.abre * k0, dir = Math.atan2(f[1] - m[1], f[0] - m[0]), atras = PI; let gira = atras - dir; while (gira > PI) gira -= 2 * PI; while (gira < -PI) gira += 2 * PI;
        for (let k = 0; k < 6; k++) { const u = (k + .5) / 6, a0 = lerp(o[0] - 3, m[0], u), b0 = lerp(o[1], m[1], u), l = (14 + u * 4) * k0 * min(1, q.abre + .1), h = atras + gira * -.12 * u, bx = a0 + cos(h) * l, by = b0 + sin(h) * l + 2; D.tira([[a0, b0, 3], [lerp(a0, bx, .75), lerp(b0, by, .75), 2.6], [bx, by, 1.2]], col); if (col === NEG) D.tira([[lerp(a0, bx, .12), lerp(b0, by, .12), 1.8], [lerp(a0, bx, .62), lerp(b0, by, .62), 2]], BLA, { sinBorde: 1 }); }
        for (let k = 5; k >= 0; k--) { const u = k / 5, h = dir + gira * (u * .8 - .06), l = largo * 1.1 * (1 - u * .2), s = [lerp(f[0], m[0], u * .8), lerp(f[1], m[1], u * .8)], e = [s[0] + cos(h) * l, s[1] + sin(h) * l]; D.tira([[...s, 2.6], [lerp(s[0], e[0], .7), lerp(s[1], e[1], .7), 2], [...e, .9]], col); }
        D.tira([[...o, 4.6], [...m, 3.4], [...f, 2.2]], col);
      };
      const hom = r(6, -4); D.adorno(() => ala([hom[0] + 5, hom[1] - 1], q.ala * .94 + .05, NEG2, .9));
      D.adorno(() => { for (const k of [-1, 0, 1, 2]) D.tira([[...r(-13, 1), 3], [...r(-26, 1 + k * 2.6 + q.cola), 2.2], [...r(-30, 1 + k * 3 + q.cola), 1]], NEG); }); // cola en abanico
      // patas: recogidas al volar, abiertas al caer
      const g0 = q.garra; for (const s of [1, 0]) { const a = r(-3 + s * 7, 6), b = q.parado ? [a[0] + 1 + s, G - 1] : [a[0] - 4 + g0 * 9, min(G - 1, a[1] + 3 + g0 * 5)], m = [(a[0] + b[0]) / 2 - 1, (a[1] + b[1]) / 2 - 1]; D.tira([[...a, 3.4], [...m, 2.4]], NEG); D.tira([[...m, 1.3], [...b, 1.2]], PATA); for (const k of g0 > .2 ? [-1, 1, 3] : [0, 2]) { D.linea(b[0], b[1], b[0] + k + 1, b[1] + 1, PATA); D.punto(b[0] + k + 1, min(G, b[1] + 2), INK); } }
      D.tira([[...r(-14, 1), 5], [...r(-3, 0), 8.5], [...r(8, -1), 8.5]], NEG, { tex: (i, j, n) => n === 1 && (i * 2 + j * 3) % 9 === 0 ? '#4c4568' : null });
      // cuello, collar de plumón y cabeza
      const c0 = r(14, -6), H = r(24 + q.cab[0], -11 + q.cab[1]); D.tira([[...c0, 4.4], [H[0] - 2, H[1] + 1, 3.6]], CARA2); for (const [k, v, s] of [[-2, 5, 4], [3, 3.5, 3.8], [-4, 0, 4], [0, -3.5, 3.6], [2, 0, 4.2]]) D.ovalo(c0[0] + k, c0[1] + v, s, s * .9, BLA, { sinBorde: k === 2 });
      const pa = q.pico * .55, k0 = [H[0] + 4, H[1] + 1]; if (q.lengua) D.adorno(() => D.tira([[k0[0] + 1, k0[1] + 2, 1.2], [k0[0] + 5, k0[1] + 6, 1.4]], '#ff8a9a'));
      D.tira([[k0[0], k0[1] + 1.4, 1.8], [k0[0] + 6 * cos(pa), k0[1] + 2 + 7 * sin(pa), 1.1]], '#c8b078'); D.tira([[...k0, 2.6], [k0[0] + 6, k0[1] - pa * 2, 2.3], [k0[0] + 9, k0[1] + 1.4 - pa * 2, 1.6], [k0[0] + 9, k0[1] + 3.6 - pa * 2, .8]], PICO); D.punto(k0[0] + 3, k0[1] - 1, INK);
      D.ovalo(H[0], H[1], 5.6, 5, CARA); D.adorno(() => D.tira([[H[0] + 1, H[1] - 5, 1.2], [H[0] + 4, H[1] - 5.4, 1.9], [H[0] + 6, H[1] - 3, 1.2]], CARA2)); D.linea(H[0] - 5, H[1] + 2, H[0] - 2, H[1] + 4, CARA2); ojoJefe(D, H[0] + 1, H[1], q.ojo);
      D.adorno(() => { ala(hom, q.ala, NEG, 1); if (q.suelta) for (const [a, b, e] of [[-24, -24, 1], [18, -26, -1], [-34, -8, 1]]) { const v = q.suelta - 1, fx = X + a - e * v * 8, fy = y + b + v * 12, d = e * (4 - v * 6); D.tira([[fx - 5, fy + d, .5], [fx, fy, 1.7], [fx + 5, fy - d, .4]], NEG); D.linea(fx - 5, fy + d, fx + 2, fy - d * .4, PATA); } }); // plumas que se le vuelan
      return { cabeza: [H[0] - 1, H[1] - 6], boca: [k0[0] + 8, k0[1] + 1], mano: r(2, 10) };
    }
  };
})();
