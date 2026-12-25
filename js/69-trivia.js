'use strict';
// La clave de cada país es su primer destino en la lista original.
const quizCapitals={
  0:'Tokio',1:'París',2:'El Cairo',3:'Washington D. C.',4:'Atenas',5:'Ciudad de México',
  6:'Roma',7:'Lisboa',8:'Buenos Aires',9:'Canberra',10:'Pretoria',11:'Pekín',12:'Moscú',
  14:'Brasilia',17:'Madrid',19:'Ottawa',20:'Ámsterdam',22:'Oslo',23:'La Habana',
  32:'Berlín',33:'Seúl',34:'Bangkok',35:'Wellington',37:'Londres',40:'Santiago',41:'Lima',
  42:'Nueva Delhi',45:'Ankara',46:'Abu Dabi',47:'Tallin'
};
function quizNation(i){
  return cityIds().find(x=>TH[x].country===TH[i].country);
}
function capitalFact(i){
  const key=quizNation(i);
  return (key===10?'Capital administrativa':'Capital')+' de '+TH[i].country+' · '+quizCapitals[key];
}
const souvenirQuiz=`¿De qué están hechas las bolitas de dango?|Arroz|Manzana|Papa
¿A qué se parece la forma del croissant?|Una luna creciente|Una estrella|Un corazón
¿Qué recordaba el escarabajo a los antiguos egipcios al empujar su bola?|El Sol cruzando el cielo|Un árbol creciendo|Una vela encendida
¿Sobre qué escribía el periodista que hizo famosa a «la Gran Manzana»?|Carreras de caballos|Recetas de cocina|Viajes en barco
¿Para qué ayudan las paredes blancas de Santorini?|Para que adentro esté más fresco|Para que no entre el viento|Para que crezcan flores
¿Qué envuelve el relleno de un taco?|Una tortilla|Una hoja de lechuga|Un pan de hamburguesa
¿Con qué se puede servir el gelato italiano en capas?|Una paleta plana|Una pajita|Un tenedor
¿Qué masa rodea la crema del pastel de nata?|Hojaldre|Pan de molde|Masa de pizza
¿Qué tiene la bombilla del mate en la punta que va en la yerba?|Un filtro|Una rueda|Una campana
¿Todos los búmeranes están diseñados para volver?|Solo algunos|Todos|Ninguno
¿Qué hay en el centro de una protea rey?|Muchas florecitas|Una perla|Un solo pétalo
¿Qué forma la capa crocante del tanghulu?|Azúcar|Queso|Arroz
¿Qué matrioska se suele tallar primero?|La más chiquita|La más grande|La del medio
¿Qué fruta puede llevar el alfajor cordobés de la ficha?|Membrillo|Coco verde|Limón en rodajas
¿Qué líquido encontrás al abrir un coco fresco?|Agua de coco|Leche de almendras|Agua de rosas
¿De dónde viene el color rosa del flamenco?|De su comida|Del atardecer|Del agua de lluvia
¿Qué hacen sonar los tranvías de cable de San Francisco?|Una campana|Un violín|Un tambor
¿Qué le da a un churro sus surcos?|Una boquilla con forma de estrella|El azúcar de arriba|El chocolate caliente
¿Con qué se puede armar el mosaico del lagarto de Gaudí?|Trocitos de cerámica|Hojas secas|Hilos de lana
¿Cuántas puntas tiene la hoja de arce de la bandera canadiense?|11|3|20
¿Desde dónde brota un tulipán?|Un bulbo|Una piña de pino|Una rama de rosal
¿Qué rodea parte del arroz del onigiri de la ficha?|Alga nori|Papel de regalo|Una hoja de menta
¿Qué rasgo tienen muchos troles de los cuentos noruegos?|Una nariz enorme|Una cola de pez|Un pico de pato
¿Qué produce el sonido de las maracas?|Bolitas que chocan por dentro|Cuerdas que vibran|Teclas de madera
¿Qué rompe las rocas de la Luna en pedacitos?|Impactos de rocas espaciales|La lluvia|El viento
¿Qué material forma las capas de muchas perlas?|Nácar|Lana|Hielo
¿Qué pasa al comprimir un resorte?|Sus vueltas se acercan|Se hace más largo|Se convierte en un aro
¿Qué hace que los copos de una bola de nieve vuelvan a subir?|Agitar la bola|Apagar la luz|Soplar por fuera
¿Cómo queda el azúcar de un chupetín duro sin cristales grandes?|Liso como el vidrio|Esponjoso como pan|Blando como algodón
¿Qué guarda una calabaza adentro?|Semillas|Plumas|Conchitas
¿Qué mantiene unidas las paredes de una casita de galletas?|Glaseado seco|Harina suelta|Agua fría
¿Para qué sirve el taco alto de una bota vaquera al montar?|Evita que el pie atraviese el estribo|Ayuda a saltar más alto|Hace girar la silla
¿Cuántas tiras de masa forman el nudo de un brezel tradicional?|Una|Cinco|Diez
¿Qué dibujan las bailarinas coreanas al juntar sus abanicos?|Flores y olas|Letras de metal|Mapas de carreteras
¿Qué hacen las gotas de agua en una hoja de loto?|Ruedan como bolitas|Se vuelven verdes|Se convierten en hielo
¿De dónde viene originalmente la fruta kiwi?|China|Canadá|Egipto
¿Qué representa el giglio de Florencia?|Una flor roja|Un caballo blanco|Un barco azul
¿Para qué se usa la tetera al preparar té?|Para dejar reposar las hojas|Para moler las hojas|Para congelar el agua
¿Qué podés usar además de flores para armar un lei?|Conchitas|Cubitos de hielo|Agua de mar
¿Qué símbolo de las estrellas de Hollywood representa el cine?|Una cámara|Una raqueta|Un avión
¿A qué se parece la flor del copihue?|Una campana|Un cubo|Una rueda
¿Qué parte del cuerpo abrigan las solapas del chullo?|Las orejas|Las rodillas|Las manos
¿Qué significa chai?|Té|Café|Leche
¿Qué animal aparece en la moneda griega de un euro?|Una lechuza|Un león|Un delfín
¿Cómo se hace una máscara de papel maché?|Con capas de papel y pegamento|Tallando hielo|Tejiendo lana
¿Cómo se llama el amuleto turco con forma de ojo?|Nazar|Dallah|Lei
¿Qué bebida se sirve con una dallah?|Café árabe|Limonada|Mate
¿Qué se muele para preparar mazapán?|Almendras|Granos de café|Pimienta
¿Qué objeto puede parecer de goma como una varita al moverlo?|Un lápiz|Una almohada|Un ovillo
¿Qué encontraron dentro de algunos huevos fósiles de dinosaurio?|Huesitos de la cría|Hojas de té|Monedas de oro`.split('\n').map(line=>line.split('|'));
function quizShuffle(a){
  for(let n=a.length-1;n>0;n--){const j=fl(Math.random()*(n+1));[a[n],a[j]]=[a[j],a[n]];}
  return a;
}
function quizBank(){
  const cards=[],cities=cityIds(),countries=Object.keys(quizCapitals).map(Number);
  const country=i=>TH[i].country,destination=i=>TH[i].name;
  const add=(id,kind,prompt,answer,pool,extra={})=>{
    const wrong=quizShuffle([...new Set(pool)].filter(v=>v!==answer)).slice(0,2);
    cards.push({id,kind,prompt,answer,options:quizShuffle([answer,...wrong]),...extra});
  };
  for(const i of cities){
    const level=atlasLevel(i);if(!level)continue;
    const facts=cityFacts(i),pop=x=>census[atlasIndex(x)][0].toLocaleString(localeTag())+' habitantes';
    add(i*10,'Ciudades','¿En qué país está '+destination(i)+'?',country(i),countries.map(country),{note:facts[0]});
    if(level>=2)add(i*10+1,'Ciudades','¿Qué población figura en la ficha de '+destination(i)+'?',pop(i),cities.map(pop),{note:facts[1]});
    for(let j=2;j<level;j++)add(i*10+j,'Ciudades','¿Qué destino tiene esta pista?',destination(i),cities.map(destination),{clue:facts[j]});
  }
  for(const i of countries){
    if(!cities.some(x=>atlasLevel(x)&&country(x)===country(i)))continue;
    add(500+i,'Países','¿De qué país es esta bandera?',country(i),countries.map(country),{flag:i,note:capitalFact(i)});
    add(600+i,'Países','¿Cuál es la capital '+(i===10?'administrativa ':'')+'de '+country(i)+'?',quizCapitals[i],Object.values(quizCapitals),{flag:i});
  }
  for(const boss of [true,false])for(const i of albumIds(boss)){
    const name=albumTitle(i,boss),kind=boss?'Jefes':'Souvenirs',art={boss,i};
    const pool=(isCity(i)?cities:[...save.visited.filter(x=>SECRETS.includes(x)),...cities]).map(destination);
    add((boss?700:800)+i,kind,boss?'¿Qué destino protege este jefe?':'¿Dónde se consigue este souvenir?',destination(i),pool,{art,clue:name,note:collectionNotes[i][boss?0:1]});
    if(boss){
      const [move,tip]=fightNotes[bossDef(i)[0]];
      add(900+i,kind,'¿Cuál es la especialidad de este jefe?',move,Object.values(fightNotes).map(x=>x[0]),{art,clue:name,note:tip});
    }else{
      const [prompt,correct,...wrong]=souvenirQuiz[i];
      add(1000+i,kind,prompt,correct,wrong,{art,note:collectionNotes[i][1]});
    }
  }
  return cards;
}
// Rondas variadas. Primero las preguntas que todavía pueden dar premio.
function quizRound(cards){
  const deck=[],won=new Set(save.quizWon);
  for(const paid of [false,true]){
    const groups=new Map();
    for(const q of quizShuffle(cards.filter(c=>won.has(c.id)===paid))){
      if(!groups.has(q.kind))groups.set(q.kind,[]);
      groups.get(q.kind).push(q);
    }
    while(deck.length<5 && groups.size){
      for(const [key,list] of quizShuffle([...groups])){
        deck.push(list.pop());if(!list.length)groups.delete(key);
        if(deck.length===5)break;
      }
    }
  }
  return deck;
}
const quizHour=3600000,quizBreak=600000,quizLimit=6;
function quizState(now=Date.now()){
  if(!save.trivia||typeof save.trivia!=='object'||Array.isArray(save.trivia))save.trivia={};
  const q=save.trivia;
  q.rewards=(Array.isArray(q.rewards)?q.rewards:[]).filter(t=>Number.isFinite(t)&&t>now-quizHour).sort((a,b)=>a-b).slice(-quizLimit);
  if(!Number.isInteger(q.errors)||q.errors<0||q.errors>2)q.errors=0;
  if(!Number.isFinite(q.until)||q.until<=now)q.until=0;
  return q;
}
function quizAnswer(card,choice,now=Date.now()){
  const q=quizState(now);
  if(card.done||q.until||!card.options.includes(choice))return null;
  card.done=true;
  const ok=choice===card.answer;
  let coins=0;if(ok)stat('trivia');
  if(!ok){
    if(++q.errors===3){q.until=now+quizBreak;q.errors=0;}
  }else if(q.rewards.length<quizLimit&&!save.quizWon.includes(card.id)){
    coins=5;q.rewards.push(now);save.quizWon.push(card.id);
    save.money+=coins;save.earned+=coins;
  }
  write();if(ok)checkAch();return {ok,coins,locked:!!q.until};
}
function quizTime(ms){
  const seconds=Math.max(0,Math.ceil(ms/1000));
  return fl(seconds/60)+':'+String(seconds%60).padStart(2,'0');
}
let quizTimer;
function startTrivia(){
  clearInterval(quizTimer);
  const box=$('stamps');bookTabs(5);box.className='reader';$('bookName').textContent='Trivia viajera';
  const deck=quizRound(quizBank());
  let round=0,points=0,prize=0;
  function sheet(){
    clearInterval(quizTimer);
    $('passportBook').querySelector('article').scrollTop=0;
    const page=atlasEl('section','','quizPage');box.replaceChildren(page);box.scrollTop=0;return page;
  }
  function ticker(page,fn){
    fn();quizTimer=setInterval(()=>{
      if($('passportBook').hidden || !page.isConnected){clearInterval(quizTimer);return;}
      fn();
    },1000);
  }
  function pause(last){
    const page=sheet(),clock=atlasEl('h3');
    page.append(atlasEl('b','🐾 Tres errores · Pausa de 10 minutos'),clock);
    if(last)page.append(atlasEl('p','La respuesta era '+last.answer+'.'),atlasEl('b','Ganaste '+prize+' monedas en esta ronda.'));
    page.append(atlasEl('p','Mientras tanto podés jugar o repasar las fichas de tu pasaporte.'),atlasButton('Ver mis fichas',bookCities,'gold'));
    ticker(page,()=>{
      const left=quizState().until-Date.now();
      if(left>0)clock.textContent='Volvés a jugar en '+quizTime(left);
      else {clearInterval(quizTimer);clock.replaceWith(atlasButton('Nueva ronda',startTrivia,'gold'));}
    });
  }
  function question(){
    if(quizState().until)return pause();
    const page=sheet();
    if(!deck.length){page.append(atlasEl('h3','🐾 Tu primera pista te espera'),atlasEl('p','Visitá un destino y volvé para jugar con tus descubrimientos.'));return;}
    if(round===deck.length){
      page.append(atlasEl('h3','🏆 '+points+' de '+round+' aciertos'),atlasEl('p','Ganaste '+prize+' monedas en esta ronda.'),atlasButton('Otra ronda',startTrivia,'gold'),atlasButton('Ver mis fichas',bookCities));return;
    }
    const card=deck[round],status=atlasEl('small'),reward=atlasEl('small');
    page.append(status,reward,atlasEl('h3',card.prompt));
    if(card.flag!==undefined){
      const flag=travelFlag(card.flag);
      flag.style.margin='4px auto';page.append(flag);
    }
    if(card.art){
      const {boss,i}=card.art;
      const icon=bigCanvas(boss?bossFrames(i)[0]:souvSpr(i),boss?1:4);icon.className=boss?'quizArt':'quizArt souvArt';page.append(icon);
    }
    if(card.clue)page.append(atlasEl('p',card.clue));
    function update(){
      const q=quizState();
      const label=card.kind+' · '+(round+1)+'/'+deck.length+' · Errores '+q.errors+'/3';
      const text=q.rewards.length>=quizLimit?'Práctica · 30/30 monedas · Próximo premio en '+quizTime(q.rewards[0]+quizHour-Date.now()):save.quizWon.includes(card.id)?'Práctica · Premio ya ganado':'+5 monedas por acertar · '+q.rewards.length*5+'/30 esta hora';
      if(status.textContent!==label)status.textContent=label;
      if(reward.textContent!==text)reward.textContent=text;
    }
    ticker(page,update);
    for(const option of card.options){
      const b=atlasButton(option,()=>{
        const result=quizAnswer(card,option);if(!result)return;
        clearInterval(quizTimer);
        const {ok,coins,locked}=result;
        if(locked)return pause(card);
        for(const btn of page.querySelectorAll('button')){btn.disabled=true;if(btn.dataset.answer==='yes')btn.classList.add('right');}
        if(ok){points++;prize+=coins;if(coins){hudTop();sfx('coin');}else sfx('ui');}
        else b.classList.add('wrong');
        update();reward.textContent=ok?(coins?'¡Muy bien! +5 monedas':'¡Muy bien! · Práctica'):'Respuesta correcta · '+card.answer;
        page.append(atlasEl('b',reward.textContent));reward.hidden=true;
        if(card.note)page.append(atlasEl('p',card.note));
        const next=atlasButton(round+1===deck.length?'Ver resultado':'Siguiente ▶',()=>{round++;question();},'gold');page.append(next);next.scrollIntoView({block:'nearest'});
      });
      b.dataset.answer=option===card.answer?'yes':'no';page.append(b);
    }
    page.append(atlasEl('small','3 errores = 10 min de pausa · Hasta 30 monedas cada 60 min.'));
  }
  question();
}
