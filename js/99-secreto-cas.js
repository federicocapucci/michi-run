'use strict';
/* ============ Castillo Arcano: la torre donde se fabrica la noche. Dibujos en CAS.esc.<id>, la calle y el alta al final (motor: 99-caminos y 99-mecanicas) ============ */
const CAS = { esc: {} };

/* ============ Castillo Arcano, camino «La torre de las estrellas»: sotano (inicio), fragua, lavadero y mapas ============ */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)},rz=Math.sqrt;
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const pon=(k,x,y,w,h,f)=>D(memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h);f()})),x-(w>>1),y-h); // pose horneada: x al centro, y al pie
const PZ='#4a5378',PO='#343a5c',PC='#6a76a0',PL='#a4b0d8',LA='#d8a24a',LB='#a87038',BR='#ff9a4a',FG='#ffd070',BL='#fff6d8',LU='#f2f0dc',VA='#6ad0b8',MD='#7a5648',MC='#a87a58',CI='#141a3e',C2='#2c3a78',AC='#4a5a88',RJ='#c8584a',
 G0='#e8954a',G1='#6a6e92',G2='#f0e4d4',G3='#a8a4b8',G4='#c08a5c';
const no=(c,k=.3)=>mix(c,'#1a1f46',k),NT=(e,n,p)=>words280(e,n,p);
const vacio=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='destination-out';f();g.globalCompositeOperation=q}; // hueco: se ve la torre
const halo=(x,y,r,c='#ffb050',n=4,a='16')=>{for(let i=0;i<n;i++){const k=r*(1-i/n);EB(x-k,y-k,k*2,k*2,c+a)}};
const velo=(x,y,w,h,c='#5a6aa0')=>{for(let i=0;i<4;i++)R(x-6+i*3,y-6+i*3,w+12-i*6,h+6-i*3,c+'1a')}; // aire detrás de las piezas
/* ---------- piedra, metal y madera ---------- */
const muro=(x,y,w,h,c=PZ,s=9,v=0)=>{R(x,y,w,h,no(c,.42));for(let j=0;j*s<h;j++){const H=min(s-1,h-j*s);for(let a=-fl(hs(j,x+v)*14),i=0;a<w;i++){const b=11+fl(hs(i+j*31,x+v)*10),x0=max(0,a),x1=min(w,a+b-1),q=hs(i*3+j,y+v);if(x1>x0){const k=q<.14?no(c,.24):q>.88?lt(c,.12):q>.5?no(c,.06):c;R(x+x0,y+j*s,x1-x0,H,k);if(q>.3&&x1-x0>4)R(x+x0+1,y+j*s,x1-x0-3,1,lt(k,.13));if(q<.4)R(x+x0+2,y+j*s+H-2,3,1,no(k,.2))}a+=b}}};
const dovelas=(cx,cy,r,c,n=11,gr=6)=>{for(let i=0;i<n;i++){const a=PI*i/n,b=PI*(i+1)/n-.03,q=i===(n>>1)?lt(c,.3):hs(i,n)>.5?lt(c,.1):c,R0=r-1,R1=r+gr+(i===(n>>1)?2:0);pg(q,cx+cos(a)*R0,cy-sin(a)*R0,cx+cos(a)*R1,cy-sin(a)*R1,cx+cos(b)*R1,cy-sin(b)*R1,cx+cos(b)*R0,cy-sin(b)*R0)}};
const jamba=(x,y0,y1,c,w=6)=>{for(let y=y1,i=0;y>y0;y-=8,i++){const h=min(8,y-y0);R(x-(i%2),y-h,w+(i%2)*2-(i%2?0:0),h-1,i%2?lt(c,.12):c);R(x-(i%2),y-1,w+1,1,no(c,.4))}};
const arco=(cx,y,w,h,c,fn,n)=>{const r=w/2,cy=y-h+r;fn?fn():vacio(()=>{EB(cx-r,cy-r,w,w,'#000');R(cx-r,cy,w,h-r,'#000')});if(fn)for(let j=0;j<r;j++){const k=r-rz(r*r-(r-j)*(r-j));R(cx-r,cy-r+j,k,1,no(c,.4));R(cx+r-k,cy-r+j,k,1,no(c,.4))}dovelas(cx,cy,r,c,n);jamba(cx-r-6,cy,y,c);jamba(cx+r,cy,y,c)};
const pilar=(x,top,bot,c=PC,w=12)=>{R(x,top,w,bot-top,c);R(x,top,3,bot-top,lt(c,.16));R(x+w-4,top,4,bot-top,no(c,.34));for(let y=top+11;y<bot-8;y+=13)R(x,y,w,1,no(c,.45));for(const [y,h] of [[top,6],[bot-7,7]]){R(x,y,w,h,lt(c,.1));R(x,y,w,1,lt(c,.4));R(x,y+h-1,w,1,no(c,.5))}R(x,top+8,w,2,LA);R(x,top+8,w,1,lt(LA,.4))};
const cornisa=(x,y,w,c=PC)=>{R(x,y,w,8,c);R(x,y,w,2,lt(c,.35));R(x,y+5,w,1,lt(c,.12));R(x,y+7,w,2,no(c,.55));for(let i=0;i<w-5;i+=9)R(x+i+2,y+9,5,3,no(c,.25))};
const baranda=(x,y,w,c=PC)=>{R(x,y-13,w,3,c);R(x,y-13,w,1,lt(c,.35));for(let i=1;i<w-3;i+=6){R(x+i,y-10,3,10,no(c,.15));R(x+i-1,y-6,5,3,no(c,.05));R(x+i,y-10,1,10,lt(c,.1))}};
const viga=(x,y,w,h=5,c=MD)=>{R(x,y,w,h,c);R(x,y,w,1,lt(c,.28));R(x,y+h-1,w,1,no(c,.5));for(let i=6;i<w-6;i+=17)R(x+i+hs(i,y)*6,y+2,6,1,no(c,.25))};
const cadena=(x,y0,y1,c='#8a90b4')=>{for(let y=y0;y<y1;y++){const k=(y-y0)%4;R(x-(k&&k<3?1:0),y,k&&k<3?3:1,1,k===1?lt(c,.3):c)}};
const rueda=(x,y,r,c=LA,n=12)=>{const s=no(c,.35);for(let i=0;i<n;i++){const a=i*2*PI/n;R(x+cos(a)*(r+1)-1,y+sin(a)*(r+1)-1,3,3,c)}EB(x-r,y-r,r*2+1,r*2+1,c);EB(x-r+1,y-r+1,r*2-2,r*2-2,lt(c,.15));EB(x-r*.7,y-r*.7,r*1.4+1,r*1.4+1,s);if(r>5)for(let i=0;i<3;i++){const a=i*PI/3+.3;L(x-cos(a)*r*.7,y-sin(a)*r*.7,x+cos(a)*r*.7,y+sin(a)*r*.7,c,2)}EB(x-2,y-2,5,5,lt(c,.35));P(x,y,s)};
const est=(x,y,r,c=FG,gi=0)=>{const l=[];for(let i=0;i<10;i++){const a=-PI/2+i*PI/5+gi,q=i%2?r*.48:r;l.push([x+.5+cos(a)*q,y+.5+sin(a)*q])}PG(l,c)};
const estrella=(x,y,r,c=FG,gi=0)=>{est(x,y,r,no(c,.18),gi);est(x-.4,y-.5,r-1.4,c,gi);est(x-.8,y-1,r*.5,lt(c,.55),gi)};
const farol=(x,y,c=FG,b='#ffb050',r=26)=>{halo(x,y+5,r,b,4,'14');R(x-1,y-4,3,2,LB);pg(LA,x-4,y,x+5,y,x+2,y-3,x-1,y-3);R(x-3,y,7,9,no(c,.1));R(x-1,y+1,3,7,BL);R(x-3,y,1,9,LB);R(x+3,y,1,9,LB);R(x-4,y+9,9,2,LA);R(x-4,y+9,9,1,lt(LA,.4))};
const colg=(x,y0,y,c,b,r)=>{cadena(x,y0,y-4);farol(x,y,c,b,r)};
const mensula=(x,y,d=1,c,b)=>{R(x,y-2,2,8,LB);L(x+d,y-2,x+d*8,y-2,LA,1);L(x+d,y+4,x+d*6,y-1,LB,1);farol(x+d*8,y+3,c,b,20)};
const caja=(x,y,w,h,c=MC,s)=>{R(x,y-h,w,h,c);for(let j=4;j<h;j+=4)R(x,y-h+j,w,1,no(c,.3));R(x,y-h,2,h,lt(c,.2));R(x+w-2,y-h,2,h,no(c,.28));R(x,y-h,w,1,lt(c,.35));R(x,y-1,w,1,no(c,.5));if(s)estrella(x+w/2-.5,y-h/2,min(w,h)*.32,s)};
const barril=(x,y,w=13,h=16,c=MD)=>{EB(x-w/2,y-h,w,h,c);R(x-w/2+1,y-h+2,w-2,h-2,c);for(let i=3;i<w-1;i+=3)R(x-w/2+i,y-h+1,1,h-1,no(c,.25));R(x-w/2,y-h*.75,w,2,LA);R(x-w/2,y-h*.3,w,2,LA);R(x-w/2+2,y-h,w-4,1,lt(c,.4))};
const frasco=(x,y,c=VA,h=10,w=7)=>{halo(x,y-h/2,h*.9,c,2,'20');R(x-w/2,y-h+2,w,h-2,no(c,.35));R(x-w/2+1,y-h*.6,w-2,h*.6-1,c);R(x-w/2+1,y-h*.6,w-2,1,lt(c,.6));R(x-w/2,y-h+2,1,h-3,'#c8d4f0');R(x-w/2+1,y-h,w-2,2,MC);P(x,y-h*.4,BL)};
const cartel=(s,x,y,c=PO,f=FG,k=1)=>{const w=tw(s,k)+10,a=rd(x-w/2),h=5*k+8;R(a-1,y-1,w+2,h+2,LB);R(a,y,w,h,c);R(a-1,y-1,w+2,1,lt(LA,.2));for(const q of [a+1,a+w-2])P(q,y+1,LA),P(q,y+h-2,LA);txt(s,x,y+4,f,k,.5)};
/* ---------- la gente del gremio ---------- */
// maga o mago: 21 px sin el sombrero. o: p piel, t túnica, a delantal, s sombrero, pelo, barba, br brazos (dos puntos desde los hombros), d hacia dónde mira
const mago=(x,y,o={})=>{const d=o.d||1,p=o.p||SKINS[0],t=o.t||AC,T=y-21,s=o.s||t,q=o.pelo||'#5a4048',B=o.br||[[-3,6],[3,6]];
 R(x-3,y-3,3,3,'#3a3048');R(x+1,y-3,3,3,'#3a3048');pg(t,x-3,T+6,x+4,T+6,x+6,y-2,x-5,y-2);pg(no(t,.28),x-(d>0?3:-1),T+7,x-(d>0?1:-4),T+7,x-(d>0?2:-6),y-2,x-(d>0?5:-3),y-2);
 if(o.a){R(x-2+d,T+8,5,9,o.a);R(x-3+d,T+12,7,6,o.a);R(x-3+d,T+12,7,1,no(o.a,.25))}
 if(o.largo)R(x-3-(d>0?1:-5),T+2,3,9,q);EB(x-3,T,8,8,p);R(x-3,T,8,2,q);R(d>0?x-3:x+4,T,1,5,q);P(x+(d>0?2:-1),T+4,INK);P(x+(d>0?4:-3),T+4,INK);if(o.gaf){R(x+(d>0?1:-4),T+3,6,1,LA);P(x+(d>0?2:-1),T+4,VA);P(x+(d>0?4:-3),T+4,VA)}if(o.barba){pg(o.barba,x-(d>0?1:3),T+5,x+(d>0?5:3),T+5,x+d*2,T+13)}
 if(s!==1){R(x-6,T,14,2,s);R(x-6,T,14,1,lt(s,.2));pg(s,x-4,T,x+6,T,x+2-d*1,T-6,x-d*4,T-10);R(x-3,T-2,8,1,o.c||LA);L(x-d*3,T-9,x-d*6,T-7,s,2)}
 B.forEach((m,i)=>{const a=x+(i?3:-3),b=T+8;L(a,b,x+m[0]*1+(i?3:-3),b+m[1],i?lt(t,.12):no(t,.15),2);R(x+m[0]+(i?3:-3),b+m[1],2,2,p)})};
// michi parado o sentado: 20 y 16 px
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||G0,cl=lt(c,.45),co=no(c,.35),h=o.sit?16:20,T=y-h,B=o.br||[];tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
 if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
 R(x-4,T+9,9,h-13,o.t||c);if(o.a){R(x-2,T+10,6,h-13,o.a);R(x-2,T+10,6,1,lt(o.a,.4))}else EB(x-1,T+10,5,6,cl);
 pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
 const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);if(o.z){R(e-4,T+5,3,1,INK);R(e+2,T+5,3,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}if(o.gaf)for(const a of [-4,2]){R(e+a,T+3,4,4,LA);R(e+a+1,T+4,2,2,VA)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co);
 if(o.s){R(x-4,T,9,2,o.s);pg(o.s,x-3,T,x+4,T,x-d*2,T-7);P(x-1,T-1,FG)}
 B.forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?o.t||c:no(o.t||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,c)=>{const s=no(c,.3);EB(x-8,y-7,16,8,c);EB(x-2,y-6,9,6,lt(c,.12));R(x-1,y-7,1,3,s);R(x+2,y-7,1,3,s);tl(s,2,x+7,y-2,x+3,y-1,x-3,y-1);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-4,y-4,2,1,INK);P(x-6,y-3,'#d06a6a')};
const raton=(x,y,d=1,c='#b0a8c0',o={})=>{tl('#d898a0',1,x-d*3,y-1,x-d*6,y-1,x-d*7,y-3);EB(x-3,y-6,7,6,c);EB(x+d*2-2,y-8,5,5,c);EB(x+d-3-(d<0?0:-1),y-10,3,3,lt(c,.3));P(x+d*3,y-6,INK);P(x+d*4+(d<0?0:0),y-5,'#e08a90');if(o.t)R(x-2,y-4,5,3,o.t);if(o.s)pg(o.s,x+d-1,y-8,x+d+3,y-8,x+d+1,y-12)};
const buho=(x,y,c='#a88a78',k=0)=>{EB(x-4,y-9,9,9,c);EB(x-3,y-6,6,5,lt(c,.35));pg(c,x-4,y-6,x-4,y-11,x-1,y-8);pg(c,x+2,y-8,x+5,y-11,x+5,y-6);for(const a of [-3,1]){R(x+a,y-8,3,3,k?c:BL);k?R(x+a,y-7,3,1,INK):P(x+a+1,y-7,INK)}P(x,y-5,LA);R(x-2,y-1,2,1,LA);R(x+1,y-1,2,1,LA)};
const zzz=(x,y,n)=>{const k=n%4;for(let i=0;i<min(3,k+1);i++)txt('Z',x+i*4,y-i*6,PL,1)};
/* ---------- piso: canto claro, losas, sillares de esquina y lo que haya abajo ---------- */
const piso=(w,h,c,fn,b=PZ)=>{muro(0,14,w,h-14,b,11,3);fn&&fn(h);R(0,0,w,14,c);for(let x=0,i=0;x<w;i++){const n=20+fl(hs(i,w)*12);R(x,4,n-1,8,hs(i,3)>.6?lt(c,.1):hs(i,3)<.25?no(c,.12):c);R(x+n-1,3,1,10,no(c,.45));if(i%2)R(x+5,7,6,1,no(c,.18));x+=n}
 R(0,0,w,1,'#f0f2ff');R(0,1,w,2,mix(c,'#dfe6ff',.55));R(0,3,w,1,no(c,.25));R(0,12,w,2,no(c,.6));for(let i=0;i<w;i+=10)R(i+2,14,6,3,no(c,.3));
 for(let y=14,i=0;y<h;y+=11,i++)for(const s of [0,1]){const n=i%2?13:9;R(s?w-n:0,y,n,10,lt(PZ,i%2?.2:.12));R(s?w-n:0,y,n,1,lt(PZ,.4));R(s?w-n:0,y+10,n,1,no(PZ,.6))}};
const cueva=(x,y,w,h,fn,l='#ffb050')=>{const r=10;R(x-3,y+r-3,w+6,h-r+5,PC);EB(x-3,y-3,w+6,r*2+4,PC);R(x-3,y+h,w+6,3,lt(PC,.3));EB(x,y,w,r*2,'#232748');R(x,y+r,w,h-r,'#232748');halo(x+w/2,y+h*.6,h*.62,l,3,'1c');fn(x+rd(w/2),y+h)};
const losa=(w,h,c,k,fn)=>S(w,h,()=>{pg(no(c,.3),0,5,w,5,w-6,h-5,w*.6,h-3,w/2,h,w*.4,h-3,6,h-5);pg(c,0,4,w,4,w-7,h-7,7,h-7);R(0,0,w,6,lt(c,.2));R(0,0,w,1,CREAM);R(0,1,w,1,lt(c,.6));R(0,5,w,1,no(c,.4));for(let x=9;x<w-4;x+=13)R(x,2,1,3,no(c,.3));for(let i=0;i<3;i++){const x=w*(.25+i*.25);pg(k,x-2,h-6,x+3,h-6,x+.5,h-(i%2?0:2));P(x,h-6,BL)}fn(w)}); // piedra encantada que sube y baja

/* ---------- sótano: cambio de turno en el portón, la caldera y el montacargas ---------- */
CAS.esc.sotano={w:420,perfil:[[178,36,62,4]],
fondo(w){const Y=-36;
 // dos naves: la del portón, baja, y la del montacargas, alta
 muro(0,-118,186,120,no(PZ,.16),10);muro(180,-162,w-180,166,no(PZ,.22),10,2);
 cornisa(0,-126,186);cornisa(180,-170,w-180,PC);
 // galería encima del portón: barandal, bultos y la sereno
 baranda(12,-126,168);
 // nicho abovedado de la caldera
 for(let j=0;j<117;j++){const k=j<80?37:rz(max(0,1369-(j-80)**2));R(276-k,-37-j,k*2,1,'#141a3e58')}for(const x of [232,314])jamba(x,-116,-36,no(PC,.25));dovelas(276,-116,38,no(PC,.25),13,5);
 // el portón: afuera, el camino a la luz de la luna
 arco(54,0,66,86,PC,()=>{GRAD(21,-86,66,90,[CI,C2,'#5a74b0'],9);for(let i=0;i<22;i++)P(23+hs(i,1)*62,-84+hs(i,2)*46,i%4?'#a8b8e8':BL);halo(70,-66,13,LU,3,'20');EB(64,-72,12,12,LU);EB(68,-70,3,3,'#d0d0c8');
  pg('#3a4a80',21,-24,34,-36,46,-27,60,-40,74,-29,87,-37,87,0,21,0);pg('#2c3868',21,-14,40,-22,64,-15,87,-23,87,0,21,0);pg('#6478ac',36,0,66,0,58,-7,64,-13,59,-19,57,-19,60,-13,48,-7);for(const [x,y] of [[52,-9],[62,-14],[58,-20]]){halo(x,y-3,5,'#ffb050',2,'30');R(x-1,y-4,2,4,'#1c2450');P(x+1,y-3,FG)}
  for(const [x,y,h] of [[28,-10,15],[35,-14,11],[78,-12,16],[84,-9,12]]){pg('#24305c',x-5,y,x+5,y,x,y-h);pg('#24305c',x-4,y-5,x+4,y-5,x,y-h-3)}
  R(37,-42,8,9,'#2c3868');pg('#2c3868',35,-42,47,-42,41,-49);P(40,-38,FG);P(42,-38,FG)},13);
 for(let x=27;x<84;x+=9){const b=abs(x-54)<18?-68:-62,a=-53-rz(max(0,1089-(x-53)**2));R(x,a,2,b-a,'#7a82aa');P(x,b,'#7a82aa');P(x,a+3,PL)}R(30,-73,48,2,'#7a82aa');R(24,-66,8,2,'#7a82aa');R(76,-66,8,2,'#7a82aa');
 cartel(NT('TURNO DE NOCHE','NIGHT SHIFT','TURNO DA NOITE'),54,-109,'#26305c');mensula(93,-64,1);halo(20,-60,14,'#ffb050',3);
 // reloj de fichar, tarjetero y perchero con capas y sombreros
 R(100,-48,16,48,MD);R(100,-48,16,1,lt(MD,.4));R(113,-48,3,48,no(MD,.4));EB(101,-46,14,14,LA);EB(102,-45,12,12,LU);R(107,-44,1,6,INK);R(108,-39,4,1,INK);R(103,-29,10,3,'#1c2048');R(104,-26,7,7,LU);R(105,-24,5,1,RJ);R(105,-22,4,1,PC);R(103,-14,10,10,no(MD,.25));
 R(122,-92,52,27,MD);R(122,-92,52,1,lt(MD,.4));for(let j=0;j<3;j++)for(let i=0;i<8;i++){const q=hs(i,j+7);R(124+i*6,-90+j*8,5,7,no(MD,.5));if(q>.25){R(125+i*6,-89+j*8,3,5,q>.8?FG:q>.6?VA:LU);P(126+i*6,-87+j*8,INK)}}
 viga(120,-58,56,3);[[126,RJ],[139,VA],[152,LA],[166,'#7a8cc8']].forEach(([x,c],i)=>{c=no(c,.24);pg(c,x-3,-54,x+4,-54,x+6,-22+i%2*4,x-5,-22+i%2*4);R(x-1,-50,1,26,no(c,.25));R(x+3,-48,1,24,no(c,.25));R(x-6,-59,13,2,lt(c,.15));pg(lt(c,.1),x-4,-59,x+5,-59,x+3,-66,x-1,-69)});
 pilar(178,-118,-2,PC,10);
 // la caldera de cobre, con brasas y caños que suben
 const K='#b8704a';halo(272,Y-20,84,BR,6,'18');R(242,Y-6,60,6,PC);R(242,Y-6,60,1,lt(PC,.4));for(const [x,h] of [[254,74],[286,58]]){R(x,Y-46-h+18,7,h,no(K,.25));R(x,Y-46-h+18,2,h,lt(K,.1));R(x-1,Y-70,9,3,LA)}R(254,Y-102,60,7,no(K,.25));R(254,Y-102,60,2,lt(K,.1));R(314,Y-102,7,102,no(K,.32));R(314,Y-102,2,102,K);R(313,Y-60,9,3,LA);R(313,Y-22,9,3,LA);
 EB(246,Y-56,52,30,K);R(246,Y-42,52,38,K);EB(250,Y-54,20,16,lt(K,.18));R(249,Y-42,5,36,lt(K,.2));R(289,Y-42,9,38,no(K,.32));for(const y of [-42,-14])for(let x=247;x<297;x+=5){R(x,Y+y,5,2,no(K,.2));P(x+2,Y+y,lt(K,.5))}
 EB(255,Y-37,34,30,no(K,.5));EB(257,Y-35,30,27,'#5a2430');EB(259,Y-31,26,23,'#c8442e');EB(261,Y-25,22,17,BR);R(255,Y-9,34,3,no(K,.5));for(let i=0;i<11;i++)EB(258+i*2.4,Y-13+hs(i,3)*3,4,4,i%3?'#ff7a3a':FG);for(let x=262;x<286;x+=6)R(x,Y-35,1,26,'#4a2030');
 EB(263,Y-52,13,13,LA);EB(264,Y-51,11,11,LU);L(269,Y-46,272,Y-49,RJ,1);
 // el montacargas: hueco con guías, polea arriba y contrapeso
 vacio(()=>R(334,-150,58,150+Y,'#000'));R(334,-150,58,114,'#141a3e70');for(const x of [334,388]){R(x,-152,4,152+Y,no(LB,.1));R(x,-152,1,152+Y,LA);for(let y=-146;y<Y;y+=7)R(x+1,y,2,1,no(LB,.5))}
 for(let i=0;i<4;i++){R(338,-140+i*28,50,3,no(PC,.45));R(338,-140+i*28,50,1,no(PC,.2))}
 viga(328,-160,70,9,MD);R(328,-160,70,1,lt(MD,.4));for(const x of [330,391])pg(MD,x,-152,x+5,-152,x+(x<350?0:5),-140);
 jamba(326,-150,Y,PC,8);jamba(392,-150,Y,PC,7);
 // tablero de pisos, con la flecha en el sótano
 R(399,-104,10,56,'#26305c');R(399,-104,10,1,LA);R(399,-49,10,1,LA);['5','4','3','2','1'].forEach((s,i)=>{txt(s,403,-101+i*10,i===4?FG:'#8a96c4',1)});
 pilar(0,-118,0);pilar(w-12,-162,Y);
 colg(150,-114,-104,FG,'#ffb050',22);colg(222,-158,-112,FG,'#ffb050',34);
 // el aviso del mes
 R(196,-92,18,24,MC);R(196,-92,18,1,lt(MC,.4));R(198,-90,14,20,LU);estrella(205,-83,4,LA);R(200,-77,10,1,PC);R(200,-74,8,1,PC);
 velo(122,-52,54,52);viga(222,-84,26,3);for(const [x,c] of [[226,LA],[234,PL],[242,PL]]){R(x,-81,1,20,MC);x===226?pg(c,x-3,-62,x+4,-62,x+3,-54,x-2,-54):x===234?R(x-3,-62,7,2,c):tl(c,1,x,-62,x+3,-60,x+1,-57)}michi(312,Y,{c:G4,a:BR,sit:1,d:-1,br:[[-9,8],[-6,10]]});
 mago(162,-126,{t:'#5a7aa8',s:'#38508a',d:-1,p:SKINS[2],largo:1,br:[[-3,3],[3,4]]});baranda(150,-126,28);
 dorm(60,-139,G3);farol(24,-146,FG,'#ffb050',22);R(23,-137,3,11,LB);R(100,-150,2,24,MD);R(130,-150,2,24,MD);tl('#8a90b4',1,101,-148,116,-145,131,-148);for(const [x,c] of [[104,LU],[112,VA],[121,RJ]]){R(x,-146,6,9,no(c,.2));R(x,-146,6,1,lt(c,.3))}baranda(12,-126,168);
},
piso(w,h){piso(w,h,'#6a76a4',h=>{
 R(0,43,w,6,no(LB,.2));R(0,43,w,2,LA);for(let x=20;x<w;x+=46){R(x,41,4,10,LA);R(x,41,1,10,lt(LA,.4))}
 cueva(46,17,78,21,(x,y)=>{R(x-26,y-8,30,2,MC);R(x-24,y-6,2,6,MD);R(x,y-6,2,6,MD);for(let i=0;i<5;i++)est(x-22+i*6,y-11,2.6,i%2?FG:LU);raton(x-15,y,1,'#c0b4cc');raton(x+11,y,-1,'#a89cb8');raton(x+25,y,-1,'#c8a890');frasco(x-33,y,FG,8,6)});
 cueva(262,17,66,21,(x,y)=>{R(x-27,y-2,27,2,MC);R(x-27,y-3,27,1,VA);dorm(x-13,y-3,G1);R(x+7,y-13,22,13,no(PZ,.6));for(let i=0;i<7;i++)EB(x+8+i*3,y-6-hs(i,2)*3,4,6,i%3?BR:i%2?FG:'#e85a34');for(let i=9;i<28;i+=5)R(x+i,y-13,1,13,'#6a5060')},BR);
 cueva(112,56,58,23,(x,y)=>{caja(x-22,y,14,12,MC,FG);caja(x-6,y,12,9,MD);raton(x+14,y,-1,'#b8b0c8',{t:VA})});
 cueva(252,56,60,23,(x,y)=>{R(x-9,y-8,18,2,MC);R(x-1,y-6,3,6,MD);R(x-6,y-9,12,1,LU);P(x-4,y-10,RJ);P(x,y-10,VA);P(x+3,y-10,RJ);raton(x-17,y,1,'#c0b4cc',{t:RJ});raton(x+17,y,-1,'#a89cb8',{t:VA});for(const q of [-26,-23,-20])P(x+q,y-12,FG)});
 cueva(334,56,56,23,(x,y)=>{barril(x-14,y,12,14);barril(x,y,12,14);frasco(x+14,y,VA,11,8)},VA)})},
vivo(w,t){const n=fl(t*3),Y=-36;
 // la cabina sube y baja con su carga
 const y=rd(-14*(1-cos(t*.7)));const cd=memo('cad',()=>draw(7,150,()=>cadena(3,0,150)));for(const [x,n] of [[361,62+y],[384,54-y]])g.drawImage(cd,0,150-n,7,n,x-3,-150,7,n);
 pon('cab',361,Y+y,50,54,()=>{R(-22,-52,45,3,LA);R(-1,-54,3,3,LB);R(-22,-49,2,46,LB);R(21,-49,2,46,LB);R(-23,-4,47,4,MC);R(-23,-4,47,1,lt(MC,.5));caja(-19,-4,15,13,MC,FG);caja(-18,-17,12,10,MD,VA);michi(9,-4,{c:G2,a:VA,d:-1,s:'#38508a',br:[[-8,7],[9,14]]});R(-1,-28,2,20,LB)});
 pon('pesa',384,-82-y,10,16,()=>{R(-4,-14,8,14,no(PC,.2));R(-4,-14,8,1,PL);R(-3,-8,6,1,LA)});pon('pol',361,-143,24,24,()=>rueda(0,-12,7));
 // brasas y vapor
 const e=n%3;pon('bra'+e,272,Y-9,30,26,()=>{for(let i=0;i<7;i++){const h=4+hs(i,e)*12;pg(i%2?FG:BR,-12+i*4,0,-7+i*4,0,-10+i*4+hs(i,e+4)*2,-h)}});
 for(let i=0;i<4;i++){const u=(t*.35+i*.25)%1;P(262+i*7+sin(t*2+i)*3,Y-38-u*34,u<.6?FG:'#e87a4a')}
 // entra el turno: la maga ficha, el michi se ata las botas, saludan
 const a=fl(t*1.6)%2;pon('fic'+a,90,0,34,34,()=>mago(0,0,{t:'#a85a58',a:LU,s:'#c8685a',p:SKINS[1],largo:1,br:[[-3,6],[a?8:5,a?-3:2]]}));
 const p=fl(t*4)%2;pon('lle'+p,38,0,30,30,()=>{mago(0,0,{t:'#4a7a8a',s:'#3a5a78',p:SKINS[3],barba:'#e8e0dc',br:[[-4,7],[4,6-p]]});R(6,-9-p,7,6,LA);R(6,-9-p,7,1,lt(LA,.4));R(8,-11-p,3,1,LB)});
 pon('hoy'+a,170,-126,14,16,()=>raton(0,0,-1,'#b0a8c0'));
},
piezas:[{x:122,f:()=>S(54,54,()=>{ // zorra de carga con cajones de polvo de estrellas
 R(0,24,54,5,'#d8884a');R(0,24,54,1,CREAM);R(0,25,54,1,'#ffc078');R(0,28,54,1,'#8a4830');const q=(x,y,w,h,c)=>{R(x,y,w,h,c);R(x,y,w,1,lt(c,.4));R(x,y,2,h,lt(c,.2));R(x+w-2,y,2,h,dk(c,.25));R(x,y+h-1,w,1,dk(c,.3))};
 q(2,29,24,16,'#c87848');q(28,29,24,16,'#b86a48');estrella(13.5,37,6,FG);estrella(39.5,37,6,VA);R(0,45,54,3,'#5a3a48');for(const x of [10,42]){EB(x-5,44,10,10,'#5a3a48');EB(x-3,46,6,6,LA);P(x,49,INK)}
 q(22,2,30,22,'#d8904e');R(21,0,32,3,'#f0b060');R(21,0,32,1,CREAM);est(37,13,8.8,'#8a4830');estrella(37,13,7,FG)}),pl:[[0,54,30],[21,53,54]]}],
obst:[
 {b:'st',x:300,f:()=>S(17,15,()=>{ // bolsa abierta de polvo de estrellas
  EB(0,4,17,11,'#2f9a90');R(1,9,15,6,'#2f9a90');EB(2,6,7,6,'#6ad0b8');EB(3,2,11,6,'#ffe07a');estrella(8,3,4,'#ffcf42');R(2,6,13,2,'#d8fff0');R(1,13,15,2,'#1f6a70');est(9,11,2.6,CREAM)})},
 {b:'wk',n:2,v:26,fps:6,hb:[14,13],x:238,f:i=>S(20,18,()=>{ // el sombrero que camina: hay un ratón abajo
  tl('#ff9aa8',1,16,15,19,14,19,11);R(4+i*2,15,3,3,'#ff9aa8');R(12-i*2,15,3,3,'#ff9aa8');EB(3,10,13,7,'#c8c0dc');R(5,13,1,2,INK);R(3,14,2,2,'#ff7a90');R(0,10,19,3,'#e8483a');R(0,10,19,1,'#ff9a80');pg('#e8483a',3,10,16,10,13,2,17,1,15,0,9,1);pg('#b02a40',12,10,16,10,13,3);R(4,8,12,2,'#ffcf42');P(8,5,'#ffe07a')})},
 {b:'fl',n:2,v:56,fps:7,y:[7,9],amp:1,hb:[14,8],x:400,f:i=>S(22,15,()=>{ // murciélago cartero con su farolito
  const c='#7a8ce8';pg(c,8,6,0,i?1:9,2,i?7:5,5,i?6:3,8,3);pg(c,13,6,21,i?1:9,19,i?7:5,16,i?6:3,13,3);EB(6,1,9,9,c);pg(c,6,4,6,0,9,2);pg(c,12,2,15,0,15,4);R(7,4,2,2,CREAM);R(11,4,2,2,CREAM);P(7,5,INK);P(11,5,INK);R(9,9,3,1,INK);R(8,10,5,5,'#ffcf42');R(9,11,3,3,CREAM)})}
]};
/* ---------- fragua: el horno cuela estrella líquida por la canaleta, se moldea, se martilla y se enfría ---------- */
const LAD='#8a5c62';
CAS.esc.fragua={w:420,perfil:[[148,-30,52,5]],cruce:{t:'sube',n:2,f:w=>losa(w,19,'#5c6a9c',BR,w=>{estrella(w/2-.5,8,4,FG)})},
fondo(w){const Y=30;
 muro(0,-142,170,158,no(PZ,.12),10);muro(166,-96,w-166,132,no(PZ,.2),10,5);
 cornisa(0,-150,170);cornisa(170,-104,w-170);
 // ventanal al hueco de la torre
 arco(330,-14,62,66,PC,0,13);R(329,-78,2,64,PO);R(299,-46,62,2,PO);R(292,-14,76,4,lt(PC,.25));R(292,-10,76,2,no(PC,.4));
 // el horno: cúpula de ladrillo con la boca blanca de luz
 halo(96,-34,104,BR,7,'18');halo(200,8,70,FG,4,'12');
 const lad=(x,y,a,h,c=LAD)=>{for(let j=0;j<h;j+=5)for(let i=-(j/5%2)*5;i<a;i+=10){const q=max(0,i),n=min(a,i+9)-q;R(x+q,y+j,n,4,hs(i+x,j)>.6?lt(c,.12):hs(i,j+x)<.25?no(c,.25):c)}};
 R(76,-146,40,64,no(LAD,.55));lad(76,-146,40,64);R(108,-146,8,64,'#1a1f4640');R(72,-150,48,6,PC);R(72,-150,48,2,lt(PC,.4));R(74,-112,44,4,LA);R(74,-112,44,1,lt(LA,.4));
 for(let y=-92;y<0;y+=5){const u=(y+92)/92,m=rd(46*rz(1-(1-min(1,u*1.25))**2)+(u>.8?1:0))||18,k=max(20,m);R(96-k,y,k*2,5,no(LAD,.55));for(let i=-(y/5&1)*5;i<k*2;i+=10){const q=max(0,i),n=min(k*2,i+9)-q;R(96-k+q,y,n,4,hs(i,y)>.62?lt(LAD,.13):hs(i,y+3)<.22?no(LAD,.28):LAD)}R(96+k-7,y,7,5,'#1a1f4648')}
 R(48,-6,96,6,PC);R(48,-6,96,1,lt(PC,.4));for(const y of [-72,-14]){const k=y<-50?44:47;R(96-k,y,k*2,3,LA);R(96-k,y,k*2,1,lt(LA,.4));for(let x=100-k;x<92+k;x+=9)P(x,y+1,LB)}
 dovelas(96,-38,20,PC,11,6);jamba(70,-38,-8,PC);jamba(116,-38,-8,PC);EB(76,-58,40,40,'#e8703a');R(76,-38,40,28,'#e8703a');EB(79,-55,34,40,FG);R(79,-36,34,26,FG);EB(83,-50,26,40,BL);R(83,-32,26,22,BL);for(const [x,y,r] of [[90,-34,5],[103,-26,6],[88,-19,4]]){est(x,y,r,FG);est(x,y,r-2,'#ffffff')}R(74,-10,44,4,LA);R(74,-10,44,1,lt(LA,.5));
 EB(88,-84,17,13,LA);EB(90,-82,13,9,LU);L(96,-78,101,-80,RJ,1);
 // fuelle, caño de aire y carbón de estrella
 R(38,-22,20,5,LB);R(38,-22,20,1,LA);R(54,-25,4,11,LA);
 pg(no(PO,.2),12,0,46,0,38,-10,26,-15,14,-9);for(let i=0;i<26;i++){const x=16+hs(i,1)*26,m=12-abs(x-27)*.6;EB(x-2,-hs(i,2)*m-4,5,4,i%5?no(PO,i%3*.18):VA)}
 viga(12,-70,46,4);for(const [x,c,h] of [[18,VA,12],[28,FG,9],[37,BR,13],[48,LU,10]])frasco(x,-70,c,h,8);for(const x of [16,52])pg(MD,x,-66,x+4,-66,x,-59);
 R(18,-108,36,24,MD);R(18,-108,36,1,lt(MD,.4));R(20,-106,32,20,LU);[4,7,10].forEach((r,i)=>est(26+i*9+i,-97,2+i*1.3,[VA,LA,BR][i]));R(22,-90,28,1,PC);
 // canaleta de luz, sobre horquetas, siguiendo la escalera
 for(const [x,y] of [[152,-18],[172,-10],[196,1]]){R(x,y,3,Y-y-(200-x)*.55,no(MD,.1));L(x-3,y-5,x+1,y+1,MD,2);L(x+6,y-5,x+1,y+1,MD,2)}
 R(132,-36,7,15,LB);R(132,-36,7,2,LA);R(132,-23,7,2,LA);pg(LB,136,-30,220,4,220,11,136,-22);pg(LA,136,-30,220,4,220,6,136,-28);tl(BL,2,137,-31,219,2);tl(FG,1,137,-32,219,1);
 // mesa de moldes: tres llenos, uno esperando el chorro
 R(208,16,60,4,MC);R(208,16,60,1,lt(MC,.5));for(const x of [211,261]){R(x,20,4,Y-20,MD);R(x,20,1,Y-20,lt(MD,.3))}R(212,25,52,2,no(MD,.2));caja(224,Y,14,9,MD);barril(248,Y,10,11);
 for(let i=0;i<4;i++){const x=211+i*14;R(x,11,13,5,no(PC,.2));R(x,11,13,1,PL);est(x+6,9,5,i?LA:FG);est(x+6,8.5,3.6,i<2?BL:i<3?FG:'#e88a4a')}
 // tirante con las estrellas colgadas, de recién hechas a frías
 viga(176,-82,w-190,6);for(const x of [180,398])pg(MD,x,-76,x+5,-76,x+(x<300?0:5),-64);
 [[206,28,6],[228,26,8],[250,16,7],[277,22,9]].forEach(([x,l,r],i)=>{R(x,-76,1,l,PL);R(x-1,-76,3,2,LA);halo(x,-76+l+r,r+7,[BR,BR,FG,FG][i],2,'20');estrella(x,-76+l+r,r,['#ff9a5a','#ffb45a',FG,'#ffe49a'][i],hs(i)*.4)});
 [[306,14,6],[330,24,8],[354,12,6],[386,30,8]].forEach(([x,l,r],i)=>{R(x,-76,1,l,PL);R(x-1,-76,3,2,LA);halo(x,-76+l+r,r+6,LU,2,'1c');estrella(x,-76+l+r,r,i%2?LU:'#d8ecec',hs(i,3)*.4)});
 cartel(NT('ESTRELLAS CALIENTES','HOT STARS','ESTRELAS QUENTES'),246,-92,'#6a2c3c',FG);
 // yunque sobre un tronco, tina de enfriar con su fuentón
 barril(306,Y,16,12,MD);pg('#5a6494',296,12,317,12,314,16,310,19,302,19,300,16);R(296,12,21,2,PL);R(301,17,11,2,'#46507c');
 // herramientas en la pared
 viga(246,-34,40,3);for(const [x,k] of [[251,0],[260,1],[269,2],[279,0]]){R(x,-32,2,k===1?15:18,MC);k===1?tl(PL,1,x-3,-12,x-3,-16,x+1,-19,x+4,-16,x+4,-12):k?R(x-3,-15,8,5,PL):EB(x-3,-17,8,8,'#7a84ac')}
 pilar(164,-142,11,PC,10);pilar(0,-142,0);pilar(w-12,-96,Y);colg(142,-138,-122,FG,BR,24);
 // azotea baja: chimeneítas, un michi que se seca al calor y cajones
 for(const [x,h] of [[196,24],[212,34]]){R(x,-104-h,10,h,no(LAD,.2));R(x,-104-h,3,h,LAD);R(x-2,-106-h,14,4,PC);R(x-2,-106-h,14,1,lt(PC,.4))}
 michi(236,-104,{c:G0,sit:1,z:1,d:-1});caja(262,-104,16,13,MC,VA);caja(280,-104,12,9,MD);for(const x of [312,404])R(x,-134,2,30,MD);tl('#8a90b4',1,313,-132,358,-125,405,-132);[[322,LA],[336,RJ],[350,LU],[366,VA],[382,LA]].forEach(([x,c],i)=>{const y=-129+(i===1||i===3?3:i===2?4:1);if(i%2){R(x-4,y,8,5,no(c,.18));R(x-4,y+5,3,8,no(c,.18));R(x+1,y+5,3,8,no(c,.18))}else{pg(no(c,.18),x-3,y,x+3,y,x+5,y+13,x-5,y+13);R(x-6,y+2,12,3,no(c,.18))}});
 velo(338,Y-50,58,50);
},
piso(w,h){piso(w,h,'#7078a0',h=>{
 for(const x of [18,64,108,212,268,324,374]){R(x,18,34,9,'#4a2434');for(let i=0;i<11;i++)EB(x+i*3,22-hs(i,x)*2,4,6,i%3?BR:'#e85a34');for(let i=0;i<35;i+=5)R(x+i,17,2,11,'#50587e');R(x-1,16,37,2,PL)}
 R(0,33,w,5,no(LB,.2));R(0,33,w,1,LA);R(0,34,w,2,FG);for(let x=30;x<w;x+=64)R(x,31,5,9,LA);
 cueva(26,44,92,28,(x,y)=>{for(const [q,c] of [[-30,FG],[-6,LU]]){R(x+q-9,y-7,20,4,LU);R(x+q-9,y-4,20,2,VA);R(x+q-9,y-3,2,3,MD);R(x+q+9,y-3,2,3,MD);estrella(x+q+1,y-11,6,c,.2);R(x+q-3,y-13,8,2,'#ffffff')}R(x+20,y-14,8,8,'#ffffff');R(x+23,y-13,2,6,'#2f9a90');R(x+21,y-11,6,2,'#2f9a90');raton(x+10,y,-1,'#c8c0d8',{t:LU});raton(x+34,y,-1,'#a89cb8',{t:VA})},LU);
 cueva(222,44,78,28,(x,y)=>{R(x-32,y-6,64,6,'#5a2434');for(let i=0;i<20;i++)EB(x-32+i*3.2,y-6-hs(i,5)*2,4,5,i%3?BR:FG);for(const [q,d] of [[-14,1],[14,-1]]){const c='#f0b83a',s='#4a3458';tl(c,2,x+q-d*13,y-12,x+q-d*9,y-8,x+q-d*4,y-9);EB(x+q-5,y-13,12,6,c);EB(x+q+d*6-4,y-16,9,7,c);for(const a of [-3,3])R(x+q+a,y-8,2,2,c);for(const a of [-3,1,4])R(x+q+a,y-13,2,2,s);R(x+q+d*7,y-14,1,2,INK);R(x+q-d*9,y-9,2,2,s)}},BR);
 cueva(336,44,56,28,(x,y)=>{caja(x-22,y,15,13,MC,LU);caja(x-5,y,15,13,MC,FG);caja(x-14,y-13,15,11,MD,VA);raton(x+18,y,-1,'#c8a890')})})},
vivo(w,t){const n=fl(t*3),Y=30,e=n%3;
 // el michi del fuelle, arriba y abajo
 const f=fl(t*2)%2;pon('fue'+f,28,0,46,52,()=>{const h=f?9:17;pg('#c87a5a',-14,-14,-14,-14-h,14,-17-h*.4,14,-14);for(let i=1;i<4;i++)L(-14,-14-h*i/4,14,-14-(3+h*.4)*i/4,'#7a4050',1);pg(MC,-14,-15-h,14,-19-h*.4,14,-16-h*.4,-14,-12-h);R(-14,-14,28,3,MC);R(-14,-14,28,1,lt(MC,.4));michi(-3,-14-h,{c:G2,a:RJ,br:f?[[-9,14],[9,14]]:[[-10,2],[10,2]]})});
 // boca del horno y chorro que llena el molde
 pon('boc'+e,96,-10,44,44,()=>{for(let i=0;i<8;i++){const h=5+hs(i,e+2)*16;pg(i%2?'#ffffff90':'#ffd07090',-16+i*4,0,-11+i*4,0,-13+i*4+hs(i,e)*2,-h)}});
 R(219,5,2,6,BL);P(218,4+n%3,FG);halo(219,9,7+e,FG,2,'28');for(let i=0;i<4;i++){const u=(t*.8+i*.25)%1;P(219+(i-1.5)*7*u,8-12*u+16*u*u,i%2?BL:FG)}
 // la herrera: martillazo y chispas
 const m=fl(t*2.4)%4,go=m===2;pon('her'+(m<2?0:m-1),287,Y,60,44,()=>{const q=m<2?0:m-1;mago(-6,0,{t:'#4a8a94',a:'#e0b078',s:'#3a6a80',p:SKINS[1],pelo:'#c86a4a',largo:1,gaf:1,br:[[7,3],[q===1?9:5,q===1?2:-9]]});if(q===1){L(8,-12,14,-19,MC,2);R(12,-21,8,5,PL)}else{L(4,-22,8,-30,MC,2);R(3,-34,10,5,PL);R(3,-34,10,1,'#ffffff')}});
 estrella(307,8,5,go?'#ffffff':FG);if(go)pon('chi',307,8,40,30,()=>{for(let i=0;i<9;i++){const a=PI*(1+i/8),r=8+hs(i)*8;R(cos(a)*r,sin(a)*r*.8,2,1,i%2?FG:BR)}});
 // la tina: el michi enfría una estrella y sale vapor
 const z=fl(t*1.2)%2;pon('tin'+z,398,Y,48,48,()=>{michi(-8,0,{c:G3,d:1,a:RJ,s:'#5a3a58',br:[[-7,14],[9,6+z*4]]});L(1,-14+z*4,9,-10+z*4,PL,1);estrella(12,-11+z*5,4,z?'#ffe0a8':BR);barril(11,0,18,11,MC);R(3,-11,16,2,VA);R(5,-11,7,1,BL)});
 for(let i=0;i<3;i++){const u=(t*.4+i/3)%1;EB(406+sin(t+i*2)*3-u*3,Y-14-u*30,3+u*5,3+u*4,u<.6?'#e8eef890':'#e8eef848')}
 for(let i=0;i<2;i++){const u=(t*.3+i/2)%1;EB(199+i*16-u*3,-(i?146:134)-u*16+4,4+u*4,3+u*3,'#a8b0d050')}
},
piezas:[{x:326,f:()=>S(56,54,()=>{ // mesa de enfriar con su estante de estrellas listas
 R(0,24,56,5,'#5a78b8');R(0,24,56,1,CREAM);R(0,25,56,1,'#a8c8f0');R(0,28,56,1,'#34487a');for(const x of [3,49]){R(x,29,4,25,'#46609c');R(x,29,1,25,'#88a8dc')}R(3,44,50,3,'#46609c');R(3,44,50,1,'#88a8dc');for(const [x,c] of [[14,FG],[28,'#ff9a4a'],[42,FG]])estrella(x,38,5,c);
 R(2,2,32,3,'#d8a24a');R(2,1,32,1,CREAM);R(2,4,32,1,'#a87038');R(3,5,2,19,'#d8a24a');R(31,5,2,19,'#a87038');R(5,13,26,2,'#a87038');estrella(12,9,3.6,CREAM);estrella(23,9,3.6,VA);R(6,17,24,7,'#c8584a');R(6,17,24,1,'#ff9a80');R(16,17,3,7,FG)}),pl:[[0,56,30],[1,34,53]]}],
obst:[
 {b:'st',x:228,f:()=>S(20,13,()=>{ // molde recién colado, al rojo
  R(0,7,20,6,'#46508c');R(0,7,20,1,'#a8b8e8');R(1,12,4,1,'#2c3464');R(15,12,4,1,'#2c3464');est(9.5,6,7,'#ff5a2a');est(9.5,6,5.4,'#ffb040');est(9.5,6,3.2,'#ffffff');R(-0,9,2,2,LA);R(18,9,2,2,LA)})},
 {b:'wk',n:2,v:30,fps:7,hb:[18,13],x:178,f:i=>S(27,16,()=>{ // ratón con carretilla de brasas
  tl('#ff9aa8',1,22,13,25,12,26,8);R(17+i*3,14,3,2,'#ff9aa8');R(22-i*3,14,3,2,'#ff9aa8');EB(16,6,8,9,'#6ad0b8');EB(14,1,8,8,'#d8cce8');EB(18,0,4,4,'#ff9aa8');P(15,4,INK);P(15,5,INK);R(13,6,2,1,'#ff7a90');L(16,10,11,9,'#a87038',1);
  pg('#d84838',0,6,13,6,11,11,3,11);R(0,6,13,1,'#ff9a80');EB(1,2,5,5,'#ff7a2a');EB(5,1,5,6,'#ffcf42');EB(8,3,4,4,'#ff7a2a');EB(3,10,6,6,'#a8b4d8');EB(5,12,2,2,INK)})},
 {b:'fl',n:2,v:66,fps:8,y:[7,9],amp:1,hb:[13,9],x:284,f:i=>S(27,13,()=>{ // estrella fugaz ya templada: celeste, para no perderse entre las calientes
  pg('#2a9cf0',6,3,26,i?2:4,15,7,25,i?9:7,7,11);pg('#7ae4ff',6,4,20,i?5:4,12,7,19,8,7,10);est(6,6,6.4,'#c0f6ff',i*.3);est(6,6,4,'#ffffff',i*.3)})}
]};
/* ---------- lavadero: las nubes llegan grises, se friegan, se cuelgan al fresco de la torre y se planchan ---------- */
const NB='#e4eaf8',NG='#8088b0';
const nube=(x,y,w,c=NB,s=no(c,.26))=>{const h=w*.52;R(x-w*.34,y-h*.4,w*.7,h*.4,s);for(const [a,b,k] of [[-.27,.46,1],[.06,.4,.8],[.24,.28,.52],[-.5,.36,.62],[-.16,.36,.55]]){const X=x+w*a,m=w*b,n=h*k;EB(X,y-n,m,n,s);EB(X,y-n,m-1,n*.84,c);EB(X+m*.18,y-n+1,m*.4,n*.3,lt(c,.6))}};
const doblada=(x,y,w,h,c)=>{EB(x,y-h,w,h,no(c,.2));R(x+2,y-h,w-4,h-1,c);EB(x,y-h,6,h-1,c);R(x+3,y-h,w-7,1,lt(c,.5));R(x+3,y-h/2,w-5,1,no(c,.25))}; // nube planchada y doblada
const azul=(x,y,w,h)=>{const c='#4a7690';R(x,y,w,h,no(c,.42));for(let j=0;j*7<h;j++)for(let i=0;i*7<w;i++){const q=hs(i+x,j),k=q>.93?no(VA,.3):q>.6?lt(c,.08):q<.2?no(c,.16):c;R(x+i*7,y+j*7,min(6,w-i*7),min(6,h-j*7),k);if(q>.5)P(x+i*7+1,y+j*7+1,lt(k,.3))}R(x,y-3,w,3,PL);R(x,y-3,w,1,LU)};
CAS.esc.lavadero={w:420,perfil:[[112,24,40,4],[268,-24,40,4]],
fondo(w){const Y=-24;
 muro(0,-116,146,118,no(PZ,.14),10);azul(0,-46,150,47);azul(110,-68,40,46);
 muro(140,-152,150,154,no(PZ,.2),10,4);muro(286,-122,w-286,124,no(PZ,.14),10,8);azul(280,-54,w-280,55);
 cornisa(0,-124,142);cornisa(140,-160,150);cornisa(290,-130,w-290);
 // tres arcos abiertos al fresco del hueco
 for(const x of [172,215,258])arco(x,Y-24,32,94,PC,0,9);azul(140,Y-24,150,26);R(140,Y-27,150,4,lt(PC,.25));R(140,Y-24,150,1,no(PC,.4));
 // la caldera de lavar: tanque arriba, fuego abajo y espuma
 halo(48,-8,40,BR,4,'14');R(18,-112,46,22,no('#5a94a0',.1));R(18,-112,46,2,lt('#5a94a0',.3));R(18,-91,46,2,no('#5a94a0',.5));for(const x of [22,59]){R(x,-112,2,22,LA)}R(20,-89,3,8,LB);R(58,-89,3,8,LB);txt('H2O',41,-104,LU,1,.5);
 R(44,-90,5,34,LB);R(44,-90,2,34,LA);R(41,-60,11,4,LA);R(74,-104,5,60,LB);R(64,-104,15,5,LB);R(64,-104,15,2,LA);
 for(const x of [24,64]){R(x,-10,8,10,PC);R(x,-10,8,1,PL)}for(let i=0;i<9;i++)pg(i%2?FG:BR,33+i*3,0,37+i*3,0,35+i*3,-5-hs(i,5)*6);
 const K='#c07a4c';EB(18,-24,60,18,no(K,.2));R(18,-40,60,24,K);R(18,-40,60,2,lt(K,.5));R(21,-38,6,24,lt(K,.2));R(68,-38,10,24,no(K,.3));for(let x=20;x<78;x+=6)P(x,-34,lt(K,.6));R(18,-30,60,2,LA);
 nube(40,-38,44,NB);nube(66,-39,30,'#c8d4f0');nube(54,-46,26,LU);
 cartel(NT('LAVADERO DE NUBES','CLOUD LAUNDRY','LAVANDERIA DE NUVENS'),72,-79,'#1f5260',LU);
 viga(84,-52,26,3);[[86,'#f0a0b8'],[94,VA],[102,FG]].forEach(([x,c])=>{R(x,-57,7,5,no(c,.1));R(x,-57,7,1,lt(c,.4));R(x+2,-55,3,1,no(c,.4))});
 // pila de nubes sucias que esperan turno
 nube(24,-7,26,NG);nube(17,-8,14,'#6a7298');pg(MC,12,-9,35,-9,33,0,14,0);R(12,-9,23,1,lt(MC,.4));R(13,-5,21,1,no(MC,.3));
 // tendido: postes y soga por delante de los arcos
 for(const x of [150,276]){R(x,Y-86,4,86,MD);R(x,Y-86,1,86,lt(MD,.3));R(x-3,Y-88,10,3,MD)}
 tl('#c8b8a0',1,152,Y-82,190,Y-76,214,Y-74,240,Y-76,278,Y-82);
 // planchado: estantes con las nubes dobladas y rotuladas
 R(306,-114,102,56,MD);R(306,-114,102,2,lt(MD,.4));['CIRRO','CÚMULO','NIEBLA'].forEach((s,j)=>{const e=NT(s,['WISPY','PUFFY','FOG'][j],['CIRRO','CÚMULO','NÉVOA'][j]);R(308,-111+j*18,98,15,no(MD,.55));R(308,-96+j*18,98,3,MC);R(308,-96+j*18,98,1,lt(MC,.4));for(let i=0;i<4;i++)for(let k=0;k<2+(hs(i,j)>.5);k++)doblada(311+i*17,-96+j*18-k*4,15,4,j===2?['#a8b0d0','#b8c0dc'][k%2]:[NB,'#d0dcf4',LU][(i+k+j)%3]);R(377,-108+j*18,30,8,LU);txt(e,392.5,-106+j*18,PO,1,.5)});
 // el rodillo de escurrir: entra gorda, sale chata
 R(306,-34,4,34,LB);R(326,-34,4,34,LB);R(304,-36,28,4,LA);R(304,-36,28,1,lt(LA,.5));R(304,-4,28,4,LB);for(const y of [-30,-21]){R(309,y,18,8,LU);R(309,y,18,2,'#ffffff');R(309,y+6,18,2,'#b8bcd0')}rueda(335,-20,6);
 pilar(0,-116,0);pilar(w-12,-122,0);pilar(136,-152,-14,PC,10);pilar(284,-152,-14,PC,10);colg(118,-113,-94,LU,VA,24);colg(296,-120,-104,LU,VA,22);
 // techos: tina con patos, chimenea, tendal de medias y siesta
 for(const [x,h] of [[80,26],[94,18]]){R(x,-124-h,9,h,no(PC,.2));R(x,-124-h,3,h,PC);R(x-2,-126-h,13,4,PC);R(x-2,-126-h,13,1,PL)}barril(30,-124,20,16,MD);R(21,-141,19,2,VA);baranda(300,-130,106);dorm(352,-143,G4);farol(312,-152,LU,VA,20);R(311,-142,3,12,LB);
 velo(180,Y-34,56,34);
},
piso(w,h){piso(w,h,'#6c86a8',h=>{azul(0,18,w,24);
 for(const x of [22,160,204,322,366]){R(x,15,16,5,PO);for(let i=2;i<15;i+=4)R(x+i,16,2,3,PL)}
 // el canal del agua con jabón, con sus vecinos
 R(0,44,w,22,'#2c6a84');R(0,44,w,2,'#a8e8e0');R(0,46,w,3,'#4a9cac');for(let i=0;i<w/7;i++){const x=hs(i,61)*w,y=50+hs(i,62)*14;R(x,y,3+hs(i,63)*8,1,i%3?'#3c8298':'#6ab8c0')}for(let i=0;i<w/6;i++){const x=hs(i,64)*w,r=2+hs(i,65)*4;EB(x,45-r,r+1,r,i%3?LU:'#c8ecec')}
 R(0,66,w,3,PL);
 for(const [x,c] of [[40,FG],[56,'#ffe8a0'],[198,FG],[336,FG]]){EB(x,38,12,8,c);EB(x-4,33,8,8,c);pg(c,x+9,41,x+15,36,x+12,44);R(x-7,37,4,2,BR);P(x-2,36,INK);EB(x+4,40,6,4,no(c,.15))}
 for(const [x,c] of [[84,BR],[238,RJ],[380,BR],[296,VA]]){EB(x,54,12,6,c);pg(c,x+10,57,x+16,53,x+16,61);P(x+3,56,INK);R(x+5,55,1,4,lt(c,.4))}
 cueva(70,75,48,22,(x,y)=>{doblada(x-20,y,18,5,NB);doblada(x-20,y-5,18,5,'#c0ccec');raton(x+6,y,-1,'#c0b4cc',{t:VA});frasco(x+18,y,VA,9,7)},VA);
 cueva(216,75,48,22,(x,y)=>{doblada(x-15,y,30,5,NB);dorm(x+1,y-4,G4)},VA);
 cueva(346,75,48,22,(x,y)=>{tl(LU,1,x-23,y-14,x-4,y-12,x+23,y-14);for(const [q,c] of [[-17,RJ],[-8,VA],[1,FG]]){R(x+q,y-13,3,6,c);R(x+q-2,y-8,5,2,c);P(x+q+1,y-13,MC)}raton(x+15,y,-1,'#c8a890',{t:LU})},VA)},'#4a5e80')},
vivo(w,t){const n=fl(t*2.4),Y=-24,a=n%2,e=n%3;
 // la lavandera friega un nubarrón: de gris a blanco
 pon('lav'+a,94,0,54,34,()=>{barril(8,0,24,12,MC);R(-3,-12,22,2,'#a8e8e0');pg(PL,1,-10,7,-24,13,-22,9,-9);for(let i=0;i<4;i++)L(3+i*1.5,-12-i*3,8+i*1.3,-11-i*3,PC,1);mago(-13,0,{t:'#b06a7a',a:LU,s:'#8a4a68',p:SKINS[3],largo:1,br:[[4,a?1:5],[7,a?0:4]]});nube(6+a*2,-13-a*4,20,a?'#a8b0d0':NG);for(let i=0;i<4;i++)EB(-4+i*6+a*2,-14-hs(i,a)*8,3,3,'#ffffff')});
 for(let i=0;i<4;i++){const u=(t*.22+i*.25)%1,x=30+i*13+sin(t*1.5+i*2)*4;const y=-52-u*40;R(x,y,3,3,'#d8f8f890');P(x,y,'#ffffff')}
 // nubes colgadas que se mecen
 const s=[0,1,2,1][fl(t*1.8)%4];pon('ten'+s,214,Y-52,136,44,()=>{[[-46,26,NB,-25],[-14,22,'#ffd8c8',-22],[16,28,LU,-22],[46,22,NG,-24]].forEach(([x,w,c,y],i)=>{const q=(i%2?s:2-s)-1;nube(x+q,y+w*.36+2,w,c);for(const k of [-w*.22,w*.2]){R(x+k,y-1,2,5,MC);P(x+k,y-1,FG)}})});
 // la gris gotea en el balde; el michi en la escalera la vigila
 for(let i=0;i<5;i++){const u=(t*.9+i*.37)%1;R(253+i*4,Y-64+u*52,1,3,'#8ac8f0')}
 pon('bal',261,Y,18,14,()=>{pg(PL,-8,-11,8,-11,6,0,-6,0);R(-8,-11,16,2,VA);R(-7,-7,14,1,PC)});
 const z=fl(t*1.3)%2;pon('esc'+z,164,Y,36,76,()=>{for(const [x0,x1] of [[-9,-3],[9,3]])L(x0,-1,x1,-40,MC,2);for(let i=0;i<5;i++)R(-7+i,-7-i*8,15-i*2,2,lt(MC,.2));michi(0,-40,{c:G0,a:VA,d:1,br:[[-8,14],[9,z?-2:1]]})});
 // plancha a mano: aplasta el copo, y el ayudante dobla
 const q=[0,1,2,1][fl(t*2)%4];pon('pla'+q,372,0,68,40,()=>{mago(2,0,{t:'#5a7ab0',a:FG,s:'#38508a',p:SKINS[0],barba:'#d8dcec',d:-1,br:[[-4-q*2,5],[-1,6]]});R(-24,-14,46,4,MC);R(-24,-15,46,2,LU);for(const x of [-20,16]){L(x,-10,x+(x<0?8:-8),-1,MD,2)}nube(-14,-15,18-q*2,NB);R(-8,-17,20,2,NB);pg(LA,-10-q*2,-15,-1-q*2,-15,-2-q*2,-20,-6-q*2,-20);R(-7-q*2,-22,6,2,MD)});
 pon('ayu'+a,404-4,0,30,30,()=>{michi(0,0,{c:G3,a:RJ,d:-1,br:[[-8,9+a],[4,9+a]]});doblada(-13,-9+a,16,5,NB)});
 for(let i=0;i<3;i++){const u=(t*.5+i/3)%1;EB(362-q*2-u*4+i*3,-24-u*22,3+u*4,3+u*3,u<.6?'#f0f4ff90':'#f0f4ff40')}
 // sale chata del rodillo
 pon('rod'+a,316,-22,30,16,()=>{nube(-9,3,12+a,NB);R(6,0,8+a*2,2,NB)});pon('pat'+a,31,-140,22,14,()=>{for(const x of [-4,5]){const y=x>0?a:1-a;EB(x-3,-7+y,8,6,FG);EB(x-5,-10+y,5,5,FG);R(x-7,-8+y,2,1,BR);P(x-4,-9+y,INK)}});
},
piezas:[{x:184,f:()=>S(50,31,()=>{ // canasto con una nube recién seca: rebota
 pg('#d8904a',3,13,47,13,43,31,7,31);for(let j=0;j<4;j++)for(let i=0;i<10;i++)if((i+j)%2)R(6+i*4,15+j*4,3,3,'#a85f38');R(1,12,48,4,'#f0b060');R(1,12,48,1,CREAM);for(const x of [0,45]){R(x,15,5,3,'#6ad0b8')}
 for(const [x,y,a,b] of [[0,4,18,10],[10,1,18,13],[24,1,18,13],[34,4,16,10]])EB(x,y,a,b,'#d0dcff');for(const [x,y,a,b] of [[1,3,16,8],[11,0,16,10],[25,0,15,10],[35,3,14,8]])EB(x,y,a,b,'#ffffff');R(7,2,36,2,'#ffffff');R(8,1,34,1,CREAM);R(14,8,22,2,'#a8bcf0');pg('#6ad0b8',22,24,28,24,25,20);pg('#6ad0b8',22,24,28,24,25,28)}),pl:[[2,48,29,'b']]}],
obst:[
 {b:'cp',x:68,f:i=>S(26,i?26:16,()=>{ // plancha de vapor encantada: abajo aplasta, arriba espera
  const y=i?10:0;if(i){for(const x of [10,17])R(x,6,1,5,'#ffcf42');for(const [x,v,a,b] of [[4,3,8,5],[8,0,9,8],[14,2,9,6]]){EB(x,v,a,b,'#a8bcf0');EB(x,v,a-1,b-2,'#ffffff')}}
  R(8,y,14,3,'#f0b060');R(8,y,14,1,CREAM);R(10,y+3,2,4,'#a87038');R(19,y+3,2,4,'#a87038');pg('#e8483a',0,y+13,9,y+6,23,y+6,26,y+13);R(9,y+6,14,1,'#ff9a80');R(0,y+12,26,3,'#d8e0f8');R(0,y+12,26,1,'#ffffff');estrella(15.5,y+9,3,FG);i?[2,8,14,20].forEach(x=>pg('#ffffff',x,25,x+4,25,x+2,27)):(R(0,15,26,1,'#ff9a4a'))})},
 {b:'hp',n:2,v:24,bh:15,per:.85,fps:4,hb:[16,12],x:248,f:i=>S(22,18,()=>{ // nubarrón que se escapó y va regando
  for(const x of i?[4,11,17]:[6,12,16])R(x,13+i,2,4,'#5ac8ff');EB(0,5,11,9,'#5a62b0');EB(4,0,12,13,'#5a62b0');EB(11,3,11,10,'#5a62b0');R(4,8,14,6,'#5a62b0');EB(5,1,8,6,'#8c96e0');EB(1,6,6,4,'#8c96e0');R(5,7,2,3,CREAM);R(10,7,2,3,CREAM);P(5,9,INK);P(10,9,INK);L(4,5,6,6,INK,1);L(10,6,12,5,INK,1)})},
 {b:'rl',n:8,v:34,fps:10,x:340,f:i=>memo('jabon',()=>giro(7,(u,v,rr)=>rr>38?'#ff7ab0':abs(u)<1.5&&abs(v)<5||abs(v)<1.5&&abs(u)<5?CREAM:u>0===v>0?'#ff9ac8':'#6ad0b8'))[i]} // jabón redondo
]};
/* ---------- mapas: la sala donde se decide qué estrella va en cada lugar, con la esfera armilar en el centro ---------- */
const libros=(x,y,w,h,s=0)=>{for(let i=0,a=0;;i++){const b=2+fl(hs(i,x+y+s)*3);if(a+b>w)break;const q=hs(i,y-x+s),k=h-2-fl(hs(i,s+3)*4),c=no(['#a8584c','#4a8a8c','#c89a4c','#5a6cae','#b8a890','#6a5478'][fl(q*6)],.2);if(q<.07){a+=b;continue}R(x+a,y-k,b,k,c);R(x+a,y-k,1,k,lt(c,.22));if(b>2)R(x+a+1,y-k+2,b-1,1,FG);a+=b}};
const rollos=(x,y,w,h)=>{for(let j=0;j*5<h-3;j++)for(let i=0;i*5+5<=w;i++){const c=hs(i+x,j+y)>.75?VA:LU;EB(x+i*5+(j%2)*2-(i*5+7>w?2:0),y-5-j*5,5,5,mix(c,'#6c4c54',.34));P(x+i*5+2+(j%2)*2-(i*5+7>w?2:0),y-3-j*5,LB)}};
const MA='#6c4c54',MO=no('#6c4c54',.58);
const estante=(x,top,w,bot,al,s)=>{R(x,top,w,bot-top,MA);R(x,top,w,2,lt(MA,.35));R(x,top,2,bot-top,lt(MA,.18));R(x+w-2,top,2,bot-top,no(MA,.4));for(let y=top+al+2,j=0;y<=bot;y+=al,j++){R(x+3,y-al+2,w-6,al-4,MO);hs(j,s)>.74?rollos(x+4,y-2,w-8,al-5):libros(x+4,y-2,w-8,al-3,s+j);R(x+2,y-2,w-4,2,lt(MA,.2));R(x+2,y,w-4,1,no(MA,.5))}};
CAS.esc.mapas={w:420,perfil:[[228,32,54,4]],cruce:{t:'sube',n:3,f:w=>losa(w,18,'#5c6a9c',VA,w=>{const l=[[w*.24,10],[w*.4,7],[w*.56,10],[w*.72,7]];tl(PL,1,...l.flat());for(const [x,y] of l)R(x-1,y-1,2,2,CREAM)})},
fondo(w){const Y=-32,cx=158;
 muro(0,-146,232,148,no(PZ,.16),10,1);muro(228,-154,w-228,156,no(PZ,.22),10,6);cornisa(0,-150,232);cornisa(230,-162,w-230);
 // rosetón abierto al cielo de la torre, con tracería
 vacio(()=>EB(cx-46,-122,92,92,'#000'));for(let i=0;i<24;i++){const a=i*PI/12,b=a+PI/12-.03,q=i%6===0?lt(PC,.3):i%2?PC:lt(PC,.1);pg(q,cx+cos(a)*45,-76+sin(a)*45,cx+cos(a)*52,-76+sin(a)*52,cx+cos(b)*52,-76+sin(b)*52,cx+cos(b)*45,-76+sin(b)*45)}
 for(let i=0;i<8;i++){const a=i*PI/4;L(cx+cos(a)*36,-76+sin(a)*36,cx+cos(a)*45,-76+sin(a)*45,PO,2)}for(let i=0;i<90;i++){const a=i*PI/45;R(cx+cos(a)*36,-76+sin(a)*36,2,2,i%11?PO:LA)}
 // biblioteca alta con escalera corrediza
 estante(12,-128,84,0,21,3);R(12,-133,84,5,lt(MA,.12));R(12,-133,84,1,lt(MA,.5));for(const x of [16,51,86]){EB(x,-139,7,7,LA);P(x+2,-138,BL)}R(12,-112,86,2,LA);R(12,-112,86,1,lt(LA,.4));R(52,-128,2,128,lt(MA,.12));
 L(36,-114,30,-2,LA,2);L(48,-114,42,-2,LA,2);for(let y=-108,i=0;y<-6;y+=8,i++)R(36-i*.45,y,12,2,lt(LA,.2));
 // pedestal de la esfera
 pg(LB,cx-17,0,cx+18,0,cx+12,-7,cx-11,-7);R(cx-17,-3,35,3,LA);R(cx-17,-3,35,1,lt(LA,.5));R(cx-3,-34,7,28,LA);R(cx-3,-34,2,28,lt(LA,.4));R(cx-6,-22,13,3,lt(LA,.2));EB(cx-6,-16,13,8,LB);for(const d of [-1,1]){tl(LA,2,cx,-33,cx+d*18,-40,cx+d*30,-54,cx+d*33,-66)}
 halo(cx,-72,50,FG,4,'10');
 // catalejo en el piso, tarros de rollos y la mesa de los cartógrafos
 R(196,-15,32,3,MC);R(196,-15,32,1,lt(MC,.5));for(const x of [199,222])R(x,-12,3,12,MD);R(200,-17,22,2,LU);tl(PC,1,202,-17,208,-17);
 barril(106,0,13,15,LB);for(const [x,h] of [[101,8],[105,12],[109,9]]){R(x-1,-15-h,4,h,'#d8c498');R(x+2,-15-h,1,h,'#a8906a');EB(x-1,-17-h,4,3,LU);P(x,-16-h,LB);R(x-1,-10-h/2,4,1,h>10?VA:RJ)}
 cartel(NT('MAPAS DEL CIELO','MAPS OF THE SKY','MAPAS DAS ESTRELAS'),cx,-142,'#26305c',FG);
 pilar(222,-146,-2,PC,10);
 // gran carta mural con las figuras que inventó el gremio: gato, pez, tetera, sombrero y llave
 const mx=286,my=-140;R(mx-3,my-3,110,72,LB);R(mx-3,my-3,110,2,lt(LA,.4));R(mx-1,my-1,106,68,LA);R(mx,my,104,66,'#1c2654');for(const r of [58,42,24])for(let i=0;i<70;i++){const a=i*PI/35,x=mx+52+cos(a)*r,y=my+33+sin(a)*r*.62;if(x>mx&&x<mx+104&&y>my&&y<my+66)P(x,y,'#40509a')}for(let i=0;i<60;i++)P(mx+2+hs(i,71)*100,my+2+hs(i,72)*62,i%4?'#6a7cc0':LU);
 const fig=(c,...l)=>{const m=l.map((v,i)=>i%2?my+v:mx+v);tl(c,1,...m);for(let i=0;i<m.length;i+=2){R(m[i]-1,m[i+1]-1,2,2,LU)}};
 fig(VA,10,26,10,12,16,18,24,18,30,12,30,26,20,33,10,26);P(mx+16,my+24,FG);P(mx+24,my+24,FG);fig(FG,42,16,52,9,64,14,72,8,72,22,64,16,52,22,42,16);fig('#ff9a7a',48,42,70,42,74,54,44,54,48,42);fig('#ff9a7a',72,46,82,40);fig(LA,84,30,92,10,98,30,79,30,102,30);fig(PL,12,52,18,46,24,52,18,58,12,52);fig(PL,24,52,38,52,38,57);
 R(mx+82,my+48,18,14,LU);txt('N',mx+89,my+50,RJ);pg(RJ,mx+91,my+56,mx+94,my+61,mx+88,my+61);
 for(const x of [mx+4,mx+98]){R(x,-154,1,12,'#8a90b4')}
 estante(284,Y-42,60,Y,21,9);estante(388,Y-42,20,Y,21,5);R(282,Y-44,64,3,lt(MA,.3));R(386,Y-44,22,3,lt(MA,.3));
 // ventanita con plomada y tablón de la escalera
 R(240,-108,30,38,MD);R(240,-108,30,1,lt(MD,.4));[[243,-105,LU,VA],[256,-103,'#ffe0a8',RJ],[244,-88,'#d8e4f8',LA],[257,-87,LU,'#5a7ac0']].forEach(([x,y,c,k],i)=>{R(x,y,11,13,c);est(x+5,y+5,3+i%2,k);R(x+2,y+10,7,1,PC);P(x+5,y,RJ)});
 pilar(0,-146,0);pilar(w-12,-154,Y);colg(108,-142,-120,FG,BR,24);colg(209,-142,-112,FG,BR,24);colg(250,-152,-134,FG,BR,20);
 // en la cornisa: búhos bibliotecarios
 buho(276,-162,'#a88a78');buho(290,-162,'#c8b8a8',1);R(318,-166,22,4,RJ);R(320,-170,18,4,'#4a8a8c');R(319,-173,20,3,LU);
 velo(296,Y-54,58,54);
},
piso(w,h){piso(w,h,'#8a6a68',h=>{
 // archivo bajo el piso: casilleros de rollos y cajoncitos
 for(let x=14,i=0;x<w-40;x+=44,i++){if(x+40>226&&x<284)continue;R(x,17,40,26,MA);R(x,17,40,1,lt(MA,.4));R(x+2,19,36,22,MO);if(i%3===1){for(let j=0;j<3;j++)for(let k=0;k<3;k++){R(x+3+k*12,20+j*7,11,6,MC);R(x+3+k*12,20+j*7,11,1,lt(MC,.3));P(x+8+k*12,23+j*7,FG)}}else if(i%3===2){halo(x+20,32,14,BR,3,'20');raton(x+13,41,1,'#c0b4cc',{t:VA});R(x+20,33,14,1,LU);R(x+21,34,12,7,MD);frasco(x+31,33,FG,7,5)}else rollos(x+3,41,35,21)}
 R(0,46,w,4,LB);R(0,46,w,1,LA);
 cueva(40,56,74,23,(x,y)=>{R(x-34,y-8,26,8,'#5a7ac0');R(x-34,y-8,26,2,LU);R(x-36,y-12,3,12,MD);R(x-9,y-9,3,9,MD);buho(x-26,y-8,'#c8a890',1);R(x+4,y-7,16,2,MC);R(x+6,y-5,2,5,MD);R(x+16,y-5,2,5,MD);frasco(x+12,y-7,FG,8,6);raton(x+28,y,-1,'#a89cb8',{s:RJ})});
 cueva(156,56,54,23,(x,y)=>{libros(x-24,y,24,15,4);raton(x+8,y,-1,'#c0b4cc');R(x+16,y-6,9,6,LU);R(x+16,y-6,9,1,RJ)});
 cueva(306,56,80,23,(x,y)=>{R(x-36,y-14,34,14,'#1c2654');for(let i=0;i<8;i++)P(x-34+hs(i,8)*30,y-12+hs(i,9)*10,BL);tl(VA,1,x-30,y-5,x-24,y-10,x-16,y-6,x-8,y-10);raton(x+4,y,-1,'#b8b0c8',{t:RJ});raton(x+18,y,-1,'#a89cb8',{t:VA});raton(x+31,y,-1,'#c8a890',{t:FG})})},'#5a5478')},
vivo(w,t){const Y=-32,cx=158;
 // la esfera armilar gira despacio: ocho poses
 const k=fl(t*2.6)%8;pon('arm'+k,cx+1,-34,84,78,()=>{const cy=-38,aro=(rx,ry,gi,c,gr)=>{let p=null;for(let i=0;i<=44;i++){const a=i*PI/22,x=cos(a)*rx,y=sin(a)*ry,X=x*cos(gi)-y*sin(gi),V=cy+x*sin(gi)+y*cos(gi);if(p)L(p[0],p[1],X,V,sin(a)<0?no(c,.4):c,gr);p=[X,V]}};
  const f=k*PI/8;aro(33,33,0,LA,2);aro(32,32*abs(cos(f))+1,PI/2-.4,lt(LA,.25),1);aro(32,32*abs(sin(f))+1,PI/2-.4,'#c88a4a',1);aro(32,9,-.4,'#e8c070',2);aro(27,7,.5,VA,1);L(-15,cy-31,15,cy+31,LB,1);
  EB(-8,cy-8,17,17,'#3a68a8');EB(-7,cy-7,13,12,'#5a90c8');pg('#6ab88a',-5+k%4,cy-5,2+k%4,cy-4,0+k%4,cy+2,-4+k%4,cy);R(-3,cy+4,6,2,'#6ab88a');
  for(let i=0;i<3;i++){const a=f*2*(i%2?1:1)+i*2.1,x=cos(a)*27,y=sin(a)*7,X=x*cos(.5)-y*sin(.5),V=cy+x*sin(.5)+y*cos(.5);i===1?EB(X-3,V-3,7,7,LU):estrella(X,V,4,i?BR:FG)}EB(-2,cy-36,5,5,LA)});
 // la bibliotecaria en la escalera, el michi que traza y la que mide
 const a=fl(t*1.3)%2;pon('bib'+a,42,-68,40,36,()=>{mago(0,0,{t:'#3f8a86',s:'#2c6a70',p:SKINS[1],pelo:'#d8d0dc',largo:1,gaf:1,br:[[-4,3],[8,a?-1:2]]});R(11,-16-(a?3:0),4,7,RJ);R(11,-16-(a?3:0),1,7,LU)});
 pon('tra'+a,212,0,54,34,()=>{michi(16,0,{c:G0,a:'#5a7ac0',d:-1,gaf:1,br:[[-8-a*2,4],[4,13]]});R(4-a*2,-22,1,6,LU);P(4-a*2,-17,INK)});
 pon('com'+a,188,0,34,34,()=>{mago(0,0,{t:'#8a5a7a',a:LU,s:'#6a3e64',p:SKINS[4],pelo:'#e0a050',largo:1,br:[[2,6],[8,4]]});L(12,-20,9+a,-14,LA,1);L(12,-20,14-a,-14,LA,1)});
 // en la escalera de tijera, clava una estrella más en la carta
 const p=fl(t*1.5)%3;pon('cla'+p,368,Y,40,72,()=>{for(const [x0,x1] of [[-10,-4],[10,4]])L(x0,-1,x1,-32,MC,2);for(let i=0;i<4;i++)R(-8+i*1.5,-7-i*8,17-i*3,2,lt(MC,.2));mago(0,-33,{t:'#5a78b8',a:FG,s:'#38508a',p:SKINS[3],barba:'#e8e4ec',d:-1,br:[[-7,p===1?-4:-1],[3,6]]});estrella(-10,-33-(p===1?18:15),4,p===2?'#ffffff':FG)});
 // titilan las figuras de la carta
 for(let i=0;i<6;i++)if((fl(t*2)+i)%3===0){const [x,y]=[[296,-128],[316,-128],[358,-132],[338,-131],[378,-130],[334,-98]][i];R(x-2,y,5,1,'#ffffff');R(x,y-2,1,5,'#ffffff')}
 pon('bu'+a,304,-162,14,14,()=>buho(0,0,'#8a7a98',a));
},
piezas:[{x:298,f:()=>S(54,54,()=>{ // cajonera de cartas con atlas arriba
 const C='#c87a48';R(0,24,54,4,'#f0b060');R(0,24,54,1,CREAM);R(0,27,54,1,'#8a4830');R(2,28,50,24,C);R(2,28,2,24,lt(C,.3));R(49,28,3,24,dk(C,.3));for(let j=0;j<3;j++)for(let i=0;i<2;i++){const x=6+i*22,y=30+j*7;R(x,y,20,6,dk(C,.18));R(x,y,20,1,lt(C,.35));R(x+6,y+2,8,3,CREAM);R(x+8,y+3,4,1,'#8a4830')}R(3,52,6,2,'#5a3a48');R(45,52,6,2,'#5a3a48');
 [[2,17,34,7,'#e8504a'],[5,10,30,7,'#2fa8a0'],[1,3,36,7,'#4a78d8']].forEach(([x,y,a,h,c])=>{R(x,y,a,h,c);R(x,y,a,1,lt(c,.4));R(x+a-3,y+1,3,h-2,CREAM);R(x+3,y+3,6,2,FG);R(x,y+h-1,a,1,dk(c,.3))});R(0,1,38,3,'#4a78d8');R(0,1,38,1,CREAM);R(42,16,8,8,'#ffcf42');R(43,17,6,6,CREAM);R(41,15,10,1,'#a87038');R(44,12,4,3,'#a87038')}),pl:[[0,54,30],[0,38,53]]}],
obst:[
 {b:'st',x:66,f:()=>S(17,16,()=>{ // tintero volcado de azul estrellado, con su pluma
  L(9,8,15,0,'#ffffff',2);L(12,6,16,1,'#ff9ab0',1);pg('#e8f0ff',2,8,13,8,16,14,0,14);R(4,5,7,3,'#ffcf42');R(4,5,7,1,CREAM);pg('#2f6ae0',2,10,14,10,15,13,1,13);R(4,11,2,1,CREAM);R(9,12,2,1,CREAM);R(0,14,17,2,'#2f6ae0');R(2,14,5,1,'#8ab8ff')})},
 {b:'rl',n:8,v:34,fps:10,x:236,f:i=>memo('celeste',()=>giro(7,(u,v,rr)=>rr>40?'#ffcf42':abs(u+v*.4)<.8?'#ffcf42':(u===3&&v===-3)||(abs(u-3)+abs(v+3)<2)?CREAM:(u===-4&&v===2)||(u===-3&&v===-3)||(u===4&&v===3)?CREAM:u+v*.4>0?'#2f7ae8':'#1fa8b0'))[i]}, // globo celeste
 {b:'fl',n:2,v:54,fps:6,y:[7,9],amp:1,hb:[15,8],x:384,f:i=>S(23,14,()=>{ // libro que vuela batiendo las tapas
  const y=i?1:8;pg('#e8483a',11,5,0,y,0,y+4,11,11);pg('#e8483a',12,5,23,y,23,y+4,12,11);pg('#fffdf0',11,4,1,y-1,2,y+2,11,9);pg('#fffdf0',12,4,22,y-1,21,y+2,12,9);L(3,y+1,10,6,'#a8b4d8',1);L(20,y+1,13,6,'#a8b4d8',1);R(11,4,2,8,'#ffcf42');R(11,11,1,3,'#6ad0b8')})}
]};
}

/* Castillo Arcano, segunda mitad: lejos (el hueco redondo de la torre), engranajes, vivero, lustre, azotea (final) y cola. */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),rz=Math.sqrt,hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)};
const P0='#343a5c',P1='#4a5378',P2='#6a76a0',P3='#93a0c8',P4='#c4cee6',LA='#d8a24a',LO='#8e6638',LL='#f6d88c',BR='#ff9a4a',LU='#f2f0dc',LS='#c6cbd6',VA='#6ad0b8',VO='#2e7a78',C0='#141a3e',C1='#2c3a78',NE='#1e2448',MA='#8a6248',MO='#5c4444',CR='#fff4d8',RO='#e8604c',AZ='#3f78c8';
const Ka='#ffd060',Ka2='#4a8a84',Kb='#c86454',Kb2='#56628e',Kc='#ffffff',Kd='#5a7a94',Kd2='#a8a4b8',Ke='#b08058',Ke2='#ffe070',Kf='#6673a0',Kf2='#7a88b4',Kg='#8a5c48',Kx='#fff4b8',Ky='#1c5c64',Kz='#a8584c',Kw='#ffe88a',Kv='#e8e0d0',Ku='#1c2244',Kt='#4c5884',Ks='#6a5450'; // colores que se repiten
const EQ=(x,y,d,c)=>EB(x,y,d,d,c),W3=(...a)=>words280(...a);
const DM=(k,f,x,y)=>D(memo(k,f),x,y);
const os=(c,k=.25)=>mix(c,C0,k),cl=(c,k=.25)=>mix(c,'#f0f4ff',k);
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q};
const halo=(x,y,r,c='#ffd88a')=>{for(const k of [1,.68,.4])EQ(x-r*k,y-r*k,r*k*2,c+'1c')};

/* lejos: la torre por dentro. Con av se sube: la pared redonda de enfrente baja, asoma el cielo y al final queda el mar de nubes */
const PW=480,FA=64;
// un gremialista lejano, a media escala
const chico=(x,y,c,h)=>{R(x-1,y-6,3,5,c);R(x-1,y-1,1,1,NE);R(x+1,y-1,1,1,NE);R(x-1,y-9,3,3,'#a8917e');if(h)pg(h,x-2,y-8,x+.5,y-13,x+3,y-8)};
const muro=alto=>draw(PW,alto,()=>{const c='#39436c';
  R(0,14,PW,alto,c);for(let j=0;j*7<alto;j++)for(let i=-1;i<PW/16+1;i++){const x=i*16+(j%2)*8,v=hs((i+30)%30,j);R(x,14+j*7,15,6,v>.8?'#424d78':v<.2?'#323b62':c);if(v>.9)R(x,14+j*7,15,1,Kb2)}
  for(let x=0;x<PW;x+=16){R(x,2,10,12,'#46517c');R(x,2,10,1,P3);R(x+8,3,2,11,P0)}R(0,13,PW,2,Kf);R(0,15,PW,3,P0); // almenas
  for(let k=0,y=20;y<alto;k++,y+=FA){const q=k%4,b=y+FA-8;
    R(0,b,PW,4,Kb2);R(0,b,PW,1,Kf2);R(0,b+4,PW,4,'#2a3158');for(let x=4;x<PW;x+=12)R(x,b+4,5,3,'#424d78');
    for(let i=0;i<8;i++){const x=i*60+30,s=hs(i,k+3);
      if(q===0){EQ(x-13,y+6,26,Kf);R(x-13,y+18,26,b-y-18,Kf);EB(x-11,y+8,22,24,'#22305e');R(x-11,y+19,22,b-y-21,'#22305e');for(let n=0;n<5;n++)P(x-9+hs(n,i+k)*18,y+13+hs(n,i+9)*26,'#c8d4f0');R(x,y+8,1,b-y-9,Kb2);R(x-11,y+20,22,1,Kb2);R(x-14,b-3,28,2,Kf2);if(i%3===1)chico(x+4,b-3,['#8a5a58',Ka2][i&1],'#5c6ca0')} // ventanales
      else if(q===1){EB(x-17,y+12,34,26,'#262d54');R(x-17,y+25,34,b-y-25,'#262d54');const l=s>.45;if(l){EB(x-13,y+16,26,24,Kg);R(x-13,y+28,26,b-y-28,Kg);R(x-9,y+24,18,b-y-24,'#c8824c')}R(x-27,y+14,6,b-y-14,'#46517c');R(x-28,y+12,8,3,Kf2);if(l)chico(x-3+s*8,b-2,i%2?'#4a7a8c':'#74504e',i%3?0:'#3c4670');for(let n=-24;n<30;n+=6){R(x+n,b-9,2,8,'#5a6694')}R(x-30,b-10,60,2,Kf2)} // galería
      else if(q===2){if(i%2){R(x-24,y+10,48,3,Ks);L(x-20,y+22,x-20,y+12,Ks,2);L(x+18,y+22,x+18,y+12,Ks,2);EQ(x-6,y+12,12,MA);EQ(x-3,y+15,6,'#3a3a5a');L(x-6,y+18,x-6,b-14,'#9a8a78');L(x+5,y+18,x+5,b-20,'#9a8a78');R(x-11,b-15,11,10,'#7a5a48');R(x-11,b-15,11,1,'#a8825c');R(x-6,b-15,1,10,'#5c4444');EB(x+2,b-21,8,7,'#6c7aa4')}else{R(x-14,y+14,28,b-y-20,'#2a3158');for(let r=0;r<3;r++){R(x-14,y+22+r*10,28,1,'#7a5a48');for(let n=0;n<8;n++){const h=4+hs(n,r+i)*4;R(x-13+n*3.3,y+22+r*10-h,2,h,[Kd,'#8a5c50','#4c8480','#a08058'][fl(hs(n,r+k+i)*4)])}}}} // poleas y estantes
      else{EQ(x-9,y+10,18,Kf2);EQ(x-7,y+12,14,s>.5?'#d89a58':'#22305e');R(x,y+12,1,14,Kb2);R(x-7,y+19,14,1,Kb2);if(i%2)for(let n=0;n<16;n++){R(x-30+n*4,b-3-n*3,5,2,Kf);R(x-30+n*4,b-1-n*3,5,5,'#2a3158')}else{R(x+17,y+18,2,8,Ks);EQ(x+14,y+24,8,'#d8964c');EQ(x+16,y+26,4,'#ffd48a')}}
    }}
});
const cielo=()=>draw(W,H,()=>{GRAD(0,0,W,H*.9,[C0,'#1b2350',C1,'#3f5a9c','#5a86b4'],15);R(0,H*.9,W,H,'#5a86b4');
  for(let i=0;i<W*H/600;i++){const x=hs(i,1)*W,y=hs(i,2)*H*.7;P(x,y,i%4?'#6a7cb0':'#a8b8dc');if(i%40===7){R(x-1,y,3,1,'#7e90c4');R(x,y-1,1,3,'#7e90c4')}}
  if(H>W)for(let k=0;k<4;k++){const x=[-.1,.52,.12,.6][k]*W,y=[.07,.16,.27,.36][k]*H,w=W*[.5,.6,.42,.5][k];for(let i=0;i<5;i++)EB(x+w*i*.16,y-hs(i,k+60)*7,w*.36,6+hs(i,k+61)*7,'#4c64a8'+'30');R(x+4,y+6,w-4,2,'#8aa4dc38');R(x+w*.2,y+9,w*.7,1,'#8aa4dc28')}});
// las que se prenden: racimos, y la constelación del michi
const prende=n=>draw(W,H,()=>{for(let i=0;i<W*H/(n?1500:1100);i++){const x=hs(i,5+n)*W,y=hs(i,8+n)**1.3*H*.62;P(x,y,LU);if(i%7===0){R(x-1,y,3,1,'#dce8ff');R(x,y-1,1,3,'#dce8ff');P(x,y,Kc)}if(i%23===3){R(x-2,y,5,1,'#b8ccf4');R(x,y-2,1,5,'#b8ccf4');R(x-1,y-1,3,3,Kc)}}
  if(n){const ox=rd(W*.2),oy=rd(H>W?H*.26:26),q=[[0,18],[2,2],[9,9],[18,9],[25,2],[27,18],[20,28],[7,28]];q.forEach((a,i)=>{const b=q[(i+1)%8];L(ox+a[0],oy+a[1],ox+b[0],oy+b[1],'#7a94d470')});for(const [x,y] of [...q,[9,17],[18,17]]){R(ox+x-1,oy+y,3,1,Kx);R(ox+x,oy+y-1,1,3,Kx)}}
  else for(let i=0;i<W;i++)for(let k=0;k<3;k++){const y=H*.3-i*.16+(hs(i,k+20)+hs(i,k+30)-1)*26;if(hs(i,k+40)>.45)P(i,y,'#8aa4dc50')}});
const NW=560,mar=q=>draw(NW,190,()=>{const f=q?['#7ea4cc','#94b8d8','#a8c8e2','#bcd6ea','#cfe2f0','#dfeaf4']:['#4e6ea6','#466298','#3e568a','#364a7c','#303f6e','#2a3662'],r=q?LU:'#6e8cc0';
  for(let j=0;j<6;j++){const y=6+j*j*3.4+j*7,n=16-j*2;if(j===1){for(const [x,h] of [[96,20],[108,30],[116,16],[388,22]]){R(x,y-h+8,7,h,q?'#5a78a8':'#34487c');pg(q?'#4a6698':'#2c3c6c',x-2,y-h+8,x+3.5,y-h-6,x+9,y-h+8);P(x+3,y-h+12,'#ffd488')}}
    const l=[];for(let i=0;i<n;i++){const p=NW/n;l.push([i*p+hs(i,j)*p*.6,y+hs(i,j+7)*8,p*(.9+hs(i,j+3)*.5),(10+j*4)*(.8+hs(i,j+5)*.5)])}
    for(const k of [0,1,2])for(const d of [-NW,0,NW])for(const [x,Y,a,b] of l){if(k===0)EB(x+d,Y,a,b*2,r);else if(k===1)EB(x+d+1,Y+2,a,b*2,cl(f[j],.16));else EB(x+d+4,Y+5,a,b*2,f[j])}
    R(0,y+16+j*3,NW,190,f[j]);for(let i=0;i<9;i++){const x=hs(i,j+50)*NW,w=16+hs(i,j+51)*30;for(const d of [-NW,0])R(x+d,y+19+j*3+hs(i,j+52)*12,w,1,cl(f[j],.18))}}
});
// la luna del gremio: mares, cráteres y brillo; k = cuánto está lustrada
const luna=(r,k=1)=>draw(r*2+1,r*2+1,()=>{const n=r*2+1,cr=[[-.4,-.38,.24],[.3,-.5,.13],[.42,.1,.27],[-.2,.3,.17],[-.62,.12,.11],[.08,.66,.14],[.02,-.12,.1],[.66,-.3,.08],[-.42,.62,.1]];
  EQ(0,0,n,(i,j)=>{const x=(i-r)/r,y=(j-r)/r,l=hypot(x+.32,y+.38);let c=l<.5?'#fffef0':l<.98?LU:l<1.22?'#dcdfdc':'#b8c2d0';
    if(sin(x*4.1+1.3)*cos(y*3.7+x*2)>.42)c=mix(c,'#aab6cc',.5);
    for(const [a,b,q] of cr){const d=hypot(x-a,y-b);if(d<q){const s=(x-a)+(y-b);c=d>q*.78?(s>0?'#fffef4':'#9ca8c0'):s<-q*.3?'#a4b0c6':'#c0c8d2'}}
    if(k<1&&x+y*.4>k*2-1+.08*sin(y*17))c=mix(c,'#6c7488',.55);return c})});
let va=0,uu=-1e9,tt=0,lu=0;
CAS.lejos=(F,u,av)=>{const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t; // que la luz no salte
  const id=W+'x'+H,alto=H>W,sube=clamp(va/.84,0,1),y0=rd(-170-(alto?20:0)+(F+214+(alto?20:0))*sube**1.15),hz=F-(alto?64:52);
  const e1=clamp((va-.62)/.2,0,1),e2=clamp((va-.8)/.17,0,1),mk0=(k,f)=>memo(k+id,f);
  D(mk0('ci',cielo),0,0);for(const [k,a] of [[0,e1],[1,e2]]){const s=mk0('es'+k,()=>prende(k));if(a>0){g.globalAlpha=a;D(s,0,0);g.globalAlpha=1}}
  lu=va<.999?0:dt>0&&dt<.3?min(1,lu+dt*.45):1;const R0=alto?30:26,ln=mk0('lu',()=>draw(120,120,()=>{for(const [r,c] of [[58,'14'],[46,'1c'],[37,'26']])EQ(60-r,60-r,r*2,'#cfe0ff'+c);D(luna(R0),60-R0,60-R0)}));
  if(lu>0)D(ln,W*.58-60,hz+20-lu*(alto?170:86)-60); // recién suelta, la luna se despega de las nubes
  const a=mk0('m0',()=>mar(0)),b=mk0('m1',()=>mar(1)),ox=((rd(u*.06+t*1.2)%NW)+NW)%NW;
  if(y0<F+60||alto||va>.3){for(let x=-ox;x<W;x+=NW)D(a,x,hz);if(e2>0){g.globalAlpha=e2;for(let x=-ox;x<W;x+=NW)D(b,x,hz);g.globalAlpha=1}R(0,hz+189,W,H,mix('#2a3662','#dfeaf4',rd(e2*8)/8))}
  const al=H+250,m=mk0('mu',()=>muro(al)),o=((rd(u*.12)%PW)+PW)%PW,cv=14-22*sube;
  if(y0<H+20){let x=0;while(x<W){const s=(x+o)%PW,n=min(8-(x+o)%8,PW-s,W-x),q=(x+n/2-W/2)/200;g.drawImage(m,s,0,n,al,x,y0-rd(cv*q*q),n,al);x+=n}
    for(let i=0;i<4;i++){const X=((i*120+60-o)%PW+PW)%PW;if(X>W+10)continue;const q=(X-W/2)/200,Y=y0-rd(cv*q*q),z0=max(-4,Y+16),n=H+20,v=((t*(i%2?-9:11)+i*97)%n+n)%n-10;R(X,z0,1,H-z0,'#8a7a70');R(X-4,Y+13,9,3,MA);EQ(X-3,Y+15,7,'#b88a4c');if(v>z0+12){DM('mt'+i%2,()=>draw(17,20,()=>{L(8,0,1,8,'#8a7a70');L(8,0,15,8,'#8a7a70');R(0,14,17,4,Kb2);R(0,14,17,1,'#8a98c0');if(i%2){chico(8,14,Ka2,Kf)}else{EQ(2,7,8,'#9fb4d8');EB(7,5,8,9,'#c0d0e8')}}),X-8,v)}} // montacargas
    const w0=clamp(1-va*2.2,0,1),b2=mk0('br',()=>draw(W,H,()=>{for(let i=0;i<9;i++)R(0,H*(.28+i*.08),W,H,'#e8703018')}));if(w0>0){g.globalAlpha=w0;D(b2,0,0);g.globalAlpha=1;for(let i=0;i<9;i++){const m=(t*.11+i*.111)%1;P((hs(i,4)*W+sin(t+i)*5-u*.2%W+W)%W,H*(1-m*.8),i%2?BR:'#ffd07a')}}}
};
/* piezas del castillo (y = pie de cada cosa) */
const sil=(x,y,w,h,c,s=0)=>{R(x,y,w,h,os(c,.24));for(let j=0;j*8<h;j++)for(let a=-hs(j,s)*14,i=0;a<w;i++){const n=12+rd(hs(i,j+s)*9),x0=max(0,rd(a)),x1=min(w,rd(a+n-1)),v=hs(i+3,j*3+s);if(x1>x0){const q=v>.8?cl(c,.09):v<.22?os(c,.12):c,b=min(7,h-j*8);R(x+x0,y+j*8,x1-x0,b,q);R(x+x0,y+j*8,x1-x0,1,cl(q,.1));if(v>.93)R(x+x0+3,y+j*8+3,4,1,os(q,.2))}a+=n}};
// pilar de canto: abre y cierra cada escena, queda bien al lado del vacío
const pilar=(x,y0,y1,w=14,c=P2)=>{R(x,y0,w,y1-y0,c);for(let y=y0+6,i=0;y<y1;y+=11,i++){R(x,y,w,1,os(c,.35));R(x,y+1,w,1,cl(c,.2));if(i%3===1)R(x+3,y+5,5,1,os(c,.15))}R(x,y0,2,y1-y0,cl(c,.22));R(x+w-3,y0,3,y1-y0,os(c,.26));R(x-2,y0-5,w+4,5,cl(c,.12));R(x-2,y0-5,w+4,1,P4);R(x-1,y0,w+2,2,os(c,.35));R(x-2,y1-6,w+4,6,os(c,.08));R(x-2,y1-6,w+4,1,P4)};
const corn=(x,y,w,c=P2)=>{R(x,y,w,8,c);R(x,y,w,1,P4);R(x,y+5,w,1,os(c,.3));for(let i=3;i<w-4;i+=10)R(x+i,y+8,5,4,os(c,.15));R(x,y+8,w,1,os(c,.4))};
const farol=(x,y,c='#ffd88a')=>{halo(x,y+5,20,c);R(x-1,y-3,2,3,LO);R(x-4,y,8,2,LA);R(x-3,y+2,6,7,'#fff0b8');R(x-3,y+2,1,7,LO);R(x+2,y+2,1,7,LO);R(x-4,y+9,8,1,LA)};
const cart=(s,x,y,c=NE,f=LL)=>{const w=tw(s)+10,a=rd(x-w/2);R(a-1,y-1,w+2,13,LO);R(a,y,w,11,c);R(a,y,w,1,cl(c,.25));txt(s,x,y+3,f,1,.5);P(a+1,y+5,LA);P(a+w-2,y+5,LA)};
const PIE=['#e8b890','#b87a54','#7a5040','#f0c8a4'];
// gente del gremio, 21 px sin gorro. o: p piel, c ropa, m delantal, h gorro (color) y ht tipo, pe pelo, d lado, br manos, sit sentado, ga antiparras
const mago=(x,y,o={})=>{const d=o.d||1,p=PIE[o.p||0],c=o.c||VO,T=y-(o.sit?15:21),pe=o.pe||'#4a3a44';
  (o.br||[[-5,14],[5,14]]).forEach((m,i)=>{if(!i&&o.tras!==0){L(x-3,T+8,x+m[0],T+m[1],os(c,.28),2);R(x+m[0],T+m[1],2,2,p)}});
  if(o.sit){R(x-3,T+13,d*8>0?9:7,2,os(c,.3));R(x+(d>0?4:-5),T+13,2,6,os(c,.4))}else{R(x-3,T+15,2,5,'#3c4468');R(x+1,T+15,2,5,'#3c4468');R(x-3,T+20,3,1,NE);R(x+1,T+20,3,1,NE)}
  R(x-4,T+7,8,o.sit?7:9,c);R(x-4,T+7,1,8,cl(c,.2));R(x+3,T+7,1,9,os(c,.22));if(o.m){R(x-2+(d>0?1:0),T+9,5,o.sit?5:8,o.m);R(x-2+(d>0?1:0),T+12,5,1,os(o.m,.18));P(x+d,T+8,o.m)}
  EQ(x-4,T,8,p);R(x-4,T,8,2,pe);R(d>0?x-4:x+2,T,2,o.la?9:5,pe);P(x+(d>0?1:-2),T+4,INK);P(x+(d>0?3:-4),T+4,INK);if(o.bar){R(x+(d>0?0:-4),T+6,4,3,o.bar)}
  if(o.ga){R(x-4,T+3,8,2,LO);R(x+(d>0?0:-4),T+3,2,2,'#bce8f0');R(x+(d>0?3:-1),T+3,1,2,'#bce8f0')}
  if(o.h){if(o.ht===1){EB(x-4,T-2,8,5,o.h);R(x-4,T,8,1,os(o.h,.2))}else{pg(o.h,x-4,T+1,x-d,T-8,x+4,T+1);R(x-6,T,12,1,cl(o.h,.12));R(x-3,T-1,7,1,LA);P(x-d*2,T-8,o.h)}}
  const m=(o.br||[0,[5,14]])[1];if(m){L(x+2,T+8,x+m[0],T+m[1],cl(c,.08),2);R(x+m[0],T+m[1],2,2,p)}};
const GT=['#d89a60','#565e7c','#e8dccc','#a4a8bc','#8a6a58'];
// michi sentado (16) o parado (19), de frente
const michi=(x,y,o={})=>{const c=GT[o.c||0],l=cl(c,.45),s=os(c,.3),h=o.pie?19:16,T=y-h;tl(s,2,x+4,y-2,x+8,y-3,x+9,y-9);if(o.pie){R(x-4,y-5,3,5,c);R(x+1,y-5,3,5,c);R(x-4,T+9,8,8,o.m||c)}else EB(x-5,y-9,11,9,o.m||c);if(!o.m)EB(x-2,y-8,5,6,l);
  pg(c,x-6,T+5,x-6,T-3,x-1,T+1);pg(c,x+1,T+1,x+6,T-3,x+6,T+5);P(x-5,T,'#e8a0a0');P(x+4,T,'#e8a0a0');EB(x-6,T,12,10,c);R(x-1,T,2,2,s);EB(x-3,T+5,6,4,l);if(o.z){R(x-4,T+4,2,1,INK);R(x+2,T+4,2,1,INK)}else{R(x-4,T+3,1,2,INK);R(x+3,T+3,1,2,INK)}R(x-1,T+5,2,1,'#c8646a');if(o.h){EB(x-3,T-2,6,4,o.h);R(x-4,T+1,8,1,os(o.h,.2))}
  (o.br||[]).forEach((m,i)=>{L(x+(i?3:-4),T+10,x+m[0],T+m[1],c,2);R(x+m[0],T+m[1],2,2,l)})};
const dorm=(x,y,k=0)=>{const c=GT[k],s=os(c,.3);EB(x-8,y-7,16,8,c);R(x,y-7,1,3,s);R(x+3,y-7,1,3,s);tl(s,2,x+7,y-2,x+2,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-5,y-4,2,1,INK);P(x-6,y-2,'#c8646a')};
const raton=(x,y,d=1,c=Kd2,h)=>{EB(x-4,y-5,8,5,c);EB(x+(d>0?1:-5),y-6,4,4,c);EB(x+(d>0?0:-3),y-8,3,3,'#d0b0b8');P(x+(d>0?4:-5),y-5,INK);L(x-d*4,y-1,x-d*7,y-3,'#c89aa0');if(h)pg(h,x+(d>0?1:-4),y-6,x+(d>0?2:-3),y-11,x+(d>0?4:-1),y-6)};
const estante=(x,y,w)=>{R(x,y,w,2,MA);R(x,y,w,1,Ke);for(const a of [x+3,x+w-5])pg(MO,a,y+2,a+3,y+2,a,y+6)};
const velo=(w,y,k='18')=>encima(()=>{for(let i=0;i<4;i++)R(-24,y-62+i*14,w+48,62-i*14,'#8aa0d0'+k)}); // aire detrás de lo que se juega
// piso de losas; debajo, sillería y lo que cada escena quiera esconder
const losa=(w,h,o={})=>{const c=o.c||P1;sil(0,9,w,h-9,c,o.s||3);for(let y=46;y<h;y+=2)R(0,y,w,2,C0+['10','1c','28','34','40','4c'][min(5,fl((y-46)/22))]);
  R(0,0,w,1,o.a||'#f0f4fc');R(0,1,w,2,o.b||P4);R(0,3,w,5,o.d||P3);for(let i=0,x=0;x<w;i++){const n=16+rd(hs(i,o.s||3)*10);R(x,3,1,5,P1);R(x,1,1,2,P3);if(i%3===1)R(x+5,5,6,1,P2);x+=n}R(0,8,w,1,P0);
  if(!o.q)for(const x of [0,w-10])for(let y=9,i=0;y<h;y+=12,i++){const n=i%2?10:7;R(x?w-n:0,y,n,11,P2);R(x?w-n:0,y,n,1,P3);R(x?w-n:0,y+11,n,1,P0)}};
const nicho=(x,y,w,h,f)=>{EB(x-3,y-3,w+6,h,P2);R(x-3,y+h*.4,w+6,h*.6+3,P2);EB(x,y,w,h,Ku);R(x,y+h*.4,w,h*.6,Ku);f(x+w/2,y+h);R(x-4,y+h,w+8,3,P3);R(x-4,y+h,w+8,1,P4)};
const vela=(x,y)=>{halo(x,y-6,15);R(x-1,y-4,3,4,LU);R(x,y-7,1,3,Ka)};

/* engranajes: la máquina del reloj por dentro. La esfera vista de atrás, el tren de ruedas, el péndulo y el equipo que la aceita */
// rueda dentada: r radio, n dientes, a giro, s rayos
const rueda=(r,n,a,c,s=5)=>draw(r*2+3,r*2+3,()=>{const m=r+1,q=r-max(3,r*.13),dd=os(c,.32),li=cl(c,.3);for(const [e,k] of [[1,dd],[0,c]]){for(let i=0;i<n;i++){const b=a+i*2*PI/n,w=PI/n;pg(k,...[[q-1,-w*.62],[r,-w*.36],[r,w*.36],[q-1,w*.62]].flatMap(([d,v])=>[m+cos(b+v)*d+e,m+sin(b+v)*d+e]))}EQ(m-q+e,m-q+e,q*2,k)}
  EQ(m-q+1,m-q+1,q*2-2,li);EQ(m-q+2,m-q+2,q*2-3,c);const o=g.globalCompositeOperation;g.globalCompositeOperation='destination-out';EQ(m-q*.78,m-q*.78,q*1.56,'#000000');g.globalCompositeOperation=o;
  for(let i=0;i<s;i++){const b=a+i*2*PI/s,w=max(1.4,r*.07);pg(i%2?c:mix(c,li,.4),m+cos(b)*q*.86-sin(b)*w,m+sin(b)*q*.86+cos(b)*w,m+cos(b)*q*.86+sin(b)*w,m+sin(b)*q*.86-cos(b)*w,m+sin(b)*w*1.5,m-cos(b)*w*1.5,m-sin(b)*w*1.5,m+cos(b)*w*1.5)}
  EQ(m-r*.24,m-r*.24,r*.48,dd);EQ(m-r*.2,m-r*.2,r*.36,li);EQ(m-r*.08,m-r*.08,r*.16+1,dd)});
const RU=[['A',246,-100,38,20,5,'#b88850'],['B',300,-72,22,12,4,'#9a8478'],['C',340,-104,28,15,5,'#8a9ac0'],['D',207,-54,17,9,3,'#c89a5c']]; // id, x, y, radio, dientes, rayos, color
const giraR=(k,f)=>memo('ru'+k+f,()=>{const [,,,r,n,s,c]=RU[k];return rueda(r,n,(k%2?-1:1)*f*2*PI/s/8+(k===1?.2:0),c,s)});
const G1={w:400,perfil:[[136,20,48,4]],tablas:[[222,26],[270,26]],
fondo(w){const py=x=>-rd(perfilE(G1,x)),c='#3e4970';
  sil(0,-134,w,160,c,11);for(const x of [170,372])for(let y=-134;y<0;y+=2)R(x,y,8,2,Kt);
  R(0,-134,w,5,'#4c4458');for(const x of [24,196,300])tl('#4c4458',4,x-16,-131,x,-118,x,-131);
  // la esfera, de atrás: el vidrio lechoso, los números al revés y la sombra del que limpia afuera
  {const X=92,Y=-80,r=47;EQ(X-r-7,Y-r-7,r*2+14,'#2c3560');EQ(X-r-5,Y-r-5,r*2+10,LO);EQ(X-r-4,Y-r-4,r*2+7,LA);EQ(X-r-1,Y-r-1,r*2+2,LO);EQ(X-r,Y-r,r*2,'#a9c6d8');EQ(X-r+3,Y-r+2,r*2-9,'#bfd8e2');EB(X-r+10,Y-r+8,r*2-26,r*2-28,'#d3e6ea');
    const nu=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];nu.forEach((s,i)=>{const a=-i*PI/6-PI/2,x=X+cos(a)*(r-10),y=Y+sin(a)*(r-9);D(flipX(draw(tw(s)+1,6,()=>txt(s,0,0,'#5c749c'))),x-tw(s)/2,y-2)});for(let i=0;i<60;i++){const a=i*PI/30;P(X+cos(a)*(r-3),Y+sin(a)*(r-3),i%5?'#7a94b4':'#46588a');if(i%5===0)P(X+cos(a)*(r-4),Y+sin(a)*(r-4),'#46588a')}
    for(let i=1;i<6;i++){const a=i*PI/3;L(X+cos(a)*14,Y+sin(a)*14,X+cos(a)*(r-1),Y+sin(a)*(r-1),'#8fb0c6')}
    const z='#8aa8c4';L(X+19,Y-r+8,X+19,Y-8,z);L(X+31,Y-r+15,X+31,Y-8,z);R(X+15,Y-8,20,2,z);EQ(X+21,Y-29,8,z);pg(z,X+20,Y-27,X+25,Y-37,X+30,Y-27);R(X+21,Y-21,8,13,z);L(X+21,Y-19,X+13,Y-26,z,2);R(X+9,Y-29,5,4,z)}
  // abajo: el taller. Mesa del relojero, cucos en fila y tubos de aceite
  R(2,-30,170,1,'#5a5068');
  for(const [x,k] of [[27,0],[151,1]]){R(x-7,-32+k*2,14,18,MO);pg(MA,x-10,-30+k*2,x,-40+k*2,x+10,-30+k*2);R(x-5,-29+k*2,10,12,'#7a5a4c');EQ(x-4,-28+k*2,8,LU);L(x,-24+k*2,x,-27+k*2,INK);L(x,-24+k*2,x+2,-23+k*2,INK);L(x-2,-14,x-2,-6,LO);L(x+2,-14,x+2,-9,LO);EB(x-3,-7,3,4,LA);EB(x+1,-10,3,4,LA)}
  R(52,-15,62,3,MA);R(52,-15,62,1,Ke);for(const x of [55,108])R(x,-12,4,12,MO);R(59,-9,48,1,MO);mago(82,-1,{c:'#4a7a94',m:'#c8a070',ga:1,p:1,h:'#3c5a8c',ht:1,br:[[-9,6],[9,6]]});R(52,-15,62,3,MA);R(52,-15,62,1,Ke);D(rueda(6,8,.2,LA,3),92,-29);D(rueda(4,7,0,P3,3),62,-24);R(72,-18,6,3,P4);L(105,-16,109,-28,LO);L(109,-28,102,-32,LO);pg('#e8c060',98,-32,104,-35,105,-29);
  for(let i=0;i<5;i++)R(144,-118+i*9,14,1,'#7a5a4c');for(const [x,h] of [[120,16],[125,13],[130,18]]){R(x,-42,2,h-6,LO);R(x-1,-42+h-6,4,3,P3)}
  for(const [,x,y] of RU){R(x-2,y,4,py(x)-y,'#333b62');R(x-7,py(x)-4,14,4,Kt)}R(190,-46,196,5,'#4c4458');R(190,-46,196,1,'#6c6478');for(let x=196;x<384;x+=14)P(x,-44,LA);
  // la pasarela con baranda y quien aceita
  R(262,-46,124,2,'#8a94b8');for(let x=264;x<386;x+=8)R(x,-54,1,8,'#6a76a0');R(262,-55,124,1,P3);
  farol(22,-112);farol(180,-104);farol(376,-124);L(22,-134,22,-115,LO);L(180,-134,180,-107,LO);
  // tubería de aceite, manómetros y tachos
  tl(Kg,3,190,-24,214,-24,214,-34,262,-34,262,-24,388,-24);for(const x of [230,292,352]){R(x-3,-36+(x>262?10:0),6,5,LO)}EQ(236,-44,13,LA);EQ(238,-42,9,LU);L(242,-38,245,-41,RO);
  for(const [x,k] of [[200,Ka2],[352,Kg]]){R(x-6,-34,12,14,k);R(x-6,-34,12,2,cl(k,.3));R(x-6,-28,12,1,os(k,.3));EQ(x-3,-27,5,'#e8c060')}
  velo(w,-6);corn(0,-142,w);pilar(0,-134,2);pilar(w-14,-134,-18)},
piso(w,h){losa(w,h,{s:5});
  for(const [x,n] of G1.tablas){g.clearRect(x,0,n,5);R(x,5,n,54,Ku);R(x-3,3,3,58,LO);R(x+n,3,3,58,LO);R(x-3,3,3,1,LL);R(x+n,3,3,1,LL);R(x-3,59,n+6,3,P3);D(rueda(11,9,.1,'#a87c4c',4),x+1,14);D(rueda(8,7,.3,'#6c7aa4',3),x+7,35);for(let i=0;i<n;i+=8)R(x+i,54,4,5,'#c8963c')}
  nicho(28,34,54,24,(x,y)=>{vela(x+18,y);for(const [a,k] of [[-14,VO],[2,Kz]]){R(x+a-7,y-3,15,2,MA);R(x+a-6,y-6,13,3,k);EB(x+a-7,y-9,6,5,Kd2);P(x+a-7,y-10,'#d0b0b8')}txt('Z',x-20,y-17,P3)});
  tl(Kg,4,96,9,96,40,130,40,130,h);R(93,24,9,4,LO);EQ(122,34,16,LO);EQ(124,36,12,LU);L(130,42,134,38,RO);
  nicho(316,30,52,30,(x,y)=>{D(rueda(10,10,0,LA,4),x-24,y-21);raton(x+4,y,-1,'#c0b8c4',RO);raton(x+17,y,-1,'#8c88a4','#3f78c8');R(x+8,y-13,8,3,P3)});
  nicho(204,80,60,26,(x,y)=>{for(let i=0;i<5;i++){R(x-26+i*11,y-8-i%2*4,9,8+i%2*4,[MA,Kd,MA,'#a87c4c',Ka2][i]);R(x-26+i*11,y-8-i%2*4,9,1,P3)}dorm(x+4,y-12,3)})},
vivo(w,t){const f=fl(t*5)%8;for(let k=0;k<4;k++){const [,x,y,r]=RU[k];if(k!==3)D(giraR(k,f),x-r-1,y-r-1)}
  // manecillas (andan al revés, como se ve desde adentro) y péndulo
  const a=-PI/2-t*.5,b=-PI/2-t*.06-2;L(92,-80,92+cos(a)*36,-80+sin(a)*36,'#34406e',2);L(92,-80,92+cos(b)*22,-80+sin(b)*22,'#34406e',3);EQ(88,-84,8,LO);EQ(90,-82,4,LL);
  const q=sin(t*2.6)*.24,x=184+sin(q)*86,y=-130+cos(q)*86;L(184,-130,x,y,LL,2);DM('pen',()=>draw(25,25,()=>{EQ(0,0,25,LO);EQ(1,1,22,LA);EB(4,3,14,13,LL);EQ(7,6,11,LA);pg(CR,12,7,14,11,18,11,15,14,16,18,12,16,8,18,9,14,6,11,10,11)}),x-12,y-10);
  D(giraR(3,f),207-18,-54-18);
  const p=sin(t*.5)*11;for(const [X,k] of [[368,1],[380,-1]]){const Y=-116+p*k;R(X,-129,1,Y+129,LL);DM('pesa',()=>draw(9,26,()=>{R(0,2,9,24,LA);R(0,2,2,24,LL);R(7,2,2,24,LO);R(3,0,3,2,LO);R(0,8,9,1,LO);R(0,20,9,1,LO)}),X-4,Y)}
  DM('ace'+fl(t*2)%2,()=>draw(34,34,()=>{const n=fl(t*2)%2;mago(12,33,{c:Kz,m:LS,h:'#5a4a5c',p:2,ga:1,br:[[-5,14],[10,n?5:8]]});R(21,n?15:18,7,6,P4);L(28,n?16:19,32,n?13:19,P4);R(23,n?13:16,3,2,LO)}),286,-79);
  DM('cor'+fl(t*8)%2,()=>draw(16,12,()=>raton(8,11,1,fl(t*8)%2?Kd2:'#b0acc0',VO)),112+((t*14)%22),-28);
},
piezas:[{x:318,f:()=>S(60,55,()=>{ // el tambor de la cuerda, con su espiral de acero, y la campana de las horas
  R(2,50,12,5,'#24508e');R(46,50,12,5,'#24508e');R(3,30,54,21,'#e8a040');for(const [y,h,c] of [[30,2,'#8a5424'],[32,3,Kw],[41,4,'#c87c30'],[45,6,'#a05c28']])R(3,y,54,h,c);for(let x=4;x<57;x+=5)if(x<18||x>40)R(x,46,3,5,'#ffcf70');
  EQ(19,29,22,'#8a5424');EQ(21,31,18,'#20284e');for(let i=0;i<58;i++){const a=i*.42,q=1+i*.125;R(30+cos(a)*q-.5,40+sin(a)*q-.5,2,2,i%7<2?Kc:'#7ac8e8')}EQ(28,38,4,RO);R(0,27,60,3,CR);R(0,30,60,1,'#8a5424');
  for(const x of [27,53]){R(x,5,4,22,'#3f78c8');R(x,5,1,22,'#8ab8f0')}R(25,2,34,3,CR);R(25,5,34,2,'#24508e');R(41,7,3,3,LO);pg(Ka,37,11,48,11,50,21,53,24,32,24,35,21);EB(37,8,11,8,Ka);pg(Kx,37,12,40,11,38,21,35,22);R(32,23,21,2,'#c87c30');EB(40,24,5,3,'#8a5424');EB(5,18,14,9,'#3f78c8');R(5,24,14,3,'#3f78c8');R(8,21,3,2,'#c8e4ff');L(18,20,22,15,'#3f78c8');P(22,14,Ka)}),pl:[[0,60,28],[25,59,53]]}],
obst:[
 {b:'cp',x:24,hb:[14,12],f:i=>S(20,i?25:15,()=>{ // el martillo de la campana: abajo golpea, arriba espera
   const y=i?12:2;if(i){R(8,0,4,12,Ka);R(8,0,1,12,Kx);for(let j=2;j<11;j+=3)R(8,j,4,1,LO);EB(5,-3,10,8,'#c8d4ec')}else R(7,0,6,3,Ka);R(0,y,20,13,'#e84a3c');R(0,y,20,2,'#ff8a70');R(0,y+11,20,2,'#a02c34');for(const x of [2,8,14])pg(Ke2,x,y+10,x+3,y+3,x+6,y+3,x+3,y+10);R(-1,y+3,2,7,CR);R(19,y+3,2,7,CR)})},
 {b:'rl',v:32,x:104,n:8,fps:10,f:i=>memo('gr1',()=>Array.from({length:8},(_,q)=>S(17,17,()=>{const a=q*PI/4;for(let i=0;i<8;i++){const b=a+i*PI/4+.2;EB(8+cos(b)*7-1.6,8+sin(b)*7-1.6,4,4,'#ffc83c')}EQ(1,1,15,'#ffc83c');EB(2,2,10,9,Kw);EQ(4,4,9,'#e08a2c');for(let i=0;i<3;i++){const b=a+i*PI*2/3;L(8,8,8+cos(b)*5,8+sin(b)*5,i?'#fff0a8':'#ff5a4a',2)}R(7,7,3,3,INK)})))[i]},
 {b:'hp',v:24,bh:15,per:.85,x:206,n:2,fps:4,f:i=>S(14,17,()=>{ // un resorte que se escapó
   const n=i?5:4,p=i?3:2,y0=i?1:7;for(let j=0;j<n;j++){R(1,y0+3+j*p,12,p>2?2:1,j%2?'#3ec8b0':'#a8fff0');P(0,y0+4+j*p,'#1c8a80');P(13,y0+3+j*p,'#1c8a80')}R(0,y0,14,3,'#ff6a4a');R(0,y0,14,1,'#ffb090');R(3,y0+1,2,2,INK);R(8,y0+1,2,2,INK);R(1,15,12,2,'#ff6a4a')})}
]};
CAS.esc.engranajes=G1;
/* vivero: invernadero de hierro y vidrio. Un árbol de luna, frascos de luciérnagas y riego de rocío */
const HJ='#2f7268',HL='#4c9a80',HO='#1f4c54',FE='#3d807e',FK='#74b8ac';
const hoja=(x,y,r,k=0)=>{const c=[HJ,HL,HO,'#3a8674'][k%4];EB(x-r,y-r*.7,r*2,r*1.4,c);P(x-r*.4,y-r*.4,cl(c,.25))};
// flor de luna: a = 0 pimpollo, 1 entreabierta, 2 abierta
const flor=(x,y,a=2,r=5)=>{if(a<2){pg('#a8c8c0',x-2,y+4,x-(a?4:2),y-r,x+(a?4:2),y-r,x+2,y+4);R(x-1,y-r,2,r+2,LU);R(x-1,y+3,3,2,HL);return}for(const k of [r*2.1,r*1.5])EQ(x-k,y-k,k*2,'#d8f0ff1c');for(let i=0;i<5;i++){const b=-PI/2+i*PI*.4;EB(x+cos(b)*r*.55-r*.55,y+sin(b)*r*.55-r*.55,r*1.15,r*1.15,i>1&&i<4?LS:LU)}EQ(x-r*.4,y-r*.4,r*.9,'#b8e4d8');P(x,y,'#ffd070');P(x-1,y,'#ffd070')};
const frasco=(x,y,h=11,k=0)=>{const w=h*.75;EB(x-w,y-h-2,w*2,h+4,'#e8f07818');R(x-w/2,y-h,w,h,'#5c8e94');R(x-w/2+1,y-h+1,w-2,h-2,'#3e6c74');R(x-w/2+1,y-h+1,1,h-3,'#b8e0dc');R(x-w/2,y-h-2,w,2,MA);for(let i=0;i<4;i++)R(x-w/2+2+hs(i,x+k)*(w-4),y-h+3+hs(i,x+9)*(h-5),1+(i%3===0),1,i%2?'#f8f48c':'#d0f070')};
const pot=(x,y,h=8,c='#b86c50')=>{pg(c,x-h*.6,y-h,x+h*.6,y-h,x+h*.4,y,x-h*.4,y);R(x-h*.7,y-h-1,h*1.4,2,cl(c,.2));R(x+h*.2,y-h+1,h*.25,h-1,os(c,.2))};
const rama=(l,n,s=1)=>{for(let i=0;i<n;i++){const u=i/n*(l.length/2-1),k=fl(u),f=u-k,x=l[k*2]+(l[k*2+2]-l[k*2])*f,y=l[k*2+1]+(l[k*2+3]-l[k*2+1])*f;hoja(x+hs(i,s)*7-3,y+hs(i,s+1)*7-3,2+hs(i,s+2)*2.4,fl(hs(i,s+3)*4))}};
const G2={w:400,perfil:[[118,18,42,3],[302,-18,42,3]],
fondo(w){const py=x=>-rd(perfilE(G2,x));
  // cristalera: tres naves con costillas de hierro; atrás se ve la torre
  const arco=(x0,x1,b,top)=>{const m=(x0+x1)/2,a=(x1-x0)/2,l=[];for(let i=0;i<=20;i++){const u=PI-i*PI/20;l.push([m+cos(u)*a,b-sin(u)*(b-top)])}return l},N=[[104,296,-54,-146],[12,104,-54,-112],[296,388,-54,-112]];
  for(const [a,b,y,T] of N){const l=arco(a,b,y,T);PG([...l,[b,20],[a,20]],'#17365ca8');PG([...l,[b,20],[a,20]],'#5cb0b016');for(let i=0;i<4;i++){const x=a+(b-a)*(.18+i*.2);pg('#c8f0f012',x,y-10,x+9,y-10,x-9,y+44,x-18,y+44)}
    const n=(b-a)>120?5:3,m=(a+b)/2;for(let i=1;i<n;i++){const x=a+(b-a)*i/n,u=(x-m)/((b-a)/2),yy=y-rz(1-u*u)*(y-T);R(x,yy,2,24-yy,FE);R(x,yy,1,24-yy,FK)}for(const k of [.45,.8]){const Y=y-(y-T)*k,q=(b-a)/2*rz(1-k*k);R(m-q,Y,q*2,1,FE)}R(a,y,b-a,3,FE);R(a,y,b-a,1,FK);R(a,y+26,b-a,1,FE);
    TL(l,FE,5);TL(l.map(([x,Y])=>[x,Y-1]),FK,1);if(n===5){EQ(m-9,T+13,18,FE);EQ(m-7,T+15,14,'#17365c');flor(m,T+22,2,4)}}
  for(const x of [103,293]){R(x,-112,6,112+py(x),FE);R(x,-112,2,112+py(x),FK);EQ(x-1,-119,8,LA);P(x+1,-117,LL)}
  for(let x=12;x<388;x+=2){const y=py(x+1);R(x,y-15,2,20,x%22<2?P0:'#4a567e');R(x,y-16,2,2,P3)}
  for(const [a,b] of [[16,100],[164,300],[322,386]])for(let i=0;i<(b-a)/5;i++){const x=a+i*5;hoja(x,py(x)-17-hs(i,a)*6,3+hs(i,a+1)*2,fl(hs(i,a+2)*4))}
  for(const y of [-44,-66]){estante(20,y,74);for(let i=0;i<6;i++)frasco(27+i*12,y,9+(hs(i,y)>.5?3:0),y)}cart(W3('LUCES','LIGHTS','LUZES'),57,-96);R(42,-107,1,11,LO);R(72,-107,1,11,LO);
  mago(40,0,{c:'#5a7a9c',m:'#d8c8a0',h:'#e0c078',ht:1,p:0,pe:'#a85c40',la:1,br:[[-7,11],[9,3]]});tl(LO,1,49,-18,60,-34);EB(56,-44,12,8,'#e8f0f080');EB(58,-43,9,5,'#e8f0f060');EB(56,-39,12,3,LA);
  // el árbol de luna
  g.save();g.translate(-32,0);{const b=-18,k='#7a8aa0',o='#4a5a7c';pg(o,214,b,220,-52,212,-84,222,-86,232,-60,238,-84,248,-82,240,-46,248,b);pg(k,217,b,223,-50,215,-82,220,-84,231,-56,236,-50,238,b);tl(o,3,214,-82,190,-98,170,-96);tl(o,3,244,-82,266,-98,284,-92);tl(k,2,220,-84,226,-112,216,-122);for(let i=0;i<7;i++)R(222+hs(i,3)*10,-46+i*4,4,1,o);pg(o,206,b,216,b-8,216,b);pg(o,256,b,246,b-9,246,b);
    for(let i=0;i<150;i++){const a=hs(i,60)*2*PI,q=rz(hs(i,61)),x=230+cos(a)*q*66,y=-106+sin(a)*q*25;hoja(x,y+abs(x-230)*.12,3+hs(i,62)*3,y<-112?1+(i%2)*2:i%3===0?2:0)}
    for(let i=0;i<9;i++){const x=172+i*14.5,n=12+hs(i,64)*20;if(abs(x-230)<10)continue;L(x,-92,x,-90+n,HO);hoja(x-2,-86+n*.3,2,1);hoja(x+2,-86+n*.6,2,0)}
    for(const [x,y,r] of [[182,-106,6],[204,-118,6],[228,-108,7],[252,-119,5],[272,-104,6],[214,-96,4],[248,-98,5],[192,-92,4]])flor(x,y,2,r)}
  // escalera, cosechador y canasto de pétalos; quien poda el pimpollo
  for(const x of [262,274])L(x,-18,x-6+(x>262?1:0),-74,MA,2);for(let i=0;i<8;i++)R(262-i*.8,-24-i*7,12,1,Ke);mago(266,-46,{c:'#a85c4c',m:'#d8c8a0',h:Ka2,p:2,d:-1,br:[[7,12],[-9,-2]]});g.restore();
  pg('#c89858',280,-28,296,-28,293,-18,283,-18);R(280,-29,16,2,LL);for(let i=0;i<5;i++)EQ(281+i*3,-32-i%2,4,LU);
  mago(146+30,-18,{c:Ka2,m:'#c8b088',h:MA,ht:1,p:3,sit:1,br:[[-3,12],[8,10]]});R(170,-20,16,2,MA);R(173,-20,2,3,MA);R(182,-20,2,3,MA);pot(192,-18,8);L(192,-26,192,-33,HL);flor(192,-34,1,4);
  // nave del riego: almácigos en gradas, tanque de rocío
  for(const [y,x] of [[-18,344],[-31,338]]){R(x,y,386-x,2,MA);R(x,y,386-x,1,Ke);R(x+1,y+2,2,-y-2,MO);for(let i=0;i<(384-x)/10-1;i++){pot(x+7+i*10,y,6,['#b86c50',Kd,'#a8845c'][i%3]);L(x+7+i*10,y-7,x+7+i*10,y-11,HL);i%3===1?flor(x+7+i*10,y-13,0,3):hoja(x+7+i*10,y-12,3,1)}}
  tl(LO,3,308,-18,308,-84,380,-84);tl(LL,1,308,-20,308,-85,380,-85);EQ(302,-64,14,LA);EQ(304,-62,10,'#cfe8ec');for(let x=322;x<382;x+=12){R(x-1,-82,4,3,LA)}cart(W3('ROCÍO','DEW','ORVALHO'),346,-100);
  rama([14,-56,20,-86,40,-104],26,9);rama([386,-56,380,-86,356,-107],26,19);rama([110,-20,106,-60,112,-90],26,29);rama([292,-20,296,-60,288,-88],22,39);for(const [x,y] of [[18,-74],[106,-52],[110,-78],[383,-72],[294,-58]])flor(x,y,2,4);
  velo(w,-6,'14');pilar(0,-108,2);pilar(w-14,-108,2)},
piso(w,h){losa(w,h,{s:9});
  // debajo, tierra con bulbos encendidos, raíces y vecinos
  for(let x=14;x<w-14;x++){const a=13+rd(2*sin(x*.11)+hs(x)*2);R(x,a,1,h,'#3f3c52');R(x,a,1,2,'#5c5468');for(const [k,c] of [[34,'#353650'],[66,'#2c3050'],[100,'#242a4a']])R(x,k+rd(3*sin(x*.05+k)),1,h,c)}
  for(let i=0;i<70;i++){const x=18+hs(i,70)*(w-40),y=20+hs(i,71)*(h-30);R(x,y,2+hs(i,72)*4,1+i%2,i%3?'#5c5a74':'#23284a')}
  for(let i=0;i<13;i++){const x=28+i*28,y=30+hs(i,73)*12;if((x>40&&x<110)||(x>236&&x<306))continue;tl('#8a8a94',1,x,14,x+3,y-10,x,y);EB(x-9,y-5,18,16,'#c8f0e014');EQ(x-4,y-1,9,'#c8d8cc');EQ(x-3,y,5,LU);for(const k of [-3,0,3])tl('#8a8a94',1,x+k*.5,y+8,x+k,y+13,x+k*2,y+17)}
  for(let i=0;i<9;i++)tl('#6c6478',1,206+i*7,14,200+i*8+sin(i)*6,40,196+i*9,60+hs(i,3)*30);
  nicho(48,42,56,26,(x,y)=>{vela(x-20,y);raton(x-4,y,1,Kd2,'#c89c48');R(x+6,y-7,14,2,MA);R(x+8,y-5,2,5,MA);R(x+16,y-5,2,5,MA);EB(x+8,y-11,6,4,LU);raton(x+24,y,-1,'#c0b0a8')});
  nicho(244,44,54,24,(x,y)=>{EB(x-20,y-13,28,13,'#8a6a58');EB(x-4,y-9,14,9,'#a8846c');P(x+9,y-4,INK);P(x+5,y-6,INK);R(x+3,y-4,1,1,INK);R(x-16,y-9,17,8,Ka2);for(let i=0;i<3;i++)R(x-14+i*5,y-7,2,2,LL);txt('Z',x+14,y-17,P3)});
  for(const [x,y] of [[150,72],[352,60],[196,104]]){tl('#d08c84',3,x,y,x+8,y-4,x+16,y,x+24,y-3);P(x+24,y-4,INK)}},
vivo(w,t){
  // las flores se abren y cierran; el rocío cae; las luciérnagas pasean
  for(const [i,x,y] of [[0,152,-44],[1,325,-37],[2,118,-29]]){const a=[0,1,2,2,2,1][fl(t*.9+i*2)%6];DM('fl'+a,()=>draw(27,44,()=>{L(13,43,13,16,HL,2);hoja(9,30,4,1);hoja(18,25,4,0);flor(13,13,a,6)}),x-13,y-14)}
  for(let i=0;i<6;i++){const k=(t*.9+i*.31)%1;R(323+i*12,-78+k*(i%2?46:58),1,3,'#b8ecf4')}
  for(let i=0;i<13;i++){const x=26+hs(i,80)*350+sin(t*.6+i*2)*16,y=-34-hs(i,81)*62+sin(t*.9+i)*9;if(sin(t*2.2+i*1.9)>-.4){R(x-2,y-2,5,5,'#e8f47830');R(x,y,1+i%2,1,'#fbffb0')}}
  const n=fl(t*3)%2;DM('caza'+n,()=>draw(40,34,()=>{mago(12,33,{c:'#c8a04c',m:Kd,h:'#4a5a8c',p:1,br:[[9,10],[13,n?4:9]]});const y=n?6:12;L(22,y+10,30,y,MA);EQ(27,y-6,11,LA);EQ(28,y-5,9,'#24486c');for(let i=0;i<3;i++)L(30+i*2,y-3,32+i*2,y+8,'#e8f0f0a0')}),128+fl(sin(t*.7)*3),-44)},
piezas:[{x:234,f:()=>S(66,55,()=>{ // mesada de trasplante con sus macetas
  R(2,30,62,25,'#2e8a80');R(2,30,62,2,Ky);for(let i=0;i<4;i++){R(5+i*15,34,12,18,'#48b09c');R(5+i*15,34,12,1,'#90e0c8');R(5+i*15,42,12,1,Ky)}R(0,27,66,3,CR);R(0,30,66,1,Ky);
  R(33,5,30,22,'#d87c4c');R(33,5,3,22,'#f0a878');R(59,5,4,22,'#a04c34');R(31,2,34,3,CR);R(31,5,34,1,'#a04c34');flor(48,17,2,5);for(const x of [8,21]){pot(x,27,8,'#e88858');L(x,19,x,13,HL,2);hoja(x-3,15,3,1);hoja(x+3,14,3,1)}}),pl:[[0,66,28],[31,65,53]]}],
obst:[
 {b:'fl',v:52,y:[8,8],amp:1,x:140,n:2,fps:9,f:i=>S(21,16,()=>{ // polilla
   const y=i?7:0;for(const [x,k] of [[8,-1],[13,1]]){pg(k<0?'#ffd878':'#ffb85c',x,7,x+k*7,y,x+k*9,y+4,x+k*4,11);pg('#ff8c5c',x,8,x+k*5,i?12:9,x+k*3,14);R(x+k*5-1,y+3,2,2,'#7a3c8c')}EB(7,5,7,10,'#fff0d8');R(7,9,7,1,'#d8a878');R(7,12,7,1,'#d8a878');EB(7,3,7,6,'#fff8ec');R(8,5,2,2,INK);R(11,5,2,2,INK);L(8,3,5,0,LO);L(12,3,15,0,LO)})},
 {b:'wk',v:24,x:66,n:2,fps:5,hb:[15,12],f:i=>S(22,17,()=>{ // la regadera que riega sola
   R(8+i*2,14,3,3,BR);R(15-i*2,14,3,3,BR);R(7,4,13,11,'#f0583c');R(7,4,3,11,'#ff9478');R(17,4,3,11,'#a83434');R(6,3,15,2,'#ffb8a0');tl(Ka,2,9,3,11,0,17,0,20,3);L(7,11,3,5,'#f0583c',2);pg(Ka,0,6,5,2,6,5,2,8);R(9,7,2,3,INK);R(13,7,2,3,INK);if(i){P(0,10,'#9af0ff');P(1,13,'#9af0ff')}else P(0,12,'#9af0ff')})},
 {b:'st',x:366,f:()=>S(13,16,()=>{ // frasco gordo de luciérnagas
   R(2,0,9,3,'#e8784c');R(2,0,9,1,'#ffb890');R(1,3,11,1,'#fffbe0');EQ(0,3,13,'#e8f05c');EQ(1,4,11,'#a8d83c');R(1,7,2,5,'#ffffd0');for(const [x,y] of [[4,6],[8,8],[5,10],[9,12],[6,13]])R(x,y,2,2,'#fffff0');})}
],
cruce:{t:'fija',n:3,f:w=>S(w,34,()=>{ // cantero de piedra que quedó prendido al aire, con raíces y runas
  R(0,0,w,3,CR);R(0,3,w,9,P3);R(0,3,w,1,P1);for(let x=0;x<w;x+=11){R(x,4,1,8,P1);R(x+2,5,6,1,P4)}pg(P2,3,12,w-3,12,w-12,19,12,19);R(w/2-4,6,8,4,C0);R(w/2-3,7,6,2,VA);R(12,19,w-24,1,P0);
  for(let i=0;i<w/7-1;i++){const x=5+i*7,n=8+hs(i,w)*13;L(x,12,x+(i%2?2:-1),12+n,'#3a8674',2);R(x-1,12+n*.6,4,2,'#6cc89c');if(i%3===1)EQ(x-2,10+n,6,LU)}})}
};
CAS.esc.vivero=G2;
/* lustre: el taller alto donde pulen la luna, colgada de su aro. A un lado las tapas de las fases, al otro el esmeril y el polvo que sobra */
const fase=(x,y,r,k)=>{EQ(x-r-1,y-r-1,r*2+2,LO);EQ(x-r,y-r,r*2,'#262e58');EQ(x-r,y-r,r*2,(i,j)=>{const a=(i+.5-r)/r,b=(j+.5-r)/r,c=rz(max(0,1-b*b)),e=k<3?c*(1-k*.66):-c*(1-(5-k)*.66+.35);return (k<3?a>e:a<-e*-1)?(hs(i,j)>.93?LS:LU):null})};
const lim=n=>memo('lim'+n,()=>draw(44,62,()=>{L(12,0,12,44,'#c8b088');L(24,0,24,44,'#c8b088');R(8,44,20,3,MA);R(8,44,20,1,'#c89868');mago(17,50,{c:n>2?Kz:'#3e7a98',m:n>2?'#f0dcb0':LA,h:n>2?'#4a5a8c':'#8a4a50',ht:n>2?0:1,p:n>2?1:0,sit:1,pe:n>2?'#3a3448':'#c88a4c',la:n>2,br:[[-5,10],[13,4+n%3*4]]});R(29,37+n%3*4,5,6,'#f09a90');R(29,37+n%3*4,5,2,LA);R(9,47,2,3,MO);EQ(6,49,7,Kd);R(6,51,7,1,P4)}));
const mopa=n=>memo('mop'+n,()=>draw(40,56,()=>{const d=n%3*3;mago(12,55,{c:n>2?'#c89048':'#3a8a84',m:Kv,h:n>2?'#5a4a5c':0,ht:1,p:n>2?3:2,pe:n>2?'#2c2c44':'#8a5a40',la:1,br:[[2,12],[8,7]]});L(12,51,27+d,17-d,LO,2);EB(22+d,10-d,13,8,'#f4d8b0');for(let i=0;i<4;i++)R(23+d+i*3,15-d,2,3,LU)}));
const G3={w:420,perfil:[[112,-16,40,4],[306,16,40,4]],
fondo(w){const py=x=>-rd(perfilE(G3,x)),c='#424b74';
  // muros a los lados; el medio queda abierto al hueco de la torre
  sil(0,-126,114,146,c,21);sil(306,-126,114,146,c,31);for(const [a,b] of [[0,114],[306,420]])corn(a,-134,b-a);
  pg('#1a2a5670',114,-126,306,-126,306,16,114,16);
  // viga del aparejo, carro y arcos de piedra
  for(const [x,d] of [[114,1],[306,-1]])for(let i=0;i<26;i++){const y=-126+i*i*.05;R(d>0?x:x-(26-i)*1.6,y+i,(26-i)*1.6,1,P1)}
  R(96,-145,228,9,'#54506c');R(96,-145,228,1,'#8a86a0');R(96,-137,228,1,'#34304c');for(let x=100;x<322;x+=12)P(x,-141,LA);for(const x of [104,310]){R(x,-136,7,10,P2)}
  // el aro: la luna cuelga de tres cadenas
  R(210,-138,36,8,LO);R(210,-138,36,2,LA);EQ(212,-134,9,Kt);EQ(235,-134,9,Kt);for(const [x,X] of [[216,192],[228,228],[240,264]])for(let i=0;i<9;i++){const u=i/9;R(x+(X-x)*u,-128+u*20,2,2,i%2?LL:LO)}
  for(const [r,k] of [[86,'0e'],[66,'14'],[53,'1c']])EQ(228-r,-62-r,r*2,'#d8e4ff'+k);
  EQ(181,-109,94,LO);EQ(182,-108,92,LA);EQ(184,-106,88,'#8a6a40');D(luna(42,.62),186,-104);
  for(let i=0;i<5;i++){const y=-92+i*13,x=246+(i%2)*6-abs(i-2)*3;R(x,y,9,1,Kc);R(x+4,y-3,1,7,Kc)} // brillo de lo ya lustrado
  dorm(230,-104,4);
  // baranda del fondo, lona y montoncitos de polvo
  for(let x=116;x<306;x+=9)R(x,py(x)-15,2,15,'#5a6694');for(let x=114;x<306;x++)R(x,py(x)-17,1,2,P3);
  pg('#8a94b4',176,16,184,10,272,10,282,16);pg('#a8b2cc',182,16,190,12,266,12,274,16);for(const [x,n] of [[206,18],[236,26],[258,14]]){pg(LU,x-n/2,14,x,14-n*.36,x+n/2,14);pg(LS,x+2,14,x+1,14-n*.36,x+n/2,14)}
  // caballete con quien repasa los cráteres
  for(const x of [160,180])L(x,16,x+(x<170?5:-5),-32,MA,2);for(let i=0;i<7;i++)R(162+i*.6,9-i*6,17-i*1.2,1,Ke);R(160,-34,20,3,MA);R(160,-34,20,1,'#c89868');mago(168,-34,{c:'#6a7a5c',m:'#e0c890',ga:1,p:1,pe:'#c8c4c0',bar:'#d8d4cc',h:'#7a4a48',br:[[-6,14],[13,7]]});R(181,-49,4,3,P4);
  // tapas de las fases, colgadas en orden
  R(8,-104,98,3,MO);R(8,-104,98,1,MA);for(let i=0;i<6;i++){const x=24+i*15;R(x,-102,1,6,LO);fase(x,-89,6,i);R(x-3,-80,7,7,LS);txt(String(i+1),x,-79,NE,1,.5)}cart(W3('FASES','PHASES','FASES'),57,-119);
  // ventanuco, percha con paños, banco y la que lustra una luna de práctica
  EQ(82,-66,24,P3);EQ(84,-64,20,'#25386c');for(const [x,y] of [[89,-58],[96,-50],[99,-59],[91,-49]])P(x,y,LU);R(93,-64,2,20,P3);R(84,-55,20,2,P3);
  R(8,-60,64,2,LO);for(let i=0;i<5;i++){const k=['#d87c74','#e8c078','#5aa89c',Kv,'#6a8ac0'][i],n=12+hs(i,90)*8;R(12+i*12,-58,9,n,k);R(12+i*12,-58,2,n,cl(k,.25));R(18+i*12,-58,2,n-2,os(k,.2));R(12+i*12,-60+n,9,1,os(k,.3))}
  R(76,-13,34,3,MA);R(76,-13,34,1,'#c89868');R(79,-10,3,10,MO);R(104,-10,3,10,MO);D(luna(6),86,-26);mago(103,0,{c:'#c87a5c',m:Kv,h:'#3e7a8c',p:3,d:-1,br:[[3,13],[-7,2]]});R(94,-22,4,3,'#f09a90');
  // esmeril, bolsas y almanaque
  {const X=352,Y=-20;pg(MO,X-13,0,X-5,Y,X+5,Y,X+13,0,X+9,0,X,Y+6,X-9,0);EQ(X-13,Y-14,26,P1);EQ(X-12,Y-13,24,LS);EQ(X-9,Y-10,18,'#a4acc0');EQ(X-3,Y-4,7,LO);mago(X+22,0,{c:'#4a6a9c',m:'#c8a070',ga:1,p:2,d:-1,h:'#8a5a48',ht:1,br:[[2,14],[-10,-3+12]]});EB(X+4,Y-9,9,8,LU)}
  for(const [x,y,k] of [[398,0,'#c8b898'],[386,0,'#b0a48c'],[392,-13,'#d8c8a8']]){EB(x-8,y-14,16,14,k);R(x-7,y-3,14,3,k);R(x-3,y-16,6,4,k);R(x-4,y-13,8,1,RO);fase(x,y-6,3,1)}
  estante(330,-44,74);for(let i=0;i<6;i++){const x=333+i*12,k=[LA,Kb,'#4a9a8c',LA,'#5a7ab0',Kb][i];R(x,-52,9,8,k);R(x,-53,9,2,P4);R(x+2,-49,5,3,CR)}
  R(334,-112,64,50,LO);R(336,-110,60,46,'#e4dcc4');R(336,-110,60,9,'#3e6a8c');txt(W3('LUNAS','MOONS','LUAS'),366,-108,CR,1,.5);for(let j=0;j<4;j++)for(let i=0;i<7;i++){const x=341+i*8,y=-96+j*8,k=fl((j*7+i)/28*6);EQ(x-3,y-3,6,'#3c4a74');fl(j*7+i)===14?EQ(x-3,y-3,6,'#fff8d8'):EB(x-3+(k<3?max(0,3-k):0),y-3,6-abs(3-k),6,'#fff8d8')}for(let i=0;i<16;i++){const a=i*PI/8;R(341+cos(a)*6,-80+sin(a)*6,2,2,RO)}
  farol(320,-100);L(320,-126,320,-103,LO);
  velo(w,14,'12');pilar(0,-126,2);pilar(w-14,-126,2)},
piso(w,h){losa(w,h,{s:13,c:'#4c5480'});
  // el depósito: lunas viejas, gastadas y mordidas
  nicho(158,30,142,46,(X,y)=>{EB(X-30,y-36,60,34,'#d8e4ff12');for(let i=0;i<5;i++){const x=X-56+i*28,r=[9,11,8,12,9][i];D(luna(r,.5+i*.1),x-r,y-r*2);if(i%2)EQ(x+r*.1,y-r*2-2,r*1.3,Ku);R(x-r+1,y-2,r*2-2,2,MA)}raton(X-41,y,1,'#c0bcc8',VO);raton(X+17,y,-1);txt('1/2',X-14,y-32,P3);R(X+34,y-31,16,9,CR);txt('OK',X+42,y-29,VO,1,.5)});
  nicho(30,40,56,26,(x,y)=>{for(let i=0;i<3;i++){EB(x-24+i*13,y-12,13,12,'#c8b898');R(x-20+i*13,y-14,5,3,'#c8b898');R(x-21+i*13,y-11,7,1,RO)}dorm(x+2,y-11,2);vela(x+22,y)});
  nicho(352,34,50,26,(x,y)=>{R(x-20,y-10,40,2,MA);R(x-18,y-8,2,8,MA);R(x+16,y-8,2,8,MA);raton(x-10,y-10,1,Kd2,LA);raton(x+11,y-10,-1,'#c8b0a0');EB(x-3,y-16,7,6,LU);P(x-1,y-14,LS)});
  for(let i=0;i<30;i++){const x=20+hs(i,93)*(w-40),y=12+hs(i,94)*(h-20);P(x,y,LU)}for(let i=0;i<8;i++){const x=180+i*13;pg(LU,x-3,3,x+3,3,x,2)}},
vivo(w,t){const n=[0,1,2,1][fl(t*3)%4],m=[2,1,0,1][fl(t*2.4)%4];
  D(lim(n),140+rd(sin(t*1.1)),-136+30);D(flipX(lim(3+m)),272-rd(sin(t*1.3)),-136+44);
  D(mopa(m),194,16-55);D(flipX(mopa(3+n)),232,16-55);
  for(let i=0;i<9;i++){const k=(t*.4+i*.111)%1;P(200+hs(i,95)*58+sin(t*2+i)*2,-18+k*28,i%3?LU:Kc)}
  for(let i=0;i<5;i++){const k=(t*2.2+i*.2)%1;P(362+k*13,-24-k*9+k*k*20,i%2?Ke2:BR)}
  const s=fl(t*2.5)%5,[x,y]=[[254,-84],[262,-60],[244,-44],[250,-70],[238,-92]][s];R(x-3,y,7,1,Kc);R(x,y-3,1,7,Kc)},
piezas:[{x:20,f:()=>S(62,54,()=>{ // cajón de paños y lata grande de cera
  R(1,30,60,24,'#d8843c');for(let i=0;i<5;i++)R(1+i*12,30,1,24,'#8a4c28');R(1,30,60,2,'#8a4c28');R(1,50,60,4,'#b0642c');R(13,36,36,12,CR);txt(W3('PAÑOS','CLOTHS','PANOS'),31,39,'#8a4c28',1,.5);R(0,27,62,3,CR);
  R(4,4,28,23,'#e8505c');R(4,4,4,23,'#ff8a88');R(28,4,4,23,'#a82c48');R(2,1,32,3,CR);R(2,4,32,1,'#a82c48');fase(18,15,7,1);pg('#ffd860',42,27,45,17,54,16,58,27);pg('#fff0a8',42,27,45,17,48,27)}),pl:[[0,62,28],[2,34,54]]}],
obst:[
 {b:'rl',v:34,x:172,n:8,fps:10,f:i=>memo('pul',()=>giro(7,(u,v,rr)=>rr<5?INK:rr<12?'#ffd860':v>0?'#ff7aa0':(u+v)%3===0?Kx:Ke2))[i]},
 {b:'hg',y:[7,7],x:396,f:()=>S(18,46,()=>{ // cepillo de pulir colgado
   for(let j=0;j<24;j+=2)R(8,j,2,1,j%4?'#ffe8a0':LO);R(6,22,6,3,Ka);R(1,25,16,9,'#3ea8e0');R(1,25,16,2,'#a8e4ff');R(1,32,16,2,'#2468a8');for(let i=0;i<8;i++)R(1+i*2,34,2,11-(i%2)*2,i%2?'#ffb860':'#fff0c0');R(4,28,3,2,'#e0f8ff')})},
 {b:'st',x:286,f:()=>S(18,14,()=>{ // lata de cera abierta, con la tapa apoyada
   R(0,3,13,11,'#ff8a3c');R(0,3,3,11,'#ffc08a');R(10,3,3,11,'#c85424');EB(0,0,13,6,'#c85424');EB(1,1,11,4,'#fff0a0');R(3,7,7,4,CR);R(5,8,3,2,'#e8485c');EB(12,4,5,10,Ka);EB(13,6,3,6,Kx)})}
],
cruce:{t:'sube',n:2,id:'lus',f:w=>S(w,28,()=>{ // piedra encantada que sube y baja: runa, flechas y estela
  R(0,0,w,3,CR);R(0,3,w,1,P1);R(0,4,w,8,P3);R(0,4,2,8,P4);R(w-3,4,3,8,P1);for(const x of [rd(w*.22),rd(w*.74)])R(x,5,1,7,P1);pg(P2,3,12,w-3,12,w*.72,18,w*.28,18);pg(P1,w*.5,12,w-3,12,w*.72,18,w*.5,18);
  const m=rd(w/2);R(m-9,4,18,8,'#1c3a5c');pg('#8affe0',m-5,8,m-2,5,m+1,8);pg('#8affe0',m-1,8,m+2,11,m+5,8);for(const [x,h] of [[.34,5],[.5,9],[.66,5]]){R(w*x-1,19,3,h,VA);R(w*x,19,1,h-1,'#d8fff0')}})}
};
CAS.esc.lustre=G3;
/* azotea (final): a la noche se la iza a pulso. La rueda de caminar, la grúa con la luna, y el tablero que prende las estrellas */
// almenas con el mar de nubes detrás
const almena=(x0,x1,f)=>{for(let x=x0;x<x1;x++){const y=f(x),m=(x+240)%24;R(x,y-13,1,18,m===0?P0:x%2&&m%7===3?'#525c84':P1);R(x,y-14,1,1,P3);if(m<15){R(x,y-24,1,10,m<1||m>13?P2:'#525c84');R(x,y-25,1,2,P4);if(m===7)R(x,y-20,1,5,NE)}}};
const cordel=(x,y,X,Y,b,n)=>Array.from({length:n+1},(_,i)=>{const u=i/n;return[rd(x+(X-x)*u),rd(y+(Y-y)*u+4*b*u*(1-u))]});
const est=(x,y,r,c='#fff0a0')=>{const l=[];for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?r*.48:r;l.push([x+.5+cos(a)*q,y+.5+sin(a)*q])}PG(l,c)};
const banda=(x,y,c)=>{pg(c,x-15,y-3,x+13,y-3,x+17,y,x-19,y);for(let i=0;i<5;i++)R(x-14+i*7,y-3,3,3,cl(c,.4))}; // manta
const teles=(x,y,d=1)=>{for(const k of [-5,0,5])L(x,y-12,x+k,y,MA);L(x-d*6,y-10,x+d*9,y-19,LA,4);L(x-d*6,y-12,x+d*8,y-20,LL);EQ(x+d*8-3,y-23,7,LO);EQ(x+d*8-2,y-22,5,'#a8dcec')};
const ST=cordel(318,-130,394,-116,10,6),SU=cordel(204,-140,39,-102,16,12);
const G4={w:420,perfil:[[146,18,42,3]],
fondo(w){const py=x=>-rd(perfilE(G4,x));almena(8,w-8,py);
  // la casilla de la escalera: por acá se sale a la noche
  sil(18,-64,42,64,P2,41);R(18,-64,3,64,P3);R(56,-64,4,64,P1);pg('#35578c',12,-63,39,-104,66,-63);pg('#4a74ac',12,-63,39,-104,36,-63);for(let i=0;i<4;i++)R(16+i*5,-68-i*8,46-i*10,1,'#28446f');R(12,-64,54,3,LA);R(38,-114,2,11,LO);michi(39,-113,{c:1});EB(27,-32,24,20,LO);R(27,-22,24,22,LO);EB(29,-30,20,18,'#ffca78');R(29,-21,20,21,'#ffca78');for(let i=0;i<5;i++)R(30+i*3,-3-i*3,19-i*3,3,'#c8823c');EQ(33,-55,12,LO);EQ(35,-53,8,'#ffe0a0');R(38,-54,1,9,LO);halo(39,-16,26);
  mago(58,0,{c:Kz,m:Kv,h:'#5a4a5c',p:1,pe:'#c8c4c0',br:[[3,12],[9,10]]});R(62,-13,11,2,P4);EQ(63,-17,4,LL);EQ(67,-17,4,'#d87c50'); // la merienda del turno
  for(const x of [78,142]){L(x,0,111,-42,MO,4);L(x-1,0,110,-42,MA,2)}R(70,-3,82,3,MO);
  L(204,-140,150,-16,LO);R(199,-150,9,132,MO);R(199,-150,3,132,'#a87c58');for(let y=-140;y<-24;y+=17)R(198,y,11,3,LO);pg(P1,190,-18,195,-30,212,-30,217,-18);R(195,-30,17,1,P4);
  tl(MO,6,203,-108,296,-153);tl('#a87c58',2,203,-111,296,-156);L(203,-150,296,-156,LO);for(const x of [226,250,274])L(x,-119-(x-226)*.48,x,-151-(x-226)*.05,MA,2);EQ(290,-161,13,LO);EQ(292,-159,9,LA);EQ(198,-157,11,LO);EQ(200,-155,7,LA);
  michi(180,-15,{c:2});
  // el tablero de las estrellas: una llave por constelación
  g.save();g.translate(-6,0);R(326,-76,72,58,LO);R(328,-74,68,54,'#24386c');R(328,-74,68,1,AZ);for(const l of [[334,-62,342,-68,350,-60,346,-50,336,-52],[358,-66,366,-58,374,-66,384,-60,390,-68]]){tl('#5a7ab0',1,...l);for(let i=0;i<l.length;i+=2)R(l[i]-1,l[i+1]-1,3,3,i%4?'#fff0a0':LU)}for(let i=0;i<4;i++){R(354+i*10,-48,6,12,P1);R(354+i*10,-48,6,1,P3);L(357+i*10,-41,357+i*10+(i%2?2:-2),i%2?-37:-47,LL,2);R(355+i*10,-32,4,4,i%2?'#6a5470':VA)}
  g.restore();for(const [x,y] of [[317,-134],[393,-120]]){R(x,y,3,-18-y,MO);R(x,y,1,-18-y,MA)}TL(ST,LO,1);TL(SU,LO,1);
  corn(0,-32,14);pilar(0,-24,2);pilar(w-14,-50,-16);for(const [x,y] of [[7,-41],[w-7,-59]])farol(x,y-5);velo(w,-4,'10')},
piso(w,h){losa(w,h,{s:17,c:'#4c5682'});
  nicho(34,34,70,30,(x,y)=>{for(let i=0;i<2;i++){const X=x-30+i*34;R(X,y-6,28,2,MA);R(X,y-9,3,9,MA);R(X+25,y-6,3,6,MA);R(X+3,y-8,7,2,LU);michi(X+8,y+7-15+7,{c:i*2,z:1});R(X+4,y-9,23,5,i?Kb:VO);R(X+4,y-9,23,1,cl(i?Kb:VO,.3))}txt('Z',x+14,y-26,P3)}); // el turno de la mañana duerme
  nicho(212,34,84,32,(x,y)=>{for(let i=0;i<6;i++){const X=x-34+i*13;L(X,y-29,X,y-20+i%2*4,LO);est(X,y-15+i%2*4,5,[Kw,'#f8c0a0','#c8f0e0'][i%3])}raton(x-16,y,1,'#c0bcc8',RO);R(x-4,y-7,18,7,MA);R(x-4,y-7,18,1,LL);raton(x+24,y,-1,Kd2,VO)}); // depósito de repuestos
  nicho(344,36,46,26,(x,y)=>{R(x-8,y-14,16,2,LA);R(x-8,y-2,16,2,LA);pg('#a8dcec',x-6,y-12,x+6,y-12,x+1,y-7,x+6,y-2,x-6,y-2,x-1,y-7);pg(LL,x-3,y-10,x+3,y-10,x,y-7);pg(LL,x-5,y-2,x,y-6,x+5,y-2);vela(x+17,y)})},
vivo(w,t){const f=fl(t*4)%4,s=sin(t*.7),Y=rd(-112+s*3);
  // la rueda de caminar, con dos del gremio adentro
  DM('rc'+f,()=>draw(75,75,()=>{const a=-f*PI/16;EQ(0,0,75,MO);EQ(2,2,71,MA);EQ(5,5,65,'#2c3a68');for(let i=0;i<8;i++){const b=a+i*PI/4;L(37,37,37+cos(b)*32,37+sin(b)*32,'#6c5860',3)}for(let i=0;i<32;i++){const b=a+i*PI/16;R(37+cos(b)*33-1,37+sin(b)*33-1,3,3,'#b8906a')}EQ(31,31,13,LO);EQ(33,33,9,LA);
    mago(27,68,{c:'#3a8a84',m:'#e8d8b0',h:Kb,ht:1,p:0,br:[[-5,14-f%2*3],[7,11+f%2*3]]});mago(46,68,{c:'#c89048',m:Kd,h:'#4a5a9c',p:2,la:1,br:[[-5,11+f%2*3],[7,14-f%2*3]]});R(f%2?24:27,66,3,2,NE);R(f%2?47:43,66,3,2,NE)}),74,-77);
  L(111,-40,203,-152,LL);L(296,-154,296,Y-39,LL,2);
  // la luna, con su arnés
  DM('lz',()=>draw(140,140,()=>{for(const [r,c] of [[70,'10'],[56,'18'],[45,'20']])EQ(70-r,70-r,r*2,'#d8e6ff'+c);D(luna(36),34,34);for(const k of [-1,1]){tl(LA,2,70,31,70+k*17,38,70+k*30,54);EQ(70+k*32-3,52,6,LO)}EQ(66,26,9,LO);EQ(68,28,5,LL)}),226,Y-70);
  const n=s>0?1:0;DM('cap'+n,()=>draw(40,42,()=>{mago(20,41,{c:Kb,m:'#f0e4c8',h:'#3e6a8c',p:3,pe:'#5a3a34',la:1,br:n?[[-10,1],[10,1]]:[[-10,14],[10,14]]});for(const k of [-1,1]){const x=20+k*10,y=n?20:33;L(x,y+1,x+k*2,y-9,LO);pg(k>0?RO:LL,x+k*2,y-9,x+k*9,y-6,x+k*2,y-2)}}),214,-59);
  // las estrellas del cordel se prenden de a una
  const q=fl(t*3)%24;[...SU.slice(1,12),...ST.slice(1,6)].forEach(([x,y],i)=>{const e=q>i;DM('sl'+e,()=>draw(19,19,()=>{if(e){EQ(0,0,19,'#fff0a020');EQ(4,4,11,'#fff0a030')}est(9,9,5,e?Kx:'#7484b0')}),x-9,y-6)});
  DM('ta'+(q%6>2),()=>draw(26,30,()=>mago(10,29,{c:'#5a7ab0',m:LA,h:'#8a5a48',ga:1,p:1,br:[[-5,13],[11,q%6>2?4:9]]})),330,-47)},
piezas:[{x:258,f:()=>S(62,54,()=>{ // cajón de estrellas y farol de señales
  R(1,30,60,24,'#d8743c');for(const y of [30,38,46])R(1,y,60,1,'#8a4428');R(1,30,5,24,'#f0a05c');R(56,30,5,24,'#a04c2c');EQ(22,33,18,'#24386c');est(30,41,7,Ke2);R(0,27,62,3,CR);
  R(30,5,28,22,'#2e8a88');R(30,5,3,22,'#6ad0b8');R(54,5,4,22,Ky);EQ(36,8,16,LO);EQ(38,10,12,Kx);R(28,2,32,3,CR);for(const [x,y] of [[8,22],[18,21]])est(x,y,6,x>10?'#ffb89c':Kw)}),pl:[[0,62,28],[28,60,53]]}],
obst:[
 {b:'wk',v:26,x:120,n:2,fps:6,hb:[13,13],f:i=>S(17,18,()=>{ // una estrella que llega tarde
   R(i?4:6,13,2,5,'#3a4a8c');R(i?11:9,13,2,5,'#3a4a8c');est(8,8,9,'#ff7a5c');est(8,8,6,'#ffb08c');R(5,7,2,3,INK);R(9,7,2,3,INK);R(7,11,2,1,INK);R(0,i?9:7,2,2,'#ffe0c8');R(15,i?7:9,2,2,'#ffe0c8')})},
 {b:'st',x:222,hb:[18,12],f:()=>S(20,13,()=>{ // carretel de soga
   R(3,2,14,9,'#ffc860');for(let i=0;i<5;i++)R(4+i*3,2,1,9,'#c8782c');for(const x of [0,16]){R(x,0,4,13,'#e8485c');R(x,0,1,13,'#ff9a9c');R(x+1,5,2,3,'#7a1c3c')}})},
 {b:'fl',v:56,y:[8,8],x:320,n:2,fps:7,f:i=>S(24,15,()=>{ // lechuza mensajera
   pg('#1c8a94',9,7,24,i?1:10,22,i?6:15,12,11);EB(3,2,14,12,'#3ec8c8');EB(5,6,9,8,'#fff0d0');for(let j=0;j<3;j++)R(7+j*2,9+j%2*2,1,1,'#c8783c');pg('#1c8a94',7,6,18,i?-3:9,21,i?2:15,13,11);pg('#3ec8c8',2,4,1,-1,6,2);pg('#3ec8c8',9,2,13,-1,13,4);EQ(1,2,6,Ke2);EQ(7,2,6,Ke2);R(3,4,2,3,INK);R(9,4,2,3,INK);pg('#ff8a3c',5,6,9,6,7,10);R(8,12,6,3,CR);R(10,13,2,1,'#e8485c')})}
]};
CAS.esc.azotea=G4;
/* cola: el gremio mira su noche desde las almenas */
CAS.esc.cola={w:240,
fondo(w){almena(0,w,()=>0);R(119,-52,3,52,LO);R(114,-3,13,3,LO);farol(120,-64);
  banda(52,0,'#b8544c');mago(44,-1,{c:Ka2,h:'#5a4a8c',p:0,sit:1});mago(60,-1,{c:'#c89048',p:2,la:1,sit:1,d:-1,h:'#4a7a94',ht:1});michi(76,0,{c:0});
  teles(166,0,1);mago(154,0,{c:Kb,p:1,h:'#e0c078',ht:1,br:[[4,10],[6,9]]});banda(204,0,'#3e6aa0');dorm(204,-3,3);raton(218,-3,-1,'#c0b8c4',RO);
  for(const [x,k] of [[14,2],[98,1],[184,2]]){pot(x,0,9);L(x,-9,x,-16,HL,2);hoja(x-3,-13,3,1);hoja(x+3,-12,3,0);flor(x,-18,k,4)}velo(w,-4,'0c')},
piso(w,h){losa(w,h,{s:23,q:1,c:'#4c5682'});for(const x of [30,150])nicho(x,34,44,28,(X,y)=>{if(x<99){R(X-14,y-9,28,2,MA);R(X-12,y-7,2,7,MA);R(X+10,y-7,2,7,MA);D(luna(5),X-5,y-20);raton(X-16,y,1);vela(X+17,y)}else{dorm(X-2,y,2);est(X+14,y-6,5,Kw);est(X+10,y-22,3)}})},
vivo(w,t){for(let i=0;i<8;i++){const x=12+hs(i,120)*216+sin(t*.6+i*2)*10,y=-34-hs(i,121)*50+sin(t+i)*6;if(sin(t*2+i*1.9)>-.3)R(x,y,1+i%2,1,'#fff4a0')}
  const n=fl(t*1.5)%4<1?1:0;DM('sa'+n,()=>draw(22,26,()=>michi(9,25,{c:3,pie:1,h:Kb,br:[[-7,14],n?[9,2]:[8,14]]})),130,-25)}
};
}


/* ============ Castillo Arcano, la calle: el mercado de lámparas, la puerta del gremio y el jardín de los telescopios ============ */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),rz=Math.sqrt,hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)};
const P0='#343a5c',P1='#4a5378',P2='#6a76a0',P3='#93a0c8',P4='#c4cee6',LA='#d8a24a',LO='#8e6638',LL='#f6d88c',BR='#ff9a4a',LU='#f2f0dc',LS='#c6cbd6',VA='#6ad0b8',VO='#2e7a78',C0='#141a3e',C1='#2c3a78',NE='#1e2448',MA='#8a6248',MO='#5c4444',CR='#fff4d8',RO='#e8604c',AZ='#3f78c8';
const Ka='#ffd060',Ka2='#4a8a84',Kb='#c86454',Kb2='#56628e',Kc='#ffffff',Kd='#5a7a94',Kd2='#a8a4b8',Ke='#b08058',Ke2='#ffe070',Kf='#6673a0',Kf2='#7a88b4',Kg='#8a5c48',Kx='#fff4b8',Ky='#1c5c64',Kz='#a8584c',Kw='#ffe88a',Kv='#e8e0d0',Ku='#1c2244',Kt='#4c5884',Ks='#6a5450'; // colores que se repiten
const EQ=(x,y,d,c)=>EB(x,y,d,d,c),W3=(...a)=>words280(...a);
const DM=(k,f,x,y)=>D(memo(k,f),x,y);
const os=(c,k=.25)=>mix(c,C0,k),cl=(c,k=.25)=>mix(c,'#f0f4ff',k);
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q};
const halo=(x,y,r,c='#ffd88a')=>{for(const k of [1,.68,.4])EQ(x-r*k,y-r*k,r*k*2,c+'1c')};
const sil=(x,y,w,h,c,s=0)=>{R(x,y,w,h,os(c,.24));for(let j=0;j*8<h;j++)for(let a=-hs(j,s)*14,i=0;a<w;i++){const n=12+rd(hs(i,j+s)*9),x0=max(0,rd(a)),x1=min(w,rd(a+n-1)),v=hs(i+3,j*3+s);if(x1>x0){const q=v>.8?cl(c,.09):v<.22?os(c,.12):c,b=min(7,h-j*8);R(x+x0,y+j*8,x1-x0,b,q);R(x+x0,y+j*8,x1-x0,1,cl(q,.1));if(v>.93)R(x+x0+3,y+j*8+3,4,1,os(q,.2))}a+=n}};
// pilar de canto: abre y cierra cada escena, queda bien al lado del vacío
const pilar=(x,y0,y1,w=14,c=P2)=>{R(x,y0,w,y1-y0,c);for(let y=y0+6,i=0;y<y1;y+=11,i++){R(x,y,w,1,os(c,.35));R(x,y+1,w,1,cl(c,.2));if(i%3===1)R(x+3,y+5,5,1,os(c,.15))}R(x,y0,2,y1-y0,cl(c,.22));R(x+w-3,y0,3,y1-y0,os(c,.26));R(x-2,y0-5,w+4,5,cl(c,.12));R(x-2,y0-5,w+4,1,P4);R(x-1,y0,w+2,2,os(c,.35));R(x-2,y1-6,w+4,6,os(c,.08));R(x-2,y1-6,w+4,1,P4)};
const corn=(x,y,w,c=P2)=>{R(x,y,w,8,c);R(x,y,w,1,P4);R(x,y+5,w,1,os(c,.3));for(let i=3;i<w-4;i+=10)R(x+i,y+8,5,4,os(c,.15));R(x,y+8,w,1,os(c,.4))};
const farol=(x,y,c='#ffd88a')=>{halo(x,y+5,20,c);R(x-1,y-3,2,3,LO);R(x-4,y,8,2,LA);R(x-3,y+2,6,7,'#fff0b8');R(x-3,y+2,1,7,LO);R(x+2,y+2,1,7,LO);R(x-4,y+9,8,1,LA)};
const cart=(s,x,y,c=NE,f=LL)=>{const w=tw(s)+10,a=rd(x-w/2);R(a-1,y-1,w+2,13,LO);R(a,y,w,11,c);R(a,y,w,1,cl(c,.25));txt(s,x,y+3,f,1,.5);P(a+1,y+5,LA);P(a+w-2,y+5,LA)};
const PIE=['#e8b890','#b87a54','#7a5040','#f0c8a4'];
// gente del gremio, 21 px sin gorro. o: p piel, c ropa, m delantal, h gorro (color) y ht tipo, pe pelo, d lado, br manos, sit sentado, ga antiparras
const mago=(x,y,o={})=>{const d=o.d||1,p=PIE[o.p||0],c=o.c||VO,T=y-(o.sit?15:21),pe=o.pe||'#4a3a44';
  (o.br||[[-5,14],[5,14]]).forEach((m,i)=>{if(!i&&o.tras!==0){L(x-3,T+8,x+m[0],T+m[1],os(c,.28),2);R(x+m[0],T+m[1],2,2,p)}});
  if(o.sit){R(x-3,T+13,d*8>0?9:7,2,os(c,.3));R(x+(d>0?4:-5),T+13,2,6,os(c,.4))}else{R(x-3,T+15,2,5,'#3c4468');R(x+1,T+15,2,5,'#3c4468');R(x-3,T+20,3,1,NE);R(x+1,T+20,3,1,NE)}
  R(x-4,T+7,8,o.sit?7:9,c);R(x-4,T+7,1,8,cl(c,.2));R(x+3,T+7,1,9,os(c,.22));if(o.m){R(x-2+(d>0?1:0),T+9,5,o.sit?5:8,o.m);R(x-2+(d>0?1:0),T+12,5,1,os(o.m,.18));P(x+d,T+8,o.m)}
  EQ(x-4,T,8,p);R(x-4,T,8,2,pe);R(d>0?x-4:x+2,T,2,o.la?9:5,pe);P(x+(d>0?1:-2),T+4,INK);P(x+(d>0?3:-4),T+4,INK);if(o.bar){R(x+(d>0?0:-4),T+6,4,3,o.bar)}
  if(o.ga){R(x-4,T+3,8,2,LO);R(x+(d>0?0:-4),T+3,2,2,'#bce8f0');R(x+(d>0?3:-1),T+3,1,2,'#bce8f0')}
  if(o.h){if(o.ht===1){EB(x-4,T-2,8,5,o.h);R(x-4,T,8,1,os(o.h,.2))}else{pg(o.h,x-4,T+1,x-d,T-8,x+4,T+1);R(x-6,T,12,1,cl(o.h,.12));R(x-3,T-1,7,1,LA);P(x-d*2,T-8,o.h)}}
  const m=(o.br||[0,[5,14]])[1];if(m){L(x+2,T+8,x+m[0],T+m[1],cl(c,.08),2);R(x+m[0],T+m[1],2,2,p)}};
const GT=['#d89a60','#565e7c','#e8dccc','#a4a8bc','#8a6a58'];
// michi sentado (16) o parado (19), de frente
const michi=(x,y,o={})=>{const c=GT[o.c||0],l=cl(c,.45),s=os(c,.3),h=o.pie?19:16,T=y-h;tl(s,2,x+4,y-2,x+8,y-3,x+9,y-9);if(o.pie){R(x-4,y-5,3,5,c);R(x+1,y-5,3,5,c);R(x-4,T+9,8,8,o.m||c)}else EB(x-5,y-9,11,9,o.m||c);if(!o.m)EB(x-2,y-8,5,6,l);
  pg(c,x-6,T+5,x-6,T-3,x-1,T+1);pg(c,x+1,T+1,x+6,T-3,x+6,T+5);P(x-5,T,'#e8a0a0');P(x+4,T,'#e8a0a0');EB(x-6,T,12,10,c);R(x-1,T,2,2,s);EB(x-3,T+5,6,4,l);if(o.z){R(x-4,T+4,2,1,INK);R(x+2,T+4,2,1,INK)}else{R(x-4,T+3,1,2,INK);R(x+3,T+3,1,2,INK)}R(x-1,T+5,2,1,'#c8646a');if(o.h){EB(x-3,T-2,6,4,o.h);R(x-4,T+1,8,1,os(o.h,.2))}
  (o.br||[]).forEach((m,i)=>{L(x+(i?3:-4),T+10,x+m[0],T+m[1],c,2);R(x+m[0],T+m[1],2,2,l)})};
const dorm=(x,y,k=0)=>{const c=GT[k],s=os(c,.3);EB(x-8,y-7,16,8,c);R(x,y-7,1,3,s);R(x+3,y-7,1,3,s);tl(s,2,x+7,y-2,x+2,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-5,y-4,2,1,INK);P(x-6,y-2,'#c8646a')};
const raton=(x,y,d=1,c=Kd2,h)=>{EB(x-4,y-5,8,5,c);EB(x+(d>0?1:-5),y-6,4,4,c);EB(x+(d>0?0:-3),y-8,3,3,'#d0b0b8');P(x+(d>0?4:-5),y-5,INK);L(x-d*4,y-1,x-d*7,y-3,'#c89aa0');if(h)pg(h,x+(d>0?1:-4),y-6,x+(d>0?2:-3),y-11,x+(d>0?4:-1),y-6)};
const estante=(x,y,w)=>{R(x,y,w,2,MA);R(x,y,w,1,Ke);for(const a of [x+3,x+w-5])pg(MO,a,y+2,a+3,y+2,a,y+6)};
const velo=(w,y,k='18')=>encima(()=>{for(let i=0;i<4;i++)R(-24,y-62+i*14,w+48,62-i*14,'#8aa0d0'+k)}); // aire detrás de lo que se juega
const HJ='#2f7268',HL='#4c9a80',HO='#1f4c54',FE='#3d807e',FK='#74b8ac';
const hoja=(x,y,r,k=0)=>{const c=[HJ,HL,HO,'#3a8674'][k%4];EB(x-r,y-r*.7,r*2,r*1.4,c);P(x-r*.4,y-r*.4,cl(c,.25))};
const pot=(x,y,h=8,c='#b86c50')=>{pg(c,x-h*.6,y-h,x+h*.6,y-h,x+h*.4,y,x-h*.4,y);R(x-h*.7,y-h-1,h*1.4,2,cl(c,.2));R(x+h*.2,y-h+1,h*.25,h-1,os(c,.2))};
const est=(x,y,r,c='#fff0a0')=>{const l=[];for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?r*.48:r;l.push([x+.5+cos(a)*q,y+.5+sin(a)*q])}PG(l,c)};
/* ---------- piezas de la calle ---------- */
// chicos del barrio: 14 px sin gorro
const nene=(x,y,o={})=>{const d=o.d||1,p=PIE[o.p||0],c=o.c||VO,T=y-14;R(x-2,y-3,2,3,'#3c4468');R(x+1,y-3,2,3,'#3c4468');R(x-3,T+6,6,6,c);R(x-3,T+6,1,6,cl(c,.2));EQ(x-4,T-1,8,p);R(x-4,T-1,8,2,o.pe||'#4a3a44');R(d>0?x-4:x+2,T,2,o.la?6:3,o.pe||'#4a3a44');P(x+(d>0?1:-2),T+3,INK);P(x+(d>0?3:-4),T+3,INK);if(o.h){pg(o.h,x-4,T,x-d,T-6,x+4,T);R(x-5,T-1,10,1,cl(o.h,.2))}for(const m of o.br||[]){L(x+d*2,T+7,x+m[0],T+m[1],cl(c,.1),2);R(x+m[0],T+m[1],2,2,p)}};
// tejado de pizarra con tejas y aleros; k corre la punta (las casas de acá están un poco torcidas)
const techo=(x,y,w,h,c,k=0)=>{for(let j=0;j<h;j++){const u=1-j/h,a=x-4+(w+8)/2*(1-(1-u)**.86)+0,q=(w/2+4)*(1-j/h)**.86,m=x+w/2+k*j/h;R(m-q,y-j,q*2,1,j%5===0?os(c,.35):j%5===4?cl(c,.18):c);if(j%5<4)for(let i=fl((m-q)/7)*7+(fl(j/5)%2)*3;i<m+q;i+=7)if(i>m-q)R(i,y-j,1,1,os(c,.3));R(m-q,y-j,min(3,q),1,cl(c,.28))}R(x-6,y,w+12,2,LO);R(x-6,y,w+12,1,LA)};
const cono=(x,y,r,h,c)=>{for(let j=0;j<h;j++){const q=r*(1-j/h)**1.12;R(x-q,y-j,q*2,1,j%6===0?os(c,.3):c);R(x-q,y-j,max(1,q*.5),1,j%6===0?c:cl(c,.2));R(x+q*.45,y-j,q*.55,1,os(c,.24))}R(x-r-1,y,r*2+2,2,LA);R(x-r-1,y+2,r*2+2,1,LO)};
const torre=(x,y0,y1,w,c)=>{sil(x,y0,w,y1-y0,c,x+7);R(x,y0,4,y1-y0,'#c8d8ff22');R(x+w*.62,y0,w*.38,y1-y0,C0+'30');R(x+w*.82,y0,w*.18,y1-y0,C0+'38')};
const vent=(x,y,w,h,l=1)=>{const c=l?'#ffc868':'#27355f';EB(x-1,y-1,w+2,w+2,P3);R(x-1,y+w/2,w+2,h-w/2+1,P3);EB(x,y,w,w,c);R(x,y+w/2,w,h-w/2,c);if(l){R(x+1,y+h*.55,w-2,h*.45-1,'#ffe0a0')}R(x+w/2,y,1,h,Kb2);R(x,y+h/2,w,1,Kb2);R(x-2,y+h,w+4,2,P4)};
const lamp=(x,y,k,c)=>{halo(x,y+5,12,c);R(x-1,y-2,2,3,LO);if(k===0){EQ(x-4,y,9,os(c,.2));EQ(x-3,y+1,7,c);EB(x-2,y+2,3,3,CR);R(x-2,y+9,5,1,LA)}else if(k===1){pg(LA,x-4,y+2,x,y-1,x+5,y+2);R(x-3,y+2,7,8,c);R(x-1,y+3,3,6,CR);R(x-3,y+2,1,8,LO);R(x+3,y+2,1,8,LO);R(x-4,y+10,9,1,LA)}else{pg(os(c,.15),x+.5,y,x+5,y+6,x+.5,y+13,x-4,y+6);pg(c,x+.5,y+2,x+4,y+6,x+.5,y+11,x-3,y+6);R(x,y+4,1,4,CR)}};
const fras=(x,y,c,h=11)=>{const w=rd(h*.7);EB(x-w,y-h-1,w*2,h+3,c+'20');R(x-w/2,y-h+2,w,h-2,os(c,.45));R(x-w/2+1,y-h*.65,w-2,h*.65-1,c);R(x-w/2+1,y-h*.65,w-2,1,cl(c,.6));R(x-w/2,y-h+3,1,h-4,P4);R(x-w/2+1,y-h,w-2,2,Ke)};
const toldo=(x,y,w,a,b)=>{for(let i=0;i<w/8;i++){const c=i%2?a:b,x0=x+i*8;pg(c,x0+2,y-9,x0+(i>w/16?8:10),y-9,x0+8,y,x0,y);R(x0,y,8,3,c);EB(x0,y+1,8,5,c);R(x0,y,8,1,os(c,.2))}R(x+1,y-10,w-1,2,LO);R(x+1,y-10,w-1,1,LA)};
const cuerda=(x,y,X,Y,b,n,f)=>{let a=null;for(let i=0;i<=n*4;i++){const u=i/(n*4),p=[x+(X-x)*u,y+(Y-y)*u+4*b*u*(1-u)];if(a)L(a[0],a[1],p[0],p[1],'#8a7a70');a=p}for(let i=1;i<n;i++){const u=i/n;f(rd(x+(X-x)*u),rd(y+(Y-y)*u+4*b*u*(1-u))+1,i)}};
const seto=(x,y,w,h,s=1)=>{R(x+2,y-h+2,w-4,h-2,HJ);for(let i=0;i<w*h/34;i++){const a=x+3+hs(i,s)*(w-6),b=y-h+3+hs(i,s+9)*(h-5),u=(b-(y-h))/h;EB(a-3,b-2,6,5,u<.3?HL:u>.7?HO:hs(i,s+3)>.5?'#38867a':HJ)}for(let i=0;i<w;i+=4)EB(x+i-1,y-h-hs(i,s)*2,6,5,HL)};
const bola=(x,y,r,s=1)=>{EQ(x-r,y-r,r*2,HO);EQ(x-r,y-r,r*1.85,HJ);for(let i=0;i<r*2.4;i++){const a=hs(i,s)*6.28,q=rz(hs(i,s+5))*r*.86,X=cos(a)*q,Y=sin(a)*q;EB(x+X-2,y+Y-2,4,4,X+Y<-r*.25?HL:X+Y>r*.45?HO:'#38867a')}};

/* == EL MERCADO: la lampara a medida y el puesto de frascos de luz */
const T1={w:300,
fondo(w){
 // casa de la lamparera: planta de piedra, piso alto de madera que se asoma, tejado torcido
 sil(8,-52,104,52,P1,2);R(8,-52,3,52,P2);R(109,-52,3,52,P0);
 R(4,-98,112,46,'#6c5c68');R(4,-98,112,1,'#8c7c84');for(const x of [4,34,80,112])R(x,-98,4,46,MO);for(const y of [-98,-76,-55])R(4,y,112,3,MO);R(4,-55,112,1,MA);tl(MO,3,8,-56,33,-75);tl(MO,3,111,-56,84,-75);for(let x=8;x<112;x+=12)R(x,-52,5,4,MO);
 techo(4,-99,112,44,'#3f5f98',9);sil(84,-140,13,24,'#7a5a62',4);R(82,-142,17,3,P3);for(let i=0;i<4;i++)EB(88+i*4,-150-i*3,8+i,6,'#c8d4f02a');
 // buhardilla con alguien que cuelga la luna de papel
 pg('#2c4678',38,-101,54,-124,70,-101);pg('#5a7ab8',38,-101,54,-124,57,-120,43,-101);R(44,-114,20,13,MO);R(46,-112,16,11,'#ffc868');R(54,-112,1,11,MO);R(50,-106,6,5,'#8a5c48');EB(50,-110,6,5,PIE[1]);R(42,-101,24,2,LA);
 for(const x of [14,88]){R(x,-93,18,16,MO);R(x+2,-91,14,13,'#ffc868');R(x+2,-85,14,7,'#ffdf9c');R(x+8,-91,2,13,MO);R(x+2,-86,14,1,MO);R(x-1,-77,20,2,MA)}dorm(98,-77,0);for(let i=0;i<4;i++){hoja(15+i*5,-79,3,i);P(15+i*5,-81,[RO,LU,LL][i%3])}R(13,-78,20,4,'#a05c48');
 R(40,-94,38,36,MO);R(42,-92,34,32,'#e8a858');R(42,-76,34,16,'#ffd48a');for(const x of [53,64])R(x,-92,1,32,MO);R(42,-77,34,1,MO);R(38,-59,42,3,MA);mago(50,-60,{c:'#5c4a70',m:'#e0c890',p:3,la:1,br:[[9,9],[11,12]]});R(60,-72,3,8,LA);EQ(57,-79,9,VA);P(60,-76,CR);
 // el local: vidriera llena de lámparas, puerta con campanilla
 R(14,-42,64,30,'#33305a');R(14,-42,64,1,Ku);R(14,-14,64,14,MA);R(14,-14,64,2,Ke);for(let i=0;i<4;i++)R(17+i*16,-10,13,8,MO);R(16,-26,60,2,Ke);for(let i=0;i<7;i++){const x=20+i*9;lamp(x,-40+i%2*2,i%3,[BR,Ka,VA,'#f0b0a0',Ka,'#a8d0ff',BR][i]);lamp(x-1,-25,(i+1)%3,['#a8d0ff',BR,Ka,VA,Ka,BR,'#f0b0a0'][i])}R(13,-43,2,43,LO);R(77,-43,2,43,LO);
 R(85,-34,20,34,MO);EB(85,-40,20,14,MO);R(87,-33,16,33,VO);EB(87,-38,16,12,VO);EB(90,-34,10,10,'#ffc868');R(90,-29,10,4,'#ffdf9c');R(94,-34,1,9,MO);P(100,-15,LL);R(89,-20,12,1,Ky);R(89,-9,12,1,Ky);R(83,-1,24,2,P3);
 toldo(10,-41,72,'#c8705c',CR);cart(W3('LÁMPARAS','LAMPS','LÂMPADAS'),58,-66,NE,LL);
 // cordel de faroles que cruza la calle
 R(292,-104,3,104,LO);R(290,-3,7,3,P2);cuerda(116,-88,293,-102,9,10,(x,y,i)=>lamp(x,y+1,i%3,[Ka,BR,VA,'#f0b0a0'][i%4]));EQ(289,-109,9,LO);EQ(291,-107,5,Ka);
 // puesto de frascos: carpa redonda con banderín y estantes que brillan
 R(202,-56,80,56,'#2a2f58');for(const x of [200,280])R(x,-58,4,58,MA),R(x,-58,1,58,Ke);
 for(let r=0;r<3;r++){R(204,-42+r*13,76,2,MA);R(204,-42+r*13,76,1,Ke);for(let i=0;i<9;i++){const c=[VA,Ka,'#a8d0ff','#f09a80',LU][(i*2+r)%5];fras(209+i*8.4,-42+r*13,c,[10,8,11,7][(i+r)%4])}}
 R(198,-15,88,15,MA);R(198,-17,88,3,Ke);R(198,-17,88,1,'#d8a878');for(let i=0;i<5;i++)est(208+i*17,-7,4,i%2?LA:'#a88868');
 for(let j=0;j<28;j++){const q=j<22?46-j*1.35:46-22*1.35-(j-22)*2.2;for(let i=0;i<8;i++){const a=242-q+q*2*i/8,b=q*2/8;R(a,-58-j,b+1,1,i%2?'#d8d4c4':'#3f8a88')}}for(let i=0;i<12;i++)EB(196+i*7.8,-61,8,8,i%2?'#d8d4c4':'#3f8a88');R(196,-60,93,1,Ky);R(241,-96,2,12,LO);pg(RO,243,-96,256,-92,243,-88);
 cart(W3('FRASCOS','JARS','FRASCOS'),242,-74,NE,'#c8f4e4');
 // clientela: la abuela y la nena eligen; un michi quiere la luciérnaga
 mago(220,0,{c:'#7a5a78',m:'#c8b0a0',p:3,pe:'#d8d4d8',ga:1,d:1,br:[[-5,14],[7,12]]});nene(207,0,{c:'#c89048',p:1,la:1,h:'#4a7a94',br:[[9,2]]});
 R(116,-11,14,11,MA);R(116,-11,14,1,Ke);R(116,-6,14,1,MO);michi(123,-11,{c:3});
 velo(w,-2,'12')},
vivo(w,t){const n=fl(t*1.4)%4;
 DM('ven'+(n>1),()=>draw(34,34,()=>mago(15,33,{c:'#3a8a84',m:CR,h:'#5a4a5c',p:2,ga:1,d:-1,br:n>1?[[-9,3],[6,14]]:[[-9,8],[6,14]]})),252,-49);if(n>1)DM('vf',()=>draw(17,17,()=>fras(8,15,Ka,11)),250,-59);
 for(let i=0;i<9;i++){const k=(t*.13+i*.111)%1,x=206+hs(i,3)*70+sin(t*1.4+i*2)*5;R(x,-20-k*34,1+i%2,1,[Ka,'#c8f4e4'][i%2])} // luces que se escapan
 const a=t*1.3,x=122+sin(a)*7,y=-37+sin(a*1.7)*6;R(x-2,y-2,5,5,'#fff0a030');R(x-1,y-1,3,3,'#fff0a060');R(x,y,2,2,Kx);
 const q=fl(t*2.2)%3;for(let i=0;i<8;i++)if((i+q)%3===0){const X=116+17.7*(i+1);EQ(X-5,-86+7*sin((i+1)*.314)*2-2,12,'#fff0b01c')}},
piezas:[{x:138,f:()=>S(56,53,()=>{ // carrito de los pedidos: caja, ruedas y la lámpara más linda del barrio
 R(1,29,50,14,'#3f78c8');R(1,29,50,2,'#8ab8f0');R(1,41,50,2,'#24508e');for(let i=0;i<3;i++)est(10+i*16,36,4,Ke2);R(0,26,53,3,CR);L(51,34,56,28,LO,2);
 for(const x of [4,34]){EQ(x,38,15,LO);EQ(x+2,40,11,Ka);EQ(x+4,42,7,'#8a4a34');R(x+7,40,1,11,Ka);R(x+2,45,11,1,Ka)}
 R(3,3,26,2,CR);R(3,5,26,2,'#c84a44');for(const x of [4,26])R(x,5,2,21,LO);EQ(8,9,16,BR);EQ(10,10,12,Ka);EQ(12,12,7,Kx);R(12,7,8,2,LA);R(11,24,10,2,LA);
 R(35,16,12,10,'#e8705c');R(35,16,12,2,'#ffa890');R(40,16,2,10,Ke2)}),pl:[[0,53,26],[2,30,49]]}],
obst:[
 {b:'wk',v:25,n:2,fps:6,x:60,hb:[12,14],f:i=>S(15,19,()=>{ // un farol que salió a dar una vuelta
  R(i?3:5,15,2,4,'#5a3a4a');R(i?10:8,15,2,4,'#5a3a4a');R(i?2:4,18,3,1,'#5a3a4a');R(i?9:7,18,3,1,'#5a3a4a');tl('#e8485c',1,4,3,7,0,10,3);pg('#e8485c',1,5,7.5,1,14,5);R(1,5,13,2,'#ff8a80');R(2,7,11,8,'#fff0a0');R(4,8,7,6,'#ffffe0');R(1,7,2,8,'#e8485c');R(12,7,2,8,'#e8485c');R(1,14,13,2,'#e8485c');R(4,9,2,3,INK);R(8,9,2,3,INK);P(6,13,INK);P(7,13,INK)})},
 {b:'st',x:196,hb:[17,11],f:()=>S(20,13,()=>{ // caja de velas
  for(let i=0;i<4;i++){R(2+i*4.6,3-i%2,3,6,['#fff4d8','#ffb0c0','#fff4d8','#a8f0e0'][i]);R(3+i*4.6,0-i%2,1,3,'#ff8a2c')}R(0,6,20,7,'#e84a8c');R(0,6,20,2,'#ff94c0');R(0,11,20,2,'#a82c60');R(7,8,6,3,CR)})}
]};

/* == LA PUERTA: entra la mercadería del gremio; la grúa de la torre sube cajones de estrellas */
const T2={w:320,
fondo(w){
 // torre redonda de la portera
 torre(10,-104,0,48,P1);R(6,-108,56,6,P2);R(6,-108,56,1,P4);for(let x=8;x<60;x+=9)R(x,-102,5,3,Kf);cono(34,-109,31,38,'#3f6aa4');R(33,-152,2,8,LO);pg(VA,35,-151,46,-148,35,-145);
 vent(28,-94,11,17);vent(20,-62,9,14,0);vent(38,-44,9,14);R(28,-77,13,2,P4);for(let i=0;i<3;i++)hoja(30+i*4,-78,3,i);buho1(34,-108);
 // lienzo de la entrada, con almenas y ronda
 sil(56,-84,136,84,P1,11);R(52,-90,144,7,P2);R(52,-90,144,1,P4);for(let x=54;x<194;x+=10)R(x,-83,5,4,os(P2,.2));for(let x=54;x<190;x+=16){R(x,-101,10,11,P2);R(x,-101,10,1,P4);R(x+8,-100,2,10,P0)}
 // arco con el rastrillo levantado; adentro, el patio iluminado y la escalera
 const X=124;EB(X-37,-74,74,74,P3);R(X-37,-38,74,38,P3);for(let i=0;i<13;i++){const a=PI*i/12;R(X+cos(a)*34-1,-37-sin(a)*34-1,3,3,i%2?P2:P4)}for(let y=-34;y<0;y+=9)for(const x of [X-37,X+31])R(x,y,6,1,Kb2);
 EB(X-31,-68,62,62,'#26305c');R(X-31,-38,62,38,'#26305c');EB(X-22,-54,44,44,'#5c4a5c');R(X-22,-34,44,34,'#5c4a5c');EB(X-15,-44,30,34,'#c8824c');R(X-15,-30,30,30,'#c8824c');EB(X-10,-37,20,26,'#f0b868');R(X-10,-26,20,26,'#f0b868');for(let i=0;i<7;i++)R(X-14+i*2,-3-i*3,30-i*3,3,i%2?'#a86c50':'#8a5c4c');pg('#6a7096',X-31,0,X-15,-9,X+15,-9,X+31,0);for(let i=0;i<4;i++)R(X-26+i*3,-2-i*2,52-i*6,1,'#8088ac');
 chicoL(X-8,-14,'#4a3a58','#3a4a80');chicoL(X+5,-20,'#5a4a50',0);farol(X-24,-34);farol(X+24,-34);
 for(let i=0;i<8;i++){const x=X-28+i*8,y=-37-rz(max(0,31*31-(x-X)**2));R(x,y,2,-46-y,LO);pg(LO,x-1,-46,x+3,-46,x+1,-42)}R(X-29,-54,58,2,LO);
 cart(W3('GREMIO DE LA NOCHE','NIGHT GUILD','GRÊMIO DA NOITE'),X,-88,NE,LL);
 for(const x of [70,166]){R(x,-72,16,2,LO);R(x+1,-70,14,34,x<99?'#2e7a78':'#c8705c');pg(x<99?'#2e7a78':'#c8705c',x+1,-36,x+15,-36,x+15,-30,x+8,-35,x+1,-30);R(x+1,-70,2,36,'#ffffff30');R(x+1,-67,14,1,LL);x<99?est(x+7,-53,5,LL):(EQ(x+3,-59,11,LL),EQ(x+6,-60,9,'#c8705c'))} // estandartes: estrella y luna
 // garita: la portera anota lo que entra
 R(58,-24,22,24,MA);R(58,-24,22,1,Ke);R(60,-21,18,11,Ku);R(56,-10,26,3,Ke);for(let x=61;x<80;x+=5)R(x,-7,1,7,MO);pg('#3f6aa4',54,-24,69,-34,84,-24);R(54,-24,30,2,LA);mago(69,-1,{c:Kz,p:1,h:0,pe:'#3c3448',ga:1,sit:1,br:[[-5,9],[6,9]]});R(56,-10,26,3,Ke);R(58,-7,22,7,MA);for(let x=61;x<80;x+=5)R(x,-7,1,7,MO);R(72,-12,6,2,CR);L(75,-12,78,-16,RO);
 // torre cuadrada de la grúa
 torre(190,-122,0,44,P1);R(186,-127,52,6,P2);R(186,-127,52,1,P4);for(let x=188;x<236;x+=12){R(x,-136,8,9,P2);R(x,-136,8,1,P4)}vent(196,-114,9,14);vent(200,-58,9,14);vent(216,-34,9,14,0);vent(217,-82,9,14);
 R(208,-150,5,26,MA);R(208,-150,1,26,Ke);tl(MA,4,206,-130,308,-138);tl(Ke,1,206,-132,308,-140);tl(MA,3,212,-98,262,-133);tl('#8a7a70',1,210,-149,306,-139);EQ(299,-141,11,LO);EQ(301,-139,7,LA);R(208,-124,22,2,MA);
 // muelle de carga: bultos, balanza y el michi que controla
 for(const x of [238,280])R(x,-44,3,44,MO);R(236,-46,50,3,MA);R(236,-46,50,1,Ke);tl(MO,2,240,-34,250,-44);tl(MO,2,281,-34,271,-44);for(const [x,y,s,c] of [[239,-46,14,'#8a6a58'],[255,-46,12,'#7a5c54'],[242,-60,10,'#9a7860']]){R(x,y-s,s,s,c);R(x,y-s,s,1,cl(c,.3));R(x+s-2,y-s,2,s,os(c,.3));R(x,y-s/2,s,1,os(c,.3));est(x+s/2-.5,y-s/2,3,LA)}dorm(277,-47,4);
 R(290,-4,28,2,Ke);for(const x of [291,302,313])R(x,-2,3,2,MA);raton(295,-4,1,'#b8b4c8',RO);pg(LL,300,-12,306,-10,300,-8);L(300,-12,300,-5,LO);
 michi(18,0,{c:2,h:Ka2,pie:1,m:'#c87a5c',br:[[-7,13],[8,12]]});R(24,-9,7,5,'#d8c0a0');R(26,-9,3,5,RO);
 velo(w,-2,'12')},
vivo(w,t){const s=sin(t*.55),y=rd(-84+s*22);L(304,-137,304,y-12,'#e0d0a0');
 DM('car',()=>draw(24,26,()=>{tl('#e0d0a0',1,12,0,2,10);tl('#e0d0a0',1,12,0,22,10);R(1,10,22,14,Ke);R(1,10,22,1,'#d8a878');R(1,17,22,1,MA);R(1,22,22,2,MA);R(1,10,2,14,MA);R(21,10,2,14,MA);for(const [x,q] of [[6,8],[12,6],[18,8]])est(x,q,4,x===12?'#ffd0b0':Ke2)}),292,y-12);
 for(let i=0;i<4;i++)if(fl(t*3+i)%4===0)R(294+i*6,y-16-i%2*3,2,1,Kx); // chispas que se caen del cajón
 const n=fl(t*3)%2;DM('gru'+n,()=>draw(30,32,()=>{mago(12,31,{c:'#4a6a9c',m:'#c8a070',p:2,h:'#8a5a48',ht:1,br:[[-4,13],[11,n?6:12]]});EQ(18,n?7:12,9,LO);EQ(20,n?9:14,5,LA)}),212,-154+4);
 const q=fl(t*4)%4;DM('ban'+(q%2),()=>draw(14,8,()=>pg(VA,0,1,13,q%2?2:4,0,7)),35,-152);
 const u=(t*9)%64;DM('ron'+fl(t*5)%2,()=>draw(20,30,()=>mago(9,29,{c:'#8a5a58',m:LS,h:'#3e6a8c',p:0,br:[[-5,13],[8,fl(t*5)%2?12:14]]})),96+(u>32?64-u:u),-90-29);for(let x=54;x<190;x+=16)if(x>84&&x<150){R(x,-101,10,11,P2);R(x,-101,10,1,P4);R(x+8,-100,2,10,P0)}},
piezas:[{x:238,f:()=>S(46,29,()=>{ // bolsa de pluma de nube: rebota
 EB(0,5,46,25,'#8a9ad8');R(1,14,44,14,'#8a9ad8');EB(3,6,38,18,'#c0ccff');EB(7,7,22,9,'#e4eaff');R(2,24,42,5,'#6474b4');for(let i=0;i<4;i++)L(7+i*11,10,4+i*13,27,'#7484c4');R(14,15,18,9,CR);R(14,15,18,1,'#ffffff');EB(17,18,6,4,'#8a9ad8');EB(21,16,8,6,'#8a9ad8');R(2,2,42,3,CR);R(2,5,42,2,'#e8705c');for(const x of [1,41]){EB(x-1,1,6,8,'#e8705c');P(x+1,3,'#ffb0a0')}}),pl:[[2,44,26,'b']]}],
obst:[
 {b:'rl',v:31,n:8,fps:10,x:100,f:i=>memo('bar',()=>Array.from({length:8},(_,k)=>S(16,16,()=>{const a=k*PI/4;EQ(0,0,16,'#ff9a3c');EQ(1,1,14,'#c85a24');EB(2,2,10,9,'#e87a34');for(let j=-1;j<2;j++){const X=8-sin(a)*j*4,Y=8+cos(a)*j*4;L(X-cos(a)*5,Y-sin(a)*5,X+cos(a)*5,Y+sin(a)*5,'#8a3418')}EQ(8+cos(a)*4-2,8+sin(a)*4-2,4,'#7af0d0');P(5,3,'#ffe0a0');P(4,4,'#ffe0a0')})))[i]},
 {b:'wk',v:27,n:2,fps:7,x:178,hb:[13,14],f:i=>S(20,19,()=>{ // la gansa que reparte las cartas
  R(i?8:10,15,2,3,'#ff9a2c');R(i?13:11,15,2,3,'#ff9a2c');R(i?6:8,18,4,1,'#ff9a2c');R(i?11:9,18,4,1,'#ff9a2c');EB(5,7,14,10,'#fff8ec');pg('#fff8ec',14,9,20,5,18,12);EB(9,8,9,6,'#d4d8ec');R(4,3,4,9,'#fff8ec');EB(2,0,7,7,'#fff8ec');pg('#ff9a2c',3,3,3,6,-1,5);R(4,2,1,2,INK);R(3,7,6,2,'#e8485c');R(10,10,7,6,'#3f78e0');R(10,10,7,2,'#8ab8ff');P(13,13,Ke2);L(7,8,11,10,'#3f78e0')})}
]};
function chicoL(x,y,c,h){R(x-1,y-6,3,5,c);R(x-1,y-9,3,3,'#a87c5c');if(h)pg(h,x-2,y-8,x+.5,y-13,x+3,y-8)}
function buho1(x,y){EB(x-4,y-9,8,9,'#8a7888');EB(x-3,y-6,6,5,'#b8a8b0');pg('#8a7888',x-4,y-6,x-4,y-11,x-1,y-8);pg('#8a7888',x+1,y-8,x+4,y-11,x+4,y-6);R(x-3,y-7,2,2,LL);R(x+1,y-7,2,2,LL);P(x,y-5,LA)}

/* == EL JARDÍN: figuras de seto y telescopios del tamaño de los chicos */
const T3={w:320,
fondo(w){
 // reja con estrellas y setos del fondo
 for(let x=2;x<w;x+=7){R(x,-34,1,34,Kb2);P(x,-36,LA);P(x,-35,LA)}R(0,-30,w,1,Kf);R(0,-8,w,1,Kf);for(const [x,n,h] of [[0,40,13],[62,44,10],[196,48,12],[262,56,12]])seto(x,0,n,h,x+3);
 for(const x of [0,306]){sil(x,-46,14,46,P2,x);R(x-2,-49,18,4,P3);R(x-2,-49,18,1,P4);EQ(x+2,-60,11,LA);EQ(x+4,-59,6,LL)}
 // luna de seto con su jardinero en la escalera
 R(40,-20,4,20,MO);bola(42,-42,23,4);g.globalCompositeOperation='destination-out';EQ(43,-64,34,'#000');g.globalCompositeOperation='source-over';R(38,-20,3,20,MA);R(33,-7,17,7,'#a85c48');R(32,-9,19,3,'#c87c60');
 for(const k of [-1,1])L(72,-38,72+k*8,0,MA,2);for(let i=0;i<5;i++)R(71-i*1.4-1,-32+i*7,4+i*2.8,1,Ke);R(66,-40,13,2,Ke);
 // observatorio de los vecinos: base de piedra, cúpula verde y telescopio de latón
 sil(98,-54,68,54,P1,5);R(98,-54,3,54,P2);R(162,-54,4,54,P0);R(94,-59,76,6,P2);R(94,-59,76,1,P4);for(let x=97;x<168;x+=9)R(x,-53,5,3,Kf);
 for(let j=0;j<33;j++){const q=33*rz(1-(j/33.5)**2);R(132-q,-60-j,q*2,1,'#3f8f88');R(132-q,-60-j,q*.6,1,'#6abcaa');R(132+q*.5,-60-j,q*.5,1,'#2c6c70')}for(const k of [-.62,-.25,.35,.7])for(let j=0;j<31;j++){const q=33*rz(1-(j/33.5)**2);P(132+q*k,-60-j,'#2c6c70')}R(98,-62,68,3,LA);R(98,-62,68,1,LL);
 pg('#ffc868',134,-62,150,-62,145,-86,136,-92);pg('#ffe0a0',138,-62,146,-62,143,-82,138,-86);tl(LO,9,134,-66,164,-96);tl(LA,7,134,-66,163,-95);tl(LL,2,132,-68,161,-97);tl(LO,9,158,-91,162,-95);EQ(157,-103,13,LO);EQ(159,-101,9,'#a8dcf0');P(162,-99,Kc);EQ(130,-96,5,LA);R(132,-101,1,6,LA);
 EB(119,-37,26,26,P3);R(119,-24,26,24,P3);EB(122,-34,20,20,VO);R(122,-24,20,24,VO);EB(126,-31,12,12,'#ffc868');R(131,-31,1,12,Ky);R(126,-25,12,1,Ky);R(131,-17,1,17,Ky);P(134,-10,LL);R(116,-2,32,2,P4);vent(103,-32,8,13);vent(153,-32,8,13);
 cart(W3('MIRÁ ARRIBA','LOOK UP','OLHE O CÉU'),132,-50,NE,LL);
 // ciprés en espiral y estrella de seto en maceta
 for(let j=0;j<92;j++){const q=11*(1-j/96)*(.78+.3*sin(j*.42));R(196-q,-8-j,q*2,1,j%15<4?HO:HJ);R(196-q,-8-j,q*.8,1,j%15<4?HJ:HL)}R(194,-8,4,8,MO);for(let i=0;i<9;i++){const y=-14-i*9;EQ(195+(i%2?1:-1)*(8-i*.7),y,3,i%3?Ke2:'#c8f4e4')}
 R(290,-26,3,18,MO);est(291,-44,19,HO);est(290,-45,18,HJ);est(289,-46,11,HL);pot(291,0,12,'#4a7a94');for(let i=0;i<7;i++)P(282+hs(i,4)*16,-52+hs(i,5)*15,LU);
michi(84,0,{c:4});
 // farol del sendero
 R(212,-62,2,62,LO);R(209,-3,8,3,LO);farol(213,-74);
 velo(w,-2,'10')},
vivo(w,t){const n=fl(t*2)%2,m=fl(t*.8)%3;
 DM('jar'+n,()=>draw(34,36,()=>{mago(18,35,{c:'#7a6a4c',m:'#5aa89c',p:0,d:-1,h:'#d8b070',ht:1,br:[[4,14],[-8,8]]});for(const k of [-1,1])L(9,23,2+k*(n?3:1),17+k*(n?-3:0),P4)}),55,-75);
 if(n)for(let i=0;i<3;i++)hoja(50-i*3,-40+((t*30+i*9)%34),2,i);
 // turno del telescopio: uno mira, los otros esperan
 DM('tel'+m,()=>draw(74,34,()=>{for(const k of [-6,0,6])L(42,20,42+k,33,MA);L(35,22,53,8,LO,5);L(35,22,52,9,LA,3);EQ(49,3,9,LO);EQ(51,5,5,'#a8dcf0');R(24,29,9,4,Ke);nene(29,29,{c:'#c8705c',p:2,h:'#3e6a8c',br:[[6,5]]});nene(14,33,{c:'#d8a24a',p:0,la:1,pe:'#8a4a34',br:m===1?[[4,-2]]:[[5,10]]});nene(4,33,{c:'#4a8a84',p:3,h:m===2?'#c86454':'#7a5a78',br:[[4,9]]});raton(62,33,-1,'#c0b8c4',m?RO:LA)}),148,-33);
 const q=fl(t*1.6)%5;if(q<2){EQ(153,-107,21,'#c8f0ff20');EQ(158,-102,11,'#c8f0ff40')}
 for(let i=0;i<8;i++){const x=10+hs(i,60)*300+sin(t*.8+i*2)*9,y=-12-hs(i,61)*40+sin(t*1.3+i)*5;if(sin(t*2.2+i*1.7)>-.2)R(x,y,1+i%2,1,Ke2)}},
piezas:[{x:216,f:()=>S(58,50,()=>{ // setos recortados en escalón, con tapa de piedra
 for(const [x,y,w,h] of [[1,28,56,22],[25,5,32,24]]){R(x,y,w,h,'#2f9a62');for(let i=0;i<w*h/22;i++){const a=x+hs(i,x)*(w-5),b=y+hs(i,x+7)*(h-4);EB(a,b,5,4,(b-y)/h<.35?'#6ad67c':(b-y)/h>.7?'#1f6e54':'#3fb46c')}}
 R(0,25,58,4,CR);R(0,28,58,1,'#c0a878');R(23,2,35,4,CR);R(23,5,35,1,'#c0a878');for(const [x,y,c] of [[7,36,'#ff8aa8'],[18,42,'#fff4c0'],[31,12,'#fff4c0'],[44,17,'#ff8aa8'],[38,38,'#ff8aa8'],[50,43,'#fff4c0']]){R(x-1,y,3,1,c);R(x,y-1,1,3,c);P(x,y,'#ffb02c')}}),pl:[[0,58,24],[23,58,47]]}],
obst:[
 {b:'wk',v:20,n:2,fps:3,x:80,hb:[17,12],f:i=>S(22,15,()=>{ // caracol con faja
  EB(0-i,11,21+i,4,'#ffe070');R(1-i,6,4,7,'#ffe070');EB(0-i,4,6,6,'#ffe070');L(1-i,4,0-i,1,'#ffe070');L(4-i,4,5-i,1,'#ffe070');P(0-i,0,INK);P(5-i,0,INK);P(1-i,7,INK);EQ(6,0,14,'#f0588c');EQ(8,1,11,'#ff94b4');EQ(9,3,8,'#f0588c');EQ(11,5,5,'#ffd0dc');P(13,7,'#a82c60')})},
 {b:'st',x:196,hb:[17,12],f:()=>S(20,15,()=>{ // cantero de tulipanes
  for(let i=0;i<4;i++){R(3+i*4.6,5,1,5,'#4ac070');const c=i%2?'#ffd83c':'#ff4a4c',x=1+i*4.6,y=i%2;R(x,y+1,5,4,c);P(x,y,c);P(x+2,y,c);P(x+4,y,c);R(x,y+4,5,1,'#c83040')}R(0,9,20,6,'#e8e4f4');R(0,9,20,2,'#ffffff');R(0,13,20,2,'#8a90c4');for(let i=0;i<4;i++)R(2+i*5,11,2,2,'#5a78e0')})}
]};

calleSecreta(48,{pozo:['hole',C0],tramos:[T1,T2,T3],
 cruce:{t:'sube',n:2,f:w=>S(w,21,()=>{ // adoquín encantado: un pedazo de vereda con sus dos faroles
  pg('#39426c',2,6,w-2,6,w-8,14,w*.62,13,w/2,17,w*.38,13,8,14);pg('#56628e',3,5,w-3,5,w-9,11,9,11);R(0,0,w,6,'#8492bc');R(0,0,w,1,CREAM);R(0,1,w,1,P4);R(0,5,w,1,Ku);for(let x=7;x<w-3;x+=9)R(x,2,1,3,'#56628e');est(w/2-.5,10,3,VA);
  for(const x of [rd(w*.2),rd(w*.8)-1]){R(x,10,1,4,LA);R(x-2,14,5,5,Ka);R(x-1,15,3,3,Kx);R(x-2,13,5,1,LO);R(x-2,19,5,1,LO)}})}});
}

camino(48, { st: 'torreMagia', say: ['LA TORRE DE LAS ESTRELLAS', 'THE STAR TOWER', 'A TORRE DAS ESTRELAS'], cartel: [['ESTRELLAS', 'STARS', 'ESTRELAS'], '#4a5378', '#d8a24a', '#6ad0b8'], base: '#1e2550', bajo: '#2a3158',
  salida: () => RK.salida({ wall: '#5c6894', line: '#3c4670', cap: '#d8a24a', capS: '#8e6638', frame: '#f2f0dc', door: '#2e7a78', plain: 1 }),
  p: .92, max: 4, secs: 32, aire: .86, inicio: 'sotano', final: 'azotea', mazo: ['fragua', 'lavadero', 'mapas', 'engranajes', 'vivero', 'lustre'], foto: ['mapas', 20], ...CAS });

