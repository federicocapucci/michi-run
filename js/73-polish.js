'use strict';
// El detalle automático baja cuando el dispositivo no mantiene el ritmo.
let lightMode=false, perfTime=0, perfFrames=0, slowSamples=0;
const richArt=()=>save.graphics==='high'||(save.graphics!=='low'&&!lightMode);
const words280=(es,en,pt)=>LANG==='en'?en:LANG==='pt'?pt:es;
function samplePerformance(dt){
  if(save.graphics && save.graphics!=='auto'||state!=='run'||dt<=0||document.hidden)return;
  perfTime+=dt;perfFrames++;
  if(perfTime<2)return;
  const fps=perfFrames/perfTime;
  slowSamples=fps<42?max(0,slowSamples)+1:fps>55?min(0,slowSamples)-1:0;
  if(slowSamples>=2)lightMode=true;
  if(slowSamples<=-6)lightMode=false;
  perfFrames=perfTime=0;
}
function graphicsLabels(){
  const labels={auto:words280('Automática','Auto','Automática'),high:words280('Alta','High','Alta'),low:words280('Rendimiento','Performance','Desempenho')};
  $('qualityBtn').textContent=words280('Gráficos','Graphics','Gráficos')+' · '+labels[save.graphics||'auto']+' ›';
  $('rumbleBtn').hidden=typeof navigator.vibrate!=='function';
  $('rumbleBtn').textContent=words280('Vibración','Vibration','Vibração')+' · '+(save.rumble?words280('Sí','On','Sim'):words280('No','Off','Não'));
  $('guiaBtn').textContent=words280('Guía al empezar','Guide at start','Guia ao começar')+' · '+(save.noGuia?words280('No','Off','Não'):words280('Sí','On','Sim'));
}
function setupGraphics(){
  $('qualityBtn').onclick=()=>{save.graphics=({auto:'high',high:'low',low:'auto'})[save.graphics||'auto'];lightMode=false;slowSamples=perfTime=perfFrames=0;graphicsLabels();write()};
  $('rumbleBtn').onclick=()=>{save.rumble=!save.rumble;rumble(22);graphicsLabels();write()};
  $('guiaBtn').onclick=()=>{save.noGuia=!save.noGuia;guiaVista=false;if(save.noGuia){guiaOn=false;introT=0}graphicsLabels();write();sfx('ui')}; // al volver a activarla, sale en la próxima partida
  graphicsLabels();
}
function rumble(ms){if(save.rumble&&typeof navigator.vibrate==='function')try{navigator.vibrate(ms)}catch{}}
let raptorGap=0;
let comboN=0,comboLeft=0,hitStop=0,routeClean=false,routeReward=0,routeClock=0;
const comboFactor=()=>comboN>=12?4:comboN>=8?3:comboN>=5?2:comboN>=3?1.5:1;
function clearChain(){comboN=comboLeft=0}
function impact280(s){
  if(demo||zenWalk())return;
  hitStop=max(hitStop,s);rumble(s>=.05?28:16);
}
function chainPoints(base){
  if(!demo&&!zenWalk()){
    comboN++;comboLeft=6;
    if([3,5,8,12].includes(comboN)){impact280(.04);beep(540+comboN*50,.1,1320)}
  }
  const pts=rd(base*comboFactor());score+=pts;return pts;
}
function step280(dt){
  if(z===49&&!demo&&!zenWalk())raptorGap=max(0,raptorGap-dt);
  if(comboLeft>0&&(comboLeft-=dt)<=0)clearChain();
  if(!roofDown&&noteT<=0)routeReward=max(0,routeReward-dt);
  if(cat.queue>0)cat.queue-=dt;
  if(cat.land>0)cat.land-=dt;
  if(cat.spring>0)cat.spring-=dt;
}
function bufferedJump(c){
  if(!c.gr||!(c.queue>0))return;
  const held=c.queueHeld,touch=c.queueTouch;
  c.queue=0;
  if(doJump()){c.held=held;c.minRise=touch?.07:.045}
}
const routeTitle=i=>TH[i].roofs.say?.replace(/\s*↓$/,'')||words280('Techos','Rooftops','Telhados');
// Cofre del camino sin golpes: está un poco antes de la puerta; al llegar se abre y las monedas saltan ahí mismo.
const CHEST_DX=76;let routeOpen=false;
function chestTick(){
  if(routeOpen||demo||zenWalk()||state!=='run'||!roofMode||roofExitX===null||!routeClean||dist<roofExitX-CHEST_DX-14)return;
  const x=roofExitX-CHEST_DX,h=groundH(x)??cat.y;routeOpen=true;money+=10;sfx('souv');rumble(26);
  for(let i=0;i<10;i++)fx.push({coin:1,x:x+rand()*8-4,h:h+9,vx:speedNow()*.55+rand()*110-45,vy:130+rand()*110,d:.75+rand()*.3,g:430});
  burst(x,h+9,[GOLD,'#fff1a5','#fff'],14);floatTxt('+10',x,h+26,GOLD);
}
function winRoute(){
  if(demo||zenWalk()||state!=='run')return;
  if(!save.routes.includes(z))save.routes.push(z);
  routeReward=3.3;score+=100;
  if(routeClean&&!routeOpen){money+=10;sfx('coin');rumble(26)}
  beep(660,.09,880);beep(990,.14,1320,.085,'triangle',.1);write();
}
function routeBadge(i,paper){
  if(!TH[i].roofs)return;
  const ok=save.routes.includes(i);
  const badge=atlasEl('div',(ok?'★ ':'◇ ')+routeTitle(i)+' · '+(ok?words280('Ruta completada','Route complete','Rota concluída'):words280('Sello pendiente','Stamp missing','Selo pendente')));
  badge.style.cssText='margin:8px 0;padding:7px;color:'+(ok?'#ffe284':'#d6c5dc')+';background:#362453;border:2px dashed currentColor;text-align:center';
  paper.append(badge);
}
function startZenRoute(i){
  if(!save.routes.includes(i)||!TH[i].roofs)return;
  startMode('zen',i,true);
  if(zenWalk()&&z===i){roofEnter();bannerTxt[1]=routeTitle(i).toUpperCase()}
}
function chest280(x,y,open){
  R(x-7,y-7,14,8,INK);R(x-6,y-6,12,6,'#b45128');
  for(const dx of [-5,4])R(x+dx,y-6,2,6,GOLD);
  R(x-7,y-(open?12:10),14,5,INK);R(x-6,y-(open?11:9),12,3,'#ffac39');
  R(x-1,y-6,3,3,'#fff1a5');
  if(open){R(x-5,y-8,10,2,GOLD);for(let i=0;i<3;i++)P(x+i*5-5,y-14+rd(2*sin(t*6+i)),CREAM)}
}
function routeHUD(y){
  if(banner>0||demo||zenWalk())return;
  if(comboN>=2&&!boss){
    const msg=comboN+' HIT ×'+comboFactor(),x=W-7-tw(msg),top=y+max(46,ce(60/PS));
    R(x-3,top-3,tw(msg)+6,13,'#271435c9');
    txo(msg,x,top,GOLD,INK);R(x,top+7,tw(msg),2,INK);R(x,top+7,tw(msg)*min(1,comboLeft/6),1,'#70ffe5');
  }
  if(routeReward>0&&noteT<=0&&lmT<=0&&!boss&&!roofDown){
    const msg=routeReward>1.8?words280('SELLO DE RUTA +100','ROUTE STAMP +100','SELO DE ROTA +100'):routeClean&&!routeOpen?words280('+10 MONEDAS','+10 COINS','+10 MOEDAS'):routeTitle(z).toUpperCase();
    const x=rd((W-tw(msg))/2);
    if(routeClean&&!routeOpen)chest280(x-12,y+43,true);
    txo(msg,x,y+35,GOLD,INK);
  }
}
function routeSignal(camX,cy){
  if(demo||zenWalk())return;
  if(roofMode&&roofExitX!==null&&routeClean&&abs(roofExitX-dist)<W)
    chest280(rd(roofExitX-camX)-CHEST_DX,GY-(groundH(roofExitX-CHEST_DX)??0)+cy-2,routeOpen);
  for(const lot of lots)if(lot.roofSay&&(!lot.pas||richArt())&&lot.x+lot.w>dist-8&&lot.x-camX<W+8){
    const x=rd(lot.x+lot.w/2-camX),y=GY+cy-lot.cv.height-10-rd(2*sin(t*6)),d=lot.pas?1:-1;
    for(let i=0;i<3;i++){const a=y+i*d*3;L(x-4,a,x,a+3*d,INK);L(x,a+3*d,x+4,a,INK);L(x-3,a,x,a+2*d,i===fl(t*6)%3?CREAM:GOLD);L(x,a+2*d,x+3,a,i===fl(t*6)%3?CREAM:GOLD)}
  }
}
// Las góndolas mueven su superficie, pasajeros y objetos a la vez.
function floatBoats(dt){
  const amplitude=z===44?1.6:RS().bob; if(!amplitude)return;
  routeClock+=dt;
  for(const s of terr)if(s.rb?.tag==='g'){
    const dh=rd(amplitude*sin(routeClock*2+s.x0))-(s.bob||0);
    if(!dh)continue;
    s.bob=(s.bob||0)+dh;s.h+=dh;
    const aboard=x=>x>=s.x0&&x<s.x1;
    if(cat.gr&&aboard(dist))cat.y+=dh;
    for(const p of plats)if(aboard((p.x0+p.x1)/2))p.h+=dh;
    for(const l of lots)if(aboard(l.x+l.w/2))l.e=(l.e||0)+dh;
    for(const o of objs)if(!o.mag&&aboard(o.x)&&Number.isFinite(o.h))o.h+=dh;
  }
}
function spark280(x,y){R(x-2,y,5,1,'#fff59b');R(x,y-2,1,5,'#fffef4')}
function halo280(x,y,c){
  R(x-7,y-4,15,9,c+'10');R(x-4,y-7,9,15,c+'10');R(x-3,y-3,7,7,c+'31');R(x-1,y-1,3,3,c);
}
function catMotion(c,x,y,cy){
  if(c.gr||demo||zenWalk())return;
  if(c.superJ&&richArt())for(let i=1;i<=5;i++){
    const xx=x-i*face*4, yy=y-6+i*clamp(c.vy/90,-3,3);
    R(xx,yy,3,2,i<3?'#87fffe':'#5bfaff84');P(xx-1,yy+3,CREAM);
  }
  if(c.vy>=0||c.rescue)return;
  // Predicción de la primera intersección de la parábola con un piso.
  const speed=(boss?c.mv:face)*speedNow();
  for(let j=1;j<=18;j++){
    const u=j/30,wx=dist+speed*u,h=c.y+c.vy*u-.5*GRAV*(T.g||1)*u*u;
    let f=groundH(wx)??-1e5;
    for(const p of plats)if(!p.dead&&p!==c.drop&&wx>=p.x0-5&&wx<=p.x1+5&&p.h<=c.y+.5)f=max(f,p.h);
    if(h>f||f>c.y+1)continue;
    if(j>2&&c.y-f>9){
      const px=x+speed*u,py=GY-f+cy+EY(wx)-EY(dist)-2;
      R(px-4,py,9,2,'#291243aa');R(px-3,py,7,1,'#99fff4');P(px,py-1,CREAM);
    }break;
  }
}
function skyline280(cy,open){
  if(open||!richArt()||!isCity(z)||z===15)return;
  const layer=cache('skyline280-'+z,()=>draw(384,96,()=>{
    const rng=RNG(z+235),tone=mix(T.pal[4],T.pal[2],.62);
    if(z===23){
      // La Habana: azoteas planas y bajas, con tanques, antenas y algún campanario; así el Capitolio se ve entero.
      for(let x=0;x<384;){
        const w0=rng.i(16,34),falta=384-x,w=x+w0<=368?w0:falta>40?fl(falta/2):falta,y=rng.i(63,77),q=rng.i(0,9),a=x+rng.i(2,max(3,w-10));
        R(x,y,w,96-y,tone);R(x,y,w,1,lt(tone,.2));
        if(q<3){R(a,y-7,7,5,tone);R(a+1,y-2,1,2,tone);R(a+5,y-2,1,2,tone)}
        else if(q<5){R(a+2,y-9,1,9,tone);R(a,y-7,5,1,tone)}
        else if(q===5&&w>20){R(a,y-11,8,11,tone);EB(a,y-15,8,9,tone);R(a+4,y-18,1,4,tone)}
        for(let j=y+5;j<92;j+=7)for(let i=x+3;i<x+w-3;i+=6)if(rng.chance(.4))R(i,j,2,3,dk(tone,.14));
        x+=w;
      }
      return;
    }
    if([0,1,2,4,6,7,11,13,17,18,20,36,37,43,44,45,47].includes(z)){
      // Cascos históricos: volúmenes bajos, campanarios y cubiertas de cada región.
      for(let x=0;x<384;){
        const w0=rng.i(14,32),falta=385-x,w=x+w0<=372?w0:falta>36?fl(falta/2):falta,y=rng.i(40,64),m=x+fl(w/2); /* la última termina justo en la punta */
        R(x,y,w,96-y,tone);
        if([2,45].includes(z)){
          EB(x+2,y-11,w-4,22,tone);
          if(rng.chance(.3)){R(x,y-27,3,30,tone);R(x-1,y-22,5,2,tone)}
        }else if(z===0||z===11){
          for(let k=0;k<2;k++){
            const h=y-k*10;R(m-5,h-9,10,10,tone);
            PG([[x-2,h],[m,h-10],[x+w+2,h]],tone);
          }
        }else if(z!==43){
          PG([[x,y],[m,y-rng.i(8,16)],[x+w,y]],tone);
          if(rng.chance(.2)){R(m-3,y-23,7,24,tone);PG([[m-5,y-22],[m,y-38],[m+5,y-22]],tone)}
        }else R(x+3,y-4,w-6,5,tone);
        x+=w-1;
      }
      return;
    }
    for(let x=0;x<384;){
      const w0=rng.i(9,25),falta=384-x;if(falta<9)break;
      const w=x+w0<=372?w0:falta>30?fl(falta/2):falta-2,y=rng.i(z===40?26:8,50);
      R(x,y,w,96-y,tone);R(x+2,y-3,w-5,4,tone);R(x+5,y-8,1,6,tone);
      for(let j=y+4;j<91;j+=6)for(let i=x+2;i<x+w-2;i+=4)if(rng.chance(.28))R(i,j,2,2,mix(tone,'#ffeaac',.42));
      x+=w+rng.i(1,6);
    }
  }));
  g.save();g.globalAlpha=1;
  for(let x=-fl(viewX()*.12)%384;x<W;x+=384)g.drawImage(layer,x,GY-95+rd(cy*.27)+franja('horizonte',layer,95));
  g.restore();
}
// Viaducto al fondo. Las ruedas, el riel y el tablero comparten la misma altura.
function tokyoRail(y){
  const offset=rd(viewX()*.36),rail=y+17;
  g.save();g.globalAlpha=.82;
  for(let x=-(offset%96)-10;x<W+12;x+=96){
    R(x,rail+8,8,H,'#302949');R(x+1,rail+8,2,H,'#524970');
    for(let i=0;i<4;i++)R(x-8+i*2,rail+7+i*2,24-i*4,2,'#393454');
    R(x-9,rail+6,26,2,'#615980');
  }
  R(0,rail,W,2,'#24203e');R(0,rail,W,1,'#a79dc3');
  R(0,rail+2,W,5,'#423959');R(0,rail+6,W,2,'#251e43');
  R(0,rail+2,W,1,'#776c96');
  for(let x=-(offset%12);x<W;x+=12)R(x,rail+3,2,3,'#322948');
  for(let x=-(offset%48);x<W;x+=48)R(x,rail+4,3,1,'#ffb895');
  g.restore();
}
function train280(y){
  tokyoRail(y);
  const x=W+70-(t*84)%(W+460);
  g.save();g.globalAlpha=.63;
  for(let n=0;n<4;n++){
    const a=x+n*59;
    R(a,y,58,15,'#302b53');R(a+1,y-1,56,13,'#c1d0ee');
    R(a,y+9,58,2,'#f75990');
    for(let j=0;j<7;j++)R(a+3+j*8,y+2,6,5,j%3?'#fff2b5':'#535078');
    for(const dx of [5,45]){
      R(a+dx,y+14,9,2,'#1b1633');R(a+dx+1,y+16,2,1,'#1b1633');R(a+dx+6,y+16,2,1,'#1b1633');
    }
    if(!n)halo280(a,y+10,'#ffdd77');
  }
  g.restore();
}
function horizon280(cy){
  if(!richArt())return;
  const y=GY-118+rd(cy*.36);
  if(z===21)train280(y);
  if(z===3){
    const x=(t*26)%(W+120)-60,yy=y-24+4*sin(t*2);
    R(x,yy,13,5,'#473b60');R(x+2,yy-2,9,2,'#473b60');R(x+9,yy,4,3,'#c6efff');
    R(x-8,yy,10,2,'#473b60');R(x-8,yy-3,2,5,'#473b60');R(x+5,yy-4,1,3,INK);
    R(x-4+rd(3*sin(30*t)),yy-5,20,1,INK);R(x+1,yy+6,12,1,INK);if(fl(t*3)%2)P(x-8,yy-3,'#ff5769');
  }
  if(z===0||z===13||z===37){
    for(let i=0;i<14;i++){
      const x=(i*59+W*4-((t*13+viewX()*.29)%(W+28)))%(W+28)-10+sin(t*2+i)*9,yy=(i*37+t*15)%H;
      R(x,yy,3,1,z===0?'#ffb6d9':'#ecb466');P(x+1,yy+1,z===0?'#fff0ed':'#b58843');
    }
    if(z===37)for(let j=0;j<4;j++)R(0,y+24+j*7,W,7,'#e5edff23');
  }
  if(z===24){
    const x=W-((t*90)%(W+350)),yy=18+(W-x)*.32;
    for(let k=0;k<7;k++)R(x+k*3,yy-k,4,2,k?'#ffcf825f':'#fff3ba');
  }
  if(z===29&&sin(t*1.3)>.89){
    const x=rd(W*.73);L(x,0,x-8,20,'#cbbaff');L(x-8,20,x-3,19,CREAM);L(x-3,19,x-15,38,'#ddcdff');
    R(0,0,W,H,'#c5bcff16');
  }
}
function terrace280(camX,cy){
  for(const s of terr){
    if(!s.rb||s.x1<camX||s.x0>camX+W)continue;
    const y=GY+cy-s.h;
    if([13,36,44].includes(z)){
      for(let n=0;n<12;n++){
        const x=s.x0-camX+11+n*34;
        if(x+8>s.x1-camX||x<0||x>W)continue;
        if(z===36){if(sin(t*3+n)>.93)spark280(x+4,y+28)}
        else for(let i=0;i<4;i++)R(x+sin(t*2+n+i)*3,GY+cy+4+i*4,7-i,1,i%2?'#fff1a273':'#8bfffb87');
      }
    }
    if(z===0){
      const xx=s.x0-camX+71,yy=y+35;
      if(xx>-16&&xx<W){
        R(xx,yy,11,5,'#d55c27');R(xx+7,yy-4,7,7,'#ff9f43');
        R(xx+7,yy-6,2,3,'#ff9f43');R(xx+12,yy-6,2,3,'#ff9f43');
        R(xx+8,yy,6,3,CREAM);P(xx+13,yy,INK);if(sin(t*3)<.9)P(xx+11,yy-2,INK);
        R(xx-4,yy-1,6,4,'#ff8b36');R(xx-6,yy-3+sin(t*4),3,4,CREAM);
      }
    }
    if(z===0)for(let x=s.x0-camX+10;x<s.x1-camX-6;x+=44){
      if(x<0||x>W)continue;
      R(x,y+7,1,7,INK);R(x-3,y+14,7,7,'#db412e');halo280(x,y+17,'#ffca69');R(x-2,y+21,5,2,INK);
    }
    if(T.roofs.entry==='pasillo')continue;
    const a=rd(s.x0-camX+26);
    if(a<-40||a>W)continue;
    R(a,y-20,1,20,'#393250');R(a-5,y-16,11,1,'#443a58');R(a-3,y-12,7,1,'#443a58');
    R(a+5,y-5,7,5,'#b75644');R(a+4,y-5,9,1,'#f88e54');
    for(let i=0;i<3;i++)L(a+8,y-6,a+5+i*3,y-9-(i%2)*3,'#479970');
    const k=a+21;
    R(k,y-4,11,4,'#513449');R(k+1,y-5,8,2,'#eb9b55');R(k+7,y-5,5,4,'#ffda98');
    P(k+7,y-6,'#ffda98');P(k+11,y-6,'#ffda98');R(k+9,y-3,2,1,INK);
    if(fl(t*2)%4<2)R(k-2,y-3,4,2,'#ffbe66');
  }
  if(z===3||z===21||z===37){
    for(const seg of terr)if(seg.rb){
      const left=seg.x0-camX,y=GY+cy-seg.h;
      if(z===21){
        const x=left+88;
        if(x>-25&&x<W){R(x,y+9,24,11,'#321657');R(x,y+8,24,1,'#68f6ff');R(x,y+20,24,1,'#fa4ca4');txt('NEKO',x+12,y+12,sin(t*4)>.75?'#fff':'#ff6cc2',1,.5)}
      }else if(z===3){
        if(seg.x1-seg.x0<165)continue;
        for(const end of [80,163])R(left+end,y-11,2,11,'#453959');
        for(let k=0;k<6;k++){const x=left+80+k*14;if(x< -14||x>W)continue;
          L(x,y-9,x+13,y-9,'#4e3465');R(x+1,y-8,3,3,['#ff82af','#ffe585','#81efff'][(k+fl(t*2))%3]);}
      }
    }
  }
  if(z===13){
    const a=rd(190-(camX*1.18%460)),y=GY+cy+22;
    if(a>-115&&a<W){
      for(let i=0;i<105;i+=3){
        const ht=rd(26*sqrt(max(0,1-((i-51)/52)**2)));
        R(a+i,y,3,32-ht,'#7f716b');R(a+i,y+31-ht,3,3,'#524854');
      }
      R(a,y-2,105,3,'#e1cab1');R(a,y-9,105,2,'#423942');
      for(let i=0;i<=104;i+=8)R(a+i,y-8,2,6,'#423942');
      for(let i=0;i<3;i++)R(a+43+sin(t+i)*3,y+15+i*4,18,2,'#72b8c6');
    }
  }
  if(z===36)for(let x=-(camX%34);x<W;x+=34)for(let n=0;n<4;n++)R(x+sin(t*2+n)*3,GY+cy+16+n*4,7,1,'#ffdb7988');
  for(const o of objs)if(o.d===HZ.chimenea&&!o.gone){
    for(let i=0;i<4;i++){const u=(t*8+i*5)%20;R(o.x-camX+sin(u*.3)*3,GY+cy-o.h-17-u,3+u*.18,3,'#fff5ec55')}
  }
}
function scenery280(camX,cy){
  if(z===25||z===49||z===29)secretPlay(camX,cy);
  if(!richArt())return;
  if(roofMode)terrace280(camX,cy);else if(isCity(z))streetLights(camX,cy);
}
// El mismo centro de corriente se usa en la física y en el dibujo.
function currentX(){return cityX0+390+fl((dist-cityX0+120)/560)*560}
function spectral(o){return z===29&&o.d===HZ.fantasma&&o.x-dist>80&&sin(clock*4+o.x*.017)>.45}
function secretPlay(camX,cy){
  const y=GY+cy;
  if(z===25&&!boss){
    for(let x=currentX()-camX;x<W+30;x+=560){
      for(let n=0;n<9;n++){
        const u=(clock*42+n*9)%81,a=x+sin(n*9+u*.09)*10;
        EB(a-2,y-u-2,5,5,'#97efff88');P(a-1,y-u-1,CREAM);
      }
      for(let n=0;n<2;n++){const yy=y-23-n*6;L(x-3,yy,x,yy-3,CREAM);L(x,yy-3,x+3,yy,CREAM)}
    }
  }
  if(z===29&&sin(t*1.3)>.89)for(const p of plats)if(!p.dead&&p.x0-camX<W&&p.x1>camX)R(p.x0-camX,y-p.h,p.x1-p.x0,1,'#e8e7ff');
  if(z===49&&!boss&&!demo&&!roofMode&&!zenWalk()&&dist-cityX0>220){
    const f=frames(HZ.raptor),x=CX-29-min(70,raptorGap*17)+sin(clock*2)*3;
    g.save();g.globalAlpha=.9;B(f[fl(clock*9)%f.length],x,y+11);g.restore();
    if(richArt())R(x-14,y+10,6,1,'#fff1c999');
  }
}
function flutter(l,x,y){
  const h=l.cv.height,w=l.cv.width;
  // La soga y los postes quedan quietos: solo se hamaca la ropa, colgada de arriba, con una brisa que va y viene.
  const top=min(h,3),ropa=min(h,16),brisa=sin(t*1.9+l.x)*(.55+.45*sin(t*.6+l.x*.3));
  g.drawImage(l.cv,0,0,w,top,x,y,w,top);
  if(h>ropa)g.drawImage(l.cv,0,ropa,w,h-ropa,x,y+ropa,w,h-ropa);
  for(const px of [0,w-3])g.drawImage(l.cv,px,top,3,ropa-top,x+px,y+top,3,ropa-top);
  for(let a=top;a<ropa;a++)g.drawImage(l.cv,3,a,w-6,1,x+3+rd(brisa*(a-top)/6),y+a,w-6,1);
}
