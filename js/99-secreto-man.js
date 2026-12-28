'use strict';
/* ============ Mansión del Susto: la casa a oscuras. Dibujos en MAN.esc.<id>, la calle y el alta al final (motor: 99-caminos y 99-mecanicas) ============ */
const MAN = { esc: {} };

/* ============ Mansión del Susto, camino «La casa a oscuras»: vestibulo (inicio), biblioteca, comedor y retratos ============
   La casa es una pensión: los fantasmas son los inquilinos y las personas, los vecinos nuevos que dan un poco de miedo. */
{
const CR=CREAM,SK=SKINS,M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+2.9)*43758.5453;return q-fl(q)},rz=Math.sqrt;
const N=(n,f)=>{for(let i=0;i<n;i++)f(i)}; // repetir
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),NT=(e,n,p)=>words280(e,n,p);
let brilla=0;
const pon=(k,x,y,w,h,f)=>D(memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h);brilla=1;f();brilla=0})),x-(w>>1),y-h); // pose horneada: x al centro, y al pie
const CI='#3a2848',C2='#5a3c68',TA='#6a4a78',TZ='#4a5a68',MD='#5a3a34',MC='#8a5c4a',ML='#b8846a',VE='#ffd07a',VB='#fff2c4',FA='#dcecf4',DU='#7ae0a0',LA='#d8a656',LB='#94663e',NO='#1c1838',LU='#dfe8f6',LN='#8aa0d8',RJ='#a83a50',RO='#c86a78',PI='#8a82a4',G0='#e8954a',G1='#6a6684',G2='#f0e4d4',G3='#a8a4b8',G4='#c08a5c',
 C0='#ffcf62',C1='#5a3a40',C3='#1a1c42',C4='#3a3a5c',C5='#3a3866',C6='#3a7a78',C7='#fff4dc',C8='#d88a4a',C9='#c85a5a',F0='#ffffff',F1='#7a4030',F2='#5a8ac0',F3='#7a4a7c',F4='#c8c0c8',F5='#f4fbff'; // colores que se repiten
const no=(c,k=.3)=>mix(c,'#181230',k);
const vacio=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='destination-out';f();g.globalCompositeOperation=q}; // hueco: se ve el jardín
const halo=(x,y,r,c='#ffb860',n=4,a='16')=>{N(n,i=>{const k=r*(1-i/n);EB(x-k,y-k,k*2,k*2,c+a)})};
const velo=(x,y,w,h,c='#5a4a88')=>{N(4,i=>R(x-6+i*3,y-6+i*3,w+12-i*6,h+6-i*3,c+'20'))}; // aire detrás de las piezas
/* == la casa: papel, zoc, columnas, techo == */
const tapiz=(x,y,w,h,c,k=0)=>{R(x,y,w,h,c);const a=lt(c,.13),b=no(c,.2);
 if(k===1)for(let i=0;i<w;i+=12){R(x+i,y,min(6,w-i),h,b);for(let j=5;j<h;j+=11)if(i+3<w)P(x+i+2,y+j,a),P(x+i+3,y+j+1,a),P(x+i+1,y+j+1,a),P(x+i+2,y+j+2,a)}
 else for(let j=0,q=0;j<h-8;j+=11,q++)for(let i=q%2*8+3;i<w-8;i+=16){const X=x+i,Y=y+j;if(k===0){R(X+3,Y,2,8,a);R(X+1,Y+2,6,2,a);P(X,Y+1,a);P(X+7,Y+1,a);R(X+2,Y+5,4,1,a);P(X+3,Y+9,b);P(X+4,Y+9,b)}else{R(X+2,Y+4,4,3,a);for(const d of [0,2,5,7])R(X+d,Y+2-(d>1&&d<6?1:0),1,2,a)}} // k 0 flor de lis, k 2 huellitas
 N(3,i=>R(x,y,w,10-i*3,'#181230'+'2c'));N(w/90,i=>{const X=x+hs(i,x)*(w-16),Y=y+h*(.15+hs(i,3)*.5);pg(no(c,.36),X,Y,X+9,Y+2,X+7,Y+9,X+2,Y+7);pg(lt(c,.3),X+9,Y+2,X+13,Y+7,X+7,Y+9)})}; // papel despegado
const zoc=(x,y,w,h,c=MD)=>{R(x,y-h,w,h,c);R(x,y-h,w,2,lt(c,.3));R(x,y-h+2,w,1,no(c,.4));R(x,y-4,w,4,no(c,.22));R(x,y-4,w,1,lt(c,.14));const n=max(1,rd(w/19)),d=w/n;N(n,i=>{const X=rd(x+i*d)+3,W2=rd(d)-6;R(X,y-h+6,W2,h-13,no(c,.26));R(X+1,y-h+7,W2-1,h-14,lt(c,.07));R(X+1,y-7,W2-1,1,lt(c,.2))})};
const col=(x,top,bot,w=12,c=MC)=>{R(x,top,w,bot-top,c);R(x,top,2,bot-top,lt(c,.22));for(const i of [4,7])if(i<w-3)R(x+i,top+12,1,bot-top-22,no(c,.3));R(x+w-3,top,3,bot-top,no(c,.34));for(const [y,h] of [[top,5],[top+7,2],[bot-8,8]]){R(x-0,y,w,h,lt(c,.12));R(x,y,w,1,lt(c,.42));R(x,y+h,w,1,no(c,.45))}R(x+w/2-1,top+1,3,3,LA)};
// techo en corte: cielorraso, tirantes y, encima, la baranda del corredor del primer piso
const techo=(x,y,w)=>{R(x,y-6,w,6,MC);R(x,y-6,w,1,lt(MC,.4));R(x,y-2,w,1,no(MC,.3));R(x,y,w,2,no(MD,.55));for(let i=2;i<w-4;i+=8)R(x+i,y+2,4,2,no(MD,.2));R(x,y-14,w,8,no(MD,.4));for(let i=5;i<w-7;i+=15){R(x+i,y-12,8,6,MD);R(x+i,y-12,8,1,MC);P(x+i+4,y-9,LA)}R(x,y-14,w,2,lt(MC,.2));
 for(let i=3;i<w-3;i+=6){R(x+i,y-24,1,10,MC);R(x+i-1,y-20,3,4,lt(MC,.12))}R(x,y-26,w,2,ML);R(x,y-26,w,1,lt(ML,.35))};
// ventana al jardín: la vista la pinta b.js, recortada con la forma f
const jard=(x,y,w,h,f)=>D(draw(w,h,()=>{f();g.globalCompositeOperation='source-atop';MAN.vista(0,0,w,h);g.globalCompositeOperation='source-over'}),x,y);
/* == luces == */
const llama=(x,y,k=0)=>{R(x-1,y-4,3,4,VE);R(x,y-6-k,1,3,VE);R(x,y-3,1,3,'#fffbe8');P(x-1,y-1,'#f08a4a')};
const vela=(x,y,h=7)=>{R(x-1,y-h,3,h,'#f2e6d4');R(x+1,y-h,1,h,'#c8b4b4');P(x-1,y-h+2,F0);llama(x,y-h)};
const aplique=(x,y,r=26)=>{halo(x,y-10,r);R(x-1,y-4,3,9,LA);EB(x-2,y+3,5,5,LB);tl(LA,1,x-6,y-4,x-5,y,x,y+2,x+5,y,x+6,y-4);for(const d of [-6,6]){R(x+d-2,y-5,5,2,LA);vela(x+d,y-5,5)}};
const lampV=(x,y,r=30)=>{halo(x,y-10,r,'#8af0b0',4,'18');R(x-4,y-2,9,2,LB);R(x,y-10,1,8,LA);pg('#3aa878',x-7,y-9,x+8,y-9,x+5,y-14,x-4,y-14);R(x-4,y-14,9,1,'#a8f4c8');R(x-6,y-9,13,1,VB)}; // lámpara verde de lectura
const luna=(x,y,r)=>{halo(x,y,r*2.1,LU,3,'1c');EB(x-r,y-r,r*2,r*2,'#f4f0dc');EB(x-r*.5,y-r*.5,r*.6,r*.5,'#d8d4c8');EB(x+r*.1,y+r*.1,r*.5,r*.5,'#d8d4c8');EB(x+r*.2,y-r*.6,r*.35,r*.3,'#d8d4c8')};
const rayo=(x0,x1,y0,x2,x3,y1)=>{pg(LU+'16',x0,y0,x1,y0,x3,y1,x2,y1);pg(LU+'12',x0+4,y0,x1-6,y0,x3-10,y1,x2+7,y1)}; // luz de luna que entra
const arcoP=(cx,y,w,h)=>{const r=w/2,p=[[cx-r,y],[cx-r,y-h+r]];for(let i=0;i<=12;i++){const u=i/12;p.push([cx-r+w*u,y-h+r-r*rz(max(0,1-(u*2-1)**2))])}p.push([cx+r,y-h+r],[cx+r,y]);return p};
// ventana alta: se ve el jardín de verdad, con su cruz, cortinas y luna en el vidrio
const vent=(cx,y,w,h,cor)=>{PG(arcoP(cx,y+3,w+8,h+7),no(MC,.12));PG(arcoP(cx,y+3,w+4,h+5),ML);jard(cx-w/2,y-h,w,h,()=>PG(arcoP(w/2,h,w,h),NO));for(let i=1;i<3;i++)R(cx-w/2+i*w/3,y-h+w*.1,1,h-w*.1,ML);for(let j=y-9;j>y-h+w/2;j-=11)R(cx-w/2,j,w,1,ML);R(cx-w/2-5,y,w+10,3,lt(ML,.2));R(cx-w/2-5,y+3,w+10,1,no(MD,.4));
 if(cor)for(const d of [-1,1]){const a=cx+d*(w/2+4);pg(cor,a,y-h-4,a-d*(w*.42),y-h-4,a-d*(w*.3),y-h*.55,a-d*2,y-h*.32,a+d*3,y+4,a+d*5,y+4,a+d*4,y-h-4);pg(no(cor,.3),a-d*2,y-h-4,a-d*w*.2,y-h-4,a-d*w*.16,y-h*.6,a-d*1,y-h*.36);R(a-3,y-h*.33,6,2,LA)}};
const cua=(x,y,w,h,fn,c=LA)=>{R(x-4,y-4,w+8,h+8,no(c,.5));R(x-3,y-3,w+6,h+6,c);R(x-3,y-3,w+6,1,lt(c,.5));R(x-3,y-3,1,h+6,lt(c,.3));R(x-1,y-1,w+2,h+2,no(c,.55));for(const [a,b] of [[x-5,y-5],[x+w+2,y-5],[x-5,y+h+2],[x+w+2,y+h+2]]){R(a,b,3,3,c);P(a,b,lt(c,.6))}D(draw(w,h,()=>fn(w,h)),x,y)};
const cartel=(s,x,y,c='#3a2a4c',f=VE,k=1)=>{const w=tw(s,k)+10,a=rd(x-w/2),h=5*k+8;R(a-1,y-1,w+2,h+2,LB);R(a,y,w,h,c);R(a-1,y-1,w+2,1,lt(LA,.3));txt(s,x,y+4,f,k,.5)};
const alf=(x,y,w,c=RJ)=>{R(x,y-2,w,2,c);R(x,y-2,w,1,lt(c,.3));for(let i=0;i<w;i+=2)P(x+i,y,LA)};
const LI=['#a84a58','#4a6a98','#5a8a6a','#b8844a','#7a5a9c','#c8a468','#3a6a72','#8a4a6a'];
const lomos=(x,y,w,h,s=0)=>{for(let a=0,i=0;a<w-2;i++){const q=2+fl(hs(i,s)*4),v=rd(h*(.62+hs(i,s+5)*.36)),n=min(q,w-a),r=hs(i,s+9),c=no(LI[fl(hs(i,s+3)*8)],.14+hs(i,s+1)*.2);if(r<.05){a+=4;continue}if(r>.93&&a<w-9){for(let k=0;k<3;k++)R(x+a,y-2-k*2,8-k,2,no(LI[(i+k*3)%8],.16));a+=9;continue}R(x+a,y-v,n,v,c);R(x+a,y-v,1,v,lt(c,.22));if(n>2){R(x+a,y-v+2,n,1,r>.5?LA:lt(c,.3));if(v>7)R(x+a,y-3,n,1,no(c,.3))}a+=q}};
const planta=(x,y,s=1,c='#4a8a6a')=>{N(9,i=>{const a=-2.8+i*.31,m=(9+hs(i,x)*5)*s;tl(i%2?c:no(c,.25),i%3?1:2,x,y-7,x+cos(a)*m*.6,y-7+sin(a)*m,x+cos(a)*m*1.1,y-5+sin(a)*m*.75)});pg(LB,x-5,y-8,x+6,y-8,x+4,y,x-3,y);R(x-6,y-9,13,2,LA)};
/* == los que viven acá == */
// fantasma: 19 px, flota apenas. o: d mirada, h alto, c color, b boca ('o','j'), z dormido, br brazos [dx,dy] desde la cabeza, y sus prendas
const fant=(x,y,o={})=>{const h=o.h||19,c=o.c||FA,s=mix(c,'#5a6ab0',.36),d=o.d||1,T=y-h,w=o.w||6,k=o.k||0,e=x+d*2,n=w*2+1;if(brilla)halo(x,T+h*.45,15,'#a8d0f0',2,'18');
 (o.br||[]).forEach((m,i)=>{if(i===0){L(x-d*4,T+10,x+m[0],T+m[1],s,3)}});
 EB(x-w,T,n,w*2+2,c);R(x-w,T+w,n,h-w-3,c);R(d>0?x-w:x+w-1,T+w-1,2,h-w-1,s);N(3,i=>EB(x-w+i*n/3,y-5,n/3+1,5+(i+k)%2,i===(d>0?0:2)?s:c));R(x+d*w*.2-2,T+1,4,1,F0);
 if(o.de){R(x-3+d,T+11,7,h-14,o.de);R(x-w,T+11,n,1,o.de)}
 if(o.z){R(e-4,T+6,3,1,INK);R(e+2,T+6,3,1,INK)}else for(const a of [e-3,e+2]){R(a,T+5,2,3,INK);P(a+(d>0?1:0),T+5,F0)}
 P(e-4,T+8,'#f0a0b8');P(e+4,T+8,'#f0a0b8');if(o.b==='o')EB(e-1,T+9,3,4,'#4a3058');else if(o.b==='j'){R(e-1,T+9,3,2,'#4a3058');P(e,T+10,'#f08aa0')}else R(e,T+9,1,1,'#4a3058');
 if(o.ga){R(e-4,T+4,4,1,LA);R(e+1,T+4,4,1,LA);R(e-4,T+7,4,1,LA);R(e+1,T+7,4,1,LA);P(e,T+5,LA)}if(o.bi){R(e-2,T+9,5,1,o.bi);P(e-3,T+8,o.bi);P(e+3,T+8,o.bi)}
 if(o.mo){pg(o.mo,x-4,T-3,x,T,x-4,T+3);pg(o.mo,x+5,T-3,x+1,T,x+5,T+3);R(x-1,T-1,3,3,lt(o.mo,.4))}if(o.ru)N(4,i=>{EB(x-6+i*3.4,T-2+(i%3?-1:1),4,4,i%2?RO:lt(RO,.3))});
 if(o.ch){R(x-4,T-2,9,3,'#fff8ec');EB(x-6,T-8,8,7,'#fff8ec');EB(x-1,T-9,8,8,'#fff8ec');R(x-4,T,9,1,'#c8c0d0')}if(o.go){pg(o.go,x-5,T+2,x+6,T+2,x-d*2,T-6,x-d*8,T+1,x-d*3,T-2);R(x-5,T+1,11,2,'#f4ecdc');EB(x-d*9-1,T,3,3,'#f4ecdc')}if(o.so){R(x-6,T+1,13,2,o.so);R(x-4,T-4,9,5,o.so);R(x-4,T-1,9,1,LA)}
 (o.br||[]).forEach((m,i)=>{if(i){L(x+d*3,T+10,x+m[0],T+m[1],c,3);P(x+m[0]+1,T+m[1]+2,s)}})};
// persona: 21 px. o: p piel, t ropa, v falda larga, q pelo, l pelo largo, br brazos desde los hombros
const per=(x,y,o={})=>{const d=o.d||1,p=o.p||SK[0],t=o.t||'#5a8a9c',T=y-21,q=o.q||C1,B=o.br||[[-2,6],[2,6]];
 if(o.v)pg(o.v,x-3,T+12,x+4,T+12,x+6,y-1,x-5,y-1);else{R(x-3,y-8,3,7,o.k||'#3e3a5c');R(x+1,y-8,3,7,no(o.k||'#3e3a5c',.2))}R(x-3,y-1,3,1,INK);R(x+1,y-1,3,1,INK);
 if(o.l)R(x-4,T+2,9,9,q);R(x-3,T+7,7,7,t);R(d>0?x-3:x+2,T+7,2,7,no(t,.24));EB(x-3,T,8,8,p);R(x-3,T,8,3,q);R(d>0?x-3:x+3,T,2,5,q);P(x+(d>0?1:0),T+4,INK);P(x+(d>0?4:-2),T+4,INK);if(o.b)EB(x+d,T+5,2,2,'#7a3040');
 if(o.s){R(x-5,T,12,2,o.s);R(x-3,T-3,8,3,o.s);R(x-3,T-1,8,1,lt(o.s,.35))}
 B.forEach((m,i)=>{const a=x+(i?4:-3);L(a,T+8,a+m[0],T+8+m[1],i?lt(t,.12):no(t,.15),2);R(a+m[0],T+8+m[1],2,2,p)})};
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||G0,cl=lt(c,.45),co=no(c,.35),h=o.sit?16:20,T=y-h,B=o.br||[];tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
 if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
 R(x-4,T+9,9,h-13,o.t||c);if(!o.t)EB(x-1,T+10,5,6,cl);else R(x-4,T+12,9,1,lt(o.t,.4));
 pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
 const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);if(o.z){R(e-4,T+5,3,1,INK);R(e+2,T+5,3,1,INK)}else for(const a of [e-3,e+3]){R(a,T+4,1,2,INK);if(o.lu)P(a,T+4,DU)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co);
 B.forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?o.t||c:no(o.t||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,c)=>{const s=no(c,.3);EB(x-8,y-7,16,8,c);EB(x-2,y-6,9,6,lt(c,.12));R(x-1,y-7,1,3,s);R(x+2,y-7,1,3,s);tl(s,2,x+7,y-2,x+3,y-1,x-3,y-1);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-4,y-4,2,1,INK);P(x-6,y-3,'#d06a6a')};
/* == suelos: canto claro, tablas y lo que hay abajo == */
const piso=(w,h,c,k,fn)=>{const B='#4a3c62';R(0,12,w,h,no(B,.5));for(let j=0;j*10<h;j++)for(let a=-fl(hs(j,w)*14),i=0;a<w;i++){const b=13+fl(hs(i+j*31,w)*13),x0=max(0,a),x1=min(w,a+b-1),q=hs(i*3+j,w+1);if(x1>x0){const f=q<.16?no(B,.26):q>.86?lt(B,.1):q>.5?no(B,.08):B;R(x0,12+j*10,x1-x0,9,f);if(x1-x0>5)R(x0+1,12+j*10,x1-x0-3,1,lt(f,.12))}a+=b}
 fn&&fn(h);R(0,0,w,13,c);if(k===1)for(let x=0,i=0;x<w;x+=12,i++){pg(i%2?lt(c,.38):no(c,.3),x+2,4,x+14,4,x+11,11,x-1,11)}else for(let x=0,i=0;x<w;i++){const n=22+fl(hs(i,w)*16);R(x,4,n-1,7,hs(i,3)>.6?lt(c,.1):hs(i,3)<.3?no(c,.14):c);R(x+4+hs(i,4)*8,6+i%3,8,1,no(c,.22));R(x+n-1,3,1,9,no(c,.45));P(x+2,5,LA);x+=n}
 if(k===2){R(0,3,w,8,RJ);R(0,3,w,1,LA);R(0,9,w,1,LA);for(let x=4;x<w;x+=14){pg(lt(RJ,.3),x,6,x+4,4,x+8,6,x+4,8.6);P(x+11,6,LA)}for(let x=0;x<w;x+=3)P(x,11,LA)}
 R(0,0,w,1,'#fff6e4');R(0,1,w,2,mix(c,'#fff0dc',.6));R(0,3,w,1,no(c,.3));R(0,11,w,2,no(c,.6));for(let i=0;i<w;i+=16)R(i+4,13,6,4,no(MD,.2));for(const x of [0,w-10])for(let y=13,i=0;y<h;y+=9,i++){const n=i%2?10:7,X=x?w-n:0;R(X,y,n,8,lt(B,.18));R(X,y,n,1,lt(B,.36))}};
// cuarto del subsuelo, en corte: x, y arriba a la izquierda
const sala=(x,y,w,h,c,fn,l=VE)=>{R(x-3,y-3,w+6,h+6,MC);R(x-3,y-3,w+6,1,lt(MC,.35));R(x,y,w,h,c);for(let i=4;i<w;i+=9)R(x+i,y,4,h,no(c,.16));halo(x+w/2,y+h*.55,min(w,h)*.7,l,3,'16');R(x,y,w,1,no(c,.5));fn(x+rd(w/2),y+h);R(x-3,y+h,w+6,3,lt(MC,.2));R(x-3,y+h,w+6,1,lt(MC,.5))};
// tablón fantasma del cruce: madera clara que brilla, con carpetita y velitas de abajo
const tablon=(w,c,k,fn)=>S(w,15,()=>{R(0,0,w,6,c);R(0,0,w,1,CR);R(0,1,w,1,lt(c,.5));R(0,5,w,1,no(c,.35));for(let x=w>50?14:11;x<w-5;x+=w>50?14:11)R(x,2,1,3,no(c,.3));for(const x of [3,w-5]){R(x,3,2,2,LA)}{const n=rd(w/8)|1,d=(w-2)/n;N(n,i=>EB(1+i*d,3,ce(d),i%2?8:12,i%2?k:FA))}R(1,6,w-2,1,no(FA,.35));fn&&fn(w)});
const est5=(x,y,r=5)=>{const l=[];N(10,i=>{const a=-PI/2+i*PI/5,q=i%2?r*.45:r;l.push([x+.5+cos(a)*q,y+.5+sin(a)*q])});PG(l,VE)};
/* == vestíbulo: hay lugar en la pensión. Llega una vecina nueva, la portera fantasma se pega el susto, y la gran escalera sube al vitral de la luna == */
const E1='#7a4a42',vitral=(cx,y,w,h)=>{PG(arcoP(cx,y+4,w+10,h+9),no(MC,.1));PG(arcoP(cx,y+3,w+5,h+6),ML);D(draw(w,h,()=>{PG(arcoP(w/2,h,w,h),'#2c3a86');const e=f=>{g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation='source-over'};e(()=>{
  for(let j=0;j<h;j+=6)for(let i=-(j/6%2)*4;i<w;i+=8)R(i,j,7,5,['#2c3a86','#34489c','#3a56a8','#2a3478'][fl(hs(i,j)*4)]);N(12,i=>{const a=i*PI/6;tl('#5a78c8',2,w/2+1,h*.36,w/2+cos(a)*50,h*.36+sin(a)*50)});
  EB(w/2-16,h*.36-16,32,32,LB);EB(w/2-14,h*.36-14,28,28,'#fff4cc');EB(w/2-14,h*.36-14,28,28,'#ffe49a80');EB(w/2-10,h*.36-12,20,20,'#fff8e0');EB(w/2-6,h*.36-8,7,6,'#f0dca0');EB(w/2+2,h*.36+1,6,6,'#f0dca0');
  pg(C6,0,h,0,h*.8,w*.3,h*.7,w*.6,h*.82,w,h*.7,w,h);pg('#2c5a68',0,h,0,h*.9,w*.5,h*.82,w,h*.92,w,h);tl('#5a3a5c',3,w-4,h,w-7,h*.62,w-16,h*.5,w-22,h*.52);tl('#5a3a5c',2,w-7,h*.66,w-2,h*.5);for(const [x,q] of [[.2,.76],[.42,.8],[.74,.78]]){EB(w*x-3,h*q-3,6,6,RO);P(w*x-1,h*q-2,VB)}
  {const X=w-19,Y=rd(h*.5);EB(X-4,Y-9,9,10,'#c88a5a');pg('#c88a5a',X-4,Y-6,X-4,Y-11,X,Y-8);pg('#c88a5a',X+1,Y-8,X+5,Y-11,X+5,Y-6);R(X-3,Y-7,3,3,VB);R(X+1,Y-7,3,3,VB);P(X-2,Y-6,INK);P(X+2,Y-6,INK);P(X,Y-4,VE)}})}),cx-w/2,y-h);for(let j=9;j<h-w/2;j+=16)R(cx-w/2,y-j,w,1,'#4a3458');for(const i of [.33,.67])R(cx-w/2+w*i,y-h+4,1,h-4,'#4a3458');R(cx-w/2-6,y,w+12,3,lt(ML,.2));R(cx-w/2-6,y+3,w+12,1,no(MD,.4))};
const globo=(x,y,r=5)=>{halo(x,y-r,24);R(x-2,y-2,5,3,LA);EB(x-r,y-r*2-1,r*2+1,r*2+1,VE);EB(x-r+1,y-r*2,r*2-2,r*2-2,VB);R(x-1,y-r*2-3,3,2,LA)}; // farola de vidrio de los pilares
const sabana=(x,y,h,c=FA)=>{const s=mix(c,'#5a6ab0',.34);pg(c,x-3,y,x+4,y,x+6,y+h,x-5,y+h);R(x-5,y+h-1,3,2,c);R(x-1,y+h-1,3,3,c);R(x+4,y+h-1,2,2,c);R(x-4,y+6,2,h-7,s);R(x+2,y+9,1,h-11,s);EB(x-2,y+4,2,3,INK);EB(x+2,y+4,2,3,INK);P(x,y-1,LA)};
MAN.esc.vestibulo={w:420,perfil:[[212,30,48,5]],luces:[[46,-66,46],[106,-82,40],[186,-84,42],[318,-112,46],[284,-56,36],[354,-56,38]],
fondo(w){const Y=-30,cx=318;
 fant(120,-132,{b:'o'});tapiz(0,-118,212,118,TA,0);zoc(0,0,212,34);R(0,-114,212,2,LA);techo(0,-118,212);
 tapiz(206,-152,w-206,124,no(TA,.06),0);zoc(206,Y,w-206,34);zoc(200,2,70,34,no(MD,.1));techo(206,-152,w-206);R(206,-148,w-206,2,LA);
 // el portón abierto: jardín, verja, sendero y el taxi que se va
 PG(arcoP(46,0,62,86),no(MC,.1));PG(arcoP(46,0,56,83),ML);D(draw(48,78,()=>{PG(arcoP(24,78,48,78),'#1e2456');g.globalCompositeOperation='source-atop';GRAD(0,0,48,78,['#1e2456','#34408a','#6a78b8'],8);N(14,i=>P(hs(i,1)*48,hs(i,2)*40,i%3?'#a8b8f0':'#fff'));luna(33,17,8);
  pg('#3a4488',0,52,12,44,26,50,48,42,48,78,0,78);pg('#283064',0,60,48,56,48,78,0,78);pg('#8a92c8',18,78,38,78,29,62,33,57,30,57,25,62);for(const x of [3,8,13,36,41,46]){R(x,48,1,14,C3);pg(C3,x-1,49,x+2,49,x+.5,45)}R(0,51,16,1,C3);R(35,51,13,1,C3);for(const x of [16,33]){R(x,42,3,21,'#4a4a80');EB(x-1,38,5,5,VE)}
  tl(C3,2,1,60,5,34,0,20);tl(C3,1,5,34,12,26,18,27);tl(C3,1,4,40,10,36);g.globalCompositeOperation='source-over'}),22,-78);
 halo(46,-50,34,LU,3,'14');R(22,-54,48,3,ML);R(45,-78,2,25,ML);tl(ML,1,46,-54,30,-72);tl(ML,1,46,-54,62,-72);
 for(const [x,d] of [[22,-1],[70,1]]){pg(E1,x,-51,x+d*12,-47,x+d*12,3,x,0);pg(no(E1,.3),x+d*3,-46,x+d*10,-43,x+d*10,-27,x+d*3,-28);pg(no(E1,.3),x+d*3,-23,x+d*10,-22,x+d*10,-3,x+d*3,-4);R(x+d*3-1,-26,2,3,VE)}
 rayo(24,68,-10,40,132,0);R(26,-2,40,2,'#7a6a5a');R(26,-2,40,1,'#a89478');cartel(NT('HAY LUGAR','ROOMS FREE','HÁ VAGAS'),46,-104,'#3a2a4c',DU);
 // reloj de pie: marca la hora de despertarse
 {const x=100;R(x-9,-6,20,6,no(E1,.15));R(x-7,-50,16,45,E1);R(x-7,-50,2,45,lt(E1,.25));R(x+7,-50,2,45,no(E1,.3));R(x-9,-52,20,3,ML);R(x-9,-72,20,20,E1);R(x-9,-72,2,20,lt(E1,.25));pg(ML,x-11,-72,x+12,-72,x+7,-77,x+1,-81,x-6,-77);R(x,-84,2,4,LA);EB(x-7,-71,16,16,LA);EB(x-6,-70,14,14,C7);R(x,-68,2,6,INK);R(x+1,-63,3,1,INK);for(const [a,b] of [[0,-69],[0,-58],[-5,-64],[6,-64]])P(x+a+(a?0:1),b,RJ);R(x-4,-47,10,34,'#241a38');R(x-4,-47,10,1,LA);R(x-4,-14,10,1,LA)}
 // perchero: las sábanas de repuesto, con su etiqueta
 {const x=128;R(x,-64,2,63,ML);R(x+1,-64,1,63,no(MD,.2));tl(ML,2,x+1,-6,x-7,0);tl(ML,2,x+1,-6,x+10,0);EB(x-1,-68,5,5,LA);for(const d of [-1,1]){tl(ML,1,x+1,-56,x+d*8,-59,x+d*10,-63);tl(ML,1,x+1,-46,x+d*6,-48)}sabana(x-9,-60,30);sabana(x+11,-58,27,'#d4e4d8');sabana(x+1,-52,33,'#e8dcec');R(x-13,-66,9,3,'#4a4a78');R(x-11,-71,6,6,'#4a4a78');R(x-11,-68,6,1,RJ)}
 // casilleros del correo, con cartas que asoman
 R(144,-106,58,33,E1);R(144,-106,58,1,lt(E1,.4));R(142,-73,62,3,ML);for(let j=0;j<3;j++)N(6,i=>{const X=146+i*9+(i>2?1:0),Q=-104+j*10;R(X,Q,8,9,'#2a1c38');R(X,Q+8,8,1,ML);const q=hs(i,j+3);if(q>.35){pg(q>.8?DU:q>.6?'#f4dcc0':FA,X+1,Q+3+q*2,X+6,Q+1+q*2,X+7,Q+8,X+1,Q+8);P(X+4,Q+5,RJ)}else if(q<.12){P(X+2,Q+4,DU);P(X+5,Q+4,DU)}});
 aplique(76,-66,22);
 velo(150,-46,52,46);col(204,-116,0,10);col(0,-118,0,12);
 // galería de arriba: puertas de los cuartos
 R(212,-108,38,4,MC);R(212,-108,38,1,lt(MC,.4));for(const x of [222]){R(x-1,-139,17,31,ML);R(x+1,-137,13,29,E1);R(x+3,-134,9,9,no(E1,.3));R(x+3,-122,9,10,no(E1,.3));P(x+12,-121,VE)}
 // la escalera grande: tramo central con alfombra y dos brazos
 vitral(cx,-86,46,60);rayo(cx-20,cx+20,-84,cx-42,cx+34,Y);
 for(const d of [-1,1]){pg(lt(MD,.04),cx+d*28,-76,cx+d*76,-110,cx+d*92,-110,cx+d*92,Y,cx+d*28,Y);N(3,i=>{const x=cx+d*(46+i*15);pg(lt(MD,.22),x-6,Y-5,x+6,Y-5,x+6,-82-i*9-(d>0?4:0),x-6,-82-i*9-(d<0?4:0));pg(no(MD,.2),x-5,Y-6,x+5,Y-6,x+5,-80-i*9-(d>0?4:0),x-5,-80-i*9-(d<0?4:0))});
  N(9,i=>{const x=cx+d*(28+i*5.4),y=-78-i*3.7;R(d>0?x:x-6,y,7,4,ML);R(d>0?x:x-6,y,7,1,'#e0b898');R(x+(d>0?2:-3),y-11,1,11,lt(MC,.1))});tl(lt(MC,.3),2,cx+d*28,-90,cx+d*77,-123)}
 for(const d of [-1,1]){const x=cx+d*61;R(x-1,Y-46,1,6,LA);EB(x-8,Y-41,16,20,LB);EB(x-7,Y-40,14,18,'#6a7ab0');pg('#a8b8e0',x-4,Y-30,x+1,Y-38,x+3,Y-37,x-3,Y-27)}R(cx-30,-82,60,5,MC);R(cx-30,-82,60,1,lt(ML,.3));
 N(12,i=>{const y=Y-4-i*4,m=rd(43-i*1.25),r=rd(20-i*.5);R(cx-m,y,m*2,4,no(MC,.28));R(cx-m,y,m*2,1,lt(ML,.12));R(cx-r,y,r*2,4,no(RJ,.14));R(cx-r,y,r*2,1,lt(RJ,.32));R(cx-r,y,1,4,LA);R(cx+r-1,y,1,4,LA)});
 for(const d of [-1,1]){for(let i=0;i<12;i+=1){const y=Y-4-i*4,m=43-i*1.25;R(cx+d*m-(d<0?0:1),y-11,1,12,lt(MC,.16))}tl(lt(ML,.1),2,cx+d*43,Y-16,cx+d*28,-90);const x=cx+d*46;R(x-4,Y-20,8,20,MC);R(x-4,Y-20,2,20,lt(MC,.3));R(x+2,Y-20,2,20,no(MC,.3));R(x-5,Y-22,10,3,ML);R(x-5,Y-3,10,3,ML);globo(x-1,Y-22);const q=cx+d*30;R(q-2,-96,4,16,MC);R(q-3,-98,6,3,ML)}
 // conserjería: mostrador, llaves y campanilla; el helecho
 R(380,Y-46,26,20,E1);R(380,Y-46,26,1,ML);N(8,i=>{const x=383+i%4*6,y=Y-43+fl(i/4)*9;P(x,y,LA);if(i!==2&&i!==5){R(x,y+1,1,4,LA);R(x,y+5,2,1,LA);R(x-1,y,3,1,LA)}});
 michi(392,Y,{c:G1,d:-1,t:C6,lu:1,br:[[-9,9],[6,12]]});R(376,Y-13,31,13,E1);R(376,Y-13,31,2,ML);R(379,Y-9,11,7,no(E1,.3));R(393,Y-9,11,7,no(E1,.3));EB(378,Y-17,6,5,LA);R(377,Y-14,8,1,LB);P(381,Y-18,VB);R(396,Y-16,9,3,'#f0e4d0');R(396,Y-14,9,1,RJ);
 planta(268,Y,.95);col(w-12,-152,Y);
 // en el corredor de arriba, el gato de guardia
 dorm(166,-143,G3);
},
piso(w,h){piso(w,h,'#8a7a9c',1,h=>{ // abajo, los dormitorios de la pensión: es medianoche y todos se levantan
 sala(24,20,70,24,'#5a4a70',(x,y)=>{R(x-31,y-6,34,3,MC);R(x-32,y-12,2,12,ML);R(x+3,y-9,2,9,ML);R(x-30,y-9,32,4,'#e8dcec');fant(x-23,y-6,{h:12,w:5,go:C6,b:'j'});R(x-28,y-9,29,5,'#7a9ac0');N(5,i=>R(x-26+i*6,y-8,3,3,lt('#7a9ac0',.3)));R(x+12,y-9,10,9,MC);vela(x+17,y-9,4);R(x+25,y-18,8,10,LA);R(x+26,y-17,6,8,LU)});
 sala(120,20,60,24,TZ,(x,y)=>{R(x-27,y-10,22,10,E1);R(x-29,y-12,26,3,'#e8e0ec');pg(LA,x-22,y-12,x-10,y-12,x-10,y-14,x-22,y-14);fant(x-15,y-9,{h:14,w:5,ru:1});R(x-27,y-9,22,9,E1);R(x-20,y-6,6,1,LA);fant(x+15,y,{h:18,d:-1,mo:RO,br:[[-8,6],[-7,9]]});R(x+4,y-15,3,6,DU)});
 R(196,26,60,5,LB);R(196,26,60,1,LA);R(250,26,5,60,LB);R(250,26,1,60,LA);for(const x of [206,232]){R(x,24,4,9,LA)}
 sala(284,20,92,24,'#5c4058',(x,y)=>{N(3,i=>{const X=x-40+i*18;R(X,y-20,15,20,MC);R(X+1,y-19,13,8,'#2a1c38');R(X+1,y-10,13,9,'#2a1c38')});fant(x-32,y-11,{h:8,w:4,z:1});fant(x-14,y-1,{h:8,w:4,z:1});fant(x+4,y-11,{h:8,w:4,b:'o'});dorm(x+30,y,G4);R(x+16,y-20,12,8,LA);R(x+17,y-19,10,6,'#34408a');P(x+22,y-17,VB)});
 sala(60,64,96,24,TZ,(x,y)=>{R(x-44,y-14,88,2,ML);N(9,i=>{const X=x-40+i*10;R(X,y-20,7,6,LI[i%8]);R(X,y-20,7,1,lt(LI[i%8],.4));P(X+3,y-17,LA)});N(4,i=>{R(x-42+i*13,y-10,11,10,no(LI[i+3],.2));R(x-42+i*13,y-8,11,1,LA)});fant(x+22,y,{h:12,w:5,so:'#4a4a78'});dorm(x+38,y,G2)});
 sala(278,64,64,24,'#5a4a70',(x,y)=>{R(x-20,y-8,24,2,ML);R(x-18,y-6,2,6,MC);R(x,y-6,2,6,MC);vela(x-8,y-8,4);michi(x-24,y,{c:G0,sit:1});fant(x+12,y,{h:17,d:-1,ga:1,br:[[-9,8],[-8,10]]});for(const a of [-15,-3])R(x+a,y-10,4,2,'#fff')})})},
vivo(w,t){const n=fl(t*2.5),s=fl(t*.48)%3===0,k=n%2;
 // péndulo y ojitos dentro del reloj
 const p=rd(sin(t*3)*2);pon('pen'+p,101,-14,12,34,()=>{L(0,-32,p,-10,LA);EB(p-2,-11,5,5,VE);P(p-1,-10,'#fff')});
 // la vecina saluda y la portera salta del susto
 pon('vec'+k,44,0,34,28,()=>{per(-2,0,{t:C8,v:'#7a4a6a',l:1,q:F1,p:SK[1],s:C9,br:[[-3,6],[5,k?-6:-3]]});R(-12,-8,9,7,'#4a8a8a');R(-12,-8,9,1,'#8ad0c8');R(-9,-10,3,2,LA);R(-10,-8,1,7,LA)});
 const j=s?abs(sin(t*9))*4:0;pon('por'+(s?1:0),80,-1-j,40,30,()=>fant(0,0,{d:-1,ru:1,b:s?'o':'j',de:'#c88aa0',br:s?[[9,3],[-9,3]]:[[8,12],[-8,12]]}));
 // uno baja por el pasamanos
 const u=(t*.32)%1.6;if(u<1){const a=1-u;pon('pas',318+43-15*a+2,-46-46*a+1,30,30,()=>fant(0,0,{d:1,b:'j',go:F2,br:[[-8,2],[8,1]]}))}
 pon('siete'+(fl(t*.8)%2),229,-108,26,28,()=>fant(0,0,{h:17,ga:1,bi:'#8a7a8a',go:C6,b:'',br:fl(t*.8)%2?[[6,6],[7,5]]:[[-6,11],[6,11]]}));
 for(const [x,y] of [[70,-76],[82,-76]])pon('lla'+(n+x)%3,x,y,5,9,()=>llama(0,0,(n+x)%3-1))},
piezas:[{x:146,f:()=>S(58,50,()=>{ // sillón redondo de vestíbulo, capitoné
 const c='#e0486a';pg('#c0365a',17,8,41,8,46,28,12,28);pg('#ee6a84',17,8,24,8,21,28,12,28);for(let j=0;j<3;j++)for(let i=0;i<4-j%2;i++)P(20+i*6+j%2*3,12+j*6,'#ffc0c8');R(15,0,28,8,C0);R(15,0,28,1,CR);R(15,1,28,1,'#fff0a8');R(15,6,28,2,'#c88a3a');N(6,i=>P(18+i*4+1,4,'#a86a2a'));
 R(0,26,58,5,'#ff8a9a');R(0,26,58,1,CR);R(0,27,58,1,'#ffb8c0');R(0,31,58,11,c);R(0,31,4,11,'#ff7a90');R(52,31,6,11,'#b03056');N(7,i=>{R(4+i*8,32,1,9,'#b03056');P(8+i*8,36,'#ffc0c8')});R(0,42,58,2,C0);for(let x=0;x<58;x+=2)R(x,44,1,3,C0);for(const x of [3,26,51]){R(x,44,4,6,'#8a4a3a')}}),pl:[[0,58,24],[15,43,50]]}],
obst:[
 {b:'st',x:376,f:()=>S(16,15,()=>{ // valija con etiquetas
  R(5,0,6,3,C0);R(6,1,4,2,INK);R(0,3,16,12,'#2fa89a');R(0,3,16,1,'#a8fff0');R(0,3,2,12,'#6ad8c8');R(14,3,2,12,'#1c7a78');R(3,3,2,12,C0);R(11,3,2,12,C0);EB(5,6,6,6,CR);P(7,8,INK);P(9,8,INK);R(0,8,3,3,'#ff6a7a')})},
 {b:'wk',n:2,v:26,fps:5,hb:[16,12],x:318,f:i=>S(21,15,()=>{ // botas de lluvia que pasean solas
  const b=(x,y,c)=>{R(x+4,y,7,10,c);R(x+4,y,7,2,CR);pg(c,x,y+6,x+5,y+5,x+11,y+7,x+11,y+13,x-1,y+13,x-1,y+9);R(x-1,y+11,12,2,'#d87a20');R(x+5,y+3,2,5,lt(c,.5));R(x+5,y-2,5,2,DU)};b(9,i?2:0,'#f0a02a');b(1,i?0:2,'#ffd23c')})},
 {b:'hp',n:2,v:24,bh:15,per:.85,hb:[14,12],x:268,f:i=>S(19,17,()=>{ // paraguas saltarín
  const y=i?1:0;R(9,y+7,1,8,CR);tl(C0,1,9,y+14,9,15+y,7,15+y,6,14+y);EB(0,y,19,14,'#8a5af0');R(0,y+7,19,8,'#00000000');vacio(()=>{R(0,y+8,9,8,'#000');R(10,y+8,9,8,'#000')});pg('#b89aff',5,y+8,7,y+1,9,y,9,y+8);pg('#c8ff9a',12,y+8,11,y,14,y+2,16,y+8);R(0,y+7,19,1,CR);R(9,y-1,1,2,C0);R(3,y+4,2,2,CR);R(7,y+4,2,2,CR);P(3,y+5,INK);P(7,y+5,INK)})}
]};
/* == biblioteca: la abuela lee el cuento de miedo (el monstruo es una persona), y un estante esconde un pasadizo == */
const VD='#3a6664',esta=(x,y,w,h,n,s)=>{R(x,y-h,w,h,no(MC,.14));R(x+2,y-h+2,w-4,h-4,'#231a36');const d=(h-4)/n;N(n,j=>{const Y=rd(y-h+2+d*(j+1));lomos(x+3,Y-2,w-6,d-4,s+j*7);R(x+2,Y-2,w-4,2,MC);R(x+2,Y-2,w-4,1,lt(MC,.28))});R(x,y-h,2,h,lt(MC,.18));R(x+w-2,y-h,2,h,no(MC,.4));R(x-1,y-h-2,w+2,3,MC);R(x-1,y-h-2,w+2,1,lt(ML,.2));R(x,y-2,w,2,no(MC,.35))};
const caracol=(cx,y0,y1,r)=>{const n=fl((y0-y1)/4),q=[];for(let k=0;k<=n;k++){const a=k*.56+2.6;q.push([cx+cos(a)*r,y0-k*4,sin(a)])}const f='#6a88a0',tr=d=>{for(let k=0;k<=n;k++){const [x,y,z]=q[k];if((z>0?1:0)!==d)continue;const c=d?f:no(f,.45),a=min(cx,x),w=abs(x-cx);R(a,y,w,2,c);R(a,y,w,1,lt(c,.35));R(x,y-12,1,12,c);if(k<n)L(x,y-13,q[k+1][0],q[k+1][1]-13,d?LA:no(LA,.45),d?2:1)}};tr(0);R(cx-1,y1-14,3,y0-y1+14,f);R(cx-1,y1-14,1,y0-y1+14,lt(f,.4));tr(1);EB(cx-3,y1-19,7,7,LA)};
const baranda=(x,y,w)=>{R(x,y,w,5,MC);R(x,y,w,1,lt(MC,.45));R(x,y+4,w,1,no(MC,.45));for(let i=5;i<w;i+=11)P(x+i,y+2,LA);for(let i=2;i<w-1;i+=5){R(x+i,y-11,1,11,'#6a88a0');if(i%2)EB(x+i-1,y-7,3,3,'#6a88a0')}R(x,y-12,w,2,LA);R(x,y-12,w,1,lt(LA,.4))};
MAN.esc.biblioteca={w:420,perfil:[[176,-28,50,4]],luces:[[62,-20,44],[92,-90,36],[146,-34,34],[250,-42,44],[332,-88,42],[380,2,40]],
cruce:{t:'duda',id:'b',n:2,f:w=>tablon(w,'#b88458','#a8e8c8',w=>{R(w/2-6,2,12,3,'#3aa878');R(w/2,2,1,3,CR)})},
fondo(w){const Y=28;
 tapiz(0,-124,w,126,VD,2);tapiz(222,-60,w-222,88,no(VD,.12),2);zoc(0,0,180,22);zoc(176,Y,w-176,30);R(0,-122,w,2,LA);techo(0,-124,w);
 // galería alta: estantes, el ojo de buey y el ventanal
 esta(14,-62,52,52,3,1);esta(118,-62,58,52,3,2);esta(178,-62,54,52,3,3);esta(272,-62,36,52,3,4);esta(358,-62,48,52,3,5);
 EB(70,-114,44,46,no(MC,.1));EB(72,-112,40,42,ML);jard(75,-109,34,36,()=>EB(0,0,34,36,NO));R(91,-109,2,36,ML);R(75,-92,34,2,ML);EB(86,-97,12,12,ML);EB(88,-95,8,8,'#8ab0e0');
 vent(332,-62,30,48,'#2f7a68');rayo(78,106,-74,96,150,0);rayo(318,346,-62,276,322,Y);
 // rincón de lectura: sillón de orejas, lámpara verde y alfombra
 esta(14,0,30,52,4,6);R(46,-12,14,12,MC);R(45,-13,16,2,ML);R(48,-9,10,6,no(MC,.35));lampV(53,-13,34);
 {const c=F3;R(66,-31,24,27,c);EB(64,-35,28,16,c);EB(68,-31,20,12,lt(c,.1));for(const [a,b] of [[73,-27],[80,-27],[77,-22]])P(a,b,LA);R(62,-17,6,14,no(c,.12));EB(61,-20,8,7,lt(c,.18));R(67,-10,20,7,lt(c,.1));R(65,-3,3,3,LB);R(87,-3,3,3,LB)}
 fant(77,-7,{h:20,ga:1,ru:1,d:1,b:'o'});R(86,-16,6,8,no(F3,.1));R(84,-17,16,11,'#e8d8b8');R(91,-17,1,11,'#a88a6a');R(83,-18,18,1,RJ);EB(94,-15,4,4,SK[0]);R(94,-11,4,3,F2);R(94,-16,4,1,C1);N(3,i=>R(86,-15+i*3,4,1,'#a89a8a'));
 R(88,-7,3,8,no(F3,.2));R(56,-1,92,2,'#a85a68');R(56,-1,92,1,'#d8a07a');for(let i=0;i<92;i+=3)P(56+i,1,LA);
 // la lámina de estudio: cómo es una persona por fuera
 R(128,-58,34,40,MC);R(127,-59,36,2,ML);R(130,-56,30,36,'#e8dcc0');txt(NT('PERSONA','PERSON','PESSOA'),145,-54,RJ,1,.5);per(144,-23,{t:F2,p:SK[1],br:[[-4,2],[4,2]]});for(const [a,b,c,d] of [[134,-42,140,-40],[156,-44,149,-42],[156,-30,149,-28],[133,-28,141,-26]])L(a,b,c,d,'#8a6a5a');P(133,-43,RJ);P(157,-45,RJ);P(157,-31,RJ);P(132,-29,RJ);halo(145,-40,26,'#8af0b0',2,'14');R(138,-62,15,2,LA);R(145,-64,1,3,LA);
 michi(111,-1,{c:G4,sit:1,d:-1,z:0});
 // galería, columnas y escalera caracol
 baranda(12,-62,226);baranda(264,-62,144);col(168,-57,0,9);halo(250,-36,34,'#8af0b0',3,'14');
 // sala de abajo: estantes y el pasadizo abierto de par en par
 esta(274,Y,34,78,5,8);esta(310,Y,38,78,5,9);
 halo(376,2,46,VE,4,'18');R(352,-50,54,78,no(MC,.14));R(355,-46,48,74,'#4a3040');for(let j=0;j<9;j++)N(5,i=>R(355+i*10-(j%2)*5+(i?0:j%2*5),-46+j*8,i||!(j%2)?9:4,7,hs(i,j)>.5?'#6a4650':'#5e3e4a'));halo(382,-6,26,VE,4,'28');
 pg('#8a6050',366,Y,392,Y,388,14,371,14);N(4,i=>R(368+i,Y-3-i*4,22-i*2,1,'#c89a70'));R(386,-20,2,8,LA);vela(387,-20,5);
 {const d=[352,-50,366,-44,366,33,352,Y];pg(MC,...d);pg('#231a36',354,-45,364,-41,364,27,354,23);N(5,j=>{const y=-32+j*14;N(4,i=>pg(no(LI[(i*3+j)%8],.1),354+i*2.5,y-9+i,356+i*2.5,y-9+i,356+i*2.5,y+i,354+i*2.5,y+i));pg(ML,353,y,365,y+4,365,y+6,353,y+2)});R(365,-44,2,76,ML)}
 caracol(250,Y,-62,17);halo(250,-78,16,VE,3,'22');
 velo(292,-26,54,54);dorm(196,-75,G3);michi(286,-62,{c:G2,sit:1,ga:1});baranda(264,-62,44);
 planta(238,Y,.8);col(0,-124,0);col(w-12,-124,Y);
},
piso(w,h){piso(w,h,'#8a6a62',0,h=>{ // abajo, la despensa de sustos: cada frasco guarda un grito
 const fr=(x,y,c,s)=>{R(x,y-11,11,11,no(c,.35));R(x+1,y-10,9,9,c);R(x+1,y-10,2,9,lt(c,.5));R(x+1,y-13,9,2,ML);R(x+1,y-7,9,6,C7);txt(s,x+6,y-6,'#5a3a50',1,.5)},B=['BU','UH','AY','OH','EH'];
 sala(18,20,128,24,'#2f4a52',(x,y)=>{N(8,i=>fr(x-61+i*13-(i>3?-6:0),y-1,['#5ac890','#c88ae0','#f0a050','#6ab0e0'][i%4],B[i%5]));fant(x+53,y,{h:18,d:-1,ga:1,br:[[-8,6],[-7,10]]})},DU);
 sala(244,20,58,24,'#4a3a5c',(x,y)=>{R(x-24,y-8,22,2,ML);R(x-22,y-6,2,6,MC);R(x-6,y-6,2,6,MC);fr(x-19,y-8,'#f0a050','AY');fant(x+10,y,{h:18,d:-1,b:'o',br:[[-9,4],[8,3]]})});
 sala(326,20,72,24,'#4a3a44',(x,y)=>{N(4,i=>lomos(x-34+i*17,y,15,14+i%2*4,i+3));dorm(x+4,y-15,G0);vela(x+30,y,5)});
 sala(60,64,92,24,'#4a3a5c',(x,y)=>{for(let j=0;j<2;j++)N(5,i=>fr(x-42+i*13,y-j*0-1,['#c88ae0','#5ac890','#6ab0e0','#f0a050'][(i+j)%4],B[(i+2)%5]));michi(x+34,y,{c:G2,d:-1,lu:1})},DU);
 sala(252,64,110,24,'#2f4a52',(x,y)=>{R(x-52,y-12,104,2,ML);N(7,i=>{R(x-48+i*15,y-20,11,8,LI[i]);R(x-48+i*15,y-17,11,1,LA)});fant(x-36,y,{h:11,w:5,b:'j'});fant(x-22,y,{h:11,w:5,d:-1,mo:RO});R(x,y-9,30,9,MC);R(x,y-9,30,2,ML);P(x+15,y-4,LA)})})},
vivo(w,t){const n=fl(t*2),k=n%2;
 // los chicos del cuento tiemblan; la bibliotecaria acomoda; ojos en el pasadizo
 for(const [x,o] of [[126,{h:13,w:5,d:-1,b:'o'}],[139,{h:12,w:5,d:-1,b:'o',mo:RO,c:'#e8dcf0'}]])pon('ch'+x+k,x+(fl(t*7+x)%2),0,30,24,()=>fant(0,0,{...o,k}));
 const u=t*.32%2,q=u<1?u:2-u;pon('bib'+(u<1?1:0)+k,24+q*120,-64+sin(t*2)*2,34,32,()=>{const d=u<1?1:-1;N(3,i=>R(d*9-5,-12-i*3,10,3,[RJ,'#4a7aa8',LA][i]));fant(0,0,{d,ga:1,so:'#3a6a62',k,br:[[d*6,9],[d*7,8]]})});
 const e=t*.65%4;if(e<2.6)pon('ojo'+(e%1<.2?1:0),377,6,22,14,()=>{for(const x of [-6,3]){if(e%1<.2)R(x,-6,5,1,DU);else{EB(x,-9,5,6,DU);R(x+1,-7,2,3,INK)}}});
 else pon('asoma'+k,378,26,34,30,()=>fant(0,0,{d:-1,go:'#8a5ac0',b:'j',k,br:[[-6,11],[8,k?1:4]]}))},
piezas:[{x:294,abajo:1,f:()=>S(56,54,()=>{ // mesa de lectura con atlas y lámpara
 const l=(x,y,w,h,c)=>{R(x,y,w,h,c);R(x,y,w,1,lt(c,.45));R(x+w-6,y+1,6,h-2,CR);R(x+w-6,y+3,6,1,'#c8a888');R(x+3,y,3,h,C0)};
 R(18,0,38,4,'#ff8a5a');R(18,0,38,1,CR);R(18,3,38,1,'#b04a40');l(20,4,34,6,'#e8584a');l(18,10,36,7,'#3a9ad8');l(22,17,33,7,'#ffb83a');
 R(6,20,3,4,C0);R(2,22,11,2,C0);pg('#3ad888',1,16,14,16,11,10,4,10);R(4,10,7,1,'#c8ffd8');R(2,16,11,1,CR);R(7,16,1,5,C0);
 R(0,24,56,5,'#d8804a');R(0,24,56,1,CR);R(0,25,56,1,'#ffb878');R(0,28,56,1,'#8a4830');for(const x of [2,49]){R(x,29,5,25,'#b06038');R(x,29,1,25,'#f0a068');R(x-1,51,7,3,C0)}}),pl:[[0,56,30],[17,56,54]]}],
obst:[
 {b:'fl',n:2,v:54,fps:6,y:[7,9],amp:1,hb:[15,8],x:216,f:i=>S(22,14,()=>{ // libro que vuela
  const c='#ff5a6a';pg(c,11,7,0,i?0:6,1,i?8:13,11,12);pg('#c83a58',11,7,21,i?0:6,20,i?8:13,11,12);pg(CR,11,6,2,i?1:5,2,i?6:10,11,10);pg('#ffe0b0',11,6,19,i?1:5,19,i?6:10,11,10);L(4,i?4:7,9,8,'#a87a6a');L(13,8,17,i?4:7,'#a87a6a');R(10,5,2,8,C0);P(5,i?6:9,INK);P(8,i?7:10,INK)})},
 {b:'st',x:268,f:()=>S(15,16,()=>{ // velas sobre un librito gordo
  R(0,10,15,6,'#3a8ae8');R(0,10,15,1,'#a8d8ff');R(10,11,5,4,CR);R(2,10,2,6,C0);for(const [x,y] of [[2,5],[6,3],[10,6]]){R(x,y,3,10-y,CR);R(x+2,y+1,1,9-y,'#d8b8a8');R(x,y-3,3,3,'#ffb02a');P(x+1,y-2,'#fff')}})},
 {b:'wk',n:2,v:22,fps:4,hb:[17,10],x:396,f:i=>S(24,15,()=>{ // el ratón de biblioteca que es una oruga con lentes
  const v='#7ae84a',s='#3aa84a';for(const [x,y] of [[18,i?8:6],[13,i?5:7],[8,i?7:5]]){EB(x-2,y,8,8,s);EB(x-2,y,8,6,v);P(x,y+7,C0)}EB(0,2,11,11,s);EB(0,2,11,10,'#a8ff6a');for(const x of [0,5]){R(x,5,5,5,C0);R(x+1,6,3,3,CR);P(x+1,7,INK)}R(3,11,3,1,INK);tl(s,1,3,3,1,0);tl(s,1,7,3,8,0);P(1,0,'#ff6a9a');P(8,0,'#ff6a9a')})}
]};
/* == comedor: cocina de carbón, mesa larga para los de la casa y un espejo que los muestra como eran == */
const AZU='#5a7a88',CO='#7c3c54',manjar=(x,y,k)=>{R(x-4,y-1,9,1,LU);if(k===0){EB(x-3,y-6,7,6,DU);R(x-3,y-3,7,2,'#4ab880');P(x-1,y-5,'#fff')}else if(k===1){pg('#f0c07a',x-3,y-1,x+4,y-1,x+3,y-4,x-2,y-4);R(x-2,y-5,5,1,RJ)}else if(k===2){EB(x-4,y-7,9,8,PI);R(x-4,y-3,9,2,no(PI,.25));P(x,y-8,LA);P(x-2,y-5,'#fff')}else{R(x-2,y-6,4,5,LU);tl('#c8d8f0',1,x,y-8,x+1,y-10,x,y-12)}};
const candel=(x,y)=>{halo(x,y-18,24);R(x-3,y-2,7,2,PI);R(x,y-13,1,12,PI);tl(PI,1,x-7,y-14,x-6,y-10,x,y-8,x+6,y-10,x+7,y-14);for(const [d,h] of [[-7,-14],[0,-15],[7,-14]]){R(x+d-1,y+h,3,1,PI);vela(x+d,y+h,5)}};
MAN.esc.comedor={w:420,perfil:[[116,26,44,4]],luces:[[40,-24,42],[94,-78,36],[211,-58,42],[286,-58,42],[248,-104,40],[366,-94,42]],
fondo(w){const Y=-26;
 // cocina: azulejos, campana y ollas de cobre
 R(0,-122,140,124,AZU);for(let y=-122,j=0;y<0;y+=8,j++)N(14,i=>{const q=hs(i,j),c=q>.82?lt(AZU,.18):q<.2?no(AZU,.2):AZU;R(i*10,y,9,7,c);R(i*10,y,9,1,lt(c,.14));if((i+j*3)%9===0){pg('#a8c4cc',i*10+4,y+1,i*10+7,y+3.5,i*10+4,y+6,i*10+1,y+3.5)}R(i*10+9,y,1,8,no(AZU,.32));R(i*10,y+7,10,1,no(AZU,.32))});
 techo(0,-122,140);tapiz(134,-150,w-134,126,CO,1);zoc(134,Y,w-134,32);zoc(116,2,60,34,no(MD,.12));techo(134,-150,w-134);R(134,-146,w-134,2,LA);
 // la cocina económica con su horno verde de fuego fatuo
 halo(40,-14,46,DU,4,'16');pg('#46506e',20,-54,60,-54,70,-40,10,-40);R(9,-41,62,3,LA);R(33,-120,14,66,'#46506e');R(33,-120,4,66,'#66749a');for(const y of [-110,-84,-58])R(31,y,18,2,LA);
 R(12,-26,56,24,C4);R(12,-26,56,3,'#7a86aa');R(12,-26,56,1,'#a8b4d4');for(const x of [14,62])R(x,-2,5,2,LA);R(17,-19,22,14,'#24223c');R(18,-18,20,12,'#2a8a68');N(6,i=>pg(i%2?DU:'#c8ffd8',18+i*3.3,-6,22+i*3.3,-6,20+i*3.3,-11-hs(i,8)*6));for(let i=20;i<38;i+=5)R(i,-18,1,12,'#24223c');R(16,-20,24,1,LA);R(44,-19,20,14,'#2c2c4a');R(45,-18,18,12,'#46506e');R(50,-15,8,1,LA);EB(52,-13,5,5,LU);
 R(52,-33,13,7,'#c87a4a');R(52,-33,13,1,'#f0b080');R(50,-31,2,2,LA);R(65,-31,2,2,LA);R(51,-34,15,1,LA);
 tl(LA,1,72,-74,110,-74);for(const [x,r,c] of [[78,5,'#c87a4a'],[90,6,'#d88a52'],[103,4,'#b86a42']]){R(x,-74,1,7,LA);EB(x-r,-68,r*2,r*2,no(c,.2));EB(x-r+1,-67,r*2-2,r*2-3,c);EB(x-r+2,-66,r,r,lt(c,.3))}
 // el menú, colgado del techo con dos cadenas
 for(const x of [74,108])R(x,-116,1,8,LB);R(69,-109,46,31,MC);R(71,-107,42,27,'#22384a');txt(NT('MENÚ','MENU','MENU'),92,-105,VE,1,.5);[NT('NIEBLA','FOG','NÉVOA'),NT('AIRE','AIR','AR'),NT('NADA','NOTHING','NADA')].forEach((s,i)=>txt(s,92,-98+i*6,[LU,DU,RO][i],1,.5));
 // despensa: zapallos de tamaño normal, ajos y harina
 R(74,-14,32,14,MC);R(74,-14,32,2,ML);R(77,-10,12,9,no(MC,.35));R(91,-10,12,9,no(MC,.35));for(const [x,c] of [[80,'#e08a48'],[90,'#c87038'],[99,'#e8a05a']]){EB(x-5,-22,10,8,c);R(x-2,-21,1,6,no(c,.2));R(x+1,-21,1,6,no(c,.2));R(x,-24,2,3,'#5a8a6a')}EB(78,-9,4,4,'#fff');EB(82,-8,4,4,'#fff');pg('#d8ccb8',93,-1,101,-1,100,-8,94,-8);
 col(110,-122,0,9);
 // platos de la abuela subiendo la escalera
 for(const [x,y,r,c] of [[128,-60,7,'#8ab0d8'],[146,-76,8,RO],[127,-86,6,DU]]){EB(x-r,y-r,r*2,r*2,'#f0ecf4');EB(x-r+2,y-r+2,r*2-4,r*2-4,c);EB(x-r+3,y-r+3,r*2-6,r*2-6,'#f0ecf4');P(x,y,c)}aplique(146,-104,26);
 col(160,-150,Y,10);
 // el espejo: los mismos comensales, cuando eran personas
 {const x=184,y=-122,W2=128,H2=48;R(x-5,y-5,W2+10,H2+10,LB);R(x-4,y-4,W2+8,H2+8,LA);R(x-4,y-4,W2+8,1,VE);R(x-1,y-1,W2+2,H2+2,LB);EB(x+W2/2-14,y-14,28,16,LA);EB(x+W2/2-10,y-11,20,12,LB);est5(x+W2/2,y-6);
  D(draw(W2,H2,()=>{GRAD(0,0,W2,H2,['#5a7a9c','#8aa8bc','#a8c0c8'],6);for(const a of [6,104]){R(a,4,16,26,'#6a88a8');R(a+1,5,14,24,'#c8d8e8');R(a+7,5,1,24,'#6a88a8')}
   const p=(X,o)=>per(X,51,o);p(14,{t:F3,q:F4,p:SK[0],l:1,br:[[-3,3],[5,-5]]});p(39,{t:'#4a5a8a',s:C4,p:SK[1],br:[[-4,2],[5,-4]]});p(64,{t:RJ,q:'#8a4a3a',l:1,p:SK[4],br:[[-5,-5],[5,-5]]});R(61,28,7,2,RO);p(89,{t:C6,p:SK[3],q:'#3a2a3a',d:-1,br:[[-5,-4],[3,3]]});p(114,{t:LA,p:SK[2],q:C1,d:-1,br:[[-5,-5],[3,3]]});
   for(const X of [21,46,58,71,83,108]){R(X,30,3,3,'#f0f8ff');R(X+1,33,1,3,'#f0f8ff')}pg('#ffffff30',20,0,34,0,10,H2,-4,H2);pg('#ffffff20',40,0,45,0,21,H2,16,H2);pg('#ffffff28',98,0,118,0,94,H2,74,H2)}),x,y)}
 // ventana con cortinas
 vent(366,-64,34,58,'#9a4458');rayo(350,382,-70,310,370,Y);
 // la mesa: sillas, comensales, mantel con ondas y la comida que no se come
 N(5,i=>{const x=198+i*25;R(x-7,Y-36,15,22,MC);R(x-5,Y-34,11,20,no(CO,.1));R(x-7,Y-37,15,2,ML);P(x-7,Y-38,LA);P(x+7,Y-38,LA)});
 [{ru:1,ga:1},{so:C4,bi:'#5a4a5a'},{mo:RO,b:'j'},{d:-1,b:'j',go:'#3a8a80'},{d:-1,z:1,c:'#e8dcf0'}].forEach((o,i)=>fant(198+i*25,Y-8,{h:21,br:i===1?[[-6,12],[8,6]]:0,...o}));
 {const a=180,b=316,y=Y-15;R(a,y,b-a,15,'#e4dce8');R(a,y,b-a,2,'#fffaf0');N(8,i=>{const x=a+i*17;R(x+13,y+3,2,11,'#b8acc8');R(x+15,y+3,2,12,'#cfc4da');EB(x+1,y-1,14,7,'#f6f0f4');R(x+1,y-1,14,4,'#e4dce8');R(x+1,y,14,2,'#fffaf0');P(x+8,y+7,RO)});R(a,Y-1,b-a,1,LA)}
 candel(211,Y-15);candel(286,Y-15);[0,2,3,1,0,3].forEach((k,i)=>manjar([191,203,227,248,270,301][i],Y-15,k));
 // en la cabecera, la vecina nueva; abajo, el perro fantasma junta lo que cae
 R(322,Y-26,3,26,MC);R(322,Y-26,1,26,ML);R(311+2,Y-11,11,3,MC);R(314,Y-9,2,9,MC);
 velo(336,-78,52,52);col(0,-122,0);col(w-12,-150,Y);
},
piso(w,h){piso(w,h,'#7c5a5c',0,h=>{ // abajo: el lavado de platos, que no se termina nunca
 const pl=(x,y,n)=>{N(n,i=>{R(x-5+i%2,y-2-i*2,11,1,'#f0ecf4');R(x-3+i%2,y-1-i*2,7,1,'#8a9ac8')})};
 sala(16,20,86,24,'#3a4c60',(x,y)=>{R(x-40,y-10,34,10,'#8a94b4');R(x-40,y-10,34,2,LU);N(8,i=>EB(x-39+i*4,y-14-hs(i,2)*3,5,5,i%2?'#d8f0ff':'#fff'));fant(x-22,y-9,{h:13,w:5,b:'j'});R(x-40,y-9,34,9,'#7a84a8');pl(x+4,y,9);pl(x+17,y,6);fant(x+33,y,{h:18,d:-1,de:RO,br:[[-8,7],[-8,10]]})},'#a8d8f0');
 sala(182,20,120,24,'#5a4450',(x,y)=>{N(9,i=>{const c=['#e08a48','#c8a050','#7a9a5a'][i%3];R(x-56+i*13,y-14,10,14,no('#8a94b4',.2));R(x-56+i*13,y-13,10,10,c);R(x-55+i*13,y-16,8,2,LA);R(x-54+i*13,y-9,6,4,C7)});dorm(x-20,y-16,G2);fant(x+44,y,{h:17,d:-1,ch:0,ga:1})});
 sala(330,20,62,24,'#3a4c60',(x,y)=>{pl(x-22,y,8);pl(x-9,y,10);pl(x+4,y,5);michi(x+20,y,{c:G1,d:-1,lu:1})},'#a8d8f0');
 R(110,30,64,4,'#7a84a8');R(110,30,64,1,LU);R(138,34,5,60,'#7a84a8');R(138,34,1,60,LU);
 sala(200,64,86,24,'#4a3a5c',(x,y)=>{R(x-36,y-9,40,3,ML);R(x-34,y-6,2,6,MC);R(x,y-6,2,6,MC);N(3,i=>{EB(x-34+i*12,y-16,9,8,'#e08a48');P(x-31+i*12,y-13,INK);P(x-28+i*12,y-13,INK);R(x-31+i*12,y-17,2,2,'#5a8a6a')});fant(x+18,y,{h:18,d:-1,b:'o',br:[[-9,5],[8,4]]})})})},
vivo(w,t){const n=fl(t*4),k=n%2,q=t*.9%2;
 // la cocinera da vuelta el panqueque
 pon('coc'+(q<1?1:0),78,-15,44,40,()=>{fant(0,0,{h:21,d:-1,ch:1,b:'j',br:[[8,14],[-9,q<1?9:12]]});const y=q<1?-13:-9;R(-22,y,11,2,C4);R(-12,y,5,1,ML)});
 const h=q<1?sin(q*PI)*26:0;R(58,-28-h-(q<1?4:0),9,2,'#f0c07a');R(58,-28-h-(q<1?4:0),9,1,'#ffe0a8');
 pon('fue'+n%3,28,-6,24,14,()=>{N(5,i=>pg(i%2?DU:'#d8ffe0',-10+i*4,0,-6+i*4,0,-8+i*4+hs(i,n%3)*2,-4-hs(i,n%3+5)*8))});
 // la vecina de la cabecera come fideos y el perro espera
 pon('vn'+k,319,-34,34,30,()=>{per(0,2,{t:C8,p:SK[1],q:F1,l:1,d:-1,b:k,br:[[-4,k?1:3],[-7,k?-4:0]]});R(-10,k?-9:-6,1,4,LU)});
 pon('per'+fl(t*3)%2,170,-26,28,20,()=>{const s='#a8bcdc',b=fl(t*3)%2;tl(FA,2,-6,-5,-10,-8-b*2);EB(-8,-9,13,9,FA);EB(-8,-4,4,4,FA);EB(-3,-4,4,4,s);EB(2,-4,4,4,FA);EB(-1,-15,11,10,FA);EB(6,-10,6,4,FA);P(11,-10,INK);R(4,-12,2,2,INK);pg(s,-1,-14,2,-14,1,-7,-2,-8);R(0,-6,7,1,RJ);P(4,-5,LA)});
 for(const [x,y] of [[204,-60],[211,-61],[218,-60],[279,-60],[286,-61],[293,-60]])pon('lla'+(n+x)%3,x,y,5,9,()=>llama(0,0,(n+x)%3-1))},
piezas:[{x:336,f:()=>S(58,54,()=>{ // el mozo sostiene la bandeja sobre la mesita del postre
 R(14,0,38,3,'#c8d8f8');R(14,0,38,1,CR);R(17,3,32,2,'#7a8ac8');const c='#e8f4ff',s='#8ab0e8';L(24,5,27,14,s,3);L(41,5,39,14,c,3);EB(26,8,15,15,c);R(26,15,15,12,c);R(26,14,3,13,s);R(35,12,2,4,INK);R(30,12,2,4,INK);P(29,17,'#ff9ab0');P(37,17,'#ff9ab0');R(32,18,3,1,INK);pg('#e8485a',28,21,33,23,28,26);pg('#e8485a',39,21,34,23,39,26);P(33,23,C0);
 EB(4,14,16,12,'#ff8ab0');R(4,20,16,6,'#ff8ab0');R(4,19,16,2,CR);EB(10,11,5,5,'#e8485a');
 R(0,26,58,4,F0);R(0,26,58,1,CR);R(0,29,58,2,C0);R(1,31,56,20,'#8a5ae0');N(7,i=>{R(3+i*8,31,3,20,'#a87af4');EB(1+i*8,46,8,8,'#8a5ae0');P(5+i*8,49,C0)});for(const x of [21,33]){EB(x,38,5,6,'#2b1838');R(x+1,40,2,2,'#9affc0')}}),pl:[[0,58,28],[14,52,54]]}],
obst:[
 {b:'cp',x:82,hb:[17,12],f:i=>S(24,i?25:15,()=>{ // la araña de velas: abajo se salta, arriba se pasa deslizando
  const y=i?11:0,m='#b07aff';if(i){for(let a=0;a<11;a+=4){R(11,a,2,3,C0);P(11,a,CR)}}else R(10,3,4,3,C0);pg(m,12,4,2,i?0:5,4,6,12,5);pg(m,12,4,22,i?0:5,20,6,12,5);EB(9,1,6,5,m);P(10,3,CR);P(13,3,CR);const q=y+(i?1:2);R(11,q+2,2,10,'#2ad0e8');tl('#2ad0e8',2,2,q+7,6,q+10,12,q+11,18,q+10,22,q+7);R(0,q+6,24,2,'#4ae8ff');R(0,q+6,24,1,CR);for(const x of [1,8,14,21]){R(x,q+2,3,4,CR);R(x,q-1,3,3,'#ff9a2a');P(x+1,q,'#fff8c0')}EB(9,q+9,6,4,'#5ad8ff');P(10,q+10,'#fff');if(!i)R(4,14,16,1,'#e8a030')})},
 {b:'fl',n:2,v:58,fps:7,y:[7,9],amp:1,hb:[15,8],x:252,f:i=>S(22,13,()=>{ // plato volador con torta
  EB(0,7,22,6,'#4aa8f0');EB(1,7,20,4,CR);R(5,8,12,1,'#a8d8ff');const y=i?-1:0;pg('#ffb84a',5,8+y,17,8+y,17,3+y,5,5+y);R(5,5+y,12,1,CR);pg('#ff5a8a',5,5+y,17,3+y,16,1+y,7,3+y);EB(9,0+y,4,4,'#e8303a');P(10,1+y,'#fff')})},
 {b:'hp',n:2,v:24,bh:15,per:.85,hb:[13,11],x:308,f:i=>S(17,15,()=>{ // la gelatina que se escapó
  const y=i?0:2,a=i?1:0;R(1,13,15,2,C0);R(1,13,15,1,CR);pg('#3ad870',2+a,13,15-a,13,13-a,3+y,4+a,3+y);EB(3+a,y,11-a*2,8,'#5af08a');for(const x of [5,8,11])R(x,y+3,1,9-y,'#2ab860');R(4+a,y+2,2,3,'#d8ffe0');R(5,y+5,2,3,INK);R(10,y+5,2,3,INK);R(7,y+9,3,1,INK);EB(7,y-1,3,3,'#ff5a6a')})}
]};
/* == retratos: los cuadros están vivos. Un barco pasa de un marco al otro, la tía teje hacia afuera y un caballero salió a estirar las piernas == */
const PZ='#4c5a80',busto=(x,y,o)=>{EB(x-9,y-9,19,16,o.t);R(x-2,y-11,5,5,no(o.p,.15));if(o.g){EB(x-6,y-12,13,6,'#f4f0ec');R(x-5,y-10,11,1,'#c0bcd0')}EB(x-5,y-22,11,13,o.p);EB(x-6,y-24,13,7,o.q);R(x-6,y-21,2,6,o.q);R(x+5,y-21,2,6,o.q);R(x-3,y-17,2,2,INK);R(x+2,y-17,2,2,INK);if(o.b)R(x-3,y-13,7,1,o.b);else R(x-1,y-13,3,1,'#a04a50')},
 mar=(w,h)=>{GRAD(0,0,w,h*.6,['#e8a878','#c87888','#7a6a9c'],5);EB(w-13,3,8,8,VE);R(0,h*.6,w,h,'#3a6a8a');N(16,i=>R(hs(i,1)*w,h*.64+hs(i,2)*h*.34,5,1,i%2?'#6aa0b0':'#2c5074'))},
 foco=(x,y,w=16)=>{halo(x,y+12,w*1.2);R(x,y-3,1,4,LA);R(x-w/2,y,w,3,LA);R(x-w/2,y+2,w,1,VB)};
MAN.esc.retratos={w:420,perfil:[[150,34,56,4]],luces:[[52,-54,48],[130,-64,38],[182,-84,38],[270,-112,50],[350,-104,38],[388,-62,40]],
cruce:{t:'duda',id:'r',n:3,f:w=>tablon(w,'#a85a6a','#f0b8c8',w=>{R(3,1,w-6,3,RJ);for(let x=6;x<w-6;x+=6)P(x,2,VE)})},
fondo(w){const Y=-34;
 tapiz(0,-122,160,124,PZ,0);zoc(0,0,212,26);techo(0,-122,154);tapiz(148,-152,w-148,120,PZ,0);zoc(204,Y,w-204,26);zoc(150,-14,60,26);techo(148,-152,w-148);R(0,-119,150,2,LA);R(150,-149,w-150,2,LA);
 // las dos marinas y la pintora
 foco(40,-102,24);cua(20,-94,40,30,mar);foco(88,-102,18);cua(74,-94,28,30,mar);
 per(28,-1,{t:C8,v:'#7a4a6a',p:SK[1],q:F1,l:1,br:[[-5,4],[3,-6]]});R(21,-24,14,2,C9);R(24,-27,8,3,C9);
 tl(ML,2,60,-30,54,0);tl(ML,2,62,-30,70,0);D(draw(23,26,()=>{R(0,0,23,26,'#f4ecd8');busto(11,29,{t:C8,p:SK[1],q:F1});R(2,7,20,2,C9);R(6,3,11,4,C9)}),50,-35);R(48,-9,27,2,ML);
 for(const [x,c] of [[98,RJ],[104,DU],[110,VE]]){R(x-2,-5,5,5,'#8a94b4');R(x-2,-5,5,1,c);P(x-1,-6,c)}
 vent(130,-32,26,66,'#4a6a9c');rayo(118,142,-34,92,146,0);
 // subiendo: antepasados de la casa
 foco(162,-92,12);cua(152,-83,20,26,()=>{R(0,0,20,26,'#4a3a50');michi(10,32,{c:G0,t:RJ});EB(4,17,13,5,'#f4f0ec')});
 foco(192,-116,12);cua(182,-107,20,26,()=>{R(0,0,20,26,'#3a5a50');busto(10,27,{t:C4,p:SK[2],q:F4,g:1,b:F4})});
 // la familia en pleno, con la silueta del que se fue
 for(const x of [246,298])foco(x,-146,22);
 cua(222,-134,100,44,(a,b)=>{R(0,0,a,b,'#6a3a4c');for(let i=0;i<a;i+=7)R(i,0,3,b,'#5a2f44');pg('#8a4a5a',0,0,22,0,8,16,0,34);pg('#8a4a5a',a,0,a-22,0,a-8,16,a,34);R(0,b-7,a,7,'#8a6a52');R(0,b-7,a,1,'#b08a68');
  const G=(x,o)=>per(x,b-3,o);G(13,{t:C6,v:C6,l:1,q:F4,p:SK[0]});G(30,{t:'#4a5a9c',s:C4,p:SK[1]});G(78,{t:LA,p:SK[3],q:'#3a2a3a',d:-1});G(92,{t:RO,v:RO,l:1,q:'#c8743a',p:SK[4],d:-1});
  {const x=46,T=b-24;EB(x-3,T,9,8,'#e8dcc8');R(x-4,T+7,10,8,'#e8dcc8');R(x-3,T+14,8,7,'#e8dcc8');txt('?',x+1,T+7,RJ,1,.5)}});
 // la tía que teje: la lana sale del marco y llega al canasto
 R(349,-139,2,12,LA);EB(333,-130,34,44,LB);EB(334,-129,32,42,LA);EB(337,-126,26,36,'#3a4a50');busto(350,-93,{t:'#7a5a9c',p:SK[0],q:'#d8d0dc'});EB(343,-103,15,8,DU);
 tl(DU,1,356,-96,362,-86,358,-70,364,-56,356,-42,350,-38);EB(340,Y-10,18,9,DU);EB(343,Y-10,6,5,'#b8f4d0');pg(ML,338,Y-7,360,Y-7,357,Y,341,Y);N(4,i=>R(341+i*5,Y-6,2,5,LB));
 // marco vacío: enseguida vuelve
 foco(389,-124,16);cua(374,-114,29,34,()=>{R(0,0,29,34,'#4a5a50');EB(4,3,21,40,'#5a6e60');R(1,8,27,17,C7);txt(NT('YA','BACK','JÁ'),14,11,RJ,1,.5);txt(NT('VUELVO','SOON','VOLTO'),14,18,'#4a3a58',1,.5)});
 velo(244,-84,58,50);col(204,-152,Y,9);col(0,-122,0);col(w-12,-152,Y);
},
piso(w,h){piso(w,h,'#7a6484',2,h=>{ // abajo: el taller donde se curan los cuadros
 const tela=(x,y,a,b,c)=>{R(x,y-b,a,b,LB);R(x+1,y-b+1,a-2,b-2,c);R(x+1,y-b*.45,a-2,b*.45-1,no(c,.3));EB(x+a-6,y-b+2,3,3,VE)};
 sala(20,20,104,24,'#5a4058',(x,y)=>{tela(x-48,y,16,18,'#5a8a9a');tela(x-38,y,18,13,RO);tela(x-16,y-3,20,17,'#7a6aa8');R(x-18,y-3,24,3,ML);fant(x+16,y,{h:18,d:-1,ga:1,br:[[-8,6],[-9,9]]});N(4,i=>R(x+30+i*5,y-14-i%2*4,4,14+i%2*4,['#f0e4d0','#d8c8b0'][i%2]))});
 sala(222,20,80,24,TZ,(x,y)=>{R(x-36,y-8,30,8,MC);R(x-36,y-8,30,2,ML);EB(x-28,y-20,12,13,'#e8e4ec');pg('#e8e4ec',x-28,y-15,x-28,y-22,x-23,y-18);pg('#e8e4ec',x-21,y-18,x-16,y-22,x-16,y-15);michi(x+4,y,{c:G4,d:-1,br:[[-9,8],[-8,11]]});tela(x+18,y,18,15,'#c8885a')});
 sala(330,20,62,24,'#5a4058',(x,y)=>{R(x-28,y-6,36,3,MC);fant(x-20,y-6,{h:12,w:5,z:1,go:F2});R(x-24,y-9,32,5,RO);tela(x+13,y,14,16,'#5a8a9a')});
 sala(226,64,92,24,TZ,(x,y)=>{N(4,i=>tela(x-42+i*17,y,14,12+i%2*6,['#7a6aa8','#5a8a9a',RO,'#c8885a'][i]));dorm(x+36,y,G3)})})},
vivo(w,t){const n=fl(t*2.5),k=n%2;
 // el barco: sale de un cuadro y entra en el otro
 const b=memo('bar',()=>draw(17,17,()=>{pg('#8a4a3a',0,11,17,11,14,16,3,16);R(0,11,17,1,VE);R(8,1,1,10,MC);pg(C7,9,1,16,9,9,9);pg('#e0ccc0',7,3,7,9,1,9)})),X=rd(3+t*9%117);
 for(const [a,z] of [[20,60],[74,102]]){const p=max(a,X),q=min(z,X+17);if(q>p)g.drawImage(b,p-X,0,q-p,17,p,-88+rd(sin(t*2)),q-p,17)}
 pon('pin'+k,84,0,32,30,()=>{fant(0,0,{d:-1,so:RJ,b:'j',de:'#c8b8d8',br:[[7,13],[-9,k?6:10]]});R(-14,k?-14:-10,5,1,ML);R(-15,k?-14:-10,2,1,RJ)});
 // la nena saca el brazo del marco; la tía mueve las agujas
 pon('nena'+k,284,-93,26,24,()=>{const T=-15;R(-2,T+7,6,8,DU);EB(-3,T,8,8,SK[0]);R(-3,T,8,3,C1);R(-5,T+1,3,4,C1);R(4,T+1,3,4,C1);P(-1,T+4,INK);P(2,T+4,INK);R(0,T+6,2,1,RO);L(4,T+8,8,T+(k?2:5),DU,2);R(8,T+(k?1:4),2,2,SK[0])});
 pon('agu'+k,350,-95,22,12,()=>{L(-8,-9+k*2,2,-4,VB);L(8,-7-k*2,-2,-4,VB)});
 // el caballero del marco vacío toma el té
 pon('cab'+k,388,-34,28,28,()=>{per(0,0,{t:'#8a3a50',p:SK[0],q:C1,d:-1,br:[[3,5],[-5,k?-3:1]]});R(-4,-13,8,2,'#e8dcec');R(-7,k?-17:-13,4,3,'#fff')})},
piezas:[{x:244,abajo:1,f:()=>S(58,54,()=>{ // andamio de restauración y cajón de embalar
 R(16,0,38,3,'#ffb878');R(16,0,38,1,CR);R(17,3,36,21,C8);R(17,3,3,21,'#f0b070');R(50,3,3,21,'#a85a38');R(17,21,36,3,'#a85a38');for(const y of [8,14])R(20,y,30,1,'#b06a40');R(19,7,32,9,CR);txt(NT('FRÁGIL','FRAGILE','FRÁGIL'),35,9,'#d8384a',1,.5);
 R(4,17,8,7,'#4aa8f0');R(4,17,8,2,CR);R(5,19,2,3,'#a8e0ff');L(10,17,13,11,C0);R(0,24,58,5,'#e8a04a');R(0,24,58,1,CR);R(0,28,58,1,'#a86030');for(const x of [3,51]){tl('#c87840',3,x+2,29,x-1,54);tl('#e8a060',2,x+2,29,x+5,54)}R(2,41,4,2,C0);R(52,41,4,2,C0)}),pl:[[0,58,30],[15,54,54]]}],
obst:[
 {b:'rl',n:8,v:32,fps:9,x:66,f:i=>memo('med',()=>giro(7,(u,v,q)=>q>30?(abs(u)<2&&v<0?'#ff5a7a':'#ffcf42'):v>2?'#e8384a':abs(u)<3&&v>-5?(v===-1&&abs(u)===1?INK:CR):v<-3&&abs(u)<4?'#7a3a2a':'#3aa8e0'))[i]}, // medallón que rueda
 {b:'pp',n:3,per:2.6,duty:.4,hbA:[14,16],hbI:[0,0],x:232,f:i=>S(24,20,()=>{ // sale de la alfombra
  R(0,18,24,2,'#5ae0c0');R(2,17,20,1,CR);if(!i)return;const y=i>1?0:11,a=min(18,y+20)-y;EB(5,y,14,14,F5);R(5,y+7,14,18-y-7,F5);R(5,y+7,2,18-y-7,'#8ad0f0');if(i>1){pg(F5,5,9,0,3,2,2,8,7);pg(F5,18,9,23,3,21,2,16,7);EB(9,9,6,6,'#d8386a');R(10,13,4,2,'#ff9ab8')}R(8,y+4,3,4,INK);R(14,y+4,3,4,INK);P(8,y+4,'#fff');P(14,y+4,'#fff')})},
 {b:'wk',n:2,v:28,fps:6,hb:[12,14],x:330,f:i=>S(17,18,()=>{ // plumero apurado
  for(const [x,y] of [[1,4],[10,4],[3,1],[8,0],[5,5]])EB(x,y,7,8,x%2?'#ff5ab0':'#ff8ad0');EB(4,2,8,9,'#ffb0e0');R(5,5,2,3,INK);R(9,5,2,3,INK);R(6,11,5,3,C0);R(7,13,3,2,'#a85a38');L(7,14,i?4:7,17,C0,2);L(9,14,i?12:9,17,C0,2)})}
]};
}


/* ============ Mansión del Susto, «La casa a oscuras»: lejos, lavadero, desván, música, baile (final) y cola ============
   Una sola noche: se lavan las sábanas de gala, se eligen disfraces, se ensaya el vals y, al alba, bailan fantasmas y personas. */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const hs=(i,j=0)=>{const q=sin(i*91.7+j*237.3+2.9)*43758.5453;return q-fl(q)},rz=Math.sqrt;
const RR=(a,b,y,w,h,c)=>{R(a,y,w,h,c);R(b,y,w,h,c)}; // dos iguales: ojos, patas
const de=(l,f)=>l.forEach(f);
const V=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const Q=(x,y,w,h,c,b)=>{R(x,y,w,h,c);R(x,y,w,1,b)}; // caja con filo de luz arriba
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const pon=(k,x,y,w,h,f)=>D(memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h);f()})),x-(w>>1),y-h); // pose horneada: x al centro, y al pie
const CI='#3a2848',C2='#5a3c68',TP='#6a4a78',TA='#4a5a68',MA='#5a3a34',MC='#8a5c48',MK='#b88860',VE='#ffd07a',FA='#dcecf4',DU='#7ae0a0',AL='#f0a0a0',BZ='#d8a04a',BO='#8a5c3c',LU='#f6f0d4',NO='#1c1a40',AZ='#8a9ad8',RJ='#c8485a',PZ='#a89cb8',HU='#e8e0d0',
 cA='#ffffff',cB='#5a7aa8',cC='#8a3c5c',cD='#a04a68',cE='#ffcf42',cF='#ffd83c',cG='#ffb860',cH='#ffc850',cI='#fff4dc',cJ='#6a74b8',cK='#7a6090',cL='#5a4a78',cM='#3c4468',cN='#7a86b0',cO='#ff8a4a',cP='#e8c4bc',cQ='#c89ca8',cR='#fff4e0',cS='#dcd4c0',cT='#665080',cU='#8a70a0',cV='#fffdf0',cW='#f0dce8',cX='#7a8ab0',cY='#c8f0ff',cZ='#7a4a48',cA1='#8a4a34',cB1='#ffe070',cC1='#fff4a0',cD1='#6a4240',cE1='#8c98c0',cF1='#38d8e8',cG1='#a87c98',cH1='#dcb0b4',cI1='#5aa08c',cJ1='#c8c0e0';
const no=(c,k=.3)=>mix(c,'#1a1236',k),cl=(c,k=.4)=>mix(c,cR,k),NT=(e,n,p)=>words280(e,n,p);
const vacio=(f,m='destination-out')=>{const q=g.globalCompositeOperation;g.globalCompositeOperation=m;f();g.globalCompositeOperation=q};
const halo=(x,y,r,c=cG,n=4,a='16')=>{V(n,i=>{const k=r*(1-i/n);EB(x-k,y-k,k*2,k*2,c+a)})};
const velo=(x,y,w,h,c='#6a5a98')=>{V(4,i=>R(x-6+i*3,y-6+i*3,w+12-i*6,h+6-i*3,c+'1c'))};
/* == la casa: tapiz, zócalo, tablas, marcos == */
const tapiz=(x,y,w,h,c=TP,k=0)=>{R(x,y,w,h,c);for(let i=0;i<w;i+=16){R(x+i,y,min(8,w-i),h,cl(c,.05));R(x+i,y,1,h,no(c,.16))}for(let j=4,r=0;j<h-8;j+=13,r++)for(let i=r%2*8+1;i<w-7;i+=16){const a=x+i,b=y+j,q=cl(c,.2);if(k===1){R(a+2,b,2,7,q);R(a,b+2,6,1,q);RR(a+1,a+4,b+5,1,1,q)}else{pg(q,a+3,b-1,a+6,b+3,a+3,b+8,a,b+3);R(a+2,b+2,2,2,no(c,.1))}}};
const zoc=(x,y,w,h,c=MA,n=22)=>{R(x,y-h,w,h,c);R(x,y-h,w,2,cl(c,.3));R(x,y-h+3,w,1,no(c,.4));for(let i=3;i<w-8;i+=n){const q=min(n-4,w-i-3);R(x+i,y-h+6,q,h-11,no(c,.28));R(x+i+1,y-h+7,q-1,h-12,cl(c,.07));R(x+i+3,y-h+9,q-5,h-16,no(c,.12))}Q(x,y-4,w,4,no(c,.2),cl(c,.2))};
const viga=(x,y,w,h=6,c=MA)=>{Q(x,y,w,h,c,cl(c,.32));R(x,y+h-1,w,1,no(c,.5));for(let i=5;i<w-7;i+=19)R(x+i+hs(i,y)*7,y+2+(i>>3)%2,7,1,no(c,.25))};
const palo=(x0,y0,x1,y1,w=6,c=MA)=>{const a=Math.atan2(y1-y0,x1-x0),s=sin(a)*w/2,k=cos(a)*w/2;pg(no(c,.35),x0+s,y0-k,x1+s,y1-k,x1-s,y1+k,x0-s,y0+k);pg(c,x0+s,y0-k,x1+s,y1-k,x1-s*.5,y1+k*.5,x0-s*.5,y0+k*.5);L(x0+s,y0-k,x1+s,y1-k,cl(c,.28))};
const corn=(x,y,w,c=C2)=>{R(x,y,w,9,c);R(x,y,w,2,cl(c,.35));R(x,y+5,w,1,cl(c,.15));R(x,y+8,w,2,no(c,.55));for(let i=2;i<w-5;i+=8)R(x+i,y+10,5,3,no(c,.2))};
const canto=(x,top,bot,c=C2,k=BZ,w=12)=>{R(x,top,w,bot-top,c);R(x,top,2,bot-top,cl(c,.28));R(x+w-3,top,3,bot-top,no(c,.35));R(x+4,top+16,w-8,bot-top-32,no(c,.22));R(x+4,top+16,1,bot-top-32,no(c,.45));de([[top,9],[bot-8,8]],([y,h])=>{Q(x-1,y,w+2,h,cl(c,.1),cl(c,.45));R(x-1,y+h-1,w+2,1,no(c,.5))});Q(x,top+11,w,2,k,cl(k))}; // cierre de cada escena
const arcoP=(cx,y,w,h)=>{EB(cx-w/2,y-h,w,w,'#000');R(cx-w/2,y-h+w/2,w,h-w/2,'#000')};
const aro=(cx,cy,r,w,c,b,n)=>{V(n,i=>{const a=PI*i/n,e=PI*(i+1)/n-.8/r,R1=r+w;pg(i%2?b:c,cx+cos(a)*r,cy-sin(a)*r,cx+cos(a)*R1,cy-sin(a)*R1,cx+cos(e)*R1,cy-sin(e)*R1,cx+cos(e)*r,cy-sin(e)*r)})}; // arco de dovelas
const tela=(cx,k,y0,y1,n=4)=>{de([-1,1],d=>V(n,i=>{const x=cx+d*(k-i*3);pg(i%2?cD:cC,x-2,y0,x+2,y0,x+d*3+2,y1,x+d*3-2,y1)}));for(let x=cx-k-3,i=0;x<cx+k-3;x+=8,i++)EB(x,y0-4,9,12,i%2?cD:cC);R(cx-k-5,y0-5,k*2+10,3,BZ)};
const ladr=(x,y,w,h,n,s,a,b,c)=>{for(let j=0;j*s<h;j++)for(let i=-(j%2)*n/2;i<w;i+=n){const k=max(0,i),q=hs(i+x,j+n);R(x+k,y+j*s,min(w,i+n-1)-k,s-1,q>.7?a:q<.2?b:c)}};
const marco=(x,y,w,h,c=BZ,f='#3a3458')=>{Q(x,y,w,h,no(c,.2),cl(c));R(x,y,1,h,c);R(x+w-1,y,1,h,no(c,.45));R(x,y+h-1,w,1,no(c,.5));R(x+2,y+2,w-4,h-4,f)};
const vela=(x,y,h=7,r=16)=>{halo(x+1,y-h-3,r,'#ffc060',3,'20');R(x,y-h,3,h,LU);R(x+2,y-h+1,1,h-1,no(LU,.25));P(x,y-h+2,cA);R(x,y-h-4,3,4,VE);R(x+1,y-h-6,1,3,'#fff4c0');P(x+1,y-h-1,'#e8703a')};
const farol=(x,y,r=24)=>{halo(x,y+5,r);R(x-1,y-4,3,3,BO);pg(BZ,x-4,y,x+5,y,x+2,y-3,x-1,y-3);R(x-3,y,7,9,BO);R(x-2,y+1,5,7,VE);R(x-1,y+2,3,5,LU);R(x-4,y+9,9,2,BZ)};
const cadena=(x,y0,y1,c=BO)=>{for(let y=y0;y<y1;y++)R(x-((y-y0)%4===1||(y-y0)%4===2?1:0),y,(y-y0)%4===1||(y-y0)%4===2?3:1,1,(y-y0)%4===1?cl(c,.35):c)};
const cartel=(s,x,y,c=CI,f=VE)=>{const w=tw(s)+10,a=rd(x-w/2);R(a-1,y-1,w+2,15,BZ);R(a,y,w,13,c);R(a-1,y-1,w+2,1,cl(BZ));de([a+1,a+w-2],q=>{P(q,y+1,BZ),P(q,y+11,BZ)});txt(s,x,y+4,f,1,.5)};
const barril=(x,y,w=13,h=15,c=MC,k=BZ)=>{EB(x-w/2,y-h,w,h,c);R(x-w/2+1,y-h+2,w-2,h-2,c);for(let i=3;i<w-1;i+=3)R(x-w/2+i,y-h+1,1,h-1,no(c,.25));R(x-w/2,y-h*.75,w,2,k);R(x-w/2,y-h*.3,w,2,k);R(x-w/2+2,y-h,w-4,1,cl(c))};
const rueda=(x,y,r,c=BZ,n=6)=>{EB(x-r,y-r,r*2+1,r*2+1,no(c,.3));EB(x-r+1,y-r+1,r*2-1,r*2-1,c);vacio(()=>EB(x-r+3,y-r+3,r*2-5,r*2-5,'#000'));V(n,i=>L(x,y,x+cos(i*2*3.1416/n)*(r-2),y+sin(i*2*3.1416/n)*(r-2),no(c,.1)));EB(x-2,y-2,5,5,cl(c,.3))};
/* == los inquilinos == */
// fantasma: 21 px (los chicos, 14). o: d mira, c color, ojo (0 abiertos, 1 dormido, 2 contento), boca, br brazos (dos puntos desde el hombro), go gorro, mo moño, de delantal
const fan=(x,y,o={})=>{const h=o.h||21,w=o.w||(h<17?10:13),d=o.d||1,c=o.c||FA,s=mix(c,cJ,.36),T=y-h,X=x-(w>>1),e=x+d*2,j=T+rd(h*.3);
 if(o.m)pg(s,x-d*(w/2-3),y-8,x-d*(w/2+5),y-1,x-d*2,y-3);EB(X,T,w,w,c);R(X,T+(w>>1),w,h-(w>>1)-3,c);V(3,i=>EB(X+i*w/3,y-6+(i%2),w/3+1,6,i%2?s:c));
 R(d>0?X:X+w-3,T+(w>>1),3,h-(w>>1)-5,s);R(d>0?X+3:X+w-4,T+(w>>1)+3,1,h-(w>>1)-9,mix(c,s,.5));R(x-d*2-(d<0?2:0),T+1,3,1,cA);
 if(o.de){Q(e-4,T+rd(h*.52),7,rd(h*.36),o.de,cl(o.de));R(X,T+rd(h*.52),w,1,no(o.de,.15))}
 if(o.ojo===1){RR(e-3,e+2,j+1,3,1,INK)}else if(o.ojo===2){de([-3,2],a=>{P(e+a,j+1,INK);P(e+a+1,j,INK);P(e+a+2,j+1,INK)})}else{RR(e-3,e+2,j-1,2,3,INK);RR(e-3,e+2,j-1,1,1,cA)}
 RR(e-4,e+4,j+3,1,1,AL);if(o.boca)EB(e-1,j+2,o.boca>1?3:2,o.boca+1,INK);else R(e,j+3,1,1,INK);
 (o.br||[]).forEach((m,i)=>{const a=x+(i?w/2-2:-w/2+1),b=T+h*.52;L(a,b,x+m[0],b+m[1],i?c:s,h<17?2:3);if(i)EB(x+m[0]-1,b+m[1]-1,4,4,c)});
 if(o.mo){pg(o.mo,e-4,j+5,e,j+7,e-4,j+9);pg(o.mo,e+5,j+5,e,j+7,e+5,j+9);P(e,j+7,cl(o.mo,.5))}if(o.go)gorro(o.go,x,T,d,o.gc)};
const gorro=(k,x,T,d,c=RJ)=>{if(k==='dormir'){if(c===RJ)c=cI1;pg(c,x-5,T+3,x+6,T+3,x-d*1,T-5,x-d*8,T-2);R(x-6,T+2,13,2,HU);EB(x-d*8-2,T-3,4,4,HU)}
 else if(k==='galera'){R(x-7,T+1,15,2,c);R(x-4,T-8,9,9,c);R(x-4,T-2,9,2,cl(RJ,.1));R(x-4,T-8,2,7,cl(c,.2))}
 else if(k==='cofia'){EB(x-7,T-2,15,7,HU);R(x-7,T+2,15,2,c);R(x-3,T-1,4,1,cA)}
 else if(k==='pluma'){EB(x-7,T-1,14,5,c);R(x-8,T+2,16,2,no(c,.2));tl(cl(c,.6),2,x-d*4,T,x-d*8,T-6,x-d*11,T-5)}
 else if(k==='flor'){de([[-2,0],[2,0],[0,-2],[0,2]],([a,b])=>EB(x-d*4+a-1,T+1+b-1,3,3,c));P(x-d*4,T+1,VE)}
 else if(k==='pirata'){pg(c,x-9,T+3,x+10,T+3,x+6,T-3,x,T-6,x-5,T-3);R(x-9,T+2,19,1,BZ);EB(x-1,T-3,4,4,LU)}};
// persona: 21 px. o: p piel, t ropa, f pollera, pe pelo, la largo, br brazos
const gente=(x,y,o={})=>{const d=o.d||1,p=o.p||SKINS[0],t=o.t||'#4a6a8a',T=y-21,q=o.pe||'#4a3038',B=o.br||[[-4,6],[4,6]];
 if(o.f){pg(o.f,x-3,T+11,x+4,T+11,x+8,y-1,x-7,y-1);pg(no(o.f,.25),x-(d>0?3:-1),T+11,x-(d>0?1:-4),T+11,x-(d>0?3:-4),y-1,x-(d>0?7:-8),y-1);for(let i=-6;i<8;i+=3)R(x+i,y-2,2,1,cl(o.f,.45))}else{const c=o.b||'#3a3458';R(x-3,T+13,3,7,c);R(x+1,T+13,3,7,no(c,.2));RR(x-3,x+1,y-1,4,1,INK)}
 R(x-3,T+7,7,7,t);R(x-3,T+7,2,7,no(t,.25));if(o.la)R(x-(d>0?4:-2),T+2,3,9,q);EB(x-3,T,8,8,p);R(x-3,T,8,2,q);R(d>0?x-3:x+4,T,1,5,q);if(o.ro)EB(x-(d>0?6:-3),T-1,5,5,q);if(o.z){R(x+(d>0?1:-3),T+4,2,1,INK);R(x+(d>0?4:0),T+4,1,1,INK)}else{RR(x+(d>0?2:-1),x+(d>0?4:-3),T+4,1,1,INK)}P(x+(d>0?1:0),T+6,'#d8706a');if(o.bi)R(x+(d>0?1:-2),T+5,4,1,q);
 B.forEach((m,i)=>{const a=x+(i?3:-2),b=T+8;L(a,b,x+m[0],b+m[1],i?cl(t,.12):no(t,.15),2);R(x+m[0],b+m[1],2,2,p)});if(o.go)gorro(o.go,x,T,d,o.gc)};
// michi: sentado 16, parado 20
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||'#c08058',a=cl(c,.42),s=no(c,.35),h=o.pie?20:16,T=y-h;tl(s,2,x-d*4,y-3,x-d*8,y-4,x-d*9,y-9,x-d*7,y-12);if(o.pie)de([-4,2],q=>{R(x+q,y-5,3,5,c);R(x+q,y-1,4,1,a)});else{EB(x-5,y-9,12,9,c);RR(x-3,x+2,y-2,4,2,a)}
 R(x-4,T+9,9,h-13,o.t||c);EB(x-1,T+10,5,5,o.de||a);pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);RR(x-5,x+5,T,1,1,AL);EB(x-7,T,15,11,c);R(x-1,T,1,3,s);R(x+1,T,1,2,s);const e=x+d*2;EB(e-3,T+6,7,4,a);if(o.z){RR(e-4,e+2,T+5,3,1,INK)}else{RR(e-3,e+3,T+4,1,2,INK)}P(e,T+6,'#d06a7a');
 (o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?o.t||c:no(o.t||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,a)});if(o.mo){pg(o.mo,e-4,T+9,e,T+11,e-4,T+13);pg(o.mo,e+5,T+9,e,T+11,e+5,T+13)}};
const ovillo=(x,y,c)=>{const s=no(c,.3);EB(x-8,y-7,17,8,c);tl(s,2,x+8,y-2,x+3,y-1,x-3,y-1);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);RR(x-9,x-4,y-4,2,1,INK)}; // michi dormido
const murci=(x,y,c='#6a5a90')=>{EB(x-3,y,7,10,c);pg(no(c,.2),x-4,y+1,x-1,y+8,x-5,y+9);pg(no(c,.2),x+5,y+1,x+2,y+8,x+6,y+9);EB(x-2,y+7,6,6,cl(c,.12));pg(c,x-2,y+11,x-2,y+15,x+1,y+12);pg(c,x+4,y+11,x+4,y+15,x+1,y+12);RR(x,x+2,y+9,1,1,INK);RR(x-1,x+2,y-2,1,2,BZ)}; // murciélago dormido, cabeza abajo
const est5=(x,y,c)=>{R(x-2,y-1,5,2,c);R(x-1,y-3,3,6,c);RR(x-2,x+2,y+2,1,1,c)};
const nota=(x,y,c)=>{R(x+2,y-7,1,6,c);R(x+2,y-7,3,1,c);R(x+4,y-6,1,2,c);R(x,y-2,3,2,c)};
const zzz=(x,y,n,c=AZ)=>{for(let i=0;i<min(3,n%4+1);i++)txt('Z',x+i*4,y-i*6,c)};
/* == la vista desde adentro: noche con luna y jardín == */
const vista=MAN.vista=(x,y,w,h,mx,my,r)=>{const e=MAN.alba,c=e?'#a07c98':'#38386c',s=e?'#7c5c84':'#2c2a58';GRAD(x,y,w,h,e?['#8088c4',AL,'#ffe0b0']:['#2a2c62','#4a509a','#8a8ccc'],8);if(!e)V(w*h/90,i=>P(x+hs(i,w)*w,y+hs(i,h)*h*.7,i%3?AZ:LU));if(r){if(e)my=y+h-12;halo(mx,my,r*2.2,LU,3,'20');EB(mx-r,my-r,r*2,r*2,LU);if(!e){EB(mx-r*.5,my-r*.4,r*.6,r*.6,cS);EB(mx+r*.2,my+r*.2,r*.5,r*.4,cS);EB(mx+r*.1,my-r*.7,r*.4,r*.3,cS)}}else{const X=x+w*.55,Y=y+h;R(X,Y-26,9,26,s);pg(s,X-3,Y-25,X+12,Y-25,X+4.5,Y-39);R(X+3,Y-21,3,5,VE);R(X-9,Y-14,9,14,s);R(X-6,Y-11,2,3,VE)}
 for(let i=0;i<w;i+=2){const q=5+sin(i*.11+x)*3+hs(i,3)*3;R(x+i,y+h-q,2,q,c)}for(let i=8;i<w;i+=26){const b=x+i,q=y+h;pg(s,b-4,q,b+5,q,b+.5,q-14-hs(i)*8)}};
MAN.u={fan,gente,michi,ovillo,halo,vela,farol,cartel,velo,est5,no,cl,palo,barril,murci,nota,cadena,rueda};
/* == lejos: la galería de ventanales y, afuera, el jardín con la torre. De la medianoche al alba; al final las paredes se desvanecen == */
const N1=560,N2=380,N3=172;
const torre=(x,y,k)=>{const c=k?'#8a6c98':'#54508e',s=k?'#6c5484':'#403c78',q=k?'#c88aa0':'#6c6aa8',v=(a,b,w=5,h=8)=>{EB(a,b-2,w,5,VE);R(a,b,w,h-2,VE);R(a+(w>>1),b-1,1,h-1,BO)};
 R(x-62,y-44,124,44,c);R(x-62,y-44,124,2,q);V(9,i=>R(x-60+i*14,y-50,8,6,c));pg(s,x-70,y-44,x-26,y-44,x-34,y-64,x-60,y-64);R(x-60,y-64,26,1,q);V(5,i=>R(x-66+i*8,y-52-i%2*6,5,1,no(s,.2)));R(x-44,y-74,7,14,s);
 R(x-14,y-90,34,90,c);R(x-14,y-90,4,90,q);R(x+12,y-90,8,90,s);pg(s,x-20,y-88,x+27,y-88,x+3,y-124);pg(no(s,.2),x+8,y-88,x+27,y-88,x+3,y-124);R(x-18,y-90,43,4,q);R(x+3,y-132,1,10,q);pg(q,x+4,y-132,x+12,y-129,x+4,y-126);V(6,j=>R(x-4+hs(j)*14,y-80+j*13,5,1,s));
 R(x+36,y-70,22,70,c);R(x+52,y-70,6,70,s);pg(s,x+31,y-69,x+63,y-69,x+47,y-98);R(x+33,y-71,29,3,q);
 v(x-3,y-76,8,12);v(x-2,y-52);v(x+7,y-36);v(x+43,y-58);v(x+45,y-34);V(4,i=>v(x-54+i*10,y-34+(i%2)*2));EB(x-3,y-75,8,6,FA);R(x-3,y-72,8,7,FA);RR(x-1,x+2,y-73,1,1,INK);R(x-4,y-16,14,16,s);EB(x-4,y-22,14,14,s);R(x+1,y-14,5,14,VE)};
const lejano=k=>draw(N1,200,()=>{const c=k?'#a888a8':'#46467e',c1=k?'#8e7698':'#3a386e';for(let i=0;i<N1;i+=2){const a=i/N1*2*PI;R(i,150-sin(a*2+1)*9-sin(a*3)*5,2,60,c)}
 torre(300,160,k);for(let i=0;i<N1;i+=2){const a=i/N1*2*PI;R(i,164+sin(a*3+2)*5,2,40,c1)}
 for(let i=0;i<30;i++){const x=(i*47.3)%N1,y=172+sin(x/N1*18.85+2)*5,h=10+hs(i,4)*14;if(abs(x-300)<72)continue;if(i%3){pg(no(c1,.12),x-5,y,x+6,y,x+.5,y-h);R(x-5,y,11,3,c1)}else{EB(x-6,y-h*.8,13,h*.8,no(c1,.08));R(x,y-4,2,6,no(c1,.2))}}
 pg(k?'#e8c0a8':'#7474b4',290,162,300,162,306,176,284,190,322,200,268,200,262,188,296,174);de([[284,170],[310,178],[272,192],[330,194]],([x,y])=>{halo(x,y-6,7,cG,2,'30');R(x,y-5,1,6,c1);R(x-1,y-8,3,3,VE)})});
const cerca=k=>draw(N2,150,()=>{const c=k?'#7a5a80':'#2e2a5c',a=k?'#a87a8c':'#44407a';V(N2,i=>{const q=i%76<3?26:18+(i%4<2?0:1);R(i,150-q,1,q,c);if(i%76<3)R(i,122,1,2,a)});for(let i=0;i<N2;i+=5)P(i+hs(i)*4,134+hs(i,2)*12,a);
 const rama=(x,y,an,l,w)=>{const X=x+cos(an)*l,Y=y+sin(an)*l;L(x,y,X,Y,c,max(1,w));if(l>7)de([-.55,.42],q=>rama(X,Y,an+q+hs(x,l)*.2,l*.7,w-1))};rama(70,136,-1.7,34,5);rama(276,136,-1.42,30,4);
 de([[150,34],[196,26]],([x,h])=>{R(x-1,150-h,3,h,c);V(3,i=>EB(x-7+i*2,136-h+i*9-9,15-i*4+i*4,10,c));EB(x-4,136-h-6,5,3,a)});
 R(222,104,30,3,a);R(226,107,22,20,c);R(232,92,10,12,c);EB(231,84,12,12,c);P(233,88,a);R(226,107,3,20,a);EB(329,90,8,8,c);pg(c,329,94,329,86,333,90);pg(c,337,94,337,86,333,90);R(328,97,10,10,c);R(322,106,22,46,c);R(320,104,26,3,a)});
const pared=al=>draw(N3,al+140,()=>{const F=al,wc='#54406c';g.translate(0,F);
 tapiz(0,-al,N3,al+20,wc);
 const vent=(cx,y,w,h)=>{const o=6;EB(cx-w/2-o,y-h-o,w+o*2,w+o*2,cK);R(cx-w/2-o,y-h+w/2,w+o*2,h-w/2,cK);EB(cx-w/2-o+1,y-h-o+1,w+o*2-2,w+o*2-2,cT);R(cx-w/2-o+1,y-h+w/2,w+o*2-2,h-w/2,cT);vacio(()=>arcoP(cx,y,w,h));const m='#6e5688',r=w/2,cy=y-h+r;de([-w/6,w/6],q=>{const b=rz(r*r-q*q);R(cx+q-1,cy-b,2,b+h-r,m)});for(let j=y-24;j>cy-4;j-=26)R(cx-r,j,w,2,m);
  Q(cx-w/2-9,y,w+18,4,cU,'#b8a0c8');
  de([-1,1],d=>V(5,i=>{const x=cx+d*(w/2+4-i*2.4),t=y-h+18,c=i%2?cC:cD,u=i*3.4;pg(c,x-1,t,x+2,t,x+d*(3-u*.2)+2,y-34,x+d*(3-u*.2)-1,y-34);pg(c,x+d*(3-u*.2)-1,y-34,x+d*(3-u*.2)+2,y-34,x+d*2+2,y+1,x+d*2-1,y+1)}));de([-1,1],d=>R(cx+d*(w/2+2)-5,y-36,10,3,BZ));
  V(w+16,i=>{const s=abs(sin(i*.16));R(cx-w/2-8+i,y-h+(abs(i-w/2-8)/(w/2+8))**2*20-8,1,8+s*6,i%5?'#944460':'#a85470')})};
 vent(86,-16,104,122);
 for(let y=-164;y>-al;y-=134){corn(0,y,N3,'#6a5284');for(let i=0;i<N3;i+=43){R(i+18,y+10,7,10,'#5e4878');R(i+18,y+10,2,10,cK)}vent(86,y-10,70,96);de([22,150],x=>{EB(x-10,y-66,20,26,cK);EB(x-8,y-64,16,22,'#3c3460');fan(x,y-44,{h:14,c:'#a8b4d0',d:x<80?1:-1})})}
 R(3,-150,10,166,cT);R(3,-150,3,166,cU);R(11,-150,2,166,'#443260');R(0,-152,16,6,cU);halo(8,-74,24);R(6,-72,4,10,BZ);R(3,-74,10,3,BZ);R(6,-82,4,8,LU);R(7,-86,2,4,VE)
 zoc(0,32,N3,44,'#54395a',43);V(4,i=>R(0,-4+i*9,N3,40-i*9,'#1c123822'));
 R(0,32,N3,7,'#5a4460');R(0,39,N3,5,'#2c2040');R(0,44,N3,130,'#463658');ladr(0,45,N3,99,18,9,'#52406a','#3e3052','#4a3a60');
 g.translate(0,8);de([[14,0],[100,1]],([x,k])=>{EB(x-3,36,64,60,'#6a5680');R(x-3,66,64,60,'#6a5680');EB(x,39,58,56,'#28204a');R(x,67,58,60,'#28204a');R(x-3,116,64,4,'#7a6690');halo(x+(k?44:12),88,24);vela(x+(k?43:11),116,18,10);
  if(k){V(4,i=>{R(x+4+i*8,98,6,18,cL);EB(x+4+i*8,94,6,8,cL)});ovillo(x+20,94,'#8a7898')}else{R(x+20,94,36,3,MC);RR(x+22,x+50,97,3,19,MC);fan(x+38,94,{h:14,ojo:1,c:'#b0bcd8',go:'dormir'})}});
 R(0,120,N3,40,'#32264a')});
let va=0,uu=0,tt=0;
MAN.lejos=(F,u,av)=>{const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t; // que la luz no salte
 const id=W+'x'+H,alto=H>W,B=(k,f)=>memo(k+id,f),e=MAN.e=clamp((va-.46)/.38,0,1),A=(a,f)=>{if(a<=0)return;g.globalAlpha=min(1,a);f();g.globalAlpha=1},hz=F-(alto?20:14);
 D(B('c0',()=>draw(W,H,()=>{GRAD(0,0,W,H*.86,['#1c1c50','#34387c','#6468b0','#a09cd0'],14);R(0,H*.86,W,H,'#a09cd0');V(W*H/420,i=>{const x=hs(i,1)*W,y=hs(i,2)*H*.62;P(x,y,i%3?'#8a92d0':LU);if(i%17===3){R(x-1,y,3,1,LU);R(x,y-1,1,3,LU)}})})),0,0);
 A(e,()=>D(B('c1',()=>draw(W,H,()=>{GRAD(0,0,W,F-10,['#6c78bc','#b490c0',AL,'#ffc898','#ffe8b8'],15);R(0,F-10,W,H,'#ffe8b8');V(9,i=>{const w=W*(.2+hs(i,5)*.35),x=hs(i,6)*W*1.1-w*.3,y=(F-40)*(.1+i*.095);V(3,j=>R(x+j*7+hs(i,j)*8,y+j*2,w-j*16,2,['#ffd8c0','#f8b0b0','#d898b8'][j]+'b0'))})})),0,0));
 const my=(alto?F-215:F-112)+e*150,mx=W*.62;A(1-e*1.4,()=>D(B('lu',()=>draw(104,104,()=>{halo(52,52,52,'#e8e4ff',5,'1c');EB(33,33,38,38,LU);de([[40,42,8],[54,38,6],[56,54,9],[44,58,5],[62,47,4]],([x,y,r])=>EB(x,y,r,r*.9,'#dcd2c0'));EB(34,36,8,28,cV)})),mx-52,my-52));
 A((va-.7)*5,()=>{const y=hz-30-clamp((va-.7)/.3,0,1)*(alto?70:34);D(B('so',()=>draw(170,170,()=>{halo(85,85,85,'#fff0b0',6,'20');EB(64,64,42,42,'#fff4c8');EB(68,68,34,34,cV)})),W*.52-85,y-85)});
 const capa=(k,n,f,v,y,z=1)=>{const o=((rd(u*v)%n)+n)%n,a=memo(k+'0',()=>f(0)),b=memo(k+'1',()=>f(1));for(let x=-o;x<W;x+=n){D(a,x,y);A(e,()=>D(b,x,y))}};
 capa('l1',N1,lejano,.06,hz-176);R(0,hz+20,W,H,mix('#3a386e','#8e7698',rd(e*8)/8));capa('l2',N2,cerca,.15,hz-112);capa('l3',N2,MAN.parque,.22,hz+25);
 V(4,i=>{const q=(t*(16+i*5)+i*130)%(W+90)-40,y=F-(alto?150+i*42:92+i*13)+sin(t*2+i*2)*7;A(1-e,()=>D(memo('mu'+fl(t*7+i)%2,()=>fl(t*7+i)%2?draw(15,8,()=>pg('#241c48',0,1,5,2,6,0,9,0,10,2,15,1,11,6,7,8,4,6)):draw(15,8,()=>pg('#241c48',0,7,4,2,6,3,6,1,9,1,9,3,11,2,15,7,10,5,7,8,5,5))),q,y))});
 A(1-clamp((va-.72)/.1,0,1),()=>{const al=ce(F)+30,w=B('pa',()=>pared(al+60)),o=((rd(u*.34)%N3)+N3)%N3;for(let x=-o;x<W;x+=N3)D(w,x,F-al-60);R(0,F+140,W,H,'#32264a')});
};

/* == lavadero: los fantasmas SON las sábanas. Se bañan en la pileta, pasan por los rodillos y se secan en la calesita == */
const losaP=(w,h,c,z,b)=>{R(0,0,w,h,b);for(let j=0;j*10+16<h;j++)for(let i=-fl(hs(j,w)*18);i<w;){const n=15+fl(hs(i,j)*12),q=hs(i+5,j);R(i,16+j*10,n-1,9,q>.74?cl(b,.09):q<.2?no(b,.22):no(b,.07));if(q>.4)R(i+2,17+j*10,n-6,1,cl(b,.14));i+=n}Q(0,0,w,16,z,'#fbf6ff');R(0,1,w,2,cl(c,.55));R(0,3,w,1,no(z,.3));R(0,14,w,2,no(z,.6))}; // piso: canto claro, faja y mampostería
const cuarto=(x,y,w,h,c,fn)=>{Q(x-3,y-3,w+6,h+6,'#7a6690','#a890b8');R(x,y,w,h,c);R(x,y,w,3,no(c,.4));R(x,y+h-4,w,4,no(c,.3));fn(x,y+h)}; // habitación al corte, bajo el piso
const doblado=(x,y,c=FA,n=17)=>{R(x,y-5,n,5,c);R(x,y-1,n,1,mix(c,cJ,.4));R(x,y-5,2,4,mix(c,cJ,.3));RR(x+6,x+11,y-3,3,1,INK);RR(x+5,x+14,y-2,1,1,AL)};
const secando=(k,p)=>draw(22,30,()=>{const c=[FA,cW,'#d8f0e0','#f4ecd4','#dce0f8'][k%5],s=mix(c,cJ,.36),q=p?1:-1;V(24,j=>{const o=rd(q*(j/24)**2*3+sin(j*.35+k)*.6);R(2+o,2+j,17,1,j>21?s:c);R(2+o,2+j,3,1,s);R(13+o,2+j,1,j>5&&j<21?1:0,mix(c,s,.6))});V(4,i=>EB(2+q*3+i*4.2,23,5,5,i%2?s:c));
 RR(7,13,8,2,3,INK);RR(7,13,8,1,1,cA);RR(5,16,12,1,1,AL);k%2?EB(9,12,4,3,INK):R(9,12,4,1,INK);de([3,15],x=>{R(x,0,3,6,[RJ,VE,DU][k%3]);R(x+1,0,1,2,INK)})});
MAN.esc.lavadero={w:420,perfil:[[140,28,46,4]],luces:[[42,-84,40],[116,-80,34],[238,-96,44],[318,-96,44],[278,-52,46],[392,-92,30],[36,96,28],[320,48,26]],
fondo(w){const Y=-28,cx=278;
 // la pieza de lavar
 R(0,-172,190,174,'#544a70');ladr(0,-172,190,48,12,6,'#6a4c68','#563e5a','#5e4460');de([47,141],c=>{EB(c-40,-141,80,80,'#4a4168');aro(c,-101,40,6,'#8a5c6c','#754e66',17);});R(0,-101,190,60,'#544a70');
 for(let j=0;j<8;j++)for(let i=0;i<190;i+=8){const q=hs(i,j+3);Q(i,-62+j*8,7,7,q>.8?'#7c98a8':q<.2?'#526880':'#64809a','#86a4b8')}R(0,-66,190,5,'#3c5474');for(let i=2;i<190;i+=8)R(i,-65,4,3,DU);
 // caños de cobre
 const K='#b87050';de([[-112,0,186],[-104,60,186]],([y,a,b])=>{Q(a,y,b-a,5,K,cl(K));R(a,y+4,b-a,1,no(K,.4));for(let x=a+14;x<b;x+=38){Q(x,y-1,5,7,BZ,cl(BZ,.5))}});de([22,56,88],x=>{R(x,-110,4,x===88?70:76,K);R(x,-110,1,x===88?70:76,cl(K))});rueda(24,-92,6,RJ,4);EB(83,-90,14,14,BZ);EB(85,-88,10,10,LU);L(90,-83,93,-86,RJ);
 de([22,56],x=>{tl(BZ,3,x+2,-38,x+9,-38,x+9,-31);R(x,-41,7,2,cl(BZ))});
 // estante de los que ya están doblados, por tela
 viga(8,-70,72,4);de([12,74],x=>pg(MA,x,-66,x+4,-66,x,-59));[[11,3,FA],[33,4,cW],[55,2,'#f4ecd4']].forEach(([x,n,c])=>{V(n,i=>doblado(x+hs(i,x)*2,-70-i*5,i%2?cl(c,.2):c))});
 cartel(NT('SOLO EN FRÍO','COLD WASH ONLY','SÓ A FRIO'),62,-128,'#2c4464',LU);
 // pileta de piedra
 const p='#8a86ac';Q(8,-25,74,25,p,cl(p));Q(6,-28,78,5,cl(p,.18),'#e8e4ff');R(10,-27,70,3,'#a8d8e8');de([13,50],x=>{R(x,-19,28,15,no(p,.2));R(x+1,-18,27,14,cl(p,.05));for(let i=3;i<26;i+=4)R(x+i,-16,2,10,no(p,.14))});R(8,-3,74,3,no(p,.4));V(13,i=>EB(8+i*5.6,-32+hs(i,8)*3,7,6,i%3?cA:'#d8e8ff'));
 // los rodillos de escurrir: entra una sábana gorda y sale una finita
 velo(94,-58,42,58,AZ);de([96,132],x=>{R(x,-58,4,58,cM);R(x,-58,1,58,cN);R(x-2,-3,8,3,cM)});Q(94,-61,44,4,'#4c5680','#a0acd8');R(114,-66,3,6,BZ);EB(111,-70,9,5,BZ);
 de([-51,-41],y=>{R(99,y,34,9,HU);R(99,y,34,2,cA);R(99,y+7,34,2,PZ);V(4,i=>R(103+i*8,y+2,1,5,'#c8bccc'))});
 pg(FA,102,-42,130,-42,130,-14,126,-8,106,-8,102,-14);pg('#a8b8dc',102,-42,106,-42,106,-9,102,-14);RR(110,119,-32,3,1,INK);R(113,-28,6,1,INK);RR(108,123,-29,1,1,AL);R(100,-12,32,12,MK);for(let j=0;j<3;j++)for(let i=0;i<32;i+=4)R(100+i+j%2*2,-11+j*4,2,3,MC);R(99,-13,34,2,cl(MK,.3));
 R(142,-100,1,24,BO);farol(142,-78,26);R(40,-101,1,8,BO);farol(40,-94,26);
 
 // el patio de secar: abanico de hierro y vidrio con la luna
 R(186,-178,w-186,152,'#5c5286');ladr(186,-178,w-186,154,18,11,'#685e94','#524a7a','#5e558a');
 vista(cx-86,Y-114,172,90,cx+44,Y-86,12);{const q=draw(172,90,()=>{R(0,0,172,90,'#5c5286');ladr(0,0,172,90,18,11,'#685e94','#524a7a','#5e558a');vacio(()=>EB(2,5,168,168,'#000'))});D(q,cx-86,Y-114)}
 aro(cx,Y-26,82,8,'#8a80b8','#a89cd0',19);de([58,30],r=>V(150,i=>{const a=PI*i/149;R(cx+cos(a)*r,Y-26-sin(a)*r,2,2,'#4a4478')}));for(let i=1;i<8;i++){const a=PI*i/8;L(cx+cos(a)*30,Y-26-sin(a)*30,cx+cos(a)*83,Y-26-sin(a)*83,'#4a4478',2)}
 for(let i=186;i<w;i+=8)V(3,j=>R(i,Y-24+j*8,7,7,hs(i,j)>.75?'#7c98a8':'#5c7692'));R(186,Y-27,w-186,3,'#a89cd0');R(186,Y-24,w-186,1,'#3a3466');
 pg('#dfe6ff16',cx+24,Y-76,cx+62,Y-90,cx-14,Y,cx-74,Y);
 // la calesita de secar: palo, techito a rayas y manivela
 R(cx-2,Y-92,5,92,BO);R(cx-2,Y-92,2,92,BZ);EB(cx-15,Y-7,31,9,'#4c5680');R(cx-15,Y-3,31,3,cM);EB(cx-13,Y-8,27,6,cN);
 V(8,i=>pg(i%2?HU:cD,cx-44+i*11,Y-87,cx-33+i*11,Y-87,cx+1+(i-3.5)*.6,Y-110,cx+(i-4)*.6,Y-110));V(8,i=>EB(cx-44+i*11,Y-90,11,8,i%2?'#d0c4c4':'#803a58'));R(cx-1,Y-116,3,7,BZ);EB(cx-2,Y-119,5,5,VE);
 // el banco de los que esperan turno
 viga(196,Y-9,34,3,MC);de([198,225],x=>R(x,Y-6,3,6,MA));
 // rincón de la derecha
 R(372,-126,28,20,MA);R(374,-124,24,16,'#26304c');txt('27',386,-119,DU,1,.5);viga(368,-78,36,4);de([371,383,395],x=>{pg('#6c78a8',x-1,-79,x+8,-79,x+7,-83,x+1,-83);R(x+1,-87,6,1,MC);RR(x+1,x+6,-86,1,3,MC)});
 R(386,-106,1,8,BO);farol(386,-98,24);canto(182,-172,-28,'#6a609a',DU,8);canto(0,-172,0);canto(w-12,-178,Y);corn(12,-150,168,'#6a5e90');
},
piso(w,h){losaP(w,h,'#a8c4d8','#6c88a4','#4a4a74');for(let i=0;i<w;i+=16){Q(i,4,15,9,hs(i,2)>.5?'#7c98b4':'#64809c','#98b4cc')}V(7,i=>{const x=20+i*61;EB(x,1,26+hs(i)*12,4,'#d8f0ff');R(x+5,2,10,1,cA)});
 // el caño de vidrio por donde se van las medias perdidas
 R(0,27,w,18,cX);R(0,29,w,14,'#2c4a74');R(0,29,w,2,'#8ab8d8');R(0,40,w,2,'#3c6490');V(11,i=>{const x=12+i*39,y=32+i%3,c=[RJ,VE,DU,AL,AZ][i%5];R(x,y,9,4,c);R(x,y+3,4,5,c);R(x+3,y,2,4,HU);R(x,y+7,3,1,HU);EB(x+14,y+2,3,3,'#a8d8f0')});for(let x=30;x<w;x+=78){R(x,25,6,22,BZ);R(x,25,2,22,cl(BZ))}
 cuarto(24,57,104,48,'#4a3a60',(x,y)=>{V(34,i=>{const a=x+34+hs(i,1)*62,b=y-5-hs(i,2)*(22-abs(a-x-65)*.5);R(a,b,6,3,[RJ,VE,DU,AL,AZ,HU][i%6]);R(a,b+2,3,4,[RJ,VE,DU,AL,AZ,HU][i%6])});fan(x+18,y-3,{m:1,h:14,br:[[8,-3],[10,1]]});R(x+27,y-17,3,7,RJ);vela(x+4,y-4,6,18);R(x+2,y-38,60,1,BO);V(5,i=>{R(x+8+i*12,y-38,3,8,[RJ,DU,VE,AL,HU][i]);R(x+12+i*12,y-38,3,8,[RJ,DU,VE,AL,HU][i])})});R(70,45,14,12,'#2c4a74');RR(69,83,45,2,12,cX);
 cuarto(236,57,120,48,cM,(x,y)=>{Q(x,y-16,120,12,'#4a7a9c','#a8d8e8');V(9,i=>R(x+6+i*13,y-12+i%3*3,7,1,'#7ab0c8'));pg(HU,x+38,y-17,x+66,y-17,x+61,y-10,x+43,y-10);fan(x+52,y-15,{m:1,h:14,go:'pirata',gc:NO,br:[[9,-2],[12,4]]});L(x+60,y-24,x+72,y-10,MC,2);farol(x+92,y-40,20);R(x+92,y-45,1,3,BO)})},
vivo(w,t){const Y=-28,cx=278,n=fl(t*3);
 // el baño: se frota la espalda y suelta pompas
 const b=n%2;pon('ba'+b,46,-26,40,30,()=>{g.translate(0,6);fan(0,0,{ojo:2,br:[[b?-9:-7,-2],[9,b?-9:-5]]});R(7,b?-23:-19,8,4,VE);R(7,b?-20:-16,8,2,HU);EB(-6,-25,6,5,cA);EB(-1,-27,7,6,cA)});V(5,i=>EB(30+i*8,-30+(i+n)%2,8,6,i%2?cA:'#d8e8ff'));
 const po=memo('po',()=>draw(7,7,()=>{EB(0,0,7,7,'#c8e8ff70');EB(1,1,5,5,'#c8e8ff30');P(2,1,cA);P(1,2,cA)}));V(6,i=>{const u=(t*.13+i/6)%1;D(po,20+i*13+sin(t+i*2)*5,-34-u*64)});
 // manivela de los rodillos
 const m=fl(t*4)%4;pon('ro'+m,150,0,46,64,()=>{const a=m*PI/2+.4,X=cos(a)*9,Z=sin(a)*9;rueda(-9,-40,12,cN,6);R(-10+X,-41+Z,3,3,BZ);fan(10,-8,{m:1,d:-1,ojo:1,go:'cofia',gc:cB,br:[[-18+X,-22+Z],[-17+X,-20+Z]]})});
 // la calesita gira: los de atrás primero
 const l=memo('lsec',()=>[0,1,2,3,4].map(k=>[secando(k,0),secando(k,1),draw(22,30,()=>{D(secando(k,0),0,0);vacio(()=>R(0,0,22,30,'#4a4a8a90'),'source-atop')})])),W0=[];V(5,i=>{const a=t*.8+i*2*PI/5;W0.push([sin(a),cos(a),i])});W0.sort((p,q)=>p[0]-q[0]);
 for(const [s,c,i] of W0)if(s<0)D(l[i][2],cx+c*36-11,Y-78+s*4+sin(t*2+i)*1.5);R(cx-2,Y-80,5,70,BO);R(cx-2,Y-80,2,70,BZ);for(const [s,c,i] of W0)if(s>=0)D(l[i][fl(t*2+i)%2],cx+c*36-11,Y-78+s*4+sin(t*2+i)*1.5);
 const k=fl(t*4)%2;pon('man'+k,cx-22,Y,36,30,()=>{michi(-4,0,{pie:1,c:'#c08a5c',de:DU,br:[[8,k?9:13],[10,k?10:14]]});R(6,k?-13:-9,10,2,BZ)});
 // la fila: uno salta de impaciente, otro con su número
 const e=fl(t*2.5)%4===0?3:0;pon('fi1',205,Y-9,20,22,()=>fan(0,0,{h:14,ojo:2,c:cW}));pon('fi2',221,Y-9-e,24,24,()=>{fan(0,0,{h:14,boca:1,br:[[-6,-3],[7,-6]]});R(5,-16,7,6,LU);R(6,-14,4,2,RJ)});},
piezas:[{x:344,f:()=>S(52,30,()=>{ // pila de colchones: el de arriba rebota
 de([[20,'#e8788a','#fff0e0'],[10,'#58b8c8','#e8fff8'],[1,cH,'#fff8dc']],([y,a,b])=>{R(1,y,50,10,a);R(0,y+2,52,6,a);for(let i=3;i<50;i+=7)R(i,y,3,10,b);R(1,y+8,50,2,dk(a,.25));V(4,i=>P(7+i*13,y+5,INK))});R(0,0,52,2,CREAM);R(0,2,52,1,'#ffe8a0')}),pl:[[0,52,30,'b']]}],
obst:[
 {b:'fl',n:2,v:52,fps:7,y:[7,9],amp:1,hb:[15,8],x:206,f:i=>S(24,16,()=>{ // almohada con alas de pluma
  de([[-1,8],[1,16]],([d,x])=>V(3,k=>pg(k%2?cV:cY,x-d*1,5+k,x+d*(8-k*2),i?k*2:14-k*2,x+d*1,9)));R(5,4,14,10,'#ff7aa0');de([[3,3],[18,3],[3,13],[18,13]],([a,b])=>R(a,b,3,2,'#ffb0c8'));R(5,4,14,2,'#ffc0d4');R(5,12,14,2,'#c84a78');RR(6,12,7,3,3,cA);RR(6,12,8,1,1,INK);R(9,11,3,1,INK)})},
 {b:'fl',n:2,v:68,fps:9,y:[7,9],amp:1,hb:[13,8],x:92,f:i=>S(24,16,()=>{ // un par de medias que se escapó volando
  de([-1,1],d=>{const x=11.5+d*2,y=i?-1:1,c=(a,b,w,h,q)=>R(d>0?a:23-a-w,b,w,h,q);V(7,k=>{const Y=6+y*k*.8+(i?1:-1);c(13+k,Y,1,5,k%4<2?'#ff4a52':cR)});c(19,i?1:9,4,6,'#ff4a52');c(20,i?1:14,4,2,cF)});EB(8,4,8,9,cF);RR(9,13,7,2,2,INK);R(10,10,3,1,INK);R(11,2,2,3,'#b07040')})},
 {b:'hp',n:2,v:24,bh:15,per:.85,fps:4,hb:[14,11],x:44,f:i=>S(19,15,()=>{ // el jabón resbaladizo
  const y=i?0:2;V(5,k=>EB(k*4-1,10+k%2,6,5,k%2?cA:cY));EB(1,y,17,12,'#38c878');EB(2,y,15,9,'#6af0a0');R(5,y+2,7,1,'#e0fff0');RR(4,10,y+5,2,3,INK);RR(4,10,y+5,1,1,cA);R(7,y+8,2,1,INK);EB(14,y-1,4,4,'#e0ffff')})}
]};

/* == desván: la noche antes del baile todos revuelven los baúles == */
MAN.esc.desvan={w:420,tablas:[[96,26],[296,26]],cruce:{t:'duda',n:2,f:w=>S(w,17,()=>{ // tablón fantasma: madera con un hilo de luz verde
 R(1,5,w-2,6,MC);Q(0,0,w,6,MK,CREAM);R(0,1,w,1,'#e0b888');R(0,5,w,1,MA);for(let x=8;x<w-6;x+=15){R(x,2,9,1,MC);R(x+3,7,7,1,MA)}de([3,w-5],x=>{R(x,2,2,2,DU);P(x,2,cA)});for(let i=0;i<w-6;i+=7)pg(DU,3+i,11,8+i,11,5+i,14+i%3)})},
luces:[[206,-88,46],[172,-34,38],[34,-44,34],[262,-104,26],[366,-62,40],[92,-124,24],[110,84,26],[318,84,26]],
fondo(w){const cx=206;
 // el techo
 V(14,j=>{const c=mix('#4a3a5c','#6e5478',j/13);Q(0,-176+j*10,w,10,c,cl(c,.14));V(7,i=>R(hs(i,j)*w*.94,-174+j*10,3+hs(j,i)*18,1,no(c,.2)))});for(let x=12;x<w;x+=36){R(x,-176,6,136,'#5e4250');R(x,-176,1,136,'#8a6470');R(x+5,-176,1,136,'#38284a')}
 zoc(0,0,w,40,'#5a4660',36);Q(0,-43,w,4,MC,MK);
 // el frontón con la ventana redonda y la luna, justo donde apunta el telescopio
 pg('#74608c',cx,-166,cx+100,-40,cx-100,-40);V(13,j=>{const y=-150+j*9,k=(y+162)*.76;R(cx-k,y,k*2,1,'#665280');for(let i=-k+j%2*9;i<k-8;i+=18)R(cx+i,y,1,9,'#665280')});
 vista(cx-32,-122,64,64,cx+9,-94,15);{D(draw(72,72,()=>{R(0,0,72,72,'#74608c');vacio(()=>EB(5,5,62,62,'#000'))}),cx-36,-126)}
 palo(cx-104,-36,cx,-168,8);palo(cx,-168,cx+104,-36,8);de([1,-1],k=>{g.save();g.translate(0,-90);g.scale(1,k);aro(cx,0,30,7,'#a898c4','#8c7cac',11);g.restore()});R(cx-1,-120,3,60,cL);R(cx-30,-91,60,3,cL);
 pg('#e4eaff1c',cx-16,-68,cx+24,-68,cx-34,0,cx-112,0);pg('#e4eaff14',cx-6,-68,cx+14,-68,cx-54,0,cx-92,0);
 // tirante y pendolones, con los murciélagos en gorro de dormir
 viga(0,-138,w,8);de([66,348],x=>{palo(x-34,-134,x,-172,5);palo(x,-172,x+34,-134,5);R(x-3,-172,6,36,MA);R(x-3,-172,1,36,MC)});
 for(let i=0;i<5;i++){const x=24+i*15+(i>2?8:0);if(i===2)continue;murci(x,-130+i%2,['#7a6aa8','#8a5c7c','#5c6aa0'][i%3]);pg([RJ,DU,VE][i%3],x-2,-118+i%2,x+4,-118+i%2,x+2,-112+i%2)}farol(92,-124,22);R(92,-131,1,4,BO);
 // espejo de pie: devuelve el sombrero pero no al que lo lleva
 de([16,46],x=>R(x,-46,2,46,BZ));Q(12,-3,40,3,MC,MK);EB(17,-54,31,48,BZ);EB(19,-52,27,44,'#5a70a0');pg('#a8c4e8',24,-22,38,-46,42,-42,28,-16);gorro('galera',33,-24,-1,NO);EB(27,-58,11,6,BZ);
 // baúl abierto lleno de disfraces y torre de sombreros
 R(56,-15,34,15,MC);R(56,-15,34,2,MK);de([60,82],x=>R(x,-15,3,15,BZ));R(71,-13,5,5,BZ);pg(cZ,54,-31,86,-31,90,-16,56,-16);pg(no(cZ,.4),57,-29,84,-29,87,-18,59,-18);de([[58,RJ,7],[65,DU,9],[72,VE,6],[79,cB,8]],([x,c,h])=>{EB(x,-16-h,10,h+3,c);R(x+3,-14,4,5+h%3,c);P(x+4,-14-h,cl(c,.5))});
 // el astrónomo
 marco(126,-74,26,22,MK,'#2a3468');de([[131,-68],[137,-64],[143,-67],[146,-59],[139,-57]],([x,y])=>P(x,y,VE));tl(AZ,1,131,-68,137,-64,143,-67,146,-59,139,-57,137,-64);
 de([150,162,175],x=>L(163,-26,x,-1,MA,2));R(160,-30,7,5,BO);palo(146,-20,190,-52,9,BZ);palo(182,-46,194,-55,13,BO);palo(142,-17,148,-22,5,BO);L(150,-26,186,-52,cl(BZ,.6));EB(191,-61,6,9,'#a8d0f0');barril(133,0,13,9,MC);
 // hamaca del abuelo, entre dos cabios
 de([[236,244],[293,285]],([x,y])=>{tl('#b89c78',1,x,-131,x,-108,y,-94);R(x-2,-132,5,3,BZ)});pg(cC,243,-95,286,-95,280,-82,250,-82);V(5,i=>R(250+i*7,-88,3,6,VE));
 // costura de gala
 [[338,'#c86a7c',0],[364,'#6a9ad0',1],[392,'#e0b45c',2]].forEach(([x,c,k])=>{R(x-1,-14,3,14,BO);R(x-6,-2,13,2,BO);R(x-1,-47,3,4,BZ);EB(x-2,-50,5,5,BZ);pg(HU,x-5,-43,x+6,-43,x+4,-30,x-3,-30);pg(c,x-5,-39,x+6,-39,x+3,-30,x-2,-30);pg(c,x-3,-30,x+4,-30,x+12,-6,x-11,-6);for(let i=-10;i<11;i+=4){EB(x+i,-9,5,5,cl(c));L(x+i*.3,-28,x+i+1,-9,no(c,.2))}if(k===1)V(5,i=>P(x-6+i*3,-18+i%2*5,LU));});
 de([[326,-78,20],[342,-80,24],[360,-77,18]],([x,y,h])=>{pg(LU,x,y,x+10,y,x+12,y+h,x-2,y+h);L(x+2,y+3,x+7,y+h-3,AZ);P(x+5,y-1,RJ)});R(372,-84,30,3,MC);de([[375,RJ],[383,DU],[391,VE]],([x,c])=>{R(x,-91,6,7,c);R(x-1,-92,8,1,MK);R(x-1,-85,8,1,MK)});farol(384,-118,26);R(384,-131,1,9,BO);
 // trastos sobre el tirante
 EB(302,-149,11,11,BZ);EB(304,-147,7,7,LU);ovillo(256,-138,'#a87a60');
 canto(0,-176,0,'#5a4668',MK);canto(w-12,-176,0,'#5a4668',MK);
},
piso(w,h){losaP(w,h,MK,'#8a6250','#4c3a58');for(let x=0,i=0;x<w;i++){const n=26+fl(hs(i,8)*16);R(x,4,n-1,9,hs(i)>.6?'#96705a':'#7c5648');R(x+3,7+i%3,n-14,1,'#6a4640');P(x+2,6,VE);P(x+n-4,10,VE);x+=n}for(let x=8;x<w;x+=32){Q(x,16,9,9,MA,MC)}
 de([96,296],x=>{vacio(()=>R(x,0,26,4,'#000'));R(x,0,26,28,'#1a1236');for(let i=0;i<26;i+=5)R(x+i,22+hs(i,x)*5,3,9,MA);});
 // abajo duermen las personas: un fantasma arropa a la nena, otro espía por el agujero
 cuarto(20,34,152,64,'#6a5078',(x,y)=>{tapiz(x,y-60,152,56,'#6a5078');de([12,70],q=>R(x+q,y-46,3,46,MC));pg(cC,x+9,y-46,x+76,y-46,x+70,y-54,x+16,y-54);V(8,i=>EB(x+9+i*8.4,y-48,9,6,i%2?cD:cC));R(x+13,y-14,60,10,HU);R(x+26,y-17,47,12,'#5a8ab0');V(5,i=>R(x+30+i*9,y-17,4,12,'#78a8c8'));EB(x+14,y-20,13,8,cA);EB(x+17,y-23,9,9,SKINS[0]);R(x+17,y-23,9,3,cA1);R(x+20,y-18,2,1,INK);zzz(x+26,y-28,2);fan(x+56,y-16,{h:16,d:-1,ojo:2,br:[[-12,2],[-9,4]]});vela(x+90,y-14,6,20);R(x+84,y-14,16,3,MC);R(x+91,y-11,3,7,MC);fan(x+88,y-24,{m:1,h:14,boca:1,c:'#c8f0dc',br:[[-4,-8],[5,-8]]});de([[116,RJ],[130,DU]],([q,c])=>marco(x+q,y-44,11,13,BZ,c));R(x+112,y-20,34,16,MA);R(x+112,y-20,34,2,MC);R(x+128,y-18,1,13,MC)});
 cuarto(216,34,150,64,TA,(x,y)=>{V(4,j=>{R(x+6,y-48+j*12,50,2,MC);V(11,i=>R(x+8+i*4.3,y-57+j*12+i%3,3,9-i%3,[RJ,cB,DU,VE,PZ][fl(hs(i,j+x)*5)]))});pg('#e8d8a8',x+80,y-60,x+106,y-60,x+103,y-54,x+83,y-54);R(x+62,y-14,50,3,MC);RR(x+66,x+106,y-11,3,7,MC);gente(x+74,y-12,{z:1,bi:1,t:'#7a4a68',pe:'#a8a0a8',br:[[3,6],[6,5]]});R(x+80,y-18,14,4,LU);vela(x+100,y-14,6,20);fan(x+124,y-3,{m:1,d:-1,br:[[-12,-6],[-13,-4]]});R(x+108,y-22,5,4,HU)})},
vivo(w,t){const n=fl(t*2.5),a=n%2;
 // el que se prueba sombreros
 const s=fl(t*.7)%3;pon('som'+s,70,0,34,34,()=>{fan(-4,0,{h:18,d:-1,ojo:s===1?2:0,go:['galera','pirata','pluma'][s],gc:[NO,NO,RJ][s],br:[[-8,s?-6:-1],[8,s===1?-8:0]]})});
 pon('ast'+a,133,-9,30,28,()=>{fan(0,0,{ojo:1,go:'dormir',gc:cB,br:[[-7,2],[9,a?-3:-1]]})});
 pon('abu'+fl(t)%2,264,-88+fl(t)%2,46,24,()=>{EB(-15,-13,30,12,FA);EB(-19,-15,13,13,FA);RR(-17,-12,-9,3,1,INK);pg(cB,-20,-12,-9,-14,-18,-20);R(-20,-12,11,2,HU);EB(-10,-6,24,5,'#a8b8dc')});zzz(258,-110,n);
 pon('cos'+a,350,0,34,32,()=>{fan(-10,0,{m:1,ojo:0,go:'flor',gc:AL,br:[[4,-2],[13,a?-3:3]]});L(4,a?-14:-8,7,a?-15:-9,LU)});
 V(9,i=>{const u=(t*.05+hs(i,3))%1;P(118+u*70+hs(i)*34+sin(t+i)*4,-66+u*62,i%3?'#c8d0f8':VE)})},
piezas:[{x:222,f:()=>S(58,52,()=>{ // baúl de viaje y, encima, la caja de sombreros
 R(0,24,58,28,'#c8604a');Q(0,24,58,3,'#ffb878',CREAM);R(0,27,58,1,'#7a3030');de([8,44],x=>{R(x,27,6,25,cH);R(x,27,2,25,'#ffe8a0')});R(24,33,10,9,cH);R(28,36,2,4,INK);de([0,55],x=>{R(x,24,3,6,cH);R(x,46,3,6,cH)});R(17,44,6,5,DU);R(36,45,6,5,'#8ad0ff');R(0,49,58,1,'#8a3a34');
 R(24,3,30,21,'#5a9ae0');for(let i=0;i<30;i+=6)R(24+i,3,3,21,'#a8d8ff');Q(22,0,34,5,'#ff7a90',CREAM);R(22,4,34,1,'#a83a58');R(37,5,4,19,'#ff7a90')}),pl:[[0,58,28],[22,56,52]]}],
obst:[
 {b:'hp',n:2,v:26,bh:9,per:.7,fps:4,hb:[16,13],x:72,f:i=>S(22,18,()=>{ // caballito de madera que se hamaca solo
  const p='#ffd9a0',q=i?1:0,l=(x,y,X,Y)=>L(x,y,X,Y,p,3);tl('#e8384a',3,0,13+q*2,6,16,15,16,21,15-q*2);l(7,10,5,14);l(15,10,17,14);R(6,6,12,6,p);R(6,10,12,2,'#d8a060');pg(p,5,10,4+q,1,8,1,11,7);R(q,3+q,6,4,p);P(q+1,5+q,INK);P(4+q,3,INK);R(5+q,0,2,2,p);tl(cF1,2,8,1,10,4,10,6);tl(cF1,2,17,6,20,8,19,11);R(10,4,6,4,'#e8384a');R(10,4,6,1,cF);EB(6,8,2,2,'#e8384a')})},
 {b:'pp',n:3,per:2.6,duty:.4,hbA:[13,15],hbI:[0,0],x:192,f:i=>S(18,20,()=>{ // caja sorpresa
  const y=i===2?0:i===1?8:20;if(i){tl('#e8f0ff',2,9,12,6,10,12,8,8,y+7);EB(4,y,11,10,'#7af0b0');RR(6,11,y+3,2,3,INK);R(8,y+7,3,1,INK);pg('#ff5a8a',4,y+3,0,y-1,8,y);pg(cF,14,y+3,18,y-1,10,y)}Q(2,12,14,8,'#8a5af0','#d0b0ff');est5(9,16,cF);if(i<2)R(1,11-i*2,16,2,cF);else R(15,8,2,5,cF)})},
 {b:'hg',x:392,y:[7,7],hb:[16,10],f:()=>S(24,66,()=>{ // percha con un saco que cuelga de su hilo
  R(11,0,2,46,'#fff0b0');tl(cF,2,12,46,15,48,12,51);pg('#40c8d8',12,50,23,56,21,65,3,65,1,56);pg(cO,9,52,16,52,12.5,60);R(12,58,1,7,INK);P(14,60,cC1);P(14,63,cC1);RR(1,20,57,3,7,'#2a90b0');R(4,63,17,1,'#a8f4ff')})}
]};

/* == sala de música: el cuarteto ensaya el vals delante del órgano == */
MAN.esc.musica={w:420,perfil:[[112,22,36,4]],luces:[[48,-108,42],[176,-106,34],[276,-106,34],[226,-60,46],[388,-84,36],[222,72,30]],
fondo(w){const Y=-22,ox=226;
 tapiz(0,-176,w,178,'#6a3c58',1);corn(0,-160,w,'#8a5a5c');zoc(0,0,150,30,cD1);zoc(140,Y,w-140,28,cD1);
 // ventana de la platea y su cortina
 R(22,-146,54,74,'#8a6a84');vista(26,-142,46,66,56,-118,9);R(48,-142,2,66,'#5a4068');R(26,-112,46,2,'#5a4068');tela(49,28,-148,-68);
 // el órgano
 halo(ox,-80,92,cG,4,'10');R(148,Y-40,156,40,'#74483c');Q(148,Y-42,156,4,MK,cl(MK));
 for(let i=-9;i<=9;i++){const x=ox+i*8-3,h=58+30*abs(cos(i*.52))+(abs(i)>7?12:0),y=Y-42-h,c=cE1;R(x,y,7,h,c);R(x+1,y,2,h,cl(c,.45));R(x+5,y,2,h,no(c,.35));EB(x,y-2,7,5,cl(c,.2));EB(x+1,y-1,5,3,'#3a3460');pg(no(c,.55),x+1,Y-52,x+6,Y-52,x+3.5,Y-60);R(x+1,Y-51,5,1,LU);R(x-1,y+14,9,2,BZ)}
 de([146,298],x=>{R(x,-152,8,110,'#74483c');R(x,-152,2,110,MK);EB(x-1,-160,10,10,BZ);R(x-2,-152,12,3,BZ)});V(21,i=>{const x=154+i*7.2,y=-68+sin(i/20*PI)*6;EB(x-3,y-2,7,6,i%2?BZ:'#a87440')});
 R(196,Y-30,60,4,LU);for(let i=0;i<19;i++)if(i%7!==2&&i%7!==6)R(198+i*3,Y-30,2,2,INK);R(192,Y-26,68,5,MC);marco(214,Y-56,24,14,BZ,LU);V(3,i=>R(217,Y-52+i*3,17,1,'#7a6a88'));de([160,284],x=>V(3,j=>V(3,i=>EB(x+i*6,Y-34+j*7,4,4,j+i&1?HU:BZ))));vela(204,Y-42,8,20);vela(246,Y-42,8,20);
 cartel(NT('VALS DEL ALBA','DAWN WALTZ','VALSA DA AURORA'),112,-124,'#4a2440');R(112,-150,1,25,BZ);
 // el riel de donde cuelgan las lámparas (alguna cae)
 tl(no(BZ,.1),2,0,-73,112,-73,148,-95,w,-95);tl(cl(BZ),1,0,-74,112,-74,148,-96,w,-96);de([[14,-73],[88,-73],[180,-95],[262,-95],[342,-95]],([x,y])=>{R(x,y,1,6,BO);R(x-2,y+6,6,5,'#ffe0a0');R(x-3,y+5,8,1,BZ);halo(x,y+8,9,cG,2,'20')});
 // busto con orejeras, arpa y metrónomo
 R(94,-26,16,26,'#a098b8');R(92,-28,20,3,cl('#a098b8'));R(92,-3,20,3,'#8078a0');EB(95,-36,15,10,HU);EB(97,-48,11,13,HU);EB(98,-50,10,6,'#c8c0d0');P(104,-43,'#8078a0');R(107,-42,2,3,HU);tl(RJ,1,96,-43,98,-51,106,-51,109,-43);EB(94,-45,5,6,RJ);
 tl(BZ,3,380,Y-3,376,Y-40,384,Y-50,396,Y-44,402,Y-50);tl(BZ,4,402,Y-50,390,Y-4);R(376,Y-4,20,4,BO);V(7,i=>L(379+i*3,Y-44+(i<3?-i*2:i-3),380+i*2,Y-5,HU));
 marco(350,-86,24,24,BZ,'#3a4a6a');gente(362,-66,{t:NO,pe:HU,ro:1});canto(0,-172,0,'#6a4250');canto(w-12,-172,Y,'#6a4250');
 // sillas de la platea
 de([22,44,66],x=>{R(x-9,-22,3,22,MA);R(x-9,-24,4,12,RJ);R(x-9,-10,15,3,RJ);R(x+3,-8,2,8,MA)});
},
piso(w,h){losaP(w,h,MK,'#8a5a4a','#4a3450');for(let i=0;i<w;i+=8){pg(i%16?'#a06a50':'#8a5644',i,4,i+8,4,i+4,13,i-4,13);L(i,4,i-4,12,'#6a4038')}R(0,4,w,1,cl(MK,.1));
 // bajo el escenario, dos fantasmas pisan los fuelles del órgano
 cuarto(150,30,150,62,'#54405c',(x,y)=>{de([22,92],q=>{pg('#a86a58',x+q,y-5,x+q+38,y-5,x+q+38,y-(q<50?26:14),x+q,y-10);for(let i=1;i<5;i++)L(x+q,y-5-i,x+q+37,y-5-i*(q<50?4:2),'#6a3c48');R(x+q-2,y-5,42,3,MC);L(x+q,y-11,x+q+38,y-(q<50?28:16),MK,2);fan(x+q+26,y-(q<50?25:13),{h:16,ojo:q<50?2:0,br:[[-8,-5],[8,-5]]})});V(6,i=>{const q=x+66+i*4;R(q,y-60,3,40+i%2*6,cE1);R(q,y-60,1,40,LU)});vela(x+8,y-4,8,20);tl(cE1,4,x+44,y-52,x+66,y-52)});
 cuarto(18,30,86,62,'#4a4668',(x,y)=>{pg(MC,x+8,y-4,x+30,y-4,x+26,y-22,x+23,y-46,x+15,y-46,x+12,y-22);pg(cD,x+11,y-7,x+27,y-7,x+24,y-21,x+21,y-42,x+17,y-42,x+14,y-21);ovillo(x+21,y-6,'#d8a878');EB(x+44,y-26,24,24,BZ);EB(x+47,y-23,18,18,'#6a4a50');R(x+52,y-36,8,14,BZ);pg(BZ,x+46,y-42,x+66,y-42,x+60,y-33,x+52,y-33);zzz(x+30,y-28,2);michi(x+75,y-3,{d:-1,z:1,c:PZ})});
 cuarto(326,30,72,62,'#5a4a50',(x,y)=>V(16,i=>{const a=x+5+i%4*16,b=y-47+(i>>2)*13;R(a,b,13,6,LU);R(a+2,b+2,8,1,PZ);R(a-1,b+6,17,2,MC)}))},
vivo(w,t){const Y=-22,n=fl(t*3),a=n%2;
 // cuarteto: dos violines, viola y chelo
 const mus=(k,x,b,o)=>pon('mu'+k+b,x,Y,44,44,()=>{const d=o.d,v=o.vi;R(-6,-10,12,2,RJ);RR(-5,4,-8,2,8,MA);fan(0,-6,{h:20,...o,br:[[d*-7,3],[d*9,b?-3:2]]});
  if(o.chelo){pg('#b8643c',d*3,-3,d*13,-3,d*11,-12,d*13,-20,d*4,-20,d*6,-12);L(d*8,-20,d*7,-34,INK,2);L(d*7,-20,d*8,-4,VE);L(d*1,b?-13:-9,d*17,b?-9:-14,LU)}else{pg(v,d*3,-15,d*7,-18,d*11,-15,d*8,-12,d*4,-11);L(d*10,-17,d*15,-20,INK,2);L(d*4,b?-22:-18,d*12,b?-9:-13,LU)}});
 de([214,238],x=>{R(x,Y-16,1,16,BO);pg(LU,x-6,Y-23,x+6,Y-23,x+5,Y-15,x-5,Y-15);R(x-3,Y-20,7,1,PZ);R(x-3,Y-18,5,1,PZ)});
 mus(0,170,a,{d:1,vi:'#d8844a',mo:RJ});mus(1,196,a,{d:1,vi:'#c8703c',go:'pluma',gc:cB,ojo:1});mus(2,256,1-a,{d:-1,vi:'#a85a40',go:'flor',gc:AL});mus(3,284,1-a,{d:-1,chelo:1,ojo:1,go:'galera',gc:NO});
 V(5,i=>{const u=(t*.16+i*.2)%1;D(memo('no'+i%3,()=>draw(6,8,()=>nota(0,8,[VE,DU,AL][i%3]))),178+i*24+sin(t*2+i)*6,Y-26-u*56)});
 // la platea: una señora con el nene fantasma en la falda y dos michis
 pon('pu'+n%4,50,-4,96,40,()=>{gente(-27,-2,{f:cB,t:'#7a4a68',pe:HU,ro:1,br:[[4,4],[8,3]]});fan(-19,-7,{h:13,ojo:2});michi(-4,-4,{c:'#d89858',z:1});const b=n%4<2;michi(18,-4,{c:PZ,br:b?[[6,13],[8,13]]:[[2,11],[11,9]]})});
 pon('pia'+a,370,Y,30,34,()=>{fan(0,0,{m:1,d:-1,mo:NO,ojo:2,br:[[-11,a?-4:0],[-10,a?1:-3]]})});},
piezas:[{x:300,f:()=>S(58,52,()=>{ // piano con la pila de partituras encima
 Q(0,24,58,5,'#4a68d8',CREAM);R(0,25,58,1,'#8aa8ff');R(2,29,54,13,'#3850b0');R(2,29,54,2,'#22307c');de([4,46],x=>{R(x,42,7,8,'#3850b0');R(x,42,2,8,'#8aa8ff');EB(x+1,48,5,4,cE)});R(40,32,18,5,'#fff8ec');V(5,i=>R(42+i*3,32,2,3,INK));R(8,33,24,6,cE);R(10,35,20,2,'#a86a20');
 [['#ff6a6a',19],['#fff0c8',14],['#6ad8a8',9],['#fff0c8',4]].forEach(([c,y],i)=>{R(4+i%2*2,y,32,5,c);R(4+i%2*2,y+4,32,1,dk(c,.25));R(9+i%2*2,y+1,12,1,lt(c,.5))});R(2,1,36,4,'#ff9a5a');R(2,0,36,1,CREAM);R(17,2,6,2,'#8a3a4a')}),pl:[[0,58,28],[2,38,52]]}],
obst:[
 {b:'cae',x:336,alto:58,bits:[cF,cO,'#fff4d0'],f:()=>S(13,16,()=>{ // lámpara de tulipa
  R(5,0,3,4,cE);pg(cO,4,3,9,3,13,11,0,11);pg('#ffc08a',4,3,6,3,4,11,1,11);R(0,10,13,2,cE);EB(3,10,7,6,'#fff4a8')}),resto:()=>S(16,11,()=>{pg(cO,1,3,9,0,12,8,3,10);pg('#ffc08a',1,3,5,1,7,9,3,10);R(10,1,3,8,cE);EB(11,3,5,5,'#fff4a8');R(0,9,14,2,'#c84a3a')})},
 {b:'hp',n:2,v:24,bh:15,per:.85,fps:5,hb:[13,13],x:92,f:i=>S(18,18,()=>{ // corchea que se salió del pentagrama
  const y=i?0:1;R(8,y,3,13,cF1);pg(cF1,8,y,17,y+3,17,y+8,8,y+5);R(8,y,1,12,'#b8fbff');EB(0,8+y,12,9,cF1);EB(1,8+y,8,4,'#90f4ff');RR(3,7,11+y,2,3,INK);P(5,15+y,INK)})},
 {b:'rl',n:8,v:32,fps:9,hb:[13,13],x:226,f:i=>memo('pand',()=>giro(7,(u,v,r)=>r>30?((u*u*3+v*7)%5<2?cC1:'#ff4a5a'):r>22?'#ff8a94':u===v||(u>0&&abs(v)<2)?'#ff4a5a':'#fff0d0'))[i]} // pandereta
]};

/* == final: el salón de baile a cielo abierto. Amanece y bailan juntos fantasmas y personas == */
const sol=(x0,n)=>{const l=[];V(n*6,i=>l.push([x0+i%n*78,95-fl(i/n)*85,90]));return l}; // rejilla de luz: el día
const colu=(x,Y,top)=>{const c='#d8b0b4';R(x-6,top,12,Y-top,c);R(x-6,top,3,Y-top,'#ffe4cc');R(x+3,top,3,Y-top,cG1);de([-1,2],q=>R(x+q,top+8,1,Y-top-16,'#b88ca0'));de([[top,5],[Y-6,6]],([y,h])=>{Q(x-9,y,18,h,cP,cI);R(x-9,y+h-1,18,1,cG1)});R(x-7,top+6,14,2,BZ)};
const balau=(x,Y,w)=>{R(x,Y-3,w,3,cQ);Q(x,Y-17,w,4,cP,cI);for(let i=2;i<w-3;i+=8){R(x+i+1,Y-13,3,10,cQ);EB(x+i,Y-10,5,6,cH1);P(x+i+1,Y-9,cI)}};
const arcada=(x0,x1,xs,Y,top)=>{R(x0,top-26,x1-x0,26,cQ);for(let i=1;i<xs.length;i++){const a=xs[i-1]+6,b=xs[i]-6,r=(b-a)/2,cx=(a+b)/2;for(let x=a;x<b;x++){const u=(x+.5-cx)/r;R(x,top-1,1,20-18*rz(max(0,1-u*u)),cQ)}V(24,k=>{const q=PI*(k+.5)/24;R(cx-cos(q)*r-1,top+18-sin(q)*18-1,3,2,k%2?'#fff0d0':cP)});R(cx-3,top-5,7,9,BZ);R(cx-2,top-4,2,7,LU)}corn(x0,top-34,x1-x0,cH1)};
const mar=(w,h)=>{losaP(w,h,'#e8c8c0','#d8b0b0','#6a4c70');for(let i=0,x=0;x<w;x+=15,i++){pg(i%2?'#f4dcc8':'#b890a4',x+4,4,x+19,4,x+15,13,x,13);R(x+4,4,14,1,cR)}};
const literas=(q,b)=>cuarto(q,b,88,48,'#5a4a70',(x,y)=>{V(3,i=>{R(x+4+i*28,y-10,24,6,MC);fan(x+15+i*28,y-10,{h:14,ojo:1,go:i===1?'dormir':0})});zzz(x+60,y-30,2)});
MAN.esc.baile={w:420,perfil:[[58,-26,62,5]],luces:[[22,-60,46],[60,-40,60],...sol(120,5)],
fondo(w){const Y=26;
 // el descanso de la escalera, todavía de noche: puerta con cortinado y farol
 tapiz(0,-176,110,178,TP);R(110,-176,18,202,cG1);corn(0,-150,128,'#8a6a8c');for(let x=0;x<128;x+=2){const y=-perfilE(this,x);R(x,y-24,2,24,cD1);R(x,y-26,2,2,MK);R(x,y-14,2,1,MC)}
 R(18,-62,36,62,BZ);R(21,-59,30,59,'#2a2048');tela(36,18,-66,0,3);farol(80,-64,26);R(80,-80,1,13,BO);marco(70,-120,30,26,BZ,'#3c3464');fan(80,-97,{h:14,go:'galera',gc:NO});gente(92,-96,{t:RJ,d:-1,la:1});
 // la arcada: afuera, el jardín con el sol saliendo
 arcada(128,w,[128,222,316,410],Y,-104);balau(134,Y,276);de([128,222,316,410],x=>colu(x,Y,-104));
 de([152,190,276,362],(x,i)=>i?(EB(x-6,-153,13,13,cP),R(x-2,-142,5,4,cQ)):fan(x,-137,{h:14,ojo:2}));corn(0,-176,128,'#8a6a8c');
 // la gran araña de cristal
 const c=269;cadena(c,-120,-106,BZ);EB(c-6,-108,13,8,BZ);tl(BZ,2,c-34,-84,c-20,-78,c,-100,c+20,-78,c+34,-84);EB(c-30,-84,61,9,'#c88a4c');EB(c-28,-85,57,6,VE);V(9,i=>{const x=c-32+i*8;vela(x-1,-84+(i%2?0:2),6,5);R(x,-76,1,4+(4-abs(i-4))*3,cI);EB(x-1,-73+(4-abs(i-4))*3,3,5,i%2?cY:'#ffd8e0')});
 pg('#fff0b820',150,-70,196,-90,120,Y,60+64,Y);pg('#fff0b81c',240,-70,300,-70,236,Y,170,Y);pg('#fff0b81c',330,-70,396,-70,330,Y,262,Y);
 de([[146,0],[398,1]],([x,k])=>{EB(x-8,Y-40,17,22,k?'#7a9a80':'#88a47c');EB(x-5,Y-52,11,16,'#8cac80');V(7,i=>EB(x-7+hs(i,k)*12,Y-50+i*4,4,4,AL));pg('#a86a58',x-6,Y-19,x+7,Y-19,x+4,Y,x-3,Y);R(x-7,Y-20,15,3,'#d89078')});
 velo(318,-22,58,46,'#ffe8c8');canto(0,-176,0);
},
piso(w,h){mar(w,h);R(0,4,58,9,cC);R(0,5,58,1,VE);
 // abajo, la cocina: pan recién hecho para todos
 cuarto(124,30,190,62,'#a87c80',(x,y)=>{for(let i=0;i<190;i+=8)R(x+i,y-34,7,30,i%16?'#c89a98':'#b88a90');EB(x+8,y-46,44,40,'#8a5058');R(x+8,y-26,44,22,'#8a5058');EB(x+16,y-34,28,28,'#ffb050');R(x+16,y-20,28,14,'#ffb050');de([20,31],q=>EB(x+q,y-13,10,6,'#c87838'));fan(x+68,y-3,{m:1,d:-1,go:'cofia',gc:RJ,de:RJ,br:[[-12,2],[-13,3]]});L(x+66,y-10,x+42,y-9,MC,2);R(x+88,y-14,58,3,MK);de([90,142],q=>R(x+q,y-11,3,8,MC));V(6,i=>{EB(x+90+i*9,y-19,9,6,'#e0a050');P(x+93+i*9,y-18,LU)});gente(x+160,y-3,{d:-1,t:HU,p:SKINS[2],br:[[-9,3],[-8,5]]});V(4,i=>{R(x+100+i*16,y-46,12,8,i%2?BZ:'#c87860');R(x+105+i*16,y-52,1,6,BO)})});
 literas(328,34)},
vivo(w,t){const Y=26,q=fl(t*2.4)%4;
 // parejas que giran: de frente, de costado, al revés
 const par=(k,x,A,B)=>{const s=(q+k)%4,d=s===1||s===2?-1:1,e=s%2;pon('pj'+k+s,x+(s<2?e:1-e)*5,Y,54,40,()=>{const a=e?5:8;A(-d*a,d,e);B(d*a,-d,e);L(-d*(a-6),-13,d*(a-6),-13,HU,2);L(-d*a,-17,d*2,-23+e*2,cI,2)})};
 par(0,174,(x,d)=>fan(x,-1,{m:1,d,go:'galera',gc:NO,ojo:2}),(x,d,e)=>gente(x,-e*2,{d,f:RJ,t:RJ,la:1,pe:'#5a3428'}));
 par(1,246,(x,d)=>gente(x,0,{d,t:'#3a5a8a',b:'#2c3a68',p:SKINS[3],pe:INK}),(x,d,e)=>fan(x,-1-e*2,{m:1,d,go:'flor',gc:RJ,ojo:2,c:'#f4e0ec'}));
 par(2,300,(x,d,e)=>gente(x,-e*2,{d,f:cI1,t:cI1,p:SKINS[1],pe:HU,ro:1}),(x,d)=>fan(x,-1,{m:1,d,mo:RJ,go:'pirata',gc:NO}));
 // el lacayo anuncia; los chicos hacen ronda
 pon('la'+q%2,66,-2,34,40,()=>{michi(0,0,{pie:1,c:PZ,t:RJ,de:VE,br:[[-8,14],[9,q%2?8:5]]});R(8,-26+q%2*3,2,24,BZ);EB(7,-29+q%2*3,4,4,VE)});
 V(8,i=>{const u=(t*.07+i/8)%1;R(140+hs(i,6)*260+sin(t+i)*8,-90+u*112,2,1,[VE,cA,AL][i%3])})},
piezas:[{x:318,f:()=>S(58,54,()=>{ // el desayuno: mantel, budín y pila de panqueques
 R(1,30,56,24,cA);for(let i=0;i<56;i+=8)R(1+i,30,4,24,'#ff8a9a');V(7,i=>EB(1+i*8,45,8,8,i%2?cA:'#ff8a9a'));Q(0,26,58,4,'#fff0f0',CREAM);R(0,29,58,1,'#c84a68');RR(4,51,52,3,2,cA1);
 R(18,21,38,5,'#6ab8e8');[['#e89a3a',16],['#ffc860',11],['#e89a3a',6]].forEach(([c,y])=>{R(20,y,34,5,c);R(21,y+4,32,1,'#a85a24')});R(18,2,38,4,'#ffd860');R(18,0,38,2,CREAM);de([[22,8],[32,12],[45,7]],([x,h])=>R(x,5,4,h,'#ff5a6a'));R(5,17,9,9,'#ff7a5a');R(3,19,3,4,'#ff7a5a');R(5,17,9,2,'#ffe8c8')}),pl:[[0,58,28],[18,56,54]]}],
obst:[
 {b:'wk',n:2,v:26,fps:6,hb:[14,13],x:150,f:i=>S(20,18,()=>{ // ratón mozo con su bandeja
  EB(5,8,9,8,'#e83a4a');EB(3,5,9,8,cJ1);EB(8,2,6,6,'#ff9ab0');EB(4,2,5,5,cJ1);P(4,8,INK);R(2,10,2,2,'#ff5a7a');RR(6+i*2,11-i*2,15,3,3,cE);tl('#ff9ab0',1,14,14,18,13,19,9);R(0,4,2,6,cJ1);R(-1,2,8,2,cB1);EB(1,-1,4,4,'#ff8a3a')})},
 {b:'rl',n:8,v:34,fps:9,hb:[13,13],x:226,f:i=>memo('rosca',()=>giro(7,(u,v,r)=>r<5?null:r<36?((u*5+v*3+40)%7===0?['#ff3a6a','#3ac8a0',cA][(u+v+20)%3]:'#ff9ac8'):u>3?'#b0602a':'#e8943a'))[i]}, // rosca glaseada
 {b:'fl',n:2,v:54,fps:8,y:[7,9],amp:1,hb:[15,8],x:400,f:i=>S(24,16,()=>{ // antifaz emplumado que se fue volando
  const c=['#e83a5a',cE];de([-1,1],d=>V(4,k=>{const y=i?14-k*2:k*3,x=11.5+d*(12-k*1.8);pg(c[k%2],11.5+d*4,8,x,y,x-d*3,y+(i?-3:4))}));EB(3,4,10,8,'#8a4af0');EB(11,4,10,8,'#8a4af0');R(5,4,14,2,'#d8b0ff');pg(CREAM,5,9,7,6,10,7,9,10);pg(CREAM,19,9,17,6,14,7,15,10);RR(8,15,8,1,1,INK);est5(12,3,cE)})}
]};

/* == cola: la terraza. Todos miran salir el sol == */
MAN.esc.cola={w:240,luces:sol(40,3),
fondo(w){balau(0,0,w);de([60,180],x=>{R(x-8,-24,16,24,cH1);R(x-8,-24,3,24,'#ffe4cc');R(x-10,-26,20,4,'#f4d8c8');R(x-10,-4,20,4,cP);EB(x-9,-46,19,22,'#7c9c7c');V(9,i=>EB(x-8+hs(i,x)*14,-45+hs(i,x+1)*15,4,4,i%3?AL:LU))});
 de([[6,cD],[126,cB]],([x,c])=>{R(x+6,-9,34,3,'#c88a60');R(x+6,-20,34,3,'#d8a070');R(x+6,-15,34,3,'#d8a070');de([8,35],q=>R(x+q,-20,3,20,MC));R(x+12,-8,24,3,c)})},
piso(w,h){mar(w,h);literas(76,40)},
vivo(w,t){const a=fl(t*1.5)%2;pon('t1'+a,28,-7,40,34,()=>{fan(-6,0,{h:18,ojo:2,d:1});gente(7,2,{d:-1,f:cB,t:'#6a8ab8',pe:HU,ro:1,z:a})});pon('t2'+a,150,-7,40,34,()=>{michi(-7,0,{c:'#d89858',z:a});fan(8,0,{h:14,ojo:a?1:2,d:-1,go:'dormir'})});
 pon('t3'+a,100,-1,30,34,()=>{fan(0,0,{m:1,ojo:2,br:[[-7,1],[9,a?-9:-6]],go:'pluma',gc:RJ})});pon('t4'+a,214,0,30,34,()=>{gente(0,0,{t:cI1,p:SKINS[3],br:[[-4,6],[7,a?-9:-6]]})})}
};
}


/* ============ Mansión del Susto, la calle: el huerto de calabazas, la botica de los fantasmas resfriados y la funeraria que se hizo panadería ============
   Va después de a.js y b.js: usa los dibujos de personajes de b.js (MAN.u). Al final, la luz del alba en las ventanas del camino y el jardín visto desde arriba. */
{
const {fan,gente,michi,ovillo,halo,vela,farol,cartel,velo,est5,no,cl,palo,barril,murci,rueda}=MAN.u;
const M={},memo=(k,f)=>M[k]||(M[k]=f()),V=(n,f)=>{for(let i=0;i<n;i++)f(i)},NT=(e,n,p)=>words280(e,n,p);
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const hs=(i,j=0)=>{const q=sin(i*83.3+j*191.7+1.3)*43758.5453;return q-fl(q)};
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),pon=(k,x,y,w,h,f)=>D(memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h);f()})),x-(w>>1),y-h); // pose horneada: x al centro, y al pie
const Q=(x,y,w,h,c,b)=>{R(x,y,w,h,c);R(x,y,w,1,b||cl(c,.3))}; // caja con filo de luz
const VE='#ffd07a',VC='#fff0b8',DU='#7ae0a0',FA='#dcecf4',RJ='#c8485a',BZ='#d8a04a',BO='#8a5c3c',MA='#5a3a34',MC='#8a5c48',MK='#b88860',HI='#2c2a50',HL='#55548a',NO='#1c1a40',CZ='#e8863c',CS='#b85a34',HJ='#4a8a5e',HO='#2f5e56',LU='#f6f0d4',PD='#8c86ac',PS='#5e587e',AZ='#5a7ab8',HU='#e8e0d0';
const S0=SKINS[0],S1=SKINS[1],S2=SKINS[2],S3=SKINS[3];
const sobre=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q};
const aire=w=>sobre(()=>V(4,i=>R(-8,-64+i*13,w+16,64-i*13,'#6a5ca010'))); // velo detrás de lo que se juega
const muro=(x,y,w,h,c,n=11,s=6,z=0)=>{R(x,y,w,h,no(c,.24));for(let j=0;j*s<h;j++)for(let i=-(j%2)*n/2;i<w;i+=n){const a=max(0,i),b=min(w,i+n-1),q=hs(i+z,j);if(b>a){const k=q>.78?cl(c,.12):q<.2?no(c,.13):c;R(x+a,y+j*s,b-a,min(s-1,h-j*s),k);if(q>.35)R(x+a,y+j*s,b-a,1,cl(k,.1))}}};
const tejas=(x,y,w,h,c,k=0,al=5)=>{for(let j=0;j<h;j++){const u=1-j/h,m=x+w/2+k*j/h,q=(w/2+al)*u;R(m-q,y-j,q*2,1,j%5===0?no(c,.36):j%5===4?cl(c,.16):c);if(j%5<4)for(let i=fl((m-q)/7)*7+(fl(j/5)%2)*3;i<m+q;i+=7)if(i>m-q)R(i,y-j,1,1,no(c,.3));R(m-q,y-j,min(3,q),1,cl(c,.3))}Q(x-al-1,y,w+al*2+2,3,MC,MK)}; // techo a dos aguas; k tuerce la punta
const arco=(x,y,w,h,c)=>{EB(x,y,w,w,c);R(x,y+w/2,w,h-w/2,c)};
const vent=(x,y,w,h,m=MK,c='#ffb85a')=>{arco(x-2,y-2,w+4,h+3,m);arco(x,y,w,h,c);R(x+1,y+rd(h*.55),w-2,rd(h*.45)-1,cl(c,.45));R(x+(w>>1),y,1,h,no(m,.25));R(x,y+rd(h*.5),w,1,no(m,.25));Q(x-3,y+h,w+6,3,m)};
const calab=(x,y,r,k=0)=>{const a=r*1.7,c=k?'#d87838':CZ;EB(x-r,y-a,r*2,a,no(c,.16));EB(x-r+1,y-a,r*2-3,a-1,c);V(3,i=>R(x-r*.55+i*r*.55,y-a+2,1,a-4,CS));EB(x-r*.6,y-a+1,r*.5,r*.6,cl(c,.45));R(x,y-a-2,2,3,HJ);if(k>1){R(x-r*.45,y-a*.6,2,2,VE);R(x+r*.4,y-a*.6,2,2,VE);R(x-r*.3,y-a*.32,r*.8,1,VE)}};
const hoja=(x,y,r,k=0)=>{EB(x-r,y-r*.7,r*2,r*1.4,k%2?HJ:HO);R(x-r*.5,y-r*.4,r,1,cl(HJ,.2))};
const maceta=(x,y,c='#a8604a',f=DU)=>{pg(c,x-4,y-6,x+5,y-6,x+3,y,x-2,y);Q(x-5,y-7,10,2,cl(c,.2));V(5,i=>{const a=x-4+i*2,h=5+hs(i,x)*5;L(a,y-7,a+(i-2),y-7-h,HJ);EB(a+(i-2)-1,y-8-h,3,3,f)})};

/* == 1: la verja, el huerto de calabazas y la hamaca del árbol viejo == */
const reja=(x0,x1,y,h)=>{for(let x=x0;x<x1;x+=6){R(x,y-h,2,h,HI);R(x,y-h,1,h,HL);pg(HL,x-1,y-h,x+2,y-h,x+.5,y-h-5)}for(const q of [h-4,6]){Q(x0,y-q,x1-x0,2,HI,HL)}};
const pilar=(x)=>{muro(x,-62,14,62,PD,8,6,x);R(x+10,-62,4,62,'#1c1a4040');Q(x-2,-65,18,4,cl(PD,.12));Q(x-2,-5,18,5,PD);halo(x+7,-74,20);Q(x+3,-68,8,3,BZ);EB(x+2,-79,10,11,VE);EB(x+4,-77,5,6,VC);R(x+5,-81,4,2,BZ)};
const T1={w:300,
fondo(w){
 // la loma: sendero, invernadero prendido y pinos recortados
 for(let x=0;x<w;x++){const h=rd(20+sin(x*.021+.4)*13+sin(x*.05)*3);R(x,-h,1,h,'#3a3568');P(x,-h,'#625a94')}
 pg('#7c74a8',34,0,62,0,52,-16,58,-30,53,-30,44,-16);{const x=66,y=-29;R(x,y-20,34,20,'#3f7a74');pg('#5aa890',x-3,y-20,x+37,y-20,x+17,y-34);V(5,i=>R(x+i*8,y-20,1,20,'#a8e8c8'));R(x,y-10,34,1,'#a8e8c8');L(x+17,y-33,x+17,y,'#a8e8c8');halo(x+17,y-10,26,DU,3);V(6,i=>EB(x+2+i*5,y-7-i%3*2,5,6,HO))}
 for(const [x,h] of [[112,30],[124,22],[286,26]]){pg('#2f2c5a',x-7,-20,x+8,-20,x+.5,-20-h);R(x-1,-20,3,6,'#2f2c5a')}
 // el portón de hierro, abierto, con un murciélago en el arco
 reja(98,w,0,30);Q(98,-9,w-98,9,PS,PD);for(let x=100;x<w;x+=13)R(x,-7,1,7,no(PS,.3));
 pilar(4);pilar(80);{const cx=49;V(44,i=>{const a=PI*i/43;R(cx-cos(a)*33,-60-sin(a)*30,2,2,HL);R(cx-cos(a)*27,-60-sin(a)*24,2,2,HL)});V(11,i=>{const a=PI*(i+.5)/11;L(cx-cos(a)*27,-60-sin(a)*24,cx-cos(a)*33,-60-sin(a)*30,HL)});
  pg(HL,cx-13,-98,cx-5,-93,cx-2,-98,cx,-95,cx+2,-95,cx+4,-98,cx+7,-93,cx+15,-98,cx+11,-86,cx+5,-88,cx+1,-84,cx-3,-88,cx-9,-86);P(cx-1,-92,VE);P(cx+3,-92,VE);
  tl(HL,1,cx-20,-81,cx-20,-74);tl(HL,1,cx+20,-81,cx+20,-74);cartel(NT('HUERTO','GARDEN','HORTA'),cx,-74,'#33285a',DU);
  for(const d of [-1,1]){const a=cx+d*31;V(4,i=>{const x=a-d*i*4;R(x,-54+i*2,2,53-i,HL);R(x,-57+i*2,1,3,HL)});for(const y of [-44,-12])L(a,y,a-d*12,y+3,HL,2)}}
 // el árbol: hueco con lechuza, faroles y la rama de la hamaca
 {const c='#5c4468',o='#40305a',l='#86688e';pg(c,154,0,190,0,181,-16,180,-46,184,-70,166,-72,167,-42,164,-14);pg(o,178,0,190,0,181,-16,180,-46,184,-70,177,-70,174,-40);for(const q of [[166,-66,150,-88,128,-96,112,-112],[150,-88,146,-112,134,-126],[172,-66,172,-98,160,-124,164,-144],[172,-98,186,-118,184,-140],[180,-64,198,-86,226,-90,246,-102],[198,-86,214,-108,212,-128],[226,-90,238,-82,252,-84]])tl(c,q[0]<185&&q[0]>160?6:4,...q);tl(l,1,168,-10,169,-44,167,-68,151,-90,130,-98);tl(l,1,182,-68,199,-88,226,-92);
  for(const [x,y,d] of [[128,-96,-1],[134,-126,-1],[164,-144,1],[184,-140,1],[212,-128,1],[246,-102,1],[112,-112,-1],[252,-84,1]]){L(x,y,x+d*8,y-6,c);L(x,y,x+d*2,y-9,c);L(x+d*8,y-6,x+d*13,y-4,c)}
  V(26,i=>{const [x,y]=[[112,-114],[134,-128],[164,-142],[186,-138],[212,-126],[246,-102],[150,-100],[222,-92]][i%8];EB(x-9+hs(i,1)*18,y-7+hs(i,2)*13,5,4,['#b8643c','#8a4a5a','#d08a48'][i%3])});
  arco(168,-52,9,13,'#241a3c');for(const [x,y] of [[146,-88],[214,-86]]){R(x,y,1,8,BO);farol(x,y+12,20)}for(let i=0;i<5;i++)tl(o,1,156+i*7,0,160+i*5,-6-hs(i)*7);tl(c,3,156,-1,146,0);tl(c,3,188,-1,198,0)}
 // los surcos: calabazas de todos los tamaños
 for(const [x,n] of [[198,54]]){EB(x-2,-7,n+4,12,'#43304c');R(x,-3,n,3,'#5c4258');V(9,i=>R(x+i*6,-5-i%2,4,1,'#6e5264'))}tl(HJ,1,200,-6,210,-9,222,-6,236,-9,250,-5);V(9,i=>hoja(201+i*6,-5-(i%3)*2,3,i));calab(208,-2,6);calab(246,-2,7,1);
 // el espantafantasmas: por eso lo vistieron de persona
 {const x=226;R(x,-32,3,32,MK);R(x-14,-26,31,2,MK);gente(x+1,-13,{t:'#4a7aa8',b:'#5a4a70',p:'#e8c890',br:[[-13,-1],[13,-1]]});R(x-7,-32,17,2,'#c89a4a');R(x-3,-36,9,4,'#c89a4a');R(x-3,-33,9,1,RJ);V(3,i=>{L(x-14,-26,x-17+i*2,-22,VE);L(x+17,-26,x+16+i*2,-22,VE)})}
 // la casilla del jardinero
 {const x=256;R(x,-44,38,44,'#6e4c58');V(8,i=>{R(x+i*5,-44,1,44,'#4c344a');if(i%3)R(x+i*5+2,-40+i*4,1,6,'#8a6470')});tejas(x,-44,38,30,'#4e6a7c',6);vent(x+5,-36,10,16);R(x+20,-29,14,29,MA);Q(x+22,-27,10,12,no(MA,.25));R(x+22,-13,10,11,no(MA,.25));R(x+30,-15,2,2,BZ);R(x+24,-75,1,8,BZ);pg(BZ,x+18,-76,x+24,-72,x+31,-77,x+28,-71,x+20,-71);tl(MK,1,x+17,0,x+16,-26);V(4,i=>R(x+14+i*1.6,-30,1,5,PD));maceta(x+4,0)}
 aire(w);
},
vivo(w,t){const n=fl(t*2.5),b=n%2,a=sin(t*1.7);
 // hamaca: el chico fantasma va y viene
 {const k=rd(a*4),y=-16+rd(abs(k)*.6);pon('ham'+k,203,0,44,90,()=>{const x=k*2.4;L(-3,-86,x-5,y,'#c8a878');L(4,-87,x+5,y,'#c8a878');Q(x-7,y,15,2,MK);fan(x,y+2,{h:14,d:k<0?-1:1,ojo:2,br:[[-6,-3],[6,-3]]})})}
 pon('lech'+(t*.7%1<.12?1:0),172,-40,12,12,()=>{EB(-4,-10,9,10,'#a8886a');EB(-2,-6,5,6,HU);for(const q of [-3,1])if(t*.7%1<.12)R(q,-7,3,1,INK);else{R(q,-8,3,3,VE);P(q+1,-7,INK)}P(0,-5,CZ)});
 // la jardinera riega; un vecinito se esconde del espantafantasmas
 pon('jar'+b,28,0,42,34,()=>{fan(-6,0,{m:1,go:'flor',gc:RJ,de:HJ,ojo:2,br:[[6,0],[11,b?-1:1]]});const y=b?-13:-11;Q(4,y,9,7,'#7a9ac8');tl('#7a9ac8',2,12,y+5,17,y);tl('#7a9ac8',1,5,y,8,y-3,12,y)});V(4,i=>{const u=(t*1.6+i/4)%1;R(46+u*4,-14+u*13,1,2,'#a8d8ff')});
 pon('mie'+b,238+b,0,20,20,()=>{fan(0,0,{h:14,d:-1,boca:1,ojo:0})});calV(236,1);
 V(6,i=>{const x=110+hs(i,5)*170+sin(t*.7+i*2)*10,y=-16-hs(i,6)*50+sin(t+i)*5;if(sin(t*2+i*1.9)>-.3)R(x,y,2,1,'#d8ff8a')})},
piezas:[{x:98,f:()=>S(56,54,()=>{ // carro de la cosecha y el cajón de las elegidas
 Q(0,24,56,5,'#e89a4a',CREAM);R(0,28,56,1,'#8a4a30');Q(3,29,50,12,'#b8643c','#e8a070');for(let x=8;x<52;x+=9)R(x,30,1,11,'#8a4430');const ru=x=>{EB(x-8,37,17,17,'#ffcf6a');EB(x-6,39,13,13,'#8a4430');R(x,38,1,15,'#ffcf6a');R(x-7,45,15,1,'#ffcf6a');EB(x-2,43,5,5,CREAM)};ru(13);ru(43);
 Q(16,0,38,4,'#8ad8a0',CREAM);R(16,4,38,20,'#4aa87a');for(let x=16;x<54;x+=9)R(x,4,1,20,'#2f7a60');R(16,13,38,1,'#2f7a60');calab(35,21,7,2);R(3,17,9,7,'#ff8a3a');R(6,14,2,4,'#4ac070');R(3,17,2,5,'#ffc070')}),pl:[[0,56,30],[16,54,54]]}],
obst:[
 {b:'rl',n:8,v:32,fps:9,hb:[13,13],x:170,f:i=>memo('calr',()=>giro(7,(u,v,r)=>r<49&&r>40?'#ff8a2a':v<-4&&abs(u)<2?'#3ac86a':(v===-1||v===-2)&&(abs(u)===2||abs(u)===3)?'#fff29a':v===2&&abs(u)<4||v===3&&abs(u)<2?'#fff29a':abs(u)===5||u===0?'#e06018':'#ff9a3a'))[i]}, // calabaza rodadora
 {b:'fl',n:2,v:56,fps:8,y:[7,9],amp:1,hb:[15,8],x:276,f:i=>S(24,15,()=>{ // murciélago cartero
  for(const d of [-1,1]){const x=11.5;pg('#7a5af0',x+d*2,6,x+d*7,i?9:0,x+d*12,i?12:2,x+d*9,i?8:8,x+d*6,i?11:9,x+d*2,10)}EB(8,3,8,9,'#a88aff');pg('#a88aff',8,5,8,0,11,4);pg('#a88aff',13,4,16,0,16,5);R(9,6,2,2,INK);R(13,6,2,2,INK);R(8,2,8,2,'#ff5a6a');R(7,10,10,5,CREAM);L(7,10,12,13,'#e88a5a');L(16,10,12,13,'#e88a5a');P(12,12,'#ff3a4a')})}]};
const calV=(x,k)=>D(memo('calV',()=>draw(18,16,()=>calab(8,15,7,k))),x-9,-15);

/* == 2: la botica. Tres pisos torcidos, el alambique que sale por la ventana y la fila de los resfriados == */
const fras=(x,y,c,k=0)=>{const w=k===1?8:6,h=k===2?12:9;EB(x-w/2-2,y-h-2,w+4,h+4,c+'22');if(k===1)EB(x-4,y-8,8,8,c);else R(x-w/2,y-h+3,w,h-3,c);R(x-1,y-h-1,3,4,cl(c,.45));R(x-1,y-h-2,3,1,MK);R(x-w/2+1,y-h+5,1,3,cl(c,.75));if(k!==1)R(x-w/2+1,y-4,w-2,2,LU)};
const FR=['#5ad88a','#b87ae0','#f0a050','#5ab0e8','#e86a8a','#e8d060'];
const T2={w:320,
fondo(w){const PV='#46726e',PV2='#5a8a82';
 // tapia del patio y enredadera
 muro(150,-44,w-150,44,'#6a5c88',13,7);Q(148,-48,w-148,5,PD);
 // planta baja: piedra, vidriera curva y puerta
 muro(12,-44,132,44,PD,12,7,3);Q(10,-5,136,5,PS,PD);
 Q(22,-39,68,34,MA,MK);R(25,-36,62,28,'#ffb45a');R(25,-36,62,12,'#ffd488');for(const y of [-24,-9]){Q(25,y,62,2,MC,MK)}V(8,i=>fras(30+i*7.6,-24,FR[i%6],i%3));V(7,i=>fras(32+i*8.3,-9,FR[(i*2+1)%6],(i+1)%3));for(const x of [45,66])R(x,-36,1,28,MA);
 pg(no(RJ,.12),18,-46,94,-46,98,-37,14,-37);V(10,i=>{if(i%2)pg(HU,20+i*7.4,-46,27+i*7.4,-46,22+i*8.3,-37,14+i*8.3,-37);EB(14+i*8.4,-40,9,6,i%2?HU:RJ)});
 arco(104,-38,24,38,MC);arco(107,-35,18,35,'#2f6a62');arco(110,-32,12,14,'#ffc870');R(116,-32,1,14,MC);R(110,-14,12,11,'#24544e');R(121,-17,2,3,BZ);Q(102,-3,28,3,PD,LU);farol(137,-34,20);
 // primer piso: entramado, sobresale
 const piso1=(x,y,a,h,c)=>{R(x,y-h,a,h,c);V(a*h/60,i=>R(x+hs(i,h)*(a-6),y-h+hs(i,a)*(h-3),5,1,cl(c,.12)));Q(x-2,y-3,a+4,4,MA,MC);Q(x-2,y-h,a+4,3,MA,MC);for(const u of [0,.33,.67,1])R(x+(a-4)*u,y-h,4,h,MA);for(let i=4;i<a;i+=12)Q(x+i,y+1,5,3,MC,MK)};
 piso1(6,-48,142,40,PV);L(10,-52,50,-84,MA,3);L(144,-52,106,-84,MA,3);
 vent(22,-80,18,24);{const x=60,y=-82;Q(x-3,y-3,36,32,MC,MK);R(x,y,30,26,'#ffb45a');R(x,y,30,9,'#ffd890');V(4,i=>fras(x+4+i*7,y+9,FR[i+2],i%2*2));Q(x,y+9,30,1,MC)}
 vent(112,-80,18,24,MK,'#8ae8b0');
 // segundo piso y techo, con la chimenea del caldero
 piso1(20,-91,104,26,PV2);vent(34,-111,10,16);vent(98,-111,10,16);EB(61,-116,22,22,MC);EB(63,-114,18,18,'#8ae8b0');EB(66,-112,8,7,'#c8ffd8');R(71,-114,2,18,MC);R(63,-106,18,2,MC);
 muro(100,-142,12,26,'#8a5a5c',6,4);Q(97,-144,18,4,PD);tejas(20,-117,104,31,'#54467c',-14,8);R(56,-156,2,10,BZ);EB(54,-159,6,5,BZ);
 // el cartel cuelga de un brazo de hierro: mortero y nombre
 R(2,-74,2,2,HL);cartel(NT('BOTICA','REMEDIES','BOTICA'),56,-58,'#2c4a52',VE);
 // el alambique: cobre que baja en espiral y gotea en el barril
 const K='#c87a4a';Q(150,-73,34,4,MA,MC);pg(MA,150,-69,155,-69,150,-60);tl(MA,2,180,-69,150,-54);EB(152,-94,24,22,K);EB(155,-91,8,8,'#f0b080');R(152,-84,24,2,BZ);pg(K,159,-94,169,-94,167,-102,161,-102);tl(K,3,130,-70,140,-74,140,-100,152,-88);tl(K,4,164,-102,170,-110,186,-108,192,-98);V(6,i=>{tl(i%2?no(K,.25):K,3,184,-97+i*8,200,-93+i*8);tl(cl(K,.35),1,184,-98+i*8,200,-94+i*8)});tl(K,3,192,-50,192,-36);Q(188,-36,9,3,BZ);barril(192,0,22,22);halo(192,-26,14,DU,3);EB(183,-24,19,5,'#5ad88a');R(163,-79,4,4,LU);
 // el patio: hierbas en escalera, la balanza donde todos pesan cero
 for(const [y,a] of [[-60,-22],[-76,-8]]){Q(232+a,y,60-a*2,3,MC,MK);for(let x=238+a;x<290-a;x+=11)maceta(x,y,['#a8604a','#5a7a9a'][x%2],FR[x%6])}for(const x of [226,298])R(x,-76,2,30,MA);
 {const x=162;R(x-8,-3,18,3,PS);R(x,-40,3,37,BZ);EB(x-7,-55,17,17,BZ);EB(x-5,-53,13,13,LU);L(x+1,-47,x+1,-52,RJ);R(x-3,-43,9,5,NO);txt('0',x+2,-43,DU,1,.5)}
 V(18,i=>hoja(314-hs(i,2)*14-(i%5)*2,-44-hs(i,4)*20+(i>9?22:0),4,i));Q(264,-10,50,3,MC,MK);for(const x of [267,308])R(x,-7,3,7,MA);
 aire(w);
},
vivo(w,t){const n=fl(t*2.5),b=n%2;
 // humo verde del caldero y gotas del alambique
 V(5,i=>{const u=(t*.22+i/5)%1;D(memo('hum'+fl(u*4),()=>draw(16,16,()=>{const r=3+fl(u*4)*1.3;EB(8-r,8-r,r*2,r*2,'#7ae0a0'+['70','58','40','28'][fl(u*4)]);EB(7-r*.6,6-r*.6,r,r,'#c8ffd840')})),98+sin(u*5+i)*4+u*10,-154-u*24+8)});
 {const u=t*1.4%1;R(192,-32+u*8,2,3,'#a8ffc8')}
 // la boticaria revuelve en la ventana
 pon('bot'+b,75,-56,30,24,()=>{fan(-3,2,{h:20,go:'cofia',gc:HJ,ojo:2,br:[[5,1],[9,b?0:2]]});R(5,-9,9,8,'#5ad88a');EB(4,-11,11,5,'#a8ffc8');L(b?7:11,-10,b?5:13,-18,MK)});
 // el que estornuda pierde la sábana un segundo
 {const e=t*.55%1,k=e<.6?0:e<.72?1:2;pon('est'+k,280,-9,34,32,()=>{if(k<2){fan(0,k?-1:0,{h:18,d:-1,ojo:1,boca:k?0:2,br:[[-5,k?-4:4],[6,3]]});R(-4,-8,7,3,RJ)}else{fan(3,0,{h:15,w:15,d:-1,ojo:1,boca:2});V(5,i=>R(-10-i%3*2,-10+i*2,2,1,'#c8f0ff'))}});if(k>1)txt(NT('ACHÍS','ACHOO','ATCHIM'),285,-33,'#dff4ff',1,.5)}
 pon('ter',163,-3,24,26,()=>{fan(0,0,{h:17,d:-1,c:'#d4f0dc',go:'dormir',gc:AZ});R(-9,-9,7,2,LU);R(-10,-9,2,2,RJ)});
 pon('ven'+(t*.8%1<.15?1:0),302,-9,24,24,()=>{michi(0,0,{d:-1,c:'#c08a5c',z:t*.8%1<.15});R(-7,-15,15,3,HU);R(-6,-15,2,3,'#c8bcb0');R(4,-15,3,3,RJ)});
 pon('per'+b,120,0,22,28,()=>{gente(0,-2,{d:1,p:S2,t:'#e8b04a',f:'#7a4a6a',la:1,br:[[-3,6],[7,b?0:3]]});fras(8,b?-9:-6,'#e86a8a')})},
piezas:[{x:208,f:()=>S(54,54,()=>{ // el mostrador rodante de los jarabes
 Q(0,24,54,5,'#4ac8b0',CREAM);R(0,28,54,1,'#1f7a70');R(3,29,48,17,'#e8f4e0');for(let x=3;x<51;x+=12)R(x,29,1,17,'#8ab8a8');R(3,45,48,2,'#3a9a88');R(24,32,6,11,'#ff5a6a');R(21,35,12,5,'#ff5a6a');for(const x of [10,43]){EB(x-4,45,9,9,'#ffcf6a');EB(x-2,47,5,5,'#a8602a')}
 Q(12,0,40,4,'#ffb04a',CREAM);R(12,4,3,20,'#c8742a');R(49,4,3,20,'#c8742a');R(15,4,34,20,'#3a2a5c');[[20,'#6af0a0'],[29,'#ff8ad0'],[38,'#ffd84a'],[45,'#6ac8ff']].forEach(([x,c],i)=>{R(x-3,11,7,12,c);R(x-1,7,3,5,cl(c,.4));R(x-1,6,3,2,'#c8742a');R(x-2,12,1,8,CREAM);if(i%2)R(x-3,16,7,3,CREAM)});R(3,17,6,7,'#ff7a5a');R(3,15,6,2,CREAM)}),pl:[[0,54,30],[12,52,54]]}],
obst:[
 {b:'hp',n:2,v:24,bh:15,per:.85,hb:[14,11],x:100,f:i=>S(19,15,()=>{ // sapo ayudante, con su valijita
  const y=i?0:2,c='#5ae04a';EB(2,3+y,15,10,c);EB(1,1+y,6,6,c);EB(8,1+y,6,6,c);R(2,2+y,4,4,CREAM);R(9,2+y,4,4,CREAM);R(3,3+y,2,3,INK);R(10,3+y,2,3,INK);R(2,8+y,10,1,'#1f7a2a');EB(3,9+y,9,4,'#d8ff9a');tl('#2fa83a',2,15,11+y,17,i?14:11,13,14);tl('#2fa83a',2,4,12+y,2,14,5,14);R(12,7+y,6,5,'#ff5a4a');R(14,8+y,2,3,CREAM)})},
 {b:'st',x:186,hb:[14,12],f:()=>S(17,16,()=>{ // mortero que burbujea
  EB(2,2,13,6,'#c86aff');EB(4,0,4,4,'#e8b0ff');EB(9,1,4,4,'#e8b0ff');L(12,4,16,-1,'#ffcf6a',2);pg('#4aa8e8',1,5,16,5,13,13,4,13);R(0,4,17,2,CREAM);R(3,7,2,5,'#a8e0ff');Q(3,13,11,3,'#2f78c0','#a8e0ff');R(7,8,4,1,CREAM);R(8,7,2,3,CREAM)})}]};

/* == 3: la funeraria se fundió porque acá nadie se va: ahora es panadería. La carroza reparte pan == */
const pan=(x,y,k=0,s=1)=>{const c='#d8944a',l='#f4c47a';if(k===0){EB(x-5,y-6,11,6,no(c,.15));EB(x-4,y-6,9,4,c);V(3,i=>L(x-3+i*3,y-3,x-1+i*3,y-6,l))}else if(k===1){EB(x-5,y-9,10,9,no(c,.1));EB(x-4,y-9,8,7,l);EB(x-2,y-6,4,3,MA)}else if(k===2){L(x-6,y-1,x+6,y-6,c,3);V(4,i=>P(x-5+i*3,y-2-i,l))}else{pg(c,x-5,y,x-6,y-4,x-3,y-8,x+3,y-8,x+6,y-4,x+5,y);pg(l,x-3,y-1,x-4,y-4,x-2,y-7,x+2,y-7,x+4,y-4,x+3,y-1);V(2,i=>L(x-2+i*3,y-2,x-1+i*3,y-5,c))}}; // k 3: pan con la forma de la casa
const espiga=(x,y,c=BZ)=>{R(x,y-12,1,13,c);V(3,i=>{L(x-1,y-3-i*3,x-3,y-5-i*3,c,2);L(x+1,y-3-i*3,x+3,y-5-i*3,c,2)})}; // el escudo de la casa
const colu=(x,y,h)=>{const c='#a49cc0';R(x,y-h,9,h,c);R(x,y-h,2,h,cl(c,.35));R(x+6,y-h,3,h,no(c,.3));R(x+4,y-h+6,1,h-10,no(c,.15));Q(x-2,y-h,13,4,cl(c,.15),LU);Q(x-2,y-5,13,5,cl(c,.05),LU)};
const T3={w:320,
fondo(w){const c='#7a7298';
 // la fachada solemne: frontón, friso, columnas y escalinata
 muro(16,-84,178,84,c,16,8,5);muro(24,-128,24,24,'#8a5a5c',7,5);Q(21,-131,30,4,PD);
 pg('#5c5480',4,-98,206,-98,105,-136);pg('#8c84aa',14,-100,196,-100,105,-133);pg('#6c648e',24,-102,186,-102,105,-130);L(4,-99,105,-137,LU);L(206,-99,105,-137,'#b8b0d0');for(const x of [4,206,105]){Q(x-4,x===105?-141:-103,9,4,PD,LU);EB(x-3,x===105?-148:-110,7,8,PD);EB(x-2,x===105?-147:-109,3,3,LU)}
 // en el frontón, el reloj de arena de antes, ahora lleno de harina
 {const x=105,y=-105;halo(x,y-10,18);R(x-7,y-1,15,2,BZ);R(x-7,y-21,15,2,BZ);pg(LU,x-5,y-19,x+6,y-19,x+1,y-10,x+6,y-1,x-5,y-1,x,y-10);pg(MK,x-4,y-1,x+5,y-1,x+.5,y-6);pg(PD,x-14,y-3,x-9,y-10,x-9,y-3);pg(PD,x+15,y-3,x+10,y-10,x+10,y-3);for(const d of [-1,1])V(3,i=>EB(x+d*(20+i*9)-4,y-7+i*1.5,8,5,'#a89a8c'))}
 Q(6,-98,198,15,'#8c84aa',LU);R(6,-85,198,2,no(c,.4));{const s=NT('FUNERARIA','FUNERALS','FUNERÁRIA'),a=tw(s);txt(s,48,-93,'#3a3360',1,.5);L(48-a/2-3,-88,48+a/2+2,-94,RJ)}
 {const s=NT('PANADERÍA','BAKERY','PADARIA'),a=tw(s)+18,x=rd(142-a/2);R(x,-101,a,17,HU);R(x,-86,a,1,RJ);R(x,-99,a,1,RJ);txt(s,142,-95,RJ,1,.5);for(const q of [x+1,x+a-3])R(q,-100,2,2,BZ);EB(x+3,-96,5,5,BZ);EB(x+a-9,-96,5,5,BZ)}
 // vidrieras con pan entre las columnas
 for(const x of [34,146]){Q(x-3,-72,38,64,MA,MK);R(x,-69,32,58,'#ffb45a');R(x,-69,32,18,'#ffdc98');V(3,j=>{const y=-51+j*18;Q(x,y,32,2,MC,MK);V(3,i=>pan(x+6+i*10,y,(i+j+(x>99?1:0))%4))});R(x+16,-69,1,58,MA);pg('#ffffff28',x+2,-69,x+10,-69,x-0,-46,x,-60)}
 // la puerta con forma de cajón: adentro, el horno
 halo(105,-32,44);pg(MC,88,0,84,-40,92,-72,118,-72,126,-40,122,0);pg(MK,90,0,86,-40,94,-70,116,-70,124,-40,120,0);pg('#a85a48',92,0,89,-40,96,-67,114,-67,121,-40,118,0);for(let y=-62;y<-8;y+=6)R(91,y,28,1,'#8a443e');EB(93,-50,24,28,'#6a3038');R(93,-36,24,18,'#6a3038');EB(96,-46,18,22,'#ff9a3a');R(96,-35,18,14,'#ff9a3a');EB(99,-40,12,16,'#ffd860');Q(92,-20,26,3,PD,LU);espiga(105,-55);
 for(const x of [18,72,129,183])colu(x,-4,79);Q(12,-4,186,4,PD,LU);Q(80,-2,50,2,'#a49cc0',LU);
 // coronas que ahora son roscas, y velas de torta
 for(const [x,y] of [[78,-46],[134,-46]]){EB(x-6,y-6,13,13,'#c8803c');EB(x-5,y-6,11,10,'#e8a858');EB(x-2,y-2,5,5,'#a49cc0');V(5,i=>P(x-4+i*2,y-4+i%2*7,[RJ,DU,LU][i%3]));pg(RJ,x-3,y+6,x+1,y+4,x+4,y+6,x+3,y+12,x+1,y+8,x-2,y+12)}
 for(const x of [8,202]){R(x-4,-14,9,14,PD);Q(x-5,-16,11,3,PD,LU);vela(x-3,-16,8,13);vela(x+2,-16,6,9)}
 // la carroza: techo con penachos, faroles y la vidriera llena de pan
 {const x=222,k='#3c3668';Q(x,-46,58,30,k,HL);R(x+5,-42,48,21,'#ffb45a');R(x+5,-42,48,8,'#ffdc98');for(const q of [x+20,x+37])R(q,-42,1,21,BZ);V(4,i=>pan(x+12+i*12,-21,2));V(4,i=>pan(x+11+i*12,-26,i%2));V(6,i=>EB(x+5+i*8,-44,8,7,i%2?RJ:no(RJ,.2)));Q(x-4,-50,66,5,'#4c4680','#8a84c0');R(x-4,-51,66,1,BZ);for(const q of [x-1,x+28,x+58]){R(q,-55,2,5,BZ);V(4,i=>EB(q-4+i*2,-62+abs(i-1.5)*2,5,8,i%2?FA:'#b0bcdc'))}
  Q(x-3,-17,70,4,BZ);tl(BZ,2,x+66,-15,x+78,-22);farol(x+60,-40,16);for(const q of [x+10,x+47]){EB(q-10,-20,21,21,BZ);EB(q-8,-18,17,17,'#2c2850');V(4,i=>{const a=i*PD/4;L(q-cos(a)*8,-10-sin(a)*8,q+cos(a)*8,-10+sin(a)*8,BZ)});EB(q-2,-12,5,5,LU)}}
 aire(w);
},
vivo(w,t){const n=fl(t*2.5),b=n%2;
 // la llama del horno y la panadera con la pala
 pon('hor'+fl(t*6)%3,105,-21,20,20,()=>V(4,i=>pg(i%2?'#fff0a0':'#ff7a3a',-8+i*4,0,-3+i*4,0,-6+i*4+hs(i,fl(t*6)%3)*2,-7-hs(i,fl(t*6)%3+4)*8)));
 {const u=sin(t*1.6),x=rd(u*3);pon('pan',98+x,-2,60,34,()=>{fan(-6,0,{m:1,go:'cofia',gc:RJ,de:HU,ojo:2,br:[[5,0],[10,1]]});L(-1,-9,20,-12,MK,2);pan(23,-12,0)})}
 // la clienta con globo de pan, y un michi que pide por favor
 pon('cli'+b,60,0,30,34,()=>{gente(-3,0,{p:S3,t:'#4a9a8a',b:'#4a4070',pe:INK,br:[[4,4],[8,b?-3:0]]});pan(8,b?-13:-10,1)});
 pon('mic'+b,212,0,26,24,()=>michi(0,0,{d:-1,c:'#e0a060',br:b?[[-8,8],[-6,10]]:[[-7,11],[-5,12]]}));
 // el caballo de la carroza, con penacho; el cochero fantasma
 {const k=fl(t*1.2)%2;pon('cab'+k,303,0,36,44,()=>{const c='#5c5688',s='#48426e';for(const [x,q] of [[-11,s],[-7,c],[3,s],[7,c]]){R(x,-13,3,12,q);R(x,-2,4,2,NO)}EB(-13,-24,24,13,c);EB(-12,-23,20,5,cl(c,.2));pg(c,2,-20,7,-34,13,-34,11,-16);EB(6,-37+k,11,8,c);EB(11,-34+k,6,5,cl(c,.15));pg(c,7,-35+k,8,-41+k,10,-36+k);P(12,-34+k,INK);P(16,-32+k,INK);tl(NO,2,7,-36+k,4,-30,3,-22);tl(NO,3,-13,-20,-16,-14,-15,-7);tl(RJ,1,12,-36+k,12,-29+k,16,-30+k);R(3,-24,2,12,RJ);V(3,i=>EB(5+i*2,-45+i%2+k,4,7,i%2?RJ:cl(RJ,.3)))})}
 pon('coch'+b,284,-23,28,30,()=>{fan(-2,0,{h:18,go:'galera',gc:NO,mo:RJ,ojo:2,br:[[5,3],[9,b?2:4]]})});
 // vaporcito dulce de la chimenea
 V(4,i=>{const u=(t*.2+i/4)%1;D(memo('vap'+fl(u*4),()=>draw(14,14,()=>{const r=2.5+fl(u*4)*1.2;EB(7-r,7-r,r*2,r*2,'#ffe8d0'+['60','48','34','1e'][fl(u*4)])})),29+sin(u*5+i)*4+u*6,-142-u*24)})},
piezas:[{x:138,f:()=>S(56,54,()=>{ // el cajón que ahora es mesa de ofertas, con la torta de cumple-siglos
 Q(0,24,56,5,'#f0a860',CREAM);R(0,28,56,1,'#8a4a30');pg('#c8683a',3,29,53,29,49,48,7,48);pg('#e08850',6,31,50,31,47,45,9,45);espiga(28,44,'#ffe08a');for(const x of [10,42])Q(x,48,5,6,'#8a4a30','#ffcf6a');for(const x of [9,44])Q(x-2,36,6,3,'#ffcf6a',CREAM);
 Q(13,0,40,3,'#ffd8e8',CREAM);R(14,3,38,8,'#ff8ab8');V(8,i=>EB(14+i*4.8,2,5,5,CREAM));Q(16,11,34,3,'#fff0f6',CREAM);R(17,14,32,10,'#a86af0');V(7,i=>EB(17+i*4.6,12,5,5,CREAM));for(let x=20;x<48;x+=6)P(x,20,'#ffe04a');txt('100',34,5,'#7a1f4a',1,.5);EB(1,15,10,9,'#e8944a');EB(2,15,8,6,'#ffc878')}),pl:[[0,56,30],[13,53,54]]}],
obst:[
 {b:'hp',n:2,v:24,bh:15,per:.85,hb:[15,11],x:46,f:i=>S(21,14,()=>{ // medialuna saltarina
  const y=i?0:1,c='#ffae3a';pg(c,0,y+13,1,y+6,5,y+1,10.5,y-.5,16,y+1,20,y+6,21,y+13,17,y+12,14,y+9,7,y+9,4,y+12);pg('#ffd88a',3,y+5,6,y+2,10,y+1,10,y+3,6,y+4);for(const [p,q,r,s] of [[1,8,4,10],[5,2,6,8],[16,2,15,8],[20,8,17,10]])L(p,y+q,r,y+s,'#c8641a');R(8,y+4,2,3,INK);R(12,y+4,2,3,INK);R(10,y+7,2,1,'#8a2a1a')})},
 {b:'wk',n:2,v:26,fps:6,hb:[13,14],x:282,f:i=>S(17,18,()=>{ // tortita con velita que se escapa
  R(7,1,3,6,'#6ad8ff');EB(7,-2,3,4,'#ffd84a');EB(1,5,15,8,'#ff6aa8');EB(3,5,6,4,'#ffc0dc');P(12,8,CREAM);P(5,10,'#ffe04a');P(9,7,'#6af0c0');pg('#ffe04a',2,11,15,11,13,16,4,16);for(const x of [5,8,11])R(x,12,1,4,'#e88a2a');R(5,9,2,3,INK);R(10,9,2,3,INK);L(5,15,i?3:6,17,'#7a2a4a',2);L(11,15,i?13:10,17,'#7a2a4a',2)})}]};

calleSecreta(29,{tramos:[T1,T2,T3],
 cruce:{t:'duda',id:'puerta',n:2,f:w=>S(w,19,()=>{ // puertas que flotan acostadas: una es de verdad
  Q(0,0,w,7,'#8a5ad0',CREAM);R(0,1,w,1,'#c8a8ff');R(0,6,w,1,'#4a2a8a');const m=w>>1;for(const [a,b] of [[4,m-6],[m+3,w-4]])if(b>a){R(a,3,b-a,2,'#6a40b0')}EB(w-9,7,5,5,'#ffcf4a');for(const x of [6,m-2]){R(x,7,5,2,'#ffcf4a')}for(let i=2,k=0;i<w-12;i+=7,k++)pg(k%2?DU:'#d0ffe0',i,8,i+6,8,i+3,13+k%3*2)})}});

/* == el jardín visto desde arriba: terrazas que bajan. Es lo que hay debajo de los cruces cuando las paredes se van == */
MAN.parque=k=>draw(380,200,()=>{V(6,j=>{const y=j*34,q=j*.1,c=no(k?'#84688e':'#3c3a6c',q),s=no(k?'#b08a98':'#5c5a94',q),h=no(k?'#6a6a7c':'#2c3e5c',q),l=no(k?'#ffd8b8':'#9a98d0',q);R(0,y,380,34,c);V(20,i=>R(hs(i,j)*376,y+4+hs(j,i)*14,4,1,mix(c,l,.2)));
  for(let i=0;i<380;i+=10)EB(i-2+hs(i,j)*3,y+14-hs(j,i)*3,13,11,h);for(let i=0;i<380;i+=10)EB(i+1,y+14-hs(j,i)*3,6,3,mix(h,l,.2));V(12,i=>EB(hs(i,j+9)*370,y+16+hs(i,j+4)*4,3,3,k?'#f0a0a8':'#8a6aa8'));
  R(0,y+23,380,2,l);R(0,y+25,380,9,s);for(let i=j*7%19;i<380;i+=19)R(i,y+25,1,9,no(s,.25));R(0,y+29,380,1,no(s,.2));
  for(const x of [70+j%2*96,262+j%2*70]){V(5,i=>{R(x-9-i,y+22+i*3,20+i*2,3,l);R(x-9-i,y+24+i*3,20+i*2,1,s)});R(x-1,y+6,4,16,mix(c,l,.35));for(const d of [-16,15]){halo(x+d+1,y+14,9,VE,3,'22');R(x+d,y+14,2,9,h);R(x+d-1,y+11,4,4,VE)}}
  {const x=170-j%2*130;pg(h,x-7,y+22,x+8,y+22,x+.5,y+2);R(x-1,y+3,1,16,mix(h,l,.3))}})});

/* == el alba también entra por las ventanas de cada escena: una silueta por ventana, horneada una vez, que vivo apoya según la hora == */
for(const [id,...l] of [['biblioteca',[75,-109,34,36],[316,-111,33,49]],['comedor',[348,-123,36,59]],['retratos',[116,-99,28,67]],['lavadero',[190,-142,176,90]],['desvan',[174,-122,64,64]],['musica',[26,-142,46,66]]]){
 const e=MAN.esc[id],v0=e.vivo;e.vivo=(w,t)=>{const o=g.globalAlpha;l.forEach(([x,y,a,b],i)=>{const c=memo('alba'+id+i,()=>draw(a,b,()=>{g.translate(-x,-y);MAN.alba=1;e.fondo(w);MAN.alba=0;g.globalCompositeOperation='destination-out';(e.piezas||[]).forEach(p=>{const q=p.f();g.drawImage(q,p.x,1-q.height-rd(perfilE(e,p.x+q.width/2)))});g.globalCompositeOperation='source-over'}));if(MAN.e>.03){g.globalAlpha=o*MAN.e;g.drawImage(c,x,y);g.globalAlpha=o}});v0(w,t)}}
}


camino(29, { st: 'aoscuras', say: ['LA CASA A OSCURAS', 'THE HOUSE IN THE DARK', 'A CASA NO ESCURO'], cartel: [['LA CASA', 'THE HOUSE', 'A CASA'], '#3a2848', '#ffd07a', '#7ae0a0'], base: '#2a2850', bajo: '#3a2a4c',
  salida: () => RK.salida({ wall: '#6a4a78', line: '#4a3458', cap: '#5a3a34', capS: '#3c2628', frame: '#ffd07a', door: '#3a7a68', plain: 1 }),
  oscuro: { c: '#0e0a22', a: .82, r: 78 }, p: .92, max: 4, secs: 32, aire: .95,
  inicio: 'vestibulo', final: 'baile', mazo: ['biblioteca', 'comedor', 'retratos', 'lavadero', 'desvan', 'musica'], foto: ['comedor', 20], ...MAN });

