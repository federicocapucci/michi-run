'use strict';
/* ============ Menús con el teclado ============
   Flechas: moverse al botón más cercano en esa dirección · Espacio (o Enter): elegir · Esc: pausa, o volver atrás.
   Sirve para cualquier pantalla: busca los botones que se ven en ese momento, sin una lista fija. */
{
  const ELEGIBLES = 'button,a[href],select,summary,input,textarea,[role="button"][tabindex]', recuerdo = new WeakMap(); // recuerdo: qué estaba elegido en cada pantalla
  let ultRect = null, ultRaiz = null, conTeclas = false, listaAbierta = false;
  for (const q of ['change', 'focusout']) document.addEventListener(q, () => { listaAbierta = false; }, true);
  const css = document.createElement('style');
  css.textContent = `.elegido{outline:3px solid #fff4d8!important;outline-offset:2px!important;filter:brightness(1.25) drop-shadow(0 0 7px #ffbb36)}
.sheet .elegido{outline-offset:-3px!important;filter:brightness(1.2)}
:is(#main,#cover,#quitDialog,#shopExit) .elegido,.elegido:is(#backCover,#quitRun,#buy,#cancel,#codeCopy,#codeLoad,#clearAll,#wipe){outline-offset:-8px!important;filter:brightness(1.45)!important}`; // estos tienen el marco recortado: el resaltado va por dentro
  const marcar = e => { document.querySelectorAll('.elegido').forEach(q => { if (q !== e) q.classList.remove('elegido'); }); if (e) e.classList.add('elegido'); };
  document.head.append(css);

  const menu = () => state !== 'run' && state !== 'pick';
  const raiz = () => { // la ventana que está adelante de todo
    if ($('quitDialog').open) return $('quitDialog');
    const s = [...document.querySelectorAll('.sheet')].filter(e => !e.hidden && e.id !== 'cards').map((e, i) => ({ e, z: (parseInt(getComputedStyle(e).zIndex) || 0) * 1000 + i })).sort((a, b) => b.z - a.z);
    return s.length ? s[0].e : document.body;
  };
  const visibles = r => [...r.querySelectorAll(ELEGIBLES)].filter(e => {
    if (e.disabled || e.closest('#controls')) return false; const q = e.getBoundingClientRect(); if (q.width < 4 || q.height < 4 || getComputedStyle(e).visibility === 'hidden') return false;
    const x = q.left + q.width / 2, y = q.top + q.height / 2; if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return r !== document.body; // fuera de la vista: solo cuenta si se llega deslizando
    const p = document.elementFromPoint(x, y); return !p || e.contains(p) || p.contains(e) || r !== document.body; // tapado por otra cosa: no
  });
  const cerrar = e => /^close|^cancel$/.test(e.id);
  const inicial = (r, l) => { const m = recuerdo.get(r); if (m && l.includes(m)) return m; return (r === document.body && l.find(e => e.id === 'play' || e.id === 'enter')) || l.find(e => e.id === 'cancel') || l.find(e => !cerrar(e) && !/^tap/.test(e.id)) || l[0]; };
  const deTrivia = l => l.find(e => e.closest('.quizPage')); // en la trivia, la pregunta va antes que las pestañas
  const elegir = (e, r) => { if (!e) return; e.focus({ preventScroll: true }); marcar(e); e.scrollIntoView({ block: 'nearest', inline: 'nearest' }); ultRect = e.getBoundingClientRect(); ultRaiz = r; recuerdo.set(r, e); };
  // el más cercano hacia ese lado: pesa la distancia y, más todavía, lo que se corre de la línea
  const vecino = (a, l, yo, dx, dy) => {
    let mejor = null, menor = 1e9; const ax = a.left + a.width / 2, ay = a.top + a.height / 2;
    for (const e of l) { if (e === yo) continue; const b = e.getBoundingClientRect(), bx = b.left + b.width / 2, by = b.top + b.height / 2;
      const av = dx ? (bx - ax) * dx : (by - ay) * dy, hueco = dx ? (dx > 0 ? b.left - a.right : a.left - b.right) : dy > 0 ? b.top - a.bottom : a.top - b.bottom; if (av < 4 || hueco < -Math.min(dx ? a.width : a.height, dx ? b.width : b.height) * .5) continue;
      const lado = dx ? Math.max(0, b.top - a.bottom, a.top - b.bottom) : Math.max(0, b.left - a.right, a.left - b.right), centro = dx ? Math.abs(by - ay) : Math.abs(bx - ax); if (dx && lado > a.height) continue;
      const n = Math.max(0, hueco) + lado * 2.5 + centro * .3; if (n < menor) { menor = n; mejor = e; } }
    return mejor;
  };
  const DIR = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return; conTeclas = true; const d = DIR[e.key], tag = e.target?.tagName; if (!d && e.key !== ' ' && e.key !== 'Enter' && e.key !== 'Escape') return;
    if (guiaOn && state === 'run' && (d || e.key === 'Enter')) { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) cierraGuia(); return; } // con la guía a la vista, Enter y las cuatro flechas también arrancan
    if (!menu() || (state === 'over' && overT > 0)) { if (e.key === 'Enter' && e.repeat) e.preventDefault(); if (e.key === 'Escape') setTimeout(enfoca, 40); return; }
    const escribe = tag === 'TEXTAREA' || (tag === 'INPUT' && !/button|checkbox|radio/.test(e.target.type)), lista = tag === 'SELECT';
    if (lista && listaAbierta) { if (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ') listaAbierta = false; return; } // con la lista desplegada, las teclas son de la lista
    if (lista && (e.key === ' ' || e.key === 'Enter')) { listaAbierta = true; e.preventDefault(); e.stopImmediatePropagation(); try { e.target.showPicker(); } catch { listaAbierta = false; } return; }
    if ((escribe || lista) && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); e.target.blur(); marcar(null); [...raiz().querySelectorAll('header button')].find(cerrar)?.click(); setTimeout(enfoca, 40); return; } // desde un cuadro de texto, Esc también cierra
    if (escribe && !(d && (d[1] || !e.target.value))) return; // escribiendo: arriba y abajo salen del cuadro; los costados mueven el cursor
    if (e.key === 'Enter' && e.repeat && !escribe) { e.preventDefault(); return; } // una pulsación, un botón
    if (d) {
      const r = raiz(), l = visibles(r), yo = document.activeElement; e.preventDefault(); e.stopImmediatePropagation(); if (!l.length) return;
      if (!l.includes(yo)) { // nada elegido (o la lista se volvió a dibujar): retoma por donde estaba
        const q = ultRaiz === r && !recuerdo.get(r)?.isConnected && ultRect; let c = null, m = 1e9; if (q) for (const b of l) { const w = b.getBoundingClientRect(), n = Math.hypot(w.left - q.left, w.top - q.top); if (n < m) { m = n; c = b; } } elegir(deTrivia(l) || c || inicial(r, l), r); return;
      }
      const v = vecino(yo.getBoundingClientRect(), l, yo, d[0], d[1]); if (v) { elegir(v, r); if (!e.repeat) sfx('ui'); }
      else if (d[1]) { let p = yo.parentElement; while (p && p !== document.body && p.scrollHeight <= p.clientHeight + 2) p = p.parentElement; if (!p || p === document.body) p = r === document.body ? null : [...r.querySelectorAll('*')].find(q => q.scrollHeight > q.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(q).overflowY)); if (p) p.scrollBy({ top: d[1] * 90 }); }
      return;
    }
    if (e.key === ' ' && state !== 'cover') {
      const r = raiz(), l = visibles(r), yo = document.activeElement; if (l.includes(yo)) { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) { ultRect = yo.getBoundingClientRect(); ultRaiz = r; recuerdo.set(r, yo); yo.click(); setTimeout(enfoca, 40); } return; }
      if (r !== document.body) { e.preventDefault(); e.stopImmediatePropagation(); elegir(inicial(r, l), r); return; } // sin nada elegido en el menú principal, Espacio sigue siendo jugar
    }
    setTimeout(enfoca, 40);
  }, true);
  // al abrir o cerrar una pantalla con el teclado, deja algo elegido
  function enfoca() {
    if (!conTeclas || !menu() || state === 'cover' || (state === 'over' && overT > 0)) return; const r = raiz(), l = visibles(r); if (!l.length || l.includes(document.activeElement)) return;
    if (deTrivia(l)) return elegir(deTrivia(l), r);
    if (ultRaiz === r && ultRect && !recuerdo.get(r)?.isConnected) { let c = null, m = 1e9; for (const b of l) { const w = b.getBoundingClientRect(), n = Math.hypot(w.left - ultRect.left, w.top - ultRect.top); if (n < m) { m = n; c = b; } } elegir(c, r); } else elegir(inicial(r, l), r);
  }
  const conMouse = () => { conTeclas = false; marcar(null); };
  document.addEventListener('pointerdown', conMouse, true);

  // En pantalla completa el navegador usa Esc para salir y el juego no se entera: al salir, pausa.
  let salidaPropia = 0; document.addEventListener('click', e => { if (e.target.closest?.('#full')) salidaPropia = performance.now(); }, true);
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && state === 'run' && performance.now() - salidaPropia > 1500) { mode('pause'); conTeclas = true; setTimeout(enfoca, 60); } });
}
