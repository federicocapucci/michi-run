'use strict';
// Perfil de los tejados, oficio de la fachada, pigmento y luz de cada ciudad.
const barrios = [
  'pagoda lattice a73936 ffc37e','mansard iron 384859 ffdca1','minaret screen a35838 ffd574','spire lintel 713e42 ffb870',
  'dome shutters 2066b4 ffdfa2','flat tiles 237675 ffbe65','dome lintel a96943 ffd49a','gable tiles 235e9a ffda83',
  'mansard lintel 607277 ffd587','sail fins 418192 92e7ff','gable shutters 248576 ffd16c','pagoda lattice b43236 ffc848',
  'onion lintel 447c70 ffc872','dome iron 833d45 ffcc8a','flat fins 2f918a ffca74','deco fins d95388 81fffa',
  'gable lintel 976085 ffd68e','spire tiles 9a4241 ffd19e','dome mosaic 247f9d ffae70','needle brick 9e4c42 ffd078',
  'steps brick 743742 ffe6b5','needle neon c02a83 62f5ff','gable timber 995142 ffd594','flat shutters 13877d ffcc92',
  null,null,null,null,null,null,null,
  'deco brick 864433 ffd265','flat lintel 53647c ffab70','spire neon 524cd5 ff70d4','pagoda lattice a84b31 ffd360',
  'sail timber 307077 91fcff','dome brick 96603e ffc877','spire brick 783d32 ffd795','sail shutters 1f8975 ffd382',
  'deco neon a54b83 ffad82','spire iron 2c6575 ffc186','gable tiles 994635 ffd771','onion screen 984347 ffbd86',
  'pediment shutters 2864a1 fff2b5','dome iron 8c4149 ffc77a','minaret tiles 196b77 ffcc83','needle screen 927145 99f5ff',
  'steeple timber 974343 ffc683'
].map(s=>{if(!s)return null;const [roof,detail,paint,light]=s.split(' ');return {roof,detail,paint:'#'+paint,light:'#'+light}});

// Se hornea junto con la fachada. No consume el generador del nivel.
function localTrim(id,w,y,top,pad,wall,trim){
  const style=barrios[id];if(!style)return;
  const {paint:c,detail:k}=style,a=mix(c,trim,.68),b=dk(c,.33);
  const end=w-pad;
  R(pad,y,end-pad,4,c);R(pad,y+4,end-pad,2,'#27193938');
  for(let x=pad;x<end-3;x+=6){
    if(k==='tiles'||k==='mosaic'){
      R(x,y,5,4,CREAM);R(x+1,y+1,3,2,c);P(x+2,y,k==='tiles'?c:GOLD);P(x+2,y+3,c);
      if(k==='mosaic')R(x+2,y+1,1,2,'#f4ac40');
    }else if(k==='iron'||k==='lattice'){
      R(x,y,5,3,b);R(x+1,y+1,3,1,a);R(x+2,y,1,3,c);
    }else if(k==='screen'){
      R(x,y,4,3,a);R(x+1,y+1,2,2,b);P(x+1,y,c);
    }else if(k==='shutters'||k==='timber'){
      R(x,y,4,3,lt(wall,.2));R(x+3,y+1,1,3,b);
    }else if(k==='neon'||k==='fins'){
      R(x,y+1,5,1,style.light);R(x,y+2,5,1,b);
    }else{
      R(x,y,5,2,k==='brick'?a:trim);R(x+2,y+1,2,3,a);
    }
  }
  if(pad>=3)for(const edge of [0,w-pad]){
    R(edge,y,pad,top,c+'50');
    for(let j=6;j<top-3;j+=k==='brick'?5:10){
      R(edge,y+j,pad,2,a);R(edge,y+j+2,pad,1,b+'88');
    }
  }
}
function localWindow(id,x,y,w,h,st){
  const style=barrios[id];if(!style||w<5||st.win==='round')return;
  const {detail:k,paint:c}=style,shadow=dk(c,.35),a=lt(c,.45);
  if(k==='shutters'&&!st.shut){
    for(const u of [x-3,x+w+1]){
      R(u,y,2,h,c);for(let j=1;j<h;j+=3)R(u,y+j,2,1,shadow);
    }
  }else if(k==='screen'||k==='lattice'){
    for(let i=1;i<w-1;i+=3)R(x+i,y,1,4,c);
    R(x,y+3,w,1,shadow);
  }else if(k==='iron'){
    R(x-2,y+h-3,w+4,1,shadow);
    for(let i=-2;i<=w+1;i+=3)R(x+i,y+h-2,1,4,shadow);
    R(x-2,y+h+1,w+4,1,shadow);
  }else if(k==='brick'||k==='lintel'){
    if(st.win!=='arch'){
      R(x-2,y-3,w+4,2,c);R(x-2,y-3,w+4,1,a);R(x+fl(w/2)-1,y-4,3,3,a);
    }
  }else if(k==='neon'||k==='fins'){
    R(x-2,y,1,h,c);R(x+w+1,y,1,h,style.light);
  }else if(k==='timber'){
    R(x-2,y-2,w+4,2,shadow);R(x-1,y-2,w+2,1,a);
  }else if(k==='tiles'||k==='mosaic'){
    for(let j=-1;j<w;j+=3){R(x+j,y+h+1,3,2,CREAM);P(x+j+1,y+h+1,c);P(x+j,y+h+2,c)}
  }
}

// La hilera intermedia usa unidades pequeñas para que se vea entre edificios.
function districtLine(cy,open){
  const info=barrios[z];if(!info||open||!richArt())return;
  const strip=cache('district291-'+z,()=>draw(512,132,()=>{
    const rng=RNG(9123+z*103);
    for(let x=0;x<512;){
      const w0=rng.i(16,36),falta=512-x,w=x+w0<=496?w0:falta>40?fl(falta/2):falta/* la última termina justo en la punta */,mid=x+fl(w/2),y=rng.i(66,94);
      // las cúpulas son la excepción, no la regla: así no compiten con las de verdad
      const style=info.roof==='dome'&&z!==4&&(z===36||(x*7+w)%10>2)?'gable':info.roof;
      const wall=mix(T.pal[4],T.pal[2],rng.i(2,5)*.05),ink=mix(info.paint,T.pal[4],.74),lit=lt(wall,.3);
      R(x,y,w,132-y,wall);R(x+w-4,y,4,132-y,ink);
      const peak=(h,dx)=>PG([[mid-dx,y],[mid,y-h],[mid+dx,y]],ink);
      if(style==='gable'||style==='steeple'||style==='spire'){
        peak(style==='gable'?13:10,fl(w/2)+1);
        if(style!=='gable'&&rng.chance(.55)){
          R(mid-4,y-21,9,22,wall);R(mid+2,y-20,3,20,ink);
          PG([[mid-6,y-21],[mid,y-42],[mid+6,y-21]],ink);
          R(mid-1,y-18,2,6,lit);P(mid,y-43,info.light);
        }
      }else if(style==='mansard'){
        PG([[x,y],[x+4,y-12],[x+w-4,y-12],[x+w,y]],ink);
        R(x+4,y-17,3,8,ink);R(mid-2,y-7,5,6,wall);R(mid-1,y-6,3,4,lit);
      }else if(style==='dome'||style==='minaret'||style==='onion'){
        const r=fl(w*.4);
        // La cúpula termina en la cornisa, por encima de las ventanas.
        EB(mid-r,y-r,r*2,r*2,(_,j)=>j<r?ink:null);
        R(mid,y-r-4,1,6,ink);
        if(style==='onion')peak(r+9,fl(w*.35));
        if(style==='minaret'){R(x,y-27,4,30,wall);R(x-1,y-22,6,2,ink);R(x+1,y-34,2,8,ink)}
        R(x,y,w,3,wall);
      }else if(style==='pagoda'){
        for(let k=0;k<3;k++){
          const yy=y-k*8,d=fl(w/2)-k*2;
          R(mid-4,yy-8,8,9,wall);
          PG([[mid-d,yy-3],[mid,yy-7],[mid+d,yy-3],[mid+d-3,yy],[mid-d+3,yy]],ink);
          R(mid-d-1,yy-4,2,2,ink);R(mid+d,yy-4,2,2,ink);
        }
      }else if(style==='steps'||style==='deco'){
        for(let j=0;j<4;j++){const d=fl(w/2*(1-j*.23));R(mid-d,y-4-j*4,d*2,5,ink)}
        if(style==='deco')for(let j=-1;j<=1;j++)R(mid+j*3,y-12,1,15,lit);
      }else if(style==='sail'){
        PG([[x-1,y],[mid-3,y-9],[x+w+1,y]],ink);
        L(mid-3,y-9,x+w,y,lit,1);R(x+1,y,w-2,2,ink);
      }else if(style==='needle'){
        R(mid-4,y-17,9,20,ink);R(mid,y-30,1,18,ink);P(mid,y-31,info.light);R(mid-6,y-14,13,3,lit);
      }else if(style==='pediment'){peak(8,fl(w/2));for(let j=2;j<w-3;j+=5)R(x+j,y,2,13,lit)}
      else {R(x+3,y-5,w-7,5,wall);R(x,y,w,2,ink)}
      for(let j=y+5;j<124;j+=8)for(let i=x+3;i<x+w-5;i+=6)if(rng.chance(.65))R(i,j,3,4,rng.chance(.3)?lit:ink);
      x+=w;
    }
  }));
  g.save();g.globalAlpha=1;
  for(let x=-(fl(viewX()*(z===15?.20:.29))%512);x<W;x+=512)g.drawImage(strip,x,GY-127+rd(cy*.45)+([1,2,10,14,40].includes(z)?0:franja('barrio',strip,127))); // esas cinco ya tienen su propia altura
  g.restore();
}

function districtLight(){
  if(sky.live)return clamp(sky.night+.55*sky.dusk+.38*sky.dawn,0,1);
  if(sky.tint==='#99a1ea'||T.dark||z===21)return 1;
  if(sky.tint==='#ffb88a')return .53;
  return clamp((.46-lum(T.sky[0]))*3,0,.84);
}
function streetLights(camX,cy){
  const night=districtLight(),wet=sky.rain,info=barrios[z];
  if(!info)return;
  g.save();
  for(const l of lots){
    const x=rd(l.x-camX);if(!l.B||x>W||x+l.w<0)continue;
    const base=GY+cy+EY(l.x+l.w/2)-(l.e||0),key=fl(l.x)+z;
    const light=info.light,accent=info.detail==='neon';
    for(let j=0;j<l.B.wins.length;j++){
      const win=l.B.wins[j],xx=x+win.x,yy=base-win.h;
      if(xx<0||xx>W||yy<0||yy>H)continue;
      const seed=abs(key+17*j),lit=clamp((night-(seed%7)*.14)*3,0,1);
      const c=accent&&seed%2?'#ff72bf':light;
      if(lit>0){
        g.globalAlpha=.42*lit;
        R(xx-fl(win.ww/2),yy-fl(win.wh/2),win.ww,win.wh,c);
        g.globalAlpha=.7*lit;
        R(xx-1,yy-3,2,6,c);R(xx-3,yy-2,6,1,c);
        R(xx-6,yy-6,12,13,c+'20');
      }
      if(seed%9===2&&win.ww>=7){
        // Un vecino felino detrás del vidrio.
        const u=xx-2,v=yy+fl(win.wh/2)-4;
        g.globalAlpha=.85;R(u,v,5,4,INK);R(u,v-2,1,2,INK);R(u+4,v-2,1,2,INK);
        if(sin(t*2+seed)<.95){P(u+1,v+1,CREAM);P(u+3,v+1,CREAM)}
      }
      g.globalAlpha=1;
    }
    if(key%3===0||accent){
      const cx=x+5,y=base-20;
      R(cx-4,y-5,2,8,'#47344b');R(cx-3,y-5,5,1,INK);R(cx,y-5,1,4,INK);
      R(cx-2,y-2,5,7,INK);R(cx-1,y-1,3,4,night>.18?light:'#d1ac80');
      g.globalAlpha=night;halo280(cx,y+1,light);
      PG([[cx-1,y+4],[cx+2,y+4],[cx+9,base],[cx-5,base]],light+'25');
      EB(cx-5,base,15,4,light+'66');
      if(wet||T.road[0]==='water'||T.road[0]==='sea'){
        const water=['water','sea'].includes(T.road[0]);
        for(let j=0;j<6;j++){
          const xx=cx+rd(sin(t*3+j)*2);
          R(xx-3,base+2+j,7-j,1,light+'92');
          if(water&&!hills.length)R(xx-3,base+16+j*3,8-j,1,light+'88');
        }
      }
      g.globalAlpha=1;
    }
    if(sky.rain||sky.snow||T.snow){
      const py=base+3;
      if(wet){R(x+6,py,17,2,'#abdffa76');R(x+8+sin(6*t+l.x)*2,py,5,1,night>.3?light:'#e4faff')}
      else R(x+5,py-2,18,2,'#f4faff');
    }
    if(night<.8){
      g.globalAlpha=(1-night)*.35;
      PG([[x,base],[x+l.w,base],[x+l.w+5,base+3],[x+4,base+3]],'#413455');
      g.globalAlpha=1;
    }
  }
  g.restore();
}

function sidewalkLife(camX,cy){
  if(!richArt()||roofMode||boss||!barrios[z])return;
  const time=demo?t:elapsed;
  // En primer plano, junto al cordón de la vereda.
  g.save();
  for(let i=0;i<3;i++){
    const bike=i===1,dir=i===0?-1:1,period=810;
    const pos=(i*267+87+z*79+time*dir*(bike?31:12)-camX)%period;
    for(let x=rd((pos+period)%period)-period;x<W+22;x+=period){
      if(x< -22)continue;
      const wx=camX+x;
      if((gmode!=='endless'&&wx<cityX0+8)||wx>portalX-18||terr.some(s=>s.pit&&s.x0<wx+20&&s.x1>wx-20))continue;
      // Las ruedas y las patas del perro pueden estar en escalones distintos.
      const rear=EY(wx-7),front=EY(wx+7),ground=bike?rd((rear+front)/2):EY(wx);
      const y=GY+cy+ground+11;
      if(y< -12||y>H+36)continue;
      const step=fl(time*5)%4,coat=[barrios[z].paint,'#36587a','#b85e48'][i],ink='#3d3146';
      g.save();g.translate(x,y);g.scale(dir,1);
      g.globalAlpha=1;
      const skin=['#de996d','#f2b785','#bd7856'][i],stride=[-2,0,2,0][step];
      // Escala de la puerta de 21 px. El origen sigue en la vereda.
      if(!bike)EB(-5,-1,11,2,'#241d425e');
      if(bike){
        const backY=rear-ground,frontY=front-ground;
        for(const u of [-7,7]){
          const dy=u<0?backY:frontY;
          EB(u-4,dy-1,9,2,'#241d425e');
          EB(u-4,dy-9,9,9,ink);EB(u-3,dy-8,7,7,'#b5b4ba');EB(u-2,dy-7,5,5,'#646477');
          L(u-stride,dy-7,u+stride,dy-3,'#c7ced3');
        }
        const frame='#e9a957';
        L(-7,backY-5,-3,-10,frame);L(-7,backY-5,0,-5,frame);L(-3,-10,0,-5,frame);
        L(-3,-10,5,-10,frame);L(0,-5,5,-10,frame);L(7,frontY-5,5,-12,ink);
        R(4,-13,4,1,ink);R(-6,-11,5,2,ink);
        L(-4,-12,1,-10,ink,2);L(1,-10,stride,-6,ink,2);R(stride,-5,3,1,CREAM);
        L(-5,-14,-2,-17,coat,4);L(0,-15,4,-12,coat,2);R(5,-13,2,2,skin);
        g.translate(2,-1);
      }else{
        for(const d of [-1,1]){
          const foot=d*stride,fy=EY(wx+dir*foot)-ground-2-((step===1&&d===1)||(step===3&&d===-1)?1:0);
          L(d-1,-7,foot-1,fy,d===1?ink:'#544b68',2);R(foot-1,fy+1,3,1,ink);
        }
        g.translate(0,step%2);
        R(-3,-13,6,7,coat);R(-2,-14,4,1,coat);R(-3,-12,1,6,'#241d4255');
        if(sky.rain){
          R(4,-22,1,14,ink);EB(-9,-25,21,5,coat);R(-9,-21,21,1,CREAM);
          L(1,-12,4,-10,coat,2);R(4,-10,2,2,skin);
        }else if(i===2){
          R(3,-9,5,6,'#ba7647');R(4,-11,3,3,ink);R(4,-10,2,2,skin);L(1,-13,3,-11,coat,2);
        }else{
          const dogY=EY(wx+dir*13)-ground-step%2;
          R(-5,-12,3,6,'#754956');L(2,-10,10,dogY-5,ink);R(2,-10,2,2,skin);
          g.save();g.translate(0,dogY);
          R(9,-5,7,4,'#955730');R(14,-7,4,4,'#e5ae70');R(14,-7,2,3,ink);P(17,-6,ink);P(18,-5,ink);
          L(9,-4,7,-6,'#955730',2);R(10-step%2,-2,1,2,ink);R(14+step%2,-2,1,2,ink);g.restore();
        }
        L(-2,-12,-1-stride,-9,'#322c484f',2);R(-1-stride,-8,2,2,skin);
      }
      R(-2,-18,5,5,skin);R(-3,-18,2,4,ink);R(-2,-19,5,2,ink);
      P(2,-16,ink);P(3,-15,skin);R(-1,-14,3,1,skin);
      if(bike){EB(-3,-20,7,3,'#f5ce75');R(-3,-18,8,1,CREAM)}
      else if(i===2)R(-4,-17,2,5,ink);
      g.restore();
    }
  }
  g.restore();
}

// En el pasadizo, la silueta local sigue visible al atravesar el umbral.
function passage291(progress,up){
  const info=barrios[z];if(!info)return;
  const dx=rd(W/2),dy=rd(H/2),k=clamp((progress-.12)/.76,0,1);
  const title=(up?routeTitle(z):T.name).toUpperCase();
  const city=(up?T.name:routeTitle(z)).toUpperCase();
  const w=max(tw(title),tw(city))+32;
  const bk=roofBack(),u=rd(k*24);
  g.save();g.globalAlpha*=.36;
  for(let x=-u;x<W;x+=bk.width)g.drawImage(bk,x,dy+51-bk.height);
  g.restore();
  R(dx-fl(w/2),dy-20,w,41,'#180f2a');R(dx-fl(w/2),dy-20,w,2,info.paint);R(dx-fl(w/2),dy+19,w,2,info.paint);
  txo(city,dx,dy-12,'#c5b8dc',INK,1,.5);
  txo(title,dx,dy+4,CREAM,INK,1,.5);
  for(let j=0;j<5;j++)R(dx-14+6*j,dy-2,4,2,j<=fl(k*5)?info.light:'#564763');
  for(const d of [-1,1])spark280(dx+d*fl(w/2),dy);
}

// Azoteas urbanas. El resto de los caminos (canales, trenes, etc.) tiene geometría propia.
const skyline294={
  ny:['tower',30, 'SOHO'],paris:['stacks',22,'CAFE'],ba:['garden',26,'TANGO'],
  bcn:['garden',28,'TAPES'],tokio:['tower',32,'RAMEN'],habana:['market',22,'SON'],
  cdmx:['market',26,'TACOS'],cairo:['market',24,'SOUK'],estambul:['stacks',28,'CAY'],
  londres:['stacks',26,'TEA'],roma:['garden',24,'FORNO']
};
let lastRoofDeco="",roofDeck=[],lastLayout='',riseDeck=[],lastRise=0;
function dealRoof(deck,pool,last){
  if(!deck.length)deck.push(...pool);
  const available=deck.filter(k=>k!==last);
  const k=pick(available.length?available:deck);
  deck.splice(deck.indexOf(k),1);return k;
}
function urbanPlan(city,first,sp){
  const kind=lastLayout=dealRoof(first?[]:roofDeck,first?
    ['pair','local','loft','flight']:['hop','pair','local','loft','flight','mixed','alley','classic',city[0]],lastLayout);
  if(kind==='classic')return {kind,len:ce(max(280,sp*3.6))};
  const count=kind==='hop'?0:kind==='alley'?1:kind==='mixed'?4:kind==='pair'||kind==='loft'?2:3;
  const lead=first?CX+40+ce(1.65*sp):ce(sp*(roofDrop?1.07:.85))+10;
  const beat=ce(max(['tower','garden','loft'].includes(kind)?97:67,sp*(1.04-.12*min(1,stage/9)))+rand()*9);
  const tail=ce(sp*.92)+14;
  const len=count?lead+tail+(count-1)*beat:max(72,ce(sp*(1.06+rand()*.26)));
  return {kind,count,lead,beat,len};
}
function urbanGap(city,sp,h,climb){
  // El salto mantiene velocidad horizontal. Calcular la rama descendente con margen para el redondeo.
  const v=JUMP_V*(T.jm||1),g0=GRAV*(T.g||1);
  let next=h;
  if(!climb&&genX<roofEnd&&h<=42&&roofN>1&&rand()<.34){
    roofClimb=pick([60,80]); next=h+roofClimb;
  }else{
    let dh=lastRise=dealRoof(riseDeck,[city[1],18,32,-24,-42,-16,10],lastRise);
    if(h+dh>118)dh=-pick([26,40,50]);
    if(h+dh<4)dh=pick([16,city[1],30]);
    next=h+dh;
  }
  const dy=roofClimb?0:next-h;
  roofDrop=dy< -16;
  const air=(v+sqrt(max(0,v*v-2*g0*(dy+4))))/g0;
  const gap=fl(sp*air*(.64+rand()*.115+.04*min(1,stage/8)));
  terr.push({x0:genX,x1:genX+gap,pit:1,rgap:1,z});
  // Las monedas indican la trayectoria real desde un despegue poco antes de la cornisa.
  for(const f of [.12,.5,.88]){
    const dt=(f*gap+sp*.085)/sp;
    addObj({t:'coin',x:genX+gap*f,h:h+8+v*dt-.5*g0*dt*dt});
  }
  genX+=gap;roofH=next;
}
function urbanFill(seg,plan,city,sp){
  const {kind,count,lead,beat}=plan,h=seg.h,local=city[0],stl=RS();
  const sequences={
    pair:pick([['local','duct'],['box','local'],['chim','slide']]),
    local:['local','slide','box'],loft:['loft','local'],flight:['box','bird','local'],
    alley:[pick(['local','chim','box'])],mixed:['duct','slide','box','local'],
    tower:['duct','loft','slide'],stacks:['chim','box','chim'],
    garden:['local','loft','bird'],market:['box','slide','local']
  };
  const deco=stl.deco||['claraboya','antena','canos','huerta'];
  function decorate(x){
    const pool=deco.filter(k=>k!==lastRoofDeco);
    lastRoofDeco=pick(pool.length?pool:deco);
    const lot=putProp(lastRoofDeco,x,h,false);
    if(!lot.pl.length)lot.backdrop=true;
  }
  if(!count)decorate(seg.x0+plan.len/2);
  for(let j=0;j<count;j++){
    const x=seg.x0+lead+j*beat;
    let k=sequences[kind][j];
    if(k===roofLast)k=pick(['box','duct','chim'].filter(a=>a!==k));
    roofLast=k;
    if(k==='slide'){
      addHz(rhz('cablePelado'),x,0,{base:h});
      for(const dx of [-10,0,10])addObj({t:'coin',x:x+dx,h:h+3});
    }else if(k==='loft'){
      if(rand()<.5){
        putRope(x-29,x+29,h+27,h,h,true);
      }else{
        putProp('caseta',x-29,h,true);
        putProp(pick(['tanque','andamio']),x+28,h,true);
      }
      addHz(rhz('chimenea'),x,h);
    }else{
      const id=k==='local'?'localRoof'+z:k==='bird'?'paloma':k==='box'?pick(stl.cajas||['caja','cono','bolsas']):k==='duct'?'aireTecho':'chimenea';
      addHz(rhz(id),x,h,k==='bird'?{still:1}:undefined);
      if(sp>96&&k==='chim'&&local==='stacks')addHz(rhz(id),x+18,h);
      coinArc(x,h+pick([34,40,45]),3,10);
    }
    if(j<count-1&&k!=='loft'&&sequences[kind][j+1]!=='loft'&&rand()<.66)
      decorate(rd(x+beat/2));
  }
  roofPower(seg,h);
}
// Obstáculos sólidos de siluetas distintas, con el mismo contraste de borde que los demás peligros.
for(const [id,cfg] of Object.entries(ROOF_CITIES)){
  const city=skyline294[cfg.st];if(!city)continue;
  hz('localRoof'+id,{b:'st',k:0,s:0,f:()=>[S(18,17,()=>{
    const [type]=city,{paint,light}=barrios[id],dark=dk(paint,.45);
    if(type==='garden'){
      for(const x of [4,9,13]){
        R(x,4,1,7,'#325e48');EB(x-4,3,7,6,'#377450');EB(x-3,2,5,4,'#81b354');
        EB(x-1,x%3,3,3,light);P(x,3,'#ff665c');
      }
      R(2,10,14,7,'#aa5840');R(1,9,16,3,'#ed965a');R(3,13,12,2,paint);
    }else if(type==='tower'){
      R(1,2,16,15,dark);R(2,3,14,12,paint);R(0,1,18,2,'#bcc7d9');
      for(let y=5;y<13;y+=3)R(4,y,6,2,dark);
      R(12,5,2,3,light);R(12,10,2,3,'#ff6164');R(1,15,16,2,'#343449');
    }else if(type==='market'){
      for(let i=0;i<3;i++){const x=1+i*5;R(x,2,5,14,paint);R(x,5,4,9,light);R(x,8,5,2,dark)}
      R(0,1,17,2,dark);R(0,14,17,3,dark);R(0,14,17,1,CREAM);
    }else{
      for(const x of [2,10]){R(x,2,6,12,paint);R(x+1,3,1,10,light);R(x-1,1,8,3,dark);R(x,0,6,1,CREAM)}
      R(0,12,18,5,dark);R(1,12,16,2,'#d89b75');
    }
  })]});
}

// Cada nombre lleva un tipo de vidriera. p panadería, t bebidas, m mercado,
// l libros/discos, f flores, a artesanía y r cocina.
const shopRows=[
 'tMATCHA pMOCHI aKIMONO rSOBA','pPAIN fFLEURS lLIVRES tCAFE','mSOUK tSHAI pAISH aKILIM','rDELI pBAGEL lVINYL tJAVA',
 'aCERAMIC rGYROS tVINO mOLIVES','rTACOS pPAN tAGUAS fFLORES','rPIZZA pFORNO tBAR lLIBRI','pNATA aAZULEJO tFADO rTASCA',
 'pFACTURAS lTANGO rPARRILLA tMATE','rFISH tCOFFEE aSURF mMARKET','mFRUIT tROOIBOS aCRAFT rGRILL','tCHA rBAO aJADE lSHU',
 'tCHAI pBLINI lKNIGI aDAR','pALFAJOR rCHORI tMATE lCUARTETO','tSUCO mACAI rGRILL lSAMBA','tJUICE aSURF pPIE lBEATS',
 'pSOURDOUGH tBREW lBOOKS mFARM','rTAPAS pCHURROS lLIBROS tCAFE','pFORN rTAPES fFLORS lLLIBRES','tMAPLE lRECORDS rDELI pTART',
 'fTULP mKAAS lBOEK pBROOD','rRAMEN lMANGA tTEA rSUSHI','rFISK aULL pBROD fFLORA','tCAFE lSON mMANGO pPAN',
 null,null,null,null,null,null,null,
 'rBBQ aBOOTS lVINYL pPIE','pBROT rWURST lPLATTEN fBLUMEN','lKPOP rKIMCHI tBOBA pBUN','rTHAI mMANGO fLOTUS tCHA',
 'tBREW mKIWI rFISH aWOOL','aPELLE pPANE lARTE tBAR','tTEA lBOOKS pPIES fROSES','fLEI rPOKE aSURF mPAPAYA',
 'lFILM tJUICE rTACOS aSURF','mFERIA pPAN tJUGOS lLIBROS','aALPACA tMATE mMAIZ pPAN','tCHAI rDOSA mSPICE aSARI',
 'pPITA rGYROS aAGORA mOLIVES','aVETRO tBAR aMASCHERE lLIBRI','pSIMIT tCAY aKILIM mBAZAR','mDATES tKARAK aGOLD rGRILL',
 'pLEIB aVILL lRAAMAT tKOHV'
].map(row=>row&&row.split(' '));
const lastShop294=[];
function localShop294(id,width,rng){
  const row=shopRows[id];if(!row)return null;
  const fit=row.filter(s=>tw(s.slice(1))<=width-6&&s!==lastShop294[id]);
  if(!fit.length)return null;
  const word=lastShop294[id]=rng.pick(fit);
  return {name:word.slice(1),kind:word[0],color:rng.pick([barrios[id].paint,dk(barrios[id].paint,.25),'#613745','#275357'])};
}
function display294(x,y,w,shop,i){
  if(w<10)return;
  const c=shop.color,gold='#ffcb71',milk='#fff2d1',leaf='#78c67b',red='#ed695c',skyBlue='#79d4df';
  R(x,y,w,15,dk(c,.56));R(x,y,w,2,dk(c,.26));R(x+1,y+2,w-2,1,'#ffffff21');
  const mid=x+fl(w/2);
  for(let j=0;j<2;j++){
    const yy=y+7+j*6;
    R(x,yy,w,1,lt(c,.26));
    for(let u=x+1,n=i+j;u+4<x+w;u+=5,n++){
      const hue=[gold,skyBlue,red,milk,leaf][n%5];
      switch(shop.kind){
        case 'l':for(let k=0;k<3;k++)R(u+k,yy-3-k%2,1,3+k%2,[hue,milk,red][k]);break;
        case 'p':EB(u,yy-3,5,3,'#e59547');P(u+1,yy-3,milk);P(u+3,yy-3,milk);break;
        case 'm':R(u,yy-2,5,2,'#bc7441');for(let k=0;k<2;k++)EB(u+2*k,yy-4,2,2,hue);P(u+1,yy-5,leaf);break;
        case 't':R(u,yy-3,3,3,milk);R(u+3,yy-3,1,2,gold);P(u+1,yy-5,'#ffffff88');break;
        case 'f':R(u+1,yy-2,2,2,'#d9784b');R(u,yy-3,4,1,leaf);EB(u+1,yy-5,3,2,hue);break;
        case 'r':EB(u,yy-4,4,3,'#ea9754');R(u,yy-2,5,1,milk);R(u+1,yy-1,3,1,skyBlue);break;
        default:EB(u,yy-4,4,4,hue);R(u+1,yy-5,2,2,hue);R(u,yy-2,4,1,milk);
      }
    }
  }
  L(mid-3,y+9,mid+1,y+2,'#fff5dd35');
}
function roofFront294(c,id){
  const {rng,w,hh,fh,y0,x0,n,pitch,tr,wc,rb}=c,info=barrios[id];
  if(rb.esc&&RS().esc&&w>150)return;
  const variation=rng.i(0,3), accent=mix(info.paint,wc,.35);
  for(let y=y0;y<hh;y+=fh){
    for(let i=0;i<n;i++){
      const x=x0+i*pitch;
      // Separar cuerpos de la misma manzana sin cortar las plataformas.
      const section=3+rb.seed%3;
      if(i>0&&i%section===0){
        R(x-8,y-5,3,fh,dk(wc,.3));R(x-5,y-5,1,fh,lt(wc,.3));
      }
      if((fl(i/section)+rb.seed)%2)R(x-4,y-5,26,fh,info.paint+'19');
      if(variation===0){
        R(x-5,y-3,2,fh,dk(wc,.2));R(x-5,y-3,1,fh,lt(wc,.19));
      }else if(variation===1){
        R(x-1,y-3,18,3,accent);R(x,y-3,16,1,info.light);
      }else if(variation===2){
        R(x-2,y+19,21,3,accent);R(x-2,y+19,21,1,tr);
        for(let j=0;j<4;j++){EB(x+j*5,y+16,5,4,'#448067');P(x+j*5+1,y+16,info.light)}
      }else{
        R(x-3,y-2,3,19,accent);R(x+16,y-2,3,19,accent);
        for(let j=0;j<18;j+=4){R(x-3,y+j,3,1,dk(accent,.3));R(x+16,y+j,3,1,dk(accent,.3))}
      }
    }
  }
  const name=skyline294[T.roofs.st][2],sw=tw(name)+8;
  if(w>sw+12&&rng.chance(.52)){
    const x=fl((w-sw)/2),y=y0+24;
    R(x,y,sw,10,dk(info.paint,.56));R(x,y,sw,1,info.light);R(x,y+9,sw,1,accent);
    txt(name,x+4,y+2,info.light);
  }
}
