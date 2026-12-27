'use strict';
/* ============ Habilidades de las mascotas, cartas de mejora al cruzar un portal y comodidades ============
   PERKS[i].m suma a las cuentas del motor (ver mod() en 65-game.js): life corazones · jump salto · magnet radio del imán · luck chance de moneda
   extra · items mejoras más seguido · cards tarjetas de más para elegir · slide deslizada más larga · kick alcance de la patada · score puntos · air doble salto cada 6 s. */
const PERKS = [
  { es: '10% más puntos al correr y pegar.', en: '10% more points for running and hitting.', pt: '10% mais pontos ao correr e bater.', m: { score: .1 } },
  { es: 'Salta más alto.', en: 'Jumps higher.', pt: 'Pula mais alto.', m: { jump: .1 } },
  { es: 'Atrae monedas de lejos.', en: 'Attracts coins from afar.', pt: 'Atrai moedas de longe.', m: { magnet: 26 } },
  { es: '1 de cada 4 monedas vale una más.', en: '1 in 4 coins is worth one more.', pt: '1 em cada 4 moedas vale uma a mais.', m: { luck: .25 } },
  { es: 'Doble salto cada 6 segundos.', en: 'Double jump every 6 seconds.', pt: 'Pulo duplo a cada 6 segundos.', m: { air: 1 } },
  { es: 'Un corazón extra.', en: 'One extra heart.', pt: 'Um coração extra.', m: { life: 1 } },
  { es: 'Elige entre 3 tarjetas. Y halla mejoras un 35% más seguido.', en: 'Picks from 3 cards. Finds power-ups 35% more often.', pt: 'Escolhe entre 3 cartas. E acha melhorias 35% mais vezes.', m: { items: .35, cards: 1 } },
  { es: 'Cada 10 segundos, la patada espanta a todos.', en: 'Every 10 seconds, a kick scares everyone.', pt: 'A cada 10 segundos, o chute espanta todos.', m: { roar: 1 } },
  { es: 'Recupera un corazón cada 8 enemigos.', en: 'Heals a heart every 8 enemies.', pt: 'Recupera um coração a cada 8 inimigos.', m: { vamp: 8 } },
  { es: 'Empieza con escudo y lo recupera en cada ciudad.', en: 'Starts with a shield, renewed in every city.', pt: 'Começa com escudo, renovado em cada cidade.', m: { shell: 1 } },
  { es: 'Desliza el doble de tiempo.', en: 'Slides twice as long.', pt: 'Desliza pelo dobro do tempo.', m: { slide: 1 } },
  { es: 'Recupera un corazón cada 45 segundos.', en: 'Regenerates a heart every 45 seconds.', pt: 'Regenera um coração a cada 45 segundos.', m: { regen: 45 } },
  { es: 'Nada lo lastima 4 segundos en cada ciudad nueva.', en: 'Nothing hurts it for 4 seconds in each new city.', pt: 'Nada o machuca por 4 segundos em cada cidade nova.', m: { light: 1 } }
];
const perkText = i => { const p = PERKS[i]; return p ? words280(p.es, p.en, p.pt) : ''; };

{
  const tr3 = (es, en, pt) => { I18N.en[es] = en; I18N.pt[es] = pt; };
  tr3('Tortuguita', 'Little turtle', 'Tartaruguinha'); tr3('Pingüino', 'Penguin', 'Pinguim'); tr3('Ajolote', 'Axolotl', 'Axolote'); tr3('Unicornio', 'Unicorn', 'Unicórnio');
  for (const [es, en, pt] of [['Verde', 'Green', 'Verde'], ['Marina', 'Sea turtle', 'Marinha'], ['Terrestre', 'Tortoise', 'Terrestre'], ['Rubí', 'Ruby', 'Rubi'], ['Real', 'Royal', 'Real'], ['Emperador', 'Emperor', 'Imperador'], ['Azul', 'Blue', 'Azul'], ['Penacho', 'Crested', 'Penacho'], ['Chocolate', 'Chocolate', 'Chocolate'], ['Gris', 'Gray', 'Cinza'], ['Silvestre', 'Wild', 'Selvagem'], ['Dorado', 'Golden', 'Dourado'], ['Rosa', 'Pink', 'Rosa'], ['Melanoide', 'Melanoid', 'Melanoide'], ['Algodón', 'Cotton candy', 'Algodão-doce']]) if (!I18N.en[es]) tr3(es, en, pt);

  /* ---- dibujos de las cartas que no existían ---- */
  ITEMS.garra = () => S(13, 12, () => { for (const x of [1, 5, 9]) { L(x + 3, 0, x, 11, '#ffffff', 2); L(x + 4, 1, x + 1, 11, '#ff5a7a'); } });
  ITEMS.colmillo = () => S(13, 11, () => { EB(0, 0, 13, 8, '#8a2a5a'); R(1, 3, 11, 2, '#2b1430'); PG([[2, 4], [5, 4], [3.5, 11]], '#fff'); PG([[8, 4], [11, 4], [9.5, 11]], '#fff'); });
  ITEMS.orbita = () => S(15, 13, () => { for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; P(7 + cos(a) * 7, 6 + sin(a) * 5, '#8a7ad0'); } EB(4, 3, 7, 7, '#fff3d9'); R(11, 0, 3, 3, '#ffe94d'); P(12, -1, '#ffe94d'); P(12, 3, '#ffe94d'); R(0, 9, 3, 3, '#ffe94d'); });
  ITEMS.pelo = () => S(12, 12, () => { EB(0, 0, 12, 12, '#ffab52'); for (let i = 0; i < 4; i++) L(1 + i * 2, 2 + i, 6 + i, 10 - i, '#c86a2a'); L(2, 8, 9, 3, '#ffe0b0'); L(10, 10, 12, 12, '#ffab52'); });
  for (const k of [0, 1]) ITEMS['pelito' + k] = () => S(6, 6, () => { EB(0, 0, 6, 6, '#ffab52'); if (k) { L(1, 1, 4, 4, '#c86a2a'); P(4, 1, '#ffe0b0'); } else { L(4, 1, 1, 4, '#c86a2a'); P(1, 1, '#ffe0b0'); } }); // la que se lanza: chiquita y girando
  ITEMS.siete =() => S(13, 12, () => { EB(0, 3, 13, 9, '#fff3d9'); PG([[1, 5], [1, 0], [5, 4]], '#ffab52'); PG([[12, 5], [12, 0], [8, 4]], '#fff3d9'); txt('7', 5, 5, '#e8455a'); });

  /* ---- cartas: duran toda la partida y se acumulan ---- */
  const has = k => runMods[k] || 0, give = (k, v) => { runMods[k] = has(k) + v; }, pet = k => (PERKS[save.wear[0]] || PERKS[0]).m[k];
  const premioRegalo = () => { const r = rand(); return r < .05 ? 100 : r < .17 ? 40 + fl(rand() * 21) : 8 + fl(rand() * 19); }; // regalo sorpresa: 25 de promedio. Casi siempre de 8 a 26; a veces de 40 a 60, y 1 de cada 20, 100
  const CARDS = [
    { id: 'jump', ic: 'resorte', max: 3, n: ['Patas con resorte', 'Springy paws', 'Patas com mola'], d: ['Saltás un 5% más fuerte.', 'Jump 5% stronger.', 'Pula 5% mais forte.'], f: () => give('jump', .05) },
    { id: 'life', ic: 'hearts', max: 2, n: ['Corazón grande', 'Big heart', 'Coração grande'], d: ['+1 corazón, y viene lleno.', '+1 heart, already full.', '+1 coração, já cheio.'], f: () => { give('life', 1); life++; } },
    { id: 'heal', ic: 'melon', max: 99, ok: () => life < maxLife(), n: ['Siesta', 'Cat nap', 'Soneca'], d: ['Recuperás todos los corazones.', 'Restore all hearts.', 'Recupera todos os corações.'], f: () => { life = maxLife(); } },
    { id: 'magnet', ic: 'magnet', max: 3, n: ['Bigotes imantados', 'Magnetic whiskers', 'Bigodes magnéticos'], d: ['Atraés monedas desde más lejos.', 'Attract coins from farther away.', 'Atrai moedas de mais longe.'], f: () => give('magnet', 14) },
    { id: 'luck', ic: 'ruby', max: 3, n: ['Moneda de la suerte', 'Lucky coin', 'Moeda da sorte'], d: ['15% de chance de moneda extra.', '15% chance of an extra coin.', '15% de chance de moeda extra.'], f: () => give('luck', .15) },
    { id: 'score', ic: 'star', max: 4, n: ['Fama mundial', 'World fame', 'Fama mundial'], d: ['20% más puntos por correr y pegar.', '20% more points for running and hitting.', '20% mais pontos por correr e bater.'], f: () => give('score', .2) },
    { id: 'kick', ic: 'garra', max: 2, n: ['Garra larga', 'Long claw', 'Garra longa'], d: ['La patada llega más lejos.', 'Your kick reaches farther.', 'O chute alcança mais longe.'], f: () => give('kick', 11) },
    { id: 'suit', ic: 'armor', max: 99, ok: () => !suit, n: ['Escudo de viaje', 'Travel shield', 'Escudo de viagem'], d: ['Te protege del próximo golpe.', 'Blocks the next hit.', 'Protege do próximo golpe.'], f: () => { suit = true; } },
    { id: 'vamp', ic: 'colmillo', max: 2, ok: () => (PERKS[save.wear[0]] || PERKS[0]).m.vamp == null, n: ['Colmillos', 'Fangs', 'Presas'], d: ['Un corazón cada 10 enemigos.', 'A heart every 10 enemies.', 'Um coração a cada 10 inimigos.'], f: () => { runMods.vamp = has('vamp') ? 5 : 10; } },
    { id: 'orb', ic: 'orbita', max: 3, n: ['Estrella guardiana', 'Guardian star', 'Estrela guardiã'], d: ['Gira a tu alrededor y golpea enemigos.', 'Orbits you and hits enemies.', 'Gira ao seu redor e atinge inimigos.'], f: () => { give('orb', 1); orbCd.push(0); } },
    { id: 'hair', ic: 'pelo', max: 3, n: ['Bola de pelo', 'Hairball', 'Bola de pelo'], d: ['Se lanza sola hacia adelante.', 'Fires forward by itself.', 'É lançada sozinha para a frente.'], f: () => { give('hair', 1); hairT = 1; } },
    { id: 'slide', ic: 'panza', max: 1, n: ['Panza encerada', 'Waxed belly', 'Barriga encerada'], d: ['Deslizás un 40% más.', 'Slide 40% longer.', 'Desliza 40% mais.'], f: () => give('slide', .4) },
    { id: 'seven', ic: 'siete', max: 1, n: ['Siete vidas', 'Nine lives', 'Sete vidas'], d: ['Si perdés, revivís una vez.', 'If you lose, revive once.', 'Se perder, revive uma vez.'], f: () => give('seven', 1) },
    { id: 'air', ic: 'nube', max: 1, ok: () => !pet('air'), n: ['Nube de bolsillo', 'Pocket cloud', 'Nuvem de bolso'], d: ['Un salto más en el aire cada 6 segundos.', 'One more jump in the air every 6 seconds.', 'Um pulo a mais no ar a cada 6 segundos.'], f: () => give('air', 1) },
    { id: 'shell', ic: 'caparazon', max: 1, ok: () => !pet('shell') && gmode !== 'endless', n: ['Caparazón prestado', 'Borrowed shell', 'Casco emprestado'], d: ['Escudo ahora y otro cada 3 ciudades.', 'A shield now and another every 3 cities.', 'Um escudo agora e outro a cada 3 cidades.'], f: () => { give('shell', 1); suit = true; } },
    { id: 'regen', ic: 'ronroneo', max: 2, ok: () => !pet('regen') && maxLife() > 1, n: ['Ronroneo', 'Purring', 'Ronronar'], d: ['Recuperás un corazón cada 60 segundos.', 'Restore a heart every 60 seconds.', 'Recupera um coração a cada 60 segundos.'], f: () => { runMods.regen = has('regen') ? 40 : 60; } },
    { id: 'light', ic: 'burbuja', max: 2, ok: () => gmode !== 'endless' && !pet('light'), n: ['Burbuja', 'Bubble', 'Bolha'], d: ['Nada te lastima 4 segundos en cada ciudad nueva.', 'Nothing hurts you for 4 seconds in each new city.', 'Nada machuca você por 4 segundos em cada cidade nova.'], f: () => give('light', 1) },
    { id: 'thorn', ic: 'puas', max: 1, n: ['Pelo erizado', 'Bristled fur', 'Pelo arrepiado'], d: ['Si te pegan, caen todos los enemigos a la vista.', 'When you get hit, every enemy in sight falls.', 'Se você for atingido, todos os inimigos à vista caem.'], f: () => give('thorn', 1) },
    { id: 'roar', ic: 'rugido', max: 1, ok: () => !pet('roar'), n: ['Rugido', 'Roar', 'Rugido'], d: ['Cada 10 segundos, la patada espanta a todos.', 'Every 10 seconds, a kick scares everyone.', 'A cada 10 segundos, o chute espanta todos.'], f: () => give('roar', 1) },
    { id: 'combo', ic: 'rayo', max: 2, n: ['Racha eléctrica', 'Electric streak', 'Sequência elétrica'], d: ['Los golpes seguidos aguantan 3 segundos más.', 'Your hit streak lasts 3 more seconds.', 'Os golpes seguidos duram mais 3 segundos.'], f: () => give('combo', 1) },
    { id: 'rich', ic: 'chanchito', max: 2, n: ['Chanchito', 'Piggy bank', 'Cofrinho'], d: ['Cada enemigo vencido deja 1 moneda.', 'Each defeated enemy drops 1 coin.', 'Cada inimigo vencido deixa 1 moeda.'], f: () => give('rich', 1) },
    { id: 'bag', ic: 'mochila', max: 2, n: ['Mochila viajera', 'Travel backpack', 'Mochila de viagem'], d: ['Las mejoras aparecen un 15% más seguido.', 'Power-ups show up 15% more often.', 'As melhorias aparecem 15% mais vezes.'], f: () => give('items', .15) },
    { id: 'gift', ic: 'regalo', max: 99, n: ['Regalo sorpresa', 'Surprise gift', 'Presente surpresa'], d: ['¿Cuántas monedas trae? ¡Hasta 100!', 'How many coins inside? Up to 100!', 'Quantas moedas tem? Até 100!'], f: () => { const n = premioRegalo(); money += n; stat('coins', n); sfx(n === 100 ? 'star' : 'coin'); return (n === 100 ? words280('¡PREMIO! ', 'JACKPOT! ', 'PRÊMIO! ') : '') + '+' + n + words280(' MONEDAS', ' COINS', ' MOEDAS'); } },
    { id: 'fruit', ic: 'frutero', max: 1, ok: () => maxLife() > 2, n: ['Sandía jugosa', 'Juicy watermelon', 'Melancia suculenta'], d: ['Cada sandía cura un corazón más.', 'Each watermelon heals one more heart.', 'Cada melancia cura um coração a mais.'], f: () => give('fruit', 1) },
    { id: 'spicy', ic: 'aji', max: 99, n: ['Ají picante', 'Hot chili', 'Pimenta ardida'], d: ['Tus próximas 5 patadas lanzan fuego.', 'Your next 5 kicks shoot fire.', 'Seus próximos 5 chutes lançam fogo.'], f: () => { fireShots += 5; } }
  ];
  // qué cambia al subir de nivel (n = nivel que ya tenés): se ve en la carta desde el nivel 2
  const pct = (p, es, en, pt) => n => ['+' + p * n + '% → +' + p * (n + 1) + '% ' + es, '+' + p * n + '% → +' + p * (n + 1) + '% ' + en, '+' + p * n + '% → +' + p * (n + 1) + '% ' + pt], reach = n => ['Alcance extra: ×' + n + ' → ×' + (n + 1), 'Extra reach: ×' + n + ' → ×' + (n + 1), 'Alcance extra: ×' + n + ' → ×' + (n + 1)], HAIR = [0, 6, 4.2, 2.8], num = (v, es) => es ? String(v).replace('.', ',') : String(v);
  const UP = {
    jump: pct(5, 'de salto', 'jump', 'de pulo'), luck: pct(15, 'de chance', 'chance', 'de chance'), score: pct(20, 'de puntos', 'points', 'de pontos'), magnet: reach, kick: reach,
    life: n => ['+' + n + ' → +' + (n + 1) + ' corazones', '+' + n + ' → +' + (n + 1) + ' hearts', '+' + n + ' → +' + (n + 1) + ' corações'],
    regen: () => ['Cada 60 → 40 segundos', 'Every 60 → 40 seconds', 'A cada 60 → 40 segundos'], light: () => ['4 → 7 segundos', '4 → 7 seconds', '4 → 7 segundos'], combo: () => ['+3 → +6 segundos', '+3 → +6 seconds', '+3 → +6 segundos'],
    rich: () => ['1 → 2 monedas', '1 → 2 coins', '1 → 2 moedas'], bag: pct(15, 'de mejoras', 'power-ups', 'de melhorias'),
    vamp: () => ['Cada 10 → 5 enemigos', 'Every 10 → 5 enemies', 'A cada 10 → 5 inimigos'],
    orb: n => [n + ' → ' + (n + 1) + ' estrellas', n + ' → ' + (n + 1) + ' stars', n + ' → ' + (n + 1) + ' estrelas'],
    hair: n => ['Una cada ' + num(HAIR[n], 1) + ' s → ' + num(HAIR[n + 1], 1) + ' s', 'One every ' + HAIR[n] + ' s → ' + HAIR[n + 1] + ' s', 'Uma a cada ' + num(HAIR[n], 1) + ' s → ' + num(HAIR[n + 1], 1) + ' s']
  };
  // familia de cada carta: color y nombre de la cinta de arriba
  const KIND = { fight: ['#ff7a96', 'Ataque', 'Attack', 'Ataque'], guard: ['#6fe0a0', 'Defensa', 'Defense', 'Defesa'], move: ['#6fd0ff', 'Movimiento', 'Movement', 'Movimento'], loot: ['#ffc94a', 'Botín', 'Loot', 'Tesouro'] };
  const KIND_OF = { jump: 'move', slide: 'move', life: 'guard', heal: 'guard', suit: 'guard', vamp: 'guard', seven: 'guard', magnet: 'loot', luck: 'loot', score: 'loot', kick: 'fight', orb: 'fight', hair: 'fight', air: 'move', shell: 'guard', regen: 'guard', light: 'guard', thorn: 'fight', roar: 'fight', combo: 'fight', rich: 'loot', bag: 'loot', gift: 'loot', fruit: 'guard', spicy: 'fight' };
  MAZO = { CARDS, KIND, KIND_OF };
  let picks = {}, offerT = 0, orbCd = [], hairT = 0, koN = 0, regenT = 0, roarCd = 0, resumeT = 0, openAt = 0, shown = [], sel = 0, endlessStage = 0, seenPicks = [], due = false, thornDue = false;

  /* ---- pantalla de elección ---- */
  const css = document.createElement('style'); css.textContent = `
#cards{z-index:7;background:#150b28c9}#cards article{width:min(96vw,640px);display:grid;gap:12px;text-align:center;background:none;border:0;box-shadow:none;overflow:visible}
#cards h2{margin:0;font-size:clamp(19px,4.6vw,27px);color:#ffe07b;text-shadow:0 3px #2b1838}
#cardRow{display:grid;grid-template-columns:repeat(var(--n,2),minmax(0,1fr));gap:10px;width:100%;max-width:calc(var(--n,2)*207px);margin:0 auto}
#cardTime{display:grid;grid-template-columns:1fr 34px;align-items:center;gap:8px;width:min(100%,300px);margin:0 auto;font-size:18px;font-weight:900;color:#fff5db}#cardTime i{height:12px;border:3px solid #fff4d8;background:linear-gradient(90deg,var(--t,#6fe0a0) var(--p,100%),#1c1036 var(--p,100%))}#cardTime.poco{--t:#ff5a7a;color:#ffb3bd}
#cardRow.azar button:not(.on){opacity:.35}
#cardRow button{--c:#ffbb36;--k:5px;position:relative;display:grid;grid-template-rows:auto auto auto 1fr auto;justify-items:center;align-content:start;gap:8px;padding:0 9px 13px;min-height:218px;white-space:normal;border:0;border-radius:0;box-shadow:none;color:#fff5db;
 background:linear-gradient(var(--c),var(--c)) top/100% 25px no-repeat,#2f1b4d;
 clip-path:polygon(0 var(--k),var(--k) var(--k),var(--k) 0,calc(100% - var(--k)) 0,calc(100% - var(--k)) var(--k),100% var(--k),100% calc(100% - var(--k)),calc(100% - var(--k)) calc(100% - var(--k)),calc(100% - var(--k)) 100%,var(--k) 100%,var(--k) calc(100% - var(--k)),0 calc(100% - var(--k)));
 animation:cardIn .26s backwards;transition:transform .1s}
#cardRow button::after{content:"";position:absolute;inset:0;pointer-events:none;border:3px solid var(--c);opacity:.55}
#cardRow button:nth-child(2){animation-delay:.06s}#cardRow button:nth-child(3){animation-delay:.12s}
#cardRow button.on{transform:translateY(-6px);background:linear-gradient(var(--c),var(--c)) top/100% 25px no-repeat,#4d2f78}
#cardRow button.on::after{opacity:1;border-color:#fff4d8}
#cardRow .kind{display:grid;place-items:center;height:25px}#cardRow .kind canvas{image-rendering:pixelated;max-width:100%}
#cardRow .slot{display:grid;place-items:center;width:74px;height:66px;background:#1c1036;box-shadow:inset 0 3px #0d0620,inset 0 -2px #5a3f86}
#cardRow b{font-size:clamp(13px,3.3vw,17px);line-height:1.15}
#cardRow .desc{align-self:start;font-size:clamp(11.5px,2.9vw,14px);line-height:1.3;color:#ddd0f2}
#cardRow .up{display:block;margin-top:5px;color:#7dffd0}
#cardRow .lvl{display:grid;gap:4px;width:100%;max-width:132px;font-size:11px;color:#c9b8e6}
#cardRow .powMeter i.next{background:var(--c);box-shadow:inset 0 2px #ffffff90;animation:cardNext .7s steps(2) infinite}
@keyframes cardIn{from{transform:translateY(24px);opacity:0}}@keyframes cardNext{50%{opacity:.35}}
@media(max-height:480px){#cardRow button{min-height:0;gap:5px;padding-bottom:9px}#cardRow .slot{width:56px;height:46px}#cardRow .slot canvas{width:auto!important;height:36px!important}}
@media(max-width:430px){#cardRow{gap:6px}#cardRow button{padding-inline:6px}#cardRow .slot{width:64px;height:58px}}
#items .perk{color:#9ff0d8!important;font-size:11px;line-height:1.2}
.nextGoal{display:block;grid-column:1/-1;white-space:pre-line;margin-top:8px;padding:7px 10px;border-radius:10px;background:#1d1036;color:#9ff0d8;font:700 14px/1.35 system-ui}`;
  document.head.append(css);
  const box = document.createElement('div'); box.id = 'cards'; box.className = 'sheet'; box.hidden = true;
  box.innerHTML = '<article role="dialog" aria-modal="true" aria-labelledby="cardsTitle"><h2 id="cardsTitle"></h2><div id="cardTime" role="timer"><i></i><span></span></div><div id="cardRow"></div></article>';
  document.body.append(box);
  const row = box.querySelector('#cardRow');
  /* 10 segundos para elegir; si se acaban, sale una al azar. El reloj se frena si la pestaña queda oculta o si se abren los trucos. */
  const ELEGIR = 10, reloj = box.querySelector('#cardTime'); let queda = 0, relojId = 0, relojT = 0, azar = false;
  function pintaReloj() { const n = ce(queda); reloj.style.setProperty('--p', queda / ELEGIR * 100 + '%'); reloj.lastChild.textContent = n; reloj.classList.toggle('poco', n <= 3); }
  function paraReloj() { clearInterval(relojId); relojId = 0; azar = false; row.classList.remove('azar'); }
  function arrancaReloj() {
    paraReloj(); queda = ELEGIR; relojT = performance.now(); pintaReloj();
    relojId = setInterval(() => {
      const now = performance.now(), dt = min(.3, (now - relojT) / 1000); relojT = now; if (box.hidden || state !== 'pick') { paraReloj(); return; }
      if (document.hidden || !$('cheats').hidden) return;
      const antes = ce(queda); queda -= dt; if (azar) { if (queda <= -.7) take(sel, true); return; }
      if (queda <= 0) { azar = true; sel = fl(rand() * shown.length); mark(); row.classList.add('azar'); queda = 0; pintaReloj(); sfx('star'); return; } // se ve cuál salió antes de seguir
      pintaReloj(); if (ce(queda) < antes && ce(queda) <= 3) sfx('ui');
    }, 100);
  }
  const mark = () => [...row.children].forEach((b, i) => b.classList.toggle('on', i === sel));
  function openCards() {
    const pool = CARDS.filter(c => (picks[c.id] || 0) < c.max && (!c.ok || c.ok())); shown = [];
    const cuantas = 2 + mod('cards'); while (shown.length < cuantas && pool.length) shown.push(pool.splice(fl(rand() * pool.length), 1)[0]);
    if (!shown.length) return;
    row.replaceChildren(); row.style.setProperty('--n', shown.length); sel = 0; openAt = performance.now(); state = 'pick'; cancelDown(); releaseJump(); inL = inR = tL = tR = 0;
    $('controls').hidden = $('pause').hidden = true; box.querySelector('h2').textContent = words280('Elegí una mejora', 'Choose an upgrade', 'Escolha uma melhoria');
    const li = LANG === 'en' ? 1 : LANG === 'pt' ? 2 : 0;
    shown.forEach((c, i) => {
      const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
      const b = el('button'), n = picks[c.id] || 0, [color, ...kind] = KIND[KIND_OF[c.id]], slot = el('span', 'slot'), lvl = el('span', 'lvl'); b.type = 'button'; b.style.setProperty('--c', color); slot.append(bigCanvas(itemSpr(c.ic), 4));
      if (c.max < 9) { // barra de niveles, como en la tiendita: lo que ya tenés, y titilando lo que sumaría
        const m = el('span', 'powMeter'); for (let q = 0; q < c.max; q++) m.append(el('i', q < n ? 'filled' : q === n ? 'next' : '')); lvl.append(m, words280('Nivel ' + (n + 1) + ' de ' + c.max, 'Level ' + (n + 1) + ' of ' + c.max, 'Nível ' + (n + 1) + ' de ' + c.max));
      } else lvl.append(words280('Efecto inmediato', 'Instant effect', 'Efeito imediato'));
      const desc = el('span', 'desc', c.d[li]); if (n && UP[c.id]) desc.append(el('span', 'up', UP[c.id](n)[li]));
      const cinta = el('span', 'kind'), rotulo = kind[li].toUpperCase(); cinta.setAttribute('aria-label', rotulo); cinta.append(bigCanvas(draw(tw(rotulo), 9, () => txt(rotulo, 0, 3, '#2b1838')), 2)); // con las letras de píxeles del juego
      b.append(cinta, slot, el('b', '', c.n[li]), desc, lvl);
      b.onpointerenter = () => { if (azar) return; sel = i; mark(); }; b.onclick = () => take(i); row.append(b);
    });
    mark(); box.hidden = false; sfx('star'); arrancaReloj();
  }
  function take(i, solo) {
    const c = shown[i]; if (!c || box.hidden || azar && !solo || performance.now() - openAt < 600) return; // medio segundo de gracia: no se elige sin querer por venir saltando
    paraReloj();
    picks[c.id] = (picks[c.id] || 0) + 1; seenPicks.push(c); const mz = save.cards || (save.cards = {}); mz[c.id] = (mz[c.id] || 0) + 1; stat('cartas'); const dice = c.f(); /* el regalo devuelve lo que tocó */ write(); box.hidden = true; state = 'run'; $('controls').hidden = $('pause').hidden = false;
    resumeT = .9; inv = max(inv, 1.6); say('✦ ' + (typeof dice === 'string' ? dice : c.n[LANG === 'en' ? 1 : LANG === 'pt' ? 2 : 0].toUpperCase()) + ' ✦', 2); sfx('buy');
  }
  document.addEventListener('keydown', e => {
    if (!box.hidden) {
      const k = e.key; e.stopImmediatePropagation(); if (e.ctrlKey || e.metaKey || e.altKey) return; e.preventDefault(); if (e.repeat || azar) return;
      if ('123'.includes(k)) take(+k - 1); else if (k === 'ArrowLeft' || k === 'a') { sel = (sel + shown.length - 1) % shown.length; mark(); } else if (k === 'ArrowRight' || k === 'd') { sel = (sel + 1) % shown.length; mark(); } else if (k === 'Enter' || k === ' ') take(sel);
      return;
    }
    // R: empezar de nuevo desde la pausa o el final, sin pasar por el menú
    if ((e.key === 'r' || e.key === 'R') && !e.ctrlKey && !e.metaKey && !e.altKey && !e.repeat && (state === 'pause' || (state === 'over' && overT <= 0)) && !document.querySelector('.sheet:not([hidden])') && !$('quitDialog').open && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) { e.stopImmediatePropagation(); startRun(); mode('run'); sfx('ui'); }
  }, true);

  /* ---- arranque y cambio de ciudad ---- */
  const run0 = startRun;
  startRun = function () {
    picks = {}; seenPicks = []; offerT = 0; orbCd = []; hairT = koN = regenT = roarCd = airCd = resumeT = 0; endlessStage = 0; due = thornDue = false; comboTop = 0; box.hidden = true; paraReloj(); run0();
    if (mod('shell')) suit = true;
  };
  const next0 = nextCity;
  nextCity = function () { next0(); if (demo || gmode === 'zen') return; if (mod('light')) bless = max(bless, 1 + 3 * mod('light')); if (mod('shell') && (pet('shell') || stage % 3 === 0)) suit = true; if (!warping && stage % 2) offerT = .001; }; // una carta cada 2 ciudades (en el 1.er cruce, el 3.º, el 5.º...); las cartas salen en el momento de cruzar, antes de que el gato esté en plena carrera

  /* ---- en cada cuadro ---- */
  // pelo erizado y jefes sin golpes: se anota el golpe acá y los enemigos caen en el cuadro siguiente
  const damage0 = damage;
  damage = function (pit, o) { const l0 = life, s0 = suit, v0 = has('seven'), b = boss, r = damage0(pit, o); if (!demo && (life < l0 || suit !== s0 || has('seven') !== v0)) { if (b) b.golpe = true; else if (has('thorn')) thornDue = true; } return r; };
  const collect0 = collect;
  collect = function (o) { collect0(o); if (o.k === 'melon' && !demo && has('fruit') && life < maxLife()) { life++; floatTxt('♥ +1', o.x, o.h + 16, '#ff8fab'); } };
  const UFF = 7; // a cuántos píxeles hay que pasar para que cuente como «por un pelo»
  const step0 = step280;
  step280 = function (dt) {
    step0(dt); if (demo || gmode === 'zen') return;
    airCd = max(0, airCd - dt); roarCd = max(0, roarCd - dt);
    if (gmode === 'endless' && stage >= endlessStage + 2) { endlessStage = stage; offerT = .1; } // en Sin fin no hay portales: una carta cada 80 segundos
    if (offerT > 0 && !boss && !roofDown && !wipe && (offerT -= dt) <= 0) { offerT = 0; due = true; }
    if (thornDue) { thornDue = false; if (!boss) { let n = 0; for (const o of [...objs]) if (o.t === 'hz' && !o.gone && !o.hid && o.d.k && o.x - dist > -40 && o.x - dist < W * .7 && defeat(o, 'kick')) n++; if (n) { shake = .2; for (let i = 0; i < 3; i++) fx.push({ ring: 40 + i * 26, x: dist, h: cat.y + 8, vx: 0, vy: 0, g: 0, d: .4 + i * .08, d0: .4 + i * .08, tint: '#ff9a3a' }); } } }
    const rg = mod('regen'); if (rg && life < maxLife()) { regenT += dt; if (regenT >= rg) { regenT = 0; life++; floatTxt('♥ +1', dist, cat.y + 26, '#ff8fab'); sfx('melon'); } } else regenT = 0;
    if (has('hair') && (hairT -= dt) <= 0) { hairT = HAIR[has('hair')]; fires.push({ x: dist + 8 * face, h: cat.y + 5, vx: face * (speedNow() + 230), vy: 0, left: min(120, W - CX), hair: 1 }); sfx('throw'); } // alcance corto: unos 120 px
    for (let i = 0; i < has('orb'); i++) { // estrellas guardianas
      orbCd[i] = max(0, (orbCd[i] || 0) - dt); if (orbCd[i]) continue; const [ox, oh] = orbPos(i);
      for (const o of objs) { if ((o.t !== 'hz' && o.t !== 'fall') || o.gone || o.hid || !o.d.k) continue; const hb = hurtBox(o); if (hb && abs(o.x + (o.ox || 0) - ox) < hb[0] / 2 + 5 && oh > hb[2] - 5 && oh < hb[2] + hb[1] + 5 && defeat(o, 'fire')) { orbCd[i] = 2.2; break; } }
    }
    if (!boss) for (const o of objs) { // por un pelo: la distancia más chica al peligro, por arriba, por abajo, adelante o atrás, mientras salta o se desliza
      if (o.t !== 'hz' || o.gone || o.nm) continue; const dx = (o.x + (o.ox || 0) - dist) * face; if (dx > 60 || dx < -90) continue;
      const hb = hurtBox(o); if (!hb) continue; const lado = max(0, abs(dx) - hb[0] / 2 - 3), alto = max(0, cat.y - hb[2] - hb[1], hb[2] - cat.y - (cat.slide > 0 && cat.gr ? SLIDE_H : CAT_H));
      if (lado < 9 && (inv > 0 || power > 0 || cat.on && cat.on.o === o)) o.nm = 1; // lo tocó, lo pisó o no corría peligro
      else if (!cat.gr || cat.slide > 0) o.hueco = min(o.hueco ?? 99, Math.hypot(lado, alto));
      if (!o.nm && dx < 0 && lado > UFF) {
        o.nm = 1; if (!(o.hueco <= UFF)) continue;
        const p = rd(5 * (1 + mod('score'))); score += p; if (comboN) comboLeft = max(comboLeft, 3.5); stat('uff'); floatTxt(words280('¡UFF! +', 'PHEW! +', 'UFA! +') + p, dist, cat.y + 24, '#9ff0ff');
      }
    }

  };
  const orbPos = i => { const a = t * 3.1 + i * 6.283 / max(1, has('orb')); return [dist + cos(a) * 25, cat.y + 8 + sin(a) * 19]; };
  const tick0 = tick;
  tick = function (dt) { if (!demo && resumeT > 0) { resumeT -= dt; return; } tick0(dt); if (due) { due = false; if (state === 'run' && !demo) openCards(); } }; // recién al final del cuadro: si justo perdió, no se abre

  /* ---- enemigos vencidos, rugido y segunda vida ---- */
  const defeat0 = defeat;
  defeat = function (o, how) {
    const s0 = score, r = defeat0(o, how); if (!r || demo || gmode === 'zen') return r; score += (score - s0) * mod('score');
    if (has('combo')) comboLeft = 6 + 3 * has('combo'); if (comboN > comboTop) tope('combo', comboTop = comboN);
    if (has('rich')) { money += has('rich'); stat('coins', has('rich')); fx.push({ coin: 1, x: o.x + (o.ox || 0), h: o.h + 10, vx: 20, vy: 130, d: .6, g: 460 }); }
    const v = mod('vamp'); if (v && ++koN >= v) { koN = 0; if (life < maxLife()) { life++; floatTxt('♥ +1', dist, cat.y + 28, '#ff5a9a'); sfx('melon'); } }
    return r;
  };
  const kick0 = doKick;
  doKick = function () {
    const before = cat.kcd; kick0(); if (!mod('roar') || roarCd > 0 || cat.kcd <= before) return;
    const list = objs.filter(o => o.t === 'hz' && !o.gone && !o.hid && o.d.k && o.x - dist > -20 && o.x - dist < W * .62); if (!list.length) return;
    roarCd = 10; shake = .15; for (let i = 0; i < 3; i++) fx.push({ ring: 46 + i * 26, x: dist, h: cat.y + 8, vx: 0, vy: 0, g: 0, d: .4 + i * .08, d0: .4 + i * .08, tint: '#ffd24a' });
    floatTxt(words280('¡GRRR!', 'ROAR!', 'GRRR!'), dist, cat.y + 32, '#ffd24a'); sfx('boss'); for (const o of list) defeat(o, 'kick');
  };
  const over0 = gameOver;
  gameOver = function () {
    if (has('seven') > 0) { runMods.seven = 0; life = 1; inv = 3; bless = 3; floatTxt(words280('¡OTRA VIDA!', 'ONE MORE LIFE!', 'MAIS UMA VIDA!'), dist, cat.y + 34, '#7dff8a'); burst(dist, cat.y + 10, ['#7dff8a', '#fff', GOLD], 22); flash = .5; sfx('star'); return; }
    if (!demo) checkAch(); // lo que se cumplió en el último segundo también cuenta
    over0();
  };

  /* ---- dibujo: estrellas, cuenta regresiva y estado de la habilidad ---- */
  const amb0 = sidewalkLife;
  sidewalkLife = function (camX, cy) {
    amb0(camX, cy); if (demo || state === 'over') return;
    for (let i = 0; i < has('orb'); i++) { const [x, h] = orbPos(i), sx = x - camX, sy = GY - h + cy + EY(dist); if (orbCd[i]) { P(sx, sy, '#8a7ad0'); continue; } EB(sx - 5, sy - 5, 11, 11, '#ffe94d30'); R(sx - 3, sy, 7, 1, '#ffe94d'); R(sx, sy - 3, 1, 7, '#ffe94d'); R(sx - 1, sy - 1, 3, 3, '#fff'); }
  };
  const hud0 = routeHUD;
  routeHUD = function (y) {
    hud0(y); if (demo || gmode === 'zen') return;
    const cd = mod('roar') ? [roarCd, 10] : mod('air') ? [airCd, 6] : mod('regen') && life < maxLife() ? [mod('regen') - regenT, mod('regen')] : mod('vamp') ? [mod('vamp') - koN, mod('vamp')] : null;
    if (cd) { const u = 1 - cd[0] / cd[1], x = 5, yy = y + 9; R(x, yy, 24, 3, INK); R(x + 1, yy + 1, rd(22 * clamp(u, 0, 1)), 1, u >= 1 ? (fl(t * 6) % 2 ? '#fff' : '#9ff0d8') : '#5ac8b0'); } // barrita debajo de los corazones
    if (resumeT > 0) txo(String(ce(resumeT / .3)), W / 2, GY * .42, '#ffe94d', INK, 4, .5, 2);
  };

  /* ---- volver de la pausa con cuenta regresiva ---- */
  const espera0 = enEspera; enEspera = () => espera0() || resumeT > 0;
  const play0 = play;
  play = function () { const back = state === 'pause' && gmode !== 'zen'; play0(); if (back && !guiaOn) resumeT = .9; }; // con la guía abierta no hace falta: ya espera un toque
  $('play').onclick = () => play();

  /* ---- tienda: cada mascota muestra su habilidad ---- */
  const store0 = store;
  store = function () {
    store0(); if (tab !== 0) return;
    [...$('items').children].forEach((b, i) => { if (!PERKS[i] || b.querySelector('.perk') || mascotaCerrada(i)) return; const s = document.createElement('small'); s.className = 'perk'; s.textContent = '✦ ' + perkText(i); b.append(s); });
    $('notice').textContent = tr(NAMES[0][save.wear[0]]) + ' · ' + perkText(save.wear[0]);
  };

  /* ---- final de partida: lo que elegiste y qué te falta poco para conseguir ---- */
  function nextGoal() {
    const have = save.money, all = [];
    for (const [id, name, costs] of POWERS) { const c = costs[plv(id)]; if (c) all.push([have / c, words280('Mejora', 'Upgrade', 'Melhoria') + ': ' + tr(name), c]); }
    COSTS[0].forEach((c, i) => { if (c && !save.owned.includes('0-' + i)) all.push([have / c, words280('Mascota', 'Pet', 'Mascote') + ': ' + tr(NAMES[0][i]), c]); });
    const ready = all.filter(q => q[0] >= 1).sort((a, b) => b[2] - a[2])[0]; if (ready) return '🎁 ' + words280('¡Ya te alcanza! ', 'You can afford it! ', 'Você já pode comprar! ') + ready[1];
    const near = all.sort((a, b) => b[0] - a[0])[0]; if (!near) return ''; const n = near[2] - have;
    return '🎯 ' + words280('Te faltan ' + n + ' monedas · ', n + ' coins to go · ', 'Faltam ' + n + ' moedas · ') + near[1];
  }
  const res0 = resultPanel;
  resultPanel = function () {
    res0(); const s = document.createElement('span'); s.className = 'nextGoal'; const li = LANG === 'en' ? 1 : LANG === 'pt' ? 2 : 0;
    const names = [...new Set(seenPicks)].map(c => c.n[li] + (picks[c.id] > 1 ? ' ×' + picks[c.id] : '')); const goal = nextGoal();
    s.textContent = (names.length ? '✦ ' + names.join(', ') + '\n' : '') + goal; if (s.textContent) $('info').append(s);
  };
}
