'use strict';
/* ============ Islas Resorte: los talleres del viento. Dibujos en ISL.esc.<id>, la calle y el alta al final (motor: 99-caminos y 99-mecanicas) ============ */
const ISL = { esc: {} };

/* ============ Islas Resorte, camino «Los talleres del viento»: muelle (inicio), barriletes, molino y correo ============ */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+2.3)*43758.5453;return q-fl(q)},rz=Math.sqrt;
const pon=(k,x,y,w,h,f)=>g.drawImage(memo('a'+k,()=>draw(w,h,()=>{g.translate(w>>1,h);f()})),rd(x)-(w>>1),rd(y)-h); // pose horneada: x al centro, y al pie
const NT=(e,n,p)=>words280(e,n,p);
const PA='#7ac06a',TI='#b0785a',RO='#e8604c',CR='#fff0d0',MA='#a8764a',MO='#7c5642',NU='#ffffff',NV='#dcecf4',AZ='#3a7ac0',AM='#f4c04e',VE='#4aa890',SO='#c09a60',PI_='#b8b0b8',CE='#8ccce8';
const no=(c,k=.3)=>mix(c,'#4a4a80',k),aire=(c,k=.4)=>mix(c,'#c4e4f0',k); // sombra azulada y distancia
const bruma=(w,k='24')=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';R(-30,-260,w+60,420,'#d4ecf4'+k);g.globalCompositeOperation=q}; // el aire de la mañana sobre el decorado
const velo=(x,y,w,h)=>{for(let i=0;i<4;i++)R(x-6+i*3,y-6+i*3,w+12-i*6,h+6-i*3,'#e4f4f820')}; // aire detrás de las piezas
/* ---------- madera, tela y sogas ---------- */
const tabla=(x,y,w,h=4,c=MA)=>{R(x,y,w,h,c);R(x,y,w,1,lt(c,.38));if(h>2)R(x,y+h-1,w,1,no(c,.4));if(h>3)for(let i=5;i<w-7;i+=15)R(x+i+hs(i,y)*6,y+2,5,1,no(c,.18))};
const poste=(x,y0,y1,w=4,c=MA)=>{R(x,y0,w,y1-y0,c);R(x,y0,1,y1-y0,lt(c,.35));if(w>2)R(x+w-1,y0,1,y1-y0,no(c,.38));for(let y=y0+6;y<y1-4;y+=13)R(x+1,y+hs(y,x)*5,1,4,no(c,.2))};
const pared=(x,y,w,h,c,s=6)=>{R(x,y,w,h,c);for(let i=0;i<w;i+=s){const n=min(s,w-i);if(hs(i,y)>.6)R(x+i,y,n,h,lt(c,.1));R(x+i,y,1,h,no(c,.2));for(let j=0;j<2;j++)R(x+i+2,y+hs(i,j)*h*.8+2,1,min(5,h/4),no(c,.13))}}; // tablas paradas
const soga=(x0,y0,x1,y1,b=6,c=SO,k=1)=>{const l=[];for(let i=0;i<=10;i++){const u=i/10;l.push([x0+(x1-x0)*u,y0+(y1-y0)*u+b*4*u*(1-u)])}TL(l,c,k)};
const bandas=(x0,y0,x1,y1,b,cs)=>{soga(x0,y0,x1,y1,b);const n=fl(abs(x1-x0)/8);for(let i=1;i<n;i++){const u=i/n,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u+b*4*u*(1-u),c=cs[i%cs.length];pg(c,x-3,y+1,x+3,y+1,x+(i%2),y+7);R(x-2,y+1,2,2,lt(c,.35))}};
const estaca=(x,y)=>{R(x-1,y-5,3,5,MO);R(x-2,y-6,5,2,lt(MA,.2));R(x-2,y-3,5,1,SO)};
const nudo=(x,y,c=SO)=>{R(x-1,y-1,3,3,c);P(x,y,no(c,.4))};
const cartel=(s,x,y,c=CR,f='#a8483e',k=1,m=MA)=>{const w=tw(s,k)+10,a=rd(x-w/2),h=5*k+7;R(a-2,y-2,w+4,h+4,no(m,.25));R(a-2,y-2,w+4,1,lt(m,.4));R(a,y,w,h,c);R(a,y+h-1,w,1,no(c,.2));txt(s,x,y+(k>1?3:4)-(k>1?0:0),f,k,.5)};
const bolsa=(x,y,w=11,h=9,c='#e0c8a0')=>{EB(x-w/2,y-h,w,h,c);R(x-w/2+1,y-4,w-2,4,c);R(x-w/2+1,y-1,w-2,1,no(c,.3));EB(x-w/2+1,y-h+1,w*.5,h*.45,lt(c,.4));R(x-1,y-h-2,3,3,c);R(x-1,y-h,3,1,RO)};
const faja=(x,y,w,h,cs,s=6,fl_=3)=>{for(let i=0;i<w;i+=s){const c=cs[(i/s)%cs.length|0],n=min(s,w-i);R(x+i,y,n,h,c);R(x+i,y,n,1,lt(c,.4));R(x+i,y+h-3,n,3,no(c,.14));R(x+i+1,y+h,n-2,fl_-1,no(c,.08));if(fl_>2)R(x+i+2,y+h+fl_-1,max(1,n-4),1,no(c,.16))}}; // toldo a rayas
const maceta=(x,y,c=RO,f=[RO,AM,CR])=>{EB(x-6,y-14,12,9,'#5aa05e');EB(x-4,y-15,7,5,'#8acc70');for(let i=0;i<5;i++)R(x-5+hs(i,x)*9,y-14+hs(i,x+2)*6,2,2,f[i%f.length]);pg(no(c,.1),x-4,y-6,x+5,y-6,x+3,y,x-2,y);R(x-5,y-7,11,2,lt(c,.15))};
const mata=(x,y,r=8,c=PA)=>{EB(x-r,y-r,r*2,r+2,no(c,.18));EB(x-r+1,y-r-1,r*1.4,r,c);EB(x-r+3,y-r,r*.8,r*.5,lt(c,.3));R(x-r+1,y-2,r*2-2,2,no(c,.25))};
/* ---------- la gente del archipiélago: gorro de vuelo, bufanda y soga a la cintura ---------- */
// p piel, t ropa, b pantalón, v pollera, a delantal, g gorro (1: sin gorro), pelo, largo, an antiparras, f bufanda, br brazos (mano respecto del hombro), sit sentada, d hacia dónde mira
const gente=(x,y,o={})=>{const d=o.d||1,p=o.p||SKINS[0],t=o.t||AZ,b=o.b||'#5a5a80',h=o.sit?17:21,T=y-h,q=o.pelo||'#6a4438',B=o.br||[[-2,6],[2,6]],m=d>0?0:1;
 if(o.sit){R(x-(d>0?2:6),y-5,9,3,o.v||b);R(x+d*5-(d>0?1:1),y-4,2,4,b);R(x+d*5-1,y-1,3,1,MO)}
 else if(o.v){pg(o.v,x-3,T+12,x+4,T+12,x+6,y-2,x-5,y-2);R(x-5+m*8,y-6,3,4,no(o.v,.18));R(x-2,y-2,2,2,p);R(x+2,y-2,2,2,p)}
 else{R(x-3,y-7,3,7,no(b,.18));R(x+1,y-7,3,7,b);R(x-3,y-1,3,1,MO);R(x+1,y-1,3+(d>0?1:0),1,MO)}
 R(x-3,T+7,7,8,t);R(x-3+m*5,T+7,2,8,no(t,.2));R(x-3+(1-m)*5,T+8,1,5,lt(t,.25));R(x-3,T+13,7,1,SO);if(o.a){R(x-2+d,T+9,5,8,o.a);R(x-2+d,T+9,5,1,lt(o.a,.4))}
 if(o.largo){R(x-4+m*7,T+2,2,9,q)}EB(x-3,T,7,8,p);R(x-3,T,7,2,q);R(x-3+m*6,T,1,5,q);
 P(x+(d>0?1:-1),T+4,INK);P(x+(d>0?3:-3),T+4,INK);P(x+d*2,T+6,no(p,.35));if(o.bar)R(x+(d>0?0:-3),T+5,4,3,o.bar);
 if(o.g!==1){const c=o.g||MO;R(x-3,T-1,7,3,c);R(x-2,T-2,5,1,c);R(x-3+m*5,T+2,2,4,c);R(x-2,T-1,4,1,lt(c,.35));if(o.an){R(x-3,T+1,7,2,no(c,.4));R(x+(d>0?0:-3),T+1,2,2,CE);R(x+(d>0?3:0),T+1,1,2,CE)}}
 if(o.f){R(x-3,T+7,7,2,o.f);R(x-3,T+7,7,1,lt(o.f,.3));if(!o.ff){R(x-d*5,T+8,3,2,o.f);R(x-d*7,T+7,2,2,no(o.f,.15))}}
 B.forEach((e,i)=>{const a=x+(i?3:-3),c=i?lt(t,.12):no(t,.12);L(a,T+8,a+e[0],T+8+e[1],c,2);R(a+e[0],T+8+e[1],2,2,p)})};
// michi vecino: 20 px parado, 16 sentado
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||'#e8a05a',cl=lt(c,.5),co=no(c,.32),h=o.sit?16:20,T=y-h;tl(co,2,x-d*4,y-3,x-d*8,y-4,x-d*9,y-9,x-d*7,y-12);
 if(o.sit){EB(x-5,y-9,11,9,c);R(x-3,y-2,3,2,cl);R(x+2,y-2,3,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,3+(d>0),1,cl)}
 R(x-4,T+9,9,h-13,o.t||c);if(!o.t)EB(x-2,T+10,6,6,cl);pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a8a0');P(x+5,T,'#f0a8a0');EB(x-6,T,13,10,c);R(x-1,T,1,3,co);R(x+1,T,1,3,co);
 const e=x+d*2;EB(e-3,T+5,7,4,cl);if(o.z){R(e-4,T+4,3,1,INK);R(e+2,T+4,3,1,INK)}else{R(e-3,T+3,1,2,INK);R(e+3,T+3,1,2,INK)}P(e,T+5,'#d06a6a');if(o.f){R(x-4,T+9,9,2,o.f);R(x-d*6,T+10,3,2,o.f)}
 (o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?o.t||c:no(o.t||c,.2),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const oveja=(x,y,o={})=>{const d=o.d||1,c='#f4ece0';for(const a of [-5,-2,2,5])R(x+a,y-4,2,4,a%2?'#6a5a68':'#544858');for(const [a,b,r] of [[-6,-6,8],[-1,-8,9],[4,-6,8],[-2,-5,8]])EB(x+a-r/2,y+b-r/2+1,r,r-1,no(c,.12));for(const [a,b,r] of [[-6,-8,7],[-1,-10,8],[4,-8,7]])EB(x+a-r/2,y+b-r/2+1,r,r-1,c);EB(x+d*8-3,y-13,7,8,'#6a5a68');EB(x+d*7-3,y-15,7,5,c);R(x+d*4,y-11,3,2,'#544858');P(x+d*9,y-10,CR);if(o.f)R(x+d*6-2,y-6,5,2,o.f)};
const ganso=(x,y,d=1,c='#f2f0ea')=>{EB(x-6,y-9,12,8,c);EB(x-5,y-7,9,5,no(c,.14));pg(c,x-d*4,y-8,x-d*10,y-9,x-d*5,y-4);R(x+(d>0?3:-5),y-14,3,8,c);EB(x+(d>0?3:-7),y-17,5,5,c);R(x+(d>0?8:-9),y-15,3,2,'#f0a040');P(x+d*5,y-15,INK);R(x-2,y-2,1,2,'#f0a040');R(x+2,y-2,1,2,'#f0a040')};
const pajaro=(x,y,d=1,c='#e8f0f4')=>{EB(x-4,y-5,8,5,c);EB(x+(d>0?1:-5),y-8,5,5,c);R(x+d*6-(d<0?1:0),y-6,2,1,AM);P(x+d*3,y-6,INK);pg(no(c,.25),x-d*1,y-4,x-d*7,y-5,x-d*2,y-1);R(x-1,y,1,1,AM);R(x+1,y,1,1,AM)};
const dormido=(x,y,c)=>{EB(x-8,y-7,16,7,c);tl(no(c,.3),2,x+7,y-3,x+3,y-1,x-2,y-1);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-4,y-4,2,1,INK);P(x-6,y-3,'#d06a6a');for(const a of [0,3,6])R(x+a,y-7,1,2,no(c,.3))};
// barrilete rombo con marco de caña
const rombo=(x,y,a,b,c,e,k=.38)=>{const q=[[x,y-b*k],[x+a/2,y],[x,y+b*(1-k)],[x-a/2,y]];PG(q,c);PG([q[0],q[1],[x,y]],e);PG([q[2],q[3],[x,y]],e);PG([q[0],[x,y],q[3]],lt(c,.3));L(x,y-b*k,x,y+b*(1-k)-1,no(MA,.1));L(x-a/2,y,x+a/2-1,y,no(MA,.1))};
/* ---------- el piso: islas que flotan. La roca se afina en los bordes y abajo se ve el cielo ---------- */
const cantos={pasto(a,b){for(let x=a;x<b;x++){const n=7+fl(hs(x>>1,5)*5)+(hs(x,6)>.93?4:0);R(x,0,1,n,x%3?PA:lt(PA,.1));R(x,n-2,1,2,no(PA,.24));if(hs(x,9)>.86)P(x,4+x%3,lt(PA,.45))}R(a,0,b-a,1,'#f2fbc4');R(a,1,b-a,1,'#c6ea8e');R(a,2,b-a,1,'#9ad878')},
 losa(a,b,c='#d8ccc4'){R(a,0,b-a,13,no(c,.3));for(let x=a,i=0;x<b;i++){const n=min(b-x,16+fl(hs(i,a)*13));R(x,3,n-1,8,hs(i,3)>.55?lt(c,.12):hs(i,4)<.3?no(c,.1):c);R(x+1,3,n-3,1,lt(c,.4));if(i%3===1)R(x+4,7,6,1,no(c,.2));x+=n}R(a,0,b-a,1,'#fffbee');R(a,1,b-a,2,mix(c,'#fff6e0',.6));R(a,11,b-a,2,no(c,.45))},
 tabla(a,b,c='#c89460'){R(a,0,b-a,9,no(c,.35));for(let x=a,i=0;x<b;x+=9,i++){const n=min(8,b-x);R(x,3,n,5,i%3?c:lt(c,.12));P(x+1,5,no(c,.5));R(x,7,n,1,no(c,.25))}R(a,0,b-a,1,'#fff4d8');R(a,1,b-a,2,lt(c,.5));R(a,9,b-a,1,no(c,.6))}};
const roca=(a,b,h,o={})=>{const s=o.s||1,f=o.f||(()=>64),TR=['#c08a64',TI,'#9c6a5a'],RC=['#a08490','#8c7a92','#7c7a9c'];
 const hondo=x=>{const e=min(x-a+(o.ia||0),b-1-x+(o.ib||0)),i=fl((x+s*7)/21),u=((x+s*7)/21)%1;return 20+min(1,rz(max(0,e)/52))*(f(x)-20)+hs(i,s)*17*(1-abs(u*2-1))-hs(x>>1,s+4)*2};
 for(let x=a;x<b;x++){const d=min(h,hondo(x));for(let y=3;y<d;y++){const v=y+sin(x*.045+s)*4+sin(x*.16)*1.3;let c;if(v<25){const j=fl(v/5);c=TR[fl(hs(j,s)*3)];if(hs(x>>1,y>>1)>.93)c=lt(c,.22);else if(hs((x+j*3)>>2,y)>.9)c=no(c,.14)}
  else{const j=fl(v/9),X=x+hs(j,s)*31,i=fl(X/14),q=hs(i,j+s*9),vy=v-j*9,vx=X-i*14;c=RC[min(2,fl((v-25)/22))];c=q>.66?lt(c,.13):q<.3?no(c,.14):c;if(vy<1.2||vx<1)c=no(c,.24);else if(vy<2.6)c=lt(c,.2)}
  if(v>=25&&v<26.4)c=no(TI,.4);const m=d-y;if(m<4)c=mix(c,'#d4e8f4',.38);else if(x-a<4&&a===0)c=lt(c,.1);P(x,y,y>40?mix(c,'#c4e4f0',min(.34,(y-40)/150)):c)}}
 for(let i=0;i<(b-a)/19;i++){const x=a+8+hs(i,s+20)*(b-a-16),y=hondo(x)-3,l=6+hs(i,s+21)*15;tl(i%2?'#9a7a6a':'#8aa86a',1,x,y,x+2,y+l*.5,x-1,y+l)} // raíces y yuyos que cuelgan
 for(let i=0;i<(b-a)/34;i++){const x=a+14+hs(i,s+30)*(b-a-30),y=12+hs(i,s+31)*8,r=4+hs(i,s+32)*4;if(y+r>hondo(x)-6)continue;EB(x,y,r+3,r,'#8c7480');EB(x+1,y,r,r-2,'#b8a4a8')}return hondo};
const madriguera=(x,y,w,h,fn,l='#ffe0a0')=>{g.drawImage(draw(w+4,h+2,()=>EB(0,0,w+4,h*2,no(MO,.1))),x-2,y-2);R(x-2,y+h-1,w+4,3,MA);R(x-2,y+h-1,w+4,1,lt(MA,.4));const q=draw(w,h,()=>{EB(0,0,w,h*2,'#4e4a6c');EB(w*.15,h*.25,w*.7,h*1.6,l+'2c');EB(w*.3,h*.45,w*.4,h*1.2,l+'30');g.translate(w>>1,h);fn()});g.drawImage(q,rd(x),rd(y))};
const piedra=(x,y,w=16,s=1)=>{const k=w/2;pg('#8c7a92',x-k,y,x+k,y,x+k-2,y+6,x+2+s,y+w*.8,x-3,y+w*.55,x-k+1,y+5);pg('#b4a2b4',x-k,y,x+k*.4,y,x-1,y+w*.42,x-k+1,y+5);R(x-k,y-1,w,3,PA);R(x-k,y-1,w,1,lt(PA,.45));L(x+1,y+w*.7,x+s*2,y+w*.7+5,'#8aa86a')}; // piedra que flota
// la lona elástica: tela cosida con soga a un aro de madera, sostenida por dos piedras que flotan
const lona=(w,a,b)=>S(w,30,()=>{const m=w/2; // resortes a la vista, piedra que flota y flechas para arriba
 for(const x of [rd(w*.2),rd(w*.8)-5,rd(m)-3])for(let i=0;i<4;i++){R(x,9+i*3,6,1,'#f4f6ff');R(x+(i%2?3:0),10+i*3,3,1,'#8a9ac8');R(x+(i%2?0:3),11+i*3,3,1,'#c4d0ec')}
 pg('#8a7898',w*.12,21,w*.88,21,w*.74,26,w*.56,30,w*.4,30,w*.24,26);pg('#6a5a80',w*.5,24,w*.86,22,w*.72,26,w*.56,30,w*.46,30);R(w*.2,23,w*.24,1,'#c0aec4');R(w*.1,19,w*.8,3,'#6cc060');R(w*.1,19,w*.8,1,'#c6ea8e');
 for(let i=0;i<w;i++){const u=i/(w-1),d=2+8*sin(PI*u),c=fl(u*8)%2?a:b;R(i,1,1,d,c);R(i,d-1,1,2,dk(c,.22))}for(const x of [w*.25,m,w*.75])pg('#ffcf42',x-3,6,x,3,x+3,6,x+3,8,x,5,x-3,8);
 R(0,1,3,6,'#e09a4c');R(w-3,1,3,6,'#e09a4c');R(0,6,3,1,'#8a5030');R(w-3,6,3,1,'#8a5030');R(0,0,w,1,CREAM);R(0,1,w,1,'#ffffff')});
// el atardecer tiñe también estas islas (la función está en b.js, junto con la luz de lejos)
const luz=id=>{const e=ISL.esc[id],v=e.vivo;e.vivo=(w,t)=>{if(ISL.tinte)ISL.tinte(id,w);v(w,t)}};
/* ---------- muelle: la estación de globos. Se pesa a los pasajeros, se atan los bultos y sale el de las diez ---------- */
const globo=(r,cs)=>{ // globo de r de radio; y = 0 es la boca
 const A=r*2.05,an=v=>v<.52?rz(max(0,1-((.52-v)/.52)**2)):1-.8*((v-.52)/.48)**1.7;
 for(let j=0;j<A;j++){const v=j/A,k=r*an(v),y=j-A;for(let x=-rd(k);x<k;x++){const a=Math.asin(clamp(x/k,-1,1))/PI+.5,i=min(7,fl(a*8)),l=a<.2?.16:a<.45?.06:0,s=a>.72?(a-.72)*.9:0;let c=cs[i%cs.length];if(v>.56&&v<.66)c=(i+fl(a*32))%2?AM:CR;else if(abs(v-.54)<.012||abs(v-.67)<.012)c=no(cs[0],.3);if(abs(a*8-rd(a*8))<.045)c=no(c,.16);c=l?lt(c,l):s?no(c,s):c;P(x,y,v>.9?no(c,.14):c)}}
 R(-r*.2,-2,r*.4,3,no(cs[0],.35))};
const cesta=(w,h)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)P(i-(w>>1),j-h,(fl(i/3)+fl(j/2))%2?'#c08a4e':'#a87040');R(-(w>>1)-1,-h-1,w+2,3,'#8a5636');R(-(w>>1)-1,-h-1,w+2,1,'#e0b078');R(-(w>>1),-2,w,2,'#8a5636')};
ISL.esc.muelle={w:430,perfil:[[146,-22,40,4]],
fondo(w){const Y=22;
 // la estación: paredes de tabla, ventanilla, y de techo una vela tensada con sogas
 pared(20,-54,92,54,'#e8d4b8',7);R(20,-3,92,3,no(MA,.2));for(const x of [18,64,110])poste(x,-58,0,5);
 pg(no(RO,.12),8,-52,20,-70,62,-96,66,-96,108,-70,122,-52);for(let i=0;i<5;i++){const a=8+i*23,q=i/5,b=(i+1)/5;pg(i%2?CR:lt(RO,.06),a,-52,a+23,-52,20+88*b,-70,20+88*q,-70);pg(i%2?no(CR,.06):RO,20+88*q,-70,20+88*b,-70,62+4*b,-97,62+4*q,-97)}
 for(let i=0;i<10;i++)EB(8+i*11.5,-54,11,6,(i>>1)%2?no(CR,.08):no(RO,.1));L(10,-54,2,-6,SO);estaca(3,0);L(121,-54,130,-6,SO);estaca(131,0);
 poste(62,-134,-94,3);tabla(52,-122,23,2);L(52,-121,62,-134,SO);L(74,-121,64,-134,SO);
 cartel(NT('EMBARQUE','BOARDING','EMBARQUE'),64,-70);
 // ventanilla con el vendedor, reloj de sol y pizarra de salidas
 R(26,-45,28,24,no(MA,.3));R(28,-43,24,20,'#5c6890');gente(39,-16,{t:VE,g:1,pelo:'#e0d8d0',an:0,bar:'#e8e0d8',br:[[-3,2],[5,3]]});pared(26,-22,28,20,'#c89464',5);tabla(24,-24,32,3);R(45,-28,6,4,CR);R(30,-27,5,3,AM);faja(25,-49,30,6,[AZ,CR],5,2);
 R(70,-48,37,29,no(MA,.2));R(71,-47,35,27,'#3c5a62');[[NT('MOLINO','MILL','MOINHO'),PA],[NT('CORREO','MAIL','CORREIO'),AM],[NT('FARO','BEACON','FAROL'),RO]].forEach(([s,c],i)=>{R(73,-45+i*8,3,5,c);txt(s,78,-45+i*8,CR)});for(let i=0;i<4;i++)R(73+i*8,-22,5,1,'#8ab0a8');
 tabla(70,-9,36,3,'#c89464');for(const x of [73,101])poste(x,-6,0,3);
 oveja(80,-9,{f:RO});R(94,-17,10,8,AZ);R(94,-17,10,1,lt(AZ,.4));R(97,-19,4,2,MO);R(98,-17,2,8,SO); // sala de espera
 // la cola, con todo atado
 gente(123,0,{v:'#c86a8a',t:'#e8a0a8',p:SKINS[1],largo:1,f:AM,g:'#8a5a6a',br:[[-2,6],[4,6]]});R(127,-5,8,5,'#d89a4a');R(129,-7,4,2,MO);R(130,-5,1,5,CR);gente(142,0,{t:AM,b:AZ,p:SKINS[3],pelo:INK,g:RO,an:1,br:[[-2,6],[2,6]]});
 // baranda del muelle, con salvavidas y el poste de amarre
 for(let x=196;x<w;x+=28){poste(x,Y-16,Y,4);R(x-1,Y-18,6,3,lt(MA,.25))}for(let x=196;x<w-20;x+=28)soga(x+4,Y-13,x+28,Y-13,3);
 mata(178,Y,6);maceta(186,Y,AZ);
 poste(306,Y-42,Y,4);tabla(289,Y-39,37,10,CR);R(289,Y-30,37,1,no(CR,.3));txt(NT('SALE 10','AT 10','SAI 10'),308,Y-36,'#a8483e',1,.5);
 // bolsas de lastre, sogas en rollo y el inflador
 for(const [x,y] of [[322,0],[333,0],[327,-8]])bolsa(x,Y+y,11,9);for(let i=0;i<3;i++){EB(400-i,Y-4-i*3,17,5,no(SO,.25));EB(401-i,Y-4-i*3,14,3,SO)}
 // borde: grúa de carga con su bulto
 poste(w-12,Y-92,Y,7,MA);L(w-10,Y-86,w-34,Y-96,MA,3);L(w-9,Y-66,w-24,Y-90,MO,2);R(w-14,Y-94,11,3,MO);R(w-15,Y-4,14,4,MO);EB(w-38,Y-99,7,7,AM);EB(w-36,Y-97,3,3,MO);
 poste(0,-62,0,6);R(-1,-64,8,3,MO);bandas(4,-60,60,-116,9,[RO,CR,AZ,AM]);bandas(66,-116,136,-34,10,[VE,CR,RO,AM]);poste(136,-36,0,3);
 bruma(w);velo(206,Y-60,92,60)},
piso(w,h){const fin=182;roca(0,fin,h,{s:3,ib:-6,f:x=>74+14*sin(x*.05)});cantos.losa(0,fin);
 // casita del guardamuelle en la roca
 madriguera(52,22,62,24,()=>{R(-22,-5,20,2,RO);R(-23,-3,22,3,MA);dormido(-10,-5,'#b0a8c0');R(6,-12,18,2,MA);R(9,-18,4,6,AM);R(15,-16,3,4,CE);R(20,-17,3,5,RO);gente(16,0,{t:VE,sit:1,d:-1,g:1,bar:'#f0e8e0'})});
 // pilotes, riostras y el vacío debajo del muelle
 for(let x=196;x<w-8;x+=58){R(x,8,6,46+hs(x)*14,no(MA,.24));R(x,8,2,46,no(MA,.05));R(x-1,24,8,3,no(MA,.45));piedra(x+3,52+hs(x)*14,24,x%3-1)}for(let x=196;x<w-60;x+=58){L(x+4,28,x+56,11,no(MA,.34),2);L(x+4,11,x+56,28,no(MA,.42),2)}R(fin-4,26,w-fin,3,no(MA,.3));R(fin-4,26,w-fin,1,MA);
 cantos.tabla(fin,w);
 // abajo del muelle: siesta en hamaca, un pescador de nubes y ropa de trabajo
 soga(258,33,310,33,10,CR,3);soga(258,33,310,33,8,RO,1);EB(271,33,26,9,AZ);EB(266,31,8,8,SKINS[1]);R(265,30,8,3,MO);R(290,37,8,3,'#5a5a80');
 tabla(330,46,30,3);for(const x of [332,356])L(x,46,x,29,SO);michi(344,46,{c:'#8a86a0',sit:1,f:AM,br:[[-5,9],[7,8]]});L(350,38,388,30,MO);L(388,30,388,68,no(SO,.35));pg(MO,385,68,391,68,391,73,397,73,397,76,385,76);
 for(const [x,c] of [[214,RO],[228,CR],[240,AZ]]){L(x+4,29,x+4,32,SO);R(x,32,9,9,no(c,.14));R(x,32,9,1,lt(c,.3))}},
vivo(w,t){const Y=22,b=rd(sin(t*1.1)*1.6);
 // el globo de las diez, tirando de las sogas
 L(326,Y-3,331,Y-18+b,SO);L(374,Y-3,369,Y-18+b,SO);
 pon('glo',350,Y+b-4,100,150,()=>{g.translate(0,-38);globo(45,['#e8705c','#fbe8c8']);g.translate(0,38);for(const x of [-17,-8,8,17])L(x*.55,-37,x,-17,SO);R(-6,-31,12,2,MO);R(-3,-34,6,4,PI_);pg(AM,-2,-34,3,-34,0,-41);R(-1,-37,2,3,CR);
  gente(-9,-6,{t:AZ,g:MO,an:1,f:RO,br:[[-6,-6],[3,3]]});gente(9,-6,{t:AM,p:SKINS[3],pelo:'#3a2a30',largo:1,g:CR,d:-1,br:[[-2,4],[5,-7]]});ganso(1,-9,1);cesta(38,15);for(const x of [-15,-5,6,15])bolsa(x,2,7,7);R(-9,-12,18,7,CR);txt('10',0,-11,RO,1,.5)});
 const f=fl(t*4)%3;if(f===1)pon('fue',350,Y+b-39,12,16,()=>{pg(AM,-4,0,4,0,1,-13);pg(CR,-2,0,2,0,0,-7)});
 // manga de viento
 const m=fl(t*3)%2;pon('man'+m,80,-124,36,20,()=>{for(let i=0;i<5;i++){const c=i%2?CR:RO,a=8-i,y=-13+(m?[0,1,1,2,4]:[0,0,2,3,3])[i];R(-15+i*6,y-a/2,6,a,c);R(-15+i*6,y-a/2,6,1,lt(c,.4))}R(-17,-18,2,10,MO)});
 // el marinero afloja la soga; el que carga la grúa saluda
 const a=fl(t*1.7)%2;pon('mar'+a,322,Y,30,26,()=>gente(0,0,{t:'#f0ece4',b:AZ,g:AZ,p:SKINS[2],br:a?[[5,4],[8,2]]:[[7,5],[10,4]]}));
 // bulto que cuelga de la grúa
 const q=rd(sin(t*.9)*2);L(395,Y-94,396+q,Y-52,no(SO,.3));pon('bul',396+q,Y-34,24,22,()=>{R(-10,-14,20,14,'#c89058');R(-10,-14,20,1,lt(MA,.5));R(-10,-9,20,1,no(MA,.2));R(-1,-14,2,14,SO);L(-10,-14,0,-20,SO);L(9,-14,0,-20,SO);txt('?',5,-8,CR)});
 pon('gav'+(fl(t*1.3)%4===0?1:0),114,-86,16,16,()=>pajaro(0,0,-1))},
piezas:[{x:204,f:()=>S(96,78,()=>{ // la balanza de pasajeros
 L(17,17,1,53,'#fff0d0');L(18,17,35,53,'#fff0d0');L(77,5,61,30,'#fff0d0');L(78,5,94,30,'#fff0d0');
 R(45,14,6,58,'#3a7ac0');R(45,14,2,58,'#7ab4f0');R(38,70,20,4,'#2f5f9c');R(32,74,32,4,'#2f5f9c');R(32,74,32,1,'#7ab4f0');
 pg('#f4a83c',14,14,82,2,82,7,14,19);pg('#ffe08a',14,14,82,2,82,4,14,16);EB(43,6,11,11,'#e8604c');EB(46,9,4,4,CREAM);EB(38,26,20,20,'#e8604c');EB(40,28,16,16,CREAM);L(48,36,53,31,'#e8604c',2);for(const [x,y] of [[42,35],[48,30],[53,37]])P(x,y,INK);R(46,39,4,2,INK);
 for(const [x,y] of [[0,53],[60,30]]){R(x,y,36,5,'#c8783c');R(x,y,36,1,CREAM);R(x,y+1,36,1,'#f0b064');R(x+3,y+5,30,2,'#8a4a34')}
 for(const x of [6,16,26]){R(x-1,60,9,9,'#e8c888');R(x-1,60,9,2,'#fff0c0');R(x+1,59,5,2,'#e8604c');P(x+3,65,'#8a6a4a')}}),pl:[[0,36,24],[60,96,47]]}],
obst:[
 {b:'st',x:60,f:()=>S(18,14,()=>{ // valija roja con correas
  R(6,0,6,3,'#7a3a2a');R(8,1,2,2,CREAM);R(0,3,18,11,'#f0483c');R(0,3,18,2,'#ff9a80');R(0,12,18,2,'#a82838');for(const x of [3,13]){R(x,3,2,11,'#ffcf42');P(x,8,INK)}EB(6,6,6,5,CREAM);P(8,8,AZ);R(7,9,3,1,AZ)})},
 {b:'wk',n:2,v:26,fps:6,hb:[14,14],x:112,f:i=>S(20,18,()=>{ // ganso piloto con salvavidas
  EB(5,6,14,9,'#ffffff');pg('#ffffff',14,8,20,5,18,12);EB(8,8,9,5,'#c4d4e8');R(3,3,4,9,'#ffffff');EB(1,0,8,7,'#ffffff');R(-1,3,3,2,'#ff9a2a');P(3,3,INK);R(3,0,6,2,'#3a7ac0');R(7,1,2,4,'#3a7ac0');R(2,8,7,3,'#ff5a4a');R(4,8,2,3,CREAM);R(i?8:7,14,2,4,'#ff9a2a');R(i?13:14,14,2,3,'#ff9a2a');R(i?6:5,17,3,1,'#ff9a2a');R(i?12:13,16+i*0,3,1,'#ff9a2a')})},
 {b:'rl',n:8,v:32,fps:10,x:392,f:i=>memo('soga',()=>giro(7,(u,v,rr)=>rr<7?'#3a7ac0':rr<11?CREAM:u>1&&abs(v)<2?'#e8483c':fl(rz(rr)+Math.atan2(v,u)/PI)%2?'#f8d070':'#c88a3c'))[i]} // rollo de soga
]};
/* ---------- barriletes: el taller donde pegan, papel por papel, el barrilete redondo de la fiesta; la cola sube la escalera en brazos ---------- */
const PAP=[RO,AM,VE,AZ,'#d86a9a',CR],T8=PI/4;
// barrilete redondo de ocho lados, con un pedazo todavía sin empapelar
const rueda=(x,y,r)=>{for(let i=0;i<8;i++){const a=i*T8+T8/2;L(x,y,x+cos(a)*(r+4),y+sin(a)*(r+4),no(MA,.3),2)}for(const k of [.36,.7,.98])for(let i=0;i<8;i++){const a=i*T8+T8/2,b=a+T8;L(x+cos(a)*r*k,y+sin(a)*r*k,x+cos(b)*r*k,y+sin(b)*r*k,MA)}
 for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const a=(Math.atan2(j,i)+PI*2)%(PI*2),u=((a/T8+.5)%1+1)%1,s=fl(a/T8+.5)%8,o=hypot(i,j)*cos((u-.5)*T8)/cos(T8/2)*1.0,q=o/r*cos(T8/2)/.93,v=abs(u-.5)*2;if(q>1)continue;
  if(s===1&&q>.36||s===0&&q>.72&&u>.45||s===2&&q>.72&&u<.5)continue; // lo que falta pegar
  let c;if(q<.1)c=CR;else if(q<.34)c=v<(.36-q)*3.4?AM:RO;else if(q<.4)c=CR;else if(q<.68){const e=abs(q-.54)/.13+v*.95;c=e<.42?CR:e<.82?PAP[(s+4)%5]:s%2?AZ:'#3f8fb8'}else if(q<.74)c=AM;else if(q<.92)c=(u*4%1)<(q-.74)/.18?(s%2?RO:'#d86a9a'):CR;else c=s%2?VE:AM;
  if(v>.93&&q>.1)c=no(c,.25);if(j<-i*.6-8)c=lt(c,.1);else if(j>r*.45)c=no(c,.1);P(x+i,y+j,c)}
 for(let i=0;i<46;i++){const a=PI*.62+i/46*PI*1.36;L(x+cos(a)*r*.93,y+sin(a)*r*.93,x+cos(a)*(r+3),y+sin(a)*(r+3)+3,PAP[i%5])}};
const rollo=(x,y,h,c)=>{R(x,y-h,5,h,c);R(x,y-h,2,h,lt(c,.3));R(x+4,y-h,1,h,no(c,.25));R(x,y-h,5,2,CR);P(x+2,y-h,no(c,.3))};
const pez=(x,y,c,f=0)=>{pg(c,x-13,y-3,x-6,y-5,x+6,y-3+f,x+13,y-5+f,x+11,y+f,x+13,y+5+f,x+6,y+3+f,x-6,y+5,x-13,y+3);R(x-13,y-3,2,7,CR);EB(x-10,y-2,3,3,NU);P(x-9,y-1,INK);for(const i of [-5,-1,3])R(x+i,y-2+f*.5,2,4,lt(c,.4))};
ISL.esc.barriletes={w:430,perfil:[[238,26,46,4]],cruce:{t:'rebota',n:2,id:'bar',f:w=>lona(w,AM,'#d86a9a')},
fondo(w){const Y=-26;
 // casa de caña con techo de paja: papeles, mesa de corte
 pared(20,-58,84,58,'#d8bc84',5);for(const y of [-40,-14])R(20,y,84,1,no(MA,.1));for(const x of [16,58,102])poste(x,-62,0,5,'#c8a060');
 for(let j=0;j<34;j++){const k=30+j*.75;for(let x=-k;x<k;x+=2){const q=hs(x,j);R(61+x,-94+j,2,1,q>.7?'#ecc880':q<.28?'#a88050':j%9>6?'#b88e54':'#d0a868')}}for(let x=8;x<114;x+=3)R(x,-61,2,3+hs(x)*5,x%2?'#c8a060':'#e0bc78');R(30,-97,62,4,'#a87848');R(30,-97,62,1,'#ecc880');
 cartel(NT('BARRILETES','KITES','PIPAS'),61,-80,CR,AZ);
 R(24,-54,32,32,no(MA,.42));for(let i=0;i<6;i++)rollo(25+i*5,-23,20+hs(i,4)*9,PAP[i%6]);tabla(23,-24,35,3);R(24,-21,32,19,no(MA,.3));for(let i=0;i<3;i++)for(let j=0;j<2;j++){R(25+i*10,-19+j*9,9,7,MA);R(28+i*10,-17+j*9,3,1,PAP[(i+j*2)%5])}
 R(66,-53,32,24,no(MA,.2));R(67,-52,30,22,'#a8d8e8');for(const [x,y,c] of [[74,-45,RO],[84,-42,AM],[92,-47,VE]]){L(x,y,x-3,-31,CR);rombo(x,y,8,11,c,CR)}R(81,-52,1,22,MA);
 gente(74,0,{t:'#d86a9a',v:'#7a5a9a',p:SKINS[2],largo:1,g:1,a:CR,br:[[2,2],[9,1]]});tabla(78,-15,26,3);for(const x of [80,100])poste(x,-12,0,3);R(84,-17,15,2,AZ);R(97,-17,4,9,lt(AZ,.2));R(86,-18,5,1,'#d8dce8');dormido(66,-97,'#f0e4d4');
 // el barrilete de la fiesta sobre su caballete, con andamio
 L(134,0,160,-116,no(MA,.2),3);L(206,0,180,-116,no(MA,.2),3);R(130,-6,82,4,no(MA,.25));rueda(170,-62,49);
 for(const x of [214,232])poste(x,-68,0,3);for(let y=-62;y<0;y+=9)R(215,y,18,2,no(MA,.1));tabla(208,-44,28,4);
 gente(222,-44,{t:VE,b:'#8a6a5a',p:SKINS[3],pelo:'#2e2430',g:RO,d:-1,br:[[-9,1],[-1,6]]});R(230,-50,6,6,CR);R(230,-50,6,2,PI_);
 L(120,0,132,-52,MA,2);L(130,0,138,-52,MA,2);for(let i=1;i<7;i++)L(120+i*1.8,-i*8,130+i*1.2,-i*8,MA);michi(130,-34,{c:'#7a7488',t:AM,br:[[8,2],[9,7]]});R(138,-28,7,6,'#d86a9a');
 for(const [x,c] of [[150,VE],[158,RO],[190,AM],[197,AZ]]){R(x,-2,7,2,c);P(x+2,-3,lt(c,.3))}R(178,-7,9,7,PI_);R(178,-7,9,1,CR);R(180,-7,5,2,NU);L(184,-8,188,-13,MA);
 // el patio alto: soga con barriletes secándose y el mástil del viento
 poste(286,Y-78,Y,4);poste(w-14,Y-100,Y,5);soga(288,Y-74,w-13,Y-88,12);[[306,RO,0],[334,AM,1],[364,VE,0],[392,AZ,1]].forEach(([x,c,k],i)=>{const u=(x-288)/(w-301),y=Y-74-14*u+48*u*(1-u);if(k){L(x,y,x,y+5,SO);rombo(x,y+13,17,23,c,CR);tl(c,1,x,y+27,x+3,y+31,x-1,y+36)}else{L(x-13,y,x-13,y+8,SO);pez(x,y+9,c,2)}});
 for(const x of [374,392])poste(x,Y-42,Y,2);R(364,Y-50,39,20,no(MA,.2));R(365,Y-49,37,18,'#3c5a62');NT('BUEN|VIENTO','GOOD|WIND','BOM|VENTO').split('|').forEach((s,i)=>txt(s,384,Y-47+i*8,i?AM:CR,1,.5));
 [[246,'#7a5a9a',1],[262,AM,3],[276,RO,2]].forEach(([x,c,k],i)=>gente(x,-perfilE(ISL.esc.barriletes,x),{t:c,b:'#5a6a8a',p:SKINS[k],pelo:['#c86a3a','#2e2430','#6a4438'][i],g:i===1?1:[VE,0,CR][i],br:[[-4,-3],[4,-4]]}));
 mata(294,Y,7);mata(420,Y,6);maceta(383,Y,'#d86a9a',[AM,CR,RO]);estaca(406,Y);
 poste(0,-46,0,5,'#c8a060');poste(5,-38,0,4,'#d8b070');R(-1,-22,11,3,SO);mata(8,0,6);
 bruma(w);velo(304,Y-52,60,52)},
piso(w,h){roca(0,w,h,{s:6,f:x=>70+16*sin(x*.028+1)});cantos.pasto(0,w);
 // uno que se cayó: lo rescatan con soga
 L(120,16,120,40,CR);rombo(86,44,26,34,AM,RO);tl(RO,1,86,64,90,70,84,76,88,84);
 // ventana del depósito y cañas que suenan con el viento, colgadas de la barriga de la isla
 R(296,26,34,17,MO);R(298,28,30,13,'#ffe0a0');for(let i=0;i<4;i++)rollo(300+i*7,41,8+hs(i,8)*4,PAP[i]);R(294,43,38,3,MA);R(294,43,38,1,lt(MA,.4));for(let i=0;i<4;i++)mata(298+i*10,45,3);
 tabla(352,34,44,3);for(const x of [354,393])L(x,18,x,34,SO);for(let i=0;i<7;i++){const x=355+i*6,l=9+(i*5)%4*4;L(x+1,37,x+1,40,SO);R(x,40,3,l,PAP[i%5]);R(x,40,1,l,CR);R(x,39+l,3,1,MO)}},
vivo(w,t){const Y=-26,f=fl(t*2.2)%2;
 // la fila que lleva la cola, y la cola ondeando hasta el cielo
 const n=fl(t*3)%4;pon('col'+n,262,Y,130,96,()=>{g.translate(0,-22);const l=[];for(let i=0;i<=26;i++)l.push([-62+i*4.6,(i<9?14+4*sin(i/9*PI):14-(i-9)*1.7)+sin(i*.8+n*PI/2)*1.5]);TL(l,AM,2);l.forEach(([x,y],i)=>{if(i%3===1){const c=PAP[(i/3|0)%4===1?4:(i/3|0)%4];pg(c,x,y,x-4,y-4,x-4,y+4);pg(lt(c,.2),x,y,x+5,y-4,x+5,y+4);P(x,y,CR)}})});
 // pega papel, se estira y vuelve
 pon('peg'+f,196,-20,30,30,()=>{tabla(-12,-3,24,3);L(-10,0,-12,20,MA,2);L(9,0,11,20,MA,2);gente(0,-3,{t:'#f0ece0',b:AZ,p:SKINS[0],pelo:'#c86a3a',g:VE,d:1,br:f?[[-2,5],[5,-6]]:[[-2,5],[6,-1]]});R(f?8:9,f?-24:-18,3,4,CR)});for(const x of [186,206])R(x,-20,2,20,MA);
 // el del patio remonta uno desde el borde
 const q=rd(sin(t*1.3)*4),v=rd(cos(t*1.7)*3);soga(404,Y-13,404+q,Y-116+v,-3,CR);pon('rem',404+q,Y-100+v,26,40,()=>{rombo(0,-24,20,27,'#d86a9a',AM);tl(RO,1,0,-8,3,-4,-2,0)});
 pon('rmt'+f,410,Y,30,30,()=>gente(0,0,{t:AZ,b:'#6a5a78',p:SKINS[4],pelo:'#4a3040',g:AM,f:RO,d:-1,br:f?[[-5,-4],[-5,1]]:[[-5,-1],[-6,-3]]}));
 pon('res'+f,120,64+(-Y*0)+0,20,28,()=>gente(0,0,{t:RO,b:'#5a6a8a',g:CR,an:1,d:-1,br:f?[[-8,-3],[1,-6]]:[[-7,-1],[1,-6]]}))},
piezas:[{x:306,f:()=>S(56,51,()=>{ // barrilete cajón: dos pisos de caña y tela
 const q=(x,y,w,h,c,k)=>{R(x,y,w,h,'#8ecfe0');for(const s of [x+1,x+w-3,x+(w>>1)-1])R(s,y,2,h,'#a8683a');R(x+1,y+3,w-2,k,c);R(x+1,y+3,w-2,2,lt(c,.45));R(x+1,y+h-k-1,w-2,k,c);R(x+1,y+h-k-1,w-2,2,lt(c,.45));for(let i=x+6;i<x+w-6;i+=9){R(i,y+5,3,k-3,CREAM);R(i,y+h-k+1,3,k-3,CREAM)}R(x+w-5,y+3,4,k,dk(c,.2));R(x+w-5,y+h-k-1,4,k,dk(c,.2));R(x-1,y,w+2,4,'#d8944c');R(x-1,y,w+2,1,CREAM);R(x,y+3,w,1,'#8a5030')};
 q(1,24,54,27,'#f0503c',9);q(20,0,34,24,'#2f9ad8',8)}),pl:[[0,56,27],[19,55,51]]}],
obst:[
 {b:'st',x:118,f:()=>S(14,16,()=>{ // tarro de engrudo con pincel
  L(9,6,13,0,'#c8783c',2);R(11,0,3,3,'#ffcf42');R(1,5,12,11,'#3aa8e0');R(1,5,3,11,'#9adcff');R(11,5,2,11,'#1f6ea8');EB(0,3,14,5,'#ffffff');R(2,7,3,5,'#ffffff');R(8,7,2,3,'#ffffff');R(4,11,7,3,'#ffcf42')})},
 {b:'rl',n:8,v:34,fps:10,x:222,f:i=>memo('carr',()=>giro(7,(u,v,rr)=>rr>30?(abs(u-v)<1.5||abs(u+v)<1.5?'#8a4a28':'#f0b050'):rr<3?INK:rr<8?'#f0b050':u>1&&abs(v)<1?CREAM:(u>0)===(v>0)?'#f03c78':'#ff7aa8'))[i]}, // carretel de hilo
 {b:'fl',n:2,v:54,fps:6,y:[7,9],amp:1,hb:[15,9],x:276,f:i=>S(26,17,()=>{ // barrilete que se soltó, con su cola
  tl('#fff0c0',1,13,8,18,9+i*2,22,7+i*2,26,9);for(const [x,c] of [[18,'#ff4a4a'],[23,'#3a80d0']]){const y=x<20?8+i*2:7+i;R(x-1,y-1,1,4,c);R(x,y,1,2,c);R(x+1,y-1,1,4,c)};pg('#ff7a2a',0,8,7,0,14,8,7,16);pg('#ffd23a',7,0,14,8,7,8);pg('#ffd23a',0,8,7,8,7,16);L(7,0,7,15,'#8a3a2a');L(0,8,13,8,'#8a3a2a');R(3,5,2,2,INK);R(3,9,2,2,INK)})}
]};
/* ---------- molino: por fuera las aspas, por dentro la molienda; y el mismo eje mueve el ventilador que cruza la isla ---------- */
const eng=(x,y,r,n,c,a0=0)=>{for(let i=0;i<n;i++){const a=a0+i*2*PI/n;R(x+cos(a)*(r+1)-1,y+sin(a)*(r+1)-1,3,3,no(c,.12))}EB(x-r,y-r,r*2+1,r*2+1,no(c,.3));EB(x-r+1,y-r+1,r*2-2,r*2-2,c);if(r>12){EB(x-r*.72,y-r*.72,r*1.44+1,r*1.44+1,'#8a6a58');for(let i=0;i<3;i++){const a=a0+i*PI/3;L(x-cos(a)*r*.8,y-sin(a)*r*.8,x+cos(a)*r*.8,y+sin(a)*r*.8,c,3)}}else for(let i=0;i<2;i++){const a=a0+i*PI/2;L(x-cos(a)*r*.6,y-sin(a)*r*.6,x+cos(a)*r*.6,y+sin(a)*r*.6,no(c,.35),2)}EB(x-3,y-3,7,7,lt(c,.35));P(x,y,INK)};
const trigo=(x,y,n)=>{for(let i=0;i<n;i++){const h=9+hs(i,x)*8,a=x+i*2.6,k=hs(i,x+1)*4-1;L(a,y-1,a+k,y-h,'#c8a048');R(a+k-1,y-h-3,2,5,i%3?'#f0cc68':'#e0b050');P(a+k,y-h-4,'#fff0b0')}};
ISL.esc.molino={w:492,sopla:[[340,46,62]],cruce:{t:'rebota',n:2,id:'mol',f:w=>lona(w,AZ,CR)},
fondo(w){
 // el cable de las bolsas pasa de poste a poste, por detrás de todo
 poste(2,-86,0,5);tabla(-2,-84,14,3);poste(w-9,-86,0,6);tabla(w-14,-84,17,3);soga(4,-80,w-6,-80,0,'#8a7a80');for(const x of [30,322,400]){R(x,-80,3,4,MO);L(x+1,-76,x+1,-72,'#8a7a80')}
 // trigal con su cerco y la oveja que espera sobras
 trigo(12,0,18);for(const x of [12,30,48])poste(x,-9,0,2);R(10,-7,44,2,MA);R(10,-7,44,1,lt(MA,.4));
 // la torre encalada
 for(let y=-104;y<0;y++){const u=(y+104)/104,k=rd(21+u*11);R(96-k,y,k*2,1,'#f4ead8');R(96-k,y,5,1,'#fffaf0');R(96+k-13,y,7,1,no('#f4ead8',.1));R(96+k-6,y,6,1,no('#f4ead8',.24))}
 for(let i=0;i<26;i++){const y=-100+hs(i,2)*94,x=80+hs(i,3)*34;R(x,y,6,2,no('#f4ead8',.09));R(x,y,5,1,'#fffaf0')}R(64,-5,64,5,PI_);R(64,-5,64,1,lt(PI_,.5));for(let x=68;x<128;x+=11)R(x,-4,1,4,no(PI_,.25));
 for(let j=0;j<27;j++){const k=25*rz(1-((26-j)/27)**2);for(let x=-rd(k);x<k;x++)P(96+x,-130+j,(j%5===4||(x+(fl(j/5)%2)*4+40)%8===0)?'#3f6698':x>k*.45?'#4a74a8':x<-k*.4?'#8ab4dc':'#6494c8')}R(69,-105,54,4,no(MA,.2));R(69,-105,54,1,lt(MA,.4));R(95,-138,2,9,MO);EB(93,-141,6,6,AM);
 R(84,-29,24,29,PI_);EB(84,-37,24,20,PI_);R(87,-27,18,27,AZ);EB(87,-34,18,16,AZ);for(const x of [92,98])R(x,-33,1,33,no(AZ,.3));EB(101,-15,3,3,AM);R(82,-3,28,3,lt(PI_,.3));
 for(const [x,y] of [[88,-58],[116,-46]]){R(x-1,y-1,11,13,AZ);R(x+1,y+1,7,9,'#6a7aa0');R(x+4,y+1,1,9,CR);R(x-2,y+12,13,2,PI_);for(let i=0;i<4;i++)P(x+i*3,y+11,i%2?RO:AM)}
 // el galpón, cortado para ver la molienda
 const A=158,B_=312;R(A,-82,B_-A,82,'#d8b48c');for(let y=-82;y<0;y+=8){R(A,y,B_-A,1,'#c09a74');for(let i=0;i<9;i++)R(A+hs(i,y)*150,y+3,8,1,'#c8a47e')}
 pg('#b8906c',A-2,-82,B_+2,-82,B_-30,-122,A+30,-122);for(let i=0;i<9;i++){R(A+14+i*16,-118,1,36,'#a8805e')}
 for(let j=0;j<8;j++){const y=-126+j*6,k=(j-.2)*5.6;for(const s of [-1,1])for(let q=0;q<2;q++){const x=s<0?A+28-k-8+q*7:B_-28+k-5+q*7;R(x,y,6,6,q===(s<0?0:1)?(s<0?'#8ab4dc':'#4a74a8'):'#6494c8');R(x,y+5,6,1,'#3f6698')}}tabla(A+22,-128,110,5,'#6494c8');
 // altillo: bolsas, siesta y la roldana
 tabla(A-4,-85,B_-A+8,7,MO);for(let i=0;i<6;i++)bolsa(192+i*11,-85,12,10,i%3===1?'#ecdcc0':'#e0c8a0');for(let i=0;i<4;i++)bolsa(198+i*11,-94,12,10);dormido(216,-103,'#8a8098');R(262,-120,28,3,MO);EB(268,-119,9,9,AM);EB(271,-116,3,3,MO);L(272,-112,272,-96,SO);bolsa(272,-86,12,10);gente(289,-85,{t:'#d86a9a',b:AZ,g:CR,d:-1,p:SKINS[3],br:[[-9,-5],[-8,-2]]});
 for(const x of [A-3,B_-4])poste(x,-80,0,7,MO);L(A+4,-64,A+16,-77,MO,3);L(B_-5,-64,B_-17,-77,MO,3);
 // eje, tolva, muelas y canaleta de harina
 R(122,-60,116,4,no(MA,.2));R(122,-60,116,1,lt(MA,.4));R(236,-66,4,16,MO);R(206,-46,3,26,'#6a5a68');
 pg(MA,184,-44,204,-44,199,-28,190,-28);pg(lt(MA,.25),184,-44,191,-44,194,-28,190,-28);R(183,-46,22,3,lt(MA,.4));R(186,-47,16,2,'#f0cc68');
 R(188,-9,38,9,MO);R(188,-9,38,1,lt(MO,.4));for(const x of [194,208,220])R(x,-7,1,7,no(MO,.4));for(const [y,h] of [[-26,8],[-17,8]]){R(189,y,36,h,PI_);R(187,y+1,40,h-3,PI_);R(189,y,34,2,lt(PI_,.5));R(192,y+h-2,33,2,no(PI_,.3))}for(let x=192;x<224;x+=5)R(x,-18,3,1,NU);
 pg('#c89464',222,-14,234,-6,232,-3,222,-10);bolsa(238,0,12,11,'#f0e4cc');R(234,-11,9,2,NU);
 gente(171,-9,{t:VE,a:CR,p:SKINS[1],bar:'#e8dcd0',g:CR,br:[[8,-3],[9,-6]]});bolsa(182,-25,10,9);R(163,-9,17,9,MA);R(163,-9,17,1,lt(MA,.4));R(166,-6,11,1,no(MA,.3));
 // correa que sale por el techo y baja al ventilador
 R(246,-70,86,2,no(RO,.35));R(246,-63,86,1,no(RO,.5));EB(326,-72,12,12,no(MA,.3));EB(329,-69,6,6,AM);poste(330,-61,0,4);R(327,-3,10,3,MO);
 R(250,-54,30,22,no(MA,.25));R(252,-52,26,18,'#a8d8ec');R(264,-52,2,18,no(MA,.25));EB(256,-44,13,6,NU);
 // boca del ventilador: baranda y aviso
 for(const x of [336,388]){poste(x,-12,0,3,RO);R(x-1,-14,5,3,CR)}soga(338,-10,389,-10,4,CR);
 // la parva donde se aterriza, con su bandera, y el que rastrilla
 for(let j=0;j<22;j++){const k=19*rz(1-(j/23)**1.8);for(let x=-rd(k);x<k;x++){const q=hs(x,j);P(456+x,-1-j,q>.72?'#fff0b0':q<.25?'#c89a40':x>k*.4?'#d8ac50':'#ecc868')}}for(let i=0;i<9;i++)L(438+i*4,-1,436+i*5,-3-i%3,'#d8ac50');poste(456,-40,-21,2);pg(RO,458,-40,470,-36,458,-32);dormido(458,-20,'#e0a060');mata(434,0,5);
 gente(426,0,{t:VE,b:'#8a6a5a',g:AM,an:1,p:SKINS[2],br:[[5,4],[8,2]]});L(430,0,437,-22,MA);R(427,-1,7,2,MO);
 trigo(402,0,6);cartel(NT('¡ARRIBA!','GOING UP!','PRA CIMA!'),408,-52,CR,AZ);poste(407,-40,0,3);pg(AZ,408,-37,414,-30,410,-30,410,-25,406,-25,406,-30,402,-30);
 bruma(w);velo(246,-50,52,50)},
piso(w,h){roca(0,w,h,{s:11,f:x=>x>326&&x<400?72:66+18*sin(x*.03+2)});cantos.pasto(0,158);cantos.tabla(158,312,'#b88860');cantos.pasto(312,w);
 // vertiente que cae al vacío
 EB(46,26,20,12,'#5a5478');R(48,32,15,h-32,'#a8dcf0');R(48,32,4,h-32,'#dcf4fa');R(58,32,3,h-32,'#7cc0e4');for(let y=36;y<h;y+=9)for(let i=0;i<3;i++)R(49+i*5+hs(y,i)*2,y+hs(i,y)*5,2,5,NU);for(const x of [44,64])mata(x,33,4);
 // el túnel del viento atraviesa la isla
 R(336,0,54,78,no(MA,.25));R(340,3,46,75,'#a8dcf0');R(340,3,3,75,'#78b4d0');R(383,3,3,75,'#dcf4fa');for(let i=0;i<7;i++){R(345+i*6,40+i*5%14,1,14,'#e8faff');R(345+i*6,80+i*7%16,1,12+i%3*5,'#ffffffa0')}for(const [x,s] of [[336,-1],[390,1]])pg(MO,x,66,x,80,x+s*7,80);for(let y=26;y<76;y+=12)for(const x of [336,386])R(x,y,4,2,AM);for(let x=340;x<386;x+=8)R(x,3,2,3,'#6a6a90');R(340,0,46,1,'#fffbee');R(340,1,46,2,'#f0a890');for(let x=340;x<386;x+=12)R(x,1,6,2,CR);
 // la panadería del subsuelo: panes en fila y la panadera que amasa
 R(176,17,112,33,MO);R(179,20,106,27,'#e8c898');for(let y=26;y<47;y+=7)R(179,y,106,1,'#d8b484');R(176,47,112,3,MA);R(176,47,112,1,lt(MA,.4));for(const y of [29,39])tabla(183,y,42,2);for(let i=0;i<6;i++){EB(184+i*7,24,6,5,i%2?'#d8904a':'#e8a858');R(186+i*7,25,2,1,CR);EB(184+i*7,34,6,5,i%3?'#e8a858':'#c87c3c');P(187+i*7,35,CR)}
 tabla(238,37,28,3);for(const x of [240,262])poste(x,40,47,2);EB(247,32,12,6,NU);gente(243,46,{t:'#d86a9a',a:CR,g:CR,p:SKINS[1],br:[[4,1],[7,1]]});tabla(238,37,28,3);EB(250,33,11,5,NU);michi(276,47,{c:'#f0e8dc',sit:1,d:-1,f:AZ,br:[[-8,8],[4,12]]});EB(264,41,6,4,'#e8a858')},
vivo(w,t){
 // aspas de tela
 const k=fl(t*7)%8;pon('asp'+k,96,-34,118,118,()=>{const y=-59;for(let i=0;i<4;i++){const a=k*PI/16+i*PI/2,c=cos(a),s=sin(a),q=(u,v)=>[u*c-v*s,y+u*s+v*c],f=(u0,u1,v0,v1,col)=>PG([q(u0,v0),q(u1,v0),q(u1,v1),q(u0,v1)],col);f(12,55,1,13,i%2?CR:'#ee8a74');f(12,55,1,4,i%2?NU:'#f8a890');for(let u=12;u<56;u+=9)L(...q(u,0),...q(u,12),no(MA,.05));L(...q(12,12),...q(55,12),MA);L(...q(0,0),...q(56,0),MO,2)}EB(-5,y-5,11,11,MO);EB(-3,y-4,7,7,AM);R(-1,y-2,2,2,CR)});
 const e=fl(t*8)%4;pon('en1'+e,176,-34,48,48,()=>eng(0,-24,19,16,'#c08a54',e*PI/32));pon('en2'+e,207,-34,26,26,()=>eng(0,-13,8,8,'#d8a058',-e*PI/16+.2));
 for(let i=0;i<4;i++){const u=(t*.9+i/4)%1;R(224+u*11,-13+u*8,3,2,NU);const v=(t*.35+i/4)%1;EB(230+i*4+sin(v*5+i)*3,-14-v*16,5-v*3,4-v*2,'#ffffffb0')}
 for(let i=0;i<5;i++)R(246+((t*46+i*17)%85),-70,4,2,CR);
 // el ventilador y su chorro
 const a=fl(t*14)%3;pon('fan'+a,363,24,46,16,()=>{const n=[20,12,5][a];for(const [s,c] of [[-1,'#e8604c'],[1,'#f8c04c']]){pg(c,0,-9,s*n,-15,s*n,-5,0,-6);pg(lt(c,.4),0,-9,s*n,-15,s*n,-12,0,-8)};R(-23,-3,46,2,MO);EB(-4,-12,8,8,AM);R(-1,-4,3,4,MO)});
 R(340,-64,46,64,'#ffffff1e');R(346,-72,34,72,'#ffffff1c');
 for(let i=0;i<14;i++){const u=(t*1.3+(i*5%14)/14)%1,x=343+i*2.9;i%5<4?R(x,-u*66-8,2,u>.75?5:12,u>.75?'#ffffff80':'#ffffffe0'):R(x+sin(u*7+i)*4,-u*70,3,3,i%2?RO:'#6ab85a')}
 // la oveja en el aire, bien atada
 const y=rd(sin(t*1.5)*3);L(389,-12,372,-94+y,SO);pon('ove',362,-88+y,30,24,()=>{oveja(0,-4,{f:RO});for(const x of [-5,-2,2,5])R(x+(x<0?-1:1),-5,2,4,'#544858')});
 const m=fl(t*1.4)%2;pon('sal'+m,24,0,30,24,()=>oveja(0,0,{d:m?1:-1,f:AZ}))},
piezas:[{x:246,f:()=>S(52,50,()=>{ // tarima de bolsas de harina
 const b=(x,y,c)=>{EB(x,y,17,13,c);R(x+1,y+3,15,9,c);R(x+1,y+10,15,2,dk(c,.2));EB(x+2,y+1,8,5,'#ffffff');R(x+2,y+5,13,3,'#3a80d0');R(x+2,y+5,13,1,'#9acbff')},T=(x,y,w)=>{R(x,y,w,5,'#d8904a');R(x,y,w,1,CREAM);R(x,y+1,w,1,'#ffc880');R(x,y+4,w,1,'#8a5030')};
 for(let i=0;i<3;i++)b(1+i*17,30,'#fff0cc');T(0,25,52);R(2,43,48,3,'#c07838');for(const x of [4,24,42])R(x,46,6,4,'#8a5030');for(let i=0;i<2;i++)b(17+i*17,12,'#ffe4b0');T(15,6,37)}),pl:[[0,52,25],[15,52,44]]}],
obst:[
 {b:'cae',alto:58,bits:['#ffffff','#fff0cc','#f0503c'],x:140,f:()=>S(13,17,()=>{ // bolsa que se suelta del cable
  L(6,0,6,4,'#c88a3c',2);EB(0,5,13,12,'#fff0cc');R(1,9,11,7,'#fff0cc');R(4,3,5,4,'#fff0cc');R(3,6,7,2,'#f0503c');EB(2,7,6,4,'#ffffff');R(4,11,5,4,'#3a7ac0');P(6,12,CREAM)}),
  resto:()=>S(16,11,()=>{EB(0,5,16,6,'#ffffff');EB(2,1,10,9,'#fff0cc');R(4,1,6,2,'#f0503c');EB(4,4,7,5,'#ffffff');R(1,9,14,2,'#d8e0f0')})},
 {b:'wk',n:2,v:26,fps:6,hb:[14,12],x:196,f:i=>S(20,17,()=>{ // oveja con antiparras y bufanda
  for(const [x,k] of [[6,0],[9,1],[14,0],[16,1]])R(x+((k+i)%2?1:0),12,2,5,'#3a3050');EB(4,3,15,11,'#ffffff');for(const x of [4,9,14])EB(x,2,6,6,'#ffffff');EB(5,8,14,6,'#c8d8f0');EB(0,3,8,9,'#4a4068');EB(1,1,7,5,'#ffffff');R(0,5,7,3,'#ffcf42');R(1,6,2,1,'#8fe0ff');R(4,6,2,1,'#8fe0ff');R(4,10,5,2,'#ff4a4a');R(8,11+i,4,2,'#ff4a4a')})},
 {b:'rl',n:8,v:34,fps:10,x:120,f:i=>memo('muela',()=>giro(7,(u,v,rr)=>rr>40?'#5a78b0':rr<4?INK:rr<9?'#ffcf42':abs(u-v)<1.2&&u>0?'#ff6a4a':abs(u)<1||abs(v)<1?'#5a78b0':'#b4d0f4'))[i]} // muela chica que se escapó
]};
/* ---------- correo: las cartas viajan en barrilete. Se sellan en el mostrador, suben a la torre y salen por el hilo ---------- */
const V_=['#5a90c8',RO,VE];
const carta=(x,y,w=7,c=NU)=>{const h=rd(w*.68);R(x,y,w,h,c);L(x,y,x+w/2-.5,y+h/2,'#b8c4d4');L(x+w-1,y,x+w/2,y+h/2,'#b8c4d4');R(x,y+h-1,w,1,no(c,.18));P(x+w-2,y+h-2,RO)};
ISL.esc.correo={w:430,perfil:[[114,20,40,4]],
fondo(w){const Y=-20,PW='#f0d49a',V='#4a80b8';
 // quiosco de estampillas y la fila
 pared(18,-46,46,46,V,6);R(21,-43,40,24,no(V,.45));for(let j=0;j<3;j++)for(let i=0;i<5;i++){const c=[RO,AM,VE,'#d86a9a','#7a8cd0'][(i+j*2)%5],x=23+i*7.6,y=-41+j*7.4;R(x,y,6,6,CR);R(x+1,y+1,4,4,c);(i+j)%3?P(x+2,y+2,CR):R(x+1,y+3,4,1,lt(c,.5))}
 tabla(15,-19,52,4,'#d8a868');for(let i=0;i<4;i++)R(22+i*10,-13,7,10,no(V,.18));faja(11,-55,60,8,[AM,CR],6,3);cartel(NT('ESTAMPILLAS','STAMPS','SELOS'),41,-68,CR,'#2f6098');for(const x of [16,64])poste(x,-56,0,2);pajaro(24,-19,1,'#b8b8d0');
 gente(78,0,{v:'#5a4a80',t:'#a85a88',pelo:'#a8a4b8',largo:1,g:1,f:RO,d:-1,p:SKINS[4],br:[[-6,1],[-2,6]]});carta(66,-13,6);oveja(98,0,{d:-1,f:AM});carta(84,-9,6);
 // flechas a las otras islas
 poste(116,-74,-2,4);[['A',NT('NORTE','NORTH','NORTE'),AZ,1],[0,NT('FARO','BEACON','FAROL'),RO,-1],[0,NT('TELAR','LOOM','TEAR'),VE,1]].forEach(([,s,c,d],i)=>{const y=-72+i*12,n=tw(s)+7,x=d>0?115:121-n;R(x,y,n,9,c);R(x,y,n,1,lt(c,.4));d>0?pg(c,x+n,y,x+n+5,y+4.5,x+n,y+9):pg(c,x,y,x-5,y+4.5,x,y+9);txt(s,x+4,y+2,CR)});
 // la oficina: frente abierto, mapa del archipiélago, mostrador y casillas
 const A=162,B_=318;R(A,Y-60,B_-A,60,PW);R(A,Y-60,B_-A,60,'#ffffff18');for(let i=0;i<22;i++)R(A+hs(i,7)*150,Y-hs(i,8)*56,8,2,no(PW,.1));R(A,Y-6,B_-A,6,no(V,.1));R(A,Y-6,B_-A,1,lt(V,.4));
 const vano=(x,n,c)=>{EB(x-2,Y-48,n+4,20,CR);R(x-2,Y-38,n+4,38,CR);EB(x,Y-46,n,18,c);R(x,Y-37,n,37,c)};vano(168,46,'#8c7a94');vano(222,40,'#8c7a94');vano(270,42,'#a8d4e4');
 // ventana con bolsas colgadas
 for(let i=0;i<4;i++){const c=[RO,AZ,VE,AM][i];R(171+i*11,Y-36,8,1,MO);pg(no(c,.12),172+i*11,Y-35,178+i*11,Y-35,180+i*11,Y-20,170+i*11,Y-20);carta(173+i*11,Y-29,5)}for(let i=0;i<3;i++)R(168,Y-16+i*6,46,1,no('#8c7a94',.3));
 for(let j=0;j<3;j++)for(let i=0;i<5;i++){R(224+i*7.4,Y-40+j*7,6,6,no(MA,.4));if(hs(i,j)>.3)R(225+i*7.4,Y-37+j*7,4,3,hs(i,j+3)>.6?CR:AM)}
 // el mapa: cada isla con su chinche y su hilo
 const I=[[277,-31,9],[292,-36,8],[303,-27,9],[283,-18,10],[300,-13,8]];for(let i=0;i<9;i++)EB(272+hs(i,1)*32,Y-40+hs(i,2)*34,8,3,'#d4eef4');I.forEach(([x,y,n],i)=>{pg('#a07a70',x-n/2,Y+y,x+n/2,Y+y,x+1,Y+y+6);R(x-n/2,Y+y-2,n,3,PA);if(i)tl(RO,1,I[i-1][0],Y+I[i-1][1]-4,x,Y+y-4);R(x-1,Y+y-5,2,3,i%2?AM:RO)});R(270,Y-1,42,1,MA);
 for(const x of [A-2,216,264,314]){R(x,Y-54,6,54,lt(PW,.35));R(x+5,Y-54,1,54,no(PW,.3));R(x-1,Y-4,8,4,V)}
 faja(A-4,Y-66,B_-A+10,9,[V,CR],7,3);cartel(NT('CORREO AÉREO','AIR MAIL','CORREIO AÉREO'),240,Y-78,V,CR);
 // terraza: barriletes carteros formados, listos para salir
 tabla(A-6,Y-69,B_-A+14,4,'#d8c0a0');for(let x=A-4;x<204;x+=7)R(x,Y-78,2,9,CR);R(A-6,Y-80,48,2,CR);for(let x=276;x<B_+4;x+=7)R(x,Y-78,2,9,CR);R(275,Y-80,49,2,CR);
 for(const [x,c] of [[170,RO],[186,AM],[202,VE]]){rombo(x,Y-83,12,18,c,CR);carta(x-3,Y-81,6)}gente(289,Y-69,{t:V,g:V,f:AM,p:SKINS[1],br:[[-3,2],[7,-3]]});carta(296,Y-67,7);R(302,Y-76,16,7,MA);for(let i=0;i<4;i++)carta(302+i*3,Y-80+i%2*2,6);R(276,Y-80,46,1,NU);
 // la torre de salida: patas de madera cruzadas, plataforma y mástil
 L(350,Y,366,-146,MA,4);L(402,Y,386,-146,MA,4);for(let i=0;i<5;i++){const a=i*24,b=a+24,k=.127;L(353+a*k,Y-a,400-b*k,Y-b,no(MA,.25),2);L(400-a*k,Y-a,353+b*k,Y-b,no(MA,.38),2);R(353+b*k,Y-b,48-2*b*k,2,MA)}
 tabla(346,-96,62,5,MA);for(const x of [348,404])poste(x,-107,-96,2);R(346,-109,62,2,MA);tabla(360,-147,34,4,MO);R(375,-153,3,7,AM);
 // bicicleta que enrolla el hilo
 R(329,Y-2,26,2,MO);
 for(const [x,y] of [[338,0],[332,-5]])carta(x-10,Y-5+y,7);mata(326,Y,5);maceta(416,Y,V,[RO,CR,AM]);
 poste(w-9,-86,Y,6,V);R(w-11,-88,10,3,CR);soga(388,-140,w-6,-86,6);poste(0,-52,0,6,V);R(-1,-54,8,3,CR);
 bruma(w);velo(168,Y-34,52,34)},
piso(w,h){roca(0,w,h,{s:17,f:x=>24+(40+12*sin(x*.05))*clamp(max(244-x,x-310)/34,0,1)});cantos.losa(0,w,'#d8a488');
 // la red que junta las cartas perdidas
 const n=x=>32+12*sin((x-234)/86*PI);for(let x=234;x<320;x++){const y=rd(n(x));R(x,y,1,2,MO);for(let j=1;j<5;j++)if((x+j*3)%6===0||(x-j*3+60)%6===0)P(x,y-j*2,no(SO,.25))}for(const [x,k] of [[250,0],[259,1],[268,0],[290,1],[299,0]])carta(x,n(x)-6-k*2,8,k?AM:'#f0a8b8');R(272,n(276)-9,10,9,'#c89058');R(276,n(276)-9,2,9,RO);
 L(311,20,311,42,no(SO,.3));gente(311,60,{t:'#4a80b8',b:MO,g:'#4a80b8',d:-1,p:SKINS[3],br:[[-8,-5],[1,-9]]});
 // el pozo de los paquetes: una canasta sube y baja por dentro de la isla
 R(54,13,48,46,MO);R(57,13,42,46,'#5a5478');for(let y=17;y<58;y+=7){R(57,y,42,1,'#6c668c');R(60,y,1,7,'#6c668c')}for(const x of [54,99])R(x,13,3,46,MA);R(52,57,52,3,MA);R(90,14,1,43,SO);R(95,14,1,43,SO);for(let y=17;y<57;y+=5)R(90,y,6,1,SO);L(74,13,74,24,SO);L(74,24,62,40,SO);L(74,24,86,40,SO);
 R(64,31,9,9,'#c89058');R(68,31,2,9,RO);michi(80,47,{c:'#8a86a0',sit:1,d:-1,f:AM});for(let j=0;j<9;j++)for(let i=0;i<26;i++)P(61+i,39+j,(fl(i/3)+fl(j/2))%2?'#c08a4e':'#a87040');R(60,38,28,2,'#e0b078')},
vivo(w,t){const Y=-20;
 // la que sella, sin parar
 const s=fl(t*3)%2;pon('sel'+s,242,Y,38,30,()=>{gente(0,-3,{t:'#d86a9a',g:'#4a80b8',p:SKINS[2],largo:1,br:s?[[-3,4],[7,3]]:[[-3,4],[6,-5]]});R(s?9:8,s?-9:-18,4,4,MO);R(-18,-10,36,10,MA);R(-18,-10,36,2,'#e0b078');for(const x of [-12,0,12])R(x,-6,1,5,no(MA,.3));carta(6,-13,7);for(let i=0;i<4;i++)R(-15,-12-i*2,8,1,i%2?NU:CR)});
 // barriletes carteros en el aire, con la carta que sube por el hilo
 [[300,-128,V_[0],0],[334,-142,V_[1],2],[418,-134,V_[2],4]].forEach(([x,y,c,f],i)=>{const a=x+rd(sin(t*.9+f)*5),b=y+rd(cos(t*1.2+f)*3),x0=i<2?366:390,y0=-112;soga(x0,y0,a,b,3,CR);const u=(t*.3+i*.37)%1;carta(x0+(a-x0)*u-2,y0+(b-y0)*u,5);pon('car'+i,a,b+12,22,34,()=>{rombo(0,-14,18,25,c,i===1?AM:RO);R(-4,-13,8,6,NU);R(-4,-13,8,1,RO);P(-3,-10,AZ);tl(c,1,0,-1,2,0)})});
 const m=fl(t*2)%2;pon('tor'+m,377,-96,40,30,()=>gente(0,0,{t:'#4a80b8',g:RO,an:1,f:AM,d:-1,p:SKINS[3],br:m?[[-9,-4],[9,-6]]:[[-8,-7],[9,-2]]}));
 // el que pedalea y el carretel que da vueltas
 const r=fl(t*6)%4;L(372,Y-24,376,-96,CR);pon('bic'+r,374,Y,66,36,()=>{const a=r*PI/8;EB(-13,-28,27,27,no(MA,.3));EB(-11,-26,23,23,'#e8b0a0');for(let i=0;i<4;i++){const b=a+i*PI/4;L(cos(b)*11,-15+sin(b)*11,-cos(b)*11,-15-sin(b)*11,no(RO,.1),2)}EB(-3,-18,7,7,AM);
  R(-31,-13,3,12,RO);R(-31,-13,16,2,RO);R(-33,-15,7,2,MO);EB(-24,-7,7,7,PI_);tl('#7a7080',1,-20,-7,0,-15);gente(-29,-11,{t:AM,b:AZ,sit:1,g:1,pelo:'#c86a3a',f:RO,br:[[4,4],[7,3]]});R(-22,-6+(r%2)*3,4,2,MO)});
 pon('pal'+(fl(t*1.5)%3?0:1),214,Y-80,16,16,()=>pajaro(0,0,1,'#d8dce8'))},
piezas:[{x:170,f:()=>S(50,35,()=>{ // lona de clasificar: los paquetes (y los gatos) rebotan
 for(const x of [2,43]){R(x,9,5,26,'#c8783c');R(x,9,1,26,'#f0b064');R(x-1,32,7,3,'#8a4a34')}L(6,30,43,18,'#8a4a34',2);L(6,18,43,30,'#a85a38',2);
 for(let x=3;x<47;x++){const u=(x-2.5)/45,y=12+rd(13*(4*u*(1-u))**.8),c=fl(u*7)%2?CREAM:'#ffc23c';R(x,9,1,y-9,c);R(x,y-2,1,2,dk(c,.2));R(x,9,1,1,lt(c,.4))}for(const k of [0,5])pg('#e8483c',19,20-k,25,14-k,31,20-k,31,22-k,25,16-k,19,22-k);
 for(let x=5;x<46;x+=5)L(x,7,x+2,9,'#fff8e0');R(0,4,50,5,'#2fae8c');R(0,4,50,1,CREAM);R(0,5,50,1,'#9af0d0');R(0,8,50,1,'#1a6a5a')}),pl:[[0,50,30,'b']]}],
obst:[
 {b:'cp',x:112,hb:[13,13],f:i=>S(20,i?26:16,()=>{ // buzón: abajo espera cartas; arriba se lo lleva su globito
  const y=i?11:1;if(i){EB(3,0,14,10,'#ffcf42');EB(5,1,6,4,'#fff0a8');R(6,9,8,1,'#c87a2a');L(6,9,3,12,CREAM);L(13,9,16,12,CREAM)}else{EB(5,0,10,4,'#ffcf42');R(3,1,4,2,'#c87a2a')}
  EB(0,y+1,20,10,'#f0403c');R(0,y+5,20,10,'#f0403c');EB(2,y+2,9,4,'#ff9a88');R(3,y+6,14,2,INK);R(3,y+5,14,1,'#ff9a88');R(17,y+6,3,9,'#b02838');R(5,y+9,9,5,'#ffffff');L(5,y+9,9,y+11,'#7a9ac8');L(13,y+9,9,y+11,'#7a9ac8');R(0,y+14,20,1,'#8a2030')})},
 {b:'fl',n:2,v:58,fps:8,y:[7,9],amp:1,hb:[15,9],x:340,f:i=>S(24,15,()=>{ // carta con alas
  const h=i?0:9;pg('#4ab0f0',15,6,24,h,22,h+5,16,9);pg('#8ad8ff',6,6,14,i?0:14,18,i?0:14,13,8);R(1,4,16,10,'#ffffff');for(let x=1;x<17;x+=4){R(x,4,2,1,'#f0403c');R(x,13,2,1,'#3a7ac0')}L(1,5,9,10,'#8a9ac8');L(16,5,9,10,'#8a9ac8');R(8,9,3,3,'#f0403c');R(3,7,1,2,INK);R(6,7,1,2,INK)})},
 {b:'wk',n:2,v:27,fps:6,hb:[14,14],x:246,f:i=>S(22,18,()=>{ // pelícano cartero
  EB(8,6,13,9,'#ffffff');pg('#5a78c8',12,7,22,6,20,12,13,12);R(8,3,4,8,'#ffffff');EB(6,1,8,7,'#ffffff');pg('#ffb02a',0,6,7,5,8,11,4,12);R(0,5,8,2,'#ff7a2a');R(2,7,4,3,'#ffffff');P(8,4,INK);R(6,0,8,2,'#3a5ac0');R(4,2,5,1,'#22388a');P(9,0,'#ffcf42');R(12,9,6,5,'#f0503c');R(12,9,6,1,'#ff9a80');for(const [x,k] of [[11,0],[16,1]]){const q=(k+i)%2;R(x,14,2,q?3:4,'#ff9a2a');R(x-2,q?16:17,4,1,'#ff9a2a')}})}
]};
['muelle','barriletes','molino','correo'].forEach(luz);
}

/* Islas Resorte, segunda mitad: lejos (el archipiélago sobre el mar de nubes), lavanda, velas, escuelita, faro (final) y cola. */
{
let M={},memo=(k,f)=>M[k]||(M[k]=f());
let par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
let al=a=>{g.globalAlpha=a},D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),rz=Math.sqrt,hs=(i,j=0)=>{let q=sin(i*127.1+j*311.7+2.3)*43758.5453;return q-fl(q)};
let DM=(k,f,x,y)=>D(memo(k,f),x,y),W3=(...a)=>words280(...a),EQ=(x,y,d,c)=>EB(x,y,d,d,c);
let PA='#7ac06a',PO='#5a9c5c',PC='#a4dc7c',TI='#b0785a',TO='#8a5a4e',TP='#6a4a52',RO='#e8604c',RS='#b84848',CR='#fff0d0',MA='#a8764a',MO='#7a5440',ML='#cfa070',AZ='#3a7ac0',AS='#2c5a94',NU='#ffffff',LV='#9a7ad0',LO='#7458a8',LC='#c4a8ec',CB='#c87848',CL='#f0b080',CD='#8a4c3c',AM='#ffd060',PI1='#c8b8a8',PI2='#a89890',PI3='#e4d8c4',VE='#4a9c8c';
let k0='#fffbe8',k1='#f08a4c',k2='#5ab09c',k3='#5a6a90',k4='#7a5058',k5='#4a3a5a',k6='#7a6470',k7='#8a9ac8',k8='#000000',k9='#f0d890',ka='#ffc83c',kb='#fff4d8',kc='#7a4a38',kd='#8a5a44',ke='#f04c58',kf='#f0503c',kg='#e0a868',kh='#2a78f0',ki='#5a6a9a',kj='#f4e0c4',kk='#dcc4ac',kl='#e8f4e4',km='#fff0b0',kn='#2060b0',ko='#ff5a48',kp='#ffd23c',kq='#5a6488',kr='#e8b878',ks='#d83c44'; // colores que se repiten
let Fx=(a,b,c,f)=>{for(let i=a;i<b;i+=c)f(i)},Fn=(n,f)=>Fx(0,n,1,f),DW=(k,w,h,f,x,y)=>DM(k,()=>draw(w,h,f),x,y);
let os=(c,k=.25)=>mix(c,'#4a3a6a',k),cl=(c,k=.25)=>mix(c,'#fffaea',k);
let sobre=(m,f)=>{let q=g.globalCompositeOperation;g.globalCompositeOperation=m;f();g.globalCompositeOperation=q},encima=f=>sobre('source-atop',f);

/* ---------- lejos: mañana fresca, mediodía, hora dorada y atardecer durazno. Cuatro lienzos por capa que se funden con av ---------- */
let LUZ=[
{ci:['#6ab4e4','#90d0f0','#b8e6f4','#e0f4f0','#fff2dc'],n:[NU,'#e2eef8','#b4d0ea'],m:['#f4faff','#e4f0fa','#cfe2f4','#b8d2ec','#9cc0e2','#84aed8'],ve:'#bcdcf0',vk:.36,so:'#fff8d8',sy:.55},
{ci:['#3c98e0','#64bcf0','#94d6f6','#c4ecf8','#e6f8f8'],n:[NU,'#dcecf8','#9cc8ec'],m:[NU,'#e6f4fc','#cce6f8','#acd4f0','#8cc0e8','#6ca8dc'],ve:'#a8d8f4',vk:.3,so:'#fffcec',sy:.16},
{ci:['#4a90d4','#84b8e0','#c8d8dc','#ffe0b4','#fff0cc'],n:['#fffaec','#fce0c0','#c8b0c8'],m:[k0,'#fff0d4','#fcdcbc','#ecc4b8','#c8a8c0','#a090b8'],ve:'#f0d0b4',vk:.32,so:'#fffbe4',sy:.42},
{ci:['#5474bc','#8c8cc8','#d89cb4','#ffb494','#ffd8a4','#fff0c8'],n:['#fff0d4','#ffc8a4','#cc8ca8'],m:['#fff0cc','#ffdcb0','#fcc09c','#e8a098','#c4849c','#9a70a0'],ve:'#f0b09c',vk:.34,so:'#fffbe0',sy:.72}];
// nube de tres tonos con panza plana; l = [x, y, r]...
let bolas=(l,c)=>{let s=[[0,0,1,c[3]||c[2]],[-.1,-.13,.92,c[1]],[-.2,-.28,.74,c[0]]];for(let [a,b,k,q] of s)for(let [x,y,r] of l)EB(x+a*r-r*k,y+b*r-r*k,r*2*k,r*2*k,q)};
let nube=(x,y,w,c,s)=>{let l=[],n=5+fl(w/16);Fn(n,i=>{let u=i/(n-1),r=w*(.07+.13*sin(PI*u)*(.6+hs(i,s)*.6));l.push([x+w*(.08+.84*u),y-r*.55,r])});bolas(l,c);R(x+2,y-1,w-4,3,c[2]);R(x+w*.14,y+2,w*.7,1,c[2]);R(x+w*.1,y-3,w*.5,2,c[1])};
let PN=560,cielos=(q,h)=>draw(PN,h,()=>{let n=max(5,rd(h/17));Fn(n,i=>{let x=(i*233+hs(i,2)*70)%PN,y=20+(i+.3)/n*(h-26),w=34+hs(i,3)*62;for(let d of [-PN,0,PN])nube(x+d,y,w,q.n,i);for(let d of [-PN,0])Fn(2,j=>R((x+190+j*9)%PN+d,y-9+j*3,40-j*14+hs(i,5)*30,1,mix(q.n[0],q.ci[2],.3)))})});
// un islote lejano: pasto, roca en punta, y su oficio encima
let islote=(x,y,w,k,q,v,s)=>{let c=(a,b=v)=>mix(a,q.ve,b),h=w*.62;
Fn(w,i=>{let u=i/(w-1),d=h*(1-abs(u*2-1)**1.7)*(.62+.38*hs(fl(i/3),s))+3,X=x-w/2+i;R(X,y,1,d,c(hs(fl(i/3),s)>.5?TI:'#a06c56'));R(X,y+d*.45,1,d*.55,c(u>.55?'#7a5060':TO));if(i%5===2)R(X,y+d-1,1,3+hs(i,s)*5,c(PO))});
Fn(w,i=>R(x-w/2+i,y-1,1,3+hs(i,s+3)*3,c(i%4?PA:PO)));R(x-w/2,y-2,w,2,c(PC));
let arb=(a,r)=>{R(x+a,y-r*1.2,2,r*1.2,c(MO));EQ(x+a-r+1,y-r*2.6,r*2,c(PO));EQ(x+a-r+1,y-r*2.6,r*1.5,c(PA))},casa=(a,b,t,r)=>{R(x+a,y-t-2,b,t,c('#fff0dc'));R(x+a+b*.66,y-t-2,b*.34,t,c('#d8c8c8'));pg(c(r),x+a-2,y-t-1,x+a+b/2,y-t-b*.62-2,x+a+b+2,y-t-1);R(x+a+2,y-t+1,2,2,c('#5a7aa0'));R(x+a+b-5,y-5,3,4,c(MO))};
if(k===0){casa(-w*.3,11,8,RO);casa(w*.02,9,6,AZ);arb(w*.3,5)}
if(k===1){pg(c('#fff4e4'),x-5,y-2,x-3,y-21,x+4,y-21,x+6,y-2);R(x+2,y-20,3,18,c('#d8ccd0'));pg(c(RO),x-5,y-20,x+.5,y-27,x+6,y-20);R(x-1,y-7,3,5,c(MO));arb(-w*.32,4);arb(w*.32,5)}
if(k===2){arb(-w*.26,6);arb(w*.1,8);let a=x+w*.34;R(a-3,y-2,6,3,c('#dff4ff',.2));Fn(6,i=>{let n=46+hs(i,s)*40;R(a-3+i,y,1,n*.6,c(i%2?NU:'#a8dcf4',.15));Fx(n*.6,n,3,j=>R(a-3+i+rd(sin(j)*(j/n)*2),y+j,1,2,c(NU,.3)))});EB(a-8,y+60,16,6,q.n[0]+'80')}
if(k===3){Fx(-1,2,1,i=>{R(x+i*w*.27,y-15-(i&1)*4,1,14+(i&1)*4,c(MO))});pg(c(CR),x-w*.27,y-14-4,x-1,y-19,x-1,y-9,x-w*.27,y-8);pg(c(RO),x+1,y-19,x+w*.27,y-18,x+w*.27,y-8,x+1,y-9);arb(w*.4,4)}
if(k===4){casa(-7,14,9,'#8a7ac0');Fx(0,w*.8,3,i=>R(x-w*.4+i,y-4,2,2,c(LV)))}};
let PF=720,UP=210;
// el archipiélago: [x, y, ancho, oficio]; las sogas con lonas los unen
let IL=[[60,-4,58,0],[172,-42,40,1],[262,8,30,3],[352,-26,66,2],[474,-54,34,4],[560,0,52,1],[650,-30,38,3]],IH=[[120,-112,44,2],[300,-140,34,0],[440,-122,28,3],[610,-150,48,4],[30,-172,30,1]];
let archi=(q,alto)=>draw(PF,UP+110,()=>{g.translate(0,UP);let l=alto?[...IH,...IL]:IL;
Fn(9,i=>{let x=hs(i,31)*PF,y=(alto?-170*hs(i,32):-60*hs(i,32))+16,w=12+hs(i,33)*10;islote(x,y,w,9,q,q.vk+.34,i)});
let v=q.vk;Fn(IL.length,i=>{let a=IL[i],b=IL[(i+1)%7],x0=a[0]+a[2]/2-2,x1=b[0]-b[2]/2+2+(i===6?PF:0);for(let d of [0,-PF])for(let j=0;j<=x1-x0;j++){let u=j/(x1-x0),y=a[1]+(b[1]-a[1])*u+sin(PI*u)*11;P(x0+j+d,y,mix(MO,q.ve,v));if(j%9<5&&j>3&&j<x1-x0-6)R(x0+j+d,y+1,1,3,mix(fl(j/9)%2?CR:RO,q.ve,v))}});
l.forEach((a,i)=>{for(let d of [0,-PF])if(!d||a[0]+a[2]>PF-40)islote(a[0]+d,a[1],a[2],a[3],q,v+(i<5&&alto?.1:0),i*7)})});
let NW=560,mar=(q,k)=>draw(NW,k?220:130,()=>{ // mar de nubes: k 0 el del horizonte, 1 el de cerca
let c=q.m;R(0,k?30:12,NW,230,c[k?3:2]);Fn((k?5:4),j=>{let y=k?22+j*34:8+j*j*3+j*9,r=k?22+j*7:7+j*4,n=rd(NW/(r*1.5)),p=NW/n,l=[],e=k?min(5,j+2):j;
Fn(n,i=>l.push([i*p+hs(i,j+k*9)*p*.5,y+hs(i,j+5)*r*.6,r*(.6+hs(i,j+3)*.55)]));
bolas(l.flatMap(([x,Y,a])=>[[x,Y,a],[x+NW,Y,a],[x-NW,Y,a]]),[c[max(0,e-1)],mix(c[max(0,e-1)],c[e],.6),c[e],mix(c[e],c[min(5,e+1)],.5)]);
R(0,y+r*.5,NW,220,mix(c[e],c[min(5,e+1)],.5));Fn(8,i=>{let x=hs(i,j+50)*NW,w=16+hs(i,j+51)*40;for(let d of [-NW,0])R(x+d,y+r*.5+3+hs(i,j+52)*(k?16:6),w,k?2:1,c[max(0,e-1)])})});
});
// globo de paseo y barrilete, a tres cuartos de camino
let globo=(a,b,q)=>draw(27,42,()=>{let c=z=>mix(z,q.ve,q.vk*.55);EB(1,0,25,27,c(a));for(let [x,w] of [[5,5],[16,5]])Fx(1,26,1,y=>{let m=12.5*rz(max(0,1-((y-13)/13.5)**2)),u=(x+w/2-13.5)/12.5;R(13.5+u*m-w/2*m/12.5,y,w*m/12.5,1,c(b))});EB(4,3,6,9,c(cl(a,.4)));Fx(4,26,1,y=>{let m=12.5*rz(1-((y-13)/13.5)**2);R(13.5+m*.6,y,m*.4,1,c(os(a,.3)))});
pg(c(a),7,23,20,23,16,30,11,30);R(10,29,7,1,c(b));L(10,30,11,35,c(MO));L(16,30,15,35,c(MO));R(9,35,9,6,c(MA));R(9,35,9,1,c(ML));R(9,38,9,1,c(MO));R(11,32,2,3,c('#4a5a80'));R(14,31,2,4,c(RO))});
let bari=(a,b,s)=>memo('bar'+a+b+s,()=>draw(13,18,()=>{pg(a,6.5,0,13,6,6.5,16,0,6);pg(b,6.5,0,13,6,6.5,6);pg(b,0,6,6.5,6,6.5,16);if(s){R(6,0,1,16,s);R(1,6,11,1,s)}}));
let cola7=(x,y,a,t,d=1)=>{Fx(1,6,1,i=>{let X=x+d*i*2.4+sin(t*3-i)*1.6,Y=y+i*3.4;R(X,Y,i%2?3:2,2,i%2?a:CR)})}; // la cola de trapos
let va=0,uu=-1e9,tt=0;
ISL.lejos=(F,u,av)=>{
let dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t; // que la luz no salte
let alto=H>W,id=W+'x'+H,k=clamp((va-.06)/.24,0,1)+clamp((va-.5)/.1,0,1)+clamp((va-.66)/.18,0,1),a=min(2,fl(k)),e=k-a,qi=rd(k),hz=rd(F-(alto?84:50)),hc=hz+6,sx=rd(W*(alto?.6:.62));
let capa=(n,f)=>LUZ.map((q,i)=>memo('l'+n+i+id,()=>f(q,i)));
let pone=(c,Q,off,y,x2)=>{let x0=-((rd(off)%Q+Q)%Q);for(let [cv,o] of [[c[a],x2?min(1,2-2*e):1],[c[a+1],x2?min(1,2*e):e]]){if(!cv||o<=0)continue;al(o);Fx(x0,W,Q,x=>D(cv,x,y))}al(1)};
pone(capa('ci',q=>draw(W,H,()=>{GRAD(0,0,W,hc+8,q.ci,q.ci.length*5);R(0,hc+8,W,H,q.ci[q.ci.length-1])})),W,0,0);
let sy=rd(30+(hz-30)*(LUZ[a].sy+((LUZ[a+1]||LUZ[a]).sy-LUZ[a].sy)*e));
pone(capa('so',q=>draw(130,130,()=>{for(let [r,c] of [[64,'16'],[46,'20'],[31,'30'],[21,'50']])EQ(65-r,65-r,r*2,q.so+c);EQ(50,50,30,q.so)})),1e5,65-sx,sy-65,1);
pone(capa('ni',q=>cielos(q,hc)),PN,u*.03+t*2,-6,1);
let mc=capa('m0',q=>mar(q,0));pone(mc,NW,u*.06+t*1.5,hz-8,1);
let ai=capa('ar',q=>archi(q,alto)),ao=u*.11,by=rd(hz-(alto?22:14)+sin(t*.5)*1.4);pone(ai,PF,ao,by-UP,1);
let px=x=>((x-ao)%PF+PF)%PF; // del archipiélago a la pantalla
let fr=fl(t*5)%4,as=memo('as',()=>[0,1,2,3].map(f=>LUZ.map(q=>draw(27,27,()=>{Fn(4,i=>{let b=(i+f/4)*PI/2,c=cos(b),s=sin(b),X=13+c*12,Y=13+s*12;pg(mix(i%2?CR:RO,q.ve,q.vk),13+c*3,13+s*3,X,Y,X-s*5,Y+c*5,13+c*3-s*4,13+s*3+c*4);L(13,13,X,Y,mix(MO,q.ve,q.vk))})}))));
for(let q of alto?[IL[1],IL[5],IH[4]]:[IL[1],IL[5]]){let X=px(q[0]);if(X<W+14)D(as[fr][qi],X-13,by+q[1]-34)}
for(let [i,n] of [[0,40],[3,34],[6,30]]){let q=IL[i],X=px(q[0]-8),Y=by+q[1]-n+sin(t*1.1+i)*3;if(X<W+30){L(X,by+q[1]-4,X+9+sin(t+i)*2,Y+12,'#ffffff90');D(bari([RO,AM,AZ][i/3],CR),X+4+sin(t+i)*2,Y-4);cola7(X+10,Y+11,RO,t+i)}}
let gl=memo('gl'+id,()=>[RO,AM,AZ].map(c=>bari(c,CR))&&[[RO,CR],[AM,k1],[AZ,CR],[k2,CR]].map(([p,b])=>LUZ.map(q=>globo(p,b,q))));
Fn((alto?4:3),i=>{let n=W+70,X=((t*(3+i*1.3)+i*151+40-u*.05)%n+n)%n-35,Y=(alto?[.42,.2,.62,.33][i]*hz:[14,58,34][i])+sin(t*.7+i*2)*4;D(gl[i][qi],X,Y)});
Fn(5,i=>{let X=(t*(9+i%2)+i*13+(i*i%5)*4)%(W+90)-40,Y=(alto?hz*.5:62)+abs(i-2)*5+sin(t+i)*2,f=sin(t*7+i)>0;R(X,Y,2,1,k3);P(X-1,Y+(f?-1:1),k3);P(X+2,Y+(f?-1:1),k3)});
pone(capa('m1',q=>mar(q,1)),NW,u*.24+t*4,F-(alto?6:14),1);
};
/* piezas de las islas (y = pie de cada cosa) */
let PIE=['#e8b890','#b87a54','#7a5040','#f0c8a4'];
// gente de las islas, 21 px sin gorro; la bufanda vuela siempre para el mismo lado. o: p piel, c ropa, m delantal, h gorro, ht 0 aviador 1 paja 2 pañuelo 3 velo de apicultor, bu bufanda, pe pelo, la largo, d lado, br manos, sit, k alto (15 = nene)
let gente=(x,y,o={})=>{let d=o.d||1,n=o.k||21,ne=n<18,p=PIE[o.p||0],c=o.c||VE,T=y-(o.sit?n-6:n),pe=o.pe||'#5a4048',cu=n-15,B=o.br||[[-5,14],[5,14]],pi=o.pa||k3;
{let m=B[0];if(m){L(x-3,T+8,x+m[0],T+m[1],os(c),2);R(x+m[0],T+m[1],2,2,p)}}
if(o.sit){R(x-3+(d<0?-3:0),T+n-8,9,3,pi);R(x+(d>0?4:-6),T+n-8,2,ne?4:7,os(pi))}else{R(x-3,T+n-6,2,6,pi);R(x+1,T+n-6,2,6,os(pi,.15));R(x-3-(d<0?1:0),T+n-1,3,1,MO);R(x+1-(d<0?1:0),T+n-1,3,1,MO)}
R(x-4,T+7,8,cu+2,c);R(x-4,T+7,1,cu+1,cl(c,.25));R(x+3,T+7,1,cu+2,os(c,.22));if(o.fa)pg(o.fa,x-3,T+cu+5,x+3,T+cu+5,x+5,T+n-3,x-5,T+n-3);if(o.m){R(x-2+(d>0?1:0),T+9,5,cu+2,o.m);R(x-2+(d>0?1:0),T+12,5,1,os(o.m,.18))}
EQ(x-4,T,8,p);R(x-4,T,8,2,pe);R(d>0?x-4:x+2,T,2,o.la?9:4,pe);P(x+(d>0?1:-2),T+4,INK);P(x+(d>0?3:-4),T+4,INK);if(o.ba)R(x+(d>0?0:-4),T+6,4,3,o.ba);
if(o.bu){R(x-4,T+7,8,2,o.bu);L(x-4,T+7,x-9,T+5+(o.w||0),o.bu,2);P(x-10,T+5+(o.w||0),cl(o.bu,.4))}
if(o.h){let h=o.h,q=o.ht;if(q===1){EB(x-4,T-3,8,6,h);R(x-7,T+1,14,1,cl(h,.3));R(x-4,T,8,1,o.ci||RO)}else if(q===2){EB(x-4,T-1,8,5,h);R(x-6,T+1,2,2,h);P(x-1,T,NU);P(x+2,T+1,NU)}else if(q===3){EB(x-4,T-3,8,5,h);R(x-7,T,14,1,h);R(x-6,T+1,12,7,'#ffffff70');R(x-6,T+7,12,1,h)}else{EB(x-5,T-1,10,6,h);R(x-(d>0?5:-2),T+2,3,5,h);R(x-4,T+1,8,2,os(h,.3));R(x+(d>0?0:-4),T+1,3,2,'#c8f0f8')}}
{let m=B[1];if(m){L(x+2,T+8,x+m[0],T+m[1],cl(c,.1),2);R(x+m[0],T+m[1],2,2,p)}}};
let nene=(x,y,o={})=>gente(x,y,{k:15,br:[[-4,11],[4,11]],...o});
let GT=['#e09a58','#6a6e8c','#f4ead8','#b0b0c0','#8c6a5a'];
// michi de frente: sentado 16, parado 19. o: c pelo, m chaleco, h gorro, z dormido, br manos
let michi=(x,y,o={})=>{let c=GT[o.c||0],l=cl(c,.5),s=os(c,.3),h=o.pie?19:16,T=y-h;tl(s,2,x+4,y-2,x+8,y-3,x+9,y-9);if(o.pie){R(x-4,y-5,3,5,c);R(x+1,y-5,3,5,c);R(x-4,T+9,8,8,o.m||c)}else EB(x-5,y-9,11,9,o.m||c);if(!o.m)EB(x-2,y-8,5,6,l);
pg(c,x-6,T+5,x-6,T-3,x-1,T+1);pg(c,x+1,T+1,x+6,T-3,x+6,T+5);P(x-5,T,'#e8a0a0');P(x+4,T,'#e8a0a0');EB(x-6,T,12,10,c);R(x-1,T,2,2,s);EB(x-3,T+5,6,4,l);if(o.z){R(x-4,T+4,2,1,INK);R(x+2,T+4,2,1,INK)}else{R(x-4,T+3,1,2,INK);R(x+3,T+3,1,2,INK)}R(x-1,T+5,2,1,'#c8646a');if(o.h){EB(x-3,T-2,6,4,o.h);R(x-4,T+1,8,1,os(o.h,.2))}
(o.br||[]).forEach((m,i)=>{L(x+(i?3:-4),T+10,x+m[0],T+m[1],o.m||c,2);R(x+m[0],T+m[1],2,2,l)})};
let dorm=(x,y,k=0)=>{let c=GT[k],s=os(c,.3);EB(x-8,y-7,16,8,c);R(x,y-7,1,3,s);R(x+3,y-7,1,3,s);tl(s,2,x+7,y-2,x+2,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-5,y-4,2,1,INK);P(x-6,y-2,'#c8646a')};
let cart=(s,x,y,c=AS,f=CR)=>{let w=tw(s)+10,a=rd(x-w/2);R(a-1,y-1,w+2,13,MO);R(a,y,w,11,c);R(a,y,w,1,cl(c,.3));R(a,y+10,w,1,os(c));txt(s,x,y+3,f,1,.5)};
let palo=(x,y,h,w=3,c=MA)=>{R(x,y-h,w,h,c);R(x,y-h,1,h,cl(c,.3));R(x+w-1,y-h,1,h,os(c,.3))};
let mata=(x,y,s,f)=>{Fn(8,i=>L(x,y,x-7+i*2,y-3-hs(i,x)*5*s,i%2?PC:PO));if(f)Fn(3,i=>{P(x-4+i*4,y-5-i%2*2,f);P(x-4+i*4,y-6-i%2*2,cl(f,.5))})};
let soga=(x0,y0,x1,y1,c=ML,k=8)=>{let a=x0,b=y0;for(let i=1;i<=10;i++){let u=i/10,X=x0+(x1-x0)*u,Y=y0+(y1-y0)*u+sin(PI*u)*k;L(a,b,X,Y,c);a=X;b=Y}};
let mur=(x,y,w,h,c=PI2,s=0)=>{R(x,y,w,h,os(c,.35));for(let j=0;j*5<h;j++)for(let a=-hs(j,s)*8,i=0;a<w;i++){let n=6+rd(hs(i,j+s)*7),x0=max(0,rd(a)),x1=min(w,rd(a+n-1)),q=hs(i+3,j*3+s),k=q>.7?cl(c,.22):q<.3?os(c,.12):c;if(x1>x0){R(x+x0,y+j*5,x1-x0,min(4,h-j*5),k);R(x+x0,y+j*5,x1-x0,1,cl(k,.25))}a+=n}};
// hileras de tejas entre los bordes a y b, que se abren k px por fila; r = tejas redondas
let tejas=(y,f,a,b,k,c,d,e,p=4,r)=>{for(let j=0;j<f;j++)Fx(a-f*k-(j%2)*4,b+f*k,8,x=>{let m=(j+1)*k,q=hs(rd(x),j)>.55?d:c;if(x<a-m||x>b+m-6)return;if(r)EB(x,y+j*p,8,p+2,q);else R(x,y+j*p,7,p,q);R(x,y+p-1+j*p,8,1,e)})};
// mojón de amarre: abre y cierra cada isla, con la soga que la ata a la de al lado
let amarre=(x,y,d)=>{palo(x-2,y,24,5);R(x-3,y-25,7,3,ML);R(x-3,y-23,7,1,MO);Fn(3,i=>R(x-3,y-17+i*2,7,1,i%2?RS:CR));L(x,y-16,x+d*9,y-2,ML);mata(x+d*2,y+1,.6)};
let PY=e=>x=>-rd(perfilE(e,x)),velo=(e,w,k='18')=>encima(()=>{Fn(4,i=>Fx(-24,w+24,2,x=>R(x,-perfilE(e,clamp(x,0,w))-60+i*14,2,62-i*14,'#eaf6ff'+k)))}); // aire detrás de lo que se juega
// la isla en corte: borde que se pisa, tierra o madera, y la roca que termina en punta sobre el cielo. o: a,b,c borde; f(x) fondo extra
let isla=(w,h,o={})=>{let s=o.s||1,hon=x=>{let u=x/w,k=fl(x/6),q=fl(x/17);return 24+(o.p||62)*max(0,sin(PI*clamp(u,.001,.999)))**.6*(.66+.34*hs(q,s))+hs(k,s+4)*6};
Fn(w,x=>{let d=rd(hon(x)),k=hs(fl(x/6),s+4),q=hs(fl(x/17),s);
Fx(3,d,1,y=>{let v=y/d,e=fl((y+sin(x*.05+s)*3+k*3)/9);let c=[CL,CB,TI,'#a06a58',TO,k4,TP,'#5c4858'][min(7,e+(v>.8?1:0))];if(k>.7)c=mix(c,CL,.14);else if(k<.28)c=mix(c,k5,.2);if(x%6===0&&hs(x,fl(y/11))>.4)c=mix(c,k5,.22);if(y>d-3)c=mix(c,'#8a90c0',.3);P(x,y,c)});
if(x%11===3)R(x,d-1,1,3+q*9,PO)});
Fn(w/13,i=>{let x=6+hs(i,s+7)*(w-18),y=20+hs(i,s+8)*(hon(x+4)-36);if(hon(x)<34)return;let r=5+hs(i,s+9)*7;EB(x,y,r,r*.7,k6);EB(x,y,r-1,r*.55,PI2);R(x+2,y+1,r*.4,1,PI3)});
if(o.f)o.f(hon);
if(o.t===1){R(0,3,w,6,MA);for(let x=0,i=0;x<w;i++){let n=11+fl(hs(i,s)*8);R(x,3,n-1,5,i%3?MA:'#b88658');R(x,3,n-1,1,ML);P(x+2,5,MO);R(x+n-1,2,1,6,MO);x+=n}R(0,8,w,2,MO);Fx(8,w,34,x=>{R(x,10,5,7,MO);R(x,10,1,7,MA)})}
else if(o.t===2){for(let x=0,i=0;x<w;i++){let n=12+fl(hs(i,s)*9);R(x,3,n-1,6,i%3?PI3:'#d4c4b0');R(x,8,n-1,1,PI2);R(x+n-1,2,1,7,PI1);x+=n}for(let x=0;x<w;x++)if(hs(fl(x/5),s)>.5)R(x,9,1,2+hs(x,s)*4,PO)}
else Fn(w,x=>{let n=5+hs(x,s)*4+(hs(fl(x/4),s)>.7?3:0);R(x,3,1,n,PA);R(x,3+n*.6,1,n*.4,PO);if(x%3===0)P(x,3,PC)});
R(0,0,w,1,o.a||'#f8ffd8');R(0,1,w,1,o.b||'#d0f09c');R(0,2,w,1,o.c||'#98d070')};
// el atardecer tiñe la escena entera: una silueta horneada por escena
let tinte=(id,w)=>{let e=ISL.esc[id],c=memo('tn'+id,()=>{let up=150;Fx(0,w,4,x=>up=max(up,150+rd(perfilE(e,x))));let p=draw(w,190,()=>e.piso(w,190)),v=draw(w+48,up+210,()=>{g.translate(24,up);e.fondo(w);for(let q of e.piezas||[]){let k=q.f();D(k,q.x,1-k.height-perfilE(e,q.x+20))}Fx(0,w,2,x=>g.drawImage(p,x,0,2,190,x,-rd(perfilE(e,x+.5)),2,190));encima(()=>R(-24,-up,w+48,up+210,'#ff8a5c'))});v.up=up;return v}),k=clamp((va-.52)/.3,0,1)*.2;
if(k>.01){let a=g.globalAlpha;al(a*k);D(c,-24,-c.up);al(a)}};
ISL.tinte=tinte;
// lona de rebote: aro de madera, tela tensa que se hunde, resortes a la vista y una piedra que flota
let lona=(w,a,b)=>S(w,30,()=>{let m=w/2;
for(let x of [rd(w*.2),rd(w*.8)-5,rd(m)-3])Fn(4,i=>{R(x,9+i*3,6,1,'#f4f6ff');R(x+(i%2?3:0),10+i*3,3,1,k7);R(x+(i%2?0:3),11+i*3,3,1,'#c4d0ec')});
pg(TI,w*.12,21,w*.88,21,w*.74,26,w*.56,30,w*.4,30,w*.24,26);pg(TO,w*.5,24,w*.86,22,w*.72,26,w*.56,30,w*.46,30);R(w*.1,19,w*.8,3,PA);R(w*.1,19,w*.8,1,PC);Fx(0,w*.7,5,i=>R(w*.14+i,22,1,1+i%3,PO));
Fn(w,i=>{let u=i/(w-1),d=2+7*sin(PI*u);R(i,1,1,d,fl(u*8)%2?a:b);P(i,d,os(fl(u*8)%2?a:b,.3))});
R(0,1,3,6,ML);R(w-3,1,3,6,ML);R(0,5,3,2,MO);R(w-3,5,3,2,MO);R(0,0,w,1,CREAM);R(0,1,w,1,NU)});

/* lavanda: terrazas de lavanda en la ladera, el secadero, las colmenas y el alambique de cobre */
// planta en hilera: tallo gris verdoso y espigas
let espiga=(x,y,s)=>{R(x,y-3,1,3,'#7a9a7c');R(x-1,y-6,2,4,s>.5?LV:LO);P(x,y-7,LC);P(x-1,y-5,s>.3?LC:LV)};
let ramo=(x,y)=>{L(x,y,x,y+4,'#8aa078');R(x-2,y+3,5,1,CR);pg(LO,x-1,y+4,x+2,y+4,x+4,y+12,x-3,y+12);Fn(9,i=>P(x-3+hs(i,x)*7,y+6+hs(i,y+x)*7,i%2?LC:LV))}; // atado cabeza abajo
let colmena=(x,y,c,n=2)=>{R(x+1,y-3,2,3,MO);R(x+10,y-3,2,3,MO);Fn(n,i=>{R(x,y-10-i*7,13,7,i%2?cl(c,.4):c);R(x+10,y-10-i*7,3,7,os(c,.2));R(x,y-4-i*7,13,1,os(c,.3));R(x+4,y-8-i*7,4,1,MO)});R(x-1,y-5-n*7,15,2,PI3);R(x-1,y-4-n*7,15,1,PI2);R(x+3,y-4,6,1,INK);R(x+4,y-6-n*7,4,2,PI2)};

let E1={w:404,perfil:[[116,34,60,4]],cruce:{id:'lav',t:'rebota',n:3,f:w=>lona(w,LV,CR)},
fondo(w){let e=E1,py=PY(e),Y=-34;
// la ladera: tres terrazas; las hileras se juntan hacia arriba
let cum=x=>-138+rz(clamp((214-x)/126,0,1))*96+max(0,x-330)*.42-3*sin(x*.05);D(draw(w+24,190,()=>{g.translate(0,180);
Fx(88,w,1,x=>R(x,cum(x),1,-cum(x),'#8cb890'));
Fx(-12,15,1,i=>{let a=246+i*9,b=246+i*25;pg(i%2?'#a48cd0':'#9078c0',a-2.6,-132+i*i*.12,a+2.6,-132+i*i*.12,b+7,-34,b-7,-34)});
for(let k=0;k<3;k++){let y=-108+k*26;Fx(100,w,1,x=>{let yy=y+3*sin(x*.03+k);if(yy<cum(x)+4)return;R(x,yy,1,5,x%7<1?'#8a7a7c':hs(fl(x/7),k)>.5?PI2:PI1);R(x,yy,1,1,PI3);R(x,yy+5,1,2,'#6a5a94')});
Fx(104+k*3,w,4+k,x=>{let yy=y+3*sin(x*.03+k);if(yy<cum(x)+8)return;espiga(x,yy+1,hs(x,k))})}
sobre('destination-out',()=>{Fn(w+24,x=>{R(x,-180,1,x<88||x>=w?190:180+cum(x),k8);R(x,py(clamp(x,0,w)),1,190,k8)})});Fx(88,w,1,x=>{let c=cum(x);R(x,c-1,1,3,PC);if(x>w-5){R(x,c,1,-34-c,x>w-3?k4:TO)}})}),0,-180);
Fx(116,w,5,x=>espiga(x+hs(x)*2,py(x)-1,hs(x,4)));
// cabañita de piedra y molinetes espantapájaros en lo alto
mur(290,-142,24,14,PI1,2);pg('#7c8cb4',286,-141,302,-153,318,-141);pg('#94a4c8',286,-141,302,-153,302,-141);R(298,-136,6,8,MO);R(308,-138,3,3,AM);
EB(326,-150,20,16,PO);EB(326,-151,15,12,PA);R(335,-138,2,9,MO);
// colmenas pintadas en la segunda terraza y la apicultora con su ahumador
for(let [x,c] of [[280,'#7ac4c0'],[296,RO]])colmena(x,-34,mix(c,'#d8e4f0',.22),x%4?1:2);for(let [x,c] of [[214,AM],[230,'#8ab4e4'],[246,RO]])colmena(x,-107+rd(3*sin(x*.03)),mix(c,'#d8e4f0',.3),1);
// secadero: estructura abierta de madera con atados colgando del techo
R(6,-74,104,74,'#7a6484');Fx(8,108,9,x=>R(x,-74,1,74,'#6a5478'));R(6,-40,104,1,'#6a5478');Fn(2,j=>Fn(11,i=>ramo(13+i*9+j*4,-72+j*15)));R(6,-58,104,1,MO);
pg('#6c7cac',-2,-72,22,-104,98,-104,118,-72);tejas(-104,8,22,98,2.6,'#7888b8','#8898c4','#5a6898');R(20,-106,80,3,'#a4b4d8');R(-3,-73,122,3,MO);R(-3,-73,122,1,ML);
for(let x of [5,54,106]){palo(x,0,71,5);L(x+4,-60,x+13,-70,MA,2);L(x,-60,x-8,-70,MA,2)}
cart(W3('LAVANDA','LAVENDER','LAVANDA'),57,-93,LO,CR);
R(12,-15,40,3,ML);R(12,-12,40,1,MO);R(14,-12,3,12,MA);R(47,-12,3,12,MA);Fn(4,i=>{pg(LV,16+i*8,-15,22+i*8,-15,21+i*8,-21,17+i*8,-21);R(17+i*8,-17,5,1,CR)});
{let x=78;pg(MA,x-12,-11,x+13,-11,x+10,0,x-9,0);Fn(6,i=>R(x-11+i*4,-10+i%2*4,3,2,ML));R(x-13,-12,27,2,ML);Fn(8,i=>espiga(x-10+i*3,-11,hs(i,2)));michi(x+1,-11,{c:2,z:1})}
// alambique: horno de ladrillo, olla de cobre, cuello de cisne y barril de agua fría, bajo un toldo
{let x=318;R(x,Y-22,34,22,'#b8685c');Fn(5,j=>Fn(5,i=>R(x+i*8-(j%2)*4+(i||j%2?0:0),Y-22+j*5,7,4,hs(i,j)>.5?'#c87a68':'#a85c58')));R(x-6,Y-22,6,22,'#8cb890');R(x-6,Y,2,2,PA);R(x+9,Y-13,15,13,'#5a3444');EB(x+9,Y-17,15,12,'#5a3444');pg('#ff9a4a',x+11,Y,x+13,Y-8,x+16,Y-4,x+18,Y-10,x+22,Y);pg(AM,x+14,Y,x+17,Y-5,x+20,Y);R(x-2,Y-24,38,3,PI3);
EB(x+1,Y-50,32,28,CB);EB(x+4,Y-48,14,18,'#e89c6c');R(x+3,Y-34,28,10,CB);R(x+3,Y-34,4,10,'#e89c6c');R(x+26,Y-44,5,20,CD);R(x+1,Y-37,32,2,CD);Fn(8,i=>P(x+3+i*4,Y-36,'#ffd0a0'));pg(CB,x+8,Y-48,x+26,Y-48,x+21,Y-58,x+13,Y-58);R(x+13,Y-61,8,3,CD);
tl(CB,4,x+17,Y-61,x+20,Y-69,x+30,Y-71,x+42,Y-60,x+48,Y-46);tl(CL,1,x+16,Y-62,x+19,Y-70,x+29,Y-72,x+42,Y-61);
R(x+39,Y-44,20,34,MA);Fn(5,i=>R(x+39+i*4,Y-44,1,34,MO));R(x+38,Y-39,22,2,PI2);R(x+38,Y-18,22,2,PI2);R(x+40,Y-44,18,3,'#a8dcf4');R(x+41,Y-10,3,10,MO);R(x+54,Y-10,3,10,MO);R(x+59,Y-22,5,2,CB);R(x+62,Y-20,2,3,CB);R(x+60,Y-10,7,10,'#c8b0f0');R(x+62,Y-13,3,3,ML);R(x+60,Y-10,2,10,'#e8dcff')}
for(let x of [308,390]){palo(x,Y,84,3)}Fn(11,i=>{let c=i%2?CR:LV;pg(c,304+i*8.4,Y-84,312.4+i*8.4,Y-84,312.4+i*8.4,Y-74,304+i*8.4,Y-74);EB(304+i*8.4,Y-77,8,6,c)});pg(cl(LV,.3),304,Y-84,316,Y-93,386,Y-93,397,Y-84);Fn(5,i=>pg(CR,320+i*14,Y-93,327+i*14,Y-93,329+i*14.6,Y-84,321+i*14.6,Y-84));
soga(110,-66,308,Y-78,ML,10);Fx(1,10,1,i=>{let u=i/10,x=110+198*u,y=-66+(Y-12)*u+sin(PI*u)*10;ramo(x,y)});
amarre(6,0,1);amarre(w-7,Y,-1);
velo(e,w)},
piso(w,h){isla(w,h,{s:3,f:hon=>{ // raíces de lavanda y un tarro de miel olvidado
Fn(26,i=>{let x=20+i*14.5,n=8+hs(i,3)*16;tl('#d8c0a0',1,x,8,x+(i%2?3:-3),8+n*.5,x+(i%3-1)*3,8+n)});
EB(218,38,36,26,'#4c3a50');EB(221,41,30,20,'#5c4660');Fn(4,j=>Fn(5,i=>{let X=222+i*6+(j%2)*3,Yy=42+j*5;if(abs(X-235)+abs(Yy-49)*1.3<18){EB(X,Yy,6,5,'#e8a040');EB(X+1,Yy+1,4,3,hs(i,j)>.35?AM:'#a86c38')}}))}})},
vivo(w,t){let n=fl(t*2)%2,m=fl(t*1.4)%2,Y=-34;
DW('la'+m,40,34,()=>gente(20,33,{c:'#e8b86c',fa:'#7a6ab8',h:k9,ht:1,ci:LO,p:1,la:1,br:m?[[-8,12],[-7,9]]:[[-9,14],[-5,14]],d:-1}),40,-33);if(m)DW('lr',9,14,()=>ramo(4,0),46,-29);
DW('ap'+n,44,34,()=>{gente(26,33,{c:'#f4f0e4',pa:'#e8e0d0',h:k9,ht:3,p:0,d:-1,br:[[6,13],[-9,12]]});R(12,21,5,7,PI2);pg(PI1,12,21,17,21,13-n,17);R(17,22,3-n,5,RS)},240,-67);
Fn(4,i=>{let u=(t*.5+i/4)%1;EQ(252-u*12+sin(u*7+i)*2,-54-u*16,3+u*4,i%2?'#ffffff60':'#ffffff48')});
DW('de'+n,40,46,()=>{gente(14,45,{c:'#b85c7c',m:CR,h:'#5a4a78',ht:2,p:2,br:[[9,8],[11,6+n*2]],bu:AM,w:n});L(24-n,20,28+n,38,MA)},300,Y-46);
Fn(5,i=>{let u=(t*.3+i/5)%1;EQ(352-u*26+sin(u*8+i)*4,Y-62-u*48,5+u*8,i%2?'#c4a8ec50':'#e8dcff50')}); // vapor lila
if(t%1.4<.8)R(381,Y-17+(t%1.4)*8,1,2,'#c8b0f0');
Fn(9,i=>{let x=286+sin(t*(1.1+i*.13)+i*2.3)*(20+i*3),y=-76+sin(t*(1.7+i*.1)+i)*12;R(x,y,2,1,i%3?AM:'#5a4048');P(x+(fl(t*14+i)%2),y-1,NU)}); // abejas a su tamaño
let f=fl(t*8)%4;for(let [x,y] of [[232,-138],[348,-132]])DW('mo'+f,15,28,()=>{R(7,7,1,21,MA);Fn(4,i=>{let b=(i+f/4)*PI/2;pg(i%2?RO:CR,7.5,7.5,7.5+cos(b)*7.5,7.5+sin(b)*7.5,7.5+cos(b+.8)*5,7.5+sin(b+.8)*5)})},x,y-20);
tinte('lavanda',w)},
piezas:[{x:184,f:()=>S(66,54,()=>{ // carrito de colmenas: caja larga de dos cuerpos y, arriba, una más
let cj=(x,y,w,h,c)=>{R(x,y,w,h,c);R(x+w-5,y,5,h,dk(c,.2));R(x,y+h-1,w,1,dk(c,.35));R(x+w/2-7,y+3,13,2,dk(c,.5));R(x+2,y+2,2,h-4,lt(c,.4))};
cj(2,29,30,8,ka);cj(33,29,31,8,'#48b8b0');cj(2,37,30,8,kb);cj(33,37,31,8,'#f0644c');R(0,45,66,3,'#a86c40');R(0,45,66,1,'#e8a868');for(let x of [6,48]){EQ(x,43,12,kc);EQ(x+2,45,8,'#d89858');EQ(x+4,47,4,kc)}
cj(24,7,32,9,'#a078e0');cj(24,16,32,10,kb);for(let [x,y] of [[35,20],[44,20],[39,18]])EQ(x,y,4,'#ffb030');
R(0,26,66,1,CREAM);R(0,27,66,2,'#c8a080');R(22,2,36,1,CREAM);R(22,3,36,4,'#d8b890');R(22,6,36,1,kd)}),pl:[[0,66,28],[22,58,52]]}],
obst:[
{b:'rl',v:32,x:300,n:8,fps:9,f:i=>memo('rol',()=>giro(8,(u,v,rr)=>{let a=Math.atan2(v,u),r=rz(rr);return r>6.6?(fl(a*3+9)%3?'#8a50d8':'#c49cff'):abs(v)<1.1?'#ffd84a':sin(r*2.6+a)>.2?'#a870f0':'#5a349c'}))[i]}, // rollo de lavanda atado con cinta
{b:'st',x:60,f:()=>S(14,16,()=>{ // tarro de miel con tapa de tela y cucharón
L(10,0,8,5,'#b87a44',2);R(9,0,4,3,'#d89a5c');EB(0,5,14,11,'#ff9e1c');EB(1,6,6,8,'#ffc84a');R(3,13,8,3,'#e07c10');R(2,3,10,3,ke);R(1,5,12,2,ke);Fn(3,i=>P(3+i*3,4,NU));R(4,9,6,4,kb);R(5,10,4,2,'#ffb82c')})},
{b:'hp',x:150,n:2,v:24,bh:15,per:.85,hb:[13,12],f:i=>S(19,17,()=>{ // liebre con sombrero de paja
let c='#c88a5c',l='#f8e4cc';EB(5,7-i,12,9,c);EQ(15,8-i,4,l);if(i){R(3,14,5,2,l);R(14,13,5,2,c)}else{R(3,14,4,3,l);R(11,14,6,3,c)}EB(0,4,9,8,c);EB(0,8,5,4,l);R(5,0,2,6,c);R(8,1,2,6,c);P(5,1,'#f0a0a0');P(2,7,INK);P(0,9,'#e0607c');R(0,4,10,1,'#ffe07a');R(2,2,5,2,'#ffe07a');R(2,4,5,1,ke);R(3,11,3,2,'#8a50d8')})}
]};
ISL.esc.lavanda=E1;

/* velas: el telar que mueve el viento, las tinas de teñir y la vela enorme que se cose colgada del mástil */
let SA=RO,tina=(x,y,c,w=36)=>{let h=20;Fn(w,i=>{let u=i/(w-1);R(x+i,y-h+2,1,h-3+rd(3*sin(PI*u)*.6),i%6===0?MO:u<.2?ML:u>.78?'#8a6048':MA)});R(x,y-h+7,w,2,PI2);R(x,y-6,w,2,PI2);EB(x-1,y-h-3,w+2,8,ML);EB(x+1,y-h-2,w-2,6,os(c,.25));EB(x+3,y-h-1,w-6,4,c);R(x+7,y-h,8,1,cl(c,.5));for(let a of [.3,.62])R(x+w*a,y-h+3,3,6+a*6,c)};
let rodillo=(x,y)=>{EQ(x-5,y-5,11,MO);EQ(x-4,y-4,9,ML);EQ(x-1,y-1,3,MO)};
// cinta de tela entre dos puntos, con panza
let tela=(x0,y0,x1,y1,k,a,c)=>{let n=abs(x1-x0)+abs(y1-y0);for(let i=0;i<=n;i++){let u=i/n,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u+sin(PI*u)*k;R(x-a/2,y,a,2,(fl(u*9)%2)?c:cl(c,.12));P(x-a/2,y,cl(c,.5));P(x+a/2-1,y,os(c,.3))}};
// la vela grande: paños cosidos que se inflan; n = pose del viento
let vela3=n=>draw(118,112,()=>{let A=y=>26+66*(.55+.45*y/104)+13*sin(PI*y/104+n*.35)+3*sin(y*.12+n*2.1);
Fn(104,y=>{let a=8,b=A(y),q=fl(y/17.4);Fx(rd(a),b,1,x=>{let u=(x-a)/(b-a),f=sin(u*7+y*.03-n*2.1);let c=[CR,SA,CR,AZ,CR,SA][q];if(f>.75)c=cl(c,.3);else if(f<-.6)c=os(c,.14);if(u>.93)c=os(c,.22);P(x,y,c)});if(y%17===16)Fx(rd(a)+2,b-2,4,x=>R(x,y,2,1,'#c89a7a'))});
// el emblema: un barrilete con cola
let q=34+n;pg(AM,q+12,38,q+25,50,q+12,70,q-1,50);pg(k1,q+12,38,q+25,50,q+12,50);pg(k1,q-1,50,q+12,50,q+12,70);Fn(5,i=>pg(i%2?CR:AM,q+12+i*4,73+i*3,q+16+i*4,71+i*3,q+15+i*4,76+i*3));
L(8,0,8,104,ML)});
let rotor=f=>draw(65,65,()=>{EQ(6,6,53,MO);sobre('destination-out',()=>EQ(8,8,49,k8));Fn(8,i=>{let b=(i+f/4)*PI/4,c=cos(b),s=sin(b);L(32,32,32+c*29,32+s*29,MA,2);pg(i%2?CR:SA,32+c*8,32+s*8,32+c*31,32+s*31,32+cos(b+.42)*27,32+sin(b+.42)*27,32+cos(b+.5)*10,32+sin(b+.5)*10);L(32+c*31,32+s*31,32+cos(b+.42)*27,32+sin(b+.42)*27,i%2?'#d8b8a0':RS)});EQ(27,27,11,MO);EQ(29,29,7,AM)});
let E2={w:424,perfil:[[238,-32,54,4]],cruce:{id:'vel',t:'rebota',n:2,f:w=>lona(w,SA,CR)},
fondo(w){let e=E2,py=PY(e),Y=32;
// taller del telar: entramado de madera, abierto de frente
R(6,-88,92,88,'#8a7088');Fx(8,98,8,x=>R(x,-88,1,88,'#7a6078'));EQ(66,-80,22,'#a8d8ec');R(66,-70,22,12,'#a8d8ec');R(76,-80,2,22,MO);R(66,-68,22,2,MO);
R(2,-50,60,3,MO);Fn(7,i=>{let c=[SA,AM,AZ,k2,LV,k1,CR][i];EQ(8+i*8,-58,8,os(c,.2));EQ(9+i*8,-57,5,cl(c,.15));P(11+i*8,-55,MO)});
Fn(6,i=>{let c=[AZ,CR,SA,k2,AM,LV][i];R(10+i*8,-72,6,8,os(c,.18));R(10+i*8,-73,6,1,ML);R(10+i*8,-64,6,1,ML)});R(6,-63,54,2,MO);
pg('#b86858',-4,-86,16,-110,90,-110,108,-86);tejas(-110,6,16,90,3,'#c47460','#d08068','#984e50',4,1);R(-5,-87,115,4,MO);R(-5,-87,115,1,ML);
for(let x of [3,94]){palo(x,0,84,6);L(x+5,-72,x+15,-84,MA,2)}
// telar: urdimbre, peine y rollo
for(let x of [16,62]){palo(x,0,46,4,ML)}R(14,-47,54,4,MA);R(14,-47,54,1,cl(ML));rodillo(18,-6);rodillo(64,-6);Fn(20,i=>L(21+i*2,-43,21+i*2,-14,i%2?CR:PI3));R(20,-24,42,11,CR);Fn(5,i=>R(20,-23+i*2,42,1,i%2?PI3:NU));R(18,-29,46,3,MA);R(18,-29,46,1,ML);R(18,-13,46,4,MO);
// poste del molinete y correa hasta el telar
palo(44,-108,22,5);L(47,-118,24,-46,MO);L(51,-118,30,-46,MO);cart(W3('TELAR','LOOM','TEAR'),36,-85,AS,CR);
// la tela: sale cruda, baja a la tina roja y sube teñida
tela(66,-46,104,-96,4,8,CR);palo(103,0,98,4);rodillo(105,-98);tela(110,-98,122,-22,0,10,CR);tina(108,0,SA);
palo(150,0,112,4);rodillo(152,-112);tela(130,-22,148,-110,2,10,SA);tela(157,-112,231,-92,14,10,SA);palo(230,0,96,4);rodillo(232,-94);
// paños teñidos secándose entre los postes, y la escalerita de las tintoreras
for(let [x,c,n] of [[162,AM,44],[181,k2,38],[200,AZ,48]]){let y=-94+14*sin((x-157)/74*PI)+(x-157)*.27;Fn(16,i=>{let m=n+3*sin(i*.7+x);R(x+i,y,1,m,i%5===0?os(c,.2):i%5===2?cl(c,.22):mix(c,'#dcecf4',.1));P(x+i,y+m-1,os(c,.3))});R(x+1,y-1,2,4,MO);R(x+13,y-1,2,4,MO)}
// el mástil de la vela grande, su verga, y el taller de abajo
palo(302,Y,176,7);EQ(300,-150,11,AM);for(let y of [-20,-60,-100]){R(300,y,11,3,PI2)}R(296,-116,104,4,MA);R(296,-116,104,1,ML);Fn(9,i=>R(306+i*10,-113,2,5,CR));soga(305,-146,398,-115,ML,-4);soga(305,-146,240,-94,ML,8);soga(416,Y-16,392,-14,ML,4);
tina(322,Y,AZ,34);tina(360,Y,AM,34);Fn(3,i=>{let c=[SA,AZ,AM][i];R(398,Y-7-i*7,20,7,os(c,.12));R(398,Y-7-i*7,20,2,cl(c,.2));EQ(414,Y-7-i*7,6,CR);P(416,Y-5-i*7,MO)});
Fx(236,296,8,x=>{palo(x,py(x)+1,14,2);});Fx(238,294,1,x=>R(x,py(x)-13,1,2,ML));
amarre(6,0,1);amarre(w-6,Y,-1);velo(e,w)},
piso(w,h){isla(w,h,{t:1,s:8,p:58,a:'#fff8e0',b:'#f0d0a0',c:'#d0a070',f:hon=>{ // los caños de las tinas y las manchas de años de trabajo
for(let [x,c] of [[124,SA],[338,AZ],[376,AM]]){R(x,8,7,30,PI2);R(x,8,2,30,PI3);R(x-2,16,11,3,k6);R(x-2,30,11,3,k6);EB(x-3,36,13,8,k5);Fx(40,hon(x),1,y=>R(x+1+(y>>3)%2,y,5,1,y%4?c:cl(c,.4)))}}});
Fn(34,i=>{let x=104+hs(i,2)*310,c=[SA,AM,AZ,k2][i%4];R(x,3,3+hs(i,3)*5,2,c);if(i%3===0)R(x+1,5,2,3+hs(i,4)*4,c)})},
vivo(w,t){let n=fl(t*2)%2,Y=32,f=fl(t*6)%4;
DM('ro'+f,()=>rotor(f),14,-151);let v=fl(t*2.4)%4;DM('ve'+(v===3?1:v),()=>vela3(v===3?1:v),300,-112);
DW('te'+n,44,34,()=>{R(12,26,16,3,ML);R(14,29,2,5,MO);R(24,29,2,5,MO);gente(20,32,{sit:1,c:'#5a8ab8',p:0,la:1,pe:CB,d:1,bu:SA,w:n,br:[[7,7],[n?12:7,9]]});R(n?31:26,17,5,2,MO)},18,-33);
DW('ti'+n,40,48,()=>{gente(26,47,{c:CR,m:SA,p:2,d:-1,h:AM,ht:2,br:[[-6,10],[-8,8-n*2]]});L(20-n*2,30,10+n*3,47,MA,2)},136,-48-0);
for(let [x,c,k] of [[124,SA,0],[338,AZ,1],[376,AM,2]]){let y0=(x>240?Y:0)+44;Fn(4,i=>{let u=(t*.9+i/4+k*.3)%1;R(x+1+i%3,y0+u*u*74,i%2?3:5,10,i%2?c:cl(c,.35))})} // la tintura cae al vacío
// la costurera en su silla colgante, y el michi que sostiene el carretel
let s=rd(sin(t*.9)*2);L(356,-112,356+s,-66,ML);L(368,-112,368+s,-66,ML);DW('co'+n,40,34,()=>{gente(16,30,{sit:1,c:'#8a6ab8',fa:'#e8c0d8',p:3,h:SA,ht:2,d:-1,br:[[-7,9],[-9-n*2,12-n*4]]});R(7,27,20,2,MA)},346+s,-76);
DW('mi'+n,30,30,()=>{michi(14,29,{pie:1,c:0,m:AZ,br:[[-7,14],[8,5-n]]});EQ(18,9-n,8,AM);EQ(20,11-n,4,MO)},392,Y-49);
tinte('velas',w)},
piezas:[{x:166,f:()=>S(62,54,()=>{ // rollos de tela apilados sobre un caballete
let ro=(x,y,w,c)=>{R(x,y,w,12,c);R(x,y+1,w,2,lt(c,.4));R(x,y+9,w,3,dk(c,.25));Fx(6,w-10,9,i=>R(x+i,y,1,12,dk(c,.14)));EB(x+w-9,y,9,12,kb);EB(x+w-7,y+2,6,8,c);EB(x+w-5,y+4,3,4,kc)};
ro(0,30,62,kf);ro(0,42,62,'#2f7ad8');ro(16,6,42,'#ffc02c');ro(16,17,42,'#20a890');R(0,29,62,1,kd);
R(0,26,62,1,CREAM);R(0,27,62,3,kg);R(14,2,46,1,CREAM);R(14,3,46,3,kg);R(14,5,46,1,kd);R(2,50,58,4,'#a86c40');R(2,50,58,1,kg)}),pl:[[0,62,28],[14,60,52]]}],
obst:[
{b:'rl',v:34,x:90,n:8,fps:10,f:i=>memo('car',()=>giro(8,(u,v,rr)=>rr>46?'#ffd890':rr<5?'#7a3a30':abs(u)<1.2||abs(v)<1.2?'#d88a40':(u>0)===(v>0)?'#18b4a0':'#ffe8b0'))[i]}, // tapa de carretel
{b:'wk',v:22,x:270,n:2,fps:5,hb:[16,13],f:i=>S(21,17,()=>{ // ovejita que se cayó en la tina
EB(5,2,15,11,'#ff5a8c');for(let [a,b] of [[5,3],[9,1],[14,2],[17,6],[7,8],[13,8]])EQ(a,b,5,a%2?'#ff86aa':'#ff5a8c');EB(6,9,13,4,'#d03a70');for(let a of [7,15])R(a+(i?1:-1),12,3,5,'#4a3a4c');EB(0,4,8,8,'#fff0dc');R(6,5,3,2,'#e8c0a8');EB(1,2,7,4,'#ff86aa');P(2,7,INK);P(0,9,'#d06070')})},
{b:'st',x:206,f:()=>S(14,15,()=>{ // balde de tintura con brocha
L(9,0,6,7,'#ffd070',2);R(8,0,3,2,'#c87a40');pg('#e8ecf8',0,5,14,5,12,15,2,15);R(1,8,12,2,'#7a88b8');EB(0,3,14,5,'#8a96c0');EB(1,4,12,3,kh);R(3,6,3,7,kh);R(9,6,2,4,kh);R(3,6,1,6,'#80b8ff')})}
]};
ISL.esc.velas=E2;

/* escuelita: la escuela atada con sogas y el recreo en las camas elásticas. Cada chico salta con su cuerda de seguridad */
// cama elástica del fondo: aro en perspectiva, patas y resortes
let cama=(x,y,w,c)=>{for(let a of [2,w/2-1,w-5]){R(x+a,y-12,3,12,PI2);R(x+a-1,y-1,5,1,PI1)}EB(x-1,y-20,w+2,14,os(c,.1));EB(x-1,y-21,w+2,13,cl(c,.25));EB(x+3,y-19,w-6,9,ki);EB(x+5,y-18,w-10,7,'#7484b4');Fn(7,i=>R(x+7+i*(w-14)/7,y-16+(i%2),3,1,'#94a4cc'))};
let salta=(k,p)=>memo('sa'+k+p,()=>draw(34,34,()=>{let b=[[[-8,0],[8,0]],[[-8,11],[8,11]],[[-7,3],[7,3]]][p],o=[{c:SA,p:0,pe:CB,la:1},{c:AM,p:2,pa:'#8a5a8a'},{c:k2,p:1,h:AZ}][k];
if(k===3){michi(17,p===1?28:26,{pie:1,c:2,m:AZ,br:b.map(([a,q])=>[a,q+3])});return}
nene(17,p===1?29:27,{...o,br:b});if(p===2){R(12,25,4,3,o.pa||k3);R(18,25,4,3,o.pa||k3)}}));
let mochi=(x,y,c)=>{EB(x-4,y-9,9,9,c);R(x-4,y-5,9,5,c);R(x-3,y-4,7,3,cl(c,.3));R(x-1,y-11,3,2,os(c))};
let E3={w:416,
fondo(w){
// la escuela: listones color crema, techo rojo, torre con campana y veleta
R(10,-62,124,62,kj);Fx(-58,0,5,y=>R(10,y,124,1,kk));R(124,-62,10,62,'#d8c0b4');R(8,-8,128,8,'#c89c84');R(8,-8,128,1,PI3);
pg('#d0604c',0,-60,18,-88,126,-88,144,-60);tejas(-88,7,18,126,2.4,'#d46850','#e07c60','#a84848',4,1);R(16,-90,112,3,'#f0a080');R(-1,-61,146,4,CR);R(-1,-58,146,1,PI2);
R(56,-122,32,36,kj);R(80,-122,8,36,'#d8c0b4');Fx(-118,-88,5,y=>R(56,y,32,1,kk));pg('#d0604c',50,-121,72,-142,94,-121);pg('#e88868',50,-121,72,-142,72,-121);R(49,-122,46,3,CR);EB(62,-115,20,18,'#7a6a98');R(62,-107,20,14,'#7a6a98');R(60,-93,24,2,CR);R(71,-150,2,10,MO);
cart(W3('ESCUELA','SCHOOL','ESCOLA'),72,-79,AS,CR);
// puerta y ventanas con lo que hicieron los chicos
R(60,-36,26,36,CR);R(62,-34,22,34,VE);R(73,-34,1,34,os(VE,.4));for(let x of [64,75]){R(x,-31,7,11,'#bce4ec');R(x,-15,7,11,os(VE,.2))}R(58,-2,30,2,PI2);R(70,-17,2,2,AM);R(82,-17,-2,2,AM);
for(let [x,k] of [[20,0],[100,1]]){R(x-2,-48,28,26,CR);R(x,-46,24,22,'#8cc8e4');R(x,-46,24,3,'#6aa8cc');if(k){nene(x+7,-19,{c:AM,p:1,sit:0,br:[[-3,8],[4,8]]});michi(x+18,-21,{c:3})}else{R(x+3,-31,8,7,'#c87a4c');EB(x+1,-40,12,10,PO);EB(x+14,-39,9,9,AZ);R(x+16,-36,3,3,PA);R(x+18,-30,1,6,MO);R(x+15,-25,7,1,MO)}R(x+11,-46,2,22,CR);R(x,-35,24,1,CR);R(x-2,-24,28,30,kj);Fx(-23,-8,5,y=>R(x-2,y,28,1,kk));R(x-4,-24,32,3,CR);R(x-4,-21,32,1,PI2);R(x-2,-20,28,6,MA);R(x-2,-20,28,1,ML);Fn(8,i=>{EQ(x-2+i*3.4,-24,4,PO);R(x-1+i*3.4,-25,2,2,[SA,AM,NU][i%3])})}
// percheros con mochilas y sogas que atan la escuela al pasto
R(12,-14,44,2,MA);Fn(4,i=>mochi(17+i*11,-3,[AZ,AM,LV,k2][i]));soga(2,-58,4,-22,ML,1);soga(142,-58,154,-1,ML,-2);R(152,-6,4,7,MO);
// el pizarrón de afuera: cómo se ata un barrilete
R(160,-60,52,34,MA);R(162,-58,48,30,'#3e7468');R(162,-58,48,1,'#2c5850');pg(kl,176,-54,184,-46,176,-34,168,-46);pg('#3e7468',176,-52,182,-46,176,-36,170,-46);L(176,-54,176,-34,kl);L(168,-46,184,-46,kl);tl('#ffd88a',1,176,-34,180,-32,184,-34,188,-31);txt('1+1',188,-55,kl);txt('=2',192,-47,'#ffb0a0');Fn(3,i=>R(188,-38+i*3,16-i*4,1,'#a8d0c0'));R(160,-27,52,2,ML);R(190,-29,5,2,NU);for(let x of [164,205]){palo(x,0,28,3)}L(166,-14,206,-4,MA);
// el árbol de la casita, con tobogán: cierra el patio
{let X=372;pg(TO,X-9,1,X-6,-50,X-12,-84,X-4,-88,X+3,-60,X+10,-90,X+16,-84,X+9,-46,X+14,1);pg(MA,X-6,0,X-4,-50,X-9,-82,X-6,-84,X+1,-56,X+2,0);Fn(9,i=>R(X-3+hs(i,2)*9,-8-i*8,1,5,k4));
let F=[[X-26,-104,20],[X+22,-104,19],[X-2,-122,23],[X-36,-92,12],[X+31,-90,12],[X+4,-100,20]];for(let [x,y,r] of F)EQ(x-r,y-r,r*2,'#4c8c5c');for(let [x,y,r] of F)EQ(x-r,y-r-1,r*1.75,PO);for(let [x,y,r] of F)EQ(x-r+2,y-r,r*1.25,PA);Fn(70,i=>{let [x,y,r]=F[i%6],a=hs(i,5)*6.28,m=rz(hs(i,6))*r*.85;R(x+cos(a)*m,y+sin(a)*m,3,2,i%3?PC:'#4c8c5c')});
Fn(8,i=>{let [x,y,r]=F[i%6];EQ(x-r*.5+hs(i,8)*r,y+hs(i,9)*r*.6,4,SA)});
R(X-28,-52,56,3,ML);R(X-28,-49,56,2,MO);R(X-20,-78,40,26,'#d09a6c');Fx(-74,-52,5,y=>R(X-20,y,40,1,'#b07c58'));pg(AZ,X-26,-77,X,-94,X+26,-77);pg('#6a9cd8',X-26,-77,X,-94,X,-77);R(X-14,-71,12,12,'#5a4a68');R(X+5,-72,10,20,'#5a4a68');R(X-15,-59,14,2,CR);michi(X-8,-58,{c:4});R(X-15,-59,14,7,'#d09a6c');R(X-15,-59,14,2,CR);
Fx(X-28,X+4,6,x=>R(x,-60,1,8,MO));R(X-28,-60,32,1,ML);Fn(6,i=>R(X+18,-46+i*8,9,1,ML));L(X+18,-50,X+18,0,MA);L(X+27,-50,X+27,0,MA);
tl('#c84c44',9,X-28,-46,X-46,-20,X-60,-4,X-70,-3);tl('#f08068',4,X-28,-49,X-46,-23,X-60,-7,X-70,-6);palo(X-46,0,18,3)}
soga(88,-108,338,-104,ML,12);Fx(1,20,1,i=>{let u=i/20,x=88+250*u,y=-108+4*u+sin(PI*u)*12;pg([SA,CR,AZ,AM][i%4],x-3,y+1,x+4,y+1,x,y+7)}); // banderines y la soga de donde salen las cuerdas
cama(214,0,44,SA);cama(262,0,44,AZ);
amarre(4,0,1);amarre(w-6,0,-1);Fn(9,i=>mata(20+i*47,1,.6,[SA,AM,NU][i%3]));velo(E3,w,'14')},
piso(w,h){isla(w,h,{s:15,p:64,f:hon=>{ // cápsula del tiempo que enterraron los de quinto
Fn(9,i=>{let x=356+i*5,n=16+hs(i,4)*30;tl('#8a6a5c',2,x,6,x+(i-4)*1.5,8+n*.6,x+(i-4)*3,8+n)});
R(96,34,34,20,'#4c3a50');R(98,36,30,18,'#5c4660');R(103,41,20,13,AZ);R(103,41,20,3,'#6aa0dc');R(103,46,20,1,AS);R(111,44,4,4,AM);EQ(106,37,6,SA);pg(CR,113,41,118,34,122,41);tl('#d8c0a0',1,112,5,114,18,112,33)}});
Fn(6,i=>{let x=228+i*13;R(x,1,10,1,i%2?'#ffb0a0':NU)})},
vivo(w,t){let n=fl(t*2)%2;
// la campana y la veleta de gallo
let b=fl(t*3)%4,c=[-1,0,1,0][b];DW('ca'+c,20,20,()=>{R(9,0,2,4,MO);pg(AM,7+c,3,13+c,3,15+c*3,14,5+c*3,14);R(4+c*3,13,13,2,'#d89a3c');R(7+c,4,2,9,km);EQ(8+c*4,14,4,MO)},62,-114);
DW('vg'+n,22,16,()=>{R(2,13,18,1,MO);pg(MO,19,11,22,13,19,16);pg(SA,5,12,4+n,3,10,7,14,2,17,5,14,12);R(13,1,3,2,'#c84040')},62,-160);
// recreo: tres chicos y un michi, cada uno con su cuerda
Fn(4,i=>{let x=[226,246,274,295][i],f=[0,1.7,.8,2.4][i],u=((t*.85+f*.37)%1),z=4*u*(1-u),y=-17-z*[52,38,58,44][i],Y0=-108+4*(x-88)/250+sin(PI*(x-88)/250)*12;L(x,y-22,x,Y0,i%2?ML:'#f0d8b0');D(salta(i,u<.12||u>.88?1:z>.8?2:0),x-17,y-28)});
// la maestra con su silbato y el que espera turno
DW('ma'+n,40,34,()=>{gente(20,33,{c:'#7a6ab8',fa:'#5a4a98',p:1,la:1,h:k9,ht:1,ci:AZ,d:1,bu:AM,w:n,br:n?[[-7,2],[8,8]]:[[-8,6],[8,8]]});R(27,19,6,8,CR);R(28,21,4,1,PI2);R(28,23,4,1,PI2)},199,-33);
DW('es'+n,26,30,()=>nene(13,29,{c:AZ,p:3,h:SA,d:-1,br:n?[[-7,2],[7,2]]:[[-5,11],[5,11]]}),304,-29);
// tobogán y hamaca debajo de la isla
let q=(t*.5)%2;if(q<1){let X=344-q*42,Y=q<.75?-50+q*60:-5;DW('to',24,24,()=>nene(12,21,{c:LV,p:2,sit:1,d:-1,br:[[-7,1],[6,1]]}),X-12,Y-21)}
let h=rd(sin(t*1.6)*3);DW('ham'+h,60,80,()=>{for(let a of [23,37])L(a,0,a+h*4,46,ML);R(20+h*4,46,20,2,MA);michi(30+h*4,47,{c:0,m:SA})},352,40);
tinte('escuelita',w)},
piezas:[{x:138,f:()=>S(70,30,()=>{ // la cama elástica grande: aro acolchado, resortes y patas
for(let x of [4,60]){R(x,14,5,16,'#c8d2ec');R(x,14,2,16,NU);R(x-2,28,9,2,ki)}R(9,22,51,2,k7);L(9,28,30,15,k7,2);L(59,28,38,15,k7,2);
Fn(70,i=>{let u=i/69,d=6+6*sin(PI*u);R(i,3,1,d,fl(u*8)%2?kf:kb);P(i,2+d,fl(u*8)%2?'#b83038':'#d8b8a0')});Fx(6,66,5,i=>{R(i,4,2,2,NU);R(i+1,6,2,1,ki)});
R(0,0,70,1,CREAM);R(0,1,70,2,'#3a90f0');R(0,2,70,1,kn);R(0,3,4,5,kn);R(66,3,4,5,kn)}),pl:[[2,68,29,'b']]}],
obst:[
{b:'fl',v:58,x:250,n:2,fps:5,y:[7,9],amp:1,hb:[17,8],f:i=>S(22,12,()=>{ // avión de papel
pg(NU,0,6+i,21,0,15,8);pg(ko,0,6+i,21,0,17,3,8,7);pg('#c8d4f4',0,6+i,15,8,11,11-i,9,7);R(9,7,2,4-i,'#8a9ad0')})},
{b:'st',x:90,f:()=>S(14,17,()=>{ // mochila con botella
R(5,0,4,3,'#2a50a8');EB(1,2,12,10,'#2f86f0');R(1,7,12,10,'#2f86f0');R(1,14,12,3,'#1c58b4');R(3,9,8,5,ka);R(3,9,8,1,'#fff0a0');R(6,11,2,2,'#b86c20');R(3,4,3,2,'#90c4ff');R(11,6,3,8,ko);R(11,5,3,2,NU)})},
{b:'rl',v:36,x:330,n:8,fps:10,f:i=>memo('glo',()=>giro(7,(u,v,rr)=>{let a=fl((Math.atan2(v,u)+PI)/PI*3+.001);return rr<5?kb:a%2?'#ff4f78':a>3?kp:'#28b8c8'}))[i]}
]};
ISL.esc.escuelita=E3;

/* faro: el faro de las nubes al atardecer. Todo el archipiélago sube a soltar barriletes para que nadie se pierda al volver */
let LZ='#ffe08a',halo=(x,y,r)=>{for(let k of [1,.68,.4])EQ(x-r*k,y-r*k,r*k*2,LZ+'24')};
let farola=(x,y)=>{palo(x-1,y,40,3,kq);R(x-4,y-3,9,3,kq);halo(x+.5,y-46,17);R(x-4,y-51,9,2,kq);R(x-3,y-49,7,8,km);R(x-3,y-49,1,8,kq);R(x+3,y-49,1,8,kq);R(x-4,y-41,9,2,kq);pg(kq,x-3,y-51,x+.5,y-56,x+4,y-51)};
let baranda=(x0,x1,y)=>{Fx(x0,x1,24,x=>{soga(x,y-11,min(x1,x+24),y-11,ML,3);soga(x,y-5,min(x1,x+24),y-5,ML,2)});for(let x=x0;x<=x1;x+=24){palo(x-2,y,15,4,PI1);R(x-3,y-16,6,2,CR)}};
// barriletes de fiesta: rombo, delta, cajón y estrella
let FI=[()=>D(bari(kf,'#ffe9c0',MO),4,2),()=>{pg(ka,11,2,21,15,1,15);pg('#f08a3c',11,2,21,15,11,15);pg('#e8503c',11,8,14,15,8,15);L(11,2,11,18,MO)},()=>{for(let y of [1,13]){R(3,y,16,7,'#2f80d8');R(3,y,16,2,'#7ab8f4');R(13,y,6,7,'#1f5cac')}for(let x of [3,12,18])R(x,1,1,19,MO);R(4,3,8,3,CR);R(4,15,8,3,CR)},()=>{Fn(5,i=>{let b=-PI/2+i*2*PI/5;for(let d of [1,-1])pg(d>0?'#1f9a8c':'#48ccb0',11+cos(b)*11,11+sin(b)*11,11+cos(b+.63*d)*5,11+sin(b+.63*d)*5,11,11)});EQ(8,8,6,kp)},()=>D(bari('#8a6ad8','#ffd8e8',MO),4,2)];
let FC=['#ffe9c0','#e8503c','#3a90d8',ka,'#ffd8e8'];
// un barrilete en el aire con su hilo hasta la mano: x, y mano; X, Y centro
let vuela=(i,x,y,X,Y,t)=>{let a=X+sin(t*.9+i*1.9)*5,b=Y+sin(t*1.3+i*2.6)*4,k=i%5,mx=(x+a)/2+5,my=(y+b)/2+9;L(x,y,mx,my,'#fff4dc');L(mx,my,a,b,'#fff4dc');Fx(1,5,1,j=>R(a+4+j*2.6+sin(t*4-j+i)*1.5,b+6+j*3.4,j%2?3:2,2,j%2?FC[k]:CR));DW('fi'+k,23,22,FI[k],a-11,b-11)};
// los que remontan: dos poses cada uno
let GE={1:n=>draw(34,34,()=>gente(16,33,{c:'#f0c060',p:1,pe:'#3a3040',bu:SA,w:n,d:-1,br:[[2,11],[2,8+n]]})),
2:n=>draw(30,28,()=>nene(14,27,{c:k2,p:0,h:SA,d:-1,br:n?[[-3,2],[4,0]]:[[-4,3],[3,-1]]})),
3:n=>draw(34,34,()=>gente(16,33,{c:LV,fa:'#5a4a98',p:2,la:1,bu:AM,w:n,d:-1,br:[[-2,10],[1,-1+n]]})),
4:n=>draw(30,30,()=>michi(14,29,{pie:1,c:0,m:SA,br:[[-7,12],[-2,3+n]]})),
5:n=>draw(34,34,()=>gente(16,33,{c:AZ,p:3,ba:'#e8e0dc',pe:'#e8e0dc',h:'#e8c878',ht:1,d:-1,br:[[-6,12],[-2,-1+n]]})),
6:n=>draw(30,28,()=>nene(14,27,{c:SA,p:1,la:1,br:n?[[-5,3],[6,1]]:[[-4,4],[6,2]]}))};
let E4={w:430,perfil:[[66,38,64,4]],
fondo(w){let e=E4,py=PY(e),Y=-38;
// abajo: pino peinado por el viento, banco y cartel
{pg(TO,22,1,25,-24,34,-46,37,-45,30,-22,31,1);L(29,-34,16,-44,TO,2);for(let [x,y,a,b] of [[34,-50,34,11],[24,-60,36,10],[6,-49,24,8],[16,-68,26,8]]){EB(x-12,y,a,b,'#3c7a60');EB(x-12,y-1,a-4,b-3,PO);Fn(8,i=>R(x-9+hs(i,x)*(a-10),y+hs(i,y)*(b-5),4,1,PA))}}
R(2,-9,26,2,ML);R(4,-7,2,7,MA);R(23,-7,2,7,MA);michi(9,-9,{c:3,h:AZ});dorm(21,-9,0);
palo(52,0,38,4);pg(MO,36,-41,66,-41,73,-34,66,-26,36,-26);pg(CR,38,-39,65,-39,70,-34,65,-28,38,-28);txt(W3('FARO','BEACON','FAROL'),52,-36,AS,1,.5);
// escalera con pasamanos de soga
Fx(70,132,12,x=>{palo(x,py(x)+1,16,3,PI1);R(x-1,py(x)-16,5,2,CR)});Fx(71,130,1,x=>R(x,py(x)-13,1,1,ML));
baranda(134,w-4,Y);
// casita del farero, apoyada en la torre
{let x=344;R(x,Y-30,54,30,'#f8e4cc');R(x+44,Y-30,10,30,'#dcc0b4');mur(x,Y-7,54,7,PI2,4);pg(AZ,x-4,Y-29,x+8,Y-48,x+48,Y-48,x+59,Y-29);tejas(Y-48,4,x+8,x+48,2.8,'#4684c4','#5a94d0',AS,5);R(x-5,Y-30,64,3,CR);R(x+38,Y-60,8,16,'#c8706a');R(x+37,Y-61,10,3,PI3);
halo(x+30,Y-17,17);R(x+22,Y-25,17,14,CR);R(x+24,Y-23,13,10,LZ);R(x+30,Y-23,1,10,CR);michi(x+27,Y-12,{c:1});R(x+20,Y-11,21,2,CR);R(x+20,Y-9,21,4,MA);Fn(6,i=>EQ(x+20+i*3.4,Y-13,4,i%2?PO:SA));R(x+5,Y-22,12,22,VE);R(x+7,Y-20,8,6,LZ);R(x+14,Y-10,1,2,AM);R(x+3,Y-1,16,2,PI2)}
// el faro: torre en espiral roja y crema, galería y linterna
{let X=318,h=86;EB(X-28,Y-9,56,12,PI2);mur(X-25,Y-10,50,10,PI1,6);R(X-26,Y-11,52,2,PI3);
Fn(h,y=>{let m=20-7*(y/h)**.8;Fx(rd(-m),m,1,x=>{let u=Math.asin(clamp(x/m,-1,1)),q=((y/h*3.1-u/PI*.62)%1+1)%1;let c=q<.5?'#e4644c':'#fff2dc';if(q<.03||(q>.5&&q<.53))c=os(c,.12);if(x>m*.45)c=os(c,x>m*.78?.34:.2);else if(x<-m*.66)c=cl(c,.35);P(X+x,Y-10-y,c)})});
for(let [x,y] of [[-5,24],[4,46],[-2,68]]){R(X+x-1,Y-10-y-9,8,11,CR);EB(X+x,Y-10-y-9,6,6,LZ);R(X+x,Y-10-y-6,6,7,LZ);R(X+x+3,Y-10-y-8,1,9,MO)}R(X-7,Y-30,14,20,CR);EB(X-5,Y-30,10,10,'#7a4a48');R(X-5,Y-25,10,15,'#7a4a48');P(X+3,Y-17,AM);
let G=Y-10-h;pg(PI2,X-14,G+2,X+14,G+2,X+19,G-3,X-19,G-3);R(X-20,G-5,40,3,PI3);R(X-20,G-3,40,1,PI2);halo(X,G-14,34);R(X-9,G-23,18,18,'#fff4c0');EQ(X-5,G-19,10,NU);for(let x of [-9,-4,3,8])R(X+x,G-23,1,18,kq);R(X-9,G-15,18,1,kq);for(let x=-20;x<=20;x+=5)R(X+x,G-13,1,8,'#7a84a8');R(X-20,G-13,41,1,'#c8d0e8');R(X-12,G-25,24,3,RS);pg('#e4644c',X-12,G-25,X-7,G-32,X+7,G-32,X+12,G-25);pg('#f49070',X-12,G-25,X-7,G-32,X-1,G-32,X-3,G-25);R(X-1,G-37,2,6,kq)}
// mantas, canasta y mate dulce de los que llegaron temprano
{let x=222;Fn(8,i=>R(x+i*5,Y-2,5,3,i%2?CR:SA));pg(MA,x+27,Y-10,x+39,Y-10,x+37,Y-2,x+29,Y-2);R(x+26,Y-11,14,2,ML);EB(x+28,Y-17,10,10,ML);EB(x+30,Y-15,6,8,'#f8d8c0');R(x+27,Y-11,12,1,ML);gente(x+10,Y-1,{sit:1,c:AZ,p:3,la:1,pe:'#e8dcd8',fa:'#5a6ab0',br:[[7,9],[9,11]]})}
farola(210,Y);amarre(6,0,1);velo(e,w,'10')},
piso(w,h){isla(w,h,{t:2,s:21,p:66,a:k0,b:'#ffe4c4',c:'#d8b8a8',f:hon=>{ // la cucheta del ayudante, tallada en la roca, con su ventanita
EB(292,30,60,34,'#8a6a64');R(292,46,60,16,'#8a6a64');EB(295,33,54,30,'#4c3a54');R(295,47,54,13,'#4c3a54');for(let [r,a] of [[16,'20'],[9,'38']])EQ(312-r,42-r,r*2,LZ+a);R(311,33,1,6,MO);R(309,39,5,5,km);R(322,53,25,3,MA);R(322,48,25,5,AZ);R(322,48,7,5,CR);R(342,48,3,5,CR);R(322,44,2,14,MA);R(346,46,2,12,MA);dorm(336,49,0);R(298,52,8,8,MA);R(298,52,8,1,ML);R(299,48,3,4,SA);txt('Z',344,38,CR);R(290,60,64,3,PI1);R(290,60,64,1,PI3)}})},
vivo(w,t){let Y=-38,n=fl(t*2)%2;tinte('faro',w);
// el haz de luz da la vuelta: largo, corto, de frente
let G=Y-96-14,f=fl(t*1.6)%6,q=[[1,120,17],[1,70,24],[0],[-1,70,24],[-1,120,17],[0]][f];if(q[0])DW('hz'+f,130,60,()=>{let d=q[0],x=d>0?0:130;for(let k of [1,.8,.55])pg('#fff6c030',x,25,x+d*q[1]*k,30-q[2]*k,x+d*q[1]*k,30+q[2]*k,x,35)},q[0]>0?327:179,G-30);else DW('hz',60,60,()=>{EQ(6,6,48,'#fff8d038');EQ(16,16,28,'#fffbe060')},288,G-30);
let an=fl(t*7)%3;DW('an'+an,17,7,()=>{let k=[8,5,2][an];R(8-k,3,k*2+1,1,kq);EQ(7-k,1,4,SA);EQ(7+k,1,4,CR)},310,Y-96-41);
DW('fa'+n,24,26,()=>gente(12,24,{k:19,c:AS,p:2,ba:'#f0ece4',h:'#3a4a80',br:n?[[-7,3],[6,11]]:[[-7,1],[6,11]],d:-1}),320,Y-96-29);R(330,Y-96-13,12,1,'#c8d0e8');
// cada familia con su barrilete
vuela(0,210,Y-54,176,-146,t);vuela(1,250,Y-24,226,-150,t);vuela(2,276,Y-15,262,-104,t);vuela(3,298-1,Y-24,282,-160,t);vuela(4,392,Y-15,398,-140,t);vuela(5,412,Y-24,424,-112,t);vuela(6,44,-22,10,-104,t);
DM('g1'+n,()=>GE[1](n),232,Y-33);
DM('g2'+n,()=>GE[2](n),262,Y-27);
DM('g3'+n,()=>GE[3](n),281,Y-33);
DM('g4'+n,()=>GE[4](n),382,Y-29);
DM('g5'+n,()=>GE[5](n),398,Y-33);
DM('g6'+n,()=>GE[6](n),32,-27);
Fn(5,i=>{let u=(t*.12+i/5)%1;EQ(386+u*26+sin(u*9+i)*3,Y-64-u*40,3+u*5,'#fff4e0'+['50','48','38','28','18'][fl(u*5)])})},
piezas:[{x:142,f:()=>S(60,54,()=>{ // puesto de hilo: cajón con carreteles y un baúl encima
R(0,29,60,25,'#2f86d8');R(0,29,3,25,'#80c0ff');R(54,29,6,25,'#1c58a8');R(0,50,60,4,'#1c4a90');Fn(4,i=>{let x=5+i*12.4,c=[ko,kp,NU,'#38c0a0'][i];R(x,34,11,14,'#1c3a70');R(x+1,36,9,2,kr);R(x+2,38,7,6,c);R(x+2,40,7,1,dk(c,.25));R(x+2,42,7,1,dk(c,.25));R(x+1,44,9,2,kr)});
R(0,26,60,1,CREAM);R(0,27,60,2,kr);R(18,4,38,22,'#f0644c');R(18,4,3,22,'#ff9a80');R(51,4,5,22,'#b83c38');R(18,13,38,2,kp);R(34,11,6,6,kp);R(36,13,2,3,'#7a3a30');for(let x of [23,46])R(x,4,2,22,'#b83c38');R(16,2,42,1,CREAM);R(16,3,42,3,kr)}),pl:[[0,60,28],[16,58,52]]}],
obst:[
{b:'fl',v:52,x:250,n:2,fps:6,y:[7,9],amp:1,hb:[16,9],f:i=>S(22,16,()=>{ // gaviota con bufanda
EB(5,6,13,7,NU);EB(1,4,7,7,NU);pg('#ff9a28',0,7,2,7,2,9,-1,9);P(3,6,INK);pg('#a8b8dc',17,8,21,6,21,10,17,11);if(i)pg('#7a90c4',7,7,16,7,15,0,11,1);else pg('#7a90c4',7,8,16,8,17,15,12,14);R(5,9,4,2,'#f0404c');R(8,10,6,2,'#f0404c');R(13,11,3,2,'#ff8a70')})},
{b:'st',x:30,f:()=>S(13,17,()=>{ // farol de mano prendido
R(3,0,7,1,kp);R(2,1,1,4,kp);R(10,1,1,4,kp);R(4,2,5,3,ks);R(1,5,11,2,'#f0504c');R(2,7,9,7,'#fff2a0');R(4,8,5,5,NU);R(5,10,3,4,'#ff9a28');R(2,7,1,7,ks);R(10,7,1,7,ks);R(0,14,13,3,'#f0504c');R(0,14,13,1,'#ff9a80')})},
{b:'wk',v:24,x:372,n:2,fps:6,hb:[17,10],f:i=>S(23,14,()=>{ // perrito salchicha con piloto amarillo
let c='#b8683c';EB(5,4,16,8,c);R(8,3,10,7,kp);R(8,3,10,2,'#fff09a');R(8,9,10,1,'#d8981c');EB(1,1,8,8,c);R(-0,5,5,3,'#e0a070');P(0,5,INK);P(3,4,INK);EB(6,2,4,7,'#7a4028');L(20,6,22,2+i,c,1);for(let [x,k] of [[6,0],[9,1],[15,1],[18,0]])R(x+((i+k)%2?1:-1),11,2,3,'#7a4028')})}
]};
ISL.esc.faro=E4;

/* cola: el mirador largo, con los que se quedaron a ver el sol. Todo se repite cada 240 px */
let E5={w:240,
fondo(w){baranda(12,w-12,0);soga(-12,-11,12,-11,ML,3);soga(w-12,-11,w+12,-11,ML,3);
for(let x of [40,160])farola(x,0);for(let x of [-80,40,160]){soga(x,-44,x+120,-44,MO,12);Fx(1,12,1,i=>{let u=i/12,X=x+120*u,y=-44+sin(PI*rd(u*10)/10)*12;EQ(X-1,y+1,3,[SA,CR,AM][i%3]);if(i%2)EQ(X-3,y-1,7,LZ+'30')})}
// dos en un banco, la abuela que teje y macetones de lavanda
R(66,-9,34,2,ML);R(66,-17,34,2,ML);R(66,-14,34,2,ML);for(let x of [68,95])R(x,-17,3,17,kq);michi(76,-9,{c:2});michi(90,-9,{c:1,h:SA});
for(let x of [16,136]){pg(CB,x-7,-9,x+8,-9,x+6,0,x-5,0);R(x-8,-10,17,2,CL);Fn(7,i=>espiga(x-6+i*2,-9-(i%2)*2,hs(i,x)))}
dorm(222,0,3);Fn(5,i=>R(196+i*4,-2,4,3,i%2?CR:AZ))},
piso(w,h){isla(w,h,{t:2,s:33,p:48,a:k0,b:'#ffe4c4',c:'#d8b8a8'})},
vivo(w,t){let n=fl(t*2)%2;vuela(0,119,-22,98,-104,t);vuela(3,189,-13,168,-82,t);vuela(2,54,-14,26,-92,t);vuela(4,207,-24,216,-122,t);
tinte('cola',w);DM('g3'+n,()=>GE[3](n),103,-33);DM('g2'+n,()=>GE[2](n),175,-27);DM('g4'+n,()=>GE[4](n),42,-29);DM('g5'+n,()=>GE[5](n),194,-33)}
};
ISL.esc.cola=E5;
}


/* ============ Islas Resorte, la calle: las casitas atadas, la feria del viento y el embarcadero de globos ============ */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const al=a=>{g.globalAlpha=a},D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),rz=Math.sqrt,hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+2.3)*43758.5453;return q-fl(q)};
const DM=(k,f,x,y)=>D(memo(k,f),x,y),W3=(...a)=>words280(...a),EQ=(x,y,d,c)=>EB(x,y,d,d,c);
const PA='#7ac06a',PO='#5a9c5c',PC='#a4dc7c',TI='#b0785a',TO='#8a5a4e',TP='#6a4a52',RO='#e8604c',RS='#b84848',CR='#fff0d0',MA='#a8764a',MO='#7a5440',ML='#cfa070',AZ='#3a7ac0',AS='#2c5a94',NU='#ffffff',LV='#9a7ad0',LO='#7458a8',LC='#c4a8ec',CB='#c87848',CL='#f0b080',CD='#8a4c3c',AM='#ffd060',PI1='#c8b8a8',PI2='#a89890',PI3='#e4d8c4',VE='#4a9c8c';
const os=(c,k=.25)=>mix(c,'#4a3a6a',k),cl=(c,k=.25)=>mix(c,'#fffaea',k);
const PIE=['#e8b890','#b87a54','#7a5040','#f0c8a4'];
const gente=(x,y,o={})=>{const d=o.d||1,n=o.k||21,ne=n<18,p=PIE[o.p||0],c=o.c||VE,T=y-(o.sit?n-6:n),pe=o.pe||'#5a4048',cu=n-15,B=o.br||[[-5,14],[5,14]],pi=o.pa||'#5a6a90';
  {const m=B[0];if(m){L(x-3,T+8,x+m[0],T+m[1],os(c),2);R(x+m[0],T+m[1],2,2,p)}}
  if(o.sit){R(x-3+(d<0?-3:0),T+n-8,9,3,pi);R(x+(d>0?4:-6),T+n-8,2,ne?4:7,os(pi))}else{R(x-3,T+n-6,2,6,pi);R(x+1,T+n-6,2,6,os(pi,.15));R(x-3-(d<0?1:0),T+n-1,3,1,MO);R(x+1-(d<0?1:0),T+n-1,3,1,MO)}
  R(x-4,T+7,8,cu+2,c);R(x-4,T+7,1,cu+1,cl(c,.25));R(x+3,T+7,1,cu+2,os(c,.22));if(o.fa)pg(o.fa,x-3,T+cu+5,x+3,T+cu+5,x+5,T+n-3,x-5,T+n-3);if(o.m){R(x-2+(d>0?1:0),T+9,5,cu+2,o.m);R(x-2+(d>0?1:0),T+12,5,1,os(o.m,.18))}
  EQ(x-4,T,8,p);R(x-4,T,8,2,pe);R(d>0?x-4:x+2,T,2,o.la?9:4,pe);P(x+(d>0?1:-2),T+4,INK);P(x+(d>0?3:-4),T+4,INK);if(o.ba)R(x+(d>0?0:-4),T+6,4,3,o.ba);
  if(o.bu){R(x-4,T+7,8,2,o.bu);L(x-4,T+7,x-9,T+5+(o.w||0),o.bu,2);P(x-10,T+5+(o.w||0),cl(o.bu,.4))}
  if(o.h){const h=o.h,q=o.ht;if(q===1){EB(x-4,T-3,8,6,h);R(x-7,T+1,14,1,cl(h,.3));R(x-4,T,8,1,o.ci||RO)}else if(q===2){EB(x-4,T-1,8,5,h);R(x-6,T+1,2,2,h);P(x-1,T,NU);P(x+2,T+1,NU)}else if(q===3){EB(x-4,T-3,8,5,h);R(x-7,T,14,1,h);R(x-6,T+1,12,7,'#ffffff70');R(x-6,T+7,12,1,h)}else{EB(x-5,T-1,10,6,h);R(x-(d>0?5:-2),T+2,3,5,h);R(x-4,T+1,8,2,os(h,.3));R(x+(d>0?0:-4),T+1,3,2,'#c8f0f8')}}
  {const m=B[1];if(m){L(x+2,T+8,x+m[0],T+m[1],cl(c,.1),2);R(x+m[0],T+m[1],2,2,p)}}};
const nene=(x,y,o={})=>gente(x,y,{k:15,br:[[-4,11],[4,11]],...o});
const GT=['#e09a58','#6a6e8c','#f4ead8','#b0b0c0','#8c6a5a'];
const michi=(x,y,o={})=>{const c=GT[o.c||0],l=cl(c,.5),s=os(c,.3),h=o.pie?19:16,T=y-h;tl(s,2,x+4,y-2,x+8,y-3,x+9,y-9);if(o.pie){R(x-4,y-5,3,5,c);R(x+1,y-5,3,5,c);R(x-4,T+9,8,8,o.m||c)}else EB(x-5,y-9,11,9,o.m||c);if(!o.m)EB(x-2,y-8,5,6,l);
  pg(c,x-6,T+5,x-6,T-3,x-1,T+1);pg(c,x+1,T+1,x+6,T-3,x+6,T+5);P(x-5,T,'#e8a0a0');P(x+4,T,'#e8a0a0');EB(x-6,T,12,10,c);R(x-1,T,2,2,s);EB(x-3,T+5,6,4,l);if(o.z){R(x-4,T+4,2,1,INK);R(x+2,T+4,2,1,INK)}else{R(x-4,T+3,1,2,INK);R(x+3,T+3,1,2,INK)}R(x-1,T+5,2,1,'#c8646a');if(o.h){EB(x-3,T-2,6,4,o.h);R(x-4,T+1,8,1,os(o.h,.2))}
  (o.br||[]).forEach((m,i)=>{L(x+(i?3:-4),T+10,x+m[0],T+m[1],o.m||c,2);R(x+m[0],T+m[1],2,2,l)})};
const dorm=(x,y,k=0)=>{const c=GT[k],s=os(c,.3);EB(x-8,y-7,16,8,c);R(x,y-7,1,3,s);R(x+3,y-7,1,3,s);tl(s,2,x+7,y-2,x+2,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-5,y-4,2,1,INK);P(x-6,y-2,'#c8646a')};
const cart=(s,x,y,c=AS,f=CR)=>{const w=tw(s)+10,a=rd(x-w/2);R(a-1,y-1,w+2,13,MO);R(a,y,w,11,c);R(a,y,w,1,cl(c,.3));R(a,y+10,w,1,os(c));txt(s,x,y+3,f,1,.5)};
const palo=(x,y,h,w=3,c=MA)=>{R(x,y-h,w,h,c);R(x,y-h,1,h,cl(c,.3));R(x+w-1,y-h,1,h,os(c,.3))};
const mata=(x,y,s,f)=>{for(let i=0;i<8;i++)L(x,y,x-7+i*2,y-3-hs(i,x)*5*s,i%2?PC:PO);if(f)for(let i=0;i<3;i++){P(x-4+i*4,y-5-i%2*2,f);P(x-4+i*4,y-6-i%2*2,cl(f,.5))}};
const soga=(x0,y0,x1,y1,c=ML,k=8)=>{let a=x0,b=y0;for(let i=1;i<=10;i++){const u=i/10,X=x0+(x1-x0)*u,Y=y0+(y1-y0)*u+sin(PI*u)*k;L(a,b,X,Y,c);a=X;b=Y}};
const tejas=(y,f,a,b,k,c,d,e,p=4,r)=>{for(let j=0;j<f;j++)for(let x=a-f*k-(j%2)*4;x<b+f*k;x+=8){const m=(j+1)*k,q=hs(rd(x),j)>.55?d:c;if(x<a-m||x>b+m-6)continue;if(r)EB(x,y+j*p,8,p+2,q);else R(x,y+j*p,7,p,q);R(x,y+p-1+j*p,8,1,e)}};
const velo=(w,k='0c')=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';for(let i=0;i<4;i++)R(-24,-62+i*14,w+48,62-i*14,'#eaf6ff'+k);g.globalCompositeOperation=q}; // aire detrás de lo que se juega
/* ---------- piezas de la calle ---------- */
const entab=(x,y,w,h,c,p=5)=>{R(x,y,w,h,c);for(let j=0;j*p<h;j++){R(x,y+j*p,w,1,cl(c,.28));R(x,y+j*p+p-1,w,1,os(c,.13));for(let i=0;i<w/22;i++)R(x+hs(i,j+x)*(w-8),y+j*p+2,5,1,os(c,.08))}R(x+w-5,y,5,h,'#4a3a6a22');R(x,y,2,h,'#fffaea50')};
const puerta=(x,y,w,h,c)=>{R(x-2,y-h-2,w+4,h+2,CR);R(x,y-h,w,h,c);R(x,y-h,w,1,cl(c,.35));for(const j of [3,h/2+1]){R(x+2,y-h+j,w-4,h/2-5,os(c,.22));R(x+2,y-h+j,w-4,1,os(c,.4))}P(x+w-3,y-h/2,AM);R(x-2,y-2,w+4,2,PI1)};
const vent=(x,y,w,h,c,f)=>{R(x-2,y-2,w+4,h+4,CR);R(x,y,w,h,'#7fb8d8');R(x,y,w,3,'#a8d8ec');L(x+1,y+h-3,x+w-3,y+3,'#d0f0f8');R(x+w/2,y,1,h,CR);if(c)for(const a of [x-7,x+w+2]){R(a,y-1,5,h+2,c);for(let j=1;j<h;j+=3)R(a+1,y+j,3,1,os(c,.25))}if(f){R(x-3,y+h+1,w+6,4,MA);R(x-3,y+h+1,w+6,1,ML);for(let i=0;i<w+4;i+=3){R(x-2+i,y+h-1-(i%2),3,3,i%4?PO:PA);P(x-1+i,y+h-2-(i%2),i%2?f:CR)}}};
const estaca=(x,y=0)=>{R(x-1,y-6,3,6,MO);R(x-2,y-7,5,2,ML);R(x-2,y-4,5,1,CR);mata(x+3,y,.5)};
const maceta=(x,y,c,f)=>{R(x-3,y-5,7,5,c);R(x-4,y-6,9,2,cl(c,.3));for(let i=0;i<5;i++){L(x,y-6,x-4+i*2,y-10-i%2*2,PO);R(x-5+i*2,y-12-i%2*2,2,2,i%3?f:CR)}};
const bolsa=(x,y,w=11,h=9,c='#e0c8a0')=>{EB(x-w/2,y-h,w,h,c);R(x-w/2+1,y-4,w-2,4,c);R(x-w/2+1,y-1,w-2,1,os(c,.3));EB(x-w/2+1,y-h+1,w*.5,h*.45,cl(c,.4));R(x-1,y-h-2,3,3,c);R(x-1,y-h,3,1,RO)};
const rombo=(x,y,w,h,a,b)=>{pg(a,x,y-h*.4,x+w/2,y,x,y+h*.6,x-w/2,y);pg(b,x,y-h*.4,x+w/2,y,x,y);pg(b,x-w/2,y,x,y,x,y+h*.6);L(x,y-h*.4,x,y+h*.6-1,MO);L(x-w/2,y,x+w/2-1,y,MO)};
const estre=(x,y,r,c)=>{const l=[];for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?r*.46:r;l.push([x+cos(a)*q,y+sin(a)*q])}PG(l,c)};
const oveja=(x,y,d=1,b=RO,c='#f4ece0')=>{for(const a of [-5,-2,2,5])R(x+a,y-4,2,4,'#5a4a60');for(const [a,q] of [[-6,-6],[-1,-8],[4,-6],[-1,-5]])EQ(x+a-4,y+q-3,8,os(c,.1));for(const [a,q] of [[-6,-8],[-1,-10],[4,-8]])EQ(x+a-3,y+q-3,7,c);EB(x+d*8-3,y-13,7,8,'#6a5a68');EB(x+d*7-3,y-15,7,5,c);P(x+d*9,y-10,CR);R(x+d*6-2,y-6,5,2,b)};
const toldo=(x,y,w,a,b,h=9)=>{for(let i=0;i*8<w;i++){const c=i%2?a:b,n=min(8,w-i*8);R(x+i*8,y,n,h,c);R(x+i*8,y,n,1,cl(c,.4));R(x+i*8,y+h-2,n,2,os(c,.12));EB(x+i*8,y+h-3,n,6,os(c,.06))}};
const Z=(k,n,x,y,w,h,f)=>D(memo(k+n,()=>draw(w,h,()=>{g.translate(w>>1,h);f(n)})),rd(x)-(w>>1),rd(y)-h); // pose horneada: x al centro, y al pie
const todas=(k,n,w,h,f)=>{for(let i=0;i<n;i++)memo(k+i,()=>draw(w,h,()=>{g.translate(w>>1,h);f(i)}))}; // hornea de una vez todas las poses

/* ---------- 1 · las casitas atadas: acá hasta las casas quieren volar. Una ya se despegó y la bajan con el malacate ---------- */
const T1={w:318,
fondo(w){
 // la casa de la abuela, dos pisos: jardín en el balcón y sogas a las estacas
 L(14,-74,3,-5,ML);L(82,-74,93,-5,ML);estaca(3);estaca(93);
 entab(18,-38,60,38,'#f0c890');entab(20,-76,56,40,'#f6e4c4');R(16,-39,64,3,MA);R(16,-39,64,1,ML);
 tejas(-98,6,30,66,3.2,RO,'#d0503f',RS,4);R(26,-101,44,4,RS);R(26,-101,44,1,cl(RO,.4));for(const x of [10,82])R(x,-75,4,3,MO);
 R(54,-118,9,20,'#c08a78');for(let y=-116;y<-99;y+=4)R(54,y,9,1,'#a06a60');R(52,-120,13,3,PI1);
 puerta(25,0,15,29,VE);vent(52,-27,16,14,AZ,'#f08ab0');R(23,-34,20,2,MO);R(47,-6,28,3,MA);R(47,-6,28,1,ML);R(50,-3,2,3,MO);R(70,-3,2,3,MO);dorm(62,-6,3);
 puerta(41,-39,14,27,AZ);vent(25,-68,9,12);vent(63,-68,9,12);
 R(13,-41,70,3,ML);for(let x=14;x<83;x+=5)R(x,-52,2,11,CR);R(13,-54,70,2,CR);R(13,-54,70,1,NU);maceta(19,-54,CB,RO);maceta(76,-54,AZ,AM);dorm(38,-101,0);
 // la torre angosta, con techo de vela y una hélice que le da luz a todo el barrio
 L(172,-100,163,-5,ML);L(224,-100,232,-5,ML);estaca(163);estaca(232);
 entab(176,-106,44,106,'#c8b0dc');R(176,-37,44,2,LO);R(176,-72,44,2,LO);
 for(let j=0;j<36;j++){const q=27*(j/36)**.8+1;for(let x=-rd(q);x<q;x++)P(198+x,-142+j,fl((x/q+1)*3.5)%2?(x>q*.4?os(CR,.15):CR):(x>q*.4?AS:AZ))}for(let i=0;i<7;i++)EB(171+i*7.8,-108,8,6,i%2?os(CR,.08):AZ);R(197,-150,2,10,MO);
 puerta(191,0,15,29,RO);vent(182,-62,10,14,0,AM);vent(204,-62,10,14,0,'#f08ab0');R(188,-32,21,2,MO);
 michi(209,-47,{c:2,m:RO});R(202,-48,14,3,MA);R(202,-48,14,1,ML);cart(W3('ATAR BIEN','TIE TIGHT','AMARRE BEM'),198,-44,LO,CR);
 // cable de lamparitas de la torre a la isla
 soga(220,-84,250,-74,MO,6);for(let i=0;i<4;i++)R(225+i*7,-79+[0,2,2,1][i],3,4,AM);
 // lo de abajo: huerta en cajones donde estaba la casa que se fue
 for(const x of [252,276]){R(x,-6,21,6,MA);R(x,-6,21,1,ML);R(x,-3,21,1,MO);R(x+1,-7,19,2,TO);for(let i=0;i<4;i++){EB(x+1+i*5,-11,5,6,i%2?PA:PO);P(x+3+i*5,-10,x>260?'#f08a4c':'#d8f0a0')}}
 R(246,-2,56,2,'#a8906a');for(let i=0;i<5;i++)P(248+i*12,-2,TO);
 nene(306,0,{c:AM,p:1,d:-1,br:[[-7,1],[4,6]],h:RO,ht:2});estaca(314);estaca(238);
 mata(88,0,1,RO);mata(170,0,1.1,AM);mata(228,0,.8);velo(w)},
vivo(w,t){
 // ropa al viento
 const n=fl(t*5)%4;Z('ropa',n,127,-52,104,64,n=>{const Y=x=>-54+(x+50)*-.04+9*sin((x+50)/100*PI),s=i=>rd(sin(n*PI/2+i*1.3)*2);
  for(let x=-51;x<51;x++)P(x,Y(x),MO);
  [[-46,'c',RO],[-31,'s',CR],[-7,'p',AZ],[7,'m',AM],[15,'m',AM],[23,'c',VE],[38,'v','#d88ab0']].forEach(([x,k,c],i)=>{const y=rd(Y(x+5))+1,a=s(i)+2,b=s(i+1)+3;
   if(k==='c'){pg(c,x,y,x+12,y,x+11+a,y+15,x+1+a,y+15);pg(os(c,.12),x,y,x-3+a,y+7,x+a,y+8,x+2,y+4);pg(os(c,.12),x+12,y,x+15+a,y+6,x+12+a,y+8,x+10,y+4);R(x+4,y,4,2,os(c,.3));R(x+2+rd(a/2),y+7,9,2,cl(c,.4))}
   if(k==='s'){pg(c,x,y,x+20,y,x+20+b,y+19,x+a,y+20);for(let q=2;q<20;q+=5)L(x+q,y+1,x+q+a,y+18,LC)}
   if(k==='p'){R(x,y,10,4,c);pg(c,x,y+3,x+5,y+3,x+4+a,y+17,x-1+a,y+17);pg(os(c,.15),x+5,y+3,x+10,y+3,x+10+b,y+16,x+5+b,y+16)}
   if(k==='m'){R(x,y,4,8,c);R(x+rd(a/3),y+7,7,4,c);R(x,y+2,4,2,RO)}
   if(k==='v'){R(x+2,y,8,7,c);pg(c,x+2,y+6,x+10,y+6,x+13+a,y+18,x-2+a,y+18);R(x+2,y+6,8,1,CR);for(let q=0;q<4;q++)P(x+1+q*3+rd(a/2),y+12+q%2*2,CR)}
   for(const q of [1,k==='s'?18:k==='m'?2:9])R(x+q,y-2,1,3,NU)})});
 // la abuela riega y las gotas se vuelan
 const r=fl(t*1.5)%2;Z('abu',r,62,-41,34,28,r=>{gente(-3,0,{c:'#d88ab0',m:CR,pe:'#e8e0e4',la:0,p:3,br:[[2,12],[7,11-r]]});R(4,-13-r,6,5,VE);L(10,-11-r,14,-14-r,VE);R(5,-15-r,4,1,VE)});for(let i=0;i<3;i++){const u=(t*1.4+i/3)%1;R(75+u*5,-55+u*10,1,2,'#a8dcf4')}
 // humo que el viento acuesta
 for(let i=0;i<4;i++){const u=(t*.3+i/4)%1,q=3+u*6;EB(58+u*u*34,-122-u*16,q,q*.8,'#ffffff'+(u<.6?'b0':'60'))}
 // la hélice
 Z('hel',fl(t*12)%4,198,-76,38,38,n=>{for(let i=0;i<4;i++){const a=(i+n/4)*PI/2,c=cos(a),s=sin(a);pg(i%2?CR:RO,c*2,-19+s*2,c*17,-19+s*17,c*13-s*8,-19+s*13+c*8);L(0,-19,c*17,-19+s*17,MO)}EQ(-3,-22,7,AM);EQ(-1,-20,3,MO)});
 // la casa que se despegó, con su pedazo de jardín, tirando de las sogas
 const b=rd(sin(t*1.1)*2),X=274;for(const [x,q] of [[238,-22],[314,24],[253,-14]])L(x,-6,X+q,-44+b,ML);
 Z('isla',0,X,-14+b,76,118,()=>{g.translate(0,-30);for(let i=-27;i<28;i++){const d=rd(27*(1-abs(i/28)**1.8)*(.7+.3*hs(fl(i/4)+9,2)))+4;R(i,0,1,d,hs(fl(i/4),5)>.5?CB:TI);R(i,d*.45,1,d*.55,i>4?TP:TO);if(i%6===0)R(i,d,1,3+hs(i,2)*4,PO)}
  for(let i=-28;i<29;i++)R(i,-1,1,4+hs(i,4)*3,i%4?PA:PO);R(-28,-2,57,2,PC);
  entab(-19,-34,38,32,'#a8d4d0');puerta(-13,-2,12,26,RO);vent(5,-25,9,11,0,'#f08ab0');tejas(-50,4,-12,12,3.4,AM,'#e8b048','#c08838',4,1);R(-13,-53,26,4,'#c08838');R(-13,-53,26,1,cl(AM,.5));
  R(8,-64,6,13,PI2);R(7,-65,8,2,PI3);palo(-24,-2,17,2,CR);R(-27,-18,8,5,RO);R(-27,-18,8,1,cl(RO,.4));michi(22,-2,{c:0,m:AZ,br:[[-7,6],[6,12]]});R(-1,-70,1,18,MO);pg(AM,0,-70,8,-67,0,-64);
  });
 // escala de soga y el que sube con las compras
 for(const x of [263,270])L(x,-43+b,x-1,-9,ML);for(let y=-40;y<-10;y+=5)R(262,y+b,8,1,MA);
 const e=fl(t*2)%2;Z('sube',e,266,-20+b-e*2,24,24,e=>{gente(0,0,{k:19,c:AZ,h:AM,ht:1,p:2,br:[[-3,3+e*3],[4,5-e*3]]});R(-9,-12,6,7,MA);R(-9,-12,6,1,ML);R(-8,-15,2,3,PA)});
 // el malacate
 const m=fl(t*3)%4;L(305,-9,X+20,-44+b,ML);Z('mala',m,302,0,20,22,m=>{R(-6,-4,14,4,MO);R(-5,-11,3,8,MA);R(5,-11,3,8,MA);EQ(-3,-13,9,ML);EQ(-1,-11,5,MO);const a=m*PI/2;L(1,-9,1+cos(a)*7,-9+sin(a)*7,RO,2)})},
piezas:[{x:104,f:()=>S(54,49,()=>{ // baúl de mimbre con la ropa doblada
 R(0,23,54,4,'#e0904c');R(0,23,54,1,CREAM);R(0,26,54,1,'#8a5030');for(let j=0;j<20;j++)for(let i=0;i<50;i++)P(2+i,27+j,(fl(i/4)+fl(j/3))%2?'#f0b868':'#d08a40');R(2,27,2,20,'#ffe0a0');R(49,27,3,20,'#a86028');R(2,36,50,3,'#e8504a');R(2,36,50,1,'#ff9a88');R(22,33,10,8,'#ffcf42');R(25,36,4,3,'#8a5030');R(3,47,7,2,'#7a4a2c');R(44,47,7,2,'#7a4a2c');
 [[13,17,38,6,'#3a80d0'],[15,11,34,6,'#fff0d0'],[13,5,38,6,'#e8504a']].forEach(([x,y,w,h,c])=>{R(x,y,w,h,c);R(x,y,w,1,lt(c,.45));R(x,y+h-1,w,1,dk(c,.25));EQ(x+w-5,y,6,dk(c,.12));R(x+4,y+2,2,h-3,lt(c,.4));R(x+9,y+2,2,h-3,lt(c,.4))});R(12,1,41,4,'#4cb8a0');R(12,1,41,1,CREAM);R(12,4,41,1,'#2a7a70')}),pl:[[0,54,26],[12,53,48]]}],
obst:[
 {b:'wk',n:2,v:24,fps:6,hb:[15,14],x:60,f:i=>S(22,17,()=>{ // michi tapado por una sábana que se le voló encima
  R(5+i,13,3,4,'#ff9a3c');R(14-i,13,3,4,'#ff9a3c');tl('#ff9a3c',2,18,9,21,6,20,2);pg('#ffffff',2,5,2,0,6,3,9,3,12,0,13,5,18,7,20,14,17,12,14,15,11,12,8,15,5,12,1,15,0,9);pg('#b8c8f0',12,6,18,7,20,14,17,12,14,15,13,10);R(3,6,2,3,INK);R(8,6,2,3,INK);for(const [x,y] of [[6,10],[13,5],[16,10],[11,11]]){R(x,y,2,2,'#ff6a8a')}})},
 {b:'st',x:190,hb:[14,12],f:()=>S(17,16,()=>{ // balde de broches
  tl('#ffffff',1,2,6,4,1,12,1,14,6);for(let i=0;i<5;i++){const c=['#ff5a4a','#ffcf42','#5ad08a','#ff8ac0','#ffcf42'][i];R(2+i*3,3-i%2*2,2,6,c);P(2+i*3,5-i%2*2,INK)}pg('#2f8af0',0,6,17,6,14,16,3,16);R(0,6,17,2,'#a0d4ff');pg('#1c5cb8',12,8,16,8,14,16,11,16);R(4,10,6,3,'#ffffff')})}
]};

/* ---------- 2 · la feria: la pared de barriletes, la calesita que gira con el viento y el puesto de nubes de azúcar ---------- */
const KC=[RO,AM,AZ,VE,'#d88ab0',LV];
const T2={w:326,
fondo(w){
 // el puesto: mostrador, y atrás una pared entera de barriletes, uno distinto del otro
 for(const x of [4,98])palo(x,0,102,5);R(9,-90,89,90,'#8a6a68');for(let x=9;x<98;x+=6)R(x,-90,1,90,'#7a5a5c');
 for(let j=0;j<3;j++){R(9,-67+j*20,89,1,MO);for(let i=0;i<6;i++){const x=17+i*14.5,y=-78+j*20,c=KC[(i+j*2)%6],d=KC[(i*2+j+3)%6],k=(i*5+j*7)%4;
  if(k===0)rombo(x,y,12,16,c,CR);else if(k===1){estre(x,y+1,7,c);EQ(x-2,y-1,4,CR)}else if(k===2){R(x-5,y-6,10,14,c);R(x-5,y-2,10,5,'#c8e8f0');R(x-5,y-6,1,14,MO);R(x+4,y-6,1,14,MO);R(x,y-6,1,14,MO)}else{pg(c,x-7,y+3,x,y-7,x+7,y+3,x,y);pg(d,x-3,y+1,x,y-7,x+3,y+1,x,y);tl(d,1,x,y,x+2,y+4,x-1,y+8)}}}
 R(9,-28,89,28,'#5a4458');R(6,-26,95,4,ML);R(6,-26,95,1,CR);R(6,-23,95,1,MO);entab(8,-22,91,22,'#d86a58');for(let i=0;i<6;i++)rombo(16+i*15,-13,10,14,i%2?AM:CR,i%2?CR:AM);
 toldo(2,-104,104,VE,CR,11);R(0,-107,108,4,MA);R(0,-107,108,1,ML);
 cart(W3('FERIA DEL VIENTO','WIND FAIR','FEIRA DO VENTO'),54,-123,RS);for(const x of [30,78])R(x,-111,2,5,MO);
 gente(33,-24,{k:21,c:AZ,h:AM,ht:1,ba:'#f0e8e0',br:[[-6,10],[8,5]]});rombo(43,-42,9,12,RO,CR);gente(70,-24,{c:LV,la:1,pe:'#c86a3a',p:3,d:-1,br:[[-6,12],[5,12]]});R(56,-30,10,4,CR);R(56,-28,10,1,RO);R(6,-26,95,4,ML);R(6,-26,95,1,CR);
 for(let i=0;i<3;i++){EQ(80+i*6,-32,6,KC[i]);EQ(82+i*6,-30,2,CR)}
 nene(108,0,{c:AM,p:2,d:-1,br:[[-6,3],[4,11]]});oveja(120,0,-1,AZ);
 // la calesita: base y eje (lo que gira va en vivo)
 R(136,-3,92,3,MO);R(133,-6,98,4,CB);R(133,-6,98,1,CL);for(let i=0;i<12;i++)R(136+i*8,-4,4,2,i%2?AM:CR);
 // mástil con banderines hasta el puesto de nubes
 palo(238,0,96,4);EQ(237,-99,6,AM);soga(106,-103,181,-113,MO,5);soga(181,-113,239,-92,MO,5);soga(241,-92,w-4,-84,MO,10);for(let i=0;i<9;i++){const u=(i+1)/10,x=241+u*(w-245),y=-92+u*8+sin(PI*u)*10;pg(KC[i%6],x-3,y,x+4,y,x,y+7)}
 palo(w-6,0,86,4);
 // cola del puesto de nubes
 gente(304,0,{c:VE,h:'#4a5a80',bu:RO,p:1,d:-1,br:[[-6,9],[5,12]]});R(296,-15,1,7,MA);EB(292,-23,10,9,'#ffc8dc');EB(293,-23,6,5,NU);michi(316,0,{c:1,m:AM,pie:1,br:[[-6,8],[6,12]]});R(309,-15,1,5,MA);EB(305,-21,8,7,'#c8e4ff');
 R(242,-2,16,2,MO);dorm(251,-2,2);mata(131,0,.9,AM);mata(234,0,.8,RO);velo(w)},
vivo(w,t){const X=182;
 // calesita: los de atrás, el eje, los de adelante
 todas('bi',6,24,88,n=>{const c=[RO,AZ,'#e8a838'][n%3],q=n>2?(z=>os(z,.3)):(z=>z);g.scale(n>2?-1:1,1);R(0,-88,1,88,q(AM));
  if(n%3===0){EB(-8,-13,15,9,q(CR));pg(q(CR),4,-10,7,-19,10,-19,9,-8);EQ(6,-22,6,q(CR));pg(q(AM),11,-20,14,-18,11,-17);R(-4,-13,8,3,q(c));pg(q(c),-3,-9,-10,-4,-9,-11)}
  if(n%3===1){pg(q(c),-10,-11,11,-11,7,-4,-7,-4);R(-10,-11,21,1,q(CR));pg(q(CR),3,-26,3,-13,10,-13)}
  if(n%3===2){EB(-9,-13,17,9,q(c));pg(q(c),-7,-9,-13,-14,-12,-5);pg(q(CR),-2,-6,4,-6,-1,-2);R(5,-10,1,2,q(INK));R(-3,-12,1,7,q(CR))}
  const s=[1,3,0][n%3];R(-3,-18,6,6,q([VE,AM,LV][n%3]));EQ(-3,-25,7,q(PIE[s]));R(-3,-25,7,2,q('#5a4048'));P(1,-21,q(INK));P(3,-21,q(INK));L(1,-16,3,-20,q(PIE[s]))});
 const a0=t*.8,l=[0,1,2,3,4,5].map(i=>[cos(a0+i*PI/3),sin(a0+i*PI/3),i]),pone=q=>{for(const [c,s,i] of l)if((s>0)===q)D(M['bi'+(i%3+(q?0:3))],X-c*37-12,-95+s*3+sin(t*2.4+i*2)*2)};
 pone(false);R(X-4,-84,8,79,AM);R(X-4,-84,3,79,CR);R(X+3,-84,1,79,'#c08838');for(let i=0;i<5;i++)R(X-4,-18-i*15,8,3,RO);pone(true);
 // techo de lona y las velas que la hacen girar
 const n=fl(t*8)%4;todas('tec',4,112,34,n=>{for(let j=0;j<18;j++){const q=8+j*2.45;for(let x=-rd(q);x<q;x++){const u=Math.asin(clamp(x/q,-1,1))/PI+.5,c=fl(u*7+n/2)%2?RO:CR;P(x,-31+j,u>.76?os(c,.18):u<.2?cl(c,.2):c)}}for(let i=0;i<13;i++){const c=fl(i+n/2)%2?AM:AZ;EB(-52+i*8,-15,8,9,c);R(-52+i*8,-14,8,2,cl(c,.4))}R(-52,-15,104,2,MA)});D(M['tec'+n],X-56,-111);
 todas('vel',4,64,30,n=>{R(-1,-30,3,30,MA);for(let i=0;i<4;i++){const c=cos((i+n/4)*PI/2+.3)*27;pg(i%2?CR:RO,0,-25,c,-22,c,-6,0,-4);L(0,-25,c,-22,MO);L(0,-4,c,-6,MO);L(c,-22,c,-6,MO)}EQ(-3,-30,7,AM)});D(M['vel'+fl(t*6)%4],X-32,-139);
 // barriletes de muestra, atados al puesto y a la mano de los chicos
 for(const [i,x0,y0,x,y] of [[0,6,-107,20,-138],[1,103,-107,112,-141],[2,308,-17,276,-128]]){const u=x+sin(t*.9+i*2)*4,v=y+cos(t*1.2+i)*3;L(x0,y0,(x0+u)/2+3,(y0+v)/2+4,CR);L((x0+u)/2+3,(y0+v)/2+4,u,v+4,CR);Z('ba'+i,0,u,v+18,20,32,()=>{const c=[LV,RO,VE][i];i===1?(estre(0,-20,10,AM),EQ(-3,-23,6,RO)):rombo(0,-22,16,23,c,CR);tl(c,1,0,-9,3,-5,-1,-1)})}},
piezas:[{x:240,f:()=>S(52,50,()=>{ // el carro de las nubes de azúcar
 R(0,24,52,4,'#e0904c');R(0,24,52,1,CREAM);R(0,27,52,1,'#8a5030');R(2,28,48,15,'#ff8ab4');R(2,28,48,2,'#ffc8dc');R(2,40,48,3,'#d0588c');for(let i=0;i<3;i++){EB(6+i*15,32,11,6,'#ffffff');EB(8+i*15,30,6,6,'#ffffff')}for(const x of [5,35]){EQ(x,38,12,'#8a5030');EQ(x+2,40,8,'#ffcf42');EQ(x+4,42,4,'#8a5030')}
 R(17,5,2,19,'#fff0c0');R(47,5,2,19,'#fff0c0');EB(22,17,22,7,'#c8d4f0');R(22,21,22,3,'#7a90c8');EB(24,11,18,10,'#ffffff');EB(27,9,9,7,'#ffffff');EB(32,13,9,6,'#ffc8dc');
 for(let i=0;i<5;i++){R(14+i*7.6,1,8,6,i%2?'#ffffff':'#3a9ad8');EB(14+i*7.6,4,8,5,i%2?'#ffffff':'#3a9ad8')}R(14,0,38,3,'#e0904c');R(14,0,38,1,CREAM);
 L(6,24,6,16,'#c8783c');EB(1,8,11,10,'#a8dcff');EB(2,8,6,5,'#ffffff')}),pl:[[0,52,26],[14,52,50]]}],
obst:[
 {b:'wk',n:2,v:22,fps:4,hb:[16,13],x:130,f:i=>S(22,18,()=>{ // tortuga a vela
  R(11,0,1,9,'#8a4a28');pg('#ff5a3c',12,0,12,8,20,8);pg('#ffffff',10,1,10,8,4,8);EB(4,7,16,9,'#2fae5a');EB(6,7,9,5,'#7ee08a');for(const x of [8,13])R(x,9,2,4,'#1c7a48');R(4,13,16,2,'#ffe07a');EB(0,8-i%2,7,7,'#b8f06a');R(1,10-i%2,2,2,INK);R(6+i*2,15,3,3,'#8ad04a');R(15-i*2,15,3,3,'#8ad04a')})},
 {b:'st',x:28,hb:[12,13],f:()=>S(17,18,()=>{ // molinete en su maceta
  R(8,7,2,8,'#ffffff');pg('#ff4a5a',8,6,8,0,14,3);pg('#ffcf42',8,6,16,7,12,12);pg('#3aa0f0',8,6,8,13,2,10);pg('#5ad070',8,6,0,5,4,1);R(7,5,3,3,INK);P(8,6,'#ffffff');R(3,12,12,2,'#ffb060');R(4,14,10,4,'#f0702c');R(4,14,3,4,'#ffa860')})}
]};

/* ---------- 3 · el embarcadero: en el galpón de lona inflan uno a fuelle; de la torre de control sale el de retazos ---------- */
const T3={w:322,
fondo(w){
 // el galpón: costillas de madera y lona, abierto adelante
 for(let y=-84;y<0;y++){const k=rd(54*rz(1-((-y)/86)**2.4));R(58-k,y,k*2,1,y%14>-3?'#d8c4a8':'#e8d8bc');R(58+k*.5,y,k*.5,1,'#c8b0a0');R(58-k,y,3,1,CR);R(58+k-3,y,3,1,'#a89088')}
 for(let y=-73;y<0;y++){const k=rd(46*rz(1-((-y)/75)**2.4));R(58-k,y,k*2,1,y>-24?'#6a6484':'#5a5478')}
 for(const s of [.42,.72])for(let y=-72;y<0;y++){const k=46*s*rz(1-((-y)/75)**2.4);R(58-k,y,2,1,MO);R(58+k-2,y,2,1,MO)}R(57,-73,2,30,MO);for(const y of [-50,-26])R(58-46*rz(1-(-y/75)**2.4),y,92*rz(1-(-y/75)**2.4),1,MO);
 for(let i=0;i<4;i++)R(28+i*16,-52,1,6,ML),bolsa(29+i*16,-41,8,7,[RO,CR,AM,VE][i]);
 for(const [x,d] of [[3,1],[113,-1]]){estaca(x);L(x,-6,x+d*14,-62,ML)}
 cart(W3('GLOBOS','BALLOONS','BALÕES'),58,-97,AZ);palo(57,-98,24,2,MO);pg(RO,59,-122,71,-119,59,-115);
 // la torre de control sobre pilotes: reloj, telescopio y el que da la salida
 for(const x of [136,154,182])palo(x,0,54,4);L(139,-8,155,-44,os(MA),2);L(157,-44,183,-8,os(MA,.35),2);L(157,-8,183,-44,os(MA),2);R(126,-56,100,5,MA);R(126,-56,100,1,ML);R(126,-52,100,1,MO);for(let x=130;x<224;x+=12)R(x,-55,1,3,MO);
 entab(134,-94,50,38,'#e8b8a0');tejas(-112,5,146,170,3.6,AZ,'#4a88c8',AS,4);R(143,-115,31,4,AS);R(143,-115,31,1,cl(AZ,.5));R(129,-93,60,2,MO);
 vent(140,-83,15,13);puerta(166,-56,12,27,AS);gente(147,-68,{c:RO,h:AS,p:2,d:1,br:[[3,9],[8,8]]});R(138,-70,19,14,'#e8b8a0');R(138,-70,19,2,CR);R(137,-60,20,1,os('#e8b8a0',.15));
 EQ(116,-83,17,MO);EQ(117,-82,15,CR);R(124,-80,1,6,INK);R(124,-75,5,1,INK);for(const [x,y] of [[124,-81],[124,-70],[118,-75],[130,-75]])P(x,y,RS);R(131,-76,4,3,MO); // el reloj de las salidas
 for(let x=188;x<224;x+=6)R(x,-66,2,10,CR);R(187,-67,38,2,CR);R(187,-67,38,1,NU);gente(196,-56,{c:'#d88ab0',la:1,h:CR,ht:1,p:3,br:[[-4,14],[6,11]]});R(200,-61,8,5,MA);R(200,-61,8,1,ML);R(187,-67,38,2,CR);
 for(let y=-50;y<0;y+=6)R(206,y,10,2,ML);palo(204,0,54,2);palo(216,0,54,2); // escalera de la tripulación
 nene(211,-15,{c:AM,h:RO,d:1,p:1,br:[[4,4],[5,8]]});
 // en tierra: lastre, canastos y el michi que espera el suyo
 for(const [x,y] of [[228,0],[239,0],[234,-8]])bolsa(x,y,11,9);
 R(284,-4,30,4,MA);R(284,-4,30,1,ML);R(286,-22,1,18,ML);R(312,-22,1,18,ML);R(282,-34,34,12,'#3c5a62');R(282,-34,34,1,ML);R(282,-23,34,1,ML);txt(W3('PRONTO','SOON','LOGO'),299,-31,AM,1,.5);michi(293,-4,{c:3,m:RO});michi(306,-4,{c:0,h:AZ});
 estaca(224);estaca(279);mata(120,0,.9,AM);mata(319,0,.8,RO);mata(8,0,.8);velo(w)},
vivo(w,t){
 // el globo que se va inflando en el galpón
 const f=[0,1,2,1][fl(t*2.2)%4];todas('inf',3,80,46,f=>{const A=26+f*3;for(let x=-36;x<30;x++){const u=(x+36)/66,h=A*sin(PI*min(1,u*.9+.1))**.55*(1+.08*sin(u*9+f));for(let y=0;y<h;y++){const v=y/h,c=fl(v*5+u*.8)%2?AM:'#f08a4c';P(x,-y-1,v>.86?cl(c,.35):v<.2?os(c,.22):(x*7+y*3)%23===0?os(c,.12):c)}}pg('#f08a4c',28,-16,38,-12,38,-5,28,-2)});D(M['inf'+f],18,-46);
 Z('fue',f,104,0,40,28,f=>{pg(MA,-20,-12,-6,-15+f,-6,-3,-20,-6);pg(ML,-20,-12,-6,-15+f,-6,-12+f);R(-6,-16+f,3,14,MO);gente(6,0,{c:VE,h:CR,ht:2,d:-1,p:1,br:[[-8,7+f],[-7,12]]})});
 // anemómetro
 Z('ane',fl(t*9)%3,158,-114,28,18,n=>{R(0,-16,1,16,MO);const q=[12,7,2][n];R(-q,-15,q*2+1,1,MO);EQ(-q-2,-17,5,RO);EQ(q-2,-17,5,AM)});
 // el de retazos, listo: tira de las sogas y los de arriba saludan
 const b=rd(sin(t*1.1)*2),X=256;L(224,-6,X-11,-46+b,ML);L(279,-6,X+11,-46+b,ML);
 Z('ret',0,X,-38+b,86,118,()=>{const r=38,C=[VE,'#7ab8a8',CR,'#e8a858','#d87868',LV];for(let j=0;j<82;j++){const v=j/82,k=r*(v<.5?rz(1-((.5-v)/.5)**2):1-.8*((v-.5)/.5)**1.7);for(let x=-rd(k);x<k;x++){const u=Math.asin(clamp(x/k,-1,1))/PI+.5,a=fl(u*8),e=fl(v*7+(a%2)*.5),fu=u*8-a,fv=v*7+(a%2)*.5-e;let c=C[fl(hs(a+3,e+5)*6)];if(fu<.09||fv<.09)c=os(c,.3);else if(hs(a,e)>.6&&(fl(fu*5)+fl(fv*4))%2)c=cl(c,.3);P(x,-116+j,u>.74?os(c,(u-.74)*1.1):u<.3?cl(c,.18):c)}}
  R(-9,-35,18,2,MO);for(const x of [-12,-5,5,12])L(x*.7,-33,x,-13,ML);R(-4,-31,8,3,PI1);pg(AM,-2,-31,3,-31,0,-37);
  gente(-6,-5,{c:RO,h:MO,bu:CR,br:[[-7,2],[4,12]]});gente(7,-5,{c:AZ,pe:'#c86a3a',la:1,p:3,d:-1,br:[[-3,12],[8,3]]});for(let j=0;j<13;j++)for(let i=-14;i<14;i++)P(i,j-13,(fl(i/3)+fl(j/2)+20)%2?'#c08a4e':'#a87040');R(-15,-14,30,3,CB);R(-15,-14,30,1,CL);for(const x of [-13,-3,8])bolsa(x+3,0,6,6)});
 // la que carga el lastre
 const m=fl(t*1.6)%2;Z('car',m,268,0,30,26,m=>{gente(0,0,{c:LV,h:AM,ht:2,d:-1,p:2,br:[[-7,12-m*3],[-6,14-m*3]]});bolsa(-9,-7+m*-3,9,8)})},
piezas:[{x:128,f:()=>S(58,50,()=>{ // carrito de equipaje
 for(const x of [6,42]){EQ(x,39,11,INK);EQ(x+1,40,9,'#ffcf42');EQ(x+3,42,5,'#a8482c')}R(0,39,58,3,'#e8504a');R(0,39,58,1,'#ff9a88');
 R(2,26,26,13,'#2f8ac8');R(2,26,26,2,'#8accf4');R(6,28,3,11,'#ffcf42');R(20,28,3,11,'#ffcf42');R(12,30,6,4,CREAM);R(29,26,27,13,'#c8783c');R(29,26,27,2,'#f0b064');R(40,31,6,4,'#ffcf42');for(const x of [30,52])R(x,28,3,11,'#8a4a2c');R(0,23,58,4,'#e0904c');R(0,23,58,1,CREAM);R(0,26,58,1,'#8a5030');
 R(16,4,38,19,'#3cae88');R(16,4,38,2,'#90e8c0');R(16,20,38,3,'#1f7a60');EQ(29,8,11,CREAM);pg('#e8504a',34,9,38,13,34,18,30,13);for(const x of [16,51])for(const y of [4,20])R(x,y,3,3,'#ffcf42');R(15,1,40,3,'#ffcf42');R(15,1,40,1,CREAM);EB(2,11,12,12,'#ff7aa0');EB(3,12,6,5,'#ffc0d4');R(5,9,6,3,'#ffcf42')}),pl:[[0,58,26],[15,55,48]]}],
obst:[
 {b:'fl',n:2,v:46,fps:4,y:[7,9],amp:1,hb:[15,14],x:70,f:i=>S(18,20,()=>{ // ratón en su globito
  EB(1,0,15,13,'#ff4a7a');EB(3,1,6,6,'#ffc0d4');R(8,0,3,12,'#ffffff');L(5,11,6,15,'#ffffff');L(12,11,11,15,'#ffffff');EQ(5,10,6,'#8a8ab0');EB(4,9,3,3,'#ffb0c0');EB(9,9,3,3,'#ffb0c0');P(6,12,INK);P(8,12,INK);R(4,15,10,5,'#f0a040');R(4,15,10,1,CREAM);R(6,17,2,1,'#a85a28');R(10,17,2,1,'#a85a28');L(14,13,17,11+i*3,'#8a8ab0')})},
 {b:'st',x:214,hb:[17,12],f:()=>S(20,14,()=>{ // ancla de globo con su soga
  EB(0,6,20,8,'#ffd050');EB(3,7,14,5,'#c8842c');EB(6,8,8,3,'#ffd050');R(9,1,3,10,'#4a6ae0');EB(8,0,5,4,'#4a6ae0');P(10,1,'#ffffff');R(5,4,11,2,'#4a6ae0');R(5,4,11,1,'#a8bcff');tl('#4a6ae0',2,3,8,6,12,14,12,17,8);R(0,13,20,1,'#a8602c')})}
]};
calleSecreta(26,{tramos:[T1,T2,T3],
 cruce:{t:'fija',n:2,f:w=>S(w,27,()=>{ // lona tirante sobre una piedra que flota: acá no rebota, así que va con tablas
  pg(TI,2,9,w-2,9,w*.76,18,w*.55,26,w*.42,24,w*.22,17);pg(TO,w*.5,12,w-4,10,w*.74,18,w*.55,26,w*.46,24);R(1,8,w-2,3,PA);R(1,8,w-2,1,PC);for(let x=3;x<w-3;x+=5)R(x,11,1,1+x%3,PO);
  for(let x=0;x<w;x++){const c=fl(x*7/w)%2?CR:RO;R(x,3,1,4,c);R(x,6,1,1,os(c,.3))}for(const x of [1,w-4]){R(x,2,3,8,ML);R(x,6,3,1,MO)}R(0,0,w,4,'#e0904c');R(0,0,w,1,CREAM);R(0,3,w,1,'#8a5030');for(let x=8;x<w-3;x+=9)R(x,1,1,2,'#a86030')})}});
}


{
camino(26, { st: 'viento', say: ['LOS TALLERES DEL VIENTO', 'THE WIND WORKSHOPS', 'AS OFICINAS DO VENTO'], cartel: [['VIENTO', 'WIND', 'VENTO'], '#e8604c', '#fff0d0', '#ffd060'], base: '#c4e6f4', bajo: '#b0785a',
  salida: () => RK.salida({ wall: '#fff0d0', line: '#d8c0a0', cap: '#e8604c', capS: '#b84848', frame: '#a8764a', door: '#3a7ac0', plain: 1 }),
  p: .92, max: 4, secs: 32, aire: .86, inicio: 'muelle', final: 'faro', mazo: ['barriletes', 'molino', 'correo', 'lavanda', 'velas', 'escuelita'], foto: ['barriletes', 110], ...ISL });
}
// La calle deja de ser una juguetería: casas de los talleres del viento, sin bloques con letras ni juguetes.
{ const q = TH[26];
  Object.assign(q.bld[0], { wall: 'panel', cols: ['#fff0d0', '#f4dcb8', '#f8e4d0', '#dcecf0'], trim: '#c89a6a', win: 'round', frame: '#a8764a', glass: '#4a7ab0', roofC: ['#e8604c', '#3f78b8', '#d8804a'], doorC: ['#3a7ac0', '#b84848'], rail: 'solid', railC: '#fff0d0', ledgeC: '#c89a6a' });
  q.plaza = q.plaza.filter(e => e.k === 'tree' || e.rk === 'cloud' || e.rk === 'mush'); q.plaza.push({ k: 'lamp', lk: 2, lc: '#ffd060', p: 2 });
  q.haz = { low: ['resorte'], move: ['slinky', 'pogo', 'pelotaPlaya'], air: ['globo', 'avionPapel'], plat: ['resorte'] };
  q.pit = ['hole', '#8cc4e4'];
}

