'use strict';
/* ============ Mascotas: los amigos de la tienda, una mascota secreta y un unicornio que se gana volviendo 10 días seguidos, con gorros, lentes, bufandas y ropa ============ */
const CHUPA = 8, MANSION = 29, UNI = 12;
const NAMES = [
  ['Gatito', 'Zorrito', 'Perrito', 'Cerdito', 'Conejito', 'Panda', 'Mapache', 'Leoncito', 'Chupacabras', 'Tortuguita', 'Pingüino', 'Ajolote', 'Unicornio'],
  ['Quitar', 'Gorra', 'Corona', 'Sombrero', 'Pomponcito', 'Moño', 'Galera', 'Boina parisina', 'Sombrero mexicano', 'Kasa de Kioto', 'Fez', 'Chullo', 'Sombrero texano', 'Bombín', 'Ushanka', 'Corona de flores', 'Casco vikingo', 'Sombrero de mago'],
  ['Quitar', 'De sol', 'Redondos'],
  ['Quitar', 'Cereza', 'Menta', 'Lavanda', 'Miel', 'Cielo', 'Sandía', 'Arcoíris', 'Noche', 'Coral', 'Marina'],
  ['Sin ropa', 'Jardinero', 'Rosa', 'Violeta', 'Albiceleste', 'Abejita', 'Marinero', 'Frutilla', 'Esmeralda', 'Estelar', 'Vaquero', 'Tigre',
    // trajes con los colores de cada país del juego (12–40) y de algunos mundos secretos (41–47)
    'Japón', 'Francia', 'Egipto', 'EE. UU.', 'Grecia', 'México', 'Italia', 'Portugal', 'Australia', 'Sudáfrica', 'China', 'Rusia', 'Brasil', 'España', 'Canadá', 'Países Bajos', 'Noruega', 'Cuba', 'Alemania', 'Corea del Sur', 'Tailandia', 'Nueva Zelanda', 'Reino Unido', 'Chile', 'Perú', 'India', 'Turquía', 'Emiratos Árabes', 'Estonia',
    'Galaxia', 'Coral', 'Caramelo', 'Esqueleto', 'Navideño', 'Túnica arcana', 'Dino']
];
// precios pensados para que completar la colección lleve varias horas de juego
const COSTS = [[0, 220, 140, 180, 160, 320, 260, 380, 0, 240, 200, 420, 0], [0, 40, 180, 75, 80, 55, 125, 90, 110, 90, 100, 120, 110, 130, 120, 100, 150, 250], [0, 55, 40], [0, 0, 30, 30, 35, 35, 55, 105, 60, 45, 65], [0, 75, 60, 90, 105, 70, 85, 80, 95, 135, 110, 120].concat(Array(29).fill(95), Array(7).fill(200))];
// gorros propios de un lugar: [índice del gorro] → mundo que hay que visitar para que aparezca en la tienda
const HAT_CITY = { 7: 1, 8: 5, 9: 0, 10: 45, 11: 41, 12: 31, 13: 37, 14: 12, 15: 38, 16: 22, 17: 48 };
// trajes de un país o de un mundo secreto: aparecen en la tienda al visitar alguna de sus ciudades
const CLOTH_CITY = { 12: [0, 21], 13: [1], 14: [2], 15: [3, 15, 16, 31, 38, 39], 16: [4, 43], 17: [5], 18: [6, 36, 44], 19: [7], 20: [9], 21: [10], 22: [11], 23: [12], 24: [14], 25: [17, 18], 26: [19], 27: [20], 28: [22], 29: [23], 30: [32], 31: [33], 32: [34], 33: [35], 34: [37], 35: [40], 36: [41], 37: [42], 38: [45], 39: [46], 40: [47], 41: [24], 42: [25], 43: [28], 44: [29], 45: [30], 46: [48], 47: [49] };
const BREED_COST = [0, 20, 20, 30, 30];
const COATS = [
  [['Michi', '#fff3d9', '#ffab52'], ['Atigrado', '#ffae53', '#a84a25'], ['Noche', '#626081', '#302441'], ['Peluchín', '#fff9ef', '#ffc9a4'], ['Siamés', '#ffe0bd', '#855042']],
  [['Rojo', '#f57a32', '#af3d29'], ['Ártico', '#f6fdff', '#a2d1ed'], ['Plateado', '#8589ad', '#424067'], ['Fénec', '#ffcf8e', '#bb784e'], ['Mármol', '#ffefd8', '#4a3a5f']],
  [['Cachorro', '#d89259', '#864533'], ['Beagle', '#f9e4bd', '#a35531'], ['Dálmata', '#fffcf1', '#453751'], ['Shiba', '#ffa74e', '#b54b27'], ['Husky', '#d5e9f0', '#476081']],
  [['Rosita', '#ff9bb1', '#e36490'], ['Canela', '#d78a69', '#9f4656'], ['Manchitas', '#ffb5ad', '#693950'], ['Jabalí', '#98583d', '#5d3041'], ['Lanudo', '#ffddaf', '#d68677']],
  [['Nieve', '#fff9f2', '#f6acbd'], ['Café', '#cd956c', '#914945'], ['Gris perla', '#bac7e1', '#826b9d'], ['Bélier', '#ffe8bd', '#c67855'], ['Angora', '#fff4f8', '#dea9e0']],
  [['Panda', '#f8f4e9', '#38304c'], ['Pardo', '#b97042', '#764126'], ['Polar', '#f9fcff', '#b2d8ed'], ['Panda rojo', '#e06a37', '#722f32'], ['De anteojos', '#654952', '#f0bb73']],
  [['Clásico', '#a6a0cd', '#69638e'], ['Canelo', '#d19565', '#7e4033'], ['Ceniza', '#969bac', '#34374e'], ['Nevado', '#f5f6fc', '#94b2c9'], ['Miel', '#ffc575', '#945144']],
  [['Dorado', '#f7bb4f', '#b5622a'], ['Melena negra', '#eaa640', '#3a2530'], ['Blanco', '#fff4de', '#e6c48c'], ['Rojizo', '#ec9242', '#8f3322'], ['Arena', '#ecd3a0', '#9a6a40']], // león: el segundo color es la melena
  [['Chupacabras', '#49cea2', '#9555e4']],
  [['Verde', '#a8dc78', '#3a7a52'], ['Marina', '#6ad0c8', '#2f7a9a'], ['Terrestre', '#d8c080', '#8a5a34'], ['Rubí', '#f0a088', '#b8323f'], ['Real', '#a8a0e8', '#e0a82a']], // tortuga: el segundo color es el caparazón
  [['Emperador', '#3a3a5c', '#ffb52e'], ['Azul', '#4a7ad0', '#ffd23a'], ['Penacho', '#4a3048', '#ff8a2a'], ['Chocolate', '#7a4a38', '#ffc060'], ['Gris', '#8a92aa', '#ff7a5a']],
  [['Rosa', '#ffb8d0', '#f0608a'], ['Silvestre', '#7a7258', '#c8a860'], ['Dorado', '#ffe08a', '#ff9a3a'], ['Azul', '#a8c8ff', '#6a6ae8'], ['Melanoide', '#5a5270', '#b84ad0']], // ajolote: el segundo color son las branquias
  [['Arcoíris', '#fff4fa', '#ff9ac8'], ['Algodón', '#ffcfe4', '#b98af0'], ['Cielo', '#cfe4ff', '#6f8cf0'], ['Noche', '#665a9c', '#c08af8'], ['Dorado', '#ffedb8', '#f0982e']] // unicornio: las crines van en CRIN
];
// marcas por raza: c=manchas calicó  t=atigrado  p=puntas siamesas  o=lunares  k=medias  b=hocico claro  f=orejas grandes  l=orejas caídas  m=antifaz
const PAT = [['cb', 't', '', 'b', 'p'], ['kb', 'b', 'kb', 'kbf', 'cb'], ['', 'cb', 'o', 'b', 'mb'], ['', '', 'o', 't', ''], ['', 'b', '', 'l', 'b'], ['P', 'b', '', 'Rb', 'A'], ['mb', 'mb', 'mb', 'mb', 'mb'], ['b', 'b', 'b', 'b', 'b'], [''], ['', '', '', '', ''], ['', '', '', '', ''], ['', '', '', '', ''], ['', '', '', '', '']];
const CRIN = [['#ff6f91', '#ffd24a', '#5fc8ff'], ['#ffffff', '#ff8fc4', '#b98af0'], ['#5f8cff', '#8fe0ff', '#ffffff'], ['#ff8fd0', '#b86af0', '#5fd0ff'], ['#ff8a4a', '#ffc23a', '#fff6d0']]; // crin y cola del unicornio, de adelante hacia atrás
const SCARF = [null, ['#e23b5a'], ['#6fe0b0'], ['#b79cf0'], ['#f5b83d'], ['#7cc8ff'], ['#3fbf6a', '#ff6f8f'], ['#ff5a5a', '#ffb23d', '#ffe94d', '#5fd36a', '#59a8ff', '#a66bff'], ['#3a3566'], ['#ff7f6b'], ['#2c4a9a', '#f4f6ff']];
// Se agregan al final para conservar los números de las compras anteriores.
const newLooks = [
  // nombre, precio, inglés, portugués, paleta y dibujo en píxeles
  [2, [
    ['Corazones',45,'Hearts','Corações','fa2462 ff94af fff4db','a.a...a.a/acaaaaaca/aba...aba/.a.....a.'],
    ['Cine 3D',35,'3D cinema','Cinema 3D','fff1db ff2848 19caff','aaaaaaa/abbacca/abb.cca'],
    ['Aviador',60,'Aviator','Aviador','fdc449 235584 93efff','aaaaaaaaa/acbbabcba/.bb...bb./.aa...aa.'],
    ['Ojo de gato',55,'Cat eye','Gatinho','d81a7e 401143 ff92ce','a.......a/aca...aca/.bbbabbb./..a...a..'],
    ['Pixelados',50,'Pixel shades','Pixelados','19162e ffffff 7362b3','aaaaaaaaa/ababaabaa/.aba.aba.'],
    ['Estrellas',80,'Stars','Estrelas','ffaf12 fff370 ffffff','..b...b../.aba.aba./abcbabcba/.aba.aba./.a.a.a.a.'],
    ['Visor neón',85,'Neon visor','Visor neon','42268c 12f9ff ee57ff','aaaaaaaaa/abbbbbcca/.ccccccc.'],
    ['De buceo',65,'Dive mask','Mergulho','0abbb8 145a9e aaffff','.aaaaaaa./acbbabcba/abbbabbba/.aaa.aaa.'],
    ['Monóculo',45,'Monocle','Monóculo','ffbd32 fff2a3 9a5d19','.....aa./....a..a/....a..a/.....aa./.......c/.......a'],
    ['Mariposa',75,'Butterfly','Borboleta','a333df ff80ea fff2ff','aa.....aa/acb...bca/.bbbabbb./.ab...ba.'],
    ['De esquí',70,'Ski goggles','Esqui','281552 ff762b fff068','aaaaaaaaa/acccbbbba/abbbbcbba/.aaa.aaa.'],
    ['Explorador',40,'Explorer','Explorador','8a472d 56da9c ffe8a4','aaa.aaa/acaaaca/aba.aba/.a...a.'],
    ['Rayos',95,'Lightning','Raios','ffe53d ff7817 442c68','..aa...aa/.aacccaa./aab..aab./.b....b..'],
    ['Arcade',90,'Arcade','Fliperama','211443 39ff78 3d9f67','aaaaaaaaa/abbbabbba/abca.acba/.aa...aa.'],
    ['Flor rosa',65,'Pink flowers','Flores rosas','ff64a7 ffe058 ffedf3','.aa...aa./acbaaacba/abaa.abaa/.aa...aa.'],
    ['Sin marco',30,'Rimless','Sem aro','45a3c4 c4f2ff 1d1a2e','.bbb.bbb./.bcbabcb./.bbb.bbb.'],
    ['Parche pirata',35,'Pirate patch','Tapa-olho pirata','211931 ffffff 6a5a80','aaaa/acaa/aaaa/.aa.'],
    ['Parche corazón',40,'Heart patch','Tapa-olho coração','a6195b ff4389 fffae4','baba/bcbb/abba/.aa.'],
    ['Parche dorado',55,'Golden patch','Tapa-olho dourado','804710 ffb71d fff698','abba/bcbb/abbb/.aa.'],
    ['Parche ninja',45,'Ninja patch','Tapa-olho ninja','141331 ff3350 5a4578','aaab/aaba/abaa/.ba.'],
    ['Parche cósmico',60,'Cosmic patch','Tapa-olho cósmico','422378 8e61fa 52f9ff','abba/bccb/abca/.aa.'],
    ['Parche trébol',40,'Clover patch','Tapa-olho trevo','155a47 38de8a e0ff96','abba/bcbb/abba/.ba.']
  ]],
  [1, [
    ['Chef',45,'Chef','Chef','fffaf1 cfd7ef e35253','..aa.aa../.aaaaaaa./aaaaaaaaa/baabaabaa/.baaaaab./..bcccb..'],
    ['Pirata',80,'Pirate','Pirata','30213e fff5dc e33751','....aaa..../...abbba.../a..ababa..a/aaaaaaaaaaa/.ccccccccc.'],
    ['Honguito',50,'Mushroom','Cogumelo','f33944 fff7e3 cf1b3b','....aaa..../..aabaaba../.abbbaaaaa./aaaaaaabbaa/ccccccccccc/..bbbbbbb..'],
    ['Ranita',60,'Froggy','Sapinho','66d64e fffbba 234137','.aa...aa./abca.acba/aaaaaaaaa/aacaaacaa/.aacccaa.'],
    ['Capitán',75,'Captain','Capitão','fff4d4 254583 ffb12a','..aaaaaaa../.aaaaaaaaa./..aaacaaa../..bbcccbb../...bbbbbbbb'],
    ['Fiesta',35,'Party hat','Festa','ff4d97 36d7ef ffe56a','...c.../...a.../..bbb../..aca../.bbbbb./aaacaaa'],
    ['Frutilla',55,'Strawberry','Morango','ed2851 fff74b 49bd51','....c..../..ccccc../.aacacaa./aabaaabaa/abaaaaaba/.aaabaaa.'],
    ['Platillo',100,'UFO','Disco voador','2eeadb 6852b6 ffe953','.....a...../....aaa..../...aaaaa.../.bbbbbbbbb./bcbcbcbcbcb/..bbbbbbb..'],
    ['Lazo rubí',25,'Ruby ribbon','Laço rubi','ec214a 99193d ffa4b0','aa...aa/aca.aca/baacaab/bba.abb/..a.a../.ab.ba.'],
    ['Lazo de lunares',35,'Polka dot ribbon','Laço de bolinhas','f54694 ad2564 fff7da','aaa...aaa/acaabaaca/aabacabaa/.baabaab./..a...a../.ac...ca.'],
    ['Lazo celeste',30,'Sky blue ribbon','Laço azul','4dcaff 3271ca ffffff','.aa...aa./acaaaaaca/baabcbaab/.bbbabbb./...a.a.../..ab.ba..'],
    ['Lazo de princesa',55,'Princess ribbon','Laço de princesa','bd62f3 8339ab ffdd49','a...c...a/aaa.c.aaa/baacccaab/.aabcbaa./.bb...bb./.a.....a.'],
    ['Lazo de menta',35,'Mint ribbon','Laço de menta','3ee3ad 12887f d4ffe3','.aa...aa./aca...aca/.aabcbaa./.bbaaabb./..a...a..'],
    ['Lazo doble',60,'Twin ribbons','Laço duplo','ff7c38 b62a56 fff275','a.a...a.a/aca...aca/bab...bab/a.b...b.a']
  ]],
  [3, [
    ['Celeste y blanca',25,'Sky and white','Celeste e branca','52beff fffcf2 52beff ffd23d 52beff fffcf2 52beff'],
    ['Ajedrez',30,'Checkerboard','Xadrez','211d3c ffffff 211d3c ffffff'],
    ['Atardecer',35,'Sunset scarf','Pôr do sol','ffce3a ff8635 ff4853 ea3f94 9b50da'],
    ['Abejita rayada',25,'Bee stripes','Listras de abelha','ffce12 ffce12 342137 342137'],
    ['Aurora',40,'Aurora','Aurora','1f5fa6 1ee4dd 73ff8b 1ee4dd 1f5fa6 9645ff'],
    ['Bastón dulce',35,'Candy cane','Bengala doce','ff304f ff304f fff1da fff1da'],
    ['Galaxia',45,'Galaxy scarf','Cachecol galáxia','4a267f 954df4 fff2a3 4a267f 57c8ff 4a267f'],
    ['Fuego',50,'Flame scarf','Cachecol de fogo','c91448 ff3c22 ff9226 fff144 ff9226 ff3c22'],
    ['Moño de gala',30,'Black tie','Gravata borboleta','272039 595374 fff8ef','aa...aa/abacaba/aaabaaa/aa...aa'],
    ['Moño cereza',25,'Cherry bow tie','Borboleta cereja','ed2448 9b1739 ff9f94','aa...aa/acabaca/baacaab/bb...bb'],
    ['Moño esmeralda',40,'Emerald bow tie','Borboleta esmeralda','159770 0b5b51 63ffbb','.a...a./aca.aca/baacaab/.bb.bb.'],
    ['Moño dorado',60,'Golden bow tie','Borboleta dourada','ffb31a c46914 fff896','aa...aa/acacaca/baabaab/.b...b.'],
    ['Moño de lunares',40,'Polka dot bow tie','Borboleta de bolinhas','8336c9 4f1a86 fff8ef','ca...ac/aaabaaa/acaaaca/ba...ab'],
    ['Moño bicolor',45,'Two-tone bow tie','Borboleta bicolor','378bff f23e96 fff389','aa...bb/acacbcb/aaacbbb/.a...b.'],
    ['Corbata roja',30,'Red tie','Gravata vermelha','ed1e45 9f1c34 ff9494','aca/.b./.a./aaa/baa/.b.'],
    ['Corbata azul',30,'Blue tie','Gravata azul','3452d5 18276e 72cdff','aca/.b./.a./aca/aab/.b.'],
    ['Corbata rayada',45,'Striped tie','Gravata listrada','263d80 ffd63c 3f65bb','aca/.a./.b./aba/baa/.a.'],
    ['Corbata disco',55,'Disco tie','Gravata disco','ff3c9c 863ddf 4efcff','cac/.b./.c./cab/abc/.a.'],
    ['Corbata verde',35,'Green tie','Gravata verde','0b9769 095544 c7fc63','aca/.b./.a./aac/aca/.b.'],
    ['Corbata piano',65,'Piano tie','Gravata piano','fff9e4 29213e d2d7e7','bbb/.a./.b./aac/bba/aac/.b.']
  ]]
];
const pixelWear = {};
// lo que se pone encima lleva una sombra (o una luz, si todo es oscuro) solo donde su color se confunde con el pelo: así se lee en cualquier mascota
function realza(fn) {
  const w = g.canvas.width, h = g.canvas.height, o = g, cv = mk(w, h); g = cv.getContext('2d'); g.setTransform(o.getTransform());
  try { fn(); } finally { g = o; }
  const a = cv.getContext('2d').getImageData(0, 0, w, h).data, im = g.getImageData(0, 0, w, h), b = im.data; let hay = false;
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const i = (y * w + x) * 4; if (a[i + 3] || b[i + 3] < 200) continue;
    for (const n of [i - 4, i + 4, i - w * 4, i + w * 4]) if (a[n + 3] > 200 && abs(a[n] - b[i]) + abs(a[n + 1] - b[i + 1]) + abs(a[n + 2] - b[i + 2]) < 110) {
      const luz = b[i] + b[i + 1] + b[i + 2] < 260; for (let k = 0; k < 3; k++) b[i + k] = luz ? b[i + k] + (255 - b[i + k]) * .3 : b[i + k] * .68; hay = true; break;
    }
  }
  if (hay) g.putImageData(im, 0, 0);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(cv, 0, 0); g.restore();
}
for (const [slot, rows] of newLooks) {
  pixelWear[slot] = [];
  for (const [name,cost,en,pt,colors,pattern] of rows) {
    const index = NAMES[slot].push(name)-1;
    COSTS[slot].push(cost);
    const palette = colors.split(' ').map(c=>'#'+c);
    if (slot===3 && !pattern) SCARF[index]=palette;
    else pixelWear[slot][index]=pattern.split('/').map(line=>[...line].map(c=>palette['abc'.indexOf(c)]));
  }
}
pixelWear[2][2] = ['.aa...aa.', 'abbaaabba', 'abcaaabca', '.aa...aa.'].map(l => [...l].map(c => ({ a: '#f2b53a', b: '#e8f8ff', c: INK })[c])); // redondos: vidrio claro y pupila
function wearArt(rows,center,bottom) {
  const left=center-fl(rows[0].length/2);
  rows.forEach((row,j)=>row.forEach((c,i)=>{if(c)P(left+i,bottom+1-rows.length+j,c);}));
}

const PINK = '#ff8fab';

function clothColor(k, i, j) {
  switch (k) {
    case 1: return j < 1 ? ((i === 1 || i === 4) ? '#3f66c4' : null) : '#4f7fe0';
    case 2: return j > 2 ? '#fff0f6' : (i + j * 2) % 4 === 1 ? '#fff0f6' : '#f0559a';
    case 3: return j > 2 ? '#c9a8ff' : '#9a66e6';
    case 4: return i % 2 ? '#fdfdff' : '#74c5f4';
    case 5: return j % 2 ? '#2b2440' : '#ffd23a';
    case 6: return j < 1 ? '#2c4a9a' : j % 2 ? '#fbfbff' : '#2c4a9a';
    case 7: return j < 1 ? '#4fc16a' : ((i + j * 2) % 4 === 0 ? '#ffe680' : '#f0465e');
    case 8: return j > 2 ? '#8df0bd' : '#1fae6c';
    case 9: return ((i * 3 + j * 2) % 5 === 0) ? '#ffe680' : '#2a2f7a';
    case 10: return j > 2 ? '#4a6ab8' : i === 2 && j === 1 ? '#ffd23a' : j < 1 ? '#d9483f' : '#8a4a2a'; // pañuelo, chaleco con estrella y vaquero
    case 11: return ((i + j) % 3 === 0) ? '#3b2233' : '#ff9a2f';
  }
  return k >= 12 && FLAGS[k - 12] ? FLAGS[k - 12]([0, 1, 2, 3, 5][clamp(i, 0, 4)], [0, 0, 1, 2, 3][clamp(j, 0, 4)]) : null; // la cabeza tapa lo de adelante: la bandera entera va en las 5 columnas que se ven
}
// banderas en miniatura: la tela mide unos 6×4 píxeles. V = franjas verticales, HZ3 = horizontales
const FLAGS = (() => {
  const V = (...c) => i => c[min(c.length - 1, fl(i * c.length / 6))], H3 = (...c) => (i, j) => c.length === 3 ? c[[0, 1, 1, 2][j]] : c[j];
  const r = '#e03a4a', w = '#fbfbff', b = '#2f55c0', n = '#1f2f7a', g = '#2f9a55', y = '#ffd23a', k = '#2b2440', at = (i, j, pts) => pts.some(q => q[0] === i && q[1] === j);
  return [
    (i, j) => (i === 2 || i === 3) && (j === 1 || j === 2) ? r : w, // Japón
    V(b, w, r), // Francia
    (i, j) => (i === 2 || i === 3) && j === 1 ? y : [r, w, w, k][j], // Egipto
    (i, j) => i < 3 && j < 2 ? n : j % 2 ? w : r, // EE. UU.
    (i, j) => i < 2 && j < 2 ? b : j % 2 ? w : b, // Grecia
    (i, j) => i === 3 && j === 1 ? '#8a5a3c' : V(g, w, r)(i), // México
    V(g, w, r), // Italia
    (i, j) => i === 2 && (j === 1 || j === 2) ? y : i < 2 ? g : r, // Portugal
    (i, j) => i < 2 && j < 2 ? r : at(i, j, [[4, 1], [3, 3], [5, 2], [1, 3]]) ? w : n, // Australia
    (i, j) => i === 0 ? k : i === 1 && (j === 1 || j === 2) ? y : [r, g, g, b][j], // Sudáfrica
    (i, j) => at(i, j, [[0, 0], [1, 0], [0, 1], [2, 1]]) ? y : r, // China
    H3(w, b, r), // Rusia
    (i, j) => (i === 2 || i === 3) && (j === 1 || j === 2) ? n : ((j === 1 || j === 2) && i > 0 && i < 5) || i === 2 || i === 3 ? y : g, // Brasil
    H3(r, y, y, r), // España
    (i, j) => at(i, j, [[2, 1], [3, 1], [2, 2]]) ? r : V(r, w, r)(i), // Canadá
    H3(r, w, b), // Países Bajos
    (i, j) => i === 2 || j === 2 ? n : i === 1 || j === 1 ? w : r, // Noruega
    (i, j) => i === 0 || (i === 1 && (j === 1 || j === 2)) ? r : j % 2 ? w : b, // Cuba
    H3(k, r, y), // Alemania
    (i, j) => (i === 2 || i === 3) && j === 1 ? r : (i === 2 || i === 3) && j === 2 ? b : at(i, j, [[0, 0], [5, 0], [0, 3], [5, 3]]) ? k : w, // Corea del Sur
    H3(r, w, n, r), // Tailandia
    (i, j) => i < 2 && j < 2 ? (i === j ? r : w) : at(i, j, [[4, 0], [5, 2], [3, 2], [4, 3]]) ? r : n, // Nueva Zelanda
    (i, j) => i === 2 || j === 1 ? r : i === 1 || i === 3 ? w : n, // Reino Unido
    (i, j) => j > 1 ? r : i < 2 ? (i === 0 && j === 0 ? w : b) : w, // Chile
    V(r, w, r), // Perú
    (i, j) => (i === 2 || i === 3) && j === 1 ? n : ['#ff9933', w, w, '#138808'][j], // India
    (i, j) => at(i, j, [[2, 0], [1, 1], [1, 2], [2, 3], [4, 2]]) ? w : r, // Turquía
    (i, j) => i < 2 ? r : [g, w, w, k][j], // Emiratos Árabes
    H3('#4891d9', k, w), // Estonia
    (i, j) => (i * 3 + j * 2) % 5 === 0 ? '#ff9ad0' : (i + j * 3) % 7 === 0 ? '#8ff0ff' : '#3a1a6a', // Galaxia
    (i, j) => j > 2 ? '#2fb8a8' : (i + j) % 2 ? '#ff7f6b' : '#ffb09a', // Coral
    (i, j) => ['#fbfbff', '#ff5a9a', '#59d0ff'][(i + j) % 3], // Caramelo
    (i, j) => j % 2 === 1 && i > 0 && i < 5 ? '#f4f0e8' : i === 2 || i === 3 ? '#f4f0e8' : '#1d1a2e', // Esqueleto
    (i, j) => j > 2 ? '#fbfbff' : (i === 2 || i === 3) && j === 2 ? y : j === 2 ? k : '#d8303a', // Navideño
    (i, j) => j > 2 ? y : at(i, j, [[1, 0], [4, 1], [2, 2]]) ? '#ffe94d' : '#5a3a9a', // Túnica arcana
    (i, j) => j > 1 && i > 1 ? '#e8d88a' : (i + j) % 2 ? '#4a8a3a' : '#6aaa4a' // Dino
  ];
})();

// Dibuja la mascota en una caja de 24×18 (pies en la fila 17). pose: run|jump|fall|slide|kick|hurt|idle
function drawPet(wear, pose, f, blink, cabeza) { // cabeza: solo la cabeza, para los avatares de los perfiles
  const an = wear[0] | 0, br = wear[5] | 0, coat = COATS[an][br] || COATS[an][0], pat = PAT[an][br] || '';
  const F = coat[1], S2 = coat[2], Fd = dk(F, .2), Fl = lt(F, .45), has = c => pat.includes(c);
  const legC = (has('p') || has('P') || has('R') || has('A') || an === 10) ? S2 : F, legD = dk(legC, .2);
  const sock = has('k') ? dk(S2, .35) : an === UNI ? S2 : null;
  let bx = 5, by = 11, hx = 9, hy = 6, tail = 'up', bw = 8, bh = 5; const ph = (f % 6) / 6 * 2 * PI;
  if (pose === 'run') { const up = abs(sin(ph)) > .8 ? -1 : 0; by += up; hy += up; }
  if(pose==='land'||pose==='spring'){by+=1;hy+=pose==='land'?2:1;bx--;bw+=2;tail='back'}
  if(pose==='edge'){hx++;hy++;tail='up'}
  if (pose === 'jump') { by -= 1; hy -= 1; tail = 'back'; }
  if (pose === 'slide') { bx = 4; by = 13; bw = 10; hx = 10; hy = 10; tail = 'flat'; }
  if (pose === 'kick') { bx = 4; by = 10; hx = 7; hy = 5; tail = 'back'; }
  if (pose === 'idle') { hy += (f % 4 === 1 ? 1 : 0); }
  const panda = an === 5 && has('P'), oso = an === 5 && !has('R') ? 1 : 0; // los osos: lomo ancho y redondo, patas gordas y la cabeza un poco más adelante
  if (oso) { bx--; bw += 2; by--; bh++; hx++; }
  /* --- cola --- */
  const ox = bx, oy = by + 1, wag = pose === 'idle' || pose === 'run' ? [0, 1, 1, 0, -1, -1][f % 6] : 0;
  const tailTip = (has('c') || has('p') || has('t')) ? S2 : F;
  if (an === CHUPA) {
    // Cola articulada y cresta de púas.
    const tip = tail === 'up' ? oy - 2 + wag : oy;
    R(ox - 3, oy, 4, 2, Fd); R(ox - 4, min(tip, oy), 2, abs(tip-oy)+1, F);
    R(ox - 4, tip-1, 2, 2, S2); P(ox - 4, tip-2, '#f7bfff');
    for (let j=0; j<3; j++) {
      const x=bx+2*j, y=by-2-j;
      R(x,y,2,4+j,S2); P(x,y-1,'#e8a4ff'); R(x+1,y+1,1,2,dk(S2,.28));
    }
  } else if (an === 0) {
    if (tail === 'up') { R(ox - 1, oy, 2, 2, F); R(ox - 2, oy - 3, 2, 4, F); R(ox - 2 + wag, oy - 5, 2, 2, tailTip); }
    else if (tail === 'back') { R(ox - 3, oy, 4, 2, F); R(ox - 5, oy - 1, 2, 2, tailTip); }
    else { R(ox - 3, oy + 2, 4, 2, F); P(ox - 4, oy + 2, tailTip); }
  } else if (an === 1 || an === 6 || (an === 5 && has('R'))) {
    const ring = an !== 1, q = tail === 'up' ? [ox - 4, oy - 4] : tail === 'back' ? [ox - 5, oy - 2] : [ox - 5, oy + 1];
    EB(q[0], q[1], 5, 5, (i, j) => ring ? ((i + j) % 3 === 0 ? dk(S2, .15) : F) : (tail === 'up' ? j < 2 : i < 2) ? '#fff8ee' : F);
  } else if (an === 2) { if (tail === 'up') { R(ox - 1, oy - 1, 2, 2, has('c') ? S2 : F); R(ox - 2 + wag, oy - 3, 2, 2, has('c') ? S2 : F); } else R(ox - 3, oy, 4, 2, has('c') ? S2 : F); }
  else if (an === 3) { P(ox - 1, oy + 1, S2); P(ox - 2, oy, S2); }
  else if (an === 4) { EB(ox - 2, oy, 3, 3, '#fffaf2'); }
  else if (an === 7) { // cola fina con un mechón
    if (tail === 'up') { R(ox - 1, oy, 2, 1, F); R(ox - 2, oy - 3, 1, 4, F); EB(ox - 3 + wag, oy - 6, 3, 3, S2); }
    else if (tail === 'back') { R(ox - 4, oy, 5, 1, F); EB(ox - 6, oy - 1, 3, 3, S2); }
    else { R(ox - 3, oy + 2, 4, 1, F); EB(ox - 5, oy + 1, 3, 3, S2); }
  }
  else if (an === 11) { const q = tail === 'flat' ? 2 : tail === 'back' ? -1 : 0; PG([[ox + 1, oy + q], [ox - 4, oy - 2 + q + wag], [ox - 6, oy + q + wag], [ox - 4, oy + 3 + q + wag], [ox + 1, oy + 3 + q]], S2); R(ox - 4, oy + q + wag, 5, 2, F); } // cola con aleta
  else if (an === UNI) { // cola larga de tres colores
    const M = CRIN[br] || CRIN[0], q = tail === 'up' ? [[0, 0], [-1, -1], [-2, -1], [-3, 0], [-4, 2]] : tail === 'back' ? [[0, 0], [-1, -1], [-2, -1], [-3, -1], [-4, 0]] : [[0, 1], [-1, 1], [-2, 1], [-3, 2], [-4, 2]];
    q.forEach(([x, y], i) => { const v = i > 2 ? wag : 0; for (let k = 0; k < 3; k++) if (oy + y + v + k < 18) P(ox + x, oy + y + v + k, M[k]); });
  }
  else { R(ox - 1, oy + 1, 2, 2, panda ? F : Fd); }
  /* --- patas: cortas y pegadas al cuerpo --- */
  const leg = (x, y, w, h, far) => { if (h < 1) return; R(x, y, w, h, far ? legD : legC); if (sock && h > 1 && !far) R(x, y + h - 1, w, 1, sock); };
  let nearLegs;
  if (pose === 'run' || pose === 'idle') {
    const mv = pose === 'run', y0 = by + bh - 1;
    const one = (x, w, k, p, far) => { const dx = mv ? rd(1.25 * k * sin(ph - p)) : 0, up = mv ? max(0, rd(1.1 * k * cos(ph - p))) : 0; leg(x + dx, y0, w, 18 - y0 - up, far); };
    if (!oso || !mv) { one(bx + 2 + oso, 1, -1, .8, true); one(bx + 6, 1, 1, .8, true); }
    nearLegs = () => { one(bx, 2 + oso, -1, 0, false); one(bx + 5 + oso * 2, 2 + oso, 1, 0, false); };
  } else if(['land','spring','edge'].includes(pose)){
    nearLegs=()=>{leg(bx,by+4,3,18-by-4,false);leg(bx+5+oso*2,by+4,pose==='edge'?4:3,pose==='edge'?2:18-by-4,false)};
  } else if (pose === 'jump') {
    leg(bx - 1, by + 4, 2, 1, true); leg(bx + 7, by + 3, 2, 1, true);
    nearLegs = () => { leg(bx - 2, by + 3, 3, 2, false); leg(bx + 6 + oso * 2, by + 4, 3, 2, false); };
  } else if (pose === 'fall' || pose === 'hurt') {
    leg(bx + 2, by + 4, 1, 2, true); leg(bx + 5, by + 4, 1, 2, true);
    nearLegs = () => { leg(bx, by + 3, 2, 4, false); leg(bx + 6 + oso, by + 3, 2 + oso, 4, false); };
  } else if (pose === 'slide') {
    nearLegs = () => { leg(bx - 2, 16, 3, 2, false); leg(bx + 14, 16, 3, 2, false); };
  } else { // patada
    leg(bx + 4, by + 4, 1, 3, true);
    nearLegs = () => { leg(bx + 2, by + 4, 2, 4, false); const kx = bx + oso * 2, ky = by + oso * 2; R(kx + 6, ky + 2, 6, 2, legC); EB(kx + 11, ky + 1, 4, 4, legC); P(kx + 13, ky + 2, PINK); if (sock) R(kx + 10, ky + 2, 2, 2, sock); };
  }
  /* --- cuerpo --- */
  EB(bx, by, bw, bh, (i, j) => {
    if (panda && i > 3) return S2; // la franja de los hombros sale de abajo de la cabeza y baja a las patas
    if (has('t') && j < 3 && i % 2 === 1 && i < bw - 2) return S2;
    if (has('c') && i > 0 && i < 4 && j < 2) return S2;
    if (has('o') && ((i * 7 + j * 5) % 11 < 2)) return S2;
    if (has('R') && j > bh - 3) return S2;
    if (has('b') && j > bh - 3 && i > 2 && an !== 5) return Fl;
    return j >= bh - 1 ? Fd : F;
  });
  const cl = wear[4] | 0;
  if (cl && an !== 9) realza(() => EB(bx, by, bw, bh, (i, j) => pose !== 'slide' && i > bw - 2 ? null : clothColor(cl, i, j)));
  if (an === 9) { EB(bx - 1, by - 2, bw + 1, bh + 2, (i, j) => j > bh - 1 ? lt(S2, .45) : (i + j * 2) % 5 === 0 || j === 3 ? dk(S2, .28) : j < 2 && i > 1 && i < 5 ? lt(S2, .35) : S2); if (cl) realza(() => EB(bx, by - 1, bw, bh, (i, j) => clothColor(cl, i, j))); } // caparazón; el traje va encima, como una funda
  if (an === 10 && !cl) R(bx + 2, by + bh - 2, bw - 3, 2, '#ffffff');
  nearLegs();
  /* --- cabeza --- */
  const X = hx, Y = hy, tapa = wear[1] && ![2, 5, 15].includes(wear[1]) && !(wear[1] >= 26); // gorro que cubre las orejas
  if (cabeza) { g.clearRect(-19, -9, 64, 40); if (an === 9) EB(X - 4, Y - 1, 9, 9, (i, j) => (i + j * 2) % 5 === 0 ? dk(S2, .28) : j < 2 ? lt(S2, .35) : S2); /* el caparazón asoma atrás */ } else EB(X - 1, Y + 1, 8, 7, panda ? S2 : dk(F, .32));
  const earS = (has('p') || has('c') || an === 2 || an === 3 || an === 5 || an === 6) ? S2 : F;
  if (an === 4) {
    if (has('l')) R(X - 1, Y + 2, 2, 5, earS === F ? Fd : earS);
    else if (tapa) { R(X - 2, Y + 1, 3, 2, F); R(X - 3, Y + 2, 2, 5, F); R(X - 2, Y + 3, 1, 3, PINK); } // con gorro, las orejas caen hacia atrás
    else { const tl = pose === 'jump' || pose === 'slide' ? 1 : 0; R(X + 1 - tl, Y - 5 + tl * 2, 2, 6 - tl * 2, F); P(X + 1 - tl, Y - 3 + tl, PINK); P(X + 1 - tl, Y - 2 + tl, PINK); R(X + 4 - tl, Y - 5 + tl * 2, 2, 6 - tl * 2, F); P(X + 4 - tl, Y - 3 + tl, PINK); P(X + 4 - tl, Y - 2 + tl, PINK); }
  }
  if (an === 5 && !has('P')) { EB(X - 1, Y - 1, 3, 3, S2); EB(X + 6, Y - 1, 3, 3, S2); }
  if (an === 7) EB(X - 2, Y - 2, 12, pose === 'slide' ? 9 : 11, (i, j) => (i + j * 2) % 5 === 0 ? dk(S2, .2) : S2); // melena
  if (an === UNI) { // crin sobre la nuca
    const M = CRIN[br] || CRIN[0], u = pose === 'run' ? [0, 1, 0, 0, -1, 0][f % 6] : 0;
    for (let j = 0; j < 8 && Y - 1 + j < 17; j++) { const s = j > 5 ? 1 : 0; for (let k = 0; k < 3; k++) P(X + 1 - k - s - (j > 3 && j + u > 5 ? 1 : 0), Y - 1 + j, M[k]); }
  }
  EB(X, Y, 8, 7, (i, j) => {
    if (has('t') && j < 1 && (i === 3 || i === 5)) return S2;
    if (has('c') && i < 3 && j < 3) return S2;
    if (has('o') && ((i * 5 + j * 7) % 13 < 2) && i < 3) return S2;
    return F;
  });
  if (an === 0 || an === 1 || an === 6) {
    const tall = an === 1, tip = an === 1 ? dk(S2, .3) : an === 6 ? S2 : null, sl = pose === 'slide' ? 1 : 0;
    R(X + 1, Y - 1, 2, 2, earS); P(X + (pose==="land"?0:1), Y - (pose==="land"?1:2), earS); R(X + 5, Y - 1, 2, 2, F); P(X + 6, Y - 2, F);
    if (tall && !sl) { P(X + 1, Y - 3, tip); P(X + 6, Y - 3, tip); if (has('f')) { P(X + 1, Y - 4, tip); P(X + 6, Y - 4, tip); } }
    else if (tip) { P(X + 1, Y - 2, tip); P(X + 6, Y - 2, tip); }
    P(X + 2, Y - 1, an === 6 ? '#fff' : PINK); P(X + 5, Y - 1, an === 6 ? '#fff' : PINK);
  }
  if (an === 2) R(X + 6, Y - 1, 2, 3, dk(earS, .2));
  if (an === 7) { R(X, Y - 1, 2, 2, F); R(X + 6, Y - 1, 2, 2, F); P(X + 1, Y, dk(S2, .25)); P(X + 6, Y, dk(S2, .25)); }
  if (an === 3) { R(X + 1, Y - 1, 2, 2, S2); R(X + 5, Y - 1, 2, 2, S2); }
  /* --- cara --- */
  const ex = an === 2 || an === 3 || (an === 5 && !panda) || an === UNI ? -1 : 0, ey = Y + 3 + ex;
  if (panda) {
    const colors = {d:'#342b47',a:'#605270',f:'#fffdf5',s:'#e0dceb',b:'#ff9b9f',n:'#281b36',w:'#ffffff'};
    const mask = [ // tres cuartos: la mancha de adelante queda contra el borde y la nariz, en la punta
      '.dd...dd..',
      'dadfffdad.',
      'ddffffffd.',
      '.fffffffff',
      '.fffddffdd',
      '.ffdddffdd',
      '.ffddfnnff',
      '.fbbfffffb',
      '..sfffff..'
    ];
    if (blink || pose === 'hurt') { mask[5] = '.ffaaaffaa'; }
    mask.forEach((row,y)=>[...row].forEach((key,x)=>{if(colors[key])P(X-1+x,Y-2+y,colors[key]);}));
  } else {
    const dark = an === 5 && has('A');
    if (has('m')) R(X + 2, Y + 2, 6, 2, an === 6 ? dk(S2, .35) : S2);
    if (has('P') || has('A')) { R(X + 2, Y + 1, 2, 4, S2); R(X + 5, Y + 1, 2, 3, S2); }
    if (has('p')) EB(X + 3, Y + 3, 5, 4, S2);
    if (has('R')) { P(X + 3, Y, '#fff'); P(X + 5, Y, '#fff'); }
    if (an === 1) { EB(X + 3, Y + 4, 5, 3, '#fff8ee'); R(X + 7, Y + 4, 2, 2, '#fff8ee'); } else if (has('b')) EB(X + 3, Y + 4, 5, 3, Fl);
    const eyeC = an === 6 ? '#fff' : INK;
    if (an === 2 || an === 5) { EB(X + 4, Y + 3, 5, 4, an === 5 && br === 2 ? '#fff' : dark ? lt(S2, .35) : Fl); P(X + 8, Y + 4, INK); }
    else if (an === 3) { EB(X + 4, Y + 3, 5, 3, S2); P(X + 6, Y + 4, dk(S2, .5)); P(X + 8, Y + 4, dk(S2, .5)); }
    else if (an === UNI) { EB(X + 4, Y + 3, 5, 4, Fl); P(X + 7, Y + 4, dk(S2, .15)); }
    else if (an === 1) P(X + 8, Y + 4, INK); /* hocico en punta, con la nariz adelante */
    else P(X + 5, Y + 4, an === 7 ? '#7a3a2a' : an === 6 ? INK : PINK);
    if (pose === 'hurt' || blink) { R(X + 3 + ex, ey, 2, 1, eyeC); R(X + 6 + ex, ey, 2, 1, eyeC); }
    else { P(X + 4 + ex, ey, eyeC); P(X + 6 + ex, ey, eyeC); if (an !== 2 && an !== 3 && an !== 6) { P(X + 4 + ex, ey - 1, eyeC); P(X + 6 + ex, ey - 1, eyeC); } }
    if (!dark && an !== 6 && an !== 2 && an !== 3) { P(X + 3 + ex, Y + 4, PINK); if (an !== UNI && an !== 1 && an !== 5) P(X + 7, Y + 4, PINK); }
    if (an === 2) R(X, Y + 1, 2, 5, earS);
  }
  if (an === 10) { // cara blanca, pico y cejas
    const shut = blink || pose === 'hurt'; EB(X + 2, Y + 2, 6, 5, '#ffffff'); if (shut) { R(X + 3, Y + 3, 2, 1, INK); R(X + 6, Y + 3, 2, 1, INK); } else for (const q of [X + 4, X + 6]) { P(q, Y + 2, INK); P(q, Y + 3, INK); }
    R(X + 5, Y + 4, 4, 1, S2); R(X + 5, Y + 5, 2, 1, dk(S2, .25)); P(X + 3, Y + 4, PINK);
  }
  if (an === 11) { // cabeza ancha, tres branquias gorditas y sonrisa; mira hacia adelante, así que del otro lado solo asoma la de arriba
    const u = pose === 'run' ? [0, 1, 0, 0, -1, 0][f % 6] : pose === 'fall' ? -1 : 0, c1 = lt(S2, .3), c2 = dk(S2, .22), shut = blink || pose === 'hurt';
    const rama = (x, y, w) => { R(x, y, w, 2, S2); R(x, y, 2, 1, c1); P(x + w - 1, y + 1, c2); };
    const top = tapa ? 0 : 1, T2 = Y - 3 - top + u; // sin gorro, la cabeza es un píxel más alta
    if (!tapa) { R(X - 1, T2, 2, 2, S2); R(X, T2 + 1, 2, 2 - u, S2); P(X - 1, T2, c1); P(X, T2, c1); P(X + 1, Y - 2, c2); R(X + 7, T2, 2, 3 - u, S2); P(X + 8, T2, c1); P(X + 7, Y - 2, c2); }
    EB(X, Y - top, 9, 7 + top, F); R(X + 4, Y - top, 3, 1, Fl);
    rama(X - 4, Y + u, 5); rama(X - 3, Y + 3, 4);
    const oj = br === 4 ? '#fff4ff' : INK, ej = Y + 1 + (wear[2] ? 1 : 0), rub = br === 0 ? '#ff7f9f' : PINK; // con lentes, los ojos bajan a donde van los cristales
    if (shut) { R(X + 3, ej + 1, 2, 1, oj); R(X + 7, ej + 1, 2, 1, oj); } else for (const q of [X + 4, X + 7]) R(q, ej, 1, 2, oj);
    P(X + 2, ej + 2, rub); P(X + 3, ej + 2, rub); P(X + 8, ej + 2, rub); P(X + 4, Y + 4, oj); P(X + 6, Y + 4, oj); P(X + 5, Y + 5, oj);
  }
  if (an === CHUPA) {
    for (const side of [-1,1]) {
      const x=X+(side<0?0:7);
      for(let k=0;k<4;k++) R(x+(side<0?k-3:3-2*k),Y-3+k,k+1,1,Fd);
      P(x+side*2,Y-2,S2); R(x+(side<0?-2:1),Y-1,2,1,S2);
    }
    R(X+2,Y+2,6,3,dk(F,.55));
    for(const x of [X+3,X+6]){
      R(x,Y+3,2,1,'#ff3157');
      if(!blink && pose!=='hurt'){R(x,Y+2,2,1,'#ff3157');P(x+1,Y+2,'#ffe88c');}
    }
    R(X+3,Y+5,5,2,INK); P(X+4,Y+5,'#fffdeb'); P(X+7,Y+5,'#fffdeb');
    R(X+5,Y+4,1,1,INK); P(X+1,Y+1,Fl);
  }
  if (an === UNI && !tapa) { const M = CRIN[br] || CRIN[0]; R(X + 1, Y - 1, 2, 2, F); P(X + 1, Y - 2, F); P(X + 2, Y - 1, PINK); R(X + 3, Y - 1, 2, 1, M[0]); P(X + 3, Y, M[1]); P(X + 4, Y, M[0]); } // oreja y flequillo
  /* --- bufanda --- */
  const sc = wear[3] | 0;
  if (sc) realza(() => {
  if (pixelWear[3][sc]) {
    const rows=pixelWear[3][sc], tie=rows[0].length===3;
    const neck=min(15,Y+6);
    const center=X+3;
    R(X,neck,7,1,'#ffeedb');
    if (tie) {
      const swing=pose==='run'?rd(2*sin(ph)):pose==='jump'?-2:pose==='fall'?1:0;
      rows.forEach((row,j)=>{
        const u=j/(rows.length-1);
        const dx=pose==='slide'?-j:rd(u*swing);
        const dy=pose==='slide'?rd(2*u):rd(u*min(rows.length-1,17-neck));
        row.forEach((color,k)=>{ if(color) P(center+dx+k-1,neck+dy,color); });
      });
    } else wearArt(rows,center,min(17,neck+2));
  } else if (sc) {
    const cs = SCARF[sc], col = i => cs.length > 2 ? cs[i % cs.length] : sc === 10 ? cs[i & 1] : cs[0];
    const fla = pose === 'run' ? [0, -1, -1, 0, 1, 0][f % 6] : pose === 'jump' || pose === 'kick' ? -1 : pose === 'fall' ? -2 : 0;
    for (let i = 0; i < 4; i++) R(X - 1 - i, Y + 5 + rd(fla * i / 3), 1, i > 2 ? 1 : 2, sc === 6 && i > 2 ? cs[1] : col(i + 2));
    const neck=Y+6;
    RF(X, neck, 7, 1, i => col(i));
    if (sc>=11) {
      if (pose!=='slide') RF(X,neck+1,6,1,i=>col(i+1));
      for(let i=0;i<7;i++){
        const wave=rd(fla*i/4), y=neck-1+wave;
        P(X-1-i,y,col(i+1)); P(X-1-i,y+1,col(i+2));
        if(i===6)P(X-2-i,y+1,col(0));
      }
    }
  }
  });
  /* --- lentes --- */
  const gl = wear[2] | 0;
  if (gl) realza(() => {
  if (gl >= 19 && pixelWear[2][gl]) {
    const patchX=X+3+ex;
    R(X-1,ey-1,patchX-X+1,1,INK);
    P(patchX+2,ey-2,INK);
    P(patchX+3,ey-3,INK);
    wearArt(pixelWear[2][gl],patchX,ey+1);
  } else if (pixelWear[2][gl]) {
    const rows=pixelWear[2][gl];
    wearArt(rows,X+5+ex,ey+(gl===11?3:rows.length>3||gl===18?1:0));
  } else if (gl === 1) { R(X + 3 + ex, ey - 1, 5, 2, '#1d1a2e'); R(X + 1, ey, 2, 1, '#1d1a2e'); P(X + 3 + ex, ey - 1, '#8fd6ff'); P(X + 6 + ex, ey - 1, '#8fd6ff'); }
  });
  /* --- gorros --- */
  const hat = wear[1] | 0;
  if (hat) realza(() => {
  if (pixelWear[1][hat]) {
    const ribbon=hat>=26;
    wearArt(pixelWear[1][hat],X+(ribbon && hat!==31?1:4),Y+(ribbon?1:0));
  }
  if (hat === 1) { R(X + 2, Y - 2, 4, 1, '#e8455a'); R(X + 1, Y - 1, 6, 2, '#e8455a'); R(X + 1, Y, 6, 1, '#c22e48'); R(X + 5, Y, 4, 1, '#c22e48'); }
  if (hat === 2) { R(X + 2, Y - 1, 5, 2, GOLD); P(X + 2, Y - 2, GOLD); P(X + 4, Y - 2, GOLD); P(X + 6, Y - 2, GOLD); P(X + 3, Y, '#ff5a7a'); P(X + 5, Y, '#7cf0ff'); }
  if (hat === 3) { R(X + 2, Y - 3, 5, 3, '#f0d27a'); R(X - 1, Y, 11, 1, '#f0d27a'); R(X + 2, Y - 1, 5, 1, '#d9483f'); }
  if (hat === 4) { R(X + 2, Y - 3, 4, 1, '#4fb8e6'); R(X + 1, Y - 2, 6, 2, '#4fb8e6'); R(X + 1, Y, 6, 1, '#f4fbff'); R(X + 3, Y - 5, 2, 2, '#f4fbff'); }
  if (hat === 5) { R(X, Y - 2, 2, 3, '#ff6f9c'); R(X + 3, Y - 2, 2, 3, '#ff6f9c'); P(X + 2, Y - 1, '#d13f74'); }
  if (hat === 7) { R(X - 1, Y - 2, 9, 2, '#c8384a'); R(X, Y - 3, 7, 1, '#c8384a'); P(X + 1, Y - 3, '#e8707a'); P(X, Y - 2, '#e8707a'); P(X + 3, Y - 4, '#8a2030'); R(X + 1, Y, 7, 1, '#8a2030'); } // ancha y caída hacia atrás
  if (hat === 8) { R(X - 2, Y, 13, 1, '#e9c46a'); R(X + 2, Y - 4, 5, 4, '#e9c46a'); R(X + 3, Y - 5, 3, 1, '#e9c46a'); R(X + 2, Y - 1, 5, 1, '#e03a3a'); R(X - 3, Y - 2, 1, 2, '#e03a3a'); R(X + 11, Y - 2, 1, 2, '#e03a3a'); for (const q of [-1, 1, 7, 9]) P(X + q, Y, '#2f9a55'); P(X + 3, Y - 3, '#2f9a55'); P(X + 5, Y - 3, '#2f9a55'); }
  if (hat === 9) { P(X + 4, Y - 4, '#c9a04a'); R(X + 3, Y - 3, 3, 1, '#e9c46a'); R(X + 1, Y - 2, 7, 1, '#e9c46a'); R(X - 1, Y - 1, 11, 1, '#e9c46a'); R(X - 2, Y, 13, 1, '#c9a04a'); }
  if (hat === 10) { R(X + 2, Y - 4, 5, 5, '#c8384a'); R(X + 2, Y - 4, 5, 1, '#e8606a'); R(X + 2, Y, 5, 1, '#8a2030'); R(X + 5, Y - 5, 3, 1, GOLD); R(X + 8, Y - 4, 1, 3, GOLD); } // la borla va dorada: negra se perdía en el contorno
  if (hat === 11) { R(X + 1, Y - 3, 7, 4, '#e8453a'); R(X + 1, Y - 2, 7, 1, '#ffd23a'); R(X + 1, Y, 7, 1, '#3f66c4'); R(X, Y + 1, 2, 3, '#e8453a'); R(X + 7, Y + 1, 2, 3, '#e8453a'); P(X + 4, Y - 4, '#ffd23a'); }
  if (hat === 12) { R(X - 1, Y, 11, 1, '#7a4a2c'); R(X + 1, Y - 3, 7, 3, '#a8683a'); R(X + 1, Y - 4, 2, 1, '#a8683a'); R(X + 6, Y - 4, 2, 1, '#a8683a'); R(X + 1, Y - 1, 7, 1, '#3a2430'); P(X + 4, Y - 1, GOLD); R(X - 2, Y - 2, 1, 2, '#7a4a2c'); R(X + 10, Y - 2, 1, 2, '#7a4a2c'); }
  if (hat === 13) { R(X + 2, Y - 3, 5, 3, '#54425e'); R(X + 3, Y - 4, 3, 1, '#54425e'); P(X + 3, Y - 3, '#86708e'); R(X, Y, 9, 1, '#54425e'); R(X + 2, Y - 1, 5, 1, '#8a3340'); }
  if (hat === 14) { R(X + 1, Y - 4, 7, 4, '#5a4238'); R(X, Y - 2, 9, 2, '#d0b498'); R(X - 1, Y - 1, 2, 5, '#d0b498'); R(X + 8, Y - 1, 1, 4, '#d0b498'); P(X + 4, Y - 2, '#e03a3a'); P(X + 4, Y - 3, '#e03a3a'); P(X + 3, Y - 2, '#e03a3a'); P(X + 5, Y - 2, '#e03a3a'); }
  if (hat === 15) { R(X, Y, 9, 1, '#3f9a52'); [['#ff6f9c', '#ffe94d'], ['#fff', '#ffb52e'], ['#b86af0', '#ffe94d']].forEach(([c, d], i) => { const x = X + i * 3; R(x, Y - 2, 3, 1, c); R(x + 1, Y - 3, 1, 3, c); P(x + 1, Y - 2, d); }); }
  if (hat === 16) { R(X + 2, Y - 4, 5, 1, '#e9e6ef'); R(X + 1, Y - 3, 7, 3, '#b8b8c8'); R(X + 4, Y - 4, 1, 4, '#8a8aa0'); R(X + 1, Y, 7, 1, '#c98a2a'); for (const [a, b, c] of [[-1, -2, -3], [8, 10, 11]]) { R(X + a, Y - 2, 2, 2, '#f4ecd8'); R(X + b, Y - 4, 1, 3, '#f4ecd8'); P(X + c, Y - 5, '#f4ecd8'); } }
  if (hat === 17) { R(X, Y, 9, 1, '#4a2a8a'); R(X + 2, Y - 2, 5, 2, '#5a3a9a'); R(X + 3, Y - 4, 3, 2, '#5a3a9a'); P(X + 5, Y - 5, '#5a3a9a'); P(X + 6, Y - 6, '#5a3a9a'); P(X + 4, Y - 2, '#ffe94d'); R(X + 2, Y - 1, 5, 1, '#ffd24a'); }
  if (hat === 6) { R(X + 2, Y - 5, 5, 5, '#51487a'); R(X + 2, Y - 5, 1, 4, '#7a70a8'); R(X, Y, 9, 1, '#51487a'); R(X + 2, Y - 1, 5, 1, '#c8405e'); }
  });
  if (an === UNI) { R(X + 6, Y - 1, 2, 2, '#ffc93a'); R(X + 7, Y - 3, 1, 2, '#ffe27a'); P(X + 7, Y - 2, '#e89a2a'); P(X + 8, Y - 5, '#fff3b8'); P(X + 8, Y - 4, '#ffd95a'); } // el cuerno asoma también con gorro
}
const petHead = (a, s) => cache('cabeza' + a + '-' + s, () => S(24, [18, 6], () => drawPet([a, 0, 0, 0, 0, s], 'idle', 0, false, true)));
function petSprite(wear, pose = 'run', f = 0, blink = false) {
  const key = 'pet' + wear.slice(0, 6).join('.') + pose + f + (blink ? 'b' : '');
  return cache(key, () => S(24, [18, 6], () => drawPet(wear, pose, f, blink), { ax: 9, ay: 18 }));
}

/* ---- compañeros: un bichito que acompaña a la mascota. Acá van los dibujos (una letra por píxel, mirando a la derecha);
   cómo se mueve y en qué ayuda cada uno está en 84-companeros.js. Agregar siempre al final: el guardado usa el número ---- */
NAMES[7] = ['Sin compañero', 'Pajarito', 'Mariposa', 'Abejita', 'Fantasmita', 'Ranita', 'Dragoncito'];
COSTS[7] = [0, 150, 180, 220, 300, 260, 450];
const BUD_C = { K: INK, w: '#ffffff', W: '#d4dcf4', b: '#59a8ff', d: '#2f6cc0', l: '#d8ecff', o: '#ffa02a', p: '#ff8fc0', P: '#d8559a', y: '#ffd23a', Y: '#d89a1a', c: '#d8f2ff', g: '#6ad05a', G: '#3c9a44', L: '#e4f8b0', r: '#ff6a4a', R: '#c43a3a', a: '#ffb84a', A: '#d8782a' };
const BUD = [null,
  [['..dd..........', '..dbd...bbb...', '..dbbd.bbbbb..', '...dbbbbbbKbo.', 'dd..dbbbbbbboo', '.dbbbdbbbppb..', '..dbbbbblll...', '....bblll.....', '......o.o.....'],
    ['..............', '........bbb...', '.......bbbbb..', '...bbbbbbbKbo.', 'dd.bbbbbbbbboo', '.dbdddbbbppb..', '..ddbbdblll...', '...dbdlll.....', '....d.o.o.....']],
  [['....K...K....', 'PPP..K.K..PPP', 'PppP.KKK.PppP', 'PpwpPKKKPpwpP', 'PpppPpKpPpppP', '.PPpppKpppPP.', '..YyyyKyyyY..', '.YywyYKYywyY.', '.YyyY.K.YyyY.', '..YY.....YY..'],
    ['....K...K....', '...P.K.K.P...', '..PpPKKKPpP..', '..PpwKKKwpP..', '..PppPKPppP..', '...PppKppP...', '...YyyKyyY...', '...YywKwyY...', '...YyYKYyY...', '....Y...Y....']],
  [['...cc.cc.....', '..cwwcwwc..K.', '..cwwcwwc.K..', '...cwwwcyyy..', '..yKyyKyyyyy.', 'KyyKyyKyyyKy.', 'KyyKyyKyyypy.', '..YKYYKYYYY..', '...KYYKYY....'],
    ['...........K.', '.ccccc....K..', 'cwwwwwcc.yy..', '.ccwwwwcyyyy.', '..yKyyKyyyyy.', 'KyyKyyKyyyKy.', 'KyyKyyKyyypy.', '..YKYYKYYYY..', '...KYYKYY....']],
  [['....wwww....', '..wwwwwwww..', '.wwwwwwwwwW.', '.wwwwwwwwwW.', '.wwwKwwwKwW.', '.wwwKwwwKwW.', 'wwppwwwwwppW', '.wwwwwKKwwW.', '.wwwwwwwwwW.', '.wwwwwwwwwW.', '.ww.wwww.wW.', '.w...ww...W.'],
    ['....wwww....', '..wwwwwwww..', '.wwwwwwwwwW.', '.wwwwwwwwwW.', '.wwwKwwwKwW.', '.wwwKwwwKwW.', '.wppwwwwwppW', 'wwwwwwKKwwW.', '.wwwwwwwwwW.', '.wwwwwwwwwW.', '..www.www.W.', '...w...w....']],
  [['........gg.gg.', '.......gwKgwKg', '......gggggggg', '...ggggggggggg', '..gggggggKKKKK', '.gGGgggLLLLLL.', '.gGGGggLLLLL..', 'ggGGGggLLLL...', '.gggggg.gg....', '.GGG.GG..GG...'],
    ['.........gg.gg', '........gwKgwK', '......gggggggg', '....gggggggggg', '...ggggggKKKKK', '..gGGgggLLLLL.', '.gGGGgLLLLLg..', 'gGG.ggg....gg.', 'GG..........G.', 'G.............']],
  [['...AA......y.y.', '..AaaA....yryr.', '..AaaaA..rrrrrr', '...AaaaA.rrrKrr', '....AaaaArrrrrr', 'r....AaarrrrwRr', 'rr....rrrrrr...', '.rrrrrrrraaa...', '..rrrrrraaa....', '...rrrrraaa....', '....rr..rr.....', '....RR..RR.....'],
    ['...........y.y.', '..........yryr.', '.........rrrrrr', '.........rrrKrr', '........rrrrrrr', 'r......rrrrrwRr', 'rr..AAAArrrr...', '.rrAaaaaAaaa...', '..AaaaaArraa...', '..AaaAArraaa...', '...AA...rr.....', '....RR..RR.....']]
];
function buddySpr(i, f) {
  const m = (BUD[i] || BUD[1])[f ? 1 : 0];
  return cache('bud' + i + (f ? 1 : 0), () => S(m[0].length, m.length, () => m.forEach((fila, y) => [...fila].forEach((c, x) => { if (BUD_C[c]) P(x, y, BUD_C[c]); }))));
}
