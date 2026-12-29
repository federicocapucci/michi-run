'use strict';
/* ============ Sidney:de_Bondi_a_la_Opera ============ */
{
const SYD = { esc: {} };
/* Sídney, parte A: la luz y el mar (lejos), la playa de Bondi (inicio), la Ópera pintada de luces (final) y el paseo del puerto (cola) */
{const E=EB,M={},memo=(k,f)=>M[k]||(M[k]=f()),N=(n,f)=>{for(let i=0;i<n;i++)f(i)},N2=f=>[f(0),f(1)];
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k);
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),md=(a,b)=>((a%b)+b)%b;
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)};
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q}; // tiñe solo lo ya pintado
const Z='#fffdf4',CR='#fff4dc',CB='#2a78c0',TQ='#4ac0c8',AO='#b8804c',RJ='#e04a40',AM='#ffcc40',CO='#f08068',VF='#3a7a58',VH='#6aa878',NO='#1a2050',MO='#5a4a78',LU='#ffe0a0',JA='#a080d8',GN='#c89a94',TE='#cc8060',VI='#2f7a58';
const SK=SKINS,G0='#e8954a',G1='#6a6478',G2='#f4e6d0',G3='#a89cac',G4='#c88a58';
const c0='#ffe8b0',c3='#ffd890',c4='#ff90c0',c5='#58b868',c6='#e8dcd0',c7='#8a86a8',c8='#d4bcb4',c9='#7c7090',cb='#d8a050',cc='#c8884c',cd='#ffffff',cf='#e83828';
const sh=(c,k=.24)=>mix(c,'#5a4a88',k);
/* lejos: mañana cobalto, ocaso coral y noche azul. El panorama corre con av: mar abierto, los acantilados y el faro, la Ópera chica, la ciudad y el puente */
const LZ=[
{ci:['#3a90d8','#62b0e8','#92cef0','#c4e6f2','#f0f4e4'],n:[Z,'#e4f0f8','#b4d4ec'],ag:['#7cd4dc','#3a94cc','#2468ac'],br:'#e4faf8',ce:'#1c5490',ve:'#b4dcec',k:.26,to:['#dce8ec','#a8c0d4','#6a90b4'],ro:['#f0cc94','#e0b070',AO],ve2:['#7aa87c','#4a8464'],pu:'#5a7088'},
{ci:['#46489a','#8058a8','#d46c98','#fc9078','#ffcc88'],n:['#ffd4a8','#f89490','#a860a0'],ag:['#ffb88c','#b86c94','#5a4c94'],br:'#fff0b8',ce:'#443a80',ve:'#f09c90',k:.3,to:['#e8a89c','#a87498','#ffe8a0'],ro:['#f8b888','#d88c70','#9c5c6c'],ve2:['#8a7c74','#5c5c6c'],pu:'#5c4474'},
{ci:['#0a1034','#121a48','#1c2860','#2c3a7c','#4c4c90'],n:['#3c4a88','#28346c','#1a2454'],ag:['#3c4c8c','#1c2a60','#101840'],br:'#a8c0f0',ce:'#0c1234',ve:'#28346c',k:.34,to:['#30407c','#202c60','#ffdc90'],ro:['#5c5484','#443e70','#2c2a58'],ve2:['#2c4870','#1c3058'],pu:'#8494c8'}];
const UP=96,VJ=575; // lo que corre el panorama de punta a punta
// vela de la Ópera, de costado: pie (p), cola de la cumbrera (q), punta (t). Devuelve el contorno y las costillas en abanico
const qb=(a,c,b,u)=>[a[0]*(1-u)*(1-u)+2*c[0]*u*(1-u)+b[0]*u*u,a[1]*(1-u)*(1-u)+2*c[1]*u*(1-u)+b[1]*u*u];
const vela=(p,q,t,o)=>{const s=t[0]>q[0]?1:-1,dx=t[0]-q[0],dy=t[1]-q[1],l=Math.hypot(dx,dy),c1=[(q[0]+t[0])/2+dy/l*l*.2*s,(q[1]+t[1])/2-dx/l*l*.2*s],ex=t[0]-p[0],ey=t[1]-p[1],c2=[(p[0]+t[0])/2+s*abs(ey)*.13,(p[1]+t[1])/2+abs(ex)*.13],cu=u=>qb(q,c1,t,u),bo=u=>qb(p,c2,t,u),n=14,ps=[p];
for(let i=0;i<=n;i++)ps.push(cu(i/n));for(let i=n-1;i>0;i--)ps.push(bo(i/n));PG(ps,o.c);
if(o.s){PG([p,...[0,1,2,3,4,5].map(i=>cu(i/16))],o.s);
for(let i=1;i<9;i++)L(...p,...cu(i/9),o.r);for(const k of [.34,.52,.68,.83])for(let i=0;i<18;i++){const a=cu(i/18),b=cu((i+.5)/18),d=cu((i+1)/18),f=(v,m)=>[p[0]+(v[0]-p[0])*m,p[1]+(v[1]-p[1])*m];L(...f(a,k),...f(b,k+.022),o.r);L(...f(b,k+.022),...f(d,k),o.r)}
for(let i=0;i<n;i++){L(...cu(i/n),...cu((i+1)/n),o.l);L(...bo(i/n),...bo((i+1)/n),o.l,i<8?2:1)}}
else for(let i=0;i<n;i++)L(...bo(i/n),...bo((i+1)/n),o.l)};
const torre=(x,w,h,q,i,nc)=>{const f=c=>mix(c,q.ve,q.k),c=f(i%3?q.to[0]:mix(q.to[0],q.to[1],.4)),b=f(q.to[1]);R(x,-h,w,h+2,c);R(x+w-max(2,rd(w*.3)),-h,max(2,rd(w*.3)),h+2,b);if(i%4===0){R(x+2,-h-3,w-4,3,c);R(x+w/2,-h-8,1,5,b)}else if(i%4===2)pg(c,x,-h,x+w,-h-5,x+w,-h);
for(let y=-h+3;y<-2;y+=3)for(let k=1;k<w-1;k+=2)if(hs(x+k,y)>(nc?.4:.34))P(x+k,y,nc?(hs(k,y)>.85?'#9ce8ff':q.to[2]):mix(c,q.to[2],.5))};
const puente=(x,q,nc)=>{const c=mix(q.pu,q.ve,nc?.12:.2),o=mix(c,q.ce,.35),X=u=>x+24+156*u,ab=u=>-5-50*4*u*(1-u)*(.86+.14*4*u*(1-u)),ar=u=>-25-42*(4*u*(1-u))**.8,n=26,pie=nc?'#e8d0a0':mix('#f0dcc0',q.ve,.24),ps=nc?'#a88c84':mix('#c8a898',q.ve,.24);
R(x-70,-21,350,3,c);R(x-70,-21,350,1,nc?c0:lt(c,.3));for(const a of [-62,-42,-22,218,238,258])R(x+a,-18,3,20,ps);
let a=null;for(let i=0;i<=n;i++){const u=i/n,b=[X(u),ab(u),ar(u)];if(a){L(a[0],a[1],b[0],b[1],c,2);L(a[0],a[2],b[0],b[2],c,2);L(a[0],i%2?a[1]:a[2],b[0],i%2?b[2]:b[1],o)}L(b[0],b[1],b[0],b[2],o);if(b[1]<-21)L(b[0],b[1],b[0],-20,mix(c,q.ve,.35));if(nc){P(b[0],b[2]-1,'#fff4d0');if(i%2)P(b[0],b[1],c3)}a=b}
for(const d of [0,14,180,194]){const v=d%180?1:0;R(x+d,-42,10,44,v?ps:pie);R(x+d,-42,3,44,v?pie:lt(pie,.25));R(x+d-1,-44,12,3,pie);R(x+d+2,-47,6,3,ps);R(x+d+4,-36,2,8,ps);R(x+d-1,-23,12,2,ps)}
L(x+102,-67,x+102,-76,o);R(x+103,-76,5,3,mix(CB,q.ve,.2))};
const panorama=(q,n)=>draw(VJ+W+20,UP+max(150,H*.6),()=>{g.translate(0,UP);const PW=VJ+W+20,nc=n>1,vc=(c,k=q.k)=>mix(c,q.ve,k),HH=max(150,H*.6);
GRAD(0,0,PW,70,q.ag,12);for(let y=70;y<HH;y++)R(0,y,PW,1,mix(q.ag[2],q.ce,clamp((y-70)/100,0,.7)));
// costa norte, bajita, con casas; detrás de todo
for(let x=286;x<PW;x++){const h=6+3*sin(x*.05)+2*sin(x*.17+1)+(x>800?5*sin((x-800)*.02)**2:0);R(x,-h,1,h+1,vc(q.ve2[1],q.k+.16));if(x%3)P(x,-h,vc(q.ve2[0],q.k+.1));if(hs(x,3)>.72)R(x,-h+3+hs(x,4)*2,2,2,nc?q.to[2]:vc(CR,.2))}
// la ciudad, con la torre dorada
N(17,i=>torre(rd(486+i*6.6+hs(i,2)*3),rd(8+hs(i,4)*5),rd(16+30*sin(PI*(i+1)/18)*(.45+hs(i,3)*.75)),q,i,nc));
{const c=vc('#d8b868',nc?.2:q.k);R(533,-66,2,68,vc(q.to[1]));R(528,-74,12,3,c);R(527,-71,14,4,sh(c,.2));R(529,-67,10,2,c);R(533,-86,1,12,vc(q.to[1]));if(nc){N(6,i=>P(528+i*2,-70,LU));P(533,-87,'#ff7a6a')}}
// la Ópera chica en su punta
g.save();g.translate(104,0);{const c=nc?'#f0e4ff':vc(Z,.1),l=nc?'#b8a0e0':vc('#c8d0dc',.1),o=nc?[c4,'#ffd070','#70e0e0','#b090ff']:[c,c,c,c];R(292,-5,70,7,vc(GN,.2));R(292,-5,70,1,vc('#f0c8b8',.2));
vela([340,-5],[334,-14],[356,-25],{c:vc(c,.25),l});vela([333,-5],[324,-17],[346,-31],{c:o[0],l});vela([318,-5],[310,-15],[330,-25],{c:o[1],l});vela([305,-5],[300,-11],[315,-18],{c:o[2],l});vela([302,-5],[305,-11],[293,-15],{c:o[3],l});if(nc)N(12,i=>P(294+i*6,-3,LU))}g.restore();
puente(588,q,nc);
// acantilado de arenisca con el faro blanco: la puerta de la bahía
for(let x=150;x<300;x++){const e=min(1,(x-150)/12)*min(1,(300-x)/46),h=rd((24+4*sin(x*.06)+2*sin(x*.21)-(x%23<3?2:0))*e);
for(let y=-h;y<2;y++){const b=fl((y+1.6*sin(x*.09)+60)/3.4)%4,gr=hs(fl((x+y*.8)/5+(b%2)*.5),fl((y+60)/3.4));let c=[q.ro[0],q.ro[1],q.ro[0],q.ro[2]][b];if(gr>.7)c=mix(c,q.ro[2],.4);if(gr<.2)c=mix(c,Z,nc?.05:.2);P(x,y,vc(c,q.k*.6))}
if(h>4){R(x,-h-2,1,4,vc(q.ve2[1],.14));if(x%3)P(x,-h-2-(x>>2)%2,vc(q.ve2[0],.14))}P(x,2,q.br);if(x%4<3)P(x,3,mix(q.br,q.ag[1],.4))}
{const x=212,y=-27;R(x-9,y-6,22,8,vc(CR,.15));R(x-10,y-8,24,2,vc(TE,.2));R(x-2,y-22,7,22,vc(Z,.08));R(x+3,y-22,2,22,vc('#b8b8d0',.1));R(x-3,y-23,9,2,vc(CB,.2));R(x-1,y-27,5,4,nc?'#fff4b0':vc(LU,.1));R(x-2,y-29,7,2,vc(CB,.2));P(x+1,y-31,vc(CB,.2));for(const a of [-7,8])R(x+a,y-4,2,3,nc?LU:vc(CB,.3))
if(nc)for(const s of [-1,1])pg('#fff4b01c',x+1,y-25,x+s*70,y-34,x+s*70,y-20)}
R(0,0,PW,1,q.br);
N(rd(PW*.7),i=>{const y=fl(hs(i,1)**1.5*90)+3,x=hs(i,2)*PW;R(x,y,3+y/7,1,mix(q.ag[1],i%3?q.br:q.ce,.16+hs(i,3)*.3))});
if(nc)N(120,i=>{const x=i<14?398+hs(i,31)*64:i<44?486+hs(i,31)*106:i<95?588+hs(i,31)*204:800+hs(i,31)*(PW-800),y=3+hs(i,32)**1.4*(i<14?16:28);R(x,y,2+hs(i,33)*5,1,(i<14?[c4,'#ffd070','#70e0e0'][i%3]:i>94?['#ff9a70',AM,'#ff80b0'][i%3]:i%4?c3:'#fff4d0')+'90')});
if(nc)N(26,i=>{const x=822+i%13*5;P(x,-9-(i>12?5*sin((i-13)/12*PI):0),[AM,'#ff80a0','#80e8ff'][i%3])}); // feria lejos
});
const nube=(x,y,w,q,n)=>{N(n,j=>{const u=j/(n-1),a=rd(w*.36*(1-u)**1.6+(j%2)*3),b=rd(w*.3*(1-u)+(j%3)*2);R(x+a,y+j*3,w-a-b,3,q.n[u<.55?0:1]);R(x+a+3,y+j*3-1,(w-a-b)*.45,1,q.n[0])});R(x+w*.1,y+n*3,w*.7,1,q.n[2]);R(x+w*.24,y+n*3+2,w*.34,1,q.n[2])};
const NB=560,nubes=(q,h)=>draw(NB,h,()=>{const n=h>170?12:6;N(n,i=>{const x=rd((i*211+hs(i,2)*50)%NB),y=rd(6+(i+.4)/n*(h-34)),w=rd(30+hs(i,3)*46);for(const d of [-NB,0,NB])nube(x+d,y,w,q,2+i%3)})});
// puntas de arenisca con eucaliptos, más cerca; y las olas largas de adelante
const PT=620,puntas=(q,nc)=>draw(PT,70,()=>{g.translate(0,56);const v=(c,k=q.k*.45)=>mix(c,q.ve,k);for(const [x0,w,h] of [[40,120,13],[330,84,9],[470,60,7]]){N(w,i=>{const e=min(1,i/9,(w-i)/16),x=x0+i,t=rd(h*e*(.8+.2*sin(i*.2)));for(let y=-t;y<3;y++){const b=fl((y+1.3*sin(x*.13)+40)/2.6)%3;P(x,y,v(mix(q.ro[b],q.ro[2],hs(fl((x+y)/4),b)>.72?.45:0)))}R(x,3,1,1,q.br);if(i%4<3)P(x,4,mix(q.br,q.ag[1],.5))});
N(w/9-1,i=>{const x=x0+8+i*9+hs(i,x0)*4,y=-h*.8,a=7+hs(i,x0+1)*11;L(x,y,x+(i%3-1)*2,y-a,v(nc?'#6a6898':'#d8c4b0'));for(let j=0;j<5;j++)E(x-6+hs(i,j+3)*8,y-a-4+hs(i,j+9)*5,7,4,v(q.ve2[j%2]))})}});
const olas=q=>draw(320,max(150,H),()=>{const c=[mix(q.ag[1],q.ag[2],.4),q.ag[2],mix(q.ag[2],q.ce,.6)];N(max(150,H),y=>N(320,x=>{const v=y+3*sin(x*PI/40)+2*sin(x*PI/16+y*.2);if(y<9&&hs(x,y)*9>y)return;P(x,y,c[v<26?0:v<64?1:2])}));
N(200,i=>{const y=4+hs(i,41)*(max(150,H)-10),w=5+min(y,90)*.13+hs(i,42)*8,x=fl(hs(i,43)*320),k=i%4;for(const d of [-320,0]){R(x+d,y,w,1,k?mix(c[1],q.br,k===1?.5:.2):q.ce);if(k===1)R(x+d+w*.3,y+1,w*.4,1,mix(c[1],q.ce,.5))}})});
const velero=(q,c)=>draw(15,21,()=>{const v=k=>mix(k,q.ve,.14);pg(v(c),7,0,14,14,7,14);pg(v(sh(Z,.2)),6,3,6,14,0,14);R(1,15,13,2,v(CB));R(3,17,9,1,q.ce)});
const ferri=(q,nc)=>draw(46,18,()=>{const v=k=>mix(k,q.ve,nc?.3:.12),l=nc?LU:v('#4a6a80');pg(v(VI),0,10,45,10,41,16,4,16);R(2,10,42,1,v('#f4d880'));R(4,5,37,5,v('#f8ecc0'));R(9,1,27,4,v('#f8ecc0'));R(8,0,29,1,v(VI));N(11,i=>{P(6+i*3,7,l);if(i<8)P(11+i*3,3,l)});R(21,-3,4,3,v(VI));R(2,16,40,1,q.br)});
// ballena jorobada: soplo, salto, caída y salpicón
const balle=(q,k)=>draw(34,30,()=>{const c=mix('#3a4a70',q.ve,.22),b=mix('#e8eef4',q.ve,.2),e=q.br;if(k===0){E(8,24,18,7,c);R(0,27,34,3,q.ag[1]);R(16,14,1,9,e);R(13,13,2,3,e);R(18,12,3,3,e);R(15,11,3,2,e)}
if(k===1){pg(c,12,28,13,12,18,3,24,2,26,8,24,28);pg(b,20,28,22,12,25,5,26,9,24,28);tl(c,2,14,16,7,11,5,6);P(22,6,INK);R(6,26,24,2,e);R(9,24,4,2,e);R(25,23,5,3,e)}
if(k===2){pg(c,8,28,6,18,12,10,24,8,30,14,24,20,20,28);pg(b,16,26,18,17,30,14,24,20,20,28);tl(c,2,14,13,13,5,9,1);P(26,13,INK);R(3,26,26,2,e);R(4,23,4,3,e)}
if(k===3){R(2,26,31,2,e);for(const [x,h] of [[5,8],[10,15],[16,11],[22,17],[27,9]]){R(x,26-h,2,h,e);P(x+3,24-h,e)}}});
const gavi=f=>memo('gv'+f,()=>draw(9,5,()=>['#.......#|.##...##.|..##.##..|...###...|....#....','.........|...###...|.#######.|##..#..##|.........'][f].split('|').forEach((l,y)=>[...l].forEach((q,x)=>{if(q==='#')P(x,y,'#5a5c8c')}))));
let va=0,uu=-1e9,tt=0,AV=0;
/* la luz de todas las escenas: coral en el ocaso, azul de noche (siluetas horneadas, sin las piezas) y lamparitas.
SYD.luz(id, escena, t, LB) va primera en vivo. e.lu: [x,y,w,h,redondo] lo que sigue encendido; e.halo: [x,y,radio,color]; e.pr: [x,y,w,h,color] ventanas que se prenden; e.osc: cuánto oscurece; LB: focos [x,y,color] que titilan. Devuelve cuánta noche hay (0 a 1). */
const sua=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
const quita=e=>{g.globalCompositeOperation='destination-out';for(const p of e.piezas||[]){const q=p.f();D(q,p.x,1-q.height-rd(perfilE(e,p.x+q.width/2)))}g.globalCompositeOperation='source-over'}; // las piezas quedan fuera del tinte
SYD.luz=(id,e,t,LB=[])=>{const K='camT'+z+'syd_'+id,n=sua((AV-.38)/.34),ro=sua((AV-.12)/.24)*(1-n)*.17,cu=(q,f)=>{if(q>.01){g.globalAlpha=q;f();g.globalAlpha=1}};
const sil=(k,c)=>cache(K+k,()=>{const T=SC.get('camT'+z+id),up=T?T.up:176,cv=draw(e.w+48,up+190,()=>{if(T)D(T,0,0);g.translate(24,up);if(!T)e.fondo(e.w);N(e.w,x=>{const y=-rd(perfilE(e,x+.5));e.soloDeco?g.clearRect(x,y,1,190):R(x,y,1,190,'#000000')});
g.globalCompositeOperation='source-atop';R(-24,-up,e.w+48,up+190,c);quita(e);g.globalCompositeOperation='destination-out';if(k)for(const [a,b,w,h,o] of e.lu||[])(o?E:R)(a,b,w,h,'#000000c0');g.globalCompositeOperation='source-over';g.clearRect(-24,-up,24,up+190);g.clearRect(e.w,-up,24,up+190)});cv.up=up;return cv});
const a=sil('','#ff7468'),b=sil('n','#10144e');cu(ro,()=>D(a,-24,-a.up));cu(n*(e.osc||.58),()=>D(b,-24,-b.up));
const ha=cache(K+'h',()=>draw(e.w+20,190,()=>{g.translate(10,180);for(const [x,y,c] of LB){E(x-5,y-5,12,12,c+'18');E(x-2,y-2,6,6,c+'40')}for(const [x,y,r,c] of e.halo||[])for(const m of [1,.8,.62,.44,.28])E(x-r*m,y-r*m,r*m*2,r*m*2,(c||LU)+'0c');for(const [x,y,w,h,c] of e.pr||[]){R(x,y,w,h,c||'#ffd48cc0');R(x,y,w,1,'#c88a68')}quita(e)}));cu(n,()=>D(ha,-10,-180));
if(LB.length)for(const q of [0,1]){const c=cache(K+'b'+q,()=>draw(e.w,180,()=>{g.translate(0,180);LB.forEach(([x,y,c],i)=>{if(i%2===q){R(x-1,y,4,2,c);R(x,y-1,2,4,c);R(x,y,2,2,Z)}})}));if(q===fl(t*2.2)%2)D(c,0,-180)}return n};
SYD.lejos=(F,u,av)=>{AV=av;
const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t; // que la luz no salte
const alto=H>W,id=W+'x'+H,k=clamp((va-.1)/.7,0,1)*2,a=min(1,fl(k)),e=k-a,hz=rd(F-(alto?84:66)),hc=GY-(alto?84:66),q=LZ[rd(k)],px=rd(va*VJ);
const capa=(n,f)=>LZ.map((q,i)=>memo('l'+n+i+id,()=>f(q,i)));
const pone=(c,Q,off,y,z)=>{const x0=-md(rd(off),Q);for(const [cv,al] of [[c[a],z?1-e:1],[c[a+1],e]]){if(al<=0||(cv===c[a]&&e===1))continue;g.globalAlpha=al;for(let x=x0;x<W;x+=Q)D(cv,x,y)}g.globalAlpha=1};
pone(capa('ci',(q,n)=>draw(W,H,()=>{GRAD(0,0,W,hc+4,q.ci,q.ci.length*(alto?6:4));R(0,hc+4,W,H,q.ci[4]);
if(n>1){N(alto?130:70,i=>{const x=hs(i,21)*W,y=hs(i,22)**1.2*hc*.85;P(x,y,i%3?'#8c9cd8':'#fff4e0')});
const X=rd(W*(alto?.26:.14)),Y=alto?rd(hc*.42):52,es=(x,y,r)=>{R(X+x-r,Y+y,r*2+1,1,'#e8f0ff');R(X+x,Y+y-r,1,r*2+1,'#e8f0ff');P(X+x,Y+y,Z)};es(0,-15,2);es(1,14,2);es(-13,1,2);es(11,-4,1);P(X+6,Y+5,'#d0dcff');es(-27,6,2);es(-36,9,1)} // la Cruz del Sur y sus dos punteros
})),W,0,0);
{const s=memo('sol',()=>draw(88,88,()=>{for(const [m,c] of [[44,'20'],[30,'30'],[20,'58']])E(44-m,44-m,m*2,m*2,'#fff4c0'+c);E(31,31,26,26,'#fffbe8')})),sx=W*(alto?.66:.6);if(va<.6){D(s,sx-44,hz-(alto?170:78)+va/.55*(alto?180:88)-44)}
pone(capa('nu',(q,i)=>nubes(q,rd(hc-(alto?30:18)),i)),NB,u*.02+t*1.4,0,1);
const p=capa('pa',panorama);D(p[a],-px,hz-UP);if(e){g.globalAlpha=e;D(p[a+1],-px,hz-UP);g.globalAlpha=1}
if(va<.56)for(let y=2;y<F-hz;y+=2){const n=(3+y*.16+3*sin(y*2.1+t*1.3))*(.5+k*.5);R(sx-n+2*sin(y*1.3+t),hz+y,n*2,1,y%3?q.br:'#fffbe0')}}
{const b=[0,1,2,3].map(k=>capa('ba'+k,q=>balle(q,k))[rd(e+a)]),m=md(t+4.4,7.5),X=104-px;if(X>-34&&X<W&&m<2.7)D(b[m<1.1?0:m<1.55?1:m<1.95?2:3],X+(m>1.55?4:0),hz-17)} // la ballena, lejos
pone(capa('pt',(q,n)=>puntas(q,n>1)),PT,u*.1+230,hz-44);
{const f=capa('fe',(q,n)=>ferri(q,n>1))[rd(k)],m=md(t*6-u*.06+W*.8,W+120)-60;D(f,m,hz+4)}
for(const [i,v,o,y] of [[0,3,.12,11],[1,-4,.7,22],[2,2.4,.5,30]]){const s=capa('ve'+i,q=>velero(q,[Z,CO,Z][i]))[rd(k)],m=md(t*v+W*o-u*.12,W+60)-30;D(s,m,hz+y-10+sin(t*1.3+o*9)*.8)}
pone(capa('ol',olas),320,u*.2+sin(t*.6)*3,F-32,1);
gavi(0);gavi(1);if(va<.8)N(alto?8:4,i=>{const m=md(t*(13+i*3)+i*i*37+i*61,W+60)-30,y=(alto?hc*(.2+.6*hs(i,8)):22+i*9)+sin(t*1.1+i*2)*6;D(gavi(sin(t*6+i*2)>0?1:0),m,y)})
};
/* gente y vecinos */
// persona sin contorno: x centro, y pies. br = manos; sit sentada; ch chica
const gen=(x,y,o={})=>{const d=o.d||1,n=o.ch?1:0,al=n?15:21,s=o.sk||SK[1],T=y-al,top=o.top||TQ,bot=o.bot||MO,pe=o.pe||'#4a3438',F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,T+b,w,h,c),py=al-(n?5:7);
if(o.sit){F(-2,py-1,8,3,bot);F(4,py+1,2,al-py-1,bot)}else if(!o.busto){F(-2,py,2,al-py,o.pi||s);F(1,py,2,al-py,o.pi||s);F(-2,al-1,3,1,sh(s,.3));F(1,al-1,3,1,sh(s,.3));F(-3,py-2,7,4,bot)}
if(o.fa)pg(o.fa,x-3,T+py-3,x+4,T+py-3,x+6,T+py+4,x-5,T+py+4);F(-3,7,7,py-8,o.nu?s:top);F(-3,7,1,py-8,sh(o.nu?s:top,.3));
E(x-4,T,9,8,s);F(-3,0,7,2,pe);F(-4,1,3,o.la?9:4,pe);if(o.gaf)F(0,3,5,2,INK);else{P(x+d,T+4,INK);P(x+d*3,T+4,INK)}F(1,6,2,1,'#b8604c');
if(o.pa){R(x-7,T+1,15,1,'#e0b868');E(x-4,T-3,9,5,'#f0d088');R(x-4,T,9,1,o.pa)}if(o.go){F(-4,-1,8,3,o.go);F(3,1,4,1,sh(o.go,.3))}
(o.br||[[-4,13],[4,13]]).forEach((m,i)=>{L(x+(i?3:-3),T+8,x+m[0],T+m[1],o.nu?sh(s,i?.02:.2):sh(top,i?.05:.25),2);R(x+m[0],T+m[1],2,2,s)})};
const mi=(x,y,o={})=>{const d=o.d||1,c=o.c||G0,cl=lt(c,.45),co=sh(c,.35),h=o.sit?16:20,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
if(o.sit){E(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,o.ra||lt(top,.4));else E(x-1,T+10,5,6,cl);
pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');E(x-7,T,15,11,c);
const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);E(e-3,T+6,7,4,cl);R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK);if(o.gaf){R(e-5,T+3,4,3,INK);R(e+2,T+3,4,3,INK);R(e-1,T+4,3,1,INK);P(e-4,T+4,TQ);P(e+3,T+4,TQ)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co);if(o.mo){R(x-3,T+10,3,2,o.mo);R(x+1,T+10,3,2,o.mo);P(x,T+10,INK)}
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,c)=>{const s=sh(c,.3);E(x-8,y-7,16,8,c);E(x-2,y-6,9,6,lt(c,.12));R(x-1,y-7,1,3,s);R(x+2,y-7,1,3,s);tl(s,2,x+7,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);E(x-11,y-8,11,8,c);P(x-9,y-4,INK);P(x-8,y-3,INK);P(x-7,y-4,INK);P(x-4,y-4,INK);P(x-3,y-3,INK);P(x-2,y-4,INK);P(x-6,y-2,'#d06a6a')};
// cacatúa blanca de cresta amarilla (11 px)
const cang=(x,y,k,c='#e06850')=>{E(x-5,y-7,11,6,c);R(x-3,y-6,5,1,lt(c,.4));for(const a of [-1,1]){N(3,i=>L(x+a*(3+i),y-3,x+a*(5+i*2),y-(i===k?1:0),sh(c,.3)));L(x+a*5,y-5,x+a*8,y-9-k,c);E(x+a*8-2,y-12-k,4,4,c);R(x+a*2,y-10,1,3,c);R(x+a*2-(a<0?1:0),y-11,2,2,Z);P(x+a*2,y-10,INK)}};
const rato=(x,y,c='#8a8098')=>{tl('#c898a0',1,x-4,y-1,x-7,y-2,x-9,y-1);E(x-4,y-5,8,5,c);E(x+1,y-7,5,5,c);E(x,y-9,4,4,'#c898a0');P(x+4,y-5,INK);P(x+6,y-4,'#e88890')};
const caca=(x,y,d=1)=>{pg(Z,x-d*2,y-8,x+d*2,y-8,x+d*3,y-2,x-d*5,y);R(x-d*3-(d<0?0:1),y-5,2,4,'#c8cce0');E(x-2,y-11,6,5,Z);tl(AM,1,x,y-11,x-d*2,y-14,x-d*4,y-14);tl(AM,1,x,y-10,x-d*3,y-12);P(x+d*2,y-9,INK);R(x+d*3+(d<0?0:0),y-9,1,2,'#5a5468');R(x-1,y-1,1,2,G1);R(x+1,y-1,1,2,G1)};
// ibis blanco: patas y pico largos, cabeza negra
const ibis=(x,y,n,papa)=>{const d=-1;L(x-2,y-7,x-3+n*2,y,'#5a4858');L(x+2,y-7,x+3-n*2,y,'#5a4858');E(x-6,y-14,13,8,Z);E(x-1,y-12,8,5,'#d8dce8');pg('#3a3448',x+5,y-11,x+10,y-8,x+5,y-8);tl(INK,2,x-5,y-11,x-8,y-15,x-8,y-18);E(x-11,y-21,6,5,INK);tl(INK,1,x-10,y-19,x-14,y-17,x-16,y-13);P(x-9,y-19,Z);if(papa){R(x-18,y-15,5,2,AM);R(x-18,y-15,5,1,'#fff0a0')}};
const halo=(x,y,r,c=LU)=>{for(const [k,a] of [[1,'12'],[.6,'18'],[.35,'20']])E(x-r*k,y-r*k,r*2*k,r*2*k,c+a)};
const cueva=(x,y,a,b,c,s)=>{E(x-a-2,y-b-2,a*2+4,b*2+4,s);E(x-a,y-b,a*2,b*2,c);E(x-a+4,y+b-5,a*2-8,5,mix(c,s,.5))};
/* bondi: la playa a la mañana. La torre de los salvavidas, la clase de surf en la arena, el muro pintado y el pabellón blanco de arcos */
const TB=[[RJ,Z],[TQ,Z],[AM,RJ],[JA,Z],[c5,AM],[CO,CB]]; // tablas de surf
const tablaP=(x,y,h,i)=>{const [a,b]=TB[i%6];E(x-4,y-h,9,h*.7,a);E(x-4,y-h*.6,9,h*.6,a);R(x-4,y-h*.62,9,h*.32,a);R(x+2,y-h*.75,2,h*.5,sh(a,.2));R(x,y-h+2,1,h-4,b);if(i%2)R(x-4,y-h*.45,9,3,b);else R(x-4,y-h*.7,9,2,b)};
const banderin=(x,y,h)=>{R(x,y-h,2,h,'#f0e0c8');E(x-3,y-2,8,4,AO);R(x+2,y-h,13,5,RJ);R(x+2,y-h+5,13,5,AM)};
const pino=(x,y,h,k=1)=>{R(x-1,y-h,3,h,'#8a6a60');N(rd(h/8),j=>{const Y=y-h+3+j*8,m=(4+j*17/(h/8))*k;if(Y>y-14)return;for(const [d,c] of [[0,'#3c7060'],[-2,'#5a9070']]){pg(c,x-m,Y+3+d,x-m*.5,Y+4+d,x,Y-2+d,x+m*.5,Y+4+d,x+m,Y+3+d,x+m*.6,Y+6+d,x,Y+4+d,x-m*.6,Y+6+d)}R(x-m,Y,1,3,'#5a9070');R(x+m,Y,1,3,'#5a9070')})};
const E1={w:420,osc:.68,halo:[[300,-66,48],[32,-46,30]],pr:[...[0,1,2,3,4].flatMap(i=>[[265+rd(i*15.4),-55,9,17],[265+rd(i*15.4),-87,9,13]]),...[0,1,2,3].flatMap(i=>[[203+i*14,-54,8,17],[351+i*13,-54,7,17]])],perfil:[[118,10,28],[292,-10,28]],
fondo(w){const py=x=>-rd(perfilE(E1,x)),om=x=>-29+rd(2*sin(x*.05)+1.2*sin(x*.13+1));
// rompiente turquesa, orilla y arena
for(let x=0;x<w;x++){const o=om(x);R(x,o-9+(x>>3)%2,1,9,'#4cc0ccb0');R(x,o-15+rd(sin(x*.11)),1,2,'#d8f8f4c0');R(x,o-4,1,3,'#a0ece4');R(x,o-1,1,2,Z);R(x,o+1,1,5,'#d0b498');P(x,o+2+x%2,'#f4e0c0');R(x,o+6,1,py(x)-o-3,'#f4dcac');P(x,o+6,'#fff2d0')}
N(170,i=>{const x=hs(i,1)*w,y=-21+hs(i,2)*20;R(x,y,3+hs(i,3)*8,1,i%3?'#e4c088':'#fff4d8')});
// torre de los salvavidas: columna blanca, cabina vidriada y techo volado
{const X=6;for(const a of [8,40]){R(X+a,-26,5,27,c6);R(X+a+4,-26,1,27,'#b0a0b0')}R(X+17,-26,19,27,Z);R(X+31,-26,5,27,'#ccc4d8');R(X+20,-18,9,19,CB);R(X+20,-18,9,1,sh(CB));P(X+27,-9,AM);R(X+15,0,23,1,'#d8b088');
R(X-2,-30,58,5,Z);R(X-2,-26,58,1,'#b0a8c8');R(X+2,-58,50,28,Z);R(X+44,-58,8,28,'#ccc4d8');R(X+4,-53,46,14,'#3c6c90');R(X+4,-53,46,3,'#2c5078');for(const a of [14,26,38])R(X+a,-53,2,14,Z);L(X+7,-41,X+13,-49,'#8cc8e0');L(X+41,-41,X+47,-49,'#8cc8e0');
R(X+2,-38,50,7,RJ);R(X+2,-34,50,3,AM);R(X-5,-63,64,5,CB);R(X-5,-63,64,1,'#8cc4f0');R(X-5,-59,64,1,sh(CB));R(X+6,-67,40,4,Z);banderin(X+10,-66,22);E(X+34,-73,9,7,'#d8d4e4');E(X+36,-72,5,5,c7);
mi(X+21,-32,{c:G4,go:0,top:AM,busto:1});R(X+15,-39,12,9,RJ);R(X+15,-34,12,3,AM);R(X+16,-52,9,2,RJ);R(X+15,-50,11,1,AM);
L(X+52,-27,X+70,0,c6,2);L(X+56,-27,X+74,0,'#b0a0b0',1);N(6,i=>R(X+53+i*3,-24+i*4,5,1,'#b0a0b0'));gen(X+47,-30,{sk:SK[2],top:AM,bot:RJ,go:RJ,br:[[4,2],[-5,13]],gaf:1})}
// el muro de la rambla con sus murales, y arriba el paseo
const Y=-36;R(176,Y,w-176,37,'#e4d4c0');for(let x=186;x<w;x++)R(x,py(x)-3,1,4,'#d8b088');
pg('#e4d4c0',150,0,176,Y,190,Y,190,0);N(8,i=>{R(152+i*3.2,-6-i*4.2,8,5,'#f0e4d0');R(152+i*3.2,-6-i*4.2,8,1,Z)}); // escalera
const MU=[['#ffb878',66],['#58b8c8',58],['#f0a0b0',50],['#5a78c0',42]];let X=188;
MU.forEach(([c,n],k)=>{const T=Y+5,B=-2,m=X+n/2;R(X,T,n,B-T,c);
if(k===1){E(X+10,T+8,34,15,'#2c5c90');E(X+12,T+15,28,8,'#d8ecec');pg('#2c5c90',X+40,T+16,X+54,T+7,X+50,T+16,X+55,T+20);P(X+18,T+14,Z);tl(Z,1,X+20,T+7,X+18,T+3,X+15,T+2);tl(Z,1,X+20,T+7,X+22,T+3,X+25,T+2);N(6,i=>E(X+3+i*9,B-5,9,4,'#8ce0dc'))}
if(k===2){for(const [a,s] of [[14,1],[34,-1]]){E(X+a-5,T+6,11,16,['#3a9a68','#3a68c8'][s>0?0:1]);E(X+a-5,T+3,11,10,'#4a60c8');E(X+a-3,T+13,7,7,CO);R(X+a+(s>0?4:-6),T+7,3,3,'#e85048');P(X+a+s*2,T+7,Z);tl(c5,2,X+a-s*2,T+20,X+a-s*4,T+27)}R(X+2,T+22,n-4,2,'#8a5a60');for(const a of [5,26,44])pg('#5a9a68',X+a,T+22,X+a-4,T+16,X+a+2,T+18)}
if(k===3){N(5,i=>E(X+4+i*2,T+4+i*3,34-i*5,34-i*4,[Z,'#8cd0f0','#4a98e0',Z,'#5a78c0'][i]));R(X,B-5,n,5,'#4a98e0')}
R(X-1,T,1,B-T,'#f8ecd8');X+=n+1});
R(176,Y,w-176,3,Z);R(176,Y+3,w-176,1,'#c0a8b0');
// el pabellón: dos alas con arcos y el cuerpo alto con galería
const YB=Y,ala=(x,n,a)=>{R(x,YB-33,n,33,'#f8eedc');R(x,YB-33,n,2,Z);R(x,YB-30,n,1,c8);N(a,i=>{const b=x+5+i*(n-6)/a,m=(n-6)/a-5;R(b,YB-18,m,18,c9);E(b,YB-18-m/2,m,m,c9);R(b,YB-18,2,18,'#5c5478');R(b-1,YB-19,1,1,c8);R(b+m/2-1,YB-26,3,2,c8)});
pg(TE,x-3,YB-33,x+5,YB-44,x+n-5,YB-44,x+n+3,YB-33);for(let i=0;i<n;i+=4)L(x+i+1,YB-34,x+5+i*(n-10)/n,YB-43,'#e09c78');R(x-3,YB-33,n+6,1,'#a86058');R(x+5,YB-45,n-10,2,'#e8b090')};
ala(196,62,4);ala(344,58,4);
{const x=258,n=86;R(x,YB-60,n,60,'#fff4e2');R(x+n-6,YB-60,6,60,'#dccac4');N(5,i=>{const b=x+6+i*15.4;R(b,YB-19,11,19,c9);E(b,YB-25,11,11,c9);R(b,YB-19,2,19,'#5c5478');E(b+4,YB-26,3,3,c8);R(b,YB-53,11,20,'#8c80a0');R(b,YB-53,11,2,'#6c6088');for(let j=0;j<4;j++)R(b+j*3,YB-39,2,6,Z);R(b-1,YB-40,13,1,Z)});
for(let i=0;i<6;i++){const b=x+2+i*15.4;R(b,YB-53,3,20,Z);R(b+2,YB-53,1,20,c8)}R(x-2,YB-32,n+4,3,Z);R(x-2,YB-29,n+4,1,'#c8b0b0');R(x-2,YB-61,n+4,4,Z);R(x-2,YB-57,n+4,1,'#c8b0b0');
pg(TE,x-5,YB-61,x+12,YB-78,x+n-12,YB-78,x+n+5,YB-61);for(let i=0;i<n;i+=4)L(x+i,YB-62,x+12+i*(n-24)/n,YB-77,'#e09c78');R(x-5,YB-61,n+10,1,'#a86058');R(x+12,YB-79,n-24,2,'#e8b090');
R(x+n/2-19,YB-72,38,12,'#fff4e2');R(x+n/2-19,YB-73,38,2,Z);R(x+n/2-19,YB-61,38,1,'#c8b0b0');txt('BONDI',x+n/2+1,YB-69,CB,1,.5);R(x+n/2,YB-96,1,23,c7)}
mi(270,YB-34,{busto:1,c:G2,gaf:1,top:TQ});gen(333,YB-33,{sk:SK[3],top:CO,la:1,br:[[-5,13],[5,11]]});for(const [a,b] of [[264,10],[279,10],[325,14]])N(4,j=>R(a+j*3,YB-39,2,6,Z));R(263,YB-40,28,1,Z);R(324,YB-40,14,1,Z);
dorm(228,YB-45,G0);caca(372,YB-45,-1);caca(382,YB-45,1);
gen(216,YB,{sk:SK[0],top:RJ,pa:CB,d:-1});gen(362,YB,{ch:1,sk:SK[4],top:AM});gen(371,YB,{sk:SK[3],top:c5,br:[[-6,14],[5,12]]});
for(let x=192;x<w-6;x+=14)R(x,Y-9,2,9,c6);R(192,Y-10,w-194,2,Z);R(192,Y-5,w-194,1,c6);
pino(190,Y,92,.8);pino(401,Y,118,.8);
// clase de surf dibujada en la arena, banderas, toallas
N(20,i=>{R(66+i*4,-8+3*sin(i*.7)+py(74+i*4)*.6,2,1,'#d0a878')});
// tablas en fila contra el muro
N(6,i=>tablaP(346+i*10,py(346+i*10)-1,28+hs(i,4)*6,i));R(340,-17,64,2,'#a87858');R(340,-15,64,1,'#7c5450');for(const a of [340,402])R(a,-18,2,19,'#a87858');
encima(()=>{R(-24,-210,w+48,300,'#d8ecf81c');N(3,i=>R(-24,-20+i*7,w+48,60,'#ffe8c012'))});
},
piso(w,h){const f=(x,a,b)=>rd(a+2.4*sin(x*2*PI/w*3+b)+1.4*sin(x*2*PI/w*8+b*2));
N(w,x=>{const a=f(x,18,1),b=f(x,46,3),c=f(x,78,5),d=f(x,108,2);R(x,0,1,a,'#f4dcac');R(x,a,1,b-a,'#e8c48c');P(x,a,'#fff2d0');R(x,b,1,c-b,'#cc9c70');P(x,b,'#ecc490');R(x,c,1,d-c,'#a8745c');P(x,c,'#d8a880');R(x,d,1,h-d,'#7c5458');P(x,d,'#b08070')});
N(420,i=>{const x=hs(i,21)*w,y=5+hs(i,22)*(h-6);R(x,y,1+i%3,1,i%2?'#fff4d850':'#8a504840')});
N(26,i=>{const x=hs(i,24)*(w-8),y=f(x,58,3)+hs(i,25)*14;if(i%3){E(x,y,7,5,[Z,'#f8c8b0','#c8b8e0'][i%3]);R(x+2,y+1,1,3,'#c08a80');R(x+4,y+1,1,3,'#c08a80')}else{pg(c0,x,y+5,x+2,y,x+5,y+5);P(x+2,y+2,'#c89a60')}});
N(16,i=>{const x=hs(i,31)*(w-50),y=84+hs(i,32)*(h-90);R(x,y,18+hs(i,33)*24,2,'#c48c6480');R(x+4,y+2,14,1,'#6c485080')});
const C='#6a4658',S1='#c48c68';
// cueva del cangrejo que colecciona ojotas
tl(S1,7,60,4,66,14,78,24);tl(C,4,60,3,66,14,78,26);cueva(92,31,22,11,C,S1);N(3,i=>{E(94+i*6,32-i%2*4,5,9,[TQ,RJ,AM][i]);P(96+i*6,34-i%2*4,Z)});cang(82,40,0);
// tabla enterrada desde el siglo pasado y michi arqueólogo
E(196,26,56,9,'#a86848');E(197,27,52,6,'#d89c60');R(204,29,38,1,Z);R(224,26,3,9,RJ);cueva(276,74,26,13,C,S1);mi(268,85,{sit:1,c:G3,br:[[9,10],[7,12]]});E(283,77,12,9,'#f4e4c8');E(286,79,3,3,C);E(290,79,2,3,C);R(265,60,6,3,AM);R(271,60,3,2,Z);
tl(TQ,2,142,20,148,36);E(145,33,9,11,TQ);E(147,35,5,6,'#8ce4e4');for(const [x,y,c] of [[172,62,CO],[352,34,RJ],[30,66,AM]]){N(5,i=>{const a=i*2*PI/5-1.57;L(x,y,x+cos(a)*6,y+sin(a)*6,c,2)});P(x,y,Z)}
g.save();g.translate(384,58);pg('#a8d8d0c0',0,2,14,0,14,6,0,8);R(14,1,4,4,'#a8d8d0');R(18,1,2,4,AO);R(3,3,8,2,Z);g.restore();cueva(140,102,20,10,C,S1);dorm(142,110,G4);
R(0,0,w,1,'#fffbe8');R(0,1,w,1,'#fff2d0');R(0,2,w,1,'#e4bc84');N(w/11,i=>R(i*11+hs(i,8)*5,3+i%2,4,1,'#dcb078'))},
vivo(w,t){const n=fl(t*2.2)%2;SYD.luz('bondi',E1,t);
// olas que rompen y surfistas de verdad
const ola=N2(k=>memo('ola'+k,()=>draw(60,17,()=>{pg('#3cb0c4',0,16,8,9,20,4,40,3,52,8,60,16);R(18,4,26,2,Z);N(9,i=>E(30+i*3,4+i*1.1+(k+i)%2,7,6,Z));R(4,14,54,2,'#c8f4f0');g.save();g.translate(17,12);pg(AM,-7,1,-4,-1,5,-1,8,1,4,2,-4,2);R(-3,-6,2,5,SK[2]);R(1,-5,2,4,SK[2]);R(-3,-12,5,6,k?CB:CB);E(-3,-17,6,6,SK[2]);R(-3,-17,6,2,'#4a3438');L(-2,-11,-8,-12+k*2,SK[2],1);L(2,-11,7,-9-k*2,SK[2],1);g.restore()})));
D(ola[n],92+15*sin(t*.5),-57+rd(sin(t*2)));
// la clase: acostados remando y ¡arriba!, sobre tablas en la arena
const up=md(t,3)<1.4?1:0,cl=N2(k=>memo('cla'+k,()=>draw(24,26,()=>{E(0,21,24,5,AO+'80');pg(AM,0,22,4,20,20,20,24,22,20,24,4,24);R(3,22,18,1,RJ);if(k){mi(12,21,{c:G0,top:CB,br:[[-9,11],[9,9]]})}else{E(6,14,13,7,G0);R(8,14,8,7,CB);mi(16,27,{sit:1,c:G0,busto:1});R(4,21,22,6,'#00000000');pg(AM,0,22,4,20,20,20,24,22,20,24,4,24);R(3,22,18,1,RJ);L(20,18,23,20-(k?0:1),G0,2)}})));
const c2=N2(k=>memo('clb'+k,()=>draw(24,26,()=>{E(0,21,24,5,AO+'80');pg(TQ,0,22,4,20,20,20,24,22,20,24,4,24);R(3,22,18,1,Z);if(k)gen(12,21,{ch:1,sk:SK[4],top:RJ,bot:CB,pe:cb,br:[[-8,5],[8,7]]});else{R(3,16,13,4,CB);R(1,18,5,2,SK[4]);R(9,16,7,4,RJ);E(14,11,8,8,SK[4]);R(14,11,8,3,cb);P(19,15,INK);L(17,18,22,19,SK[4],2)}})));
D(cl[up],60,-31);D(c2[up],86,-31);
// el ibis se lleva la papa; la señora no lo puede creer
const ib=N2(k=>memo('ib'+k,()=>draw(32,24,()=>{g.translate(19,23);ibis(0,0,k,1)}))),se=N2(k=>memo('se'+k,()=>draw(34,26,()=>{E(2,21,30,5,'#d86878');R(5,22,22,1,Z);gen(17,24,{sit:1,d:-1,sk:SK[0],top:JA,bot:CB,pa:RJ,br:k?[[-11,4],[8,3]]:[[-12,7],[8,8]]});pg(Z,3,22,10,22,9,16,4,16);N(4,i=>R(4+i,14-i%2,1,4,AM))})));
const m=md(t,4),x=m<2.6?143-m*7:125+(m-2.6)*13;D(se[n],146,-34);D(ib[fl(t*(m<2.6?6:3))%2],x-19,-39);
// corredor con perro por el paseo
const co=N2(k=>memo('co'+k,()=>draw(36,24,()=>{gen(10,23,{sk:SK[5],top:TQ,bot:NO,br:k?[[-6,10],[6,12]]:[[-5,13],[7,9]]});L(17,13,25,15,RJ);E(22,14,11,6,cc);E(29,10,7,6,cc);R(29,10,2,4,'#8a5a40');P(33,12,INK);for(const a of [23,30])R(a+(k?1:-1),18,2,5,cc);R(20,12+k,3,2,cc)}))),q=md(t*12,100);D(co[fl(t*6)%2],266+q,-60);
N(3,i=>R(70+i*34+3*sin(t+i),-31+rd(1.5*sin(t*1.2+i)),13,1,Z));
D(memo('bn'+fl(t*5)%3,()=>{const f=fl(t*5)%3;return draw(16,10,()=>N(15,i=>{const y=rd(1.2*sin(i*.6-f*2.1)*i/12);R(i,1+y,1,4,RJ);R(i,5+y,1,4,AM)}))}),302,-132);
},
piezas:[{x:170,f:()=>S(88,[56,2],()=>{ // carrito de la escuela: tablas apiladas y el cajón de rescate
const m='#8a4a3c';for(const a of [2,44,83]){R(a,28,3,22,m);R(a,28,1,22,'#c07a58')}
[[RJ,Z],[AM,CB],['#30b8c0',Z]].forEach(([c,d],i)=>{const y=31+i*6;pg(c,4+i*2,y+2,12,y,74,y,84-i*2,y+2,74,y+4,12,y+4);R(14,y+2,58,1,d);R(30+i*9,y,4,5,d);pg('#4a4060',70,y+4,75,y+4,75,y+6)});
R(1,49,86,3,m);for(const a of [16,70]){E(a-5,46,11,11,'#4a4460');E(a-2,49,5,5,'#d8d4e4')}R(0,26,88,4,CR);R(0,29,88,1,G4);
R(42,4,42,22,AM);R(42,4,42,2,'#fff0a0');R(76,4,8,22,'#e09a28');R(42,18,42,5,RJ);E(46,7,14,14,RJ);E(50,11,6,6,CR);R(52,7,2,4,Z);R(52,17,2,4,Z);R(46,13,4,2,Z);R(56,13,4,2,Z);txt('SURF',70,10,'#c83040',1,.5);R(40,0,46,4,CR);R(40,3,46,1,G4);
}),pl:[[0,40,30],[40,86,56]]}],
obst:[
{b:'fl',v:55,x:122,y:[8,8],n:2,fps:8,f:i=>S(22,15,()=>{ // gaviota plateada con una papa frita
E(5,4,13,7,cd);pg('#7888b8',8,6,18,6,i?14:15,i?14:-1,i?9:10,i?13:0);pg(INK,i?13:14,i?14:0,i?15:16,i?14:-1,i?16:17,i?10:3);pg(cd,16,5,22,4,22,8,17,8);E(2,2,8,7,cd);P(4,4,INK);R(0,5,3,2,cf);R(-0,7,2,5,'#ffc830');R(9,10,4,1,cf)})},
{b:'wk',v:24,x:308,n:2,fps:6,hb:[15,10],f:i=>S(21,16,()=>{ // cangrejo con gorro de baño floreado
for(const s of [-1,1])N(3,k=>L(10+s*4,11,10+s*(6+k*2),15-((k+i)%2),'#a82838'));E(3,6,15,9,'#e83c40');R(6,8,8,1,'#ff9a88');for(const s of [-1,1]){L(10+s*6,9,10+s*8,5-i,'#e83c40',2);E(s<0?0:16,1-i+1,5,5,'#e83c40')}E(6,1,9,7,'#30a8d8');R(6,6,9,1,cd);for(const [a,b] of [[7,3],[11,2],[10,5]])R(a,b,2,2,'#ffe040');R(6,9,2,3,Z);R(12,9,2,3,Z);P(6,10,INK);P(12,10,INK)})},
{b:'st',x:384,f:()=>S(15,14,()=>{ // conservadora
R(1,5,13,9,'#2060d0');R(1,5,3,9,'#4c90f0');R(11,5,3,9,'#1440a0');R(0,2,15,4,cd);R(0,5,15,1,'#a8b8e0');tl(cf,1,2,2,3,-0,11,0,12,2);R(5,8,5,3,'#ffd040');P(7,9,cf)})}
]};
SYD.esc.bondi=E1;
/* opera: el gran final. La escalinata, el ensayo al aire libre y las velas pintadas de flores, peces y escamas de luz */
// velas: [pie, cola, punta]. La última es la de la otra sala, atrás
const VE=[[[372,-50],[334,-84],[408,-124]],[[306,-50],[262,-102],[362,-158]],[[238,-50],[204,-92],[290,-143]],[[182,-50],[160,-80],[227,-116]],[[158,-50],[171,-77],[114,-98]]];
const VX=104,VY=-166;
const flor=(x,y,r,k,c)=>{const q=r+k%2;if(c===0){N(9,i=>{const a=i/9*2*PI;pg('#ff4a58',x+cos(a-.4)*q*.45,y+sin(a-.4)*q*.45,x+cos(a)*q*1.2,y+sin(a)*q*1.2,x+cos(a+.4)*q*.45,y+sin(a+.4)*q*.45)});E(x-q*.6,y-q*.65,q*1.2,q*1.2,'#d0204c');N(6,i=>P(x-q*.4+hs(i,3)*q*.8,y-q*.4+hs(i,5)*q*.8,'#ffa0a0'))}
if(c===1)N(9,i=>{const a=i*2.4+k*.12,m=r*.32*sqrt(i);E(x+cos(a)*m-r*.28,y+sin(a)*m-r*.28,r*.62,r*.62,i%3?'#ffd840':'#fff090')});
if(c===2){N(8,i=>{const a=i/8*2*PI+k*.1;E(x+cos(a)*q*.62-q*.32,y+sin(a)*q*.62-q*.32,q*.68,q*.68,'#fff8f0')});E(x-q*.36,y-q*.36,q*.74,q*.74,'#a8e070');E(x-q*.18,y-q*.18,q*.4,q*.4,'#ffe060')}};
const pezL=(x,y,r,k,c)=>{const d=cd;E(x-r,y-r*.55,r*2,r*1.15,c);pg(c,x+r*.7,y,x+r*1.6,y-r*.6-(k%2?1:-1),x+r*1.6,y+r*.6-(k%2?1:-1));R(x-r*.2,y-r*.5,max(2,r*.25),r,d);R(x+r*.4,y-r*.4,max(1,r*.2),r*.8,d);pg(lt(c,.35),x-r*.2,y-r*.5,x+r*.4,y-r*.95,x+r*.5,y-r*.4);R(x-r*.7,y-2,2,2,INK);P(x-r*.7,y-2,d)};
const proy=(m,k)=>memo('pr'+m+k,()=>draw(312,120,()=>{g.translate(-VX,-VY);for(const v of VE)vela(...v,{c:cd,l:cd});
encima(()=>{const bg=[['#30208c','#8c2c9c','#e84c8c'],['#0c2c80','#1468b0','#20b8b8'],['#28207c','#28207c','#28207c']][m];GRAD(VX,VY,312,120,bg,16);
if(!m)N(50,i=>flor(VX+8+(i*61+hs(i,2)*16)%300,VY+10+hs(i,3)*104,7+hs(i,4)*7,k+i,i%3));
if(m===1){N(12,i=>{const x=VX+i*27;tl(['#ff70a0','#ffb040','#b070ff'][i%3],3,x,-48,x+(k%2?2:-2),-60,x+(k>1?3:-3),-68-hs(i,2)*8);tl(['#ff70a0','#ffb040','#b070ff'][i%3],2,x,-54,x+6,-62)});N(25,i=>pezL(VX+(i*83+hs(i,2)*20-k*5+320)%320,VY+12+hs(i,3)*88,6+hs(i,4)*7,k+i,['#ff8a30','#ffd840','#ff5a90','#50f0c0'][i%4]));N(24,i=>E(VX+hs(i,6)*310,VY+(hs(i,7)*116-k*3+116)%116,3,3,'#b0f8ff'))}
if(m===2)N(17,j=>N(27,i=>{const x=VX+i*12+(j%2)*6-6,y=VY+120-j*7,c=['#ff4a90','#ff9040','#ffe050','#40e0a0','#30b0ff','#9060ff'][md(fl(i*.6+j*.45)+k,6)];E(x,y-7,13,13,c);E(x+2,y-6,9,8,lt(c,.35));E(x+3,y-3,8,7,c)}))});
for(const v of VE)vela(...v,{c:'#ffffff00',s:'#1c104830',r:'#ffffff38',l:'#ffffffc0'});quita(O1)}));
const globo=(x,y,h,c='#6a6490')=>{R(x-3,y-3,7,3,c);R(x-1,y-h,3,h,c);R(x-1,y-h,1,h,lt(c,.3));R(x-3,y-h-1,7,2,c);E(x-5,y-h-11,11,11,'#fff0c0');E(x-3,y-h-10,5,5,Z);R(x-1,y-h-12,3,1,c)};
// agua del puerto en corte, con pilotes, mejillones y peces
const bajoAgua=(w,h,y0,ps)=>{for(let y=y0;y<h;y++)R(0,y,w,1,mix('#24407c','#0e1840',clamp((y-y0)/80,0,1)));for(let x=0;x<w;x++){const m=y0+rd(1.4*sin(x*2*PI/40));R(x,m-1,1,2,'#8cc0f0');P(x,m+2+(x>>2)%2,'#4470b0')}
N(w/6,i=>R(hs(i,71)*(w-14),y0+6+hs(i,72)*(h-y0-8),5+hs(i,73)*9,1,i%4?'#4468a880':['#ff90c080','#ffd87080','#70e0e080'][i%3]));
for(const x of ps){R(x,y0-14,9,h,'#5c4860');R(x,y0-14,3,h,'#846880');N(16,i=>{E(x-2+hs(i,x)*9,y0+4+i*5,5,4,i%3?'#2c2c50':'#5868a0');if(i%4===0)P(x+hs(i,x+1)*8,y0+6+i*5,CO)})}};
const pece=(x,y,c,d=-1)=>{E(x-4,y-2,9,5,c);pg(c,x-d*3,y,x-d*7,y-3,x-d*7,y+3);R(x-1,y-1,2,3,lt(c,.4));P(x+d*3,y-1,INK)};
const hipo=(x,y,c)=>{tl(c,3,x,y-9,x+2,y-5,x+1,y-1);tl(c,2,x+1,y,x-1,y+3,x+1,y+5,x+3,y+3);E(x-2,y-14,6,6,c);R(x-5,y-11,4,2,c);P(x,y-12,INK);R(x+3,y-14,1,9,lt(c,.4));for(const j of [0,3,6])P(x+4,y-8+j,lt(c,.4))};
const O1={w:420,perfil:[[40,20,60,4]],osc:.58,halo:[[20,-46,24],[262,-52,44,c3],[150,-60,40,'#ff90d0']],lu:[[104,-68,212,48],[186,-160,230,110],[118,2,82,30],[212,2,78,30],[302,2,86,30]],
fondo(w){const py=x=>-rd(perfilE(O1,x));
// la otra sala, los vidrios de bronce y las velas
const vid=(a,b,c,d,x1)=>{pg('#d8a080',a,b,c,d,x1,-50,a-40,-50);N(8,i=>L(c-3+(a-c)*.1,d+6,a-36+i*(x1-a+36)/7,-50,'#f8d8a8'));for(const y of [-64,-78,-92])if(y>d+16)R(a-22,y,(x1-a+20)*.86,1,'#b87c78')};
vid(388,-90,404,-116,414);vid(334,-110,356,-146,386);vid(262,-100,284,-132,300);vid(204,-84,222,-108,236);
for(const [a,b,c] of [[182,204,238],[238,262,306],[306,334,372]]){pg('#d8ccd4',a,-50,b,a>300?-84:a>200?-102:-92,c,-50);N(5,i=>L(b,a>300?-84:a>200?-102:-92,a+(c-a)*(i+1)/6,-50,'#bcb0c4'))}
pg('#d8ccd4',150,-50,171,-77,190,-50);
VE.forEach((v,i)=>vela(...v,{c:i?'#fbf6ee':'#e4dce4',s:i?'#e4dce8':'#d0c8d8',r:i?'#dcd4e0':'#cac0d0',l:i?'#fffefa':'#f4eef4'}));
// podio de granito rosado, con sus ranuras de luz
R(96,-50,w-96,32,GN);R(96,-50,w-96,3,'#f4d4c8');R(96,-47,w-96,1,'#a87880');for(let x=100;x<w;x+=10)R(x,-46,1,27,'#b4868a');for(let x=218;x<w-8;x+=20){R(x,-42,15,8,'#6c5478');R(x+1,-41,13,6,'#ffd8a0');R(x+7,-42,1,8,'#6c5478')}
gen(396,-50,{sk:SK[3],top:TQ,br:[[-5,2],[5,12]]});gen(405,-50,{ch:1,sk:SK[3],top:AM});gen(139,-50,{sk:SK[0],top:RJ,la:1});for(let x=108;x<w;x+=12)R(x,-59,1,9,'#d8c0c8');R(108,-60,w-108,1,'#fff0e8');
// gradas del público
N(5,j=>{const y=-20-j*6;R(102+j*2,y-6,112-j*3,7,j%2?'#e4b8ac':'#dcaca4');R(102+j*2,y-6,112-j*3,1,'#fff0e4');R(102+j*2,y-1,112-j*3,1,'#a87880')});
const fila=(y,l)=>l.forEach(([x,o,m])=>m?mi(x,y,{sit:1,...o}):gen(x,y+6,{sit:1,...o,br:[[4,12],[6,11]]}));
fila(-43,[[122,{sk:SK[1],top:JA,bot:NO}],[135,{sk:SK[4],top:VF,pe:cb,la:1}],[151,{c:G3,top:RJ},1],[167,{sk:SK[5],top:AM}],[179,{sk:SK[0],top:CB,pe:'#f0e8f0'}],[196,{c:G0},1]]);
fila(-26,[[114,{c:G2,top:TQ},1],[130,{sk:SK[3],top:CO,pa:RJ}],[143,{ch:1,sk:SK[3],top:c5}],[158,{sk:SK[0],top:NO,bot:JA}],[174,{c:G1,top:AM},1],[189,{sk:SK[2],top:'#e87aa8',la:1}],[203,{sk:SK[1],top:VF}]]);
// baranda y faroles del muelle; borde de la escalinata
globo(14,0,40);for(let x=24;x<100;x+=2){const y=py(x);R(x,y-16,1,16,x%8<2?'#b89098':'#00000000');R(x,y-17,2,2,'#f4d4c8')}E(28,-9,10,9,'#5a5478');R(27,-10,12,3,'#7a7498');
// atriles, tarima del director
R(214,-26,104,6,'#8a5c60');R(214,-27,104,2,'#f0c8a8');for(let x=222;x<316;x+=12)R(x,-25,1,5,'#6c4458');R(220,-32,16,6,RJ);R(220,-33,16,2,Z);
R(415,-64,5,45,'#b88890');R(414,-66,6,3,'#f4d4c8');
encima(()=>R(0,-200,w,300,'#dce4f814'));
},
piso(w,h){bajoAgua(w,h,74,[14,96,186,276,366]);
R(0,3,w,71,'#8c6478');for(let j=0;j<8;j++)for(let i=0;i<=w/24+1;i++){const x=i*24-(j%2)*12;R(x,14+j*8,23,7,mix('#a87c84','#5c446c',j/9+hs(i,j)*.14));R(x,14+j*8,23,1,mix('#c89c98','#7c5c80',j/9))}
for(let i=0;i<w/14;i++){R(i*14,3,13,9,i%3?'#d0a09c':'#dcb0a8');R(i*14,3,13,1,'#f0ccc0')}R(0,12,w,2,'#7c5468');
const sala=(x,y,a,b,c)=>{R(x-3,y-3,a+6,b+6,'#e0b0a4');R(x-3,y+b+2,a+6,1,'#5c446c');R(x,y,a,b,c);R(x,y,a,2,mix(c,NO,.4));R(x,y+b-4,a,4,'#a8705c');R(x,y+b-4,a,1,'#d8a080');for(const l of [.25,.75]){R(x+a*l-3,y+2,7,2,LU);pg('#ffe0a028',x+a*l-3,y+4,x+a*l+4,y+4,x+a*l+14,y+b-4,x+a*l-14,y+b-4)}};
// clase de danza, vestuario y depósito de instrumentos
sala(118,20,82,34,'#e8c0b8');R(124,26,70,17,'#a8d0e0');L(130,41,140,28,Z);R(122,40,74,1,'#8a5a50');for(const [x,c,d,b] of [[134,G2,1,[[-7,2],[7,2]]],[156,G0,1,[[-8,9],[8,2]]],[178,G1,-1,[[-7,2],[7,2]]]]){mi(x,50,{c,d,top:'#ff90b8',br:b});E(x-8,40,17,5,'#ffc0d8')}
sala(212,20,78,34,'#8c80b8');R(216,25,70,1,'#e8d8f0');N(9,i=>{const c=[RJ,AM,TQ,JA,c5,CO,Z,CB,'#e87aa8'][i],x=218+i*7.4;pg(c,x+1,27,x+5,27,x+7,40+i%3*2,x-1,40+i%3*2);R(x+2,25,2,2,'#e8d8f0');P(x+3,33,lt(c,.5))});E(222,43,8,7,'#f0d0a0');E(220,41,12,5,Z);mi(252,50,{sit:1,c:G4});R(245,33,15,4,AM);for(const a of [245,251,257])pg(AM,a,34,a+3,29,a+3,34);R(272,43,14,7,'#8a5a50');R(271,42,16,2,AM);
sala(302,20,86,34,'#d8b080');E(308,30,20,20,'#8a4a3c');E(311,33,14,14,'#c87850');E(330,34,13,16,'#a85a38');E(332,28,9,10,'#a85a38');R(335,22,2,10,'#5a3034');tl(AM,3,352,46,352,32,360,30,364,40,358,46);E(346,24,13,8,'#ffe080');rato(372,50);rato(381,50);
for(const [x,y,c,d] of [[40,96,AM,1],[56,104,CO,1],[140,92,TQ,-1],[158,99,AM,-1],[230,106,CO,1],[320,94,TQ,1],[340,102,c4,1],[396,98,AM,-1]])pece(x,y,c,d);hipo(110,102,AM);hipo(292,104,CO);
R(0,0,w,1,'#fff6ec');R(0,1,w,1,'#f8d8c8');R(0,2,w,1,'#b88890')},
vivo(w,t){const n=SYD.luz('opera',O1,t);N(3,m=>N(4,k=>proy(m,k)));
// las luces cambian con un barrido de trece franjas
if(n>.02){const T=md(t,14.4)/4.8,m=fl(T),u=(T-m)*4.8,k=fl(t*2.5)%4,A=proy(m,k),B=proy((m+1)%3,k);g.globalAlpha=n;N(13,i=>{const p=clamp((u-3.8-i*.055)/.3,0,1),a=rd(24*p);if(a<24)g.drawImage(A,i*24+a,0,24-a,120,VX+i*24+a,VY,24-a,120);if(a)g.drawImage(B,i*24,0,a,120,VX+i*24,VY,a,120)});
g.globalAlpha=1}
const q=fl(t*2.6)%2;D(N2(k=>memo('dir'+k,()=>draw(36,34,()=>{mi(16,33,{c:G2,top:NO,mo:RJ,br:k?[[-9,3],[10,2]]:[[-10,12],[9,11]]});if(k)L(26,14,32,6,Z);else L(25,24,33,21,Z)})))[q],212,-66);
D(N2(k=>memo('orq'+k,()=>draw(84,34,()=>{const v=k?2:-2;
// violín, flauta, chelo y trompeta: miran al director
gen(10,33,{d:-1,sk:SK[0],top:NO,fa:NO,la:1,pe:'#a8502c',br:[[-8,10],[-6,9]]});E(-0,20,9,5,'#c06a38');L(0-v,15,8+v,24,Z);
mi(28,33,{d:-1,sit:1,c:G0,top:NO,mo:TQ,br:[[-9,10],[-13,9]]});R(12,26-(k?1:0),13,2,'#e0e8f8');
gen(48,33,{d:-1,sit:1,sk:SK[5],top:NO,br:[[-7,12],[-6,6]]});E(37,17,9,9,'#b05a30');E(36,22,11,11,'#b05a30');E(39,24,4,5,'#d88850');L(42,6,42,22,'#5a3034',2);L(35+v,24,47+v,22,Z);
gen(70,33,{d:-1,sk:SK[3],top:NO,bot:NO,pi:NO,br:[[-7,8],[-10,8]]});R(56,13-(k?1:0),12,2,AM);pg(AM,58,13-(k?1:0),52,9-(k?1:0),52,19-(k?1:0),58,15-(k?1:0))})))[q],236,-60);
for(let i=0;i<3;i++){const u=md(t*.4+i/3,1),k=i%2;g.globalAlpha=1-u;D(memo('no'+k,()=>draw(7,9,()=>{R(1,6,3,2,Z);R(3,0,1,7,Z);R(3,0,3,2,Z);if(k)R(5,1,1,3,Z)})),250+i*22+4*sin(t*2+i),-68-u*34)}g.globalAlpha=1;
// aplausos en la grada: dos bracitos que suben cada tanto
if(md(t,5)>3.6)N(4,i=>{const x=[129,165,186,141][i],y=[-60,-60,-43,-40][i]-(fl(t*7+i)%2);R(x,y,2,4,SK[i]);R(x+5,y,2,4,SK[i])})},
piezas:[{x:324,f:()=>S(88,[56,2],()=>{ // cajones de gira y el proyector que pinta las velas
const a='#5a50b8',b='#d8d4ec';R(2,30,84,26,a);R(2,30,84,2,'#8c84e8');R(72,30,14,26,'#40388c');for(const x of [2,42,83]){R(x,30,3,26,b);R(x+2,30,1,26,'#8a84a8')}R(2,53,84,3,b);for(const x of [16,56]){R(x,39,13,8,'#2c2660');R(x+3,42,7,2,b)}R(37,37,2,11,AM);R(37,37,6,2,AM);E(33,45,6,5,AM);for(const x of [6,78])E(x,52,5,5,'#2c2660');
R(0,26,88,4,CR);R(0,29,88,1,G4);
R(42,4,42,22,'#20a0a8');R(42,4,42,2,'#80f0f0');R(74,4,10,22,'#107880');E(45,7,17,17,'#103850');E(47,9,13,13,'#ff70b0');E(49,11,9,9,'#ffe060');E(51,13,4,4,Z);N(4,i=>R(66,9+i*4,14,2,'#0c5c68'));P(79,21,'#80ff90');R(40,0,46,4,CR);R(40,3,46,1,G4);
}),pl:[[0,40,30],[40,86,56]]}],
obst:[
{b:'hg',x:166,y:[7,7],n:2,fps:6,hb:[16,10],f:i=>S(26,58,()=>{ // cacatúa que lleva un farol con forma de pez
L(13,14,13,40,c0);E(7,6,13,8,cd);pg(cd,10,8,16,8,i?22:21,i?15:-0,i?14:12,i?15:0);pg('#d0d4f0',8,8,13,8,i?6:4,i?16:1,i?0:-0,i?13:3);E(3,3,8,7,cd);tl('#ffd030',2,6,3,9,0,12,0);P(5,6,INK);pg('#4a4460',1,6,4,5,3,9);R(12,13,3,3,'#4a4460');
E(1,41,19,14,'#ff8a28');E(3,43,12,8,'#ffd050');pg('#ff5040',18,48,25,42,25,55);pg('#ff5040',8,42,14,38,16,43);R(10,42,2,12,cd);R(14,43,2,10,cd);E(4,45,4,4,cd);P(5,46,INK);R(8,55,5,2,'#e02850')})},
{b:'rl',v:32,x:120,n:8,fps:10,f:i=>memo('carr',()=>giro(8,(u,v,q)=>{const a=(Math.atan2(v,u)+PI)/(2*PI)*3,k=a-fl(a);return q>44?(k<.5?'#ff7a20':'#ffc030'):q<6?'#e02850':q>12&&q<36&&k>.3&&k<.7?'#203890':'#30b8f0'}))[i]}, // carrete del cable de las luces
{b:'st',x:246,f:()=>S(15,18,()=>{ // atril con partitura
pg(cd,0,1,7,0,14,1,14,10,7,9,0,10);R(7,1,1,9,'#a8b0d0');for(const y of [3,5,7]){R(2,y,4,1,'#4050a0');R(9,y,4,1,'#4050a0')}P(3,4,'#e03050');P(11,6,'#e03050');R(0,10,15,2,'#ffb830');R(7,12,2,4,'#e08a20');L(7,15,3,17,'#e08a20',2);L(8,15,12,17,'#e08a20',2)})}
]};
SYD.esc.opera=O1;
/* cola: el paseo del puerto de noche, con el ferry amarrado. Se repite cada 240 */
const C1={w:240,osc:.5,halo:[[30,-55,30],[150,-55,30],[96,-26,50,c3]],
fondo(w){// baranda con cadenas, faroles globo y guirnalda de lamparitas
for(let x=6;x<w;x+=24){R(x,-15,3,15,'#8a7898');R(x,-15,1,15,'#b8a4b8');E(x-1,-18,5,5,'#d8b878');N(8,i=>P(x+4+i*2.6,-13+rd(4*sin((i+.5)/8*PI)),'#c8b0b8'))}
for(const x of [30,150]){globo(x,0,49);R(x-9,-40,19,1,'#8a7898')}
// banco con una pareja que mira el puente, y una bici
gen(196,-3,{sit:1,sk:SK[1],top:RJ,bot:NO,br:[[5,11],[8,9]]});gen(207,-3,{sit:1,sk:SK[4],top:JA,la:1,pe:cb,d:-1,br:[[-5,11],[5,12]]});R(188,-9,30,2,'#c88a68');R(188,-15,30,2,'#c88a68');for(const a of [190,214])R(a,-15,2,15,'#6a5478');
dorm(56,0,G1);mi(172,0,{sit:1,c:G2,top:TQ});E(228,-8,10,8,'#6a5478');R(227,-10,12,3,'#a894b8');R(116,-8,11,8,'#b87850');R(116,-8,11,1,'#f0b880');N(4,i=>E(116+i*3,-12+i%2,5,6,i%2?VF:VH));for(const a of [117,123])P(a,-12,c4);
},
piso(w,h){bajoAgua(w,h,24,[24,104,184]);R(0,3,w,9,'#a87868');N(20,i=>{R(i*12,3,11,8,i%3?'#b88474':'#c89480');R(i*12,3,11,1,'#e8b898');P(i*12+2,7,'#6a4458');P(i*12+8,7,'#6a4458')});R(0,11,w,3,'#6a4860');R(0,14,w,2,'#48305a');
for(const [x,y,c,d] of [[52,46,AM,1],[66,52,CO,1],[80,45,AM,1],[136,60,TQ,-1],[152,66,TQ,-1],[210,48,c4,-1],[222,70,AM,1]])pece(x,y,c,d);hipo(118,50,AM);hipo(200,64,CO);
// pulpito que junta monedas en el fondo de la vista
E(60,72,14,12,'#d878a0');N(4,i=>tl('#d878a0',2,62+i*3.4,82,59+i*5,87,61+i*5,90));R(63,77,2,3,Z);R(69,77,2,3,Z);P(63,78,INK);P(69,78,INK);for(const a of [80,86,83])E(a,a===83?82:86,5,4,AM);
R(0,0,w,1,'#fff0dc');R(0,1,w,1,'#f4d0b0');R(0,2,w,1,'#a87870')},
vivo(w,t){SYD.luz('cola',C1,t);
// el ferry verde y crema se mece amarrado; las ventanas, encendidas
const fe=memo('fery',()=>draw(112,56,()=>{const c='#c8c0b0',s='#9088a0',v='#2c6c60';pg(v,2,40,110,38,104,50,8,50);R(3,40,106,2,'#e8c878');R(6,46,98,1,'#1c4c50');R(8,24,94,16,c);R(8,24,94,1,'#f0e8d0');R(90,24,12,16,s);R(20,10,66,14,c);R(20,10,66,1,'#f0e8d0');R(76,10,10,14,s);R(5,22,100,2,v);R(17,8,72,2,v);R(38,1,20,7,c);R(36,0,24,2,v);N(3,i=>R(40+i*6,3,4,4,'#fff0b0'));R(66,-2,8,10,v);R(66,1,8,2,'#e8c878');
N(13,i=>{R(11+i*6,27,4,6,LU);if(i%4===1)E(11+i*6,29,4,5,'#7a5468')});N(9,i=>{R(24+i*6,13,4,6,c0);if(i%4===2)E(24+i*6,15,4,4,'#7a5468')});for(const x of [30,70])E(x,34,6,6,'#e87860');for(let x=10;x<100;x+=5)R(x,36,1,4,s);R(8,35,94,1,'#f0e8d0');N(16,i=>R(8+i*6+hs(i,3)*3,51+i%4,5,1,i%3?'#ffd89090':'#78a8e090'))}));
D(fe,40,-62+rd(sin(t*1.1)));tl('#c8b0b8',1,48,-20,42,-15,31,-14);
{const k=N2(k=>memo('gui'+k,()=>draw(120,14,()=>{let a=null;N(13,i=>{const x=i*10,y=2+rd(9*sin(i/12*PI));if(a)L(...a,x,y,'#8a7898');a=[x,y];if(i<12){R(x,y,3,3,['#ff90b8','#ffe080','#80e8e0'][(i+k)%3]);E(x-2,y-2,7,7,'#ffe8a024')}})})))[fl(t*1.6)%2];D(k,30,-52);g.drawImage(k,0,0,90,14,150,-52,90,14);g.drawImage(k,90,0,30,14,0,-52,30,14)}
// un pósum baja a mirar desde el farol
D(N2(k=>memo('pos'+k,()=>draw(18,16,()=>{tl('#5a4858',2,13,8,16,11,15,15);E(4,4,11,8,'#8a7484');E(0,2,8,7,'#a08c98');R(1,0,2,3,'#c89ca0');R(5,0,2,3,'#c89ca0');if(!k){P(2,5,INK);P(5,5,INK)}else R(2,5,4,1,INK);P(3,7,'#e88890')})))[md(t,3)<.25?1:0],141,-52)}
};
SYD.esc.cola=C1;
// EOF-COMUN
}
/* Sídney, parte b: el sendero del acantilado, las piletas de roca y las terrazas de Paddington. */
{
let noche=0;
// cada pose guarda su versión azulada (os), así de noche lo que se mueve no brilla de más
const M={},memo=(k,f)=>{const q=M['sydb_'+k];if(q)return q;const c=f();if(c.width)c.os=draw(c.width,c.height,(w,h)=>{g.drawImage(c,0,0);g.globalCompositeOperation='source-atop';R(0,0,w,h,'#141a5c');g.globalCompositeOperation='source-over'});return M['sydb_'+k]=c};
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)};
const N=(n,f)=>{for(let i=0;i<n;i++)f(i)},D=(c,x,y)=>{g.drawImage(c,rd(x),rd(y));if(c.os&&noche>.02){const o=g.globalAlpha;g.globalAlpha=o*noche*.34;g.drawImage(c.os,rd(x),rd(y));g.globalAlpha=o}},par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]);
const pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k);
const CR='#fff4e0',ZZ='#fffdf4',MI='#e0b070',MS='#b8804c',TU='#4ac0c8',CB='#2a78c0',JA='#a080d8',VH='#3a7a58',AM='#ffd048',RJ='#e85a4a',LU='#ffe0a0',GAT=['#e8954a','#5a5468','#f4e6d2','#a89cac','#c88a58'];
const sh=(c,k=.25)=>mix(c,'#5a5490',k);
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q};
const aire=(x,y,w,h,c='#e8f0f0',a='20')=>encima(()=>N(4,i=>R(x+i*4,y+i*4,w-i*8,h-i*4,c+a))); // velo detrás de lo que se juega
const viste=(id,e,LB=[])=>{const v=e.vivo;e.vivo=(w,t)=>{noche=SYD.luz?SYD.luz(id,e,t,LB)||0:0;v(w,t)};SYD.esc[id]=e}; // la hora la pone a.js
const flor=(x,y,c,m=AM)=>{R(x-1,y,3,1,c);R(x,y-1,1,3,c);P(x,y,m)};
// vecinos sin contorno, 21 px: x centro, y pies. sit, ch (chico), sho (corto), esp (de espaldas), gor (gorro de baño)
const gente=(x,y,o={})=>{const d=o.d||1,n=o.ch?6:0,al=(o.sit?17:21)-n,s=o.sk||SKINS[1],T=y-al,top=o.top||CB,bot=o.bot||'#4a5a8c',pe=o.pelo||'#5a3a38',F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,T+b,w,h,c),py=al-(o.sit?5:8-(n>>1)),hh=n?6:7;
 if(o.sit){F(-2,al-5,8,3,bot);F(4,al-3,2,3,o.sho?s:bot);F(4,al-1,4,1,CR)}else for(const a of [-2,1]){F(a,py,2,al-py,o.sho?s:bot);if(o.sho)F(a,py,2,3,bot);F(a,al-1,3,1,o.zap||CR)}
 if(o.fal)pg(o.fal,x-3,T+py-3,x+4,T+py-3,x+6,y-4,x-5,y-4);
 R(x-3,T+hh,7,py-hh+1,top);F(-3,hh,1,py-hh+1,sh(top));if(o.vin)R(x-3,T+hh+2,7,1,o.vin);
 EB(x-3,T,7,hh+1,s);if(o.gor){R(x-3,T,7,4,o.gor);R(x-2,T-1,5,1,o.gor);flor(x+2,T+1,CR);flor(x-2,T+2,CR);P(x,T-1,CR)}else{R(x-3,T,7,2,pe);R(x-2,T-1,5,1,pe);F(-3,1,2,o.lar?8:4,pe)}
 if(o.esp){if(!o.gor)R(x-3,T,7,o.lar?9:5,pe)}else{P(x+d,T+4,INK);P(x+d*3,T+4,INK)}
 if(o.hat){R(x-5,T,11,1,o.hat);R(x-3,T-3,7,3,o.hat);R(x-3,T-1,7,1,sh(o.hat,.6))}
 (o.br||[[-4,12-n],[5,12-n]]).forEach((m,i)=>{L(x+(i?3:-3),T+hh+1,x+m[0],T+m[1],i?s:sh(s,.15),2);R(x+(i?3:-4),T+hh,2,3,top);R(x+m[0],T+m[1],2,2,s)})};
// michi parado o sentado: cabeza ancha, dos ojitos y orejas siempre a la vista
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GAT[0],cl=lt(c,.45),co=sh(c,.4),h=o.sit?16:19,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-4,x-d*9,y-10,x-d*7,y-12);
 if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
 R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(!top)EB(x-1,T+10,5,6,o.esp?c:cl);if(o.vin)R(x-4,T+11,9,1,o.vin);
 pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);if(!o.esp){P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0')}EB(x-7,T,15,11,c);R(x-1,T,1,3,co);R(x+1,T,1,2,co);
 const e=x+d*2;if(!o.esp){EB(e-3,T+6,7,4,cl);if(o.zz){R(e-4,T+5,2,1,INK);R(e+3,T+5,2,1,INK)}else if(o.gaf){R(e-5,T+3,4,3,INK);R(e+2,T+3,4,3,INK);R(e-1,T+4,3,1,INK);P(e-4,T+4,o.gaf);P(e+3,T+4,o.gaf)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}P(e,T+6,'#d06a6a')}
 if(o.gor){R(x-3,T-1,7,3,o.gor);R(x-5,T+1,11,2,o.gor);flor(x,T,CR);flor(x-4,T+2,CR);flor(x+4,T+2,CR)}
 if(o.hat){R(x-3,T-4,7,5,o.hat);R(x-3,T,7,1,sh(o.hat,.6));R(x-7,T+1,15,1,o.hat)}
 (o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const cart=(s,x,y,c,f=CR,k=1)=>{const w=tw(s,k)+8,a=rd(x-w/2);R(a-1,y-1,w+2,5*k+8,sh(c,.5));R(a,y,w,5*k+6,c);R(a+1,y+1,w-2,1,lt(c,.3));txt(s,x,y+3,f,k,.5)};
// cacatúa de cresta amarilla, parada (11 px). ab: cresta abierta
const cacat=(x,y,d=1,ab=0)=>{const F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,y-b,w,h,c);F(-3,7,5,6,ZZ);F(-5,3,4,3,'#e4e8f0');F(0,10,4,5,ZZ);F(-3,6,2,4,'#dce0ec');F(4,8,1,3,'#5a5468');P(d>0?x+2:x-2,y-8,INK);F(-1,1,1,1,'#5a5468');F(1,1,1,1,'#5a5468');if(ab){F(-1,13,2,3,AM);F(-3,12,2,2,AM);F(1,12,1,2,AM)}else{F(-2,11,3,2,AM);F(-3,12,1,1,AM)}};
// arenisca: vetas onduladas color miel, tallada por el viento
const VE=['#e6bc82','#dcae72','#e9c48e','#d2a068','#e2b67a','#efd0a0','#c8945e'];
const veta=(x,y)=>{const k=y+rd(4*sin(x*.031)+2*sin(x*.083+1));const b=fl(k/6),r=k-b*6;return r===0?sh(VE[(b*5%7+7)%7],.16):VE[(b*5%7+7)%7]};
const roca=(x0,x1,tf,bf)=>{for(let x=x0;x<x1;x++){const a=rd(tf(x)),b=rd(bf(x));for(let y=a;y<b;y++)P(x,y,veta(x,y));R(x,a,1,2,'#f8deb0')}};
// panal de viento: huecos con sombra arriba y labio claro abajo
const panal=(x,y,w,h,k=0,c='#b8845c')=>{const n=fl(w/8),m=fl(h/6);N(m,j=>N(n,i=>{const u=(i+.5)/n*2-1,v=(j+.5)/m*2-1,l=1-u*u-v*v,f=hs(i+j*9,k);if(l<f*.35-.08)return;const q=3+rd(4*l+f*3),r=2+rd(2.4*l+hs(i+j*5,k+2)*2),a=x+i*8+(j%2)*4+rd(hs(i+j*7,k+1)*3),b=y+j*6+rd(hs(i+j*4,k+3)*2);EB(a,b,q,r,c);if(q>4)EB(a+1,b,q-2,r-1,sh(c,.3));R(a+1,b+r,q-1,1,'#f0d2a0')}))};
const mata=(x,y,r,k,cs=['#4c8468','#649c74','#88b884'])=>N(rd(r*1.6),i=>{const a=hs(i,k)*PI,m=r*Math.sqrt(hs(i,k+1)),X=x+cos(a)*m*1.4,Y=y-sin(a)*m*.8;EB(X-3,Y-2,6,4,cs[min(2,fl(sin(a)*m/r*3.2))])});
// uña de gato: colchón que cuelga con flores fucsia
const carpo=(x,y,w,k=1)=>{N(rd(w*1.1),i=>{const a=x+hs(i,k)*w,l=2+hs(i,k+1)*7;L(a,y,a+hs(i,k+2)*3-1,y+l,i%3?'#6a9c6c':'#4c8460')});N(rd(w/4),i=>flor(x+2+hs(i,k+3)*(w-4),y+hs(i,k+4)*6,i%3?'#e878b0':'#f8b0d0'))};

/* ---------- sendero: el camino Bondi a Coogee, bajo un alero de arenisca y con el mar rompiendo abajo ---------- */
{
const e={w:420,perfil:[[96,26,52,4],[284,-26,48]]},py=x=>-rd(perfilE(e,x)),PL=-26,top=x=>-64-26*sin(clamp((x-262)/80,0,1)*PI/2)-3*sin(x*.11)-2*sin(x*.31);
const LZ=[150,230,290,350];
const cuca=n=>memo('cuca'+n,()=>draw(22,16,()=>{const q=n?1:0;R(3,7,9,6,CR);R(1,6,8,4,'#7a6458');R(3,7,1,1,'#80c8e0');R(5,8,2,1,'#80c8e0');R(0,9,3,4,'#8a7060');EB(8,2-q,9,8,CR);R(9,2-q,7,2,'#a08878');R(12,5-q,4,1,'#6a5450');P(14,5-q,INK);if(n){pg('#4a4450',16,4,22,0,17,5);pg('#d8a080',16,6,21,8,16,7)}else{R(16,5,5,2,'#4a4450');R(16,7,4,1,'#d8a080')}R(6,13,1,2,'#6a5450');R(9,13,1,2,'#6a5450')}));
const trote=n=>memo('trote'+n,()=>draw(48,30,()=>{const b=n%2,x=12,y=28-b;gente(x,y,{d:-1,top:'#f0708c',bot:'#3a4a80',sk:SKINS[3],pelo:'#3a2c38',lar:1,br:n<2?[[-7,9],[5,12]]:[[-5,13],[7,9]]});
 {const m=33;michi(m,28-(1-b),{d:-1,c:GAT[4],top:TU,vin:CR,br:n<2?[[-8,13],[7,11]]:[[-7,10],[8,14]]});R(m-6,9+b,13,2,RJ);R(m-6,9+b,13,1,'#f8a090')}}));
const ola=n=>memo('ola'+n,()=>draw(66,34,()=>{const h=[4,9,17,22,13,6][n];N(31,i=>{const u=i/31,x=i*2,m=max(0,sin(u*PI))*h*(.6+.4*sin(u*9+1));if(m>1)for(let j=0;j<m;j+=2)if(hs(i+j*3,n)>.25+j/m*.45)R(x+hs(i,j)*3,30-j,2,2,j>m*.6?'#e8fafa':ZZ);R(x,30+rd(sin(i*.8+n)),2,2,ZZ)});N(5,i=>R(2+i*12+n*2,33,5,1,'#d0f4f0'))}));
e.fondo=w=>{
 // punta de enfrente: acantilado en capas, casitas, pinos de Norfolk y el senderito
 {const c0='#b8c4cc';for(let x=262;x<w;x++){const a=rd(top(x));for(let y=a;y<-28;y++)P(x,y,mix(veta(x*1.4+30,y*1.3),c0,.42));R(x,a-3,1,4,mix('#7cac80',c0,.3))}
 for(const [x,y,a,b] of [[290,-62,7,13],[312,-74,9,20],[338,-70,6,16],[362,-68,9,18],[384,-60,6,14]])pg(mix('#8c6858',c0,.35),x,y,x+a,y+3,x+a-3,y+b,x-2,y+b-5);
 N(5,i=>{const x=322+i*15,y=rd(top(x+5))-2,c=mix([CR,'#f4c8b0','#e8e4f0','#f8e0b0','#d8e8e4'][i],c0,.2);R(x,y-9,11,10,c);R(x,y-9,2,10,sh(c,.15));pg(mix('#c87860',c0,.25),x-1,y-9,x+12,y-9,x+9,y-13,x+2,y-13);R(x+4,y-6,2,3,'#ffe8b0');R(x+7,y-6,2,3,'#ffe8b0')});
 for(const [x,h] of [[312,24],[348,28],[394,24]]){const y=top(x);R(x,y-h,1,h,mix('#6a6058',c0,.3));N(6,i=>R(x-1-i*.9,y-h+2+i*3.4,3+i*1.8,1,mix('#4c7c6c',c0,.25)))}}
 // ensenada turquesa detrás del arrecife
 for(let x=170;x<w;x++){const y=-47-rd(2*sin(x*.06)+1.5*sin(x*.19));for(let j=y;j<2;j++)P(x,j,mix('#8cdcd8','#48a8b8',clamp((j-y)/40,0,1)));R(x,y-3,1,4,x%7<2?'#8c7468':'#a08470');R(x,y+1,1,2,'#e8fafa');if(x%11<5)P(x,y+6+x%4,'#c8f4ec');if(x%17<8)P(x,y+12+x%5,'#a8e8e0')}
 for(const [x,y,r] of [[300,-30,14],[330,-24,20],[372,-30,16]]){EB(x-r-2,y-3,r*2+4,9,'#e8fafa');EB(x-r,y-5,r*2,9,'#a88468');EB(x-r+2,y-5,r*2-6,5,'#c8a078');N(3,i=>EB(x-r+5+i*6,y-3+i%2*2,3,2,'#7c6458'))}
 // el gran alero de arenisca, que se curva como una ola de piedra
 const T=x=>x<14?-74-x*1.6:-100-18*sin(clamp((x-14)/80,0,1)*PI/2)+(x>110?(x-110)**2*.012:0)+2*sin(x*.2),B=x=>x<34?2:x<62?2-94*sin((x-34)/28*PI/2)**.8:-92+6*sin((x-62)*.05)+(x>120?(x-120)*.12:0);
 for(let x=30;x<140;x++){const y0=-94,y1=py(x)+2;for(let y=y0;y<y1;y++){const u=clamp((x-34)/84,0,1);if(x>(y<-60?102+(-60-y)*1.1:102+(y+60)*.12))continue;P(x,y,mix(veta(x,y+3),'#7c5468',.44-u*.16+(y<-78?.12:0)))}}
 panal(48,-80,54,44,3,'#8c5c54');panal(64,-40,30,22,8,'#8c5c54');
 roca(0,160,T,x=>min(B(x),py(x)+2));
 for(let x=34;x<158;x++){const y=rd(B(x));if(y<-20)R(x,y-3,1,3,sh(veta(x,y),.3))}
 panal(6,-92,40,48,1);panal(70,-112,62,16,5);panal(4,-38,28,30,7);
 for(let x=0;x<152;x++){const y=rd(T(x));R(x,y-2,1,3,x%5<2?'#88b070':'#6c9c68');if(x%6===0)L(x,y,x+hs(x)*4-2,y-4-hs(x,2)*4,'#a8b878')}carpo(96,-110,46,2);carpo(8,-86,18,6);mata(30,-104,9,4);
 // debajo del alero: yoga de mañana y mate de caminantes
 R(58,-1,34,2,'#5c9cb0');R(58,-1,34,1,'#90d0d8');michi(74,-1,{c:GAT[2],zz:1,top:'#a080d8',br:[[-8,3],[8,3]]});gente(46,1,{d:1,top:'#f4c060',bot:'#6a5a78',sho:1,sk:SKINS[0],pelo:'#c87848',hat:CR,br:[[-3,13],[8,10]]});R(54,-11,3,5,TU);R(54,-12,3,1,CR);
 // mirador: baranda, banco con vista y cartel de las ballenas
 const post=(x,q=18)=>{const y=py(x);R(x,y-q,3,q,'#a88468');R(x+2,y-q,1,q,'#80645c');R(x-1,y-q-1,5,2,'#d8bc98')};
 for(let x=152;x<394;x++){const y=py(x);R(x,y-16,1,2,'#c8a480');P(x,y-14,'#8c6c60');P(x,y-10,'#d0d8dc');P(x,y-6,'#d0d8dc')}for(let x=150;x<396;x+=20)post(x);for(const x of LZ){const y=py(x);R(x-1,y-23,5,2,'#6c5c68');R(x,y-21,3,3,'#fff0c0')}
 {const y=PL;for(const x of [236,262])R(x,y-9,2,10,'#6c5c68');gente(242,y-3,{esp:1,sit:1,top:'#88b0d0',pelo:'#e4e0ec'});gente(262,y-3,{esp:1,sit:1,top:'#e8a0a8',pelo:'#d8d0dc',lar:1});michi(252,y-6,{esp:1,sit:1,c:GAT[0]});N(3,i=>{R(232,y-15+i*4,40,3,i?'#b88864':'#d0a078');R(232,y-13+i*4,40,1,'#8c6858')});R(232,y-3,40,2,'#b88864')}
 {const x=304,y=py(304);for(const a of [-13,12])R(x+a,py(x+a)-36,2,36,'#80645c');R(x-18,y-45,37,23,'#6c5c68');R(x-17,y-44,35,21,'#e4ecec');R(x-17,y-44,35,8,'#a8d4e4');R(x-17,y-36,35,13,'#3c80a8');EB(x-9,y-39,18,8,'#48587c');R(x-9,y-34,15,2,'#c8d4dc');pg('#48587c',x+7,y-35,x+13,y-41,x+14,y-34);R(x-6,y-43,1,3,ZZ);P(x-8,y-43,ZZ);P(x-4,y-43,ZZ);P(x-5,y-36,ZZ)}
 // poste indicador y cierre: banksia sobre su peñasco
 R(380,-44,3,44,'#8c6c60');pg('#4c7c68',360,-37,366,-43,391,-43,391,-31,366,-31);tl(CR,2,370,-35,374,-39,378,-39,379,-36,383,-36,387,-39);
 roca(398,w,x=>-52-14*sin((x-398)/22*PI/2)-2*sin(x*.6),()=>2);panal(400,-44,18,34,11);
 {tl('#7c6460',3,410,-62,407,-80,412,-96);tl('#7c6460',2,408,-80,396,-92);const cs=['#4c7c68','#689870','#98b488'];mata(400,-88,14,21,cs);mata(410,-100,11,26,cs);for(const [x,y] of [[390,-94],[402,-104],[414,-94],[398,-86],[410,-112]]){R(x,y-8,4,9,'#f0c860');R(x+3,y-8,1,9,'#c89048');R(x+1,y-9,2,1,'#fff0b0')}
 for(const [x,y,d] of [[386,-98,1],[408,-90,-1]]){EB(x-2,y-5,5,7,'#58b070');R(x-1,y-8,4,4,'#4878c8');P(x+(d>0?2:-1),y-7,INK);R(x+(d>0?3:-2),y-7,1,2,RJ);R(x-1,y-4,4,2,'#f0a050');R(x-(d>0?3:-2),y,2,4,'#58b070')}}
 carpo(400,-60,16,9);aire(168,-120,96,96,'#e8f4f4','14');encima(()=>R(-24,-220,w+48,260,'#e4ecf41c'))};
const madriguera=(x,y,rx,ry)=>{EB(x-rx-2,y-ry-2,rx*2+4,ry*2+4,'#f0cc98');EB(x-rx,y-ry,rx*2,ry*2,'#5c4458');EB(x-rx+3,y-ry+3,rx*2-6,ry*2-6,'#483650')};
const pingui=(x,y,d,z)=>{EB(x-4,y-11,9,11,'#4878a8');EB(x-4+(d>0?2:0),y-8,7,8,ZZ);EB(x-4,y-14,9,8,'#4878a8');R(d>0?x+1:x-3,y-10,4,2,ZZ);z?R(x+d*2-1,y-10,2,1,INK):P(x+d*2,y-10,INK);R(d>0?x+5:x-5,y-10,2,1,'#5a5468');R(x-3,y-1,3,1,'#f0a0a0');R(x+1,y-1,3,1,'#f0a0a0')};
e.piso=(w,h)=>{ // pasarela de tablas, y abajo la arenisca con sus panales y pingüinitos azules (viven en estos acantilados)
 for(let x=0;x<w;x++)for(let y=12;y<h;y++)P(x,y,mix(veta(x+40,y),'#8c6468',.1+clamp(y/150,0,1)*.42));
 for(let x=0;x<w;x+=1)P(x,40+rd(5*sin(x*.05)),'#a87858');
 for(const [x,y,a,b,k] of [[8,26,60,26,1],[88,52,48,30,2],[284,30,66,28,3],[290,66,44,34,4],[250,84,60,34,5],[20,92,70,30,6]])panal(x,y,a,b,k,'#946054');
 R(0,0,w,1,ZZ);R(0,1,w,2,'#f4dcb8');R(0,3,w,5,'#c09470');for(let x=0;x<w;x+=9){R(x,1,1,7,'#8c6858');P(x+4,4,'#8c6858')}R(0,8,w,3,'#8c6858');R(0,11,w,3,'#6c506480');for(let x=14;x<w;x+=42){R(x,8,5,16,'#8c6858');R(x,8,2,16,'#ac8468');R(x-2,22,9,3,'#d8d0c8')}
 madriguera(196,31,34,14);pingui(180,43,1);pingui(195,43,-1);pingui(210,42,-1,1);R(170,43,52,2,'#a07c60');N(9,i=>L(172+i*5,43,170+i*6,40,'#c8b078'));txt('Z',219,24,CR);
 madriguera(376,66,20,11);EB(364,65,22,9,'#c88a58');EB(360,63,12,9,'#c88a58');pg('#c88a58',360,66,360,60,365,64);pg('#c88a58',366,64,371,60,371,66);R(362,67,2,1,INK);R(367,67,2,1,INK);
 {const x=60,y=74;for(const r of [9,6,3])EB(x-r,y-r*.8,r*2,r*1.6,r===6?'#b88c78':'#e4c4a4');for(let i=0;i<7;i++)L(x,y,x+cos(i*.9)*8,y+sin(i*.9)*6,'#a87868')} // caracol fósil
};
e.vivo=(w,t)=>{memo('ja',()=>draw(9,6,()=>txt('JA',0,0,CR)));N(2,u=>memo('gav'+u,()=>draw(9,4,()=>tl(ZZ,1,0,u?0:3,4,u?2:1,8,u?0:3))));N(6,ola);N(4,trote);N(2,cuca);
 const m=t%3.6;D(ola(m<1.8?min(5,fl(m/.3)):0),322,-79);D(ola(((t+1.8)%3.6)<1.8?min(5,fl(((t+1.8)%3.6)/.3)):0),236,-81);
 D(cuca((t%4)<1.6&&fl(t*7)%2?1:0),58,-133);D(cuca(((t+3.4)%4)<1.6&&fl(t*7+1)%2?1:0),82,-134);
 D(trote(fl(t*6)%4),332,-28);
 if((t%4)<1.6)D(memo('ja',()=>draw(9,6,()=>txt('JA',0,0,CR))),82,-141-rd((t%4)*3),CR);
 N(3,i=>{const x=(t*(9+i*3)+i*140)%(w+20)-10,y=-128+i*9+sin(t+i*2)*3;const u=sin(t*4+i)>0?1:0;g.drawImage(memo('gav'+u,()=>draw(9,4,()=>tl(ZZ,1,0,u?0:3,4,u?2:1,8,u?0:3))),rd(x-4),rd(y-2))})};
e.osc=.5;e.lu=[[162,-9,68,28,1],[356,55,40,22,1]];e.halo=[[66,-22,34]];for(const x of LZ){const y=py(x);e.lu.push([x,y-21,3,3]);e.halo.push([x+1,y-19,22])}N(5,i=>{const x=322+i*15,y=rd(top(x+5))-8;e.lu.push([x+4,y,2,3],[x+7,y,2,3]);e.halo.push([x+6,y+1,7])});
e.piezas=[{x:164,f:()=>S(66,[54,2],()=>{ // bloque de arenisca con tarima y caja del salvavidas de costa
 R(1,25,64,29,'#f0b860');for(let y=30;y<54;y+=8)R(1,y,64,1,'#b87434');N(5,i=>R(6+i*13,30+(i%3)*8,1,8,'#b87434'));R(55,25,10,29,'#d09040');N(3,i=>EB(10+i*15,42+(i%2)*4,5,4,'#a8602c'));R(20,33,26,14,'#3a9a68');pg(CREAM,24,40,30,35,30,38,42,38,42,42,30,42,30,45);
 R(24,3,36,18,'#ff5040');R(53,3,7,18,'#c03038');EB(32,4,17,17,CREAM);N(4,i=>{const a=i*PI/2+PI/4;R(40+cos(a)*7-1,12+sin(a)*7-1,4,4,'#ff5040')});EB(37,9,7,7,'#c03038');
 R(0,21,66,4,'#e8a860');R(0,21,66,1,CREAM);R(0,24,66,1,'#a05c30');R(21,0,42,4,AM);R(21,0,42,1,CREAM);R(21,3,42,1,'#c07830')}),pl:[[0,66,33],[21,63,54]]}];
e.obst=[
 {b:'wk',n:2,v:22,fps:5,hb:[20,9],x:52,f:i=>memo('lag'+i,()=>S(29,12,()=>{const c='#ffa838';pg(c,19,4,28,7+i,19,9);EB(4,2,18,8,c);N(4,j=>R(8+j*4,2,2,6,'#a04c20'));EB(1,1,9,8,c);R(4,1,4,2,'#ffd070');P(4,3,INK);P(4,4,INK);R(1-i,6,4,2,'#2f70ff');P(0,7-i,'#2f70ff');R(7-i,9,3,3,'#d07820');R(16+i,9,3,3,'#d07820');R(8,8,10,1,'#ffe0a0')}))},
 {b:'st',x:256,f:()=>memo('mochi',()=>S(14,15,()=>{R(2,2,10,13,'#f0402c');R(9,2,3,13,'#b82430');EB(2,0,10,6,'#ff7a50');R(5,0,4,1,CREAM);R(3,8,7,6,'#ffc83c');R(3,8,7,1,'#fff0b0');R(6,10,1,2,'#b86a20');R(0,6,2,7,'#30b0e0');R(0,5,2,1,CREAM);R(12,5,2,8,'#30b060')}))},
 {b:'fl',n:2,v:52,fps:7,y:[8,9],amp:1,x:376,f:i=>memo('lori'+i,()=>S(21,13,()=>{pg('#30c050',13,6,21,8,13,9);EB(4,4,11,6,'#30c050');EB(5,6,7,4,'#ff7a28');EB(1,2,8,7,'#3060f0');R(0,5,2,3,'#ff3030');P(3,4,CREAM);P(3,5,INK);pg(i?'#20a040':'#28b848',...(i?[7,6,14,6,16,13,10,12]:[7,5,14,5,17,-1,11,0]));R(8,i?7:4,5,1,'#ffe040')}))}];
viste('sendero',e);
}

/* ---------- piletas: baños de mar tallados en la roca, con casillas de madera sobre pilotes (como las de Coogee) y la ola que salta el murete ---------- */
{
const e={w:420},X0=160,X1=398,YF=-58,GO=['#f078a8','#ffd048','#58c0d0','#f4f0ff'];
const nada=(k,n)=>memo('nada'+k+n,()=>draw(34,16,()=>{const s=SKINS[[1,3,0][k]];if(k===2){EB(15,3,11,9,GAT[0]);pg(GAT[0],15,7,16,0,20,4);pg(GAT[0],21,4,25,0,26,7);R(17,2,7,3,GO[2]);flor(20,3,CR);P(18,7,INK);P(23,7,INK)}else{EB(17,4,7,7,s);R(17,3,7,4,GO[k]);R(18,2,5,1,GO[k]);flor(20,4,CR);P(23,8,INK)}
 const c=k===2?GAT[0]:s;if(n%2){tl(c,2,16,9,21,1,26,3)}else tl(c,2,16,10,25,9,28,11);R(4,9,12,3,k===2?GAT[0]:GO[(k+1)%4]);R(0,11,32,1,'#e8fafa');R(2+n%2*2,12,26,1,'#a8ecec');if(n%2)N(3,i=>P(1+i*2,8-i%2*2,ZZ));else N(3,i=>P(2+i*2,7+i%2*2,ZZ));R(0,13,34,3,'#58b8c480')}));
const ducha=n=>memo('ducha'+n,()=>draw(24,40,()=>{michi(12,39,{c:GAT[3],zz:1,gor:GO[0],br:n?[[-7,2],[7,6]]:[[-7,6],[7,2]]});N(9,i=>R(5+i*1.8,4+((i*7+n*5)%13),1,4,'#c8f0f8'));N(6,i=>P(3+i*4,36+(i+n)%3,'#e8fafa'))}));
const entra=n=>memo('entra'+n,()=>draw(120,46,()=>{const h=[2,8,17,13,6,2][n],c=[0,0,5,13,16,8][n];N(56,i=>{const u=i/56,q=sin(u*PI),m=q*h*(.7+.3*sin(u*13));for(let j=0;j<m;j+=2)if(hs(i+j*3,n)>.12+j/h*.5)R(4+i*2+hs(i,j)*2,24-j,3,2,j>m*.55?'#dcf4f8':ZZ);if(c&&hs(i,7)>.35)R(4+i*2,26,2,q*c*(.5+hs(i,8)*.6),i%3?'#f4fdfd':'#c0ecf0');if(n>2&&q>.3)R(3+i*2,26+q*c+hs(i,n)*4,4,2,'#e8fafacc')});R(6,25,108,2,ZZ)}));
const pulpo=n=>memo('pulpo'+n,()=>draw(30,20,()=>{const c='#e0785c';EB(9,1,12,12,c);EB(11,2,5,4,'#f4a488');for(let i=0;i<5;i++)tl(c,2,10+i*2.4,11,4+i*5.4,15+(i+n)%2*2,2+i*6.4,17-(i+n)%2*3);R(11,7,3,n>1?1:4,CR);R(17,7,3,n>1?1:4,CR);if(n<2){R(12+n,8,1,2,INK);R(18+n,8,1,2,INK)}}));
e.fondo=w=>{
 // la barranca detrás de los pilotes
 roca(0,158,x=>x<122?-60-3*sin(x*.09):-54+(x-122)*1.2,()=>2);encima(()=>R(-24,-66,184,70,'#6a507060'));panal(2,-50,46,34,21,'#8c6460');
 // casillas: tablas crema, puertas de colores y techo de chapa
 {const y=-60;R(0,y-38,124,38,'#f4e4c4');for(let j=-36;j<0;j+=4)R(0,y+j,124,1,'#dcc4a8');R(119,y-38,5,38,'#d0b8a8');pg('#8cb0b4',-2,y-38,2,y-49,122,y-49,128,y-38);for(let i=0;i<21;i++)L(2+i*6,y-48,i*6.2,y-39,i%2?'#a8c8c8':'#74989c');R(-2,y-38,130,2,ZZ);R(-2,y-36,130,1,'#a89090');
 for(const [i,c] of [[0,CB],[1,AM],[2,TU],[3,'#f0887c']]){const x=6+i*30;R(x-1,y-29,15,29,ZZ);R(x,y-28,13,28,sh(c,.12));for(let j=2;j<13;j+=3)R(x+j,y-28,1,28,sh(c,.3));R(x+10,y-14,2,2,ZZ);R(x+3,y-24,7,1,sh(c,.4));if(i<3)R(x+18,y-24,9,8,'#6c94a8'),R(x+18,y-20,9,1,ZZ),R(x+22,y-24,1,8,ZZ),R(x+17,y-16,11,1,ZZ)}
 EB(56,y-64,16,16,ZZ);EB(58,y-62,12,12,'#d4e8ec');EB(59,y-61,10,10,ZZ);L(64,y-56,64,y-60,INK);L(64,y-56,67,y-55,INK);R(61,y-49,7,3,ZZ)}
 // en la terraza: vecinas de gorro floreado y una siesta
 gente(28,-60,{top:'#3a6cb0',bot:SKINS[1],gor:GO[0],d:1,br:[[-5,12],[6,9]]});gente(54,-60,{top:'#d85878',bot:SKINS[3],sk:SKINS[3],gor:GO[1],d:-1,br:[[-7,4],[5,12]]});gente(106,-60,{top:'#f8f0e0',fal:'#58b0b8',sk:SKINS[2],pelo:'#e0dce8',lar:1,d:1,br:[[-4,10],[7,10]]});michi(84,-60,{sit:1,c:GAT[4],d:1,gaf:TU,gor:GO[3]});
 R(0,-60,150,4,'#d8b080');R(0,-60,150,1,'#fff0d0');R(0,-56,150,2,'#94706c');for(let x=0;x<150;x+=6)R(x,-59,1,3,'#b08868');
 for(const [a,b] of [[0,118]]){R(a,-75,b,1,ZZ);R(a,-67,b,1,ZZ);for(let x=a+2;x<b;x+=12)R(x,-75,2,15,ZZ)}
 for(const x of [2,42,82,120]){R(x,-54,5,55,'#c8a07c');R(x+3,-54,2,55,'#94706c');R(x-1,-2,7,3,'#e4dcd8');if(x<120){L(x+5,-52,x+38,-6,'#a88470',2);L(x+38,-52,x+5,-6,'#b8947c',2)}}
 // ducha y toallas
 R(13,-46,2,46,'#d8dce8');R(13,-46,14,2,'#d8dce8');EB(20,-46,10,5,'#e8ecf4');
 // graderío blanco que baja de la terraza a la pileta
 for(let i=0;i<9;i++){const x=122+i*4.4,y=-54+i*6;R(x,y,42-i*4.4,7,i%2?'#ece4e0':'#f8f0e8');R(x,y,42-i*4.4,1,ZZ);R(x,y+5,42-i*4.4,2,'#c8bcc8')}tl('#5c9cb0',2,124,-72,158,-24,158,-4);for(const [x,y] of [[124,-56],[141,-32],[157,-6]])R(x,y-16,2,18,'#5c9cb0');
 // afuera: rocas negras con espuma
 for(const [x,r,q] of [[176,16,8],[214,22,12],[262,14,6],[318,24,13],[372,20,9]]){EB(x-r,YF-q-2,r*2,q*2+6,'#8a6c68');EB(x-r+3,YF-q-1,r*1.3,q,'#b08c78');for(let i=0;i<r;i+=3)R(x-r+i*2,YF-7+hs(i,x)*3,4,3,'#e8fafa')}
 // la pileta: agua en franjas, damero de luz, murete y andariveles
 for(let y=YF;y<-4;y++)R(X0,y,X1-X0,1,mix('#48aac0','#90e4dc',(y-YF)/54));N(120,i=>{const y=YF+6+hs(i,1)*44,x=X0+4+hs(i,2)*(X1-X0-18);R(x,y,4+hs(i,3)*9,1,i%3?'#b8f4ec70':'#3a94b060')});
 for(const x of [204,254,304,354])for(let y=YF+8;y<-6;y++)R(x+rd(1.4*sin(y*.7)),y,5,1,'#2c7ca840');
 for(const [y,c] of [[-46,RJ],[-32,CB],[-18,AM]]){for(let x=X0+2;x<X1-2;x+=4){const q=y+rd(.8*sin(x*.13));R(x,q,3,2,(x>>3)%4<1?c:ZZ);R(x,q+2,3,1,'#3a94b080')}}
 R(X0-4,YF-7,X1-X0+6,8,'#e8dcd4');R(X0-4,YF-7,X1-X0+6,2,ZZ);R(X0-4,YF,X1-X0+6,2,'#a08c98');for(let x=X0;x<X1;x+=22){R(x+9,YF-5,1,6,'#c0acb0');R(x,YF-17,2,11,ZZ);if(x+22<X1)tl('#d8dce8',1,x+1,YF-15,x+11,YF-11,x+22,YF-15)}for(let x=X0;x<X1;x+=3)if(hs(x)>.5)R(x,YF+1,2,2+hs(x,2)*3,'#6c9c78');
 // en el murete: cormorán secándose y una charla con los pies en el agua
 {const x=192,y=YF-7;pg('#5a5474',x-9,y-9,x,y-11,x+9,y-9,x+7,y-3,x+3,y-7,x-3,y-7,x-7,y-3);R(x-2,y-11,5,9,'#48445f');R(x-1,y-8,3,6,ZZ);R(x-1,y-15,3,5,'#48445f');R(x+2,y-14,4,1,AM);P(x+1,y-14,ZZ);R(x-1,y-2,1,2,AM);R(x+1,y-2,1,2,AM)}
 gente(362,YF-3,{sit:1,sho:1,top:'#f0a040',bot:'#d85878',sk:SKINS[4],gor:GO[2]});michi(378,YF-5,{sit:1,d:-1,c:GAT[2],gor:GO[1],br:[[-8,8],[6,11]]});
 // borde de acá, escaleras de hierro
 R(X0-6,-6,X1-X0+12,7,'#f4ece4');R(X0-6,-6,X1-X0+12,1,ZZ);R(X0-6,-3,X1-X0+12,2,'#5c9cc0');for(let x=X0;x<X1;x+=12)R(x,-3,1,2,'#d8e8ec');
 for(const x of [180,340])for(const a of [0,11]){tl('#e8ecf4',2,x+a,0,x+a,-15,x+a+3,-18,x+a+5,-14,x+a+5,-6);R(x+a+1,-14,1,14,'#98a4bc')}
 // cierre: roca con estrella y la bandera de los salvavidas
 roca(X1-2,w,x=>-26-10*sin((x-X1)/24*PI)-2*sin(x*.8),()=>2);panal(400,-22,18,18,24);R(409,-92,3,66,ZZ);R(411,-92,1,66,'#b8b0c4');for(let i=0;i<14;i++){const q=rd(1.6*sin(i*.6));R(395+i,-91+q,1,8,'#e85a4a');R(395+i,-83+q,1,8,AM)}
 aire(56,-60,66,58,'#e8f0f0','18');encima(()=>R(-24,-220,w+48,260,'#e4f0f41c'))};
e.piso=(w,h)=>{ // la poza en corte: agua, roca con algas, erizos y un dragón de mar
 for(let y=0;y<h;y++)R(0,y,w,1,mix('#58c0c8','#2c5c98',clamp(y/115,0,1)));for(let i=0;i<8;i++)pg('#c0f4ec1c',24+i*52,12,40+i*52,12,14+i*52,h,-10+i*52,h);
 const f=x=>74+7*sin(x*.034+1)+4*sin(x*.09);for(let x=0;x<w;x++){const y=rd(f(x));for(let j=y;j<h;j++)P(x,j,mix(veta(x,j),'#48587c',.34+clamp((j-y)/90,0,1)*.3));R(x,y,1,2,'#d0d4b0')}
 for(const [x,a,b] of [[0,34,46],[132,50,58],[386,34,50]])for(let i=0;i<a;i++){const q=b*(.55+.45*sin(i/a*PI))+3*sin(i*.7);for(let j=12;j<12+q;j++)P(x+i,j,mix(veta(x+i,j),'#48587c',.24));R(x+i,12+q,1,2,'#5c5478')}
 EB(140,17,36,24,'#d8bc94');EB(142,19,32,20,'#3a3458');EB(146,33,24,5,'#544868');N(5,i=>EB(143+i*7,35+i%2*2,4,3,['#f4d8c8','#e8a8b0',ZZ][i%3]));
 N(44,i=>{const x=hs(i,1)*w,y=f(x),l=8+hs(i,2)*18;tl(['#4c8c78','#a88c50','#6cac84'][i%3],2,x,y+1,x+2,y-l*.5,x-1+i%4,y-l)});
 for(const [x,c] of [[56,'#5a4478'],[72,'#6c4c84'],[226,'#5a4478'],[330,'#6c4c84'],[346,'#5a4478']]){const y=f(x)-3;N(9,i=>L(x,y,x+cos(i/8*PI)*6,y-sin(i/8*PI)*6,c));EB(x-3,y-3,7,6,sh(c,.3))}
 for(const [x,y,c] of [[108,68,RJ],[272,72,'#f0a050'],[24,40,'#f0a050'],[402,42,RJ]]){N(5,i=>L(x,y,x+cos(i*1.257-1.57)*5,y+sin(i*1.257-1.57)*5,c,2));P(x,y,CR)}
 const pz=(x,y,c,d)=>{EB(x-4,y-2,8,5,c);pg(c,x-d*3,y,x-d*7,y-3,x-d*7,y+3);P(x+d*2,y-1,INK);R(x-1,y-2,1,4,lt(c,.55))};
 for(const [x,y,c,d] of [[214,24,AM,1],[226,30,AM,1],[219,37,AM,1],[300,26,'#58a8f0',-1],[312,33,'#58a8f0',-1],[92,34,'#f08898',1],[352,58,AM,-1]])pz(x,y,c,d);
 // dragón de mar común: vive en estas aguas
 {const x=254,y=46,c='#e08850';tl(c,4,x-10,y+8,x-3,y+3,x+6,y+2,x+11,y-4);EB(x+8,y-8,8,7,c);R(x+15,y-5,7,2,c);R(x+20,y-6,2,4,c);tl(c,2,x-10,y+8,x-18,y+6,x-22,y+9);P(x+12,y-5,INK);for(const [a,b,q,s] of [[-8,8,-11,14],[2,3,4,10],[4,1,1,-5],[-16,6,-18,1]]){L(x+a,y+b,x+q,y+s,'#a0704c');R(x+q-1,y+s,3,3,'#a8b060')}N(5,i=>P(x-7+i*3,y+5-i,'#f8e070'))}
 R(0,0,w,1,ZZ);R(0,1,w,2,CR);R(0,3,w,7,'#dccfc8');for(let x=0;x<w;x+=20){R(x,3,1,7,'#b8a4a8');R(x+3,5,5,1,'#c8b8b8')}R(0,10,w,2,'#a08c98');for(let x=0;x<w;x++)if((x+fl(3*sin(x)))%5)P(x,13,'#d8fff4')};
e.vivo=(w,t)=>{N(6,entra);N(12,i=>{const k=i%3,n=i%2;memo('nd'+k+(i>5?1:0)+n,()=>i>5?flipX(nada(k,n)):nada(k,n))});N(2,n=>{ducha(n);N(3,k=>nada(k,n))});N(3,pulpo);
 const m=t%4.2;D(entra(m<2.1?min(5,fl(m/.35)):0),196,-88);D(entra(((t+2.4)%4.2)<2.1?min(5,fl(((t+2.4)%4.2)/.35)):0),268,-88);
 N(3,k=>{const L0=190,p=(t*(13+k*3)+k*70)%(L0*2),v=p>L0,x=164+(v?L0*2-p:p),y=[-41,-27,-15][k]-9,c=memo('nd'+k+(v?1:0)+fl(t*3+k)%2,()=>v?flipX(nada(k,fl(t*3+k)%2)):nada(k,fl(t*3+k)%2));D(c,x,y)});
 D(ducha(fl(t*5)%2),12,-39);const o=t%3.4;D(pulpo(o>3.1?2:o<1.6?0:1),143,19);
 N(5,i=>{const q=(t*.35+i/5)%1;P(168+i%2*3+sin(q*9+i)*2,40-q*26,'#e0fff8');P(300+i*3,70-q*52,'#c8f4f0')})};
e.lu=[[0,-108,124,48],[160,-58,238,52],[24,-84,9,8],[54,-84,9,8],[84,-84,9,8],[56,-124,16,16,1]];e.halo=[[28,-80,16],[58,-80,16],[88,-80,16],[210,-22,22,'#80f0e8'],[280,-26,26,'#80f0e8'],[350,-22,22,'#80f0e8']];
e.piezas=[{x:54,f:()=>S(66,[52,2],()=>{ // banco con cubículos de toallas y pila de tablas de nado
 R(1,24,64,28,'#2f74dc');R(56,24,9,28,'#1c4ca0');R(4,28,51,20,'#1c3a78');N(4,i=>{const x=5+i*13,c=['#ff6a8a',AM,'#40d8c0','#ff9a40'][i];R(x,29,11,18,'#28509c');EB(x+1,33,9,7,c);EB(x+3,35,5,3,sh(c,.35));EB(x+1,40,9,7,ZZ);EB(x+3,42,5,3,'#a8b4d8')});R(3,52,6,2,'#1c3a78');R(56,52,6,2,'#1c3a78');
 N(4,i=>{const y=3+i*4.4,c=['#ff5a7a','#40d8c0','#ff9a40','#a878f0'][i],q=i%2*2;R(17+q,y,36,4,c);R(17+q,y+3,36,1,sh(c,.4));R(20+q,y+1,8,1,lt(c,.5))});
 R(0,20,66,4,'#f0d8a0');R(0,20,66,1,CREAM);R(0,23,66,1,'#b08048');R(15,0,42,4,AM);R(15,0,42,1,CREAM);R(15,3,42,1,'#c07830')}),pl:[[0,66,34],[15,57,54]]}];
e.obst=[
 {b:'wk',n:2,v:22,fps:5,hb:[15,12],x:150,f:i=>memo('ermi'+i,()=>S(20,16,()=>{const c='#ff70a0';EB(5,1,14,13,c);tl('#c02c68',1,17,9,15,3,9,3,8,8,12,10,13,7);pg(c,14,1,19,-1,17,6);R(8,2,4,1,'#ffd0e0');R(0,8,7,6,'#ff7a28');R(1,5,1,3,'#ff7a28');R(4,5,1,3,'#ff7a28');P(1,4,INK);P(4,4,INK);EB(-1,10+i,5,4,'#ffb050');for(const a of [4,8,12])R(a+(i?1:0),13,2,3,'#d85010')}))},
 {b:'st',x:200,f:()=>memo('aletas',()=>S(18,16,()=>{for(const [x,c,d] of [[0,'#ffd020','#d08a00'],[9,'#ffd020','#d08a00']]){pg(c,x,0,x+8,0,x+6,10,x+2,10);R(x+2,1,1,8,d);R(x+5,1,1,8,d);R(x+1,9,7,6,'#2060e0');R(x+2,11,5,2,'#10204c')}R(0,15,17,1,'#10307c')}))},
 {b:'hg',x:268,y:[7,7],hb:[15,9],f:()=>memo('neo',()=>S(22,82,()=>{const n='#ff4a8a',a='#20c8d0';R(10,3,2,52,'#e8b040');EB(8,0,6,6,AM);tl('#e8b040',2,4,59,11,54,18,59);R(5,58,12,14,n);R(9,58,4,3,'#a01850');R(1,58,4,10,a);R(17,58,4,10,a);R(5,65,12,2,CREAM);R(5,72,5,10,a);R(12,72,5,10,a);R(10,61,1,9,'#a01850');R(15,60,2,12,'#c82868')}))}];
// tabla de surf que sube y baja con la ola
e.cruce={t:'sube',n:2,f:w=>S(w,17,()=>{
 // tabla: punta levantada adelante, cola roma y quilla; debajo, la espuma que la empuja
 for(let x=2;x<w-2;x++){const y=11+rd(2.4*Math.abs(sin(x*.42))),q=min(1,(x-1)/7,(w-2-x)/7),l=rd((y-8)*q);R(x,6,1,l+2,ZZ);R(x,6,1,2,'#48bccc');if(x%5<2)R(x,8,1,max(0,l-2),'#8ce0e4')}
 for(let x=0;x<w;x++){const u=x/w,q=u>.68?rd(7-6*((u-.68)/.32)**2):u<.12?rd(3+u*34):7;R(x,1,1,q,u<.16?'#28b8c8':u<.21?ZZ:u<.62?'#ffd048':u<.67?ZZ:'#ff5a4a');P(x,q,'#a84c30')}
 R(w*.27,3,w*.28,2,'#ff5a4a');R(0,0,w,1,CREAM)})};
viste('piletas',e);
}

/* ---------- terrazas: Paddington cuesta arriba; hierro calado, jacarandá en flor y las cacatúas que aprendieron a abrir los tachos ---------- */
{
const e={w:400,perfil:[[118,15,30,4],[276,15,30,4]]},py=x=>-rd(perfilE(e,x)),Y1=-15,Y2=-30,HI='#f4f0ec';
// encaje de hierro: baranda y puntilla
const encaje=(x,y,w,h,c)=>{R(x,y,w,1,c);R(x,y+h-1,w,1,c);for(let i=0;i<w;i++)for(let j=1;j<h-1;j++){const u=i%6,v=j%6;if(u===0||(u+v)%6===0||(u-v+6)%6===0)P(x+i,y+j,c)}for(let i=3;i<w;i+=6)R(x+i-1,y+(h>>1)-1,3,2,c)};
const puntilla=(x,y,w,c)=>{R(x,y,w,1,c);R(x,y+2,w,1,c);for(let i=0;i<w;i++){if(i%2)P(x+i,y+1,c);const q=i%8;if(q<7)R(x+i,y+3,1,[1,2,1,3,1,2,1][q],c)}};
// casa en terraza: x, piso, ancho, pared, {t: techo a rayas, p: puerta, luz, tienda}
const casa=(x,y,w,c,o={})=>{const h=o.h||HI,s=sh(c,.32),T=y-88;
 // chimenea con sus caños de barro
 R(x+w-15,T-24,11,26,sh('#c88a74',.1));R(x+w-16,T-24,13,3,'#e0a890');for(const q of [0,6])R(x+w-14+q,T-30,4,6,'#d88860');
 R(x,T-10,w,98,c);
 // parapeto con frontis, concha y copones
 R(x,T-11,w,3,CR);R(x,T-8,w,1,s);N(fl((w-8)/5),i=>R(x+5+i*5,T-6,3,4,lt(c,.4)));R(x,T-1,w,2,CR);R(x,T+1,w,1,s);{const m=x+(w>>1);pg(CR,m-13,T-11,m-9,T-16,m-5,T-20,m+5,T-20,m+9,T-16,m+13,T-11);EB(m-6,T-18,12,10,lt(c,.15));N(5,i=>L(m,T-10,m-5+i*2.5,T-17+abs(i-2),CR))}for(const q of [x+1,x+w-5]){R(q,T-14,4,3,CR);EB(q-1,T-19,6,5,CR);R(q+1,T-21,2,2,CR)}
 // galería de arriba: techo curvo de chapa a rayas, puertaventanas
 R(x+2,T+14,w-4,34,s);for(const [q,l] of [[x+7,o.luz&1],[x+w-19,o.luz&2]]){R(q,T+20,12,27,CR);R(q+1,T+21,10,25,l?LU:'#6484a0');R(q+5,T+21,2,25,CR);R(q+1,T+29,10,1,CR);R(q+1,T+38,10,1,CR);if(!l){R(q+1,T+21,3,2,'#a8c8d8');P(q+8,T+31,'#a8c8d8')}else R(q+1,T+21,2,24,'#f0b8a0')}
 if(o.arriba)o.arriba(T+48);
 for(let i=0;i<w-2;i++)for(let j=0;j<13;j++){const k=(i>>2)%2;P(x+1+i,T+3+j,mix(k?o.t||'#7ca898':CR,'#5a5490',j<2?0:j>9?.3:.08))}R(x+1,T+15,w-2,1,sh(o.t||'#7ca898',.5));
 puntilla(x+3,T+16,w-6,h);for(const q of [x+3,x+w-5])R(q,T+16,2,72,h);
 encaje(x+3,T+38,w-6,10,h);R(x,T+48,w,3,CR);R(x,T+51,w,1,sh(c,.5));
 // planta baja
 R(x+2,T+52,w-4,36,sh(c,.18));R(x+2,T+52,w-4,5,s);if(o.tienda)o.tienda(T+88);else{const d=x+7;R(d-1,T+57,13,31,CR);R(d,T+58,11,5,LU);R(d,T+64,11,24,o.p||'#a03c50');for(const [a,b] of [[1,2],[6,2],[1,13],[6,13]])R(d+a,T+64+b,4,8,sh(o.p||'#a03c50',.3));P(d+9,T+76,AM);const v=x+w-22;R(v-1,T+60,16,21,CR);R(v,T+61,14,19,o.luz&4?LU:'#6484a0');R(v+6,T+61,2,19,CR);R(v,T+70,14,1,CR);if(!(o.luz&4)){pg('#a8c8d8',v,T+61,v+5,T+61,v,T+66)}R(v-2,T+81,18,2,CR);
  puntilla(x+3,T+52,w-6,h);
  // rejita de la calle, con canteros
  mata(x+w-14,y-3,9,x,['#4c7c68','#689c74','#90b884']);N(5,i=>flor(x+w-24+i*4,y-7-hs(i,x)*5,o.f||'#f088a0'));R(x+20,y-3,w-20,3,'#d8b08c');for(let i=20;i<w-1;i+=3){R(x+i,y-13,1,11,'#4c6070');P(x+i,y-14,'#c8b070')}R(x+20,y-11,w-20,1,'#4c6070');R(x+20,y-5,w-20,1,'#4c6070');R(x+6,y-2,13,2,CR)}
 // medianera que asoma entre casa y casa
 for(const q of [x,x+w-2]){R(q,T-10,2,98,lt(c,.35));}R(x+w-1,T-10,1,98,s)};
const jaca=(x,y,h,r,k)=>{tl('#7c6474',5,x,y+1,x+1,y-h*.45,x-3,y-h*.7);tl('#7c6474',3,x+1,y-h*.45,x+r*.5,y-h*.85);tl('#7c6474',3,x-1,y-h*.5,x-r*.55,y-h*.9);tl('#a08890',1,x-2,y,x-1,y-h*.45);
 const cs=[['#7c60b8',0],['#9878d0',1],['#b498e4',2],['#d0b8f4',3]];for(const [c,l] of cs)N(rd(r*(2.3-l*.35)),i=>{const a=hs(i,k+l)*2*PI,m=Math.sqrt(hs(i,k+l+9)),X=x+cos(a)*m*r*(1.15-l*.06),Y=y-h-l*3+sin(a)*m*r*.5-l,w=(l<2?10:6)-hs(i,l)*3;EB(X-w/2,Y-w*.3,w,w*.6,c)});N(rd(r*.5),i=>{const X=x+(hs(i,k+30)-.5)*r*2,Y=y-h+r*.32+hs(i,k+31)*6;R(X,Y,2,3+hs(i,k)*3,'#9878d0');P(X,Y+4,'#c8b0f0')})};
const tacho=(x,y,c)=>{R(x-6,y-17,12,15,'#4c7c70');R(x+3,y-17,3,15,'#38605c');pg('#4c7c70',x-6,y-17,x+6,y-17,x+5,y-1,x-5,y-1);R(x+2,y-16,2,14,'#38605c');EB(x+1,y-4,5,5,'#48405c');R(x-5,y-1,3,1,'#38605c');if(c){R(x-7,y-20,14,3,c);R(x-7,y-20,14,1,lt(c,.4))}};
const abre=n=>memo('abre'+n,()=>draw(36,36,()=>{const y=34,x=16;if(n===0){R(x-7,y-20,14,3,RJ);R(x-7,y-20,14,1,lt(RJ,.4));cacat(x-3,y-20,1,0)}else{const a=n===1?6:14;tl(RJ,3,x+6,y-18,x+6-(n===1?12:4),y-18-a);R(x-5,y-19,9,2,'#38405c');cacat(x-8,y-18,1,1);if(n===3){R(x-1,y-22,5,3,'#f0d068');R(x+1,y-24,2,2,'#f0d068')}}}));
const correo=n=>memo('correo'+n,()=>draw(46,34,()=>{const c='#e85a4a',y=32;for(const a of [8,33]){EB(a-7,y-13,14,14,'#5a5470');EB(a-5,y-11,10,10,'#ccdce0');P(a,y-6,'#5a5470');for(let i=0;i<4;i++){const q=i*PI/4+n*.4;L(a-cos(q)*4,y-6-sin(q)*4,a+cos(q)*4,y-6+sin(q)*4,'#98a4b8')}}tl(c,2,8,y-6,16,y-15,28,y-15,20,y-6,8,y-6);L(28,y-15,33,y-6,c,2);L(20,y-6,16,y-17,c,2);L(28,y-15,29,y-20,'#5a5470');R(27,y-21,6,2,'#5a5470');R(13,y-18,7,2,'#5a5470');
 R(31,y-20,11,8,'#f0c040');R(31,y-20,11,2,CR);R(33,y-23,6,3,ZZ);
 const s=SKINS[2];L(16,y-17,21,y-11+n,'#3a4a78',3);L(21,y-11+n,20,y-6+n*2,s,2);pg('#b8e048',14,y-18,16,y-27,22,y-27,21,y-17);R(14,y-22,8,2,ZZ);L(20,y-25,28,y-21,s,2);EB(16,y-34,8,8,s);P(20,y-30,INK);P(23,y-30,INK);R(15,y-35,9,3,'#3a78c0');R(22,y-33,4,1,'#3a78c0')}));
const riega=n=>memo('riega'+n,()=>draw(28,24,()=>{michi(10,23,{c:GAT[1],top:'#f4c060',br:[[8,10],[9,12]]});R(17,9,6,6,'#58b0b8');L(23,12,26,9,'#58b0b8');N(3,i=>P(26,11+i*3+n,'#c8f0f8'))}));
e.fondo=w=>{
 // fondos de las casas de atrás y otro jacarandá que asoma por la callecita
 {const c0='#c8c4d8';for(const [x,y,a,c] of [[90,-72,36,'#e8c8b0'],[126,-84,30,'#c8d8d0'],[238,-96,34,'#e8c4c4'],[270,-108,40,'#d8d0b0']]){const k=mix(c,c0,.45);R(x,y,a,-y,k);pg(mix('#a86c68',c0,.4),x-2,y,x+a+2,y,x+a-6,y-9,x+6,y-9);for(let i=6;i<a-6;i+=11)for(const q of [8,30])R(x+i,y+q,6,10,mix('#7494b0',c0,.3))}}
 jaca(276,-26,66,28,60);
 casa(0,0,46,'#f0b8b4',{t:'#d88890',p:'#3c7890',luz:2,f:'#f8d070',arriba:y=>gente(16,y,{d:1,top:TU,sk:SKINS[4],pelo:'#4a3038',lar:1,br:[[-4,11],[9,8]]})});
 casa(46,0,46,'#a8d4c4',{t:'#589c90',p:'#d8a030',luz:4,arriba:y=>{michi(80,y-1,{sit:1,c:GAT[0],zz:1})}});
 // muro del jardín en la escalinata
 for(let x=92;x<150;x++){const y=py(x);for(let j=y-19;j<y+2;j++)P(x,j,veta(x,j*1.6));R(x,y-21,1,3,'#f8e4c0');if(x%9===0)R(x,y-18,1,18,'#c0906c')}
 casa(150,Y1,46,'#f4d8a0',{t:'#d09850',p:'#4c5c98',luz:1,f:'#e080c0',arriba:y=>{gente(166,y,{d:1,top:'#f0f0f8',sk:SKINS[0],pelo:'#e0dce8',br:[[7,9],[9,9]]});R(172,y-13,8,6,ZZ);R(172,y-11,8,1,'#a8a0b8')}});
 casa(196,Y1,46,'#b8c8ec',{t:'#6484b8',p:'#b04858',luz:6,arriba:y=>{for(const [x,c] of [[204,'#f088a0'],[214,AM],[226,TU]]){R(x,y-9,6,8,c);R(x,y-9,6,1,ZZ)}}});
 // la callecita: muro de arenisca, farol y buganvilla
 for(let x=242;x<308;x++){const y=py(x);for(let j=y-25;j<y+2;j++)P(x,j,mix(veta(x,j*1.6),'#8878a0',.14));R(x,y-27,1,3,'#f8e4c0');if(x%11===0)R(x,y-24,1,24,'#c0906c')}for(let x=290;x<308;x+=3)mata(x,py(x)-24,7,x,['#b85890','#e078b0','#f8a8d0']);
 casa(308,Y2,46,'#d4b8e4',{t:'#9478b8',p:'#3a7a68',luz:3,f:AM});
 // librería de la esquina
 casa(354,Y2,46,'#f8e8d0',{t:'#c86860',luz:1,arriba:y=>{michi(388,y,{sit:1,d:-1,c:GAT[2],br:[[-7,10],[-3,11]]});pg('#3c7890',378,y-9,382,y-7,386,y-9,386,y-4,382,y-2,378,y-4)},tienda:y=>{R(358,y-24,25,22,'#3c6858');R(360,y-22,21,18,LU);for(const q of [0,8])N(7,i=>{const l=4+rd(hs(i,q)*3);R(361+i*3,y-12+q-l,2,l,['#d85858','#3c78b0','#e8a838','#6c9c68','#8c60a8'][(i+q)%5])});R(360,y-12,21,1,'#a87858');R(360,y-4,21,1,'#a87858');R(386,y-27,11,27,'#3c6858');R(388,y-25,7,16,LU);R(388,y-7,7,5,'#588878');N(6,i=>pg(i%2?CR:'#3c7868',355+i*7.4,y-27,362.4+i*7.4,y-27,362.4+i*7.4,y-20,354+i*7.4,y-20));R(360,y-39,34,12,'#285848');R(361,y-38,32,10,'#3c7868');R(361,y-38,32,1,'#78a898');pg(CR,368,y-36,376,y-34,376,y-29,368,y-31);pg(CR,386,y-36,378,y-34,378,y-29,386,y-31);for(const q of [-34,-32]){L(370,y+q,374,y+q+1,'#a08c80');L(380,y+q+1,384,y+q,'#a08c80')}}});
 // el jacarandá grande, sobre la escalinata, y su alfombra
 jaca(116,2,84,42,5);for(let x=66;x<176;x++){const u=1-abs(x-118)/56,y=py(x);if(hs(x,3)<u*1.5){R(x,y-1-rd(u*2*hs(x,4)),2,2,x%3?'#a888dc':'#c8b0f0')}}for(let x=246;x<312;x++)if(hs(x,3)<.6)R(x,py(x)-1,2,1,x%3?'#a888dc':'#c8b0f0');
 // tachos: el rojo, tomado; al amarillo le pusieron un ladrillo (de verdad se hace)
 tacho(252,Y1+1);tacho(269,Y1+1,AM);R(264,Y1-24,9,4,'#c87058');R(264,Y1-24,9,1,'#e8a088');cacat(273,Y1-19,-1,1);
 michi(236,Y1,{c:GAT[3],top:'#f0a0b0',d:1,br:[[-7,2],[7,1]]});
 aire(14,-60,68,58,'#f0ecf4','1c');encima(()=>R(-24,-260,w+48,300,'#f0e8f420'))};
e.piso=(w,h)=>{ // cordón de arenisca con pétalos, muro de contención y raíces con un possum que duerme de día
 for(let y=0;y<h;y++)R(0,y,w,1,mix('#a87868','#54404c',clamp((y-30)/90,0,1)));
 for(let j=0;j<4;j++)for(let i=-1;i<w/26+1;i++){const x=i*26+(j%2)*13,y=9+j*10;R(x,y,26,10,VE[(i*3+j*5+14)%7]);R(x,y,26,1,'#f4d8ac');R(x,y+9,26,1,'#a47860');R(x+25,y,1,10,'#a47860');if((i+j)%3===0)R(x+6,y+4,5,1,'#c8986c');if((i*7+j)%5===0)N(3,k=>R(x+8+k*3,y+8-k%2*2,2,3,'#7ca078'))}
 R(0,49,w,2,'#7c5c5c');N(170,i=>R(hs(i,1)*w,54+hs(i,2)*140,2+hs(i,3)*3,1,i%2?'#c09080':'#6c5058'));
 for(const x of [116,276])N(9,i=>{const a=(i-4)*11;tl('#c8a088',i%3?1:2,x+a*.35,51,x+a*.6,60+i%3*4,x+a*.95,70+i%2*8,x+a*1.2+3,84+hs(i,x)*18)});
 // el nido del possum, un caño viejo de barro y tesoros perdidos
 EB(36,55,48,28,'#8c6860');EB(38,57,44,24,'#3c2c44');N(12,i=>L(44+i*3,79,42+i*3.2,74-i%2*2,'#a888dc'));EB(48,65,24,13,'#a09098');EB(44,66,12,11,'#b0a0a8');EB(44,63,4,5,'#d8a8a8');EB(51,63,4,5,'#d8a8a8');R(46,71,2,1,INK);R(51,71,2,1,INK);P(48,73,'#d87888');tl('#584858',3,71,73,76,70,75,64,71,65);txt('Z',61,59,CR);
 EB(196,60,22,18,'#c87858');EB(199,63,16,12,'#48344c');R(207,60,64,18,'#c87858');R(207,60,64,3,'#e8a080');R(207,75,64,3,'#8c5450');for(const x of [234,268])R(x,58,5,22,'#e09070');EB(202,67,8,7,'#a8a0b0');P(204,70,INK);P(207,70,INK);
 for(const [x,y,c] of [[340,62,'#58c0d0'],[162,70,AM],[372,82,RJ]]){EB(x-3,y-3,7,7,c);P(x-1,y-2,ZZ)}
 R(0,0,w,1,ZZ);R(0,1,w,2,'#f8e8d0');R(0,3,w,6,'#dcc0a8');for(let x=0;x<w;x+=16)R(x,3,1,6,'#b08c80');
 for(let i=0;i<150;i++){const b=i%3===0,x=b?246+hs(i,5)*70:62+(hs(i,5)+hs(i,6))*58,y=hs(i,7)*8;R(x,y,2,1,i%2?'#a888dc':'#c8b0f0')}};
const ring=memo('ring',()=>draw(18,6,()=>txt('RING',0,0,'#4c5c98'))),pet=memo('pet',()=>draw(3,2,()=>{R(0,0,3,1,'#b898ec');P(1,1,'#8c6cc8')}));
e.vivo=(w,t)=>{N(4,abre);N(2,n=>{correo(n);riega(n)});
 const m=t%5,n=m<1.2?0:m<1.6?1:m<2?2:m<4.4?3:1;D(abre(n),236,Y1-33);
 D(correo(fl(t*3)%2),172,Y1-32);if(t%3<.8)D(ring,204,Y1-42);
 D(riega(fl(t*4)%2),318,Y2-64);
 N(14,i=>{const q=(t*(.13+hs(i)*.05)+i/14)%1,b=i%4===0,x=(b?250+hs(i,2)*50:78+hs(i,2)*80)+sin(t*1.5+i)*5,y0=b?-92:-84,y1=py(x);g.drawImage(pet,rd(x),rd(y0+(y1-y0)*q))})};
e.lu=[];for(const [x,y,l] of [[0,0,2],[46,0,4],[150,Y1,1],[196,Y1,6],[308,Y2,3],[354,Y2,1]]){const T=y-88;if(l&1)e.lu.push([x+8,T+21,10,17]);if(l&2)e.lu.push([x+28,T+21,10,17]);if(l&4)e.lu.push([x+24,T+61,14,14]);if(x<354)e.lu.push([x+7,T+58,11,5])}
e.lu.push([36,55,48,28,1],[3,-73,40,24],[48,-36,42,33],[152,Y1-73,42,24],[152,Y1-36,42,33],[198,Y1-73,42,24],[310,Y2-73,42,24],[356,Y2-40,42,40]);e.lu.push([360,Y2-20,21,16],[388,Y2-25,7,16]);e.halo=e.lu.filter(q=>q[2]<30).map(([a,b,c,d])=>[a+c/2,b+d/2,c*1.1,LU]);
const LB=[];N(9,i=>LB.push([152+i*5,Y1-73+rd(3*sin(i/8*PI)),['#ffd070','#ff9ab0','#a0e8d8'][i%3]]));
e.piezas=[{x:14,f:()=>S(70,[50,2],()=>{ // lo que sacan a la vereda: sillón floreado que rebota y cómoda
 EB(0,24,38,18,'#28a878');R(0,33,38,14,'#28a878');R(32,33,6,14,'#187858');EB(0,29,9,16,'#50d0a0');EB(29,29,9,16,'#1c9068');R(8,36,22,8,'#40c090');R(8,43,22,1,'#187858');for(const [x,y] of [[12,30],[20,32],[27,29],[13,40],[24,40]])flor(x,y,'#ff80a8');R(3,47,4,3,'#7a4428');R(30,47,4,3,'#7a4428');
 R(42,4,27,43,'#f08838');R(63,4,6,43,'#c05c28');for(const y of [8,21,34]){R(45,y,19,10,'#ffb060');R(45,y+9,19,1,'#a84c20');R(53,y+4,4,2,CREAM)}R(43,47,4,3,'#a84c20');R(63,47,4,3,'#a84c20');
 R(2,24,34,3,'#50d0a0');R(2,24,34,1,CREAM);R(40,0,30,4,'#ffc078');R(40,0,30,1,CREAM);R(40,3,30,1,'#a84c20')}),pl:[[2,36,26,'b'],[40,70,50]]}];
e.obst=[
 {b:'rl',n:8,fps:10,v:34,x:98,f:i=>memo('rueda',()=>giro(8,(u,v,r)=>r>46?'#2c2840':r>30?'#40e0e0':r<5?AM:(abs(u)<.9||abs(v)<.9)?'#ff4060':u>0&&v<0?'#ff9a30':ZZ))[i]},
 {b:'st',x:212,f:()=>memo('paq',()=>S(17,14,()=>{R(0,2,17,12,'#e8a050');R(12,2,5,12,'#b87030');R(0,2,17,1,'#ffd898');R(6,2,3,12,'#e83048');R(0,7,17,2,'#e83048');EB(3,-1,5,4,'#ff6070');EB(8,-1,5,4,'#ff6070');R(1,10,4,3,CREAM)}))},
 {b:'fl',n:2,v:48,fps:6,y:[8,9],amp:1,x:352,f:i=>memo('cacv'+i,()=>S(26,15,()=>{EB(6,5,15,7,ZZ);pg(ZZ,19,7,26,5,26,10,19,10);EB(2,3,8,8,ZZ);pg('#ffc800',5,4,4,-1,8,1,11,-1,10,4);R(0,6,3,4,'#4a4460');P(4,6,INK);P(5,6,INK);pg(i?'#d0dcf4':'#e4ecfc',...(i?[10,8,20,8,21,15,14,14]:[10,7,20,7,23,-1,16,0]));R(12,i?12:2,7,1,'#ffd850');R(9,10,10,1,'#c0cce8')}))}];
viste('terrazas',e,LB);
}
}
/* Sídney, c: los depósitos de The Rocks (rocks), la higuera del jardín botánico (jardin) y la cubierta del ferry (ferry) */
{
const M={},memo=(k,f)=>M['sydc_'+k]||(M['sydc_'+k]=f()),D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k),Q=(l,f)=>l.forEach(q=>f(q)),N=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+3.3)*43758.5453;return q-fl(q)};
const SK=SKINS,L0='#fff0c0',C4='#c89c78',BB='#ffffff',C5='#5a4450',C6='#5a88c8',C7='#c08a58',C8='#a48a86',C9='#8a6a68',V2='#8ac07a',V3='#2f9a78',A2='#ffc42e',CM=CREAM,CR='#fff4dc',AR='#e4b87c',AO='#b8804c',AC='#f4d8a8',MO='#5a4068',HI='#4a4a68',LU='#ffe0a0',VE='#5a9468',VO='#3a7a58',RO='#d85a50',AZ='#3a72b0',AM='#f4c048',TU='#4ab4b4',MA='#a8714c',BL='#f6f2ea',GT=['#e8954a','#5a5468','#f4e6d0','#a89c98','#c88a58'];
const sh=(c,k=.22)=>mix(c,MO,k),al=(a,f)=>{const o=g.globalAlpha;g.globalAlpha=o*a;f();g.globalAlpha=o};
const encima=f=>{g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation='source-over'},aire=(x,y,w,h,a,c='#d8ecf4')=>encima(()=>R(x,y,w,h,c+a));
/* cada foco dibujado queda anotado en LB: SYD.luz (en a.js) lo hace brillar de noche */
let LB=[];const LS={},luz=(id,e,t)=>SYD.luz&&SYD.luz(id,e,t,LS[id]);
const tira=(x0,y0,x1,y1,s,d=9)=>{const Y=u=>y0+(y1-y0)*u+s*4*u*(1-u);for(let x=x0;x<=x1;x++)P(x,Y((x-x0)/(x1-x0)),MO);const n=rd((x1-x0)/d);for(let i=1;i<n;i++){const u=i/n,x=rd(x0+(x1-x0)*u),y=rd(Y(u));R(x,y+1,1,1,MO);R(x,y+2,2,2,L0);LB.push([x,y+2,LU])}};
/* ---------- gente y michis (sin contorno: son decorado) ---------- */
const gente=(x,y,o={})=>{const d=o.d||1,n=o.ch?1:0,al=n?16:21,s=o.sk||SK[1],T=y-al,top=o.top||AZ,bot=o.bot||'#4a5a88',pe=o.pelo||'#4a3438',F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,T+b,w,h,c),py=al-(n?5:7),hh=n?7:8;
{F(-2,py,2,al-py,bot);F(1,py,2,al-py,bot);F(-2,al-2,2,2,'#7a4a40');F(1,al-2,3,2,'#7a4a40')}
if(o.falda)pg(o.falda,x-3,T+py-2,x+4,T+py-2,x+5,T+py+4,x-4,T+py+4);F(-3,hh-1,7,py-hh+1,top);F(-3,hh-1,1,py-hh+1,sh(top,.3));if(o.del){F(-1,hh,5,py-hh+3,o.del);F(-1,hh+3,5,1,sh(o.del,.12))}
EB(x-4,T,9,hh+1,s);F(-3,0,7,2,pe);F(-4,1,3,o.largo?9:4,pe);if(o.rod)EB(x-d*2-2,T-4,6,5,pe);
if(o.atras)EB(x-4,T,9,hh,pe);else{P(x+d,T+4,INK);P(x+d*3,T+4,INK);F(1,6,2,1,'#c8604c')}
if(o.paja){EB(x-4,T-3,9,6,'#f0d890');R(x-6,T+1,13,1,'#e0c070');R(x-4,T,9,1,o.paja)}if(o.gorra){F(-4,0,8,2,o.gorra);F(3,1,4,1,sh(o.gorra,.3))}
(o.br||[[-4,al*.62],[4,al*.62]]).forEach((m,i)=>{L(x+(i?3:-3),T+hh,x+m[0],T+m[1],sh(top,i?.05:.25),2);R(x+m[0],T+m[1],2,2,s)})};
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GT[0],cl=lt(c,.45),co=sh(c,.35),h=o.sit?16:20,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else Q([-4,2],a=>{R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)});
R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,lt(top,.4));else EB(x-1,T+10,5,6,cl);
pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);if(!o.atras){EB(e-3,T+6,7,4,cl);if(o.z){R(e-4,T+5,3,1,INK);R(e+2,T+5,3,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co)}
if(o.gorra){R(x-4,T-1,9,2,o.gorra);R(x-5,T+1,11,1,sh(o.gorra,.3));R(x-3,T-2,7,1,lt(o.gorra,.2))}if(o.paja){EB(x-4,T-3,9,6,'#f0d890');R(x-9,T+1,19,2,'#e8c878');R(x-4,T,9,1,o.paja);pg(c,x-8,T+2,x-8,T-3,x-3,T+1);pg(c,x+4,T+1,x+8,T-3,x+8,T+2)}
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,c)=>{const s=sh(c,.3);EB(x-8,y-7,16,8,c);EB(x-2,y-6,9,6,lt(c,.12));tl(s,2,x+7,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-4,y-4,2,1,INK);P(x-6,y-2,'#d06a6a')};
/* ---------- oficio ---------- */
const cart=(s,x,y,c,f=CR,k=1)=>{const w=tw(s,k)+8,a=rd(x-w/2);R(a-1,y-1,w+2,5*k+8,sh(c,.5));R(a,y,w,5*k+6,c);R(a,y,w,1,lt(c,.35));txt(s,x,y+3,f,k,.5)};
const tabla=(x,y,w,c=MA)=>{R(x,y,w,3,c);R(x,y,w,1,CR);R(x,y+3,w,1,sh(c,.5))};
const sill=(x,y,w,h,c,s=1,a=6)=>{R(x,y,w,h,c);for(let j=0;j*a<h;j++){const Y=y+j*a,H2=min(a,h-j*a);R(x,Y,w,1,sh(c,.13));for(let i=-1,X=x-(j%2)*6-hs(j,s)*4;X<x+w;i++){const n=10+hs(i,j+s)*7,A=max(x,X),B=min(x+w,X+n),q=hs(i+3,j*3+s);if(B>A){if(q>.72)R(A,Y+1,B-A,H2-1,lt(c,.22));else if(q<.2)R(A,Y+1,B-A,H2-1,sh(c,.09));R(A,Y,1,H2,sh(c,.13))}X+=n}}}; // arenisca en sillares
const arco=(x,y,w,h,c,r=w/2)=>{EB(x,y-h,w,r*2,c);R(x,y-h+r,w,h-r,c)}; // y = pie
const guil=(x,y,w,h,o={})=>{const c=o.c||BL,v=o.luz?LU:o.v||'#7a9cc0';R(x-2,y-2,w+4,h+4,o.m||AC);R(x,y,w,h,v);if(!o.luz){pg('#a8c8e0',x,y+h*.6,x+w*.6,y,x+w,y,x,y+h)}R(x,y+h/2,w,1,c);R(x+w/2,y,1,h,c);R(x-3,y+h+2,w+6,2,lt(o.m||AC,.3));R(x-3,y+h+4,w+6,1,sh(o.m||AC,.35))};
const helecho=(x,y,n=7,c=VE)=>N(n,i=>{const a=PI*(i+.5)/n,r=4+hs(i,x)*4;L(x,y,x+cos(a)*r,y+sin(a)*r*.8-1,i%2?c:lt(c,.2))});
const mata=(x,y,r,c=VE)=>{N(6,i=>EB(x-r+hs(i,x)*r,y-r*1.1+hs(i,y+5)*r*.4,r,r*1.1,i%3?c:sh(c,.15)));N(r*2,i=>R(x-r+hs(i,x+1)*r*1.8,y-r+hs(i,x+2)*r*.9,2,1,lt(c,.25)))};
const farola=(x,y,h)=>{R(x-2,y-3,5,3,HI);R(x-1,y-6,3,3,HI);R(x,y-h,1,h,HI);R(x-2,y-h*.75,5,1,HI);pg(L0,x-3,y-h-8,x+4,y-h-8,x+2,y-h,x-1,y-h);R(x-4,y-h-9,9,1,HI);R(x-2,y-h-11,5,2,HI);R(x-1,y-h-13,3,2,HI);LB.push([x,y-h-5,LU])};
/* ---------- rocks: el tajo de Argyle cavado a pico, los depósitos de arenisca con su roldana, la panadería y, escalones abajo, el mercado de toldos blancos ---------- */
const lami=(x,y)=>{R(x,y-4,6,4,'#6a4038');R(x,y-4,6,1,'#8a5a48');P(x+1,y-3,BL);P(x+3,y-2,BL);P(x+4,y-4,BL);P(x+2,y-1,BL)};
const cajon=n=>memo('caj'+n,()=>draw(26,42,()=>{L(12,0,12,8,MO);L(12,8,3,26,MO);L(12,8,21,26,MO);michi(12,35,{sit:1,c:GT[2],br:[n?[-7,5]:[-6,8],[7,8]]});R(2,28,21,12,C7);R(2,28,21,1,'#e8c090');R(2,33,21,1,'#94603c');R(4,28,1,12,'#94603c');R(20,28,1,12,'#94603c')}));
const guita=n=>memo('gui'+n,()=>draw(38,32,()=>{const y=31;michi(17,y-n%2,{c:GT[0],top:TU,paja:RO});R(13,y-1,4,1,lt(GT[0],.45));EB(11,y-11,9,8,'#a85a34');EB(16,y-13,7,7,'#a85a34');EB(16,y-10,3,3,'#5a3440');L(21,y-11,31,y-17,'#6a4440',2);R(30,y-19,4,3,'#5a3440');L(13,y-8,28,y-15,CR);const m=[[12,-7],[14,-9],[15,-6],[13,-8]][n];R(m[0],y+m[1],3,3,lt(GT[0],.45));R(25,y-15,3,3,lt(GT[0],.45))}));
const baila=n=>memo('bai'+n,()=>draw(24,22,()=>gente(11,21-n%2,{ch:1,sk:SK[3],top:'#f0b0c0',falda:'#e88098',largo:1,d:n>1?-1:1,br:n%2?[[-7,2],[7,2]]:[[-7,7],[7,4]]})));
const panad=n=>memo('pan'+n,()=>draw(28,20,()=>{gente(12,28,{top:CR,del:'#f0a0a0',gorra:CR,sk:SK[2],br:[[-6,13],n?[9,7]:[8,11]]});const y=n?12:16;R(17,y,10,2,'#c8d0e0');lami(19,y)}));
const pasa=n=>memo('psa'+n,()=>draw(16,22,()=>{R(5,0,5,5,'#8a5a50');R(4,5,7,9,'#8a5a50');if(n){R(4,14,2,7,'#8a5a50');R(9,14,2,7,'#8a5a50')}else R(6,14,3,7,'#8a5a50');R(12,9,3,5,'#8a5a50')}));
const R1={w:400,perfil:[[214,-24,60,4]],lu:[[20,-57,52,57],[146,-62,66,62],[97,-38,28,38],[340,-60,56,33],[286,-32,112,56],[28,-48,36,48],[156,-31,30,20],[191,-30,13,24],[104,-77,10,14],[188,-77,10,14],[300,-52,10,14],[366,-52,10,14]],halo:[[46,-26,34,'#ffc880'],[172,-24,38,'#ffd890'],[340,0,48,'#ffd890']],
fondo(w){LB=LS.rocks=[];const e=R1,py=x=>-rd(perfilE(e,x)),Y=24;
// atrás, entre los depósitos y el mercado: techos de la calle George
Q([[206,-54,34,'#d8b8a0'],[236,-40,30,'#e0c0a4'],[262,-62,30,'#d0a898']],([x,y,n,c])=>{R(x,y,n,60-y,c);pg('#a88890',x-2,y,x+n/2,y-13,x+n+2,y);R(x+n-9,y-16,5,12,sh(c,.15));R(x+n-10,y-17,7,2,sh(c,.3));N(3,j=>N(2,i=>R(x+6+i*13,y+7+j*15,6,9,(i+j)%3?'#8aa4c4':LU)))});aire(200,-90,96,150,'60');
// el tajo: roca maciza con las marcas del pico, y el túnel
for(let x=0;x<92;x++){const T=-98-rd(2*sin(x*.2)+1.5*sin(x*.6));for(let y=T;y<2;y++){const s=y+3*sin(x*.06)+1.5*sin(x*.17),k=((fl(s/7)%5)+5)%5;P(x,y,[AR,'#dcac70','#e8c088','#d4a068','#e2b478'][k])}P(x,T,VE);if(x%3)P(x,T+1,VO)}
N(150,i=>{const x=hs(i,1)*86,y=-94+hs(i,2)*90;L(x,y,x+3,y-4,i%3?'#c89460':'#f0cc98')});N(9,i=>{const x=2+hs(i,5)*78,y=-90+hs(i,6)*80;R(x,y,8+hs(i,7)*12,1,'#a87850')});
arco(20,0,52,56,AC,26);N(9,i=>{const a=PI*(i+.5)/9;L(46+cos(a)*22,-30-sin(a)*22,46+cos(a)*26,-30-sin(a)*26,AO)});R(43,-58,7,8,CR);R(43,-51,7,1,AO);
arco(25,0,42,50,'#7a5460',21);arco(29,0,34,43,'#8e6464',17);arco(33,0,27,36,'#b08068',13);arco(37,0,19,28,'#ffe0a0',9);arco(39,0,15,24,'#fff0c8',7);N(4,i=>{R(27+i*2,-28+i*3,2,2,L0);R(64-i*2,-28+i*3,2,2,L0)});R(25,-2,42,2,'#5a4058');
cart('1859',46,-70,AO,CR);
// arriba del tajo: muro, rejas, casita con chimeneas y una higuera nacida en la piedra
R(0,-106,92,8,AC);R(0,-106,92,1,CR);R(0,-99,92,1,AO);N(15,i=>R(2+i*6,-113,1,8,HI));R(0,-114,92,1,HI);
R(6,-134,42,21,'#e8ccb0');R(6,-134,3,21,'#f4e0c4');pg('#8a7488',2,-133,10,-144,44,-144,52,-133);R(2,-133,50,1,sh('#8a7488',.3));Q([12,36],x=>{R(x,-150,6,8,'#c87c64');R(x-1,-150,8,1,CR)});guil(13,-129,7,9,{luz:1});guil(33,-129,7,9);R(23,-128,7,15,VO);R(23,-128,1,15,lt(VO,.3));R(0,-114,92,1,HI);
L(76,-104,74,-122,'#a08070',3);L(75,-116,84,-126,'#a08070',2);mata(68,-118,10,VO);mata(82,-122,10,VO);mata(76,-128,9,VE);tl('#a08070',1,76,-104,72,-96,74,-86,71,-78);tl('#a08070',1,77,-104,82,-94,80,-84);Q([[4,-97],[14,-88],[86,-90],[80,-66],[10,-56],[88,-48]],([x,y])=>helecho(x,y));
// los depósitos: tres frentes de piedra, con puertas de carga y roldana
const X=90;Q([0,1,2],k=>{const x=X+k*42;sill(x,-90,42,90,k%2?AR:'#e8c08a',k*9+2);for(let j=0;j<20;j++)R(x+j+1,-90-j,40-j*2,1,j%5===4?sh(AR,.12):k%2?AR:'#e8c08a');tl('#7a6478',2,x-1,-89,x+21,-111,x+43,-89);tl('#a890a0',1,x-1,-91,x+21,-113,x+43,-91);EB(x+17,-103,9,9,AC);EB(x+19,-101,5,5,'#6a7ca0')});
Q([0,1,2],k=>{const x=X+k*42;R(x,-60,42,2,AC);R(x,-58,42,1,AO);if(k!==1)guil(x+15,-78,11,15,{luz:1,m:AC});if(k){R(x-1,-90,2,90,AO);R(x-1,-90,1,90,AC)}});
R(146,-80,14,20,'#6a4a5a');R(146,-80,14,1,AO);R(143,-81,3,21,VO);R(160,-81,3,21,VO);R(151,-101,4,3,HI);R(150,-102,6,1,HI);// la viga sale del frente; el cajón va en vivo
arco(98,0,26,38,AC,13);arco(101,0,20,34,VO,10);R(110,-34,2,34,sh(VO,.4));Q([-22,-10],y=>R(101,y,20,1,sh(VO,.3)));P(108,-15,AM);P(113,-15,AM);
R(129,-34,1,34,C7);
// panadería: vidriera llena de lamingtons
R(148,-46,62,46,'#7a4a58');R(148,-46,62,1,'#a87078');R(152,-34,38,24,CR);R(154,-32,34,20,'#ffe4b0');Q([-25,-13],y=>{R(154,y,34,1,C7);N(4,i=>lami(156+i*8,y))});R(154,-32,34,2,'#f0c080');R(152,-9,38,9,'#8e5864');R(154,-7,34,5,'#a06a70');
R(193,-33,14,33,CR);R(195,-31,10,31,TU);R(196,-29,8,14,'#ffe4b0');P(203,-12,AM);R(191,-1,18,2,AC);
R(146,-50,66,5,'#e88098');N(9,i=>{R(147+i*7.2,-45,7,4,i%2?CR:'#e88098');EB(147+i*7.2,-43,7,4,i%2?CR:'#e88098')});cart('LAMINGTONS',188,-61,'#7a3a50','#ffe0a0');
// escalones: baranda de hierro, muro y farol
for(let x=212;x<276;x++){const y=py(x+2);R(x,y-12,1,14,x%12<1?AO:AR);R(x,y-13,1,1,CR);if((y+x)%7===0)P(x,y-6,AO)}
Q([[216,0],[236,1],[256,1],[274,1]],([x])=>R(x,py(x+2)-26,1,14,HI));tl(HI,1,216,py(218)-26,274,py(276)-26);dorm(247,py(249)-13,GT[4]);farola(226,py(228)-13,34);
// el mercado: casas con balcón de hierro calado, y los toldos blancos en punta
Q([[278,'#d8a088'],[339,'#e4c49c']],([x,c],k)=>{R(x,-68,61,92,c);for(let j=0;j<24;j++)N(8,i=>R(x+i*8+(j%2)*4,-66+j*4,3,1,hs(i,j+k*30)>.5?sh(c,.1):lt(c,.15)));R(x,-72,61,5,AC);R(x,-72,61,1,CR);R(x,-67,61,1,AO);Q([x+8,x+46],a=>{R(a,-86,8,14,sh(c,.12));R(a-1,-87,10,2,AC);R(a+1,-90,2,3,'#c87c64');R(a+5,-90,2,3,'#c87c64')});
 guil(x+22,-52,10,14,{luz:1,m:CR});R(x+42,-54,11,24,CR);R(x+44,-52,7,22,k?VO:RO);guil(x+6,-52,8,14,{m:CR});
 R(x+1,-62,59,3,'#8aa0a8');N(15,i=>R(x+1+i*4,-59,3,2,CR));Q([x+2,x+30,x+58],a=>R(a,-60,1,32,CR));R(x+1,-28,59,2,CR);R(x+1,-41,59,1,CR);N(15,i=>{R(x+2+i*4,-40,1,12,CR);P(x+4+i*4,-35,CR);P(x+3+i*4,-34,CR);P(x+5+i*4,-34,CR);P(x+4+i*4,-33,CR)});R(x+1,-26,59,1,sh(c,.35));aire(x,-26,61,50,'20','#5a4068')});
R(338,-72,2,96,AO);R(396,-84,4,108,AO);R(395,-86,5,2,CR);
gente(353,-28,{top:AM,rod:1,sk:SK[0],d:-1,br:[[-5,14],[5,13]]});N(8,i=>R(340+i*4,-40,1,12,CR));R(340,-41,34,1,CR);
Q([[290,46,'BOOKS',AZ],[346,48,'MARKET',VO]],([x,n,s,c],k)=>{const m=x+n/2;R(x,-8,2,Y+8,'#c8ccd8');R(x+n-2,-8,2,Y+8,'#c8ccd8');pg('#e0e4f0',x-4,-6,m,-30,x+n+4,-6);pg(BL,x-4,-6,m,-30,m+6,-6);R(m-1,-33,2,4,MO);pg(k?AM:RO,m+1,-34,m+7,-32,m+1,-30);N(ce((n+8)/6),i=>EB(x-4+i*6,-8,6,5,i%2?'#d0d8e8':BL));cart(s,m,-15,c);
 R(x+3,-3,n-6,Y+3,'#8a6878');R(x+1,Y-13,n-2,13,k?'#6aa088':'#c87068');N(6,i=>R(x+2+i*7.6,Y-12,1,12,k?'#4a8070':'#a85058'));tabla(x-1,Y-15,n+2)});
gente(328,Y-13+8,{top:'#7a8ab8',pelo:'#d8d0dc',sk:SK[4],d:-1,br:[[-5,14],[4,14]]});N(13,i=>R(293+i*2.4,Y-22+i%3,2,7-i%3,[RO,AM,TU,CR,'#8a78b8'][i%5]));
michi(362,Y-2,{c:GT[3],top:AM,br:[[-8,10],[8,10]]});R(347,Y-13,46,13,'#6aa088');N(6,i=>R(348+i*7.6,Y-12,1,12,'#4a8070'));tabla(345,Y-15,50);N(4,i=>{R(376+i*4,Y-20,3,5,['#f0b040','#d85a70','#e88a40','#8a4a8a'][i]);R(376+i*4,Y-21,3,1,CR)});N(6,i=>EB(347+(i%3)*4,Y-18-(i>2?3:0),4,4,i%2?'#f09040':'#f4b850'));
// estuche con monedas a los pies del músico y banderines
tira(212,-62,278,-60,12);tira(280,-58,338,-60,5);
aire(-24,-190,w+48,220,'1e');aire(86,-60,130,62,'1c');aire(278,-14,122,40,'20')},
piso(w,h){R(0,0,w,h,'#7a5a50');N(w,x=>{const a=22+rd(1.6*sin(x*PI/40)+sin(x*.33));R(x,12,1,a-12,'#9a7460');R(x,a,1,h-a,'#6a4c4c');P(x,a,'#b88a68')});
N(150,i=>{const x=hs(i,1)*(w-9),y=26+hs(i,2)*(h-28);R(x,y,3+hs(i,3)*6,1+i%2,i%3?'#7c5a54':'#5a4048')});N(16,i=>{const x=hs(i,8)*(w-20),y=30+hs(i,9)*(h-40);EB(x,y,13,6,'#a87c5c');R(x+3,y+1,6,1,'#d0a478')});
R(0,3,w,9,AO);N(ce(w/11),i=>{R(i*11,3,10,4,['#e0b47c','#ecc890','#d8a870'][i%3]);R(i*11-5,8,10,4,['#d0a06c','#dcb07c'][i%2])});R(w-1,3,1,9,AO);R(0,12,w,1,'#7a5450');
N(6,i=>{const x=214+i*10;R(x-1,2,2,14,CR);R(x+1,3,1,12,AO)});R(0,0,w,1,'#fffbe8');R(0,1,w,1,'#f8e4c0');R(0,2,w,1,'#c89868');
// la excavación: cimientos viejos, platos azules y una arqueóloga con su pincel
R(96,22,104,52,'#4a3440');sill(96,22,8,52,'#b8906c',3);sill(192,22,8,52,'#b8906c',5);sill(96,68,104,8,'#c49a74',7);sill(132,56,26,12,'#a88464',8);R(96,22,104,2,'#3a2838');R(116,24,1,8,MO);EB(112,32,9,8,'#ffe0a0');EB(106,27,21,19,'#ffe0a020');
gente(122,68,{top:AM,paja:RO,sk:SK[1],br:[[-5,14],[9,12]]});L(131,60,136,57,CR);EB(135,48,9,9,BL);EB(137,50,5,5,C6);P(139,52,BL);michi(174,68,{sit:1,c:GT[2],gorra:AZ,d:-1});R(182,62,8,6,C7);EB(183,59,6,5,C6);Q([[108,64],[148,53]],([x,y])=>{EB(x-3,y-3,7,5,C6);R(x-1,y-2,3,1,BL)});
// el horno de la panadería, abajo, un sótano y monedas perdidas
Q([[20,'#c87c5c'],[296,'#b8906c']],([x,c])=>{sill(x,30,58,44,c,x);arco(x+8,74,42,36,'#4a3440',18)});EB(34,52,30,22,'#d86a40');EB(39,58,20,14,'#f8b050');R(28,66,42,8,'#8a5a50');N(4,i=>EB(32+i*9,60,8,6,'#f0c078'));N(3,i=>R(308+i*11,58,8,16,['#8a5a50','#a86a50','#8a5a50'][i]));N(3,i=>EB(308+i*11,54,8,7,'#f4e6d0'));dorm(326,54,GT[1]);Q([[80,92],[230,60],[250,96],[380,88],[150,100]],([x,y])=>{EB(x,y,4,4,AM);P(x+1,y+1,'#fff0b0')})},
vivo(w,t){N(2,n=>{cajon(n);panad(n);pasa(n)});N(4,n=>{guita(n);baila(n)});
const u=(t*7)%46,X=u<23?u:46-u;al(.8,()=>D(pasa(fl(t*4)%2),35+X*.45,-21));
const y=-98+rd(6+6*sin(t*.7));R(152,-98,1,y+98,MO);D(cajon(fl(t*2)%2),140,y);D(panad(fl(t*1.6)%2),160,-44);
const n=fl(t*5)%4;D(guita(n),274,-7);D(baila(fl(t*4)%4),312,2);
N(3,i=>{const q=(t*.5+i/3)%1;al(1-q,()=>{const a=rd(300+q*16+3*sin(q*9+i)),b=rd(-6-q*34);R(a,b,2,2,MO);R(a+1,b-4,1,4,MO);P(a+2,b-4,MO)})});
luz('rocks',R1,t)},
piezas:[{x:84,f:()=>S(62,56,()=>{ // carro azul con fardos de lana
Q([[18,2,30]],([x,y,n])=>{R(x,y,n,24,'#f0e4cc');R(x+n-5,y,5,24,'#d0bca8');R(x,y+8,n,1,'#c0a890');R(x,y+17,n,1,'#c0a890');N(6,i=>EB(x+2+i*5,y+22,6,4,'#fffaf0'));const z='#2f68c0';EB(x+7,y+6,13,10,z);R(x+4,y+7,5,5,z);R(x+3,y+7,2,2,z);R(x+9,y+14,2,5,z);R(x+15,y+14,2,5,z);P(x+5,y+8,CM)});R(16,0,34,3,CM);R(16,3,34,1,'#c0a890');
R(1,28,60,16,'#2f78d0');R(1,26,60,4,CM);R(1,30,60,1,'#1c4c94');N(5,i=>R(4+i*13,32,1,10,'#1c4c94'));R(1,42,60,2,AM);pg(AM,31,31,37,36,31,41,25,36);pg('#fff4d8',31,33,34,36,31,39,28,36);Q([6,42],x=>{EB(x,40,16,16,'#e84a3c');EB(x+2,42,12,12,'#8a2838');L(x+8,42,x+8,53,'#ff9a70');L(x+3,48,x+13,48,'#ff9a70');EB(x+6,46,4,4,CM)})}),pl:[[0,62,31],[16,50,55]]}],
obst:[
{b:'st',x:176,f:()=>S(20,14,()=>{ // lamington en su plato
R(3,1,14,9,'#5a2c28');R(3,1,14,3,'#8a4a3c');R(3,5,14,2,'#ff7a9a');N(20,i=>P(3+hs(i,21)*14,1+hs(i,22)*9,BB));R(5,0,10,1,BB);R(0,10,20,2,'#5ad0e8');R(0,10,20,1,'#d8fcff');R(4,12,12,2,'#2a98b8')})},
{b:'rl',v:32,x:254,n:8,fps:10,f:i=>memo('pand',()=>giro(8,(u,v,rr)=>rr>40?((fl((Math.atan2(v,u)+PI)/(2*PI)*7.99)%2)?'#ffd23a':'#e8344c'):(abs(u)<2&&v<3&&v>-5)||(abs(v+1)<2&&abs(u)<4)?'#3a8ae0':'#fff4e0'))[i]}, // pandereta
{b:'hg',x:320,y:[7,7],hb:[16,10],f:()=>S(18,54,()=>{ // farol viejo colgado de su roldana
EB(5,0,8,7,'#ffb030');EB(8,2,2,3,INK);R(8,6,2,24,'#c8a068');R(7,28,4,3,V3);pg(V3,1,36,9,30,17,36);pg('#fff27a',2,37,16,37,13,49,5,49);pg(BB,5,38,8,38,8,48,6,48);R(9,37,1,12,V3);R(1,36,16,2,V3);R(4,49,10,3,V3);EB(7,41,5,6,'#ff9a2c')})}
]};
SYD.esc.rocks=R1;
/* ---------- jardin: la higuera de Moreton Bay con sus raíces como paredes; arriba duermen los zorros voladores. Estanque con anguila de un lado, invernadero del otro ---------- */
const zorro=n=>memo('zor'+n,()=>draw(32,20,()=>{const c='#5e4a5e',l='#84687a',X=16;R(X-2,0,1,3,HI);R(X+1,0,1,3,HI); // cabeza abajo, envuelto en sus alas
if(n>1){const k=n===2?0:1;pg(c,X-2,3,X-9-k*5,5,X-10-k*4,13-k,X-6-k*3,10,X-2,14);if(k)pg(c,X+2,3,X+14,5,X+14,12,X+9,10,X+2,14);L(X-2,4,X-9-k*5,6,l);if(k)L(X+2,4,X+14,6,l)}
EB(X-4,2,9,13,n>2?'#7a5a58':c);if(n<3){L(X,3,X-1,12,l);L(X+3,4,X+3,11,'#463650')}EB(X-4,11,9,4,'#e08a48');EB(X-3,13,7,6,'#7a5a58');R(X-1,17,3,2,'#94706a');P(X,19,INK);R(X-4,16,2,2,C5);R(X+3,16,2,2,C5);if(n){P(X-2,15,'#ffe08a');P(X+2,15,'#ffe08a')}else{R(X-2,15,1,1,INK);R(X+2,15,1,1,INK)}}));
const caca=(n,d=1)=>memo('cac'+n+d,()=>draw(16,16,()=>{const F=(a,b,w,h,c)=>R(d>0?a:16-a-w,b,w,h,c);EB(d>0?3:5,6,8,8,BL);F(1,11,4,3,'#dce0ec');EB(d>0?7:3,2,6,6,BL);F(5,7,2,5,'#dce0ec');F(12,4,2,3,'#6a6a7a');F(10,4,1,1,INK);if(n){F(7,-0,1,3,AM);F(9,0,1,2,AM);F(5,1,2,2,AM)}else{F(5,2,3,1,AM);F(4,3,2,1,AM)}F(7,14,1,2,'#6a6a7a');F(9,14,1,2,'#6a6a7a')}));
const riega=n=>memo('rie'+n,()=>draw(34,26,()=>{michi(11,25,{c:GT[4],top:'#5a88a8',paja:VO,br:[[-6,13],[9,n?9:7]]});const y=n?14:12;R(19,y-3,7,7,TU);R(20,y-5,5,1,'#8ad8d0');L(26,y+2,31,y-1+n,TU,2)}));
const mira=n=>memo('mir'+n,()=>draw(40,24,()=>{michi(28,23,{c:GT[1],d:1,top:RO,br:[[-4,9],[7,6]]});R(28,6,9,3,HI);P(37,6,TU);P(37,8,TU);gente(11,23,{ch:1,top:AM,paja:RO,sk:SK[5],br:[[-5,10],[n?8:7,n?-3:0]]})}));
const nenu=(x,y,f)=>{EB(x-5,y-1,11,4,'#6ab07a');R(x,y,5,1,'#3f8a90');R(x-3,y-1,6,1,'#9ad08a');if(f){pg(f,x-3,y-4,x,y-1,x+3,y-4,x+2,y,x-2,y);R(x-1,y-5,2,4,lt(f,.4));P(x,y-3,AM)}};
const pilar=(x,h)=>{sill(x,-h,12,h,AR,x+4);R(x+9,-h,3,h,sh(AR,.16));R(x-1,-h-3,14,4,AC);R(x-1,-h-3,14,1,CR);EB(x+2,-h-11,8,9,AC);EB(x+3,-h-10,4,4,CR);R(x,-4,12,4,AO)};
const J1={w:420,osc:.47,perfil:[[112,12,22],[286,-12,22]],lu:[[322,-88,80,80],[186,28,50,32,1]],halo:[[210,-50,58],[134,-30,30],[25,-62,34],[362,-48,56,'#c8ffd0'],[362,-60,30,'#ffe8a8']],
fondo(w){LB=LS.jardin=[];const e=J1,py=x=>-rd(perfilE(e,x)),TX=210,TY=-12;
// lomadas de césped, palmeras y canteros del fondo
for(let x=0;x<w;x++){const a=-40-rd(5*sin(x*.021+1)+2*sin(x*.07)),b=-26-rd(3*sin(x*.034));R(x,a,1,60,'#a8cc98');P(x,a,'#c8e0a8');R(x,b,1,50,'#8abc84');P(x,b,'#b0d898')}
Q([[70,92],[92,74],[300,84],[316,66]],([x,h])=>{tl('#a8948c',3,x,-24,x+1,-h*.6,x-1,-h);N(5,i=>P(x,-30-i*9,'#c8b4a4'));N(9,i=>{const a=PI*(i-.6)/7.8,X=x+cos(a)*17,Y=-h-sin(a)*11+4;tl(i%2?'#5a9a78':'#74b084',2,x,-h,(x+X)/2,min(-h,Y)-5,X,Y)})});
Q([[24,8],[104,9],[128,7],[292,8],[318,9]],([x,r])=>mata(x,-20,r,'#6aa878'));N(26,i=>{const x=52+hs(i,3)*62,y=-26-hs(i,4)*7;R(x,y,2,2,['#e88aa8','#f4d070','#b89ae0'][i%3])});
aire(-24,-160,w+48,170,'50');
// el estanque: puente de piedra, nenúfares y patos
R(48,-19,72,18,'#5aa0a8');R(48,-19,72,2,'#a8d8d0');N(16,i=>R(50+hs(i,7)*60,-16+hs(i,8)*13,5+hs(i,9)*6,1,i%2?'#8accc8':'#3f8a98'));Q([[58,-13,'#f09ab8'],[76,-8,0],[88,-14,BL],[104,-9,'#f09ab8'],[66,-5,'#f4d880'],[96,-4,0]],([x,y,f])=>nenu(x,y,f));
N(12,i=>EB(46+i*6.4,-22+(i%2),8,5,i%3?'#c8b8a8':'#b0a09c'));N(7,i=>L(114+i%4,-4,112+i*2,-24-hs(i,2)*9,i%2?VE:V2));R(116,-32,2,5,'#a8714c');R(112,-29,2,5,'#a8714c');
// portón de hierro entre pilares, con su arco
pilar(0,52);pilar(38,52);R(0,-52,1,52,CR);N(7,i=>R(13+i*4,-40+abs(i-3)*1.2,1,38,HI));R(12,-30,26,1,HI);R(12,-5,26,1,HI);R(25,-42,1,42,HI);tl(HI,1,12,-52,16,-61,25,-66,34,-61,38,-52);tl(HI,1,15,-52,19,-58,25,-61,31,-58,35,-52);EB(22,-74,7,9,HI);EB(23,-72,5,6,L0);LB.push([25,-70,LU]);Q([17,29],x=>{EB(x,-24,6,6,HI);EB(x+1,-23,4,4,'#8abc84')});
// la copa: sombra de abajo, masas de hojas y luz arriba
const RA=(x0,y0,x1,y1,x2,y2,k)=>N(40,i=>{const u=i/39,x=(1-u)**2*x0+2*u*(1-u)*x1+u*u*x2,y=(1-u)**2*y0+2*u*(1-u)*y1+u*u*y2,r=k*(1-u*.65);EB(x-r,y-r,r*2,r*2,'#947c7c');EB(x-r,y-r,r*1.5,r*1.1,'#b89c90')});
const hoja=(x,y,r,c)=>{EB(x-r,y-r*.62,r*2,r*1.24,c);N(rd(r*1.5),i=>R(x-r*.8+hs(i,x)*r*1.5,y-r*.5+hs(i,y+x)*r*.9,3,1,i%3?lt(c,.16):sh(c,.2)))};
N(15,i=>hoja(72+i*20,-123+6*sin(i*1.9)-abs(i-7)*1.1,21,'#3a6a58'));
RA(204,-64,188,-104,112,-108,8);RA(216,-64,240,-100,318,-108,8);RA(210,-70,204,-104,176,-122,6);RA(212,-70,224,-110,256,-122,6);
N(14,i=>hoja(80+i*20.5,-134+6*sin(i*2.3+1),21,'#4a8464'));N(13,i=>hoja(86+i*21,-144+5*sin(i*1.7),19,'#5c9c70'));N(12,i=>hoja(96+i*21,-151+3*sin(i*2.9),15,'#78b47c'));
N(70,i=>R(84+hs(i,35)*252,-158+hs(i,36)*26,3,1,i%3?'#a4d490':'#c8e8a0'));N(22,i=>EB(84+hs(i,31)*250,-128+hs(i,32)*18,3,3,i%2?'#d87a58':'#b85a68'));
// raíces que bajan del aire
Q([[128,-104,26],[140,-106,44],[154,-106,58],[262,-104,60],[276,-106,40],[296,-106,24],[306,-106,34]],([x,y,n],i)=>N(n,j=>P(x+1.4*sin(j*.16+i),y+j,j%7?'#a48c88':'#c8b0a0')));
// tronco y contrafuertes: láminas de raíz que se abren como paredes
const RZ=[[-76,.1],[74,.3],[-58,.35],[57,.05],[-42,.0],[40,.25],[-26,.3],[23,.0],[-9,.12],[7,.3]];
for(let y=-72;y<-40;y++){const m=17+max(0,(y+58)*.5);R(TX-m,y,m*2,1,C8)}
Q(RZ,([dx,k])=>{const c=mix('#ab908a','#806a74',k);for(let j=0;j<62;j++){const u=j/61,q=u**2.3,X=TX+dx*(.24+.76*q),m=3.2+5*(1-u)+abs(dx)*.05*q*2,Y=TY-61+j;R(X-m,Y,m*2,1,c);R(X-m,Y,2,1,lt(c,.34));R(X+m-2,Y,2,1,sh(c,.38));if(hs(j,dx)>.72)R(X-1,Y,3,1,sh(c,.14))}});
N(18,i=>{const x=TX-15+hs(i,41)*28;R(x,-70+hs(i,42)*22,1,5+hs(i,43)*8,i%2?'#c0a49a':'#86707a')});
for(let x=136;x<286;x++)if(hs(x,51)>.5)R(x,py(x)-1-hs(x,52)*3,1,4,x%2?VE:V2);
dorm(187,TY-1,GT[0]);gente(236,TY-1,{top:'#c88ab8',falda:'#c88ab8',largo:1,sk:SK[0],d:-1,br:[[-5,12],[-3,13]]});R(225,TY-13,7,5,CR);R(228,TY-13,1,5,'#a89c98');
Q([[116,3],[126,8],[292,5],[300,1]],([x,k])=>{EB(x-5,py(x)-4,13,7,C8);EB(x-4,py(x)-4,9,3,'#c0a49a')});
// el invernadero: hierro blanco y vidrio, con su selva adentro
const G=318,GW=88,cu=x=>{const u=(x+.5)/GW*2-1;return 50+34*Math.sqrt(max(0,1-u*u))};
for(let x=0;x<GW;x++){R(G+x,-cu(x),1,cu(x)-8,'#b8e0d4');R(G+x,-cu(x)*.62,1,cu(x)*.62-8,'#a0d0c0')}
N(20,i=>{const x=G+6+i*4,h=16+hs(i,61)*34,c=['#5a9a70','#78b480','#4a8468'][i%3];tl(c,1,x,-8,x+1,-h*.6,x+(i%2?4:-4),-h);EB(x-4+(i%2?4:-4),-h-3,8,6,c)});N(16,i=>{const x=G+6+hs(i,63)*74,y=-14-hs(i,64)*44;EB(x,y,4,4,['#f08ab0','#f8d070','#d0a0f0',BL][i%4]);P(x+1,y+1,BB)});
Q([26,60],x=>{L(G+x,-cu(x)+2,G+x,-56,HI);EB(G+x-5,-58,11,6,'#a8714c');helecho(G+x,-58,7,'#5a9a70')});
for(let x=0;x<GW;x+=11)R(G+x,-cu(x),1,cu(x)-8,CR);for(let x=0;x<GW;x++){R(G+x,-cu(x)-2,1,3,CR);if(x%3===0)P(G+x,-cu(x)-3,'#d8dcd0')}Q([-30,-50],y=>R(G,y,GW,y<-40?2:1,CR));R(G,-51,2,51,CR);R(G+GW-2,-51,2,51,'#d8d4cc');
R(G+30,-88,28,6,CR);R(G+33,-94,22,7,'#b8e0d4');N(5,i=>R(G+33+i*5,-94,1,7,CR));pg(CR,G+30,-94,G+44,-101,G+58,-94);R(G+43,-108,2,8,CR);
L(G+12,-20,G+34,-68,'#ffffff60',2);L(G+18,-20,G+40,-68,'#ffffff40',1);L(G+62,-20,G+76,-50,'#ffffff50',2);
R(G,-9,GW,9,'#c88a70');N(22,i=>R(G+i*8-(i>10?88-4:0),i>10?-4:-8,7,3,i%3?'#d89c80':'#b87868'));R(G,-10,GW,1,CR);R(G+8,-34,16,34,CR);R(G+10,-32,12,32,'#8ac8b0');R(G+10,-16,12,1,CR);R(G+15,-32,1,32,CR);
pilar(408,46);
aire(-24,-190,w+48,220,'1c');aire(130,-60,160,60,'18');aire(308,-50,100,52,'22');aire(48,-30,74,32,'1c')},
piso(w,h){const cu=(x,a,b)=>x>=a&&x<b;N(w,x=>{const a=13+rd(1.4*sin(x*.15)+hs(x,2)*2);R(x,3,1,a,'#8a6a58');R(x,3,1,3+rd(hs(x,1)*4),x%3?'#6aa060':'#88b868');for(let y=a;y<h;y+=7){const k=fl(y/26+sin(x*.02+y*.01)*.8);R(x,y,1,7,['#7a5850','#6a4c4c','#604448','#564046','#4c3a44','#443440','#3e303e'][clamp(k,0,6)])}});
N(210,i=>{const x=hs(i,1)*(w-6),y=16+hs(i,2)*(h-18);R(x,y,2+hs(i,3)*5,1,i%3?'#8a6860':'#4e3a42')});N(14,i=>{const x=hs(i,8)*(w-14),y=60+hs(i,9)*(h-70);EB(x,y,10,5,'#94786c');R(x+2,y+1,4,1,'#b89c88')});
// raíces de la higuera hasta el fondo
N(11,i=>{const x=146+i*13;let X=x,Y=4;const d=(i-5)*(.7+hs(i,17)*.5);N(9,j=>{const nx=X+d*3+5*sin(j*1.7+i),ny=Y+h/9*(.7+hs(i,18)*.5),k=max(1,rd(6-j*.7));const c=mix('#9a8078','#5e484c',min(.85,j*.13+(i%2)*.18));L(X,Y,nx,ny,c,k);L(X,Y,nx,ny,lt(c,.16),1);if(j>1&&(i+j)%3===0)tl(c,1,nx,ny,nx+(i%2?9:-9),ny+5,nx+(i%2?13:-13),ny+13);X=nx;Y=ny})});
Q([118,128,292,302],x=>{EB(x-5,1,12,9,'#a48a80');EB(x-4,1,8,4,'#c8ac9c')});
// madriguera de la zarigüeya con su cría a upa
EB(186,40,50,32,'#3a2a3a');EB(190,44,42,26,'#54404c');EB(200,53,22,16,'#a89ca4');EB(196,51,12,11,'#b8acb4');Q([[196,48],[204,48]],([x,y])=>EB(x,y,4,5,'#d8a8a8'));R(198,56,2,1,INK);R(203,56,2,1,INK);R(200,58,2,2,'#e08a90');tl('#5a4a58',2,220,64,227,66,229,60,225,57);EB(208,49,11,8,'#c8bcc4');EB(208,46,3,4,'#d8a8a8');EB(213,46,3,4,'#d8a8a8');P(210,52,INK);P(214,52,INK);R(190,67,42,2,'#8a6a58');
// el estanque en corte: raíces de nenúfar, peces y la anguila (va en vivo)
R(46,4,78,60,'#c8b8a8');for(let y=5;y<62;y++)R(49,y,72,1,mix('#5aa8a8','#285a80',(y-5)/58));R(49,5,72,1,'#b8e8dc');N(12,i=>R(50+hs(i,11)*60,12+hs(i,12)*44,5,1,'#7ac8c0'));Q([58,76,88,104],(x,i)=>N(46,j=>P(x+2*sin(j*.17+x),7+j,VE)));N(10,i=>EB(48+i*7.4,56+(i%2),9,7,i%2?'#a89c94':'#c8b8a8'));Q([[70,20,'#f08a50'],[98,38,BL]],([x,y,c])=>{EB(x,y,8,4,c);pg(c,x+7,y+2,x+11,y-1,x+11,y+5);P(x+1,y+1,INK)});
// abajo del invernadero: bulbos que brotan y una lombriz
N(5,i=>{const x=326+i*17;EB(x,26,10,11,['#d8a070','#c87a8a','#e8c890'][i%3]);R(x+4,14,1,12,V2);pg(V2,x+4,20,x+8,14,x+5,17);N(3,j=>L(x+5,36,x+1+j*4,43,'#c8b0a0'))});tl('#e89a9a',3,340,62,348,58,356,63,364,58,372,61);P(373,60,INK);P(373,62,INK);
R(0,0,w,1,'#fffbe0');R(0,1,w,1,'#e4eca8');R(0,2,w,1,'#a0c870')},
vivo(w,t){N(4,n=>zorro(n));N(2,n=>{caca(n);caca(n,-1);riega(n);mira(n)});
Q([[118,-104,0],[136,-101,1],[166,-101,2],[248,-99,3],[270,-101,4],[290,-102,5]],([x,y,i])=>{const q=(t*.45+i*.37)%2.4,n=i%3===2?(q<.25?1:q<.5?2:q<1.1?3:q<1.3?2:0):q<.2?1:0;D(zorro(n),x-16+rd(sin(t*1.1+i)*.8),y)});
Q([[346,-116,0,1],[368,-106,1,-1],[34,-64,2,-1]],([x,y,i,d])=>D(caca((t*.7+i*.41)%1<.35?1:0,d),x,y+((t*.7+i*.41)%1<.1?-1:0)));
const n=fl(t*1.6)%2;D(riega(n),294,-24);N(3,i=>{const q=(t*1.8+i/3)%1;P(325+q*4,-12+q*10,'#a8e8f0')});D(mira(fl(t*1.3)%2),134,-35);
const a=56+rd((t*9)%104),b=a>108?160-a+0:a;const an=[0,1].map(k=>memo('ang'+k,()=>draw(5,4,()=>EB(0,0,5,4,k?'#4a5a58':'#6a7a68'))));Q([0,1,2,3,4,5],i=>D(an[i?1:0],clamp(b-(a>108?-1:1)*i*3,51,117),44+2*sin(t*3-i*.8))); // la anguila, abajo
const u=.5-.5*cos(t*.25),x=70+u*30;const pa=[0,1].map(k=>memo('pato'+k,()=>draw(18,8,()=>{EB(5,3,8,4,'#a87858');EB(k?10:4,0,5,4,'#4a8a68');P(k?12:6,1,INK);R(k?15:2,2,2,1,AM);R(3,7,12,1,'#a8d8d0')})));D(pa[sin(t*.25)>0?1:0],x-5,-18);
luz('jardin',J1,t)},
piezas:[{x:346,f:()=>S(60,54,()=>{ // mesada de trasplante con cajón de macetas
R(26,0,32,3,CM);R(26,3,32,1,'#2a7a54');R(27,4,30,23,'#38a870');R(52,4,5,23,'#2a7a54');R(30,8,24,9,'#1c5a48');N(3,i=>{R(32+i*8,12,6,5,'#e8703c');R(31+i*8,11,8,2,'#ff9a5c');EB(32+i*8,6,6,6,['#ff6a9a','#ffd23a','#b47aff'][i])});R(30,20,24,5,'#2a7a54');R(39,21,6,2,AM);
R(0,24,60,4,CM);R(0,28,60,2,'#a85a30');R(2,30,56,5,'#d8783c');Q([3,52],x=>{R(x,30,5,24,'#d8783c');R(x+3,30,2,24,'#a85a30')});R(6,45,48,3,'#d8783c');N(4,i=>{R(10+i*11,38,8,7,'#ff8a4c');R(9+i*11,37,10,2,'#ffb080')});N(3,i=>{EB(3+i*7,15,7,7,['#ff6a9a','#ffd23a','#ff6a9a'][i]);R(6+i*7,20,1,4,'#2a9a50')})}),pl:[[0,60,31],[26,59,55]]}],
obst:[
{b:'st',x:70,f:()=>S(21,14,()=>{ // regadera de lata
tl('#c87a10',2,10,6,11,1,17,1,19,6);R(9,5,11,9,A2);R(16,5,4,9,'#e89a1c');R(9,5,11,2,'#fff0a0');R(9,10,11,2,'#e8443c');L(9,12,4,5,A2,2);L(9,10,5,5,A2,2);pg('#2fa8d8',0,5,6,0,8,3,2,8)})},
{b:'wk',v:22,x:176,n:2,fps:5,hb:[14,14],f:i=>S(23,19,()=>{ // ibis blanco, pico curvo
EB(8,6,14,8,BB);R(12,11,9,2,'#c8d0e8');R(19,8,4,4,INK);L(9,8,7,4,'#2b2440',2);EB(4,0,7,6,'#2b2440');P(6,2,BB);tl('#e8506a',1,4,3,1,5,0,8);R(8,7,2,3,'#2b2440');Q([[12,i?-2:1],[16,i?2:-1]],([x,k])=>{L(x,13,x+k,18,'#f05a6a');R(x+k-2,18,3,1,'#f05a6a')})})},
{b:'fl',v:50,x:250,n:2,fps:6,y:[8,9],amp:1,hb:[16,9],f:i=>S(24,15,()=>{ // zorro volador que salió a pasear
const c='#7a4ab0',l='#a878e0';pg(c,9,6,i?14:13,i?0:14,24,i?1:11,20,i?6:8,16,9);pg(l,10,6,i?14:13,i?2:12,18,i?3:10);EB(7,4,11,7,'#8a4a38');EB(4,3,6,8,'#ff9a3c');EB(0,4,8,7,'#b86a4c');pg('#8a4a38',3,5,3,0,6,4);pg('#8a4a38',6,5,8,1,8,5);P(2,6,INK);P(-0,8,INK);R(1,9,3,1,'#fff0d8')})}
]};
SYD.esc.jardin=J1;
/* ---------- ferry: la cubierta. Baranda abierta al mar, salón con ventanillas, la capitana arriba en su cabina y la chimenea. Nada se mueve bajo las patas, pero todo lo que cuelga se hamaca ---------- */
const FC='#f2e6c6',FV='#4a9470',mece=t=>sin(t*1.15);
const bara=(x0,x1,y,al=20)=>{for(let x=x0;x<=x1;x+=14)R(x,y-al,2,al,BL);Q([0,7,13],k=>R(x0,y-al+k,x1-x0+2,k?1:2,k?'#dce4ec':BL));R(x0,y-2,x1-x0+2,2,'#c8d0d8')};
const aro=(x,y,k=0)=>{EB(x-6,y-6,13,13,k?'#e8a050':'#e07060');EB(x-3,y-3,7,7,FC);Q([[-1,-6],[-1,4],[-6,-1],[4,-1]],([a,b])=>R(x+a,y+b,3,3,BL))};
const capi=n=>memo('cap'+n,()=>draw(40,30,()=>{const X=26,Y=18;michi(14,30,{c:GT[2],top:'#3a4a78',br:[[4,12],[9,n?9:12]]});R(9,8,11,3,BL);R(8,10,13,1,'#2c3a60');R(13,9,2,1,AM);P(12,24,AM);P(12,27,AM);const a=n*.4;N(6,i=>{const b=a+i*PI/3;L(X,Y,X+cos(b)*9,Y+sin(b)*9,'#a8714c')});for(let i=0;i<30;i++){const b=i/30*2*PI;R(X+cos(b)*7-.5,Y+sin(b)*7-.5,2,2,C7)}EB(X-1,Y-1,4,4,AM);R(X-1,Y+9,3,4,'#8a5a50')}));
const selfi=n=>memo('sel'+n,()=>draw(38,28,()=>{gente(11,27,{top:RO,paja:AZ,sk:SK[0],br:[[-5,14],[7,12]]});gente(20,27,{top:TU,falda:'#e8b050',largo:1,pelo:'#6a4030',sk:SK[2],d:-1,br:[[-5,13],[8,n?0:2]]});R(27,n?3:5,4,6,HI);if(n){R(28,0,1,3,BL);R(32,4,4,1,BL);R(24,4,2,1,BL)}}));
const fotog=n=>memo('fot'+n,()=>draw(28,28,()=>{gente(12,27,{top:'#8a7ab8',gorra:AM,sk:SK[3],d:-1,br:[[-7,7],[-4,8]]});R(1,8,6,5,HI);R(0,9,2,3,'#8ab8d8');if(n){R(0,5,1,2,BL);R(3,4,1,3,BL)}}));
const nene=n=>memo('nen'+n,()=>draw(24,24,()=>{gente(11,23-n,{ch:1,top:AM,atras:1,pelo:'#8a5a38',br:[n?[-7,-1]:[-6,3],[7,n?3:-1]]})}));
const delf=n=>memo('del'+n,()=>draw(24,18,()=>{const c='#6a8cac',l='#b8d0e0';if(n===0){pg(c,3,17,8,8,14,4,20,4,22,7,16,11,10,17);pg(c,11,6,10,1,15,4);L(12,11,19,7,l,2);P(19,5,INK)}else if(n===1){pg(c,2,8,10,3,18,5,23,10,20,11,14,9,5,11);pg(c,10,4,9,0,14,4);L(8,10,18,9,l,1);pg(c,3,8,0,5,0,12);P(20,8,INK)}else{pg(c,1,3,7,3,14,8,18,16,11,16,6,9);pg(c,2,4,0,0,-1,7);pg(c,8,4,11,1,13,7);L(6,8,13,15,l,1)}}));
const tetera=n=>memo('tet'+n,()=>draw(34,30,()=>{gente(10,30,{top:FV,del:BL,rod:1,pelo:'#d8c8cc',sk:SK[4],br:[[-4,14],[9,n?10:12]]});const y=n?14:17;EB(19,y,8,7,'#e88098');L(26,y+3,29,y+1+n,'#e88098');R(21,y-1,3,1,CR)}));
let nf=0;const F1={w:420,osc:.5,lu:[[156,-60,192,45],[230,-112,84,48],[324,-112,24,48],[164,-46,26,22],[194,-46,26,22],[224,-46,26,22],[240,-101,62,24],[312,-44,34,24]],halo:[[206,-34,50,'#ffd890'],[270,-90,40,'#ffe8b0'],[334,-32,36,'#ffd890']],
fondo(w){LB=LS.ferry=[];
// el agua de al lado, detrás de la baranda
R(0,-22,w,22,'#3a86c470');for(let x=0;x<w;x++)R(x,-26-rd(1.5*sin(x*.09)+sin(x*.23)),1,4,'#8ad0e060');N(120,i=>R(hs(i,1)*(w-12),-24+hs(i,2)*22,4+hs(i,3)*9,1,i%3?'#a8e0f080':'#2a5a9c70'));N(26,i=>R(hs(i,5)*(w-8),-26+hs(i,6)*8,5,1,'#ffffff90'));
// baranda de proa a popa, palo de proa con banderines de señales
bara(8,154,0,21);bara(352,410,0,21);R(0,-64,6,64,BL);R(4,-64,2,64,'#c8d0d8');R(-0,-14,10,14,FV);R(0,-15,10,1,CR);EB(0,-71,7,8,AM);
R(12,-12,42,3,'#c89060');R(12,-12,42,1,CR);R(12,-19,42,3,'#c89060');R(12,-19,42,1,CR);Q([14,50],x=>R(x,-19,2,19,'#8a98a8'));
// salón: cabina crema con ventanillas, gente adentro y puerta corrediza
const X=156;R(X,-60,192,60,FC);R(X,-60,2,60,lt(FC,.5));R(X,-14,192,14,FV);R(X,-15,192,1,CR);N(24,i=>R(X+i*8,-13,1,13,sh(FV,.15)));R(X,-20,192,2,'#e0b050');
Q([[164,0],[194,1],[224,2]],([x,k])=>{R(x-2,-48,30,26,BL);R(x,-46,26,22,C9);R(x,-46,26,8,C4);R(x,-46,26,1,'#6a4c54');R(x+12,-46,2,3,L0);R(x+9,-43,8,2,L0);R(x+1,-29,24,5,'#b85a58')});
gente(172,-13,{top:'#7a90c0',pelo:'#e0d8dc',sk:SK[0],br:[[-3,14],[6,13]]});R(177,-24+0-6,8,6,BL);R(180,-30,1,6,'#a8a8b8');michi(205,-16,{c:GT[1],z:1,top:'#c87088'});gente(214,-13,{top:AM,largo:1,sk:SK[5],d:-1});michi(236,-16,{c:GT[4],top:TU,gorra:RO});R(243,-31,4,5,'#f0a0b0');R(243,-33,4,2,BL);
Q([164,194,224],x=>{R(x,-24,26,2,BL);L(x+3,-28,x+15,-45,'#ffffff40',2);R(x-2,-22,30,8,FC);R(x-3,-23,32,1,'#d0c4a4');R(x-2,-20,30,2,'#e0b050');R(x-2,-15,30,1,CR);R(x-2,-14,30,14,FV);N(4,i=>R(x+i*8-2,-13,1,13,sh(FV,.15)))});
R(258,-44,20,44,BL);R(260,-42,16,42,'#5a8aa0');R(260,-42,8,42,'#7ab0c0');R(262,-39,4,16,'#c8e8f0');R(267,-24,2,5,AM);
// el cuadrito del puente, plano de la bahía
R(284,-48,22,20,'#a8714c');R(286,-46,18,16,'#c8e4f0');N(15,i=>{const q=rd(8*sin((i+.5)/15*PI));P(287+i,-36-q,HI);if(i%3===0)R(287+i,-35-q,1,q,'#8a98b0')});R(286,-36,18,1,HI);Q([286,302],x=>R(x,-41,2,8,AO));R(286,-33,18,3,'#4a9cd0');aro(295,-20,1);
// barcito: té con masitas
R(312,-46,34,46,C9);R(312,-46,34,2,C5);Q([-38,-30],y=>{R(314,y,30,1,C4);N(5,i=>R(315+i*6,y-4,4,4,[BL,'#e88098',TU,AM,'#a87ac0'][(i+y+40)%5]))});R(310,-15,38,15,'#c87068');N(5,i=>R(313+i*7,-12,5,10,'#a85058'));tabla(309,-17,40);EB(336,-23,9,6,BL);lami(337,-19);LB.push([366,-50,LU],[382,-50,LU],[398,-50,LU]);Q([366,382,398],x=>R(x,-52,2,3,L0));N(3,i=>EB(314+i*4,-20,4,3,'#e8b068'));N(5,i=>{R(309+i*8,-52,8,6,i%2?BL:FV);EB(309+i*8,-48,8,5,i%2?BL:FV)});
// techo del salón = cubierta alta, con su baranda y las balsas
R(X-6,-64,206,4,BL);R(X-6,-61,206,1,'#b8c0c8');R(X-6,-60,206,2,sh(FC,.2));michi(168,-64,{c:GT[3],top:RO,d:-1,br:[[-7,8],[-3,10]]});R(155,-78,6,3,HI);gente(180,-64,{top:AM,paja:TU,sk:SK[5],d:-1,br:[[-7,6],[4,13]]});gente(226,-64,{top:'#8a7ab8',rod:1,sk:SK[0],d:-1});bara(X-2,226,-64,17);bara(312,346,-64,17);Q([[186,-64],[206,-64]],([x,y])=>{EB(x,y-10,16,10,BL);R(x+4,y-10,2,10,RO);R(x+10,y-10,2,10,RO)});
// cabina de mando: abierta para ver a la capitana
const V=234;pg(FC,V-4,-64,V,-112,V+72,-112,V+76,-64);R(V+4,-103,64,28,BL);R(V+6,-101,60,24,'#a8d4e4');R(V+6,-101,60,5,'#c8e8f0');R(V+6,-77,60,1,'#6a98a8');R(V+38,-88,26,11,'#8a6a5c');R(V+38,-88,26,1,CR);N(4,i=>{EB(V+40+i*6,-86,5,5,i%2?AM:BL);P(V+42+i*6,-84,INK)});R(V-2,-74,76,3,FV);R(V-6,-116,84,5,FV);R(V-6,-116,84,1,'#a8d8b8');R(V-6,-111,84,1,sh(FV,.4));cart('FERRY',V+36,-73,'#2c5a68','#ffe8a8');
R(V+34,-140,2,24,'#c8d0d8');R(V+24,-132,22,1,'#c8d0d8');R(V+30,-126,10,3,BL);EB(V+32,-144,6,6,RO);LB.push([V+34,-142,'#ff9080']);LB.push([V-2,-108,'#80f0a0'],[V+73,-108,'#ff8a80']);EB(V+58,-122,7,6,BL);R(V+60,-119,3,3,'#c8d0d8');
// chimenea y botes
R(324,-112,24,48,FC);R(341,-112,7,48,sh(FC,.2));R(324,-104,24,12,FV);R(341,-104,7,12,sh(FV,.25));R(322,-114,28,4,HI);R(328,-86,2,16,'#c8b890');R(334,-86,2,16,'#c8b890');
// popa: toldo, baranda y el palo que cierra
R(414,-64,6,64,BL);R(414,-64,2,64,BB);EB(413,-71,7,8,AM);R(410,-14,10,14,FV);R(410,-15,10,1,CR);R(356,-62,56,2,BL);for(let i=0;i<8;i++)pg(i%2?FV:BL,352+i*8,-64,360+i*8,-64,360+i*8,-55,356+i*8,-52,352+i*8,-55);
aire(-24,-190,w+48,200,'14');aire(X,-60,192,60,'20');aire(0,-22,154,22,'18')},
piso(w,h){R(0,3,w,7,'#b07850');N(ce(w/22),i=>{R(i*22,3,21,3,i%2?'#d8a070':'#cc9464');R(i*22-11,7,21,3,i%2?'#c48a5c':'#d09868')});R(0,10,w,5,CR);R(0,14,w,1,'#c0ae90');
R(0,15,w,26,'#2f7a5a');N(w/14,i=>R(i*14,15,1,26,'#286a50'));R(0,17,w,1,'#58a880');R(0,36,w,2,AM);R(0,38,w,5,'#a84a48');
N(9,i=>{const x=24+i*46;EB(x-9,18,18,17,AM);EB(x-7,20,14,13,'#ffe0a8');if(i%4===1){EB(x-5,24,11,9,GT[i%5]);pg(GT[i%5],x-5,27,x-5,21,x-1,25);pg(GT[i%5],x+1,25,x+5,21,x+5,27);P(x-2,28,INK);P(x+2,28,INK)}else if(i%4===3){R(x-5,27,11,1,C9);R(x-4,24,3,3,RO);EB(x+1,23,4,4,TU)}else if(i%4===2){for(let k=0;k<8;k++)R(x+4*cos(k*PI/4),26+4*sin(k*PI/4),2,2,'#a86a48');EB(x-3,24,6,6,'#c88a58')}else{EB(x-3,22,7,8,SK[i%5]);R(x-3,22,7,2,'#4a3438');P(x-1,26,INK);P(x+2,26,INK);R(x-4,30,9,3,[AZ,RO,TU][i%3])}});
Q([48,186,324],x=>{EB(x-3,20,8,18,'#4a4a60');EB(x-2,21,3,14,'#7a7a90')});
// bajo el agua: algas, caballitos de mar de la bahía, tortuga y cardumen
for(let y=43;y<h;y++)R(0,y,w,1,mix('#3a90c0','#1a3a78',clamp((y-43)/85,0,1)));R(0,43,w,1,'#d8f4f8');N(170,i=>R(hs(i,1)*(w-12),46+hs(i,2)*(h-48),4+hs(i,3)*9,1,i%4?'#4a9cc8':'#2a609c'));N(14,i=>{const x=8+i*30;pg('#8ad0e018',x,43,x+12,43,x-8,h,x-28,h)});
Q([[70,82],[82,78],[78,90],[92,86],[96,76],[60,90]],([x,y])=>{EB(x,y,8,4,'#f0c860');pg('#f0c860',x+7,y+2,x+10,y-1,x+10,y+5);R(x+3,y,1,4,C9);P(x+1,y+1,INK)});
Q([[196,72,'#f0a058'],[214,80,'#e8d070']],([x,y,c])=>{EB(x,y,6,5,c);R(x-3,y+2,4,1,c);EB(x+1,y+4,6,8,c);tl(c,2,x+4,y+11,x+3,y+15,x+1,y+16,x,y+14);P(x+2,y+1,INK);P(x+3,y-1,lt(c,.3));R(x+6,y+6,2,3,lt(c,.3))});N(5,i=>N(28,j=>P(188+i*11+2*sin(j*.25+i),h>100?72+j+i%2*4:h,'#3a8a70')));
EB(300,74,24,14,'#5a8a60');EB(303,75,17,8,'#8ab878');N(3,i=>R(306+i*5,77,3,3,'#5a8a60'));EB(292,77,9,7,'#a8c890');P(294,79,INK);pg('#a8c890',304,86,298,95,310,88);pg('#a8c890',318,86,326,93,322,84);
N(9,i=>EB(140+(i*37)%30+i*3,56+(i*13)%60,3,3,'#a8e0f0'));
R(0,0,w,1,'#fffbe8');R(0,1,w,1,'#f8e0b8');R(0,2,w,1,'#a86c48')},
vivo(w,t){N(2,n=>{capi(n);selfi(n);fotog(n);nene(n);tetera(n)});N(3,n=>delf(n));const m=mece(t),n=fl(t*2)%2;
// el agua sube y baja; la espuma corre hacia atrás
const ola=memo('ola',()=>draw(140,8,()=>{for(let x=0;x<140;x++){const y=3+rd(1.6*sin(x*PI/35)+1.2*sin(x*PI/14));P(x,y,'#ffffffb0');if(x%5<3)P(x,y+2,'#ffffff50')}})),es=memo('es',()=>draw(140,7,()=>{for(let x=0;x<140;x++){const y=2+rd(1.4*sin(x*PI/17.5));R(x,y,1,7-y,'#e8f8fcd0');if(x%7<4)P(x,y-1,BB)}}));
const pas=(c,v,y,a,b)=>{const o=((t*v)%140+140)%140;for(let x=a-o;x<b;x+=140){const s=max(0,a-x),q=min(140,b-x)-s;if(q>0)g.drawImage(c,rd(s),0,rd(q),c.height,rd(x+s),rd(y),rd(q),c.height)}};
pas(ola,16,-29+m*2,8,98);pas(ola,24,-17+m*2,8,98);pas(es,46,40+m,0,w);
const u=(t*.42)%2;if(u<1){const c=delf(u<.36?0:u<.66?1:2),h=rd(22*sin(u*PI)),x=rd(84+u*40);if(h>0)g.drawImage(c,0,0,24,min(18,h),x,-35-h,24,min(18,h));R(x+4,-35,14,1,'#ffffffc0');if(u<.2||u>.8){R(x+7,-38,1,2,'#ffffffc0');R(x+13,-39,1,3,'#ffffffc0')}}
D(selfi((t%2.6)<.4?1:0),60,-27);D(nene(n),10,-24);D(fotog((t%3.1)<.3?1:0),36,-27);
D(capi(fl(t*1.4)%2),246,-107);D(tetera(fl(t*1.2)%2),312,-47);
// banderines de proa al palo y salvavidas colgados, al compás
const bs=k=>memo('bs'+k,()=>draw(272,86,()=>{const Y=u=>80-74*u+34*u*(1-u)+(k-1)*2*sin(u*9);for(let x=0;x<268;x++)P(x,Y(x/268),MO);N(19,i=>{const x=8+i*14,y=rd(Y(x/268))+1,c=sh([RO,AM,AZ,BL,FV][i%5],.16),q=(k+i)%3-1;pg(c,x,y,x+8,y-2,x+8+q,y+7,x+q,y+8);if(i%2)R(x+3,y+2,3,3,i%5===3?RO:BL)})}));N(3,bs);D(bs(1+rd(m)),4,-146);if(nf>.02)al(nf*.45,()=>D(memo('bsn',()=>draw(272,86,()=>{D(bs(1),0,0);encima(()=>R(0,0,272,86,'#141a5c'))})),4,-146));
N(3,i=>{const q=(t*.3+i/3)%1;al(.4*(1-q),()=>D(memo('hu'+fl(q*3),()=>draw(16,14,()=>EB(0,0,7+fl(q*3)*4,6+fl(q*3)*3,'#f4f8fc'))),328+q*24,-122-q*24))});
nf=luz('ferry',F1,t)||0;N(4,i=>{const c=memo('al',()=>draw(9,12,()=>{R(4,0,1,4,HI);R(1,4,7,2,HI);EB(1,4,7,7,L0)}));D(c,[156,186,216,248][i]+rd(m*1.4),-60)})},
piezas:[{x:100,f:()=>S(46,31,()=>{ // cajón de chalecos: blandito, rebota
Q([[1,4,14],[14,2,17],[30,4,15]],([x,y,n],i)=>{EB(x,y,n,13,i%2?'#ffb03c':'#ff7a2c');R(x+n/2-1,y+1,2,11,'#fff070');R(x+2,y+3,4,1,'#ffd8a0')});R(3,1,40,3,CM);R(5,4,36,1,'#ff9a4c');
R(0,14,46,17,BB);R(0,14,46,2,CM);R(0,27,46,4,V3);R(41,16,5,15,'#c0cce0');EB(16,16,13,11,'#e8344c');EB(20,19,5,5,BB);Q([[21,16],[21,24],[16,20],[26,20]],([x,y])=>R(x,y,3,3,BB))}),pl:[[2,44,29,'b']]},
{x:350,f:()=>S(62,56,()=>{ // equipaje: baúl verde y valija encima
R(24,1,34,3,CM);R(24,4,34,22,'#ff9a3c');R(24,4,34,2,'#c86a1c');R(52,4,6,22,'#d8742c');R(30,4,3,22,'#a8502a');R(47,4,3,22,'#a8502a');EB(35,9,10,10,'#38b8d8');R(37,13,6,2,BB);pg(BB,38,12,40,9,42,12);
R(0,26,62,4,CM);R(1,30,60,26,V3);R(1,30,60,2,'#1c6a54');R(54,30,7,26,'#227a60');Q([8,46],x=>R(x,30,4,26,'#ffd04a'));R(26,34,12,9,'#ffd04a');R(30,38,4,3,'#7a4a20');R(1,53,60,3,'#1c6a54');Q([[17,46,'#ff6a8a'],[40,45,BB]],([x,y,c])=>EB(x,y-4,7,7,c))}),pl:[[0,62,31],[23,59,55]]}],
obst:[
{b:'st',x:42,f:()=>S(15,17,()=>{ // valija roja con calcomanías
tl('#4a5a78',2,5,5,5,1,11,1,11,5);R(0,5,15,11,'#f0384c');R(12,5,3,11,'#b81c38');R(0,5,15,1,'#ff9aa0');EB(2,7,5,5,'#ffe04a');R(8,11,4,3,'#4ad0f0');R(8,7,3,2,BB);R(1,16,3,1,'#4a5a78');R(11,16,3,1,'#4a5a78')})},
{b:'rl',v:34,x:212,n:8,fps:10,f:i=>memo('salv',()=>giro(8,(u,v,rr)=>{if(rr<9)return null;const k=fl((Math.atan2(v,u)+PI)/(2*PI)*7.99);return k===0?'#2f8ae0':k%2?BB:'#ff5a2c'}))[i]}, // salvavidas suelto
{b:'hg',x:268,y:[7,7],hb:[16,10],f:()=>S(17,50,()=>{ // campana de bronce con su cabo
R(4,0,9,3,'#4a7ab8');R(4,0,9,1,'#a8d0f8');L(8,3,8,28,'#f8f0d8',2);R(7,12,4,2,'#e8443c');R(6,27,6,4,'#c87a10');pg(A2,5,31,12,31,14,42,17,46,0,46,3,42);pg('#fff0a0',6,31,8,31,6,43,3,44);pg('#d8861c',11,31,12,31,14,42,17,46,13,46);R(0,45,17,2,'#ffe07a');EB(6,46,5,4,'#8a4a20')})}
]};
SYD.esc.ferry=F1;
}
camino(9, { st: 'bahiaSid', say: ['LA BAHÍA', 'THE HARBOUR', 'A BAÍA'], cartel: ['QUAY', '#2a78c0', '#fff4d8', '#2a5a48'], base: '#8ac8f0', bajo: '#54403c',
  salida: () => RK.salida({ wall: '#e0b070', line: '#b8804c', cap: '#f4ead8', capS: '#c8b8a0', frame: '#fff4e0', door: '#2f7a58', plain: 1 }),
  inicio: 'bondi', final: 'opera', mazo: ['sendero', 'piletas', 'terrazas', 'rocks', 'jardin', 'ferry'], foto: ['terrazas', 20], ...SYD });
}
