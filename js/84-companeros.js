'use strict';
/* ============ Compañeros: cada uno se mueve como el animal que es y tiene una ayuda propia ============
   Los dibujos y precios están en 20-pets.js (BUD, NAMES[7], COSTS[7]). moveBud y drawBud los llama 65-game.js.
   Todos juntan las monedas que les quedan cerca. En zen solo pasean. */
const BUD_AYUDA = [null,
  ['Baja en picada a buscar monedas que dejaste atrás.', 'Dives to fetch coins you left behind.', 'Mergulha para buscar moedas que ficaram para trás.'],
  ['Te trae las mejoras que se te escapan.', 'Brings you the power-ups you miss.', 'Traz as melhorias que escapam de você.'],
  ['Gira a tu alrededor y cada 6 segundos pica a un enemigo.', 'Circles you and stings an enemy every 6 seconds.', 'Gira ao seu redor e pica um inimigo a cada 6 segundos.'],
  ['Si te pegan, te esconde 1,5 segundos más.', 'If you get hit, hides you for 1.5 more seconds.', 'Se você for atingido, esconde você por mais 1,5 segundo.'],
  ['Va a los saltos y cada 5 segundos caza un volador con la lengua.', 'Hops along and catches a flyer with its tongue every 5 seconds.', 'Vai aos pulos e caça um voador com a língua a cada 5 segundos.'],
  ['Vuela alto y cada 9 segundos escupe una llama.', 'Flies high and spits a flame every 9 seconds.', 'Voa alto e cospe uma chama a cada 9 segundos.']
];
const budText = i => { const q = BUD_AYUDA[i]; return q ? words280(...q) : ''; };
let moveBud, drawBud;
{
  I18N.en['Ranita'] = 'Little frog'; I18N.pt['Ranita'] = 'Rãzinha'; I18N.en['Dragoncito'] = 'Little dragon'; I18N.pt['Dragoncito'] = 'Dragãozinho';
  const PAJARO = 1, MARIPOSA = 2, ABEJA = 3, FANTASMA = 4, RANA = 5, DRAGON = 6;
  // enemigo vencible más cercano dentro de una zona: dx hacia adelante, alto de la base entre h0 y h1
  const presa = (x0, x1, h0, h1) => { let m = null, md = 1e9; for (const o of objs) { if ((o.t !== 'hz' && o.t !== 'fall') || o.gone || o.hid || !o.d.k || o.d.then === 'coins') continue; /* los regalos que caen traen monedas: no se tocan */ const hb = hurtBox(o); if (!hb) continue; const dx = (o.x + (o.ox || 0) - dist) * face, h = hb[2] + hb[1] / 2; if (dx < x0 || dx > x1 || h < h0 || h > h1) continue; if (abs(dx) < md) { md = abs(dx); m = { o, x: o.x + (o.ox || 0), h }; } } return m; };
  const HOP = .52; // cuánto dura un salto de la rana, con su pausa
  moveBud = (dt, sp) => {
    const b = bud, i = save.wear[7] | 0, c = cat, zen = zenWalk(), u = clock; b.cd = max(0, (b.cd ?? 2) - dt);
    const va = (x, h, v) => { const k = min(1, dt * v); b.x += (x - b.x) * k; b.h += (h - b.h) * k; };
    if (i === PAJARO) { // planea arriba; si quedó una moneda atrás, baja en picada
      let m = b.meta; if (m && (m.gone || m.mag || (m.x - dist) * face < -70)) m = b.meta = null;
      if (!m && !zen && !b.cd) for (const o of objs) { if (o.t !== 'coin' || o.gone || o.mag) continue; const dx = (o.x - dist) * face; if (dx < -8 && dx > -52 && o.h < c.y + 90) { m = b.meta = o; break; } }
      if (m) { va(m.x, m.h, 13); if (abs(m.x - b.x) < 9 && abs(m.h - b.h) < 9) { collect(m); b.meta = null; b.cd = .3; } }
      else va(dist - face * 15, c.y + 33 + sin(u * 2.2) * 3, 4.5);
    } else if (i === MARIPOSA) { // revolotea en ochos
      va(dist - face * 16 + sin(u * 1.9) * 11, c.y + 23 + sin(u * 3.8) * 8, 5.5);
      if (!zen) for (const o of objs) if (o.t === 'item' && !o.gone && !o.gift) { const dx = (o.x - dist) * face; if (dx < 0 && dx > -46 && abs(o.h - b.h) < 46) { burst(o.x, o.h, ['#ff8fc0', '#ffd23a'], 6); collect(o); } }
    } else if (i === ABEJA) { // da vueltas alrededor del gato
      const a = u * 3.2; b.cy = (b.cy ?? c.y) + (c.y - (b.cy ?? c.y)) * min(1, dt * 9); b.x = dist + cos(a) * 25; b.h = b.cy + 12 + sin(a) * 12; b.izq = sin(a) > 0;
      if (!zen && !boss && !b.cd) { /* con jefe no: se gastaría lo que hay para patearle */ const m = presa(-20, 36, c.y - 10, c.y + 44); if (m && defeat(m.o, 'fire')) { b.cd = 6; burst(m.x, m.h, ['#ffd23a', '#fff'], 8); } }
    } else if (i === FANTASMA) va(dist - face * 19, c.y + 23 + sin(u * 1.5) * 11, 3.6); // sube y baja despacio
    else if (i === RANA) { // a los saltos por el piso
      b.piso = (b.piso ?? c.y) + ((c.gr || c.rescue > 0 ? c.y : min(b.piso ?? c.y, c.y)) - (b.piso ?? c.y)) * min(1, dt * 9); const q = (u % HOP) / HOP, s = q < .72 ? q / .72 : 0; b.aire = s > 0; b.x += (dist - face * 21 - b.x) * min(1, dt * 7); b.h = b.piso + 13 * 4 * s * (1 - s);
      if (b.leng) { b.leng.t -= dt; const o = b.leng.o; b.leng.x = o.x + (o.ox || 0); if (b.leng.t <= 0) { if (!o.gone) defeat(o, 'fire'); b.leng = null; } }
      else if (!zen && !boss && !b.cd) { const m = presa(-12, 78, c.y + 17, c.y + 70); if (m) { b.leng = { o: m.o, x: m.x, h: m.h, t: .16 }; b.cd = 5; sfx('throw'); } }
    } else if (i === DRAGON) { // vuela alto, apenas atrás, y escupe fuego hacia adelante
      va(dist - face * 7, c.y + 37 + sin(u * 2.6) * 4, 5); b.boca = max(0, (b.boca || 0) - dt);
      if (!zen && !b.cd && !boss) { const m = presa(34, 135, c.y - 12, c.y + 46); if (m) { fires.push({ x: b.x + 9 * face, h: b.h + 5, vx: face * (sp + 210), vy: 0, left: 175, hair: 1, draco: m.o }); b.cd = 9; b.boca = .25; sfx('fire'); } }
    }
    for (const f of fires) if (f.draco && !f.draco.gone) { /* la llama va corrigiendo hacia su blanco */ const o = f.draco, hb = hurtBox(o), d = (o.x + (o.ox || 0) - f.x) * face; if (hb && d > -4) f.vy = clamp((hb[2] + hb[1] / 2 - f.h) / max(.05, (d - 6) / abs(f.vx)), -420, 420); }
    if (!zen) for (const o of objs) if (o.t === 'coin' && !o.gone && abs(o.x - b.x) < 15 && abs(o.h - b.h) < 15) collect(o);
  };
  drawBud = (camX, cy) => {
    const b = bud, i = save.wear[7] | 0, x = b.x - camX, y = GY - b.h + cy + EY(b.x), f = i === RANA ? b.aire : i === PAJARO ? (b.meta ? 1 : fl(t * 7) % 2) : fl(t * (i === FANTASMA ? 3 : i === ABEJA ? 16 : i === MARIPOSA ? 7 : 6)) % 2;
    if (i === RANA && b.leng) { const lx = b.leng.x - camX, ly = GY - b.leng.h + cy + EY(b.leng.x), k = 1 - b.leng.t / .16, x0 = x + 6 * face, y0 = y - 5; L(x0, y0, x0 + (lx - x0) * k, y0 + (ly - y0) * k, '#ff7a9a', 2); }
    B(buddySpr(i, f), x, y, i === ABEJA ? !!b.izq : face < 0);
    if (i === DRAGON && b.boca > 0) EB(x + (face > 0 ? 8 : -13), y - 9, 5, 5, '#ffe94d');
  };
  const damage0 = damage;
  damage = function (pit, o) { const r = damage0(pit, o); if (r && !demo && state === 'run' && save.wear[7] === FANTASMA) bless = max(bless, 3); return r; };
}
