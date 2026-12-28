'use strict';
/* ============ Río: la favela Santa Marta ============ */
{
const RIO = { esc: {} };
/* Río de Janeiro, favela Santa Marta: el cielo y la bahía (lejos), el pie del morro (entrada), la laje de los barriletes (mirador) y la terraza (cola). */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+3.3)*43758.5453;return q-fl(q)};
const K={tq:'#4fb8b0',am:'#f0b84a',co:'#e8785a',ro:'#e08aa0',li:'#a88ad0',ve:'#7ab86a',la:'#c07a58',ho:'#b8aca0',so:'#6a4a6a',cr:'#f2e6cc',ag:'#4a86c0'},COL=[K.tq,K.am,K.co,K.ro,K.li,K.ve,K.cr];
const sh=(c,k=.2)=>mix(c,K.so,k),vel=(c,k=.14)=>mix(c,'#d8c8c0',k);

/* ---------- lejos: dos lienzos por capa (mañana y atardecer) que se mezclan con av ---------- */
const DIA={cielo:['#4aa6dc','#7fd0f0','#a4def0','#d8eee6','#fdeecb'],nube:'#ffffff',nubeS:'#cfe2ee',agua:['#a8dce4','#5cb6d2','#3f9cc2'],br:'#e4f6f4',sierra:'#93bccb',sierra2:'#7fb0b8',roca:'#97a0a8',rocaL:'#c0c4bc',rocaS:'#758698',mata:'#74a886',mataS:'#5c9080',mataL:'#94c090',luz:'#7a98a8',velo:'#a9d3de',arena:'#f4e2b8',ed:['#f6f0e4','#e4dcd4','#d8e4e4']};
const TAR={cielo:['#4c4a9a','#8558a8','#cf6698','#f5866c','#ffb45c','#ffe3a0'],nube:'#ffb48c',nubeS:'#c8648e',agua:['#ffcf8c','#e08a80','#8a5a90'],br:'#fff0b8',sierra:'#b8688c',sierra2:'#985a86',roca:'#7a4e7c',rocaL:'#f09a74',rocaS:'#583c6e',mata:'#64486f',mataS:'#4c3862',mataL:'#c87a70',luz:'#ffe08a',velo:'#a05a88',arena:'#f0b088',ed:['#e8a890','#c08094','#a87098']};
const PF=700,UP=78; // capa del fondo: período y lo que sube por encima del horizonte
const fondoB=(q,tar)=>draw(PF,UP+110,()=>{g.translate(0,UP);
  if(tar){for(const [r,c] of [[34,'#ffd88a30'],[24,'#ffe09a50'],[17,'#ffeab070']])EB(262-r,-9-r,2*r,2*r,c);EB(250,-21,24,24,'#fff4c8')}
  for(let x=0;x<PF;x++){const a=x/PF*2*PI,h=5+3*sin(a*5+1)+2.5*sin(a*13)+sin(a*31),k=3+2*sin(a*7+2)+1.5*sin(a*19);R(x,-h,1,h,q.sierra);R(x,-k,1,k,q.sierra2)}
  GRAD(0,0,PF,60,q.agua,9);R(0,60,PF,50,q.agua[2]);R(0,0,PF,1,q.br);
  for(let i=0;i<150;i++){const y=fl(hs(i,1)**1.6*46)+2;R(hs(i,2)*PF,y,3+y/5,1,mix(q.agua[1],q.br,.25+hs(i,3)*.35))}
  if(tar)for(let y=1;y<30;y++){const n=11-y*.2+3*sin(y*2.1);R(262-n,y,n*2,1,y%3?'#ffe6a0':'#ffc890')}
  // puente Río-Niterói
  R(470,-5,170,1,q.luz);for(let x=472;x<640;x+=6)R(x,-4,1,4,q.sierra2);R(536,-7,38,2,q.luz);
  // Corcovado con el Cristo
  const cc=[[4,4],[18,-9],[34,-15],[48,-24],[60,-29],[72,-39],[82,-46],[88,-50],[95,-50],[99,-44],[102,-32],[108,-23],[122,-20],[140,-16],[158,-19],[176,-12],[196,-7],[222,4]];PG(cc,q.mata);PG([[88,-50],[95,-50],[99,-44],[102,-32],[108,-23],[122,-20],[112,-12],[103,-15],[97,-28],[91,-40]],q.roca);for(const [x,y,l] of [[94,-46,8],[97,-39,12],[101,-28,10],[106,-21,6]]){R(x,y,1,l,q.rocaS);R(x-2,y+3,1,l-4,q.rocaL)}
  for(let i=0;i<90;i++){const x=8+hs(i,5)*205,y=-hs(i,6)*48;let k=0;for(;k<cc.length-2&&cc[k+1][0]<x;)k++;const top=cc[k][1]+(cc[k+1][1]-cc[k][1])*(x-cc[k][0])/(cc[k+1][0]-cc[k][0]);if(y>top+2&&(x<88||x>112)){EB(x,y,5,3,i%3?q.mataS:q.mataL)}}
  const cr=tar?'#fff0cc':'#fbfaf2',crS=tar?'#c88a98':'#b4c4cc';R(90,-54,6,4,crS);PG([[91,-64],[95,-64],[96,-54],[90,-54]],cr);R(94,-60,2,6,crS);R(83,-63,20,2,cr);R(86,-61,14,1,cr);R(84,-61,2,1,crS);R(88,-60,3,1,crS);R(95,-60,3,1,crS);R(100,-61,2,1,crS);R(92,-67,3,3,cr);
  // Morro da Urca y Pan de Azúcar, con sus estaciones y los cables
  const ur=[[346,4],[354,-10],[364,-20],[376,-26],[392,-28],[406,-25],[418,-16],[430,-9],[446,-4],[458,4]];PG(ur,q.mata);for(let i=0;i<46;i++){const x=358+hs(i,8)*76,y=-hs(i,9)*22;if(y>-26+abs(x-388)*.5)EB(x,y,5,3,i%(tar?9:3)?q.mataS:q.mataL)}
  PG([[292,5],[297,-8],[301,-25],[307,-41],[315,-53],[324,-60],[333,-62],[342,-58],[349,-47],[355,-32],[359,-16],[365,5]],q.roca);PG([[292,5],[297,-8],[301,-25],[307,-41],[315,-53],[324,-60],[330,-62],[318,-47],[311,-28],[308,5]],q.rocaL);PG([[338,-60],[342,-58],[349,-47],[355,-32],[359,-16],[365,5],[347,5],[345,-22]],q.rocaS);
  for(let i=0;i<13;i++){const x=313+i*3.4,y=-48+hs(i,11)*20;L(x,y,x-2+i*.3,y+9+hs(i,12)*14,i%2?q.rocaS:q.rocaL)}EB(290,-5,26,11,q.mata);EB(306,-9,32,15,q.mataS);EB(332,-7,40,14,q.mata);EB(322,-63,16,4,q.mata);R(331,-65,7,3,cr);R(386,-31,11,4,cr);R(386,-28,11,1,crS);R(446,-7,6,4,cr);
  L(336,-64,389,-30,q.rocaS);L(395,-30,449,-6,q.rocaS);
  // ensenada de Botafogo: veleros, playa y edificios
  for(let i=0;i<13;i++){const x=20+i*53+hs(i,14)*24,y=9+hs(i,15)*14;PG([[x,y-6],[x+4,y],[x,y]],cr);PG([[x-1,y-4],[x-1,y],[x-3,y]],crS);R(x-3,y,7,1,q.rocaS)}
  for(let x=0;x<PF;x++){const y=26+4*sin(x/PF*4*PI+.6);R(x,y,1,1,q.br);R(x,y+1,1,4,q.arena);R(x,y+5,1,90,q.mata)}
  for(let j=0;j<2;j++)for(let i=0;i<70;i++){const x=i*10+j*5,n=6+hs(i,j+20)*5,h=5+hs(i,j+22)*(j?16:9),y=37+j*12+4*sin(x/PF*4*PI+.6),c=q.ed[(i*7+j)%3];if(hs(i,j+24)<.2){EB(x-2,y-6,12,8,q.mataS);continue}R(x,y-h,n,h+12,c);R(x+n-2,y-h,2,h+12,mix(c,q.velo,.4));for(let k=2;k<h+4;k+=3)for(let m=1;m<n-3;m+=2)P(x+m,y-h+k,tar&&hs(i*9+m,k)>.45?q.luz:mix(c,q.rocaS,.5))}
});
const nubes=(q,tar,h)=>draw(560,h,()=>{for(let i=0;i<9+h/24;i++){const y=8+hs(i,31)**1.0*(h-26),x0=(i*149+hs(i,32)*60)%560,w=(tar?46:30)+hs(i,33)*40;for(const d of [-560,0,560]){const x=x0+d;if(tar){for(let j=0;j<4;j++)R(x+j*7+hs(i,j)*9,y+j*2,w-j*12,2,j>1?q.nubeS:q.nube);continue}for(let j=0;j<5;j++){const r=9+hs(i,j+34)*9;EB(x+j*w/5,y-r*.55,r*1.7,r,q.nube)}R(x+3,y+3,w*1.05,3,q.nubeS);for(let j=0;j<5;j++)EB(x+4+j*w/5,y+1,12,5,j%2?q.nubeS:q.nube)}}
  if(h>150){for(let i=0;i<6;i++){const x=24+i*88+rd(hs(i,51)*30),y=rd(18+hs(i,52)*(h-90)),a=mix(COL[(i*3+2)%7],q.cielo[1],.18),b=mix(COL[(i*3+5)%7],q.cielo[1],.18);PG([[x,y],[x+6,y+6],[x,y+14],[x-6,y+6]],a);PG([[x,y],[x,y+14],[x-6,y+6]],b);TL([[x,y+14],[x+2,y+18],[x-2,y+23],[x+1,y+28],[x-1,y+32]],q.nube,1);R(x-3,y+21,2,2,a);R(x+1,y+26,2,2,b)}for(let i=0;i<7;i++){const x=rd(60+i*70+hs(i,53)*40),y=rd(30+hs(i,54)*(h-70));TL([[x-5,y-2],[x-2,y],[x,y+1],[x+2,y],[x+5,y-2]],q.luz,1)}}}); // en vertical, el cielo alto lleva pipas lejanas y fragatas
// ladera de casitas: filas de arriba abajo; cada casa tapa el pie de la de atrás
const ladera=(q,tar,Q,cw,rh,h,cr,k,sd)=>draw(Q,h,()=>{const n=Q/cw,top=x=>{const a=x/Q*2*PI;return cr*(.5+.28*sin(a+sd)+.16*sin(a*3+sd*2)+.06*sin(a*8))+6};
  for(let x=0;x<Q;x++){R(x,top(x)-2,1,h,mix(q.mata,q.velo,k*.5));if(hs(fl(x/5),sd)>.35)EB(x-3,top(x)-5+hs(x,2)*3,7,6,mix(x%3?q.mataS:q.mata,q.velo,k*.6))}
  for(let j=0;j*rh<h+rh;j++)for(let i=-1;i<=n;i++){const m=(i+n)%n,x=rd(i*cw+(j%2)*cw/2+(hs(m,j+sd)-.5)*cw*.3),y=j*rh+rd(hs(m,j+sd+9)*3),r=hs(m*3+1,j*7+sd);if(y-rh<top((x+Q)%Q))continue;
    if(r<.1){EB(x-1,y-rh,cw,rh+3,mix(q.mataS,q.velo,k*.6));EB(x+1,y-rh,cw/2,rh/2,mix(q.mataL,q.velo,k*.5));continue}
    let c=r>.72?K.la:COL[fl(hs(m,j*3+sd)*7)];if(tar)c=mix(c,'#6a3a78',.38);c=mix(c,q.velo,k);const w=cw-1+(r>.5),a=rh+2+rd(hs(m*5,j+3)*rh*.5),o=mix(c,tar?'#4a2c66':'#6a5a80',.32),v=tar?(hs(m,j*5+1)>.42?q.luz:o):mix(o,'#5a6a88',.35);
    R(x,y-a,w,a+rh,c);R(x+w-max(1,cw/7),y-a,max(1,cw/7),a+rh,o);R(x-(cw>9),y-a,w+(cw>9)*2,1,mix(tar?'#f4b090':'#f4ecdc',q.velo,k*.8));
    if(cw<10){P(x+1,y-a+3,v);P(x+2,y-a+3,v);P(x+w-3,y-a+3,v)}else{R(x+2,y-a+4,3,4,v);R(x+w-6,y-a+4,3,4,v);R(x+2,y-a+8,3,1,o);if(r>.3&&r<.46){R(x+3,y-a-4,5,4,mix(K.ag,q.velo,k+tar*.2));R(x+3,y-a-4,5,1,mix('#a0c8e8',q.velo,k))}else if(r>.6&&r<.7){R(x+8,y-a-7,1,7,o);R(x+6,y-a-6,5,1,o)}}}
});
let va=0,uu=-1e9,tt=0;
RIO.lejos=(F,u,av)=>{
  const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t; // que nunca salte de golpe
  const alto=H>W?1:0,b=alto*30,k=clamp((va-.3)/.6,0,1),hz=rd(F-84-b+va*14),id=W+'x'+H,hc=GY-60-b;
  const capa=(n,f)=>[DIA,TAR].map((q,i)=>memo('l'+n+i+id,()=>f(q,i))),pone=([a,c],Q,off,y,cruza)=>{let x0=-((rd(off)%Q+Q)%Q);for(const [cv,al] of [[a,cruza?1-k:1],[c,k]]){if(!al||(cv===a&&k===1))continue;g.globalAlpha=al;for(let x=x0;x<W;x+=Q)g.drawImage(cv,x,rd(y))}g.globalAlpha=1};
  pone(capa('cielo',q=>draw(W,H,()=>{GRAD(0,0,W,GY-60-b,q.cielo,q.cielo.length*4);R(0,GY-60-b,W,H,q.cielo[q.cielo.length-1])})),W,0,0);
  pone(capa('nubes',(q,i)=>nubes(q,i,hc)),560,u*.03+t*1.2,0,1);
  const x0=rd(va*(330-W*.64));pone(capa('bahia',fondoB),PF,x0,hz-UP);
  {const q=abs((t*.05)%2-1),a=q<.5?[336,-64,389,-30,q*2]:[395,-30,449,-6,q*2-1],x=rd(a[0]+(a[2]-a[0])*a[4])-x0,y=rd(a[1]+(a[3]-a[1])*a[4])+hz;R(x-2,y+2,5,3,k>.5?'#ffe8b0':'#e8584a');R(x-1,y+3,3,1,'#4a5a78');P(x,y+1,'#5a5068')} // el teleférico
  pone(capa('lejos',(q,i)=>ladera(q,i,480,8,6,190,30,.42,1)),480,u*.12,F-100-b+va*62);
  pone(capa('cerca',(q,i)=>ladera(q,i,560,14,10,170,34,.24,4)),560,u*.27,F-74-b*.7+va*58);
};

/* ---------- piezas del barrio (y = pie de cada cosa) ---------- */
const ladr=(x,y,w,h,c=K.la)=>{R(x,y,w,h,c);for(let j=0;j<h;j+=5){R(x,y+j,w,1,mix(c,'#e8d0b8',.42));for(let i=(j/5%2)*5;i<w;i+=10){R(x+i,y+j,1,min(5,h-j),mix(c,'#e8d0b8',.42));if(i+9<w){const q=hs(x+i,y+j);if(q>.7)R(x+i+1,y+j+1,9,min(4,h-j-1),sh(c,.16));if(h-j>3)R(x+i+2,y+j+3,7,1,sh(c,.2))}}}};
const losa=(x,y,w)=>{R(x,y,w,4,K.ho);R(x,y,w,1,'#ded4c4');R(x,y+3,w,1,sh(K.ho,.4))};
const casa=(x,y,w,h,c,o={})=>{const T=y-h;if(o.rayos){const cs=o.rayos;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const a=Math.atan2(T+j-cs[1],x+i-cs[0]),q=fl((a+PI)/(2*PI)*22);P(x+i,T+j,vel(COL[(q*3)%7],.18))}}else if(o.la)ladr(x,T,w,h);else{R(x,T,w,h,c);for(let i=0;i<w*h/90;i++)R(x+3+hs(x+i,1)*(w-10),T+4+hs(x+i,2)*(h-8),3+hs(i,3)*5,1,i%2?lt(c,.16):sh(c,.12))}
  R(x,T,1,h,'#fff4d840');R(x+w-3,T,3,h,K.so+'48');R(x,y-4,w,4,K.so+'38');losa(x-2,T-4,w+4);R(x,T,w,3,K.so+'40');for(let i=0;i<3;i++)R(x+4+hs(x,i)*(w-8),T+3,1,3+hs(i,x)*7,K.so+'30')};
const vent=(x,y,w,h,o={})=>{const m=o.m||K.cr;R(x-1,y-1,w+2,h+2,m);R(x,y,w,h,o.luz?'#ffd88a':'#587a90');if(!o.luz)PG([[x+1,y+h],[x+w*.6,y],[x+w*.9,y],[x+w*.35,y+h]],'#7fa4b4');if(o.co){R(x,y,w*.3,h,o.co);R(x+w-w*.3,y,w*.3,h,o.co)}R(x+w/2,y,1,h,m);if(o.re)for(let i=2;i<w;i+=3)R(x+i,y,1,h,'#e8dcc8');R(x-2,y+h+1,w+4,2,sh(m,.25));if(o.pl)for(let i=0;i<3;i++){const a=x+i*w/3;R(a,y+h-3,4,4,['#c86a4a','#c8c8c8','#d8a040'][i]);EB(a-1,y+h-7,6,5,sh(K.ve,.15));P(a+1,y+h-6,'#f08aa0')}};
const puer=(x,y,c,o={})=>{R(x-1,y-30,15,30,sh(c,.45));R(x,y-29,13,29,c);R(x+2,y-26,4,9,sh(c,.2));R(x+7,y-26,4,9,sh(c,.2));R(x+2,y-14,9,11,sh(c,.2));P(x+10,y-15,'#ffe0a0');if(o.n){R(x+3,y-35,7,4,K.cr)}R(x-1,y-1,15,1,K.ho)};
const tanque=(x,y)=>{R(x+2,y-2,12,2,sh(K.ho,.3));R(x,y-12,16,10,K.ag);R(x,y-12,3,10,'#6aa4d4');R(x+13,y-12,3,10,'#3a6a9c');R(x,y-8,16,1,'#3a6a9c');R(x-1,y-14,18,2,'#6aa4d4');R(x+4,y-16,8,2,'#5a94c8');R(x+16,y-5,3,1,K.ho);R(x+18,y-5,1,5,K.ho)};
const antena=(x,y,h=16)=>{R(x,y-h,1,h,'#7a6a78');for(let i=0;i<4;i++)R(x-5+i,y-h+1+i*2,11-i*2,1,'#8a7a88')},parab=(x,y)=>{R(x+3,y-5,1,5,'#7a6a78');EB(x-1,y-12,9,9,'#c8c0c0');EB(x+1,y-11,7,7,'#a8a0a8');L(x+3,y-8,x+8,y-11,'#7a6a78')};
const mata=(x,y,w,h,c=K.ve)=>{const o=sh(c,.3);for(let i=0;i<w/6;i++)EB(x+i*6-2,y-h*(.55+hs(i,x)*.45),11,h,o);for(let i=0;i<w/6;i++)EB(x+i*6,y-h*(.5+hs(i,x)*.4),6,h*.5,sh(c,.1));R(x,y-2,w,2,o);for(let i=0;i<w/9;i++)P(x+hs(i,7)*w,y-h*.5-hs(i,8)*3,lt(c,.4))};
const lata=(x,y,c,f)=>{R(x,y-6,7,6,c);R(x,y-6,7,1,lt(c,.4));R(x+5,y-6,2,6,sh(c,.3));R(x+1,y-4,4,1,lt(c,.25));for(const [a,b] of [[-3,-12],[0,-15],[4,-14],[8,-11]])L(x+3,y-7,x+a+1,y+b,sh(K.ve,.15),2);if(f){EB(x-3,y-15,4,4,f);EB(x+5,y-17,4,4,f);EB(x+1,y-19,4,4,lt(f,.2))}};
// banana: tronco y hojas anchas
const banana=(x,y,h)=>{TL([[x,y],[x+1,y-h*.5],[x,y-h]],'#8a9a5a',3);for(const [a,b,c] of [[-13,2,0],[-11,-8,1],[-3,-14,0],[8,-12,1],[14,-3,0],[12,5,1]]){PG([[x,y-h],[x+a*.5-1,y-h+b*.8-4],[x+a,y-h+b+3],[x+a*.5+1,y-h+b*.6+3]],c?'#8ac070':'#5f9a62')}R(x-3,y-h+1,3,5,'#e8c04a')};
// gente de fondo, sin contorno. x = centro, y = pies; ch = chico; es = de espaldas; d = hacia dónde mira; br = [mano izquierda, mano derecha]
const gente=(x,y,o)=>{const d=o.d||1,n=o.ch?1:0,al=n?16:21,s=o.sk||SKINS[2],T=y-al,top=o.top||K.am,bot=o.bot||'#4a5a8a',pe=o.pelo||'#3a2630',F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,T+b,w,h,c),py=al-(n?5:7);
  if(o.sit){F(-1,py-1,7,3,bot);F(4,py+1,2,al-py-1,s);F(4,al-1,3,1,'#f2e6cc')}else{F(-2,py,2,al-py,n?s:bot);F(1,py,2,al-py,n?s:bot);if(n){F(-2,py,2,2,bot);F(1,py,2,2,bot)}F(-2,al-1,3,1,'#5a4a68');F(1,al-1,3,1,'#5a4a68')}
  const hh=n?6:7,bh=py-hh+1;if(o.falda)PG([[x-3,T+py-3],[x+4,T+py-3],[x+6,T+py+4],[x-5,T+py+4]],o.falda);F(-3,hh-1,7,bh,top);F(-3,hh-1,1,bh,sh(top,.3));F(3,hh-1,1,bh,lt(top,.25));if(o.num)txt(o.num,x,T+hh+1,CREAM,1,.5);
  EB(x-3,T,7,hh+1,s);if(o.es){EB(x-3,T,7,hh,pe)}else{F(-3,0,7,2,pe);F(-3,1,2,4,pe);P(x+d,T+3,INK);P(x+d*3,T+3,INK)}if(o.largo)F(-4,1,3,n?8:10,pe);if(o.rodete)EB(x-d*2-2,T-3,5,5,pe);
  if(o.gorra){F(-3,-1,7,3,o.gorra);if(!o.es)F(3,1,3,1,sh(o.gorra,.3))}if(o.casco){EB(x-4,T-2,9,8,o.casco);F(0,2,4,2,'#3a4a68');F(-3,0,3,1,lt(o.casco,.5))}
  for(const [i,m] of (o.br||[[-4,al*.6],[4,al*.6]]).entries()){const a=x+(i?3:-3),b=T+hh;L(a,b,x+m[0],T+m[1],sh(top,i?.05:.25),2);R(x+m[0],T+m[1],2,2,s)}};
// ropa tendida, horneada en tres momentos de la brisa
const ropa=(k,w,n)=>memo('ropa'+k+w+n,()=>draw(w,20,()=>{for(let x=0;x<w;x++)P(x,1+rd(3*sin(x/w*PI)),'#f2e6cc');for(let i=0;i*11+10<w;i++){const x=i*11+4,y=2+rd(3*sin(x/w*PI)),c=vel(COL[(i*4+w)%7],.1),s=rd(sin(n*2.1+i*1.3)*1.4);if(i%3===1){R(x,y,3,10,c);R(x+4,y,3,10,c);R(x,y,7,4,c);R(x+4+s,y+9,3,2,sh(c,.2));R(x+s,y+9,3,2,sh(c,.2))}else if(i%3===2){for(let j=0;j<12;j++)R(x+rd(s*j/12),y+j,9,1,j%4<2?c:K.cr)}else{R(x-1,y,9,3,c);R(x+1,y+2,5,5,c);R(x+1+s,y+7,5,3,sh(c,.12))}P(x+1,y-1,'#8a5a40');P(x+6,y-1,'#8a5a40')}}));
const alambre=(x0,y0,x1,y1,s)=>{const n=12,a=[];for(let i=0;i<=n;i++){const u=i/n;a.push([x0+(x1-x0)*u,y0+(y1-y0)*u+s*4*u*(1-u)])}for(let i=0;i<n;i++)L(...a[i],...a[i+1],'#5a4660')};
// perro caramelo
const PER='#d89a58',PEO='#a8683c';
const perroDuerme=n=>memo('pd'+n,()=>draw(26,13,()=>{EB(3,4-n,18,9+n,PER);EB(5,4-n,12,4,lt(PER,.2));EB(0,6,10,7,PER);R(0,9,3,2,lt(PER,.4));P(0,9,INK);R(3,10,2,1,INK);R(6,5,3,5,PEO);TL([[20,11],[23,9],[22,6]],PER,2);R(8,12,12,1,PEO)}));
// escalinata vista de frente: cada peldaño con su color, como los pintan los vecinos
const escalera=(x0,l,n,h)=>{const a=l/n;ladr(x0,3,l,h,'#a87868');for(let i=0;i<n;i++){const x=x0+i*a,c=vel(COL[(i*3)%7],.2);R(x,0,a,3,CREAM);R(x,2,a,1,'#d8c0a0');R(x,3,a,9,c);R(x,3,1,9,sh(c,.35));for(let j=0;j<3;j++)P(x+2+j*2,6+(j%2)*2,CREAM);R(x,12,a,3,K.ho);R(x,15,a,2,sh(K.ho,.5))}};
const rueda=(r,q,f)=>S(r*2,r*2,()=>{for(let j=0;j<r*2;j++)for(let i=0;i<r*2;i++){const x=i+.5-r,y=j+.5-r,m=hypot(x,y);if(m>r)continue;const a=((Math.atan2(y,x)+q*PI/4)%PI+PI)%PI;let c=f(m,a);P(i,j,x+y>r*.75?dk(c,.18):c)}P(r-3,2,'#ffffff');P(r-4,3,'#ffffff')}); // gira de verdad: cuatro cuadros de 45 grados, dibujo que se repite cada media vuelta

/* ---------- entrada: calle de los mototaxis, panadería, arco y plano inclinado ---------- */
const VIA=x=>-60-(x-250),Y2=-48;
const moto=(x,y,c)=>{for(const a of [0,17]){EB(x+a,y-9,9,9,'#4a4054');EB(x+a+2,y-7,5,5,'#b0a8b0');P(x+a+4,y-5,'#4a4054')}L(x+4,y-5,x+10,y-10,'#6a6070',2);R(x+9,y-9,8,5,'#7a7080');R(x+10,y-7,6,1,'#b0a8b0');PG([[x+10,y-14],[x+18,y-14],[x+20,y-10],[x+11,y-9]],c);R(x+11,y-14,6,1,lt(c,.4));R(x+1,y-14,10,2,'#4a3a50');R(x-1,y-11,8,2,c);L(x+19,y-14,x+21,y-6,'#8a8090',2);L(x+18,y-17,x+20,y-14,'#6a6070');R(x+16,y-18,3,1,'#4a4054');R(x+20,y-14,3,3,'#ffe9a8');R(x+3,y-5,8,1,'#c8c0c0')};
const pan=(x,y,k)=>{const c=['#d89a50','#c88040','#e8b468'][k%3];if(k%3===1){for(let i=0;i<4;i++)EB(x+i*2,y-3-(i%2),3,4,c)}else{EB(x,y-4,k%3?7:9,4,c);R(x+2,y-4,1,2,'#f4d8a0');R(x+4,y-4,1,2,'#f4d8a0')}};
RIO.esc.entrada={w:360,perfil:[[140,48,84,4]],
fondo(w){
  // panadería: abajo la vitrina, arriba la casa
  casa(-24,-40,112,38,vel(K.tq));casa(-24,0,112,40,vel(K.am,.2));
  vent(-14,-70,18,15,{co:'#e8a0a0',pl:1});vent(20,-70,18,15,{re:1,m:'#f2e6cc'});vent(58,-70,18,15,{co:'#e8d08a',pl:1});R(-24,-46,112,2,'#7a5a70');for(let x=-22;x<88;x+=4)R(x,-54,1,9,'#7a5a70');R(-24,-55,112,1,'#a8889a');
  R(2,-39,62,12,'#a8443e');R(2,-39,62,1,'#e8907a');txt('PADARIA',33,-38,'#ffe9b0',2,.5);
  for(let i=0;i<7;i++){const x=1+i*8;PG([[x+2,-27],[x+10,-27],[x+8,-18],[x,-18]],i%2?K.cr:'#d8685a');EB(x,-20,8,5,i%2?K.cr:'#d8685a')}
  R(1,-16,58,16,'#c8a078');R(2,-15,56,9,'#ffe6b0');for(let j=0;j<2;j++){R(2,-11+j*5,56,1,'#a87850');for(let i=0;i<5;i++)pan(5+i*11,-11+j*5,i+j)}R(1,-5,58,5,'#b06a4a');R(1,-5,58,1,'#e0a878');for(let x=5;x<56;x+=8)R(x,-3,4,2,'#d08a60');
  R(62,-32,20,32,'#7a4a50');R(64,-30,16,30,'#ffdf9a');R(64,-13,16,13,'#d8a068');for(let i=0;i<5;i++)R(65+i*3,-30,1,17-i%2*4,COL[i]);R(66,-9,12,1,'#a87850');
  R(12,-52,42,10,K.cr);txt('PÃO QUENTE',33,-48,'#a8443e',1,.5);
  tanque(-18,-82);tanque(2,-82);parab(28,-82);antena(80,-82,18);R(38,-100,2,18,'#8a7a70');R(76,-100,2,18,'#8a7a70');
  R(64,-11,16,1,'#a87850');R(64,-10,16,10,'#d8a068');
  // casas de la Praça Cantão: rayos de color que pasan de una pared a la otra
  const C=[176,-46];casa(92,0,40,82,0,{rayos:C});casa(170,-20,46,118,0,{rayos:C});casa(130,0,42,104,0,{rayos:C});casa(210,Y2,34,52,0,{rayos:C});
  vent(99,-72,12,14,{m:K.cr,co:'#f2e6cc'});vent(115,-72,11,14,{m:K.cr});vent(142,-95,16,11,{m:K.cr});vent(178,-131,12,10,{m:'#6a86b0'});vent(196,-131,12,10,{m:'#6a86b0'});vent(213,-90,9,12,{m:K.cr});vent(234,-90,8,12,{m:K.cr});
  tanque(140,-108);antena(164,-108,14);tanque(186,-142);parab(206,-142);R(92,-86,1,1,K.ho);mata(97,-86,18,7);
  // parada de mototaxis, con una gallina que espera su turno
  R(93,-48,40,11,'#4a6a94');R(93,-48,40,1,'#8ab0d0');txt('MOTOTÁXI',113,-44,'#ffe9b0',1,.5);R(95,-37,2,37,'#8a7a80');
  moto(86,0,'#c8584a');moto(112,0,'#4a86a8');
  // el morro y las casas de abajo de la vía
  mata(246,Y2,44,13);banana(256,Y2,20);casa(286,Y2,34,34,vel(K.ro));casa(350,Y2,34,92,vel(K.li));casa(318,Y2,34,64,0,{la:1});
  vent(292,-74,10,12,{m:K.cr,co:'#f0d890'});puer(304,Y2,'#4a9088');vent(324,-104,20,14,{m:K.cr,pl:1});vent(324,-72,10,12,{re:1});R(318,-82,34,3,K.ho);vent(357,-132,18,14,{co:'#e8a080'});vent(357,-102,18,14,{m:K.cr,pl:1});R(350,-112,34,3,K.ho);R(350,-82,34,3,K.ho);puer(360,Y2,'#c8804a');lata(291,-86,'#c86a4a','#e87a90');lata(308,-86,'#8a9ab0');lata(340,-116,'#d8a040','#f0b84a');
  // plano inclinado
  for(const x of [268,284,302,320,338]){const y=VIA(x)+3,b=x<286?Y2:x<318?-86:x<350?-116:-144;R(x-2,y,4,b-y,sh(K.ho,.12));R(x-2,y,1,b-y,'#d8ccbc')}
  L(246,VIA(246)+2,352,VIA(352)+2,sh(K.ho,.35),3);L(246,VIA(246),352,VIA(352),'#e8dcc8');for(let x=250;x<352;x+=5)R(x-1,VIA(x)+2,4,1,'#6a5a70');
  R(338,-166,46,4,K.ho);R(338,-166,46,1,'#e8dcc8');R(341,-162,3,20,sh(K.ho,.2));R(376,-162,4,20,sh(K.ho,.2));R(350,-182,2,16,'#5a8a60');R(372,-182,2,16,'#5a8a60');PG([[344,-181],[361,-189],[380,-181]],'#5a9a68');R(345,-182,34,2,'#3f7050');
  // baranda y cartel de la estación de abajo
  R(236,-86,44,10,'#4a8a5c');R(236,-86,44,1,'#9ad0a0');txt('BONDINHO',258,-83,'#fff0c8',1,.5);R(238,-76,2,28,'#4a7a58');R(276,-76,2,28,'#4a7a58');
  // arco pintado
  const pata=(x,y,h)=>{for(let j=0;j<h;j+=7)R(x,y-h+j,8,min(7,h-j),vel(COL[(j/7*3)%7],.05));R(x,y-h,1,h,'#fff4d870');R(x+6,y-h,2,h,K.so+'60');R(x-2,y-4,12,4,K.ho)};pata(134,0,104);pata(224,Y2,56);
  for(let i=0;i<11;i++){const x=134+i*9,q=rd(12*sin((i+.5)/11*PI))+3;R(x,-122-q,9,q+1,vel(COL[(i*2)%7],.05));PG([[x-1,-122-q],[x+4.5,-127-q],[x+10,-122-q]],sh(COL[(i*2+3)%7],.1));R(x+3,-120-q+1,3,3,'#5a4a78')}
  R(129,-123,108,19,'#3f5f98');R(129,-123,108,2,'#ffd878');R(129,-106,108,2,'#ffd878');txt('SANTA MARTA',183,-119,'#fff4d8',2,.5);
  alambre(84,-98,130,-116,8);alambre(80,-90,142,-106,10);alambre(236,-112,344,-164,10);alambre(-24,-96,80,-94,8);
},
piso(w,h){
  R(0,0,w,h,'#7a6a80');R(0,0,w,3,CREAM);R(0,2,w,1,'#d8c0a0');
  // vereda de piedra portuguesa con ondas, cordón y calle
  R(0,3,140,14,'#d8ccc0');for(let x=0;x<140;x++){const q=rd(3*sin(x/7));R(x,7+q,1,4,'#7a6a7c');if(x%4===0)P(x,5+(x%3)*4,'#c0b4ac')}R(0,17,140,3,'#b0a4a4');R(0,20,140,2,'#5c4c68');
  for(let i=0;i<120;i++)R(hs(i,40)*138,24+hs(i,41)*(h-26),2+hs(i,42)*4,1,i%2?'#847488':'#70607a');for(let x=6;x<130;x+=30)R(x,36,17,3,'#e0b45a');EB(70,46,22,6,'#5c4c68');EB(71,46,20,5,'#8a7c90');for(let i=0;i<5;i++)R(74+i*3,48,2,1,'#5c4c68');EB(14,54,34,7,'#6a86a8');EB(20,55,18,3,'#a0c4d4');for(let x=20;x<130;x+=22)R(x,66,14,h,'#ffffff18');
  escalera(140,84,12,h);
  // muro de contención con un mural de barriletes
  ladr(224,3,w-224,h,'#a87868');R(224,3,w-224,5,K.ho);R(224,8,w-224,2,sh(K.ho,.5));R(230,13,124,24,vel('#6aa8c0',.2));R(230,31,124,6,vel(K.ve,.15));for(let i=0;i<9;i++){const x=233+i*14;R(x,26-i%3*2,10,11+i%3*2,vel(COL[i%7],.15));R(x+2,29,2,3,K.so);R(x+6,29,2,3,K.so)}for(let i=0;i<4;i++){const x=246+i*30,y=17+i%2*3;PG([[x,y-4],[x+4,y],[x,y+4],[x-4,y]],COL[(i*2+1)%7]);TL([[x,y+4],[x+3,y+6],[x+1,y+8]],K.cr,1)}
  for(let i=0;i<5;i++){const x=236+i*27,y=48+i%2*22;R(x,y,8,5,'#5c4458');R(x,y,8,1,'#d8b8a0');mata(x-2,y+13,12,6)}
},
vivo(w,t){
  const pb=(k,x,y,f)=>g.drawImage(memo(k,()=>draw(40,34,()=>{g.translate(20,32);f()})),x-20,y-32);
  // bondinho: sube, espera y baja, con una capibara de pasajera
  const q=clamp(abs((t*.09+.35)%2-1)*1.3-.15,0,1),bx=rd(254+q*88);
  pb('bond',bx,VIA(bx),()=>{PG([[-12,0],[10,0],[10,-2],[-8,-2]],'#4a4054');R(-11,-20,23,18,'#4f9a62');R(-11,-20,23,2,'#8ad090');R(-12,-22,25,2,'#3f7a50');R(-9,-17,19,9,'#cfe8e4');R(-11,-6,23,2,'#ffe08a');R(9,-20,3,18,'#3f7a50');EB(-7,-14,9,7,'#a87850');EB(-9,-13,6,4,'#8a5f40');R(-3,-15,2,2,'#8a5f40');P(-5,-12,INK);R(-8,-8,10,1,'#4f9a62');EB(3,-14,6,6,SKINS[3]);R(3,-15,6,2,'#3a2630');R(0,-17,1,9,'#3f7a50')});
  const n=fl(t*3)%3;g.drawImage(ropa(1,37,n),40,-99);
  pb('mt'+(fl(t*1.5)%4===0),97,-1,()=>gente(0,-5,{top:'#f08a4a',num:'7',casco:'#e8c85a',sit:1,sk:SKINS[3],br:[[-3,12],fl(t*1.5)%4===0?[7,0]:[8,9]]}));
  const pk=fl(t*2.5)%5===0;pb('gal'+pk,120,-14,()=>{EB(-6,-9,12,9,'#b98660');EB(-9,-11,6,7,'#b98660');EB(-4,-6,8,4,'#9a6a4c');EB(2,-15+pk,7,8,'#b98660');EB(1,-17+pk,8,6,'#d8685a');R(5,-13+pk,4,2,'#3a4a68');PG([[8,-11+pk],[12,-9+pk],[8,-8+pk]],'#f0b040')});
  const m=fl(t*2)%4;pb('pana'+(m%2),72,-11,()=>{gente(0,0,{top:'#f6f0e4',sk:SKINS[1],d:-1,br:m%2?[[-9,3],[4,12]]:[[-8,7],[4,12]]});R(-4,-24,8,4,'#ffffff');EB(-5,-27,10,5,'#ffffff');EB(m%2?-14:-13,m%2?-21:-16,8,4,'#d89a50');R(-8,0,16,2,'#a87850')});
  g.drawImage(perroDuerme(fl(t*.9)%2),36,-13);const z=fl(t*1.2)%3;txt('Z',36-z*2,-19-z*4,'#fff4d8');
},
// casita a medio hacer: se trepa a la laje y de ahí al tanque
piezas:[{x:282,f:()=>S(60,52,(w,h)=>{const y=h-30;ladr(2,y,56,30,'#d8855a');R(2,h-3,56,3,'#9a5a4a');R(8,y+8,13,22,'#2f8a90');R(9,y+9,11,21,'#4fc0b8');R(11,y+11,7,7,'#2f8a90');R(18,y+20,1,2,GOLD);R(29,y+9,20,12,CREAM);R(30,y+10,18,10,'#3a5a80');for(let i=33;i<48;i+=4)R(i,y+10,1,10,CREAM);R(28,y+21,22,2,'#c8a088');for(let i=0;i<3;i++){R(30+i*6,y+17,4,4,['#ff7a5a','#ffd05a','#7ac0e8'][i]);EB(29+i*6,y+13,6,5,'#5fb058')}
  R(0,y,60,5,'#d0c4b8');R(0,y,60,2,CREAM);R(0,y+4,60,1,'#8a7a80');for(const x of [2,8])R(x,y-9,1,9,'#a86a50');
  R(27,y-3,26,3,'#a89890');R(26,y-18,28,15,'#3f8ee0');R(26,y-18,5,15,'#7ab8f8');R(48,y-18,6,15,'#2a68b0');R(26,y-12,28,1,'#2a68b0');R(24,y-22,32,4,'#58a4f0');R(24,y-22,32,2,CREAM);EB(36,y-13,8,8,'#fff4d8');PG([[40,y-12],[43,y-8],[40,y-5],[37,y-8]],'#e8455a')}),pl:[[0,60,30],[24,56,52]]}],
obst:[
  {b:'rl',n:8,fps:13,v:34,x:250,f:i=>rueda(6.5,i,(m,a)=>m<2.2?'#2f6fe0':a<.8?'#ffd23a':a>1.55&&a<2.36?'#22a85a':'#ffffff')}, // la pelota del picadito
  {b:'wk',n:2,fps:6,v:26,x:118,f:i=>S(16,15,()=>{EB(4,4,11,8,'#ffffff');PG([[11,7],[16,0],[16,8]],'#e8e0f0');EB(7,6,6,4,'#d8cce0');EB(1,1,7,8,'#ffffff');R(3,0,4,2,'#ff3a4a');R(2,8,2,3,'#ff3a4a');R(0,4,2,2,'#ffb02a');P(3,3,INK);R(i?6:7,12,1,3,'#ffa02a');R(i?11:9,12,1,3,'#ffa02a');P(i?5:6,14,'#ffa02a');P(i?10:8,14,'#ffa02a')})}, // gallina
  {b:'st',x:46,f:()=>S(20,14,()=>{for(let i=0;i<4;i++)EB(1+i*4.4,i%2,6,8,i%2?'#ffb84a':'#f09a3a');for(let i=0;i<4;i++)R(3+i*4,2+i%2,2,1,'#fff0c0');PG([[0,6],[20,6],[17,14],[3,14]],'#c86a3a');R(0,6,20,2,'#ffd890');for(let i=2;i<17;i+=4)R(i+1,9,2,1,'#ffd890');for(let i=4;i<16;i+=4)R(i+1,11,2,1,'#ffd890')})} // canasta de pan
]};

/* ---------- mirador: la laje más alta, barriletes en el atardecer ---------- */
const oro=c=>mix(mix(c,'#ff9a5a',.14),'#7a4a7a',.1),PARA=22;
// parapeto de cobogó (ladrillo calado), período 12
const parapeto=(x0,x1,y)=>{R(x0,y-PARA+3,x1-x0,PARA-3,oro('#d89a80'));for(let x=x0;x<x1;x+=12){R(x,y-16,12,11,oro('#c07a68'));for(const [a,b] of [[1,-15],[7,-15],[1,-10],[7,-10]]){R(x+a,y+b,4,4,'#5a3a62');R(x+a,y+b+3,4,1,'#f0a878')}R(x,y-5,12,5,oro('#4f9a9a'));R(x,y-5,12,1,'#a8d0b8')}R(x0,y-PARA,x1-x0,3,'#ffdca8');R(x0,y-PARA+2,x1-x0,1,'#a86a70')};
const silla=(x,y,d)=>{const c='#f8e6d0',s='#c89aa0',F=(a,b,w,h,q)=>R(d>0?x+a:x-a-w+1,y+b,w,h,q);F(-5,-18,2,18,c);F(-5,-18,3,10,c);for(let i=0;i<3;i++)F(-4,-16+i*3,1,2,s);F(-5,-8,12,2,c);F(-3,-6,9,1,s);F(5,-7,2,7,c);F(-3,-12,9,1,c)};
// barrilete con su hilo (de la mano hx,hy al barrilete kx,ky) y la rabiola; seis momentos horneados
const COM=(k,kx,ky,hx,hy,r,a,b,c)=>{const X=min(kx,hx)-34,Y=ky-r-6,w=abs(kx-hx)+68,h=max(hy,ky+r+44)-Y+2;return t=>{const n=fl(t*5+k*1.7)%6;g.drawImage(memo('pipa'+k+n,()=>draw(w,h,()=>{g.translate(-X,-Y);const p=n/6*2*PI,x=kx+rd(3*sin(p)),y=ky+rd(2*cos(p)),L0=[];for(let i=0;i<=14;i++){const u=i/14;L0.push([hx+(x-hx)*u,hy+(y-hy)*u+10*u*(1-u)*2])}for(let i=0;i<14;i++)L(...L0[i],...L0[i+1],'#fff0d0');
  let u=x,v=y+r;for(let i=0;i<13;i++){const nx=x+rd((2+i*.45)*sin(i*.7-p))+i*(kx>hx?.8:-.8),ny=y+r+i*2.6;L(u,v,nx,ny,'#fff0d0');if(i%2){R(nx-2,ny,2,2,i%4===1?a:b);R(nx+1,ny,2,2,i%4===1?b:a)}u=nx;v=ny}
  const s=rd(sin(p)*1.4);PG([[x+s,y-r],[x+r*.85,y-r*.15],[x-s,y+r]],a);PG([[x+s,y-r],[x-r*.85,y-r*.15],[x-s,y+r]],b);PG([[x,y-r*.45],[x+r*.38,y],[x,y+r*.45],[x-r*.38,y]],c);L(x+s,y-r,x-s,y+r,'#6a3a5a');L(x-r*.8,y-r*.15,x+r*.8,y-r*.15,'#6a3a5a')})),X,Y)}};
const PIP=[COM(0,146,-150,136,-68,11,'#ff5a5a','#ffd84a','#ffffff'),COM(1,92,-168,64,-119,9,'#3fc0b8','#f8f0e0','#ff7a5a'),COM(2,248,-172,286,-68,10,'#4a7af0','#ffb03a','#ffffff'),COM(3,322,-138,364,-66,9,'#ff7ac0','#8ae0f0','#fff0a0'),COM(4,372,-166,404,-64,11,'#5ad070','#ffe04a','#4a6af0'),COM(5,218,-124,265,-64,8,'#b070f0','#ffc0d8','#ffe04a')];
const nene=(k,x,y,o,b)=>t=>{const n=fl(t*2+k)%2;g.drawImage(memo('nene'+k+n,()=>draw(36,34,()=>gente(18,32,{ch:1,...o,br:b[n]}))),x-18,y-32)};
const YM=-48,NEN=[nene(0,132,YM,{top:'#f07a5a',bot:'#4a6aa8',es:1,largo:1,sk:SKINS[3]},[[-4,0],[4,-3]].map((q,i)=>[[-5,2+i],[4,-3+i]])),nene(1,60,-96,{top:'#f0c84a',bot:'#8a4a6a',sk:SKINS[2]},[0,1].map(i=>[[-5,3],[4,-5+i]])),nene(2,290,YM,{top:'#5ab0a8',bot:'#a85a4a',es:1,sk:SKINS[5]},[0,1].map(i=>[[-5,-3+i],[4,1-i]])),nene(3,366,YM,{top:'#e87aa0',bot:'#5a5a98',es:1,largo:1,sk:SKINS[1],pelo:'#6a3a28'},[0,1].map(i=>[[-4,-1+i],[5,3]]))];
RIO.esc.mirador={w:420,perfil:[[24,48,84,4]],
fondo(w){
  // últimas casas, al costado de la escalera
  casa(30,-10,76,82,oro(K.tq));casa(-24,0,56,72,oro(K.co));
  puer(-14,0,oro('#f0c878'),{n:1});vent(8,-32,16,14,{luz:1,co:oro('#e88a90')});vent(-14,-62,14,13,{luz:1,re:1});vent(8,-62,16,13,{m:oro(K.cr),pl:1});R(-24,-38,56,3,oro(K.ho));tanque(-18,-76);antena(16,-76,16);
  vent(38,-82,15,13,{luz:1,co:oro('#f0d8a8')});vent(82,-82,15,13,{m:oro(K.cr),re:1});R(38,-68,16,1,K.ho);
  // mural: un barrilete gigante con cara de gato
  PG([[68,-88],[80,-72],[68,-54],[56,-72]],oro('#f0b84a'));PG([[68,-88],[80,-72],[68,-72]],oro('#e8785a'));PG([[68,-54],[56,-72],[68,-72]],oro('#e08aa0'));PG([[61,-78],[63,-83],[67,-79]],'#5a3a62');PG([[69,-79],[73,-83],[75,-78]],'#5a3a62');R(63,-74,2,3,'#5a3a62');R(71,-74,2,3,'#5a3a62');R(67,-70,2,1,'#5a3a62');R(65,-68,2,1,'#5a3a62');R(69,-68,2,1,'#5a3a62');
  R(68,-108,1,12,'#7a5a78');R(104,-108,2,12,'#7a5a78');lata(34,-96,'#c86a4a','#f08aa0');
  R(26,-22,2,22,'#7a5a78');L(26,-22,106,-70,'#ffdca8',2);for(let x=38;x<106;x+=12){const y=rd(-22-(x-26)*.6);R(x,y,1,22,'#7a5a78')}
  parapeto(108,w,YM);
  // macetas, sillas y la mesa de la merienda
  lata(112,YM,'#d86a4a','#f08aa0');lata(156,YM,'#e8b050');lata(346,YM,'#5a90b8','#ffc05a');
  silla(243,YM,1);silla(270,YM,-1);R(253,-61,9,2,'#f8e6d0');R(257,-59,2,11,'#c89aa0');R(254,-66,3,5,'#f0a030');R(258,-64,3,3,'#ffe0a0');
  R(378,-60,18,2,'#f8e6d0');R(380,-58,2,10,'#c89aa0');R(392,-58,2,10,'#c89aa0');EB(380,-66,10,6,oro('#5aa060'));PG([[381,-63],[389,-63],[385,-60]],'#e85a5a');R(391,-67,4,7,'#f0a030');R(391,-67,4,1,'#ffe0a0');
  // poste de donde arrancan las luces
  R(359,YM-46,2,46,'#6a4a6a');R(359,YM-46,1,46,'#e8a080');
  // barriletes de otras lajes, chiquitos en el cielo
  [[128,-178,'#ff8a6a'],[206,-184,'#fff0c0'],[288,-186,'#7ad0d0'],[336,-178,'#ff8ab0'],[404,-114,'#ffe07a']].forEach(([x,y,c])=>{for(let i=0;i<7;i++)R(x-min(i,6-i),y-3+i,min(i,6-i)*2+1,1,c);TL([[x,y+4],[x+1,y+7],[x-1,y+10],[x+1,y+13]],'#fff0d0',1)});
},
piso(w,h){fachada(w,h,108);ladr(0,3,24,h,'#a87868');R(0,3,24,5,K.ho);R(0,8,24,2,sh(K.ho,.5));escalera(24,84,12,h);R(0,0,24,3,CREAM);R(0,2,24,1,'#d8a890')},
vivo(w,t){
  PIP.forEach(f=>f(t));NEN.forEach(f=>f(t));
  const n=fl(t*3)%3,im=(k,x,y,f,W=40,H=40)=>g.drawImage(memo(k,()=>draw(W,H,()=>{g.translate(20,H-2);f()})),x-20,y-H+2);
  // el caramelo mira el paisaje sentado en el parapeto; mueve la cola
  im('perro'+n,222,YM-PARA,()=>{EB(-6,-13,13,14,PER);EB(-6,-12,4,11,'#ffc88a');EB(3,-10,4,10,PEO);EB(-5,-21,11,10,PER);R(-6,-22,3,5,PEO);R(4,-22,3,5,PEO);R(-4,-13,9,2,'#4a8ab0');TL([[3,-1],[9,-2-n],[12,-4-n*3]],PER,3)});
  // abuelos en las sillas de plástico, un gato con su propio barrilete
  im('abu'+(n===0),242,YM,()=>gente(0,-1,{sit:1,top:'#a878c0',bot:'#6a5a98',pelo:'#f0e0e0',rodete:1,sk:SKINS[3],br:[[-1,12],n===0?[8,4]:[6,11]]}));im('abo',271,YM,()=>gente(0,-1,{sit:1,d:-1,top:'#5a9a7a',bot:'#8a6a5a',pelo:'#e8d8d8',gorra:'#f0d8a0',sk:SKINS[2],br:[[-6,11],[2,12]]}));
  im('gato'+(n>0),406,YM,()=>{EB(-5,-10,10,10,'#e8944a');EB(-3,-7,5,7,'#ffd8a0');EB(-5,-17,10,8,'#e8944a');PG([[-5,-14],[-4,-20],[-1,-16]],'#e8944a');PG([[1,-16],[4,-20],[5,-14]],'#e8944a');P(-3,-13,INK);P(1,-13,INK);P(-1,-12,'#c85a6a');R(-5,-9,2,1,'#c86a30');R(3,-9,2,1,'#c86a30');L(-3,-9,-3,-15-(n>0),'#e8944a',2);TL([[4,-2],[9,-3],[10,-7-(n>0)*2]],'#e8944a',2);R(-6,-1,12,1,'#a85a30')});
  g.drawImage(ropa(1,37,n),68,-108);
  g.save();g.translate(360,YM);luces(0,60,t);g.restore();
},
piezas:[
  {x:150,f:()=>S(50,54,(w,h)=>{ // puesto de pipas: mostrador y techito
    R(3,4,3,h-4,'#a8643c');R(44,4,3,h-4,'#a8643c');R(3,4,1,h-4,'#e0a060');
    for(let i=0;i<6;i++){R(1+i*8,2,8,6,i%2?'#ffffff':'#ff5a6a');EB(1+i*8,5,8,6,i%2?'#ffffff':'#ff5a6a')}R(0,0,50,3,'#ffd05a');R(0,0,50,2,CREAM);
    [['#4a7af0','#ffd84a',14],['#ff5a5a','#ffffff',25],['#3fc070','#ff9ad0',36]].forEach(([a,b,x])=>{PG([[x,12],[x+4.5,17],[x,24],[x-4.5,17]],a);PG([[x,12],[x,24],[x-4.5,17]],b)});
    R(0,h-28,50,28,'#3f9ab0');R(0,h-28,50,4,'#e8b070');R(0,h-28,50,2,CREAM);R(0,h-24,50,1,'#2a6a80');R(4,h-20,42,13,CREAM);txt('PIPAS',25,h-18,'#e0405a',2,.5);R(0,h-3,50,3,'#2a6a80')}),pl:[[0,50,28],[0,50,54]]},
  {x:298,f:()=>S(46,46,(w,h)=>{ // paredón de parlantes
    const caja=(x,y,w,h,c)=>{R(x,y,w,h,c);R(x,y,w,3,'#e8b070');R(x,y,w,2,CREAM);R(x+w-3,y+3,3,h-3,dk(c,.3))},cono=(x,y,r,c)=>{EB(x-r,y-r,r*2,r*2,'#2b2440');EB(x-r+2,y-r+2,r*2-4,r*2-4,c);EB(x-2,y-2,4,4,CREAM)};
    caja(0,h-26,46,26,'#7a4ac0');cono(12,h-11,9,'#ff9a3a');cono(33,h-11,9,'#3fd0c0');caja(12,0,30,20,'#e0487a');cono(20,11,6,'#ffd84a');cono(33,11,6,'#7ac0ff');R(25,16,4,2,CREAM);}),pl:[[0,46,26],[12,42,46]]}],
obst:[
  {b:'fl',n:2,fps:8,v:52,y:[7,9],x:226,f:i=>S(19,13,()=>{EB(3,4,11,7,'#2fc85a');PG([[11,6],[19,8],[18,11],[11,10]],'#1f9a50');R(14,9,5,2,'#3f7af0');EB(0,2,8,8,'#5ae06a');PG([[0,5],[-1,8],[2,9],[3,6]],'#ffb03a');P(3,4,INK);R(2,3,3,1,'#ffffff');P(3,4,INK);if(i)PG([[6,6],[13,6],[15,0],[10,0]],'#ffe04a');else PG([[6,6],[13,6],[14,13],[9,12]],'#ffe04a');R(7,6,6,1,'#1f9a50')})}, // maritaca
  {b:'rl',n:8,fps:13,v:32,x:384,f:i=>rueda(7,i,(m,a)=>m<1.6?INK:m>5.4&&abs(a-1.57)<.45?'#2f6fe0':(a<.45||a>2.69)?'#ffffff':m>5.4?'#ffe04a':m>3.4?'#ff3f8a':'#c01f68')}, // carretel de hilo
  {b:'st',x:128,f:()=>S(20,14,()=>{R(1,4,18,10,'#e8f8ff');R(0,3,20,3,'#38b0f0');R(1,12,18,2,'#a8d0e8');R(16,6,3,8,'#b8dcf0');[['#ff4a5a',3],['#ffd23a',8],['#5ad070',13]].forEach(([c,x])=>{R(x,0,4,3,c);R(x+1,-1,2,1,c)});EB(6,7,7,5,'#ff5a8a');P(8,8,'#ffffff')})} // heladera de picolés
]};
// frente de las casas que quedan abajo de la terraza, período 60
function fachada(w,h,x0){
  R(0,0,w,h,'#8a5a78');for(let q=fl(x0/60)*60;q<w;q+=60){const c=['#4f8a90','#b87868','#8a70a0','#b88a58'][q/60%4],x=q;if(q/60%4===1)ladr(x,14,60,h,'#a0685c');else R(x,14,60,h,mix(c,'#6a4a78',.25));R(x+57,14,3,h,'#4a325868');R(x,14,60,4,'#4a325868');for(let j=0;j*42+30<h;j++){const y=24+j*42;vent(x+8,y,14,13,{luz:(q/60+j)%2===0,co:'#c87a80',m:'#d8b8a8'});if(j||q%120)vent(x+34,y,14,13,{luz:(q/60+j)%3===1,re:1,m:'#d8b8a8'});else{for(let i=0;i<4;i++)R(x+31+i*6,y+1+i%2,5,8,COL[(i*3+1)%7]);R(x+29,y,27,1,'#f0d8c0')}R(x,y+30,60,3,'#987888');R(x,y+33,60,1,'#4a3258')}}
  R(0,0,w,3,CREAM);R(0,2,w,1,'#d8a890');R(0,3,w,8,'#b09098');R(0,3,w,1,'#d8b8b0');R(0,11,w,3,'#5a3a62');for(let x=6;x<w;x+=20){R(x,6,7,1,'#987a88');R(x+11,8,3,1,'#c8a8a8')}for(let x=30;x<w;x+=60){R(x,11,2,6,'#8a7a90');P(x,17,'#a8d8e8')}
}
// guirnalda de luces: de poste a poste cada 120 (d = por dónde del tramo arranca)
function luces(d,an,t){const cv=memo('luz'+fl(t*2)%2,()=>draw(120,30,()=>{for(let x=0;x<120;x++)P(x,2+rd(56*(x/120)*(1-x/120)),'#5a3a62');for(let i=0;i<10;i++){const x=6+i*12,y=3+rd(56*(x/120)*(1-x/120)),c=['#ff6a6a','#ffd84a','#6ae0a0','#6ac0ff','#ff9ae0'][i%5],on=(i+fl(t*2))%2;if(on)EB(x-4,y-1,8,9,c+'40');R(x-1,y,2,1,'#5a3a62');R(x-1,y+1,3,4,on?lt(c,.35):mix(c,'#7a4a7a',.3));P(x,y+2,'#ffffff')}}));for(let x=0;x<an;){const n=min(120-d,an-x);g.drawImage(cv,d,0,n,30,x,-47,n,30);x+=n;d=0}}
/* ---------- cola: la terraza sigue, con macetas y luces ---------- */
RIO.esc.cola={w:240,
fondo(w){parapeto(0,w,0);for(const x of [59,179]){R(x,-46,2,46,'#6a4a6a');R(x,-46,1,46,'#e8a080')}
  lata(14,0,'#d86a4a','#f08aa0');lata(26,0,'#e8b050');lata(98,0,'#5a90b8','#ffc05a');lata(196,0,'#d86a4a');lata(208,0,'#8a6ab0','#ff9a7a');silla(130,0,1);R(140,-13,14,2,'#f8e6d0');R(146,-11,2,11,'#c89aa0');R(142,-20,9,7,oro('#b86a5a'));R(143,-18,4,4,'#5a3a62');P(149,-18,'#ffe04a');L(150,-20,154,-27,'#7a5a78')},
piso(w,h){fachada(w,h,0)},
vivo(w,t){luces(60,240,t);
  g.drawImage(perroDuerme(fl(t*.9)%2),78,-13);const q=fl(t*3)%2;g.drawImage(memo('pal'+q,()=>draw(14,12,()=>{EB(3,3,9,7,'#c8a0b0');EB(1,q,6,6,'#a87a98');P(0,3+q,'#ffd070');P(3,2+q,INK);R(5,9,1,3,'#e87a6a');R(8,9,1,3,'#e87a6a')})),222,-PARA-11)}};
}
/* Río (2): el callejón, la escalinata y las terrazas de la ropa */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const HOR='#b4a8a2',HOO='#8a7c80',HOC='#d2c8ba',SOM='#6a4a6a',VID='#5c7a8c',CB='#4a3c50';
const TU='#5fb0a8',AM='#e2b45c',CO='#d87e64',RO='#d592a4',LI='#a28cc2',VE='#84b078',LA='#b87860';
const Ka='#fff0d0',Kb='#ece0cc',Kc='#ecc84c',Kd='#e8e0d4',Ke='#5c84b0',Kf='#a87850',Kg='#c86458',Kh='#54405c',Ki='#c86480',Kj='#e8303f',Kk='#8f5a3c',Kl='#d0a070',Km='#ffffff',Kn='#ffb02e',Ko='#74a45c',Kp='#5c6ca0',Kr='#c98a5c',Ks='#3c6c88';
// pose horneada con su origen en (ox,oy)
const pose=(k,w,h,ox,oy,x,y,f)=>g.drawImage(memo(k,()=>draw(w,h,()=>{g.translate(ox,oy);f()})),rd(x)-ox,rd(y)-oy);
const cable=(x0,y0,x1,y1,s,c=CB)=>{const a=[];for(let i=0;i<=16;i++){const u=i/16;a.push([x0+(x1-x0)*u,y0+(y1-y0)*u+s*4*u*(1-u)])}TL(a,c,1)};
// ladrillo hueco a la vista, con sus columnas y vigas de hormigón
const ladrillo=(x,y,w,h,c=LA)=>{R(x,y,w,h,dk(c,.2));for(let j=0;j*4<h;j++)for(let i=-(j%2)*4;i<w;i+=8){const a=max(0,i),b=min(w,i+7),q=(i*5+j*13+x)&15;if(b>a)R(x+a,y+j*4,b-a,min(3,h-j*4),q<3?lt(c,.16):q>12?dk(c,.09):c);if(q===7&&b-a>6&&j*4+3<h){P(x+a+1,y+j*4+1,SOM);P(x+a+3,y+j*4+1,SOM);P(x+a+5,y+j*4+1,SOM)}}};
// casa: x, ancho, arriba, abajo; k 'l' = ladrillo, si no, revoque pintado. pisos de 36
const casa=(x,w,y,b,c,k)=>{const h=b-y;
 if(k==='l'){ladrillo(x,y,w,h);for(let j=36;j<h;j+=36){R(x,y+j-3,w,4,HOR);R(x,y+j-3,w,1,HOC);R(x,y+j+1,w,1,SOM+'70')}R(x,y,4,h,HOR);R(x,y,1,h,HOC);R(x+w-4,y,4,h,HOO)}
 else{R(x,y,w,h,c);for(let i=0;i<w*h/150;i++){const q=x+3+(i*37)%(w-10),r=y+6+(i*53)%(h-6);R(q,r,3+i%4,1,i%3?dk(c,.07):lt(c,.14))}for(let j=36;j<h;j+=36){R(x,y+j-2,w,2,lt(c,.22));R(x,y+j,w,1,dk(c,.24))}R(x,y,2,h,lt(c,.2));R(x+w-4,y,4,h,dk(c,.16));
  if(w>40){const q=x+w-19,r=y+h*.42|0;ladrillo(q,r,11,8);R(q-1,r+2,1,5,dk(c,.2));R(q+3,r-1,6,1,dk(c,.2))}}
 R(x-2,y-4,w+4,4,HOR);R(x-2,y-4,w+4,1,HOC);R(x,y,w,2,SOM+'80')};
const barrote=(x,y)=>{for(const [i,j] of [[0,7],[3,9],[6,6]])R(x+i,y-j,1,j,'#96685c')};
// ventana: 0 corrediza, 1 postigos, 2 reja, 3 cortina y luz
const vent=(x,y,w,h,k=0,c=Kb)=>{R(x-1,y-1,w+2,h+2,c);R(x,y,w,h,k===3?'#e6c284':VID);R(x,y,w,2,SOM+'a0');if(k!==3){L(x+2,y+h-3,x+min(w-3,h-4),y+3,'#8cacb4');R(x+(w>>1),y,1,h,c)}
 if(k===3){R(x+3,y+h-7,5,7,'#a87860');R(x,y,3,h,'#c87c84');R(x+w-3,y,3,h,'#c87c84');R(x,y,w,4,'#d8949c');for(let i=1;i<w;i+=3)R(x+i,y+4,2,1,'#c87c84')}
 if(k===1)for(const q of [x-7,x+w+1]){R(q,y-1,6,h+2,'#5c8c88');for(let j=1;j<h;j+=2)R(q+1,y+j,4,1,'#467470')}
 if(k===2){for(let i=1;i<w;i+=3)R(x+i,y,1,h,Kb);R(x,y+(h>>1),w,1,Kb)}
 R(x-2,y+h+1,w+4,2,HOC);R(x-1,y+h+3,w+2,1,SOM+'70')};
const puerta=(x,y,c='#7c5a6a',ab)=>{R(x-2,y-31,18,31,HOC);R(x,y-29,14,29,c);if(ab){R(x,y-29,14,29,Kh);R(x+4,y-24,8,10,'#d8a870');R(x+10,y-29,4,29,c)}else{R(x+2,y-26,4,10,dk(c,.2));R(x+8,y-26,4,10,dk(c,.2));R(x+2,y-13,10,9,dk(c,.2));R(x+11,y-14,2,2,AM)}R(x,y-29,14,1,SOM);R(x-2,y-1,18,1,HOC)};
const tanque=(x,y)=>{R(x+1,y-3,13,3,HOO);PG([[x,y-13],[x+15,y-13],[x+13,y-3],[x+2,y-3]],'#4c84b4');R(x+2,y-12,2,8,'#7cb0d0');R(x+11,y-12,2,8,'#386a98');R(x,y-9,15,1,'#386a98');EB(x-1,y-17,17,6,'#5c98c4');R(x+3,y-16,8,1,'#8cc0dc')};
const balcon=(x,y,w)=>{R(x,y,w,2,HOC);for(let i=0;i<w;i+=4)R(x+i,y-9,1,9,Kb);R(x,y-10,w,1,Kb)};
const antena=(x,y,h=18)=>{R(x,y-h,1,h,HOO);R(x-6,y-h+1,13,1,HOO);for(const [i,j] of [[-6,3],[-3,3],[3,4],[6,5]])R(x+i,y-h+1-(j>>1),1,j,HOO)};
const plato=(x,y,d=1)=>{R(x,y-6,1,6,HOO);EB(x-5,y-14,10,10,'#d2ccc8');EB(x-4+d,y-13,8,8,'#a8a0a8');L(x,y-9,x+d*5,y-12,HOO);P(x+d*5,y-12,CB)};
// planta en lata
const lata=(x,y,k=0)=>{const c=[Kg,Ke,'#d8b058','#b0a4a8'][k%4];R(x,y-6,7,6,c);R(x,y-6,7,1,lt(c,.35));R(x,y-3,7,1,dk(c,.2));const v=k%2?'#5c945c':Ko;if(k%3===0)for(const q of [-2,0,3,6,8])L(x+3,y-6,x+q,y-12-(q%3),v);else{EB(x-2,y-13,11,8,v);EB(x,y-13,5,4,lt(v,.2));for(const [a,b] of [[-1,-9],[3,-12],[6,-8]])R(x+a,y+b,2,2,k%3===1?'#e07c8c':'#ecc868')}};
const cartel=(s,x,y,c)=>{const w=tw(s)+8;R(x-1,y-1,w+2,13,dk(c,.35));R(x,y,w,11,c);R(x,y,w,1,lt(c,.3));txt(s,x+4,y+3+(/[ÇÃÍ]/.test(s)?1:0),Ka)};
// palo de luz en una azotea: de ahí salen los cables
const palo=(x,y,h)=>{R(x,y-h,3,h,'#8c7468');R(x,y-h,1,h,'#b09484');R(x-5,y-h+3,13,2,'#7c6458')};
// casitas del fondo, con velo de aire
const lejosC=(x,w,y,b,c)=>{c=mix(c,'#c8d4d4',.42);R(x,y,w,b-y,c);R(x-1,y-2,w+2,2,lt(c,.3));R(x+w-3,y,3,b-y,dk(c,.12));for(let j=y+7;j<b-8;j+=17)for(let i=x+5;i<x+w-9;i+=13){R(i-1,j-1,8,9,lt(c,.3));R(i,j,6,7,mix(VID,c,.35))}};
// vecinos sin contorno: x centro, y pies, d hacia dónde mira, m = manos [dx,dy]
const per=(x,y,o)=>{const d=o.d||1,s=o.s||'#a8704c',T=o.t||CO,B=o.b||Kp,p=o.pelo||'#3c2c3c',F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,y+b,w,h,c),k=o.paso||0;
 for(const [i,q] of [[-2-k,0],[1+k,1]]){F(i,-7,2,6,o.fal?s:B);F(i,-1,3,1,q?'#4c3850':'#3c2c44')}
 if(o.fal)PG([[x-3,y-10],[x+4,y-10],[x+5,y-4],[x-4,y-4]],o.fal);
 F(-3,-14,7,8-(o.fal?3:0),T);F(-3,-14,1,8-(o.fal?3:0),dk(T,.2));F(3,-14,1,3,lt(T,.25));if(o.del)F(0,-12,4,8,o.del);
 EB(x-3,y-21,7,7,s);F(-3,-21,7,2,p);F(-3,-20,2,4,p);if(o.largo)F(-4,-20,3,8,p);if(o.rod)EB(x-d*3-2,y-23,5,5,p);if(o.rulos)EB(x-4,y-24,9,6,p);
 F(1,-18,1,1,INK);F(3,-18,1,1,INK);if(o.gorra){F(-3,-22,7,3,o.gorra);F(3,-20,3,1,dk(o.gorra,.25))}
 for(const [a,b] of o.m||[]){L(x+d,y-12,x+d*a,y+b,lt(T,.12),2);R(x+d*a,y+b,2,2,s)}};
// chicos: 15 de alto
const nene=(x,y,o)=>{const s=o.s||Kk,d=o.d||1,k=o.paso||0;R(x-2-k,y-5,2,5,s);R(x+1+k,y-5,2,5,s);R(x-2,y-7,5,3,o.b||Kp);R(x-2,y-10,5,4,o.t);EB(x-3,y-16,7,7,s);R(x-3,y-16,7,2,o.pelo||'#3c2c3c');P(x+d,y-13,INK);P(x+d*3,y-13,INK);for(const [a,b] of o.m||[])L(x+d,y-9,x+d*a,y+b,s,2)};
// ropa al viento: [qué, dx, color]
const TAM={r:[9,9],p:[8,12],t:[10,11],s:[22,17],m:[3,6],v:[9,13]};
const prenda=(q,x,y,c,f)=>{const [w,h]=TAM[q],o=dk(c,.18),l=lt(c,.28);for(let j=0;j<h;j++){const X=x+rd(sin(f*PI/3+x*.13-j*.32)*j*.14);let a=0,b=w;if(q==='r'&&j>3){a=2;b=7}if(q==='v'){a=max(0,3-(j>>2)-(j<2?0:1));b=w-a}R(X+a,y+j,b-a,1,j%5===4&&q==='t'?l:c);P(X+b-1,y+j,o);if(q==='s'||q==='t'){const u=3+rd(2*sin(f*PI/3+j*.3));R(X+u,y+j,2,1,l);if(w>12)R(X+u+10,y+j,2,1,o)}if(q==='p'&&j>3)R(X+3,y+j,2,1,o);if(q==='r'&&!j)R(X+3,y,3,1,o)}R(x+1,y-1,1,2,'#f0dca0');R(x+w-2,y-1,1,2,'#f0dca0')};
const soga=(k,x,y,w,s,l,t)=>{const f=fl(t*5+x)%6;pose(k+f,w+8,s+32,4,4,x,y,()=>{cable(0,0,w,0,s,Kb);for(const [q,dx,c] of l){const u=(dx+TAM[q][0]/2)/w;prenda(q,dx,1+rd(s*4*u*(1-u)),c,f)}})};
const perro=(x,y,c='#c8935c')=>{EB(x,y-8,19,8,c);EB(x+13,y-8,9,7,c);R(x+20,y-4,3,2,c);P(x+22,y-4,INK);R(x+17,y-5,2,1,INK);PG([[x+14,y-7],[x+17,y-7],[x+14,y-3]],dk(c,.25));L(x,y-3,x-4,y-1,c,2);R(x+4,y-2,14,2,lt(c,.3))};
// escalones de la calle: canto claro y contrahuella pintada
const borde=(w,c='#ecdcc0',o='#a08c8c')=>{R(0,0,w,2,c);R(0,0,w,1,'#fff4d8');R(0,2,w,1,o);R(0,3,w,1,SOM)};
const piedra=(w,h,c)=>{R(0,3,w,h,c);for(let j=0,y=5;y<h;j++,y+=9)for(let i=-(j*11)%23,n=0;i<w;n++){const a=16+(n*7+j*5)%11,q=(n*3+j*5)%5;R(i,y,a,8,q?dk(c,.05+j*.014):lt(c,.08));R(i,y,a,1,lt(c,.18-min(.16,j*.02)));if(q===2)R(i+5,y+4,5,1,dk(c,.18));i+=a+1}};
const mosaico=(x,y,w,h,n)=>{const P=[TU,AM,CO,Kb,Ke,RO,VE];R(x,y,w,h,'#d8ccbc');for(let j=0;j<h;j+=4)for(let i=0;i<w;i+=4){const q=(i*7+j*11+n*3)%23,c=P[q%7];if(q%4)R(x+i,y+j,min(3,w-i),min(3,h-j),c);else PG([[x+i,y+j],[x+i+3,y+j],[x+i,y+j+3]],c)}};
// lo que rueda: gira de verdad sobre su eje (8 cuadros de 45°, hacia la izquierda)
const rueda=(d,i,f)=>S(d,d,()=>{const r=d/2,a=-i*PI/4,ca=cos(a),sa=sin(a);EB(0,0,d,d,(p,q)=>{const x=(p+.5-r)/r,y=(q+.5-r)/r;return f(x*ca+y*sa,y*ca-x*sa,Math.hypot(x,y),x+y)})});
/* ---------- el beco: casas de tres pisos, el enredo de cables y el gato de la ventana ---------- */
RIO.esc.callejon={w:380,perfil:[[104,24,40,4],[304,24,40,4]],
fondo(w){ for(const [x,a,t,c] of [[44,40,-142,RO],[80,34,-128,AM],[168,44,-168,TU],[250,40,-186,CO],[318,36,-190,LI]])lejosC(x,a,t,0,c);
 // salón, con la peluquera
 casa(-24,86,-112,0,TU);vent(-14,-100,18,17,1);vent(24,-100,20,17,3);vent(-14,-65,18,17,2);vent(26,-65,18,17,0);tanque(-16,-116);antena(20,-116,20);plato(48,-116);
 balcon(24,-46,40);lata(28,-46,1);lata(50,-46,3);
 R(-20,-36,48,36,'#e6d0c0');R(-18,-24,44,22,'#8c6078');R(-18,-24,44,3,SOM);cartel('SALÃO',2,-38,Ki);R(-14,-20,12,12,'#a8ccd0');R(-14,-20,12,1,Ka);L(-12,-11,-5,-18,'#d4ecec');per(16,-2,{d:-1,s:Kk,t:AM,rulos:1,m:[[7,-13]]});R(-1,-11,9,7,Kg);R(3,-4,2,3,HOO);EB(0,-18,7,7,Kr);EB(-1,-22,9,6,AM);R(-20,-2,48,2,HOC);puerta(38,0,Kg);
 // el pasadizo que se mete para adentro, con el cuarto que lo cruza por arriba
 R(62,-84,42,84,'#7c6480');PG([[62,-52],[74,-46],[74,-20],[62,0]],'#4f8c8a');PG([[104,-52],[93,-46],[93,-20],[104,0]],'#b46a5c');R(74,-46,19,28,'#f0dcac');R(78,-40,12,22,'#a8c4b0');for(let i=0;i<6;i++){const a=i*2;R(63+a,-3-i*3.4,40-a*2,4,mix('#b8a49c','#ecd8b0',i/6));R(63+a,-3-i*3.4,40-a*2,1,'#f4e4c4')}nene(84,-19,{t:CO,m:[[6,-15]]});
 casa(60,46,-86,-50,AM);vent(70,-78,22,15,3);R(60,-50,46,3,SOM);L(61,-49,66,-43,HOO,2);L(104,-49,100,-43,HOO,2);lata(66,-90,2);lata(94,-90,0);barrote(78,-90);
 // casa coral: la ventana del gato
 casa(106,64,-150,0,CO);vent(114,-138,16,17,2);vent(142,-138,18,17,0);R(135,-91,28,26,Kb);R(137,-89,24,22,'#5c4868');R(137,-89,24,3,SOM);PG([[137,-89],[144,-89],[137,-74]],'#e6c284');PG([[161,-89],[154,-89],[161,-74]],'#e6c284');R(132,-65,34,3,HOC);
 vent(113,-94,14,17,1);for(const [i,k] of [[0,1],[1,4],[2,1],[3,2]])lata(132+i*8,-60,k);R(131,-60,36,2,HOO);
 puerta(116,-8,'#4f8c8a');lata(134,-15,5);
 // ladrillo y lila, detrás de las lajes
 casa(172,82,-128,0,LA,'l');vent(182,-116,18,17,3);vent(214,-116,20,17,2);barrote(178,-132);barrote(240,-132);tanque(200,-132);plato(228,-132,-1);
 casa(256,58,-158,0,LI);vent(266,-146,14,17,1);vent(290,-146,14,17,3);vent(268,-108,20,17,0);R(294,-106,14,10,'#d2ccc8');EB(296,-105,8,8,'#a8a0a8');R(294,-96,14,1,HOO);vent(290,-72,14,17,2);antena(300,-162,16);
 casa(316,88,-150,0,VE);vent(326,-142,18,15,0);vent(352,-142,18,15,0);vent(326,-118,18,15,3);tanque(330,-154);lata(372,-154,1);
 puerta(337,-48,Kg,1);cartel('AÇAÍ',330,-94,'#7c5a98');
 // poste con el enredo
 R(100,-134,4,134,'#8c7468');R(100,-134,1,134,'#b09484');R(88,-126,28,3,'#7c6458');R(91,-115,22,3,'#7c6458');R(104,-108,9,13,HOR);R(104,-108,2,13,HOC);R(103,-95,11,1,HOO);
 palo(8,-116,26);palo(364,-154,30);for(let i=0;i<9;i++){const c=i%3?CB:'#6c5468';cable(9,-139+i*2,100,-126+i*3,7+i*2%7,c);cable(103,-126+i*3,365,-181+i*2,14+i*5%9,c)}
 for(let i=0;i<4;i++){EB(90+i*3,-112+i*3,17-i*2,13-i,CB);EB(92+i*3,-110+i*3,13-i*2,9-i,i%2?'#7c6480':'#8c7468')}
 for(const [x,v] of [[70,-117],[77,-116],[122,-116],[130,-115]]){EB(x,v-5,6,4,'#6c6480');R(x-1,v-6,3,3,'#6c6480');P(x-2,v-5,AM)}
},
piso(w,h){piedra(w,h,'#a08c88');for(let i=0;i<w;i+=8)if(i>=104&&i<144||i>=304&&i<344)R(i,4,1,9,SOM+'60');R(0,18,w,4,'#6c8894');R(0,18,w,1,'#98b4b8');for(let x=20;x<w;x+=62){R(x,17,4,6,'#4c6c7c');R(x+30,22,3,h,'#6c8894')}for(let x=9;x<w;x+=47){EB(x,3,9,4,Ko);P(x+2,5,AM)}borde(w)},
vivo(w,t){
 // el gato mira pasar, mueve la cola y pestañea
 const c=fl(t*2.5)%6,p=t%3.4<.16;pose('gat'+c+p,34,38,4,4,133,-91,()=>{const N='#e09a50',O='#b06c3c';EB(8,11,13,14,N);for(const q of [13,16,19])R(18,q,3,1,O);EB(6,3,15,12,N);PG([[6,7],[7,0],[12,4]],N);PG([[21,7],[20,0],[15,4]],N);PG([[8,4],[8,2],[10,4]],'#e8a8a0');PG([[19,4],[19,2],[17,4]],'#e8a8a0');for(const q of [11,13,15])R(q,3,1,3,O);if(p){R(8,9,3,1,INK);R(15,9,3,1,INK)}else{R(8,7,4,4,'#d8ec90');R(15,7,4,4,'#d8ec90');R(8,7,2,4,INK);R(15,7,2,4,INK)}EB(9,10,9,4,Ka);R(13,10,2,1,Ki);EB(8,21,5,4,Ka);EB(15,21,5,4,Ka);TL([[21,23],[25,25],[26+[0,1,2,2,1,0][c],30],[25+[0,2,4,4,2,0][c],33]],N,3)});
 // la señora barre
 const b=fl(t*3)%2;pose('bar'+b,36,28,14,25,58-b,0,()=>{per(0,0,{d:-1,s:Kk,t:'#e8dcc8',fal:'#b05c80',pelo:AM,rod:1,m:[[5,-9],[6,-12]]});L(-4,-14,-7-b*3,-3,Kf);PG([[-8-b*3,-4],[-5-b*3,-4],[-3-b*3,0],[-11-b*3,0]],AM);if(b){R(-13,-2,2,1,'#ecdcc0');R(-12,-5,1,1,'#ecdcc0')}});
 soga('ca',172,-88,76,5,[['r',4,Kc],['p',16,Ke],['t',28,Kd],['r',42,Ki],['m',55,Kb],['m',60,Kb],['t',65,TU]],t);
 soga('cb',62,-97,44,3,[['r',4,Kd],['v',16,CO],['t',29,LI]],t);
 // chico con barrilete en la terraza
 const q=sin(t*1.3);pose('pip',14,28,6,24,350,-154,()=>per(0,0,{d:-1,s:Kk,t:Kc,b:Ke,m:[[6,-17],[4,-13]]}));L(343,-171,310+q*6,-190+q*3,Ka);pose('bar0k',16,24,2,2,302+q*6,-198+q*3,()=>{PG([[6,0],[12,6],[6,12],[0,6]],Ki);PG([[6,0],[12,6],[6,6]],Kc);TL([[6,12],[4,15],[7,18],[5,21]],Ka,1)});
},
piezas:[{x:154,abajo:1,pl:[[0,53,34],[56,133,58]],f:()=>S(134,58,(w,h)=>{
 // cobertizo de chapa
 R(3,29,48,29,'#6c5470');R(3,29,48,4,'#4c3854');ladrillo(8,44,14,14,'#b06c54');R(8,43,14,2,HOC);R(11,36,8,7,'#5c94b4');R(11,36,8,1,'#bcdcec');for(const x of [2,47]){R(x,28,4,30,Kf);R(x,28,1,30,Kl)}
 R(0,24,54,2,Ka);R(0,26,54,4,'#8ca8b0');for(let x=1;x<54;x+=4){R(x,26,2,4,'#b8d0d0');R(x+2,29,2,2,'#64808c')}
 // laje con pasadizo y cuarto
 R(58,5,74,53,'#f0b84a');R(58,5,2,53,'#ffd880');R(128,5,4,53,'#c88c40');R(62,18,36,40,'#5c4868');R(62,18,36,5,'#40304c');R(70,26,14,13,'#ecc890');R(76,26,1,13,'#5c4868');R(94,18,4,40,HOR);R(94,18,1,40,HOC);R(60,18,3,40,HOR);
 R(103,23,22,35,Ka);R(105,25,18,33,'#4fb8b0');R(107,28,6,11,'#388c88');R(115,28,6,11,'#388c88');R(107,43,14,11,'#388c88');R(119,41,2,2,'#ffd23a');
 R(56,0,78,2,Ka);R(56,2,78,4,'#b8aca0');R(56,5,78,1,'#7c6c74');for(let x=60;x<132;x+=12)R(x,3,1,2,'#8c7c80');
 L(43,24,55,1,Kl,2);L(49,24,61,1,Kf,2);for(let i=0;i<5;i++)R(45+i*2.4,20-i*4.4,6,1,'#f0c890')})}],
obst:[
 {b:'st',x:36,f:()=>S(13,14,()=>{R(2,7,9,7,'#e8455a');R(2,7,9,1,'#ff9a8a');R(2,10,9,2,Ka);R(10,7,1,7,'#a82848');for(const [a,b] of [[0,3],[3,0],[6,1],[9,0],[12,3]])L(6,7,a,b,'#3fae5a',2);R(5,0,3,3,'#ffd23a');P(6,1,'#e8455a');R(0,3,2,2,'#7ada6a')})},
 {b:'wk',n:2,fps:4,v:22,x:210,f:i=>S(20,14,()=>{const C='#7a4426';PG([[17,8],[20,11],[16,11]],Kn);EB(0,4+i,7,7,'#ffcf42');P(2,6+i,INK);R(4,5+i,2,2,Kj);R(8,0,7,1,C);R(6,1,11,1,C);R(5,2,13,2,C);R(4,4,15,5,C);R(9,1,5,3,Kn);R(5,4,3,3,Kn);R(9,5,5,3,Kn);R(15,4,3,3,Kn);R(10,2,3,1,Ka);R(4,9,15,2,Ka);for(const x of i?[6,14]:[5,15])R(x,11,3,3,Kn)})},
 {b:'rl',n:8,fps:13,v:34,x:70,f:i=>rueda(15,i,(x,y,r,l)=>r>.72?(abs(x)<.26?Km:l<-.4?'#6cc0ff':'#2f7fe0'):r>.58?'#1c4a98':abs(y)<.18?(abs(x)<.3?Kj:'#ffcf42'):'#bfe8ff')}]};
/* ---------- la escalinata: el guacamayo pintado en los escalones y la heladera que sube ---------- */
RIO.esc.escalera={w:400,perfil:[[56,40,72,4],[258,40,72,4]],
fondo(w){for(const [x,a,t,c] of [[-20,40,-118,VE],[70,44,-150,LI],[196,42,-180,CO],[300,40,-206,RO],[352,44,-218,AM]])lejosC(x,a,t,0,c);
 casa(-24,58,-96,0,AM);vent(-16,-84,16,17,1);vent(12,-84,14,17,3);vent(-16,-48,16,17,0);puerta(10,0,'#4f8c8a');tanque(-12,-100);plato(20,-100);lata(0,0,3);
 casa(36,50,-126,0,LA,'l');vent(46,-114,16,17,3);vent(66,-114,12,17,2);vent(46,-78,16,17,0);vent(68,-76,10,14,2);barrote(42,-130);antena(72,-130,18);
 casa(88,58,-140,0,RO);vent(98,-128,14,17,0);vent(122,-128,14,17,1);vent(98,-92,16,17,3);balcon(118,-78,26);vent(124,-94,14,15,0);tanque(100,-144);puerta(128,-40,'#7c5a98',1);cartel('BAZAR',95,-72,Kp);
 // escalera de frente, con un guacamayo gigante pintado en las contrahuellas
 const x0=152,x1=236,A=Kc,B='#d8604c',Z='#4c84b4';PG([[148,-40],[162,-146],[226,-146],[240,-40]],'#5c9cb4');
 for(const [x,y,r] of [[166,-124,9],[214,-60,8],[162,-58,6]]){for(let i=0;i<8;i++)L(x,y,x+cos(i*PI/4)*(r+5),y+sin(i*PI/4)*(r+5),A,2);EB(x-r,y-r,r*2,r*2,A)}for(const [x,y] of [[160,-86],[156,-76],[222,-110],[226,-92],[176,-48]]){EB(x-2,y,13,6,'#7cb880');L(x,y+3,x+9,y+2,'#4c8c68')}
 PG([[180,-76],[196,-72],[184,-41],[172,-41]],B);PG([[186,-70],[194,-70],[188,-41],[181,-41]],Z);EB(174,-116,36,56,B);PG([[178,-104],[196,-98],[192,-72],[180,-56],[174,-82]],A);PG([[176,-92],[193,-86],[188,-66],[177,-48],[172,-74]],Z);EB(180,-139,32,34,B);EB(194,-134,17,17,'#f4e8d8');R(200,-129,5,5,INK);P(201,-128,'#fff');PG([[207,-135],[217,-131],[219,-122],[214,-112],[211,-121],[205,-123]],Kh);PG([[207,-135],[217,-131],[218,-126],[207,-127]],'#f0dcb0');R(160,-62,70,4,'#8c6450');R(190,-66,4,8,Kh);R(199,-66,4,8,Kh);
 for(let i=0;i<17;i++){const a=149+i*.8,b=239-i*.8,v=-46-i*6;R(a,v,b-a,1,'#f4e8d8');R(a,v+1,b-a,1,SOM+'70');for(let k=i%2*5;k<b-a;k+=10)R(a+k,v+1,1,5,'#f4e8d850')}
 for(const [s,a] of [[1,x0-5],[-1,x1+3]]){PG([[a,-40],[a+s*13,-146],[a+s*13+3,-146],[a+4,-40]],HOC);for(let i=0;i<5;i++)lata(a+s*i*2.6-2,-46-i*21,i+(s>0?0:2))}
 R(162,-148,64,4,HOR);R(162,-148,64,1,HOC);per(182,-148,{t:TU,m:[[6,-10]]});nene(196,-148,{t:Kc,d:-1,m:[[5,-15]]});
 // del otro lado
 casa(244,58,-172,0,TU);vent(252,-160,16,17,3);vent(278,-160,14,17,0);vent(252,-124,16,17,2);vent(278,-124,14,17,1);vent(256,-88,18,17,0);tanque(250,-176);plato(286,-176);perro(262,-176);
 casa(304,54,-182,0,LI);for(let i=0;i<5;i++)PG([[304,-182+i*22],[304,-171+i*22],[354,-150+i*10],[354,-158+i*10]],[AM,CO,TU,RO,VE][i]);vent(314,-168,14,17,0);vent(336,-168,12,17,3);vent(314,-132,14,17,1);vent(336,-130,12,15,2);antena(340,-186,18);barrote(308,-186);
 casa(360,64,-206,0,CO);vent(368,-194,18,17,1);vent(368,-158,18,17,3);tanque(376,-210);
 for(const x of [145,240]){R(x,-156,3,116,'#8c7468');R(x,-156,1,116,'#b09484');R(x-7,-152,17,2,'#7c6458');EB(x-3,-146,10,10,CB);EB(x-1,-144,6,6,'#7c6480')}for(let i=0;i<5;i++){cable(9,-123+i*3,146,-151+i*3,14+i*3);cable(241,-151+i*3,363,-200+i*5,8+i*4)}palo(8,-100,26);R(361,-204,4,28,'#7c6458');cable(146,-152,241,-152,2);cartel('PADARIA',311,-147,'#8c5c54');
},
piso(w,h){piedra(w,h,'#9c8890');const C=['#e07a62','#e8b458',TU,'#d88ca4','#8c7cb8','#84b078',Ke];
 mosaico(0,4,w,13,1);R(0,17,w,2,'#7c6880');mosaico(0,48,w,9,2);R(0,57,w,1,SOM);for(const a of [56,258])for(let i=0;i<10;i++){const x=rd(a+i*7.2),n=rd(a+(i+1)*7.2)-x,c=C[(i+(a>99?3:0))%7];R(x,3,n,10,c);R(x,3,n,2,lt(c,.35));R(x,3,1,14,lt(c,.3));R(x,12,n,1,dk(c,.3))}borde(w,'#f4e4c4','#b49c9c')},
vivo(w,t){
 // dos vecinos suben la heladera: un, dos, ¡arriba!
 const k=fl(t*2)%4,s=k===1||k===2?1:0;pose('hel'+k,64,62,30,54,92,-20,()=>{
  per(17,-12,{d:-1,s:Kk,t:AM,b:Kp,paso:s,m:[[8,-12-s*2],[8,-8-s*2]]});per(-19,8,{d:1,s:Kr,t:Kg,b:'#4f7c7c',gorra:Kd,paso:s,m:[[8,-12-s*2],[8,-7-s*2]]});
  g.translate(0,-s*2);PG([[-12,-10],[4,-22],[13,-7],[-3,6]],'#c4d0d4');g.translate(0,-1);R(-9,-27,17,29,'#e8ece4');R(-9,-27,2,29,'#fffaf0');R(6,-27,2,29,'#b0bcc4');R(-9,-17,17,1,'#98a8b4');R(-6,-23,1,5,'#8494a4');R(-6,-14,1,7,'#8494a4');R(1,-24,3,3,'#d8604c');R(0,-12,4,4,Kc);R(-9,-8,17,2,'#b07c50');R(-9,1,17,1,'#8494a4');
  if(k===2){P(-24,-22+8,'#a8e0f0');P(11,-37,'#a8e0f0');P(24,-37,'#a8e0f0')}});
 // los chicos bajan con la bolsa de naranjas
 const q=fl(t*3)%2;pose('bol'+q,44,40,20,34,290,-56-q,()=>{nene(9,-8,{d:-1,t:TU,paso:q,m:[[6,-7]]});nene(-10,4,{d:-1,s:Kr,t:Ki,paso:1-q,m:[[-5,-7]]});EB(-6,-15,12,13,Kb);EB(-5,-13,10,10,'#f0a850');for(const [a,b] of [[-3,-11],[1,-12],[-1,-8],[3,-8]])EB(a,b,3,3,'#e08838');R(-4,-17,8,3,Kb)});
 // la gallina y los pollitos en fila
 const p=fl(t*2.2)%4;pose('gal'+p,58,18,4,16,148,-40,()=>{const a=p===1?3:0;EB(3,-11,13,9,'#a86c50');PG([[12,-9],[17,-15],[17,-6]],'#7c5048');EB(0,-14+a,7,8,'#a86c50');R(1,-16+a,4,2,Kg);R(-2,-11+a,2,2,AM);P(1,-12+a,INK);R(7,-2,1,2,AM);R(11,-2,1,2,AM);for(let i=0;i<4;i++){const x=23+i*8,v=(p+i)%2;EB(x,-6-v,6,5,'#e8cc70');EB(x-2,-8-v,4,4,'#e8cc70');P(x-1,-7-v,INK);P(x-3,-6-v,'#d88848');R(x+2,-1-v,1,1+v,'#d88848')}});
 soga('ea',206,-154,32,3,[['r',3,Kc],['t',15,Kd]],t);soga('eb',86,-104,56,4,[['m',4,CO],['m',9,CO],['p',17,Ke],['r',30,TU],['r',43,Kd]],t);
},
piezas:[{x:334,pl:[[0,33,32],[34,63,54]],f:()=>S(64,54,()=>{
 // puesto de jugos y la terracita de al lado
 R(2,27,31,27,'#7c4c50');R(2,27,31,8,'#54304c');for(let i=0;i<8;i++){R(i*4+1,26,4,7,i%2?Ka:'#3fae7a');R(i*4+2,33,2,1,i%2?Ka:'#3fae7a')}R(0,22,34,2,Ka);R(0,24,34,3,'#b87c48');
 for(const [x,c] of [[5,'#ff9a2e'],[13,'#e8455a'],[21,'#8ada5a']]){R(x,35,5,6,'#e8f4f4');R(x,37,5,4,c);R(x+2,33,1,2,'#fff')}R(0,41,34,3,'#e0a860');R(1,44,32,10,'#f0b84a');R(1,44,32,1,'#c88c40');txt('SUCOS',17,47,'#8a2c48',1,.5);
 R(35,5,28,49,'#e08aa0');R(35,5,2,49,'#ffb8c0');R(60,5,3,49,'#b05c80');R(40,12,17,14,Ka);R(42,14,13,10,Ks);L(43,22,50,15,'#9cd0e0');R(48,14,1,10,Ka);R(39,26,19,2,HOC);for(let i=0;i<4;i++)for(let j=0;j<4;j++){R(41+i*4,33+j*5,3,4,'#b05c80');P(42+i*4,34+j*5,'#5c3458')}
 R(34,0,30,2,Ka);R(34,2,30,4,'#b8aca0');R(34,5,30,1,'#7c6c74')})}],
obst:[
 {b:'st',x:176,f:()=>S(20,13,()=>{for(const [x,y,c] of [[1,1,'#ff9a2e'],[6,0,'#ffcf42'],[11,1,Kj],[15,2,'#7ad04a'],[4,3,Kj],[9,3,'#ff9a2e']])EB(x,y,5,5,c);P(2,2,'#fff4d8');P(12,2,'#fff4d8');R(0,5,20,8,'#c8843c');R(0,5,20,1,'#f0b868');R(0,9,20,1,'#7c4830');for(const x of [0,9,18])R(x,5,2,8,'#e8a858')})},
 {b:'wk',n:2,fps:6,v:28,x:226,f:i=>S(21,16,()=>{const C='#f0a040',O='#c07028';EB(5,5,14,7,C);EB(0,1,9,8,C);R(0,5,3,3,'#ffe0a8');P(0,5,INK);P(4,4,INK);PG([[5,1],[9,1],[8,7]],O);L(18,6,20,1+i,C,2);R(7,9,8,2,'#ffe0a8');R(6,8,4,2,Kj);for(const x of i?[5,9,14,17]:[7,8,15,16])R(x,11,2,5,x%2?C:O)})},
 {b:'rl',n:8,fps:13,v:36,x:36,f:i=>rueda(16,i,(x,y,r,l)=>{if(abs(x)>.8)return'#e8f0a0';const m=y/Math.sqrt(max(.05,1-x*x)),c=abs(m)<.16||abs(m)>.48&&abs(m)<.8;return c?(l<-.5?'#3c9c50':'#1c6c3c'):l<-.5?'#a8f078':'#62cc54'})}]};
/* ---------- las terrazas de la ropa: la sábana con sombras, la abuela y el loro ---------- */
RIO.esc.ropa={w:380,perfil:[[104,22,38,4],[342,24,38,4]],
fondo(w){for(const [x,a,t,c] of [[-24,44,-78,RO],[24,40,-94,AM],[66,42,-84,VE],[112,40,-112,LI],[156,44,-100,CO],[204,40,-118,TU],[248,40,-106,AM],[292,44,-124,RO],[340,44,-136,VE]])lejosC(x,a,t,0,c);
 // casa celeste con pileta en la terraza
 casa(-24,72,-62,0,'#6ca4b8');vent(-14,-50,18,17,1);puerta(20,0,Kg);lata(-16,0,1);lata(-6,0,3);tanque(-20,-66);
 EB(2,-76,40,8,'#4f8cb0');R(2,-73,40,7,'#d87e88');R(2,-70,40,2,'#f0dcb0');EB(3,-76,38,6,'#a0d8e0');EB(15,-86,13,12,'#c8935c');PG([[15,-84],[13,-78],[18,-80]],Kf);PG([[27,-84],[30,-78],[25,-80]],Kf);R(16,-82,5,3,INK);R(22,-82,5,3,INK);R(16,-82,11,1,INK);R(20,-78,3,2,INK);EB(30,-79,8,5,CO);
 casa(50,70,-44,0,CO);vent(58,-34,16,17,3);vent(84,-34,18,17,2);barrote(108,-48);antena(114,-48,30);
 casa(122,60,-74,0,LA,'l');vent(132,-62,16,17,0);vent(156,-62,16,17,3);
 casa(184,72,-92,0,VE);vent(194,-80,14,17,1);vent(232,-80,14,17,0);
 casa(258,66,-84,0,LI);vent(268,-74,14,14,3);vent(294,-74,16,14,1);tanque(260,-88);tanque(277,-88);plato(298,-88);
 casa(326,78,-108,0,AM);vent(336,-96,18,17,3);vent(336,-70,18,14,2);tanque(382,-112);
 // palos de las sogas
 for(const [x,a,b] of [[56,-48,-96],[118,-48,-131],[186,-96,-140],[252,-96,-144],[306,-88,-146],[354,-112,-150]]){R(x,b,2,a-b,Kf);R(x,b,1,a-b,Kl);R(x-3,b+2,8,2,Kf)}
},
piso(w,h){piedra(w,h,'#a89488');ladrillo(0,20,w,18,'#a87060');R(0,18,w,3,HOR);R(0,18,w,1,HOC);R(0,38,w,3,HOR);for(let x=26;x<w;x+=74){R(x,18,5,23,HOR);R(x,18,1,23,HOC)}for(let x=18;x<w;x+=53){EB(x,3,11,5,Ko);R(x+4,7,2,4,Ko)}borde(w)},
vivo(w,t){
 // sombra de gato bailando samba detrás de la sábana
 const f=fl(t*4)%4,u=fl(t*2.4)%2;pose('sab'+f,68,54,2,4,187,-137,()=>{cable(0,0,66,0,4,Kb);for(let x=0;x<50;x++){const h=42+rd(1.6*sin(x*.3+f*PI/2)),q=sin(x*.3+f*PI/2);R(8+x,3,1,h,q>.6?'#fffaf0':q<-.6?'#dccccc':'#f4e8dc')}R(8,40,50,2,'#d592a4');for(const x of [9,32,55])R(x,1,2,4,CO);
  const N='#a890a8',b=[0,2,0,-2][f],a=f%2;g.translate(33+b,-a);EB(-7,8,14,11,N);PG([[-7,12],[-6,4],[-1,9]],N);PG([[7,12],[6,4],[1,9]],N);EB(-6-b/2,17,12,15,N);TL([[-4,21],[-11,f>1?16:24],[-13,f>1?10:19]],N,3);TL([[4,21],[11,f>1?24:16],[13,f>1?19:10]],N,3);TL([[-3,30],[-5-b,38+a]],N,4);TL([[3,30],[5-b,38+a]],N,4);TL([[-4,28],[-13,30],[-15,24]],N,2)});
 // la abuela tiende con el canasto al lado
 pose('abu'+u,30,34,14,30,158,-78,()=>{R(-13,-5,9,5,'#c8935c');R(-13,-5,9,1,'#ecc890');EB(-12,-8,7,4,LI);per(0,0,{s:Kr,t:TU,fal:LI,del:Kb,pelo:'#dcd4d8',rod:1,m:[[7,-21-u],[4,-20-u]]})});
 soga('ra',119,-107,68,3,[['t',4,CO],['m',18,Kd],['m',23,Kd],['r',44,Kc],['p',56,Ke]],t);
 soga('rb',57,-93,62,5,[['v',5,'#d592a4'],['p',18,Ke],['r',30,Kd],['r',42,'#84b078'],['m',54,CO]],t);
 soga('rc',253,-141,54,5,[['r',4,Kc],['r',16,TU],['t',28,CO],['p',42,'#8878b0']],t);
 soga('rd',307,-143,48,4,[['s',4,'#a8c8d8'],['r',29,Ki],['m',40,Kc]],t);
 // el loro canta en la punta del palo
 pose('lor'+u,24,26,10,20,253,-143-u,()=>{EB(-4,-11,9,12,'#5ca45c');PG([[1,-3],[5,-5],[7,6],[4,6]],'#4c84b4');EB(-5,-15,8,8,'#6cb86a');R(-4,-15,4,2,Kc);PG([[-8,-11],[-4,-13],[-4,-8]],AM);P(-3,-12,INK);if(u){R(-9,-19,1,4,Ka);R(-9,-19,3,1,Ka);R(-10,-16,2,2,Ka)}});
},
piezas:[{x:148,abajo:1,pl:[[0,53,30],[57,121,54],[126,183,32]],f:()=>S(184,54,()=>{
 const tapa=(x,y,w)=>{R(x,y,w,2,Ka);R(x,y+2,w,3,'#b8aca0');R(x,y+5,w,1,'#7c6c74')},hueco=(x,y,w,h,c)=>{R(x-2,y-2,w+4,h+2,Ka);R(x,y,w,h,c)};
 R(2,28,50,26,'#f0b84a');R(2,28,2,26,'#ffe088');R(49,28,3,26,'#c88c40');hueco(8,34,12,20,'#e8785a');R(10,37,8,6,'#a84c4c');R(17,45,2,2,Ka);hueco(28,35,16,10,Ks);L(30,43,37,36,'#9cd0e0',2);R(35,35,1,10,Ka);R(26,45,20,2,HOC);tapa(0,24,54);
 ladrillo(58,4,62,50,'#cc7c58');R(76,18,30,36,Kh);R(76,18,30,3,HOR);for(let i=0;i<4;i++)R(76+i*2,50-i*4,30-i*4,4,mix(Kh,'#c8a898',.25+i*.15));R(84,24,14,14,'#ecc890');R(74,16,2,38,HOR);R(106,16,2,38,HOR);tapa(56,0,66);
 R(128,26,54,28,'#4fb8b0');R(128,26,2,28,'#a0e8dc');R(179,26,3,28,'#2f8884');hueco(160,33,13,21,'#a88ad0');R(162,36,9,6,'#7858a8');R(162,45,2,2,Ka);R(134,42,20,3,Ka);R(135,45,18,9,HOC);for(let i=0;i<4;i++)R(142,46+i*2,9,1,'#8a7c80');R(138,34,1,5,HOC);R(138,34,4,1,HOC);R(141,35,1,7,'#a8e4f8');tapa(126,22,58);
 L(40,24,57,1,Kl,2);L(46,24,63,1,Kf,2);for(let i=0;i<5;i++)R(42+i*3.2,20-i*4.4,7,1,'#f0c890');L(118,2,132,22,Kl,2)})}],
obst:[
 {b:'hg',x:70,y:[7,7],n:2,fps:3,f:i=>S(23,56,()=>{g.translate(2,0);PG([[9,0],[18,8],[9,19],[0,8]],Kj);PG([[9,0],[9,19],[0,8]],'#59d0ff');R(0,8,19,1,Ka);R(9,0,1,37,Ka);R(6+i,22,3,3,Kn);R(10+i,24,3,3,Kj);R(7-i,29,3,3,'#59d0ff');g.translate(0,-44);PG([[9,81],[10,81],[17,86],[2,86]],'#8a5a3c');PG([[5,84],[14,84],[19,89],[16,93],[14,91],[14,98],[5,98],[5,91],[3,93],[0,89]],'#ffd23a');R(8,84,4,2,'#2f9a5a');R(5,96,9,2,'#2f9a5a');R(12,88,2,8,'#e09a20');R(8,89,3,4,'#2f9a5a');for(const x of [6,11])R(x,99,1,1,'#7cd8ff')})},
 {b:'wk',n:2,fps:6,v:30,x:296,f:i=>S(21,16,()=>{const C='#8c84b8',O='#54487c';EB(5,6,14,7,C);EB(0,2,10,9,C);PG([[0,5],[1,0],[4,3]],C);PG([[5,3],[8,0],[9,5]],C);for(const x of [9,12,15])R(x,6,1,4,O);R(1,5,2,3,'#ffe94d');R(5,5,2,3,'#ffe94d');P(1,6,INK);P(5,6,INK);R(1,8,4,2,'#fff4e8');TL([[18,8],[20,5],[19,i?1:3]],C,2);for(const x of i?[5,9,14,17]:[7,8,15,16])R(x,11,2,5,x%2?C:O)})},
 {b:'st',x:36,f:()=>S(13,14,()=>{R(0,1,13,13,'#2f7fe0');R(0,1,3,13,'#6cc0ff');R(10,1,3,13,'#1c4a98');EB(0,0,13,4,'#7cd8ff');R(3,1,6,1,'#fff');R(0,5,13,1,'#bfe8ff');R(0,10,13,1,'#bfe8ff');R(4,7,5,2,'#ffcf42')})}]};
}
{ // Río, parte C: murales de la Praça Cantão, ensayo de samba y canchita en la laje
const M={}, memo=(k,f)=>M[k]||(M[k]=f());
// pose horneada: f dibuja con origen (ox,oy) y se estampa con ese origen en (x,y)
const po=(k,w,h,ox,oy,x,y,f)=>g.drawImage(memo(k,()=>draw(w,h,()=>{g.save();g.translate(ox,oy);f();g.restore()})),rd(x)-ox,rd(y)-oy);
const TQ='#4fb8b0',AM='#f0b84a',CO='#e8785a',RO='#e08aa0',LI='#a88ad0',VE='#7ab86a',LA='#c07a58',HO='#b8aca0',SO='#6a4a6a',CR='#f4e4c4',AZ='#4a7ab8',PE='#33222c',PL='#8a6040',VI='#4a4a6e';
const atop=q=>{g.globalCompositeOperation=q?'source-atop':'source-over'};
const velo=(c='#d8d4e81e')=>{atop(1);R(-30,-320,480,400,c);atop()};
const lad=(x,y,w,h,ok)=>{for(let j=0;j*4<h;j++)for(let i=-1;i*8<w;i++){const a=max(x,x+i*8+(j%2)*4),b=min(x+w,x+i*8+(j%2)*4+8);if(b<=a||(ok&&!ok(a+4,y+j*4)))continue;const c=['#bb775a','#b16c52','#c48264','#b87256'][(i*7+j*5+70)%4],n=min(4,h-j*4);R(a,y+j*4,b-a,n,'#96604f');R(a,y+j*4,b-a-1,n-1,c);if(b-a>5)R(a+1,y+j*4+1,b-a-3,1,'#9a5a4a')}};
// gente de fondo: x centro, y pies, d hacia donde mira, m manos [[dx,dy],...]
const gen=(x,y,o)=>{const d=o.d||1,s=o.s||SKINS[2],F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,y+b,w,h,c),p=o.p||0,T=o.t||TQ,B=o.b||'#4a4a78',h=o.h||PE;
 F(-2-p,-8,3,4,B);F(1+p,-8,3,4,B);F(-2-p,-4,2,3,o.lar?B:s);F(1+p,-4,2,3,o.lar?B:s);F(-2-p,-1,3,1,'#3a2a3a');F(1+p,-1,3,1,'#3a2a3a');
 if(o.f)PG([[x-3,y-10],[x+4,y-10],[x+6,y-3],[x-5,y-3]],T);
 F(-3,-14,7,6,T);F(-3,-14,1,6,dk(T,.2));if(o.r)F(-3,-12,7,1,o.r);
 F(-3,-21,7,7,s);F(-3,-21,7,2,h);F(-3,-20,2,4,h);P(d>0?x-3:x+3,y-21,h);if(o.l)F(-4,-20,2,8,h);if(o.rod)EB(x-2-(d<0?-1:0),y-25,5,5,h);
 F(1,-18,1,2,INK);F(3,-18,1,2,INK);F(2,-15,2,1,'#a84a4a');
 if(o.g){F(-3,-22,7,3,o.g);F(3,-20,3,1,dk(o.g,.25))}if(o.pj){F(-3,-23,7,3,CR);F(-3,-21,7,1,o.pj);F(-5,-20,11,1,CR)}
 for(const [a,b] of o.m||[]){L(x+d*2,y-13,x+d*a,y+b,lt(T,.12),2);R(x+d*a-(d<0?1:0),y+b,2,2,s)}};
const ven=(x,y,o={})=>{const w=13,h=14;R(x-1,y-1,w+2,h+2,CR);R(x,y,w,h,VI);R(x,y,w,2,'#353454');L(x+2,y+h-3,x+7,y+3,'#7a86a8');R(x+w-4,y+2,4,h-2,o.c||'#b88a98');
 if(o.reja)for(let i=2;i<w;i+=3)R(x+i,y,1,h,'#d8d0c8');else R(x+6,y,1,h,CR);R(x-2,y+h,w+4,2,lt(CR,.3));R(x-2,y+h+2,w+4,1,'#4a305050');
 if(o.pl)for(let i=0;i<3;i++){R(x+i*5-1,y+h-3,4,3,['#c8a04a','#a85a4a','#8a9aa8'][i]);EB(x+i*5-2,y+h-8,6,5,i%2?'#5a9a5a':'#6aae5e');P(x+i*5,y+h-7,'#e88aa0')}};
const pue=(x,y,c,w=14)=>{R(x-1,y-31,w+2,31,CR);R(x,y-30,w,30,dk(c,.15));R(x+2,y-28,w-4,11,c);R(x+2,y-14,w-4,11,c);R(x+w-3,y-16,1,2,GOLD);R(x-2,y-1,w+4,2,HO)};
const tan=(x,y)=>{R(x+1,y-3,4,3,LA);R(x+13,y-3,4,3,LA);PG([[x,y-14],[x+18,y-14],[x+16,y-3],[x+2,y-3]],'#4a86bc');R(x+1,y-12,3,8,'#78aad4');R(x+13,y-12,3,8,'#3a6a9c');R(x+1,y-9,16,1,'#3a6a9c');EB(x-1,y-18,20,6,'#6a9ecc');EB(x+3,y-18,11,3,'#8ab8dc')};
const losa=(x,y,w)=>{R(x-2,y,w+4,4,HO);R(x-2,y,w+4,1,'#d8ccbc');R(x-2,y+4,w+4,2,'#4a305058')};
const cab=(x0,y0,x1,y1,s,c='#3c3048')=>{const a=[];for(let i=0;i<=12;i++){const u=i/12;a.push([rd(x0+(x1-x0)*u),rd(y0+(y1-y0)*u+4*s*u*(1-u))])}TL(a,c,1)};
const ant=(x,y,d=1)=>{R(x,y-7,1,7,'#7a748a');EB(x-4,y-14,9,9,'#c8c4d0');EB(x-4+d,y-13,7,7,'#a8a4b8');L(x,y-10,x+d*5,y-13,'#6a6478')};
const LO='#c8c4d4',lata=(x,y,c)=>{R(x,y-7,7,7,'#a8a4b4');R(x,y-7,2,7,'#d0ccd8');R(x-1,y-8,9,2,c);R(x+4,y-7,2,4,c);R(x+1,y-4,5,2,lt(c,.3))};
const poste=(x,y,h)=>{R(x,y-h,4,h,'#9a90a0');R(x,y-h,1,h,'#bab0ba');R(x-9,y-h+5,22,2,'#6a5a64');for(const i of[-8,-2,5,11])R(x+i,y-h+2,2,3,'#c8bcc8');R(x+4,y-h+13,8,11,'#7a7a90');R(x+4,y-h+13,8,2,'#a0a0b4');for(const [a,b,q,n] of[[-8,7,7,5],[-3,9,6,6],[-9,11,8,5]]){L(x+a,y-h+b,x+a+q,y-h+b+2,'#3c3048');L(x+a+q,y-h+b+2,x+a+q-3,y-h+b+n,'#3c3048');L(x+a+q-3,y-h+b+n,x+a,y-h+b,'#3c3048')}};
const mac=(x,y,c,k=0)=>{R(x,y-6,7,6,c);R(x,y-6,7,1,lt(c,.35));if(k)for(const i of[-4,-1,2,5])L(x+3,y-7,x+3+i,y-15+abs(i-1),'#4f9058',2);else{EB(x-2,y-14,11,9,'#5a9a5a');EB(x,y-13,5,4,'#7ab86a');P(x+6,y-10,RO);P(x+1,y-9,RO)}};
// gato sentado de perfil (mira a la derecha), con las patas pintadas
const gato=(c,k)=>{L(-5,-2,-9,-4-k*2,c,2);R(-9,-7-k*2,2,3,c);EB(-6,-9,10,9,c);R(0,-6,2,6,c);R(3,-5,2,5,c);EB(-1,-15,9,8,c);P(0,-16,c);R(0,-15,2,1,c);P(6,-16,c);R(5,-15,2,1,c);R(3,-12,1,2,INK);R(6,-12,1,2,INK);P(5,-10,'#e0787a');R(-4,-8,1,4,dk(c,.2));R(-2,-9,1,4,dk(c,.2));R(-5,-1,3,1,CO);R(0,-1,2,1,AM);R(3,-1,3,1,TQ)};
const perroD=()=>{const c='#c88a4a';EB(-11,-7,20,7,c);EB(-9,-7,14,3,'#dca868');EB(6,-8,8,7,c);R(12,-4,4,3,'#dca868');P(15,-4,INK);R(7,-7,2,4,'#8a5430');R(10,-5,2,1,INK);L(-11,-3,-15,-1,c,2)};
// lo que rueda: 8 octavos de vuelta hacia la izquierda, con dibujo asimétrico para que se note el giro
const rueda=(r,q,f)=>S(r*2+1,r*2+1,()=>EB(0,0,r*2+1,r*2+1,(i,j)=>{const x=i-r,y=j-r,a=q*PI/4,u=rd(x*cos(a)-y*sin(a)),v=rd(x*sin(a)+y*cos(a));return f(u,v,x*x+y*y)}));

/* ===== murales: la Praça Cantão, con las franjas de colores que saltan de casa en casa ===== */
const FOCO=[172,14],GAJOS=[[10,LI],[7,CR],[12,TQ],[5,AM],[13,CO],[9,VE],[6,CR],[12,RO],[10,AZ],[6,AM],[13,TQ],[9,CO],[5,CR],[12,LI],[8,VE],[7,AM],[11,RO],[9,TQ],[7,CR],[9,CO]];
RIO.esc.murales={w:380,perfil:[[130,56,96,4]],
fondo(w){const C=[[-2,60,-94],[58,72,-136],[130,50,-112],[190,64,-178],[254,62,-148],[316,65,-186]];
 for(const [x,a,y] of C)R(x,y,a,8-y,HO);R(180,-92,12,100,HO);
 atop(1);let a=PI;for(const [n,c] of GAJOS){const b=a-n*PI/180,p=q=>[FOCO[0]+420*cos(q),FOCO[1]-420*sin(q)];PG([FOCO,p(a),p(b)],c);const m=a-(a-b)*.72;PG([FOCO,p(m),p(m-.012)],lt(c,.5));a=b}atop();
 const sinPintar=(x,y)=>x>322&&Math.atan2(14-y,x-FOCO[0])<.72+sin(y*.7)*.02;lad(318,-186,64,136,sinPintar);
 for(let q=.2;q<.72;q+=.17)for(let i=155;i<290;i+=5){const x=FOCO[0]+i*cos(q),y=FOCO[1]-i*sin(q);if(x>324&&x<380&&sinPintar(x,y))R(x,y,3,1,CR)}
 C.forEach(([x,a,y],i)=>{R(x+a-6,y,6,8-y,'#4a305034');R(x,y,2,8-y,'#fff4d850');for(let j=y+42;j<-40-(x>180?40:0);j+=40){R(x,j,a,2,'#4a305040');R(x,j-1,a,1,'#fff4d860')}losa(x,y-3,a)});
 R(180,-90,10,96,'#4a305060');
 // casa 1: bazar
 R(4,-46,50,9,'#3f5a8a');txt('BAZAR',29,-44,CR,1,.5);for(let i=0;i<10;i++)R(4+i*5,-37,5,5+(i%2),i%2?CR:CO);R(8,-31,24,20,VI);R(7,-11,26,2,CR);for(let i=0;i<6;i++){const c=[AM,CO,TQ,RO,VE,LI][i];i%2?EB(9+i*4,-17,4,5,c):R(9+i*4,-18,3,6,c)}R(8,-22,24,1,CR);for(let i=0;i<5;i++)R(10+i*5,-26,3,4,[RO,AZ,AM,VE,CO][i]);pue(38,0,TQ,13);
 ven(8,-80,{pl:1});ven(34,-80,{reja:1,c:AM});tan(6,-97);ant(48,-97);
 // casa 2
 ven(66,-122,{c:TQ});ven(108,-122,{reja:1});ven(110,-82,{pl:1,c:AM});ven(66,-82,{c:CO});pue(113,0,CO,13);ven(64,-34,{reja:1});mac(82,0,'#c8a04a',1);mac(128,-139,'#a85a4a');mac(62,-139,'#8a9aa8',1);tan(92,-139);
 // casa 3, sobre la escalera
 ven(136,-98,{c:LI});ven(158,-98,{pl:1});ven(140,-62,{reja:1});ant(170,-115,-1);
 // casa 4: salon
 R(196,-105,50,11,'#8a4a78');txt('SALÃO',221,-101,CR,1,.5);R(200,-91,22,21,VI);EB(205,-88,9,11,'#a8c8d8');R(214,-86,5,14,'#e0b8a0');R(199,-70,24,2,CR);pue(228,-56,LI,13);ven(198,-134,{pl:1,c:AM});ven(226,-134,{c:RO});ven(198,-168,{c:TQ});ven(226,-168,{reja:1});ant(200,-181);tan(226,-181);
 // casa 5
 ven(262,-136,{c:VE});ven(290,-136,{reja:1});ven(264,-98,{c:RO,pl:1});pue(292,-56,AM,13);mac(258,-151,'#c8a04a');
 // casa 6, a medio pintar, con el andamio
 ven(330,-174,{c:AM});ven(356,-174,{});ven(358,-130,{reja:1});tan(330,-189);
 for(const x of[302,328,354]){R(x,-140,2,84,'#8a8ea8');R(x,-140,1,84,'#b8bcd0')}for(const y of[-88,-120]){R(299,y,60,3,'#a8784e');R(299,y,60,1,'#d0a474')}L(304,-88,328,-56,'#8a8ea8');L(330,-120,354,-88,'#8a8ea8');lata(342,-120,CO);lata(306,-88,TQ);
 // escalera de pintor contra la casa 2
 for(const x of[98,106])L(x,0,x+3,-86,PL,2);for(let i=1;i<17;i++)R(99+i/5,-i*5,9,1,'#b88a5a');
 // baranda de la escalinata y tachos
 for(let i=0;i<=8;i++){const x=134+i*12,y=-perfilE(this,x+1);R(x,y-15,2,15,'#6a7a9a')}for(let i=0;i<2;i++)L(134,-16+i*7,230,-72+i*7,'#7a8aaa',2);
 poste(247,-56,104);cab(2,-97,245,-154,8);cab(50,-104,245,-157,14);cab(249,-154,318,-178,7);cab(249,-152,318,-168,11);R(317,-182,3,20,'#6a5a64');
 PG([[58,-131],[64,-139],[70,-131],[64,-122]],CO);PG([[58,-131],[64,-139],[64,-122]],AM);L(64,-122,60,-108,LI);L(60,-108,64,-100,LI);lata(74,0,AM);lata(104,0,CO);lata(106,-7,LI);lata(277,-56,RO);mac(254,-56,'#8a9aa8');
 velo()},
piso(w,h){R(0,0,w,h,'#a89090');R(0,0,w,3,'#f4dcb8');R(0,3,w,1,'#6a4a6a');const c=[TQ,CR,CO,AM,LI,VE,RO,AZ];
 for(let j=0;j*13+4<h;j++)for(let i=-1;i<w/22+1;i++){const x=i*22+(j%2)*11,y=4+j*13,k=min(.8,.42+j*.08);R(x,y,21,12,mix(c[(i+j*3+16)%8],'#7a5a78',k));R(x,y,21,1,mix(c[(i+j*3+16)%8],'#f4dcb8',.25));if((i+j)%3===0)R(x+5,y+5,6,1,'#5a405830')}
 for(let i=0;i<26;i++){const x=70+i*9,y=8+(i%2)*4,k=[CO,AM,TQ,RO][i%4];R(x,y+2,3,2,lt(k,.25));P(x-1,y+1,lt(k,.25));P(x+1,y,lt(k,.25));P(x+3,y+1,lt(k,.25))}
 for(const [x,k] of[[40,CO],[118,AM],[300,TQ]]){R(x,3,14,4,k);R(x+2,7,3,8,k);R(x+8,7,2,5,k);R(x+2,14,3,2,lt(k,.4))}},
vivo(w,t){const k=fl(t*2.4)%4,u=[0,1,2,1][k];
 po('mA'+u,40,44,20,38,105,-60,()=>{gen(-2,0,{d:-1,t:CR,b:AZ,g:AM,lar:1,s:SKINS[3],m:[[9,-12-u*5]]});L(-11,-12-u*5,-13,-18-u*5,PL);R(-17,-21-u*5,9,4,CO);R(-17,-21-u*5,9,1,'#f4a88a')});
 po('mB'+u,40,44,20,38,316,-120,()=>{gen(0,0,{t:RO,b:'#5a5a88',l:1,s:SKINS[2],lar:1,m:[[8,-12-u*4]]});L(9,-12-u*4,11,-18-u*4,PL);R(8,-22-u*4,9,4,TQ);R(8,-22-u*4,9,1,'#9ae0d0')});
 const q=[2,1,0,1][k];po('mC'+q,40,44,20,38,344,-88,()=>{gen(0,0,{d:-1,t:VE,b:'#6a4a6a',g:CR,s:SKINS[5],lar:1,m:[[8,-10-q*4]]});L(-9,-10-q*4,-11,-16-q*4,PL);R(-17,-20-q*4,9,4,AM);R(-17,-20-q*4,9,1,CR)});
 po('mN'+(k&1),30,30,14,26,289,-56,()=>{gen(0,0,{t:AM,b:CO,f:1,rod:1,s:SKINS[3],m:[[8,-13-(k&1)*2]]});R(8,-16-(k&1)*2,3,2,LI)});
 po('mG'+(k>>1),30,24,14,20,266,-56,()=>gato('#8d86a6',k>>1));po('mP',36,14,18,11,154,-139+27,perroD);
 // ropa tendida entre lajes
 const r=fl(t*3)%2;po('mR'+r,64,24,2,2,257,-168,()=>{L(0,0,58,0,'#d8ccd8');for(const x of[-1,58])R(x,-1,1,18,'#8a7a80');[CO,CR,TQ,AM,RO].forEach((c,i)=>{const x=3+i*11,z=(i+r)%2;R(x,1,7,9,c);R(x+z,8,7,4,c);R(x+5+z,2,2,9,dk(c,.12));P(x+1,0,INK);P(x+6,0,INK)})});
},
piezas:[{x:18,abajo:1,f:()=>S(74,58,(w,h)=>{const T='#e8a83a',Z='#f4d070',t=(x,y,a)=>{R(x,y,a,4,'#a86a40');R(x,y,a,1,CREAM);for(let i=x+9;i<x+a;i+=14)R(i,y+1,1,3,'#7a4830')};
 for(const x of[2,35,69]){const y=x<30?28:4;R(x,y,3,h-y,T);R(x,y,1,h-y,Z)}L(37,7,69,27,'#c8862a',2);L(69,7,37,27,'#c8862a',2);t(0,26,w);t(32,2,42);R(1,h-2,5,2,INK);R(34,h-2,5,2,INK);R(68,h-2,5,2,INK);
 R(8,30,4,2,'#ff6a8a');R(9,32,1,2,'#ff6a8a');R(20,30,5,1,'#3fd0c0');R(53,6,1,4,INK);R(49,10,9,8,'#dcd8e6');R(49,10,2,8,'#fff');R(48,9,11,2,'#ff6a8a');R(54,11,2,5,'#ff6a8a')}),pl:[[0,74,32],[32,74,56]]}],
obst:[{b:'st',x:112,f:()=>S(14,14,()=>{R(1,3,12,11,'#d8d4e4');R(1,3,3,11,'#fff');R(10,3,3,11,'#a8a4bc');R(0,1,14,3,'#ff4a5a');R(2,0,10,1,'#ff9a9a');R(4,4,3,5,'#ff4a5a');R(5,9,1,2,'#ff4a5a');R(9,4,2,3,'#ff4a5a');R(2,10,10,2,'#3f8ae0')})},
 {b:'rl',x:300,n:8,v:32,fps:13,f:q=>rueda(7,q,(u,v,r)=>r>38?'#e8e4f0':r>28?'#8a86a4':v<-1&&u<2?'#ff4a8a':u>1&&v<2?'#ffd23a':u*u+v*v<3?'#fff':'#2ac0d0')},
 {b:'hg',x:246,y:[7,7],n:2,fps:6,f:k=>S(24,37,()=>{ // un tucán que se lleva las zapatillas del cable
  EB(6,8,12,9,'#2b2440');EB(5,3,9,9,'#2b2440');EB(5,6,6,6,'#fff');R(6,5,2,2,'#59d0ff');P(6,5,INK);PG([[6,6],[0,6],[-1,10],[1,11],[6,9]],'#ff9a2a');R(-0,9,2,2,'#2b2440');L(16,14,22,17,'#2b2440',3);R(15,16,3,1,'#ff5a5a');
  k?PG([[9,10],[16,10],[21,18],[14,17]],'#5a4a8a'):PG([[9,11],[16,11],[23,2],[15,3]],'#5a4a8a');
  L(9,17,6,28,CREAM);L(12,17,17,27,CREAM);R(8,16,5,2,'#59a8ff');for(const [x,y,c] of[[2,27,'#ff4a5a'],[13,27,'#ff4a5a']]){R(x+3,y,5,5,c);R(x,y+4,8,4,c);R(x,y+8,9,2,'#fff');R(x+3,y+2,2,1,'#fff');R(x+2,y+4,2,1,'#fff')}})}]};

/* ===== samba: el ensayo de la batería en la cancha techada ===== */
// instrumentos y su golpe (k 0/1); el músico mira a la izquierda, hacia la nena que dirige
const MUS=['surdo','cuica','tamborim','pandeiro','caixa','agogo','chocalho'];
const musico=(n,k)=>{const o={d:-1,lar:1,b:'#f0e8dc',t:n%2?TQ:AM,r:n%2?AM:TQ,s:SKINS[[3,2,5,1,3,2,5][n]],pj:n%2?AM:TQ,l:n===2||n===6},c=MUS[n],H='#e8dcc8';
 if(c==='surdo'){gen(0,-k,{...o,m:[[8,-6]]});R(-13,-15,15,13,CO);R(-13,-15,3,13,'#f0a088');R(-1,-15,3,13,'#b85a48');for(let i=0;i<4;i++)L(-13+i*4,-13,-11+i*4,-4,CR);EB(-13,-18,15,5,H);R(-13,-3,15,2,LO);R(-13,-14,15,1,LO);L(2,-13,-3,k?-19:-27,PL,1);EB(-7,k?-22:-31,6,6,'#fff4e4')}
 if(c==='cuica'){gen(0,-k,o);EB(-9,-13,8,10,H);R(-6,-13,9,10,LO);R(-6,-13,9,2,'#ece8f0');R(-2,-13,1,10,'#98a');EB(1,-13,5,10,'#a8a4b8');L(-3,-10,(k?6:10),-8,o.t,2);R(k?6:10,-9,2,2,o.s)}
 if(c==='tamborim'){gen(0,-k,{...o,m:[[7,-19],[5,-13]]});EB(-13,-26,9,8,'#a84a5a');EB(-12,-25,7,6,H);L(-4,-13,-9,k?-19:-12,'#fff4e4')}
 if(c==='pandeiro'){gen(0,-k,{...o,m:[[7,k?-15:-18]]});const y=k?-24:-28;EB(-15,y,12,12,'#a86a40');EB(-13,y+2,8,8,H);for(const [a,b] of[[-15,5],[-4,5],[-10,0],[-10,11]])R(a,y+b,2,1,'#fff8c8');L(2,-13,k?-3:-6,-15,o.t,2)}
 if(c==='caixa'){gen(0,-k,o);R(-12,-11,12,7,LO);R(-12,-11,12,1,'#fff');R(-12,-5,12,1,'#8a86a0');EB(-12,-13,12,4,H);L(-1,-13,-9,k?-12:-19,'#a87048');L(3,-13,-4,k?-19:-12,'#a87048')}
 if(c==='agogo'){gen(0,-k,{...o,m:[[8,-14]]});PG([[-9,-16],[-16,-21],[-14,-25]],'#e8c050');PG([[-9,-15],[-15,-14],[-14,-10]],'#c89a38');L(1,-13,-8,k?-18:-10,'#a87048')}
 if(c==='chocalho'){const y=k?-29:-26;gen(0,-k,{...o,m:[[7,y+6],[-5,y+6]]});R(-9,y,17,7,'#8a86a0');for(let i=0;i<4;i++){EB(-8+i*4,y+1+(i+k)%2,3,5,'#fff0b0')}}};
// bailarina con abanico de plumas
const pasista=(c,c2,s,k)=>{c=mix(c,'#7c5488',.25);c2=mix(c2,'#7c5488',.25);for(let i=0;i<11;i++){const a=PI*(1.1-i*.12)+(k-1)*.06,n=19+(i%2)*4,x=n*cos(a),y=-15-n*sin(a),e=i%2?c2:c;PG([[0,-13],[x-4*sin(a),y-4*cos(a)],[x+4*sin(a),y+4*cos(a)]],e);EB(x-3,y-3,7,7,e);EB(x-1,y-1,3,3,lt(e,.6));L(0,-14,x,y,dk(e,.14))}
 const q=k-1;R(-3-q,-8,2,7,s);R(2-q*2,-8,2,7,s);R(-3-q,-3,3,3,GOLD);R(2-q*2,-3,3,3,GOLD);R(-3+q,-14,7,6,s);R(-3+q,-14,7,3,GOLD);PG([[-4,-10],[4,-10],[7,-5],[-7,-5]],c);for(let i=0;i<4;i++)P(-5+i*3,-5,GOLD);
 L(-3,-13,-9,-15-q*4,s,2);L(3,-13,9,-15+q*4,s,2);R(-11,-16-q*4,2,3,GOLD);R(10,-16+q*4,2,3,GOLD);EB(-3+q,-22,7,7,s);R(-3+q,-22,7,2,PE);P(-1+q,-18,INK);P(2+q,-18,INK);R(q,-16,2,1,'#fff');R(-4+q,-23,9,2,GOLD);for(let i=0;i<5;i++)L(q,-23,q-6+i*3,-31+abs(i-2)*2,i%2?c2:c,2);P(q,-22,'#fff')};
RIO.esc.samba={w:380,perfil:[[76,48,80,4]],
fondo(w){const F=-48;
 // esquina de jugos y pared que acompaña la escalera
 R(-2,-104,74,112,'#e2a0a8');R(66,-104,6,112,'#4a305034');R(-2,-66,74,2,'#4a305040');losa(-2,-107,74);ven(8,-96,{c:TQ,pl:1});ven(48,-96,{reja:1});tan(18,-107);ant(56,-107);R(4,-73,60,11,'#4a8a5a');R(4,-73,60,1,VE);txt('SUCOS',34,-70,CR,1,.5);EB(8,-72,8,8,'#f0a040');EB(52,-72,8,8,'#d86a5a');R(4,-56,60,56,'#c8808e');
 PG([[72,8],[72,-52],[156,-100],[156,8]],'#7a9ab8');for(let i=0;i<7;i++){const x=76+i*12,y=-perfilE(this,x+4);EB(x,y-38,11,11,['#f0c860',CO,VE][i%3]);EB(x+2,y-36,7,7,CR);if(i%2)gen(x+2,-perfilE(this,x+2),{t:[RO,AM,VE][i>>1],s:SKINS[[3,1,5][i>>1]],l:i===3,m:[[7,-20],[-6,-20]]})}L(72,-53,156,-101,CR,2);
 // fondo de la cancha: pared pintada con el sol, y arriba abierto
 g.drawImage(draw(224,80,()=>{R(0,0,224,80,'#7c5488');for(let i=0;i<13;i++){const a=PI*i/12,b=a+PI/24;PG([[94,50],[94+150*cos(a),50-150*sin(a)],[94+150*cos(b),50-150*sin(b)]],'#8a5e92')}EB(44,0,100,100,'#a85a80');EB(51,7,86,86,'#bc6a84');txt('SAMBA',95,14,'#6a3058',4,.5);txt('SAMBA',94,13,CR,4,.5)}),158,F-72);R(156,F-73,226,3,CR);R(156,F-6,226,8,'#6a4470');
 for(let i=0;i<10;i++){const x=164+i*23;if(x>196&&x<306)continue;R(x,F-52,9,9,i%2?TQ:CO);R(x+2,F-50,5,5,CR);}
 // tarimas
 R(200,F-13,106,13,'#8a5a48');R(200,F-13,106,2,'#d8a878');for(let i=0;i<9;i++)R(204+i*12,F-9,8,7,'#74483c');
 // columnas y techo de chapa curvo con cerchas
 for(const x of[158,374]){R(x,F-88,5,92,VE);R(x,F-88,2,92,'#a8d08a');R(x-2,F-4,9,6,HO);for(let i=0;i<3;i++)R(x,F-24-i*22,5,4,RO)}
 const cy=x=>F-90-22*sin((x-148)/240*PI);for(let x=148;x<388;x++){const y=rd(cy(x)),q=x%6;R(x,y-9,1,9,q<2?'#c8ccd8':q<4?'#a4a8bc':'#8a8ea6');R(x,y-10,1,1,'#ece8f0');P(x,y,'#5a5a78')}R(150,F-90,236,3,'#7a7a98');R(150,F-90,236,1,'#a8a8c0');for(let i=0;i<10;i++){const x=154+i*24;L(x,F-88,x+12,cy(x+12),'#7a7a98');L(x+12,cy(x+12),min(384,x+24),F-88,'#7a7a98')}
 // parlantes y ventiladores colgados
 for(const x of[176,346]){R(x+5,F-88,1,5,INK);R(x,F-84,12,15,'#3e3850');EB(x+2,F-78,8,8,'#6a6484');EB(x+4,F-76,4,4,'#2c2840');EB(x+4,F-83,4,4,'#6a6484')}
 poste(84,-4,120);cab(56,-114,84,-118,3);cab(88,-118,152,F-94,8);velo('#d8d4e818')},
piso(w,h){R(0,0,w,h,'#7a5a74');R(0,0,w,3,'#f4dcb8');R(0,3,w,1,SO);const A=(x,y)=>{R(x,y,8,8,'#a0707c');EB(x+1,y+1,6,6,'#b88088');R(x+3,y+3,2,2,'#7a5a74')};
 for(let j=0;j*18+5<h;j++)for(let i=-1;i<w/24+1;i++){const x=i*24+(j%2)*12,y=5+j*18;R(x,y,23,17,['#86647c','#8c687e','#806078'][(i+j+9)%3]);R(x,y,23,1,'#a07a8c');A(x+7,y+4)}
 for(let i=0;i<60;i++){const x=(i*47)%w,y=5+(i*i*7+i*3)%31;R(x,y,2,1,[AM,TQ,CO,CR,VE][i%5])}},
vivo(w,t){const F=-48,b=t*4,k=fl(b)%2,k3=[0,1,2,1][fl(b)%4],z=F-88;
 // banderines y luces
 po('sB'+(fl(t*2)%2),236,22,0,2,152,z,()=>{const v=fl(t*2)%2;for(let q=0;q<4;q++)for(let i=0;i<7;i++){const x=q*56+4+i*8,y=rd(10*sin((i+.5)/7*PI));PG([[x,y],[x+7,y],[x+3+v,y+8]],[AM,CO,TQ,RO,VE,CR][(q*7+i)%6]);R(x-1,y,9,1,'#5a4a68')}});
 for(let i=0;i<10;i++){const x=158+i*23;R(x,z-2,3,3,(i+fl(b))%3?'#c89a5a':'#fff0b0')}
 // batería: atrás sobre la tarima, adelante en el piso
 [[2,216,-13],[3,242,-13],[5,266,-13],[6,292,-13],[0,206,0],[4,230,0],[1,254,0],[0,280,0]].forEach(([n,x,y],i)=>{const q=fl(b*(n===0?1:2)+(i>5?1:0))%2;po('sM'+n+q,52,40,24,36,x,F+y,()=>musico(n,q))});
 // la nena que dirige, con silbato y batuta, arriba de un cajón
 po('sN'+k3,44,48,22,44,180,F,()=>{R(-8,-9,17,9,'#a8784e');R(-8,-9,17,1,'#d8a878');R(-8,-5,17,1,'#7a5238');gen(0,-9,{t:RO,b:CO,f:1,rod:1,s:SKINS[3],h:'#2c1c28',m:[[9,-16-k3*4],[-7,-22+k3*4]]});R(2,-24,3,1,GOLD);L(9,-25-k3*4,15,-31-k3*5,CR)});
 po('sP'+k3,72,64,36,56,318,F,()=>pasista('#d8567a','#f0b84a',SKINS[3],k3));const j=(k3+1)%3;po('sQ'+j,72,64,36,56,354,F,()=>pasista('#38a0a8','#a8d06a',SKINS[2],j));
 // la gallina que baila sobre el mostrador
 po('sG'+k,18,16,8,14,40,-107,()=>{EB(-5,-8-k,11,7,CR);PG([[4,-6-k],[8,-11],[7,-4]],CR);EB(-7,-11+k,5,6,CR);R(-6,-13+k,3,2,'#d8485a');R(-9,-8+k,2,1,AM);P(-6,-9+k,INK);R(-2,-2,1,2,AM);R(2,-2,1,2,AM)});
 for(let i=0;i<3;i++){const u=(t*.5+i/3)%1,x=200+i*42+sin(u*7+i)*4,y=F-46-u*26;R(x,y,2,2,CR);R(x+1,y-5,1,5,CR);R(x+2,y-5,2,1,CR)}},
piezas:[{x:10,f:()=>S(58,54,(w,h)=>{const caja=(x,y,a,b,c,r)=>{R(x,y,a,b,c);R(x,y,2,b,lt(c,.25));R(x+a-3,y,3,b,dk(c,.25));R(x-1,y,a+2,3,'#a86a40');R(x-1,y,a+2,1,CREAM);for(const [i,d] of r){EB(x+i,y+b/2+2-d/2,d,d,'#1f1830');EB(x+i+2,y+b/2+4-d/2,d-4,d-4,'#6a6090');EB(x+i+d/2-2,y+b/2,4,4,'#ffd23a')}};
 caja(1,24,56,30,'#e0455e',[[4,21],[31,21]]);caja(15,0,40,24,'#7a4ad0',[[4,15],[21,15]]);R(3,51,5,3,INK);R(50,51,5,3,INK)}),pl:[[0,58,30],[14,56,54]]}],
obst:[{b:'st',x:176,f:()=>S(14,15,()=>{R(1,4,12,11,'#2f9ae8');R(1,4,3,11,'#7ac8ff');R(10,4,3,11,'#1f6ab8');for(let i=0;i<3;i++){L(2+i*4,6,4+i*4,12,'#fff');L(4+i*4,12,6+i*4,6,'#fff')}EB(0,2,14,5,'#fff4d8');R(0,4,14,2,'#ffcf42');R(1,13,12,2,'#ffcf42');L(3,3,11,0,'#a85a2a',1);L(5,0,11,3,'#a85a2a',1)})},
 {b:'rl',x:300,n:8,v:32,fps:13,f:q=>rueda(7,q,(u,v,r)=>{if(r>30)return(Math.atan2(v,u)/PI*4+8.5)%2<.9?'#ffe27a':'#c8501e';return v>2?'#2fb85a':v>0?'#ffc02a':u===-2&&v===-3?'#e0455e':'#fff8e8'})},
 {b:'wk',x:356,n:2,v:24,fps:7,f:k=>S(20,20,()=>{ // el gallo de carnaval
  for(let i=0;i<5;i++)L(13,11,15+i,2+i*3-k,['#ff4a8a','#ffd23a','#2ac0d0','#ff4a8a','#ffd23a'][i],2);EB(4,8,12,9,'#fff');EB(8,10,7,5,'#dcd4ec');EB(2,5,6,9,'#fff');R(0,7,2,2,'#ffa02a');R(2,10,2,3,'#ff3a4a');P(3,7,INK);R(2,4,6,2,GOLD);L(4,3,2,0,'#ff4a8a',2);L(5,3,6,0,'#2ac0d0',2);R(6-k,16,1,3,'#ffa02a');R(11+k,16,1,3,'#ffa02a');R(4-k,19,3,1,'#ffa02a');R(9+k,19,3,1,'#ffa02a')})}]};

/* ===== cancha: el picado en la laje, con el arco pintado en la pared ===== */
const pelota=(u,v,r,O='#3a3450')=>(u<3&&u>-2&&v<1&&v>-4)||(u<-3&&v<0)||(v>3&&u<1&&u>-3)||(u>3&&v>1)?O:u<-1&&v<-3?'#ff9a3a':'#ffffff';
const arquero=k=>{const c='#c88a4a',l='#e0ae70',v=k*3;EB(-10,-10-v,21,9,c);EB(-8,-5-v,15,4,l);L(9,-8-v,16,-13-v,c,2);L(-8,-7-v,-17,-13-v,c,3);L(-6,-5-v,-16,-7-v,c,3);EB(-21,-17-v,7,7,CR);EB(-20,-10-v,7,6,CR);L(8,-4-v,14,-1-v,c,2);L(5,-3-v,10,0-v,c,2);R(-3,-10-v,8,8,CO);R(-1,-8-v,1,4,CR);R(1,-8-v,2,1,CR);R(1,-6-v,2,1,CR);R(2,-8-v,1,4,CR);
 EB(-14,-20-v,11,11,c);EB(-17,-15-v,7,5,l);R(-17,-15-v,2,2,INK);R(-12,-17-v,2,2,INK);R(-6,-19-v,3,7,'#8a5430');R(-14,-21-v,10,3,AZ);R(-18,-19-v,5,1,AZ);R(-15,-11-v,3,2,'#e8788a')};
RIO.esc.cancha={w:380,perfil:[[54,28,46,4],[262,28,46,4]],
fondo(w){const F=-28,G=-56;
 // casas de atrás, con la hinchada
 const casa=(x,a,y,c)=>{R(x,y,a,8-y,c);R(x+a-5,y,5,8-y,'#4a305034');R(x,y,2,8-y,'#fff4d840');losa(x,y-3,a)};
 casa(-2,62,-112,LI);casa(60,56,-150,AM);casa(116,60,-164,'#6fb0c0');lad(176,-146,56,150);R(226,-146,6,60,'#4a305034');losa(176,-149,56);casa(232,62,-170,RO);casa(294,87,-146,VE);
 // casa del açaí
 ven(66,-104,{c:TQ});ven(66,-66,{pl:1,c:RO});mac(74,-10,'#a85a4a',1);ven(8,-102,{pl:1,c:CO});ven(38,-102,{reja:1});tan(6,-115);ant(40,-115);R(2,-60,50,10,'#5a3a7a');txt('AÇAÍ',27,-58,CR,1,.5);for(let i=0;i<10;i++)R(2+i*5,-50,5,4+(i%2)*2,i%2?CR:'#8a5ab0');R(6,-44,28,20,VI);EB(12,-37,16,14,CR);EB(13,-39,14,8,'#5a2a5a');for(let i=0;i<4;i++)EB(14+i*3,-40,3,3,i%2?'#f0d060':'#d84a5a');R(4,-24,32,3,CR);R(4,-21,32,21,'#8a5ab0');R(4,-10,32,2,'#a88ad0');pue(39,0,CO,12);
 // pared de la cancha, con el arco y el GOL
 const x0=96,x1=276,T=F-66;R(x0,T,x1-x0,74,'#4f9a8a');R(x0,F-24,x1-x0,32,'#3f7f7a');R(x0,F-25,x1-x0,1,CR);R(x0-2,T-3,x1-x0+4,4,HO);R(x0-2,T-3,x1-x0+4,1,'#dcd0c0');for(let i=0;i<12;i++)R(x0+3+(i*53)%170,T+6+(i*31)%54,9,3,i%2?'#5aa696':'#468e80');
 txt('GOOOL',x0+5,T+9,'#2f6a6a',2);txt('GOOOL',x0+4,T+8,'#f0c860',2);
 {const x=164,a=88,b=48;R(x,F-b,a,b,'#3a746f');for(let i=6;i<a;i+=6)R(x+i,F-b,1,b,'#7ab8a8');for(let j=5;j<b;j+=6)R(x,F-b+j,a,1,'#7ab8a8');R(x-3,F-b-3,a+6,3,CR);R(x-3,F-b,3,b,CR);R(x+a,F-b,3,b,CR);for(const [i,j] of[[-3,14],[a,30],[20,-3],[58,-3]])R(x+i,F-b+j,3,3,'#4f9a8a')}
 txt('LAJE',x0+8,F-38,CR);txt('BECO',x0+34,F-38,CR);txt('3',x0+13,F-31,CR);txt('2',x0+39,F-31,CR);
 // ventanas con hinchada
 const hin=(x,y,o,c)=>{R(x-1,y-1,17,18,CR);R(x,y,15,16,VI);gen(x+7,y+23,o);R(x-2,y+16,19,10,c);R(x-2,y+16,19,2,CR)};
 hin(66,-138,{t:VE,s:SKINS[3],m:[[6,-20],[-6,-20]]},AM);hin(92,-138,{t:CR,s:SKINS[1],l:1,m:[[7,-21]]},AM);hin(124,-146,{t:AM,s:SKINS[2],g:VE},'#6fb0c0');hin(150,-146,{t:CO,s:SKINS[5],m:[[6,-20],[-6,-20]]},'#6fb0c0');hin(184,-130,{t:RO,s:SKINS[2],rod:1,h:'#b8b0b8'},'#b87256');hin(208,-130,{t:VE,s:SKINS[3]},'#b87256');hin(240,-150,{t:TQ,s:SKINS[3],m:[[6,-21]]},RO);hin(268,-150,{t:AM,s:SKINS[1],d:-1,l:1,m:[[6,-20],[-6,-20]]},RO);
 R(122,-119,46,9,VE);R(122,-119,46,1,CR);PG([[145,-119],[154,-115],[145,-111],[136,-115]],AM);R(182,-104,46,8,CR);txt('VAI LAJE!',205,-103,CO,1,.5);
 ven(302,-124,{c:AM,pl:1});ven(332,-124,{reja:1});ven(358,-124,{c:CO});pue(302,-52,TQ,13);R(301,-141,52,11,AZ);R(301,-141,52,1,CR);txt('PADARIA',327,-138,CR,1,.5);tan(354,-149);ant(310,-149);tan(80,-153);ant(250,-173);mac(128,-167,'#c8a04a',1);mac(276,-173,'#a85a4a');
 // red alta de la laje, con una pelota y una pipa enganchadas
 for(const x of[x0,(x0+x1)>>1,x1-2])R(x,T-34,2,34,'#7a8aa0');for(let i=0;i<x1-x0;i+=5)for(let j=0;j<32;j+=5){R(x0+i,T-34+j,1,3,'#f0ece055');R(x0+i,T-34+j,3,1,'#f0ece055')}R(x0,T-35,x1-x0,1,'#a8b4c4');
 EB(111,T-20,9,9,'#c8c0c8');R(114,T-18,3,3,'#6a6078');PG([[250,T-28],[256,T-20],[250,T-11],[244,T-20]],CO);PG([[250,T-28],[250,T-11],[244,T-20]],AM);L(250,T-11,255,T-3,LI);
 cab(40,-122,62,-151,6);cab(292,-172,378,-149,8);velo('#d8d4e822')},
piso(w,h){R(0,0,w,h,'#8a8078');R(0,0,w,3,'#f4e4c4');R(0,3,w,1,SO);R(0,4,w,9,'#5a9a82');R(0,12,w,1,'#3f7466');for(let i=0;i<w;i+=38)R(i,4,19,8,'#64a68c');R(100,6,162,2,CR);EB(168,4,26,8,CR);EB(171,5,20,5,'#5a9a82');
 lad(0,13,w,h-13);for(let x=30;x<w;x+=94){R(x,13,8,h-13,HO);R(x,13,2,h-13,'#d0c4b8');R(x+7,13,1,h-13,'#8a7a78')}atop(1);R(0,13,w,h-13,'#6a4a6a48');atop()},
vivo(w,t){const F=-28,u=(t*.55)%1,k=u<.12?1:0,s=sin(t*3);
 // el tiro: sale del pie del chico y el perro la ataja
 const v=min(1,u/.45),bx=u<.45?136+v*58:194-(u-.45)*105,by=u<.45?F-4-v*30-sin(v*PI)*10:F-34+max(0,(u-.45)/.55)**2*30,salta=u>.25&&u<.7;
 po('cP'+(salta?1:0),50,34,26,28,214-(salta?6:0),F-(salta?18:2)+(salta?0:rd(s)),()=>arquero(salta?1:0));
 po('cB'+fl(t*8)%4,9,9,4,4,bx,by,()=>{const q=fl(t*8)%4;EB(-4,-4,9,9,'#e4dce0');const p=[[0,-3],[-3,0],[0,3],[3,0]][q];R(p[0]-1,p[1]-1,3,3,'#6a6078');R(-1,-1,2,2,'#a8a0b0')});
 po('cN'+k,34,32,14,28,128,F,()=>{gen(0,0,{t:CO,b:CR,s:SKINS[3],r:CR,p:k?0:1,m:[[7,-9],[-6,-11]]});if(k)L(2,-6,8,-4,SKINS[3],2)});
 const c=fl(t*4)%2;po('cM'+c,30,34,14,30,108,F-c*2,()=>gen(0,0,{t:AM,b:AZ,r:VE,l:1,s:SKINS[2],p:c,m:c?[[7,-21],[-7,-21]]:[[6,-10],[-6,-10]]}));
 po('cO'+c,30,34,14,30,264,F,()=>gen(0,0,{d:-1,t:AM,b:AZ,r:VE,s:SKINS[5],p:c,m:[[7,-14-c*5]]}));
 // banderas de la hinchada
 [[106,-152,VE],[163,-159,AM],[281,-163,CO]].forEach(([x,y,q],i)=>{const m=(fl(t*4)+i)%3;po('cF'+i+m,24,26,2,6,x,y,()=>{L(0,18,0,-4,'#8a7060');for(let a=0;a<16;a++){const z=rd(sin(a/3+m*2.1)*1.6);R(a+1,-3+z,1,10,a%8<4?q:lt(q,.25))}})});
 // chico con la pipa en la laje
 po('cK',30,34,14,30,334,-149,()=>gen(0,0,{d:-1,t:CR,b:CO,s:SKINS[3],m:[[7,-18],[4,-15]]}));const px=300+s*6,py=-196+sin(t*2.1)*4;L(327,-167,px,py+6,CR);po('cX',16,34,8,8,px,py,()=>{PG([[0,-8],[7,0],[0,8],[-7,0]],TQ);PG([[0,-8],[0,8],[-7,0]],AM);L(0,8,3,14,CO);L(3,14,-1,20,CO)})},
piezas:[{x:318,f:()=>S(56,54,(w,h)=>{const b=(x,y,a,c)=>{R(x,y,a,5,c);R(x,y,a,1,CREAM);R(x,y+4,a,1,dk(c,.3));for(let i=x+6;i<x+a;i+=12)R(i,y+2,1,1,INK)};
 R(3,30,4,24,'#4a86d0');R(26,8,4,46,'#4a86d0');R(49,8,4,46,'#4a86d0');R(3,30,1,24,'#8ac0ff');R(26,8,1,46,'#8ac0ff');R(49,8,1,46,'#8ac0ff');L(30,12,48,32,'#3468a8',2);L(48,12,30,32,'#3468a8',2);L(7,34,25,50,'#3468a8',2);L(30,36,48,50,'#3468a8',2);b(0,24,56,'#ff8a3a');b(23,2,33,'#ffb03a');R(1,52,8,2,INK);R(24,52,8,2,INK);R(47,52,8,2,INK);
 R(10,31,11,8,'#3fae6a');PG([[15,32],[20,35],[15,38],[11,35]],'#ffe04a')}),pl:[[0,56,30],[23,56,52]]}],
obst:[{b:'st',x:150,f:()=>S(14,16,()=>{PG([[5,0],[9,0],[13,14],[1,14]],'#ff7a2a');R(4,5,6,3,'#fff');R(3,10,9,2,'#fff');R(5,1,1,12,'#ffb070');R(0,14,14,2,'#e05a1a')})},
 {b:'rl',x:226,n:8,v:36,fps:13,f:q=>rueda(6,q,pelota)},
 {b:'wk',x:26,n:2,v:28,fps:8,f:k=>S(24,16,()=>{const c='#d8883a',l='#ffc880';L(19,7,22,2+k,c,2);EB(8,5,13,7,c);R(10,9,9,2,l);for(const [x,d] of[[9,-k],[12,k],[16,-k],[19,k]])R(x+d,10,2,6,x%2?c:dk(c,.18));EB(4,1,9,9,c);R(10,2,3,6,'#8a4a20');R(6,4,2,2,INK);R(8,9,4,2,'#ff3a5a');EB(-1,4,8,8,'#fff');R(1,6,3,3,'#3a3450');P(5,9,'#3a3450');P(5,5,'#3a3450')})}]};
}
camino(14, { st: 'favela', say: ['SANTA MARTA', 'SANTA MARTA', 'SANTA MARTA'], cartel: ['MORRO', '#4fb8b0', '#fff4d8', '#e8785a'], base: '#2e2a4c', bajo: '#6a4a5a',
  salida: () => RK.salida({ wall: '#4fb8b0', line: '#3f9a96', cap: '#fff4d8', capS: '#d8b890', frame: '#fff4d8', door: '#e8785a', plain: 1 }),
  inicio: 'entrada', final: 'mirador', mazo: ['callejon', 'escalera', 'murales', 'ropa', 'samba', 'cancha'], foto: ['murales', 20], ...RIO });
}
