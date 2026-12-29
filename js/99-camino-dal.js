'use strict';
/* ============ Dallas: la feria ============ */
{
const DAL = { esc: {} };
/* Dallas, parte A: lejos, portal, rueda y cola. La feria del estado, de la tarde a la noche */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),N=(n,f)=>{for(let i=0;i<n;i++)f(i)},LD=[-1,1],N2=f=>[f(0),f(1)];
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k);
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),md=(a,b)=>((a%b)+b)%b;
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+6.3)*43758.5453;return q-fl(q)};
const CD='#f4e4c4',CB='#fff4dc',LI='#b8a0b0',RJ='#d84a48',AZ='#3a6aa8',AM='#f4c048',TQ='#4ab0a8',NO='#2c2450',LU='#ffe0a0',ORO='#e8a83c',HE='#e8c060',MA='#a8704c',VE='#5a8a58',GA=['#e8954a','#5a5468','#f4e6d0','#a89cac','#c88a58'];
const sh=(c,k=.24)=>mix(c,'#6a4a80',k);
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q}; // tiñe solo lo ya pintado

/* ---------- lejos: tarde de oro, ocaso y noche ciruela; cada capa horneada con las tres luces ---------- */
const LZ=[
 {ci:['#58aec8','#84c8d0','#b8dccc','#f0dfb8','#ffd08a'],n:['#fff8e4','#ffe6c4','#ecc4a8'],ve:'#f4d0a4',e:['#8cb4c0','#a8bcc0','#d8c0a8','#c8a8a4'],v:'#fff0c8',tr:'#e8d4b8',ar:['#9cb07c','#7c9a70','#64846a'],so:'#fff4c8',pj:'#6a5a78',k:.36},
 {ci:['#4a4c9c','#8a5ca8','#d0709c','#f89878','#ffc878'],n:['#ffd0a8','#f89c90','#b0649c'],ve:'#e88c8c',e:['#7a74a8','#8a78a8','#b87c90','#a06a90'],v:'#ffe49c',tr:'#e0a898',ar:['#8a7468','#6c6068','#584c68'],so:'#ffe8a8',pj:'#4a3468',k:.34},
 {ci:['#14122e','#221c46','#3a2a62','#6a3e80','#b0608c'],n:['#5c4684','#463470','#34285c'],ve:'#5a3c7c',e:['#2c2a58','#383060','#46346a','#3c2c5c'],v:'#ffe0a0',tr:'#7a5c8c',ar:['#443a64','#362e58','#2a244c'],so:'#ffe8a8',pj:'#1c1838',k:.2}];
const CI=640,CH=112;
// la ciudad: torre de la esfera, prisma de vidrio, borde verde, bóveda y la torre de las equis
const ciudad=(q,n)=>draw(CI,CH+60,()=>{g.translate(0,CH);const nc=n>1;
  const vn=(x,y,w,h,s,dx=3,dy=4)=>{for(let b=0;b<h;b+=dy)for(let a=0;a<w;a+=dx){const r=hs(x+a,y-b+s);if(r>(nc?.42:n?.6:.72))P(x+a,y+b,r>.93&&nc?'#fff8e0':nc?mix(q.v,'#8a6a90',r<.6?.55:.15):mix(q.v,q.e[0],n?.2:.45))}};
  const bl=(x,w,h,c,s=1)=>{R(x,-h,w,h+2,c);R(x+w-max(2,rd(w*.24)),-h,max(2,rd(w*.24)),h+2,sh(c,.22));R(x,-h,w,1,lt(c,.3));vn(x+2,-h+3,w-3,h-3,s)};
  N(40,i=>{const x=rd(i*16+hs(i,3)*7),h=8+rd(hs(i,4)*13);if(x<CI-18)bl(x,9+rd(hs(i,5)*8),h,q.e[i%4],i)});
  // torre con esfera de luces, sobre tres cañas
  {const x=86;for(const a of [-6,-1,4])R(x+a,-64,3,64,a>3?sh(q.e[2]):q.e[2]);R(x-7,-44,15,1,q.e[3]);R(x-7,-22,15,1,q.e[3]);EB(x-13,-90,27,27,nc?'#54406c':mix(q.e[3],'#fff0d8',.22));EB(x-10,-88,17,17,nc?'#64507c':mix(q.e[3],'#fff0d8',.45));R(x-12,-73,25,3,q.pj);N(8,j=>N(9,i=>{const u=-12+i*3+(j%2),v=-88+j*3;if((u)**2+(v+76.5)**2<150)P(x+u,v,nc?((i+j)%3?'#ffe8a8':'#ffffff'):q.v)}))}
  bl(120,24,52,q.e[1],3);bl(147,18,38,q.e[3],8);
  // prisma: vidrio cortado en diagonal
  {const x=172,c=nc?'#2c3c70':mix('#5ca8b0',q.ve,n?.42:.2);pg(c,x,0,x,-52,x+17,-86,x+34,-60,x+34,0);pg(lt(c,.22),x,-52,x+17,-86,x+13,-34,x+4,0,x,0);pg(sh(c,.25),x+17,-86,x+34,-60,x+34,0,x+24,0,x+13,-34);for(let y=-50;y<0;y+=4)R(x+1,y,32,1,mix(c,q.v,.16));vn(x+3,-46,28,44,12,4,5)}
  bl(209,20,44,q.e[2],14);
  // la de borde verde neón: esquinas escalonadas
  {const x=233,c=nc?'#241e4a':q.e[0],v=nc?'#5cff9c':n?'#9ce8a0':'#8cd0a8';R(x+4,-104,26,106,c);R(x,-96,34,98,c);R(x+26,-104,4,106,sh(c));R(x+30,-96,4,98,sh(c));vn(x+3,-94,28,92,20);if(nc)R(x-2,-98,38,100,'#4cf08c14');for(const [a,b,w,h] of [[4,-104,26,1],[4,-104,1,9],[29,-104,1,9],[0,-96,5,1],[29,-96,5,1],[0,-96,1,96],[33,-96,1,96]])R(x+a,b,w,h,v);R(x+16,-111,1,7,q.e[3])}
  bl(271,22,58,q.e[1],30);
  // la de la bóveda: remate en gran arco de vidrio
  {const x=297,c=q.e[2];R(x,-78,30,80,c);R(x+23,-78,7,80,sh(c));EB(x,-92,30,28,c);EB(x+4,-88,22,24,nc?'#ffc878':mix(q.v,c,.2));for(const a of [9,15,21])R(x+a,-88,1,13,c);R(x+4,-76,22,1,c);R(x+4,-75,22,3,c);R(x+11,-70,1,70,sh(c,.16));R(x+18,-70,1,70,sh(c,.16));vn(x+2,-70,27,68,40)}
  // torre de las equis, con antenas
  {const x=332,c=q.e[3];bl(x,28,70,c,50);const v=nc?'#c8d8ff':lt(c,.3);L(x+1,-68,x+26,-36,v);L(x+26,-68,x+1,-36,v);L(x+1,-36,x+26,-4,v);L(x+26,-36,x+1,-4,v);for(const a of [6,14,21]){R(x+a,-80,1,10,c);if(nc)P(x+a,-81,'#ff6a5a')}}
  bl(364,24,42,q.e[0],60);bl(392,16,30,q.e[2],66);
  // el puente blanco de arco atirantado
  {const c=mix('#fff4e4',q.ve,nc?.35:.3),x=506;R(438,-13,136,2,c);N(35,i=>P(440+i*4,-14,nc?q.v:q.pj));let p=null;N(41,i=>{const a=i/40*PI,X=x-23*cos(a),Y=-13-58*sin(a)**.8;if(p)L(p[0],p[1],X,Y,c,2);p=[X,Y];if(i>3&&i<37&&i%2)L(X,Y,x+(i-20)*3.2,-13,c+'70')});for(const a of [452,482,530,560])R(a,-12,2,12,c)}
  for(let x=0;x<CI;x++){const h=6+2*sin(x*PI/40)+2*hs(fl(x/3),1);R(x,-h,1,h+60,mix(q.ar[1],q.ve,.38));if(x%3<2)P(x,-h,mix(q.ar[0],q.ve,.3))}
  if(nc)N(130,i=>R(hs(i,81)*CI,-5+hs(i,82)*16,1+i%2,1,i%7?'#ffc87890':'#ff8a7a90'));
});
const nube=(x,y,w,q,n)=>{N(n,j=>{const u=j/(n-1),a=rd(w*.36*(1-u)**1.6+(j%2)*3),b=rd(w*.3*(1-u)+(j%3)*2);R(x+a,y+j*3,w-a-b,3,q.n[u<.55?0:1]);R(x+a+3,y+j*3-1,(w-a-b)*.45,1,q.n[0])});R(x+w*.1,y+n*3,w*.7,1,q.n[2]);R(x+w*.24,y+n*3+2,w*.34,1,q.n[2])};
const NB=540,nubes=(q,h,i2)=>draw(NB,h,()=>{const n=h>170?12:5;N(n,i=>{const x=rd((i*211+hs(i,2)*50)%NB),y=rd(8+(i+.4)/n*(h-36)),w=rd(32+hs(i,3)*46);for(const d of [-NB,0,NB])nube(x+d,y,w,q,2+i%3)})});
// la montaña rusa de madera: una celosía clara; Yr = altura de la vía
const MR=560,yr=x=>{const a=x/MR*2*PI;return -(35+15*sin(a*3+.6)+9*sin(a*2-1)+5*sin(a*5))};
const rusa=(q,n)=>draw(MR,150,()=>{g.translate(0,90);const c=mix(q.tr,q.ve,.1),o=sh(c,.32);for(let x=0;x<MR;x+=8){const y=yr(x),y2=yr(x+8);R(x,y,1,-y,c);R(x+4,yr(x+4),1,-yr(x+4),o);for(let b=0;b>max(y,y2)+3;b-=9){R(x,b,8,1,mix(c,o,.5));if((x/8+b/9)&1)L(x,b,x+7,max(b-8,y),o);else L(x+7,b,x,max(b-8,y),o)}}
  for(let x=0;x<MR;x++){const y=rd(yr(x));R(x,y-1,1,1,lt(c,.35));R(x,y,1,2,n>1?'#c86a78':mix(RJ,q.ve,.35));if(x%7===0)P(x,y-2,n?q.v:c)}
  N(44,i=>{const x=i*13+hs(i,2)*6,r=9+hs(i,3)*6;for(const d of [-MR,0,MR]){EB(x+d-r,-5-r*.8,r*2,r*1.7,mix(q.ar[1],q.ve,.16));EB(x+d-r*.7,-5-r*.75,r*1.1,r*.8,mix(q.ar[0],q.ve,.14))}});R(0,2,MR,60,mix(q.ar[1],q.ve,.16))});
const carro=(q,n)=>draw(26,11,()=>N(4,i=>{const y=rd((i-1.5)*n)+3;R(i*6,y+3,5,4,i%2?AM:RJ);R(i*6,y+6,5,1,q.pj);R(i*6+1,y+1,3,3,['#e2a877','#8f5a3c','#f6c9a0'][i%3]);R(i*6+1,y,3,1,q.pj);if(i<2){P(i*6,y,'#e2a877');P(i*6+4,y,'#e2a877')}}));
// copas de roble, carpas y lamparitas de cerca
const CP=480,copas=(q,n)=>draw(CP,190,()=>{g.translate(0,90);const v=(c,k=.2)=>mix(c,n>1?NO:q.ve,n>1?k+.32:k);
  const roble=(x,h,r)=>{R(x-2,-h,4,h,v(q.pj));N(9,i=>{const a=i/9*2*PI,X=x+cos(a)*r*.75,Y=-h-r*.25+sin(a)*r*.42;EB(X-r*.5,Y-r*.4,r,r*.85,q.ar[2])});N(8,i=>{const a=i/8*2*PI+.3;EB(x+cos(a)*r*.62-r*.42,-h-r*.42+sin(a)*r*.34-r*.36,r*.72,r*.52,q.ar[1])});N(7,i=>{const X=x-r*.85+hs(i,x)*r*1.4,Y=-h-r*.8+hs(i,x+1)*r*.6,w=r*(.3+hs(i,x+2)*.25);EB(X,Y,w,w*.55,q.ar[0]);R(X+1,Y,w*.5,1,lt(q.ar[0],.22))});N(rd(r*.7),i=>R(x+(hs(i,x+4)-.5)*r*1.8,-h-r*.3+hs(i,x+5)*r*.5,3,1,q.ar[2]))};
  const carpa=(x,w,h,c1,c2)=>{const m=x+w/2;R(x+2,-h*.5,w-4,h*.5,v(sh(CD,.12)));N(7,i=>{const a=x+w*i/7,b=x+w*(i+1)/7;pg(v(i%2?c2:c1),m,-h,b,-h*.5,a,-h*.5);PG([[a,-h*.5],[b,-h*.5],[(a+b)/2,-h*.5+5]],v(i%2?c2:c1))});R(m,-h-8,1,9,v(q.pj));pg(v(RJ),m+1,-h-8,m+7,-h-6,m+1,-h-4);if(n)N(rd(w/4),i=>R(x+i*4,-h*.5,1,1,'#fff0b8'))};
  for(const [x,h,r] of [[30,26,20],[92,22,16],[208,28,22],[258,20,15],[352,27,21],[446,24,18]])roble(x,h,r);
  carpa(122,54,42,RJ,CB);carpa(284,46,36,TQ,CB);carpa(382,40,32,AM,CB);
  for(let x=0;x<CP;x++){const h=9+3*sin(x*PI/30)+2.5*hs(fl(x/4),7);R(x,-h,1,h+100,q.ar[2]);if(x%4<3)P(x,-h,q.ar[1]);if(hs(x,3)>.6)R(x,-h+3+hs(x,4)*5,2,1,q.ar[1])}
  if(n)N(7,j=>{const x0=j*CP/7,w=CP/7;R(x0,-34,1,30,v(q.pj));N(12,i=>{const u=i/12;P(x0+u*w,-34+26*u*(1-u),['#ffe0a0','#ff9a8a','#ffe0a0','#8ce0d0'][i%4])})})});
const cabina=(q,c)=>draw(14,20,()=>{R(6,0,1,6,q.pj);R(2,6,10,1,q.pj);EB(1,6,12,12,mix(c,q.ve,q.k*.5));R(1,14,12,2,mix(sh(c),q.ve,q.k*.5));R(3,9,8,4,q.v);R(4,10,2,3,'#d89a70');R(8,10,2,3,'#7a4a3c');R(4,10,2,1,q.pj);R(3,13,8,1,q.pj)});
const aeros=(q,c1,c2,n)=>draw(27,42,()=>{const v=c=>mix(c,q.ve,n>1?.3:.22);for(let y=0;y<26;y++){const m=y<14?13*sqrt(1-((y-13)/13.5)**2):13-(y-14)*.72;for(let x=-ce(m);x<=m;x++){const k=fl((x/max(1,m)+1)*3.49);P(13+x,y,v(k%2?c1:c2))}}if(n)EB(8,14,11,11,'#ffe8a040');R(9,26,1,8,q.pj);R(17,26,1,8,q.pj);R(10,27,7,1,n?'#ffd070':v(AM));R(9,34,9,6,v(MA));R(9,34,9,1,v(HE));for(const x of [10,14])EB(x,30,4,4,v(GA[x%5]))});
// fuegos artificiales: cinco poses por color
const fuego=(c,k)=>memo('fu'+c+k,()=>draw(60,60,()=>{const r=[2,10,18,23,26][k];N(k?20:4,i=>{const a=i/(k?20:4)*2*PI,e=r*(i%2?1:.66),X=30+cos(a)*e,Y=30+sin(a)*e+k*k*.35;if(k>0&&k<4)L(30+cos(a)*e*.62,30+sin(a)*e*.62,X,Y,c+(k>2?'50':'90'));if(k<4||i%2)P(X,Y,k<3?'#fff8e0':c);if(k===4)P(X,Y+3,c+'80')})}));
let va=0,uu=-1e9,tt=0,AV=0;
/* la luz de todas las escenas: rosa en el ocaso, ciruela de noche (siluetas horneadas, sin las piezas) y lamparitas. e.lu: lo que sigue encendido; e.halo: resplandores; e.osc: cuánto oscurece; LB: focos [x,y,color] que titilan */
const sua=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
DAL.luz=(id,e,t,LB=[])=>{const K='camT'+z+'dal_'+id,n=sua((AV-.36)/.36),ro=sua((AV-.12)/.24)*(1-n)*.15,cu=(q,f)=>{if(q>.01){g.globalAlpha=q;f();g.globalAlpha=1}};
  const sil=(k,c)=>cache(K+k,()=>{const T=SC.get('camT'+z+id),up=T?T.up:176,cv=draw(e.w+48,up+190,()=>{if(T)D(T,0,0);g.translate(24,up);if(!T)e.fondo(e.w);N(e.w,x=>{const y=-rd(perfilE(e,x+.5));e.soloDeco?g.clearRect(x,y,1,190):R(x,y,1,190,'#000000')});
    g.globalCompositeOperation='source-atop';R(-24,-up,e.w+48,up+190,c);g.globalCompositeOperation='destination-out';for(const p of e.piezas||[]){const q=p.f();D(q,p.x,1-q.height-rd(perfilE(e,p.x+q.width/2)))}if(k)for(const [a,b,w,h,o] of e.lu||[])(o?EB:R)(a,b,w,h,'#000000b0');g.globalCompositeOperation='source-over'});cv.up=up;return cv});
  const a=sil('',  '#f0708c'),b=sil('n','#22146a');cu(ro,()=>D(a,-24,-a.up));cu(n*(e.osc||.47),()=>D(b,-24,-b.up));
  const ha=cache(K+'h',()=>draw(e.w+20,190,()=>{g.translate(10,180);for(const [x,y,c] of LB){EB(x-5,y-5,12,12,c+'18');EB(x-2,y-2,6,6,c+'40')}for(const [x,y,r,c] of e.halo||[])for(const m of [1,.84,.68,.52,.38,.24])EB(x-r*m,y-r*m,r*m*2,r*m*2,c+'0d')}));cu(n,()=>D(ha,-10,-180));
  if(LB.length)for(const q of [0,1]){const c=cache(K+'b'+q,()=>draw(e.w,180,()=>{g.translate(0,180);LB.forEach(([x,y,c],i)=>{if(i%2===q){R(x-1,y,4,2,c);R(x,y-1,2,4,c);R(x,y,2,2,'#fffdf0')}})}));if(q===fl(t*2.2)%2)D(c,0,-180)}};
DAL.lejos=(F,u,av)=>{AV=av;
  const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t;
  const alto=H>W,id=W+'x'+H,k=clamp((va-.1)/.74,0,1)*2,a=min(1,fl(k)),e=k-a,hz=F-(alto?46:30),q=LZ[rd(k)];
  const capa=(n,f)=>LZ.map((q,i)=>memo('l'+n+i+id,()=>f(q,i)));
  const pone=(c,Q,off,y,z)=>{const x0=-md(rd(off),Q);for(const [cv,al] of [[c[a],z?1-e:1],[c[a+1],e]]){if(al<=0||(cv===c[a]&&e===1))continue;g.globalAlpha=al;for(let x=x0;x<W;x+=Q)D(cv,x,y)}g.globalAlpha=1};
  pone(capa('ci',(q,n)=>draw(W,H,()=>{GRAD(0,0,W,hz,q.ci,24);R(0,hz,W,H,q.ci[4]);if(n>1)N(alto?150:80,i=>{const x=hs(i,21)*W,y=hs(i,22)*hz*.82;P(x,y,i%3?'#b8b0e0':'#fff4e0');if(i%17===0){R(x-1,y,3,1,'#fff4e0');R(x,y-1,1,3,'#fff4e0')}});
  })),W,0,0);
  {const s=memo('sol',()=>draw(84,84,()=>{for(const [m,c] of [[42,'20'],[28,'30'],[19,'50']])EB(42-m,42-m,m*2,m*2,'#fff0b8'+c);EB(29,29,26,26,'#fffbe8')}));if(va<.62)D(s,W*.7-42,hz-(alto?150:92)+va/.6*(alto?165:112)-42)} // el sol baja y se esconde detrás de la ciudad
  pone(capa('nu',(q,i)=>nubes(q,rd(hz-(alto?96:64)),i)),NB,u*.02+t*1.4,0,1);
  // globos aerostáticos
  const gl=[[RJ,CB],[TQ,AM],[AZ,CB]].map(([c,d],i)=>capa('gl'+i,(q,n)=>aeros(q,c,d,n)));
  N(alto?3:2,i=>{const x=md(i*173+60-u*.035+t*1.2,W+90)-45,y=(alto?hz*[.5,.25,.38][i]:[14,34][i])+sin(t*.5+i*2)*2;D(gl[i][rd(k)],x,y)});
  if(va>.78){const h0=alto?.42:.3;N(3,i=>{const p=md(t+i*1.9,5.7),n=fl(p*5),s=fl((t+i*1.9)/5.7);if(p<1)D(fuego(['#ffd070','#ff7aa0','#7ce8b0'][i],n),W*(.42+.5*hs(s,i))-30,hz*(.1+h0*hs(s,i+5))-(alto?0:10))})}
  else N(3,i=>fuego(['#ffd070','#ff7aa0','#7ce8b0'][i],4));
  N(3,i=>N(5,n=>fuego(['#ffd070','#ff7aa0','#7ce8b0'][i],n)));
  pone(capa('cd',ciudad),CI,150+va*(CI-64-W*.42)+u*.004,hz-CH);
  const ox=u*.12+40,ry=F-12;pone(capa('ru',rusa),MR,ox,ry-90);
  {const cs=capa('ca-1',q=>carro(q,-3)),cz=capa('ca0',q=>carro(q,0)),cp=capa('ca1',q=>carro(q,3)),x=md(t*46,MR),X=md(x-ox,MR),p=yr(x+18)-yr(x);if(X<W)D((p<-5?cs:p>5?cp:cz)[rd(k)],X,ry+yr(x+9)-10+(p>5||p<-5?1:0))}
  // la telecabina
  {const cy=F-(alto?122:92),o=md(rd(u*.2),260),cl=q.pj;for(let x=-o-20;x<W+20;x+=260){R(x,cy+2,3,F-cy,mix(q.tr,q.pj,.35));R(x-8,cy,19,2,cl);R(x-9,cy-1,4,3,cl);R(x+8,cy-1,4,3,cl)}
    R(0,cy-1,W,1,cl);const cb=[RJ,AM,TQ,AZ].map((c,i)=>capa('cb'+i,q=>cabina(q,c)));N(ce(W/90)+2,i=>{const X=md(i*90-u*.2+t*9,(ce(W/90)+2)*90)-20;D(cb[i%4][rd(k)],X-6,cy-1)})}
  pone(capa('co',copas),CP,u*.3,F-88);
};

/* ---------- gente y michis de la feria ---------- */
const sombre=(x,T,c,w=13)=>{const r=w>>1;R(x-3,T-3,7,4,c);R(x-3,T-3,2,1,lt(c,.3));P(x,T-3,sh(c,.4));R(x-3,T,7,1,sh(c,.5));R(x-r,T+1,w,1,c);R(x-r-1,T,2,1,c);R(x+r,T,2,1,c)};
const gente=(x,y,o={})=>{const d=o.d||1,s=o.sk||SKINS[1],T=y-(o.sit?16:21),c=o.top||RJ,b=o.bot||'#4a6090',pe=o.pelo||'#4a3034';
  if(o.sit){R(x-3,y-5,d*8,3,b);R(d>0?x+3:x-5,y-5,3,5,b);R(d>0?x+3:x-6,y-1,4,1,'#7a4a38')}
  else{R(x-3,T+14,3,6,b);R(x+1,T+14,3,6,b);R(x-3,T+20,3,1,'#7a4a38');R(x+1,T+20,3,1,'#7a4a38')}
  if(o.fal)pg(o.fal,x-3,T+11,x+4,T+11,x+7,T+17,x-6,T+17);
  R(x-4,T+7,8,o.sit?5:7,c);R(d>0?x-4:x+3,T+7,1,7,sh(c));if(!o.fal&&!o.sit)R(x-4,T+13,8,1,'#7a4a38');
  if(o.largo)R(x-4,T+2,8,8,pe);EB(x-3,T,7,8,s);R(x-3,T,7,2,pe);R(d>0?x-3:x+3,T,1,4,pe);P(x+d*2,T+4,INK);P(x,T+4,INK);if(o.bi)R(x-1,T+5,4,1,o.bi);
  if(o.vq)sombre(x,T,o.vq);(o.br||[]).forEach((m,i)=>{L(x+(i?3:-4),T+9,x+m[0],T+m[1],i?c:sh(c),2);R(x+m[0],T+m[1],2,2,s)})};
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GA[0],cl=lt(c,.45),co=sh(c,.35),h=o.sit?16:20,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
  if(o.sit){EB(x-5,y-9,12,9,o.bot||c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,o.bot||c);R(x+a,y-1,4,1,cl)}
  R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,lt(top,.4));else EB(x-1,T+10,5,6,cl);
  pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
  const e=x+d*2;EB(e-3,T+6,7,4,cl);R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK);if(o.dor){R(e-4,T+5,3,1,INK);R(e+2,T+5,3,1,INK);P(e-3,T+4,c);P(e+3,T+4,c)}P(e,T+6,'#d06a6a');P(e,T+7,co);
  if(o.vq){const q=o.vq;R(x-4,T-3,8,5,q);R(x-4,T-3,3,1,lt(q,.3));P(x,T-3,sh(q,.4));R(x-4,T+1,8,1,sh(q,.55));R(x-8,T+2,17,1,q);R(x-9,T+1,3,1,q);R(x+7,T+1,3,1,q);pg(c,x-8,T+1,x-7,T-4,x-4,T+1);pg(c,x+4,T+1,x+7,T-4,x+8,T+1);P(x-6,T-1,'#f0a0a0');P(x+6,T-1,'#f0a0a0')}
  (o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const cart=(s,x,y,c,f=CB,k=1)=>{const w=tw(s,k)+8,a=rd(x-w/2);R(a-1,y-1,w+2,5*k+8,dk(c,.35));R(a,y,w,5*k+6,c);R(a+1,y+1,w-2,1,lt(c,.3));txt(s,x,y+3,f,k,.5)};
const fardo=(x,y,w=28,h=14)=>{R(x,y-h,w,h,HE);R(x,y-h,w,2,'#f8e09c');R(x,y-2,w,2,sh(HE,.35));N(rd(w*h/9),i=>R(x+hs(i,x)*(w-4),y-h+2+hs(i,x+1)*(h-4),4,1,i%3?'#c89a48':'#f8dc90'));for(const a of [w*.25,w*.72])R(x+a,y-h,1,h,'#a8604c')};
const girasol=(x,y,h,s=0)=>{L(x,y,x+s,y-h,'#4a7a50',1);EB(x-5,y-h*.5,6,3,VE);EB(x+1,y-h*.66,6,3,'#6a9a5c');const X=x+s,Y=rd(y-h);R(X-1,Y-5,3,11,AM);R(X-5,Y-1,11,3,AM);R(X-4,Y-4,9,9,'#f8d060');for(const a of [-4,4])for(const b of [-4,4])P(X+a,Y+b,'#e09a38');R(X-2,Y-2,5,5,'#7a4a3c');P(X-1,Y-1,MA);P(X+1,Y+1,MA)};
const guia=(x0,y0,x1,y1,s,p=6,f)=>{let a=null;const n=rd((x1-x0)/2);N(n+1,i=>{const u=i/n,X=x0+(x1-x0)*u,Y=y0+(y1-y0)*u+4*s*u*(1-u);if(a)L(a[0],a[1],X,Y,'#5a4a68');a=[X,Y]});const m=rd((x1-x0)/p);for(let i=1;i<m;i++){const u=i/m;f(rd(x0+(x1-x0)*u),rd(y0+(y1-y0)*u+4*s*u*(1-u)),i)}};
const banderin=(x,y,i)=>pg([RJ,CB,AZ,AM][i%4],x-3,y,x+3,y,x,y+7);
const COL=['#ffe0a0','#ff8a8a','#ffe0a0','#8ce8d0'],foco=(x,y,i)=>{EB(x-3,y-2,7,7,COL[i%4]+'30');R(x,y,1,1,'#4a3a58');R(x,y+1,2,2,COL[i%4])};
const rato=(x,y,d)=>{EB(x-4,y-6,8,6,'#a898a8');EB(x+d*3-3,y-8,6,5,'#b8a8b4');EB(x+d*2-3,y-10,4,4,'#d8a0a8');P(x+d*5,y-6,INK);L(x-d*4,y-1,x-d*8,y-3,'#d8a0a8')};
const sotano=(w,h,y0,c1,c2,s=0)=>{for(let y=y0;y<h;y++)R(0,y,w,1,mix(c1,c2,clamp((y-y0)/95,0,1)));N(rd(w*h/300),i=>{const x=hs(i,s+1)*(w-9),y=y0+4+hs(i,s+2)*(h-y0-8);R(x,y,3+hs(i,s+3)*6,1+i%2,i%3?mix(c1,'#ffffff',.1):sh(c2,.3))})};

/* ---------- portal: la entrada art déco de Fair Park. Pilón con la estrella, pórticos de columnas finas, boleterías, molinetes y la cola con sombreros ---------- */
const LC='#fff8e6',colu=(x,y,h,w=6)=>{R(x,y-h,w,h,CD);R(x,y-h,1,h,LC);R(x+w-2,y-h,2,h,LI);if(w>4)R(x+2,y-h+3,1,h-6,'#dccab8');R(x-1,y-h-2,w+2,3,LC);R(x-1,y-2,w+2,2,'#dccab8')};
const estr=(x,y,r,c,o)=>{N(5,i=>{const a=-PI/2+i*PI*.4,b=a+PI/5,d=a-PI/5,k=r*.42,X=x+cos(a)*r,Y=y+sin(a)*r;pg(c,x,y,x+cos(d)*k,y+sin(d)*k,X,Y);pg(o,x,y,X,Y,x+cos(b)*k,y+sin(b)*k)})};
const reja=(x,y,w,h)=>{for(let a=0;a<w;a+=4)R(x+a,y-h,1,h,'#b0884c');R(x,y-h,w,1,'#d8b068');R(x,y-h/2,w,1,'#d8b068')};
const globero=n=>memo('glo'+n,()=>draw(56,72,()=>{gente(26,71,{top:TQ,bot:'#5a4a78',sk:SKINS[3],vq:CB,d:-1,br:[[-6,14],[7,5]]});[[RJ,-10,8],[AM,0,3],[AZ,10,7],['#e88ab0',-15,19],[CB,-4,15],[TQ,7,18],[AM,17,18],[RJ,2,26]].forEach(([c,a,b],i)=>{const X=33+a+rd(sin(i*2+n*PI/2)*1.2),Y=b;L(X,Y+10,33,56,'#8a7088');EB(X-5,Y-1,10,12,c);EB(X-3,Y+1,3,4,lt(c,.5));R(X-1,Y+11,2,1,sh(c))})}));
const fila=[{top:AZ,vq:'#8a5a40',sk:SKINS[0]},{top:'#e88ab0',fal:'#e88ab0',largo:1,pelo:'#c87840',vq:CB,sk:SKINS[4]},{m:1,c:GA[0],top:RJ,vq:HE},{top:'#6a9a6a',pelo:'#e8e0dc',vq:'#5a4a58',sk:SKINS[2],bi:'#e8e0dc'}];
const cola4=(i,n)=>memo('fi'+i+n,()=>draw(28,28,()=>{const o=fila[i];(o.m?michi:gente)(13,27+(o.m?0:0),{...o,br:n?[[-6,16],[8,i%2?8:12]]:[[-6,15],[7,15]]})}));
const portero=n=>memo('por'+n,()=>draw(34,26,()=>{gente(20,25,{top:RJ,bot:NO,sk:SKINS[1],d:-1,vq:HE,br:[[n?-12:-9,n?5:9],[6,14]]});if(n){R(5,8,5,3,AM)}}));
const P0={w:400,lu:[[165,-35,21,17],[195,-35,21,17],[240,-40,28,40],[207,-78,95,24],[240,-117,29,30,1]],halo:[[254,-102,40,'#ffe0a0'],[254,-24,34,'#ffd890'],[190,-28,38,'#ffd890'],[319,-36,34,'#ffc890']],fondo(w){
  // estacionamiento: roble, cerca, camioneta turquesa con su perro
  R(-24,-9,190,9,'#9aa878');N(40,i=>R(-24+i*5,-11-hs(i,1)*3,3,4,i%3?'#8a9c70':'#b0b880'));
  R(16,-74,7,74,'#8a6a5c');R(16,-74,2,74,'#a88470');L(19,-52,4,-70,'#8a6a5c',3);L(20,-56,38,-74,'#8a6a5c',3);
  for(const [a,b,r] of [[2,-84,20],[22,-96,24],[44,-84,19],[18,-78,18],[-6,-72,12]])EB(a-r,b-r*.7,r*2,r*1.4,'#6e8a62');for(const [a,b,r] of [[-2,-90,14],[18,-102,17],[42,-90,13],[24,-86,11],[4,-78,9],[52,-80,8]])EB(a-r,b-r*.65,r*1.8,r*1.1,'#86a270');N(26,i=>{const a=-14+hs(i,31)*68,b=-112+hs(i,32)*38;R(a,b,5,1,i%3?'#a4bc84':'#c8d094')});
  {const c='#58b0ac',o=sh(c),X=30,Y=-3;R(X+2,Y-15,26,11,c);R(X+2,Y-15,26,2,lt(c,.35));R(X+26,Y-25,18,21,c);R(X+29,Y-23,12,8,'#d8ecec');R(X+35,Y-23,1,8,o);R(X+26,Y-26,17,2,lt(c,.4));R(X+43,Y-15,14,11,c);R(X+43,Y-15,14,2,lt(c,.35));R(X+55,Y-12,3,4,'#fff0b0');R(X+1,Y-5,57,3,o);R(X+30,Y-12,10,1,CB);for(const a of [7,44]){EB(X+a-1,Y-9,12,12,'#4a3a58');EB(X+a+2,Y-6,6,6,'#d8d0d0')}
    fardo(X+3,Y-14,14,8);EB(X+15,Y-23,9,9,MA);EB(X+17,Y-31,9,8,MA);R(X+24,Y-28,4,3,'#d8a880');P(X+27,Y-28,INK);P(X+22,Y-28,INK);R(X+16,Y-30,3,6,'#6a4438');R(X+24,Y-25,2,2,'#e88a90')}
  for(let x=-24;x<150;x+=14){R(x,-13,2,13,'#f0e4cc');}for(const y of [-11,-6])R(-24,y,176,2,'#f0e4cc');
  cart('PARKING',86,-46,AZ);R(85,-34,3,34,'#8a7080');
  // pórticos: friso con guarda de estrellas y columnas finas
  for(const [x0,x1] of [[152,226],[282,356]]){const m=x1-x0;R(x0,-62,m,62,'#c8a898');R(x0,-62,m,10,'#a88ca0');for(let i=0;i<5;i++)R(x0,-52+i*11,m,1,'#b898a0');R(x0-3,-74,m+6,14,CD);R(x0-3,-74,m+6,2,LC);R(x0-3,-62,m+6,2,LI);for(let x=x0+5;x<x1-3;x+=12){estr(x+2,-67,4,'#e8b860','#c89048');R(x+7,-68,3,1,LI)}R(x0-5,-78,m+10,4,CD);R(x0-5,-78,m+10,1,LC)}
  // boletería a la izquierda
  R(160,-46,60,46,CD);R(160,-46,60,2,LC);for(const x of [165,195]){R(x-1,-36,23,19,'#c89048');R(x,-35,21,17,'#6a5078');R(x,-35,21,3,'#ffd88a');R(x-3,-17,27,3,LC);R(x-3,-14,27,1,LI);R(x+1,-11,19,9,TQ);R(x+1,-11,19,1,'#8cd8cc');R(x+9,-11,1,9,sh(TQ))}cart('TICKETS',190,-48,RJ);
  gente(176,-14,{top:AZ,sk:SKINS[5],br:[]});michi(206,-15,{c:GA[2],top:AM,d:-1});for(const x of [165,195]){R(x-1,-18,23,2,'#c89048');R(x-3,-17,27,3,LC);R(x-3,-14,27,1,LI);R(x-2,-13,24,13,CD);R(x+1,-11,19,9,TQ);R(x+1,-11,19,1,'#8cd8cc')}
  // relieve de la derecha: tren, algodón y sol, y su reja
  R(290,-52,58,34,'#e8d0b0');R(290,-52,58,1,LC);R(290,-52,1,34,LC);R(290,-19,58,1,LI);N(9,i=>{const a=PI+i*PI/8;L(319,-24,319+cos(a)*26,-24+sin(a)*26,'#f0c878')});EB(310,-33,18,18,'#f0c878');R(291,-24,56,5,'#d0b098');{const y=-24;R(302,y-9,21,7,'#b88c88');R(300,y-14,9,12,'#b88c88');R(302,y-12,4,4,'#f4dcb4');R(318,y-13,3,5,'#b88c88');pg('#b88c88',323,y-2,328,y,323,y);for(const a of [302,308,314,319])EB(a,y-3,5,5,'#8a6478');for(const [a,b] of [[313,-18],[308,-22],[300,-25]])EB(a,y+b,7,5,LC)}
  for(const x of [334,341]){L(x+1,-20,x+1,-34,'#8aa078');EB(x-2,-39,7,7,LC);EB(x-4,-32,5,5,LC)}
  R(286,-18,66,18,'#d8bca8');reja(288,0,62,16);
  for(const x of [152,164,186,214,282,299,316,333,350])if(x!==186)colu(x-1,0,61,x===164||x===299||x===316||x===333?5:6);
  // el pilón: tres cuerpos escalonados con acanaladuras y la estrella dorada
  {const X=254;R(X-28,-94,56,94,CD);R(X+18,-94,10,94,LI);R(X-28,-94,56,2,LC);R(X-22,-118,44,26,CD);R(X+14,-118,8,26,LI);R(X-22,-118,44,2,LC);R(X-15,-134,30,18,CD);R(X+10,-134,5,18,LI);R(X-15,-134,30,2,LC);R(X-8,-140,16,7,CD);R(X+5,-140,3,7,LI);R(X-8,-140,16,1,LC);
    for(const a of [-10,-5,0,5])R(X+a,-132,2,38,'#d0b8b0');for(const a of [-19,-15,13]){R(X+a,-114,2,20,'#d0b8b0')}for(const a of [-25,-21,20,24])R(X+a,-90,2,88,'#d0b8b0');
    EB(X-15,-117,31,31,'#c89048');EB(X-14,-116,29,29,AZ);estr(X,-102,13,'#ffd870','#e0a040');R(X-1,-148,2,9,'#d8b068');pg(RJ,X+1,-148,X+12,-145,X+1,-142);
    // la entrada, con su marquesina
    R(X-19,-52,38,52,'#7a6088');R(X-19,-52,38,5,'#5a4678');R(X-14,-40,28,40,'#f8dca8');EB(X-9,-36,18,18,'#fff0c8');R(X-14,-14,28,14,'#a8b080');for(let i=0;i<5;i++)EB(X-15+i*6,-19-i%2*2,8,8,'#8aa078');R(X-1,-14,3,14,'#e8d0b0');
    R(X-47,-78,95,24,RJ);R(X-47,-78,95,1,'#f0887c');R(X-47,-55,95,1,'#983444');R(X-45,-76,91,20,'#c03a44');txt('STATE FAIR',X,-71,CB,2,.5)}
  // cierre: pilar con copa de flores, y los banderines que salen del pilón
  for(const x of [0,384]){const y=x?-52:-38;R(x,y,16,-y,CD);R(x+11,y,5,-y,LI);R(x-1,y-3,18,4,LC);R(x+3,y+6,2,-y-10,'#d0b8b0');R(x+7,y+6,2,-y-10,'#d0b8b0');R(x-1,-4,18,4,'#dccab8');EB(x+2,y-9,12,7,'#c89048');N(9,i=>EB(x+1+hs(i,x)*10,y-15+hs(i,x+1)*7,4,4,i%3?(i%2?RJ:'#f08a80'):VE))}
  guia(270,-122,391,-68,5,11,banderin);guia(16,-52,152,-76,4,11,banderin);
  
  encima(()=>{R(-24,-160,w+48,170,'#ffe0b020');R(-24,-70,176,80,'#ffe8c818')});
 },
 piso(w,h){ // vereda de 1936 con estrellas embutidas; abajo, la cápsula del tiempo
  sotano(w,h,20,'#b08878','#6a4a68',3);
  R(0,0,w,1,'#fffaf0');R(0,1,w,2,CB);R(0,3,w,1,'#c8a8a8');R(0,4,w,9,'#e4ccb8');for(let i=0;i*25<w;i++){R(i*25,4,1,9,'#c8aca8');if(i%2)estr(i*25+12,8,4,'#c88a58','#a86a58');else{R(i*25+5,7,15,3,'#d8b8a8')}}R(0,13,w,2,'#b8949c');
  for(let i=0;i*20<w;i++){R(i*20,15,min(19,w-i*20),5,i%2?'#c8a49c':'#d0b0a4');R(i*20,15,min(19,w-i*20),1,'#e0c4b4')}R(0,20,w,2,'#8a6478');
  const hueco=(x,y,a,b)=>{EB(x-2,y-2,a+4,b+4,'#5a3e5c');EB(x,y,a,b,'#3c2c50')};
  g.save();g.translate(0,-6);hueco(180,28,74,28);R(190,51,54,3,'#8a6048');R(202,38,24,13,'#c89048');R(202,38,24,2,'#f0c878');R(213,40,3,3,'#7a5038');txt('2036',214,44,'#5a3a3c',1,.5);rato(238,51,-1);rato(192,51,1);R(214,28,1,3,'#c89048');EB(209,30,11,7,'#ffe0a060');R(212,32,5,2,'#ffe8b0');g.restore();
  hueco(40,48,60,32);R(48,70,42,3,'#8a6048');for(let i=0;i<4;i++){R(52+i*9,60,7,10,[RJ,HE,TQ,AZ][i]);R(52+i*9,60,7,2,CB)}rato(92,72,-1);hueco(300,58,58,30);fardo(308,82,16,9);fardo(326,82,16,9);rato(344,82,-1);
  for(const [x,y] of [[20,100],[140,84],[270,96],[372,40]]){EB(x,y,16,8,'#8a6474');R(x+3,y+1,7,1,'#b89098')}
 },
 vivo(w,t){N(4,i=>{const n=fl(t*1.3+i*.7)%2;N(2,m=>cola4(i,m));D(cola4(i,n),155+[0,15,31,48][i],-27)});N(4,n=>globero(n));N(2,n=>portero(n));
  D(globero(fl(t*3)%4),336,-71);D(portero(t%3<1?1:0),240,-25);
  const m=memo('moli',()=>[0,1].map(n=>draw(16,16,()=>{R(6,2,4,14,'#6a7a98');R(6,2,1,14,'#a8b4c8');R(5,0,6,3,'#c89048');for(const [a,b] of n?[[-6,3],[6,3],[0,8]]:[[-4,7],[7,1],[-5,-1]])L(8,6,8+a,6+b,'#d8dce8',1)})));D(m[t%3<1?fl(t*8)%2:0],262,-15);D(m[0],236,-15);
  DAL.luz('portal',P0,t);const lz=k=>memo('luc'+k,()=>draw(96,28,()=>N(20,i=>{R(1+i*4.6,0,2,2,(i+k)%3?LU:'#ff9a70');R(1+i*4.6,25,2,2,(i+k+1)%3?LU:'#ff9a70')})));N(3,lz);D(lz(fl(t*5)%3),207,-79);
 },
 piezas:[{x:78,f:()=>S(74,[54,2],()=>{ // la carreta del heno
  R(4,33,66,7,RJ);R(4,33,66,1,'#f08a7c');R(4,38,66,2,'#982f40');txt('HAY RIDE',37,34,CB,1,.5);L(70,38,73,48,'#6a4a4c',2);
  for(const a of [9,49]){EB(a,37,17,17,'#7a4a3c');EB(a+2,39,13,13,'#c88a58');EB(a+3,40,11,11,'#f4dcac');N(4,i=>L(a+8+rd(cos(i*PI/4)*6),45+rd(sin(i*PI/4)*6),a+8-rd(cos(i*PI/4)*6),45-rd(sin(i*PI/4)*6),MA));EB(a+6,43,5,5,RJ)}
  fardo(2,33,23,10);fardo(26,33,23,10);fardo(50,33,22,10);R(0,21,74,3,CREAM);fardo(37,21,33,18);R(35,0,37,3,CREAM);EB(44,8,9,8,RJ);EB(46,9,3,2,'#f08a7c')
 }),pl:[[1,73,33],[35,72,54]]}],
 obst:[
  {b:'rl',v:34,x:226,n:8,fps:10,f:i=>memo('somb',()=>giro(8,(u,v,rr)=>{const a=abs(u);if((v>=2&&v<=3&&a<8)||(a>6&&v>=0&&v<2))return v===3?'#c08038':'#f4c868';if(v===1&&a<5)return RJ;if(v<1&&v>-6&&a<5-(v<-3?1:0))return v===-5&&a<1?null:a<1&&v<-2?'#c08038':'#ffdc8c';return null}))[i]}, // sombrero que rueda sobre el ala
  {b:'st',x:270,f:()=>S(14,16,()=>{const c='#c84a50';R(3,1,7,10,c);R(8,1,2,10,'#8c2c44');EB(2,-1,4,4,c);EB(7,-1,4,4,'#8c2c44');pg(c,3,9,9,9,14,12,14,14,3,14);R(3,14,4,2,'#4a2c38');R(9,14,5,1,'#4a2c38');estr(6,5,3,AM,'#e09a38');R(3,10,7,1,AM);R(11,11,2,1,'#f08a88')})},
  {b:'fl',v:52,x:344,y:[8,9],amp:1,n:2,fps:8,f:i=>S(22,14,()=>{ // sinsonte, el pájaro de Texas, con una entrada en el pico
   EB(6,5,12,7,'#8a94b8');EB(7,8,9,4,'#f4ecec');EB(3,3,8,7,'#a4aecc');P(5,5,INK);R(0,6,4,1,'#4a4058');R(-0,7,5,4,AM);R(1,8,1,2,RJ);pg('#5a6290',16,6,22,3,22,6,17,9);if(i){pg('#5a6290',9,7,16,7,15,-1);R(12,3,3,2,'#ffffff')}else{pg('#5a6290',9,7,17,6,13,13);R(12,9,3,2,'#ffffff')}})}
 ]};
DAL.esc.portal=P0;


/* ---------- rueda: el pie de la rueda gigante, de noche. Sube fuera de cuadro; la banda toca en su tarima y los abuelos bailan ---------- */
const RX=172,RY=-196,RR=158,ND=12,PA=PI/12,GC=[RJ,AM,TQ,'#e87aa8',AZ,'#7cb868'],AC='#a894c8',AO='#6a5890';
const rayos=n=>memo('ray'+n,()=>draw(332,332,()=>{const a0=n/ND*PA,c=166,pt=(r,a)=>[c+cos(a)*r,c+sin(a)*r];
  N(24,i=>{const a=a0+i*PA,b=a+PA,[x,y]=pt(RR,a),[u,v]=pt(14,a+.5),[u2,v2]=pt(14,a-.5);L(u,v,x,y,AO);L(u2,v2,x,y,AC);
    for(const q of [RR,RR-11]){const [p,z]=pt(q,a),[p2,z2]=pt(q,b);L(p,z,p2,z2,q===RR?'#d8c8f0':AC,q===RR?2:1)}const [e,f]=pt(RR-11,a),[k,l]=pt(RR,b),[m,o]=pt(RR-11,b);L(e,f,k,l,AO);L(x,y,m,o,AO);
    const [h,j]=pt(RR*.62,a),[h2,j2]=pt(RR*.62,b);L(h,j,h2,j2,AO)});
  N(24,i=>{const a=a0+i*PA;for(let q=22;q<RR-14;q+=9){const [x,y]=pt(q,a),v=q<RR*.42+(i%4<2?i%4:4-i%4)*14;R(x,y,2,2,v?(i%2?'#ff7ab0':'#ffa0c8'):q<RR*.8?'#ffe0a0':'#7cf0a8')}const [x,y]=pt(RR-5,a+PA/2);R(x-1,y-1,3,3,'#fff4d0')});
  EB(c-13,c-13,27,27,'#7a5890');EB(c-10,c-10,21,21,RJ);estr(c,c,9,'#ffd870','#e0a040')}));
const gond=i=>memo('gon'+i,()=>draw(24,25,()=>{const c=GC[i],k=GA[i%5];R(11,0,2,6,'#d8c8f0');R(3,5,18,2,sh(c));EB(2,3,20,6,c);R(4,8,1,8,'#d8c8f0');R(19,8,1,8,'#d8c8f0');R(5,8,14,8,'#ffe8b060');
  if(i%2){EB(5,9,7,7,SKINS[i%5]);R(5,9,7,2,'#4a3034');P(7,12,INK);P(10,12,INK)}else{EB(5,10,7,6,k);R(5,8,2,3,k);R(10,8,2,3,k);P(7,12,INK);P(10,12,INK)}EB(13,10,6,6,SKINS[(i+2)%5]);R(13,10,6,2,i%3?'#8a4a34':'#e8c060');P(15,13,INK);P(17,13,INK);
  R(2,15,20,7,c);R(2,15,20,1,lt(c,.45));R(4,22,16,2,sh(c));R(2,18,20,1,CB);R(6,19,2,2,LU);R(16,19,2,2,LU)}));
const patas=()=>memo('pat',()=>draw(200,204,()=>{for(const d of LD){const X=x=>100+d*x;tl('#c8b8e0',4,X(4),2,X(84),195);tl(AO,1,X(6),2,X(87),195);tl('#c8b8e0',3,X(2),2,X(46),195);N(8,i=>{const u=.12+i*.11,v=u+.1,p=(q,w)=>[X((q?84:46)*w+3),2+190*w];const a=p(0,u),b=p(1,v),c=p(1,u);L(...a,...b,AO);L(...a,...c,'#a894c8')});for(const [q,m] of [[84,8],[46,6]]){R(X(q)-m,193,m*2,3,'#d8b068');R(X(q)-m+2,191,m*2-4,2,'#f0d088')}}}));
const banda=n=>memo('ban'+n,()=>draw(100,40,()=>{g.translate(0,39);const q=n&1;
  // violinista, contrabajo, cantante con guitarra y el michi de la steel guitar
  gente(14,0,{top:'#e87aa8',fal:'#e87aa8',largo:1,pelo:'#a8502c',sk:SKINS[4],vq:CB,br:[[7,9]]});EB(17,-14,9,5,'#a85030');L(24,-12,30,-15,'#4a2c38',1);L(18+q*4,-9,24+q*4,-19,'#fff0d0');R(20,-9-q,3,2,SKINS[4]);
  gente(38,0,{top:AZ,sk:SKINS[5],vq:'#8a5a40',bot:'#3a3a60',br:[[7,3]]});EB(43,-14,13,14,'#a85a30');EB(45,-21,9,9,'#a85a30');EB(45,-12,5,8,'#c87a48');L(49,-20,48,-33,'#5a3034',2);R(47,-35,3,3,'#5a3034');L(49,-3,48,-31,'#f4dcb4');R(43+q*2,-11-q*2,3,2,SKINS[5]);
  gente(68,0,{top:CB,sk:SKINS[1],vq:AM,bot:AZ,d:-1});EB(62,-11,10,8,'#d8904c');EB(64,-9,4,4,'#5a3034');L(70,-9,80,-14,'#8a4c34',2);R(66,-8+q*2,3,2,SKINS[1]);R(77,-14,3,2,SKINS[1]);R(59,-15,1,15,'#4a4060');R(57,-17,4,3,'#d8d0e0');
  michi(88,0,{sit:1,c:GA[2],top:RJ,vq:'#6a4a58',d:-1,br:[[-10+q*2,12],[-4-q*2,12]]});R(75,-8,17,3,'#c84a50');R(75,-8,17,1,'#f0e0e8');for(const x of [76,90])R(x,-5,1,5,'#d8d0e0')}));
const baile=n=>memo('bai'+n,()=>draw(40,28,()=>{const d=n?1:0;gente(13+d,27,{top:'#6a9a7a',pelo:'#f0e8f0',sk:SKINS[0],vq:'#b08050',bot:'#5a4a78',bi:'#f0e8f0',br:[[8,4-d],[9,11]]});gente(27-d,27,{top:'#c07ab8',fal:'#c07ab8',pelo:'#f0e8f0',sk:SKINS[1],d:-1,br:[[-6,12],[-6,5-d]]});EB(25-d,3,4,4,'#f0e8f0');P(29-d,6,RJ)}));
const poste=(x,h)=>{R(x-1,-h,3,h,'#8a7098');R(x-1,-h,1,h,'#b8a0c0');R(x-3,-3,7,3,'#8a7098');R(x-2,-h-2,5,2,'#d8b068')};
const cerco=(x0,x1)=>{for(let x=x0;x<x1;x+=12){R(x,-16,3,16,CD);R(x+2,-16,1,16,LI);R(x,-17,3,1,LC)}for(const y of [-14,-8])for(let x=x0;x<x1;x+=2){R(x,y,2,2,CD);R(x,y+2,2,1,LI)}};
const zapa=(x,y,s=5)=>{EB(x-s,y-s*1.4,s*2,s*1.4,'#e08a40');EB(x-s*.5,y-s*1.4,s,s*1.4,'#f0a458');R(x-1,y-s*1.4-2,2,3,'#6a8a58')};
const halo=(x,y,r)=>{for(const [k,a] of [[1,'12'],[.6,'18']])EB(x-r*k,y-r*k*.7,r*2*k,r*1.4*k,'#ffd890'+a)};
const LF=[];
const F0={w:420,soloDeco:1,osc:.36,halo:[[172,-20,80,'#ffd890'],[363,-34,60,'#ffd890'],[4,-55,18,'#ffe8b0']],fondo(w){
  // seto, cerco y puestitos bajos del fondo: el cielo queda libre
  for(let x=0;x<w;x++){const h=12+3*sin(x*.13)+2.5*hs(fl(x/4),2);R(x,-h,1,h,'#5a7a68');if(x%5<3)P(x,-h,'#8aa078');if(hs(x,3)>.5)R(x,-h+3+hs(x,4)*6,2,1,'#7a9470')}
  cerco(2,418);
  // andén de la rueda: tarima con escalones, baranda y entrada
  R(108,-12,128,12,'#b08878');R(108,-12,128,2,LC);R(108,-10,128,1,LI);for(let x=108;x<236;x+=8){R(x,-9,8,9,x%16<8?'#d8686c':'#f4dcc0');R(x,-1,8,1,'#8a5a68');}for(const [a,h] of [[98,4],[103,8],[236,8],[241,4]]){R(a,-h,5,h,CD);R(a,-h,5,1,LC)}
  for(const [a,b] of [[108,146],[198,236]]){for(let x=a;x<=b;x+=6)R(x,-25,1,13,'#d8b068');R(a,-26,b-a+1,2,'#f0d088')}
  gente(120,-12,{top:AM,sk:SKINS[3],br:[[-6,14],[7,8]]});gente(133,-12,{top:TQ,largo:1,pelo:'#e0a050',sk:SKINS[4],fal:'#5a78a8',br:[]});R(139,-24,1,8,CB);EB(135,-32,9,9,'#f8a8c8');
  cart('ALL ABOARD!',172,-11,AZ);
  // el maquinista y su palanca
  R(214,-26,12,14,RJ);R(214,-26,12,2,'#f0887c');for(const [i,c] of [LU,'#8ce8a0',TQ].entries())R(216+i*3,-22,2,2,c);
  // tarima de la banda
  R(314,-11,98,11,'#a87058');R(314,-11,98,2,LC);for(let x=314;x<412;x+=10)R(x,-8,9,8,x%20<10?'#8a5a58':'#986458');R(332,-9,62,9,AZ);txt('TWO-STEP',363,-7,CB,1,.5);
  fardo(300,0,14,10);zapa(309,-10,4);poste(316,72);poste(411,72);
  R(396,-20,14,9,'#5a4a68');EB(398,-19,8,7,'#8a7a98');EB(400,-17,4,3,'#4a3a58');
  halo(172,-10,100);halo(363,-30,66);halo(28,-20,40);
  // lamparitas de la tarima y del andén
  LF.length=0;const fo=(x,y,i)=>{foco(x,y,i);LF.push([x,y+1,COL[i%4]])};guia(316,-72,411,-72,7,8,fo);guia(260,-46,316,-72,5,8,fo);poste(260,46);N(16,i=>R(110+i*8,-11,2,2,i%2?LU:'#ff9ac0'));N(12,i=>R(317+i*8,-10,2,1,LU));
  // cierres: ramo de girasoles al final, farol al principio
  R(4,-50,2,50,'#8a7098');halo(5,-54,18);EB(0,-60,11,11,'#fff0c0');R(2,-50,6,2,'#d8b068');
 },
 piso(w,h){ // tablas del paseo; abajo, el cuarto de máquinas: dos ratones hacen girar la rueda
  sotano(w,h,16,'#4a3a68','#241c40',9);for(let y=16;y<h;y+=9)for(let i=0;i<w/20+1;i++){const x=i*20-(y%2?10:0);R(x,y,18,7,mix('#54446e','#2a2148',clamp((y-16)/90,0,1)))}
  R(0,0,w,1,'#fff0c8');R(0,1,w,2,'#e8c8a0');R(0,3,w,1,'#7a5068');for(let i=0;i*12<w;i++){R(i*12,4,min(11,w-i*12),6,i%3?'#9a6a68':'#a87870');R(i*12,4,min(11,w-i*12),1,'#c89484');P(i*12+2,6,'#6a4458');P(i*12+8,6,'#6a4458')}R(0,10,w,3,'#5a3c58');R(0,13,w,3,'#3a2c50');
  // cables con lamparitas
  for(let i=0;i<w/30;i++){guia(i*30,16,i*30+30,16,2,10,(x,y,k)=>{R(x,y,2,2,['#ff8ab0','#ffe0a0','#8ce8b0'][k%3])})}
  const caja=(x,y,a,b)=>{R(x-2,y-2,a+4,b+4,'#8a6a88');R(x,y,a,b,'#5a3c58');R(x,y,a,2,'#3a2848');R(x,y+b-3,a,3,'#8a5a58')};
  const eng=(x,y,q,c)=>{N(8,i=>{const a=i*PI/4;R(x+cos(a)*q-1,y+sin(a)*q-1,3,3,c)});EB(x-q,y-q,q*2+1,q*2+1,c);EB(x-q*.55,y-q*.55,q*1.1+1,q*1.1+1,sh(c,.4));R(x-1,y-1,3,3,LU)};
  caja(116,18,112,25);EB(136,19,24,22,'#ffd89030');eng(188,31,7,'#c89048');eng(203,28,6,'#a8a0b8');eng(175,34,5,'#d86a58');R(119,21,20,11,CD);txt('220V',130,24,RJ,1,.5);rato(219,40,-1);
  caja(30,66,72,28);fardo(36,91,18,8);rato(62,91,1);rato(84,91,-1);R(70,84,8,1,CB);R(73,85,2,6,MA);EB(70,68,8,6,LU);caja(270,58,84,28);N(5,i=>{R(276+i*14,68,11,15,[RJ,AZ,HE,TQ,'#c07ab8'][i]);R(278+i*14,65,7,3,'#d8c8e0')});rato(346,83,-1);
 },
 vivo(w,t){DAL.luz('rueda',F0,t,LF);N(ND,n=>{rayos(n)});const p=fl(t*4),n=p%ND,a=p/ND*PA;D(patas(),RX-100,RY);D(rayos(n),RX-166,RY-166);
  N(24,i=>{const q=a+i*PA,x=RX+cos(q)*RR,y=RY+sin(q)*RR;D(gond(i%6),x-12,y)});
  // el ratón en su ruedita, bajo el andén
  {const ru=N2(k=>memo('rue'+k,()=>draw(24,24,()=>{EB(0,0,23,23,'#d8c8e0');EB(2,2,19,19,'#5a3c58');N(4,i=>{const b=i*PI/4+k*PI/8;L(11-cos(b)*10,11-sin(b)*10,11+cos(b)*10,11+sin(b)*10,'#8a7a98')});rato(11,20-k,1)})));D(ru[fl(t*6)%2],141,18)}
  D(N2(banda)[fl(t*3)%2],314,-50);D(N2(baile)[fl(t*1.5)%2],78+rd(sin(t*.8)*4),-27);
  D(N2(u=>memo('maq'+u,()=>draw(26,28,()=>{gente(9,27,{top:RJ,bot:NO,sk:SKINS[2],vq:HE,br:[[-6,14],[10,u?5:10]]});L(20,24,u?21:23,u?6:12,'#d8d0e0');R(u?20:22,u?4:10,3,3,RJ)})))[t%4<1?1:0],197,-39);
  N(3,i=>{const m=(t*.35+i/3)%1;D(memo('nota',()=>draw(3,6,()=>{R(2,0,1,5,'#ffe8b0');R(0,4,3,2,'#ffe8b0')})),336+i*18+sin(t*2+i*2)*4,-48-m*26)});
 },
 piezas:[{x:22,f:()=>S(56,34,()=>{ // boletería
  R(3,3,50,31,'#f4dca8');R(43,3,10,31,'#d0a898');N(7,i=>{R(3+i*7,3,8,5,i%2?CB:RJ);EB(3+i*7,5,7,6,i%2?CB:RJ)});R(0,0,56,3,CREAM);R(8,13,20,13,'#5a3c68');R(8,13,20,2,'#ffd070');EB(13,16,11,9,GA[0]);pg(GA[0],13,18,13,14,17,17);pg(GA[0],20,17,24,14,24,18);R(15,19,1,2,INK);R(20,19,1,2,INK);P(18,21,'#c85060');R(6,26,24,2,CREAM);R(6,29,24,5,TQ);R(34,13,13,21,AZ);R(36,15,9,8,'#ffe8a8');estr(40,19,4,'#ffc83a','#e8952a');R(44,26,2,2,AM)}),pl:[[1,55,33]]},
 {x:262,f:()=>S(46,[44,2],()=>{ // baúles de la banda, apilados
  const cs=(x,y,w,h,c)=>{R(x,y,w,h,c);R(x,y,w,1,lt(c,.4));R(x,y+h-2,w,2,dk(c,.3));for(const a of [x,x+w-3]){R(a,y,3,3,'#ffd87a');R(a,y+h-3,3,3,'#c89048')}};
  cs(0,25,46,19,RJ);R(20,31,7,3,'#ffd87a');estr(10,35,5,CB,'#f0c8b0');estr(36,35,5,CB,'#f0c8b0');R(0,22,46,3,CREAM);cs(17,3,28,19,AZ);R(27,10,8,3,'#ffd87a');R(16,0,30,3,CREAM);EB(3,13,10,9,'#e8a050');EB(5,15,5,5,'#5a3034')}),pl:[[1,45,22],[17,45,44]]}],
 obst:[
  {b:'wk',v:32,x:120,n:2,fps:9,hb:[15,12],f:i=>S(26,17,()=>{ // correcaminos, vecino de Texas
   pg('#5a4a80',15,8,26,2,25,6,17,11);R(20,6,5,1,'#e8dcf0');EB(8,6,12,8,'#8a6a5c');EB(9,9,8,5,CB);for(const [a,b] of [[11,7],[14,8],[16,7]])P(a,b,CB);pg('#8a6a5c',5,4,9,4,12,9,9,11);EB(4,1,7,6,'#a8846c');pg('#5a4a80',6,2,11,-1,10,3);R(0,4,5,1,'#4a3a58');R(5,3,2,2,INK);P(7,4,'#ff7a5a');L(11,13,i?7:14,16,AM);L(14,13,i?17:11,16,AM);R(i?6:9,16,3,1,AM)})},
  {b:'st',x:290,f:()=>S(18,15,()=>{ // tambor
   R(1,3,16,10,RJ);EB(1,10,16,5,RJ);R(12,4,5,9,'#a42e48');N(4,i=>{L(2+i*4,4,4+i*4,12,CREAM);L(6+i*4,4,4+i*4,12,CREAM)});EB(0,0,18,6,'#ffcf6a');EB(1,1,16,4,'#fff8e8');R(1,13,16,1,'#ffcf6a');L(4,2,11,-1,'#c87838');L(8,3,15,0,'#c87838')})},
  {b:'hg',x:234,y:[7,7],n:2,fps:7,hb:[14,14],f:i=>S(26,40,()=>{ // murciélago guanero con un farolito
   const c='#a87898';for(const d of LD)pg(i?c:'#8c6084',13+d*3,7,13+d*12,i?2:9,13+d*11,i?8:13,13+d*7,i?8:11,13+d*3,12);EB(9,4,8,9,'#7a5070');EB(9,1,8,7,'#94688c');pg('#94688c',9,4,9,-1,12,2);pg('#94688c',14,2,17,-1,17,4);P(11,4,'#ffffff');P(15,4,'#ffffff');P(13,6,'#ffb0c0');L(13,13,13,22,CREAM);
   R(9,22,9,2,'#d85a48');EB(6,23,15,15,'#ffb43c');EB(8,25,11,11,'#ffe48a');estr(13,30,5,'#fffbe8','#ffc850');R(9,37,9,2,'#d85a48')})}
 ]};
DAL.esc.rueda=F0;


/* ---------- cola: el cerco blanco, fardos, girasoles y lamparitas ---------- */
const perro=n=>memo('per'+n,()=>draw(24,22,()=>{const c='#b87c50';L(5,17,1,12-n*3,c,2);EB(4,9,12,12,c);R(11,13,3,8,c);R(15,13,2,8,sh(c));R(4,19,7,2,c);EB(10,3,10,9,c);R(18,7,4,4,lt(c,.4));P(21,7,INK);P(17,6,INK);EB(10,5,4,7,'#7a4a40');R(11,12,7,2,RJ);R(11,1,8,3,HE);R(8,3,14,1,HE)}));
DAL.esc.cola={w:240,soloDeco:1,osc:.4,fondo(w){
  for(let x=0;x<w;x++){const h=9+3*sin(x*PI/40)+2*hs(fl(x/4),2);R(x,-h,1,h,'#5a7a68');if(x%5<3)P(x,-h,'#8aa078')}
  for(const [x,h] of [[32,34],[41,42],[50,31],[150,40],[159,30],[167,37],[176,28]])girasol(x,0,h,x%3-1);cerco(0,w);
  fardo(74,0,30,14);fardo(100,0,28,14);fardo(88,-14,28,13);zapa(82,-14,5);michi(103,-27,{sit:1,dor:1,d:-1,c:GA[3],top:AZ,vq:'#c89050'});zapa(136,0,6);zapa(147,0,4);
  zapa(192,0,5);R(206,-10,30,3,MA);R(206,-10,30,1,'#d8a070');for(const x of [208,232])R(x,-7,2,7,'#7a4a48');R(206,-20,30,3,MA);for(const x of [208,232])R(x,-20,2,10,'#7a4a48');
  for(const x of [0,120]){poste(x+4,58);halo(x+64,-40,46)}
  guia(4,-58,124,-58,9,9,foco);guia(124,-58,244,-58,9,9,foco);guia(-116,-58,4,-58,9,9,(x,y,i)=>{if(x>=0)foco(x,y,i)});
 },piso(w,h){ // pasto y tierra; una familia de armadillos duerme abajo
  sotano(w,h,12,'#6a4a64','#30244c',5);for(let x=0;x<w;x++){const m=8+rd(2*sin(x*PI/20)+hs(x,6)*3);R(x,3,1,m,x%5?'#5a7a68':'#6a8c70');if(hs(x,7)>.7)R(x,4+hs(x,8)*4,2,1,'#8aa880')}R(0,0,w,1,'#fff0c0');R(0,1,w,2,'#c8d090');
  EB(70,12,84,31,'#4a3050');EB(73,14,78,27,'#2a1c40');EB(82,16,56,22,'#ffc87018');N(3,i=>{const x=88+i*20,k=i===1?1.25:.9,y=38;EB(x-8*k,y-11*k,16*k,11*k,'#a890a8');N(4,j=>R(x-5*k+j*3*k,y-10*k,1,9*k,'#7a6484'));EB(x-12*k,y-6*k,7*k,5*k,'#b8a0b0');R(x-9*k,y-4*k,2,1,INK)});txt('Z',116,21,'#c8b0d8');txt('Z',122,17,'#a890c0');
  for(const [x,y] of [[20,40],[190,34],[34,86],[210,92],[120,78]]){EB(x,y,18,9,'#5a4468');R(x+4,y+1,8,1,'#8a7098')}for(const x of [41,159])N(3,i=>L(x,10,x-8+i*8,26+i%2*8,'#8a6a70'))
 },vivo(w,t){DAL.luz('cola',DAL.esc.cola,t);D(N2(perro)[fl(t*4)%2],212,-31);N(7,i=>{if(sin(t*1.6+i*2.1)>-.2){const x=20+i*32+sin(t*.7+i)*9,y=-24-(i%3)*13+sin(t*.9+i*2)*5;R(x-1,y-1,3,3,'#e8ff9040');P(x,y,'#f4ffb0')}});N(6,i=>{const k=(i*5+fl(t*2))%26,u=(k%13+1)/14,x=4+120*u+(k>12?120:0);R(x,-57+36*u*(1-u),2,2,'#fffbe8')})}};

}
/* Dallas, la feria del estado: la explanada déco de 1936, el galpón de los animales y la laguna. */
{
const M={},memo=(k,f)=>M['dalb_'+k]||(M['dalb_'+k]=f());
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+3.3)*43758.5453;return q-fl(q)};
const N=(n,f)=>{for(let i=0;i<n;i++)f(i)},D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const pg=(c,...l)=>PG(l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),c),tl=(c,k,...l)=>TL(l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),c,k);
const CR='#fff4dc',KD='#f4e4c4',KS='#d8c4b4',LI='#b8a0b0',OR='#ffd08a',RO='#d84a48',AZ='#3a6aa8',AM='#f4c048',TQ='#4ab0a8',VE='#6a8a58',MA='#a8744c',MO='#6c4a4c',DO='#f0b840',GAT=['#e8954a','#5a5468','#f4e6d0','#a89cac','#c88a58'];
const sh=(c,k=.25)=>mix(c,'#7a5a8a',k);
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q}; // tiñe solo lo ya pintado
const aire=(x,y,w,h,c='#ffe0b0',a='22')=>encima(()=>{N(4,i=>R(x+i*4,y+i*4,w-i*8,h-i*4,c+a))});
// vecinos sin contorno: x centro, y pies. 21 px de alto
const gente=(x,y,o={})=>{const d=o.d||1,n=o.ch?6:0,al=(o.sit?16:21)-n,s=o.sk||SKINS[1],T=y-al,top=o.top||AZ,bot=o.bot||'#5a5a84',pe=o.pelo||'#5a3a38',F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,T+b,w,h,c),py=al-(o.sit?3:7-(n>>1)),hh=n?6:7;
if(o.sit){F(-2,al-4,8,3,bot);F(4,al-2,2,6,bot);F(4,al+4,4,1,'#5a3a40')}else{F(-2,py,2,al-py,bot);F(1,py,2,al-py,bot);F(-2,al-2,3,2,o.bo||'#6a4440');F(1,al-2,3,2,o.bo||'#6a4440')}
F(-3,hh,7,py-hh+(o.sit?0:1),top);F(-3,hh,1,py-hh+1,sh(top));if(o.falda)pg(o.falda,x-3,T+py-3,x+4,T+py-3,x+5,y-3,x-4,y-3);if(o.del)F(-1,hh+1,5,py-hh+2,o.del);
EB(x-3,T,8,hh+1,s);F(-3,0,7,2,pe);F(-3,1,2,o.largo?8:4,pe);P(x+d,T+4,INK);P(x+d*3,T+4,INK);
if(o.hat){R(x-6,T+1,13,1,o.hat);P(x-6,T,o.hat);P(x+6,T,o.hat);R(x-3,T-3,7,4,o.hat);R(x-3,T-3,2,1,lt(o.hat,.3));R(x-3,T,7,1,sh(o.hat,.5))}
(o.br||[[-4,al*.62],[5,al*.62]]).forEach((m,i)=>{L(x+(i?3:-3),T+hh+1,x+m[0],T+m[1],sh(top,i?.05:.25),2);R(x+m[0],T+m[1],2,2,s)})};
// michi parado o sentado, 20 y 17 px; el sombrero deja las orejas afuera
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GAT[0],cl=lt(c,.45),co=sh(c,.4),h=o.sit?16:19,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,lt(top,.4));else EB(x-1,T+10,5,6,cl);
pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);if(o.zz){R(e-4,T+5,2,1,INK);R(e+3,T+5,2,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co);
if(o.hat){R(x-4,T-4,9,5,o.hat);R(x-4,T-4,3,1,lt(o.hat,.4));R(x-4,T,9,1,sh(o.hat,.5));R(x-8,T+1,17,1,o.hat);R(x-9,T,2,1,o.hat);R(x+8,T,2,1,o.hat);pg(c,x-9,T+2,x-8,T-4,x-5,T+1);pg(c,x+5,T+1,x+8,T-4,x+9,T+2)}
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,c)=>{const s=sh(c,.35);EB(x-8,y-7,17,8,c);R(x,y-7,1,3,s);R(x+3,y-7,1,3,s);tl(s,2,x+7,y-2,x+3,y-1,x-3,y-1);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-5,y-4,2,1,INK);P(x-6,y-2,'#d06a6a')};
const estre=(x,y,r,c,c2)=>{const l=[];N(10,i=>{const a=-PI/2+i*PI/5,q=i%2?r*.42:r;l.push([x+cos(a)*q,y+sin(a)*q])});PG(l,c);if(c2)N(5,i=>{const a=-PI/2+i*PI*.4;L(x,y,x+cos(a)*(r-1),y+sin(a)*(r-1),c2)})};
const cart=(s,x,y,c,f=CR,k=1)=>{const w=tw(s,k)+8,a=rd(x-w/2);R(a-1,y-1,w+2,5*k+8,sh(c,.5));R(a,y,w,5*k+6,c);R(a+1,y+1,w-2,1,lt(c,.3));txt(s,x,y+3,f,k,.5)};
const roble=(x,y,r,k=0)=>{R(x-2,y-r*1.2,5,r*1.2,MO);R(x-2,y-r*1.2,2,r*1.2,'#8a6458');N(9,i=>{const a=hs(i,k+x)*6.28,m=r*.6*hs(i,k+4);EB(x+cos(a)*m-r*.6,y-r*1.7+sin(a)*m*.6-r*.45,r*1.2,r*.9,i<4?'#5c7c58':i<7?'#74945c':'#98ac64')});N(r*2,i=>{const a=hs(i,x+7)*6.28,m=r*hs(i,x+8);R(x+cos(a)*m,y-r*1.7+sin(a)*m*.65,2,1,i%3?'#4c6c54':'#c0c070')})};
// el decorado y su gente toman la luz del momento (DAL.luz, en a.js)
const viste=(id,e,LB)=>{const v=e.vivo;e.vivo=(w,t)=>{v(w,t);DAL.luz(id,e,t,LB)};DAL.esc[id]=e};
/* ---------- explanada: la fuente larga y el Hall of State, de piedra caliza, con la estatua dorada ---------- */
{
const e={w:420,perfil:[[26,30,56,5],[338,-30,56,5]]},P0=-30;
// pilón déco con acanaladuras, relieve arriba y mástil
const pilon=(x,w,top,bot)=>{R(x,top,w,bot-top,KD);R(x+w-rd(w*.3),top,rd(w*.3),bot-top,KS);for(let i=3;i<w-3;i+=4){R(x+i,top+24,2,bot-top-24,i>w*.6?sh(KS,.2):'#e0ccb4');R(x+i+2,top+24,1,bot-top-24,CR)}R(x-1,top,w+2,3,CR);R(x-1,top+3,w+2,1,sh(KS));R(x,top+20,w,1,CR);R(x,top+21,w,1,sh(KS));estre(x+w/2,top+12,7,'#c89c7c');estre(x+w/2-1,top+11,7,'#fff0cc','#dcc0a0');N(3,i=>R(x+3+i*2,top-3-i*3,w-6-i*4,3,i%2?KS:CR))};
// mujer déco sentada, de frente, con su túnica de pliegues
const dama=(x,y,o)=>{const a='#f0e0c8',b='#d8c0b4',c='#a890a4';R(x-15,y-16,30,16,KD);R(x+7,y-16,8,16,KS);R(x-16,y-18,32,2,CR);R(x-16,y-2,32,2,KS);R(x-11,y-12,20,6,'#d8b8a0');txt(o.t,x,y-12,'#8a5a5c',1,.5);
R(x-12,y-42,24,24,sh(KS,.2));R(x-12,y-42,24,1,CR);for(const s of [-1,1]){R(s<0?x-14:x+9,y-32,5,14,b);R(s<0?x-14:x+9,y-32,5,1,CR)}
R(x-6,y-45,12,14,a);R(x+2,y-45,4,14,b);for(const s of [-1,1]){L(x+s*7,y-43,x+s*10,y-33,s<0?a:b,2);R(s<0?x-12:x+7,y-34,5,2,s<0?a:b)}
R(x-8,y-32,16,5,a);R(x-8,y-32,16,1,CR);for(let i=0;i<8;i++)R(x-8+i*2,y-27,2,9,i%2?c:i<4?a:b);R(x-7,y-19,5,2,CR);R(x+2,y-19,5,2,a);
R(x-2,y-48,4,4,b);EB(x-4,y-56,9,10,a);R(x+2,y-54,2,7,b);R(x-4,y-56,9,3,c);R(x-5,y-54,2,6,c);R(x+3,y-54,2,6,c);P(x-2,y-51,'#7a5a70');P(x+1,y-51,'#7a5a70');R(x-1,y-49,2,1,'#b08088');o.f(x,y)};
// el pórtico de los costados: marco alto y mural en relieve adentro
const portico=(x,w,f)=>{const T=-134,p=-104;R(x,T,w,140,KD);R(x+w-5,T,5,140,KS);R(x-2,T-3,w+4,4,CR);R(x-2,T+1,w+4,1,sh(KS));for(let i=0;i<w;i+=6)R(x+i,T+4,3,5,i%12?KS:'#e4b088');
R(x+8,-118,w-16,130,sh(LI,.15));R(x+8,-118,w-16,2,sh(LI,.5));R(x+10,-114,w-20,120,'#e8b48c');g.save();g.beginPath();g.rect(x+10,-114,w-20,120);g.clip();f(x+10,w-20);g.restore();
for(const k of [x+8,x+w-11]){R(k,-118,4,130,CR);R(k+3,-118,1,130,LI)}};
const chorros=n=>memo('ch'+n,()=>draw(140,46,()=>{for(let i=1;i<6;i++){const h=20+(i%2?0:9)-abs(i-2)+[0,1,2,1][(n+i)%4],x=12+i*22;for(const s of [-1,1])for(let k=0;k<=14;k++){const u=k/14,X=x+s*u*9,Y=43-h*(1-(u*1.1-.15)**2*1.05);if(Y<44)R(X,Y,k%3===n%3?2:1,k>9?3:2,k%4===n?'#ffffff':'#d8f0ec')}R(x,43-h,1,h,(i+n)%2?'#f4ffff':'#c8e8e8');P(x+(n%2?3:-3),42-h,'#ffffff');EB(x-13,42,8,3,'#eefcf8');EB(x+6,42,8,3,'#eefcf8')}}));
const nene=n=>memo('ne'+n,()=>draw(26,34,()=>{gente(12,32-(n%2),{ch:1,sk:SKINS[3],top:AM,bot:'#5a7ab0',pelo:'#3a2a34',br:[[-6,4],[7,4]]});if(n%2)R(8,31,3,2,'#6a4440');L(19,20,21,10,CR);EB(17,1,9,10,RO);R(19,3,2,2,'#ffb0a0')}));
const band=n=>memo('ba'+n,()=>draw(26,16,()=>{for(let i=0;i<24;i++){const y=2+rd(1.4*sin(i*.45-n*1.57)*min(1,i/6));R(i,y,1,11,i<8?AZ:i>8?'#ffffff':CR);if(i>=8){R(i,y,1,5,'#fffaf0');R(i,y+5,1,6,RO)}}estre(4,7,3,'#ffffff')}));
const foto=n=>memo('fo'+n,()=>draw(30,28,()=>{gente(10,26,{top:RO,bot:'#5a5a84',hat:'#e8d0a0',br:[[7,9],[8,8]]});R(18,16,5,4,'#4a4058');P(22,17,'#b8e8f0');if(n){R(25,13,1,7,'#fffbe8');R(22,16,7,1,'#fffbe8')}}));
e.fondo=w=>{
// cielo libre a los lados; robles que asoman detrás de las alas
for(const [x,r] of [[104,15],[128,18],[298,18],[322,15]])roble(x,-104,r,x);
// alas curvas: columnas finas, más juntas hacia el centro
for(let x=94;x<=326;x++){const u=abs(x-210)/116,T=rd(-128+10*(1-u)**1.3-2*u),s=x>210;R(x,T,1,80,s?KS:KD);R(x,T-3,1,3,CR);P(x,T+1,sh(KS));R(x,T+3,1,6,s?'#d0b8ac':'#e8d4b8');P(x,T+10,sh(KS))}
for(const s of [-1,1])N(12,i=>{const u=.27+i*.063,x=rd(210+s*116*u),T=rd(-128+10*(1-u)**1.3-2*u)+11,n=3+fl(i/4);R(x-(s<0?n:0),T,n,-50-T,i%2?'#8c7494':'#80688c');R(x-(s<0?n:0),T,n,3,'#645078');if(i%3===1)R(x-(s<0?n:0)+1,T+8,1,-62-T-8,'#f0c088');const c=s<0?x:x-2;R(c,T,1,-50-T,CR)});
N(9,i=>{for(const s of [-1,1])estre(210+s*(40+i*9),-119-i*.55,2,s<0?'#c89c84':'#b88c84')});
// el cuerpo central y su nicho de mosaico azul
R(172,-150,76,100,KD);R(234,-150,14,100,KS);R(170,-153,80,4,CR);R(170,-149,80,1,sh(KS));R(180,-157,60,4,KD);R(180,-158,60,1,CR);R(188,-161,44,3,KS);R(188,-162,44,1,CR);
for(const x of [175,181,235,241]){R(x,-138,4,88,x>210?'#c8b0b0':'#fff0d4');R(x+4,-138,1,88,sh(KS,.4))}
txt('HALL OF STATE',211,-146,'#8a6468',1,.5);
R(188,-136,44,86,sh(KS,.35));R(190,-134,40,84,'#3f6696');for(let y=0;y<21;y++)for(let x=0;x<10;x++){const k=hs(x,y);R(190+x*4,-134+y*4,3,3,k>.86?'#d8b060':k>.5?'#4a78a8':k<.2?'#345684':'#426c9c')}
N(7,i=>{const a=-PI+i*PI/6;L(210,-92,210+cos(a)*19,-92+sin(a)*40,'#e0b868')});
// puerta de bronce
R(196,-78,28,28,KD);R(194,-80,32,3,CR);R(194,-77,32,1,sh(KS));R(199,-74,22,24,'#7a5260');N(3,i=>{R(200+i*7,-73,6,23,'#a87850');R(201+i*7,-71,4,8,i===1?OR:'#8a5c50');R(201+i*7,-61,4,9,'#8a5c50');estre(203+i*7,-56,2,DO)});
// la estatua dorada
{const x=210,y=-80,a='#f8cc58',b='#d09038',c='#fff0a8';R(x-9,y-3,18,3,KD);R(x-9,y-3,18,1,CR);for(const [m,q] of [[-5,a],[2,b]]){L(x+m*.4,y-17,x+m,y-4,q,3);R(x+m-1,y-4,5,1,q)}R(x-4,y-21,9,7,b);N(4,i=>R(x-4+i*2,y-21,1,7,a));R(x-4,y-32,8,12,a);R(x+2,y-32,2,12,b);R(x-3,y-31,2,6,c);R(x-1,y-35,3,3,b);EB(x-3,y-42,7,8,a);R(x-3,y-42,7,2,b);P(x+2,y-39,'#7a4a40');L(x+3,y-31,x+12,y-41,a,2);L(x-4,y-31,x-10,y-29,b,2);L(x-10,y-29,x-6,y-24,b,2);tl(b,1,x+12,y-42,x+13,y-50);for(let i=0;i<4;i++){R(x+10+(i%2)*4,y-44-i*2,3,2,c)}}
for(const x of [184,232]){R(x,-60,5,10,'#a88090');R(x-1,-62,7,3,OR);R(x,-65,5,3,'#fff0c0')}
// escalinata y gente que sube
N(4,i=>{R(162+i*4,-50+0-(3-i)*0-i*2,96-i*8,2,i%2?KS:CR);R(162+i*4,-49-i*2,96-i*8,1,sh(KS,.3))});
R(90,-52,240,5,'#ecd8bc');R(90,-52,240,1,CR);
aire(90,-166,240,118,'#ffd8a8','14');
gente(180,-52,{top:'#d88a78',falda:'#c86a78',largo:1,d:1});gente(191,-52,{ch:1,top:TQ,d:-1});gente(246,-52,{top:'#8a9ac0',hat:'#f0dcb0',d:-1});gente(270,-49,{top:'#e8b060',d:-1,sk:SKINS[3],pelo:'#3a2a34'});gente(148,-49,{top:'#88a878',hat:'#d8b078'});
// pórticos con murales: el tren y el algodón, la estrella y los girasoles
portico(30,60,(x,n)=>{const c='#c87c68',l='#f8d8a8',m='#a8687a';N(7,i=>pg(i%2?'#f0c494':'#e0a480',x+n/2,-62,x-20+i*13,-116,x-13+i*13,-116));R(x,-62,n,70,'#d89c80');for(let i=0;i<4;i++)L(x+n/2-3+i*2,-62,x-14+i*22,-20,l);for(let i=0;i<5;i++)R(x+n/2-6-i*3,-58+i*i*2,12+i*6,1,m);
const k='#84586c';R(x+4,-90,32,17,m);R(x+4,-90,32,2,l);EB(x+7,-100,26,26,k);EB(x+8,-99,24,24,'#a86470');EB(x+11,-96,18,18,k);EB(x+12,-95,16,16,'#c88070');estre(x+20,-87,6,l);R(x+15,-110,10,11,k);R(x+13,-112,14,3,l);EB(x+17,-105,7,6,'#fff0b8');R(x+2,-76,36,3,l);R(x+2,-73,36,3,k);pg(k,x+6,-70,x+34,-70,x+38,-59,x+2,-59);N(5,i=>L(x+10+i*5,-70,x+4+i*8,-60,l));for(const [a,b] of [[4,-110],[-2,-104],[24,-112]])EB(x+a,b,14,9,'#fbe8cc');
N(4,i=>{const X=x+4+i*11,Y=-44+(i%2)*4;R(X,Y,1,40,'#8a7060');for(const [a,b] of [[-3,-3],[1,-5],[1,2],[-4,5]]){EB(X+a,Y+b,5,5,'#fff4e0');P(X+a+2,Y+b+4,m)}})});
portico(330,60,(x,n)=>{const m='#5a7898',l='#f8d8a8';R(x,-114,n,60,'#88a4b4');N(9,i=>pg(i%2?'#a0b8bc':'#7898ac',x+n/2,-86,x+n/2+cos(i*.698)*50,-86+sin(i*.698)*50,x+n/2+cos(i*.698+.35)*50,-86+sin(i*.698+.35)*50));estre(x+n/2,-85,18,m);estre(x+n/2-1,-87,18,l,'#d8a880');R(x,-58,n,60,'#d89c80');N(5,i=>EB(x-6+i*11,-62-(i%2)*4,14,14,'#c08474'));N(4,i=>{const X=x+4+i*11,Y=-46+(i%2)*5;R(X,Y,1,40,'#7a8060');EB(X-5,Y-5,11,11,'#f4c868');EB(X-2,Y-2,5,5,'#8a5a50');R(X-4,Y+10,4,2,'#8a9468');R(X+1,Y+13,4,2,'#8a9468')})});
aire(28,-138,66,150,'#ffd8a8','12');aire(328,-138,66,150,'#e8b8c0','14');
// la fuente larga: borde de piedra, agua y las dos damas en las puntas
R(94,-46,232,10,'#7cbcb8');R(94,-46,232,2,'#d8ecd8');N(30,i=>R(96+hs(i,2)*220,-44+hs(i,3)*7,5+hs(i,4)*9,1,i%3?'#b8e0d4':'#ffe0ac'));N(4,i=>R(200+i*4-6,-44+i*2,22-i*3,1,DO));
R(92,-37,236,3,CR);R(92,-34,236,6,KD);for(let x=94;x<326;x+=12){R(x,-33,8,3,'#dcc4b0');R(x+1,-32,6,1,'#a890a0')}R(92,-34,236,1,KS);
dama(100,P0,{t:'1936',f:(x,y)=>{EB(x-13,y-39,6,6,'#fff8ea');EB(x-10,y-42,6,6,'#fff8ea');EB(x-8,y-38,5,5,'#e8d8cc')}});dama(320,P0,{t:'TEXAS',f:(x,y)=>{estre(x+9,y-37,6,'#e8c070','#fff0c0')}});
// vecinos de la fuente
michi(197,-37,{sit:1,c:GAT[4],top:'#5a98a8',br:[[7,13],[9,13]]});L(206,-40,217,-53,MA);L(217,-53,218,-42,'#fff4dc');
// un michi restaura la estrella del mural, colgado de la cornisa
for(const x of [344,376])L(x,-133,x,-62,'#7a6470');R(340,-62,41,3,'#a8745c');R(340,-62,41,1,'#e8c098');michi(350,-62,{c:GAT[0],top:'#5a98a8',hat:'#f0e4d0',br:[[5,12],[13,4]]});L(362,-79,366,-83,MO);R(371,-67,6,5,AM);R(371,-68,6,1,CR);
for(const [x,d] of [[193,1],[204,1],[226,-1]]){const y=-163,c='#4c4070';EB(x-3,y-5,7,4,c);EB(x+d*3-2,y-8,4,4,c);P(x+d*5,y-6,'#d8a050');P(x+d*3,y-7,AM);L(x-d*3,y-4,x-d*8,y-6,c,2);R(x-1,y-1,1,2,c);R(x+1,y-1,1,2,c)}
// pilones de las puntas
pilon(0,26,-116,0);pilon(394,26,-116,0);R(12,-146,1,24,'#8a7080');R(395,-146,1,24,'#8a7080');
roble(38,8,0);
for(const [x,y] of [[33,-2],[386,-2]]){EB(x-7,y-14,15,12,'#6a8a5c');EB(x-5,y-14,8,6,'#8aa468');N(6,i=>R(x-6+hs(i,x)*11,y-13+hs(i,x+1)*8,2,2,i%2?'#7a88d8':'#f4e8f4'))}
aire(-24,-190,w+48,200,'#ffd8a0','08')
};
e.piso=(w,h)=>{ // escalones de caliza, y abajo la creta blanca de Dallas, con sus fósiles
R(0,3,w,h,'#e4d4bc');for(let y=26;y<h;y++)for(let x=0;x<w;x++){const v=y+4*sin(x*.03)+2*sin(x*.11),k=fl(v/9),c=['#dccab8','#e8dac4','#cdb8ac','#e0d0ba'][k%4];R(x,y,1,1,v%9<1?'#b8a09c':c)}
N(70,i=>R(hs(i,31)*w,30+hs(i,32)*(h-34),3+hs(i,33)*7,1,i%2?'#f4ead6':'#b8a4a0'));
R(0,3,w,5,'#d0b8ac');for(let x=0;x<w;x+=14){R(x,3,13,4,x%28?'#ecdcc4':'#e4d0b8');}R(0,8,w,2,'#a89098');R(0,10,w,13,'#dcc8b4');for(let x=6;x<w;x+=24){R(x,11,20,10,'#e8d8c0');R(x,11,20,1,CR);R(x+3,14,14,4,'#d0b4a8');estre(x+10,16,2,'#f8e8cc')}R(0,22,w,3,'#c0a8a4');R(0,22,w,1,CR);
let p=0;for(let x=0;x<w;x++){const q=perfilE(e,x+.5);if(rd(q)!==rd(p)){R(x-1,2,2,16,'#c4aca8');R(x+(q>p?0:-2),1,1,14,CR)}p=q}
// mosasaurio: de verdad los hubo acá
{const y=60,x=150,c='#8c6c70',l='#b8948c';EB(x-22,y-14,132,30,'#d0bca8');for(let i=0;i<24;i++){const X=x+i*4,Y=y+rd(3*sin(i*.35));R(X,Y,3,3,c);R(X,Y,3,1,l);if(i>3&&i<14)L(X+1,Y+3,X-1,Y+9-abs(i-8)*.6,c);if(i>14)R(X+1,Y-2,1,2,c)}pg(c,x-18,y+3,x-14,y-3,x-2,y-5,x+2,y+1,x-2,y+4);EB(x-8,y-3,4,4,'#e4d4bc');N(5,i=>P(x-16+i*3,y+4,CR));L(x-16,y+6,x-2,y+5,c,2);for(const X of [x+16,x+54])pg(c,X,y+7,X+4,y+7,X+1,y+14,X-5,y+13)}
for(const [x,y,r] of [[104,48,8],[296,56,9],[318,92,10],[114,96,7],[230,104,9],[12,74,6]]){EB(x-r,y-r,r*2,r*2,'#a88890');EB(x-r+1,y-r+1,r*2-2,r*2-2,'#ccb0a0');for(let a=0;a<16;a++){const q=r*(1-a/20);R(x+cos(a*.8)*q*.75,y+sin(a*.8)*q*.75,2,1,'#94747c')}EB(x-2,y-2,4,4,'#94747c')}
N(9,i=>pg('#fff8ea',hs(i,51)*w,40+hs(i,52)*(h-50),4+hs(i,51)*w,40+hs(i,52)*(h-50),2+hs(i,51)*w,46+hs(i,52)*(h-50)));
R(0,0,w,1,'#fffaea');R(0,1,w,1,CR);R(0,2,w,1,'#cdb4ac')
};
e.vivo=(w,t)=>{D(chorros(fl(t*7)%4),178,-85);const f=fl(t*5)%4;D(band(f),13,-148);D(band((f+2)%4),396,-148);const u=(t*13)%76,v=u<38?u:76-u;D(u<38?nene(fl(t*7)%2):flipX(nene(fl(t*7)%2)),212+v,-62);D(foto(t%2.6<.3?1:0),268,-58);N(5,i=>{const s=sin(t*2+i*2.1);if(s>0)R(120+i*44,-43+i%3*2,rd(s*9),1,'#fffbe8')})};
e.piezas=[{x:114,f:()=>S(66,[52,2],()=>{ // cantero escalonado de cerámica turquesa
R(1,28,64,24,'#2f9c98');R(1,28,2,24,'#7ce0d0');R(61,28,4,24,'#207078');N(6,i=>{const x=5+i*10;R(x,33,8,14,'#f4e4c4');pg('#e8604c',x,47,x+4,34,x+8,47);R(x+3,40,2,7,'#ffd060')});R(0,49,66,3,'#207078');R(0,26,66,3,CREAM);R(0,29,66,1,'#1c5c68');
R(24,3,38,23,'#f0b840');R(24,3,2,23,'#ffe48c');R(58,3,4,23,'#c07c30');estre(42,15,9,'#a85030');estre(42,14,9,CREAM,'#e8c890');for(const x of [29,53])R(x,6,2,18,'#c07c30');R(22,0,42,3,CREAM);R(22,3,42,1,'#a86428')}),pl:[[0,66,26],[22,64,52]]}];
const G1=['#2c2a4c','#4a4a8c','#6a88c8'];
e.obst=[
{b:'fl',x:214,y:[8,9],v:52,n:2,fps:8,hb:[16,8],f:i=>S(22,14,()=>{ // zanate: el pájaro negro tornasolado de Dallas
pg(G1[0],14,8,21,4,21,9,15,11);EB(4,6,13,7,G1[1]);EB(6,6,8,3,G1[2]);EB(1,4,7,7,'#5a3a94');R(3,6,2,2,'#ffe04c');P(3,7,INK);pg('#ffb03c',0,7,3,6,3,9);i?pg(G1[0],8,8,15,8,14,0,10,2):pg(G1[0],8,9,15,9,14,14,10,13)})},
{b:'st',x:252,hb:[12,14],f:()=>S(14,16,()=>{ // maceta de bluebonnets
EB(1,2,12,8,'#3c9a50');N(4,i=>{const x=1+i*3+(i>1?1:0);R(x,1+(i%2)*2,2,7,'#3c5ce0');R(x,(i%2)*2,2,2,'#ffffff');P(x,4+(i%2)*2,'#9cb4ff')});pg('#e8543c',1,9,13,9,11,16,3,16);R(0,8,14,3,'#ff8a5c');R(3,12,8,1,'#ffd880')})},
{b:'wk',x:308,v:24,n:2,fps:6,hb:[16,10],f:i=>S(26,13,()=>{ // armadillo
tl('#a08c84',2,20,9,23,11,26,11);R(7+i,10,3,3,'#6c5460');R(15-i,10,3,3,'#6c5460');EB(6,1,16,12,'#8c7c80');EB(8,1,12,5,'#c4b4a8');N(5,k=>R(9+k*2+(k>2?1:0),2+abs(k-2),1,9-abs(k-2),'#4c3c4c'));R(7,11,14,1,'#6c5460');pg('#d8b8a0',8,4,8,11,3,11,0,10,0,9,4,6);pg('#e8a898',6,6,7,0,9,5);P(4,8,INK);P(0,9,'#4c3c4c')})}
];
e.lu=[[190,-134,40,84],[199,-74,22,24],[40,-114,40,84],[340,-114,40,84]];e.halo=[[210,-96,56,'#ffd890'],[210,-60,36,'#ffd890'],[60,-80,48,'#ffc070'],[360,-80,48,'#ffc070'],[104,-60,34,'#ffc880'],[318,-60,34,'#ffc880']];
viste('explanada',e,[[185,-64,OR],[233,-64,OR]]);
}
/* ---------- establo: el galpón de los animales. Longhorn cepillado, ovejas de peluquería y carrera de chanchitos con la puerta abierta a la tarde ---------- */
{
const e={w:400,osc:.34},techo=x=>-113-33*(1-abs(x-200)/200),W0='#c8a080',W1='#b88c74',W2='#7c5458',W3='#e4c49c';
const cinta=(x,y,c=AZ,k=1)=>{pg(sh(c,.3),x-2,y+2,x+1,y+2,x-1,y+10,x-4,y+10);pg(c,x,y+2,x+3,y+2,x+5,y+10,x+2,y+10);EB(x-4,y-4,9,9,c);N(8,i=>P(x+rd(4*cos(i*.785)),y+rd(4*sin(i*.785)),lt(c,.45)));EB(x-2,y-2,5,5,CR);if(k)R(x,y-1,1,3,sh(c))};
const oveja=(x,y,d=1,m=CR)=>{for(const a of [-6,-3,4,7])R(x+a,y-6,2,6,'#6a5464');EB(x-10,y-17,21,14,m);N(12,i=>EB(x-10+hs(i,5)*17,y-17+hs(i,6)*9,5,5,i%3?lt(m,.3):sh(m,.2)));const h=x+d*10;EB(h-4,y-20,9,10,'#7a6070');R(h-5-(d<0?-1:1),y-17,3,2,'#6a5064');R(h+(d>0?3:-4),y-17,3,2,'#6a5064');EB(h-5,y-26,11,9,m);EB(h-3,y-27,6,5,lt(m,.4));P(h-1,y-15,CR);P(h+2,y-15,CR);P(h,y-12,'#e8a0a0');P(h+1,y-12,'#e8a0a0')};
// ternerito echado, con el dueño dormido encima
const siesta=n=>memo('si'+n,()=>draw(50,28,()=>{const c='#b87858',l='#f4e4cc';EB(14,10-n,26,16+n,c);EB(20,11-n,10,8,l);EB(31,15,8,7,l);R(16,24,9,2,sh(c));R(30,24,10,2,sh(c));tl(sh(c),1,39,18,43,22,41,26);EB(7,8,11,11,c);R(10,8,3,8,l);EB(6,14,9,6,'#f0b8a4');R(3,10,5,3,sh(c));R(16,9,5,3,sh(c));R(8,13,2,1,INK);R(13,13,2,1,INK);P(8,17,'#8a5058');P(12,17,'#8a5058');R(7,19,9,2,RO);
EB(20,6-n,10,9,SKINS[1]);R(21,6-n,8,3,'#6a4038');R(27,7-n,3,6,'#6a4038');R(21,11-n,2,1,INK);P(20,12-n,'#e08878');EB(26,10-n,17,12,'#5a80b8');R(31,10-n,2,11,'#7aa0d0');R(36,10-n,2,11,'#7aa0d0');L(26,15-n,16,18,'#4a6ca0',3);R(14,17,3,3,SKINS[1]);pg('#5a5a84',38,14-n,49,20,48,26,38,23);R(46,24,4,3,'#8a5040')}));
const fardo=(x,y,w,h,c='#e0b870')=>{R(x,y-h,w,h,c);R(x,y-h,w,1,'#f8dc98');R(x,y-2,w,2,sh(c,.3));N(w*h/9,i=>R(x+1+hs(i,x)*(w-4),y-h+1+hs(i,y+x)*(h-3),3,1,i%2?'#c89858':'#f0cc88'));for(const k of [.25,.72])R(x+w*k,y-h,1,h,'#a86c50')};
const buey=n=>memo('bu'+n,()=>draw(110,60,()=>{const y=58,l='#f4e6d0',c='#b06c50',s='#c8a898',k='#8a5048',x=8;tl(s,1,x+4,y-24,x,y-18,x+1+n,y-9);R(x+n,y-10,3,5,c);
for(const a of [9,38])R(x+a,y-12,4,11,s);for(const a of [4,43]){R(x+a,y-13,5,13,l);R(x+a,y-2,5,2,'#6a4c54')}for(const a of [9,38])R(x+a,y-2,4,2,'#6a4c54');EB(x+2,y-28,48,18,l);R(x+3,y-27,44,3,lt(l,.4));for(const [a,b,w,h] of [[4,-26,13,11],[20,-27,12,6],[33,-24,13,10],[22,-17,9,5]])EB(x+a,y+b,w,h,c);N(16,i=>R(x+4+hs(i,1)*42,y-26+hs(i,2)*13,2,1,i%2?c:'#d8b098'));R(x+16,y-12,17,1,s);
pg(l,x+42,y-27,x+54,y-34,x+58,y-18,x+48,y-12);const h=x+56,t=y-38;EB(h-6,t,13,12,c);pg(c,h-5,t+8,h+5,t+8,h+3,t+19,h-3,t+19);R(h-1,t+1,3,15,l);EB(h-4,t+14,9,6,'#e8b0a0');P(h-2,t+17,k);P(h+2,t+17,k);R(h-4,t+7,2,2,INK);R(h+4,t+7,2,2,INK);pg(k,h-6,t+4,h-14,t+7,h-7,t+9);pg(k,h+7,t+4,h+15,t+7,h+8,t+9);
for(const q of [-1,1]){tl('#d8b890',3,h+q*5,t+2,h+q*13,t+1,h+q*20,t-3,h+q*23,t-9);tl('#fff4dc',1,h+q*6,t+1,h+q*13,t,h+q*20,t-4,h+q*23,t-10);tl('#7a5a60',2,h+q*22,t-8,h+q*23,t-11)}
fardo(95,y,15,9,'#d0a060');fardo(96,y-9,13,9,'#d8ac68');gente(102,y-18,{d:-1,sk:SKINS[0],top:'#d86058',bot:'#4c6c9c',pelo:'#b8683c',largo:1,hat:'#e8d0a0',br:[[4,14],[-12-n*4,-2+n]]});R(84-n*4,y-42+n,6,2,'#a8744c');R(84-n*4,y-40+n,6,1,CR)}));
const chan=(n,k)=>memo('cq'+n+k,()=>draw(20,13,()=>{const c=['#f0a8a0','#8c6470','#e8c0a8'][k],s=sh(c);tl(s,1,17,5,19,3,18,2);N(4,i=>R([4,6,12,14][i]+(n?(i%2?1:-1):0),9,2,3,s));EB(3,2,15,9,c);EB(0,2,8,8,lt(c,.12));pg(s,3,3,4,0,6,3);R(0,5,2,3,lt(c,.4));P(3,5,INK);R(8,3,6,6,[RO,AM,'#4a88c0'][k]);txt(''+(k+1),10,4,CR)}));
const vent=n=>memo('ve'+n,()=>draw(27,27,()=>{EB(0,0,27,27,'#7c6470');EB(1,1,25,25,'#b8a0a4');EB(3,3,21,21,'#5c4458');N(4,i=>{const a=i*PI/2+n*PI/6;pg('#d8c4b8',13,13,13+9*cos(a-.35),13+9*sin(a-.35),13+10*cos(a+.3),13+10*sin(a+.3))});EB(10,10,7,7,'#c89c5c');for(const r of [6,20]){R(2,r,23,1,'#a8909880');R(r,2,1,23,'#a8909880')}}));
const juez=n=>memo('ju'+n,()=>draw(30,36,()=>{michi(12,35,{c:GAT[2],hat:'#c88a5c',top:'#6a94b8',br:[[-6,14],[9,n?3:7]]});const y=n?5:10;L(21,y+12,21,y,MO);N(12,i=>R(22+(i%4)*2,y+fl(i/4)*2,2,2,(i+fl(i/4))%2?INK:CR))}));
const peine=n=>memo('pe'+n,()=>draw(28,24,()=>{michi(11,22,{c:GAT[3],top:'#d880a0',br:[[-6,14],[11,3+n*2]]});R(20,3+n*2,7,2,TQ);N(3,i=>R(21+i*2,5+n*2,1,2,TQ))}));
e.fondo=w=>{
// tablas de la pared, hasta el techo a dos aguas; en el medio la puerta queda abierta al cielo
for(let x=0;x<w;x++){const T=rd(techo(x))+4,k=fl(x/9),q=hs(k,2),c=q>.7?W0:q<.3?W1:'#c0967a',pu=x>=196&&x<290;if(x%9===0)R(x,T,1,pu?-84-T:-T,sh(W1,.45));else{R(x,T,1,pu?-84-T:-T,x%9===1?lt(c,.2):c)}}
N(90,i=>{const x=hs(i,3)*394;if(x>188&&x<292)return;R(x,-108+hs(i,4)*104,1,4+hs(i,5)*10,'#a87c6c')});
for(const y of [-86,-42]){for(const [a,b] of [[0,190],[296,400]]){R(a,y,b-a,5,W2);R(a,y,b-a,1,'#b08070')}}
aire(0,-112,190,112,'#f0c0a0','16');aire(296,-112,104,112,'#d8a8b0','18');
// la puerta corrediza, abierta: marco blanco y las dos hojas a los lados
for(const x of [172,290]){R(x,-84,24,84,'#c06c60');R(x,-84,24,2,'#e8a088');for(const k of [x,x+21])R(k,-84,3,84,CR);R(x,-46,24,3,CR);L(x+3,-82,x+20,-47,CR,2);L(x+20,-42,x+3,-3,CR,2)}
R(168,-90,150,4,'#8a6870');R(168,-90,150,1,'#c8a8a0');for(const x of [178,190,296,308])EB(x-2,-90,5,5,'#5c4a58');R(194,-88,98,3,CR);
// vigas del techo y chapa
for(let x=-2;x<w+2;x++){const y=rd(techo(x));R(x,y-3,1,3,x%5<2?'#d8d0c8':'#b0a4ac');R(x,y,1,1,'#8a7480');R(x,y+1,1,5,W2);R(x,y+1,1,1,'#a87868')}
R(0,-107,w,5,W2);R(0,-107,w,1,'#b08070');for(const x of [66,133,200,267,334]){R(x-2,rd(techo(x))+4,4,-107-rd(techo(x)),W2)}for(const [a,b] of [[70,130],[196,137],[204,263],[330,271]])L(a,-107,b,rd(techo(b))+6,W2,3);
R(192,-149,16,4,'#d86858');
// cartel de la carrera
for(const x of [214,272])R(x,-107,1,8,'#6a4c54');cart('PIG RACES',243,-100,'#c84c48',CR,2);N(11,i=>R(208+i*7,-102,2,2,i%2?'#ffe8a0':'#ffd060'));
// la pista chica: público a contraluz, aserrín y cerco
R(196,-34,94,34,'#d8a878');R(196,-34,94,8,'#e8bc88');N(50,i=>R(197+hs(i,12)*88,-30+hs(i,13)*26,3,1,i%2?'#f4d4a0':'#c08c68'));
[[204,0,'#d87868','#e8d0a0'],[215,3,TQ,0],[227,2,'#7888b8','#c89868'],[239,1,'#e0b058',0],[250,0,'#c06c88','#f0e0c0'],[262,5,'#88a868',0],[273,4,'#d88858','#a87858'],[284,2,'#8898c0',0]].forEach(([x,s,c,h],i)=>gente(x,-31,{sk:SKINS[s],top:c,hat:h,d:i%2?-1:1,pelo:i%3?'#5a3a38':'#c88850',ch:i%4===1,largo:i%2,br:i%3===0?[[-6,2],[6,2]]:0}));
R(196,-38,94,2,CR);R(196,-33,94,2,'#e0d0c4');for(let x=198;x<290;x+=11)R(x,-40,2,11,CR);R(190,-34,6,34,W2);R(290,-34,2,34,W2);
// corral del longhorn: cintas, nombre y un farol
R(8,-80,92,1,'#8a5c58');N(6,i=>cinta(17+i*15,-73,[AZ,'#4a80b8',RO,AZ,'#e8d0b0','#4a80b8'][i]));cart('BUTTERCUP',68,-104,'#8a5c50','#ffe0a8');
for(const y of [-34,-20]){R(8,y,92,3,'#a87c64');R(8,y,92,1,W3)}for(const x of [10,52,94]){R(x,-38,4,38,'#94685c');R(x,-38,1,38,W3)}
EB(6,-7,96,12,'#e0b870');N(50,i=>R(6+hs(i,21)*92,-6+hs(i,22)*6,4,1,i%2?'#f8dc98':'#b88c58'));
// altillo con fardos: ahí duerme el de siempre
R(298,-84,102,4,'#94685c');R(298,-84,102,1,W3);fardo(350,-84,24,13);fardo(375,-84,24,13,'#d8ac68');fardo(362,-97,24,9);dorm(334,-84,GAT[1]);N(5,i=>L(318+i*3,-84,316+i*4,-81+i%2*3,'#e8c880'));
EB(306,-99,9,12,'#e8d0b0');EB(306,-100,9,8,'#fff0dc');P(309,-97,INK);P(312,-97,INK);P(310,-95,'#d89858');R(307,-88,7,4,'#c89c78'); // la lechuza del galpón
// peluquería de ovejas
cart('BEST FLEECE',352,-78,'#3f7484');R(308,-47,30,2,W3);N(3,i=>{const x=314+i*9;R(x-1,-55,3,8,[TQ,'#e898b0',AM][i]);R(x,-57,1,2,CR)});
R(346,-13,48,13,'#e4d4c4');R(346,-13,48,2,CR);R(346,-2,48,2,'#b8a0a4');for(let x=350;x<392;x+=11)R(x,-9,8,5,'#d0b8b0');cinta(369,-7,RO,0);oveja(380,-13,-1,'#fbeedc');
EB(298,-6,46,9,'#e0b870');N(26,i=>R(298+hs(i,24)*42,-6+hs(i,25)*6,4,1,i%2?'#f8dc98':'#b88c58'));
// haces de luz de los ventiluces
for(const x of [14,146])for(let k=0;k<3;k++)pg('#fff0b81c',x+k*5,-100,x+16-k*3,-100,x+58-k*5,0,x+18+k*5,0);
for(const x of [14,146]){R(x-2,-101,20,11,W2);R(x,-100,16,8,'#ffe8b0');R(x+7,-100,2,8,W2)}
// postes de las puntas
for(const x of [0,391]){R(x,-112,9,112,'#94685c');R(x,-112,2,112,W3);R(x+7,-112,2,112,W2);N(6,i=>R(x+3,-100+i*17,3,5,'#84585a'));R(x-0,-6,9,6,'#b8a0a0')}
for(const x of [104,392]){const X=x-6;L(X+2,-72,X+2,-66,'#5c4450');EB(X-8,-74,21,21,'#ffe0901c');R(X-1,-66,7,2,'#5c4450');R(X,-64,5,7,'#ffe08c');R(X-1,-57,7,2,'#5c4450')}
};
e.piso=(w,h)=>{ // tierra apisonada con paja; abajo la arcilla negra de Texas y una madriguera
R(0,3,w,h,'#6c5054');for(let y=3;y<h;y++)for(let x=0;x<w;x++){const v=y+3*sin(x*.05+1)+2*sin(x*.13);if(v<16)P(x,y,hs(x,y)>.8?'#b88868':'#a87860');else if(v<18)P(x,y,'#8a6058');else if(v>62&&v<76)P(x,y,hs(x,y)>.85?'#a08078':'#8c6c6c');else if(hs(x,y)>.93)P(x,y,'#806068')}
N(70,i=>R(hs(i,61)*(w-5),4+hs(i,62)*9,4,1,i%2?'#e8c078':'#c89860'));N(26,i=>EB(hs(i,63)*(w-9),22+hs(i,64)*(h-30),5+hs(i,65)*5,4,i%2?'#84686c':'#5c4450'));
for(const [x,y] of [[60,31],[330,40]]){const u=x>99?16:0;EB(x-34,y-18-u,68,36+u,'#4c3644');EB(x-30,y-14-u,60,30+u,'#3c2a3c');R(x-24,y+9,48,4,'#c89c60');N(10,i=>R(x-24+i*5,y+8-i%2,4,1,'#f0cc88'))}
for(const [x,q,a] of [[44,1,1],[57,0,1],[69,1,.7]]){const y=39,h=rd(13*a),c='#d8a870';EB(x-4*a,y-h*.7,9*a,h*.7+1,c);EB(x-2*a,y-h*.5,5*a,h*.4,'#f4dcb4');EB(x-3*a,y-h,8*a,7*a,c);P(x+(q?2:-1),y-h+2,INK);P(x+(q?4:-3)*a,y-h+3,'#6a4048');R(x-(q?6:-5)*a,y-2,3,2,'#a87850')}txt('Z',77,22,CR);txt('Z',82,17,'#d8c0b8'); // perritos de la pradera
R(50,33,4,1,VE);
{const x=330,y=49;N(3,i=>{R(x-18+i*13,y-9,10,9,['#c8584c','#d89c48','#5c8c84'][i]);R(x-18+i*13,y-10,10,2,CR)});R(x-20,y-20,40,2,MA);N(5,i=>EB(x-18+i*8,y-26,6,6,i%2?'#e0705c':'#a8b85c'))}
tl('#c0a8a4',3,196,50,193,58,198,66,205,66,210,58,207,50);
R(0,0,w,1,'#fff0cc');R(0,1,w,1,'#f4d8a4');R(0,2,w,1,'#c09068')
};
e.vivo=(w,t)=>{const s=fl(t*3)%2;D(vent(fl(t*14)%3),112,-104);D(buey(s),4,-59);D(siesta(sin(t*1.8)>0?1:0),297,-27);D(peine(s),344,-36);
N(3,k=>{const u=(t*(24+k*3+4*sin(t*.7+k*2))+k*31)%130,x=300-u;if(x>196&&x<272)D(chan(fl(t*9+k)%2,k),x,-24+k*4)});R(196,-9,94,2,CR);R(196,-5,94,2,'#e8d8cc');for(let i=0;i<9;i++)R(198+i*11,-11,2,11,CR);D(juez(fl(t*4)%2),272,-37);
N(12,i=>{const u=(t*.05+hs(i,71))%1,x=(i%2?24:156)+u*34+hs(i,72)*16;P(x+2*sin(t+i),-96+u*88,'#fff4c8')})};
e.piezas=[{x:116,f:()=>S(58,[52,2],()=>{ // fardos con su manta
const f=(x,y,w,h)=>{R(x,y,w,h,'#f0b83c');N(w*h/8,i=>R(x+1+hs(i,x+2)*(w-5),y+1+hs(i,y+3)*(h-2),3,1,i%2?'#d08c28':'#ffdc74'));R(x,y+h-2,w,2,'#b87424');for(const k of [.24,.74])R(x+w*k,y,2,h,'#a03c34')};f(0,28,29,24);f(30,28,28,24);f(16,3,38,23);
R(0,26,58,3,CREAM);R(0,29,58,1,'#a86420');R(14,0,42,3,CREAM);R(14,3,42,1,'#a86420');pg('#d8443c',28,3,44,3,44,17,36,13,28,17);R(28,5,16,2,CREAM);R(28,9,16,1,'#ffd060')}),pl:[[0,58,26],[14,56,52]]}];
e.obst=[
{b:'wk',x:330,v:32,n:2,fps:8,hb:[16,11],f:i=>S(21,14,()=>{ // chanchito que se escapó de la carrera
const c='#ff94a4',s='#d85c7c';tl(s,1,17,5,20,3,18,1);N(4,k=>R([3,7,12,15][k]+(i?(k%2?1:-1):0),10,3,4,s));EB(3,2,16,10,c);EB(0,2,9,9,'#ffb0b8');pg(s,3,3,5,0,7,3);R(0,6,3,3,'#ffd0cc');P(0,7,s);P(4,5,INK);R(8,3,8,7,'#ffffff');R(8,3,8,1,'#3c70d0');txt('7',11,5,'#e02c3c')})},
{b:'hg',x:204,hb:[15,9],f:()=>S([17,0],[40,2],()=>{ // herradura de la suerte, colgada de la soga
R(8,-2,1,14,'#ffe0a0');P(8,2,'#a86830');P(8,7,'#a86830');L(8,12,3,22,'#ffe0a0');L(8,12,13,22,'#ffe0a0');R(6,9,5,4,'#ff5c4c');for(let y=0;y<20;y++)for(let x=0;x<17;x++){const u=(x-8)/8.4,v=(y-10)/9.6,r=u*u+v*v;if(r<1&&r>.34&&!(v<-.3&&abs(u)<.5))P(x,y+20,u<-.3?'#b8e0ff':v>.6?'#4c78bc':'#74a4e0')}for(const [x,y] of [[2,24],[14,24],[1,30],[15,30],[4,36],[12,36]])R(x,y,1,2,'#26386c')})},
{b:'st',x:250,hb:[13,13],f:()=>S(17,16,()=>{ // gallina en su nido
EB(3,4,12,10,'#fff4e4');EB(8,5,7,7,'#f0c8a0');pg('#fff4e4',12,6,17,1,16,9);EB(1,1,8,8,'#ffffff');R(3,-0,2,2,'#f03c3c');R(5,0,2,2,'#f03c3c');P(3,4,INK);pg('#ffb02c',0,4,2,4,2,6);R(2,7,2,2,'#f03c3c');R(0,11,17,5,'#e8942c');N(8,i=>R(i*2,11+i%3,3,1,i%2?'#ffd060':'#a85c20'))})}
];
e.lu=[[196,-84,94,84],[15,-100,16,8],[147,-100,16,8],[194,-100,98,16]];e.halo=[[107,-60,30,'#ffd890'],[395,-60,30,'#ffd890'],[243,-60,64,'#ffd8a0'],[60,-40,60,'#ffc890'],[350,-40,56,'#ffc890']];
viste('establo',e,Array.from({length:12},(_,i)=>[204+i*7,-103,'#ffe0a0']));
}
/* ---------- laguna: la pasarela sobre el agua, los senderos de cemento rojo que se enroscan (los de verdad), botes cisne y las colchas del concurso ---------- */
{
const e={w:400,osc:.33,tablas:[[70,26],[238,26],[318,26]]},TR='#dc6444',TL2='#ffa878',TS='#a04c5c';
// totoras: x y pie
const totora=(x,y,n,k=1)=>N(n,i=>{const X=x+i*4+hs(i,x)*3,h=(16+hs(i,x+1)*16)*k,c=i%2?'#7c9860':'#5c8068',d=(hs(i,x+2)-.5)*8;L(X,y,X+d,y-h,c);if(i%3===0){R(X+d-1,y-h-6,3,7,'#94604c');R(X+d-1,y-h-6,1,7,'#b88468');R(X+d,y-h-9,1,3,'#c0a868')}else L(X,y,X-d,y-h*.7,lt(c,.15))});
const nenufar=(x,y,f)=>{EB(x-7,y-2,15,5,'#6c9c70');R(x-5,y-2,9,1,'#a0c484');R(x+1,y,6,1,'#4c7c74');if(f){N(5,i=>EB(x-5+i*2,y-6+abs(i-2),3,5,i%2?'#fbe0e4':'#e8a0b8'));R(x-1,y-4,2,2,AM)}};
const garza=n=>memo('ga'+n,()=>draw(20,24,()=>{const c='#8498b8',l='#e8e4e4',s='#5c6c94';R(9,15,1,8,'#6a5a64');R(12,14,1,9,'#6a5a64');R(8,22,3,1,'#6a5a64');EB(6,9,12,7,c);pg(s,12,10,19,16,13,15);const X=n?3:5,Y=n?5:1;tl(l,2,8,12,6+(n?0:1),9,8-(n?2:0),6+n*2,X+3,Y+2);EB(X,Y,6,4,l);R(X+2,Y,5,1,s);L(X-5,Y+2+n*2,X,Y+2,'#e8a848');P(X+2,Y+1,INK)}));
const tortu=(x,y,d=1,k=1,g2)=>{const w=11*k;EB(x-w/2,y-6*k,w,8*k,'#6c7c50');EB(x-w/2+2,y-6*k,w-4,4*k,'#98a868');R(x-w/2,y-1,w,2,'#e0c078');EB(x+d*w*.55-2,y-5*k,5,4,'#8ca860');P(x+d*(w*.55+1),y-4*k,INK);if(g2){R(x+d*w*.55-2,y-4*k,5,2,INK)}R(x-w*.35,y,2,2,'#7c9458');R(x+w*.25,y,2,2,'#7c9458')};
// sendero rojo: cinta gruesa con luz arriba y reflejo abajo
const senda=(y0,...l)=>{const p=l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]);TL(p.map(([a,b])=>[a,y0+(y0-b)*.45]),'#a87c80a0',4);TL(p.map(([a,b])=>[a,b+2]),TS,5);TL(p,TR,5);TL(p.map(([a,b])=>[a,b-2]),TL2,1);p.forEach(([a,b],i)=>{if(i%2)R(a,b-1,1,4,TS)})};
const curva=(x0,x1,y,h,n=14)=>Array.from({length:n+1},(_,i)=>{const u=i/n;return [rd(x0+(x1-x0)*u),rd(y-h*sin(u*PI))]}).flat();
const colcha=(x,y,k)=>{const [a,b,c,d]=[['#4a78b0','#fff0d8','#d85c54','#f0c058'],['#c8606c','#fbe4c8','#5a9c94','#e8a058'],['#6c5c98','#f4e0d0','#e0a048','#c86888'],['#4c8c80','#fff0d0','#e8b848','#c85c48']][k];R(x,y,26,27,a);R(x+2,y+2,22,23,b);
if(k===0){for(let j=0;j<4;j++)for(let i=0;i<4;i++)if((i+j)%2)R(x+3+i*5,y+3+j*5+(j>1?1:0),5,5,'#e8d0b8');estre(x+13,y+14,10,c,d)}
if(k===1)for(let j=0;j<4;j++)for(let i=0;i<4;i++){const X=x+3+i*5,Y=y+3+j*5;(i+j)%2?pg(c,X,Y+5,X+5,Y+5,X+5,Y):pg(a,X,Y,X+5,Y,X,Y+5)}
if(k===2)for(let r=0;r<5;r++){const q=2+r*2;R(x+q+1,y+q+1,20-r*4,1,[c,d,a][r%3]);R(x+q+1,y+q+1,1,21-r*4,[d,a,c][r%3]);R(x+22-r*2,y+q+1,1,21-r*4,[a,c,d][r%3]);R(x+q+1,y+23-r*2,20-r*4,1,[c,a,d][r%3])}
if(k===3)for(const [i,j] of [[0,0],[1,0],[0,1],[1,1]]){const X=x+8+i*10,Y=y+8+j*11;N(8,q=>R(X-1+rd(3*cos(q*.785)),Y-1+rd(3*sin(q*.785)),2,2,c));R(X-1,Y-1,2,2,'#8a5048');R(X,Y+4,1,2,a)}
R(x,y+25,26,2,sh(a));R(x+17,y,1,27,'#5a407020');R(x+8,y,1,27,'#5a407020');for(const q of [2,22])R(x+q,y-2,2,4,'#fff4dc')};
const cisne=(id,n,a,b)=>memo('ci'+id+n,()=>draw(46,40,()=>{const l='#fffaf0',s='#d8c8d8';pg('#e8c8b850',6,36,40,36,34,40,12,40);EB(4,22,36,15,l);R(8,33,28,3,s);pg(s,34,26,44,16,42,30);pg(l,33,25,41,15,39,29);
a(20);b(31);EB(16,24,24,11,l);EB(19,26,19,8,s);EB(18,25,19,7,l);R(20,30,15,1,s);tl(l,4,9,29,5,24,8,18,11,13,9,8);EB(4,4,10,8,l);pg('#e89048',5,7,0,9,5,10);R(4,7,2,3,'#5a4058');P(8,7,INK);R(11,14,1,8,s);R(1,36,44,1,'#fff0c8');R(4+n*2,38,16,1,'#ffe8c0');R(26-n*2,38,14,1,'#ffe8c0')}));
const pasaje=[['p',x=>gente(x,28,{sit:1,d:-1,top:'#c87890',pelo:'#e8e0e0',largo:1}),x=>gente(x-1,28,{sit:1,d:-1,top:'#6a88b8',pelo:'#e0dce0',hat:'#d8b080'})],['m',x=>michi(x,29,{sit:1,d:-1,c:GAT[4],top:TQ}),x=>michi(x+2,29,{sit:1,d:-1,c:GAT[1],top:AM,hat:'#f0dcb0'})]];
const pato=n=>memo('pa'+n,()=>draw(48,12,()=>{const q=(x,y,k,c,h)=>{EB(x,y-5*k,10*k,6*k,c);R(x+8*k,y-6*k,3*k,2*k,sh(c));EB(x-2*k,y-9*k,5*k,5*k,h);R(x-4*k,y-6*k,2*k,max(1,k),'#f0a840');P(x,y-7*k,INK);R(x-1,y,10*k,1,'#fff0c8')};q(5,10,1,'#f4ece4','#5c8c74');N(3,i=>q(21+i*9,10+(i+n)%2,.6,'#f0d080','#f0d080'))}));
// guirnalda sobre las colchas
const FC=Array.from({length:14},(_,i)=>[230+i*12,-89+rd(6*sin((i+.3)/13.6*PI)),['#ffe0a0','#ff9a88','#ffe0a0','#8af0d8'][i%4]]);
e.fondo=w=>{
// la otra orilla: robles, el museo de piedra y su reflejo
R(0,-62,w,22,'#a8b080');N(120,i=>R(hs(i,1)*w,-60+hs(i,2)*16,3,1,i%2?'#c0c08c':'#8ca078'));
R(24,-104,66,46,'#ecd8bc');R(74,-104,16,46,'#d0b8ac');R(22,-106,70,3,CR);R(22,-103,70,1,sh(KS));N(4,i=>{R(30+i*11,-96,6,34,'#907894');R(30+i*11,-96,6,2,'#6c5880');R(35+i*11,-96,1,34,CR);R(31+i*11,-78,4,1,'#b8a0a8')});R(20,-60,74,3,CR);
for(const [x,r,k] of [[19,17,1],[106,19,2],[136,24,3],[176,20,4],[214,22,5],[379,15,6]])roble(x,-52,r,k);
R(0,-55,w,4,'#c8b888');R(0,-51,w,3,'#b89c84');R(0,-48,w,1,'#8c7c80');
// la gente de la orilla
gente(112,-50,{top:'#c8707c',largo:1,falda:'#a05c80',br:[[6,12],[8,11]]});R(121,-57,11,6,TQ);EB(124,-62,8,8,'#3c8c90');R(121,-51,3,3,'#5c4a58');R(129,-51,3,3,'#5c4a58');R(142,-56,24,2,MA);R(142,-62,24,2,'#c08c68');for(const x of [144,162])R(x,-56,2,7,MO);gente(148,-51,{sit:1,top:'#7888b0',hat:'#e8d0a0'});michi(159,-54,{sit:1,d:-1,c:GAT[4]});gente(198,-50,{ch:1,top:AM,sk:SKINS[4],br:[[-4,9],[6,3]]});
// el agua: refleja el cielo durazno arriba y turquesa cerca
for(let y=-47;y<8;y++)R(0,y,w,1,mix('#f0c8a0','#58a4a8',clamp((y+47)/44+(y%3)*.03,0,1)));
for(const [x,n] of [[106,30],[136,40],[176,34],[214,36],[56,60]])N(9,i=>R(x-n/2+hs(i,x)*6,-46+i*2,n-i*3,1,x===56?'#fbe4c480':'#8c9c80'+(i<5?'a0':'60')));
N(110,i=>{const y=-46+hs(i,8)**.8*52;R(hs(i,9)*(w-13),y,3+(y+50)*.18,1,i%3?'#ffe8c0':'#4c8c9c')});
// colchas del concurso, tendidas en la orilla
L(226,-88,226,-50,MA,3);L(391,-90,391,-50,MA,3);tl('#8a6a64',1,226,-86,262,-83,308,-82,354,-83,391,-87);N(4,i=>colcha(233+i*38,-82,i));cinta2(284,-60);gente(264,-50,{top:'#b88cb0',falda:'#8c6c98',largo:1,pelo:'#d8d0d8',br:[[5,10],[8,8]]});R(270,-64,5,6,CR);R(271,-62,3,1,'#8a7480');gente(303,-50,{d:-1,top:'#d8a058',hat:'#f0dcb0',sk:SKINS[3],br:[[-7,7],[4,13]]});gente(340,-50,{ch:1,top:RO,sk:SKINS[2]});michi(379,-51,{d:-1,c:GAT[2],hat:'#c88860',top:'#6c98a8'});
tl('#6a4c58',1,226,-90,268,-86,308,-84,350,-86,391,-90);for(const [x,y] of FC)R(x,y,2,2,'#fff0c0');cart('QUILT SHOW',308,-101,'#a85868');for(const x of [286,330])R(x,-90,1,7,'#8a6a64');
// el sendero rojo que se enrosca
senda(-26,14,-26,...curva(30,86,-27,17),104,-24,...curva(120,164,-25,-5),...curva(176,214,-26,25),226,-24);senda(-14,...curva(100,150,-14,13),168,-12,192,-13,...curva(204,236,-14,9),258,-12,284,-8,304,-1);
gente(64,-44,{ch:1,top:AM,hat:'#f0dcb0',sk:SKINS[2],br:[[-7,4],[7,5]]});gente(195,-52,{ch:1,d:-1,top:'#5a88b8',pelo:'#8a5a38',largo:1,falda:RO,br:[[-7,7],[6,6]]}); // por el sendero se camina haciendo equilibrio
for(const [x,y,d,k,q] of [[42,-41,1,1],[50,-44,1,.8,1],[125,-28,1,1],[178,-34,-1,.8]])tortu(x,y,d,k,q);
for(const [x,y,f] of [[24,-12,1],[42,-8,0],[57,-14,0],[274,-26,1],[292,-22,0],[262,-20,0],[350,-32,0],[368,-28,1],[330,-14,0],[90,-6,1]])nenufar(x,y,f);
totora(6,4,7,1.3);totora(206,4,5,.8);totora(372,4,6,1.4);totora(290,4,4,.7);
// baranda del lado de atrás
aire(-10,-120,w+20,128,'#ffd8a8','10');
// pilotes con farol: las puntas
for(const x of [0,391]){R(x,-34,9,60,'#94685c');R(x,-34,2,60,'#d0a07c');R(x+7,-34,2,60,'#6c4c54');R(x-1,-37,11,4,'#b88468');R(x-1,-37,11,1,CR);N(3,i=>R(x-0,-24+i*3,9,1,'#e8d0a8'));const X=x+4;EB(X-10,-56,21,21,'#ffe0901c');R(X-3,-39,7,2,'#5c4450');R(X-2,-47,5,8,'#ffe490');R(X-3,-49,7,2,'#5c4450');R(X,-52,1,3,'#5c4450')}
};
const cinta2=(x,y)=>{pg('#34589c',x,y,x+3,y,x+4,y+9,x+1,y+9);EB(x-3,y-4,8,8,'#4c80c8');EB(x-1,y-2,4,4,CR)};
e.piso=(w,h)=>{ // tablas arriba y, abajo, la laguna en corte: un bagre gordo que duerme, mojarras, tortugas
for(let y=6;y<h;y++)R(0,y,w,1,y<17?mix('#4c94a0','#3c7890',(y-6)/11):mix('#3c8494','#2c4870',clamp((y-17)/80,0,1)));
for(let x=0;x<w;x++)R(x,17+rd(1.4*sin(x*PI/20)),1,1,'#c0e4d0');
N(16,i=>pg('#8cd0c414',i*26,18,i*26+8,18,i*26-14,h-10,i*26-34,h-10));N(60,i=>R(hs(i,81)*(w-12),22+hs(i,82)*(h-40),4+hs(i,83)*8,1,'#5ca0ac60'));
for(let x=0;x<w;x++){const q=rd(88+4*sin(x*.04)+2*sin(x*.15));R(x,q,1,h-q,'#5c5468');R(x,q,1,2,'#8c7c80');if(hs(x)>.6)P(x,q+5+hs(x,2)*20,'#7c7080')}
N(14,i=>{const x=8+i*29+hs(i,85)*12,y=90;for(let k=0;k<3;k++){const n=14+hs(i,k)*22;tl(k%2?'#4c8c80':'#3c7078',2,x+k*4,y,x+k*4+3,y-n*.5,x+k*4-1,y-n)}});
// pilotes y tablero
for(const x of [14,56,104,150,196,228,272,306,352,380]){R(x,6,7,84,'#6c5058');R(x,6,2,84,'#94706c');R(x-1,17,9,2,'#a8d4c8');R(x+1,40,5,3,'#4c7c74')}
for(let x=0;x<w;x++){const k=x%11,i=fl(x/11);R(x,0,1,1,k===10?'#b88c68':'#fff8e4');R(x,1,1,2,k===10?'#94685c':i%3?'#f0c890':'#e4b880');R(x,3,1,6,k===10?'#6c4850':k<2?'#d8a878':i%2?'#bc8860':'#b07c5c');R(x,9,1,3,'#7c5458')}for(let x=5;x<w;x+=11)P(x,5,'#6c4850');
for(const [x,n] of e.tablas){g.clearRect(x,0,n,6);R(x,6,n,6,'#4c94a0');N(3,i=>R(x+3+i*7,8+i%2*2,6,1,'#a0d8cc'));for(const a of [x-2,x+n])R(a,3,2,9,'#6c4850')}
// vecinos de abajo
{const x=172,y=82;pg('#8c7888',x+8,y+1,x+16,y-3,x+15,y+5);EB(x-10,y-3,21,9,'#a08c94');EB(x-8,y+2,16,4,'#d8c4b8');EB(x-13,y-3,10,8,'#a08c94');R(x-10,y,3,1,INK);for(const k of [0,1])L(x-12,y+2+k,x-19,y+1+k*3,'#6c5c74');pg('#8c7888',x,y-2,x+3,y-5,x+4,y-2);txt('Z',x-10,y-13,'#c8dcd8');txt('Z',x-5,y-20,'#a0c0c4')}
[[46,46,'#e8b058'],[62,54,'#e8b058'],[34,58,'#e88860'],[118,36,'#b8d0c0'],[130,42,'#b8d0c0'],[250,60,'#e88860'],[266,68,'#e8b058'],[340,44,'#b8d0c0'],[356,50,'#b8d0c0'],[372,43,'#b8d0c0']].forEach(([x,y,c],i)=>{const d=i%2?1:1;EB(x-5,y-3,10,6,c);pg(c,x+3,y,x+8,y-3,x+8,y+3);R(x-3,y-2,5,1,lt(c,.4));P(x-3,y-1,INK);R(x,y+1,3,1,sh(c))});
for(const [x,y] of [[300,58],[92,68]]){EB(x-8,y-6,17,10,'#5c7c5c');EB(x-5,y-6,11,5,'#8ca874');EB(x-14,y-4,7,6,'#94b078');P(x-12,y-2,INK);pg('#94b078',x-5,y+2,x-10,y+8,x-1,y+3);pg('#94b078',x+5,y+2,x+11,y+6,x+7,y)}
R(214,84,9,6,AM);R(214,84,9,1,'#fff0b0');N(3,i=>pg(AM,214+i*3,84,217+i*3,84,215+i*3,80)); // una corona de cartón que se le cayó a alguien
EB(282,82,15,8,'#c89c88');EB(284,83,11,5,'#e8c8b0')
};
const barri=n=>memo('co'+n,()=>draw(50,76,()=>{const X=34+n*2,Y=8+n;L(4,72,X,Y+12,'#fff4e0');pg(RO,X,Y-8,X+8,Y,X,Y);pg(AM,X,Y-8,X-7,Y,X,Y);pg(TQ,X-7,Y,X,Y,X,Y+13);pg('#e88a9c',X,Y,X+8,Y,X,Y+13);tl('#c86878',1,X,Y+13,X-4,Y+18,X-1,Y+22,X-5,Y+27);for(const [a,b] of [[-4,18],[-1,22]])R(X+a-2,Y+b,5,2,AM)}));
e.vivo=(w,t)=>{D(barri([0,1,2,1][fl(t*1.6)%4]),200,-138);const m=(v,o)=>((o-t*v)%(w-30)+w-30)%(w-30)-6;
D(garza(t%4<.5?1:0),188-2,-75);
N(14,i=>{const s=sin(t*1.7+i*1.9);if(s>.1)R(20+((i*67)%360),-40+(i*13)%38,rd(3+s*7),1,'#fff6d8')});
{const f=fl(t*2)%2,u=(t*5)%110,x=u<55?u:110-u;D(u<55?flipX(cisne('p',f,pasaje[0][1],pasaje[0][2])):cisne('p',f,pasaje[0][1],pasaje[0][2]),262+x,-40+f);for(const k of [0,1]){flipX(cisne('p',k,...pasaje[0].slice(1)));flipX(cisne('m',k,...pasaje[1].slice(1)));flipX(pato(k))}const v=(t*4+30)%60,z=v<30?v:60-v;D(v<30?flipX(cisne('m',1-f,pasaje[1][1],pasaje[1][2])):cisne('m',1-f,pasaje[1][1],pasaje[1][2]),24+z,-38+(1-f));const q=(t*6)%100;D(q<50?flipX(pato(f)):pato(f),205+(q<50?q:100-q),-14)}
};
e.piezas=[{x:128,f:()=>S(66,[52,2],()=>{ // boletería de los botes
R(1,28,64,24,'#3c78c0');R(1,28,2,24,'#8cc0f4');R(61,28,4,24,'#285490');for(const x of [6,44]){R(x,33,14,14,CREAM);EB(x+3,40,9,5,'#ffffff');EB(x+3,40,9,5,'#5cc8d8');tl('#5cc8d8',2,x+4,42,x+3,38,x+5,35)}N(7,i=>R(24+i*3,33,2,15,i%2?'#ffd060':'#e8504c'));R(0,49,66,3,'#285490');
R(25,3,3,23,'#a85c34');R(58,3,3,23,'#a85c34');R(28,8,30,18,'#3c3458');R(28,18,30,2,'#e8a858');EB(36,7,14,11,'#ff9c3c');pg('#ff9c3c',36,12,36,4,42,8);pg('#ff9c3c',44,8,49,4,49,12);EB(40,13,7,4,CREAM);R(40,12,1,2,INK);R(45,12,1,2,INK);P(43,14,'#e0606c');R(36,18,14,2,'#e8504c');R(28,20,30,6,'#5890d0');txt('BOATS',43,21,CREAM,1,.5);N(8,i=>R(24+i*5,3,5,4,i%2?CREAM:'#e8504c'));
R(0,26,66,3,CREAM);R(0,29,66,1,'#1c3c70');R(22,0,42,3,CREAM);R(22,3,42,1,'#a83438')}),pl:[[0,66,26],[22,64,52]]}];
e.obst=[
{b:'st',x:112,hb:[14,12],f:()=>S(18,15,()=>{ // canasta de picnic
tl('#8a4c24',2,3,7,5,1,13,1,15,7);R(0,6,18,9,'#e09040');N(12,i=>R((i%6)*3+(i>5?1:0),9+fl(i/6)*3,2,2,i%2?'#ffc878':'#a85c28'));R(0,14,18,1,'#8a4c24');pg('#ff4c54',1,5,17,5,15,10,11,7,7,11,4,7);for(const [x,y] of [[3,6],[7,6],[7,9],[11,6],[14,7]])R(x,y,2,2,'#ffffff')})},
{b:'fl',x:218,y:[8,9],v:48,n:2,fps:12,hb:[16,8],f:i=>S(23,14,()=>{ // libélula
R(8,7,15,2,'#e83c60');N(4,k=>R(11+k*3,7,1,2,'#ffb060'));EB(4,5,7,6,'#ff5c70');EB(0,5,6,6,'#30b8a0');R(1,6,2,2,'#c8fff0');if(i){pg('#c8f0ff',7,6,3,0,8,0);pg('#a0dcf8',9,6,12,0,17,1)}else{pg('#c8f0ff',7,8,2,13,8,13);pg('#a0dcf8',9,8,12,13,17,12)}})},
{b:'wk',x:292,v:20,n:2,fps:4,hb:[16,10],f:i=>S(21,14,()=>{ // tortuga de orejas rojas
R(5-i,11,4,3,'#58c060');R(14+i,11,4,3,'#58c060');EB(4,1,16,12,'#2c8c50');EB(6,1,11,7,'#60d070');N(3,k=>R(7+k*4,4+k%2*2,3,3,'#1c6040'));R(4,9,16,2,'#ffd858');EB(0,4,8,8,'#7cd868');R(3,6,4,2,'#ff4c44');P(2,6,INK);P(2,7,INK);R(0,9,3,1,'#2c8c50');P(19,11,'#58c060')})}
];
e.lu=[[1,-48,7,10],[392,-48,7,10]];e.halo=[[4,-43,28,'#ffe090'],[395,-43,28,'#ffe090'],[308,-72,64,'#ffd8a0'],[57,-74,44,'#ffe0b0']];
viste('laguna',e,FC);
}
}
/* Dallas, c: la calle de las frituras (comidas), los juegos de puntería (juegos) y la casa de la risa (risa) */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k),Q=(l,f)=>l.forEach(q=>f(q)),N=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+3.3)*43758.5453;return q-fl(q)};
const SK=SKINS,CM=CREAM,at2=Math.atan2,CR='#fff4dc',DE='#f4e4c4',RO='#d84a48',AZ='#3a6aa8',AM='#f4c048',TU='#4ab0a8',MA='#a86a48',MO='#5a4068',LU='#ffe0a0',VE='#6a9458',HI='#6a5a78',GT=['#e8954a','#5a5468','#f4e6d0','#a89c98','#c88a58'];
const c0='#8a3448',c1='#ffffff',c2='#5a3a34',c3='#ffc838',c4='#c88a58',c5='#e8d4b8',c6='#f0a890',c7='#a8703c';
const sh=(c,k=.22)=>mix(c,MO,k),al=(a,f)=>{const o=g.globalAlpha;g.globalAlpha=o*a;f();g.globalAlpha=o};
const encima=f=>{g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation='source-over'},aire=(x,y,w,h,a)=>encima(()=>R(x,y,w,h,'#ffdcb0'+a));
/* cada foco dibujado queda anotado en LB: DAL.luz (en a.js) lo hace titilar y brillar de noche */
let LB=[];const LS={};
const foco=(x,y,c=LU)=>{R(x-1,y-1,3,3,'#a8604c');R(x,y,2,2,'#fff0c0');LB.push([rd(x),rd(y),c])};
const fo=(x0,y0,x1,y1,d=6,c)=>{const n=max(1,rd(max(abs(x1-x0),abs(y1-y0))/d));N(n+1,i=>foco(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c))};
const tira=(x0,y0,x1,y1,s,d=9)=>{const Y=u=>y0+(y1-y0)*u+s*4*u*(1-u);for(let x=x0;x<=x1;x++)P(x,Y((x-x0)/(x1-x0)),MO);const n=rd((x1-x0)/d);for(let i=1;i<n;i++){const u=i/n,x=rd(x0+(x1-x0)*u),y=rd(Y(u));R(x,y+1,1,1,MO);R(x,y+2,2,2,['#fff0c0','#ffb0a0','#a8e8d8'][i%3]);LB.push([x,y+2,[LU,'#ff9a88','#8af0d8'][i%3]])}};
const luz=(id,e,t)=>DAL.luz(id,e,t,LS[id]);
/* ---------- gente y michis (sin contorno: son decorado) ---------- */
const vaq=(x,y,c='#e8d0a0',w=6)=>{EB(x-4,y-5,9,7,c);R(x-1,y-5,3,1,sh(c,.3));R(x-w,y,w*2+1,1,c);P(x-w-1,y-1,c);P(x+w+1,y-1,c);R(x-4,y-1,9,1,sh(c,.45))}; // sombrero de ala: y = ala
const gente=(x,y,o={})=>{const d=o.d||1,n=o.ch?1:0,al=n?16:21,s=o.sk||SK[1],T=y-al,top=o.top||AZ,bot=o.bot||'#4a5a88',pe=o.pelo||'#4a3438',F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,T+b,w,h,c),py=al-(n?5:7),hh=n?7:8,z='#7a4a40';
F(-2,py,2,al-py,bot);F(1,py,2,al-py,bot);F(-2,al-2,2,2,z);F(1,al-2,3,2,z)
if(o.falda)pg(o.falda,x-3,T+py-2,x+4,T+py-2,x+5,T+py+4,x-4,T+py+4);F(-3,hh-1,7,py-hh+1,top);F(-3,hh-1,1,py-hh+1,sh(top,.3));if(o.del){F(-1,hh,5,py-hh+3,o.del);F(-1,hh+3,5,1,sh(o.del,.12))}
EB(x-4,T,9,hh+1,s);F(-3,0,7,2,pe);F(-4,1,3,o.largo?9:4,pe);if(o.rod)EB(x-d*2-2,T-4,6,5,pe);
if(o.atras)EB(x-4,T,9,hh,pe);else{P(x+d,T+4,INK);P(x+d*3,T+4,INK);if(o.serio){R(x+d-(d<0?1:0),T+2,2,1,sh(pe,.2));P(x+d*3,T+2,pe);F(1,6,2,1,'#8a5048')}else F(1,6,2,1,'#c8604c');if(o.big)F(0,5,5,1,pe)}
if(o.vaq)vaq(x,T+1,o.vaq);if(o.vis){F(-4,0,8,2,o.vis);F(3,1,4,1,sh(o.vis,.3))}
(o.br||[[-4,al*.62],[4,al*.62]]).forEach((m,i)=>{L(x+(i?3:-3),T+hh,x+m[0],T+m[1],sh(top,i?.05:.25),2);R(x+m[0],T+m[1],2,2,s)})};
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GT[0],cl=lt(c,.45),co=sh(c,.35),h=o.sit?16:20,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else Q([-4,2],a=>{R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)});
R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,lt(top,.4));else EB(x-1,T+10,5,6,cl);
pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);if(!o.atras){EB(e-3,T+6,7,4,cl);R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK);if(o.serio){L(e-5,T+2,e-2,T+3,INK);L(e+5,T+2,e+2,T+3,INK)}if(o.gafas){R(e-5,T+3,4,1,INK);R(e+2,T+3,4,1,INK);R(e-1,T+4,3,1,INK);R(e-5,T+6,4,1,INK);R(e+2,T+6,4,1,INK)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co)}
if(o.vaq){vaq(x,T+1,o.vaq,7);pg(c,x-8,T+2,x-8,T-3,x-4,T+1);pg(c,x+4,T+1,x+8,T-3,x+8,T+2)}if(o.mono){pg(o.mono,x-4,T+9,x,T+11,x-4,T+13);pg(o.mono,x+5,T+9,x+1,T+11,x+5,T+13)}
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
/* ---------- piezas de feria ---------- */
const toldo=(x,y,w,h,a,b,n=6,v=3)=>{const m=rd(w/n);N(m,i=>{const c=i%2?b:a,x0=x+i*w/m,x1=x+(i+1)*w/m,f=q=>x-v+(q-x)*(w+v*2)/w;pg(c,x0,y,x1,y,f(x1),y+h,f(x0),y+h);EB(f(x0),y+h-2,f(x1)-f(x0),5,c);EB(f(x0),y+h+1,f(x1)-f(x0),2,sh(c,.25))});R(x,y,w,1,lt(a,.5));R(x-v,y+h-1,w+v*2,1,MO+'30')};
const cart=(s,x,y,c,f=CR,k=1)=>{const w=tw(s,k)+8,a=rd(x-w/2);R(a-1,y-1,w+2,5*k+8,sh(c,.5));R(a,y,w,5*k+6,c);R(a,y,w,1,lt(c,.35));txt(s,x,y+3,f,k,.5)};
const poste=(x,h,a=RO,b=CR)=>{for(let y=-h;y<0;y+=4){R(x,y,5,4,(y/4&1)?a:b)}R(x+4,-h,1,h,MO+'50');EB(x-1,-h-7,7,7,AM);P(x+1,-h-6,CR);R(x-1,-h-1,7,2,sh(AM,.2));R(x-1,-3,7,3,HI)};
const cinta=(x,y,c)=>{pg(c,x-1,y+3,x+4,y+3,x+4,y+10,x+1,y+8,x-2,y+10);EB(x-2,y-2,7,7,lt(c,.15));EB(x,y,3,3,CR)};
const tabla=(x,y,w,c=MA)=>{R(x,y,w,3,c);R(x,y,w,1,CR);R(x,y+3,w,1,sh(c,.5))};
const roble=(x,y,r,c='#8a9a60')=>{R(x-2,y-r,4,r,'#8a6a58');N(9,i=>{const a=i*.7,q=r*(.5+hs(i,x)*.3);EB(x+cos(a)*r*.7-q,y-r*1.6+sin(a)*r*.45-q*.8,q*2,q*1.6,i%3?c:sh(c,.15))});N(rd(r*1.6),i=>R(x-r+hs(i,x+1)*r*2,y-r*2.3+hs(i,x+2)*r*1.3,2,1,lt(c,.25)))};
/* suelo de Dallas: asfalto, tierra negra de la pradera y, abajo, la caliza blanca */
const tierra=(w,h)=>{N(w,x=>{const a=17+rd(1.5*sin(x*PI/50)),b=70+rd(5*sin(x*2*PI/w*2)+2*sin(x*.21));R(x,13,1,a-13,'#8a7480');R(x,a,1,b-a,'#5a4454');R(x,a,1,1,'#7a6068');R(x,b,1,h-b,'#d0b8a0');R(x,b,1,2,c5);P(x,b-1,'#48364a')});
N(rd(w*.7),i=>{const x=hs(i,1)*(w-8),y=20+hs(i,2)*46;R(x,y,2+hs(i,3)*5,1,i%3?'#6e5464':'#48364a')});N(rd(w/26),i=>{const x=8+i*26+hs(i,4)*10;tl('#48364a',1,x,17,x+2-hs(i,5)*5,30,x+hs(i,6)*6,38+hs(i,7)*10)});N(rd(w*.35),i=>R(hs(i,8)*(w-12),80+hs(i,9)*(h-82),5+hs(i,10)*9,1,i%2?'#b8a090':c5))};
const tordo=n=>memo('tor'+n,()=>draw(14,10,()=>{const c='#3c3560';if(n)pg(c,3,5,0,0,6,4);EB(3,3,7,5,c);EB(8,n?0:1,5,5,c);R(5,4,3,1,'#6a5a98');P(11,n?1:2,'#ffe07a');R(12,n?2:3,2,1,'#2b2440');tl(c,2,4,6,0,8);R(6,8,1,2,c)}));
const tacho=(x,y,c=TU)=>{R(x-5,y-13,11,13,c);R(x+3,y-13,3,13,sh(c,.25));N(3,i=>R(x-4+i*3,y-11,1,9,sh(c,.3)));R(x-6,y-15,13,3,lt(c,.25));R(x-3,y-18,3,4,CR);R(x+1,y-17,4,3,RO)};
/* ---------- comidas: funnel cakes, el concurso de tartas y, en su vitrina fría, la vaca de manteca ---------- */
const torta=(x,y)=>{R(x-9,y,18,2,CR);R(x-7,y+2,14,1,sh(CR,.3));EB(x-7,y-4,14,6,'#c87c3c');N(9,i=>R(x-6+i*1.4,y-4+(i*3)%4,3,1,i%2?'#f0b060':'#9a5430'));N(8,i=>R(x-5+hs(i,31)*10,y-5+hs(i,32)*4,2,1,c1))};
const tarta=(x,y,c)=>{pg('#c88848',x-6,y-3,x+7,y-3,x+5,y,x-4,y);EB(x-6,y-6,13,5,'#e8b068');EB(x-5,y-5,11,3,c);N(3,i=>R(x-3+i*3,y-5,1,3,'#f4c880'));R(x-5,y-4,11,1,'#f4c88090')};
const azucarera=n=>memo('azu'+n,()=>draw(34,28,()=>{gente(13,35,{top:'#f0a0a0',del:CR,pelo:'#e0d4d8',rod:1,sk:SK[0],br:[[-5,13],[10,n?6:8]]});const y=n?17:20;R(22,y-2,5,6,'#c8d0e0');R(22,y+3,5,2,'#8a92a8');R(23,y-1,1,4,CR)}));
const jurado=(k,n)=>memo('jur'+k+n,()=>draw(30,30,()=>{if(k===1)michi(14,31,{c:GT[3],top:'#4a4a70',mono:RO,serio:1,gafas:1,d:-1,br:[[-7,14],n?[5,9]:[9,14]]});else gente(14,31,{top:k?'#8a5a80':'#5a6a58',pelo:k?'#d8ccd0':'#8a5a40',rod:k,sk:SK[k?4:2],serio:1,big:!k,vaq:k?0:'#d8b888',d:k?-1:1,br:[[-5,13],n?[4,7]:[8,14]]});if(k!==1&&n){L(18,16,20,11,'#c8d0e0')}}));
const vaca=()=>{const c='#ffdc80',l='#fff4c0',s='#e4ac50',o='#a8743c'; // manteca, 36 de largo por 25 de alto
Q([[8,s],[24,s],[4,c],[20,c]],([x,q])=>{R(x,14,4,10,q);R(x,23,4,2,o);P(x,18,o)});pg(c,2,6,6,4,24,5,27,8,26,15,22,18,6,17,2,13);R(4,5,20,3,l);R(5,8,12,2,l);R(5,15,19,2,s);EB(15,15,7,5,'#f4c080');R(17,19,1,2,o);R(20,19,1,2,o);tl(s,2,3,6,1,10,1,17);R(0,17,3,3,o);
pg(c,22,5,28,0,32,4,28,13,23,15);EB(26,-2,9,8,c);R(27,-1,5,3,l);EB(32,1,6,6,l);R(36,3,1,1,o);R(33,6,4,1,o);R(31,1,1,2,o);pg(s,26,0,22,-1,24,3,27,3);L(27,-2,26,-5,l);L(32,-2,33,-5,l);L(9,8,8,13,s);L(20,8,21,13,s)};
const escultor=n=>memo('esc'+n,()=>draw(26,28,()=>{gente(15,26,{top:'#e05a50',bot:'#4a5a88',pelo:c2,sk:SK[3],d:-1,br:[n?[-7,9]:[-8,12],[3,14]]});R(11,12,8,2,AM);R(17,13,2,5,AM);EB(11,1,9,6,TU);R(11,5,9,2,CR);EB(14,-1,3,3,CR);L(5,n?13:16,8,n?14:17,'#c8d0e0')}));
const vapor=k=>memo('vap'+k,()=>draw(11,9,()=>EB(0,0,5+k*2.5,4+k*2,CR)));
const exprime=n=>memo('exp'+n,()=>draw(28,27,()=>{gente(10,32,{top:AM,del:c1,vis:TU,sk:SK[5],br:[[-4,14],[8,n?12:7]]});const y=n?12:7;L(17,y,24,y+3,'#8a92a8',2);R(23,10+n*2,2,8,'#a8b0c4');R(20,21,8,3,'#8a92a8')}));
const cornuda=(x,y)=>{const c='#d8a068',o=sh(c,.4);tl(o,2,x+7,y-2,x+13,y-1,x+17,y);EB(x-8,y-7,17,8,c);N(5,i=>pg(o,x-6+i*3,y-6,x-4+i*3,y-6,x-4+i*3,y-9));N(4,i=>R(x-4+i*3,y-4+i%2,2,2,o));R(x-7,y-1,14,2,CR);EB(x-13,y-8,8,7,c);pg(o,x-9,y-7,x-7,y-12,x-6,y-6);pg(o,x-12,y-7,x-12,y-10,x-10,y-7);P(x-11,y-5,INK);R(x-13,y-3,3,1,'#8a5048');R(x-5,y,3,2,o);R(x+4,y,3,2,o)}; // lagarto cornudo de Texas
const C1={w:400,lu:[[21,-116,66,36],[109,-114,40,24],[16,-50,76,30],[246,-104,72,15],[171,-70,48,13],[238,-72,84,56],[348,-46,42,26]],halo:[[54,-36,46,'#ffc070'],[262,-46,34,'#a8e0ff'],[302,-46,34,'#a8e0ff'],[368,-34,36,'#ffd880'],[190,-40,34,'#ffc880']],
fondo(w){LB=LS.comidas=[];
roble(132,0,30);roble(158,2,24,'#98a468');roble(338,0,26);
// funnel cakes: puesto rojo con marquesina de escudo
R(10,-62,88,62,'#c86058');R(14,-54,80,36,'#8a4a50');R(14,-54,80,2,'#5a3448');
R(16,-46,76,1,'#c88a60');N(7,i=>{const x=19+i*11;if(i%2){R(x,-52,5,6,[TU,AM,CR][i%3]);R(x+1,-53,3,1,CR)}else{EB(x-1,-51,8,5,'#e0a050');P(x+2,-50,CR)}});
R(70,-36,18,18,'#a8a8bc');R(70,-36,18,2,'#d8dce8');R(72,-32,14,5,'#e8a040');Q([73,79,84],x=>R(x,-33,2,1,'#fff0b0'));R(72,-24,14,1,'#7a7a94');gente(63,-8,{top:CR,del:RO,vis:RO,sk:SK[2],d:1,br:[[-3,13],[8,11]]});L(72,-13-10,76,-33,'#7a7a94');
R(8,-20,92,20,'#e8d0b0');N(6,i=>{R(10+i*15,-15,13,12,i%2?RO:'#c03c44');R(10+i*15,-15,13,1,lt(RO,.35));EB(14+i*15,-12,5,6,i%2?AM:CR)});tabla(6,-21,96);torta(39,-23);torta(86,-23);R(16,-27,6,6,RO);R(17,-29,4,2,CR);R(24,-26,4,5,AM);
R(8,-76,92,16,'#b83c44');R(8,-76,92,2,AM);N(12,i=>pg(i%2?AM:CR,12+i*7.4,-72,16+i*7.4,-68,12+i*7.4,-64,8+i*7.4,-68));toldo(8,-61,92,11,RO,CR,7);
pg(c0,18,-78,18,-108,30,-118,46,-122,62,-122,78,-118,90,-108,90,-78);pg(RO,21,-80,21,-107,32,-115,47,-119,61,-119,76,-115,87,-107,87,-80);txt('FUNNEL',54,-109,CR,2,.5);txt('CAKES',54,-95,'#ffd870',2,.5);
fo(19,-78,19,-107,6);fo(24,-112,44,-120,6);fo(50,-121,60,-121,5);fo(66,-120,84,-112,6);fo(89,-107,89,-78,6);
// flecha de lamparitas sobre la arboleda: por acá se come
R(126,-74,4,74,HI);R(129,-74,1,74,'#4a3c58');pg(c0,107,-116,150,-116,150,-88,140,-88,140,-78,146,-78,129,-62,112,-78,118,-78,118,-88,107,-88);pg(AM,109,-114,148,-114,148,-90,138,-90,138,-76,142,-76,129,-65,116,-76,120,-76,120,-90,109,-90);txt('EATS',129,-107,RO,2,.5);fo(110,-115,147,-115,6);fo(149,-110,149,-92,6);fo(108,-110,108,-92,6);fo(116,-77,127,-66,5);fo(131,-66,141,-76,5);
// concurso de tartas: carpita blanca, tres jueces muy serios
R(166,-54,60,54,'#d8c0c0');for(let x=166;x<226;x+=10)R(x,-54,5,54,'#e8d4cc');Q([164,224],x=>R(x,-56,3,56,CR));
pg('#e8d8d0',158,-56,195,-84,233,-56);pg(CR,158,-56,195,-84,206,-56);N(9,i=>EB(158+i*8.3,-58,9,7,i%2?AZ:CR));R(195,-94,1,11,HI);pg(RO,196,-94,205,-91,196,-88);cart('PIE CONTEST',195,-68,AZ);cinta(171,-46,AZ);cinta(219,-46,RO);
R(168,-13,54,13,CR);for(let y=-13;y<0;y+=4)for(let x=168+(y&4);x<222;x+=8)R(x,y,4,4,'#e88880');tabla(166,-15,58,CR);tarta(176,-15,'#c84a58');tarta(195,-15,'#7a4a8a');tarta(214,-15,'#f0a040');R(183,-18,4,3,CR);R(202,-18,4,3,CR);
// el pabellón frío: fachada déco escalonada y la vitrina
const T=236;R(T,-92,92,92,DE);R(T+8,-106,76,14,DE);R(T+18,-114,56,8,DE);R(T+34,-120,24,6,DE);Q([[0,-92,92],[8,-106,76],[18,-114,56],[34,-120,24]],([x,y,n])=>R(T+x,y,n,2,CR));R(T+84,-104,8,104,sh(DE,.16));R(T+84,-90,8,90,sh(DE,.24));
N(4,i=>{R(T+38+i*5,-118,2,5,sh(DE,.35))});Q([T+1,T+87],x=>N(3,j=>R(x+j*2-1,-86,1,84,sh(DE,.3))));R(T+10,-104,72,15,AZ);R(T+10,-104,72,1,'#8ab8e0');txt('BUTTER COW',T+46,-101,CR,1,.5);R(T+14,-93,64,1,'#8ab8e0');fo(T+13,-91,T+79,-91,6,'#c8f0ff');
R(T+4,-84,84,72,'#8a7890');R(T+6,-82,80,68,'#b8dcec');N(6,i=>R(T+6+i*14,-82,1,68,'#a0c8e0'));N(5,i=>R(T+6,-72+i*13,80,1,'#a0c8e0'));EB(T+8,-66,54,44,'#8ab8d8');EB(T+13,-62,44,36,'#7aacd0');R(T+6,-82,80,5,'#7aa8c8');Q([T+20,T+46,T+70],x=>{R(x-3,-79,7,3,'#e8f8ff');pg('#f4fcff50',x-3,-76,x+4,-76,x+13,-26,x-12,-26)});
R(T+6,-27,80,13,'#d8ecf4');R(T+6,-27,80,1,c1);R(T+12,-31,46,4,'#f4fcff');R(T+12,-28,46,1,'#a0c0d8');g.save();g.translate(T+16,-55);vaca();g.restore();
R(T+73,-35,10,8,'#e8f0f4');R(T+73,-35,10,1,'#ffffff');R(T+74,-38,8,4,'#ffe08a');R(T+75,-39,5,1,'#fff2b8');R(T+76,-66,6,20,CR);R(T+78,-64,2,15,'#d86a6a');R(T+78,-64,2,9,'#d8e4ec');N(7,i=>EB(T+4+i*13,-84-1+(i%2),14,4,'#eefaff'));N(9,i=>R(T+7+i*9,-81,1,2+hs(i,41)*6,'#f4fcff'));Q([[T+8,1],[T+85,-1]],([a,b])=>N(6,i=>R(b>0?a-2:a-7+i,-14-i*2-1,b>0?8-i:8-i,2,'#eefaffb0')));
L(T+12,-40,T+30,-76,'#ffffff50',2);L(T+18,-40,T+36,-76,'#ffffff30',1);R(T+2,-12,88,12,sh(DE,.12));R(T+2,-12,88,1,CR);N(9,i=>R(T+6+i*10,-9,5,7,sh(DE,.28)));
gente(T+30,0,{ch:1,atras:1,top:RO,pelo:'#8a5a38',br:[[-5,4],[5,4]]});michi(T+48,0,{c:GT[0],atras:1,sit:1,top:TU});gente(T+64,0,{ch:1,atras:1,top:AM,pelo:'#3a2c38',largo:1,falda:AM});
// limonada: kiosco redondo de techo cónico
const X=340;R(X,-56,56,56,'#7ac0b0');R(X+3,-50,50,30,'#3f7a80');R(X+3,-50,50,2,'#2c5a68');R(X+6,-40,44,1,'#8ad0c0');N(6,i=>{R(X+8+i*7,-46,5,6,i%2?'#ffe88a':'#ffb0a0');R(X+10+i*7,-48,1,3,RO)});
N(8,i=>{const c=i%2?CR:'#f0c850',a=X-4+i*8,b=X+22+i*1.5;pg(i>5?sh(c,.14):c,b,-86,b+1.6,-86,a+8,-58,a,-58);EB(a,-60,8,6,i>5?sh(c,.14):c)});EB(X+24,-94,8,9,'#ffe060');P(X+26,-92,CR);pg(VE,X+28,-93,X+33,-97,X+31,-92);fo(X-2,-59,X+58,-59,8);
R(X-2,-19,60,19,'#f0c850');N(8,i=>R(X+i*7.5,-17,4,17,CR));R(X-2,-3,60,3,sh(AM,.35));tabla(X-3,-21,62);cart('LEMONADE',X+28,-14,TU);R(X+36,-34,11,13,'#e8f8f0');R(X+37,-30,9,8,'#ffe88a');EB(X+38,-28,4,4,CR);EB(X+42,-26,4,4,'#ffd040');R(X+35,-35,13,1,'#a8b0c4');N(5,i=>EB(X+4+i*3.4,-25-(i%2)*3,5,4,i%2?'#ffe060':'#f0c840'));
tacho(153,0);tacho(332,0,RO);R(228,-9,8,9,'#e0b050');R(228,-9,8,1,CR);
poste(0,96);poste(w-5,96,TU);tira(3,-98,18,-104,2,8);tira(92,-104,108,-112,2,8);tira(150,-108,254,-112,12,9);tira(310,-112,364,-94,5,9);tira(370,-94,w-3,-100,3,9);
aire(-24,-180,w+48,190,'1c');aire(98,-52,64,60,'20');aire(-24,-26,w+48,30,'1c');
},
piso(w,h){tierra(w,h);R(0,3,w,10,'#a08c94');N(w/16,i=>{R(i*16,3,15,5,i%3?'#b8a4a4':'#ac98a0');R(i*16+8,8,15,5,i%2?'#a8949c':'#b09ca0')});R(w-1,3,1,10,'#94808c');N(26,i=>R(hs(i,51)*(w-4),4+hs(i,52)*7,2,1,i%3?'#c8b4ac':'#8a7480'));R(0,12,w,1,'#6a5468');R(0,0,w,1,'#fffbe8');R(0,1,w,1,DE);R(0,2,w,1,'#c8a898');
// caños de luz que alimentan los puestos, la cueva del lagarto cornudo y fósiles en la caliza
tl('#c87858',2,0,24,60,24,62,32,190,32,192,25,300,25,302,33,w,33);Q([56,186,296],x=>{R(x,21,8,14,'#e8b060');R(x,21,8,1,CR);txt('!',x+4,25,RO,1,.5)});Q([30,130,250,370],x=>R(x,x%100===30?22:x===130?30:22,3,5,'#8a4a48'));
g.translate(0,-3);EB(84,36,62,34,'#3c2c40');EB(88,39,54,27,'#5c4458');EB(118,42,18,18,'#ffd08a30');EB(123,46,8,9,'#ffd08a50');R(126,48,2,4,'#ffe8a8');R(125,46,4,2,'#c87858');R(94,61,42,2,'#7a6068');cornuda(118,60);pg(AM,97,58,103,55,104,58,98,61);R(103,56,3,1,VE);R(132,55,5,6,RO);R(132,55,5,1,CR);EB(131,51,7,5,'#fff0b8');g.translate(0,3);
EB(262,78,24,22,'#b8a090');EB(265,81,18,16,c5);EB(269,85,10,9,'#b8a090');EB(272,88,5,4,c5);N(5,i=>EB(330+i*9,86+sin(i)*3,7,5,'#b8a090'));
},
vivo(w,t){const n=fl(t*5)%2;D(azucarera(n),24,-49);N(6,i=>{const u=(t*1.3+i/6)%1;P(38+((i*7)%9)+u*2-1,-40+u*14,c1)}); // azúcar
N(4,i=>{const u=(t*.35+i/4)%1;al(.5*(1-u),()=>D(vapor(fl(u*3)),73+i*3+sin(t+i)*2-u*3,-38-u*22))});
Q([0,1,2],k=>D(jurado(k,(t*.6+k*.33)%1<.34?1:0),165+k*19,-45));
D(escultor(fl(t*2.4)%2),288,-55);{const u=(t*.5)%1;al(.7*(1-u),()=>D(vapor(fl(u*2)),285-u*7,-50-u*4))}N(3,i=>{const u=(t*.8+i/3)%1;P(290-i*2,-41+u*10,'#ffe08a')});
Q([[0,106,-117],[1,196,-107],[2,322,-114],[3,276,-130]],([i,x,y])=>D(tordo((t*.9+i*.37)%1<.2?1:0),x,y));
D(exprime(fl(t*2)%2),355,-48);luz('comidas',C1,t)},
piezas:[{x:102,f:()=>S(60,56,()=>{ // carrito de pochoclo
R(28,3,32,3,RO);R(27,2,33,2,CR);R(26,2,34,1,CM);R(30,6,28,24,'#5a3040');R(32,6,24,22,'#ffd880');R(32,6,24,3,'#fff4c0');N(26,i=>EB(32+hs(i,61)*20,16+hs(i,62)*9,5,4,i%3?'#fff4d0':'#ffd860'));R(38,9,12,4,'#a8b0c8');R(38,9,12,1,CR);R(43,6,2,3,'#6a7088');L(34,24,40,8,'#ffffff80');
R(1,26,58,22,'#e8383c');R(1,24,27,4,CR);R(0,24,28,1,CM);R(1,28,58,2,AM);R(1,45,58,3,'#a82440');txt('POPCORN',30,34,CM,1,.5);R(4,32,1,10,AM);R(55,32,1,10,AM);
Q([5,40],x=>{EB(x,42,14,14,c3);EB(x+2,44,10,10,'#7a2438');Q([[2,7,11,7],[7,2,7,11]],([a,b,c,d])=>L(x+a,b+42,x+c,d+42,c3));EB(x+5,47,4,4,CM)});R(24,50,10,6,'#8a3040')}),pl:[[0,28,32],[27,60,54]]}],
obst:[
{b:'st',x:60,f:()=>S(13,17,()=>{ // limonada con pajita
L(8,6,10,0,RO,2);R(10,0,3,2,RO);pg('#fff06a',1,5,12,5,10,17,3,17);pg('#ffd028',8,5,12,5,10,17,8,17);R(0,4,13,2,CM);EB(3,8,6,6,CM);EB(4,9,4,4,'#ffc020');R(2,15,9,2,'#38b0a0')})},
{b:'wk',v:24,x:206,n:2,fps:7,hb:[16,11],f:i=>S(24,16,()=>{ // salchicha con pañuelo
const c='#b85a28';EB(5,5,17,7,c);R(8,5,12,2,'#e08848');Q([[7,0],[10,1],[17,1],[20,0]],([x,k])=>R(x+(i===k?1:-1),11,2,5,sh(c,.25)));tl(c,2,22,6,24,2);EB(1,1,9,8,c);R(0,5,4,3,'#e08848');P(0,5,INK);R(4,4,1,2,INK);EB(7,2,4,8,'#7a3420');R(6,9,5,2,'#38b8e0');pg('#38b8e0',6,10,10,10,7,14)})},
{b:'hg',x:326,y:[7,7],hb:[17,10],f:()=>S(20,52,()=>{ // pretzel que se escapa atado a dos globos
L(9,22,10,36,CM);L(14,16,10,36,CM);EB(8,0,12,15,'#38b8e0');EB(10,2,4,5,'#c0f0ff');EB(0,8,12,14,'#ff5a80');EB(2,10,4,5,'#ffc0d0');g.translate(0,34);const c='#c86a20';tl(c,4,10,17,3,12,2,5,6,2,10,7,14,2,18,5,17,12,10,17);tl(c,3,10,7,5,15);tl(c,3,10,7,15,15);tl('#f8a848',1,2,9,3,4,6,2);tl('#f8a848',1,12,4,15,2,17,5);Q([[4,3],[2,8],[5,13],[15,12],[17,7],[13,3],[9,9]],([x,y])=>R(x,y,1,2,CM))})}
]};
DAL.esc.comidas=C1;
/* ---------- juegos: aros, globos, la canaleta de los patitos y el martillo con campana, donde el michi flaquito le gana al grandote ---------- */
const peluche=(x,y,k,c)=>{R(x-2,y-5,5,4,c);R(x-3,y-1,3,2,sh(c,.2));R(x+1,y-1,3,2,sh(c,.2));EB(x-3,y-10,7,6,c);if(k%3===0){EB(x-4,y-11,3,3,c);EB(x+2,y-11,3,3,c)}else if(k%3===1){R(x-3,y-12,2,3,c);R(x+2,y-12,2,3,c)}else{R(x-2,y-14,1,5,c);R(x+2,y-14,1,5,c)}P(x-1,y-8,INK);P(x+1,y-8,INK);R(x-1,y-4,3,2,lt(c,.5))};
const globo=(x,y,c,r=5)=>{EB(x-r,y-r*1.2,r*2+1,r*2.4+1,c);if(r>2){R(x-r*.5,y-r*.7,2,2,lt(c,.6));R(x,y+r*1.2,1,2,sh(c,.3))}};
const COL=['#e06a68','#f0c050','#5aa8c0','#e890a8','#7ab088','#8a78b8'];
const patito=(k)=>memo('pat'+k,()=>draw(11,10,()=>{const c='#f4cc50';EB(1,4,9,6,c);EB(0,0,6,6,c);R(0,3,2,1,'#e07840');P(3,2,INK);R(4,6,4,2,sh(c,.22));if(k){R(1,-0,4,1,RO);P(2,2,INK);P(3,1,INK)}}));
const real=()=>memo('real',()=>draw(14,12,()=>{EB(3,5,11,7,'#b89878');R(5,7,7,2,'#8a6a5a');EB(0,0,7,7,'#4a8a68');R(2,6,4,1,CR);R(0,4,2,1,'#e0b050');P(3,2,INK)})); // un pato de verdad, colado
const forzudo=n=>memo('for'+n,()=>draw(32,30,()=>{const s=SK[0];R(10,20,5,8,'#4a4a78');R(17,20,5,8,'#4a4a78');R(9,28,6,2,MO);R(17,28,6,2,MO);pg(RO,7,10,25,10,22,21,10,21);for(let y=11;y<21;y+=3)R(9,y,14,1,CR);R(10,20,12,2,'#8a5a48');Q([[4,-1],[24,1]],([a,d])=>{EB(a,10,6,7,s);if(n){L(a+2,14,a+2+d*2,22,s,3)}else{L(a+2,14,a+3-d*3,17,s,3)}});EB(11,0,11,11,s);R(11,1,10,2,c2);P(13,5,INK);P(17,5,INK);R(12,7,8,2,c2);P(11,6,c2);P(20,6,c2);if(n)R(15,9,3,2,'#8a3a40')}));
const mazo=n=>memo('maz'+n,()=>draw(48,40,()=>{const x=30,y=38;tl('#c8a078',2,x+3,y-2,x+8,y-4,x+9,y-11);const c=GT[2];R(x-3,y-5,2,5,c);R(x+2,y-5,2,5,c);R(x-3,y-11,6,7,c);R(x-3,y-9,6,2,TU);pg(c,x-6,y-14,x-6,y-21,x-1,y-17);pg(c,x+2,y-17,x+6,y-21,x+6,y-14);EB(x-7,y-18,14,10,c);P(x-5,y-18,'#f0a0a0');R(x-5,y-14,1,2,INK);R(x+1,y-14,1,2,INK);P(x-2,y-12,'#d06a6a');R(x+3,y-17,3,3,c4);R(x-5,y-19,10,1,RO);
const [a,b]=n===2?[x-20,y-3]:n===1?[x-15,y-20]:[x+6,y-28];L(x-1,y-9,a,b,'#c89058',2);const w=n===0?12:n===1?9:8,h=n===0?8:n===1?9:12;R(a-w/2,b-h/2,w,h,'#b85a48');if(n===2){R(a-4,b-h/2,8,2,AM);R(a-4,b+h/2-2,8,2,AM)}else{R(a-w/2,b-h/2,2,h,AM);R(a+w/2-2,b-h/2,2,h,AM)}}));
const estre=(k)=>memo('est'+k,()=>draw(40,34,()=>N(9,i=>{const a=i*.7+.2,m=7+k*4;L(20+cos(a)*m*.6,17+sin(a)*m*.6,20+cos(a)*m,17+sin(a)*m,i%2?LU:c1);R(19+cos(a)*(m+3),16+sin(a)*(m+3),2,2,i%2?'#ff9a88':AM)})));
const tira1=n=>memo('tir'+n,()=>draw(20,20,()=>gente(11,19,{ch:1,d:-1,top:'#e88850',pelo:'#8a5a38',largo:1,br:[n?[-7,6]:[-6,10],[4,10]]})));
const pesca=(k,n)=>memo('pes'+k+n,()=>draw(30,34,()=>{const x=9,y=33;if(k)michi(x,y,{c:GT[1],top:AM,br:[[-5,14],n?[11,12]:[9,9]]});else{gente(x,y,{ch:1,top:AZ,pelo:'#3a2c38',sk:SK[4],vaq:RO,br:[[-4,10],[6,7]]});L(x+7,y-10,x+18,y-18+n*2,'#a87850');L(x+18,y-18+n*2,x+18,y-9+n*2,CR)}}));
const B1={w:412,perfil:[[262,16,26,4]],lu:[[14,-104,72,17],[12,-70,76,44],[106,-114,64,17],[186,-76,68,13],[310,-124,24,108]],halo:[[50,-46,44,'#ffc070'],[220,-36,36,'#b0f0e0'],[322,-126,26,'#ffd880'],[138,-70,38,'#ffb0c0']],
fondo(w){LB=LS.juegos=[];const Y=-16;
roble(180,0,24);roble(262,-6,22,'#98a468');roble(286,-14,26);roble(352,Y,24,'#98a468');
// tiro de aros: pared de peluches
R(8,-76,86,76,'#4a6a98');R(12,-72,78,52,'#5a4a78');N(2,j=>{R(12,-55+j*16,78,1,'#8a78a8');N(8,i=>peluche(17+i*9.8,-55+j*16,i+j*2,COL[(i*2+j)%6]))});R(12,-38,78,18,'#4a3c68');
gente(22,-13,{top:CR,del:RO,vis:AM,sk:SK[3],br:[[-5,14],[8,9]]});R(36,-26,50,6,'#8a5a50');N(6,i=>{const x=40+i*8;R(x,-32,2,7,i%2?CR:'#f0b060');R(x-1,-26,4,1,MO);if(i%3===1){R(x-3,-28,8,2,TU);R(x-1,-28,4,1,'#5a4a78')}});
R(6,-20,90,20,c5);N(9,i=>pg(i%2?AZ:'#5a88c0',6+i*10,-17,16+i*10,-17,11+i*10,-4));R(6,-3,90,3,sh(AZ,.3));tabla(4,-21,94);Q([6,91],x=>R(x,-76,4,56,CR));
toldo(6,-86,90,11,AZ,CR,9);pg('#2c4a80',10,-86,10,-102,20,-109,82,-109,92,-102,92,-86);txt('RING TOSS',51,-102,'#ffe08a',2,.5);fo(12,-88,90,-88,6,'#ffb0a0');fo(12,-102,21,-108,5);fo(27,-108,76,-108,6);fo(82,-107,91,-101,5);
// pared de globos para reventar
R(104,-98,68,98,'#c86a70');R(107,-95,62,92,'#8a4a68');N(6,j=>N(5,i=>globo(114+i*12,-87+j*14,COL[(i+j*2)%6])));Q([[126,-59],[150,-87],[138,-73]],([x,y])=>{EB(x-6,y-7,13,15,'#8a4a68');R(x-1,y-2,3,1,'#c87888');P(x,y-3,'#c87888')});R(102,-98,4,98,CR);R(170,-98,4,98,CR);R(100,-116,76,19,c0);R(102,-114,72,15,RO);txt('POP! POP!',138,-111,CR,2,.5);fo(101,-117,174,-117,6);fo(101,-98,174,-98,6);
// canaleta de los patitos, con techito a rayas
Q([184,252],x=>R(x,-52,4,52,CR));R(188,-50,64,30,'#6a9a98');N(5,i=>{const x=195+i*12.5;R(x,-52,1,4+i%2*3,MO);peluche(x,-35+i%2*3,i,COL[(i*5+1)%6])});
toldo(180,-62,80,11,TU,CR,8);R(186,-76,68,14,'#2c6a70');R(186,-76,68,1,'#8ad8d0');txt('DUCK POND',220,-72,CR,1,.5);fo(186,-77,254,-77,6,'#a8f0e0');
R(182,-20,76,20,'#c8743c');for(let x=184;x<258;x+=8)R(x,-13,6,11,sh('#c8743c',.18));R(182,-20,76,9,'#4aa0b0');R(182,-20,76,1,'#c8f4f0');N(12,i=>R(184+hs(i,71)*66,-18+i%4*2,5,1,i%2?'#8ad8d8':'#3a88a0'));R(180,-11,80,2,CR);R(180,-9,80,1,sh('#c8743c',.5));R(180,-21,3,21,CR);R(257,-21,3,21,CR);
// tres escalones y el cartel que invita a subirlos
R(279,-60,3,48,'#8a6a58');pg('#e8c890',263,-76,299,-76,306,-68,299,-60,263,-60);R(263,-76,36,1,CR);txt('STEP',281,-74,RO,1,.5);txt('RIGHT UP',283,-67,AZ,1,.5);
// el martillo: torre con su escala y la campana
R(300,Y-4,60,4,'#c89868');R(300,Y-4,60,1,CR);
{const x=310,T=Y-106;R(x-1,T-2,26,104,CR);N(10,j=>{const c=mix('#58a890','#d84a48',1-j/9);R(x+1,T+j*10,22,10,c);R(x+1,T+j*10,22,1,lt(c,.35));txt(String(100-j*10),x+18,T+j*10+3,CR,1,.5);R(x+3,T+j*10+4,3,1,CR)});R(x+7,T,5,100,'#4a3458');R(x+9,T,1,100,'#8a7898');R(x+20,T,3,100,MO+'40');fo(x-1,T+2,x-1,T+100,9);fo(x+24,T+2,x+24,T+100,9);R(x-4,Y-8,32,4,'#8a5a58');R(x-4,Y-8,32,1,'#e0a898');
 pg(c0,x-9,T-1,x-9,T-9,x+12,T-19,x+33,T-9,x+33,T-1);pg(RO,x-7,T-2,x-7,T-8,x+12,T-17,x+31,T-8,x+31,T-2);R(x+6,T-13,13,13,c0)}
R(292,Y-9,12,6,'#7a5a68');R(290,Y-11,16,3,RO);R(290,Y-11,16,1,'#f0a098');
// máquina de globos: garrafa de helio y el racimo atado al carrito
{const c=[[372,-96],[384,-101],[396,-95],[366,-84],[378,-87],[391,-85],[402,-84],[372,-73],[385,-75],[397,-73]];c.forEach(([x,y])=>L(x,y+6,385,Y-24,CR+'b0'));c.forEach(([x,y],i)=>globo(x,y,COL[(i*5+2)%6],6))}
R(383,Y-26,4,26,HI);gente(395,Y-10,{d:-1,top:'#e890a8',pelo:'#c8c0c8',big:1,vaq:'#f0e0c0',sk:SK[0],br:[[-9,9],[5,13]]});R(366,Y-14,38,12,'#5a88b0');R(366,Y-14,38,1,'#b0d4e8');cart('BALLOONS',385,Y-14,AZ);R(368,Y-31,9,18,'#a8b8c0');EB(368,Y-34,9,7,'#a8b8c0');R(374,Y-30,3,16,sh('#a8b8c0',.25));R(370,Y-37,4,4,AM);Q([372,398],x=>{EB(x-4,Y-6,8,8,MO);EB(x-2,Y-4,4,4,CR)});R(366,Y-14,38,3,'#5a88b0');R(364,Y-15,42,2,CR);
poste(0,96,AZ);g.translate(0,Y);poste(w-5,96,AM);g.translate(0,-Y);tira(4,-98,12,-100,1,7);tira(90,-100,102,-112,2,7);tira(174,-112,306,-118,22,10);tira(340,-118,w-3,-108,16,9);
aire(-24,-180,w+48,190,'20');aire(96,-60,86,62,'22');aire(-24,-26,310,28,'16');
},
piso(w,h){N(w,x=>R(x,3,1,h,'#4c3650'));for(let y=30;y<h;y+=4)N(rd(w/22),i=>R(hs(i,y)*(w-12),y,5+hs(i,y+1)*7,1,i%2?'#563f5a':'#443048'));
// caballetes del entarimado
for(let x=4;x<w;x+=52){R(x,14,6,h,'#7a5450');R(x,14,2,h,'#9a6c5c');if(x+52<w)for(let y=22;y<h;y+=46){L(x+6,y,x+52,y+36,'#6a4850',2);R(x+6,y+40,46,3,'#7a5450');R(x+6,y+40,46,1,'#9a6c5c')}}
R(0,3,w,11,'#b8845c');for(let x=0;x<w;x+=13){R(x,3,12,9,(x/13)%3?'#c08c60':'#b07c58');R(x+1,4,1,1,'#6a4850');R(x+10,4,1,1,'#6a4850');if((x/13)%2)R(x+3,8,6,1,'#a06c50')}R(0,12,w,2,'#5c4050');R(0,0,w,1,'#fffbe8');R(0,1,w,1,'#f8dcb0');R(0,2,w,1,'#a87458');
// el agua de los patitos va y vuelve por un caño de vidrio
Q([186,248],x=>{R(x,12,8,40,'#5aa0b0');R(x,12,2,40,'#b0e8e8');Q([14,40],y=>R(x-1,y,10,3,'#c8a060'))});R(186,48,70,10,'#5aa0b0');R(186,48,70,2,'#b0e8e8');Q([204,232],x=>R(x,47,4,12,'#c8a060'));D(patito(0),212,46);D(patito(1),238,47);R(214,60,16,12,'#a85a58');R(214,60,16,2,'#d88878');EB(219,63,7,7,CR);L(222,66,224,64,RO);
// lo que se cae entre las tablas: un michi con linterna junta monedas
pg('#ffe0a01c',97,82,60,62,60,92);pg('#ffe0a01c',97,82,40,70,40,90);R(24,92,92,3,'#7a5450');R(24,92,92,1,'#a87860');michi(104,92,{c:GT[3],sit:1,d:-1,vaq:'#d8b888',br:[[-8,10],[4,13]]});R(93,82,4,3,AM);N(9,i=>EB(48+i*5+(i%2)*2,88+(i%3),4,4,i%4?AM:'#e8a040'));EB(34,83,9,9,RO);R(34,87,9,1,CR);R(346,80,1,10,'#8a7890');EB(338,84,18,18,'#ffd08a28');EB(343,89,8,8,'#ffe0a0');tira(272,20,408,20,3,10);R(291,40,39,3,'#7a5450');R(291,40,39,1,'#a87860');N(4,i=>peluche(296+i*9.5,40,i,sh(COL[(i*2+1)%6],.25)));R(334,40,34,3,'#7a5450');R(334,40,34,1,'#a87860');Q([[336,'#b85a68'],[349,'#4a7a98']],([x,c])=>{R(x,28,12,12,c);R(x+5,28,2,12,AM);R(x,32,12,2,AM)});R(378,38,28,3,'#7a5450');R(378,38,28,1,'#a87860');EB(382,27,11,11,sh(AM,.2));R(382,32,11,1,CR);EB(394,30,8,8,sh(TU,.2));michi(356,103,{c:GT[0],sit:1});R(340,103,36,3,'#7a5450');R(364,95,8,8,'#c87868')
},
vivo(w,t){const Y=-16;
// aro que vuela hasta su estaca
{const u=(t%2.4)/2.4,q=min(1,u*2.2);D(tira1(u<.3?1:0),74,-20);R(82-q*24,-15-sin(q*PI)*26-q*13,7,2,'#f8e070')}
// globo que revienta y vuelve
{const u=(t*.45)%1;if(u<.75){D(memo('gl1',()=>draw(14,18,()=>globo(6,8,'#f0c050',6))),144,-68)}else if(u<.84)D(estre(0),130,-78)}
N(5,i=>{const m=(t*9+i*19)%96;if(m<66)D(i===2?real():patito(i&1),183+m,-28+(i===2?-2:0)+rd(sin(t*3+i)*.8))});
D(pesca(0,fl(t*1.3)%2),182,-33);D(pesca(1,fl(t*2)%2),232,-33);
// el flaquito, el grandote y la campana
const c=t%3.2,n=c<1?0:c<1.15?1:2,p=c<1.15?0:c<1.6?sin((c-1.15)/.45*PI/2):c<2.2?1:max(0,1-(c-2.2)/.5);D(forzudo(c>1.5&&c<2.7?1:0),282,Y-30);D(mazo(n>1&&c>2.6?0:n),318,Y-42);
R(316,Y-14-p*88,7,4,'#ffe07a');R(316,Y-11-p*88,7,1,'#a87030');
{const s=c>1.6&&c<2.5?rd(sin(t*30)):0;D(memo('camp',()=>draw(15,13,()=>{EB(2,0,11,14,'#f0b840');R(4,2,3,8,'#fff0a0');R(0,10,15,3,'#d08c38')})),315+s,Y-121);if(c>1.6&&c<2.4)D(estre(fl((c-1.6)*5)%3),302,Y-131)}
// globo que se infla en la garrafa y se va
{const u=(t*.3)%1;if(u<.55){const k=1+fl(u*9);D(memo('inf'+k,()=>draw(14,16,()=>globo(6,15-k*1.2-1,'#e06a68',k))),366,Y-52)}else al(1-(u-.55)/.45,()=>D(memo('inf5',()=>draw(14,16,()=>globo(6,8,'#e06a68',5))),366+sin(u*20)*2,Y-52-(u-.55)*120))}luz('juegos',B1,t)},
piezas:[{x:97,f:()=>S(80,56,()=>{ // colchón de aire que rebota y torre de cajas de premio
R(1,50,44,6,'#5a38a0');EB(-1,29,48,24,'#8a58d8');R(1,34,44,16,'#8a58d8');N(4,i=>{pg('#ffd048',4+i*11,31,9+i*11,31,8+i*11,51,5+i*11,51)});R(2,47,42,3,'#5a38a0');R(3,28,40,3,'#c8a0ff');R(3,28,40,1,CM);R(0,52,46,4,'#48307c');EB(20,37,7,7,CM);R(22,39,3,3,'#e8386a');
R(46,28,33,28,'#28a8a0');R(46,28,33,2,'#90f0e0');R(72,30,7,26,'#187878');R(58,28,6,28,'#ffd048');R(46,40,33,4,'#ffd048');R(49,4,29,24,'#f0486a');R(71,4,7,24,'#a82850');R(49,14,29,5,CM);R(60,4,5,24,CM);R(47,1,33,4,'#ff90a8');R(47,2,33,1,CM);EB(55,-1,7,4,CM);EB(63,-1,7,4,CM)}),pl:[[3,44,28,'b'],[47,80,54]]}],
obst:[
{b:'st',x:54,f:()=>S(16,15,()=>{ // pato de goma de los premios
EB(2,6,14,9,'#ffd81c');EB(1,0,10,9,'#ffe640');pg('#ff7a1c',-0,5,4,3,4,7);R(4,2,2,3,INK);P(4,2,c1);EB(7,8,7,5,'#f0a800');pg('#ffd81c',13,8,16,4,16,10);R(4,13,10,1,'#f0a800');R(2,8,8,2,'#38a0f0')})},
{b:'rl',v:34,n:8,fps:10,x:232,f:i=>memo('pelo',()=>giro(7,(u,v,rr)=>rr<5?CM:['#ff3c5a',CM,'#28b0f0',CM,'#ffc81c',CM][fl((at2(v,u)+PI)/(2*PI)*5.99)]))[i]},
{b:'fl',v:58,n:2,fps:9,y:[7,9],amp:1,hb:[17,10],x:338,f:i=>S(24,14,()=>{ // globo que se escapa soplando
EB(0,1,16,12,'#ff4a9a');EB(3,3,5,3,'#ffc0e0');EB(4,9,9,3,'#c82878');pg('#c82878',14,5,18,3+i*2,18,8+i*2);R(20,4+i*3,3,2,'#c8f4ff');R(21-i,9-i*4,2,2,CM)})}
]};
DAL.esc.juegos=B1;
/* ---------- risa: la casa de la risa. Espejos que deforman, el barril que gira, el cuarto torcido y dos pisos que corren ---------- */
const VI='#7a68a8',onda=x=>-100+rd(5*sin(x*PI/42));
const largo=(x,y,a,b,c)=>{const l=lt(c,.45);R(x-3*a,y-7*b,2.4*a,7*b,c);R(x+a,y-7*b,2.4*a,7*b,c);R(x-4*a,y-13*b,8*a,8*b,c);EB(x-2*a,y-12*b,4*a,6*b,l);pg(c,x-6*a,y-17*b,x-6*a,y-24*b,x-a,y-20*b);pg(c,x+a,y-20*b,x+6*a,y-24*b,x+6*a,y-17*b);EB(x-7*a,y-21*b,14*a,10*b,c);R(x-3.4*a,y-17*b,max(1,a),max(2,1.6*b),INK);R(x+2.6*a,y-17*b,max(1,a),max(2,1.6*b),INK);EB(x-2*a,y-15*b,4*a,3*b,l);R(x-a*.5,y-15*b,max(1,a),1,'#d06a6a')}; // michi estirado o aplastado
const espejo=(x,y,w,h)=>{R(x-3,y-3,w+6,h+6,'#b8803c');R(x-3,y-3,w+6,1,'#ffe09a');R(x-3,y-3,1,h+6,'#ffe09a');EB(x+w/2-6,y-9,12,9,'#d8a040');EB(x+w/2-2,y-7,4,4,RO);R(x,y,w,h,'#a8d0dc');R(x,y,w,h*.3,'#c0e0e4');L(x+3,y+h-4,x+w-5,y+3,'#ffffff60',2);Q([[-4,-4],[w+1,-4],[-4,h+1],[w+1,h+1]],([a,b])=>R(x+a,y+b,3,3,'#ffe09a'))};
const tor=(x,y,w,h,k,c=RO)=>{pg(c,x-2+k,y-2,x+w+2+k,y-2-k*.4,x+w+2,y+h+2,x-2,y+h+2);pg('#ffdc90',x+k*.8,y,x+w+k*.8,y-k*.3,x+w,y+h,x,y+h);L(x+w/2+k*.8,y,x+w/2,y+h,c);L(x+k*.4,y+h/2,x+w+k*.4,y+h/2-1,c)};
const flecha=k=>memo('fle'+k,()=>draw(144,9,()=>{for(let i=0;i<9;i++)N(9,j=>{const q=k>1?4-abs(j-4):abs(j-4);R(i*16+q+2,j,5,1,k>1?'#ffe04a':'#ff90b8')})}));
const barril=n=>memo('bar'+n,()=>draw(58,58,()=>EB(0,0,58,58,(i,j)=>{const x=i-28.5,y=j-28.5,r=hypot(x,y),a=at2(y,x)/(2*PI);if(r<9)return '#3a2c58';const q=((a*8+r*.07-n/8*2)%2+4)%2,k=clamp((r-9)/20,0,1);return mix('#3a2c58',q<1?'#e8786c':'#f8e0b0',.35+k*.6)})));
const marea=n=>memo('mar'+n,()=>draw(34,30,()=>{const q=n?2:-2;michi(17+q,28,{c:GT[4],top:TU,d:n?1:-1,br:n?[[-12,6],[10,12]]:[[-10,12],[12,6]]})}));
const mecan=n=>memo('mec'+n,()=>draw(30,24,()=>{michi(11,23,{c:GT[3],top:AZ,br:[[-5,14],[10,n?9:11]]});const y=n?9:12;R(20,y,6,5,RO);L(26,y+1,29,y-2,'#c8c0d0');R(9,3,8,2,AM)}));
const rueda=(n,r,c)=>memo('rue'+n+r+c,()=>draw(r*2+5,r*2+5,()=>{const m=r+2;N(8,i=>{const a=(i+n/3)*PI/4;R(m+cos(a)*r-1.5,m+sin(a)*r-1.5,4,4,c)});EB(m-r+1,m-r+1,r*2-1,r*2-1,c);EB(m-r+3,m-r+3,r*2-5,r*2-5,sh(c,.35));N(4,i=>{const a=(i*2+n/3)*PI/4;L(m,m,m+cos(a)*(r-3),m+sin(a)*(r-3),c)});R(m-1,m-1,3,3,CR)}));
const K1=36,K2=216,KW=110,R1={w:420,cintas:[[K1,KW,1.35],[K2,KW,.75]],lu:[[118,-142,128,30],[151,-62,60,60,1],[44,-66,98,40],[228,-76,88,48],[60,-96,14,16],[108,-94,14,16],[258,-98,14,14]],halo:[[181,-32,44,'#ffc890'],[272,-50,46,'#ffc070'],[92,-46,48,'#b0e8ff'],[371,-104,26,'#ffd890']],
fondo(w){LB=LS.risa=[];
// fachada de rayas onduladas con cornisa de olas
for(let x=4;x<w-4;x++){const T=onda(x);R(x,T,1,-T,CR);for(let y=T;y<0;y+=2){const q=fl((x+4*sin(y*.09)+200)/12)%2;if(q)R(x,y,1,2,'#78b8ac')}R(x,T-3,1,4,RO);P(x,T-4,'#ffb0a0');R(x,T+1,1,2,MO+'50')}for(let x=8;x<w-6;x+=8)foco(x,onda(x)-3);
R(4,-22,w-8,22,'#b85a68');R(4,-22,w-8,2,c6);for(let x=8;x<w-8;x+=12)pg('#d07878',x,-10,x+5,-17,x+10,-10,x+5,-3);
// entrada: carteles que se contradicen y puerta torcida
pg(c0,8,0,5,-44,27,-48,31,0);pg('#4a3460',11,0,9,-41,25,-44,28,0);pg('#6a5080',11,0,9,-41,17,-42,18,0);R(15,-20,2,2,AM);Q([[-78,'LEFT',1,AM],[-64,'RIGHT',-1,'#f0a0a8']],([y,s,q,c])=>{pg(c,q>0?6:2,y,q>0?28:32,y,q>0?34:32,y+5,q>0?28:32,y+10,q>0?6:8,y+10,q>0?6:2,y+5);txt(s,18+(q<0?2:-1),y+3,MO,1,.5)});
// tres espejos: el michi alto, el michi ancho y la nena de gelatina
R(38,-74,108,54,'#5a4a78');R(38,-74,108,2,'#8a78a8');for(let x=42;x<144;x+=8)R(x,-72,1,50,'#665688');espejo(46,-66,24,42);espejo(80,-66,28,42);espejo(118,-66,22,42);
largo(58,-25,.85,1.6,GT[0]);largo(94,-25,1.8,1.1,GT[3]);{const q=draw(24,24,()=>gente(12,23,{ch:1,top:AM,falda:RO,pelo:c2,largo:1}));for(let j=0;j<24;j++)Q([0,1],m=>g.drawImage(q,0,j,24,1,rd(117+3*sin(j*.7)),-62+j*1.6+m,24,1))}
R(38,-22,108,3,'#e8c890');R(38,-22,108,1,CR);cart('MIRRORS',92,-85,VI);
// barril giratorio: marco redondo con lamparitas
EB(181-35,-32-35,70,70,c0);EB(181-33,-32-33,66,66,AM);EB(181-30,-32-30,60,60,'#3a2c58');N(20,i=>{const a=i*PI/10+.15;if(sin(a)<.86)foco(180+cos(a)*32,-33+sin(a)*32)});R(144,-6,74,6,c0);R(144,-6,74,1,c6);
// el cuarto torcido: todo inclinado, menos la lámpara
R(224,-80,96,58,c0);R(224,-80,96,1,c6);R(228,-76,88,48,'#e8c088');for(let x=228;x<316;x+=8){L(x+6,-76,x,-28,'#d8a878');EB(x+2,-66,3,3,'#e88878');EB(x+1,-52,3,3,'#e88878')}pg('#9a6a58',228,-28,228,-31,316,-46,316,-28);L(228,-31,315,-46,'#e8c0a0');
pg('#8a5a50',244,-36,246,-49,264,-52,266,-39,263,-39,262,-48,249,-46,247,-36);pg(CR,241,-48,268,-53,268,-51,241,-46);EB(247,-53,6,5,'#6ab8a8');pg('#e8d0a0',256,-51,259,-59,262,-52);tor(292,-70,14,14,5,'#8a5a50');EB(276,-70,11,9,'#d86a68');R(281,-76,1,6,MO);pg('#7a5a98',228,-31,228,-56,236,-54,238,-33);R(231,-46,1,2,AM);R(228,-28,92,3,CR);cart('CROOKED ROOM',272,-91,VI);
N(5,i=>{R(234+i*18,-17,10,4,'#5a3450');R(236+i*18,-16,6,1,'#c8e8e8')});
// torre torcida con la escalera que sube en zigzag
pg('#b0a0c8',334,0,338,-112,406,-118,412,0);pg('#9888b8',392,0,390,-117,406,-118,412,0);for(let y=-108;y<-4;y+=9)N(5,i=>R(340+i*13+(y%2)*6,y,8,1,'#c4b8d8'));pg(c0,330,-110,374,-142,414,-116);pg(RO,335,-111,374,-139,409,-117);pg(c6,335,-111,374,-139,372,-134,345,-111);R(373,-150,1,10,MO);pg(AM,374,-150,384,-147,374,-144);N(6,i=>foco(336+i*14.4,-109-i*1.3));
{const e=(a,b,y0,q)=>{const n=8;N(n,i=>{const u=i/n,x=a+(b-a)*u,y=y0-i*5-(i%3)*1.2,m=(b-a)/n;pg(c4,x,y,x+m,y-(i%2?2:-1),x+m,y+6,x,y+6);L(x,y,x+m,y-(i%2?2:-1),CR);if(i%2)R(x+m/2,y-11,1,11,'#8a5a60')});L(a,y0-11,b,y0-46,'#8a5a60',2)};e(340,404,-6);R(396,-48,14,4,c4);R(396,-48,14,1,CR);e(400,350,-48);R(338,-90,16,4,c4);R(338,-90,16,1,CR)}
pg('#5a4070',342,-90,345,-108,356,-109,355,-90);pg(AM,344,-90,347,-106,354,-107,353,-90);tor(376,-112,12,14,-4);cart('EXIT',384,-94,VE);
// letras que bailan
N(9,i=>{const l='FUN HOUSE'[i];if(l===' ')return;const x=119+i*13.6,y=-132+[2,-5,1,0,-4,3,-3,2,-4][i],k=[2,-2,1,0,-1,2,-2,1,-1][i],c=[RO,AZ,'#c87838',0,TU,VI,RO,AZ,'#c87838'][i];pg('#5a3450',x-1+k,y-1,x+13+k,y-1,x+13-k,y+19,x-1-k,y+19);pg(c,x+k,y,x+12+k,y,x+12-k,y+18,x-k,y+18);txt(l,x+3,y+2,CR,2);R(x+5,y+18,2,14,'#5a3450');foco(x+1+k,y-3)});
tor(62,-95,10,13,3,c0);tor(110,-93,10,13,-3,c0);michi(66,-79,{c:GT[2],sit:1});
// pilares de caramelo que cierran la fachada
Q([0,w-7],x=>{for(let y=-104;y<0;y++)N(7,i=>P(x+i,y,((i+y+400)%12)<6?RO:CR));R(x+5,-104,2,104,MO+'38');R(x-1,-106,9,3,AM);EB(x-1,-114,9,9,TU);P(x+1,-112,CR);R(x-1,-4,9,4,MO)});
R(42,-5,100,5,c0);R(42,-5,100,1,c6);michi(58,-5,{c:GT[0],atras:1,sit:1});michi(94,-5,{c:GT[3],atras:1,sit:1});gente(130,-5,{ch:1,atras:1,pelo:c2,largo:1,top:AM,falda:RO});
aire(-24,-180,w+48,190,'1e');aire(-24,-26,w+48,30,'22');aire(330,-60,84,60,'24');
},
piso(w,h){ // la sala de máquinas: rodillos, engranajes y ladrillo
R(0,3,w,h,'#54406a');for(let j=0;j<h/7;j++)for(let i=0;i<=w/15;i++){const x=i*15-(j%2)*7;R(x,14+j*7,14,6,mix('#66507c','#4a3860',hs(i,j)*.8+min(.2,j*.01)));if(hs(j,i)>.8)R(x,14+j*7,14,1,'#8a7098')}
R(0,3,w,10,'#c8a070');for(let x=0;x<w;x+=10)R(x,3,9,9,(x/10)%2?'#d8b484':'#b88a68');R(0,12,w,2,'#5a3450');R(0,0,w,1,'#fffbe8');R(0,1,w,1,'#f8dcb0');R(0,2,w,1,'#a87458');
Q([[K1,1],[K2,0]],([x,k])=>{const c=k?'#e0a830':'#d8709a';R(x-3,3,KW+6,30,'#3a2c50');R(x-3,14,KW+6,19,sh(c,.25));R(x-3,14,KW+6,1,lt(c,.4));R(x-3,32,KW+6,2,'#3a2c50');R(x,3,KW,10,k?'#1f5a58':'#6a2450');R(x,0,KW,1,'#fffbe8');R(x,1,KW,2,k?'#f8d850':'#ff9cc0');for(let i=0;i<KW;i+=10)R(x+i,1,5,2,k?'#38907c':'#a84878');Q([x-4,x+KW-3],q=>{R(q,3,7,12,'#a8a0c0');R(q,3,7,1,CR);R(q+2,7,3,3,MO)});
 txt(k?'FAST':'SLOW',x+KW/2,18,CR,2,.5);Q([16,28,84,96],q=>N(7,j=>R(x+q+(k?3-abs(j-3):abs(j-3)),20+j,3,1,CR)));
 R(x+24,34,4,60,'#8a7898');R(x+82,34,4,60,'#8a7898');R(x+10,60,90,3,c7);R(x+10,60,90,1,'#e0a870')});
// motor y caldera de aire comprimido
R(156,40,50,30,'#5a88a0');R(156,40,50,2,'#a8d0d8');R(200,42,6,28,sh('#5a88a0',.3));EB(162,46,14,14,CR);EB(164,48,10,10,'#e8f4f0');L(169,53,172,49,RO);N(4,i=>R(181+i*5,47,3,14,'#3a5a78'));Q([160,196],x=>R(x,70,6,5,'#3a2c50'));R(152,75,58,3,c7);R(152,75,58,1,'#e0a870');tl('#c87858',3,156,52,146,52,146,30);tl('#c87858',3,206,52,216,52,216,30);
N(6,i=>R(352+i*9,40+i%2*4,6,7,COL[i]));R(348,50,58,3,c7);R(348,50,58,1,'#e0a870');EB(366,76,16,16,'#ffd08a28');EB(371,80,7,8,LU);R(374,66,1,14,'#8a7898');michi(388,96,{c:GT[1],sit:1,d:-1});R(360,96,42,3,c7);R(8,64,20,2,c7);EB(12,54,9,10,'#ff90a0')
},
vivo(w,t){luz('risa',R1,t);
Q([[K1,1.35,38],[K2,.75,-26]],([x,k,v])=>{const o=((-t*v)%16+16)%16;g.drawImage(flecha(k),fl(o),0,KW,9,x,3,KW,9)});
D(barril(fl(t*8)%8),152,-61);{const n=fl(t*2.2)%2;D(marea(n),164,-37+n)}
const n=fl(t*4)%3;D(rueda(n,11,'#d8a050'),34+18,42);D(rueda(2-n,8,'#c87868'),34+42,48);D(rueda(2-n,11,'#8ab0a8'),K2+20,42);D(rueda(n,8,'#d8a050'),K2+44,48);D(mecan(fl(t*2)%2),K1+70,37);
{const u=(t*.32)%1,x=300-u*50;D(memo('pelR'+fl(u*8)%2,()=>draw(8,8,()=>{EB(0,0,8,8,CR);if(fl(u*8)%2)R(0,3,8,2,RO);else R(3,0,2,8,RO)})),x+4,-31-(x+8-228)*.17-8)} // la pelota que rueda para arriba, según se mire
N(3,i=>{const y=abs(sin(t*2.6+i*1.3))*9;R(255+i*18,-19-y,2,2,'#e8f8f0')});
D(memo('sale'+(fl(t*1.6)%2),()=>draw(24,24,()=>{const q=fl(t*1.6)%2;michi(12,23,{c:GT[0],top:'#e890a8',br:q?[[-8,8],[8,13]]:[[-8,13],[8,8]]})})),340,-113);N(3,i=>{const a=t*3+i*2.1;R(351+cos(a)*9,-114+sin(a)*3,2,2,'#ffe07a')})},
piezas:[{x:346,f:()=>S(50,54,()=>{ // baúl de disfraces y sombrerera, medio chuecos
R(0,29,49,24,'#e83c68');R(0,29,49,3,'#ff90a8');R(41,29,8,24,'#a82050');Q([5,34],x=>{R(x,29,5,24,c3);P(x+2,36,'#8a4a20');P(x+2,46,'#8a4a20')});R(18,36,12,9,c3);R(22,39,4,4,'#5a2040');R(0,51,49,2,'#7a1840');R(-0,27,50,3,CR);R(0,27,50,1,CM);
R(24,5,24,22,'#38a8e0');N(4,i=>R(26+i*6,7,3,20,'#a0e4ff'));R(42,5,6,22,'#1f70a8');R(23,3,26,4,c3);R(23,3,26,1,CM);EB(30,-1,6,4,'#e83c68');EB(37,-1,6,4,'#e83c68')}),pl:[[0,24,27],[24,49,51]]}],
obst:[
{b:'pp',n:3,per:2.6,duty:.4,hbA:[13,17],hbI:[0,0],x:158,f:i=>S(18,i?i>1?20:13:11,(w,h)=>{ // caja sorpresa: sale un michi de resorte
const y=h-10;if(i>1){N(3,j=>L(5,y-j*2,12,y-1-j*2,'#6a7298'));pg('#ff9a3c',3,5,3,-1,8,2);pg('#ff9a3c',10,2,14,-1,14,5);EB(2,0,13,9,'#ff9a3c');EB(6,4,6,4,CM);R(5,3,1,2,INK);R(11,3,1,2,INK);P(8,4,'#e83c68');R(5,8,7,1,'#38c0a8')}R(1,y,16,10,'#ffd028');R(1,y,16,2,i?'#fff0a0':'#ff9a2c');R(4,y+3,3,5,'#7a48c8');R(11,y+3,3,5,'#7a48c8');R(13,y,4,10,'#e08820');if(i===1){R(1,y-3,16,2,'#ff9a2c');R(3,y-1,3,1,CM);R(11,y-1,3,1,CM)}})},
{b:'wk',n:2,v:26,fps:5,hb:[17,9],x:236,f:i=>S(26,13,()=>{ // zapatones que caminan solos
Q([[12,i?0:3,'#d02850','#ff6a80'],[0,i?3:0,'#e8344c','#ff8a90']],([x,y,c,l])=>{EB(x,y+4,10,6,c);R(x+4,y+4,9,6,c);R(x+8,y,5,6,c);R(x+1,y+5,4,1,l);R(x,y+8,13,2,'#5a1838');R(x+5,y+3,3,2,CM);R(x+6,y+5,2,1,CM);R(x+8,y-0,5,2,'#ffd028')})})},
{b:'hg',x:324,y:[7,7],hb:[21,11],f:()=>S(24,92,()=>{ // DUCK!: agacharse, y un pato
L(12,0,12,74,'#ffe8a0');R(9,0,7,3,c3);g.translate(0,74);R(0,0,24,17,'#1f58c0');R(0,0,24,1,'#80b8ff');R(1,1,22,15,'#2f78e8');txt('DUCK!',12,2,CM,1,.5);EB(9,10,8,5,'#ffe040');EB(6,7,5,5,'#ffe040');R(4,9,2,1,'#ff8a1c');P(7,8,INK)})}
]};
DAL.esc.risa=R1;
}
camino(31, { st: 'feriaTx', say: ['LA FERIA', 'THE FAIR', 'A FEIRA'], cartel: ['STATE FAIR', '#d84a48', '#ffffff', '#1f3a8a'], base: '#ffd0a0', bajo: '#4a3440',
  salida: () => RK.salida({ wall: '#f4e4c4', line: '#d0b8a0', cap: '#d84a48', capS: '#a83438', frame: '#f4c048', door: '#3a6aa8', plain: 1 }),
  inicio: 'portal', final: 'rueda', mazo: ['explanada', 'comidas', 'juegos', 'establo', 'laguna', 'risa'], foto: ['explanada', 20], ...DAL });
}
