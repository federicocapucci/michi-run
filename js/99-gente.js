'use strict';
/* ============ La gente de la calle no es siempre la misma ============
   Cada obstáculo con forma de persona sale en 4 versiones: la de siempre y tres con otra piel, otro pelo y, si la ropa no es lo que lo hace reconocible,
   otra ropa. Es la misma ficha (misma altura, misma zona de golpe, mismo movimiento): solo cambian los colores.
   Los que son una estatua, un mimo o van con máscara o armadura no están en la lista de tonos (su piel no es de SKINS) y quedan igual. */
{
  const PIEL = [...SKINS], VAR = 4;
  const TONOS = [null, ['#c98a5c', '#2b2440'], ['#6f4530', '#3a2420'], ['#ffd9b8', '#a8502a'], ['#8f5a3c', '#2b2440'], ['#e2a877', '#4a3228'], ['#f6c9a0', '#e0a848']];
  const NATURAL = ['#2b2440', '#4a3228', '#8a5a3c', '#6a3a28', '#a8502a', '#a8702a', '#ffe08a', '#c8a060', '#e8903a', INK]; // canas y pelos de fantasía se respetan
  const q = (top, dress, bot, o = {}) => ({ ...(top && { top }), ...(dress && { dress }), ...(bot && { bot }), ...o });
  const ROPA = { // solo donde el color de la ropa no es lo que identifica al personaje
    oficinista: [q('#5a3a4a', 0, '#3a2838'), q('#3a5a52', 0, '#2a3c40'), q('#7a6a5a', 0, '#4a4048')],
    patinador: [q('#ff8a3a', 0, '#5a4ae0'), q('#7ad05a', 0, '#e8455a'), q('#ff7ac0', 0, '#2b8aa8')],
    skater: [q('#3fae6a', 0, '#2b3a5a'), q('#e8a03a', 0, '#4a3a3a'), q('#3f8ae0', 0, '#5a4a52')],
    kpop: [q('#5ad0e8', 0, '#2b2440'), q('#ffd23a', 0, '#ffffff'), q('#9a6ae8', 0, '#ffffff')],
    surfista: [q('#e8655a', 0, '#e8655a'), q('#5a4ab0', 0, '#5a4ab0'), q('#e8a83a', 0, '#e8a83a')],
    estudiante: [q('#2b6a8a', 0, '#5a4a52'), q('#c8503a', 0, '#2b3a5a'), q('#3f8a5a', 0, '#4a3a6a')],
    hippie: [q('#5ac0b0', 0, '#a85a3a', { top2: '#ffd23a' }), q('#e85a8a', 0, '#5a8a4a', { top2: '#ffe08a' }), q('#8a6ae0', 0, '#c89a4a', { top2: '#7dffc0' })],
    vaquero: [q('#3f7ab8', 0, '#5a4a3a', { top2: '#2a5588' }), q('#4a8a4a', 0, '#3a4a7a', { top2: '#2f6030' }), q('#e0a03a', 0, '#4a3a4a', { top2: '#a8702a' })],
    ukelele: [q('#3fa8c8', 0, 0, { top2: '#fff4d8' }), q('#5ab84a', 0, 0, { top2: '#ffd23a' }), q('#ff8a3a', 0, 0, { top2: '#5a4ae0' })],
    punk: [q(0, 0, '#5a4ae0', { hair: '#ff5ac8' }), q(0, 0, '#3a7a5a', { hair: '#ffb02a' }), q(0, 0, '#8a3a8a', { hair: '#5affff' })],
    cosplay: [q('#5affc8', '#e0508a', 0, { hair: '#ffd23a' }), q('#ffd23a', '#3f8ae0', 0, { hair: '#ff7ac0' }), q('#ff8a3a', '#3fae6a', 0, { hair: '#b88aff' })],
    pintora: [q('#3a6a8a', '#3a6a8a'), q('#5a7a3a', '#5a7a3a'), q('#c8703a', '#c8703a')],
    bailaora: [q('#5a3ab0', '#5a3ab0'), q('#2b8a7a', '#2b8a7a'), q('#f0a02a', '#f0a02a')],
    rumbera: [q('#ff8a3a', '#3fc0b0', 0, { dress2: '#fff4d8' }), q('#ffd23a', '#e0508a', 0, { dress2: '#ffe94d' }), q('#5a4ae0', '#ff8a5a', 0, { dress2: '#5affff' })],
    bollywood: [q('#ffd23a', '#3f7ae0', 0, { dress2: '#ffd23a' }), q('#ff7ab0', '#3fae7a', 0, { dress2: '#ffe08a' }), q('#ff8a3a', '#8a4ad0', 0, { dress2: '#ffd23a' })],
    hanbok: [q('#ffd86a', '#5a7ae0', 0, { dress2: '#fff4d8' }), q('#ff8fb8', '#6ac07a', 0, { dress2: '#fff4d8' }), q('#fff4e8', '#c85a8a', 0, { dress2: '#ffe08a' })],
    cholita: [q('#e0a02a', '#5a4ab0', 0, { dress2: '#ff8fb8' }), q('#c8405e', '#3f9a6a', 0, { dress2: '#ffe08a' }), q('#7a4ab0', '#e88a3a', 0, { dress2: '#fff4d8' })],
    babushka: [q('#5a7ab0', '#3a4a7a', 0, { dress2: '#ffe08a' }), q('#6a9a5a', '#4a6a3a', 0, { dress2: '#ffb0c0' }), q('#d08a3a', '#7a4a2a', 0, { dress2: '#fff4d8' })],
    bailarina: [q('#e8455a', '#ff8a3a', 0, { dress2: '#ffe08a' }), q('#5a4ae0', '#ff7ac0', 0, { dress2: '#5affff' }), q('#ffd23a', '#2ba8c8', 0, { dress2: '#fff4d8' })],
    sambista: [q('#ff7ac0', '#5a4ae0'), q('#5affc8', '#e8455a'), q('#ff8a3a', '#2ba8c8')],
    cuartetero: [q('#5ad0c0', 0, 0, { top2: '#5a4ae0' }), q('#ff8ac0', 0, 0, { top2: '#ffe94d' }), q('#8ad05a', 0, 0, { top2: '#e8655a' })],
    fadista: [q('#6a2440', '#6a2440'), q('#24485a', '#24485a'), q('#4a3a6a', '#4a3a6a')],
    tanguero: [], paparazzi: [q('#5a4a3a', 0, '#3a3a4a'), q('#3a5a4a', 0, '#4a3a3a'), q('#6a4a6a', 0, '#2b3a4a')], detective: [q('#5a6078', 0, '#40465a'), q('#6a5a78', 0, '#4a4058'), q('#5a7060', 0, '#40503f')]
  };
  const ACTRIZ = [null, { h: '#4a2a2c', i: '#8a5648', H: '#33202a', s: '#a86a48', r: '#3f6ae0', l: '#8ab0ff', d: '#2a3f9a', b: '#ffe08a' }, { h: '#c8502a', i: '#f09050', H: '#8a3020', s: '#ffdcc0', r: '#2f9a6a', l: '#7ae0a8', d: '#1f6a50', b: '#fff0d8' }, { h: '#2e2440', i: '#5a4a80', H: '#1f1830', s: '#e2a877', r: '#8a4ad0', l: '#c89aff', d: '#5a2a90', b: '#8af0e0' }];

  const TINTA = { // lo que esas fichas pintan a mano encima del molde: [de, a] para cada versión
    hanbok: [{ '#ff8fb8': '#5a7ae0', '#5ad0c0': '#ffd86a', '#ffe94d': '#fff4d8' }, { '#ff8fb8': '#6ac07a', '#5ad0c0': '#ff8fb8' }, { '#ff8fb8': '#c85a8a', '#5ad0c0': '#fff4e8' }],
    bollywood: [{ '#ff5a9a': '#3f7ae0', '#ff9ac0': '#8ab8ff' }, { '#ff5a9a': '#3fae7a', '#ff9ac0': '#8ae0b0' }, { '#ff5a9a': '#8a4ad0', '#ff9ac0': '#c89aff' }],
    punk: [{ '#7dff6a': '#ff5ac8', '#4ad04a': '#c83a9a' }, { '#7dff6a': '#ffb02a', '#4ad04a': '#d8801a' }, { '#7dff6a': '#5affff', '#4ad04a': '#2ab8d0' }]
  };
  const conTinta = (m, fn) => { if (!m) return fn(); const r = R, p = PG, l = L, c = q => m[q] || q; R = (x, y, w, h, q) => r(x, y, w, h, c(q)); PG = (a, q) => p(a, c(q)); L = (a, b, x, y, q, n) => l(a, b, x, y, c(q), n); try { return fn(); } finally { R = r; PG = p; L = l; } };
  let toca = null, personas = 0; // toca: los colores que se están pidiendo
  const persona0 = mkPerson; mkPerson = function (o) {
    personas++; if (!toca) return persona0(o); const s = o.skin || PIEL[0], tono = toca.tono; if (!PIEL.includes(s)) return persona0(o);
    const h = o.hair || '#4a3228', r = { ...o }; for (const k of ['skin', 'top', 'bot', 'hair']) if ((o[k] || (k === 'skin' ? s : '')) === s) r[k] = tono[0]; // los que van en cuero: el torso acompaña
    if (h !== s && NATURAL.includes(h)) r.hair = tono[1]; if (NATURAL.includes(o.beard)) r.beard = tono[1]; for (const k in toca.ropa) if (o[k] || k === 'hair') r[k] = toca.ropa[k]; return persona0(r);
  };
  const esGente = d => { if (d.gente === undefined) { const n = personas; if (d.pinta) d.gente = true; else { d.f(); d.gente = personas > n; } } return d.gente; };
  const suma = s => { let n = 0; for (const c of s) n = n * 31 + c.charCodeAt(0) >>> 0; return n; };
  const variante = (d, n) => { // ficha derivada: comparte todo menos el dibujo
    if (!Object.hasOwn(d, 'gentes')) d.gentes = [d]; if (d.gentes[n]) return d.gentes[n]; const e = Object.create(d), tono = TONOS[1 + (suma(d.id) + n * 2) % 6]; e.id = d.id + '~v' + n;
    e.f = () => { if (d.pinta) return d.pinta(ACTRIZ[n]); toca = { tono, ropa: (ROPA[d.id] || [])[n - 1] || {} }; SKINS.fill(tono[0]); try { return conTinta((TINTA[d.id] || [])[n - 1], d.f); } finally { toca = null; PIEL.forEach((c, i) => SKINS[i] = c); } }; // SKINS: las manos y caras sueltas que dibuja cada ficha
    return d.gentes[n] = e;
  };
  MU.genteVar = (id, n) => { const d = HZ[id]; return !n || !esGente(d) ? d : variante(d, n); };
  let ult = 0; const addHz0 = addHz; addHz = function (id, x, h, extra) {
    const o = addHz0(id, x, h, extra); if (!o || !o.d || o.d !== HZ[id] || o.d.solid || o.d.b === 'vh' || !esGente(o.d)) return o;
    ult = (ult + 1 + suma('' + fl(x)) % (VAR - 1)) % VAR; o.d = variante(o.d, ult) || o.d; return o; // nunca dos seguidos iguales, y sin gastar azar de la partida
  };
}
