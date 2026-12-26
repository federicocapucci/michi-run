'use strict';
/* ============ Perfiles: hasta 3 por dispositivo, con nombre y avatar ============
   Cada perfil tiene su propio progreso: michiRun1 (el de siempre), michiRun2 y michiRun3. La clave terminada en Pend es la partida que quedó abierta.
   localStorage.michiPerfiles = { act: 1 a 3, list: [{ k: 1 a 3, n: nombre, a: animal, s: raza }] }
   También vive acá el aviso chiquito de abajo, sobre el botón Portada (monedas recuperadas, mundo Navidad abierto). */
const PERFIL_MAX = 3, NOMBRE_MAX = 12;
let perfiles = { act: 1, list: [] }, perfilElegido = false;

/* ---- validación ---- */
const nombreLimpio = v => String(v ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
const nombrePorDefecto = k => words280('Jugador ', 'Player ', 'Jogador ') + k;
const nombreDe = p => p.n || nombrePorDefecto(p.k);
const nombreClave = v => nombreLimpio(v).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase(); // «Vicky», «VICKY» y «Vícky» son el mismo nombre
// devuelve el motivo por el que un nombre no sirve, o '' si está bien. k = perfil que se está editando (no choca con su propio nombre)
function nombreError(v, k) {
  const n = nombreLimpio(v);
  if (!n) return words280('Escribí un nombre.', 'Type a name.', 'Digite um nome.');
  if ([...n].length > NOMBRE_MAX) return words280('Hasta ' + NOMBRE_MAX + ' letras.', 'Up to ' + NOMBRE_MAX + ' letters.', 'Até ' + NOMBRE_MAX + ' letras.');
  if (!/^[\p{L}\p{M}\p{N} .'’-]+$/u.test(n) || !/[\p{L}\p{N}]/u.test(n)) return words280('Usá solo letras y números.', 'Use only letters and numbers.', 'Use só letras e números.');
  if (perfiles.list.some(p => p.k !== k && nombreClave(nombreDe(p)) === nombreClave(n))) return words280('Ya hay un perfil con ese nombre.', 'That name is already taken.', 'Já existe um perfil com esse nome.');
  return '';
}
const avatarOk = (a, s) => Number.isInteger(a) && Number.isInteger(s) && !!COATS[a] && !!COATS[a][s];
const guardado = k => { try { return localStorage['michiRun' + k] || null; } catch { return null; } };

/* ---- lectura y guardado ---- */
function leePerfiles() {
  let q = null; try { q = JSON.parse(localStorage.michiPerfiles || 'null'); } catch { }
  const out = [], vistos = new Set();
  for (const p of q && Array.isArray(q.list) ? q.list : []) { // lo dañado o repetido se descarta; el progreso de cada uno está aparte
    if (!p || ![1, 2, 3].includes(p.k) || vistos.has(p.k)) continue; vistos.add(p.k);
    perfiles = { act: 0, list: out }; const n = nombreLimpio(p.n); out.push({ k: p.k, n: n && !nombreError(n, p.k) ? n : '', a: avatarOk(p.a, p.s) ? p.a : 0, s: avatarOk(p.a, p.s) ? p.s : 0 });
  }
  const activo = +saveKey.slice(-1);
  for (const k of [1, 2, 3]) if (!vistos.has(k) && (k === activo || guardado(k))) { // hay progreso sin ficha (o es la primera vez): se arma sola con la mascota que usa
    let w = [0], sk = [0]; try { const s = k === activo ? save : leeSave('michiRun' + k); w = s.wear; sk = s.skins; } catch { }
    out.push({ k, n: '', a: avatarOk(w[0], sk[w[0]] || 0) ? w[0] : 0, s: avatarOk(w[0], sk[w[0]] || 0) ? sk[w[0]] || 0 : 0 });
  }
  perfiles = { act: activo, list: out.sort((a, b) => a.k - b.k) };
}
function guardaPerfiles() { try { localStorage.michiPerfiles = JSON.stringify(perfiles); return true; } catch { return false; } }
const perfilActivo = () => perfiles.list.find(p => p.k === perfiles.act) || perfiles.list[0];

/* ---- cambio de perfil ---- */
// ajustes = lo que hereda un perfil nuevo (idioma, sonido, gráficos), sin progreso
function usaPerfil(k, ajustes, sinGuardar) {
  if (!['cover', 'home', 'over'].includes(state)) return false; // en plena partida, no
  if (!sinGuardar) write();
  let s; if (ajustes) s = Object.assign(fresh(), ajustes); else try { s = leeSave('michiRun' + k); } catch { s = fresh(); }
  saveKey = 'michiRun' + k; save = s; perfiles.act = k; const ok = guardaPerfiles(); if (ajustes) write();
  score = money = overT = introT = cleanRun = 0; newBest = false; culpa = null; pendingWear = null; chosen = modeCity = -1; forceCity = false; gmode = 'tour'; guiaVista = false; perfilElegido = true;
  applyLang(save.lang || 'es'); soundLabel(); musicLabel(); graphicsLabels(); $('scores').hidden = $('passportBook').hidden = true;
  goCover(); mode('home'); pintaPerfil(); cobraPend(); return ok;
}
const ajustesDe = s => ({ lang: s.lang, mute: s.mute, musicOff: s.musicOff, graphics: s.graphics, rumble: s.rumble });

/* ---- pantalla ---- */
const recorta = s => { // sin los bordes transparentes, para que el dibujo llene el botón
  const { width: w, height: h } = s, d = s.getContext('2d').getImageData(0, 0, w, h).data; let x0 = w, x1 = 0, y0 = h, y1 = 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3]) { x0 = min(x0, i); x1 = max(x1, i); y0 = min(y0, j); y1 = max(y1, j); }
  const c = mk(x1 - x0 + 1, y1 - y0 + 1); c.getContext('2d').drawImage(s, -x0, -y0); return c;
};
const avatar = (p, e = 3) => { const c = bigCanvas(cache('avatar' + p.a + '-' + p.s, () => recorta(petHead(p.a, p.s))), e); c.setAttribute('aria-hidden', 'true'); return c; };
const nombreEl = (p, tag = 'b') => { const b = atlasEl(tag, nombreDe(p)); b.setAttribute('translate', 'no'); return b; }; // los nombres no se traducen
const nota = (msg, malo) => { const n = $('perfilNota'); n.textContent = msg || ''; n.className = malo ? 'malo' : ''; };
function pintaPerfil() { const p = perfilActivo(), b = $('perfilBtn'); if (!p) return; b.replaceChildren(avatar(p), nombreEl(p, 'span')); b.setAttribute('aria-label', words280('Perfiles. Ahora juega ', 'Profiles. Now playing: ', 'Perfis. Agora joga ') + nombreDe(p)); }
function abrePerfiles() {
  if (!['cover', 'home', 'over'].includes(state)) return;
  leePerfiles(); /* por si otra pestaña los cambió */ const box = $('perfilCaja'); box.replaceChildren(); box.className = ''; nota(''); $('perfiles').hidden = false;
  $('perfilTitulo').textContent = words280('¿Quién juega?', 'Who’s playing?', 'Quem vai jogar?');
  for (const p of perfiles.list) {
    const row = atlasEl('div', '', 'pfila'), b = atlasButton('', () => { sfx('ui'); if (p.k !== perfiles.act && !usaPerfil(p.k)) nota(words280('No se pudo guardar en este navegador.', 'Couldn’t save in this browser.', 'Não foi possível salvar neste navegador.'), true); else { perfilElegido = true; $('perfiles').hidden = true; if (state === 'cover') mode('home'); } }, 'pficha' + (p.k === perfiles.act ? ' gold' : ''));
    let s = save; if (p.k !== perfiles.act) try { s = leeSave('michiRun' + p.k); } catch { s = fresh(); }
    const n = s.visited.filter(isCity).length;
    b.append(avatar(p, 4), nombreEl(p), atlasEl('small', n + words280(n === 1 ? ' ciudad' : ' ciudades', n === 1 ? ' city' : ' cities', n === 1 ? ' cidade' : ' cidades') + ' · ' + s.money + words280(' monedas', ' coins', ' moedas')));
    if (p.k === perfiles.act) b.setAttribute('aria-current', 'true');
    const e = atlasButton('✎', () => { sfx('ui'); editaPerfil(p); }, 'pedit'); e.setAttribute('aria-label', words280('Editar ', 'Edit ', 'Editar ') + nombreDe(p)); row.append(b, e); box.append(row);
  }
  if (perfiles.list.length < PERFIL_MAX) box.append(atlasButton(words280('+ Nuevo perfil', '+ New profile', '+ Novo perfil'), () => { sfx('ui'); editaPerfil(null); }, 'pnuevo'));
  else nota(words280('Son 3 perfiles como máximo.', 'Up to 3 profiles.', 'São 3 perfis no máximo.'));
}
function editaPerfil(p) { // p = null: perfil nuevo
  const box = $('perfilCaja'), libre = [1, 2, 3].find(k => !perfiles.list.some(q => q.k === k)), d = p ? { ...p } : { k: libre, n: '', a: 0, s: 0 }; if (!d.k) return;
  box.replaceChildren(); box.className = 'pform'; nota(''); $('perfilTitulo').textContent = p ? words280('Editar perfil', 'Edit profile', 'Editar perfil') : words280('Nuevo perfil', 'New profile', 'Novo perfil');
  const vista = atlasEl('div', '', 'pvista'), lab = atlasEl('label', words280('Nombre', 'Name', 'Nome')), inp = document.createElement('input');
  inp.type = 'text'; inp.id = 'perfilNombre'; inp.maxLength = 24; inp.autocomplete = 'off'; inp.spellcheck = false; inp.enterKeyHint = 'done'; inp.value = p ? nombreDe(p) : ''; inp.placeholder = nombrePorDefecto(d.k); lab.htmlFor = inp.id; lab.append(inp); inp.oninput = () => { inp.removeAttribute('aria-invalid'); nota(''); };
  // un solo menú: primero todos los animales con su color de siempre y después las demás razas. El Chupacabras y el unicornio aparecen cuando se consiguen
  const cual = atlasEl('span', ''), tira = atlasEl('div', '', 'ptira'), menu = atlasEl('div', '', 'pavatares'), nombreAv = (a, s) => tr(NAMES[0][a]) + ' · ' + tr(COATS[a][s][0]); cual.setAttribute('translate', 'no');
  const marca = () => { vista.replaceChildren(avatar(d, innerHeight > 480 ? 7 : 5), cual); cual.textContent = nombreAv(d.a, d.s); [...tira.children].forEach(b => { const on = +b.dataset.a === d.a && +b.dataset.s === d.s; b.classList.toggle('gold', on); b.setAttribute('aria-pressed', String(on)); }); };
  for (let s = 0; s < 5; s++) COATS.forEach((c, a) => { if (!c[s] || (mascotaCerrada(a) && d.a !== a)) return; const b = atlasButton('', () => { d.a = a; d.s = s; sfx('ui'); marca(); }); b.append(avatar({ a, s }, 3)); b.dataset.a = a; b.dataset.s = s; b.title = nombreAv(a, s); b.setAttribute('aria-label', b.title); tira.append(b); });
  const pasa = v => { const b = atlasEl('span', v < 0 ? '‹' : '›', 'ppasa'); b.setAttribute('aria-hidden', 'true'); b.onclick = () => { sfx('ui'); tira.scrollBy({ left: v * tira.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth' }); }; return b; }; // no es un botón a propósito: con teclado o control se pasa de tarjeta en tarjeta
  tira.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; e.preventDefault(); tira.scrollLeft += e.deltaY; }, { passive: false });
  menu.append(pasa(-1), tira, pasa(1)); marca();
  const pie = atlasEl('div', '', 'ppie'), guardar = atlasButton(words280('Guardar', 'Save', 'Salvar'), () => {
    leePerfiles(); if (!p && perfiles.list.some(q => q.k === d.k)) { d.k = [1, 2, 3].find(k => !perfiles.list.some(q => q.k === k)); if (!d.k) { abrePerfiles(); return; } } // otra pestaña ocupó el lugar: nunca se pisa un progreso
    const err = nombreError(inp.value, d.k); if (err) { nota(err, true); inp.setAttribute('aria-invalid', 'true'); inp.focus(); beep(185); return; }
    d.n = nombreLimpio(inp.value); const antes = perfiles.list; perfiles.list = antes.filter(q => q.k !== d.k).concat({ k: d.k, n: d.n, a: d.a, s: d.s }).sort((a, b) => a.k - b.k);
    if (!guardaPerfiles()) { perfiles.list = antes; nota(words280('No se pudo guardar en este navegador.', 'Couldn’t save in this browser.', 'Não foi possível salvar neste navegador.'), true); return; }
    sfx('souv'); if (!p) { usaPerfil(d.k, ajustesDe(save)); $('perfiles').hidden = true; } else { pintaPerfil(); abrePerfiles(); }
  }, 'gold');
  pie.append(atlasButton(words280('Volver', 'Back', 'Voltar'), abrePerfiles), guardar); inp.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); guardar.click(); } };
  box.append(vista, lab, atlasEl('small', words280('Elegí tu avatar', 'Pick your avatar', 'Escolha seu avatar')), menu, pie);
  { const on = tira.querySelector('.gold'); if (on) tira.scrollLeft = on.offsetLeft - tira.offsetLeft - (tira.clientWidth - on.offsetWidth) / 2; } // al editar, arranca en el que ya tiene
  if (p && perfiles.list.length > 1) box.append(atlasButton(words280('Borrar este perfil', 'Delete this profile', 'Apagar este perfil'), () => borraPerfil(p), 'pborrar'));
}
function borraPerfil(p) {
  const box = $('perfilCaja'), q = atlasEl('p', ''); box.replaceChildren(); box.className = 'pform'; nota(''); $('perfilTitulo').textContent = words280('¿Borrar el perfil?', 'Delete this profile?', 'Apagar o perfil?');
  q.append(nombreEl(p), atlasEl('span', words280(': se borran sus monedas, compras, sellos y récords. No se puede deshacer.', ': coins, purchases, stamps and records will be erased. This can’t be undone.', ': as moedas, compras, selos e recordes serão apagados. Não dá para desfazer.')));
  const pie = atlasEl('div', '', 'ppie'); pie.append(atlasButton(words280('Cancelar', 'Cancel', 'Cancelar'), () => editaPerfil(p), 'gold'), atlasButton(words280('Sí, borrar', 'Yes, delete', 'Sim, apagar'), () => {
    if (perfiles.list.length < 2) return; const era = p.k === perfiles.act; perfiles.list = perfiles.list.filter(o => o.k !== p.k); try { localStorage.removeItem('michiRun' + p.k); localStorage.removeItem('michiRun' + p.k + 'Pend'); } catch { }
    if (era) usaPerfil(perfiles.list[0].k, null, true); else guardaPerfiles(); sfx('drop'); abrePerfiles();
  }, 'pborrar')); box.append(avatar(p, 4), q, pie);
}
function iniciaPerfiles() {
  leePerfiles(); pintaPerfil(); $('perfilBtn').onclick = () => { wake(); sfx('ui'); abrePerfiles(); }; $('closePerfiles').onclick = () => { $('perfiles').hidden = true; if (state === 'cover') mode('home'); };
  const enter0 = $('enter').onclick; $('enter').onclick = e => { enter0(e); if (perfiles.list.length > 1 && !perfilElegido) { perfilElegido = true; abrePerfiles(); } else if (!premioPendiente()) avisaNavidad(); }; // con varios perfiles, la primera vez pregunta quién juega
}

/* ---- avisos de abajo ---- */
let avisoT = 0;
// queda siempre arriba del botón de abajo (Empezar en la portada, Portada en el menú), sin taparlo
function ubicaAviso() {
  const a = $('aviso'); if (a.hidden) return; const b = [$('enter'), $('backCover')].find(q => q.offsetParent || q.getClientRects().length); 
  const r = b ? b.getBoundingClientRect() : { top: innerHeight - 24, left: 0, width: innerWidth }; /* en el menú corto no hay botón abajo */ a.style.bottom = innerHeight - r.top + (innerHeight > 480 ? 14 : 6) + 'px'; a.style.left = r.left + r.width / 2 + 'px';
}
function guardaAviso() { const a = $('aviso'); clearTimeout(avisoT); a.classList.remove('se'); avisoT = setTimeout(() => { a.hidden = true; }, 360); }
// aparece solo, se queda un rato y se va; solo se puede tocar si lleva a algún lado
function avisa(msg, f) {
  const a = $('aviso'); clearTimeout(avisoT); a.textContent = msg; a.classList.toggle('toca', !!f); a.tabIndex = f ? 0 : -1; a.hidden = false; ubicaAviso(); void a.offsetWidth; a.classList.add('se');
  a.onclick = () => { guardaAviso(); if (f) f(); }; avisoT = setTimeout(guardaAviso, f ? 6500 : 4200);
}
addEventListener('resize', () => requestAnimationFrame(ubicaAviso));
{ const mode0 = mode; mode = function (...q) { const r = mode0(...q); ubicaAviso(); return r; }; }
// una partida que quedó abierta cuando se cerró el juego: se cobra una sola vez al volver
function cobraPend() {
  let q = null; try { q = normalizeSave({ pend: JSON.parse(localStorage[saveKey + 'Pend'] || 'null') }).pend; } catch { }
  if (!q) { borraPend(); return; } anotaPartida(q); write(); hudTop();
  if (q.earned) avisa(words280('Recuperamos ' + q.earned + (q.earned === 1 ? ' moneda' : ' monedas') + ' de tu última partida', 'We recovered ' + q.earned + (q.earned === 1 ? ' coin' : ' coins') + ' from your last run', 'Recuperamos ' + q.earned + (q.earned === 1 ? ' moeda' : ' moedas') + ' da sua última partida'));
}
let navidadVista = false;
function avisaNavidad() {
  if (navidadVista || !esNavidad() || save.visited.includes(NAVIDAD) || !$('aviso').hidden) return; navidadVista = true;
  avisa(words280('🎄 ¡El mundo Navidad está abierto! Tocá para verlo', '🎄 The Christmas world is open! Tap to see it', '🎄 O mundo Natal está aberto! Toque para ver'), () => { if (state !== 'home') return; wake(); sfx('ui'); bookCities({ region: SECRETAS }); });
}
