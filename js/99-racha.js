'use strict';
/* ============ Premio por días seguidos ============
   La primera vez que se entra al menú en el día se cobra un premio que crece hasta el día 10, cuando además llega el unicornio (UNI, en 20-pets).
   save.dias = { d: último día cobrado, n: días seguidos, top: la racha más larga }. Con top >= 10 el unicornio queda para siempre (mascotaCerrada, en 70-ui).
   Es aparte de la racha de los desafíos del día (save.daily.streak). */
const DIAS_PREMIO = [10, 15, 20, 25, 30, 40, 50, 60, 80, 100]; // después del día 10 sigue en 100 mientras no se corte
const premioDe = n => DIAS_PREMIO[clamp(n, 1, 10) - 1];
const diasDe = () => save.dias || (save.dias = { d: '', n: 0, top: 0 });
const diaCerca = (d, k) => { const [a, m, q] = d.split('-').map(Number); return today(new Date(a, m - 1, q + k, 12)); }; // al mediodía: el cambio de hora no lo corre
// cuántos días seguidos serían si se cobra hoy; 0 = hoy no hay nada para cobrar
function diaQueToca(hoy = today()) {
  const { d, n } = diasDe();
  if (d === hoy || (d && d === diaCerca(hoy, 1))) return 0; // ya cobrado, o el reloj quedó un día atrás por un viaje
  return d && d === diaCerca(hoy, -1) ? n + 1 : 1;
}
const premioPendiente = () => !!(save.games || save.visited.length) && diaQueToca() > 0; // quien recién llega, primero juega
function cobraDia() { // se acredita antes de mostrarlo: si se cierra el juego, no se pierde
  const n = diaQueToca(); if (!n) return null; const D = diasDe(), nuevo = D.top < 10 && n >= 10, plata = premioDe(n);
  save.dias = { d: today(), n, top: max(D.top || 0, n) }; save.money += plata; save.earned = (save.earned || 0) + plata; write(); hudTop();
  return { plata, nuevo, cortada: D.n > 1 && n === 1 };
}
const dias = n => n + words280(n === 1 ? ' día' : ' días', n === 1 ? ' day' : ' days', n === 1 ? ' dia' : ' dias');
const monedita = () => cache('monedita', () => S(9, 9, () => { EB(0, 0, 9, 9, '#ffc93a'); EB(2, 2, 5, 5, '#e89a2a'); R(4, 2, 1, 5, '#fff3b8'); }));
function abreDias(p) { // p = lo que se acaba de cobrar, o nada si solo se mira
  const D = diasDe(), vivo = D.d === today() || diaQueToca() !== 1, n = vivo ? D.n : 0, conUni = p && p.nuevo || D.top < 10, box = $('diasCaja'); box.replaceChildren();
  $('diasTitulo').textContent = p ? words280('¡Premio del día!', 'Daily prize!', 'Prêmio do dia!') : words280('Días seguidos', 'Days in a row', 'Dias seguidos');
  DIAS_PREMIO.forEach((plata, i) => {
    const k = i + 1, c = atlasEl('div', ''), hoy = p && k === min(n, 10); c.className = hoy ? 'hoy' : k <= n ? 'ya' : '';
    const pic = bigCanvas(k === 10 && conUni ? cache('uniPremio', () => recorta(petSprite([UNI, 0, 0, 0, 0, 0], 'idle', 0))) : monedita(), 2); pic.setAttribute('aria-hidden', 'true');
    c.append(atlasEl('small', words280('Día ', 'Day ', 'Dia ') + k), pic, atlasEl('span', (k < n || k === n && !hoy ? '✓ ' : '+') + plata)); box.append(c);
  });
  const manana = '+' + premioDe(n + 1) + words280(' monedas', ' coins', ' moedas'), faltan = 10 - n;
  $('diasNota').textContent = p && p.nuevo ? words280('¡10 días seguidos! El unicornio es tuyo.\nTe espera en la tienda, con las otras mascotas.', '10 days in a row! The unicorn is yours.\nIt’s waiting in the shop with the other pets.', '10 dias seguidos! O unicórnio é seu.\nEle espera na loja, com os outros mascotes.')
    : (p ? '+' + p.plata + words280(' monedas', ' coins', ' moedas') + ' · ' : '') + (p && p.cortada ? words280('Empieza una racha nueva', 'A new streak begins', 'Começa uma nova sequência') : words280('Racha: ', 'Streak: ', 'Sequência: ') + dias(n))
      + '\n' + words280('Mañana: ', 'Tomorrow: ', 'Amanhã: ') + manana + (conUni && faltan > 0 ? words280(faltan === 1 ? '. ¡Falta 1 día para el unicornio!' : '. Faltan ' + faltan + ' días para el unicornio.', '. ' + dias(faltan) + ' to go for the unicorn' + (faltan === 1 ? '!' : '.'), faltan === 1 ? '. Falta 1 dia para o unicórnio!' : '. Faltam ' + faltan + ' dias para o unicórnio.') : '.');
  const usar = p && p.nuevo; $('diasOk').textContent = usar ? words280('Usar el unicornio', 'Use the unicorn', 'Usar o unicórnio') : p ? words280('¡Genial!', 'Great!', 'Oba!') : words280('Cerrar', 'Close', 'Fechar');
  $('diasOk').onclick = () => { if (usar) { save.wear[0] = UNI; write(); } cierraDias(); };
  $('dias').hidden = false; if (p) sfx('souv');
}
function cierraDias() { sfx('ui'); $('dias').hidden = true; if (state === 'home' && $('daily').hidden) avisaNavidad(); }
function miraDia() { // solo en el menú y sin otra ventana abierta
  if (state !== 'home' || !premioPendiente() || [...document.querySelectorAll('.sheet')].some(q => !q.hidden)) return;
  const p = cobraDia(); if (p) abreDias(p);
}
$('closeDias').onclick = cierraDias;
$('perfiles').addEventListener('click', () => setTimeout(miraDia, 350)); // al elegir quién juega
$('rachaBtn').onclick = () => { sfx('ui'); abreDias(null); };
{
  const mode0 = mode; mode = function (...q) { const r = mode0(...q); if (state === 'home') setTimeout(miraDia, 350); return r; };
  const daily0 = openDaily; openDaily = function () { daily0(); const n = diaQueToca() === 1 ? 0 : diasDe().n; $('rachaBtn').textContent = words280('Volviste ', 'You came back ', 'Você voltou ') + dias(n) + words280(n === 1 ? ' seguido ›' : ' seguidos ›', ' in a row ›', n === 1 ? ' seguido ›' : ' seguidos ›'); };
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(miraDia, 350); }); // quedó abierto de un día para el otro
