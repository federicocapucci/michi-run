'use strict';
/* ============ Michi Run · núcleo: utilidades, dibujo pixel-art, fuente ============ */
const $ = id => document.getElementById(id);
const { sin, cos, abs, min, max, PI, sqrt, hypot } = Math, fl = Math.floor, rd = Math.round, ce = Math.ceil;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const rand = Math.random, pick = a => a[fl(rand() * a.length)];
const C = $('world'), ctx = C.getContext('2d');
// g = contexto de dibujo actual. W×H = tamaño lógico. GY = línea del suelo. CX = x de la mascota.
let g = ctx, W = 360, H = 204, GY = 164, CX = 80, PS = 3;

/* ---- azar con semilla (para que cada edificio se dibuje siempre igual) ---- */
function RNG(seed) {
  let s = (seed >>> 0) || 1;
  const f = () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  f.i = (a, b) => a + fl(f() * (b - a + 1));
  f.pick = a => a[fl(f() * a.length)];
  f.chance = p => f() < p;
  return f;
}

/* ---- color ---- */
const _rgb = {};
function rgb(c) {
  let v = _rgb[c];
  if (!v) { let h = c.slice(1); if (h.length === 3) h = h.replace(/./g, '$&$&'); v = _rgb[c] = [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  return v;
}
const hex = (r, gg, b) => '#' + ((1 << 24) | (clamp(rd(r), 0, 255) << 16) | (clamp(rd(gg), 0, 255) << 8) | clamp(rd(b), 0, 255)).toString(16).slice(1);
const _mix = new Map();
function mix(a, b, t) {
  const k = a + b + t; let v = _mix.get(k);
  if (!v) { const x = rgb(a), y = rgb(b); v = hex(lerp(x[0], y[0], t), lerp(x[1], y[1], t), lerp(x[2], y[2], t)); _mix.set(k, v); }
  return v;
}
const INK = '#2b1838', CREAM = '#fff4d8', GOLD = '#ffcf42';
const dk = (c, t = .25) => mix(c, '#1c1136', t), lt = (c, t = .25) => mix(c, '#fff8e6', t);

/* ---- primitivas pixel-perfect ---- */
function R(x, y, w, h, c) { w = rd(w); h = rd(h); if (w <= 0 || h <= 0) return; g.fillStyle = c; g.fillRect(rd(x), rd(y), w, h); }
function P(x, y, c) { g.fillStyle = c; g.fillRect(rd(x), rd(y), 1, 1); }
// elipse rellena dentro de la caja x,y,w,h
function EB(x, y, w, h, c) {
  x = rd(x); y = rd(y); w = rd(w); h = rd(h); if (w <= 0 || h <= 0) return;
  const fn = typeof c === 'function'; if (!fn) g.fillStyle = c;
  for (let i = 0; i < h; i++) {
    const t = (i + .5) / h * 2 - 1, half = w / 2 * sqrt(max(0, 1 - t * t));
    const a = rd(x + w / 2 - half), b = rd(x + w / 2 + half);
    if (b <= a) continue;
    if (!fn) g.fillRect(a, y + i, b - a, 1);
    else for (let xx = a; xx < b; xx++) { const col = c(xx - x, i); if (col) { g.fillStyle = col; g.fillRect(xx, y + i, 1, 1); } }
  }
}
// rectángulo con color por píxel: fn(i,j) -> color o null
function RF(x, y, w, h, fn) { x = rd(x); y = rd(y); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const c = fn(i, j); if (c) { g.fillStyle = c; g.fillRect(x + i, y + j, 1, 1); } } }
// polilínea gruesa centrada
function TL(pts, c, t = 3) { const o = fl(t / 2); for (let i = 0; i + 1 < pts.length; i++) L(pts[i][0] - o, pts[i][1] - o, pts[i + 1][0] - o, pts[i + 1][1] - o, c, t); }
const E = (cx, cy, rx, ry, c) => EB(cx - rx, cy - ry, 2 * rx + 1, 2 * ry + 1, c);
function L(x0, y0, x1, y1, c, t = 1) {
  x0 = rd(x0); y0 = rd(y0); x1 = rd(x1); y1 = rd(y1); g.fillStyle = c;
  const dx = abs(x1 - x0), dy = abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx - dy, n = 0;
  for (; n < 4000; n++) {
    g.fillRect(x0, y0, t, t); if (x0 === x1 && y0 === y1) break;
    const e2 = 2 * e; if (e2 > -dy) { e -= dy; x0 += sx; } if (e2 < dx) { e += dx; y0 += sy; }
  }
}
// polígono relleno por líneas de barrido (sin suavizado)
function PG(pts, c) {
  g.fillStyle = c; let y0 = 1e9, y1 = -1e9;
  for (const p of pts) { y0 = min(y0, p[1]); y1 = max(y1, p[1]); }
  for (let y = fl(y0); y < ce(y1); y++) {
    const yc = y + .5, xs = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + (yc - a[1]) / (b[1] - a[1]) * (b[0] - a[0]));
    }
    xs.sort((p, q) => p - q);
    for (let i = 0; i + 1 < xs.length; i += 2) { const xa = rd(xs[i]), xb = rd(xs[i + 1]); if (xb > xa) g.fillRect(xa, y, xb - xa, 1); }
  }
}
// tramado en damero (para degradés pixel-art)
function DI(x, y, w, h, c, ph = 0) {
  x = rd(x); y = rd(y); g.fillStyle = c;
  for (let j = 0; j < h; j++) for (let i = (j + ph) & 1; i < w; i += 2) g.fillRect(x + i, y + j, 1, 1);
}
// degradé vertical por bandas con tramado entre bandas
function GRAD(x, y, w, h, cols, bands = 0) {
  const n = bands || max(cols.length * 3, 6);
  const col = t => { const f = t * (cols.length - 1), i = min(cols.length - 2, fl(f)); return mix(cols[i], cols[i + 1], rd((f - i) * 8) / 8); };
  const bh = h / n;
  for (let b = 0; b < n; b++) {
    const y0 = rd(y + b * bh), y1 = rd(y + (b + 1) * bh), c = col(b / (n - 1));
    R(x, y0, w, y1 - y0, c);
    if (b) { const d = min(3, fl((y1 - y0) / 2)); for (let j = 0; j < d; j++) DI(x, y0 + j, w, 1, col((b - 1) / (n - 1)), j); }
  }
}

/* ---- lienzos auxiliares ---- */
function mk(w, h) { const c = document.createElement('canvas'); c.width = max(1, ce(w)); c.height = max(1, ce(h)); return c; }
function draw(w, h, fn) { const c = mk(w, h), o = g; g = c.getContext('2d'); try { fn(c.width, c.height); } finally { g = o; } return c; }
function outline(cv, col = INK) {
  const x = cv.getContext('2d'), w = cv.width, h = cv.height, d = x.getImageData(0, 0, w, h), a = d.data, o = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) o[i] = a[i * 4 + 3] > 40 ? 1 : 0;
  const [r, gg, b] = rgb(col);
  for (let y = 0; y < h; y++) for (let xx = 0; xx < w; xx++) {
    const i = y * w + xx; if (o[i]) continue;
    if ((xx > 0 && o[i - 1]) || (xx < w - 1 && o[i + 1]) || (y > 0 && o[i - w]) || (y < h - 1 && o[i + w])) { a[i * 4] = r; a[i * 4 + 1] = gg; a[i * 4 + 2] = b; a[i * 4 + 3] = 255; }
  }
  x.putImageData(d, 0, 0); return cv;
}
// copia sin el contorno, para los adornos: el borde negro queda solo en lo que se pisa, se junta o lastima. Lo que no tenía contorno vuelve igual
function sinBorde(cv, col = INK) {
  const w = cv.width, h = cv.height, d = cv.getContext('2d').getImageData(0, 0, w, h), a = d.data, [r, gg, b] = rgb(col), fuera = [];
  const op = (x, y) => x >= 0 && y >= 0 && x < w && y < h && a[(y * w + x) * 4 + 3] > 40; let n = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (op(x, y) && (!op(x - 1, y) || !op(x + 1, y) || !op(x, y - 1) || !op(x, y + 1))) { n++; const i = (y * w + x) * 4; if (a[i] === r && a[i + 1] === gg && a[i + 2] === b) fuera.push(i); }
  if (!n || fuera.length / n < .6) return cv;
  for (const i of fuera) a[i + 3] = 0;
  let piso = true; for (let x = 0; x < w; x++) if (a[((h - 1) * w + x) * 4 + 3]) piso = false; // el contorno ocupaba la fila de abajo: se baja para que siga apoyado
  const c = mk(w, h); c.getContext('2d').putImageData(d, 0, piso ? 1 : 0); for (const k of ['ax', 'ay', 'nw', 'nh', 'pt']) if (cv[k] !== undefined) c[k] = cv[k]; return c;
}
// sprite con contorno automático. fn dibuja en una caja w×h; ancla por defecto: centro de la base.
function S(w, h, fn, o = {}) {
  // w y h pueden venir como [tamaño, margen extra]: espacio para lo que sobresale (antenas, sombreros, sogas)
  let px = 0, pt = 0; if (Array.isArray(w)) { px = w[1]; w = w[0]; } if (Array.isArray(h)) { pt = h[1]; h = h[0]; }
  const c = mk(w + 2 + 2 * px, h + 2 + pt), old = g; g = c.getContext('2d'); g.translate(1 + px, 1 + pt);
  try { fn(w, h); } finally { g.setTransform(1, 0, 0, 1, 0, 0); g = old; }
  if (o.ol !== null) outline(c, o.ol || INK);
  c.ax = (o.ax ?? fl(w / 2)) + 1 + px; c.ay = (o.ay ?? h) + 1 + pt; c.nw = w + 2; c.nh = h + 2; c.pt = pt; return c;
}
const sprW = f => f.nw ?? f.width, sprH = f => f.nh ?? f.height;
function flipX(cv) {
  if (cv._f) return cv._f;
  const c = mk(cv.width, cv.height), x = c.getContext('2d'); x.translate(cv.width, 0); x.scale(-1, 1); x.drawImage(cv, 0, 0);
  c.ax = cv.width - cv.ax; c.ay = cv.ay; c.nw = cv.nw; c.nh = cv.nh; c.pt = cv.pt; cv._f = c; return c;
}
function tinted(cv, col, al = 1) {
  const c = mk(cv.width, cv.height), x = c.getContext('2d'); x.drawImage(cv, 0, 0); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = al; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height);
  c.ax = cv.ax; c.ay = cv.ay; c.nw = cv.nw; c.nh = cv.nh; return c;
}
// dibuja un sprite anclado en x,y (base). flip = espejado
function B(s, x, y, flip) { if (!s) return; if (flip) s = flipX(s); g.drawImage(s, rd(x) - s.ax, rd(y) - s.ay); }
const SC = new Map();
function cache(key, fn) { let v = SC.get(key); if (!v) { v = fn(); SC.set(key, v); } return v; }

/* ---- fuente pixel 3×5 (con acentos) ---- */
const FONT = {};
(function () {
  const G = {
    A: '.#./#.#/###/#.#/#.#', B: '##./#.#/##./#.#/##.', C: '.##/#../#../#../.##', D: '##./#.#/#.#/#.#/##.', E: '###/#../##./#../###',
    F: '###/#../##./#../#..', G: '.##/#../#.#/#.#/.##', H: '#.#/#.#/###/#.#/#.#', I: '###/.#./.#./.#./###', J: '..#/..#/..#/#.#/.#.',
    K: '#.#/#.#/##./#.#/#.#', L: '#../#../#../#../###', M: '#...#/##.##/#.#.#/#...#/#...#', N: '#..#/##.#/#.##/#..#/#..#', O: '.#./#.#/#.#/#.#/.#.',
    P: '##./#.#/##./#../#..', Q: '.#../#.#./#.#./#.#./.###', R: '##./#.#/##./#.#/#.#', S: '.##/#../.#./..#/##.', T: '###/.#./.#./.#./.#.',
    U: '#.#/#.#/#.#/#.#/###', V: '#.#/#.#/#.#/#.#/.#.', W: '#...#/#...#/#.#.#/##.##/#...#', X: '#.#/#.#/.#./#.#/#.#', Y: '#.#/#.#/.#./.#./.#.',
    Z: '###/..#/.#./#../###', 0: '###/#.#/#.#/#.#/###', 1: '.#./##./.#./.#./###', 2: '##./..#/.#./#../###', 3: '##./..#/.#./..#/##.',
    4: '#.#/#.#/###/..#/..#', 5: '###/#../##./..#/##.', 6: '.##/#../###/#.#/###', 7: '###/..#/.#./.#./.#.', 8: '###/#.#/###/#.#/###',
    9: '###/#.#/###/..#/##.', ' ': '../../../../..', '.': '././././#', ',': '././././#/#', '!': '#/#/#/./#', '?': '##./..#/.#./.../.#.',
    ':': './#/./#/.', '-': '.../.../###/.../...', '+': '.../.#./###/.#./...', '/': '..#/..#/.#./#../#..', '·': '././#/./.', '×': '.../#.#/.#./#.#/...',
    '♥': '.#.#./#####/#####/.###./..#..', '✦': '..#../.###./#####/.###./..#..', '▶': '#../##./###/##./#..', "'": '#/#/././.', '¡': '#/./#/#/#',
    '¿': '.#./.../.#./#../.##', '(': '.#/#./#./#./.#', ')': '#./.#/.#/.#/#.', '%': '#.#/..#/.#./#../#.#', '=': '.../###/.../###/...', '_': '.../.../.../.../###',
    '◷': '.###./#.#.#/#.##./#...#/.###.', '↑': '.#./###/.#./.#./.#.', '↓': '.#./.#./.#./###/.#.', '→': '..#../...#./#####/...#./..#..', '←': '..#../.#.../#####/.#.../..#..', '✓': '....#/...#./#.#../.#.../.....', '$': '.##/##./.##/##./.#.', '#': '#.#/###/#.#/###/#.#', '"': '#.#/#.#/.../.../...', '🛡': '#####/#####/#####/.###./..#..', '🔒': '.##./#..#/####/####/####', '<': '..#/.#./#../.#./..#', '>': '#../.#./..#/.#./#..', '*': '.../#.#/.#./#.#/...', '&': '.#../#.#./.#../#.#./.#.#',
    /* griego */
    'Γ': '###/#../#../#../#..', 'Δ': '.#./.#./#.#/#.#/###', 'Θ': '.#./#.#/###/#.#/.#.', 'Λ': '.#./.#./#.#/#.#/#.#', 'Ξ': '###/.../###/.../###', 'Π': '###/#.#/#.#/#.#/#.#',
    'Σ': '###/#../.#./#../###', 'Φ': '..#../.###./#.#.#/.###./..#..', 'Ψ': '#.#.#/#.#.#/.###./..#../..#..', 'Ω': '.###./#...#/#...#/.#.#./##.##',
    /* cirílico */
    'Б': '###/#../##./#.#/##.', 'Д': '.##./.#.#/.#.#/####/#..#', 'Ж': '#.#.#/#.#.#/.###./#.#.#/#.#.#', 'И': '#..#/#..#/#.##/##.#/#..#', 'Л': '.##/#.#/#.#/#.#/#.#',
    'Ц': '#.#./#.#./#.#./####/...#', 'Ч': '#.#/#.#/###/..#/..#', 'Ш': '#.#.#/#.#.#/#.#.#/#.#.#/#####', 'Щ': '#.#.#./#.#.#./#.#.#./######/.....#', 'Ы': '#...#/#...#/##..#/#.#.#/##..#',
    'Ь': '#../#../##./#.#/##.', 'Э': '##./..#/.##/..#/##.', 'Ю': '#..#./#.#.#/###.#/#.#.#/#..#.', 'Я': '.##/#.#/.##/#.#/#.#', 'Ø': '.##.#/#..#./#.#.#/.#..#/#.##.'
  };
  for (const k in G) { const rows = G[k].split('/'); FONT[k] = { w: rows[0].length, rows: rows.map(r => [...r].map(ch => ch === '#')) }; }
  const acc = { 'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U' };
  for (const k in acc) FONT[k] = { ...FONT[acc[k]], acc: 1 };
  FONT['Ñ'] = { ...FONT.N, acc: 2 }; FONT['Ü'] = { ...FONT.U, acc: 3 }; FONT['Ç'] = { ...FONT.C, acc: 4 };
  const also = { 'Α': 'A', 'Β': 'B', 'Ε': 'E', 'Ζ': 'Z', 'Η': 'H', 'Ι': 'I', 'Κ': 'K', 'Μ': 'M', 'Ν': 'N', 'Ο': 'O', 'Ρ': 'P', 'Τ': 'T', 'Υ': 'Y', 'Χ': 'X',
    'А': 'A', 'В': 'B', 'Е': 'E', 'К': 'K', 'М': 'M', 'Н': 'H', 'О': 'O', 'Р': 'P', 'С': 'C', 'Т': 'T', 'У': 'Y', 'Х': 'X', 'Г': 'Γ', 'П': 'Π', 'Ф': 'Φ', 'З': '3' };
  for (const k in also) FONT[k] = FONT[also[k]];
  // acc: 1 agudo/circunflejo/punto · 2 tilde/breve · 3 diéresis · 4 cedilla · 5 grave
  const more = { 'À': ['A', 5], 'È': ['E', 5], 'Ì': ['I', 5], 'Ò': ['O', 5], 'Ù': ['U', 5], 'Â': ['A', 1], 'Ê': ['E', 1], 'Î': ['I', 1], 'Ô': ['O', 1], 'Û': ['U', 1], 'Å': ['A', 1], 'İ': ['I', 1],
    'Ã': ['A', 2], 'Õ': ['O', 2], 'Ğ': ['G', 2], 'Й': ['И', 2], 'Ä': ['A', 3], 'Ö': ['O', 3], 'Ë': ['E', 3], 'Ï': ['I', 3], 'Ş': ['S', 4] };
  for (const k in more) FONT[k] = { ...FONT[more[k][0]], acc: more[k][1] };
})();
/* ---- idiomas: el juego escribe en español y tr() lo pasa al idioma elegido (ver 75-i18n.js) ---- */
const I18N = {}; let LANG = 'es', trRe = null; const trCache = new Map();
function tr(s) {
  if (LANG === 'es' || typeof s !== 'string') return s; if (s.length < 3) return I18X[LANG][s] ?? s; // las cortas, solo si están enteras en la lista
  let r = trCache.get(s); if (r !== undefined) return r;
  r = trPart(s);
  if (trCache.size > 4000) trCache.clear(); trCache.set(s, r); return r;
}
/* Orden de búsqueda: frase completa (75-textos.js y 75-fichas.js), sin los símbolos de las puntas, por partes separadas con · o renglones,
   moldes con números o nombres y, recién al final, palabras sueltas. */
function trPart(s) {
  const D = I18N[LANG], X = I18X[LANG]; let r = X[s] ?? D[s]; if (r !== undefined) return r;
  let m = /^([^\p{L}\p{N}¿¡+(]*)([^]*?)([^\p{L}\p{N}?!.)…×+²%]*)$/u.exec(s);
  if (m && m[2] && (m[1] || m[3])) return m[1] + trPart(m[2]) + m[3];
  if (/ · |\n/.test(s)) return s.split(/( · |\n)/).map((q, i) => i % 2 || !q ? q : trPart(q)).join('');
  for (const [re, out] of I18M[LANG]) if ((m = re.exec(s))) { let i = 0; r = out.replace(/\{n?\}/g, () => trPart(m[++i])); return LANG === 'en' ? r.replace(/\b(of|in) (?=(USA|UAE|Netherlands|United Kingdom|Americas)\b)/g, '$1 the ') : r; }
  {
    if (!trRe) trRe = new RegExp('(?<![A-Za-zÀ-ÿ])(' + Object.keys(D).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![A-Za-zÀ-ÿ])', 'g');
    r = s.replace(trRe, m => D[m]);
  }
  return r;
}
const localeTag = () => ({ en: 'en-US', pt: 'pt-BR' })[LANG] || 'es-AR'; // formato de fechas y números según el idioma
function setLang(l) { LANG = I18N[l] ? l : 'es'; trCache.clear(); trRe = null; }
// WD: palabras ya dibujadas en otros alfabetos (japonés, chino, coreano, tailandés, hindi, árabe): [ancho, alto, filas…]
const WD = {};
const th = s => WD[s] ? WD[s][1] : 5;
function tw(s, sc = 1) { if (WD[s]) return WD[s][0] * sc; s = tr(String(s)); let w = 0; for (const ch of String(s).toUpperCase()) w += ((FONT[ch] || FONT['?']).w + 1); return max(0, w - 1) * sc; }
// align: 0 izquierda, .5 centro, 1 derecha. y = fila superior de la letra (los acentos van 2 px arriba)
function txt(s, x, y, c, sc = 1, align = 0) {
  if (WD[s]) { const [w, h] = WD[s]; x = rd(x - w * sc * align); y = rd(y) - fl((h - 5) / 2) * sc; g.fillStyle = c; for (let j = 0; j < h; j++) { const r = WD[s][2 + j]; for (let i = 0; i < w; i++) if (r[i] === '#') g.fillRect(x + i * sc, y + j * sc, sc, sc); } return x + w * sc; }
  s = tr(String(s)).toUpperCase(); x = rd(x - tw(s, sc) * align); y = rd(y); g.fillStyle = c;
  for (const ch of s) {
    const f = FONT[ch] || FONT['?'];
    for (let j = 0; j < f.rows.length; j++) for (let i = 0; i < f.w; i++) if (f.rows[j][i]) g.fillRect(x + i * sc, y + j * sc, sc, sc);
    if (f.acc === 1) g.fillRect(x + fl(f.w / 2) * sc, y - 2 * sc, sc, sc);
    else if (f.acc === 2) g.fillRect(x, y - 2 * sc, f.w * sc, sc);
    else if (f.acc === 3) { g.fillRect(x, y - 2 * sc, sc, sc); g.fillRect(x + 2 * sc, y - 2 * sc, sc, sc); }
    else if (f.acc === 4) g.fillRect(x + sc, y + 5 * sc, sc, sc);
    else if (f.acc === 5) g.fillRect(x, y - 2 * sc, sc, sc);
    x += (f.w + 1) * sc;
  }
  return x;
}
// texto con contorno
function txo(s, x, y, c, oc = INK, sc = 1, align = 0, ow = 1) {
  x = rd(x - tw(s, sc) * align);
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1], [0, 2], [-1, 2], [1, 2]]) txt(s, x + dx * ow, y + dy * ow, oc, sc);
  return txt(s, x, y, c, sc);
}

/* ---- tamaño lógico: píxeles enteros del dispositivo ---- */
const onResize = [];
function resize() {
  const dpr = window.devicePixelRatio || 1, dw = max(200, innerWidth * dpr), dh = max(150, innerHeight * dpr);
  // cámara cercana: como mínimo 250×160 píxeles lógicos (200 de ancho en vertical)
  const s = dh/dw >= 1.84 ? dw/200 : max(1, fl(min(dw / (dh > dw ? 200 : 250), dh / 160)));
  W = dh/dw >= 1.84 ? 200 : ce(dw / s); H = ce(dh / s); C.width = W; C.height = H;
  C.style.width = (W * s / dpr) + 'px'; C.style.height = (H * s / dpr) + 'px';
  PS = s / dpr;
  GY = H - max(30, rd(H * (H > W ? .25 : .2))); CX = clamp(rd(W * .22), 44, 90);
  ctx.imageSmoothingEnabled = false;
  const sf = $('safe'); window.SAFE_TOP = sf ? rd(sf.offsetHeight / PS) : 0;
  for (const f of onResize) f();
}
