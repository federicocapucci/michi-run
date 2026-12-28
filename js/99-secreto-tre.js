'use strict';
/* ============ Villa Navidad: el tren de los regalos. Dibujos en TRE.esc.<id>, la calle y el alta al final (motor: 99-caminos y 99-mecanicas) ============ */
const TRE = { esc: {} };
/* El tren de los regalos, artista a: locomotora (inicio), juguetes, cocina y correo. Vagones abiertos: por las ventanas se ve pasar el paisaje */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const hs=(i,j=0)=>{const q=sin(i*83.3+j*191.9+5.7)*27183.31;return q-fl(q)},N=(n,f)=>{for(let i=0;i<n;i++)f(i)},NT=(e,n,p)=>words280(e,n,p);
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const pon=(k,x,y,w,h,f)=>D(memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h-1);f()})),x-(w>>1),y-h+1); // pose horneada: x al centro, y al pie
const NO='#16244c',AZ='#2a4478',NI='#eef4ff',NS='#b8cce8',RJ='#c83a40',VE='#2f7a58',MD='#8a5a3c',DO='#ffce6a',CR='#fff0d0',CO='#c87848',HI='#3c3a58',H2='#6a6a8c',H3='#9c9cba',BR='#d8a048',PZ='#231f3c',ML='#b88454',MO='#54363c',PA='#e8d4b0',RS='#f0a0a0';
const GA=['#e0944c','#77758c','#f2e6d6','#4c4662','#c48e62'];
const so=(c,k=.28)=>mix(c,'#1c1838',k);
const borra=(x,y,w,h)=>g.clearRect(x,y,w,h);
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q};
const halo=(x,y,r,c=DO,a='16',n=4)=>N(n,i=>{const k=r*(1-i/n);EB(x-k,y-k,k*2,k*2,c+a)});
const caja=(x,y,w,h,c)=>{R(x,y,w,h,c);R(x,y,w,1,lt(c,.35));R(x,y+h-1,w,1,so(c));R(x+w-1,y,1,h,so(c,.2))};
const velo=(x,y,w,h,c='#4a3448')=>N(4,i=>R(x-7+i*3,y-7+i*3,w+14-i*6,h+7-i*3,c+'24')); // aire detrás de las piezas
const nieve=(x,w,y,k=4)=>{for(let i=0;i<w;i++){const q=rd(k*.5+k*.5*sin((x+i)*.13)+hs(fl((x+i)/3))*1.4)*(i<2||i>w-3?.4:1);R(x+i,y-q,1,q+1,NI);P(x+i,y+1,NS)}}; // copete apoyado en la fila y
const hielos=(x,w,y)=>{for(let i=x+2;i<x+w-2;i+=5){const n=2+fl(hs(i,3)*6);R(i,y,2,n-1,NS);R(i,y,1,n,NI)}};
const corona=(x,y,r)=>{N(16,i=>{const a=i*PI/8;EB(x+cos(a)*r-2,y+sin(a)*r-2,4,4,i%2?VE:'#3f9468')});N(6,i=>{const a=i*PI/3+.4;R(x+cos(a)*r,y+sin(a)*r,1,1,'#ff8078')});pg(RJ,x-4,y+r-2,x,y+r,x-4,y+r+3);pg(RJ,x+4,y+r-2,x,y+r,x+4,y+r+3);R(x-1,y+r-1,2,3,'#e8606a')};
const guir=(x0,y0,x1,y1,n=4,luz=1)=>{for(let x=x0;x<=x1;x++){const u=(x-x0)/(x1-x0),y=rd(y0+(y1-y0)*u+4*n*u*(1-u));R(x,y,1,2,x%3?VE:'#4a9a70');if(x%4===0)P(x,y+2,'#256248');if(luz&&(x-x0)%9===5)R(x,y+2,2,2,[DO,'#ff7a70','#8fd8ff'][fl((x-x0)/9)%3])}};
const cartel=(s,x,y,c=VE,f=CR,k=1)=>{const w=tw(s,k)+10,a=rd(x-w/2),h=5*k+8;R(a-1,y-1,w+2,h+2,so(c,.5));R(a,y,w,h,c);R(a+1,y+1,w-2,1,lt(c,.3));R(a+1,y+h-2,w-2,1,BR);txt(s,x,y+4,f,k,.5)};
const farol=(x,y,r=22)=>{R(x-1,y-4,2,4,HI);R(x-4,y,8,2,BR);R(x-3,y+2,6,7,'#fff2c0');R(x-3,y+2,1,7,BR);R(x+2,y+2,1,7,BR);R(x-4,y+9,8,2,BR);halo(x,y+6,r)};
const regalo=(x,y,w,h,c,l=CR)=>{caja(x,y-h,w,h,c);R(x+w/2-1,y-h,2,h,l);R(x,y-h*.6,w,1,l);R(x+w/2-3,y-h-2,2,2,l);R(x+w/2+1,y-h-2,2,2,l);P(x+w/2,y-h-1,so(l))};
/* ---------- gente y michis ---------- */
// persona de 21 px (más el gorro). d mirada, p piel, t ropa, pt pantalón, pelo, largo, rod(ete), g(orro), q(uepis), dl delantal, bar(ba), buf(anda), an(teojos), sit, br dos manos desde los hombros
const per=(x,y,o={})=>{const d=o.d||1,p=o.p||SKINS[0],t=o.t||RJ,q=o.pelo||MO,b=o.sit?y+5:y,T=b-21,s=so(t,.25),pt=o.pt||HI;
 if(o.sit){R(x-3,y-4,6,3,so(pt));R(d>0?x:x-6,y-4,7,3,pt);R(d>0?x+5:x-6,y-3,2,4,pt);R(d>0?x+5:x-7,y,3,1,PZ)}else{R(x-3,y-7,3,6,so(pt));R(x+1,y-7,3,6,pt);R(x-3,y-2,3,2,PZ);R(x+1,y-2,4,2,PZ)}
 R(x-4,T+8,8,8,t);R(x-3,T+7,6,1,lt(t,.15));R(d>0?x-4:x+2,T+8,2,8,s);
 if(o.dl){R(x-3+(d>0?1:0),T+9,5,9,o.dl);R(x-3+(d>0?1:0),T+13,5,1,so(o.dl,.15))}
 if(o.largo)R(d>0?x-4:x+1,T+2,3,8,q);EB(x-4,T,8,8,p);EB(x-4,T-1,8,5,q);R(d>0?x-4:x+2,T+1,2,4,q);if(o.rod)EB(d>0?x-6:x+2,T-2,5,5,q);
 P(x+(d>0?1:-2),T+4,INK);P(x+(d>0?3:-4),T+4,INK);R(x+(d>0?3:-4),T+5,1,1,so(p,.12));if(o.an){R(x+(d>0?0:-4),T+4,5,1,HI);P(x+(d>0?1:-2),T+4,'#c8e8f8');P(x+(d>0?3:-4),T+4,'#c8e8f8')}
 if(o.bar){R(x+(d>0?0:-4),T+5,4,3,o.bar);R(x+(d>0?1:-3),T+8,2,1,o.bar)}else if(o.ri)R(x+(d>0?1:-3),T+6,2,1,'#a8404a');
 if(o.g){R(x-5,T,9,2,CR);EB(x-4,T-4,8,6,o.g);R(x-5,T,9,2,CR);EB(x-1,T-6,3,3,CR)}if(o.q){R(x-4,T-2,8,3,o.q);R(d>0?x+3:x-6,T,3,1,PZ);R(x-4,T,8,1,BR)}if(o.chef){R(x-4,T-2,8,3,NI);EB(x-5,T-6,10,6,NI);R(x-4,T,8,1,NS)}
 if(o.buf){R(x-4,T+7,8,2,o.buf);R(d>0?x-5:x+3,T+8,2,5,o.buf)}
 (o.br||[[-2,7],[2,7]]).forEach((m,i)=>{const a=x+(i?2:-3),e=T+9;L(a,e,a+m[0],e+m[1],i?lt(t,.12):s,2);R(a+m[0],e+m[1],2,2,p)})};
// michi parado (20) o sentado (16), con las orejas siempre a la vista. t ropa, dl delantal, chef, q(uepis), buf, z dormido, br manos desde T
const michi=(x,y,o={})=>{const d=o.d||1,c=GA[o.c||0],cl=lt(c,.45),s=so(c,.32),h=o.sit?16:20,T=y-h,t=o.t;tl(s,2,x-d*4,y-3,x-d*8,y-4,x-d*9,y-9,x-d*7,y-12);
 if(o.sit){EB(x-6,y-9,12,9,t||c);R(x-4,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,1]){R(x+a,y-5,3,5,o.pt||c);R(x+a,y-1,4,1,cl)}
 R(x-4,T+9,8,h-13,t||c);if(t){R(d>0?x-4:x+2,T+10,2,h-14,so(t,.25))}else EB(x-2,T+10,5,6,cl);if(o.dl)R(x-2+(d>0?0:-1),T+10,5,h-11,o.dl);
 pg(c,x-7,T+4,x-7,T-3,x-1,T+1);pg(c,x+1,T+1,x+7,T-3,x+7,T+4);P(x-6,T,RS);P(x+5,T,RS);EB(x-7,T,14,11,c);const e=x+d*2-(d>0?0:1);R(x-1,T,1,3,s);R(x+1,T,1,2,s);R(x-3,T,1,2,s);EB(e-3,T+6,7,4,cl);
 if(o.z){R(e-4,T+5,3,1,INK);R(e+2,T+5,3,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}P(e,T+6,'#d06a6a');P(e-1,T+7,s);P(e+1,T+7,s);
 if(o.chef){R(x-3,T-3,7,4,NI);EB(x-4,T-7,9,6,NI);R(x-3,T,7,1,NS)}if(o.q){R(x-3,T-2,7,3,o.q);R(d>0?x+2:x-5,T,4,1,PZ);R(x-3,T,7,1,BR)}if(o.buf){R(x-5,T+10,10,2,o.buf);R(d>0?x-6:x+3,T+11,2,5,o.buf)}
 (o.br||[]).forEach((m,i)=>{L(x+(i?3:-4),T+11,x+m[0],T+m[1],i?t||c:so(t||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,k)=>{const c=GA[k],s=so(c,.3);EB(x-9,y-8,18,8,c);EB(x-1,y-7,8,6,lt(c,.12));N(3,i=>R(x+i*3-1,y-8,1,3,s));tl(s,2,x+8,y-3,x+4,y,x-3,y);pg(c,x-10,y-5,x-10,y-11,x-6,y-8);pg(c,x-5,y-8,x-1,y-11,x-1,y-5);EB(x-11,y-9,11,9,c);R(x-9,y-4,2,1,INK);R(x-5,y-4,2,1,INK);P(x-6,y-3,'#d06a6a')};
const perro=(x,y,c=ML,o={})=>{const d=o.d||1,s=so(c),X=(a,b,w,h,k)=>R(d>0?x+a:x-a-w,y+b,w,h,k),B=(a,b,w,h,k)=>EB(d>0?x+a:x-a-w,y+b,w,h,k);X(-8,-13+(o.co||0),2,6,s);B(-8,-10,14,7,c);for(const a of [-7,-4,2,4])X(a,-5,2,5,a%4?c:s);B(2,-17,9,9,c);B(7,-13,6,5,lt(c,.4));X(11,-13,2,2,INK);X(7,-14,1,2,INK);B(1,-17,4,8,s);if(o.buf){X(1,-9,8,2,o.buf);X(1,-8,2,5,o.buf)}};
const raton=(x,y,d=1,t)=>{const c='#a49cb0';EB(x-4,y-5,8,5,t||c);EB(x+(d>0?0:-5),y-8,5,5,c);EB(x+(d>0?-1:1),y-10,3,3,RS);P(x+(d>0?3:-4),y-6,INK);tl(RS,1,x-d*4,y-1,x-d*7,y-2)};
/* ---------- el vagón: caja, techo nevado, bastidor y ruedas ---------- */
// ventana calada: por acá pasa el paisaje. arco = 1 redondea arriba
const calada=(x,y,w,h,c=MD,arco=0,cz=1)=>{R(x-3,y-3,w+6,h+6,so(c,.35));R(x-3,y-3,w+6,2,lt(c,.2));borra(x,y,w,h);if(arco)N(5,i=>{const k=5-i-(i>2?1:0)+(i?0:2);if(k>0){R(x,y+i,k,1,so(c,.2));R(x+w-k,y+i,k,1,so(c,.2))}});R(x,y,w,h,'#8fb4ff12');if(cz){R(x+w/2-1,y,2,h,c);R(x,y+h*.42,w,1,c)}R(x-4,y+h+2,w+8,2,lt(c,.15));N(w/2,i=>R(x+i*2,y+h-1-fl(hs(i,x)*3),2,1+fl(hs(i,x)*3),NI))};
const tablas=(x,y,w,h,c,p=9)=>{for(let i=0,a=x;a<x+w;i++,a+=p){const k=hs(i,x+y),q=k>.7?lt(c,.07):k<.3?so(c,.08):c;R(a,y,min(p,x+w-a),h,q);R(a,y,1,h,so(c,.25));N(h/26,j=>R(a+3,y+4+j*26+hs(i,j)*16,1,5+hs(j,i)*6,so(q,.12)))}};
const poste=(x,top,c)=>{R(x,top,9,-top,c);R(x,top,2,-top,lt(c,.28));R(x+6,top,3,-top,so(c,.3));for(let y=top+8;y<-6;y+=14)P(x+4,y,lt(c,.45));R(x-0,-8,9,8,so(c,.25));R(x,-8,9,1,BR);R(x,top+10,9,2,BR)};
// sombra de la caja sobre lo que está adentro, y pozos de luz
const noche=(x,y,w,h,k='2c',c=NO)=>encima(()=>R(x,y,w,h,c+k));
const lamp=(x,y,h=60,w=16)=>{R(x,y-8,1,8,PZ);pg(VE,x-w/2+3,y-3,x+w/2-3,y-3,x+w/2,y+1,x-w/2,y+1);R(x-w/2,y,w,1,lt(VE,.35));R(x-3,y+1,6,2,'#fff4c8');encima(()=>N(3,i=>pg(DO+'12',x-w/2+i*2,y+2,x+w/2-i*2,y+2,x+w/2+h*.42-i*8,y+h,x-w/2-h*.42+i*8,y+h)))};
const techo=(w,y,al,c)=>{for(let x=0;x<w;x++){const a=rd(al*(1-(abs(x-w/2)/(w/2))**5));R(x,y-a,1,a+6,c);R(x,y-a+1,1,2,lt(c,.2))}R(0,y+4,w,3,so(c,.4));R(0,y+4,w,1,BR);for(let x=6;x<w;x+=12)P(x,y+2,lt(c,.4));for(let x=1;x<w-1;x++){const a=rd(al*(1-(abs(x-w/2)/(w/2))**5)),q=2+rd(1.4*sin(x*.09)+1.2*sin(x*.23)+1.4);R(x,y-a-q,1,q+1,NI);P(x,y-a+1,NS)}hielos(0,w,y+7)};
const rueda=()=>Array.from({length:4},(_,i)=>draw(21,21,()=>{EB(0,0,21,21,PZ);EB(1,1,19,19,H2);EB(3,3,15,15,'#8a3040');EB(4,4,13,13,PZ);N(3,k=>{const a=i*PI/12+k*PI/3;L(10-6.4*cos(a),10-6.4*sin(a),10+6.4*cos(a),10+6.4*sin(a),RJ,2)});EB(8,8,5,5,BR);P(9,9,CR)}));
const RU=()=>memo('rue',rueda);
// las vías vienen con los paneles de la calle (parte b)
TRE.RU=RU;const marcha=(x0,x1,y,t,ej)=>{const r=RU()[fl(t*18)%4];for(const x of ej)D(r,x-10,y+22);TRE.eng(x0,x1)};
const ejes=(a,b)=>[a+40,a+66,b-66,b-40];
// de 0 a 2 el canto que se pisa; después tablas de punta, larguero pintado con filetes y todo lo que cuelga abajo
const bastidor=(x0,x1,h,c,num,cosas)=>{const w=x1-x0;R(x0,0,w,1,CR);R(x0,1,w,2,'#e4c498');R(x0,3,w,1,MO);for(let x=x0,i=0;x<x1;x+=8,i++){const k=[ML,'#a87448','#c08e5c'][fl(hs(i,x0)*3)],n=min(7,x1-x);R(x,4,n,6,k);R(x,4,n,1,lt(k,.25));P(x+3,7,so(k,.4));R(x+n,4,1,6,MO);if(hs(i,9)>.6){R(x+1,2,5,1,NI)}}
 R(x0,10,w,2,PZ);caja(x0,12,w,11,c);R(x0+4,14,w-8,1,BR);R(x0+4,20,w-8,1,BR);for(let x=x0+7;x<x1-4;x+=12)P(x,17,lt(c,.4));{const a=x0+w/2-tw(num)/2-5;R(a,13,tw(num)+10,9,so(c,.35));txt(num,x0+w/2,15,DO,1,.5)}hielos(x0+100,w-200,23);
 const E=ejes(x0,x1);for(const b of [E[0],E[2]]){pg(HI,b-14,23,b+40,23,b+34,30,b-8,30);R(b-14,23,54,1,H2);R(b+8,30,10,6,HI);N(3,i=>R(b+9,29+i*2,8,1,H3))}
 for(const x of [x0,x1-10]){R(x,4,10,20,'#4a5478');for(let y=4;y<24;y+=8)pg(DO,x,min(24,y+6),x+10,y,x+10,y+4,x,min(24,y+10));R(x,4,10,1,NI);R(x,23,10,1,PZ)}
 R(x0+106,36,w-212,2,HI);R(x0+106,36,w-212,1,H2);cosas&&cosas()};
const cofre=(x,w,c=HI)=>{R(x+3,23,2,3,PZ);R(x+w-5,23,2,3,PZ);caja(x,25,w,11,c);R(x+w/2-1,29,3,3,BR)};
const tanque=(x,w,c=H2)=>{R(x+6,23,2,3,PZ);R(x+w-8,23,2,3,PZ);EB(x,25,10,11,so(c,.2));EB(x+w-10,25,10,11,so(c,.2));R(x+5,25,w-10,11,c);R(x+4,26,w-8,2,lt(c,.4));R(x+5,34,w-10,2,so(c,.35));for(const a of [12,w-14])R(x+a,25,2,11,BR)};
// bocanada de vapor
const vaho=(x,y,k,al)=>{g.globalAlpha=al;D(memo('va'+k,()=>draw(k*2+4,k*2,()=>{EB(0,k*.5,k*1.3,k*1.2,NS);EB(k*.6,0,k*1.4,k*1.5,NI);EB(k*.3,k*.6,k*1.5,k*1.3,'#dce6f8')})),x-k,y-k);g.globalAlpha=1};
const giraG=(k,r,f)=>i=>memo(k,()=>giro(r,f))[i];

// en vertical el cielo es alto: una bandada en V cruza despacio
TRE.gansos=F=>{const q=[0,1].map(k=>memo('gv'+k,()=>draw(15,9,()=>{EB(5,4,7,3,'#c8d4f0');tl('#c8d4f0',1,5,5,1,4);P(0,4,'#e8a050');tl(k?'#e4ecff':'#9cb0dc',2,8,5,k?10:9,k?0:7);P(12,5,'#8094c8')}))),x=W+60-(t*9+110)%(W+150),y=F*.44;
 N(7,i=>{const j=(i+1)>>1,s=i%2?-1:1;D(q[fl(t*2.6+i*.4)%2],x+j*17,y+s*j*8+2*sin(t*.8+i))})};
/* ---------- locomotora: el andén y la máquina que empuja la cola del tren; una pasarela de tablas lleva al furgón ---------- */
const LX=[70,104,138],BI=()=>memo('bielas',()=>Array.from({length:8},(_,i)=>draw(150,34,()=>{const a=i*PI/4;for(const x of LX){const X=x-50;EB(X-15,2,31,31,PZ);EB(X-14,3,29,29,'#a83440');EB(X-11,6,23,23,PZ);N(5,k=>{const b=a+k*PI*.4;L(X,17,X+11*cos(b),17+11*sin(b),'#c8505a',2)});EB(X-3,14,7,7,H3)}
 const m=6*cos(a),n=6*sin(a);tl(H3,3,20+m,17+n,88+m,17+n);tl(CR,1,20+m,16+n,88+m,16+n);tl(H3,2,54+m,17+n,126+m*.8,17);for(const x of LX)EB(x-52+m,15+n,5,5,BR)})));
TRE.esc.locomotora={w:500,hueco:1,
fondo(w){
 // el galpón de la estación: arcos de ladrillo con la noche pintada en los vidrios
 const LA='#5a4660';R(0,-120,232,122,LA);for(let y=-120,j=0;y<0;y+=5,j++)for(let x=-(j%2)*6,i=0;x<232;x+=12,i++){const a=max(0,x);R(a,y,min(x+11,232)-a,4,mix(LA,hs(i,j)>.6?'#7a5a68':'#4c3c5c',hs(i,j+50)*.6))}
 for(const x of [14,88,162]){EB(x,-104,58,56,'#7c6474');R(x,-78,58,78,'#7c6474');EB(x+4,-100,50,50,'#24386c');R(x+4,-76,50,76,'#24386c');R(x+4,-36,50,36,'#3c5890');N(9,i=>P(x+10+hs(i,x)*38,-90+hs(i,x+1)*40,NS));N(7,i=>{const a=x+7+i*7,k=10+hs(i,x+4)*14;pg('#1c305c',a-5,-24,a,-34-k,a+5,-24)});R(x+4,-26,50,26,'#9cb4d8');R(x+28,-100,2,100,'#7c6474');R(x+4,-58,50,2,'#7c6474');R(x+4,-76,50,1,'#7c6474')}
 noche(0,-120,232,120,'48');
 // techo de hierro del andén, con cenefa de madera
 R(0,-124,238,6,so(VE,.2));R(0,-124,238,1,lt(VE,.3));for(let x=0;x<236;x+=8){R(x,-118,7,6,VE);R(x+1,-112,5,2,VE);R(x+2,-110,3,2,DO)}nieve(0,238,-125,6);
 for(const x of [2,228]){R(x,-112,6,112,so(VE,.25));R(x,-112,2,112,lt(VE,.2));R(x-1,-10,8,10,so(VE,.45));R(x-1,-11,8,2,BR);tl(VE,2,x+3,-96,x+(x<9?14:-10),-109)}R(228,-24,6,24,so(VE,.4));
 // la máquina: ténder con carbón, cabina, caldera verde, domos de bronce, chimenea
 const g1=VE,g2=lt(VE,.18),g3=so(VE,.35);pg(PZ,10,-38,14,-45,20,-43,26,-48,34,-44,40,-46,44,-38);N(8,i=>R(13+i*4,-42-hs(i)*3,2,1,H2));caja(9,-38,36,24,g1);R(12,-34,30,1,BR);R(12,-19,30,1,BR);txt('24',27,-30,DO,1,.5);R(9,-14,36,4,PZ);for(const x of [18,35]){EB(x-8,-13,17,17,PZ);EB(x-6,-11,13,13,'#a83440');EB(x-2,-7,5,5,H3)}
 R(76,-60,112,30,g1);R(76,-58,112,3,g2);R(76,-54,112,1,lt(g1,.4));R(76,-38,112,8,g3);for(const x of [96,122,148]){R(x,-60,2,30,BR);R(x,-38,2,8,so(BR))}R(80,-30,104,5,PZ);R(74,-25,140,3,RJ);R(74,-25,140,1,'#f07870');
 pg(g3,80,-30,100,-30,96,-14,82,-14);
 // caja de humos con su puerta y corona, chimenea ancha, domos, campana, faro
 R(184,-62,24,34,HI);R(184,-62,24,2,H2);R(184,-62,2,34,BR);R(205,-60,4,30,H2);R(208,-56,2,22,PZ);for(let y=-58;y<-30;y+=5){P(188,y,H3);P(202,y,H3)}corona(196,-45,7);
 pg(PZ,190,-62,204,-62,202,-76,192,-76);pg(HI,186,-90,208,-90,203,-76,191,-76);R(185,-92,24,3,BR);R(185,-92,24,1,CR);R(192,-76,2,14,H2);
 for(const [x,r] of [[108,9],[158,8]]){EB(x-r,-72,r*2,20,BR);R(x-r,-64,r*2,4,BR);EB(x-r+3,-70,5,6,CR);R(x-r-1,-61,r*2+2,2,so(BR))}R(131,-73,1,13,BR);R(141,-73,1,13,BR);R(131,-74,11,1,BR);pg(DO,134,-73,139,-73,141,-64,132,-64);R(135,-64,3,2,MO);
 R(208,-72,9,10,BR);R(215,-71,3,8,'#fff8d8');R(204,-64,10,2,HI);
 // cabina con la ventana prendida
 caja(46,-76,34,50,g1);R(46,-28,34,14,g3);R(43,-81,40,5,so(RJ,.2));R(43,-81,40,1,'#f07870');nieve(44,38,-82,3);R(50,-70,26,20,BR);R(51,-69,24,18,'#ffdc90');R(51,-69,24,2,'#d89848');R(50,-46,26,1,BR);R(50,-32,26,1,BR);txt('L-24',63,-41,DO,1,.5);
 caja(176,-22,34,15,g1);R(178,-18,30,1,BR);R(178,-12,30,1,BR);R(207,-20,3,11,H2);R(212,-26,5,16,RJ);R(217,-22,5,3,H2);R(221,-25,3,9,H3);
 // cañería que cruza el andén y nombre del andén colgado de sus cadenas
 for(const x of [92,146])R(x,-110,1,9,H2);cartel(NT('ANDÉN 24','TRACK 24','LINHA 24'),119.5,-101,RJ,CR,2);
 noche(9,-92,216,92,'1e');halo(63,-60,26);halo(218,-67,18,'#fff4c8','20');pg('#fff4c81c',218,-68,218,-65,300,-50,300,-92);
 // gente que despide y bultos, delante de la máquina
 // farol y escalerita de madera al furgón
 // el furgón de cola: rojo, con mirador en el techo, estufa y catre
 g.save();g.translate(276,0);const W2=w-276,f='#a8424a';
 tablas(8,-96,W2-16,96,'#a07050');R(8,-30,W2-16,30,'#7c4c44');for(let x=8;x<W2-8;x+=18){const n=min(16,W2-8-x);R(x,-28,n,26,'#8a5648');R(x,-28,n,1,'#a87058')}R(8,-32,W2-16,3,ML);
 calada(16,-84,40,36,MD,1);
 // mapa del recorrido: un pueblo por foquito
 caja(66,-74,34,24,PA);R(64,-76,38,2,MD);tl('#8a7a90',1,70,-56,76,-62,83,-59,89,-66,95,-68);for(const [x,y] of [[70,-56],[76,-62],[83,-59],[89,-66]])R(x-1,y-1,2,2,RJ);R(94,-71,4,4,VE);
 // estante con farolitos del guarda, banderines y silbato
 R(115,-59,32,3,ML);R(115,-59,32,1,lt(ML,.4));for(const x of [118,141]){R(x,-56,2,6,MD)}dorm(130,-59,1);
 noche(0,-104,W2,104,'26');
 // estufa salamandra con pava
 g.translate(25,0);R(80,-96,4,62,PZ);R(80,-96,1,62,H2);EB(71,-38,22,30,HI);R(72,-30,20,18,HI);R(70,-31,24,2,H2);R(72,-13,20,3,PZ);R(74,-10,3,10,PZ);R(87,-10,3,10,PZ);R(76,-25,12,9,'#ff9040');R(78,-23,8,7,'#ffd870');N(3,i=>R(78+i*4,-25,1,9,PZ));EB(73,-42,9,8,CO);R(75,-44,5,2,BR);R(81,-39,3,1,CO);halo(82,-20,30,'#ffa050','14');g.translate(-25,0);
 // cuchetas del personal, con la escalerita, y el volante del freno de mano
 for(const x of [152,206])R(x,-66,4,66,MD);R(152,-66,58,2,ML);
 for(const [y,c,l] of [[-40,'#4f86c8',CR],[-8,RJ,DO]]){R(154,y,54,4,MD);R(154,y,54,1,ML);R(156,y-4,50,4,NI);EB(157,y-9,13,7,NI);R(170,y-9,36,9,so(c,.12));R(170,y-10,34,2,lt(c,.15));for(const x of [178,188,198])R(x,y-10,2,10,l)}
 EB(161,-52,9,9,SKINS[1]);EB(161,-53,9,5,MO);R(163,-47,2,1,INK);R(167,-47,1,1,INK);R(170,-51,14,3,'#4f86c8');EB(159,-21,11,9,GA[3]);pg(GA[3],159,-16,159,-23,163,-19);pg(GA[3],165,-19,169,-23,169,-16);R(161,-16,2,1,INK);R(166,-16,2,1,INK);EB(172,-22,20,7,so(RJ,.05));
 for(const x of [146,151])R(x,-52,1,52,ML);for(let y=-48;y<0;y+=8)R(146,y,6,1,ML);
 cartel(NT('CHIST','SHHH','PSIU'),181,-84,'#3f6cb0',CR);farol(181,-66,14);
 poste(0,-104,f);poste(W2-9,-104,f);techo(W2,-104,6,f);
 // mirador con vidrios
 R(44,-128,58,19,so(f,.1));R(47,-124,52,11,'#ffdc90');for(let x=47;x<99;x+=13)R(x,-124,2,11,f);R(41,-131,64,4,f);R(41,-131,64,1,lt(f,.4));nieve(42,62,-132,4);for(const [x,k] of [[55,0],[68,3],[81,1]]){const c=GA[k];pg(c,x-4,-113,x-4,-121,x,-117,x+4,-121,x+4,-113);P(x-2,-116,INK);P(x+2,-116,INK)}
 cartel(NT('DÍA 24','DEC 24','DIA 24'),97,-92,VE);velo(14,-52,54,52);g.restore();
 // baranda de la pasarela
 tl(so(VE,.1),2,234,-16,276,-16);tl(so(VE,.1),1,234,-9,276,-9);for(const [x,y] of [[235,0],[254,0],[273,0]])R(x,y-16,2,16,so(VE,.2));
},
piso(w,h){ // andén de piedra nevado hasta la pasarela; de ahí en más, el furgón
 R(0,0,276,h,'#4c4a74');for(let y=12,j=0;y<h;y+=11,j++)for(let x=-(j%2)*11,i=0;x<276;x+=22,i++){const a=max(0,x),b=min(276,x+21),k=mix('#5c5a86','#48466e',hs(i,j));R(a,y,b-a,10,k);R(a,y,b-a,1,lt(k,.16));if(hs(i,j+9)>.7)R(a+5,y+4,6,1,so(k,.2));if(hs(i,j+3)>.86)R(a+2,y-1,b-a-6,2,NS)}
 R(0,0,276,12,'#8c8cb0');R(0,0,276,2,NI);R(0,2,276,1,NS);for(let x=0;x<228;x+=24){R(x,3,1,8,'#6c6a94');R(x+4,5,16,2,'#e8b850')}R(0,11,276,1,PZ);R(234,0,42,1,CR);R(234,1,42,2,'#e4c498');R(234,3,42,8,ML);for(let x=234;x<276;x+=7)R(x,3,1,8,MO);
 for(const x of [26,128]){EB(x,30,56,44,PZ);R(x,50,56,h-50,PZ);EB(x+3,33,50,40,'#2c2848');R(x+3,52,50,h-52,'#2c2848')}
 // debajo del andén: el depósito de lo que se olvidó en otros viajes
 for(const x of [29,131]){R(x,72,50,3,MD);R(x,72,50,1,ML)}regalo(34,72,10,8,RJ);regalo(47,72,13,11,VE);R(64,58,2,14,'#d8a868');EB(62,54,7,6,'#d8a868');regalo(135,72,12,9,AZ,DO);R(150,64,14,8,CO);R(155,62,4,2,PZ);EB(168,63,9,9,RJ);halo(154,48,24);farol(154,40,16);
 tl(ML,2,34,98,36,104,72,104);for(const x of [42,62])R(x,96,2,8,ML);R(38,94,36,3,RJ);R(38,94,36,1,'#f08078');dorm(56,94,2);R(24,108,60,3,'#5c5a86');EB(140,90,16,14,CR);EB(144,82,10,10,CR);P(147,86,INK);P(151,86,INK);pg('#e8843c',149,88,155,89,149,90);R(145,80,8,3,HI);R(146,76,6,5,HI);R(143,92,11,2,RJ);R(164,86,3,18,MO);R(158,84,14,3,H3);R(128,104,58,3,'#5c5a86');
 bastidor(276,w,h,'#a8424a',NT('ÚLTIMO','LAST CAR','ÚLTIMO'),()=>{});
},
vivo(w,t){marcha(276,w,0,t,ejes(276,w));D(BI()[fl(t*4)%8],50,-28);
 // vapor de la chimenea y de los cilindros
 N(4,i=>{const u=(t*.45+i/4)%1;vaho(196-u*34,-96-u*34,5+fl(u*3)*2,.75*(1-u))});N(3,i=>{const u=(t*.8+i/3)%1;vaho(204+u*24-i*3,-7-u*7,4+fl(u*3),.6*(1-u))});
 const s=fl(t*3)%2;
 pon('maq'+s,62,-50,26,22,()=>{g.translate(0,5);per(0,0,{t:AZ,q:HI,bar:NS,br:[[-3,4],[5,-2-s*3]]})});
 // el que despide con el pañuelo, la abuela, el guarda con el farol verde y el michi que se calienta las patas
 pon('desp'+s,20,0,40,32,()=>{per(-6,0,{t:'#5a78b0',g:VE,ri:1,br:[[-2,7],[5,-7-s*2]]});R(0,-21-s*3,4,3,NI);R(s?-3:3,-20-s*3,3,2,NI)});pon('abu',36,0,24,26,()=>per(0,0,{t:'#8a5a90',pelo:NS,rod:1,p:SKINS[4],an:1,buf:DO,br:[[1,6],[4,5]]}));
 pon('gua'+s,214,0,44,40,()=>{per(0,0,{d:-1,t:'#4f86c8',q:RJ,buf:CR,bar:MO,p:SKINS[2],br:[[-5,-6-s*3],[3,7]]});R(-10,-19-s*3,5,6,'#8ff0b0');R(-9,-20-s*3,3,1,BR);halo(-8,-16-s*3,9,'#8ff0b0','20')});
 pon('cal'+s,406,0,30,24,()=>michi(0,0,{sit:1,d:-1,c:0,q:AZ,t:AZ,br:[[-9,9+s],[-8,11-s]]}));
 pon('per',168,0,30,20,()=>perro(0,0,ML,{d:-1,buf:RJ}))
},
piezas:[{x:294,f:()=>S(56,51,()=>{ // carretilla con baúles
 for(const x of [8,38]){EB(x,40,11,11,PZ);EB(x+2,42,7,7,'#e8a040');EB(x+4,44,3,3,CREAM)}R(2,37,52,4,'#3f78c8');R(2,37,52,1,'#8ab8f0');R(0,25,56,3,'#e8b468');R(0,25,56,1,CREAM);R(3,28,50,10,'#b8503c');R(3,28,50,1,'#e88060');for(const x of [10,43])R(x,28,3,10,DO);R(25,31,6,4,DO);
 R(28,3,26,22,'#2f9a78');R(28,3,26,2,'#60c8a0');for(const x of [32,47])R(x,3,3,22,DO);R(38,10,7,6,CREAM);R(39,12,5,1,RJ);R(39,14,3,1,HI);R(27,0,29,3,'#e8b468');R(27,0,29,1,CREAM);R(6,19,12,6,'#e8d8b0');R(6,19,12,1,'#fff8e0');R(11,17,2,8,RJ)}),pl:[[0,28,26],[28,56,50]]}],
obst:[{b:'st',x:134,f:()=>S(20,13,()=>{R(7,0,6,1,CREAM);R(6,1,2,2,CREAM);R(12,1,2,2,CREAM);R(0,3,20,10,'#38b8b0');R(0,3,20,1,'#a0f0e4');R(0,11,20,2,'#20808a');R(4,3,2,10,'#ffc84a');R(14,3,2,10,'#ffc84a');R(8,6,4,4,'#ff6a6a')})}, // la valija de alguien
 {b:'wk',n:2,v:24,fps:6,x:192,f:i=>S(19,17,()=>{const c='#ffffff',o='#ff9a30';R(8+i*2,14,2,3,o);R(12-i*2,14,2,3,o);EB(5,6,13,9,c);pg(c,14,8,19,4,18,11);EB(8,8,8,5,'#d0dcf0');R(3,3,3,8,c);EB(1,0,7,6,c);R(0,3,2,2,o);P(3,2,INK);R(2,7,5,2,'#e84050');R(5,8,2,4+i,'#e84050')})}, // el ganso con bufanda
 {b:'rl',n:8,v:32,fps:9,x:84,f:giraG('coro',7,(u,v,r)=>{const a=(Math.atan2(v,u)+PI)/PI*4,k=fl(a);if(r<7)return null;if(r>30&&a-k<.42&&k%2)return '#ff4a54';return (k+(r>30?1:0))%2?'#2f9a5c':'#58d084'})}] // la corona que se soltó
};

/* ---------- juguetes: el taller. Una rueda del vagón mueve la correa, la correa el eje del techo, y el eje todas las máquinas; un trencito da vueltas por la repisa ---------- */
const potrillo=(x,y,c=CO,d=1)=>{const X=(a,b,w,h,k)=>R(d>0?x+a:x-a-w,y+b,w,h,k);X(-8,-1,16,1,RJ);X(-9,-2,2,1,RJ);X(7,-2,2,1,RJ);for(const a of [-5,3])X(a,-5,2,4,so(c,.2));X(-6,-9,11,5,c);X(-6,-9,11,1,lt(c,.3));X(3,-13,3,6,c);X(4,-14,5,3,c);X(2,-14,1,6,CR);X(-8,-9,2,4,CR);X(-3,-10,4,3,VE);P(d>0?x+6:x-7,y-13,INK)};
const osito=(x,y,c='#b88050')=>{EB(x-3,y-6,7,6,c);EB(x-3,y-11,7,6,c);R(x-4,y-12,2,2,c);R(x+3,y-12,2,2,c);R(x-1,y-8,3,2,lt(c,.5));P(x-1,y-9,INK);P(x+2,y-9,INK);P(x,y-8,INK);R(x-4,y-1,3,1,lt(c,.3));R(x+2,y-1,3,1,lt(c,.3))};
const muneca=(x,y,c='#d05a80',p=MO)=>{pg(c,x-1,y-6,x+1,y-6,x+4,y,x-3,y);EB(x-3,y-11,6,6,'#f6d0b0');EB(x-3,y-12,6,4,p);P(x-1,y-8,INK);P(x+1,y-8,INK);R(x-4,y-9,1,3,p);R(x+3,y-9,1,3,p)};
const tambor=(x,y)=>{R(x-5,y-7,10,7,RJ);R(x-5,y-8,10,2,CR);R(x-5,y-1,10,1,DO);N(3,i=>L(x-5+i*3,y-6,x-3+i*3,y-2,DO))},trompo=(x,y,c)=>{pg(c,x-4,y-6,x+4,y-6,x,y);R(x-4,y-6,8,1,CR);R(x,y-8,1,2,BR);R(x-3,y-4,6,1,DO)},pato=(x,y)=>{EB(x-4,y-5,8,5,'#e8c050');EB(x+1,y-9,5,5,'#e8c050');R(x+6,y-7,2,1,'#e87838');P(x+4,y-8,INK);R(x-3,y-1,2,1,RJ);R(x+2,y-1,2,1,RJ)},auto=(x,y,c)=>{R(x-6,y-5,12,4,c);R(x-3,y-8,6,3,c);R(x-2,y-7,4,2,'#a8d8f0');for(const a of [-4,2])R(x+a,y-2,3,2,PZ)};
const cubos=(x,y)=>[['A',0,0,RJ],['B',8,0,VE],['C',4,7,'#4a78b8']].forEach(([s,a,b,c])=>{R(x+a,y-7-b,7,7,c);R(x+a,y-7-b,7,1,lt(c,.4));txt(s,x+a+2,y-6-b,CR)});
const polea=()=>memo('pol',()=>Array.from({length:4},(_,i)=>draw(17,17,()=>{EB(0,0,17,17,PZ);EB(1,1,15,15,BR);EB(3,3,11,11,'#4a3448');N(2,k=>{const a=i*PI/8+k*PI/2;L(8-6*cos(a),8-6*sin(a),8+6*cos(a),8+6*sin(a),BR,1)});EB(6,6,5,5,CR)})));
const VOL=()=>memo('vol',()=>Array.from({length:4},(_,i)=>draw(53,53,()=>{EB(0,0,53,53,PZ);EB(1,1,51,51,RJ);EB(2,2,49,49,'#a83040');EB(6,6,41,41,PZ);g.globalCompositeOperation='destination-out';EB(7,7,39,39,'#000000');g.globalCompositeOperation='source-over';N(6,k=>{const a=i*PI/12+k*PI/3;L(26,26,26+20*cos(a),26+20*sin(a),k?'#c8505a':'#c8505a',3)});EB(20,20,13,13,BR);EB(23,23,7,7,CR)})));
TRE.esc.juguetes={w:420,hueco:1,
fondo(w){const f='#3f66a4';
 // techo de dientes de sierra con vidrios que miran al norte
 N(4,i=>{const x=22+i*98;pg('#7a90c0',x,-112,x+16,-138,x+82,-112);for(let k=5;k<26;k+=5)R(x+22,-112-k,58-k*2.4,1,'#5f76aa');pg('#ffdc90',x+4,-114,x+16,-134,x+30,-114);R(x+15,-134,1,20,f);R(x+9,-124,14,1,f);for(let k=0;k<66;k++){const y=-138+k*26/66;R(x+16+k,y-2-(k%7>2?1:0),1,4,NI)}halo(x+15,-122,16)});
 tablas(8,-104,w-16,104,'#a8764e',11);R(8,-24,w-16,24,'#5c5878');for(let x=8;x<w-8;x+=14){R(x,-22,12,20,'#66628a');R(x,-22,12,1,'#8480a4')}R(8,-26,w-16,3,ML);
 // tablero de herramientas con la silueta de la que falta
 caja(100,-58,40,28,'#c89a64');N(4,i=>{const x=106+i*9;R(x,-54,1,3,MO);if(i<1){R(x-1,-52,2,14,RJ);R(x-3,-53,7,4,H3)}else if(i<2){R(x-2,-52,5,12,'#a87c4c');P(x,-47,'#c89a64')}else if(i<3){pg(H3,x-2,-50,x+3,-50,x+2,-38,x,-38);R(x-1,-53,3,5,RJ)}else{R(x-1,-52,2,6,DO);R(x-1,-46,2,9,H3)}});
 // ventanas: dos chicas y la grande de medio punto
 calada(18,-94,44,28,MD);calada(150,-94,64,28,MD);calada(238,-94,44,28,MD);calada(362,-94,38,28,MD);
 // repisa del trencito, con sus vías
 R(8,-58,w-16,3,ML);R(8,-58,w-16,1,lt(ML,.4));for(let x=10;x<w-10;x+=4)P(x,-57,MO);for(const x of [66,142,220,290,354]){pg(MD,x,-55,x+8,-55,x,-47);R(x,-55,1,9,ML)}
 // torno: el carpintero hace patas de caballito
 R(18,-14,64,4,MD);R(18,-14,64,1,ML);for(const x of [20,76])R(x,-10,4,10,MO);R(20,-24,8,10,VE);R(20,-24,8,1,lt(VE,.4));R(68,-22,6,8,VE);R(28,-20,40,3,'#e0b070');for(const x of [34,42,50,60])R(x,-21,3,5,'#f0c888');N(14,i=>{const x=24+hs(i,5)*56;R(x,-2-hs(i,6)*3,3,2,i%2?'#f0c888':'#d8a868')});
 for(let i=0;i<5;i++)R(90+i*3,-22+hs(i,4)*6,2,22,i%2?'#d8a868':ML);R(88,-8,18,8,so(ML,.2));R(88,-8,18,1,ML);
 // mesa de pintar: caballitos secándose y tachos
 R(228,-18,68,3,MD);R(228,-18,68,1,ML);for(const x of [231,290])R(x,-15,3,15,MO);R(234,-6,56,2,MD);potrillo(240,-18,CR);potrillo(284,-18,CO,-1);['#e8505a','#58b888',DO,'#5a90d8'].forEach((c,i)=>{R(238+i*12,-12,7,6,H2);R(238+i*12,-13,7,2,c);R(239+i*12,-11,1,3,c)});
 // hospital de osos: camita, venda y radiografía
 cartel(NT('OSOS','TEDDIES','URSOS'),386,-50,'#e8f0f8',RJ);R(372,-12,32,3,CR);R(372,-9,32,3,'#8fb8e0');R(370,-18,2,18,H3);R(404,-14,2,14,H3);R(372,-14,8,3,NI);osito(380,-11);R(372,-22,9,2,NI);R(380,-14,18,4,'#8fb8e0');osito(394,-11,'#d8b088');
 // juguetes listos al pie
 // juguetes listos en la repisa alta, y un barrilete y un títere que cuelgan
 for(const [a,b] of [[66,80],[286,72]]){R(a,-74,b,3,MD);R(a,-74,b,1,lt(ML,.3));R(a+4,-71,2,5,MO);R(a+b-6,-71,2,5,MO)}
 osito(74,-74);tambor(86,-74);muneca(97,-74);auto(109,-74,'#5a90d8');trompo(121,-74,'#58b888');pato(131,-74);muneca(142,-74,'#5a90d8','#d89048');cubos(292,-74);pato(317,-74);auto(333,-74,'#58b888');potrillo(348,-74,'#c8a0d0');
 pg('#e8505a',218,-84,226,-76,218,-62,210,-76);pg(DO,218,-84,226,-76,218,-76);pg(DO,218,-62,210,-76,218,-76);tl(CR,1,218,-62,221,-57,217,-53,220,-48);
 noche(0,-104,w,104,'24');
 // eje del techo con sus soportes
 R(12,-91,w-24,3,H2);R(12,-91,w-24,1,NI);for(const x of [66,146,230,290,358]){R(x,-98,3,8,HI);R(x-1,-93,5,6,H3)}
 for(const [a,b,c] of [[16,16,-22],[30,30,-22],[320,303,-32],[334,352,-32]])L(a,-90,b,c,'#4a2e30',2); // correas
 lamp(116,-86,86,18);lamp(226,-86,86,18);lamp(350,-86,60,16);
 poste(0,-104,f);poste(w-9,-104,f);techo(w,-104,7,f);cartel(NT('TALLER','WORKSHOP','OFICINA'),w/2,-116,RJ,CR);
 velo(146,-54,76,54)},
piso(w,h){bastidor(0,w,h,'#3f66a4',NT('JUGUETES','TOYS','BRINQUEDOS'),()=>{cofre(118,44,'#8a4a4c');tanque(174,56);cofre(242,60,'#4a5a88');
 // de la caja entreabierta asoman moldes; una correa baja a la rueda
 R(326,3,8,20,PZ);R(250,22,8,4,CO);R(262,23,6,3,DO)})},
vivo(w,t){marcha(0,w,0,t,ejes(0,w));const p=polea()[fl(t*14)%4],s=fl(t*4)%2,q=fl(t*10)%4;
 // correas: puntadas que corren
 const cor=(a,b,y0,y1,c0,c1)=>{N(5,i=>{const u=(i/5+t*.8)%1;R(a+(c0-a)*u,y0+(y1-y0)*u,2,3,'#e0a868');R(c1+(b-c1)*u,y1+(y0-y1)*u,2,3,'#e0a868')})};
 cor(16,30,-90,-22,16,30);cor(320,334,-90,-32,303,352);D(VOL()[fl(t*8)%4],302,-52);D(p,16,-98);D(p,320,-98);D(p,186,-98);D(p,16,-27);
 // el trencito de la repisa
 const tx=((t*26)%(w+40))-20;g.save();g.beginPath();g.rect(9,-80,w-18,30);g.clip();D(memo('tren',()=>draw(52,14,()=>{const r=x=>{EB(x,9,5,5,PZ);P(x+2,11,DO)};R(38,5,11,5,RJ);R(37,1,6,9,RJ);R(38,3,4,3,'#ffe8a0');R(36,0,8,1,DO);R(46,1,2,4,PZ);R(45,1,4,1,DO);r(38);r(44);R(20,4,13,6,'#4a86c8');regalo(21,5,4,4,DO,RJ);regalo(27,5,5,5,VE);r(21);r(28);R(2,4,13,6,'#48a070');EB(4,0,8,7,GA[0]);P(4,0,GA[0]);P(11,0,GA[0]);P(6,3,INK);P(9,3,INK);r(3);r(10);R(33,8,3,1,PZ);R(15,8,5,1,PZ)})),tx-26,-71);N(2,i=>{const u=(t*1.4+i/2)%1;vaho(tx+20-u*12,-73-u*7,2+i,.7*(1-u))});g.restore();
 pon('tor'+s,48,-0,40,30,()=>{per(0,0,{t:VE,pelo:NS,bar:NS,an:1,dl:'#c8945c',br:[[-3,2+s],[6,2+s]]})});N(3,i=>{const u=(t*1.8+i/3)%1;R(56+u*9+i,-19-sin(u*PI)*6+u*8,2,1,'#f0c888')});
 pon('pin'+s,262,0,40,32,()=>{per(0,0,{d:1,t:'#d8705a',g:'#4a78b8',ri:1,p:SKINS[2],dl:CR,br:[[-7,3],[8,-2-s*3]]});R(9,-15-s*3,5,1,ML);R(14,-15-s*3,2,1,RJ);EB(-13,-11,7,4,ML);P(-11,-10,RJ);P(-9,-9,DO)});
 pon('doc'+s,396,0,40,30,()=>{perro(3,0,CR,{d:-1})});pon('enf'+s,364,0,36,30,()=>{michi(0,0,{c:4,t:NI,br:[[4,14],[9,9+s*2]]});R(-2,-21,5,3,NI);R(0,-21,1,3,RJ);R(8,-11+s*2,6,1,H3)})},
piezas:[{x:152,abajo:1,f:()=>S(66,55,()=>{ // banco de carpintero con la casa de muñecas
 R(0,26,66,4,'#e0a058');R(0,26,66,1,CREAM);R(0,30,66,2,'#9a5a34');for(const x of [3,57]){R(x,32,6,23,'#c07a44');R(x,32,2,23,'#e0a058')}R(0,31,8,6,'#e84a50');R(1,37,2,6,'#c8d0e8');
 R(9,21,12,5,'#4a90d8');R(9,21,12,1,'#a0d0ff');R(13,18,4,3,'#ffc84a');
 R(32,4,30,22,'#f0708a');R(32,4,30,1,'#ffb0c0');for(const [x,y] of [[35,6],[50,6],[35,16],[50,16]]){R(x,y,9,8,CREAM);R(x+1,y+1,7,6,y<9?'#8fd0f0':'#ffd870')}R(45,15,4,11,'#7a3a50');R(36,19,5,3,'#58b888');R(52,10,4,3,'#e84a50');R(28,0,37,4,'#3fa8a0');R(28,0,37,1,CREAM)}),pl:[[0,28,30],[28,65,56]]}],
obst:[{b:'cp',x:118,hb:[15,12],f:i=>memo('sen'+i,()=>S(24,i?88:15,()=>{ // señal del tren: abajo cierra el paso en rojo; arriba cuelga del eje y deja pasar agachado
  const y=i?72:3;if(i){for(const x of [6,16]){R(x,0,2,72,'#c8d0e8')}R(3,0,18,3,'#ffc84a')}else{R(5,0,3,3,'#c8d0e8');R(16,0,3,3,'#c8d0e8')}
  R(0,y,24,12,'#e8343c');N(3,k=>pg('#ffffff',2+k*8,y+11,5+k*8,y+11,8+k*8,y,5+k*8,y));R(0,y,24,1,'#ff9a90');R(0,y+11,24,1,'#9a1c30');EB(8,y+2,8,8,INK);EB(9,y+3,6,6,i?'#6affa0':'#ffe060');P(10,y+4,'#ffffff');if(i)pg('#ffc84a',8,y+13,16,y+13,12,y+16)}))},
 {b:'wk',n:2,v:28,fps:5,x:240,f:i=>S(18,18,()=>{const c='#38c0c8',s='#1f7f98';R(5,0,9,7,c);R(5,0,9,1,'#a8f4f0');R(5,2,7,3,INK);R(6,3,2,1,'#ffe060');R(9,3,2,1,'#ffe060');R(4,8,10,6,'#ff8a3a');R(4,8,10,1,'#ffc080');R(6,10,4,2,CREAM);R(1,8+i,3,2,s);R(14,9,1,2,INK);R(15,i?7:8,3,i?6:4,'#ffd050');R(i?4:6,14,3,4,s);R(i?10:9,14,3,4,s);R(i?3:5,17,4,1,INK);R(i?9:8,17,4,1,INK)})}, // robot de lata a cuerda
 {b:'pp',n:3,per:2.6,duty:.4,hbA:[13,16],hbI:[0,0],x:334,f:i=>S(18,20,()=>{ // caja de sorpresas: el resorte salta
  if(i>1){for(let k=0;k<4;k++)R(k%2?6:7,8+k,5,1,k%2?'#c8d0e8':'#8a94b8');pg('#ff9a3c',4,4,4,-1,8,2);pg('#ff9a3c',9,2,13,-1,13,4);EB(3,0,11,8,'#ff9a3c');EB(5,4,7,4,'#fff0d8');P(6,3,INK);P(10,3,INK);R(7,6,3,1,'#c83050');R(4,7,9,2,'#38c0c8')}
  const y=i>1?0:i?2:0;if(i>1)pg('#8a58d8',14,11,18,3,17,2,13,10);else{R(1,8-y,16,3,'#8a58d8');R(1,8-y,16,1,'#c8a0ff');if(i){R(3,9,12,2,INK);R(5,9,2,1,'#ffe060');R(10,9,2,1,'#ffe060')}}
  R(2,11,14,9,'#ff4a78');R(2,11,14,1,'#ffa0b8');R(2,18,14,2,'#a82050');pg('#ffd84a',9,12,12,15,9,18,6,15);R(16,14,2,1,'#c8d0e8');R(17,12,1,3,'#ffd84a')})}]
};

/* ---------- cocina: hornallas y pan de especias a la izquierda; en el medio, el tanque de chocolate colgado del techo, tan bajo que se pasa de panza; a la derecha, la mesa de glasear ---------- */
const taza=(x,y,c=RJ)=>{R(x-3,y-6,6,6,c);R(x-3,y-6,6,1,'#7a4632');R(x+3,y-5,2,3,c);R(x-3,y-5,1,4,lt(c,.35))},galleta=(x,y,k=0)=>{const c='#c07c44';if(k===1){pg(c,x,y-8,x+4,y-2,x-4,y-2);R(x-1,y-2,2,2,c);P(x,y-6,NI);P(x-2,y-3,RJ);P(x+1,y-4,NI)}else if(k===2){pg(c,x,y-7,x+4,y-3,x+3,y,x-3,y,x-4,y-3);R(x-1,y-3,2,3,NI);P(x,y-5,RJ)}else{EB(x-3,y-6,6,6,c);P(x-1,y-4,NI);P(x+1,y-2,RJ);P(x+1,y-5,NI);P(x-2,y-2,NI)}},frasco=(x,y,c)=>{R(x-3,y-8,7,8,'#a8c8e0');R(x-2,y-6,5,6,c);R(x-3,y-10,7,2,BR);R(x-3,y-8,1,7,NI)};
const olla=(x,y,r,c=CO)=>{R(x-r,y-r,r*2,r,c);R(x-r,y-r,2,r,lt(c,.4));R(x+r-3,y-r,3,r,so(c));R(x-r-1,y-r-1,r*2+2,2,lt(c,.25));R(x-r-3,y-r+2,3,2,c);R(x+r,y-r+2,3,2,so(c))};
const sarten=k=>memo('sar'+k,()=>draw(20,30,()=>{const r=[7,5,8][k],c=[CO,'#8890a8','#c8504c'][k],y=28-r*2;R(9,0,2,2,NI);R(9,2,3,y,'#4a3448');R(9,2,1,y,H2);EB(10-r,y,r*2,r*2,lt(c,.3));EB(11-r,y+1,r*2-2,r*2-2,so(c,.5));EB(12-r,y+2,r*2-3,r*2-3,so(c,.32));R(10-r+3,y+3,2,2,c)}));
TRE.esc.cocina={w:474,hueco:1,tunel:[[222,92]],
fondo(w){const f='#c08a38',T=222;
 // chimeneas y techo redondo
 for(const x of [128,366]){R(x,-128,14,24,'#7a4a4c');for(let y=-126,j=0;y<-106;y+=4,j++)for(let i=0;i<3;i++)R(x+i*5-(j%2)*2+1,y,4,3,'#9a5c54');R(x-2,-130,18,4,H2);nieve(x-2,18,-131,3)}
 // azulejos crema con guarda azul; zócalo de madera
 R(8,-104,w-16,104,'#c8b8a8');for(let y=-104,j=0;y<-26;y+=8,j++)for(let x=8;x<w-8;x+=8){const q=hs(x,j);R(x,y,7,7,j===5?'#5878ac':q>.8?'#ecdcc4':q<.2?'#d4c4b0':'#e0d0ba');if(j===5){R(x+2,y+1,3,5,CR);R(x+1,y+2,5,3,CR);R(x+3,y+3,1,1,RJ)}}R(8,-26,w-16,26,'#7c5048');for(let x=8;x<w-8;x+=16){R(x+1,-23,14,20,'#8e6054');R(x+1,-23,14,1,'#b07c68')}R(8,-26,w-16,2,ML);
 calada(20,-90,54,34,MD,1);calada(332,-90,54,34,MD,1);
 // ristras y bolsas de harina
 R(16,-52,86,3,ML);R(16,-52,86,1,CR);['#e8b050','#a85a40','#e8e0d0','#c85060','#7a9a60'].forEach((c,i)=>frasco(24+i*10,-52,c));taza(76,-52);taza(86,-52,VE);taza(96,-52,'#4a78b8');
 for(const [x,y,s] of [[14,0,18],[31,0,18],[22,-15,17]]){EB(x,y-s+2,s,s-2,PA);R(x+2,y-6,s-4,6,PA);R(x+s/2-3,y-s,6,4,'#c8b090');R(x+4,y-9,s-8,3,RJ);R(x+s-5,y-12,2,10,'#c8b090')}
 // cocina económica de hierro, con campana de cobre
 pg(CO,124,-104,146,-104,160,-66,112,-66);pg(lt(CO,.35),124,-104,128,-104,117,-66,112,-66);pg(so(CO,.25),142,-104,146,-104,160,-66,153,-66);R(109,-67,54,4,CO);R(109,-67,54,1,lt(CO,.5));for(let x=112;x<162;x+=6)P(x,-65,so(CO));
 caja(108,-30,60,30,HI);R(106,-32,64,4,H2);R(106,-32,64,1,H3);for(const x of [112,142]){caja(x,-24,22,16,'#2c2848');R(x+3,-20,16,9,'#ff9040');R(x+5,-18,12,6,'#ffd070');N(4,i=>R(x+4+i*4,-20,1,9,PZ));R(x+4,-26,14,1,BR)}R(108,-5,60,1,BR);R(110,-3,6,3,PZ);R(160,-3,6,3,PZ);
 olla(121,-32,9);olla(150,-32,8,'#4a80b8');halo(138,-14,30,'#ffa050','12');
 // tanque de cobre: zunchos, visor con el nivel, boca de carga y pasarela
 for(const x of [T+14,T+72]){R(x,-104,5,44,HI);R(x,-104,1,44,H3)}R(T+4,-76,84,3,HI);R(T+4,-76,84,1,H3);for(let x=T+6;x<T+90;x+=9)R(x,-73,1,9,H2);
 EB(T-2,-66,26,52,so(CO,.3));EB(T+68,-66,26,52,so(CO,.3));R(T+10,-66,72,53,CO);R(T+4,-62,84,49,CO);R(T+1,-54,90,41,CO);R(T+5,-61,80,3,lt(CO,.5));R(T+2,-54,88,5,lt(CO,.18));R(T+1,-30,90,10,so(CO,.22));for(const x of [T+14,T+72]){R(x,-66,5,52,BR);R(x,-66,1,52,CR);for(let y=-62;y<-20;y+=7)P(x+2,y,so(BR,.5))}
 cartel('CHOCOLATE',T+46,-54,'#6a3428',CR);R(T+24,-36,44,8,PZ);R(T+25,-35,42,6,'#f0d8b0');R(T+25,-35,30,6,'#6e3c2c');N(6,i=>R(T+29+i*7,-35,1,2,PZ));
 // franja de aviso, luces y flechas: hay que agacharse
 R(T-1,-22,94,9,PZ);for(let x=0;x<94;x++)for(let y=0;y<8;y++)if((x+y)%12<6)P(T-1+x,-22+y,'#ffc840');R(T-1,-14,94,1,CR);
 for(const x of [T-7,T+94]){R(x,-34,6,17,HI);R(x,-34,6,1,H3);R(x+1,-31,4,4,'#ff6a50');pg(DO,x,-25,x+6,-25,x+3,-19);halo(x+3,-29,12,'#ff8060','20')}
 // canilla que llena las tazas del reparto
 R(T-30,-44,32,4,BR);R(T-30,-44,32,1,CR);R(T-32,-44,5,12,BR);R(T-33,-48,7,3,RJ);R(T-46,-14,38,3,MD);R(T-46,-14,38,1,ML);for(const x of [T-44,T-12])R(x,-11,3,11,MO);taza(T-40,-14);taza(T-30,-14,VE);taza(T-20,-14,'#4a78b8');
 // mesa de glasear, rejilla de galletas y casita a medio hacer
 R(324,-17,86,3,MD);R(324,-17,86,1,ML);for(const x of [328,366,402])R(x,-14,3,14,MO);N(4,i=>galleta(357+i*8,-17,i%3));
 R(330,-5,66,2,MD);regalo(340,-5,10,6,RJ);regalo(354,-5,12,7,VE);regalo(370,-5,9,6,'#4a78b8');
 R(324,-46,84,2,H3);R(324,-46,84,1,NI);N(7,i=>galleta(332+i*11,-46,(i*2)%3));for(const x of [326,404])R(x,-56,2,12,H2);
 // alacena: tortas, budines y la torre de tazas
 R(414,-84,48,84,MO);R(416,-82,44,80,'#5c3a40');R(412,-87,52,4,ML);R(412,-87,52,1,lt(ML,.4));N(4,i=>{const y=-65+i*17;R(416,y,44,2,ML);R(416,y,44,1,lt(ML,.3))});
 R(420,-72,14,7,'#7a4632');R(420,-74,14,3,NI);for(const x of [422,426,430])R(x,-76,2,2,RJ);R(425,-65,4,1,H3);EB(440,-76,16,11,'#8a4e34');EB(441,-77,14,5,NI);R(447,-79,3,2,RJ);R(446,-81,2,2,VE);
 for(const [x,c] of [[422,RJ],[431,VE],[440,'#4a78b8'],[449,DO]]){taza(x,-48,c);taza(x,-54,c)}
 R(419,-37,17,6,PA);R(419,-39,17,3,'#e8909c');R(422,-43,11,5,PA);R(422,-45,11,3,'#e8909c');R(427,-48,1,3,CR);P(427,-49,DO);N(3,i=>galleta(443+i*6,-31,i));
 for(const x of [418,440]){caja(x,-12,18,10,'#6e464a');R(x+7,-8,4,2,BR)}frasco(424,-14,RJ);frasco(434,-14,DO);frasco(444,-14,VE);frasco(454,-14,'#7a4632');
 noche(0,-104,w,104,'30');
 // barral de donde cuelgan las sartenes
 R(10,-94,206,2,HI);R(10,-94,206,1,H3);for(const x of [84,176,210])R(x,-104,2,10,HI);
 lamp(92,-84,84,16);lamp(352,-94,94,16);guir(316,-96,w-10,-96,7);
 poste(0,-104,f);poste(w-9,-104,f);techo(w,-104,14,f);cartel(NT('COCINA','KITCHEN','COZINHA'),68,-119,VE,CR);
 velo(50,-52,54,52,'#6a5058')},
piso(w,h){bastidor(0,w,h,'#c08a38',NT('GALLETAS','COOKIES','BISCOITOS'),()=>{tanque(112,66,CO);cofre(188,50,'#8e9ab8');
 // la heladera de abajo: botellas de leche al fresco de la noche
 for(const x of [252,296])R(x,23,2,3,PZ);caja(246,25,60,15,'#6a7aa8');R(248,27,56,11,PZ);N(8,i=>{R(250+i*7,30,5,8,NI);R(251+i*7,28,3,2,i%2?RJ:'#4a78b8')})})},
vivo(w,t){marcha(0,w,0,t,ejes(0,w));const s=fl(t*4)%2,a=sin(t*2.4);
 N(4,i=>D(sarten(i%3),[96,166,182,199][i]-10+rd(a*1.4),-93));
 for(const x of [121,150])N(2,i=>{const u=(t*.5+i/2+x*.01)%1;vaho(x+sin(u*5+x)*3,-44-u*20,3+fl(u*3),.6*(1-u))});for(const x of [135,373])N(2,i=>{const u=(t*.45+i/2)%1;vaho(x-u*26,-134-u*14,4+fl(u*4),.6*(1-u))});
 pon('coc'+s,180,0,64,46,()=>{michi(0,0,{d:-1,c:2,chef:1,t:NI,dl:RJ,pt:HI,br:[[-10,6+s*2],[5,14]]});L(-12,-15+s*2,-28+s*3,-41,ML)});
 // chorro de chocolate
 R(192,-32,2,12,'#6e3c2c');P(192,-32+fl(t*20)%12,'#a86848');vaho(192,-24,3,.4);
 pon('rem'+s,274,-73,40,44,()=>{per(0,0,{t:'#58a088',p:SKINS[3],chef:1,dl:CR,br:[[-3,4+s],[5,4-s]]});L(6,-14-s,9+s*3,3,ML)});
 pon('gla'+s,344,0,40,30,()=>{per(0,0,{t:'#c8607a',p:SKINS[1],largo:1,g:VE,dl:CR,br:[[-5,2],[6,s]]});R(7,-13+s,3,4,NI);R(8,-9+s,1,2,RJ)});
 pon('gl2'+s,390,0,40,30,()=>{per(0,0,{d:-1,t:AZ,p:SKINS[4],pelo:'#d89048',chef:1,ri:1,br:[[-7,1],[2,7]]});galleta(-10,-9-s*2,1)})},
piezas:[{x:52,f:()=>S(54,55,()=>{ // mesada con la casita de pan de especias
 R(0,25,54,4,'#e0a058');R(0,25,54,1,CREAM);R(2,29,50,24,'#d8505a');R(2,29,50,2,'#8a2c40');for(const x of [5,28]){R(x,34,21,16,'#f07a78');R(x,34,21,1,'#ffb8a8');R(x+8,40,5,2,'#ffd050')}R(3,53,6,2,INK);R(45,53,6,2,INK);
 R(26,5,24,20,'#c8783c');R(26,5,24,1,'#f0a860');for(const x of [29,43]){R(x,9,5,6,'#ffe070');R(x-1,15,7,1,CREAM)}R(36,14,5,11,'#7a3c28');N(4,i=>R(27+i*6,19,2,2,i%2?'#ff5a60':'#5ad0a0'));R(24,1,29,4,CREAM);R(24,1,29,1,'#ffffff');N(6,i=>R(25+i*5,5,2,2+i%2,CREAM));N(5,i=>R(27+i*5,2,2,2,['#ff5a60','#5ad0a0','#ffc83a'][i%3]));
 EB(4,15,18,10,'#f8f0e0');R(2,20,22,5,'#5a98e0');R(2,20,22,1,'#b0d8ff')}),pl:[[0,24,30],[24,53,54]]}],
obst:[{b:'hg',x:134,hb:[14,10],f:()=>S(16,88,()=>{R(7,0,2,70,'#ffc84a');for(let y=2;y<70;y+=4)R(7,y,2,1,'#a86820');R(4,0,8,2,'#c8d0e8');tl('#c8d0e8',1,3,76,5,70,10,70,12,76);R(1,76,14,11,'#ff5048');R(1,76,3,11,'#ff9a88');R(12,76,3,11,'#b82838');R(0,75,16,2,CREAM);EB(6,80,5,5,CREAM)})}, // la olla roja que cuelga de su cadena
 {b:'rl',n:8,v:34,fps:9,x:204,f:giraG('gall',7,(u,v,r)=>{if((u-2)**2+(v+3)**2<2.5)return '#ff4a5a';if((u+3)**2+v*v<2.5)return '#4ad0a0';if((u-2)**2+(v-3)**2<2.5)return '#ffd23a';return r>27&&r<40?'#fff6e8':'#d88a44'})}, // galleta rodadora
 {b:'wk',n:2,v:26,fps:6,x:364,f:i=>S(21,17,()=>{const c='#b8b4d0';R(10-i,14,2,3,'#ff9aa8');R(14+i,14,2,3,'#ff9aa8');EB(9,7,9,8,'#ffffff');tl('#ff9aa8',1,18,12,20,10,20,7);EB(8,4,8,7,c);EB(11,2,5,5,c);EB(12,3,3,3,'#ff9aa8');P(9,7,INK);P(7,8,'#ff6a80');R(10,0,6,3,'#ffffff');R(0,4,8,9,'#3aa878');R(0,4,8,2,'#7a4030');R(1,3,3,1,'#ffffff');R(0,6,2,6,'#80e0b0');R(8,8,2,2,'#3aa878');EB(1,13,4,4,INK)})}] // el ratoncito que reparte chocolate
};

/* ---------- correo: el casillero de los pueblos, la puerta corrediza por donde el gancho pesca las sacas sin frenar, y la montaña de cartas que cae de la tolva ---------- */
const SOB=['#fff4dc','#f0dcc0','#c8dcf4','#f4c8c0','#d0e8d0'];
const sobre=(x,y,k=0,d=0)=>{const c=SOB[k%5],s=so(c,.22);if(d){pg(c,x,y+2,x+7,y,x+8,y+5,x+1,y+7);L(x+1,y+3,x+5,y+4,s);P(x+4,y+4,RJ);return}R(x,y,9,6,c);R(x,y+5,9,1,s);if(k%2){L(x,y,x+4,y+3,s);L(x+8,y,x+4,y+3,s);R(x+4,y+2,1,2,RJ)}else{R(x+6,y+1,2,2,k%3?VE:RJ);R(x+1,y+3,4,1,s)}};
const saca=(w=18,h=24)=>{EB(0,h-w*.8,w,w*.8,'#d8b078');R(1,h*.42,w-2,h*.38,'#d8b078');pg('#d8b078',1,h*.45,5,5,w-5,5,w-1,h*.45);R(4,3,w-8,2,RJ);pg('#c89c64',4,3,3,0,w-3,0,w-4,3);R(w-5,h*.4,3,h*.5,'#b08850');EB(w/2-3,h*.5,6,5,VE);P(w/2,h*.5+2,CR)};
TRE.esc.correo={w:420,hueco:1,
fondo(w){const f='#2f7a58',A=136,B=234;
 tablas(8,-104,w-16,104,'#6c6a7c',10);R(8,-24,w-16,24,'#54506c');for(let x=8;x<w-8;x+=20){const n=min(18,w-9-x);R(x+1,-21,n,18,'#625e7c');R(x+1,-21,n,1,'#7e7a98')}R(8,-26,w-16,3,ML);
 // casillero: una casilla por pueblo, con su chapita
 R(12,-98,114,66,MD);R(10,-100,118,3,ML);R(10,-33,118,3,ML);N(6,j=>N(9,i=>{const x=14+i*12.4,y=-96+j*10.4;R(x,y,11,9,'#3a2838');const n=fl(hs(i,j+2)*4);N(n,q=>{R(x+1+q*3,y+2+hs(q,i)*2,2,6,SOB[fl(hs(i+q,j)*5)])});if(n<1&&hs(i,j)>.4)N(2,q=>R(x+1,y+6-q*2,9,1,SOB[q+1]));R(x+3,y+8,5,1,BR)}));
 // mostrador con sellos, balanza y tampón
 R(14,-18,112,3,MD);R(14,-18,112,1,ML);for(const x of [16,68,122])R(x,-15,3,15,MO);R(24,-22,8,4,RJ);R(27,-26,2,4,MO);R(26,-28,4,2,ML);R(36,-20,9,2,'#4a78b8');R(98,-20,14,2,H3);R(104,-26,2,6,BR);EB(98,-34,14,9,CR);L(105,-30,109,-32,RJ);regalo(80,-18,12,8,CO);sobre(52,-24,1);sobre(56,-26,2,1);R(30,-8,40,8,'#a87c4c');N(6,i=>sobre(31+i*6,-13+(i%2)*2,i,i%2));R(28,-9,44,2,ML);
 // la puerta abierta: afuera corre la noche
 R(A-4,-98,B-A+8,98,MD);borra(A,-94,B-A,94);R(A,-94,B-A,94,'#8fb4ff10');for(const x of [A-22,B+4]){}R(120,-99,132,3,HI);R(120,-99,132,1,H3);for(const x of [A+6,B-8])R(x,-97,3,4,BR);
 for(const x of [A,B-16]){tablas(x,-93,16,92,'#4a8068',8);R(x,-93,16,2,lt(f,.3));R(x,-50,16,3,so(f,.2));L(x+1,-48,x+14,-3,so(f,.2),2);L(x+1,-92,x+14,-52,so(f,.2),2);R(x,-3,16,3,so(f,.3))}hielos(A+16,B-A-32,-93);nieve(A+16,B-A-32,-1,2);
 R(A+16,-15,B-A-32,2,BR);for(let x=A+20;x<B-16;x+=10)R(x,-13,1,13,so(BR,.2));
 // tolva de madera y la montaña de cartas
 pg(so(ML,.25),304,-104,368,-104,350,-84,322,-84);pg(ML,308,-104,364,-104,347,-86,325,-86);R(320,-87,32,4,BR);R(320,-87,32,1,CR);sobre(326,-90,0,1);sobre(337,-91,1);
 const top=x=>-8-54*max(0,sin(clamp((x-242)/190,0,1)*PI*.94))**1.15-3*sin(x*.4);
 for(let x=242;x<w-8;x++)R(x,top(x)+3,1,-top(x),'#c8b090');for(let j=0;j<13;j++)for(let x=240+(j%2)*5;x<w-15;x+=8){const y=-68+j*5.4+hs(x,j)*3;if(y>top(x+4)-1)encima(()=>{sobre(x,min(y,-6),fl(hs(x,j+4)*5),hs(j,x)>.5);R(x,min(y,-6)+6,8,1,'#7a607040')})}
 // los que quedaron adentro: un michi que duerme arriba y un perro que nada
 dorm(300,-52,0);EB(379,-54,12,11,ML);EB(376,-54,5,10,so(ML,.4));EB(388,-54,5,10,so(ML,.4));EB(381,-48,8,5,lt(ML,.5));R(384,-48,3,2,INK);P(382,-50,INK);P(387,-50,INK);EB(372,-44,5,4,ML);EB(391,-44,5,4,ML);R(376,-43,18,4,SOB[0]);sobre(374,-39,3,1);sobre(388,-39,2);
 cartel(NT('CARTAS','LETTERS','CARTAS'),275,-88,RJ,CR);
 // recorte del reno que alguien mandó dibujado
 for(const [x,y,c] of [[256,-68,DO],[380,-92,'#8fb8e0']]){R(x,y,20,15,CR);R(x+8,y-1,3,2,RJ);if(c===DO){pg(VE,x+10,y+2,x+15,y+10,x+5,y+10);R(x+9,y+10,2,3,MD);P(x+10,y+2,RJ)}else{EB(x+5,y+3,9,9,GA[0]);P(x+5,y+3,GA[0]);P(x+13,y+3,GA[0]);P(x+7,y+7,INK);P(x+11,y+7,INK)}}
 noche(0,-104,w,104,'28');lamp(70,-104+18,70,18);lamp(286,-94,80,16);halo(337,-76,24,DO,'10');
 poste(0,-104,f);poste(w-9,-104,f);techo(w,-104,6,f);
 // respiraderos y la corneta del correo en el techo
 for(const x of [60,360]){R(x,-122,20,10,H2);R(x-3,-125,26,4,HI);nieve(x-3,26,-126,4);for(let i=2;i<20;i+=4)R(x+i,-119,2,6,PZ)}
 cartel(NT('CORREO','MAIL','CORREIO'),185,-117,'#24604a',DO,2)},
piso(w,h){bastidor(0,w,h,'#2f7a58','POSTAL 24',()=>{cofre(114,46,'#a04a48');
 R(176,23,2,3,PZ);R(236,23,2,3,PZ);caja(170,25,74,15,'#7a5c44');R(173,27,68,12,PZ);dorm(208,39,3);sobre(224,33,0,1);sobre(178,34,2);R(186,37,12,2,RJ);
 cofre(254,48,'#4a5a88')})},
vivo(w,t){marcha(0,w,0,t,ejes(0,w));const s=fl(t*4)%2,u=t%4,px=236-u*150,pe=px<176;
 // el poste de afuera trae la saca; el gancho la pesca
 g.save();g.beginPath();g.rect(152,-92,66,92);g.clip();if(px>130){R(px+12,-78,3,78,HI);R(px-2,-78,16,2,HI);R(px-4,-80,20,2,NI)}const sc=memo('saca',()=>draw(18,24,()=>saca()));if(!pe)D(sc,px-9,-75);g.restore();
 const g0=pe&&u<3?1:0;D(memo('gan'+g0,()=>draw(40,38,()=>{const k=g0?10:0;L(35,35,k+4,3,H3,2);R(k,1,6,2,BR)})),176,-69);if(pe&&u<3)D(sc,180,-66+min(24,(u-.4)*22));
 pon('guc'+s,206,0,40,36,()=>per(0,0,{d:-1,t:'#3f6cb0',q:RJ,buf:DO,p:SKINS[1],bar:'#c87840',br:[[-6,-3-s],[4,-5-s]]}));
 // la que reparte en el casillero, de la escalera
 pon('rep'+s,120,0,46,66,()=>{for(const x of [-8,5])L(x,0,x+3,-54,ML,2);N(6,i=>R(-6+i*.4,-7-i*8,14,2,MD));g.translate(1,-23);per(0,0,{d:-1,t:'#d8705a',p:SKINS[0],pelo:'#a84a30',rod:1,g:0,br:[[-8,-4-s*4],[3,4]]});sobre(-17,-17-s*4,2)});
 pon('sel'+s,38,0,36,30,()=>{michi(0,0,{d:-1,c:1,t:VE,q:RJ,br:[[-8,s?9:14],[5,13]]});R(-11,s?6:11,5,4,RJ)});
 N(5,i=>{const v=(t*.55+i/5)%1;D(memo('sob'+i%3,()=>draw(10,8,()=>sobre(0,0,i%3,i%2))),332+sin(v*9+i*2)*6,-86+v*v*27)});
 pon('pal'+s,374,0,40,30,()=>{per(0,0,{d:1,t:'#8a5a90',p:SKINS[3],g:VE,ri:1,br:[[4,3-s*2],[8,-s*4]]});L(4,-8-s*2,14,-14-s*4,ML);R(13,-18-s*4,7,4,H3);sobre(13,-22-s*4,1)})},
piezas:[{x:58,f:()=>S(46,30,()=>{ // saca de correo bien inflada: rebota
 EB(0,5,46,25,'#e8b468');R(1,14,44,12,'#e8b468');EB(3,6,30,12,'#f8d498');R(36,12,6,14,'#c08840');R(4,27,38,3,'#b87c3c');N(5,i=>L(6+i*8,9,8+i*8,14,'#c08840'));EB(16,14,14,12,'#2f9a6c');pg(CREAM,19,19,27,16,27,23);R(18,18,3,4,CREAM);R(3,2,40,4,'#e8404a');R(3,2,40,1,CREAM)}),pl:[[2,44,27,'b']]},
 {x:290,f:()=>S(60,53,()=>{ // encomiendas apiladas
 R(0,25,60,28,'#d08a4c');R(0,25,60,3,'#f0b878');R(0,25,60,1,CREAM);R(0,50,60,3,'#9a5a30');R(14,28,4,25,'#e8404a');R(0,38,60,3,'#e8404a');R(30,31,22,13,CREAM);R(33,34,10,1,INK);R(33,37,13,1,INK);R(46,33,4,5,'#3a9ad8');
 R(26,3,30,22,'#4a86d8');R(26,3,30,2,'#a0ccff');R(39,3,4,22,'#ffd050');R(26,12,30,3,'#ffd050');R(24,0,34,4,'#4a86d8');R(24,0,34,1,CREAM);EB(4,14,14,11,'#e8404a');R(10,14,2,11,'#ffd050');R(6,13,10,2,'#ffd050')}),pl:[[0,25,28],[25,58,53]]}],
obst:[{b:'fl',n:2,v:58,fps:6,amp:1,y:[7,9],x:196,f:i=>S(20,12,()=>{const a=i;pg('#ffffff',0,6+a,19,0,15,7);pg('#a8c8f0',4,7+a,15,7,17,11);pg('#d8e8ff',0,6+a,15,7,19,0);R(13,2,4,3,'#ff4a54');R(8,5+a,3,1,'#5a8ad0')})}, // carta plegada en avioncito
 {b:'hp',n:2,v:24,bh:15,per:.85,x:112,f:i=>S(18,i?18:16,()=>{const y=i?6:4;pg('#ff9a3c',3,y+2,3,0,8,y+1);pg('#ff9a3c',10,y+1,15,0,15,y+2);R(4,y-2,10,4,'#ff9a3c');P(6,y-1,INK);P(11,y-1,INK);R(0,y+1,18,2,'#ffe0a0');R(1,y+3,16,9,'#a058d0');R(1,y+3,16,1,'#d8a0ff');R(7,y+3,4,9,'#ffd84a');R(1,y+11,16,1,'#5a2a88')})}, // el regalo que no se aguantó
 {b:'rl',n:8,v:34,fps:9,x:376,f:giraG('esta',7,(u,v,r)=>{const a=Math.atan2(v,u),k=r**.5;if(r>38&&sin(a*9)>.55)return null;if(r<5)return INK;if(abs((k-a/(2*PI)*3+9)%3-1.5)<.5)return '#b82848';return u>1&&v<-1?'#ffe8a0':'#ff6a7c'})}] // rollo de estampillas
};
}


/* Villa Navidad, camino «El tren de los regalos», parte b */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k),N=(n,f)=>{for(let i=0;i<n;i++)f(i)},F=(l,f)=>l.forEach(q=>f(q)),V=(a,b,s,f)=>{for(;a<b;a+=s)f(a)},Q=(x,y,w,h,c,l)=>{R(x,y,w,h,c);R(x,y,w,1,l||lt(c,.35))},pr=b=>b?[[b[0],b[1]],[b[2],b[3]]]:[];
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+9.3)*43758.5453;return q-fl(q)},NT=(e,n,p)=>words280(e,n,p);
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),pon=(k,x,y,w,h,f)=>D(memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h);f()})),x-(w>>1),y-h); // pose horneada: x al centro, y al pie
const NV='#eef4ff',NS='#b8cce8',NB='#7c98c8',RJ='#c83a40',VE='#2f7a58',MD='#8a5a3c',MC='#b07a4c',MO='#5c3c38',OR='#ffce6a',CR='#fff0d0',AZ='#4a7cc0',AM='#ffc850',BL='#ffffff',AO='#ffd060',BO='#343e68',BR='#ffb050',PC='#a0b0dc',RS='#ff9ab0',NA='#ff9a38',RV='#f04038',BT='#4a5686',LI='#8a5a98',GR='#8090c4',KR=CREAM,FE='#4a5478',LZ='#ffe09a',PZ='#5a6490',GA=['#e0904c','#6e7090','#f0e4d8','#a8a4b8','#b87c54'],CO=[RJ,VE,OR,'#4a7cc0','#e88aa0',CR];
const no=(c,k=.3)=>mix(c,'#182452',k);
const halo=(x,y,r,c=BR,n=4,a='16')=>N(n,i=>{const k=r*(1-i/n);EB(x-k,y-k,k*2,k*2,c+a)});
const velo=(x,y,w,h,c='#5a78b0')=>N(4,i=>R(x-6+i*3,y-6+i*3,w+12-i*6,h+6-i*3,c+'1a'));
const copete=(x,y,w,k=3)=>{N(w,i=>{const h=k*(.65+.35*sin(i*.55+x))*min(1,(i+1)/3,(w-i)/3);R(x+i,y-h,1,h+1,NV);P(x+i,y,NS)})};
const atop=f=>{const o='globalCompositeOperation',q=g[o];g[o]='source-atop';f();g[o]=q},hu=(x,y,w,h)=>{const o='globalCompositeOperation',q=g[o];g[o]='destination-out';R(x,y,w,h,BL);g[o]=q}; // teñir solo lo pintado; abrir un hueco
const farol=(x,y,r=24)=>{halo(x,y+4,r);pg(FE,x-4,y,x+5,y,x+2,y-4,x-1,y-4);R(x-3,y,7,8,OR);R(x-1,y+1,3,6,'#fffbe8');R(x-3,y,1,8,FE);R(x+3,y,1,8,FE);R(x-4,y+8,9,2,FE);R(x-1,y-4,3,1,NV)};
const poste=(x,y,h=46,r)=>{R(x-1,y-h+8,3,h-8,FE);R(x-1,y-h+8,1,h-8,lt(FE,.3));R(x-3,y-3,7,3,FE);farol(x,y-h,r)};
const cartel=(s,x,y,c=VE,f=CR,k=1)=>{const w=tw(s,k)+10,a=rd(x-w/2),h=5*k+8;R(a-1,y-1,w+2,h+2,no(MD,.2));R(a,y,w,h,c);R(a+1,y+1,w-2,1,lt(c,.25));txt(s,x,y+4,f,k,.5)};
// pino por pisos: o.n nieve 0-1, o.l luces, o.c color
const pino=(x,y,h,o={})=>{const c=o.c||'#2a6a5a',n=max(3,rd(h/11)),W0=o.w||h*.32;R(x-1-h/40,y-h*.1,3+h/20,h*.1+1,MO);for(let k=n-1;k>=0;k--){const a=y-h+k*h*.88/n,b=a+h*.88/n*1.5,m=W0*(k+1)/n;for(let j=a;j<min(b,y-h*.07);j++){const u=(j-a)/(b-a),r=m*(.22+.78*u)*(k?1:u*.9+.1)+(rd(j)%2);R(x-r,j,r*2+1,1,no(c,.12));R(x-r,j,r*1.1,1,c);R(x-r*.8,j,r*.5,1,lt(c,.13));const q=hs(rd(j),k+h);R(x-r+q*r*1.6,j,2,1,no(c,.4))}
if(o.n!==0){const e=min(b,y-h*.07);for(let i=-m;i<m;i+=2)if(hs(rd(i),k+h)<(o.n||.6))R(x+i,e-2-abs(i)*.12-hs(rd(i),k)*2+(1-abs(i)/m)*-1,3,2,i<m*.2?NV:NS)}}
if(o.n!==0){R(x-1,y-h,3,3,NV)}if(o.l)N(o.l,i=>{const v=(i+.7)/o.l,q=sin(i*2.4)*W0*v*.8;luz(x+q,y-h*.93+v*h*.8,CO[i%6])})};
const luz=(x,y,c)=>{EB(x-3,y-3,7,7,c+'38');R(x-1,y-1,2,2,lt(c,.35));P(x-1,y-1,BL)};
const vj=(x,y)=>{pg(VE,x-4,y,x+4,y,x,y-11);P(x,y-12,OR);P(x-1,y-4,RJ);P(x+1,y-2,OR)};
const vent=(x,y,w,h,f,c=LZ)=>{R(x-1,y-1,w+2,h+2,no(MD,.35));R(x,y,w,h,c);R(x,y,w,2,lt(c,.4));if(f)f(x+w/2,y+h);else{R(x+w/2-.5,y,1,h,no(MD,.2));R(x,y+h*.45,w,1,no(MD,.2))}copete(x-2,y+h+1,w+4,2)};
const nieveT=(x,y,w,r,s,o={})=>{ // techo cargado de nieve; s = cuánto se mete la cumbrera
pg(NS,x-3,y,x+w+3,y,x+w-s,y-r,x+s,y-r);pg(NV,x-3,y-1,x+w*.62,y-1,x+w*.66-s*.5,y-r,x+s,y-r);N(w+6,i=>{const h=2.5+1.4*sin(i*.45+x);R(x-3+i,y-1,1,h,i<w*.6?NV:NS);if((i*7+x)%11===0)R(x-3+i,y+h-1,1,2+hs(i,x)*4,'#d4ecff')});R(x-2,y+2,w+4,1,'#24306048');N(5,i=>R(x+4+hs(i,x)*(w-12),y-3-hs(i,w)*(r-6),5,1,NB+'90'))};
const chim=(x,y,h=12)=>{R(x,y-h,7,h,'#8a5458');N(h/3,j=>R(x+(j%2)*3,y-h+j*3,3,1,'#6a4050'));R(x+5,y-h,2,h,'#6a4050');R(x-1,y-h-2,9,2,'#a06a64');copete(x-1,y-h-2,9,2)};
// p piel, t abrigo, g gorro, u bufanda, a delantal, ni chico, br brazos, d lado
const per=(x,y,o={})=>{const d=o.d||1,p=o.p||SKINS[0],t=o.t||RJ,al=o.ni?16:21,T=y-al,H=o.ni?6:7,b=o.b||'#3c4468',B=pr(o.br||[-3,6,3,6]);
R(x-3,y-5,3,5,b);R(x+1,y-5,3,5,no(b,.2));R(x-3,y-1,4,1,MO);R(x+1,y-1,4,1,MO);R(x-4,T+H,9,al-H-4,t);R(x-4,T+H,2,al-H-4,no(t,.28));R(x-4,y-5,9,1,o.a?t:lt(t,.35));if(o.a){R(x-2+d,T+H+2,5,al-H-5,o.a);R(x-2+d,T+H+5,5,1,no(o.a,.2))}
EB(x-4,T,9,H+1,p);if(o.pelo)R(d>0?x-4:x+2,T+2,3,H+(o.largo?3:-2),o.pelo);P(x+(d>0?2:-2),T+4,INK);P(x+(d>0?4:-4),T+4,INK);if(o.barba){EB(x-3+d,T+4,7,7,o.barba);P(x+d*3,T+5,'#c87860')}if(o.u){R(x-3,T+H-1,7,2,o.u);R(x-d*4-(d<0?1:0),T+H,2,5,no(o.u,.15))}
const G=o.g||VE;EB(x-4,T-2,9,6,G);R(x-4,T+1,9,2,lt(G,.45));EB(x-1,T-4,3,3,lt(G,.7));
B.forEach((m,i)=>{const a=x+(i?3:-3),q=T+H+1;L(a,q,a+m[0],q+m[1],i?lt(t,.12):no(t,.2),2);R(a+m[0],q+m[1],2,2,o.gu||lt(G,.3))})};
const mi=(x,y,o={})=>{const d=o.d||1,c=o.c||GA[0],cl=lt(c,.5),co=no(c,.35),h=o.s?16:20,T=y-h;tl(co,2,x-d*4,y-3,x-d*8,y-4,x-d*9,y-10,x-d*7,y-12);
if(o.s){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else F([-4,2],a=>{R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)});
R(x-4,T+9,9,h-13,o.t||c);if(!o.t)EB(x-1,T+10,5,6,cl);else R(x-4,T+13,9,1,lt(o.t,.3));if(o.u){R(x-4,T+9,9,2,o.u);R(x-d*4,T+10,2,5,no(o.u,.2))}
pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);
if(o.z){R(e-4,T+5,3,1,INK);R(e+2,T+5,3,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co);if(o.g){R(x-4,T,9,2,lt(o.g,.6));pg(o.g,x-4,T,x+5,T,x+2,T-5,x-2,T-5);EB(x-1,T-7,3,3,NV)}
pr(o.br).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?o.t||c:no(o.t||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const perro=(x,y,o={})=>{const d=o.d||1,c=o.c||'#b88a5c',cl=lt(c,.4),s=no(c,.35),T=y-22;tl(s,2,x-d*4,y-7,x-d*8,y-10,x-d*9,y-13);R(x-4,y-6,3,6,o.t||c);R(x+2,y-6,3,6,o.t||c);R(x-4,y-1,4,1,cl);R(x+2,y-1,4,1,cl);R(x-5,T+9,11,9,o.t||c);if(o.t){R(x-3,T+9,2,4,no(o.t,.35));R(x+2,T+9,2,4,no(o.t,.35))}EB(x-6,T,13,11,c);EB(x+d*4-4,T+5,9,6,cl);R(x+d*7-1,T+5,3,2,INK);P(x+d*4,T+9,'#c86a6a');EB(x-d*6-2,T+2,5,10,s);R(x+d*2-1,T+4,2,2,INK);P(x+d*2,T+4,NV);
if(o.g){R(x-6,T+1,13,2,no(o.g,.3));EB(x-5,T-3,11,6,o.g);R(d>0?x+4:x-8,T+1,5,1,no(o.g,.4));P(x,T-1,OR)}pr(o.br).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?c:s,2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const buho=(x,y,c='#a08474')=>{EB(x-4,y-9,9,9,c);EB(x-3,y-6,6,5,lt(c,.4));pg(c,x-4,y-6,x-4,y-11,x-1,y-8);pg(c,x+2,y-8,x+5,y-11,x+5,y-6);F([-3,1],a=>{R(x+a,y-8,3,3,CR);P(x+a+1,y-7,INK)});P(x,y-5,OR)};
const fig=(k,x,y,f,o)=>pon(k,x,y,36,34,()=>f(0,0,o));
const ave=(x,y,c=RJ,d=1)=>{EB(x-3,y-5,7,5,c);EB(x+d*2-2,y-7,5,5,c);P(x+d*2,y-5,INK);P(x+d*4+(d>0?0:0),y-5,OR);R(x-d*5,y-4,3,1,no(c,.3));P(x+d,y-2,CR)};
const zorro=(x,y,d=1)=>{const c='#d8804a';tl(c,3,x-d*6,y-4,x-d*11,y-5,x-d*14,y-8);EB(x-d*14-1,y-10,4,4,NV);EB(x-7,y-9,14,6,c);F([-5,-3,3,5],a=>R(x+a,y-4,1,4,no(c,.5)));EB(x+d*7-3,y-13,8,7,c);pg(c,x+d*7-3,y-11,x+d*7-2,y-16,x+d*7+1,y-12);pg(c,x+d*7+1,y-12,x+d*7+4,y-16,x+d*7+4,y-11);R(x+d*10-1,y-9,3,2,NV);P(x+d*8,y-10,INK);P(x+d*12,y-9,INK)};
const liebre=(x,y,d=1)=>{EB(x-4,y-7,9,7,NV);EB(x+d*3-2,y-10,6,6,NV);R(x+d*3-1,y-15,2,6,NS);R(x+d*3+1,y-15,2,6,NV);P(x+d*5,y-8,INK);EB(x-d*5-1,y-5,3,3,NS)};
const reg=(x,y,w,h,c,k=CR)=>{R(x,y-h,w,h,c);R(x+w-3,y-h,3,h,no(c,.25));R(x,y-h,w,2,lt(c,.25));R(x+w/2-1,y-h,3,h,k);R(x,y-h/2-1,w,2,k);EB(x+w/2-4,y-h-4,5,5,k);EB(x+w/2+1,y-h-4,5,5,no(k,.15));P(x+w/2,y-h-1,no(k,.4))};

TRE.U={per,mi,perro,pino,copete,halo,cartel,farol,poste,luz,reg,vent,nieveT,chim,ave,buho,no,pg,tl,hs};
/* lejos: del último resplandor a la noche cerrada; la luna con su anillo de hielo sube con av */
const PF=720,cima=(x,k)=>{let h=0;N(11,i=>{const c=i*PF/11+hs(i,k)*34,a=30+hs(i,k+3)*40,b=a/(.62+hs(i,k+5)*.3);F([-PF,0,PF],d=>h=max(h,a-abs(x-c-d)*a/b))});return h+3*sin(x*PI/45)*hs(fl(x/9),k)};
const monte=()=>draw(PF,150,()=>{const H=[];for(let x=-3;x<PF+3;x++)H.push(cima((x+PF)%PF,2));N(PF,x=>{const h=rd(H[x+3]),s=H[x+6]-H[x];R(x,90-h,1,h+60,'#4a64a0');for(let y=0;y<h;y++){const q=hs(fl((x+y*(s>0?-.7:.7))/3),fl(y/7)),v=y/max(12,h),n=q>.18+v*1.1;P(x,90-h+y,n?(s>0?'#c4d6f4':'#8aa4d4'):(s>0?'#5e7ab4':'#46609c'))}});
N(70,i=>{const y=100-i*.2;R(hs(i,51)*PF,y-hs(i,52)*30,14+hs(i,53)*34,1,'#a8c0e828')})});
const loma=(P0,h,al,c,s,cas)=>draw(P0,h+40,()=>{const Y=x=>rd(26+7*sin(x/P0*4*PI+s)+4*sin(x/P0*10*PI+s*2));N(P0,x=>{const y=Y(x);R(x,y,1,h+40-y,c);R(x,y,1,3,mix(c,NV,.5));if(hs(x,s)>.8)R(x,y+4+hs(x,s+1)*h*.7,4,1,mix(c,NV,.22))});
N(P0/7,i=>{const x=fl(hs(i,s+2)*P0),y0=hs(i,s+3)**1.4*h*.55,a=al*(.55+hs(i,s+4)*.6)*(1+y0/h);for(const d of [-P0,0,P0]){const y=Y(x)+y0+3;if(abs(x+d-P0/2)>P0/2+9)continue;N(a,j=>{const r=(j/a)*a*.3+(j%3)*.7;R(x+d-r,y-a+j,r*2+1,1,j%3<1?mix(c,NV,.55):mix(c,'#122248',.55))})}});
F(cas,([q,n])=>N(n,i=>{const x=q+i*al*.95+hs(i,q)*5,y=Y(x)+h*.12+hs(i,q+1)*h*.3,w=al*.7+hs(i,q+2)*4,a=al*.42;halo(x+w/2,y-a/2,al*.9,BR,2,'1c');R(x,y-a,w,a+1,mix('#7a5a70',c,.3));pg(mix(NV,c,.18),x-2,y-a,x+w+2,y-a,x+w*.72,y-a*2,x+w*.28,y-a*2);R(x+w*.2,y-a*.7,max(1,w*.18),a*.45,LZ);R(x+w*.6,y-a*.7,max(1,w*.18),a*.45,i%3?LZ:'#ff9a60')}));
});
const cielo=k=>draw(W,H,()=>{const y=GY-40;GRAD(0,0,W,y,k?['#0a1230','#10204a','#1c3468','#345490','#5474ac']:['#1a2458','#2c3c80','#5a5ca0','#a878a8','#f0a08c'],15);R(0,y,W,H,k?'#5474ac':'#f0a08c');
N(W*H/(k?420:900),i=>{const y=hs(i,2)**1.3*(GY-60),b=hs(i,3);P(hs(i,1)*W,y,b>.7?'#fff8e0':b>.35?'#a8bce8':'#6a80b8');if(b>.95){const x=rd(hs(i,1)*W);R(x-1,y,3,1,'#c8d8ff');R(x,y-1,1,3,'#fff8e0')}});
if(k)N(W*H/500,i=>{const u=hs(i,7),v=(hs(i,8)+hs(i,9)-1)*34;P(u*W,GY*.52-u*GY*.42+v,i%3?'#4a64a0':'#8098cc')});
});
const nubes=k=>draw(520,GY,()=>N(rd(GY/26),i=>{const x=hs(i,31)*520,y=10+(i+hs(i,32)*.6)*24,s=H>W?3:2,w=(50+hs(i,33)*70)*s/2;F([-520,0,520],d=>N(4,j=>{const a=w*[.3,.12,0,.18][j],b=w*[.36,.08,.2,.42][j];R(x+d+a,y+j*s,w-a-b,s,j?k?'#2e4a80':'#7a64a0':k?'#6a88c0':'#e8a0a8')}))}));
const luna=()=>draw(120,120,()=>{halo(60,60,48,'#a8c4f0',3,'10');N(200,i=>{const a=i*PI/100;P(60+cos(a)*50,60+sin(a)*50,'#dce8ff58');P(60+cos(a)*51,60+sin(a)*51,'#a8c4f030')});EB(45,45,30,30,'#fff4d8');EB(48,48,27,27,'#f0e0c4');EB(46,46,25,25,'#fff8e4');F([[52,51,7],[62,57,5],[55,64,6],[67,66,3],[63,48,3]],([x,y,r])=>{EB(x,y,r,r,'#dccfc0');EB(x+1,y+1,r-1,r-1,'#eadcc8')})});
let va=0,uu=-1e9,tt=0,an=0;
TRE.lejos=(F,u,av)=>{const dt=t-tt,ok=dt>0&&dt<.3&&abs(u-uu)<30;va=ok?va+clamp(av-va,-dt*.3,dt*.3):av;an=ok?an+dt*clamp((.97-va)*9,0,1):an;uu=u;tt=t; // el paisaje corre con el tren y se frena al llegar
const k=clamp((va-.05)/.6,0,1),id=W+'x'+H+GY,alto=H>W?1:0,tira=(c,Q,o,y)=>{V(-((rd(o)%Q+Q)%Q),W,Q,x=>D(c,x,y))},A=g.globalAlpha;
D(memo('ci0'+id,()=>cielo(0)),0,0);tira(memo('nu0'+id,()=>nubes(0)),520,u*.02+an*2,0);if(k>0){g.globalAlpha=A*k;D(memo('ci1'+id,()=>cielo(1)),0,0);tira(memo('nu1'+id,()=>nubes(1)),520,u*.02+an*2,0);g.globalAlpha=A}
D(memo('luna',luna),W*.66-60-va*W*.12,F-118-alto*70-va*(26+alto*60)-60);
tira(memo('monte',monte),PF,u*.04+an*3,F-138);tira(memo('lo1',()=>loma(560,40,9,'#5a78b4',1,[[60,6],[330,4]])),560,u*.09+an*7,F-86);tira(memo('lo2',()=>loma(480,150,17,'#8aa6d8',4,[[150,5],[390,3]])),480,u*.18+an*15,F-62);if(alto)TRE.gansos(F)};
const copos=n=>draw(160,160,()=>N(n,i=>{const x=hs(i,71)*158,y=hs(i,72)*158,q=n<30&&i%2?2:1;R(x,y,q,q,n<30?'#ffffffd0':'#dce8ffa0')}));
TRE.frente=(y,u)=>{F([['c1',34,46,62],['c2',16,86,104]],([k,n,a,b])=>{const c=memo(k,()=>copos(n)),X=-(((u*.6+t*a)%160+160)%160),Y=(t*b)%160-160;for(let i=X;i<W;i+=160)V(Y,H,160,j=>D(c,i,j))})};
/* la calle: lo que pasa por la ventanilla. Todos los paneles empiezan y terminan con la nieve a la misma altura */
TRE.calle={v:60,inicio:'deposito',final:'campo',mazo:['pueblo','puente','lago','tunel'],foto:'pueblo',esc:{}};
const Q0=-15,onda=(w,a=0,n=2)=>x=>{const u=clamp(x/w,0,1),m=min(1,u*8,(1-u)*8);return Q0+m*(a*sin(u*PI)-2.5*sin(u*2*PI*n)-1.4*sin(u*2*PI*n*3))};
const nieve=(w,Y)=>N(w,x=>{const y=rd(Y(x));R(x,y,1,52-y,'#a9bfe6');R(x,y,1,3,NV);R(x,y+3,1,2,'#cddcf4');if(hs(x,5)>.86)R(x,y+7+hs(x,6)*28,6,1,hs(x,8)>.5?'#dce8fb':'#8ea8d6')});
const via=w=>{R(0,33,w,3,'#c4d4f0');R(0,36,w,13,'#6a78a4');N(w/3,i=>P(i*3+hs(i,1)*2,37+hs(i,2)*11,i%3?'#55628e':'#dce8fb'));V(2,w,10,x=>{Q(x,43,6,4,'#6a4a48','#a07c70')});Q(0,40,w,3,'#8a94b4','#f4f8ff');R(0,42,w,1,'#434c74')};
const cerca=(w,k)=>{if(k)via(w);N(w,x=>{const u=x/w*2*PI,y=rd(51+2*sin(u*3)+sin(u*7));R(x,y,1,150-y,'#93aadb');R(x,y,1,3,NV);R(x,y+3,1,8,'#b9cbee');const z=rd(74+5*sin(u*2)+2*sin(u*5));R(x,z,1,150-z,'#7f97cc');R(x,z,1,2,'#d8e4fa');if(hs(x,k)>.86)R(x,y+13+hs(x,k+1)*60,5,1,hs(x,k+2)>.5?'#c4d4f2':'#6c84bc')});
V(10,w-8,26,x=>{const y=56+hs(x,k)*2;R(x,y,3,17,MO);R(x,y,1,17,'#8a645a');copete(x-1,y,5,3);R(x+3,y+5,23,2,'#6e4c48');R(x+3,y+11,23,2,'#6e4c48');R(x+3,y+4,23,1,NV)});
N(w/62,i=>{const x=30+i*62+hs(i,k+4)*14,q=(i+k)%5,y=88+hs(i,k)*4;if(q===0)liebre(x,y);else if(q===1){N(9,j=>EB(x-8+hs(j,i)*15,y-12+hs(j,i+3)*10,5,5,j%2?'#3a6a68':'#2c5458'));N(7,j=>R(x-7+hs(j,i+5)*15,y-11+hs(j,i+7)*9,2,2,RJ));copete(x-7,y-10,15,3)}else if(q===2)zorro(x,y,-1);else if(q===3)N(7,j=>{R(x-20+j*7,y-4+(j%2)*3,2,3,'#6c84bc')});else pino(x,y+2,26,{n:.8})})};
const bosq=(y,o,...l)=>F(par(l),([x,h])=>pino(x,y,h,o||{})),PF1={c:'#3a6474'};
const humo=(x,y,t,k=0,c='#c4d0ec')=>N(4,i=>{const u=(t*.28+i*.25+k)%1,q=fl(u*6),r=2+q;D(memo('hu'+c+q,()=>draw(r*2,r*2,()=>EB(0,0,r*2,r*2,c+(70-q*11)))),x-u*26-r,y-u*24-r)}); // humo que el viento acuesta
const casa=(x,y,w,h,o={})=>{const c=no(o.c,.2),r=o.r;R(x,y-h,w,h,c);R(x+w-4,y-h,4,h,no(c,.25));N(h/4,j=>R(x+hs(j,x)*w*.7,y-h+2+j*4,6+hs(j,w)*8,1,no(c,.14)));if(o.e){const m=no(MO,.1);F([0,w-2,rd(w/2)-1],a=>R(x+a,y-h,2,h,m));for(let b=h;b>4;b-=17){R(x,y-b,w,2,m)}L(x+2,y-h+16,x+w/4,y-h+2,m,1);L(x+w-3,y-h+16,x+w*.75,y-h+2,m,1)}R(x,y-4,w,4,'#8088a8');
if(o.a){pg(c,x,y-h,x+w,y-h,x+w/2,y-h-r);if(o.ojo)vent(x+w/2-3,y-h-r*.52,6,7);F([[0,NS],[-2,NV]],([q,l])=>{tl(l,4,x-3,y-h+3+q,x+w/2+1,y-h-r+q,x+w+5,y-h+3+q)})}else nieveT(x,y-h,w,r,o.s??5);
F(o.v||[],v=>vent(x+v[0],y-h+v[1],v[2],v[3],v[4],v[5]));if(o.p!=null){const p=x+o.p;R(p-1,y-22,12,22,no(MD,.3));R(p,y-21,10,21,o.pc||RJ);R(p+1,y-19,8,6,LZ);P(p+8,y-9,OR);EB(p+2,y-13,6,6,VE);R(p-3,y-1,16,2,NV);copete(p-3,y-22,16,3)}};
const lucesH=(x0,y0,x1,y1,s,n)=>{const Y=u=>y0+(y1-y0)*u+s*4*u*(1-u);N(x1-x0,i=>P(x0+i,Y(i/(x1-x0)),'#2c3a68'));N(n,i=>{const u=(i+.5)/n;luz(x0+(x1-x0)*u,Y(u)+2,CO[i%6])})};
/* deposito: la salida; el galpón que ya quedó vacío, la torre de palancas y los que despiden al tren */
TRE.calle.esc.deposito={w:440,fondo(w){const Y=onda(w,-2);
bosq(-10,PF1,4,66,24,48,196,74,218,56,338,60,420,70);nieve(w,Y);
const c='#9a5a54';R(40,-66,142,54,no(c,.2));V(0,142,6,i=>R(40+i,-66,1,54,no(c,.4)));nieveT(36,-66,150,24,12);R(40,-14,142,8,'#7a84ac');R(40,-14,142,2,NV);
F([[52,0],[118,1]],([a,f])=>{R(a-2,-52,52,38,MO);R(a,-50,48,36,'#e8a860');halo(a+24,-34,30,'#ffe090',3,'30');R(a,-20,48,6,'#a8683c');if(f){reg(a+4,-14,12,10,RJ);reg(a+16,-14,9,14,AZ);per(a+35,-14,{t:VE,g:RJ,d:-1,br:[-7,-1,-5,3]})}else{R(a+4,-46,40,2,MO);N(5,i=>R(a+6+i*8,-44,1,5,MO));per(a+14,-14,{t:'#5a78b0',g:OR,br:[6,-6,8,-7]});mi(a+34,-14,{c:GA[2],s:1,t:RJ})}R(a-12,-51,11,37,no(MD,.2));R(a+49,-51,11,37,no(MD,.2));F([a-12,a+49],q=>R(q,-33,11,2,no(MD,.45)))});
R(36,-54,150,2,MO);cartel(NT('REGALOS','GIFTS','PRESENTES'),111,-68,'#26406c',OR);
const T=286;F([-20,16],a=>R(T+a,-60,5,52,MD));V(-56,-12,14,y=>{L(T-18,y,T+18,y+14,MO,2);L(T+18,y,T-18,y+14,MO,2)});Q(T-25,-64,52,5,MC,NV);R(T-22,-94,46,30,no(VE,.2));R(T-19,-90,40,18,LZ);halo(T,-80,30,'#ffd070',3,'24');mi(T-8,-68,{c:GA[0],t:RJ,g:RJ,br:[8,8,10,12]});N(4,i=>{R(T+3+i*4,-78-i%2*2,1,12,FE);R(T+2+i*4,-80-i%2*2,3,3,CO[i])});Q(T-22,-72,46,8,no(VE,.2),lt(VE,.3));F([-9,7],a=>R(T+a,-90,1,18,MO));nieveT(T-24,-94,50,14,10);chim(T+8,-104,10);
R(372,-112,4,102,FE);R(372,-112,1,102,lt(FE,.3));F([[-108,RJ,-9],[-88,OR,0]],([y,c,k])=>{pg(c,372,y,350,y+k,350,y+6+k,372,y+7);R(355,y+k*.75+1,4,6,CR);halo(379,y+3,9,k?'#60e0a0':BR,2,'30');EB(376,y,6,6,k?'#80f0b0':OR)});copete(371,-112,6,4);
const X=404;F([-13,9],a=>R(X+a,-44,4,34,MO));L(X-11,-12,X+11,-42,MO,2);R(X-17,-76,34,32,MD);V(0,34,5,i=>R(X-17+i,-76,1,32,MO));R(X-17,-70,34,2,FE);R(X-17,-52,34,2,FE);nieveT(X-18,-76,36,12,13);N(6,i=>R(X-15+i*6,-44,2,4+hs(i,9)*9,'#d4ecff'));
poste(212,-8,50);poste(334,-8,50);per(236,-7,{t:RJ,g:AZ,ni:1,br:[-3,5,4,-6]});perro(196,-7,{t:VE,g:VE,br:[-7,6,6,2]});
cerca(w,1)},
vivo(w,t){const a=fl(t*3)%2;humo(297,-116,t);pon('sal'+a,254,-7,34,34,()=>{per(0,0,{t:LI,g:RJ,u:OR,largo:1,pelo:'#6a4038',br:[-4,6,4,a?-8:-5]});R(a?6:4,a?-23:-20,7,4,NV)});fig('sa2'+a,322,-7,mi,{c:GA[3],t:AZ,br:[-7,a?2:6,8,a?-3:1]})}};
/* pueblo: la calle principal, con todas las ventanas despiertas */
TRE.calle.esc.pueblo={w:460,fondo(w){const Y=onda(w,-1,3);bosq(-10,PF1,0,60,14,44,452,64,438,46,232,70);nieve(w,Y);
const gt=(x,y)=>{EB(x-4,y-7,8,8,GA[1]);pg(GA[1],x-4,y-4,x-4,y-10,x,y-6);pg(GA[1],x,y-6,x+4,y-10,x+4,y-4)},vela=(x,y)=>{R(x-1,y-5,2,5,CR);R(x-1,y-7,2,2,'#ff9a50')};
casa(30,-10,58,48,{c:'#c87860',r:22,v:[[7,8,11,13,vj],[24,8,10,13],[41,8,11,13,gt],[6,29,14,12,vela]],p:32});chim(68,-74);
casa(92,-10,46,74,{c:'#d8b078',a:1,r:26,e:1,ojo:1,v:[[6,8,12,12,gt],[27,8,12,12],[6,30,12,12],[27,30,12,12,vela]],p:18,pc:VE});
casa(142,-10,78,38,{c:'#7a9a9c',r:20,s:9});R(148,-44,44,24,MO);R(150,-42,40,20,LZ);R(150,-32,40,1,MD);N(5,i=>EB(151+i*8,-37,7,5,i%2?'#c87a40':'#e0a058'));N(4,i=>{EB(152+i*10,-28,8,6,i%2?'#d8904c':'#b86a3c')});R(196,-33,12,23,MD);R(198,-30,8,9,LZ);V(0,48,6,i=>pg(i%12?CR:RJ,146+i,-46,152+i,-46,151+i,-39,145+i,-39));cartel(NT('PAN','BREAD','PÃO'),170,-60,MD,CR);chim(204,-64);
casa(258,-10,62,46,{c:'#c8c0c8',r:26,s:6});N(3,i=>{const x=278+i*14;EB(x-4,-50,9,9,MO);R(x-4,-46,9,24,MO);EB(x-3,-49,7,8,'#ff9a60');R(x-3,-45,7,22,OR);R(x-3,-38,7,3,'#5a9ac8');R(x-3,-30,7,3,RJ);R(x,-49,1,26,MO)});const T=244;R(T-13,-92,27,82,no('#d8d0d8',.18));R(T+9,-92,5,82,no('#d8d0d8',.4));R(T-14,-62,29,2,NV);R(T-14,-92,29,2,NV);EB(T-6,-86,13,13,MO);R(T-6,-80,13,14,MO);pg(NS,T-16,-92,T+17,-92,T+1,-138);pg(NV,T-16,-92,T+4,-92,T,-138);R(T,-146,1,9,OR);R(T-2,-143,5,1,OR);R(T-6,-34,13,24,MO);EB(T-6,-40,13,13,MO);R(T-4,-32,9,22,RJ);EB(T-4,-37,9,9,RJ);R(T,-37,1,27,MO);EB(T-4,-58,9,9,LZ);R(T,-58,1,9,MO);R(T-4,-54,9,1,MO);
casa(326,-10,50,62,{c:'#a8688c',r:24,v:[[6,8,12,14],[30,8,13,14,(x,y)=>{mi(x-1,y+10,{c:GA[4],s:1})}],[6,34,16,14,vj]],p:32,pc:AZ});casa(380,-10,54,42,{c:'#d89868',a:1,r:30,ojo:1,v:[[6,10,12,12,vela],[36,10,12,12,gt]],p:22});
dorm(110,-108);poste(140,-7,44);lucesH(88,-60,142,-54,6,6);lucesH(318,-66,380,-50,8,7);
EB(282,-19,14,14,NV);EB(284,-28,10,10,NV);EB(287,-15,9,9,NS);P(287,-24,INK);P(291,-24,INK);R(289,-22,4,1,'#f08a3a');R(284,-19,10,2,RJ);per(272,-6,{t:AZ,ni:1,g:RJ,br:[5,-1,7,-3]});per(303,-6,{t:OR,ni:1,g:VE,d:-1,br:[-5,-3,-7,-5]});
per(180,-6,{t:'#5a7a90',g:MD,d:1,barba:'#e8e4f0'});mi(166,-6,{c:GA[0],t:RJ,d:1});
cerca(w,2)},
vivo(w,t){const a=fl(t*3)%2;humo(71,-88,t);humo(207,-78,t,.4);const s=rd(sin(t*4)*2);pon('cam'+s,244,-68,14,14,()=>{pg(OR,-2+s*.5,-12,2+s*.5,-12,4+s,-4,-4+s,-4);R(-1+s*1.5,-4,2,2,MO)});
fig('vp'+a,350,-6,per,{t:VE,g:RJ,u:CR,br:[-4,6,4,a?-7:-3]});fig('vq'+a,120,-6,per,{t:'#e88aa0',ni:1,g:AZ,br:[-4,a?-6:-3,4,a?-3:-6]});fig('vr'+a,412,-6,mi,{c:GA[2],t:VE,br:[-7,4,8,a?-3:1]})}};
const dorm=(x,y,c=GA[1])=>{const s=no(c,.35);EB(x-9,y-7,17,8,c);R(x-1,y-7,1,3,s);R(x+2,y-7,1,3,s);tl(s,2,x+7,y-2,x+2,y-1,x-3,y-1);pg(c,x-11,y-4,x-11,y-10,x-7,y-7);pg(c,x-6,y-7,x-2,y-10,x-2,y-4);EB(x-12,y-8,11,8,c);R(x-10,y-4,2,1,INK);R(x-5,y-4,2,1,INK)};
/* puente: el barranco con la cascada helada; abajo se ve el valle */
const roca=(k,li)=>{for(let y=-6;y<150;y++){const n=li(y);V(0,n,4,i=>{const h=hs(fl((i+(y>>2))/6),fl(y/7)+k);R(i,y,min(4,n-i),1,h>.74?'#7488be':h>.45?'#5a6aa2':h<.15?'#36427a':'#4c5c94');if(y%14===fl(h*13)&&h>.35)R(i,y-1,min(4,n-i),2,NV)})}};
TRE.calle.esc.puente={w:460,fondo(w){const A=y=>rd(74-max(0,y)*.18+4*sin(y*.13)+2*sin(y*.41)),B=y=>rd(62-max(0,y)*.14+4*sin(y*.11+2)+2*sin(y*.37));
bosq(-12,0,6,72,26,92,48,62);const esp=f=>{g.save();g.translate(w,0);g.scale(-1,1);f();g.restore()};
const c='#5e6ea6';R(60,-40,w-120,9,c);R(60,-41,w-120,2,NV);for(let i=0;i<7;i++){const x=84+i*48;R(x,-32,10,150,c);R(x,-32,3,150,'#7486bc');V(-24,118,9,y=>R(x,y,10,1,'#48588e'));for(let j=0;j<16;j++){const k=19-Math.sqrt(max(0,361-(16-j)**2));R(x+10,-32+j,k,1,c);R(x-k,-32+j,k,1,c)}}N(26,i=>R(66+i*13,-45,2,5,c));R(60,-46,w-120,1,c);
nieve(76,x=>Q0+(x>62?(x-62)*.5:0));roca(3,A);esp(()=>{bosq(-12,0,10,86,34,70);nieve(66,x=>Q0+(x>52?(x-52)*.5:0));roca(9,B)});
const X=w-92;N(34,i=>{const l=60+hs(i,3)*70+20*sin(i*.6),y=-10+abs(i-17)*.35;R(X+i,y,1,l,['#a8d4f4','#d8f0ff','#8abce8','#f4fcff'][fl(hs(i,4)*4)]);R(X+i,y+l*.4,1,l*.2,'#e8f8ff')});N(9,i=>EB(X+i*4-3,-12+abs(i-4)*1.2,7,5,NV));N(7,i=>{const y=112+hs(i,8)*20;EB(X-14+i*9,y-4,18,14,i%2?'#c4dcf8':'#e8f4ff')});
R(70,120,w-140,30,'#7ea4d8');N(50,i=>R(72+hs(i,5)*(w-150),121+hs(i,6)*27,8+hs(i,7)*16,1,i%2?'#d8ecff':'#5c84c0'));F([150,262],x=>{EB(x,124,20,6,'#4c74b4');EB(x+1,123,18,5,NV);EB(x+4,124,12,3,'#38589a')});mi(166,122,{c:GA[0],s:1,t:RJ,d:-1,br:[-8,8,-7,10]});L(157,118,148,108,MC,1);L(148,108,146,126,NS,1);reg(180,122,8,7,RJ);
F([[104,122,34],[124,124,24],[330,124,40],[312,122,26]],([x,y,h])=>pino(x,y,h,{n:.8}));
const H='#a04c50',h2='#c87068';Q(46,44,w-92,5,H,h2);Q(46,72,w-92,4,H,h2);V(46,w-60,24,x=>{R(x,48,3,26,H);R(x,48,1,26,h2);L(x+2,49,x+24,72,H,2);P(x+12,60,CR)});F([140,300],x=>{R(x,76,16,74,'#6a7ab0');R(x,76,5,74,'#8698cc');R(x-3,76,22,5,'#8698cc');R(x-3,76,22,2,NV);V(88,150,9,y=>R(x,y,16,1,'#4c5c94'))});
via(w);poste(40,-10,44);R(12,-34,20,20,no(MD,.2));vent(17,-30,9,8,(x,y)=>buho(x,y+3));nieveT(10,-34,24,10,6);zorro(w-26,-14,-1)},
vivo(w,t){N(6,i=>P(w-88+hs(i,2)*26,-4+((t*30+i*19)%90),BL))}};
/* lago: el pueblo entero patina; al fondo, el bosque y el refugio con la música */
TRE.calle.esc.lago={w:480,fondo(w){const Y=onda(w,-26,1);for(let i=0;i<15;i++)pino(i*34+hs(i,3)*12,-22-10*sin(i/14*PI),62+hs(i,4)*46,{c:i%2?'#345e72':'#2e6466',n:.7});nieve(w,Y);
const X=290;R(X,-74,72,40,no('#a8704c',.15));V(0,40,5,j=>R(X,-74+j,72,1,no(MO,.1)));nieveT(X-5,-74,82,24,14);chim(X+50,-90,13);vent(X+8,-64,16,14,x=>{R(x-6,-55,12,4,MD);EB(x-3,-59,6,5,RJ)});vent(X+48,-64,16,14,(x,y)=>per(x,y+9,{t:VE,g:RJ}));R(X+30,-60,13,26,MO);R(X+31,-59,11,25,'#ffb860');Q(X-4,-35,80,4,MC,NV);cartel(NT('CASTAÑAS','CHESTNUTS','CASTANHAS'),X+36,-88,RJ,CR);farol(X+26,-66,18);
const p=[];N(33,i=>{const a=i/32*2*PI;p.push([230+cos(a)*178,-3+sin(a)*21])});PG(p.map(([x,y])=>[x,y-3]),NV);PG(p,'#8ec0ec');PG(p.map(([x,y])=>[230+(x-230)*.94,y*.86+2]),'#a8d4f4');N(46,i=>{const x=90+hs(i,11)*280,y=-18+hs(i,12)*32,l=8+hs(i,13)*26;R(x,y,l,1,i%3?'#d8f0ff':'#6ca4dc')});
R(56,-24,28,3,MC);R(58,-21,2,6,MO);R(80,-21,2,6,MO);per(64,-15,{t:LI,g:OR,u:CR,br:[-1,10,3,11]});mi(78,-15,{c:GA[4],t:VE,s:1});F([100,430],x=>poste(x,-16,48,28));
R(398,-15,18,3,MO);R(396,-13,22,3,MD);per(388,-10,{t:RJ,g:AZ,br:[6,2,8,2]});perro(424,-10,{d:-1,t:AZ,g:RJ,br:[-7,5,-6,7]});halo(407,-22,26);lucesH(102,-60,290,-62,14,17);lucesH(362,-62,428,-60,8,7);
cerca(w,3)},
vivo(w,t){const f=fl(t*3)%2;humo(343,-105,t);pon('fog'+f,407,-14,16,18,()=>{pg('#ff8a40',-6,0,6,0,f?2:-2,-15);pg(OR,-3,0,4,0,f?-1:1,-9)});
const pt=(k,u,v,o,m)=>{const a=t*v+u,s=cos(a)>0?1:-1,x=228+sin(a)*o,y=m-3;F([-1,1],s1=>pon(k+s1+f,s1===s?x:1e4,y,34,30,()=>(k>'pb'&&k<'pd'||k==='pa'?per:mi)(0,0,{d:s1,...{pa:{t:RJ,g:VE,u:CR,br:[-7,-1,7,f?1:-2]},pb:{c:GA[0],t:AZ,u:OR,br:[-9,6,9,5]},pc:{t:OR,g:RJ,ni:1,br:[-7,f,7,-f]},pd:{c:GA[2],t:RJ,br:[-8,f?2:5,8,5]}}[k]})));R(x-6,y,4,1,'#4c84c4');R(x+2,y,4,1,'#4c84c4')};
pt('pb',0,.7,126,-9);pt('pa',2,.55,140,-5);pt('pc',4,.8,90,-3);pt('pd',5.2,.6,150,-2)}};
/* tunel: la montaña cortada; adentro, faroles, nichos y los murciélagos de guardia */
TRE.calle.esc.tunel={w:480,fondo(w){const a=62,b=w-62,Mt=x=>{const u=clamp((x-18)/(w-36),0,1);return u<=0||u>=1?Q0:Q0-150*sin(u*PI)**.55-12*sin(u*21)*sin(u*PI)-6*sin(u*47)*sin(u*PI)};
nieve(w,onda(w));bosq(-10,0,6,58,w-8,64);
for(let x=18;x<w-18;x++){const y0=rd(Mt(x)),s=Mt(x+3)-y0;V(y0,36,1,y=>{const q=hs(fl((x+(s>0?-y:y)*.5)/7),fl(y/9)),d=y-y0;P(x,y,d<3?NV:d<14+q*26&&q>.4?(s<0?'#c8d8f6':'#94aede'):q>.7?'#6e82ba':q>.3?'#54669e':'#435288')})}
F([[100,34],[126,46],[210,40],[236,28],[330,44],[376,32]],([x,h])=>pino(x,Mt(x)+4,h));
R(a,-78,b-a,120,'#2a3058');for(let y=-78,j=0;y<34;y+=6,j++)V(-(j%2)*7,b-a,14,i=>{const x0=max(0,i),q=hs(i,j);R(a+x0,y,min(13,b-a-x0),5,q>.7?'#5a5688':q<.25?'#403f6e':'#4c4a7c')});
V(a+20,b-10,56,x=>{R(x,-78,8,112,'#6a6a9c');R(x,-78,2,112,'#8a8cbc');R(x+7,-78,1,112,'#343868');pg('#6a6a9c',x-10,-78,x+18,-78,x+8,-66,x,-66)});
N(6,i=>{const x=a+52+i*56;if(x>b-14)return;halo(x,-56,34,BR,5,'1c');R(x-1,-78,2,18,FE);farol(x,-58,1)});N(30,i=>{const x=a+4+hs(i,31)*(b-a-8);pg('#c8e4ff',x,-78,x+3,-78,x+1.5,-72+hs(i,32)*12)});
const ni=(x,f)=>{R(x-14,-34,29,48,'#8a8cbc');EB(x-14,-46,29,28,'#8a8cbc');R(x-11,-32,23,46,'#1c2244');EB(x-11,-43,23,24,'#1c2244');halo(x,-18,17,BR,2,'20');f(x,-3);R(x-11,-3,23,3,'#8a8cbc')};
ni(a+78,(x,y)=>per(x,y,{t:VE,g:OR,u:RJ,br:[-3,5,6,-7]}));ni(a+190,(x,y)=>mi(x,y,{c:GA[3],t:RJ,g:RJ,s:1,br:[-3,9,4,9]}));ni(a+302,(x,y)=>N(3,i=>{const q=x-6+i*6;R(q,-39,1,4,FE);EB(q-2,-36,5,9,'#8a78a8');EB(q-2,-29,5,4,'#a894c4');P(q-1,-27,INK);P(q+1,-27,INK);R(q-2,-25,1,2,'#8a78a8');R(q+2,-25,1,2,'#8a78a8')}));
F([[a,-1],[b,1]],([x,s])=>{for(let y=-84,i=0;y<36;y+=10,i++){const k=i%2?14:18;Q(s<0?x-k:x,y,k,9,i%2?'#8c9ccc':PC,'#c8d8f4');R(s<0?x-k:x,y+9,k,1,'#4a5890')}R(s<0?x-22:x-2,-92,24,8,PC);copete(s<0?x-23:x-3,-92,26,6)});
cerca(w,4)},
vivo(w,t){const n=fl(t*7)%2;N(2,i=>{const x=150+i*150+34*sin(t*.9+i*2),y=-64+5*sin(t*3+i);pon('mur'+((n+i)%2),x,y,18,12,()=>{const q=(n+i)%2;pg('#9a88b8',-8,q?-9:-3,-1,-7,-1,-4);pg('#9a88b8',8,q?-9:-3,1,-7,1,-4);EB(-2,-8,5,6,'#b0a0cc');P(-1,-6,INK);P(1,-6,INK)})})}};
/* campo: las afueras; los chicos corren al lado del tren y ya se ven las luces */
TRE.calle.esc.campo={w:400,fondo(w){const Y=onda(w,-14,2);bosq(-14,0,12,40,58,30,226,44,246,32,388,42);nieve(w,Y);casa(96,-22,34,16,{c:'#b86a5c',r:12,v:[[5,4,8,8],[20,4,8,8]]});casa(296,-24,38,16,{c:'#a88a70',a:1,r:16,v:[[7,4,8,8],[22,4,8,8]]});
V(0,w,50,x=>{R(x+24,-38,2,28,MO);copete(x+22,-38,6,3)});V(0,w,50,x=>lucesH(x+25-50,-36,x+25,-36,5,5));lucesH(w-25,-36,w+24,-36,5,5);per(186,-8,{t:RJ,g:VE,ni:1,br:[-5,-3,5,-6]});per(168,-8,{t:AZ,g:RJ,ni:1,br:[-5,-6,5,-3]});perro(206,-8,{t:VE});cerca(w,5)},
vivo(w,t){humo(122,-46,t)}};
F(Object.values(TRE.calle.esc),e=>{const v=e.vivo;e.vivo=(w,t)=>{v(w,t);N(4,i=>R(0,-74+i*12,w,i<3?12:71,'#4a68b0'+(12+i*12)))}});
/* el vagón: tablas, bastidor, bojes y ruedas que giran. Por debajo se ve correr la vía */
const gira=(w,t)=>{TRE.eng(0,w);F([38,66,w-66,w-38],x=>D(TRE.RU()[fl(t*18)%4],x-10,22))};
const vagon=(w,c,tab=[],s)=>{const l=lt(c,.25),o=no(c,.35);Q(0,10,w,13,c,l);R(0,12,w,1,OR);R(0,20,w,1,OR);R(0,22,w,2,o);for(let x=8;x<w;x+=16)P(x,16,l),P(x,17,o);
Q(0,0,w,10,MD,'#fff8e4');R(0,1,w,2,'#f0cc98');R(0,3,w,1,MO);for(let x=0,i=0;x<w;x+=13,i++){Q(x,4,12,5,i%3?'#a06c48':'#b47c54','#c89468');P(x+2,6,MO);P(x+9,6,MO);R(x+12,2,1,7,MO)}
R(76,24,w-152,3,BO);TL([[80,26],[120,34],[w-120,34],[w-80,26]],BT,2);F([120,w-122],x=>R(x,26,3,8,BT));Q(w/2-34,24,30,11,no(VE,.25),VE);R(w/2-20,28,3,3,OR);Q(w/2+4,24,26,9,no(MD,.2),MC);F([28,w-76],x=>{R(x,24,48,5,BO);R(x+4,29,40,4,BT);R(x+18,26,12,9,'#2a3258');R(x+20,28,8,1,'#8894c0');R(x+20,31,8,1,'#8894c0')});
F([0,w-10],x=>{R(x,4,10,20,FE);V(4,24,8,y=>pg(OR,x,y+6,x+10,y,x+10,y+4,x,y+10));R(x,4,10,1,NV);R(x,23,10,1,'#232c50')});if(s){const n=tw(s)+14;R(w/2-n/2,10,n,12,c);cartel(s,w/2,10,no(c,.3),OR)}
F(tab||[],([x,n])=>{hu(x,0,n,24);R(x,17,n,3,BO);F([x-3,x+n],k=>{R(k,1,3,22,OR);V(3,22,6,y=>R(k,y,3,3,INK))})})};
TRE.eng=(a,w)=>{if(zenWalk())return;const e=enganche();g.drawImage(e,22,0,20,30,w,0,20,30);if(!a)g.drawImage(e,37,0,11,30,-11,0,11,30)};const enganche=()=>memo('eng',()=>draw(48,30,()=>{const w=22;R(w,10,9,5,BO);Q(w+7,6,4,13,'#6a74a0',NV);R(w,18,18,3,BT);EB(w+12,15,8,8,BT);EB(w+14,17,4,4,'#7c98c8');R(39,10,9,5,BO);Q(37,6,4,13,'#6a74a0',NV)}));
const pal=(x,y,h,c=MD,w=6)=>{R(x,y-h,w,h,c);R(x,y-h,2,h,lt(c,.25));R(x+w-1,y-h,1,h,no(c,.45))},viga=(x,y,w,h=6,c=MD)=>{Q(x,y,w,h,c,lt(c,.35));R(x,y+h-1,w,1,no(c,.45))};
const maceta=(x,y,h=18,c='#c8703c',o)=>{pino(x,y-6,h,{c:'#3a8a64',n:.35,...o});R(x-4,y-7,9,3,lt(c,.2));pg(c,x-3,y-5,x+4,y-5,x+3,y,x-2,y)};
const pina=(x,y,c='#a8683c')=>{EB(x-3,y,7,10,c);V(1,9,2,j=>N(3,i=>P(x-2+i*2+(j%4>1?1:0),y+j,lt(c,.45))));R(x-1,y-2,3,3,VE)};

/* pinos: el vivero sobre ruedas. Arriba viaja acostado el árbol grande de la plaza, con sus vecinos adentro */
TRE.esc.pinos={w:400,hueco:1,
fondo(w){const Y=-78;
V(-16,-2,6,y=>{Q(0,y,w,5,no(MC,.35),no(MC,.05));V(20+y*3,w,60,x=>R(max(0,x),y,1,5,MO))});copete(0,-16,w,2);
N(9,i=>{const x=22+i*45,h=38+hs(i,2)*18;if(i===2||i===7)return;pino(x,-8,h,{c:'#2c6458',n:.5});EB(x-8,-12,17,12,no('#c8a070',.2));EB(x-7,-12,10,8,no('#dcb888',.12));R(x-5,-11,11,2,no(MD,.2));L(x-6,-4,x+6,-9,no(MD,.1),1)});
F([4,134,262,w-10],x=>{pal(x,0,78,MD);if(x>9&&x<w-12){L(x+3,-52,x+20,-72,MO,2);L(x+3,-52,x-15,-72,MO,2)}});viga(0,Y,w,7);
const P1=206;R(86,-104,44,13,no(MD,.1));R(86,-104,44,3,MC);EB(81,-105,11,15,'#e0b080');EB(83,-102,7,9,'#c08c5c');EB(85,-100,3,5,'#e0b080');
N(P1,i=>{const u=i/P1,m=(1-u)**.8*25+2,z=(i%17)/17,k=m*(1.06-.34*z);for(let y=-rd(k);y<=k;y++){const q=hs(fl((i+abs(y))/3),fl(y/2)),v=y-98;if(v>Y+rd(6*hs(i,3))||i<abs(y)*.45+hs(y,8)*7)continue;P(120+i,v,y<-k+2&&q>.4?NV:q>.82?'#4a9a74':q>.4?(y<0?'#2f7a5c':'#266650'):q<.12?'#1a4448':'#235a4c')}if(i&&i%17===0)R(120+i,-98-k*.9,1,k*1.6,'#1a4448')});
F([150,196,240,280],x=>{const m=(1-(x-120)/P1)**.8*25+4;for(let y=-m;y<m-2;y++)R(x+rd(3*sin((y+m)/m/2*PI)),y-98,2,1,CR);EB(x-1,-m-100,5,4,RJ)});pg(RJ,318,-100,332,-96,330,-88,319,-93);R(316,-101,3,4,RJ);
pg('#1c3a44',176,-114,190,-114,188,-103,178,-103);buho(183,-104);ave(226,-117);ave(262,-111,'#5a8ad0',-1);R(212,-116,9,3,MC);N(3,i=>P(214+i*2,-117,OR));
N(w,i=>{const y=Y+8+rd(4*abs(sin(i*PI/57)));R(i,y,1,4,hs(i,4)>.5?VE:'#3e9068');});V(28,w,57,x=>{pina(x,Y+13,no('#b87848',.15));if(x!==199)luz(x+28,Y+11,CO[(x>>3)%6])});
F([[-34,14,90],[-18,10,98]],([y,a,b])=>{Q(a,y,b-a,3,MC,CR);R(a+2,y+3,3,-y-3,MO);R(b-5,y+3,3,-y-3,MO);N(fl((b-a)/13),i=>maceta(a+7+i*13,y,10+hs(i,y)*8,i%3?'#c8703c':'#5a8ab0',{n:0}))});cartel(NT('PINOS','TREES','PINHEIROS'),52,-62,VE,CR);F([36,68],x=>R(x,-70,1,8,FE));
const X=330;R(X-4,-6,46,6,FE);F([2,34],a=>R(X+a,-20,3,16,FE));pg('#a8b4d8',X,-46,X+34,-36,X+34,-20,X,-8);pg('#c8d4f0',X,-46,X+34,-36,X+34,-32,X,-38);EB(X-5,-46,11,39,'#6a78a8');EB(X-3,-43,8,33,'#232c50');V(-40,-14,3,y=>R(X-14,y,15,2,y%2?VE:'#3e9068'));N(7,i=>L(X-16-i%2*3,-38+i*4,X-2,-32+i*2,'#3e9068',1));N(30,i=>{const m=6-i*.13;R(X+34+i,-28-m,1,m*2,(i%4<1)?CR:VE)});
velo(196,-56,60,54)},
piso(w){vagon(w,VE,0,NT('VIVERO','NURSERY','VIVEIRO'))},
vivo(w,t){gira(w,t);const a=fl(t*3)%2;pon('jar',126,-1,34,30,()=>{per(0,0,{t:AZ,a:CR,g:OR,p:SKINS[2],pelo:'#4a3040',largo:1,d:-1,br:[-7,1,-2,4]});R(-17,-13,7,7,'#8a9ac8');L(-17,-12,-20,-15,'#8a9ac8',1);R(-14,-15,3,2,'#8a9ac8')});N(3,i=>{const u=(t*1.8+i/3)%1;P(106-u*3,-15+u*9,'#a8dcff')});
fig('emp'+a,310,-1,mi,{c:GA[0],t:RJ,g:VE,br:[8+a,2,9+a,7]});fig('sac'+a,378,-1,perro,{d:-1,c:'#8a6a58',t:OR,br:[-9-a,4,-8-a,8]});
pon('ard'+(sin(t*2)>.3?1:0),246+rd(5*sin(t*.9)),-117,16,14,()=>{const c='#c87848';tl(c,3,-3,-2,-6,-5,-5,-9);EB(-3,-6,7,6,c);EB(0,-9,5,5,c);P(3,-7,INK);P(1,-9,c);P(4,-4,'#e0b070')})},
piezas:[{x:196,f:()=>S(58,52,()=>{ // cajones de almácigo apilados
const cj=(x,y,w,h,c)=>{R(x,y,w,h,c);V(6,h,7,j=>R(x,y+j,w,1,no(c,.35)));F([x,x+w-4],a=>{R(a,y,4,h,lt(c,.15));P(a+1,y+3,MO);P(a+1,y+h-4,MO)});Q(x,y,w,3,lt(c,.3),KR)};
cj(0,22,58,30,'#d8884a');cj(26,0,32,22,'#4a9a78');R(12,31,30,12,KR);pino(20,42,10,{n:0,c:VE});pino(27,42,10,{n:0,c:VE});pino(34,42,10,{n:0,c:VE});EB(36,5,12,12,RJ);R(41,6,2,10,KR);R(37,10,10,2,KR)}),pl:[[0,58,30],[26,58,52]]}],
obst:[
{b:'cae',alto:56,x:150,bits:['#d88848','#a85c30',KR],f:()=>S(11,17,()=>{R(5,0,1,4,KR);R(2,3,7,3,'#3eb070');EB(0,5,11,12,'#d07a38');for(let j=0;j<5;j++)N(4,i=>R(1+i*3-(j%2),7+j*2,2,1,'#ffc878'))}),resto:()=>S(16,11,()=>{EB(1,0,14,11,'#d07a38');for(let j=0;j<4;j++)N(5,i=>R(2+i*3-(j%2),2+j*2,2,1,'#ffc878'));R(0,3,2,5,'#3eb070')})},
{b:'hp',n:2,v:24,bh:15,per:.85,x:92,hb:[12,12],f:i=>S(19,15,()=>{const c='#f07838';EB(11,i?0:2,8,11,c);EB(13,i?2:4,4,6,'#ffc890');EB(4,6,10,8,c);EB(0,3,9,8,c);R(5,1,2,3,c);R(2,2,2,2,c);R(2,6,2,2,INK);P(0,7,INK);EB(5,9,5,4,'#ffe8c8');R(i?2:4,13,4,2,c);R(i?11:9,13,4,2,c);EB(0,9,4,4,'#a85c30');R(0,9,4,1,'#ffd070')})},
{b:'pp',n:3,per:2.6,duty:.4,hbA:[13,16],hbI:[0,0],x:290,f:i=>S(18,20,()=>{ // el erizo que se mudó a una maceta
if(i>1){EB(2,1,14,12,'#8a5a48');V(3,16,3,x=>pg('#c88a68',x-1,5,x+2,5,x,-1+abs(x-9)*.5));EB(2,4,9,8,'#ffdcb0');P(4,6,INK);P(8,6,INK);R(1,8,2,2,INK);P(6,10,'#d04a5a')}else{V(5,14,3,x=>L(9,11,x,i?5:7,'#3eb070'));if(i){R(5,9,2,2,'#fff8a0');R(10,9,2,2,'#fff8a0')}}
R(1,11,16,3,'#ff8a48');R(1,11,16,1,'#ffc898');pg('#e05c30',2,14,16,14,14,20,4,20);R(3,15,2,4,'#ff9a60')})}]};

/* envoltorio: papeles en rollos, la rueda de cintas y la máquina que hace moños */
TRE.esc.envoltorio={w:420,hueco:1,tablas:[[152,26],[262,26]],
fondo(w){const c=no('#b07850',.12);
R(0,-104,w,104,c);for(let x=0,i=0;x<w;x+=11,i++){R(x,-104,min(10,w-x),104,mix(c,i%3?'#c88c5c':MO,.12+hs(i,3)*.12));R(min(x+10,w-1),-104,1,104,no(MO,.1));P(x+4,-98,MO);P(x+4,-10,MO)}
R(0,-26,w,26,no(VE,.3));R(0,-27,w,2,MC);V(6,w,22,x=>{Q(x,-21,17,17,no(VE,.42),no(VE,.1))});
F([128,318],x=>{hu(x,-78,58,38);R(x,-78,58,38,'#ffd89014');R(x-3,-81,64,3,MC);R(x-3,-40,64,3,MC);copete(x-1,-40,60,2);F([-3,28,58],a=>R(x+a,-81,3,43,MC));R(x-3,-81,64,1,CR)});
nieveT(-2,-108,w+4,9,4);viga(0,-108,w,7,MO);N(3,k=>N(w,i=>{const a=70+k*14,y=-101+rd((9+k*3)*abs(sin((i+k*19)*PI/a)));P(i,y,CO[k*2%6]);P(i,y+1,no(CO[k*2%6],.25))}));F([66,234,400],x=>{atop(()=>halo(x,-70,46,'#ffc868',5,'16'));R(x,-101,1,12,FE);pg(RJ,x-7,-84,x+8,-84,x+3,-90,x-2,-90);R(x-3,-84,7,2,'#fffbe8')});
const RO=[[RJ,CR,0],[AZ,NV,1],[OR,RJ,2],[VE,OR,1]];R(12,-94,4,72,MO);R(98,-94,4,72,MO);RO.forEach(([a,b,m],j)=>{const y=-92+j*13;R(10,y,94,2,MO);R(18,y+2,78,9,a);R(18,y+2,78,2,lt(a,.35));R(18,y+9,78,2,no(a,.3));N(78,i=>N(7,k=>{if(m===0?(i+k)%8<3:m===1?(i%8===2+(fl(k/3)%2)*4&&k%3===1):(i%6===3&&k%4===1)||(i%6===0&&k%4===3))P(18+i,y+3+k,b)}));EB(94,y+2,5,9,CR);EB(95,y+4,3,5,MC)});
pg(RJ,26,-41,64,-41,68,-19,22,-19);N(9,i=>pg(CR,26+i*4.4,-41,28+i*4.4,-41,26+i*5,-19,24+i*5,-19));Q(12,-20,92,4,MC,CR);F([16,96],x=>R(x,-16,4,16,MO));R(24,-23,30,3,RJ);reg(82,-20,13,9,AZ);R(28,-9,60,2,MO);N(6,i=>EB(30+i*9,-15,7,7,CO[i]));
F([124,146],x=>{EB(x-10,-20,20,20,RJ);EB(x-7,-17,14,14,no(RJ,.3));EB(x-5,-15,10,10,RJ);N(3,i=>P(x-5+i*5,-10,CR))});tl(RJ,4,125,-10,132,-22,144,-22,137,-10,126,-10);tl(RJ,4,146,-10,142,-26,147,-28);R(127,-26,9,4,RJ);tl(CR,1,125,-11,132,-22,144,-22);EB(134,-29,5,5,OR);EB(139,-29,5,5,OR);R(138,-22,2,6,OR);
const X=226,Z=-66;EB(X-27,Z-27,55,55,MO);EB(X-25,Z-25,51,51,no(MC,.12));N(10,i=>{const a=i*PI/5+.2,x=X+cos(a)*18,y=Z+sin(a)*18,k=CO[i%6];EB(x-7,y-7,14,14,no(k,.3));EB(x-6,y-6,12,12,k);EB(x-4,y-5,6,5,lt(k,.3));EB(x-2,y-2,5,5,CR);P(x,y,MO)});EB(X-5,Z-5,11,11,OR);EB(X-2,Z-2,5,5,MO);
N(6,i=>TL([[X-15+i*6,Z+20-abs(i-2.5)*2],[X-9+i*4,-34],[X-5+i*2,-27]],CO[i],1));R(X-16,-28,33,28,no('#c8904a',.1));R(X-16,-28,33,2,OR);R(X-13,-34,27,6,'#d8a45c');EB(X-9,-23,18,18,no('#6a4438',.1));EB(X-7,-21,14,14,'#2c2440');R(X-16,-3,33,3,MO);F([-14,12],a=>N(3,i=>P(X+a,-24+i*8,CR)));R(X+17,-14,14,3,OR);pg(MC,X+19,-10,X+40,-10,X+38,0,X+21,0);N(7,i=>{const x=X+20+i*3,y=-13-(i%3)*3;pg(CO[i%6],x-3,y-2,x,y,x-3,y+3);pg(CO[i%6],x+4,y-2,x,y,x+4,y+3)});
N(98,i=>P(312+i,-34+rd(3*sin(i*PI/98)),CR));N(8,i=>{const x=317+i*12,y=-33+rd(3*sin((x-312)*PI/98));pg(i%2?CR:OR,x-3,y+2,x,y,x+4,y+2,x+4,y+9,x-3,y+9);R(x-1,y+4,3,1,MD);R(x-1,y+6,4,1,MD)});
Q(374,-15,32,3,MC,CR);F([376,401],x=>R(x,-12,3,12,MO));R(380,-17,9,2,CR);R(401,-20,4,5,AZ);cartel(NT('CON MOÑO','WITH A BOW','COM LAÇO'),282,-96,RJ,CR);
F([0,w-8],x=>{pal(x,0,104,no(RJ,.1),8);R(x,-104,8,4,OR);R(x,-30,8,3,OR)});velo(300,-56,60,54)},
piso(w){vagon(w,'#a83844',this.tablas,NT('ENVOLTORIO','WRAPPING','EMBRULHOS'))},
vivo(w,t){gira(w,t);const a=fl(t*3)%2,b=fl(t*2)%2;pon('cor'+a,70,-1,30,30,()=>{per(0,0,{t:'#5a9a8a',a:CR,g:RJ,p:SKINS[1],d:-1,br:[-7,1,-9,3-a]});R(-15,-13-a,5,1,NV);R(-15,-11+a,5,1,NV)});
pon('mon'+b,204,-1,40,30,()=>{mi(0,0,{c:GA[3],t:RJ,d:1,br:[-9,b?-2:2,8,4]});tl(RS,1,-9,b?-21:-17,-13,-12,-7,-9,-4,-5,-12,-2);tl(RS,1,-4,-9,5,-7)});pon('etq'+b,366,-1,34,24,()=>{mi(0,0,{c:GA[2],t:VE,s:1,br:[6,9,11+b,1]});L(11+b,-15,14+b,-20,NV,1)});
const u=(t*.6)%1;if(u<.8)pon('mo'+fl(t*.6)%3,243+u*12,-14+u*u*8,10,8,()=>{const k=[RJ,AZ,OR][fl(t*.6)%3];pg(k,-4,-7,0,-4,-4,-1);pg(k,4,-7,0,-4,4,-1);P(0,-4,CR)})},
piezas:[{x:300,f:()=>S(56,[53,7],()=>{ // dos regalos grandes, con moño
const r=(x,y,w,h,c,k,m)=>{R(x,y,w,h,c);N(w*h/26,i=>{const a=x+3+(i*11)%(w-5),b=y+5+fl(i*11/(w-5))*7;if(b<y+h-2)R(a,b,m,m,k)});R(x+w-4,y,4,h,no(c,.25));R(x+w/2-3,y,6,h,k);R(x+w/2+2,y,1,h,no(k,.25));Q(x-1,y,w+2,4,lt(c,.2),KR);R(x-1,y+4,w+2,1,no(c,.4))};
r(1,23,54,30,'#3f7fd8',KR,2);r(20,0,34,23,'#f05048',AO,2);EB(28,-6,9,8,AO);EB(37,-6,9,8,AO);EB(30,-4,4,4,'#c88830');EB(40,-4,4,4,'#c88830');EB(35,-3,5,5,'#ffe8a0')}),pl:[[0,56,30],[19,55,53]]}],
obst:[
{b:'rl',v:34,x:104,hb:[12,12],f:i=>memo('car',()=>giro(7,(u,v,r)=>r>40?'#c8306c':r>18?(u>1&&abs(v)<2?KR:fl(Math.sqrt(r))%2?'#ff5a94':'#ff88b4'):r>5?KR:'#8a5030'))[i]},
{b:'wk',n:2,v:26,fps:7,x:200,hb:[13,14],f:i=>S(17,18,()=>{const c='#38b080';R(3+i*2,15,4,3,'#f0a050');R(11-i*2,15,4,3,'#f0a050');R(0,5,17,11,c);R(13,5,4,11,'#208060');R(7,5,3,11,AO);R(0,4,17,2,'#80e0b0');EB(3,0,6,5,AO);EB(8,0,6,5,AO);R(1,8,6,4,INK);R(2,9,1,2,'#fff8a0');R(5,9,1,2,'#fff8a0')})},
{b:'fl',n:2,v:54,fps:9,y:[7,9],amp:1,x:240,hb:[14,9],f:i=>S(20,14,()=>{const c='#ff6058',k=i?0:3;pg(c,10,7,0,k,1,12-k);pg(c,10,7,19,k,18,12-k);pg('#ffb0a0',8,7,3,k+2,3,9-k);pg('#ffb0a0',12,7,17,k+2,16,9-k);tl('#c83040',2,9,8,6,13);tl('#c83040',2,11,8,14,13);R(8,5,5,5,AO);P(9,7,INK);P(11,7,INK)})}]};
/* carbon: el ténder. Agua, carbón y el calderín que entibia todos los vagones; el foguista no para */
TRE.esc.carbon={w:400,hueco:1,
fondo(w){const Y=x=>-30-46*sin(clamp((x-104)/176,0,1)*PI)**.7-5*sin(x*.31)-3*sin(x*.83);
for(let x=104;x<282;x++){const a=rd(Y(x));for(let y=a;y<-2;y++){let b=99,o=99,e=0,m=0,n=0;const i=fl(x/9),j=fl(y/7);N(9,k=>{const p=i+k%3-1,q=j+fl(k/3)-1,u=x-(p+hs(p,q))*9,v=y-(q+hs(q,p+7))*7,d=abs(u)+abs(v)*1.2+max(abs(u),abs(v));if(d<b){o=b;b=d;e=hs(p,q+3);m=u;n=v}else if(d<o)o=d});P(x,y,o-b<2?'#161c3e':n<-1&&m<1?(e>.6?'#7a8cc8':'#56649c'):m>1?'#28305a':e>.5?'#3c4676':BO)}if(hs(x,2)>.35)R(x,a-1,1,2,NV)}
R(98,-30,190,30,no('#7a4a48',.2));V(-30,0,8,y=>{R(98,y,190,1,no(MC,.1));R(98,y+7,190,1,MO)});V(98,290,46,x=>{R(x,-36,6,36,FE);R(x,-36,2,36,lt(FE,.3));P(x+3,-26,NV);P(x+3,-10,NV);copete(x-1,-36,8,3)});
F([122,180],x=>R(x,-52,2,24,MO));R(112,-66,80,22,MO);R(114,-64,76,18,'#24483c');copete(112,-66,80,3);txt(NT('SE PORTARON MAL','NAUGHTY LIST','LISTA DOS LEVADOS'),152,-62,'#d8ecd8',1,.5);txt('0',152,-54,OR,1,.5);
const T='#3c7a8a';R(12,-88,80,84,T);R(12,-88,14,84,lt(T,.18));R(18,-88,3,84,lt(T,.4));R(76,-88,16,84,no(T,.35));F([-86,-60,-32,-8],y=>{Q(12,y,80,3,no(T,.3),lt(T,.25));V(15,90,6,x=>P(x,y+1,lt(T,.6)))});EB(12,-96,80,18,lt(T,.12));EB(14,-96,74,10,NV);R(38,-102,28,9,FE);EB(36,-106,32,9,lt(FE,.2));EB(39,-105,26,6,'#1a2144');
R(60,-56,7,40,OR);R(61,-55,5,38,'#1a2c50');Q(61,-41,5,24,'#7ad0f4',NV);N(4,i=>R(68,-50+i*9,4,1,CR));cartel(NT('AGUA','WATER','ÁGUA'),36,-52,'#26406c',NV);R(12,-4,80,4,FE);V(-94,0,7,y=>R(86,y,9,2,'#a0aedc'));R(85,-100,2,100,GR);R(94,-100,2,100,'#6a78ac');EB(24,-22,13,13,RJ);EB(27,-19,7,7,no(RJ,.4));R(30,-22,1,13,CR);R(24,-16,13,1,CR);
const X=334,K='#8a5058';halo(X,-22,56,'#ff9a4a',5,'16');R(X-7,-118,14,52,FE);R(X-7,-118,4,52,lt(FE,.3));R(X-10,-122,20,5,lt(FE,.15));R(X-8,-92,16,3,OR);EB(X-24,-74,48,20,no(K,.1));R(X-24,-64,48,60,K);R(X-24,-64,8,60,lt(K,.2));R(X-20,-64,2,60,lt(K,.45));R(X+14,-64,10,60,no(K,.35));F([-62,-34,-8],y=>{R(X-24,y,48,3,OR);R(X-24,y+2,48,1,MD);});
R(X-15,-29,26,19,MO);R(X-13,-27,22,15,'#ff8a3c');R(X-13,-21,22,9,OR);N(5,i=>pg('#fff0a0',X-12+i*4,-12,X-8+i*4,-12,X-10+i*4,-18-hs(i,1)*5));V(0,22,5,i=>R(X-13+i,-27,1,15,MO));R(X+11,-29,10,19,no(FE,.1));EB(X-8,-57,18,18,OR);EB(X-6,-55,14,14,CR);L(X+1,-48,X+5,-52,RJ,1);R(X-28,-4,56,4,FE);
TL([[X+24,-50],[X+36,-50],[X+36,-6],[w,-6]],'#c87850',4);TL([[X+24,-51],[X+36,-51]],'#f0a878',1);R(X+31,-32,11,4,OR);EB(X+30,-38,13,7,RJ);
pg(no(FE,.1),282,-34,312,-34,304,-14,290,-14);R(280,-37,34,4,lt(FE,.2));R(292,-14,10,14,FE);copete(300,-37,14,2);
F([0,w-7],x=>{pal(x,0,60,FE,7);farol(x+3,-70,22)});velo(204,-54,56,52)},
piso(w){vagon(w,'#3c5a94',0,NT('CARBÓN','COAL','CARVÃO'))},
vivo(w,t){gira(w,t);F([0,.5],k=>humo(334,-124,t*1.2,k,k?'#8494c4':'#dce6fa'));const n=fl(t*2.6)%4;
pon('fog'+n,268,-30,54,46,()=>{const a=[[-9,12],[-3,7],[6,2],[1,8]][n],b=[[-16,-3],[-10,-19],[15,-24],[-4,-14]][n];perro(0,0,{d:n===2?1:n===0?-1:1,t:'#3c5a94',g:RJ,c:'#b88a5c',br:[a,[a[0]+(n===2?4:-3),a[1]+2]]});L(a[0]+4,-22+a[1],b[0],b[1],MC,2);R(b[0]-4,b[1]-2,8,5,'#a0aedc');if(n<2||n===3&&0)EB(b[0]-3,b[1]-5,7,5,'#2a3358')});if(n===3){R(290,-44,3,3,'#46527f');R(296,-41,3,3,'#2a3358')}
const a=fl(t*2)%2;pon('nie'+a,74,-93,34,34,()=>{per(0,0,{t:RJ,g:OR,ni:1,p:SKINS[3],d:-1,br:[-8,a?2:-3,-6,a?4:0]});L(-4,-7,-16,a?-7:-12,MC,1);R(-20,a?-9:-14,5,3,NV)});if(a)N(3,i=>R(49+i*3,-104+i%2*2,2,2,NV));
pon('cas'+a,368,-1,32,24,()=>{mi(0,0,{c:GA[1],t:OR,g:RJ,d:-1,s:1,br:[-8,8,-10,a?5:7]});R(-19,a?-12:-10,10,2,FE);N(3,i=>P(-17+i*3,(a?-14:-11),'#c87840'))})},
piezas:[{x:204,f:()=>S(54,52,()=>{ // baúl de herramientas y tambor de aceite
R(0,22,54,30,'#e04840');Q(0,22,54,4,'#ff8068',KR);R(0,34,54,2,'#902838');F([3,47],x=>{R(x,24,4,28,AM);P(x+1,29,INK);P(x+1,46,INK)});R(23,31,8,9,AM);R(26,34,2,3,INK);R(0,50,54,2,'#902838');L(12,41,20,47,KR,2);L(34,47,42,40,KR,2);
R(22,0,28,22,'#38a0a8');Q(22,0,28,3,'#80dcd8',KR);R(22,3,4,19,'#68c8c8');R(45,3,5,19,'#206878');F([7,15],y=>R(22,y,28,2,'#206878'));EB(32,8,8,9,AO);pg(AO,33,10,39,10,36,5)}),pl:[[0,54,30],[22,50,52]]}],
obst:[
{b:'cp',x:160,hb:[16,12],f:i=>S(26,i?26:16,()=>{const br=y=>{R(0,y,26,6,KR);V(0,26,10,x=>pg(i?'#38c080':RV,x,y+6,x+5,y+6,x+9,y,x+4,y));R(0,y,26,1,BL)},y=i?19:3;if(i){F([3,20],x=>R(x,0,3,20,AM));R(0,0,26,3,GR);R(9,3,8,13,'#3a4878');EB(9,5,8,8,'#60f0a0');EB(10,6,4,3,'#e0fff0')}else{F([3,20],x=>R(x,7,3,9,AM));R(1,14,7,2,GR);R(18,14,7,2,GR);R(9,0,8,14,'#3a4878');EB(9,8,8,8,'#ff5848');EB(10,9,4,3,'#ffe0c0')}br(y)})},
{b:'wk',n:2,v:28,fps:7,x:110,hb:[17,13],f:i=>S(25,17,()=>{EB(1,10,7,7,AM);EB(3,12,3,3,INK);pg('#f05848',2,6,16,6,13,13,5,13);R(1,5,16,2,'#ffa088');EB(3,1,6,5,'#46527f');EB(8,2,6,4,'#5a689c');P(5,2,KR);P(10,3,KR);L(14,8,20,10,KR,1);EB(17,7,7,8,'#d8d0e8');EB(16,4,6,6,'#d8d0e8');EB(19,1,5,5,RS);R(17,6,1,2,INK);P(15,8,'#ff7a90');R(i?18:20,14,3,3,RS);R(i?22:17,14,2,3,RS)})},
{b:'fl',n:2,v:56,fps:7,y:[7,9],amp:1,x:320,hb:[14,9],f:i=>S(21,14,()=>{const c='#5a6cc8';EB(5,5,12,7,c);EB(1,3,8,7,c);pg(AM,2,6,0,8,3,8);R(3,5,2,2,KR);P(3,5,INK);pg(c,15,7,21,5,20,10);i?pg('#8a9cf0',7,7,14,7,17,0):pg('#8a9cf0',7,7,14,7,15,14);R(6,8,4,2,'#ff5848');R(9,9,2,4,'#ff5848')})}]};

/* plaza: fachadas nevadas en fila, sin huecos, para la llegada y la cola */
const plaza=(l,w)=>{R(l[0][0],-52,w-l[0][0],52,'#4c5a92');l.forEach(([x,a,h,c,r,k],i)=>casa(x,-6,a,h,{c,r,a:k,e:i%3===1,ojo:k,s:7,v:[[5,8,11,13,i%2?vj:0],[a-17,8,11,13,i%3?0:(x,y)=>mi(x,y+9,{c:GA[i%5],s:1})],[5,h-27,11,13,i%2?0:vj]],p:a-17,pc:CO[(i*2+1)%4]}))};
const adoq=(x0,w,h)=>{R(x0,0,w,h,'#5a6496');for(let y=16,j=0;y<h;y+=10,j++)V(-(j%2)*9,w,18,i=>{const a=max(0,i),q=hs(i+x0,j);R(x0+a,y,min(17,w-a),9,q>.7?'#8290c0':q<.25?'#5c689c':'#6e7cb0');R(x0+a,y,min(17,w-a),1,'#98a8d8')});R(x0,0,w,16,'#8c9ccc');V(0,w,24,x=>{R(x0+x,5,23,8,hs(x,1)>.5?'#a4b4e0':'#98a8d6');R(x0+x+23,4,1,10,'#6874a8')});R(x0,14,w,2,'#48548a');R(x0,0,w,3,BL);R(x0,3,w,2,'#c4d4f4');N(w,i=>{if(hs(i,x0)>.5)R(x0+i,5,1,1+hs(i,3)*3,'#dce8fb')})};
const sot=(x,f)=>{R(x-26,30,53,33,PC);R(x-23,33,47,27,'#2a2c50');halo(x,46,24,BR,3,'20');f?f(60):N(4,i=>reg(x-21+i*11,60,9,8+i%2*5,CO[(i+x%7)%6]))}; // la bodega, bajo el andén
/* llegada: el andén de la plaza; el gigante ya está parado y encendido */
TRE.esc.llegada={w:440,
fondo(w){R(0,-16,54,5,no(MC,.3));R(0,-8,54,5,no(MC,.3));R(0,-16,54,1,NV);F([2,46],x=>pal(x,0,24,FE,5));
plaza([[60,52,64,'#c87860',20,0],[112,46,76,'#d8b078',26,1],[158,54,58,'#7a9a9c',20,0],[262,50,62,'#a8688c',26,1],[312,60,72,'#c8a078',22,0],[372,68,60,'#6a8ab8',28,1]],w);R(56,-90,6,90,'#8c9ccc');R(54,-94,10,5,NV);
R(56,-8,w-56,8,'#b8cbee');R(56,-8,w-56,2,NV);
const X=236;halo(X,-60,74,'#ffc868',5,'0c');pino(X,-2,124,{w:44,n:.45,c:'#2f8060'});for(let k=0;k<6;k++)N(60,i=>{const y=-108+k*17,m=6+k*7,u=i/59*2-1;P(X+u*m,y+rd(7*(1-u*u))+u*3,i%4?OR:'#fff8d8')});N(34,i=>{const v=(i+1)/35,q=sin(i*2.4)*36*v;luz(X+q,-108+v*90,CO[i%6])});N(10,i=>{const v=(i+2)/12,x=X+cos(i*2.1)*30*v,y=-104+v*84;EB(x-3,y,7,7,CO[(i*2)%6]);P(x-1,y+1,NV)});
halo(X+.5,-126,22,'#ffe890',4,'30');pg('#ffe070',X,-138,X+3,-129,X+12,-129,X+5,-124,X+8,-115,X,-120,X-8,-115,X-5,-124,X-12,-129,X-3,-129);pg('#fffbe0',X,-133,X+2,-127,X,-123,X-3,-127);buho(X-20,-44);ave(X+24,-55);
R(X-26,-9,53,9,MD);R(X-26,-9,53,2,NV);N(6,i=>R(X-22+i*9,-6,1,6,MO));N(9,i=>reg(X-46+i*11,-1,8+i%3*2,7+hs(i,2)*7,no(CO[i%5],.25),i%5===2?RJ:NS));
cartel(NT('LLEGAMOS','WE MADE IT','CHEGAMOS'),86,-92,RJ,CR);lucesH(62,-84,196,-70,8,12);lucesH(276,-70,w,-60,10,14);poste(152,-3,52,30);poste(330,-3,52,30);
per(74,-3,{t:RJ,g:RJ,br:[8,-1,9,1]});pg(OR,83,-17,94,-22,94,-9,83,-13);perro(100,-3,{d:-1,t:RJ,g:RJ,br:[-8,6,8,6]});EB(110,-17,17,16,CR);EB(110,-17,4,16,RJ);EB(123,-17,4,16,RJ);per(350,-3,{t:VE,g:OR,d:-1,barba:'#f0ecf4'});per(364,-3,{t:'#e88aa0',g:RJ,ni:1,d:-1,br:[-4,-5,3,5]});mi(400,-3,{c:GA[2],t:AZ,d:-1,s:1});per(418,-3,{t:LI,g:VE,d:-1,pelo:'#4a3040',largo:1});velo(344,-52,58,50)},
piso(w,h){vagon(56,VE);adoq(56,w-56,h);V(0,h,10,y=>R(56,y,y%20?8:11,9,PC));R(50,0,14,3,'#fff8e4');R(50,3,14,2,OR);
F([[120,0],[250,1],[370,2]],([x,f])=>sot(x,f<2&&(y=>{if(f){pg(FE,x-8,y-12,x+9,y-12,x+7,y,x-6,y);R(x-9,y-13,19,2,NV);liebre(x-15,y);liebre(x+18,y,-1)}else F([x-13,x+1],q=>{EB(q,y-16,16,16,MD);EB(q+3,y-13,10,10,MC)})})))},
vivo(w,t){const a=fl(t*3)%2;N(12,i=>{if((i+fl(t*3))%3)return;const v=(i*3+1)/35;pon('br',236+sin(i*7.2)*36*v,-103+v*90,9,9,()=>EB(-4,-9,9,9,'#fff0a050'))});
fig('vi1'+a,176,-3,per,{t:AZ,g:RJ,u:OR,p:SKINS[2],br:[-4,a?-8:-5,4,a?-5:-8]});fig('vi2'+a,292,-3+(a?-2:0),per,{t:OR,g:VE,ni:1,d:-1,br:[-4,-7,4,-7]});fig('vi3'+a,310,-3,mi,{c:GA[0],t:RJ,d:-1,br:[-8,a?-4:0,8,a?0:-4]});pon('vi4'+a,132,-3,30,30,()=>{L(-4,-14,-10,a?-9:-17,MC,1);L(4,-14,-3,a?-17:-9,MC,1)})},
piezas:[{x:346,f:()=>S(56,54,()=>{ // trineo con las bolsas del reparto
TL([[2,48],[4,53],[50,53],[55,48],[54,43]],AM,2);F([12,40],x=>R(x,46,3,7,AM));R(3,24,50,23,'#d83c44');Q(3,24,50,4,'#ff8070',KR);R(3,44,50,3,'#8a2438');N(4,i=>EB(9+i*11,32,8,8,i%2?AM:KR));EB(2,9,19,17,'#e8a868');EB(8,5,7,6,'#e8a868');R(8,10,7,2,RV);EB(5,13,6,7,'#ffd0a0');Q(20,0,32,24,'#3f86d0',KR);R(20,1,32,3,'#90c8f8');F([20,48],x=>R(x,4,4,20,'#2a5a9c'));pg(AM,36,6,38,11,43,11,39,15,41,20,36,17,31,20,33,15,29,11,34,11)}),pl:[[3,53,30],[21,51,54]]}],
obst:[
{b:'rl',v:32,x:120,hb:[12,12],f:i=>memo('bola',()=>giro(7,(u,v,r)=>u>1&&abs(v)<2-(u-1)*.3?NA:u===-1&&abs(v)===3?INK:u<-4?RV:(u+2)**2+(v-5)**2<4||(u-3)**2+(v+5)**2<4||r>42?'#a8c8f4':BL))[i]},
{b:'st',x:196,f:()=>S(19,14,()=>{R(2,2,8,7,'#38b080');R(5,2,2,7,KR);R(9,4,7,5,AM);R(12,4,2,5,RV);Q(0,9,17,3,RV,'#ffa090');R(3,12,2,1,AM);R(12,12,2,1,AM);R(0,13,18,1,AM);P(18,12,AM)})},
{b:'wk',n:2,v:26,fps:7,x:290,hb:[14,14],f:i=>S(21,17,()=>{const c='#ffb060',s='#c87038'; // cachorro que consiguió un bastón de caramelo
tl(s,2,17,8,20,i?3:5);EB(7,6,12,8,c);F([8,16],x=>{R(x+(i?1:-1),12,2,5,s);R(x+(i?-2:1),12,3,5,c)});EB(3,1,10,10,c);EB(10,2,4,8,s);EB(1,5,6,5,'#fff0d8');R(0,5,2,2,INK);R(5,4,2,2,INK);R(6,10,7,2,'#38b080');R(-1,9,8,2,BL);R(1,9,2,2,RV);R(5,9,2,2,RV);R(-1,7,2,3,RV)})}]};
/* cola: la plaza sigue de fiesta; se repite sin costura */
TRE.esc.cola={w:240,
fondo(w){plaza([[0,56,62,'#c88860',22,0],[56,48,72,'#8a9ab8',26,1],[104,64,58,'#b8706c',20,0],[168,72,66,'#c8a878',28,1]],w);R(0,-8,w,8,'#b8cbee');R(0,-8,w,2,NV);F([0,120],x=>{lucesH(x,-66,x+120,-66,12,11);R(x,-68,1,8,FE)});F([30,150],x=>poste(x,-3,50,28));
F([44,176],x=>{Q(x,-10,34,3,MC,NV);R(x+3,-7,3,6,MO);R(x+28,-7,3,6,MO)});per(54,-5,{t:VE,g:RJ,br:[2,5,5,4]});mi(70,-4,{c:GA[4],t:RJ,s:1,d:-1});per(186,-5,{t:LI,g:OR,barba:'#f0ecf4',br:[2,5,5,4]});perro(204,-4,{t:AZ,g:VE,d:-1,br:[-5,6,-3,7]});N(4,i=>{const x=[62,63,195,196][i];R(x,-14,3,3,CR)});
pino(108,-3,40,{l:9,n:.4});reg(94,-2,9,8,RJ);reg(114,-2,10,6,AZ);EB(12,-15,13,13,NV);EB(14,-23,9,9,NV);P(17,-20,INK);P(20,-20,INK);R(18,-18,4,1,'#f08a3a');R(14,-16,9,2,VE);R(15,-26,7,4,RJ)},
piso(w,h){adoq(0,w,h);sot(60);sot(180)},
vivo(w,t){const a=fl(t*2.4)%2;N(6,i=>{if((i+fl(t*3))%2)EB(i*40+12,-62,7,7,'#fff0a040')});fig('co1'+a,140,-3-(a?2:0),per,{t:RJ,g:AZ,ni:1,br:[-4,-6,4,-6]});fig('co2'+a,226,-3,mi,{c:GA[0],t:VE,br:[-8,a?0:4,8,a?-4:0]})}};
}


/* ============ Villa Navidad, la calle: la estación con su reloj, el coro frente al pesebre de nieve, y la pista de patinaje ============ */
{
const {per,mi,perro,pino,copete,halo,cartel,farol,poste,luz,reg,vent,nieveT,chim,ave,buho,no,pg,tl,hs}=TRE.U,M={},memo=(k,f)=>M[k]||(M[k]=f());
const N=(n,f)=>{for(let i=0;i<n;i++)f(i)},F=(l,f)=>l.forEach(q=>f(q)),V=(a,b,s,f)=>{for(;a<b;a+=s)f(a)},Q=(x,y,w,h,c,l)=>{R(x,y,w,h,c);R(x,y,w,1,l||lt(c,.35))},NT=(e,n,p)=>words280(e,n,p);
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),pon=(k,x,y,w,h,f)=>D(memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h);f()})),x-(w>>1),y-h); // pose horneada: x al centro, y al pie
const NV='#eef4ff',NS='#b8cce8',N3='#8ea8d6',RJ='#c83a40',VE='#2f7a58',MD='#8a5a3c',ML='#b07a4c',MO='#5c3c38',OR='#ffce6a',CR='#fff0d0',AZ='#4a7cc0',FE='#4a5478',LZ='#ffe09a',LI='#8a5a98',RS='#e88aa0',KR=CREAM,SK=SKINS,GA=['#e0904c','#6e7090','#f0e4d8','#a8a4b8','#b87c54'],CO=[RJ,VE,OR,AZ,RS,CR];
const suelo=(a,b,h=4,s=0)=>{for(let x=a;x<b;x++){const e=min(1,(x-a+1)/9,(b-x)/9),k=rd((h+1.6*sin(x*.11+s)+sin(x*.29))*e);R(x,-k,1,k,NV);if(k>0)P(x,-1,NS)}}; // nieve amontonada al pie
const luces=(x0,y0,x1,y1,s,n)=>{const Y=u=>y0+(y1-y0)*u+s*4*u*(1-u);N(x1-x0,i=>P(x0+i,Y(i/(x1-x0)),'#2c3a68'));N(n,i=>{const u=(i+.5)/n;luz(x0+(x1-x0)*u,Y(u)+2,CO[i%6])})};
const humo=(x,y,t)=>N(4,i=>{const u=(t*.28+i*.25)%1,q=fl(u*5),r=2+q;D(memo('hu'+q,()=>draw(r*2,r*2,()=>EB(0,0,r*2,r*2,'#dce6fa'+(80-q*13)))),x+u*12-r,y-u*22-r)});
const ladr=(x,y,w,h,c)=>{R(x,y,w,h,c);for(let j=0;j<h;j+=4)for(let i=-(j%8?4:0),k=0;i<w;i+=8,k++){const a=max(0,i),q=hs(k,j+x);R(x+a,y+j,min(7,w-a),3,q>.7?lt(c,.1):q<.3?no(c,.1):c);R(x+a,y+j+3,min(8,w-a),1,no(c,.24))}};
const velo=(w,k='16')=>{const o=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';N(4,i=>R(-8,-52+i*12,w+16,52-i*12,'#3c6a98'+k));g.globalCompositeOperation=o}; // aire detrás de lo que se juega
const banco=(x,w)=>{Q(x,-8,w,2,ML,KR);R(x,-17,w,2,ML);R(x,-13,w,2,ML);F([x+2,x+w-4],a=>{R(a,-17,2,17,FE)})};
const sent=(x,o)=>{g.save();g.beginPath();g.rect(x-14,-40,28,33);g.clip();per(x,-3,o);g.restore();const d=o.d||1;R(x-3+(d>0?1:-2),-8,7,3,'#3c4468');R(d>0?x+3:x-4,-6,3,6,'#3c4468');R(d>0?x+3:x-5,-1,4,1,MO)}; // sentado en un banco

/* ---------- 1 · la estación: la torre del reloj, la sala de espera prendida y el cartel que cambia de letras ---------- */
const T1={w:322,
fondo(w){
 F([[214,-2,58],[236,-2,40],[312,0,66]],([x,y,h])=>pino(x,y,h,{c:'#2c6458'}));
 // sala: ladrillo, techo a dos aguas con buhardillas y su chimenea
 const c='#a05c50';ladr(52,-60,154,60,c);R(52,-6,154,6,'#7c84a8');chim(182,-82,14);nieveT(50,-60,158,28,14);
 F([86,146],x=>{R(x,-82,22,20,no(c,.15));vent(x+5,-77,12,13,x>99?(a,b)=>mi(a,b+4,{c:GA[2],s:1}):(a,b)=>{pg(VE,a-4,b,a+4,b,a,b-11);P(a,b-12,OR)});tl(NS,4,x-4,-79,x+11,-90,x+26,-79);tl(NV,3,x-4,-81,x+11,-92,x+26,-81)});
 // la torre
 ladr(14,-116,40,116,'#94546c');F([14,50],x=>V(-112,0,12,y=>{Q(x-1,y,6,7,'#b8a8b8')}));R(11,-118,46,4,'#b8a8b8');R(11,-118,46,1,NV);R(11,-64,46,4,'#b8a8b8');copete(11,-64,46,3);R(14,-6,40,6,'#7c84a8');
 pg(NS,8,-118,60,-118,38,-146,30,-146);pg(NV,8,-119,42,-119,36,-146,30,-146);N(52,i=>{const h=2+1.4*sin(i*.6);R(8+i,-119,1,h,i<34?NV:NS);if(i%7===2)R(8+i,-118+h,1,2+hs(i)*3,'#d4ecff')});R(33,-154,2,9,FE);R(27,-153,14,1,FE);R(29,-157,8,3,RJ);R(28,-159,4,3,RJ);R(35,-159,2,2,RJ);
 halo(34,-92,30,'#ffd890',4,'14');EB(17,-109,35,35,MO);EB(18,-108,33,33,OR);EB(20,-106,29,29,'#fff6e0');N(12,i=>{const a=i*PI/6,X=34+cos(a)*12,Y=-92+sin(a)*12;R(X,Y,i%3?1:2,i%3?1:2,MO)});
 F([-54,-36],y=>{R(29,y-2,11,16,MO);EB(29,y-6,11,10,MO);R(30,y-1,9,14,LZ);EB(30,y-5,9,9,LZ);R(34,y-5,1,18,MO);if(y>-50)buho(34,y+13);copete(27,y+14,15,2)});R(26,-20,17,20,MO);R(28,-18,13,18,no(VE,.1));R(30,-16,9,7,LZ);P(38,-7,OR);
 // tres ventanales: la boletería, los que esperan y la estufa
 F([64,112,160],(x)=>{EB(x-2,-46,38,24,'#c8b0b0');R(x-2,-35,38,32,'#c8b0b0');EB(x,-44,34,22,LZ);R(x,-33,34,28,LZ);R(x,-33,34,1,no(MD,.1));R(x,-15,34,10,'#c88a58');R(x,-15,34,1,ML)});
 R(64,-24,34,2,ML);R(64,-22,34,17,MD);N(4,i=>R(67+i*8,-19,6,11,no(MD,.2)));N(6,i=>R(82+i*3,-31,2,3,CO[i]));R(80,-28,18,1,ML);
 per(122,-5,{t:'#5a78b0',g:RJ,barba:NV,br:[2,6,5,3]});R(127,-19,7,5,NV);R(128,-17,5,1,N3);per(138,-5,{t:RS,g:VE,ni:1,d:-1,u:CR,br:[-3,5,4,-3]});EB(167,-26,18,21,FE);R(174,-44,4,19,FE);R(171,-19,10,8,'#ff9040');R(173,-17,6,5,OR);N(3,i=>R(172+i*3,-19,1,8,FE));EB(170,-31,10,7,'#c87848');halo(176,-16,20,'#ffa050',3,'18');F([112,160,64],x=>R(x+16,-44,2,39,no(MD,.1)));
 // alero de hierro con cenefa, cartel de salidas y el nombre
 R(46,-52,166,5,no(VE,.2));V(46,210,6,x=>{R(x,-47,5,3,VE);R(x+1,-44,3,2,VE)});copete(46,-52,166,4);F([58,104,152,200],x=>{R(x,-46,3,46,no(VE,.25));R(x,-46,1,46,lt(VE,.2));R(x-1,-4,5,4,no(VE,.45));tl(VE,1,x-6,-44,x+1,-36,x+8,-44)});
 cartel(NT('ESTACIÓN','STATION','ESTAÇÃO'),130,-67,RJ,CR);farol(76,-41,18);farol(181,-41,18);
 // un banco, el que se quedó dormido con el gato, el violinista y la balanza
 banco(106,42);sent(116,{t:'#7a8a6a',g:MD,barba:NV,br:[2,5,4,5]});mi(133,-8,{c:GA[0],s:1,z:1,d:-1});reg(142,-8,6,6,RJ);
 // grúa de agua y vía muerta con su tope
 R(290,-56,7,56,FE);R(290,-56,2,56,lt(FE,.3));R(286,-4,15,4,FE);R(262,-60,34,6,FE);R(262,-60,34,1,NV);copete(262,-60,34,3);R(262,-55,5,15,no(MD,.1));N(3,i=>R(263+i,-40,1,4+i*2,'#d4ecff'));EB(288,-40,11,11,RJ);EB(291,-37,5,5,no(RJ,.4));ave(276,-61);
 suelo(204,w,4);suelo(0,16,3);velo(w)},
vivo(w,t){const a=fl(t*2.5)%2,m=fl(t*2)%12;
 pon('ag'+m,34,-78,30,30,()=>{const k=(m-3)*PI/6;tl(MO,2,0,-14,cos(k)*7*.6,-14+sin(k)*7*.6);tl('#38405c',1,0,-14,cos(k)*11,-14+sin(k)*11);EB(-2,-16,4,4,RJ)});humo(186,-98,t);
 // las letras del cartel de salidas giran de a una
 const s=fl(t*1.5)%6;pon('sal'+s,130,-29,60,14,()=>{R(-24,-13,48,12,'#1c2440');N(2,j=>N(7,i=>{const q=(i+j*3+s)%6===0;R(-22+i*4,-11+j*5,3,4,q?'#6a7498':OR);if(!q)R(-22+i*4,-9+j*5,3,1,'#a07838')}));F([0,1],j=>{R(9,-11+j*5,5,4,NV);R(17,-11+j*5,4,4,(s+j)%3?'#50d090':'#ff6858')})});
 pon('bol'+a,75,-22,26,24,()=>{g.save();g.beginPath();g.rect(-13,-24,26,22);g.clip();mi(0,3,{c:GA[1],t:RJ,g:VE,br:[-6,13,8,a?8:13]});R(6,a?-10:-5,4,3,MO);g.restore()});
 pon('vio'+a,162,0,34,30,()=>{per(0,0,{t:LI,g:MO,p:SK[3],u:OR,br:[7,2,3+a*4,-1+a*3]});R(4,-14,8,3,'#c87840');L(2+a*4,-17+a*2,12+a*3,-11,CR)});N(2,i=>{const u=(t*.6+i/2)%1,x=172+u*8+sin(u*7)*2,y=-22-u*20;R(x,y,1,4,CR);R(x-1,y+3,2,2,CR);R(x+1,y,2,1,CR)});
 pon('pal'+a,212,0,34,28,()=>{per(0,0,{t:'#3f6cb0',g:RJ,p:SK[2],d:-1,br:[-6,a?6:2,-3,a?8:5]});L(0,a?-8:-11,-12,a?-1:-8,ML);R(-16,a?-3:-10,6,3,'#8890a8');if(!a)N(4,i=>R(-16-i%2*2,-15-i*2,2,2,NV))})},
piezas:[{x:228,f:()=>S(60,54,()=>{ // el piano que viaja, embalado, y su banqueta
 R(0,26,60,4,'#e8a860');R(0,26,60,1,KR);R(2,30,56,24,'#b86c3c');F([2,14,46,54],x=>{R(x,30,4,24,'#e09a58');P(x+1,33,MO);P(x+1,50,MO)});R(19,32,26,19,'#3a2838');R(21,34,22,6,'#7a3a34');R(21,40,22,5,KR);N(7,i=>R(23+i*3,40,1,i%3===2?1:3,INK));R(20,45,24,2,'#7a3a34');R(22,47,2,4,'#7a3a34');R(40,47,2,4,'#7a3a34');R(2,51,56,3,'#8a4a2c');
 R(24,0,32,4,'#58b0a0');R(24,0,32,1,KR);R(26,4,28,22,'#3a8a84');R(26,4,3,22,'#80d0c0');R(26,14,28,2,'#246060');pg(KR,40,7,45,12,35,12);R(39,11,3,3,KR);R(33,18,14,5,KR);txt('24',40,18,RJ,1,.5);
 EB(4,14,15,12,'#f05060');R(4,20,15,6,'#f05060');R(4,19,15,2,KR);R(2,18,19,2,'#ff9aa0')}),pl:[[0,58,26],[24,56,52]]}],
obst:[
 {b:'st',x:140,hb:[14,14],f:()=>S(17,16,()=>{ // sombrerera con el sombrero encima
  R(1,8,15,8,'#38b0c0');R(1,8,15,2,'#a0f0f0');N(4,i=>R(2+i*4,10,2,6,'#ffffff'));R(0,7,17,2,'#ffd050');R(2,5,13,2,'#e83c58');R(5,0,8,6,'#e83c58');R(5,3,8,2,KR);pg('#ffd050',12,3,16,-1,14,4)})},
 {b:'wk',n:2,v:26,fps:7,x:60,hb:[15,14],f:i=>S(22,17,()=>{ // pato apurado con su valija
  EB(6,6,12,8,'#ffffff');pg('#ffffff',16,8,21,4,19,11);EB(8,8,8,4,'#c8dcf4');R(5,3,4,7,'#ffffff');EB(2,0,8,7,'#3aa870');R(0,3,3,2,'#ff9a30');P(4,3,'#ffffff');R(5,7,4,1,'#ffd050');R(i?8:10,14,3,3,'#ff9a30');R(i?13:11,14,3,3,'#ff9a30');R(-1,9,7,6,'#e84a50');R(-1,9,7,1,'#ffa090');R(1,7,3,2,'#8a2438');R(2,9,1,6,'#ffd050')})}]};

/* ---------- 2 · el coro en la glorieta y el pesebre que los chicos hicieron con nieve ---------- */
// figura de nieve: cuerpo redondeado, sombra a la derecha y una prenda de verdad
const fig=(x,y,h,c,o={})=>{const w=h*.42,k=h*.4;EB(x-w,y-h*.72,w*2,h*.8,NS);EB(x-w,y-h*.72,w*1.7,h*.76,NV);R(x-w,y-1,w*2,1,N3);EB(x-k/2-.5,y-h,k+1,k+1,NV);R(x+k*.3,y-h+2,1,k-3,NS);P(x-1,y-h+k*.45,INK);P(x+1,y-h+k*.45,INK);if(c){R(x-k*.5,y-h+k,k+1,2,c);R(x+(o.d||1)*k*.3,y-h+k,2,5,no(c,.15))}if(o.m){EB(x-k/2-1,y-h-1,k+3,k*.6,o.m);R(x-k/2-1,y-h+1,2,k*1.1,o.m);R(x+k/2,y-h+1,2,k*1.1,o.m)}if(o.co){R(x-k/2,y-h-1,k+1,2,o.co);N(3,i=>R(x-k/2+i*(k/2),y-h-4,1,3,o.co))}};
const CA=[[34,0,LI,SK[3],RJ],[48,0,VE,SK[0],OR],[62,0,RJ,SK[4],VE],[78,0,AZ,SK[1],RJ],[92,0,'#d8704a',SK[2],AZ],[106,0,VE,SK[0],LI]];
const T2={w:330,
fondo(w){
 F([[6,-2,70],[146,-4,84],[166,-2,56],[216,-4,66]],([x,y,h])=>pino(x,y,h,{c:'#2c6458',n:.55}));
 // glorieta: basamento de piedra, columnas de hierro y cúpula cargada de nieve
 const X=70;halo(X,-46,62,'#ffc868',4,'12');R(X-50,-72,100,60,'#2c3a68');for(let i=0;i<100;i+=10)R(X-50+i,-72,1,60,'#3c4c80');R(X-50,-34,100,22,'#3a3458');
 N(5,i=>{const x=X-44+i*22;pg(LZ,x-5,-66,x+5,-66,x+3,-50,x-3,-50);R(x-5,-66,10,1,OR)});
 for(let j=0;j<30;j++){const q=rd(60*Math.sqrt(max(0,1-(j/31)**2))*(j<4?1:.95));R(X-q,-76-j,q*2,1,j<3?NS:NV);R(X+q*.45,-76-j,q*.55,1,NS)}for(const u of [-.62,-.22,.22,.62])N(26,j=>P(X+60*u*Math.sqrt(1-(j/31)**2),-78-j,'#cddcf4'));N(120,i=>{const h=2+1.5*sin(i*.4);R(X-60+i,-76,1,h,i<80?NV:NS);if(i%8===3)R(X-60+i,-74+h,1,2+hs(i,4)*4,'#d4ecff')});
 R(X-3,-113,6,8,FE);pg(OR,X,-126,X+2,-120,X+8,-120,X+3,-116,X+5,-110,X,-114,X-5,-110,X-3,-116,X-8,-120,X-2,-120);halo(X,-117,14,'#ffe890',2,'28');
 R(X-56,-72,112,4,VE);R(X-56,-72,112,1,lt(VE,.3));for(let x=X-54;x<X+54;x+=6){R(x,-68,1,5,VE);EB(x-1,-64,3,3,VE)}
 F([-52,-20,18,49],a=>{R(X+a,-68,4,56,FE);R(X+a,-68,1,56,lt(FE,.35));R(X+a-1,-15,6,3,FE);tl(FE,1,X+a-6,-67,X+a+2,-58,X+a+9,-67)});
 Q(X-56,-12,112,12,'#7c88b4',NV);for(let y=-10,j=0;y<0;y+=5,j++)for(let x=X-56+(j%2)*7;x<X+56;x+=14)R(x,y,1,5,'#5c6898');copete(X-57,-12,114,2);
 R(X-46,-20,92,8,MD);R(X-46,-20,92,1,ML);
 cartel(NT('CORO','CHOIR','CORAL'),X,-86,RJ,CR);
 // el gato del tejado cree que también canta: lo dibuja vivo. Establo de bloques de nieve y ramas
 const E=276;halo(E,-24,50,'#ffc868',4,'14');R(E-44,-44,88,44,'#3c2c40');for(let i=0;i<88;i+=9)R(E-44+i,-44,1,44,'#543c4c');halo(E,-16,34,'#ffb050',3,'24');R(E-44,-6,88,6,'#c89850');N(40,i=>{const x=E-42+hs(i,2)*82;R(x,-7+hs(i,3)*5,4,1,i%2?'#e8c070':'#a87838')});
 F([-46,38],a=>N(6,j=>{const y=-8-j*8,q=j%2;Q(E+a-q,y,10+q,8,q?'#d4e2f8':NV,'#ffffff');R(E+a-q,y+7,10+q,1,N3);R(E+a+8,y,2,8,NS)}));
 tl(MO,4,E-54,-42,E,-68,E+54,-42);tl(MD,2,E-54,-44,E,-70,E+54,-44);N(11,i=>{const u=i/5-1,x=E+u*50,y=-68+abs(u)*24;L(x,y,x+(u<0?-5:5),y-7,VE);L(x,y,x+(u<0?2:-2),y-8,'#3e9068');});N(108,i=>{const x=E-54+i,y=-71+abs(i-54)*.49,h=4+1.4*sin(i*.35);R(x,y-h,1,h,i<62?NV:NS)});
 fig(E-17,-3,19,'#4a80d0',{m:'#4a80d0'});fig(E+16,-3,21,'#c87838',{});R(E+24,-24,1,21,MD);tl(MD,1,E+24,-24,E+27,-26,E+28,-22);R(E+13,-15,6,3,MD);
 R(E-7,-9,14,2,MD);L(E-6,-8,E+5,-2,MO,2);L(E+5,-8,E-6,-2,MO,2);R(E-6,-11,12,2,'#e8c070');EB(E-5,-14,10,5,CR);EB(E-5,-15,5,5,NV);P(E-3,-13,INK);halo(E-1,-12,13,'#fff0b0',2,'30');
 // el buey y el burro, solo cabezas y lomos de nieve asomando detrás
 EB(E-41,-22,16,12,NV);R(E-40,-26,2,5,MD);R(E-29,-26,2,5,MD);EB(E-39,-15,12,8,NS);P(E-37,-17,INK);P(E-31,-17,INK);P(E-35,-11,MO);P(E-32,-11,MO);EB(E+28,-24,10,12,NV);EB(E+27,-16,9,9,NS);R(E+29,-31,2,8,NV);R(E+34,-31,2,8,NS);P(E+30,-19,INK);P(E+34,-19,INK);
 L(E,-70,E,-84,MD,2);pg('#bfe8ff',E+1,-100,E+4,-91,E+13,-91,E+6,-86,E+8,-77,E+1,-82,E-6,-77,E-4,-86,E-11,-91,E-2,-91);pg('#ffffff',E+1,-96,E+3,-89,E+1,-85,E-1,-89);halo(E+1,-88,22,'#d8f4ff',3,'22');
 cartel(NT('PESEBRE','NATIVITY','PRESÉPIO'),E,-56,VE,CR);
 suelo(126,w,4,1);suelo(0,20,4);velo(w,'0c')},
vivo(w,t){const a=fl(t*2.2)%2;
 // dos filas que se turnan para cantar
 pon('cor'+a,70,-12,104,42,()=>{CA.forEach(([x,,c,p,h],i)=>{const o=(i+a)%2,X=x-70;per(X,-8,{t:c,p,g:h,br:[2,4,-1,4]});R(X+2,-23,2,o?3:1,'#7a2c38');R(X-3,-16,7,4,CR);R(X,-16,1,4,N3)});N(5,i=>{const o=(i+a+1)%2,X=-36+i*18;per(X,1,{t:[OR,RS,AZ,VE,RJ][i],p:SK[(i*2+1)%5],g:[RJ,VE,CR,OR,AZ][i],ni:1,br:[-2,5,2,5]});R(X+2,-10,2,o?3:1,'#7a2c38')})});
 pon('dir'+a,140,0,36,38,()=>{R(-6,-6,13,6,MD);R(-6,-6,13,1,ML);per(0,-6,{t:'#38405c',g:RJ,d:-1,pelo:NV,br:a?[-8,-5,6,-7]:[-7,3,6,1]});L(a?-11:-10,a?-24:-16,a?-15:-15,a?-31:-19,CR)});
 N(4,i=>{const u=(t*.4+i/4)%1,x=92+i*16+sin(u*8+i)*3,y=-72-u*42;g.globalAlpha=min(1,(1-u)*2);R(x,y,1,6,OR);EB(x-3,y+4,4,3,OR);R(x+1,y,3,1,OR);R(x+3,y+1,1,2,OR);g.globalAlpha=1});
 pon('gat'+a,40,-94,28,24,()=>{mi(0,0,{c:GA[1],s:1});if(a)R(1,-8,3,3,'#d06a6a')});
 // la nena que le pone el sombrero al último rey y el nene que hace otra bola
 fig2(t);pon('nen'+a,228,0,30,22,()=>{per(6,0,{t:OR,g:RJ,ni:1,d:-1,p:SK[2],br:[-6,1+a,-5,3-a]});EB(-13,-12,13,13,NV);R(-11+a*4,-9+a*3,3,1,NS);R(-5-a*3,-4,3,1,NS)})},
piezas:[{x:160,f:()=>S(58,54,()=>{ // fardos de heno para el pesebre
 const f=(x,y,w,h)=>{R(x,y,w,h,'#e8b448');N(w*h/16,i=>R(x+hs(i,w)*(w-6),y+3+hs(i,h)*(h-4),5,1,i%3?'#c08a30':'#ffe090'));R(x+w-3,y,3,h,'#b87c2c');F([.24,.72],u=>{R(x+w*u,y,2,h,'#d8404c')});R(x,y,w,3,'#ffd878');R(x,y,w,1,KR)};
 f(0,27,30,27);f(29,27,29,27);f(17,2,36,25);R(16,0,38,2,KR);R(16,2,38,2,'#ffd878');N(6,i=>L(3+i*9,27,1+i*10,23+i%2*2,'#ffe090'));EB(3,18,12,8,'#d8404c');EB(3,18,12,3,'#ff9080');R(6,16,6,2,'#8a2438')}),pl:[[0,57,27],[16,54,53]]}],
obst:[
 {b:'st',x:118,hb:[14,13],f:()=>S(17,17,()=>{ // balde con zanahorias: las narices de repuesto
  F([[3,0],[7,-2],[11,0]],([x,y])=>{R(x,y,2,3,'#48c060');pg('#ff8a28',x-1,y+3,x+4,y+3,x+2,y+10)});pg('#4a88e0',1,6,16,6,14,17,3,17);R(0,5,17,2,'#a8d0ff');R(3,10,2,6,'#a8d0ff');R(2,12,13,2,'#ffd050')})},
 {b:'wk',n:2,v:24,fps:6,x:200,hb:[16,14],f:i=>S(23,18,()=>{ // la oveja que se fue del pesebre
  F([8,16],x=>{R(x+(i?1:-1),13,2,5,'#6a4a58');R(x+(i?-2:2)+1,13,2,5,'#8a6474')});EB(5,2,17,13,'#fffaf0');N(6,k=>EB(5+k*2.6,k%2?1:3,6,6,'#ffffff'));N(5,k=>EB(8+k*2.6,9,4,4,'#d8d8f0'));EB(1,4,8,9,'#8a6474');EB(2,1,8,5,'#ffffff');R(8,6,3,2,'#6a4a58');R(3,7,2,2,'#ffffff');P(3,8,INK);P(1,10,INK);R(4,13,5,2,'#e83c48');EB(4,14,4,4,'#ffd050')})}]};
const fig2=t=>{const a=fl(t*1.6)%2;pon('rey'+a,318,0,26,34,()=>{fig(5,0,17,RJ,{co:OR});per(-6,0,{t:RS,g:AZ,ni:1,p:SK[1],br:[6,a?-3:-1,7,a?0:2]});R(0,a?-13:-11,3,2,'#ff8a30')})};

/* ---------- 3 · la pista: patines colgados, tres jueces muy serios y todo el pueblo dando vueltas ---------- */
const patin=(x,y,c)=>{R(x,y,4,6,c);R(x,y+4,7,3,c);R(x,y,4,1,CR);R(x-1,y+8,9,1,NS)};
const T3={w:330,
fondo(w){
 N(9,i=>{const x=74+i*31;pino(x,-48,40+hs(i,8)*38,{c:i%2?'#2c6458':'#285a5c',n:.6})});
 // pista: borde de nieve, baranda de atrás y hielo con marcas de cuchilla
 R(60,-54,w-66,12,NS);R(60,-56,w-66,3,NV);for(let x=62;x<w-8;x+=10){R(x,-53,2,11,MD)}R(60,-55,w-66,2,ML);R(60,-48,w-66,2,ML);
 R(60,-43,w-66,39,'#8ec8f0');R(60,-43,w-66,3,'#6aa4d8');R(60,-30,w-66,26,'#a4d6f6');R(60,-17,w-66,13,'#b8e4fa');N(44,i=>{const x=66+hs(i,1)*(w-108),y=-39+hs(i,2)*33;R(x,y,8+hs(i,3)*22,1,i%3?'#e4f6ff':'#6aa8dc')});N(5,i=>EB(96+i*44,-32+i%2*12,18,4,'#ffe8a058'));
 Q(58,-7,w-62,7,RJ,'#f08078');for(let x=58;x<w-4;x+=16)R(x,-6,8,6,CR);copete(58,-7,w-62,2);
 // mástil con guirnaldas
 const X=176;R(X-2,-128,5,102,FE);R(X-2,-128,2,102,lt(FE,.35));R(X-9,-31,19,5,NV);R(X-6,-34,13,4,FE);luces(X,-126,64,-64,9,10);luces(X,-126,w-8,-66,9,12);halo(X,-131,20,'#ffe890',3,'28');pg(OR,X,-143,X+3,-134,X+11,-134,X+5,-129,X+7,-121,X,-126,X-7,-121,X-5,-129,X-11,-134,X-3,-134);
 // puesto de patines
 R(4,-54,54,54,no(MD,.12));V(4,58,7,x=>R(x,-54,1,54,MO));R(9,-46,44,28,'#4a3450');R(9,-46,44,6,LZ);halo(31,-36,26,'#ffd070',3,'20');R(9,-30,44,1,ML);N(5,i=>patin(12+i*8,-41,CO[i]));N(2,i=>patin(12+i*32,-28,CO[i+3]));Q(2,-19,58,4,ML,KR);F([12,30,42],x=>{R(x,-13,9,10,no(MD,.35))});nieveT(2,-54,58,18,8);cartel(NT('PATINES','SKATES','PATINS'),31,-61,AZ,CR);F([4,54],x=>R(x,-52,4,52,MD));
 // estrado de los jueces
 R(222,-70,72,26,no(VE,.2));Q(218,-60,80,5,ML,KR);V(222,292,9,x=>R(x,-55,1,11,no(VE,.45)));F([224,290],x=>R(x,-98,2,38,MO));V(220,298,8,x=>pg(((x-220)/8)%2?CR:RJ,x,-100,x+8,-100,x+7,-92,x+1,-92));nieveT(222,-100,74,9,6);
 poste(76,-2,54,24);poste(w-10,-2,54,24);suelo(0,8,3);suelo(w-8,w,3);velo(w,'08')},
vivo(w,t){const a=fl(t*2)%2,b=fl(t*1.2)%3;
 // las notas: 10, 10 y el que nunca está conforme
 pon('jue'+b,258,-60,80,38,()=>{g.save();g.beginPath();g.rect(-40,-38,80,38);g.clip();[[-24,GA[2],AZ],[0,GA[0],RJ],[24,GA[1],VE]].forEach(([x,c,h],i)=>{const u=b===2?-22:b===i?-18:-13;mi(x-4,6,{c,t:h,g:h});if(b!==2&&b!==i)return;R(x+4,u-2,11,10,CR);R(x+4,u-2,11,1,'#ffffff');txt(i>1?'3':'10',x+9.5,u,i>1?RJ:VE,1,.5);R(x+9,u+8,1,6,ML)});g.restore()});
 // patinadores: de atrás hacia adelante
 const va=(k,u,v,o,m,f)=>{const q=t*v+u,s=cos(q)>0?1:-1,x=247+sin(q)*o;pon(k+s+a,x,m,40,34,()=>f(s,a));R(x-8,m-1,6,1,'#6aa8dc')};
 va('pa',0,.9,50,-25,(s,a)=>{per(0,-2,{t:RJ,g:VE,u:CR,d:s,br:[-8,a?0:-2,8,a?-2:0]});R(-4,-1,10,1,NS)});
 va('pb',2.2,1.1,46,-17,(s,a)=>{perro(0,-2,{t:AZ,g:RJ,d:s,br:[-9,a?4:8,9,a?8:4]});R(-6,-1,13,1,NS)});
 va('pc',4.1,1.3,42,-8,(s,a)=>{per(-5*s,-2,{t:OR,g:RJ,ni:1,d:s,p:SK[2],br:[s*5,2,s*6,2]});per(6*s,-2,{t:LI,g:OR,d:s,p:SK[4],largo:1,pelo:MO,br:[-s*6,5,s*7,a?-3:1]});R(-9,-1,20,1,NS)});
 pon('alq'+a,31,-19,30,24,()=>{g.save();g.beginPath();g.rect(-15,-24,30,24);g.clip();per(0,5,{t:VE,g:RJ,p:SK[3],a:CR,br:[-6,a?1:4,6,a?4:0]});g.restore();patin(a?-10:-9,a?-14:-10,RJ)});
 // los que recién empiezan: abrazado al poste, sentado de golpe
 pon('pos'+a,185,-27,24,26,()=>{per(a,0,{t:RS,g:AZ,ni:1,d:-1,p:SK[0],br:[-6,2,-6,5]})})},
piezas:[{x:104,f:()=>S(62,54,()=>{ // el carro que alisa el hielo: tanque de agua, cepillo y asiento
 for(const x of [6,40]){EB(x,40,14,14,INK);EB(x+2,42,10,10,'#ffb840');EB(x+5,45,4,4,KR)}R(2,29,58,14,'#e8484c');R(2,29,58,2,'#ff9a88');R(2,40,58,3,'#98243c');R(0,26,62,4,'#ffb84a');R(0,26,62,1,KR);R(8,33,26,5,KR);N(4,i=>pg('#3a90d0',10+i*6,34,13+i*6,34,11+i*6,37));N(5,i=>R(54+i*2,43,1,8,'#ffe090'));R(53,41,10,3,'#4a88d0');EB(40,32,8,8,'#ffe890');
 R(24,3,32,23,'#3a98c8');R(24,3,4,23,'#90dcf8');R(51,3,5,23,'#20608c');F([9,19],y=>R(24,y,32,2,'#20608c'));pg('#ffffff',40,10,44,15,40,19,36,15);R(22,0,36,4,'#ffb84a');R(22,0,36,1,KR);
 R(6,17,14,9,'#38a870');R(6,17,14,2,'#90e0a8');R(5,9,3,17,'#38a870')}),pl:[[0,61,26],[22,58,52]]}],
obst:[
 {b:'st',x:92,hb:[17,12],f:()=>S(21,14,()=>{ // un par de patines atados por los cordones
  F([[0,'#ff5a70'],[10,'#ff5a70']],([x,c])=>{R(x+1,0,6,9,c);R(x+1,6,10,4,c);R(x+1,0,6,2,KR);R(x+4,3,3,1,'#ffffff');R(x+4,5,3,1,'#ffffff');R(x+2,10,2,2,'#8a94b8');R(x+8,10,2,2,'#8a94b8');R(x,12,11,2,'#e0f0ff')});tl('#ffe060',1,6,1,10,-1,16,1)})},
 {b:'wk',n:2,v:38,fps:5,x:240,hb:[18,11],f:i=>S(23,15,()=>{ // ratón que baja en una bandeja
  R(1,12,21,2,'#ffc840');R(0,10,2,3,'#ffc840');R(21,10,2,3,'#ffc840');R(1,12,21,1,'#fff0a0');EB(9,5,11,8,'#c8c4e8');tl('#ff90a8',1,19,10,22,7-i,22,4-i);EB(4,2,9,8,'#c8c4e8');EB(9,-1,6,6,'#c8c4e8');EB(10,0,4,4,'#ff90a8');P(6,5,INK);P(4,7,'#ff5a78');R(8,9,3,2,'#e83c58');tl('#e83c58',2,10,9,15,7+i*2,19,5+i*2);L(6,9,i?2:4,6,'#c8c4e8',2)})}]};

calleSecreta(30,{pozo:['hole','#101a3c'],tramos:[T1,T2,T3],
 cruce:{t:'fija',n:2,f:w=>S(w,24,()=>{ // trineo de carga: cajón colorado sobre patines dorados, con cascabeles
  const p=w>50?4:2;tl('#ffc84a',2,1,13,4,21,w-7,21,w-2,16,w-2,12);N(p,i=>R(8+i*(w-18)/(p-1),15,2,6,'#c88a2c'));
  pg('#d8404a',1,5,w-1,5,w-5,15,5,15);R(5,13,w-10,2,'#8a2438');R(3,7,w-6,1,'#ff9080');N(fl((w-10)/9),i=>{const x=7+i*9;EB(x,8,5,5,'#ffc84a');P(x+2,11,INK)});
  R(0,0,w,5,'#c8804a');R(0,0,w,1,CREAM);R(0,1,w,1,'#f0b878');R(0,4,w,1,'#7a4630');for(let x=8;x<w-2;x+=9)R(x,2,1,2,'#7a4630')})}});
}


delete TRE.U; // herramientas de dibujo que ya usó la calle
camino(30, { st: 'trenRegalos', say: ['EL TREN DE LOS REGALOS', 'THE GIFT TRAIN', 'O TREM DOS PRESENTES'], cartel: [['EL TREN', 'THE TRAIN', 'O TREM'], '#24604a', '#ffce6a', '#c83a40'], base: '#16244c', bajo: '#2a4478',
  salida: () => RK.salida({ wall: '#c87860', line: '#9a5a54', cap: '#eef4ff', capS: '#b8cce8', frame: '#fff0d0', door: '#2f7a58', plain: 1 }),
  p: .92, max: 4, secs: 30, aire: .9, inicio: 'locomotora', final: 'llegada', mazo: ['juguetes', 'cocina', 'correo', 'pinos', 'envoltorio', 'carbon'], foto: ['cocina', 30], ...TRE });
TH[30].tabla = ['#b47c54', '#fff0d0', '#5c3c38']; // las tablas flojas son del piso del vagón

