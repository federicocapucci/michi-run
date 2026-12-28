'use strict';
/* ============ Cuzco: el camino inca a Machu Picchu ============ */
{
const CUZ = { esc: {} };
/* Cuzco, parte A: el amanecer sobre las montañas (lejos), el tambo (inicio), la Puerta del Sol (final) y el sendero (cola). */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),N=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const D=(c,x,y)=>{x=rd(x);y=rd(y);g.drawImage(c,x,y);CUZ.ti&&CUZ.ti(c,x,y)},PI2=PI*2;
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)};
const sua=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
const tinte=c=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';R(-24,-260,500,520,c);g.globalCompositeOperation=q}; // tiñe solo lo ya pintado
const poli=(l,x)=>{for(let i=2;i<l.length;i+=2)if(x<=l[i]){const u=(x-l[i-2])/(l[i]-l[i-2]);return l[i-1]+(l[i+1]-l[i-1])*u}return l[l.length-1]};

/* ---------- lejos: noche azul lila, alba rosada y sol de oro. Tres lienzos por capa que se funden con av ---------- */
const LUZ=[
{ci:['#343a7c','#525aa2','#7a88c6','#a4aedc','#ccc4e4','#ecd0dc'],n:['#eceaf8','#c4cae8','#98a4d4','#7c88c0'],ve:'#98a4d6',m:['#3c5474','#4a6684','#5e7c94','#7c98a8'],ro:'#8c90b4',ni:'#e8ecfc',ri:'#d8e4fc'},
{ci:['#5a6ab4','#8c94cc','#ccaad0','#f4bcbc','#ffd4a8','#ffe4b4'],n:['#fff4ea','#f8d8d4','#d8b4c8','#ac98c0'],ve:'#e4bcc4',m:['#42646a','#507a72','#6a947e','#94b090'],ro:'#b4a09c',ni:'#fff0ec',ri:'#fff0e4',or:.35},
{ci:['#4c98d4','#84c0e4','#c4e0e0','#fcecbc','#ffd890','#ffc468'],n:['#fffcf2','#ffecca','#ecc2a8','#c8a4b0'],ve:'#ffdc9c',m:['#3a6a52','#4a7a5a','#6a9a62','#a8b860'],ro:'#b8a888',ni:'#fffaf0',ri:'#fffbe8',or:.8}];
// una montaña andina: las nervaduras bajan desde la cumbre y la luz viene de la derecha. alto(x) => [y, cumbre x, cumbre y]
const monte=(x0,x1,y1,alto,q,vk,o={})=>{const T=[];N(7,s=>{T[s]=[];for(let n=0;n<=8;n++){let c=s<4?q.m[s]:s===4?q.ro:s===5?q.ni:mix(q.ni,q.ci[2],.42);T[s][n]=mix(mix(c,q.ve,s>4?vk*.4:vk),q.n[1],n/8*(o.br??.8))}});
const pr=[];for(let x=x0;x<x1;x++){const [t,px,py]=alto(x);pr.push([rd(t),px,py])}
for(let y=-190;y<y1;y++){let a=null,xa=0;for(let x=x0;x<=x1;x++){let c=null;if(x<x1){const [t,px,py]=pr[x-x0];if(y>=t){
const an=(x-px)/(y-py+20)*4.2+sin(y*.09+px)*.5+sin(y*.23+px*2)*.22,i=fl(an),f=an-i,m=hs(fl((x+fl(y/3)%2*2)/4),fl(y/3)); // espolones: una cara al sol y otra en sombra, con matas
let s=(f>.42+hs(i,px)*.25?2.1:.5)+(hs(i,px+2)-.5)*1.1+(m-.5)*1.5;if(y-t<2)s+=1;s=clamp(fl(s),0,3);
if(o.nieve){const z=(x-px)/(y-py+30)*2.1+sin(y*.05+px)*.4+hs(fl(y/4),px)*.16,j=fl(z),w=z-j,l=o.nieve+hs(fl(an*3),3)*30+(w>.5?8:-10),b=w>.3+hs(j,px)*.5-(x>px?.2:-.2);s=y<l?b?5:6:b?m>.6?5:4:m>.7?6:1}else if(m>.66&&hs(i,fl(y/9))>.6&&f<.6)s=4;
c=T[s][clamp(fl(((y-y1)/(o.bh||60)+1)*9),0,8)]}}if(c!==a){if(a)R(xa,y,x-xa,1,a);a=c;xa=x}}}};
const MF=480,sierra=(pk,rug)=>x=>{let b=[1e9,0,0];for(const [px,h,w,e=1.5] of pk)for(const d of [-MF,0,MF]){const u=abs(x-px-d)/w;if(u<1){const y=-h*(1-u**e);if(y<b[0])b=[y,px+d,-h]}}b[0]+=rug*(sin(x*PI2/MF*17)+sin(x*PI2/MF*41+1)*.7+hs(((fl(x/2)%240)+240)%240)*.8);return b};
// mar de nubes: filas de copos, cada uno con lomo claro y panza en sombra
const copo=(x,y,w,h,n)=>{const l=[[0,0,1],[-.3,.14,.62],[.32,.12,.66],[-.08,-.2,.6]];for(const [k,c,b] of [[1,n[2],2],[1,n[1],0],[.72,n[0],-1]])for(const [a,d,m] of l){const W=w*m*k,Z=h*m*k;EB(x+a*w-W/2-(b<0?w*.03:0),y+d*h-Z/2+b-(b<0?h*m*.12:0),W,Z,c)}};
const mar=(w,h,n,sd,fil=4,am=9,k=1)=>draw(w,h,()=>{const d=(h-am-16*k)/fil;N(fil,j=>{const nn=[mix(n[0],n[1],j/fil*.8),mix(n[1],n[2],j/fil*.6),mix(n[2],n[3],j/fil*.4)],m=ce(w/(21*k+j*7));R(0,am+13*k+j*d,w,h,nn[1]);N(m,i=>{const x=(i+hs(i,sd+j)*.7)*w/m,r=(18+hs(i,sd+j+9)*30)*k,y=am+9*k+j*d-hs(i,sd+j+5)*am*.6;for(const e of [-w,0,w])copo(x+e,y,r*1.3,r*.56,nn)})})});
const banco=(w,h,n,sd)=>draw(w,h,()=>{N(8,j=>{const y=30+j*(h-30)/8,f=j/8,nn=[mix(n[0],n[1],f*.7),mix(n[1],n[2],f*.5),mix(n[2],n[3],f*.3)],b=w-46-15*sin(j*2.1+sd)-hs(j,sd)*14;R(0,y+8,b-14,h/8+6,nn[1]);N(w/34,i=>{const x=b-i*38-hs(i,j+sd)*16,r=34+hs(i,j+sd+4)*32;copo(x,y+hs(i,j+sd+2)*10,r*1.35,r*.62,nn)})})});
const llamita=n=>draw(64,64,()=>{const c=n[0],s=n[1];EB(6,28,42,20,c);for(const x of [10,16,36,42])R(x,42,4,16,x%4?s:c);pg(c,36,34,40,10,50,10,49,40);EB(38,3,18,13,c);EB(48,8,13,7,s);R(41,0,3,6,c);R(46,0,3,6,s);EB(1,28,12,9,s);R(10,44,34,2,s);P(50,8,n[2]);R(8,60,44,1,n[2]);R(14,62,28,1,n[2])}); // en el celular, una nube con forma de llama
const jiron=(n,i)=>draw(74,16,()=>{const w=40+i*12;N(4,j=>{const a=hs(i,j)*12+(j===1?0:7),b=hs(i,j+5)*14+(j===1?0:6);R(a,4+j*2,w-a-b,2,n[j>2?1:0]);R(a+8,3+j*2,(w-a-b)*.4,1,n[0])});R(12,13,w*.6,1,n[2])});
const VF=400,rio=x=>34+8*sin(x*PI2/VF)+4*sin(x*PI2/VF*2+1);
const valle=q=>draw(VF,150,()=>{const c=q.m.map(v=>mix(v,q.ve,.22));R(0,12,VF,140,c[1]);N(150,i=>{const x=hs(i,31)*VF,y=6+hs(i,32)*20;for(const d of [-VF,0,VF])EB(x+d,y,9+hs(i,33)*9,7,c[i%3])});
N(420,i=>{const x=hs(i,34)*VF,y=26+hs(i,35)*120;EB(x,y,6+hs(i,36)*6,4,c[i%4===0?2:i%2])});
N(VF,x=>{const y=rd(rio(x)),e=rd(8+2*sin(x*PI2/VF*3));R(x,y-13,1,3,mix(q.ro,q.ve,.2));P(x,y-13,q.n[1]);if(x%4===0)P(x,y-14,c[0]);R(x,y-1,1,e+2,c[0]);R(x,y,1,e,mix(q.ri,q.ve,.25));P(x,y+1,q.ri);if(hs(fl(x/5),2)>.4)P(x,y+3,q.n[0]);if(hs(fl(x/7),3)>.5)P(x,y+5,q.ri)})});
// la ciudadela: Huayna Picchu, el cerro del Intihuatana, la plaza, los templos y los andenes. y = 0 es el pie
const LOMO=[0,30,20,0,58,-24,92,-34,108,-48,116,-54,128,-54,138,-46,152,-42,200,-40,250,-41,290,-33,326,-10,350,16,360,30];
const casita=(x,y,w,h,c,te)=>{R(x,y-h,w,h,c[1]);R(x+w-2,y-h,2,h,c[0]);if(te){pg(te,x-1,y-h+1,x+w/2,y-h-w*.55,x+w+1,y-h+1)}else pg(c[1],x,y-h,x+w/2,y-h-w*.45,x+w,y-h);if(!te)L(x+w/2,y-h-w*.45,x+w-1,y-h-1,c[0]);R(x+w*.36,y-3,2,3,c[3]);if(w>8)P(x+w*.7,y-h+1,c[3]);R(x,y,w,1,c[2])};
const ciudad=q=>draw(360,190,()=>{g.translate(0,150);const o=q.or||0,pie=[128,-40,140,-54,150,-70,157,-88,166,-101,176,-114,186,-122,194,-125,203,-122,211,-112,217,-96,226,-82,238,-66,250,-54,268,-42,284,-34],chi=[92,-30,104,-46,113,-60,124,-71,132,-73,141,-68,150,-54,162,-38];
const ru=x=>1.5*sin(x*.9)+hs(fl(x/2),8)*2.4;monte(92,162,0,x=>[poli(chi,x)+ru(x),131,-75],q,.26,{bh:90,br:.5});monte(128,284,0,x=>[poli(pie,x)+ru(x),195,-127],q,.1,{bh:80,br:.35});
const s=[mix('#fff0cc',q.ve,.12+.2*(1-o)),mix('#c8bca0',q.ve,.2),mix('#9c9284',q.ve,.12),mix('#4c4658',q.ve,.12)],v=[mix('#b4cc68',q.ve,.15),mix('#82aa54',q.ve,.16),mix('#588a50',q.ve,.14),mix('#3c6a4c',q.ve,.14)];
N(9,i=>{const x=184+hs(i,3)*16,y=-117+i*2.2;R(x,y,5+hs(i,4)*5,1,s[i%2])}); // andencitos en la cumbre
for(let x=4;x<356;x++){const T=rd(poli(LOMO,x)),ci=x>132&&x<296;for(let y=T;y<40;y++){const k=y-T,b=(k+rd(2*sin(x*.05)))%6;let c;const lim=(ci?50:42)+rd(4*sin(x*.11)+hs(fl(x/3),2)*7);if(k>lim){const r=hs(fl(x/4+sin(y*.2)),fl(y/7));c=r>.66?v[2]:r>.3?v[3]:mix(v[3],'#2c4a4c',.4)}else if(ci&&k<27)c=v[1];else c=b<2?(b?v[1]:v[0]):b===5?s[3]:hs(fl(x/3),fl(k/6))>.4?s[1]:s[2];if(x>300&&c===s[1])c=s[0];P(x,y,c)}}
EB(188,-33,64,9,v[0]);EB(196,-32,48,6,mix(v[0],'#fff4b0',.25));R(216,-31,1,4,v[2]);EB(213,-35,7,5,v[2]); // la plaza y su árbol
// calles de casas: filas que siguen el lomo
for(const [y,a,b,d,k] of [[-39,150,290,10,1],[-33,146,186,10,2],[-33,254,300,10,3],[-24,150,304,11,4],[-16,160,308,12,5]])for(let x=a,i=0;x<b;x+=d,i++){if(hs(i,k)<.12)continue;const yy=y+rd(max(0,(x-262)*.28)),w=7+fl(hs(i,k+7)*4);casita(x,yy,w,4+fl(hs(i,k+3)*2),s,hs(i,k+5)>.86?mix('#d8b468',q.ve,.1):0)}
// cerro del Intihuatana: pirámide de andenes con la piedra que ata al sol
N(5,j=>{const m=9+j*4;R(122-m,-54+j*4,m*2,3,s[1]);R(122+m*.3,-54+j*4,m*.7,3,s[0]);R(122-m,-55+j*4,m*2,1,v[0])});R(117,-58,11,4,s[1]);R(124,-58,4,4,s[0]);pg(s[0],120,-58,121,-66,124,-66,125,-58);P(120,-60,s[2]);R(120,-59,1,2,s[2]);
R(140,-46,19,9,s[1]);R(140,-46,19,1,s[0]);N(3,i=>pg(s[3],142+i*6,-39,143+i*6,-44,145+i*6,-44,146+i*6,-39)); // Tres Ventanas
EB(168,-31,17,9,s[2]);R(168,-27,17,9,s[1]);R(180,-27,5,9,s[0]);EB(168,-31,17,7,s[2]);EB(170,-30,13,4,v[2]);R(168,-28,17,1,s[0]);R(173,-25,2,4,s[3]);R(179,-25,2,4,s[3]); // Templo del Sol, la torre redonda
tl(s[0],1,146,-14,150,-4,148,6,154,16);N(16,i=>P(236+(i&1),-26+i*2,s[0])); // escalinatas
casita(54,-24,15,7,s,mix('#d8b468',q.ve,.08));R(50,-24,24,1,v[0]); // la casa del guardián
for(const [x,y] of [[204,-28],[210,-27],[226,-28],[40,-12],[88,-28]]){R(x,y-2,4,2,'#fff4e4');R(x,y-5,1,3,'#fff4e4');P(x+3,y,s[2]);P(x+1,y,s[2])}
});
const rayos=()=>draw(400,300,()=>{N(9,i=>{const a=2.05+i*.2,b=a+.09,r=330;for(const m of [1,.72])pg('#fff2b418',290,90,290+cos(a)*r*m,90+sin(a)*r*m*.8,290+cos(b)*r*m,90+sin(b)*r*m*.8)})});
const condor=(f,c)=>memo('con'+f+c,()=>draw(48,20,()=>{const k=f?4:0;pg(c,1,3+k,6,2+k,19,8,28,8,41,2+k,46,3+k,38,8+k*.6,28,13,19,13,9,8+k*.6);N(4,i=>{L(5+i*2,4+k+i,i*1.5,1+k+i*2,c);L(42-i*2,4+k+i,47-i*1.5,1+k+i*2,c)});pg('#dcd8ec',10,6+k*.7,20,9,20,11,12,9+k*.5);pg('#dcd8ec',37,6+k*.7,27,9,27,11,35,9+k*.5);pg(c,20,11,27,11,28,18,19,18);R(21,7,5,2,'#fffaf0');R(22,4,3,3,'#b8687a')}));
let va=0,uu=-1e9,tt=0;
CUZ.lejos=(F,u,av)=>{
const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t; // que la luz no salte
const v=H>W,k=clamp((va-.06)/.8,0,1)*2,a=min(1,fl(k)),e=k-a,al=v?64:0,id=W+'x'+H,es=v?1.35:1;
const capa=(n,f)=>LUZ.map((q,i)=>memo('l'+n+i+id,()=>f(q,i)));
const pone=(c,Q,off,y,cruza)=>{const x0=-((rd(off)%Q+Q)%Q);for(const [cv,m] of [[c[a],cruza?1-e:1],[c[a+1],e]]){if(m<=0)continue;g.globalAlpha=m;for(let x=x0;x<W;x+=Q)D(cv,x,rd(y))}g.globalAlpha=1};
const hz=F-34-al;
const cielo=capa('ci',(q,i)=>draw(W,H,()=>{GRAD(0,0,W,hz+10,q.ci,q.ci.length*4);R(0,hz+10,W,H,q.n[1]);if(i<2)N((v?90:46)*(i?.3:1),j=>{const y=hs(j,52)*hz*(i?.3:.62);P(hs(j,51)*W,y,j%4||i?'#c8ccf4':'#ffffff');if(!i&&j%11===0){const x=rd(hs(j,51)*W);R(x-1,y,3,1,'#dfe4ff');R(x,y-1,1,3,'#dfe4ff')}})}));
const nev=capa('nev',q=>draw(MF,180,()=>{g.translate(0,180);monte(0,MF,0,sierra([[70,96*es,120,1.1],[150,120*es,110,1.2],[215,88*es,90,1.1],[330,104*es,120,1.15],[420,84*es,96,1.1]],1.2),q,.5,{nieve:-62*es,bh:90})}));
const le=capa('le',q=>draw(MF,150,()=>{g.translate(0,150);monte(0,MF,0,sierra([[30,64*es,76],[118,86*es,64,1.9],[200,58*es,80],[290,78*es,58,2],[372,92*es,72,1.7],[446,60*es,70]],1.5),q,.4,{bh:70})}));
const ce_=capa('ce',q=>draw(MF,130,()=>{g.translate(0,130);monte(0,MF,0,sierra([[64,62*es,70,2],[150,44*es,80],[232,80*es,56,2.2],[320,40*es,80],[404,70*es,66,1.9]],1.8),q,.18,{bh:44})}));
// todas las capas se hornean en la primera llamada
const va_=capa('va',valle),lla=capa('lla',q=>llamita(q.n)),m1=capa('m1',q=>mar(480,64,q.n,1,3,9)),m2=capa('m2',q=>mar(560,70,q.n,20,3,11,1.2)),m3=capa('m3',q=>mar(520,130,q.n,40,6,12,1.4)),ji=[0,1,2].map(i=>capa('ji'+i,q=>jiron(q.n,i)));
const bh=196,bw=rd(W*.5+70),bi=capa('bi',q=>banco(bw,bh,q.n,3)),bd=capa('bd',q=>draw(bw,bh,()=>{g.translate(bw,0);g.scale(-1,1);g.drawImage(banco(bw,bh,q.n,11),0,0)})),cd=capa('cd',(q,i)=>i?ciudad(q):draw(1,1,()=>{})),ra=memo('ray',rayos),
so=memo('sol',()=>draw(140,140,()=>{for(const [m,c] of [[68,'#fff0a014'],[50,'#fff0a020'],[34,'#fff4b438'],[22,'#fff8cc70']])EB(70-m,70-m,m*2,m*2,c);EB(58,58,24,24,'#fffbe0')}));for(const f of [0,1])for(const c of ['#3a3560','#54406a'])condor(f,c);
pone(cielo,W,0,0);
N((v?6:3),i=>{const w=W+90,x=((i*131+t*(1.4+i*.4)-u*.02)%w+w)%w-80,y=v?hz*[.06,.5,.66,.44,.76,.58][i]:18+i*21;pone(ji[i%3],1e4,-x,y,1)});
if(v)pone(lla,1e4,-(W*.56+sin(t*.05)*10),hz*.17,1);
const ent=sua((va-.5)/.13),ab=sua((va-.72)/.2),luz=sua((va-.84)/.13),cx=rd(W*.54-184+(1-va)*40),cy=F-12-al;
if(ab>0){g.globalAlpha=min(1,ab*1.4);D(so,cx+234-70,cy-64-28*sua((va-.76)/.24)-70);g.globalAlpha=1}
pone(nev,MF,u*.025+60,F-14-al*1.1-180);pone(m1,480,u*.04+t*1.5,F-64-al*1.2);
if(ent<1||ab<=0){pone(le,MF,u*.06,F-10-al-150);pone(m2,560,u*.09+t*2.4,F-46-al);pone(ce_,MF,u*.12,F-14-al*.7-130)}else pone(m2,560,u*.09+t*2.4,F-52-al);
const vy=rd(F-60-al*.6);pone(va_,VF,u*.18,vy);
{const c0=((t*22-u*.18)%(VF+200)+VF+200)%(VF+200)-100;N(4,i=>{const x=rd(c0-i*13),y=rd(vy+rio(x+u*.18)-19);if(x<W&&x>-14){R(x,y,12,6,'#2f6ac8');R(x,y,12,1,'#8ab8f0');R(x+1,y+2,10,2,'#ffe49a');R(x,y+5,12,1,'#f0b030')}})} // el tren azul
if(ent>=1){const c=cd;if(a){D(c[1],cx,cy-150);g.globalAlpha=max(e*.6,luz);D(c[2],cx,cy-150);g.globalAlpha=1}if(luz>0){g.globalAlpha=luz*(.8+.2*sin(t*.8));D(ra,cx+234-290,cy-92-90);g.globalAlpha=1}}
pone(m3,520,u*.24+t*4,F-20-al*.5+(ent>=1?-2:0));
if(ent>0){const y=cy-142+(1-ent)*(150+al)+ab*34,s=ab*(bw-(v?16:52));for(const [b,x] of [[bi,-s],[bd,W-bw+s]]){pone(b,1e4,-x,y);if(y+bh<H)pone(m3,520,u*.24+t*4,y+bh-30)}}
{const T=v?hz*.5:32,x=W*.21+sin(t*.13+1)*W*.12,y=T+sin(t*.31)*(v?30:8);D(condor(sin(t*.9)>.6?1:0,va<.4?'#3a3560':'#54406a'),x-25,y)}
};
/* ---------- piezas del camino (y = pie de cada cosa) ---------- */
const Q=['#d8ceb8','#b0a894','#8e8778','#5c5664'],MU=['#a8bc64','#7a9a4a','#55783e'],RO='#c83a5a',AM='#f0b030',TU='#2f9a9a',MD='#5a4a90',NA='#e8783a',CR='#fff4dc',PJ='#d8b060',MA='#8a5c3c',TX=[RO,AM,TU,'#f07898',MD,CR];
const G0='#e8954a',G1='#6a6474',G2='#f4e6d0',G3='#a89cac',G4='#c08058';
const som=(c,k=.28)=>mix(c,'#4a4478',k);
// muro inca: piedras de muchos lados que encajan sin mezcla (celdas irregulares, luz arriba y sombra abajo)
const inca=(x0,y0,w,h,o={})=>{const cw=o.cw||13,ch=o.ch||9,s=o.s||1,c=o.c||Q,C=[-.14,0,.1,.18].map(k=>k<0?lt(c[1],-k):mix(c[1],c[2],k*4)),W2=w+2,id=[];
const cel=(x,y)=>{const j=fl(y/ch);let a=9,b=9,n=0;for(let q=j-1;q<=j+1;q++){const i=fl((x-(q&1?cw/2:0))/cw);for(let p=i-1;p<=i+1;p++){const dx=abs(x-((p+.5+(hs(p,q*3+s)-.5)*.62)*cw+(q&1?cw/2:0)))/cw,dy=abs(y-(q+.5+(hs(p+7,q*5+s)-.5)*.5)*ch)/ch,d=max(dx,dy)*.72+(dx+dy)*.28;if(d<a){b=a;a=d;n=p*131+q}else if(d<b)b=d}}return b-a<.085?null:n};
for(let y=-1;y<=h;y++)for(let x=-1;x<=w;x++)id.push(cel(x,y));
N(h,y=>{let a='',xa=0;for(let x=0;x<=w;x++){let k='#';if(x<w){const p=(y+1)*W2+x+1,n=id[p];if(n===null)k=c[3];else if(id[p-W2]===null||id[p-1]===null)k=c[0];else if(id[p+W2]===null||id[p+1]===null)k=c[2];else k=hs(x+x0,y)>.93?c[2]:C[fl(hs(n,s)*4)]}if(k!==a){if(a)R(x0+xa,y0+y,x-xa,1,a);a=k;xa=x}}})};
const trap=(x,y,w,h,c,k=.16)=>pg(c,x-w/2+w*k,y-h,x+w/2-w*k,y-h,x+w/2,y,x-w/2,y); // trapecio: la forma de todo vano inca
const vano=(x,y,w,h,luz)=>{trap(x,y,w+5,h+3,Q[0]);trap(x,y,w,h,luz?'#ffcf70':'#3c3450');R(x-w/2-1,y-h-5,w+2,4,Q[1]);R(x-w/2-1,y-h-5,w+2,1,Q[0])};
const musgo=(x,y,w,s=1)=>{N(w,i=>{const k=hs(fl(i/3),s+x);if(k>.35)R(x+i,y,1,1+k*4,MU[k>.75?0:1])})};
const pasto=(x,y,n=5,c=MU)=>{N(n,i=>L(x+i*2-n,y,x+i*3-n*1.5,y-3-hs(i,x)*5,c[i%3]))};
const ichu=(x0,x1,yt,yb,m=10)=>{for(let y=yt;y<yb+5;y++){const u=clamp((y-yt)/(yb-yt),0,1),a=x0+m*(1-u),b=x1-m*(1-u);for(let x=rd(a);x<b;x++){const k=hs(x,2);if(y>yb+k*5)continue;const f=hs(x,fl((y+k*20)/7)),e=(y-yt)%11;P(x,y,e===10&&f>.3?'#94703c':['#a07c40','#c09850',PJ,PJ,'#f0d488'][fl(f*5)])}}R(x0+m-3,yt-2,x1-x0-m*2+6,4,'#b48c48');N((x1-x0-m*2)/8,i=>R(x0+m+i*8,yt-3,3,5,'#e8c878'))};
const banda=(x,y,w,h,s=0)=>{N(h,i=>R(x,y+i,w,1,TX[(i+s)%6]));for(let i=1;i<w-2;i+=4)R(x+i,y+(h>>1),2,1,CR)}; // aguayo
const chullo=(x,y,w,c=RO)=>{const m=w/2;R(x-m,y-3,w,3,c);R(x-m+1,y-5,w-2,2,CR);R(x-m+2,y-7,w-4,2,c);for(let i=0;i<w-2;i+=2)P(x-m+1+i,y-5,TU);R(x-1,y-10,3,3,AM);R(x-m-1,y,2,5,c);R(x+m-1,y,2,5,c);R(x-m-1,y+5,1,3,AM);R(x+m,y+5,1,3,AM)};
// michi parado o sentado, con chullo, montera o poncho
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||G0,cl=lt(c,.45),co=som(c,.35),h=o.sit?18:22,T=y-h,p=o.p;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-10,x-d*7,y-12);
if(o.sit){EB(x-6,y-9,13,9,c);R(x-4,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
if(p){pg(p,x-4,T+9,x+5,T+9,x+8,y-(o.sit?2:5),x-7,y-(o.sit?2:5));for(const [k,q] of [[5,CR],[3,AM],[2,TU]])R(x-7+(k>4?1:0),y-(o.sit?2:5)-k,14-(k>4?2:0),1,q)}else{R(x-4,T+9,9,h-13,c);EB(x-1,T+10,5,6,cl)}
EB(x-7,T,15,11,c);if(o.g)chullo(x+.5,T+3,13,o.g);if(o.m){R(x-7,T-2,15,3,o.m);R(x-7,T+1,15,1,AM);R(x-4,T-4,9,2,o.m);tl('#3a3040',2,x-d*6,T+7,x-d*7,T+14)}
pg(c,x-7,T+4,x-7,T-4,x-2,T+1);pg(c,x+3,T+1,x+7,T-4,x+7,T+4);P(x-6,T-1,'#f0a0a0');P(x+6,T-1,'#f0a0a0');
if(!o.esp){const e=x+d*2;EB(e-3,T+6,7,4,cl);if(o.z){R(e-4,T+5,2,1,INK);R(e+3,T+5,2,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co)}
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],som(p||c,i?.12:.3),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
// llama (o vicuña) mirando a la izquierda
const llama=(x,y,o={})=>{const c=o.c||'#f4ead8',s=som(c,.22),v=o.v,h=v?9:11;for(const a of [-9,-5,6,10]){R(x+a,y-11,2,11,a%2?c:s);R(x+a,y-1,2,1,'#5a4a50')}EB(x-12,y-20,26,h+1,c);EB(x-6,y-12,18,4,s);EB(x+11,y-20,6,7,s);if(!v)N(7,i=>EB(x-11+i*3.4,y-12+(i%2),5,4,i%3?c:s));
const b=o.b||0;pg(c,x-13,y-10,x-15,y-30+b,x-9,y-30+b,x-5,y-14);if(v)EB(x-14,y-17,7,8,CR);EB(x-20,y-35+b,12,8,c);EB(x-22,y-32+b,7,5,lt(s,.35));P(x-22,y-31+b,INK);R(x-20,y-28+b,3,1,'#8a6a70');R(x-16,y-33+b,2,2,INK);R(x-13,y-39+b,2,6,c);R(x-10,y-39+b,2,6,s);
if(!v){P(x-13,y-39+b,o.t||RO);R(x-14,y-35+b,2,3,o.t||RO);R(x-9,y-36+b,2,3,AM);if(o.t!==0){R(x-15,y-24,8,2,RO);N(3,i=>EB(x-15+i*3,y-22,3,4,[AM,TU,'#f07898'][i]))}}
if(o.al){banda(x-4,y-22,12,8);R(x-3,y-15,11,8,o.al);R(x-3,y-15,11,1,lt(o.al,.4));R(x-3,y-8,11,1,som(o.al));N(4,i=>R(x-2+i*3,y-12,1,3,CR));R(x-1,y-26,8,5,PJ);R(x+2,y-26,1,5,MA)}};
const dorm=(x,y,c)=>{const s=som(c);EB(x-8,y-7,17,8,c);for(const a of [-1,2,5])R(x+a,y-7,1,3,s);tl(s,2,x+8,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,3,1,INK);R(x-4,y-4,3,1,INK);P(x-6,y-2,'#d06a6a')};
const vizc=(x,y,d=1,c='#9c8c94')=>{const s=som(c,.4);tl(s,2,x+d*7,y-2,x+d*12,y-2,x+d*13,y-7,x+d*10,y-8);EB(x-8,y-9,16,9,c);EB(x-4,y-3,10,3,lt(c,.5));EB(x-d*7-5,y-12,10,9,c);EB(x-d*9-3,y-7,7,4,lt(c,.5));for(const a of [-2,2])R(x-d*7+a-1,y-18+abs(a-d),3,8,a*d>0?s:c);P(x-d*7,y-15,'#e8b0a8');R(x-d*9-1,y-8,3,1,INK);R(x-d*5-1,y-8,2,1,INK);P(x-d*10,y-6,'#d07a7a');L(x-d*10,y-5,x-d*14,y-3,INK);L(x-d*10,y-6,x-d*14,y-7,CR)}; // vizcacha dormilona, de bigotes largos
const orq=(x,y,c='#e868b0')=>{pasto(x,y,4);tl(MU[2],1,x,y,x+1,y-9,x+5,y-13);for(const [a,b] of [[1,-10],[5,-14]]){EB(x+a-3,y+b-2,7,4,c);R(x+a,y+b-3,1,6,lt(c,.4));P(x+a,y+b,AM)}};
const helecho=(x,y,n=5)=>{N(n,i=>{const a=(i-(n-1)/2)*4;N(9,k=>{const u=k/8,X=x+a*u*1.4,Y=y-9*u+(abs(a)>5?u*u*5:0);R(X-1,Y,3-u*2,1,MU[(i+k)%3])})})};
// el suelo: lajas, muro de encaje y, debajo, las capas de un andén de verdad (tierra, arena, cascajo y piedra grande)
const suelo=(e,w,h,s,tin)=>{const q=['#6a5244','#a88c5c','#8a7c70','#5c5464'];R(0,8,w,h,q[0]);
N(w,x=>{const o=rd(3*sin(x*PI2/w*2)+1.5*sin(x*PI2/w*5));for(const [y,b,c] of [[62,24,q[0]],[84,12,q[1]],[96,20,q[2]],[116,h,q[3]]])R(x,y+o,1,b,c);R(x,84+o,1,1,'#c8a870');R(x,96+o,1,1,'#6c6060')});
N(w*.9,i=>{const x=hs(i,s)*w,k=i%4;if(k===0)R(x,66+hs(i,s+1)*14,3,1,'#8a6c54');else if(k===1)P(x,86+hs(i,s+1)*8,'#d8bc84');else{const y=98+hs(i,s+2)*16;EB(x,y,5,3,k===2?'#a89c8c':'#746a68')}});
for(let i=0;i<w/16;i++)N((h-112)/14,j=>{const x=i*16+(j%2)*8+hs(i,j)*4,y=121+j*14+hs(i,j+s)*4;EB(x,y,13,10,'#7a7278');EB(x+1,y,10,5,'#948c8c')});
inca(0,11,w,50,{cw:17,ch:12,s});N(w/9,i=>{const k=hs(i,s+3);if(k>.4)musgo(rd(k*(w-14)),11+fl(hs(i,s+4)*4)*12,12,i)});N(w/40,i=>helecho(20+i*40+hs(i,s)*14,61+hs(i,s+6)*6,5));
N(w/14,i=>{const x=i*14,b=min(13,w-x);R(x,3,b,8,Q[hs(i,s)>.5?1:2]);R(x,3,b,1,Q[1]);R(x+b,3,1,8,Q[3]);if(hs(i,s+8)>.55)musgo(x,8,b,i)});R(0,10,w,1,Q[3]);
let p=perfilE(e,0);N(w,x=>{const v=perfilE(e,x+.5);if(rd(v)!==rd(p)){R(x,2,1,9,Q[3]);R(x+1,2,1,8,Q[0])}p=v});
R(0,0,w,1,'#fffaea');R(0,1,w,1,CR);R(0,2,w,1,'#c8bca4');if(tin)tinte(tin)};
const cuevita=(x,y,w,h)=>{EB(x-w/2-2,y-h-2,w+4,h+4,'#4a3a40');EB(x-w/2,y-h,w,h,'#2c2438');R(x-w*.36,y-3,w*.72,3,'#6a5244')};
const cuy=(x,y,c='#d89050')=>{EB(x-6,y-7,13,7,c);EB(x-1,y-7,5,7,CR);EB(x-8,y-7,7,6,c);P(x-7,y-5,INK);P(x-4,y-7,'#f0a0a0');P(x-8,y-3,'#d06a6a')};

/* ---------- tambo: la posada donde arranca el camino. Un chasqui GIGANTE se estira antes de salir a correr ---------- */
const cara=n=>memo('cara'+n,()=>draw(84,82,()=>{g.translate(42,76);const c=G0,o=som(c,.32),cl=G2;
EB(-31,-50,62,48,c);for(const [x,y] of [[-31,-22],[-29,-15],[23,-22],[21,-15]])R(x,y,9,2,o);
for(const d of [-1,1]){R(d*28-4,-36,8,20,RO);R(d*28-4,-30,8,2,AM);R(d*28-4,-24,8,2,TU);tl(CR,2,d*28,-16,d*29,-4);EB(d*29-4,-5,9,8,AM)} // orejeras
pg(RO,-31,-30,-29,-44,-20,-56,-6,-62,6,-62,20,-56,29,-44,31,-30);R(-31,-34,62,5,CR);N(10,i=>{pg(TU,-30+i*6,-30,-27+i*6,-34,-24+i*6,-30)});R(-28,-43,56,5,AM);N(7,i=>{R(-26+i*8,-42,4,3,MD);P(-25+i*8,-41,CR)});N(5,i=>EB(-19+i*8,-53,6,6,i%2?TU:CR));EB(-7,-73,14,13,AM);N(5,i=>L(0,-67,-6+i*3,-73+abs(i-2),'#ffd878'));
for(const d of [-1,1]){pg(c,d*30,-36,d*33,-62,d*13,-50);pg('#f0a0a0',d*27,-42,d*30,-56,d*18,-49)}
EB(-15,-20,30,17,cl);EB(-3,-19,7,5,'#d0607a');for(const d of [-1,1]){for(const y of [-12,-9])L(d*14,y,d*30,y-2+(y+12),CR);EB(d*23-5,-17,10,5,'#f4a088');
if(n)tl(INK,2,d*20,-28,d*12,-24,d*20,-20);else{EB(d*15-5,-29,11,12,CR);EB(d*15-3,-27,7,9,INK);R(d*15-1,-26,2,3,CR)}}
if(n){R(-7,-12,14,5,'#8a3048');R(-6,-12,12,2,CR);R(-3,-9,6,2,'#f07888')}else{tl(INK,1,-7,-12,-3,-9,0,-12,3,-9,7,-12);EB(-2,-9,6,7,'#f07888')}}));
const gigante=X=>{const c=G0,o=som(c,.3);tl(o,8,X+26,-8,X+42,-12,X+44,-26,X+38,-32);pg(RO,X-24,-62,X+24,-62,X+33,-6,X-33,-6);for(let j=0;j<3;j++)N(8,i=>{const x=X-24+i*6,y=-34+j*6;R(x,y,6,6,[CR,TU,AM,MD,'#2c2438'][(i*2+j*3)%5]);R(x+2,y+2,2,2,TX[(i+j)%6])});R(X-27,-37,54,2,AM);R(X-29,-16,58,2,AM);
for(const d of [-1,1]){EB(X+d*22-17,-35,34,35,c);EB(X+d*22-14,-32,28,31,lt(c,.35));EB(X+d*22-8,-17,17,13,'#f09aa0');for(const [a,b] of [[-11,-22],[-5,-28],[3,-28],[9,-22]])EB(X+d*22+a-1,b,6,7,'#f09aa0'); // las plantas de los pies
tl(som(RO,.15),11,X+d*25,-56,X+d*37,-44);tl(c,9,X+d*37,-44,X+d*36,-36);EB(X+d*34-8,-43,16,12,c);for(const a of [-3,1])R(X+d*34+a,-38,1,5,o)}};
const salto=n=>memo('sal'+n,()=>draw(30,34,()=>{const u=n?3:0;michi(15,32-u,{c:G3,p:TU,g:RO,br:n?[[-9,-3],[10,-3]]:[[-9,16],[10,16]]});if(n)for(const d of [-1,1])L(15+d*3,26,15+d*6,29,G3,2)}));
const teje=n=>memo('tej'+n,()=>draw(56,28,()=>{pg(TX[0],8,22,8,13,38,15,38,21);N(15,i=>R(9+i*2,14+i*.12,2,8-i*.1,TX[(i>>1)%6]));for(let i=0;i<7;i+=2)R(10+i*4,17,2,2,CR);L(8,12,8,23,MA,2);L(2,17,8,17,CR);michi(43,27,{c:G4,d:-1,sit:1,p:RO,m:'#a83050',br:[[-10+n*5,12],[-5-n*4,14]]});R(30+n*5,12,2,11,MA)}));
const fuego=n=>memo('fue'+n,()=>{const c=draw(24,18,()=>{pg('#f07830',3,17,2+n,8,7,11,10,2+n*2,14,9,19-n,5,21,17);pg('#ffc840',7,17,7,11,11,7+n,16,11,17,17);EB(9,12,6,6,'#fff4b0')});c.lu=1;return c});
const cocina=n=>memo('coc'+n,()=>draw(34,34,()=>{michi(20,33,{c:G1,d:-1,p:NA,g:TU,br:[[-11,9+n*2],[7,14]]});L(9,20+n*2,1,24-n,MA,2)}));
const cola1=n=>memo('fila'+n,()=>draw(84,76,()=>{llama(70,46,{c:'#fff8ec',al:MD,b:n?1:0});llama(51,55,{c:'#c89870',al:TU,t:AM,b:n?0:1});llama(31,65,{al:RO,b:n?1:0})}));
const E1={w:380,perfil:[[302,28,46,4]],
fondo(w){const e=E1,py=x=>-rd(perfilE(e,x));
// la posada: muro de encaje y techo de paja ichu
inca(0,-37,72,37,{s:3});for(const x of [0,66])inca(x,-37,6,37,{s:5,cw:8,c:[Q[0],Q[0],Q[1],Q[3]]});ichu(-5,79,-88,-40,13);vano(17,0,23,29);vano(58,-18,11,12,1);
N(5,i=>{const x=34+i*8;L(x,-35,x,-31,PJ);R(x-1,-31,3,6,[AM,'#8a4a78',CR,'#d85a4a',AM][i]);P(x,-29,CR);pg(MU[0],x-2,-32,x+3,-32,x,-28)}); // choclos colgados
dorm(56,-87,G3);
// andén bajo y muro detrás
inca(80,-15,210,15,{s:9,cw:12,ch:8});R(80,-17,210,2,MU[0]);musgo(80,-15,210,2);N(13,i=>pasto(96+i*15,-16,3+i%3));
trap(17,0,23,29,'#ffb04858');michi(17,0,{c:G2,p:TU,g:MD,br:[[-7,14],[9,3]]});trap(17,0,23,29,'#5058b030');trap(58,-18,11,12,'#ffc05060');
gigante(130);
// pututu (la caracola que anuncia al chasqui) 
EB(196,-10,12,9,CR);pg('#f0b8a0',198,-3,211,-7,210,-1,200,0);L(199,-9,206,-3,'#d8a890');
// fogón con la olla de papas
g.save();g.translate(-73,0);for(const a of [250,268])EB(a,-7,9,7,Q[2]);R(252,-9,24,2,Q[3]);EB(253,-24,22,17,'#7a4438');EB(255,-22,8,10,'#a8644c');R(253,-25,22,3,'#94584a');N(5,i=>EB(254+i*4,-28+(i%2),6,5,['#e8b870','#8a5a9a','#d87a6a','#f0d890','#7a4a80'][i]));g.restore();
// escalera con su muro, y arriba el control del camino
for(let x=302;x<w;x++){const y=py(x+3);R(x,y-9,1,11,Q[1]);R(x,y-10,1,2,Q[0]);if(x%8===0)R(x,y-8,1,9,Q[3]);if(hs(x>>2,3)>.6)P(x,y-9,MU[0])}
inca(364,-62,16,34,{s:4,cw:9});R(362,-65,18,4,Q[0]);helecho(371,-65,5);musgo(364,-61,16);
for(const x of [306,356]){R(x,-96,4,x>340?70:88,MA);R(x,-96,1,x>340?70:88,'#b07c50')}R(290,-110,78,24,'#6a442e');R(291,-109,76,22,'#a8744a');for(const y of [-102,-95])R(291,y,76,1,'#8a5c3c');pg('#a8744a',366,-112,379,-98,366,-84);R(291,-109,75,1,'#d8a070');txt('INTI PUNKU',296,-105,CR,1);txt('KM 0',296,-96,AM);txt('→',352,-104,AM,2);
michi(368,-28,{c:G0,g:TU,p:'#5a7a4a',d:-1,br:[[-8,14],[7,15]]});R(357,-16,7,9,CR);N(3,i=>R(358,-14+i*2,5,1,Q[2])); // el guardaparque anota
for(const [r,a] of [[34,'14'],[22,'20'],[12,'30']])EB(190-r,-8-r,r*2,r*1.5,'#ffb050'+a);
},
piso(w,h){suelo(E1,w,h,2);cuevita(60,92,52,22);cuy(48,89);cuy(62,89,'#f0dcc0');cuy(74,89,'#8a5c48');R(67,71,1,3,AM);cuevita(210,112,56,28);vizc(214,109);EB(186,96,12,13,'#b0644c');R(188,94,8,3,'#c87c5c');N(5,i=>EB(296+i*17,68+(i%2)*6,9,7,['#8a5a9a','#e8b870','#d87a6a'][i%3]))},
vivo(w,t){const e=(t%3.4)<2;D(cara(e?1:0),130-42,-52-76+(e?4+rd(sin(t*9)*.6):0));if(e){const q=(t*1.6)%1;for(const d of [-1,1])R(130+d*(36+q*7),-98+q*q*26,2,3,'#a8d8f8')}
D(teje(fl(t*1.7)%2),26,-27);D(salto(fl(t*3)%2),12,-119);
D(fuego(fl(t*7)%3),179,-17);N(4,i=>{const q=(t*.35+i/4)%1;R(188+sin(q*7+i)*4,-30-q*46,3+q*4,2+q*3,'#e8e4f4'+(q<.5?60:30))});D(cocina(fl(t*2)%2),188,-33);
D(cola1(fl(t*.9)%2),281,-74)},
piezas:[{x:219,f:()=>S(76,54,()=>{ // la colca: depósito de piedra con dos alturas
inca(1,31,44,23,{s:6,cw:11,ch:8});inca(45,5,30,49,{s:8,cw:11,ch:8});for(const [x,y,b] of [[14,54,0],[33,54,1],[60,54,1],[60,27,0]]){trap(x,y,15,17,Q[0]);trap(x,y,11,14,'#3a2c48');if(b)for(const [i,c] of [[-3,'#8a5a9a'],[0,'#f0b860'],[-1,'#e8705a']])EB(x+i-1,y-4-(i?0:3),6,4,c);R(x-6,y-19,12,3,Q[0])}
musgo(1,32,44);musgo(45,6,30);for(const [x,y,n] of [[0,26,46],[44,0,32]]){R(x,y,n,5,PJ);R(x,y,n,2,CREAM);R(x,y+4,n,1,'#a07038');for(let i=2;i<n;i+=5)R(x+i,y+2,1,3,'#b88848')}banda(46,5,8,14);R(46,19,8,1,AM)}),pl:[[0,46,28],[45,75,54]]}],
obst:[
{b:'rl',v:32,x:120,n:8,fps:10,f:i=>memo('ovi',()=>giro(7,(u,v,q)=>q>44&&u>0&&v>2?'#ffd0e8':u+v>5?((u-v)&3)<1?'#ffb0d8':'#e8308a':v<-1?((v+20)%3)<1?'#a81868':'#f050a0':((u+20)%3)<1?'#ffb0d8':'#e8308a'))[i]}, // ovillo de lana
{b:'wk',v:24,x:236,n:2,fps:6,hb:[13,12],f:i=>S(18,17,()=>{ // gallinita con chullo
EB(4,6,13,9,'#fff8ec');pg('#fff8ec',12,9,17,2,18,9);EB(8,8,7,5,'#f0c8a0');EB(2,2,7,9,'#fff8ec');R(2,1,7,3,RO);R(3,0,5,1,RO);R(2,3,7,1,'#ffd040');P(5,0,'#ffd040');R(3,6,1,2,INK);R(0,7,3,2,'#ff9020');R(3,9,2,3,'#e83a3a');R(i?7:9,14,2,3,'#ff9020');R(i?12:10,14,2,3,'#ff9020')})},
{b:'st',x:84,f:()=>S(15,15,()=>{ // atado de aguayo con papas de colores
EB(0,4,15,11,RO);N(5,i=>pg([AM,'#30c0b0',CR,'#ff70b0',AM][i],1+i*3,6,3+i*3,6,2+i*3,14,1+i*3,14));for(const [x,c] of [[3,'#a060c0'],[7,'#ffc860'],[10,'#f0705a']])EB(x-1,1,5,5,c);tl('#ff70b0',2,1,5,4,7,8,5,12,7,14,4)})}
]};
CUZ.esc.tambo=E1;

/* ---------- intipunku: la Puerta del Sol, con el paisaje entero para mirar. Una llama gigante posa echada al borde ---------- */
const OR='#ffb04a22',LL='#eebc8c',LS='#b07c5c',LM='#fae0bc';
const bruma=(x,w,y)=>{N(9,i=>R(x,y-48+i*4,w,48-i*4,'#fff2d41c'))}; // aire claro que separa a los de adelante de la ciudadela
const portal=()=>draw(104,104,()=>{inca(4,12,96,92,{cw:19,ch:15,s:11});g.globalCompositeOperation='destination-out';for(let x=4;x<100;x++)R(x,12,1,(x<30?8:x>78?14:0)+hs(fl(x/5),2)*3,'#000000');trap(52,104,46,70,'#000000');g.globalCompositeOperation='source-over';
for(const d of [-1,1])pg(d<0?Q[2]:Q[0],52+d*17,34,52+d*12,34,52+d*19,104,52+d*24,104); // doble jamba
R(26,22,52,13,Q[1]);R(26,22,52,2,Q[0]);R(26,34,52,1,Q[3]);R(26,22,1,13,Q[0]);R(77,22,1,13,Q[3]);
EB(46,23,12,11,AM);EB(48,25,8,7,'#ffe08a');N(8,i=>R(51+cos(i*PI/4)*9,28+sin(i*PI/4)*6,2,1,AM));P(50,28,MA);P(53,28,MA);R(51,30,2,1,MA);
for(const x of [16,88]){trap(x,72,15,20,Q[0]);trap(x,72,11,17,'#5a4458')}musgo(30,12,46);musgo(4,60,16);musgo(82,84,16);for(const x of [8,34,62,90])pasto(x,x<30?20:x>78?26:13,6)});
const testa=n=>memo('tes'+n,()=>draw(44,48,()=>{const y=n;pg(LL,16,48,14,18+y,30,16+y,38,48);pg(LS,30,20+y,32,18+y,42,48,34,48);for(const [x,c] of [[11,LL],[27,LS]]){pg(c,x+2,13+y,x,2+y,x+3,0+y,x+7,3+y,x+7,14+y);R(x+3,4+y,2,7,'#e89aa0');R(x+2,0+y,3,2,RO);EB(x+1,-1+y,5,4,'#f07898')}
EB(9,8+y,26,20,LL);EB(2,16+y,17,12,LM);R(3,20+y,3,1,'#a86a70');L(4,24+y+n,12,25+y,'#a86a70');N(5,i=>EB(14+i*3.4,6+y+(i%2),6,6,i%2?LM:LL));tl(INK,1,16,17+y,18,19+y,21,17+y);R(20,20+y,6,3,'#f0b0a0');R(11,27+y,20,3,RO);N(5,i=>{R(12+i*4,28+y,2,1,CR);EB(11+i*4,30+y,4,6,TX[(i+1)%5])});EB(17,2+y,8,5,'#5a88c8');EB(14,0+y,5,5,'#5a88c8');P(13,2+y,AM);P(15,1+y,INK);tinte(OR)}));
const pareja=n=>memo('par'+n,()=>draw(40,30,()=>{const k=n?1:0;michi(14,28,{sit:1,esp:1,c:G0,p:RO,d:-1});michi(25,29,{sit:1,esp:1,c:G3,p:'#3a7ac0'});L(9,20,28,18,'#a82c50',2);tl(lt(G0),2,16,29,19,25,14-k,19,14-k,16,17,14,20,17);tl(lt(G3),2,24,29,20,25,26+k,19,26+k,16,23,14,20,17);for(const [x,c] of [[14,G0],[25,G3]])for(const a of [-3,0,3])R(x+a,11,1,3,som(c));tinte(OR)}));
const foto=n=>memo('fot'+n,()=>draw(28,32,()=>{michi(9,30,{c:G1,g:AM,p:TU,br:[[8,12],[10,14]]});R(16,16,8,6,'#4a3a58');EB(22,17,4,4,'#a8d8f0');L(19,22,16,31,MA);L(20,22,24,31,MA);if(n){R(21,9,1,7,CR);R(18,12,7,1,CR)}tinte(OR)}));
const vic=n=>memo('vic'+n,()=>draw(38,42,()=>{llama(22,41,{v:1,c:'#d89c5c',b:n?12:0});tinte(OR)}));
const E2={w:420,perfil:[[28,72,126,4]],
fondo(w){const e=E2,py=x=>-rd(perfilE(e,x)),Y=-72;
// ladera de andenes con flores, y la escalinata con su muro
N(170,x=>{const y=py(x+4)-15-rd(sin(x*.12)*2),b=x>8?0:4;for(let j=y+b;j<py(x)+1;j++){const k=(j-y-b);P(x,j,k<2?MU[0]:k%8<2?MU[1]:k%8===7?Q[3]:hs(fl(x/6)+k%3,fl(k/8))>.5?Q[1]:Q[2])}});
inca(0,-25,12,25,{s:2,cw:8,ch:8});R(0,-28,13,4,Q[0]);musgo(0,-24,12);dorm(7,-27,G2);for(const [x,c] of [[24,0],[46,'#f0b030'],[92,'#e85a70'],[136,0]])orq(x,py(x+4)-14,c||undefined);helecho(68,py(72)-14);
D(portal(),160,Y-104);
vizc(176,Y-32,1);dorm(248,Y-32,G4);R(243,Y-43,8,1,CR); // dos dormilones en los nichos
// caminante rendido con su mochila
R(168,Y-18,14,18,NA);R(168,Y-18,14,3,'#ffb060');R(170,Y-10,10,7,'#c05a28');R(166,Y-21,18,4,'#5aa0a8');michi(184,Y,{sit:1,c:G2,g:MD,z:1,p:'#5a8a5a'});txt('Z',193,Y-26,CR);txt('Z',198,Y-33,CR);
bruma(262,158,Y);inca(262,Y-7,158,7,{s:7,cw:12,ch:7});R(262,Y-8,158,1,Q[0]);N(8,i=>pasto(268+i*20,Y-7,4));orq(270,Y-6);orq(414,Y-6,'#f0b030');
// la llama gigante, echada
{const x=338;EB(x+58,Y-40,20,20,LS);EB(x+6,Y-46,66,46,LL);EB(x+20,Y-18,54,18,LS);N(9,i=>EB(x+8+i*7,Y-16+(i%2)*3,10,10,i%2?LS:'#d09870'));N(22,i=>EB(x+14+hs(i,1)*48,Y-42+hs(i,2)*26,8,5,i%2?'#e0a878':'#f6cc9c'));EB(x+4,Y-10,26,10,LM);R(x+4,Y-3,5,3,'#6a5458');EB(x+40,Y-10,26,10,LM);
N(20,j=>{const m=j<16?0:hs(j)*3;N(28,i=>P(x+30+i,Y-49+j+rd(abs(i-13)*.14),(j%5===0)?CR:TX[(fl(j/5)*2+(j%5===2&&i%4<2?3:0))%5]))});N(7,i=>R(x+30+i*4,Y-28,2,5,i%2?RO:AM))}
tinte(OR);
},
piso(w,h){suelo(E2,w,h,6);cuevita(300,112,64,34);EB(276,92,40,20,'#5a4448');EB(270,90,20,18,'#4a3a40');for(const x of [270,284])EB(x,88,6,6,'#4a3a40');EB(273,95,7,8,'#f0dca8');EB(281,95,7,8,'#f0dca8');EB(276,100,9,7,'#e0c090');R(275,98,4,1,INK);R(282,98,4,1,INK);R(279,101,3,2,INK);txt('Z',300,84,CR);cuevita(190,96,50,20);vizc(190,93,-1);tinte(OR)}, // abajo duerme un oso de anteojos
vivo(w,t){const Y=-72;D(testa(fl(t*2.4)%2),334,Y-92);D(pareja(fl(t*1.1)%2),366,Y-29);D(foto((t%3.1)<.3?1:0),312,Y-31);
D(vic((t%5)<2.6?1:0),52,-77);D(vic((t+2)%6<2?1:0),104,-106);
N(9,i=>{const q=(t*.09+i*.11)%1;R(170+i*28+sin(t+i)*8,Y-8-q*90,1+i%2,1+i%2,'#fff4b0'+(q<.7?'b0':'50'))})},
piezas:[{x:268,f:()=>S(44,52,()=>{ // piedra tallada en escalones
inca(1,27,42,25,{s:12,cw:14,ch:10});inca(19,4,24,24,{s:13,cw:12,ch:9});trap(12,52,13,16,Q[0]);trap(12,52,9,13,'#4a3448');trap(31,24,11,14,Q[0]);trap(31,24,7,11,'#4a3448');EB(27,33,14,14,AM);EB(29,35,10,10,'#ffe48a');P(32,39,MA);P(36,39,MA);R(33,42,3,1,MA);for(const [x,y,n] of [[0,24,20],[18,0,26]]){R(x,y,n,4,Q[0]);R(x,y,n,2,CREAM);R(x,y+3,n,1,Q[2])}tinte('#ffb04a38')}),pl:[[0,18,28],[18,44,52]]}],
obst:[
{b:'wk',v:22,x:210,n:2,fps:5,hb:[15,12],f:i=>S(20,18,()=>{ // vizcacha con mochila
EB(5,6,12,10,'#b8b0c4');EB(1,5,10,9,'#b8b0c4');R(3,0,2,7,'#b8b0c4');R(7,0,2,7,'#8c849c');P(3,2,'#f0a0b0');R(3,8,2,2,INK);P(1,10,'#f06a7a');R(9,3,9,10,'#ff5a4a');R(9,3,9,2,'#ffa030');R(11,8,5,4,'#ffd850');R(9,1,9,2,'#30c0c0');R(i?4:6,15,3,3,'#8c849c');R(i?13:11,15,3,3,'#8c849c');tl('#8c849c',2,17,14,20,12)})},
{b:'st',x:176,f:()=>S(14,17,()=>{for(const [x,y] of [[2,3],[6,0],[10,3]]){L(7,9,x+1,y+3,'#4a9a3a');pg('#f03848',x,y+1,x+3,y+1,x+4,y+6,x-1,y+6);R(x-1,y+5,5,2,'#ffd040')}R(2,8,3,2,'#6ac050');R(9,8,3,2,'#6ac050');pg('#30b0b8',2,10,12,10,10,17,4,17);R(1,9,12,2,'#a0f0e8');R(3,13,8,1,CR)})}, // cantuta, la flor del Perú
{b:'fl',v:48,x:344,n:2,fps:8,y:[8,9],amp:1,hb:[13,9],f:i=>S(18,14,()=>{const k=i?4:0;for(const [c,m] of [['#ff7a20',0],['#ffd040',2]]){pg(c,9,7,2+m,k+m,m,5+k*.4,7,9);pg(c,9,7,16-m,k+m,18-m,5+k*.4,11,9);if(!m||!i){EB(3+m,7,6-m,6-m,c);EB(10,7,6-m,6-m,c)}}R(8,3,2,10,'#4a2858');P(6,2,INK);P(11,2,INK)})} // mariposa
]};
CUZ.esc.intipunku=E2;

/* ---------- cola: el sendero que baja a la ciudadela, con muro bajo, flores y vizcachas ---------- */
const E3={w:240,
fondo(w){bruma(0,w,0);inca(0,-12,w,12,{s:15,cw:15,ch:7});R(0,-14,w,3,Q[0]);R(0,-11,w,1,Q[3]);musgo(4,-12,w-8);N(12,i=>pasto(10+i*20,-13,3+i%3));for(const [x,c] of [[30,0],[74,AM],[150,0],[176,'#e85a70'],[226,AM]])orq(x,-13,c||undefined);helecho(110,-12,7);helecho(206,-12);
vizc(54,-13,1);vizc(192,-13,-1,'#c8b49c');EB(126,-12,10,10,'#7a4438');R(127,-13,8,2,'#a8644c');cuy(96,0);cuy(106,0,'#f0dcc0');cuy(115,0,'#8a5c48');tinte(OR)},
piso(w,h){suelo(E3,w,h,8);cuevita(120,96,56,24);vizc(108,92);vizc(132,92,-1,'#c8b49c');tinte(OR)},
vivo(w,t){D(pareja(fl(t*1.1)%2),142,-42);const q=fl(t*8)%2;for(const [x,y,f] of [[36,-32,0],[180,-36,2]]){const a=rd(x+sin(t*.7+f)*12),b=rd(y+sin(t*1.9+f)*4);R(a-(q?1:2),b,q?1:2,2,'#ff9a30');R(a+1,b,q?1:2,2,'#ffc850');R(a,b,1,3,'#4a2858')}}};
CUZ.esc.cola=E3;

}
/* Cuzco b: el puente de soga (puente), los andenes (terrazas) y la selva de altura (selva) */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),pose=(k,w,h,f)=>memo(k,()=>draw(w,h,f));
const ta=(x,y,w,c)=>{R(x,y,w,4,c);R(x,y,w,1,CREAM)};
const EE=(a,b,...l)=>{EB(a,...l);EB(b,...l)},RR=(a,b,...l)=>{R(a,...l);R(b,...l)},PP=(a,b,...l)=>{P(a,...l);P(b,...l)}; // de a pares
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const D=(c,x,y)=>{x=rd(x);y=rd(y);g.drawImage(c,x,y);CUZ.ti&&CUZ.ti(c,x,y)},hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)},rz=Math.sqrt;
const F=(l,f)=>l.forEach(f),N=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const ZZ='#fff8e6',CR='#f4e4cc',PA='#e4c078',PO='#b08a50',PS='#7a5c44',RJ='#c83a5a',FU='#e0508c',AM='#f0b030',TQ='#4aa8a8',VI='#7a5a9c',MU='#7a9a4a',V1='#4a7a5a',V2='#6a9a7a',V3='#9ac0b0',V0='#335a4c',NB='#f4ece0',AI='#b4c4d0',TI='#7a5444',NE='#4a4458',
G0='#e09850',G1='#6a6478',G2='#f0e0cc',G3='#b0a4a8',G4='#a8704c',K0='#f0faf4',K1='#3c3444',K2='#5c8c58',K3='#7a6458',K4='#58a040',J2='#c0b6a2',J3='#8a8478',J7='#ffe07a';
const sh=(c,k=.24)=>mix(c,'#4a4a7a',k),ai=(c,k=.25)=>mix(c,AI,k);
const flip=c=>c._v||(c._v=draw(c.width,c.height,()=>{g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0)}));
/* ---------- piedra inca: bloques de muchos lados, encajados sin mezcla ---------- */
const piedra=(X,Y,w,h,s=0)=>{const u=X/w,v=Y/h,a=fl(u),b=fl(v);let d1=9,d2=9,k=0,ey=0,ex=0;for(let j=b-1;j<b+2;j++)for(let i=a-1;i<a+2;i++){const dx=u-(i+.5+(hs(i+s,j)-.5)*.62),dy=v-(j+.5+(hs(i,j+s+40)-.5)*.5),d=max(abs(dx),abs(dy))+.38*min(abs(dx),abs(dy));if(d<d1){d2=d1;d1=d;k=hs(i*3+s,j*5);ex=dx;ey=dy}else if(d<d2)d2=d}
if(d2-d1<1.5/w)return G1;let c=mix(J3,G3,rd(k*5)/5);if(k>.86)c='#9c9488';if(ey<-.3||(ex<-.34&&ey<.2))c=lt(c,.22);else if(ey>.3||ex>.36)c=sh(c,.2);return c};
const muro=(x,y,w,h,o={})=>{const m=o.f||(()=>1);for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(m(i,j)){let c=piedra(i,j,o.cw||13,o.ch||9,o.s||0);if(o.a)c=ai(c,o.a);P(x+i,y+j,c)}};
const torre=(x,y,w,h,s=1,k=.1)=>{muro(x-10,y-h,w+20,h,{s,cw:15,ch:11,f:(i,j)=>i>=10-j*k&&i<w+10+j*k});R(x-3,y-h-5,w+6,5,J2);R(x-3,y-h-5,w+6,1,ZZ);R(x-3,y-h-1,w+6,1,G1)};
const musgo=(x,y,w,s=1)=>N(rd(w/3),i=>{const a=x+i*3,l=1+hs(i,s)*5;R(a,y,3,l*.7+1,MU);P(a+1,y+l*.7+1,MU);});
const flor=(x,y,c)=>{P(x,y-1,c);PP(x-1,x+1,y,c);P(x,y+1,c);P(x,y,'#ffe890')};
const orq=(x,y,c=FU,n=5)=>{N(4,i=>L(x,y,x-6+i*4,y-5-(i%2)*3,i%2?V1:MU));N(n,i=>{const a=x-7+i*3.4,b=y-10-6*sin(i/(n-1)*PI)-hs(i,x)*3;L(x,y-3,a,b+1,V2);R(a-1,b-1,4,2,c);R(a,b-2,2,4,lt(c,.25));P(a,b,J7)})};
const fronda=(x,y,l,a,c,d=.012)=>{N(l,s=>{const X=x+cos(a)*s,Y=y-sin(a)*s+d*s*s,k=(1-s/l)*6*min(1,s/5+.3);P(X,Y,dk(c,.12));if(s%3<2){R(X,Y-k*.55,1,k*.55,lt(c,.16));R(X,Y+1,1,k,c)}})};
const helecho=(x,y,r,c=V1)=>F([[.35,1],[.8,.9],[1.25,.8],[PI-1.2,.8],[PI-.75,.9],[PI-.3,1]],([a,k],i)=>fronda(x,y,r*k,a,i%2?c:mix(c,MU,.35),.35/r));
/* ---------- gente y animales ---------- */
// michi con chullo (orejas siempre a la vista) y poncho
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||G0,cl=lt(c,.45),co=sh(c,.35),h=o.sit?18:22,T=y-h,po=o.po,ch=o.ch;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
if(o.sit){EB(x-5,y-9,12,9,c);RR(x-3,x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
R(x-4,T+9,9,h-13,c);if(po){pg(po,x-3,T+9,x+4,T+9,x+8,y-4,x-7,y-4);R(x-6,y-6,14,1,AM);R(x-6,y-8,13,1,sh(po,.4));N(5,i=>P(x-6+i*3,y-4,po))}
if(ch){EB(x-7,T-3,15,10,ch);pg(ch,x-4,T-1,x+1,T-7,x+5,T-1);R(x-1,T-9,3,3,AM)}
pg(c,x-7,T+4,x-7,T-4,x-2,T);pg(c,x+3,T,x+7,T-4,x+7,T+4);PP(x-6,x+6,T-1,'#f0a0a0');EB(x-7,T+(ch?1:0),15,ch?10:11,c);
if(ch){R(x-6,T,13,3,ch);N(6,i=>P(x-5+i*2,T+(i%2),AM));RR(x-8,x+7,T+3,2,6,ch);PP(x-8,x+8,T+9,AM)}else{R(x-1,T,1,3,co);R(x+1,T,1,2,co)}
const e=x+d*2;EB(e-3,T+6,7,4,cl);if(o.zz){RR(e-4,e+2,T+5,3,1,INK)}else{RR(e-3,e+3,T+4,1,2,INK)}P(e,T+6,'#d06a6a');PP(e-1,e+1,T+8,co);
F(o.br||[],(m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],po?sh(po,i?0:.2):co,2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
// vizcacha dormida: orejas largas, bigotes y cola enrulada
const vizca=(x,y)=>{const c='#a49a94',s=sh(c);tl(s,2,x+8,y-3,x+14,y-4,x+15,y-9,x+12,y-11);EB(x-7,y-11,17,11,c);EB(x-3,y-5,10,5,lt(c,.4));EB(x-12,y-11,11,9,lt(c,.1));for(const a of [-9,-5]){R(x+a,y-18,3,8,c);R(x+a+1,y-17,1,6,'#e0b0a8')}R(x-10,y-7,3,1,INK);P(x-12,y-5,'#d07a7a');L(x-12,y-4,x-17,y-3,ZZ);L(x-12,y-5,x-17,y-6,ZZ)};
const cuy=(x,y,c='#c88850',d=-1)=>{EB(x-7,y-9,15,9,c);R(x-1,y-9,5,8,ZZ);EB(d<0?x-9:x+2,y-8,8,7,c);P(x+d*6,y-6,INK);EB(x+d*2-1,y-10,4,4,sh(c));P(x+d*9,y-4,'#e08a8a');RR(x-4,x+3,y-1,3,1,'#e0a090')};
const lana=(x,y,w,h,c,s=1)=>{N(rd(w/5),i=>{const a=i/rd(w/5)*2*PI;EB(x+w/2+cos(a)*(w/2-2)-4,y+h/2+sin(a)*(h/2-2)-3,8,7,c)});EB(x,y,w,h,c);N(rd(w*h/70),i=>{const a=hs(i,s)*2*PI,q=rz(hs(i,s+1))*.8,X=x+w/2+cos(a)*w/2*q,Y=y+h/2+sin(a)*h/2*q;R(X-1,Y,4,1,sh(c,.14));P(X-2,Y-1,sh(c,.14));P(X,Y-1,lt(c,.4))})};
const aguayo=(x,y,w,h)=>{const c=[RJ,AM,FU,TQ,RJ,VI,AM];let j=0;for(let k=0;j<h;k++){const n=[4,1,3,1,4,2,1][k%7];R(x,y+j,w,min(n,h-j),c[k%7]);if(n===4)N(fl(w/5),i=>{P(x+2+i*5,y+j+1,ZZ);PP(x+1+i*5,x+3+i*5,y+j+2,ZZ)});j+=n}};
const borla=(x,y,c)=>{R(x,y,1,3,ZZ);R(x-1,y+3,3,2,AM);R(x-1,y+5,3,4,c)};
/* ---------- el suelo: losas del camino, muro encajado y tierra ---------- */
const TA=[PS,TI,PS,'#5c4448'];
const suelo=(e,w,h,al=26)=>{for(let x=0;x<w;x++)for(let y=al-8;y<h;y++){const v=y+3*sin(x*.05)+1.6*sin(x*.13+1),k=fl(v/19)%4,q=hs(x>>1,y);P(x,y,q>.93?lt(TA[k],.16):q<.05?dk(TA[k],.2):TA[k])}
const bo=x=>al-2+4*sin(x*.09)+2*sin(x*.31);muro(0,8,w,al,{cw:17,ch:11,s:e.w,f:(i,j)=>j<bo(i)-8});N(w,x=>P(x,bo(x),'#4a3a44'));
R(0,0,w,1,ZZ);R(0,1,w,1,G2);R(0,2,w,1,J2);R(0,3,w,5,'#a09684');for(let x=0,i=0;x<w;i++){const n=11+fl(hs(i,e.w)*11);R(x,3,1,5,G1);R(x+1,3,min(n-1,w-x-1),1,J2);if(i%4===1)musgo(x+2,3,min(n-3,w-x-3),i);x+=n}R(0,8,w,1,'#5c566a');
let p=perfilE(e,0);N(w,x=>{const q=perfilE(e,x+.5);if(rd(q)!==rd(p)){R(q>p?x:x-1,1,1,9,G1);R(q>p?x+1:x-2,1,1,7,'#d4c8b0')}p=q})};
const hoyo=(x,y,w,h,f)=>{EB(x-2,y-2,w+4,h+4,'#4a3840');EB(x,y,w,h,'#382c3c');EB(x+2,y+h*.55,w-4,h*.4,'#4e3c44');f(x+w/2,y+h-3)};
const vela=(x,y)=>{EB(x-7,y-12,15,14,'#ffd07028');R(x-1,y-3,3,3,CR);R(x,y-6,1,3,'#ffd860')};
const velo=(x,y,w,h)=>N(4,i=>R(x-8+i*3,y-h-8+i*3,w+16-i*6,h+8-i*3,'#dce4e81c'));

/* ---------- PUENTE: q'eswachaka. Una llama gigante cruza temblando con los ojos vendados ---------- */
const E1={w:420,perfil:[[54,-14,44],[326,14,44]],tablas:[[112,26],[226,26],[292,26]]};
const p1=x=>-rd(perfilE(E1,x));
// el cañón, en coordenadas fijas: lo usan el fondo y el piso (que lo dibuja corregido por la curva)
const canon=(w,b)=>{for(let y=-6;y<b;y++)R(0,y,w,1,mix(NB,V3,clamp(y/44,0,1)));
N(w,x=>{const m=abs(x-206),a=36-max(0,m-60)*.36+4*sin(x*.09)+2*sin(x*.27);R(x,a,1,60,ai(V2,.3));if(hs(x>>1,3)>.5)R(x,a,1,3+hs(x,2)*9,ai(MU,.35));const q=33-max(0,m-108)*.62+3*sin(x*.13+2);R(x,q,1,50,ai(V1,.2));if(hs(x>>1,5)>.55)R(x,q+2,1,4+hs(x,6)*14,ai(V2,.15))});
// vía del tren y río que ruge
R(0,33,w,3,J3);R(0,33,w,1,J2);N(80,i=>R(i*6,34,2,2,'#6a5a5c'));
for(let y=36;y<b;y++)N(w,x=>{const v=sin(x*.05+y*.32+sin(y*.21)*2)+sin(x*.13-y*.5)*.6;P(x,y,v>1.15?K0:v>.7?'#a4dcd4':v>-.5?mix('#5cb0ae','#3c7c8c',clamp((y-44)/60,0,1)):mix('#4494a0','#2c5c74',clamp((y-44)/60,0,1)))});
N(26,i=>{const x=-20+hs(i,11)*(w+30),y=43+hs(i,12)*50,r=5+hs(i,13)*9;EB(x-r-2,y-2,r*2+6,6,K0);EB(x-r,y-r*.8,r*2,r*1.1,J3);EB(x-r+1,y-r*.8,r*1.3,r*.5,G3);R(x-r+2,y-r*.75,r*.8,1,MU)});
// orilla de acá: piedras, helechos y la familia de patos de los torrentes
N(w,x=>{const a=100+4*sin(x*.06)+2*sin(x*.21);R(x,a-1,1,2,K0);for(let y=rd(a)+1;y<b;y++)P(x,y,sh(piedra(x+50,y,19,12,7),.14+.3*clamp((y-100)/60,0,1)))});
N(17,i=>{const x=-10+i*26;i%3?musgo(x,102+rd(4*sin(x*.06)),14,i):helecho(x,104,13,V1)});F([[96,1],[112,0],[122,0],[132,0]],([x,k])=>{EB(x-5,k?92:96,12,k?9:6,k?'#8a8a98':J2);EB(x+4,k?86:93,6,6,k?ZZ:G2);R(x+9,k?89:95,3,1,'#e8584c');P(x+7,k?88:95,INK);if(k)R(x+4,88,3,1,INK)})};
const soga=(a,b,x0,y0,x1,y1,comba,dx=0)=>{const n=x1-x0;for(let x=0;x<=n;x++){const u=x/n,y=y0+(y1-y0)*u+4*comba*u*(1-u)+dx*sin(u*PI);R(x0+x,y,1,3,a);P(x0+x,rd(y)+((x>>1)%3),b)}};
const BX=[54,370],baran=(x,q)=>{const u=(x-BX[0])/(BX[1]-BX[0]);return -46+4*24*u*(1-u)+q*sin(u*PI)};
// las barandas en cinco posiciones; se les saca la silueta de lo que se trepa
const rail=q=>pose('rail'+q,420,90,()=>{g.translate(0,70);for(let x=BX[0]+6,i=0;x<BX[1]-3;x+=9,i++){const a=baran(x,q),b=p1(x);L(x+q*.4,a+2,x-3+(i%2)*6,b,i%2?PO:'#c8a060');if(i%3===0){R(x-1,a-1,3,5,CR);R(x-1,a+4,1,3,PA)}}
soga(PA,PS,BX[0],-46,BX[1],-46,24,q);for(const [x,c] of [[88,RJ],[190,AM],[214,FU],[336,TQ]])borla(x,baran(x,q)+3,c);
const c=ovillo();g.globalCompositeOperation='destination-out';D(c,E1.piezas[0].x,p1(170)+1-c.height)});
// la llama gigante: patitas juntas, dientes apretados, venda de aguayo y un michi arriba que la calma
const llamona=n=>pose('llamona'+n,112,134,()=>{const c='#ecc496',s='#cc9c84',o='#a07c84',j=n?1:-1;g.translate(0,2);
F([[44,55,48,o],[68,63,72,o],[24,37,30,s],[56,45,54,G2]],([a,m,b,k],i)=>{const r=m+j*(i%2?1:-1);tl(k,8,a+4,86,r+4,107,b+4,126);EB(r-1,102,10,10,k);R(b-1,126,9,4,NE);P(b+3,127,J3)});
tl(o,6,14,64,8,74,14,82);lana(10,46,68,46,c,3);EB(20,74,48,16,s);lana(16,50,54,30,c,4);
// carga: aguayo con borlas
pg(RJ,22,46,62,46,66,74,18,74);aguayo(20,46,44,27);F([20,28,36,44,52,60],(x,i)=>borla(x,70,[FU,AM,TQ][i%3]));
pg(c,58,76,82,66,88,20,66,18);lana(58,38,28,40,c,5);R(62,40,3,24,s);N(5,i=>EB(60+i*5,58+(i%2)*2,6,6,[RJ,AM,TQ,FU,AM][i]));
// cabeza
pg(c,66,14,60,-2,65,-3,73,10);pg('#f0b0a8',67,11,62,0,65,0,71,10);pg(c,80,10,82,-3,87,-2,87,14);pg('#f0b0a8',82,9,84,0,85,0,85,10);
EB(62,6,30,26,c);EB(78,16,26,17,'#e0ac7c');EB(80,24,22,9,s);EB(64,2,22,11,c);N(5,i=>EB(64+i*4,0+(i%2)*2,8,8,lt(c,.3)));
R(98,19,3,2,'#6a4a5c');R(84,25,17,5,INK);R(85,26,15,3,ZZ);N(4,i=>R(88+i*3,26,1,3,G3));
if(n)R(85,28,15,1,'#a85a68');pg(RJ,62,12,90,11,93,19,62,22);R(62,14,30,2,AM);R(62,18,30,1,TQ);N(6,i=>P(65+i*5,17,ZZ));pg(RJ,62,14,52,10,50,17,61,18);pg(FU,61,17,53,22,56,27,63,20);R(51,12,2,5,AM);borla(61,8,FU);borla(88,8,AM);
F([[96,6],[104,12],[58,28]],([x,y],i)=>{const k=(n+i)%2;R(x+k,y-k,2,3,'#8cd4e4');P(x+k,y-k-1,'#8cd4e4')});
michi(40,47,{c:G1,ch:AM,po:TQ,sit:1,br:[[-8,14],[12,8+n*2]]})});
const tira=n=>pose('tira'+n,46,34,()=>{const x=26-n;michi(x,32,{c:G0,ch:RJ,po:'#e8803c',br:[[-9,13],[-11,16]]});R(x-13,14,5,3,PA);L(0,10,x-12,15,PA,2)});
const trenza=n=>pose('tr'+n,60,34,()=>{michi(12,32,{c:G2,ch:TQ,po:RJ,sit:1,br:[[4,14-n],[12,14+n]]});michi(48,32,{c:G4,d:-1,ch:FU,po:'#5a8a5a',sit:1,br:[[-12,14+n],[-4,14-n]]});for(let x=18;x<42;x++){R(x,27-(n?1:0)*(x%5<2?1:0),1,3,PA);P(x,27+(x+n*2)%3,PS)}});
const canasta=()=>pose('oroya',30,30,()=>{L(15,0,3,14,PS);L(15,0,27,14,PS);R(13,0,5,3,NE);cuy(9,17,G0,1);cuy(20,17,'#8a7078',1);pg(PO,1,14,29,14,25,26,5,26);R(0,14,30,2,PA);N(6,i=>R(3+i*4,17+(i%2)*3,3,2,PA))});
const tren=()=>pose('tren',118,13,()=>N(4,i=>{const x=i*30;R(x,1,28,9,'#2f62b0');R(x,1,28,1,'#8cb4ec');R(x,7,28,1,AM);N(4,k=>R(x+3+k*6,3,4,3,'#ffe8a8'));R(x+28,8,2,1,INK);RR(x+4,x+20,10,4,2,INK);if(i===3)R(x+25,3,3,3,'#c8e8f0')}));
const balsa=n=>pose('balsa'+n,58,36,()=>{F([[14,G3,AM],[28,G0,RJ],[42,G1,TQ]],([x,c,k],i)=>{michi(x,26,{c,ch:k,po:'#e87838',sit:1,br:[[5,5+(n+i)%2*3],[8,9]]});L(x+7,8+(n+i)%2*4,x+2,31,PA)});EB(0,22,57,11,'#e85a4c');EB(3,22,51,4,'#ff9c84');R(8,28,40,2,AM);N(9,i=>R(1+i*6,31+(i+n)%2,5,2,K0))});
const ovillo=()=>memo('ovillo',()=>S(82,52,()=>{ // rollos de soga recién trenzada; en el de abajo se metió un michi
const ro=(x,y,w,h,c)=>{R(x+2,y,w-4,h,c);R(x,y+2,w,h-4,c);for(let j=0;j<h;j+=6){R(x+1,y+j,w-2,1,PS);for(let i=0;i<w-6;i+=6)L(x+3+i,y+j+5,x+6+i,y+j+1,'#fff0b8')}R(x+w-6,y+1,5,h-2,'#c08c40')};
ro(0,30,80,22,'#f0bc58');ro(44,6,36,22,'#f8cc6c');EB(12,33,20,18,'#8a5c34');EB(15,36,14,12,'#4a3440');RR(18,24,40,2,2,J7);P(22,44,'#f0a0a0');RR(16,26,37,3,2,'#8a7a9a');
EB(56,10,13,13,'#a87038');EB(59,13,7,7,'#f8cc6c');ta(0,27,82,'#c87f3c');R(0,30,82,1,TI);ta(42,2,40,'#c87f3c');R(42,5,40,1,TI)}));
Object.assign(E1,{
fondo(w){
// paredes del cañón a los costados y mar de nubes en el medio
canon(w,20);N(w,x=>{const m=x<206?x:w-x,a=-(x<206?104:122)+max(0,m-34)*1.15+max(0,12-m)*2.6+6*sin(x*.11)+3*sin(x*.31),b=-86+max(0,m-24)*.62+5*sin(x*.08+1);
if(b<16){R(x,b,1,20-b,ai(V2,.45));if(hs(x>>1,8)>.5)R(x,b+1,1,3+hs(x,1)*10,ai(MU,.5))}
if(a<16)for(let y=rd(a);y<18;y++){const r=hs(fl((x+y*.3)/5),4),q=hs(x>>1,y>>1);P(x,y,y<a+4+r*5?mix(MU,V1,r):q>.72?ai(MU,.2):r>.62?'#8c9088':r<.3?'#5c7068':'#74807a')}});
N(26,i=>{const x=54+i*12.6,r=11+hs(i,21)*9;EB(x-r,-4-r*.7+(i%3)*3,r*2,r*1.7,i%2?NB:NB)});for(let y=4;y<20;y++)R(50,y,324,1,mix(NB,'#c8d8d4',(y-4)/16));
// cascada finita y cable de la oroya
R(84,-46,3,50,'#e8f4f0');R(85,-46,1,50,ZZ);EB(78,-2,16,8,NB);L(28,-112,396,-122,G1);
// torre de la izquierda
R(24,-122,6,26,PS);torre(-2,0,16,74,3,0);torre(26,0,24,62,5,.06);R(14,-46,13,46,NE);R(14,-46,13,5,J3);R(14,-46,13,1,J2);for(const x of [26,33,40]){R(x,-52,5,7,PA);N(3,i=>R(x,-51+i*3,5,1,PS))}musgo(24,-62,28,2);musgo(-1,-74,17,4);vizca(38,-67);orq(6,-79,FU,4);
// torre de la derecha, con los que trenzan arriba
torre(372,0,26,64,8,.06);torre(396,0,24,82,9,0);pg(NE,399,0,401,-46,416,-46,418,0);R(399,-51,19,5,J2);michi(408,0,{c:G2,d:-1,ch:TQ,po:FU,br:[[-7,14],[9,3]]});for(const x of [374,381,388]){R(x,-52,5,7,PA);N(3,i=>R(x,-51+i*3,5,1,PS))}musgo(370,-64,30,6);musgo(397,-82,22,7);R(393,-122,6,38,PS);

// cartel
R(82,-52,3,60,PS);R(59,-61,50,21,PS);R(58,-62,50,20,'#d8b078');R(58,-62,50,1,CR);txt('DE A UNA',83,-59,'#5a3a4c',1,.5);txt('LLAMA',83,-51,RJ,1,.5);velo(146,14,82,50)},
piso(w,h){const cv=draw(w,h+20,()=>canon(w,h+20));for(let x=0;x<w;x++)g.drawImage(cv,x,p1(x+.5),1,h,x,0,1,h);
// cabeceras de piedra
for(const [a,b,s] of [[0,56,1],[366,420,2]]){muro(a,0,b-a,h,{cw:17,ch:12,s,f:(i,j)=>(s<2?i<b-a-j*.12-3*sin(j*.2)*sin(j*.07):i>j*.12+3*sin(j*.2)*sin(j*.07))});R(a,0,b-a,1,ZZ);R(a,1,b-a,1,G2);R(a,2,b-a,1,J2);R(a,3,b-a,1,G1);musgo(a+2,4,b-a-6,s);musgo(a+(s<2?4:16),40,30,s+3);orq(s<2?20:402,64,FU,5);musgo(a+(s<2?6:18),86,26,s+5)}
// tablones atados y cuatro sogas gordas
for(let x=54;x<368;x++){if(E1.tablas.some(([a,n])=>x>=a&&x<a+n))continue;const i=fl((x-54)/7),k=(x-54)%7;R(x,0,1,1,k===6?PO:ZZ);R(x,1,1,2,k===6?PS:i%3?PA:'#f4d898');R(x,3,1,4,PO);P(x,3+(x>>1)%4,PA);P(x,3+((x>>1)+2)%4,PS);R(x,7,1,3,'#8a6844');P(x,7+(x>>1)%3,PO);P(x,10,PS);if(k===3)R(x,3,2,7,PA);if(hs(x,9)>.8)R(x,11,1,2+hs(x,3)*6,i%2?PA:PO)}
for(const [x,n] of E1.tablas)g.clearRect(x,0,n,6)},
vivo(w,t){const q=rd(sin(t*1.5)*2),k=fl(t*9)%2,p=fl(t*3)%2;N(5,i=>rail(i-2));N(2,i=>{llamona(i);tira(i);trenza(i);balsa(i)});
D(canasta(),130+sin(t*.4)*62,-115-sin(t*.4)*1.7);D(trenza(p),364,-119);
D(rail(q),0,-70);D(llamona(k),218,14-130+(q>1?1:0));D(tira(p),324,p1(348)-31);
const x=rd(t*34%460)-70,a=max(53,x),b=min(368,x+118);if(b>a)g.drawImage(tren(),a-x,0,b-a,13,a,22,b-a,13);D(balsa(fl(t*4)%2),128+sin(t*.4)*60,48+sin(t*3)*2)},
piezas:[{x:142,f:ovillo,pl:[[0,82,27],[42,82,50]]}],
obst:[
{b:'st',x:26,f:()=>memo('mochila',()=>S(15,17,()=>{R(1,4,13,13,'#e8344c');RR(0,13,7,2,7,'#a82440');EB(1,1,13,9,'#ff5a68');R(3,9,9,6,AM);R(3,9,9,1,ZZ);R(6,11,3,2,'#a86820');EB(0,0,15,5,'#38a0d8');P(3,2,ZZ);RR(5,10,1,1,4,'#1c6090')}))},
{b:'fl',n:2,v:52,fps:8,y:[8,8],x:384,f:i=>memo('loro'+i,()=>S(24,17,()=>{pg('#1c8c4c',14,8,23,10,23,13,13,12);R(18,11,5,2,'#e83c4c');EB(4,5,14,9,'#34c45c');EB(0,3,10,9,'#34c45c');EB(1,2,7,5,'#f03c48');EB(0,6,4,5,'#ffe0a0');R(0,8,2,3,INK);R(4,6,2,2,INK);P(4,6,ZZ);i?pg('#1c9c58',7,8,17,8,15,16,11,16):pg('#1c9c58',7,8,17,8,18,0,13,0);R(i?11:13,i?13:1,4,2,'#3c7cf0');R(9,i?9:7,6,1,'#ffd040')}))},
{b:'wk',n:2,v:24,fps:7,hb:[16,11],x:408,f:i=>memo('cuyw'+i,()=>S(21,14,()=>{cuy(10,13+i,'#ff8a20');R(3,8+i,2,2,INK);RR(6-i,13+i,12,3,2,'#d8603c')}))}]});
CUZ.esc.puente=E1;

/* ---------- TERRAZAS: los andenes de Wiñay Wayna y el espantapájaros que no asusta a nadie ---------- */
const E2={w:400,perfil:[[118,35,60,5],[298,35,58,5]]},p2=x=>-rd(perfilE(E2,x));
const maiz=(x,y,h,s=1)=>{const c=[MU,'#84ac50',V1];R(x-1,y-h,3,h,c[0]);R(x-1,y-h,1,h,'#a4c468');N(6,i=>{const d=i%2?1:-1,Y=y-h*(.12+i*.14),l=13+hs(i,s)*7;N(l,k=>{const q=Y-k*.75+k*k*.065;R(x+d*k,q,1,3*(1-k/l)+1,c[(i+s)%3]);if(k<l-4)P(x+d*k,q,'#b4cc74')})});N(5,i=>L(x,y-h,x-6+i*3,y-h-7-(i%2)*3,PA));
const Y=y-h*.56;pg('#a8c468',x+1,Y+10,x+3,Y-6,x+12,Y-2,x+10,Y+11);EB(x+3,Y-13,9,22,J7);for(let j=0;j<18;j+=3)for(let i=0;i<8;i+=3)R(x+4+i,Y-11+j,2,2,(i+j)%2?CR:'#f0c050');pg('#84ac50',x+1,Y+11,x+2,Y-1,x+7,Y+8,x+12,Y-1,x+11,Y+11);N(3,i=>L(x+6+i,Y-13,x+4+i*3,Y-18,'#c8784c'))};
const papa=(x,y,c,r=4)=>{EB(x-r,y-r*1.4,r*2+1,r*1.5,c);EB(x-r+1,y-r*1.3,r,r*.6,lt(c,.35));P(x+r*.4,y-r*.6,dk(c,.35));P(x-r*.3,y-r*.3,dk(c,.35))},PAP=['#8a4c94','#e8b454','#d0506c','#5c4888','#f0d490','#c87848'];
const alpaca=n=>pose('alp'+n,76,84,()=>{const c='#c88c5c',s=sh(c,.25);F([20,30,48,58],(a,i)=>{R(a,62,7,20,i%2?c:s);R(a,80,7,3,NE)});lana(12,34,60,38,c,7);lana(10,22,26,44,c,8);
// cara de frente que te mira fijo, mascando un choclo con flor
pg(c,10,12,5,0,10,1,17,9);pg('#e8b0a0',10,9,7,2,10,3,14,9);pg(c,31,9,37,1,42,0,37,12);pg('#e8b0a0',33,9,38,3,40,2,36,9);EB(9,7,29,29,c);EB(14,20,19,17,G2);lana(9,0,29,14,lt(c,.18),9);
F([11,27],x=>{EB(x,14,9,9,ZZ);EB(x+2,15,6,7,INK);R(x+3,16,2,2,ZZ)});RR(21,25,23,2,2,TI);const d=[-3,0,3,0][n],h=n%2?0:2;EB(17+d,27,13,7+h,CR);R(18+d,29+h/2,11,1,'#8a5a58');L(20+d,30+h/2,8+d*2,33,'#84ac50');L(20+d,30,7+d*2,29,'#a4c468');flor(7+d*2,29,FU);borla(8,10,FU);borla(39,10,AM);N(6,i=>EB(12+i*4,43+(i>1&&i<4?2:0),5,5,[RJ,AM,TQ][i%3]))});
const espanta=()=>pose('espanta',128,136,()=>{g.translate(0,4);const X=64,s='#d8ac5c',c=PA,r=RJ;R(X-3,60,6,72,PS);R(X-3,60,2,72,'#a07c5c');R(6,58,116,5,PS);R(6,58,116,1,'#a07c5c');
for(const d of [-1,1])N(9,i=>L(X+d*50,60,X+d*(58+hs(i,3)*6),52+i*2.4,i%2?PA:s));
pg(r,X-52,52,X+52,52,X+50,72,X+31,75,X+27,106,X-27,106,X-31,75,X-50,72);for(const [y,k,h] of [[54,AM,2],[59,'#8a2c5c',4],[66,TQ,2],[70,FU,2]])R(X-50,y,100,h,k);N(16,i=>pg(ZZ,X-47+i*6,62,X-45+i*6,59,X-43+i*6,62));for(const [y,k,h] of [[80,AM,2],[84,'#8a2c5c',8],[95,TQ,2],[100,AM,1]])R(X-28,y,56,h,k);N(7,i=>{const x=X-24+i*8;pg(i%2?AM:ZZ,x-3,88,x,85,x+3,88,x,91)});N(14,i=>R(X-27+i*4,106,1,4+i%2,i%2?AM:r));N(12,i=>L(X-11+i*2,107,X-14+i*2.6,117+hs(i,2)*6,i%2?PA:s));
R(X+12,74,12,13,'#5a8ac0');R(X+12,74,12,1,ZZ);R(X+17,74,1,13,ZZ);N(4,i=>P(X+12+i*3,87,ZZ));
// cabeza de bolsa: gato
pg(c,X-28,30,X-30,4,X-10,17);pg(c,X+10,17,X+30,4,X+28,30);pg('#e89c8c',X-25,24,X-27,10,X-15,18);pg('#e89c8c',X+15,18,X+27,10,X+25,24);EB(X-29,14,58,44,c);EB(X+6,18,22,36,'#dcb06c');EB(X-27,16,46,36,c);N(40,i=>P(X-24+hs(i,1)*46,22+hs(i,2)*30,'#d0a464'));
// chullo
pg(r,X-22,17,X-12,2,X,-1,X+12,2,X+22,17);EB(X-24,8,48,18,r);R(X-26,17,52,7,'#8a2c5c');N(9,i=>pg(i%2?AM:TQ,X-25+i*6,23,X-22+i*6,18,X-19+i*6,23));R(X-26,16,52,1,AM);R(X-26,24,52,1,ZZ);R(X-13,9,26,2,AM);R(X-10,5,20,1,TQ);EB(X-6,-4,12,8,AM);
for(const d of [-1,1]){pg(r,X+d*30,24,X+d*22,24,X+d*24,44,X+d*28,46);L(X+d*26,45,X+d*27,60,AM);EB(X+d*27-3,59,7,7,FU)}
// cara: un botón y otro distinto, sonrisa cosida, bigotes de paja
EB(X-20,27,14,14,'#3a6ab0');EB(X-17,30,8,8,'#5c94d8');for(const [a,b] of [[-15,32],[-12,32],[-15,35],[-12,35]])P(X+a,b,INK);EB(X+7,28,12,12,INK);EB(X+9,29,8,8,NE);P(X+11,32,ZZ);P(X+14,35,ZZ);pg('#d0506c',X-4,39,X+4,39,X,43);L(X,43,X,46,TI);tl(TI,1,X,46,X-6,49,X-13,46);tl(TI,1,X,46,X+6,49,X+13,46);F([-11,-6,6,11],a=>R(X+a,45,1,4,TI));for(const d of [-1,1])for(const y of [40,44,48])L(X+d*16,y,X+d*38,y-3+(y-40),s);EB(X-24,40,7,5,'#e8a08c');EB(X+17,40,7,5,'#d8907c')});
const paj=(n,c,p)=>pose('paj'+n+c,20,20,()=>{g.translate(1,4);const y=n?1:0;EB(3,4+y,12,10,c);EB(2,1+y,9,9,lt(c,.15));P(4,4+y,INK);pg(AM,2,5+y,-1,6+y,2,7+y);EB(7,6+y,8,6,sh(c));pg(sh(c),13,8+y,18,5+y,17,10+y);RR(7,10,13,1,3,PS);if(p){pg(RJ,3,2+y,6,-3+y,10,2+y);R(2,2+y,9,1,AM)}});
const tirar=n=>pose('tirar'+n,60,56,()=>{ // abuela y nieta arrancan una papa más grande que ellas
g.translate(0,14);  EB(34,20,25,20,'#8a4c94');EB(37,22,13,8,'#b480b8');F([[42,33],[52,29],[48,36]],([x,y])=>R(x,y,2,1,'#4c2860'));N(3,i=>L(42,21,36+i*3,12-(i%2)*3,V1,2));flor(37,10,FU);
michi(22-n,40,{c:G3,ch:FU,po:TQ,br:[[9,13],[12,10]]});L(28-n,31,42,19,PS);michi(50,23-n,{c:G0,sit:1,d:-1,ch:AM,po:RJ,br:[[-6,16],[4,16]]});EB(28,37,32,5,TI)});
const agua=n=>pose('agua'+n,180,60,()=>{g.translate(0,56);const Y=x=>x<62?-5-rd(perfilE(E2,118+x)):-40;for(let x=0;x<175;x++){if(x>63&&x<143)continue;const y=Y(x),v=(x+n*4)%16;P(x,y,v<5?ZZ:'#a4dce4');P(x,y+1,v<8?'#7cc8d8':'#4c9cb8');P(x,y+2,(x+n*4)%8<3?'#a4dce4':'#4c9cb8');const y2=Y(x-1);if(x&&y2>y)for(let j=y;j<y2;j++)P(x-1,j,(j+n)%4?'#d4f0f0':'#7cc8d8')}});
const humo=n=>pose('humo'+n,30,50,()=>N(5,i=>{const y=44-i*9-n*2.2,r=3+i*1.2;EB(14+4*sin(i*1.3+n*.4)-r,y-r,r*2,r*2,['#fff8e680','#fff8e670','#fff8e658','#fff8e640','#fff8e628'][i])}));
Object.assign(E2,{
fondo(w){
// la ladera entera de andenes
const T=x=>-74-x*.24-14*sin(x*.012+.4)-3*sin(x*.07)+max(0,x-366)*1.7;
N(w,x=>R(x,T(x),1,p2(x)-T(x)+6,ai(V2,.2)));
const CU=[MU,'#c8b45c','#8cac60','#b8607c',MU,G0,'#849c78','#a46c94'];
for(let k=13;k>=0;k--){const v=.1+k*.028;for(let x=0;x<w;x++){const y=rd(-k*17+10+7*sin(x*.011+.6)*(1+k*.06)),t0=T(x);if(y<t0+4)continue;N(11,j=>P(x,y+j,ai(piedra(x,j+k*31,11,7,k),v)));R(x,y-6,1,6,ai(CU[k%8],v));if(x%3)P(x,y-6-(x*7+k)%3,ai(lt(CU[k%8],.25),v));if((x+k*3)%7===0){R(x,y-8,1,3,ai(CU[k%8],v));P(x,y-9,ai([AM,'#ffe8a0',FU,RJ,'#d8b8e8',AM,ZZ,FU][k%8],v))}P(x,y-1,ai('#d8ccb0',v))}
// sarunas: los escalones que salen del muro
N(3,i=>{const x=34+i*139+(k*47)%90,y=-k*17+10+7*sin(x*.011+.6)*(1+k*.06);if(x<w-20&&y>T(x)+12)N(4,j=>{R(x+j*4,y+8-j*3,5,2,ai('#d0c6b0',v));R(x+j*4,y+10-j*3,5,1,ai('#5c5868',v))})})}
for(let x=0;x<w;x++)if(x%2)R(x,T(x)-1-hs(x,3)*4,1,5,ai(V1,.25));
// caserío arriba y vicuñas en el filo
for(const [x,n] of [[340,26],[312,20]]){const y=rd(T(x+n/2))+5;muro(x,y-17,n,17,{cw:8,ch:6,a:.2,s:x});pg(ai(NE,.2),x+n/2-3,y,x+n/2-2,y-10,x+n/2+3,y-10,x+n/2+4,y);pg(ai(PO,.15),x-3,y-15,x+n/2,y-32,x+n+3,y-15);N(n/2,i=>L(x+n/2,y-31,x-2+i*2.3,y-15,ai(i%2?PA:PO,.2)))}
F([[166,1],[186,-1],[142,1]],([x,d])=>{const y=rd(T(x))+1,c=ai('#c88c58',.1);EB(x-7,y-12,14,7,c);RR(x-6,x+4,y-7,2,7,c);R(x+d*6-1,y-20,2,11,c);EB(x+d*7-3,y-23,7,5,c);R(x+d*5,y-25,1,3,c)});
// canaleta de piedra: baja por los escalones
for(let x=112;x<296;x++){const y=x<180?p2(x)-5:-40;R(x,y,1,6,J3);P(x,y+3,'#5c5868');P(x,y+4,J2)}torre(292,-35,10,22,4,0);R(294,-46,6,6,NE);EB(96,-7,26,8,J3);EB(98,-6,22,5,'#7cc8d8');
// borde izquierdo: mazorcas gigantes; borde derecho: el muro de la colca
muro(0,-84,11,84,{cw:9,ch:8,s:6});R(-1,-87,13,4,J2);R(-1,-87,13,1,ZZ);musgo(0,-83,11,2);maiz(18,0,66,1);maiz(78,0,68,2);maiz(128,p2(128),56,3);maiz(306,p2(306),56,4);maiz(322,p2(322),62,1);maiz(338,p2(338),52,2);
muro(388,-126,12,56,{cw:9,ch:8,s:3});R(386,-129,14,4,J2);R(386,-129,14,1,ZZ);musgo(387,-125,12);
// huatia: el hornito de terrones con papas
for(let j=0;j<5;j++)N(7-j,i=>EB(350+i*5+j*2.5,-76-j*4,7,7,(i+j)%2?G4:TI));EB(361,-78,10,9,'#3c2c3c');R(363,-73,6,2,'#ffa040');R(364,-75,3,2,J7);
D(espanta(),200,-170);michi(379,-70,{c:G4,ch:AM,po:'#5a78b0',br:[[-10,17],[7,15]]});velo(182,-35,74,50)},
piso(w,h){suelo(E2,w,h,24);
// papas de colores bajo la tierra
N(17,i=>{const x=16+i*23+hs(i,4)*6,y=38+hs(i,5)*10;L(x,22,x,y-5,'#c8b48c');N(4,k=>{const a=x-8+k*5.5,b=y+4+hs(i,k)*9;L(x,y-5,a,b-4,'#c8b48c');papa(a,b,PAP[(i+k)%6],3+(k+i)%2)})});
hoyo(28,64,62,30,(x,y)=>{cuy(x-16,y,G0,1);cuy(x+15,y,'#a89098');R(x-5,y-6,11,2,PS);R(x-1,y-4,2,4,PS);papa(x-2,y-6,PAP[0],3);vela(x+3,y-6)});
hoyo(214,68,66,28,(x,y)=>{vizca(x+2,y);R(x-26,y-4,8,4,RJ);vela(x-22,y-4);txt('Z',x+16,y-18,CR)});N(6,i=>papa(318+i*11,78+(i%2)*9,PAP[i],5));hoyo(342,100,40,24,(x,y)=>michi(x,y,{sit:1,zz:1,c:G2,ch:TQ}));N(9,i=>papa(20+i*41,112+hs(i,3)*14,PAP[(i*2)%6],5))},
vivo(w,t){const n=fl(t*8)%4,p=fl(t*2.2)%2;N(4,i=>{agua(i);alpaca(i);humo(i)});
D(agua(n),118,-56);
D(alpaca(fl(t*3.2)%4),14,-82);D(tirar(p),70,-53);
const b=fl(t*3);D(paj(b%2,G0,1),208,-130);D(paj((b+1)%2,'#6a9ac8'),222,-130);D(paj(fl(t*1.3)%2,'#e8c050'),288,-130);D(flip(paj(fl(t*1.7)%2,'#c86a80',1)),302,-130);
D(humo(fl(t*2)%4),352,-141)},
piezas:[{x:182,f:()=>S(74,54,()=>{ // cajones de la cosecha
const cj=(x,y,w,h,c)=>{R(x,y,w,h,c);for(let j=5;j<h;j+=6)R(x,y+j,w,1,dk(c,.35));R(x+w-4,y,4,h,dk(c,.22));R(x+2,y,3,h,lt(c,.2));R(x+w-8,y,3,h,lt(c,.1))};
cj(0,30,72,24,'#c87c3c');R(17,34,36,15,'#5a3044');N(5,i=>papa(21+i*7,48,PAP[i],4));N(4,i=>papa(24+i*7,43,PAP[(i+2)%6],4));
cj(36,7,36,21,G0);EB(46,9,15,17,'#7a4030');EB(49,10,9,15,'#ffd850');for(let j=0;j<12;j+=3)for(let i=0;i<6;i+=3)R(51+i,12+j,2,2,(i+j)%2?ZZ:'#f0a020');
ta(0,27,74,'#8a4c30');ta(34,3,40,'#8a4c30')}),pl:[[0,74,27],[34,74,51]]}],
obst:[
{b:'rl',n:8,v:34,fps:10,x:150,f:i=>memo('papar',()=>giro(7,(u,v,r)=>(u+3)**2+(v+3)**2<3||(u-4)**2+(v-1)**2<3||(u+1)**2+(v-4)**2<2?'#4a1c6c':u>1&&v<-1&&r<34?'#f0a0f0':r>38&&u<0?'#8c34b0':'#b850d8'))[i]},
{b:'st',x:278,f:()=>memo('choclo',()=>S(14,20,()=>{EB(2,1,10,19,'#ffd83c');for(let j=3;j<17;j+=3)for(let i=0;i<9;i+=3)R(3+i,j,2,2,(i+j)%2?'#fff4a8':'#f0a020');pg('#38a848',0,20,0,8,5,15,7,20);pg('#2c8840',14,20,14,8,9,15,7,20);N(4,i=>L(6+i,1,3+i*3,0,'#c85a30'));RR(4,9,7,2,3,INK);R(6,11,3,1,'#a03c30')}))},
{b:'wk',n:2,v:26,fps:6,hb:[15,16],x:134,f:i=>memo('llamita'+i,()=>S(23,20,()=>{const c=ZZ;R(9+i,14,2,6,'#d8b8b0');R(12-i,14,2,6,c);R(17+i,14,2,6,'#d8b8b0');R(20-i,14,2,6,c);EB(7,8,16,9,c);R(20,7,3,4,c);R(6,4,5,9,c);EB(0,3,9,7,c);RR(5,8,0,2,4,c);P(6,1,'#f08aa0');R(3,5,2,2,INK);P(0,6,'#a85a68');R(10,7,9,6,'#f02c6c');R(10,9,9,1,'#ffd040');R(10,11,9,1,'#30b8c8');R(6,10,5,2,'#ffa020')}))}]});
CUZ.esc.terrazas=E2;

/* ---------- SELVA: el bosque de nubes. Una estela con cara de gato que pestañea y el concurso de baile de los gallitos ---------- */
const E3={w:400,perfil:[[136,24,50,4],[320,24,48,4]]},p3=x=>-rd(perfilE(E3,x));
const tronco=(x,y,w,h,c,s=1)=>{N(w,i=>{const k=hs(i,s);R(x+i-(i<2?1:0),y-h,1,h,k>.7?lt(c,.14):k<.3||i>w*.72?dk(c,.18):c)});N(rd(h/16),i=>{const Y=y-8-i*16-hs(i,s)*6;EB(x-2+(i%2)*(w-6),Y,9,5,MU);R(x-1+(i%2)*(w-6),Y,6,1,'#a4bc64')})};
const brom=(x,y,c=RJ)=>{N(7,i=>L(x,y,x-9+i*3,y-6-3*sin(i/6*PI)-hs(i,x)*2,i%2?MU:V1,2));pg(c,x-3,y-4,x,y-13,x+3,y-4);R(x-1,y-11,1,5,AM)};
const liana=(x,y,l,s=1)=>{N(l,j=>{const X=x+2*sin(j*.09+s);P(X,y+j,V0);if(j%7===s%7)R(X-3,y+j,3,2,V1);if(j%7===(s+3)%7)R(X+1,y+j,3,2,MU)})};
const oso=n=>pose('oso'+n,64,74,()=>{const c='#4a3c44',l='#64525a',k='#f4dcb0';EB(8,26,44,40,c);EB(14,34,28,28,l);tl(c,10,16,58,14,70);EB(8,64,14,9,l);EB(36,54,20,15,c);EB(48,56,12,11,l);N(3,i=>EB(50+i*3,57+i,3,3,'#8a7078'));
EE(10,38,1,12,12,c);EE(13,41,4,6,6,'#a88080');EB(11,4,38,31,c);
EE(14,32,10,15,15,k);EE(16,33,12,12,12,c);EE(18,35,13,8,9,ZZ);RR(20,37,15,5,6,INK);PP(21,38,16,ZZ);EB(21,20,18,13+n,k);EB(27,20,7,5,INK);if(n)EB(26,28,9,5,'#8a3c4c');else R(26,29,9,1,TI);EE(12,42,24,6,4,'#d88a80');
const y=n?33:36;tl(c,9,12,40,20,y+9);tl(c,9,48,40,38,y+9);brom(30,y+10,FU);EE(18,35,y+4,8,8,l);N(3,i=>P(24+i*5,y+(n?2:6),MU))});
const gallo=n=>pose('gallo'+n,26,28,()=>{const c='#f05030',y=[0,4,2][n];EB(5,8+y,16,14-y/2,c);if(n){pg(K1,18,12+y,26,4+y,25,14+y,17,18);pg(K1,7,14+y,0,6+y,1,16+y,8,19)}else{EB(11,11,11,9,K1);R(14,17,7,2,'#b8b4b8')}pg(K1,15,19,24,21,17,23);EB(1,y,15,14,c);EB(0,y,11,12,'#ff7848');EB(9,4+y,5,5,ZZ);R(11,5+y,2,3,INK);P(1,9+y,AM);R(9,22,2,6,AM);R(14,22,2,6-(n===1?2:0),AM);R(7,27,4,1,AM);R(14,27-(n===1?2:0),4,1,AM)});
const jueza=(s,n)=>pose('jue'+s+n,26,32,()=>{g.translate(0,3);const c=G4;EB(6,12,14,14,c);EB(9,14,11,10,sh(c));EB(3,6,13,12,lt(c,.1));EB(2,4,9,7,c);EB(6,8,5,5,ZZ);R(7,9,2,3,INK);pg(AM,3,11,0,13,4,14);RR(9,13,25,1,4,AM);const y=n?-3:0;L(19,16,20,y+8,c,2);R(14,y,11,9,ZZ);R(14,y+9,11,1,J2);txt(s,20,y+2,RJ,1,.5)});
const colib=(n,c,a='#d8f0e8c0')=>pose('col'+n+c,24,18,()=>{EB(8,6,10,7,c);pg(sh(c),16,9,24,15,15,13);EB(4,4,8,7,lt(c,.2));L(0,8,4,7,INK);P(6,6,INK);R(6,9,4,2,FU);pg(a,...n?[10,8,12,-1,18,0,15,8]:[10,9,11,17,17,17,15,9])});
const estela=()=>pose('estela',100,124,()=>{const X=50;PG([[8,124],[14,34],[13,4],[32,18],[68,18],[87,4],[86,34],[92,124]],'#a8a090');g.globalCompositeOperation='source-atop';
for(let y=0;y<124;y++)for(let x=6;x<94;x++){const k=hs(x>>1,y>>1);P(x,y,mix(k>.86?J2:k<.12?J3:'#a8a090',G1,clamp((x-X-14)/60,0,.42)))}g.globalCompositeOperation='source-over';
const o=G1,c=J2;tl(c,1,8,123,14,34,13,4,32,18,68,18,87,4);pg(J3,18,28,17,12,28,20);pg(J3,72,20,83,12,82,28);
// chakana en la frente
const cr=(x,y,s,c)=>{R(x-s,y-s*3,s*2,s*6,c);R(x-s*3,y-s,s*6,s*2,c);R(x-s*2,y-s*2,s*4,s*4,c)};cr(X,30,3,o);cr(X,31,2,c);R(X-1,30,2,2,o);
// ojos: cuencas talladas (los párpados van aparte)
for(const x of [18,55]){EB(x-1,41,29,25,o);EB(x,43,27,22,'#5a5468')}pg('#e08c80',X-6,68,X+6,68,X,75);R(X-6,68,12,1,'#f4b0a0');tl(o,2,X,75,X,79,X-8,83,X-16,80);tl(o,2,X+1,79,X+9,83,X+17,80);for(const d of [-1,1])for(const y of [70,75,80])L(X+d*22,y,X+d*36,y-3+(y-70)*.7,o);
// patas cruzadas y greca de escalones
for(const x of [26,54]){EB(x,92,20,15,o);EB(x+1,92,19,13,c);for(const a of [6,11])R(x+a,99,1,5,o)}R(12,109,77,1,o);N(7,i=>{const x=15+i*11;R(x,117,8,3,o);R(x+2,114,6,3,o);R(x+5,111,3,3,o)});
musgo(13,5,14,1);musgo(28,17,46,2);musgo(72,9,14,3);musgo(16,66,10,8);musgo(9,90,9,5);musgo(82,60,8,6);orq(22,14,FU,5);brom(76,15,'#e87040')});
const ojos=n=>pose('ojos'+n,66,26,()=>{for(const x of [0,37]){if(n<3){EB(x,1,27,22,'#ffd468');EB(x+2,2,21,12,'#ffec9c');const d=[0,-5,5][n];EB(x+9+d,2,9,20,INK);R(x+10+d,5,3,5,ZZ);R(x+3,1,21,3,J3)}else{EB(x,1,27,22,J2);if(n>3)EB(x+1,1,25,18,J2);else{EB(x+2,11,23,10,'#ffd468');R(x+9,12,9,8,INK)}R(x+3,n>3?17:10,21,2,G1)}}});
const casc=n=>pose('casc'+n,44,128,()=>{for(let x=0;x<34;x++)for(let y=0;y<116;y++){const k=(y-n*5+hs(x>>1,3)*40+400)%20,e=min(x,33-x);if(e<2&&hs(x,y>>2)>.5)continue;P(x+4,y,k<6?ZZ:k<11?'#d4f0ec':hs(x>>1,9)>.5?'#a4d8dc':'#84c4cc')}N(9,i=>EB(-2+i*5,110+((i+n)%3)*2,11,12,i%2?ZZ:'#dcf0ec'))});
const cara=(x,y)=>{const o=G1;pg(o,x-8,y-3,x-8,y-9,x-3,y-5);pg(o,x+3,y-5,x+8,y-9,x+8,y-3);EB(x-8,y-6,17,14,o);EB(x-6,y-4,13,11,'#e0d6c4');RR(x-4,x+3,y-1,2,3,INK);P(x,y+2,'#e06a6a');R(x-2,y+4,5,1,INK)};
Object.assign(E3,{
fondo(w){
// bosque de niebla, en capas
N(w,x=>{const a=-112-10*sin(x*.03)-14*abs(sin(x*.045+1))-hs(x>>1,2)*7;R(x,a,1,8-a,ai(V3,.3))});
N(13,i=>{const x=16+i*28,h=96+hs(i,3)*24;R(x,-h,4,h+4,ai(V2,.42));EB(x-15,-h-14,34,20,ai(V2,.42));EB(x-9,-h-20,22,15,ai(V3,.2))});
N(w,x=>{const a=-64-11*abs(sin(x*.05))-hs(x>>1,6)*8;R(x,a,1,8-a,ai(V2,.2));if(x%3)P(x,a+4+hs(x,2)*18,ai(MU,.2))});
N(9,i=>{const x=22+i*46,y=-60-hs(i,8)*18;tl(ai(TI,.35),3,x,6,x+3,y);N(7,k=>fronda(x+4,y,19,-.2+k*.58,ai(k%2?V1:K2,.2),.018))});
N(16,i=>EB(-6+i*27,-30-(i%3)*5,44,13,'#f4ece02c'));
N(w,x=>{const y=p3(x),a=y-12-9*abs(sin(x*.07+2))-hs(x>>1,4)*6;R(x,a,1,y-a+4,V1);if(x%2)R(x,a,1,2,MU);if(hs(x,7)>.7)P(x,a+6+hs(x,1)*8,V2)});
// el árbol del oso
tronco(4,2,24,152,K3,3);pg(K3,0,4,4,-14,28,-14,36,4);tl(K3,9,22,-62,56,-70,96,-66,134,-70);tl(J3,2,22,-65,56,-73,96,-69,134,-73);tl(K3,6,20,-118,48,-134,84,-138);N(6,i=>EB(-8+i*17,-152+(i%3)*7,34,18,i%2?V1:K2));N(26,i=>R(-4+hs(i,1)*98,-150+hs(i,2)*22,4,2,MU));musgo(30,-60,100,3);brom(14,-108,'#e87040');orq(134,-72,FU,4);tl(K3,5,24,-32,60,-40,82,-38);musgo(28,-31,50,6);
F([[52,-130,30],[122,-64,30],[74,-134,30]],([x,y,l],i)=>liana(x,y,l,i+1));
// risco de la cascada: borde derecho
for(let x=326;x<w;x++){const a=-168+max(0,346-x)*2.2+5*sin(x*.2),b=p3(x)+4;for(let y=rd(a);y<b;y++)P(x,y,mix(piedra(x,y+300,16,14,12),V1,.22))}musgo(338,-168,60,2);N(5,i=>fronda(343-i*2,-150+i*22,20,PI-.4,i%2?V1:MU,.02));orq(334,-96,'#f08848',4);N(5,i=>brom(392,-150+i*22,i%2?FU:RJ));EB(340,-58,54,13,'#84c4cc');
// al pie: helechos y orquídeas
helecho(60,0,24,V1);helecho(112,0,19,K2);orq(88,0,'#f08848',5);orq(44,0,FU,5);helecho(160,p3(160)+2,26,V1);orq(184,-24,FU,6);helecho(206,-24,18,K2);helecho(326,p3(326),20,V1);orq(390,-48,FU,4);D(estela(),238,-147);velo(192,-24,64,50)},
piso(w,h){suelo(E3,w,h,20);
N(15,i=>{const c=i%2?'#a07c64':'#8a6858';let X=10+i*27,Y=12;N(9,k=>{const a=X+(hs(i,k)-.5)*13,b=Y+6+hs(k,i)*4;L(X,Y,a,b,c,k<3?3:k<6?2:1);if(k===4)L(X,Y,X+(i%2?14:-14),Y+11,c);X=a;Y=b})});
// hormigas podadoras, armadillo dormido y michi con cuy tomando chocolate
tl('#382c3c',6,100,52,130,60,160,56,196,64);N(9,i=>{const x=102+i*11,y=55+[0,3,6,6,4,2,4,6,8][i];R(x,y,3,2,'#c85a48');P(x-1,y,INK);pg('#a4c468',x,y-1,x+2,y-5,x+4,y-1)});
hoyo(30,62,56,30,(x,y)=>{EB(x-14,y-15,28,15,'#b89880');N(5,i=>R(x-10+i*5,y-14,1,13,'#8a6c64'));EB(x-20,y-8,12,8,J2);R(x-16,y-5,3,1,INK);pg(J2,x-14,y-7,x-13,y-13,x-10,y-8);txt('Z',x-18,y-18,CR)});
hoyo(252,58,64,32,(x,y)=>{michi(x-13,y,{c:G1,sit:1,ch:RJ,br:[[5,12],[8,12]]});R(x-3,y-7,14,2,PS);R(x+3,y-5,2,5,PS);R(x,y-10,4,3,ZZ);vela(x+7,y-7);cuy(x+19,y,G2)});
N(7,i=>EB(20+i*55,100+(i%2)*14,16,9,i%2?J3:'#a09684'))},
vivo(w,t){N(4,casc);N(5,ojos);N(3,gallo);N(2,i=>{oso(i);jueza('9',i);jueza('10',i)});
D(casc(fl(t*10)%4),348,-168);const b=t%4.2,n=b<.12||(b>.3&&b<.42)?3:b<.3?4:[0,1,0,2][fl(t/2.1)%4];D(ojos(n),256,-24-81);
D(oso(fl(t*2.6)%2),20,-139);const k=fl(t*4);D(gallo(k%3),84,-101+(k%3===1?-2:0));D(flip(gallo((k+1)%3)),110,-101);
D(jueza('9',(k>>2)%2),40,-72);D(jueza('10',((k>>2)%2)^1),62,-71);
const f=fl(t*16)%2;D(colib(f,'#38a08c'),214+sin(t*1.3)*5,-112+sin(t*2.1)*4);D(flip(colib(f^1,'#7a68b8')),166+sin(t*.9)*8,-74+sin(t*1.7)*5)},
piezas:[{x:190,f:()=>S(66,54,()=>{ // tronco hueco con musgo y piedra tallada
R(0,31,64,23,G4);for(let j=4;j<23;j+=5)R(2,31+j,60,1,'#7a4830');R(0,31,64,3,'#c48850');EB(5,33,22,20,'#e0ac68');EB(8,36,16,15,'#4a2c3c');RR(12,18,41,2,3,J7);EB(40,38,9,9,'#7a4830');EB(42,40,5,5,'#c48850');
R(32,8,30,20,J2);R(56,8,6,20,'#8a8290');cara(45,18);ta(0,27,66,K4);N(16,i=>R(i*4,31,3,hs(i,3)*4+1,K4));ta(30,3,36,K4);N(9,i=>R(30+i*4,7,3,hs(i,5)*2+1,K4))}),pl:[[0,66,27],[30,66,51]]}],
obst:[
{b:'hg',n:2,fps:8,y:[7,7],hb:[16,12],x:100,f:i=>memo('ramo'+i,()=>S(26,44,()=>{const r='#ff4a24',f='#ff3c9c';tl('#2c8c48',2,10,13,14,20,12,30);R(14,20,5,3,'#58c050');R(8,25,5,3,'#58c050');pg(K1,17,8,25,6,25,11,18,12);EB(7,4,13,10,r);EB(1,1,12,11,r);EB(0,0,9,9,'#ff7c48');EB(5,4,4,4,ZZ);R(6,5,2,2,INK);R(0,7,2,2,J7);i?pg(K1,10,8,19,8,21,17,14,16):pg(K1,10,7,19,8,22,0,15,0);F([[4,28],[14,28],[5,36],[13,36],[9,24]],([x,y])=>EB(x-1,y,9,8,f));EB(8,29,10,10,'#ffb0dc');EB(10,31,6,7,'#ffd830');P(12,33,RJ);P(14,35,RJ)}))}, // un gallito trae la flor
{b:'fl',n:2,v:58,fps:14,y:[8,8],x:300,f:i=>memo('colf'+i,()=>S(24,18,()=>D(colib(i,'#20d0b0',ZZ),0,0)))},
{b:'rl',n:8,v:32,fps:9,x:160,f:i=>memo('piedrar',()=>giro(8,(u,v,r)=>(abs(u)===3&&v>-4&&v<0)?INK:v===2&&abs(u)<3||v===1&&abs(u)===3?INK:v===0&&abs(u)<2?'#ff7080':v<-5?'#58b040':r>50&&u>3?'#c07828':'#ffb850'))[i]}]});
CUZ.esc.selva=E3;
}
/* Cuzco c: el taller, el Templo del Cóndor, la feria de Pisac y la luz. */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),N=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const pg=(c,...l)=>PG(l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),c),tl=(c,k,...l)=>TL(l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),c,k);
const LU=c=>(c.lu=1,c),D=(c,x,y)=>{x=rd(x);y=rd(y);g.drawImage(c,x,y);CUZ.ti&&CUZ.ti(c,x,y)},hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+9.1)*43758.5453;return q-fl(q)};
const LI='#7c7494',sh=(c,k=.24)=>mix(c,'#5e5488',k),BL='#f4ecd8',RO='#c83a5a',AM='#f0b030',TQ='#3aa0a0',VI='#6a4a9a',FU='#e8609a',MA='#8a6248',MC='#b88a5c',AD='#dcc09a',IC='#cfae68',NE='#3c3450',VE='#6a9a52';
const GA=['#e8964a','#7c7690','#f2e2c8','#aaa0ac','#c08a58','#4c4860'];
const TE=[[RO,AM,VI,FU,TQ],['#e8703a',RO,BL,TQ,AM],[VI,FU,AM,'#3a6ab0',RO],['#3a8a5a',AM,RO,BL,VI],['#3a6ab0',BL,RO,AM,TQ]];
// piedra inca encajada sin mezcla: cada piedra es una celda con su luz arriba a la izquierda y su sombra abajo
const PI1=['#b8aa94','#a8a090','#aca08e','#9c9484','#c2b49c'],PI2=['#6c6480','#625a78','#746a84','#5a5270','#665c78'],PI3=['#8a8292','#807890','#948a96','#78708a','#8c8290'];
const muro=(x,y,w,h,s=13,o={})=>{const p=o.p||PI1,sx=s*1.35,sy=s,ju=o.j||sh(dk(p[3],.3),.3),mu=o.m;for(let j=y;j<y+h;j++){let c0=null,i0=x;for(let i=x;i<=x+w;i++){let c=null;if(i<x+w&&(!mu||mu(i,j))){const B=fl(j/sy);let d1=1e9,d2=1e9,ax,ay,bx,by,id=0;for(let b=B-1;b<B+2;b++){const A=fl((i-(b&1)*sx*.5)/sx);for(let a=A-1;a<A+2;a++){const X=(a+.5+(b&1)*.5+(hs(a,b)-.5)*.55)*sx,Y=(b+.5+(hs(a+41,b)-.5)*.5)*sy,q=max(abs(i-X)*.72,abs(j-Y))+.45*min(abs(i-X)*.72,abs(j-Y));if(q<d1){d2=d1;bx=ax;by=ay;d1=q;ax=X;ay=Y;id=a*7+b*13}else if(q<d2){d2=q;bx=X;by=Y}}}
const e=d2-d1,n=((id%5)+5)%5;c=p[n];if(e<1.15)c=ju;else if(e<3.2){const v=(by-ay)*1.2+(bx-ax)*.6;c=v<0?lt(c,.26):sh(c,.26);if(v<0&&n===2&&o.v&&by<ay)c=mix(c,'#7a9a4a',.6)}else if(hs(i>>1,j)>.95)c=sh(c,.12)}
if(c!==c0){if(c0)R(i0,j,i-i0,1,c0);c0=c;i0=i}}}};
const trap=(x,y,w,h,c)=>pg(c,x-w/2,y,x-w*.38,y-h,x+w*.38,y-h,x+w/2,y); // el trapecio inca: más angosto arriba
const nicho=(x,y,w=18,h=24,c='#6a5e74')=>{trap(x,y+1,w+6,h+4,'#c8bca4');trap(x,y,w,h,c);trap(x+1,y,w-3,h-3,dk(c,.16));R(x-w*.38-5,y-h-5,w*.76+10,4,'#d2c6ac');R(x-w*.38-5,y-h-1,w*.76+10,1,sh('#a8a090',.4));R(x-w/2-3,y,w+6,2,'#e0d4b8')};
// telas de aguayo: franjas lisas y franjas con rombos
const tela=(x,y,w,h,k=0,v=0)=>{const p=TE[k%5],W=v?w:h;let a=0,i=0;while(a<W){const n=min([5,1,3,1,2,1][i%6],W-a),c=p[(i*2+k)%5],X=v?x+a:x,Y=v?y:y+a;R(X,Y,v?n:w,v?h:n,c);if(n===5||n===3)for(let q=1;q<(v?h:w)-1;q+=n===5?5:3){const l=p[(i*2+k+3)%5],o=n===5?1:0;if(n===5){v?(R(X+2,Y+q,1,3,l),R(X+1,Y+q+1,3,1,l)):(R(X+q,Y+2,3,1,l),R(X+q+1,Y+1,1,3,l))}else v?P(X+1,Y+q,l):P(X+q,Y+1,l)}a+=n;i++}};
const ichu=(x0,x1,y,h,s=8)=>{pg(IC,x0-4,y,x0+s,y-h,x1-s,y-h,x1+4,y);N((x1-x0)*h/14,i=>{const u=hs(i,x0),v=hs(i,3)*h,m=s*(v/h)-4*(1-v/h),X=x0+m+u*(x1-x0-2*m-2);R(X,y-v,1,3+hs(i,5)*4,i%3?'#b08c50':'#e8cc88')});for(let i=x0-4;i<x1+4;i+=2)R(i,y-1,2,2+hs(i,8)*4,i%4?'#a8844c':IC);R(x0+s-2,y-h-2,x1-x0-2*s+4,3,'#e4c880');for(let i=x0+s;i<x1-s;i+=7)tl('#9a7440',1,i,y-h-2,i+3,y-h+2)}; // techo de paja brava
const chu=(x,T,c,p=[RO,AM])=>{pg(p[0],x-7,T+3,x-6,T-2,x-3,T-5,x+4,T-5,x+7,T-2,x+8,T+3);R(x-7,T+2,15,2,p[1]);for(let i=-6;i<7;i+=3)R(x+i,T+2,1,2,p[2]||BL);for(let i=-5;i<6;i+=2)P(x+i,T-1,p[1]);for(const a of [-8,7]){R(x+a,T+3,2,7,p[0]);R(x+a,T+10,1,3,p[1])}EB(x-2,T-9,5,5,p[1]);for(const s of [-1,1]){pg(c,x+s*3,T-1,x+s*7,T-7,x+s*8,T+2);P(x+s*6,T-3,'#f0a0a0')}};
// michi parado; o: c pelaje, d hacia dónde mira, p poncho, ch chullo, br manos, sit, zz ojos cerrados, so sombrero
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GA[0],cl=lt(c,.5),co=sh(c,.42),h=o.sit?18:22,T=y-h,p=o.p;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
if(o.sit){EB(x-6,y-9,13,9,c);R(x-4,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-6,3,6,c);R(x+a,y-1,4,1,cl)}
if(p){pg(p[0],x-4,T+9,x+5,T+9,x+7,y-5,x-6,y-5);R(x-5,T+14,11,1,p[1]);R(x-6,y-7,13,1,p[1]);for(let i=-5;i<7;i+=2)P(x+i,y-5,p[1])}else{R(x-4,T+9,9,h-13,c);EB(x-1,T+10,5,6,cl)}
for(const s of [-1,1]){pg(c,x+s*2,T+2,x+s*7,T-4,x+s*8,T+5);P(x+s*6,T,'#f0a0a0')}EB(x-7,T,15,11,c);const e=x+d*2;
R(x-1,T,1,3,co);R(x+1,T,1,2,co);if(o.ch)chu(x,T,c,o.ch);EB(e-3,T+6,7,4,cl);
if(o.zz){R(e-4,T+6,3,1,INK);R(e+2,T+6,3,1,INK)}else{R(e-3,T+5,1,2,INK);R(e+3,T+5,1,2,INK)}P(e,T+7,'#d06a6a');if(o.ab)EB(e-1,T+8,3,3,'#8a3a4a');else R(e-1,T+8,3,1,co);
if(o.so){EB(x-4,T-6,9,8,o.so);R(x-9,T,19,2,o.so);R(x-4,T-1,9,1,AM);for(const s of [-1,1]){pg(c,x+s*4,T,x+s*8,T-7,x+s*9,T);P(x+s*7,T-2,'#f0a0a0')}}
(o.br||[]).forEach((m,i)=>{const q=p?p[0]:c;L(x+(i?4:-5),T+10,x+m[0],y+m[1],p?dk(q,.12):co,2);R(x+m[0],y+m[1],2,2,c)})};
const pers=(x,y,o={})=>{const T=y-21,pi=o.pi||'#c08a5c',d=o.d||1;pg(o.fa||NE,x-3,y-11,x+4,y-11,x+7,y-2,x-6,y-2);R(x-6,y-4,13,1,o.f2||AM);R(x-6,y-3,13,1,RO);R(x-3,y-2,2,2,'#7a5038');R(x+2,y-2,2,2,'#7a5038');R(x-4,T+8,9,5,o.to||RO);R(x-3,T+8,1,5,AM);R(x+3,T+8,1,5,AM);EB(x-4,T,9,9,pi);R(x-4,T,9,3,'#2c2236');for(const s of [-4,4]){R(x+s,T+2,1,9,'#2c2236');P(x+s,T+11,FU)}R(x+d-2,T+4,1,2,INK);R(x+d+2,T+4,1,2,INK);P(x+d-3,T+6,'#e08a70');P(x+d+3,T+6,'#e08a70');R(x+d-1,T+6,3,1,'#a04a4a');if(o.mo){EB(x-9,T-3,19,5,RO);R(x-8,T-1,17,1,AM);R(x-4,T-4,9,2,dk(RO,.2));for(let i=-8;i<9;i+=4)P(x+i,T+1,BL)}(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+9,x+m[0],y+m[1],o.to||RO,2);R(x+m[0],y+m[1],2,2,pi)})};
const aribalo=(x,y,h,c='#c87a4a')=>{const w=h*.66;EB(x-w/2,y-h*.72,w,h*.6,c);pg(c,x-w*.36,y-h*.3,x+w*.36,y-h*.3,x+1,y,x-1,y);R(x-w*.12,y-h*.95,w*.26,h*.3,c);R(x-w*.24,y-h,w*.5,2,lt(c,.35));EB(x+w*.12,y-h*.66,w*.34,h*.42,sh(c,.25));for(const s of [-1,1])R(x+s*w*.5-1,y-h*.4,2,3,dk(c,.3));N(w-3,i=>R(x-w/2+2+i,y-h*.46+(i%4<2?0:1),1,2,i%4<2?BL:NE));R(x-w*.3,y-h*.6,w*.4,1,NE)};
const vela=(x,y,h=7)=>{for(const [r,a] of [[11,'1c'],[6,'30']])EB(x-r,y-h-2-r,r*2,r*2,'#ffd070'+a);R(x-1,y-h,3,h,'#f8e8c4');P(x+1,y-h+2,'#d8b88a');R(x-2,y-1,5,1,'#b08a60')};
const llama=q=>memo('fv'+q,()=>LU(draw(5,7,()=>{EB(0,1,5,6,'#ffb040');R(q?2:1,0,2,4,'#ffe890');R(1,4,3,2,'#fff8d8')})));
const quipu=(x,y,w,n)=>{for(let i=0;i<=w;i++)R(x+i,y+3*sin(PI*i/w),1,2,'#e8d4a8');N(n,i=>{const X=rd(x+3+i*(w-6)/(n-1)),Y=rd(y+2+3*sin(PI*(X-x)/w)),l=12+hs(i,n)*12,c=TE[i%5][i%4];R(X,Y,1,l,c);N(3,k=>R(X-1,Y+3+k*4+hs(i,k)*3,3,2,k%2?lt(c,.35):dk(c,.15)))})};
const choclo=(x,y,l=7)=>{EB(x,y-4,l,4,'#f4d068');for(let i=1;i<l-1;i+=2)P(x+i,y-3,'#fff0b0');pg(VE,x-1,y-1,x+3,y-4,x+3,y)};
const cart=(s,x,y,c=MA,f=BL,k=1)=>{const w=tw(s,k)+8,a=rd(x-w/2);R(a-1,y-1,w+2,5*k+8,dk(c,.35));R(a,y,w,5*k+6,c);R(a,y,w,1,lt(c,.35));txt(s,x,y+3,f,k,.5)};
const musgo=(x,y,w)=>{for(let i=0;i<w;i+=2)R(x+i,y+hs(i,x)*2-1,2+hs(i,x+1)*2,1+hs(i,x+2)*3,i%3?'#7a9a4a':'#96b05c')};
const pasto=(x,y,n=4,c=IC)=>{N(n*2,i=>{const a=(i/(n*2-1)-.5)*n*2.4;L(x+a*.3,y,x+a,y-4-hs(i,x)*5,i%2?c:lt(c,.3))})};
const orqu=(x,y,c=FU)=>{L(x,y,x+2,y-8,VE);R(x-2,y-2,5,1,VE);for(const [a,b] of [[2,-9],[4,-6],[0,-5]]){R(x+a-1,y+b,3,1,c);R(x+a,y+b-1,1,3,c);P(x+a,y+b,AM)}};
const VIZ=(x,y,c='#a89c98',zz=1)=>{tl(sh(c,.3),2,x+7,y-3,x+12,y-4,x+13,y-7);EB(x-8,y-9,16,9,c);EB(x-5,y-5,12,5,lt(c,.25));EB(x-12,y-9,9,8,c);R(x-10,y-14,2,6,c);R(x-7,y-14,2,6,sh(c,.2));P(x-10,y-12,'#e8b0b0');zz?R(x-10,y-5,3,1,INK):R(x-9,y-6,1,2,INK);P(x-12,y-5,'#d06a6a');L(x-12,y-3,x-16,y-2,lt(c,.5))}; // vizcacha dormilona
// bajo el camino: muro encajado y, debajo, las capas de un andén de verdad (tierra, arena, cascajo, piedra)
const CA=['#6c5450','#84665a','#b0926c','#8c7c7c','#6a6076','#544c68'];
const suelo=(w,h,k,cosas=[])=>{muro(0,3,w,44,k%2?15:12,{p:k===1?PI3:PI1,v:1});R(0,0,w,1,'#fff0d0');R(0,1,w,1,'#e8dabc');R(0,2,w,1,'#cbbca0');R(0,3,w,1,'#7c728a');for(let x=0;x<w;x+=2){let y=45+rd(1.5*sin(x*.09+k));N(9,i=>{const b=i>7?h:45+(i+1)*19+rd(2.5*sin(x*(.05+i*.007)+i*2+k));if(b>y)R(x,y,2,b-y,i>5?CA[4+i%2]:CA[i]);R(x,y,2,1,lt(CA[min(5,i)],.18));y=b})}
N(w*h/90,i=>{const x=hs(i,k)*w,y=50+hs(i,k+1)*(h-52),n=2+hs(i,2)*5;if(y>98&&y<126){EB(x,y,n+3,n,'#a89c94');R(x+1,y,n,1,'#c8bcac')}else R(x,y,n,1,y>126?'#7c7290':i%2?'#5a4650':'#c0a080')});
N(w/26,i=>{const x=10+i*26+hs(i,5)*12;tl('#a08468',1,x,47,x+3-hs(i,6)*6,54,x+hs(i,7)*6,60+hs(i,8)*8)});
for(const [x,y,f,rx=27] of cosas){EB(x-rx-2,y-28,rx*2+4,36,'#c8b496');EB(x-rx,y-26,rx*2,32,'#463c58');EB(x-rx+3,y-3,rx*2-6,8,'#6a5a68');f(x,y)}};
const tabla=(x,y,w,c=MC)=>{R(x,y,w,4,c);R(x,y,w,1,CREAM);R(x,y+3,w,1,dk(c,.3))};
const velo=(x,y,w,h)=>{N(4,i=>R(x+i*3,y+i*4,w-i*6,h-i*4,'#e8e0f010'))};
const bola=(x,y,w,h,c,k=1)=>EB(x,y,w,h,(i,j)=>{const u=i/w*2-1,v=j/h*2-1,l=u*.5+v*.75+(hs(i>>1,j>>1)-.5)*.1*k;return l<-.55?lt(c,.24):l<.28?c:l<.62?sh(c,.16):sh(c,.32)});
const CANTARO=()=>S(13,17,()=>{EB(0,4,13,11,'#e8582a');R(4,0,5,6,'#e8582a');R(2,0,9,2,'#ffb070');R(4,14,5,3,'#b83a2a');EB(2,5,4,5,'#ff9a68');R(0,8,13,3,BL);N(4,i=>R(1+i*3,9,2,1,NE));P(5,3,AM);P(7,3,AM)});

/* ============ 1. TALLER: la piedra cansada, que se plantó y no quiere caminar más ============ */
// (en Ollantaytambo hay bloques enormes que quedaron a mitad de camino: les dicen las piedras cansadas)
const gorron=(x,y)=>{pg(RO,x-34,y,x-30,y-14,x-14,y-27,x+10,y-28,x+27,y-15,x+32,y);for(const [d,c,n] of [[0,VI,5],[-5,AM,2],[-9,TQ,4],[-14,AM,1]]){const a=-34-d*.35,b=32+d*.3;R(x+a+1,y+d-n,b-a-1,n,c)}for(let i=-28;i<28;i+=7)pg(BL,x+i,y-1,x+i+3,y-4,x+i+6,y-1);for(let i=-26;i<24;i+=6){R(x+i,y-11,3,1,BL);R(x+i+1,y-12,1,3,BL)}N(6,i=>R(x-14+i*6,y-22+i%2,3,2,AM));bola(x-9,y-38,14,14,AM)};
const giga=()=>{ // cara: 0,0 = centro de la base
const V=[[-52,0],[-57,-22],[-50,-52],[-36,-72],[-6,-78],[24,-74],[44,-58],[53,-30],[50,0]];PG(V,'#a89c8c');
PG([[-52,0],[-57,-22],[-50,-52],[-36,-72],[-34,-58],[-44,-40],[-47,-14],[-42,0]],'#c4b69e');PG([[-36,-72],[-6,-78],[24,-74],[44,-58],[22,-63],[-10,-67],[-34,-58]],'#d4c6aa');PG([[44,-58],[53,-30],[50,0],[36,0],[41,-28],[34,-50],[22,-63]],'#887c84');PG([[-42,0],[-44,-12],[38,-14],[36,0]],'#968a86');
N(150,i=>{const y=-66+hs(i,2)*64,x=(hs(i,1)-.5)*(y<-45?64:90);R(x,y,1+hs(i,3)*4,1,i%3?'#978b82':'#c0b29c')});
tl('#847886',1,-46,-30,-39,-26,-41,-18,-35,-12);tl('#847886',1,42,-40,35,-34,38,-24);musgo(-50,-51,8);musgo(28,-3,22);musgo(-54,-4,16);
for(const s of [-1,1]){const x=s*20;EB(x-12,-51,25,22,'#8c808c');EB(x-11,-50,23,19,'#fff6e0');EB(x-10,-35,21,9,'#9a8c98');R(x-7,-30,14,1,'#7c7088');EB(x-15+s*8,-25,15,8,'#d89a90')}
tl('#5c5068',3,-34,-53,-14,-59);tl('#5c5068',3,34,-53,14,-59);bola(-9,-41,18,16,'#b8a894');EB(-5,-29,3,3,'#8a7c84');EB(3,-29,3,3,'#8a7c84');gorron(0,-68)};
const parpa=n=>memo('par'+n,()=>draw(66,22,()=>{for(const x of [13,53]){if(n<2){EB(x-5+(n?3:-3),6,10,12,'#3c3048');R(x-3+(n?3:-3),8,3,3,'#fff')}const h=n===2?19:9;EB(x-11,0,23,19,(i,j)=>j<h?(j>h-3?'#6c6078':'#b0a294'):null)}}));
const boca=n=>memo('boc'+n,()=>draw(30,16,()=>{n?(EB(4,0,22,15,'#5c4058'),EB(9,8,12,6,'#e08a90'),R(10,1,10,2,BL)):(tl('#5c4c60',2,4,8,10,5,20,5,26,8),EB(24,8,4,5,'#a8dce8'))}));
const TIRA=(k,n)=>memo('ti'+k+n,()=>draw(44,34,()=>{const x=20+n,c=GA[k],p=TE[k%5];g.save();michi(x,33,{c,d:1,p:[p[0],p[1]],ch:[p[2],p[4]],ab:n,zz:n,br:[[-14-n,-11],[-11-n,-9]]});g.restore();R(x+9,16,2,3,'#a8dce8');if(n)R(x+12,11,2,3,'#a8dce8')}));
const EMP=n=>memo('emp'+n,()=>draw(36,32,()=>{michi(15+n,31,{c:GA[2],p:[TQ,BL],ch:[AM,RO],zz:1,br:[[15-n,-12],[15-n,-7]]})}));
const eT={w:380,perfil:[[224,30,50,5]],
fondo(w){const e=eT,b=-30;
// la ramada de los maestros: quipus, nichos y el plano
muro(0,-84,112,84,13,{v:1});R(0,-86,112,3,'#d8ccb0');nicho(22,-34,17,22);nicho(88,-34,17,22);aribalo(22,-34,18);N(3,i=>{R(82+i*4,-47+i%2*2,3,13-i%2*2,TE[i][0]);R(82+i*4,-44,3,1,AM)});
ichu(-3,114,-86,34,16);R(0,-85,112,4,MA);R(0,-85,112,1,MC);for(const x of [2,106]){R(x,-85,5,85,MA);R(x,-85,1,85,MC);N(3,i=>R(x-1,-80+i*2,7,1,IC))}quipu(34,-80,42,12);
VIZ(60,-120,'#c89468');txt('Z',46,-134,BL);
michi(16,0,{c:GA[3],p:[VI,AM],so:'#7a5648',br:[[-7,-7],[9,-14]]});L(25,-14,31,-20,MC);
// el almuerzo en una piedra, con un ratoncito que ya eligió el postre
velo(100,-30,20,30);
// la piedra cansada sobre sus rodillos
N(8,i=>{const x=116+i*13;bola(x,-9,11,10,MC,0);EB(x+3,-6,5,5,'#e4c090');P(x+5,-4,MA)});R(112,-12,110,3,MA);R(112,-12,110,1,MC);
g.save();g.translate(168,-12);giga();tl('#8a6a3c',3,-55,-20,-20,-16,20,-16,53,-20);for(let i=-52;i<52;i+=3)P(i,-20+4*(1-abs(i)/52)+1,'#f0d898');g.restore();
bola(196,-11,25,12,'#c0b09c');tela(198,-12,21,3,1);choclo(199,-11);choclo(203,-13);EB(209,-16,9,6,'#c86a4a');R(210,-16,7,1,'#ffe0a0');EB(218,-6,8,6,'#b0a4b0');EB(216,-9,4,4,'#d0c0cc');P(219,-5,INK);
// arriba: el muro a medio armar con la piedra de los doce ángulos
const sk=x=>x<296?-104:x<316?-92:x<352?-104:-118;muro(276,-134,104,104,15,{v:1,m:(x,y)=>y>=sk(x)+b+16});
for(const [x,n,y] of [[276,20,-118],[296,20,-106],[316,36,-118],[352,28,-132]]){R(x,y,n,2,'#e4d8bc');musgo(x+2,y+1,n-6)}
const Q=[[310,-96],[322,-96],[322,-101],[340,-101],[340,-95],[352,-93],[351,-78],[345,-77],[345,-68],[324,-67],[323,-73],[311,-74]];PG(Q.map(([x,y])=>[x+(x>331?2:-2),y+(y>-84?2:-2)]),'#5c5068');PG(Q,'#d8c6a4');TL(Q.slice(0,6),'#fff0d0',1);TL(Q.slice(6),'#a08e84',1);Q.forEach(([x,y])=>{R(x-1,y-1,3,3,RO);P(x,y,'#ffd0c0')});txt('12',332,-89,'#8a4a50',2,.5);
R(357,b-60,3,60,MA);R(367,b-60,3,60,MA);N(9,i=>R(358,b-56+i*6,10,2,MC));michi(362,b-34,{c:GA[0],d:-1,p:[RO,AM],ch:[TQ,BL],br:[[-13,-12],[6,-10]]});L(341,-79,352,-74,MC,1);L(341,-79,349,-86,MC,1); // con la escuadra de madera
pasto(280,b,4);pasto(376,b,5);velo(286,b-34,70,34);
// un gorrión hace nido en el hueco
tl('#9a7a4a',2,300,-106,304,-108,310,-107);EB(301,-113,8,6,'#8a6a5a');EB(299,-116,6,6,'#5a4a5a');P(300,-114,BL);pg(AM,299,-114,296,-113,299,-112)},
piso(w,h){suelo(w,h,0,[[66,82,(x,y)=>{VIZ(x+2,y+1,'#b0a4a0');R(x-20,y-7,11,8,RO);R(x-20,y-5,11,1,AM);vela(x+18,y+1,6);D(llama(0),x+16,y-11)}],[318,84,(x,y)=>{for(const [a,n] of [[-13,0],[8,1]]){EB(x+a-5,y-8,11,9,'#a89cac');EB(x+a-6,y-15,6,6,'#c0b4c0');EB(x+a+1,y-15,6,6,'#c0b4c0');EB(x+a-4,y-13,9,8,'#a89cac');P(x+a-2,y-10,INK);P(x+a+2,y-10,INK)}muro(x-4,y-7,9,8,5)}]])},
vivo(w,t){const n=fl(t*1.6)%2,q=fl(t*.8)%5,bz=q===3;D(parpa(bz?2:q===1?1:0),168-33,-12-50);D(boca(bz?1:0),168-15,-12-23);
for(const [k,x] of [[0,235],[4,255],[3,276]]){const y=-perfilE(eT,x);D(TIRA(k,n),x-20,y-33)}D(memo('so'+n,()=>draw(56,40,()=>{for(const i of [1,0])TL([[7,19+i],[10+n,31+i],[30+n,19+i],[51+n,9+i]],i?'#9a7440':'#f0d898',1)})),212,-50);
D(EMP(n),92,-31);const z=fl(t*2)%3;D(memo('uf'+z,()=>draw(24,14,()=>{txt(z===2?'UF!':z?'UF':'U',4,8-z*3,BL)})),200,-112);
D(memo('mz'+fl(t*3)%2,()=>draw(20,16,()=>{const f=fl(t*3)%2;L(4,14,13,f?3:12,MA,2);R(f?11:12,f?0:10,6,5,'#8a8296')})),26,-26);
if(fl(t*3)%2===0)N(3,i=>P(42+i*3,-18-i%2*3,'#fff0b0'))},
piezas:[{x:34,f:()=>S(62,[50,8],()=>{ // la maqueta de la ciudadela
tabla(0,24,62);R(4,28,5,22,MA);R(53,28,5,22,MA);R(9,34,44,3,MC);N(5,i=>{R(13+i*8,37,6,13,TE[i][0]);R(13+i*8,40,6,1,BL);R(13+i*8,45,6,1,AM)});
pg('#5a9a5a',0,24,4,8,8,-4,12,-7,16,2,20,24);pg('#86c070',4,8,8,-4,11,-7,9,6,8,24,3,24);N(4,i=>{R(20,5+i*5,42,5,i%2?'#c8b898':'#b8a88a');R(20,5+i*5,42,1,'#86c070')});R(20,0,42,5,'#d8c8a4');R(20,0,42,1,CREAM);R(20,4,42,1,dk('#c8b898',.3));N(4,i=>{const x=24+i*9,y=14+i%2*5;R(x,y,6,5,'#e8dcc0');pg('#d8a848',x-1,y,x+3,y-4,x+7,y);R(x+2,y+2,2,3,NE)})}),pl:[[0,62,26],[21,62,50]]},
{x:290,f:()=>S(62,28,()=>{const s=(x,y,w,h,c)=>{R(x,y,w,h,c);R(x,y,w,2,lt(c,.35));R(x,y,2,h,lt(c,.2));R(x+w-2,y,2,h,dk(c,.2));R(x,y+h-2,w,2,dk(c,.25))};R(0,4,62,24,INK);s(0,16,22,12,'#d8b888');s(23,14,18,14,'#c8a884');s(42,17,20,11,'#dcc094');s(0,4,16,11,'#c8a880');s(17,4,23,9,'#e0c498');s(41,4,21,12,'#d0b088');R(29,18,6,6,RO);R(30,19,4,4,AM);R(0,0,62,4,'#e8d4ac');R(0,0,62,1,CREAM)}),pl:[[0,62,28]]}],
obst:[{b:'rl',n:8,v:32,x:206,f:i=>memo('tronco',()=>giro(7,(u,v,r)=>r>38?(u>4?'#5aa04a':'#7a4424'):u>1&&abs(v)<2?'#8a4a20':r>24&&r<31||r<3?'#c87828':'#ffd078'))[i]},
{b:'st',x:118,f:()=>S(19,14,()=>{R(1,5,17,9,'#f0a02a');N(8,i=>R(1+i*2+(i%2),6+i%2*3,1,3,'#a85a1a'));R(0,4,19,2,'#ffd070');R(1,10,17,2,RO);for(const [x,c] of [[2,'#ffe05a'],[7,'#fff0a0'],[12,'#ffe05a']]){EB(x,-2,5,8,c);P(x+1,0,'#d89020');P(x+3,2,'#d89020');P(x+1,3,'#d89020')}R(1,2,2,3,'#4aa04a');R(16,1,2,4,'#4aa04a')})},
{b:'wk',v:24,x:364,n:2,f:i=>S(17,17,()=>{R(4,13,3,4-i,'#d84a5a');R(11,13,3,3+i,'#d84a5a');R(2,16-i,5,1,'#d84a5a');R(9,15+i,5,1,'#d84a5a');pg('#f4dcb0',0,13,1,3,5,0,14,1,17,5,16,13);pg('#d0a878',12,13,14,1,17,5,16,13);R(3,5,3,4,'#fff');R(8,5,3,4,'#fff');R(3,6,2,3,INK);R(8,6,2,3,INK);R(5,10,4,1,'#a04a4a');P(2,10,'#ff9a8a');P(11,10,'#ff9a8a')})}]};
CUZ.esc.taller=eT;

/* ============ 2. CUEVA: túnel inca y Templo del Cóndor, con sus alas de roca viva ============ */
const pluma=(x,y,a,l,n,c)=>{const C=cos(a),Z=sin(a),p=(u,v)=>[x+C*u-Z*v,y+Z*u+C*v];PG([p(0,-n),p(l-n,-n),p(l-n*.3,-n*.6),p(l,0),p(l-n*.3,n*.6),p(l-n,n),p(0,n)],sh(c,.4));PG([p(0,-n+1.5),p(l-n,-n+1.5),p(l-2,0),p(l-n,n-1.5),p(0,n-1.5)],c);L(...p(4,-n+2),...p(l-n,-n+2),lt(c,.3),1);L(...p(6,0),...p(l-6,0),sh(c,.14),1)};
const condor=()=>{const C=['#9a8e9c','#a89ca4','#90849a','#b2a6a8'];
for(const s of [-1,1]){N(8,k=>{const a=-1.08+k*.19,l=108-abs(k-1)*5-k*3;pluma(s*17,-34,s>0?a:PI-a,l,9-k*.3,C[(k+(s>0))%4])});
N(6,k=>{const a=-1+k*.25;pluma(s*13,-32,s>0?a:PI-a,56-k*2,8,k<4?'#d2c6bc':C[k%4])});
N(60,i=>{const a=-1.05+hs(i,s+3)*1.2,r=62+hs(i,s+5)*26;R(s*(17+cos(a)*r),-34+sin(a)*r*.98,2+hs(i,9)*3,1,i%3?'#786e8a':'#b8aeb4')})}
bola(-24,-54,49,56,'#7c728c');for(let j=0;j<4;j++)N(5-j%2,i=>{const x=-15+i*7+j%2*3,y=-24+j*6;EB(x-3,y,8,6,'#6a607c');EB(x-3,y,8,4,'#8c8298')});
for(const s of [-1,1])N(3,i=>R(s*11-4+i*4,-3,3,4,'#c8b088'));
// la golilla blanca y la cabeza
N(9,i=>{const a=PI*(i/8),x=-cos(a)*21,y=-39+sin(a)*8;bola(x-6,y-6,12,11,'#e8dccb')});
bola(-16,-74,33,34,'#a08c98');EB(-6,-79,13,14,'#8a6a78');EB(-5,-78,7,7,'#a8848e');N(3,i=>R(-3+i*3,-75+i%2,1,5,'#705468'));
for(const s of [-1,1]){EB(s*9-7,-67,15,15,'#8a7088');EB(s*9-6,-66,13,13,'#fff4dc');EB(s*9-3-s,-63,7,8,'#3c3048');R(s*9-2-s,-62,2,3,'#fff');EB(s*13-4,-52,8,5,'#d89090')}
pg('#8a6a50',-7,-55,8,-55,6,-45,2,-38,-2,-38,-6,-45);pg('#f0dcb0',-6,-56,7,-56,5,-46,1,-40,-1,-40,-4,-46);R(-4,-55,2,9,'#fff4d8');P(-3,-51,'#8a6a50');P(3,-51,'#8a6a50')};
const puma=()=>{ // de perfil, mirando a la izquierda
const c='#b8a898',s='#8c8090';R(-24,-8,52,8,'#d4c6aa');R(-24,-8,52,1,'#f4e6c8');R(-24,-2,52,2,s);R(-20,-12,44,4,'#c0b098');N(6,i=>R(-18+i*8,-7,4,4,sh(c,.15)));
pg(c,-14,-12,-13,-32,-4,-44,14,-44,24,-26,24,-12);pg(s,12,-42,24,-26,24,-12,10,-12,16,-28);pg(c,-22,-52,-10,-68,8,-72,20,-60,20,-40,4,-34,-12,-37,-22,-40);
pg(c,-6,-66,-3,-79,5,-69);pg(c,8,-70,15,-80,19,-62);pg('#d09890',-3,-69,-2,-75,2,-69);pg('#d09890',11,-69,14,-75,16,-65);pg('#d4c6b2',-22,-52,-10,-68,6,-71,0,-66,-10,-58,-14,-50);bola(-26,-52,20,14,'#ccbcaa');R(-26,-52,6,4,'#5c5068');tl('#5c5068',1,-23,-48,-22,-43,-12,-43);
EB(-10,-61,11,9,s);EB(-9,-60,9,7,'#f0c050');R(-8,-59,3,6,NE);P(-7,-58,'#fff');tl(s,2,-14,-63,-2,-66);tl(s,1,2,-50,14,-46);tl(s,1,3,-54,15,-53);N(4,i=>R(8+i*3,-34+i*4,2,8,'#a09088'));tl(s,2,-6,-12,-6,-28);musgo(8,-71,9);musgo(16,-28,8)};
const MUR=(n,k)=>memo('mur'+n+k,()=>draw(28,24,()=>{const c=['#7a5a8a','#5a6a9a','#8a5a6a'][k],u=n?-5:5;for(const s of [-1,1])pg(dk(c,.15),14+s*3,12,14+s*8,12+u-2,14+s*13,12+u+3,14+s*10,13+u*.6+2,14+s*7,17,14+s*3,16);EB(9,8,11,11,c);for(const s of [-1,1])pg(c,14+s*2,9,14+s*7,4,14+s*6,12);R(11,12,2,3,'#fff');R(15,12,2,3,'#fff');P(12,13,INK);P(15,13,INK);P(13,16,'#fff');pg(TE[k][0],9,10,11,4,17,4,19,10);R(9,9,10,1,AM);EB(12,1,4,4,AM)}));
const COM=n=>memo('com'+n,()=>draw(34,40,()=>{const x=13;R(4,28,18,11,MA);R(4,28,18,2,MC);R(6,33,14,1,'#6a4a48');const c=GA[0],T=6-n;michi(x,28,{c,p:[VI,AM],br:[[-7,-7],[8,-6]]});EB(x-8,5-n,17,14,c);pg(c,x-6,8-n,x-5,-1-n,x,6-n);pg(c,x+1,6-n,x+5,-1-n,x+8,8-n);EB(x+3,10-n,7,6,lt(c,.5));R(x+8,10-n,2,2,'#d06a6a');tl(INK,1,x+3,9-n,x+5,8-n,x+7,9-n);R(x-5,6-n,1,4,dk(c,.2));R(x-2,5-n,1,3,dk(c,.2));L(x+5,14-n,x+8,14-n,INK)}));
const eC={w:380,perfil:[[72,-35,56,5],[262,35,56,5]],
fondo(w){const e=eC,b=35,cr=x=>rd(-124-8*sin(x*PI/380)*1.6-3*sin(x*.07)-2*sin(x*.19)-(x>150&&x<230?6:0)+30*max(0,1-min(x,w-x)/44)**2);
const dn=x=>x<72||x>318?0:-perfilE(e,x);muro(0,-150,w,190,38,{p:PI2,j:'#463c5c',m:(x,y)=>y>=cr(x)&&y<dn(x)+4});
for(let x=0;x<w;x+=2){R(x,cr(x),2,3,'#7a9a4a');R(x,cr(x)+3+hs(x)*3,2,2,'#4a6a4a')}N(11,i=>pasto(14+i*35,cr(14+i*35)+1,3+i%2,i%3?'#a8b05c':IC));for(const x of [60,212,330])orqu(x,cr(x),x>300?AM:FU);VIZ(278,cr(278)+1);txt('Z',262,cr(278)-16,BL);
// muros construidos: entrada, salida y la sala
for(const [x,n] of [[0,74],[316,64]]){muro(x,-86,n,90,13,{p:PI3,v:1});R(x,-88,n,3,'#c8bca8');R(x,-85,n,1,'#5a5074')}
for(const x of [0,370]){muro(x,-104,10,108,12,{p:PI3});R(x-1,-106,12,3,'#d8ccb4')}
muro(128,b-26,134,30,12,{p:PI3});R(126,b-28,138,3,'#c8bca8');
// nichos: cántaro, michi que se hace el cántaro, y velitas
nicho(22,-38,17,26);aribalo(22,-38,20);nicho(48,-38,17,26);{EB(41,-50,15,12,GA[4]);for(const s of [-1,1])pg(GA[4],48+s*2,-55,48+s*7,-61,48+s*7,-51);EB(41,-58,15,10,GA[4]);R(44,-54,3,1,INK);R(50,-54,3,1,INK);P(48,-52,'#d06a6a');N(6,i=>R(42+i*2.3,-46+(i%2),2,1,BL));EB(39,-48,4,6,dk(GA[4],.2))}for(const x of [12,35,60])vela(x,-36,6);
// raíces que bajan del techo
for(const [x,l] of [[92,30],[104,18],[264,22],[282,40],[300,26]])tl('#7a6470',2,x,cr(x)+4,x+4,cr(x)+l*.5,x-1,cr(x)+l);
g.save();g.translate(186,b);condor();g.restore();
// la ventana y el rayo que entra justo
{const x=270,y=-66;trap(x,y+3,34,38,'#c8bca8');trap(x,y,26,32,'#ffe8a8');trap(x,y,20,22,'#fff8dc');R(x-18,y-36,36,5,'#e0d4bc');R(x-17,y,34,3,'#fff0c8');pg('#ffe09a22',x-12,y-28,x+10,y-2,226,b,140,b,166,b-86);pg('#ffe8b02c',x-12,y-22,x+2,y-3,212,b,160,b,172,b-84)}
for(const [x,h] of [[136,8],[144,12],[151,7],[224,7],[231,11],[239,8]])vela(x,b,h);aribalo(258,b,22);
g.save();g.translate(352,0);puma();g.restore();velo(4,-34,64,34);velo(206,b-34,60,34);vela(369,-8,6)},
piso(w,h){suelo(w,h,1,[[42,84,(x,y)=>{for(const a of [-14,0,13]){const c=a?'#7a5a8a':'#5a6a9a';R(x+a,y-24,1,3,'#8a7c90');EB(x+a-4,y-21,9,13,c);for(const s of [-1,1])pg(c,x+a+s,y-9,x+a+s*4,y-5,x+a+s*4,y-11);R(x+a-2,y-12,2,1,INK);R(x+a+2,y-12,2,1,INK)}vela(x,y+2,5)}],[194,84,(x,y)=>{michi(x-8,y+2,{c:GA[2],sit:1,p:[TQ,BL],ch:[RO,AM]});R(x+3,y-12,18,10,BL);R(x+3,y-12,18,1,'#fff');N(5,i=>R(x+5+i*2,y-5-i%3*2,1,1,NE));txt('X',x+16,y-10,RO);vela(x+22,y+2,9)}]])},
vivo(w,t){const n=fl(t*5)%2;for(const [x,h] of [[12,6],[35,6],[60,6]])D(llama((n+x)%2),x-2,-36-h-6);for(const [x,h] of [[136,8],[144,12],[151,7],[224,7],[231,11],[239,8]])D(llama((n+x)%2),x-2,35-h-6);D(llama(n),367,-20);
N(3,i=>D(MUR(fl(t*7+i)%2,i),86+i*62+rd(16*sin(t*(.8+i*.13)+i*2)),-104+(i===1?-14:6)+rd(6*sin(t*2+i))));
D(COM(fl(t*1.2)%2),308,-39);const p=fl(t*1.5)%7;if(p===0)D(memo('gui',()=>draw(15,15,()=>{EB(1,1,13,13,'#a08c98');R(3,8,9,1,'#5c4a68')})),170,35-67);
N(9,i=>{const u=(t*.07+i*.113)%1;P(262-u*78+3*sin(t+i*2),-80+u*104+4*sin(t*.8+i),'#fff4c8')})},
piezas:[{x:4,f:()=>S(56,26,()=>{R(2,3,52,23,'#c0a67c');R(2,3,52,2,'#6a5058');for(const x of [4,38]){R(x,6,13,20,'#d8bc8c');R(x,6,13,1,'#f4dcac');R(x+11,6,2,20,'#a88c70')}trap(27,26,17,17,'#4a3a5c');R(6,11,9,2,RO);R(6,14,9,1,AM);R(40,11,9,2,RO);R(40,14,9,1,AM);EB(22,17,11,9,'#a89c98');EB(21,14,6,6,'#a89c98');R(22,10,1,5,'#a89c98');R(25,10,1,5,'#a89c98');P(22,16,INK);tabla(0,0,56,'#e0c490')}),pl:[[0,56,26]]}],
obst:[{b:'fl',v:52,y:[8,8],amp:1,x:166,n:2,fps:7,f:i=>S(25,17,()=>{const c='#e04a8a',u=i?-4:4;for(const s of [-1,1])pg(i?'#b8306a':'#c83a7a',12+s*3,8,12+s*8,7+u-2,12+s*12,7+u+2,12+s*10,10+u*.5,12+s*7,13,12+s*3,13);EB(6,5,13,12,c);EB(9,11,7,5,'#ffb0c8');R(8,8,3,4,'#fff');R(13,8,3,4,'#fff');R(8,9,2,2,INK);R(13,9,2,2,INK);P(11,14,'#fff');P(13,14,'#fff');for(const s of [-1,1])pg(c,12+s*3,6,12+s*7,0,12+s*7,8);pg('#3ac0b0',6,7,8,2,16,2,18,7);R(6,6,13,1,'#ffe05a');EB(10,-1,4,4,'#ffe05a')})},
{b:'st',x:242,f:CANTARO},
{b:'hp',v:24,bh:15,per:.85,n:2,x:104,f:i=>S(20,16,()=>{tl('#ffb050',2,15,11-i*3,18,8,18,4);EB(5,6,13,10-i,'#ffb050');EB(1,4,10,9,'#ffc878');R(4,-1,2,6,'#ffb050');R(7,-1,2,6,'#ffb050');P(5,1,'#ff6a7a');R(3,7,2,2,INK);P(1,9,'#e04a5a');R(4,14-i,5,2,'#fff0d0');R(12,14-i,5,2,'#fff0d0');R(9,5,7,3,RO);R(9,6,7,1,'#59e0d0')})}]};
CUZ.esc.cueva=eC;

/* ============ 3. FERIA DE PISAC: aguayos, sombreros, la banda y el cuy de peluche gigante ============ */
const casa=(x,top,w,bot,c='#ece2d2',o={})=>{const h=bot-top;R(x,top,w,h,c);N(w*h/170,i=>R(x+3+hs(x+i,1)*(w-10),top+6+hs(x+i,2)*(h-10),4+hs(i,3)*5,1,i%2?lt(c,.4):sh(c,.12)));R(x+w-5,top,5,h,sh(c,.2));muro(x,bot-16,w,18,8);R(x,bot-17,w,1,sh(c,.35));
const t='#c4745a';pg(t,x-4,top+2,x+5,top-17,x+w-5,top-17,x+w+4,top+2);N(w/5,i=>{const u=i/(w/5-1);L(x+5+u*(w-11),top-16,x-3+u*(w+5),top,dk(t,.16),1)});for(const y of [-12,-7,-2])for(let i=x;i<x+w;i+=5)R(i+1,top+y,3,1,lt(t,.25));R(x+4,top-19,w-8,3,lt(t,.2));for(let i=x-4;i<x+w+4;i+=4)EB(i,top,4,4,dk(t,.12))};
const balcon=(x,y,w)=>{const c='#3a78b8';R(x+4,y-28,w-8,28,'#54466a');R(x+4,y-28,w-8,2,c);for(const a of [x+4,x+w/2-1,x+w-7])R(a,y-28,3,28,c);R(x-1,y-13,w+2,2,lt(c,.35));R(x-1,y-1,w+2,4,dk(c,.15));R(x-1,y-1,w+2,1,lt(c,.35));for(let i=x;i<x+w;i+=3)R(i,y-11,1,10,c);for(const a of [x+3,x+w-6])pg(dk(c,.25),a,y+3,a+3,y+3,a+1,y+8)};
const toldo=(x,y,w,a,b)=>{N(w/8,i=>{const c=i%2?a:b;R(x+i*8,y,8,9,c);EB(x+i*8,y+5,8,7,c)});R(x,y,w,2,lt(a,.4));R(x,y+8,w,1,'#5e548830')};
const siku=(x,y,n=6)=>{N(n,i=>{R(x+i*2,y,2,12-i*1.5,i%2?'#e0c070':'#c8a048');P(x+i*2,y,'#7a5a30')});R(x-1,y+3,n*2+2,2,RO)};
const cuy=()=>{const c='#dc9a58',b='#f8ecd6';for(const s of [-1,1]){bola(s*38-13,-88,27,26,'#c08050');EB(s*39-8,-84,16,17,'#eab0a4')}
bola(-46,-62,93,62,c);bola(-24,-46,50,46,b);bola(-41,-101,83,62,c);pg(b,-8,-101,9,-101,13,-76,24,-58,18,-42,-18,-42,-24,-58,-12,-76);bola(-23,-68,47,28,b,0);
for(const s of [-1,1]){EB(s*25-8,-82,17,18,'#2c2238');EB(s*25-5,-79,6,7,'#fff');EB(s*25+1,-71,4,4,'#a89ac0');EB(s*32-8,-63,15,9,'#f09a94');bola(s*32-15,-12,31,14,'#e8b080');N(3,i=>L(s*18,-55+i*3,s*32,-57+i*5,'#c8a890'))}
EB(-7,-66,14,9,'#d86a7a');EB(-4,-65,5,3,'#f8b0b8');R(0,-57,1,4,'#8a4a50');tl('#8a4a50',1,-9,-54,-5,-51,0,-53,5,-51,9,-54);R(-4,-51,4,6,'#fffdf4');R(1,-51,4,6,'#fffdf4');
N(7,i=>R(-1,-38+i*5,3,1,'#c08a60'));N(5,i=>L(-42+i*3,-34+i*5,-38+i*3,-36+i*5,'#9a6438'));N(26,i=>{const x=-36+hs(i,1)*72;if(abs(x)>26)L(x,-56+hs(i,2)*40,x+2,-53+hs(i,2)*40,i%2?'#c88448':'#ecb478')});
// el choclo que abraza, y la corona de flores
EB(-9,-41,19,37,'#f4c848');for(let j=0;j<8;j++)for(let i=0;i<4;i++)if(abs(i-1.5)*3+abs(j-3.5)<7)R(-7+i*4,-37+j*4,3,3,(i+j)%3?'#fce488':'#f8d860');pg('#7ab060',-13,-20,-6,-6,0,-1,-10,-3);pg('#5a9a52',14,-20,7,-6,0,-1,10,-3);for(const s of [-1,1]){bola(s*20-13,-31,26,15,c);N(3,i=>R(s*10-1,-28+i*4,3,1,'#9a6438'))}
N(9,i=>{const x=-29+i*7.2,y=-96-7*sin(PI*i/8),q=[RO,AM,FU,VI,BL][i%5];EB(x-5,y-4,11,5,'#5a9a52');EB(x-4,y-5,8,8,q);EB(x-1,y-2,3,3,i%5===1?RO:AM)})};
const INS=[(x,n)=>{R(x+3,14,2,12,'#e0c070');N(3,i=>P(x+3,18+i*2,MA))},(x,n)=>{EB(x-5,20,11,8,'#c8803a');EB(x-1,22,4,4,NE);L(x+4,22,x+13,16,MA,2);R(x+12,14,3,4,MC)},(x,n)=>{EB(x-8,17,18,15,'#a84a3a');EB(x-8,16,18,8,BL);EB(x-6,17,14,5,'#e0d0b0');N(4,i=>L(x-6+i*5,24,x-4+i*5,30,AM));L(x+(n?7:9),n?18:11,x+13,n?11:7,MC);EB(x+(n?4:7),n?16:9,4,4,RO)}];
const BAN=(k,n)=>memo('ban'+k+n,()=>draw(34,36,()=>{const p=TE[[0,2,3][k]];michi(16,34-n,{c:GA[[2,0,3][k]],p:[p[0],p[1]],ch:k===2?0:[p[2],p[1]],so:k===2?'#7a5040':0,zz:n,br:[[[2,-12],[4,-9]],[[-3,-9],[9,-12]],[[-6,-12],[8,-14]]][k]});INS[k](16,n)}));
const SEN=n=>memo('sen'+n,()=>draw(44,38,()=>{pers(20,37,{mo:1,fa:'#2e2a4a',f2:FU,to:RO});EB(11,26,20,9,'#fffaf0');N(6,i=>EB(11+i*3,25+i%2,5,5,'#fff'));EB(28,18-n,9,9,'#dcb8a8');EB(27,15-n,8,6,'#fffaf0');R(36,21-n,2,3,'#c08a80');R(33,21-n,1,2,INK);R(26,20-n,3,2,'#b89088');L(14,26,24,33,RO,2);R(24,32,3,2,'#c08a5c');R(13,34,2,4,'#5a4a58');R(27,34,2,4,'#5a4a58')}));
const eF={w:400,perfil:[[150,20,34,4],[306,25,42,5]],
fondo(w){const b=-20,c2=-45;
casa(0,-112,150,2);for(const x of [20,96])balcon(x,-70,38);
michi(30,-70,{c:GA[2],p:[FU,AM],br:[[-5,-13],[8,-13]]});tela(24,-83,22,19,1);pers(118,-70,{to:AM,fa:VI,d:-1,br:[[-9,-18],[6,-13]]});R(96,-83,38,2,'#86b4dc');for(let i=96;i<134;i+=3)R(i,-81,1,10,'#3a78b8');for(const x of [70,82]){R(x,-60,8,6,'#b86a4a');N(4,i=>EB(x-1+i*2,-65+i%2*2,4,5,i%2?RO:VE))}
// puesto de telas
R(2,-60,74,60,'#6a5a7a');for(let i=0;i<4;i++)tela(5+i*18,-52,15,40-i%2*8,i,1),R(5+i*18,-13-i%2*8,15,1,BL);toldo(0,-62,80,RO,BL);for(const x of [2,74]){R(x,-54,3,54,MA);R(x,-54,1,54,MC)}
michi(66,0,{c:GA[4],so:'#5a4050',p:[TQ,AM],d:-1,br:[[-8,-15],[7,-7]]});cart('PISAC',113,-60,'#3a6ab0',BL,2);velo(4,-54,72,54);
// tarima de la banda
R(80,-5,68,5,MA);R(80,-5,68,1,MC);tela(82,-4,64,4,0);
// pisonay de la plaza, con sus flores rojas
{const x=170,y=-14;pg('#8a7060',x-5,y+6,x-3,y-40,x-14,y-62,x-9,y-62,x+1,y-46,x+12,y-66,x+16,y-64,x+5,y-38,x+7,y+4);N(11,i=>{const a=x-30+hs(i,1)*52,q=y-98+hs(i,2)*34;EB(a,q,24,17,i%3?'#5a8a5a':'#6e9e62')});N(46,i=>{const a=x-27+hs(i,3)*66,q=y-94+hs(i,4)*42;if(abs(a-x-6)/38+abs(q-y+74)/30<1.05)R(a,q,3,2,i%3?'#d8485a':'#f07a6a')});VIZ(x+2,y-66,'#b0a4a0')}
// paredón con hornacinas y el cuy gigante
muro(196,b-44,112,48,12,{v:1});R(194,b-46,116,3,'#d8ccb0');musgo(200,b-43,30);pasto(300,b-45,4);
EB(182,b-5,104,9,'#5e548860');g.save();g.translate(234,b);cuy();g.restore();
michi(196,b,{c:GA[5],p:[AM,RO],zz:1,ch:[TQ,BL],br:[[13,-14],[13,-9]]});michi(238,b-104,{c:GA[2],sit:1,p:[RO,AM],br:[[-9,-16],[10,-16]]});
// sombrerería y zampoñas
casa(346,-140,54,c2+4,'#e4c89c');R(350,-104,46,60,'#6a5a7a');for(const y of [-86,-70]){R(350,y,46,2,MC);N((y<-80?0:3),i=>{const x=358+i*15,c=['#6a4a48','#e8d4a8',RO,'#8a6a58','#4a4460','#d8a860'][(i+(y>-80)*3)%6];EB(x-4,y-7,9,8,c);R(x-7,y-2,15,2,c);R(x-4,y-3,9,1,i%2?RO:AM)})}N(3,i=>siku(351+i*15,-99,6-i%2));toldo(346,-110,54,AM,TQ);cart('SOMBREROS',373,-124,MA,'#ffe8b0');R(350,-52,46,7,MA);tela(350,-51,46,6,1);
// hilo de banderines, de casa a casa
const hi=[[8,-131],[96,-122],[182,-126],[292,-136],[352,-160]];N(4,k=>{const [x,y]=hi[k],[X,Y]=hi[k+1];for(let i=0;i<=X-x;i++){const u=i/(X-x),q=rd(y+(Y-y)*u+11*sin(PI*u));P(x+i,q,'#8a7a90');if(i%10===4)pg([RO,AM,TQ,FU,VI,BL][(i/10+k*3|0)%6],x+i-3,q+1,x+i+4,q+1,x+i,q+8)}});for(const [x,y,l] of [[96,-122,10],[292,-136,116]]){R(x,y,2,l,MA);EB(x-1,y-3,4,4,AM)}},
piso(w,h){suelo(w,h,2,[[74,84,(x,y)=>{N(7,i=>{const X=x-20+i*6;EB(X,y-6-(i%3)*2,8,7,['#8a4a7a','#d8a050','#c85a50','#e8d0a0'][i%4]);P(X+2,y-3-(i%3)*2,'#5a3a50');P(X+5,y-4-(i%3)*2,'#5a3a50')});txt('PAPAS',x,y-20,BL,1,.5)}],[246,84,(x,y)=>{for(const [a,c] of [[-13,'#d89a5c'],[2,'#f0e0cc'],[14,'#7a5a4a']]){EB(x+a-7,y-9,14,10,c);EB(x+a-8,y-9,8,8,lt(c,.15));EB(x+a-3,y-11,4,4,dk(c,.2));P(x+a-6,y-6,INK)}tela(x-22,y-23,44,6,0)}]])},
vivo(w,t){const n=fl(t*3)%2;N(3,k=>D(BAN(k,(n+k)%2),76+k*22,-40));
N(3,i=>{const u=(t*.4+i/3)%1;D(memo('no'+i%2,()=>draw(8,9,()=>{const c=i%2?'#ffe08a':'#fff8e4';EB(0,5,4,4,c);R(3,0,1,7,c);R(3,0,4,2,c)})),146+u*26+4*sin(u*8+i),-26-u*56)});
D(SEN(fl(t*1.2)%2),352,-45-37);if(fl(t*2)%7===0)D(memo('guf',()=>draw(62,18,()=>{for(const x of [5,55]){EB(x-4,0,17,18,'#dc9a58');R(x-1,9,11,2,'#6a4050')}})),204,-102);
D(memo('ore'+fl(t*2)%2,()=>draw(20,22,()=>{const f=fl(t*2)%2;L(4,21,4,f?6:4,MA);R(4,f?6:4,14,9,'#fff4dc');EB(7,(f?6:4)+2,4,4,RO);EB(11,(f?6:4)+2,4,4,RO);pg(RO,7,(f?6:4)+4,15,(f?6:4)+4,11,(f?6:4)+8)})),247,-20-104-34)},
piezas:[{x:8,f:()=>S(62,50,()=>{const f=(x,y,w,k)=>{const p=TE[k];R(x,y,w,6,p[0]);R(x,y,w,1,lt(p[0],.4));R(x,y+3,w,1,p[1]);R(x+w-8,y,3,6,p[2]);R(x,y+5,w,1,dk(p[0],.3))};R(2,28,58,22,MC);R(2,28,58,2,MA);R(54,28,6,22,dk(MC,.2));tela(5,31,46,17,0);R(0,24,62,4,'#e8c080');R(0,24,62,1,CREAM);N(4,i=>f(24+i%2,4+i*5,34-i%2*2,[2,1,3,0][i]));R(22,0,40,4,'#ff8ab0');R(22,0,40,1,CREAM);R(22,3,40,1,RO);bola(4,15,9,9,'#e8486a');bola(12,16,8,8,'#38b0b0')}),pl:[[0,62,26],[22,62,50]]},
{x:258,f:()=>S(46,28,()=>{const a=(y,c,d,m)=>{EB(m,y,46-m*2,10,c);R(m+4,y,38-m*2,10,c);R(m+6,y+2,34-m*2,1,lt(c,.4));for(let i=m+7;i<40-m;i+=6)R(i,y+4,3,3,d);R(m+4,y+9,38-m*2,1,dk(c,.3))};a(18,'#6a4ac0','#ffd050',0);a(10,'#28b0a8','#fff4d8',1);a(2,'#f04a78','#ffd050',0);R(3,0,40,3,'#ff9ab8');R(3,0,40,1,CREAM)}),pl:[[2,44,28,'b']]}],
obst:[{b:'rl',n:8,v:32,x:128,f:i=>memo('bombo',()=>giro(7,(u,v,r)=>r>38?'#c82a4a':r>28?((u+v*2)%4?'#ffc83a':'#8a3a2a'):v>1?'#ff7a4a':abs(u+2)<2&&v>-5?'#4a9ad8':'#fff4d8'))[i]},
{b:'wk',v:24,n:2,x:226,f:i=>S([20,2],20,()=>{for(const [x,d] of [[6,i],[9,1-i],[14,i],[17,1-i]])R(x,14,2,6-d,'#fff4dc');EB(4,7,16,10,'#fffaf0');N(5,q=>EB(5+q*3,6+q%2,5,5,'#fff'));EB(3,3,6,11,'#fffaf0');EB(-1,1,10,8,'#fffaf0');EB(1,-1,8,5,'#fff');EB(-2,4,5,4,'#f0c8a0');P(-2,5,INK);R(3,3,2,2,INK);R(3,-2,2,3,'#fffaf0');R(7,-2,2,3,'#f0d8c0');P(3,-2,FU);R(9,6,8,6,'#e8305a');R(9,8,8,1,'#ffd23a');R(9,11,8,1,'#38c0b0');R(4,10,5,2,'#38c0b0');P(6,12,'#ffd23a');R(8,0,2,2,'#ff3a6a')})},
{b:'st',x:300,f:()=>S(20,13,()=>{EB(4,0,12,12,'#8a4a3a');EB(5,1,6,5,'#b8705a');R(0,8,20,3,'#8a4a3a');R(1,8,18,1,'#c0806a');R(4,5,12,3,'#ffd23a');N(4,i=>R(5+i*3,6,1,1,'#e8305a'));R(3,11,14,2,INK);R(5,11,3,2,'#ffe05a');R(12,11,3,2,'#ffe05a');EB(15,2,4,5,'#ff4a7a')})},
{b:'hg',n:2,fps:10,x:190,f:i=>S([20,2],36,()=>{const c='#20c0a0';EB(6,8,10,7,c);EB(3,5,8,7,c);L(3,9,-2,10,INK);R(5,7,2,2,INK);EB(6,11,5,4,'#ff4a8a');pg('#1890c0',14,10,20,6,20,13);i?pg('#b0fff0',9,9,8,0,15,3,14,10):pg('#b0fff0',9,10,17,17,16,9);L(9,14,3,19,'#fff4d8');L(9,14,17,19,'#fff4d8');R(1,18,18,3,'#ffd23a');R(2,21,16,8,'#e8305a');pg('#e8305a',2,29,18,29,10,36);R(2,23,16,1,'#fff4d8');R(8,25,4,4,'#ffd23a');R(9,24,2,6,'#ffd23a')})}]};
CUZ.esc.feria=eF;

/* == LA LUZ: de madrugada todo es azul y el amanecer lo destiñe. Una silueta por escena y otra por pose, horneadas una vez; av dice cuánto se notan */
const lj=CUZ.lejos,az=c=>{g.globalCompositeOperation='source-atop';R(-999,-999,1999,1999,'#2c34a0');g.globalCompositeOperation='source-over'};let no=0,G=0;
CUZ.lejos=(F,u,av)=>{no=.31*(1-clamp(av/.6,0,1));lj(F,u,av)};
const echa=(c,x,y)=>{if(no>.01){g.globalAlpha=no;g.drawImage(c,x,y);g.globalAlpha=1}};
const ti=(c,x,y)=>{if(g===G&&!c.lu)echa(c._t||(c._t=draw(c.width,c.height,()=>{g.drawImage(c,0,0);az()})),x,y)};
for(const id in CUZ.esc){const e=CUZ.esc[id],v0=e.vivo,p0=e.piso;let hi=0;for(let x=0;x<e.w;x++)hi=max(hi,perfilE(e,x));const up=150+rd(hi);
if(id!=='puente'&&id!=='cola')e.piso=(w,h)=>{p0(w,h);for(const x of [0,w-9])if(x?id!=='intipunku':id!=='tambo'){muro(x,11,9,h,10);R(x?x:8,11,1,h,'#5a5270')}}; // pilares: tapan la unión de los suelos
e.vivo=(w,t)=>{const c=memo('luz'+id,()=>draw(w+24,up+215,()=>{const q=SC.get('camT'+z+id);g.translate(24,up);q?g.drawImage(q,-24,-up):e.fondo(w);
(e.piezas||[]).forEach(p=>{const q=p.f();g.globalCompositeOperation='destination-out';g.globalAlpha=.6;g.drawImage(q,p.x,1-q.height-rd(perfilE(e,p.x+9)));g.globalAlpha=1;g.globalCompositeOperation='source-over'});N(w,x=>R(x,-rd(perfilE(e,x+.5)),1,400,INK));az()})); // las piezas, más claras
echa(c,-24,-up);G=g;CUZ.ti=ti;v0(w,t);CUZ.ti=0}}
}
camino(41, { st: 'inca', say: ['MACHU PICCHU', 'MACHU PICCHU', 'MACHU PICCHU'], cartel: ['INTI', '#8a8478', '#ffd890', '#c83a5a'], base: '#8a9ad0', bajo: '#4a4a50',
  salida: () => RK.salida({ wall: '#a8a090', line: '#8a8478', cap: '#7a9a4a', capS: '#5a7a3a', frame: '#c8bca8', door: '#c83a5a', plain: 1 }),
  inicio: 'tambo', final: 'intipunku', mazo: ['puente', 'terrazas', 'selva', 'taller', 'cueva', 'feria'], foto: ['puente', 20], ...CUZ });
}
