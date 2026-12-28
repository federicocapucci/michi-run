'use strict';
/* ============ Órbita Violeta: la base lunar. Dibujos en ORB.esc.<id>, la calle y el alta al final (motor: 99-caminos y 99-mecanicas) ============ */
const ORB = { esc: {} };
/* La base lunar, artista a: esclusa (inicio), comedor (se flota), huerto (barrera de luz) y maquinas (se pesa) */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const hs=(i,j=0)=>{const q=sin(i*91.7+j*237.3+2.9)*31871.193;return q-fl(q)},rz=Math.sqrt,re=(n,f)=>{for(let i=0;i<n;i=i+1)f(i)},NT=(e,n,p)=>words280(e,n,p);
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const pon=(k,x,y,w,h,f)=>D(memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h);f()})),x-(w>>1),y-h); // pose horneada: x al centro, y al pie
const cabeza=(k,x,y,w,h,f)=>D(memo('i'+k,()=>draw(w,h,()=>{g.translate(w>>1,0);g.scale(1,-1);f()})),x-(w>>1),y); // lo mismo, patas arriba: y es la suela
const L1='#8c8a94',L2='#6a6876',L3='#c8c6cc',BL='#ffffff',GO='#2c2838',L4='#4c4a5a',L5='#3a3848',HU='#ece6d8',H2='#c4bcb0',NA='#f08a3c',SP='#f0783a',N2='#b8603a',VI='#6ad8e8',PL='#6ab85a',P2='#3e7a4c',SO='#1c1c2c',TQ='#4a86a0',NE='#08080f',FO='#ffd890',MD='#a87850',RJ='#d8544a',AZ='#4a74b0',AL='#e8d060',CP=['#d8904e','#6a6878','#efe4d2','#a8a0b0','#bc8258'];
const so=(c,k=.3)=>mix(c,'#1c1c2c',k),borra=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='destination-out';f();g.globalCompositeOperation=q};
const halo=(x,y,r,c=FO,n=4,a='14')=>{re(n,i=>{const k=r*(1-i/n);EB(x-k,y-k,k*2,k*2,c+a)})};
const velo=(x,y,w,h,c='#4c4a5a')=>{re(4,i=>{R(x-6+i*3,y-6+i*3,w+12-i*6,h+6-i*3,c+'20')})}; // aire detrás de las piezas
/* ---------- roca, módulos y aparatos ---------- */
// regolito: de la fila top(x) a bot(x); canto al sol si luz
const roca=(x0,x1,top,bot,luz)=>{for(let x=x0;x<x1;x++){const T=rd(top(x)),B=rd(bot(x));for(let y=T,n;y<B;y+=n){const q=hs(x>>2,y>>1);n=min(2,B-y);const v=sin(y*.17+sin(x*.03)*2+sin(x*.011+1)*2),k=v>.6?'#5a5868':v<-.72?'#7a7884':L2;R(x,y,1,n,q>.93?lt(k,.12):q<.1?so(k,.2):k)}if(luz){R(x,T,1,2,'#e6e4e6');R(x,T+2,1,2,L3);R(x,T+4,1,2,L1)}}
 for(let i=0;i<(x1-x0)/9;i++){const x=x0+6+hs(i,3)*(x1-x0-14),a=top(x)+9,b=bot(x)-5;if(b-a<4)continue;const y=a+hs(i,4)*(b-a),w=3+fl(hs(i,5)*7);EB(x-1,y+1,w+2,w*.7+1,L5);EB(x,y,w,w*.7,L1);EB(x,y,w*.6,w*.35,L3)}};
const crater=(x,y,w,h=w*.26)=>{EB(x-w/2,y-h/2,w,h,L3);EB(x-w/2+1,y-h/2+1,w-1,h-1,L2);EB(x-w/2+1,y-h/2+1,w*.72,h*.8,L5)};
const estrellas=(x,y,w,h,n)=>{re(n,i=>{const a=x+hs(i,x)*w,b=y+hs(i,y+9)*h;P(a,b,i%5?'#7a7a92':'#f4f2ff');if(i%11===0){P(a+1,b,'#7a7a92');P(a-1,b,'#7a7a92');P(a,b+1,'#7a7a92');P(a,b-1,'#7a7a92')}})};
// pared de paneles atornillados: c color, pw y ph medida del panel
const pared=(x,y,w,h,c,pw=30,ph=24)=>{R(x,y,w,h,so(c,.4));for(let j=0;j*ph<h;j++)for(let i=0;i*pw<w;i++){const a=x+i*pw,b=y+j*ph,W1=min(pw-1,x+w-a),H1=min(ph-1,y+h-b),q=hs(i+x,j+7),k=q>.8?lt(c,.1):q<.25?so(c,.1):c;if(W1<4||H1<4){R(a,b,W1,H1,k);continue}R(a,b,W1,H1,k);R(a,b,W1,1,lt(k,.22));R(a,b,1,H1,lt(k,.12));R(a,b+H1-1,W1,1,so(k,.16));for(const [u,v] of [[2,2],[W1-3,2],[2,H1-3],[W1-3,H1-3]])P(a+u,b+v,so(k,.35));if(H1>14&&W1>20){if(q>.62&&q<.74){re(4,s=>{R(a+8,b+7+s*2,12,1,so(k,.32))})}else if(q>.4&&q<.48){R(a+6,b+6,16,10,so(k,.12));R(a+6,b+6,16,1,so(k,.3));R(a+19,b+10,2,3,so(k,.4))}else if(q<.07){R(a+7,b+8,14,5,'#b8b4b0');for(let s=0;s<14;s+=3)P(a+7+s,b+8,'#8a8890')}}}};
// costilla de módulo: el cierre de cada escena, de hueso con banda naranja
const costilla=(x,top,bot,w=12)=>{R(x,top,w,bot-top,H2);R(x,top,3,bot-top,HU);R(x+w-4,top,4,bot-top,so(H2,.26));R(x+w-1,top,1,bot-top,so(H2,.5));for(let y=top+18;y<bot-10;y+=20){R(x,y,w,1,so(H2,.38));P(x+2,y-3,so(H2,.4));P(x+w-3,y-3,so(H2,.55))}R(x,top+7,w,6,NA);R(x,top+7,3,6,lt(NA,.3));R(x+w-4,top+7,4,6,N2);for(const y of [top,bot-6]){R(x-1,y,w+2,6,H2);R(x-1,y,w+2,2,HU);R(x-1,y+5,w+2,1,so(H2,.5))}};
const losa=(x,y,w,h=7)=>{R(x,y,w,h,H2);R(x,y,w,2,HU);R(x,y+h-2,w,2,so(H2,.4));for(let i=x+8;i<x+w-3;i+=16){R(i,y+2,1,h-4,so(H2,.3));P(i+3,y+3,so(H2,.4))}}; // techo del módulo
const tubo=(c,k,...l)=>{tl(so(c,.35),k,...l);const m=l.map(v=>v-1);tl(c,k-1,...m);if(k>3)tl(lt(c,.35),1,...l.map((v,i)=>v-(k>>1)+1))};
const lamp=(x,y,w=22,c=FO,h=60)=>{re(3,i=>{pg(c+'0e',x-w/2+i*3,y+3,x+w/2-i*3,y+3,x+w/2+h*.35-i*7,y+h,x-w/2-h*.35+i*7,y+h)});R(x-w/2-1,y-1,w+2,2,L4);R(x-w/2,y+1,w,2,lt(c,.6))};
const reloj=(x,y,r,a,c=NA)=>{EB(x-r,y-r,r*2+1,r*2+1,so(H2,.35));EB(x-r+1,y-r+1,r*2-1,r*2-1,HU);if(r>5){EB(x+1,y-r+3,r-3,r-2,NA);EB(x-r+3,y-r+3,r*2-5,r*2-5,HU)}re(7,i=>{const q=PI*(1.15-i*.215);P(x+cos(q)*(r-2.4),y-sin(q)*(r-2.4),L4)});L(x,y,x+cos(a)*(r-3),y-sin(a)*(r-3),RJ,1);P(x,y,SO)};
const cartel=(s,x,y,c=L5,f=HU,k=1)=>{const w=tw(s,k)+10,a=rd(x-w/2),h=5*k+8;R(a-1,y-1,w+2,h+2,so(c,.4));R(a,y,w,h,c);R(a,y,w,1,lt(c,.3));for(const q of [a+2,a+w-3]){P(q,y+2,lt(c,.4));P(q,y+h-3,lt(c,.4))}txt(s,x,y+4,f,k,.5)};
const franjas=(x,y,w,h,a=NA,b=L5)=>{R(x,y,w,h,b);re(h,j=>{re(w,i=>{if(((i+j)%8+8)%8<4)P(x+i,y+j,a)})})};
// vista por una ventana redonda: fn pinta con el centro en 0,0
const redondo=(x,y,r,fn)=>D(draw(r*2,r*2,()=>{g.translate(r,r);fn();borra(()=>{for(let j=-r;j<r;j++){const k=rd(rz(max(0,r*r-(j+.5)**2)));R(-r,j,r-k,1,'#000');R(k,j,r-k,1,'#000')}})}),x-r,y-r);
const ventana=(x,y,r,fn,m=4)=>{EB(x-r-m,y-r-m,(r+m)*2,(r+m)*2,so(H2,.4));EB(x-r-m,y-r-m,(r+m)*2-1,(r+m)*2-1,H2);EB(x-r-m+1,y-r-m+1,(r+m)*2-3,(r+m)*2-4,HU);EB(x-r-1,y-r-1,r*2+2,r*2+2,so(H2,.55));redondo(x,y,r,fn);const n=fl(r*.8);re(n,i=>{const a=i*2*PI/n;P(x+cos(a)*(r+m/2+.4)-.5,y+sin(a)*(r+m/2+.4)-.5,so(H2,.55))})};
const llanura=(r,h,s=0)=>{R(-r,-r,r*2,r*2,NE);estrellas(-r,-r,r*2,r+h,r);pg(L2,-r,h-3,-r*.6,h-r*.22,-r*.2,h-2,r*.2,h-r*.13,r*.6,h-r*.3,r,h-4,r,h+4,-r,h+4);pg(L3,-r*.6,h-r*.22,-r*.75,h-r*.1,-r*.5,h-2);pg(L3,r*.6,h-r*.3,r*.42,h-r*.12,r*.66,h-3);R(-r,h,r*2,r,L1);R(-r,h,r*2,1,L3);re(r/3,i=>{R(-r+hs(i,s+1)*r*2,h+2+hs(i,s+2)*(r-h),3+hs(i,3)*5,1,i%2?L3:L2)})};
/* ---------- la gente de la base ---------- */
// tripulante: 21 px, con casco 23. o: d hacia dónde mira, p piel, t mameluco, pelo, largo, casco, br brazos (dos puntos desde los hombros), sit
const trip=(x,y,o={})=>{const d=o.d||1,e=o.casco,p=o.p||SKINS[0],t=e?HU:o.t||NA,q=o.pelo||'#4a3a44',b=o.sit?y+5:y,T=b-21,B=o.br||[[-2,6],[2,6]],s=so(t,.25);
 if(e){R(x-(d>0?7:-4),T+6,4,10,L1);R(x-(d>0?7:-4),T+6,4,1,L3)}
 if(o.sit){R(x-2,y-5,4,3,s);R(d>0?x:x-6,y-5,7,3,t);R(d>0?x+5:x-6,y-4,2,4,s);R(d>0?x+5:x-7,y-1,3,1,L5)}else{R(x-3,y-7,3,6,s);R(x+1,y-7,3,6,t);R(x-3,y-2,3,2,e?L1:L5);R(x+1,y-2,4,2,e?L1:L5);}
 R(x-3,T+7,7,8,t);R(x-3,T+7,1,8,s);R(x-3,T+13,7,1,e?NA:so(t,.4));if(e){R(x-1+d,T+9,3,2,VI);P(x+d*2,T+11,RJ)}else{P(x+d*2,T+9,HU);R(x-1,T+7,3,1,so(t,.35))}
 if(o.a){R(x-2+(d>0?1:0),T+9,5,7,o.a);R(x-2+(d>0?1:0),T+9,5,1,lt(o.a,.4))}
 if(e){EB(x-5,T-3,11,11,H2);EB(x-5,T-3,10,10,HU);EB(x-3+d,T-1,7,7,e===2?'#e8b04a':'#3a5a80');R(x-1+d,T,2,2,e===2?'#fff0c0':'#a8d8f0');if(e!==2){R(x-1+d*2,T+2,3,3,p);P(x+d*2,T+3,INK)}}
 else{if(o.largo)R(x-(d>0?4:-2),T+1,3,9,q);EB(x-3,T,8,8,p);R(x-3,T,8,2,q);EB(x-3,T-1,8,4,q);R(d>0?x-3:x+4,T+1,1,4,q);if(o.rod)EB(x-(d>0?5:-3),T-3,5,5,q);P(x+(d>0?2:-1),T+4,INK);P(x+(d>0?4:-3),T+4,INK);if(o.feliz)R(x+(d>0?2:-2),T+6,2,1,'#a8484a');if(o.gorro){R(x-4,T-1,10,2,o.gorro);EB(x-3,T-4,8,5,o.gorro)}}
 B.forEach((m,i)=>{const a=x+(i?2:-2),b=T+9;L(a,b,a+m[0],b+m[1],i?lt(t,.12):s,2);R(a+m[0],b+m[1],2,2,e?NA:p)})};
// michi parado (19) o sentado (16); pec: pecera; o.t mameluco
const michi=(x,y,o={})=>{const d=o.d||1,c=CP[o.c||0],cl=lt(c,.45),s=so(c,.32),h=o.sit?16:19,T=y-h;tl(s,2,x-d*4,y-3,x-d*8,y-4,x-d*9,y-9,x-d*7,y-12);
 if(o.sit){EB(x-5,y-9,11,9,o.t||c);R(x-3,y-2,3,2,cl);R(x+2,y-2,3,2,cl)}else for(const a of [-4,1]){R(x+a,y-5,3,5,o.t?so(o.t,.15):c);R(x+a,y-2,4,2,cl)}
 R(x-4,T+9,8,h-13,o.t||c);if(o.t){R(x-4,T+12,8,1,so(o.t,.3));P(x+d,T+10,HU)}else EB(x-2,T+10,5,6,cl);
 if(o.pec){EB(x-9,T-4,18,18,'#cdf2f8');EB(x-8,T-3,16,16,so(VI,.55))}
 pg(c,x-6,T+4,x-6,T-2,x-1,T+1);pg(c,x+1,T+1,x+6,T-2,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+4,T,'#f0a0a0');EB(x-6,T,13,11,c);
 const e=x+d*2;R(x-1,T,1,3,s);R(x+1,T,1,2,s);EB(e-3,T+6,6,4,cl);if(o.z){R(e-4,T+5,3,1,INK);R(e+1,T+5,3,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+2,T+4,1,2,INK)}P(e,T+6,'#d06a6a');P(e-1,T+7,s);P(e+1,T+7,s);
 if(o.pec){R(x-6,T-1,1,5,BL);P(x-5,T-2,BL);R(x-6,T+12,12,2,HU);R(x-6,T+13,12,1,NA)}
 (o.br||[]).forEach((m,i)=>{L(x+(i?3:-3),T+11,x+m[0],T+m[1],i?o.t||c:so(o.t||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
// traje colgado de su percha: 23 px desde el gancho
const traje=(x,y,c=NA,k=1)=>{R(x,y-4,1,4,L3);R(x-4*k,y,8*k+1,1,L3);R(x-4*k,y+1,8*k+1,10*k,HU);R(x-4*k,y+1,2,10*k,lt(HU,.4));R(x+2*k,y+1,2*k+1,10*k,H2);for(const d of [-1,1]){const a=x+d*5*k-(d<0?1:0);R(a,y+2,2,8*k,d<0?HU:H2);R(a,y+2+8*k,2,2,c)}R(x-4*k,y+1+10*k,3*k+1,9*k,H2);R(x+1,y+1+10*k,3*k+1,9*k,so(H2,.14));R(x-4*k,y+1+19*k,3*k+1,3,L4);R(x+1,y+1+19*k,3*k+1,3,L4);R(x-4*k,y+1+9*k,8*k+1,1,c);R(x-2,y+4,5,3,L4);P(x-1,y+5,VI);P(x+1,y+5,RJ);R(x-4*k,y+1+14*k,3*k+1,1,c);R(x+1,y+1+14*k,3*k+1,1,c)};
const casco=(x,y,c=NA,v='#3a5a80')=>{EB(x-6,y-11,12,12,H2);EB(x-6,y-11,11,11,HU);EB(x-4,y-9,9,8,so(v,.3));EB(x-3,y-9,8,7,v);R(x-2,y-7,2,2,lt(v,.55));R(x-5,y-1,10,2,c)};
/* ---------- pisos: 3 filas claras, losa metálica y lo de abajo ---------- */
const piso=(w,h,c,fn)=>{roca(0,w,()=>12,()=>h);fn&&fn(h);R(0,0,w,13,c);R(0,0,w,1,'#fbf8f0');R(0,1,w,2,mix(c,HU,.72));R(0,3,w,1,so(c,.3));for(let x=0,i=0;x<w;x+=28,i++){R(x+27,3,1,10,so(c,.45));P(x+2,6,so(c,.4));P(x+24,6,so(c,.4));if(i%3===1)re(5,q=>{R(x+7+q*3,6,2,4,so(c,.3))})}R(0,11,w,2,so(c,.5));R(0,13,w,2,'#24222f');
 for(let y=15,i=0;y<h;y+=16,i++)for(const s of [0,1]){const n=8;R(s?w-n:0,y,n,15,H2);R(s?w-n:0,y,n,2,HU);R(s?w-n:0,y+15,n,1,so(H2,.55));R(s?w-3:n-2,y,2,15,so(H2,.25));P(s?w-5:3,y+7,so(H2,.5))}};
/* ---------- esclusa: se entra del día lunar por la puerta redonda, se aspira el polvo y se cuelga el traje bajo tierra ---------- */
ORB.esc.esclusa={w:420,perfil:[[190,-36,64,4]],
fondo(w){const Y=36;
 // el montículo que tapa
 const cima=x=>38*clamp((x-392)/28,0,1)**1.6-114-9*sin(PI*clamp(x/210,0,1))+(x>196?14*min(1,(x-196)/60):0)-3*sin(x*.05)-1.5*sin(x*.17);
 roca(0,w,cima,x=>x<200?-90:-44,1);crater(330,-94,26);crater(372,-92,12);
 // cámara de la puerta
 pared(0,-94,204,96,'#8e8d9a',32,26);R(0,-24,196,26,'#5e5d70');R(0,-24,196,1,'#a5a4b0');R(0,-23,196,1,L4);for(let x=16;x<196;x+=32)R(x,-22,1,22,'#504f62');losa(0,-96,204,8);
 // puerta redonda corrida sobre
 R(10,-3,140,3,L4);for(let x=12;x<150;x+=5)R(x,-3,2,2,L1);
 EB(68,-90,84,84,so('#8e8d9a',.35));EB(70,-88,80,80,L3);EB(72,-86,76,76,H2);re(14,i=>{const a=i*PI/7+.2;EB(110+cos(a)*34-2,-48+sin(a)*34-2,4,4,L2)});EB(82,-76,56,56,so(H2,.2));EB(84,-74,52,52,H2);for(const a of [.3,1.35,2.4])L(110-cos(a)*25,-48-sin(a)*25,110+cos(a)*25,-48+sin(a)*25,so(H2,.32),3);EB(100,-58,20,20,NA);EB(102,-56,16,16,N2);for(const a of [.3,1.35,2.4])L(110-cos(a)*9,-48-sin(a)*9,110+cos(a)*9,-48+sin(a)*9,'#ffb870',2);EB(107,-51,6,6,HU);txt('1',110,-68,L4,1,.5);
 ventana(56,-46,38,()=>{llanura(38,14,3);
  // el camino de huellas
  EB(-34,3,22,20,L3);EB(-33,4,19,18,H2);R(-34,13,22,8,L1);R(-27,8,5,5,FO);R(-20,-6,1,12,L3);R(-22,-6,5,1,L3);crater(26,22,18,5);re(7,i=>{R(4-i*2.4+(i%2)*4,16+i*3,2+i*.3,1+(i>3),L5)});
  R(8,6,16,5,HU);R(8,6,16,1,BL);R(8,9,16,1,NA);R(10,1,1,5,L3);R(22,-2,1,8,L3);EB(20,-5,6,4,HU);R(14,1,5,5,AZ);R(14,1,5,1,VI);for(const x of [9,15,21]){EB(x-1,10,5,5,SO);P(x+1,12,L3)}R(7,15,20,1,L5)},6);
 // el sol entra y pega
 pg('#fff4d824',92,-30,98,-46,190,0,100,0);pg('#fff4d82c',94,-28,97,-40,166,0,108,0);EB(96,-3,92,5,'#fff4d838');
 cartel(NT('ESCLUSA','AIRLOCK','ECLUSA'),156,-82,'#2e4a68',HU);franjas(18,-4,82,4);
 // columna de aire
 tubo('#7e8494',6,160,-60,160,0);tubo('#7e8494',6,160,-60,182,-60,182,-90);reloj(160,-48,9,2.2);R(155,-30,11,10,L4);R(155,-30,11,1,L1);L(160,-24,165,-33,RJ,2);P(158,-23,PL);
 halo(136,-86,12,NA,3,'26');R(132,-89,8,3,L4);EB(132,-88,8,7,NA);R(134,-86,2,2,'#fff0c0');
 // mampara que baja
 for(let x=196;x<258;x++){const y=-perfilE(this,x);R(x,-60,1,y+60,'#5a586c');if((x-196)%9<1)R(x,-60,1,y+60,'#4e4c60')}costilla(194,-92,2,12);
 roca(206,258,()=>-92,x=>-62+(x-206)*.42,0);for(let x=206;x<258;x++){const y=-62+(x-206)*.42;R(x,y,1,5,H2);R(x,y,1,2,HU);R(x,y+5,1,2,'#3c3a4e')}
 for(let x=200;x<262;x+=15){const y=-perfilE(this,x);R(x,y-17,2,17,L3)}tl(HU,2,201,-17,262,20);for(const [x,y] of [[218,-26],[242,-12]]){halo(x,y,10,FO,3,'20');R(x-3,y-1,6,3,'#fff0c0');R(x-4,y-2,8,1,L4)}
 pared(258,-46,w-258,84,'#a2978e',30,28);R(258,8,w-258,30,'#6e6874');R(258,8,w-258,1,'#c2b6aa');R(258,9,w-258,1,'#565062');losa(256,-50,w-256,8);
 {const x=374;R(x-9,-96,19,54,L5);R(x-7,-96,15,54,'#cfe6f0');R(x-7,-96,4,54,BL);R(x+4,-96,4,54,'#9ab8cc');for(let y=-90;y<-44;y+=9)R(x-7,y,15,1,'#8aa8bc');R(x-11,-50,23,5,NA);R(x-11,-50,23,1,'#ffc890');pg('#e8f4ff28',x-8,-44,x+9,-44,x+30,Y,x-30,Y);pg('#fff8e02c',x-5,-44,x+6,-44,x+22,Y,x-18,Y);EB(x-30,Y-3,64,6,'#fff8e030');
  L(x-10,-97,x-16,-112,L4,2);pg('#dff2fa',x-22,-104,x-19,-107,x-3,-119,x-5,-114);pg(L3,x-22,-104,x-5,-114,x-6,-111,x-20,-102)}
 // perchero de trajes
 R(262,-36,80,3,L4);R(262,-36,80,1,L1);for(const x of [264,338])R(x,-42,2,6,L4);
 [[271,NA],[287,VI],[303,PL]].forEach(([x,c])=>{R(x-6,-28,15,24,'#6e687440');traje(x,-31,c)});
 {const x=321;R(x,-35,1,8,L3);R(x-3,-27,7,1,L3);R(x-3,-26,7,8,HU);R(x+1,-26,3,8,H2);R(x-3,-20,7,1,'#e08ab0');for(const d of [-5,4]){R(x+d,-25,2,5,H2);R(x+d,-20,2,2,'#e08ab0')}R(x-3,-18,3,4,H2);R(x+1,-18,3,4,so(H2,.2));tl(H2,2,x+4,-19,x+9,-20,x+11,-26,x+9,-29);R(x+8,-30,3,2,'#e08ab0')}
 // estante de cascos
 R(386,-24,21,2,L4);R(386,-24,21,1,L3);casco(392,-24,VI);casco(402,-24,PL,'#e8b04a');
 R(342,-32,18,22,'#efe8d8');R(342,-32,18,1,L4);re(3,i=>{R(344,-29+i*3,3,2,[NA,VI,PL][i]);R(349,-28+i*3,8-i*2,1,L1)});EB(345,-19,8,8,AZ);P(347,-17,PL);P(349,-15,PL);R(355,-18,1,6,L4);pg(NA,353,-15,355,-20,358,-15);
 // banco con botas en fila
 R(262,23,40,3,'#c89060');R(262,23,40,1,'#e8b888');R(264,26,2,10,L4);R(298,26,2,10,L4);[[267,8,NA],[276,7,VI],[285,5,PL],[292,4,'#e08ab0']].forEach(([x,n,c])=>{for(const q of [0,n>5?4:3]){R(x+q,Y-n,n>5?3:2,n,HU);R(x+q,Y-n,n>5?3:2,1,c);R(x+q-1,Y-2,n>5?4:3,2,L4)}});
 velo(350,Y-54,54,54);costilla(w-12,-52,Y+2);costilla(0,-96,2);
 const s=cima(150);R(172,-150,1,30,L3);R(173,-149,14,9,NA);R(173,-146,14,3,HU);R(173,-149,2,9,'#ffb870');
 for(const [x,h] of [[232,22],[238,14]]){const y=cima(x);R(x,y-h,1,h+2,L3);R(x-2,y-h,5,1,L3)}{const y=cima(262)+1;R(261,y-9,3,10,L1);R(257,y-1,11,2,L4);re(9,i=>{EB(253+i*1.2,y-24+i*1.4,17-i*1.6,9-i*.3,i<2?HU:i<5?H2:L1)});L(262,y-20,255,y-29,L3,1);R(254,y-30,3,2,RJ)}
},
piso(w,h){piso(w,h,'#aaa7ae',h=>{
 // caños de aire
 for(const [y,c] of [[22,'#8a8c9c'],[31,NA]]){R(0,y,w,5,so(c,.3));R(0,y,w,3,c);R(0,y,w,1,lt(c,.4));for(let x=24;x<w;x+=52){R(x,y-1,5,7,L4);R(x,y-1,1,7,L1)}}
 for(const [x,y,n,q] of [[200,62,34,11],[128,98,52,14],[236,60,36,11],[318,84,56,15],[392,58,26,9],[40,118,40,11],[250,122,60,13]]){pg('#4a6a80',x-n/2,y,x-n*.2,y-q/2,x+n*.3,y-q*.45,x+n/2,y+1,x+n*.2,y+q/2,x-n*.3,y+q*.4);pg('#8ccadc',x-n/2+2,y,x-n*.2,y-q/2+1,x+n*.3,y-q*.45+1,x+n/2-3,y,x+n*.1,y+q*.2);pg('#d8f4fa',x-n*.3,y-1,x-n*.16,y-q*.35,x+n*.12,y-q*.32,x-n*.1,y)}
 {const y=64;g.save();g.translate(-42,0);R(50,y-7,164,15,SO);R(50,y-7,164,1,L5);for(let x=54;x<152;x+=12){R(x,y-6,2,13,L2);P(x,y-5,FO)}re(4,i=>{R(152+i*11,y-5,10,10,i%2?NA:'#d87a34');R(152+i*11,y-5,10,2,'#ffc080');R(152+i*11,y+3,10,2,N2);EB(153+i*11,y+4,3,3,L4);EB(158+i*11,y+4,3,3,L4)});EB(172,y-4,7,7,HU);P(175,y-1,INK);P(177,y-1,INK);pg(L3,196,y-7,196,y+7,210,y);pg(L1,196,y,196,y+7,210,y);re(4,i=>{L(197+i*3,y-6+i*1.4,199+i*3,y+5-i*1.3,L4,1)});g.restore()}
 {const x=70,y=112;R(x-26,y-2,15,8,AZ);R(x+12,y-6,15,8,AZ);re(4,i=>{R(x-23+i*4,y-2,1,8,'#8ab0e0');R(x+15+i*4,y-6,1,8,'#8ab0e0')});R(x-26,y+1,15,1,'#8ab0e0');R(x+12,y-3,15,1,'#8ab0e0');R(x-11,y+1,23,2,L3);R(x-6,y-8,13,14,'#d8b060');R(x-6,y-8,13,2,'#f4dc98');R(x+4,y-8,3,14,'#a07838');L(x,y-9,x-6,y-17,L3,1);EB(x-9,y-19,5,5,HU);L(x-5,y+6,x-9,y+11,L3,1);L(x+5,y+6,x+8,y+11,L3,1);R(x-3,y-3,5,4,SO)} // la primera sonda que alunizó, enterrada
 for(const [x,y,r] of [[300,58,9],[176,132,7]]){EB(x-r-5,y-r-3,r*2+12,r*2+8,'#34323f');EB(x-r,y-r,r*2,r*1.8,'#7a5a4a');EB(x-r,y-r,r*1.4,r,'#a8765a');re(4,i=>{pg(i%2?'#ffc070':NA,x-r+3+i*r*.42,y-r+5+i%2*3,x-r+6+i*r*.42,y-r+1+i%2*3,x-r+8+i*r*.42,y-r+6+i%2*3)})}
 })},
vivo(w,t){const n=fl(t*2.4),e=n%2,Y=36;
 // el michi le aspira
 const q=fl(t*3)%2;pon('lle'+e,128,0,34,32,()=>{trip(0,0,{casco:1,d:-1,br:[[-5,-6-e],[5,-5-e]]});for(const [a,b] of [[-3,-3],[2,-6],[-2,-12],[1,-9]])P(a,b,L2)});
 pon('asp'+q,103,0,40,26,()=>{R(-18,-9,10,8,RJ);R(-18,-9,10,2,'#f08a7a');R(-17,-2,3,2,SO);R(-11,-2,3,2,SO);tl(L4,2,-12,-9,-8,-14,2,-7,8,-8);michi(-1,0,{c:0,t:'#5a86b0',d:1,br:[[6,11],[9,10+q]]});L(8,-8,15,-11-q*2,L3,2);R(14,-14-q*2,3,6,L3)});
 re(5,i=>{const u=(t*.9+i*.2)%1;P(126-u*8,-6-i*3+u*(i*2-3),L3)});
 // la luz que gira
 if(e)pon('gir',136,-79,34,20,()=>{pg('#ffb06034',0,-6,-16,-14,-16,2);pg('#ffb06034',0,-6,16,-14,16,2)});
 pon('sal'+e,40,-26,16,16,()=>{R(-2,-9,4,6,HU);R(-2,-3,2,3,L3);R(1,-3,2,3,L3);EB(-3,-14,6,6,HU);R(-1,-12,3,2,'#3a5a80');L(2,-8,5,e?-12:-9,HU,1);R(-4,-8,2,5,L1)});
 pon('bot'+q,322,Y,24,26,()=>{R(-6,-6,12,6,NA);R(-6,-6,12,1,'#ffc080');trip(0,-2,{sit:1,t:TQ,p:SKINS[2],d:-1,br:[[-5,6+q],[-7,6-q]]})});
 pon('dor',290,23,26,20,()=>{EB(-9,-15,18,15,H2);EB(-9,-15,17,14,HU);EB(-7,-12,14,11,so(AZ,.55));pg(CP[0],-6,-3,-6,-12,-1,-7);pg(CP[0],1,-7,6,-12,6,-3);EB(-6,-8,12,8,CP[0]);R(-3,-4,2,1,INK);R(2,-4,2,1,INK);P(0,-3,'#d06a6a');R(-8,-1,16,2,NA)});
 re(2,i=>{const u=(t*.4+i*.5)%1;txt('Z',299+u*5,8-u*10,'#f4ecdc')});
 // la que palea la tierra
 pon('pal'+e,78,-119,34,30,()=>{trip(-3,0,{casco:2,d:1,br:[[5,e?6:2],[8,e?3:0]]});L(-1,e?-8:-14,11,e?-1:-11,'#c89060',1);pg(L3,9,e?-3:-14,15,e?-2:-14,14,e?1:-10,10,e?0:-10)});
 if(!e)re(4,i=>{P(92+i*2,-133+hs(i,2)*5,L3)});
},
piezas:[{x:338,f:()=>S(66,30,()=>{ // banco con el casco de cada uno; el tercero es de michi
 R(1,5,64,21,'#ffe0b0');R(0,0,66,5,'#e8703a');R(0,0,66,1,CREAM);R(0,1,66,1,'#ffb070');R(0,4,66,1,'#8a3a30');R(0,26,66,4,'#d0582c');R(0,26,66,1,'#ffb070');
 re(4,i=>{const x=3+i*15,c=['#ff8a3c','#3fc0e0','#ff7ab0','#5ad86a'][i];R(x,7,15,19,'#c88a58');R(x,7,14,18,'#3a2c50');R(x+5,8,4,2,c);if(i===2){pg(HU,x+1,18,x+1,9,x+6,14);pg(HU,x+8,14,x+13,9,x+13,18)}casco(x+7,25,c,i===3?'#ffc040':'#3a7ac0')})}),pl:[[0,66,30]]}],
obst:[
 {b:'wk',n:2,v:24,fps:5,hb:[15,11],x:176,f:i=>S(21,15,()=>{ // aspiradora robot con escobillas
  EB(2,0,17,15,'#ff8a3c');R(2,8,17,5,'#d8582c');R(2,8,17,1,'#ffd8a0');R(3,3,11,4,GO);R(4+i,4,2,2,'#8ff4ff');R(9+i,4,2,2,'#8ff4ff');R(9,0,5,1,'#ffd8a0');R(0,12,i?5:3,2,CREAM);R(i?17:18,12,3,2,CREAM);EB(5,11,4,4,L4);EB(13,11,4,4,L4)})},
 {b:'hp',n:2,v:24,bh:15,per:.85,hb:[11,12],x:300,f:i=>S(16,15,()=>{ // una bota que se escapó sola
  const y=i?0:1;R(5,y,9,10,'#fff4e0');R(12,y,2,10,'#d8c8b8');R(5,y,9,2,'#e8483a');R(1,y+7,13,5,'#fff4e0');R(1,y+7,5,1,BL);R(0,y+11,15,3,'#4a6ad0');for(let x=1;x<15;x+=3)P(x,y+13,'#a8c0ff');R(4,y+4,8,2,'#4a6ad0');R(6,y+4,2,2,'#ffd23a')})},
 {b:'st',x:30,f:()=>S(14,15,()=>{ // garrafa de oxígeno
  R(4,0,6,2,L4);R(5,2,4,2,L3);EB(0,3,14,8,'#3fc0d8');R(0,6,14,9,'#3fc0d8');R(1,6,2,8,'#b0f4ff');R(11,6,3,9,'#2a7a98');R(0,8,14,4,CREAM);txt('O2',7,8,'#e8483a',1,.5)})}
]};
/* ---------- las cámaras de gravedad: celeste levanta, ámbar aplasta ---------- */
// campo de color entre dos postes con franjas; top(x) = hasta dónde llega. En vivo, las flechitas que suben o bajan
const campo=(x,w,y,top,c)=>{re(w,i=>{const T=rd(top(x+i));R(x+i,T,1,y-T,c+'1c');R(x+i,y-30,1,30,c+'16');R(x+i,y-14,1,14,c+(i%2?'26':'14'))});for(const a of [x,x+w-1]){const T=rd(top(a));for(let q=y-34;q>T;q-=6)R(a,q-3,1,3,c);halo(a,y-34,11,c,3,'24');R(a-3,y-33,7,33,H2);R(a-3,y-33,2,33,HU);R(a+2,y-33,2,33,so(H2,.35));franjas(a-3,y-24,7,17,c,L5);R(a-4,y-3,9,3,L4);EB(a-3,y-38,7,7,c);EB(a-2,y-37,3,3,BL)}};
const campoPiso=(x,w,c,sube)=>{R(x,3,w,8,mix(c,L5,.45));R(x,3,w,1,c);franjas(x,3,12,8,c,L5);franjas(x+w-12,3,12,8,c,L5);for(let i=x+22;i<x+w-16;i+=15)re(4,j=>{R(i-j,sube?5+j:9-j,j*2+1,1,lt(c,.35))});R(x,11,w,1,so(c,.4))};
const flechas=(x,w,y,h,c,t,sube,v=.5)=>{const f=memo('fl'+c+sube,()=>draw(7,5,()=>{re(4,i=>{R(3-i,sube?i:4-i,1,1,c);R(3+i,sube?i:4-i,1,1,c)})}));for(let i=0,n=fl(w/20);i<n;i++){const u=(t*v+hs(i,5))%1;D(f,x+8+i*20,y-(sube?u:1-u)*h-6)}};
/* ---------- comedor: la sopa se cae en la olla y se vuela apenas cruza la raya celeste ---------- */
const cupX=167,cupY=x=>-34-86*rz(max(0,1-((x-cupX)/91)**2));
const pelota=(x,y,r,c=SP)=>{EB(x-r,y-r,r*2,r*2,so(c,.28));EB(x-r,y-r,r*2-1,r*2-1,c);if(r>2)EB(x-r+1,y-r+1,r,r*.7,lt(c,.45));else P(x-1,y-1,lt(c,.6))};
ORB.esc.comedor={w:420,perfil:[[264,20,36,4]],grav:[[84,166,.6]],
fondo(w){const Y=-20,TJ='#b8685a',CRE='#d8c8ac';
 const cima=x=>x<170?-112+34*clamp((x-30)/58,0,1)**2-2*sin(x*.14):-116+38*clamp((290-x)/45,0,1)**2-2*sin(x*.11);
 roca(0,87,cima,x=>x<77?-88:cupY(x),1);roca(249,w,cima,x=>x>257?-94:cupY(x),1);crater(24,cima(24)+3,16,4);crater(352,-113,24,5);
 // cocina
 R(0,-88,80,90,so(CRE,.3));re(10,j=>{re(10,i=>{const c=(i+j)%2?CRE:'#c8a888',q=hs(i,j);R(i*8,-84+j*8,7,7,q>.85?lt(c,.15):c);R(i*8,-84+j*8,7,1,lt(c,.25))});losa(0,-90,82,8)});
 R(12,-22,66,22,TJ);R(12,-22,66,2,HU);R(12,-20,66,1,so(TJ,.4));re(3,i=>{R(15+i*21,-17,18,15,so(TJ,.16));R(15+i*21,-17,18,1,lt(TJ,.2));R(21+i*21,-14,6,1,HU)});R(38,-17,19,15,L5);R(40,-14,15,9,'#2a2434');re(3,i=>{EB(41+i*5,-9,4,4,'#e0a050')});re(3,i=>{P(42+i*5,-16,i?PL:RJ)});
 pg(L2,40,-82,64,-82,64,-66,74,-54,30,-54,40,-66);pg(L1,40,-82,48,-82,46,-66,37,-54,30,-54,40,-66);R(29,-55,46,3,HU);R(31,-52,42,1,FO);pg('#ffd8901c',31,-51,73,-51,78,-22,26,-22);
 R(40,-35,25,13,L2);R(40,-35,6,13,L1);R(58,-35,7,13,L4);R(38,-37,29,3,L3);R(37,-32,3,2,L4);R(65,-32,3,2,L4);EB(42,-38,21,4,SP);R(46,-38,8,1,'#ffb070');
 // estante de frascos
 R(10,-46,20,2,MD);for(const [x,c] of [[12,PL],[18,NA],[24,AL]]){R(x,-53,5,7,c);R(x,-53,1,7,lt(c,.4));R(x,-55,5,2,L4)}R(10,-62,20,2,MD);for(const [x,c] of [[11,RJ],[17,HU],[23,VI]]){R(x,-69,6,7,c);R(x,-69,6,2,lt(c,.4))}
 // la cúpula
 for(let x=cupX-91;x<cupX+91;x++){const y=rd(cupY(x));R(x,y,1,-34-y,'#6ad8e814')}
 {const p=(a,k)=>[cupX+cos(a)*91*k,-34-sin(a)*86*k],n=8,li=(a,b,c=H2,q=2)=>{L(a[0],a[1],b[0],b[1],so(c,.35),q);L(a[0],a[1]-1,b[0],b[1]-1,c,1)};re(n,i=>{const a=PI*i/n,b=PI*(i+1)/n,m=(a+b)/2;li(p(a,.99),p(m,.72),L1,1);li(p(b,.99),p(m,.72),L1,1);if(i<n-1)li(p(m,.72),p(b+PI/n/2,.72),L1,1)});
  re(61,i=>{const a=PI*i/60,q=p(a,1);R(q[0]-2,q[1]-2,5,5,so(H2,.25))});re(81,i=>{const a=PI*i/80,q=p(a,1.005);R(q[0]-2,q[1]-2,4,3,HU)});re(n+1,i=>{const q=p(PI*i/n,1);EB(q[0]-4,q[1]-4,8,8,NA);EB(q[0]-2,q[1]-3,4,3,'#ffc890')})}
 pg('#ffffff18',112,-94,126,-104,104,-36,86,-36);pg('#ffffff10',134,-108,140,-110,118,-36,110,-36);
 // el zócalo de la cúpula
 R(80,-36,172,38,'#8a9aa8');R(80,-36,172,3,HU);R(80,-33,172,1,so(H2,.5));for(let x=84;x<250;x+=24){R(x,-30,22,16,'#7a8a9a');R(x,-30,22,1,'#a8b8c4');R(x,-15,22,1,'#5a6878')}R(80,-12,172,14,'#566274');R(80,-12,172,1,'#a8b8c4');
 // mesa larga
 for(const x of [122,164,206]){R(x,-7,5,7,L4);R(x-3,-2,11,2,L5)}cartel(NT('HOY: SOPA','TODAY: SOUP','HOJE: SOPA'),167,-34,'#2e5a52',HU);
 pared(250,-86,w-250,88,'#b8a08c',32,28);R(250,-48,w-250,4,'#c87a58');R(250,-48,w-250,1,'#e8a888');for(let x=252;x<w;x++){const y=-perfilE(this,x);R(x,y-22,1,24,'#7e6a68');R(x,y-22,1,1,'#d0b8a4')}losa(249,-94,w-249,8);costilla(251,-86,2,8);
 for(const [x,y,f] of [[266,-78,0],[284,-80,1],[266,-62,2],[285,-63,3]]){R(x,y,15,12,HU);R(x+6,y-1,3,2,VI);if(f===0){R(x+1,y+8,13,3,L1);EB(x+9,y+2,4,4,AZ);R(x+3,y+4,2,5,NA)}if(f===1){pg(RJ,x+5,y+6,x+8,y+1,x+11,y+6);R(x+6,y+6,4,3,L3);R(x+7,y+9,2,2,NA)}if(f===2){EB(x+4,y+4,7,6,NA);P(x+5,y+3,NA);P(x+9,y+3,NA);P(x+6,y+6,INK);P(x+8,y+6,INK)}if(f===3){R(x+2,y+8,11,1,PL);re(3,i=>{R(x+3+i*4,y+5,1,3,PL);R(x+2+i*4,y+3,3,2,[RJ,NA,VI][i])})}}
 // heladera con notas y ventanita
 R(308,Y-34,20,34,H2);R(308,Y-34,20,1,BL);R(325,Y-34,3,34,so(H2,.25));R(308,Y-22,20,1,so(H2,.5));R(310,Y-29,2,5,L4);R(310,Y-19,2,8,L4);for(const [a,b,c] of [[315,-31,RJ],[320,-29,PL],[316,-18,AZ],[320,-14,AL]]){R(a,Y+b,4,5,c);P(a+1,Y+b,HU)}
 R(378,Y-46,30,24,L5);R(376,Y-48,34,3,HU);R(376,Y-22,34,3,HU);re(4,i=>{EB(380+i*6,Y-34,6,12,H2);EB(381+i*6,Y-33,4,10,HU)});R(378,Y-38,30,1,L2);
 lamp(292,-86,18,FO,50);lamp(372,-86,18,FO,50);
 // lo que salió del campo
 re(9,i=>{EB(254+hs(i,2)*11,-3-hs(i,4)*4,3,3,PL)});R(256,-2,8,1,L3);EB(262,-4,4,3,L3);pelota(268,-2,2);
 campo(84,166,0,x=>max(cupY(x)+3,-116),VI);velo(332,Y-52,46,52);costilla(0,-90,2);costilla(w-12,-92,Y+2);
 for(const [x,h] of [[330,16],[336,10]]){R(x,-116-h,1,h,L3);R(x-2,-116-h,5,1,L3)}
},
piso(w,h){piso(w,h,'#b4aca4',h=>{
 // los tanques de la despensa
 R(8,15,w-16,36,'#2c2a38');for(let x=14;x<w-10;x+=9)R(x,15,1,36,'#383646');
 const n=[NT('AGUA','WATER','ÁGUA'),NT('SOPA','SOUP','SOPA'),NT('JUGO','JUICE','SUCO'),NT('LECHE','MILK','LEITE')],c=['#58b8d8',SP,'#e8c040','#f4f0e8'];
 re(4,i=>{const x=[12,97,182,324][i],q=c[i];EB(x,18,16,30,L1);EB(x+54,18,16,30,L4);R(x+8,18,54,30,L2);R(x+8,18,54,4,L3);R(x+8,42,54,6,L4);for(const a of [x+12,x+55]){R(a,17,3,32,L4);R(a,17,1,32,L1)}R(x+18,25,34,14,HU);R(x+19,26,32,12,so(q,.55));R(x+19,29+i%3,32,9-i%3,q);R(x+19,29+i%3,32,1,lt(q,.5));txt(n[i],x+35,30+i%3,i>1?L4:HU,1,.5);R(x+33,13,4,5,L4);R(x+10,48,6,3,L5);R(x+54,48,6,3,L5)});
 for(const x of [85,170,309,398])re(2,j=>{R(x-1,29+j*14,11,2,MD);re(2,k=>{const q=[RJ,PL,AL,VI,NA][(k+j*2+x)%5];R(x+k*5,22+j*14,4,7,q);R(x+k*5,22+j*14,4,2,lt(q,.45))})});
 R(8,51,w-16,3,H2);R(8,51,w-16,1,HU);
 R(20,72,238,22,'#24222f');R(20,70,238,2,L4);R(20,90,238,4,L4);R(20,90,238,1,L1);for(let x=26;x<254;x+=12)EB(x,91,4,4,L2);re(6,i=>{const x=34+i*38;EB(x,82,8,7,'#c8a070');EB(x+1,82,4,3,'#e8c898');EB(x+7,84,7,6,'#b88a60');P(x+3,86,'#8a6040');P(x+10,87,'#8a6040');R(x-4,89,24,1,HU)});for(let x=50;x<250;x+=76){halo(x,75,10,FO,3,'18');R(x-3,72,6,2,FO)}
 });campoPiso(84,166,VI,1)},
vivo(w,t){const Y=-20,q=fl(t*2.6)%2,s=(a,v,k)=>rd(sin(t*v+k)*a);
 flechas(86,160,-2,100,'#a8f0f8',t,1,.22);
 // la que cocina revuelve
 pon('coc'+q,28,0,34,30,()=>{trip(0,0,{t:HU,d:1,p:SKINS[2],a:RJ,gorro:HU,br:[[5,4],[9,-1-q]]});L(13,-13-q,15+q*2,-20,MD,1)});
 re(7,i=>{const u=(t*.09+i/7)%1,x=58+u*150,y=u<.18?-40-sin(u/.18*PI)*8:-44-(u-.18)*62+sin(t+i*2)*3,r=2+i%3;if(u<.93)D(memo('sop'+r,()=>draw(12,12,()=>pelota(6,6,r))),x-6,max(y,cupY(x)+8)-6)});
 re(3,i=>{const u=(t*.5+i/3)%1;R(48+i*5+s(2,2,i),-40-u*12,2,2,'#ffffff50')});
 // los que comen
 const co=[[126,{t:NA,p:SKINS[0],largo:1,pelo:'#8a4a3a',br:[[4,2],[6,-4]]}],[150,{t:TQ,p:SKINS[3],d:-1,br:[[-4,2],[-3,3]]}],[186,{t:PL,p:SKINS[1],rod:1,pelo:'#e8e0dc',br:[[4,2],[7,-6]]}]];
 pon('com'+q,166,0,118,34,()=>{for(const [x,o] of co)trip(x-166,-6,{...o,sit:1,br:o.br.map(([a,b],i)=>[a,b-(i?q:0)])});michi(204-166,-4,{c:3,sit:1,t:RJ,d:-1,br:[[-7,9],[-8,12-q]]});R(-54,-9,108,3,'#c89060');R(-54,-9,108,1,'#f0c890');R(-54,-6,108,1,'#6a4838');for(const [x,c] of [[134,SP],[143,HU],[176,VI],[195,SP]]){EB(x-170,-14,8,7,'#e8f8fc');EB(x-169,-13,6,5,so(c,.05));R(x-171,-10,10,1,L3);R(x-165,-18,1,5,RJ)}});
 // y los que se soltaron
 cabeza('inv'+q,205+s(3,.7,0),-88+s(3,.9,1),36,34,()=>{trip(0,-2,{t:'#e8c050',p:SKINS[1],d:-1,feliz:1,pelo:'#5a3428',br:[[-6,1],[-8,-3+q]]});R(-13,-15+q,1,5,L3);EB(-15,-17+q,4,3,L3)});
 cabeza('mic'+q,128+s(4,.6,2),-104+s(2,1.1,0),40,30,()=>michi(0,-3,{c:0,t:'#5a86b0',d:1,br:[[-9,3+q*3],[11,8-q*3]]}));
 const co2=[[150,-92,'pan'],[176,-101,'cuc'],[190,-62,'zan'],[118,-66,'arv'],[100,-58,'taz'],[226,-58,'que']];
 co2.forEach(([x,y,k],i)=>D(memo(k,()=>draw(14,14,()=>{if(!i){R(2,3,9,9,'#e8b870');EB(1,1,11,6,'#e8b870');R(3,4,7,7,'#f8dca0');R(2,11,9,1,'#a86a3a')}else if(i===1){L(2,11,8,5,L3,1);EB(7,1,5,6,HU);EB(8,2,3,4,L1)}else if(i===2){pg(NA,1,12,8,3,11,6);L(9,4,12,0,PL,1);L(10,4,13,3,PL,1)}else if(i===3){for(const [a,b] of [[2,3],[7,1],[9,7],[4,9],[6,5]]){EB(a,b,3,3,PL);P(a,b,'#b8f0a0')}}else if(i===4){R(3,4,7,7,HU);R(3,4,7,2,VI);R(10,5,2,4,HU);R(8,6,2,5,H2)}else{pg('#f4c840',1,10,12,10,10,3);R(1,10,11,1,'#c89020');P(6,7,'#c89020');P(9,8,'#c89020')}})),x-7+s(4,.5+i*.13,i*2),y-7+s(4,.7+i*.1,i)));
 // el que los pesca
 pon('red'+q,276,-perfilE(this,276),40,44,()=>{trip(4,0,{t:'#a86a9a',p:SKINS[4],d:-1,pelo:'#c87a3a',br:[[-6,-4-q],[-5,-7-q]]});L(0,-18-q,-9,-30-q*2,MD,1);EB(-17,-39-q*2,11,10,HU);EB(-16,-38-q*2,9,8,'#7a8a9a');re(3,i=>{L(-16+i*3,-37-q*2,-14+i*3,-30-q*2,HU,1)});EB(-14,-34-q*2,3,3,PL)});
 pon('lav'+q,397,Y,24,30,()=>{trip(0,0,{t:TQ,p:SKINS[5],d:-1,rod:1,br:[[-5,1+q],[-6,-2]]});EB(-13,-18,8,8,HU);EB(-12,-17,6,6,H2)});
},
piezas:[{x:330,f:()=>S(50,54,()=>{ // carrito de los postres
 const pos=(x,y,c)=>{R(x,y,8,1,BL);EB(x,y-7,8,8,c);R(x,y-3,8,3,c);R(x+1,y-6,3,1,CREAM)};
 R(0,24,50,5,'#30a8a0');R(0,24,50,1,CREAM);R(0,25,50,1,'#8af0dc');R(0,28,50,1,'#1a5a68');R(2,29,46,9,'#3a3248');re(4,i=>{pos(5+i*11,37,['#ff8a9a','#8ae07a','#ffd24a','#ff9a4a'][i])});
 R(0,38,50,7,'#30a8a0');R(0,38,50,1,'#8af0dc');R(0,29,3,16,'#30a8a0');R(47,29,3,16,'#1f7a80');R(20,40,10,3,CREAM);for(const x of [4,37]){EB(x,45,9,9,GO);EB(x+2,47,5,5,L3)}
 R(4,3,28,21,'#e84a58');R(4,3,28,3,'#ff9a90');R(2,0,32,3,'#ff7a70');R(2,0,32,1,CREAM);R(8,8,20,13,'#3a3248');for(const [x,c] of [[10,'#ffd24a'],[17,'#8ae07a'],[24,'#8af0ff']]){pg('#e8b070',x-1,15,x+4,15,x+1.5,21);EB(x-2,9,7,7,c);P(x,10,BL)}}),pl:[[0,50,30],[2,34,54]]}],
obst:[
 {b:'fl',n:2,v:46,fps:4,y:[7,9],amp:1,hb:[13,10],x:236,f:i=>S(19,15,()=>{ // una bola de sopa suelta, con su cuchara
  L(10,4,17,1,'#8a8898',2);EB(i?0:1,i?2:1,i?16:14,i?11:13,'#ff6a2a');EB(i?2:3,i?3:2,7,5,'#ffb060');P(4,4,BL);R(5,5,1,1,BL);EB(8,8,3,3,'#8ae04a');EB(3,8,3,3,'#ffe04a');EB(11,6,2,2,'#8ae04a');R(1,12,2,2,'#ff6a2a')})},
 {b:'wk',n:2,v:28,fps:5,hb:[13,15],x:66,f:i=>S(19,19,()=>{ // mozo robot con su bandeja
  R(0,4+i,8,1,CREAM);EB(1,0+i,6,5,'#ff5a7a');P(3,1+i,BL);R(6,6+i,3,2,L3);EB(6,2,12,9,'#f4ecff');R(7,4,8,4,'#2c2848');R(8+i,5,2,2,'#6affea');R(12+i,5,2,2,'#6affea');R(8,10,9,5,'#5a6af0');R(8,10,9,1,'#a8b0ff');R(12,0,1,3,L3);P(12,0,'#ff5a4a');EB(7,14,5,5,GO);EB(13,14,5,5,GO);P(9+i,16,L3);P(15+i,16,L3)})},
 {b:'st',n:2,fps:3,x:318,f:i=>S(17,14,()=>{ // gelatina que tiembla
  pg('#4ade6a',3+i,2,13+i,2,15,11,1,11);R(4+i,1,9,3,'#a8ffb0');R(3,5,2,5,'#a8ffb0');for(const x of [7,11])R(x+(i&1),4,1,7,'#1f9a5a');EB(6+i,-1,5,4,'#ff4a5a');R(0,11,17,3,BL);R(0,13,17,1,'#a8a0c0')})}
]};
/* ---------- huerto: lechugas bajo luz rosada, el tomatal que hizo de techo y las abejas que viajan por caños de vidrio ---------- */
const RO='#ff9ab4',lechuga=(x,y,c=PL,r=5)=>{const s=so(c,.3);EB(x-r,y-r*1.3,r*2,r*1.4,s);re(5,i=>{const a=PI*(.1+i*.2);EB(x+cos(a)*r*.8-r*.4,y-r*.5-sin(a)*r*.75-r*.35,r*.9,r*.8,i%2?c:lt(c,.18))});EB(x-r*.4,y-r,r*.9,r*.7,lt(c,.4))};
const hojas=(x,y,r,n,c=P2)=>{re(n,i=>{const a=hs(i,x+y)*2*PI,m=r*rz(hs(i,x)),X=x+cos(a)*m,Y=y+sin(a)*m*.62,k=(Y-y)/r-.2+hs(i,9)*.4,q=k<-.3?lt(PL,.12):k<.1?PL:c;EB(X-3,Y-2,6,4,q);P(X-1,Y-2,lt(q,.3))})};
const tomate=(x,y,r=3,c='#d8604a')=>{EB(x-r,y-r,r*2,r*2,so(c,.25));EB(x-r,y-r,r*2-1,r*2-1,c);P(x-r+2,y-r+1,lt(c,.6));R(x-1,y-r-1,3,1,PL)};
const abeja=(x,y)=>{R(x-2,y-1,4,3,'#f0c040');P(x-1,y-1,SO);P(x-1,y+1,SO);P(x+1,y,SO);R(x-1,y-3,2,2,'#e8f8ff')};
ORB.esc.huerto={w:420,perfil:[[146,28,48,4]],
fondo(w){const Y=-28,F='#4c5866';
 const cima=x=>-116-26*clamp((x-128)/50,0,1)-2*sin(x*.13)-1.5*sin(x*.05+1);roca(0,w,cima,x=>x<156?-100:-122,1);
 for(const x of [24,58,92]){const y=cima(x);R(x,y-9,2,10,L1);pg(L4,x-9,y-6,x+7,y-17,x+10,y-15,x-6,y-3);pg('#bfe4f0',x-9,y-7,x+7,y-18,x+9,y-16,x-7,y-4);pg(BL,x-4,y-9,x+1,y-13,x+3,y-12,x-2,y-7)}
 pared(0,-102,156,104,F,32,26);pared(150,-124,w-150,126,F,32,26);losa(0,-104,156,8);losa(150,-126,w-150,8);R(0,-20,146,22,'#39434f');R(0,-20,146,1,'#7a8896');R(194,Y-20,w-194,22,'#39434f');R(194,Y-20,w-194,1,'#7a8896');for(let x=146;x<194;x++){const y=-perfilE(this,x);R(x,y-20,1,22,'#39434f');R(x,y-20,1,1,'#7a8896')}
 // dos estantes de tres pisos
 for(const x of [16,82])re(3,j=>{const y=-20-j*25;halo(x+28,y-10,36,RO,3,'12');R(x,y-20,56,17,'#ffa8c016');R(x+2,y-20,52,2,'#ffd8e4');R(x+2,y-21,52,1,L2);
  re(6,i=>{lechuga(x+6+i*9,y-3,[[PL,'#8ac860'],['#a85a78','#b86a88'],['#58a878',PL]][(j+(x>50?1:0))%3][i%2],4+(i+j)%2)});R(x,y-4,56,5,H2);R(x,y-4,56,1,HU);R(x,y+1,56,3,'#5aa8b8');re(13,i=>{P(x+3+i*4,y+1+i%3,'#e8f0d8')})});
 for(const x of [14,72,80,138]){R(x,-96,2,96,L1);R(x,-96,1,96,L3)}
 for(const y of [-20,-45,-70])tl(VI,1,72,y+2,76,y+2,76,y+20);R(74,-96,5,96,so(VI,.45));R(75,-96,2,96,'#a8e8f0');re(9,i=>{P(75+i%2,-90+i*10,BL)});
 R(30,-14,28,14,'#c86a4a');R(30,-14,28,2,'#f0a080');EB(37,-12,12,11,L5);EB(38,-11,10,9,VI);R(33,-9,3,2,PL);R(33,-5,3,2,RJ);
 for(let i=0;i<8;i++){const x=150+i*7,y=-perfilE(this,x)-2;R(x,-118,1,y+118,'#8a98a4');for(let j=0;j<11;j++){const q=y-8-j*9-hs(i,j)*4;if(q<-116)break;R(x+(j%2?1:-3),q,3,2,j%3?PL:P2);P(x+(j%2?2:-2),q-1,lt(PL,.3));if(hs(j,i)>.72)R(x+1,q+2,1,6,'#a8d878')}}
 for(const [x,y,c] of [[160,-56,NA],[180,-74,'#e8b850']]){L(x-9,-118,x-7,y-4,HU,1);L(x+9,-118,x+7,y-4,HU,1);EB(x-7,y-9,14,11,so(c,.2));EB(x-7,y-9,13,10,c);for(const a of [-4,0,3])R(x+a,y-8,1,8,so(c,.25));R(x-1,y-11,2,3,P2);pg(HU,x-8,y-3,x+8,y-3,x+4,y+4,x-4,y+4);re(4,i=>{P(x-5+i*3,y,L1)})}
 // el tomatal
 for(const x of [206,350]){R(x,-118,2,118+Y,L1);R(x,-118,1,118+Y,L3)}for(const y of [Y-74,Y-62])R(206,y,146,1,L3);
 re(5,i=>{const x=214+i*28;R(x,-116,22,2,'#ffd8e4');R(x-1,-117,24,1,L2);pg('#ffa8c012',x,-114,x+22,-114,x+32,Y,x-10,Y)});
 for(const [a,b] of [[-2,'#5a7a4a'],[1,'#7a9a5a'],[3,'#4a6a44']])tl(b,2,262+a,Y-10,258+a*2,Y-26,265-a,Y-44,262+a*2,Y-64);tl('#7a9a5a',2,262,Y-50,240,Y-66,212,Y-68);tl('#7a9a5a',2,264,Y-54,290,Y-68,342,Y-68);
 re(10,i=>{hojas(214+i*14.4,Y-69+sin(i*1.7)*4,14,34)});hojas(262,Y-60,12,20);
 for(let i=0;i<19;i++){const x=212+i*7.3,l=8+hs(i,12)*17;if(abs(x-262)<7)continue;R(x,Y-62,1,l,P2);tomate(x,Y-61+l,3+(i%3===0?1:0),i%5===1?'#e8a848':i%7===3?'#8ab860':'#c85a48');if(i%4===2)tomate(x+4,Y-65+l,3,'#c85a48')}
 pg(L4,246,Y-12,280,Y-12,276,Y,250,Y);pg(H2,246,Y-12,274,Y-12,271,Y,250,Y);R(244,Y-14,38,3,HU);R(248,Y-14,30,1,'#6a4a3a');R(256,Y-8,13,5,PL);R(258,Y-6,9,1,HU);
 // la caja de las abejas
 for(const [c,k] of [['#dff4f8',6],['#7a98a4',4]]){tl(c,k,384,Y-52,384,Y-84,336,Y-84,336,Y-72);tl(c,k,384,Y-84,300,Y-84,300,Y-74);tl(c,k,300,Y-84,226,Y-84,226,Y-74)}for(const x of [226,300,336])EB(x-4,Y-77,8,6,'#dff4f8');
 for(const x of [250,276,318,360])R(x,Y-92,2,6,L1);
 halo(384,Y-32,30,'#ffc050',3,'18');R(362,Y-54,44,40,H2);R(362,Y-54,44,2,HU);R(365,Y-50,38,30,'#6a4428');re(3,i=>{const x=367+i*12;R(x,Y-48,10,26,'#d89838');re(4,a=>{re(8,b=>{R(x+1+a*2+b%2,Y-47+b*3,1,2,(a+b+i)%4?'#f4c860':'#a86828')})})});R(365,Y-50,8,30,'#ffffff18');re(7,i=>{abeja(369+hs(i,4)*30,Y-46+hs(i,6)*22)});R(362,Y-20,44,6,HU);R(366,Y-14,4,14,L4);R(398,Y-14,4,14,L4);cartel(NT('MIEL','HONEY','MEL'),384,Y-20,'#a8642c',HU);
 re(3,i=>{R(373+i*8,Y-6,6,6,'#e8a838');R(373+i*8,Y-6,6,1,'#ffe0a0');R(373+i*8,Y-7,6,1,HU)});R(370,Y,30,1,L4);
 velo(290,Y-52,52,52,'#39434f');costilla(0,-104,2);costilla(w-12,-126,Y+2);
},
piso(w,h){piso(w,h,'#a4b0a8',h=>{
 // los peces abonan el agua
 const pec=(x,n)=>{R(x-3,15,n+6,50,L4);R(x-3,15,n+6,2,L1);GRAD(x,19,n,42,['#3f98a8','#2f7488','#255468'],6);R(x,21,n,1,'#c8f4f4');R(x,22,n,1,'#6ac4cc');re(n/9,i=>{const q=x+4+hs(i,x)*(n-8),l=6+hs(i,2)*16;for(let j=0;j<l;j+=2)R(q+(j>>1)%2,59-j,2,2,j%4?'#4a9a6a':'#3a7a5c')});re(n/6,i=>{EB(x+i*6+hs(i,3)*3,57+hs(i,8)*2,6,5,i%3?'#8a7a74':'#b0a090')});for(let q=x+44;q<x+n-8;q+=46){R(q,18,3,44,L4);R(q,18,1,44,L1)}R(x-3,61,n+6,4,H2);R(x-3,61,n+6,1,HU)};
 pec(14,122);pec(204,200);
 for(const [y,c] of [[26,PL],[37,VI],[48,PL]]){tubo(c,5,140,y,200,y);for(const x of [146,196])R(x,y-4,4,8,L3)}
 for(const [a,n] of [[16,118],[206,196]]){R(a-3,77,n+6,24,L1);R(a-3,77,n+6,2,L3);R(a,80,n,21,'#1e2c3c');R(a,80,n,2,'#8ccadc');for(let i=0;i<n;i+=9)R(a+i+2,82,2,2+hs(i,a)*4,'#d8f4fa');R(a-3,100,n+6,3,HU)} // el banco de semillas, bajo cero
 re(6,i=>{const x=[20,76,212,260,308,356][i],n=i<2?5:4,y=87;re(n,k=>{R(x+k*10,y,8,12,['#c8a070','#b88a60'][k%2]);R(x+k*10,y,8,2,'#e8c898');R(x+k*10+2,y+5,4,4,[PL,NA,RJ,AL][(k+i)%4])})})})},
vivo(w,t){const Y=-28,q=fl(t*2.4)%2;
 re(7,i=>{const a=i<3,x0=a?22:212,n=a?104:180,v=(t*(5+i%3*2)+i*61)%(n*2),iz=v>n,x=x0+(iz?2*n-v:v),y=(a?0:Y)+30+(i*7)%22+sin(t+i)*2;const pz=z=>memo('pez'+i%3+z,()=>draw(14,9,()=>{if(z){g.translate(14,0);g.scale(-1,1)}const c=['#f0a060','#e8e0d0','#d87868'][i%3];pg(so(c,.2),4,4,0,1,0,8);EB(2,1,11,7,c);EB(4,1,7,3,lt(c,.3));P(10,3,INK);R(6,5,2,1,so(c,.3))}));pz(!iz);D(pz(iz),x-7,y)});
 // las abejas por el caño
 re(8,i=>{const u=(t*.07+i/8)%1,s=u*190;D(memo('ab'+i%2,()=>draw(7,6,()=>{abeja(3,3);if(i%2)R(2,5,2,1,'#ffe890')})),(s<32?384:384-(s-32))-3,(s<32?Y-54-s:Y-85)-3)});
 // la cosechadora en su elevador
 const b=rd(3*sin(t*.8));pon('ele',226,Y,30,22,()=>{re(3,i=>{L(-10,-2-i*5,10,-7-i*5,L1,1);L(10,-2-i*5,-10,-7-i*5,L3,1)});R(-12,-3,24,3,L4)});
 pon('cos'+q,226,Y-17+b,36,38,()=>{R(-13,-3,26,3,NA);R(-13,-3,26,1,'#ffc890');R(-13,-12,1,9,H2);R(12,-12,1,9,H2);trip(0,-3,{t:TQ,p:SKINS[3],largo:1,pelo:'#2c2434',br:[[4,-7-q],[6,-9+q]]});R(-11,-9,7,6,'#c89060');tomate(-8,-9,2)});
 pon('rie'+q,66,0,40,30,()=>{trip(0,0,{t:'#d88a4a',p:SKINS[0],gorro:'#e8d8a0',d:1,br:[[4,3],[7,1]]});R(8,-13,7,7,VI);R(8,-13,7,1,'#d8f8ff');L(14,-10,18,-13,VI,1);re(3,i=>{P(18+i%2,-11+i*4+q*2,'#c8f4ff')})});
 pon('api'+q,352,Y,32,32,()=>{trip(0,0,{casco:2,d:1,br:[[5,-1-q],[8,0]]});R(9,-15,5,5,L3);R(9,-15,5,1,HU);re(3,i=>{EB(8+i*2-q,-21-i*3,4+i,3,'#e8ecf060')})});
 pon('gat'+q,124,0,30,24,()=>{michi(0,0,{c:3,sit:1,t:PL,d:-1,br:[[-7,9+q],[-6,12]]});tomate(-9,-6+q,3)});
 re(4,i=>{const u=(t*.16+i*.25)%1;R(238+i*13+sin(t+i)*3,Y-58+u*52,2,1,PL)});
},
piezas:[{x:290,f:()=>S(52,54,()=>{ // mesa de plantines y cajón de cosecha
 R(0,24,52,5,'#3a9ad8');R(0,24,52,1,CREAM);R(0,25,52,1,'#9adcff');R(0,28,52,1,'#1c4a80');R(2,29,4,25,'#3a7ab0');R(46,29,4,25,'#2a5a90');R(6,29,40,2,'#1c3a60');
 re(3,i=>{const x=9+i*12;pg('#e87a4a',x,43,x+10,43,x+8,51,x+2,51);R(x-1,42,12,2,'#ffa87a');lechuga(x+5,42,['#7ade5a','#ff8ab0','#7ade5a'][i],5)});R(3,51,46,3,'#3a9ad8');R(3,51,46,1,'#9adcff');
 R(18,4,32,20,'#e8a850');re(3,j=>{R(18,5+j*7,32,5,'#f0b860');R(18,5+j*7,32,1,'#ffe0a0');R(18,10+j*7,32,2,'#8a5030')});for(const x of [18,47])R(x,3,3,21,'#c88838');R(16,0,36,4,'#ffc870');R(16,0,36,1,CREAM);EB(29,9,11,11,'#e8483a');EB(31,10,4,3,'#ffa090');R(32,7,5,2,'#5ab84a')}),pl:[[0,52,30],[16,52,54]]}],
obst:[
 {b:'cp',x:46,hb:[15,12],f:i=>S(24,i?25:15,(w,h)=>{ // barrera de luz: dos postes con cohetitos. Abajo tapa el paso; arriba, prende el empuje y se pasa agachado
  const y=i?1:1,n=i?17:13;re(3,k=>{const q=y+3+k*(i?5:4);R(5,q-1,14,3,'#ff3a5a');R(5,q,14,1,'#ffe0e4')});
  for(const x of [0,18]){R(x,y-1,6,n,CREAM);R(x+4,y-1,2,n,'#c8b8b0');R(x,y+1,6,3,'#ff8a3c');R(x,y+n-4,6,3,L4);R(x+1,y+6,3,2,i?'#6aff8a':'#ff3a5a');if(i){pg('#ffd24a',x,y+n-1,x+6,y+n-1,x+3,h);R(x+2,y+n-1,2,4,BL)}else R(x-0,h-2,6,2,GO)}})},
 {b:'rl',n:8,v:34,hb:[11,12],x:246,f:i=>memo('tom',()=>giro(7,(u,v,rr)=>{const a=abs(u),b=v+4;return v<-1&&rr<34&&(a<2||(abs(b)<2&&a<5)||abs(a-(-v-2))<1)?'#5ad84a':rr>38&&u>2?'#c82a3a':(u-3)**2+(v-3)**2<4?'#ffd0c0':'#ff4a3a'}))[i]},
 {b:'st',x:366,f:()=>S(18,14,()=>{ // regadera
  R(6,5,9,9,'#3a8aff');R(6,5,9,2,'#a0d4ff');R(12,7,3,7,'#2058c0');R(7,8,2,5,'#6ab0ff');tl('#3a8aff',2,7,12,4,9,2,5);pg('#ffd24a',0,4,3,1,5,4,2,7);P(1,3,CREAM);tl('#2058c0',2,8,5,10,1,14,1,17,5,16,10)})}
]};
/* ---------- máquinas: la turbina que da el peso. Debajo de la bobina todo se aplasta: estantes, plantas y michis ---------- */
const AM='#ffb43a',CU='#c8784a',disco=[26,25,23,20,17,15,15,17,20];
ORB.esc.maquinas={w:420,perfil:[[112,-30,50,5]],grav:[[172,150,2]],
fondo(w){const Y=30,F='#5a5660';
 const cima=x=>-108-10*sin(PI*clamp((x-120)/280,0,1))-2*sin(x*.09)-1.5*sin(x*.04+2);roca(0,w,cima,()=>-98,1);
 re(5,i=>{const x=196+i*24,y=cima(x+8)+1;R(x+8,y-5,2,6,L4);R(x,y-20,18,15,'#7a3a34');re(4,j=>{R(x+1+j*4,y-19,3,13,j%2?'#d86a44':NA)});R(x,y-20,18,1,'#ffd0a0')});
 pared(0,-94,118,96,'#7a7272',30,24);pared(112,-94,w-112,126,F,36,30);losa(0,-102,w,9);R(0,-22,112,24,'#4c4854');R(0,-22,112,1,'#a89e98');
 for(let x=112;x<w;x++){const y=-perfilE(this,x);R(x,y-20,1,22,'#403c48');R(x,y-20,1,1,'#8a8488')}
 // la ladrillera
 pg(L2,14,-92,46,-92,36,-70,24,-70);pg(L1,14,-92,24,-92,27,-70,24,-70);re(16,i=>{R(17+hs(i,1)*25,-92+hs(i,2)*4,3,2,i%2?L3:L1)});R(26,-70,8,12,L4);R(26,-70,3,12,L1);R(12,-93,36,2,NA);
 for(const x of [40,76]){R(x,-66,5,56,H2);R(x,-66,2,56,HU);R(x+23,-66,5,56,so(H2,.25));R(x-3,-72,34,9,NA);R(x-3,-72,34,2,'#ffc890');R(x-3,-65,34,2,N2);R(x+9,-88,10,16,L2);R(x+9,-88,3,16,L3);tl(RJ,2,x+14,-88,x+14,-94);reloj(x+14,-67,5,1.2)}
 R(8,-12,104,6,L4);R(8,-12,104,1,L1);R(8,-7,104,1,L5);for(let x=10;x<110;x+=8){EB(x,-12,6,6,L2);P(x+2,-10,L3)}for(const x of [14,58,102]){R(x,-6,4,6,L4);R(x-2,-1,8,1,L1)}
 for(const [y,c,k] of [[-78,'#7e94a0',7],[-66,CU,6],[-55,'#6a8a7a',6]]){tubo(c,k,112,y,128,y,150,y+22,186,y+22);R(124,y-5,4,k+4,L3);R(156,y+17,4,k+4,L3)}for(let x=116;x<166;x+=12){const y=-perfilE(this,x);R(x,y-15,2,15,L1)}tl(NA,2,114,-15,164,14);
 // la turbina abierta
 for(const x of [198,284]){pg(L4,x,-94,x+16,-94,x+12,-80,x+4,-80);R(x+6,-94,3,14,L1);for(const a of [2,12])P(x+a,-92,L3)}
 halo(246,-50,58,AM,3,'12');
 {const cx=246,cy=-60;pg('#2c2834',178,cy-24,210,cy-28,318,cy-20,330,cy-23,330,cy+23,318,cy+20,210,cy+28,178,cy+24);
  for(const s of [-1,1]){for(let x=176;x<332;x++){const r=x<206?31-(206-x)*.12:x<300?31-(x-206)*.105:21+(x-300)*.2;const y=cy+s*r;R(x,s<0?y-1:y-5,1,7,s<0?H2:so(H2,.34));R(x,s<0?y-1:y-5,1,2,s<0?HU:H2);if(x%12===0)P(x,s<0?y+3:y-2,L4);if(x>226&&x<232||x>288&&x<294)R(x,s<0?y-1:y-5,1,7,s<0?NA:N2)}}
  EB(168,cy-33,16,66,so(H2,.3));EB(168,cy-33,14,65,HU);EB(171,cy-28,11,55,'#2c2834');R(324,cy-25,8,50,H2);R(324,cy-25,3,50,HU);R(332,cy-20,14,40,L2);R(332,cy-20,14,3,L3);R(332,cy+14,14,6,L4);re(4,i=>{R(334,cy-14+i*8,10,3,'#2c2834')})}
 // la bobina
 for(const x of [186,300]){R(x,-34,8,12,L4);R(x,-34,2,12,L1)}R(172,-26,150,13,so(CU,.45));for(let x=172;x<322;x+=5){R(x,-26,4,13,CU);R(x,-26,1,13,lt(CU,.45));R(x+3,-24,1,11,so(CU,.35))}R(170,-28,154,3,H2);R(170,-28,154,1,HU);R(170,-14,154,3,L4);R(176,-12,142,2,AM);
 cartel(NT('PESA DOBLE','DOUBLE WEIGHT','PESO DUPLO'),248,-6,'#6a3a2c','#ffe0a0');
 re(56,x=>{const s=12*sin(PI*x/55),y=8+s;R(180+x,y,1,3,'#b88858');R(180+x,y,1,1,'#e8b888');if(x%9===4){const c=[RJ,VI,PL,AL,H2,NA][fl(x/9)];R(178+x,y-4,7,4,c);R(178+x,y-4,7,1,lt(c,.4));R(180+x,y-5,3,1,L3)}});for(const x of [180,234])R(x,4,2,14,L4);
 R(302,18,12,3,'#c86a4a');pg('#a85238',303,21,313,21,311,Y,305,Y);tl(P2,2,308,17,305,12,299,14,297,24);tl(PL,2,308,17,312,13,317,17,318,26);tl(P2,2,308,17,307,14,303,17,302,23);for(const [x,y] of [[295,24],[316,25],[300,22]])EB(x,y,5,3,PL);
 for(const [x,n] of [[196,9],[262,11],[288,7]]){tl('#2e2a36',1,x,Y-1,x+n*.4,Y-3,x+n,Y-2);R(x-3,Y-1,n+6,1,'#2e2a36')}
 campo(172,150,Y,()=>-12,AM);
 // tablero de caños y válvulas
 for(const [x,c] of [[352,'#7e94a0'],[364,CU],[376,'#6a8a7a'],[388,NA]]){tubo(c,7,x,-92,x,8);for(const y of [-70,-34,-4])R(x-5,y,9,3,L3)}for(const [x,y] of [[364,-52],[388,-20]]){EB(x-7,y-7,13,13,RJ);EB(x-4,y-4,7,7,so(CU,.3));R(x-6,y-1,11,1,'#f0a090');R(x-1,y-6,1,11,'#f0a090');EB(x-2,y-2,3,3,HU)}reloj(376,-54,8,.4);reloj(353,-18,6,2);lamp(372,-94,20,FO,40);
 velo(346,Y-34,58,34,'#403c48');costilla(0,-102,2);costilla(w-12,-102,Y+2);
},
piso(w,h){piso(w,h,'#a49e9e',h=>{
 // los resortes que aguantan
 R(8,15,w-16,42,'#25232f');const hun=x=>x>160&&x<334?sin(PI*(x-160)/174):0;
 for(let x=18;x<w-14;x+=24){const p=x>168&&x<320,d=p?15:0;R(x-9,15+d,20,4,p?AM:H2);R(x-9,15+d,20,1,p?'#ffe0a0':HU);if(p)R(x-5,15,12,d,L2),R(x-5,15,3,d,L1);const a=19+d,n=p?6:7,k=(53-a)/n;re(n,i=>{const y=a+i*k;L(x-7,y+k-1,x+7,y,so(p?AM:L3,.45),1);L(x-7,y,x+7,y+k-1,p?NA:L3,2)})}
 R(8,53,w-16,5,H2);R(8,53,w-16,1,HU);
 re(7,j=>{for(let x=8;x<w-8;x++){const y=66+j*13+hun(x)*(15-j*1.6)+1.5*sin(x*.07+j);R(x,y,1,3+j%2*2,['#7c7a86','#4a4858','#86707a'][j%3]);if(hs(x,j)>.8)P(x,y+1,L1)}
 {const y=94;pg(L3,238,y,247,y-7,256,y);pg('#d8f4fa',241,y,247,y-5,250,y);pg(L1,238,y,256,y,247,y+8)}})});campoPiso(172,150,AM,0)},
vivo(w,t){const Y=30,q=fl(t*2.2)%2,n=fl(t*12)%4;
 // discos con paletas
 pon('tur'+n,252,-32,156,56,()=>{R(-76,-30,150,5,'#a87838');R(-76,-30,150,2,'#f0c880');EB(-84,-36,18,17,'#c8c0b8');EB(-83,-35,10,9,HU);disco.forEach((r,i)=>{const x=-62+i*15,m=i%2?-1:1;R(x,-28-r,8,r*2,i<5?'#5a7080':'#a85a34');for(let y=-r;y<r;y++){const k=((y*(1.2-abs(y)/r*.35)+m*n*1.5+60)%6+6)%6;if(k<2)R(x,-28+y,8,1,i<5?'#c8e0e8':'#ffc070');else if(k<3)R(x,-28+y,8,1,i<5?'#8aa4b0':'#e08a48')}R(x,-28-r,1,r*2,'#ffffff50');R(x+7,-28-r,1,r*2,'#1c1c2c60');R(x-1,-28-r,10,1,H2);R(x-1,-28+r,10,1,L4)})});
 // ondas de peso que bajan
 re(3,i=>{const u=(t*.7+i/3)%1,m=rd(70-u*22);R(247-m,-10+u*38,m*2,1,'#ffd88a'+(u>.7?'50':'90'))});flechas(174,146,Y,38,'#ffe0a0',t,0,.8);
 // las prensas
 [54,90].forEach((x,i)=>{const u=(t*.8+i*.5)%1,d=u<.2?u/.2:u<.4?1:u<.7?1-(u-.4)/.3:0;pon('pre',x,-22+rd(d*4)-(1-d)*22,20,40,()=>{R(-3,-40,7,34,L3);R(-3,-40,2,34,HU);R(-9,-8,19,8,L4);R(-9,-8,19,2,L1);franjas(-9,-3,19,3)})});
 re(4,i=>{const x=12+((t*12+i*26)%98);D(memo('lad'+(x>54?1:0),()=>draw(12,8,()=>{if(x>54){R(0,0,12,8,'#a8a4ac');R(0,0,12,2,HU);R(3,3,6,2,L2)}else re(9,k=>{EB(k*1.1,3-hs(k,2)*2+abs(k-4)*.4,4,6,k%2?L1:L2)})})),x-6,-20)});
 pon('ope'+q,20,0,26,30,()=>{trip(0,0,{t:'#c86a3a',p:SKINS[4],d:1,gorro:NA,br:[[5,-2+q*2],[7,1-q]]});R(7,-10,6,10,L4);R(7,-10,6,2,L1);P(8,-7,q?PL:RJ);P(10,-7,AM)});
 // el forzudo que apenas levanta
 pon('for'+q,262,Y,40,26,()=>{trip(0,1+q,{t:TQ,p:'#e89878',d:-1,br:[[-7,-5+q],[-4,-6+q]]});R(-5,-20+q,10,2,RJ);R(-16,-17+q*2,12,2,L3);EB(-20,-19+q*2,6,6,HU);if(q){P(7,-20,'#a8e8f8');P(-8,-23,'#a8e8f8')}});
 pon('alf'+q,286,Y,34,10,()=>{const c=CP[0],s=so(c,.3);EB(-14,-5+q,26,6,c);R(-14,-2,26,2,c);R(-2,-5+q,2,2,s);R(3,-5+q,2,2,s);R(8,-2,7,2,s);pg(c,-15,-4,-14,-8+q,-10,-5);pg(c,-9,-5,-5,-8+q,-4,-4);R(-13,-3,2,1,INK);R(-8,-3,2,1,INK);P(-10,-2,'#d06a6a');for(const x of [-16,-2,6])R(x,-1,4,1,lt(c,.45))});
 pon('val'+q,331,Y,30,30,()=>{michi(0,0,{c:4,t:'#5a86b0',d:-1,br:[[-9,8-q*2],[-8,12]]});R(-13,-13-q*2,4,2,RJ);L(-12,-11-q*2,-14,-6-q*2,RJ,2);});
 if(q)for(const [x,y] of [[378,-70],[380,-73],[383,-75]])EB(x,y,4,3,'#e8ecf070');
},
piezas:[{x:344,abajo:1,f:()=>S(62,34,()=>{ // caño puente: se corre por arriba y queda lugar para pasar por abajo
 const c='#28b0c8';for(const x of [2,50]){R(x,4,10,30,c);R(x,4,3,30,'#a0f0f4');R(x+8,4,2,30,'#1a6a8a');for(const y of [13,29]){R(x-2,y,14,5,'#ffb43a');R(x-2,y,14,1,'#fff0b0');R(x-2,y+4,14,1,'#a85a20')}}
 R(0,0,62,6,c);R(0,0,62,1,CREAM);R(0,1,62,1,'#a0f0f4');R(0,5,62,1,'#1a6a8a');re(5,i=>{pg('#ffb43a',14+i*8,2,18+i*8,2,16+i*8,5,12+i*8,5)});EB(52,19,7,7,'#ff4a3a');R(54,21,3,3,CREAM)}),pl:[[0,62,34]]}],
obst:[
 {b:'st',x:128,f:()=>S(15,15,()=>{ // pesa de dos toneladas
  EB(4,0,7,7,'#8a58e0');EB(6,2,3,3,'#2c2040');pg('#8a58e0',3,4,12,4,15,15,0,15);pg('#c0a0ff',3,4,6,4,3,14,1,14);pg('#5a30a8',11,4,12,4,15,15,12,15);R(3,5,9,1,'#d8c4ff');txt('2T',8,8,BL,1,.5)})},
 {b:'rl',n:8,v:36,hb:[11,12],x:196,f:i=>memo('tue',()=>giro(7,(u,v,rr)=>{const m=max(abs(u),abs(u*.5+v*.866),abs(u*.5-v*.866));return m>6.6||rr<7?null:rr<14?'#1f7a5a':u>3&&abs(v)<3?CREAM:m>5.2?'#1fa878':'#3ae0a0'}))[i]},
 {b:'hg',x:330,y:[7,7],hb:[15,10],f:()=>S(20,42,()=>{ // imán de la grúa, con un tornillo pegado
  re(18,y=>{R(9-(y%4&&y%4<3?1:0),y,y%4&&y%4<3?3:1,1,'#d8d4e0')});R(5,17,10,4,'#ffd24a');R(5,17,10,1,'#fff4c0');EB(0,20,20,18,'#ff3a4a');R(0,28,20,8,'#ff3a4a');EB(2,21,8,6,'#ff9a90');EB(6,27,8,8,'#7a1a38');R(6,31,8,7,'#7a1a38');borra(()=>R(6,31,8,11,'#000'));R(0,35,6,6,'#f4f4ff');R(14,35,6,6,'#f4f4ff');R(4,35,2,6,'#a8a8c0');R(18,35,2,6,'#a8a8c0')})}
]};
}


/* La base lunar, segunda mitad: lejos (el cañón, la llanura y la Tierra que sale), taller, dormis, crater, hangar (final) y cola. */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+2.3)*43758.5453;return q-fl(q)};
const V=(k,w,h,f,x,y)=>D(memo(k,()=>draw(w,h,f)),x,y); // pose horneada
const EQ=(x,y,d,c)=>EB(x,y,d,d,c),NT=(...a)=>words280(...a);
const L1='#8c8a94',L2='#5c5a68',L3='#c8c6cc',L4='#eceaf0',L0='#36344a',NG='#1c1c2c',CI='#0b0b16',HU='#ece6d8',NA='#f08a3c',VI='#6ad8e8',VE='#6ab85a',AM='#ffcf5a',RJ='#e0564a',AZ='#3f78c0',CE='#8fe4f6',MT='#a8a4b0';
const K0='#ffffff',K1='#fffdf4',K2='#ffcf42',K3='#fff4d8',K4='#a8583c',K5='#e8e4ec',K6='#ffc08a',K7='#ffe0a0',K8='#d8d4dc',K9='#c8603f',Ka='#1c2a3c',Kb='#3a3048',Kc='#2c2434',Kd='#c8703c',Ke='#4a3440',Kf='#4f7f96',Kg='#6f6a7c',Kh='#d8a23c',Ki='#bfeaff',Kj='#ffe94d',Kk='#e8e8f4',Kl='#c8683c',Km='#e8344a',Kn='#3a92dc',Ko='#56546a',Kp='#4a485a',Kq='#4a485c',Kr='#ffb860',Ks='#77758a',Kt='#fff0b8',Ku='#7ab8cc',Kv='#a8482c',Kw='#5f8fa8',Kx='#f0a080',Ky='#a86a44',Kz='#ff5a4a',Q0='#b87ad0',Q1='#5aa8cc',Q2='#c8a070'; // colores que se repiten
const N=(x,y,w,c)=>R(x,y,w,1,c); // filo de un píxel
const os=(c,k=.25)=>mix(c,NG,k),cl=(c,k=.25)=>mix(c,K1,k);
const hueco=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='destination-out';f();g.globalCompositeOperation=q}; // ventana de verdad: se ve lejos
const halo=(x,y,r,c=K6,a='1a')=>{for(const k of [1,.68,.4])EQ(x-r*k,y-r*k,r*k*2,c+a)};

/* ---------- lejos: el cañón donde está la base, la llanura gris y la Tierra, que con av sale entera ---------- */
const SUR=[-80,8,-72,12,-60,10,-50,0,-35,-6,-39,-17,-48,-27,-57,-37,-65,-42,-69,-54,-75,-50,-72,-30,-71,-18,-81,-6],NOR=[-168,66,-125,50,-118,33,-105,20,-90,14,-83,8,-77,8,-85,16,-88,21,-97,22,-95,29,-82,29,-80,25,-80,32,-70,42,-55,50,-65,60,-95,72,-130,70],AFR=[-17,15,-10,30,0,36,30,31,45,11,51,11,40,-5,35,-25,20,-35,12,-15,9,4,-8,5];
const en=(p,x,y)=>{let r=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)if((p[i+1]>y)!==(p[j+1]>y)&&x<(p[j]-p[i])*(y-p[i+1])/(p[j+1]-p[i+1])+p[i])r=!r;return r};
const tierra=r=>draw(r*2+1,r*2+1,()=>EQ(0,0,r*2+1,(i,j)=>{const x=(i-r)/r,y=(r-j)/r,z=sqrt(max(0,1-x*x-y*y)),b=-.2,Y=y*cos(b)+z*sin(b),Z=z*cos(b)-y*sin(b),la=Math.asin(clamp(Y,-1,1))*57.3,lo=Math.atan2(x,Z)*57.3-52;
  let c=z<.42?'#2a66b8':'#2f7fd0';if(la>-30&&la<26&&z>.5)c=Kn;
  if(la<-68||la>78)c=L4;else if(en(SUR,lo,la))c=lo<-69&&la<6?'#b08a5a':la<-33?Q2:la>-14?'#3f9a52':VE;else if(en(NOR,lo,la))c=la>58?L3:la<34&&lo<-97?Q2:'#5fa055';else if(en(AFR,lo,la))c=la>14?'#e0bc74':la<-18?'#c0a058':'#56a04e';
  const q=sin(la*.13+sin(lo*.07)*2.4)+sin(lo*.09-la*.05+1)*.8+sin(lo*.23+la*.31)*.4;if(q>1.5||(la>-62&&la<-46&&sin(lo*.12+la*.4)>.2))c=mix(c,K0,q>1.7?.9:.55);
  const l=-x*.72+y*.3+z*.62;return l<-.12?mix(c,'#0a1230',.9):l<.06?mix(c,'#0a1838',.68):l<.24?mix(c,'#123058',.34):l>.86?mix(c,K0,.14):c}));
// cráter visto de costado: la luz entra por la izquierda, así que brilla la pared derecha
const crat=(x,y,w,c,k=.34)=>{const h=max(2,rd(w*k));EB(x-w/2-1,y-h/2-1,w+2,h+2,cl(c,.38));EB(x-w/2,y-h/2,w,h,os(c,.62));if(w>5){EB(x-w*.16,y-h*.3,w*.62,h*.74,os(c,.18));EB(x-w*.02,y-h*.22,w*.44,h*.54,cl(c,.14))}if(w>9)N(x-w*.3,y+h/2,w*.6,os(c,.3))};
const cerro=(x,y,w,h,c)=>EB(x-w/2,y-h,w,h*2,(i,j)=>{if(j>h)return null;const u=i/w-.5,v=1-j/h,s=u*1.5+(1-v)*.18+.09*sin(j*.5+x)+.06*sin(i*.7+j*.3);return s>.3?os(c,.78):s>.14?os(c,.5):s>-.12?c:s>-.42?cl(c,.2):cl(c,.36)});
const PL=640,sierra=()=>draw(PL,64,()=>{const e=H>W?1:.52;const l=[[40,150,30],[150,120,46],[250,170,26],[330,110,38],[420,190,50],[540,130,30],[610,120,40]];
  for(const [k,c] of [[0,Kq],[1,Kg]])for(const d of [-PL,0,PL])l.forEach(([x,w,h],i)=>{const X=x+d+k*52,hh=(k?h*.62:h)*e;cerro(X,64,w,hh,c);if(k)crat(X-w*.16,64-hh*.52,9+i%3*4,c,.5);else crat(X-w*.2,64-hh*.7,7,c,.6)})});
// llanura: cráteres que crecen con la cercanía, el campo de paneles, el radiotelescopio, cúpulas y el camino de balizas
const llano=()=>draw(PL,112,()=>{for(let y=0;y<112;y++)N(0,y,PL,mix(Ks,MT,min(1,fl(y/7)*7/80)));
  for(let x=0;x<PL;x++){const n=hs(fl(x/7),12)*3+hs(fl(x/3),13)*2;R(x,0,1,n,Kg);P(x,n,MT)}
  for(let i=0;i<150;i++){const y=6+hs(i,1)**1.4*104,x=hs(i,2)*PL;for(const d of [-PL,0]){N(x+d,y,4+y*.3*hs(i,3),i%2?'#b8b5be':Kg)}}
  for(let i=0;i<46;i++){const y=4+(i/46)**1.5*100,x=hs(i,5)*PL,w=5+y*.34*(.5+hs(i,6));for(const d of [-PL,0,PL])crat(x+d,y,w,mix(Ks,MT,y/110),.3)}
  for(let i=0;i<70;i++){const y=8+hs(i,8)*100,x=hs(i,9)*PL,s=1+rd(y/45);R(x,y-s,s+1,s,L4);R(x+s,y-s,s,s,L2);N(x+s*2,y,s*3,Ko)}
  // camino con balizas
  for(let x=0;x<PL;x++){const y=30+5*sin(x*PI/160)+3*sin(x*PI/64);R(x,y,1,3,L2);P(x,y+3,'#b8b5be');if(x%20===0){R(x,y-3,1,3,L4);P(x,y-4,NA)}}
  // radiotelescopio en su reticulado
  const rx=120,ry=40;R(rx-9,ry-2,20,3,L4);for(const a of [-8,8])L(rx+a,ry,rx,ry-13,K8);L(rx-6,ry-5,rx+5,ry-7,L3);N(rx+2,ry,26,Kp);EB(rx-14,ry-32,26,20,L2);EB(rx-14,ry-33,24,18,HU);EB(rx-10,ry-31,18,13,L3);EB(rx-7,ry-29,13,9,L4);L(rx-3,ry-25,rx-15,ry-31,L4);R(rx-17,ry-33,3,3,NA);
  // campo de paneles solares, todos mirando al sol
  for(let j=0;j<3;j++)for(let i=0;i<5;i++){const x=226+i*15+j*5,y=18+j*8;R(x+5,y,1,4,L4);pg('#24407c',x,y-1,x+10,y-1,x+12,y-7,x+2,y-7);N(x+2,y-7,10,CE);N(x+1,y-4,10,'#5a86c8');N(x+7,y+3,8,L2)}
  // las cúpulas: huerto, plaza y pileta, con módulos y túneles
  const cu=(x,y,r,c)=>{R(x+r,y-1,r*.9,2,Kp);EB(x-r,y-r,r*2,r*2,(i,j)=>j>r?null:i<r*.5?Ki:i>r*1.5?'#3a6a80':Ku);EB(x-r*.6,y-r*.5,r*1.2,r,(i,j)=>j>r*.5?null:(i+j)%3?c:cl(c,.4));R(x-r-1,y-1,r*2+2,3,HU);N(x-r-1,y+1,r*2+2,L2);L(x,y-r,x,y-1,L4)};
  R(352,20,86,5,HU);N(352,24,86,L2);for(let i=0;i<9;i++)R(356+i*9,21,4,2,AM);cu(372,20,13,VE);cu(404,20,17,'#e8b060');cu(432,20,10,'#4aa0e0');R(346,8,2,17,L4);P(346,7,RJ);R(442,4,1,20,L4);N(439,8,7,L4);P(442,3,RJ);
  // módulos sueltos y un cohete carguero
  for(const [x,y,w] of [[500,34,30],[540,40,22],[30,42,34]]){R(x+3,y+2,w+6,2,Ko);R(x,y-8,w,10,HU);R(x,y-8,w,2,K1);R(x,y,w,2,os(HU,.35));R(x+w-3,y-8,3,10,NA);for(let i=4;i<w-6;i+=7)R(x+i,y-5,3,3,AM);R(x+2,y+2,2,2,L2);R(x+w-5,y+2,2,2,L2)}
  R(580,8,7,22,HU);pg(NA,580,8,587,8,583.5,0);R(585,8,2,22,os(HU,.4));R(580,18,7,2,NA);pg(RJ,577,33,580,25,587,25,590,33,587,30,580,30);N(588,32,16,Ko)});
// el cañón: borde al sol, pared en sombra con gente que vive adentro
const PG2=520,grieta=()=>draw(PG2,150,()=>{const top=x=>5+rd(3*sin(x*PI/65)+2*sin(x*PI/26));
  for(let x=0;x<PG2;x++){const T=top(x),n=hs(fl(x/5),3),m=hs(fl(x/13),4);for(let y=T;y<150;y++){const d=y-T,e=(y+fl(m*9))%23;P(x,y,d<3?L4:d<6?L3:mix(mix(n>.7?L2:n<.3?L0:Kq,CI,clamp(fl(d/12)*.1,0,.72)),L1,e<1?.32:0))}}
  for(let i=0;i<9;i++){const x=i*58+14,j=(i*2+(i/3|0))%3,y=34+j*26+rd(hs(i,7)*6),w=30+rd(hs(i,8)*10);halo(x+w/2,y+6,w*.62,Kr,'14');R(x-2,y-3,w+4,17,Ks);N(x-2,y-3,w+4,L3);R(x,y-1,w,13,i%2?'#e8a860':'#d88850');R(x,y-1,w,3,K7);
    if(i%3===0){for(let k=0;k<4;k++){R(x+3+k*7,y+7,5,5,'#7a4a40');EB(x+2+k*7,y+2,7,6,k%2?'#5a9a58':VE)}}else if(i%3===1){for(const k of [7,20]){R(x+k,y+6,4,6,k>9?AZ:RJ);EQ(x+k,y+2,4,'#6a4038')}N(x+13,y+8,5,'#7a4a40')}else{R(x+4,y+4,9,8,'#6a5060');R(x+5,y+5,7,3,CE);R(x+18,y+7,10,5,'#8a5a50');EQ(x+20,y+3,4,'#6a4038')}
    R(x+w/2,y-1,1,13,Ks);R(x-4,y+13,w+8,2,L1);for(let k=-3;k<w+3;k+=5)R(x+k,y+9,1,4,MT)}
  for(const x of [60,234,408]){R(x,9,5,150,Kg);R(x,9,1,150,L3);for(let y=16;y<150;y+=18)R(x-1,y,7,2,NA)}
  for(let i=0;i<10;i++){const y=100+i*5;R(0,y,PG2,5,CI+['12','1c','26','30','3a','44','4e','58','62','6c'][i])}});
const rover=()=>draw(20,12,()=>{R(3,3,12,5,HU);R(4,1,7,3,CE);N(3,7,13,NA);for(const x of [2,8,13])EQ(x,7,4,NG);L(15,3,17,0,L4);P(17,0,RJ);N(16,5,2,AM)});
const estacion=()=>draw(48,22,()=>{for(const x of [0,31]){R(x,3,16,7,'#28488c');R(x,13,16,7,'#28488c');for(let i=0;i<16;i+=4){R(x+i,3,1,7,CE);R(x+i,13,1,7,CE)}}R(8,10,32,2,L3);R(19,6,10,11,HU);R(19,6,10,2,K1);R(19,14,10,3,os(HU,.35));R(22,9,2,2,AM);R(25,9,2,2,AM);R(23,2,2,4,NA)});
const cielo=()=>draw(W,H,()=>{R(0,0,W,H,CI);const a=H>W;for(let i=0;i<W*H/16;i++){const x=hs(i,21)*W,b=(hs(i,22)+hs(i,23)+hs(i,24)-1.5)*(a?96:58),y=(a?H*.44:H*.36)-(x-W/2)*(a?.75:.32)+b;if(y>0&&hs(i,25)>.35)P(x,y,abs(b)<7?L2:abs(b)<20?L0:Ka)} // la Vía Láctea
  for(let i=0;i<W*H/210;i++){const x=hs(i,31)*W,y=hs(i,32)*H*.86,k=i%17;P(x,y,k<9?Ks:k<15?'#b8b8d0':i%2?Kt:Ki);if(k===16){N(x-1,y,3,L3);R(x,y-1,1,3,L3);P(x,y,K0)}}
  for(const [x,y] of a?[[.16,.1],[.8,.2],[.3,.33],[.62,.05]]:[[.1,.2],[.36,.1],[.86,.12]]){N(W*x-3,H*y,7,'#8c9cc8');R(W*x,H*y-3,1,7,'#8c9cc8');R(W*x-1,H*y-1,3,3,K0)}if(a){pg('#8fe4f630',W*.7,H*.08,W,0,W,H*.025);EQ(W*.68,H*.073,5,K1);EQ(W*.14,H*.36,9,Q2);N(W*.14-4,H*.36+4,17,K7)}});
let va=0,uu=-1e9,tt=0;
ORB.lejos=(F,u,av)=>{const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t;
  const id=W+'x'+H,al=H>W,hz=F-(al?98:66),q=(k,f)=>memo(k+id,f);D(q('ci',cielo),0,0);
  const r=al?44:30,RV=q('ro',rover),T=q('ti',()=>draw(r*2+61,r*2+61,()=>{for(const [m,c] of [[30,'0c'],[18,'16'],[8,'2a'],[3,'50']])EQ(30-m,30-m,(r+m)*2+1,'#5ab4ff'+c);D(tierra(r),30,30)}));
  D(T,W*.66-r-30,hz-30-r+(r-8)-(al?168:76)*clamp(va,0,1)**.9);
  const E=q('es',estacion),m=(t*5+W*.3)%(W+80)-60;D(E,m,(al?H*.13:16)+sin(m*.02)*4);
  const capa=(k,f,P0,v,y)=>{const c=q(k,f),x0=((rd(u*v)%P0)+P0)%P0;for(let x=-x0;x<W;x+=P0)D(c,x,y);return x0};
  capa('si',sierra,PL,.05,hz-62);const o=capa('ll',llano,PL,.12,hz),X=x=>((x-o)%PL+PL)%PL;
  for(let i=0;i<2;i++){const s=(t*(i?7:10)+i*330)%PL,y=30+5*sin(s*PI/160)+3*sin(s*PI/64),x=X(s);if(x<W+30){D(RV,x-20,hz+y-9);for(let k=0;k<4;k++)N(x-24-k*4,hz+y-1-k%2-k/2,3-k/2,L4)}}
  if(sin(t*4)>0)for(const [x,y] of [[346,7],[442,3],[104,8]]){const a=X(x);R(a-1,hz+y-1,3,3,'#ff6a5a')}
  capa('gr',grieta,PG2,.35,F-14);R(0,F+136,W,H,CI)};

/* ---------- la base: módulos, gente y objetos (y = pie de cada cosa) ---------- */
// pared de paneles atornillados, con friso de color
const pared=(x,y0,y1,w,c,f=NA,s=0,pw=34)=>{R(x,y0,w,y1-y0,c);for(let i=0;i*pw<w;i++)for(let y=y0,j=0;y<y1;y+=30,j++){const X=x+i*pw,n=min(pw-1,x+w-X),h=min(29,y1-y),v=hs(i+s,j+s*3),k=v>.75?cl(c,.09):v<.25?os(c,.09):c;R(X,y,n,h,k);N(X,y,n,cl(k,.22));R(X,y,1,h,cl(k,.12));R(X+n,y,1,h,os(c,.38));N(X,y+h,n+1,os(c,.38));if(n>20&&h>16)for(const a of [2,n-4]){P(X+a,y+3,os(c,.45));P(X+a,y+h-4,os(c,.45))}if(v>.6&&v<.7&&n>20&&h>20)for(let q=0;q<4;q++)N(X+9,y+9+q*3,14,os(c,.35))}
  if(f){R(x,y1-34,w,4,f);N(x,y1-34,w,cl(f,.35));N(x,y1-30,w,os(f,.4));R(x,y1-30+1,w,29,os(c,.14)+'66')}};
// marco de compuerta: abre y cierra cada escena; queda bien al lado del vacío
const marco=(x,y0,y1,w=14,c=HU)=>{const k=os(c,.1);R(x,y0,w,y1-y0,k);R(x,y0,3,y1-y0,cl(k,.4));R(x+w-4,y0,4,y1-y0,os(k,.32));for(let y=y0+4;y<y1-10;y+=26){N(x,y,w,os(k,.35));P(x+5,y+4,os(k,.5));P(x+w-6,y+4,os(k,.5));R(x+5,y+9,4,9,os(k,.18))}
  for(const y of [y1-26,y0+12]){R(x-1,y,w+2,12,L0);for(let i=-12;i<w+2;i+=8)pg(AM,...[[i,12],[i+4,12],[i+12,0],[i+8,0]].flatMap(([a,b])=>[x-1+clamp(a,0,w+2),y+b]));N(x-1,y,w+2,Kt)}
  R(x-3,y0-6,w+6,7,k);N(x-3,y0-6,w+6,K1);R(x-3,y1-4,w+6,4,L1);N(x-3,y1-4,w+6,L3)};
const techo=(x,y,w,c=HU)=>{R(x,y,w,9,os(c,.12));R(x,y,w,2,K1);R(x,y+7,w,2,os(c,.45));for(let i=5;i<w-8;i+=17)R(x+i,y+3,9,2,os(c,.3))};
const tubo=(x0,x1,y,c,h=5)=>{R(x0,y,x1-x0,h,c);N(x0,y+1,x1-x0,cl(c,.4));N(x0,y+h-1,x1-x0,os(c,.4));for(let x=x0+8;x<x1-4;x+=38){R(x,y-1,4,h+2,cl(c,.12));N(x,y+h,4,os(c,.4))}};
const lamp=(x,y,w=20,c=Kt)=>{pg(c+'16',x-w/2,y+3,x+w/2,y+3,x+w*1.2,y+58,x-w*1.2,y+58);pg(c+'16',x-w/2,y+3,x+w/2,y+3,x+w*.8,y+40,x-w*.8,y+40);R(x-w/2-1,y,w+2,3,L2);R(x-w/2,y+2,w,2,K1)};
const cart=(s,x,y,c='#2c3a5c',f=HU,k=1)=>{const w=tw(s,k)+10,a=rd(x-w/2);R(a-1,y-1,w+2,5*k+8,L2);R(a,y,w,5*k+6,c);N(a,y,w,cl(c,.3));txt(s,x,y+3,f,k,.5);P(a+1,y+1,L3);P(a+w-2,y+1,L3)};
const PIE=['#f0c49a','#c98a5c','#8a5a40',Kt];
// vecinos, 21 px (con casco 23). o: p piel, c mameluco, k franja, pe pelo, la largo, d lado, br manos desde arriba de la cabeza, sit, casco, moch
const gen=(x,y,o={})=>{const d=o.d||1,p=PIE[o.p||0],c=o.c||HU,k=o.k||NA,T=y-(o.sit?16:21),pe=o.pe||Ke,B=o.br||[[-5,14],[5,14]],pi=o.pant||os(c,.18);
  if(o.moch){R(x-d*4-3,T+7,6,10,L3);N(x-d*4-3,T+7,6,L4);N(x-d*4-3,T+13,6,L2)}
  if(B[0]){L(x-3,T+9,x+B[0][0],T+B[0][1],os(c,.3),2);R(x+B[0][0],T+B[0][1],2,2,o.casco?L3:p)}
  if(o.sit){R(x-3,T+13,8,3,pi);R(x+(d>0?3:-5),T+13,3,o.sit===2?3:7,pi)}else{R(x-3,T+15,3,5,pi);R(x+1,T+15,3,5,os(pi,.15));N(x-4+(d>0?1:0),T+20,3,L0);N(x+(d>0?1:0),T+20,4,L0)}
  R(x-4,T+8,8,8,c);R(x-4,T+8,1,8,cl(c,.3));R(x+3,T+8,1,8,os(c,.28));N(x-4,T+12,8,k);P(x+d,T+9,k);
  if(o.la)R(x-(d>0?4:-1),T+3,3,8,pe);EB(x-4,T,8,8,p);R(x-4,T,8,2,pe);N(x-3,T-1,6,pe);R(d>0?x-4:x+2,T+1,2,4,pe);if(o.z){N(x+(d>0?0:-3),T+4,1,INK);N(x+(d>0?2:-1),T+4,1,INK)}else{R(x+(d>0?0:-2),T+3,1,2,INK);R(x+(d>0?3:-4),T+3,1,2,INK)}if(o.bar)R(x+(d>0?-1:-4),T+6,5,3,o.bar);
  if(o.go){R(x-4,T-1,8,3,o.go);N(d>0?x+3:x-6,T+1,3,o.go)}
  if(o.casco){EQ(x-6,T-2,12,'#bfeef822');for(const [a,b,w,h] of [[-3,-3,6,1],[-5,-2,2,1],[3,-2,2,1],[-6,-1,1,8],[5,-1,1,8]])R(x+a,T+b,w,h,'#dff6fa');R(x-4,T,1,3,K0);R(x-5,T+7,10,2,L3);N(x-5,T+7,10,L4)}
  if(B[1]){L(x+2,T+9,x+B[1][0],T+B[1][1],cl(c,.1),2);R(x+B[1][0],T+B[1][1],2,2,o.casco?L4:p)}};
const GT=['#e09a54','#5a6080',HU,MT,'#9a6c50'];
// michi con pecera: sentado 17, parado 21 (con la pecera)
const michi=(x,y,o={})=>{const c=GT[o.c||0],l=cl(c,.5),s=os(c,.32),h=o.pie?19:15,T=y-h,m=o.m;tl(s,2,x+4,y-2,x+8,y-3,x+9,y-9);if(o.pie){R(x-4,y-5,3,5,c);R(x+1,y-5,3,5,c);R(x-4,T+9,8,7,m||c)}else EB(x-5,y-8,11,8,m||c);if(!m)EB(x-2,y-7,5,5,l);else N(x-3,T+11,7,cl(m,.4));
  pg(c,x-6,T+4,x-6,T-2,x-1,T+1);pg(c,x+1,T+1,x+6,T-2,x+6,T+4);P(x-5,T,'#e8a0a0');P(x+4,T,'#e8a0a0');EB(x-6,T,12,9,c);R(x-1,T,2,2,s);EB(x-3,T+4,6,4,l);if(o.z){N(x-4,T+4,2,INK);N(x+2,T+4,2,INK)}else{R(x-4,T+3,1,2,INK);R(x+3,T+3,1,2,INK)}N(x-1,T+5,2,'#d0606a');
  if(!o.sin){EB(x-8,T-4,16,14,'#bfeef820');for(const [a,b,w,q] of [[-4,-4,8,1],[-6,-3,2,1],[4,-3,2,1],[-7,-2,1,2],[6,-2,1,2],[-8,0,1,6],[7,0,1,6]])R(x+a,T+b,w,q,'#d8f2f8');R(x-6,T-1,1,3,K0);R(x-6,T+9,12,2,L3);N(x-6,T+9,12,L4)}
  (o.br||[]).forEach((q,i)=>{L(x+(i?3:-4),T+11,x+q[0],T+q[1],m||c,2);R(x+q[0],T+q[1],2,2,l)})};
const dorm=(x,y,k=0)=>{const c=GT[k],s=os(c,.3);EB(x-8,y-7,16,8,c);R(x,y-7,1,3,s);R(x+3,y-7,1,3,s);tl(s,2,x+7,y-2,x+2,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);N(x-9,y-4,2,INK);N(x-5,y-4,2,INK);P(x-6,y-2,'#c8646a')};
// rueda de malla de los rovers
const rueda=(x,y,r,c=L3)=>{EQ(x-r,y-r,r*2,L0);EQ(x-r+1,y-r+1,r*2-2,(i,j)=>(i+j)%3===0||(i-j+60)%3===0?c:L2);EQ(x-r*.45,y-r*.45,r*.9,NA);EQ(x-r*.22,y-r*.22,r*.45,HU)};
const planta=(x,y,h=12,c=VE)=>{pg(NA,x-4,y-6,x+4,y-6,x+3,y,x-3,y);R(x-5,y-7,10,2,cl(NA,.25));for(let i=0;i<5;i++)L(x,y-7,x-6+i*3,y-7-h*(.6+.4*sin(i*PI/4)),i%2?c:os(c,.2),2)};
const tabla=(x,y,w)=>{R(x,y,w,4,K3);N(x,y,w,CREAM);N(x,y+3,w,Ky)}; // lo que se pisa
const luz=(x,y)=>V('luz',9,9,()=>{EQ(0,0,9,'#ff7a6a30');R(3,3,3,3,'#ff7a6a')},x-3,y-3);
const ruedita=(x,y)=>{EQ(x,y,9,INK);EQ(x+2,y+2,5,L3)};
const caja=(x,y,w,h,c=MT)=>{R(x,y-h,w,h,c);N(x,y-h,w,cl(c,.45));R(x,y-h,1,h,cl(c,.25));R(x+w-2,y-h,2,h,os(c,.3));N(x+2,y-h+3,w-5,os(c,.25));N(x,y-1,w,os(c,.45))};
/* piso: chapa clara, viga perforada y, más abajo, el suelo lunar en capas con lo que haya enterrado */
const piso=(w,h,e,fn,o={})=>{const c=o.c||'#b4b0ba';R(0,0,w,h,Kp);
  for(let x=0;x<w;x++){const a=30+rd(3*sin(x*PI/70)+2*sin(x*PI/27)),b=a+34+rd(5*sin(x*PI/w*4)),d=b+42+rd(4*sin(x*PI/w*6));R(x,18,1,a-18,Ks);R(x,a,1,b-a,L2);R(x,b,1,d-b,Kq);R(x,d,1,h-d,L0);P(x,a,L1);P(x,b,Ks);P(x,d,L2)}
  for(let i=0;i<w*h/90;i++){const x=hs(i,41)*w,y=20+hs(i,42)*(h-22),s=1+fl(hs(i,43)*4);N(x,y,min(s+1,w-x),i%2?L1:L0);if(i%9===0&&x<w-8){EB(x,y,s+4,s+2,Kg);N(x+1,y,s+1,MT)}}
  fn&&fn(h);R(0,3,w,15,c);R(0,7,w,8,os(c,.3));for(let x=2;x<w-6;x+=14){pg(L0,x,14,x+5,8,x+10,14);pg(L0,x+7,8,min(w,x+16),8,x+11.5,13)}R(0,15,w,3,os(c,.12));N(0,15,w,cl(c,.4));R(0,18,w,2,NG+'88');N(0,3,w,os(c,.2));for(let x=0;x<w;x+=28)R(x,3,1,4,os(c,.45));
  N(0,0,w,K0);R(0,1,w,2,o.b||L4);for(let i=0;i<w;i+=7)if(o.f&&o.f(i))pg(AM,i,6,i+3,6,i+6,3,i+3,3);
  for(const x of [0,w-9])for(let y=18,i=0;y<h;y+=14,i++){R(x,y,9,13,i%2?L1:Ks);N(x,y,9,L3);R(x+4,y+5,1,3,L2)}};
const sala=(x,y,w,h,f,l=Kr)=>{R(x-3,y-3,w+6,h+6,L1);N(x-3,y-3,w+6,L4);N(x-3,y+h+2,w+6,L0);R(x,y,w,h,Kp);R(x,y,w,3,l);halo(x+w/2,y+4,h*.8,l,'16');f(x+rd(w/2),y+h);for(const a of [x-2,x+w+1])for(let q=y;q<y+h;q+=6)P(a,q,L0)};

/* taller: los rovers se arreglan con cinta y paciencia. Elevador de dos columnas, banco de trabajo y la sala de espera con números */
const chispa=n=>memo('chi'+n,()=>draw(46,42,()=>{halo(23,14,13,'#9fe8ff','30');EQ(20,11,6,K0);EQ(21,12,4,CE);for(let i=0;i<13;i++){const a=i*.49+n*.9,d=5+hs(i,n)*15,x=23+cos(a)*d,y=15+abs(sin(a))*d*.9+hs(i,n+4)*9;N(x,y,i%3?1:2,i%2?AM:Kt);if(i%4===0)N(x+1,y+1,2,NA)}}));
ORB.esc.taller={w:420,perfil:[[212,26,48,4]],
fondo(w){const Y=-26;
 R(214,-26,50,28,'#8a7c74');pared(0,-146,2,214,'#9b8c88',Kl,1);pared(214,-146,Y+2,w-214,'#a9968a',Kf,5);techo(0,-152,w);
 // ventanal al llano, con la mesa de trabajo abajo
 R(20,-108,64,52,HU);N(20,-108,64,K1);R(20,-57,64,2,os(HU,.4));hueco(()=>{R(23,-105,58,46,'#000')});R(23,-105,58,46,'#6ad8e814');for(const x of [41,61])R(x,-105,3,46,os(HU,.15));pg('#ffffff22',26,-60,38,-105,43,-105,31,-60);
 R(16,-24,74,4,'#c98a52');N(16,-24,74,K6);for(const x of [20,82])R(x,-20,4,20,Kg);R(24,-8,58,3,Kg);for(let i=0;i<5;i++)caja(26+i*11,-8,9,7+i%3*2,['#7f9ab0','#b87a58',MT][i%3]);
 R(24,-31,11,7,Kf);R(22,-33,15,3,'#86a6b0');R(27,-37,2,4,L2);EQ(66,-35,11,L3);EQ(69,-32,5,L2);EQ(76,-31,7,NA);R(78,-29,3,3,HU);tl(Kw,1,44,-25,47,-33,53,-32,55,-25);R(51,-27,8,3,RJ);
 // panel de herramientas: cada una con su silueta, y falta una
 R(90,-104,34,38,Kg);N(90,-104,34,L3);for(let j=0;j<5;j++)for(let i=0;i<8;i++)P(93+i*4,-101+j*7,Kq);R(94,-98,2,14,L4);EQ(92,-100,6,L4);R(94,-100,2,3,Kg);R(101,-94,2,12,NA);R(99,-98,6,5,L3);R(108,-98,1,14,L3);R(107,-86,3,7,RJ);R(114,-97,8,13,Ko);N(115,-88,6,Ks);EQ(94,-79,9,L3);EQ(96,-77,5,Kg);EQ(106,-79,9,K8);EQ(108,-77,5,Kg);EQ(109,-76,3,K8);
 // puente grúa: riel amarillo
 R(14,-134,392,7,Kh);N(14,-134,392,K7);N(14,-128,392,'#8a6428');for(let x=20;x<400;x+=12)R(x,-132,5,2,'#8a6428');
 // elevador: dos columnas con cremallera
 for(const x of [112,196]){R(x-6,-6,20,6,L2);N(x-6,-6,20,L3);R(x,-104,8,100,Kf);R(x,-104,2,100,Ku);R(x+6,-104,2,100,'#2c5a74');for(let y=-98;y<-8;y+=5)R(x+3,y,2,2,'#254a60');R(x-2,-108,12,5,AM);N(x-2,-108,12,Kt);R(x-2,-50,12,9,NA);N(x-2,-50,12,K6)}
 R(114,-107,88,2,'#2c5a74');R(116,-43,84,4,NA);N(116,-43,84,K6);N(116,-40,84,'#9a4c20');halo(158,-20,34,Ki,'12');
 // el rover: cabina de vidrio, cuerpo con parches de cinta plateada y ruedas de malla
 for(const x of [132,186])L(x,-52,x,-40,L0,3);R(124,-60,72,10,Kq);N(124,-60,72,L1);pg(HU,122,-62,122,-78,128,-86,176,-86,192,-74,196,-62,194,-56,124,-56);R(128,-86,48,2,K1);R(122,-64,73,5,NA);N(122,-64,73,K6);R(124,-58,70,2,os(HU,.4));
 pg('#3a6a80',160,-83,175,-83,189,-73,191,-67,160,-67);pg('#7ccfe0',162,-81,174,-81,186,-73,187,-69,162,-69);pg('#d8f6fa',165,-69,172,-81,175,-81,168,-69);R(172,-81,2,14,HU);R(128,-82,26,17,os(HU,.12));R(153,-83,1,20,os(HU,.35));R(134,-80,12,9,'#7ccfe0');N(134,-80,12,L2);N(148,-72,3,L2);
 for(const [x,y,a] of [[128,-73,1],[140,-68,0],[178,-66,1]]){L(x,y,x+9,y+(a?6:0),L3,3);L(x,y,x+9,y+(a?6:0),L4,1);if(a)L(x+9,y,x,y+6,K8,2)}
 R(132,-92,2,6,L2);R(126,-95,14,4,K8);N(126,-95,14,K0);L(146,-86,146,-100,L3);P(146,-101,RJ);R(193,-69,3,4,Kt);rueda(132,-48,10);EQ(181,-53,10,L2);EQ(184,-50,4,L4);
 // la rueda que falta espera en el piso; cañerías y lámparas
 rueda(186,-10,10);tubo(214,w,-122,K4,4);tubo(14,112,-120,Kw,5);tubo(208,300,-114,'#c8a04c',3);lamp(52,-126,22);lamp(158,-126,30,'#dff4ff');lamp(300,-126,26);lamp(376,-126,20);
 cart(NT('TALLER','GARAGE','OFICINA'),66,-120,Kv,HU);
 // estantería de repuestos sobre la escalera
 for(const y of [-104,-82]){R(216,y,62,3,L2);N(216,y,62,L3);R(220,y+3,2,5,L2);R(272,y+3,2,5,L2)}rueda(226,-112,8);rueda(243,-112,8);caja(254,-104,20,13,'#c08a5a');for(let i=0;i<6;i++){const c=[Kw,K9,Kh,'#7fa070'][i%4];R(218+i*9,-91,7,9,c);N(218+i*9,-91,7,cl(c,.4));R(220+i*9,-88,3,2,HU)}
 // sala de espera: pantalla de turnos, clientes, máquina de café, planta
 R(296,-104,48,26,L0);R(297,-103,46,24,Ka);N(297,-103,46,L2);txt(NT('TURNO','NUMBER','SENHA'),320,-100,CE,1,.5);txt('47',320,-92,AM,2,.5);R(318,-108,3,4,L2);
 R(292,Y-10,66,4,K9);N(292,Y-10,66,Kx);R(292,Y-21,66,4,K9);N(292,Y-21,66,Kx);for(const x of [296,324,352]){R(x,Y-21,2,21,L2)}
 gen(302,Y-1,{sit:1,p:0,pe:K5,c:'#8a6aa0',k:HU,br:[[-3,12],[7,11]],go:null});EQ(303,Y-19,9,'#d8f2f844');R(303,Y-12,9,2,L3);gen(319,Y-1,{sit:1,p:2,z:1,bar:'#5a4a50',c:'#5a8a78',k:AM,br:[[-1,13],[3,13]]});txt('Z',328,Y-27,HU);txt('Z',332,Y-34,HU);michi(338,Y-9,{c:1,d:1});R(336,Y-13,5,4,HU);txt('9',337,Y-13,INK);
 R(362,Y-42,22,42,Kf);N(362,Y-42,22,'#a8d0dc');R(382,Y-42,2,42,'#345a70');R(365,Y-38,16,9,Ka);R(367,Y-36,8,5,Ky);P(376,Y-35,HU);R(366,Y-24,14,12,L0);R(370,Y-18,6,5,HU);R(371,Y-24,4,2,L3);R(376,Y-17,2,3,HU);for(let i=0;i<3;i++)R(366+i*5,Y-8,3,2,[RJ,AM,VE][i]);planta(396,Y,16);
 // afiche del mes: la cinta que arregla todo
 R(364,-104,30,30,HU);N(364,-104,30,K1);pg(Kw,368,-91,370,-99,384,-99,390,-93,390,-90,368,-90);R(382,-97,4,4,HU);for(const x of [370,383])EQ(x,-91,6,L0);L(373,-98,379,-92,L4,2);L(379,-98,373,-92,K8,2);txt('OK',379,-81,Kv,1,.5);
 michi(204,-109,{c:3,d:-1,sin:1});marco(0,-146,2);marco(w-14,-146,Y+2)},
piso(w,h){piso(w,h,this,h=>{ // depósito: ruedas viejas, baterías y el gato que lleva el inventario
 tubo(9,w-9,24,K4,4);sala(46,36,104,24,(x,y)=>{for(let i=0;i<4;i++)rueda(x-42+i*17,y-8,8,i%2?L3:L1);dorm(x+32,y,0);R(x+20,y-20,24,8,HU);N(x+22,y-18,12,L2);N(x+22,y-15,18,L2)});
 sala(290,40,92,24,(x,y)=>{for(let i=0;i<5;i++){R(x-42+i*12,y-14,9,14,i<3?Kf:K9);R(x-40+i*12,y-16,5,2,L3);R(x-40+i*12,y-10,5,7,L0);R(x-40+i*12,y-4-i,5,1+i,VE)}gen(x+30,y,{c:Kh,k:HU,p:1,d:-1,br:[[-10,9],[-7,13]]})},Ki)},{f:i=>i<206&&i>106})},
piezas:[{x:26,f:()=>S(62,54,()=>{ // dos pilas de ruedas nuevas, con su tapa
  const r=(x,y,c)=>{R(x+3,y,24,12,L0);R(x+1,y+1,28,10,K8);R(x,y+3,30,6,K8);N(x+2,y+1,26,K0);for(let i=0;i<7;i++){R(x+2+i*4,y+2,2,2,L2);R(x+2+i*4,y+8,2,2,L2)}R(x,y+4,30,4,c);N(x,y+4,30,cl(c,.5))};
  for(let i=0;i<4;i++){if(i>1)r(0,4+i*12,i%2?NA:Kn);r(31,4+i*12,i%2?Kn:NA)}R(1,52,60,2,Ky);tabla(0,24,31);tabla(30,0,32)}),pl:[[0,31,30],[31,61,54]]}],
obst:[
 {b:'cp',x:112,hb:[14,12],f:i=>S(28,i?24:15,()=>{ // dos ayudantes que llevan un caño a rayas: apoyados, o volando con sus propulsores
  const y=i?0:1;for(const x of [0,22]){R(x,y,6,14,'#1fb8a0');R(x,y,6,2,'#b0fff0');R(x+4,y+2,2,12,'#127a78');R(x+1,y+3,3,3,i?'#8aff7a':Kz);if(i){pg(VI,x,14,x+6,14,x+3,24);R(x+2,14,2,5,K0)}else R(x,13,6,2,INK)}
  R(5,y+5,18,6,Kj);N(5,y+5,18,K1);for(let k=0;k<4;k++)pg(INK,7+k*5,y+11,9+k*5,y+11,11+k*5,y+6,9+k*5,y+6)})},
 {b:'rl',n:8,v:32,fps:10,x:238,f:i=>memo('malla',()=>giro(7,(u,v,rr)=>rr>38?L0:rr>28?((u+v)%2?L4:L1):rr<4?Kj:u>0&&v>0?K0:NA))[i]}, // rueda suelta
 {b:'wk',n:2,v:24,fps:6,hb:[15,13],x:384,f:i=>S(20,17,()=>{ // robot cajita que lleva las llaves
  R(4,4,14,9,K2);R(4,4,14,2,K7);R(4,11,14,2,'#c88a1c');R(1,6,5,4,Ka);R(2,7,2,2,'#6affea');R(8,0,2,4,L3);R(7,0,4,2,Kz);L(13,4,16,-0,Kk,2);R(15,0,4,2,Kk);for(const x of [4,9,14]){EQ(x,12,5,INK);R(x+1+(i?1:0),13+(i?1:0),2,2,L3)}})}],
cruce:{t:'fija',n:2,grav:.8,alto:0,id:'sol',f:w=>S(w,20,()=>{ // panel solar con sus dos toberas
  R(0,0,w,5,K5);N(0,0,w,CREAM);N(0,4,w,L1);for(let x=2;x<w-5;x+=9){R(x,5,8,7,'#2458b8');N(x,5,8,CE);R(x+3,5,1,7,'#5a90e0');N(x,8,8,'#5a90e0')}R(0,5,2,7,L1);R(w-2,5,2,7,L1);N(0,12,w,L2);for(const x of [w*.2,w*.8]){pg(NA,x-3,13,x+3,13,x+5,16,x-5,16);pg(VI,x-3,16,x+3,16,x,20);R(x-1,16,2,2,K0)}})},
vivo(w,t){const n=fl(t*9)%4;if(sin(t*.9)>-.72)D(chispa(n),146,-64);
 V('sol'+(n&1),30,34,()=>{gen(13,33,{casco:1,moch:1,c:Kd,k:HU,br:[[8,0],[9,-2-(n&1)]]});R(21,7-(n&1),6,2,L3);R(25,4-(n&1),2,4,L4);R(11,14,7,3,L0)},150,-34);
 const x=250+sin(t*.35)*36;R(x-9,-137,18,9,NA);N(x-9,-137,18,K7);R(x-1,-128,1,14,L3);V('motor',26,22,()=>{tl(L3,1,4,10,13,0,22,10);R(3,9,20,10,L1);R(3,9,20,2,L3);for(let i=0;i<4;i++)R(5+i*5,11,2,8,L2);R(0,12,3,4,NA);R(23,11,3,6,'#c08a4c');R(6,19,14,2,L0)},x-13,-115);
 V('mira'+(fl(t*1.3)%4?0:1),26,26,()=>{gen(12,25,{c:Kw,k:AM,p:1,go:'#c8483c',d:1,br:[[6,13],[10,fl(t*1.3)%4?11:8]]});R(20,fl(t*1.3)%4?14:11,5,2,L4)},92,-26);
 if(fl(t*2)%2)R(344,-101,2,2,RJ);const v=fl(t*3)%3;for(let i=0;i<3;i++)P(372+(i+v)%2,-47-i*2-v,HU)}
};

/* dormis: se duerme de pie en cápsulas, las medias se escapan al cuarto donde nada pesa y hay cola para el baño */
const media=(x,y,c,d=1,f=HU)=>{R(x,y,4,7,c);R(d>0?x:x-3,y+6,7,3,c);R(x,y,4,2,f);N(x,y+3,4,f);R(d>0?x+5:x-3,y+6,2,3,f)};
const zz=(x,y,n)=>{for(let i=0;i<=n%3;i++)txt('Z',x+i*4,y-i*6,Kk)};
// cápsula: 18 de ancho y 32 de alto; m = quién está y qué hace
const capsula=(x,y,m)=>{const f=[Kf,Ky,'#6a8a68','#8a6a90'][m%4];EB(x-11,y-35,22,18,HU);R(x-11,y-27,22,27,HU);R(x-11,y-26,1,25,K1);R(x+9,y-26,2,25,os(HU,.35));EB(x-9,y-33,18,16,Kb);R(x-9,y-25,18,24,Kb);EB(x-7,y-32,14,8,'#ffcf8a55');N(x-3,y-32,6,Kt);
  if(m===7){R(x-9,y-26,18,25,f);for(let i=-8;i<9;i+=3)R(x+i,y-26,1,25,os(f,.3));EB(x-9,y-33,18,16,f);N(x-9,y-26,18,cl(f,.3));R(x-2,y-19,5,5,HU);P(x,y-17,RJ);return}
  const p=PIE[m%4],T=y-27;EB(x-6,T+1,12,9,HU);if(m===3||m===9){const c=GT[m===3?0:1];pg(c,x-5,T+4,x-5,T-1,x-1,T+2);pg(c,x+1,T+2,x+5,T-1,x+5,T+4);EB(x-5,T+1,10,8,c);EB(x-2,T+5,4,3,cl(c,.5));N(x-3,T+4,2,INK);N(x+2,T+4,2,INK);P(x,T+5,'#d0606a')}else{EB(x-4,T+1,8,8,p);R(x-4,T+1,8,2,[Ke,K5,Kl,Kc][m%4]);if(m%5===1){R(x-2,T+4,1,2,INK);R(x+2,T+4,1,2,INK)}else{N(x-3,T+5,2,INK);N(x+1,T+5,2,INK)}if(m===4)R(x-5,T+4,10,2,AZ)}
  R(x-7,y-17,14,15,f);R(x-7,y-17,14,2,cl(f,.4));R(x,y-15,1,13,os(f,.3));for(const a of [-12,-6]){R(x-8,y+a,16,2,NA)}if(m%5===1){R(x-5,y-20,10,6,HU);R(x,y-20,1,6,L2);R(x-6,y-18,2,2,p);R(x+4,y-18,2,2,p)}};
const campo=(x,w,y0,c,s)=>{R(x,y0,w,-y0,c+'20');for(let i=0;i<4;i++){R(x+i*2,y0,2,-y0,c+['60','38','20','10'][i]);R(x+w-2-i*2,y0,2,-y0,c+['60','38','20','10'][i])}for(let y=y0+6;y<-6;y+=12)for(const X of [x+1,x+w-7])s>0?pg(c+'b0',X,y+4,X+6,y+4,X+3,y):pg(c+'b0',X,y,X+6,y,X+3,y+4)};
ORB.esc.dormis={w:420,grav:[[176,140,.6]],
fondo(w){pared(0,-146,2,178,'#84707a',Ky,3);pared(176,-146,2,142,'#5c7488',null,9);pared(316,-146,2,w-316,'#9a8478','#5a8a90',7);techo(0,-152,w);
 // dos pisos de cápsulas, con pasarela, escalera y luz de noche
 cart(NT('SILENCIO','QUIET','SILÊNCIO'),52,-134,Kq,AM);
 R(14,-62,158,4,L2);N(14,-62,158,L3);for(let i=0;i<6;i++){capsula(30+i*22,-62,[0,3,4,1,7,2][i]);capsula(30+i*22,0,[6,5,9,7,0,8][i]);N(22+i*22,-104,16,K6);EB(18+i*22,-104,24,8,'#ffcf8a18')}
 for(let x=16;x<172;x+=10)R(x,-70,1,8,L3);N(14,-71,158,L3);R(158,-104,2,104,NA);R(168,-104,2,104,NA);for(let y=-100;y<0;y+=7)R(158,y,12,2,Kd);
 for(let i=0;i<6;i++){const x=30+i*22,k=i%3;R(x-4,-46+2,8,5,[K8,AM,K8][k]);txt(String(i+1),x,-44,L0,1,.5)} // el número de cada cama
 zz(60,-102,1);zz(38,-40,2);zz(148,-104,0);R(19,-3,7,3,RJ);R(28,-3,7,3,RJ);R(62,-3,6,3,AZ);R(72,-3,6,3,AZ);dorm(104,-105,2);R(92,-105,24,2,L2);tubo(14,172,-122,K4,4);
 // el cuarto donde nada pesa: ojo de buey, techo acolchado y todo lo que se fue para arriba
 EQ(204,-122,84,HU);EQ(204,-122,84,(i,j)=>i+j>104?os(HU,.4):i+j<56?K1:HU);for(let i=0;i<16;i++){const a=i*PI/8+.2;R(245+cos(a)*39,-81+sin(a)*39,2,2,L2)}hueco(()=>EQ(210,-116,72,'#000'));EQ(210,-116,72,(i,j)=>(i-36)**2+(j-36)**2>1156?'#26405a':i-j>8&&i-j<16||i-j>20&&i-j<23?'#ffffff16':null);
 R(178,-143,138,9,'#7f98aa');for(let x=180;x<314;x+=17){EB(x,-141,16,9,'#a4bccb');EB(x+2,-140,10,4,K8)}
 campo(176,140,-143,'#7ae4ff',1);
 [[186,-132,RJ,1],[214,-134,AM,-1],[272,-133,VE,1],[300,-131,Q0,-1]].forEach(([x,y,c,d])=>media(x,y,c,d));
 R(228,-133,16,10,HU);R(228,-133,16,2,K1);N(228,-126,16,AZ);N(228,-129,16,AZ);EB(284,-131,9,6,K6);R(287,-133,2,3,'#c88a4c');pg(NA,254,-131,264,-134,265,-125,255,-124);N(256,-130,7,HU);N(256,-128,6,HU);
 R(188,-116,7,7,HU);N(188,-112,7,RJ);N(195,-115,2,HU);R(196,-114,1,3,HU);N(195,-111,2,HU);for(const [x,y,s] of [[191,-122,4],[196,-125,3],[187,-127,2]])EQ(x,y,s,Ky);R(292,-112,3,12,HU);R(292,-114,3,3,Q2);R(300,-104,8,2,'#c07a4a');EQ(305,-108,10,'#c07a4a');EQ(308,-105,4,'#5a3a34');N(291,-104,10,'#7a4a38');
 // cola para el baño: la puerta, el cartel y los que esperan con toalla
 R(332,-34,24,34,Kf);R(330,-37,28,4,HU);R(330,-37,3,37,HU);R(355,-37,3,37,HU);N(334,-32,20,'#8ac4cc');EQ(339,-28,10,K7);EQ(341,-26,6,K3);R(350,-17,2,4,AM);N(336,-6,16,'#345a62');R(336,-48,16,8,RJ);N(336,-48,16,'#ffa090');txt('1',344,-47,HU,1,.5);
 R(324,-104,72,34,HU);N(324,-104,72,K1);for(let i=0;i<4;i++){const x=333+i*18;R(x-6,-101,13,15,Kp);R(x-5,-100,11,13,['#8ac0d8','#e0b070','#a8c890','#c8a0c0'][i]);EB(x-3,-97,7,7,PIE[i]);R(x-3,-97,7,2,[Ke,Kl,K5,Kc][i]);R(x-4,-90,9,3,[RJ,AZ,NA,VE][i]);N(x-5,-83,11,L1)}txt(NT('VECINOS','NEIGHBORS','VIZINHOS'),360,-78,'#8a4a38',1,.5);
 michi(374,0,{pie:1,c:0,sin:1,m:'#c8607a',br:[[-7,12],[7,13]]});R(364,-12,3,9,HU);N(364,-10,3,AZ);gen(392,0,{p:1,d:-1,c:'#7a9ac0',k:HU,pe:Kl,la:1,br:[[-5,14],[-8,8]]});R(383,-17,1,5,HU);R(382,-18,3,2,VE);R(394,-13,5,10,'#e8c078');N(394,-11,5,RJ);
 lamp(344,-126,24);lamp(388,-126,16);tubo(316,w-14,-118,'#c8a04c',4);marco(0,-146,2);marco(w-14,-146,2);
 for(const x of [172,312]){R(x,-143,8,145,HU);R(x,-143,2,145,K1);R(x+6,-143,2,145,os(HU,.4));for(let y=-132;y<-6;y+=20)R(x+2,y,4,9,'#4ab4d0')}},
piso(w,h){piso(w,h,this,h=>{ // el tubo neumático de la ropa: ahí se pierden las medias que faltan
 const T=(x,y,a,b)=>{R(x,y,a,b,Ku);R(x+1,y+1,a-2,b-2,'#2c4a62')};T(20,24,380,11);N(20,26,380,Ki);for(let i=0;i<13;i++){const x=34+i*27,c=[RJ,AM,VE,Q0,NA,CE][i%6];R(x,27,7,3,c);R(x+6,27,3,6,c);R(x+1,27,2,3,HU);N(x-7,29,4,Ku)}for(let x=20;x<400;x+=54){R(x,22,5,15,L1);N(x,22,5,L4)}
 T(228,34,11,34);sala(178,58,112,26,(x,y)=>{for(let i=0;i<46;i++){const u=hs(i,51)*2-1,X=x+u*46,Y=y-3-hs(i,52)*(1-abs(u))*17,c=[RJ,AM,VE,Q0,NA,AZ,HU][i%7];R(X,Y,6,3,c);R(X+(i%2?0:4),Y,3,5,c);P(X+2,Y+1,HU)}dorm(x-8,y-15,4);txt('Z',x+6,y-24,HU)});
 sala(40,50,88,24,(x,y)=>{for(let i=0;i<3;i++){const X=x-40+i*20;R(X,y-19,18,19,HU);R(X,y-19,18,3,L3);P(X+3,y-18,RJ);EQ(X+3,y-14,12,L2);EQ(X+5,y-12,8,['#7ac8e0','#d8a0b8','#a0d0a0'][i]);R(X+6,y-7,6,2,[NA,RJ,AM][i])}gen(x+32,y,{c:AZ,k:AM,p:2,d:-1,br:[[-9,11],[-6,12]]})},'#dff4ff');
 sala(324,56,64,24,(x,y)=>{R(x-28,y-18,20,18,Kf);EQ(x-25,y-15,14,Kn);EQ(x-22,y-13,5,CE);R(x-4,y-7,30,7,'#4f9ac8');N(x-4,y-7,30,CE);gen(x+10,y+9,{p:3,c:RJ,k:HU,sit:1});R(x-4,y-3,30,3,'#4f9ac8')},Ki)},
 {f:i=>0});R(176,3,140,15,'#2f7f98');for(let x=176;x<314;x+=10)pg(CE,x,17,x+5,17,x+10,4,x+5,4);R(176,1,140,2,Ki);for(const x of [174,314]){R(x,0,3,20,K0)}},
piezas:[{x:44,f:()=>S(66,29,()=>{ // colchón de resortes: rebota
  R(0,0,66,8,'#ff8aa0');N(0,0,66,CREAM);R(0,1,66,2,'#ffd0d8');N(0,7,66,'#b84a68');for(let i=4;i<64;i+=10)R(i,3,2,2,K0);R(4,-0,14,3,K0);R(2,8,62,15,'#3a2c6a');for(let i=0;i<5;i++)for(let j=0;j<4;j++){N(6+i*12,9+j*4,8,K0);N(5+i*12,10+j*4,1,K8);R(14+i*12,10+j*4,1,2,K8);N(6+i*12,11+j*4,8,'#a098c8')}R(0,22,66,4,'#2f8fb0');N(0,22,66,CE);for(const x of [4,56])R(x,26,6,3,'#1c5a78')}),pl:[[1,65,30,'b']]}],
obst:[
 {b:'hp',n:2,v:24,bh:15,per:.85,fps:6,hb:[13,13],x:128,f:i=>S(17,18,()=>{ // el despertador que nadie apagó
  L(3,14,1+i,17,K2,2);L(13,14,14-i,17,K2,2);EB(1,i,7,6,K2);EB(9,1-i,7,6,K2);R(8,0,1,4,K3);EQ(1,3,15,Km);EQ(3,5,11,K1);R(8,6,1,5,INK);N(5,10,4,INK);P(4,5,'#ffb0b8')})},
 {b:'rl',n:8,v:30,fps:9,x:262,f:i=>memo('medias',()=>giro(7,(u,v,rr)=>u>2&&v>1&&rr<44?K3:abs(v+1)<1?K3:u<-1&&v>1?K2:v<-2?'#4ac86a':'#ff6a3c'))[i]}, // medias hechas un bollo
 {b:'fl',n:2,v:46,fps:5,y:[8,8],amp:1,hb:[16,9],x:352,f:i=>S(24,14,()=>{ // almohada con alitas de ventilador
  EB(2,3,20,11,K0);R(3,4,18,8,K0);for(const x of [1,19])for(const y of [3,11])R(x,y,3,2,K0);R(3,8,18,2,'#4a90f0');N(3,11,17,'#b8c8e8');N(8,5,2,'#c8d8f0');R(11,1,2,3,K2);i?R(4,0,16,2,CE):R(9,0,6,2,CE)})}],
vivo(w,t){const b=sin(t*1.1)*2.4,d=sin(t*.8+1)*2;
 // la partida: el tablero flota y las piezas también
 V('ajA',34,30,()=>{const y=24;L(9,y-3,3,y-1,os(NA),3);L(10,y-6,17,y-3,NA,3);R(17,y-4,3,3,L0);R(2,y-2,3,3,L0);R(8,y-13,8,9,NA);N(8,y-8,8,HU);EB(9,y-22,9,9,PIE[1]);R(9,y-22,9,2,Kc);R(8,y-22,2,8,Kc);R(5,y-24,4,4,Kc);R(14,y-18,1,2,INK);R(17,y-18,1,2,INK);L(14,y-11,22,y-9,cl(NA,.2),2);R(22,y-10,3,2,PIE[1])},196,-94+b);
 V('ajB',34,30,()=>{const y=24;L(24,y-3,30,y-1,'#4a7aa8',3);L(23,y-6,16,y-4,AZ,3);R(13,y-5,3,3,L0);R(29,y-1,3,3,L0);R(18,y-13,8,9,AZ);N(18,y-8,8,AM);EB(16,y-22,9,9,PIE[0]);EB(15,y-24,11,5,K5);EB(16,y-16,7,4,K5);R(17,y-18,1,2,INK);R(20,y-18,1,2,INK);L(19,y-11,11,y-12,cl(AZ,.2),2);R(9,y-13,3,2,PIE[0])},260,-97+d);
 V('tab',36,24,()=>{pg('#8a5a40',4,15,32,15,35,21,1,21);for(let j=0;j<3;j++)for(let i=0;i<8;i++)if((i+j)%2===0)R(4-j+i*3.6,15+j*2,4,2,HU);R(1,21,34,2,'#5c3c34');for(const [x,y,c,h] of [[6,14,HU,6],[12,9,HU,5],[17,12,Kb,7],[22,6,Kb,5],[28,13,Kb,6],[24,16,HU,5]]){R(x,y-h+3,2,h-2,c);R(x-1,y,4,2,c);EQ(x-1,y-h,4,c);P(x,y-h,cl(c,.5))}},228,-98+b*.6);
 V('gflo'+(fl(t*1.4)%3),34,26,()=>{dorm(14,24,3);zz(22,14,fl(t*1.4)%3)},218,-50+d*1.6);V('pant',12,8,()=>{EB(0,2,12,5,'#c86a8a');R(0,5,12,2,'#8a4460');EB(6,1,6,5,'#e89ab0')},288,-62-b*1.4);
 for(let i=0;i<9;i++){const m=(t*.11+i*.111)%1;R(182+hs(i,61)*126+sin(t+i)*3,-4-m*126,i%3?1:2,1+i%2,Ki)}
 if(fl(t*1.6)%2)N(376,-34,1,HU);V('pie'+(fl(t*4)%2),5,3,()=>R(0,fl(t*4)%2,4,2,L0),386,-3)}
};

/* crater: afuera, la pasarela baja al cráter donde nunca da el sol: ahí hay hielo, y de ahí sale el agua de toda la base */
const hielo=(x,y,s,c='#7fd0ea')=>{pg(c,x-s,y,x-s*.8,y-s*1.1,x-s*.1,y-s*1.5,x+s*.8,y-s*.9,x+s,y);pg('#d8f8ff',x-s*.8,y-s*1.1,x-s*.1,y-s*1.5,x+s*.1,y-s*.7,x-s*.4,y-s*.5);pg(AZ,x+s*.8,y-s*.9,x+s,y,x+s*.1,y,x+s*.1,y-s*.7)};
const bloque=(x,y,w=9,h=8)=>{R(x,y-h,w,h,'#7fd0ea');R(x,y-h,w,2,'#e0faff');R(x+w-2,y-h,2,h,'#4a98c0');R(x+2,y-h+3,1,3,Ki)};
const bocha=(x,y,r,c=L1)=>EB(x-r,y-r*1.3,r*2,r*1.7,(i,j)=>{const u=i/r-1,v=j/r-.8;return u*.8+v>.55?os(c,.62):u*.8+v>.1?os(c,.28):u+v<-.9?cl(c,.45):cl(c,.12)});
const baranda=(e,x0,x1)=>{for(let x=x0;x<x1;x++){const y=-perfilE(e,x);R(x,y-14,1,2,K8);N(x,y-8,1,MT);if((x-x0)%20===0||x===x1-1){R(x,y-15,2,15,L3);R(x-1,y-16,4,2,NA)}}};
ORB.esc.crater={w:420,perfil:[[70,-34,58],[300,34,58]],
fondo(w){const Y=34;
 // el cuenco: borde de enfrente al sol, terrazas, y el fondo en sombra azul
 const sup=x=>-54-rd(5*sin(x*PI/84+.6)+3*sin(x*PI/37));
 for(let x=0;x<w;x++){const T=sup(x),n=hs(fl(x/6),71);R(x,T,1,Y+40-T,MT);P(x,T,K0);P(x,T+1,L4);P(x,T+2,L3);if(n>.6)R(x,T+3,1,3+n*5,L1)}
 for(const [ry,rh,wd,c,l,s] of [[-44,132,420,L1,K8,L2],[-30,112,364,Ks,L3,Kp],[-17,96,306,L2,MT,L0]])EB(210-wd/2,ry,wd,rh,(i,j)=>{const u=i/wd,k=j/rh;if(j>rh*.5+12)return null;const e=sqrt(max(0,1-((k-.5)*2)**2)),b=(1-e)/2;return u-b<.05*e&&k<.6?s:u-b<.26+.05*sin(j*.35)?s:u>1-b-.035?L4:u>.72+.03*sin(j*.5)?l:hs(fl(i/7),fl(j/3)+ry)>.8?cl(c,.12):hs(fl(i/5),j+ry)>.92?os(c,.25):c});
 EB(88,-5,244,92,(i,j)=>{if(j>66)return null;const n=hs(fl(i/6),fl(j/3)+80);return i/244>.84-.1*sin(j*.2)?'#57607e':n>.86?'#3a5078':n<.1?'#1c2038':'#262c4a'});
 for(let i=0;i<16;i++){const x=112+hs(i,81)*196,y=10+hs(i,82)*22;N(x,y,4+hs(i,83)*12,i%2?Q1:'#3f6f98')}
 for(const [x,y,s] of [[128,16,5],[142,20,8],[151,23,4],[232,14,5],[262,18,8],[274,21,5],[288,17,4]])hielo(x,y,s);
 // la torre de perforar y su reflector, plantada en el fondo
 R(176,20,36,4,L0);N(176,20,36,L1);for(const d of [-1,1]){L(194+d*13,20,194+d*4,-62,Kd,2);L(194+d*4,-62,194-d*4,-40,K4);for(let i=0;i<4;i++)L(194+d*(5+i*2),-46+i*17,194-d*(7+i*2),-30+i*17,K4)}R(188,-66,14,5,NA);N(188,-66,14,K6);R(194,-61,2,84,L4);for(let y=-56;y<20;y+=6)P(195,y,L2);R(190,-12,10,12,HU);R(190,-12,10,2,K1);R(192,-8,6,3,VI);EB(186,18,18,8,'#1c2038');for(const a of [188,197])R(a,17,3,3,'#a8e4f4');
 pg('#ffeec024',202,-58,300,22,214,28);pg('#ffeec01c',202,-58,276,24,226,28);R(201,-60,5,5,K3);
 // la carpa del turno, con luz adentro, y la pila de bloques
 halo(120,24,26,Kr,'20');pg(NA,98,34,120,4,142,34);pg(os(NA,.35),120,4,142,34,130,34);pg(K7,113,34,120,17,127,34);L(120,4,120,-4,L4);pg(RJ,121,-4,129,-2,121,0);gen(120,34,{p:3,c:AZ,k:AM,sit:1,br:[[6,12],[8,11]]});R(127,24,4,4,HU);
 for(let i=0;i<4;i++)bloque(232+i*10,Y);for(let i=0;i<3;i++)bloque(237+i*10,Y-8);bloque(242,Y-16);
 // el hombre de hielo que hicieron los chicos, con su pecera
 EQ(280,Y-10,12,Ki);EQ(281,Y-18,10,'#e4f8fe');R(284,Y-15,1,2,INK);R(288,Y-15,1,2,INK);N(286,Y-13,4,NA);EQ(279,Y-21,14,'#ffffff2a');R(281,Y-9,10,2,RJ);R(289,Y-9,2,6,RJ);L(281,Y-6,275,Y-11,L2);L(291,Y-6,297,Y-10,L2);
 // mirador de arriba a la izquierda: cartel, telescopio y vecinos
 bocha(30,1,9);bocha(6,2,7,MT);cart(NT('HIELO','ICE MINE','GELO'),38,-54,'#2f6f9a',HU);R(37,-41,3,41,L2);R(37,-41,1,41,L3);michi(55,0,{c:2,br:[[8,9]]});R(63,-11,3,11,L2);L(64,-9,60,0,L2);L(64,-9,69,0,L2);L(60,-9,71,-15,HU,4);L(70,-17,73,-18,VI,4);
 // la grúa de la derecha, que sube los bloques; el depósito y los que hacen fuerza
 R(376,-84,5,84,Kd);R(386,-84,5,84,K4);for(let y=-80;y<-4;y+=12){L(379,y,387,y+11,NA);L(387,y,379,y+11,NA)}R(372,-88,24,6,NA);N(372,-88,24,K6);L(374,-86,346,-94,Kd,2);EQ(343,-98,9,L3);EQ(345,-96,5,L2);L(384,-88,347,-95,L3);
 bocha(410,2,9);caja(392,0,20,12,Kw);bloque(393,-12);bloque(402,-12);dorm(403,-20,1);
 baranda(this,66,362);
 for(const x of [0,w-8]){R(x,-62,8,64,HU);R(x,-62,2,64,K1);R(x+6,-62,2,64,os(HU,.4));for(let y=-58;y<-4;y+=14)pg(NA,x,y+7,x+8,y+2,x+8,y+7,x,y+12);R(x-1,-65,10,4,L3);R(x+1,-70,6,5,Kt);R(x,-71,8,2,L2)}},
piso(w,h){piso(w,h,this,h=>{ // la mina: galerías de hielo con luz de casco
 for(let x=66;x<362;x++){const a=30+rd(4*sin(x*PI/31)+2*sin(x*PI/9)),d=min(x-66,361-x);if(d>4){R(x,18,1,min(a,18+d)-18,'#262c4a');R(x,min(a,18+d),1,2,Kf)}}
 for(let i=0;i<34;i++){const x=30+hs(i,91)*360,y=48+hs(i,92)*(h-60),s=3+hs(i,93)*6;pg(Q1,x-s,y,x-s*.3,y-s,x+s,y-s*.4,x+s*.5,y+s*.6);pg(Ki,x-s,y,x-s*.3,y-s,x,y-1)}
 const G=(x,y,w,f)=>{EB(x,y,w,34,'#1c2038');EB(x+3,y+2,w-6,28,'#263258');for(let i=0;i<w/9;i++)hielo(x+8+i*9,y+7+hs(i,x)*2,2.4,Q1);R(x+8,y+28,w-16,3,Kf);N(x+8,y+28,w-16,'#a8dcf0');f(x+w/2,y+28)};
 G(134,40,112,(x,y)=>{halo(x-14,y-14,14,Kt,'2c');gen(x-26,y,{casco:1,c:NA,p:1,br:[[6,9],[9,12]]});L(x-19,y-13,x-10,y-9,Q2,2);L(x-12,y-14,x-9,y-6,L4,2);bloque(x-4,y,10,10);R(x+16,y-6,22,4,L2);bloque(x+18,y-6,8,7);bloque(x+27,y-6,8,7);EQ(x+17,y-4,5,INK);EQ(x+31,y-4,5,INK)});
 G(248,62,54,(x,y)=>{michi(x-8,y,{c:0});halo(x+12,y-6,11,Kr,'30');R(x+8,y-3,9,3,L2);pg(NA,x+9,y-3,x+16,y-3,x+12,y-11)})},{f:i=>i<66&&i>40||i>362&&i<388,b:K1})},
piezas:[{x:201,f:()=>S(66,54,()=>{ // vagoneta de hielo, con su tablón y el farol arriba
  tabla(0,24,66);R(2,28,62,15,NA);R(2,28,62,2,K6);R(2,40,62,3,'#b0501c');for(let i=0;i<5;i++){R(6+i*11,31,9,8,'#5ac8f0');R(6+i*11,31,9,2,'#e0faff');R(13+i*11,31,2,8,'#2f88c0')}R(4,43,58,3,L2);for(const x of [8,46]){EQ(x,43,11,INK);EQ(x+2,45,7,K5);EQ(x+4,47,3,NA)}
  tabla(2,0,32);R(4,4,28,20,'#5ac8f0');R(4,4,28,2,K0);R(28,4,4,20,'#2f88c0');pg(Ki,8,8,16,8,9,18,6,18);R(4,14,28,2,Kz);R(17,4,2,20,Kz)}),pl:[[2,34,54],[34,65,30]]}],
obst:[
 {b:'wk',n:2,v:26,fps:7,hb:[16,13],x:106,f:i=>S(21,18,()=>{ // el explorador de seis ruedas
  R(3,6,15,6,K0);R(3,10,15,2,Km);R(5,3,9,3,'#3f78e8');N(5,3,9,CE);R(2,1,1,6,L3);R(0,0,5,4,K2);R(0,1,2,2,INK);L(16,6,19,0,Kk);for(const x of [1,8,15]){EQ(x,12,6,INK);EQ(x+1,13,4,NA);P(x+2+(i?1:0),14,INK)}})},
 {b:'fl',n:2,v:62,fps:9,y:[8,8],amp:1,hb:[13,9],x:330,f:i=>S(26,14,()=>{ // meteorito
  pg('#ff5a2a',6,1,26,i?2:5,18,6,25,i?10:8,6,13);pg(K2,6,3,19,i?5:7,6,11);EB(0,1,13,12,'#b85a8a');EB(1,2,8,7,'#e88ab0');EQ(3,7,3,'#6a2a5a');EQ(7,4,3,'#6a2a5a')})},
 {b:'st',hb:[14,12],x:166,f:()=>S(19,15,()=>{ // bloque de hielo caído, con el pico clavado
  pg('#4ac8f8',0,14,1,6,12,5,14,8,14,14);R(1,6,12,2,K0);pg('#1f7fc8',11,7,14,8,14,14,10,14);R(3,9,2,4,Ki);L(8,6,17,1,NA,2);pg(Km,4,2,8,4,13,9,10,9,6,6)})}],
cruce:{t:'fija',n:2,grav:.8,alto:0,id:'roc',f:w=>S(w,24,()=>{ // losa de suelo lunar que flota, con su motorcito
  pg(L1,0,3,w,3,w-7,12,w*.68,15,w*.5,20,w*.3,14,6,11);pg(L2,w*.55,3,w,3,w-7,12,w*.68,15,w*.5,20);R(0,0,w,4,K5);N(0,0,w,CREAM);N(0,3,w,L1);EB(w*.18,5,9,4,Kq);EB(w*.62,7,7,3,L0);R(w*.5-6,13,12,5,NA);N(w*.5-6,13,12,K7);pg(VI,w*.5-4,18,w*.5+4,18,w*.5,24);R(w*.5-1,18,2,3,K0)})},
vivo(w,t){const Y=34,m=(t*.09)%1,y=-14-m*70; // el balde de hielo que sube
 const x=346;R(347,-90,1,y+82,L3);V('balde',16,18,()=>{L(8,0,1,8,L3);L(8,0,15,8,L3);bloque(3,14,9,8);R(1,10,14,7,NA);N(1,10,14,K6);R(1,15,14,2,os(NA,.35))},x-7,y-8);
 const n=fl(t*3)%2;V('pic'+n,28,30,()=>{gen(10,29,{casco:1,moch:1,c:'#e8c050',k:RJ,p:2,br:n?[[6,2],[9,3]]:[[8,12],[10,11]]});n?L(17,10,22,2,Q2,2):L(18,18,24,21,Q2,2);n?tl(L4,2,18,1,23,3,26,7):tl(L4,2,26,15,25,20,22,25)},268,Y-31);
 if(n)for(let i=0;i<4;i++)P(296+hs(i,fl(t*3)%6)*8,Y-6-hs(i,3)*8,'#d8f8ff');
 V('ch'+(fl(t*2)%2),26,28,()=>gen(12,27,{casco:1,c:HU,k:NA,p:0,br:[[-7,fl(t*2)%2?2:5],[7,13]]}),8,-28);
 V('per'+(fl(t*1.7)%2),4,6,()=>{R(0,0,3,fl(t*1.7)%2?5:3,L4)},196,18);if(sin(t*4)>0)luz(194,-69)}
};

/* hangar: el techo se abrió, el cohete está listo para llevar a los que visitan la Tierra, y enfrente la Tierra entera */
const valija=(x,y,w,h,c)=>{R(x+w/2-2,y-h-2,5,2,L2);caja(x,y,w,h,c);R(x+w*.3,y-h,2,h,HU);if(w>9)R(x+w*.62,y-h+4,3,3,AM)};
ORB.esc.hangar={w:420,perfil:[[62,20,40,4]],
fondo(w){const Y=-20;
 // la sala de embarque, con el portón corrido
 pared(0,-122,2,64,'#a08c84',Ky,4);techo(0,-128,66);R(62,-130,10,130,HU);R(62,-130,2,130,K1);R(69,-130,3,130,os(HU,.4));for(let y=-120;y<-10;y+=16)pg(AM,62,y+8,72,y,72,y+7,62,y+15);
 cart(NT('TIERRA','EARTH','TERRA'),38,-106,'#2f5f8f',HU);tl(HU,1,28,-88,40,-88,37,-91);L(40,-88,37,-85,HU);EQ(43,-93,10,Kn);EB(45,-92,5,6,VE);
 R(18,-66,38,28,L0);R(19,-65,36,26,Ka);for(let i=0;i<4;i++){R(21,-62+i*6,13,2,[CE,AM,CE,CE][i]);R(37,-62+i*6,9,2,L3);EQ(50,-63+i*6,4,i<2?VE:RJ)}lamp(38,-118,22);
 R(16,-12,44,3,K9);N(16,-12,44,Kx);for(const x of [19,55])R(x,-9,2,9,L2);valija(20,-12,11,8,'#c08a4c');dorm(46,-12,4);marco(0,-122,2);
 // pista: balizas, camión cisterna y su manguera
 for(let x=78;x<w-8;x+=26){const y=-perfilE(this,x);R(x,y-7,2,7,L3);R(x-1,y-9,4,3,NA)}
 R(104,Y-26,42,17,HU);EB(100,Y-26,12,17,HU);EB(138,Y-26,12,17,os(HU,.2));R(106,Y-26,38,3,K1);R(106,Y-13,38,4,AZ);R(120,Y-22,4,4,VI);R(102,Y-9,50,3,L2);for(const x of [112,125,146])rueda(x,Y-6,6);tl(Kd,2,146,Y-18,160,Y-6,172,Y-4,182,Y-22);
 // torre de servicio: escalera, ascensor y la manga por donde suben
 for(const x of [252,276])R(x,-150,4,130,Kl);R(252,-150,1,130,NA);for(let y=-146;y<Y-6;y+=18){R(252,y,28,2,'#8a4a30');L(256,y+2,275,y+17,K4);L(275,y+2,256,y+17,K4)}R(259,-64,14,20,HU);R(261,-61,10,14,K7);gen(266,-46,{p:2,c:AZ,k:HU,sit:1});
 R(222,-88,34,3,L2);R(222,-104,34,2,HU);R(222,-104,34,16,'#8fe4f622');for(let x=226;x<256;x+=8)R(x,-104,1,16,HU);R(232,-128,22,3,NA);
 // el cohete: cuerpo hueso y naranja, ojos de buey con los que ya subieron, tres patas
 const X=204;for(const d of [-1,1]){pg(d<0?NA:os(NA,.4),X+d*14,Y-46,X+d*34,Y-14,X+d*34,Y-2,X+d*27,Y-2,X+d*24,Y-14,X+d*12,Y-18);R(X+d*30-5,Y-3,11,3,L2)}
 for(let y=-165;y<Y-14;y++){const k=clamp((y+166)/62,0,1),r=rd(20*sqrt(k)*(y>Y-34?1-(y-Y+34)*.012:1));N(X-r,y,r*2,HU);N(X-r,y,r*.4,K1);N(X+r*.35,y,r*.65,os(HU,.22));N(X+r*.75,y,r*.25+1,os(HU,.45));if(y<-128||y>-60&&y<-54||y>Y-26){N(X-r,y,r*2,NA);N(X-r,y,r*.35,cl(NA,.35));N(X+r*.5,y,r*.5+1,os(NA,.35))}}
 for(const y of [-126,-86,-62])N(X-19,y,38,os(HU,.4));for(const [y,k] of [[-118,1],[-82,0]]){EQ(X-10,y,20,L2);EQ(X-8,y+2,16,K7);if(k){pg(GT[0],X-6,y+9,X-5,y+3,X-1,y+6);pg(GT[0],X,y+6,X+4,y+3,X+5,y+9);EB(X-6,y+6,12,9,GT[0]);R(X-4,y+9,1,2,INK);R(X+3,y+9,1,2,INK);P(X-1,y+11,RJ)}else for(const [a,c,q] of [[-5,PIE[1],K5],[1,PIE[0],Ke]]){EQ(X+a,y+6,6,c);R(X+a,y+6,6,2,q);P(X+a+1,y+9,INK);P(X+a+4,y+9,INK)}EB(X-7,y+3,5,3,'#ffffff66')}
 R(X+12,-104,7,17,K7);R(X+11,-105,1,18,L2);txt('7',X-3,-96,Kv,1);pg(L2,X-10,Y-14,X+10,Y-14,X+15,Y-4,X-15,Y-4);pg(L0,X-7,Y-10,X+7,Y-10,X+11,Y-4,X-11,Y-4);R(X-38,Y-1,76,3,L2);
 // los que despiden: tarima baja, abuela con pañuelo, chicos y un michi
 R(352,Y-8,58,8,'#7f98aa');N(352,Y-8,58,Kk);for(let x=354;x<408;x+=8)R(x,Y-6,5,4,'#5c7488');gen(360,Y-8,{casco:1,c:'#8a6aa0',k:HU,pe:K5,d:-1});gen(403,Y-8,{casco:1,c:'#4f8a78',k:AM,p:2,d:-1,br:[[-8,2],[7,1]]});michi(390,Y-8,{c:3});
 // pantalla de la cuenta, en su poste
 R(300,Y-70,3,70,L2);R(284,Y-94,36,26,L2);N(284,Y-94,36,L4);R(286,Y-92,32,22,NG);for(const x of [w-8]){R(x,Y-46,8,48,HU);R(x,Y-46,2,48,K1);R(x+6,Y-46,2,48,os(HU,.4));R(x-1,Y-50,10,4,L3);R(x+1,Y-55,6,5,Kt)}},
piso(w,h){piso(w,h,this,h=>{ // el foso de la llama y los tanques, con su relojera
 pg(Kc,166,18,242,18,230,40,286,54,286,18,310,18,310,74,206,70,176,46);pg('#ffb86030',172,18,236,18,222,40,184,40);for(let i=0;i<6;i++)R(170+i*12,20,8,3,L1);R(286,20,24,3,L1);
 sala(108,32,54,26,(x,y)=>{for(let i=0;i<2;i++){const X=x-26+i*20;R(X,y-20,19,20,i?NA:HU);EB(X,y-24,19,9,i?NA:HU);R(X+15,y-20,4,20,L1);EQ(X+4,y-15,9,L0);EQ(X+5,y-14,7,K0);L(X+8,y-11,X+10,y-13,RJ)}gen(x+20,y,{c:AZ,k:HU,p:1,d:-1,br:[[-6,8],[-5,13]]})},Ki);
 sala(318,42,78,24,(x,y)=>{R(x-34,y-9,40,2,Ky);michi(x-22,y-9,{c:4,sin:1});michi(x-6,y-9,{c:2,sin:1});R(x+14,y-18,20,14,L0);R(x+15,y-17,18,12,CE);EQ(x+20,y-15,8,AZ)})},{f:i=>i>110&&i<290})},
piezas:[{x:284,f:()=>S(62,54,()=>{ // carro de equipaje
  tabla(0,24,62);for(const [x,a,c] of [[2,18,'#e8445a'],[22,16,'#2f9ac0'],[40,20,'#ffb83c']]){R(x,28,a,17,c);R(x,28,a,2,cl(c,.4));R(x+a-2,28,2,17,os(c,.35));R(x+4,28,2,17,K3)}R(0,45,62,3,L2);for(const x of [8,46]){ruedita(x,45)}
  tabla(26,0,34);R(28,4,30,20,'#4ab86a');R(28,4,30,2,'#a8f0b0');R(55,4,3,20,'#2a7a48');R(33,4,3,20,K3);R(50,4,3,20,K3);EQ(39,9,9,Kn);EB(41,10,4,6,Kj)}),pl:[[1,27,30],[27,61,54]]}],
obst:[
 {b:'rl',n:8,v:33,fps:10,x:78,f:i=>memo('casco',()=>giro(7,(u,v,rr)=>v>4?Kk:u>-1&&v>-4&&v<4&&rr<44?(u>4?'#d8fbff':'#38b8e8'):abs(v+5)<1?Kz:K0))[i]}, // casco perdido
 {b:'fl',n:2,v:52,fps:12,y:[8,8],amp:1,hb:[14,9],x:246,f:i=>S(22,13,()=>{ // dron que filma la salida
  R(5,5,12,6,Km);R(5,5,12,2,'#ffa0a8');EQ(1,6,6,INK);EQ(2,7,3,'#6affea');for(const x of [3,17]){R(x,2,2,4,L3);i?N(x-3,1,8,K0):N(x-1,1,4,K0)}R(8,11,2,2,K2);R(13,11,2,2,K2)})},
 {b:'st',hb:[14,12],x:152,f:()=>S(17,16,()=>{ // cono con baliza prendida
  R(0,13,17,3,'#e8481c');pg('#ff7a2a',3,13,7,3,10,3,14,13);pg(K0,5,9,6,6,11,6,12,9);R(6,0,5,4,Kj);N(7,0,2,K0)})}],
vivo(w,t){const Y=-20,s=fl(t),n=fl(t*3)%2;
 txt(String(9-s%10),303,Y-88,s%2?AM:CE,3,.5);N(288,Y-72,28-s%10*3,VE);
 for(let i=0;i<9;i++){const m=(t*.32+i*.111)%1,r=3+fl(m*7);V('vap'+r,r*2,r*2,()=>EQ(0,0,r*2,'#e4ecfa50'),204+(i%2?1:-1)*(12+m*34)-r,Y-3-r-m*5)} // vapor
 V('pan'+n,30,34,()=>{gen(12,33,{casco:1,c:NA,k:HU,la:1,pe:Kl,br:[[-6,14],[8,n?0:2]]});n?pg(HU,20,9,28,6,27,12,21,12):pg(HU,20,11,28,13,25,18,20,14)},364,Y-41);
 const m=(t*.16)%1,X=226+m*26;V('sube'+n,18,24,()=>{gen(9,23,{casco:1,c:AZ,k:AM,p:1,d:-1,br:[[-5,14],[5,14]]});if(n)R(6,22,2,2,L2);valija(12,23,6,6,RJ)},251-m*26-9,-111);
 if(fl(t*2)%2)for(const [x,y] of [[254,-152],[278,-152],[203,-168]])luz(x,y)}
};

/* cola: el paseo de los que miran la Tierra. Bancos, faroles y canteros con campana de vidrio */
ORB.esc.cola={w:240,
fondo(w){bocha(20,2,12,'#9a98a4');bocha(140,2,9);bocha(152,1,6,MT);bocha(228,2,10,L1);
 for(let x=0;x<w;x+=20){R(x+9,-12,2,12,L3);R(x+8,-13,4,2,NA)}N(0,-10,w,L4);N(0,-6,w,L1);
 for(const [x,c] of [[104,VE],[216,'#d880b0']]){R(x-9,-6,18,6,HU);N(x-9,-6,18,K1);R(x-9,-2,18,2,NA);for(let i=0;i<5;i++){const h=5+hs(i,x)*6;L(x-6+i*3,-7,x-6+i*3,-7-h,'#4a9a4a');EQ(x-7+i*3,-9-h,4,i%2?c:cl(c,.35))}EB(x-10,-24,20,24,(i,j)=>j>17?null:i<4&&i>1&&j>5?'#ffffffa0':'#a8ecff2a')}
 for(const x of [60,180]){R(x-1,-50,3,50,L3);R(x-1,-50,1,50,L4);R(x-4,-3,9,3,L2);R(x-7,-52,15,3,HU);R(x-5,-49,11,2,Kt);halo(x+1,-46,20,K7,'1c');pg('#ffe8a814',x-5,-47,x+7,-47,x+20,0,x-18,0)}
 const banco=(x,c)=>{R(x-18,-8,36,3,c);N(x-18,-8,36,cl(c,.4));R(x-18,-16,36,3,c);for(const a of [-15,13])R(x+a,-16,2,16,L2)};
 banco(34,Kd);gen(27,0,{sit:2,casco:1,p:1,c:AZ,k:HU});gen(41,0,{sit:2,casco:1,p:0,c:'#c8607a',k:AM,la:1,d:-1});banco(158,Kf);gen(150,0,{sit:2,casco:1,p:2,c:Kh,k:HU,pe:K5});michi(165,-8,{c:0});michi(84,0,{c:3});rueda(196,-5,5)},
piso(w,h){piso(w,h,this,h=>{ // el trencito que une los módulos
 R(0,40,w,26,Kc);R(0,40,w,2,L1);R(0,66,w,3,L1);N(0,66,w,L4);for(let x=10;x<w;x+=30){R(x,42,3,24,Kp);R(x+12,43,8,2,K7);halo(x+16,46,10,K7,'18')}
 for(const [x,c] of [[56,NA],[106,HU],[156,HU]]){R(x,48,47,15,c);R(x,48,47,2,cl(c,.5));R(x,59,47,2,x<99?HU:NA);R(x+47,57,3,2,L2);for(let i=0;i<3;i++){R(x+5+i*14,51,10,7,K7);const k=i+x;if(k%4){EQ(x+7+i*14,53,5,PIE[k%4]);N(x+7+i*14,53,5,L0)}else{EB(x+7+i*14,53,7,5,GT[i]);P(x+7+i*14,52,GT[i]);P(x+13+i*14,52,GT[i])}}for(const a of [6,36])EQ(x+a,61,6,NG)}})},
vivo(w,t){const n=fl(t*2.4)%2;V('col'+n,26,30,()=>gen(11,28,{casco:1,c:HU,k:RJ,p:3,br:[[-6,14],[8,n?1:4]]}),114,-28);
 for(let i=0;i<6;i++){const m=(t*.05+hs(i,95))%1;P(hs(i,96)*w,-20-m*60,Kk)}if(fl(t)%3)P(88,-7,INK)}
};
}


/* ============ Órbita Violeta, la calle: la parada bajo las cúpulas, el plato que escucha el cielo y la cancha donde todos saltan altísimo ============ */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+2.3)*43758.5453;return q-fl(q)};
const V=(k,w,h,f,x,y)=>D(memo(k,()=>draw(w,h,f)),x,y); // pose horneada
const EQ=(x,y,d,c)=>EB(x,y,d,d,c),NT=(...a)=>words280(...a);
const L1='#8c8a94',L2='#5c5a68',L3='#c8c6cc',L4='#eceaf0',L0='#36344a',NG='#1c1c2c',CI='#0b0b16',HU='#ece6d8',NA='#f08a3c',VI='#6ad8e8',VE='#6ab85a',AM='#ffcf5a',RJ='#e0564a',AZ='#3f78c0',CE='#8fe4f6',MT='#a8a4b0';
const K0='#ffffff',K1='#fffdf4',K3='#fff4d8',K5='#e8e4ec',K6='#ffc08a',K7='#ffe0a0',K8='#d8d4dc',Ka='#1c2a3c',Kc='#2c2434',Kd='#c8703c',Ke='#4a3440',Kf='#4f7f96',Kj='#ffe94d',Kl='#c8683c',Km='#e8344a',Kt='#fff0b8',Kv='#a8482c',Ky='#a86a44',Kz='#ff5a4a',Q2='#c8a070'; // colores que se repiten
const N=(x,y,w,c)=>R(x,y,w,1,c); // filo de un píxel
const os=(c,k=.25)=>mix(c,NG,k),cl=(c,k=.25)=>mix(c,K1,k);
const halo=(x,y,r,c=K6,a='1a')=>{for(const k of [1,.68,.4])EQ(x-r*k,y-r*k,r*k*2,c+a)};

const cart=(s,x,y,c='#2c3a5c',f=HU,k=1)=>{const w=tw(s,k)+10,a=rd(x-w/2);R(a-1,y-1,w+2,5*k+8,L2);R(a,y,w,5*k+6,c);N(a,y,w,cl(c,.3));txt(s,x,y+3,f,k,.5);P(a+1,y+1,L3);P(a+w-2,y+1,L3)};
const PIE=['#f0c49a','#c98a5c','#8a5a40',Kt];
const gen=(x,y,o={})=>{const d=o.d||1,p=PIE[o.p||0],c=o.c||HU,k=o.k||NA,T=y-(o.sit?16:21),pe=o.pe||Ke,B=o.br||[[-5,14],[5,14]],pi=o.pant||os(c,.18);
  if(o.moch){R(x-d*4-3,T+7,6,10,L3);N(x-d*4-3,T+7,6,L4);N(x-d*4-3,T+13,6,L2)}
  if(B[0]){L(x-3,T+9,x+B[0][0],T+B[0][1],os(c,.3),2);R(x+B[0][0],T+B[0][1],2,2,o.casco?L3:p)}
  if(o.sit){R(x-3,T+13,8,3,pi);R(x+(d>0?3:-5),T+13,3,o.sit===2?3:7,pi)}else{R(x-3,T+15,3,5,pi);R(x+1,T+15,3,5,os(pi,.15));N(x-4+(d>0?1:0),T+20,3,L0);N(x+(d>0?1:0),T+20,4,L0)}
  R(x-4,T+8,8,8,c);R(x-4,T+8,1,8,cl(c,.3));R(x+3,T+8,1,8,os(c,.28));N(x-4,T+12,8,k);P(x+d,T+9,k);
  if(o.la)R(x-(d>0?4:-1),T+3,3,8,pe);EB(x-4,T,8,8,p);R(x-4,T,8,2,pe);N(x-3,T-1,6,pe);R(d>0?x-4:x+2,T+1,2,4,pe);if(o.z){N(x+(d>0?0:-3),T+4,1,INK);N(x+(d>0?2:-1),T+4,1,INK)}else{R(x+(d>0?0:-2),T+3,1,2,INK);R(x+(d>0?3:-4),T+3,1,2,INK)}if(o.bar)R(x+(d>0?-1:-4),T+6,5,3,o.bar);
  if(o.go){R(x-4,T-1,8,3,o.go);N(d>0?x+3:x-6,T+1,3,o.go)}
  if(o.casco){EQ(x-6,T-2,12,'#bfeef822');for(const [a,b,w,h] of [[-3,-3,6,1],[-5,-2,2,1],[3,-2,2,1],[-6,-1,1,8],[5,-1,1,8]])R(x+a,T+b,w,h,'#dff6fa');R(x-4,T,1,3,K0);R(x-5,T+7,10,2,L3);N(x-5,T+7,10,L4)}
  if(B[1]){L(x+2,T+9,x+B[1][0],T+B[1][1],cl(c,.1),2);R(x+B[1][0],T+B[1][1],2,2,o.casco?L4:p)}};
const GT=['#e09a54','#5a6080',HU,MT,'#9a6c50'];
const michi=(x,y,o={})=>{const c=GT[o.c||0],l=cl(c,.5),s=os(c,.32),h=o.pie?19:15,T=y-h,m=o.m;tl(s,2,x+4,y-2,x+8,y-3,x+9,y-9);if(o.pie){R(x-4,y-5,3,5,c);R(x+1,y-5,3,5,c);R(x-4,T+9,8,7,m||c)}else EB(x-5,y-8,11,8,m||c);if(!m)EB(x-2,y-7,5,5,l);else N(x-3,T+11,7,cl(m,.4));
  pg(c,x-6,T+4,x-6,T-2,x-1,T+1);pg(c,x+1,T+1,x+6,T-2,x+6,T+4);P(x-5,T,'#e8a0a0');P(x+4,T,'#e8a0a0');EB(x-6,T,12,9,c);R(x-1,T,2,2,s);EB(x-3,T+4,6,4,l);if(o.z){N(x-4,T+4,2,INK);N(x+2,T+4,2,INK)}else{R(x-4,T+3,1,2,INK);R(x+3,T+3,1,2,INK)}N(x-1,T+5,2,'#d0606a');
  if(!o.sin){EB(x-8,T-4,16,14,'#bfeef820');for(const [a,b,w,q] of [[-4,-4,8,1],[-6,-3,2,1],[4,-3,2,1],[-7,-2,1,2],[6,-2,1,2],[-8,0,1,6],[7,0,1,6]])R(x+a,T+b,w,q,'#d8f2f8');R(x-6,T-1,1,3,K0);R(x-6,T+9,12,2,L3);N(x-6,T+9,12,L4)}
  (o.br||[]).forEach((q,i)=>{L(x+(i?3:-4),T+11,x+q[0],T+q[1],m||c,2);R(x+q[0],T+q[1],2,2,l)})};
const dorm=(x,y,k=0)=>{const c=GT[k],s=os(c,.3);EB(x-8,y-7,16,8,c);R(x,y-7,1,3,s);R(x+3,y-7,1,3,s);tl(s,2,x+7,y-2,x+2,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);N(x-9,y-4,2,INK);N(x-5,y-4,2,INK);P(x-6,y-2,'#c8646a')};
const rueda=(x,y,r,c=L3)=>{EQ(x-r,y-r,r*2,L0);EQ(x-r+1,y-r+1,r*2-2,(i,j)=>(i+j)%3===0||(i-j+60)%3===0?c:L2);EQ(x-r*.45,y-r*.45,r*.9,NA);EQ(x-r*.22,y-r*.22,r*.45,HU)};
const tabla=(x,y,w)=>{R(x,y,w,4,K3);N(x,y,w,CREAM);N(x,y+3,w,Ky)}; // lo que se pisa
const caja=(x,y,w,h,c=MT)=>{R(x,y-h,w,h,c);N(x,y-h,w,cl(c,.45));R(x,y-h,1,h,cl(c,.25));R(x+w-2,y-h,2,h,os(c,.3));N(x+2,y-h+3,w-5,os(c,.25));N(x,y-1,w,os(c,.45))};
const bocha=(x,y,r,c=L1)=>EB(x-r,y-r*1.3,r*2,r*1.7,(i,j)=>{const u=i/r-1,v=j/r-.8;return u*.8+v>.55?os(c,.62):u*.8+v>.1?os(c,.28):u+v<-.9?cl(c,.45):cl(c,.12)});
const valija=(x,y,w,h,c)=>{R(x+w/2-2,y-h-2,5,2,L2);caja(x,y,w,h,c);R(x+w*.3,y-h,2,h,HU);if(w>9)R(x+w*.62,y-h+4,3,3,AM)};
/* ---------- piezas de la calle ---------- */
const redondel=(x,y,r,f)=>D(draw(r*2,r,()=>{g.translate(r,r);f();g.globalCompositeOperation='destination-out';for(let j=0;j<r;j++){const k=rd(sqrt(max(0,r*r-(r-j-.5)**2)));R(-r,j-r,r-k,1,'#000');R(k,j-r,r-k,1,'#000')}g.globalCompositeOperation='source-over'}),x-r,y-r); // media esfera recortada: 0,0 es el centro de la base
// cúpula de vidrio: f pinta lo de adentro; costillas de hueso, zócalo y baliza
const cupula=(x,y,r,f)=>{redondel(x,y,r,()=>{R(-r,-r,r*2,r,'#2f5870');for(let i=0;i<5;i++)EB(-r*(1-i*.16),-r*(.94-i*.17),r*2*(1-i*.16),r*1.9,'#5a9ab014');f();pg('#ffffff26',-r*.62,0,-r*.2,-r,-r*.02,-r,-r*.4,0);pg('#ffffff1c',-r*.28,0,r*.1,-r,r*.16,-r,-r*.2,0)});
 for(const k of [.42,.8])for(let i=0;i<=90;i++){const a=PI*i/90;R(x+cos(a)*r*k,y-sin(a)*r,1,1,'#c8dce480')}N(x-r*.86,y-r*.5,r*1.72,'#c8dce470');
 for(let i=0;i<=r*4;i++){const a=PI*i/(r*4),X=x+cos(a)*r,Y=y-sin(a)*r;R(X-1,Y-2,3,3,a>1.3?HU:os(HU,.18));P(X,Y-2,a>1.1?K1:HU)}EQ(x-4,y-r-6,9,NA);EB(x-3,y-r-5,4,3,K6)};
const zocalo=(x,w,h,c=HU)=>{R(x,-h,w,h,os(c,.12));N(x,-h,w,K1);R(x,-h+1,w,1,c);N(x,-2,w,os(c,.4));for(let i=8;i<w-4;i+=16){R(x+i,-h+3,1,h-5,os(c,.3));P(x+i+3,-h+4,os(c,.4))}};
const follaje=(x,y,r,n,s)=>{for(let i=0;i<n;i++){const a=hs(i,s)*6.28,q=sqrt(hs(i,s+3)),X=x+cos(a)*q*r,Y=y+sin(a)*q*r*.6,u=(Y-y)/r-.25*(X-x)/r*-1;EB(X-4,Y-3,8,6,u<-.22?'#8ad070':u<.12?VE:u<.35?'#4a9450':'#347248')}};
const pelo=(x,y)=>P(x,y,'#e8a050');
const veloC=w=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';for(let i=0;i<4;i++)R(-8,-60+i*14,w+16,60-i*14,'#5a4a86'+'16');g.globalCompositeOperation=q}; // aire detrás de lo que se juega
const suelo=(w,l)=>{for(const [x,r,c] of l)bocha(x,1,r,c||'#8a8698');for(let i=0;i<w/16;i++){const x=hs(i,w)*w;R(x,-1,3+hs(i,3)*5,1,'#b4b0c0')}};
const guirnalda=(x,y,X,Y,b,n)=>{let p=null;for(let i=0;i<=n*3;i++){const u=i/(n*3),q=[x+(X-x)*u,y+(Y-y)*u+4*b*u*(1-u)];if(p)L(p[0],p[1],q[0],q[1],'#5c5a78');p=q}for(let i=1;i<n;i++){const u=i/n,a=rd(x+(X-x)*u),c=rd(y+(Y-y)*u+4*b*u*(1-u));R(a,c,1,2,L2);EQ(a-1,c+2,4,[AM,K6,CE][i%3])}};

/* == LA PARADA: la plaza bajo la cúpula, la peluquería y el ómnibus de seis ruedas == */
const T1={w:320,
fondo(w){
 suelo(w,[[2,8],[121,7],[236,8],[318,9]]);
 // tanque de aire del barrio, detrás del túnel
 for(const x of [124,137,150]){R(x,-84,3,84,L1);N(x,-84,3,L3)}for(const y of [-70,-46]){L(125,y,151,y+22,L2);L(151,y,125,y+22,L2)}N(124,-46,29,L3);EB(118,-124,40,42,(i,j)=>{const u=i/20-1,v=j/21-1,k=u*.7+v*.7;return j>18&&j<23?(k>.3?os(NA,.35):NA):k<-.6?K1:k<.1?HU:k<.5?os(HU,.2):os(HU,.42)});R(136,-130,4,7,L2);R(133,-131,10,2,L3);txt('O2',138,-116,Kf,1,.5);R(156,-84,2,82,L3);for(let y=-80;y<-4;y+=6)R(154,y,6,1,L3);
 // la plaza: un árbol de verdad, un banco y el arenero
 cupula(60,-10,54,()=>{R(-54,-8,108,8,'#4a8a50');N(-54,-8,108,'#86c46a');for(let i=0;i<22;i++)R(-50+i*4.7,-9-hs(i,4)*2,1,2,'#86c46a');pg('#6a4a3c',-6,-7,-3,-24,-14,-36,-11,-37,0,-27,8,-37,11,-36,4,-23,6,-7);L(-3,-22,-3,-8,'#8a6450');L(10,-34,28,-36,'#6a4a3c',2);follaje(-2,-40,25,46,3);follaje(20,-37,13,16,8);for(let i=0;i<7;i++)EQ(-20+hs(i,31)*42,-46+hs(i,32)*16,3,RJ);
  R(-44,-14,18,2,'#a8683c');R(-44,-19,18,2,'#a8683c');for(const a of [-42,-29])R(a,-19,2,12,L2);gen(-38,-7,{sit:1,p:2,c:'#7a9ac0',k:HU,pe:K5,br:[[-4,13],[7,12]]});R(-33,-16,5,4,HU);michi(38,-7,{c:3,sin:1});EB(22,-9,9,4,Q2)});
 zocalo(2,116,12);for(const x of [14,40,84])R(x,-9,14,5,'#9adcf0');R(56,-20,14,20,Kf);R(56,-20,14,2,HU);R(54,-22,18,2,NA);EB(59,-16,8,7,CE);R(66,-9,2,3,AM);
 // túnel con ventanas
 R(116,-24,54,20,os(HU,.14));N(116,-24,54,K1);R(116,-6,54,2,os(HU,.42));for(const x of [122,138,154]){R(x,-19,11,9,L2);R(x+1,-18,9,7,'#e8a860');N(x+1,-18,9,K7)}for(const x of [118,166])R(x,-26,4,24,NA);R(128,-4,5,4,L2);R(152,-4,5,4,L2);
 // la peluquería: el pelo cortado no cae, queda flotando
 cupula(196,-10,31,()=>{R(-31,-31,62,31,'#c8876a30');R(-24,-20,12,14,HU);R(-23,-19,10,11,CE);N(-24,-6,14,'#a8683c');for(let i=0;i<3;i++)R(-23+i*4,-9,2,3,[RJ,AM,VE][i]);R(-3,-4,10,4,L2);R(1,-7,3,4,L3);R(-4,-9,12,3,RJ);R(6,-18,2,10,RJ);gen(1,-1,{sit:1,d:-1,p:0,c:HU,k:'#a8d0dc',pe:Kl,br:[null,null]})});
 zocalo(162,68,12);cart(NT('PELUQUERÍA','BARBER SHOP','BARBEARIA'),196,-11,'#8a3a3c',HU);for(const x of [166,226])for(let i=0;i<5;i++)R(x-2,-34+i*4,4,4,[HU,RJ,HU,AZ][i%4]);
 // la parada y el ómnibus
 R(242,-78,3,78,L2);R(242,-78,1,78,L4);R(242,-77,46,2,L2);for(const x of [252,284])R(x,-76,1,3,L2);cart(NT('PARADA','BUS STOP','PARADA'),268,-74,'#2f5f8f',HU);R(237,-60,13,17,HU);for(let i=0;i<4;i++)N(239,-57+i*3,9-i%2*3,i?L1:RJ);
 L(250,-14,316,-14,L0,3);pg(HU,250,-14,250,-40,254,-44,303,-44,313,-36,317,-26,317,-14);N(254,-44,49,K0);R(250,-20,67,5,NA);N(250,-20,67,K6);R(250,-15,67,3,L2);for(let i=0;i<4;i++){const x=266+i*10;R(x,-39,8,12,Ka);EB(x+1,-35,6,7,[PIE[1],GT[1],PIE[0],PIE[2]][i]);if(i===1){pg(GT[1],x+1,-32,x+1,-37,x+4,-34);pg(GT[1],x+3,-34,x+6,-37,x+6,-32)}else R(x+1,-35,6,2,[Ke,0,K5,Kc][i]);P(x+2,-31,INK);P(x+5,-31,INK);R(x,-39,8,2,'#ffffff30')}
 R(253,-38,10,24,Kf);R(254,-37,8,12,CE);R(260,-24,2,4,AM);pg('#3a6a80',306,-39,312,-34,315,-27,306,-27);pg(CE,307,-37,311,-33,313,-28,307,-28);R(314,-22,4,4,Kt);rueda(260,-7,7);rueda(280,-7,7);rueda(305,-7,7);txt('5',297,-26,Kv,1,0);
 N(256,-48,42,L3);for(const x of [257,275,296])R(x,-48,1,4,L2);valija(258,-48,11,7,'#c08a4c');valija(271,-48,8,9,AZ);dorm(292,-48,0);L(303,-44,305,-58,L3);EQ(304,-61,4,RJ);
 gen(229,0,{casco:1,p:0,c:'#8a6aa0',k:HU,pe:K5,br:[[-5,14],[5,14]]});R(233,-7,7,7,'#d8b070');R(235,-11,2,5,VE);N(234,-9,4,L2);
 veloC(w)},
vivo(w,t){const a=sin(t*1.7)*.5,x=81,y=-45,X=x+sin(a)*25,Y=y+cos(a)*25; // la hamaca del árbol
 for(let k=0;k<6;k++)for(const d of [-3,3])R(x+d+(X-x)*k/6,y+k*(Y-y)/6,1,5,Q2);V('ham'+(a>0?1:0),20,24,()=>{const k=a>0;R(5,14,11,2,'#a8683c');R(7,6,6,8,RJ);EB(6,-0,8,8,PIE[1]);R(6,0,8,2,Kc);R(k?6:12,1,2,4,Kc);P(k?10:8,4,INK);P(k?12:6,4,INK);L(9,13,k?16:3,k?14:18,'#4a5a90',2)},X-10,Y-14);
 const n=fl(t*4)%2;V('pel'+n,26,28,()=>{gen(9,27,{p:1,c:HU,k:'#c8607a',pe:Kc,la:1,br:[[-3,14],[8,n?7:9]]});R(18,n?5:7,4,1,L4);R(18,n?8:8,4,1,L4)},177,-38);for(let i=0;i<7;i++)pelo(188+hs(i,61)*22+sin(t+i)*2,-34+hs(i,62)*9+sin(t*.7+i*2)*2);
 // la chica que salta en la Luna: rebota en el techo de la peluquería y baja despacio
 const k=(t*.42)%1,h=k<.8?4*(k/.8)*(1-k/.8)*46:0;V('nen'+(h>2?1:0),24,28,()=>gen(11,26,{casco:1,moch:1,p:3,c:AM,k:RJ,la:1,br:h>2?[[-7,2],[7,1]]:[[-5,14],[6,13]]}),185,-26-46-h);
 if(fl(t*2)%2){R(258,-38,1,1,K0);EQ(304,-61,4,Kz)}if(sin(t*3)>0)EQ(134,-135,7,'#ff7a6a60')},
piezas:[{x:114,f:()=>S(46,54,()=>{ // ladrillos de polvo de luna, embalados
  const l=(x,y,w,h)=>{R(x,y,w,h,'#a8a4c0');for(let j=0;j*6<h;j++)for(let i=-(j%2)*5;i<w;i+=11){const a=max(0,i),b=min(w,i+10);if(b>a){R(x+a,y+j*6,b-a,5,(i+j)%3?'#d8d4ea':'#c0bcd8');N(x+a,y+j*6,b-a,K0)}}};
  l(1,28,44,21);l(18,4,26,20);for(const x of [8,34]){R(x,28,3,21,'#ff8a3c')}R(29,4,3,20,'#ff8a3c');R(0,49,46,2,Q2);for(const x of [2,20,38])R(x,51,6,3,Ky);tabla(0,24,46);tabla(16,0,30)}),pl:[[0,16,30],[17,45,54]]}],
obst:[
 {b:'wk',v:27,n:2,fps:7,x:34,hb:[13,14],f:i=>S(18,18,()=>{ // la valija que se fue sin su dueño
  R(11,0,1,6,L3);R(14,0,1,6,L3);R(10,0,6,2,Kz);R(1,5,15,10,'#20c0b0');R(1,5,15,2,'#a0fff0');R(14,5,2,10,'#127a78');R(5,5,2,10,Kj);R(8,9,5,4,Km);P(10,10,K0);EB(-0,7,4,3,K0);P(1,8,INK);for(const x of [2,10]){EQ(x,13,5,INK);P(x+(i?1:3),i?14:16,K0)}})},
 {b:'st',x:96,hb:[12,13],f:()=>S(16,18,()=>{ // las compras que alguien dejó en el piso
  L(5,8,2,0,'#ffb84a',3);L(4,6,3,2,K7);EQ(8,2,7,Km);P(10,4,K0);R(12,1,2,3,'#4ac86a');R(6,3,3,6,'#4ac86a');R(1,7,14,11,'#ffd8a0');pg('#ffd8a0',1,7,3,5,5,7,8,5,10,7,13,5,15,7);R(12,8,3,10,'#d8a060');R(4,10,7,5,Km);txt('5',6,10,K0)})}
]};

/* == LA ESCUCHA: el plato que escucha el cielo y los que acampan para no perderse nada == */
const plato=(cx,cy,A,B,nx,ny)=>{const ux=-ny,uy=nx,q=A+6;for(let y=-q;y<q;y++)for(let x=-q;x<q;x++){const p=(x*ux+y*uy)/A,v=x*nx+y*ny,r=p*p+(v/B)**2;
  if(r<1){const e=p*p+(v/B+.12)**2,k=p*.55-v/B*.5,m=((Math.atan2(v/B,p)+7)*12/6.283)%1;P(cx+x,cy+y,r>.93?K1:e<.02?L2:m<.05&&r>.08?'#b0acbc':k<-.35?'#9a96a8':k<0?'#bcb8c6':k<.3?L3:L4)}
  else if(v<0&&p*p<1){const d=-v/(B*2.1);if(p*p+d*d<1){const m=((p+1)*5)%1;P(cx+x,cy+y,m<.1?L1:d>.55?'#3e3c54':p>.35?'#4a4860':'#6a6880')}}}};
const carpa=(x,w,h,c)=>{EB(x-w/2,-h,w,h*2,(i,j)=>{if(j>=h)return null;const u=i/w-.5,v=j/h,s=abs((i/w*4+v*.0)%1-.5)>.44;return s?os(c,.3):u<-.22?cl(c,.28):u>.24?os(c,.24):c});pg(K7,x-7,0,x,-h*.7,x+7,0);pg(K6,x-4,0,x,-h*.45,x+4,0);pg(os(c,.38),x+7,0,x,-h*.7,x+11,-3,x+12,0);L(x-w/2,-1,x-w/2-6,1,L3);L(x+w/2,-1,x+w/2+6,1,L3)};
const T2={w:310,
fondo(w){
 suelo(w,[[4,9],[98,6],[182,7],[300,10]]);halo(32,-12,34,K7,'14');halo(80,-10,26,K7,'14');
 // el plato y su pie: horquilla, torre y la cabina de los que escuchan
 for(const d of [-1,1]){L(226+d*20,-28,226+d*7,-62,L1,4);L(226+d*20,-28,226+d*7,-62,L3)}for(let i=0;i<3;i++)N(226-17+i*4,-36-i*9,34-i*8,L2);R(217,-68,18,9,L2);N(217,-68,18,L3);EQ(219,-70,14,NA);EQ(223,-66,6,HU);
 plato(212,-86,54,22,-.5,-.866);const X=212-24,Y=-86-42;for(const [a,b] of [[-44,24],[42,-24],[6,17]])L(212+a,-86+b,X,Y,L1);R(X-4,Y-4,8,8,NA);R(X-4,Y-4,8,2,K6);R(X-1,Y-9,2,5,L3);
 R(184,-30,84,30,os(HU,.1));N(184,-30,84,K0);R(184,-29,84,2,HU);R(260,-30,8,30,os(HU,.32));R(184,-9,84,3,NA);N(184,-6,84,L2);R(184,-2,84,2,L1);for(const x of [181,266])R(x,-32,5,32,L1),N(x,-32,5,L4);
 R(190,-26,36,15,L0);R(191,-25,34,13,'#24405c');R(196,-15,28,3,L2);gen(202,-12,{sit:1,p:1,c:VE,k:HU,pe:Kc,br:[null,[8,10]]});R(196,-28,2,5,RJ);R(202,-29,6,1,RJ);R(184,-12,44,3,HU);
 R(232,-25,16,25,Kf);R(233,-24,14,22,'#3a6a80');EQ(236,-21,8,CE);R(244,-11,2,3,AM);R(230,-27,20,2,NA);txt('24',254,-21,Kv,1,0);R(252,-30,3,-8,L2);for(let y=-28;y<-2;y+=5)R(273,y,6,1,L3);R(272,-34,1,34,L3);R(279,-34,1,34,L3);
 // las carpas, el poste de la guirnalda y el pizarrón de lo que ya se oyó
 carpa(34,50,31,NA);carpa(80,38,24,'#4aa0b0');R(6,-64,2,64,L3);R(5,-66,4,3,NA);guirnalda(7,-62,184,-30,20,12);
 R(127,-68,34,25,Kv);R(128,-67,32,23,'#2a3a48');for(const x of [131,155])R(x,-43,2,43,Ky);txt('BIP',132,-64,K1);txt('BIP',132,-57,K1);txt('MIAU',132,-50,AM);R(147,-62,9,1,VE);R(147,-55,6,1,VE);
 // en la manta: una familia con auriculares
 pg('#c8607a',96,0,100,-4,138,-4,136,0);for(let i=0;i<5;i++)R(101+i*8,-3,3,3,HU);gen(108,-3,{sit:1,casco:1,p:0,c:AZ,k:HU,br:[[-4,13],[6,13]]});gen(124,-3,{sit:1,casco:1,p:2,c:RJ,k:AM,la:1,d:-1});R(112,-8,6,5,L2);R(113,-7,4,2,VE);
 // la que mira por el telescopio chico, y el gato que le tapa la lente
 L(290,-14,284,0,L3,2);L(290,-14,297,0,L3,2);L(290,-14,290,0,L2);L(296,-10,279,-24,HU,5);L(281,-22,278,-25,VI,5);gen(303,0,{casco:1,d:-1,p:3,c:'#7a9a50',k:HU,la:1,br:[[-5,12],[5,14]]});
 dorm(248,-31,2);veloC(w)},
vivo(w,t){ // las ondas que llegan al plato
 const on=k=>memo('ond'+k,()=>draw(52,38,()=>{for(let i=-20;i<=20;i++){const b=i*i*.016;R(26+i*.866-b*.5,19-i*.5-b*.866+4,2,2,['#8fe4f670','#8fe4f6c0','#ffffffd0'][k])}}));
 for(let i=0;i<3;i++){const u=(t*.4+i/3)%1,d=64*(1-u);D(on(u>.66?2:u>.33?1:0),181-d*.5-26,-122-d*.4-19)}
 for(let i=0;i<14;i++){const h=1+abs(sin(t*5+i*.9)*sin(t*1.3+i*.4))*7;R(209+i,-19-h/2,1,h,i%5?VE:AM)} // lo que se oye
 const n=fl(t*2.2)%2;V('gor'+n,24,26,()=>{const c=n;michi(10,25,{c:0,sin:1,z:c})},60,-26+0);
 V('som'+n,14,14,()=>{EB(3,5,8,8,'#a8602c');pg('#a8602c',3,8,3,n?1:2,7,6);pg('#a8602c',7,6,11,n?1:2,11,8)},27,-14);
 V('sue'+(fl(t*1.3)%3),12,20,()=>{for(let i=0;i<=fl(t*1.3)%3;i++)txt('Z',i*4,14-i*6,K8)},254,-56);
 if(sin(t*4)>0)EQ(186,-140,5,Kz);if(fl(t*1.5)%3)R(300,-9,1,1,K0);
 const q=(t*.5)%1;R(110+q*4,-26-q*12,1,3,AM);R(111+q*4,-26-q*12,3,1,AM);EQ(108+q*4,-24-q*12,3,AM)},
piezas:[{x:136,f:()=>S(48,30,()=>{ // el cajón de los equipos: perillas, parlantes y luces
  tabla(0,0,48);R(1,4,46,22,'#5a4ac0');R(1,4,46,2,'#a89aff');R(44,4,3,22,'#352a80');for(const x of [2,30]){EQ(x,8,14,INK);EQ(x+2,10,10,'#ff8a3c');EQ(x+5,13,4,K7)}R(17,8,12,9,Ka);tl(Kj,1,17,13,20,13,21,9,23,16,25,11,26,13,28,13);for(let i=0;i<3;i++)EQ(17+i*4,19,3,[Kz,Kj,'#7aff8a',CE][i]);for(const x of [1,40])R(x,26,7,4,INK)}),pl:[[0,48,30]]}],
obst:[
 {b:'hp',n:2,v:24,bh:15,per:.85,fps:6,hb:[12,14],x:86,f:i=>S(16,19,()=>{ // el trípode que salta detrás de su foto
  const y=i?0:1;for(const [a,b] of [[1,i?16:18],[8,18],[14,i?16:18]])L(8,9+y,a,b,'#ffd24a',2);R(3,1+y,11,8,Km);R(3,1+y,11,2,'#ffa0a8');EQ(0,2+y,7,K0);EQ(1,3+y,5,'#2a4a8a');P(2,4+y,CE);R(9,-0+y,4,1,K0);R(11,4+y,2,2,Kj)})},
 {b:'rl',n:8,v:33,fps:10,x:240,f:i=>memo('bob',()=>giro(7,(u,v,rr)=>rr>40?'#ffb84a':rr>30?'#c8701c':rr<5?INK:u>1&&v<-1?'#ffe0a0':((rr/9|0)%2?'#2f8ae8':'#1c5ab0')))[i]} // bobina de cable
]};

/* == LA CANCHA: acá el aro está altísimo, porque todos saltan altísimo == */
const aro=(x,d)=>{R(x-2,-112,4,112,L1);R(x-2,-112,1,112,L4);R(x-4,-14,9,14,NA);N(x-4,-14,9,K6);R(x-5,-3,11,3,L2);L(x,-96,x+d*10,-104,L2,2);R(d>0?x+9:x-12,-124,3,30,K1);R(d>0?x+12:x-13,-124,1,30,L1);R(d>0?x+10:x-11,-112,1,10,RJ);const a=d>0?x+13:x-27;R(a,-102,14,2,Kd);for(let i=0;i<5;i++){L(a+1+i*3,-100,a+3+i*2,-91,HU);}N(a+2,-96,10,HU)};
const T3={w:320,
fondo(w){
 suelo(w,[[3,7],[60,5],[258,6],[317,8]]);
 // tribuna de tres filas, llena
 for(const x of [96,226]){R(x,-78,3,78,L1);R(x,-78,1,78,L4);pg(x<99?RJ:AZ,x+3,-78,x+17,-74,x+3,-69);pg(x<99?NA:CE,x+3,-68,x+13,-64,x+3,-60)}
 for(let j=2;j>=0;j--){const y=-8-j*13,x0=84+j*5,n=9-j;R(x0-4,y,156-j*10,8+j*13,j%2?'#5c5a78':'#6a6886');R(x0-4,y,156-j*10,2,HU);N(x0-4,y+2,156-j*10,'#4a4866');
  for(let i=0;i<n;i++){const x=x0+6+i*17,k=(i*5+j*3)%8;if(k===6)michi(x,y,{c:(i+j)%5});else if(k!==3)gen(x,y,{sit:2,casco:1,d:i<n/2?1:-1,p:k%4,c:k%2?'#b85a4a':'#4a78b0',k:HU,pe:[Ke,K5,Kl,Kc][(k+j)%4],la:k%3===0,br:k===1?[[-7,3],[7,2]]:[[-4,13],[5,13]]})}}
 // tablero: el partido va parejo
 R(116,-118,92,33,L0);N(116,-118,92,L4);R(118,-116,88,29,Ka);cart(NT('LIGA LUNAR','MOON LEAGUE','LIGA LUNAR'),162,-129,Kv,HU);for(const x of [126,196])R(x,-85,3,38,L2);txt('48',138,-107,Kz,2,.5);txt('47',186,-107,CE,2,.5);R(160,-106,3,3,AM);R(160,-100,3,3,AM);N(124,-91,76,L2);
 aro(18,1);aro(302,-1);
 // reflectores
 for(const x of [58,268]){R(x,-72,2,72,L1);R(x-6,-76,14,5,L2);for(let i=0;i<3;i++)R(x-5+i*5,-75,3,3,Kt);pg('#ffeec018',x-6,-71,x+8,-71,x+30,0,x-28,0)}
 // banco de suplentes y la jueza en su silla alta
 for(const d of [-1,1])L(284+d*3,-34,284+d*8,0,HU,2);for(let i=0;i<4;i++)N(278+i,-6-i*7,13-i*2,HU);R(278,-36,13,3,NA);gen(285,-35,{sit:1,casco:1,d:-1,p:1,c:K5,k:L0,la:1,br:[[-6,11],[5,12]]});for(const a of [-3,0,3])R(284+a,-42,1,7,L0);
 veloC(w)},
vivo(w,t){ // un pase larguísimo, dos saltos lentos y el rebote
 const T=4.8,u=(t%T)/T,k=clamp(u/.62,0,1),bx=52+k*224,by=-28-k*70-4*k*(1-k)*46,cae=u>.62?(u-.62)/.38:0;
 const j=(f,w0)=>{const v=((u-f+1)%1)/w0;return v<1?4*v*(1-v):0},a=j(.92,.3)*30,b=j(.36,.42)*62;
 const n=fl(t*4)%2,J=(id,h,x,c,d)=>V('ju'+id+(h>3?1:0),30,32,()=>{gen(14,30,{casco:1,d,p:id,c,k:HU,moch:0,br:h>3?[[-6,1],[7,-2]]:[[-6,11],[7,10]]})},x-14,-30-h);
 J(0,a,46,RJ,1);J(1,b,247+j(.36,.42)*8,AZ,1);J(2,j(.1,.34)*40,148,RJ,1);
 const z=memo('pel3',()=>draw(9,9,()=>{EQ(0,0,9,'#d8783a');EB(1,1,5,4,'#f0a060');R(4,0,1,9,'#8a4020');N(0,4,9,'#8a4020')}));cae?D(z,272+cae*-10,-98+cae*cae*90):D(z,bx-4,by-4);
 for(let i=2;i<5;i++)if((i+fl(t*3))%3===0){const x=95+i*17;L(x-4,-30,x-7,-38,i%2?'#b85a4a':'#4a78b0',2);L(x+4,-30,x+7,-38,i%2?'#b85a4a':'#4a78b0',2)} // la hinchada salta
 V('enr'+n,20,18,()=>{EB(3,4,13,9,GT[3]);pg(GT[3],3,8,3,0,8,5);pg(GT[3],10,5,15,0,15,8);R(6,8,1,2,INK);R(12,8,1,2,INK);P(9,10,'#d0606a');R(n?1:2,12,3,4,GT[3]);R(n?15:14,12,3,4,GT[3])},29,-117);
 if(fl(t*2)%2){R(160,-106,3,3,Ka);R(160,-100,3,3,Ka)}},
piezas:[{x:64,f:()=>S(52,26,()=>{ // cama elástica para practicar: rebota
  R(0,0,52,2,CREAM);R(0,2,52,4,'#ff5a8a');N(0,5,52,'#a82a5a');for(let i=0;i<9;i++)R(3+i*5+(i>4?1:0),6,2,4,K0);R(2,10,48,3,'#3a8af0');N(2,10,48,'#a0d4ff');for(const x of [3,24,45]){R(x,13,4,13,'#3a8af0');R(x,13,1,13,'#a0d4ff');R(x-1,24,6,2,INK)}L(8,14,23,23,L4);L(29,23,44,14,L4)}),pl:[[0,52,26,'b']]},
 {x:178,f:()=>S(54,54,()=>{ // el cajón de las pelotas y el termo del equipo
  tabla(0,24,54);R(2,28,50,20,Ka);for(let j=0;j<2;j++)for(let i=0;i<5;i++){EQ(3+i*10,28+j*10,9,['#ff8a3c','#4ab8f0','#ffd24a'][(i+j)%3]);EB(4+i*10,29+j*10,4,3,K0)}for(const x of [0,18,34,51]){R(x,28,3,20,'#e8445a')}R(0,47,54,4,'#e8445a');N(0,47,54,'#ffa0a8');for(const x of [3,45])R(x,51,6,3,INK);
  tabla(0,0,28);R(2,4,24,20,'#ff9a2c');R(2,4,24,2,K7);R(21,4,5,20,'#c8601c');R(2,12,24,5,K0);R(10,18,3,4,INK);R(9,17,5,2,L3);txt('H2O',8,12,'#2f7ad8')}),pl:[[0,28,54],[29,54,30]]}],
obst:[
 {b:'rl',n:8,v:34,fps:10,x:140,f:i=>memo('bal',()=>giro(7,(u,v,rr)=>abs(u)<1||abs(v)<1&&u<0?'#7a2a10':u>1&&v>1&&u+v<9?K0:'#ff7a1c'))[i]}, // la pelota que se fue afuera
 {b:'wk',n:2,v:28,fps:6,x:276,hb:[12,16],f:i=>S(17,20,()=>{ // robot juez, con silbato y tarjeta
  R(3,9,11,7,K0);for(let k=0;k<3;k++)R(5+k*4,9,2,7,INK);EB(3,1,11,9,Kj);R(4,3,7,4,INK);R(5,4,2,2,CE);R(8,4,2,2,CE);R(0,7,4,3,Kz);P(1,7,K0);L(14,11,15,5-i,L3);R(13,0-0,4,6,Km);EQ(3,15,5,INK);EQ(9,15,5,INK);P(i?4:6,17,K0);P(i?10:12,17,K0)})}
]};

calleSecreta(24,{tramos:[T1,T2,T3],cruce:{t:'fija',n:2,grav:.8,alto:0,id:'cal',f:w=>S(w,22,()=>{ // tramo de vereda que flota: rejilla, paragolpes y garrafas que empujan
 R(0,0,w,5,'#d8d4e4');N(0,0,w,CREAM);N(0,4,w,L1);for(let x=6;x<w-7;x+=4)R(x,2,2,1,L2);for(const x of [0,w-5]){R(x,1,5,8,'#ff8a3c');R(x,1,5,1,K7);R(x,5,5,2,INK)}R(5,5,w-10,3,L2);const n=w>70?3:2;for(let i=0;i<n;i++){const x=rd(w*(i+.5)/n);EB(x-9,7,18,8,'#2fa8d0');EB(x-7,8,9,3,'#b0f4ff');R(x-1,7,2,8,K0);R(x-3,15,6,2,INK);pg(CE,x-3,17,x+3,17,x,22);R(x-1,17,2,2,K0)}})}});
}

camino(24, { st: 'baseLunar', say: ['LA BASE LUNAR', 'THE MOON BASE', 'A BASE LUNAR'], cartel: [['BASE LUNAR', 'MOON BASE', 'BASE LUNAR'], '#33313f', '#f08a3c', '#6ad8e8'], base: '#0b0b16', bajo: '#4a485a',
  salida: () => RK.salida({ wall: '#ece6d8', line: '#c4bcb0', cap: '#f08a3c', capS: '#b8603a', frame: '#c8c6cc', door: '#4f7f96', plain: 1 }),
  p: .92, max: 4, secs: 32, aire: 1.1, inicio: 'esclusa', final: 'hangar', mazo: ['comedor', 'taller', 'dormis', 'crater', 'huerto', 'maquinas'], foto: ['comedor', 20], ...ORB });

