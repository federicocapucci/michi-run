'use strict';
/* ============ Santorini: las escaleras de Fira al puerto viejo ============ */
{
const SAN = { esc: {} };
/* Santorini: el cielo y la caldera (lejos), la plaza de Fira (inicio), el puerto viejo (final) y el muelle (cola). */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const rz=Math.sqrt,at=Math.atan2,hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+9.1)*43758.5453;return q-fl(q)};
const ZZ='#fffdf6',CR='#fff8e6',CA='#fff0dc',AM='#ffd060',MO='#5a4a78',VD='#5c86b0',LZ='#fff0c8',CE='#8cc0e4',LU='#ffd884',HI='#46426a',PJ='#e8c878',KA='#ece8ea',A2='#3a78c8',CO='#e85a50',A3='#1c4c9c',TE='#8a5a50',N0='#ffe0a0',N1='#ffd46a',N2='#f0d0a0',N3='#e0486a',N4='#c89858',N5='#5a8a58',N6='#ecc490',
 BL='#f6f2ea',SB='#b8c0dc',AZ='#2f6ac0',TQ='#5ab8c8',FU='#d84a8a',OC='#d8a860',RJ='#8a4a48',NG='#4a3a48',VI='#5a4684',G0='#e8954a',G1='#5a5468',G2='#f4e6d0',G3='#a89cac',G4='#c88a58',GAT=[G0,G1,G2,G3,G4];
const sh=(c,k=.22)=>mix(c,'#5a5a9a',k);
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q}; // tiñe solo lo ya pintado

/* ---------- lejos: tarde celeste, hora dorada y puesta de sol. Tres lienzos por capa que se funden con av ---------- */
const LUZ=[
 {ci:['#4a9ce0','#70baec','#9cd6f2','#c8ecf2','#ecf6ea'],n:[ZZ,'#e4f0f8','#b8d4ea'],ag:['#9cd8e8','#4ea4d4','#2f7cc0'],br:'#e0f6fa',ce:'#1f64a8',ve:'#a8d0e4',vk:.3,ca:ZZ,cs:'#a8bcdc',lu:'#4a78b0',is:'#7a94b4',so:['#fffbe024','#fffbe058',ZZ],pj:'#4a6a98'},
 {ci:['#5a94d0','#96b8d8','#dcc8c4','#fccc98',N0],n:['#fff4dc','#fcd4b0','#d8a4a8'],ag:['#f8d8a4','#a8a8b8','#5a84b0'],br:'#fff4cc',ce:'#4a689c',ve:'#e8bc9c',vk:.32,ca:'#fff0d4',cs:'#c0a4b8',lu:'#7a6a90',is:'#a08098',so:['#fff0a830','#fff0a860','#fff8d8'],pj:MO},
 {ci:['#46388c','#8246a0','#cc5494','#f6746c','#ffa656','#ffd880'],n:['#ffc89c','#f48c88','#a85498'],ag:['#ffc070','#dc747c','#7a4a90'],br:'#fff0a8',ce:'#5a3a80',ve:'#c86480',vk:.36,ca:'#ffd8b4',cs:'#a86898',lu:'#ffe890',is:'#8a4a80',so:['#ffe08a30','#ffd88060','#fff4c0'],pj:'#46306c'}];
const PF=680,UP=74;
// estratos de la caldera: ceniza clara arriba, y abajo rojo, negro y ocre
const EST=['#c8b49c','#d8b890',RJ,'#a85a4c',NG,'#6a4c54','#b07050',RJ,'#5a4450',OC,'#7a4448',NG,TE];
const roca=(x,y,s)=>EST[fl(((y+sin(x*.07+s)*2.6+sin(x*.19)*1.3)/s+40*13))%13];
const bahia=q=>draw(PF,UP+130,()=>{g.translate(0,UP);
  GRAD(0,0,PF,96,q.ag,10);R(0,96,PF,40,q.ag[2]);R(0,0,PF,1,q.br);
  for(let i=0;i<300;i++){const y=fl(hs(i,1)**1.5*100)+2;R(hs(i,2)*PF,y,3+y/7,1,mix(q.ag[1],i%3?q.br:q.ce,.2+hs(i,3)*.35))}
  const vc=(c,k=q.vk)=>mix(c,q.ve,k);
  const isla=(x0,x1,top,bas,s,k,cap)=>{for(let x=x0;x<x1;x++){const T=rd(top(x)),b=rd(bas(x)),gu=hs(fl(x/3),7),l=gu>.62?1:gu<.3?-1:0;for(let y=T;y<b;y++){let c=cap&&y<T+2?cap:roca(x,y-T*.55,s);if(l>0)c=mix(c,q.ca,.1);if(l<0)c=mix(c,q.pj,.16);P(x,y,vc(c,k))}P(x,b,mix(q.br,q.ag[1],.4));if(x%3)P(x,b+1,vc(q.ce,.2))}};
  const casas=(x0,x1,f,d,al,sd)=>{for(let j=0;j<al;j++)for(let i=0;x0+i*d<x1;i++){const x=rd(x0+i*d+hs(i,j+sd)*3),y=rd(f(x)+1+j*4),w=4+fl(hs(i,j+sd+3)*4),h=4+fl(hs(i,j+sd+5)*4);if(hs(i,j+sd+8)<j*.2)continue;const c=hs(i,j+sd+6)>.86?vc('#f0c8a0',.2):q.ca;if(hs(i,j+sd+7)>.82){EB(x,y-h-3,w,7,vc(AZ,.2));R(x+w/2,y-h-4,1,2,q.ca)}R(x,y-h,w,h+2,c);R(x+w-2,y-h,2,h+2,q.cs);P(x+1,y-h+2,q.lu);if(w>5)P(x+3,y-h+2,q.lu)}};
  // Thirasia, la isla de enfrente, con Manolas en el borde
  const th=x=>-14+2*sin(x*.05)+1.5*sin(x*.13)+(x<330?(330-x)*.42:0)+(x>474?(x-474)*.3:0);
  isla(296,514,th,x=>3+sin(x*.06),2.2,q.vk+.18,mix('#8a9a70',q.ve,.3));casas(372,424,th,5,1,3);
  // Nea Kameni: el volcán negro, con su cráter, la senda y las barcas
  const nk=x=>14-14*sin(PI*clamp((x-214)/150,0,1))**.6-2.4*sin(x*.21)-1.4*sin(x*.53)+(abs(x-292)<9?3:0);
  for(let x=214;x<364;x++){const T=rd(nk(x)),b=rd(17+1.5*sin(x*.2));for(let y=T;y<b;y++){const h=hs(fl(x/2)*3+y,y>>1);P(x,y,vc(h>.75?'#6a5450':h<.3?'#38304a':NG,.16))}if(b>T)R(x,b,1,1,mix(q.br,q.ag[1],.3));if(T<b)P(x,T,vc('#9a7464',.2))}
  tl(vc(OC,.2),1,262,16,270,9,282,8,288,3,300,4);R(256,17,7,2,q.ca);R(258,15,1,2,q.lu);R(248,19,6,2,vc('#c85a48',.1));
  // el borde de la caldera: roca de Skaros, Imerovigli y Fira arriba, con el teleférico
  for(const d of [0,-PF]){g.save();g.translate(d,0);
    const f=x=>x<612?4-26*clamp((x-590)/20,0,1):x<634?-31+2*sin(x):x<650?-22-(x-634)*.6:x<806?-42-6*sin((x-650)*.03)-2*sin(x*.2):-42+(x-806)*.92;
    isla(588,872,f,x=>14+16*sin(PI*clamp((x-588)/284,0,1))+1.5*sin(x*.3),4.2,q.vk*.6,null);
    casas(652,806,x=>f(x),7,3,20);{const x=742,y=rd(f(742));R(x-3,y-16,7,14,q.ca);R(x+2,y-16,2,14,q.cs);R(x-1,y-13,2,4,q.lu);R(x-1,y-19,3,3,q.ca);EB(x+6,y-15,13,13,vc(AZ,.15));EB(x+8,y-14,4,4,vc('#7aaee8',.15));R(x+6,y-9,13,8,q.ca);R(x+12,y-18,1,3,q.ca)}
    tl(q.ca,1,826,-22,818,-15,829,-8,816,0,828,7,818,14,826,20); // las 588 escaleras
    R(796,-45,9,6,q.ca);R(797,-43,3,2,q.lu);R(846,17,9,7,q.ca);R(848,20,3,4,q.lu);L(804,-41,849,18,q.pj);g.restore()}
});
const nube=(x,y,w,q,n)=>{for(let j=0;j<n;j++){const u=j/(n-1),a=rd(w*(.36*(1-u)**1.6)+(j%2)*3),b=rd(w*(.3*(1-u))+(j%3)*2);R(x+a,y+j*3,w-a-b,3,q.n[u<.55?0:1]);R(x+a+3,y+j*3-1,(w-a-b)*.45,1,q.n[0])}R(x+w*.1,y+n*3,w*.7,1,q.n[2]);R(x+w*.24,y+n*3+2,w*.34,1,q.n[2])};
const PN=540,nubes=(q,h,i2)=>draw(PN,h,()=>{const v=h>150,N=v?12:6;
  if(i2===2)for(let i=0;i<(v?50:16);i++){const y=hs(i,62)*h*(v?.42:.3);P(hs(i,61)*PN,y,i%3?'#d8b8e8':'#fff4dc')} // primeras estrellas
  for(let i=0;i<N;i++){const x=rd((i*211+hs(i,2)*50)%PN),y=rd(6+(i+.4)/N*(h-30)),w=rd(30+hs(i,3)*44);for(const d of [-PN,0,PN])nube(x+d,y,w,q,2+i%3)}
});
const olas=q=>draw(320,150,()=>{const c=[mix(q.ag[1],q.ag[2],.55),q.ag[2],q.ce];for(let y=0;y<150;y++)for(let x=0;x<320;x++){const v=y+3*sin(x*PI/40)+2*sin(x*PI/16+y*.2);if(y<9&&hs(x,y)*9>y)continue;P(x,y,c[v<26?0:v<70?1:2])}
  for(let i=0;i<230;i++){const y=4+hs(i,41)*140,w=5+y*.14+hs(i,42)*8,x=fl(hs(i,43)*320),k=i%4;for(const d of [-320,0]){R(x+d,y,w,1,k?mix(c[1],q.br,k===1?.55:.25):q.ce);if(k===1)R(x+d+w*.3,y+1,w*.4,1,mix(c[1],q.ce,.5))}}});
const crucero=q=>draw(46,17,()=>{pg(q.ca,0,10,45,9,41,16,4,16);R(4,14,37,2,mix(AZ,q.ve,.3));R(5,6,33,4,q.ca);R(8,3,26,3,q.ca);R(12,1,16,2,q.cs);for(let i=0;i<10;i++){P(7+i*3,8,q.lu);if(i<8)P(10+i*3,4,q.lu);if(i<12)P(5+i*3,12,q.cs)}R(28,-1,5,4,mix(FU,q.ve,.25))});
const vela=q=>draw(15,20,()=>{pg(q.ca,7,0,14,14,7,14);pg(q.cs,6,3,6,14,0,14);R(1,15,13,2,mix(AZ,q.ve,.2));R(3,17,9,1,q.pj)});
const GO=['#.......#|.##...##.|..##.##..|...###...|....#....','.........|...###...|.#######.|##..#..##|.........'];
const gav=(f,c)=>memo('g'+f+c,()=>draw(9,5,()=>GO[f].split('|').forEach((l,y)=>[...l].forEach((q,x)=>{if(q==='#')P(x,y,c)}))));
let va=0,uu=-1e9,tt=0;
SAN.lejos=(F,u,av)=>{
  const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t; // que la luz no salte
  const alto=H>W?1:0,k=clamp((va-.08)/.74,0,1)*2,a=min(1,fl(k)),e=k-a,hz=rd(F-70-alto*16-va*(20+alto*8)),id=W+'x'+H,hc=GY-90-alto*24,q=LUZ[rd(k)],sx=rd(W*.62);
  const capa=(n,f)=>LUZ.map((q,i)=>memo('l'+n+i+id,()=>f(q,i)));
  const pone=(c,Q,off,y,cruza)=>{const x0=-((rd(off)%Q+Q)%Q);for(const [cv,al] of [[c[a],cruza?1-e:1],[c[a+1],e]]){if(al<=0||(cv===c[a]&&e===1))continue;g.globalAlpha=al;for(let x=x0;x<W;x+=Q)D(cv,x,rd(y))}g.globalAlpha=1};
  pone(capa('cielo',q=>draw(W,H,()=>{const h=hc+(H>W?0:6);GRAD(0,0,W,h,q.ci,q.ci.length*4);R(0,h,W,H,q.ci[q.ci.length-1])})),W,0,0);
  const sy=rd(-13+(1-clamp(va/.82,0,1))*-(hc*.5)),r=13; // el sol: baja hasta tocar el mar
  pone(capa('sol',q=>draw(120,120,()=>{for(const [m,c] of [[44,0],[30,0],[21,1]])EB(60-m,60-m,m*2,m*2,q.so[c]);EB(60-r,60-r,r*2,r*2,q.so[2])})),1e4,60-sx,hz+sy-60,1);
  pone(capa('nubes',(q,i)=>nubes(q,hc,i)),PN,u*.02+t*1.5,hz-hc-4,1);
  const x0=rd(270+va*254)-sx;pone(capa('bahia',bahia),PF,x0,hz-UP);
  for(let y=1+rd(19*(1-clamp((va-.45)/.12,0,1)));y<F-hz;y+=2){const n=(3+y*.2+3*sin(y*2.1+t*1.3))*(.35+k*.32);R(sx-n+2*sin(y*1.3+t),hz+y,n*2,k>1?2:1,y%3?q.br:q.so[2])}
  const px=x=>((x-x0)%PF+PF)%PF; // de la bahía a la pantalla
  for(let i=0;i<5;i++){const m=(t*.05+i*.2)%1,X=rd(px(124+45*m)),Y=rd(hz-41+59*m);if(X<W){R(X-1,Y+1,4,3,i%2?'#f0c050':CO);P(X,Y,q.pj)}} // cabinas del teleférico
  const X=rd(px(232)+sin(t*.05)*6);if(X<W)D(capa('cru',crucero)[rd(k)],X,hz+20);
  const ve=capa('vela',vela)[rd(k)];for(const [v,o,y] of [[3,.1,20],[-4,.72,30]]){const m=((t*abs(v)+W*o)%(W+40)+W+40)%(W+40)-20;D(ve,rd(v>0?m:W-m),rd(hz+y+sin(t*1.3+o*9)*.8))}
  pone(capa('olas',olas),320,u*.2+sin(t*.6)*3,F-34+(1-va)*26,1);
  for(let i=0;i<(alto?8:4);i++){const m=((t*(13+i*3)+i*i*37+i*61)%(W+60))-30,y=(alto?hc*(.25+.6*hs(i,8)):20+i*10)+sin(t*1.1+i*2)*7;D(gav(sin(t*6+i*2)>0?1:0,'#5a5080'),rd(m),rd(y))}
};
/* ---------- piezas del pueblo (y = pie de cada cosa) ---------- */
const cal=(x,top,w,bot,c=BL)=>{const h=bot-top;R(x,top,w,h,c);for(let i=0;i<w*h/150;i++)R(x+3+hs(x+i,1)*(w-12),top+6+hs(x+i,2)*(h-10),4+hs(i,3)*5,1,i%2?lt(c,.4):sh(c,.1));R(x+w-max(3,rd(w*.13)),top,max(3,rd(w*.13)),h,sh(c,.24));R(x-1,top-2,w+2,3,ZZ);R(x,top+1,w,1,sh(c,.34));R(x,bot-3,w,3,sh(c,.16))};
const vent=(x,y,w,h,o={})=>{const c=o.c||AZ;R(x-2,y-2,w+4,h+4,ZZ);R(x,y,w,h,o.luz?LU:o.ab?'#3c4a78':VD);if(!o.ab){R(x+w/2,y,1,h,c);R(x,y+h/2,w,1,c)}if(o.luz)R(x,y,w,1,N4);for(const a of [x-7,x+w+2]){R(a,y-1,5,h+2,c);for(let j=1;j<h;j+=2)R(a+1,y+j,3,1,dk(c,.22))}R(x-3,y+h+1,w+6,2,ZZ);R(x-3,y+h+3,w+6,1,SB)};
const puerta=(x,y,w,h,c=AZ,arco=1)=>{R(x-2,y-h-1,w+4,h+1,ZZ);if(arco){EB(x-2,y-h-w/2-2,w+4,w+3,ZZ);EB(x,y-h-w/2,w,w,dk(c,.45));R(x+w/2,y-h-w/2,1,w/2,ZZ)}R(x,y-h,w,h,c);R(x+w/2,y-h,1,h,dk(c,.35));for(const a of [2,rd(w/2)+2]){R(x+a,y-h+3,w/2-4,h*.35,dk(c,.18));R(x+a,y-h*.5,w/2-4,h*.38,dk(c,.18))}P(x+w/2-2,y-h*.5,'#f4d080');R(x-2,y-1,w+4,1,SB)};
const cupula=(x,y,r,c=AZ)=>{for(let j=0;j<=r;j++){const m=r*rz(1-(j/(r+.6))**2);R(x-m,y-j,m*2,1,c);R(x+m*.38,y-j,m*.62,1,dk(c,.2));R(x-m*.72,y-j,m*.3,1,lt(c,.26));for(const k of [-.36,.12,.62])P(x+m*k,y-j,dk(c,.3))}R(x-r-1,y,r*2+2,3,ZZ);R(x-r-1,y+3,r*2+2,1,SB);R(x-2,y-r-4,4,4,BL);R(x,y-r-13,1,9,ZZ);R(x-2,y-r-10,5,1,ZZ)};
const bugan=(l,s=1)=>{for(const [x,y,r] of l)EB(x-r,y-r*.7,r*2,r*1.5,N5);for(const [x,y,r] of l)for(let i=0;i<r*r*.62;i++){const a=hs(x+i,y+s)*2*PI,m=r*rz(hs(i,x))*1.08,X=rd(x+cos(a)*m),Y=rd(y+sin(a)*m*.78),v=(Y-y)/r-(X-x)/r*.4;R(X,Y,2,2,v<-.25?'#f484b4':v<.35?FU:'#a83a7c');if(i%6===0)P(X,Y,'#fff0d8')}};
const maceta=(x,y,c=AZ,f=FU)=>{EB(x-5,y-14,11,9,N5);for(let i=0;i<8;i++)R(x-4+hs(i,x)*8,y-14+hs(i,x+1)*7,2,2,i%3?f:lt(f,.4));pg(c,x-4,y-6,x+5,y-6,x+3,y,x-2,y);R(x-5,y-7,11,2,lt(c,.25));R(x-3,y-4,7,1,ZZ)};
const vasija=(x,y,h,c=OC)=>{const w=h*.62;EB(x-w/2,y-h*.82,w,h*.74,c);EB(x+w*.1,y-h*.76,w*.36,h*.62,sh(c,.28));R(x-w*.2,y-h,w*.4,h*.24,c);R(x-w*.28,y-h,w*.56,2,lt(c,.3));R(x-w*.2,y-2,w*.4,2,sh(c,.3));for(let i=0;i<w-3;i++)P(x-w/2+2+i,y-h*.5+(i%4<2?0:1),AZ)};
const farol=(x,y,h=46,luz)=>{const c=HI;R(x-3,y-3,7,3,c);R(x-1,y-h,2,h,c);R(x-1,y-h*.4,2,1,lt(c,.3));if(luz)for(const [r,a] of [[13,'20'],[8,'38']])EB(x-r,y-h-5-r,r*2,r*2,'#ffe49a'+a);pg(luz?'#fff0b0':'#e8f0f4',x-4,y-h-9,x+4,y-h-9,x+2,y-h,x-2,y-h);R(x-5,y-h-10,10,1,c);R(x-2,y-h-12,4,2,c);R(x-3,y-h,6,1,c);R(x-4,y-h-9,1,7,c);R(x+3,y-h-9,1,7,c)};
const silla=(x,y,d=1,c=AZ)=>{R(x-4,y-7,8,2,PJ);R(x-4,y-5,1,5,c);R(x+3,y-5,1,5,c);R(x-d*4-(d<0?1:0),y-15,1,9,c);R(x-d*4-(d<0?1:0),y-14,2,1,c);R(x-4,y-3,8,1,c)};
const mesa=(x,y,w=18)=>{R(x-w/2+2,y-10,1,10,dk(AZ,.2));R(x+w/2-3,y-10,1,10,dk(AZ,.2));R(x-w/2,y-12,w,2,AZ);R(x-w/2,y-12,w,1,'#86b0ec')};
const cart=(s,x,y,c,f=BL,k=1)=>{const w=tw(s,k)+8,a=rd(x-w/2);R(a-1,y-1,w+2,5*k+8,dk(c,.35));R(a,y,w,5*k+6,c);R(a+1,y+1,w-2,1,lt(c,.3));txt(s,x,y+3,f,k,.5)};
// gato dormido, enroscado: x, y = apoyo
const dorm=(x,y,c)=>{const s=sh(c,.3);EB(x-8,y-7,16,8,c);EB(x-2,y-6,9,6,lt(c,.12));R(x-1,y-7,1,3,s);R(x+2,y-7,1,3,s);tl(s,2,x+7,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);P(x-9,y-4,INK);P(x-8,y-3,INK);P(x-7,y-4,INK);P(x-4,y-4,INK);P(x-3,y-3,INK);P(x-2,y-4,INK);P(x-6,y-2,'#d06a6a')};
// michi parado, como persona
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||G0,cl=lt(c,.45),co=sh(c,.35),h=o.sit?16:20,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
  if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
  R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,lt(top,.4));else EB(x-1,T+10,5,6,cl);
  pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
  const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK);if(o.gafas){R(e-5,T+3,4,3,INK);R(e+2,T+3,4,3,INK);R(e-1,T+4,3,1,INK);P(e-4,T+4,TQ);P(e+3,T+4,TQ)}P(e,T+6,'#d06a6a');P(e,T+7,co);P(e-1,T+8,co);P(e+1,T+8,co);
  if(o.paja){EB(x-4,T-3,9,6,'#f0d890');R(x-9,T+1,19,2,PJ);R(x-4,T,9,1,o.paja);pg(c,x-8,T+2,x-8,T-3,x-3,T+1);pg(c,x+4,T+1,x+8,T-3,x+8,T+2)}
  (o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
// burrito del camino, a escala: 30 px con orejas y sombrero, mira a la derecha y pisa el borde de abajo. o: k pelaje, m manta, h cinta del sombrero, gafas, dor, lee, terco (sentado), or (oreja caída)
const BU=['#94868e','#a88a78','#6e6478','#b8a49c','#84706a'];
SAN.burro=(id,o)=>memo('bu'+id,()=>draw(44,31,()=>{const v=(q,k=.1)=>mix(q,'#dfe6f2',k),c=v(BU[o.k||0]),l=lt(c,.5),s=sh(c,.28),m=v(o.m||FU,.06),u='#4a3a48',z=o.terco;
  if(z){tl(s,1,8,27,4,29,2,27);R(1,25,2,3,u);EB(6,17,17,14,s);pg(c,8,22,19,11,28,13,28,25,18,30,8,29);EB(7,18,14,12,c);EB(21,17,7,10,l);R(24,21,3,10,s);R(27,20,3,11,c);R(24,29,3,2,u);R(27,29,3,2,u);EB(9,24,13,7,lt(c,.12));R(19,29,5,2,u)}
  else{tl(s,1,9,14,6,18,6,22);R(5,21,2,4,u);for(const [x,q] of [[13,s],[24,s],[10,c],[21,c]]){R(x,20,3,10,q);R(x,29,3,2,u)}EB(8,12,21,11,c);EB(12,18,14,5,l);R(12,12,11,7,m);R(12,12,11,1,'#ffd070');R(12,15,11,1,'#f6f2ea');for(let i=0;i<4;i++)R(12+i*3,19,2,2,['#ffd070',TQ,'#f6f2ea',AZ][i])}
  pg(c,21,14,27,21,33,12,27,7);L(21,13,26,6,s,1);for(let i=0;i<4;i++)EB(23+i*3,17-(i>2?2:0)+(i%3?1:0),3,3,[AZ,'#ffd070',FU,TQ][i]);
  if(o.or)pg(s,27,7,20,5,21,3,28,4);else pg(s,26,8,24,1,29,4);EB(26,5,10,8,c);EB(31,8,8,6,l);P(37,10,INK);R(34,12,3,1,s);if(o.gafas){R(29,7,7,1,INK);R(31,7,3,3,INK)}else if(o.dor)R(31,9,2,1,INK);else{if(z)R(30,7,4,1,s);R(32,8,1,2,INK)}
  pg(c,28,7,28,1,32,5);P(29,4,'#e8b0b0');if(o.h){EB(26,2,8,6,'#e8c878');R(24,6,12,1,PJ);R(26,5,8,1,o.h);P(27,4,FU);P(29,3,'#fff0c0');P(31,4,CO);pg(c,28,5,28,1,30,4)}R(34,7,1,5,CO);
  if(o.lee){R(31,15,13,14,'#f2ead8');R(31,15,1,14,'#d0c8c0');txt('ΝΕΑ',32,16,AZ);for(let i=0;i<3;i++)R(33,23+i*2,i%2?7:9,1,'#8a84a0');R(30,20,3,2,u);L(27,20,30,20,s,2)}}));
// el piso: canto de cal, adoquines, muro encalado y los estratos de la caldera
const suelo=(e,w,h,x0,x1)=>{const al=SAN.franja(w,h,4);for(let x=x0;x<x1;x++){const m=al(x);R(x,9,1,m-9,x%37<2?SB:KA);P(x,m,SB);P(x,m-1,'#d4d6e8')}
  R(x0,3,x1-x0,5,'#847a94');for(let i=0;i<=(x1-x0)/8;i++)for(let j=0;j<2;j++){const x=x0+i*8-(j?4:0);R(max(x0,x),3+j*3,min(7,x1-x),2,['#b0a4ac','#c0b4b4','#a498a8'][fl(hs(i,j+3)*3)])}R(x0,8,x1-x0,1,ZZ);
  let p=perfilE(e,x0);for(let x=x0;x<x1;x++){const q=perfilE(e,x+.5);if(rd(q)!==rd(p)){R(x-2,2,2,12,ZZ);R(x,3,1,11,'#a8aed0')}p=q}
  R(x0,0,x1-x0,1,ZZ);R(x0,1,x1-x0,1,BL);R(x0,2,x1-x0,1,'#c4c8de')};
const mata=(x,y)=>{for(let i=0;i<7;i++)L(x,y,x-6+i*2,y-3-hs(i,x)*5,i%2?'#7a9a60':'#5a8058');P(x-3,y-6,'#fff0f8');P(x+3,y-5,FU)};
const cueva=(x,y,c)=>{EB(x-13,y-31,26,24,BL);R(x-13,y-20,26,20,BL);R(x+9,y-20,4,20,SB);EB(x-4,y-28,8,8,LU);R(x-4,y-24,8,1,c);R(x-10,y-17,8,17,c);R(x-6,y-17,1,17,dk(c,.3));R(x+1,y-15,7,7,VD);R(x+4,y-15,1,7,c);R(x-15,y,30,3,ZZ);R(x-15,y+3,30,1,SB)};

/* ---------- fira: la plaza de arriba. Campanario de tres campanas, casas cueva, la torre del reloj y el cartel de las 588 escaleras ---------- */
const camp=(n,r)=>memo('cam'+n+r,()=>draw(24,24,()=>{const k=n*3,c='#d8a040';L(12,0,12+k*.4,5,'#7a5a50',2);for(let j=0;j<r;j++){const m=2+j*.36+(j>r-3?1.6:0),x=12+k*(.3+j/r*.7);R(x-m,4+j,m*2,1,c);R(x-m,4+j,2,1,'#ffe090');R(x+m*.4,4+j,m*.6,1,'#a86c38')}EB(11+k*1.3,3+r,3,4,'#7a5a50')}));
const colgado=n=>memo('colg'+n,()=>draw(20,46,()=>{const c=G1,x=10+n;L(10,0,x,22,N4);R(x-4,20,2,8,c);R(x+3,18,2,9,c);EB(x-5,30,11,10,c);EB(x-2,32,6,6,'#8a84a0');R(x-4+n,38,3,4,c);R(x+2+n,38,3,4,c);tl(c,2,x+4,36,x+8,38,x+8,32);pg(c,x-6,26,x-6,19,x-1,23);pg(c,x+2,23,x+7,19,x+7,26);EB(x-7,22,15,11,c);R(x-4,26,2,2,'#ffe07a');R(x+3,26,2,2,'#ffe07a');EB(x-1,29,4,3,'#c84a5a')}));
const mozo=n=>memo('mozo'+n,()=>draw(34,36,()=>{michi(15,34,{c:G0,top:ZZ,br:[[-6,14],[11,n?4:6]]});const y=n?13:15;R(20,y,14,2,'#a8b0c8');R(22,y-5,4,5,ZZ);R(22,y-4,4,2,'#7a5040');R(28,y-6,3,6,'#e8c8a0');R(28,y-7,3,2,ZZ);L(30,y-10,29,y-6,FU)}));
const foto=n=>memo('foto'+n,()=>draw(30,30,()=>{michi(13,29,{c:G2,paja:FU,top:TQ,br:[[5,12],[10,10]]});R(20,15,7,5,HI);R(22,14,3,1,HI);EB(24,16,4,4,TQ);if(n){R(25,8,1,5,ZZ);R(22,10,7,1,ZZ)}}));
const come=n=>memo('come'+n,()=>draw(46,33,()=>{g.drawImage(flipX(SAN.burro('f',{k:0,m:CO,h:AZ})),2,n);R(2,11+n,5,1,N5);R(0,9+n,3,3,FU)}));
const pelota=()=>memo('pel',()=>giro(7,(u,v,rr)=>rr<4?CR:['#e8455a',CR,'#ffc83c',CR,'#2f8ae0',CR][fl((at(v,u)+PI)/(2*PI)*5.99)]));
const F1={w:380,perfil:[[252,-60,108,4]],
fondo(w){const e=F1,py=x=>-rd(perfilE(e,x));
  // cafetería: terraza con turistas arriba, parra de buganvilla abajo
  cal(0,-84,90,0);R(0,-98,90,14,KA);for(let x=4;x<88;x+=7)EB(x,-95,5,7,'#a8c8e4');
  michi(24,-86,{c:G3,paja:AZ,top:FU,br:[[-6,14],[7,6]]});R(31,-103,3,3,CO);michi(66,-86,{c:G0,d:-1,gafas:1,top:'#f0c050',br:[[-7,13],[6,14]]});R(0,-97,90,13,KA);for(let x=4;x<88;x+=7)EB(x,-95,5,8,'#8cb8dc');R(0,-99,90,2,ZZ);R(0,-86,90,1,SB);
  R(45,-134,2,37,'#8a6a60');pg('#f4b04c',18,-119,46,-137,74,-119);pg(ZZ,32,-119,46,-137,46,-119);pg('#d88a3c',60,-119,46,-137,74,-119);
  vent(16,-76,13,17,{ab:1});dorm(23,-59,G4);vent(60,-76,13,17,{luz:1});cart('ΚΑΦΕ',45,-56,AZ,ZZ,2);
  puerta(8,-0,17,25);R(34,-33,24,23,ZZ);R(36,-31,20,19,LU);R(36,-31,20,1,N4);for(let i=0;i<4;i++)R(38+i*5,-24,3,4,i%2?'#c87850':FU);R(36,-12,20,1,'#a87858');
  R(2,-36,86,2,'#8a6a60');for(const x of [3,84])R(x,-36,2,36,'#8a6a60');for(let i=0;i<14;i++)R(4+i*6,-38,2,4,'#a08070');bugan([[4,-38,9],[17,-38,7],[31,-35,5],[60,-35,5],[74,-38,7],[87,-36,9],[89,-22,6]]);
  mesa(70,0,20);silla(56,0);silla(83,0,-1);michi(83,-7,{sit:1,d:-1,paja:FU,top:'#5aa888',c:G3,br:[[-8,11],[-3,13]]});R(66,-15,3,3,ZZ);R(74,-19,3,7,'#8a5a40');R(74,-20,3,2,ZZ);L(76,-24,75,-20,FU);
  // la iglesia ocre de cúpula azul, detrás
  cal(160,-86,64,0,N6);cal(154,-66,76,0,N6);R(166,-98,52,14,'#f0cc9c');R(210,-98,8,14,sh(N6,.24));for(let i=0;i<5;i++){EB(170+i*9,-96,5,8,VD);R(170+i*9,-92,5,5,VD)}cupula(192,-100,25);
  EB(187,-82,11,11,ZZ);EB(189,-80,7,7,AZ);R(192,-80,1,7,ZZ);R(189,-77,7,1,ZZ);for(const x of [164,212])R(x,-60,8,14,VD);
  // campanario encalado: dos arcos abajo, uno arriba y la cruz
  cal(94,-66,60,0);cal(98,-104,52,-66);cal(110,-128,28,-104);for(const [a,s] of [[98,1],[150,-1]])EB(a-(s>0?0:12),-112,12,12,'#f0ece8');for(const x of [102,126]){EB(x,-98,20,20,CE);R(x,-88,20,20,CE);R(x+18,-90,2,22,SB);R(x-1,-69,22,2,ZZ)}EB(116,-124,16,16,CE);R(116,-116,16,11,CE);R(130,-118,2,13,SB);pg(ZZ,108,-129,124,-137,140,-129);R(123,-146,2,10,AZ);R(121,-143,6,2,AZ);
  puerta(114,0,20,28,A2);vasija(101,0,20);vasija(145,0,16,'#c87858');
  // casa con parral, casa cueva abovedada y, detrás, la torre del reloj de la catedral
  {const T=304,c='#f2c09a';cal(T,-90,22,0,c);for(const y of [-66,-92])R(T-2,y,26,3,ZZ);for(const x of [T,T+19])R(x,-89,3,23,'#fbe4cc');EB(T+4,-84,14,14,ZZ);EB(T+5,-83,12,12,'#e4eef4');EB(T+6,-82,10,10,ZZ);L(T+11,-77,T+11,-81,HI);L(T+11,-77,T+13,-76,HI);R(T+7,-60,8,12,VD);
    cal(T+3,-112,16,-93,c);EB(T+6,-109,10,10,CE);R(T+6,-104,10,10,CE);D(camp(0,8),T-1,-110);R(T+1,-114,20,3,ZZ);cupula(T+11,-116,8);
    cal(228,-36,50,24);R(228,-42,50,7,KA);for(let i=0;i<8;i++)R(230+i*6,-41,3,5,SB);R(228,-44,50,2,ZZ);vent(254,-24,9,13,{luz:1});vent(236,-24,8,13,{ab:1});
    michi(262,-38,{sit:1,d:-1,c:G4,paja:FU,top:TQ,br:[[-8,10],[-3,12]]});mesa(249,-38,14);R(248,-53,3,3,ZZ);R(228,-42,50,7,KA);for(let i=0;i<8;i++)R(230+i*6,-41,3,5,SB);R(228,-44,50,2,ZZ);
    for(const x of [230,273])R(x,-72,2,29,'#8a6a60');R(226,-73,52,2,'#8a6a60');for(let i=0;i<9;i++)R(228+i*6,-75,2,4,'#a08070');bugan([[232,-75,7],[243,-77,6],[255,-75,6],[268,-77,8],[276,-70,6],[276,-60,5]],7);
    const k='#f3dccb';EB(276,-50,52,52,ZZ);EB(278,-48,48,48,k);cal(276,-24,52,36,k);EB(295,-42,14,14,ZZ);EB(297,-40,10,10,AZ);R(301,-40,2,10,ZZ);R(297,-36,10,2,ZZ);puerta(294,10,16,20,'#3a9a9c');for(const [x,q] of [[281,LU],[316,VD]]){R(x-1,-15,9,13,ZZ);R(x,-14,7,11,q);R(x+3,-14,1,11,AZ);R(x,-9,7,1,AZ);R(x-2,-2,11,2,ZZ);for(let i=0;i<4;i++)R(x-1+i*2,-5-i%2,2,3,i%2?FU:N5)}}
  // escalera: muro encalado en escalones, con un gato durmiendo en cada descanso
  for(let x=228;x<w;x++){const y=py(x+3);R(x,y-15,1,17,KA);R(x,y-16,1,2,ZZ);P(x,y-13,SB);if(x%9===0)R(x,y-10,3,1,'#dcdcec')}
  // casa de abajo con su cúpula: cierra la escena
  cal(330,-22,50,62,'#f4eee8');cupula(354,-24,17,A2);vent(340,-15,10,13);vent(362,-15,10,13,{luz:1});cart('ΛΙΜΑΝΙ',355,5,A2);bugan([[333,25,6],[333,36,7],[336,46,6],[377,-20,6]],3);maceta(339,60,TQ);
  // el cartel de madera: burrito pintado, 588 escalones para abajo
  {const X=281,Y=py(281)-14;for(const a of [-14,12]){R(X+a,Y-34,3,36,'#9a6a4c');R(X+a+2,Y-34,1,36,'#6a4848')}R(X-21,Y-34,42,22,'#8a5a44');R(X-20,Y-33,40,20,'#a87050');R(X-20,Y-33,40,1,'#d89c70');R(X-20,Y-23,40,1,'#94604a');
    const c='#f4e4d4',x=X-17,y=Y-30;R(x+4,y+6,9,4,c);for(const a of [4,6,10,12])R(x+a,y+10,1,4,c);R(x+13,y+7,1,4,c);P(x+13,y+11,'#6a4848');pg(c,x+3,y+4,x+6,y+4,x+8,y+7,x+5,y+9);R(x-1,y+4,6,3,c);R(x+3,y,1,4,c);R(x+5,y,1,4,c);R(x+7,y+6,4,3,CO);R(x+7,y+7,4,1,AM);P(x+2,y+5,'#6a4848');P(x-1,y+6,'#6a4848');
    txt('588',X+8,Y-30,LZ,1,.5);txt('↓',X+8,Y-21,'#ffd860',1,.5)}
  dorm(260,py(262)-15,G0);dorm(317,py(320)-15,G3);farol(236,-14,44);
  encima(()=>R(-24,-210,w+48,300,'#d8e8f41c'));
},
piso(w,h){suelo(F1,w,h,0,w);cueva(60,72,A2);cueva(196,84,FU);mata(110,62);dorm(224,86,G0);R(80,72,26,3,ZZ);dorm(92,72,G1);for(const [x,y] of [[250,90],[300,110],[340,64],[90,130]]){R(x,y,34,3,'#c8a080');mata(x+8,y);mata(x+26,y)}michi(148,104,{c:G2,sit:1,paja:AZ});R(132,104,32,3,ZZ)},
vivo(w,t){const s=sin(t*2.6);for(let i=-2;i<3;i++){colgado(i);if(i*i<2){camp(i,12);camp(i,10);foto(i&1)}}for(const [x,y,r,f] of [[112,-99,12,0],[136,-99,12,1.2],[124,-125,10,2.2]])D(camp(rd(sin(t*2.6+f)*1.4),r),x-12,y);
  D(colgado(rd(s*2)),102,-86+rd(abs(s)*4));D(mozo(fl(t*2)%2),24,-34);const f=(t%2.9)<.4?1:0;D(foto(f),224,-43);
  D(come(fl(t*2.4)%2),326,28)},
piezas:[{x:142,f:()=>S(92,[54,2],()=>{ // cúpula que rebota y terraza con toldo
  R(48,3,42,51,'#f6e8d8');R(82,3,8,51,'#b8b0d8');R(46,0,46,4,CR);R(46,3,46,1,'#8a90c0');R(53,11,14,16,ZZ);R(55,13,10,12,N1);R(60,13,1,12,AZ);R(55,18,10,1,AZ);R(72,28,12,26,N3);R(77,28,1,26,'#a02c50');P(75,42,'#ffe08a');for(let i=0;i<6;i++)R(50+i*5,30,5,5,i%2?CR:'#ff9a3c');R(50,30,20,1,'#d8703c');R(52,42,14,12,TQ);R(52,42,14,2,'#a8e8ec');R(54,46,3,8,'#3a90a4');
  R(1,30,46,24,'#f6e8d8');R(40,30,7,24,'#b8b0d8');for(let j=0;j<=20;j++){const m=23*rz(1-(j/23)**2);R(24-m,29-j,m*2,1,'#2464d8');R(24+m*.4,29-j,m*.6,1,'#1a48a4');R(24-m*.74,29-j,m*.28,1,'#6ca4f8');for(const k of [-.3,.14,.62])P(24+m*k,29-j,'#1a48a4')}R(0,30,48,3,CR);R(0,33,48,1,'#8a90c0');
  EB(18,38,12,12,AZ);R(18,44,12,10,AZ);R(24,38,1,16,'#1a48a4');R(4,40,8,8,N1);R(8,40,1,8,AZ);R(34,40,5,8,N1)}),pl:[[3,45,28,'b'],[46,92,53]]}],
obst:[
 {b:'rl',v:32,x:236,f:i=>pelota()[i],n:8,fps:10},
 {b:'wk',v:22,x:316,n:2,fps:5,hb:[15,11],f:i=>S(22,17,()=>{ // tortuga turista
   EB(6,4,15,11,'#3a9a58');EB(8,4,11,6,'#6cc87c');for(const [a,b] of [[9,7],[13,5],[16,8],[12,10]])R(a,b,3,2,'#24784a');R(6,12,15,2,'#f4d070');R(8-i,14,3,3,'#8cd070');R(16+i,14,3,3,'#8cd070');EB(0,6,8,8,'#8cd070');R(2,9,1,2,INK);R(1,12,3,1,'#3a7a48');R(-0,6,10,1,'#ffb03c');EB(2,2,6,5,AM);R(2,5,6,1,'#e8455a')})},
 {b:'st',x:196,f:()=>S(13,16,()=>{EB(0,0,13,9,'#3a8a50');for(let i=0;i<11;i++)R(hs(i,5)*11,hs(i,6)*7,2,2,i%3?'#f0509c':'#ffb0d4');pg('#ff8a3c',1,8,12,8,10,16,3,16);R(0,7,13,3,'#ffb468');R(3,12,7,2,CR)})}
]};
SAN.esc.fira=F1;

/* ---------- puerto: el puerto viejo al atardecer. La goleta de paseo amarrada, y un pulpito marinero que le engancha el pescado al pescador ---------- */
const T3=LUZ[2],YP=64,tarde=()=>{encima(()=>R(-24,-210,480,420,'#ff885826'))},PM='#d85a78',PO='#a03c6c',PL='#f49a94';
// muelle de piedra, y abajo el agua con sus vecinos
const muelle=(w,h,x0)=>{const n=w-x0;R(x0,8,n,h,T3.ce);for(let y=26;y<h;y++)R(x0,y,n,1,mix('#9a5490','#33285e',clamp((y-26)/110,0,1)));
  for(let j=0;j<3;j++)for(let i=0;i<=n/22+1;i++){const x=x0+i*22-(j%2)*11,a=max(x0,x);R(a,8+j*7,min(21,w-a,x+21-a),6,mix('#d8a898',VI,hs(i%5,j)*.28+j*.1));R(a+1,8+j*7,min(18,w-a-1,x+19-a),1,'#f0c4a8')}
  for(let x=x0;x<w;x++){const m=29+rd(1.5*sin(x*PI/20));R(x,m-1,1,2,'#ffc890');P(x,m+3+(x>>2)%2,'#d87c90')}
  for(let i=0;i<n/7;i++)R(x0+hs(i,71)*(n-14),38+hs(i,72)*(h-44),5+hs(i,73)*9,1,i%3?'#b8649880':'#f0a09c70');
  R(x0,0,n,1,'#fff6e0');R(x0,1,n,1,'#ffe0c0');R(x0,2,n,1,'#c890a0');R(x0,3,n,5,'#a87888');for(let i=0;i<n/16;i++)R(x0+i*16,3,min(15,n-i*16),4,i%3?'#e0b4a4':'#d0a0a0')};
const pez=(x,y,c,d=-1)=>{EB(x-5,y-3,11,6,c);pg(c,x-d*4,y,x-d*9,y-4,x-d*9,y+4);R(x-2,y-2,4,1,lt(c,.4));P(x+d*3,y-1,INK)};
const pecito=(x,y,c,d=-1)=>{EB(x-4,y-2,8,4,c);pg(c,x-d*3,y,x-d*6,y-3,x-d*6,y+2);R(x-1,y-1,2,1,lt(c,.4));P(x+d*2,y-1,INK)};
const algas=(x,y,n)=>{for(let i=0;i<n;i++)tl(i%2?'#4a7a80':'#3a5a78',2,x+i*4,y,x+i*4+(i%2?2:-2),y-8,x+i*4+(i%2?-1:1),y-16-hs(i,x)*8)};
// caique: casco panzón de madera con mástil y cabina
const caique=(w,c,b,s,i)=>memo('ca'+s+i,()=>draw(w+8,62,()=>{const y=46+i,o=v=>mix(v,'#6a3a7a',.32);g.translate(2,0);
  R(w*.44,y-44,2,34,TE);L(w*.44,y-42,w-3,y-13,'#7a5468');L(w*.44,y-42,4,y-13,'#7a5468');for(let k=0;k<5;k++){const u=(k+.5)/5,x=w*.44+(w*.52)*u,q=y-42+29*u;pg([FU,AM,'#fff0d8',TQ,'#f08050'][k],x,q,x+5,q+3,x+1,q+6)}
  R(w*.17,y-24,w*.25,14,CA);R(w*.36,y-24,w*.06,14,'#d8a0a8');R(w*.15,y-26,w*.3,3,c);R(w*.2,y-21,w*.14,6,LU);R(w*.27,y-21,1,6,CA);
  pg(c,0,y-15,w*.3,y-10,w*.7,y-10,w,y-17,w*.94,y-3,w*.82,y+5,w*.16,y+5,w*.05,y-3);pg(o(c),w*.7,y-10,w,y-17,w*.94,y-3,w*.82,y+5,w*.6,y+5);pg(CA,0,y-15,w*.3,y-10,w*.7,y-10,w,y-17,w,y-14,w*.7,y-7,w*.3,y-7,0,y-12);pg(b,w*.07,y,w*.92,y,w*.86,y+3,w*.12,y+3);R(0,y-20,3,7,b);R(w-3,y-22,3,7,b);
  EB(w*.8,y-9,6,4,ZZ);P(w*.84,y-7,INK);P(w*.84,y-8,INK);txt(s,w*.33,y-6,CA,1,.5);
  for(let k=0;k<6;k++)R(w*.12+k*w*.13,y+5+k%2,w*.1,1,k%2?'#ffc890':'#c86a90')}));
// la goleta de dos palos que pasea por el volcán: velas al sol, farolitos y pasajeros en cubierta
const goleta=n=>memo('gol'+n,()=>draw(104,100,()=>{g.translate(2,n);const V='#fff0d8',v='#f0c4a8',A='#e0a898',m='#8a4c4a',o='#5e3450';
  for(const a of [[35,6,2,62],[67,12,99,56],[35,6,67,12],[99,56,69,44]])L(...a,MO);
  pg(V,33,14,14,24,7,58,33,60);pg(v,33,14,26,18,24,59,33,60);pg(V,65,20,46,29,40,58,65,60);pg(v,65,20,58,24,56,60,65,60);pg(V,70,16,95,55,70,57);pg(v,70,16,78,29,77,57,70,57);
  for(const y of [32,46]){L(13-(y-24)*.2,y,32,y+1,A);L(45-(y-29)*.2,y,64,y+1,A)}L(71,38,84,39,A);L(33,13,12,24,TE,2);L(65,19,45,29,TE,2);L(33,60,6,59,TE,2);L(65,60,39,59,TE,2);R(33,4,3,66,TE);R(33,4,1,66,'#c88468');R(65,10,3,60,TE);R(65,10,1,60,'#c88468');
  pg(AZ,34,2,46,4,34,8);R(34,4,8,1,ZZ);for(let i=0;i<6;i++){const u=(i+.5)/6,x=36+31*u,y=6+6*u;pg([FU,AM,'#fff0d8',TQ,'#f08050',AZ][i],x-2,y,x+2,y+1,x,y+5)}
  michi(84,70,{c:G0,gafas:1,top:'#f0c050',br:[[-6,13],[8,6]]});R(44,58,18,12,CA);R(58,58,4,12,'#d8a0a8');R(42,56,22,3,'#3a8a90');for(const x of [46,53])R(x,61,4,4,LU);
  L(88,64,101,56,TE,2);pg(m,0,60,14,66,72,67,98,59,92,76,84,88,12,88,4,78);pg(o,70,67,98,59,92,76,84,88,60,88);pg(CA,0,60,14,66,72,67,98,59,97,62,72,70,14,69,1,63);for(const y of [74,79])L(5,y,90-(y-74)*.6,y,mix(m,'#4a2a48',.4));pg(CO,5,81,88,81,84,88,12,88);R(4,80,85,1,CA);
  for(let i=0;i<4;i++){const x=14+i*8;EB(x,71,5,5,CA);R(x+1,72,3,3,LU)}txt('ΘΗΡΑ',62,72,LZ,1,.5);EB(82,68,6,4,ZZ);P(85,69,INK);P(85,70,INK);L(1,58,1,62,TE,2);EB(-1,53,5,6,LU);
  for(let k=0;k<9;k++)R(10+k*9,88+k%2,7,1,k%2?'#ffc890':'#c86a90')}));
const pulpito=n=>memo('pul'+n,()=>draw(24,20,()=>{for(let i=0;i<5;i++)tl(i%2?PO:PM,2,9+i*2,12,8+i*2.5,15,6+i*3.4,17);tl(PM,2,9,12,5,11,3,6+n);EB(7,4,12,11,PO);EB(7,4,11,10,PM);EB(8,5,4,3,PL);for(const x of [9,14]){R(x,8,3,3,ZZ);R(x,9,2,2,INK)}R(12,12,2,1,'#6a2450');EB(8,2,10,4,ZZ);R(8,5,10,1,AZ);pecito(4,4+n,'#8ac0d8')}));
const flota=()=>memo('flo',()=>draw(30,26,()=>{const c=G2;g.translate(2,1);pg(c,7,8,7,2,12,5);pg(c,14,5,19,2,19,8);EB(6,4,14,11,c);R(12,4,1,2,'#c88a58');R(14,4,1,2,'#c88a58');R(7,8,5,3,INK);R(14,8,5,3,INK);R(11,8,4,1,INK);P(8,8,TQ);P(15,8,TQ);P(13,11,'#d06a6a');R(12,13,3,1,'#a86a70');EB(8,13,10,6,c);tl(c,2,8,15,4,12,3,8);
  EB(1,14,25,8,'#fff4e0');for(const [a,b] of [[1,4],[10,7],[22,4]])R(a,15,b,6,'#e8505a');R(4,15,19,1,ZZ);R(0,21,27,3,T3.ag[2]);for(let i=0;i<4;i++)R(1+i*7,20+i%2*2,6,1,i%2?'#ffd8a0':'#e88c90')}));
const seca=n=>memo('seca'+n,()=>draw(14,18,()=>{const x=6;R(x,0,2,3,'#e8c070');EB(x-4,2,10,9,'#e87a70');EB(x-3,3,4,3,'#fcb49c');R(x-3,6,3,2,INK);R(x+2,6,3,2,INK);R(x,6,2,1,INK);P(x-2,6,TQ);P(x+3,6,TQ);R(x,9,2,1,'#8a3050');for(let i=0;i<5;i++)tl(i%2?'#e87a70':'#c85a68',1,x-3+i*2,10,x-4+i*2+(n?1:0),13,x-4+i*2-(n?1:0),16+i%2)}));
const pesca=n=>memo('pes'+n,()=>draw(52,46,()=>{const c=CA,k='#e2a877';R(10,30,8,3,'#4a4a80');R(16,32,2,5,'#4a4a80');R(16,37,3,1,'#5a4a58');R(9,23,7,9,c);for(let j=24;j<31;j+=2)R(9,j,7,1,'#5a80c0');EB(8,16,9,9,k);R(9,20,8,5,'#f0ecec');R(8,18,3,5,'#f0ecec');P(13,20,INK);P(15,20,INK);R(8,14,9,3,AZ);R(15,16,4,1,'#24508e');L(13,25,20,29,c,2);R(20,28,2,2,k);tl('#a87048',1,20,30,36,17-n,50,10-n);R(21,29,3,3,HI)}));
const P1={w:420,perfil:[[14,-64,112,4]],
fondo(w){const e=P1,py=x=>-rd(perfilE(e,x)),Y=YP;
  // el acantilado, que baja hasta el agua
  const cum=x=>x<20?-104+(x<16?(16-x)**2*.24:0)+4*sin(x*.3):-104+(x-20)*.60+5*sin(x*.16)+3*sin(x*.37);
  for(let x=0;x<214;x++){const T=rd(cum(x)+(x>170?(x-170)**2*.034:0)),gu=hs(fl(x/4),7);for(let y=T;y<Y;y++){let c=mix(roca(x,y-T*.5,6),'#c86480',.3);if(gu>.7||y<T+2)c=mix(c,'#ffb080',.16);if(gu<.28)c=mix(c,VI,.14);if(hs(x>>1,(y+200)>>1)>.93)c=lt(c,.15);P(x,y,c)}}
  for(const [x,d] of [[30,1],[58,5],[92,3],[150,2],[182,0]])mata(x,rd(cum(x))+d+4);
  // casitas de colores metidas en la roca, una por escalón
  const casa=(x,b,ww,hh,c,p,o={})=>{EB(x-3,b-hh-9,ww+6,20,mix(NG,VI,.4));cal(x,b-hh,ww,b,c);puerta(x+4,b,13,22,p);if(ww>26)vent(x+ww-11-(o.luz?0:0),b-hh+9,7,10,{c:p,luz:o.luz})};
  casa(0,py(0)+6,34,46,'#f0a878',AZ,{luz:1});casa(38,py(56)+8,34,48,'#f4ecdc','#d85060');casa(76,py(96)+6,36,46,'#e890a0','#3a9a9c',{luz:1});
  R(4,-60,26,12,CA);for(let i=0;i<4;i++)R(6+i*6,-58,2,9,'#c8a0b8');michi(17,-60,{c:G4,paja:FU,top:TQ,d:1,br:[[-6,13],[11,2]]});R(3,-62,28,2,ZZ);
  bugan([[36,-34,7],[37,-24,6],[72,-12,6],[74,0,7]],5);cupula(94,-1,13);dorm(56,-19,G0);
  // muro de la escalera
  for(let x=0;x<128;x++){const y=py(x+3);R(x,y-13,1,15,'#f0dce0');R(x,y-14,1,2,ZZ);if(x%9===0)R(x,y-8,3,1,'#d8b0c8')}for(const x of [22,64,103])maceta(x,py(x+4)-13,[TQ,'#e87a50',AZ][x%3],x%2?AM:FU);dorm(84,py(88)-13,G3);
  // la taberna, con su toldo de cañas y los pulpos tomando sol en la soga
  EB(124,-6,66,30,mix(NG,VI,.4));cal(128,8,58,Y,'#74b4c4');puerta(132,Y,15,25,CA);vent(164,28,13,15,{c:CA,luz:1});cart('ΤΑΒΕΡΝΑ',157,11,'#3458a8',LZ,1);R(182,8,4,56,sh('#74b4c4',.4));dorm(148,8,G1);
  farol(255,Y,50,1);L(190,33,130,30,'#7a5468');
  // bitas con sogas para la goleta, y la red del pescador
  for(const x of [334,408]){L(x,Y-7,x<350?326:414,Y-24,N2);EB(x-5,Y-10,11,6,MO);R(x-3,Y-8,7,8,MO);R(x-3,Y-9,2,8,'#9a80b0');tl(N2,2,x-4,Y-5,x+4,Y-4)}
  pg('#e0a040',358,Y,361,Y-6,369,Y-9,378,Y-7,384,Y);for(let i=0;i<26;i++)P(361+hs(i,81)*20,Y-1-hs(i,82)*6,i%2?'#a86a3c':'#ffd488');for(const a of [363,370,377])EB(a,Y-4+a%2,4,3,CO);
  R(126,Y-1,w-126,1,'#c890a0');tarde();
},
piso(w,h){suelo(P1,w,h,0,126);encima(()=>{R(0,3,126,h,'#ff805026');R(0,26,126,h,'#5a3a9030')});for(const [x,y] of [[24,56],[96,60],[60,84],[20,110],[100,120]])mata(x,y);dorm(48,70,G0);muelle(w,h,126);
  R(126,8,4,h,'#5a3a5c');for(const [x,y,c,d] of [[170,62,'#f0a050',-1],[186,70,'#f0a050',-1],[250,54,TQ,1],[330,84,'#f07880',-1],[402,58,'#f0d070',1],[300,112,TQ,1],[206,56,TQ,1],[366,66,'#8ac0d8',-1],[376,72,'#8ac0d8',-1],[270,98,'#f0a050',1]])pecito(x,y,c,d);algas(140,h,5);algas(286,h,7);algas(388,h,4);
  // un michi buzo
  {const x=218,y=84;EB(x-11,y-3,17,8,G0);tl(G0,2,x-9,y+2,x-16,y+4,x-20,y+1);R(x-24,y-1,5,3,TQ);pg(G0,x+4,y-4,x+4,y-9,x+8,y-6);EB(x+3,y-7,12,10,G0);EB(x+7,y-4,8,5,'#fff0d0');EB(x+8,y-4,6,4,TQ);P(x+11,y-3,INK);tl(AM,1,x+4,y-1,x+2,y-10);for(let i=0;i<4;i++)EB(x+1+i%2*3,y-17-i*8,2+i%2,2+i%2,'#f0c0d0a0');tl(G0,2,x+3,y+4,x+10,y+7)}
  R(330,112,60,h,'#4a3464')},
vivo(w,t){const Y=YP,b=(k,p)=>rd(sin(t*1.3+k)*(p||1)+.5);
  D(goleta(sin(t*1.1)>0?1:0),316,Y-104);D(pulpito(sin(t*1.7)>0?1:0),330,Y-57);
  D(caique(58,'#3468c0',CO,'ΓΑΤΑ',b(0)>0?1:0),260,Y-66);D(pesca(b(0)>0?1:0),282,Y-60);
  D(flota(),rd(188+sin(t*.35)*4),Y-54+b(2));
  for(let i=0;i<4;i++)D(seca((fl(t*1.6)+i)%2),132+i*13,30+fl(i/2))},
piezas:[{x:190,f:()=>S(64,[50,2],()=>{ // cajones de pescado y el ánfora
  R(0,28,64,22,'#c87840');for(const y of [28,36,44]){R(0,y,64,6,y===36?'#e09850':'#d88a48');R(0,y,64,1,'#f8c078');R(0,y+5,64,1,'#8a4a34')}for(const x of [2,30,58]){R(x,28,4,22,'#a85c38');P(x+1,31,N0);P(x+1,47,N0)}R(-0,25,64,4,LZ);R(0,28,64,1,'#8a4a34');EB(14,33,12,12,LZ);pez(20,39,'#3a80d0');EB(40,33,12,12,LZ);pez(46,39,N3,1);
  R(30,4,32,21,'#2f7ae0');R(30,4,32,2,'#80b4ff');for(const y of [10,16])R(30,y,32,1,A3);R(30,4,3,21,A3);R(59,4,3,21,A3);R(28,0,36,4,LZ);R(28,3,36,1,A3);EB(41,8,11,12,'#ff7a6c');R(44,12,2,2,INK);R(48,12,2,2,INK);for(let i=0;i<4;i++)R(41+i*3,18,2,4,'#ff7a6c')}),pl:[[0,28,25],[28,64,50]]}],
obst:[
 {b:'rl',v:32,x:176,n:8,fps:10,f:i=>memo('aro',()=>giro(8,(u,v,rr)=>rr<8?null:abs((at(v,u)+PI)%(PI*2/3)-PI/3)<.5?CR:v<0&&abs(u)<4?'#ffc83c':'#f03c50'))[i]},
 {b:'hp',v:24,bh:15,per:.85,n:2,x:352,f:i=>S(20,13,()=>{const c='#28a0e8';EB(1,3-i,14,9,c);EB(3,7-i,10,4,'#ffe070');PG(i?[[12,7],[19,0],[19,8]]:[[12,7],[19,5],[19,12]],'#1a68b8');EB(2,3-i,5,5,ZZ);R(3,5-i,2,2,INK);P(1,9-i,N3);pg('#1a68b8',7,4-i,12,0,12,4-i);R(9,6-i,1,3,'#1a68b8')})},
 {b:'st',x:388,f:()=>S(14,16,()=>{pg('#ffc030',1,7,13,7,11,16,3,16);R(0,6,14,3,'#ffe890');R(4,12,6,2,'#e08020');EB(2,-1,10,9,'#20b088');R(4,3,2,2,ZZ);R(8,3,2,2,ZZ);P(4,4,INK);P(8,4,INK);R(0,8,2,4,'#20b088');R(12,8,2,3,'#20b088')})}
]};
SAN.esc.puerto=P1;

/* ---------- cola: el muelle, con la fila de gatos que espera pescado ---------- */
const fila=(c,n)=>memo('fil'+c+n,()=>draw(20,26,()=>{const o=GAT[c],s=sh(o,.3);tl(s,2,12,23,16,22,n?17:15,17,n?15:17,14);EB(4,13,11,12,o);R(9,14,1,8,s);pg(o,4,10,4,4,8,7);pg(o,11,7,15,4,15,10);EB(3,6,13,10,o);for(const a of [7,9,11])R(a,6,1,3,s)}));
const salta=n=>memo('sal'+n,()=>draw(20,20,()=>{g.translate(10,10);const c='#a8dcec';if(n===1)pecito(0,0,c,1);else{const d=n?1:-1;for(let i=-3;i<4;i++){const m=2-abs(i)*.45;R(i-m/2,d*i-m/2,m+1,m+1,c)}pg(c,-3,-3*d,-7,-3*d-1,-4,-7*d);P(2,2*d,INK)}}));
SAN.esc.cola={w:240,
fondo(w){for(const a of [-54,66,186])for(let i=0;i<=120;i++){const x=a+i,u=i/120,y=rd(-51+u*(1-u)*44);if(x<-24||x>264)continue;P(x,y,MO);if(i%12===6){R(x-2,y+1,4,5,'#ffe08a40');R(x-1,y+1,2,3,['#fff0a8','#ff9a8c','#a8e0e0'][(x+240)%3])}}
  L(177,-6,189,-20,N2);L(55,-6,49,-20,N2);farol(66,0,46,1);farol(186,0,46,1);
  for(const x of [55,177]){EB(x-5,-11,11,6,MO);R(x-3,-8,7,8,MO);R(x-3,-10,2,9,'#9a80b0');tl(N2,2,x-4,-5,x+4,-4)}
  // redes amarillas con un gato encima, y el cartel: PESCADO
  {const x=159,Y=0;pg('#e0a040',x-14,Y,x-11,Y-9,x-3,Y-13,x+6,Y-11,x+13,Y);for(let i=0;i<34;i++)P(x-11+hs(i,81)*22,Y-1-hs(i,82)*9,i%2?'#a86a3c':'#ffd488');for(const a of [-10,-2,7])EB(x+a,Y-5+a%3,5,4,'#e8584a');dorm(x+2,Y-11,G2)}
  cart('ΨΑΡΙ',67,-31,'#3458a8',LZ);tarde()},
piso(w,h){muelle(w,h,0);for(const x of [44,170]){EB(x-7,12,15,15,'#46345c');EB(x-3,16,7,7,'#c89898')}for(const [x,y,c,d] of [[30,56,'#f0a050',-1],[110,72,TQ,1],[124,80,TQ,1],[206,60,'#f07880',-1],[170,100,'#f0d070',-1],[60,92,'#8ac0d8',1],[70,98,'#8ac0d8',1]])pecito(x,y,c,d);algas(56,h,5);algas(196,h,6)},
vivo(w,t){const k=sin(t*1.3)>0?1:0;D(caique(50,'#e0a03c','#3a8a90','ΝΙΚΗ',k),187,-64);D(caique(46,'#c84a5a',CA,'ΕΛΛΗ',1-k),2,-64);
  const q=t%3.2,u=q/1.3;if(u<1){const x=88+u*36,y=-20-sin(u*PI)*30;D(salta(u<.35?0:u<.65?1:2),rd(x-10),rd(y-10))}if(q<.3||(q>1.2&&q<1.6)){const x=q<1?88:124;R(x-5,-20,3,1,LZ);R(x+3,-21,3,1,LZ);R(x-3,-23,1,2,LZ);R(x+2,-24,1,2,LZ)}
  [3,1,2,0].forEach((c,i)=>D(fila(c,(fl(t*1.8)+i)%2),76+i*15,-25+(u<1&&fl(t*5+i)%4===0?-1:0)))}
};
}
/* Santorini: las cúpulas azules recién pintadas (cupulas), la parada de burros (burros) y la panadería con su horno de leña (panaderia). Todo baja hacia el puerto. */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+7.7)*43758.5453;return q-fl(q)};
const W0='#f6f2ea',W1='#e2e2ee',W2='#b8c0dc',W3='#8f9cc6',AZ='#2f6ac0',TU='#5ab8c8',FU='#d84a8a',OC='#d8a860',HO='#4a4468',MA='#9a6a4a';
const sh=(c,k=.2)=>mix(c,'#4a4a90',k),aire=(c,k=.16)=>mix(c,'#dfe6f2',k);
const vuelta=cv=>flipX(cv),pone=(cv,x,y)=>g.drawImage(cv,rd(x-cv.width/2),rd(y-cv.height)); // x = centro, y = pie

/* ---------- arquitectura encalada ---------- */
const muro=(x,y,w,h,o={})=>{const s=max(3,rd(w*.11));R(x,y,w,h,'#efebea');R(x,y,2,h,'#fffaf0');R(x+w-s,y,s,h,W2);R(x+w-s-3,y,3,h,'#d3d7e8');
  for(let i=0;i<w*h/170;i++)R(x+4+hs(x+i,1)*(w-s-16),y+5+hs(x+i,2)*(h-7),4+hs(i,3)*7,1,i%3?W1:'#fdf9f2');if(!o.liso){R(x-1,y-2,w+2,3,'#fffdf6');R(x+w-s,y-2,s+1,3,W1);R(x,y+1,w,1,W2)}};
// cúpula: luz de arriba a la izquierda, en bandas, con sus costillas
const AZU=['#8fbdf0','#5f98de','#3f7ccf','#2f6ac0','#27579f','#214a88'];
const cupula=(cx,y,w,h,n=6,q=2)=>{for(let j=0;j<h;j++){const v=1-(j+.5)/h,m=(1-v**q)**(1/q)*w/2;for(let i=-fl(m);i<m;i++){const u=i/m,l=u*.62*(m/w*2)-v*.62+.38,a=(Math.asin(clamp(u,-1,1))/PI+.5)*n,c=clamp(rd(l*4.2+1.4),0,4);P(cx+i,y-h+j,AZU[abs(a-rd(a))<.07&&j>h*.12?c+1:c])}}};
const cruz=(x,y,c='#fffaf0')=>{R(x-1,y-11,2,11,c);R(x-4,y-8,8,2,c);R(x+1,y-6,1,6,W2)};
const arco=(x,y,w,h,c)=>{EB(x,y,w,w,c);R(x,y+w/2,w,h-w/2,c)};
const vent=(x,y,w=10,h=13,o={})=>{R(x-2,y-2,w+4,h+3,'#fffaf0');R(x,y,w,h,o.luz?'#ffd890':HO);if(!o.luz)PG([[x+1,y+h],[x+w*.6,y],[x+w-1,y],[x+w*.4,y+h]],'#6a7ab0');R(x+w/2,y,1,h,'#7aa8e0');R(x,y+h/2,w,1,'#7aa8e0');if(o.post!==0)for(const a of [x-6,x+w+2]){R(a,y-1,4,h+1,aire(AZ,.12));for(let j=1;j<h;j+=2)R(a,y+j,4,1,aire('#24508e',.1))}R(x-3,y+h+1,w+6,2,W2)};
const puerta=(x,y,c=AZ,o={})=>{c=aire(c,.08);R(x-3,y-33,21,33,'#fffaf0');EB(x-3,y-37,21,12,'#fffaf0');R(x,y-27,15,27,sh(c,.3));EB(x,y-34,15,15,'#6a7ab0');R(x+1,y-26,13,26,c);R(x+7,y-26,1,26,sh(c,.35));for(const a of [3,9])for(const b of [-23,-12])R(x+a,y+b,3,8,sh(c,.2));P(x+6,y-13,'#ffe0a0');R(x-3,y-1,21,1,W2)};
const mata=(x,y,w,h,k=0)=>{for(let i=0;i<w*h/26;i++){const a=hs(i,x),b=hs(i,x+1);EB(x+a*w-3,y-b*h-2,6,5,i%3?'#5a9a6a':'#46805e')}for(let i=0;i<w*h/13;i++){const a=hs(i,x+3),b=hs(i,x+4)**.8;EB(x+a*w-2,y-b*h-3,4+i%2,4,[FU,'#e86aa4','#b83a7c','#f48ab8'][(i+k)%4])}for(let i=0;i<w/5;i++)P(x+hs(i,x+5)*w,y+hs(i,9)*4,'#e86aa4')}; // buganvilla
const maceta=(x,y,c=AZ,f=0)=>{for(const [a,b] of [[-5,-13],[-2,-16],[2,-17],[5,-13],[0,-13]])EB(x+a-2,y+b,6,6,a%2?'#5a9a6a':'#478a5e');if(f)for(const [a,b] of [[-4,-14],[0,-17],[4,-15],[1,-12]])EB(x+a-1,y+b,3,3,f);PG([[x-5,y-8],[x+6,y-8],[x+4,y],[x-3,y]],aire(c));R(x-6,y-9,13,2,aire(lt(c,.3)));R(x+2,y-7,2,6,sh(c,.25))};
const vasija=(x,y,k=1,c='#c87a50')=>{c=aire(c,.1);const w=rd(13*k),h=rd(18*k);EB(x-w/2,y-h*.85,w,h*.7,c);PG([[x-w/2+1,y-h*.5],[x+w/2,y-h*.5],[x+w*.24,y],[x-w*.22,y]],c);R(x-w*.22,y-h,w*.46,h*.25,c);R(x-w*.3,y-h-1,w*.62,2,lt(c,.25));EB(x-w*.36,y-h*.75,w*.22,h*.4,lt(c,.3));R(x-w/2+1,y-h*.5,w-2,1,'#fff0d8')};
const pretil=(e,x0,x1,h=12)=>{for(let x=x0;x<x1;x++){const y=-rd(perfilE(e,x+.5));R(x,y-h,1,h+9,'#d9deee');R(x,y-h,1,2,'#fffdf6');R(x,y-h+2,1,1,W2);if(y!==-rd(perfilE(e,x-.5)))R(x-1,y-h-5,2,12,W2)}}; // murito que baja con la escalera

/* ---------- vecinos ---------- */
const GA=['#e8965a','#8a88a0','#f2e6d4','#5a5270','#d8b088'];
const dormido=(x,y,k=0,d=1)=>{const c=aire(GA[k%5],.1),F=(a,b,w,h,q)=>EB(d>0?x+a:x-a-w,y+b,w,h,q);F(-9,-8,18,8,c);F(-5,-8,10,3,lt(c,.25));F(-4,-3,13,3,sh(c,.2));F(4,-9,8,7,c);PG([[x+d*5,y-6],[x+d*5,y-11],[x+d*8,y-8]],c);PG([[x+d*9,y-8],[x+d*11,y-11],[x+d*12,y-6]],c);F(6,-5,2,1,INK);F(9,-5,2,1,INK);for(let i=0;i<3;i++)F(-7+i*4,-8,2,4,sh(c,.22))};
const sentado=(x,y,k=0,o={})=>{const c=aire(GA[k%5],.08),l=lt(c,.35);TL([[x+4,y-1],[x+8,y-2],[x+8,y-7]],c,2);EB(x-5,y-11,11,12,c);EB(x-3,y-8,6,8,l);EB(x-6,y-20,12,10,c);for(const s of [-1,1]){PG([[x+s*6,y-15],[x+s*6,y-23],[x+s*1,y-19]],c);P(x+s*4,y-19,'#f0a0a8')}for(const s of [-3,2]){if(k%5===1||k%5===3)R(x+s-(s<0),y-16,2,2,'#f0e08a');R(x+s,y-16,1,2,INK)}R(x-1,y-14,2,1,'#e87a8a');R(x-4,y-1,3,1,l);R(x+2,y-1,3,1,l);if(o.dor){R(x-4,y-16,3,1,INK);R(x-4,y-17,3,1,c);R(x+1,y-17,3,1,c);R(x+1,y-16,3,1,INK)}};
// michi parado, vestido. br = manos [izquierda, derecha] respecto de los pies
const michi=(x,y,o={})=>{const c=aire(GA[(o.k||0)%5],.06),l=lt(c,.4),d=o.d||0,top=aire(o.top||TU,.06),bot=o.bot||sh(top,.35);TL([[x-3,y-6],[x-7,y-5],[x-8,y-9]],c,2);R(x-3,y-5,3,5,bot);R(x+1,y-5,3,5,bot);R(x-4,y-1,4,1,c);R(x+1,y-1,4,1,c);EB(x-5,y-13,11,10,top);R(x-1,y-12,1,8,sh(top,.12));
  for(const s of [-1,1]){PG([[x+s*6,y-15],[x+s*6,y-23],[x+s*1,y-18]],c);P(x+s*4,y-19,'#f0a0a8')}EB(x-6,y-20,13,11,c);EB(x-3+d,y-14,7,4,l);if(o.gafas){R(x-5+d,y-16,11,1,INK);R(x-4+d,y-16,4,3,INK);R(x+2+d,y-16,4,3,INK)}else if(o.ríe){for(const a of [-3,2]){P(x+a+d,y-15,INK);P(x+a+d+1,y-16,INK);P(x+a+d+2,y-15,INK)}R(x-1+d,y-13,4,3,'#a83a50')}else{R(x-3+d,y-16,1,2,INK);R(x+3+d,y-16,1,2,INK)}if(!o.ríe)P(x+d,y-14,'#e87a8a');
  if(o.gorro)o.gorro(x,y-20);if(o.del)R(x-3,y-9,7,5,o.del);for(const [i,m] of (o.br||[[-6,-7],[6,-7]]).entries()){L(x+(i?4:-5),y-10,x+m[0],y+m[1],sh(top,.16),2);R(x+m[0],y+m[1],2,2,c)}};
const paja=(x,y,c='#e8c46a',b=FU)=>{R(x-8,y,17,2,aire(c));R(x-8,y+1,17,1,sh(c,.2));EB(x-4,y-5,9,8,aire(c));R(x-4,y-1,9,1,b)};
// persona: x = centro, y = pies, 21 px
const gente=(x,y,o)=>{const d=o.d||1,s=o.sk||'#e8b890',top=aire(o.top||AZ,.08),pe=o.pelo||'#4a3228',F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,y+b,w,h,c);if(o.falda)PG([[x-3,y-9],[x+4,y-9],[x+6,y-1],[x-5,y-1]],aire(o.falda,.06));else{F(-2,-7,2,6,o.bot||'#4a5a8a');F(1,-7,2,6,o.bot||'#4a5a8a')}F(-2,-1,3,1,'#5a4a68');F(1,-1,3,1,'#5a4a68');F(-3,-15,7,8,top);F(-3,-15,1,8,sh(top,.25));if(o.del)F(-1,-13,5,10,o.del);EB(x-3,y-21,7,7,s);F(-3,-21,7,2,pe);F(-3,-20,2,4,pe);
  if(o.ríe){F(0,-18,2,1,INK);F(3,-18,1,1,INK);F(1,-16,3,2,'#a83a50')}else{F(1,-18,1,1,INK);F(3,-18,1,1,INK)}if(o.bigo)F(1,-16,4,1,pe);if(o.rod)EB(x-d*2-3,y-24,6,5,pe);if(o.velo)PG([[x-d,y-22],[x-d*4,y-21],[x-d*9,y-4],[x-d*3,y-9]],'#fffaf0');if(o.gorra){F(-3,-22,7,3,o.gorra);F(3,-20,3,1,sh(o.gorra,.3))}
  for(const [i,m] of (o.br||[[-4,-8],[4,-8]]).entries()){L(x+(i?3:-3),y-14,x+m[0],y+m[1],sh(top,i?.05:.25),2);R(x+m[0],y+m[1],2,2,s)}};

/* ---------- suelo: canto encalado, adoquines y las franjas de la caldera ---------- */
const CAP=[['#c8bcc4',9],['#a85a50',13],['#5a4654',8],['#8a4a48',15],[OC,9],['#6e4650',17],['#4a3a48',12],['#a0564c',16],['#c49262',8],['#7c464a',20],['#4a3a48',14],['#94504a',18],['#5a4654',40]];
// la roca, igual para todo el camino: en x=0 y en x=w las franjas tienen la misma altura, así calza con cualquier vecina
const bo=(x,k,w)=>rd(2.4*sin(x/w*2*PI*(2+k%3)+k*2)+1.6*sin(x/w*2*PI*(7+k%4)+k));
SAN.franja=(w,h,sd)=>{R(0,0,w,h,'#4a3a48');
  for(let x=0;x<w;x++){let y=20;CAP.forEach(([c,n],k)=>{const a=y+bo(x,k,w);R(x,a,1,n+6,c);P(x,a,lt(c,.16));if((x*7+k*5)%11<3)P(x,a+n-2,dk(c,.16));y+=n})}
  let y=20;CAP.forEach(([c,n],k)=>{for(let i=0;i<w/9;i++){const x=hs(i,k+sd)*(w-9)+4,b=y+4+hs(i,k+20)*(n-6);if(k%3===2){R(x,b,1,min(7,n-3),dk(c,.2));R(x+1,b,1,min(5,n-4),lt(c,.1))}else if(k%3===1){R(x,b,5+hs(i,4)*8,1,i%2?lt(c,.2):dk(c,.2))}else{EB(x,b,4+i%3,3,dk(c,.2));R(x+1,b,2,1,lt(c,.25))}}y+=n});
  return x=>24+bo(x,3,w)};
const suelo=(w,h,sd,cuevas)=>{const al0=SAN.franja(w,h,sd),al=x=>al0(x)+(x%23<3?3:0);R(0,0,w,3,'#fffaf0');R(0,3,w,1,W2);R(0,4,w,6,'#a49cb4');for(let i=0;i*9<w+9;i++){const x=i*9-(i%2)*2;R(x,4,8,2+i%2,'#c6bed0');R(x+1,7,6,2,'#b6aec4');P(x+8,5,'#80789a')}R(0,10,w,1,'#8a84a8');
  for(let x=0;x<w;x++){const b=al(x);R(x,11,1,b-11,'#f0ecea');R(x,b-3,1,3,W1);R(x,b,1,1,W2);R(x,b+1,1,2,'#3a2e4070')}R(0,11,w,2,W2);for(let i=0;i<w/16;i++)R(hs(i,sd+7)*(w-12),15+hs(i,8)*6,5+hs(i,9)*7,1,W1);
  for(let i=0;i<w/46;i++){const x=hs(i,sd+3)*(w-16),b=62+hs(i,sd+4)*(h-90);for(let j=0;j<5;j++)EB(x+j*3-1,b-hs(j,i)*5,5,4,j%2?'#6a9a6a':'#4e7e5e');P(x+5,b-4,'#f0e0e8');P(x+10,b-3,'#f0a0c8')} // alcaparras en la roca
  for(const [x,b,q] of cuevas){R(x-4,b-31,34,33,'#f0ecea');EB(x-4,b-39,34,24,'#f0ecea');R(x+27,b-29,3,30,W2);R(x-6,b+1,38,3,'#fffaf0');R(x-6,b+3,38,1,W2);arco(x,b-31,24,32,HO);q(x+12,b)}}; // casitas cavadas en la roca

/* ---------- lo que se juega ---------- */
const tabla=(x,y,w)=>{R(x,y,w,3,'#e8dcc0');R(x,y,w,1,CREAM);R(x,y+2,w,1,'#a89cb8')};
// cúpula trampolín + terraza
const trampolin=(L,o={})=>S([L,2],[54,14],(w,h)=>{const u=50; // la cúpula es gordita: arriba es casi plana y rebota
  R(3,46,44,8,'#fffaf0');R(38,46,9,8,W2);for(let i=0;i<4;i++){arco(8+i*9,48,5,6,AZ);P(8+i*9,50,'#8fbdf0')}R(1,44,48,3,'#fff');R(1,46,48,1,W3);cupula(25,44,48,16,6,3.4);R(6,26,38,2,'#ffd23a');R(6,26,38,1,'#fff4c0');R(8,28,34,1,'#1c3f78');
  for(let i=0;i<3;i++){R(12+i*11,34,5,1,'#fff');PG([[12+i*11,34],[14.5+i*11,31],[17+i*11,34]],'#fff')}
  if(L>u){const x=u,n=L-u;R(x,3,n,51,'#fbf7f0');R(x,3,2,51,'#fff');R(x+n-6,3,6,51,W2);R(x,6,n,1,W2);const a=x+rd(n/2)-7;R(a-2,24,18,30,'#fff');arco(a,24,14,30,'#24508e');R(a+1,30,12,24,o.c||'#e04a4a');R(a+6,31,1,23,'#5a2040');R(a+9,42,2,2,'#ffd23a');EB(a+2,25,10,8,'#ffd88a');R(a+6,25,1,6,'#fff');R(x+3,13,n-12,1,W1);for(let i=0;i<fl(n/7);i++)PG([[x+3+i*7,8],[x+9+i*7,8],[x+6+i*7,12]],[FU,'#ffd23a',TU][i%3]);R(x,0,n,4,'#fff');R(x,0,n,1,CREAM);R(x,3,n,1,W3);
    for(const [i,c] of [[0,'#ff5a9a'],[1,'#ffd23a']]){const q=x+(i?n-9:3);R(q,47,6,7,'#c8643c');R(q,47,6,1,'#f0a070');EB(q-1,41,8,7,'#3f9a5a');P(q+1,42,c);P(q+4,43,c);P(q+3,41,c)}}});
// gaviota que trae algo colgado de una soguita: así lo que cuelga siempre sale de algo
const gaviota=(n,h,fn)=>S(24,h,()=>{fn();R(12,8,1,h-20,'#8a5a3a');EB(5,3,14,7,'#ffffff');EB(1,2,7,6,'#fff');P(3,4,INK);R(0,5,2,2,'#ff9a2a');R(17,4,5,2,'#5a6488');PG(n?[[7,5],[16,5],[21,12],[13,10]]:[[7,5],[16,5],[22,-1],[13,0]],'#9ab0dc');R(12,9,2,2,'#ff9a2a')});
const oDorm=()=>S(20,12,()=>{R(1,8,18,4,'#2f6ac0');R(1,8,18,1,'#8fbdf0');P(0,9,'#ffd23a');P(19,9,'#ffd23a');EB(4,1,15,9,'#ff9a3a');EB(0,1,9,8,'#ff9a3a');PG([[1,4],[1,-1],[4,2]],'#ff9a3a');PG([[5,2],[8,-1],[8,4]],'#ff9a3a');R(2,5,2,1,INK);R(5,5,2,1,INK);P(4,6,'#ff5a7a');for(let i=0;i<3;i++)R(10+i*3,1+i%2,1,4,'#d8601a');R(6,9,10,1,'#ffd0a0')});

/* ============ 1. CÚPULAS: la cúpula grande recién pintada ============ */
const REIR=n=>memo('novios'+n,()=>draw(60,42,()=>{ // la novia saca la foto; el novio se tienta y se va de espaldas al agua
  gente(14,40,{sk:'#e0a878',top:'#fffaf0',falda:'#fffaf0',velo:1,pelo:'#5a3a2a',ríe:1,br:[[-4,-9],[9,-19]]});R(23,20,2,1,'#6a5a80');R(25,16,3,6,INK);R(25,17,1,4,'#8fd6ff');EB(12,26,4,3,FU);
  const a=[0,2,4,2][n];L(38,40,40+a,33,'#3a3a68',2);L(42,40,43+a,33,'#3a3a68',2);PG([[38+a,34],[45+a,34],[47+a*2,26],[40+a*2,25]],'#3f4f8a');R(41+a*2,27,3,5,'#fffaf0');P(42+a*2,28,FU);const x=40+a*2.4,y=18+a*.5;EB(x,y,8,8,'#e8b890');R(x+1,y,7,2,'#3a2a30');R(x+6,y+1,2,4,'#3a2a30');R(x+1,y+3,2,1,INK);R(x+4,y+3,2,1,INK);R(x+1,y+5,4,2,'#a83a50');L(40+a*2,27,34+a,20+a*2,'#34447a',2);R(33+a,19+a*2,2,2,'#e8b890');L(47+a*2,28,52+a,21-a,'#34447a',2);R(52+a,20-a,2,2,'#e8b890');
  txt('ΧΑ',(n%2?30:27),4+n%2*2,aire('#24508e',.1));if(n!==0)txt('ΧΑ!',44,1+n,FU)}));
const PINTOR=n=>memo('pintor'+n,()=>draw(40,34,()=>{michi(14,32,{k:0,top:'#f2e6d4',bot:'#5a78b0',d:2,br:[[-6,-8],[14,-13+n*4]],gorro:(x,y)=>{PG([[x-4,y+1],[x+4,y+1],[x,y-3]],W0);R(x-4,y+1,9,1,W1)}});L(29,20+n*4,33,15+n*4,MA,1);R(31,11+n*4,3,8,'#24508e');R(33,11+n*4,2,8,'#8fbdf0');R(4,24,1,3,'#6a5a80')}));
const FLOTA=n=>memo('flota'+n,()=>draw(54,42,()=>{g.translate(0,n);const c=GA[1],l=lt(c,.4); // un michi a escala, tirado en su colchoneta
  EB(7,28,9,8,'#ffd070');for(let i=0;i<8;i++)R(8+i*5,33,5,5,i%2?'#fffaf0':'#e8584a');R(8,33,40,1,'#fff0d8');R(8,37,40,1,'#b8405a');
  EB(18,26,18,8,c);EB(20,26,12,3,l);L(33,30,40,28,c,3);R(39,26,3,4,l);L(33,32,42,32,sh(c,.15),3);TL([[19,32],[14,33],[11,37]],sh(c,.2),2);
  for(const s of [-1,1]){PG([[15+s*6,23],[15+s*6,15],[15+s,20]],c);P(15+s*4,19,'#f0a0a8')}EB(9,18,13,11,c);EB(13,24,7,4,l);R(10,22,11,1,INK);R(11,22,4,3,INK);R(17,22,4,3,INK);P(12,22,TU);P(18,22,TU);P(16,25,'#e87a8a');
  L(24,28,27,24,sh(c,.15),2);R(26,18,4,6,'#ffd070');R(26,18,4,1,'#fff0c0');L(28,18,30,14,'#e8584a',1);
  R(5,38,44,1,'#c8f0f0');R(10,40,14,1,'#a0dce4');R(30,39,12,1,'#a0dce4')}));
const CAMP=n=>memo('camp'+n,()=>draw(17,16,()=>{const s=(n-1)*3;L(8,0,8+s*.4,3,MA,1);PG([[6+s*.4,2],[11+s*.4,2],[13+s,11],[3+s,11]],'#c89848');R(6+s*.7,3,2,8,'#f0d088');R(2+s,11,12,2,'#a87838');R(7+s*1.4,13,3,2,'#7a5638')}));
const eCup={w:400,perfil:[[150,-40,64,5],[352,-25,40,5]],
fondo(w){const e=eCup;
  // terraza de la izquierda y la iglesia: el cuerpo, el tambor y la cúpula grande
  muro(0,-86,30,90);vent(10,-74,9,12);mata(-6,-60,24,30);
  muro(26,-66,130,70);muro(38,-80,106,15);for(let i=0;i<9;i++){const x=43+i*11;arco(x,-77,7,12,i%3===1?'#ffd890':HO);R(x+3,-77,1,12,'#fffaf0');R(x+8,-77,2,12,i>6?W3:W2)}
  R(34,-83,114,4,'#fffdf6');R(128,-83,20,4,W1);R(34,-80,114,1,W3);cupula(91,-83,106,49,11);
  // la mitad todavía está despintada: celeste gastado, con el borde fresco del rodillo
  for(let j=0;j<46;j++){const y=-129+j,m=sqrt(1-((46-j)/49)**2)*53,x0=91-fl(m)+1,x1=min(91-m*.32+3*sin(j*.9),91);for(let x=x0;x<x1;x++){const k=(x-x0)/max(1,m);P(x,y,hs(fl(x/5),fl(j/2)+3)>.9?'#d8e0ea':k<.12?'#c4dcf0':k<.42?'#b0cde8':'#9cbce0')}for(let q=0;q<(j%7<2?4:2);q++)P(x1+q,y,'#1f4a90')}
  R(85,-139,13,8,'#fffaf0');R(94,-139,4,8,W2);cupula(91,-138,13,6,3);cruz(91,-142);
  vent(44,-50,10,14);vent(126,-50,10,14);puerta(84,0,AZ);EB(84,-60,15,15,'#fffaf0');EB(86,-58,11,11,AZ);R(91,-58,1,11,W0);R(86,-53,11,1,W0);mata(112,0,18,22);
  R(-2,0,2,1,W0);dormido(134,-66,3);sentado(35,-66,1,{dor:1});
  // campanario de tres campanas, plantado en la escalera
  const bx=160;R(bx,-34,46,80,'#efebea');muro(bx,-86,46,130);R(bx-2,-37,50,3,'#fffdf6');R(bx-2,-34,50,1,W2);for(const x of [bx+4,bx+25]){arco(x,-68,16,29,'#a8cbe4');R(x+13,-60,3,21,W3);R(x,-66,16,2,MA)}
  PG([[bx+3,-86],[bx+12,-104],[bx+34,-104],[bx+43,-86]],'#efebea');PG([[bx+34,-104],[bx+43,-86],[bx+36,-86],[bx+30,-104]],W2);arco(bx+15,-101,16,15,'#a8cbe4');R(bx+15,-99,16,2,MA);R(bx+11,-106,25,3,'#fffdf6');cupula(bx+23,-106,22,10,4);cruz(bx+23,-115);
  vent(bx+17,-24,11,14,{luz:1});mata(bx+32,-10,16,26,1);
  // pileta infinita: el borde derrama hacia la terraza
  const p=40;muro(206,p-92,20,96);muro(222,p-60,170,64);R(224,p-84,176,24,'#58b4ca');for(let i=0;i<60;i++){const y=p-83+hs(i,1)*20;R(226+hs(i,2)*160,y,5+hs(i,3)*11,1,i%3?'#86d2dc':'#3f98b8')}R(224,p-86,176,2,'#fffdf6');R(224,p-84,176,1,'#3f88b0');R(222,p-62,136,4,'#a8e4e8');R(222,p-62,136,1,'#e8fbfa');
  for(let i=0;i<44;i++){const x=228+i*3;R(x,p-58,2,16+hs(i,6)*22,i%3?'#8fd4de90':'#c8f0f0a0')}
  for(let i=0;i<4;i++){const x=234+i*31;arco(x,p-34,19,34,W3);arco(x+2,p-32,17,32,'#7a86b8')}vasija(243,p,1);sentado(275,p,4);vasija(306,p,.8,'#4a86c0');dormido(336,p,2,-1);
  for(const x of [344,351])TL([[x,p-88],[x,p-93],[x+2,p-93],[x+2,p-66]],W2,1);for(let i=0;i<4;i++)R(345,p-82+i*5,8,1,W0);EB(301,p-81,10,10,'#fffaf0');PG([[306,p-76],[302,p-81],[308,p-81]],'#e8584a');PG([[306,p-76],[310,p-79],[310,p-73]],'#ffd070');PG([[306,p-76],[302,p-72],[308,p-71]],AZ);R(299,p-72,14,1,'#c8f0f0');
  EB(241,p-80,14,11,GA[0]);for(const s of [-1,1])PG([[248+s*7,p-76],[248+s*7,p-84],[248+s*2,p-80]],GA[0]);R(242,p-77,12,5,'#24508e');R(243,p-76,4,3,'#c8f0f0');R(249,p-76,4,3,'#c8f0f0');TL([[256,p-70],[257,p-84]],FU,2);R(237,p-70,24,1,'#c8f0f0');R(240,p-68,16,1,'#a0e0e4');
  // sombrilla de paja y michi al sol
  R(238,p-112,2,28,MA);PG([[222,p-106],[239,p-122],[256,p-106]],aire('#d8b468'));for(let i=0;i<9;i++)R(223+i*4,p-107,2,3,'#b89048');
  // baranda donde posan los novios, con una canasta de flores, y el cierre
  R(318,p-88,82,5,'#fffdf6');R(318,p-83,82,2,W2);muro(384,p-108,16,176);cupula(392,p-109,18,10,3);mata(372,p-60,30,30,2);maceta(377,p-88,'#c8643c','#f0d060');
  pretil(e,346,392,13);dormido(372,-rd(perfilE(e,372))-13,0);
  R(0,-60,150,60,'#e8eef828');R(214,p-56,140,56,'#e8eef838')},
piso(w,h){suelo(w,h,1,[[52,50,(x,y)=>{R(x-8,y-24,16,24,AZ);R(x,y-24,1,24,'#24508e');P(x-2,y-12,'#ffe0a0');sentado(x+22,y+1,3)}],[262,50,(x,y)=>{R(x-12,y-18,24,18,'#ffd08a');michi(x,y,{k:2,top:FU});}],[310,50,(x,y)=>{vasija(x-5,y,.8);vasija(x+6,y,.6,'#4a86c0')}]])},
vivo(w,t){const s=n=>rd(1+sin(t*3+n));[[172,-65],[193,-65],[183,-98]].forEach(([x,y],i)=>g.drawImage(CAMP(s(i*1.3)),x-8,y));
  const y=rd(3*sin(t*.8)),n=fl(t*3)%2;R(47,-126,1,29+y,'#6a5a80');g.drawImage(PINTOR(n),43-10,-122+y);R(37,-91+y,22,2,MA);L(47,-126,84,-137,'#6a5a80',1);R(38,-97+y,5,6,'#5f98de');R(38,-97+y,5,1,W0);
  g.drawImage(FLOTA(rd(.5+.5*sin(t*1.7))),262+rd(5*sin(t*.4)),-82);g.drawImage(REIR(fl(t*4)%4),318,-90);
  for(let i=0;i<6;i++){const q=(t*14+i*9)%34;R(232+i*21,rd(-17+q),2,3,'#e8fbfa')}},
piezas:[{x:34,f:()=>trampolin(94),pl:[[5,45,28,'b'],[50,94,54]]},{x:226,f:()=>trampolin(90,{c:'#3f9a9a'}),pl:[[5,45,28,'b'],[50,90,54]]}],
obst:[{b:'st',x:334,f:()=>S(14,15,()=>{R(1,4,12,11,'#ff8a2a');R(1,4,3,11,'#ffc070');R(10,4,3,11,'#d05a1a');EB(0,1,14,6,'#fff0d0');EB(1,2,12,4,'#2f7ae8');R(3,5,3,6,'#2f7ae8');R(8,5,2,4,'#2f7ae8');R(3,5,1,5,'#8fc4ff');L(9,3,13,-1,'#8a5a3a',2)})},
  {b:'fl',v:50,y:[7,9],amp:1,x:180,f:i=>S(22,13,()=>{EB(5,4,14,7,'#fff');EB(1,3,8,7,'#fff');P(3,5,INK);R(-1,6,3,2,'#ff9a2a');R(18,6,4,2,'#3a4468');R(7,9,8,2,'#c4d0ea');PG(i?[[8,6],[16,6],[20,12],[13,11]]:[[8,6],[16,6],[21,0],[13,0]],'#6a86c0');R(5,3,2,3,'#e8405a')})},
  {b:'hg',n:2,fps:5,x:140,f:i=>gaviota(i,42,()=>{PG([[8,29],[17,29],[20,39],[5,39]],'#ffc83a');R(9,29,2,10,'#fff0a0');R(16,31,2,8,'#d8882a');R(3,39,19,2,'#e89a2a');R(11,41,3,1,'#8a4a2a');R(10,27,5,3,'#e04a4a')})}]};
SAN.esc.cupulas=eCup;

/* ============ 2. BURROS: la parada, la casona roja del capitán y un burrito sentado en su puerta que no piensa caminar ============ */
const burro=(id,o)=>SAN.burro('b'+id,o);
// montura de madera con su manta, colgada de la pared
const montura=(x,y,c)=>{c=aire(c);R(x,y-3,1,4,MA);PG([[x-7,y+11],[x-5,y+1],[x+6,y+1],[x+8,y+11]],c);R(x-6,y+5,13,1,W0);R(x-6,y+8,13,1,'#ffd070');TL([[x-5,y+3],[x,y-1],[x+5,y+3]],MA,2);for(let i=0;i<5;i++)R(x-7+i*3,y+11,2,2,i%2?FU:'#ffd070')};
// la casona: fachada de piedra volcánica, marcos blancos, frontón y balcón
const casona=(x,b)=>{const c='#c07468',s=sh(c,.28),v=(a,y,h,luz)=>{R(a-2,y-3,12,h+5,'#fffaf0');EB(a-2,y-6,12,9,'#fffaf0');R(a,y,8,h,luz?'#ffd890':HO);EB(a,y-4,8,8,luz?'#ffe4ac':HO);R(a+3,y-4,1,h+4,'#7aa8e0');R(a,y+4,8,1,'#7aa8e0');for(const q of [a-5,a+10]){R(q,y-2,3,h+2,aire(AZ,.12));for(let j=0;j<h;j+=2)R(q,y+j,3,1,aire('#24508e',.1))}R(a-3,y+h+1,14,2,W2)};
  PG([[x+1,b-98],[x+33,b-113],[x+65,b-98]],c);TL([[x-1,b-99],[x+33,b-115],[x+67,b-99]],'#fffaf0',2);EB(x+28,b-109,10,10,'#fffaf0');EB(x+30,b-107,6,6,AZ);
  R(x,b-98,66,98,c);for(let j=0;j<16;j++)for(let i=0;i<8;i++)if(hs(i,j+40)>.45)R(x+4+i*7+hs(j,i)*3,b-95+j*6,4+hs(i,j)*3,2,[lt(c,.14),s,'#d08c74'][(i+j)%3]);R(x+57,b-98,9,98,s);
  for(const a of [x,x+62])for(let j=0;j<16;j++)R(a-(j%2),b-94+j*6,5,5,j%2?'#fffaf0':W1);R(x-3,b-100,72,4,'#fffdf6');R(x-3,b-96,72,1,W3);R(x,b-52,66,3,'#fffdf6');R(x,b-49,66,1,s);
  v(x+9,b-84,20);v(x+29,b-84,30,1);v(x+49,b-84,20,1);v(x+9,b-38,18,1);v(x+49,b-38,18);puerta(x+26,b,AZ);
  gente(x+38,b-54,{sk:'#e0a878',top:FU,falda:'#5a4a7a',pelo:'#4a3228',rod:1,ríe:1,d:-1,br:[[-6,-9],[5,-9]]}); // la vecina se ríe desde el balcón
  R(x+20,b-54,27,3,'#fffdf6');R(x+20,b-51,27,1,W3);for(const a of [x+23,x+42])PG([[a,b-50],[a+3,b-50],[a+1,b-45]],W1);R(x+20,b-65,27,1,'#24508e');for(let i=0;i<10;i++)R(x+20+i*3-(i>8?1:0),b-65,1,11,'#24508e');maceta(x+24,b-54,'#c8643c',FU)};
// el terco: sentado, 28 px; mueve una oreja
const TERCO=n=>memo('terco'+n,()=>flipX(SAN.burro('bt'+n,{k:0,m:AZ,h:FU,terco:1,or:n})));
const eBu={w:400,perfil:[[118,-30,50,5],[288,-30,50,5]],
fondo(w){const e=eBu,b1=30,b2=60;
  // establo con techo de cañas
  muro(0,-92,118,96);mata(-4,-70,20,34);for(const [x,q] of [[24,0],[66,1]]){arco(x,-84,26,30,HO);R(x-2,-55,30,3,'#fffdf6');if(q){dormido(x+13,-55,0)}else{g.drawImage(burro('v',{k:3,h:TU}),18,0,26,27,x+1,-82,26,27);R(x+26,-70,3,17,'#efebea')}}
  R(100,-124,18,130,'#efebea');muro(98,-116,20,120);arco(102,-110,12,16,'#a8cbe4');cupula(108,-117,24,12,4);cruz(108,-128);
  R(2,-50,118,3,MA);for(let i=0;i<40;i++)R(1+i*3,-53+i%2,2,4,i%3?'#d8b468':'#b08a4a');for(const x of [6,60,112]){R(x,-50,4,50,'#a87a52');R(x,-50,1,50,'#c89a6a')}for(let i=0;i<9;i++)EB(8+i*12,-49,4,6,i%2?FU:'#ffd070');
  montura(22,-41,FU);montura(42,-41,AZ);montura(77,-41,TU);montura(99,-41,'#e8a040');R(8,-6,104,6,'#d8b468');for(let i=0;i<40;i++)R(9+hs(i,51)*98,-6+hs(i,52)*5,4,1,i%2?'#b08a4a':'#f0d490'); // paja y monturas
  pone(burro('a',{k:1,m:AZ,h:FU}),32,-6);pone(vuelta(burro('b',{k:2,m:'#e8584a',h:AZ})),84,-6);pone(burro('g',{k:3,m:TU,h:AZ,gafas:1}),64,-93);
  // tendedero de mantas tejidas en la azotea
  for(const x of [4,38])R(x,-114,2,22,MA);L(5,-112,39,-112,'#8a7a90');for(const [x,c,q] of [[8,FU,'#ffd070'],[19,AZ,W0],[29,'#e8a040',FU]]){R(x,-112,8,13,aire(c));for(const j of [3,6,9])R(x,-112+j,8,1,q);for(let i=0;i<4;i++)R(x+i*2,-99,1,2,q)}
  // escalera con gatos y vista al mar
  pretil(e,118,176,13);dormido(134,10-8,2);dormido(156,22-8,3,-1);
  // la casona del capitán, entre una casita con cúpula y un patio con buganvilla
  muro(166,b1-52,44,56);vent(176,b1-40,9,12);muro(172,b1-84,34,34);vent(184,b1-74,9,12,{luz:1});cupula(189,b1-85,28,15,5);cruz(189,b1-99);maceta(171,b1-52,AZ,FU);
  muro(270,b1-46,18,50);casona(206,b1);mata(268,b1-42,20,24,2);
  // abrevadero de piedra
  R(180,b1-9,24,9,W2);R(180,b1-9,24,2,'#fffdf6');R(182,b1-7,20,2,'#58b4ca');R(200,b1-7,4,7,W3);R(184,b1-14,2,5,'#8a8498');R(184,b1-14,5,2,'#8a8498');R(188,b1-12,1,5,'#a8e4e8');
  // cartel de tarifas: se paga en zanahorias, y son mimos
  // parada de abajo: el burro que lee el diario y los turistas
  muro(288,b2-108,112,112);arco(293,b2-93,42,42,HO);R(290,b2-51,48,3,'#fffdf6');pone(vuelta(burro('d',{k:4,m:'#ffd070',h:FU,dor:1})),326,b2-109);for(const [x,y] of [[296,0],[351,0],[354,-9]]){R(x,b2-119+y,15,9,aire('#e8c060'));R(x,b2-119+y,15,1,'#ffe8a0');for(const q of [3,11])R(x+q,b2-119+y,1,9,'#a87a3a')} // fardos de paja
  R(340,b2-102,46,35,MA);R(341,b2-101,44,33,'#f4e6c4');txt('ΧΑΔΙ',342,b2-97,AZ);txt('ΦΙΛΙ',342,b2-87,FU);txt('ΦΩΤΟ',342,b2-77,'#8a4a48');for(let j=0;j<3;j++)for(let i=0;i<=j;i++){const x=363+i*7,y=b2-97+j*10;PG([[x,y+1],[x+3,y-1],[x+6,y+5]],'#f08a3a');R(x,y-2,2,2,'#5a9a6a')}
  muro(384,b2-124,16,130);cupula(392,b2-125,18,10,3);mata(380,b2-44,18,14,1);
  pretil(e,288,340,13);dormido(306,b1+12-8,4);R(0,-46,118,46,'#e8eef820');R(340,b2-60,60,60,'#e8eef830')},
piso(w,h){suelo(w,h,2,[[40,50,(x,y)=>{for(const [a,b] of [[-10,8],[2,8],[-4,15]]){R(x+a,y-b,11,7,'#e8c060');R(x+a+3,y-b,1,7,'#a87a3a');R(x+a+8,y-b,1,7,'#a87a3a')}sentado(x+22,y+1,0)}],[196,50,(x,y)=>{g.drawImage(burro('n',{k:0,m:TU}),18,0,22,27,x-11,y-26,22,27)}],[236,50,(x,y)=>{g.drawImage(vuelta(burro('h',{k:3,m:TU,h:AZ})),4,0,24,24,x-12,y-27,24,24);R(x-12,y-8,24,8,FU);R(x-12,y-8,24,1,'#f48ab8');dormido(x+26,y+1,2)}]])},
vivo(w,t){const q=fl(t*2);TERCO(1);g.drawImage(TERCO(q%7===1||q%5===2?1:0),208,0);
  // el dueño le ofrece una zanahoria colgada de una caña
  g.drawImage(memo('dueño'+q%2,()=>draw(48,44,()=>{gente(12,43,{top:W0,bot:'#4a3a58',gorra:'#3a3a58',bigo:1,del:'#5a78b0',pelo:'#6a6470',br:[[-5,-7],[8,-17]]});const y=q%2;L(20,26,40,14+y,MA,1);R(40,15+y,1,6,'#fff0d8');PG([[38,22+y],[43,22+y],[40,30+y]],'#f08a3a');P(41,24+y,'#ffc080');for(const a of [-2,0,2])L(40,21+y,40+a,18+y,'#5a9a6a')})),164,-14);
  g.drawImage(memo('lee'+q%2,()=>draw(44,31,()=>{g.drawImage(burro('l',{k:1,m:FU,h:AZ,gafas:1,lee:1}),0,0);if(q%2)PG([[31,15],[35,14],[35,27],[31,28]],'#fffaf0')})),3,0,41,31,294,-22,41,31);
  const z=fl(t*2)%3;g.drawImage(memo('z'+z,()=>draw(12,16,()=>{txt('Z',z*2,10-z*4,AZ,z===2?2:1)})),92,-82);
  for(let i=0;i<3;i++){const x=rd(120+i*36+14*sin(t*.7+i*2)),y=rd(-26+i*14+8*sin(t*1.3+i));g.drawImage(memo('mp'+i+fl(t*6+i)%2,()=>draw(7,5,()=>{const c=[FU,'#fff0a0',TU][i];if(fl(t*6+i)%2){R(2,0,1,4,c);R(4,0,1,4,c)}else{R(0,0,3,3,c);R(4,0,3,3,c)}R(3,1,1,4,INK)})),x,y)}},
piezas:[{x:24,f:()=>S(66,24,()=>{R(2,3,62,21,'#4a9ac0');R(2,3,62,2,'#24508e');R(2,3,3,21,'#8acce4');R(58,3,6,21,'#2f6a9a');for(let i=0;i<6;i++){R(7+i*9,8,6,10,i%2?'#ffd23a':'#fff');PG([[7+i*9,13],[10+i*9,8],[13+i*9,13],[10+i*9,18]],i%2?FU:AZ)}R(4,21,58,3,'#2f6a9a');tabla(0,0,66)}),pl:[[0,66,24]]},
  {x:342,f:()=>S(56,52,()=>{const fd=(x,y,w)=>{R(x,y,w,26,'#ffc83a');R(x,y,2,26,'#ffe890');R(x+w-4,y,4,26,'#d8922a');for(let i=0;i<w*.9;i++)R(x+3+hs(i,1)*(w-9),y+4+hs(i,2)*20,3+hs(i,3)*4,1,i%2?'#e0a02a':'#ffe070');for(const q of [7,w-11]){R(x+q,y,3,26,'#e0503a');R(x+q,y,1,26,'#ff9070')}R(x-1,y,w+2,3,'#fff0b0');R(x-1,y,w+2,1,CREAM)};fd(1,26,54);fd(17,0,37);EB(3,17,9,9,FU);R(6,20,3,3,'#ffd23a')}),pl:[[0,56,26],[16,55,52]]}],
obst:[{b:'wk',v:24,x:196,f:i=>S(24,[17,3],()=>{EB(6,6,16,9,'#8a6a5a');for(const [x,d] of [[7,i],[10,1-i],[16,i],[19,1-i]]){R(x-d,12,2,5-d,'#6a4a48')}EB(0,3,10,7,'#8a6a5a');EB(-1,5,6,5,'#f0dcd0');P(0,7,INK);R(4,4,2,2,INK);PG([[5,4],[4,-3],[7,3]],'#8a6a5a');PG([[7,4],[9,-3],[10,4]],'#6a4a48');R(10,5,8,5,'#ff3a8a');R(10,5,8,1,'#ffd23a');R(10,10,2,2,'#ffd23a');R(14,10,2,2,'#59d0ff');R(22,7,1,6,'#6a4a48');EB(2,0,4,4,'#ff3a5a');P(3,1,'#ffd23a')})},
  {b:'st',x:270,f:()=>S(20,12,()=>{EB(0,5,20,7,'#ffc83a');EB(1,5,18,4,'#ffe48a');EB(4,-1,12,9,'#ffc83a');EB(5,0,5,5,'#fff0b0');R(4,4,12,3,'#e8305a');EB(13,1,5,5,'#ff5a9a');P(15,3,'#fff');R(3,10,14,1,'#d8862a')})},
  {b:'rl',n:8,v:32,x:100,f:i=>memo('sandia',()=>giro(7,(u,v,r)=>v>abs(u)*.7?r>40?'#2f8a4a':r>27?'#f0ffd0':(u*3+v)%5===0?'#4a1a2a':'#ff4a5a':abs(u)%4<2?'#1f6a3a':'#62cc5a'))[i]}]};
SAN.esc.burros=eBu;

/* ============ 3. PANADERÍA: ΦΟΥΡΝΟΣ y el horno de leña encalado, con su palomar ============ */
const pan=(x,y,w=10,c='#d8924a')=>{EB(x-w/2,y-w*.6,w,w*.62,aire(c,.06));EB(x-w/2+1,y-w*.6,w*.6,w*.25,lt(c,.35));R(x-1,y-w*.55,1,w*.35,'#f8dca0');R(x+2,y-w*.5,1,w*.3,'#f8dca0')};
const silla=(x,y,d=1)=>{const c=aire(AZ,.12);R(x-4,y-8,9,2,'#e8c878');R(x-4,y-6,1,6,c);R(x+4,y-6,1,6,c);R(x-4,y-4,9,1,c);R(d>0?x-4:x+4,y-17,1,10,c);R(d>0?x-5:x+3,y-16,3,1,c)};
const geranioH=(x,y)=>{for(let i=0;i<5;i++)EB(x-6+i*3,y-7+i%2*2,5,5,i%2?'#5a9a6a':'#478a5e');for(let i=0;i<4;i++)EB(x-5+i*3,y-8+i%2*2,3,3,i%2?FU:'#f48ab8');R(x-6,y-3,13,3,'#c8643c');R(x-6,y-3,13,1,'#e89a70')}; // jardinera
const FUEGO=n=>memo('fuego'+n,()=>draw(48,34,()=>{arco(0,0,48,34,'#5a2a3a');EB(3,8,42,36,'#a83a30');EB(8,15,32,30,'#e8702a');for(let i=0;i<6;i++){const a=6+((i*5+n*7)%11);PG([[4+i*7,34],[7+i*7+(n+i)%3-1,30-a],[12+i*7,34]],i%2?'#ffb03a':'#ffd860')}for(const x of [12,24,36])pan(x,31,11,'#e8a050');R(0,31,48,3,'#c8a8a8')}));
const ABU=n=>memo('abu'+n,()=>draw(34,38,()=>{gente(14,36-n,{top:'#4a4468',falda:'#4a4468',pelo:'#d8d4e0',rod:1,del:W0,br:[[-7,-10+n*3],[8,-19+n*2]]});R(n?11:14,35,5,2,'#3a3450');R(16,36-n-17,4,2,'#a83a50');L(16,14+n,29,8+n*2,'#d8a060',3);R(14,14+n,3,2,'#8a5a3a');R(29,7+n*2,3,2,'#8a5a3a');P(6,6+n,TU);P(4,9+n,TU)}));
const LADRON=n=>memo('ladron'+n,()=>draw(32,22,()=>{const c='#e88a4a';EB(5,7+n,17,9,c);TL([[7,10],[2,6-n],[3,2]],c,2);for(let i=0;i<3;i++)R(8+i*4,7+n,2,4,'#b85a2a');for(const [x,d] of n?[[7,-3],[10,2],[17,-2],[20,3]]:[[8,2],[10,-2],[18,3],[19,-2]])L(x,14,x+d,20,c,2);EB(18,3+n,11,9,c);for(const x of [18,25])PG([[x,6+n],[x+1,-1+n],[x+4,4+n]],c);R(25,6+n,1,2,INK);pan(27,15+n,11,'#d8923a')}));
const eP={w:380,perfil:[[150,-35,56,5],[330,-30,48,5]],
fondo(w){const e=eP,b=35;
  // la tienda: cartel, vidriera con panes y la puerta de la persecución
  muro(0,-108,146,112);R(16,-101,102,21,'#24508e');R(17,-100,100,19,aire(AZ,.08));R(17,-100,100,1,'#8fbdf0');txt('ΦΟΥΡΝΟΣ',68,-98,'#fffaf0',3,.5);
  R(12,-74,86,50,'#fffaf0');R(15,-71,80,47,'#5a4058');for(const y of [-56,-40]){R(15,y,80,2,'#c89a6a');for(let i=0;i<7;i++)y<-50&&i%3===2?(EB(17+i*11,y-9,9,9,'#d8a050'),EB(20+i*11,y-6,3,3,'#5a4058')):pan(22+i*11,y,9+i%2,i%2?'#c87e3e':'#e0a458')}michi(82,-26,{k:2,top:W0,br:[[-7,-17],[7,-7]],gorro:(x,y)=>{EB(x-4,y-3,9,5,W0);R(x-4,y+1,9,1,W1)}});R(75,-45,12,2,'#c89a6a');pan(77,-44,9);
  for(let i=0;i<11;i++){const c=i%2?W0:aire(AZ,.12);PG([[14+i*7.6,-78],[21.6+i*7.6,-78],[20+i*8.2,-68],[11.8+i*8.2,-68]],c);EB(12+i*8.2,-71,8,6,c)}
  arco(119,-37,22,37,'#fffaf0');arco(122,-34,16,34,HO);maceta(108,0,'#c8643c',FU);mata(-6,-64,20,44);
  R(6,-124,14,16,'#efebea');R(16,-124,4,16,W2);R(4,-126,18,3,'#fffdf6');dormido(48,-110,3);sentado(74,-110,2);vasija(100,-109,.9);R(128,-140,16,34,'#efebea');cupula(136,-139,18,11,4);R(140,-138,4,32,W2);
  // molinos de Fira a lo lejos y el murito con gatos
  pretil(e,146,206,13);dormido(166,10-13,4);dormido(190,25-13,1,-1);
  muro(204,b-56,30,60);arco(207,b-37,22,37,'#fffaf0');arco(210,b-34,16,34,HO);mata(202,b-52,28,16,1);
  // el horno
  R(306,b-134,16,70,'#efebea');R(317,b-134,5,70,W2);R(303,b-137,22,4,'#fffdf6');R(303,b-133,22,1,W3);
  const cx=282,H1=96;
  for(let j=0;j<H1;j++){const v=1-(j+.5)/H1,m=(1-v**2.6)**(1/2.6)*52;for(let i=-fl(m);i<m;i++){const l=i/52*.7*(m/52)-v*.5;P(cx+i,b-H1+j,l<-.42?'#fffdf6':l<.2?'#f2eeec':l<.42?'#dcdfec':l<.56?'#c8cee4':W2)}}
  for(let i=0;i<14;i++)R(cx-38+hs(i,1)*70,b-84+hs(i,2)*70,5+hs(i,3)*6,1,W1);
  // palomar cicládico: triángulos calados, un sol y dos palomas en la repisa
  for(const [y,n] of [[b-88,3],[b-79,5]])for(let i=0;i<n;i++){const x=cx+(i-(n-1)/2)*10,a=i%2;for(let j=0;j<7;j++){const m=(a?6-j:j)>>1;R(x-m-1,y+j-1,m*2+3,1,W2)}for(let j=1;j<6;j++){const m=(a?6-j:j)>>1;R(x-m,y+j,m*2+1,1,HO)}}
  R(cx-34,b-69,69,2,'#fffdf6');R(cx-34,b-67,69,1,W2);EB(cx-6,b-68,13,13,W2);EB(cx-5,b-67,11,11,'#fffaf0');EB(cx-3,b-65,7,7,AZ);R(cx,b-65,1,7,W0);R(cx-3,b-62,7,1,W0);
  for(const [x,s] of [[cx-29,1],[cx+30,-1]]){EB(x-4,b-75,9,6,W0);EB(x-4,b-73,6,3,W2);EB(x+s*4-2,b-77,4,4,W0);P(x+s*6,b-75,'#e8a040')}geranioH(cx+18,b-69);
  // farolito, repisa de tortas y la boca de piedra volcánica
  R(cx-41,b-57,8,1,HO);R(cx-37,b-57,1,3,HO);EB(cx-43,b-59,13,16,'#ffe49a50');R(cx-39,b-54,5,7,'#ffe08a');R(cx-40,b-54,7,1,HO);R(cx-40,b-47,7,1,HO);
  arco(cx-32,b-52,64,50,'#fffdf6');for(let i=0;i<=16;i++){const a=PI*i/16,X=cx-cos(a)*28,Y=b-21-sin(a)*28;EB(X-4,Y-3,8,7,['#a85a50','#5a4654','#c49262'][i%3]);R(X-2,Y-2,3,1,'#e8b090')}for(const s of [-1,1])for(let j=0;j<3;j++)R(cx+s*28-4,b-20+j*5,8,4,['#5a4654','#c49262','#a85a50'][j]);arco(cx-25,b-46,50,44,'#7a3a3a');
  R(cx+35,b-46,15,2,MA);pan(cx+39,b-46,7);pan(cx+46,b-46,7,'#e0a458');L(cx-49,b-8,cx-44,b-40,MA,1);EB(cx-47,b-46,7,9,'#c89a6a');
  R(cx-54,b-8,108,8,'#efebea');R(cx-54,b-8,108,2,'#fffdf6');R(cx-54,b-6,108,1,W2);for(let i=0;i<14;i++){const j=i<5?0:i<9?1:i<12?2:3,x=cx+31+(i-[0,5,9,12][j])*5+j*2;if(j<3||i<13){EB(x,b-13-j*5,5,5,i%3?MA:'#7a4e3c');P(x+2,b-11-j*5,'#e8c090')}} // leña
  // terraza con mesa azul y parra
  muro(334,8,46,70);muro(368,-54,12,64);R(330,-52,50,3,MA);R(336,-52,2,60,MA);for(let i=0;i<13;i++)EB(328+i*4,-57+hs(i,3)*7,8,7,i%2?'#5a9a6a':'#7ab87a');for(const x of [345,358])for(let i=0;i<6;i++)EB(x+i%3*2-(i>2)-1,-48+fl(i/3)*3+i%2,3,3,'#8a5aa8');
  silla(342,8);silla(364,8,-1);michi(342,6,{k:3,top:FU,ríe:1,br:[[-5,-7],[7,-10]]});michi(364,6,{k:4,top:'#ffd070',br:[[-7,-10],[5,-7]]});R(346,-4,14,2,aire(AZ));R(352,-2,2,10,aire(AZ));R(349,7,8,1,aire(AZ));pan(353,-4,8);
  R(0,-50,146,50,'#e8eef818');R(200,b-40,130,34,'#e8eef810')},
piso(w,h){suelo(w,h,3,[[60,50,(x,y)=>{for(const [a,q] of [[-6,0],[5,0],[0,11]]){EB(x+a-6,y-13-q,12,13,'#b8a488');EB(x+a-6,y-13-q,11,12,'#ecdfc6');PG([[x+a-4,y-17-q],[x+a+3,y-17-q],[x+a,y-12-q]],'#ecdfc6');R(x+a-2,y-14-q,4,2,'#c8584a');P(x+a-2,y-7-q,'#b8a488');P(x+a+1,y-6-q,'#b8a488')}}],[256,50,(x,y)=>{R(x-12,y-14,24,2,'#c89a6a');pan(x-5,y-14,10);pan(x+6,y-14,9);EB(x-8,y-8,9,8,'#a8a0b8');EB(x-10,y-11,5,5,'#c8c0d0');P(x-8,y-6,INK);pan(x+6,y,9)}],[300,50,(x,y)=>{R(x-8,y-24,16,24,TU);R(x,y-24,1,24,'#2f7a90');P(x-2,y-12,'#ffe0a0');sentado(x-20,y+1,2)}]])},
vivo(w,t){const e=eP,n=fl(t*8)%2;g.drawImage(FUEGO(fl(t*6)%3),258,-7);
  for(let i=0;i<4;i++){const q=(t*.28+i/4)%1,k=fl(q*3);g.drawImage(memo('humo'+k,()=>draw(16,14,()=>{const s=5+k*2,c=['#f0ecf4','#f0ecf4c0','#f0ecf480'][k];EB(0,0,s,s,c);EB(s-2,0,s,s,c);PG([[0,s*.6],[s*2-2,s*.6],[s-1,s*1.6]],c)})),rd(308+5*sin(q*7+i)),rd(-108-q*32))} // humo de corazones
  g.drawImage(memo('pala'+fl(t*2)%2,()=>draw(54,34,()=>{const d=fl(t*2)%2*5;michi(12,32,{k:1,top:AZ,del:W0,d:2,br:[[4+d/2,-9],[12+d/2,-10]],gorro:(x,y)=>{EB(x-4,y-3,9,5,W0);R(x-4,y+1,9,1,W1)}});L(12+d,23,36+d,23,MA,1);R(34+d,22,12,2,'#c89a6a');pan(40+d,22,10,'#e8a050')})),228,2);
  const u=(t%4.6)*46;for(const [a,f] of [[0,LADRON],[34,ABU]]){const x=130+u-a,k=f(n);f(1-n);if(x>130&&x<217)g.drawImage(k,rd(x-k.width/2),rd(-perfilE(e,x)-k.height+1))}},
piezas:[{x:22,f:()=>S(78,52,()=>{R(1,28,76,24,'#2f7ac8');R(1,28,3,24,'#7ab4f0');R(70,28,7,24,'#1f5a9a');for(let i=0;i<4;i++){R(8+i*16,33,12,14,'#fff4d8');EB(9+i*16,36,10,8,['#ff9a3a','#e8b04a'][i%2]);R(12+i*16,37,1,5,'#fff0b0');R(15+i*16,37,1,5,'#fff0b0')}tabla(0,26,78);
    R(40,3,34,23,'#e08a3a');for(let i=0;i<3;i++){R(41,8+i*6,32,1,'#a85a20');for(let j=0;j<5;j++)R(42+j*6+i%2*3,5+i*6,3,3,'#f8c070')}tabla(38,0,38);for(let i=0;i<3;i++){EB(4+i*11,17-i%2,11,9,'#f0a040');R(8+i*11,18,1,5,'#fff0b0');R(11+i*11,18,1,5,'#fff0b0')}}),pl:[[0,78,26],[38,76,52]]}],
obst:[{b:'rl',n:8,v:32,x:176,f:i=>memo('pan',()=>giro(7,(u,v,r)=>u===v||u===-v?'#fff0b8':r>40?'#b8601a':v<-abs(u)?'#ffe0a0':'#f0922a'))[i]},
  {b:'st',x:252,f:oDorm},
  {b:'st',x:128,f:()=>S(13,16,()=>{EB(0,3,13,11,'#ff6a3a');PG([[1,9],[12,9],[9,16],[4,16]],'#e0482a');R(4,1,5,4,'#ff6a3a');R(3,0,7,2,'#ffc05a');EB(2,4,4,6,'#ffa070');R(0,7,13,3,'#24508e');for(let i=0;i<4;i++)R(1+i*3,8,2,1,'#fff');P(1,3,'#a83020');P(11,3,'#a83020')})},
  {b:'hg',n:2,fps:5,x:312,f:i=>gaviota(i,40,()=>{EB(4,24,17,16,'#f0982a');EB(5,25,12,8,'#ffc05a');for(let k=0;k<9;k++)P(rd(12+cos(k*.7)*6.4),rd(31.5+sin(k*.7)*6),'#fff4c8');g.clearRect(10,29,5,6)})}]};
SAN.esc.panaderia=eP;

}
/* Santorini, parte c: la bodega de jugo de uva (bodega), el molino que es rueda de la fortuna (molino) y la alfarería con el astillero (taller).
   Todo baja: cada escena es un llano, una escalera encalada y otro llano. y=0 es el piso del comienzo. */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+7.7)*43758.5453;return q-fl(q)};
const BL='#fffdf6',PA='#f3efec',SM='#d6daec',SO='#b4bcda',SP='#8a92bc',AZ='#3f74c0',AO='#2a4f94',AC='#8ab8e4',TQ='#5ab8c0',FU='#d8528e',FC='#f08ab8',VE='#5e9464',VC='#8ab878',VO='#41705a',OC='#d8a860',MD='#a06e4a',ML='#c8965e',MO='#6a4644',TE='#c8704c',UV='#7a4a9c',UC='#a878c8',UO='#52326e',RO='#a25a50',NE='#574456',CE='#8c6e74';
const PE=['#e09858','#8c90a8','#f4ead8','#544a62','#c49a70']; // pelajes
const N=(n,f)=>{for(let i=0;i<n;i++)f(i)},F=(l,f)=>l.forEach((q,i)=>f(q,i));
const par=l=>l.flatMap((q,i)=>i%2?[]:[[q,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,n,...l)=>TL(par(l),c,n);
const Q=(x,y,w,h,c,l)=>{R(x,y,w,h,c);R(x,y,w,1,l)};
const en=(x,y,f)=>{g.save();g.translate(x,y);f();g.restore()};
const TP=(k,n,w,h,f)=>memo(k,()=>Array.from({length:n},(_,i)=>draw(w,h,()=>{g.translate(w>>1,h-2);f(i)}))); // n poses, ancladas en los pies
const pon=(cv,x,y)=>g.drawImage(cv,rd(x)-(cv.width>>1),rd(y)-cv.height+2);
const oj=(c,k=.2)=>mix(c,'#5a4a86',k),ai=(c,k=.14)=>mix(c,'#e4e8f4',k); // sombra lila; velo de aire

/* -- michis: cabeza (o: c pelo, d mirada, z dormido, ab canta, ra rayas) y cuerpo entero de 21 px */
const cab=(x,y,r,o={})=>{const c=o.c||PE[0],d=o.d||1,h=rd(r*1.65),t=y-(h>>1),s=oj(c,.24),G=r>9;
 F([-1,1],q=>{pg(q*d<0?s:c,x+q*r+.5,y,x+q*r*.92+.5,t-r*.5,x+q*r*.18+.5,t+1);if(G)pg('#e89a8c',x+q*r*.82+.5,y-r*.3,x+q*r*.78+.5,t-r*.22,x+q*r*.38+.5,t+2);else P(x+q*(r-2),t,'#e89a8c')});
 EB(x-r,t,r*2+1,h,c);if(o.ra)F([-1,0,1],q=>R(x+q*r*.24+d-1,t+(q?1:0),2,r*.34,s));
 EB(x+d*r*.18-r*.6,y+r*.02,r*1.2+1,r*.75,lt(c,.5));
 F([-1,1],q=>{const ex=rd(x+d*r*.2+q*r*.45),ey=rd(y-r*.14);
  if(o.z){const n=G?3:1;R(ex-n,ey,n*2,1,INK);if(G){P(ex-n-1,ey+(o.z>1?1:-1),INK);P(ex+n,ey+(o.z>1?1:-1),INK)}}
  else if(G){const e=rd(r*.3);EB(ex-(e>>1),ey-(e>>1)-1,e,e+2,INK);R(ex-(e>>1)+1,ey-(e>>1),2,2,BL)}else R(ex,ey-1,1,2,INK);
  if(G)EB(ex+q*r*.16-2,ey+r*.32,5,3,'#f0708490')});
 const nx=rd(x+d*r*.2),ny=rd(y+r*.16);if(o.ab){EB(nx-r*.26,ny+2,r*.52+1,r*.44+1,'#8a2c3c');EB(nx-r*.14,ny+r*.3,r*.3,r*.18,'#f08a90')}
 R(nx-(G?1:0),ny,G?3:1,G?2:1,'#d84a60');if(G){if(!o.ab){R(nx-3,ny+4,3,1,INK);R(nx+1,ny+4,3,1,INK);R(nx,ny+2,1,2,INK);P(nx-4,ny+3,INK);P(nx+4,ny+3,INK)}F([-1,1],q=>F([0,1],k=>L(nx+q*r*.55,ny+3+k*3,nx+q*r*1.15,ny+1+k*5,BL)))}};
const mi=(x,y,o={})=>{const d=o.d||1,c=o.c||PE[0],T=y-(o.s?16:20),k=o.t||AZ,cs=oj(c);
 tl(cs,2,x-d*3,y-3,x-d*8,y-4,x-d*9,y-9,x-d*7,y-12);if(o.s)R(d>0?x:x-7,y-3,8,3,c);else{R(x-4,y-4,3,4,cs);R(x+1,y-4,3,4,c)}
 pg(k,x-3,T+9,x+4,T+9,x+5,T+17,x-4,T+17);R(d>0?x-4:x+3,T+11,2,6,oj(k));if(o.t2)for(let j=11;j<17;j+=2)R(x-4,T+j,9,1,o.t2);if(o.dl)R(x-2,T+11,5,6,o.dl);
 (o.br||[[-6,6],[6,6]]).forEach((m,i)=>{const a=x+(i?3:-3);L(a,T+11,x+m[0],T+11+m[1],i?k:oj(k,.15),2);R(x+m[0]-1,T+10+m[1],3,3,c)});
 cab(x,T+5,6,o);if(o.pa){EB(x-6,T-1,13,6,o.pa);R(x-6,T+2,13,1,oj(o.pa));F([-1,1],q=>{pg(c,x+q*6+.5,T+2,x+q*6+.5,T-3,x+q*2+.5,T);P(x+q*5,T-1,'#e89a8c')})}};
// ratoncito de 9 px; d = hacia dónde mira
const raton=(x,y,d=1)=>{const c='#a8a0b4',X=(a,w)=>d>0?x+a:x-a-w+1;tl('#d8a0a0',1,x-d*3,y-1,x-d*6,y-2,x-d*7,y-4);EB(X(-3,6),y-5,6,5,c);EB(X(-1,6),y-8,6,5,c);EB(X(-2,3),y-10,3,3,'#c4bccc');EB(X(1,3),y-10,3,3,'#c4bccc');P(x+d*2,y-6,INK);P(x+d*5,y-5,'#d86a7a')};
// michi dormido hecho un bollo
const siesta=(x,y,c)=>{const s=oj(c,.25);EB(x-9,y-9,19,10,c);EB(x-6,y-9,13,4,lt(c,.25));tl(s,2,x+8,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-9,y-10,x-6,y-7);pg(c,x-1,y-4,x-2,y-10,x-5,y-7);EB(x-10,y-8,10,8,c);EB(x-9,y-4,7,3,lt(c,.5));R(x-8,y-4,2,1,INK);R(x-4,y-4,2,1,INK);P(x-6,y-3,'#d84a60')};

/* -- arquitectura encalada */
const ROCA=[RO,NE,OC,CE,RO,'#7c4a50',NE,OC,CE];
// pared de roca de la caldera: franjas onduladas, esquirlas de luz y sombra, y grietas. top(x), bot(x)
const roca=(x0,x1,top,bot,k,s=1)=>{for(let x=x0;x<x1;x++){let y=top(x);const b=bot(x);for(let i=0;y<b&&i<30;i++){const h=9+hs(i,s)*9+3*sin(x*.045+i*1.9+s)+1.5*sin(x*.17+i*2+s);R(x,y,1,min(h+1,b-y),ai(ROCA[(i+fl(s))%9],k));y+=max(4,rd(h))}}
 N((x1-x0)*.55,i=>{const x=x0+3+hs(i,s+1)*(x1-x0-12),a=top(rd(x))+3,b=min(bot(rd(x)),bot(rd(x)+8)),y=a+hs(i,s+2)*(b-a-7),n=3+hs(i,s+3)*6;if(y+6<b)pg(i%2?'#fff0d81e':'#2b183822',x,y,x+n,y+1,x+n-2,y+4,x+1,y+5);if(i%5===0&&y+8<b){L(x,y,x+3,y+5,'#2b183830');R(x+3,y+5,1,3,'#2b183830')}})};
const casa=(x,y,w,h,o={})=>{const c=o.c||PA;R(x,y-h,w,h,c);R(x+w-max(3,w*.1),y-h+2,max(3,w*.1),h-2,oj(c,.2));R(x-1,y-h-2,w+2,3,BL);R(x,y-h+1,w,1,SO);R(x,y-3,w,3,oj(c,.12));N(w*h/150,i=>{const a=x+3+hs(i,x)*(w-14),b=y-h+5+hs(i,x+1)*(h-10);R(a,b,3+hs(i,3)*5,1,i%2?BL:SM)})};
const vent=(x,y,w,h,c=AZ,v)=>{R(x-2,y-2,w+4,h+4,SO);R(x-2,y-2,w+4,1,SP);R(x,y,w,h,ai(c,.1));R(x+1,y+1,w-2,h-2,v||'#3c4a78');R(x+w/2,y,1,h,c);R(x,y+h/2,w,1,c);R(x-3,y+h+2,w+6,2,BL);if(!v)L(x+2,y+h/2-2,x+w/2-2,y+2,'#8ab0d880')};
// puerta con medialuna, la de las casas cueva
const puer=(x,y,c,luz)=>{EB(x-11,y-41,23,23,SO);R(x-11,y-30,23,30,SO);EB(x-9,y-39,19,19,c);R(x-9,y-30,19,30,c);EB(x-7,y-37,15,14,luz||'#3c4a78');R(x-9,y-29,19,2,dk(c,.18));N(3,i=>L(x,y-30,x-6+i*6,y-37,c));R(x-7,y-26,7,25,lt(c,.18));R(x+1,y-26,7,25,lt(c,.08));F([-6,2],q=>{R(x+q,y-24,5,9,oj(c,.18));R(x+q,y-12,5,9,oj(c,.18))});R(x,y-14,1,2,GOLD);R(x-12,y-2,25,2,BL)};
const bug=(x,y,w,h,s=1)=>{N(w*h/16,i=>{const a=x+hs(i,s)*w,b=y+hs(i,s+1)*h*(1-abs((a-x)/w-.5)*.7),q=hs(i,s+2);EB(a-3,b-2,6,5,q<.22?VE:q<.34?VO:q<.62?FU:q<.8?oj(FU,.22):FC)});N(w*h/24,i=>P(x+hs(i,s+4)*w,y+hs(i,s+5)*h*.75,i%3?'#ffc0da':BL))};
const cupu=(x,y,r,c=AZ)=>{for(let j=0;j<r;j++){const n=rd(sqrt(r*r-(r-j-.5)**2)*1.06);R(x-n,y-r+j,n*2,1,c);R(x+n*.45,y-r+j,n*.55,1,oj(c,.25));R(x-n*.7,y-r+j,n*.28,1,lt(c,.25))}R(x,y-r-7,1,7,BL);R(x-2,y-r-5,5,1,BL);R(x-r-1,y,r*2+3,3,BL);R(x-r-1,y+3,r*2+3,1,SO)};
const colgada=(x0,y0,x1,y1,c,s=5)=>{const Y=x=>{const u=(x-x0)/(x1-x0);return rd(y0+(y1-y0)*u+4*s*u*(1-u))};for(let x=x0;x<=x1;x++)P(x,Y(x),c);return Y};
const hoja=(x,y,c)=>{EB(x-3,y-2,7,5,c);P(x-3,y-2,c);P(x+3,y-2,c);R(x-1,y-1,3,1,lt(c,.25))};
const uvas=(x,y,n,c=UV)=>{for(let j=0;j<n;j++)for(let i=0;i<n-j;i++){const a=x+(i-(n-j-1)/2)*3.4,b=y+j*3;EB(a-2,b,4,4,(i+j)%3?c:oj(c,.25));P(a-1,b+1,lt(c,.5))}R(x,y-2,1,3,VO)};
const barr=(x,y,r,c=ML)=>{EB(x-r,y-r*2,r*2,r*2,MO);EB(x-r+1,y-r*2+1,r*2-2,r*2-2,ai('#8c8498'));EB(x-r+2,y-r*2+2,r*2-4,r*2-4,c);for(let i=-r+5;i<r-3;i+=4)R(x+i,y-r-sqrt(max(0,(r-2)**2-i*i))+1,1,2*sqrt(max(0,(r-2)**2-i*i))-2,oj(c,.25));R(x-r+4,y-r-1,r*2-8,2,oj(c,.35))};
const geranio=(x,y,c=TE,f='#e05468')=>{pg(c,x-4,y-7,x+5,y-7,x+3,y,x-2,y);R(x-5,y-8,11,2,lt(c,.25));EB(x-6,y-15,13,9,VE);EB(x-4,y-15,6,4,VC);F([[-5,-16],[0,-18],[4,-15],[-1,-13]],([a,b])=>{EB(x+a-1,y+b,4,4,f);P(x+a,y+b+1,lt(f,.5))})};
// vasijas torneadas: perfil de anchos de arriba abajo; k forma, d dibujo
const PF={a:[.46,.52,.36,.34,.44,.76,.96,1,1,.95,.86,.74,.6,.46,.36,.46],t:[.72,.8,.64,.82,.96,1,1,.98,.94,.87,.78,.68,.6],j:[.5,.44,.4,.44,.66,.9,1,1,.96,.86,.72,.62],c:[.9,1,.98,.92,.84,.72,.5,.34,.5]};
const vas=(x,y,w,h,c,k='a',d='',q=AO)=>{const p=PF[k],W=j=>{const u=j/(h-1||1)*(p.length-1),i=min(p.length-2,fl(u));return p[i]+(p[i+1]-p[i])*(u-i)};
 if(k==='a')F([-1,1],s=>tl(oj(c,.15),2,x+s*w*.18,y-h*.93,x+s*w*.44,y-h*.86,x+s*w*.42,y-h*.62));if(k==='j')tl(oj(c,.15),2,x+w*.2,y-h*.95,x+w*.52,y-h*.8,x+w*.46,y-h*.5);
 for(let j=0;j<h;j++){const n=max(1,rd(w*W(j)/2)),e=y-h+j;R(x-n,e,n*2+1,1,c);R(x-n+1,e,max(1,n*.4),1,lt(c,.28));R(x+n*.5,e,n*.5+1,1,oj(c,.2))}
 const m=y-h*.52,n=rd(w*.46),l=(yy,cc)=>{const j=rd(yy-(y-h)),a=rd(w*W(j)/2);R(x-a,yy,a*2+1,1,cc)};if(d){l(rd(y-h*.76),q);l(rd(y-h*.24),q)}
 if(d==='m')for(let i=-n;i<n-1;i+=4){R(x+i,m,3,1,q);R(x+i,m-2,1,3,q);R(x+i+2,m-2,1,1,q)}
 if(d==='o')for(let i=-n;i<n;i++)R(x+i,m+rd(sin(i*1.05)*1.6),1,2,q);
 if(d==='p'){EB(x-n*.7,m-2,n*1.2,5,q);pg(q,x+n*.3,m,x+n*.85,m-3,x+n*.85,m+3);P(x-n*.45,m-1,BL)}
 if(d==='s'){EB(x-2,m-2,5,5,q);F([[-4,0],[4,0],[0,-4],[0,4],[-3,-3],[3,-3],[-3,3],[3,3]],([a,b])=>P(x+a,m+b,q))}
 if(d==='c'){EB(x-3,m-2,7,6,q);P(x-3,m-3,q);P(x+3,m-3,q);P(x-1,m,BL);P(x+1,m,BL)}
 if(d==='f')F([[0,-2],[-2,0],[2,0],[0,2]],([a,b])=>EB(x+a-1,m+b-1,3,3,q));
 if(d==='z')for(let i=-n;i<n;i++)R(x+i,m-abs((i+40)%6-3)+1,1,2,q)};
const cartel=(s,x,y,c=AZ,k=1)=>{const n=tw(s,k)+8,h=5*k+6;Q(x-n/2,y,n,h,c,lt(c,.35));R(x-n/2,y+h-1,n,1,oj(c,.3));txt(s,x+.5,y+3,BL,k,.5)};
const velo=(x,y,w,h)=>N(4,i=>R(x-i*3,y-h+i*7,w+i*6,h-i*7,'#eef0fa14')); // aire entre el decorado y lo que se juega
const patas=(x,y,c)=>{EB(x-2,y-1,4,3,c);P(x-2,y-3,c);P(x,y-4,c);P(x+2,y-3,c)};

/* -- piso: canto claro, adoquín con juntas de cal, muro encalado y la roca a franjas. e0..e1 = escalera, st = largo del peldaño */
const suelo=(w,h,e0,e1,n,s)=>{const al=SAN.franja(w,h,s);
 for(let x=0;x<w;x++){const b=al(x);R(x,3,1,b-3,x%37<2?SM:PA);R(x,b,1,2,SO)}
 for(let x=0,i=0;x<w;i++){const q=5+fl(hs(i,s)*5);if(x+q>w)break;const c=['#a8a4bc','#bcb4c4','#9890ac','#c4b8b8'][fl(hs(i,s+1)*4)];EB(x,5,q,6,c);R(x+1,5,q-3,1,lt(c,.4));x+=q+1}
 R(0,0,w,3,'#fffaf0');R(0,3,w,1,SO);
 const k=(e1-e0)/n;N(n,i=>{const x=rd(e0+i*k);R(x,3,k,14,'#d2d2e4');R(x,0,k,3,BL);R(x,3,k,1,SP);R(x+k-1,1,1,6,SO);EB(x+1,5,k-2,4,'#a8a4bc');EB(x+1,10,k-3,4,'#bcb4c4')})};
// cueva chica bajo tierra, para el celular vertical
const cueva=(x,y,w,h,f)=>{EB(x-w/2,y,w,h,'#3a2c42');EB(x-w/2+3,y+3,w-6,h-5,'#4a3850');en(x,y+h-4,f)};
const X=SAN.esc;

/* == BODEGA: la prensa de madera y el lagar de cal donde dos michis pisan uvas, y la casa cueva abierta con la familia adentro. Solo jugo */
X.bodega={w:380,perfil:[[150,-60,96,5]],
fondo(w){const top=x=>x<150?-92+6*sin(x*.05)-2*sin(x*.21):x<262?-92+(x-150)*.62+4*sin(x*.13):-22+3*sin(x*.1),pi=x=>rd(-perfilE(X.bodega,x))+4;
 // iglesita y parras en rosca (kouloura) sobre la loma
 en(196,-62,()=>{casa(-16,14,32,18);cupu(0,-8,12);vent(-3,0,6,7)});
 roca(0,w,top,pi,.24,1);
 F([[164,-79],[182,-68],[226,-40],[243,-29]],([x,y])=>{EB(x-9,y-4,19,9,MO);EB(x-7,y-5,15,7,VO);N(6,i=>hoja(x-7+i*3,y-4+(i%2)*3,i%2?VE:VC));uvas(x,y,2)});
 // fachada de la bodega: bóveda blanca metida en la roca
 en(0,0,()=>{casa(4,0,146,80);EB(52,-104,100,50,PA);EB(52,-104,100,48,BL);EB(53,-102,98,48,PA);R(4,-80,146,2,'#ffffff00');vent(20,-68,14,14,TQ,'#f0c878');cab(27,-59,5,{c:PE[3]});R(18,-52,18,2,BL);geranio(22,-52,TE);geranio(33,-52,TE,FU);
  cartel('ΧΥΜΟΣ',102,-98,UV,2);
  F([[76,-22],[70,-32],[77,-41],[70,-50],[76,-60],[69,-70]],([x,y])=>patas(x-24,y,'#b890cc'));puer(70,0,AZ,'#f0c878');
  // la nave abierta: bóveda en penumbra, toneles al fondo, farol y estante de jarras
  EB(84,-70,64,60,SO);R(84,-40,64,40,SO);EB(87,-67,58,56,'#7e5a6c');R(87,-40,58,40,'#7e5a6c');EB(93,-60,46,50,'#8e6874');R(93,-36,46,36,'#8e6874');F([[17,'#ffe0a01c'],[12,'#ffe0a028'],[8,'#ffe8b440']],([n,c])=>EB(130-n,-48-n,n*2,n*2,c));R(130,-66,1,14,MO);pg('#f0c060',127,-52,134,-52,136,-46,125,-46);R(127,-53,7,2,MO);
  barr(126,-14,8);barr(141,-14,7,'#d8a468');R(87,-3,58,3,'#6a4a5a');
  // prensa de husillo: dos pies, viga, tornillo, palanca y jaula de duelas que chorrea a la tinaja
  R(88,-50,4,50,MD);R(88,-50,1,50,ML);R(112,-50,4,50,MD);R(112,-50,1,50,ML);R(85,-54,34,6,MD);R(85,-54,34,1,'#e0b070');R(85,-49,34,1,MO);F([90,114],x=>{P(x,-52,'#c8c4d4')});
  R(100,-48,4,20,'#8a8498');for(let y=-47;y<-28;y+=2)R(99,y,6,1,'#c8c4d4');L(91,-38,113,-35,MO,2);L(91,-39,113,-36,ML);R(98,-39,8,5,MD);R(93,-29,18,3,MD);R(93,-29,18,1,'#e0b070');R(94,-26,16,3,UV);N(6,i=>P(95+i*3,-26,UC));
  R(93,-23,18,15,MO);N(6,i=>{R(93+i*3,-23,2,15,ML);P(93+i*3,-22,'#e0b070')});F([-20,-12],y=>{R(92,y,20,2,'#7a7488');R(92,y,20,1,'#a8a8bc')});R(90,-8,24,3,MD);R(90,-8,24,1,'#e0b070');R(92,-5,3,5,MO);R(109,-5,3,5,MO);R(100,-5,2,3,UV);vas(101,0,9,4,TE,'c');
  L(115,-31,146,-31,'#e8d0a0')});
 // pérgola
 F([56,146],x=>{R(x,-80,4,80,ai(MD));R(x,-80,1,80,ai(ML))});R(48,-82,104,4,ai(MD));R(48,-82,104,1,ai(ML));N(9,i=>R(52+i*12,-85,3,8,ai(MO)));N(34,i=>hoja(50+i*3,-83+hs(i,4)*6,[VE,VC,VO][i%3]));F([62,72,134,142],(x,i)=>uvas(x,-76,3+(i%2),i%2?UV:'#9a5aa0'));
 // la escalera: siestas, tomatitos en ristra y medias violetas
 F([[160,-62],[258,-14]],([x,y])=>{const b=pi(x);R(x,y,3,b-y,ai(MD));R(x,y,1,b-y,ai(ML))});
 const Y=colgada(161,-58,259,-10,MO,9);N(8,i=>{const x=169+i*11,y=Y(x);if(i%3===2){const c=[FU,OC,TQ][fl(i/3)%3];R(x-3,y,4,8,BL);R(x-3,y+8,4,3,UV);R(x-4,y+9,4,3,UV);R(x+2,y,4,8,c);R(x+2,y+8,4,3,UV);R(x+1,y+9,4,3,UV)}else N(5,j=>F([-2,1],k=>{EB(x+k+(j%2),y+1+j*4,4,4,(j+i)%3?'#d8483c':'#e87048');P(x+k+(j%2)+1,y+2+j*4,'#ffc0a0')}))});
 F([[180,0],[206,3],[232,1]],([x,k])=>{const q=pi(x-8)-6;R(x-12,q,24,30,PA);R(x-12,q,24,2,BL);R(x+9,q+2,3,28,SO);siesta(x,q,PE[k])});
 // casa cueva abierta
 const y=60;en(0,y,()=>{casa(254,0,126,80);EB(266,-74,96,96,SO);R(266,-26,96,26,SO);g.save();g.beginPath();g.rect(254,-80,126,80);g.clip();EB(269,-71,90,92,'#8a6470');R(269,-25,90,25,'#8a6470');EB(274,-68,80,84,'#9c7474');
  F([[21,'#ffe0a020'],[16,'#ffe0a028'],[11,'#ffe8b438']],([r,c])=>EB(318-r,-50-r,r*2,r*2,c));g.restore();R(269,-3,90,3,'#7a5662');
  R(318,-71,1,16,MO);pg('#f0c060',314,-55,323,-55,325,-46,312,-46);R(314,-57,9,2,MO);R(317,-52,3,5,BL);
  barr(281,0,9);barr(299,0,9);barr(290,-15,9,'#d8a468');R(275,-1,30,2,MO);
  EB(284,-32,13,12,'#5a4058');cab(290,-26,5,{c:PE[1],z:1}); // duerme adentro del barril
  R(338,-46,18,2,ML);vas(342,-46,7,9,TE,'j');vas(351,-46,7,8,AZ,'t');
  R(316,-14,30,3,BL);N(7,i=>R(316+i*4+(i>6),-13,2,4,i%2?AZ:AC));R(319,-10,2,10,MO);R(341,-10,2,10,MO);EB(324,-18,14,4,TE);F([326,330,334],x=>EB(x,-19,4,4,'#d8483c'));
  // terraza de arriba con su cúpula
  F([272,300,344],(x,i)=>R(x,-88,2,8,SM));R(254,-90,126,3,BL);R(254,-87,126,1,SO);bug(346,-92,38,34,5);R(364,-60,2,60,'#8a6a5a40');puer(370,0,FU)});
 velo(4,0,66,60)},
vivo(w,t){const b=fl(t*3)%4;
 // dos michis pisan uvas agarrados de la soga, un pie cada uno
 F([[124,PE[0],BL,AC],[139,PE[1],FU,0]],([x,c,q,q2],k)=>pon(TP('pisa'+k,2,24,32,i=>{const u=i?2:0;mi(0,-u,{c,t:q,t2:q2,d:k?-1:1,z:1,br:[[-5,-13+u],[5,-13+u]]});R(-3,-10-u,7,1,oj(q,.2))})[(b+k)%2],x,-7));
 g.drawImage(TP('lagar',2,44,24,i=>{R(-18,-13,36,4,UO);N(9,j=>{const x=-18+j*4,y=-15-(j+i)%2*2;EB(x,y,5,5,j%3?UV:UC);P(x+1,y+1,'#d0a8e8')});if(i)F([[-14,-21],[-1,-23],[12,-20]],([x,y])=>{R(x,y,2,2,UV);P(x,y,'#d0a8e8')});
  R(-19,-9,38,9,PA);R(-20,-11,40,3,BL);R(-19,-8,38,1,SO);R(14,-8,5,8,SM);uvas(-2,-7,2);F([-10,6],x=>hoja(x,-4,VC));R(18,-7,4,2,OC);R(20,-5,1,5,i?UV:UC)})[b%2],110,-22);
 pon(TP('raton',2,20,16,i=>{raton(0,0,-1);R(-9,-3+i,4,3,BL);R(-9,-3+i,4,1,UV);L(-6,-3+i,-4,-7,FU)})[fl(t*2)%2],157,0);
 // la cueva: abuela que come tomates y músico del buzuki
 const y=60;pon(TP('buz',4,34,30,i=>{mi(0,0,{c:PE[4],s:1,t:BL,t2:AZ,z:i>2,d:-1,br:[[-9,5-i%2],[5,4+(i%2)*2]]});EB(-1,-9,11,9,'#b8703c');EB(1,-7,6,5,ML);EB(3,-6,3,3,MO);tl(MO,2,-1,-6,-12,-9);R(-14,-11,3,4,MO)})[fl(t*4)%4],310,y-2);
 pon(TP('abu',2,26,28,i=>{mi(0,0,{c:PE[2],d:-1,s:1,t:UV,pa:'#5a4a72',br:[[-7,2-i*6],[5,6]]});EB(-9,-7-i*6,4,4,'#d8483c')})[fl(t*1.6)%2],348,y-2);
 F([0,1],k=>{const u=(t*.4+k*.5)%1;const nx=rd(304-u*12+sin(t*3+k)*2),ny=rd(y-26-u*24);R(nx,ny,1,5,BL);R(nx-2,ny+4,3,2,BL);R(nx+1,ny,2,2,BL)});
 // la vecina de la terraza sacude la alfombra
 pon(TP('alf',2,44,34,i=>{mi(0,0,{c:PE[1],t:TE,dl:BL,br:[[-6,-2],[-9,1]]});pg(FU,-22-i*3,-14+i*4,-7,-13,-7,1-i,-20-i*2,2-i*3);pg(OC,-19-i*3,-11+i*3,-10,-10,-10,-3-i,-18-i*2,-2-i*2);if(i)F([[-28,-6],[-30,-2],[-27,1]],([a,b])=>P(a,b,BL))})[fl(t*5)%2],300,y-82)},
piso(w,h){suelo(w,h,150,246,12,2);cueva(66,50,64,34,()=>{barr(-14,0,7);R(6,-6,14,2,ML);R(8,-4,1,4,ML);R(17,-4,1,4,ML);raton(0,0);raton(23,0,-1);R(-22,-17,16,2,ML);F([-20,-15,-10],(x,i)=>vas(x+1,-17,4,5,[TE,AZ,OC][i],'t'));R(9,-10,3,4,UV);R(14,-9,3,3,OC);R(12,-24,1,4,MO);EB(10,-20,5,5,'#ffe08a')});
 cueva(308,46,58,28,()=>{N(6,i=>{const x=-18+i*7;EB(x,-6-(i%2),4,5,'#d8705a');EB(x+3,-5-(i%2),4,4,'#d8705a');R(x+1,-2,1,3,'#d8705a');R(x+4,-2,1,3,'#d8705a');uvas(x+3,-11-(i%2),2)})})},
piezas:[{x:4,f:()=>S(64,54,()=>{ // tres barriles acostados, y encima cajones de uva
 R(2,49,60,5,MO);F([11,32,53],x=>barr(x,51,10,'#d89a50'));F([22,43],x=>{R(x-3,46,6,5,MD)});R(3,28,3,24,MD);R(58,28,3,24,MD);R(0,24,64,5,'#b87a40');R(0,24,64,1,CREAM);R(0,28,64,1,MO);
 R(30,4,32,20,ML);R(30,9,32,2,MO);R(30,16,32,2,MO);F([31,59],x=>R(x,4,2,20,'#e0b070'));N(5,i=>uvas(36+i*5,11+(i%2)*7,2,i%2?'#8a3ab0':'#a84ac0'));R(28,1,36,4,'#b87a40');R(28,1,36,1,CREAM);R(28,4,36,1,MO)}),pl:[[0,64,30],[28,64,53]]}],
obst:[{b:'rl',n:8,v:34,fps:10,x:300,f:i=>memo('barril',()=>giro(8,(u,v,r)=>r>42?(u>3&&v<0?'#ffd050':'#2f7ad8'):u*u+(v-3)**2<5?'#7a28b0':abs(v+2)<1.2?'#8a3a1c':((rd(u)+20)%4<1)?'#b85a20':'#f0983a'))[i]},
 {b:'hg',n:2,fps:12,x:120,y:[7,7],hb:[14,20],f:i=>memo('abeja'+i,()=>S(24,42,()=>{ // una abeja gordita trae el racimo
  EB(i?7:9,i?0:3,9,i?10:7,'#cdeeff');EB(i?14:14,i?1:5,8,i?9:6,'#a8d8f8');EB(3,7,17,11,'#ffc42e');EB(5,8,9,4,'#ffe68a');R(9,7,3,11,'#5a3428');R(15,8,3,9,'#5a3428');R(20,11,2,2,'#5a3428');R(5,10,2,3,INK);P(5,10,BL);P(4,14,'#f0705a');L(5,7,3,3,'#5a3428');L(8,7,7,3,'#5a3428');
  R(11,17,2,6,'#6a8a3a');EB(4,19,8,5,'#4a9a4a');EB(12,20,8,5,'#5ab04a');for(let j=0;j<5;j++)for(let k=0;k<5-j;k++){const a=12+(k-(4-j)/2)*4,b=22+j*4;EB(a-2,b,5,5,(k+j)%2?'#a040dc':'#7a28b0');P(a-1,b+1,'#f0c0ff')}}))},
 {b:'st',x:354,f:()=>S(19,14,()=>{F([[2,2],[6,0],[10,1],[13,3],[4,4],[9,4]],([x,y])=>{EB(x,y,5,5,'#e83a34');P(x+1,y+1,'#ffd0b0');P(x+2,y,'#3a8a3a')});pg('#e8a83c',0,6,19,6,16,14,3,14);for(let i=1;i<18;i+=4)R(i,8,2,1,'#a8662a');for(let i=3;i<16;i+=4)R(i,11,2,1,'#a8662a');R(0,6,19,1,'#ffe0a0')})}]};

/* == MOLINO: el molino de velas es una rueda de la fortuna para michis; un pintor pinta el atardecer frente a la casa del molinero, y el gato le pasa la cola por encima */
const BX=334,BY=-3,RA=44; // eje de las aspas
X.molino={w:400,perfil:[[160,-65,104,5]],
fondo(w){const pi=x=>rd(-perfilE(X.molino,x))+4;
 // terraza de arriba: capilla, muro bajo con buganvilla
 en(0,0,()=>{casa(0,0,30,74);vent(9,-58,11,13);R(6,-43,17,2,BL);geranio(15,-43,TE);casa(30,0,24,46,{c:'#e8e4ee'});vent(37,-37,9,10,TQ);cupu(42,-48,10);bug(-6,-84,34,22,3);
  R(54,-16,108,16,PA);R(54,-18,108,3,BL);R(54,-15,108,1,SO);N(9,i=>{const x=60+i*11;R(x,-11,5,8,SO);R(x+1,-11,4,8,AC)});
  // la casa del molinero: bóveda de cañón, escalera al altillo, bolsas de harina y la muela gastada
  EB(96,-74,52,56,SO);R(96,-46,52,46,SO);EB(98,-72,48,52,BL);R(98,-46,48,46,PA);R(98,-46,48,1,SO);R(139,-46,7,46,SM);N(9,i=>R(102+hs(i,61)*30,-62+hs(i,62)*52,4+hs(i,63)*4,1,i%2?BL:SM));R(116,-86,9,16,PA);R(122,-86,3,16,SO);R(114,-88,13,3,BL);
  EB(114,-65,15,15,SO);EB(116,-63,11,11,AZ);R(121,-63,1,11,BL);R(116,-58,11,1,BL);vent(103,-41,9,12,AZ,'#f0c878');puer(129,0,TQ);
  casa(146,0,16,38);puer(154,-38,FU);N(7,i=>{R(145+i*2,-5-i*5,17-i*2,2,BL);R(145+i*2,-3-i*5,17-i*2,3,SO)});R(143,-76,20,3,ai(MD));N(8,i=>hoja(143+i*3,-77+(i%2)*2,[VE,VC][i%2]));bug(92,-50,14,30,8);
  EB(98,-16,17,17,'#8c8498');EB(99,-15,14,14,'#bcb4c4');EB(104,-10,4,4,'#4a3850');N(6,i=>P(106+cos(i)*5,-8+sin(i)*5,'#8c8498'))});
 // la cornisa de las cabras: peñón a franjas pegado a la escalera
 F([[166,-66],[258,-14]],([x,y])=>{R(x,y,3,pi(x)-y,ai(MD));R(x,y,1,pi(x)-y,ai(ML))});const Y=colgada(167,-64,259,-12,MO,6);F([172,196,226],(x,i)=>N(20,j=>{const a=Y(x+j);R(x+j,a,1,30-j*1.3,ai(j%6<3?BL:[TQ,FU,AZ][i],.2))}));
 const cor=x=>x<176?-20+(176-x)*1.2:x<204?-20-sin((x-176)*.1)*3:x<212?-20+(x-204)*2.2:x<240?-2+sin(x*.3):x<250?-2+(x-240)*2:18+(x-250)*2.2;
 roca(162,276,cor,pi,.16,3);R(177,-22,27,2,VC);R(212,-4,27,2,VC);F([184,198,216,234],(x,i)=>{L(x,-22+(i>1?18:0),x-2,-26+(i>1?18:0),VE);L(x,-22+(i>1?18:0),x+2,-27+(i>1?18:0),VC)});
 // el molino
 const y=65;en(BX,y,()=>{pg(PA,-24,-66,25,-66,30,0,-29,0);pg(oj(PA,.2),14,-66,25,-66,30,0,17,0);pg(BL,-24,-66,-19,-66,-23,0,-29,0);N(16,i=>R(-20+hs(i,2)*32,-60+hs(i,3)*54,4+hs(i,4)*5,1,i%2?BL:SM));R(-26,-68,53,3,BL);R(-26,-65,53,1,SO);
  pg('#c8a468',0,-98,30,-68,-29,-68);pg('#a88452',4,-96,30,-68,10,-68);N(22,i=>{const x=-26+i*2.5;L(x*.12,-95+abs(x)*.1,x,-69,i%3?'#e0c084':'#94744a')});N(27,i=>R(-29+i*2.2,-68,1,2+i%3,i%2?'#c8a468':'#a88452'));R(-3,-101,7,5,'#94744a');R(-1,-107,2,7,MO);pg(AZ,1,-107,10,-104,1,-101);
  puer(0,0,AZ);vent(-17,-46,8,9);vent(12,-46,8,9);R(-14,-1,29,1,SO)});
 // boletería, precio en pescados y cerco del final
 en(272,y,()=>{R(-8,-31,19,31,ai(AZ));R(-8,-31,19,1,AC);R(-6,-26,15,13,'#3c4a78');R(-9,-13,21,3,BL);F([0,1,2,3],i=>pg(i%2?BL:FU,-10+i*6,-38,-4+i*6,-38,-4+i*6,-30,-10+i*6,-30));txt('1',-4,-9,BL);EB(1,-8,6,4,BL);pg(BL,6,-6,9,-9,9,-4)});
 en(388,y,()=>{R(0,-24,12,24,PA);R(-1,-26,14,3,BL);R(0,-23,12,1,SO);geranio(6,-26,AZ,FU)});
 velo(4,0,88,54)},
vivo(w,t){const y=65,s2=fl(t*2)%2;
 // el atril, el pintor y el gato dormido arriba, con la cola de pincel
 g.drawImage(memo('cuadro',()=>draw(36,40,()=>{L(8,8,3,39,MD,2);L(27,8,32,39,MD,2);L(18,2,18,8,MD,2);R(3,29,30,2,ML);R(3,5,30,24,MD);R(4,6,28,22,'#fff4dc');F(['#7a5aa8','#c8689c','#f8886a','#ffc060'],(c,i)=>R(5,7+i*3,26,3,c));EB(13,11,9,9,'#fff0a8');R(5,18,26,9,'#8a62a0');N(3,i=>R(16-i,19+i*3,4+i*2,1,'#ffd080'));pg('#5a4478',5,20,10,15,14,20);R(24,18,7,9,PA);EB(24,14,7,8,AZ);R(24,18,7,1,BL);tl(FU,2,29,9,24,12,17,10,10,13)})),116,-39);
 pon(TP('cola',4,40,26,i=>{g.translate(0,-9);const c=PE[1],k=[0,1,2,1][i];tl(c,2,8,-3,13,-2,13,3+k,10,6+k);EB(7,5+k,4,4,FU);siesta(0,0,c)})[fl(t*3)%4],132,-25);
 pon(TP('pintor',2,36,30,i=>{mi(0,0,{c:PE[0],t:BL,t2:AZ,br:[[-8,2],[10,-3-i*3]]});L(10,-13-i*3,15,-16-i*3,MO);R(15,-18-i*3,2,3,'#f89a5a');EB(-13,-10,8,6,ML);F([[-12,FU],[-10,TQ],[-8,OC]],([x,c])=>P(x,-8,c));EB(-4,-21,10,4,AO);F([-1,1],q=>pg(PE[0],q*6+.5,-17,q*6+.5,-23,q*3+.5,-19));R(1,-12,2,1,BL)})[s2],103,0);
 // las cabras: una mastica la vela tendida, otra duerme parada, otra saluda
 const cb=(k,c,f)=>TP('cb'+k,2,30,24,i=>{const s=oj(c,.25);F([[-5,s],[-2,c],[3,s],[6,c]],([x,q])=>{R(x,-5,2,5,q);P(x,-1,'#5a4a50')});EB(-7,-12,15,8,c);EB(-5,-11,10,3,lt(c,.3));pg(c,7,-10,11,-14,9,-8);pg(c,-7,-8,-10,-15+i,-5,-15+i,-2,-10);EB(-13,-18+i,9,6,c);pg(s,-6,-17+i,-2,-15+i,-6,-14+i);tl('#7a6a60',1,-8,-18+i,-6,-20+i,-3,-20+i);P(-10,-16+i,INK);P(-13,-15+i,'#d86a7a');R(-11,-13+i,1,3,lt(c,.5));if(f)f(i)});
 pon(cb('a','#f0e2cc',i=>{R(-15,-15+i,3,2,FU);R(-15,-13+i,2,2,BL)})[fl(t*5)%2],190,-21);pon(cb('b','#8a6a5e',()=>{R(-8,-10,3,2,FU);P(-7,-8,GOLD)})[fl(t*1.3)%2],226,-3);
 // la rueda: aspas con velas de lona y canastitas
 const rot=t*.45,f=fl(rot/(PI/4)*6)%6;
 g.drawImage(TP('aspas',6,104,104,i=>{g.translate(0,-50);N(8,j=>{const a=j*PI/4+i*PI/24,b=a+.52,c=cos(a),s=sin(a);PG([[c*12,s*12],[c*RA,s*RA],[cos(b)*RA*.62,sin(b)*RA*.62]],j%2?'#fff6e0':['#f0a0bc','#a8d0ec'][(j>>1)%2]);PG([[c*12,s*12],[c*RA*.8,s*RA*.8],[cos(b)*RA*.4,sin(b)*RA*.4]],j%2?'#c4bcd4':['#e07aa4','#7ab0dc'][(j>>1)%2]);L(0,0,c*(RA+2),s*(RA+2),MO);L(c*RA,s*RA,cos(a+PI/4)*RA,sin(a+PI/4)*RA,'#8a7a8a')});EB(-5,-5,10,10,MO);EB(-3,-3,6,6,ML)})[f],BX-52,BY-52);
 N(4,j=>{const a=fl(rot/(PI/24))*PI/24+j*PI/2;pon(TP('can'+j,1,24,34,()=>{const c=[PE[0],PE[1],PE[4],PE[3]][j],q=[FU,AZ,TQ,TE][j];L(0,-25,-7,-10,MO);L(0,-25,7,-10,MO);cab(0,-15,6,{c,ab:j%2,z:j===2});R(-9,-17,3,3,c);R(7,-17,3,3,c);pg(q,-8,-10,9,-10,7,0,-6,0);R(-9,-11,19,2,lt(q,.4));R(-7,-6,14,1,lt(q,.3))})[0],BX+cos(a)*RA,BY+sin(a)*RA+22)});
 // boletero, y la cola de los que esperan con su pescado
 pon(TP('bol',2,22,18,i=>{cab(0,-6-i,6,{c:PE[2]});R(-3,-13-i,6,3,AO);R(-4,-11-i,8,1,GOLD)})[s2],273,y-14);
 // el barrilete
 const bx=232+rd(sin(t*.9)*7),by=-58+rd(cos(t*1.3)*4);L(208,8,bx,by+8,'#fff8e6b0');g.drawImage(memo('barri',()=>draw(24,30,()=>{pg(FU,12,0,23,11,12,24,1,11);pg(OC,12,0,12,24,1,11);R(12,0,1,24,BL);R(1,11,22,1,BL);R(7,7,2,3,INK);R(15,7,2,3,INK);R(11,13,3,2,INK)})),bx-12,by-14);N(4,i=>{const a=bx+rd(sin(t*3+i)*3),b=by+12+i*5;R(a-2,b,5,2,[TQ,FU,OC,AZ][i])});
 pon(TP('nene',2,24,28,i=>mi(0,0,{c:PE[4],d:1,t:TQ,br:[[5,-3-i],[6,-4-i]]}))[s2],204,36)},
piso(w,h){suelo(w,h,160,264,13,4);cueva(70,48,70,32,()=>{ // el topo minero, a escala, con su vagoneta
  F([-22,18],x=>{R(x,-20,3,20,MD);R(x,-20,1,20,ML)});R(-25,-22,50,3,MD);R(-25,-22,50,1,ML);R(-2,-19,1,3,MO);EB(-6,-18,9,9,'#ffe08a30');EB(-3,-16,4,4,'#ffe08a');R(-28,-1,56,1,'#a8a8bc');N(9,i=>R(-27+i*6,0,3,1,MO));
  pg('#7a7490',3,-10,17,-10,15,-3,5,-3);R(3,-10,14,1,'#a8a8bc');F([6,12],x=>EB(x,-4,3,3,'#a8a8bc'));F([[4,-13],[8,-14],[12,-13]],([x,y])=>EB(x,y,4,4,OC));
  EB(-16,-8,13,8,'#8a7898');EB(-9,-9,8,7,'#a08cb0');EB(-3,-6,3,3,'#f0a0a8');P(-4,-7,INK);EB(-9,-11,7,4,GOLD);P(-3,-9,'#fff6c8');R(-14,-1,3,1,'#f0a0a8');R(-8,-1,3,1,'#f0a0a8')});
 cueva(330,50,66,30,()=>{ // dos ratones cenan queso a la luz de un farolito
  R(-6,-6,12,2,ML);R(-4,-4,1,4,ML);R(3,-4,1,4,ML);pg('#ffe080',-3,-6,3,-6,3,-9);raton(-12,0);raton(12,0,-1);R(0,-24,1,6,MO);EB(-5,-21,11,11,'#ffe08a30');EB(-2,-18,5,5,'#ffe08a');R(-25,-14,9,2,ML);vas(-21,-14,5,5,TE,'t');R(16,-15,9,2,ML);vas(20,-15,4,6,AZ,'j')})},
piezas:[{x:4,f:()=>S(88,64,()=>{ // capilla de cúpula azul que rebota, y su terraza
 R(2,52,46,12,'#f6f2ea');R(40,53,8,11,'#c0c8e4');F([8,18,28],x=>{R(x,55,6,9,'#24508e');EB(x,52,6,6,'#24508e');R(x+1,56,2,8,'#6aa4f0')});
 for(let j=0;j<17;j++){const n=min(24,max(10,rd(25*sqrt(1-((17-j)/18)**2))));R(25-n,35+j-1,n*2,1,'#2f6ac0');R(25-n*.75,35+j-1,n*.5,1,'#6aa4f0');R(25+n*.5,35+j-1,n*.5,1,'#24508e')}
 R(15,34,20,1,CREAM);R(0,50,50,4,'#fffaf0');R(0,53,50,1,'#b8c0dc');
 R(50,14,36,50,'#f6f2ea');R(79,14,7,50,'#c0c8e4');R(48,10,40,5,'#fffaf0');R(48,10,40,1,CREAM);R(48,14,40,1,'#8a92bc');F([[55,20],[67,20]],([x,y])=>{R(x,y,8,10,'#2f6ac0');R(x+1,y+1,6,8,'#24508e');R(x+4,y,1,10,'#6aa4f0')});R(54,32,24,2,'#c8704c');N(6,i=>{EB(53+i*4,27+(i%2),6,6,i%2?'#d84a8a':'#4a9a5a')});R(60,44,14,20,'#d84a8a');EB(60,38,14,12,'#d84a8a');R(62,46,10,18,'#f07ab0');P(70,54,GOLD)}),pl:[[3,47,30,'b'],[48,88,54]]}],
obst:[{b:'hp',n:2,v:24,bh:15,per:.85,x:215,f:i=>memo('cabrita'+i,()=>S(22,18,()=>{const c='#e8803a',s='#a84a20';if(i){L(6,12,2,15,s,2);L(16,12,20,15,s,2);L(9,12,7,15,c,2);L(14,12,17,15,c,2)}else{R(6,12,2,6,s);R(9,12,2,6,c);R(14,12,2,6,s);R(17,12,2,6,c)}EB(5,7,15,8,c);R(8,8,8,2,'#ffc080');pg(c,5,6,10,6,11,12,7,12);EB(1,5,8,7,c);R(1,8,3,3,'#fff0d8');R(2,11,2,4,'#fff0d8');R(3,5,2,3,'#fff0d8');tl('#5a4a8a',2,6,5,7,2,10,0,13,1,14,4);P(8,1,'#c8b8f0');P(11,0,'#c8b8f0');P(13,3,'#c8b8f0');R(8,7,4,2,s);P(5,7,INK);P(5,8,INK);P(1,9,s);R(7,11,4,2,'#2f6ac0');R(8,13,2,2,GOLD);pg(s,18,8,21,3,21,8)}))},
 {b:'rl',n:8,v:34,fps:10,x:300,f:i=>memo('feta',()=>giro(8,(u,v,r)=>u>1&&abs(v)<u*.6?(r>40?null:'#2f6ac0'):r>44?'#2f7ad8':(u+3)**2+(v-3)**2<3||(u+1)**2+(v+4)**2<3||(u+5)**2+(v+1)**2<2?'#e0a030':'#ffe48a'))[i]},
 {b:'st',x:132,f:()=>S(15,17,()=>{L(4,6,2,0,'#8a5230',2);R(1,0,3,3,'#3a8ae0');L(10,6,12,1,'#8a5230',2);R(11,0,3,3,'#ffd050');pg('#e8384c',1,5,14,5,12,17,3,17);R(0,5,15,2,'#ffb0a0');R(3,7,3,5,'#ffd050');R(10,7,2,3,'#ffd050');P(4,12,'#ffd050')})}]};

/* == TALLER: el horno de cerámica en su nicho, y un pulpito alfarero que pinta tres vasijas a la vez; abajo, el astillero (karnagio) con el caique ΓΑΤΟΥΛΑ en reparación */
const PU=108,JA=[[-63,0,14,18,TE,'t','o'],[-46,0,14,23,OC,'a','m'],[-33,0,10,13,TQ,'c','f'],[63,0,13,19,BL,'t','c'],[-63,-46,9,12,'#e8dcc8','j','s'],[-50,-46,11,14,TE,'c','z'],[-37,-46,9,13,AZ,'a',''],[36,-46,10,13,'#a8d0dc','c','f'],[49,-46,9,14,OC,'j','m'],[62,-46,10,11,FU,'t','o']];
X.taller={w:380,perfil:[[176,-55,88,5]],
fondo(w){const pi=x=>rd(-perfilE(X.taller,x))+4;
 // el taller: pared encalada, arco, vigas azules y techo con vasijas
 casa(0,0,176,86);N(12,i=>R(8+i*14,-84,4,4,ai(MD)));R(0,-90,176,3,BL);F([[14,'a',TE,18],[30,'t',AZ,12],[60,'j',OC,14],[160,'a',FU,17],[146,'t',TQ,11]],([x,k,c,h])=>vas(x,-90,h*.7,h,ai(c,.2),k,'o'));siesta(132,-90,PE[0]);
 F([-1,1],q=>{const x=PU+q*49;R(x-21,-46,42,3,ai(ML));R(x-21,-43,42,1,oj(MD));R(x-16,-42,2,5,MD);R(x+14,-42,2,5,MD)});
 EB(PU-30,-82,60,60,'#e2e2f0');R(PU-30,-52,60,52,'#e2e2f0');cartel('ΚΕΡΑΜΙΚΑ',34,-76,TE);
 F([[8,'j',TQ],[20,'c',FU],[32,'j',OC],[44,'t',AZ]],([x,k,c],i)=>{if(i<3)vas(x,-52,9,11,ai(c,.1),k,'')});R(2,-52,38,2,ai(ML));bug(166,-88,22,34,6);
 JA.forEach(([x,y,a,h,c,k,d])=>vas(PU+x,y,a,h,ai(c,.08),k,d,c===BL?AZ:d==='c'||d==='f'?AO:'#6a3448'));
 // platos pintados en la pared
 F([[66,-68,TE],[144,-70,AZ],[157,-70,FU],[64,-30,AZ],[146,-31,OC],[160,-32,TQ]],([x,y,c])=>{EB(x-5,y-5,11,11,SO);EB(x-5,y-6,11,11,BL);EB(x-3,y-4,7,7,ai(c,.1));EB(x-1,y-2,3,3,BL)});
 // el horno: colmena de ladrillo, boca de fuego abajo, ventana con vasijas al rojo arriba y chimenea que sale por el techo
 en(PU,0,()=>{R(-6,-112,13,62,'#b8604a');R(3,-112,4,62,oj('#b8604a',.3));for(let y=-110;y<-50;y+=4){R(-6,y,13,1,'#8a443c');P(-3+(y&4),y+2,'#8a443c')}R(-8,-114,17,3,'#e0a080');R(-8,-111,17,1,'#8a443c');
  for(let j=0;j<62;j++){const v=j/62,n=rd(j<44?9+17*sqrt(1-(1-j/44)**2):26),y=-62+j;R(-n,y,n*2+1,1,'#c06a4e');R(-n,y,max(2,n*.35),1,'#d88860');R(n*.5,y,n*.5+1,1,oj('#c06a4e',.28));if(j%5===4)R(-n+1,y,n*2-1,1,'#94483e');else for(let x=-24+(fl(j/5)%2)*4;x<n;x+=8)if(x>-n)P(x,y,'#94483e')}
  F([-46,-24],y=>{const n=y<-30?23:27;R(-n,y,n*2+1,2,'#7a7488');R(-n,y,n*2+1,1,'#a8a8bc')});
  EB(-12,-45,25,19,'#8a443c');R(-12,-36,25,12,'#8a443c');EB(-10,-43,21,17,'#5a2434');R(-10,-35,21,10,'#5a2434');EB(-8,-38,17,14,'#c8502e');vas(-5,-25,7,10,'#ffb060','a');vas(4,-25,7,8,'#ff9a4a','t');R(-12,-25,25,2,'#e0a080');
  EB(-14,-19,29,20,'#e0a080');R(-14,-9,29,9,'#e0a080');EB(-11,-16,23,18,'#5a2434');R(-11,-7,23,7,'#5a2434');R(-29,-3,18,3,'#a85444');R(12,-3,18,3,'#a85444')});
 F([0,1,2,3,4],i=>EB(82+(i%3)*4-(i>2?-2:0),-7-(i>2?4:0),5,5,i%2?MD:ML)); // leña
 // la mesa del pulpito
 R(137,-13,28,2,ai(ML));R(137,-11,28,1,oj(MD));R(139,-10,2,10,MD);R(161,-10,2,10,MD);R(139,-4,24,1,MD);
 // baranda de la escalera con macetas pintadas, una por escalón, y gatos
 for(let x=176;x<270;x++){const y=pi(x);R(x,y-22+(x<184?-6:0),1,24,PA);R(x,y-24+(x<184?-6:0),1,3,BL);R(x,y-20,1,1,SO)}
 F([[190,TE,'#e05468'],[206,AZ,FU],[222,OC,'#e8785a'],[238,FU,FC],[254,TQ,'#f0c050']],([x,c,f],i)=>{geranio(x,pi(x)-24,c,f);F([-2,0,2],q=>P(x+q,pi(x)-28+(q?0:1),BL))});
 // astillero: galpón metido en la roca, herramientas, maderas y ancla
 const y=55;en(0,y,()=>{roca(262,380,x=>-86-5*sin((x-262)*.06)+2*sin(x*.4),()=>4,.24,2);casa(268,0,112,66,{c:'#eceaf2'});EB(276,-58,78,60,SO);R(276,-28,78,28,SO);EB(279,-55,72,56,ai(AZ,.3));R(279,-27,72,27,ai(AZ,.3));N(9,i=>R(279+i*8,-26,1,26,'#5a84c0'));cartel('ΚΑΡΝΑΓΙΟ',318,-64,AZ);
  R(358,-46,20,2,MD);R(361,-44,2,9,MD);R(359,-35,6,4,'#8a8aa0');R(368,-44,2,6,MD);pg('#a8a8bc',366,-38,373,-38,371,-29,368,-29);R(374,-44,2,12,TE);
  EB(274,-78,14,8,VC);N(4,i=>L(281,-76,275+i*4,-84,VE));bug(340,-84,30,16,9)});
 velo(272,55,84,54)},
vivo(w,t){const y=55,b=fl(t*3.2)%4,s2=fl(t*4)%2;
 // el alfarero y el torno
 g.drawImage(TP('torno',4,30,40,i=>{R(-11,-12,22,2,ML);R(-9,-10,2,10,MD);R(7,-10,2,10,MD);R(-1,-10,2,8,MO);EB(-8,-4,16,4,MO);R(-7+i*4,-3,3,1,OC);EB(-8,-15,16,4,'#a8a8bc');R(-7+i*4,-14,3,1,BL);const q=[0,1,0,-1][i];vas(q,-13,12+q,15,TE,'a','');R(-6+i*3,-22,2,2,'#e8a080');R(-5+i*3,-19,2,1,'#e8a080')})[fl(t*10)%4],14,-38);
 pon(TP('alfa',2,30,30,i=>{mi(0,0,{c:PE[1],t:BL,dl:AZ,d:1,br:[[10,-1+i*2],[11,3-i*2]]});R(6,8-21+i*2,2,2,TE)})[s2],12,0);
 // el fuego del horno y el pulpito con sus tres pinceles
 g.drawImage(TP('brasa',3,24,18,i=>{EB(-9,-12,19,13,'#c8402e');N(5,j=>{const a=5+(j*5+i*4)%7;pg(j%2?'#ffb03a':'#ffd860',-9+j*4,0,-7+j*4+(i+j)%3-1,-a,-5+j*4,0)});F([-7,0],x=>R(x,-2,7,2,MO))})[fl(t*7)%3],PU-12,-16);
 pon(TP('pulpo',4,40,30,i=>{const c='#b070b8',o='#8a4e98',l='#d8a0dc';vas(-10,0,7,9,TE,'t','');vas(11,0,7,10,BL,'a','');
  F([-1,1],q=>{const w=((i+(q>0?1:0))%4>1?1:0);tl(o,2,q*3,-3,q*6,-2,q*5,0);tl(c,2,q*4,-5,q*7,-8+w,q*9,-11+w);L(q*9,-11+w,q*11,-8+w,MO);P(q*11,-7+w,q>0?AZ:'#6a3448')});F([-2,1],x=>R(x,-3,2,3,c));
  EB(-5,-14,12,12,o);EB(-6,-14,12,11,c);EB(-4,-13,4,3,l);F([-3,2],x=>{R(x-1,-9,3,3,BL);R(x+(i>1?1:0)-1,-8,2,2,INK)});R(0,-5,2,1,INK);EB(-5,-15,11,4,AO);P(0,-16,AO);R(-3,-14,4,1,'#5a84c8')})[b],151,-13);
 // carpintero que martilla y gaviota capataz
 pon(TP('carp',2,38,46,i=>{L(-8,0,-4,-18,MD,2);L(8,0,4,-18,MD,2);R(-6,-10,12,2,ML);R(-7,-19,14,2,ML);en(0,-18,()=>{mi(0,0,{c:PE[4],d:-1,t:OC,br:[[-9,i?3:-9],[5,4]]});if(i){L(-10,-6,-15,-7,MD);R(-17,-10,3,6,'#7a7a90')}else{L(-10,-18,-12,-24,MD);R(-15,-27,7,3,'#7a7a90')}R(-2,-19,5,2,FU)})})[s2],366,y);
 if(s2)F([[0,0],[-3,-3],[-3,3]],([a,c])=>P(347+a,y-26+c,GOLD));
 pon(TP('gav',2,20,16,i=>{EB(-5,-8,12,6,BL);pg('#a8b0c8',-1,-8,8,-6,9,-4,1,-3);EB(-8,-11+i,7,6,BL);P(-6,-9+i,INK);R(-10,-8+i,3,1,'#f0a030');EB(-8,-12+i,7,4,GOLD);R(-9,-10+i,8,1,OC);P(-1,-1,'#f0a030');P(-1,-2,'#f0a030');P(3,-1,'#f0a030');P(3,-2,'#f0a030')})[fl(t*1.5)%2],306,y-72);
 F([0,1,2],i=>{const u=(t*.22+i/3)%1,k=fl(u*3);g.drawImage(TP('hum'+k,1,14,12,()=>{const s=4+k*2,c=['#f0e8ecd0','#f0e8ec90','#f0e8ec50'][k];EB(-s,-s-1,s,s,c);EB(-1,-s-2,s,s,c)})[0],rd(PU-7+3*sin(u*6+i)),rd(-126-u*26))})},
piso(w,h){suelo(w,h,176,264,11,6);
 // tesoros enterrados: fresco de los delfines de Akrotiri y una vasija con pulpito adentro
 en(84,56,()=>{pg('#e8dcc4',-40,2,-30,-3,28,-2,40,4,38,26,20,30,-26,28,-41,22);F([[-20,8],[12,14]],([x,y])=>{tl(AZ,4,x-13,y+5,x-6,y,x+4,y,x+12,y+6);pg(AZ,x+10,y+4,x+17,y+2,x+16,y+11);pg(AZ,x-3,y-2,x+3,y-6,x+4,y);R(x-10,y+4,14,1,OC);P(x-9,y+2,BL)});N(9,i=>R(-34+i*8,24+(i%2),5,1,TE));L(4,-2,8,8,'#b8a890');L(8,8,5,13,'#b8a890')});
 en(318,78,()=>{EB(-24,-22,48,30,'#3a2c42');vas(-4,4,20,22,TE,'t','o');EB(-9,-22,11,9,FU);P(-6,-18,INK);P(-2,-18,INK);tl(FU,2,2,-15,7,-13,9,-17);EB(10,-2,8,5,OC)})},
piezas:[{x:270,f:()=>S(84,58,()=>{ // el caique en su cuna
 F([16,62],x=>{pg('#8a5230',x-7,58,x-3,44,x+5,44,x+9,58)});R(4,54,76,4,'#b87a40');R(4,54,76,1,'#e8b070');
 pg('#2f7ad8',0,28,84,28,78,42,66,50,18,50,6,42);pg('#f8f4ec',4,40,80,40,74,45,66,50,18,50,10,45);pg('#e8483c',10,45,74,45,66,51,18,51);R(1,31,82,2,'#ffd050');pg('#24508e',60,33,83,33,79,40,62,40);
 txt('ΓΑΤΟΥΛΑ',30,34,BL,1,.5);EB(66,33,6,6,BL);R(68,35,2,3,INK);R(14,43,10,6,'#c89058');P(15,44,INK);P(22,47,INK);
 R(0,25,84,4,'#c8854a');R(0,25,84,1,CREAM);R(40,7,32,19,'#f8f4ec');R(64,8,8,17,'#c0c8e4');F([44,55],x=>{R(x,11,7,7,'#2f6ac0');R(x+1,12,5,5,'#a8e0f0')});R(38,3,36,4,'#e8783c');R(38,3,36,1,CREAM);R(38,6,36,1,'#a84a20')}),pl:[[0,84,33],[38,74,55]]}],
obst:[{b:'st',x:130,f:()=>memo('anfora',()=>S(16,20,()=>{const c='#ff9a2c';pg(c,2,8,2,0,7,4);pg(c,14,8,14,0,9,4);EB(2,2,12,10,c);EB(3,7,7,4,'#ffe0b0');R(4,6,2,2,INK);R(9,6,2,2,INK);P(6,8,'#d84a60');vas(7,20,15,11,'#2468d8','c','');R(1,11,14,2,'#ffd050');for(let i=2;i<13;i+=3)P(i,15,'#ffd050')}))},
 {b:'wk',n:2,v:26,fps:7,x:216,f:i=>memo('cangre'+i,()=>S(22,14,()=>{const c='#f0402c';F([-1,1],q=>{F([0,1,2],k=>tl('#b82418',1,11+q*5,9,11+q*(8+k),8+k,11+q*(8+k)+((i+k)%2),13));tl(c,2,11+q*6,7,11+q*9,4-i);EB(11+q*9-3,-0+(q>0?i:1-i),6,5,c);R(11+q*9-(q>0?0:1),(q>0?i:1-i),1,2,'#7a1410')});EB(3,5,16,8,c);EB(6,5,9,3,'#ff9078');R(7,2,1,4,c);R(13,2,1,4,c);EB(5,1,4,4,BL);EB(12,1,4,4,BL);P(6,2,INK);P(13,2,INK);R(9,10,4,1,'#7a1410')}))},
 {b:'pp',n:3,per:2.6,duty:.4,hbA:[13,15],hbI:[0,0],x:60,f:i=>memo('pulpito'+i,()=>S(18,20,()=>{const c='#ff8a1c';if(i){const y=i>1?0:9;EB(3,y,12,13,c);EB(5,y+1,5,4,'#ffc870');EB(4,y+5,5,5,BL);EB(10,y+5,5,5,BL);R(5,y+7,2,2,INK);R(11,y+7,2,2,INK);if(i>1){R(7,11,4,1,'#8a3010');F([-1,1],q=>tl(c,2,9+q*4,15,9+q*8,13,9+q*8,8))}}R(2,15,14,5,'#2f7ad8');R(1,14,16,2,'#8ac8ff');F([4,8,12],x=>R(x,17,2,2,'#ffd050'))}))}]};

/* == LA LUZ: el atardecer tiñe paredes, piezas y piso. Una silueta por escena, horneada una vez; vivo la apoya con más o menos fuerza según av (lo deja lejos) */
const lejos0=SAN.lejos;let luz=0;SAN.lejos=(a,u,av)=>{luz=clamp((av-.3)/.55,0,1);lejos0(a,u,av)};
F(['cupulas','burros','panaderia','bodega','molino','taller'],id=>{const e=X[id],v0=e.vivo,base=e.perfil.reduce((q,p)=>q-p[1],0),up=150,al=up+base+130;
 e.vivo=(w,t)=>{const c=memo('luz'+id,()=>draw(w+48,al,()=>{g.translate(24,up);e.fondo(w);e.piezas.forEach(p=>{const q=p.f();g.drawImage(q,p.x,1-q.height-rd(perfilE(e,p.x+q.width/2)))});
   const y=x=>-rd(perfilE(e,x+.5));for(let x=0;x<w;x++)R(x,y(x),1,al,BL);
   g.globalCompositeOperation='source-atop';R(-24,-up,w+48,al,'#ff8a58');for(let x=0;x<w;x++){R(x,y(x)+26,1,al,'#8a4a88')}g.globalCompositeOperation='source-over'}));
  if(luz>.02){const o=g.globalAlpha;g.globalAlpha=o*luz*.24;g.drawImage(c,-24,-up);g.globalAlpha=o}v0(w,t)}});
}
camino(4, { st: 'fira', say: ['FIRA', 'FIRA', 'FIRA'], cartel: ['588', '#f6f2ea', '#2f6ac0', '#d84a8a'], base: '#8ac8e8', bajo: '#4a3a48',
  salida: () => RK.salida({ wall: '#f6f2ea', line: '#c8d0e4', cap: '#2f6ac0', capS: '#24508e', frame: '#f6f2ea', door: '#2f6ac0', plain: 1 }),
  inicio: 'fira', final: 'puerto', mazo: ['cupulas', 'burros', 'panaderia', 'bodega', 'molino', 'taller'], foto: ['cupulas', 20], ...SAN });
}
