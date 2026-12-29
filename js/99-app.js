'use strict';
/* ============ Lo que hace de Michi Run una app: novedades, puntaje, reportes, errores y contador ============
   - NOVEDADES: solo lo que nota quien juega. Lo nuevo va arriba; al subir la versión con algo así, agregar una entrada.
   - BUZON: dirección del Apps Script (buzon.gs) que anota en la planilla de Fede. Vacía = no se muestran el puntaje ni los reportes.
   - GoatCounter: cuenta visitas y usos, sin cookies ni identificadores. Solo en la página publicada, nunca en las pruebas.
   Nada de esto pide nombre, mail ni edad, y nunca viajan los nombres de los perfiles (ver privacidad.html).
   localStorage.michiApp = { v: última novedad vista, d: 1 si este dispositivo ya se contó, r: patitas, p: 1 si ya se le pidió puntaje }. Es del dispositivo, no del perfil. */
let BUZON = 'https://script.google.com/macros/s/AKfycbzlqBO1uCLYs9W58SKYm_iFaTIsm-HMJCWF7CepNWLAy4E9LFJpFYe__Wj3_kZ_W5yP8g/exec';
const PUBLICADO = location.hostname === 'federicocapucci.github.io', PEDIR_PUNTAJE = 5; // partidas antes de pedir las patitas, una sola vez
const NOVEDADES = [
  ['3.9.22', [
    ['Caminos nuevos en Madrid, Mumbai, Auckland, Sídney y Hawái, del día a la noche.', 'New routes in Madrid, Mumbai, Auckland, Sydney and Hawaii, from day to night.', 'Caminhos novos em Madri, Mumbai, Auckland, Sydney e Havaí, do dia à noite.']]],
  ['3.9.21', [
    ['Caminos nuevos en Córdoba, Dallas, Dubái, Miami y Seúl, con escenas que cambian de orden en cada pasada.', 'New routes in Córdoba, Dallas, Dubai, Miami and Seoul, with scenes that change order every time.', 'Caminhos novos em Córdoba, Dallas, Dubai, Miami e Seul, com cenas que mudam de ordem a cada passagem.']]],
  ['3.9.20', [
    ['Botones nuevos en pantalla táctil: más livianos, con una flecha y un michi que se mueve al tocarlos.', 'New touch buttons: lighter, with an arrow and a little cat that moves when you tap them.', 'Botões novos na tela de toque: mais leves, com uma seta e um gatinho que se mexe ao tocar.']]],
  ['3.9.19', [
    ['El juego arranca en el idioma de tu dispositivo. Se cambia con las banderas de la portada.', 'The game now starts in your device’s language. Use the flags on the cover to change it.', 'O jogo começa no idioma do seu aparelho. Dá para trocar pelas bandeiras da capa.']]],
  ['3.9.18', [
    ['Los 50 jefes están dibujados de nuevo: cada uno se mueve, avisa y ataca a su manera.', 'All 50 bosses have been redrawn: each one moves, warns and attacks in its own way.', 'Os 50 chefes foram redesenhados: cada um se move, avisa e ataca do seu jeito.'],
    ['Los golpes ahora coinciden con el dibujo: si no lo tocás, no te lastima.', 'Hits now match the drawing: if you do not touch it, it does not hurt you.', 'Os golpes agora seguem o desenho: se você não encostar, não machuca.']]],
  ['3.9.16', [
    ['En Modos de juego podés elegir en qué ciudad empezar, y cada modo tiene su ícono.', 'In Game modes you can now pick your starting city, and each mode has its own icon.', 'Em Modos de jogo dá para escolher a cidade onde começar, e cada modo tem seu ícone.']]],
  ['3.9.15', [
    ['Los nueve mundos secretos, hechos de nuevo: cada uno tiene un camino distinto y su calle también cambió.', 'The nine secret worlds, made anew: each one has its own kind of route, and its street has changed too.', 'Os nove mundos secretos, refeitos: cada um tem um caminho diferente e a rua também mudou.'],
    ['Flotar en la base lunar, nadar en un galeón hundido, escapar de un T. rex, cruzar una casa a oscuras y correr sobre el tren de los regalos.', 'Float through the moon base, swim in a sunken galleon, escape a T. rex, cross a house in the dark and run along the gift train.', 'Flutuar na base lunar, nadar num galeão afundado, fugir de um T. rex, atravessar uma casa no escuro e correr pelo trem dos presentes.'],
    ['Ojo: ahora son más difíciles que las ciudades.', 'Watch out: they are now harder than the cities.', 'Cuidado: agora são mais difíceis que as cidades.']
  ]],
  ['3.9.14', [
    ['Ocho caminos nuevos para descubrir: Río de Janeiro, San Francisco, Lisboa, Santorini, Cuzco, Ciudad del Cabo, Bergen y Santiago.', 'Eight new routes to discover: Rio de Janeiro, San Francisco, Lisbon, Santorini, Cusco, Cape Town, Bergen and Santiago.', 'Oito caminhos novos para descobrir: Rio de Janeiro, São Francisco, Lisboa, Santorini, Cusco, Cidade do Cabo, Bergen e Santiago.'],
    ['Hay de todo: Machu Picchu entre las nubes, una playa de pingüinos, un bosque de trols y una bajada en esquíes.', 'There is a bit of everything: Machu Picchu in the clouds, a penguin beach, a troll forest and a ski run.', 'Tem de tudo: Machu Picchu entre as nuvens, uma praia de pinguins, uma floresta de trolls e uma descida de esqui.'],
    ['En Zen, quedarse siempre en una ciudad se elige dentro del menú de ciudades.', 'In Zen, staying in one city forever is now an option inside the city menu.', 'No Zen, ficar sempre numa cidade agora se escolhe dentro do menu de cidades.'],
    ['Volver al menú va directo al menú principal.', 'Back to menu now goes straight to the main menu.', 'Voltar ao menu agora vai direto ao menu principal.']]],
  ['3.9.5', [
    ['En Los Ángeles se entra a un estudio de cine: sets distintos cada vez y la salida por atrás del cartel de Hollywood.', 'In Los Angeles you can run through a film studio: different sets every time, and out behind the Hollywood sign.', 'Em Los Angeles dá para entrar num estúdio de cinema: cenários diferentes a cada vez e a saída por trás do letreiro de Hollywood.'],
    ['Los Ángeles nueva: el cerro con el cartel, el muelle, el teatro para trepar y las estrellas en la vereda.', 'A new Los Angeles: the hill with the sign, the pier, a theatre to climb and stars on the sidewalk.', 'Los Angeles nova: o morro com o letreiro, o píer, o teatro para escalar e as estrelas na calçada.'],
    ['La gente de la calle cambia de pelo, de piel y de ropa.', 'People on the street now come with different hair, skin and clothes.', 'As pessoas da rua agora mudam de cabelo, pele e roupa.'],
    ['La tarjeta Regalo sorpresa trae monedas al azar, ¡hasta 100!', 'The Surprise gift card now gives random coins, up to 100!', 'A carta Presente surpresa traz moedas ao acaso, até 100!']]],
  ['3.9.0', [
    ['Esta lista de novedades, y reportes y puntaje desde Opciones.', 'This list of what’s new, plus reports and ratings from Options.', 'Esta lista de novidades, e avisos e notas pelas Opções.']]],
  ['3.8.89', [
    ['Los jefes se aceleran cada vez que pierden energía.', 'Bosses speed up every time they lose energy.', 'Os chefes aceleram cada vez que perdem energia.'],
    ['Bandadas de pájaros a distintas alturas, y palomas que levantan vuelo.', 'Flocks of birds at different heights, and pigeons that take off.', 'Bandos de pássaros em alturas diferentes, e pombas que levantam voo.']]],
  ['3.8.80', [
    ['Menú más simple en el celular. Mantené apretado Jugar para arrancar directo.', 'Simpler menu on phones. Hold Play to start right away.', 'Menu mais simples no celular. Segure Jogar para começar direto.'],
    ['Las mascotas se eligen en tarjetas que se deslizan.', 'Pick your pet from cards you can swipe.', 'Escolha o mascote em cartas que deslizam.']]],
  ['3.8.74', [
    ['Premios por jugar varios días seguidos. ¡A los 10 días llega el unicornio!', 'Prizes for playing several days in a row. The unicorn arrives on day 10!', 'Prêmios por jogar vários dias seguidos. No 10.º dia chega o unicórnio!']]],
  ['3.8.71', [
    ['Cuando llueve, el cielo se nubla.', 'The sky gets cloudy when it rains.', 'Quando chove, o céu fica nublado.']]],
  ['3.8.67', [
    ['Hay un jefe cada 2 ciudades.', 'There is a boss every 2 cities.', 'Há um chefe a cada 2 cidades.']]],
  ['3.8.56', [
    ['En Zen podés pasear por la calle, por el camino alternativo o por los dos.', 'In Zen you can stroll along the street, the alternative route or both.', 'No Zen dá para passear pela rua, pelo caminho alternativo ou pelos dois.']]],
  ['3.8.55', [
    ['Los animales caminan mejor y tienen ataques nuevos.', 'Animals walk better and have new attacks.', 'Os animais andam melhor e têm ataques novos.']]],
  ['3.8.38', [
    ['Se puede jugar con un control de Xbox.', 'You can play with an Xbox controller.', 'Dá para jogar com um controle de Xbox.']]],
  ['3.8.36', [
    ['Dos compañeros nuevos, y cada uno ayuda a su manera.', 'Two new companions, and each one helps in its own way.', 'Dois companheiros novos, e cada um ajuda do seu jeito.']]],
  ['3.8.29', [
    ['Sección Tarjetas en el pasaporte, 12 cartas nuevas y más desafíos y logros.', 'A Cards section in the passport, 12 new cards, and more challenges and achievements.', 'Seção Cartas no passaporte, 12 cartas novas e mais desafios e conquistas.']]],
  ['3.8.27', [
    ['Hasta 3 perfiles por dispositivo, cada uno con su progreso.', 'Up to 3 profiles per device, each with its own progress.', 'Até 3 perfis por dispositivo, cada um com seu progresso.'],
    ['El mundo Navidad se abre para todos en las fiestas.', 'The Christmas world opens for everyone during the holidays.', 'O mundo Natal abre para todos nas festas.']]],
  ['3.8.24', [
    ['Lisboa renovada, con el Elevador de Santa Justa para trepar.', 'A new look for Lisbon, with the Santa Justa Lift to climb.', 'Lisboa renovada, com o Elevador de Santa Justa para escalar.']]],
  ['3.8.20', [
    ['Todo el juego en español, inglés y portugués.', 'The whole game in Spanish, English and Portuguese.', 'O jogo inteiro em espanhol, inglês e português.']]]
];

{
  const css = document.createElement('style');
  css.textContent = `#hojaApp article{width:min(94vw,460px);display:flex;flex-direction:column;gap:8px}#hojaCaja{display:grid;gap:9px;overflow:auto;touch-action:pan-y;align-content:start;min-height:0}
#hojaApp{z-index:7}#hojaNota{min-height:18px;text-align:center;font-size:13px;line-height:1.3;color:#9ff0d8}#hojaNota:empty{min-height:0}#hojaNota.malo{color:#ffb3bd}
.nove{background:#392452;border-radius:10px;padding:9px 12px 10px;color:#fff1d6;font-size:14px;line-height:1.35;text-align:left}.nove b{color:#ffd766;font-size:15px}.nove p{margin:5px 0 0;padding-left:14px;position:relative}.nove p::before{content:"";position:absolute;left:1px;top:.5em;width:5px;height:5px;background:#9ff0d8}
#hojaCaja>p{margin:0;text-align:center;font-size:14px;line-height:1.35;color:#fff1d6}#hojaCaja>small{text-align:center;color:#ffde75;font-size:12px;line-height:1.35}
.patitas{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.patitas button{min-width:0;padding:7px 2px 10px}.patitas canvas{image-rendering:pixelated;opacity:.38}.patitas .si canvas{opacity:1}
.temas{display:grid;grid-template-columns:1fr 1fr;gap:6px}.temas button{font-size:14px;min-width:0}
#hojaClave{width:100%;box-sizing:border-box;border-radius:10px;border:3px solid #251332;background:#2a184a;color:#fff2cc;font-size:17px;padding:10px;user-select:text;-webkit-user-select:text}
#hojaTexto{width:100%;box-sizing:border-box;height:96px;resize:none;border-radius:10px;border:3px solid #251332;background:#2a184a;color:#fff2cc;font-size:16px;line-height:1.3;padding:8px 10px;user-select:text;-webkit-user-select:text}
#appBotones{display:grid;gap:7px;margin-top:10px}#appBotones button{font-size:14px;min-height:40px}#appBotones a{color:#ffde75;font-size:13px;text-underline-offset:3px;padding:6px}`;
  document.head.append(css);

  /* ---- lo que se recuerda en el dispositivo ---- */
  let app = {}; try { const q = JSON.parse(localStorage.michiApp || '{}'); if (q && typeof q === 'object' && !Array.isArray(q)) app = q; } catch { }
  const guarda = () => { try { localStorage.michiApp = JSON.stringify(app); return true; } catch { return false; } };

  /* ---- la ventana, una para todo ---- */
  const hoja = atlasEl('div', '', 'sheet'), art = atlasEl('article'), cab = atlasEl('header'), tit = atlasEl('span'), x = atlasButton('✕', () => cierra()), caja = atlasEl('div'), nota = atlasEl('div'); let vuelve = false;
  hoja.id = 'hojaApp'; hoja.hidden = true; art.setAttribute('role', 'dialog'); art.setAttribute('aria-modal', 'true'); art.setAttribute('aria-labelledby', 'hojaTitulo'); tit.id = 'hojaTitulo'; x.id = 'closeHoja'; caja.id = 'hojaCaja'; nota.id = 'hojaNota'; nota.setAttribute('role', 'status');
  cab.append(tit, x); art.append(cab, caja, nota); hoja.append(art); document.body.append(hoja);
  const avisoHoja = (s, malo) => { nota.textContent = s || ''; nota.className = malo ? 'malo' : ''; };
  function cierra() { sfx('ui'); hoja.hidden = true; if (vuelve) { vuelve = false; optLabels(); $('options').hidden = false; } }
  function abre(titulo) { if (!$('options').hidden) { vuelve = true; $('options').hidden = true; } tit.textContent = titulo; x.setAttribute('aria-label', words280('Cerrar', 'Close', 'Fechar')); caja.replaceChildren(); caja.scrollTop = 0; avisoHoja(''); hoja.hidden = false; }
  // antes que el resto de las teclas: con esta ventana abierta, nada llega al juego
  document.addEventListener('keydown', e => { if (hoja.hidden) return; if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cierra(); } else e.stopPropagation(); }, true); // las flechas y Espacio ya las resolvió 99-teclado; el botón elegido sigue andando con Enter

  /* ---- novedades ---- */
  const ultima = NOVEDADES[0][0];
  function abreNovedades() {
    abre(words280('Novedades', 'What’s new', 'Novidades')); app.v = ultima; guarda();
    for (const [v, l] of NOVEDADES) { const s = atlasEl('section', '', 'nove'); s.append(atlasEl('b', words280('Versión ', 'Version ', 'Versão ') + v)); for (const q of l) s.append(atlasEl('p', words280(...q))); caja.append(s); }
  }
  // avisos del menú: de a uno, sin tapar a otro y sin ninguna ventana abierta
  const libre = () => state === 'home' && $('aviso').hidden && [...document.querySelectorAll('.sheet')].every(q => q.hidden);
  let reintento = 0;
  function miraAvisos() {
    clearTimeout(reintento); if (state === 'home' && !$('aviso').hidden) { reintento = setTimeout(miraAvisos, 2000); return; } // hay otro aviso (Navidad, monedas): espera su turno
    if (!libre()) return; const jugo = save.games > 0;
    if (app.v !== ultima) { if (!jugo) { app.v = ultima; guarda(); return; } app.v = ultima; guarda(); avisa(words280('✦ ¡Hay novedades! Tocá para verlas', '✦ There’s something new! Tap to see it', '✦ Há novidades! Toque para ver'), () => { wake(); sfx('ui'); abreNovedades(); }); return; }
    if (BUZON && !app.r && !app.p && save.games >= PEDIR_PUNTAJE) { app.p = 1; guarda(); avisa(words280('¿Te gusta Michi Run? Tocá para ponerle patitas', 'Enjoying Michi Run? Tap to rate it', 'Gosta do Michi Run? Toque para dar uma nota'), () => { wake(); sfx('ui'); abrePuntaje(); }); }
  }
  { const mode0 = mode; mode = function (...q) { const r = mode0(...q); if (state === 'home') setTimeout(miraAvisos, 1200); return r; }; }

  $('dias').addEventListener('click', () => setTimeout(miraAvisos, 1200)); // al cerrar el premio del día

  /* ---- envío a la planilla ---- */
  const enMarcha = () => !demo && ['run', 'pause', 'over', 'pick'].includes(state);
  const navegador = () => { const u = navigator.userAgent, so = /Android/.test(u) ? 'Android' : /iPhone|iPad|iPod/.test(u) || (/Mac/.test(u) && navigator.maxTouchPoints > 1) ? 'iOS' : /Windows/.test(u) ? 'Windows' : /CrOS/.test(u) ? 'ChromeOS' : /Mac/.test(u) ? 'Mac' : /Linux/.test(u) ? 'Linux' : '?', m = u.match(/(Edg|OPR|SamsungBrowser|Firefox|FxiOS|CriOS|Chrome)\/(\d+)/) || u.match(/(Version)\/(\d+).*Safari/); return so + ' · ' + (m ? m[1].replace('Version', 'Safari') + ' ' + m[2] : '?'); };
  const datos = () => ({ version: MICHI_VERSION, ciudad: enMarcha() ? TH[z].name : '', modo: enMarcha() ? gmode : '', con: dispositivo, equipo: navegador(), pantalla: innerWidth + 'x' + innerHeight, idioma: LANG });
  async function manda(o) { // texto plano a propósito: así el navegador no pide permiso previo, que Apps Script no contesta
    if (!BUZON) return false; const c = new AbortController(), t = setTimeout(() => c.abort(), 15000);
    try { const r = await fetch(BUZON, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ ...datos(), ...o }), signal: c.signal, credentials: 'omit' }); return r.ok && (await r.json()).ok === true; } catch { return false; } finally { clearTimeout(t); }
  }
  const falla = () => avisoHoja(words280('No se pudo enviar. Fijate si hay internet y probá de nuevo.', 'It couldn’t be sent. Check your connection and try again.', 'Não foi possível enviar. Veja se há internet e tente de novo.'), true);

  /* ---- puntaje: de 1 a 5 patitas ---- */
  const patita = () => cache('patitaApp', () => S(13, 12, () => { const c = '#ffb0c8'; EB(0, 3, 3, 4, c); EB(3, 0, 3, 4, c); EB(7, 0, 3, 4, c); EB(10, 3, 3, 4, c); EB(3, 5, 7, 6, c); }));
  function abrePuntaje() {
    abre(words280('¿Cuántas patitas?', 'How many paws?', 'Quantas patinhas?')); let n = app.r || 0, ocupado = false;
    const fila = atlasEl('div', '', 'patitas'), va = atlasButton(words280('Enviar', 'Send', 'Enviar'), async () => {
      if (ocupado) return; if (!n) { avisoHoja(words280('Elegí de 1 a 5 patitas.', 'Pick 1 to 5 paws.', 'Escolha de 1 a 5 patinhas.'), true); return; }
      ocupado = va.disabled = true; avisoHoja(words280('Enviando…', 'Sending…', 'Enviando…')); const ok = await manda({ tipo: 'puntaje', patitas: n, antes: app.r || 0 }); ocupado = va.disabled = false;
      if (!ok) { falla(); return; } app.r = n; guarda(); sfx('souv'); avisoHoja(words280('¡Gracias! Ya lo recibimos.', 'Thank you! We got it.', 'Obrigado! Já recebemos.'));
    }, 'gold');
    const pinta = () => [...fila.children].forEach((b, i) => { b.classList.toggle('si', i < n); b.setAttribute('aria-pressed', String(i + 1 === n)); });
    for (let i = 1; i <= 5; i++) { const b = atlasButton('', () => { n = i; sfx('ui'); avisoHoja(''); pinta(); }); b.setAttribute('aria-label', i + ' / 5'); b.append(bigCanvas(patita(), 3)); fila.append(b); }
    pinta(); caja.append(atlasEl('p', words280('¿Qué te parece Michi Run?', 'What do you think of Michi Run?', 'O que você acha do Michi Run?')), fila, va);
  }

  /* ---- reportes ---- */
  const TEMAS = [['anda', 'Algo no anda', 'Something’s broken', 'Algo não funciona'], ['ve', 'Algo se ve raro', 'Something looks odd', 'Algo está estranho'], ['idea', 'Tengo una idea', 'I have an idea', 'Tenho uma ideia'], ['otra', 'Otra cosa', 'Something else', 'Outra coisa']];
  let borrador = { t: '', s: '' }, ultimoEnvio = -1e9;
  function abreReporte() {
    abre(words280('Reportar o contar una idea', 'Report or share an idea', 'Avisar ou contar uma ideia')); let ocupado = false;
    const fila = atlasEl('div', '', 'temas'), txt0 = document.createElement('textarea'), pinta = () => [...fila.children].forEach((b, i) => { b.classList.toggle('gold', TEMAS[i][0] === borrador.t); b.setAttribute('aria-pressed', String(TEMAS[i][0] === borrador.t)); });
    for (const [k, ...n] of TEMAS) fila.append(atlasButton(words280(...n), () => { borrador.t = k; sfx('ui'); avisoHoja(''); pinta(); }));
    txt0.id = 'hojaTexto'; txt0.maxLength = 400; txt0.value = borrador.s; txt0.placeholder = words280('Contanos qué pasó o qué se te ocurrió', 'Tell us what happened or what you came up with', 'Conte o que aconteceu ou o que você pensou'); txt0.setAttribute('aria-label', txt0.placeholder); txt0.oninput = () => { borrador.s = txt0.value; avisoHoja(''); };
    const va = atlasButton(words280('Enviar', 'Send', 'Enviar'), async () => {
      if (ocupado) return; const s = borrador.s.trim();
      if (!borrador.t) { avisoHoja(words280('Elegí un tema.', 'Pick a topic.', 'Escolha um tema.'), true); return; }
      if (s.length < 4) { avisoHoja(words280('Contanos un poco más.', 'Tell us a bit more.', 'Conte um pouco mais.'), true); return; }
      if (performance.now() - ultimoEnvio < 20000) { avisoHoja(words280('Esperá unos segundos para mandar otro.', 'Wait a few seconds before sending another.', 'Espere alguns segundos para mandar outro.'), true); return; }
      ocupado = va.disabled = true; avisoHoja(words280('Enviando…', 'Sending…', 'Enviando…')); const ok = await manda({ tipo: 'reporte', tema: borrador.t, texto: s }); ocupado = va.disabled = false;
      if (!ok) { falla(); return; } ultimoEnvio = performance.now(); borrador = { t: '', s: '' }; txt0.value = ''; pinta(); sfx('souv'); avisoHoja(words280('¡Gracias! Ya lo recibimos.', 'Thank you! We got it.', 'Obrigado! Já recebemos.'));
    }, 'gold');
    pinta(); caja.append(fila, txt0, atlasEl('small', words280('No escribas tu nombre, tu teléfono ni tu mail.', 'Don’t write your name, phone number or email.', 'Não escreva seu nome, telefone nem e-mail.')), va);
  }

  /* ---- errores del juego: se avisan solos, sin repetir y como mucho 3 por visita ---- */
  const vistos = new Set();
  function anotaError(msg, donde) {
    if (!PUBLICADO || !BUZON || vistos.size >= 3) return; const k = String(msg).slice(0, 200) + '|' + donde; if (vistos.has(k)) return; vistos.add(k); manda({ tipo: 'error', texto: String(msg).slice(0, 200), donde: String(donde).slice(0, 160) });
  }
  const propio = s => typeof s === 'string' && s.includes(location.host); // los de extensiones del navegador no interesan
  addEventListener('error', e => { if (e.message && propio(e.filename)) anotaError(e.message, e.filename.split('/').pop() + ':' + e.lineno + ':' + e.colno); });
  addEventListener('unhandledrejection', e => { const s = e.reason?.stack; if (propio(s)) anotaError(e.reason.message, (s.match(/[\w.-]+\.js[^\s)]*/) || [''])[0]); });

  /* ---- contador ---- */
  // en fila, uno cada 0,7 s: GoatCounter rechaza más de 4 por segundo
  let cola = [], listo = false, saliendo = 0;
  const saca = () => { if (saliendo || !listo || !cola.length) return; window.goatcounter.count(cola.shift()); saliendo = setTimeout(() => { saliendo = 0; saca(); }, 700); };
  const cuenta = (path, title) => { const o = { path, title: title || path, event: true }; if (cola.length < 20) cola.push(o); saca(); };
  const cuentaJuego = (p, t) => { if (PUBLICADO && !demo && !save.invicto) cuenta(p, t); };
  if (PUBLICADO && !navigator.globalPrivacyControl && navigator.doNotTrack !== '1') addEventListener('load', () => { // recién con el juego cargado: si un bloqueador lo frena, no pasa nada
    const s = document.createElement('script'); s.async = true; s.src = 'https://gc.zgo.at/count.js'; s.dataset.goatcounter = 'https://michirun.goatcounter.com/count'; s.dataset.goatcounterSettings = '{"no_onload":true}';
    s.onload = () => { if (!window.goatcounter?.count) return; cola.unshift({ path: '/michi-run/', title: 'Michi Run' }); listo = true; saca();
      if (!app.d) { app.d = 1; if (guarda()) cuenta('dispositivo-nuevo', 'Dispositivo nuevo'); } // sin poder guardar, se contaría en cada visita
      cuenta('idioma-' + LANG); cuenta('con-' + dispositivo); if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) cuenta('como-app', 'Abierto como app'); };
    document.head.append(s);
  });
  const start0 = startRun; startRun = function (...q) { const r = start0(...q); cuentaJuego('partida-' + gmode, 'Partida: ' + gmode); return r; };
  const over0 = gameOver; gameOver = function (...q) { const r = over0(...q); cuentaJuego('final-' + (stage + 1), 'Terminó en la ciudad n.º ' + (stage + 1)); if (culpa?.jefe != null) cuentaJuego('perdio-jefe/' + TH[culpa.jefe].name, 'Perdió con el jefe de ' + TH[culpa.jefe].name); return r; };
  const win0 = bossWin; bossWin = function (...q) { cuentaJuego('vencio-jefe/' + TH[z].name, 'Venció al jefe de ' + TH[z].name); return win0(...q); };

  /* ---- clave de los trucos: 10 toques sobre la versión ---- */
  function abreClave() {
    abre(words280('Clave', 'Key', 'Chave')); const inp = document.createElement('input'); let ocupado = false;
    if (esDueno) { caja.append(atlasEl('p', words280('Los trucos están activados en este dispositivo.', 'Cheats are on for this device.', 'Os truques estão ativados neste dispositivo.')), atlasButton(words280('Ver los trucos', 'See the cheats', 'Ver os truques'), () => { hoja.hidden = true; vuelve = false; openCheats(); }, 'gold'), atlasButton(words280('Apagarlos acá', 'Turn them off here', 'Desativar aqui'), () => { esDueno = false; try { localStorage.removeItem('michiDueno'); } catch { } delete save.trucos; delete save.invicto; write(); trucosBtn(); cierra(); })); return; }
    inp.id = 'hojaClave'; inp.type = 'text'; inp.maxLength = 60; inp.autocomplete = 'off'; inp.autocapitalize = 'none'; inp.spellcheck = false; inp.setAttribute('aria-label', words280('Clave', 'Key', 'Chave'));
    const va = atlasButton(words280('Entrar', 'Enter', 'Entrar'), async () => {
      if (ocupado) return; ocupado = va.disabled = true; let h = ''; const s = inp.value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim().replace(/\s+/g, ' ');
      try { h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('michi-run|' + s)))].map(b => b.toString(16).padStart(2, '0')).join(''); } catch { }
      if (h !== CLAVE_TRUCOS) { await new Promise(r => setTimeout(r, 800)); ocupado = va.disabled = false; avisoHoja(words280('No es esa.', 'That’s not it.', 'Não é essa.'), true); return; }
      ocupado = va.disabled = false; esDueno = true; try { localStorage.michiDueno = h; } catch { } sfx('souv'); if (hoja.hidden) return; hoja.hidden = true; vuelve = false; openCheats();
    }, 'gold');
    inp.oninput = () => avisoHoja(''); inp.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); va.click(); } }; caja.append(inp, va);
  }
  multiTap($('gameVersion').parentElement, abreClave);

  /* ---- botones en Opciones ---- */
  const esIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1), comoApp = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const nuevo = atlasButton('', () => { sfx('ui'); abreNovedades(); }), rep = atlasButton('', () => { sfx('ui'); abreReporte(); }), pun = atlasButton('', () => { sfx('ui'); abrePuntaje(); });
  const inst = atlasButton('', () => { sfx('ui'); if (!$('installGame').hidden) { $('installGame').click(); inst.hidden = true; return; } abre(words280('Instalar Michi Run', 'Install Michi Run', 'Instalar Michi Run')); caja.append(atlasEl('p', words280('Tocá el botón Compartir del navegador y elegí «Agregar a inicio». El juego queda con su ícono, como una app.', 'Tap the browser’s Share button and choose “Add to Home Screen”. The game gets its own icon, like an app.', 'Toque no botão Compartilhar do navegador e escolha «Adicionar à Tela de Início». O jogo fica com seu ícone, como um app.'))); });
  const priv = atlasEl('a'), bots = atlasEl('div'); bots.id = 'appBotones'; priv.href = 'privacidad.html'; priv.target = '_blank'; priv.rel = 'noopener'; nuevo.id = 'novedadesBtn'; rep.id = 'reporteBtn'; pun.id = 'puntajeBtn'; inst.id = 'instalarBtn';
  bots.append(nuevo, priv); $('optList').querySelector('details').append(bots); $('codeBtn').after(inst, pun, rep);
  const opts1 = optLabels;
  optLabels = function () {
    opts1(); nuevo.textContent = words280('✦ Novedades', '✦ What’s new', '✦ Novidades'); priv.textContent = words280('Privacidad', 'Privacy', 'Privacidade'); priv.href = 'privacidad.html#' + LANG;
    pun.textContent = words280('Ponerle patitas al juego', 'Rate the game', 'Dar uma nota ao jogo'); rep.textContent = words280('Reportar o contar una idea', 'Report or share an idea', 'Avisar ou contar uma ideia'); inst.textContent = words280('↓ Instalar como app', '↓ Install as an app', '↓ Instalar como app');
    pun.hidden = rep.hidden = !BUZON; inst.hidden = comoApp() || ($('installGame').hidden && !esIOS);
  };
  const lang0 = applyLang; applyLang = function (l) { lang0(l); if (!$('options').hidden) optLabels(); };
}
