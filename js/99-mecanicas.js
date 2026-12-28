'use strict';
/* ============ mecánicas de los caminos secretos ============
   Lo que hace que cada mundo secreto se juegue distinto. Lo usa el motor de 99-caminos.js; una escena las pide con estos campos (x siempre desde el comienzo de la escena):
     grav:  [[x, ancho, k]]      cámara de gravedad: k < 1 flota, k > 1 pesa
     cintas:[[x, ancho, k]]      piso que empuja (k > 1) o frena (k < 1); en el aire se conserva el envión
     sopla: [[x, ancho, alto]]   columna que levanta hasta esa altura
     tunel: [[x, ancho]]         techo bajo: se entra deslizando y la deslizada dura hasta la salida
     pasos: [{ x, y, alto }]     se nada (aletazos sin límite) por el hueco que va de y a y + alto; pared: (h, arriba) => lienzo
     cruce: { t, n, f(w), ... }  después de la escena, un vacío con plataformas: 'sube' (suben y bajan), 'rebota' (cadena de rebotes), 'duda' (dos y solo una es de verdad), 'fija'
     luces: [[x, y, r]]          lo que alumbra cuando el camino es a oscuras
   y el camino entero con: oscuro: { c, a, r }, caza: { cada, dib(estado, tipo, u, t, y) }, aire (menos de 1 = obstáculos más juntos).
   Obstáculos nuevos: 'cp' compuerta (f(0) abajo, se salta; f(1) arriba, se desliza; cambia hasta último momento) y 'cae' (cuelga, cae antes de que llegues y deja un resto que se salta).
   Todo lo que se mueve va atado a cuánto falta para que llegue el gato, así siempre se puede pasar y depende solo de los reflejos. */
const MECA = {}; let calleSecreta;
{
  const escenaEn = x => { for (const s of terr) if (s.rb && s.rb.set && x >= s.x0 && x < s.x1) return s; return null; };
  const zonaDe = (campo, x = dist) => { const c = caminoDe(); if (!c) return null; const s = escenaEn(x), l = s && c.esc[s.rb.set][campo]; if (!l) return null; for (const q of l) if (x >= s.x0 + q[0] && x < s.x0 + q[0] + q[1]) return [q, s.x0 + q[0]]; return null; };
  let envion = 1, enTunel = 0, caza = null, falsas = [];
  const paso = () => speedNow() * envion, falta = x => (x - dist) / paso(); // segundos hasta llegar a x
  const vuelo = k => 2 * JUMP_V * (T.jm || 1) / (GRAV * (T.g || 1) * k); // lo que dura un salto
  MECA.empieza = () => { envion = 1; enTunel = 0; falsas = []; caza = null; };
  MECA.nada = () => !!caminoDe() && !zenWalk() && !!nadoEn(dist);
  const nadoEn = x => { const s = escenaEn(x), e = s && caminoDe().esc[s.rb.set]; if (!e || !e.pasos) return null; const p = e.pasos; return x > s.x0 + p[0].x - 150 && x < s.x0 + p[p.length - 1].x + 30 ? e : null; };

  /* ---------- gravedad ---------- */
  gravK = () => { if (!caminoDe() || zenWalk()) return 1; const q = zonaDe('grav'); if (q) return q[0][2]; for (const s of terr) if (s.grav && dist >= s.x0 && dist < s.x1) return s.grav; return 1; };

  /* ---------- alta: lo que cada escena necesita registrar ---------- */
  MECA.alta = (zz, id, e) => {
    (e.pasos || []).forEach((p, k) => { for (const arriba of [0, 1]) { const h = arriba ? 150 : p.y; if (h < 8) continue; hz('paso' + zz + id + k + arriba, { b: 'st', k: 0, s: 0, fps: 0, noflip: 1, hb: [e.anchoPaso || 18, h - 4], f: () => [cache('pasoCv' + zz + id + h + arriba, () => e.pared(h, arriba))] }); } });
  };
  // donde se salta más largo (poca gravedad), los obstáculos van más separados
  MECA.aire = (e, x) => { let k = 1; for (const [a, n, q] of e.grav || []) if (x > a - 40 && x < a + n) k = q; return max(1, vuelo(k) / .66) ** .8; };
  MECA.reparte = (s, e, id) => { // pone los pasos de nado; devuelve true si la escena no lleva obstáculos sueltos
    if (!e.pasos) return false;
    e.pasos.forEach((p, k) => { const x = s.x0 + p.x; if (p.y >= 8) addHz('paso' + z + id + k + 0, x, 0); addHz('paso' + z + id + k + 1, x, p.y + p.alto); for (let i = -1; i <= 1; i++) addObj({ t: 'coin', x: x + i * 13, h: p.y + p.alto / 2 }); });
    return true;
  };

  /* ---------- cruces: un vacío con plataformas ---------- */
  const medidas = (e, sp) => { const q = e.cruce, k = q.grav || 1, a = vuelo(k), flota = clamp(((T.g || 1) * k) ** -.6, 1, 1.8), /* con poca gravedad el salto es largo y cuesta más apuntar: plataformas más anchas */ n = q.n + (roofMode && flota < 1.2 ? 1 : 0) + (stage >= 6 && q.t !== 'duda' ? 1 : 0); const an = rd(clamp(sp * .27, 28, 54) * flota); return q.t === 'rebota' ? { n, w: rd(clamp(sp * .46, 42, 96)), salto: 860 / (GRAV * (T.g || 1) * k) * sp, a } : { n, w: an, hueco: rd(flota > 1.2 ? clamp(sp * a - an * .7, 34, 250) : clamp(sp * a * .6, 34, 200)), a }; };
  MECA.largo = (e, sp) => { if (!e.cruce || zenWalk()) return 0; const m = medidas(e, sp); return m.salto ? rd(sp * m.a * .3 + (m.n - 1) * m.salto + max(m.w + 12, m.salto - 10)) : (m.n + 1) * m.hueco + m.n * m.w; };
  const tapa = (e, w) => cache('cruce' + (roofMode ? '' : 'c') + z + e.cruce.t + w + (e.cruce.id || ''), () => e.cruce.f(w));
  MECA.hornea = (e, sp) => { if (e.cruce) tapa(e, medidas(e, sp).w); };
  MECA.cruza = (e, sp) => {
    const q = e.cruce, m = medidas(e, sp), a = genX, L = MECA.largo(e, sp), cv = tapa(e, m.w);
    terr.push({ x0: a, x1: a + L, pit: 1, rgap: 1, z, grav: q.grav });
    const pon = (x, h, mas) => { const p = addPlat({ x0: x, x1: x + m.w, h, k: 'movil', cv, tapa: q.alto || 0, noDrop: true, ...mas }); p.ok = true; p.o = { x: x + m.w / 2 }; p.cx = x + m.w / 2; p.h0 = h; return p; };
    if (q.t === 'rebota') { let x = a + rd(sp * m.a * .3); for (let i = 0; i < m.n; i++) { pon(x, 6 + (i % 2) * 6, { bounce: true }); coinArc(x + m.w / 2 + m.salto / 2, 96 / ((T.g || 1) * (q.grav || 1)) ** .5, 3, 13); x += m.salto; } }
    else for (let i = 0, x = a + m.hueco, alta = 0; i < m.n; i++, x += m.w + m.hueco) {
      if (q.t === 'duda') { alta = rand() < .5 ? 1 : 0; const hs = [4, 38]; pon(x, hs[alta], { duda: 1 }); falsas.push({ cx: x + m.w / 2, w: m.w, h: hs[1 - alta], cv }); addObj({ t: 'coin', x: x + m.w / 2, h: hs[alta] + 10 }); }
      else { pon(x, q.t === 'sube' ? 10 : 4 + (i % 2) * 14, q.t === 'sube' ? { sube: 17, fase: rand() * 6.28 } : {}); for (let j = -1; j <= 1; j++) addObj({ t: 'coin', x: x + m.w / 2 + j * 11, h: 36 }); }
    }
    genX += L; if (hills.length && hills[hills.length - 1].x < genX) hills.push({ x: genX, e: curE });
  };

  /* ---------- cada cuadro, antes de la física ---------- */
  const mueve = c => { for (const p of plats) if (p.k === 'movil' && p.sube) { const h = p.h; p.h = p.h0 + p.sube * sin(falta(p.cx) * 2.6 + p.fase); if (p.h > h && c.vy <= 0 && c.y >= h - .5 && c.y < p.h && dist >= p.x0 - 5 && dist <= p.x1 + 5) c.y = p.h; } falsas = falsas.filter(q => q.cx > dist - W); if (c.rescue > 0 && groundH(dist) === null) c.rescue = max(c.rescue, .12); /* en un vacío largo, el globo lo lleva hasta el otro lado */ }; // si sube justo cuando el gato cae, no lo atraviesa
  { const f0 = roofTick; roofTick = function (dt) {
    f0(dt); const c = cat, r = caminoDe(); if (!zenWalk()) mueve(c); if (!r) { envion = 1; return; } if (zenWalk()) return;
    const cin = zonaDe('cintas'); if (c.gr) { const v = cin ? cin[0][2] : 1; envion += (v - envion) * min(1, dt * 7); }
    if (abs(envion - 1) > .01) { const n = speedNow() * (envion - 1) * dt; dist += n; c.run += n; }
    const s = zonaDe('sopla'); if (s && !c.fast && c.y < s[0][2]) { c.vy = max(c.vy, min(215, c.vy + dt * 1500)); c.minRise = max(.03, c.minRise || 0); if (c.gr && c.vy > 40) { c.gr = false; c.on = null; } }
    if (MECA.nada()) { c.nado = true; if (c.y > 124) c.vy = min(c.vy, 0); c.vy = max(c.vy, -190); } else c.nado = false;
    const q = zonaDe('tunel'); // techo bajo
    if (q) { if (enTunel !== q[1]) { enTunel = q[1]; if (!(c.gr && c.slide > 0)) { if (damage(false, { d: { id: 'techo' } }) && state !== 'run') return; const h = groundH(dist); if (h !== null) { c.y = h; c.vy = 0; c.gr = true; c.on = null; } } } c.slide = max(c.slide, .12); if (!c.gr) c.vy = -300; } else enTunel = 0;
    if (r.caza) persigue(r.caza, dt);
  }; }
  { const f0 = doJump; doJump = function () {
    const c = cat; if (state === 'run' && !guiaOn && !roofDown && caminoDe() && !zenWalk()) {
      if (enTunel && zonaDe('tunel')) return;
      if (MECA.nada()) { c.vy = 178 * (T.g || 1) ** .5; c.minRise = .12; /* la brazada sube lo mismo con cualquier gravedad */ c.gr = false; c.on = null; c.coy = 0; c.jumps = 1; c.slide = 0; c.fast = c.boom = c.superJ = false; c.held = true; c.spring = .075; sfx('jump2'); for (let i = 0; i < 4; i++) fx.push({ x: dist - 6 + i * 2, h: c.y + i, vx: 20, vy: 26 + i * 8, c: i % 2 ? '#d8fbff' : '#8de8f8', d: .4, s: 2, g: -40 }); return true; }
    }
    return f0();
  }; }

  /* ---------- obstáculos nuevos ---------- */
  { const f0 = updHz; updHz = function (o, dt, sp) {
    f0(o, dt, sp); if (o.d.b !== 'cp') return;
    const u = falta(o.x), listo = max(.52, .8 - stage * .03); if (o.fin === undefined) o.fin = o.ph > PI ? 1 : 0; // el último cambio deja tiempo justo para reaccionar
    const n = u <= listo ? o.fin : (o.fin + ce((u - listo) / .42)) % 2; if (n !== o.fr && u > 0 && u < 1.6) sfx('ui'); o.fr = n; o.h = n ? 7 : 0;
  }; }

  /* ---------- perseguidor: ataca de atrás y avisa cómo esquivarlo ---------- */
  function libre(a, b) { return !objs.some(o => o.t === 'hz' && !o.gone && o.x > a - 10 && o.x < b + 40) && !terr.some(s => s.pit && s.x1 > a && s.x0 < b) && !lots.some(l => l.rprop && l.x + l.w > a && l.x < b) && !zonaDe('tunel', a) && !zonaDe('tunel', b); }
  // El ataque se reserva de antemano: elige un tramo que todavía no se ve, sin pozos ni piezas, y le saca los obstáculos.
  const encuentro = o => o.x - (o.d.v || 0) * (W - CX) / (speedNow() + (o.d.v || 0)); // dónde se cruza con el gato
  function reserva(q, k, aviso) {
    const sp = speedNow(), L = sp * (aviso + .75); let x = max(dist + W - CX + 24, (k.citas[k.citas.length - 1] || dist) + sp * (aviso + .4 + k.espera));
    for (let i = 0; i < 24 && x + L < genX; i++, x += 22) if (!terr.some(s => s.pit && s.x1 > x - 12 && s.x0 < x + L) && !lots.some(l => l.rprop && l.x + l.w > x - 12 && l.x < x + L + 20) && ![0, .5, 1].some(u => zonaDe('tunel', x + L * u) || zonaDe('sopla', x + L * u))) {
      for (const o of objs) if (o.t === 'hz' && !o.onPl && encuentro(o) > x - 24 && encuentro(o) < x + L + 50 && o.x > dist + W - CX) { o.gone = true; if (o.pl) o.pl.dead = true; if (o.pl2) o.pl2.dead = true; }
      k.citas.push(x); k.espera = (q.cada || 2.6) * (.75 + rand() * .6) - min(1, stage * .08); return;
    }
  }
  function persigue(q, dt) {
    if (!caza) caza = { e: 'corre', t: 0, espera: 1.4, citas: [], tipo: 'alto', cerca: 0 };
    const k = caza, c = cat, aviso = max(.62, .95 - stage * .035); k.t += dt; k.cerca = max(0, k.cerca - dt * .25);
    if (roofExitX && roofExitX - dist < speedNow() * 2.4) { k.e = 'corre'; return; }
    if (k.e === 'corre') { if (k.citas.length < 3) reserva(q, k, aviso); while (k.citas.length && dist > k.citas[0] + speedNow() * .4) k.citas.shift(); if (k.citas.length && dist >= k.citas[0] && libre(dist, dist + paso() * (aviso + .4)) && (c.gr || c.vy < 0 && c.y < 26)) { k.citas.shift(); k.e = 'avisa'; k.t = 0; k.tipo = rand() < .5 ? 'alto' : 'bajo'; sfx('swoop'); } }
    else if (k.e === 'avisa') { if (k.t >= aviso) { k.e = 'ataca'; k.t = 0; k.dio = 0; sfx('land'); shake = max(shake, .12); } }
    else {
      if (!k.dio && k.t > .05) { k.dio = 1; const piso = groundH(dist) ?? 0, mal = k.tipo === 'alto' ? !(c.gr && c.slide > 0) : c.y - piso < 11; if (mal) { k.cerca = 1; if (damage(false, { d: { id: 'caza' } }) && state !== 'run') return; } else { score += 10; floatTxt('+10', dist, c.y + 26, '#9affe2'); } }
      if (k.t > .38) { k.e = 'corre'; k.t = 0; }
    }
  }
  MECA.caza = () => caza && { ...caza, av: max(.62, .95 - stage * .035) };
  const FLECHA = d => cache('mecaF' + d, () => S(15, 15, () => { R(0, 0, 15, 15, '#ffe94d'); R(0, 0, 15, 1, '#fff8c0'); const p = d > 0 ? [[7, 2], [12, 8], [2, 8]] : [[7, 13], [12, 7], [2, 7]]; PG(p, INK); R(6, d > 0 ? 7 : 3, 3, 5, INK); }));

  /* ---------- dibujo ---------- */
  const flotantes = (camX, cy) => {
    const Y = (x, h) => GY - h + cy + EY(x);
    for (const p of plats) if (p.k === 'movil') { const x = rd(p.x0 - camX) - 1; if (x > W || x + p.cv.width < 0) continue; const u = falta(p.cx), a = p.duda && u > 1.05 ? .45 + .35 * (fl(t * 9 + p.cx) % 2) : 1, o = g.globalAlpha; g.globalAlpha = a; g.drawImage(p.cv, x, rd(Y(p.cx, p.h)) - 1 - p.tapa); g.globalAlpha = o; }
    for (const q of falsas) { const x = rd(q.cx - q.w / 2 - camX) - 1; if (x > W || x + q.cv.width < 0) continue; const u = falta(q.cx), a = u > 1.05 ? .45 + .35 * (fl(t * 9 + q.cx + 1) % 2) : clamp((u - .8) * 2, .1, .5), o = g.globalAlpha; g.globalAlpha = a; g.drawImage(q.cv, x, rd(Y(q.cx, q.h)) - 1); g.globalAlpha = o; }
  };
  MECA.dibuja = (camX, cy) => { // delante del piso, detrás del gato
    flotantes(camX, cy); const c = caminoDe(), Y = (x, h) => GY - h + cy + EY(x); if (!c || zenWalk()) return;
    for (const s of terr) if (s.rb && s.rb.set && s.x1 > camX && s.x0 < camX + W + 60) { // qué viene: techo bajo
      const e = c.esc[s.rb.set]; for (const [x] of e.tunel || []) { const u = falta(s.x0 + x); if (u > .05 && u < 1.3 && fl(t * 8) % 3) B(FLECHA(-1), s.x0 + x - camX - 14, Y(s.x0 + x - 14, 34)); }
    }
    if (c.caza && caza) { c.caza.dib(caza.e, caza.tipo, caza.t, t, GY + cy + EY(dist), caza.cerca); if (caza.e === 'avisa' && fl(caza.t * 12) % 3) B(FLECHA(caza.tipo === 'bajo' ? 1 : -1), dist - camX, GY - cat.y + cy + EY(dist) - 26); }
  };
  // A oscuras: una capa con agujeros de luz. Los agujeros son discos escalonados, horneados por radio.
  const halo = r => cache('halo' + r, () => draw(r * 2, r * 2, () => { for (let i = 0; i < 4; i++) { const q = rd(r * (1 - i * .16)); EB(r - q, r - q, q * 2, q * 2, i === 3 ? '#000000' : '#00000060'); } }));
  let negro = null;
  MECA.oscuro = (q, camX, cy) => {
    if (!negro || negro.width !== W || negro.height !== H) negro = mk(W, H); const old = g, n = negro.getContext('2d'), c = caminoDe(); g = n;
    n.globalCompositeOperation = 'source-over'; n.clearRect(0, 0, W, H); R(0, 0, W, H, q.c || '#0c0820'); n.globalCompositeOperation = 'destination-out';
    const luz = (x, y, r) => { if (x > -r && x < W + r) n.drawImage(halo(r), rd(x) - r, rd(y) - r); };
    const yg = GY - cat.y + cy + EY(dist); luz(dist - camX + 34, yg - 12, q.r || 74); luz(dist - camX + 92, yg - 8, rd((q.r || 74) * .7));
    for (const s of terr) if (s.rb && s.rb.set) for (const [x, y, r] of c.esc[s.rb.set].luces || []) luz(s.x0 + x - camX, GY + cy + rd(camE - elev(s.x0)) + y, r + (fl(t * 5 + x) % 3 ? 0 : -1));
    for (const o of objs) if (o.t === 'hz' && !o.hid) luz(o.x + (o.ox || 0) - camX, GY - o.h - (o.oy || 0) - 7 + cy + EY(o.x), 17); else if (o.t === 'item') luz(o.x - camX, GY - o.h + cy + EY(o.x), 18);
    for (const p of plats) if (p.k === 'movil' && !p.duda) luz(p.cx - camX, GY - p.h + cy + EY(p.cx), 30);
    if (roofExitX) luz(roofExitX - camX, GY - 16 + cy + EY(roofExitX), 46);
    g = old; const a = g.globalAlpha; g.globalAlpha = zenWalk() ? .4 : q.a || .84; g.drawImage(negro, 0, 0); g.globalAlpha = a;
  };

  /* ---------- la calle de los mundos secretos ----------
     calleSecreta(z, { tramos: [{ w, fondo(w), vivo(w,t), piezas, obst }], cruce, pozo }): tramos dibujados a mano que se turnan con las casas de siempre, y pozos con plataformas.
     Un tramo es como una escena llana sin piso: se apoya en la vereda (y = 0). Los obstáculos propios salen mezclados con los del mundo. */
  const CALLE = {}; let turno = [], hondo = 1e9;
  calleSecreta = (zz, q) => { CALLE[zz] = q; if (q.pozo) TH[zz].pit = q.pozo; q.tramos.forEach((e, i) => (e.obst || []).forEach((o, k) => { const { f, por, x, ...m } = o, quieto = o.b === 'st'; hz('tramo' + zz + i + k, { k: quieto ? 0 : 'launch', s: quieto ? 0 : 1, v: 26, fps: 6, noflip: 1, y: [0, 0], ...m, f: () => Array.from({ length: o.n || (o.b === 'rl' ? 8 : quieto ? 1 : 2) }, (_, j) => f(j)) }); })); };
  const conCalle = () => !roofMode && !demo ? CALLE[z] : null;
  function addTramo(q) {
    if (!turno.length || turno.z !== z) { turno = q.tramos.map((_, i) => i); if (rand() < .5) turno.reverse(); turno.z = z; }
    const i = turno.shift(), e = q.tramos[i], MG = 8, cv = cache('tramo' + z + i, () => draw(e.w + MG * 2, 170, () => { g.translate(MG, 170); e.fondo(e.w); }));
    genX += 10; const x0 = genX, lot = { x: x0 - MG, w: e.w + MG * 2, cv, pl: [], plaza: 1, tramo: e, tx: x0 }; lots.push(lot);
    (e.piezas || []).forEach((p, k) => { const pc = cache('tramoP' + z + i + k, () => p.f()), l = { x: x0 + p.x, w: pc.width, cv: pc, pl: [] }; for (const [a, b, h, m] of p.pl || []) { const pl = addPlat({ x0: l.x + 1 + a, x1: l.x + 1 + b, h, k: 'prop', bounce: m === 'b' }); pl.ok = true; l.pl.push(pl); lot.pl.push(pl); } lots.push(l); });
    genX += e.w + 10; lastKind = 'p';
    if (zenWalk()) return; const sp = speedNow(), pz = (e.piezas || []).map(p => [x0 + p.x - 26, x0 + p.x + 60 + sp * .3]); let x = max(hzNext, x0 + 20), n = fl(rand() * 3);
    while (x < x0 + e.w - 10) { const v = pz.find(v => x > v[0] && x < v[1]); if (v) { x = v[1]; continue; } if (!e.obst || !e.obst.length) break; const k = n++ % e.obst.length, d = HZ['tramo' + z + i + k], anda = !['st', 'hg', 'pp'].includes(d.b); addHz(d.id, anda ? x + d.v * (W - CX) / (sp + d.v) : x, 0, d.b === 'hg' ? { base: d.y[0] } : undefined); if (d.b !== 'hg') coinArc(x, 34, 3, 11); x += sp * (1.12 - min(1, stage / 7) * .34) * (T.g ? 1.35 : 1) + rand() * 40; }
    hzNext = max(hzNext, x); for (const pl of lot.pl) for (let j = -1; j <= 1; j++) addObj({ t: 'coin', x: (pl.x0 + pl.x1) / 2 + j * 11, h: pl.h + 9 });
    if (x0 + e.w > pickNext && lot.pl.length) { const p = pick(lot.pl); addObj({ t: 'item', k: 'star', x: (p.x0 + p.x1) / 2, h: p.h + 20 }); pickNext = genX + sp * (14 + rand() * 8); }
  }
  { const f0 = addBuilding; addBuilding = function (quiet) { const q = conCalle(); if (q && !quiet) { if (lastKind !== 'p' && rand() < .62) return addTramo(q); if (q.cruce && T.pit && lastKind !== 'g' && !zenWalk() && rand() < .45) return addPit(); } f0(quiet); }; }
  { const f0 = addPit; addPit = function () {
    const q = conCalle(); if (!q || !q.cruce || zenWalk() || genX > portalX - clearLen() - 900 || genX > hondo && genX < hondo + speedNow() * 11 || rand() > .8) return f0(); hondo = genX; // no hay dos pozos anchos seguidos
    const sp = speedNow(), x0 = genX, e = { cruce: q.cruce }; for (const o of objs) if (o.t === 'hz' && o.x > x0 - 60 && !o.onPl) o.gone = true; objs = objs.filter(o => !o.gone || o.x < dist + W * .5);
    genX += 24; MECA.cruza(e, sp); lots.push({ x: x0, w: genX - x0 + 24, pit: [x0 + 24, genX] }); genX += 24; lastKind = 'g'; hzNext = max(hzNext, genX + sp * .7);
  }; }
  { const f0 = drawGround; drawGround = function (camX, cy) {
    if (conCalle()) for (const l of lots) if (l.tramo && l.tramo.vivo && l.x < camX + W && l.x + l.w > camX) { g.save(); g.translate(rd(l.tx - camX), GY + cy); l.tramo.vivo(l.tramo.w, t); g.restore(); }
    f0(camX, cy); if (!roofMode) flotantes(camX, cy);
  }; }
}
