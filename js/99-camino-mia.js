'use strict';
/* ============ Miami: del atardecer al neon ============ */
{
const MIA = { esc: {} };
/* Miami: el cielo de sorbete y el mar (lejos), la arena de South Beach (inicio), Ocean Drive de noche (final) y el murito de coral (cola). */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k);
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+9.1)*43758.5453;return q-fl(q)};
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q};
const ME='#a0e0c8',RO='#f8b0c0',LI='#f8e8a0',LV='#c0b0e8',CR='#fff4e0',TQ='#3ab0b8',NI='#241c50',NR='#ff5a9a',NC='#50e0e8',NV='#b070ff',NA='#ffd860',CO='#f0705c',DA='#ffc890',Z='#fffdf4',AR='#f8dcae',AS='#dcae88',MA='#a87858',MO='#5a4a78',LU='#ffdc90';
const G0='#e8954a',G1='#6a6478',G2='#f4e6d0',G3='#a89cac',G4='#c88a58',GR=['#2f7a68','#4a9c70','#84c07c'],GN=['#1c3a58','#2c5a68','#4a8474'];
const sh=(c,k=.22)=>mix(c,'#5a4a90',k),no=(c,k=.42)=>mix(c,NI,k);

/* ---------- lejos: mira al este, así que el sol no se ve: se ve el cielo rosa de enfrente y la luna que sale del mar ---------- */
const LUZ=[
 {ci:['#58b4dc','#8ad0e0','#b8e4e0','#ffe8cc','#ffcfae'],n:[Z,'#ffe0d0','#f0b8bc'],ag:['#b4ece0','#4cbcc0','#2a98ac'],br:'#e8fff4',ce:'#1c80a0',to:[CR,'#c8b8cc','#7a9cb8'],ve:'#b0dcdc',k:.34,is:'#5aa090',tr:['#fff8ec','#f0d0cc','#c0a8c0','#9a90b8']},
 {ci:['#6a70c0','#b088cc','#ff9aa8','#ffb48c','#ffdc9c'],n:['#ffdcb8','#ff9aa8','#b070a8'],ag:['#ffc4a8','#b884b0','#6272a8'],br:'#fff0c0',ce:'#4a5490',to:['#ffd8b8','#b888a8','#ffe8a0'],ve:'#e898a8',k:.36,is:'#7a6a98',tr:['#ffd0b0','#e888a0','#9a68a8','#6a5498']},
 {ci:['#120e34','#241c50','#3c2870','#6c3888','#b8508c'],n:['#8a4a90','#5a3480','#3a2464'],ag:['#a04c90','#3c2c74','#1e1a4c'],br:'#e8d8ff',ce:'#14123c',to:['#4a3a7c','#342860','#ffd880'],ve:'#6a3a80',k:.3,is:'#241c4c',tr:['#7a5098','#543a80','#382a66','#281e52']}];
const PF=640,UP=80;
const frond=(cx,cy,ax,ay,dr,n,c,l=7)=>{for(let i=0;i<=n;i++){const u=i/n,X=cx+ax*u,Y=cy+ay*u+dr*u*u,m=max(1,(1-abs(u-.42)*1.35)*l);L(X,Y,X+(ax<0?-1:1)*m*.35,Y+m,i%3?c[1]:c[0])}for(let i=0;i<=n;i++){const u=i/n;R(cx+ax*u,cy+ay*u+dr*u*u,2,1,c[2])}};
// palmera de coco: x, y = pie; le = cuánto se inclina
const palm=(x,y,h,le,s=1,o={})=>{const c=o.c||GR,t=o.t||'#b08a70',X=x+le,Y=y-h;for(let i=0;i<=h;i++){const u=i/h,w=max(1,(i<4?6-i*.4:4-u*1.4)*(s>.6?1:s*1.4)),a=x+le*u*u-w/2;R(a,y-i,w,1,i%5===0?sh(t,.4):t);if(w>2)R(a,y-i,1,1,lt(t,.35))}
  for(const [a,b,d] of [[-20,-14,16],[20,-14,17],[-27,-3,20],[26,-4,20]])frond(X,Y,a*s,b*s,d*s,abs(a*s),[sh(c[0],.25),c[0],c[0]],7*s);
  if(s>.6)for(const [a,b] of [[-4,1],[1,2],[3,-1]]){EB(X+a-1,Y+b,5,5,o.co||'#8a9a50');P(X+a,Y+b+1,lt(o.co||'#8a9a50',.4))}
  for(const [a,b,d] of [[-25,-13,22],[25,-13,24],[-12,-21,14],[12,-21,14],[-15,2,16],[16,1,17],[1,-22,9]])frond(X,Y,a*s,b*s,d*s,max(4,max(abs(a),12)*s),c,8*s)};
const torre=(x,w,h,q,i)=>{const [a,b,l]=q.to,f=c=>mix(c,q.ve,q.k),c=f(i%3===1?mix(a,RO,q===LUZ[2]?.12:.4):a);R(x,-h,w,h+2,c);R(x+w-max(2,w*.3),-h,max(2,w*.3),h+2,f(b));if(i%4===0){R(x+2,-h-4,w-4,4,c);R(x+w/2,-h-10,1,6,f(b))}else if(i%4===2)pg(c,x,-h,x+w,-h-5,x+w,-h);else R(x+1,-h-2,w-2,2,f(b));for(let y=-h+3;y<-3;y+=3)for(let k=1;k<w-1;k+=2)if(hs(x+k,y)>(q===LUZ[2]?.42:.35))P(x+k,y,q===LUZ[2]?(hs(k,y)>.8?NC:l):mix(c,l,.6))};
const mar=q=>draw(PF,UP+max(130,H),()=>{g.translate(0,UP);
  for(const d of [0,-PF]){g.save();g.translate(d,0);
    for(let i=0;i<15;i++){const x=392+i*11+hs(i,2)*5;torre(rd(x),rd(7+hs(i,4)*5),rd(15+24*sin(PI*(i+.7)/15.5)*(.5+hs(i,3)*.75)),q,i)}
    for(let i=0;i<7;i++)torre(rd(94+i*10+hs(i,6)*3),rd(6+hs(i,7)*5),rd(8+hs(i,8)*15),q,i+3);
    for(const [a,b,m] of [[372,590,7],[70,186,6]])for(let x=a;x<b;x++){const e=min(1,(x-a)/14,(b-x)/14),y=rd(m*e*(.55+.25*sin(x*.31)+.25*sin(x*.13+1)));R(x,-y,1,y+1,mix(q.is,q.ve,x%5<2?.2:.34));P(x,0,mix(q.br,q.ag[1],.3))}
    g.restore()}
  GRAD(0,1,PF,64,q.ag,9);for(let y=65;y<max(130,H);y++)R(0,y,PF,1,mix(q.ag[2],q.ce,clamp((y-65)/110,0,.6)));for(let i=0;i<150;i++){const y=66+fl(hs(i,41)*(max(130,H)-70)),x=hs(i,42)*PF,n=6+hs(i,43)*16;R(x,y,n,1,mix(q.ag[2],i%3?q.br:q.ag[1],.12+hs(i,44)*.22));if(i%4===0)R(x+n*.3,y+2,n*.5,1,mix(q.ag[2],q.br,.14))}R(0,1,PF,1,q.br);
  for(let i=0;i<340;i++){const y=fl(hs(i,1)**1.5*70)+3,x=hs(i,2)*PF;R(x,y,3+y/6,1,mix(q.ag[1],i%3?q.br:q.ce,.18+hs(i,3)*.34))}
  if(q===LUZ[2])for(let i=0;i<70;i++){const x=i<48?390+hs(i,31)*180:92+hs(i,31)*84,y=2+hs(i,32)*16;R(x,y,3+hs(i,33)*4,1,[NR,NC,'#ffd880',NV][i%4]+'80')}
});
const nube=(x,y,w,q,n)=>{for(let j=0;j<n;j++){const u=j/max(1,n-1),a=rd(w*(.36*(1-u)**1.6)+(j%2)*3),b=rd(w*(.3*(1-u))+(j%3)*2);R(x+a,y+j*3,w-a-b,3,q.n[u<.55?0:1]);R(x+a+3,y+j*3-1,(w-a-b)*.45,1,q.n[0])}R(x+w*.1,y+n*3,w*.7,1,q.n[2]);R(x+w*.24,y+n*3+2,w*.34,1,q.n[2])};
const PN=560,nubes=(q,h)=>draw(PN,h,()=>{const v=h>150,N=v?13:6;for(let i=0;i<N;i++){const x=rd((i*211+hs(i,2)*50)%PN),y=rd(5+(i+.4)/N*(h-26)),w=rd(28+hs(i,3)*46);for(const d of [-PN,0,PN])nube(x+d,y,w,q,2+i%2)}});
// la tormenta del verano: coliflor con yunque, base chata y cortina de lluvia
const TB=[[34,79,10],[50,78,13],[70,79,14],[92,79,14],[112,80,11],[124,82,7],[46,66,12],[64,64,14],[84,63,15],[103,67,12],[56,52,12],[75,49,14],[94,53,12],[64,38,11],[84,36,12],[72,26,10],[88,25,9]];
const torm=q=>draw(170,110,()=>{const [a,b,c,d]=q.tr;for(let i=0;i<44;i++)L(38+i*2,84,31+i*2,109,(i%3?d:c)+(i%2?'50':'30'));
  R(22,9,122,5,b);R(12,6,140,4,a);R(30,3,96,3,a);R(34,13,84,3,c);
  for(const [x,y,r] of TB)EB(x-r,y-r,r*2,r*2,c);for(const [x,y,r] of TB)EB(x-r-1,y-r-1,r*1.75,r*1.75,b);for(const [x,y,r] of TB){EB(x-r,y-r-1,r*1.25,r*1.1,a);EB(x-r*.5,y-r*.5,r*1.2,r*1.1,b);EB(x-r*.8,y-r*.75,r*.6,r*.5,lt(a,q===LUZ[2]?.12:.4))}
  R(22,84,108,5,c);R(30,88,92,2,d);R(24,80,20,4,b);R(112,81,24,4,c)});
const rayo=k=>draw(170,110,()=>{for(const [x,y,r] of k?TB.slice(1,8):TB.slice(4)){for(const [m,a] of [[1,'#ff8ad038'],[.75,'#ff9ad848'],[.5,'#ffb8e058'],[.25,'#ffe0f068']])EB(x-r*m,y-r*m,r*2*m,r*2*m,a)}if(k)tl('#fff8e0',1,84,88,80,95,86,98,81,109)});
const lunaC=q=>draw(112,112,()=>{for(const [m,a] of [[54,'12'],[38,'1c'],[25,'34']])EB(56-m,56-m,m*2,m*2,(q===LUZ[2]?'#e8c8ff':'#ffe8d0')+a);const c=q===LUZ[2]?'#fff8e4':q===LUZ[1]?'#ffe8c8':'#f4f8f0';EB(41,41,30,30,c);for(const [x,y,r] of [[47,48,7],[57,46,5],[52,58,8],[62,56,5]])EB(x,y,r,r,mix(c,q.ci[1],.2))});
const crucero=q=>draw(64,24,()=>{const c=mix(CR,q.ve,q===LUZ[2]?.4:.16),s=mix(c,q.ce,.3),l=q===LUZ[2]?'#ffe090':q.ce;pg(c,0,14,63,12,57,22,5,22);R(3,20,55,2,mix(TQ,q.ve,.2));R(6,9,49,5,c);R(10,5,40,4,c);R(15,2,30,3,c);R(6,13,49,1,s);R(10,8,40,1,s);for(let i=0;i<22;i++){P(8+i*2,11,l);if(i<18)P(12+i*2,7,l);if(i<13)P(17+i*2,4,l);if(i%2)P(6+i*2,17,l)}pg(mix(CO,q.ve,.2),36,2,38,-3,43,-3,42,2)});
// avioneta que arrastra un cartel, como en la playa de verdad
const avio=(q,f)=>draw(96,13,()=>{const c=mix(CO,q.ve,.15),s=mix(CR,q.ve,.2);R(0,3,58,9,s);R(0,3,58,1,lt(s,.4));R(0,11,58,1,mix(s,MO,.3));txt('HOLA PLAYA',29,5,mix('#c83a78',q.ve,.1),1,.5);L(58,7,74,7,mix(MO,q.ve,.3));R(76,5,15,4,c);R(74,2,3,5,c);R(80,3,9,1,s);R(84,4,3,2,'#c8f0f4');R(91,f?3:5,1,f?8:4,s);if(q===LUZ[2]){P(76,2,'#ff6a6a');P(85,9,'#8affc8')}});
const cayos=q=>draw(520,64,()=>{const f=(c,k=.42)=>mix(c,q.ve,k),G=(q===LUZ[2]?GN:GR).map(c=>f(c)),z=f(q===LUZ[2]?'#6a5a88':AR,.25);for(const [x,w] of [[30,86],[300,58],[430,34]]){EB(x-4,54,w+8,9,mix(q.ag[1],q.ce,.4));EB(x,52,w,8,z);EB(x+4,46,w*.7,10,G[1]);EB(x+w*.4,48,w*.45,8,G[0]);R(x-2,59,w+4,1,q.br);for(let i=0;i<w/13-1;i++)palm(x+12+i*13,54,rd(17+hs(i,x)*13),rd((hs(i,x+1)-.5)*12),.36,{c:G,t:f('#8a6a68')})}});
let va=0,uu=-1e9,tt=0;
const peli=f=>memo('pel'+f,()=>draw(13,7,()=>['##.........##|..##.....##.|....#####....|......###...|.........##..','.............|......#......|...#######...|.##..####.##.|#.......##..#'][f].split('|').forEach((l,y)=>[...l].forEach((c,x)=>{if(c==='#')P(x,y,'#5a4a80')}))));
MIA.lejos=(F,u,av)=>{
  const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t;MIA.va=va;
  const alto=H>W?1:0,k=clamp((va-.06)/.72,0,1)*2,a=min(1,fl(k)),e=k-a,hz=rd(F-66-alto*8),id=W+'x'+H,hc=GY-66-alto*8,q=LUZ[rd(k)],sx=rd(W*(alto?.66:.74));
  const capa=(n,f)=>LUZ.map((q,i)=>memo('l'+n+i+id,()=>f(q,i)));
  const pone=(c,Q,off,y,cruza)=>{const x0=-((rd(off)%Q+Q)%Q);for(const [cv,al] of [[c[a],cruza?1-e:1],[c[a+1],e]]){if(al<=0||(cv===c[a]&&e===1))continue;g.globalAlpha=al;for(let x=x0;x<W;x+=Q)D(cv,x,y)}g.globalAlpha=1};
  pone(capa('cielo',(q,i)=>draw(W,H,()=>{GRAD(0,0,W,hc+4,q.ci,q.ci.length*(alto?6:4));R(0,hc+4,W,H,q.ci[4]);if(i===2)for(let j=0;j<(alto?110:60);j++){const x=hs(j,61)*W,y=hs(j,62)**1.3*hc*.8;P(x,y,j%3?'#c8a8e8':'#fff4dc');if(j%17===0){R(x-1,y,3,1,'#e8d8ff');R(x,y-1,1,3,'#e8d8ff')}}})),W,0,0);
  const mu=clamp((va-.3)/.6,0,1),my=rd(hz+18-mu*(alto?128:78));
  if(mu>0)pone(capa('luna',lunaC),1e4,56-sx,my-56,1);
  const tx=c=>((c-u*.03)%PN+PN)%PN-170,ty=hz-109;for(const [o,y] of alto?[[150,0],[470,-96]]:[[170,0]]){const c=capa('torm',torm),X=tx(o);if(X>W)continue;if(!y){D(c[a],X,ty);if(e){g.globalAlpha=e;D(c[a+1],X,ty);g.globalAlpha=1}const m=(t+1)%4.7,f=m<.1?1:m>.22&&m<.75?(.75-m)*1.7:0;if(f>0){g.globalAlpha=f;D(memo('rayo'+(fl((t+1)/4.7)%2),()=>rayo(fl((t+1)/4.7)%2)),X,ty);g.globalAlpha=1}}}
  memo('rayo0',()=>rayo(0));memo('rayo1',()=>rayo(1));
  pone(capa('nubes',q=>nubes(q,hc-8)),PN,u*.02+t*1.5,0,1);
  {const c=capa('av0',q=>avio(q,0)),d=capa('av1',q=>avio(q,1)),X=(t*15+W*.7)%(W+220)-110;g.globalAlpha=clamp((1.6-k)*4,0,1);if(k<1.6)D((fl(t*12)%2?c:d)[rd(k)],X,(alto?hc*.42:36)+sin(t)*2);g.globalAlpha=1}
  pone(capa('mar',mar),PF,rd(u*.05),hz-UP);
  {const X=((u*-.05+t*1.2+W*.35)%(W+80)+W+80)%(W+80)-70;D(capa('cru',crucero)[rd(k)],X,hz-19)}
  if(mu>.12)for(let y=2;y<F-hz;y+=2){const n=(3+y*.17+3*sin(y*2.1+t*1.3))*min(1,mu*1.6);R(sx-n+2*sin(y*1.3+t),hz+y,n*2,1,k>1.5?(y%3?'#fff0d8':'#d8a8e8'):(y%3?'#fff0d0':'#ffc8b8'))}
  pone(capa('cayos',cayos),520,u*.14+60,F-66,0);
  // bajo el agua (solo se ve en los vacíos): una tortuga y un cardumen
  {const X=((u*-.5+t*7)%(W+190)+W+190)%(W+190)-60,y=F+(alto?58:36);const tor=f=>memo('tor'+f,()=>draw(24,14,()=>{const c='#4a9a90';EB(6,3,13,8,c);EB(8,3,8,5,'#7cc0a0');EB(18,4,6,5,c);P(22,6,INK);pg('#3a8088',14,9,f?18:10,f?13:14,11,9);R(4,f?4:8,4,2,'#3a8088')}));tor(0);tor(1);peli(0);peli(1);D(tor(fl(t*2)%2),X,y+2*sin(t));D(memo('car',()=>draw(40,20,()=>{for(const [x,y,c] of [[4,3,'#ffc070'],[16,9,'#ff90a8'],[28,4,'#ffc070'],[24,15,'#ff90a8']]){EB(x,y,7,4,c);pg(c,x+1,y+2,x-3,y,x-3,y+4);P(x+5,y+1,INK)}})),X-62,y+8+2*sin(t+2))}
  for(let i=0;i<(alto?9:5);i++){const j=i%5,m=((t*13+(i>4?W*.6:0))%(W+90))-40-abs(j-1)*13,y=(alto?hc*(i>4?.3:.62):52)+(j-1)*7*(j>1?1:1)+sin(t*1.1+(i>4?2:0))*4;D(peli(sin(t*4-j*.9)>.1?1:0),m,y)}
};

/* ---------- piezas del lugar ---------- */
// persona sin contorno: x centro, y pies. br = manos; sit sentada; ch chica; malla = sin remera
const gen=(x,y,o={})=>{const d=o.d||1,n=o.ch?1:0,al=n?15:21,s=o.sk||SKINS[1],T=y-al,top=o.top||TQ,bot=o.bot||MO,pe=o.pe||'#4a3438',F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,T+b,w,h,c),py=al-(n?5:7);
  if(o.sit){F(-2,py-1,8,3,o.pi||bot);F(4,py+1,2,al-py-1,o.pi||bot)}else if(!o.busto){F(-2,py,2,al-py,o.pi||s);F(1,py,2,al-py,o.pi||s);F(-2,al-1,3,1,o.za||sh(s,.3));F(1,al-1,3,1,o.za||sh(s,.3));F(-3,py-2,7,4,bot)}
  if(o.fa)pg(o.fa,x-3,T+py-3,x+4,T+py-3,x+6,T+py+4,x-5,T+py+4);F(-3,7,7,py-8,o.nu?s:top);F(-3,7,1,py-8,sh(o.nu?s:top,.3));if(o.nu===2)F(-3,8,7,3,top);
  EB(x-4,T,9,8,s);F(-3,0,7,2,pe);F(-4,1,3,o.la?9:4,pe);if(o.rod)EB(x-d*2-2,T-3,6,5,pe);if(o.gaf)F(0,3,5,2,INK);else{P(x+d,T+4,INK);P(x+d*3,T+4,INK)}F(1,6,2,1,'#b8604c');if(o.big)F(0,5,5,1,pe);
  if(o.pa){R(x-7,T+1,15,1,'#e0b868');EB(x-4,T-3,9,5,'#f0d088');R(x-4,T,9,1,o.pa)}if(o.go){F(-4,-1,8,3,o.go);F(3,1,4,1,sh(o.go,.3))}
  (o.br||[[-4,13],[4,13]]).forEach((m,i)=>{L(x+(i?3:-3),T+8,x+m[0],T+m[1],o.nu?sh(s,i?.02:.2):sh(top,i?.05:.25),2);R(x+m[0],T+m[1],2,2,s)})};
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||G0,cl=lt(c,.45),co=sh(c,.35),h=o.sit?16:20,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
  if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
  R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,lt(top,.4));else EB(x-1,T+10,5,6,cl);
  pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
  const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK);if(o.gaf){R(e-5,T+3,4,3,INK);R(e+2,T+3,4,3,INK);R(e-1,T+4,3,1,INK);P(e-4,T+4,NC);P(e+3,T+4,NC)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co);if(o.mo){R(x-3,T+10,3,2,o.mo);R(x+1,T+10,3,2,o.mo);P(x,T+10,INK)}
  (o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,c)=>{const s=sh(c,.3);EB(x-8,y-7,16,8,c);EB(x-2,y-6,9,6,lt(c,.12));R(x-1,y-7,1,3,s);R(x+2,y-7,1,3,s);tl(s,2,x+7,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);P(x-9,y-4,INK);P(x-8,y-3,INK);P(x-7,y-4,INK);P(x-4,y-4,INK);P(x-3,y-3,INK);P(x-2,y-4,INK);P(x-6,y-2,'#d06a6a')};
const cangre=(x,y,c='#e87858',k=0)=>{EB(x-5,y-7,11,6,c);R(x-3,y-6,5,1,lt(c,.4));for(const a of [-1,1]){for(let i=0;i<3;i++)L(x+a*(3+i),y-3,x+a*(5+i*2),y-(i===k?1:0),sh(c,.3));L(x+a*5,y-5,x+a*8,y-9-k,c);EB(x+a*8-2,y-12-k,4,4,c);R(x+a*2,y-10,1,3,c);R(x+a*2-(a<0?1:0),y-11,2,2,Z);P(x+a*2,y-10,INK)}};
const sombri=(x,y,h,r,a,b,le=0)=>{L(x,y,x+le,y-h,CR,1);L(x+1,y,x+le+1,y-h,'#c8a898',1);const X=x+le,Y=y-h;for(let i=0;i<6;i++){const u=-r+i*r/3,v=u+r/3;pg(i%2?a:b,X,Y-r*.5,X+u,Y+2+le*u/r*.4,X+v,Y+2+le*v/r*.4)}R(X-1,Y-r*.5-2,2,3,CR)};
const toalla=(x,y,w,a,b)=>{pg(sh(AS,.1),x+2,y+1,x+w,y+1,x+w-3,y-4,x+5,y-4);pg(a,x,y,x+w,y,x+w-4,y-5,x+4,y-5);for(let i=1;i<4;i++)pg(b,x+w*i/4,y,x+w*i/4+3,y,x+w*i/4+2,y-5,x+w*i/4,y-5)};
const reja=(x0,y0,x1,y1,h,c,n)=>{for(let i=0;i<=n;i++){const u=i/n;R(x0+(x1-x0)*u,y0+(y1-y0)*u-h,2,h,c)}L(x0,y0-h,x1,y1-h,c,2);L(x0,y0-h*.5,x1,y1-h*.5,c,1)};

/* ---------- playa: la arena de South Beach al final de la tarde, entre dos casillas de salvavidas que no se parecen en nada ---------- */
const E1={w:400,perfil:[[158,12,34],[328,-12,34]],
fondo(w){const py=x=>-rd(perfilE(E1,x)),om=x=>-27+rd(2*sin(x*.05)+1.2*sin(x*.13+1));
  // orilla, arena mojada y arena seca peinada por el viento
  for(let x=-24;x<w+24;x++){const o=om(x),p=py(x);R(x,o-3,1,2,'#a8e8dc');R(x,o-1,1,2,Z);R(x,o+1,1,4,'#d8b0a0');P(x,o+2+x%2,'#f0d0b8');const m=min(o+5,p-13);R(x,m,1,p-m+2,AR);if(p-13<o+4){P(x,m,'#fff0cc');P(x,m+1,'#fce6c0')}}
  for(let i=0;i<150;i++){const x=hs(i,1)*w,y=-20+hs(i,2)*19+(py(x)<-5?-3:0);R(x,y,3+hs(i,3)*9,1,i%3?'#e8c298':'#fff0d0')}
  for(let i=0;i<26;i++){const x=118+i*9,y=-10+3*sin(i*.6)+(py(x)*.7);R(x,y,2,1,AS);R(x+4,y+2,2,1,AS)}
  // gente chiquita de la orilla: chapuzón, paletas y una nena que corre con su aro
  for(const [x,s,c] of [[128,1,RO],[136,3,LI]]){EB(x-2,-36,5,5,SKINS[s]);R(x-2,-36,5,2,c);R(x-6,-31,13,1,Z)}
  // casilla 1: déco, rosa y limón, con techo escalonado
  {const X=34,Y=-24;for(const a of [2,18,34,50]){R(X+a,Y,3,24,'#f0c8b0');R(X+a+2,Y,1,24,'#b88a90')}L(X+3,-2,X+19,Y+3,'#d8a898');L(X+35,-2,X+51,Y+3,'#d8a898');for(const a of [2,18,34,50])EB(X+a-3,-3,9,4,AS);
    pg(sh(AS,.25),X+56,0,X+100,0,X+88,-3,X+56,-6);pg('#e8b898',X+54,Y,X+98,-2,X+98,1,X+54,Y+4);L(X+54,Y,X+98,-2,CR,1);for(const [a,b] of [[68,9],[82,16]])R(X+a,Y+b,2,24-b,'#c89a94');
    R(X-3,Y-1,62,4,CR);R(X-3,Y+3,62,1,'#b88a90');
    R(X+6,Y-34,44,33,RO);R(X+42,Y-34,8,33,sh(RO,.2));for(let i=0;i<8;i++)R(X+6,Y-30+i*4,44,1,sh(RO,.1));for(const y of [-9,-6,-3])R(X+6,Y+y-2,44,1,NC);
    R(X+10,Y-27,24,14,Z);R(X+12,Y-25,20,12,'#6a5a88');R(X+12,Y-25,20,3,'#4a4070');R(X+10,Y-13,24,2,LI);R(X+37,Y-26,10,25,Z);R(X+38,Y-25,8,24,TQ);R(X+38,Y-25,8,1,sh(TQ,.4));EB(X+40,Y-21,4,5,LI);
    R(X+1,Y-38,54,4,LI);R(X+1,Y-35,54,1,sh(LI,.3));R(X+8,Y-47,40,9,TQ);R(X+8,Y-47,40,1,lt(TQ,.5));R(X+42,Y-46,6,8,sh(TQ,.25));R(X+16,Y-51,24,4,RO);R(X+16,Y-51,24,1,lt(RO,.5));R(X+26,Y-60,4,9,LI);R(X+29,Y-60,1,9,sh(LI,.3));txt('10 ST',X+28,Y-45,Z,1,.5);
    michi(X+21,Y-6,{c:G4,top:CO,gaf:1});R(X+10,Y-13,24,12,RO);for(const y of [-9,-6,-3])R(X+10,Y+y-2,24,1,NC);R(X+10,Y-13,24,2,LI);EB(X+16,Y-11,10,10,CO);EB(X+19,Y-8,4,4,RO);for(const a of [16,23])R(X+a,Y-7,3,2,Z);R(X+20,Y-11,2,3,Z);
    reja(X-3,Y-1,X+4,Y-1,12,Z,1);reja(X+52,Y-1,X+58,Y-1,12,Z,1);reja(X+58,Y,X+97,-3,11,Z,4);R(X-1,Y-68,1,56,CR)}
  // palmera del comienzo, uva de mar y tablas de paddle clavadas
  palm(12,0,96,-8,1);for(const [x,r] of [[-14,12],[0,10],[14,8],[24,6]]){EB(x-r,-r*1.5,r*2,r*1.7,GR[0]);for(let i=0;i<r;i++)EB(x-r+hs(i,x)*r*1.7,-r*1.5+hs(i,x+1)*r*1.2,5,4,i%3?GR[1]:GR[2])}for(const x of [4,18])for(let i=0;i<4;i++)R(x+i%2*2,-8+i*2,2,2,'#8a5a98');
  // sombrillas y bañistas
  sombri(143,-12,32,17,CO,CR,-4);toalla(128,-9,30,NC,Z);gen(141,-10,{sit:1,nu:2,top:NR,bot:NR,sk:SKINS[3],pe:'#2a2030',rod:1,gaf:1,br:[[-6,13],[5,11]]});R(147,-19,5,4,LI);
  // castillo de arena con forma de hotel déco
  {const X=194,Y=py(212)-3,a='#ecc48c',b='#c8987c',l='#ffe8b8';EB(X-5,Y-3,42,7,b);EB(X-4,Y-4,40,6,a);R(X,Y-17,32,15,a);R(X+26,Y-17,6,15,b);R(X-1,Y-18,34,2,l);R(X+12,Y-28,8,26,a);R(X+18,Y-28,2,26,b);R(X+10,Y-24,12,1,l);R(X+14,Y-32,4,5,a);R(X+11,Y-28,10,1,l);for(const y of [-14,-8])for(const x of [2,7,22,27]){R(X+x,Y+y,3,3,'#a8788c');R(X+x-1,Y+y-1,5,1,l)}R(X+14,Y-8,4,6,'#a8788c');for(const y of [-24,-20,-16])R(X+15,Y+y,2,2,'#a8788c');L(X+16,Y-32,X+16,Y-39,MA);pg(NR,X+17,Y-39,X+23,Y-37,X+17,Y-35)}
  michi(224,py(228)-2,{sit:1,d:-1,c:G3,br:[[-7,9],[-4,12]]});
  // casilla 2: redonda como un faro, a rayas, con farol y galería
  {const X=352,Y=-22,c=CO;for(const a of [-13,-1,11]){R(X+a,Y,3,24,'#c89a94');EB(X+a-3,-3,9,4,AS)}
    pg('#e8b898',X-20,Y,X-20,Y+4,X-52,-6,X-52,-10);L(X-20,Y,X-52,-10,CR,1);R(X-37,Y+8,2,10,'#c89a94');
    R(X-21,Y-1,44,4,CR);R(X-21,Y+3,44,1,'#b88a90');for(let j=0;j<46;j++){const m=16-j*.11,s=fl((j+4)/9)%2;R(X-m,Y-2-j,m*2,1,s?c:Z);R(X+m*.45,Y-2-j,m*.55,1,sh(s?c:Z,.24));R(X-m*.85,Y-2-j,2,1,s?lt(c,.35):Z)}
    R(X-5,Y-23,12,22,Z);R(X-3,Y-21,8,20,'#3a90a0');R(X-3,Y-21,8,1,'#2a6080');EB(X-1,Y-18,4,5,LI);R(X-12,Y-38,6,8,'#4a4a78');R(X-13,Y-30,8,1,LI);R(X+5,Y-38,6,8,'#4a4a78');R(X+4,Y-30,8,1,LI);
    R(X-17,Y-49,35,3,LI);R(X-17,Y-46,35,1,sh(LI,.4));reja(X-16,Y-49,X+16,Y-49,8,Z,6);R(X-8,Y-62,17,13,'#ffe8a0');R(X-1,Y-62,2,13,Z);R(X-8,Y-62,2,13,Z);R(X+7,Y-62,2,13,Z);R(X-11,Y-64,23,3,c);pg(c,X-10,Y-64,X+11,Y-64,X+4,Y-73,X-3,Y-73);pg(sh(c),X+4,Y-64,X+11,Y-64,X+4,Y-73,X+1,Y-73);R(X,Y-79,1,6,Z);EB(X-1,Y-81,3,3,LI);
    reja(X-51,-9,X-21,Y-1,11,Z,3);reja(X+15,Y-1,X+22,Y-1,11,Z,1)}
  gen(379,-3,{d:-1,sk:SKINS[4],top:LV,bot:LV,fa:LV,la:1,pe:'#d8a050',pa:NR,br:[[-6,2],[5,3]]});
  for(const [x,c,b] of [[388,NC,Z],[396,LI,CO]]){EB(x-4,-46,9,48,c);EB(x+1,-44,4,44,sh(c,.2));R(x,-42,1,42,b);R(x-3,-30,7,2,b);EB(x-7,-2,15,5,AR)}palm(384,-13,84,10,.9);EB(376,-15,15,4,AS);
  // la luz baja de la tarde
  encima(()=>{R(-24,-210,w+48,240,'#ffd0a014');for(let i=0;i<4;i++)R(-24,-22+i*6,w+48,60,'#ffe0b010')});
},
piso(w,h){ // arena seca, húmeda, la capa de caracoles y la piedra de coral de abajo
  const f=(x,a,b)=>rd(a+2.4*sin(x*2*PI/w*3+b)+1.4*sin(x*2*PI/w*8+b*2));
  for(let x=0;x<w;x++){const a=f(x,20,1),b=f(x,44,3),c=f(x,74,5),d=f(x,104,2);R(x,0,1,a,AR);R(x,a,1,b-a,'#ecc494');P(x,a,'#fff0cc');R(x,b,1,c-b,'#d8a484');P(x,b,'#f4cc9c');R(x,c,1,d-c,'#b88480');P(x,c,'#e8c8b0');R(x,d,1,h-d,'#8a6880');P(x,d,'#c8a0a0')}
  for(let i=0;i<420;i++){const x=hs(i,21)*w,y=5+hs(i,22)*(h-6);R(x,y,1+i%3,1,i%2?'#fff0d050':'#8a508040')}
  for(let i=0;i<34;i++){const x=hs(i,24)*(w-8),y=f(x,66,3)+hs(i,25)*7;i%3?(EB(x,y,6,4,[Z,RO,DA][i%3]),R(x+2,y+1,1,2,'#c88a90')):(pg(LI,x,y+4,x+3,y,x+6,y+4),P(x+3,y+2,'#c89a60'))}
  for(let i=0;i<40;i++){const x=hs(i,26)*w,y=f(x,84,5)+hs(i,27)*(h-90);EB(x,y,7+hs(i,28)*8,4,i%2?'#c89890':'#a07488');for(let j=0;j<3;j++)P(x+2+j*3,y+1+j%2,'#e8c8b8')}
  const cueva=(x,y,a,b)=>{EB(x-a-2,y-b-2,a*2+4,b*2+4,'#c08c78');EB(x-a,y-b,a*2,b*2,'#6a4a6c');EB(x-a+4,y+b-5,a*2-8,5,'#a87878')};
  // cuevita del cangrejo, con túnel hasta la arena
  tl('#c08c78',7,66,4,70,16,82,26);tl('#6a4a6c',4,66,3,70,16,82,28);cueva(94,31,20,10);cangre(92,39);R(103,31,1,8,MA);EB(100,28,7,5,CO);R(100,30,7,1,CR);
  cueva(300,72,24,11);cangre(292,81,'#d89060');cangre(306,81,'#e87858');EB(314,74,5,6,'#a8e8dc');P(316,76,LI);
  // el balde olvidado, con palita, y otras cosas que se tragó la arena
  g.save();g.translate(196,26);pg('#e85a78',0,4,18,0,17,16,5,18);pg('#c03a68',12,1,18,0,17,16,13,17);tl('#ffd860',2,0,3,-3,10,2,17);R(3,8,14,2,'#ffd860');EB(7,10,5,4,Z);g.restore();tl('#2f9ab0',2,226,22,232,38);EB(229,36,9,10,'#2f9ab0');EB(231,38,4,5,'#5ac8d0');
  for(const [x,y,c] of [[150,52,CO],[262,34,'#ff9a6a'],[24,60,CO]]){for(let i=0;i<5;i++){const a=i*2*PI/5-1.57;L(x,y,x+cos(a)*6,y+sin(a)*6,c,2)}P(x,y,LI)}
  EB(346,26,20,8,'#8a78c0');EB(348,27,16,5,LV);tl(CO,1,352,31,357,27,362,30);EB(120,86,9,9,'#c89040');EB(121,87,6,6,NA);cueva(170,96,18,9);dorm(171,104,G2);
  for(const x of [176,184,300])tl('#c8a080',1,x,3,x+3,12,x+1,20,x+5,28);
  R(0,0,w,1,'#fffbe8');R(0,1,w,1,'#fff0cc');R(0,2,w,1,'#ecc090');for(let i=0;i<w/11;i++)R(i*11+hs(i,8)*5,3+i%2,4,1,'#e8b890')},
vivo(w,t){const n=fl(t*2.2)%2;
  D(memo('ban'+fl(t*5)%3,()=>{const f=fl(t*5)%3;return draw(18,12,()=>{for(let i=0;i<16;i++){const y=rd(1.3*sin(i*.6-f*2.1)*i/12);R(i,1+y,1,9,i%16<5?'#4ac088':'#5ad098');if(i>5&&i<11)R(i,4+y,1,3,Z)}})}),34,-91);
  // nene que entierra al papá
  D(memo('ent'+n,()=>draw(50,28,()=>{EB(7,14,36,13,'#c08c70');EB(8,12,33,13,'#f0c890');EB(11,12,24,6,'#fce0b0');for(let i=0;i<7;i++)R(12+i*4,14+i%3*3,3,1,'#e8bc90');EB(0,12,12,11,'#d89868');EB(0,11,12,5,'#4a3028');R(0,14,2,4,'#4a3028');R(2,16,9,3,INK);R(3,17,2,1,NC);R(8,17,2,1,NC);R(4,20,5,1,Z);R(4,21,5,1,'#b85848');for(const a of [0,5]){EB(39+a,12-(n&&a?1:0),4,8,'#d89868');P(40+a,12-(n&&a?1:0),'#ffe0c8')}gen(28,16,{ch:1,sk:SKINS[0],top:NC,bot:CO,nu:1,pe:'#6a4030',br:n?[[8,3],[5,5]]:[[7,11],[5,12]]});if(n){tl('#e85a78',1,33,6,39,1);R(38,0,4,3,'#fce0b4')}else{tl('#e85a78',1,33,12,39,15);R(38,14,4,3,'#e85a78')}})),160,-34);
  // la gaviota ladrona se lleva las papas
  const gx=370+sin(t*.8)*4,gy=-52+sin(t*1.7)*5,f=fl(t*6)%2;D(memo('gav'+f,()=>draw(26,20,()=>{EB(6,8,13,6,Z);pg('#b8c0dc',8,9,17,9,f?10:14,f?17:0,f?6:9,f?15:1);EB(2,5,7,6,Z);R(0,8,3,2,'#ffb040');P(4,7,INK);pg('#b8c0dc',17,9,24,8,24,12,17,12);R(0,11,7,6,CO);for(let i=0;i<4;i++)R(i*2,9-i%2,1,4,NA);R(1,13,5,1,Z)})),gx,gy);
  // la espuma va y viene; el salvavidas pita desde la galería
  for(let i=0;i<3;i++)R(106+i*28+3*sin(t+i),-29+rd(1.5*sin(t*1.2+i)),13,1,Z);
  D(memo('sal'+n,()=>draw(30,24,()=>{michi(14,23,{c:G2,top:CO,d:-1,br:n?[[-9,4],[6,14]]:[[-7,8],[6,14]]});R(8,8,3,2,NA)})),348,-94);
  D(memo('ola'+n,()=>draw(16,14,()=>{EB(5,4,6,6,SKINS[2]);R(5,4,6,2,'#3a2838');L(4,10,n?1:3,n?3:5,SKINS[2],2);L(11,10,n?14:13,n?3:6,SKINS[2],2);R(1,12,14,2,Z)})),108,-42);
},
piezas:[{x:238,f:()=>S(88,[56,2],()=>{ // puesto de cocos fríos
  const v='#ffb040';R(2,30,84,26,'#18a8a0');R(2,30,84,2,'#6ae0d0');for(let i=0;i<7;i++)R(4+i*12,33,1,23,'#0e7a80');R(72,30,14,26,'#108890');R(8,37,40,14,CR);txt('COCO FRÍO',28,42,'#d83a70',1,.5);EB(54,37,13,14,'#58b848');EB(55,38,8,8,'#98e070');EB(57,37,7,4,CR);tl(NR,1,61,39,65,32);
  R(0,26,88,4,CR);R(0,29,88,1,'#c88a58');
  R(42,4,42,22,'#f05888');R(42,4,42,2,'#ff9ab8');R(76,4,8,22,'#c03870');for(let i=0;i<4;i++){EB(46+i*8,14,9,9,i%2?'#58b848':'#80cc58');P(49+i*8,16,'#d8ffa0')}R(42,20,42,6,v);R(42,20,42,1,'#ffd880');R(40,0,46,4,CR);R(40,3,46,1,'#c88a58');
}),pl:[[0,40,30],[40,86,56]]}],
obst:[
 {b:'rl',v:32,x:120,n:8,fps:10,f:i=>memo('bola',()=>giro(7,(u,v,r)=>r<4?Z:[NR,Z,'#30c8d8',Z,NA,Z][fl((Math.atan2(v,u)+PI)/(2*PI)*5.99)]))[i]},
 {b:'fl',v:55,x:318,y:[8,8],n:2,fps:8,f:i=>S(24,12,()=>{ // avioncito de goma espuma, le pasa la avioneta por encima
   pg('#ff3a78',1,6,5,4,22,4,23,6,20,8,4,8);R(3,7,17,1,'#b01858');pg(NA,17,4,22,0,23,0,22,5);pg('#ffb020',19,6,23,6,23,8);pg(NA,7,6,13,6,19,11,14,11);R(9,6,4,1,Z);pg('#30c8d8',5,4,8,2,11,4);R(0,i?3:1,1,i?6:10,Z)})},
 {b:'st',x:374,f:()=>S([14,1],15,()=>{EB(0,4,14,12,'#48b040');EB(1,5,8,7,'#8ade60');EB(3,3,9,5,Z);EB(4,4,7,3,'#d8f0e0');L(8,5,11,-1,NR);R(11,-1,2,1,NR);pg('#ffc030',0,3,4,-1,7,2);R(3,2,1,3,'#8a4a34')})}
]};
MIA.esc.playa=E1;

/* ---------- piezas de la noche ---------- */
const luz=(x,y,rx,ry,c)=>{for(const [m,a] of [[1,'14'],[.72,'1c'],[.45,'26']])EB(x-rx*m,y-ry*m,rx*2*m,ry*2*m,c+a)};
const nl=(x,y,w,c,h=1)=>{R(x-3,y-3,w+6,h+6,c+'20');R(x-1,y-1,w+2,h+2,c+'68');R(x,y,w,h,lt(c,.55))}; // tubo de neón (con h, vertical)
const nt=(s,x,y,c,k=1)=>{for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]])txt(s,x+a,y+b,c+'70',k,.5);txt(s,x,y,lt(c,.62),k,.5)};
const letras=(s,x,y,c,p=13)=>[...s].forEach((l,i)=>{const X=x-tw(l,2)/2;for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]])txt(l,X+a,y+i*p+b,c+'80',2);txt(l,X,y+i*p,lt(c,.62),2)});
const PC=no('#e8a090',.34);
// fachada déco: cuerpo con esquinas redondeadas, franjas de tres en tres y pisos
const cuerpo=(x,w,top,c,f)=>{const a=no(c);R(x,top,w,-top,a);for(let i=0;i<7;i++){const k=.34-i*.05;R(x+i,top,1,-top,mix(a,NI,k*.7));R(x+w-1-i,top,1,-top,mix(a,NI,k))}R(x,top,w,2,no(CR,.25));R(x,top+2,w,1,mix(a,NI,.4));for(const y of f)for(const j of [0,3,6])R(x,y+j,w,1,no(CR,.32))};
const vn=(x,y,w,h,o={})=>{const l=o.l??1;R(x-1,y-1,w+2,h+2,no(CR,.3));R(x,y,w,h,l?(o.c||LU):'#3a3468');if(l){R(x,y+h-4,w,4,mix(o.c||LU,'#f09a60',.35));if(o.co){R(x,y,3,h,o.co);R(x+w-3,y,3,h,o.co)}}else pg('#5a5090',x+1,y+h,x+w*.5,y,x+w-1,y,x+w*.5,y+h);if(o.f)o.f(x,y);R(x+w/2,y,1,h,no(CR,.45));if(o.z!==0){R(x-3,y-5,w+6,3,no(CR,.16));R(x-3,y-2,w+6,1,'#1c163e60')}R(x-2,y+h+1,w+4,1,no(CR,.2));if(l)R(x-3,y-3,w+6,h+6,'#ffd88018')};
const ojo=(x,y,r,c)=>{EB(x-r-1,y-r-1,r*2+2,r*2+2,no(CR,.2));EB(x-r,y-r,r*2,r*2,c||LU);R(x-r,y,r*2,1,no(CR,.4));R(x,y-r,1,r*2,no(CR,.4))};
const mesita=(x,y,c)=>{R(x-1,y-9,2,9,no(CR,.4));R(x-4,y-1,8,1,no(CR,.4));R(x-8,y-11,16,2,no(c,.15));R(x-8,y-11,16,1,no(Z,.1))};
const farol=(x,y,c)=>{luz(x,y-44,17,17,c);const p=no(TQ,.35);R(x-3,y-3,7,3,p);R(x-1,y-39,3,38,p);R(x-1,y-39,1,38,lt(p,.3));R(x-3,y-40,7,2,no(CR,.2));EB(x-5,y-50,11,11,lt(c,.35));EB(x-4,y-49,6,5,Z)};
const hibis=(x,y,r)=>{EB(x-r,y-r*1.2,r*2,r*1.4,GN[0]);for(let i=0;i<r*1.6;i++){const X=x-r+hs(i,x)*r*1.7,Y=y-r*1.2+hs(i,x+1)*r;R(X,Y,4,3,GN[1+i%2]);if(i%3===0){R(X,Y,3,3,'#e84a88');P(X+1,Y+1,NA)}}};
// arena con pasto de duna y el murito de piedra de coral que separa Ocean Drive de la playa
const murito=(a,b)=>{for(let x=a;x<b;x++){const y=-25+rd(2*sin(x*2*PI/120)+sin(x*2*PI/40));R(x,y,1,-y,no('#c8a098',.5));P(x,y,no('#f0c8b0',.3))}
  for(let x=a+2;x<b-4;x+=5)for(let i=0;i<3;i++)L(x+i,-21,x+i*3-3+hs(x%240,i)*3,-29-hs(x%240,i+4)*9,GN[i]);
  R(a,-15,b-a,15,no('#e0b8a8',.42));for(let j=0;j<2;j++)for(let i=0;i<=(b-a)/12;i++){const x=a+i*12-j*6,X=max(a,x),n=min(11,b-X,x+11-X);if(n<1)continue;R(X,-12+j*6,n,5,no(['#e8c0a8','#d8a8a0','#f0ccb4'][fl(hs(i%20,j)*3)],.34+hs(i%20,j+3)*.14));if(n>8){R(X+2+hs(i%20,j)*5,-11+j*6,2,1,no('#a87880',.5));P(X+7,-9+j*6,no('#a87880',.5))}}
  R(a,-16,b-a,3,no(CR,.18));R(a,-16,b-a,1,no(Z,.02));R(a,-13,b-a,1,no('#a87880',.6))};
// vereda rosa y calle mojada
const vereda=(w,x0,x1)=>{R(x0,0,x1-x0,1,'#ffe8e0');R(x0,1,x1-x0,1,'#ffc0c4');R(x0,2,x1-x0,1,'#b86a90');R(x0,3,x1-x0,6,no('#f0a0a0',.4));for(let x=ce(x0/20)*20;x<x1;x+=20)R(x,3,1,6,no('#a86078',.5));R(x0,9,x1-x0,2,no(CR,.35));R(x0,11,x1-x0,2,'#181238')};

/* ---------- neon: Ocean Drive de noche. Tres hoteles prendidos, uno alto, uno ancho y uno con torre redonda; después se abre el mar con la luna ---------- */
const cono=(x,y,c)=>{pg('#e8b070',x-2,y,x+3,y,x+1,y+5);EB(x-3,y-4,7,5,c);P(x-1,y-3,Z)};
const E2={w:420,
fondo(w){
  // CORAL: rosa, simétrico, con aleta de letras verticales
  R(0,-90,292,90,'#1a1440');cuerpo(0,94,-108,RO,[-39,-72,-104]);{const X=47;
    for(const [i,x] of [[0,8],[1,24],[2,59],[3,75]])for(const [j,y] of [[0,-94],[1,-61]])vn(x,y,11,17,{l:(i*3+j*2)%5!==1,c:i%2?LU:'#ffc890',co:j?'#e87090':'#f8a8b8'});
    vn(24,-61,11,17,{l:0,f:(x,y)=>{R(x,y,11,17,LU)}});{const x=29,y=-46;pg(G1,x-5,y-6,x-5,y-12,x-1,y-8);pg(G1,x+1,y-8,x+5,y-12,x+5,y-6);EB(x-6,y-10,12,10,G1);P(x-3,y-5,'#ffe07a');P(x+2,y-5,'#ffe07a')}
    R(X-10,-140,20,106,no('#f088a8',.3));R(X-10,-140,3,106,no('#ffc0d0',.2));R(X+6,-140,4,106,no('#c05888',.42));R(X-7,-145,14,5,no('#f088a8',.3));R(X-4,-150,8,5,no(CR,.2));R(X-1,-162,2,12,no(CR,.2));R(X-10,-140,20,1,no(Z,.05));
    letras('CORAL',X,-131,NR,14);for(const a of [-12,11])nl(X+a,-134,1,NC,96);for(const y of [-107,-74,-41]){nl(1,y,33,NR);nl(61,y,32,NR)}
    R(0,-34,94,34,no('#c86890',.5));R(2,-31,90,31,no('#8a4a80',.45));for(const x of [3,24,66,87]){R(x,-32,5,32,no(CR,.24));R(x+3,-32,2,32,no(LV,.4))}R(38,-29,18,29,'#ffd890');R(40,-27,6,27,'#7ad0d0');R(48,-27,6,27,'#7ad0d0');R(46,-27,2,27,CR);EB(41,-20,4,6,CR);EB(49,-20,4,6,CR);
    for(const x of [9,71]){R(x,-26,14,15,'#ffcf80');R(x,-26,14,1,CR);EB(x+2,-22,4,4,'#c87850');R(x+8,-23,4,6,'#5aa8a0')}pg(no(NR,.12),30,-34,64,-34,68,-28,26,-28);for(let i=0;i<5;i++)pg(no(CR,.1),31+i*7,-34,34+i*7,-34,33+i*8.4,-28,29+i*8.2,-28);nl(27,-27,40,NC)}
  // LUNA: bajo y ancho, ventanas que dan la vuelta a la esquina, tímpano escalonado con la luna de neón
  cuerpo(98,100,-88,ME,[-38,-84]);{const X=148;R(94,-70,4,70,'#140f30');R(198,-76,4,76,'#140f30');
    R(X-26,-98,52,64,no(ME,.3));R(X-18,-108,36,12,no(ME,.24));R(X-11,-116,22,9,no(ME,.18));for(const [a,y,n] of [[-26,-98,52],[-18,-108,36],[-11,-116,22]])R(X+a,y,n,1,no(Z,.05));for(const a of [-22,-14,12,20])R(X+a,-96,2,58,no(CR,.36));
    luz(X,-78,24,24,NC);EB(X-13,-91,26,26,'#1c2454');for(let i=0;i<26;i++)for(let j=0;j<26;j++){const u=i-12.5,v=j-12.5,r=u*u+v*v,q=(u-5)**2+(v+3)**2;if(r<118&&q>90)P(X-13+i,-91+j,r>84||q<116?'#fff6c0':NA)}for(let i=0;i<20;i++){const a=i*PI/10;R(X+cos(a)*13.5-1,-78+sin(a)*13.5-1,2,2,'#b8fbff')}nt('✦',X+6,-81,NC);
    nt('LUNA',X,-54,NC,2);R(X-17,-41,34,1,no(CR,.1));for(const x of [102,176])vn(x,-70,18,19,{c:x<120?'#ffd890':'#ffb8a0',co:'#5ab0a8'});ojo(111,-79,3,'#8ae8e8');ojo(185,-79,3,'#8ae8e8');
    gen(107,-51,{busto:1,sk:SKINS[4],top:LV,pe:'#5a3428',la:1});R(100,-51,24,17,no(ME));for(const j of [-38,-35,-32])R(100,j,24,1,no(CR,.32));R(100,-51,22,1,no(CR,.2));
    for(const y of [-87,-41]){nl(99,y,22,NV);nl(175,y,22,NV)}nl(X-26,-99,52,NC);
    R(98,-34,100,34,no('#5a90a0',.55));R(100,-30,96,30,'#4a4a80');for(const [x,n] of [[103,17],[176,17]]){R(x,-27,n,18,'#ffcf80');R(x,-27,n,2,CR);R(x+n/2,-27,1,18,no(CR,.3));EB(x+3,-20,4,11,'#c87060');EB(x+10,-18,4,9,'#6a9a80')}R(X-11,-29,22,29,'#ffe0a0');for(const a of [-9,1])R(X+a,-27,8,27,'#f08aa0');for(const a of [-7,3])EB(X+a,-23,4,9,'#ffe8c0');for(const x of [123,169]){R(x,-32,5,32,no(CR,.2));R(x+3,-32,2,32,no(LV,.4))}
    R(96,-36,104,5,no(CR,.2));R(96,-32,104,1,no(MO,.4));nl(98,-37,100,NC)}
  // BRISA: limón, con la torre redonda de la esquina
  cuerpo(202,56,-100,LI,[-39,-70]);{for(const x of [207,227])for(const y of [-91,-60])vn(x,y,15,16,{l:x<227||y<-60,c:'#ffc0a0',co:x<220?'#c0a0e0':0});for(const y of [-99,-73,-42])nl(203,y,44,NA);
    const X=268,q=no(LV,.36);for(let i=-20;i<=20;i++){const k=abs(i+5)/25;R(X+i,-122,1,122,mix(lt(q,.12),NI,k*k*.62))}for(const [y,n] of [[-122,20],[-128,16],[-134,11]]){R(X-n,y-6,n*2+1,6,mix(q,NI,.05));R(X-n,y-6,n*2+1,1,no(Z,.1));R(X+n*.4,y-5,n*.6,5,mix(q,NI,.35))}R(X-1,-156,3,16,no(CR,.2));luz(X,-157,9,9,NR);EB(X-3,-160,7,7,'#ffd0e4');
    for(const y of [-112,-90,-68]){R(X-18,y,37,13,no(CR,.3));R(X-17,y+1,35,11,y===-90?'#3a3468':LU);for(let i=0;i<5;i++)R(X-17+i*8+(i>2?-1:0),y,1,13,no(CR,.35));R(X-21,y-4,43,3,no(CR,.16));R(X-20,y-1,41,1,'#1c163e80')}for(const y of [-116,-94,-72,-50])nl(X-20,y,41,NR);
    gen(X-6,-50,{busto:1,ch:1,sk:SKINS[2],top:NA,br:[[-4,2],[5,9]]});
    R(202,-34,87,34,no('#a888c0',.5));for(const [x,n] of [[206,16],[228,16]]){R(x,-28,n,18,'#ffc890');R(x,-28,n,1,CR);R(x+n/2,-28,1,18,no(CR,.3));EB(x+2,-23,5,9,x<220?'#7ac0a8':'#c87860')}
    R(X-10,-29,20,29,'#ffe0a0');R(X-8,-27,7,27,'#6ab8c8');R(X+1,-27,7,27,'#6ab8c8');R(200,-37,89,5,no(CR,.2));R(200,-33,89,1,no(MO,.4));nl(202,-38,86,NR);
    const s=X-34;R(s-8,-118,16,62,no('#7a50a8',.45));R(s-8,-118,16,1,no(Z,.1));letras('BRISA',s,-114,NA,12);R(s+8,-100,6,2,no(CR,.4));R(s+8,-70,6,2,no(CR,.4));for(const a of [-10,9])nl(s+a,-116,1,NV,58)}
  // mesas en la terraza y familia con helados
  mesita(222,0,NC);mesita(18,0,NA);
  gen(206,0,{sit:1,sk:SKINS[2],top:'#58c8b0',bot:'#e8e0f0',pi:'#e8e0f0',pe:'#3a2838',big:1,br:[[4,12],[8,10]]});cono(215,-13,'#ffb0c8');gen(236,0,{sit:1,d:-1,sk:SKINS[3],top:NR,bot:'#8a5ac8',pi:'#8a5ac8',la:1,pe:'#2a2030',br:[[-8,10],[-4,12]]});cono(227,-13,'#a0f0d0');
  gen(8,0,{sit:1,sk:SKINS[4],top:LV,pe:'#e8e0e8',rod:1,br:[[4,11],[7,12]]});michi(30,-1,{sit:1,d:-1,c:G2,top:TQ,br:[[-7,9],[-4,11]]});R(16,-15,4,4,'#ffb0c8');R(17,-18,1,3,Z);
  // el final: murito, palmeras y el mar
  R(289,-15,3,15,no(CR,.2));murito(292,w);palm(303,-2,82,7,.95,{c:GN,t:'#6a5078'});palm(398,-2,100,-10,1,{c:GN,t:'#6a5078'});farol(386,0,NR);hibis(300,0,9);hibis(410,0,8);
  dorm(326,-15,G0);
},
piso(w,h){ // vereda, cordón y la calle mojada que devuelve los hoteles patas para arriba
  const y0=13;R(0,0,w,h,'#1a1442');const f=draw(w,170,()=>{g.translate(0,170);E2.fondo(w)});
  for(let y=0;y<h-y0;y++){g.globalAlpha=clamp(.62-y/330,.3,.62);const q=169-fl(y<45?y*2.1:43+y*1.15);if(q>0){const d=rd(1.1*sin(y*.8)+1.3*sin(y*.31+2)*sin(y*.13));g.drawImage(f,0,q,w,1,d,y0+y,w,1)}}g.globalAlpha=1;
  R(0,y0,w,h,'#1c165048');for(let i=0;i<170;i++){const x=hs(i,51)*w,y=y0+3+hs(i,52)*(h-20);R(x,y,8+hs(i,53)*22,1,i%3?'#140f3870':[NR,NC,NA,NV][fl(x/105)]+'48')}
  for(let y=y0+2;y<h;y+=2){const n=5+3*sin(y*1.9)+y*.05;R(340-n+2*sin(y),y,n*2,1,'#ffe8d050')}
  for(let i=0;i<9;i++)pg('#e8b86890',10+i*50,y0+30,34+i*50,y0+30,31+i*50,y0+33,7+i*50,y0+33);
  vereda(w,0,w);for(const [x,n,c] of [[30,34,NR],[120,50,NC],[222,30,NA],[262,26,NR],[330,24,'#ffe8d0']]){R(x,4,n,1,c+'80');R(x+5,6,n-12,1,c+'60')}
  R(300,13,18,4,'#0c0828');for(let i=0;i<6;i++)R(301+i*3,14,1,3,no(CR,.5));
  // un barquito de papel y una ranita en el charco
  pg(no(Z,.05),148,40,166,40,161,45,153,45);pg(no('#d8d0f0',.1),152,40,157,31,162,40);R(144,46,26,1,'#a0e8f080');{const x=252,y=48,c='#6ac878';EB(x-6,y-7,12,7,c);EB(x-6,y-11,5,5,c);EB(x+1,y-11,5,5,c);P(x-4,y-9,INK);P(x+3,y-9,INK);R(x-3,y-4,6,1,'#2a6a58');R(x-8,y-1,5,2,c);R(x+3,y-1,5,2,c);R(x-11,y+2,22,1,'#a0e8f080')}
},
vivo(w,t){const n=fl(t*3)%2;
  // el brillo del neón respira y a la A de CORAL le falla el contacto
  g.globalAlpha=.35+.3*sin(t*2.4);D(memo('br',()=>draw(60,60,()=>{EB(0,0,60,60,NC+'26');EB(10,10,40,40,NC+'30')})),118,-108);g.globalAlpha=.4+.35*sin(t*1.7+1);D(memo('br2',()=>draw(44,120,()=>{EB(0,0,44,120,NR+'24');EB(8,18,28,84,NR+'28')})),25,-152);g.globalAlpha=1;
  if((t%3.4)<.12||((t%3.4)>.24&&(t%3.4)<.34)){R(42,-90,10,12,no('#f088a8',.3));txt('A',44,-89,'#a85890',2)}
  {const k=fl(t*6)%3;D(memo('mar'+k,()=>draw(98,2,()=>{for(let i=0;i<13;i++)R(i*8,0,2,2,(i+k)%3?'#c89868':'#fffbe0')})),100,-36)}
  // baile en la puerta, músico y burbujas en el charco
  D(memo('bai'+n,()=>draw(48,28,()=>{gen(16,26,{sk:SKINS[3],top:'#ffffff',bot:'#e8d8b8',pi:'#e8d8b8',pe:'#2a2030',pa:NR,br:n?[[-7,4],[10,8]]:[[-5,14],[10,10]]});gen(31,n?25:26,{d:-1,sk:SKINS[2],top:NR,fa:NR,bot:NR,la:1,pe:'#3a2030',br:n?[[8,4],[-5,9]]:[[6,14],[-5,10]]});if(n)P(38,18,NA)})),245,-26);
  D(memo('sax'+n,()=>draw(38,34,()=>{const y=n?1:0;gen(14,32,{sk:SKINS[5],top:'#7a50d8',bot:'#3a3070',pi:'#3a3070',pe:'#1a1420',gaf:1,go:'#ffd860',br:[[7,12+y],[9,16+y]]});tl('#ffd050',2,19,17+y,22,20+y,24,26+y,28,27+y,30,20+y);pg('#ffe890',27,20+y,34,18+y,32,23+y,28,23+y);P(23,21+y,'#a86a28')})),363,-32);
  for(let i=0;i<2;i++){const m=(t*.5+i*.5)%1;D(memo('nota'+i,()=>draw(7,7,()=>txt(i?'✦':'♥',0,0,i?'#8af0f0':'#ff90b8'))),394+i*6+3*sin(t*3+i),-34-m*26)}
  for(let i=0;i<4;i++){const m=(t*.8+i*.37)%1,x=[60,176,292,372][i],r=1+m*7;R(x-r,24+i%2*9,r*2,1,'#d8e8ff70');if(m>.4)R(x-r*.5,23+i%2*9,r,1,'#d8e8ff50')}
},
piezas:[{x:100,f:()=>S(92,[33,2],()=>{ // el convertible, con una tabla de surf cruzada
  const c='#20c0c0',d='#128090';
  pg(c,0,13,6,10,30,12,60,12,88,15,91,19,91,26,0,26);R(1,12,29,2,'#7af0e8');R(56,12,32,2,'#7af0e8');pg(d,0,20,91,20,91,27,0,27);pg(CR,2,18,58,18,64,21,91,21,91,23,62,23,57,20,2,20);R(0,25,91,2,'#e8f0f8');R(0,16,3,4,NR);R(87,17,4,4,'#fff0a0');R(88,23,4,3,'#c8d8e8');
  R(28,9,31,7,'#e04880');R(30,7,8,7,'#ff80a8');R(46,7,8,7,'#ff80a8');R(28,15,31,1,'#a02858');EB(56,8,2,7,INK);pg('#b8f4f8',58,13,63,4,65,4,62,13);R(62,4,2,9,CR);R(7,4,2,8,'#c8d8e8');
  for(const x of [18,74]){EB(x-8,17,16,16,INK);EB(x-6,19,12,12,Z);EB(x-4,21,8,8,'#4a4468');EB(x-2,23,4,4,'#d8e8f0')}
  pg('#ff4a90',4,3,72,3,66,6,8,6);R(2,0,72,3,CR);R(4,3,68,1,'#c83070');R(30,1,14,1,NR)}),pl:[[3,74,32]]},
 {x:292,f:()=>S(62,[52,2],()=>{ // carrito de helados
  const v='#8a58e0';R(3,28,56,18,'#ff6aa0');R(3,28,56,2,'#ffb0cc');R(50,28,9,18,'#c83a78');R(13,32,32,9,CR);txt('HELADOS',29,34,'#c83078',1,.5);for(const x of [6,44]){EB(x,40,12,12,INK);EB(x+2,42,8,8,NA);EB(x+4,44,4,4,Z)}pg('#ffc070',4,24,10,24,7,30);EB(3,17,8,8,'#a0f0d0');EB(12,20,7,5,NA);
  R(0,24,62,4,CR);R(0,27,62,1,'#b06a90');for(const x of [30,57])R(x,6,2,18,'#e8f0f8');for(let i=0;i<4;i++)EB(34+i*5,18,7,7,['#ffd0e0','#a0f0d0','#ffe070','#c0a0ff'][i]);R(33,22,23,2,'#58c0c8');
  for(let i=0;i<4;i++)R(28+i*8,4,8,5,i%2?Z:v);R(26,0,36,4,CR);R(26,3,36,1,'#6a3ab0')}),pl:[[0,26,28],[26,62,52]]}],
obst:[
 {b:'rl',v:32,x:212,n:8,fps:10,f:i=>memo('pand',()=>giro(8,(u,v,r)=>r<26?(abs(u)<2&&v<0?NR:'#fff0c0'):r<38?'#ffc030':(abs(u)<2||abs(v)<2)?Z:'#e85a28'))[i]},
 {b:'st',x:276,f:()=>S(16,[15,2],()=>{EB(2,5,12,9,'#ff70a8');EB(0,11,16,4,'#ff70a8');EB(3,7,5,4,'#ffc0d8');pg('#f8b050',2,6,12,7,10,-2,8,-2);L(4,5,10,2,'#b86a30');L(5,2,11,5,'#b86a30');R(5,11,2,1,NC);R(10,10,2,1,NA);R(13,12,1,1,NC)})},
 {b:'hg',x:392,hb:[15,9],f:()=>S(22,[24,30],()=>{L(3,-18,6,4,'#c8d0f0');L(18,-20,15,4,'#c8d0f0');for(const [x,y,c] of [[-1,-29,NR],[13,-30,'#ffc030']]){EB(x,y,10,12,c);EB(x+2,y+2,3,4,'#ffe8f0')}R(0,4,22,20,'#5a28b0');R(0,4,22,1,'#a070ff');R(0,23,22,1,'#38147a');pg('#50f0f0',4,11,12,11,12,7,19,14,12,21,12,17,4,17);R(5,13,9,2,Z);for(const [a,b] of [[1,5],[20,5],[1,22],[20,22]])P(a,b,NA)})}
]};
MIA.esc.neon=E2;

/* ---------- cola: el murito de coral de Lummus Park, palmeras y faroles frente a la luna ---------- */
MIA.esc.cola={w:240,
fondo(w){murito(0,w);
  // detrás del murito: la casilla cerrada con su luz, y sombrillas plegadas
  {const a=no(RO,.55),b=no(LV,.6);for(const x of [204,214,224])R(x,-32,2,18,b);R(200,-34,32,3,b);R(204,-54,24,20,a);R(222,-54,6,20,b);R(201,-58,30,4,no(LI,.5));R(209,-61,14,3,b);R(208,-49,9,8,LU);luz(212,-45,15,12,NA)}for(let i=0;i<4;i++){const x=46+i*11+(i>1?18:0);R(x,-36,1,20,no(CR,.5));pg(no([CO,TQ][i%2],.45),x-2,-26,x+3,-26,x+1,-42,x,-42)}
  // guirnalda de lamparitas de farol en farol
  for(const a of [-48,72,192])for(let i=0;i<120;i++){const y=-46+18*(1-(i/60-1)**2);P(a+i,y,'#1c1640');if(i%12===6){R(a+i-1,y+1,3,3,[NA,NR,NC,'#8affb0'][fl(i/12)%4]);P(a+i,y+1,Z);R(a+i-2,y,5,5,'#ffe8a028')}}
  palm(28,-2,92,10,1,{c:GN,t:'#6a5078'});palm(136,-2,76,-8,.9,{c:GN,t:'#6a5078'});for(const [x,c] of [[72,NC],[192,NR]])farol(x,0,c);hibis(36,0,9);hibis(128,0,8);hibis(212,0,7);
  // una pareja mira la luna; la iguana ya se durmió
  gen(96,-9,{d:1,sk:SKINS[3],top:LI,bot:LV,sit:1,pi:LV,br:[[-6,14],[5,13]]});gen(108,-9,{d:-1,sk:SKINS[1],top:NC,bot:NR,sit:1,pi:NR,la:1,br:[[-5,13],[6,14]]});
  {const c='#6ab070',x=160,y=-16;tl(c,2,x+8,y-2,x+16,y-1,x+24,y+3,x+26,y+8);EB(x-6,y-6,17,6,c);EB(x-12,y-6,9,6,c);R(x-11,y-3,2,1,INK);for(let i=0;i<7;i++)P(x-4+i*2,y-7,'#a8e098');R(x-3,y-1,4,2,sh(c));R(x+6,y-1,4,2,sh(c))}},
piso(w,h){const f=(x,a,b)=>rd(a+2*sin(x*2*PI/w*2+b)+1.2*sin(x*2*PI/w*7+b));vereda(w,0,w);for(let x=0;x<w;x++){const a=f(x,18,1),b=f(x,44,3),c=f(x,78,2);R(x,13,1,a-13,'#4a3060');R(x,a,1,b-a,'#8a6484');P(x,a,'#c898a0');R(x,b,1,c-b,'#6a4c78');P(x,b,'#a07c98');R(x,c,1,h-c,'#3e2e60');P(x,c,'#6a5488')}
  for(let i=0;i<200;i++)R(hs(i,81)*(w-4),20+hs(i,82)*(h-22),1+i%3,1,i%2?'#e8b8b850':'#2a1c5060');for(const [x,n] of [[28,5],[136,4]])for(let i=0;i<n;i++)tl('#6a4460',i?1:2,x,10,x-12+i*7,24+i%2*5,x-20+i*11,38+i*5);
  for(let i=0;i<12;i++){const x=8+i*19+hs(i,84)*8,y=50+hs(i,85)*22;i%3?(EB(x,y,6,4,no([RO,LI,CR][i%3],.25)),R(x+2,y+1,1,2,no(MO,.2))):pg(no(LI,.3),x,y+4,x+3,y,x+6,y+4)}
  EB(176,44,46,24,'#a07c98');EB(178,46,42,20,'#2a1c48');EB(182,58,34,8,'#5a4070');cangre(192,63,'#e87858');cangre(206,63,'#c86a90');EB(197,48,5,5,NA);luz(199,51,14,10,NA)},
vivo(w,t){for(const [x,c,k] of [[72,NC,0],[192,NR,2]]){g.globalAlpha=.3+.2*sin(t*1.8+k);D(memo('fa'+x,()=>draw(40,40,()=>{EB(0,0,40,40,c+'30');EB(9,9,22,22,c+'40')})),x-20,-65);g.globalAlpha=1}
  for(let i=0;i<5;i++){const m=t*.6+i*1.9;if(sin(m*2.3)>0)R(150+34*sin(m)+i*6,-34-10*sin(m*1.4)-i*5,1,1,'#e8ff90')}}
};
}
/* Miami, parte b: el paseo de Lummus Park, la Calle Ocho y la marina. */
{
const M={},memo=(k,f)=>M['miab_'+k]||(M['miab_'+k]=f());
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+6.1)*43758.5453;return q-fl(q)};
const N=(n,f)=>{for(let i=0;i<n;i++)f(i)},D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]);
const pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k);
const CR='#fff4e0',ME='#a0e0c8',RS='#f8b0c0',LM='#f8e8a0',LA='#c0b0e8',TQ='#3ab0b8',CO='#f0705c',AZ='#4a80c0',AM='#ffc850',VE='#5a9a6c',NO='#241c50',GAT=['#e8954a','#5a5468','#f4e6d2','#a89cac','#c88a58'];
const $0='#ffffff',$1='#ff5a9a',$2='#50e0e8',$3='#fff0d0',$4='#e8e4ec',$5='#4a3468',$6='#f0d8a0',$7='#ff90a8',$8='#ffd890',$9='#ff3a80',$a='#3c8c78',$b='#8a7088',$c='#f08898',$d='#4a4468',$e='#fffaf0',$f='#8a5a50',$g='#ffd050',$h='#3cb028'; // colores que se repiten
const sh=(c,k=.25)=>mix(c,'#6a5a9c',k);
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q}; // tiñe solo lo ya pintado
const aire=(x,y,w,h,c='#ffe0c8',a='20')=>encima(()=>N(4,i=>R(x+i*4,y+i*4,w-i*8,h-i*4,c+a)));
/* la hora: tarde de sorbete, crepúsculo rosa y noche; lo marca lejos con av */
let tarde=0,oscu=0,prende=1; // prende < 1: gente bajo techo iluminado
// copia con otra luz: multiplica cada píxel, así la noche no ensucia los colores
const luzde=(c,a,b,d)=>draw(c.width,c.height,(w,h)=>{g.drawImage(c,0,0);const q=g.getImageData(0,0,w,h),p=q.data;for(let i=0;i<p.length;i+=4){p[i]*=a;p[i+1]*=b;p[i+2]*=d}g.putImageData(q,0,0)});
// lo que se mueve también se oscurece: cada pose con su versión de noche horneada
const V=(k,f,x,y)=>{const c=memo(k,f),s=memo(k+'~',()=>luzde(c,.7,.6,.9));D(c,x,y);if(oscu>.02){const o=g.globalAlpha;g.globalAlpha=o*oscu*prende;D(s,x,y);g.globalAlpha=o}};
const hal=(x,y,r,c=$8)=>{EB(x-r,y-r,r*2,r*2,c+'22');EB(x-r*.6,y-r*.6,r*1.2,r*1.2,c+'30');EB(x-r*.3,y-r*.3,r*.6,r*.6,c+'60')};
// vecinos sin contorno, 21 px. x centro, y pies. sho = pantalón corto, pat = patines
const gente=(x,y,o={})=>{const d=o.d||1,n=o.ch?6:0,al=(o.sit?18:21)-n,s=o.sk||SKINS[1],T=y-al,top=o.top||AZ,bot=o.bot||'#5a6a9c',pe=o.pelo||'#5a3a38',F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,T+b,w,h,c),py=al-(o.sit?5:8-(n>>1)),hh=n?6:7;
if(o.sit){F(-2,al-6,8,3,bot);F(4,al-4,2,3,o.sho?s:bot);F(4,al-1,4,1,'#f4f0e8')}else{F(-2,py,2,al-py,o.sho?s:bot);F(1,py,2,al-py,o.sho?s:bot);if(o.sho)F(-2,py,5,3,bot);F(-2,al-2,3,2,o.pat||'#f4f0e8');F(1,al-2,3,2,o.pat||'#f4f0e8');if(o.pat)N(2,i=>{F(-2+i*3,al,1,1,$1);F(i*3,al,1,1,$1)})}
F(-3,hh,7,py-hh+(o.sit?0:1),top);F(-3,hh,1,py-hh+1,sh(top));if(o.gua)for(const a of [-1,2])F(a,hh+1,1,py-hh-1,sh(top,.3));if(o.falda)pg(o.falda,x-3,T+py-3,x+4,T+py-3,x+6,y-3,x-5,y-3);if(o.del)F(-1,hh+1,5,py-hh+2,o.del);
EB(x-3,T,8,hh+1,s);F(-3,0,7,2,pe);F(-3,1,2,o.largo?8:4,pe);P(x+d,T+4,INK);P(x+d*3,T+4,INK);if(o.big)F(1,5,3,1,pe);
if(o.hat){R(x-5,T+1,12,1,o.hat);R(x-3,T-2,7,3,lt(o.hat,.2));R(x-3,T,7,1,sh(o.hat,.6))}
(o.br||[[-4,al*.62],[5,al*.62]]).forEach((m,i)=>{L(x+(i?3:-3),T+hh+1,x+m[0],T+m[1],i&&!o.gua?s:sh(s,.15),2);R(x+(i?3:-4),T+hh,2,3,top);R(x+m[0],T+m[1],2,2,s)})};
// michi parado o sentado; el sombrero deja las orejas afuera
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GAT[0],cl=lt(c,.45),co=sh(c,.4),h=o.sit?16:19,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
if(o.pat)for(const a of [-4,2]){R(x+a,y-2,4,2,o.pat);P(x+a,y,$1);P(x+a+3,y,$1)}
R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,lt(top,.4));else EB(x-1,T+10,5,6,cl);
pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);if(o.zz){R(e-4,T+5,2,1,INK);R(e+3,T+5,2,1,INK)}else if(o.gaf){R(e-5,T+3,4,3,INK);R(e+2,T+3,4,3,INK);R(e-1,T+4,3,1,INK);P(e-4,T+4,$2);P(e+3,T+4,$2)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co);
if(o.vin){R(x-7,T+2,15,2,o.vin);R(x-7,T+2,15,1,lt(o.vin,.4))}
if(o.hat){R(x-4,T-4,9,5,o.hat);R(x-4,T-4,3,1,lt(o.hat,.4));R(x-4,T,9,1,sh(o.hat,.6));R(x-8,T+1,17,1,o.hat);pg(c,x-9,T+2,x-8,T-4,x-5,T+1);pg(c,x+5,T+1,x+8,T-4,x+9,T+2)}
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const cart=(s,x,y,c,f=CR,k=1)=>{const w=tw(s,k)+8,a=rd(x-w/2);R(a-1,y-1,w+2,5*k+8,sh(c,.5));R(a,y,w,5*k+6,c);R(a+1,y+1,w-2,1,lt(c,.3));txt(s,x,y+3,f,k,.5)};
// cocotero: tronco curvo con anillos, hojas que se arquean y caen en flecos
const palma=(x,y,h,l=6,r=26,k=1)=>{for(let j=0;j<=h;j++){const u=j/h,X=x+l*u*u,w=j<5?6-j*.3:u<.5?4:3;R(X-w/2,y-j,w,1,j%6<1?'#a07c70':'#c8a488');R(X+w/2-1,y-j,1,1,'#94706c')}
const cx=x+l,cy=y-h;for(const [a,u,q] of [[-.55,.95,.1],[.6,.9,.15],[-1,.5,.75],[1.05,.45,.7],[-.95,.12,1.05],[.9,.1,1.1],[-.42,.6,1.1],[.4,.55,1.15],[-.8,.8,.35],[.85,.75,.4]].map((v,i)=>[...v,i]).map(v=>[v[0]*r,v[1]*r,v[2]*r,v[3]])){const i=[-.55,.6].includes(a/r)?0:abs(a/r)>.7?1:2,n=rd(r*1.1),C=[['#3f7c6c','#4c8c70'],['#5ca070','#7cbc78'],['#4c9068','#6cac70']][i],yy=t=>cy-u*1.7*t*(1-t*.55)+q*t*t;
for(let m=0;m<=n;m++){const t=m/n,X=cx+a*t,Y=yy(t),f=(1.5+r*.26*sin(PI*min(1,t*.86+.12)))*(.8+hs(m,k)*.3);L(X,Y,X+(a>0?1:-1)*(1+t*2),Y+f,C[(m>>1)%2])}for(let m=0;m<=n;m++){const t=m/n;P(cx+a*t,yy(t),'#b8dc90')}}
N(4,i=>{EB(cx-5+i*2.6,cy+1+(i%2)*2,4,4,i%2?'#8a5c48':'#a87450')})};
const nota=(x,y,c)=>{R(x,y,2,2,c);R(x+2,y-5,1,6,c);R(x+2,y-5,3,1,c)};

/* ---------- patines: Lummus Park. Cocoteros altos, el cuartel de guardavidas con forma de barco (es real) y las barras de gimnasia ---------- */
{
const e={w:420,perfil:[[112,18,36],[292,-18,36]]},P0=-18,py=x=>-rd(perfilE(e,x));
const uvero=(x,y,r,k)=>{N(rd(r*1.5),i=>{const a=hs(i,k)*PI,m=r*Math.sqrt(hs(i,k+1)),X=x+cos(a)*m*1.5,Y=y-sin(a)*m*.9;EB(X-3,Y-2,6,5,['#4c8870','#62a078','#80b884'][min(2,fl(sin(a)*m/r*3.2))]);if(i%4===0)P(X,Y,'#e08878')})};
// muro bajo de piedra coralina, con su remate
const muro=(a,b)=>{for(let x=a;x<b;x++){const y=py(x);R(x,y-13,1,13,'#ecd4b8');R(x,y-15,1,2,'#fff0d8');P(x,y-13,'#c4a49c')}N(fl((b-a)/7),i=>{const x=a+2+i*7+hs(i,a)*4,y=py(x);EB(x,y-11+hs(i,3)*7,4,3,i%3?'#d8b8a4':'#f8e8d0');P(x+1,y-10+hs(i,3)*7,'#b8949c')});for(let x=a;x<b;x+=18)R(x,py(x)-13,1,13,'#c4a49c')};
const abuelo=n=>memo('abu'+n,()=>draw(34,18,()=>{const s=SKINS[2],y=7+n;R(2,2,2,3,s);R(2,12,2,3,s);L(3,4,8,y,s,2);L(3,13,8,y+1,s,2);R(8,y-2,9,5,CR);R(8,y+2,9,1,sh(CR));R(16,y-2,6,5,CO);L(21,y-1,29,y-1-n,s,2);L(21,y+1,29,y+1-n,s,2);R(29,y-2-n,2,4,'#f4f0e8');EB(3,y-4,7,8,s);R(3,y-4,7,2,$4);R(3,y-2,1,3,$4);P(7,y-1,INK);R(6,y+1,3,1,$4)}));
const domina=n=>memo('dom'+n,()=>draw(24,34,()=>{michi(11,29-n*6,{c:GAT[1],vin:$1,top:LM,br:[[-7,4+n*6],[7,4+n*6]]})}));
const tren=n=>memo('tren'+n,()=>draw(86,30,()=>{const b=i=>rd(sin(n*1.57+i*1.3)*.9);
michi(12,27-(b(0)>0?1:0),{c:GAT[4],top:'#50c0d0',pat:CR,br:[[-7,13],[12,11]]});gente(30,27,{pat:CR,sho:1,top:'#ff8ab0',bot:'#6a5ab0',largo:1,sk:SKINS[3],pelo:'#4a3038',br:[[-6,4+b(1)],[10,10]]});michi(49,27,{c:GAT[2],top:CO,pat:AM,br:[[-7,13],[11,11]],vin:ME});gente(69,27-(b(2)>0?1:0),{pat:'#a0e0c8',sho:1,top:AM,bot:TQ,sk:SKINS[0],pelo:'#c87848',br:[[-5,12],[8,3-b(3)]]})}));
e.fondo=w=>{
 // médano con pasto de mar y uveros: detrás asoma el mar
 for(let x=0;x<w;x++){const y=py(x)-24-rd(5*sin(x*.031+1)+3*sin(x*.083));R(x,y,1,40,'#f0d8b0');R(x,y,1,2,$3);if(x%9<4)P(x,y+5+x%5,'#d8b898')}
 N(60,i=>{const x=6+hs(i,1)*408,y=py(x)-26-5*sin(x*.031+1);L(x,y,x+hs(i,2)*6-1,y-6-hs(i,3)*7,i%3?'#b0b478':'#88a878')});
 for(const [x,r,k] of [[128,17,2],[288,18,5],[318,14,9],[346,17,4],[6,11,3],[414,12,7]])uvero(x,py(x)-15,r,k);
 // cuartel de guardavidas: un barco déco de tres cubiertas
 {const X=158,y=P0,B=CR,S='#dcc8d0';
 const cub=(a,w,t,h,c=B)=>{EB(a,t,h*1.1,h*2,c);R(a+h*.55,t,w-h*.55,h,c);R(a+w-7,t,7,h,sh(c,.2));R(a+3,t+h-2,w-3,2,sh(c,.28));R(a+3,t,w-1,2,$0)};
 cub(X+34,48,y-79,18);N(4,i=>{const a=X+46+i*8;R(a,y-74,6,7,$8);R(a,y-71,6,1,B)});R(X+44,y-76,36,1,'#e87898');
 cub(X+15,84,y-60,26);R(X+29,y-54,59,11,'#3c6c90');N(10,i=>{R(X+29+i*6,y-54,1,11,B);if(i%3===0)L(X+31+i*6,y-46,X+34+i*6,y-53,'#a8dce0')});R(X+29,y-49,59,1,B);R(X+26,y-57,63,2,'#e87898');
 cub(X,106,y-34,34);for(const [j,c] of [[12,TQ],[15,TQ],[18,TQ]])R(X+5-j*.18,y-34+j,101+j*.18,1,c);for(let j=0;j<34;j++)R(X+99,y-34+j,7,1,j%2?'#d0bccc':'#dcc8d0');R(X+2,y-3,104,3,'#c8a8b8');
 N(5,i=>{const a=X+15+i*13;EB(a,y-31,9,9,'#b898b0');EB(a+1,y-30,7,7,'#3c6c90');P(a+2,y-29,'#c8f0f0');P(a+3,y-28,'#c8f0f0')});
 R(X+80,y-19,16,19,CO);R(X+81,y-18,14,18,'#e8909c');R(X+87,y-18,2,18,CO);EB(X+82,y-15,4,5,$3);EB(X+90,y-15,4,5,$3);
 // barandas de cubierta
 for(const [a,b,t] of [[X+2,X+106,y-34],[X+18,X+99,y-60]]){R(a,t-7,b-a,1,$0);R(a,t-4,b-a,1,'#d8d0dc');for(let q=a;q<b;q+=5)R(q,t-7,1,7,$0)}
 // chimenea, mástil con banderines
 R(X+60,y-93,13,14,RS);R(X+60,y-90,13,3,CR);R(X+59,y-94,15,2,$0);R(X+70,y-92,3,13,sh(RS));R(X+46,y-116,2,38,$0);R(X+41,y-106,12,1,$0);
 {const l=[],m=[];N(14,i=>{const u=i/13;l.push([X+47-u*46,y-114+u*78+sin(u*PI)*9]);m.push([X+48+u*56,y-114+u*78+sin(u*PI)*6])});TL(l,'#a08098',1);TL(m,'#a08098',1)}N(14,i=>{const u=i/13,a=X+47-u*46,q=y-114+u*78+sin(u*PI)*9;if(i%2)pg([CO,AM,TQ,RS][i%4],a-2,q+1,a+3,q+1,a,q+6)});N(14,i=>{const u=i/13,a=X+48+u*56,q=y-114+u*78+sin(u*PI)*6;if(i%2)pg([TQ,RS,CO,AM][(i>>1)%4],a-2,q+1,a+3,q+1,a,q+6)});
 cart('BEACH PATROL',X+52,y-45,'#3a90a4',CR);
 // guardavidas en la cubierta con largavista; gaviota
 gente(X+89,y-34,{top:CO,bot:CO,sho:1,sk:SKINS[4],pelo:'#d8a860',d:-1,br:[[-7,4],[-5,4]]});R(X+80,y-51,4,3,$d);michi(X+15,y-34,{c:GAT[3],hat:CR,top:CO});R(X+4,y-41,20,1,$0);R(X+4,y-38,20,1,'#d8d0dc')}
 muro(0,150);muro(268,w);
 // barras de gimnasia, turquesa y amarillas, sobre piso de goma
 pg('#e8a0a8',12,1,20,-5,110,-5,110,1);R(20,-5,90,1,'#f8c0c0');
 {const c='#38a0b0',a='#f0b840';for(const x of [24,52,80]){R(x,-54,3,52,c);R(x+2,-54,1,52,sh(c,.4));R(x-1,-56,5,3,a);R(x-1,-4,5,2,sh(c,.5))}R(24,-50,31,2,a);R(54,-44,29,2,a);R(24,-49,31,1,sh(a,.3));for(const x of [98,108]){R(x,-22,2,20,c)}R(94,-23,18,2,a)}
 gente(18,-1,{ch:1,d:1,top:LM,sho:1,bot:AZ,sk:SKINS[2],br:[[-5,2],[7,2]]});
 michi(103,-22,{sit:1,c:GAT[0],d:-1,vin:TQ,gaf:1});
 // bici con parlante y su dueño
 {const x=279,y=P0;for(const a of [-10,8]){EB(x+a-5,y-11,11,11,'#6a5a80');EB(x+a-4,y-10,9,9,'#f0dcc0');P(x+a,y-6,'#6a5a80')}tl(CO,1,x-10,y-6,x-5,y-14,x+5,y-14,x-1,y-6,x-10,y-6);L(x+8,y-6,x+5,y-17,CO);R(x+2,y-18,6,1,'#6a5a80');R(x-8,y-16,6,2,'#6a5a80');R(x-17,y-24,12,11,'#6a4a90');R(x-17,y-24,12,1,LA);EB(x-15,y-21,8,8,AM);EB(x-13,y-19,4,4,$5)}
 palma(142,py(142)+1,104,-9,27,1);palma(272,P0,113,10,28,3);palma(332,py(332)+1,92,-5,25,5);palma(8,1,108,5,24,2);palma(409,1,103,-7,25,4);
 // tacho, bebedero y flamencos paseando
 aire(150,-120,122,104,'#ffd8c8','14');encima(()=>R(-24,-210,w+48,240,'#ffd8c01c'))};
e.piso=(w,h)=>{ // paseo rosado con ondas claras; abajo arena, nido de tortuga y roca coralina
 R(0,0,w,h,'#ecd0a4');for(let y=12;y<h;y++)R(0,y,w,1,mix('#f0d4a8','#a07c80',clamp((y-12)/120,0,1)));
 for(let j=0;j<9;j++)for(let x=0;x<w;x++){const y=22+j*15+rd(3*sin(x*.03+j*2)+2*sin(x*.011+j));R(x,y,1,2,mix('#f8e4c0','#94707c',clamp(j/8,0,1)))}
 N(260,i=>P(hs(i,1)*w,14+hs(i,2)*186,i%2?'#c8a088':$3));
 R(0,0,w,1,$e);R(0,1,w,2,CR);R(0,3,w,7,'#f0a8b0');for(let x=0;x<w;x++){const y=5+rd(1.4*sin(x*PI/15));R(x,y,1,2,'#fff0e0')}R(0,10,w,2,'#b8808c');for(let x=0;x<w;x+=30)R(x,3,1,7,'#d88c9c');
 for(const [x,n] of [[8,6],[142,7],[272,8],[332,6],[409,5]])N(n,i=>{const a=(i-(n-1)/2)*7;tl('#b89078',1,x+a*.3,12,x+a*.8,17+i%3*2,x+a*.7,24+i%2*3,x+a*1.05,30+hs(i,x)*9)});
 const concha=(x,y,c)=>{EB(x-3,y-3,7,6,c);for(const a of [-2,0,2])L(x+a,y-2,x,y+2,sh(c,.3))};concha(46,24,RS);concha(182,40,CR);concha(300,27,LM);concha(388,52,RS);
 // nido de tortuga: huevos y dos que ya salieron
 {const x=218,y=42;EB(x-22,y-13,44,26,'#b08c80');EB(x-20,y-11,40,22,'#8c6c70');[[-15,3],[-9,4],[-3,4],[3,4],[9,3],[-12,-3],[-6,-2],[0,-2],[6,-3],[-3,-8],[3,-8]].forEach(([a,b])=>{EB(x+a-1,y+b-1,7,7,'#70525c');EB(x+a,y+b,5,5,CR);P(x+a+3,y+b+3,'#d8c0c0')});const t=(a,b)=>{EB(a-4,b-4,8,5,'#5a8070');EB(a-3,b-4,5,3,'#84b088');R(a+3,b-3,3,3,'#84a078');P(a+5,b-2,INK);R(a-3,b,2,1,'#84a078');R(a+2,b,2,1,'#84a078')};t(x+30,y-14);t(x+45,y-20)}
 // casitas de cangrejo fantasma
 for(const [x,y] of [[66,74],[322,70]]){tl('#8c6c70',4,x-4,y-2,x-14,y-16,x-10,y-30);EB(x-15,y-9,32,20,'#8c6c70');EB(x-13,y-7,28,16,'#6a5064');R(x+5,y-3,7,8,$8);EB(x-8,y-1,10,6,'#fff0dc');P(x-6,y-3,INK);P(x-2,y-3,INK);R(x-10,y+1,2,3,'#f0c8b8');R(x+2,y+1,2,3,'#f0c8b8')}
 // botella con mensaje, patín perdido, estrella
 pg('#90d0c0',92,44,106,40,108,45,94,50);R(107,40,4,3,'#c89068');R(96,43,8,3,CR);{const s=[];N(10,i=>{const a=i*PI/5,q=i%2?3:7;s.push([350+cos(a)*q,36+sin(a)*q])});PG(s,'#f08870')}
 N(26,i=>{const x=hs(i,5)*w,y=74+hs(i,6)*120;EB(x,y,16+hs(i,7)*20,7,'#c8a89880');P(x+5,y+2,$3)})};
e.vivo=(w,t)=>{N(2,i=>{V('abu'+i,()=>abuelo(i),0,-999);V('dom'+i,()=>domina(i),0,-999)});N(4,i=>V('tre'+i,()=>tren(i),0,-999));
 V('abu'+(fl(t*3)%2),0,54,-34);V('dom'+(t%2.4<1.2?1:0),0,27,-44+(t%2.4<1.2?0:0));
 const u=sin(t*.45);V('tre'+(fl(t*5)%4),0,176+u*14,P0-30);
 N(3,i=>{const m=(t*.5+i/3)%1;if(m<.85)V('not'+i,()=>draw(6,8,()=>nota(0,5,[$1,'#3a90a4','#8a5ab0'][i])),262+i*3+sin(m*9+i)*3,P0-28-m*30)});
 const m=(t*.09)%1;V('gav'+(fl(t*5)%2),()=>draw(11,7,()=>{pg(CR,0,2,5,4,10,2,5,6)}),10+m*380,-126+sin(t)*4)};
e.luz=[[158,-52,99,34,.62],[173,-78,77,26,.45],[205,-97,40,19,.3]];
e.noche=()=>{const X=158,y=P0;txt('BEACH PATROL',X+52,y-42,'#ffe8b0',1,.5);N(5,i=>{EB(X+14+i*13,y-30,7,7,'#ffe0a0');hal(X+17+i*13,y-27,8)});R(X+27,y-54,60,4,'#ffd89890');R(X+27,y-48,60,4,'#ffd89890');R(X+25,y-56,64,1,$1);R(X+42,y-76,38,1,$1);R(X+5,y-22,98,1,$2);hal(X+47,y-117,12,'#ff8a9a');EB(X+45,y-119,5,5,'#fff0e0');hal(X+88,y-20,9);for(const x of [36,68]){hal(x,-52,10,$2)}};
e.piezas=[{x:344,f:()=>S(64,[54,2],()=>{ // puesto de patines: estantes abajo, casilleros arriba
 R(1,24,62,30,'#ff8ab0');R(54,24,9,30,'#d85a90');R(4,28,48,11,'#5a2c60');R(4,42,48,10,'#5a2c60');N(4,i=>{for(const y of [28,42]){const c=[$0,$2,AM,'#a0f0c8'][(i+(y>30?2:0))%4],x=6+i*12;R(x,y+1,4,5,c);R(x,y+4,8,3,c);R(x,y+7,8,1,'#c04a80');P(x+1,y+8,CR);P(x+6,y+8,CR)}});
 R(24,3,38,18,'#28b0b8');R(54,3,8,18,'#1c8090');N(3,i=>{R(27+i*9,6,7,13,'#a0f0e0');R(27+i*9,8,5,1,'#1c8090');R(27+i*9,10,5,1,'#1c8090');P(32+i*9,14,$1)});
 R(0,21,64,4,AM);R(0,21,64,1,CREAM);R(0,24,64,1,'#c87830');R(22,0,42,4,AM);R(22,0,42,1,CREAM);R(22,3,42,1,'#c87830')}),pl:[[0,64,33],[22,64,54]]}];
e.obst=[
 {b:'wk',n:2,v:32,fps:6,hb:[17,13],x:84,f:i=>memo('perro'+i,()=>S(24,18,()=>{const c='#ffb040';R(1,14,22,2,$9);R(0,13,3,2,$9);R(21,13,3,2,$9);EB(3,15,4,4,$2);EB(17,15,4,4,$2);P(4+i,16,INK);P(18+i,17,INK);R(7,9,2,5,c);R(16,9,2,5,c);R(10,10,2,4,'#d88020');EB(6,5,14,7,c);tl(c,2,19,7,22,3-i);EB(2,1,9,8,c);R(0,5,4,3,CR);P(0,5,INK);P(4,3,INK);R(8,2,3,6,'#a85818');R(3,0,7,2,'#2f8ad8');EB(9,8,8,3,CR)}))},
 {b:'st',x:200,f:()=>memo('patin',()=>S(16,15,()=>{R(4,0,8,8,$0);R(3,6,12,5,$0);EB(1,5,7,6,$9);R(9,0,3,8,'#c0b8d8');R(4,2,4,1,$9);R(4,4,4,1,$9);R(1,10,14,2,'#7a4ab0');EB(1,11,5,4,'#ffc83c');EB(10,11,5,4,'#ffc83c')}))},
 {b:'fl',n:2,v:56,fps:8,y:[8,9],amp:1,x:322,f:i=>memo('frisbi'+i,()=>S(18,8,()=>{EB(0,0,18,7,'#ff4a3a');EB(2,1,14,4,'#ffd83c');EB(5+i*3,2,5,2,$0);R(1,5,16,1,'#b01c40')}))}];
MIA.esc.patines=e;
}

/* ---------- calleocho: el parque del dominó, la ventanita, la heladería y el cine déco de la torre con un trío de son ---------- */
{
const e={w:400},GU='#fdf6ea',TE='#d87850';
const teja=(x0,x1,y,h,in0,in1)=>{for(let j=0;j<h;j++){const u=1-j/h,a=rd(x0+in0*u),b=rd(x1-in1*u);for(let x=a;x<b;x++){const k=(x+400)%5;P(x,y-h+j,j%6===5?sh(TE,.35):k===0?sh(TE,.35):k===2?lt(TE,.3):TE)}}R(x0+in0,y-h-1,x1-x0-in0-in1,2,lt(TE,.4));R(x0-2,y,x1-x0+4,3,CR);R(x0-2,y+3,x1-x0+4,1,sh(CR,.35))};
// mesa de dominó vista de frente, con la hilera de fichas
const mesa=(x,y,w=24)=>{R(x-w/2+2,y-10,2,10,$f);R(x+w/2-4,y-10,2,10,$f);R(x-w/2,y-13,w,3,$a);R(x-w/2,y-13,w,1,'#8ad0a8');N(5,i=>{R(x-9+i*4,y-15,3,2,$0);P(x-8+i*4,y-15,INK)})};
const silla=(x,y,d,c='#e87898')=>{R(x-4,y-6,8,2,c);R(x-d*5-(d<0?1:0),y-15,2,11,c);R(x-4,y-4,1,4,'#8a8098');R(x+3,y-4,1,4,'#8a8098')};
const palmada=n=>memo('pal'+n,()=>draw(44,40,()=>{const x=28;silla(x,36,-1,'#50a0c0');gente(x,36,{sit:1,d:-1,top:GU,gua:1,bot:'#8a7a6a',sk:SKINS[3],pelo:$4,big:1,hat:$6,br:[[4,10],n?[-12,5]:[-7,-5]]});if(!n)R(x-7,13,2,3,$0);else{R(x-13,24,3,2,$0);for(const [a,b] of [[-17,21],[-9,19],[-14,18]])R(x+a,b,1,2,'#fff0a0')}}));
const son=n=>memo('son'+n,()=>draw(76,40,()=>{const k=n%2,b=n>1?1:0;
 // contrabajo, tres y maracas
 {const x=13;gente(x-1,38-b,{top:GU,gua:1,bot:$d,sk:SKINS[5],pelo:'#3a2c38',hat:$6,br:[[4,6],[8,12+k*2]]});EB(x+1,21,12,9,'#a85a38');EB(x,27,14,12,'#a85a38');EB(x+2,23,6,12,'#c87848');R(x+6,6,2,28,'#5a3438');R(x+5,4,4,3,'#5a3438');R(x+4,31,6,1,CR);P(x+4,28,INK);P(x+9,28,INK);R(x+5+k*3,20,2,2,SKINS[5])}
 {const x=39;michi(x,38-(1-b),{c:GAT[0],top:GU,hat:$6});EB(x-7,24,11,10,'#e0a058');EB(x-3,27,4,4,'#5a3438');L(x+3,27,x+14,20,'#8a5440',2);R(x+13,18,4,3,'#5a3438');R(x-4+k*2,29+k,3,3,lt(GAT[0],.45));R(x+8,23,3,3,lt(GAT[0],.45))}
 {const x=64;gente(x,38-b,{d:-1,top:GU,falda:'#f07898',sk:SKINS[2],pelo:'#4a3038',largo:1,br:[[-8,k?3:8],[8,k?8:3]]});R(x-2,17,4,2,'#ff5a7a');for(const [a,j] of [[-8,k?3:8],[8,k?8:3]]){EB(x+a-1,17-b+j-6,5,6,CO);R(x+a,17-b+j-4,3,1,AM)}}}));
const abani=n=>memo('aba'+n,()=>draw(27,9,()=>{R(13,0,1,5,$b);const l=[12,7,2][n];R(13-l,5,l*2+1,1,'#a07c70');R(12,4,3,3,$b)}));
const cola=n=>memo('col'+n,()=>draw(56,30,()=>{gente(8,28,{d:-1,top:'#5ab0a0',bot:'#6a5a90',sk:SKINS[0],pelo:'#d8d0dc',largo:1,falda:'#5ab0a0',br:[[-7,8+n],[3,13]]});R(1,15+n,2,2,$0);michi(23,28,{d:-1,c:GAT[2],top:LM,br:[[-7,14],[6,14-n*2]]});gente(38,28,{d:-1,top:CO,bot:AZ,sk:SKINS[3],pelo:'#3a2c38',br:[[-4,n?13:5],[4,13]]})}));
e.fondo=w=>{
 // ---- parque del dominó: techo de tejas a cuatro aguas sobre columnas
 R(0,-58,128,58,'#b8a0b0');R(4,-52,120,30,'#8cc8b8');
 // mural del fondo: sol, palmas y una ficha
 EB(48,-52,32,32,'#f8d088');EB(53,-47,22,22,'#ffe8b0');R(4,-30,120,8,'#5aa8b0');N(9,i=>R(8+i*13,-28+i%2*3,8,1,'#a8e0d8'));for(const x of [22,104]){L(x,-23,x+2,-42,'#8a6a70',2);for(const a of [-9,-5,5,9])tl('#4c9070',2,x+2,-42,x+2+a*.7,-46,x+2+a,-40)}
 R(4,-22,120,22,'#d8b0a8');for(let x=4;x<124;x+=8)R(x,-22,1,22,'#c89ca0');R(4,-22,120,1,CR);
 encima(()=>{R(4,-52,120,8,'#5a4a8050');R(4,-44,120,8,'#5a4a8030');R(4,-36,120,36,'#5a4a8018')});
 for(const x of [0,40,82,122]){R(x,-54,6,54,CR);R(x+4,-54,2,54,sh(CR,.28));R(x-1,-4,8,4,'#e8c8b0');R(x-1,-53,8,2,$0)}
 teja(0,128,-56,30,26,26);pg(CR,48,-86,80,-86,76,-97,52,-97);R(54,-95,20,7,'#8ab0c0');for(let i=0;i<5;i++)R(54+i*4,-95,1,7,CR);teja(46,82,-96,10,14,14);R(63,-113,1,7,$b);pg(CO,64,-113,72,-111,64,-108);
 cart('DOMINO PARK',64,-69,'#2f7c70',CR);
 for(const x of [33]){mesa(x,-3,26)}
 silla(16,-2,1);gente(16,-2,{sit:1,top:'#b8dcf0',gua:1,sk:SKINS[1],pelo:$4,big:1,br:[[-3,10],[8,9]]});gente(33,-14,{top:RS,sk:SKINS[2],pelo:'#4a3438',hat:$6,br:[[-5,8],[4,6]]});R(20,-16,26,3,$a);R(20,-16,26,1,'#8ad0a8');R(22,-13,2,11,$f);R(42,-13,2,11,$f);N(5,i=>{R(24+i*4,-18,3,2,$0);P(25+i*4,-18,INK)});
 silla(51,-2,-1,'#50a0c0');michi(51,-2,{sit:1,d:-1,c:GAT[3],hat:$6,top:GU,br:[[-8,9],[-6,12]]});
 mesa(92,-3,26);silla(75,-2,1,AM);michi(75,-3,{sit:1,c:GAT[4],top:'#8ad0c0',br:[[7,2],[8,9]]});gente(92,-14,{top:LA,sk:SKINS[0],pelo:$4,largo:1,br:[[-4,7],[4,4]]});R(79,-16,26,3,$a);R(79,-16,26,1,'#8ad0a8');N(5,i=>{R(82+i*4,-18,3,2,$0);P(83+i*4,-18,INK)});
 // ---- la ventanita
 {const X=128,T=-104,c='#a8dcc8';R(X,T,80,104,c);R(X+73,T,7,104,sh(c,.22));R(X-1,T-3,82,4,CR);R(X-1,T+1,82,1,sh(CR,.4));R(X+24,T-9,32,7,CR);R(X+30,T-13,20,5,CR);for(const j of [6,9,12])R(X,T+j,80,1,j===9?$c:CR);
 // balcón de la abuela
 for(const [a,l] of [[12,1],[50,0]]){R(X+a-2,T+21,20,27,CR);R(X+a,T+23,16,25,l?$8:'#5c88a0');R(X+a+7,T+23,1,25,CR);R(X+a-4,T+18,24,3,$c);R(X+a-4,T+18,24,1,'#ffc0c8')}gente(X+20,T+51,{d:1,top:LA,del:CR,sk:SKINS[1],pelo:$4,br:[[-4,11],[7,9]]});R(X+4,T+48,72,3,CR);R(X+4,T+51,72,1,sh(CR,.4));for(let i=0;i<=72;i+=4)R(X+4+i,T+38,1,10,$a);R(X+4,T+37,73,1,$a);N(5,i=>{const a=X+34+i*8;EB(a,T+33,8,6,'#5a9a6c');P(a+2,T+33,CO);P(a+5,T+35,'#ffb0c0')});
 cart('CAFÉ CUBANO',X+38,-48,'#c84a50',CR);
 // hueco, máquina de café y mostrador
 R(X+5,-33,40,21,'#5a3c50');R(X+6,-32,38,19,'#f8c878');R(X+6,-32,38,3,'#c88860');R(X+26,-26,14,10,'#c0c4d8');R(X+26,-28,14,3,CO);R(X+28,-23,3,2,$d);R(X+34,-23,3,2,$d);R(X+28,-20,2,3,'#6a4038');R(X+34,-20,2,3,'#6a4038');gente(X+16,-9,{top:GU,del:'#c84a50',sk:SKINS[2],pelo:'#4a3038',largo:1,br:[[-4,12],[8,8]]});R(X+4,-13,42,13,'#f0b8b8');N(6,i=>R(X+5+i*7,-10,5,9,i%2?'#f8d0c8':'#e89ca4'));R(X+2,-15,46,3,CR);R(X+2,-12,46,1,sh(CR,.4));N(3,i=>{R(X+22+i*5,-17,3,2,$0)});
 N(8,i=>{const a=X+1+i*6;pg(i%2?CR:'#3c9c78',a+1,-39,a+7,-39,a+6,-31,a,-31);EB(a,-33,6,4,i%2?CR:'#3c9c78')});
 // pizarra
 R(X+48,-36,30,32,$f);R(X+49,-35,28,30,'#3a4a58');txt('COLADA',X+63,-32,CR,1,.5);R(X+55,-24,16,1,AM);R(X+55,-20,12,1,'#a8c8c8');R(X+55,-16,15,1,'#a8c8c8');R(X+55,-12,10,1,'#a8c8c8')}
 // ---- heladería: balcón con los que ya compraron
 {const X=222,T=-106,c='#f8b8c4';R(X,T,80,106,c);R(X+73,T,7,106,sh(c,.22));EB(X,T-6,14,14,c);R(X+6,T-6,68,8,c);R(X+5,T-8,70,3,CR);R(X,T+20,80,2,CR);R(X,T+22,80,1,sh(c,.3));cart('FRUTAS',X+44,T-2,'#3a9ca8',CR,2);
 // cucurucho del cartel
 pg('#d89858',X+4,T+4,X+14,T+4,X+9,T+18);L(X+6,T+7,X+10,T+13,'#b87848');EB(X+3,T-3,12,9,'#fff0b0');EB(X+4,T-9,10,9,$7);P(X+9,T-10,CO);
 R(X+8,T+26,28,22,$8);R(X+44,T+26,24,22,'#5c88a0');for(const [a,b] of [[8,28],[44,24]]){R(X+a+b/2,T+26,1,22,CR);R(X+a-2,T+24,b+4,2,CR)}
 michi(X+17,T+52,{c:GAT[0],d:1,top:'#50b0c0',br:[[-6,14],[9,9]]});R(X+25,T+38,3,4,'#d89858');EB(X+24,T+34,5,5,'#b0e8a0');gente(X+36,T+52,{ch:1,d:-1,top:AM,sk:SKINS[3],pelo:'#3a2c38',br:[[-6,5],[4,9]]});R(X+28,T+42,3,3,'#d89858');EB(X+27,T+38,5,5,$7);gente(X+58,T+52,{d:-1,top:CR,sk:SKINS[1],pelo:'#c87848',largo:1,br:[[-7,7],[5,12]]});R(X+50,T+38,3,4,'#d89858');EB(X+49,T+34,5,5,'#c090e0');
 R(X-1,T+49,82,3,CR);R(X-1,T+52,82,1,sh(CR,.4));for(let i=0;i<20;i++)R(X+1+i*4,T+41,1,8,$0);R(X,T+40,79,1,$0);
 R(X+4,-40,68,40,'#d88898');R(X+6,-38,64,24,$3);R(X+6,-14,64,14,'#f0d8d8');N(8,i=>EB(X+8+i*8,-20,7,7,[$7,'#fff0b0','#b0e8a0','#c090e0','#ffb870'][i%5]));N(10,i=>pg(i%2?CR:'#50b0c0',X+i*8,-44,X+i*8+8,-44,X+i*8+7,-35,X+i*8-1,-35))}
 // gallo pintado de la vereda: escultura con flores

 R(208,-40,14,40,LA);R(207,-42,16,3,CR);R(208,-39,14,1,sh(LA));N(9,i=>{EB(206+hs(i,1)*13,-47+hs(i,2)*9,6,5,i%3?'#5a9a6c':'#e868a0')});{const x=214,y=0;R(x-9,y-4,18,4,'#c8a8b0');R(x-9,y-4,18,1,CR);L(x-2,y-5,x-2,y-9,'#e0a040',2);L(x+3,y-5,x+3,y-9,'#e0a040',2);EB(x-7,y-20,15,13,'#3a80c8');pg('#3a80c8',x+2,y-16,x+3,y-26,x+8,y-26,x+8,y-14);tl('#f0607c',3,x-5,y-15,x-10,y-20,x-9,y-25);tl(AM,2,x-5,y-17,x-8,y-24,x-6,y-27);tl('#50b890',2,x-4,y-17,x-4,y-25);EB(x+2,y-30,8,7,AM);R(x+3,y-32,2,3,CO);R(x+6,y-33,2,4,CO);R(x+9,y-27,3,2,'#f09040');R(x+7,y-24,2,3,CO);P(x+7,y-28,INK);for(const [a,b,k] of [[-3,-16,0],[1,-13,1],[4,-18,2]]){EB(x+a-1,y+b-1,4,4,[$0,AM,$7][k]);P(x+a,y+b,CO)}}
 // ---- el cine de la torre
 {const X=302,c='#fff0dc',s='#d8bccc';R(X,-78,98,78,c);R(X+91,-78,7,78,s);R(X-1,-81,100,4,$0);R(X,-77,98,1,s);N(3,i=>R(X,-72+i*4,98,1,'#58b0b8'));
 for(const [a,b,t] of [[26,44,-94],[32,32,-108]]){R(X+a,t,b,-t-78,c);R(X+a+b-5,t,5,-t-78,s);R(X+a-1,t-2,b+2,3,$0)}
 R(X+38,-138,20,64,'#58b0b8');R(X+54,-138,4,64,'#3a8c9c');R(X+37,-140,22,3,CR);R(X+42,-144,12,4,CR);R(X+46,-149,4,5,$c);for(const a of [35,59])R(X+a,-130,2,54,$c);[...'TOWER'].forEach((q,i)=>txt(q,X+47,-134+i*11.4,'#fff8e0',2,.5));
 for(const a of [6,74]){R(X+a,-64,16,14,CR);R(X+a+1,-63,14,12,'#5c88a0');R(X+a+8,-63,1,12,CR);R(X+a-2,-67,20,2,$c);R(X+a-2,-67,20,1,'#ffc8c8')}
 // marquesina
 R(X+4,-46,90,14,$c);R(X+6,-44,86,10,$e);txt('SON Y BOLERO',X+49,-41,$5,1,.5);R(X+2,-48,94,2,CR);R(X+2,-32,94,2,'#b85a78');N(23,i=>P(X+5+i*4,-47,'#ffb040'));
 R(X+4,-30,90,30,'#7a5474');R(X+4,-30,90,4,'#5a3c60');for(const a of [8,64]){R(X+a,-25,24,25,'#c85a60');R(X+a+2,-23,9,23,'#f0b080');R(X+a+13,-23,9,23,'#f0b080');R(X+a+11,-25,2,25,'#8a3c50');}R(X+36,-24,24,24,'#d8a8b0');R(X+38,-22,20,12,'#f8d890');
 R(X,-30,5,30,c);R(X+91,-30,7,30,s)}
 aire(130,-36,170,36,'#ffe0d0','1c');encima(()=>R(-24,-210,w+48,240,'#ffd8c820'))};
e.piso=(w,h)=>{ // baldosas rojas con fichas de dominó en mosaico; abajo, caliza con caracoles, raíces y agua clara
 R(0,0,w,h,'#e0c8a8');for(let y=22;y<h;y++)R(0,y,w,1,mix('#ecd8b8','#8a7090',clamp((y-22)/110,0,1)));
 N(150,i=>{const x=hs(i,1)*w,y=30+hs(i,2)*166,c=mix('#f8ecd0','#9a8098',clamp(y/130,0,1));EB(x,y,5+hs(i,3)*13,3+hs(i,4)*5,i%2?c:sh(c,.16))});
 N(16,i=>{const x=12+i*25+hs(i,8)*10,y=32+hs(i,9)*70;EB(x-4,y-4,9,8,'#c8a8a0');EB(x-3,y-3,6,6,'#fff0d8');EB(x-1,y-2,3,3,'#c8a8a0')});
 for(const x of [60,200,330])N(5,i=>{const a=(i-2)*9;tl('#9a6a60',2,x+a*.3,20,x+a*.8,30+i%2*5,x+a*.7,40,x+a*1.3,50+hs(i,x)*18)});
 // bolsón de agua dulce con pececitos
 {const x=128,y=48;EB(x-34,y-11,68,24,'#b89c98');EB(x-32,y-9,64,20,'#48a8b8');R(x-24,y-6,40,1,'#a8e8e0');N(4,i=>{const a=x-20+i*12,b=y-1+i%2*4;EB(a,b,6,3,['#ffb050',$3][i%2]);R(a+6,b,2,3,['#ffb050',$3][i%2])})}
 // cápsula del tiempo: maraca, ficha y foto
 {const x=268,y=46;EB(x-22,y-14,44,27,'#a88890');R(x-17,y-8,34,17,'#6a7c98');R(x-17,y-8,34,2,'#a8bcd0');R(x-15,y-5,30,12,$d);R(x-12,y-3,6,9,$e);R(x-12,y+1,6,1,INK);P(x-10,y-1,INK);P(x-9,y+3,INK);EB(x-3,y-4,6,6,CO);R(x-1,y+2,1,4,AM);R(x+5,y-3,8,8,LM);EB(x+7,y-2,4,4,'#c88a58')}
 R(0,0,w,1,$e);R(0,1,w,2,CR);R(0,3,w,14,'#d88068');for(let j=0;j<3;j++)for(let i=0;i<w/8+1;i++)R(max(0,i*8-j%2*4),3+j*5,7,4,['#d07860','#dc8a70','#c87060'][fl(hs(i,j)*3)]);
 for(let i=0;i<10;i++){const x=8+i*40,y=4;R(x,y,23,12,'#7a4850');R(x+1,y+1,21,10,CR);R(x+11,y+1,1,10,'#7a4850');const pt=(a,n)=>{const q=[[4,5],[1,1],[7,8],[1,8],[7,1],[1,5],[7,5]],l=[[0],[1,2],[0,1,2],[1,2,3,4],[0,1,2,3,4],[1,2,3,4,5,6]][n];l.forEach(k=>R(a+q[k][0],y+1+q[k][1],2,2,$5))};pt(x+1,(i*2)%6);pt(x+12,(i*5+3)%6)}
 R(0,17,w,4,'#e8d8c8');R(0,17,w,1,CR);R(0,21,w,2,'#a88890')};
e.vivo=(w,t)=>{N(2,i=>{V('pal'+i,()=>palmada(i),0,-999);V('col'+i,()=>cola(i),0,-999)});N(4,i=>V('son'+i,()=>son(i),0,-999));N(3,i=>V('aba'+i,()=>abani(i),0,-999));
 for(const x of [22,65,106])V('aba'+[0,1,2,1][(fl(t*9)+x)%4],0,x-10,-54);
 const u=t%2.6,p=u<1.5?0:1;prende=.25;V('pal'+p,0,80,-38);if(p&&u<2.3)V('dob',()=>draw(36,9,()=>txt('¡DOBLE!',18,2,'#fff0a0',1,.5)),73,-47-(u-1.5)*3);
 V('col'+(fl(t*1.1)%2),0,163,-29);V('son'+(fl(t*4)%4),0,312,-39);prende=1;
 N(3,i=>{const m=(t*.45+i/3)%1;if(m<.85)V('nt'+i,()=>draw(6,8,()=>nota(0,5,[$1,'#3a90a4','#8a5ab0'][i])),326+i*20+sin(m*8+i*2)*3,-52-m*24)});
 N(2,i=>{const m=(t*.6+i*.5)%1;if(m<.8)V('vap',()=>draw(3,3,()=>EB(0,0,3,3,CR)),156+i*6+sin(m*7)*2,-30-m*12)})};
e.luz=[[6,-52,34,52,.95],[46,-52,36,52,.95],[88,-52,34,52,.95],[37,-70,54,13,.9],[133,-33,40,21,1],[128,-13,50,13,.7],[140,-49,52,13,.9],[177,-35,28,30,.7],[208,-34,16,34,.6],[306,-46,90,14,1],[306,-30,90,30,.95],[230,-80,28,22,1],[140,-81,16,25,1]];
e.noche=()=>{R(134,-32,38,3,'#fff0b0');for(const x of [22,65,106])hal(x,-46,9);for(const a of [35,59]){R(302+a,-130,2,54,$1);}R(340,-138,1,64,$2);hal(350,-104,40,$1);[...'TOWER'].forEach((q,i)=>txt(q,349,-134+i*11.4,'#fff8e0',2,.5));N(23,i=>{if(i%2)EB(306+i*4,-48,3,3,'#ffe890')});txt('FRUTAS',266,-105,'#ffb0d0',2,.5);hal(266,-100,34,'#ff8ab8');R(306,-32,90,2,$2)};
e.piezas=[{x:228,f:()=>S(68,[54,2],()=>{ // carrito de guarapo con cajón de mangos arriba
 R(3,24,62,22,'#ff7a5a');R(55,24,10,22,'#c84a4a');R(6,28,46,13,'#fff4d8');R(7,29,44,11,'#2f9c70');txt('GUARAPO',29,32,'#fff4a0',1,.5);R(3,43,62,3,'#c84a4a');for(const x of [13,53]){EB(x-7,40,14,14,$5);EB(x-5,42,10,10,$g);R(x-1,42,2,10,$5);R(x-5,46,10,2,$5)}
 R(26,8,36,13,'#c88848');R(26,13,36,1,'#8a5430');R(26,18,36,1,'#8a5430');N(5,i=>{EB(27+i*7,5,7,8,['#ff9a3c','#ffc83c','#ff6a50'][i%3]);P(29+i*7,6,'#fff0b0')});for(const x of [26,60])R(x,4,2,17,'#8a5430');N(4,i=>{R(6+i*4,6+i%2*3,3,16,i%2?'#a8d860':'#80b848');R(6+i*4,12,3,1,'#5a8838')});
 R(0,21,68,4,'#38b8c0');R(0,21,68,1,CREAM);R(0,24,68,1,'#1c7c90');R(24,0,40,4,'#38b8c0');R(24,0,40,1,CREAM);R(24,3,40,1,'#1c7c90')}),pl:[[0,68,33],[24,64,54]]}];
e.obst=[
 {b:'st',x:140,f:()=>memo('plega',()=>S(15,18,()=>{const c='#ff4a2a',k='#8a1c30';L(12,8,3,16,k,2);L(4,8,12,16,k,2);R(11,0,3,9,c);R(10,0,3,7,'#ffa030');R(11,2,1,4,c);R(1,8,12,3,c);R(1,8,12,1,'#ffa030');R(1,11,12,1,k);R(2,16,3,2,k);R(12,16,3,2,k)}))},
 {b:'wk',n:2,v:26,fps:7,hb:[13,14],x:194,f:i=>memo('gallo'+i,()=>S(20,19,()=>{const c='#ff6a2a';tl('#1c7a5a',3,14,9,18,5,18,1);tl('#2a50c0',2,14,8,16,3,14,1);EB(5,6,12,9,c);pg('#ffc030',5,10,2,3,7,2,10,8);EB(1,1,7,6,'#ffc030');R(2,-1,2,3,'#f02038');R(5,-1,2,3,'#f02038');R(3,0,4,2,'#f02038');R(-1,4,3,2,'#ffe890');R(2,6,2,3,'#f02038');P(3,3,INK);EB(8,8,7,5,'#a82848');L(8,14,7-i*2,18,$g);L(12,14,12+i*2,18,$g);R(5-i*2,18,3,1,$g);R(10+i*2,18,3,1,$g)}))},
 {b:'hg',y:[7,7],x:308,f:()=>memo('platano',()=>S(20,52,()=>{EB(6,0,8,7,'#c8c0d8');EB(8,2,4,3,INK);R(9,6,2,22,'#e8d8b0');R(9,24,3,24,'#6a9038');N(3,j=>N(4,i=>{const x=1+i*5,y=28+j*7;tl(i%2?'#ffe03c':'#f0c020',3,x+1+(i<2?1:-1),y,x+(i<2?0:2),y+4,x+1,y+7);P(x+1,y+9,'#5a4020')}))}))}];
MIA.esc.calleocho=e;
}

/* ---------- marina: el muelle de Coconut Grove, con manatíes, pelícanos, iguana y un pescador que duerme ---------- */
{
const e={w:400},AG='#58bcb8',HU='#fff6e8';
const peli=(x,y,d=1,k=0)=>{const c='#a08a90';EB(x-5,y-10,10,9,c);EB(x-d*2-3,y-9,7,6,'#7c6878');R(x-d*6,y-4,3,2,'#7c6878');tl('#fff0dc',2,x+d*3,y-8,x+d*5,y-11,x+d*3,y-14);EB(x+d*3-2,y-17,6,5,'#fff0d8');pg('#f0b070',x+d*5,y-15,x+d*5,y-12,x+d*(k?7:12),y-(k?6:10),x+d*(k?5:12),y-(k?6:11));P(x+d*4,y-15,k?$b:INK);R(x-2,y-1,2,1,'#e0a050');R(x+1,y-1,2,1,'#e0a050')};
const pilote=(x,t)=>{R(x-3,t,7,-t+6,'#b08c7c');R(x-3,t,2,-t+6,'#d0ac94');R(x+3,t,1,-t+6,'#806878');R(x-4,t-1,9,2,CR);R(x-3,-9,7,2,'#e8d8c0');R(x-3,-6,7,2,'#e8d8c0')};
const mana=(id,w)=>memo('man'+id,()=>draw(w+8,rd(w*.62),()=>{const c='#8c94a4',h=w*.4;EB(6,2,w*.72,h,c);EB(8,2,w*.5,h*.4,'#b0b8c0');EB(w*.62,h*.95-1,w*.3,3,'#747c94');pg(c,w*.7,h*.3,w*.95,h*.35,w+6,h*.1,w+7,h*.9,w*.95,h*.75,w*.7,h*.8);EB(1,h*.28,w*.28,h*.66,c);EB(0,h*.55,w*.17,h*.42,'#a8acb8');P(w*.13,h*.45,INK);P(2,h*.68,'#5a607c');P(5,h*.68,'#5a607c');pg('#747c94',w*.3,h*.85,w*.42,h*.8,w*.36,h*1.4,w*.26,h*1.35)}));
// hocicos que asoman a respirar
const asoma=(n,w)=>memo('aso'+w+n,()=>draw(w+10,w,()=>{const c='#9098a8',h=[3,w*.36,w*.52][n],b=w-3;if(n){EB(5,b-h,w*.62,h*2,c);EB(w*.45,b-h*.45,w*.5,h,'#7c8498');EB(5+w*.06,b-h*.62,w*.4,h*.8,'#b8bcc4');P(5+w*.12,b-h*.45,'#5a607c');P(5+w*.3,b-h*.45,'#5a607c');if(n>1){P(5+w*.1,b-h*.66,INK);P(5+w*.44,b-h*.66,INK)}}
 g.clearRect(0,b,w+10,9);R(3,b,w*.75,1,'#e8fff4');R(6,b+1,w*.6,1,'#a0e0d8')}));
const sueno=n=>memo('sue'+n,()=>draw(40,34,()=>{const x=14;R(x-6,24,14,2,'#f0b850');tl('#f0b850',2,x-6,25,x-9,12);L(x-4,26,x-6,32,$b);L(x+6,26,x+8,32,$b);gente(x,32,{sit:1,top:'#f0f0e8',bot:'#6a90a8',sho:1,sk:SKINS[2],pelo:$4,big:1,hat:$6,br:[[4,12],[5,10]]});R(x-3,19+n,9,4,$6);R(x-4,22+n,12,1,'#d8b880')}));
const casco=(x,y,L_,c,s)=>{pg(c,x,y-14,x+L_,y-16,x+L_-9,y,x+10,y);pg(sh(c,.22),x+3,y-6,x+L_-6,y-7,x+L_-9,y,x+10,y);R(x+3,y-10,L_-8,2,s);R(x,y-15,L_,1,$0)};
e.fondo=w=>{
 // el agua de la dársena
 const fin=j=>w-44+hs(j,3)*50;for(let x=0;x<w+10;x++){const y=-34+rd(1.3*sin(x*.05)+sin(x*.13));for(let j=0;j<40;j++)if(x<fin(j>>1))P(x,y+j,j<20?AG:'#48a8ac');if(x>w-40)continue;P(x,y,'#c8f0e0');if(x%3)P(x,y+2,'#90d8cc')}N(110,i=>R(hs(i,1)*(w-14),-31+hs(i,2)*30,4+hs(i,3)*9,1,i%3?'#8cd8cc':'#ffd0c0'));
 // veleros del fondo
 for(const [x,h,c] of [[70,66,RS],[196,74,ME],[246,88,LM],[284,62,LA],[300,80,RS]]){pg(HU,x-14,-33,x+16,-34,x+11,-26,x-9,-26);R(x-10,-30,22,1,c);R(x-5,-37,11,4,'#f0e0dc');R(x,-34-h,1,h,'#fff4e8');L(x,-34-h,x+15,-34,'#e8c8c8');L(x,-34-h,x-13,-34,'#e8c8c8');R(x-9,-42,10,3,c);R(x-6,-34-h*.7,13,1,'#e8d8d8')}
 encima(()=>R(-24,-140,w+48,116,'#ffd0c848'));
 // capitanía: casilla de madera coral con techo de chapa
 {const c='#f49888';R(4,-50,50,50,c);R(47,-50,7,50,sh(c,.25));for(let y=-46;y<0;y+=5)R(4,y,50,1,sh(c,.14));pg('#c8e0dc',-1,-48,59,-48,48,-66,10,-66);for(let i=0;i<10;i++)L(11+i*4,-65,1+i*6,-49,'#94b8bc');R(-1,-49,60,2,$0);R(10,-67,38,2,$0);R(25,-84,2,18,$0);pg('#ff9040',27,-84,40,-80,27,-76);
 cart('MARINA',29,-45,'#2f8490',CR);R(9,-29,15,29,CR);R(11,-27,11,27,'#3a9ca8');R(12,-25,9,9,'#c8f0e8');EB(12,-13,9,9,CO);EB(14,-11,5,5,'#3a9ca8');R(12,-9,9,1,CR);R(29,-30,19,15,CR);R(31,-28,15,12,$8);michi(38,-13,{c:GAT[1],hat:$0});R(29,-16,19,2,CR);R(28,-14,21,2,sh(CR,.3));EB(31,-10,7,8,'#ff9040');EB(39,-10,7,8,AM);R(31,-7,7,2,CR);R(39,-7,7,2,CR)}
 // el velero grande, con vela a rayas a medio izar y hamaca
 {const x=92,y=-8;R(x+42,-140,3,112,'#fff4e8');R(x+44,-140,1,112,'#d0b0b8');R(x+34,-108,19,1,'#fff4e8');L(x+43,-139,x+106,-24,'#d8b8c0');L(x+43,-139,x+1,-24,'#d8b8c0');
 const Vv=[[x+41,-118],[x+41,-40],[x+4,-40]];PG(Vv,'#fff0e0');for(let j=-118;j<-40;j++){const u=(j+118)/78,a=x+41-37*u;if(fl((j+118)/11)%2)R(a,j,37*u,1,fl((j+118)/22)%2?'#ff9aa8':'#ffb870');P(a,j,'#e8c8c8')}R(x+2,-40,42,3,'#c89878');N(4,i=>R(x+20+i*4,-108+i*14,1,3,'#e8c8c8'));
 pg('#ffb0a0',x+47,-122,x+47,-46,x+88,-40);pg('#ffc8b8',x+47,-122,x+47,-62,x+62,-55);
 R(x+24,-32,44,9,HU);R(x+24,-32,44,2,$0);N(4,i=>R(x+29+i*9,-29,6,4,'#3c6c90'));casco(x,y,106,HU,'#ff7a90');txt('MAREA',x+64,-15,'#3c6c90',1,.5);N(8,i=>{R(x+4+i*14,-31,1,8,'#d8b8c0')});R(x+4,-31,99,1,'#fff4e8');
 // siesta en la proa, y grumete
 michi(x+14,-22,{c:GAT[4],hat:$0,top:'#50b0c0',br:[[-7,13],[8,3]]});gente(x+84,-22,{top:$0,bot:CO,sho:1,sk:SKINS[3],pelo:'#3a2c38',d:-1,br:[[-8,5],[-6,9]]});for(const a of [12,92])R(x+a,-14,5,8,'#50a8c0')}
 // mangle con iguana
 {const c='#94706c';for(const [a,b,q] of [[352,336,-30],[356,350,-34],[362,366,-34],[368,384,-30],[374,394,-28]])tl(c,2,a,-46,(a+b)/2-(b<360?3:-3),q,b,-2);tl(c,4,364,-34,362,-50,368,-66);tl(c,3,362,-46,344,-52,326,-51);tl(c,3,366,-54,384,-62);
 N(95,i=>{const a=hs(i,1)*2*PI,m=Math.sqrt(hs(i,2)),x=366+cos(a)*m*31,y=-76+sin(a)*m*20;EB(x-4,y-3,8,6,['#3f7c68','#5a9c70','#80b87c'][clamp(fl((-(y+76)/20+1)*1.4+hs(i,3)*.8),0,2)])});N(14,i=>EB(328+hs(i,6)*20,-62+hs(i,7)*8,7,5,i%2?'#5a9c70':'#80b87c'));
 // iguana echada en la rama
 const v='#90c060';tl('#74a450',2,346,-55,354,-53,358,-46,356,-38);EB(328,-59,20,6,v);EB(320,-62,11,7,v);EB(320,-57,5,4,'#d0d880');P(323,-60,INK);N(8,i=>R(328+i*2.4,-61+i%2,1,2,'#f09050'));R(331,-54,3,3,v);R(342,-54,3,3,v);R(334,-57,2,3,'#74a450');R(340,-57,2,3,'#74a450')}
 for(const [x,t] of [[64,-20],[222,-22],[312,-18],[394,-26]])pilote(x,t);peli(222,-23,-1);peli(312,-19,-1,1);peli(394,-27,-1);
 // farolito, cajones y soga
 R(397,-1,3,1,CR);tl('#e8d0a8',1,64,-14,100,-9,140,-9,180,-10,222,-15);
 aire(160,-40,170,40,'#ffe0d0','18');encima(()=>R(-24,-210,w+48,240,'#ffd8c81c'))};
e.piso=(w,h)=>{ // tablones, pilotes y el agua en corte con su pradera de pasto marino
 const fo=94;for(let y=0;y<h;y++)R(0,y,w,1,mix('#50b8b8','#2c5c90',clamp(y/105,0,1)));
 for(let i=0;i<9;i++)pg('#a0e8d818',20+i*47,16,34+i*47,16,14+i*47,h,-14+i*47,h);
 N(60,i=>{const y=18+hs(i,1)*70;R(hs(i,2)*w,y,4+hs(i,3)*8,1,'#a0e8d850')});
 for(let x=0;x<w;x++){const y=fo+rd(3*sin(x*.04)+2*sin(x*.017));R(x,y,1,h,'#d8c098');R(x,y,1,1,'#f8e8c0');R(x,y+8,1,1,'#b89c90')}
 N(150,i=>{const x=hs(i,4)*w,y=fo+2+3*sin(x*.04),l=6+hs(i,5)*13;tl([$a,'#58a880','#2c7470'][i%3],1,x,y,x+1,y-l*.5,x-1+i%3,y-l)});
 const pz=(x,y,c,d=1)=>{EB(x-4,y-2,8,5,c);pg(c,x-d*3,y,x-d*7,y-3,x-d*7,y+3);P(x+d*2,y-1,INK);R(x-1,y-2,1,4,lt(c,.5))};
 for(const [x,y,c,d] of [[44,30,AM,1],[56,36,AM,1],[50,42,AM,1],[206,28,$7,-1],[216,34,$7,-1],[352,30,$3,1],[366,37,'#ffa060',1],[120,68,$7,1],[250,72,AM,-1],[340,74,'#c0a0f0',-1]])pz(x,y,c,d);
 // raya, caballito y una caña que se fue al fondo
 {const x=285,y=fo-12;pg('#a88cb0',x-12,y,x,y-6,x+12,y,x,y+6);L(x+10,y,x+24,y+3,'#a88cb0');P(x-5,y-2,INK);P(x-5,y+1,INK)}
 for(const x of [14,112,206,302,390]){R(x-4,10,9,fo-6,'#8a6c70');R(x-4,10,3,fo-6,'#b0908c');R(x+4,10,1,fo-6,'#5c4c68');for(let j=0;j<8;j++)EB(x-5+hs(j,x)*7,15+j*5,4,3,j%2?'#5a9c80':'#d8c8b8')}
 R(0,0,w,1,$e);R(0,1,w,2,'#fff0dc');R(0,3,w,5,'#d8ac8c');for(let x=0;x<w;x+=13){R(x,1,1,7,'#a87c74');P(x+2,4,'#8a6468');P(x+10,4,'#8a6468')}for(let x=6;x<w;x+=26)R(x,5,5,1,'#c09480');R(0,8,w,3,'#a87c74');R(0,11,w,2,'#70587090');for(let x=0;x<w;x++)if((x+fl(3*sin(x)))%5)P(x,14,'#d8fff0')};
e.vivo=(w,t)=>{N(3,i=>{V('aso34'+i,()=>asoma(i,34),0,-999);V('aso20'+i,()=>asoma(i,20),0,-999)});N(2,i=>V('sue'+i,()=>sueno(i),0,-999));
 const a=t%4.4,q=a<.5||a>3.9?1:a<3.6?2:1;V('aso34'+(a>4.1?0:q),0,268,-36);const b=(t+3.4)%4.4;V('aso20'+(b>4?0:b<.4||b>3.7?1:2),0,246,-22);
 if(a>.6&&a<1.4)N(4,i=>P(276+i*3,-26-(a-.6)*12-i%2*3,'#f0fff8'));
 V('sue'+(fl(t*1.2)%2),0,64,-33);const m=t*.5%1;V('zz',()=>draw(5,7,()=>txt('Z',0,1,CR)),84+m*7,-32-m*14);
 // la caña con su boyita: pica y nadie se entera
 const d=rd(sin(t*3)*1.2);N(3,i=>V('cana'+i,()=>draw(24,32,()=>{const d=i-1;tl('#8a5c58',1,0,15,10,5,18,1);L(18,1,19,26+d,CR);R(18,25+d,3,2,CO);R(18,27+d,3,1,$0)}),0,-999));V('cana'+(d+1),0,82,-31);
 const u=(t*.05+.2)%1;V('mg',()=>flipX(mana('g',37)),-50+u*(w+60),30+sin(t*.8)*2);V('mc',()=>flipX(mana('c',18)),-74+u*(w+60),42+sin(t*.8+1)*2)};
e.luz=[[4,-49,50,49,.7],[28,-31,21,18,1],[116,-32,44,9,.9],[102,-23,87,15,.45]];
e.noche=()=>{N(4,i=>{R(121+i*9,-29,6,4,'#ffe0a0')});hal(142,-27,11);EB(134,-143,4,4,'#ff8a8a');hal(136,-141,9,'#ff8a9a');for(const [x,h] of [[70,66],[196,74],[246,88],[284,62],[300,80]]){hal(x,-34-h,6);P(x,-34-h,'#fff8d0')}N(24,i=>R(125+hs(i,1)*34,-7+hs(i,2)*7,6,1,'#ffd89080'));N(9,i=>{const a=92+i*12;EB(a+4,-32,3,3,['#ffe890','#ff8ab8','#80f0e8'][i%3])});hal(394,-24,14)};
e.piezas=[{x:192,f:()=>S(66,[54,2],()=>{ // caballete con dos kayaks y armario de chalecos
 for(const x of [5,56]){R(x,24,5,30,'#a8683c');R(x+3,24,2,30,'#7a4430')}R(5,38,56,2,'#7a4430');const k=(y,c,d)=>{pg(c,0,y+4,8,y,58,y,66,y+4,58,y+9,8,y+9);R(6,y+6,54,2,d);EB(24,y,18,4,$5);R(8,y,14,1,lt(c,.5))};k(27,'#ffb820','#e07a20');k(42,'#ff4a80','#b8285c');
 R(20,3,34,18,'#2f80d8');R(47,3,7,18,'#1c5aa8');N(3,i=>{const x=22+i*9;R(x,6,7,13,'#ff8a2a');R(x+2,6,3,5,'#1c3a78');R(x,13,7,2,'#fff4a0')});
 R(0,21,66,4,'#f0d060');R(0,21,66,1,CREAM);R(0,24,66,1,'#b87c30');R(18,0,38,4,'#f0d060');R(18,0,38,1,CREAM);R(18,3,38,1,'#b87c30')}),pl:[[0,66,33],[18,56,54]]}];
e.obst=[
 {b:'wk',n:2,v:22,fps:5,hb:[18,10],x:340,f:i=>memo('igu'+i,()=>S(28,14,()=>{const c='#5ae03c';tl($h,3,17,8,22,11,27,9+i*2);EB(5,4,15,8,c);EB(0,1,9,8,c);R(0,6,6,3,'#d8f090');P(3,3,INK);P(4,3,$0);N(6,j=>R(5+j*2.4,1+j%2+(j>3?1:0),2,3,'#ff7a1c'));EB(4,8,4,5,'#ffb040');R(7-i*2,10,3,4,$h);R(15+i*2,10,3,4,$h);R(11,6,2,4,$h);R(15,6,2,4,$h)}))},
 {b:'rl',n:8,fps:10,v:34,x:166,f:i=>memo('boya',()=>giro(8,(u,v,r)=>r<8?'#ffe04a':r<17?'#1c3a78':abs(u)<2?$0:abs(v)<2?$0:u*v>0?'#ff3c3c':'#ff7a3c'))[i]},
 {b:'fl',n:2,v:46,fps:5,y:[8,9],amp:1,x:96,f:i=>memo('pelv'+i,()=>S(30,15,()=>{const c='#b87850';EB(9,5,15,7,c);pg(c,22,6,29,4,29,9,22,10);EB(6,3,8,7,'#fff0c8');pg('#ff9a28',8,5,-1,9,1,11,9,10);P(8,5,INK);pg(i?'#7a4a48':'#8a5450',...(i?[12,7,22,7,24,14,17,14]:[12,7,22,7,27,-1,19,-1]));R(12,6,10,2,'#e0a878')}))}];
// la olita sube y baja colchonetas inflables de rayas
e.cruce={t:'sube',n:2,f:w=>S(w,20,()=>{const n=max(3,rd(w/10));EB(0,1,9,11,$1);EB(w-9,1,9,11,$1);R(4,1,w-8,11,$1);N(n,i=>{if(i%2)R(4+i*(w-8)/n,2,(w-8)/n,8,'#fff0f0')});R(3,10,w-6,2,'#c0306c');R(0,3,2,5,AM);R(w-2,3,2,5,AM);R(0,0,w,1,CREAM);R(0,1,w,2,'#ff9ac0');for(let x=0;x<w;x++){const y=12+rd(sin(x*.6));R(x,y,1,20-y-(x<3||x>w-4?3:0),'#38b0b8');P(x,y,'#e8fff4')}for(let x=3;x<w-6;x+=9)R(x,16,5,1,'#90e0d8')})};
MIA.esc.marina=e;
}

/* == LA LUZ: tarde, crepúsculo y noche según av; de noche se prenden las luces de cada escena */
{const l0=MIA.lejos;if(l0)MIA.lejos=(a,u,av)=>{l0(a,u,av);av=MIA.va;tarde=clamp((av-.15)/.35,0,1);oscu=clamp((av-.42)/.42,0,1);MIA.tarde=tarde*(1-oscu)}}
MIA.luzde=luzde;
for(const id of ['patines','calleocho','marina']){const e=MIA.esc[id],v0=e.vivo,w=e.w,up=170,al=up+200,pz=(i,k)=>memo('pz'+id+i+k,()=>k?luzde(pz(i,0),.94,.88,.97):e.piezas[i].f()),
 dia=()=>draw(w+48,al,()=>{g.translate(24,up);e.fondo(w);const c=draw(w,200,()=>e.piso(w,200));for(let x=0;x<w;x++){const y=-rd(perfilE(e,x+.5));g.clearRect(x,y,1,3);g.drawImage(c,x,3,1,197,x,y+3,1,197)}}),
 capas=()=>memo('luz'+id,()=>{const d=dia();return [luzde(d,1,.76,.84),draw(w+48,al,()=>{D(luzde(d,.52,.43,.78),0,0);const c=luzde(d,1,.9,.84);(e.luz||[]).forEach(([x,y,a,b,k])=>{g.globalAlpha=k;g.drawImage(c,x+24,y+up,a,b,x+24,y+up,a,b)});g.globalAlpha=1}),draw(w+48,al,()=>{g.translate(24,up);e.noche()})]});
 e.vivo=(w,t)=>{const o=g.globalAlpha,c=capas(),k=[tarde*.7*(1-oscu),oscu*.94,oscu];
  c.forEach((q,i)=>{if(k[i]>.02){g.globalAlpha=o*k[i];D(q,-24,-up)}});g.globalAlpha=o;
  e.piezas.forEach((p,i)=>{const a=pz(i,0),b=pz(i,1),x=p.x,y=1-a.height-rd(perfilE(e,x+a.width/2));if(max(tarde,oscu)>.02)D(a,x,y);if(oscu>.02){g.globalAlpha=o*oscu;D(b,x,y);g.globalAlpha=o}});v0(w,t)}}
}
/* Miami, parte c: el hall del hotel déco (hotel), la pileta de la terraza con nado sincronizado (pileta) y los galpones pintados de Wynwood (murales). */
{
const M={},memo=(k,f)=>M['miac_'+k]||(M['miac_'+k]=f());
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+5.9)*43758.5453;return q-fl(q)};
const BL='#ffffff',AM='#ffd23a',K1='#3a3060',K2='#fffaf0',K3='#f8b868',K4='#f4dca0',K5='#a890b0',K6='#d8c4ec',K7='#c8c4d8',K8='#ffd890',CR='#fff4e0',ME='#a0e0c8',RO='#f8b0c0',LI='#f8e8a0',LV='#c0b0e8',CE='#8ad0e0',TQ='#3ab0b8',DA='#ffc890',CO='#f07a70',FU='#e0588c',NE='#ff5a9a',CY='#50e0e8',OR='#e0b060',ML='#c08a5c',MD='#8a5a48',MO='#5a3c58',VE='#4a9a78',VC='#7ac088',VO='#387868',LZ='#ffe8a8';
const PE=['#e89a5c','#9290a8','#f4e8d8','#5a5070','#c89c74'],SK=['#f2c49c','#dca478','#b8784e','#83553c'];
const N=(n,f)=>{for(let i=0;i<n;i++)f(i)},F=(l,f)=>l.forEach((q,i)=>f(q,i));
const par=l=>l.flatMap((q,i)=>i%2?[]:[[q,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,n,...l)=>TL(par(l),c,n);
const so=(c,k=.2)=>mix(c,'#6a4a90',k),ai=(c,k=.16)=>mix(c,'#ffe8dc',k);
const Q=(x,y,w,h,c,l)=>{R(x,y,w,h,c);R(x,y,w,1,l||lt(c,.4))};
const en=(x,y,f)=>{g.save();g.translate(x,y);f();g.restore()};
const pose=(k,w,h,f)=>memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h-2);f()})); // una pose anclada en los pies
const pon=(cv,x,y)=>g.drawImage(cv,rd(x)-(cv.width>>1),rd(y)-cv.height+2);

/* -- vecinos: michi y persona, 21 px */
const cab=(x,y,r,o={})=>{const c=o.c||PE[0],d=o.d||1,h=rd(r*1.65),t=y-(h>>1),s=so(c,.24);
F([-1,1],q=>{pg(q*d<0?s:c,x+q*r+.5,y,x+q*r*.92+.5,t-r*.5,x+q*r*.18+.5,t+1);P(x+q*(r-2),t,'#f09a98')});
EB(x-r,t,r*2+1,h,c);EB(x+d*r*.18-r*.6,y+r*.02,r*1.2+1,r*.75,lt(c,.5));
F([-1,1],q=>{const ex=rd(x+d*r*.2+q*r*.45),ey=rd(y-r*.14);if(o.z)R(ex-1,ey,2,1,INK);else R(ex,ey-1,1,2,INK)});
if(o.gf)F([-1,1],q=>R(rd(x+d*r*.2+q*r*.45)-1,rd(y-r*.14)-1,3,2,K1));
P(rd(x+d*r*.2),rd(y+r*.16),'#d84a60')};
const mi=(x,y,o={})=>{const d=o.d||1,c=o.c||PE[0],T=y-(o.s?16:20),k=o.t||TQ,cs=so(c);
if(!o.m){tl(cs,2,x-d*3,y-3,x-d*8,y-4,x-d*9,y-9,x-d*7,y-12);if(o.s)R(d>0?x:x-7,y-3,8,3,c);else{R(x-4,y-4,3,4,o.b||cs);R(x+1,y-4,3,4,o.b||c)}}
pg(k,x-3,T+9,x+4,T+9,x+5,T+17,x-4,T+17);R(d>0?x-4:x+3,T+11,2,6,so(k));if(o.dl)R(x-2,T+11,5,6,o.dl);
(o.br||[[-6,6],[6,6]]).forEach((m,i)=>{const a=x+(i?3:-3);L(a,T+11,x+m[0],T+11+m[1],i?k:so(k,.15),2);R(x+m[0]-1,T+10+m[1],3,3,c)});
cab(x,T+5,6,o);if(o.go)o.go(x,T)};
const siesta=(x,y,c)=>{const s=so(c,.25);EB(x-9,y-9,19,10,c);EB(x-6,y-9,13,4,lt(c,.25));tl(s,2,x+8,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-9,y-10,x-6,y-7);pg(c,x-1,y-4,x-2,y-10,x-5,y-7);EB(x-10,y-8,10,8,c);EB(x-9,y-4,7,3,lt(c,.5));R(x-8,y-4,2,1,INK);R(x-4,y-4,2,1,INK);P(x-6,y-3,'#d84a60')};
// d mirada, k piel, t ropa, b pantalón, f pollera, h pelo, ps piernas al aire, s sentado, br manos
const ge=(x,y,o={})=>{const d=o.d||1,s=o.k||SK[0],t=o.t||TQ,h=o.h||'#3e2c38',u=o.s?5:0,A=(a,b,w,z,c)=>R(d>0?x+a:x-a-w+1,y+b+u,w,z,c),b=o.b||'#6a6a9a';
if(o.la)A(-4,-20,3,9,h);if(o.s){A(-2,-8,8,3,o.f||b);A(4,-7,2,3,o.ps?s:o.f||b);A(4,-5,3,1,'#5a4a68')}else{if(o.f)pg(o.f,x-3,y-9,x+4,y-9,x+6,y-2,x-5,y-2);else{A(-2,-7,2,6,o.ps?so(s,.12):so(b));A(1,-7,2,6,o.ps?s:b);if(o.ps)A(-3,-8,7,3,b)}A(-2,-1,3,1,'#5a4a68');A(1,-1,3,1,'#5a4a68')}
A(-3,-15,7,8,t);A(-3,-15,1,8,so(t,.25));if(o.dl)A(-1,-13,5,7,o.dl);EB(x-3,y-21+u,7,7,s);A(-3,-21,7,2,h);A(-3,-20,2,4,h);
if(o.gf)A(0,-18,5,2,K1);else if(o.z){A(0,-17,2,1,INK);A(3,-17,1,1,INK)}else{A(1,-18,1,1,INK);A(3,-18,1,1,INK)}if(o.ri)A(1,-16,3,1,'#b03a58');if(o.bi)A(1,-16,3,1,h);if(o.ro)EB(x-d*2-3,y-24+u,6,5,h);if(o.g){A(-3,-22,7,3,o.g);A(3,-20,3,1,so(o.g,.3))}
if(o.pj){A(-5,-20,11,1,'#e8c880');A(-3,-23,7,3,K4);A(-3,-21,7,1,o.pj)}
(o.br||[[-4,-8],[4,-8]]).forEach((m,i)=>{L(x+(i?3:-3),y-14+u,x+m[0],y+m[1]+u,so(t,i?.05:.25),2);R(x+m[0],y+m[1]+u,2,2,s)})};

/* -- plantas, luces y oficio déco */
// palmera: tronco con anillos y hojas en arco con sus flecos
const palma=(x,y,h,le=0,r=22,a='#5a9e8a',b='#88c49c',tr='#b08a7c')=>{const X=u=>x+le*u*u;N(h,j=>{const q=rd(X(j/h)),w=j<4?5:3;R(q-(w>>1),y-j,w,1,j%5?tr:so(tr));P(q-(w>>1),y-j,lt(tr,.3))});const cx=rd(X(1)),cy=y-h;
F([[-1,.25],[-.86,-.35],[-.5,-.8],[0,-1],[.5,-.8],[.86,-.35],[1,.25],[-.62,.45],[.62,.45]],([p,q],k)=>{const c=k%2?a:b,n=rd(r*(k>6?.8:1));N(n,i=>{const u=i/n,px=cx+p*n*u*(1-.12*u),py=cy+q*r*.62*u+u*u*r*.62*(1+q*.3),l=rd((k===3?2:4+r*.16)*sin(PI*min(1,u*.85+.15)));L(px,py,px-p*2+(k===3?(i%2?2:-2):0),py+l,i%3?c:so(c,.18),1);P(px,py,lt(c,.35))})});
F([[-3,1],[1,2],[-1,3]],([p,q])=>EB(cx+p,cy+q,4,4,q%2?'#a8743c':'#c8944c'))};
const hojas=(x,y,r,c=VE)=>{F([[-1,-.3],[-.75,-.8],[-.35,-1.1],[.1,-1.25],[.5,-1],[.85,-.65],[1,-.2]],([p,q],k)=>{const c1=k%2?c:lt(c,.22);TL([[x,y],[x+p*r*.6,y+q*r*.8],[x+p*r,y+q*r*.75+2]],c1,2);L(x+p*r*.6,y+q*r*.8,x+p*r,y+q*r*.75+4,so(c1,.12),1)})};
const maceta=(x,y,c=CO,r=13)=>{hojas(x,y-9,r);pg(c,x-5,y-9,x+6,y-9,x+4,y,x-3,y);R(x-6,y-10,13,2,lt(c,.35));R(x+2,y-7,2,6,so(c));R(x-4,y-5,8,1,lt(c,.35))};
const op=(m,f)=>{const q=g.globalCompositeOperation;g.globalCompositeOperation=m;f();g.globalCompositeOperation=q}; // pintar con otra mezcla
const halo=(x,y,r,c=LZ)=>F([[1,'14'],[.66,'1c'],[.36,'2c']],([k,a])=>EB(x-r*k,y-r*k*.9,r*k*2,r*k*1.8,c+a));
const tubo=(c,...l)=>{TL(par(l),c+'50',3);TL(par(l),lt(c,.35),1)}; // caño de neón
const velo=(x,y,w,h)=>N(4,i=>R(x-i*3,y-h+i*6,w+i*6,h-i*6,'#ffeee020')); // aire entre el decorado y lo que se juega
const tabla=(x,y,w,c='#f0d8b0')=>{R(x,y,w,3,c);R(x,y,w,1,CREAM);R(x,y+2,w,1,dk(c,.25))};
const X=MIA.esc;

/* == HOTEL: el hall déco cortado como una casa de muñecas. Por el ventanal curvo se ve pasar la tarde de verdad */
const yH=12,XH=236; // el salón del ventanal está tres escalones más abajo
X.hotel={w:400,perfil:[[XH,-12,24,4]],
fondo(w){const P1=ai('#f6c4c0',.1),P2=ai('#f8dcc8',.1);
// azotea: cejas de tres franjas y el nombre en letras corpóreas
R(0,-118,w,14,CR);F([[-118,ME],[-114,RO],[-110,LV]],([y,c])=>{R(0,y,w,2,c);R(0,y+2,w,1,so(c,.18))});R(-2,-121,w+4,3,CR);R(-2,-119,w+4,1,so(CR,.25));
R(52,-139,2,18,K5);R(146,-139,2,18,K5);R(46,-125,108,2,K5);[...'SOLANA'].forEach((l,i)=>{const x=50+i*17;R(x,-140,13,15,so(CO,.3));R(x-1,-141,13,15,CO);txt(l,x+3,-138,CR,2)});
pg('#d8b888',206,-121,210,-128,222,-128,226,-121);siesta(216,-127,PE[1]);R(258,-131,20,10,'#d8d0dc');R(258,-131,20,2,CR);N(5,i=>R(260+i*3,-127,2,4,'#a8a0b8'));L(330,-121,330,-142,K5);pg(NE,331,-142,345,-138,331,-134);
// paredes
R(0,-104,XH+12,104,P1);N(6,j=>R(0,-104+j*2,XH+12,1,j%2?P1:so(P1,.1)));R(0,-24,XH,24,ai(ME,.1));R(0,-25,XH,2,CR);R(0,-23,XH,1,so(ME,.25));N(24,i=>R(3+i*10,-20,1,15,so(ME,.12)));R(0,-4,XH+4,4,so('#d8a0a8',.1));
// sol de yeso detrás del mostrador
{const cx=59,cy=-52;N(17,i=>{const a=PI+i*PI/16,b=a+PI/16;pg(i%2?ai(DA,.05):ai('#fbe0b0',.1),cx,cy,cx+cos(a)*44,cy+sin(a)*44,cx+cos(b)*44,cy+sin(b)*44)});N(34,i=>{const a=PI+i*PI/33;P(cx+cos(a)*46,cy+sin(a)*46,OR)});EB(cx-19,cy-19,39,39,ai(CO,.1));EB(cx-15,cy-15,31,31,ai('#f8a088',.1));EB(cx-10,cy-10,21,21,LZ);
R(12,cy,94,40,P1);R(12,cy,94,2,OR);
// casillero de llaves
R(26,-49,66,27,ML);R(26,-49,66,1,lt(ML,.4));N(7,i=>N(3,j=>{const x=28+i*9,y=-47+j*8;R(x,y,8,7,so(ML,.45));if(hs(i,j)>.35){P(x+3,y+1,LZ);R(x+3,y+2,1,3,OR);P(x+4,y+4,OR)}else if(hs(i,j)>.15)R(x+1,y+2,6,4,CR)}));R(24,-51,70,2,CR)}
// columna de la entrada con franjas
R(0,-104,14,104,CR);R(10,-104,4,104,so(CR,.16));N(3,i=>R(2+i*3,-104,1,104,so(RO,.05)));F([-90,-86,-82],y=>R(0,y,14,2,ME));
// entrepiso: ojos de buey, puertas y huéspedes; baranda de caño curvo
R(112,-104,124,44,ai(K6,.12));N(4,j=>R(112,-104+j*2,124,1,so(LV,j%2?.02:.14)));F([124,214],x=>{EB(x-9,-95,19,19,CR);EB(x-7,-93,15,15,'#6a9ac0');EB(x-7,-93,15,8,'#8cc0dc');R(x,-93,1,15,CR);R(x-7,-86,15,1,CR)});
F([[144,'21',CO],[190,'22',TQ]],([x,n,c])=>{R(x-2,-92,17,31,CR);R(x,-90,13,29,ai(c,.12));txt(n,x+7,-86,CR,1,.5);R(x+3,-78,7,1,so(c,.25));P(x+10,-72,LZ)});
ge(178,-61,{k:SK[2],t:LI,f:FU,la:1,ri:1,br:[[-5,-9],[6,-9]]});
R(108,-61,128,7,CR);R(108,-55,128,1,so(CR,.3));F([[-60,RO],[-58,ME]],([y,c])=>R(110,y+1,126,1,c));R(112,-75,124,2,OR);R(112,-75,124,1,lt(OR,.5));N(9,i=>R(114+i*15,-74,1,13,OR));N(8,i=>EB(118+i*15,-72,8,8,OR));N(8,i=>EB(119+i*15,-71,6,6,ai(K6,.12)));EB(104,-75,12,20,OR);EB(106,-73,12,16,ai(K6,.12));R(112,-73,4,12,ai(K6,.12));
// marco del ascensor, con el abanico de los pisos
R(166,-40,42,40,CR);R(168,-38,38,38,so(OR,.1));R(204,-40,4,40,so(CR,.2));EB(168,-52,39,39,CR);EB(170,-50,35,35,'#fbe8c8');R(166,-36,42,3,CR);R(172,-33,30,33,MO);N(9,i=>{const a=PI+(i+.5)*PI/9;P(187+cos(a)*15,-34+sin(a)*14,i%2?CO:MD)});
// columna acanalada entre el hall y el salón
R(214,-54,20,54,CR);N(4,i=>R(217+i*4,-50,1,46,so(CR,.2)));R(230,-54,4,54,so(CR,.18));R(212,-54,24,4,ME);R(212,-5,24,5,so(LV,.1));
// salón: cielorraso bajo, pared y ventanal curvo
R(XH,-104,w-XH,104+yH,ai('#a8dcd0',.14));R(XH,-104,w-XH,12,CR);F([[-101,RO],[-97,LV]],([y,c])=>R(XH,y,w-XH,2,c));R(XH,-92,w-XH,1,so(CR,.35));N(16,i=>R(242+i*10,-90,1,102,so(ME,.1)));
R(XH,6,w-XH,6,so('#d8a0a8',.1));
const vx=252,vy=-82,vw=132,vh=74;R(vx+26,vy-4,vw-22,vh+8,CR);EB(vx-4,vy-4,60,60,CR);R(vx-4,vy+26,60,vh-22,CR);
op('destination-out',()=>{EB(vx,vy,56,56,INK);R(vx+28,vy,vw-28,vh,INK);R(vx,vy+28,40,vh-28,INK)});
// el jardín de afuera
g.save();g.beginPath();g.rect(vx+3,vy,vw-3,vh);g.clip();palma(300,-6,46,8,21);palma(366,-6,58,-6,23);N(26,i=>EB(vx-4+i*5.4,-22+hs(i,3)*5,11,18,i%3?'#5a9a80':'#7ab890'));N(16,i=>EB(vx+4+i*8,-19+hs(i,4)*7,3,3,[FU,DA,RO][i%3]));g.restore();
F([vx+44,vx+88],x=>R(x,vy,2,vh,CR));R(vx,vy+22,vw,2,CR);for(const x of [vx+52,vx+98])pg('#ffffff30',x,vy+20,x+12,vy,x+18,vy,x+6,vy+20);R(vx-7,-8,vw+14,4,CR);R(vx-7,-5,vw+14,1,so(CR,.3));
// pecera sobre su pedestal
R(250,-2,40,14,CR);F([1,5,9],y=>R(250,-2+y,40,1,ME));R(286,-2,4,14,so(CR,.2));R(247,-30,46,28,OR);R(249,-28,42,24,'#4ab4c4');R(249,-28,42,5,'#7ad4d8');N(3,i=>R(249,-20+i*6,42,1,'#5cc0cc'));R(249,-8,42,4,'#f0d8a8');F([[254,CO],[258,'#f0a0b0'],[282,LV],[286,CO]],([x,c],i)=>tl(c,2,x,-7,x+(i%2?2:-2),-13,x+(i%2?1:-1),-17-i%2*2));N(3,i=>L(266+i*5,-8,265+i*5+i%2*2,-19+i*2,VE));R(247,-31,46,2,lt(OR,.4));
// sillones y mesita: el que se durmió con el diario, y su gato
EB(298,-10,24,22,ai(FU,.18));EB(301,-7,18,16,ai(RO,.1));R(298,1,24,11,ai(FU,.18));R(300,1,20,1,ai(RO,.1));ge(310,12,{s:1,k:SK[1],t:'#6a9ad0',b:'#5a5c98',h:'#e8e0e8',z:1,bi:1});
maceta(383,12,CO,15);
// cierre: pared y franjas
R(w-13,-104,13,116,CR);N(3,i=>R(w-9+i*3,-92,1,104,so(ME,.05)));F([-84,-80,-76],y=>R(w-13,y,13,2,RO));
// mostrador curvo, lámpara y timbre
EB(16,-24,20,26,ai(TQ,.2));EB(84,-24,20,26,ai(TQ,.2));R(26,-24,68,24,ai(TQ,.2));N(11,i=>{R(24+i*7,-19,3,16,ai(ME,.1));R(27+i*7,-19,1,16,so(TQ,.15))});F([-8,-5],y=>R(17,y,86,1,LZ));R(13,-25,94,4,CR);R(13,-22,94,1,so(CR,.3));R(20,-2,80,2,MO);
R(24,-27,7,2,OR);R(27,-33,1,6,OR);EB(22,-39,12,8,VC);R(22,-35,12,1,LZ);halo(28,-34,15);EB(86,-29,7,6,OR);R(85,-26,9,1,MD);P(89,-30,LZ);Q(68,-28,12,3,CO);R(70,-31,2,3,CO);R(76,-31,2,3,CO);R(68,-32,12,2,CO);
// plafones y velo
velo(108,0,64,58);velo(318,12,66,40)},
piso(w,h){ // terrazo con abanicos de bronce; abajo, lavadero, ascensor y cocina
R(0,0,w,3,K2);R(0,3,w,1,so(OR,.1));R(0,4,w,22,'#f4d4c8');for(let x=0,i=0;x<w;x+=40,i++){const c=[ME,LI,LV][i%3];R(x,4,40,22,i%2?'#f8e4d4':'#f4d0cc');for(let j=0;j<22;j++){const m=sqrt(max(0,400-j*j));R(x+20-m,4+j,m*2,1,OR);const n=sqrt(max(0,18.4**2-j*j));R(x+20-n,4+j,n*2,1,ai(c,.1));const p=j<12?sqrt(max(0,144-j*j)):0;if(p){R(x+20-p,4+j,p*2,1,OR);R(x+20-p+1,4+j,p*2-2,1,ai([CO,TQ,FU][i%3],.35))}}}
N(w*1.5,i=>P(hs(i,1)*w,5+hs(i,2)*20,[BL,CO,'#5a9a98',OR,MO][i%5]+(i%5?'90':'')));R(0,26,w,3,CR);R(0,28,w,2,so(CR,.35));
const B=70;R(0,30,w,B-30,'#7a7ca8');N(10,j=>R(0,30+j*4,w,1,'#7274a0'));N(50,i=>R(i*8+(i%2)*2,30,1,B-30,'#8486b0'));
// lavadero
R(0,33,166,3,'#c88a70');R(0,33,166,1,'#e8b090');F([24,64,104],x=>{R(x,36,3,8,'#c88a70');});
N(5,i=>{const x=8+i*23;Q(x,44,20,26,CR);R(x+17,44,3,26,so(CR,.25));R(x+2,46,7,2,CO);P(x+13,47,TQ);P(x+15,47,OR);EB(x+2,50,16,16,'#a8a4c0');EB(x+4,52,12,12,'#5ab0c8');EB(x+5+i%3,55+i%2,8,7,[CO,LI,RO,LV,ME][i]);P(x+6,54,BL)});
mi(136,B,{c:PE[2],t:FU,dl:CR,br:[[-6,4],[8,3]]});F([[0,RO],[4,CR],[8,ME],[12,LI]],([y,c])=>Q(142,66-y,14,4,c));
// foso del ascensor
R(166,30,42,h,CR);R(170,30,34,h,K1);L(184,30,184,h,'#8a88b0');L(190,30,190,h,'#8a88b0');N(12,i=>{R(171,34+i*9,4,1,'#6a688c');R(199,34+i*9,4,1,'#6a688c')});Q(178,54,18,24,'#c0a060');N(4,i=>R(179,58+i*5,16,1,MD));
// cocina
F([[218,8],[232,10],[247,7]],([x,r])=>{L(x,30,x,40,K7);EB(x-r/2-1,40,r+2,r+1,'#e0a070');EB(x-r/2,41,r-2,r-3,'#f4c494')});Q(262,46,30,24,'#d8d4e4');R(265,54,24,13,MO);R(267,56,20,9,'#ff9a50');F([[268,LZ],[275,LZ],[282,LZ]],([x,c])=>EB(x,59,5,5,c));
ge(306,B,{k:SK[3],t:CR,b:'#6a6a9a',h:CR,ri:1,br:[[-5,-9],[8,-10]]});R(303,46,7,4,BL);EB(302,43,9,6,BL);Q(320,61,54,9,CR);R(322,64,50,6,so(CR,.3));F([[346,18,RO],[346,12,CR],[346,7,RO]],([x,r,c],i)=>{Q(x-r+10,54-i*6,r*2-10,7,c);N(r/2-2,k=>EB(x-r+11+k*4,53-i*6,3,3,BL))});EB(344,37,5,5,CO);P(345,37,BL);F([328,366],x=>{Q(x-4,58,9,3,BL)});
R(384,30,3,B-30,CR);maceta(393,B,TQ,9);
// cimientos: la piedra coralina de Miami, con sus fósiles
R(0,B,w,4,CR);R(0,B+3,w,1,so(CR,.35));R(0,B+4,w,h,'#94788c');for(let y=B+4;y<h;y+=12)for(let x=-(y%3)*7;x<w;x+=26){const c=mix('#d8bca0','#a88a98',hs(x,y)*.5+.2);R(x,y,25,11,c);R(x,y,25,1,lt(c,.25));if(hs(x,y+1)>.5){EB(x+6,y+3,6,6,so(c,.2));P(x+8,y+5,lt(c,.4));P(x+9,y+7,lt(c,.4))}}R(166,B,42,2,K1);
// en los cimientos: un hueco con una siesta y otro con el baúl olvidado de un huésped
F([[84,96,28],[300,92,30]],([x,y,r])=>{EB(x-r-2,y-13,r*2+4,27,'#7a6080');EB(x-r,y-11,r*2,23,'#4a3a60')});EB(68,102,32,6,CO);siesta(84,105,PE[4]);txt('Z',98,90,CR);
Q(284,90,24,13,ML);R(284,95,24,1,OR);R(294,94,4,4,OR);R(287,90,2,13,MD);R(303,90,2,13,MD);EB(313,95,7,7,OR);EB(314,96,5,5,K2);halo(316,98,9,LZ);R(273,96,6,6,CO);R(273,96,6,1,CR)},
vivo(w,t){
// ascensor: la flecha recorre los pisos; llega, abre y saluda el botones
const c=t%6,ab=c<.4?0:c<.6?1:c<2.6?2:c<2.8?1:0,f=c<2.8?0:c<4.4?min(4,fl((c-2.8)*3)):max(0,4-fl((c-4.4)*3));
g.drawImage(memo('asc'+ab,()=>draw(30,33,()=>{R(0,0,30,33,'#ffe0a0');R(0,0,30,3,CR);N(4,i=>R(3+i*7,4,1,29,'#f0c080'));if(ab)ge(15,32,{k:SK[2],t:CO,b:MO,h:CO,g:CO,ri:1,br:[[-4,-8],[7,-18]]});const a=[15,9,3][ab];F([0,30-a],(x,i)=>{R(x,0,a,33,'#d8b068');R(x+(i?0:a-1),0,1,33,MD);if(a>4){pg(K4,x+a/2,8,x+a-2,16,x+a/2,24,x+2,16);pg('#d8b068',x+a/2,12,x+a-4,16,x+a/2,20,x+4,16);R(x+1,28,a-2,1,K4);R(x+1,3,a-2,1,K4)}})})),172,-33);
g.drawImage(memo('fle'+f,()=>draw(24,14,()=>{const a=PI+.35+f*.61;L(12,12,12+cos(a)*10,12+sin(a)*10,'#c03a50',2);EB(10,10,4,4,MD)})),175,-46);
// ventiladores de techo
F([[59,-104,0],[290,-92,1],[352,-92,2]],([x,y,k])=>{const n=fl(t*9+k)%4;g.drawImage(memo('ven'+n,()=>draw(48,15,()=>{R(23,0,2,8,OR);EB(20,6,8,5,OR);const a=[22,16,7,14][n];R(24-a,8,a,2,ML);R(24,8,a,2,ML);R(24-a,8,a*2,1,'#e0b088');EB(21,10,6,5,LZ)})),x-24,y)});
// recepcionista que sella
const s=fl(t*2.4)%4?0:1;pon(pose('rec'+s,34,34,()=>{mi(0,5,{m:1,c:PE[0],t:CO,br:[[-7,5],[8,s?7:1]],go:(x,T)=>{R(x-3,T-3,7,4,CO);R(x-3,T-1,7,1,OR)}});R(7,s?-2:-8,3,4,MD);R(-15,0,30,3,CR)}),54,-22);
// botones con la torre de valijas que se bambolea
const b=[0,1,2,1][fl(t*3)%4];pon(pose('bot'+b,48,60,()=>{ge(-6,0,{k:SK[1],t:CO,b:MO,g:CO,br:[[2,-10],[6,-11]]});F([[0,16,8,ML],[1,14,7,TQ],[2,15,6,FU],[3,10,6,OR],[4,8,5,VE]],([i,a,h,c])=>{const y=-9-[0,8,15,21,27][i]-h+8,x=5-a/2+rd((b-1)*i*.8)+5;Q(x,y-8,a,h,ai(c,.12));R(x+2,y-8,1,h,so(c,.35));R(x+a-3,y-8,1,h,so(c,.35))})}),222,0);
// peces
F([[0,CO,8],[1,LI,5],[2,FU,6]],([i,c,v])=>{const u=(t*v+i*21)%68,d=u<34?1:-1,x=251+(u<34?u:68-u);g.drawImage(memo('pez'+i+d,()=>draw(8,5,()=>{EB(d>0?2:0,0,6,5,c);pg(c,d>0?3:5,2,d>0?0:8,0,d>0?0:8,5);P(d>0?6:1,2,INK)})),x-1,-24+i*5+rd(sin(t*2+i)))});
const z=fl(t*1.6)%3;g.drawImage(memo('z'+z,()=>draw(12,14,()=>txt('Z',z*2,8-z*4,CR))),316,-28)},
piezas:[{x:106,f:()=>S(60,54,()=>{const B=(x,y,w,h,c,k)=>{R(x,y,w,h,c);R(x,y,2,h,lt(c,.35));R(x+w-4,y,4,h,dk(c,.22));F([9,w-13],q=>{R(x+q,y,4,h,k);R(x+q,y,1,h,lt(k,.4))});F([[0,0],[w-4,0],[0,h-4],[w-4,h-4]],([a,b])=>R(x+a,y+b,4,4,AM));R(x+(w>>1)-3,y+6,6,5,AM);R(x+(w>>1)-1,y+8,2,2,INK);tabla(x,y,w)};
B(0,28,60,26,'#2f8fc0','#e8a050');B(14,2,38,26,'#e8486a',K8);EB(24,37,10,8,BL);EB(25,38,8,6,'#ff8a3a');pg('#3aa060',29,38,29,44,25,41);R(37,46,13,6,LI);txt('MIA',38,46,'#c0305a');R(20,17,9,6,CR);R(20,20,9,3,'#59b8d8');EB(39,16,7,7,AM)}),pl:[[0,60,26],[14,52,52]]},
{x:322,f:()=>S(56,30,()=>{const c='#ff6a80';EB(0,4,16,24,c);EB(40,4,16,24,c);R(6,3,44,25,c);N(6,i=>{EB(6+i*7.4,3,8,19,lt(c,.18));R(12+i*7.4,6,1,12,dk(c,.18))});R(4,16,48,9,lt(c,.4));R(27,16,1,9,dk(c,.1));R(4,24,48,1,dk(c,.25));EB(0,12,11,16,c);EB(45,12,11,16,dk(c,.08));EB(2,14,6,8,lt(c,.3));EB(47,14,6,8,lt(c,.2));F([5,46],x=>R(x,27,5,3,AM));tabla(3,0,50);EB(13,11,9,9,'#4ad0c8');EB(34,11,9,9,'#ffe070')}),pl:[[2,54,30]]}],
obst:[{b:'st',x:78,f:()=>S(18,17,()=>{const c='#ffb02a';R(0,5,18,12,c);R(0,5,18,2,'#ffe08a');R(15,5,3,12,'#d07a10');R(0,10,18,1,'#a85a10');F([3,12],x=>R(x,5,2,12,'#7a3a18'));tl('#7a3a18',2,6,4,7,1,12,1,13,4);EB(6,11,6,5,'#ff4a78');P(8,13,BL)})},
{b:'rl',n:8,v:32,x:216,f:i=>memo('sombrerera',()=>giro(7,(u,v,r)=>r<7?'#ffe070':abs(u)<2||abs(v)<1?'#ff3f86':r>40?'#7a48c8':(u+v+40)%5<2?BL:'#a878f0'))[i]},
{b:'hg',x:268,f:()=>S(20,98,()=>{R(9,0,1,80,'#e8b868');R(5,0,10,3,AM);en(0,16,()=>{R(6,62,8,2,'#d8a040');R(3,64,14,3,AM);EB(1,66,18,15,'#fff6c8');EB(3,68,8,7,BL);R(1,72,18,2,'#ff5a9a');R(4,78,12,2,AM);R(8,80,4,2,'#d8a040')})})}]};

/* == PILETA: la terraza con trampolín alto de hormigón, cabañas rayadas y nado sincronizado. Bajo el borde se ve el agua en corte, y los cuartos de abajo con su gotera */
const ceja=(x,y,w,h,c,luz)=>{R(x-1,y-1,w+2,h+2,CR);R(x,y,w,h,luz?'#ffdf9a':'#6a8cb4');if(luz)R(x,y,w,3,'#fff4c8');else pg('#9cc0d8',x+1,y+h,x+w*.5,y,x+w*.8,y,x+w*.3,y+h);R(x+(w>>1),y,1,h,CR);R(x,y+(h>>1),w,1,CR);R(x-3,y-5,w+6,3,c);R(x-3,y-5,w+6,1,lt(c,.45));R(x-3,y-2,w+6,1,'#6a4a9040')};
const cabana=(x,y,c,o)=>{const W=30;pg(so(c,.45),x,y-26,x+W,y-26,x+W,y,x,y);R(x+3,y-24,W-6,24,so(c,.6));o&&o(x+15,y);N(3,i=>{R(x+i*2,y-26,1,26,i%2?CR:c);R(x+W-1-i*2,y-26,1,26,i%2?CR:c)});pg(CR,x,y-26,x+3,y-26,x+3,y-6,x,y-2);pg(CR,x+W,y-26,x+W-3,y-26,x+W-3,y-6,x+W,y-2);
N(6,i=>pg(i%2?CR:c,x-1+i*5.4,y-27,x+4.4+i*5.4,y-27,x+W/2+.5,y-39));N(6,i=>{const q=i%2?CR:c;R(x-1+i*5.4,y-27,5.4,3,q);EB(x-1+i*5.4,y-26,5.4,5,q)});R(x-1,y-24,W+2,1,'#6a4a9030');EB(x+14,y-42,3,3,OR)};
const PI0=58,PI1=300,YL=-15; // la pileta va de PI0 a PI1; YL = borde de enfrente
X.pileta={w:420,
fondo(w){
// jardín y cerco del fondo
palma(74,-18,74,10,25);palma(236,-18,60,-8,22);palma(330,-18,86,-10,25);
R(0,-40,w,26,ai('#6aa890'));N(80,i=>EB(-6+i*5.4,-46+hs(i,1)*5,10,12,ai(i%3?'#6aa890':'#8cc4a0')));N(34,i=>EB(4+i*12.4,-41+hs(i,2)*12,4,4,ai([FU,DA,RO,CR][i%4])));
N(17,i=>{R(60+i*17,-32,2,14,CR)});R(56,-33,290,2,CR);R(56,-26,290,1,CR);
// solado de enfrente y agua vista desde arriba
R(0,-20,w,20,ai('#f4c4b4'));N(30,i=>R(i*15,-20,1,20,so('#f4c4b4',.08)));R(0,-20,w,1,CR);EB(PI0-6,YL-3,16,20,CR);R(PI0,YL-3,PI1-PI0,18,CR);EB(PI1-9,YL-3,16,20,CR);
EB(PI0-3,YL,12,17,TQ);R(PI0+2,YL,PI1-PI0-4,15,TQ);EB(PI1-8,YL,12,17,TQ);R(PI0+2,YL,PI1-PI0-4,2,so(TQ,.3));N(70,i=>{const y=YL+3+hs(i,1)*11;R(PI0+3+hs(i,2)*(PI1-PI0-22),y,4+hs(i,3)*9,1,i%3?'#7adce0':'#c8f8f4')});

// cabañas
cabana(112,-18,'#e87a98',(x,y)=>{ge(x,y+1,{s:1,k:SK[3],t:LI,b:TQ,ps:1,gf:1,pj:FU,br:[[4,-9],[7,-10]]});R(x+7,y-10,2,4,BL)});
cabana(150,-18,'#4aa89c',(x,y)=>siesta(x+1,y-3,PE[4]));cabana(188,-18,'#e0a848',(x,y)=>ge(x,y,{k:SK[1],t:FU,f:FU,la:1,br:[[-6,-12],[6,-12]]}));
// torre de saltos: dos plataformas de hormigón blanco
{const x=256,c='#f4e8e4';pg(c,x+8,-18,x+14,-122,x+24,-122,x+30,-18);pg(so(c,.16),x+20,-122,x+24,-122,x+30,-18,x+22,-18);EB(x+13,-40,11,11,ai(CE,.1));EB(x+14,-92,9,9,ai(CE,.1));
F([[-62,26],[-104,34]],([y,n])=>{R(x+22-n,y,n+6,5,CR);R(x+22-n,y+4,n+6,2,so(c,.25));R(x+22-n,y,n+6,1,BL);R(x+22-n,y+2,n+6,1,CO);R(x+12,y-11,16,1,ME);F([12,20,27],q=>R(x+q,y-11,1,11,ME))});
R(x+30,-104,1,86,ME);R(x+36,-104,1,86,ME);N(20,i=>R(x+30,-100+i*4,7,1,ME))}
siesta(268,-62,PE[3]);
// hotel: esquina redondeada, cejas y aleta con reloj
{const x=346,c=ai('#a4dcc8',.1);EB(x,-124,30,30,c);R(x,-110,20,112,c);R(x+14,-124,w-x-14,126,c);N(8,i=>R(x+i,-110,1,112,mix(c,BL,.3-i*.035)));R(x+4,-128,w-x-4,4,CR);R(x+10,-131,w-x-10,3,RO);F([-116,-80,-44],(y,i)=>{F([[0,RO],[3,CR],[6,RO]],([q,k])=>R(x,y+22+q,w-x,1,k))});
F([-113,-77],(y,j)=>{ceja(x+8,y,18,18,CO,j);ceja(x+52,y,16,18,CO,!j)});ge(x+17,-59,{k:SK[2],t:LI,h:'#e8e0e8',ro:1,br:[[-7,-9],[6,-10]]});R(x+7,-61,20,3,CR);N(4,i=>EB(x+7+i*5,-64,5,5,i%2?FU:VE));
R(x+31,-146,16,146,CR);R(x+44,-146,3,146,so(CR,.2));R(x+34,-146,1,146,RO);R(x+41,-146,1,146,RO);R(x+30,-148,18,3,ME);EB(x+31,-142,15,15,OR);EB(x+33,-140,11,11,K2);L(x+38,-135,x+38,-139,MO);L(x+38,-135,x+41,-134,MO);[...'BAHÍA'].forEach((l,i)=>txt(l,x+36,-122+i*9,CO));
R(x+6,-36,22,36,CR);R(x+8,-33,18,33,'#5a88a8');R(x+16,-33,2,33,CR);pg('#8cb8cc',x+9,-14,x+15,-28,x+15,-20,x+9,-6);R(x+2,-41,30,4,CO);R(x+2,-41,30,1,lt(CO,.4));maceta(x+61,0,CO,12)}
// salvavidas en su silla alta
R(0,-70,13,70,CR);R(10,-70,3,70,so(CR,.18));R(-1,-73,15,3,ME);F([-60,-56,-52],y=>R(0,y,13,2,RO));hojas(6,-73,13,VE);
{const x=36;tl(CR,2,x-9,0,x-5,-34);tl(CR,2,x+10,0,x+6,-34);N(5,i=>R(x-8+i*.7,-6-i*6,17-i*1.4,1,so(CR,.12)));R(x-8,-35,18,3,CO);R(x-8,-35,18,1,lt(CO,.4));R(x-9,-49,2,14,CR);R(x-9,-49,3,1,CO);L(x-9,-36,x-9,-70,'#d8c4d0');N(6,i=>pg(i%2?CR:CO,x-24+i*5.4,-63,x-18.6+i*5.4,-63,x-8,-74));R(x-24,-63,32,1,so(CO,.3));R(x-5,-21,10,8,CR);R(x-1,-20,2,6,CO);R(x-3,-18,6,2,CO)}
velo(68,0,56,34);velo(304,0,46,58);},
piso(w,h){const a=PI0,b=PI1,D=54;
R(0,0,w,h,'#f0c8bc');for(let y=4,j=0;y<h;y+=9,j++)for(let x=-(j%2)*8;x<w;x+=16){const c=mix('#f0c4b8','#c89cb4',hs(x,j)*.3+j*.03);R(x,y,15,8,c);R(x,y,15,1,lt(c,.3))}
// el agua en corte: azulejos, fondo en pendiente, luces y escalerita
const fo=x=>x<a+80?30+(x-a)*.1:x<a+150?38+(x-a-80)*.2:52;R(a-4,3,b-a+8,D+3,CR);
for(let x=a;x<b;x++){const f=rd(fo(x));for(let y=5;y<f;y++){let c=mix('#5cd0d4','#2a86a8',y/64);if((x*2+y*3+rd(5*sin(y*.4)))%97<3&&y<44)c=mix(c,BL,.22);P(x,y,c)}R(x,f,1,D+4-f,(x>>3)%2?'#8cd0d0':'#a8e0dc');P(x,f,CR);P(x,f+4,'#5a9cb0')}
N(12,i=>pg('#c8fff41c',a+8+i*20,5,a+16+i*20,5,a+6+i*20,40,a-4+i*20,36));N(46,i=>R(a+2+hs(i,8)*(b-a-14),7+hs(i,9)*36,4+hs(i,7)*7,1,i%2?'#8ae8e460':'#1f6f9860'));F([a,b-3],x=>R(x,5,3,30,'#a8e0dc'));
F([a+44,a+118,a+198],x=>{halo(x+3,22,14,'#fff8c8');EB(x,19,7,7,CR);EB(x+1,20,5,5,'#fff0a0')});txt('3 FT',a+10,22,'#1f6f98');txt('9 FT',b-32,40,'#d8f8f4');
F([b-12,b-6],x=>R(x,5,1,24,'#e8e4f0'));N(4,i=>R(b-12,9+i*5,7,1,'#e8e4f0'));
// anillos en el fondo y un michi buzo que los junta
F([[196,CO],[206,LI],[234,FU]],([x,c])=>{EB(x,48,8,4,c);EB(x+2,49,4,2,'#4aa0b8')});en(216,42,()=>{const c=PE[0];L(5,1,12,-3,c,2);L(5,3,13,2,so(c),2);EB(-6,-2,13,7,c);tl(c,2,-6,3,-11,6);cab(-9,-1,5,{c,d:-1,gf:1});F([[-10,-12],[-13,-18],[-10,-25]],([x,y])=>EB(x,y,3,3,'#c8f4f4'))});
// borde: la tira clara por la que se corre
R(0,0,w,3,K2);R(0,3,w,2,'#5ab8bc');for(let x=0;x<w;x+=6)R(x,3,3,2,CR);
// cuartos de abajo: la gotera, la siesta y la ducha
const Y=D+7,al=29;for(let y=Y;y<h;y+=al+8){R(0,y,w,al,'#58508a');R(0,y-3,w,4,CR);
for(let x=0,i=y>Y?3:0;x<w;x+=70,i++){const c=[RO,ME,LI,LV][i%4],lu=i%3!==1;R(x,y,68,al,lu?ai(mix(c,'#c890b0',.2),.1):so(c,.55));N(8,k=>R(x+k*9,y,1,al,so(c,lu?.12:.6)));R(x+68,y,2,al,CR);
R(x+6,y+3,15,13,CR);R(x+7,y+4,13,11,lu?'#5a70b0':'#38306a');EB(x+12,y+6,5,5,LZ);
if(i%4===3){L(x+54,y,x+54,y+4,K7);EB(x+49,y+2,11,4,K7);N(5,k=>R(x+50+k*2,y+15+k%2*2,1,8,'#a8e8f0'));mi(x+54,y+al,{c:PE[1],t:CR})}
else{R(x+26,y+al-9,36,6,CR);R(x+34,y+al-9,28,6,i%2?TQ:CO);R(x+24,y+al-18,3,18,ML);R(x+60,y+al-12,3,12,ML);EB(x+27,y+al-14,9,7,BL);cab(x+33,y+al-12,5,{c:PE[(i+2)%5],z:1});if(i%4===1){txt('Z',x+42,y+al-21,CR);txt('Z',x+47,y+al-26,CR)}}
if(i%4===0){EB(x+46,y+2,9,3,'#7ab8c8');R(x+50,y+10,1,3,'#7ad8e8');R(x+50,y+18,1,3,'#7ad8e8');Q(x+7,y+al-8,10,8,OR);ge(x+15,y+al,{k:SK[2],t:CR,b:FU,br:[[5,-20],[-4,-8]]})}}}
},
vivo(w,t){
// sincronizadas: brazos, giro y pierna en punta; abajo, las patas
const q=fl(t*1.6)%6,k=[0,1,0,2,3,2][q],C=[0,4,2,1,0];
F(C,(c,i)=>{const x=136+i*18,y=1+rd(sin(t*3+i*.9)),p=i%2&&k===3?1:k;pon(pose('sin'+i+p,26,34,()=>{const o={c:PE[c]};if(p===3){L(0,-3,0,-22,PE[c],3);R(-1,-24,3,3,lt(PE[c],.4));L(2,-3,7,-8,so(PE[c]),2)}else{F([-1,1],s=>{const m=[[8,-12],[5,-21],[10,-3]][p];L(s*4,-4,s*m[0],m[1],PE[c],2);R(s*m[0]-1,m[1]-1,3,3,lt(PE[c],.3))});EB(-4,-7,9,8,[CO,FU,TQ,OR,CO][i]);cab(0,-10,6,o);EB(-6,-18,13,7,[FU,'#f0b840',CO,'#a878d8',FU][i]);R(-6,-13,13,1,CR);F([[-5,-18],[0,-20],[4,-18]],([a,b])=>{EB(a-1,b,4,4,CR);P(a,b+1,OR)})}R(-9,-1,19,1,'#d8fcf8')}),x,y);
const n=(fl(t*6)+i)%2;pon(memo('pat'+c+n,()=>draw(12,18,()=>{const u=PE[c];EB(2,-4,8,11,so(u,.1));L(3,5,n?1:4,14,u,2);L(7,5,n?8:6,n?11:15,so(u,.18),2)})),x,24)});
// salto desde lo alto
const s=t%5.2,u=(s-2.2)/1.1,pz=u<0?(fl(t*3)%2):u<1?2+min(2,fl(u*3)):5;if(pz<5){pon(pose('sal'+pz,34,34,()=>{const c=PE[2];if(pz<2)mi(0,0,{c,d:-1,t:CO,br:pz?[[-7,-6],[7,-6]]:[[-6,4],[6,4]]});else if(pz===3){EB(-7,-15,14,14,c);EB(-4,-10,9,8,CO);cab(-4,-13,5,{c,d:-1})}else{const f=pz===2;tl(c,3,f?4:0,f?-6:-24,f?-6:0,f?-14:-8);EB(f?-4:-4,f?-15:-17,9,10,CO);tl(c,2,f?-8:-2,f?-14:-6,f?-15:-2,f?-18:0);cab(f?-8:0,f?-16:-7,5,{c,d:-1,z:1})}}),u<0?250:250-u*26,u<0?-104:-104-22*u+118*u*u)}
if(u>.95&&u<1.6)g.drawImage(memo('spl'+(u<1.2?0:1),()=>draw(34,22,()=>{const a=u<1.2?0:4;F([[-12,8],[-7,14],[0,18],[7,13],[12,7]],([x,y])=>{EB(15+x,20-y+a,4,5,'#e8fcfc');R(16+x*.7,24-y*.6+a*.5,2,3,'#a8ece8')});R(4,20,26,2,'#e8fcfc')})),207,-22);
// flotando con un libro, y el salvavidas que cabecea
const f=rd(5*sin(t*.35)),m=fl(t*1.2)%2;pon(pose('flo'+m,44,24,()=>{const y=m;R(-18,-4+y,37,5,FU);N(5,i=>R(-14+i*8,-4+y,4,5,CR));R(-18,-4+y,37,1,'#ffd0e0');EB(-18,-7+y,8,6,CR);const c=PE[3];EB(-8,-9+y,17,7,c);L(6,-5+y,15,-6+y,c,3);cab(-12,-10+y,5,{c,gf:1});pg(CR,-5,-16+y,0,-14+y,0,-8+y,-5,-10+y);pg(LI,0,-14+y,5,-16+y,5,-10+y,0,-8+y)}),272+f,-3);
const z=fl(t*1.1)%2;pon(pose('gua'+z,26,30,()=>{ge(0,1,{s:1,k:SK[1],t:CO,b:'#c8484c',ps:1,z:1,pj:'#e05050',br:[[-3,-8],[5,-7]]});if(z)txt('Z',7,-25,CR);else txt('Z',9,-21,CR)}),37,-33)},
piezas:[{x:68,f:()=>S(56,30,()=>{ // cama elástica: rebota
F([6,46],x=>{R(x,8,4,22,'#3a4a90');R(x,8,1,22,'#8aa0e8')});R(3,27,10,3,'#3a4a90');R(43,27,10,3,'#3a4a90');L(10,14,28,26,'#5a6cc0',2);L(46,14,28,26,'#5a6cc0',2);
N(8,i=>{const x=5+i*6.2;tl('#e8ecff',1,x,6,x+2,8,x,10,x+2,12)});R(4,12,48,3,AM);R(4,14,48,1,'#d08a10');EB(0,0,9,9,'#ff4a90');EB(47,0,9,9,'#ff4a90');R(4,1,48,7,'#ff4a90');N(5,i=>R(8+i*9,1,5,7,BL));R(3,7,50,1,'#b02860');R(1,0,54,3,'#8af0f0');R(1,0,54,1,CREAM);F([19,28,37],x=>tl(BL,2,x-3,24,x,20,x+3,24))}),pl:[[2,54,28,'b']]},
{x:302,f:()=>S(52,54,()=>{ // carrito de toallas
R(2,28,48,20,'#ff9a3a');R(2,28,48,2,'#ffd08a');R(46,28,4,20,'#d06a1a');R(5,32,40,13,'#7a3a30');F([[7,'#ff5a90'],[16,'#fff4e0'],[25,'#50d0d0'],[34,'#ffe060']],([x,c])=>{EB(x,34,10,10,c);EB(x+2,36,6,6,dk(c,.2));EB(x+3,37,4,4,c)});tabla(0,26,52);F([4,38],x=>{EB(x,45,10,9,K1);EB(x+3,48,4,3,'#e8ecff')});
N(4,i=>{const c=['#50d0d0','#fff4e0','#ff5a90','#ffe060'][i];R(13,3+i*6,34,6,c);R(13,3+i*6,34,1,lt(c,.5));R(13,8+i*6,34,1,dk(c,.2));EB(43,3+i*6,6,6,c)});tabla(11,0,40)}),pl:[[0,52,28],[11,51,53]]}],
obst:[{b:'rl',n:8,v:34,x:52,f:i=>memo('dona',()=>giro(8,(u,v,r)=>r<8?null:r<14?'#d06a90':r>54?'#ffc070':(u*7+v*3+70)%6===0?[BL,'#ffe94d','#59d0ff'][(abs(u)+abs(v))%3]:u>2&&v<-1?BL:'#ff5aa8'))[i]},
{b:'st',x:176,f:()=>S(20,14,()=>{F([[4,'#ff5a7a'],[9,'#7ae05a'],[14,'#ffc83a']],([x,c])=>{R(x,-0,4,6,c);R(x,0,1,6,lt(c,.5))});R(0,5,20,9,'#2a78e0');R(0,5,20,3,BL);R(16,8,4,6,'#1a50a8');R(3,10,10,2,BL);P(2,9,'#8ac8ff')})},
{b:'fl',n:2,v:52,y:[7,9],amp:1,x:226,f:i=>memo('cotorra'+i,()=>S(22,13,()=>{const c='#4ac83a';pg('#2a8ae0',14,6,22,8,22,11,13,9);EB(3,3,14,8,c);EB(0,1,9,8,c);EB(2,5,7,5,'#d8dce8');EB(0,1,7,4,'#d8dce8');EB(-1,4,4,4,'#ffa02a');R(4,3,2,2,INK);pg(i?'#2f9a30':'#7ae85a',...(i?[7,6,14,6,18,13,11,12]:[7,6,14,6,19,-1,12,0]));R(i?12:14,i?11:0,4,2,'#2a78e0')}))}]};

/* == MURALES: Wynwood. Galpón bajo con una espátula rosada a medio pintar, rampa de carga, galpón de dientes de sierra con las alas para la foto, y un contenedor que sirve cortaditos */
const chorro=(x,y,c,n)=>{R(x,y,2,n,c);EB(x-1,y+n-2,4,4,c)};
const latita=(x,y,c)=>{R(x,y-8,8,8,'#d4d0e0');R(x+6,y-8,2,8,'#a8a4c0');R(x,y-8,8,2,c);chorro(x+2,y-7,c,3);R(x,y-1,8,1,'#a8a4c0')};
const hibisco=(x,y,r,c)=>{N(5,i=>{const a=i*PI*.4-1.57;EB(x+cos(a)*r*.6-r*.5,y+sin(a)*r*.6-r*.5,r,r,i%2?c:lt(c,.14));L(x,y,x+cos(a)*r*.8,y+sin(a)*r*.8,so(c,.25))});EB(x-r*.24,y-r*.24,r*.48,r*.48,so(c,.4));L(x,y,x+r*.6,y-r*.55,LI,2);EB(x+r*.5,y-r*.75,4,4,OR)};
const rayos=(x,y,w,h,cx,cy,n,cs)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)P(i,j,cs[fl((Math.atan2(j-cy,i-cx)+7)*n/6.283)%cs.length])}; // rayos de color recortados a la pared
const Y2=-16;
X.murales={w:400,perfil:[[162,16,30]],
fondo(w){
// callejón: alambrado, palmera y cables con luces
palma(182,-10,92,8,24);R(154,-52,50,60,'#b8a0b8');N(6,i=>N(6,j=>EB(158+i*8,-50+j*8,5,5,so(CE,.18))));R(154,-54,50,2,CR);
// galpón de la izquierda: pared pintada
{rayos(4,-98,154,98,97,-66,28,[ai('#4fa4a8'),ai('#3f8f9c')]);
EB(72,-92,52,52,ai(K3));EB(77,-87,42,42,ai('#f89878'));EB(83,-81,30,30,ai('#f07a78'));
// monsteras del zócalo
F([[8,-8,17,VO],[34,-4,15,VE],[128,-6,20,VO],[150,-10,16,VE],[60,-2,14,VO],[100,-2,15,VE]],([x,y,q,c])=>{const k=ai(c,.1);F([-1,-.55,0,.55,1],p=>{TL([[x,y],[x+p*q*.8,y-q*(1.1-abs(p)*.5)]],k,5);EB(x+p*q-5,y-q*(1.2-abs(p)*.5)-5,11,9,k);L(x,y,x+p*q,y-q*(1.2-abs(p)*.5),lt(k,.35))})});
// la espátula rosada: patas, alas de facetas, cuerpo, cuello en S y pico de cuchara
tl(ai('#d84a68'),2,92,-46,124,-36,142,-38);tl(ai('#d84a68'),2,90,-44,120,-31,138,-31);
const ala=(x0,y0,a0,k,n0,cs,q)=>F(cs,(c,i)=>{const a=a0+i*k,n=n0+9*sin(i/(cs.length-1)*3)+i*q;pg(ai(c,.08),x0,y0,x0+cos(a-.12)*n,y0+sin(a-.12)*n,x0+cos(a)*(n+5),y0+sin(a)*(n+5),x0+cos(a+.13)*n,y0+sin(a+.13)*n);L(x0+cos(a)*14,y0+sin(a)*14,x0+cos(a)*(n-3),y0+sin(a)*(n-3),ai(lt(c,.35),.1))});
ala(66,-54,-2.3,.2,26,['#c8487c','#d85c8c','#c8487c','#d85c8c'],0);ala(80,-53,-1.72,.2,38,['#fbd8dc',RO,'#f48cb0','#ec6c9c',FU,'#c83c74'],-1.5);
EB(54,-58,44,20,ai('#f49ab8',.08));EB(58,-57,30,9,ai('#fcd4dc',.05));pg(ai(FU,.08),88,-56,108,-52,104,-44,86,-42);
tl(ai('#f8c0cc',.08),6,60,-50,46,-56,44,-68,36,-74);EB(26,-82,16,13,ai('#f0e4d0',.05));P(32,-77,INK);R(31,-78,3,3,ai('#c83a50'));P(32,-77,INK);tl(ai('#8a8070'),3,28,-74,16,-62);EB(9,-65,11,10,ai('#8a8070'));EB(11,-63,5,5,ai('#c0b498'));}
// lo que falta: pared blanca con cuadrícula, boceto y números
for(let y=-98;y<0;y++){const x=106+rd(6*sin(y*.13)+4*sin(y*.31)+hs(y>>1,3)*5);R(x,y,158-x,1,'#f8ece4');R(x-1,y,2,1,ai('#f4d8d0'))}
N(3,i=>R(118+i*14,-98,1,98,'#e4ccd4'));N(6,i=>R(112,-86+i*15,46,1,'#e4ccd4'));const lz='#b890b0';tl(lz,1,112,-42,124,-36,142,-38);N(5,i=>{const a=i*PI*.4-1.57,x=132+cos(a)*7,y=-22+sin(a)*7;EB(x-5,y-5,11,11,lz);EB(x-4,y-4,9,9,'#f8ece4')});EB(127,-27,11,11,lz);EB(128,-26,9,9,'#fbe0b0');tl(lz,1,132,-10,131,-4);tl(lz,1,131,-6,138,-10,143,-7,137,-4,131,-5);
F([[122,-68,'1'],[136,-54,'2'],[122,-54,'4'],[150,-70,'2']],([x,y,n])=>txt(n,x,y,lz));F([[112,-60,FU],[116,-24,VE],[113,-80,K3]],([x,y,c],i)=>chorro(x,y,ai(c),9+i*4));
R(0,-104,160,7,CR);R(0,-98,160,1,so(CR,.3));R(56,-110,50,7,CR);R(56,-104,50,1,so(CR,.15));R(0,-98,5,98,CR);R(156,-98,4,98,so(CR,.15));R(5,-3,152,3,'#7a6a90');
// andamio
F([114,150],x=>{R(x,-78,2,78,'#8a90b8');R(x,-78,1,78,'#c8cce4')});L(116,-36,122,-43,'#a0a4c8');L(150,-36,144,-43,'#a0a4c8');R(110,-45,46,3,ML);R(110,-45,46,1,lt(ML,.45));R(114,-60,38,1,'#a0a4c8');F([[142,FU],[134,K3]],([x,c])=>{en(x-138,-45,()=>latita(138,0,c))});
siesta(30,-110+6,PE[3]);palo(84,-110);palo(98,-110,-1);
// latas al pie
F([[68,FU],[78,LI],[106,TQ]],([x,c],i)=>latita(x,0,c));
// galpón de dientes de sierra
en(0,Y2,()=>{F([204,244,284],x=>{pg(ai('#b8a0d0'),x,-96,x,-122,x+40,-96);pg('#8cc4d8',x+2,-98,x+2,-116,x+9,-111,x+9,-98);R(x+5,-114,1,18,CR);tl(CR,2,x,-122,x+40,-96);R(x,-122,2,26,CR)});
R(204,-96,120,100,ai('#5a50a0'));
// rayos de color y las alas
const cx=242,cy=-36;rayos(204,-96,120,72,cx,cy+10,44,[CO,K3,LI,ME,CE,LV,RO].map(c=>ai(c,.14)));
R(204,-26,120,26,ai('#5a50a0'));N(15,i=>EB(202+i*8.4,-30-(i%2)*3,12,11,ai('#5a50a0')));
EB(cx-37,-72,75,75,ai('#6a5cb0'));EB(cx-34,-69,69,69,ai('#4c4498'));
F([-1,1],q=>{const W=(n,l,f)=>N(n,i=>{const u=i/(n-1),x=cx+q*(4+u*18),y=-45-15*sin(u*2.2),dx=q*(.08+u*.34),k=l*(1-u*.2);pg(f(i),x-3,y,x+3,y,x+dx*k+2.5,y+k-4,x+dx*k,y+k,x+dx*k-2.5,y+k-4);L(x,y+4,x+dx*k*.8,y+k*.8,so(f(i),.14))});W(8,37,i=>i%2?K2:ai(CE,.3));W(7,23,i=>i%2?ai(RO,.2):K2);W(6,11,i=>i%2?ai(DA):ai(LI))});
hibisco(300,-66,16,ai(FU));hibisco(218,-80,11,ai(CO));hibisco(284,-86,8,ai(K3));F([[312,-46],[286,-52],[230,-68]],([x,y])=>{EB(x-6,y-3,12,7,ai(VE));L(x-5,y,x+5,y,ai(VC))});
// portón enrollable con letras
R(204,-99,122,4,CR);R(204,-95,122,1,so(CR,.4));R(202,-99,4,103,CR);R(322,-99,4,103,so(CR,.15));R(206,-3,116,3,'#7a6a90')});
// contenedor cafetería con terraza
en(0,Y2,()=>{const c='#e8885c';R(330,-38,62,38,ai(c));N(15,i=>R(332+i*4,-36,2,34,so(ai(c),.13)));R(330,-38,62,2,ai('#f8b890'));R(330,-2,62,2,so(c,.35));R(336,-31,38,17,MO);R(337,-30,36,15,'#ffd898');R(337,-21,36,1,ML);F([[340,CR],[346,CO],[352,CR]],([x,q])=>R(x,-25,4,4,q));Q(362,-24,10,9,K7);R(364,-20,6,3,MO);R(334,-14,42,3,CR);R(334,-12,42,1,so(CR,.3));
N(7,i=>{const q=i%2?CR:TQ;pg(q,337+i*5.2,-37,342.4+i*5.2,-37,342+i*6-2,-29,336+i*6-2,-29)});R(378,-30,10,26,'#4a4478');N(5,i=>R(380,-27+i*4,i%2?5:6,1,i?CR:LI));
tl(CR,1,330,-50,392,-50);F([330,350,371,391],x=>R(x,-50,1,12,CR));R(338,-66,1,28,'#d8c4d0');N(4,i=>pg(i%2?CR:FU,327+i*6,-61,333+i*6,-61,339,-70));ge(346,-38,{s:1,k:SK[3],t:CO,h:'#2a2038',b:'#6a80c0',br:[[4,-9],[7,-10]]});Q(353,-46,12,2,CR);R(358,-45,2,7,'#d8c4d0');R(355,-49,3,3,BL);ge(371,-38,{s:1,d:-1,k:SK[0],t:LI,h:'#a85a38',la:1,ri:1,br:[[-5,-9],[5,-7]]});
R(360,-68,1,30,'#8a80a8');R(384,-68,1,30,'#8a80a8');Q(351,-80,41,13,CR);R(351,-68,41,1,so(CR,.3));txt('CORTADITO',372,-76,'#c0486a',1,.5);
R(393,-92,7,92,CR);R(398,-92,2,92,so(CR,.2));N(9,i=>R(393,-88+i*10,7,5,[CO,LI,ME,LV][i%4]));R(391,-95,10,3,CR)});
velo(6,0,62,56);velo(278,Y2,48,34)},
piso(w,h){
// vereda con huellas de colores, cordón y roca caliza por la que se filtró medio siglo de pintura
R(0,0,w,h,'#c8b0a8');R(0,0,w,3,K2);R(0,3,w,15,'#e8d0cc');for(let x=0;x<w;x+=34)R(x,3,1,15,'#c8a8b4');R(0,3,w,1,'#c8a8b4');
for(let x=8,i=0;x<w-10;x+=11,i++){if(hs(i,2)<.12)continue;const c=[FU,TQ,'#e8a030','#7a58c8'][fl(i/5)%4],y=i%2?7:12;EB(x,y,5,4,c);F([[-1,-2],[1,-3],[4,-2]],([a,b])=>R(x+a,y+b+1,2,1,c))}
for(let x=0,i=0;x<w;x+=20,i++)R(x,18,20,5,i%2?'#f0c050':CR);R(0,22,w,2,so(CR,.4));
for(let x=0;x<w;x++){let y=24;F([['#8a6a80',9],['#d8bca4',22],['#c0a098',20],['#a88a94',24],['#8a7088',200]],([c,n],k)=>{const b=rd(2.5*sin(x/w*2*PI*(3+k)+k*2)+1.4*sin(x/w*2*PI*(9+k)));if(y<h)R(x,y+(k?b:0),1,n+5,c);if(k&&x%7<5)P(x,y+b,lt(c,.25));y+=n})}
N(w/7,i=>{const x=hs(i,31)*(w-10),y=36+hs(i,32)*(h-44);EB(x,y,4+hs(i,33)*7,3+hs(i,34)*3,i%3?'#9c7c8c80':'#ecd8c090')});
F([[24,FU,34],[30,'#f07aa8',22],[37,TQ,42],[66,LI,18],[73,'#e8a030',30],[128,'#7a58c8',38],[134,LV,20],[205,CO,30],[212,LI,44],[219,ME,26],[292,TQ,36],[298,CE,20],[352,FU,28],[359,OR,40]],([x,c,n])=>{const k=mix(c,'#a88898',.18);R(x-3,24,8,3,k);R(x,24,3,n,k);R(x,24,1,n,lt(k,.35));EB(x-1,22+n,5,6,k)});
// madriguera de iguana
EB(70,46,56,28,'#4a3858');EB(73,49,50,24,'#5c4668');en(98,71,()=>{EB(-16,-9,24,9,'#6aa868');tl('#6aa868',3,-14,-3,-22,-2,-20,2);EB(5,-11,12,9,'#7cbc74');R(9,-7,3,1,INK);N(6,i=>pg('#e8a050',-13+i*4,-8,-11+i*4,-12,-9+i*4,-8));txt('Z',18,-18,CR);EB(-20,-2,40,3,'#c8a058')});
},
vivo(w,t){
// muralista en el andamio: estira el rodillo
const q=[0,1,2,1][fl(t*2.4)%4];pon(pose('mur'+q,44,44,()=>{ge(0,0,{d:-1,k:SK[2],t:'#f8f0e8',b:'#5a70b0',ro:1,br:[[4,-8],[-8,-14-q*3]]});L(-7,-13-q*3,-12,-19-q*4,ML);R(-16,-22-q*4,8,4,FU);R(-16,-22-q*4,8,1,'#ffb0cc');P(1,-11,FU);P(-1,-4,LI)}),128,-45);
// perro que pisó pintura
const u=t*14%148,x=u<74?74+u:222-u,d=u<74?1:-1,k=fl(t*6)%2;pon(pose('per'+k+d,36,24,()=>{g.scale(d,1);const c='#e8c8a0',s=so(c);F([[-8,FU,k],[-4,TQ,1-k],[4,LI,k],[8,'#7a58c8',1-k]],([x,q,m])=>{R(x-1,-6,2,5-m,s);R(x-1,-2-m,3,2,q)});EB(-11,-13,22,9,c);EB(-8,-13,8,5,'#a8744c');EB(6,-19,10,9,c);EB(5,-19,4,8,'#a8744c');R(13,-15,5,3,lt(c,.4));P(17,-15,INK);P(12,-16,INK);R(5,-11,3,2,CO);tl(c,2,-10,-11,-14,-16-k)}),x,0);
// la foto de las alas
const f=t%3.4,po=fl(t*1.2)%2;pon(pose('pos'+po,34,30,()=>ge(0,0,{k:SK[1],t:LI,f:CO,la:1,ri:1,d:-1,br:po?[[-9,-17],[9,-17]]:[[-10,-12],[10,-12]]})),242,Y2);
pon(pose('fot'+(f<.18),44,32,()=>{ge(-5,0,{k:SK[3],t:TQ,b:'#5a5080',g:FU,br:[[2,-12],[4,-14]]});L(6,-10,2,0,MO);L(6,-10,10,0,MO);L(6,-10,6,0,MO);R(2,-17,8,6,K1);R(10,-16,3,4,'#7a88b8');if(f<.18){halo(13,-14,8,BL);EB(10,-17,7,7,BL)}}),214,Y2);
// barista y vapor
const b=fl(t*1.8)%2;pon(pose('bar'+b,24,24,()=>{mi(0,6,{m:1,c:PE[4],t:TQ,dl:CR,br:b?[[-6,4],[7,-1]]:[[-6,4],[6,4]]});R(-12,0,24,8,CR);R(-12,2,24,1,so(CR,.3))}),350,Y2-14);
const v=fl(t*3)%3;g.drawImage(memo('vap'+v,()=>draw(8,12,()=>{EB(2+v%2,7-v*3,4,4,'#ffffff90');EB(3-v%2,3-v,3,3,'#ffffff60')})),363,Y2-37)},
piezas:[{x:10,f:()=>S(56,52,()=>{ // cajones de aerosoles
const C=['#ff4a90','#3ac8d8',AM,'#8a5ae0','#ff8a3a','#5ad06a'],K=(x,y,w,n)=>{R(x,y,w,26,'#8a4a30');N(n,i=>{const q=x+4+i*7,c=C[(i+n)%6];R(q,y+7,6,14,c);R(q,y+7,1,14,lt(c,.6));R(q+4,y+7,2,14,dk(c,.2));R(q+1,y+5,4,2,'#e8ecff');R(q+2,y+3,2,2,c)});R(x,y+13,w,5,'#e8a860');R(x,y+13,w,1,'#ffd8a0');R(x,y+21,w,5,'#e8a860');R(x,y+21,w,1,'#ffd8a0');R(x,y,3,26,'#c88040');R(x+w-3,y,3,26,'#c88040');tabla(x,y,w)};
K(0,26,56,7);K(13,0,35,4)}),pl:[[0,56,26],[13,48,52]]},
{x:280,f:()=>S(42,28,()=>{ // carretel de cable
R(9,3,24,22,'#e85a3a');N(6,i=>{R(9,4+i*4,24,1,'#ff9a70');R(9,7+i*4,24,1,'#a83020')});R(2,24,38,4,'#e8a860');R(2,24,38,1,'#ffd8a0');R(2,27,38,1,'#a86830');tabla(0,0,42,'#f0b870');R(4,3,34,1,'#a86830');EB(17,10,8,8,AM);EB(19,12,4,4,'#7a4a20')}),pl:[[0,42,28]]}],
obst:[{b:'st',x:92,f:()=>S(16,18,()=>{tl('#ffb040',2,11,7,15,0);R(13,-1,3,4,'#3a90ff');R(0,6,14,12,'#e8ecf8');R(0,6,2,12,BL);R(11,6,3,12,'#a0a8c8');EB(0,3,14,6,'#ff2a80');EB(2,4,8,2,'#ff90c0');R(2,7,3,8,'#ff2a80');R(6,7,2,5,'#ff2a80');R(9,7,3,10,'#ff2a80');R(0,16,14,2,'#8088b0')})},
{b:'rl',n:8,v:30,x:146,f:i=>memo('rueda',()=>giro(8,(u,v,r)=>r>34?(v<-3&&u>-4?'#ff3a90':'#4a4070'):r>24?AM:r<4?'#ff8a2a':abs(u)<1||abs(v)<1?'#ffb020':'#fff4d8'))[i]},
{b:'fl',n:2,v:54,y:[7,9],amp:1,x:186,f:i=>memo('ibis'+i,()=>S(26,13,()=>{tl('#ff5a2a',2,5,5,1,7,0,11);EB(4,2,6,6,BL);R(5,4,2,2,INK);tl(BL,3,9,6,12,7);EB(9,3,12,8,BL);tl('#ff5a2a',1,19,8,25,9);pg('#dfe6ff',...(i?[11,6,18,6,21,13,14,12]:[11,6,18,6,22,-1,14,0]));pg('#ff3a90',...(i?[16,11,21,11,21,14,16,13]:[17,-1,22,-1,21,3,17,3]))}))}]};
const palo=(x,y,d=1)=>{EB(x-4,y-6,9,5,'#9a98b8');EB(x+(d>0?2:-5),y-9,4,5,'#7a789c');R(d>0?x-7:x+4,y-5,4,2,'#7a789c');P(x+d*4,y-8,INK);P(x+d*6,y-7,OR)};

/* == LA NOCHE: el decorado se va al índigo (no las piezas) y se encienden neones, farolitos y reflectores. Dos lienzos por escena, horneados una vez */
const guir=(x0,y0,x1,y1,s)=>{for(let x=x0;x<=x1;x++){const u=(x-x0)/(x1-x0),y=rd(y0+(y1-y0)*u+4*s*u*(1-u));P(x,y,'#8a70a8');if((x-x0)%9===4){halo(x+1,y+2,6,DA);R(x,y+1,2,3,LZ)}}};
const tapa=e=>F(e.piezas,p=>{const z=p.f();g.drawImage(z,p.x,1-z.height-rd(perfilE(e,p.x+z.width/2)))}); // las piezas no se oscurecen
const LUC={
hotel(w){halo(100,-133,62,NE);[...'SOLANA'].forEach((l,i)=>{const x=50+i*17;R(x-1,-141,13,15,'#7a2068');txt(l,x+3,-138,'#ffd0e8',2);tubo(NE,x-1,-141,x+11,-141,x+11,-127,x-1,-127,x-1,-141)});tubo(CY,-1,-115,w,-115);tubo(NE,-1,-108,w,-108);halo(59,-52,46,DA);halo(318,-50,60,RO)},
pileta(w){halo(180,-4,110,CY);F([127,165,203],x=>{halo(x,-34,20,DA);EB(x-1,-36,3,4,LZ)});tubo(CY,346,-93,420,-93);tubo(NE,346,-57,420,-57);tubo(CY,346,-131,420,-131);halo(384,-90,40,NE);R(378,-125,13,49,'#5a1c60');[...'BAHÍA'].forEach((l,i)=>txt(l,382,-122+i*9,'#ffd8ea'));tubo(NE,378,-125,391,-125,391,-76,378,-76,378,-125);R(354,-113,18,18,K8);R(398,-77,16,18,K8);F([[362,-113],[406,-77]],([x,y])=>{R(x,y,1,18,CR);R(x-8,y+9,17,1,CR)});R(354,-33,18,33,K8);R(362,-33,2,33,CR);
tubo(CY,276,-98,276,-24);tubo(NE,234,-100,262,-100);tubo(NE,240,-58,262,-58);guir(0,-68,112,-56,8);guir(218,-56,346,-70,10)},
murales(w){F([24,56,88],x=>{R(x,-106,1,5,MO);R(x-2,-102,5,2,LZ);pg('#ffe8a820',x,-101,x-22,-20,x+22,-20)});guir(158,-92,206,-108,9);guir(326,Y2-94,394,Y2-90,7);halo(355,Y2-22,26,DA);R(337,Y2-30,36,3,'#fff0c0');tubo(NE,350,Y2-81,392,Y2-81,392,Y2-67,350,Y2-67,350,Y2-81);R(351,Y2-80,41,13,'#fff0d8');txt('CORTADITO',372,Y2-76,'#c02868',1,.5);tubo(CY,204,Y2-98,326,Y2-98)}};
// lo que de noche queda prendido: x, y, ancho, alto, cuánto
const PREN={hotel:[[0,-104,400,300,'d8']],pileta:[[58,-15,242,15,'b0'],[58,5,242,52,'b8'],[0,61,420,140,'90'],[112,-44,108,26,'70'],[34,-52,14,30,'60']],murales:[[5,-97,151,94,'a8'],[206,-112,116,93,'a8'],[330,-54,62,38,'b0'],[336,-80,56,26,'60']]};
F(['hotel','pileta','murales'],id=>{const e=X[id],v0=e.vivo,up=170,al=up+200,D=(k,f)=>memo(k+id,()=>draw(e.w+48,al,()=>{g.translate(24,up);f()}));
e.vivo=(w,t)=>{const n=clamp(((MIA.va||0)-.4)/.42,0,1),
y=x=>-rd(perfilE(e,x+.5)),
// la escena entera, como de día, y después teñida igual que las de b.js
dia=()=>draw(w+48,al,()=>{g.translate(24,up);e.fondo(w);const p=draw(w,200,()=>e.piso(w,200));for(let x=0;x<w;x++){g.clearRect(x,y(x),1,3);g.drawImage(p,x,3,1,197,x,y(x)+3,1,197)}}),
tin=(k,a,b,c)=>D(k,()=>{g.drawImage(MIA.luzde(dia(),a,b,c),-24,-up);op('destination-out',()=>{tapa(e);F(PREN[id],([x,y,a,b,k])=>R(x,y,a,b,'#000000'+k))})}),
r=tin('tar',1,.76,.84),c=tin('som',.52,.43,.78),
l=D('luz',()=>{LUC[id](w);op('destination-out',()=>tapa(e))});
const m=(MIA.tarde||0)*.6;if(m>.02){const o=g.globalAlpha;g.globalAlpha=o*m;g.drawImage(r,-24,-up);g.globalAlpha=o}
if(n>.02){const o=g.globalAlpha;g.globalAlpha=o*n*.94;g.drawImage(c,-24,-up);g.globalAlpha=o*n;g.drawImage(l,-24,-up);g.globalAlpha=o}v0(w,t)}});
}
camino(15, { st: 'oceanDrive', say: ['OCEAN DRIVE', 'OCEAN DRIVE', 'OCEAN DRIVE'], cartel: ['OCEAN', '#8ae8d0', '#fff0a0', '#ff6a9a'], base: '#ffb8a8', bajo: '#3a2c50',
  salida: () => RK.salida({ wall: '#a0e0c8', line: '#78b8a8', cap: '#f8b0c0', capS: '#c880a0', frame: '#fff4e0', door: '#ff5a9a', plain: 1 }),
  inicio: 'playa', final: 'neon', mazo: ['patines', 'hotel', 'pileta', 'calleocho', 'murales', 'marina'], foto: ['hotel', 20], ...MIA });
}
