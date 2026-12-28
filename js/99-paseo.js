'use strict';
/* ============ paseo Zen: por dónde se camina ============
   Al elegir una ciudad se abre su menú (pickCamino): si quedarse siempre ahí y, si ya tiene el sello de su ruta, por dónde pasear:
   calle  = la ciudad de siempre
   camino = solo el camino alternativo. Si se eligió quedarse en la misma ciudad no termina nunca; si no, al final sigue el camino de otra ciudad con sello
   ambos  = se turnan: un rato de calle, el gato entra solo al camino, sale y vuelta a empezar
   Al viajar con «ambos», las ciudades siguientes que tengan sello también se turnan; las que no, van por la calle. */
let zenVia = '', zenSube = 0, zenPuerta = null, zenHecho = false; // zenSube: desde qué x puede aparecer la entrada; zenPuerta: dónde quedó
const ZEN_CALLE = 900; // px de calle antes de cada entrada: unos 28 s al paso del paseo
const zenRuta = () => zenWalk() && !!zenVia && !!T.roofs && save.routes.includes(z);
function pasea(i, via) { zenVia = via; startMode('zen', i, true); }
function startZenRoute(i, via = 'camino') { if (save.routes.includes(i) && TH[i].roofs) pasea(i, via); }

{ const f0 = startRun; startRun = function () {
  f0(); if (!zenWalk()) { zenVia = ''; return; }
  if (zenVia === 'camino' && zenRuta()) { roofEnter(); bannerTxt[1] = tr(routeTitle(z)).toUpperCase(); }
}; }
{ const f0 = enterCity; enterCity = function (zz, x0) { f0(zz, x0); zenSube = x0 + (zenVia === 'ambos' ? ZEN_CALLE : 0); zenPuerta = null; zenHecho = false; }; }
{ const f0 = roofEnter; roofEnter = function () { zenPuerta = null; zenHecho = true; hills = []; curE = camE = 0; /* las pendientes de la calle no siguen adentro */ f0(); if (zenVia === 'camino' && zenStay()) roofEnd = 1e9; }; } // sin final: el camino sigue para siempre
{ const f0 = roofTick; roofTick = function (dt) {
  f0(dt); if (roofMode || roofDown || wipe || cruce || !zenRuta()) return;
  if (zenPuerta !== null) { if (dist >= zenPuerta) { zenPuerta = null; roofDown = { t: 0, swapped: false, step: 0, up: 1 }; noCat = true; sfx('door'); } return; }
  if ((zenHecho && !zenStay()) || dist < zenSube || genHold || genX > portalX - clearLen() - 300) return;
  if (curE > 0) { addRamp(-curE); return; } // la entrada va siempre a nivel del piso
  // la entrada va como un lote más, apenas termina lo que ya está armado
  const cv = T.roofs.entry === 'pasillo' ? pasCartel() : streetDoor(z).cv;
  genX += 8; lots.push({ x: genX, w: cv.width, cv, pl: [], roofSay: 1 }); zenPuerta = genX + cv.width / 2; genX += cv.width + 8; lastKind = 'b';
}; }
{ const f0 = roofStairs; roofStairs = function (dt) {
  const d = roofDown, antes = d && d.swapped, r = f0(dt);
  if (d && !antes && d.swapped && !d.up && zenRuta()) { if (zenVia === 'camino') zenSigue(); else zenSube = dist + ZEN_CALLE; }
  return r;
}; }
// solo camino: con la pantalla a oscuras se pasa al camino de otra ciudad con sello (o se repite, si es el único), sin pisar la calle
function zenSigue() { lots = []; plats = []; objs = []; terr = []; hills = []; curE = camE = 0; genX = dist - CX - 40; portalX = genX - 70; nextCity(); }
{ const f0 = nextCity; nextCity = function () { // también vale para el truco de saltar de ciudad
  if (!zenWalk() || zenVia !== 'camino') return f0();
  const otros = save.routes.filter(i => TH[i].roofs && available(i) && i !== z), en = trip.find(i => otros.includes(i)) ?? (otros.length ? pick(otros) : z);
  trip = [en, ...trip.filter(i => i !== en)]; f0(); cruce = null; flash = 0; fx = [];
  if (zenRuta()) { roofEnter(); bannerTxt[1] = tr(routeTitle(z)).toUpperCase(); }
}; }

/* ---------- el segundo paso del menú ---------- */
function caminoFoto(i) { // foto del camino alternativo, del mismo tamaño que la de la ciudad
  if (caminoFoto[i]) return caminoFoto[i];
  const old = [z, T, W, H, GY, CX, camY, camE, dist, cityX0, roofMode, boss, finalCamera, hills, g], keys = new Set(SC.keys());
  try {
    W = 220; H = 125; GY = H - 19; CX = 60; z = i; T = TH[i]; camY = camE = cityX0 = 0; dist = 460; roofMode = true; boss = finalCamera = null; hills = [];
    const st = T.bld[0], stl = RS(), h = 24;
    return caminoFoto[i] = draw(W, H, () => {
      GRAD(0, 0, W, H, T.sky, 8); drawRoofBack();
      const s = { x0: 0, x1: 300, h, z: i, rb: { seed: 7, wc: (stl.walls || st.cols)[0], trim: stl.trim || (Array.isArray(st.trim) ? st.trim[0] : st.trim) || '#d9c9b0', esc: false, vx0: 0, climb: null, tag: null } };
      g.drawImage(roofCanvas(s), 0, GY - h);
    });
  } finally {
    [z, T, W, H, GY, CX, camY, camE, dist, cityX0, roofMode, boss, finalCamera, hills, g] = old;
    for (const k of SC.keys()) if (!keys.has(k)) SC.delete(k);
  }
}
function pickCamino(i, name) {
  const box = $('modeList'); box.replaceChildren(); box.className = 'pick camino'; box.scrollTop = 0; $('modesName').textContent = TH[i].name;
  const calle = () => photos[i] || cityPhoto(i), mitad = () => draw(220, 125, () => { g.drawImage(calle(), 0, 0, 110, 125, 0, 0, 110, 125); g.drawImage(caminoFoto(i), 110, 0, 110, 125, 110, 0, 110, 125); R(108, 0, 4, 125, INK); R(109, 0, 2, 125, GOLD); });
  const op = (foto, texto, f) => { const b = atlasButton('', f); let c; try { c = bigCanvas(foto(), 1); } catch (e) { console.warn('camino', i, e); c = mystery(88, 50, 4); } c.className = 'foto'; c.style.width = '100%'; c.style.height = 'auto'; b.append(c, texto); box.append(b); };
  const doble = save.routes.includes(i) && !!TH[i].roofs; // con el sello de la ruta también se puede pasear por el camino alternativo
  op(calle, doble ? words280('Solo la calle', 'Street only', 'Só a rua') : words280('Pasear', 'Take a walk', 'Passear'), () => pasea(i, ''));
  if (doble) {
    op(() => caminoFoto(i), '★ ' + tr(routeTitle(i)), () => pasea(i, 'camino'));
    op(mitad, words280('Ambos, por turnos', 'Both, taking turns', 'Os dois, alternando'), () => pasea(i, 'ambos'));
  }
  // quedarse en esta ciudad o seguir viaje al llegar al portal
  const queda = atlasButton('', () => { save.zenStay = !save.zenStay; write(); sfx('ui'); rotulo(); }), rotulo = () => { queda.textContent = save.zenStay ? words280('✓ Quedarme siempre en esta ciudad', '✓ Stay in this city forever', '✓ Ficar sempre nesta cidade') : words280('Quedarme siempre en esta ciudad: no', 'Stay in this city forever: off', 'Ficar sempre nesta cidade: não'); queda.className = save.zenStay ? 'gold' : ''; queda.setAttribute('aria-pressed', String(!!save.zenStay)); };
  rotulo(); queda.style.gridColumn = '1/-1'; box.append(queda);
  const v = atlasButton(words280('‹ Elegir otra ciudad', '‹ Pick another city', '‹ Escolher outra cidade'), () => { sfx('ui'); pickCity('zen', name); }); v.style.gridColumn = '1/-1'; box.append(v);
}
