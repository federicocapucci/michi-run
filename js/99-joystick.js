'use strict';
/* ============ Con qué se está jugando (táctil, teclado o control) y soporte para controles tipo Xbox ============
   dispositivo: 'tactil' | 'teclado' | 'pad'. Arranca según la pantalla y cambia solo con lo último que se usó.
   Los botones táctiles se ven únicamente en 'tactil'; la guía y el cartel del jefe muestran las teclas o los botones que correspondan.
   Control: A salta · X patea · palanca o cruceta abajo desliza · Start pausa. En los menús: palanca o cruceta mueve, A elige, B vuelve. */
const pantallaTactil = matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 0 && !matchMedia('(any-pointer: fine)').matches);
let dispositivo = '';
const usa = d => { if (d === dispositivo) return; dispositivo = d; document.body.classList.toggle('tactil', d === 'tactil'); $('enter').textContent = d === 'tactil' ? 'Toca aquí' : 'Empezar'; };
// cómo se muestra una tecla en la guía: [texto, color]. Con el control, A verde y X azul como en el de Xbox
const teclaDe = q => dispositivo === 'pad' ? (q === '↑' ? ['A', '#7ddc6a'] : q === '→' || q === 'X' ? ['X', '#6ab8ff'] : [q, CREAM]) : [q, CREAM];
// botón redondo, de 11 píxeles para que la letra (de 3 × 5) quede en el centro exacto; cx = columna del medio, y = donde empieza la letra
const botonPad = (letra, color, cx, y, on) => { EB(cx - 6, y - 4, 13, 13, INK); EB(cx - 5, y - 3, 11, 11, on ? dk(color, .12) : color); R(cx - 1, y - 2, 3, 1, lt(color, .5)); txt(letra, cx, y, INK, 1, .5); };
{
  const css = document.createElement('style');
  css.textContent = `body:not(.tactil) #controls{display:none!important}
body.entra #controls #down{background:#ffbb36;color:#2b1838;box-shadow:0 0 0 3px #fff4d8}
#padAviso{position:fixed;left:50%;top:max(12px,env(safe-area-inset-top));transform:translateX(-50%);z-index:60;max-width:92vw;padding:9px 14px;border:2px solid #ffbb36;background:#2b1838;color:#fff4d8;font:700 14px/1.3 system-ui;text-align:center;pointer-events:none}`;
  document.head.append(css);
  usa(pantallaTactil ? 'tactil' : 'teclado');
  document.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || e.pointerType === 'pen') usa('tactil'); else if (!pantallaTactil) usa('teclado'); }, true);
  document.addEventListener('keydown', e => { if (e.isTrusted && state === 'run' && !e.ctrlKey && !e.metaKey && !e.altKey) usa('teclado'); }, true); // en los menús no: en un celular, escribir un nombre también son teclas

  const aviso = document.createElement('div'); aviso.id = 'padAviso'; aviso.hidden = true; aviso.setAttribute('role', 'status'); document.body.append(aviso); let avisoT = 0;
  const avisa = s => { aviso.textContent = s; aviso.hidden = false; clearTimeout(avisoT); avisoT = setTimeout(() => { aviso.hidden = true; }, 4200); };

  const pads = () => { try { return [...(navigator.getGamepads?.() || [])].filter(p => p && p.connected); } catch { return []; } };
  const NADA = { a: 0, b: 0, x: 0, start: 0, iz: 0, de: 0, ar: 0, ab: 0 }; let ant = { ...NADA }, andando = false, rep = 0, repDir = '';
  // si hay más de un control, valen todos. Para soltar la palanca hay que volver más al centro que para activarla: así no titila en el borde
  const lee = l => {
    const n = { ...NADA };
    for (const p of l) {
      const b = i => p.buttons[i]?.pressed ? 1 : 0, x = p.axes[0] || 0, y = p.axes[1] || 0, eje = (v, k) => v > (ant[k] ? .35 : .55) ? 1 : 0;
      n.a |= b(0); n.b |= b(1); n.x |= b(2); n.start |= b(9);
      n.ar |= b(12) | eje(-y, 'ar'); n.ab |= b(13) | eje(y, 'ab'); n.iz |= b(14) | eje(-x, 'iz'); n.de |= b(15) | eje(x, 'de');
    }
    return n;
  };
  // en los menús, el control aprieta las mismas teclas que ya entiende 99-teclado.js
  const tecla = (key, repeat = false) => { const o = { key, repeat, bubbles: true, cancelable: true }, d = state === 'over' && overT > 0 ? document.body : document.activeElement || document.body; /* mientras cae el resumen no hay botones que valgan */ d.dispatchEvent(new KeyboardEvent('keydown', o)); d.dispatchEvent(new KeyboardEvent('keyup', o)); };
  const suelta = () => { if (ant.a) releaseJump(); releaseDown('pad'); if (ant.iz) inL = 0; if (ant.de) inR = 0; };
  const DIRS = { iz: 'ArrowLeft', de: 'ArrowRight', ar: 'ArrowUp', ab: 'ArrowDown' };
  function mira(now) {
    const l = pads(); if (!l.length) { suelta(); ant = { ...NADA }; andando = false; return; }
    requestAnimationFrame(mira);
    const n = document.hasFocus() ? lee(l) : { ...NADA }, baja = k => n[k] && !ant[k], sube = k => !n[k] && ant[k]; // con la ventana en segundo plano no se juega
    if (Object.keys(n).some(baja)) { usa('pad'); wake(); if (!band) musicSync(); }
    if (sube('a')) releaseJump(); if (sube('ab')) releaseDown('pad'); if (sube('iz')) inL = 0; if (sube('de')) inR = 0;
    const antes = ant; ant = n; const toca = k => n[k] && !antes[k];
    if (state === 'run') {
      repDir = '';
      if (toca('start')) { mode('pause'); return; }
      if (n.iz) inL = 1; if (n.de) inR = 1; // solo mueven en la pelea con un jefe
      if (toca('ab')) doSlide('pad'); if (toca('x')) doKick(); if (toca('a')) doJump();
      return;
    }
    if (toca('start')) { if ($('quitDialog').open) return; if (state === 'pause') tecla('p'); else if (state === 'cover') tecla(' '); else if (state === 'over' && overT > 0) tecla(' '); else if (state !== 'pick' && !document.querySelector('.sheet:not([hidden])')) $('play').click(); return; }
    if (toca('b')) { if ($('quitDialog').open) $('quitCancel').click(); else tecla('Escape'); return; }
    if (toca('a')) {
      const s = document.activeElement; // una lista desplegable no se abre con teclas simuladas: A pasa a la opción siguiente
      if (s?.tagName === 'SELECT') { s.selectedIndex = (s.selectedIndex + 1) % s.options.length; for (const q of ['input', 'change']) s.dispatchEvent(new Event(q, { bubbles: true })); sfx('ui'); }
      else tecla(' ');
      return;
    }
    const d = Object.keys(DIRS).find(toca) || (repDir && n[repDir] ? repDir : '');
    if (!d) { repDir = ''; return; }
    if (d !== repDir) { repDir = d; rep = now + 380; tecla(DIRS[d]); } else if (now >= rep) { rep = now + 120; tecla(DIRS[d], true); }
  }
  const arranca = () => { if (!andando && pads().length) { andando = true; requestAnimationFrame(mira); } };
  addEventListener('gamepadconnected', () => { arranca(); avisa(words280('Control conectado · A salta · X patea · ↓ desliza', 'Controller connected · A jumps · X kicks · ↓ slides', 'Controle conectado · A pula · X chuta · ↓ desliza')); });
  addEventListener('gamepaddisconnected', () => { if (dispositivo === 'pad' && !pads().length) { usa(pantallaTactil ? 'tactil' : 'teclado'); if (state === 'run') mode('pause'); avisa(words280('Se desconectó el control', 'Controller disconnected', 'O controle foi desconectado')); } });
  arranca();

  const rumble0 = rumble;
  rumble = function (ms) { if (dispositivo !== 'pad') return rumble0(ms); if (save.rumble) for (const p of pads()) try { p.vibrationActuator?.playEffect('dual-rumble', { duration: ms * 4, strongMagnitude: .5, weakMagnitude: .5 })?.catch?.(() => { }); } catch { } };
}
