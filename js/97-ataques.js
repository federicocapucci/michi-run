'use strict';
/* ============ Enemigos de la calle: tallas, ritmos y ataques ============
   1) variantes: cada animal hecho con mkQuad sale también más chico y más grande. Se redibuja con otras medidas (TALLA, en 97-bichos), nunca se estira.
   2) ataques: siempre avisan antes con un signo y un momento quieto. El signo dice qué conviene hacer, igual que en la guía: ↑ saltar, ↓ agacharse (o quedarse abajo), ! atento.
   Reglas: solo en la calle (los techos tienen sus propias distancias), nunca en zen, ni con un jefe, ni si donde se van a cruzar hay otro peligro o un pozo. */
let enCalle = false; // verdadero mientras populate reparte los obstáculos de la calle
const esQuad = f => f.length === 6; // los animales de mkQuad: 4 cuadros de paso, el salto y el agachado
{
  const variante = (d, n) => { // ficha derivada, con sus propios dibujos y su zona de golpe
    if (d.tallas) return d.tallas[n + 1];
    const de = q => { if (!q) return d; const e = Object.create(d); e.id = d.id + (q < 0 ? '~ch' : '~gr'); e.f = () => { TALLA = q; try { return d.f(); } finally { TALLA = 0; } }; if (d.hb) e.hb = [d.hb[0] + q * 2, d.hb[1] + q]; if (d.top) { e.top = d.top + (q < 0 ? -4 : 2); e.tx = [d.tx[0] - q * 2, d.tx[1] + q]; } /* el lomo, igual que en mkQuad */ if (d.bh) e.bh = d.bh * (1 + q * .12); return e; };
    d.tallas = [-1, 0, 1].map(de); return d.tallas[n + 1];
  };

  const ATAQUES = {
    wk: d => d.bounce || d.solid ? [] : esQuad(frames(d)) ? ['embiste', 'embiste', 'brinco'] : d.v >= 40 ? ['embiste'] : d.v >= 10 ? ['amaga', 'embiste'] : [],
    hp: d => d.k && esQuad(frames(d)) ? ['brinco'] : [],
    fl: d => d.by || d.ry || d.ghost ? [] : ['cambia'],
    sw: () => ['rasante'],
    rl: d => d.bh ? [] : ['rebota']
  };

  const addHz0 = addHz;
  addHz = function (id, x, h, extra) {
    let d = HZ[id]; if (!enCalle || !d || d.b === 'boat') return addHz0(id, x, h, extra);
    let n = 0; if (['wk', 'hp', 'vh'].includes(d.b) && esQuad(frames(d))) { const r = rand(); n = r < .27 ? -1 : r > .76 ? 1 : 0; }
    if (extra && extra.talla != null) n = extra.talla;
    const o = addHz0(id, x, h, { ...extra, vr: n ? variante(d, n) : null }); if (!o) return o;
    if (d.v && !(extra && extra.vk)) o.vk = (n < 0 ? 1.15 : n > 0 ? .85 : 1) * (.85 + rand() * .3); // los chicos van más rápido
    if (demo || zenWalk() || !d.v && d.b !== 'sw' || extra && extra.vk) return o;
    const l = (ATAQUES[d.b] || (() => []))(d).filter(k => k !== 'brinco' || stage >= 1);
    if (l.length && rand() < .5 + .35 * min(1, stage / 7)) o.pat = pick(l);
    return o;
  };

  const populate0 = populate;
  populate = function (x0, x1, lot) {
    const i0 = objs.length; enCalle = true;
    try {
      populate0(x0, x1, lot);
      if (!demo && !zenWalk()) for (const o of objs.slice(i0)) { // de vez en cuando, un animal viene con su cría pegada atrás: se saltan juntos
        if (o.t !== 'hz' || o.onPl || o.d.b !== 'wk' || !o.d.k || o.d.bounce || !esQuad(frames(o.d)) || o.d.id.endsWith('~ch') || rand() > .4) continue;
        const sp = speedNow(), hb = hurtBox(o), dx = rd((sprW(frames(o.d)[0]) + sprW(frames(variante(HZ[o.d.id.split('~')[0]], -1))[0])) / 2) - 3, ancho = dx + hb[0] + 6; // mide el cuerpo, que es lo que lastima
        if (ancho > (sp + o.d.v * o.vk) * roofAir(hb[1]) * .62 || isPitNear(o.x + dx, 40)) continue;
        o.pat = null; addHz(o.d.id.split('~')[0], o.x + dx, o.h, { talla: -1, vk: o.vk, madre: o, md: dx }); // md: a qué distancia de la madre va
      }
    } finally { enCalle = false; }
  };

  /* ¿Queda limpio el lugar donde se van a cruzar? */
  const libre = (o, m, a = speedNow() * .36) => !isPitNear(m, 44) && !objs.some(q => q !== o && !q.gone && (q.t === 'hz' || q.t === 'drop') && !q.onPl && abs(q.x - m) < a + (q.d ? sprW(frames(q.d)[0]) / 2 : 0));
  const bajo = m => cat.y < 12 + (groundH(dist) || 0) && !plats.some(p => !p.dead && p.h > 12 && p.h < 48 && p.x0 < m + 24 && p.x1 > m - 24); // ↓ promete que abajo no pasa nada: ni arriba de un toldo ni montado en algo
  const aviso = (o, s, c, seg) => { o.at = 1; o.av = seg; floats.push({ s, x: o.x + (o.ox || 0), h: o.h + (o.oy || 0) + sprH(curSpr(o)) + 5, c, d: min(seg, .6) + .2 }); sfx('pop'); };
  const nada = o => { o.pat = null; return false; };
  const quieto = o => { o.fr = esQuad(frames(o.d)) ? 5 : 0; }; // agachado, listo para salir

  const PATRON = {
    // se planta, avisa y sale corriendo
    embiste(o, dt, sp, dx, ve) {
      const v = o.d.v * (o.vk || 1);
      if (!o.at) {
        if (dx > min(sp * 1.6 + 16, ve)) return false;
        const q = dx - sp * .42; o.vv = min(110, max(62, v * 2.1), q / .5 - sp); // siempre queda medio segundo desde que arranca
        if (o.vv < v * 1.25 || !libre(o, dist + sp * (.42 + q / (sp + o.vv)))) return nada(o);
        aviso(o, '!', '#ff5a5a', .42);
      }
      if (o.at === 1) { quieto(o); if (rand() < .25) puff(o.x + 7, o.h + 1, 1); if ((o.av -= dt) <= 0) { o.at = 2; o.oy = 0; } return true; }
      o.x -= o.vv * dt; const f = frames(o.d); o.fr = esQuad(f) ? (fl(o.tm * 9) % 2 ? 4 : 5) : (o.tm * 14) % min(2, f.length); if (rand() < .2) puff(o.x + 8, o.h + 1, 1); return true;
    },
    // se agacha y salta por encima del michi: conviene quedarse abajo
    brinco(o, dt, sp, dx, ve) {
      if (!o.at) { if (dx > min(sp * 1.15 + 10, ve)) return false; if (o.oy > 1) return false; if (dx < sp * .7 || !libre(o, o.x - 34) || !bajo(o.x - 20)) return nada(o); o.oy = 0; aviso(o, '↓', '#7dff8a', 9); }
      if (o.at === 1) { quieto(o); if (dx <= (sp + 62) * .31) { if (cat.gr && !bajo(o.x - 20)) { o.at = 3; return true; } o.at = 2; o.u = 0; sfx('jump2'); puff(o.x, o.h, 3); } return true; }
      if (o.at === 2) { o.u += dt / .62; o.x -= 62 * dt; o.oy = max(0, 4 * 27 * o.u * (1 - o.u)); o.fr = o.u < .78 ? 4 : 5; if (o.u >= 1) { o.oy = 0; o.at = 3; puff(o.x, o.h, 3); } return true; }
      return nada(o);
    },
    // frena de golpe y vuelve a arrancar: rompe el ritmo del salto
    amaga(o, dt, sp, dx, ve) {
      if (!o.at) { if (dx > min(sp * 1.45, ve)) return false; if (!libre(o, dist + sp * dx / (sp + o.d.v))) return nada(o); aviso(o, '!', '#ffe94d', .45); }
      if (o.at === 1) { o.fr = 0; if ((o.av -= dt) <= 0) o.at = 2; return true; }
      o.x -= o.d.v * 1.5 * dt; o.fr = (o.tm * (o.d.fps || 6) * 1.5) % 2; return true;
    },
    // cambia de altura en pleno vuelo
    cambia(o, dt, sp, dx, ve) {
      const v = o.d.v * (o.vk || 1);
      if (!o.at) {
        if (dx > min((sp + v) * 1.15, ve)) return false; const q = o.base > 17;
        if (o.base > 44 || dx < (sp + v) * .8 || !libre(o, dist + sp * dx / (sp + v)) || !q && !bajo(dist + sp * dx / (sp + v))) return nada(o);
        o.b1 = o.base; o.b2 = q ? 7.5 : 27; o.u = 0; aviso(o, q ? '↑' : '↓', q ? '#ffe94d' : '#7dff8a', 9); o.at = 2;
      }
      if (o.u < 1) { o.u = min(1, o.u + dt / .4); o.base = lerp(o.b1, o.b2, o.u * o.u * (3 - 2 * o.u)); }
      return false; // el resto del vuelo es el de siempre
    },
    // baja antes y pasa a ras del piso
    rasante(o, dt, sp, dx) {
      if (!o.st) return false; if (!o.at) { if (!libre(o, o.x - 50)) return nada(o); aviso(o, '↑', '#ffe94d', 9); o.at = 2; }
      const b = o.b0 || 0; o.fr = (o.tm * 8) % frames(o.d).length; o.u += dt / 1.5; o.x -= 46 * dt; o.ox = 0;
      const u = o.u; o.h = b + (u < .5 ? 7 + 71 * (1 - u / .5) ** 2 : u < 1.05 ? 7 : 7 + 90 * ((u - 1.05) / .3) ** 2); if (u > 1.4) o.gone = true; return true;
    },
    // la pelota empieza a picar alto
    rebota(o, dt, sp, dx, ve) {
      if (!o.at) { if (dx > min(sp * 1.6, ve)) return false; if (!libre(o, dist + sp * dx / (sp + o.d.v))) return nada(o); aviso(o, '!', '#ffe94d', 9); o.at = 2; o.u = 0; }
      const a = fl(o.u / .62); o.u += dt; const p = (o.u % .62) / .62; o.oy = 4 * 23 * p * (1 - p); if (fl(o.u / .62) !== a) puff(o.x, o.h, 2);
      o.x -= o.d.v * (o.vk || 1) * dt; o.fr = (o.tm * (o.d.fps || 9)) % 4; return true;
    }
  };

  /* ---- pájaros (y todo lo que vuela como ellos) ----
     Cada uno sale con un plan: atacar (picada, rasante o cambio de altura), pasar de largo a su altura, o venir en bandada.
     El que pasa de largo tiene fijo el punto donde se cruza con el michi (o.x) y llega volando hacia ahí (o.ox), cada uno a su velocidad (o.vel): así nunca se junta con otro peligro.
     La bandada es para esquivar, no para encadenar pisotones: cada pájaro trae su altura, su velocidad y su forma de volar.
     Formas (o.forma): derecho, 'onda' (sube y baja), 'pica' (viene alto y se tira a ras: ↑) y 'trepa' (viene a ras y levanta: ↓). Las dos últimas avisan. */
  const ave = d => d.b === 'sw' || d.b === 'fl' && d.k === 'flee' && !d.ghost && !d.ry;
  const FRANJA = [[6, 8], [20, 26], [33, 40], [46, 58]]; // a ras (saltar o deslizar), media altura (quedarse abajo o pisarlo), alto y muy alto (molestan al saltar)
  const alt = i => FRANJA[i][0] + rand() * (FRANJA[i][1] - FRANJA[i][0]);
  const VERLO = .95; // segundos que se tiene que ver venir, como mínimo
  const veloz = () => clamp(pick([.12, .3, .5, .75, .95]) + rand() * .12, .1, max(.1, (W - CX) / (speedNow() * VERLO) - 1)); // cuánto avanza el pájaro por cada píxel que avanza el michi
  const dePaso = (o, base, piso = 0, forma = '', vel = veloz()) => { o.pasa = 1; o.pat = null; o.piso = piso; o.base = piso + base; o.vel = vel; o.forma = forma; o.h = o.base; o.ox = max(0, o.x - dist) * vel; o.st = 0; if (forma === 'onda') { o.amp = min(5 + rand() * 7, base - 19); o.rit = 4 + rand() * 3; } return o; };
  const suelto = o => { const r = rand(); return r < .16 ? dePaso(o, alt(3), 0, 'pica') : r < .28 ? dePaso(o, alt(0), 0, 'trepa') : r < .6 ? dePaso(o, 27 + rand() * 18, 0, 'onda') : dePaso(o, alt(pick([0, 1, 1, 2, 3]))); };
  function bandada(o, id) {
    const sp = speedNow(), dif = min(1, stage / 7), n = 3 + (rand() < .35 + stage * .04) + (stage > 5 && rand() < .3), grupo = { n, k: 0 }, x0 = o.x;
    const bajos = new Set([fl(rand() * n)]); if (dif > .4 && n > 3 && rand() < .5) bajos.add(fl(rand() * n)); // los que hay que saltar; el resto se pasa por abajo
    let x = x0 + sp * .35, fr = -1, vel = 0, antes = false;
    for (let i = 0; i < n; i++) {
      const raso = bajos.has(i); let forma = '', f, v = veloz();
      if (raso) { f = 0; if (rand() < .4) { forma = 'pica'; f = 3; } }
      else { f = pick([1, 2, 3].filter(q => q !== fr)); const r = rand(); if (r < .4) forma = 'onda'; else if (r < .62) { forma = 'trepa'; f = 0; } }
      for (let k = 0; k < 4 && abs(v - vel) < .15; k++) v = veloz();
      const salta = raso || forma === 'trepa'; // el que trepa puede quedarse a ras si el michi va por un balcón
      if (i) x += sp * (salta || antes ? .84 - .1 * dif + rand() * .25 : .42 - .08 * dif + rand() * .32); // al saltar uno hay tiempo de caer antes del que sigue
      const q = i ? addHz0(id, x, 0, {}) : o; if (!q) break; q.x = x; dePaso(q, forma === 'onda' ? max(27, alt(f)) : alt(f), 0, forma, v); q.band = grupo;
      if (raso) coinArc(x, 34, 3, 11);
      fr = f; vel = v; antes = salta;
    }
    o.largo = x - x0 + sp * .55; // y lugar para caer
    return o;
  }
  const addHz1 = addHz;
  addHz = function (id, x, h, extra) {
    const o = addHz1(id, x, h, extra); if (!o || demo || zenWalk() || boss || !ave(o.d)) return o;
    if (roofMode) { // en los techos el lugar ya está medido: solo cambia la altura
      if (o.d.b === 'sw' && rand() < .45) dePaso(o, rand() < .5 ? 22 + rand() * 8 : 42 + rand() * 14, o.b0 || 0, '', .2 + rand() * .3); else if (o.d.b === 'fl' && o.d.v >= 60 && rand() < .35) { o.base += 17; o.h = o.base; }
      return o;
    }
    if (!enCalle) return o; const r = rand();
    return r < .36 ? o : r < .66 ? suelto(o) : bandada(o, id);
  };
  const cruza = q => { const qx = q.x + (q.pasa ? 0 : q.ox || 0), sp = speedNow(), v = q.pasa || q.d.b === 'sw' ? 0 : (q.vv || q.d.v || 0) * (q.vv ? 1 : q.vk || 1); return dist + sp * (qx - dist) / (sp + v); }; // dónde se va a encontrar con el michi
  function vuela(o, dt, sp) {
    const dx = o.x - dist, falta = dx / sp; o.ox = dx * o.vel;
    o.tm += dt; o.fr = (o.tm * (o.d.fps || 8) * (.75 + o.vel * .8)) % frames(o.d).length; // el que va más rápido aletea más
    if (!o.sube && !roofMode && dx > sp * .55 && dx < sp * 2.6) { // si ahí también hay algo para saltar o un pozo, se va para arriba
      const m = o.x, a = sp * .42; if (isPitNear(m, 44) || objs.some(q => q !== o && !q.gone && !q.onPl && (q.t === 'drop' || q.t === 'hz' && !q.hid && !(q.pasa && (q.band && q.band === o.band || q.sube))) && abs((q.t === 'hz' ? cruza(q) : q.x) - m) < a + (q.t === 'hz' ? sprW(frames(q.d)[0]) / 2 : 0))) { o.sube = 1; o.tope = 62 + rand() * 16; }
    }
    if (o.sube) o.base += clamp(o.piso + o.tope - o.base, 0, 110 * dt);
    else if ((o.forma === 'pica' || o.forma === 'trepa') && !o.at && falta < 1.3 && dx + o.ox < W - CX - 14) { // cambia de altura a la vista y con tiempo
      const q = o.forma === 'pica'; if (falta < .85 || !q && !bajo(o.x)) o.forma = ''; else { o.b1 = o.base; o.b2 = o.piso + (q ? 7 : 24 + rand() * 14); o.u = 0; aviso(o, q ? '↑' : '↓', q ? '#ffe94d' : '#7dff8a', 9); o.at = 2; }
    }
    if (o.at && !o.sube && o.u < 1) { o.u = min(1, o.u + dt / .4); o.base = lerp(o.b1, o.b2, o.u * o.u * (3 - 2 * o.u)); }
    o.h = o.base + (o.forma === 'onda' ? sin(falta * o.rit + o.ph) * o.amp : sin(clock * 2.3 + o.ph) * (o.band ? 1 : 2));
  }
  haciaAve = h => { // en la calle, el balcón o el toldo que se cruza no corta la caída sobre un pájaro
    if (roofMode || boss) return false; const G = GRAV * (T.g || 1), sp = speedNow();
    return objs.some(q => { if (!q.band || q.gone || q.sube) return false; const hb = hurtBox(q), top = hb ? hb[2] + hb[1] : 1e9; return top < h && abs(q.x - dist - sp * (cat.vy + sqrt(cat.vy ** 2 + 2 * G * max(0, cat.y - top))) / G) < 9; });
  };
  const defeat1 = defeat;
  defeat = function (o, how) {
    const r = defeat1(o, how); if (r && o.band && how === 'stomp' && ++o.band.k === 3) { score += 50; floatTxt(words280('¡BANDADA! +50', 'FLOCK! +50', 'REVOADA! +50'), dist, cat.y + 34, '#8dfff6'); sfx('star'); } // tres de la misma bandada: ahora cuesta
    return r;
  };

  /* ---- palomas (y gaviotas de a pie) que levantan vuelo ----
     Algunas despegan solas, y cualquier ave que camina despega si no puede seguir: una pared, el borde del techo o la punta del balcón.
     Siempre con tiempo: cuando el michi llega, ya está más arriba que un salto. Si está muy cerca no despega, pero se queda quieta en vez de caminar contra la pared. */
  const PASEA = ['paloma', 'gaviotaPie'];
  const trabada = o => { const p = o.onPl; if (p) return o.x <= p.x0 + 3.5; const h = groundH(o.x - 7); return h === null || abs(h - o.h) > 3; };
  function despega(o, der) { // der: se va para la derecha, lejos de la pared
    o.gone = true; frames(o.d); fx.push({ frames: der ? o.d.fly() : o.d.fly().map(flipX), x: o.x, h: o.h + 4, vx: der ? 25 + rand() * 45 : -10 - rand() * 35, vy: 95 + rand() * 35, d: 3, g: -60 });
    for (let i = 0; i < 3; i++) fx.push({ x: o.x + rand() * 8 - 4, h: o.h + 5, vx: rand() * 30 - 15, vy: 15 + rand() * 20, c: pick(sprColors(curSpr(o))), d: .5, s: 1, g: 90 }); // plumitas
    sfx('flee');
  }
  function paseo(o, sp) { // verdadero si este cuadro no camina
    const dx = o.x - dist, aire = dx > sp * .6 && dx < W - CX - 6; if (boss || dx > W - CX + 24) return false;
    if (o.vola === undefined) o.vola = PASEA.includes(o.d.id) && rand() < .4 ? sp * .65 + rand() * max(0, W - CX - 10 - sp * .65) : 0; // a qué distancia del michi se le ocurre
    const tr2 = !o.still && trabada(o); if (aire && (tr2 || o.vola && dx <= o.vola)) { despega(o, tr2 || rand() < .5); return true; }
    if (tr2) { o.pat = null; o.fr = 0; } return tr2;
  }

  const updHz0 = updHz;
  updHz = function (o, dt, sp) {
    if (o.pasa && !zenWalk()) return vuela(o, dt, sp);
    if (o.d.b === 'wk' && o.d.fly && !o.gone && paseo(o, sp)) return;
    if (o.madre) { if (o.madre.gone) o.madre = null; else { updHz0(o, dt, sp); o.x = o.madre.x + o.md; return; } } // la cría no se separa de la madre
    if (o.pat && !zenWalk() && !boss && !roofMode && !o.onPl && !o.gone) {
      const dx = o.x - dist; if (o.at || dx > 0) { o.tm += dt; if (PATRON[o.pat](o, dt, sp, dx, W - CX - 14)) return; o.tm -= dt; }
    }
    updHz0(o, dt, sp);
  };
}
