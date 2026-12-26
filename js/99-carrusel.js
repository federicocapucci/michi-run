'use strict';
/* ============ Mascotas en la tienda: tarjetas que se deslizan ============
   Amigos, Razas y Compañeros (pestañas 0, 5 y 7). La tarjeta lleva solo dibujo, nombre y precio; lo que hace y el botón van
   una sola vez, abajo, para la que está en el centro. Deslizar solo muestra: no compra ni cambia nada hasta tocar el botón. */
{
  const css = document.createElement('style'); css.textContent = `
#store #items.carrusel{--w:156px;display:flex;gap:10px;overflow-x:auto;overflow-y:hidden;flex:none;min-height:0;padding:4px calc(50% - var(--w)/2) 8px;scroll-snap-type:x mandatory;scrollbar-width:none;touch-action:pan-x pan-y;overscroll-behavior-x:contain}
#store #items.carrusel::-webkit-scrollbar{display:none}
#store #items.carrusel>button{flex:0 0 var(--w);width:var(--w);min-width:0;height:184px;display:flex;flex-direction:column;justify-content:flex-end;gap:5px;padding:6px 6px 12px;font-size:16px;scroll-snap-align:center;touch-action:pan-x pan-y;opacity:.6}
#store #items.carrusel>button.poor{filter:none}
#store #items.carrusel>button.centro{opacity:1;box-shadow:inset 0 0 0 3px #fff4d8}
#store #items.carrusel>button canvas{width:auto!important;max-width:none;align-self:center;margin:-60px;margin-bottom:0;image-rendering:pixelated;pointer-events:none}
#store #items.carrusel>button small{min-height:18px;display:flex;align-items:center;justify-content:center;gap:3px;font-size:14px}
#ficha{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;gap:6px 8px;align-items:center;text-align:center;flex:none}
#ficha[hidden]{display:none}
#ficha p{margin:0;min-height:50px;display:grid;align-content:center;gap:3px;font-size:14px;line-height:1.3;color:#9ff0d8}
#ficha p i{font-style:normal;font-size:12px;color:#c9b8e6}
#ficha .paso{min-height:48px;padding:0;font-size:22px}#ficha .paso[aria-disabled=true]{opacity:.35}
#ficha #usar{grid-column:1/-1;min-height:48px;display:flex;align-items:center;justify-content:center;gap:5px;font-size:16px}
#ficha #usar:not([aria-disabled=true]) svg path{fill:#7a3414}
#ficha #usar[aria-disabled=true]{background:#352948;color:#e1d6f2;box-shadow:none;border-color:#726284}
#store.conCarrusel #buy,#store.conCarrusel #notice{display:none}#store.conCarrusel.sinGuardar #notice{display:block}
@media(max-height:700px){#store #items.carrusel{--w:124px}#store #items.carrusel>button{height:142px;font-size:14px}#ficha .paso,#ficha #usar{min-height:44px}}
@media(max-height:480px) and (min-width:520px){#store.conCarrusel article{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:3px 10px;align-content:start;padding-block:5px}#store.conCarrusel article>*{grid-column:1/-1;margin-bottom:0}#store.conCarrusel #shopTop{display:none}
 #store.conCarrusel #items{grid-column:1;padding-block:2px}#store.conCarrusel #ficha{grid-column:2}}`;
  document.head.append(css);

  const tienda = $('store'), lista = $('items'), ficha = document.createElement('div'); ficha.id = 'ficha'; ficha.hidden = true;
  ficha.innerHTML = '<button type="button" class="paso">‹</button><p aria-live="polite"></p><button type="button" class="paso">›</button><button type="button" id="usar" class="gold"></button>';
  lista.after(ficha);
  const [antes, texto, despues, usar] = ficha.children;
  let foco = 0, clave = '', datos = [], irA = -1, irT = 0;
  const chico = () => innerHeight <= 700, en = () => [0, 5, 7].includes(tab);

  function muestra(i) { // la del centro: la prueba el gato del mostrador y abajo se explica
    const q = datos[i]; if (!q) return; foco = i; [...lista.children].forEach((b, k) => b.classList.toggle('centro', k === i));
    let que = '', boton = '', no = true; pendingWear = null;
    if (q.cerrada) { q.toca(); que = $('notice').textContent; boton = '🔒 ' + words280('Sin descubrir', 'Undiscovered', 'Não descoberto'); }
    else {
      const w = save.wear.slice(); if (tab === 5) w[5] = i; else { w[tab] = i; w[5] = null; } if (!q.uso) pendingWear = w;
      que = tab === 0 ? perkText(i) : tab === 5 ? words280('Cambia cómo se ve, no su habilidad.', 'Changes the look, not the ability.', 'Muda o visual, não a habilidade.') : i ? budText(i) : words280('Todos juntan las monedas que les quedan cerca. Además, cada uno ayuda a su manera.', 'They all pick up nearby coins. Each one also helps in its own way.', 'Todos juntam as moedas próximas. Além disso, cada um ajuda do seu jeito.');
      const falta = q.costo - save.money; no = q.uso || (!q.mia && falta > 0);
      boton = q.uso ? '✓ ' + words280('En uso', 'In use', 'Em uso') : q.mia ? words280('Usar', 'Use', 'Usar') : falta > 0 ? words280('Te faltan ', 'You need ', 'Faltam ') + coinI + falta : words280('Comprar por ', 'Buy for ', 'Comprar por ') + coinI + q.costo;
    }
    const s = document.createElement('span'), n = document.createElement('i'); s.textContent = que; n.textContent = (i + 1) + ' / ' + datos.length; texto.replaceChildren(s, n);
    usar.innerHTML = boton; usar.setAttribute('aria-label', q.nombre + ' · ' + usar.textContent); usar.setAttribute('aria-disabled', no); antes.setAttribute('aria-disabled', !i); despues.setAttribute('aria-disabled', i === datos.length - 1);
  }
  const lugar = b => { const a = b.getBoundingClientRect(), c = lista.getBoundingClientRect(); return lista.scrollLeft + a.left + a.width / 2 - c.left - c.width / 2; };
  const espera = ms => { clearTimeout(irT); irT = setTimeout(() => { if (irA >= 0) { const b = lista.children[irA]; irA = -1; if (b) lista.scrollTo({ left: lugar(b), behavior: 'instant' }); } }, ms); }; // si el deslizado se cortó a mitad de camino, llega igual
  function ve(i, suave) { i = clamp(i, 0, datos.length - 1); const b = lista.children[i]; if (!b) return; irA = i; espera(500); lista.scrollTo({ left: lugar(b), behavior: suave && !matchMedia('(prefers-reduced-motion:reduce)').matches ? 'smooth' : 'instant' }); muestra(i); }
  const paso = d => { if (datos[foco + d]) { sfx('ui'); ve(foco + d, true); } };
  antes.onclick = () => paso(-1); despues.onclick = () => paso(1);
  usar.onclick = () => { const q = datos[foco]; if (!q || q.cerrada || q.uso || shopClosing) return; q.toca(); if (!q.mia && save.money >= q.costo) $('buy').onclick(); };

  lista.addEventListener('scroll', () => {
    if (!lista.classList.contains('carrusel')) return; let m = 0, d = 1e9; [...lista.children].forEach((b, k) => { const n = Math.abs(lugar(b) - lista.scrollLeft); if (n < d) { d = n; m = k; } });
    if (irA >= 0) { if (m === irA && d < 2) irA = -1; else espera(250); return; } // yendo a una elegida: las del camino no cuentan
    if (m !== foco) muestra(m);
  }, { passive: true });
  for (const e of ['pointerdown', 'wheel']) lista.addEventListener(e, () => { irA = -1; }, { passive: true });
  addEventListener('keydown', () => { if (!tienda.hidden) setTimeout(() => { const i = [...lista.children].indexOf(document.activeElement); if (i >= 0 && i !== foco && lista.classList.contains('carrusel')) ve(i, true); }); }, true); // con flechas, Tab o control, la elegida va al centro
  let rueda = 0; lista.addEventListener('wheel', e => { if (!lista.classList.contains('carrusel') || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; e.preventDefault(); const a = performance.now(); if (a - rueda < 140) return; rueda = a; paso(e.deltaY > 0 ? 1 : -1); }, { passive: false });
  addEventListener('resize', () => { if (!tienda.hidden && lista.classList.contains('carrusel')) { talla(); ve(foco); } });
  const talla = () => { for (const c of lista.querySelectorAll('canvas')) { const k = chico() ? 1 : 1.5; c.style.setProperty('height', c.height * k + 'px', 'important'); } }; // 4 o 6 píxeles enteros por cada píxel del dibujo

  const store0 = store;
  store = function () {
    store0(); const si = en(); lista.classList.toggle('carrusel', si); tienda.classList.toggle('conCarrusel', si); tienda.classList.toggle('sinGuardar', !local); ficha.hidden = !si; if (!si) { clave = ''; return; }
    const an = save.wear[0], costos = tab === 5 ? BREED_COST : COSTS[tab]; datos = [...lista.children].map((b, i) => {
      const cerrada = tab === 0 && mascotaCerrada(i), costo = costos[i] || 0, id = tab === 5 ? 'skin-' + an + '-' + i : tab + '-' + i, uso = !cerrada && (tab === 5 ? save.skins[an] === i : (save.wear[tab] || 0) === i), mia = !costo || save.owned.includes(id);
      const q = { cerrada, costo, uso, mia, toca: b.onclick, nombre: cerrada && i !== UNI ? '???' : tr(tab === 5 ? COATS[an][i][0] : NAMES[tab][i]) };
      const s = b.querySelector('small'); b.querySelectorAll('small').forEach(e => { if (e !== s) e.remove(); }); s.textContent = '';
      if (cerrada) s.textContent = '🔒'; else if (uso) s.textContent = '✓'; else if (!mia) s.innerHTML = coinI + costo;
      b.onclick = () => { if (foco === i) { if (q.mia && !q.uso && !cerrada) usar.onclick(); } else { sfx('ui'); ve(i, true); } }; // tocar la del centro, si ya es tuya, la pone
      return q;
    });
    talla(); const nueva = tab + '/' + (tab === 5 ? an : ''); if (nueva !== clave) { clave = nueva; foco = Math.max(0, datos.findIndex(q => q.uso)); } ve(foco);
  };
}
