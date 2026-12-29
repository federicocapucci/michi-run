'use strict';
/* ============ Botones táctiles: un círculo suave con la flecha a la izquierda y un mini michi al lado ============
   Pedido de Fede: que no tapen el mapa, sin texto y en grises; el color, el marco y el movimiento aparecen solo al tocar.
   Cada botón lleva dos lienzos, quieto y encendido (el CSS muestra uno); «Deslizar» tiene un tercero, dorado, para entrar a un camino (body.entra).
   La zona que se toca es más grande que el dibujo. El mini michi es un dibujo propio: el del juego, achicado, sale borroso. */
{
  const css = document.createElement('style');
  css.textContent = `#controls{position:fixed;left:0;right:0;bottom:max(8px,env(safe-area-inset-bottom));padding:0 max(0px,env(safe-area-inset-right)) 0 max(0px,env(safe-area-inset-left));display:flex;justify-content:space-between;z-index:2;pointer-events:none}
#controls button,#controls.boss button{pointer-events:auto;touch-action:none;-webkit-tap-highlight-color:transparent;width:33.3%;height:auto;min-width:0;min-height:0;padding:12px 0 0;margin:0;border:0;border-radius:0;background:none;box-shadow:none;transform:none;filter:none}
#controls.boss button{width:20%}
#controls canvas{display:block;flex:none;pointer-events:none}
#controls .on,#controls .oro,#controls .ap .off,body.entra #controls #down .off,body.entra #controls #down.ap .oro{display:none}
#controls .ap .on,body.entra #controls #down:not(.ap) .oro{display:block}
@media(min-aspect-ratio:6/5){#controls{bottom:max(0px,calc(env(safe-area-inset-bottom) - 12px))}#controls button,#controls.boss button{width:auto;padding:0}#controls:not(.boss) #kick,#controls.boss #down{margin-left:auto}}`;
  document.head.append(css);

  const MINI = { // una letra por píxel: w pelo, o mancha, r pañuelo, k ojos
    up: ['..........w..w.', '.w........oowww', 'w.........okwkw', 'w........oowwww', '.wwwwwwwwrrrww.', '..wwoowwwwwww..', '..wwwwwwwwwwww.', '.ww.........ww.', 'ww.............'],
    down: ['...........w..w.', '...........oowww', 'w..oowwwwwwokwkw', '.wwwwwwwwwrrwwww', '..wwwwwwwwwwwwww'],
    kick: ['........w..w....', '.w......oowww...', 'w.......okwkw...', 'w......oowwww...', '.wwwwwwwrrrw....', '..wwoowwwwwwwwww', '..wwwwwwwwww.www', '..ww..ww........', '.ww....ww.......'] };
  const GRIS = { w: '#eeedf2', o: '#b4b3c0', r: '#8a899a', k: '#33313f' }, VIVO = { w: '#fff8e6', o: '#ffab4a', r: '#e8455a', k: '#2b1838' }, OSC = '#1c1a28';
  const TINTE = { up: '#f0b93a', down: '#4fa8e0', kick: '#e0607f', left: '#8a9ad0', right: '#8a9ad0' }, DIR = { up: 'up', down: 'down', kick: 'right', left: 'left', right: 'right' };
  const LADO = 42, MITAD = LADO / 2; // en píxeles del juego

  const mini = (k, vivo) => cache('miniMichi' + k + vivo, () => { const p = vivo ? VIVO : GRIS; return S(16, MINI[k].length, () => MINI[k].forEach((f, j) => [...f].forEach((c, i) => { if (p[c]) P(i, j, p[c]); })), { ol: OSC }); });
  const flecha = (d, c) => cache('flechaBoton' + d + c, () => { // punta de 7 y cola de 3
    const v = d === 'up' || d === 'down';
    return S(v ? 7 : 8, v ? 8 : 7, () => {
      for (let i = 0; i < 4; i++) { const a = 1 + i * 2, q = 3 - i; if (d === 'up') R(q, i, a, 1, c); if (d === 'down') R(q, 7 - i, a, 1, c); if (d === 'right') R(7 - i, q, 1, a, c); if (d === 'left') R(i, q, 1, a, c); }
      if (d === 'up') R(2, 4, 3, 4, c); if (d === 'down') R(2, 0, 3, 4, c); if (d === 'right') R(0, 2, 4, 3, c); if (d === 'left') R(4, 2, 4, 3, c);
    }, { ol: OSC });
  });
  // cuánto se corre el michi al tocar; u va de 0 a 1
  const PASO = { up: u => [0, -rd(5 * sin(u * PI))], down: u => [rd(3 * sin(u * PI)), 0], kick: u => [u < .25 ? -2 : u < .75 ? 2 : 0, 0] };

  function pinta(c, k, modo, u = 1) { // modo: 0 quieto, 1 encendido, 2 dorado
    const v = g, q = c.getContext('2d'), en = (s, x, y) => q.drawImage(s, rd(x - s.width / 2), rd(y - s.height / 2)), r = MINI[k] ? 17 : 14;
    const disco = (rr, col, a) => { q.globalAlpha = a; EB(MITAD - rr, MITAD - rr, rr * 2, rr * 2, col); q.globalAlpha = 1; };
    g = q; q.clearRect(0, 0, LADO, LADO);
    const tinte = modo === 2 ? '#ffbb36' : TINTE[k];
    if (modo) { // el marco es un disco blanco con el centro vaciado
      disco(r + 1, '#fff', 1); q.globalCompositeOperation = 'destination-out'; disco(r, '#fff', 1); q.globalCompositeOperation = 'destination-over'; disco(r, tinte, .74); disco(r + 4, tinte, .22); q.globalCompositeOperation = 'source-over';
    } else disco(r, OSC, W > H ? .42 : .28); // en horizontal quedan sobre el tránsito: un poco más oscuro
    q.globalAlpha = modo ? 1 : .76; const col = modo ? '#ffffff' : '#eeedf2';
    if (!MINI[k]) en(flecha(DIR[k], col), MITAD, MITAD);
    else { const [dx, dy] = modo === 1 ? PASO[k](u) : [0, 0]; en(flecha(DIR[k], col), MITAD - 10, MITAD); en(mini(k, modo ? 1 : 0), MITAD + 5 + dx, MITAD + dy); }
    q.globalAlpha = 1; g = v;
  }

  const quieta = matchMedia('(prefers-reduced-motion: reduce)'), IDS = ['left', 'right', 'down', 'kick', 'up'], dedo = new Map(), desde = {};
  for (const id of IDS) for (const m of id === 'down' ? ['off', 'on', 'oro'] : ['off', 'on']) { const c = mk(LADO, LADO); c.className = m; c.setAttribute('aria-hidden', 'true'); $(id).append(c); }
  const lienzo = (id, m) => $(id).querySelector('.' + m);

  function anima(id) {
    const t0 = desde[id] = performance.now();
    const paso = now => { if (desde[id] !== t0) return; const u = clamp((now - t0) / 280, 0, 1); pinta(lienzo(id, 'on'), id, 1, u); if (u < 1) requestAnimationFrame(paso); };
    if (MINI[id] && !quieta.matches) paso(t0);
  }
  const suelta = p => { const id = dedo.get(p); if (!id) return; dedo.delete(p); const t0 = desde[id]; setTimeout(() => { if (desde[id] === t0 && ![...dedo.values()].includes(id)) $(id).classList.remove('ap'); }, max(0, 150 - (performance.now() - t0))); }; // un toque muy corto también se llega a ver
  for (const id of IDS) $(id).addEventListener('pointerdown', e => { dedo.set(e.pointerId, id); $(id).classList.add('ap'); desde[id] = performance.now(); anima(id); });
  for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, e => suelta(e.pointerId), true);
  addEventListener('blur', () => { for (const p of [...dedo.keys()]) suelta(p); });

  // el mismo tamaño de píxel que el juego; en pantallas grandes, una fracción exacta para que no queden enormes; nunca menos de 1,5
  let ultima = '';
  function ajusta() {
    const e = C.getBoundingClientRect().width / W; if (!(e > 0)) return; const px = e > 3.2 ? e / ce(e / 3.2) : max(1.5, e), clave = px.toFixed(3) + (W > H); if (clave === ultima) return; ultima = clave;
    for (const id of IDS) for (const c of $(id).children) { c.style.width = c.style.height = LADO * px + 'px'; pinta(c, id, { off: 0, on: 1, oro: 2 }[c.className]); }
  }
  const luego = () => requestAnimationFrame(ajusta); addEventListener('resize', luego); if (window.ResizeObserver) new ResizeObserver(luego).observe(C); ajusta();
}
