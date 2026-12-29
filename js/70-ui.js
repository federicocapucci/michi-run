'use strict';
/* ============ Guardado, sonido, música, menús, controles y bucle principal ============ */

/* ---- guardado (se conserva lo del juego original: clave michiRun1) ---- */
const fresh = () => ({ balance289:true, routes: [], offered: [], graphics:"auto", rumble:false, rich: 0, hits: 0, fruit: 0, watches: 0, skins: Array(NAMES[0].length).fill(0), visits: {}, quizWon: [], visited: [], lastStart: -1, recentStarts: [], runs: [], top: [], games: 0, bestDate: 0, best: 0, money: 0, owned: [], plv: {}, splitLife: true, splitRain: true, bosses: [], bossWins: 0, earned: 0, wear: [0, 0, 0, 1, 0], mute: false, musicOff: false, souv: [], legacySecrets: [], cards: {} });
let save = fresh(), local = true, pendingWear = null;
// Trucos: solo para Fede. Se activan por dispositivo con una clave (10 toques sobre la versión, en «Sobre el juego»; ver 99-app). Acá va su huella, nunca la clave.
const CLAVE_TRUCOS = 'c4787d00bf315ea3cec79b77140576b58eb21041d876cb65e818184b354371c3';
let esDueno = false; try { esDueno = localStorage.michiDueno === CLAVE_TRUCOS; } catch { }
function normalizeSave(o) {
  o = o && typeof o === 'object' && !Array.isArray(o) ? o : {};
  const clean = Object.assign(fresh(), o);
  for(const k of ['routes','offered']) clean[k]=[...new Set((Array.isArray(o[k])?o[k]:[]).filter(i=>Number.isInteger(i)&&(TH[i]?.roofs||SECRETS.includes(i))))]; // los mundos secretos reciben su zona más tarde (87 a 89)
  if(!['auto','high','low'].includes(clean.graphics))clean.graphics='auto';
  clean.rumble=clean.rumble===true;
  clean.zenStay=clean.zenStay===true;
  for(const k of ['trucos','invicto'])if(esDueno&&o[k]===true)clean[k]=true;else delete clean[k]; // botón de trucos a la vista y truco de invencible: sin la clave se apagan, también en un guardado o un código viejo
  for (const k of ['visited','owned','wear','skins','runs','top','souv','bosses','legacySecrets']) {
    if (!Array.isArray(clean[k])) clean[k] = fresh()[k];
  }
  if (!clean.plv || typeof clean.plv !== 'object' || Array.isArray(clean.plv)) clean.plv = {};
  for (const key of Object.keys(clean.plv)) clean.plv[key] = clamp(fl(Number(clean.plv[key]) || 0), 0, key === 'pw-rain' ? 2 : 3);
  // Antes, la última sandía incluía el derecho a cinco corazones.
  if (!o.splitLife && clean.plv['pw-life'] === 3) {
    clean.plv['pw-hearts'] = 3;
    if (!clean.owned.includes('pw-hearts')) clean.owned.push('pw-hearts');
  }
  clean.splitLife = true;
  // La compra única anterior ya incluía las apariciones dobles.
  if (!o.splitRain && (clean.plv['pw-rain'] || clean.owned.includes('pw-rain'))) {
    clean.plv['pw-rain'] = 2;
    if (!clean.owned.includes('pw-rain')) clean.owned.push('pw-rain');
  }
  clean.splitRain = true;
  clean.visited = [...new Set(clean.visited.filter(i => Number.isInteger(i) && TH[i]))];
  clean.visits = Object.fromEntries(clean.visited.map(i => [i, Number.isSafeInteger(o.visits?.[i]) && o.visits[i]>0 ? o.visits[i] : 1]));
  clean.quizWon = Array.isArray(o.quizWon) ? o.quizWon.filter(Number.isInteger) : [];
  clean.souv = [...new Set(clean.souv.filter(i => Number.isInteger(i) && TH[i]))];
  clean.legacySecrets = clean.legacySecrets.filter(i => SECRETS.includes(i));
  // V9 granted secrets using different milestones. Preserve every earned unlock.
  if (!Object.prototype.hasOwnProperty.call(o, 'plv')) {
    const old = [clean.best >= 300, clean.fruit >= 3, clean.hits >= 5,
      clean.visited.filter(i => i < 24).length >= 6, clean.rich >= 6, clean.games >= 10, clean.watches >= 3];
    old.forEach((earned, j) => { if (earned) clean.legacySecrets.push(24+j); });
  }
  clean.legacySecrets = [...new Set(clean.legacySecrets.concat(clean.visited.filter(i => SECRETS.includes(i) && i !== NAVIDAD)))];
  while (clean.skins.length < NAMES[0].length) clean.skins.push(0);
  clean.wear = Array.from({length: 5}, (_, i) => {
    const n = clean.wear[i]; return Number.isInteger(n) && n >= 0 && n < NAMES[i].length ? n : fresh().wear[i];
  }).concat([null, 0, Number.isInteger(o.wear?.[7]) && o.wear[7] >= 0 && o.wear[7] < NAMES[7].length ? o.wear[7] : 0]);
  clean.skins = clean.skins.map((n, i) => Number.isInteger(n) && n >= 0 && n < (COATS[i]?.length || 1) ? n : 0);
  // Cada dato con el tipo esperado. Así un guardado dañado o un código de progreso mal armado no rompe pantallas ni cuela HTML.
  const num = (v, top = 1e9) => { v = Number(v); return Number.isFinite(v) ? clamp(v, 0, top) : 0; };
  for (const k of ['money','best','earned','rich','hits','fruit','watches','games','bossWins','previous','bestEndless','bestRush','portals','clean']) if (k in clean) clean[k] = fl(num(clean[k]));
  // Reintegrar la diferencia una sola vez, también al importar un guardado anterior.
  for (const [key,cap,refund] of [
    ['pw-hearts',2,[0,0,0,140]], ['pw-life',1,[0,0,300,1050]],
    ['pw-coins',2,[0,100,400,3600]]
  ]) {
    const lv = clean.plv[key] || (clean.owned.includes(key) ? 1 : 0);
    if (!o.balance289) clean.money += refund[lv];
    if (lv) clean.plv[key] = min(lv,cap);
  }
  clean.balance289 = true;
  // Retirar la compra del guardado hace que el reintegro también sea seguro al importar.
  const removedLevel = clean.plv['pw-slow'] || (clean.owned.includes('pw-slow') ? 1 : 0);
  if(removedLevel){
    if(!clean.earned)clean.earned=clean.money;
    clean.money += [0,30,210,710][removedLevel];
    clean.owned=clean.owned.filter(id=>id!=='pw-slow');
  }
  delete clean.plv['pw-slow'];
  if ('zenT' in clean) clean.zenT = num(clean.zenT);
  clean.bestDate = fl(num(clean.bestDate, 1e14));
  clean.lastStart = Number.isInteger(clean.lastStart) && TH[clean.lastStart] ? clean.lastStart : -1;
  const starts = Array.isArray(o.recentStarts) ? o.recentStarts : [clean.lastStart];
  clean.recentStarts = starts.filter(i => Number.isInteger(i) && TH[i]).slice(0, 5);
  clean.mute = !!clean.mute; clean.musicOff = !!clean.musicOff;
  if (!['es','en','pt'].includes(clean.lang)) delete clean.lang;
  clean.owned = [...new Set(clean.owned.filter(v => typeof v === 'string' && v.length < 40))];
  clean.bosses = [...new Set(clean.bosses.filter(i => Number.isInteger(i) && TH[i]))];
  clean.bossSeen = [...new Set((Array.isArray(o.bossSeen) ? o.bossSeen : []).filter(i => Number.isInteger(i) && TH[i]).concat(clean.bosses))]; // jefes que ya se cruzó
  clean.bossLog = o.bossLog && typeof o.bossLog === 'object' && !Array.isArray(o.bossLog) ? Object.fromEntries(Object.entries(o.bossLog).filter(([k, v]) => TH[k] && v && typeof v === 'object').map(([k, v]) => [k, { n: fl(num(v.n, 99999)), t: num(v.t, 9999) }])) : {}; // cuántas veces lo venció y mejor tiempo
  clean.ach = Array.isArray(o.ach) ? [...new Set(o.ach.filter(v => typeof v === 'string' && v.length < 60))] : [];
  clean.st = o.st && typeof o.st === 'object' && !Array.isArray(o.st) ? Object.fromEntries(Object.entries(o.st).filter(([k]) => k.length < 20).map(([k, v]) => [k, fl(num(v))])) : {};
  clean.cards = o.cards && typeof o.cards === 'object' && !Array.isArray(o.cards) ? Object.fromEntries(Object.entries(o.cards).filter(([k]) => /^[a-z]{2,12}$/.test(k)).map(([k, v]) => [k, fl(num(v, 99999))]).filter(q => q[1])) : {}; // cartas que ya eligió
  const oneRun = q => {
    if (!q || typeof q !== 'object') return null;
    const animal = min(fl(num(q.animal)), NAMES[0].length - 1);
    return { points: fl(num(q.points)), earned: fl(num(q.earned)), zone: Number.isInteger(q.zone) && TH[q.zone] ? q.zone : 0, animal, skin: min(fl(num(q.skin)), (COATS[animal]?.length || 1) - 1),
      time: fl(num(q.time)), date: fl(num(q.date, 1e14)), record: !!q.record, mode: ['tour','endless','zen','rush'].includes(q.mode) ? q.mode : 'tour' };
  };
  clean.runs = clean.runs.map(oneRun).filter(Boolean).slice(0, 100);
  clean.top = clean.top.map(oneRun).filter(Boolean).sort((a, b) => b.points - a.points).slice(0, 10);
  const Q = o.dias; // días seguidos que volvió (99-racha): último día, cuántos lleva y su mejor marca
  clean.dias = Q && typeof Q === 'object' && typeof Q.d === 'string' && /^(\d{4}-\d{2}-\d{2})?$/.test(Q.d) ? { d: Q.d, n: fl(num(Q.n, 9999)), top: fl(max(num(Q.n, 9999), num(Q.top, 9999))) } : { d: '', n: 0, top: 0 };
  const D = o.daily;
  clean.daily = D && typeof D === 'object' && typeof D.day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(D.day) && Array.isArray(D.tasks) && D.tasks.length === 3 && D.tasks.every(q => q && typeof q === 'object' && Number.isInteger(q.i) && q.i >= 0)
    ? { day: D.day, streak: fl(num(D.streak, 9999)), all: !!D.all, tasks: D.tasks.map(q => ({ i: q.i, goal: fl(num(q.goal)), base: fl(num(q.base)), best: fl(num(q.best)), done: !!q.done })) } : null;
  if (!clean.earned && !removedLevel) clean.earned = clean.money || 0;
  const P = oneRun(o.pend); if (P && P.mode !== 'zen' && (P.points || P.earned)) clean.pend = P; else delete clean.pend; // partida que quedó abierta
  return clean;
}
// Hasta 3 perfiles por dispositivo (99-perfiles.js): michiRun1 es el de siempre; michiRun2 y michiRun3, los otros. michiPerfiles guarda nombres, avatares y cuál está en uso.
let saveKey = 'michiRun1';
try { const q = JSON.parse(localStorage.michiPerfiles || 'null'); if (q && [1, 2, 3].includes(q.act)) saveKey = 'michiRun' + q.act; } catch { }
const mascotaCerrada = i => i === CHUPA ? !available(MANSION) : i === UNI && !((save.dias && save.dias.top) >= 10); // las dos que no se compran: una pide la Mansión y la otra, 10 días seguidos
function leeSave(key) { const s = normalizeSave(JSON.parse(localStorage[key] || '{}')), v = save; save = s; /* mascotaCerrada() mira save */ if (mascotaCerrada(s.wear[0])) s.wear[0] = 0; save = v; return s; }
try { save = leeSave(saveKey); } catch { local = false; }
function write() { try { localStorage[saveKey] = JSON.stringify(save); local = true; } catch { local = false; } }

/* ---- sonido ---- */
let audio = null, band = null;
function wake() { try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch { } }
function beep(f, len = .1, end = f, vol = .11, type = 'triangle', delay = 0) {
  if (!audio || save.mute) return;
  try {
    const o = audio.createOscillator(), v = audio.createGain(), t0 = audio.currentTime + delay;
    o.type = type; o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(max(20, end), t0 + len);
    v.gain.setValueAtTime(vol, t0); v.gain.exponentialRampToValueAtTime(.001, t0 + len); o.connect(v).connect(audio.destination); o.start(t0); o.stop(t0 + len + .01);
  } catch { }
}
const SFX = {
  super: () => { beep(300, .2, 1100, .1); beep(660, .18, 1560, .06, 'triangle', .07); }, dive: () => beep(760, .16, 170, .06, 'sawtooth'), boom: () => { beep(130, .3, 36, .17, 'square'); beep(280, .2, 55, .1, 'sawtooth'); beep(940, .09, 180, .05); },
  jump: () => beep(300, .13, 640), jump2: () => beep(440, .13, 900), land: () => beep(150, .05, 90, .05), slide: () => beep(220, .12, 110, .07), kick: () => beep(580, .16, 95),
  coin: () => beep(930, .08, 1370, .09), hit: () => { beep(250, .36, 55, .14); beep(120, .2, 40, .1, 'square'); }, armor: () => beep(310, .3, 930), melon: () => { beep(670, .12, 900); beep(900, .2, 1340, .1, 'triangle', .1); },
  star: () => { beep(480, .15, 960); beep(720, .15, 1440, .1, 'triangle', .12); beep(960, .25, 1900, .1, 'triangle', .24); },
  souv: () => { [660, 830, 990, 1320].forEach((f, i) => beep(f, .14, f, .1, 'triangle', i * .09)); }, portal: () => { beep(445, .5, 1660); beep(660, .5, 1950, .09, 'triangle', .08); },
  flee: () => beep(700, .16, 1300, .09), launch: () => beep(210, .3, 1200), gol: () => { beep(520, .1, 780); beep(780, .25, 1040, .11, 'triangle', .1); }, smash: () => beep(145, .2, 45, .13, 'square'),
  stomp: () => beep(360, .11, 760), boing: () => beep(170, .22, 640), pop: () => beep(170, .1, 420, .05), window: () => beep(520, .05, 640, .06), throw: () => beep(420, .16, 200, .07),
  over: () => { beep(659, .18, 659, .07, 'square'); beep(587, .18, 587, .07, 'square', .2); beep(523, .18, 523, .07, 'square', .4); beep(440, .22, 440, .07, 'square', .6); beep(392, .7, 196, .08, 'triangle', .84); beep(196, .9, 98, .09, 'triangle', .84); },
  boss: () => { beep(110, .5, 70, .12, 'sawtooth'); beep(165, .4, 98, .08, 'square', .18); beep(220, .5, 110, .08, 'square', .36); },
  fire: () => { beep(220, .28, 880, .1, 'sawtooth'); beep(660, .2, 180, .06, 'square', .05); }, creak: () => beep(140, .3, 90, .07, 'square'), swoop: () => beep(980, .3, 320, .06), door: () => beep(300, .07, 380, .07), rescue: () => beep(300, .3, 900), drop: () => beep(480, .1, 150, .07), ui: () => beep(510, .12, 940), buy: () => beep(540, .24, 1300)
};
const ZEN_SFX = ['ui', 'portal', 'souv']; // en el paseo solo suenan el botón, el portal y los logros: nada de lo que pasa en la calle
function sfx(k) { if (state === 'run' && zenWalk() && !ZEN_SFX.includes(k)) return; const f = SFX[k]; if (f) f(); }
// BPM, tónica, escala, melodía en grados, acentos de bajo, percusión, acordes
const TUNES = [[79, 62, 'p', '0-2-4-3-2--1-0--', '08', '4c', '0320'], [87, 60, 'M', '2-4-7-6-4-2-', '06', '248a', '0344'], [93, 62, 'e', '01-4-31-0-15-43-', '069', '38bc', '0130'], [90, 58, 'd', '2--4-65--4-2-10-', '079d', '4ac', '0354'], [96, 57, 'm', '04-512-434-2', '037', '269', '0434'], [99, 60, 'M', '4-24-67-6-43', '069', '248a', '0340'], [92, 62, 'M', '0-24-7-65-42', '06', '39', '0540'], [78, 57, 'm', '4--25-43-21-0---', '08', '6e', '0534'], [91, 62, 'm', '0--23-41--32-10-', '0368', '4c', '0340'], [96, 64, 'p', '0-124-3--1-20-1-', '08b', '26ae', '0231'], [100, 60, 'p', '2-30-412-30-41-0', '069c', '257ad', '0313'], [82, 60, 'p', '4--321-0-12-3-2-', '08', '4c', '0210'], [94, 59, 'm', '0-24-52-31-42-10', '048c', '26ae', '0540'], [103, 60, 'M', '0-2-4-32-1-24-1-', '048c', '26ae', '0434'], [98, 62, 'd', '4--53-21--42-05-', '068e', '37ab', '0314'], [94, 57, 'd', '2--4--5-7--64-2-', '036a', '47ce', '0534'], [86, 62, 'M', '4-67-42-1--23-4-', '08b', '4ac', '0353'], [96, 57, 'e', '01-34-5-431-', '0369', '25a', '0310'], [94, 60, 'M', '2-45--4-31-20-4-', '036a', '46ce', '0340'], [82, 59, 'M', '4-2--10-2-4-65--', '08', '4c', '0530'], [91, 65, 'M', '0-24-32-14-2', '06', '248a', '0343'], [102, 64, 'p', '012-43-2-14-3-2-', '048c', '26ae', '0321'], [74, 62, 'd', '0--4-65-3--21-0-', '08', '6e', '0340'], [93, 60, 'M', '2--43-2--5-42-1-', '36a', '036ac', '0343'], [72, 60, 'p', '0---4--2--3---1-', '08', 'e', '0231'], [75, 62, 'd', '4-5--32-0--1', '06', '39', '0342'], [105, 60, 'M', '0-24-57-64-32-1-', '048c', '26ae', '0534'], [77, 65, 'p', '4--3-1-20--2-34-', '08', '4e', '0213'], [99, 62, 'M', '24-27-64-52-40-1', '069', '46ce', '0354'], [76, 57, 'e', '0---1-0---4-31--', '07b', '4d', '0104'], [90, 65, 'M', '42-47-65-42-', '06', '258b', '0340']];
// melodías de las ciudades 31 en adelante
TUNES.push([104, 62, 'p', '0-24-42-0-24-3-2', '048c', '26ae', '0340'], [118, 57, 'm', '0-0-3-0-0-4-3-2-', '048c', '26ae', '0034'], [108, 64, 'p', '4-32-4-32-0-12-3', '048c', '26ae', '0320'],
  [84, 62, 'p', '0-1-3-4-3-1-0-4-', '08', '4c', '0310'], [92, 65, 'M', '4-2-0-24-5-4-2--', '08', '4c', '0453'], [88, 60, 'M', '0-24-5-42-1-', '06', '39', '0354'],
  [86, 62, 'd', '0--2-34--2-0-1--', '08', '4c', '0340'], [80, 67, 'p', '2-4-3-2-0--1-2--', '08', '26ae', '0320'], [100, 60, 'M', '0-2-4-7-6-4-2-4-', '048c', '26ae', '0453'],
  [96, 57, 'm', '4-34-2-01-2-', '06', '248a', '0430'], [90, 59, 'm', '0-2-34-3-2-0-4--', '08', '4c', '0034'], [102, 61, 'e', '0-12-4-34-1-0-1-', '048c', '26ae', '0130'],
  [96, 62, 'e', '0-1-4-3-1-0-34-1', '048c', '26ae', '0104'], [76, 62, 'M', '4--5-42--3-1', '06', '39', '0354'], [94, 57, 'e', '4-3-1-01-3-4-5-4', '08', '26ae', '0130'],
  [98, 59, 'e', '0--1-4--3-1-0-4-', '048c', '2a', '0140'], [90, 62, 'd', '0-2-34-2-4-3', '06', '39', '0343'],
  [84, 57, 'm', '0--3-45--3-2-0--', '08', '4c', '0340'], [100, 60, 'p', '0-2-4-2-0-3-4-3-', '048c', '26ae', '0231']);
const SCALES = { p: [0, 2, 4, 7, 9], M: [0, 2, 4, 5, 7, 9, 11], d: [0, 2, 3, 5, 7, 9, 10], m: [0, 2, 3, 5, 7, 8, 10], e: [0, 1, 4, 5, 7, 8, 10] };
function musicSync() {
  // qué tiene que sonar: en partida, la canción de la ciudad; en la portada y el menú, el tema del juego
  const want = !audio || save.musicOff ? null : !$('store').hidden ? 'shop' : state === 'run' ? z : (state === 'cover' || state === 'home') ? 'menu' : null;
  if (band && band.key === want) return; /* el tema sigue sonando de la portada al menú */
  if (band) { clearInterval(band.timer); const old = band.bus; try { old.gain.setTargetAtTime(0, audio.currentTime, .036); } catch { } setTimeout(() => { try { old.disconnect(); } catch { } }, 220); band = null; }
  if (want == null) return;
  if (typeof SONGS !== 'undefined' && SONGS[want]) { try { band = MUS.play(audio, SONGS[want]); band.key = want; return; } catch (e) { console.warn(e); } }
  if (want === 'menu' || want === 'shop') return;
  const [bpm, root, key, mel, bass, beat, chords] = TUNES[z], scale = SCALES[key], step = 15 / bpm;
  const bus = audio.createGain(), filter = audio.createBiquadFilter(); let n = 0, at = audio.currentTime + .04;
  filter.type = 'lowpass'; filter.frequency.value = 1550; bus.gain.value = .0001; bus.gain.linearRampToValueAtTime(.72, at + .28);
  filter.connect(bus).connect(audio.destination);
  function note(midi, type, level, duration) {
    const o = audio.createOscillator(), env = audio.createGain();
    o.type = type; o.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    env.gain.setValueAtTime(.0001, at); env.gain.linearRampToValueAtTime(level, at + .009); env.gain.exponentialRampToValueAtTime(.0001, at + duration);
    o.connect(env).connect(filter); o.start(at); o.stop(at + duration + .005);
  }
  const pitch = d => root + 12 * fl(d / scale.length) + scale[d % scale.length];
  function schedule() {
    if (at < audio.currentTime) at = audio.currentTime + .015;
    while (at < audio.currentTime + .14) {
      const j = n % mel.length, bar = fl(n / mel.length) % 8, ch = +chords[bar % 4], mark = j.toString(16);
      if (bass.includes(mark)) note(pitch(ch) - 24 + (j === 8 ? 7 : 0), 'triangle', .105, step * 2.9);
      if (beat.includes(mark)) note(81 + (j % 3) * 4, 'square', .012, .056);
      if (mel[j] !== '-') { let d = +mel[j] + [0, 2, 1, 0, 0, 2, 3, 0][bar]; if (bar === 7 && j >= mel.length - 4) d = 0; note(pitch(d), 'square', .034, step * (mel[j + 1] === '-' ? 2.25 : 1.14)); }
      else if (j % 4 === 2 || bar % 2 && j % 4 === 3) note(pitch(ch + 2) - 12, 'triangle', .046, step * 2);
      at += step; n++;
    }
  }
  schedule(); band = { bus, timer: setInterval(schedule, 60), key: want };
}

const unlockAudio = () => { wake(); if (!band) musicSync(); };
window.addEventListener('pointerdown', unlockAudio); window.addEventListener('keydown', unlockAudio);

/* ---- íconos y botones ---- */
const icon = (d, color = 'currentColor') => '<svg viewBox="0 0 24 24"><path fill="' + color + '" d="' + d + '"/></svg>';
const coinI = icon('M7 1h10v2h3v4h2v10h-2v4h-3v2H7v-2H4v-4H2V7h2V3h3z M10 6v12h4V6z', GOLD), cupI = icon('M5 2h14v2h4v7h-2v2h-4l-3 3v3h4v3H6v-3h4v-3l-3-3H3v-2H1V4h4z M5 6H3v4h3z M19 6l-1 4h3V6z', GOLD);
function soundLabel() { $('sound').innerHTML = icon('M2 9h4l6-5v16l-6-5H2z ' + (save.mute ? 'M15 9l2-2 6 8-2 2z M15 15l6-8 2 2-6 8z' : 'M15 8h2v8h-2z M19 5h2v14h-2z')); }
function musicLabel() { const b = $('music'); b.textContent = save.musicOff ? '♩' : '♫'; b.style.textDecoration = save.musicOff ? 'line-through' : 'none'; b.setAttribute('aria-pressed', String(!save.musicOff)); b.title = save.musicOff ? 'Activar música' : 'Silenciar música'; }
function hudTop() { shopCounts(); $('record').innerHTML = cupI + (+save.best || 0); $('cash').innerHTML = coinI + (+save.money || 0); }
// lienzo ampliado para usar dentro del DOM
function bigCanvas(src, scale) { const c = mk(src.width * scale, src.height * scale), x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(src, 0, 0, c.width, c.height); c.style.width = src.width * scale + 'px'; c.style.height = src.height * scale + 'px'; return c; }

/* ---- pantallas ---- */
let resultsUnlockAt=0,apuroResumen=false; // apuroResumen: se adelantó el resumen con una tecla
function lockResults(e){
  if(state==='over' && performance.now()<resultsUnlockAt){
    if(e.cancelable)e.preventDefault();
    e.stopImmediatePropagation();
  }
}
for(const event of ['pointerdown','click','keydown'])document.addEventListener(event,lockResults,true);
function mode(s) {
  if (s !== 'run') {cancelDown();if(cat)cat.queue=0;}
  if (s !== 'run' && swipe) { if (swipe.jump) releaseJump(); swipe = null; }
  if(s==='over'){swipe=null; resultsUnlockAt=performance.now()+1000;apuroResumen=false;}
  if ($('verTag')) $('verTag').hidden = !(s === 'cover' || s === 'home'); // el número de versión, chiquito, solo en la portada y el menú
  $('quitRun').hidden = s !== 'pause';
  if(s !== 'pause' && $('quitDialog').open) $('quitDialog').close();
  state = s; const run = s === 'run';
  $('cover').hidden = s !== 'cover'; $('top').hidden = s === 'cover' || (s === 'over' && overT > 0); $('backCover').hidden = !(s === 'over' && overT <= 0); /* en el game over aparece recién con el resto del menú (ver frame) */
  $('controls').hidden = !run || gmode === 'zen'; /* en el paseo no hay botones */ $('pause').hidden = !run; $('record').hidden = $('cash').hidden = $('sound').hidden = $('music').hidden = $('optsBtn').hidden = run;
  if (s === 'pause') $('record').hidden = $('cash').hidden = true; // en pausa tapaban los corazones y las monedas de la partida
  $('perfilBtn').hidden = s !== 'home' && !(s === 'over' && overT <= 0); if (run) $('aviso').hidden = true;
  $('full').hidden = run || !document.fullscreenEnabled;
  $('main').classList.toggle('results',s === 'over');
  $('main').hidden = run || s === 'cover' || (s === 'over' && overT > 0); $('info').hidden = s === 'home' || s === 'cover'; $('menuRow').hidden = s === 'pause';
  $('play').innerHTML = icon('M5 2v20l16-10z') + (s === 'home' ? 'JUGAR' : s === 'pause' ? 'SEGUIR' : 'OTRA VEZ') + (s !== 'pause' && gmode !== 'tour' ? ' · ' + MODES.find(q => q[0] === gmode)[1].toUpperCase() : '');
  if (s === 'pause' || s === 'over') $('info').textContent = (s === 'pause' ? 'Pausa' : newBest ? '¡Nuevo récord!' : '¡Buen viaje!') + (s === 'over' && keyCount() > beforeKeys ? '\n✦ ¡Secreto nuevo en el pasaporte!' : '') + '\n' + fl(score) + ' puntos  ·  ' + money + (money === 1 ? ' moneda\n' : ' monedas\n') + TH[z].name + ' · ' + (stage + 1) + (stage ? ' ciudades' : ' ciudad') + (local ? '' : '\nGuardado solo por esta sesión');
  if(s==='over')resultPanel();
  if (s === 'home' || s === 'over') $('passportCount').textContent = save.visited.filter(isCity).length + ' / ' + cityIds().length;
  trucosBtn(); hudTop(); musicSync(); if (s === 'home' || s === 'over') dailyLabel();
}
function play() { wake(); if (state === 'pause') { mode('run'); return; } startRun(); mode('run'); sfx('ui'); }
function goCover() { startDemo(pick(save.visited.filter(isCity).concat([pick(cityIds())]))); mode('cover'); }

/* ---- marcas ---- */
function stats(top) {
  $('scores').hidden = false;
  const prev = save.runs[0], date = save.bestDate ? new Date(save.bestDate).toLocaleDateString(localeTag()) : '';
  $('summary').innerHTML = 'Récord <b>' + (+save.best || 0) + '</b> ' + date + (save.previous ? ' · Anterior ' + (+save.previous || 0) : '') + ' · Última partida <b>' + (prev ? prev.points | 0 : '—') + '</b><br>' + (+save.games || 0) + (save.games === 1 ? ' partida guardada' : ' partidas jugadas') + (local ? '' : ' · Solo esta sesión');
  $('bestList').className = top ? 'gold' : ''; $('recent').className = top ? '' : 'gold';
  const rows = top ? save.top : save.runs, list = $('list'); list.replaceChildren();
  if (!rows.length) list.textContent = 'Tu próxima carrera aparecerá acá.';
  rows.forEach((p, j) => {
    const row = document.createElement('div'); row.className = 'entry';
    const stamp = new Date(p.date).toLocaleString(localeTag(), { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
    const an = clamp(p.animal | 0, 0, NAMES[0].length - 1), sk = clamp(p.skin | 0, 0, COATS[an].length - 1), zn = TH[p.zone] ? TH[p.zone].name : '—';
    row.innerHTML = '<span>' + (top ? j + 1 : save.games - j) + '</span><span></span><span><b>' + (p.points | 0) + '</b> pts<small>' + (p.earned | 0) + ' monedas · ' + (p.time | 0) + ' s</small></span>';
    row.children[1].textContent = zn; const sm = document.createElement('small'); sm.textContent = stamp + ' · ' + (sk ? COATS[an][sk][0] : NAMES[0][an]); row.children[1].append(sm);
    list.append(row);
  });
  list.scrollTop = 0;
}

/* ---- tiendita, atendida por Sir Michington ---- */
// poderes: se compra una sola vez el desbloqueo; después aparecen gratis en los mapas
const POWERS = [
  ['pw-hearts', 'Corazones', [20, 100], 'hearts', ['+1 corazón. Empezás con 2.', '+1 corazón. Empezás con 3.'], 1],
  ['pw-life', 'Sandía', [80], 'melon', ['Recupera un corazón.']],
  ['pw-shield', 'Escudo', [100, 450, 1000], 'armor', ['Te protege del próximo golpe.', 'Al romperse te deja 3 segundos invencible.', 'Al romperse, además te da 10 monedas.']],
  ['jump2', 'Doble salto', [140, 600, 1250], 'wings', ['Doble salto: 5 usos por cada zapatilla alada.', 'Doble salto: 10 usos por cada zapatilla alada.', 'Triple salto: 10 usos por cada zapatilla alada.']],
  ['pw-fire', 'Patada de fuego', [200, 850, 1500], 'fire0', ['3 bolas de fuego por cada llama.', '6 bolas de fuego por cada llama.', '10 disparos triples, en tres direcciones.']],
  ['pw-star', 'Invencible', [0, 300, 1000], 'star', ['La estrella te hace invencible 5 segundos.', 'Invencible durante 8 segundos.', 'Invencible durante 12 segundos.']],
  ['pw-coins', 'Gemas', [300, 900], 'ruby', ['El 6% de las monedas son rubíes de 5.', 'El 9% son diamantes de 10. Reemplazan a los rubíes.'], 1],
  ['pw-rain', 'Lluvia de mejoras', [250, 600], 'rain', ['Las mejoras aparecen un 40% antes.', 'Aparecen un 40% antes y hay un 25% de probabilidad de que salgan dos juntas.'], 1],
  ['pw-magnet', 'Imán de monedas', [120, 550, 1200], 'magnet', ['Atrae monedas en un radio de 20 px.', 'Atrae monedas en un radio de 28 px.', 'Atrae monedas en un radio de 36 px.'], 1]
];
const SECT = [['Mejoras', [[6, 'Mejoras']]], ['Mascotas', [[0, 'Amigos'], [5, 'Razas'], [7, 'Compañeros']]], ['Accesorios', [[1, 'Cabeza'], [2, 'Ojos'], [3, 'Cuello'], [4, 'Ropa']]]];
let tab = 6, sect = 0, mich = { k: 'idle', t0: 0, dur: 0 }, confetti = [];
// Una ronda sin repetir trucos. No afecta ni el saldo ni la selección de compra.
const sirActs = [
  ['dance', '¡Swing, sí! ¿Descuento? No.', 'Swing? Yes! Discounts? No.', 'Swing, sim! Desconto? Não.', [349,440,523,587]],
  ['hide', 'Si viene el contador, soy un florero.', 'Tell my accountant I’m a vase.', 'Se o contador vier, sou um vaso.', [440,330,220]],
  ['love', 'Ronroneo gratis. El moño se cobra.', 'Free purrs. Bow ties cost extra.', 'Ronronar é grátis. A gravata não.', [523,659,784]],
  ['toss', '¡Cara, gano yo! Cruz… también.', 'Heads I win. Tails… I win too.', 'Cara, eu ganho! Coroa… também.', [659,988,1319]],
  ['tip', '¡El sombrero no se alquila!', 'My hat is not for rent!', 'Não alugo a cartola!', [392,523]],
  ['confetti', '¡Premio mayor! Te ganaste un miau.', 'Jackpot! You won a meow.', 'Prêmio máximo! Ganhou um miau.', [523,659,784,1047]],
  ['scared', '¡Mi monóculo! ¡Está en cuotas!', 'My monocle! I still owe on it!', 'Meu monóculo! Ainda estou pagando!', [740,554,370]]
];
let sirDeck = [], lastAct = '', lastTap = -1000, shopClosing = 0;
function tapSir(){
  const now = performance.now();
  if ($('store').hidden || shopClosing || now-lastTap < 340) return;
  lastTap = now;
  if (!sirDeck.length) {
    sirDeck = sirActs.slice();
    for (let i=sirDeck.length-1;i>0;i--) {
      const j=fl(rand()*(i+1));
      [sirDeck[i],sirDeck[j]]=[sirDeck[j],sirDeck[i]];
    }
    if (sirDeck.at(-1)[0]===lastAct) sirDeck.unshift(sirDeck.pop());
  }
  const act=sirDeck.pop();
  lastAct=act[0];
  michSay(lastAct,act[LANG==='en'?2:LANG==='pt'?3:1],2);
  act[4].forEach((f,i)=>beep(f,.105,f,.05,'triangle',i*.082));
}
function michSay(k, line, dur = 2.2) {
  mich = { k, t0: performance.now() / 1000, dur };
  if (k === 'confetti') for (let i = 0; i < 46; i++) confetti.push({ x: 10 + rand() * 112, y: -rand() * 20, vx: rand() * 20 - 10, vy: 18 + rand() * 26, c: pick(['#ff5a9a', '#ffe94d', '#59d0ff', '#8dff8a', '#ff9a2a']) });
  const e = $('mSay'); if (!line) return;
  e.textContent = line; e.hidden = false; clearTimeout(michSay.tm); michSay.tm = setTimeout(() => { e.hidden = true; }, dur * 1000 + 1400);
}
// Sir Michington: bombín, monóculo, bigote y traje. Misma cabeza, ojos y tamaño de píxel que las mascotas (se dibuja al doble, como ellas). Caja de 17×19.
function drawSir(k, f, blink) {
  const fur = '#f4ead8', suit = '#3a4a86', suitD = '#2b3766', hatC = '#3a3358', bg = '#6a4a48', q = f % 2;
  const lift = k === 'greet' || k === 'bye' || k === 'tip', scared = k === 'scared', cheer = k === 'cheer' || k === 'confetti' || k === 'dance' || k === 'love', shrug = k === 'shrug', point = k === 'point' || k === 'toss';
  const X = 4, Y = 6 - (cheer ? q : 0), B = Y + 7, paw = (x, y) => R(x, y, 2, 2, fur);
  TL([[12, 17], [15, 16], [15, 12 + q]], dk(fur, .12), 1); // cola
  EB(X, B - 1, 9, 20 - B, suit); R(X + 1, 18, 7, 1, suitD); // traje
  const baja = x => { R(x, B + 1, 2, 4, suitD); paw(x, B + 5); };
  if (cheer) { R(X - 2, B - 2 + q, 2, 4, suit); paw(X - 2, B - 4 + q); R(X + 9, B - 1 - q, 2, 4, suit); paw(X + 9, B - 3 - q); }
  else if (shrug) { R(X - 2, B + 1, 3, 2, suit); paw(X - 4, B - q); R(X + 8, B + 1, 3, 2, suit); paw(X + 11, B - q); }
  else if (point) { baja(X - 1); R(X + 8, B + 1, 2 + q, 2, suit); paw(X + 10 + q, B + 1); }
  else if (lift || scared) { baja(X - 1); R(X + 9, Y, 2, 9, suit); paw(X + 9, Y - 2 - (lift ? q : 0)); }
  else if (k === 'idle' && f === 7) { baja(X - 1); R(X + 9, B - 1, 2, 3, suit); paw(X + 8, B - 3); }
  else { baja(X - 1); baja(X + 8); }
  for (const [x, d] of [[X, 0], [X + 7, 1]]) { R(x, Y - 2, 2, 3, fur); P(x + d, Y - 3, fur); P(x + 1 - d, Y - 1, PINK); } // orejas
  EB(X, Y, 9, 7, fur);
  R(X + 3, B, 3, 1, '#e8455a'); P(X + 4, B, '#a82a40'); R(X + 4, B + 1, 1, 2, '#fff'); P(X + 4, B + 4, GOLD); // moño, camisa y botón
  P(X + 1, Y + 4, PINK); P(X + 8, Y + 4, PINK); // cachetes
  const ojos = cheer ? [X + 2, X + 6] : [X + 3, X + 6];
  if (k === 'love') for (const e of ojos) { P(e - 1, Y + 2, '#e82d63'); P(e + 1, Y + 2, '#e82d63'); R(e - 1, Y + 3, 3, 1, '#e82d63'); P(e, Y + 4, '#e82d63'); }
  else {
    if (scared) for (const e of ojos) { R(e - 1, Y + 1, 2, 3, '#fff'); P(e, Y + 2, INK); }
    else if (cheer) for (const e of ojos) { P(e, Y + 2, INK); P(e - 1, Y + 3, INK); P(e + 1, Y + 3, INK); }
    else if (blink) for (const e of ojos) R(e - (e > X + 4 ? 0 : 1), Y + 3, 2, 1, INK);
    else for (const e of ojos) R(e, Y + 2, 1, 2, INK);
    if (!scared && !cheer) { const o = '#d8962a'; R(X + 6, Y + 1, 2, 1, o); R(X + 6, Y + 4, 2, 1, o); R(X + 5, Y + 2, 1, 2, o); R(X + 8, Y + 2, 1, 2, o); if (!blink) R(X + 7, Y + 2, 1, 2, '#d4f0ff'); P(X + 8, Y + 5, o); } // monóculo
    if (shrug) R(X + 2, Y + 1, 2, 1, INK);
  }
  P(X + 4, Y + 4, PINK); if (scared) R(X + 4, Y + 5, 1, 1, '#5a2a3a'); else { R(X + 2, Y + 5, 2, 1, bg); R(X + 5, Y + 5, 2, 1, bg); } // nariz y bigote
  const hat = (x, y) => { R(x, y, 7, 1, hatC); R(x + 1, y - 1, 5, 1, '#c8405e'); R(x + 1, y - 2, 5, 1, hatC); R(x + 2, y - 3, 3, 1, hatC); P(x + 2, y - 2, '#6a628e'); };
  if (lift) hat(X + 3, Y - 3 - q); else if (scared) { hat(X + 4 + q, Y - 3 - q); P(X - 2, Y + 1 + q, '#8fd6ff'); P(X - 1, Y - 1 + q, '#8fd6ff'); } else hat(X + 1, Y);
}
// Dos objetos del mostrador, dibujados a la misma escala de 12 × 10 píxeles.
const counterGold = {k:'#321933', b:'#864126', c:'#d57620', a:'#ffaf29', g:'#ffda42', h:'#fff497', w:'#fffdec'};
const counterCoins = [
  '...kkkkkk...',
  '..khhhgggk..',
  '.kwhgggaack.',
  '.kcagagacbk.',
  '..kbbbbbbkk.',
  '..kwhgggaack',
  '.kkcagagacbk',
  'kwhkbbbbbbk.',
  'kcagagacbk..',
  '.kkkkkkkk...'
];
const counterBell = [
  '....kkkk....',
  '....khak....',
  '.....kk.....',
  '...kkggkk...',
  '..khhggack..',
  '.khwgggaack.',
  '.kwgggaacck.',
  '.kgggaaacbk.',
  'kwwhhgggaack',
  '.kkkkkkkkkk.'
];
let bellAt = -10;
// Si la tocan 7 veces seguidas, Sir Michington se la lleva abajo del mostrador por 12 segundos.
const BELL_MAX = 7, BELL_OFF = 12;
let bellHits = [], bellHid = -100, bellAsk = -10;
const bellGone = now => now - bellHid < BELL_OFF;
function hideBell(now) {
  bellHits = []; bellHid = now; bellAsk = now;
  michSay('hide', pick([words280('¡Basta! Campanita confiscada.', 'Enough! Bell confiscated.', 'Chega! Sininho confiscado.'), words280('¡Mis oídos! La guardo un ratito.', 'My ears! I’ll put it away for a bit.', 'Meus ouvidos! Vou guardar um pouquinho.')]), 1.6);
  [523, 392, 262].forEach((f, i) => beep(f, .11, f, .05, 'triangle', i * .1));
  clearTimeout(hideBell.tm); hideBell.tm = setTimeout(() => {
    if ($('store').hidden || shopClosing) return;
    michSay('tip', words280('Se la devuelvo. Con cariño, por favor.', 'Here it is again. Gently, please.', 'Aqui está de novo. Com carinho, por favor.'), 1.6); beep(784, .1, 784, .04, 'triangle');
  }, (BELL_OFF - .35) * 1000);
}
function askBell(now) { // tocan el lugar vacío
  if (now - bellAsk < 1.8) return; bellAsk = now;
  michSay('shrug', pick([words280('¿Campanita? ¿Qué campanita?', 'Bell? What bell?', 'Sininho? Que sininho?'), words280('Salió a almorzar.', 'It’s out to lunch.', 'Saiu para almoçar.')]), 1.4); beep(220, .1, 200, .04, 'triangle');
}
function ringBell(){
  const now = performance.now()/1000;
  if ($('store').hidden || shopClosing || now-bellAt < .22) return;
  wake();
  if (bellGone(now)) { askBell(now); return; }
  bellAt = now;
  bellHits = bellHits.filter(q => now - q < 5); bellHits.push(now);
  beep(1319,.65,1319,.074,'sine');
  beep(2660,.28,2660,.026,'sine');
  beep(3920,.11,3920,.012,'sine');
  if (bellHits.length >= BELL_MAX) hideBell(now);
}
function drawCounterProps(tt) {
  const hid = tt-bellHid, down = hid>=0 && hid<BELL_OFF ? rd(11*clamp(min((hid-.25)/.3,(BELL_OFF-hid)/.3),0,1)) : 0;
  const age = tt-bellAt, ringing = age>=0 && age<.56;
  const sway = ringing ? rd(1.6*(1-age/.56)*sin(age*48)) : 0;
  for (let y=0;y<10;y++) for (let x=0;x<12;x++) {
    const coin=counterGold[counterCoins[y][x]], bell=counterGold[counterBell[y][x]];
    if (coin) P(89+x,25+y,coin);
    if (bell && y+down<10) P(119+x+(y<8?sway:0),25+y+down+(y<2 && age>=0 && age<.1?1:0),bell);
  }
  // Destellos alternados, con el pie de la campana fijo al sonar.
  const glint = (x,y) => {R(x-1,y,3,1,'#fff497'); R(x,y-1,1,3,'#fff497'); P(x,y,'#fff');};
  const phase = tt%4;
  if (phase<.18) glint(92,26);
  if (!down && phase>2 && phase<2.18) glint(121,30);
  if (!down && ringing && age<.4) {
    const r=fl(age*10)%2;
    R(118-r,25,2,1,CREAM);P(117-r,24,CREAM);
    R(129+r,24,2,1,CREAM);P(130+r,23,CREAM);
    if (age<.2) glint(125+sway,22);
  }
}
function shopScene(now) {
  const c = $('shopScene'), x = c.getContext('2d'), og = g, tt = now / 1000; g = x;
  try {
    R(0, 0, 132, 46, '#3a2452'); for (let i = 0; i < 132; i += 8) R(i, 0, 4, 36, '#40285a'); R(0, 36, 132, 10, '#5a3a2a'); for (let i = 5; i < 132; i += 12) R(i, 36, 1, 10, '#4a2e22'); R(0, 36, 132, 1, '#7a5238');
    // la mascota a la izquierda, los estantes al medio y Sir Michington con su mostrador a la derecha
    for (const sy of [14, 28]) { R(38, sy, 50, 2, '#8a5a3c'); R(38, sy + 2, 50, 1, '#2a1838'); }
    POWERS.forEach((p, i) => { const ow = plv(p[0]), s = itemSpr(p[0]==='pw-coins' && ow===2 ? 'diamond' : p[3]); g.imageSmoothingEnabled = false; g.drawImage(ow ? s : cache('lock' + p[3], () => tinted(s, '#24143a', .86)), 39 + (i % 5) * 10, i >= 5 ? 18 : 4, 9, 10); });
    EB(2, 38, 32, 7, '#8a3340'); EB(5, 39, 26, 5, '#c8405e');
    const s = petSprite(wearNow(), 'idle', fl(tt * 3) % 4, (tt % 3.2) < .15); g.imageSmoothingEnabled = false; g.drawImage(s, 18 - s.ax * 2, 43 - s.ay * 2, s.width * 2, s.height * 2);
    const el = max(0,tt - mich.t0); if (mich.k !== 'idle' && el > mich.dur) mich = { k: 'idle', t0: tt, dur: 0 };
    const idle = mich.k === 'idle', f = idle ? fl(tt * 2) % 8 : fl(el * 7), blink = idle && f === 5, key = 'sir' + mich.k + (idle ? f : f % 2);
    const sp = cache(key, () => S([17, 2], [19, 4], () => drawSir(mich.k, idle ? f : f % 2, blink)));
    const sf = flipX(sp), kind=mich.k, u=mich.dur ? clamp(el/mich.dur,0,1) : 0;
    const dance=kind==='dance', duck=kind==='hide';
    const dx=dance ? rd(5*sin(el*6.6)) : kind==='scared' && el<.45 ? (f%2?2:-2) : 0;
    const dy=duck ? rd(17*min(1,u*5,(1-u)*5)) : dance ? -rd(4*abs(sin(el*6.6))) : kind==='tip' ? rd(4*sin(u*Math.PI)) : 0;
    g.drawImage(sf,111-sf.width+2*rd(dx/2),43-sf.height*2+2*rd(dy/2),sf.width*2,sf.height*2);
    if (kind==='love') for(let i=0;i<3;i++){
      const v=(el*.85+i/3)%1;
      txt('♥',rd(91+3*sin(6*v)),27-rd(25*v),i%2?'#ff80bd':'#ff4567');
    }
    if (kind==='toss') {
      const v=(el*1.5)%1, frames=coinFrames();
      g.drawImage(frames[fl(v*frames.length*2)%frames.length],91,24-rd(80*v*(1-v)));
    }
    if (dance) for(let i=0;i<2;i++){
      const x=i?126:90,y=6+rd(3*sin(el*7+i*3));
      EB(x,y+4,4,3,GOLD);R(x+3,y,1,5,GOLD);R(x+4,y,2,2,GOLD);
    }
    R(88, 33, 44, 13, '#8a5a3c'); R(88, 33, 44, 2, '#b8854a'); for (let i = 4; i < 44; i += 7) R(88 + i, 36, 1, 10, '#6a4028');
    drawCounterProps(tt);
    confetti = confetti.filter(q => { q.x += q.vx / 30; q.y += q.vy / 30; R(q.x, q.y, 1, 2, q.c); return q.y < 48; });
  } finally { g = og; }
}
function shopLoop(ts) { if ($('store').hidden) return; shopScene(ts); requestAnimationFrame(shopLoop); }
function openShop(fromOver) { if (!$("store").hidden) return; sect=0; tab=6; $('items').scrollTop=0; $('store').querySelector('article').scrollTop=0; $('store').hidden = false; musicSync(); $('shopExit').hidden = !fromOver; store(); michSay('greet', pick(['¡Bienvenido, distinguido michi!', '¡Adelante, adelante! Sir Michington, a sus órdenes.', 'Buenas y elegantes tardes, estimado.']), 1.6); requestAnimationFrame(shopLoop); }
function closeShop() { if(shopClosing) return; pendingWear = null; michSay('bye', '¡Vuelva pronto, estimado felino!', 1); shopClosing = setTimeout(() => { shopClosing=0; $('store').hidden = true; musicSync(); $('mSay').hidden = true; if (state === 'over') $('main').hidden = false; }, 720); }
let achTimer = 0;
let lastUpgradeAt = -Infinity;
function store() {
  clearTimeout(achTimer); achTimer = setTimeout(checkAch, 900); // por si la compra completó un logro
  const animal = save.wear[0]; pendingWear = null; $('buy').hidden = true;
  $('sect').replaceChildren(); $('tabs').replaceChildren(); $('items').replaceChildren();
  SECT.forEach(([n, subs], i) => { const b = document.createElement('button'); b.dataset.symbol=['⚡','🐾','🎀'][i]; b.textContent = n; b.className = i === sect ? 'gold' : ''; b.onclick = () => { sect = i; tab = subs[0][0]; sfx('ui'); store(); }; $('sect').append(b); });
  const subs = SECT[sect][1]; if (!subs.some(q => q[0] === tab)) tab = subs[0][0];
  $('tabs').hidden = subs.length < 2;
  for (const [id, n] of subs) { const b = document.createElement('button'); b.dataset.symbol=['🐱','🎩','🕶️','🧣','👕','🎨','⚡','🦋'][id]; b.textContent = n; b.className = id === tab ? 'gold' : ''; b.onclick = () => { tab = id; sfx('ui'); store(); }; $('tabs').append(b); }
  shopCounts();
  const breed = tab === 5;
  if (tab === 6) {
    const lleno = p => plv(p[0]) >= p[2].length; // los que ya están al máximo van al fondo, sin cambiar el orden del resto
    [...POWERS.filter(p => !lleno(p)), ...POWERS.filter(lleno)].forEach(([id, name, costs, ic, descs, passive], index) => {
      const lv = plv(id), top = lv >= costs.length, cost = costs[lv];
      const part = (tag, cls, text) => {
        const el = document.createElement(tag);
        el.className = cls;
        if (text != null) el.textContent = text;
        return el;
      };
      const card = part('div', 'pow ' + (top ? 'using' : lv ? 'owned' : 'locked'));
      const art = part('div','powArt'), meter = part('span','powMeter');
      meter.setAttribute('role','meter');
      meter.setAttribute('aria-label',tr(name));
      meter.setAttribute('aria-valuemin',0);
      meter.setAttribute('aria-valuemax',costs.length);
      meter.setAttribute('aria-valuenow',lv);
      costs.forEach((_,n)=>meter.append(part('i',n<lv?'filled':'')));
      art.append(bigCanvas(itemSpr(id==='pw-coins' && lv ? 'diamond' : ic),3),meter);
      const tx=part('div','ptx');
      tx.append(part('b','',name));
      if (lv) tx.append(part('small','', 'Ahora: ' + descs[lv-1]));
      if (!top) tx.append(part('small','pst','Nivel '+(lv+1)+' · '+descs[lv]));
      card.append(art,tx);
      if (top) {
        card.append(part('span','powMax','✓ Nivel máximo'));
      } else {
        const enough = save.money >= cost;
        const buy = part('button', 'powBuy'+(enough?' canPay':' short'));
        buy.type='button';
        const label = lv ? 'Mejorar' : 'Comprar';
        buy.setAttribute('aria-label',[tr(label),tr(name),tr('Nivel'),lv+1,cost,tr('monedas')].join(' '));
        const price=part('span','powPrice');
        price.innerHTML=coinI+cost;
        buy.append(part('span','',label),price);
        card.append(buy);
        buy.onclick = () => {
          if (tab!==6 || shopClosing || $('store').hidden || plv(id)!==lv || !buy.isConnected) return;
          wake();
          if (save.money < cost) {
            $('notice').textContent = name + ' · Te faltan ' + (cost-save.money) + ' monedas';
            michSay('shrug','Le faltan ' + (cost-save.money) + ' monedas, estimado.'); beep(185); return;
          }
          const now=performance.now();
          if (now-lastUpgradeAt < 360) return;
          lastUpgradeAt=now+(lv+1>=costs.length?500:0); // al completarlo, el siguiente sube a su lugar: que un toque de más no lo compre
          const list=$('items'), panel=$('store').querySelector('article');
          const oldY=card.getBoundingClientRect().top;
          save.money -= cost; save.plv[id]=lv+1;
          if (!save.owned.includes(id)) save.owned.push(id);
          write(); sfx('buy'); store(); hudTop();
          if (POWERS.every(q=>plv(q[0])>=q[2].length)) michSay('confetti','¡Colección completa! Extraordinario, caballero.',3);
          else if (id==='pw-fire') michSay('scared','¡Cuidado con mis bigotes!',2.6);
          else michSay('cheer',id==='jump2'?'El dinero no compra la felicidad, pero sí el doble salto.':'Una inversión impecable, caballero.',2.4);
          $('notice').textContent = local ? '✓ ' + name + ' · Nivel ' + (lv+1) : 'Activo solo en esta sesión';
          const next=list.children[index];
          const scrollBox=getComputedStyle(list).overflowY==='visible'?panel:list;
          scrollBox.scrollTop+=next.getBoundingClientRect().top-oldY;
          next.querySelector('.powBuy')?.focus({preventScroll:true});
        };
      }
      $('items').append(card);
    });
    $('notice').textContent = 'Elegí el precio para comprar un nivel.';
    return;
  }
  const names = breed ? COATS[animal].map(v => v[0]) : NAMES[tab], costs = breed ? BREED_COST : COSTS[tab];
  names.forEach((name, i) => {
    if (tab === 0 && mascotaCerrada(i)) {
      const b = document.createElement('button'), label = document.createElement('small');
      const pic = bigCanvas(petSprite([i,0,0,0,0,0], 'idle'), 4);
      const ctx = pic.getContext('2d');
      ctx.globalCompositeOperation = 'source-in';
      ctx.fillStyle = '#160e28'; ctx.fillRect(0,0,pic.width,pic.height);
      pic.style.filter = 'drop-shadow(0 0 3px #cca1ff)';
      b.className = 'locked'; label.textContent = i === UNI ? words280('10 días seguidos', '10 days in a row', '10 dias seguidos') : 'Sin descubrir';
      b.append(pic, i === UNI ? tr(name) : '???', label);
      b.onclick = () => {
        pendingWear = null; $('buy').hidden = true;
        for (const item of $('items').children) item.classList.remove('pick');
        $('notice').textContent = i === UNI ? words280('Volvé a jugar 10 días seguidos y es tuyo. Llevás ', 'Come back 10 days in a row and it’s yours. So far: ', 'Volte 10 dias seguidos e ele é seu. Até agora: ') + ((save.dias && save.dias.n) || 0) + '.' : 'Desbloqueá la Mansión del susto para conseguir esta mascota gratis.';
      };
      $('items').append(b); return;
    }

    if (!itemOpen(tab,i)) { const q = document.createElement('button'); q.className = 'locked'; const pic = mystery(11, 12, 1); pic.style.width = '44px'; pic.style.height = '48px'; const sm = document.createElement('small'); sm.textContent = 'Sin descubrir'; q.append(pic, '???', sm); q.onclick = () => { $('notice').textContent = tab === 4 ? 'Este traje aparece cuando visites su país.' : 'Este gorro aparece cuando visites su ciudad.'; michSay('shrug', 'Ese todavía no llegó, estimado.'); }; $('items').append(q); return; }
    const id = breed ? 'skin-' + animal + '-' + i : tab + '-' + i, cost = costs[i], have = !cost || save.owned.includes(id), on = breed ? save.skins[animal] === i : (save.wear[tab] || 0) === i;
    const b = document.createElement('button'), w = save.wear.slice(); /* copia entera: el compañero va en el lugar 7 */
    if (!breed) { w[tab] = i; w[5] = null; }
    const pw = breed ? [animal, 0, 0, 0, 0, i] : tab === 0 ? [i, 0, 0, 0, 0, save.skins[i]] : [w[0], tab === 1 ? i : 0, tab === 2 ? i : 0, tab === 3 ? i : 0, tab === 4 ? i : 0, save.skins[w[0]]];
    b.append(bigCanvas(tab === 7 && i ? buddySpr(i, 0) : petSprite(pw, 'idle', 0), 4), name);
    const label = document.createElement('small'); label.textContent = name === 'Quitar' ? (on ? 'Sin accesorio' : 'Desequipar') : on ? '✓ En uso' : have ? (cost ? 'Comprado · Usar' : 'Gratis · Usar') : '🔒 ' + cost + ' monedas';
    b.append(label); if (tab === 7 && i) { const s = document.createElement('small'); s.className = 'perk'; s.textContent = '✦ ' + budText(i); b.append(s); }
    b.className = on ? 'using' : have ? 'owned' : save.money < cost ? 'locked poor' : 'locked'; // lo que todavía no alcanza se ve en gris
    b.setAttribute('aria-pressed', String(on));
    const equip = buying => { const pos = $('items').scrollTop; if (breed) save.skins[animal] = i; else save.wear = w; write(); sfx('buy'); store(); hudTop(); $('items').scrollTop = pos; $('notice').textContent = (name === 'Quitar' ? '✓ Sin accesorio' : (buying ? '✓ Compra lista · ' : '✓ En uso · ') + name) + (local ? '' : ' · Solo esta sesión'); if (buying) michSay('cheer', pick(['Una inversión impecable, caballero.', '¡Le sienta de maravilla!', 'Exquisito gusto, si me permite.']), 2.2); };
    b.onclick = () => {
      wake(); pendingWear = null; $('buy').hidden = true; for (const item of $('items').children) item.classList.remove('pick');
      if (have) return equip(false);
      b.classList.add('pick'); pendingWear = breed ? [animal, save.wear[1], save.wear[2], save.wear[3], save.wear[4], i] : w;
      if (save.money < cost) { $('notice').textContent = name + ' · Te faltan ' + (cost - save.money) + ' monedas'; michSay('shrug', 'Le faltan ' + (cost - save.money) + ' monedas, estimado.'); beep(185); return; }
      $('notice').textContent = 'Probando ' + name + ' · Todavía no lo compraste'; michSay('point', 'Pruébeselo sin compromiso.'); $('buy').hidden = false; $('buy').textContent = 'Comprar y usar por ' + cost + ' monedas';
      $('buy').onclick = () => { if (save.money < cost || save.owned.includes(id)) return; save.money -= cost; save.owned.push(id); equip(true); };
    };
    b.classList.toggle('canPay', !have && cost <= save.money); $('items').append(b);
  });
  $('notice').textContent = tab === 7 ? words280('Todos juntan las monedas que les quedan cerca. Además, cada uno ayuda a su manera.', 'They all pick up nearby coins. Each one also helps in its own way.', 'Todos juntam as moedas próximas. Além disso, cada um ajuda do seu jeito.') : breed ? NAMES[0][animal] + ' · Elegí tu variante' : 'Verde · En uso    Azul · Disponible    🔒 Por comprar    Gris · Aún no te alcanza';
}

/* ---- pasaporte: ciudades, secretos y souvenirs ---- */
/* La imagen de cada ciudad es una foto del escenario real (fondo, calle, un edificio y su monumento), así nunca queda vieja.
   Se prepara un escenario chico, se dibuja con las mismas funciones de la partida y se deja todo como estaba. */
const photos = {}, photoQueue = [];
function cityPhoto(i, big) { // big: para la ficha, más ancha y alta como para que entre todo el monumento
  const lm = LM[i] && LM[i][0], old = [z, T, W, H, GY, CX, L_sky, L_far, L_mid, L_near, L_ground, clouds, sky, hills, terr, plats, lots, camY, camE, dist, cityX0, roofMode, boss, finalCamera, save.graphics, g, portalX, lejosDa], keys = new Set(SC.keys());
  try {
    W = big ? 300 : 220; H = big ? clamp((lm ? lm.h : 0) + 32, 130, 190) : 125; GY = H - 19; CX = 60; z = i; T = TH[i]; const p = T.pal; roofMode = false; boss = finalCamera = null; hills = []; terr = []; plats = []; lots = []; camY = camE = cityX0 = lejosDa = 0; dist = 460; portalX = 1e9; save.graphics = 'high';
    sky = { name: '', tint: null, rain: 0, snow: 0 }; clouds = [[30, 14], [128, 26], [186, 9]].slice(0, T.clouds ?? 3).map(([x, y], k) => ({ x, y, k, v: 0 }));
    L_sky = buildSky(T); L_far = draw(W + 80, 170, (w, h) => { if (T.far) T.far(w, h, p[3], p[4], p[5]); });
    L_mid = T.mid ? buildStrip({ c: p[4], c2: mix(p[4], p[2], .35), ...T.mid }, i * 13 + 3, T.mid.h || 96) : null; L_near = T.near ? buildStrip({ c: p[5], c2: mix(p[5], p[6], .4), ...T.near }, i * 17 + 5, T.near.h || 64) : null; L_ground = buildGround(T);
    const pic = draw(W, H, () => {
      drawBack(); drawGround(dist - CX, 0); const e = building(T.bld[0], T, RNG(i * 131 + 7)).cv; g.drawImage(e, min(-6, 46 - e.width), GY - e.height);
      if (lm) { const c = draw(lm.w, lm.h, () => lm.d(lm.w, lm.h, v => lm.h - v, T.pal)); g.drawImage(c, big ? max(52, fl((W - lm.w) / 2) + 12) : W - lm.w - 8, GY - lm.h); }
    });
    if (!big) photos[i] = pic; return pic;
  } finally {
    [z, T, W, H, GY, CX, L_sky, L_far, L_mid, L_near, L_ground, clouds, sky, hills, terr, plats, lots, camY, camE, dist, cityX0, roofMode, boss, finalCamera, save.graphics, g, portalX, lejosDa] = old;
    for (const k of SC.keys()) if (!keys.has(k)) SC.delete(k); // no guarda en memoria los fondos de ciudades que no se están jugando
  }
}
// de a una por vez, para que el pasaporte abra al instante
function photoStep() {
  const q = photoQueue.shift(); if (!q) return; const [i, c] = q;
  try { c.getContext('2d').drawImage(photos[i] || cityPhoto(i), 0, 0); } catch (e) { console.warn('foto', i, e); }
  if (photoQueue.length) setTimeout(photoStep, 0);
}
function cityThumb(i, seen) {
  const c = draw(220, 125, () => { if (photos[i]) g.drawImage(photos[i], 0, 0); else GRAD(0, 0, 220, 125, TH[i].sky, 8); }); c.className = 'foto'; c.style.width = '100%'; c.style.height = 'auto';
  if (!seen) c.style.filter = 'grayscale(1) brightness(.6) opacity(.6)';
  if (!photos[i]) { photoQueue.push([i, c]); if (photoQueue.length === 1) setTimeout(photoStep, 0); }
  return c;
}
function bookTabs(cur) {
  $('cityTools')?.remove();
  const nav = $('bookTabs'); nav.replaceChildren();
  [['Ciudades', bookCities], ['Jefes', bookBosses], ['Souvenirs', bookSouv], ['Tarjetas', bookCards, 6], ['Logros', bookAch, 4], ['Trivia', startTrivia, 5]].forEach(([n, f, k], j) => { const i = k ?? j; const b = document.createElement('button');  b.textContent = n; b.className = i === cur ? 'gold' : ''; b.onclick = () => { sfx('ui'); f(); }; nav.append(b); });
  $('stamps').replaceChildren(); $('stamps').scrollTop = 0; $('stamps').className = ['cities', 'souv', 'souv', '', 'ach', '', 'cards'][cur];
}
// lo que todavía no se descubrió aparece como ???, sin pistas
const mystery = (w, h, sc) => bigCanvas(draw(w, h, () => { R(0, 0, w, h, '#3b2a5e'); txt('?', w / 2, fl(h / 2) - fl(2.5 * sc), '#8a74a8', sc, .5); }), 1);
function bookCities({query='',region=''}={}) {
  $('passportBook').hidden = false; bookTabs(0);
  const ids=cityIds(),seenCity=i=>save.visited.includes(i),box=$('stamps');
  $('bookName').textContent = 'Mi pasaporte · ' + ids.filter(seenCity).length + ' de ' + ids.length;
  const groups=[
    [words280('América','Americas','América'),[3,5,8,13,14,15,16,19,23,31,39,40,41]],
    [words280('Europa','Europe','Europa'),[1,4,6,7,12,17,18,20,22,32,36,37,43,44,45,47]],
    [words280('Asia','Asia','Ásia'),[0,11,21,33,34,42,46]],
    [words280('África','Africa','África'),[2,10]],
    [words280('Oceanía','Oceania','Oceania'),[9,35,38]]
  ];
  const known=new Set(groups.flatMap(g=>g[1])),extra=ids.filter(i=>!known.has(i));
  if(extra.length)groups.push([words280('Otros','Other','Outros'),extra]);
  const tools=atlasEl('section'),search=atlasEl('input'),filter=atlasEl('select');
  tools.id='cityTools'; search.id='cityQuery'; filter.id='cityRegion';
  search.type='search';search.autocomplete='off';search.value=query;
  search.placeholder=words280('Ciudad o país','City or country','Cidade ou país');
  search.setAttribute('aria-label',search.placeholder);
  filter.setAttribute('aria-label',words280('Continente','Continent','Continente'));
  filter.add(new Option(words280('Todos','All','Todos'),''));
  tools.append(search,filter);box.before(tools);
  atlasSummary();
  const summary=box.firstElementChild,sorter=new Intl.Collator(LANG,{sensitivity:'base'});
  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f.]/g,'').replace(/\s+/g,'');
  const rows=groups.map(([name,list],j)=>{
    const countLabel=list.filter(seenCity).length+'/'+list.length, label=name+' · '+countLabel;
    filter.add(new Option(label,String(j)));
    const title=atlasEl('h3','','atlasRegion');
    title.append(atlasEl('span',name),atlasEl('b',countLabel));
    box.append(title);
    list.sort((a,b)=>sorter.compare(tr(TH[a].country),tr(TH[b].country))||sorter.compare(tr(TH[a].name),tr(TH[b].name)));
    const cards=list.map(i=>{
      const seen = save.visited.includes(i), card = document.createElement('div'); if (seen) card.className = 'seen';
      const nm = document.createElement('span'); nm.textContent = seen ? (save.routes.includes(i)?'★ ':'✓ ') + TH[i].name : '???'; const sm = document.createElement('small'); sm.textContent = seen ? TH[i].country : 'Sin descubrir';
      let pic; if (seen) pic = cityThumb(i, true); else { pic = mystery(88, 50, 4); pic.style.width = '100%'; pic.style.height = 'auto'; }
      card.append(pic, nm, sm); if(seen) wireCity(card,i);
      box.append(card);
      const {name,country}=TH[i];
      const keys=seen?[name,country,tr(name),tr(country),...(country==='EE. UU.'?['Estados Unidos','USA','United States']:[])].map(norm):[];
      return {card,keys};
    });
    return {title,cards};
  });
  { // los mundos secretos, al final de la lista
    const label=words280('Mundos secretos','Secret worlds','Mundos secretos'),n=keyCount()+'/'+SECRETS.length,title=atlasEl('h3','','atlasRegion');
    filter.add(new Option(label+' · '+n,SECRETAS)); title.append(atlasEl('span',label),atlasEl('b',n)); box.append(title);
    rows.push({title,id:SECRETAS,cards:SECRETS.map(i=>{const card=secretCard(i);box.append(card);return{card,keys:available(i)?[TH[i].name,tr(TH[i].name)].map(norm):[]}})});
  }
  filter.value=region;
  const empty=atlasEl('section',words280('Sin coincidencias entre tus ciudades visitadas.','No matching visited cities.','Nenhuma cidade visitada encontrada.'),'atlasEmpty');
  empty.setAttribute('role','status'); box.append(empty);
  function apply(){
    const q=norm(search.value);
    summary.hidden=!!(q||filter.value);
    let total=0;
    rows.forEach(({title,cards,id=''},j)=>{
      const active=!filter.value||filter.value===(id||String(j));
      let count=0;
      for(const {card,keys} of cards){
        card.hidden=!active||!!q&&!keys.some(k=>k.includes(q));
        if(!card.hidden)count++;
      }
      title.hidden=!count;total+=count;
    });
    empty.hidden=total>0;box.scrollTop=0;
  }
  search.oninput=filter.onchange=apply;apply();
}
function bookBosses() { collectionGrid(true); }
// tarjeta de un mundo secreto en la lista de ciudades: cerrada muestra su meta y cuánto falta; abierta lleva a su ficha, como cualquier ciudad
const SECRETAS = 'secretas'; // valor del filtro de Ciudades que deja solo los mundos secretos
function secretCard(i) {
  const j = SECRETS.indexOf(i), [hint, target, get] = MYSTERY[j], abierto = available(i), visto = save.visited.includes(i), card = document.createElement('div'); card.className = 'secreta' + (abierto ? ' seen' : '');
  const pic = abierto ? cityThumb(i, true) : mystery(88, 50, 4); pic.style.width = '100%'; pic.style.height = 'auto';
  card.append(pic, atlasEl('span', abierto ? (save.routes.includes(i) ? '★ ' : visto ? '✓ ' : '✦ ') + TH[i].name : 'Secreto ' + (j + 1)));
  if (!abierto) { const bar = document.createElement('i'); bar.style.setProperty('--p', min(100, get() / target * 100) + '%'); card.append(atlasEl('small', hint + ' · ' + min(get(), target) + '/' + target), bar); }
  if (i === NAVIDAD && !ganado(i)) card.append(atlasEl('small', abierto ? words280('🎄 Hasta el 6/1. Con 25 souvenirs, para siempre', '🎄 Until Jan 6. With 25 souvenirs, forever', '🎄 Até 6/1. Com 25 souvenirs, para sempre') : words280('🎄 También del 15/12 al 6/1', '🎄 Also Dec 15 to Jan 6', '🎄 Também de 15/12 a 6/1')));
  if (abierto) wireCity(card, i); return card;
}
/* ---- desafíos del día: tres tareas que cambian cada día, con premio en monedas y racha ---- */
const today = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
// [id, texto (N = meta), metas posibles, premio, 'sum' = se cuenta desde que empezó el día | 'max' = mejor marca del día, de dónde sale el número]
const enPartida = () => !demo && ['run', 'pause', 'pick'].includes(state);
const DTASK = [
  ['coins', 'Juntá N monedas', [120, 200], 50, 'sum', () => (save.st && save.st.coins) || 0],
  ['kos', 'Derrotá a N enemigos', [20, 35], 50, 'sum', () => save.hits || 0],
  ['portals', 'Cruzá N portales', [4, 6], 50, 'sum', () => save.portals || 0],
  ['boss', 'Vencé a N jefe', [1], 60, 'sum', () => save.bossWins || 0],
  ['pows', 'Agarrá N mejoras', [5, 8], 40, 'sum', () => (save.st && save.st.pows) || 0],
  ['clean', 'Cruzá N ciudades seguidas sin golpes', [2], 60, 'max', () => cleanRun],
  ['score', 'Hacé N puntos en una Vuelta al mundo', [1500, 2500], 60, 'max', () => state === 'run' && gmode === 'tour' ? fl(score) : 0],
  ['endless', 'Aguantá N segundos en Sin fin', [90, 150], 50, 'max', () => state === 'run' && gmode === 'endless' ? fl(elapsed) : 0],
  /* agregar siempre al final: el desafío guardado se busca por su lugar en la lista */
  ['fruit', 'Comé N sandías', [2, 4], 40, 'sum', () => save.fruit || 0],
  ['cards', 'Elegí N tarjetas', [3, 5], 50, 'sum', () => (save.st && save.st.cartas) || 0],
  ['souvs', 'Encontrá N souvenirs', [2, 3], 50, 'sum', () => (save.st && save.st.souvs) || 0],
  ['quiz', 'Acertá N preguntas de trivia', [3, 5], 40, 'sum', () => (save.st && save.st.trivia) || 0],
  ['combo', 'Encadená N golpes seguidos', [4, 6], 60, 'max', () => enPartida() || state === 'over' ? comboTop : 0],
  ['near', 'Esquivá N peligros por un pelo', [5, 10], 50, 'sum', () => (save.st && save.st.uff) || 0],
  ['purse', 'Juntá N monedas en una sola partida', [60, 90], 50, 'max', () => enPartida() ? money : 0],
  ['zen', 'Paseá N segundos en modo zen', [90, 150], 30, 'sum', () => fl(save.zenT || 0)]
];
function dailyRoll() { // las tareas salen de la fecha: son las mismas durante todo el día
  const d = today(); if (save.daily && save.daily.day === d && save.daily.tasks.every(q => DTASK[q.i])) return save.daily;
  const prev = save.daily, yest = today(new Date(Date.now() - 864e5)), streak = prev && prev.all && prev.day === yest ? prev.streak || 0 : 0; /* la racha sigue solo si ayer se cumplieron las tres */
  const r = RNG(+d.replace(/-/g, '') * 7 + 3), ids = DTASK.map((q, i) => i); for (let j = ids.length - 1; j > 0; j--) { const k = r.i(0, j);[ids[j], ids[k]] = [ids[k], ids[j]]; }
  if (!save.owned.includes('pw-life') && !save.plv['pw-life']) ids.splice(ids.findIndex(i => DTASK[i][0] === 'fruit'), 1); /* sin la mejora comprada casi no hay sandías */
  save.daily = { day: d, streak, all: false, tasks: ids.slice(0, 3).map(i => { const q = DTASK[i]; return { i, goal: q[2][r.i(0, q[2].length - 1)], base: q[4] === 'sum' ? q[5]() : 0, best: 0, done: false }; }) };
  write(); return save.daily;
}
const dailyProg = tk => { const q = DTASK[tk.i]; if (q[4] === 'sum') return q[5]() - tk.base; tk.best = max(tk.best || 0, q[5]()); return tk.best; };
const dailyBonus = D => 60 + min(100, ((D.streak || 0) + (D.all ? 0 : 1)) * 10);
function dailyLabel() { const D = dailyRoll(), b = $('dailyCount'); if (b) b.textContent = D.tasks.filter(q => q.done).length + '/3'; }
function dailyCheck() {
  const D = dailyRoll(); let msg = null, hechos = 0;
  for (const tk of D.tasks) if (!tk.done && dailyProg(tk) >= tk.goal) { tk.done = true; hechos++; const prize = DTASK[tk.i][3]; save.money += prize; save.earned = (save.earned || 0) + prize; msg = 'Desafío cumplido · +' + prize; }
  if (!D.all && D.tasks.every(q => q.done)) { const bonus = dailyBonus(D); D.all = true; D.streak = (D.streak || 0) + 1; save.money += bonus; save.earned = (save.earned || 0) + bonus; msg = 'Los 3 desafíos · Racha de ' + D.streak + ' · +' + bonus; }
  if (!msg) return; tope('racha', D.streak || 0); save.st.retos = (save.st.retos || 0) + hechos;
  if (!$('store').hidden) store();
  write(); hudTop(); sfx('souv'); dailyLabel(); if (state === 'run' || state === 'pause') say('✦ ' + msg.toUpperCase() + ' ✦', 3.4); if (!$('daily').hidden) openDaily();
}
function openDaily() {
  const D = dailyRoll(), box = $('dailyList'); box.replaceChildren(); $('daily').hidden = false; $('dailyName').textContent = 'Desafíos de hoy · ' + D.tasks.filter(q => q.done).length + ' / 3';
  for (const tk of D.tasks) {
    const q = DTASK[tk.i], cur = min(tk.goal, dailyProg(tk)), card = document.createElement('div'); if (tk.done) card.className = 'seen';
    const nm = document.createElement('span'); nm.textContent = q[1].replace('N', tk.goal); const pr = document.createElement('small'); pr.className = 'prog'; pr.textContent = tk.done ? '✓ Cumplido · +' + q[3] + ' monedas' : cur + ' / ' + tk.goal + ' · Premio: ' + q[3] + ' monedas';
    const bar = document.createElement('i'); bar.style.setProperty('--p', (tk.done ? 100 : cur / tk.goal * 100) + '%'); card.append(bigCanvas(cupSpr(tk.done), 3), nm, pr, bar); box.append(card);
  }
  $('dailyNote').textContent = D.all ? '¡Listo por hoy! Racha: ' + D.streak + (D.streak === 1 ? ' día' : ' días') + '. Mañana hay tres nuevos.' : 'Cumplí los tres y sumás ' + dailyBonus(D) + ' monedas más. Racha: ' + (D.streak || 0) + (D.streak === 1 ? ' día.' : ' días.');
}
/* ---- pasar el progreso a otro dispositivo con un código ---- */
const saveCode = () => 'MICHI1.' + btoa(unescape(encodeURIComponent(JSON.stringify({ ...save, runs: (save.runs || []).slice(0, 10) }))));
function loadCode(str) {
  try {
    const m = /MICHI1\.([A-Za-z0-9+/=]+)/.exec(String(str).replace(/\s+/g, '')); if (!m) return false;
    const o = JSON.parse(decodeURIComponent(escape(atob(m[1])))); if (typeof o.money !== 'number' || !Array.isArray(o.visited) || !Array.isArray(o.owned) || !Array.isArray(o.wear)) return false;
    save = normalizeSave(o); if (mascotaCerrada(save.wear[0])) save.wear[0] = 0; write(); return true;
  } catch { return false; }
}
/* ---- logros: metas con premio en monedas ---- */
// [id, nombre, descripción, meta, cuánto lleva, premio]
const ACH = [
  ...atlasAwards(),
  ['portal', 'Primer portal', 'Cruzá tu primer portal.', 1, () => save.portals || 0, 30],
  ['trota', 'Trotamundos', 'Conocé 15 ciudades.', 15, () => save.visited.filter(isCity).length, 100],
  ['mundo', 'Vuelta al mundo', 'Conocé todas las ciudades.', cityIds().length, () => save.visited.filter(isCity).length, 500],
  ['souv', 'Coleccionista', 'Juntá 20 souvenirs.', 20, () => save.souv.length, 150],
  ['jefes', 'Cazajefes', 'Vencé a 5 jefes distintos.', 5, () => (save.bosses || []).length, 150],
  ['limpio', 'Intocable', 'Cruzá 3 ciudades seguidas sin recibir un golpe.', 3, () => save.clean || 0, 120],
  ['rico', 'Bolsillos llenos', 'Juntá 150 monedas en una sola partida.', 150, () => max(save.rich || 0, state === 'run' ? money : 0), 100],
  ['pata', 'Pata dura', 'Derrotá a 100 enemigos a patadas o pisotones.', 100, () => save.hits || 0, 100],
  ['puntos', 'Maratonista', 'Hacé 5000 puntos en una Vuelta al mundo.', 5000, () => fl(max(save.best || 0, state === 'run' && gmode === 'tour' ? score : 0)), 150],
  ['moda', 'A la moda', 'Comprá 10 accesorios o trajes.', 10, () => save.owned.filter(id => /^[1-4]-/.test(id)).length, 100],
  ['secretos', 'Explorador secreto', 'Abrí 3 mundos secretos.', 3, () => keyCount(), 200],
  ['zen', 'Alma zen', 'Paseá 5 minutos en modo zen.', 300, () => fl(save.zenT || 0), 50],
  ['mano', 'Buena mano', 'Probá 10 tarjetas distintas.', 10, () => Object.keys(save.cards || {}).length, 100],
  ['mazo', 'Mazo completo', 'Probá todas las tarjetas.', 25, () => Object.keys(save.cards || {}).length, 300],
  ['souv50', 'Valija llena', 'Juntá 40 souvenirs.', 40, () => save.souv.length, 300],
  ['jefes20', 'Terror de los jefes', 'Vencé a 20 jefes distintos.', 20, () => (save.bosses || []).length, 300],
  ['jefeLimpio', 'Pelea perfecta', 'Vencé a un jefe sin recibir un golpe.', 1, () => (save.st && save.st.jefeLimpio) || 0, 120],
  ['combo', 'Imparable', 'Encadená 12 golpes seguidos.', 12, () => (save.st && save.st.combo) || 0, 120],
  ['uff', 'Por un pelo', 'Esquivá 50 peligros por un pelo.', 50, () => (save.st && save.st.uff) || 0, 100],
  ['pata500', 'Pata de acero', 'Derrotá a 500 enemigos.', 500, () => save.hits || 0, 250],
  ['sandia', 'Fanático de la sandía', 'Comé 50 sandías.', 50, () => save.fruit || 0, 100],
  ['techos', 'Gato de techo', 'Subí 15 veces a los caminos de arriba.', 15, () => (save.st && save.st.techos) || 0, 100],
  ['sinfin', 'Aguante', 'Aguantá 3 minutos en Sin fin.', 180, () => tope('sinfin', state === 'run' && gmode === 'endless' ? fl(elapsed) : 0), 120],
  ['sabio', 'Michi sabio', 'Acertá 50 preguntas de trivia.', 50, () => (save.st && save.st.trivia) || 0, 120],
  ['racha', 'Racha de 3 días', 'Completá los tres desafíos 3 días seguidos.', 3, () => max((save.st && save.st.racha) || 0, (save.daily && save.daily.streak) || 0), 150],
  ['retos', 'Cumplidor', 'Completá 25 desafíos del día.', 25, () => (save.st && save.st.retos) || 0, 200]
];
function checkAch() {
  dailyCheck();
  if (!save.ach) save.ach = []; let got = null, n = 0;
  for (const a of ACH) if (!save.ach.includes(a[0]) && a[4]() >= a[3]) { save.ach.push(a[0]); save.money += a[5]; save.earned = (save.earned || 0) + a[5]; got = a; n++; }
  if (!got) return;
  write(); hudTop(); sfx('souv');
  const msg = n > 1 ? n + ' logros nuevos' : 'Logro: ' + tr(got[1]) + ' · +' + got[5];
  if (state === 'run' || state === 'pause') say('✦ ' + msg.toUpperCase() + ' ✦', 3.4);
  else if (!$('store').hidden) { store(); michSay('confetti', n > 1 ? '¡' + msg + '!' : '¡' + msg + ' monedas!', 3.2); }
}
const cupSpr = done => cache('cup' + done, () => S(13, 14, () => { const c = done ? GOLD : '#7a6a9a', c2 = done ? '#fff3b0' : '#9a8ab8', c3 = done ? '#c98a1a' : '#4a3a6a'; R(3, 0, 7, 6, c); R(4, 6, 5, 1, c); R(4, 1, 2, 4, c2); R(8, 1, 1, 5, c3); R(1, 1, 2, 1, c3); R(1, 2, 1, 2, c3); R(1, 4, 2, 1, c3); R(10, 1, 2, 1, c3); R(11, 2, 1, 2, c3); R(10, 4, 2, 1, c3); R(5, 7, 3, 3, c3); R(3, 10, 7, 2, c); R(2, 12, 9, 2, c3); }));
function bookAch() {
  checkAch(); bookTabs(4); const have = save.ach || []; $('bookName').textContent = 'Logros · ' + have.length + ' / ' + ACH.length;
  for (const [id, name, desc, goal, get, prize] of ACH) {
    const done = have.includes(id), card = document.createElement('div'); if (done) card.className = 'seen';
    const cv = bigCanvas(cupSpr(done), 3), nm = document.createElement('span'); nm.textContent = name;
    const ds = document.createElement('small'); ds.textContent = desc;
    const pr = document.createElement('small'); pr.className = 'prog'; pr.textContent = done ? '✓ Logrado · +' + prize + ' monedas' : min(get(), goal) + ' / ' + goal + ' · Premio: ' + prize + ' monedas';
    const bar = document.createElement('i'); bar.style.setProperty('--p', (done ? 100 : clamp(get() / goal, 0, 1) * 100) + '%');
    card.append(cv, nm, ds, pr, bar); $('stamps').append(card);
  }
}
function bookSouv() { collectionGrid(false); }

/* ---- controles ---- */
let swipe = null;
/* ---- idioma de la interfaz: cada texto que aparece en la página se traduce al vuelo ---- */
function trNode(n) {
  if ((n.nodeType === 3 ? n.parentElement : n)?.closest?.('[translate="no"]')) return; // nombres de los perfiles
  if (n.nodeType === 3) { if (n.__out === n.nodeValue && n.__lang === LANG) return; if (n.__out !== n.nodeValue) n.__es = n.nodeValue; const out = tr(n.__es); n.__out = out; n.__lang = LANG; if (out !== n.nodeValue) n.nodeValue = out; }
  else if (n.nodeType === 1 && n.tagName !== 'SCRIPT' && n.tagName !== 'STYLE') { trAttr(n); for (const c of n.childNodes) trNode(c); }
}
// las etiquetas para lectores de pantalla y las que aparecen al pasar el mouse también se traducen
function trAttr(n) {
  for (const a of ['title', 'aria-label']) {
    const v = n.getAttribute(a); if (!v) continue;
    const o = n.__attr ??= {}, q = o[a]; if (q && q.out === v && q.lang === LANG) continue;
    const es = q && q.out === v ? q.es : v, out = tr(es); o[a] = { es, out, lang: LANG }; if (out !== v) n.setAttribute(a, out);
  }
}
// Sin idioma elegido: el del dispositivo (el primero de su lista que el juego tenga) y, si no hay ninguno, inglés. Quien ya jugaba sin haberlo elegido sigue en español.
function idiomaDe(s) {
  if (s.lang) return s.lang; if (s.games || s.earned || s.money || s.visited.length || s.pend) return 'es';
  for (const l of navigator.languages?.length ? navigator.languages : [navigator.language]) { const c = String(l || '').toLowerCase().split(/[-_]/)[0]; if (['es', 'en', 'pt'].includes(c)) return c; }
  return 'en';
}
function banderas() { for (const b of $('coverLang').children) { const si = b.dataset.l === LANG; b.classList.toggle('si', si); b.setAttribute('aria-pressed', si); } }
function applyLang(l) { setLang(l); save.lang = LANG; document.documentElement.lang = LANG; trNode(document.body); pintaPerfil(); banderas(); }
function optLabels() { graphicsLabels(); $('optSound').textContent = save.mute ? '🔇 Sonido: no' : '🔊 Sonido: sí'; $('optMusic').textContent = save.musicOff ? '♪ Música: no' : '♪ Música: sí'; for (const b of $('optLang').children) b.className = b.dataset.l === LANG ? 'gold' : ''; }

/* ---- modos de juego ---- */
const MODES = [
  ['tour', 'Vuelta al mundo', 'El viaje de siempre: ciudad tras ciudad, con un jefe cada dos.', () => 'Récord ' + save.best],
  ['ciudad', 'Elegir ciudad', 'Empezá el viaje en la ciudad que quieras, de las que ya conocés.', () => words280('Ya conocés ', 'You know ', 'Você já conhece ') + save.visited.filter(available).length],
  ['endless', 'Sin fin', 'Elegí una ciudad y corré sin parar. Cada 40 segundos va más rápido.', () => 'Récord ' + (save.bestEndless || 0)],
  ['zen', 'Zen', 'Un paseo lento por las ciudades que ya conocés. Sin monedas, sin puntos y nadie te toca.', () => 'Para dejarlo corriendo'],
  ['rush', 'Boss rush', 'Los jefes que ya venciste, uno detrás de otro y cada vez más duros.', () => 'Récord ' + (save.bestRush || 0)]
];
function startMode(m, city, force) { gmode = m; forceCity = !!force; modeCity = chosen = city ?? -1; $('modes').hidden = true; wake(); startRun(); mode('run'); sfx('ui'); }
function openModes() {
  const box = $('modeList'); box.replaceChildren(); box.className = ''; $('modesName').textContent = 'Modos de juego'; $('modes').hidden = false;
  for (const [id, name, desc, rec] of MODES) {
    const b = document.createElement('button'); b.className = 'mcard' + (id === gmode ? ' gold' : ''); const ic = bigCanvas(iconoModo(id), 2); ic.setAttribute('aria-hidden', 'true'); const n = document.createElement('b'); n.textContent = name; const d = document.createElement('small'); d.textContent = desc; const r = document.createElement('small'); r.className = 'rec'; r.textContent = rec();
    b.append(ic, n, d, r);
    if (id === 'rush' && !rushOpen()) { // se abre venciendo jefes en la Vuelta al mundo
      const have = save.bosses.length; n.textContent = '🔒 ' + name; b.className = 'mcard'; b.style.filter = 'grayscale(.8)'; b.setAttribute('aria-disabled', 'true');
      d.textContent = words280('Vencé a ' + RUSH_NEED + ' jefes distintos en la Vuelta al mundo para abrirlo.', 'Beat ' + RUSH_NEED + ' different bosses in the World tour to unlock it.', 'Vença ' + RUSH_NEED + ' chefes diferentes na Volta ao mundo para liberar.');
      r.textContent = words280('Vas ' + have + ' de ' + RUSH_NEED, have + ' of ' + RUSH_NEED, have + ' de ' + RUSH_NEED); b.onclick = () => { beep(185); }; box.append(b); continue;
    }
    b.onclick = () => { sfx('ui'); if (id === 'ciudad') pickCity('tour', name); else if (id === 'endless' || id === 'zen') pickCity(id, name); else startMode(id); }; box.append(b);
  }
}
// elegir ciudad para sin fin, zen o empezar ahí la vuelta al mundo (lo mismo que «Visitar» del pasaporte): solo las que ya se visitaron
function pickCity(m, name, all) {
  const box = $('modeList'); box.replaceChildren(); box.className = 'pick'; $('modesName').textContent = m === 'tour' && !all ? name : name + ' · elegí la ciudad';
  const ids = TH.map((q, i) => i).filter(i => all || (save.visited.includes(i) && available(i))); if (all) $('modes').hidden = false;
  if (all) { const n = i => tr(TH[i].name); ids.sort((a, b) => n(a).localeCompare(n(b), save.lang || 'es')); } // en el truco están las 50: por orden alfabético, en el idioma puesto
  if (!ids.length) { const p = document.createElement('small'); p.style.gridColumn = '1/-1'; p.style.color = '#eddffc'; p.textContent = 'Todavía no visitaste ninguna ciudad. Jugá una Vuelta al mundo primero.'; box.append(p); return; }
  const doble = i => m === 'zen' && !all && save.routes.includes(i) && !!TH[i].roofs; // con el sello de la ruta, en Zen también se puede pasear por el camino alternativo
  for (const i of ids) { const b = document.createElement('button'); b.append(cityThumb(i, true), (doble(i) ? '★ ' : '') + TH[i].name); b.onclick = () => { if (m === 'zen' && !all) { sfx('ui'); pickCamino(i, name); } else { zenVia = ''; startMode(m, i, all); } }; box.append(b); }
}

/* ---- trucos para probar: solo en un dispositivo con la clave (esDueno). Se abren escribiendo MIAU, o con 10 toques seguidos sobre las monedas o el cartel de pausa ---- */
let cheatBuf = '';
function cheatRun(f) { $('cheats').hidden = true; if (state !== 'pause' && state !== 'run') startRun(); mode('run'); f(); }
let todoT = 0; // desbloquear todo se confirma con un segundo toque
function desbloqueaTodo() {
  const todas = TH.map((q, i) => i), suma = (k, ids) => { save[k] = [...new Set((save[k] || []).concat(ids))]; };
  suma('visited', todas); suma('souv', todas); suma('bosses', todas); suma('bossSeen', todas); suma('legacySecrets', SECRETS); suma('routes', Object.keys(ROOF_CITIES).map(Number));
  for (const i of todas) save.visits[i] = save.visits[i] || 1;
  for (const q of POWERS) save.plv[q[0]] = q[2].length;
  suma('owned', POWERS.map(q => q[0]).concat([0, 1, 2, 3, 4, 7].flatMap(q => COSTS[q].map((c, i) => q + '-' + i)), COATS.flatMap((q, a) => q.map((c, i) => 'skin-' + a + '-' + i))));
  if (!save.cards) save.cards = {}; for (const c of MAZO.CARDS) save.cards[c.id] = save.cards[c.id] || 1;
  save.dias = { d: '', n: 0, ...save.dias, top: max(10, (save.dias && save.dias.top) || 0) }; // el unicornio
  suma('ach', ACH.map(a => a[0])); write(); hudTop(); if (state === 'home' || state === 'over') $('passportCount').textContent = save.visited.filter(isCity).length + ' / ' + cityIds().length;
}
const CHEATS = [
  [() => save.invicto ? words280('✓ Invencible siempre: prendido', '✓ Always invincible: on', '✓ Invencível sempre: ligado') : words280('Invencible siempre: apagado', 'Always invincible: off', 'Invencível sempre: desligado'), () => { save.invicto = !save.invicto; write(); return save.invicto ? words280('Nada te lastima hasta que lo apagues acá.', 'Nothing hurts you until you turn it off here.', 'Nada machuca você até desligar aqui.') : words280('Listo: ya te pueden lastimar.', 'Done: you can get hurt again.', 'Pronto: você pode se machucar de novo.'); }, () => save.invicto],
  [() => words280('Desbloquear todo', 'Unlock everything', 'Desbloquear tudo'), () => {
    if (!todoT || performance.now() - todoT > 8000) { todoT = performance.now(); return words280('Abre todo en este perfil y no se puede deshacer. Tocá otra vez para confirmar.', 'It opens everything in this profile and cannot be undone. Press again to confirm.', 'Abre tudo neste perfil e não dá para desfazer. Toque de novo para confirmar.'); }
    todoT = 0; desbloqueaTodo(); return words280('Listo: ciudades, secretos, tienda, mejoras, álbum, tarjetas y logros abiertos.', 'Done: cities, secrets, shop, upgrades, album, cards and achievements are open.', 'Pronto: cidades, segredos, loja, melhorias, álbum, cartas e conquistas abertos.');
  }],
  ['+500 monedas', () => { save.money += 500; save.earned = (save.earned || 0) + 500; write(); hudTop(); return 'Tenés ' + save.money + ' monedas.'; }],
  ['Elegir la ciudad donde empezar (cualquiera)', () => { $('cheats').hidden = true; pickCity('tour', 'Truco', true); }],
  ['Saltar esta ciudad', () => cheatRun(() => { if (!boss) warpCity(); })],
  ['Ir directo al jefe', () => cheatRun(() => { if (boss) return; if (!bossCity() || bossStage === stage) { stage += stage % 2; warpCity(); } portalX = min(portalX, dist + 2 * W + 260); if (hills.length) { const x = dist + 40; objs = objs.filter(o => o.x < x); lots = lots.filter(l => l.x + l.w < x + 30); plats = plats.filter(q => q.x1 < x + 30); terr = terr.filter(q => q.x1 < x + 30); cutHills(x); genX = x; genHold = false; } })],
  ['Vencer al jefe que está en pantalla', () => cheatRun(() => { if (boss && !boss.dead) { boss.hp = 1; boss.safe = 0; bossHit(true); } })],
  ['Corazones llenos y 15 segundos invencible', () => cheatRun(() => { life = maxLife(); bless = 15; })],
  ['Dar todas las mejoras en esta partida', () => cheatRun(() => { for (const k of ['wings', 'fire', 'armor', 'star']) collect({ t: 'item', k, x: dist, h: cat.y + 10 }); })],
  ['Subir un nivel todas las mejoras', () => { if (!save.plv) save.plv = {}; for (const q of POWERS) { const lv = plv(q[0]); if (lv < q[2].length) { save.plv[q[0]] = lv + 1; if (!save.owned.includes(q[0])) save.owned.push(q[0]); } } write(); return 'Mejoras: ' + POWERS.map(q => q[1] + ' ' + plv(q[0])).join(' · '); }]
];
function openCheats() {
  if (!esDueno) return;
  if (state === 'run') mode('pause'); $('cheatList').replaceChildren();
  for (const s of document.querySelectorAll('.sheet')) if (s.id !== 'cheats' && s.id !== 'cards') s.hidden = true;
  clearTimeout(shopClosing); shopClosing = 0; pendingWear = null; $('mSay').hidden = true; musicSync(); // por si estaba abierta la tienda
  todoT = 0; if (!save.trucos) { save.trucos = true; write(); } trucosBtn(); // desde la primera vez queda el botón a la vista
  for (const [name, f, on] of CHEATS) { const b = document.createElement('button'), pinta = () => { b.textContent = typeof name === 'function' ? name() : name; if (on) { b.className = on() ? 'gold' : ''; b.setAttribute('aria-pressed', String(!!on())); } }; pinta(); b.onclick = () => { sfx('ui'); const msg = f(); pinta(); if (msg) $('cheatNote').textContent = msg; }; $('cheatList').append(b); }
  $('cheats').hidden = false;
}
function trucosBtn() { $('trucosBtn').hidden = !esDueno || !save.trucos || state === 'cover'; }
function multiTap(el, f = openCheats) { let n = 0, t0 = 0; el.addEventListener('click', () => { const now = performance.now(); if (now - t0 > 2000) n = 0; t0 = now; if (++n >= 10) { n = 0; f(); } }); }
function bindUI() {
  paintMenuIcons();
  $('full').innerHTML = icon('M2 2h8v3H5v5H2z M14 2h8v8h-3V5h-5z M2 14h3v5h5v3H2z M19 14h3v8h-8v-3h5z');
  $('full').onclick = () => { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => { }); } catch { } };
  $('music').onclick = () => { wake(); save.musicOff = !save.musicOff; musicLabel(); write(); musicSync(); };
  $('sound').onclick = () => { wake(); save.mute = !save.mute; soundLabel(); write(); beep(680); };
  $('enter').onclick = () => { wake(); sfx('ui'); mode('home'); };
  $('backCover').onclick = () => { sfx('ui'); goCover(); mode('home'); }; // directo al menú: la portada solo se ve al abrir o recargar el juego
  $('bookBtn').onclick = () => { wake(); sfx('ui'); bookCities(); };
  $('dailyBtn').onclick = () => { wake(); sfx('ui'); dailyCheck(); openDaily(); }; $('closeDaily').onclick = () => { $('daily').hidden = true; };
  $('codeBtn').onclick = () => { $('options').hidden = true; $('codeSheet').hidden = false; $('codeBox').value = saveCode(); $('codeNote').textContent = 'Copiá este código y pegalo en el otro dispositivo, en este mismo lugar.'; };
  $('closeCode').onclick = () => { $('codeSheet').hidden = true; };
  $('codeCopy').onclick = () => { const box = $('codeBox'); box.value = saveCode(); box.focus(); box.select(); const ok = () => { $('codeNote').textContent = '✓ Código copiado.'; }, no = () => { let done = false; try { done = document.execCommand('copy'); } catch { } $('codeNote').textContent = done ? '✓ Código copiado.' : 'No pude copiarlo solo: mantené apretado el texto y elegí Copiar.'; }; try { navigator.clipboard.writeText(box.value).then(ok, no); } catch { no(); } };
  $('codeLoad').onclick = () => { if (loadCode($('codeBox').value)) { applyLang(idiomaDe(save)); soundLabel(); musicLabel(); hudTop(); dailyLabel(); $('codeNote').textContent = '✓ Progreso cargado: ' + save.money + ' monedas y ' + save.visited.length + ' lugares visitados.'; if (state !== 'home') mode('home'); } else $('codeNote').textContent = 'Ese código no sirve. Tiene que empezar con MICHI1. y estar completo.'; };
  $('record').onclick = () => { if (state === 'home' || state === 'pause' || state === 'over') $('marks').click(); };
  $('achBtn').onclick = () => { wake(); sfx('ui'); $('passportBook').hidden = false; bookAch(); };
  $('closeBook').onclick = () => { $('passportBook').hidden = true; if(state==='over'){rewardUpdate=0;refreshPrize()} if (state === 'cover') mode('cover'); };
  $('optsBtn').onclick = () => { optLabels(); $('options').hidden = false; }; $('closeOpts').onclick = () => { $('options').hidden = true; };
  $('optSound').onclick = () => { $('sound').click(); optLabels(); }; $('optMusic').onclick = () => { $('music').click(); optLabels(); };
  for (const b of $('optLang').children) b.onclick = () => { applyLang(b.dataset.l); write(); optLabels(); sfx('ui'); };
  new MutationObserver(ms => { if (LANG === 'es') return; for (const m of ms) { if (m.type === 'characterData') trNode(m.target); else if (m.type === 'attributes') trAttr(m.target); else for (const n of m.addedNodes) trNode(n); } }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['title', 'aria-label'] });
  for (const b of $('optLang').children) { // las mismas banderas, chiquitas, en la portada
    const c = b.cloneNode(true); c.removeAttribute('class'); c.setAttribute('aria-label', b.textContent.trim()); c.lastChild.nodeValue = b.dataset.l.toUpperCase(); $('coverLang').append(c);
    c.onclick = () => { applyLang(c.dataset.l); write(); sfx('ui'); $('enter').focus({ preventScroll: true }); /* así Enter y espacio vuelven a empezar el juego */ };
  }
  applyLang(idiomaDe(save));
  $('modesBtn').onclick = openModes; $('closeModes').onclick = () => { $('modes').hidden = true; };
  $('trucosBtn').onclick = () => { wake(); sfx('ui'); openCheats(); }; $('closeCheats').onclick = () => { $('cheats').hidden = true; }; multiTap($('cash')); multiTap($('info'));
  $('quitRun').onclick = () => {
    if(state !== 'pause' || $('quitDialog').open) return;
    if (gmode === 'zen') { terminaPartida(); return; } // en el paseo no hay nada que perder: sin preguntar
    $('quitText').textContent = 'Conservás las monedas y los descubrimientos. El puntaje no se registra.';
    $('quitDialog').showModal();
  };
  $('quitCancel').onclick = () => $('quitDialog').close();
  $('quitYes').onclick = () => {
    if(state !== 'pause' || !$('quitDialog').open) return;
    $('quitDialog').close(); terminaPartida();
  };
  function terminaPartida() {
    if(gmode !== 'zen'){
      save.money += money; save.earned += money; save.rich = max(save.rich, money);
    }
    borraPend();cleanRun=0;checkAch();write();
    score = money = overT = introT = 0;
    swipe = null; inL = inR = tL = tR = 0;
    chosen = modeCity = -1; forceCity = false; gmode = 'tour';
    startDemo(z);mode('home');sfx('ui');
  };
  $('play').onclick = play; $('pause').onclick = () => { if (state === 'run') mode('pause'); };
  $('marks').onclick = $('bestList').onclick = () => stats(true); $('recent').onclick = () => stats(false);
  $('closeScores').onclick = () => $('scores').hidden = true;
  $('wipe').onclick = () => { $('options').hidden = true; $('verify').hidden = false; $('cancel').focus(); }; /* el reinicio vive en Opciones */ $('cancel').onclick = () => $('verify').hidden = true;
  $('clearAll').onclick = () => { if ($('verify').hidden) return; save = Object.assign(fresh(), { lang: save.lang, mute: save.mute, musicOff: save.musicOff, graphics: save.graphics, rumble: save.rumble, zenStay: save.zenStay, noGuia: save.noGuia, trucos: save.trucos }); borraPend(); cleanRun = 0; write(); /* se borra el progreso, no los ajustes */ soundLabel(); musicLabel(); $('scores').hidden = $('verify').hidden = true; score = money = 0; goCover(); mode('home'); };
  $('tapSir').onclick = tapSir;
  $('tapBell').onclick = ringBell;
  $('shop').onclick = () => openShop(state==='over'); $('closeShop').onclick = closeShop; $('shopOut').onclick = closeShop;
  function resultTrivia(){
    if(state!=='over'||overT>0)return;
    clearTimeout(shopClosing);shopClosing=0;pendingWear=null;
    $('mSay').hidden=true;$('store').hidden=true;$('main').hidden=false;
    wake();musicSync();sfx('ui');$('passportBook').hidden=false;startTrivia();
  }
  $('shopTrivia').onclick=$('resultTrivia').onclick=resultTrivia;
  $('shopAgain').onclick = () => { clearTimeout(shopClosing); shopClosing=0; $('store').hidden = true; $('mSay').hidden = true; pendingWear = null; play(); };
  $('kick').onpointerdown = e => { e.preventDefault(); doKick(); };
  $('up').onpointerdown = e => { e.preventDefault(); $('up').setPointerCapture(e.pointerId); doJump(); }; $('up').onpointerup = $('up').onlostpointercapture = () => releaseJump();
  const downButton = $('down');
  downButton.onpointerdown = e => {
    e.preventDefault();
    try { downButton.setPointerCapture(e.pointerId); } catch {}
    doSlide(e.pointerId);
  };
  downButton.onpointerup = downButton.onpointercancel = downButton.onlostpointercapture = e => releaseDown(e.pointerId);
  function touchJump(v) {
    v.done = true;
    v.jump = doJump();
    if (v.jump) {if(cat.queue>0)cat.queueTouch=true;else cat.minRise=.07}
  }
  C.onpointerdown = e => {
    if (state === 'over' && overT > .05) { overT = .05; return; }
    if (state !== 'run' || swipe) return;
    try { C.setPointerCapture(e.pointerId); } catch {}
    const v = swipe = {id:e.pointerId, y:e.clientY, x:e.clientX};
    // Da tiempo a distinguir el gesto de una pulsación sostenida.
    setTimeout(() => { if (swipe === v && !v.done && !v.moving && state === 'run') touchJump(v); }, 105);
  };
  C.onpointermove = e => {
    if (!swipe || swipe.id !== e.pointerId || swipe.done) return;
    const dy = e.clientY - swipe.y, dx = e.clientX - swipe.x;
    swipe.moving = max(abs(dx),abs(dy)) >= 6;
    if (abs(dy) >= 12 && abs(dy) >= abs(dx)) {
      if (dy < 0) touchJump(swipe);
      else { swipe.done = true; doSlide(e.pointerId); }
    } else if (abs(dx) >= 16 && abs(dx) > abs(dy)) {
      swipe.done = true; if (dx > 0) doKick();
    }
  };
  C.onpointerup = e => {
    if (!swipe || swipe.id !== e.pointerId) return;
    C.onpointermove(e);
    if (!swipe.done) touchJump(swipe);
    C.onpointercancel(e);
  };
  C.onpointercancel = C.onlostpointercapture = e => {
    if (!swipe || swipe.id !== e.pointerId) return;
    releaseDown(e.pointerId);
    if (swipe.jump && (cat.manualJump || cat.queue>0)) releaseJump();
    swipe = null;
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (state === 'run') mode('pause'); guardaPend(); if (audio) audio.suspend().catch(() => { }); } // oculto no suena nada, tampoco en el menú
    else if (audio) { audio.resume().catch(() => { }); musicSync(); }
  });
  addEventListener('pagehide', guardaPend);
  onkeydown = e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return; // los atajos del navegador no son del juego
    if ($('quitDialog').open || (e.target === $('quitRun') && ['Enter',' '].includes(e.key))) return;
    if (e.target && (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return; /* escribiendo el código de progreso */
    if (!$('dias').hidden) { if (e.key === 'Escape') $('closeDias').click(); return; }
    if (!$('perfiles').hidden) { if (e.key === 'Escape') $('closePerfiles').click(); return; }
    if (!$('daily').hidden || !$('codeSheet').hidden) { if (e.key === 'Escape') { $('daily').hidden = $('codeSheet').hidden = true; } return; }
    if (e.repeat) return; const k = e.key;
    cheatBuf = (cheatBuf + k.toLowerCase()).slice(-4); if (cheatBuf === 'miau') { cheatBuf = ''; openCheats(); return; }
    if (!$('cheats').hidden) { if (k === 'Escape') $('closeCheats').click(); return; }
    if (!$('modes').hidden) { if (k === 'Escape') $('closeModes').click(); return; }
    if (!$('options').hidden) { if (k === 'Escape') $('closeOpts').click(); return; }
    if (!$('verify').hidden) { if (k === 'Escape') $('cancel').click(); return; }
    if (!$('scores').hidden) { if (k === 'Escape') $('closeScores').click(); return; }
    if (!$('store').hidden) { if (k === 'Escape') $('closeShop').click(); return; }
    if (!$('passportBook').hidden) { if (k === 'Escape') $('closeBook').click(); return; }
    if (guiaOn && state === 'run' && k.length === 1 && k.toLowerCase() !== 'p') { e.preventDefault(); cierraGuia(); return; } // «apretá una tecla»: vale cualquier letra, número o espacio; la P sigue siendo pausa
    if (state === 'cover') { if (e.target?.closest?.('#coverLang')) return; if (k === ' ' || k === 'Enter') { e.preventDefault(); $('enter').click(); } return; }
    if (k === ' ' && state !== 'run' && e.target?.closest?.('button')) return; // en los menús, espacio aprieta el botón enfocado
    const kl = k.toLowerCase();
    if (k === 'ArrowLeft' || kl === 'a') { e.preventDefault(); inL = 1; return; }
    if (k === 'ArrowRight' || kl === 'd') { e.preventDefault(); inR = 1; if (!boss) doKick(); return; } // con jefe, la derecha mueve; la patada queda en X, K, Z o J
    if (kl === 'k' || kl === 'x' || kl === 'z' || kl === 'j') { e.preventDefault(); doKick(); return; }
    if ([' ', 'ArrowUp', 'ArrowDown'].includes(k)) e.preventDefault();
    if (k === ' ' || k === 'ArrowUp' || k.toLowerCase() === 'w') {
      if (state === 'run') doJump();
      else if (state === 'over' && overT > 0) { overT = min(overT, .05); apuroResumen = true; } // igual que al tocar: adelanta el resumen; al aparecer, espera un segundo antes de aceptar otra tecla (ver frame)
      else play();
    }
    if (k === 'ArrowDown' || kl === 's') doSlide(kl);
    // Enter y la tecla Pausa también pausan y siguen; si en la pausa hay un botón enfocado, Enter aprieta ese botón
    if (k === 'Pause' || (k === 'Enter' && (state === 'run' || (state === 'pause' && !e.target?.closest?.('button'))))) { e.preventDefault(); if (state === 'run') mode('pause'); else if (state === 'pause') play(); return; }
    if (k === 'Escape' || k.toLowerCase() === 'p') { if (state === 'run') mode('pause'); else if (state === 'pause') play(); }
  };
  onkeyup = e => { const kl = e.key.toLowerCase(); releaseDown(kl); if (e.key === ' ' || e.key === 'ArrowUp' || kl === 'w') releaseJump(); if (e.key === 'ArrowLeft' || kl === 'a') inL = 0; if (e.key === 'ArrowRight' || kl === 'd') inR = 0; };
  addEventListener('blur', () => { cancelDown(); inL = inR = tL = tR = 0; });
  for (const [id, set] of [['left', v => { tL = v; }], ['right', v => { tR = v; }]]) { const el = $(id); el.onpointerdown = e => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch { } set(1); }; el.onpointerup = el.onpointercancel = el.onlostpointercapture = () => set(0); }
  addEventListener('resize', resize);
}

/* ---- bucle principal ---- */
let lastT = 0;
let bossUi = false;
function frame(now) {
  if (!!boss !== bossUi) { bossUi = !!boss; $('controls').classList.toggle('boss', bossUi); $('left').hidden = $('right').hidden = !bossUi; $('kick').textContent = bossUi ? 'Patada' : '→ Patada'; $('down').textContent = bossUi ? '↓' : '↓ Deslizar'; $('up').textContent = bossUi ? '↑ Saltar' : '↑ Saltar'; if (!bossUi) inL = inR = tL = tR = 0; }
  const dt = min(.1, (now - lastT) / 1000 || 0); lastT = now;
  samplePerformance(dt);
  if(state==='run'&&hitStop>0){hitStop-=dt;requestAnimationFrame(frame);return}
  if (state !== 'pause') t += dt;
  if (state === 'over' && overT > 0) { overT -= dt; if (overT <= 0) { overT = 0; if (apuroResumen) { apuroResumen = false; resultsUnlockAt = performance.now() + 1000; } $('main').hidden = $('backCover').hidden = $('top').hidden = $('perfilBtn').hidden = false; } }
  if(state==='over' && !overT && $('passportBook').hidden)refreshPrize();
  if (state === 'run' || ((state === 'cover' || state === 'home') && demo)) { const steps = max(1, ce(dt * 120)); for (let i = 0; i < steps && (state === 'run' || demo); i++) tick(dt / steps); }
  render(dt);
  requestAnimationFrame(frame);
}
function boot() {
  resize(); bindUI(); setupGraphics(); soundLabel(); musicLabel(); iniciaPerfiles(); goCover(); cobraPend();
  if (!document.fullscreenEnabled) $('full').hidden = true;
  requestAnimationFrame(frame);
}

// Sprites del menú en una grilla de 18 px, independientes de la fuente del sistema.
function paintMenuIcons(){
  const colors={x:'#1e1035',w:'#fffce8',c:'#ffd9a5',y:'#ffdc48',o:'#ff9326',b:'#a8492d',r:'#ff405c',p:'#ff9b98',d:'#b72152',a:'#79faff',s:'#21bfea',i:'#3165d8',n:'#243585',v:'#b491ff',u:'#754bdd',h:'#51309c',g:'#65ffa7'};
  const art={
    shop:[
      '..................',
      '...xxxxxxxxxxxx...',
      '..xppwwppppwwppx..',
      '..xrrwwrrrrwwrrx..',
      '.xprrwwrrrrwwrrpx.',
      '.xrrwwwrrrrwwwrrx.',
      'xrrrwwwrrrrwwwrrrx',
      'xddrcccddddcccrddx',
      '.xxxbxxbxxbxxbxxx.',
      '..xwccccccccccox..',
      '..xwxxxxxoxxxxox..',
      '..xwxaaixoxnixox..',
      '..xwxasixoxnyxox..',
      '..xwxxxxxoxnnxox..',
      '..xyyyyyyoxnnxox..',
      '.xoooooooooooooox.',
      '..xxxxxxxxxxxxxx..',
      '..................'],
    modesBtn:[
      '..................',
      '..................',
      '...xxxx....xxxx...',
      '..xuuuhxxxxhuuux..',
      '..xwwwwwwwwwwwwx..',
      '.xwvvvvvvvvvvvvvx.',
      '.xwvxxvvvvvvggvvx.',
      '.xwvxxvvvvvvggvvx.',
      'xwxxxxxxvvrrvvyyvx',
      'xvxxxxxxvvrrvvyyvx',
      'xvvvxxvhuuvvssvvux',
      'xuvvxxuuuuuussuuhx',
      'xhuuuxxxxxxxxuuuhx',
      'xhuux........xuuhx',
      '.xxx..........xxx.',
      '..................',
      '..................',
      '..................'],
    bookBtn:[
      '...xxxxxxxxxxxx...',
      '..xaaaaaaaaaaasx..',
      '..xsiiiiiiiiiisx..',
      '..xsinnyyyynnisx..',
      '..xsinyoyyoynisx..',
      '..xsiyoynnyoyisx..',
      '..xsiynynnyynisx..',
      '..xsiyyyyyyyyisx..',
      '..xsiynynnyynisx..',
      '..xsiyoynnyoyisx..',
      '..xsinyoyyoynisx..',
      '..xsinnyyyynnisx..',
      '..xsiiiiiiiiiisx..',
      '..xsiiyyyyyyiisx..',
      '..xnnnnnnnnnnnnx..',
      '..xawwwwwwwwwwcx..',
      '...xiiiiiiiiiix...',
      '....xxxxxxxxxx....'],
    dailyBtn:[
      '..................',
      '...xxxxxxxxxxxx...',
      '...xwwyyyyyyyyx...',
      '.xxxwyyyyyyyyoxxx.',
      'xyyxyyyyrryyyoxyyx',
      'xoxxwyyyrryyyoxxox',
      'xyxxwyrrrrrryoxxyx',
      '.xyxoyyrrrryyoxyx.',
      '..xyxoyryyryoxyx..',
      '...xxxoyyyyoxxx...',
      '......xoooox......',
      '.......xyox.......',
      '.......xyox.......',
      '.....xoyyyyox.....',
      '....xxxxxxxxxx....',
      '....xubyyyybhx....',
      '....xhhhhhhhhx....',
      '....xxxxxxxxxx....']
  };
  for(const [id,rows] of Object.entries(art)){
    const sprite=document.createElement('canvas');
    sprite.width=sprite.height=18;
    sprite.setAttribute('aria-hidden','true');
    const ctx=sprite.getContext('2d');
    rows.forEach((row,y)=>[...row].forEach((pixel,x)=>{
      if(colors[pixel]){ctx.fillStyle=colors[pixel];ctx.fillRect(x,y,1,1);}
    }));
    $(id).prepend(sprite);
  }
}
