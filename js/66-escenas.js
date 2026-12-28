'use strict';
// Los objetos locales reemplazan obstáculos existentes. Conservan las ventanas de salto.
{
  const blue='#4db3db',red='#e74754',green='#4fb272',wood='#a55439',steel='#687798',white='#fff8da';
  const wheel=(x,y)=>{EB(x,y,5,5,INK);P(x+2,y+2,white)};
  const icons={
    32(k){ // aerosol con tapa y etiqueta
      R(4,3,8,11,steel);R(5,1,6,3,INK);R(5,4,6,9,'#ff619c');R(6,5,1,7,white);
      R(7,7,4,3,INK);R(8,8,2,1,GOLD);R(8,0,3,2,blue);P(12,1+k,'#ff619c');
    },
    19(k){ // disco de hockey
      EB(0,6,16,8,INK);EB(0,4,16,7,'#394360');R(1,9,14,1,blue);
      R(4+3*k,5,4,2,white);P(4+k,6,white);
    },
    10(k){ // pingüino
      EB(2,0,11,14,'#232441');EB(4,4,7,10,white);R(0,4,5,2,GOLD);P(5,3,white);
      R(9,6-k*2,6,3,INK);R(3,13,4,1,GOLD);R(9,13,3,1,GOLD);
    },
    22(k){ // cesta de arenques
      for(let j=0;j<2;j++){const x=2+7*j;EB(x,1+(j^k),5,10,blue);R(x+1,3+(j^k),3,5,white);P(x+1,3+(j^k),INK)}
      R(1,7,14,7,wood);for(let y=7;y<14;y+=3)R(0,y,16,1,'#e4ac64');R(3,8,1,6,INK);R(12,8,1,6,INK);
    },
    40(k){ // puesto de mote con huesillo
      R(2,5,12,6,red);R(1,5,14,2,white);R(4,0,6,5,GOLD);R(6,0,1,5,white);R(11,2+k,2,3,blue);
      wheel(1,9);wheel(10,9);
    },
    9(k){ // boya
      R(7,0,2,7,INK);R(6,0,4,3,k?red:GOLD);EB(1,5,14,9,red);R(2,8,12,3,white);R(3,6,2,2,white);
    },
    17(k){ // maceta
      R(3,8,10,6,wood);R(1,7,14,3,'#f09552');R(7,3,2,5,green);
      for(const x of [1,6,10]){EB(x,2+(x+k)%3,5,5,green);EB(x,1+(x+k)%3,4,4,red);P(x+2,2+(x+k)%3,GOLD)}
    },
    33(k){ // bot de reparto
      R(1,3,14,9,'#802b9e');R(2,4,12,6,INK);R(3,12,10,2,blue);R(7,0,1,3,white);R(6,0,3,2,'#ff69bd');
      for(const x of [4,10])R(x,6,2,k?1:3,'#57fff8');
    },
    34(k){ // cocos
      for(const [x,y] of [[0,7],[8,7],[4,k]]){EB(x,y,8,7,'#497741');EB(x+1,y,6,5,'#a6d553');R(x+2,y,4,2,white)}
    },
    35(k){ // salvavidas
      EB(1,0,14,14,white);R(6,0,4,14,red);R(1,5,14,4,red);EB(5,4,6,6,INK);
      if(k)for(const x of [3,10])for(const y of [2,9])R(x,y,3,3,red);
    },
    42(k){ // valija
      R(5,0,6,4,INK);R(6,1,4,2,GOLD);R(0,3,16,10,'#bb473a');R(0,4,16,2,'#ed7850');
      for(const x of [2,12])R(x,3,2,10,'#743249');R(6,7,4,3,k?white:GOLD);R(3,13,10,1,INK);
    },
    47(k){ // escudo
      PG([[1,0],[15,0],[14,9],[8,14],[2,9]],GOLD);PG([[3,2],[13,2],[12,8],[8,12],[4,8]],'#a52e54');
      R(7,2,2,9,white);R(3,5,10,2,white);P(4+k,1,white);
    }
  };
  for(const [n,paint] of Object.entries(icons)){
    const i=+n, key='local'+n, rolling=i===19||i===35;
    hz(key,{b:rolling?'rl':'st',v:rolling?18:0,k:i===10?'flee':rolling||i===32?'launch':'smash',s:1,
      hb:[11,i===19?7:10],fps:5,f:()=>i===35?giro(7,(u,v,rr)=>rr<10?null:abs((Math.atan2(v,u)+PI)%(PI/2)-PI/4)<.36?red:white,4,PI/2):Array.from({length:rolling?4:2},(_,j)=>S(16,14,()=>paint(j%2)))});
    const city=TH[i];
    if(city.roofs){
      const st=ROOF_ST[city.roofs.st];
      st.hz.chimenea=key;st.cajas=[key,st.cajas[1]];
      if(i===19)st.statics=['cable','chim','aire','cajas'];
    }
    city.haz={...city.haz,low:[...(city.haz.low||[]),key]};
  }
}

// Paradas panorámicas. El centro del tramo queda libre por abajo.
function scenicStop(){
  const i=z, start=genX, w=178;
  const cv=cache('stop'+i,()=>draw(w,92,()=>{
    const skyBlue='#9cdef6', rust='#bc533c', slate='#544663';
    if(i===40){
      // Estación de teleférico con cubierta vidriada y dos andenes.
      R(25,49,125,43,'#d6a064');R(28,52,119,40,'#753e4c');
      for(let x=33;x<147;x+=14){R(x,54,11,36,skyBlue);L(x,64,x+8,56,CREAM,2);R(x,69,11,2,slate)}
      R(20,47,136,5,rust);R(20,47,136,2,CREAM);
      R(107,31,42,16,INK);txt('CERRO',128,36,GOLD,1,.5);
      R(36,27,2,20,INK);R(37,27,17,6,CREAM);R(37,27,6,6,'#324899');P(40,29,CREAM);R(37,33,17,6,'#d83e4d');
      for(const x of [6,132]){R(x,70,40,22,slate);R(x,70,40,3,CREAM);R(x+4,75,32,17,rust)}
    }else if(i===22){
      R(66,31,5,19,slate);R(65,30,7,3,rust);
      // Casitas de madera en el embarcadero.
      for(const [x,y,c] of [[8,68,'#ca4e43'],[60,49,'#da9438'],[112,68,'#367b75']]){
        R(x,y,50,92-y,c);for(let j=1;j<50;j+=5)R(x+j,y,1,92-y,dk(c,.18));
        PG([[x,y],[x+10,y-10],[x+40,y-10],[x+50,y]],c);
        L(x,y,x+10,y-10,CREAM,3);L(x+40,y-10,x+49,y,CREAM,3);R(x+9,y-11,32,2,CREAM);
        for(let j=6;j<47;j+=14){R(x+j,y+6,9,13,CREAM);R(x+j+1,y+7,7,11,slate);R(x+j+4,y+7,1,11,CREAM)}
        R(x+20,y-8,10,6,slate);R(x-2,y,54,3,CREAM);
      }
    }else{
      for(const [x,y,w2] of [[7,73,48],[52,54,64],[113,68,52]]){
        R(x,y,w2,92-y,'#845e5b');R(x,y,w2,5,'#75974c');R(x,y,w2,2,'#d5d869');
        for(let j=0;j<w2-9;j+=10)R(x+j,y+6,7,6+j%5,'#b48a70');
      }
      R(17,48,3,25,slate);R(17,48,32,10,'#994539');R(47,51,5,4,'#994539');txt('TRAIL',33,50,CREAM,1,.5);
      for(let j=0;j<3;j++)EB(137+j*7,60-j%2*5,9,9,'#628347');
    }
  }));
  const lot={x:start,w,cv,pl:[],vista:i};lots.push(lot);
  const levels=i===40?[[6,46,22],[20,156,45],[132,172,22]]:i===22?[[17,49,35],[69,101,54],[121,153,35]]:[[7,55,19],[52,116,38],[113,165,24]];
  for(const [a,b,h] of levels){
    const p=addPlat({x0:start+a,x1:start+b,h,k:'prop'});lot.pl.push(p);
    for(let j=-1;j<=1;j++)addObj({t:'coin',x:start+(a+b)/2+j*11,h:h+9});
  }
  genX+=w;hzNext=max(hzNext,genX+speedNow()*.6);lastKind='p';
}
function vistaMotion(i,x,y){
  if(i===10){
    for(let j=0;j<6;j++){R(x+93+j*2,y+55,2,34,j%2?'#409ecd':'#88daed');R(x+93+j*2,y+56+fl(t*27+7*j)%26,2,6,CREAM)}
    for(let j=0;j<5;j++)EB(x+89+j*4,y+88+sin(j+t*5)*2,6,3,'#cefbfe');
  }else if(i===22){
    for(let j=0;j<3;j++){const a=fl(t*12+j*6)%19;R(x+67+sin(j+t)*2,y+27-a,3+a/4,3,'#fff4e59e')}
  }else{
    for(let j=0;j<4;j++)R(x+35+26*j,y+50,5,3,fl(t*4)%4===j?GOLD:'#683e4c');
  }
}

// Plataformas opcionales. El soporte, las monedas y el pasajero comparten el mismo desplazamiento.
function routeFeature(seg,first,sp){
  if((!first && (RS().bob || roofN%3!==1)) || seg.rb.tag==='g')return false;
  const start=seg.x0+(first?CX+40:0), free=seg.x1-start, h=seg.h;
  if(free<240)return false;
  const x=start+min(rd(free*.46),rd(sp*1.65)), i=z, w=92;
  const lift=i===35||i===42||i===33, spring=i===17||i===34, broken=i===32||i===47;
  const lot={x:x-w/2,w,e:h,pl:[],feature:i,rprop:1};
  const p=addPlat({x0:x-33,x1:x+33,h:h+26,k:'feature',bounce:spring,crumble:broken});
  lot.pl.push(p);lots.push(lot);
  lot.items=[];
  if(!zenWalk()){
    const add=(xx,yy)=>lot.items.push(addObj({t:'coin',x:xx,h:yy}));
    for(let j=-2;j<=2;j++)add(x+j*12,h+35);
    if(spring){
      for(const u of [.16,.3,.44,.58,.72])addObj({t:'coin',x:x-28+sp*u,h:h+30+430*u-440*u*u});
    }else for(let j=-1;j<=1;j++)addObj({t:'coin',x:x+j*12,h:h+8});
    // Dejar espacio tras la bajada de la plataforma y antes del siguiente salto.
    const after=x+max(82,ce(sp*1.12)+32);
    if(!spring&&!RS().bob&&seg.x1-after>sp*.93+18){
      addHz(rhz('aireTecho'),after,h);
      coinArc(after,h+36,3,11);
    }
    if(first)for(let j=0;j<4;j++)addObj({t:'coin',x:start+20+j*13,h:h+8});
  }
  if(lift)lot.lift=i===35?10:i===33?7:5;
  return true;
}
function moveFeatures(){
  for(const lot of lots)if(lot.lift){
    const p=lot.pl[0],next=lot.e+(lot.crossing?0:26)+rd(lot.lift*sin(clock*2.4+lot.x*.07)),delta=next-p.h;
    if(!delta)continue;
    p.h=next;
    if(cat.on===p&&cat.gr)cat.y+=delta;
    for(const o of lot.items)if(!o.gone&&!o.mag)o.h+=delta;
  }
}
function drawFeature(l,camX,cy){
  if(l.crossing)return drawCrossing(l,camX,cy);
  const p=l.pl[0],i=l.feature,x=rd(l.x+46-camX),ground=GY+cy-l.e,y=GY+cy-p.h;
  if(x< -55||x>W+55)return;
  const red='#df414b',steel='#526982',blue='#62d9fa',dark='#342242',pink='#ff56a6',gold='#ffb531';
  if(i===35||i===42){
    // Grúa portuaria y montacargas de equipaje.
    R(x-42,ground-72,6,72,steel);R(x-42,ground-72,2,72,gold);
    R(x-44,ground-72,88,6,steel);R(x-44,ground-72,88,2,gold);
    for(let j=-39;j<39;j+=10)L(x+j,ground-67,x+j+4,ground-71,gold,2);
    for(const j of [-28,28])R(x+j,ground-66,1,y-ground+66,dark);
    if(i===35){
      R(x-33,y,66,16,'#b84137');for(let j=-31;j<31;j+=5)R(x+j,y+2,3,12,'#ea724b');
      R(x-12,y+3,24,10,CREAM);txt('CAT',x,y+5,dark,1,.5);
    }else{
      for(let j=0;j<4;j++){R(x-31+j*16,y+2,14,11,[red,steel,'#528e79',gold][j]);R(x-26+j*16,y+2,3,11,CREAM)}
      R(x-33,y+13,66,3,steel);
    }
  }else if(i===33){
    for(let j=-32;j<=32;j+=16){
      R(x+j,y+6,2,ground-y-6,'#68f5ff55');P(x+j,y+7+(fl(t*20)+j+32)%(ground-y-8),blue);
    }
    R(x-34,y,68,10,dark);R(x-33,y+8,66,2,pink);
    for(let j=-27;j<32;j+=9){const a=x+j,b=y+3;L(a-2,b+3,a,b,blue);L(a,b,a+2,b+3,blue)}
  }else if(i===34||i===17){
    for(const d of [-30,28])R(x+d,y+4,3,ground-y-4,'#884739');
    if(i===17){
      R(x-33,y,66,5,'#49877b');for(let j=-29;j<31;j+=8){EB(x+j-3,y+3,7,6,'#4ab473');EB(x+j-1,y+5,4,4,j%3?pink:GOLD)}
    }else{
      for(let j=0;j<11;j++){const c=j%2?red:CREAM;R(x-33+j*6,y,6,6,c);EB(x-33+j*6,y+3,6,6,c)}
      R(x-30,ground-5,61,5,'#974237');for(let j=0;j<12;j++)EB(x-30+j*5,ground-9,5,5,[gold,'#7cd756',red][j%3]);
    }
    for(let j=-15;j<=15;j+=15){const b=y-3-fl(t*6)%3;L(x+j-3,b,x+j,b-3,CREAM);L(x+j,b-3,x+j+3,b,CREAM)}
  }else if(i===9){
    for(const d of [-33,30])R(x+d,y,3,ground-y,steel);
    R(x-33,y,66,8,dark);
    for(let j=-33;j<31;j+=11){L(x+j,y+7,x+j+5,y,steel,2);L(x+j+5,y,x+j+10,y+7,steel,2)}
    for(let j=-29;j<32;j+=10)R(x+j,y+8,3,2,fl(t*6)%6===(j+29)/10?CREAM:red);
  }else if(i===19){
    for(const u of [-32,27])R(x+u,y+4,5,ground-y-4,blue);
    for(let j=-32;j<=30;j+=7){const len=7+abs(j*3)%10;PG([[x+j,y+4],[x+j+6,y+4],[x+j+3,y+len]],blue);L(x+j,y+4,x+j+3,y+len,CREAM)}
    R(x-33,y,66,5,'#abe3f8');R(x-33+fl(t*32)%59,y+2,6,2,'#ffffff');
  }else{
    for(const d of [-36,32]){
      R(x+d,y,4,ground-y,i===47?'#633f43':steel);R(x+d,y,1,ground-y,i===47?'#e2a46f':CREAM);
      if(i===47){R(x+d-1,ground-5,6,5,dark);L(x+d+1,y+17,x+d+(d<0?13:-11),y+5,'#865344',3)}
    }
    if(p.dead)return;
    const b=y+(p.tmr?fl(t*32)%2:0);
    for(let j=-33;j<33;j+=6){
      R(x+j,b,5,7,i===47?'#c58555':'#afa1b7');
      R(x+j,b+4,4,2,i===47?'#874235':j%4?blue:pink);
    }
    if(p.tmr)txo('!',x,b-17,GOLD,INK,1,.5);
  }
  R(x-33,y,66,2,p.tmr?red:i===33?blue:CREAM);
}

// Detalles a distinta profundidad de la superficie jugable.
function cityAmbience(camX,cy){
  if(!richArt())return;
  const y=GY+rd(camY*.48);
  if(z===9||z===35||z===17||z===34){
    const sx=W-fl(t*21%(W+90)),sy=y-94+rd(sin(t*2)*4);
    for(let j=0;j<3;j++){
      const x=sx+j*20,b=sy+j*5,q=rd(sin(t*6+j)*3);
      L(x-5,b+q,x,b+2,INK);L(x,b+2,x+5,b+q,INK);P(x,b+1,CREAM);
    }
  }
}

function wallGallery(w,hh,rng){
  // Paños alternados con murales. Todo queda por debajo del borde de colisión.
  const paints=['#fa578b','#55e1d3','#f7d84e','#b68ae6'];
  for(let x=0,k=rng.i(0,3);x<w;x+=60,k++){
    const c=paints[k%4],d=paints[(k+1)%4];
    R(x,4,2,hh,'#514865');R(x+2,5,1,hh,'#d3bfd0');
    for(let j=0;j<22;j++)R(x+rng.i(6,55),rng.i(9,37),2,rng.i(2,11),c);
    if(k%5===3){
      // Oso del mural.
      for(const u of [15,35]){EB(x+u,10,11,12,INK);EB(x+u+3,13,6,6,c)}
      EB(x+14,13,33,27,INK);EB(x+18,15,25,23,d);
      for(const u of [23,34])R(x+u,21,3,4,INK);
      EB(x+24,25,13,10,CREAM);R(x+28,26,5,3,INK);P(x+30,30,INK);
    }else if(k%5===4){
      R(x+6,11,48,26,INK);R(x+8,13,44,22,c);R(x+8,19,44,10,INK);
      txt('BERLIN',x+30,21,CREAM,1,.5);
      for(let j=0;j<7;j++)R(x+8+j*6,35,3,rng.i(1,7),d);
    }else if(k%3===0){
      for(let n=0;n<2;n++){
        const u=x+8+n*23;
        EB(u,17,21,21,INK);EB(u+3,20,15,15,CREAM);EB(u+8,23,9,10,c);EB(u+11,24,6,7,INK);
      }
    }else if(k%3===1){
      for(const s of [-1,1]){
        const u=x+30;
        PG([[u,22],[u+25*s,9],[u+17*s,23],[u+22*s,25],[u+4*s,34]],INK);
        for(let j=0;j<3;j++)L(u+4*s,23+j*4,u+(20-j*3)*s,15+j*5,j===1?d:c,3);
      }
      EB(x+26,17,9,19,GOLD);
    }else{
      PG([[x+10,10],[x+19,17],[x+39,17],[x+48,10],[x+48,36],[x+10,36]],INK);
      R(x+13,20,32,14,c);for(let j of [18,35])R(x+j,23,4,5,INK);
      R(x+27,28,3,2,INK);R(x+24,31,9,1,d);
    }
  }
}
function winterLodge(x,y){
  R(x,y-31,60,31,'#823f45');for(let j=2;j<30;j+=5)R(x,y-j,60,2,'#ad5850');
  R(x+44,y-54,7,23,INK);R(x+43,y-55,9,3,CREAM);
  PG([[x-4,y-31],[x+30,y-55],[x+64,y-31]],'#523555');
  L(x-4,y-31,x+30,y-55,'#effaff',4);L(x+30,y-55,x+64,y-31,'#effaff',4);
  for(let j=6;j<55;j+=17){R(x+j,y-23,13,18,INK);R(x+j+2,y-21,9,14,'#ffc46a');R(x+j+6,y-21,1,14,INK);R(x+j,y-14,13,1,INK)}
  R(x-2,y-4,64,5,CREAM);
}

// Pasarelas del Muro y diques. Medir las distancias en segundos de carrera.
RK.barra('mauerGate',()=>{
  RK.postes('#605365','#342945',22);
  R(0,0,38,13,INK);R(1,1,36,10,'#ac354e');
  for(let j=2;j<35;j+=8)L(j,2,j+3,5,CREAM,2);
  for(let j=11;j<=27;j+=8){L(j-3,7,j,10,GOLD);L(j,10,j+3,7,GOLD)}
});
RK.st20('paintPots',()=>{
  for(let i=0;i<3;i++){
    const x=i*6,y=i===1?0:3;
    R(x,y,7,13-y,INK);R(x+1,y+2,5,10-y,'#beb1c7');
    const c=['#f65789','#43e3be',GOLD][i];
    R(x,y+1,7,3,c);R(x+2,y+3,2,4,c);P(x+5,y+4,c);
  }
});
RK.st20('tulipCrate',()=>{
  for(let i=0;i<5;i++){
    const x=2+i*4,y=i%2?0:2;
    R(x,y,1,7,'#35744b');R(x-1,y,3,3,['#fa5676',GOLD,'#dd80f8'][i%3]);P(x,y,CREAM);
  }
  R(0,6,20,7,'#713b37');R(1,7,18,2,'#ec9752');R(1,10,18,2,'#cb734d');
  for(const x of [2,16])R(x,6,2,7,'#ffd287');
});
function excursionPlan(first,sp){
  const berlin=z===32;
  const patterns=berlin?
    [['paintPots','mauerGate'],['via32barrier','paintPots','via32box'],['upper','mauerGate'],['mauerGate','via32barrier'],['osoBerlin'],['via32box','mauerGate','paintPots']]:
    [['carretilla','guirnaldaTul'],['zuecos','tulipCrate','carretilla'],['upper','tulipCrate'],['guirnaldaTul','zuecos'],['tulipCrate'],['carretilla','guirnaldaTul','tulipCrate']];
  const idx=lastLayout=dealRoof(first?[]:roofDeck,first?[0,1,2]:[0,1,2,3,4,5],lastLayout);
  const seq=patterns[idx].slice();
  if(seq[0]===roofLast)seq[0]=pick((berlin?['osoBerlin','paintPots','via32box']:['zuecos','carretilla','tulipCrate']).filter(k=>k!==roofLast&&k!==seq[1]));
  roofLast=seq[seq.length-1];
  const lead=(first?CX+40:0)+ce(sp*(first?1.75:1.03))+8;
  const step=ce(max(76,sp*(1.10-.14*min(stage/9,1)))+rand()*8);
  return {seq,lead,step,len:lead+step*(seq.length-1)+ce(sp*.95)+17};
}
function excursionFill(seg,plan,sp){
  const {seq,lead,step}=plan,h=seg.h,berlin=z===32;
  for(let i=0;i<seq.length;i++){
    const x=seg.x0+lead+step*i,k=seq[i];
    if(k==='upper'){
      putProp(berlin?'caseta':'tanque',x-24,h,true);
      addHz(berlin?'paintPots':'zuecos',x+9,h);
      coinArc(x+10,h+38,3,10);
    }else if(HZ[k].b==='hg'){
      addHz(k,x,0,{base:h});
      for(let j=-1;j<=1;j++)addObj({t:'coin',x:x+j*10,h:h+3});
    }else{
      addHz(k,x,h);
      coinArc(x,h+36,3,11);
    }
    if(i===0&&seq.length>1&&k!=='upper'&&rand()<.57){
      const deco=putProp(pick(RS().deco),x+fl(step/2),h,false);
      deco.backdrop=true;
    }
  }
  roofPower(seg,h);
}
let nextCrossing=2;
function excursionGap(h,sp){
  const berlin=z===32, limit=berlin?65:34;
  if(roofN===1)nextCrossing=pick([1,2]);
  const cross=roofN===nextCrossing;
  if(cross)nextCrossing+=pick([2,3]);
  const jump=lastRise=dealRoof(riseDeck,berlin?[20,28,-32,-18,14]:[14,20,-16,-20,10],lastRise);
  let next=h+jump;
  if(next>limit)next=h-abs(jump);
  if(next<6)next=min(limit,h+abs(jump));
  if(cross){
    // Los dos saltos se calculan desde la altura real de la plataforma intermedia.
    const level=berlin?h+pick([12,18]):9;
    next=clamp(level+pick(berlin?[-19,-12,9]:[10,16,19]),6,limit);
    const width=ce(sp*(berlin?.54:.61)),a=fl(sp*(level>h?.385:.445)),b=fl(sp*(next>level?.385:.45));
    const x=genX+a;
    const p=addPlat({x0:x,x1:x+width,h:level,k:'feature',crumble:berlin,noDrop:true});
    p.ok=true;
    const lot={feature:z,crossing:true,rprop:1,x,w:width,e:level,pl:[p],items:[],lift:berlin?0:2};
    lots.push(lot);
    for(let u=9;u<width-4;u+=12)lot.items.push(addObj({t:'coin',x:x+u,h:level+9}));
    coinArc(genX+a/2,max(h,level)+33,3,min(12,a/3));
    coinArc(x+width+b/2,max(next,level)+33,3,min(12,b/3));
    terr.push({x0:genX,x1:x+width+b,pit:1,rgap:1,z});genX=x+width+b;
  }else{
    const air=(JUMP_V+sqrt(JUMP_V**2-2*GRAV*(next-h+4)))/GRAV;
    const gap=fl(sp*air*(.655+rand()*.095));
    terr.push({x0:genX,x1:genX+gap,pit:1,rgap:1,z});
    coinArc(genX+gap/2,h+45,3,min(12,gap/3));genX+=gap;
  }
  roofH=next;
}
function drawCrossing(l,camX,cy){
  const p=l.pl[0],x=rd(l.x-camX),w=l.w,y=GY+cy-p.h;
  if(x+w<0||x>W)return;
  if(l.feature===32){
    for(const a of [x+3,x+w-6]){
      R(a,y+5,4,H,'#42374d');R(a+1,y+5,1,H,'#a89ab5');
      for(let j=y+12;j<H;j+=24)R(a-1,j,6,2,'#b7afbb');
    }
    L(x+4,y+6,x+w-5,y+36,'#564461',2);L(x+w-5,y+6,x+4,y+36,'#564461',2);
    if(p.dead)return;
    const b=y+(p.tmr?fl(t*30)%2:0);
    R(x,b,w,6,INK);
    for(let i=0;i<w-1;i+=7)R(x+i,b,min(6,w-i),5,i%2?'#b06441':'#e49650');
    R(x,b,w,2,p.tmr?'#ff414e':GOLD);
    for(let i=3;i<w-5;i+=10)L(x+i,b+1,x+i+3,b+4,INK,2);
    txo('!',x+fl(w/2),b-16,p.tmr?'#ff566c':GOLD,INK,1,.5);
  }else{
    const sea=GY+cy+2;
    PG([[x,y],[x+w,y],[x+w-5,sea+3],[x+5,sea+3]],INK);
    R(x+2,y+2,w-4,4,'#bf4a39');R(x,y,w,2,CREAM);
    for(let i=6;i<w-5;i+=12){EB(x+i-3,y+3,7,7,INK);EB(x+i-1,y+5,3,3,'#8e91ad')}
    for(let i=0;i<6;i++)R(x+rd((w-8)*i/6+sin(t*4+i)*3),sea+i%3,7,1,'#b9f1ff');
  }
}

function berlinSky(x,y){
  // La torre, el viaducto y las señales comparten desplazamiento.
  const mast=x+228,rail=y+104;
  PG([[mast-5,rail],[mast-2,y+35],[mast+3,y+35],[mast+6,rail]],'#b4a3b0');
  R(mast-1,y+6,3,37,CREAM);
  for(let j=6;j<30;j+=6)R(mast-1,y+j,3,3,'#d14955');
  EB(mast-11,y+28,23,21,'#544968');EB(mast-10,y+28,20,19,'#c2b6cb');
  R(mast-10,y+36,22,4,'#484262');R(mast-8,y+37,16,1,'#ffce92');
  R(mast-5,y+30,4,3,CREAM);P(mast,y+5,fl(t*2)%2?'#ff5266':CREAM);
  for(let j=0;j<600;j+=75){
    R(x+j,rail+4,6,70,'#3d3349');
    L(x+j,rail+19,x+j+15,rail+4,'#3d3349',3);
    L(x+j+5,rail+19,x+j-10,rail+4,'#3d3349',3);
  }
  R(x,rail,600,6,'#382f48');R(x,rail,600,1,'#d2aab5');
  for(let j=0;j<600;j+=7)R(x+j,rail+2,3,1,'#886275');
  for(let j=0;j<600;j+=150){
    const u=x+j+10;
    R(u-1,rail-25,3,25,'#47374e');R(u-4,rail-36,9,15,INK);
    const go=fl(t/3+j/150)%2;
    EB(u-2,rail-34,5,5,go?'#71394c':'#ff6663');EB(u-2,rail-28,5,5,go?'#53f3ab':'#385258');
  }
}
function berlinTrain(y){
  const rail=y-8;
  const left=W+16-fl((clock*43+viewX()*.48)%(W+415));
  for(let i=0;i<3;i++){
    const x=left+i*68;
    if(x>W||x< -70)continue;
    R(x+3,rail-4,64,3,INK);R(x,rail-18,67,15,'#a03549');R(x,rail-18,67,11,'#eeb348');
    R(x+2,rail-20,63,2,'#614456');
    for(let j=4;j<65;j+=10){
      R(x+j,rail-16,7,6,'#392c47');R(x+j+1,rail-15,5,4,j%3?'#ffe0a3':'#787090');
    }
    for(const j of [11,41]){
      R(x+j,rail-17,10,13,'#8c3641');R(x+j+2,rail-15,6,5,'#402e4c');
      R(x+j+5,rail-16,1,12,'#f59355');EB(x+j,rail-5,5,5,INK);EB(x+j+9,rail-5,5,5,INK);
    }
    if(!i)R(x,rail-8,3,2,CREAM);
  }
}
function dutchMotion(left,top){
  for(const m of [60,310,560]){
    const x=left+m,y=top+48;
    if(x< -24||x>W+24)continue;
    for(let j=0;j<4;j++){
      const angle=clock*.88+m+j*PI/2,c=cos(angle),s=sin(angle);
      const at=(r,k)=>[rd(x+r*c-k*s),rd(y+r*s+k*c)];
      PG([at(5,0),at(20,0),at(20,4),at(6,2)],'#fff1cf');
      L(x,y,...at(21,0),'#604443',2);
      for(const r of [10,15,19])L(...at(r,1),...at(r,3),'#b28c67');
    }
    EB(x-2,y-2,6,6,INK);EB(x-1,y-1,4,4,GOLD);
  }
  if(!richArt())return;
  for(let j=0;j<13;j++){
    const x=left+25+j*57+rd(12*sin(clock*1.7+j)),y=top+74+rd(5*sin(clock*3+j));
    if(x< -5||x>W+5)continue;
    const a=fl(clock*8+j)%2?2:1;
    R(x-a,y-1,a*2+1,2,j%2?'#fffbc4':'#ffb6dd');R(x,y,1,2,INK);
  }
}
