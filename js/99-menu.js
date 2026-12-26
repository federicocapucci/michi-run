'use strict';
/* ============ Menú corto del celular (pedido de Fede: menos botones) ============
   En pantalla táctil, el menú principal queda con Jugar, Tiendita y Pasaporte (body.corto). Lo demás se mudó:
   modos y desafíos, a la ventana que abre Jugar; Portada y pantalla completa, a Opciones; Marcas, al pasaporte.
   Jugar: un toque abre la ventana. Mantenerlo apretado lo llena de dorado y a los 2 segundos arranca la Vuelta al mundo.
   En PC, en la pausa y al terminar una partida, todo sigue como siempre. */
{
  const MANTENER = 2000, jugar = $('play'), corto = () => document.body.classList.contains('corto');
  const css = document.createElement('style');
  css.textContent = `.corto :is(#modesBtn,#dailyBtn),.corto:is(body)>#backCover,.corto :is(#record,#full){display:none!important}
.corto #main #play{touch-action:none;-webkit-touch-callout:none;overflow:hidden}
#play .carga{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:inherit;padding:inherit;pointer-events:none;background:linear-gradient(#ffe07a 0 4px,#ffc02f 4px calc(100% - 7px),#e98a30 calc(100% - 7px));color:#3a1d33;text-shadow:none;clip-path:inset(0 calc(100% - var(--p,0px)) 0 0)}
#main #play .carga svg{color:#3a1d33;filter:none}
@media(max-width:600px){.corto #main #menuRow{grid-template-columns:1fr 1fr}}
@media(min-width:601px){.corto #main #menuRow{display:flex;justify-content:center;width:auto}.corto #main #menuRow button{flex:0 0 auto;width:auto;min-width:150px}}
.corto #bookTabs button{flex-basis:22%}
#hoyModos{display:grid;gap:5px;width:100%;padding:9px 12px 12px;text-align:left;font-size:13px;align-content:start;justify-items:stretch;height:auto}#hoyModos b{color:#ffe28c;font-size:15px;text-align:center}
#hoyModos span{display:flex;justify-content:space-between;gap:12px;line-height:1.25}#hoyModos i{font-style:normal;color:#9ff0d8;white-space:nowrap}#hoyModos .ya{color:#b9a6d3}
#pistaJugar{color:#eddffc;text-align:center;font-size:12px}#modes article:has(#modeList.pick) :is(#hoyModos,#pistaJugar){display:none}
@media(max-height:480px) and (min-width:560px){.corto #modes article:has(#hoyModos):not(:has(#modeList.pick)){display:grid;width:min(96vw,760px);grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);grid-template-rows:auto auto minmax(0,1fr);column-gap:12px}
.corto #modes article:has(#hoyModos):not(:has(#modeList.pick))>header{grid-column:1/-1}.corto #modes article:not(:has(#modeList.pick))>#modeList{grid-column:2;grid-row:2/span 2;min-height:0}.corto #main:not(.results){top:60%}#pistaJugar{align-self:start}}`;
  document.head.append(css);

  /* ---- qué menú toca: se decide al entrar, así no cambia debajo del dedo ---- */
  const mode0 = mode;
  mode = function (...q) {
    const r = mode0(...q), si = state === 'home' && dispositivo === 'tactil'; suelta(); traga = 0; document.body.classList.toggle('corto', si);
    if (si) { jugar.innerHTML = icon('M5 2v20l16-10z') + 'JUGAR'; ubicaAviso(); } // sin el nombre del modo: se elige después
    return r;
  };

  /* ---- la ventana de Jugar: desafíos de hoy arriba y los modos abajo ---- */
  const hoy = document.createElement('button'), pista = document.createElement('small'); hoy.id = 'hoyModos'; pista.id = 'pistaJugar';
  function pintaHoy() {
    const D = dailyRoll(), b = document.createElement('b'); b.textContent = 'Desafíos de hoy · ' + D.tasks.filter(q => q.done).length + ' / 3'; hoy.replaceChildren(b);
    for (const k of D.tasks) {
      const s = document.createElement('span'), n = document.createElement('em'), i = document.createElement('i'); n.style.fontStyle = 'normal'; s.className = k.done ? 'ya' : '';
      n.textContent = DTASK[k.i][1].replace('N', k.goal); i.textContent = k.done ? '✓' : min(k.goal, dailyProg(k)) + ' / ' + k.goal; s.append(n, i); hoy.append(s);
    }
  }
  hoy.onclick = () => { sfx('ui'); openDaily(); };
  const modos0 = openModes;
  openModes = function () {
    modos0(); if (!corto()) { hoy.remove(); pista.remove(); return; }
    dailyCheck(); pintaHoy(); $('modesName').textContent = words280('¿Qué jugamos?', 'What shall we play?', 'O que vamos jogar?');
    pista.textContent = words280('Mantené apretado Jugar para arrancar directo.', 'Hold Play to start right away.', 'Segure Jogar para começar direto.');
    $('modeList').before(hoy, pista); $('modeList').scrollTop = 0;
  };

  /* ---- mantener apretado ---- */
  let dedo = null, carga = null, traga = 0, espera = 0; // traga: hasta cuándo se ignora el clic que deja un toque ya resuelto
  function suelta() { if (dedo) cancelAnimationFrame(dedo.raf); dedo = null; carga?.remove(); carga = null; }
  function abre() { clearTimeout(espera); espera = 0; if (state !== 'home' || !$('modes').hidden) return; wake(); sfx('ui'); openModes(); }
  function llena(now) {
    if (!dedo) return; const p = Math.min(1, (now - dedo.t) / MANTENER); carga.style.setProperty('--p', Math.round(jugar.offsetWidth * p / 4) * 4 + 'px'); // de a 4 px, como el resto del dibujo
    if (p < 1) { dedo.raf = requestAnimationFrame(llena); return; }
    suelta(); rumble(12); startMode('tour');
  }
  jugar.addEventListener('pointerdown', e => {
    if (!corto() || dedo || e.button) return; traga = 0; carga = document.createElement('span'); carga.className = 'carga'; carga.setAttribute('aria-hidden', 'true');
    for (const n of jugar.childNodes) carga.append(n.cloneNode(true)); jugar.append(carga); dedo = { id: e.pointerId, t: performance.now(), raf: requestAnimationFrame(llena) };
  });
  addEventListener('pointerdown', () => { if (!dedo) traga = 0; }, true); // un toque nuevo siempre vale
  addEventListener('pointermove', e => { // correr el dedo afuera del botón lo cancela
    if (!dedo || e.pointerId !== dedo.id) return; const r = jugar.getBoundingClientRect(), m = 14;
    if (e.clientX < r.left - m || e.clientX > r.right + m || e.clientY < r.top - m || e.clientY > r.bottom + m) { suelta(); traga = Infinity; }
  });
  addEventListener('pointerup', e => { if (traga) traga = performance.now() + 400; if (!dedo || e.pointerId !== dedo.id) return; suelta(); clearTimeout(espera); espera = setTimeout(abre, 120); }); // tras un toque largo, algunos celulares no mandan el clic
  addEventListener('pointercancel', e => { traga = 0; if (dedo && e.pointerId === dedo.id) suelta(); });
  addEventListener('blur', suelta); document.addEventListener('visibilitychange', () => { if (document.hidden) suelta(); });
  jugar.addEventListener('contextmenu', e => { if (corto()) e.preventDefault(); });
  // desde el documento, porque boot() asigna $('play').onclick después de cargar este archivo
  document.addEventListener('click', e => { if (!corto() || !jugar.contains(e.target)) return; e.preventDefault(); e.stopPropagation(); if (performance.now() >= traga) abre(); }, true);

  /* ---- lo que se mudó: a Opciones y al pasaporte ---- */
  const portada = document.createElement('button'), pantalla = document.createElement('button');
  portada.onclick = () => { $('options').hidden = true; sfx('ui'); goCover(); }; pantalla.onclick = () => { $('full').click(); };
  const rotulos = () => { portada.textContent = words280('← Portada', '← Title', '← Capa'); pantalla.textContent = '⛶ ' + (document.fullscreenElement ? words280('Salir de pantalla completa', 'Exit full screen', 'Sair da tela cheia') : words280('Pantalla completa', 'Full screen', 'Tela cheia')); };
  document.addEventListener('fullscreenchange', rotulos);
  const opts0 = optLabels;
  optLabels = function () { opts0(); if (!corto()) { portada.remove(); pantalla.remove(); return; } rotulos(); if (document.fullscreenEnabled) $('guiaBtn').after(pantalla, portada); else $('guiaBtn').after(portada); };
  const tabs0 = bookTabs; let volver = false;
  bookTabs = function (n) { tabs0(n); if (!corto()) return; const b = document.createElement('button'); b.textContent = 'Marcas'; b.onclick = () => { sfx('ui'); volver = true; $('passportBook').hidden = true; stats(true); }; $('bookTabs').append(b); };
  $('closeScores').addEventListener('click', () => { if (volver && state === 'home') bookCities(); volver = false; });
}
