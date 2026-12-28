'use strict';
/* ============ Registro de obstáculos y NPC ============
   b = comportamiento: st fijo · wk camina · rl rueda · hp salta · fl vuela · sw se lanza en picada · pp aparece/desaparece
       rp baja por una soga · pd péndulo · vh vehículo pisable · hg cuelga
   k = qué pasa al patearlo: flee (se espanta) · launch (sale volando) · smash (se rompe) · 0 (nada)
   s = se puede pisar desde arriba · p = puede aparecer sobre techos y balcones */
const HZ = {};
const hz = (id, o) => { o.id = id; HZ[id] = o; };
const bird = (id, o) => cache('bird' + id, () => mkBird(o));
const frames = d => cache('hzf' + d.id, d.f);
const giraFr = o => { const n = frames(o.d).length; return (o.tm * (n === 8 ? 13 : o.d.fps || 9)) % n; }; // cuadro de lo que rueda: una vuelta y media por segundo
const P_ = (o, a = [1, 2]) => { const f = mkPerson(o); return a.map(i => f[i]); };

/* ---- comunes ---- */
hz('caja', { f: () => [prop('crate')], b: 'st', k: 'smash', s: 1, p: 1 });
hz('barril', { f: () => [prop('barrel')], b: 'st', k: 'smash', s: 1 });
hz('cono', { f: () => [prop('cone')], b: 'st', k: 'launch', s: 1 });
hz('maceta', { f: () => [prop('pot')], b: 'st', k: 'smash', s: 0, p: 1 });
hz('mesa', { f: () => [prop('table')], b: 'st', k: 0, s: 0 });
hz('bolsas', { f: () => [prop('bags')], b: 'st', k: 'smash', s: 1 });
hz('paloma', { f: () => bird('pal', { c: '#8f93ad', wing: '#6a6e8c', headC: '#5a7a8c', beakC: '#f2a53a', legC: '#f0726a' }).walk, fly: () => bird('pal').fly, b: 'wk', v: 14, k: 'flee', s: 1, p: 1 });
hz('gaviota', { f: () => bird('gav', { L: 11, c: '#fff', wing: '#b8c0d0', beak: 3, beakC: '#ffc83a', legC: '#ffc83a', tailC: '#3a3a4a' }).fly, b: 'sw', k: 'flee', s: 1 });
hz('cuervo', { f: () => bird('cue', { L: 10, c: '#2b2440', wing: '#3f3860', beakC: '#5a5270', legC: '#2b2440', eye: '#fff' }).fly, b: 'fl', v: 30, y: [6, 44], amp: 5, k: 'flee', s: 1 });
hz('cotorra', { f: () => bird('cot', { L: 8, c: '#5fd36a', wing: '#3fae52', beakC: '#ffb347', belly: '#b8f08a', tailC: '#3f8ad0' }).fly, b: 'fl', v: 34, y: [6, 50], amp: 7, k: 'flee', s: 1 });
hz('futbol', { f: () => mkBall({ r: 5, c: '#fff', k: 'soccer' }), b: 'rl', v: 30, bh: 22, k: 'launch', s: 1, gol: 1 });
hz('pelotaplaya', { f: () => mkBall({ r: 7, c: '#fff', k: 'beach' }), b: 'rl', v: 18, bh: 30, k: 'launch', s: 1 });
hz('nieveBola', { f: () => mkBall({ r: 7, c: '#fff', k: 'snow' }), b: 'rl', v: 34, k: 'smash', s: 1 });
hz('nieveMono', { f: () => [prop('snowman')], b: 'st', k: 'smash', s: 1 });
hz('carambano', { f: () => [S(7, 13, () => { PG([[0, 0], [7, 0], [3.5, 13]], '#bfeaff'); R(2, 0, 2, 7, '#fff'); })], b: 'ice' });

/* ---- 0 Kioto ---- */
hz('daruma', { f: () => [prop('daruma')], b: 'st', k: 'launch', s: 1 });
hz('temari', { f: () => mkBall({ r: 6, c: '#ff5a7a', k: 'temari' }), b: 'rl', v: 26, k: 'launch', s: 1 });
hz('farolPapel', { f: () => [0, 1].map(k => S(9, 16, () => { EB(0, 1, 9, 11, '#ff7a4a'); EB(2, 3, 5, 7, k ? '#ffe9a0' : '#ffd070'); R(2, 0, 5, 2, '#3a2a25'); R(2, 11, 5, 2, '#3a2a25'); for (let j = 3; j < 11; j += 2) R(0, j, 9, 1, '#e05a3a'); R(4, 13, 1, 2, '#ffd070'); })), b: 'fl', v: 10, y: [6, 46], amp: 6, k: 'launch', s: 1 });
hz('tanuki', { f: () => [S(13, [16, 5], () => { EB(1, 5, 11, 11, '#a8744a'); EB(3, 8, 7, 7, '#f0dcb0'); EB(2, 0, 9, 8, '#a8744a'); R(3, 3, 3, 2, '#3a2418'); R(7, 3, 3, 2, '#3a2418'); P(4, 3, '#fff'); P(8, 3, '#fff'); P(6, 5, INK); PG([[0, 2], [6.5, -4], [13, 2]], '#e9c46a'); R(11, 9, 2, 4, '#e8e0d0'); })], b: 'st', k: 0, s: 0 });
hz('grulla', { f: () => bird('gru', { L: 10, H: 5, leg: 8, neck: 5, beak: 4, c: '#fff', wing: '#e0e4f0', tailC: '#2b2440', neckC: '#2b2440', crest: '#e03a3a', beakC: '#c9b060', legC: '#3a3348' }).walk, fly: () => bird('gru').fly, b: 'wk', v: 8, k: 'flee', s: 0, hb: [10, 9], by: 6 });
/* ---- 1 París ---- */
hz('caniche', { f: () => mkQuad({ L: 10, H: 5, leg: 4, neck: 2, head: 4, c: '#fff', tail: 'up', ear: 'flop', earC: '#f0e0e8', extra: (bx, by, hx, hy, k, h) => { EB(hx, hy - 2, 5, 4, '#fff'); EB(bx - 3, by - 5, 3, 3, '#fff'); R(bx + 1, h - 3, 3, 2, '#fff'); R(hx - 1, h - 3, 3, 2, '#fff'); P(hx + 2, hy - 2, '#ff8fab'); } }), b: 'wk', v: 20, k: 'flee', s: 1 });
hz('boina', { f: () => [0, 1].map(k => S(10, 5, () => { EB(0, 1 + k, 10, 4, '#b8323f'); P(5, k, '#b8323f'); R(2, 2 + k, 4, 1, '#e05a6a'); })), b: 'fl', v: 26, y: [6, 20], amp: 3, k: 'launch', s: 1 });
hz('queso', { f: () => mkBall({ r: 6, c: '#ffd23a', k: 'cheese' }), b: 'rl', v: 30, k: 'launch', s: 1 });
hz('mozo', { f: () => P_({ top: '#fff', bot: '#2b2440', apron: '#2b2440', prop: 'tray', stache: 1, hair: '#2b2440' }, [0, 0]), b: 'st', k: 0, s: 0, door: 1 });
hz('caballete', { f: () => [S(12, 17, () => { L(1, 16, 5, 1, '#8a5a3c'); L(11, 16, 7, 1, '#8a5a3c'); R(1, 3, 10, 9, '#fff4d8'); R(2, 4, 8, 4, '#7cc8ff'); R(2, 8, 8, 3, '#7ad06a'); R(5, 5, 2, 5, '#5a4a52'); P(8, 5, '#ffe94d'); })], b: 'st', k: 'smash', s: 0 });
/* ---- 2 El Cairo ---- */
hz('anfora', { f: () => [prop('amphora')], b: 'st', k: 'smash', s: 1, p: 1 });
hz('escarabajo', { f: () => mkBall({ r: 5, c: '#8a5a3c', k: 'rock' }).map((b, i) => S(19, 11, () => { /* empuja la bola: va adelante, a la izquierda, que es hacia donde camina */ const q = i % 2; g.drawImage(b, 0, -1); EB(11, 4, 8, 6, '#2a5a6a'); R(13, 4, 4, 1, '#6fd0e0'); P(12, 5, '#6fd0e0'); R(14, 6, 5, 1, '#1d4250'); R(10, 6, 2, 3, '#1d4250'); P(10, 6, '#ffe9a8'); P(10, 4, INK); P(9, 3 + q, INK); for (const x of [12, 15, 17]) P(x - (q && x !== 15 ? 1 : 0), 10, INK); })), b: 'wk', v: 18, k: 'launch', s: 1, fps: 8, noflip: 1 });
hz('cobra', { f: () => [0, 1, 2].map(k => S(13, [24, 5], (w, h) => { EB(0, h - 9, 13, 9, '#c89a4a'); for (let i = 1; i < 12; i += 2) R(i, h - 7, 1, 6, '#a87a32'); R(0, h - 9, 13, 2, '#e0b862'); if (k) { const t = k === 2 ? 15 : 6; R(5, h - 9 - t, 3, t, '#5a9a4a'); if (k === 2) { EB(2, h - 9 - t - 4, 9, 7, '#5a9a4a'); EB(4, h - 9 - t - 2, 5, 4, '#e9d86a'); P(4, h - 9 - t - 2, INK); P(8, h - 9 - t - 2, INK); R(6, h - 9 - t + 2, 1, 3, '#e03a3a'); } } })), b: 'pp', per: 2.2, duty: .45, hbA: [9, 22], hbI: [11, 8], k: 0, s: 0 });
hz('camello', { f: () => [S(34, [24, 3], (w, h) => { EB(2, 10, 24, 12, '#d9a45a'); EB(10, 3, 10, 11, '#d9a45a'); R(4, 19, 7, 4, '#c08a42'); R(17, 19, 8, 4, '#c08a42'); PG([[22, 12], [26, 2], [30, 2], [27, 14]], '#d9a45a'); EB(26, 0, 8, 6, '#d9a45a'); P(31, 2, INK); R(26, -1, 2, 2, '#c08a42'); R(9, 8, 12, 5, '#c8405e'); R(9, 12, 12, 1, GOLD); for (let i = 10; i < 21; i += 2) P(i, 14, GOLD); R(0, 12, 3, 2, '#c08a42'); })], b: 'st', k: 0, s: 0, solid: 1, top: 21, tx: [-8, 4], hb: [26, 12] });
hz('alfombra', { f: () => [0, 1].map(k => S(34, 7, (w, h) => { for (let i = 0; i < w; i++) { const y = rd(sin(i / 5 + k * 2) * 1.2) + 2; R(i, y, 1, 3, i < 2 || i > w - 3 ? GOLD : (i % 6 < 3 ? '#b8323f' : '#33407a')); P(i, y + 1, i % 3 ? '#e8b84a' : '#b8323f'); } R(0, 2, 1, 5, GOLD); R(w - 1, 2, 1, 5, GOLD); })), b: 'vh', v: -30, fly: 44, top: 5, tx: [-16, 16], cls: 'carpet' });
/* ---- 3 Nueva York ---- */
hz('hidrante', { f: () => [prop('hydrant')], b: 'st', k: 0, s: 1 });
hz('rata', { f: () => mkQuad({ L: 8, H: 4, leg: 1, head: 3, c: '#7a7488', tail: 'long', ear: 'round', earC: '#f0a0b0', snout: 1, nose: '#f0a0b0' }), b: 'wk', v: 46, k: 'flee', s: 1, fps: 10 });
hz('vapor', { f: () => [0, 1, 2].map(k => S(15, 30, (w, h) => { EB(1, h - 4, 13, 4, '#4a4458'); R(3, h - 3, 9, 1, '#2b2440'); for (let i = 4; i < 11; i += 2) P(i, h - 2, '#2b2440'); if (k) { const t = k === 2 ? 26 : 8; for (let j = 0; j < t; j += 2) { const ww = 4 + (j * 5 % 7); EB(7 - ww / 2 + sin(j) * 2, h - 5 - j, ww, 4, k === 2 ? '#f4f6ff' : '#c9c4d6'); } } }, { ol: null })), b: 'pp', per: 2.4, duty: .4, hbA: [8, 24], hbI: [0, 0], k: 0, s: 0 });
hz('diario', { f: () => [0, 1].map(k => S(11, 8, () => { PG(k ? [[0, 2], [5, 0], [10, 3], [6, 7], [1, 6]] : [[1, 0], [10, 1], [9, 6], [4, 7], [0, 4]], '#f4f0e0'); R(3, 2, 5, 1, '#8a8aa0'); R(3, 4, 4, 1, '#8a8aa0'); })), b: 'fl', v: 40, y: [6, 22], amp: 5, k: 'launch', s: 1 });
hz('basquet', { f: () => mkBall({ r: 6, c: '#f08a3a', k: 'basket' }), b: 'rl', v: 24, bh: 26, k: 'launch', s: 1 });
hz('taxi', { f: () => [mkCar({ c: '#ffcf30', k: 'cab', L: 46 })], b: 'vh', v: 0, solid: 1 });
hz('carrito', { f: () => [S(26, 28, (w, h) => { R(12, 0, 1, 14, '#5a4a52'); PG([[0, 6], [12.5, 0], [25, 6]], '#e8455a'); PG([[4, 6], [8, 2], [12, 6]], '#fff'); PG([[14, 6], [18, 2], [22, 6]], '#fff'); R(3, 14, 20, 10, '#c9c4d6'); R(3, 14, 20, 2, '#e9e6ef'); txt('HOT', 7, 17, '#e8455a'); EB(4, 22, 6, 6, '#2b2440'); EB(16, 22, 6, 6, '#2b2440'); })], b: 'st', k: 0, s: 0, solid: 1, top: 22, tx: [-12, 12], hb: [20, 14] });
/* ---- 4 Santorini ---- */
hz('burro', { f: () => mkQuad({ L: 16, H: 8, leg: 6, neck: 3, head: 5, c: '#9a8a7a', c2: '#e8dcc8', ear: 'long', tail: 'long', snout: 3, snoutC: '#e8dcc8', pack: '#3f66c4' }), b: 'vh', v: -16, solid: 1, top: 17, tx: [-9, 5], anim: 1, face: 1 });
hz('gatoDormido', { f: () => [0, 1].map(k => S(14, 7 + k, (w, h) => { EB(0, 1, 14, h - 1, '#f0a050'); EB(8, 0, 6, 5, '#f0a050'); P(9, 0, '#f0a050'); P(12, 0, '#f0a050'); R(10, 3, 2, 1, INK); R(0, h - 2, 5, 2, '#c87a30'); R(3, 2, 1, 3, '#c87a30'); R(6, 2, 1, 3, '#c87a30'); })), b: 'st', k: 'flee', s: 1, p: 1, fps: 1.2, bounce: 1, bt: '¡MIAU!' });
hz('pulpo', { f: () => [S(40, 16, (w, h) => { L(0, 1, w - 1, 1, '#d9d4c8'); for (const x of [5, 18, 31]) { EB(x - 3, 2, 8, 6, '#c86a8a'); for (let i = 0; i < 4; i++) R(x - 2 + i * 2, 7, 1, 5 + (i % 2) * 3, '#c86a8a'); P(x - 1, 4, '#fff'); P(x + 2, 4, '#fff'); R(x, 0, 1, 2, '#8a5a3c'); } }, { ol: null })], b: 'hg', y: [6, 6], hb: [26, 12], k: 0, s: 0 });
/* ---- 5 Ciudad de México ---- */
hz('cactus', { f: () => [prop('cactus')], b: 'st', k: 0, s: 0 });
hz('pinata', { f: () => [prop('pinata')], b: 'pd', len: 26, ah: 41, k: 'smash', coins: 6, s: 0 });
hz('alebrije', { f: () => mkQuad({ L: 13, H: 7, leg: 5, neck: 2, head: 5, c: '#ff5a9a', c2: '#ffe94d', tail: 'long', ear: 'up', spots: 1, horn: 3, hornC: '#59d0ff', extra: (bx, by) => { PG([[bx + 3, by + 1], [bx + 8, by - 6], [bx + 10, by + 1]], '#59d0ff'); P(bx + 7, by - 3, '#ffe94d'); } }), b: 'wk', v: 22, k: 'flee', s: 1 });
hz('sombreroV', { f: () => [0, 1].map(k => S(16, 7, () => { EB(0, 3, 16, 4, '#f0d27a'); EB(4, k, 8, 6, '#f0d27a'); R(4, 3, 8, 1, '#d9483f'); for (let i = 1; i < 15; i += 3) P(i, 5, '#d9483f'); })), b: 'fl', v: 34, y: [6, 24], amp: 4, k: 'launch', s: 1 });
hz('vocho', { f: () => [mkCar({ c: '#f08fb0', c2: '#fff', k: 'beetle', L: 40 })], b: 'vh', v: 0, solid: 1 });
/* ---- 6 Roma ---- */
// Moto con conductor, en la misma escala que la bici. o = {body, top, hat, bot, skin, box: caja de reparto (opcional)}
const motoSpr = (k, o) => S(20, 20, () => {
  const dark = '#2b2440';
  for (const x of [0, 14]) { EB(x, 14, 6, 6, dark); R(x + 2, 16, 2, 2, '#c9c4d6'); P(x + 2 + k, 16 + k, '#8a8298'); }
  PG([[1, 16], [2, 11], [11, 11], [12, 16], [6, 18]], o.body); R(2, 11, 8, 1, lt(o.body, .35)); R(7, 16, 8, 1, o.body);
  R(4, 10, 6, 1, '#5a4a52'); L(13, 15, 15, 8, o.body, 2); R(14, 7, 4, 1, '#3a3348'); R(17, 9, 1, 2, '#ffe9a8');
  R(8, 11, 4, 2, o.bot); R(10, 12, 2, 3 + k, o.bot); R(10, 15, 3, 1, dark);
  R(6, 6, 5, 5, o.top); R(10, 7, 4, 2, o.top); P(14, 8, o.skin);
  EB(7, 1, 5, 5, o.skin); EB(6, 0, 7, 4, o.hat); P(11, 4, INK);
  if (o.box) { R(0, 4, 6, 7, o.box); R(0, 4, 6, 2, lt(o.box, .35)); }
});
hz('vespa', { f: () => [0, 1].map(k => motoSpr(k, { body: '#7fd0c0', top: '#e8455a', hat: '#fff', bot: '#3a4a7a', skin: SKINS[1] })), b: 'wk', v: 58, k: 0, s: 0, hb: [14, 16], fps: 10 });
hz('pizza', { f: () => [0, 1, 2, 3].map(k => S(13, 5, () => { EB(k % 2, 0, 13 - (k % 2) * 2, 5, '#f0d090'); EB(2, 1, 9, 3, '#f8e4b0'); P(3 + k, 2, '#e8c070'); P(9 - k, 1, '#e8c070'); })), b: 'fl', v: 0, y: [6, 30], amp: 9, k: 'launch', s: 1, fps: 10 });
hz('chorro', { f: () => [0, 1, 2].map(k => S(13, [30, 3], (w, h) => { EB(0, h - 5, 13, 5, '#b8b8c8'); R(2, h - 4, 9, 2, '#7cc8ff'); R(5, h - 7, 3, 3, '#9a9ab0'); if (k) { const t = k === 2 ? 22 : 6; R(5, h - 7 - t, 3, t, '#bfeaff'); R(6, h - 7 - t, 1, t, '#fff'); EB(3, h - 10 - t, 7, 4, '#e0f6ff'); P(2, h - 6 - t, '#bfeaff'); P(10, h - 5 - t, '#bfeaff'); } }, { ol: null })), b: 'pp', per: 2, duty: .45, hbA: [7, 26], hbI: [0, 0], k: 0, s: 0 });
hz('columna', { f: () => [S(14, 22, (w, h) => { R(2, 3, 10, h - 5, '#e9e2d0'); for (let i = 3; i < 12; i += 2) R(i, 3, 1, h - 5, '#c9c0a8'); R(0, 0, 14, 3, '#f4eede'); R(0, h - 3, 14, 3, '#d9d0b8'); PG([[2, 3], [5, 3], [2, 7]], '#00000000'); P(11, 4, '#c9c0a8'); })], b: 'st', k: 0, s: 0, solid: 1, top: 22, tx: [-7, 7], hb: [10, 16] });
/* ---- 7 Lisboa ---- */
hz('tranvia', { f: () => [mkCar({ c: '#ffcf30', c2: '#fff4d8', k: 'tram', L: 64, stripe: '#fff4d8', text: '28', textC: '#2b2440', heads: SKINS })], b: 'vh', v: -40, solid: 1 });
hz('naranja', { f: () => mkBall({ r: 4, c: '#ff9a2a', k: 'orange' }), b: 'rl', v: 36, bh: 10, k: 'launch', s: 1 });
hz('gallo', { f: () => bird('gal', { L: 9, H: 7, leg: 3, neck: 2, c: '#2b2440', wing: '#e8455a', crest: '#e03a3a', wattle: '#e03a3a', beakC: '#ffd23a', tailC: '#ffd23a', legC: '#ffd23a', belly: '#3f66c4' }).walk, fly: () => bird('gal').fly, b: 'hp', v: 12, bh: 14, per: .9, k: 'flee', s: 1 });
hz('ropa', { f: () => [S(46, 15, (w, h) => { L(0, 1, w - 1, 2, '#d9d4c8'); const cs = ['#fff', '#ff8fab', '#7cc8ff', '#ffd23a', '#fff', '#8fe0a0']; for (let i = 0; i < 6; i++) { const x = 2 + i * 7; if (i % 3 === 1) { R(x, 2, 6, 5, cs[i]); R(x, 7, 2, 6, cs[i]); R(x + 4, 7, 2, 6, cs[i]); } else { R(x, 2, 6, 9 + (i % 2) * 2, cs[i]); R(x, 2, 6, 1, dk(cs[i], .15)); } P(x + 1, 1, '#8a5a3c'); P(x + 4, 1, '#8a5a3c'); } }, { ol: null })], b: 'hg', y: [6, 6], hb: [32, 10], k: 0, s: 0 });
/* ---- 8 Buenos Aires ---- */
hz('paseaperros', { f: () => [0, 1].map(k => S(44, 28, (w, h) => { const dogs = [['#d89259', 9], ['#fff', 7], ['#2b2440', 10], ['#e9c46a', 8]]; let x = 0; dogs.forEach(([c, len], i) => { const d = mkQuad({ L: len, H: 4 + (i % 2), leg: 3, head: 4, c, ear: i % 2 ? 'flop' : 'up', tail: 'up', snout: 1 })[(k + i) % 2]; g.drawImage(flipX(d), x - 3, h - d.height + 1); L(x + 4, h - 9, 36, h - 15, '#e8455a'); x += 7; }); const p = mkPerson({ top: '#7ad06a', bot: '#3a4a7a', hat: ['cap', '#e8455a'], skin: SKINS[1] })[1 + k]; g.drawImage(flipX(p), 29, 0); }, { ol: null })), b: 'wk', v: 14, k: 0, s: 0, hb: [30, 10], noflip: 1, fps: 5 });
hz('baldosa', { f: () => [0, 1, 2].map(k => S(13, 22, (w, h) => { R(1, h - 2 - (k ? 1 : 0), 11, 2, '#e9d9a8'); R(1, h - 1, 11, 1, '#b8a070'); if (k) { const t = k === 2 ? 16 : 5; for (let i = 0; i < 5; i++) L(6, h - 3, 1 + i * 2.6, h - 3 - t + abs(i - 2) * 3, '#8fd6ff'); P(6, h - 4 - t, '#e0f6ff'); } }, { ol: null })), b: 'pp', per: 2.1, duty: .42, hbA: [9, 16], hbI: [0, 0], k: 0, s: 0 });
hz('colectivo', { f: () => [mkCar({ c: '#e8455a', c2: '#2b6fd0', k: 'bus', L: 70, stripe: '#ffe94d', text: '60', heads: SKINS, roofC: '#fff4d8' })], b: 'vh', v: -34, solid: 1 });
hz('tanguero', { f: () => [0, 1].map(k => S(22, 26, () => { const a = mkPerson({ top: '#2b2440', bot: '#2b2440', hat: ['top', '#2b2440', '#e8455a'], skin: SKINS[1] })[k], b = mkPerson({ dress: '#e8455a', top: '#e8455a', hair: '#2b2440', longHair: 1, hat: ['flower', '#fff'], skin: SKINS[0] })[k ? 2 : 0]; g.drawImage(a, -2, -1); g.drawImage(flipX(b), 6, -1); }, { ol: null })), b: 'st', k: 0, s: 0, hb: [14, 20], fps: 2.5 });
/* ---- 9 Sídney ---- */
hz('canguro', { f: () => [0, 1].map(k => S(20, [24, 4], (w, h) => { TL([[3, h - 6], [0, h - 2]], '#c98a5c', 3); EB(2, 8, 12, 13, '#c98a5c'); EB(5, 12, 7, 8, '#e9c8a0'); R(4, h - 4 + k, 8, 3 - k, '#c98a5c'); EB(9, 1, 8, 8, '#c98a5c'); R(10, -3, 2, 5, '#c98a5c'); R(13, -2, 2, 4, '#c98a5c'); P(14, 4, INK); R(16, 5, 3, 2, '#a86a42'); R(12, 10, 4, 2, '#c98a5c'); if (!k) { EB(7, 13, 4, 4, '#c98a5c'); P(8, 13, INK); } })), b: 'hp', v: 16, bh: 30, per: 1.1, k: 0, s: 1 });
hz('ibis', { f: () => bird('ibi', { L: 10, H: 6, leg: 5, neck: 3, beak: 5, c: '#fff', wing: '#e8e8f0', headC: '#2b2440', beakC: '#2b2440', legC: '#2b2440', tailC: '#2b2440', eye: '#fff' }).walk, fly: () => bird('ibi').fly, b: 'wk', v: 12, k: 'flee', s: 1 });
hz('urraca', { f: () => bird('urr', { L: 10, c: '#2b2440', wing: '#fff', belly: '#fff', beakC: '#c9c4d6', legC: '#2b2440', eye: '#e8455a' }).fly, b: 'sw', k: 'flee', s: 1 });
hz('bumeran', { f: () => [0, 1, 2, 3].map(q => S([11, 2], [11, 2], () => { g.translate(5.5, 5.5); g.rotate(q * PI / 2); g.translate(-5.5, -5.5); TL([[1, 2], [8, 2], [8, 9]], '#c98a5c', 2); P(2, 2, '#e8455a'); P(8, 8, '#e8455a'); P(5, 2, '#fff'); })), b: 'fl', v: 50, y: [6, 34], amp: 10, k: 'launch', s: 1, fps: 12 });
/* ---- 10 Ciudad del Cabo ---- */
hz('pinguino', { f: () => mkUpright({ c: '#2b2440' }), b: 'wk', v: 10, k: 'flee', s: 1, fps: 5 });
hz('babuino', { f: () => mkQuad({ L: 12, H: 7, leg: 5, neck: 1, head: 6, c: '#8a7a5a', c2: '#c9a88a', tail: 'up', snout: 3, snoutC: '#5a4a42', ear: 'round' }), b: 'wk', v: 34, k: 'flee', s: 1 });
hz('protea', { f: () => [prop('pot', '#5a8ad0', '#ff6fb0')], b: 'st', k: 'smash', s: 0, p: 1 });
hz('combi', { f: () => [mkCar({ c: '#fff', c2: '#3fae6a', k: 'van', L: 50, H: 26 })], b: 'vh', v: 0, solid: 1 });
/* ---- 11 Pekín ---- */
hz('leon', { f: () => [prop('lion')], b: 'st', k: 0, s: 0, solid: 1, top: 16, tx: [-6, 7], hb: [10, 10] });
// El ciclista que viene de frente comparte escala con el de la vereda.
hz('bici', { f: () => [0, 1].map(k => S(20, 20, () => {
  const frame='#e8455a', coat='#327bc4', skin=SKINS[0];
  for (const x of [0, 12]) {
    EB(x,12,8,8,INK); EB(x+1,13,6,6,'#accee1'); EB(x+2,14,4,4,'#53617a');
    L(x+2+k,14,x+5-k,17,CREAM);
  }
  L(4,16,8,10,frame); L(4,16,10,16,frame); L(8,10,10,16,frame);
  L(8,10,15,10,frame); L(10,16,15,10,frame); L(16,16,15,8,INK);
  R(14,8,4,1,INK); R(5,10,4,1,INK);
  L(7,9,11,11,INK,2); L(11,11,9+2*k,15-k*2,INK,2);
  R(9+2*k,16-k*2,3,1,CREAM);
  L(6,7,9,4,coat,4); L(11,6,14,8,coat,2); R(15,7,2,2,skin);
  R(10,2,5,5,skin); R(9,2,2,4,INK); P(14,4,INK); P(15,5,skin);
  PG([[7,3],[12,0],[18,3]],GOLD); R(8,2,10,1,'#ffde75'); R(11,0,3,1,GOLD);
})), b: 'wk', v: 52, k: 0, s: 0, hb: [14, 16], fps: 9 });
hz('farolillo', { f: () => [S(11, 15, () => { EB(0, 2, 11, 11, '#e03a3a'); R(2, 0, 7, 2, GOLD); R(2, 12, 7, 2, GOLD); for (let i = 2; i < 10; i += 3) R(i, 3, 1, 9, '#b82a2a'); R(5, 14, 1, 3, GOLD); P(3, 5, '#ff8a7a'); })], b: 'pd', len: 20, ah: 37, k: 'launch', s: 0, amp: .5 });
hz('cometa', { f: () => [0, 1].map(k => S(13, 20, () => { PG([[6.5, 0], [13, 6], [6.5, 14], [0, 6]], '#e8455a'); PG([[6.5, 0], [13, 6], [6.5, 6]], '#ffd23a'); PG([[6.5, 6], [6.5, 14], [0, 6]], '#59d0ff'); for (let j = 0; j < 6; j++) P(6 + (j % 2 ? k : -k), 14 + j, '#fff'); })), b: 'fl', v: 14, y: [40, 70], amp: 10, k: 'launch', s: 1 });
hz('petardos', { f: () => [0, 1, 2].map(k => S(15, 16, (w, h) => { for (let i = 0; i < 5; i++) { R(1 + i * 3, h - 6, 2, 6, '#e03a3a'); P(1 + i * 3, h - 6, GOLD); P(2 + i * 3, h - 7, '#3a3348'); } if (k === 1) { P(2, h - 9, '#ffe94d'); P(8, h - 10, '#ffe94d'); } if (k === 2) { EB(0, 0, 15, 14, '#ffe94d'); EB(3, 3, 9, 8, '#fff'); for (const [x, y] of [[0, 0], [14, 1], [1, 13], [13, 12]]) P(x, y, '#ff8a3a'); } }, { ol: null })), b: 'pp', per: 1.9, duty: .3, hbA: [13, 14], hbI: [0, 0], k: 0, s: 0 });
hz('dragon', { f: () => [0, 1].map(k => S(86, [30, 5], (w, h) => { for (let i = 0; i < 6; i++) { const x = 6 + i * 11, y = 8 + rd(sin(i * 1.1 + k * 1.6) * 2); EB(x, y, 13, 10, i % 2 ? '#e03a3a' : '#ffb82a'); R(x + 2, y + 9, 9, 2, '#ffe94d'); R(x + 5, y + 10, 1, h - y - 10, '#8a5a3c'); const p = mkPerson({ top: i % 2 ? '#ffd23a' : '#e03a3a', bot: '#2b2440' })[1 + ((i + k) % 2)]; g.drawImage(p, x - 1, h - 21, 14, 21); P(x + 3, y - 1, GOLD); P(x + 8, y - 1, GOLD); } EB(70, 2, 16, 15, '#e03a3a'); EB(72, 4, 6, 6, '#fff'); P(75, 6, INK); R(78, 10, 8, 4, '#ffe94d'); R(80, 14, 5, 2, '#fff'); P(84, 9, INK); PG([[72, 2], [70, -4], [76, 1]], GOLD); PG([[80, 2], [84, -4], [84, 2]], GOLD); R(77, 16, 1, 10, '#8a5a3c'); TL([[6, 12], [0, 8]], '#ffb82a', 3); }, { ol: null })), b: 'vh', v: -36, solid: 1, top: 20, tx: [-36, 26], fps: 4, face: 1 });
/* ---- 12 Moscú ---- */
hz('matrioska', { f: () => [prop('matry')], b: 'st', k: 'launch', s: 1, baby: 1 });
hz('trineo', { f: () => [S(22, [12, 7], (w, h) => { R(2, 3, 16, 5, '#c8405e'); R(2, 3, 16, 1, '#e8708a'); R(0, h - 2, 20, 1, '#8a5a3c'); PG([[20, h - 2], [22, h - 6], [21, h - 6], [19, h - 2]], '#8a5a3c'); R(4, 8, 1, 2, '#8a5a3c'); R(15, 8, 1, 2, '#8a5a3c'); R(6, 0, 6, 4, '#3f8ad0'); EB(7, -4, 5, 5, SKINS[4]); R(7, -5, 5, 2, '#e8455a'); })], b: 'wk', v: 60, k: 0, s: 1, hb: [18, 9] });
hz('babushka', { f: () => P_({ dress: '#8a3a5a', dress2: '#ffd23a', top: '#c8405e', hat: ['hood', '#ffd23a'], prop: 'broom', skin: SKINS[4] }, [0, 1]), b: 'st', k: 0, s: 0, door: 1, fps: 3 });
/* ---- 13 Córdoba ---- */
hz('cabrito', { f: () => mkQuad({ L: 10, H: 6, leg: 5, neck: 2, head: 4, c: '#fff', c2: '#c9a88a', horn: 3, tail: 'short', ear: 'flop', spots: 1 }), b: 'hp', v: 20, bh: 18, per: .8, k: 'flee', s: 1 });
hz('trole', { f: () => [mkCar({ c: '#3fae6a', c2: '#fff4d8', k: 'tram', L: 66, stripe: '#fff4d8', text: 'A', heads: SKINS })], b: 'vh', v: -38, solid: 1 });
hz('fernet', { f: () => [S(9, 15, () => { R(1, 4, 7, 11, '#2b2440'); R(3, 0, 3, 4, '#2b2440'); R(3, 0, 3, 1, GOLD); R(1, 7, 7, 4, '#fff4d8'); R(2, 8, 5, 1, '#e8455a'); P(2, 5, '#5a5270'); })], b: 'st', k: 'launch', s: 1 });
hz('cuartetero', { f: () => P_({ top: '#ffd23a', top2: '#e8455a', bot: '#fff', hair: '#2b2440', longHair: 1, prop: 'maraca', skin: SKINS[1] }, [1, 2]), b: 'st', k: 0, s: 0, fps: 4 });
/* ---- 14 Río ---- */
hz('coco', { f: () => mkBall({ r: 5, c: '#8a5a3c', k: 'coco' }), b: 'rl', v: 28, k: 'launch', s: 1 });
hz('carpincho', { f: () => mkQuad({ L: 16, H: 8, leg: 3, head: 6, c: '#a8744a', c2: '#8a5a3c', snout: 2, ear: 'round', tail: 'none' }), b: 'st', k: 0, s: 0, solid: 1, top: 12, tx: [-9, 6], hb: [14, 6], fps: .8 });
hz('tucan', { f: () => bird('tuc', { L: 10, c: '#2b2440', wing: '#3a3358', belly: '#fff', beak: 6, beakH: 3, beakC: '#ff9a2a', legC: '#59a8ff', eye: '#59d0ff' }).fly, b: 'fl', v: 30, y: [6, 46], amp: 6, k: 'flee', s: 1 });
hz('cangrejo', { f: () => [0, 1].map(k => S(15, 9, (w, h) => { EB(2, 2, 11, 6, '#e8553a'); R(4, 0, 1, 3, '#e8553a'); R(10, 0, 1, 3, '#e8553a'); P(4, 0, INK); P(10, 0, INK); EB(-1 + k, 1, 4, 4, '#e8553a'); EB(12 - k, 1, 4, 4, '#e8553a'); for (let i = 0; i < 3; i++) { P(2 + i * 2 - k, h - 1, '#c83a2a'); P(9 + i * 2 + k, h - 1, '#c83a2a'); } })), b: 'wk', v: 16, k: 'flee', s: 1, noflip: 1, fps: 7 });
hz('bailarina', { f: () => P_({ dress: '#ffd23a', dress2: '#3fae6a', top: '#3fae6a', hat: ['feather', '#ff5a9a'], skin: SKINS[2] }, [1, 2]), b: 'st', k: 0, s: 0, fps: 5 });
/* ---- 15 Miami ---- */
hz('flamenco', { f: () => bird('fla', { L: 10, H: 6, leg: 11, neck: 6, beak: 3, beakH: 2, c: '#ff8fb0', wing: '#ff6f9a', beakC: '#2b2440', legC: '#ff8fb0' }).walk, fly: () => bird('fla').fly, b: 'st', k: 'flee', s: 0, hb: [12, 12], by: 6, fps: 1.5 });
hz('caiman', { f: () => [0, 1, 2].map(k => S(30, 14, (w, h) => { EB(0, h - 6, 22, 6, '#4f8a4a'); for (let i = 2; i < 18; i += 3) P(i, h - 6, '#2f6a3a'); TL([[2, h - 3], [-1, h - 2]], '#4f8a4a', 2); R(4, h - 1, 3, 1, '#2f6a3a'); R(14, h - 1, 3, 1, '#2f6a3a'); const a = k === 2 ? 7 : k ? 3 : 0; PG([[18, h - 5], [29, h - 4 - a], [29, h - 2 - a], [18, h - 2]], '#4f8a4a'); R(18, h - 2, 11, 2, '#6fae5a'); if (a) { for (let i = 20; i < 29; i += 2) { P(i, h - 3, '#fff'); P(i, h - 4 - fl(a * (i - 18) / 11) + 2, '#fff'); } } P(19, h - 7, '#ffe94d'); EB(18, h - 8, 3, 3, '#4f8a4a'); P(19, h - 7, '#ffe94d'); })), b: 'pp', per: 1.8, duty: .4, hbA: [22, 12], hbI: [22, 5], k: 0, s: 0 });
hz('patinador', { f: () => [0, 1].map(k => S(16, 30, () => { const p = mkPerson({ top: '#59d0ff', bot: '#ff5a9a', hat: ['helmet', '#ffe94d'], skin: SKINS[2] })[1 + k]; g.drawImage(p, 0, 0); for (const x of [5, 9]) { P(x + (k ? 1 : 0), 28, '#2b2440'); P(x + 2 + (k ? 1 : 0), 28, '#2b2440'); } }, { ol: null })), b: 'wk', v: 48, k: 0, s: 0, hb: [8, 20], fps: 6 });
hz('pelicano', { f: () => bird('pel', { L: 12, H: 7, c: '#fff', wing: '#d0d4e0', beak: 6, beakH: 3, beakC: '#ffb347', legC: '#ffb347', tailC: '#8a8aa0' }).fly, b: 'sw', k: 'flee', s: 1 });
hz('descapotable', { f: () => [mkCar({ c: '#ff6f9a', k: 'conv', L: 50, H: 18, seat: '#fff' })], b: 'vh', v: 0, solid: 1 });
/* ---- 16 San Francisco ---- */
hz('loboMarino', { f: () => [0, 1].map(k => S(20, 14, (w, h) => { EB(0, h - 7, 16, 7, '#8a6a52'); PG([[10, h - 5], [13, 2 - k], [18, 2 - k], [16, h - 2]], '#8a6a52'); EB(12, -k, 8, 6, '#8a6a52'); P(17, 2 - k, INK); R(19, 3 - k, 1, 1, INK); P(15, 1 - k, '#6a4a3a'); R(-1, h - 3, 4, 3, '#6a4a3a'); R(12, h - 2, 5, 2, '#6a4a3a'); if (k) { R(16, 5, 3, 1, '#e8455a'); } })), b: 'st', k: 0, s: 0, fps: 1.5 });
hz('skater', { f: () => [0, 1].map(k => S(16, 29, () => { const p = mkPerson({ top: '#8a5ad0', bot: '#3a3348', hat: ['beanie', '#e8455a'], skin: SKINS[0] })[k ? 1 : 0]; g.drawImage(p, 0, -1); R(1, 25, 14, 2, '#ffb347'); P(0, 24, '#ffb347'); P(15, 24, '#ffb347'); EB(2, 26, 3, 3, '#2b2440'); EB(11, 26, 3, 3, '#2b2440'); }, { ol: null })), b: 'wk', v: 56, k: 0, s: 0, hb: [8, 20], fps: 3 });
hz('cablecar', { f: () => [mkCar({ c: '#a8323f', c2: '#e9c46a', k: 'cable', L: 62, roofC: '#e9c46a', stripe: '#e9c46a', heads: SKINS })], b: 'vh', v: -42, solid: 1 });
hz('masamadre', { f: () => mkBall({ r: 6, c: '#d9a45a', k: 'yarn' }), b: 'rl', v: 30, k: 'launch', s: 1 });
/* ---- 17 Madrid ---- */
hz('abanico', { f: () => [0, 1].map(k => S(12, 9, () => { for (let i = 0; i < 6; i++) L(6, 8, 1 + i * 2, k ? 2 : 1 + abs(i - 2.5), i % 2 ? '#e8455a' : '#ffd23a', 2); P(6, 8, INK); })), b: 'fl', v: 30, y: [6, 22], amp: 5, k: 'launch', s: 1 });
hz('bailaora', { f: () => P_({ dress: '#e03a3a', dress2: '#2b2440', top: '#e03a3a', hair: '#2b2440', hat: ['flower', '#e03a3a'], prop: 'fan', propC: '#ffd23a', skin: SKINS[1] }, [1, 2]), b: 'st', k: 0, s: 0, fps: 5 });
hz('oso', { f: () => [S(22, 26, (w, h) => { R(0, h - 3, w, 3, '#8a8aa0'); R(14, 2, 3, h - 5, '#6a4a3a'); EB(10, 0, 12, 10, '#3f9a52'); P(13, 3, '#e03a3a'); P(18, 5, '#e03a3a'); P(16, 1, '#e03a3a'); EB(2, 8, 10, 14, '#5a4a42'); EB(4, 3, 8, 8, '#5a4a42'); P(4, 3, '#5a4a42'); P(11, 3, '#5a4a42'); P(9, 6, INK); R(10, 8, 3, 2, '#3a2a25'); R(10, 11, 4, 2, '#5a4a42'); R(3, h - 6, 3, 3, '#4a3a35'); R(8, h - 6, 3, 3, '#4a3a35'); })], b: 'st', k: 0, s: 0, solid: 1, top: 26, tx: [-1, 10], hb: [16, 18] });
/* ---- 18 Barcelona ---- */
hz('lagarto', { f: () => [0, 1, 2].map(k => { // el dragón de mosaico: cola enrulada, cuatro patas y un chorro de agua por la boca
  const s = S(26, [22, 7], (w, h) => {
    const M = ['#3f8ad0', '#ffd23a', '#3fae6a', '#ff8a3a', '#fff4d8'], V = '#3fae9a', D = '#2a7f78';
    R(0, h - 8, 2, 4, V); R(1, h - 9, 3, 2, V); R(1, h - 4, 5, 3, V); P(3, h - 7, V); // cola
    R(5, h - 3, 3, 3, D); R(8, h - 1, 1, 1, D); R(13, h - 3, 3, 3, D); R(16, h - 1, 1, 1, D);
    EB(3, h - 9, 15, 8, V); EB(4, h - 9, 13, 6, (i, j) => M[(fl(i / 2) * 3 + fl(j / 2) * 2) % 5]); R(6, h - 3, 9, 1, '#d8f0c8');
    R(15, h - 11, 5, 6, V); EB(16, h - 14, 9, 8, V); R(21, h - 11, 5, 4, V); R(22, h - 8, 4, 1, '#8a2a3a'); // cabeza
    R(17, h - 14, 2, 1, '#ffd23a'); R(15, h - 12, 1, 2, '#ff8a3a'); P(18, h - 9, '#ffd23a'); P(20, h - 8, '#fff4d8'); R(20, h - 12, 2, 2, '#fff'); P(21, h - 11, INK);
  });
  if (k) { const o = g; g = s.getContext('2d'); g.translate(-1, 8); const n = k === 2 ? 13 : 3; R(23, 8 - n, 4, n + 1, INK); if (k === 2) { EB(20, -8, 9, 7, INK); R(19, -3, 3, 3, INK); R(25, -2, 3, 3, INK); } R(24, 9 - n, 2, n, '#8fd6ff'); R(24, 9 - n, 1, n, '#e0f6ff'); if (k === 2) { EB(21, -7, 7, 5, '#bfeaff'); P(20, -2, '#8fd6ff'); P(26, -1, '#8fd6ff'); } g.setTransform(1, 0, 0, 1, 0, 0); g = o; } // el agua, con su borde
  return s;
}), b: 'pp', per: 2.2, duty: .4, hbA: [22, 18], hbI: [20, 6], k: 0, s: 0 });
hz('estatua', { f: () => P_({ top: '#c9a84a', bot: '#c9a84a', skin: '#e0c060', hair: '#a8883a', hat: ['top', '#c9a84a', '#a8883a'] }, [0, 1]), b: 'st', k: 0, s: 0, hb: [8, 20], fps: 1 });
/* ---- 19 Toronto ---- */
hz('mapacheTacho', { f: () => [0, 1, 2].map(k => S(13, 24, (w, h) => { R(1, h - 12, 11, 12, '#3f8a5a'); R(0, h - 13, 13, 2, '#2f6a45'); R(3, h - 9, 1, 7, '#2f6a45'); R(9, h - 9, 1, 7, '#2f6a45'); if (k) { const t = k === 2 ? 9 : 3; EB(2, h - 14 - t, 9, 8, '#8a8aa0'); P(2, h - 15 - t, '#8a8aa0'); P(10, h - 15 - t, '#8a8aa0'); R(3, h - 12 - t, 7, 2, '#2b2440'); P(4, h - 12 - t, '#fff'); P(8, h - 12 - t, '#fff'); P(6, h - 9 - t, INK); if (k === 2) { R(0, h - 9 - t, 2, 3, '#8a8aa0'); R(11, h - 9 - t, 2, 3, '#8a8aa0'); } R(0, h - 13, 13, 2, '#2f6a45'); } })), b: 'pp', per: 2.3, duty: .42, hbA: [11, 22], hbI: [11, 12], k: 0, s: 0 });
hz('ganso', { f: () => bird('gan', { L: 11, H: 7, leg: 3, neck: 6, c: '#a8906a', wing: '#8a7458', belly: '#e8dcc8', headC: '#2b2440', neckC: '#2b2440', beakC: '#2b2440', legC: '#2b2440', tailC: '#fff', eye: '#fff' }).walk, fly: () => bird('gan').fly, b: 'wk', v: 22, k: 'flee', s: 1 });
hz('disco', { f: () => [S(7, 3, () => { EB(0, 0, 7, 4, '#2b2440'); R(1, 0, 5, 1, '#6a6288'); })], b: 'wk', v: 78, k: 'launch', s: 1, noflip: 1 });
hz('ardilla', { f: () => mkQuad({ L: 8, H: 5, leg: 2, head: 4, c: '#2b2440', tail: 'bush', tailC: '#3f3860', ear: 'up' }), b: 'hp', v: 30, bh: 8, per: .45, k: 'flee', s: 1 });
hz('tranviaRojo', { f: () => [mkCar({ c: '#d03030', c2: '#fff', k: 'tram', L: 66, stripe: '#fff', text: 'TTC', heads: SKINS })], b: 'vh', v: -40, solid: 1 });
/* ---- 20 Ámsterdam ---- */
hz('piano', { f: () => [S(22, [17, 4], (w, h) => { R(0, 3, w, 10, '#3a2a35'); R(0, 3, w, 2, '#5a4652'); R(2, 9, 18, 3, '#fff'); for (let i = 3; i < 20; i += 2) R(i, 9, 1, 2, INK); R(1, 13, 2, 4, '#3a2a35'); R(19, 13, 2, 4, '#3a2a35'); L(2, 3, 11, -3, '#d9d4c8'); L(20, 3, 11, -3, '#d9d4c8'); })], b: 'rp', lowTo: 6, hb: [20, 12], k: 0, s: 0, rope: '#d9d4c8' });
hz('garza', { f: () => bird('gar', { L: 10, H: 6, leg: 10, neck: 7, beak: 5, c: '#b8c0d0', wing: '#8a94aa', beakC: '#ffc83a', legC: '#c9b060', crest: '#2b2440' }).walk, fly: () => bird('gar').fly, b: 'st', k: 'flee', s: 0, hb: [12, 13], by: 6, fps: 1.2 });
hz('tulipanes', { f: () => [S(14, 13, (w, h) => { R(0, h - 4, 14, 4, '#8a5a3c'); for (let i = 0; i < 5; i++) { R(1 + i * 3, 4, 1, h - 8, '#3f9a52'); EB(i * 3, 0, 4, 5, ['#e8455a', '#ffd23a', '#ff8fab', '#ff9a2a', '#b84ad0'][i]); } })], b: 'st', k: 'smash', s: 0, p: 1 });
hz('bote', { f: () => [S(40, [12, 4], (w, h) => { PG([[0, 3], [w, 3], [w - 5, h], [5, h]], '#3f6a8a'); R(0, 3, w, 2, '#e9e2d0'); R(8, 0, 16, 4, '#fff4d8'); R(10, 1, 3, 2, '#3b4f7a'); R(15, 1, 3, 2, '#3b4f7a'); R(30, -3, 1, 6, '#5a4a52'); R(31, -3, 4, 3, '#e8455a'); })], b: 'boat', top: 9, tx: [-20, 20] });
/* ---- 21 Tokio ---- */
hz('sumo', { f: () => P_({ wide: 1, top: SKINS[0], bot: '#3f66c4', skin: SKINS[0], hair: '#2b2440', hat: ['bun', '#2b2440'] }, [0, 1]), b: 'st', k: 0, s: 0, hb: [13, 18], bounce: 1, fps: 1.5 });
hz('oficinista', { f: () => P_({ top: '#3a3f5e', bot: '#2b2f48', hair: '#2b2440', prop: 'bag', propC: '#5a4032', skin: SKINS[0] }), b: 'wk', v: 40, k: 0, s: 0, hb: [8, 20], fps: 8 });
hz('maneki', { f: () => [0, 1].map(k => S(11, 14, () => { EB(0, 4, 11, 10, '#fff'); EB(1, 0, 9, 8, '#fff'); P(2, 0, '#fff'); P(8, 0, '#fff'); P(2, 1, '#ff8fab'); P(8, 1, '#ff8fab'); R(3, 3, 2, 1, INK); R(6, 3, 2, 1, INK); P(5, 5, '#ff8fab'); R(2, 8, 7, 1, '#e03a3a'); P(5, 9, GOLD); R(9, 3 - k * 2, 2, 5, '#fff'); EB(3, 10, 5, 4, GOLD); })), b: 'st', k: 'launch', s: 1, p: 1, fps: 2 });
hz('dron', { f: () => [0, 1].map(k => S(15, 8, () => { R(4, 3, 7, 4, '#3a3348'); P(7, 5, '#ff3d7f'); R(1, 2, 13, 1, '#8a8aa0'); R(k ? 0 : 1, 1, 4, 1, '#c9c4d6'); R(k ? 11 : 10, 1, 4, 1, '#c9c4d6'); R(5, 7, 1, 1, '#8a8aa0'); R(9, 7, 1, 1, '#8a8aa0'); })), b: 'fl', v: 20, y: [6, 48], amp: 4, k: 'launch', s: 1, fps: 14 });
hz('garra', { f: () => [S(15, 14, () => { R(6, 0, 3, 5, '#c9c4d6'); EB(3, 3, 9, 5, '#e8455a'); L(3, 6, 0, 12, '#c9c4d6', 2); L(11, 6, 13, 12, '#c9c4d6', 2); R(7, 7, 1, 6, '#c9c4d6'); P(1, 13, '#c9c4d6'); P(13, 13, '#c9c4d6'); })], b: 'rp', lowTo: 6, hb: [13, 12], k: 0, s: 0, rope: '#c9c4d6' });
hz('robotin', { f: () => [0, 1].map(k => S(13, 5, () => { EB(0, 0, 13, 6, '#e9e6ef'); R(0, 3, 13, 2, '#8a8aa0'); P(k ? 4 : 8, 1, '#7dff8a'); R(5, 0, 3, 1, '#3a3348'); })), b: 'wk', v: 40, k: 'launch', s: 1, noflip: 1 });
hz('expendedora', { f: () => [S(15, 26, (w, h) => { R(0, 0, w, h, '#e03a3a'); R(0, 0, w, 2, '#ff7a7a'); R(2, 3, 11, 12, '#2b2440'); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) R(3 + i * 3, 4 + j * 4, 2, 3, ['#59d0ff', '#ffe94d', '#7dff8a', '#ff8fab'][(i + j) % 4]); R(2, 17, 7, 3, '#fff'); R(11, 17, 2, 4, '#3a3348'); R(2, 22, 11, 2, '#8a2020'); })], b: 'st', k: 0, s: 0, solid: 1, top: 26, tx: [-7, 8], hb: [11, 20] });
/* ---- 22 Bergen ---- */
// troll de cuento noruego: nariz enorme, orejas largas y pelo revuelto. Se asoma agarrado del borde de su barril
hz('troll', { f: () => [0, 1, 2].map(k => S([15, 3], [26, 5], () => {
  const v = '#8cab5e', vd = '#64803f', pelo = '#a85a2a', y = k === 2 ? 1 : 7;
  if (k) {
    if (k === 2) { R(2, 11, 11, 4, '#8a3f4a'); R(6, 11, 3, 3, vd); } // hombros
    for (const e of [0, 1]) { const X = q => e ? 14 - q : q; for (const [q, j, n] of [[-3, 3, 2], [-2, 3, 3], [-1, 4, 3], [0, 4, 4], [1, 4, 4]]) R(X(q), y + j, 1, n, v); P(X(-1), y + 5, '#d08a7a'); P(X(0), y + 5, '#d08a7a'); } // orejas
    EB(2, y, 11, 12, v); R(4, y + 10, 7, 1, vd);
    R(3, y - 1, 9, 3, pelo); for (const [q, n] of [[2, 1], [4, 3], [6, 2], [8, 4], [10, 2], [12, 1]]) R(q, y - n, 1, n + 2, pelo); // pelo
    for (const q of [3, 10]) R(q, y + 4, 2, 2, '#fff'); P(4, y + 5, INK); P(10, y + 5, INK); R(3, y + 3, 2, 1, vd); R(10, y + 3, 2, 1, vd);
    EB(5, y + 4, 5, 6, '#d08a5a'); P(6, y + 5, '#f0b888'); // narizota
    R(4, y + 10, 7, 1, INK); P(4, y + 10, '#fff'); P(10, y + 10, '#fff');
  }
  g.drawImage(prop('barrel'), 1, 11);
  if (k) for (const q of [1, 11]) { R(q, 12, 3, 3, v); P(q + 1, 14, vd); } // manos
})), b: 'pp', per: 2.4, duty: .4, hbA: [11, 24], hbI: [9, 13], k: 0, s: 0 });
hz('bacalao', { f: () => [S(42, 15, (w, h) => { R(0, 0, w, 2, '#8a5a3c'); for (let i = 0; i < 6; i++) { const x = 2 + i * 7; R(x + 2, 2, 1, 2, '#d9d4c8'); EB(x, 3, 5, 10 - (i % 2) * 2, '#d0c8a8'); PG([[x, 12 - (i % 2) * 2], [x + 2.5, 10 - (i % 2) * 2], [x + 5, 12 - (i % 2) * 2], [x + 2.5, 15 - (i % 2) * 2]], '#b8b090'); P(x + 2, 5, '#8a8468'); } }, { ol: null })], b: 'hg', y: [6, 6], hb: [28, 12], k: 0, s: 0 });
hz('paraguas', { f: () => [0, 1].map(k => S([15, 3], [14, 3], () => { g.translate(7, 7); g.rotate(k ? .5 : .2); g.translate(-7, -7); PG([[0, 6], [7.5, 0], [15, 6]], '#e8455a'); PG([[5, 6], [7.5, 0], [10, 6]], '#ffd23a'); R(7, 6, 1, 7, '#3a3348'); P(6, 13, '#3a3348'); })), b: 'fl', v: 36, y: [6, 26], amp: 7, k: 'launch', s: 1, fps: 4 });
hz('barrilPez', { f: () => mkBall({ r: 6, c: '#6a8aa8', k: 'barrel' }), b: 'rl', v: 30, k: 'smash', s: 1 });
/* ---- 23 La Habana ---- */
hz('almendron', { f: () => [mkCar({ c: '#59c8e0', c2: '#fff', k: 'classic', L: 52 })], b: 'vh', v: 0, solid: 1 });
hz('almendron2', { f: () => [mkCar({ c: '#ff7a8a', c2: '#fff', k: 'classic', L: 52 })], b: 'vh', v: -30, solid: 1 });
hz('canasta', { f: () => [S(13, [12, 5], () => { PG([[0, 3], [13, 3], [11, 12], [2, 12]], '#c89a4a'); for (let j = 4; j < 12; j += 2) R(1, j, 11, 1, '#a87a32'); R(0, 2, 13, 2, '#e0b862'); EB(2, 0, 4, 4, '#e8455a'); EB(6, -1, 4, 5, '#ffd23a'); P(10, 1, '#3f9a52'); L(1, 2, 6, -4, '#d9d4c8'); L(12, 2, 6, -4, '#d9d4c8'); })], b: 'rp', balcon: 1, lowTo: 6, hb: [11, 10], k: 0, s: 0, rope: '#d9d4c8' });
hz('domino', { f: () => [S(26, 18, (w, h) => { R(5, 8, 16, 2, '#8a5a3c'); R(7, 10, 1, 8, '#6a4028'); R(18, 10, 1, 8, '#6a4028'); R(8, 7, 2, 1, '#fff'); R(11, 7, 3, 1, '#fff'); R(15, 7, 2, 1, '#fff'); const a = mkPerson({ top: '#fff', bot: '#8a6a4a', hat: ['straw', '#e9c46a'], skin: SKINS[3] })[0]; g.drawImage(a, -5, -5, 16, 23); g.drawImage(flipX(a), 15, -5, 16, 23); }, { ol: null })], b: 'st', k: 0, s: 0, hb: [18, 12] });
hz('ola', { f: () => [0, 1, 2].map(k => S(22, [34, 4], (w, h) => { if (!k) { EB(4, h - 3, 14, 3, '#bfeaff'); return; } const t = k === 2 ? 30 : 10; PG([[2, h], [6, h - t], [12, h - t - 3], [18, h - t + 4], [20, h]], '#5fc0e8'); PG([[6, h], [9, h - t + 3], [13, h - t + 1], [15, h]], '#bfeaff'); for (let i = 0; i < 6; i++) P(4 + i * 3, h - t - 2 - (i % 3) * 2, '#fff'); }, { ol: null })), b: 'pp', per: 2.6, duty: .35, hbA: [14, 26], hbI: [0, 0], k: 0, s: 0 });
hz('musico', { f: () => P_({ top: '#fff', bot: '#fff', hat: ['straw', '#e9c46a'], prop: 'guitar', skin: SKINS[3] }, [0, 1]), b: 'st', k: 0, s: 0, fps: 3 });
/* ---- 24 Órbita violeta ---- */
hz('asteroide', { f: () => mkBall({ r: 7, c: '#8a7aa8', k: 'rock' }), b: 'fl', v: 30, y: [0, 40], amp: 3, k: 'smash', s: 1, fps: 5 });
hz('marciano', { f: () => [0, 1].map(k => S(13, [15, 5], (w, h) => { EB(1, 5, 11, 9, '#7dff8a'); EB(0, 0, 13, 9, '#7dff8a'); EB(2, 2, 4, 4, '#2b2440'); EB(7, 2, 4, 4, '#2b2440'); P(3, 3, '#fff'); P(8, 3, '#fff'); R(3, h - 2 + k, 2, 2 - k, '#4fd06a'); R(8, h - 2 + k, 2, 2 - k, '#4fd06a'); R(6, -3, 1, 3, '#7dff8a'); P(6, -4, '#ff5a9a'); R(5, 8, 3, 1, '#2b2440'); })), b: 'hp', v: 14, bh: 22, per: 1.2, k: 'launch', s: 1 });
hz('satelite', { f: () => [0, 1].map(k => S(23, [9, 3], () => { R(8, 1, 7, 7, '#c9c4d6'); R(0, 2, 7, 5, '#3f66c4'); R(16, 2, 7, 5, '#3f66c4'); for (let i = 1; i < 7; i += 2) { R(i, 2, 1, 5, '#7cc8ff'); R(16 + i, 2, 1, 5, '#7cc8ff'); } P(11, 4, k ? '#ff3d7f' : '#7dff8a'); R(11, -2, 1, 3, '#c9c4d6'); })), b: 'fl', v: 22, y: [6, 50], amp: 3, k: 'launch', s: 1, fps: 2 });
hz('rover', { f: () => [S(40, [20, 3], (w, h) => { R(4, 6, 30, 8, '#e9e6ef'); R(4, 6, 30, 2, '#fff'); R(20, 0, 12, 7, '#bfe6ff'); R(20, 0, 12, 1, '#fff'); R(8, 1, 1, 5, '#8a8aa0'); EB(5, -2, 7, 4, '#c9c4d6'); for (const x of [4, 16, 28]) { EB(x, h - 8, 8, 8, '#3a3348'); EB(x + 2, h - 6, 4, 4, '#8a8aa0'); } R(34, 9, 3, 2, '#ffe94d'); })], b: 'vh', v: -30, solid: 1, top: 14, tx: [-16, 14] });
/* ---- 25 Bahía coral ---- */
hz('medusa', { f: () => [0, 1].map(k => S(13, 16, () => { EB(0, 0, 13, 9 + k, '#ff8fd0'); EB(2, 2, 9, 5, '#ffc0e8'); P(4, 4, INK); P(8, 4, INK); for (let i = 0; i < 4; i++) for (let j = 0; j < 6 - k; j++) P(2 + i * 3 + (j % 2 ? 1 : 0), 9 + k + j, '#ff8fd0'); })), b: 'fl', v: 6, y: [6, 46], amp: 9, k: 'launch', s: 1, superBounce: 1, fps: 2 });
hz('pezGlobo', { f: () => [0, 1, 2].map(k => { const r = k === 2 ? 9 : k ? 6 : 4; return S(22, 22, (w, h) => { const cx = 11, cy = h - 11; EB(cx - r, cy - r, r * 2 + 1, r * 2 + 1, '#ffd23a'); EB(cx - r + 1, cy, r * 2 - 1, r, '#fff4d8'); P(cx + r - 3, cy - 2, INK); P(cx + r - 4, cy - 2, '#fff'); PG([[cx - r, cy], [cx - r - 3, cy - 3], [cx - r - 3, cy + 3]], '#f0a02a'); if (k === 2) for (let a = 0; a < 12; a++) { const x = cx + cos(a * PI / 6) * (r + 1), y = cy + sin(a * PI / 6) * (r + 1); P(x, y, '#c87a1a'); } }, { ay: 16 }); }), b: 'pp', per: 2, duty: .45, hbA: [16, 16], hbI: [7, 7], y: [6, 30], k: 0, s: 0 });
hz('almeja', { f: () => [0, 1, 2].map(k => S(17, 14, (w, h) => { EB(0, h - 6, 17, 6, '#c08ad0'); for (let i = 2; i < 16; i += 3) R(i, h - 5, 1, 4, '#9a6ab0'); const a = k === 2 ? 0 : k ? 4 : 8; PG([[0, h - 5], [17, h - 5], [15, h - 6 - a], [2, h - 9 - a]], '#d8a8e8'); if (a) { R(2, h - 6, 13, 1, '#3a2440'); if (a > 5) EB(6, h - 9, 5, 4, '#fff'); } })), b: 'pp', per: 1.9, duty: .5, hbA: [15, 13], hbI: [15, 5], k: 0, s: 0 });
hz('tortuga', { f: () => [0, 1].map(k => S(34, 14, (w, h) => { EB(4, 0, 24, 11, '#3f9a6a'); for (let i = 7; i < 26; i += 5) { R(i, 2, 1, 7, '#2f7a52'); } R(6, 5, 22, 1, '#2f7a52'); EB(4, 7, 24, 5, '#c8e8a0'); EB(26, 3, 8, 6, '#6fc88a'); P(31, 5, INK); PG([[8, 9], [4 - k * 2, 14], [12, 11]], '#6fc88a'); PG([[22, 9], [24 + k * 2, 14], [18, 11]], '#6fc88a'); R(0, 6, 5, 2, '#6fc88a'); })), b: 'vh', v: -28, fly: 34, top: 12, tx: [-12, 12], face: 1, cls: 'carpet', fps: 2 });
hz('erizo', { f: () => [S(13, 9, (w, h) => { EB(1, 2, 11, 7, '#3a2a5a'); for (let a = 0; a < 9; a++) { const x = 6.5 + cos(PI + a * PI / 8) * 7, y = 8 + sin(PI + a * PI / 8) * 8; L(6, 6, x, y, '#5a4a8a'); } })], b: 'st', k: 0, s: 0 });
/* ---- 26 Islas resorte ---- */
hz('cajaSorpresa', { f: () => [0, 1, 2].map(k => S(13, [28, 12], (w, h) => { R(0, h - 11, 13, 11, '#3f8ad0'); R(0, h - 11, 13, 2, '#ffd23a'); P(6, h - 6, '#ffd23a'); R(5, h - 7, 3, 3, '#e8455a'); if (k) { const t = k === 2 ? 12 : 3; for (let j = 0; j < t; j += 2) R(4 + (j % 4 ? 0 : 1), h - 12 - j, 5, 1, '#c9c4d6'); EB(2, h - 20 - t, 9, 8, '#fff4d8'); PG([[2, h - 18 - t], [6.5, h - 26 - t], [11, h - 18 - t]], '#e8455a'); P(4, h - 17 - t, INK); P(8, h - 17 - t, INK); R(5, h - 14 - t, 3, 1, '#e8455a'); P(6, h - 16 - t, '#e8455a'); } })), b: 'pp', per: 2, duty: .45, hbA: [11, 26], hbI: [11, 10], k: 0, s: 0 });
hz('slinky', { f: () => [0, 1].map(k => S(18, [11, 3], (w, h) => { for (let i = 0; i < 7; i++) { const a = i / 6 * PI, x = 2 + i * 2, y = h - 3 - sin(a) * (k ? 7 : 5); EB(x - 2, y - 2, 5, 5, ['#ff5a9a', '#ffe94d', '#59d0ff', '#8dff8a'][i % 4]); EB(x - 1, y - 1, 3, 3, '#00000000'); } })), b: 'wk', v: 20, k: 'launch', s: 1, fps: 5 });
hz('globo', { f: () => [0, 1].map(k => S(11, 20, () => { EB(0, 0, 11, 13, '#ff5a7a'); P(3, 3, '#ffb0c0'); P(5, 13, '#e03a5a'); for (let j = 0; j < 6; j++) P(5 + (j % 2 ? k : -k), 14 + j, '#fff'); })), b: 'fl', v: 4, y: [6, 50], amp: 5, k: 'smash', s: 1, superBounce: 1 });
hz('pogo', { f: () => [0, 1].map(k => S(13, [20, 1], (w, h) => { R(6, 4, 1, h - 4 - (k ? 0 : 2), '#c9c4d6'); for (let j = h - 7; j < h - 1; j += 2) R(4, j - (k ? 0 : 1), 5, 1, '#8a8aa0'); R(3, 9, 7, 1, '#3a3348'); EB(2, 0, 9, 9, '#ffb347'); P(4, 3, INK); P(8, 3, INK); R(5, 6, 3, 1, INK); R(4, h - 1, 5, 1, '#3a3348'); })), b: 'hp', v: 10, bh: 20, per: .7, k: 'launch', s: 0 });
hz('tachuelas', { f: () => [S(18, 7, (w, h) => { for (let i = 0; i < 4; i++) { PG([[i * 4 + 1, h], [i * 4 + 3, 0], [i * 4 + 5, h]], '#c9c4d6'); P(i * 4 + 3, 1, '#fff'); } R(0, h - 1, w, 1, '#5a5270'); })], b: 'st', k: 0, s: 0 });
/* ---- 27 Picos de hielo ---- */
hz('pinguDesliza', { f: () => [0, 1].map(k => S(16, 8, () => { EB(0, 1, 14, 7, '#2b2440'); EB(2, 4, 10, 4, '#fff'); EB(10, 0, 6, 6, '#2b2440'); P(13, 2, '#fff'); R(15, 3, 2, 1, '#f2a53a'); R(-1, 3 + k, 3, 2, '#f2a53a'); R(5, 0, 4, 1, '#2b2440'); })), b: 'wk', v: 54, k: 'flee', s: 1 });
hz('yeti', { f: () => [0, 1].map(k => S([20, 3], [28, 1], (w, h) => { EB(1, 6, 18, 20, '#fff'); EB(3, 0, 14, 12, '#fff'); EB(5, 3, 10, 7, '#bfe0f5'); P(7, 5, INK); P(12, 5, INK); R(8, 8, 4, 1, INK); P(8, 7, '#fff'); P(11, 7, '#fff'); R(0, 10 - k * 6, 3, 9, '#fff'); R(17, 10, 3, 9, '#fff'); R(4, h - 3, 5, 3, '#d9e9f5'); R(11, h - 3, 5, 3, '#d9e9f5'); for (let i = 3; i < 17; i += 3) P(i, 14 + (i % 2) * 4, '#d9e9f5'); if (k) EB(-2, 0, 5, 5, '#fff'); })), b: 'sh', per: 1.9, proj: 'nieveTiro', k: 0, s: 0, hb: [14, 24], fps: 1.2 });
hz('nieveTiro', { f: () => mkBall({ r: 3, c: '#fff', k: 'snow' }), b: 'proj', k: 'smash', s: 1 });
hz('foca', { f: () => [0, 1].map(k => S(20, 10, (w, h) => { EB(0, 2, 18, 8, '#9ab0c8'); EB(12, 0, 8, 7, '#9ab0c8'); P(17, 2, INK); P(19, 4, INK); R(-1, 6, 4, 3, '#7a90a8'); R(9, h - 2, 5, 2, '#7a90a8'); for (let i = 3; i < 12; i += 3) P(i, 4 + (i % 2), '#7a90a8'); if (k) P(15, 1, '#fff'); })), b: 'st', k: 0, s: 0, solid: 1, top: 9, tx: [-9, 6], hb: [16, 5], fps: 1 });
/* ---- 28 Valle de caramelo ---- */
hz('gomita', { f: () => [0, 1].map(k => S(11, [14, 2], (w, h) => { const c = '#ff5a6a'; EB(1, 4 + k, 9, 10 - k, c); EB(2, 0 + k, 7, 7, c); EB(1, k - 1, 3, 3, c); EB(7, k - 1, 3, 3, c); P(4, 3 + k, INK); P(6, 3 + k, INK); EB(3, 7 + k, 5, 4, '#ff9aa6'); P(3, 1 + k, '#ffb0b8'); })), b: 'hp', v: 14, bh: 16, per: .8, k: 'launch', s: 1 });
hz('bolaDura', { f: () => mkBall({ r: 7, c: '#ff5a9a', k: 'jaw' }), b: 'rl', v: 32, k: 'launch', s: 1 });
hz('dona', { f: () => mkBall({ r: 7, c: '#e9a85a', c2: '#ff8fc0', k: 'donut' }), b: 'rl', v: 26, bh: 12, k: 'launch', s: 1 });
hz('cupcake', { f: () => [prop('cupcake')], b: 'st', k: 'smash', s: 1, coins: 2 });
hz('geiser', { f: () => [0, 1, 2].map(k => S(13, [30, 6], (w, h) => { R(3, h - 9, 7, 9, '#e03a3a'); R(3, h - 6, 7, 3, '#fff'); R(4, h - 11, 5, 2, '#c9c4d6'); if (k) { const t = k === 2 ? 18 : 5; R(5, h - 11 - t, 3, t, '#8a5a3c'); EB(2, h - 15 - t, 9, 6, '#c9a070'); P(1, h - 10 - t, '#e9c8a0'); P(11, h - 12 - t, '#e9c8a0'); P(6, h - 16 - t, '#fff'); } })), b: 'pp', per: 2.1, duty: .42, hbA: [9, 26], hbI: [7, 10], k: 0, s: 0 });
/* ---- 29 Mansión del susto ---- */
hz('fantasma', { f: () => [0, 1].map(k => S(13, 15, () => { EB(0, 0, 13, 13, '#f4f0ff'); R(0, 6, 13, 7, '#f4f0ff'); for (let i = 0; i < 13; i += 4) R(i + k, 13, 2, 2, '#f4f0ff'); EB(3, 4, 3, 4, '#2b2440'); EB(8, 4, 3, 4, '#2b2440'); EB(5, 9, 3, 3, '#2b2440'); }, { ol: '#8a7ac0' })), b: 'fl', v: 16, y: [6, 46], amp: 8, k: 'flee', s: 0, ghost: 1 });
hz('murcielago', { f: () => [0, 1].map(k => S(17, 9, () => { EB(6, 2, 5, 6, '#3a2a5a'); P(6, 1, '#3a2a5a'); P(10, 1, '#3a2a5a'); P(7, 4, '#ff3d7f'); P(9, 4, '#ff3d7f'); PG(k ? [[6, 4], [0, 0], [2, 7]] : [[6, 4], [0, 6], [3, 8]], '#5a4a8a'); PG(k ? [[10, 4], [17, 0], [14, 7]] : [[10, 4], [17, 6], [13, 8]], '#5a4a8a'); })), b: 'sw', k: 'flee', s: 1, fps: 8 });
hz('calabaza', { f: () => [prop('pumpkin')], b: 'st', k: 'smash', s: 1, coins: 1 });
hz('mano', { f: () => [0, 1, 2].map(k => S(13, [24, 4], (w, h) => { EB(0, h - 4, 13, 4, '#4a3a52'); if (k) { const t = k === 2 ? 14 : 5; R(5, h - 3 - t, 4, t, '#9ad0a0'); if (k === 2) { R(3, h - 9 - t, 8, 6, '#9ad0a0'); for (let i = 0; i < 4; i++) R(3 + i * 2, h - 13 - t + (i % 3 === 1 ? -1 : 0), 1, 5, '#9ad0a0'); R(2, h - 6 - t, 2, 2, '#9ad0a0'); } } })), b: 'pp', per: 2.2, duty: .4, hbA: [9, 22], hbI: [0, 0], k: 0, s: 0 });
hz('arana', { f: () => [0, 1].map(k => S(13, 9, () => { EB(3, 1, 7, 7, '#2b2440'); P(5, 4, '#ff3d7f'); P(8, 4, '#ff3d7f'); for (let i = 0; i < 3; i++) { L(3, 3 + i * 2, 0, 2 + i * 3 + k, '#2b2440'); L(9, 3 + i * 2, 12, 2 + i * 3 + k, '#2b2440'); } })), b: 'rp', lowTo: 6, hb: [9, 8], k: 'launch', s: 0, rope: '#e9e6ef', yoyo: 1 });
hz('candelabro', { f: () => [S(19, 12, (w, h) => { R(9, 0, 1, 5, GOLD); R(2, 6, 15, 2, GOLD); for (const x of [2, 9, 16]) { R(x, 3, 1, 4, '#fff4d8'); P(x, 1, '#ffb347'); P(x, 2, '#ffe94d'); } EB(7, 7, 5, 5, GOLD); })], b: 'pd', len: 22, ah: 50, k: 0, s: 0, amp: .6 });
hz('lapida', { f: () => [prop('tomb')], b: 'st', k: 0, s: 0, solid: 1, top: 14, tx: [-5, 6], hb: [9, 8] });
/* ---- 30 Villa Navidad ---- */
hz('regalo', { f: () => [prop('gift')], b: 'st', k: 'smash', s: 1, coins: 3, p: 1 });
hz('duende', { f: () => P_({ top: '#3fae6a', bot: '#e8455a', hat: ['elf', '#3fae6a', '#e8455a'], prop: 'gift', skin: SKINS[4] }), b: 'wk', v: 26, k: 0, s: 0, hb: [8, 18], fps: 8 });
hz('reno', { f: () => mkQuad({ L: 13, H: 7, leg: 6, neck: 3, head: 5, c: '#a8744a', c2: '#e9c8a0', horn: 5, antler: 1, tail: 'short', snout: 2, nose: '#ff3a3a', belly: 1, ear: 'up' }), b: 'hp', v: 16, bh: 24, per: 1, k: 0, s: 1 });
hz('trenJuguete', { f: () => [mkCar({ c: '#e8455a', c2: '#3fae6a', k: 'train', L: 60, H: 24, stripe: '#ffe94d', roofC: '#3fae6a' })], b: 'vh', v: -34, solid: 1 });

/* ---- tejas flojas: caen del alero cuando te acercás ---- */
hz('teja', { f: () => [S(9, 7, () => { R(0, 0, 9, 3, '#c8603a'); R(1, 3, 7, 2, '#b8502a'); R(2, 5, 5, 2, '#a84a2a'); P(1, 0, '#e08a5a'); P(5, 0, '#e08a5a'); })], b: 'ice', debris: 'cascotes', bits: ['#c8603a', '#a84a2a'] });
