'use strict';
/* ============ Jefes ============
   Cada 2 ciudades, antes del portal, la cámara se traba y aparece el jefe de esa ciudad.
   Primero hay una presentación de unos 2 segundos (st 'enter' e 'intro') en la que el gato ya se mueve pero nada lastima.
   El gato deja de correr solo: se mueve con izquierda/derecha y además salta, se desliza y patea.
   Cómo se le pega: lo pateado sale derecho hacia donde mira el gato (sin apuntar), pisándolo (salvo los que pinchan),
   pateándolo de cerca cuando ve estrellitas, con fuego, o como pida su tipo.
   Tipos: thrower (gigante que tira cosas) · charger (embiste) · flyer (vuela) · hopper (salta) · hider (se esconde)
          summoner (llama secuaces que le dan escudo) · splitter (se achica al romperse) · guard (escudo adelante)
          serpent (cruza volando con todo el cuerpo) · quiz (hace preguntas) · trick (se mete en un sombrero y los mezcla)
   BOSS[z] = [tipo, obstáculo del que salen los secuaces, nombre, cuadro fijo opcional] */
const BOSS = {
  0: ['thrower', 'tanuki', 'Gran Tanuki'], 1: ['hopper', 'caniche', 'Madame Caniche'], 2: ['quiz', 'cobra', 'Gran Esfinge', 2], 3: ['summoner', 'rata', 'Rata Rey'],
  4: ['charger', 'burro', 'Burro Bravo'], 5: ['hopper', 'alebrije', 'Gran Alebrije'], 6: ['charger', 'vespa', 'Vespa Furiosa'], 7: ['hopper', 'gallo', 'Galo de Barcelos'],
  8: ['charger', 'colectivo', 'El 60'], 9: ['hopper', 'canguro', 'Canguro Boxeador'], 10: ['thrower', 'babuino', 'Babuino Mandón'], 11: ['serpent', 'dragon', 'Dragón de Año Nuevo'],
  12: ['splitter', 'matrioska', 'Gran Matrioska'], 13: ['hopper', 'cabrito', 'Cabrito Serrano'], 14: ['flyer', 'tucan', 'Tucán Gigante'], 15: ['charger', 'caiman', 'Caimán del Pantano'],
  16: ['thrower', 'loboMarino', 'Lobo Marino del Muelle'], 17: ['thrower', 'oso', 'Oso del Madroño'], 18: ['hider', 'lagarto', 'Drac de Mosaico', 0], 19: ['summoner', 'mapacheTacho', 'Mapache del Tacho', 2],
  20: ['flyer', 'garza', 'Garza del Canal'], 21: ['charger', 'sumo', 'Gran Sumo'], 22: ['thrower', 'troll', 'Troll de Bergen'], 23: ['charger', 'almendron', 'Almendrón Bravo'],
  24: ['summoner', 'marciano', 'Marciano Mayor'], 25: ['flyer', 'pezGlobo', 'Pez Globo Gigante'], 26: ['trick', 'cajaSorpresa', 'Caja Sorpresa', 2], 27: ['thrower', 'yeti', 'Yeti'],
  28: ['splitter', 'gomita', 'Rey Gomita'], 29: ['hider', 'fantasma', 'Fantasma de la Mansión'], 30: ['charger', 'reno', 'Reno Rebelde'], 31: ['charger', 'toro', 'Toro Longhorn'],
  32: ['thrower', 'osoBerlin', 'Oso de Berlín'], 33: ['charger', 'repartidor', 'Repartidor Relámpago'], 34: ['thrower', 'elefante', 'Elefante Real'], 35: ['hopper', 'kiwi', 'Kiwi Veloz'],
  36: ['thrower', 'david', 'El David'], 37: ['hopper', 'corgi', 'Corgi Real'], 38: ['hider', 'tiki', 'Gran Tiki'], 39: ['hider', 'paparazzi', 'Paparazzi', 0],
  40: ['flyer', 'condor', 'Cóndor de los Andes'], 41: ['thrower', 'llamaAndina', 'Llama Escupidora'], 42: ['charger', 'rickshaw', 'Rickshaw Loco'], 43: ['quiz', 'lechuza', 'Lechuza de Atenea'],
  44: ['flyer', 'mascara', 'Máscara de Carnaval'], 45: ['hider', 'dondurma', 'Heladero Bromista', 0], 46: ['flyer', 'halcon', 'Halcón del Desierto'], 47: ['guard', 'armadura', 'Caballero de Tallin'],
  48: ['trick', 'sombreroMago', 'Gran Hechicero'], 49: ['charger', 'raptor', 'Rex Furioso']
};
/* Lo propio de cada jefe. a = ataques · s = proyectil · p = material de las plataformas · l = disposición del escenario
   mob = cuántos secuaces llama con el ataque «mobs» · g = particularidad del lugar (viento, hielo) · pin = pincha: no se puede pisar */
const BX = {
  0: { a: ['lob', 'rain', 'wave'], s: 'hoja', p: 'laca', l: 'dos' }, 1: { a: ['fan', 'bomb'], s: 'rosa', p: 'hierro', l: 'rompe' }, 2: { a: ['pillars', 'fan'], s: 'roca', p: 'arenisca', l: 'flat' },
  3: { a: ['lob', 'roll'], s: 'queso', p: 'viga', l: 'mixto' }, 4: { a: ['lob3', 'roll'], s: 'naranja', p: 'cal', l: 'escalera' }, 5: { a: ['fan', 'pillars'], s: 'estrella', p: 'papel', l: 'puente' },
  6: { a: ['bomb', 'boomer'], s: 'rueda', p: 'marmol', l: 'centro' }, 7: { a: ['aim', 'rain'], s: 'huevo', p: 'azulejo', l: 'vaiven' }, 8: { a: ['roll', 'bomb'], s: 'rueda', p: 'viga', l: 'torres' },
  9: { a: ['boomer', 'wave'], s: 'bumeran', p: 'surf', l: 'dos' }, 10: { a: ['lob3', 'roll', 'mobs'], s: 'naranja', p: 'roca', l: 'pir', mob: 1, g: 'viento' }, 11: { a: ['fire3', 'rain'], s: 'fuego', p: 'farol', l: 'pir' },
  12: { a: ['wave', 'bomb'], s: 'bola', p: 'nieve', l: 'mixto', g: 'hielo' }, 13: { a: ['roll', 'wave'], s: 'roca', p: 'roca', l: 'escalera' }, 14: { a: ['drop3', 'aim'], s: 'coco', p: 'selva', l: 'torres' },
  15: { a: ['wave', 'pillars'], s: 'pez', p: 'tronco', l: 'vaiven' }, 16: { a: ['bomb', 'wave', 'lob'], s: 'pelota', p: 'muelle', l: 'dos' }, 17: { a: ['rain', 'lob3', 'wave'], s: 'fruto', p: 'toldo', l: 'centro' },
  18: { a: ['fan', 'pillars'], s: 'mosaico', p: 'mosaico', l: 'dos' }, 19: { a: ['lob', 'bomb'], s: 'lata', p: 'viga', l: 'rompe' }, 20: { a: ['drop3', 'fan'], s: 'pez', p: 'barco', l: 'vaiven' },
  21: { a: ['wave', 'pillars'], s: 'onigiri', p: 'neon', l: 'flat' }, 22: { a: ['roll', 'wave', 'pillars'], s: 'roca', p: 'pasto', l: 'pir', g: 'viento' }, 23: { a: ['bomb', 'roll'], s: 'rueda', p: 'toldo', l: 'centro' },
  24: { a: ['aim', 'rain'], s: 'rayo', p: 'meteoro', l: 'noria' }, 25: { a: ['fan', 'drop3'], s: 'burbuja', p: 'coral', l: 'dos', pin: 1 }, 26: { a: ['bomb', 'fan'], s: 'pelota', p: 'cubos', l: 'flat' },
  27: { a: ['roll', 'rain', 'wave'], s: 'nieve', p: 'hielo', l: 'mixto', g: 'hielo' }, 28: { a: ['bomb', 'wave'], s: 'caramelo', p: 'oblea', l: 'rompe' }, 29: { a: ['pillars', 'mobs', 'fan'], s: 'calavera', p: 'libro', l: 'noria', mob: 2 },
  30: { a: ['lob3', 'roll'], s: 'nieve', p: 'regalo', l: 'dos', pin: 1, g: 'hielo' }, 31: { a: ['wave', 'roll'], s: 'lata', p: 'heno', l: 'escalera' }, 32: { a: ['lob', 'bomb', 'wave'], s: 'corazon', p: 'muro', l: 'vaiven' },
  33: { a: ['boomer', 'aim'], s: 'paquete', p: 'neon', l: 'torres' }, 34: { a: ['wave', 'fan', 'roll'], s: 'agua', p: 'loto', l: 'dos' }, 35: { a: ['wave', 'fan'], s: 'pluma', p: 'pasto', l: 'puente' },
  36: { a: ['aim', 'roll', 'lob3'], s: 'roca', p: 'marmol', l: 'escalera' }, 37: { a: ['bomb', 'mobs'], s: 'hueso', p: 'bandeja', l: 'mixto', mob: 2 }, 38: { a: ['pillars', 'fire3'], s: 'fuego', p: 'surf', l: 'dos', pin: 1 },
  39: { a: ['fan', 'aim'], s: 'flash', p: 'cine', l: 'noria' }, 40: { a: ['drop3', 'fan'], s: 'pluma', p: 'roca', l: 'pir', g: 'viento' }, 41: { a: ['aim', 'fan', 'lob3'], s: 'agua', p: 'tejido', l: 'mixto' },
  42: { a: ['bomb', 'lob3'], s: 'mango', p: 'toldo', l: 'rompe' }, 43: { a: ['fan', 'rain'], s: 'pluma', p: 'marmol', l: 'flat' }, 44: { a: ['fan', 'boomer', 'drop3'], s: 'estrella', p: 'gondola', l: 'vaiven' },
  45: { a: ['lob', 'bomb', 'boomer'], s: 'helado', p: 'alfombra', l: 'dos' }, 46: { a: ['aim', 'drop3'], s: 'pluma', p: 'alfombra', l: 'noria', g: 'viento' }, 47: { a: ['wave', 'boomer'], s: 'espada', p: 'almena', l: 'escalera' },
  48: { a: ['fan', 'pillars', 'rain'], s: 'carta', p: 'libro', l: 'flat' }, 49: { a: ['wave', 'mobs', 'pillars'], s: 'roca', p: 'hueso', l: 'mixto', mob: 2 }
};
const bossDef = zz => BOSS[zz] && HZ[BOSS[zz][1]] ? BOSS[zz] : ['thrower', 'caja', 'Jefe'];
const bossExtra = zz => BX[zz] || { a: ['lob', 'wave'], s: 'bola', p: 'viga', l: 'dos' };
const RUSH_NEED = 5; // jefes distintos que hay que vencer para abrir Boss rush (y solo aparecen los ya vencidos)
const rushOpen = () => save.bosses.length >= RUSH_NEED;
// cuadros del jefe: dibujo propio o, si faltara, el obstáculo de la ciudad agrandado
function bossFrames(zz) {
  if (JEFE_ART[zz]) { const r = [fotoJefe(zz, 0)]; Object.defineProperty(r, 1, { get: () => fotoJefe(zz, 1) }); return r; } // articulados (68-boss-partes); el segundo se dibuja solo si hace falta
  return cache('bossf' + zz, () => {
    if (typeof BSPR !== 'undefined' && BSPR[zz]) return [0, 1].map(k => volume(BSPR[zz](k)));
    return scaledFrames(zz, 40);
  });
}
function scaledFrames(zz, target) {
  const [, id, , fi] = bossDef(zz), src = frames(HZ[id]), use = fi != null ? [src[min(fi, src.length - 1)]] : src.slice(0, 2), s = clamp(rd(target / sprH(use[0])), 1, 3);
  return use.map(f => { const c = mk(f.width * s, f.height * s), x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(f, 0, 0, c.width, c.height); c.ax = (f.ax ?? fl(f.width / 2)) * s; c.ay = (f.ay ?? f.height) * s; c.nw = sprW(f) * s; c.nh = sprH(f) * s; return c; });
}
// volumen: luz arriba, sombra abajo y un tramado entre las dos. Se calcula sobre la silueta, así no ensucia ojos ni detalles
function volume(cv) {
  const x = cv.getContext('2d'), w = cv.width, h = cv.height, d = x.getImageData(0, 0, w, h), a = d.data, on = (i, j) => i >= 0 && j >= 0 && i < w && j < h && a[(j * w + i) * 4 + 3] > 40;
  const o = new Uint8ClampedArray(a), ink = rgb(INK), put = (q, c, t) => { for (let k = 0; k < 3; k++) o[q + k] = lerp(a[q + k], c[k], t); };
  for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) {
    if (!on(i, j)) continue; const q = (j * w + i) * 4; if (a[q] === ink[0] && a[q + 1] === ink[1] && a[q + 2] === ink[2]) continue;
    let up = 0, dn = 0; while (up < 60 && on(i, j - up - 1)) up++; while (dn < 60 && on(i, j + dn + 1)) dn++;
    const u = up / (up + dn + 1), edge = !on(i - 2, j);
    if (up <= 1 || (edge && u < .6)) put(q, [255, 250, 226], .34); else if (up === 2) put(q, [255, 250, 226], .14);
    else if (dn <= 1) put(q, [36, 18, 70], .34); else if (u > .8 || (u > .66 && (i + j) % 2) || !on(i + 2, j)) put(q, [36, 18, 70], .17);
  }
  d.data.set(o); x.putImageData(d, 0, 0); return cv;
}
const crownSpr = () => cache('crown', () => S(13, 8, () => { PG([[0, 8], [0, 1], [3, 4], [6.5, 0], [10, 4], [13, 1], [13, 8]], GOLD); R(0, 6, 13, 2, '#e08a2a'); R(1, 5, 11, 1, '#fff1a5'); R(6, 5, 2, 2, '#e8455a'); P(2, 6, '#59d0ff'); P(11, 6, '#59d0ff'); P(6, 1, '#fff'); }));

/* ---------- proyectiles ---------- */
const SHOT = {
  bola: () => { EB(0, 0, 9, 9, '#ff5a7a'); EB(1, 1, 4, 4, '#ffb0c0'); }, hoja: () => { PG([[0, 8], [1, 2], [9, 0], [7, 7]], '#5fc45a'); L(1, 8, 7, 2, '#c8f0a0'); }, rosa: () => { EB(0, 0, 9, 8, '#ff4a8a'); EB(2, 1, 5, 5, '#ff9ac0'); P(4, 3, '#a8204a'); R(6, 7, 3, 1, '#3f9a52'); },
  roca: () => { PG([[1, 9], [0, 3], [4, 0], [9, 2], [10, 7], [7, 10]], '#a89a90'); R(3, 2, 3, 1, '#d8ccc0'); R(4, 6, 3, 1, '#7a6c68'); }, queso: () => { PG([[0, 8], [9, 0], [10, 8]], '#ffd23a'); R(0, 6, 10, 3, '#f0a82a'); P(6, 4, '#c87a1a'); P(3, 7, '#c87a1a'); P(8, 7, '#c87a1a'); },
  naranja: () => { EB(0, 1, 9, 9, '#ff9a2a'); P(2, 3, '#ffe0a0'); R(4, 0, 2, 1, '#3f9a52'); R(5, 1, 3, 1, '#5fc45a'); }, estrella: () => { PG([[5, 0], [6.5, 4], [11, 4], [7.5, 6.5], [9, 11], [5, 8], [1.5, 11], [3, 6.5], [0, 4], [4, 4]], '#ffe94d'); P(5, 4, '#fff'); },
  rueda: () => { EB(0, 0, 11, 11, '#3a3348'); EB(3, 3, 5, 5, '#d9d4e4'); P(5, 5, '#5a5078'); P(2, 2, '#7a7290'); }, huevo: () => { EB(0, 0, 8, 10, '#fff4e0'); P(2, 3, '#fff'); R(3, 7, 3, 1, '#e8c8a8'); }, bumeran: () => { TL([[1, 9], [2, 2], [10, 1]], '#d8843a', 3); P(2, 3, '#fff'); P(7, 1, '#fff'); },
  fuego: () => { PG([[0, 6], [3, 2], [4, 4], [7, 0], [7, 4], [11, 5], [8, 10], [3, 10]], '#ff6a2a'); EB(3, 4, 5, 5, '#ffe94d'); }, coco: () => { EB(0, 0, 9, 9, '#8a5a3c'); P(3, 3, INK); P(6, 3, INK); P(4, 5, INK); P(2, 1, '#b8845a'); }, pez: () => { EB(0, 1, 9, 6, '#8fb8d8'); PG([[8, 4], [12, 0], [12, 8]], '#6a94b8'); P(2, 3, INK); R(3, 5, 4, 1, '#d8ecf8'); },
  pelota: () => { EB(0, 0, 10, 10, (i, j) => (i + j) % 6 < 3 ? '#ff4a5a' : '#fff'); }, fruto: () => { EB(0, 0, 8, 8, '#e0303a'); P(2, 2, '#ff9a9a'); P(5, 4, '#ffd23a'); P(3, 6, '#ffd23a'); }, mosaico: () => { const c = ['#3f8ad0', '#ffd23a', '#3fae6a', '#ff8a3a']; EB(0, 0, 9, 9, (i, j) => c[((i >> 1) + (j >> 1) * 2) % 4]); }, lata: () => { R(0, 0, 7, 9, '#c9c4d6'); R(0, 2, 7, 5, '#e8455a'); R(1, 0, 1, 9, '#fff'); },
  onigiri: () => { PG([[0, 9], [5, 0], [10, 9]], '#fff'); R(3, 6, 5, 4, '#2b4a3a'); }, rayo: () => { EB(0, 0, 9, 9, '#8dff8a'); EB(2, 2, 5, 5, '#e8ffe0'); }, burbuja: () => { EB(0, 0, 10, 10, '#8fd6ff'); EB(1, 1, 8, 8, '#d0f0ff'); R(2, 3, 2, 2, '#fff'); }, nieve: () => { EB(0, 0, 10, 10, '#eaf6ff'); EB(2, 5, 7, 4, '#bcd8f0'); R(2, 2, 3, 1, '#fff'); },
  caramelo: () => { PG([[0, 1], [3, 5], [0, 9]], '#59d0ff'); PG([[12, 1], [9, 5], [12, 9]], '#59d0ff'); EB(2, 1, 8, 8, '#ff5a9a'); R(4, 3, 2, 4, '#fff'); }, calavera: () => { EB(0, 0, 10, 8, '#f4f0e8'); R(2, 7, 6, 3, '#f4f0e8'); R(2, 3, 2, 3, '#7a2a9a'); R(6, 3, 2, 3, '#7a2a9a'); P(4, 8, INK); P(6, 8, INK); }, corazon: () => { EB(0, 0, 6, 6, '#ff4a6a'); EB(5, 0, 6, 6, '#ff4a6a'); PG([[0, 4], [11, 4], [5.5, 10]], '#ff4a6a'); P(2, 2, '#fff'); },
  paquete: () => { R(0, 0, 10, 9, '#d8a05a'); R(4, 0, 2, 9, '#f4e0b0'); R(0, 0, 10, 1, '#f0c080'); }, agua: () => { EB(0, 2, 8, 8, '#59b8ff'); PG([[1, 5], [4, 0], [7, 5]], '#59b8ff'); P(2, 5, '#fff'); }, pluma: () => { PG([[0, 7], [3, 2], [11, 0], [9, 5], [4, 8]], '#e8e0f0'); L(0, 8, 10, 1, '#8a7aa8'); }, hueso: () => { R(2, 3, 8, 3, '#fff4e0'); for (const [x, y] of [[0, 1], [0, 4], [8, 1], [8, 4]]) EB(x, y, 4, 4, '#fff4e0'); },
  flash: () => { for (let q = 0; q < 8; q++) L(5, 5, 5 + cos(q * PI / 4) * 5, 5 + sin(q * PI / 4) * 5, '#fff8a0'); EB(2, 2, 7, 7, '#fff'); }, mango: () => { EB(0, 1, 10, 8, '#ffb82a'); EB(4, 1, 6, 5, '#ff7a4a'); P(2, 3, '#fff0b0'); }, helado: () => { PG([[2, 5], [9, 5], [5.5, 12]], '#e0a050'); EB(1, 0, 9, 7, '#ff9ad0'); P(3, 2, '#fff'); }, espada: () => { L(1, 9, 8, 2, '#e9e6ef', 2); L(1, 6, 4, 9, '#e8b84a', 1); P(0, 10, '#8a5a3c'); }, carta: () => { R(0, 0, 8, 11, '#fff'); txt('♥', 2, 3, '#e8304a'); }
};
const shotSpr = k => cache('bshot' + k, () => S(12, 12, () => { const c = draw(12, 13, SHOT[k] || SHOT.bola); g.drawImage(c, 0, 0); }, { ax: 5, ay: 6 }));
// los que son redondos giran mientras avanzan: 8 cuadros
const SHOT_R = { bola: 9, naranja: 9, rueda: 11, coco: 9, pelota: 10, fruto: 8, mosaico: 9, nieve: 10 };
const shotGira = k => { const n = SHOT_R[k]; return n ? cache('bshotG' + k, () => { const m = draw(12, 13, SHOT[k]).getContext('2d').getImageData(0, 0, 12, 13).data, c = (n - 1) / 2; return Array.from({ length: 8 }, (_, q) => S(12, 12, () => { const C = cos(q * PI / 4), Z = sin(q * PI / 4); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = i - c, y = j - c, en = e => (rd((y * C - x * Z) * e + c) * 12 + rd((x * C + y * Z) * e + c)) * 4; let p = en(1); if (!(m[p + 3] > 200)) p = en(.82); if (hypot(x, y) < n / 2 + .1 && m[p + 3] > 200) P(i, j, '#' + [0, 1, 2].map(e => m[p + e].toString(16).padStart(2, '0')).join('')); } }, { ax: 5, ay: 6 })); })[fl(t * 12) % 8] : shotSpr(k); };

/* ---------- escenario ---------- */
// cada plataforma: [posición (fracción del ancho), altura, ancho, {m: 'h' va y viene · 'v' sube y baja · 'c' gira, a: cuánto, ph: fase, k: se rompe y vuelve}]
const ARENA = {
  flat: [], dos: [[.2, 30, 38, { m: 'v', a: 9 }], [.55, 30, 38, { m: 'v', a: 9, ph: 3 }]], pir: [[.12, 27, 36], [.4, 53, 36, { m: 'h', a: 24 }], [.66, 27, 36]], centro: [[.34, 32, 60, { m: 'h', a: 32 }]],
  torres: [[.05, 30, 34, { k: 1 }], [.42, 56, 44], [.76, 30, 34, { k: 1 }]], rompe: [[.17, 30, 42, { k: 1 }], [.54, 30, 42, { k: 1 }]], mixto: [[.09, 27, 34, { k: 1 }], [.38, 48, 36, { m: 'v', a: 10 }], [.67, 27, 34, { k: 1 }]],
  noria: [[.4, 38, 32, { m: 'c', a: 34 }], [.4, 38, 32, { m: 'c', a: 34, ph: 2.09 }], [.4, 38, 32, { m: 'c', a: 34, ph: 4.19 }]], escalera: [[.08, 24, 34], [.32, 44, 32, { k: 1 }], [.56, 60, 34, { m: 'h', a: 14 }]],
  puente: [[.18, 30, 27, { k: 1 }], [.35, 30, 27, { k: 1 }], [.52, 30, 27, { k: 1 }]], vaiven: [[.12, 29, 36, { m: 'h', a: 22 }], [.56, 44, 36, { m: 'h', a: 22, ph: 3.1 }]]
};
// materiales: se dibujan con la superficie en y = 0
const PLAT = {
  viga: w => { R(0, 0, w, 6, '#f2b52e'); for (let x = 2; x < w; x += 9) PG([[x, 6], [x + 4, 1], [x + 8, 1], [x + 4, 6]], '#3a3348'); R(0, 0, w, 1, '#fff0a0'); R(0, 6, w, 1, '#a86a1a'); }, laca: w => { R(0, 0, w, 3, '#e8483a'); R(-2, 0, w + 4, 1, '#ff9a7a'); R(2, 3, w - 4, 3, '#a8282a'); for (let x = 5; x < w; x += 12) R(x, 3, 3, 5, '#2b1a2a'); },
  hierro: w => { R(0, 0, w, 2, '#a89078'); R(0, 6, w, 2, '#6a5648'); for (let x = 0; x < w - 5; x += 7) { L(x, 2, x + 6, 6, '#8a725e'); L(x + 6, 2, x, 6, '#8a725e'); } R(0, 0, w, 1, '#d8c0a0'); }, arenisca: w => { R(0, 0, w, 8, '#dcb070'); R(0, 0, w, 1, '#ffe0a8'); R(0, 7, w, 1, '#a87a42'); for (let x = 3; x < w - 3; x += 7) { R(x, 3, 1, 3, '#a87a42'); P(x + 2, 3, '#a87a42'); R(x + 3, 5, 2, 1, '#a87a42'); } },
  cal: w => { EB(0, -2, w, 14, '#fff'); g.clearRect(-1, -3, w + 2, 3); R(0, 0, w, 3, '#3f7ad8'); R(0, 0, w, 1, '#8fc0ff'); }, papel: w => { R(0, 0, w, 2, '#fff4d8'); const c = ['#ff5a9a', '#ffe94d', '#59d0ff', '#8dff8a']; for (let i = 0, x = 0; x < w - 4; x += 8, i++) { R(x, 2, 7, 6, c[i % 4]); P(x + 2, 4, '#fff'); P(x + 4, 4, '#fff'); P(x + 3, 6, '#fff'); } },
  marmol: w => { R(-1, 0, w + 2, 2, '#fff'); R(0, 2, w, 5, '#e8e2d6'); for (let x = 2; x < w; x += 5) R(x, 2, 2, 5, '#c4bcac'); R(1, 7, w - 2, 1, '#a89f8e'); }, azulejo: w => { R(0, 0, w, 8, '#f4f8ff'); for (let x = 0; x < w - 5; x += 8) { R(x + 2, 2, 4, 4, '#3f7ad8'); P(x + 3, 3, '#ffd23a'); P(x + 4, 4, '#ffd23a'); P(x, 1, '#8fb8f0'); } R(0, 0, w, 1, '#ffd23a'); R(0, 7, w, 1, '#2f5aa8'); },
  surf: w => { EB(0, -4, w, 10, '#ff8a5a'); g.clearRect(-1, -5, w + 2, 5); R(0, 0, w, 2, '#ffd0a0'); R(4, 2, w - 8, 1, '#fff'); PG([[w - 9, 5], [w - 4, 9], [w - 4, 4]], '#3f8ad0'); }, roca: w => { PG([[0, 0], [w, 0], [w - 4, 6], [w * .6, 9], [w * .3, 7], [3, 6]], '#8f8290'); R(0, 0, w, 2, '#c8bcc4'); for (let x = 6; x < w - 6; x += 10) L(x, 3, x + 3, 6, '#6a5e70'); },
  farol: w => { R(0, 0, w, 3, '#c8302a'); R(0, 0, w, 1, '#ffd23a'); for (let x = 3; x < w - 5; x += 12) { EB(x, 4, 8, 7, '#ff5a3a'); R(x + 3, 4, 1, 7, '#ffd23a'); P(x + 3, 11, '#ffd23a'); } }, nieve: w => { R(0, 1, w, 6, '#8a5a3c'); for (let x = 4; x < w; x += 9) R(x, 3, 5, 1, '#6a4028'); EB(-1, -2, w + 2, 6, '#fff'); g.clearRect(-2, -3, w + 4, 3); for (let x = 3; x < w; x += 8) R(x, 3, 3, 2, '#dcecff'); },
  selva: w => { R(0, 1, w, 5, '#8a5a3c'); EB(-1, 0, w + 2, 5, '#4fae4a'); for (let x = 2; x < w; x += 6) L(x, 4, x - 1 + (x % 4), 9, '#2f8a3a'); R(0, 0, w, 1, '#a8f080'); }, tronco: w => { R(0, 0, w, 7, '#8a5a3c'); R(0, 0, w, 2, '#6fae4a'); EB(w - 5, 0, 6, 7, '#d8a870'); EB(w - 3, 2, 3, 3, '#8a5a3c'); for (let x = 4; x < w - 8; x += 9) R(x, 4, 5, 1, '#5a3828'); },
  muelle: w => { for (let x = 0; x < w; x += 6) R(x, 0, 5, 4, '#c8a070'); R(0, 0, w, 1, '#f0d0a0'); EB(2, 4, 9, 7, '#e8743a'); EB(w - 11, 4, 9, 7, '#e8743a'); R(3, 7, 7, 1, '#fff'); R(w - 10, 7, 7, 1, '#fff'); }, toldo: w => { for (let x = 0, i = 0; x < w; x += 6, i++) { R(x, 0, 6, 5, i % 2 ? '#fff' : '#e8455a'); EB(x, 3, 6, 5, i % 2 ? '#fff' : '#e8455a'); } R(0, 0, w, 1, '#ffd8c8'); },
  mosaico: w => { const c = ['#3f8ad0', '#ffd23a', '#3fae6a', '#ff8a3a', '#fff']; RF(0, 0, w, 7, (i, j) => c[((i >> 1) * 3 + (j >> 1) * 5) % 5]); R(0, 0, w, 1, '#fff'); R(0, 7, w, 1, '#8a6a5a'); }, barco: w => { PG([[0, 0], [w, 0], [w - 5, 8], [5, 8]], '#3f6ac0'); R(0, 0, w, 2, '#ffd23a'); R(6, 4, w - 12, 1, '#fff'); }, neon: w => { R(0, 0, w, 8, '#2b2050'); R(0, 0, w, 1, '#5af0ff'); R(0, 7, w, 1, '#ff5ad0'); for (let x = 4; x < w - 4; x += 8) { R(x, 3, 4, 1, '#ff8af0'); R(x + 1, 5, 4, 1, '#8affff'); } },
  pasto: w => { R(0, 1, w, 6, '#8a6a4a'); R(0, 0, w, 3, '#6fc05a'); for (let x = 1; x < w; x += 4) R(x, 3, 1, 2, '#6fc05a'); for (let x = 6; x < w; x += 11) P(x, 1, '#fff'); }, meteoro: w => { EB(0, -6, w, 16, '#7a6a90'); g.clearRect(-1, -7, w + 2, 7); R(0, 0, w, 1, '#b8a8d0'); for (let x = 5; x < w - 5; x += 9) EB(x, 2, 4, 3, '#544868'); for (let x = 3; x < w; x += 12) P(x, 9, '#ffb84a'); }, coral: w => { R(0, 0, w, 4, '#ff8a9a'); R(0, 0, w, 1, '#ffd0d8'); for (let x = 2; x < w - 2; x += 7) { L(x, 4, x + 1, 9, '#e8607a', 2); P(x + 3, 6, '#ff8a9a'); } },
  cubos: w => { const c = ['#e8455a', '#ffd23a', '#3f8ad0', '#5fc45a']; for (let i = 0, x = 0; x + 9 <= w + 3; x += 10, i++) { R(x, 0, 9, 9, c[i % 4]); R(x + 1, 1, 7, 1, '#ffffff90'); txt('ABCD'[i % 4], x + 3, 2, '#fff'); } }, hielo: w => { PG([[0, 0], [w, 0], [w - 3, 6], [3, 6]], '#a8e0ff'); R(0, 0, w, 2, '#fff'); for (let x = 4; x < w - 3; x += 7) PG([[x, 6], [x + 4, 6], [x + 2, 11]], '#d8f4ff'); L(6, 5, 12, 2, '#e8faff'); }, oblea: w => { R(0, 0, w, 2, '#ff9ad0'); R(0, 2, w, 2, '#fff4d8'); R(0, 4, w, 4, '#e0a050'); for (let x = 2; x < w; x += 4) R(x, 4, 1, 4, '#b87a32'); for (let x = 3; x < w; x += 7) P(x, 0, '#59d0ff'); for (let x = 5; x < w; x += 10) R(x, 2, 3, 3, '#ff9ad0'); },
  libro: w => { R(0, 0, w, 3, '#8a3aa8'); R(2, 1, w - 4, 1, '#ffd23a'); R(0, 3, w - 2, 3, '#fff4d8'); R(0, 4, w - 2, 1, '#d8c8a8'); R(0, 6, w, 2, '#5a2078'); }, regalo: w => { R(0, 0, w, 9, '#3fae6a'); R(0, 0, w, 2, '#7fe0a0'); for (let x = 7; x < w; x += 14) { R(x, 0, 3, 9, '#ff4a5a'); R(x - 2, 0, 7, 1, '#ff9aa0'); } }, heno: w => { R(0, 0, w, 9, '#e8bc4a'); for (let x = 1; x < w; x += 3) R(x, 1 + (x * 7) % 5, 2, 1, x % 2 ? '#fff0a0' : '#b88a2a'); R(6, 0, 2, 9, '#b8503a'); R(w - 8, 0, 2, 9, '#b8503a'); }, muro: w => { R(0, 0, w, 8, '#a8a4b4'); R(0, 0, w, 1, '#e0dce8'); TL([[2, 6], [8, 3], [13, 6], [19, 3]], '#ff5a9a', 2); TL([[w - 16, 3], [w - 11, 6], [w - 5, 3]], '#3fc8d8', 2); },
  loto: w => { EB(0, -4, w, 11, '#4fae5a'); g.clearRect(-1, -5, w + 2, 5); R(0, 0, w, 1, '#a8f0a0'); PG([[w / 2 - 6, 4], [w / 2, 10], [w / 2 + 6, 4]], '#ff9ac8'); P(w / 2, 6, '#ffe94d'); }, bandeja: w => { R(0, 0, w, 3, '#e9e6ef'); R(0, 0, w, 1, '#fff'); R(3, 3, w - 6, 2, '#a8a4b8'); EB(-2, 0, 4, 4, '#ffd23a'); EB(w - 2, 0, 4, 4, '#ffd23a'); for (let x = 6; x < w - 4; x += 8) P(x, 1, '#8fc0ff'); }, cine: w => { R(0, 0, w, 8, '#2b2440'); for (let x = 1; x < w; x += 5) { R(x, 1, 3, 1, '#fff'); R(x, 6, 3, 1, '#fff'); } for (let x = 2; x < w - 6; x += 10) R(x, 3, 8, 2, '#ffd880'); }, tejido: w => { R(0, 0, w, 7, '#e8453a'); R(0, 2, w, 1, '#ffd23a'); R(0, 4, w, 2, '#3f66c4'); for (let x = 2; x < w; x += 6) { P(x, 4, '#fff'); P(x + 1, 5, '#fff'); R(x, 7, 1, 3, '#ffd23a'); } },
  gondola: w => { PG([[0, 0], [w, 0], [w - 7, 7], [7, 7]], '#2b2440'); R(0, 0, w, 1, '#ffd23a'); L(0, 0, -3, -4, '#c9c4d6', 2); L(w - 1, 0, w + 2, -4, '#c9c4d6', 2); R(8, 3, w - 16, 1, '#c8303a'); }, alfombra: w => { const q = 2; for (let x = 0; x < w; x++) { const y = rd(sin(x * .35) * .8 + 1); R(x, y - 1 < 0 ? 0 : y - 1, 1, 5, x % 8 < q ? '#ffd23a' : '#b8305a'); } R(3, 2, w - 6, 1, '#59d0d8'); for (const x of [0, 1, 2, w - 3, w - 2, w - 1]) R(x, 5, 1, x % 2 ? 4 : 2, '#ffd23a'); R(0, 0, w, 1, '#ff9ab0'); }, almena: w => { R(0, 0, w, 8, '#a8a4b0'); R(0, 0, w, 1, '#e0dce8'); for (let x = 0; x < w; x += 9) { R(x, 3, 1, 5, '#75707f'); R(x, 4, 9, 1, '#75707f'); } for (let x = 1; x < w - 3; x += 9) R(x, 8, 5, 3, '#8c8796'); }, hueso: w => { R(3, 1, w - 6, 5, '#f4ecd8'); R(3, 1, w - 6, 1, '#fff'); R(3, 5, w - 6, 1, '#c8b898'); for (const x of [-1, w - 6]) { EB(x, 0, 7, 5, '#f4ecd8'); EB(x, 3, 7, 5, '#e0d4b8'); } R(0, 0, w, 1, '#fff'); }
};
const platSpr = (k, w) => cache('bplat' + k + w, () => S([w, 4], [12, 5], () => PLAT[k](w), { ax: 0, ay: 0 }));
let ring = null; // decorado del escenario: queda en pie después de la pelea, hasta que sale de la pantalla
const arenaX = (q, cam) => { const w = min(q[2], rd(W * .22)); return [cam + rd(clamp(W * q[0], 14, W - w - 12)), w]; };
/* Entrada: la arena ya está armada en la calle y se la ve llegar. El gato entra corriendo y la cámara frena con él (frena* en segundos y píxeles),
   así no hay ningún corte. El tramo de frenado sale de la velocidad: la cámara arranca igual de rápido que venía. */
const arenaCam = () => portalX - (W - 46), frenaLargo = () => clamp(CX - 18, 12, 46);
const frenaU = b => b.frT > 0 ? clamp(1 - b.fr0 / b.frT, 0, 1) : 0, frenaX = b => b.frL * frenaU(b) ** 2;
function arenaCerca() {
  const cam = arenaCam(); if (cam - dist < W * 3) prepararJefe(z); if (roofMode || roofDown || dist - CX + W + 20 < cam || (ring && !ring.pre && ring.cam > dist - CX - W - 20)) return; // la anterior todavía se ve
  ring = { cam, joy: 0, pre: 1 };
}
function arenaPlat(q) {
  const b = boss, o = q[3] || {}, [x, w] = arenaX(q, b.cam), p = addPlat({ x0: x, x1: x + w, h: q[1], k: o.k ? 'plank' : 'arena' });
  p.arena = 1; p.skin = b.cfg.p; p.q = o; p.hx = x; p.hb = q[1]; p.wd = w; p.ok = true; if (o.k) p.crumble = 1; return p;
}
// dónde va una plataforma según el reloj: [x, altura]
function arenaPos(q, w, hx, x0, x1, tt) {
  const o = q[3] || {}; if (!o.m) return [hx, q[1]];
  const a = tt * (o.m === 'c' ? .8 : 1.15) + (o.ph || 0), am = min(o.a, W * .13);
  return [clamp(hx + (o.m === 'v' ? 0 : cos(a) * am), x0 - 6, x1 - w + 6), q[1] + (o.m === 'h' ? 0 : o.m === 'v' ? sin(a) * o.a : sin(a) * 20)];
}
function platsTick(b, dt) {
  const c = cat; b.pt += dt; // reloj propio: el del jefe vuelve a cero al presentarse y las haría saltar
  b.lay.forEach((q, i) => {
    const p = b.plats[i];
    if (p.dead) { if (!b.dead) { p.re = (p.re ?? 3.2) - dt; if (p.re <= 0) { b.plats[i] = arenaPlat(q); puff(p.x0 + p.wd / 2, p.h, 6, '#fff'); } } return; }
    if (!p.q.m) return; const [nx, nh] = arenaPos(q, p.wd, p.hx, b.x0, b.x1, b.pt), dx = nx - p.x0;
    p.x0 = nx; p.x1 = nx + p.wd; p.h = nh; if (c.on === p && c.gr) { dist += dx; c.y = nh; } if (b.on === p) { b.x += dx; b.base = nh; }
  });
}
// tribuna de gatitos, banderines y antorchas
const fanSpr = (i, k) => cache('fan' + i + k, () => S(10, 9, () => { const [c, e] = [['#fff3d9', '#ffab52'], ['#8a82b0', '#5a5078'], ['#ffae53', '#a84a25'], ['#f8f4e9', '#38304c'], ['#d8a878', '#8a5a3c'], ['#b8c4e0', '#7a88b0']][i]; PG([[0, 4], [1, 0], [4, 3]], e); PG([[10, 4], [9, 0], [6, 3]], c); EB(0, 2, 10, 8, c); R(2, 5, 1, k ? 1 : 2, INK); R(7, 5, 1, k ? 1 : 2, INK); R(4, 7, 2, k ? 2 : 1, k ? '#e8455a' : INK); }));
function drawRing(camX, cy) {
  const r = ring, x0 = r.cam - camX; if (x0 < -W - 20) { ring = null; return; } if (x0 > W + 10) return;
  const y = GY + cy + EY(portalX - 30), cheer = r.joy > t, cs = [T.pal[6], '#fff4d8', '#ff5a7a', '#ffd23a', '#59d0ff'];
  const gy = max(24, GY - 104) + cy; // altura de los banderines
  for (const u of [0, 1 / 3, 2 / 3, 1]) { const px = x0 + rd(u * (W - 2)); R(px, gy - 2, 2, y - gy + 2, '#7a5238'); R(px, gy - 2, 1, y - gy + 2, '#a8785a'); R(px - 1, gy - 1, 4, 2, '#5a3a28'); R(px - 1, gy - 5, 4, 3, '#e0b040'); R(px, gy - 5, 1, 1, '#ffe9a0'); } // postes: donde la soga queda más alta. Van atrás de todo y sin contorno, porque son adorno
  for (let i = 0, x = 8; x < W - 6; x += 12, i++) { const s = fanSpr((i * 7 + z) % 6, cheer ? 1 : 0), j = cheer ? abs(sin(t * 11 + i * 1.7)) * 5 : max(0, sin(t * 2.2 + i * 2.1)) * 1.6; B(s, x0 + x, y - 9 - rd(j)); }
  if (r.pre) { const cfg = bossExtra(z); for (const q of ARENA[cfg.l] || []) { const [hx, w] = arenaX(q, r.cam), [px, ph] = arenaPos(q, w, hx, r.cam + 12, r.cam + W - 14, 0); B(platSpr(cfg.p, w), rd(px - camX), y - rd(ph)); } } // antes de la pelea, las plataformas son solo dibujo
  R(x0 + 2, y - 11, W - 4, 2, '#fff4d8'); R(x0 + 2, y - 5, W - 4, 2, '#fff4d8'); R(x0 + 2, y - 9, W - 4, 1, INK); R(x0 + 2, y - 3, W - 4, 1, INK);
  for (let x = 2; x < W; x += 24) { R(x0 + x, y - 14, 4, 14, INK); R(x0 + x + 1, y - 13, 2, 13, T.pal[6]); }
  R(x0, gy, 4, 1, INK); for (let x = 4; x < W - 6; x += 9) { const yy = gy + rd(sin((x / W) * PI * 3) ** 2 * 8), i = (x / 9 | 0); R(x0 + x, yy, 9, 1, INK); PG([[x0 + x + 1, yy + 1], [x0 + x + 8, yy + 1], [x0 + x + 4.5 + sin(t * 3 + i) * 1.2, yy + 8]], cs[i % 5]); }
  for (const x of [6, W - 7]) { const f = fl(t * 9 + x) % 3; R(x0 + x - 2, y - 30, 5, 30, INK); R(x0 + x - 1, y - 29, 3, 29, '#8a5a3c'); R(x0 + x - 4, y - 32, 9, 4, INK); R(x0 + x - 3, y - 31, 7, 2, GOLD); PG([[x0 + x - 4, y - 32], [x0 + x - 1 + f, y - 43 - f], [x0 + x + 5, y - 32]], '#ff8a2a'); PG([[x0 + x - 2, y - 32], [x0 + x + f - .5, y - 38], [x0 + x + 3, y - 32]], '#ffe94d'); }
}

/* ---------- comienzo ---------- */
function startBoss() {
  const cam = portalX - (W - 46), [type, , name] = bossDef(z), fr = bossFrames(z), n = gmode === 'rush' ? stage : fl(stage / 3) /* la dureza va con lo recorrido, no con cuántos jefes salieron */, kick = [], cfg = bossExtra(z);
  bossStage = stage;
  for (const o of objs) if (o.t !== 'coin' && o.x > cam - 20) { o.gone = true; if (o.pl) o.pl.dead = true; if (o.pl2) o.pl2.dead = true; }
  for (const k in T.haz) for (const q of T.haz[k]) { const d = HZ[q]; if (d && (d.k === 'launch' || d.k === 'smash') && !d.solid && ['st', 'rl', 'wk', 'hp'].includes(d.b) && !kick.includes(q)) kick.push(q); }
  const half = fr[0].nw * .5 + 3, hp = type === 'quiz' || type === 'trick' ? 3 + (n > 2 ? 1 : 0) : 3 + min(n, 2); // 3, 4 y 5 de vida
  boss = {
    type, name, cfg, fr, z, cam, n, x0: cam + 12, x1: cam + W - 14, x: 0, h: 0, half, w: fr[0].nw * .7, hh: fr[0].nh * .85, hp, max: hp, lvl: min(1.6, 1 + n * .1), t: 0, tm: 0, st: 'enter', hitT: 0, cnt: 0, side: 1, dir: -1,
    shots: [], ammo: [], waves: [], marks: [], mobs: [], ammoIds: kick.length ? kick : ['caja', 'cono'], ammoT: 1.2, hurt: false, soft: false, hidden: false, dead: 0, base: 0, pt: 0, fr0: 0, frL: max(0, cam + CX - dist), frT: 0, stun: 0, chip: 0, kb: 0, kv: 0, slip: 0, time: 0, last: '', size: 0, asked: []
  };
  const b = boss; if (JEFE_ART[z]) { b.esc = escJefe(z); const m = medidaJefe(z, b.esc); b.w = m.w; b.hh = m.hh; b.half = min(m.w / 2 + 6, 38); b.j = 1; } /* un cuerpo largo igual recorre todo el escenario: la cola puede asomar afuera */ b.frT = 2 * b.frL / max(40, speedNow()); b.posL = b.x0 + b.half; b.posR = b.x1 - b.half; b.home = type === 'flyer' || type === 'serpent' ? b.cam + W * .6 : b.posR; b.x = b.home;
  b.air = ['flyer', 'serpent'].includes(type) ? 46 : 0; b.drop = ['flyer', 'serpent', 'thrower', 'guard', 'quiz', 'trick', 'splitter'].includes(type); b.h = b.drop ? 170 : 0; if (!b.drop) b.x = b.cam + W + 60;
  b.lay = ARENA[cfg.l] || []; b.plats = b.lay.map(arenaPlat); ring = { cam, joy: 0 };
  save.bossSeen = save.bossSeen || []; if (!save.bossSeen.includes(z)) save.bossSeen.push(z);
  fires = []; noteT = 0; sfx('boss'); shake = .2;
}
/* Si cambia el ancho en plena pelea (girar el celular, salir de pantalla completa), el escenario se rehace a la medida nueva
   y todo lo que hay adentro conserva su lugar en proporción. La cámara vuelve a quedar con el portal a la derecha, como en startBoss. */
onResize.push(() => {
  const b = boss, cam = portalX - (W - 46); if (!b || state === 'over' || (cam === b.cam && b.x1 === cam + W - 14)) return;
  const a0 = b.x0, a1 = b.x1, n0 = cam + 12, n1 = cam + W - 14, m = x => n0 + (x - a0) * (n1 - n0) / (a1 - a0), mv = (o, ...ks) => { for (const k of ks) if (Number.isFinite(o[k])) o[k] = m(o[k]); };
  for (const o of objs) if (o.x > b.cam - 20 && o.x < portalX) mv(o, 'x');
  for (const l of [b.shots, b.waves, b.marks, b.mobs, b.ammo, b.nx || [], b.hats || [], fires]) for (const q of l) mv(q, 'x');
  for (const q of b.trail || []) q[0] = m(q[0]);
  if (b.ask) b.ask.xs = b.ask.xs.map(m);
  if (b.flee) mv(b.flee, 'x0', 'x1');
  dist = clamp(m(dist), n0, n1); mv(b, 'x', 'tx', 'fx', 'fx0');
  b.cam = cam; b.x0 = n0; b.x1 = n1; b.posL = n0 + b.half; b.posR = n1 - b.half; b.home = type0(b) ? cam + W * .6 : b.posR; if (ring) ring.cam = cam;
  const old = b.plats; plats = plats.filter(p => !old.includes(p)); b.plats = b.lay.map(arenaPlat);
  old.forEach((p, i) => { const q = b.plats[i]; if (p.dead) { q.dead = p.dead; q.re = p.re; } if (cat.on === p) { cat.on = q; dist = clamp(dist, q.x0 + 2, q.x1 - 2); } if (cat.drop === p) cat.drop = q; if (b.on === p) b.on = q; if (b.go === p) b.go = q; });
  terr = terr.filter(q => !(q.pit && q.x1 > cam)); // sin pozos adentro del escenario
});
const type0 = b => b.type === 'flyer' || b.type === 'serpent';
const bossPace = b => min(2, (b.rage ? 1.28 : 1) * b.lvl);
// por cada energía que pierde se mueve un 8% más rápido (pedido de Fede). Los avisos antes de atacar y el rato que queda mareado duran siempre lo mismo
const prisa = b => b.st === 'tele' || b.cast ? 1 : 1 + min(.35, (b.max - b.hp) * .08);
const INTRO = () => gmode === 'rush' ? 1.5 : 2.2; // segundos de presentación
// lo que patea el gato sale derecho hacia donde mira; si no fue una patada, solo vuela por el aire
function bossAmmo(spr, x, h) { if (!boss) return; if (cat.kick > 0) boss.ammo.push({ spr, x, h, d: 1.6, vx: face * 320, vy: 62 }); else fling(spr, x, h, face * 120, 170); }
function bossSpawn() {
  const b = boss; if (objs.filter(o => o.t === 'hz' && !o.gone && o.x > b.cam).length >= 3) return;
  const id = pick(b.ammoIds), mov = HZ[id].b !== 'st'; let x = mov ? b.cam + W - 16 : lerp(dist, b.hidden ? b.x0 + rand() * (b.x1 - b.x0) : b.x, .3 + rand() * .4);
  if (!mov && abs(x - dist) < 30) x = dist + (x >= dist ? 34 : -34); x = clamp(x, b.x0 + 8, b.x1 - 6);
  const o = addHz(id, x, 0); if (o && !mov) { o.oy = 120; o.fallIn = 1; }
}
function knock(dir, v = 190, d = .2) { const b = boss; if (!b) return; b.kv = dir * v; b.kb = d; }
function clang(x, h) { burst(x, h, ['#fff', '#9fd8ff'], 7); floatTxt(words280('¡CLANG!', 'CLANG!', 'CLANG!'), x, h + 8, '#9fd8ff'); beep(1500, .12, 700, .07, 'square'); }
function bossHit(force) {
  const b = boss; if (!b || b.dead || b.safe > 0 || (!force && b.hitT > 0)) return false; // b.safe: después de un golpe es invencible un ratito, así dos ataques juntos nunca sacan dos vidas
  if (!force && b.shield) { clang(b.x, b.h + b.hh * .6); b.hitT = .3; return false; }
  impact280(.06); b.hp--; b.dolor = .4; b.hitT = b.safe = .9; b.white = .16; b.sq = 1; shake = .2; score += 60; sfx('smash'); burst(b.x, b.h + b.hh * .6, ['#fff', GOLD, '#ff5a7a'], 16); floatTxt('¡PUM!', b.x, b.h + b.hh + 8, '#fff'); if (ring) ring.joy = t + 1;
  fx.push({ ring: 26, x: b.x, h: b.h + 2, vx: 0, vy: 0, g: 0, d: .3, d0: .3 });
  if (b.hp <= 0) { b.dead = 1; b.shots = []; b.waves = []; b.marks = []; b.cast = b.ask = b.hats = null; b.hidden = false; for (const q of b.mobs) burst(q.x, q.h + 6, '#fff', 8); b.mobs = []; for (const o of objs) if (o.t === 'hz' && o.x > b.cam - 10) o.gone = true; if (ring) ring.joy = t + 6; sfx('star'); return true; }
  if (b.type === 'splitter') split(b);
  if (!b.rage && b.hp <= b.max / 2) { b.rage = 1; b.roar = .9; b.cast = null; floatTxt(words280('¡SE ENOJÓ!', 'ANGRY!', 'FICOU BRAVO!'), b.x, b.h + b.hh + 20, '#ff5a5a'); sfx('boss'); fx.push({ ring: 60, x: b.x, h: b.h + 6, vx: 0, vy: 0, g: 0, d: .5, d0: .5, tint: '#ff6a5a' }); }
  recoil(b); return true;
}
// después de un golpe se aleja de un salto y contraataca: no se lo puede pisar una y otra vez sin parar
function recoil(b) {
  if (b.type === 'quiz') return; b.stun = 0; b.cast = null; b.on = b.go = null; b.base = 0; b.twice = b.lined = 0;
  if (b.type === 'hider') { b.st = 'hid'; b.tm = 0; b.nx = null; b.hidden = true; return; } if (b.type === 'trick') { if (b.st === 'atk') b.cnt = 9; b.tm = 0; return; }
  b.safe = b.hitT = 1.1; if (b.type === 'serpent') { b.st = 'pass'; b.cnt = 0; b.pat = (b.pat || 0) + 1; return; }
  b.st = ['hopper', 'splitter'].includes(b.type) ? 'sit' : b.type === 'summoner' ? 'call' : 'idle'; b.flee = { t: 0, x0: b.x, h0: b.h, x1: dist - b.x0 > b.x1 - dist ? b.posL : b.posR, h1: b.air };
  if (abs(b.flee.x1 - dist) < b.half + 20) b.flee.x1 = b.flee.x1 === b.posL ? b.posR : b.posL; sfx('jump');
}
function split(b) { // la muñeca se abre y sale una más chica y más rápida
  const size = min(2, fl((b.max - b.hp) * 3 / b.max)); if (size === b.size) return; b.size = size; const old = b.j ? cuadroDe(b) : b.fr[0];
  for (const s of [-1, 1]) fling(tinted(old, '#2b1838', .15), b.x + s * 6, b.h + 12, s * 120, 170, s * 7);
  if (b.j) { b.esc = PARTIDO[size - 1] || .56; const m = medidaJefe(b.z, b.esc); b.w = m.w; b.hh = m.hh; b.half = m.w / 2 + 6; b.posL = b.x0 + b.half; b.posR = b.x1 - b.half; mobs(b, size); return; }
  b.fr = splitFrames(b.z, size); b.w = b.fr[0].nw * .7; b.hh = b.fr[0].nh * .85; b.half = b.fr[0].nw * .5 + 3; b.posL = b.x0 + b.half; b.posR = b.x1 - b.half; mobs(b, size);
}
const splitFrames = (zz, size) => cache('split' + zz + size, () => bossFrames(zz).map(f => { const k = size === 1 ? .74 : .52, c = mk(f.width * k, f.height * k), x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(f, 0, 0, c.width, c.height); c.ax = rd(f.ax * k); c.ay = c.height - max(0, rd((f.height - f.ay) * k)); c.nw = f.nw * k; c.nh = f.nh * k; return c; }));
function bossWin() {
  const b = boss, coins = 50 + 20 * b.n;
  if (!b.golpe) stat('jefeLimpio');
  money += coins; score += 300; life = min(maxLife(), life + 1);
  for (let i = 0; i < 18; i++) fx.push({ coin: 1, x: b.x, h: b.h + 10, vx: rand() * 240 - 150, vy: 120 + rand() * 160, d: .9, g: 460 });
  if (!save.bosses) save.bosses = []; const first = !save.bosses.includes(z), was = rushOpen(); if (first) save.bosses.push(z); save.bossWins = (save.bossWins || 0) + 1;
  const L0 = save.bossLog || (save.bossLog = {}), q = L0[z] || (L0[z] = { n: 0, t: 0 }); q.n++; q.t = q.t ? min(q.t, b.time) : b.time; q.t = rd(q.t * 10) / 10; write();
  say(!was && rushOpen() ? words280('¡BOSS RUSH DESBLOQUEADO!', 'BOSS RUSH UNLOCKED!', 'BOSS RUSH LIBERADO!') : '¡JEFE VENCIDO! +' + coins + ' MONEDAS', 3.2); sfx('souv'); for (const p of b.plats) p.dead = true; boss = null; face = 1; flash = .6;
}

/* ---------- ataques: todos avisan antes (b.cast) ---------- */
const shot = (b, o) => { b.shots.push({ g: 520, vx: 0, vy: 0, r: 5, k: 1, spr: b.cfg.s, ...o }); };
const mouth = b => b.j ? puntoJefe(b, ['lob', 'lob3', 'bomb'].includes(b.gesto) ? 'mano' : 'boca') : [b.x + (dist < b.x ? -1 : 1) * b.w * .35, b.h + b.hh * .6];
function lobTo(b, tx, T2, o) { const [x, h] = mouth(b); shot(b, { x, h, vx: (clamp(tx, b.x0, b.x1) - x) / T2, vy: (3 - h + 260 * T2 * T2) / T2, ...o }); }
const ATK = {
  lob: b => { lobTo(b, dist + cat.mv * 50, .95); if (b.rage) lobTo(b, dist - (cat.mv || face) * 46, 1.2); sfx('swoop'); },
  lob3: b => { for (const i of [-1, 0, 1]) lobTo(b, dist + i * 52, 1 + i * .12); sfx('swoop'); },
  rain: b => { const n = b.rage ? 2 : 1; for (let i = -n; i <= n; i++) shot(b, { x: clamp(dist + i * 38 + cat.mv * 26, b.x0, b.x1), h: 160 + abs(i) * 30, vy: 40, g: 300 }); sfx('swoop'); },
  wave: (b, m) => { b.sq = 1; shake = .22; sfx('land'); for (const d of [-1, 1]) b.waves.push({ x: b.x + d * b.w * .4, d, v: 92 * min(m, 1.5) }); puff(b.x, b.h + 1, 8); },
  roll: (b, m) => { const d = dist < b.x ? -1 : 1; shot(b, { x: b.x + d * b.w * .4, h: 6, vx: d * 88 * min(m, 1.5), g: 0, roll: 1, r: 6 }); if (b.rage) b.later = [.7, 'roll']; sfx('swoop'); },
  fan: b => { const [x, h] = mouth(b), a0 = Math.atan2(cat.y + 6 - h, dist - x), n = b.rage ? 2 : 1; for (let i = -n; i <= n; i++) shot(b, { x, h, vx: cos(a0 + i * .3) * 105, vy: sin(a0 + i * .3) * 105, g: 0 }); sfx('swoop'); },
  aim: b => { const [x, h] = mouth(b), d = hypot(dist - x, cat.y + 5 - h) || 1; shot(b, { x, h, vx: (dist - x) / d * 165, vy: (cat.y + 5 - h) / d * 165, g: 0 }); if (b.rage) b.later = [.4, 'aim1']; sfx('swoop'); },
  aim1: b => { const r = b.rage; b.rage = 0; ATK.aim(b); b.rage = r; },
  fire3: b => { ATK.fan(b); for (const s of b.shots) if (s.spr === 'fuego') s.k = 0; },
  drop3: b => { for (const i of [-1, 0, 1]) shot(b, { x: b.x + i * 16, h: b.h, vx: i * 34, vy: 30, g: 300 }); sfx('swoop'); },
  bomb: b => { const d = dist < b.x ? -1 : 1; shot(b, { x: b.x + d * b.w * .3, h: b.h + b.hh * .6, vx: d * (70 + rand() * 40), vy: 130, bnc: 4, r: 6 }); if (b.rage) shot(b, { x: b.x + d * b.w * .3, h: b.h + b.hh * .6, vx: d * 130, vy: 170, bnc: 4, r: 6 }); sfx('swoop'); },
  boomer: b => { const [x, h] = mouth(b), d = dist < b.x ? -1 : 1; shot(b, { x, h: min(h, 22), vx: d * 210, vy: -max(0, min(h, 22) - 7) * 1.1, g: 0, back: -d * 190, spin: 1 }); sfx('swoop'); },
  pillars: b => { const n = b.rage ? 2 : 1; for (let i = -n; i <= n; i++) b.marks.push({ x: clamp(dist + i * 42 + cat.mv * 18, b.x0, b.x1), t: -abs(i) * .14 }); sfx('pop'); },
  mobs: b => mobs(b, b.cfg.mob || 2)
};
function mobs(b, n) {
  const fly = ['flyer', 'serpent'].includes(b.type) || [24, 29].includes(b.z), fr = cache('mobf' + b.z, () => { const [, id, , fi] = BOSS[b.z], f = frames(HZ[id]); return fi != null ? [f[min(fi, f.length - 1)]] : f.slice(0, 2); });
  for (let i = 0; i < n && b.mobs.length < 4; i++) { const s = i % 2 ? 1 : -1, k = fly ? 'fly' : ['hopper', 'splitter'].includes(b.type) ? 'hop' : 'walk'; b.mobs.push({ x: clamp(b.x + s * 14, b.x0 + 6, b.x1 - 6), h: b.h + 14, vx: s * 70, vy: 170, k, fr, w: min(24, sprW(fr[0]) * .7), hh: min(22, sprH(fr[0]) * .8), t: rand() * 3, born: .5 }); }
  sfx('door');
}
function cast(b, n) { b.cast = { n: n || pickAtk(b), t: .5 / min(bossPace(b), 1.5) }; sfx('pop'); }
function pickAtk(b) { const a = b.cfg.a.filter(q => (q !== b.last || b.cfg.a.length < 2) && !(q === 'mobs' && b.mobs.length)); return b.last = pick(a.length ? a : b.cfg.a); }

/* ---------- pelea ---------- */
function bossTick(dt, wdt, sp) {
  const b = boss, c = cat, m = bossPace(b);
  if (b.kb > 0) { b.kb -= dt; dist += b.kv * dt; }
  if (b.cfg.g === 'hielo' && !frenaU(b)) { b.slip += ((c.mv || 0) * sp * .55 - b.slip) * min(1, dt * 2.4); if (!c.mv && c.gr) dist += b.slip * dt; } // el piso helado sigue llevando al gato un ratito
  if (b.cfg.g === 'viento' && !b.dead && b.st !== 'enter' && b.st !== 'intro') { const u = b.t % 8; b.wind = u > 5 ? (fl(b.t / 8) % 2 ? 1 : -1) : 0; if (b.wind) { dist += b.wind * 34 * dt; if (rand() < .4) fx.push({ x: b.cam + (b.wind > 0 ? 0 : W), h: 6 + rand() * 90, vx: b.wind * 260, vy: 0, c: '#ffffffb0', d: .9, s: 2, g: 0 }); } }
  dist = clamp(dist, b.x0, b.x1);
  b.fr0 += wdt; b.t += wdt; b.tm += wdt; b.hitT = max(0, b.hitT - dt); b.safe = max(0, (b.safe || 0) - dt); b.white = max(0, (b.white || 0) - dt); b.sq = max(0, (b.sq || 0) - dt * 4);
  for (const o of objs) { if (o.fallIn) { o.oy = max(0, o.oy - 250 * wdt); if (!o.oy) o.fallIn = 0; } if (o.t === 'hz' && o.x < b.cam - 14) o.gone = true; }
  platsTick(b, wdt); moverJefe(b, wdt); if (b.type === 'splitter') prepararJefe(b.z);
  if (b.dead) { b.dead -= dt; b.h = max(b.type === 'quiz' ? b.base : 0, b.h - 120 * dt); if (rand() < .55) burst(b.x + rand() * b.w - b.w / 2, b.h + rand() * b.hh, [GOLD, '#fff', '#ff8a2a'], 5); if (b.dead <= 0) bossWin(); return; }
  if (b.st === 'enter') { // entra en escena
    if (b.drop) { b.h = max(b.air, b.h - 260 * wdt * (b.air ? .7 : 1.4)); if (b.h <= b.air) { b.st = 'intro'; if (!b.air) { shake = .3; sfx('land'); puff(b.x, 1, 10); } } } else { b.x -= 190 * wdt; if (b.x <= b.home) { b.x = b.home; b.st = 'intro'; } }
    if (b.st === 'intro') { b.tm = 0; b.t = 0; } return;
  }
  if (b.st === 'intro') { // presentación: el jefe posa y el gato ya puede probar los controles
    if (b.tm > .55 && !b.howl) { b.howl = 1; sfx('boss'); shake = .25; for (let i = 0; i < 3; i++) fx.push({ ring: 34 + i * 18, x: b.x, h: b.h + b.hh * .5, vx: 0, vy: 0, g: 0, d: .4 + i * .1, d0: .4 + i * .1, tint: T.pal[6] }); if (ring) ring.joy = t + 1; }
    b.h = b.air + abs(sin(b.tm * 7)) * (b.tm > .5 && b.tm < 1.4 ? 7 : 0); if (!b.air && b.type !== 'hider') dist = min(dist, b.x - b.w / 2 - 6); if (b.tm >= INTRO()) begin(b); return; // nadie queda encerrado detrás
  }
  b.time += wdt; helpDrop(b, wdt); const calm = b.type === 'quiz' || b.type === 'trick' && b.st !== 'atk';
  if (!calm) { b.ammoT -= wdt; if (b.ammoT <= 0) { bossSpawn(); b.ammoT = 3 / min(m, 1.4); } }
  if (b.later) { b.later[0] -= wdt; if (b.later[0] <= 0) { const q = b.later[1]; b.later = null; const r = b.rage; if (q === 'roll') b.rage = 0; ATK[q](b, m); b.rage = r; } }
  b.ghost = false;
  if (b.flee) {
    const f = b.flee; f.t += wdt; const u = min(1, f.t / .62); b.x = lerp(f.x0, f.x1, u); b.h = lerp(f.h0, f.h1, u) + 4 * 40 * u * (1 - u); b.ghost = true; b.hurt = b.soft = false; b.tm = 0;
    if (u >= 1) { b.flee = null; b.h = f.h1; b.sq = .8; puff(b.x, b.h + 1, 5); if (!b.roar && b.type !== 'summoner') cast(b); }
  } else if (b.roar > 0) { b.roar -= wdt; b.tm = 0; }
  else if (b.stun > 0) { b.stun -= wdt; b.soft = true; b.hurt = false; b.tm = 0; if (!b.hats && b.type !== 'quiz') b.h = max(b.on && !b.on.dead ? b.base : 0, b.h - 150 * wdt); }
  else {
    if (b.cast) { b.cast.t -= wdt; if (b.cast.t <= 0) { const n = b.cast.n; b.cast = null; b.act = .22; b.cnt++; b.tm = 0; ATK[n](b, m); } }
    b.act = max(0, (b.act || 0) - wdt); const p = prisa(b); b.tm += wdt * (p - 1); MOVE[b.type](b, c, m, b.type === 'quiz' ? wdt : wdt * p, sp);
  }
  if (!boss || state !== 'run') return;
  mobTick(b, c, m, wdt); if (state !== 'run' || !boss) return;
  shotTick(b, c, wdt); if (state !== 'run' || !boss) return;
  touchBoss(b, c, dt);
}
// ayuda: si el gato está lastimado, cada tanto cae una sandía (o un escudo, si juega con un solo corazón)
function helpDrop(b, dt) {
  if (life < maxLife() || (maxLife() < 2 && !suit)) b.aid = (b.aid ?? 9) - dt; if (!(b.aid <= 0)) return; b.aid = 17;
  if (!objs.some(o => o.t === 'item' && !o.gone)) addObj({ t: 'item', k: life < maxLife() ? 'melon' : 'armor', x: clamp(dist < b.x ? b.x0 + 24 + rand() * 40 : b.x1 - 24 - rand() * 40, b.x0 + 10, b.x1 - 10), h: 16 });
}
function begin(b) {
  b.t = b.tm = 0; b.h = b.air; b.hidden = b.type === 'hider'; b.st = { hider: 'hid', hopper: 'sit', splitter: 'sit', serpent: 'hover', quiz: 'rest', trick: 'atk', summoner: 'call' }[b.type] || 'idle';
  if (b.type === 'quiz') b.shield = true; if (b.type === 'summoner') cast(b, 'mobs');
  say({ quiz: words280('¡RESPONDÉ BIEN PARA GANARLE!', 'ANSWER RIGHT TO WIN!', 'RESPONDA CERTO PARA VENCER!'), summoner: words280('¡SUS SECUACES LE DAN ESCUDO!', 'ITS MINIONS SHIELD IT!', 'OS CAPANGAS DÃO ESCUDO!'), guard: words280('¡ATACALO POR ATRÁS O POR ARRIBA!', 'HIT IT FROM BEHIND OR ABOVE!', 'ATAQUE POR TRÁS OU POR CIMA!'), trick: words280('¡NO PIERDAS DE VISTA EL ESCONDITE!', 'KEEP YOUR EYE ON THE RIGHT ONE!', 'NÃO PERCA O ESCONDERIJO DE VISTA!') }[b.type] || (b.cfg.pin ? words280('¡PINCHA! NO LO PISES', 'SPIKY! DO NOT STOMP IT', 'ESPINHOSO! NÃO PISE') : words280('¡PISALO O PATEALE COSAS!', 'STOMP IT OR KICK THINGS AT IT!', 'PISE NELE OU CHUTE COISAS!')), 3);
}
const tired = (b, s) => { b.stun = s; b.cast = null; sfx('land'); };
const goTo = (b, x, v) => { const d = x - b.x; b.x += clamp(d, -v, v); return abs(d) <= v; };
const MOVE = {
  thrower(b, c, m, dt) { // tira, camina al otro lado y cada tanto se cansa
    b.hurt = true; b.soft = false; if (b.cast) return;
    if (b.st === 'walk') { b.h = abs(sin(b.t * 9)) * 3; if (goTo(b, b.tx, 62 * m * dt)) { b.st = 'idle'; b.tm = 0; b.h = 0; } return; }
    b.h = 0; if (b.tm < 1.15 / m) return;
    if (b.cnt >= 4) { b.cnt = 0; tired(b, 1.7 / min(m, 1.3)); return; } if (b.cnt === 2 && !b.moved) { b.moved = 1; b.st = 'walk'; b.tx = b.x > (b.x0 + b.x1) / 2 ? b.posL : b.posR; return; } if (b.cnt !== 2) b.moved = 0;
    cast(b);
  },
  charger(b, c, m, dt) {
    if (b.st === 'idle') { b.hurt = true; b.soft = false; if (b.cast) return; if (b.tm > .7 / m) { b.alt = !b.alt; if (!b.alt) { b.st = 'tele'; b.leap = b.cfg.a.includes('wave') && rand() < (b.rage ? .5 : .3); b.tm = 0; sfx('pop'); } else cast(b); } }
    else if (b.st === 'tele') { if (b.tm > .55) { b.st = b.leap ? 'leap' : 'dash'; b.fx0 = b.x; b.side = b.x > (b.x0 + b.x1) / 2 ? 1 : -1; b.tm = 0; sfx('swoop'); } }
    else if (b.st === 'leap') { const u = min(1, b.tm / (.95 / min(m, 1.3))), end = b.side > 0 ? b.posL : b.posR; b.x = lerp(b.fx0, end, u); b.h = 4 * (H < 260 ? clamp(104 - b.hh, 44, 62) : 62) * u * (1 - u); /* en horizontal, un jefe alto no se mete debajo del cartel */ b.ghost = true; if (u >= 1) { b.h = 0; ATK.wave(b, m); b.st = 'idle'; tired(b, 1.3); } }
    else { b.ghost = true; b.x -= b.side * 215 * min(m, 1.5) * dt; const end = b.side > 0 ? b.posL : b.posR; if (rand() < .5) puff(b.x + b.side * b.w / 2, 1, 1); if ((b.x - end) * b.side <= 0) { b.x = end; shake = .25; if (b.rage && !b.twice) { b.twice = 1; b.st = 'tele'; b.leap = 0; b.tm = .2; } else { b.twice = 0; b.st = 'idle'; tired(b, 1.6 / min(m, 1.3)); } } }
  },
  flyer(b, c, m, dt) {
    b.hurt = true; b.soft = true; const mid = (b.x0 + b.x1) / 2, span = (b.x1 - b.x0) / 2 - b.half + 4;
    if (b.st === 'idle') { b.a = (b.a || 0) + dt * .8 * m; goTo(b, mid + sin(b.a) * span, 130 * m * dt); b.h += (46 + sin(b.t * 2.3) * 6 - b.h) * min(1, dt * 4); if (!b.cast && b.tm > 1.3 / m) { b.tm = 0; if (b.cnt >= 2) { b.cnt = 0; b.st = b.low = b.low === 'swoop' ? 'pass' : 'swoop'; b.fx0 = b.x; b.tx = clamp(dist, b.posL, b.posR); b.side = b.x > dist ? 1 : -1; sfx('swoop'); } else cast(b); } }
    else if (b.st === 'swoop') { const u = min(1, b.tm / (.8 / min(m, 1.4))); if (u < .35) { b.h = 46 + u * 30; b.tx = clamp(dist, b.posL, b.posR); } else { const v = (u - .35) / .65; b.x = lerp(b.fx0, b.tx, v); b.h = lerp(56, 0, v * v); } if (u >= 1) { b.h = 0; shake = .2; puff(b.x, 1, 8); b.st = 'idle'; tired(b, 1.5 / min(m, 1.3)); } }
    else { b.ghost = true; if (!b.lined) { const e = b.side > 0 ? b.posR : b.posL; b.h += (13 - b.h) * min(1, dt * 7); if (goTo(b, e, 190 * dt) && b.h < 16) { b.lined = 1; b.tm = 0; } } else if (b.tm > .35) { b.x -= b.side * 190 * min(m, 1.4) * dt; b.h = 13; const e = b.side > 0 ? b.posL : b.posR; if ((b.x - e) * b.side <= 0) { b.x = e; b.lined = 0; b.st = 'idle'; b.tm = 0; } } }
  },
  hopper(b, c, m, dt) {
    b.hurt = true; b.soft = true; const f = 1 + b.size * .22;
    if (b.st === 'sit') {
      if (b.on && b.on.dead) { b.on = null; b.base = 0; } b.h += clamp(b.base - b.h, -200 * dt, 200 * dt); if (b.cast) return;
      if (b.tm > .5 / (m * f)) {
        b.hops = (b.hops || 0) + 1; if (b.hops % 4 === 0) { cast(b); b.tm = 0; return; } if (b.hops % 7 === 0) { tired(b, 1.2); return; }
        const big = b.hops % 5 === 0, ps = b.plats.filter(p => !p.dead && p !== b.on), pl = !big && ps.length && rand() < .4 ? pick(ps) : null; b.st = 'hop'; b.big = big; b.tm = 0; b.fx = b.x; b.fh = b.h; b.on = null; b.go = pl;
        b.tx = pl ? (pl.x0 + pl.x1) / 2 : clamp(dist + (big ? 0 : (c.mv || 0) * 40 + (rand() - .5) * 90), b.posL, b.posR); b.th = pl ? pl.h : 0; b.ap = big ? 78 : 30 + rand() * 22; sfx('jump');
      }
    } else {
      const u = min(1, b.tm / ((b.big ? 1 : .62) / min(m * f, 1.7))); if (b.go && !b.go.dead) { b.tx = (b.go.x0 + b.go.x1) / 2; b.th = b.go.h; }
      b.x = b.fx + (b.tx - b.fx) * u; b.h = b.fh + (b.th - b.fh) * u + 4 * b.ap * u * (1 - u);
      if (u >= 1) { b.st = 'sit'; b.tm = 0; b.on = b.go && !b.go.dead ? b.go : null; b.base = b.on ? b.th : 0; b.sq = .8; puff(b.x, b.base + 1, 3); if (b.big) ATK.wave(b, m); }
    }
  },
  splitter(b, c, m, dt) { MOVE.hopper(b, c, m, dt); },
  hider(b, c, m, dt) {
    if (b.st === 'hid') {
      b.hidden = true; b.hurt = b.soft = false;
      if (!b.nx) { const sp2 = [.12, .32, .52, .72, .9].map(u => ({ x: b.x0 + (b.x1 - b.x0) * u, h: 0 })).concat(b.plats.filter(p => !p.dead && !p.q.m && !p.q.k).map(p => ({ x: (p.x0 + p.x1) / 2, h: p.h }))).filter(q => abs(q.x - dist) > 34); b.nx = sp2.sort(() => rand() - .5).slice(0, b.rage ? 3 : 2); } // uno es el verdadero, el otro es un engaño
      if (b.tm > 1.25 / m) { const q = b.nx[0]; for (const e of b.nx.slice(1)) { puff(e.x, e.h, 7, '#d8c8ff'); } b.st = 'show'; b.tm = 0; b.x = clamp(q.x, b.posL, b.posR); b.base = q.h; b.nx = null; b.hidden = false; b.thrown = false; sfx('pop'); }
    } else {
      const up = min(1, b.tm / .22), stay = 2.1, dn = b.tm > stay ? (b.tm - stay) / .22 : 0; b.h = b.base - b.hh * (1 - up) - b.hh * dn; b.hurt = up >= 1 && !dn; b.soft = up >= 1;
      if (!b.thrown && b.tm > .3) { b.thrown = true; const tm = b.tm; cast(b); b.tm = tm; } if (b.act > .2 && b.tm < 1) b.tm = 1; if (b.tm > stay + .24) { b.st = 'hid'; b.tm = 0; b.hidden = true; }
    }
  },
  summoner(b, c, m, dt) { // con secuaces vivos tiene escudo; al quedarse solo se marea
    b.hurt = true; const alive = b.mobs.length; b.shield = alive > 0; b.soft = !alive; if (b.air !== undefined && b.z === 24) b.h += (30 + sin(b.t * 2) * 5 - b.h) * min(1, dt * 3); if (b.cast) return;
    if (b.had && !alive) { b.had = 0; b.wait = 0; tired(b, 2.6 / min(m, 1.3)); return; } if (alive) b.had = 1;
    b.a = (b.a || 0) + dt * .5; goTo(b, b.side > 0 ? b.posR : b.posL, 26 * dt * m); if (!alive && (b.wait = (b.wait || 0) + dt) > 1.6) { b.side = -b.side; cast(b, 'mobs'); b.cfg2 = 1; b.wait = 0; return; } if (b.tm > 2.4 / m) { b.tm = 0; cast(b); }
  },
  guard(b, c, m, dt) { // el escudo tapa el frente; después de la estocada queda trabado
    b.hurt = true; b.soft = true; const want = dist < b.x ? -1 : 1; if (b.st !== 'thrust' && want !== b.dir) { b.turn = (b.turn || 0) + dt; if (b.turn > .55 / m) { b.dir = want; b.turn = 0; } } else b.turn = 0; if (b.cast) return;
    if (b.st === 'idle') { const far = abs(dist - b.x); if (far > b.w / 2 + 24) goTo(b, clamp(dist, b.posL, b.posR), 40 * m * dt); if (b.tm > 1.5 / m) { b.tm = 0; if (far < 74) { b.st = 'tele'; sfx('pop'); } else cast(b); } }
    else if (b.st === 'tele') { if (b.tm > .5) { b.st = 'thrust'; b.tm = 0; sfx('swoop'); } }
    else { const u = b.tm / .3; b.x = clamp(b.x + b.dir * 170 * dt * (u < 1 ? 1 : 0), b.posL, b.posR); const tip = b.x + b.dir * (b.j ? 52 : b.w / 2 + 16); /* la lanza que se ve, de la punta al escudo */ if (abs(tip - dist) < (b.j ? 12 : 14) && cat.y < 22 && damage()) { knock(b.dir); if (state !== 'run') return; } if (u >= 1) { b.st = 'idle'; tired(b, 1.4 / min(m, 1.3)); } }
  },
  serpent(b, c, m, dt) {
    b.hurt = true; b.soft = true; const L0 = b.x0 - 90, R0 = b.x1 + 90, ox = b.x, oh = b.h;
    if (b.st === 'hover') { goTo(b, b.side > 0 ? b.posR : b.posL, 90 * dt); b.h += (40 + sin(b.t * 3) * 7 - b.h) * min(1, dt * 3); if (!b.cast && b.tm > 1 / m) { b.tm = 0; if (b.cnt >= 2) { b.cnt = 0; b.st = 'pass'; b.pat = (b.pat || 0) + 1; sfx('swoop'); } else cast(b); } }
    else if (b.st === 'pass') { b.ghost = true; b.x -= b.side * 118 * min(m, 1.5) * dt; const u = (b.x - b.x0) / (b.x1 - b.x0), h = b.pat % 2 ? 34 + 27 * sin(u * PI * 3 + b.pat) : 9 + 60 * abs(sin(u * PI * 2)); b.h += (h - b.h) * min(1, dt * 6); if (b.x < L0 || b.x > R0) { b.st = 'back'; b.tm = 0; b.side = -b.side; } }
    else { b.ghost = true; b.x = b.side > 0 ? R0 : L0; if (b.tm > .6) { b.h = 40; b.st = 'hover'; b.tm = 0; } }
    b.trail = b.trail || []; b.gone = (b.gone || 0) + hypot(b.x - ox, b.h - oh); if (b.gone > 1.5) { b.gone = 0; b.trail.unshift([b.x, b.h + 8]); b.trail.length = min(b.trail.length, 90); }
    if (b.hitT <= 0) for (const q of anillosDe(b).slice(1)) { if (b.st === 'pass' && abs(q[0] - dist) < 6 && q[1] < cat.y + CAT_H && q[1] > cat.y - 4) { if (damage()) knock(-b.side); if (state !== 'run') return; } }
  },
  quiz(b, c, m, dt) {
    b.hurt = b.st !== 'ask'; b.soft = false; b.base = 0; b.h = abs(sin(b.t * 2)) * 2; if (b.cast) return;
    if (b.st === 'rest') { if (b.tm > (b.asked.length ? .7 : 2.2)) { if (b.wrong > 0) { b.wrong--; cast(b); } else ask(b); } return; }
    const q = b.ask; q.t -= dt; q.read += dt; if (q.done) { if ((q.done -= dt) <= 0) { b.ask = null; b.st = 'rest'; b.tm = 0; } return; }
    if (q.t <= 0) return answer(b, -1);
    if (q.read > .5) q.xs.forEach((x, i) => { if (q.done || b.ask !== q) return; const dx = abs(x - dist), up = c.vy > 20 && !c.gr && dx < 11 && c.y + CAT_H > 25 && c.y < 40, kk = c.kick > .04 && dx < 22 && (x - dist) * face > -6 && c.y > 14; if (up || kk) { if (up) c.vy = -60; answer(b, i); } });
  },
  trick(b, c, m, dt) {
    const H0 = b.hats;
    if (b.st === 'atk') { b.hidden = false; b.hurt = b.soft = true; b.h = abs(sin(b.t * 3)) * 2; if (b.cast) return; if (b.cnt >= 2 + (b.rage ? 1 : 0)) { b.cnt = 0; b.st = 'in'; b.tm = 0; b.hats = [.18, .46, .74].map(u => ({ x: b.x0 + (b.x1 - b.x0) * u, h: 90 })); b.in = fl(rand() * 3); b.sw = 3 + (b.rage ? 2 : 0) + min(2, b.n); b.fx0 = b.x; b.shots = []; return; } if (b.tm > .9 / m) cast(b); return; }
    b.hurt = b.soft = false;
    if (b.st === 'in') { for (const q of H0) q.h = max(0, q.h - 190 * dt); const u = clamp((b.tm - .6) / .6, 0, 1), q = H0[b.in]; b.x = lerp(b.fx0, q.x, u); b.h = 4 * 34 * u * (1 - u); if (b.tm > 1.3) { b.hidden = true; b.h = 0; b.st = 'mix'; b.tm = 9; sfx('door'); } return; }
    if (b.st === 'mix') { const d = .5 / min(m, 1.45); if (b.pair) { const u = min(1, b.tm / d), [i, j, xi, xj] = b.pair; H0[i].x = lerp(xi, xj, u); H0[j].x = lerp(xj, xi, u); H0[i].h = sin(u * PI) * 20; H0[j].h = 0; if (u >= 1) { H0[i].h = 0; b.pair = null; b.tm = 0; } return; } if (b.sw > 0) { b.sw--; const i = fl(rand() * 3), j = (i + 1 + fl(rand() * 2)) % 3; b.pair = [i, j, H0[i].x, H0[j].x]; b.tm = 0; sfx('swoop'); } else { b.st = 'guess'; b.tm = 0; } return; }
    if (b.st === 'guess') { let g2 = -1; H0.forEach((q, i) => { const dx = q.x - dist; if ((c.kick > .04 && dx * face > -6 && abs(dx) < 27 && c.y < 22) || (!c.gr && c.vy < -30 && abs(dx) < 13 && c.y < 22 && c.y > 8)) { g2 = i; if (!c.gr) c.vy = 240; } }); for (const a of b.ammo) H0.forEach((q, i) => { if (abs(q.x - a.x) < 12 && a.h < 24) { a.d = 0; g2 = i; } });
      if (g2 >= 0 || b.tm > 7) { const ok = g2 === b.in; b.hidden = false; b.x = clamp(H0[b.in].x, b.posL, b.posR); for (const q of H0) burst(q.x, 10, ['#c8a0ff', '#fff', GOLD], 9); b.hats = null; b.st = 'atk'; b.tm = 0; b.cnt = 0; if (ok) { floatTxt(words280('¡ACÁ ESTABA!', 'FOUND YOU!', 'ACHEI!'), b.x, b.hh + 18, '#7dff8a'); bossHit(); if (!b.dead && !b.roar) { b.cnt = 0; tired(b, 1.7); } } else { floatTxt(words280('¡NO ERA ESE!', 'WRONG ONE!', 'NÃO ERA ESSE!'), dist, c.y + 30, '#ff8a8a'); cast(b, 'fan'); } } }
  }
};

/* ---------- preguntas ---------- */
function ask(b) {
  let pool = []; try { pool = quizBank().filter(q => !q.art && !q.clue && q.options.length === 3 && (q.id < 10 || q.id % 10 !== 1 || q.id >= 500) && (q.flag === undefined || q.id >= 600)).map(q => [q.prompt, q.options, q.answer]); } catch { }
  pool = quizShuffle(pool).slice(0, 12).concat(quizShuffle(souvenirQuiz.slice()).slice(0, 12).map(([p, ...o]) => [p, quizShuffle(o.slice()), o[0]])).filter(q => !b.asked.includes(q[0]));
  const q = pick(pool); b.asked.push(q[0]); const end = b.posR - b.half - 8, xs = [.12, .5, .88].map(u => lerp(b.x0 + 8, end, u));
  b.ask = { q: q[0], o: q[1], a: q[1].indexOf(q[2]), t: b.rage ? 13 : 16, max: b.rage ? 13 : 16, read: 0, xs }; b.st = 'ask'; b.tm = 0; sfx('star');
}
function answer(b, i) {
  const q = b.ask, ok = i === q.a; q.pick = i; q.done = ok ? 1.1 : 1.9; stat('quizb');
  if (ok) { money += 5; burst(q.xs[i], 36, ['#7dff8a', '#fff', GOLD], 16); floatTxt(words280('¡CORRECTO!', 'CORRECT!', 'CORRETO!'), q.xs[i], 48, '#7dff8a'); sfx('gol'); bossHit(true); }
  else { b.wrong = 2; sfx('hit'); shake = .2; floatTxt(i < 0 ? words280('¡TIEMPO!', 'TIME!', 'TEMPO!') : words280('¡NOP!', 'NOPE!', 'NÃO!'), dist, cat.y + 30, '#ff8a8a'); }
}
const wrapTxt = (s, w) => { const out = []; let l = ''; for (const q of tr(s).split(' ')) { const n = l ? l + ' ' + q : q; if (tw(n) > w && l) { out.push(l); l = q; } else l = n; } out.push(l); return out; };
function drawAsk(b, y) {
  noteT = 0; // ningún aviso tapa la pregunta
  const q = b.ask, w = min(W - 8, 250), x = fl((W - w) / 2), lines = wrapTxt(q.q, w - 12), opts = q.o.map((o, i) => wrapTxt(o, w - 26)), n = lines.length + opts.reduce((s, o) => s + o.length, 0), h = n * 8 + 12, y0 = H < 185 ? y + 7 : y + 45, cs = ['#ff6a8a', '#ffd23a', '#59d0ff'];
  R(x - 1, y0 - 1, w + 2, h + 2, INK); R(x, y0, w, h, '#2b1850f0'); R(x, y0, w, 1, T.pal[6]); let yy = y0 + 5; for (const l of lines) { txt(l, W / 2, yy, '#fff', 1, .5); yy += 8; }
  opts.forEach((o, i) => { const good = q.done && i === q.a, bad = q.done && i === q.pick && !good; if (good || bad) R(x + 2, yy - 2, w - 4, o.length * 8, good ? '#1f7a58' : '#8a2a4a'); R(x + 5, yy - 2, 9, 8, cs[i]); txt('ABC'[i], x + 8, yy, INK); for (const l of o) { txt(l, x + 18, yy, good ? '#fff' : '#f4e8ff'); yy += 8; } });
  const u = clamp(q.t / q.max, 0, 1); R(x + 2, y0 + h - 4, w - 4, 2, '#5a4a7a'); R(x + 2, y0 + h - 4, (w - 4) * u, 2, u < .3 ? '#ff5a5a' : '#7dff8a');
}

/* ---------- secuaces, proyectiles y choques ---------- */
function mobTick(b, c, m, dt) {
  for (const q of b.mobs) {
    q.t += dt; q.born -= dt; if (q.born > 0) { q.x += q.vx * dt; q.vy -= 620 * dt; q.h = max(0, q.h + q.vy * dt); } else if (q.k === 'fly') { const a = Math.atan2(c.y + 10 - q.h, dist - q.x); q.x += cos(a) * 26 * m * dt; q.h += (sin(a) * 18 * m + sin(q.t * 4) * 16) * dt; q.h = max(3, q.h); } else {
      if (q.dir == null || q.x < b.x0 + 4 || q.x > b.x1 - 4) q.dir = q.x < b.x0 + 4 ? 1 : q.x > b.x1 - 4 ? -1 : dist < q.x ? -1 : 1; q.x += q.dir * (q.k === 'hop' ? 40 : 32) * m * dt; if (q.k === 'hop') q.h = abs(sin(q.t * 4)) * 17; else q.h = max(0, q.h - 160 * dt);
    }
    q.x = clamp(q.x, b.x0, b.x1); if (q.born > .1 || q.dead) continue; const dx = q.x - dist, near = abs(dx) < q.w / 2 + 5, top = q.h + q.hh;
    for (const f of fires) if (f.left > 0 && abs(f.x - q.x) < q.w / 2 + 6 && f.h > q.h - 5 && f.h < top + 6) { f.left = 0; q.dead = 1; }
    if (c.kick > .04 && dx * face > -5 && abs(dx) < q.w / 2 + 22 + mod('kick') && q.h < c.y + 15 && top > c.y - 4) { q.dead = 2; b.ammo.push({ spr: q.fr[0], x: q.x, h: q.h + 5, d: 1.5, vx: face * 330, vy: 50, mob: 1 }); sfx('launch'); }
    else if (near && !c.gr && c.vy < -30 && c.y <= top + 3 && c.y >= top - 13) { q.dead = 1; c.vy = 245; c.jumps = min(c.jumps, 1); c.held = true; c.fast = c.boom = false; sfx('stomp'); }
    else if (near && c.y < top - 2 && c.y + (c.slide > 0 && c.gr ? SLIDE_H : CAT_H) > q.h + 1) { if (power > 0) q.dead = 1; else if (damage()) { knock(dx > 0 ? -1 : 1, 130); if (state !== 'run') return; } }
    if (q.dead) { hitsRun++; save.hits++; floatTxt('+' + chainPoints(10), q.x, top + 6); if (q.dead === 1) fling(q.fr[0], q.x, q.h + 6, face * 110, 180); }
  }
  b.mobs = b.mobs.filter(q => !q.dead);
}
function shotTick(b, c, dt) {
  const ch = c.slide > 0 && c.gr ? SLIDE_H : CAT_H;
  for (const s of b.shots) {
    s.vy -= s.g * dt; if (s.back) s.vx += s.back * dt; if (s.back && s.h < 7) { s.h = 7; s.vy = 0; } s.x += s.vx * dt; s.h += s.vy * dt; s.a = (s.a || 0) + dt * (s.roll ? s.vx / 6 : s.spin ? 14 : 0);
    if (s.k && c.kick > .04 && (s.x - dist) * face > -5 && abs(s.x - dist) < 26 + mod('kick') && abs(s.h - c.y - 5) < 15) { s.dead = 1; b.ammo.push({ spr: shotSpr(s.spr), x: s.x, h: s.h, d: 1.5, vx: face * 320, vy: 40 }); floatTxt(words280('¡DEVUELTO!', 'RETURNED!', 'DEVOLVIDO!'), s.x, s.h + 12, '#8dfff6'); score += 10; sfx('launch'); continue; }
    if (abs(s.x - dist) < s.r + 1 && s.h - s.r < c.y + ch && s.h + s.r > c.y + 1) { s.dead = 1; burst(s.x, s.h, '#fff', 5); if (damage()) knock(s.vx >= 0 ? 1 : -1, 90); if (state !== 'run' || !boss) return; }
    else if (s.h <= 2 && !s.roll) { if (s.bnc > 0) { s.bnc--; s.h = 3; s.vy = abs(s.vy) * .8; sfx('pop'); } else { s.dead = 1; burst(s.x, 2, T.pal[6], 5); } }
    if (s.x < b.x0 - 24 || s.x > b.x1 + 24 || s.h > 260) s.dead = 1; else if (s.bnc && (s.x < b.x0 || s.x > b.x1)) s.vx = s.x < b.x0 ? abs(s.vx) : -abs(s.vx);
  }
  b.shots = b.shots.filter(s => !s.dead);
  for (const w of b.waves) { w.x += w.d * w.v * dt; if (rand() < .3) puff(w.x, 1, 1); if (abs(w.x - dist) < 6 && c.y < 7) { w.dead = 1; if (damage()) knock(w.d, 100); if (state !== 'run' || !boss) return; } if (w.x < b.x0 - 8 || w.x > b.x1 + 8) w.dead = 1; } b.waves = b.waves.filter(w => !w.dead);
  for (const q of b.marks) { const was = q.t; q.t += dt; if (was < .8 && q.t >= .8) { sfx('smash'); shake = .12; } if (q.t > .82 && q.t < 1.2 && abs(q.x - dist) < 9 && c.y < 42) { if (damage()) knock(dist < q.x ? -1 : 1, 120); if (state !== 'run' || !boss) return; } } b.marks = b.marks.filter(q => q.t < 1.35);
  for (const a of b.ammo) { // lo pateado: línea casi recta, sin buscar al jefe
    a.d -= dt; a.vy -= 190 * dt; a.x += a.vx * dt; a.h += a.vy * dt; if (a.h < 2) { a.h = 2; a.vy = abs(a.vy) * .5; } if (a.x < b.x0 - 20 || a.x > b.x1 + 30) a.d = 0;
    for (const q of b.mobs) if (!q.dead && q.born <= 0 && abs(q.x - a.x) < q.w / 2 + 6 && a.h < q.h + q.hh + 5 && a.h > q.h - 7) { q.dead = 1; a.d = 0; fling(q.fr[0], q.x, q.h + 6, a.vx * .5, 180); floatTxt('+' + chainPoints(15), q.x, q.h + 20); }
    if (a.d > 0 && !b.hidden && !b.dead && (b.j ? solidoJefe(b, a.x - 5, a.x + 5, a.h - 5, a.h + 5) > 3 : abs(b.x - a.x) < b.w / 2 + 6 && a.h > b.h - 6 && a.h < b.h + b.hh + 6)) {
      a.d = 0; if (b.type === 'guard' && b.stun <= 0 && a.vx * b.dir < 0) { clang(a.x, a.h + 6); shot(b, { x: a.x - b.dir * -8, h: max(8, a.h), vx: b.dir * 120, vy: 60, g: 260 }); continue; }
      if (b.type === 'summoner' && a.mob && b.shield) { b.shield = false; for (const q of b.mobs) { q.dead = 1; burst(q.x, q.h + 6, '#fff', 8); } b.had = 0; bossHit(true); if (!b.dead) tired(b, 2); continue; } bossHit();
    }
  }
  b.mobs = b.mobs.filter(q => !q.dead); b.ammo = b.ammo.filter(a => a.d > 0);
}
function touchBoss(b, c, dt) {
  if (b.hidden || b.dead) return; if (b.j) return touchJefe(b, c, dt); const top = b.h + b.hh, dx = b.x - dist, near = abs(dx) < b.w / 2 + 5; let side = dx > 0 ? -1 : 1;
  if (!c.gr && (side > 0 ? b.x + b.w / 2 + 14 > b.x1 : b.x - b.w / 2 - 14 < b.x0)) side = -side; // contra la pared no hay lugar: el rebote lo saca para el otro lado
  for (const f of fires) if (f.left > 0 && abs(f.x - b.x) < b.w / 2 + 7 && f.h > b.h - 5 && f.h < top + 6) { f.left = 0; if (f.hair) { b.chip += .34; burst(f.x, f.h, '#ffab52', 5); if (b.chip < 1) continue; b.chip = 0; } bossHit(); if (b.dead) return; }
  // pisotón: siempre rebota, así el gato nunca lo atraviesa desde arriba
  if (near && !c.gr && c.vy < -30 && c.y <= top + 3 && c.y >= top - 14) {
    c.jumps = min(c.jumps, 1); c.held = true; c.fast = c.boom = false; c.y = top + 1; c.vy = 270; knock(side, b.cfg.pin || b.shield || side === (dx > 0 ? 1 : -1) ? 190 : 90, .35); sfx('stomp');
    if (b.cfg.pin && b.stun <= 0) { floatTxt(words280('¡PINCHA!', 'OUCH!', 'ESPINHO!'), dist, c.y + 24, '#ff8a8a'); damage(); return; } if (b.type === 'quiz') return void clang(b.x, top); bossHit(); return;
  }
  if (b.soft && b.hitT <= 0 && c.kick > .04 && dx * face > -4 && abs(dx) < b.w / 2 + 21 + mod('kick') && b.h < c.y + 15 && top > c.y - 4) {
    if (b.type === 'guard' && b.stun <= 0 && side === b.dir) { clang(dist + face * 12, c.y + 10); b.hitT = .25; knock(side, 170); return; } knock(side, 130, .16); bossHit(); return;
  }
  if (!near || c.y >= top - 3 || c.y + CAT_H <= b.h + 1) return;
  if (b.hurt && b.hitT <= 0 && power <= 0 && damage()) { if (state !== 'run') return; knock(side, 210, .24); if (c.gr) { c.vy = 130; c.gr = false; c.on = null; } return; }
  if (power > 0 && b.hitT <= 0) { bossHit(); knock(side, 170); return; }
  if (!b.ghost) dist = clamp(dist + clamp(b.x + side * (b.w / 2 + 6) - dist, -300 * dt, 300 * dt), b.x0, b.x1); // cuerpo sólido: lo empuja hacia afuera
}

// lo mismo para los articulados, pero con la silueta exacta del cuadro que se ve en vez de un rectángulo
function touchJefe(b, c, dt) {
  const ch = c.slide > 0 && c.gr ? SLIDE_H : CAT_H, techo = techoJefe(b, dist - 5, dist + 5); let side = dist < b.x ? -1 : 1; if (!c.gr && (side > 0 ? b.x + b.w / 2 + 14 > b.x1 : b.x - b.w / 2 - 14 < b.x0)) side = -side;
  for (const f of fires) if (f.left > 0 && solidoJefe(b, f.x - 5, f.x + 5, f.h - 5, f.h + 5) > 3) { f.left = 0; if (f.hair) { b.chip += .34; burst(f.x, f.h, '#ffab52', 5); if (b.chip < 1) continue; b.chip = 0; } bossHit(); if (b.dead) return; }
  if (techo != null && !c.gr && c.vy < -30 && c.y <= techo + 3 && c.y >= techo - 14) {
    c.jumps = min(c.jumps, 1); c.held = true; c.fast = c.boom = false; c.y = techo + 1; c.vy = 270; knock(side, b.cfg.pin || b.shield ? 190 : 150, .35); sfx('stomp');
    if (b.cfg.pin && b.stun <= 0) { floatTxt(words280('¡PINCHA!', 'OUCH!', 'ESPINHO!'), dist, c.y + 24, '#ff8a8a'); damage(); return; } if (b.type === 'quiz') return void clang(b.x, techo); bossHit(); return;
  }
  const al = 21 + mod('kick'); if (b.soft && b.hitT <= 0 && c.kick > .04 && solidoJefe(b, face > 0 ? dist - 4 : dist - al, face > 0 ? dist + al : dist + 4, c.y - 2, c.y + 15) > 4) {
    if (b.type === 'guard' && b.stun <= 0 && side === b.dir) { clang(dist + face * 12, c.y + 10); b.hitT = .25; knock(side, 170); return; } knock(side, 130, .16); bossHit(); return; }
  if (solidoJefe(b, dist - 4, dist + 4, c.y + 1, c.y + ch) < 8) return;
  const fuera = bordeJefe(b, side, c.y + 1, c.y + ch) + side * 5; if (fuera < b.x0 || fuera > b.x1) side = -side; // contra la pared no hay lugar: lo saca por el otro lado
  if (b.hurt && b.hitT <= 0 && power <= 0 && damage()) { if (state !== 'run') return; knock(side, 210, .24); if (c.gr) { c.vy = 130; c.gr = false; c.on = null; } return; }
  if (power > 0 && b.hitT <= 0) { bossHit(); knock(side, 170); return; }
  if (!b.ghost) dist = clamp(dist + clamp(bordeJefe(b, side, c.y + 1, c.y + ch) + side * 5 - dist, -300 * dt, 300 * dt), b.x0, b.x1);
}

/* ---------- dibujo ---------- */
const hatSpr = zz => cache('hat' + zz, () => S(26, 24, () => { if (zz === 26) { R(1, 5, 24, 19, '#3f66c4'); R(1, 5, 24, 2, '#8fb0ff'); R(1, 5, 2, 19, '#6a8ae0'); R(0, 2, 26, 4, '#ff5a7a'); R(0, 2, 26, 1, '#ffb0c0'); txt('?', 13, 10, '#ffe94d', 2, .5); } else { R(4, 2, 18, 18, '#4a2a8a'); R(4, 2, 3, 18, '#7a5ac8'); EB(4, 0, 18, 5, '#5a3a9a'); R(4, 14, 18, 3, GOLD); R(0, 19, 26, 5, '#4a2a8a'); R(0, 19, 26, 1, '#8a6ad8'); for (const [x, y] of [[10, 6], [17, 10], [9, 11]]) P(x, y, '#ffe94d'); } }));
// anillos del cuerpo, cada 10 px sobre el camino recorrido: quedan juntos vaya lento o rápido
function anillosDe(b) { const r = []; let p = [b.x, b.h + 8], falta = 12; for (const q of b.trail || []) { let d = hypot(q[0] - p[0], q[1] - p[1]); while (d >= falta && r.length < 10) { const u = falta / d; p = [lerp(p[0], q[0], u), lerp(p[1], q[1], u)]; r.push(p); d -= falta; falta = 10; } falta -= d; p = q; } return r; }
const dragonSeg = i => cache('dseg' + i, () => S([13, 2], [13, 5], () => { const c = i % 2 ? '#e03a3a' : '#ffb82a'; EB(0, 1, 13, 12, c); EB(2, 2, 7, 4, lt(c, .4)); R(3, 11, 7, 1, '#ffe94d'); PG([[4, 2], [6.5, -4], [9, 2]], '#ffe94d'); for (const [x, y] of [[3, 7], [6, 6], [9, 7]]) P(x, y, '#a82028'); }, { ax: 6, ay: 7 }));
function pose(f, x, y, flip, sx, sy, rot) { if (sx === 1 && sy === 1 && !rot) return B(f, x, y, flip); g.save(); g.translate(rd(x), rd(y)); if (rot) g.rotate(rot); g.scale(sx, sy); B(f, 0, 0, flip); g.restore(); }
const fxd = (f, k, col, al) => f['_' + k] || (f['_' + k] = tinted(f, col, al));
function bossDraw(camX, cy) {
  const b = boss, by = GY + cy, X = x => rd(x - camX);
  for (const p of b.plats) {
    if (p.dead) { if (p.re < .8 && fl(t * 12) % 2) { g.globalAlpha = .4; B(platSpr(p.skin, p.wd), X(p.x0), by - rd(p.h)); g.globalAlpha = 1; } continue; }
    const x = X(p.x0) + (p.tmr ? fl(t * 40) % 2 : 0), y = by - rd(p.h); if (p.q.m) { const u = fl(t * 14) % 2; for (const q of [6, p.wd - 7]) { R(x + q - 1, y + 9, 3, 2, '#8ff0ff'); R(x + q, y + 11, 1, 2 + u * 2, '#ffffffb0'); } }
    B(platSpr(p.skin, p.wd), x, y); if (p.crumble) { L(x + p.wd * .3, y + 1, x + p.wd * .38, y + 5, INK); L(x + p.wd * .38, y + 5, x + p.wd * .34, y + 8, INK); L(x + p.wd * .7, y + 1, x + p.wd * .64, y + 6, INK); }
  }
  for (const q of b.marks) { const x = X(q.x), c = T.pal[6]; if (q.t < .8) { const u = clamp(q.t / .8, 0, 1); EB(x - 9 * u, by - 2, 18 * u, 4, fl(t * 12) % 2 ? '#ff5a5a' : '#ffe94d'); txo('!', x, by - 14, '#ffe94d', INK, 1, .5); } else { const h = 44 * min(1, (q.t - .8) / .08) * (q.t > 1.2 ? max(0, 1 - (q.t - 1.2) / .15) : 1); PG([[x - 9, by], [x - 6, by - h * .7], [x - 3, by - h * .5], [x, by - h], [x + 4, by - h * .55], [x + 7, by - h * .75], [x + 9, by]], INK); PG([[x - 7, by], [x - 5, by - h * .6], [x - 2, by - h * .4], [x, by - h * .92], [x + 3, by - h * .45], [x + 6, by - h * .65], [x + 7, by]], c); PG([[x - 4, by], [x, by - h * .6], [x + 4, by]], '#fff4d8'); } }
  if (b.hats) b.hats.forEach(q => { EB(X(q.x) - 13, by - 2, 26, 4, '#1a103050'); B(hatSpr(b.z), X(q.x), by - rd(q.h) + (b.st === 'guess' ? rd(abs(sin(t * 7 + q.x)) * 1.5) : 0)); if (b.st === 'guess' && fl(t * 5) % 2) txo('?', X(q.x), by - 36, '#ffe94d', INK, 2, .5); });
  if (b.type === 'hider' && b.st === 'hid' && b.nx && b.tm > .55 / bossPace(b)) for (const q of b.nx) { const x = X(q.x), y = by - q.h; EB(x - 9, y - 2, 18, 4, '#1a103070'); if (fl(t * 10) % 2) txo('!', x, y - 17, '#ffe94d', INK, 2, .5); }
  if (!b.hidden) drawBossBody(b, camX, by);
  for (const q of b.mobs) { const f = q.fr[fl(q.t * 6) % q.fr.length], x = X(q.x); EB(x - q.w / 2, by - 1, q.w, 3, '#1a103050'); B(f, x, by - rd(q.h), q.k === 'fly' ? dist < q.x : (q.dir || 1) < 0); if (b.shield && b.type === 'summoner' && fl(t * 8) % 3 === 0) L(x, by - q.h - q.hh / 2, X(b.x), by - b.h - b.hh / 2, '#8fe8ff60'); }
  for (const w of b.waves) { const x = X(w.x), u = fl(t * 16) % 2; PG([[x - 7 * w.d, by], [x + 1 * w.d, by - 10 - u], [x + 5 * w.d, by - 7], [x + 6 * w.d, by]], INK); PG([[x - 5 * w.d, by], [x + 1 * w.d, by - 8 - u], [x + 4 * w.d, by - 5], [x + 5 * w.d, by]], '#fff'); R(x - 2, by - 4, 5, 4, T.pal[6]); }
  for (const s of b.shots) { const x = X(s.x), y = by - rd(s.h); if (s.g && !s.bnc) { const w = clamp(12 - s.h * .05, 4, 12); g.fillStyle = '#1a103070'; g.fillRect(rd(x - w / 2), by - 1, rd(w), 2); } if (fl(t * 10) % 2) EB(x - 8, y - 8, 17, 17, s.k ? '#ffffff38' : '#ff5a3a50'); if (s.a) pose(shotSpr(s.spr), x, y, false, 1, 1, s.a); else B(shotGira(s.spr), x, y); }
  for (const a of b.ammo) { const x = X(a.x), y = by - rd(a.h), d = a.vx > 0 ? -1 : 1; for (let i = 0; i < 3; i++) R(x + d * (9 + i * 5), y - 5 + i * 3, 5, 1, i % 2 ? '#fff' : '#ffe94d'); B(a.spr, x, y + 5); }
  if (b.ask) b.ask.xs.forEach((q, i) => { const e = b.ask, x = X(q), y = by - 38 + rd(sin(t * 3 + i) * 1.5), c = e.done ? i === e.a ? '#4fe08a' : i === e.pick ? '#e8455a' : '#7a6a9a' : ['#ff6a8a', '#ffd23a', '#59d0ff'][i]; R(x - 9, y - 9, 19, 19, INK); R(x - 8, y - 8, 17, 17, c); R(x - 8, y - 8, 17, 2, '#ffffff80'); R(x - 8, y + 7, 17, 2, '#00000030'); txo('ABC'[i], x + 1, y - 4, '#fff', INK, 2, .5); });
}
function drawBossBody(b, camX, by) {
  const cast = b.cast || b.st === 'tele' || (b.st === 'swoop' && b.tm < .28) || (b.st === 'pass' && b.type === 'flyer' && b.tm < .35 && b.lined), rush = ['dash', 'thrust'].includes(b.st) || (b.st === 'pass' && b.type === 'flyer');
  let f = b.fr[!b.j && b.fr.length > 1 ? (b.act > 0 ? 1 : b.stun > 0 ? 0 : fl(b.t * (rush ? 12 : 4)) % b.fr.length) : 0]; const x0 = rd(b.x - camX), flip = b.j ? b.izq : b.type === 'guard' ? b.dir < 0 : b.type === 'serpent' && b.st === 'pass' ? b.side > 0 : dist < b.x;
  let sx = 1, sy = 1, rot = 0, x = x0, y = by - rd(b.h);
  if (!b.stun && !rush) { const q = sin(b.t * 4) * .02; sx += q; sy -= q; } // respira
  if (cast) { sy *= .9; sx *= 1.07; x += fl(t * 30) % 2 ? 1 : -1; } if (b.act > 0) { sy *= 1.08; sx *= .95; } if (b.sq > 0) { sy *= 1 - b.sq * .22; sx *= 1 + b.sq * .2; } if (rush) rot = (flip ? -1 : 1) * .1; if (b.stun > 0) rot = sin(t * 5) * .05;
  if (['hop', 'leap'].includes(b.st)) { sy *= 1.07; sx *= .94; } if (b.st === 'intro' && b.tm > .5 && b.tm < 1.4) { sy *= 1 + abs(sin(b.tm * 14)) * .1; } if (b.roar > 0) { sy *= 1.08; x += fl(t * 40) % 2 ? 1 : -1; } if (b.dead) { rot = sin(t * 20) * .12; }
  if (b.j) { f = cuadroDe(b); sx = sy = 1; rot = 0; x = x0 + (cast || b.dead ? fl(t * 30) % 2 : 0); } // la pose ya trae el gesto: no se estira ni se gira
  const sh = clamp(b.w * (1 - b.h / 160), 8, 60); if (b.type !== 'hider') EB(x0 - sh / 2, by - 2, sh, 4, '#1a103058');
  if (b.type === 'serpent') { const an = anillosDe(b); for (let i = 10; i > 0; i--) { const u = an[an.length - 1] || [b.x, b.h + 8], q = an[i - 1] || [u[0] - (flip ? -1 : 1) * (i - an.length) * 10, u[1] + sin(b.t * 4 - i) * 2]; const s = b.j ? anilloDragon(i) : dragonSeg(i); B(b.white > 0 ? fxd(s, 'w', '#fff', .9) : s, rd(q[0] - camX), by - rd(q[1])); } if (!b.j) f = cache('dhead' + (b.act > 0 || cast ? 1 : 0), () => volume(dragonHead(b.act > 0 || cast ? 1 : 0))); }
  const f0 = f; if (b.white > 0) f = fxd(f, 'w', '#ffffff', .92); else if (b.dead ? fl(t * 20) % 2 : 0) f = fxd(f, 'w', '#ffffff', .92); else if (b.rage && fl(t * 5) % 3 === 0) f = fxd(f, 'r', '#ff2a2a', .28);
  if (b.hitT > 0 && !b.white && !b.dead && fl(t * 18) % 2) g.globalAlpha = .62;
  if (rush) for (let i = 1; i < 3; i++) { const a = g.globalAlpha; g.globalAlpha = .22; pose(fxd(f, 'w', '#ffffff', .92), x + (flip ? 1 : -1) * i * 9, y, flip, sx, sy, rot); g.globalAlpha = a; }
  g.save(); if (b.type === 'hider') { g.beginPath(); g.rect(0, 0, W, by - b.base); g.clip(); } pose(f, x, y, flip, sx, sy, rot); g.restore(); g.globalAlpha = 1;
  const pc = b.j && f0.pt.cabeza, top = pc ? y - rd(pc[1]) : y - rd(f.nh * sy); if (b.h > -b.hh * .5 && b.z !== 2) B(crownSpr(), pc ? x + rd(flip ? -pc[0] : pc[0]) : x + rd(sin(rot) * f.nh), top + 2 - (b.st === 'intro' ? rd(abs(sin(b.tm * 7)) * 3) : 0));
  if (b.shield) { const r = b.j ? b.w / 2 + 6 : max(b.w, b.hh) * .66 + 6, r2 = b.j ? b.hh * .6 + 8 : r, yy = y - b.hh / 2; for (let q = 0; q < 26; q++) { const an = q * .2417 + t * 1.4; if (b.j && yy + sin(an) * r2 > y) continue; R(x + cos(an) * r, yy + sin(an) * r2, 2, 2, q % 3 ? '#8fe8ff' : '#fff'); } }
  if (b.stun > 0) for (let i = 0; i < 3; i++) txo('✦', x + cos(t * 6 + i * 2.1) * 11 - 2, top - 12 + sin(t * 6 + i * 2.1) * 3, '#ffe94d', INK);
  if (cast && fl(t * 10) % 2) txo('!', x, top - 20, '#ff5a5a', INK, 2, .5); if (b.rage && !b.stun && fl(t * 3) % 2 && richArt()) { EB(x - b.w * .4 - 2, top + 2, 5, 4, '#ffffff90'); EB(x + b.w * .4 - 2, top, 5, 4, '#ffffff90'); }
}
function bossHUD(y) {
  const b = boss; if (b.st === 'enter' || b.st === 'intro') return b.st === 'intro' && drawIntroCard(b, y);
  if (b.ask) drawAsk(b, y); const small = b.ask && H < 185, n = b.max, pw = min(11, fl((W - 60) / n)), x0 = fl((W - n * pw) / 2), by = small ? y + 1 : y + 38;
  if (!small) txo(b.name.toUpperCase(), W / 2, by - 8, b.rage ? '#ff8a7a' : '#ffd24a', INK, 1, .5);
  for (let i = 0; i < n; i++) { R(x0 + i * pw, by, pw - 1, 5, INK); R(x0 + i * pw + 1, by + 1, pw - 3, 3, i < b.hp ? '#ff5a7a' : '#5a4a6a'); if (i < b.hp) R(x0 + i * pw + 1, by + 1, pw - 3, 1, '#ffb0c0'); }
  if (b.wind && fl(t * 6) % 2) txo(b.wind > 0 ? '→→→' : '←←←', W / 2, by + 9, '#d8f4ff', INK, 1, .5);
}
const bossKind = ty => words280(...({ thrower: ['GIGANTE LANZADOR', 'THROWING GIANT', 'GIGANTE LANÇADOR'], charger: ['EMBESTIDA IMPARABLE', 'UNSTOPPABLE CHARGE', 'INVESTIDA TOTAL'], flyer: ['AMO DEL CIELO', 'LORD OF THE SKY', 'SENHOR DO CÉU'], hopper: ['SALTARÍN VELOZ', 'SPEEDY JUMPER', 'SALTADOR VELOZ'], hider: ['MAESTRO DEL ESCONDITE', 'MASTER OF HIDING', 'MESTRE DO ESCONDERIJO'], summoner: ['JEFE DE LA PANDILLA', 'LEADER OF THE GANG', 'CHEFE DA GANGUE'], splitter: ['UNO ADENTRO DE OTRO', 'ONE INSIDE ANOTHER', 'UM DENTRO DO OUTRO'], guard: ['ESCUDO DE HIERRO', 'IRON SHIELD', 'ESCUDO DE FERRO'], serpent: ['CUERPO INTERMINABLE', 'ENDLESS BODY', 'CORPO SEM FIM'], quiz: ['GUARDIÁN DE ENIGMAS', 'KEEPER OF RIDDLES', 'GUARDIÃO DE ENIGMAS'], trick: ['REY DEL TRUCO', 'KING OF TRICKS', 'REI DO TRUQUE'] }[ty] || ['', '', '']));
// cartel de presentación: nombre, apodo y controles de la pelea
function drawIntroCard(b, y) {
  const D0 = INTRO(), u = clamp(b.tm / .22, 0, 1) * clamp((D0 - b.tm) / .22, 0, 1), bar = rd(13 * u), nm = b.name.toUpperCase(), sc = tw(nm) * 3 < W - 14 ? 3 : tw(nm) * 2 < W - 10 ? 2 : 1, yy = max(y + 30, fl(GY * .27)), off = rd((1 - u) * W * (b.tm < 1 ? -1 : 1));
  R(0, 0, W, bar, '#12081f'); R(0, H - bar, W, bar, '#12081f'); R(0, yy - 13, W * u, 25 + sc * 5, '#1a0f30d8'); R(0, yy - 13, W * u, 1, T.pal[6]); R(0, yy + 11 + sc * 5, W * u, 1, T.pal[6]);
  txo(words280('¡JEFE!', 'BOSS!', 'CHEFE!'), W / 2 - off, yy - 9, '#ff6a7a', INK, 1, .5); txo(nm, W / 2 + off, yy, GOLD, INK, sc, .5, sc > 2 ? 2 : 1); txo(bossKind(b.type), W / 2 - off, yy + 4 + sc * 5, '#fff', INK, 1, .5);
  if (u < .9) return; const it = [['← →', words280('MOVER', 'MOVE', 'MOVER')], ['↑', words280('SALTAR', 'JUMP', 'PULAR')], ['↓', words280('DESLIZAR', 'SLIDE', 'DESLIZAR')], ['X', words280('PATADA', 'KICK', 'CHUTE')]], cw = min(58, fl((W - 8) / 4)), x0 = fl((W - cw * 4) / 2), ky = yy + 18 + sc * 5;
  R(x0 - 2, ky - 3, cw * 4 + 4, 25, '#1a1030d0'); it.forEach(([k0, l], i) => { const [k, kc] = teclaDe(k0), cx = x0 + i * cw + fl(cw / 2), w = tw(k) + 8, kx = rd(cx - tw(k) / 2) - 4, dn = fl(t * 3) % 4 === i ? 1 : 0; if (kc !== CREAM) botonPad(k, kc, cx, ky + 2, dn); else { R(kx, ky + dn, w, 11 - dn, '#bd906b'); R(kx, ky + dn, w, 9, kc); txt(k, cx, ky + 2 + dn, INK, 1, .5); } txt(l, cx, ky + 14, CREAM, 1, .5); });
}
