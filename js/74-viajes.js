'use strict';
// La silueta, los cimientos y las ventanas comparten el desplazamiento de la capa lejana.
function hauntedHill(w,h,a,b,c){
  const x=rd(w/2), y=h-52;
  FAR.hills(w,h-6,a,50,2,1.2);
  PG([[0,h],[0,h-9],[x-121,y+32],[x-70,y+14],[x-46,y+3],[x+39,y+3],[x+90,y+20],[w,h-10],[w,h]],'#30204b');
  PG([[x-104,h],[x-60,y+16],[x-40,y+5],[x+38,y+5],[x+65,y+15],[x+104,h]],'#170e2d');
  const wall='#201335',roof='#100c22',rim='#66416a';
  R(x-40,y-33,76,48,wall);R(x-33,y-36,62,4,rim);
  PG([[x-35,y-36],[x-4,y-69],[x+30,y-36]],roof);
  L(x-35,y-36,x-4,y-69,rim,2);
  for(const [dx,top] of [[-44,-58],[24,-48]]){
    const u=x+dx,v=y+top;
    R(u,v,17,16-top,wall);R(u,v,2,12-top,rim);
    PG([[u-4,v],[u+7,v-27],[u+21,v]],roof);
    R(u+7,v-34,1,12,roof);R(u+4,v-31,7,1,roof);
    for(const j of [0,18,39])R(u-1,v+j,19,2,roof);
    for(const j of [6,24,42])for(const k of [4,10]){R(u+k,v+j,3,7,roof);R(u+k,v+j,2,5,'#db5138')}
  }
  EB(x-14,y-55,20,17,rim);EB(x-13,y-54,18,15,roof);
  for(const dx of [-24,-14,6,16])for(const dy of [-27,-9]){
    R(x+dx,y+dy,6,12,roof);R(x+dx+1,y+dy+1,4,9,'#fc763b');
    R(x+dx+3,y+dy,1,10,roof);R(x+dx,y+dy+4,6,1,roof);
  }
  R(x-9,y-15,13,29,roof);EB(x-9,y-22,13,14,roof);
  for(let j=0;j<8;j++)R(x-10-j*2,y+13+j*4,16+j*4,2,'#493155');
  for(const side of [-1,1])for(let j=0;j<6;j++){
    const u=x+side*(50+j*8),v=y+9+j*3;
    R(u,v,2,9,roof);if(j%2===0)R(u-2,v+3,6,2,roof);
  }
}
function hauntedSky(cy){
  for(const x0 of lejosX())hauntedEyes(x0+rd((W+260)/2),GY-42+rd(cy*.2));
}
function hauntedEyes(x,y){
  // En el óculo se abren dos ojos que miran hacia el gato.
  const look=clamp(rd((CX-x)/42),-1,1);
  if(sin(t*2.7)>-.76)for(const dx of [-10,-2]){
    R(x+dx,y-48,5,3,'#ff4338');R(x+dx+2+look,y-48,1,3,'#fff398');
  }
  const k=fl(t*.72)%4;
  R(x+[-24,-14,6,16][k],y-27,6,11,'#100c22');
  if(richArt()){
    for(let j=0;j<6;j++){
      const u=x+((t*27+29*j)%214)-107,v=y-71+sin(t*2+j*3)*10-j*4;
      const wing=rd(3*sin(t*15+j));
      R(u-1,v,3,3,'#100c22');
      for(const d of [-1,1]){L(u,v+1,u+d*4,v+wing,'#100c22',2);P(u+5*d,v+wing+1,'#100c22')}
    }
  }
}
function hauntedMist(camX,cy){
  const y=GY+cy;
  if(richArt())for(let j=0;j<10;j++){
    const x=(j*79+t*9+W*4-(camX*.12)%(W+110))%(W+110)-55;
    EB(x-46,y-21+sin(t+j)*4,92,14,'#d7c6ff1c');
  }
  for(const l of lots)if(l.B&&l.x>camX-120&&l.x<camX+W){
    const win=l.B.wins[0];if(!win||sin(t*1.8+l.x)<.2)continue;
    const u=l.x+win.x-camX,v=y-win.h;
    EB(u-4,v-9,9,9,'#100b21');R(u-4,v-5,9,7,'#100b21');
    R(u-2,v-5,2,1,'#ffdf83');R(u+1,v-5,2,1,'#ffdf83');
  }
}
// Señal de regreso a la calle. Las coordenadas de entrada y salida siguen en la lógica del tramo.
function streetDoor(i){
  const water=[9,13,15,17,20,34,35,36,38,44].includes(i);
  const sign=water?'port':[12,42].includes(i)?'rail':TH[i].roofs?.entry==='pasillo'?'trail':'stairs';
  return cache('street288'+sign,()=>({pl:[],cv:S(21,23,()=>{
    R(1,3,19,20,'#653a49');R(2,4,16,18,'#9b5b4e');R(0,2,21,3,'#d49a6a');R(1,2,19,1,CREAM);
    R(4,6,13,17,'#ffdb96');R(5,7,11,15,'#000');R(15,8,3,14,'#337589');R(15,8,1,14,'#65b8b3');P(16,16,GOLD);
    R(3,0,15,9,INK);R(4,1,13,7,'#096054');
    if(sign==='stairs')for(let n=0;n<3;n++)R(5+n*2,2+n*2,2,5-n*2,CREAM);
    if(sign==='port'){R(7,2,1,4,CREAM);R(5,5,6,1,CREAM);R(6,6,4,1,CREAM);R(8,3,2,1,CREAM)}
    if(sign==='rail'){R(5,2,6,4,CREAM);R(6,3,4,1,INK);P(6,6,CREAM);P(9,6,CREAM)}
    if(sign==='trail'){PG([[5,7],[8,2],[11,7]],CREAM);P(8,6,'#096054')}
    R(12,4,4,1,GOLD);P(13,2,GOLD);P(14,3,GOLD);P(14,5,GOLD);P(13,6,GOLD);
  })}));
}

// Banderas grandes independientes de las fuentes instaladas. Una por país.
function travelFlag(i,scale=3){
  const id=Object.keys(quizCapitals).map(Number).find(n=>TH[n].country===TH[i].country);
  const sprite=cache('flag288'+id,()=>draw(36,24,()=>{
    const w='#ffffff',r='#df1935',b='#16499c',n='#112963',g1='#008249',y='#ffce28',k='#101326',sky='#75b8ee';
    const rows=(...cs)=>cs.forEach((c,j)=>R(0,j*24/cs.length,36,24/cs.length,c));
    const cols=(...cs)=>cs.forEach((c,j)=>R(j*36/cs.length,0,36/cs.length,24,c));
    const dot=(x1,y1,c)=>{R(x1-1,y1,3,1,c);R(x1,y1-1,1,3,c)};
    const uk=(a,h)=>{
      R(0,0,a,h,n);
      for(const f of [0,1])L(0,f*(h-1),a-1,(1-f)*(h-1),w,a===36?4:2);
      for(const f of [0,1])L(0,f*(h-1),a-1,(1-f)*(h-1),r);
      for(const [c,t1] of [[w,a===36?8:4],[r,a===36?4:2]]){R((a-t1)/2,0,t1,h,c);R(0,(h-t1)/2,a,t1,c)}
    };
    switch(id){
      case 0:rows(w);EB(11,5,14,14,'#bc0031');break;
      case 1:cols(b,w,r);break;
      case 2:rows(r,w,k);R(16,10,5,4,y);R(18,9,1,6,y);break;
      case 3:rows(r);for(let j=1;j<13;j+=2)R(0,rd(j*24/13),36,2,w);R(0,0,16,13,n);for(let j=1;j<13;j+=2)for(let x=1+j%3;x<16;x+=3)P(x,j,w);break;
      case 4:rows(b);for(let j=1;j<9;j+=2)R(0,rd(j*24/9),36,3,w);R(0,0,13,13,b);R(5,0,3,13,w);R(0,5,13,3,w);break;
      case 5:{
        cols('#006847',w,'#ce1126');
        const brown='#814529';
        for(const d of [-1,1]){L(18,17,18+d*4,15,g1);P(18+d*4,14,g1);P(18+d*5,13,g1)}
        R(16,14,4,2,g1);R(17,13,5,1,'#dc9c32');
        PG([[16,10],[20,7],[22,12],[20,11],[19,14],[16,12]],brown);
        R(15,9,4,2,brown);P(15,9,y);P(17,9,k);L(14,12,15,10,g1);P(16,12,g1);P(20,10,y);break;
      }
      case 6:cols('#009246',w,'#ce2b37');break;
      case 7:rows(r);R(0,0,14,24,g1);EB(9,7,10,10,y);R(11,8,6,7,r);R(12,9,4,5,w);dot(14,11,b);break;
      case 8:rows(sky,w,sky);EB(15,9,6,6,y);break;
      case 9:case 35:rows(n);uk(18,12);for(const [x1,y1] of [[26,4],[22,11],[31,9],[27,19]]){dot(x1,y1,w);if(id===35)P(x1,y1,r)}
        if(id===9){dot(9,18,w);P(29,14,w)}break;
      case 10:rows(r,b);R(13,7,23,10,w);R(13,9,23,6,g1);for(const [wid,c] of [[20,w],[16,g1],[10,y],[7,k]])PG([[0,12-wid],[0,12+wid],[wid,12]],c);break;
      case 11:rows('#e31c21');dot(6,6,y);R(5,5,3,3,y);for(const [x1,y1] of [[10,2],[12,4],[12,8],[10,10]])P(x1,y1,y);break;
      case 12:rows(w,b,r);break;
      case 14:rows(g1);PG([[2,12],[18,2],[34,12],[18,22]],y);EB(11,5,14,14,n);L(12,10,24,14,w);break;
      case 17:rows(r,y,y,r);R(9,10,5,5,r);R(10,11,2,3,w);R(9,8,5,1,'#99463a');break;
      case 19:rows(w);R(0,0,9,24,r);R(27,0,9,24,r);PG([[18,3],[21,10],[25,8],[24,12],[26,13],[21,17],[15,17],[10,13],[12,12],[11,8],[15,10]],r);R(17,16,2,5,r);break;
      case 20:rows('#ae1c28',w,'#21468b');break;
      case 22:rows(r);R(8,0,8,24,w);R(0,8,36,8,w);R(10,0,4,24,n);R(0,10,36,4,n);break;
      case 23:rows(b,w,b,w,b);PG([[0,0],[18,12],[0,24]],r);dot(6,12,w);break;
      case 32:rows(k,r,y);break;
      case 33:rows(w);EB(12,6,12,12,r);for(let j=0;j<6;j++)R(12+j,12,12-j*2,1,b);EB(18,9,6,6,b);EB(12,9,6,6,r);EB(14,12,8,6,b);for(const s of [-1,1])for(const d of [-1,1])for(let j=0;j<3;j++)L(18+s*(8+j*2),12+d*9,18+s*(11+j*2),12+d*5,k);break;
      case 34:rows(r,w,n,n,w,r);break;
      case 37:uk(36,24);break;
      case 40:rows(w,r);R(0,0,12,12,b);dot(6,6,w);break;
      case 41:cols(r,w,r);break;
      case 42:rows('#ff9933',w,'#138808');EB(14,8,8,8,n);EB(15,9,6,6,w);dot(18,12,n);break;
      case 45:rows(r);EB(7,5,14,14,w);EB(11,6,12,12,r);dot(24,12,w);break;
      case 46:rows(g1,w,k);R(0,0,9,24,r);break;
      case 47:rows('#4286cd','#080911',w);break;
    }
  }));
  const pic=bigCanvas(sprite,scale);
  pic.style.cssText+=';image-rendering:pixelated;outline:1px solid #170f32;vertical-align:middle;flex:none';
  pic.setAttribute('aria-hidden','true');return pic;
}

// El adelanto no modifica las visitas ni desbloquea fichas.
function resultFact(i){
  const pool=isCity(i)?[atlasRows[atlasIndex(i)][3],...cityFacts(i).slice(2,6)]:atlasWorlds[i].slice(1);
  const standAlone={
    24:[,, 'Desde la Estación Espacial Internacional se ven unos 16 amaneceres en un día terrestre.'],
    25:[,'Muchos corales viven con algas que les dan alimento y color.','Una colonia de corales puede dar refugio a miles de especies.'],
    26:[,'Al soltar un resorte comprimido, su energía puede impulsar un objeto hacia arriba.'],
    27:[,'Cuando un bloque de hielo se separa de un glaciar y flota en el mar se llama iceberg.'],
    28:[,'En agua caliente se puede disolver más azúcar que en agua fría.','Cuando se evapora el agua de una mezcla con azúcar, pueden volver a formarse cristales.'],
    29:[,'Los murciélagos escuchan el eco de sus propios sonidos para orientarse.','Al acercarse a un insecto, los murciélagos aceleran sus sonidos para seguirlo mejor.'],
    49:[,'El estegosaurio tenía las patas traseras más largas que las delanteras.','El tiranosaurio y el estegosaurio vivieron con millones de años de diferencia. ¡Nunca se cruzaron!']
  };
  const options=pool.map((s,j)=>standAlone[i]?.[j]||s).filter(Boolean);
  const others=options.filter(s=>s!==save.lastFact);
  save.lastFact=pick(others.length?others:options);
  return save.lastFact;
}
let prizeIds=[],rewardUpdate=0;
const culpaTxt=()=>culpa&&culpa.pozo?words280('¡Qué caída!','What a fall!','Que tombo!'):words280('¡Te atrapó!','Gotcha!','Te pegou!');
function resultPanel(){
  const info=$('info'),card=atlasEl('div','','fact288'),title=atlasEl('strong','');
  title.append(isCity(z)?travelFlag(z,.75):'✦',words280(' ¿Sabías que…?',' Did you know?',' Você sabia?'));
  card.append(title,atlasEl('span',resultFact(z)));
  if(culpa){const c=atlasEl('div','','atrapo');c.append(culpaTxt());if(culpa.pic)c.append(bigCanvas(culpa.pic,culpa.pic.height<=20||(culpa.pic.height<=32&&innerHeight>570)?2:1));info.append(c)} // quién lo atrapó
  info.append(card);
  prizeIds=[...new Set(quizBank().map(c=>c.id))];
  rewardUpdate=0;refreshPrize();
}
function refreshPrize(){
  const now=Date.now();if(now<rewardUpdate)return;
  rewardUpdate=now+1000;
  const q=quizState(now),won=new Set(save.quizWon);
  const left=min(quizLimit-q.rewards.length,prizeIds.filter(id=>!won.has(id)).length)*5;
  const status=q.until?words280('Pausa ','Wait ','Pausa ')+quizTime(q.until-now):
    left?words280('Hasta '+left+' monedas','Up to '+left+' coins','Até '+left+' moedas'):
    words280('Práctica','Practice','Treino')+(q.rewards.length===quizLimit?' · '+quizTime(q.rewards[0]+quizHour-now):'');
  if($('prize288').textContent!==status)$('prize288').textContent=status;
}
