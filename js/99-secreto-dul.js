'use strict';
/* ============ Valle de Caramelo: la fábrica de dulces. Dibujos en DUL.esc.<id>, la calle y el alta al final (motor: 99-caminos y 99-mecanicas) ============ */
const DUL = { esc: {} };

/* ============ Valle de Caramelo, camino «La fábrica de dulces»: azucar (inicio), calderas, moldes y horno ============ */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+2.3)*43758.5453;return q-fl(q)},rz=Math.sqrt,W3=(e,n,p)=>words280(e,n,p);
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const pon=(k,x,y,w,h,f)=>D(memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h);f()})),x-(w>>1),y-h); // pose horneada: x al centro, y al pie
const LA='#c07868',LO='#8a4e50',CO='#d88a4a',CR='#fff0d4',FR='#d8486a',ME='#7ad0b0',CH='#5a342c',VP='#f8e8dc',MA='#a8704e',HI='#5e5468',OR='#f0b850',AZ='#fbf4ec',KA='#d8923e',SO='#4a2844',BL='#ffffff',NA='#e89a4a',FU='#e8486a';
const no=(c,k=.3)=>mix(c,SO,k);
const TB=(x,y,w,h,c,k)=>{R(x,y,w,h,c);R(x,y,w,1,lt(c,k))}; // tabla con el filo claro
const C5=lt(CO,.5),CN=no(CO,.4),CQ=no(CO,.2),H3=lt(HI,.3),MN=no(MA,.2),C3=lt(CO,.35),CM=no(CO,.35),BO=mix(CR,LO,.5),BN=mix(CR,LO,.3); // tonos que se repiten
const halo=(x,y,r,c='#ffc070',n=4,a='16')=>{for(let i=0;i<n;i++){const k=r*(1-i/n);EB(x-k,y-k,k*2,k*2,c+a)}};
const hueco=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='destination-out';f();g.globalCompositeOperation=q},chico=(x,y,k,f)=>{g.save();g.translate(x,y);g.scale(k,k);f();g.restore()};
const velo=(x,y,w,h,c='#f0c0a8')=>{for(let i=0;i<4;i++)R(x-6+i*3,y-6+i*3,w+12-i*6,h+6-i*3,c+'20')}; // aire detrás de las piezas
/* ---------- materiales ---------- */
const ladr=(x,y,w,h,c=LA,k=1)=>{R(x,y,w,h,no(c,.13*k));for(let j=0;j*6<h;j++)for(let i=-(j%2)*6,n=0;i<w;i+=12,n++){const a=max(0,i),b=min(w,i+11),q=hs(n+j*37,x+y);if(b>a)R(x+a,y+j*6,b-a,min(5,h-j*6),q>.84?lt(c,.13*k):q<.16?no(c,.12*k):q>.5?lt(c,.04*k):c)}};
const azul=(x,y,w,h,c,s=8)=>{R(x,y,w,h,no(c,.2));for(let j=0;j*s<h;j++)for(let i=0;i*s<w;i++){const a=min(s-1,w-i*s),b=min(s-1,h-j*s),q=hs(i+j*31,x);R(x+i*s,y+j*s,a,b,q>.8?lt(c,.12):q<.2?no(c,.07):c);if(q>.3)R(x+i*s+1,y+j*s+1,min(a-1,3),1,lt(c,.35))}};
const torno=(x,y,h,f,c,b=1)=>{for(let j=0;j<h;j++){const m=f(j/h,j),Y=y-h+j,s=(a,b,q)=>{const p=rd(x+a*m),z=rd(x+b*m);R(p,Y,z-p,1,q)};s(-1,1,c);s(-1,-.86,no(c,.22*b));s(-.7,-.42,lt(c,.22*b));s(-.62,-.54,lt(c,.5*b));s(.3,.7,no(c,.13*b));s(.7,1,no(c,.3*b));s(.9,1,no(c,.18*b))}}; // cuerpo redondo: f da el medio ancho en cada fila
const remache=(x,y,w,c,s=5)=>{for(let i=2;i<w-1;i+=s){P(x+i,y,lt(c,.45));P(x+i,y+1,no(c,.35))}};
const viga=(x,y,w,h=8,c=HI)=>{TB(x,y,w,h,c,.35);R(x,y+1,w,1,lt(c,.12));R(x,y+h-2,w,2,no(c,.35));if(h>5)remache(x,y+3,w,c,7)};
const pilar=(x,y0,y1,w=12,c=LO)=>{ladr(x,y0,w,y1-y0,c,.8);R(x,y0,2,y1-y0,lt(c,.18));R(x+w-3,y0,3,y1-y0,no(c,.28));for(let y=y1-14,i=0;y>y0+10;y-=22,i++)R(x,y,w,6,mix(CR,c,.35)),R(x,y,w,1,CR),R(x,y+5,w,1,no(c,.3));R(x-1,y1-5,w+2,5,no(c,.2));R(x-1,y1-5,w+2,1,lt(c,.3));R(x-1,y0,w+2,5,mix(CR,c,.3));R(x-1,y0,w+2,1,CR);R(x-1,y0+5,w+2,1,no(c,.4))};
const cano=(c,k,...l)=>{const p=par(l);TL(p,no(c,.3),k);TL(p.map(([x,y])=>[x,y-(k>4?1:0)]),c,max(1,k-2));TL(p.map(([x,y])=>[x-(k>4?1:0),y-(k>4?2:1)]),lt(c,.4),1)};
const brida=(x,y,w=9,h=3,c=CO)=>{R(x-w/2,y,w,h,lt(c,.15));R(x-w/2,y,w,1,lt(c,.5));R(x-w/2,y+h-1,w,1,no(c,.35))};
const reloj=(x,y,r,a=-.8,c=CO)=>{EB(x-r,y-r,r*2+1,r*2+1,no(c,.2));EB(x-r+1,y-r+1,r*2-1,r*2-1,lt(c,.2));EB(x-r+2,y-r+2,r*2-3,r*2-3,CR);for(let i=0;i<7;i++){const q=PI*(1+i/6);P(x+cos(q)*(r-3),y+sin(q)*(r-3),i>4?FR:HI)}L(x,y,x+cos(a)*(r-3),y+sin(a)*(r-3),FR,1);P(x,y,INK)};
const lamp=(x,y0,y,c=ME,r=34)=>{R(x,y0,1,y-y0,HI);pg('#ffe0a014',x-5,y+6,x+6,y+6,x+r*.8,y+r*2,x-r*.8,y+r*2);halo(x,y+7,r*.6,'#ffd890',3,'20');EB(x-3,y+3,7,6,'#fff4c8');pg(c,x-2,y,x+3,y,x+9,y+6,x-8,y+6);pg(no(c,.25),x+1,y,x+3,y,x+9,y+6,x+4,y+6);R(x-8,y+6,17,1,lt(c,.4));R(x-1,y-2,3,2,CO)};
const cartel=(s,x,y,c=FR,f=CR,k=1)=>{const w=tw(s,k)+12,a=rd(x-w/2),h=5*k+8;R(a+1,y+1,w,h,no(LO,.4));R(a,y,w,h,CR);TB(a+1,y+1,w-2,h-2,c,.3);txt(s,x,y+4,f,k,.5)};
const madera=(x,y,w,h,c=MA,v=0)=>{R(x,y,w,h,c);if(v)for(let i=0;i<w;i+=7){R(x+i,y,1,h,no(c,.25));R(x+i+1,y,1,h,lt(c,.12))}else for(let j=0;j<h;j+=6){R(x,y+j,w,1,lt(c,.15));R(x,y+j+5,w,1,no(c,.25))}for(let i=0;i<w*h/90;i++)R(x+hs(i,w)*(w-6),y+hs(i,h)*(h-1),5,1,no(c,.12))};
const mesa=(x,y,w,h=13,c=MA)=>{R(x,y-h,w,3,lt(c,.15));R(x,y-h,w,1,lt(c,.45));R(x,y-h+3,w,1,no(c,.4));for(const a of [2,w-5]){R(x+a,y-h+4,3,h-4,c);R(x+a+2,y-h+4,1,h-4,no(c,.35))}R(x+4,y-5,w-8,2,no(c,.25))};
const frasco=(x,y,c,h=11,w=8,f=0)=>{R(x-w/2,y-h+2,w,h-2,mix(c,CR,.5));R(x-w/2,y-h*.72,w,h*.72,no(c,.08));for(let i=0;i<w*h/9;i++)R(x-w/2+hs(i,x)*(w-1),y-h*.7+hs(i,x+2)*(h*.7-2),f?1:2,f?1:2,lt(c,i%2?.4:.15));R(x-w/2+1,y-h+3,1,h-4,AZ);TB(x-w/2+1,y-h,w-2,2,CO,.4)};
const bolsa=(x,y,w=17,h=11,c='#ecdcc0',s=FR)=>{EB(x-w/2,y-h,w,h+1,c);R(x-w/2+1,y-h*.6,w-2,h*.6,c);EB(x-w/2+2,y-h+1,w*.5,h*.4,lt(c,.4));R(x-w/2+2,y-2,w-4,2,no(c,.16));R(x+w/2-3,y-h*.7,2,h*.6,no(c,.16));R(x-w*.17,y-h*.62,w*.34,3,s);R(x-w/2-1,y-4,2,3,lt(c,.2));R(x+w/2-1,y-4,2,3,no(c,.2));for(let i=3;i<w-4;i+=3)P(x-w/2+i,y-h+1,no(c,.25))}; // bolsa de azúcar acostada
/* ---------- la gente del pueblo ---------- */
// vecino de 21 px. p piel, t remera, b pantalón, f pollera, a delantal, pelo, largo, rod(ete), gor(ra): pan(uelo), go(rra) o co(cinero), y color, gaf, bar(ba), d mira, br manos desde los hombros, ch(ico)
const per=(x,y,o={})=>{const d=o.d||1,p=o.p||SKINS[0],t=o.t||ME,k=o.ch?6:0,T=y-21+k,q=o.pelo||CH,B=o.br||[[-3,6],[3,6]],b=o.b||'#6a5470',c=T+15-(k>>1);
 if(o.f){pg(o.f,x-3,c-2,x+4,c-2,x+6,y-3,x-5,y-3);R(x-5,y-4,11,1,no(o.f,.25));R(x-2,y-3,2,2,p);R(x+2,y-3,2,2,p)}else{R(x-3,c,3,y-c,b);R(x+1,c,3,y-c,no(b,.15))}R(x-3+(d>0?0:-1),y-2,4,2,CH);R(x+1+(d>0?0:-1),y-2,4,2,CH);
 R(x-3,T+7,8,c-T-7+1,t);R(d>0?x-3:x+3,T+8,2,c-T-7,no(t,.22));if(o.a){R(x-1+(d>0?1:-1),T+8,4,4,o.a);R(x-2+(d>0?0:0),T+11,6,o.f?c-T-6:c-T-7,o.a);R(x-3,T+11,8,1,no(o.a,.2))}
 if(o.largo)R(d>0?x-4:x+2,T+2,3,9,q);EB(x-3,T,8,8,p);R(x-3,T,8,2,q);R(d>0?x-3:x+3,T,2,5,q);P(x+(d>0?2:-1),T+4,INK);P(x+(d>0?4:-3),T+4,INK);P(x+(d>0?1:0),T+6,no(FR,.1));if(o.gaf){R(x+(d>0?1:-4),T+3,5,1,CO);P(x+(d>0?1:0),T+5,CO)}if(o.bar)R(x+(d>0?0:-3),T+5,5,4,o.bar);
 if(o.rod)EB(x-d*3-1,T-3,5,5,q);if(o.gor){const [n,h]=o.gor;if(n==='pan'){pg(h,x-4,T+3,x-3,T-1,x+1,T-2,x+4,T-1,x+5,T+2);R(x-d*5,T+2,2,3,h);P(x,T,CR);P(x+2,T+1,CR)}else if(n==='go'){EB(x-3,T-3,8,6,h);R(x+(d>0?2:-6),T+1,6,1,no(h,.25))}else{R(x-3,T-1,8,3,h);EB(x-4,T-6,10,7,h);R(x-3,T+1,8,1,no(h,.2))}}
 B.forEach((m,i)=>{const a=x+(i?3:-3),z=T+8;L(a,z,a+m[0],z+m[1],i?lt(t,.14):no(t,.2),2);R(a+m[0],z+m[1],2,2,p)})};
const G0='#e8a060',G1='#7a7088',G2='#f6e8d8',G3='#b8a8b0',G4='#a8745a';
// michi del pueblo: parado 19, sentado 15
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||G0,s=no(c,.28),l=lt(c,.5),h=o.sit?15:19,T=y-h;tl(s,2,x-d*4,y-3,x-d*8,y-4,x-d*9,y-9,x-d*7,y-12);
 if(o.sit){EB(x-5,y-9,11,9,c);R(x-3,y-2,3,2,l);R(x+2,y-2,3,2,l)}else{R(x-4,y-5,3,5,s);R(x+2,y-5,3,5,c);R(x+2,y-1,4,1,l)}EB(x-4,T+8,9,h-10,o.t||c);if(o.a){R(x-2,T+10,6,h-13,o.a);R(x-1,T+9,4,1,o.a)}
 pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T-1,'#f0a8a0');P(x+5,T-1,'#f0a8a0');EB(x-6,T,13,10,c);R(x-1,T,1,2,s);R(x+1,T,1,2,s);const e=x+d;EB(e-2,T+5,5,4,l);
 R(e-3,T+3,1,2,INK);R(e+3,T+3,1,2,INK);P(e,T+5,FR);if(o.gor){EB(x-4,T-4,9,6,o.gor);R(x-4,T,9,1,no(o.gor,.25))}
 (o.br||[]).forEach((m,i)=>{L(x+(i?3:-4),T+10,x+m[0],T+m[1],i?o.t||c:s,2);R(x+m[0],T+m[1],2,2,l)})};
const dorm=(x,y,c)=>{const s=no(c,.25);EB(x-8,y-7,17,8,c);EB(x-1,y-6,8,4,lt(c,.15));tl(s,2,x+8,y-2,x+3,y-1,x-2,y-1);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-10,y-8,10,8,c);R(x-8,y-4,2,1,INK);R(x-4,y-4,2,1,INK);P(x-6,y-3,FR)};
const burro=(x,y,c='#a08c8c')=>{const s=no(c,.25);for(const [a,k] of [[-11,s],[-7,c],[5,s],[9,c]]){R(x+a,y-11,3,11,k);R(x+a,y-2,3,2,no(c,.6))}EB(x-13,y-19,26,11,c);EB(x-8,y-13,16,5,lt(c,.25));tl(s,1,x-13,y-15,x-15,y-9);R(x-16,y-10,2,4,CH);pg(c,x+7,y-18,x+12,y-26,x+17,y-24,x+13,y-13);pg(s,x+7,y-18,x+12,y-26,x+9,y-20);EB(x+11,y-27,8,8,c);EB(x+15,y-24,8,6,lt(c,.35));R(x+11,y-33,2,7,c);R(x+14,y-33,2,7,s);P(x+16,y-24,INK);P(x+21,y-22,no(c,.5));R(x+10,y-28,8,2,'#e8cc80');R(x+9,y-27,11,1,no('#e8cc80',.2));EB(x+18,y-28,3,3,FR)}; // con sombrero de paja y una flor
/* ---------- piso: canto claro, baldosas del lugar y lo que haya abajo ---------- */
const piso=(w,h,a,b,fn,c=LO)=>{ladr(0,15,w,h-15,no(c,.18),.9);fn&&fn(h);R(0,0,w,15,a);for(let x=0,i=0;x<w;x+=11,i++){TB(x,4,10,8,i%2?a:b,.3);R(x+10,3,1,10,no(a,.35))}
 R(0,0,w,1,'#fffaf0');R(0,1,w,2,mix(CR,a,.25));R(0,3,w,1,no(a,.25));R(0,12,w,1,lt(a,.2));R(0,13,w,3,no(a,.5));
 for(let y=16,i=0;y<h;y+=11,i++)for(const s of [0,1]){const n=i%2?13:9;R(s?w-n:0,y,n,10,mix(CR,c,i%2?.5:.58));R(s?w-n:0,y,n,1,mix(CR,c,.2));R(s?w-n:0,y+10,n,1,no(c,.5))}};
// cinta transportadora: la goma se pinta en piso y las flechas corren en vivo, tira por tira según el perfil
const goma=(x,w,k)=>{const c=k>1?'#4a5a68':'#6a4458';R(x,3,w,10,c);R(x,3,w,1,no(c,.4));R(x,11,w,2,no(c,.4));R(x,13,w,9,no(HI,.35));for(let i=5;i<w;i+=10){EB(x+i-4,13,8,8,lt(HI,.25));EB(x+i-3,14,6,6,HI);R(x+i-1,16,2,2,lt(CO,.2))}TB(x,21,w,2,HI,.3);for(const a of [x-4,x+w-3]){TB(a,2,7,20,CO,.5);R(a+5,3,2,19,no(CO,.3));P(a+2,6,CR);P(a+2,17,CR)}};
const flechas=(e,x,w,k,t)=>{const f=memo('fle'+k+w,()=>draw(w+48,7,()=>{for(let i=0;i<w+48;i+=16)for(const a of k>1.4?[0,5]:[2])for(let j=0;j<7;j++)R(i+a+3-abs(j-3),j,3,1,k>1?'#ffd860':'#ff9ab0')}));const o=15-fl(t*(k-1)*110)%16;for(let i=4;i<w-3;){const y=rd(perfilE(e,x+i));let n=1;while(i+n<w-3&&rd(perfilE(e,x+i+n))===y)n++;g.drawImage(f,o+i,0,n,7,x+i,4-y,n,7);i+=n}};

/* ---------- azúcar: llega el burro con las bolsas, se pesan en la balanza y llenan el silo ---------- */
DUL.esc.azucar={w:420,perfil:[[212,32,56,4]],cintas:[[290,110,1.3]],
fondo(w){const Y=-32,PA='#d8a894',AC='#b87a6c';
 ladr(0,-132,216,134,PA,.7);ladr(212,-168,w-212,172,no(PA,.12),.8);R(0,-34,216,36,AC);for(let x=0;x<216;x+=9)R(x,-33,1,33,no(AC,.18)),R(x+1,-33,1,33,lt(AC,.12));R(0,-36,216,3,CR);R(0,-33,216,1,no(AC,.35));
 // altillo con las bolsas que ya subieron
 viga(0,-140,216,9,MA);viga(208,-176,w-208,9,HI);
 // el portón: el valle de mañana
 {const cx=60,r=42,ab=(m,c)=>{EB(cx-m,-90-m+r,m*2,m*2,c);R(cx-m,-90+r,m*2,90-r,c)};ab(r+6,mix(CR,LA,.35));ab(r+4,CR);for(let i=0;i<13;i++){const a=PI*i/12;L(cx+cos(a)*(r+1),-48-sin(a)*(r+1),cx+cos(a)*(r+5),-48-sin(a)*(r+5),mix(CR,LA,.6),1)}
  const ma=draw(84,90,()=>{EB(0,0,84,84,'#000');R(0,42,84,48,'#000');g.globalCompositeOperation='source-atop';GRAD(0,0,84,70,['#7cc4e0','#b4e0e4','#fbe6c8','#fbd8b0'],9);EB(54,8,13,13,'#fff6d0');EB(8,14,22,7,AZ);EB(16,10,14,9,AZ);EB(38,24,18,5,AZ);
   pg('#a8c8b8',0,56,14,42,30,50,48,38,66,49,84,41,84,90,0,90);pg('#90b890',0,64,24,53,50,61,84,52,84,90,0,90);
   for(const [x,y,c] of [[26,58,FR],[34,56,'#e8a850'],[43,59,'#58a8a0'],[52,57,FR],[8,62,'#e8a850']]){R(x,y-7,7,7,CR);pg(c,x-1,y-7,x+8,y-7,x+3.5,y-12);P(x+2,y-4,HI);P(x+4,y-4,HI)}R(62,40,5,15,CR);pg(FR,61,40,68,40,64.5,34);for(let i=0;i<4;i++){const a=i*PI/2+.5;L(64,42,64+cos(a)*10,42+sin(a)*10,MA,1);L(65+cos(a+.2)*5,42+sin(a+.2)*5,64+cos(a+.12)*10,42+sin(a+.12)*10,AZ,2)}
   pg('#7aa868',0,70,40,63,84,68,84,90,0,90);pg('#ecd0a0',34,90,66,90,52,72,56,65,51,65,46,72);for(let i=0;i<30;i++){const x=i*2.9,y=78+hs(i)*12-(x>30&&x<68?-20:0),h=9+hs(i,2)*6;L(x,y,x+1,y-h,'#5a9058',1);L(x,y-h*.6,x+4,y-h*.8,'#a8cc70',1);L(x+1,y-h,x-3,y-h+3,'#88b860',1)}});D(ma,18,-90)}
 // hojas del portón corridas sobre su riel
 TB(8,-96,176,3,HI,.4);for(const x of [110]){madera(x,-90,26,88,'#a8685a',1);R(x,-90,26,3,MN);R(x,-48,26,3,MN);R(x,-7,26,3,MN);L(x+2,-10,x+22,-46,no('#a8685a',.25),2);L(x+2,-52,x+22,-87,no('#a8685a',.25),2);for(const a of [5,19]){R(x+a,-94,2,6,HI);EB(x+a-2,-98,6,6,CO)}}
 // carro cargado y el burro que lo trajo
 for(const [x,y] of [[24,-15],[41,-15],[32,-25]])bolsa(x,y,18,11);TB(12,-15,42,5,MA,.5);R(12,-11,42,1,no(MA,.4));L(52,-12,66,-14,MA,2);for(const x of [32]){EB(x-9,-18,18,18,no(MA,.25));EB(x-7,-16,14,14,'#d8a894');for(let i=0;i<4;i++){const a=i*PI/4;L(x-.5-cos(a)*7,-9.5-sin(a)*7,x-.5+cos(a)*7,-9.5+sin(a)*7,no(MA,.15),1)}EB(x-3,-12,6,6,CO)}
 burro(76,0);
 // pizarrón con la cuenta del día y palas en su perchero
 TB(146,-126,50,30,MA,.4);R(148,-124,46,26,'#5a6a68');txt(W3('HOY','TODAY','HOJE'),171,-121,CR,1,.5);for(let k=0;k<4;k++){for(let i=0;i<4;i++)R(152+k*10+i*2,-112,1,8,'#d8e4d8');if(k<3)L(151+k*10,-105,159+k*10,-111,FR,1)}
 cartel(W3('AZÚCAR','SUGAR','AÇÚCAR'),60,-114,FR);
 // estante de cucharones y muestras; silueta de la balanza
 velo(148,-54,54,54,'#f8dcc4');TB(142,-74,62,3,MA,.5);for(const x of [146,196])pg(MN,x,-71,x+4,-71,x,-64);[[147,'#f4e8dc',11],[158,'#d8a068',13],[169,'#b06a48',10],[180,CR,13],[191,'#e8b8a8',11]].forEach(([x,c,h])=>frasco(x+2,-74,c,h,8,1));
 // vigas del altillo, con más bolsas y alguien durmiendo la siesta
 for(let i=0;i<4;i++)bolsa(112+i*19,-140,19,10,'#e4d0b4',i%2?ME:FR);bolsa(131,-149,19,9,'#e4d0b4');dorm(152,-149,G3);
 /* arriba: el silo */
 R(216,Y-34,w-216,36,no(AC,.12));for(let x=216;x<w;x+=9)R(x,Y-33,1,33,no(AC,.3));R(262,Y-36,w-262,3,mix(CR,LA,.2));
 // rampa de rodillos por donde suben las bolsas
 for(const [x,y] of [[196,-52],[232,-76],[268,-100]]){R(x,y,3,-perfilE(this,x)-y,no(HI,.1));R(x,y,1,-perfilE(this,x)-y,lt(HI,.2))}pg(no(HI,.25),180,-44,306,-128,306,-122,180,-38);pg(HI,180,-46,306,-130,306,-126,180,-42);for(let i=0;i<17;i++)EB(181+i*7.4,-47-i*4.95,5,5,mix(CO,HI,.25));
 // silo de duelas con su ventana de vidrio y el embudo de cobre
 const sx=344,SA='#c08c70';halo(sx,Y-70,80,'#fff0d4',4,'10');torno(sx,Y-62,84,()=>38,SA);for(let i=-34;i<36;i+=6)R(sx+i,Y-146,1,84,no(SA,.2));for(const y of [-140,-112,-84,-65]){TB(sx-39,Y+y,78,4,CO,.5);R(sx-39,Y+y+3,78,1,CN);R(sx-26,Y+y+1,8,1,lt(CO,.7));remache(sx-38,Y+y+1,76,CO,8)}
 TB(sx-9,Y-135,20,68,CO,.5);R(sx-7,Y-133,16,64,'#c8a498');R(sx-7,Y-114,16,45,AZ);pg(AZ,sx-7,Y-113,sx+9,Y-113,sx+2,Y-119);for(let i=0;i<34;i++)P(sx-7+hs(i,1)*16,Y-113+hs(i,2)*43,i%3?'#e8d8d4':BL);R(sx+7,Y-133,2,64,'#e0c8bc');for(let i=0;i<8;i++)R(sx+5,Y-128+i*8,4,1,HI);
 torno(sx,Y-42,20,u=>34-u*27,CO);R(sx-37,Y-62,74,2,lt(CO,.4));R(sx-6,Y-42,13,5,no(CO,.15));R(sx-6,Y-42,13,1,C5);L(sx+7,Y-40,sx+15,Y-44,HI,2);EB(sx+14,Y-47,5,5,FR);
 for(const x of [sx-34,sx+29]){R(x,Y-62,5,62,HI);R(x,Y-62,2,62,H3);R(x-1,Y-4,7,4,no(HI,.3))}
 // la montaña de azúcar
 R(262,Y-5,w-274,5,mix(CR,LA,.45));R(262,Y-5,w-274,1,CR);R(262,Y-1,w-274,1,no(LA,.4));{const f=x=>28*(1-abs(x-sx)/46)**.8+1.6*sin(x*.5)+sin(x*1.3);for(let x=sx-45;x<sx+46;x++){const h=max(1,rd(f(x)||1));R(x,Y-5-h,1,h,x<sx-12+hs(x)*12?AZ:x<sx+10+hs(x)*18?'#f4e8e2':'#e8d6d4');P(x,Y-5-h,BL);if(hs(x)>.4)P(x,Y-5-hs(x,2)*h,hs(x,3)>.5?BL:'#dcc4c8')}}
 // escalera de mano y pasarela junto al silo
 for(let y=Y-140;y<Y-6;y+=7)R(389,y,9,1,CO);R(388,Y-142,2,137,CO);R(398,Y-142,2,137,no(CO,.25));
 pilar(0,-131,0,12);pilar(202,-131,0,11);pilar(w-12,-167,Y,12);lamp(240,-167,-126,ME,30);lamp(132,-131,-122,FR,20);
},
piso(w,h){piso(w,h,'#e0b498','#f0d4b8',h=>{ // depósito: arcos con pilas de bolsas y la zorrita del sótano sobre rieles
 [20,84,148,282,346].forEach((x,i)=>{const n=54;R(x-2,38,n+4,h>90?46:40,BO);EB(x-2,24,n+4,32,BO);EB(x,26,n,30,'#4a2c40');R(x,41,n,39,'#4a2c40');halo(x+27,46,20,'#ffc070',3,'18');R(x+26,26,1,7,HI);EB(x+24,33,5,5,'#ffe8a8');
  if(i%3===1){for(let k=0;k<4;k++)frasco(x+9+k*12,72,[KA,'#b06a48','#e8b850',CH][k],16,10,1);mesa(x+3,79,48,7)}else{for(let k=0;k<3;k++)bolsa(x+10+k*17,79,17,11,'#d8c0a8',i%2?FR:ME);for(let k=0;k<2;k++)bolsa(x+18+k*17,69,17,11,'#e0c8b0',i%2?FR:ME);if(i%3===0)dorm(x+28,58,[G0,G1][i%2]);else bolsa(x+27,59,17,11,'#d8c0a8')}R(x-3,80,n+6,4,BN)})});goma(290,110,1.3)},
vivo(w,t){DUL.tinte('azucar',this,[[240,-118],[132,-114]]);const Y=-32,n=fl(t*3);flechas(this,290,110,1.3,t);
 // bolsas que suben por los rodillos
 for(let i=0;i<4;i++){const u=(t*.12+i/4)%1;D(memo('bol',()=>draw(20,14,()=>bolsa(10,13,17,11))),180+u*116-10,-46-u*78-13)}
 // chorro de azúcar y polvo
 const e=n%3;pon('cho'+e,344,Y-32,14,14,()=>{for(let i=0;i<14;i++)R(-3+hs(i,e)*2,-14+i,5-hs(i,e+3)*2,1,i%2?BL:AZ)});for(let i=0;i<4;i++)P(344+sin(i*2.4+t)*(6+i*4),Y-34-((t*8+i*5)%12),BL);
 // paleadora, chico que resbala por la montaña
 const a=fl(t*1.8)%2;pon('pal'+a,288,Y-5,36,34,()=>{per(0,0,{p:SKINS[2],t:'#6aa8a0',f:'#c86a70',a:CR,gor:['pan',FR],largo:1,br:a?[[3,2],[8,1]]:[[2,5],[6,6]]});const y=a?-14:-6;L(-1,y+5,12,y,MA,2);pg(HI,10,y-1,17,y-3,17,y+2,11,y+3);EB(11,y-5,6,4,BL)});
 const u=(t*.35)%1.6;if(u<1)pon('tri',350+u*32,Y-32+u*25,24,20,()=>{R(-8,-2,16,2,FR);michi(0,-1,{sit:1,c:G2,gor:ME,br:[[-9,3],[8,3]]})});else pon('tri2',386,Y-5,24,20,()=>michi(0,0,{sit:1,c:G2,gor:ME,d:-1,br:[[-8,2],[8,2]]}));
 // descargan de a dos; el capataz anota
 const p=fl(t*2.2)%2;pon('des'+p,122,0,40,36,()=>{per(-3,0,{p:SKINS[1],t:'#e0a850',b:'#5a6a88',a:'#8a5a50',gor:['go','#6a5878'],d:-1,br:[[-6,-2+p],[-1,-2+p]]});bolsa(-10,-13+p,17,10)});
},
piezas:[{x:148,f:()=>S(56,56,()=>{ // balanza de plataforma con cajones de terrones
 R(0,28,56,5,NA);R(0,28,56,1,CREAM);R(0,29,56,1,'#ffc880');R(0,32,56,1,'#8a4a30');R(4,33,48,16,'#3f9a88');R(4,33,48,1,'#8ae0c8');R(47,33,5,16,'#2a7068');for(let i=0;i<4;i++)EB(8+i*4,38,3,3,'#8ae0c8');EB(24,32,17,17,NA);EB(26,34,13,13,CREAM);for(let i=0;i<7;i++){const a=PI*(.9+i*.2);P(32+cos(a)*5,40+sin(a)*5,INK)}L(32,40,35,36,'#e8405a',1);R(0,49,56,4,'#b86a3a');R(0,49,56,1,'#f0b060');R(3,53,50,3,'#2a7068');R(3,53,50,1,'#8ae0c8')
 R(25,2,29,26,'#f4d8b0');for(let i=0;i<3;i++)R(25,8+i*7,29,1,'#c89a70');R(50,2,4,26,'#d0a078');R(24,0,31,3,FU);R(24,0,31,1,CREAM);R(33,10,12,10,FU);R(35,12,8,6,BL);R(38,12,1,6,'#e8c8d0')}),pl:[[0,56,28],[24,55,56]]}],
obst:[
 {b:'st',x:120,f:()=>S(17,16,()=>{ // balde de menta desbordado de azúcar, con su pala
  L(13,6,16,0,FU,2);EB(1,1,14,9,BL);EB(3,2,6,3,'#fff4e8');pg('#2fb896',0,6,16,6,14,16,2,16);pg('#1a8474',11,6,16,6,14,16,11,16);R(0,6,16,2,'#a8f4dc');R(3,9,2,5,'#8ae8cc');R(6,9,4,4,BL)})},
 {b:'rl',v:30,fps:9,n:8,x:246,f:i=>memo('tam',()=>giro(8,(u,v,r)=>r>49?'#7a3a28':r>38?'#ffc058':abs(u)<1.5&&v<0?'#ffe8a0':u*u+(v-3)*(v-3)<5?'#ffe8a0':(v+20)%4===0?'#a84a2c':'#d8703a'))[i]}, // tambor de melaza
 {b:'fl',n:2,v:52,fps:9,y:[7,9],amp:1,hb:[15,8],x:372,f:i=>S(24,14,()=>{ // tres abejas se llevan un terrón
  R(9,8,6,6,BL);R(13,8,2,6,'#e0c8d0');for(const [x,y,k] of [[1,5,0],[8,1,1],[16,5,0]]){const q=(i+k)%2;EB(x+2,y-3+q*2,4,4,'#d8f4ff');EB(x,y,8,6,'#ffc83a');R(x+3,y,1,6,INK);R(x+5,y,1,6,INK);P(x+1,y+2,INK)}})}
]};
/* ---------- calderas: se hierve el caramelo, se revuelve a pedal y se estira en el gancho ---------- */
const bandeja=(w,al)=>S(w,al+17,()=>{g.translate(0,al);for(const x of [3,w-6]){for(let y=-al;y<0;y++){const k=(y+al)%5;R(x+(k<3?0:1),y,k<3?3:1,1,k===1?'#e8c08a':'#b06c44')}}R(0,0,w,6,'#e8904a');R(0,0,w,1,CREAM);R(0,1,w,1,'#ffd098');R(0,5,w,1,'#9a4a34');pg('#b8623c',3,6,w-3,6,w-8,14,8,14);R(6,7,w-14,1,'#e8904a');for(let i=6;i<w-6;i+=6)P(i,3,'#9a4a34');for(let i=0;i<3;i++){const x=w*(.25+i*.25)-2;R(x,8,5,4,[FR,ME,OR][i]);P(x+1,9,CREAM)}R(w/2-3,14,7,2,'#7a3a30')}); // bandeja del montacargas, colgada de dos cadenas
const fuego=(x,y,w,h,e=0)=>{for(let i=0;i<w;i+=3){const k=h*(.45+hs(i,e+x)*.55);pg(i%2?'#ff9a4a':'#e8603a',x+i-1,y,x+i+4,y,x+i+1+hs(i,e)*2,y-k);pg('#ffe08a',x+i,y,x+i+3,y,x+i+1,y-k*.5)}};
const boca=(x,y,w=20,h=17)=>{EB(x-w/2-3,y-h-3,w+6,w+4,mix(CR,LA,.5));R(x-w/2-3,y-h+w/2,w+6,h-w/2,mix(CR,LA,.5));EB(x-w/2,y-h,w,w,'#5a2438');R(x-w/2,y-h+w/2,w,h-w/2,'#5a2438');fuego(x-w/2+1,y,w-2,h-3);for(let i=3;i<w;i+=4)R(x-w/2+i,y-h+1,1,h-1,'#4a2c3c')};
const olla=(x,y,r,h)=>{torno(x,y,h,u=>u<.14?r+1.5:r*rz(max(0,1-((u-.14)/.98)**3)),CO);R(x-r-1,y-h+3,r*2+2,1,CN);R(x-r-1,y-h,r*2+3,1,lt(CO,.7));EB(x-r+1,y-h-2,r*2-1,6,no(CO,.3));EB(x-r+2,y-h-1,r*2-3,4,'#f0a848');R(x-r+5,y-h,r-2,1,'#ffe0a0');for(const d of [-1,1]){EB(x+d*(r+1)-3,y-h+6,7,8,CQ);EB(x+d*(r+1)-1,y-h+8,3,4,no(CO,.5))}remache(x-r+3,y-h+6,r*2-5,CO,6)};
DUL.esc.calderas={w:420,perfil:[[156,-28,50,4]],cruce:{t:'sube',n:2,alto:420,f:w=>bandeja(w,420)},
fondo(w){const Y=28,PA='#96606e',ZO='#6c4458';
 ladr(0,-134,212,136,PA,.8);ladr(208,-110,w-208,140,no(PA,.1),.8);viga(0,-142,214,9,HI);viga(208,-118,w-208,9,HI);
 // vapor pegado al techo y resplandor de los fuegos
 halo(312,10,110,'#ff9a50',6,'14');halo(40,-60,60,'#ffc070',4,'12');
 R(0,-32,152,34,ZO);for(let i=0;i<60;i++){R(152+i,-32+max(0,fl((i)/4)*2.15),1,60,ZO)}for(let x=0;x<152;x+=9)R(x,-31,1,33,no(ZO,.3)),R(x+1,-31,1,33,lt(ZO,.1));TB(0,-34,152,3,CO,.4);
 // la mesa del estirador: tablón con el gancho de hierro
 madera(18,-112,24,62,'#8a5648');R(18,-112,24,1,lt(MA,.3));for(const y of [-108,-54])for(const x of [21,37]){R(x,y,2,2,CO)}
 cartel(W3('CARAMELO','CARAMEL','CARAMELO'),82,-126,FR);
 // estante de esencias
 TB(56,-84,84,3,MA,.5);for(const x of [60,132])pg(MN,x,-81,x+4,-81,x,-73);[FR,ME,OR,'#b87ab0','#e8785a',ME,'#f0d070',CH].forEach((c,i)=>{const x=62+i*10,h=9+i%3*3;R(x-3,-84-h+3,7,h-3,no(c,.12));R(x-3,-84-h+3,2,h-3,lt(c,.4));R(x-1,-84-h,3,4,lt(c,.5));R(x-1,-85-h,3,2,MA);R(x-2,-88,5,2,CR)});
 // mesada de mármol: el caramelo recién volcado, cortado en cuadritos
 velo(90,-54,54,52,'#d8a090');TB(58,-58,80,3,MA,.5);for(let i=0;i<11;i++){const x=62+i*7;R(x,-62,5,4,[FR,OR,ME,CR][i%4]);P(x+1,-61,CR);if(i%2){R(x+3,-66,5,4,[ME,FR,OR][i%3]);P(x+4,-65,CR)}}
 // balcón con la bicicleta que mueve las paletas
 TB(146,-60,58,4,HI,.4);for(const x of [150,196])pg(no(HI,.2),x,-56,x+4,-56,x+(x<170?0:4),-44);
 // árbol de transmisión: poleas y correas de cuero
 TB(150,-96,254,3,HI,.4);for(const x of [218,300,396]){R(x-2,-110,4,16,HI);R(x-4,-97,8,5,lt(HI,.15))}L(176,-94,176,-70,CH,1);L(184,-94,184,-70,CH,1);
 // pasarela de los que revuelven
 TB(212,-34,196,4,HI,.4);remache(212,-33,196,HI,9);for(let x=214;x<408;x+=12)R(x,-47,1,13,no(CO,.25));R(212,-48,196,2,no(CO,.1));for(const x of [222,398]){R(x,-30,3,58,HI);R(x,-30,1,58,H3)}
 // hogar de ladrillo con cuatro bocas
 ladr(218,2,184,26,'#b4685c');R(214,-2,190,5,mix(CR,LA,.45));R(214,-2,190,1,CR);R(214,3,190,1,no(LA,.5));for(const x of [246,295,330,378])boca(x,Y);
 olla(246,-1,19,28);olla(378,-1,18,28);
 // la caldera madre: cebolla de cobre con su cuello de cisne
 const K='#d08048';cano(K,9,312,-66,312,-88,320,-100,350,-100,350,-112);brida(312,-72,15,4);brida(312,-84,13,3);brida(338,-104,3,10);
 torno(312,0,66,u=>u<.1?9+u*60:u<.62?15+24*sin((u-.1)/.52*PI/2):39-7*((u-.62)/.38)**2,K);for(const [y,m] of [[-59,16],[-26,39],[-4,33]]){R(312-m,y,m*2,3,lt(K,.2));R(312-m,y,m*2,1,lt(K,.55));R(312-m,y+3,m*2,1,no(K,.4));remache(312-m,y+1,m*2,K,5)}
 EB(300,-45,24,24,no(K,.4));EB(301,-44,22,22,lt(K,.35));EB(303,-42,18,18,'#8a3a34');EB(304,-35,16,10,'#f0a040');R(305,-34,13,2,'#ffe098');L(305,-39,310,-41,AZ,1);reloj(340,-52,7,-1.1);L(334,-46,337,-49,K,2);
 for(let i=0;i<8;i++){const a=i*PI/4;P(312+cos(a)*11,-33+sin(a)*11,no(K,.45))}
 R(346,-16,12,3,lt(K,.2));R(356,-16,3,8,K);EB(349,-21,7,5,FR);
 // tubería al techo, termómetro y campana
 cano('#c07448',7,246,-116,246,-82);brida(246,-96,11,3);torno(246,-64,14,u=>4+u*18,no(CO,.12));cano('#c07448',5,378,-110,378,-78);torno(378,-64,14,u=>4+u*16,no(CO,.12));
 R(188,-34,9,46,CR);R(188,-34,9,1,AZ);R(191,-31,3,34,'#e8c8b8');R(191,-14,3,17,FR);EB(189,1,7,7,FR);for(let i=0;i<8;i++)R(194,-30+i*4,i%2?1:2,1,HI);
 // cañería de la izquierda con llaves
 for(const [x,y,n] of [[12,-109,190],[212,-81,196]]){TB(x,y,n,4,CO,.5);R(x,y+3,n,1,no(CO,.45));remache(x,y+1,n,CO,14)}for(const [x,y] of [[60,-134],[140,-134],[262,-110],[352,-110]])R(x,y,3,x<200?25:29,no(CO,.3)); // riel de los cucharones
 pilar(0,-133,0,12,'#8a4a50');pilar(202,-109,Y-14,10,'#8a4a50');pilar(w-12,-109,Y,12,'#8a4a50');lamp(124,-133,-120,ME,0);
},
piso(w,h){piso(w,h,'#c88a78','#dca890',h=>{ // tuberías de caramelo con mirillas, y las brasas debajo de las calderas
 const cu='#c07448';cano(cu,11,0,34,150,34);cano(cu,11,206,34,w,34);cano(cu,11,150,34,206,34);for(let x=26;x<w;x+=62){brida(x,28,5,13);if(x<140||x>210){R(x+18,30,24,8,no(cu,.4));R(x+19,31,22,6,'#f0a040');R(x+19,31,22,2,'#ffd890');for(let i=0;i<4;i++)P(x+22+i*5,34+i%2,CR);P(x+17,29,lt(cu,.5))}}
 for(const x of [44,106,238,300,362]){EB(x-24,50,48,40,BO);R(x-24,70,48,26,BO);EB(x-21,53,42,36,'#4a2438');R(x-21,70,42,24,'#4a2438');if(x>210){fuego(x-19,93,36,26);halo(x,84,30,'#ff9a50',3,'20');for(let i=0;i<9;i++)R(x-18+i*4,55+abs(i-4)*1.4,1,39,'#6a4658');EB(x-20,89,40,6,'#8a3a38')}else{for(let j=0;j<3;j++)for(let i=0;i<5-j;i++){const a=x-17+i*7+j*3.5,b=87-j*6;EB(a,b,7,7,MA);EB(a+1,b+1,5,5,'#d8a878');P(a+3,b+3,MA)}if(x<60)dorm(x+3,74,G2)}R(x-26,94,52,3,BN)}},'#7c4450')},
vivo(w,t){DUL.tinte('calderas',this,[[124,-112]]);const n=fl(t*3);
 // el caramelo se estira y se dobla en el gancho
 const a=fl(t*1.7)%3;pon('est'+a,52,0,84,90,()=>{const L1=[34,40,28][a],x=-20+L1,y=[-18,-14,-25][a];for(let i=0;i<=24;i++){const u=i/24,q=-20+u*L1,s=sin(u*PI)*[7,11,3][a];for(const [o,k] of [[0,0],[7*u,1]]){const v=-66+(y+66)*u+s+o*(1-u*.2);R(q,v,4,5,k?'#d88a3c':'#f0b050');R(q,v,3,1,'#ffe4a8');if(i%4===0)R(q,v+1,2,3,'#ffd080')}}tl(HI,3,-22,-74,-22,-62,-17,-60,-13,-64);R(-24,-76,6,4,no(HI,.2));per(x+9,0,{d:-1,p:SKINS[4],t:'#d87868',b:'#5a6888',a:CR,gor:['co',AZ],bar:'#c87848',br:[[-6,y+13],[-9,y+16]]})});
 // el ciclista: pedalea y todo se mueve
 const p=fl(t*5)%4;pon('bic'+p,176,-60,40,42,()=>{const r=p*PI/2;for(const x of [4]){EB(x-8,-17,17,17,CR);EB(x-6,-15,13,13,'#7a4452');L(x-cos(r)*6,-9-sin(r)*6,x+cos(r)*6,-9+sin(r)*6,OR,1);L(x+sin(r)*6,-9-cos(r)*6,x-sin(r)*6,-9+cos(r)*6,OR,1)}R(-9,-2,24,2,HI);L(-7,-2,-5,-16,FR,2);L(-5,-12,5,-9,FR,2);L(10,-2,11,-20,FR,2);R(8,-21,6,2,CH);R(-9,-17,7,2,CH);michi(-5,-14,{sit:1,c:G3,t:'#58a898',gor:FR,br:[[3,9],[14,9]]});L(-2,-13,3+cos(r)*3,-8+sin(r)*3,G3,2)});
 // poleas que giran y paletas
 const q=n%4;for(const x of [246,378])pon('pol'+q,x,-88,16,16,()=>{EB(-6,-13,13,13,MA);EB(-4,-11,9,9,no(MA,.3));const r=q*PI/4;L(cos(r)*-5,-7-sin(r)*5,cos(r)*5,-7+sin(r)*5,OR,2)});
 const b=fl(t*2)%2;pon('rev'+b,232,-34,44,50,()=>{per(-2,-10,{p:SKINS[3],t:'#e8b050',f:'#8a6a98',a:'#e8d8c8',gor:['pan',ME],largo:1,br:[[6,1],[8-b*2,4]]});L(4,-27,14-b*5,9,MA,2)});R(222,-34,53,2,HI);
 pon('ree'+b,394,-34,44,50,()=>{per(0,-10,{d:-1,p:SKINS[0],t:'#6a9ac0',b:'#5a4a58',a:FR,gor:['co',AZ],gaf:1,bar:'#e8e0dc',br:[[-8+b*2,4],[-6,1]]});L(-3,-27,-15+b*5,9,MA,2)});R(349,-34,55,2,HI);
 // burbujas y vapor
 for(const [x,y,m] of [[246,-29,12],[378,-29,11],[312,-31,6]]){const k=(n+x)%3;pon('bur'+k+m,x,y+2,30,10,()=>{for(let i=0;i<4;i++){const r=1+(i+k)%3;EB(-m+hs(i,k)*m*2-r,-4-r*.6,r*2,r*2,'#ffd080');P(-m+hs(i,k)*m*2-1,-4,CR)}})}
 for(let i=0;i<6;i++){const u=(t*.22+i/6)%1,x=[246,378,246,378,350,240][i],k=min(3,fl(u*4));D(memo('vap'+k,()=>draw(20,16,()=>{const c='#f8e8dc'+['50','44','30','18'][k],m=3+k*2;EB(9-m,7-m*.6,m*1.5,m*1.3,c);EB(9,7-m*.9,m*1.2,m*1.4,c)})),x-10+sin(t+i*2)*3,-42-u*44)}
},
piezas:[{x:97,f:()=>S(56,40,()=>{ // el fuelle de los hogares: fuelles de cuero, tapa de madera y pico de cobre. Rebota
 pg(NA,0,27,10,22,10,32,0,31);R(0,27,3,4,'#ffd890');for(let i=0;i<4;i++){const y=16+i*5;pg('#d8406a',9,y,46,y,50,y+2.5,46,y+5,9,y+5,5,y+2.5);R(8,y,39,1,'#ff9ab0');R(9,y+4,37,1,'#8a2448')}for(const x of [16,27,38]){pg('#ffe070',x-3,24,x+.5,20,x+4,24);pg('#ffe070',x-3,30,x+.5,26,x+4,30)}
 R(4,36,48,4,'#3f9a88');R(4,36,48,1,'#8ae0c8');R(2,12,52,5,NA);R(2,12,52,1,CREAM);R(2,13,52,1,'#ffc880');R(2,16,52,1,'#8a4a30');L(50,12,54,2,'#8a4a30',2);EB(51,0,5,5,FU);for(const x of [6,47])R(x,14,2,2,INK)}),pl:[[2,50,28,'b']]}],
obst:[
 {b:'hg',y:[7,7],hb:[14,10],x:60,f:()=>S(18,101,()=>{ // cucharón de cobre que gotea caramelo, colgado de su riel
  R(4,0,10,5,NA);R(4,0,10,1,'#ffd890');R(8,5,1,64,'#c8d0e8');for(let y=9;y<66;y+=8)R(7,y,3,2,NA);g.translate(0,57);R(7,10,3,18,'#8a90b0');R(7,10,1,18,'#d8e0f0');pg('#f08838',1,29,17,29,14,38,4,38);R(0,27,18,3,'#ffc880');R(12,30,3,7,'#b0502c');R(3,31,2,4,'#ffe0a8');R(5,27,8,2,'#fff0a0');R(4,30,3,9,'#ffc030');R(4,38,3,6,'#ffc030');R(10,34,2,7,'#ffc030');P(5,41,CREAM)})},
 {b:'pp',n:3,per:2.6,duty:.4,hbA:[12,17],hbI:[0,0],x:228,f:i=>S(20,i?i>1?20:9:4,(w,h)=>{ // válvula que suelta vapor
  const y=h-4;if(i>1){for(const [x,a,r] of [[3,2,8],[9,0,9],[5,7,10]])EB(x,a,r,r,BL);EB(5,4,7,7,'#c8f4ff');EB(11,8,5,5,'#c8f4ff');R(7,12,6,5,BL)}else if(i){EB(5,1,5,4,BL);EB(11,2,3,3,BL)}R(2,y,16,4,'#e8405a');R(2,y,16,1,'#ff9aa8');for(let x=4;x<17;x+=4)R(x,y+1,2,2,INK)})},
 {b:'wk',n:2,v:24,fps:6,hb:[14,11],x:362,f:i=>S(20,16,()=>{ // erizo con malvaviscos pinchados
  EB(3,4,16,11,'#7a4a3c');for(let k=0;k<7;k++)pg('#a8684c',5+k*2,6,8+k*2,6,7+k*2.2,2+abs(k-3)*.7);EB(0,8,9,7,'#ffd8a8');P(0,10,INK);P(4,10,INK);R(4+i*2,14,3,2,'#ffb088');R(13-i*2,14,3,2,'#ffb088');for(const [x,y,c] of [[6,1,BL],[11,0,'#ff8aa8'],[15,4,BL]]){R(x,y,4,4,c);R(x+3,y,1,4,'#d8b0c8')}})}
]};
/* ---------- moldes: el chocolate cae de la rueda, viaja por la cinta y la prensa le da forma ---------- */
const FI={ // siluetas de los moldes de cobre
 pez:(x,y,c)=>{EB(x-7,y-4,12,9,c);pg(c,x+3,y,x+8,y-5,x+8,y+5)},est:(x,y,c)=>{const l=[];for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?3.4:7;l.push([x+.5+cos(a)*q,y+.5+sin(a)*q])}PG(l,c)},cor:(x,y,c)=>{EB(x-6,y-5,7,7,c);EB(x,y-5,7,7,c);pg(c,x-6,y-1,x+7,y-1,x+.5,y+7)},
 flo:(x,y,c)=>{for(let i=0;i<6;i++){const a=i*PI/3;EB(x+cos(a)*4-2.5,y+sin(a)*4-2.5,6,6,c)}},con:(x,y,c)=>{EB(x-4,y-1,9,8,c);EB(x-3,y-4,7,6,c);R(x-3,y-9,2,6,c);R(x+2,y-9,2,6,c)},ven:(x,y,c)=>{for(let i=0;i<7;i++){const a=PI+i*PI/6;L(x,y+5,x+cos(a)*7,y+3+sin(a)*8,c,2)}EB(x-6,y-4,13,8,c)}};
const molde=(k,x,y)=>{R(x,y-11,1,5,HI);P(x,y-12,CR);FI[k](x+1,y+1,no(CO,.5));FI[k](x,y,CO);chico(x-.6,y-.8,.62,()=>FI[k](0,0,lt(CO,.38)));P(x-2,y-2,CR)};
const bombon=(x,y,i)=>{const c=[CH,'#8a5038',CR,'#c86a78',CH][i%5];if(i%2){EB(x-3,y-5,6,6,c);P(x-1,y-4,lt(c,.5));P(x,y-5,[FR,OR,ME][i%3])}else{TB(x-3,y-4,6,4,c,.35);L(x-2,y-3,x+1,y-3,i%3?OR:CR,1)}};
const volante=(r,q)=>{EB(-r,-r,r*2+1,r*2+1,no(FR,.42));EB(-r+1,-r+1,r*2-1,r*2-1,no(FR,.22));for(let i=0;i<40;i++){const a=PI*(1+i/40);P(cos(a)*(r-1),sin(a)*(r-1),lt(FR,.3))}EB(-r+5,-r+5,r*2-9,r*2-9,'#7a9a90');for(let i=0;i<5;i++){const a=q+i*PI*.4;L(-1,-1,cos(a)*(r-4)-1,sin(a)*(r-4)-1,no(FR,.25),3);L(-1,-1,cos(a)*(r-4)-1,sin(a)*(r-4)-1,lt(FR,.08),1)}EB(-6,-6,13,13,no(CO,.15));EB(-4,-4,9,9,lt(CO,.3));EB(-1,-1,3,3,HI)};
DUL.esc.moldes={w:420,perfil:[[188,24,48]],cintas:[[62,264,1.5]],
fondo(w){const Y=-24,AR='#ecd0b4',ZO='#8abcac',yy=x=>-rd(perfilE(this,x));
 ladr(0,-140,w,142,AR,.35);
 azul(0,-58,192,60,ZO);azul(192,Y-58,w-192,84,ZO);for(const [x,y,n] of [[0,-62,192],[192,Y-62,w-192]]){R(x,y,n,4,'#3f8a7c');R(x,y,n,1,lt(ME,.4));for(let i=0;i<n;i+=8)R(x+i,y+2,4,1,CR)}
 viga(0,-150,w,10,HI);
 // ventanal de hierro que da a la nave
 {hueco(()=>{for(const x of [84,322])R(x,-128,64,30,'#000')});for(const x of [84,322]){R(x,-128,64,30,'#fff0d448');R(x-3,-131,70,3,HI);TB(x-3,-98,70,3,HI,.4);R(x-3,-131,3,33,HI);R(x+64,-131,3,33,HI);for(let i=12;i<64;i+=13)R(x+i,-128,1,30,HI);R(x,-114,64,1,HI);L(x+4,-104,x+20,-126,'#ffffff40',3)}}
 // transportador de arriba: riel, colgantes y picos que llenan los moldes
 TB(12,-94,w-24,4,HI,.4);for(let x=30;x<w;x+=62){R(x,-141,3,47,no(HI,.1));R(x,-141,1,47,lt(HI,.25));R(x-3,-95,9,6,lt(HI,.12))}
 // temperadora: cuba de cobre donde gira la rueda bañada
 halo(40,-46,46,'#ffe0b0',3,'16');cano(CO,7,22,-141,22,-88,30,-80);brida(22,-120,11,3);R(14,-14,52,12,no('#3f8a7c',.1));R(14,-14,52,1,lt(ME,.3));for(const x of [16,58])R(x,-4,6,4,HI);torno(40,-14,20,u=>25-7*u*u,CO);R(14,-35,53,3,C3);R(14,-35,53,1,lt(CO,.7));R(16,-37,49,3,CH);remache(18,-29,44,CO,6);reloj(40,-22,5,-.6);
 // mesa de las decoradoras, detrás de la cinta
 R(66,-5,122,5,'#c89880');R(66,-5,122,1,CR);R(66,-1,122,1,no(LA,.4));mesa(80,-5,60,14,'#a86a50');for(let i=0;i<7;i++)bombon(85+i*8,-19,i);R(122,-24,14,5,CR);R(122,-24,14,1,AZ);
 // pared de moldes de cobre
 TB(72,-84,112,3,MA,.5);['pez','est','con','cor','ven','flo','pez'].forEach((k,i)=>molde(k,82+i*15.5,-68));R(72,-55,60,2,MA);['flo','cor','est'].forEach((k,i)=>molde(k,148+i*15,-46));for(let i=0;i<6;i++)frasco(78+i*9,-55,[FR,OR,ME,CR,'#b87ab0','#f0d070'][i],9,7,1);
 // la prensa: bastidor de hierro, corona y cama
 velo(196,Y-92,96,92,'#d8f0e4');const F='#a8485e';R(192,Y-5,132,5,'#c89880');R(238,Y-5,86,1,CR);pg('#c89880',188,0,240,Y-5,240,Y+2,188,2);L(188,-5,238,Y-5,CR,1);
 for(const x of [230,284]){R(x,Y-96,11,91,F);R(x,Y-96,3,91,lt(F,.25));R(x+8,Y-96,3,91,no(F,.3));R(x-3,Y-9,17,4,no(F,.2));R(x-3,Y-9,17,1,lt(F,.3));remache(x+3,Y-60,4,F,3)}
 pg(F,224,Y-90,224,Y-104,232,Y-111,293,Y-111,301,Y-104,301,Y-90);R(226,Y-104,73,2,lt(F,.3));R(224,Y-92,77,2,no(F,.4));pg(lt(F,.2),232,Y-111,293,Y-111,295,Y-109,230,Y-109);remache(230,Y-98,66,F,8);EB(254,Y-108,17,15,CO);EB(256,Y-106,13,11,C3);FI.cor(262,Y-101,F);
 R(241,Y-28,43,8,no(F,.12));R(241,Y-28,43,1,lt(F,.35));R(239,Y-20,47,4,no(F,.35));for(let i=0;i<4;i++)R(244+i*10,Y-16,6,11,no(HI,.1)),R(244+i*10,Y-16,1,11,H3);
 // armario del frío, con las tabletas enfriándose
 R(326,Y-66,76,66,'#4f9a8c');R(326,Y-66,76,3,ME);R(326,Y-66,3,66,lt(ME,.1));R(399,Y-66,3,66,'#2f6a64');for(const x of [331,366]){R(x,Y-60,31,55,CR);R(x+2,Y-58,27,51,'#b8dce0');for(let j=0;j<4;j++){R(x+2,Y-47+j*13,27,2,'#6aa0a4');for(let i=0;i<4;i++)bombon(x+6+i*6,Y-47+j*13,i+j*3+x)}L(x+4,Y-14,x+20,Y-56,'#ffffff50',3)}R(362,Y-40,3,12,CO);R(326,Y-68,76,2,no('#4f9a8c',.3));dorm(388,Y-68,G4);cartel('-4',343,Y-80,'#3f7a90');
 // el riel de la prensita, a la altura de siempre
 for(let x=12;x<w-12;x++){const y=yy(x)-36;R(x,y,1,3,CO);P(x,y,lt(CO,.6));P(x,y+2,no(CO,.45));if(x%12===0)P(x,y+1,CR)}for(const x of [70,188,318,406])R(x,yy(x)-36-22,2,22,CM);
 cartel(W3('MOLDES','MOLDS','MOLDES'),170,-120,'#3f8a7c');
 for(const [x,y] of [[0,0],[w-12,Y]])pilar(x,-141,y,12,'#5a9a8c');
},
piso(w,h){piso(w,h,'#9ac8b8','#f0e0c8',h=>{ // tanque de chocolate y los engranajes de la cinta
 R(20,30,w-40,4,HI);for(let x=30;x<w-30;x+=26){TB(x,34,15,5,CO,.4);R(x+3,39,9,2,CH)}
 for(const [x,n] of [[18,128],[276,126]]){R(x,46,n,50,CO);R(x,46,n,2,C5);R(x,94,n,2,CN);remache(x,48,n,CO,8);R(x+5,53,n-10,37,'#c89a80');for(let i=0;i<n-10;i++){const y=60+rd(1.6*sin(i*.22)+sin(i*.09));R(x+5+i,y,1,90-y,CH);P(x+5+i,y,'#a86a50');if(sin(i*.22+1)>.6)P(x+5+i,y+5,'#7a4a3c')}for(let i=0;i<5;i++)EB(x+14+i*23,70+i%3*6,5,3,'#7a4a3c');for(let i=n/4;i<n-8;i+=n/4)R(x+i,52,2,39,CO);L(x+10,86,x+22,56,'#ffffff38',3)}
 for(const [x,y,r] of [[166,66,13],[256,62,13]]){for(let i=0;i<12;i++){const a=i*PI/6;R(x+cos(a)*(r+1)-1,y+sin(a)*(r+1)-1,4,4,CQ)}EB(x-r,y-r,r*2+1,r*2+1,no(CO,.12));EB(x-r+3,y-r+3,r*2-5,r*2-5,no(LO,.4));for(let i=0;i<3;i++){const a=i*PI/3+.4;L(x-cos(a)*(r-3),y-sin(a)*(r-3),x+cos(a)*(r-3),y+sin(a)*(r-3),CO,3)}EB(x-4,y-4,9,9,lt(CO,.3))}},'#6a5058');goma(62,264,1.5)},
vivo(w,t){DUL.tinte('moldes',this,[]);const Y=-24,n=fl(t*3);flechas(this,62,264,1.5,t);
 // rueda del chocolate
 const a=fl(t*4)%4;pon('rue'+a,40,-34,50,46,()=>{EB(-20,-41,41,41,'#4a2824');EB(-18,-39,37,37,CH);for(let i=0;i<7;i++){const q=i*PI*2/7+a*PI/14;L(cos(q)*8,-21+sin(q)*8,cos(q)*17,-21+sin(q)*17,'#8a5444',2)}EB(-7,-28,15,15,CO);EB(-4,-25,9,9,C3);for(let i=0;i<5;i++){const x=12+hs(i,2)*6;R(x,-24+(i*5+a*3)%20,2,5,'#a86a50')}EB(-14,-37,12,5,'#a87058');R(-21,-2,43,3,'#4a2824')});
 // moldes que viajan por arriba, y el pico que los llena
 const cv=memo('mvi',()=>draw(20,14,()=>{R(9,0,2,5,HI);TB(2,5,16,6,CO,.5);R(3,11,14,1,CN);for(let i=0;i<3;i++)R(4+i*5,6,3,3,CH)}));for(let i=0;i<9;i++)D(cv,14+((t*18+i*42)%378),-91);
 // decoradoras con su manga y su pincel
 const b=fl(t*2.4)%2;pon('dec'+b,94,-5,34,34,()=>{per(0,0,{p:SKINS[5],t:'#e0a848',f:'#a85868',a:CR,rod:1,pelo:'#3a2830',br:[[3,4],[7,3+b]]});pg('#f8b8b8',8,-15+b,13,-15+b,11,-9+b);R(10,-10+b,2,2,CO)});
 pon('dek'+b,128,-5,30,30,()=>{michi(0,0,{c:G1,a:FR,d:-1,gor:CR,br:[[-9,9-b],[-7,11]]});L(-11,-13-b,-9,-9-b,MA,1);P(-11,-14-b,FR)});R(80,-19,60,3,'#bc8068');R(80,-19,60,1,'#e8b898');D(memo('bom',()=>draw(60,8,()=>{for(let i=0;i<7;i++)bombon(4+i*8,7,i)})),81,-26);
 // el volante, la correa y el golpe de la prensa
 const v=fl(t*7)%6;pon('vol'+v,212,Y-52,54,54,()=>{g.translate(0,-27);volante(24,v*PI/15)});R(210,Y-82,28,4,HI);
 const k=(t*.8)%1,y=k<.12?rd(k/.12*26):k<.3?26:k<.6?rd((.6-k)/.3*26):0;g.drawImage(memo('tor',()=>draw(9,42,()=>{R(0,0,9,42,'#c8c0cc');R(0,0,2,42,'#f0ecf0');for(let j=2;j<42;j+=4)R(0,j,9,1,'#8a8098')})),0,26-y,9,14+y,258,Y-91,9,14+y);D(memo('mar',()=>draw(43,24,()=>{R(6,0,31,6,CQ);R(0,5,43,12,no(FR,.12));R(0,5,43,2,lt(FR,.3));R(0,14,43,3,no(FR,.4));for(let i=0;i<4;i++){TB(2+i*10,17,8,4,CO,.4)}for(let i=0;i<5;i++)pg(CR,3+i*9,8,7+i*9,8,4+i*9,13,0+i*9,13)})),241,Y-78+y);
 for(let i=0;i<4;i++)if(k>.3){R(244+i*10,Y-31,7,3,CH);R(245+i*10,Y-31,4,1,'#a86a50')}
 if(k>.1&&k<.5){const f=min(2,fl((k-.1)*7));D(memo('fuf'+f,()=>draw(72,18,()=>{for(const d of [0,1]){const x=d?56+f*4:8-f*4;for(let i=0;i<3;i++)EB(x+i*3-2,5+hs(i,f)*6-f*2,7-f,7-f,'#fff8f0'+['a0','70','40'][f])}})),226,Y-40)}
 // el operario baja la palanca
 const o=k<.35?1:0;pon('ope'+o,310,Y-5,34,36,()=>{L(-9,-6,o?-15:-9,o?-14:-22,HI,2);EB(o?-18:-11,o?-18:-26,6,6,OR);per(0,0,{d:-1,p:SKINS[2],t:'#4a7a98',b:'#5a4a60',a:'#d8b088',gor:['go','#4a7a98'],bar:'#5a3a34',br:o?[[-10,0],[-8,2]]:[[-6,-7],[-5,-5]]})});
},
piezas:[{x:340,f:()=>S(60,56,()=>{ // bolsas de cacao en grano, con tablones en medio
 const sac=(x,y,w,h,c,k)=>{EB(x,y,w,h,c);R(x+1,y+h*.4,w-2,h*.6,c);R(x+w-5,y+h*.35,4,h*.6,no(c,.3));EB(x+3,y+1,w*.5,h*.4,lt(c,.4));for(let i=4;i<w-4;i+=4)P(x+i,y+h-3,no(c,.4));R(x,y+h-1,w,1,no(c,.4));EB(x+w/2-5,y+h*.35,10,h*.45,k);R(x+w/2-3,y+h*.35+2,1,h*.45-4,CREAM);R(x+w/2+1,y+h*.35+2,1,h*.45-4,CREAM)};
 sac(0,32,31,24,'#f0b45c','#8a3a2c');sac(29,32,31,24,'#e09a48','#2f8a78');sac(20,7,34,22,'#f0b45c',FU);for(const [x,y] of [[2,24],[7,25],[11,24],[5,22],[14,25]]){EB(x,y,5,4,'#8a4430');P(x+1,y,'#d08860')}
 for(const [x,y,w] of [[0,28,60],[18,3,38]]){R(x,y,w,4,NA);R(x,y,w,1,CREAM);R(x,y+3,w,1,'#8a4a30')}}),pl:[[0,60,28],[18,56,53]]}],
obst:[
 {b:'cp',x:112,hb:[17,12],f:i=>S(24,i?26:15,()=>{ // prensita: abajo estampa, arriba espera colgada de su riel
  const y=i?11:0;if(i){R(4,0,16,4,NA);R(4,0,16,1,'#ffe0a0');for(let j=4;j<11;j++)R(j%3?9:7,j,j%3?6:10,1,j%3?'#8a90b0':'#e0e8f8')}else{R(9,0,6,3,'#8a90b0');R(7,1,10,1,'#e0e8f8')}
  R(1,y+3-(i?0:1),22,8,'#f03a5a');R(1,y+3-(i?0:1),22,2,'#ff9aa8');for(let k=0;k<4;k++)pg('#ffe070',4+k*5,y+5,7+k*5,y+5,5+k*5,y+9,2+k*5,y+9);if(i){R(2,y+11,20,1,'#8a2040');for(let k=0;k<4;k++)pg('#ffc040',2+k*5,y+12,7+k*5,y+12,4.5+k*5,y+15.5)}else{R(1,10,22,2,'#8a2040');R(0,12,24,3,'#6a3428');R(0,12,24,1,'#b8704c');for(const x of [0,22]){P(x,9,BL);P(x+1,7,BL)}}})},
 {b:'hp',n:2,v:24,bh:15,per:.85,hb:[12,13],x:258,f:i=>S(17,18,()=>{ // conejo ayudante, con delantal
  const c=BL,s='#d0c0d8',y=i?0:2;EB(12,y+9,5,5,'#fff0f8');EB(4,y+6,11,10,c);R(5,y+0,2,7,c);R(8,y+0,2,7,s);P(5,y+2,'#ff9ab0');P(5,y+3,'#ff9ab0');EB(1,y+4,10,8,c);R(3,y+7,1,2,INK);P(1,y+8,'#ff5a7a');R(4,y+11,7,4,'#2fb896');R(4,y+11,7,1,'#a8f4dc');if(i){R(1,14,4,2,c);R(12,15,4,2,s)}else{R(2,16,5,2,c);R(9,16,6,2,s)}})},
 {b:'st',hb:[18,11],x:176,f:()=>S(22,14,()=>{ // caja de bombones abierta
  pg('#ffd0dc',3,0,20,0,21,6,2,6);pg(FU,5,1,18,1,19,5,4,5);R(0,6,22,8,'#ff5a8a');R(0,6,22,1,CREAM);R(0,12,22,2,'#b02c5a');R(9,7,4,7,'#ffd848');for(let i=0;i<4;i++){EB(1+i*5,3,5,5,['#6a3428','#fff0d8','#b8623c','#6a3428'][i]);P(2+i*5,4,BL)}})}
]};
/* ---------- horno: masa cruda de un lado, túnel de ladrillo al rojo, galletas doradas del otro ---------- */
const HU='#c0705a',gall=(x,y,i,c)=>{c=c||'#dc9c50';const k=i%4;if(k===0){EB(x-3,y-6,7,7,no(c,.15));EB(x-3,y-6,6,6,c);P(x-1,y-4,CH);P(x+1,y-3,CH);P(x,y-5,CH)}else if(k===1){FI.cor(x,y-3,c);R(x-2,y-5,2,1,lt(c,.5))}else if(k===2){EB(x-3,y-6,7,7,c);EB(x-2,y-5,5,5,[FR,ME,CR][i%3]);P(x,y-3,c)}else{FI.flo(x-.5,y-3,c);EB(x-2,y-5,4,4,FR)}};
const galS=(x,y,i,c)=>chico(x,y,.8,()=>gall(0,0,i,c));
DUL.esc.horno={w:420,perfil:[[20,28,48,4]],tunel:[[178,92]],cintas:[[152,154,1.3]],
fondo(w){const Y=-28,AR='#d8a484',ZO='#a8685c';
 ladr(0,-128,72,130,no(AR,.12),.8);ladr(66,-164,w-66,168,AR,.75);viga(0,-136,72,9,MA);viga(62,-172,w-62,9,MA);
 R(66,Y-36,w-66,38,ZO);for(let i=0;i<48;i++)R(20+i,-36-max(0,fl(i/4)*2.33),1,60,ZO);R(0,-36,20,38,ZO);for(let x=0;x<w;x+=9){const y=-rd(perfilE(this,x));R(x,y-34,1,34,no(ZO,.22));R(x+1,y-34,1,34,lt(ZO,.12))}R(66,Y-38,w-66,3,CR);R(66,Y-35,w-66,1,no(ZO,.35));R(0,-38,20,3,CR);
 // ventana redonda a la nave
 {const cx=356,cy=Y-92;EB(cx-31,cy-31,62,62,mix(CR,HU,.4));EB(cx-28,cy-28,56,56,HI);hueco(()=>EB(cx-25,cy-25,50,50,'#000'));EB(cx-25,cy-25,50,50,'#fff0d440');for(let i=0;i<4;i++){const a=i*PI/4;L(cx-1-cos(a)*25,cy-1-sin(a)*25,cx-1+cos(a)*25,cy-1+sin(a)*25,HI,i%2?1:2)}EB(cx-8,cy-8,16,16,HI);EB(cx-6,cy-6,12,12,CR);for(let i=0;i<12;i++){const a=i*PI/6;L(cx+cos(a)*27,cy+sin(a)*27,cx+cos(a)*31,cy+sin(a)*31,mix(CR,HU,.7),1)}}
 // guardapolvos colgados y harina, junto a la escalera
 R(16,-74,44,3,MA);for(const [x,c,h] of [[20,FR,22],[32,CR,26],[45,ME,20]]){R(x,-72,2,3,CO);pg(no(c,.15),x-2,-69,x+7,-69,x+8,-69+h,x-3,-69+h);R(x+1,-69,1,h,no(c,.35));R(x-1,-62,7,1,lt(c,.3))}
 // amasado: mesa larga, estante de cortantes, rodillos y huevos
 TB(80,Y-74,74,3,MA,.5);for(const x of [84,146])pg(MN,x,Y-71,x+4,Y-71,x,Y-63);for(let i=0;i<3;i++)frasco(88+i*11,Y-74,[CR,KA,CH][i],14-i%2*3,9);TB(119,Y-82,30,8,CO,.5);for(let i=0;i<5;i++)EB(121+i*5,Y-86,5,6,i%2?'#e8b890':AZ);['est','cor','flo'].forEach((k,i)=>{R(88+i*15,Y-71,1,8,HI);FI[k](88+i*15,Y-57,CM);chico(88+i*15,Y-57,.6,()=>FI[k](0,0,AR))});for(let i=0;i<2;i++){R(130,Y-60+i*7,14,4,'#c88a58');R(127,Y-59+i*7,3,2,MA);R(144,Y-59+i*7,3,2,MA)}
 bolsa(84,Y,20,14,'#ecdcc0',OR);bolsa(86,Y-13,17,11,'#ecdcc0',FR);mesa(98,Y,50,15,'#a86a50');for(let i=0;i<9;i++)P(100+i*5,Y-16,AZ);
 cartel(W3('GALLETAS','COOKIES','BISCOITOS'),116,Y-108,FR);
 // el horno: túnel de ladrillo con sus seis puertas
 const a=178,b=270,T=Y-122;halo(224,Y-40,120,'#ff9a50',6,'12');halo(174,Y-6,24,'#ffb050',3,'20');halo(276,Y-6,24,'#ffb050',3,'20');
 R(a,Y-14,b-a,15,'#6a2430');R(a,Y-13,b-a,4,'#e8603a');R(a,Y-12,b-a,1,'#ffd070');for(let x=a+3;x<b;x+=8){R(x,Y-13,5,3,'#ffb050');R(x,Y-9,5,1,'#b0402e')}for(let x=a+6;x<b-4;x+=13)galS(x,Y,(x/13)|0,'#a85a38');
 for(const x of [196,240]){torno(x+6,T+18,56,()=>8,CO);for(const y of [T-34,T-14])brida(x+6,y,20,3)}
 for(let j=0;j<Y-13-T;j+=6)for(let q=0;q<6&&T+j+q<Y-13;q++){const v=j+q,m=v<54?rd(46*rz(1-((54-v)/54)**2)):46,y=T+v;R(224-m,y,m*2,1,q<5?HU:no(HU,.16));if(q<5){for(let i=-46+(j%12?0:6),n=0;i<46;i+=12,n++){const h=hs(n+j,7),x0=max(-m,i),x1=min(m,i+11);if(x1>x0)R(224+x0,y,x1-x0,1,h>.8?lt(HU,.13):h<.2?no(HU,.14):HU);if(abs(i+11)<m)P(224+i+11,y,no(HU,.16))}}R(224+m*.62,y,m*.38,1,SO+'2c');R(224+m*.85,y,m*.15,1,SO+'34');R(224-m,y,3,1,lt(HU,.3));R(224-m*.75,y,m*.2,1,'#ffe8d01c')}
 // la gran boca, con las bandejas adentro
 for(let i=0;i<13;i++){const p=PI*i/13,q=PI*(i+1)/13-.04,c=i===6?CR:i%2?mix(CR,HU,.3):mix(CR,HU,.5);pg(c,224+cos(p)*21,Y-60-sin(p)*21,224+cos(p)*(i===6?32:29),Y-60-sin(p)*(i===6?32:29),224+cos(q)*(i===6?32:29),Y-60-sin(q)*(i===6?32:29),224+cos(q)*21,Y-60-sin(q)*21)}for(const x of [195,245])for(let j=0;j<3;j++)R(x,Y-60+j*8,8,7,mix(CR,HU,j%2?.3:.5));
 EB(203,Y-81,42,42,'#5a2030');R(203,Y-60,42,24,'#5a2030');halo(224,Y-44,30,'#ff7a30',5,'30');for(const y of [Y-64,Y-50]){R(205,y,38,2,HI);R(205,y,38,1,'#ffb060');for(let i=0;i<4;i++)galS(210+i*9.4,y,i+(y&1),i%2?'#f0a850':'#d8883c')}
 TB(193,Y-36,62,5,CO,.6);R(193,Y-32,62,1,CN);R(a-1,Y-27,b-a+2,4,no(CO,.1));remache(a,Y-26,b-a,CO,8);
 reloj(186,Y-50,7,-1.2);EB(255,Y-57,14,14,FR);EB(258,Y-54,8,8,HU);R(261,Y-56,2,12,FR);R(256,Y-51,12,2,FR);cano(CO,5,262,Y-44,262,Y-28);reloj(224,Y-101,8,-.5);
 // el labio del túnel: franjas y flecha, para agacharse
 R(a-5,Y-22,b-a+10,9,CR);for(let x=a-5;x<b+5;x+=10)pg(FR,x,Y-13,x+5,Y-13,min(b+5,x+10),Y-22,x+5,Y-22);R(a-5,Y-23,b-a+10,1,C5);R(a-5,Y-14,b-a+10,1,no(LO,.5));
 dorm(225,T+2,G0);
 // la cinta de atrás: crudas al entrar, doradas al salir
 for(const [x,n,c] of [[152,24,'#f0d8b0'],[272,34,'#d89040']]){TB(x,Y-6,n,6,HI,.4);for(let i=0;i<n-4;i+=9)galS(x+5+i,Y-6,i/9|0,c)}
 // carros de enfriado hasta arriba
 velo(334,Y-54,56,54,'#f0c8a8');{const x=284,n=42;R(x,Y-82,n,78,no(ZO,.35));for(const q of [x,x+n-2]){R(q,Y-84,2,81,HI);R(q,Y-84,1,81,lt(HI,.4))}for(let j=0;j<5;j++){const y=Y-69+j*15;TB(x-1,y,n+2,2,CO,.5);for(let i=0;i<4;i++)gall(x+7+i*9.4,y,(i+j)%4,j%2?'#e8ae60':'#d89848')}EB(x,Y-4,5,5,CH);EB(x+n-5,Y-4,5,5,CH);R(x-1,Y-86,n+2,3,CO)}
 TB(334,Y-50,64,3,MA,.5);for(let i=0;i<3;i++){const x=345+i*21;R(x-7,Y-53,14,3,HI);EB(x-7,Y-61,14,11,'#d89048');EB(x-5,Y-61,10,6,[FR,CR,'#8a5038'][i]);for(let k=0;k<3;k++)P(x-3+k*3,Y-59,CR)}
 pilar(0,-127,0,12);pilar(w-12,-163,Y,12);lamp(112,-163,Y-131,ME,0);lamp(306,-163,-134,ME,24);
},
piso(w,h){piso(w,h,'#d89a78','#f0d0a8',h=>{ // gallinero de los huevos frescos, y las brasas debajo del horno
 for(const [x,k] of [[96,0],[316,0],[376,1]]){R(x-27,32,54,50,BO);R(x-24,35,48,44,'#543044');halo(x,48,20,'#ffd080',3,'18');for(let j=0;j<2;j++){R(x-24,55+j*22,48,3,MA);for(let i=0;i<2;i++){const a=x-12+i*24,b=55+j*22,c=['#f4e4d0','#c87848','#8a5a4c'][(i+j*2+k)%3];EB(a-9,b-5,18,6,OR);for(let q=0;q<6;q++)L(a-9+q*3,b-1,a-7+q*3,b-5,no(OR,.25),1);if((i+j+k)%3===2){EB(a-5,b-8,5,6,AZ);EB(a,b-8,5,6,'#e8b890')}else{EB(a-6,b-11,12,8,c);pg(c,a-7,b-12,a-3,b-8,a-6,b-6);EB(a+2,b-14,6,7,c);R(a+4,b-16,3,2,FR);P(a+8,b-11,OR);P(a+6,b-12,INK);EB(a-3,b-9,6,4,no(c,.18))}}}R(x-29,81,58,3,BN)}
 R(166,30,118,64,BO);R(170,34,110,56,'#4a2034');for(let i=0;i<4;i++)R(170,50+i*11,110,40-i*11,'#ff8a4020');fuego(173,90,104,34);for(let i=0;i<5;i++){EB(178+i*20,82,18,8,'#6a3a38');EB(192+i*20,83,6,6,'#c88a60');EB(193+i*20,84,4,4,MA)}for(let i=0;i<11;i++){R(174+i*10,34,2,56,'#6a4a5c')}R(166,90,118,4,BN);});goma(152,154,1.3)},
vivo(w,t){DUL.tinte('horno',this,[[112,-151],[306,-126]]);const Y=-28,n=fl(t*3);flechas(this,152,154,1.3,t);
 // la panadera estira la masa; el nene corta corazones
 const a=fl(t*2.2)%3;pon('ama'+a,112,Y,46,34,()=>{const x=[0,3,6][a];per(0,0,{p:SKINS[1],t:'#e8b8a0',b:'#6a5470',a:CR,gor:['co',AZ],pelo:'#6a3a2c',largo:1,br:[[x+1,4],[x+3,4]]})});
 pon('man',123,Y,54,24,()=>{mesa(-25,0,50,15,'#a86a50');pg('#f8e4c0',-20,-15,18,-15,14,-18,-16,-18);R(-17,-18,32,1,AZ);});D(memo('rod',()=>draw(18,5,()=>{R(3,0,12,5,'#d89a60');R(3,0,12,1,'#f8d0a0');R(0,1,3,3,FR);R(15,1,3,3,FR)})),108+a*4,Y-21);
 const b=fl(t*2.6)%2;pon('cor'+b,142,Y,26,28,()=>{michi(0,0,{d:-1,c:G4,a:ME,gor:FR,br:[[-9,6-b*3],[-7,8]]});R(-11,-14-b*3,5,3,CO)});
 // el resplandor late en las puertas
 const e=n%4;pon('res'+e,224,Y-36,40,20,()=>fuego(-18,0,36,15,e));
 // tiras de calor dentro del túnel y humo de las chimeneas del horno
 for(let i=0;i<6;i++)R(182+i*15+(n%3)*3,Y-11,4,1,'#fff0b0');
 for(let i=0;i<4;i++){const u=(t*.25+i/4)%1,k=min(2,fl(u*3));D(memo('hum'+k,()=>draw(16,14,()=>{EB(3-k,5-k,8+k*2,7+k,'#f8e8dc'+['58','3c','20'][k]);EB(7-k,3-k,6+k*2,7+k,'#f8e8dc'+['58','3c','20'][k])})),[164,280][i%2]-6+sin(t+i)*3,Y-20-u*44)}
 // decorador en su escalerita, y el que saca bandejas
 const c=fl(t*1.9)%2;pon('sac'+c,320,Y,34,34,()=>{per(4,0,{d:-1,p:SKINS[3],t:'#6aa8a8',b:'#5a4a60',a:FR,gor:['pan',OR],br:[[-8,1-c*2],[-9,2-c*2]]});R(-14,-13-c*2,16,2,HI);for(let i=0;i<2;i++)gall(-9+i*7,-13-c*2,i*2)});
},
piezas:[{x:338,abajo:1,f:()=>S(66,58,()=>{ // mesa larga de enfriar, con la canasta de panes: por debajo se pasa
 for(const x of [2,59]){R(x,29,5,29,'#3a78b8');R(x,29,2,29,'#8ac0f0');R(x-1,55,7,3,'#285088')}pg('#3a78b8',7,29,14,29,7,36);pg('#3a78b8',52,29,59,29,59,36);R(0,24,66,5,NA);R(0,24,66,1,CREAM);R(0,25,66,1,'#ffc880');R(0,28,66,1,'#8a4a30');
 for(let i=0;i<3;i++){FI.cor(6.5+i*10,20,i%2?'#e88a40':'#ffc060');P(5+i*10,18,CREAM)}pg('#c87840',34,8,64,8,61,24,37,24);for(let j=0;j<4;j++)for(let i=0;i<7;i++)R(36+i*4-(j%2)*2+1,10+j*4,2,3,'#ffc878');for(let i=0;i<4;i++){EB(35+i*7,3,8,8,i%2?'#ffb050':'#e08838');R(37+i*7,5,3,1,CREAM)}R(32,2,34,4,FU);R(32,2,34,1,CREAM);R(32,5,34,1,'#a02c50')}),pl:[[0,66,34],[32,66,56]]}],
obst:[
 {b:'wk',n:2,v:28,fps:6,hb:[13,15],x:120,f:i=>S(20,20,()=>{ // el ganso que se escapa con una galleta
  EB(5,8,14,9,BL);pg(BL,15,9,19,6,18,13);EB(9,10,8,5,'#d8d0e8');R(4,3,4,9,BL);EB(2,1,7,6,BL);R(0,4,3,2,'#ff8a2a');P(4,3,INK);R(4,8,5,2,'#e8385a');R(8,9,2,4,'#e8385a');EB(-1,5,5,5,'#d88a3a');P(1,7,'#6a3428');R(8+i*2,17,2,3,'#ff8a2a');R(13-i*2,17,2,3,'#ff8a2a');R(6+i*2,19,3,1,'#ff8a2a');R(11-i*2,19,3,1,'#ff8a2a')})},
 {b:'rl',v:32,fps:9,n:8,x:300,f:i=>memo('tap',()=>giro(8,(u,v,r)=>r>50?'#e8385a':r>36?CREAM:v<-1&&abs(u)<3?'#ffc848':(u+3)**2+(v-2)**2<4?'#e8385a':'#38b0a8'))[i]}, // tapa de lata, rodando
 {b:'st',hb:[18,12],x:150,f:()=>S(22,16,()=>{ // pila de galletas recién hechas, humeando
  R(0,13,22,3,'#5a78c8');R(0,13,22,1,'#b8d0ff');for(const [x,y,c] of [[1,8,'#ffb848'],[8,8,'#e88a34'],[14,8,'#ffb848'],[4,3,'#e88a34'],[11,3,'#ffc860']]){EB(x,y,8,5,c);R(x+2,y+1,3,1,'#ffe8b0');P(x+4,y+3,'#6a3428');P(x+2,y+3,'#6a3428')}P(7,1,BL);P(8,0,BL);P(14,1,BL);P(13,0,BL)})}
]};
}

/* Valle de Caramelo, segunda mitad de la fábrica: lejos (la gran nave y el pueblo de noche), envoltura, algodon, sabores, despacho (final) y cola. */
{
const N=(n,f)=>{for(let i=0;i<n;i++)f(i)},T=(a,b,k,f)=>{for(;a<b;a+=k)f(a)},Q=(l,f)=>l.forEach(f),Z=(x,y,w,h,c,k)=>{R(x,y,w,h,c);R(x,y,w,1,k)},M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),DM=(k,f,x,y)=>D(memo(k,f),x,y),DW=(k,w,h,f,x,y)=>DM(k,()=>draw(w,h,f),x,y),rz=Math.sqrt,hs=(i,j=0)=>{let q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)};
const EQ=(x,y,d,c)=>EB(x,y,d,d,c),W3=(...a)=>words280(...a),con=(m,f)=>{let q=g.globalCompositeOperation;g.globalCompositeOperation=m;f();g.globalCompositeOperation=q},alfa=(a,f)=>{if(a>.01){g.globalAlpha=min(1,a);f();g.globalAlpha=1}};
const K0='#8a78c8',K1='#f08a4a',K2='#ffd890',K3='#ffb060',K4='#ffc870',K5='#000000',K6='#c49484',K7='#b88478',K8='#7c4c54',K9='#ffe0a0',Ka='#e4c0a8',Kb='#fff0b8',Kc='#5a3430',Kd='#38203c',Ke='#a85070',Kf='#c08c80',Kg='#c86878',Kh='#8a78a8',Ki='#e8305c',Kj='#c87848',Kk='#d8500c',Kl='#58a868',Km='#7c5a9c',Kn='#d8f0e4',Ko='#3a5a58',Kp='#f07a30',Kq='#e898a8',Kr='#e8743c',Ks='#9a3c20',Kt='#6c4460',Ku='#d8a490',Kv='#c87850',Kw='#8a3c28'; // colores que se repiten
const LD='#c07868',LO='#8a4e50',CB='#d88a4a',CL='#ffc88a',CO='#94502e',CR='#fff0d4',FR='#d8486a',FO='#8e2f52',ME='#7ad0b0',MO='#3a8478',CH='#5a342c',VA='#f8e8dc',PL='#4a2e44',PM='#6e4458',PC='#a8788a',RS='#f4a8bc',AM='#ffd45a',BL='#ffffff',VI=K0,NO='#241a48';
const os=(c,k=.25)=>mix(c,'#3a1c40',k),cl=(c,k=.25)=>mix(c,'#fff4e4',k);
const DU=[FR,ME,AM,CR,K1,VI,RS];
const halo=(x,y,r,c='#ffd48a')=>{Q([1,.68,.4],k=>EQ(x-r*k,y-r*k,r*k*2,c+'1c'))};
const ladr=(x,y,w,h,c,s=0,k=.1)=>{R(x,y,w,h,os(c,k*1.6));for(let j=0;j*5<h;j++)for(let i=-1;i*11<w;i++){let a=max(0,i*11+(j%2)*5),b=min(w,i*11+(j%2)*5+10),v=hs(i,j+s);if(b>a)R(x+a,y+j*5,b-a,min(4,h-j*5),v>.8?cl(c,k):v<.2?os(c,k):c)}};

/* lejos: la gran nave. Muro con ventanales, cintas y tolvas colgadas y columnas de hierro; por los vidrios pasa el día. Al final se sale por el portón y queda el pueblo prendido */
const PW=480,ALT=440,BAJ=120;
const paleta=[['#8cc4d8','#b8dcd8','#f4ecd0','#fff0d0'],['#5c4a8c','#c85a80','#f49a68',K2],['#14123a','#2c2258','#6a3670','#b85878']];
const cerro=(x,k,s)=>k?34+sin(x*2*PI/480+s)*16+sin(x*6*PI/480+s*2)*7:62+sin(x*2*PI/480+2.2)*34+sin(x*4*PI/480+1)*9;
const casita=(x,y,w,h,n,i)=>{let c=n===2?['#5c3a68','#4a3460','#6c4068','#3e3260'][i%4]:n===1?['#b8707c','#a8607c','#c88478','#946082'][i%4]:['#d8b8a8','#c8a8a0','#e4c8ac','#c4b4b0'][i%4],t=n===2?['#38244e','#4a284e'][i&1]:n===1?['#7c3c60','#8c4460'][i&1]:['#b87870','#a87078'][i&1],v=n===2?['#ffd47a',K3,'#ffe8a8'][i%3]:n===1?K2:'#8ca8b0';
 R(x,y-h,w,h+14,c);R(x+w-2,y-h,2,h+14,os(c,.2));if(i%5===2){pg(t,x-1,y-h,x+w/2,y-h-w*.8,x+w+1,y-h)}else pg(t,x-1,y-h,x+2,y-h-5,x+w-2,y-h-5,x+w+1,y-h);if(i%3===0)R(x+w-4,y-h-8,2,5,t);
 T(2,w-2,4,a=>T(3,h,5,b=>{if(n<2||hs(a+i,b)>.3)R(x+a,y-h+b,2,3,v)}))};
const cielo=n=>draw(PW,H,()=>{let F=H>W?H-rd(H*.2):H-rd(H*.25),q=paleta[n];GRAD(0,0,PW,F-20,q,14);R(0,F-20,PW,H,q[3]);
 if(n===2)N(PW*F/380,i=>{let x=hs(i,1)*PW,y=hs(i,2)**1.3*(F-60);P(x,y,i%4?'#8a78b8':CR);if(i%19===3){R(x-1,y,3,1,'#c8b8e8');R(x,y-1,1,3,'#c8b8e8');P(x,y,BL)}});
 if(n===2){EB(328,F-138,17,17,(i,j)=>hypot(i-4,j-5)<8?null:'#fff0c8');halo(337,F-129,20,'#fff0c8')}
 N((H>W?11:5),k=>{let x=hs(k,30)*PW,y=F-96-k*26-hs(k,31)*12,w=46+hs(k,32)*50;Q([-PW,0],d=>N(5,i=>{let c=['#ffffff','#ffb890','#c8689a'][n];EB(x+d+w*i*.17,y-hs(i,k)*8,w*.34,9+hs(i,k+1)*8,c+(n===2?'30':'70'));if(!i)R(x+d+5,y+9,w-8,2,c+(n===2?'38':'90'))}))});
// cerros con el pueblo
 let a=['#a8bca8','#9a6488','#3a2458'][n],b=['#8ca890','#7c4a70','#2a1c48'][n];
 N(PW,x=>{let h=cerro(x,0,0)+16;R(x,F-h,1,h+140,a);if(hs(x,3)>.55)EB(x,F-h-2,5,5,a)});
 N(4,j=>N(30,i=>{let x=i*16+j*7+hs(i,j)*6,h=cerro(x,0,0)*(.98-j*.2)+4;if(x<PW-14)casita(x,F-h,9+rd(hs(i,j+4)*5),8+rd(hs(i,j+5)*9),n,i*3+j)}));
 {let x=106,y=F-cerro(106,0,0)-4,c=['#dcc0a8','#c07a80','#6a4270'][n],t=['#b06868','#7c3458','#3c2450'][n];R(x-7,y-34,14,46,c);R(x+3,y-34,4,46,os(c,.2));R(x-9,y-36,18,3,cl(c,.2));pg(t,x-9,y-36,x,y-58,x+9,y-36);R(x,y-63,1,6,t);EQ(x-4,y-30,8,n===2?'#ffe8a8':CR);L(x,y-26,x,y-29,PL);L(x,y-26,x+2,y-26,PL);R(x-2,y-17,4,8,n?'#ffd070':'#8c6c74')} // la torre del reloj
 N(PW,x=>{let h=cerro(x,1,.6);R(x,F-h,1,h+140,b);if(hs(x,9)>.6)EB(x-2,F-h-3,7,7,b)});
 N(22,i=>{let x=i*22+hs(i,70)*7;if(x<PW-18)casita(x,F-cerro(x,1,.6)+6,13+rd(hs(i,71)*5),13+rd(hs(i,72)*9),n,i*7+1)});
 Z(0,F-19,PW,6,['#b8a090','#9c5c70','#4a3058'][n],['#e4d0b8','#d88c80','#8a5a78'][n]);N(34,i=>EB(i*14+hs(i,60)*6,F-28-hs(i,61)*4,11,11,['#7c9c84','#6c4468','#2c2048'][n])); // el muelle de enfrente y el río
 R(0,F-14,PW,160,['#9cc8c8','#c8788c','#2e2458'][n]);N(110,i=>{let x=hs(i,80)*PW,y=F-13+hs(i,81)**2*90;R(x,y,3+hs(i,82)*9,1,n===2?[K4,'#8a4a80','#e88a70'][i%3]:n===1?[K2,'#e89080','#a05c88'][i%3]:['#dcecdc','#7cb0b8',BL][i%3])});
});
// gente de la nave
const chico=(x,y,c)=>{R(x-1,y-7,3,5,c);R(x-1,y-2,1,2,PL);R(x+1,y-2,1,2,PL);R(x-1,y-10,3,3,'#d8a890');R(x-1,y-11,3,1,CR)};
const muro=()=>draw(PW,ALT+BAJ,()=>{g.translate(0,ALT);let c='#a87068';ladr(0,-ALT,PW,ALT+BAJ,c,3,.07);
 let hueco=(x,w,y0,y1)=>{EB(x,y0,w,w,K5);R(x,y0+w/2,w,y1-y0-w/2,K5)},marco=(x,w,y0,y1)=>{EB(x-5,y0-5,w+10,w+10,K6);R(x-5,y0+w/2,w+10,y1-y0-w/2,K6)},HI='#6c4a5c';
 N(5,i=>marco(i*96+16,64,-132,-22));
 con('destination-out',()=>{N(5,i=>hueco(i*96+16,64,-132,-22))});
 N(5,i=>{let x=i*96+16;T(10,64,11,a=>R(x+a,-132+32-rz(1024-(a-32)**2),1,111,HI));T(-100,-22,14,y=>R(x,y,64,1,HI));R(x+31,-132,2,110,HI);R(x,-100,64,2,HI);R(x-7,-22,78,4,'#d8b09c');R(x-7,-18,78,2,'#7c4c50');pg('#fff0c80e',x,-22,x+64,-22,x+44,60,x-30,60)});
 N(5,i=>{let x=i*96;R(x-8,-ALT,16,ALT+BAJ,'#9a6260');R(x-8,-ALT,2,ALT+BAJ,K7);R(x+6,-ALT,2,ALT+BAJ,K8);R(x-10,-146,20,6,K6);EB(x-3,-90,7,7,K9);R(x-1,-84,3,6,HI);if(!i){R(PW-8,-ALT,8,ALT+BAJ,'#9a6260');R(PW-8,-ALT,2,ALT+BAJ,K7);R(PW-10,-146,10,6,K6)}});
 Z(0,-154,PW,8,K7,Ka);R(0,-146,PW,2,K8);
// galería alta con oficinas y gente
 R(0,-206,PW,52,'#8c5a5c');N(10,i=>{let x=i*48+8;R(x,-200,32,40,K6);R(x+2,-198,28,38,i%3===1?'#f0c078':'#5c3c50');if(i%3===1){R(x+4,-178,24,1,'#a87058');chico(x+10+i,-161,['#5c9c8c','#a84c64'][i&1])}else if(i%3===2){N(3,k=>N(5,a=>R(x+4+a*5,-192+k*11,4,8,['#a87068','#8c7880','#b8886c'][(a+k*2+i)%3])))}else{EQ(x+9,-192,14,'#d8a070');EQ(x+11,-190,10,CR);L(x+16,-185,x+16,-189,PL);L(x+16,-185,x+19,-184,PL)}});
 T(2,PW,6,x=>R(x,-166,1,12,K6));R(0,-168,PW,2,'#d8b09c');Z(0,-210,PW,5,K7,Ka);
// techo de hierro y vidrio
 con('destination-out',()=>{N(5,i=>pg(K5,i*96+12,-222,i*96+84,-222,i*96+84,-318,i*96+12,-318))});N(5,i=>{let x=i*96+12;for(let a=0;a<=72;a+=12)R(x+a,-318,1,96,HI);T(-318,-222,16,y=>R(x,y,72,1,HI))});
 N(10,i=>{let x=i*48;L(x,-222,x+24,-246,HI,3);L(x+24,-246,x+48,-222,HI,3)});R(0,-248,PW,4,HI);R(0,-224,PW,5,HI);R(0,-219,PW,1,'#a88088');R(0,-330,PW,14,'#8c5a5c');R(0,-318,PW,3,HI);N(20,i=>R(i*24+6,-344,12,14,K8));
// abajo: hornos y arcos del subsuelo
 Z(0,2,PW,5,K6,Ka);for(let y=7,k=0;y<BAJ;y+=16,k++)R(0,y,PW,17,'#3a1c40'+['20','38','50','60','70','78','80'][k]);
 N(8,i=>{let x=i*60+8;EB(x,18,44,44,'#7a4850');R(x,40,44,50,'#7a4850');EB(x+4,22,36,36,'#40243c');R(x+4,40,36,50,'#40243c');if(i%2){EB(x+10,46,24,22,'#a84838');EB(x+13,52,18,16,'#f08a48');EB(x+17,58,10,10,AM);R(x+4,66,36,3,'#8c5050')}else{N(3,a=>{Z(x+7+a*11,52+a%2*5,9,16-a%2*5,['#c88a60','#a86070','#c8a080'][a],CR)});R(x+4,68,36,2,'#8c5050')}});
});
// segundo plano
const P2=560,cintaL=(x,y,w)=>{Z(x,y,w,3,'#8c5462','#dcb0a0');R(x,y+3,w,4,PM);T(3,w-3,9,a=>{EQ(x+a,y+2,5,'#b08088');P(x+a+2,y+4,PM)})};
const maq=()=>draw(P2,ALT+BAJ,()=>{g.translate(0,ALT);let co='#c08058',cd='#8c5444',cc='#e8b488',hi='#7a5064';
 Q([[-166,0],[-300,1]],([y,k])=>{tl(cd,5,0,y+1,P2,y+1);R(0,y-2,P2,2,co);R(0,y-3,P2,1,cc);T(20+k*40,P2,93,x=>{R(x,y-5,5,9,co);R(x,y-5,1,9,cc)})});
 Q([[30,170,-62],[250,200,-92],[60,150,-196],[330,180,-226]],([x,w,y])=>{T(12,w,48,a=>{R(x+a,y>-150?-168:-300,1,y-(y>-150?-168:-300),hi);L(x+a-5,y,x+a,y-8,hi);L(x+a+5,y,x+a,y-8,hi)});cintaL(x,y,w)});
// tolva de azúcar que alimenta la cinta
 Q([[262,-94],[70,-198]],([x,y])=>{pg(co,x-20,y-52,x+20,y-52,x+20,y-34,x+5,y-12,x-5,y-12,x-20,y-34);pg(cd,x+10,y-52,x+20,y-52,x+20,y-34,x+5,y-12,x+2,y-12,x+10,y-34);R(x-22,y-54,44,3,cc);R(x-18,y-50,2,16,cc);EB(x-16,y-60,32,10,VA);R(x-3,y-12,6,6,cd);EQ(x-7,y-44,11,cd);EQ(x-5,y-42,7,CR);L(x-2,y-39,x,y-41,FR)});
 R(476,-104,4,106,hi);N(4,k=>{let y=-98+k*24;pg(cd,460,y+12,496,y+22,496,y+26,460,y+16);pg(co,496,y-2,500,y+1,464,y+13,460,y+10);pg(cc,496,y-2,498,y-1,462,y+11,460,y+10);N(3,a=>R(488-a*10,y-2+a*4,3,3,DU[(a+k)%7]))});R(456,-106,46,3,cc);

 Q([[120,110,-18],[370,90,-22]],([x,w,y])=>{Z(x,y,w,3,hi,'#c89c98');T(0,w,7,a=>R(x+a,y-9,1,9,hi));R(x,y-10,w,1,'#c89c98');chico(x+30,y,'#a84c64');chico(x+64,y,'#5c9c8c');T(6,w,w-14,a=>L(x+a,y+3,x+a,110,hi,3))});

 N(4,i=>{let x=i*140+14,y=26+i%2*8,w=104;EB(x,y+20,w,74,cd);R(x,y,w,56,cd);R(x,y,w*.8,56,co);EB(x,y+20,w*.8,72,co);R(x+6,y+4,5,52,cc);R(x+w*.7,y+4,3,52,cd);EB(x-3,y-8,w+6,17,cc);EB(x,y-6,w,13,CH);EB(x+3,y-4,w-6,10,['#e8a048',FR,'#f0c890','#8a4c3c'][i]);EB(x+14,y-3,40,4,cl(['#e8a048',FR,'#f0c890','#8a4c3c'][i],.4));T(6,w,11,a=>R(x+a,y+14,2,2,cc));R(x,y+34,w,3,cd);R(x+w/2-2,-30,4,28+y,hi);R(x+w/2-9,-34,18,6,hi);EQ(x+w-22,y+16,13,CR);L(x+w-16,y+22,x+w-13,y+19,FR)});
});
const P3=400,colum=()=>draw(P3,ALT+BAJ,()=>{g.translate(0,ALT);let c='#6a4458',l='#a07888';Q([60,260],x=>{R(x-5,-ALT,10,ALT+BAJ,c);R(x-5,-ALT,2,ALT+BAJ,l);R(x+3,-ALT,2,ALT+BAJ,PL);Q([-218,-140,30],y=>{Z(x-8,y,16,5,c,l);R(x-7,y+5,14,2,PL)});N(2,k=>{let s=k?1:-1;tl(c,3,x+s*4,-112,x+s*14,-130,x+s*34,-138);tl(c,3,x+s*4,-190,x+s*14,-208,x+s*34,-216)})});
 Z(0,-140,P3,4,c,l);Z(0,-218,P3,4,c,l);Q([[160,-134],[360,-134],[160,-212],[360,-212]],([x,y])=>{R(x,y,1,16,PL);pg('#7a9c8c',x-9,y+21,x-3,y+15,x+4,y+15,x+10,y+21);R(x-7,y+21,15,2,Kb);halo(x,y+24,16)})});
const humo=k=>memo('hu'+k,()=>draw(40,26,()=>{N(6,i=>{let r=6+hs(i,k)*8;EB(2+hs(i,k+4)*22,2+hs(i,k+7)*10,r*1.5,r,VA+'3c')})}));
// repite una capa sin costura entre lo y hi
humo(0);humo(1);
const capa=(cv,per,off,y,lo,hi)=>{let o=((rd(off)%per)+per)%per;T(-o,hi,per,x=>{let s=max(0,lo-x),n=min(per,hi-x)-s;if(n>0)g.drawImage(cv,s,0,n,cv.height,x+s,rd(y),n,cv.height)})};
let va=0,uu=-1e9,tt=0;
DUL.lejos=(F,u,av)=>{let dt=t-tt,de=terr.find(s=>s.z===28&&s.rb&&s.rb.set==='despacho'),co=terr.some(s=>s.z===28&&s.rb&&s.rb.set==='cola'),A=rd(de?de.x0-u:co?-99:W+99),Z0=rd(de&&!co?de.x1-u:W+99); // la nave termina donde empieza la fachada del despacho
 if(A<W*2)av=max(av,.8);va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.4,dt*.4):av;uu=u;tt=t;
 let id=W+'x'+H,F0=H>W?H-rd(H*.2):H-rd(H*.25),d=F-F0,c=[0,1,2].map(n=>memo('ci'+n+id,()=>cielo(n))),a=clamp((va-.2)/.25,0,1),b=clamp((va-.5)/.22,0,1),dos=f=>{if(A>0)f(0,min(W,A));if(Z0<W)f(max(0,Z0),W)},ad=x=>x<A-9||x>Z0;
 let m=memo('mu',muro),q=memo('mq',maq),k=memo('co',colum),py=d>0?min(d,0):d;
 if(d>0)R(0,0,W,d+1,mix(paleta[0][0],paleta[2][0],rd(b*8)/8));
 if(b<1)capa(c[a<1?0:1],PW,u*.04,d,0,W);if(a>0&&a<1)alfa(a,()=>capa(c[1],PW,u*.04,d,0,W));if(b>0)alfa(b,()=>capa(c[2],PW,u*.04,d,0,W));
 if(d<0)R(0,H+d,W,-d,'#2e2458');
 if(A>0||Z0<W){let y=F-ALT;dos((i,j)=>capa(m,PW,u*.1,y,i,j));
 let no=rd(b*5);if(no)dos((i,j)=>R(i,0,j-i,H,NO+['00','10','1c','28','32','3c'][no]));
 let o=u*.22;dos((i,j)=>capa(q,P2,o,y,i,j));
// caramelos que viajan por las cintas y vapor de las pailas
 Q([[30,170,-62],[250,200,-92],[60,150,-196],[330,180,-226]],([x,w,yy])=>N(w/19-1,i=>{let X=(((x+(t*14+i*19)%(w-6)-o)%P2)+P2)%P2;if(ad(X)&&X<W&&F+yy>0){let e=DU[(i+x)%7];R(X,F+yy-4,4,4,os(e,.12));P(X+1,F+yy-4,cl(e,.5))}}));
 N(4,i=>{let X=(((i*140+50-o)%P2)+P2)%P2,n=(t*.22+i*.31)%1;if(ad(X+20))alfa((1-n)*n*3.6,()=>D(humo(i%2),X-16+sin(t+i)*4,F+14-n*66))});
 dos((i,j)=>capa(k,P3,u*.36,y,i,j));
 Q([A-16,Z0],x=>{if(x<W&&x>-20)T(0,H,10,y=>{R(x,y,18,10,LO);Z(x,y,18-(y%20?5:0),9,'#8c5a62','#a8787c')})});
 }
};
/* ---------- gente, michis y muebles de la fábrica (y = pie de cada cosa) ---------- */
const SK=['#f0c09a','#c88a5c','#8a5a40','#f8d4b0','#6a4434'],PE=[Kc,'#2e2030','#b86a3c','#e0b070','#c8b8b8'];
// o: p piel, pe pelo, la melena, ro rodete, c ropa, m delantal, f pollera, h gorro y ht tipo (0 cofia, 1 visera, 2 paja, 3 pañuelo), d lado, br manos, sit, z duerme, ni chico, an anteojos, bi bigote
const vec=(x,y,o={})=>{let d=o.d||1,p=SK[o.p||0],c=o.c||MO,n=o.ni?15:21,T=y-(o.sit?n-6:n),u=T+(o.ni?6:7),q=PE[o.pe||0],F=o.f||'#5a4a6c',C=o.sit?u+6:y-(o.ni?4:6);
 let mano=(m,k)=>{if(m){L(x+(k?2:-3),u+1,x+m[0],T+m[1],k?cl(c,.1):os(c,.25),2);R(x+m[0],T+m[1],2,2,p)}},B=o.br||[[-5,14],[4,14]];if(o.tr!==0)mano(B[0],0);
 if(o.sit){R(d>0?x-3:x-6,C,9,3,F);R(d>0?x+4:x-6,C+1,2,y-C-1,os(F));R(d>0?x+4:x-7,y-1,3,1,INK)}else if(o.f&&o.fa!==0){pg(F,x-4,C-3,x+4,C-3,x+5,y-2,x-5,y-2);R(x-2,y-2,1,2,p);R(x+1,y-2,1,2,p)}else{R(x-3,C,2,y-C,F);R(x+1,C,2,y-C,F);R(x-3,y-1,3,1,INK);R(x+1,y-1,3,1,INK)}
 R(x-4,u,8,C-u+1,c);R(x-4,u,1,C-u,cl(c,.25));R(x+3,u,1,C-u+1,os(c,.2));if(o.m){R(x-3,u+2,6,(o.sit?C:C+3)-u-1,o.m);R(x-2,u,1,2,o.m);R(x+1,u,1,2,o.m);R(x-3,u+5,6,1,os(o.m,.14))}
 if(o.la)R(d>0?x-5:x+1,T+2,4,7,q);EQ(x-4,T,8,p);R(x-3,T,6,2,q);R(d>0?x-4:x+2,T+1,2,4,q);if(o.ro)EQ(d>0?x-6:x+3,T-1,4,q);let e=d>0?1:-2;
 if(o.z){R(x+e-1,T+4,2,1,INK);R(x+e+2,T+4,2,1,INK)}else{P(x+e,T+4,INK);P(x+e+2,T+4,INK)}P(x+e-(d>0?1:-3),T+5,'#e88a80');if(o.an){R(x+e-1,T+3,5,1,PL);P(x+e+1,T+4,'#d8f4f0');P(x+e+3,T+4,'#d8f4f0')}if(o.bi)R(x+e,T+5,4,1,q);
 if(o.h){let h=o.h;if(o.ht===1){EB(x-4,T-2,8,5,h);R(d>0?x:x-7,T+1,7,1,os(h,.25))}else if(o.ht===2){EB(x-4,T-3,8,6,h);R(x-7,T,14,2,h);R(x-4,T-1,8,1,FR)}else if(o.ht===3){EB(x-4,T-1,8,5,h);R(d>0?x-6:x+4,T+2,2,2,h);P(x-1,T,CR);P(x+2,T,CR)}else{EB(x-5,T-4,10,6,h);R(x-4,T+1,8,1,os(h,.16));P(x-3,T-3,BL)}}
 mano(B[1],1)};
const GT=['#dc9858','#5c5470','#ecdcc4','#a89ca8','#8a6250'];
// michi: 16 sentado
const michi=(x,y,o={})=>{let c=GT[o.c||0],l=cl(c,.5),s=os(c,.3),T=y-(o.pie?20:16);tl(s,2,x+4,y-2,x+8,y-3,x+9,y-8);if(o.pie){Q([-4,1],a=>{R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,l)});R(x-4,T+9,8,8,o.m||c)}else{EB(x-6,y-9,12,9,o.m||c);R(x-4,y-1,3,1,l);R(x+1,y-1,3,1,l)}if(!o.m)EB(x-2,T+9,5,6,l);
 pg(c,x-6,T+5,x-6,T-3,x-1,T+1);pg(c,x+1,T+1,x+6,T-3,x+6,T+5);P(x-5,T,'#e89a98');P(x+4,T,'#e89a98');EB(x-6,T,12,10,c);R(x-1,T,1,2,s);R(x+1,T,1,2,s);EB(x-3,T+5,6,4,l);Q([-4,2],a=>{if(o.z)R(x+a,T+4,2,1,INK);else R(x+a+(a>0?1:0),T+3,1,2,INK)});R(x-1,T+5,2,1,FR);if(o.h){EB(x-3,T-3,6,5,o.h);R(x-4,T+1,8,1,os(o.h,.2))}
 (o.br||[]).forEach((m,i)=>{L(x+(i?3:-4),T+10,x+m[0],T+m[1],o.m||c,2);R(x+m[0],T+m[1],2,2,l)})};
const dorm=(x,y,k=0)=>{let c=GT[k],s=os(c,.3);EB(x-8,y-7,17,8,c);R(x,y-7,1,3,s);R(x+3,y-7,1,3,s);tl(s,2,x+7,y-2,x+2,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-5,y-4,2,1,INK);P(x-6,y-2,FR)};
// golosinas de tamaño real: k 0 envuelto, 1 bolita, 2 chupetín, 3 gomita
const dulce=(x,y,c,k=0)=>{if(k===0){R(x-1,y-3,3,3,c);P(x-1,y-3,cl(c,.6));R(x-3,y-3,1,3,c);P(x-2,y-2,c);P(x+2,y-2,c);R(x+3,y-3,1,3,c)}else if(k===1){EB(x-1,y-3,3,3,c);P(x-1,y-3,cl(c,.7))}else if(k===2){R(x,y-4,1,4,CR);EQ(x-2,y-8,5,c);P(x-1,y-7,cl(c,.6));P(x+1,y-5,CR)}else{Z(x-1,y-3,4,3,c,cl(c,.45))}};
const monton=(x,y,w,h,s=0,k)=>{N(w*h/7,i=>{let a=hs(i,s)*2-1,b=hs(i,s+1)*(1-a*a),q=DU[fl(hs(i,s+2)*7)];dulce(x+a*w/2,y-b*h,q,k??(i%3?1:0))})};
const cart=(s,x,y,c=FO,f=CR,k=1)=>{let w=tw(s,k)+10,h=5*k+6,a=rd(x-w/2);Z(a-2,y-2,w+4,h+4,CB,CL);Z(a,y,w,h,c,cl(c,.2));txt(s,x,y+3,f,k,.5);Q([a+1,a+w-2],q=>P(q,y+h/2,CL))};
const lamp=(x,y,l=0)=>{R(x,y-l,1,l,PL);pg(MO,x-8,y+6,x-3,y,x+4,y,x+9,y+6);pg(ME,x-8,y+6,x-3,y,x-1,y,x-5,y+6);R(x-6,y+6,13,2,Kb);halo(x,y+8,17)};
// columna de hierro
const col=(x,y1,y0=-134)=>{R(x,y0,10,y1-y0,PM);R(x,y0,2,y1-y0,PC);R(x+8,y0,2,y1-y0,PL);Q([y0,y1-7,(y0+y1)/2],y=>{Z(x-2,y,14,6,PM,PC);R(x-1,y+6,12,1,PL);P(x+1,y+3,CL);P(x+8,y+3,CL)})};
const viga=w=>{Z(0,-142,w,9,PM,PC);R(0,-134,w,1,PL);T(4,w,8,x=>P(x,-138,x%3?PC:CL));R(0,-150,w,8,LO);T(0,w,11,x=>R(x,-149,10,3,'#a8686a'));T(5,w,11,x=>R(x-11,-145,10,2,'#9a5c60'))};
const cierra=(w,b)=>{viga(w);col(0,0);col(w-10,b)};
const velo=(w,y,k='0c',c=VA)=>con('source-atop',()=>{N(4,i=>R(-24,y-58+i*13,w+48,58-i*13,c+k))}); // aire detrás de lo que se juega
// la hora del día sobre las paredes
const sil=(id,e,c)=>memo('si'+id+c,()=>draw(e.w,330,()=>{g.translate(0,180);e.fondo(e.w);N(e.w,x=>R(x,-perfilE(e,x+.5),1,320,c));con('source-atop',()=>R(0,-180,e.w,330,c))}));
const tinte=(id,e,fa=[])=>{let s=clamp((va-.2)/.25,0,1)*(1-clamp((va-.6)/.2,0,1)),n=clamp((va-.6)/.2,0,1),S1=sil(id,e,'#ff7a40'),S2=sil(id,e,'#2c1a60'),h=memo('ha',()=>draw(60,60,()=>halo(30,30,29,K4)));alfa(rd(s*8)/8*.13,()=>D(S1,0,-180));alfa(rd(n*8)/8*.27,()=>D(S2,0,-180));if(n>0)Q(fa,([x,y])=>D(h,x-30,y-30))};
DUL.tinte=tinte;
// piso de la fábrica
const suelo=(w,h,c,c2,s=1)=>{ladr(0,12,w,h-12,'#8c5254',s,.1);T(40,h,2,y=>R(0,y,w,2,NO+['0c','18','26','34','42','50'][min(5,fl((y-40)/18))]));R(0,0,w,1,BL);R(0,1,w,2,CR);for(let x=0,i=0;x<w;x+=12,i++){Z(x,3,12,7,i%2?c:c2,cl(i%2?c:c2,.25))}R(0,10,w,1,CB);R(0,11,w,2,PL)};
const nicho=(x,y,w,h,f)=>{EB(x-4,y-4,w+8,h,LD);R(x-4,y+h*.4,w+8,h*.6+4,LD);N(w/6,i=>{let a=PI-i*PI/(w/6-1);R(x+w/2+cos(a)*(w/2+2)-1,y+h/2-4-sin(a)*(h/2),1,3,LO)});EB(x,y,w,h,Kd);R(x,y+h*.4,w,h*.6,Kd);f(x+w/2,y+h);Z(x-5,y+h,w+10,4,CB,CL)};
// cinta: el piso deja una ranura y por ahí corren las flechas
const cintaP=(x,w,k)=>{let c=k>1?ME:RS;Z(x-6,0,w+12,19,PL,BL);R(x-6,1,w+12,2,c);g.clearRect(x,4,w,8);T(2,w-4,11,a=>{EQ(x+a,13,6,CB);P(x+a+2,15,PL);P(x+a+1,14,CL)});Q([x-6,x+w],a=>{Z(a,3,6,14,CB,CL);P(a+2,7,PL);P(a+2,12,PL)});T(x+14,x+w,46,a=>{R(a,19,5,20,PM);R(a,19,1,20,PC)})};
const cintaV=(x,w,k,y)=>{let a=k>1;R(x,y+4,w,8,a?'#1f5650':'#7c1f48');let f=memo('fl'+a,()=>draw(9,8,()=>{let c=a?'#a8ffe0':'#ff9cc0';N(4,i=>{let q=a?i+1:7-i;R(q,i,3,1,c);R(q,7-i,3,1,c)})})),v=((t*(a?52:-24))%14+14)%14;T(x+v,x+w-8,14,q=>D(f,q,y+4))};
const caja=(x,y,w,h,c,m=CR)=>{R(x,y-h,w,h,c);R(x,y-h,w,2,cl(c,.3));R(x+w-2,y-h,2,h,os(c,.2));R(x+w/2-1,y-h,2,h,m);pg(m,x+w/2,y-h,x+w/2-4,y-h-3,x+w/2-4,y-h);pg(m,x+w/2,y-h,x+w/2+4,y-h-3,x+w/2+4,y-h)};
const ind=(e,x)=>-rd(perfilE(e,x));

/* envoltura: la rueda grande de envolver. De los rollos bajan las cintas de papel, la rueda las junta y salen los caramelos vestidos */
const RO=[[108,FR],[146,AM],[184,ME],[250,K1],[288,VI],[326,RS]];
const rueda=k=>memo('rue'+k,()=>draw(71,71,()=>{let m=35,a0=k*PI/30;EQ(1,1,69,CO);EQ(2,2,66,CB);EQ(5,5,60,CL);EQ(6,6,60,'#c87c44');EQ(16,16,39,CO);EQ(17,17,37,'#6a3c40');
 N(10,i=>{let a=a0+i*PI/5,x=m+cos(a)*26,y=m+sin(a)*26;EQ(x-6,y-6,12,CO);EQ(x-5,y-5,10,CR);let c=DU[[0,2,1,5,4][i%5]];EQ(x-3,y-3,6,c);P(x-1,y-2,BL);L(x-5,y+1,x-4,y-2,c);L(x+4,y+1,x+4,y-2,c)});
 N(5,i=>{let a=a0+i*PI*.4;L(m+cos(a)*4-1,m+sin(a)*4-1,m+cos(a)*18-1,m+sin(a)*18-1,CB,3)});EQ(28,28,15,CO);EQ(29,29,12,CL);EQ(32,32,6,FR);P(33,33,BL)}));
const E1={w:400,perfil:[[30,16,32,4]],cintas:[[150,120,.65]],
fondo(w){let b=-16,y0=x=>ind(E1,x);
 ladr(0,-134,w,160,'#d8a890',5,.06);N(w,x=>{let y=y0(x+.5);R(x,y-28,1,29,x%10<1?'#8c3c5c':Ke);R(x,y-28,1,2,'#e8b8a8');R(x,y-26,1,1,'#7c2f50');if(x%10===5){R(x-1,y-16,3,3,'#c87088')}});
// ventanal esmerilado
 EB(136,-128,156,120,'#b87868');R(136,-68,156,24,'#b87868');EB(141,-123,146,110,'#fbe6bc');R(141,-68,146,24,'#fbe6bc');EB(160,-112,108,90,'#fff4d8');R(160,-68,108,24,'#fff4d8');Q([165,190,213,236,261],x=>R(x,-68-55*rz(1-((x-214)/73)**2),2,24+55*rz(1-((x-214)/73)**2),Kf));Q([[-96,1],[-70,1]],([y,q])=>R(142+(y<-90?12:0),y,144-(y<-90?24:0),2,Kf));R(134,-45,160,4,'#e8c0a8');R(134,-41,160,2,LO);
// eje con los rollos de papel y las cintas que bajan
 Z(88,-125,262,4,PM,PC);Q([92,216,344],x=>R(x,-134,4,14,PM));
 let G=[[150,-92],[166,-98],[184,-102],[244,-102],[262,-98],[278,-92]];Q(G,([a,q])=>R(a-1,-121,2,q+121,PM));RO.forEach(([x,c],i)=>{let [a,q]=G[i],s=i<3?1:-1,l=os(c,.05);tl(l,4,x+s*9,-122,a-s*10,q+6,a,q);tl(l,4,a,q,214-s*(28-i%3*8),-92+(i<3?3-i:i-3)*-1);tl(cl(c,.45),1,x+s*9,-122,a-s*10,q+6,a,q)});
 Q(RO,([x,c])=>{EB(x-9,-135,24,24,os(c,.32));EQ(x-12,-135,24,c);EQ(x-9,-132,18,cl(c,.35));EQ(x-7,-130,14,c);EQ(x-4,-127,8,CR);EQ(x-2,-125,4,PL)});Q(G,([a,q])=>{EQ(a-4,q-4,8,PL);EQ(a-3,q-3,6,CB);P(a-1,q-2,CL)});

 pg(PM,176,b,184,b,210,-78,204,-78);pg(PM,252,b,244,b,218,-78,224,-78);pg(PC,176,b,178,b,206,-78,204,-78);Z(170,b-5,88,5,PM,PC);R(168,b-20,18,15,MO);R(168,b-20,18,2,ME);EQ(172,b-16,8,CR);L(176,b-12,178,b-14,FR);N(3,i=>R(182,b-16+i*4,2,2,[FR,AM,ME][i]));
 tl(CB,5,190,-78,172,-88,150,-60,150,b-34);tl(CL,1,188,-80,171,-90,148,-61);pg(CB,136,b-50,164,b-50,156,b-34,144,b-34);R(134,b-52,32,3,CL);monton(150,b-52,22,8,3,1);
// mesa de empaque
 vec(284,b,{c:'#5c8c94',m:CR,h:CR,p:1,br:[[-7,9],[6,10]]});vec(326,b,{c:Kg,m:CR,h:AM,ht:3,p:3,pe:2,d:-1,br:[[-7,10],[5,10]]});michi(306,b,{c:2,pie:1,m:Kh,h:Kh});
 Z(250,b-13,100,3,PC,CL);R(250,b-10,100,4,PM);T(253,348,8,x=>EQ(x,b-10,4,CB));Q([256,342],x=>R(x,b-6,3,6,PM));
// un oficial enredado en su propio rollo y el michi que lo desenreda
 {let x=212;R(x-14,b,30,1,PM);vec(x,b,{c:'#6a9c94',p:0,pe:2,bi:1,br:[[-9,4],[8,3]]});N(6,i=>L(x-6,b-13+i*2+(i%2),x+5,b-14+i*2,i%2?FR:'#f07a98',1));tl(FR,2,x+5,b-12,x+9,b-20,x+3,b-24,x+4,b-32);tl(FR,2,x-5,b-4,x+8,b-2,x+15,b-5);}
 Q([[376,0,MO,CR],[378,-11,FR,AM],[375,-22,'#e8b060',FR],[361,0,'#e89a58',FO]],([x,y,c,q])=>caja(x-0,b+y,13,11,os(c,.1),q));michi(234,b,{c:0,br:[[-4,13],[-9,11]]});
 Q([-72,-50],y=>{R(306,y,76,2,'#7c4458');N(6,i=>{let x=308+i*12,c=DU[(i*2+(y<-60?1:4))%7];R(x,y-13,10,13,'#f4e4d4');monton(x+5,y,8,10,i,1);R(x,y-13,10,2,os(c,.1));R(x+1,y-11,1,10,BL)})});

 cart(W3('ENVOLTURA','WRAPPING','EMBRULHO'),52,-112);
 N(2,k=>{R(18,-68+k*22,58,2,'#7c4458');N(8,i=>{let c=DU[(i*3+k)%7];R(20+i*7,-68+k*22-12-(i%3)*2,5,12+(i%3)*2,os(c,.14));R(20+i*7,-68+k*22-12-(i%3)*2,5,2,cl(c,.4));R(20+i*7+4,-66+k*22-12-(i%3)*2,1,10+(i%3)*2,os(c,.35))})});
 R(88,-96,36,30,LO);R(90,-94,32,26,CR);N(6,i=>{dulce(97+i%3*9,-85+fl(i/3)*11,DU[i],0);R(94+i%3*9,-83+fl(i/3)*11,7,1,'#c8a890')});
 vec(20,0,{c:'#b8607c',f:'#6a4a78',h:CR,pe:1,br:[[-4,12],[9,8]],m:RS});R(29,-15,1,14,PL);R(25,-15,10,2,CL);EQ(27,-22,6,ME);pg(ME,24,-23,27,-19,24,-16);pg(ME,36,-23,33,-19,36,-16);
 lamp(80,-104,30);lamp(346,-104,30);velo(w,b);cierra(w,b)},
piso(w,h){suelo(w,h,'#c87088','#f0c8c0',2);cintaP(150,120,.65);
// el depósito de papel
 Q([[68,44,6,1],[176,52,8,2],[300,38,7,3],[68,98,8,4],[250,104,8,5]],([x,y,n,s])=>nicho(x,y,n*11+6,34,(X,Y)=>{N(3,j=>N(n-j,i=>{let a=X-n*5.5+i*11+j*5.5,c=DU[fl(hs(i+j*9,s)*7)];EQ(a,Y-11-j*9,11,os(c,.3));EQ(a+1,Y-10-j*9,9,c);EQ(a+3,Y-8-j*9,5,CR);P(a+5,Y-6-j*9,PL)}));if(s===2)dorm(X+20,Y-20,1);if(s===3){R(X+28,Y-18,8,18,Kd);vec(X+30,Y,{ni:1,c:FR,d:-1,p:2,pe:1,h:ME,ht:1,br:[[-6,8],[5,6]]})}}));
 Z(0,24,w,4,CB,CL);Q([40,120,220,330],x=>R(x,22,4,8,CO))},
vivo(w,t){let b=-16;tinte('en',E1,[[80,-96],[346,-96]]);D(rueda(fl(t*12)%12),214-35,b-61-35);
 RO.forEach(([x,c],i)=>{let a=t*2+i;EQ(x-1+cos(a)*5,-124+sin(a)*5,3,os(c,.4))});
 N(8,i=>{let x=250+(t*11+i*12)%96;DW('dc'+i%7,8,4,()=>dulce(3,3,DU[i%7],0),x-3,b-16)});
 let n=fl(t*3)%2;DW('cin'+n,14,12,()=>tl(FR,2,12,n?4:7,7,n?9:3,2,n?5:8),222,b-11);cintaV(150,120,.65,b)},
piezas:[{x:74,f:()=>S(62,56,()=>{ // las bobinas de papel
 let bo=(x,y,d,c,k)=>{EQ(x,y,d,os(c,.35));EQ(x,y,d-1,c);T(3,d/2-5,3,i=>{EQ(x+i,y+i,d-i*2,cl(c,.45));EQ(x+i+1,y+i+1,d-i*2-2,c)});let m=d/2;EQ(x+m-5,y+m-5,10,CR);EQ(x+m-2,y+m-2,4,INK);if(k)tl(cl(c,.45),2,x+d-2,y+m,x+d+2,y+d-3,x+d+5,y+d-1)};
 bo(2,31,25,'#ff4a78',1);bo(33,31,25,'#20b89c');bo(27,7,21,'#ffb428');pg(CB,28,56,31,50,34,56);pg(CB,0,56,2,51,6,56);pg(CB,56,56,60,51,62,56);Q([[0,28,62],[20,3,36]],([x,y,w])=>{Z(x,y,w,4,'#e8904a',CR);R(x,y+3,w,1,CO)})}),pl:[[0,62,28],[20,56,53]]}],
obst:[
 {b:'cp',x:290,hb:[13,12],f:i=>memo('sel'+i,()=>S(20,i?119:15,()=>{ // el sello de lacre
 let y=i?105:1;if(i){T(0,105,3,j=>{R(8,j,4,3,j%2?AM:'#fff0a8');R(11,j,1,3,CB)});R(5,y-3,10,3,AM)}else R(5,0,10,2,AM);Z(0,y,20,5,'#3ec8a8','#c8fff0');R(3,y+5,14,4,CB);Z(1,y+9,18,5,Ki,'#ff9cb4');Q([7,10],x=>EQ(x,y+1,3,Ki));pg(Ki,7,y+3,13,y+3,10,y+6);T(2,18,4,x=>R(x,y+12,2,2,AM))}))},
 {b:'rl',x:352,v:34,n:8,fps:10,f:i=>memo('rol',()=>giro(7,(u,v,r)=>r<5?PL:r<11?CR:abs(u)<1&&v>0?BL:(fl(rz(r)*.9+(Math.atan2(v,u)+PI)/PI)%2)?'#38c8f0':'#1878b8'))[i]},
 {b:'fl',x:236,v:56,n:2,fps:8,y:[7,9],amp:1,f:i=>S(18,13,()=>{ // un papel que se escapó
 let a=i?1:6;pg('#ff5a8c',9,7,1,a,0,a+6,8,9);pg('#ffb0c8',9,7,3,a+1,2,a+3);pg(AM,9,7,17,a,18,a+6,10,9);pg('#fff4b0',9,7,15,a+1,16,a+3);EB(6,5,6,6,'#8a5cf0');P(7,6,BL);R(8,9,2,1,CR)})}
]};
DUL.esc.envoltura=E1;

/* algodon: la hilandería de algodón de azúcar. La paila gira, la nube se junta contra la bóveda y los tornos la hilan en carretes */
const NU=['#e88aa8','#f4a8bc','#fac4d0','#ffe0e4'];
const nube=(l,s=0)=>{NU.forEach((c,k)=>{Q(l,([x,y,r])=>{let q=r*(1-k*.2);EB(x-q-k*r*.13,y-q*.72-k*r*.16,q*2,q*1.45,c)})});Q(l,([x,y,r])=>N(r*1.1,i=>{let a=hs(i,x+s)*6.28,m=r*rz(hs(i,y))*.9;R(x+cos(a)*m,y+sin(a)*m*.7,3+hs(i,3)*4,1,sin(a)<0?BL+'90':NU[0]+'b0')}))};
const torno=k=>memo('tor'+k,()=>draw(37,37,()=>{EQ(0,0,37,CO);EQ(1,1,34,CB);con('destination-out',()=>EQ(5,5,27,K5));N(8,i=>{let a=(i+k/4)*PI/4;L(18+cos(a)*4,18+sin(a)*4,18+cos(a)*15,18+sin(a)*15,i%4?CB:CL,1)});EQ(13,13,11,CO);EQ(15,15,7,CL)}));
const carrete=(x,y,c)=>{Z(x-6,y-3,12,3,CO,CL);Z(x-6,y-18,12,2,CB,CL);EB(x-6,y-17,12,15,c);R(x-5,y-13,10,7,c);N(5,i=>R(x-5,y-15+i*2.6,10,1,i%2?cl(c,.5):os(c,.14)));R(x-1,y-21,2,3,CO)};
const E2={w:424,perfil:[[128,-20,42,4]],sopla:[[322,42,66]],
fondo(w){let y0=x=>ind(E2,x),b=20;
// bóveda encalada con nervios de ladrillo y tragaluces por donde baja el sol
 R(0,-134,w,160,'#e8ccc0');N(210,i=>{let x=hs(i,1)*w,y=-130+hs(i,2)*146;R(x,y,7+hs(i,3)*8,3,i%2?'#eed8cc':'#dfbdb2')});
 Q([[8,138],[138,270],[270,414]],([x0,x1])=>{let m=(x0+x1)/2,r=(x1-x0)/2,l=[];N(17,i=>{let a=PI-i*PI/16;l.push([m+cos(a)*r,-86-sin(a)*46])});PG([[x0,-134],...l,[x1,-134]],'#c89a90');N(16,i=>N(2,k=>{let [a,c]=l[i],[p,q]=l[i+1];L(a+(p-a)*k/2,c+(q-c)*k/2,a+(p-a)*(k+.7)/2,c+(q-c)*(k+.7)/2,k?LD:'#a86064',4)}));
 EB(m-15,-128,30,24,'#a86064');EB(m-12,-126,24,20,'#fff0d0');R(m-1,-126,2,20,Kf);R(m-12,-117,24,1,Kf);pg('#fff8e01c',m-12,-116,m+12,-116,m+34,b,m-24,b)});
 Q([138,270],x=>{R(x-5,-86,10,90+y0(x),'#c08478');R(x-5,-86,2,90+y0(x),'#e4b4a4');R(x+3,-86,2,90+y0(x),'#8c5054');R(x-8,-88,16,5,'#e8c0b0');R(x-8,-83,16,1,LO)});
 N(w,x=>{let y=y0(x+.5);Z(x,y-20,1,21,x%16<8?'#7ab0a4':'#8cc0b0','#d8f0e0');R(x,y-1,1,2,'#4c7c7c')});
// la nube: sale de la paila
 nube([[204,-22,17],[196,-42,14],[212,-54,17],[190,-56,14],[214,-36,13],[210,-66,18],[196,-70,20],[222,-78,22],[176,-92,24],[204,-104,27],[236,-100,25],[260,-92,18],[156,-100,16]],4);
 R(140,-122,276,2,PM);Q([[300,0],[336,1],[368,2]],([x,k])=>{R(x,-120,1,14,PM);tl(CB,1,x-3,-107,x,-104,x+3,-107);nube([[x-6,-96+k%2*4,8],[x+5,-98+k%2*4,9],[x,-88+k%2*4,8]],k)});
// la paila giratoria de cobre con su horno chico
 pg(CO,160,-6,248,-6,234,16,174,16);pg(CB,160,-6,222,-6,212,16,174,16);pg(CL,164,-4,170,-4,180,14,177,14);Z(172,14,64,6,PM,PC);N(6,i=>R(176+i*10,16,5,4,i%2?'#ff9a4a':AM));T(168,242,8,x=>P(x,-1,CL));R(238,2,16,4,PM);EQ(250,-3,13,CR);L(256,4,259,0,FR);
 EB(154,-14,100,16,CO);EB(155,-14,98,14,CL);EB(159,-12,90,10,'#7a4038');
// los que juntan
 vec(278,b,{c:'#5c9c98',f:'#7a5474',m:CR,h:CR,d:-1,p:1,br:[[-9,3],[-5,8]]});tl(LO,2,285,18,262,-24);R(256,-27,12,2,LO);N(4,i=>R(256+i*3.4,-31,1,5,LO));
 {let x=150;N(3,i=>R(x-14+i,b-6-i*0,1,6,LO));Z(x-16,b-9,20,9,'#a86450',CB);R(x-16,b-5,20,1,LO);vec(x-6,b-9,{c:Kj,p:2,h:FR,ht:3,m:CR,br:[[5,10],[11,7]]});L(x+7,b-23,x+14,b-26,LO,1);EB(x+12,b-30,9,5,PC);EB(x+13,b-31,7,3,BL)}
 michi(302,b,{c:1,pie:1,m:Kg,br:[[-7,12],[6,8]]});nube([[302,b-9,5],[299,b-8,3],[305,b-8,3]],8);R(307,b-14,8,10,CB);R(308,b-13,6,8,'#d8f0f0');
 Q([374,403],x=>R(x,b-9,3,9,MO));vec(390,b,{c:Kh,p:4,pe:1,ro:1,an:1,m:RS,d:-1,br:[[-7,9],[5,10]]});Z(372,b-12,36,3,MO,ME);Q([[378,RS],[402,ME]],([x,c])=>{EQ(x-4,b-20,9,c),R(x,b-22,1,10,CR)});

 Q([[24,RS],[44,'#a8dcc8'],[64,'#f0d080'],[84,'#b8a8dc'],[104,RS],[122,'#a8dcc8']],([x,c])=>carrete(x,-62,os(c,.05)));Z(14,-62,120,3,'#8c5058',CL);Q([20,70,126],x=>pg('#8c5058',x,-59,x+4,-59,x,-53));
 cart(W3('ALGODÓN','COTTON CANDY','ALGODÃO'),72,-98);
 vec(24,0,{c:'#d08858',f:Ke,h:CR,p:3,pe:3,la:1,sit:1,br:[[7,9],[10,11]]});R(17,-9,14,2,LO);R(18,-7,2,7,LO);R(28,-7,2,7,LO);
 Q([48],x=>{pg(PM,x-1,-19,x+2,-19,x+12,0,x+8,0);pg(PM,x+2,-19,x-1,-19,x-10,0,x-6,0)});tl(NU[1],1,34,-8,48,-36);tl(NU[2],1,48,-36,64,-53,80,-60);
 dorm(116,-65,2);tl(NU[2],1,150,-92,100,-52,52,-32);tl(NU[1],1,146,-96,98,-55,46,-36);lamp(392,-70,51);velo(w,8);cierra(w,b)},
piso(w,h){suelo(w,h,'#6aa89c','#f0d8d0',7);
// la rejilla del aire caliente y el fuelle que la alimenta
 g.save();g.translate(-24,0);g.clearRect(346,3,42,8);R(342,0,50,3,'#ffe0e8');T(346,388,6,x=>R(x,2,3,9,CB));R(340,2,6,14,CB);R(388,2,6,14,CB);R(342,11,50,4,CO);
 R(350,15,34,30,CO);R(350,15,5,30,CL);R(355,15,18,30,CB);Q([20,38],y=>R(348,y,38,3,CL));EB(340,42,54,44,CO);EB(342,43,46,40,CB);EB(352,50,30,28,PL);N(6,i=>{let a=i*PI/3+.3;pg(ME,367,64,367+cos(a)*12,64+sin(a)*12,367+cos(a+.5)*12,64+sin(a+.5)*12)});EQ(363,60,8,CL);R(340,84,54,4,PL);g.restore();
 R(232,58,86,9,CO);R(232,58,86,3,CL);R(232,61,86,3,CB);T(250,316,26,x=>R(x,56,4,13,CO));
 nicho(178,34,60,56,(X,Y)=>{R(X-22,Y-34,44,34,'#a85a50');N(6,j=>N(5,i=>R(X-21+i*9-(j%2)*3,Y-33+j*6,7,4,'#c07060')));R(X-12,Y-24,24,17,PL);EB(X-9,Y-18,18,14,'#e8683c');EB(X-6,Y-14,12,10,AM);vec(X+22,Y,{c:MO,p:2,d:-1,h:FR,ht:1,bi:1,br:[[-8,9],[-6,12]]})});
// bolsas de azúcar en la cueva fresca
 nicho(18,38,92,36,(X,Y)=>{N(3,j=>N(6-j,i=>{let x=X-42+i*14+j*7,y=Y-j*9;EB(x,y-11,15,11,'#d8c0a8');EB(x+1,y-11,12,8,CR);R(x+4,y-6,6,2,[FR,ME,CB][(i+j)%3])}));michi(X+36,Y,{c:4,z:1})});
 Q([0,1,3,4,5,6],i=>nicho(12+i*58,104,40,30,(X,Y)=>carrete(X-8+i%2*4,Y,os(DU[i],.1))))},
vivo(w,t){let b=20;tinte('al',E2,[[80,-90],[392,-62]]);
 DM('tn'+fl(t*8)%4,()=>torno(fl(t*8)%4),30,-37);
// hilos que giran en la paila
 let k=fl(t*10)%6;DW('pa'+k,92,14,()=>{N(26,i=>{let a=i*.55+k*PI/3,q=1-i/34;P(46+cos(a)*42*q,6+sin(a)*4.4*q,i%3?NU[2]:BL);P(47+cos(a)*42*q,6+sin(a)*4.4*q,i%3?NU[1]:BL)});N(5,i=>{let a=i*1.25+k*PI/3;L(46+cos(a)*40,6+sin(a)*4,46+cos(a+.8)*14,5+sin(a+.8)*2,NU[i%4])})},158,-13);
 N(7,i=>{let n=(t*.5+i/7)%1;P(204+sin(i*2.4+t)*18*(1-n*.4),-14-n*30,NU[i%4])});
// la columna de aire
 let f=memo('air',()=>draw(42,66,()=>{N(4,i=>R(i*4,0,42-i*8,66,'#fff4f012'));N(4,i=>R(0,i*8,42,66-i*8,'#ffd8e010'))}));D(f,322,b-66);
 N(9,i=>{let n=(t*(.7+hs(i,5)*.3)+hs(i,6))%1,x=327+hs(i,7)*30+sin(t*4+i)*3;alfa(rd((1-n)*5)/4,()=>DW('cop'+i%3,9,8,()=>{EB(0,2,6,5,NU[1]);EB(3,0,6,6,NU[2]);EB(2,2,5,4,BL)},x-4,b-6-n*62))});N(4,i=>{let n=(t*1.4+i/4)%1;R(326+i*10,b-n*60-6,1,7,BL+'a0')});
 N(4,i=>{let n=fl(t*6+i)%3;R(324+i*10,b+3,6,7,[K3,'#ff8a50',K2][n])})},
piezas:[{x:66,f:()=>S(54,32,()=>{ // fardo de copos atado
 Z(1,29,52,3,'#4a8ad0','#a0d4ff');Q([5,17,29,41],x=>N(3,i=>L(x+(i%2?8:0),20+i*3,x+(i%2?0:8),23+i*3,'#d8e4ff',2)));N(5,i=>EB(-1+i*11,6,12,15,i%2?'#ff6aa4':'#ff4a90'));N(5,i=>EB(1+i*10,7,9,7,'#ff9ac4'));Z(0,4,54,5,'#ff9ac4',CR);R(0,5,54,1,'#ffd8e8');Q([12,38],x=>{R(x,4,4,17,'#3a7ae0');R(x,4,1,17,'#a0d4ff')});pg(AM,14,4,8,-1,8,5);pg(AM,14,4,20,-1,20,5);R(0,19,54,2,'#c02a68')}),pl:[[0,54,28,'b']]}],
obst:[
 {b:'rl',x:188,v:32,n:8,fps:9,f:i=>memo('car',()=>giro(7,(u,v,r)=>r<4?PL:r<9?AM:r>40?'#a83a68':(u*2+v*7+60)%5===0?BL:v>3&&abs(u)<2?'#fff0a0':r>24?'#ff5a94':'#ff8ab8'))[i]},
 {b:'hg',x:262,y:[7,7],f:()=>S(20,135,()=>{ // un copo que baja en su gancho
 R(9,0,1,109,AM);g.translate(0,89);R(9,6,2,14,AM);tl(AM,2,10,19,14,22,10,26,6,23);Q([['#e8508a',0],['#ff8ab8',1],['#ffc0d8',3]],([c,k])=>{EB(k,28,13-k,14-k,c);EB(8,26,12-k,14-k,c);EB(4+k/2,34,13-k,12-k,c)});EB(5,29,5,4,BL);R(8,25,6,4,'#4a8ad0')})},
 {b:'hp',x:388,v:24,bh:15,per:.85,n:2,fps:4,f:i=>S(19,17,()=>{ // la ardilla que se lleva su copo celeste
 let c='#ff7a1c',y=i?0:1;EB(10,y+1,9,12,Kk);EB(12,y-1,7,7,c);EB(12,y+4,4,7,K3);EB(5,y+6,10,9,c);EB(6,y+9,5,6,'#ffe0b0');EB(2,y+2,9,8,c);R(4,y,2,3,c);R(8,y,2,3,Kk);R(4,y+5,2,2,INK);P(4,y+5,BL);P(2,y+7,INK);R(1,y+8,1,8-y,CR);EB(-1,y+4,5,6,'#58c8ff');P(0,y+5,BL);R(i?5:7,15,4,2,Kk);R(i?12:10,15,4,2,Kk)})}
]};
DUL.esc.algodon=E2;

/* sabores: el laboratorio. Un órgano de vidrio donde cada tubo es un gusto, el alambique, y en el balcón los catadores, dormidos de tanto probar */
const TB=[[0,34,FR],[1,46,K1],[2,58,AM],[3,70,'#a8d860'],[4,80,ME],[5,86,'#68b8e0'],[6,80,VI],[7,70,'#c878c8'],[8,58,RS],[9,46,'#e8a060'],[10,34,'#a86848']];
const fruta=(x,y,k)=>{if(k===0){EB(x-3,y-6,7,7,FR);R(x-2,y-7,5,1,Kl);P(x-1,y-4,AM);P(x+1,y-3,AM);P(x-1,y-2,AM)}else if(k===1){EB(x-4,y-5,8,5,AM);P(x-2,y-4,BL);P(x+3,y-3,'#c89a30')}else if(k===2){pg('#58b888',x,y,x-4,y-4,x,y-8,x+4,y-4);L(x,y,x,y-7,'#d0ffe0')}else if(k===3){Q([[-4,-7],[-1,-7],[2,-7],[-3,-5],[1,-5],[-1,-3]],([a,b])=>{EQ(x+a,y+b,3,VI);P(x+a,y+b+(b<-5?1:0),cl(VI,.5))});R(x-1,y-8,3,1,Kl)}else{EQ(x-3,y-6,6,K1);P(x,y-7,Kl);P(x-1,y-5,CR)}};
const E3={w:420,perfil:[[196,16,32,4]],
fondo(w){let y0=x=>ind(E3,x),b=-16;
 R(0,-134,w,152,'#8cbcac');N(19,j=>N(w/8,i=>{let v=hs(i,j+40);R(i*8,-134+j*8,min(7,w-i*8),7,v>.86?'#a8d0bc':v<.12?'#7cac9e':'#94c4b2');if(v>.95)R(i*8+2,-134+j*8+2,3,3,'#e8d0b0')}));
 N(w,x=>{let y=y0(x+.5);R(x,y-22,1,23,x%24<1?'#38645e':'#4c8078');R(x,y-22,1,2,'#d8c4a0');if(x%24===12)R(x,y-14,1,8,'#5c9488')});
// el órgano de los gustos
 {let X=20;R(X-6,-34,112,34,CO);R(X-6,-34,112,2,CL);R(X-2,-30,104,28,'#7a3c34');N(4,i=>{Z(X+2+i*26,-27,20,22,'#8c4a3c',CB);dulce(X+12+i*26,-14,DU[i+1],2)});
 Q(TB,([i,h,c])=>{let x=X+1+i*9;R(x-1,-34-h,9,h,'#5c8c88');R(x,-34-h,7,h,'#c8e8dc');Z(x,-34-h*.82,7,h*.82,c,cl(c,.6));R(x+1,-32-h,1,h-4,BL);R(x+5,-34-h*.8,2,h*.8,os(c,.22));N(4,k=>P(x+3+k%2,-40-hs(i,k)*h*.6,cl(c,.6)));Z(x-1,-36-h,9,3,CB,CL);R(x+1,-39-h,5,3,CO);fruta(x+3,-39-h,i%5);R(x-1,-38,9,4,CB);P(x+3,-36,CL)});
 pg(CB,X-6,-68,X-1,-72,X-1,-34,X-6,-34);pg(CB,X+106,-68,X+101,-72,X+101,-34,X+106,-34);
 R(X+22,-22,58,3,CR);N(19,i=>R(X+24+i*3,-22,1,2,PL));Z(X+20,-19,62,4,CB,CL);
 Z(X+42,-9,18,3,FR,RS);R(X+44,-6,2,6,PL);R(X+56,-6,2,6,PL);
 pg(Km,X+44,-8,X+58,-8,X+55,-21,X+47,-21);R(X+47,-21,8,12,Km);EQ(X+47,-30,9,Kc);EQ(X+49,-34,6,Kc);R(X+49,-30,5,1,'#8a5a48');L(X+46,-19,X+38,-22,Km,2);L(X+55,-19,X+63,-23,Km,2);R(X+37,-23,2,2,SK[0]);R(X+64,-24,2,2,SK[0]);R(X+50,-19,1,8,FR)}
// caños de vidrio que llevan cada esencia al alambique
 Q([[-128,FR],[-123,ME],[-118,AM]],([y,c])=>{let x=264;R(134-(y+128),y,x-134+(y+128),3,Kn);R(134-(y+128),y+1,x-134+(y+128),1,c);R(134-(y+128),y,3,-34-y,Kn);R(135-(y+128),y,1,-34-y,c);T(150,x,34,a=>R(a,y-1,3,5,CB))});Z(261,-130,11,17,CO,CL);R(262,-129,3,15,CB);

 R(152,-104,72,38,CO);Z(154,-102,68,34,Ko,'#5c807c');fruta(163,-84,0);txt('+',171,-89,CR);fruta(181,-84,2);txt('=',189,-89,CR);dulce(202,-85,RS,0);txt('?',211,-89,AM);N(5,i=>{let x=165+i*11,c=i<4?AM:'#6c8c88';R(x,-81,1,3,c);R(x-1,-79,3,5,c);R(x-3,-78,7,1,c);R(x-2,-77,5,2,c);R(x-2,-75,1,2,c);R(x+2,-75,1,2,c);R(x,-74,1,1,Ko)});R(154,-66,68,2,CB);R(166,-68,5,2,CR);

 {let x=262;R(x-24,b-10,48,10,'#8c4a44');N(4,i=>R(x-21+i*11,b-8,8,6,i%2?'#ff9a4a':AM));EB(x-27,b-52,54,46,CO);EB(x-26,b-52,48,44,CB);EB(x-22,b-49,22,28,CL);EB(x-17,b-45,9,12,CR);R(x-26,b-30,52,3,CO);N(7,i=>P(x-22+i*7,b-29,CL));pg(CB,x-13,b-48,x+13,b-48,x+6,b-66,x-6,b-66);pg(CL,x-10,b-48,x-5,b-48,x-3,b-66,x-5,b-66);EB(x-10,b-86,20,24,CO);EB(x-9,b-86,17,22,CB);EB(x-6,b-83,6,10,CL);R(x+3,b-110,3,26,CB);EQ(x-10,b-34,0,CR);EQ(x+6,b-26,14,CR);EQ(x+8,b-24,10,'#f4e0c0');L(x+13,b-19,x+16,b-23,FR);
 tl(CB,5,x,b-84,x+14,b-94,x+32,b-84,x+38,b-64);tl(CL,1,x,b-87,x+13,b-97,x+31,b-87);R(x+28,b-62,22,48,'#5c8c88');R(x+29,b-61,20,46,'#b8e0dc');R(x+29,b-54,20,39,'#90ccd0');N(6,i=>{tl(CO,2,x+31,b-53+i*6,x+47,b-50+i*6);tl(CL,1,x+31,b-54+i*6,x+47,b-51+i*6)});R(x+27,b-64,24,3,CB);R(x+27,b-15,24,3,CB);R(x+50,b-18,6,2,CB);R(x+30,b-12,3,12,PM);R(x+45,b-12,3,12,PM);R(x+52,b-10,8,10,Kn);R(x+53,b-6,6,5,RS);R(x+54,b-12,4,2,CB)}
// balcón de los catadores
 {let y=b-64;Z(322,y,88,4,PM,CL);Q([326,406],x=>pg(PM,x,y+4,x+(x<350?12:-12),y+4,x,y+16));
 [[340,{c:Kg,p:0,pe:4,ro:1,an:0}],[366,{c:'#5a8ca4',p:2,pe:1,bi:1}],[391,{c:'#d89848',p:3,pe:2,la:1}]].forEach(([x,o],i)=>{let c=[MO,'#a8506c','#7a68a8'][i];EB(x-11,y-25,21,16,os(c,.1));R(x-11,y-17,21,14,os(c,.1));EB(x-9,y-23,15,14,cl(c,.12));R(x-10,y-3,3,3,LO);R(x+7,y-3,3,3,LO);vec(x-1,y,{...o,z:1,sit:1,m:CR,f:'#5a4a6c',d:1,br:[[-5,13],[6,12]]});R(x-12,y-11,4,9,cl(c,.2));R(x+6,y-9,5,6,cl(c,.2));if(i!==1){L(x+6,y-3,x+9,y+3,PC);EB(x+8,y+2,3,4,CL)}});
 dorm(368,y-5,2);R(320,y-12,1,12,PC);R(322,y-1,88,1,CL);cart(W3('CONTROL DE CALIDAD','QUALITY CONTROL','QUALIDADE'),366,y+8,Ko);
 }
// abajo: cajones de fruta
 Q([[334,1],[350,0],[342,4]],([x,k])=>{let y=k===4?b-9:b;N(3,i=>fruta(x-4+i*5,y-6,k));Z(x-8,y-7,16,7,LD,CL);R(x-8,y-4,16,1,LO)});
 vec(372,b,{c:'#f0dcc8',m:CR,f:'#4a6c8c',p:4,pe:1,an:1,br:[[-4,12],[7,9]]});R(377,b-16,7,9,CR);N(3,i=>R(378,b-14+i*2,5,1,PC));michi(395,b,{c:0,pie:1,br:[[-7,11],[6,11]]});R(387,b-12,16,7,'#a8506c');N(4,i=>R(388+i*4,b-12,2,7,RS));
 lamp(188,-112,22);lamp(316,-112,22);velo(w,b);cierra(w,b)},
piso(w,h){suelo(w,h,'#3f7a70','#e8ecd8',4);
// la bodega de las esencias
 for(let [x,y,n,s] of [[20,40,5,1],[234,46,5,2],[336,40,4,4],[36,102,6,5],[240,104,6,6]])nicho(x,y,n*15+4,36,(X,Y)=>{for(let i=0;i<n;i++){let a=X-n*7.5+i*15,c=DU[fl(hs(i,s)*7)];if(s===2&&i===3){vec(a+7,Y,{c:Kj,p:1,h:CR,br:[[-6,9],[6,10]]});EQ(a+11,Y-12,5,RS);continue}EB(a+1,Y-15,13,15,'#a8d0c8');EB(a+2,Y-10,11,10,c);EB(a+3,Y-13,4,8,cl(c,.55));R(a+5,Y-19,5,5,'#a8d0c8');R(a+5,Y-21,5,2,CB)}});
 Q([[22,FR],[26,AM],[30,ME]],([y,c])=>{let x=y*2+100;R(0,y,x,3,Kn);R(0,y+1,x,1,c);R(x,y,3,h,Kn);R(x+1,y+1,1,h,c)})},
vivo(w,t){tinte('sa',E3,[[188,-104],[316,-104]]);
// el tubo que suena larga su burbuja
 N(3,i=>{let k=(fl(t*1.6)+i*4)%11,n=(t*1.6)%1,[a,h,c]=TB[k];alfa(rd((1-n)*5)/5,()=>DW('bb'+k,6,6,()=>{EQ(0,0,6,c);P(2,1,BL)},21+a*9,-46-h-n*7))});
 N(9,i=>{let y=[-128,-123,-118][i%3],x=140+(t*22+i*15)%124;R(x,y,3,3,[FR,ME,AM][i%3]);P(x,y,BL)});
 N(3,i=>{let n=(t*.35+i/3)%1;alfa(rd((1-n)*5)/5,()=>DW('zz',5,5,()=>txt('Z',0,0,CR),348+i*26+n*7,-106-n*22))});
 let n=(t*.9)%1;R(317,-32+n*8,2,2,RS)},
piezas:[{x:134,f:()=>S(56,57,()=>{ // el carrito de las pruebas
 Q([5,43],x=>{EQ(x,49,8,PL);R(x+3,52,2,2,AM)});R(2,31,52,19,'#e8e0f4');R(2,31,52,2,BL);R(2,47,52,3,'#9a88c0');N(5,i=>{let c=[FR,AM,'#38c89c','#4a98e8',Kp][i];R(5+i*10,37,7,10,c);R(5+i*10,37,2,10,cl(c,.6));R(6+i*10,34,5,3,CB)});R(0,28,56,3,CR);R(0,30,56,1,'#9a88c0');
 R(18,5,34,20,'#6ad8e8');R(18,5,34,20,'#48b4d0');R(20,7,4,16,'#d8fbff');N(9,i=>dulce(29+i%5*5-(i>4?-2:0),24-fl(i/5)*5,[FR,AM,CR,'#38c89c',Kp][i%5],1));dulce(38,15,FR,2);R(16,25,38,3,Kp);R(16,2,38,3,CR);R(16,4,38,1,'#2a7c98')}),pl:[[0,56,28],[17,54,54]]}],
obst:[
 {b:'cp',x:288,hb:[13,12],f:i=>memo('dos'+i,()=>S(20,i?125:15,()=>{ // la prensa de pastillas
 let y=i?112:3;if(i){Q([3,14],x=>{R(x,0,3,y,'#ffe08a');R(x,0,1,y,BL)});Q([30,66,y-9],q=>R(1,q,18,3,'#7a4ae0'))}else R(3,0,14,3,'#ffe08a');R(0,y,20,8,'#7a4ae0');R(0,y,20,2,'#c4a8ff');R(0,y+7,20,1,'#4a2494');EQ(7,y+1,6,AM);P(9,y+3,INK);Z(1,y+8,18,4,'#ff8a3c','#ffd0a0');T(2,18,6,x=>R(x,y+10,4,2,'#8a3418'))}))},
 {b:'wk',x:92,v:24,n:2,fps:5,f:i=>S(18,17,()=>{ // el ratón repartidor con su frasco de esencia
 EB(6,6,11,10,'#9a90b8');EB(1,5,9,8,'#b0a6cc');P(0,9,FR);R(3,7,1,2,INK);EB(6,1,6,6,'#9a90b8');EB(7,2,4,4,'#ffb0c0');tl(Kq,1,16,14,18,11,17,8);R(i?4:7,15,3,2,Kq);R(i?12:10,15,3,2,Kq);R(8,8,9,3,'#e84030');EB(10,1,8,9,'#40e0a0');R(12,-1,4,3,AM);P(12,3,BL);P(12,4,BL)})},
 {b:'st',x:246,f:()=>S(20,13,()=>{ // cajón de limones volcado
 R(4,2,15,11,Kr);R(4,2,15,2,'#ffb888');R(4,7,15,1,Ks);R(6,2,2,11,Ks);R(16,2,2,11,Ks);Q([[0,9],[4,8],[2,5],[8,-1],[12,-1]],([x,y])=>{EB(x,y,6,5,'#ffe838');P(x+1,y+1,BL);P(x+5,y+3,'#c89a20')})})}
],
cruce:{t:'sube',n:2,id:'mont',f:w=>S(w,120,()=>{ // bandeja de montacargas sobre su pistón
 let m=rd(w/2);R(m-6,17,12,38,'#c8d4e0');R(m-6,17,3,38,BL);R(m+3,17,3,38,'#7a88a8');R(m-9,55,18,65,CB);R(m-9,55,4,65,CL);R(m+5,55,4,65,CO);Z(m-11,53,22,5,PM,PC);R(0,0,w,3,CR);Z(0,3,w,9,Kr,'#ffc090');T(3,w-5,9,x=>pg(CR,x,11,x+4,4,x+7,4,x+3,11));pg(CO,4,12,w-4,12,m+7,19,m-7,19);R(0,11,w,1,Ks)})}
};
DUL.esc.sabores=E3;

/* despacho: de noche, el muelle de carga. La fábrica abre el portón, las carretas salen llenas y todo el pueblo baja a comprar */
const noche=(k='40')=>con('source-atop',()=>R(-24,-175,490,250,'#2a1a5c'+k));
const foco=(x,y,c=0)=>{halo(x,y,6,K4);R(x-1,y-1,2,3,['#fff0b0','#ffb0c0','#b0ffe0'][c%3])};
const guirn=(x0,y0,x1,y1,b,n)=>{let p=[x0,y0];for(let i=1;i<=n;i++){let u=i/n,q=[x0+(x1-x0)*u,y0+(y1-y0)*u+b*4*u*(1-u)];L(...p,...q,PL);p=q;if(i<n)foco(rd(q[0]),rd(q[1])+2,i)}};
const farola=(x,y)=>{R(x-4,y-4,9,4,PL);R(x-1,y-62,3,60,PL);R(x-1,y-62,1,60,PC);tl(PL,2,x-8,y-54,x,y-60,x+8,y-54);halo(x,y-67,26);pg(Kb,x-5,y-72,x+6,y-72,x+4,y-62,x-3,y-62);R(x-6,y-74,13,2,PL);R(x-3,y-77,7,3,PL);R(x-4,y-62,9,1,PL);R(x,y-72,1,10,CB)};
// puesto de dulces
const puesto=(x,y,w,c,s)=>{R(x,y-46,2,46,PM);R(x+w-2,y-46,2,46,PM);R(x+2,y-40,w-4,24,'#7c3c50');R(x+4,y-30,w-8,1,CB);N((w-8)/9,i=>{let q=DU[(i+s)%7];R(x+5+i*9,y-38,7,8,cl(q,.2));R(x+5+i*9,y-39,7,2,CR);R(x+6+i*9,y-36,1,5,BL)});
 return()=>{R(x-2,y-14,w+4,14,LO);R(x-2,y-14,w+4,2,CL);N(w/8,i=>R(x+i*8,y-10,6,9,i%2?LD:'#a85c5c'));N(3,i=>monton(x+9+i*(w-14)/2.4,y-14,14,7,s+i,i%3));N((w+8)/6,i=>{let q=i%2?CR:c,a=x-4+i*6;pg(q,a+1,y-54,a+7,y-54,a+6,y-43,a,y-43);EB(a,y-46,6,6,q)});R(x-3,y-55,w+8,2,cl(c,.3))}};
const burro=(x,y,k=0)=>{let c='#9a8488',s=os(c,.3);Q([-10,8],a=>{R(x+a+2,y-10,3,10,s);R(x+a,y-10,3,10,c);R(x+a,y-2,3,2,PL)});EB(x-13,y-20,27,12,c);EB(x-6,y-12,16,4,cl(c,.4));R(x-6,y-20,13,6,FR);R(x-6,y-15,13,1,AM);tl(s,1,x-12,y-16,x-16,y-10,x-15,y-7);pg(c,x+6,y-17,x+14,y-26,x+19,y-21,x+13,y-11);pg(s,x+11,y-22,x+8,y-30,x+14,y-26);pg(c,x+14,y-23,x+14,y-31,x+18,y-25);EB(x+12,y-27,10,8,c);EB(x+17,y-24+k,8,6,cl(c,.45));R(x+18,y-25,1,2,INK);EB(x+11,y-30,8,4,AM);R(x+9,y-27,12,1,CB)};
const agua=(x,y,w,h)=>{R(x,y,w,h,'#2a2456');N(w*h/60,i=>{let a=hs(i,x)*w,l=min(3+hs(i,3)*10,w-a);R(x+a,y+2+hs(i,2)**1.4*(h-3),l,1,[K4,'#5c4688','#c8688c','#463a78'][i%4])});R(x,y,w,1,'#c8a0b8')};
// empedrado y
const calle=(x,w,h)=>{R(x,3,w,20,'#6a4c68');N(4,j=>{for(let i=0;i<=w/10;i++){let a=x+i*10-(j%2)*5,u=max(x,a);R(u,4+j*5,min(a+9,x+w)-u,4,['#8a6880','#7c5c78','#967488'][fl(hs(i%24,j)*3)])}});ladr(x,23,w,29,Kt,9,.08);R(x,23,w,2,'#a07c90');agua(x,52,w,h-52);R(x,0,w,1,BL);R(x,1,w,2,'#f4dcc8')};
const F1={w:440,perfil:[[150,-22,40,4]],cintas:[[18,104,1.5]],
fondo(w){let b=22;
// la fábrica por fuera
 R(52,-172,16,40,LO);R(52,-172,4,40,'#a8686a');R(50,-172,20,4,LD);Q([-160,-148],y=>R(52,y,16,3,CR));
 ladr(0,-122,134,124,'#a8606a',8,.08);N(5,i=>pg('#a8606a',i*27,-122,i*27,-131,i*27+27,-122));N(5,i=>tl('#e0a890',2,i*27+1,-122,i*27+1,-131,i*27+27,-123));R(0,-122,134,4,'#d89c88');R(0,-118,134,1,PL);Q([0,122],x=>{for(let y=-116,i=0;y<0;y+=9,i++)R(x+(x&&i%2?2:0),y,i%2?10:12,8,Ku)});
 EB(24,-82,86,70,Ku);R(24,-48,86,48,Ku);
// gente: el acordeonista
 vec(178,ind(F1,178),{c:'#c86048',p:2,pe:1,bi:1,h:'#5a8c84',ht:1,br:[[-6,11],[8,11]]});
 let y=b,p=puesto(346,y,54,FR,2);vec(374,y-1,{c:'#7a68a8',pe:4,ro:1,an:1,m:CR,br:[[-8,10],[8,11]]});p();R(384,y-20,10,2,CL);R(388,y-26,2,6,CB);EB(384,y-28,10,3,CL);
 [[410,{ni:1,c:'#d8a040',p:0,pe:2,la:1,f:MO}],[421,{c:'#5a90a0',f:'#7a4468',pe:0,la:1,p:3}],[433,{c:Ke,p:4,pe:1,h:'#e8c880',ht:2}]].forEach(([x,o])=>vec(x,y,{...o,d:-1,br:[[-7,9],[4,13]]}));dulce(401,y-6,ME,2);
 vec(204,y,{c:Kj,p:1,pe:1,h:CR,m:CR,br:[[7,3],[7,6]]});burro(320,y);tl(LO,2,294,y-11,326,y-14);
 {let c='#e8c8a0';g.save();g.translate(-18,0);EB(236,y-9,10,6,c);R(236,y-5,2,5,c);R(243,y-5,2,5,c);EB(230,y-15,8,8,c);pg(LD,231,y-13,229,y-8,234,y-11);P(232,y-12,INK);P(230,y-10,INK);tl(c,2,245,y-7,250,y-13);g.restore()}
 noche();

 EB(29,-77,76,64,'#ffc070');R(29,-46,76,46,'#ffc070');EB(37,-68,60,52,K9);R(37,-42,60,42,K9);T(30,104,12,x=>R(x,-46-rz(max(0,1-((x-67)/38)**2))*30,1,14,Kv));R(29,-34,76,3,Kv);
 Q([[31,16,LD],[43,11,MO],[33,27,FR],[88,20,'#b8506c'],[95,12,'#c88a4a']],([x,h,c])=>caja(x,0,h>18?9:11,min(h,14),os(c,.1),CR));R(54,-40,26,8,Kv);monton(67,-40,22,8,5,1);tl(Kv,2,58,-32,58,0);tl(Kv,2,76,-32,76,0);vec(67,0,{c:MO,h:CR,m:CR,p:1,br:[[-9,3],[9,3]]});
 Q([10,116],x=>{EQ(x-6,-106,13,Ku);EQ(x-4,-104,9,K2);R(x,-104,1,9,LO);R(x-4,-100,9,1,LO)});
 {let s=W3('DULCES','SWEETS','DOCES'),n=tw(s,3)+16,x=67-n/2;Z(x-2,-114,n+4,27,CB,CL);R(x,-112,n,23,FO);txt(s,67,-108,CR,3,.5);for(let i=0;i<=n/8;i++)Q([-114,-88],q=>foco(rd(x+i*(n/fl(n/8))),q,i))}
 Q([18,115],x=>{halo(x,-50,17);R(x-3,-55,6,9,Kb);R(x-4,-57,8,2,PL);R(x-3,-46,6,1,PL)});pg('#ffd07a20',29,0,105,0,136,4,136,0);
 farola(228,y);guirn(134,-104,228,y-74,14,11);guirn(228,y-74,348,y-74,15,13);guirn(348,y-74,468,y-74,15,13);R(347,y-76,2,24,PL);Q([34,26],r=>halo(374,y-28,r))},
piso(w,h){calle(170,w-170,h);
 ladr(0,3,170,h-3,'#7c4c5c',6,.08);R(0,0,170,1,BL);R(0,1,170,2,CR);T(0,170,18,x=>{Z(x,3,17,7,'#b08c94','#d8b4a8')});R(0,10,170,2,PL);cintaP(18,104,1.5);
// debajo del muelle
 nicho(20,46,108,48,(X,Y)=>{agua(X-54,Y-12,108,12);pg(LD,X-34,Y-17,X+36,Y-17,X+28,Y-6,X-28,Y-6);R(X-35,Y-18,72,2,CL);N(4,i=>caja(X-26+i*12,Y-18,10,8+i%2*4,DU[i],CR));michi(X+27,Y-18,{c:0,h:FR,br:[[6,12],[-6,12]]});halo(X-32,Y-26,14);R(X-34,Y-28,4,6,Kb);R(X-33,Y-22,1,5,LO)});
 Q([180,300,420],x=>{EQ(x,60,10,CB);EQ(x+2,62,6,Kt)});
 N(3,i=>{let x=226+i*74;pg('#e8e0f0',x,82,x+10,82,x+7,87,x+2,87);R(x+7,77,3,5,'#e8e0f0');P(x+9,78,INK);R(x+10,79,2,1,CB)})},
vivo(w,t){let b=22;cintaV(18,104,1.5,0);
 N(2,k=>{let n=(t*.13+k*.5)%1;alfa(rd((1-n)*6)/6*.8,()=>DW('hr'+k,34,22,()=>nube([[10,12,7],[19,9,8],[26,13,6]],k),44+n*22,-186-n*26))});
 let k=fl(t*4)%2;DW('ac'+k,16,10,()=>{let q=k?3:0;R(1+q/2,1,3,8,FO);N(4+q,i=>R(4+i,1+i%2,1,8,i%2?CR:FR));R(8+q,1,3,8,FO)},172,3+ind(F1,178)-13);
 N(2,i=>{let n=(t*.5+i*.5)%1;alfa(1-n,()=>DW('nt',5,7,()=>{R(0,4,3,3,AM);R(2,0,1,5,AM);R(2,0,3,2,AM)},186+n*14+sin(t*3+i)*2,-18-n*26))});
 DW('ch'+k,16,20,()=>{vec(8,19-k*2,{ni:1,c:FR,f:MO,p:2,pe:1,br:[[-6,k?1:4],[5,k?1:4]]});noche('28')},331,b-19)},
piezas:[{x:242,f:()=>S(64,56,()=>{
 Q([6,42],x=>{EQ(x,38,17,PL);EQ(x+2,40,13,AM);EQ(x+4,42,9,Kw);R(x+8,40,1,13,AM);R(x+2,46,13,1,AM);EQ(x+6,44,5,AM)});R(0,31,64,10,Kr);R(0,31,64,2,'#ffb888');N(7,i=>R(3+i*9,34,5,5,i%2?'#b84a28':AM));R(0,27,64,3,CR);R(0,30,64,1,Kw);
 Q([[24,'#3aa8e0'],[43,'#48c890']],([x,c])=>{R(x,8,17,19,c);R(x+1,8,4,19,cl(c,.5));R(x+14,8,3,19,os(c,.4));Q([11,22],y=>R(x,y,17,2,AM));dulce(x+9,19,CR,0)});R(21,3,42,3,CR);R(21,5,42,2,Kw);EB(4,16,16,12,CR);EB(5,20,14,7,'#ecd0b0');R(9,14,6,4,CR);R(9,17,6,1,FR);R(9,22,6,2,FR)}),pl:[[0,64,29],[21,63,53]]}],
obst:[
 {b:'rl',x:156,v:34,n:8,fps:10,f:i=>memo('que',()=>giro(7,(u,v,r)=>r>38?'#ff9a28':(u*3+v*2+70)%9===0?'#ffb83c':u>0&&abs(v)<u*.7?r<20?'#ff5a48':'#ff8a70':'#ffe060'))[i]},
 {b:'wk',x:352,v:26,n:2,fps:6,hb:[19,11],f:i=>S(25,15,()=>{ // el perro salchicha lleva su paquete a casa
 let c='#ff9a3c',s='#b8501c';EB(6,5,16,7,c);R(9,5,11,1,'#ffc880');tl(c,2,21,7,24,i?2:4);EB(3,0,9,8,c);R(1,4,4,4,c);P(1,4,INK);R(5,3,2,2,INK);P(5,3,BL);EB(8,1,4,9,s);R(9,8,3,3,'#38d8b0');Q([[7,i],[10,1-i],[17,i],[20,1-i]],([x,q])=>R(x+q,11,2,4,q?s:c));R(-1,8,6,6,Ki);R(1,8,2,6,CR);R(-1,10,6,1,CR)})},
 {b:'st',x:414,f:()=>S(16,14,()=>{ // farol de caramelo rojo en su base
 Z(1,11,14,3,'#5a3cc0','#b8a0ff');EB(2,1,12,11,'#ff4038');EB(4,2,5,5,'#ffc0a0');R(3,6,10,1,AM);R(6,-1,4,3,AM);R(0,5,2,4,AM);R(14,5,2,4,AM)})}
]};
DUL.esc.despacho=F1;

/* cola: la feria a la orilla del río, sin fin */
DUL.esc.cola={w:240,
fondo(w){let y=0;Z(0,-13,w,3,'#c89cac',CR);T(2,w,8,x=>{R(x,-10,4,8,'#a87c94');R(x,-10,1,8,'#d0a8b4')});R(0,-2,w,2,'#8a6480');
 vec(64,-12,{c:'#5a90a0',p:1,sit:1,pe:1,br:[[-5,12],[7,8]]});vec(78,-12,{c:Kg,f:Kg,p:3,pe:3,la:1,sit:1,d:-1,br:[[-8,8],[5,12]]});dorm(96,-13,3);
 let p=puesto(146,0,54,MO,4);vec(174,-1,{c:Kj,p:2,pe:1,h:CR,m:CR,br:[[-8,9],[8,9]]});p();
 R(212,-9,14,9,LD);R(211,-10,16,2,CL);Q([[219,-20,9],[214,-15,6],[224,-15,6],[219,-27,6]],([x,q,r])=>{EQ(x-r,q-r,r*2,'#4c8078');EQ(x-r*.7,q-r*.9,r,'#6ca890')});N(9,i=>dulce(213+hs(i,2)*13,-11-hs(i,5)*18,DU[i%7],1));
 noche();farola(28,0);guirn(28,-74,148,-74,15,13);guirn(148,-74,268,-74,15,13);guirn(-92,-74,28,-74,15,13);R(147,-76,2,24,PL);Q([34,26],r=>halo(174,-28,r))},
piso(w,h){calle(0,w,h);Q([40,160],x=>{EQ(x,60,10,CB);EQ(x+2,62,6,Kt)});Q([84,206],x=>{R(x,28,18,24,'#3a2448');EB(x,24,18,14,'#3a2448');T(3,18,5,a=>R(x+a,26,1,26,PC))});
 pg(LD,100,84,146,84,140,92,106,92);R(99,83,48,2,CL);N(3,i=>caja(108+i*10,83,9,8,DU[i],CR));halo(141,74,13);R(139,71,4,6,Kb);R(140,77,1,6,LO)},
vivo(w,t){let k=fl(t*2.5)%2;
 DW('ba'+k,40,26,()=>{vec(13,25-k,{c:'#d89848',p:0,pe:0,bi:1,br:[[-7,k?4:10],[9,k?9:6]]});vec(28,25-(1-k),{c:K0,f:K0,p:2,pe:1,ro:1,d:-1,br:[[-7,k?9:6],[7,k?4:10]]});noche('28')},104,-25);
 DW('nn'+k,16,20,()=>{vec(8,19-k*2,{ni:1,c:ME,f:FO,p:4,pe:1,h:AM,ht:1,d:-1,br:[[-6,k?1:6],[5,6]]});noche('28')},46,-19)},
};
}


/* Valle de Caramelo, la calle: la heladería y su fuente de chocolate, la casa del pastelero con los hornos afuera y el vivero de algodón de azúcar */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+6.1)*43758.5453;return q-fl(q)};
const Z=(k,n,x,y,w,h,f)=>{for(let i=0;i<n[1];i++)memo(k+i,()=>draw(w,h,()=>f(i)));D(M[k+n[0]],x,y)}; // hornea todas las poses de una y dibuja la que toca
const EQ=(x,y,d,c)=>EB(x,y,d,d,c),W3=(...a)=>words280(...a),con=(m,f)=>{const q=g.globalCompositeOperation;g.globalCompositeOperation=m;f();g.globalCompositeOperation=q};
const CB='#c88858',CL='#f4c490',CO='#8a5238',CH='#6a3e34',CR='#fff4e0',FR='#e0607c',FO='#a83c5c',ME='#8ccfb8',MO='#4a9484',PL='#5a3a50',RS='#f4b0c4',AM='#ffd870',BL='#ffffff',VI='#a48cd0',CE='#9cd4ec',PI1='#e4b4c0',PI2='#c88ca0',PI3='#fbdce0';
const os=(c,k=.25)=>mix(c,'#5a2c50',k),cl=(c,k=.25)=>mix(c,'#fff8ec',k),DU=[FR,ME,AM,CR,'#f0985c',VI,RS];
const SK=['#f0c09a','#c88a5c','#8a5a40','#f8d4b0','#6a4434'],PE=['#5a3430','#2e2030','#b86a3c','#e0b070','#c8b8b8'];
// o: p piel, pe pelo, la melena, ro rodete, c ropa, m delantal, f pollera, h gorro y ht tipo (0 cofia, 1 visera, 2 paja, 3 pañuelo), d lado, br manos, sit, z duerme, ni chico, an anteojos, bi bigote
const vec=(x,y,o={})=>{const d=o.d||1,p=SK[o.p||0],c=o.c||MO,n=o.ni?15:21,T=y-(o.sit?n-6:n),u=T+(o.ni?6:7),q=PE[o.pe||0],F=o.f||'#5a4a6c',C=o.sit?u+6:y-(o.ni?4:6);
  const mano=(m,k)=>{if(m){L(x+(k?2:-3),u+1,x+m[0],T+m[1],k?cl(c,.1):os(c,.25),2);R(x+m[0],T+m[1],2,2,p)}},B=o.br||[[-5,14],[4,14]];if(o.tr!==0)mano(B[0],0);
  if(o.sit){R(d>0?x-3:x-6,C,9,3,F);R(d>0?x+4:x-6,C+1,2,y-C-1,os(F));R(d>0?x+4:x-7,y-1,3,1,INK)}else if(o.f&&o.fa!==0){pg(F,x-4,C-3,x+4,C-3,x+5,y-2,x-5,y-2);R(x-2,y-2,1,2,p);R(x+1,y-2,1,2,p)}else{R(x-3,C,2,y-C,F);R(x+1,C,2,y-C,F);R(x-3,y-1,3,1,INK);R(x+1,y-1,3,1,INK)}
  R(x-4,u,8,C-u+1,c);R(x-4,u,1,C-u,cl(c,.25));R(x+3,u,1,C-u+1,os(c,.2));if(o.m){R(x-3,u+2,6,(o.sit?C:C+3)-u-1,o.m);R(x-2,u,1,2,o.m);R(x+1,u,1,2,o.m);R(x-3,u+5,6,1,os(o.m,.14))}
  if(o.la)R(d>0?x-5:x+1,T+2,4,7,q);EQ(x-4,T,8,p);R(x-3,T,6,2,q);R(d>0?x-4:x+2,T+1,2,4,q);if(o.ro)EQ(d>0?x-6:x+3,T-1,4,q);const e=d>0?1:-2;
  if(o.z){R(x+e-1,T+4,2,1,INK);R(x+e+2,T+4,2,1,INK)}else{P(x+e,T+4,INK);P(x+e+2,T+4,INK)}P(x+e-(d>0?1:-3),T+5,'#e88a80');if(o.an){R(x+e-1,T+3,5,1,PL);P(x+e+1,T+4,'#d8f4f0');P(x+e+3,T+4,'#d8f4f0')}if(o.bi)R(x+e,T+5,4,1,q);
  if(o.h){const h=o.h;if(o.ht===1){EB(x-4,T-2,8,5,h);R(d>0?x:x-7,T+1,7,1,os(h,.25))}else if(o.ht===2){EB(x-4,T-3,8,6,h);R(x-7,T,14,2,h);R(x-4,T-1,8,1,FR)}else if(o.ht===3){EB(x-4,T-1,8,5,h);R(d>0?x-6:x+4,T+2,2,2,h);P(x-1,T,CR);P(x+2,T,CR)}else{EB(x-5,T-4,10,6,h);R(x-4,T+1,8,1,os(h,.16));P(x-3,T-3,BL)}}
  mano(B[1],1)};
const GT=['#dc9858','#5c5470','#ecdcc4','#a89ca8','#8a6250'];
// michi: 16 sentado, 20 parado como la gente
const michi=(x,y,o={})=>{const c=GT[o.c||0],l=cl(c,.5),s=os(c,.3),T=y-(o.pie?20:16);tl(s,2,x+4,y-2,x+8,y-3,x+9,y-8);if(o.pie){for(const a of [-4,1]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,l)}R(x-4,T+9,8,8,o.m||c)}else{EB(x-6,y-9,12,9,o.m||c);R(x-4,y-1,3,1,l);R(x+1,y-1,3,1,l)}if(!o.m)EB(x-2,T+9,5,6,l);
  pg(c,x-6,T+5,x-6,T-3,x-1,T+1);pg(c,x+1,T+1,x+6,T-3,x+6,T+5);P(x-5,T,'#e89a98');P(x+4,T,'#e89a98');EB(x-6,T,12,10,c);R(x-1,T,1,2,s);R(x+1,T,1,2,s);EB(x-3,T+5,6,4,l);for(const a of [-4,2]){if(o.z)R(x+a,T+4,2,1,INK);else R(x+a+(a>0?1:0),T+3,1,2,INK)}R(x-1,T+5,2,1,FR);if(o.h){EB(x-3,T-3,6,5,o.h);R(x-4,T+1,8,1,os(o.h,.2))}
  (o.br||[]).forEach((m,i)=>{L(x+(i?3:-4),T+10,x+m[0],T+m[1],o.m||c,2);R(x+m[0],T+m[1],2,2,l)})};
const dorm=(x,y,k=0)=>{const c=GT[k],s=os(c,.3);EB(x-8,y-7,17,8,c);R(x,y-7,1,3,s);R(x+3,y-7,1,3,s);tl(s,2,x+7,y-2,x+2,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-5,y-4,2,1,INK);P(x-6,y-2,FR)};
// golosinas de tamaño real: k 0 envuelto, 1 bolita, 2 chupetín, 3 gomita
const dulce=(x,y,c,k=0)=>{if(k===0){R(x-1,y-3,3,3,c);P(x-1,y-3,cl(c,.6));R(x-3,y-3,1,3,c);P(x-2,y-2,c);P(x+2,y-2,c);R(x+3,y-3,1,3,c)}else if(k===1){EB(x-1,y-3,3,3,c);P(x-1,y-3,cl(c,.7))}else if(k===2){R(x,y-4,1,4,CR);EQ(x-2,y-8,5,c);P(x-1,y-7,cl(c,.6));P(x+1,y-5,CR)}else{R(x-1,y-3,4,3,c);R(x-1,y-3,4,1,cl(c,.45))}};
const monton=(x,y,w,h,s=0,k)=>{for(let i=0;i<w*h/7;i++){const a=hs(i,s)*2-1,b=hs(i,s+1)*(1-a*a),q=DU[fl(hs(i,s+2)*7)];dulce(x+a*w/2,y-b*h,q,k??(i%3?1:0))}};
const cart=(s,x,y,c=FO,f=CR)=>{const w=tw(s,1)+10,a=rd(x-w/2);R(a-2,y-2,w+4,15,CO);R(a-2,y-2,w+4,1,CL);R(a,y,w,11,c);R(a,y,w,1,cl(c,.25));txt(s,x,y+3,f,1,.5)};
const gota=(x,y,w,s=0,c=CR)=>{R(x,y,w,3,c);for(let i=0;i<w;i+=5){const h=2+fl(hs(i,s)*4);R(x+i,y+3,min(4,w-i),h,c);R(x+i+1,y+3+h,min(2,w-i-1),1,c)}R(x,y,w,1,BL);for(let i=0;i<w;i+=5)P(x+i+4,y+3,os(c,.14))}; // glaseado que chorrea del alero
const vent=(x,y,w,h,k=0,m=CR)=>{R(x-2,y-2,w+4,h+3,m);EB(x-2,y-5,w+4,8,m);R(x,y,w,h,k?'#ffe2a0':'#8ab4c4');EB(x,y-3,w,7,k?'#ffe2a0':'#8ab4c4');if(!k){tl('#c4e0e4',2,x+2,y+h-3,x+w-3,y+1)}else R(x,y+h-4,w,4,'#ffc880');R(x+w/2-.5,y-3,1,h+3,m);R(x,y+h*.45,w,1,m);R(x-3,y+h+1,w+6,2,os(m,.2));R(x-3,y+h+1,w+6,1,BL)};
const flor=(x,y,w,s=0)=>{R(x,y,w,4,CB);R(x,y,w,1,CL);for(let i=0;i<w/2-1;i++){const a=x+1+i*2;EB(a-1,y-3-hs(i,s)*2,4,4,'#7cb88c');if(i%2)R(a,y-4+fl(hs(i,s+1)*3),2,2,[FR,AM,VI,CR][fl(hs(i,s+2)*4)])}};
const toldo=(x,y,w,c,d=9)=>{for(let j=0;j<d;j++)for(let i=0;i*7<w+4;i++){const a=x-2+i*7;R(a,y+j,min(7,x+w+2-a),1,i%2?CR:c)}for(let i=0;i*7<w+4;i++)EB(x-2+i*7,y+d-3,min(7,w+4-i*7),6,i%2?CR:c);R(x-2,y,w+4,1,cl(c,.5));R(x-2,y+d-1,w+4,1,'#5a2c5018')};
const farol=(x,h)=>{R(x-3,-3,7,3,CO);R(x-1,-h,3,h,CB);for(let y=-h;y<0;y+=7)R(x-1,y,3,3,CR);R(x-5,-h-1,11,2,CO);EQ(x-4,-h-10,9,'#fff0b8');EQ(x-2,-h-8,5,BL);R(x-3,-h-12,7,2,CO)};
const seto=(x,y,w,h,c=RS)=>{for(let i=0;i<w/6;i++)EB(x+i*6-2,y-h+hs(i,h)*3,10,9,os(c,.16));R(x,y-h+5,w,h-5,os(c,.16));for(let i=0;i<w*h/26;i++){const a=x+hs(i,x)*(w-5),b=y-h+hs(i,x+3)*(h-5);EB(a,b,5,4,b<y-h*.55?cl(c,.35):c)}R(x,y-2,w,2,os(c,.3))};
const guirn=(x,y,X,Y,b,n)=>{let p=[x,y];for(let i=1;i<=n;i++){const k=i/n,q=[x+(X-x)*k,y+(Y-y)*k+sin(k*PI)*b];L(...p,...q,CO);if(i<n){R(q[0]-1,q[1]+1,3,3,DU[i%7]);P(q[0]-1,q[1]+1,BL)}p=q}};
const helado=(x,y,c,n=1)=>{pg('#d89850',x-2,y-5,x+3,y-5,x,y);for(let i=0;i<n;i++){const k=[c,CR,CH][i];EB(x-3,y-9-i*4,6,5,k);P(x-2,y-8-i*4,cl(k,.6))}};
const aire=(w,c='#ffe4ec')=>con('source-atop',()=>{for(let i=0;i<4;i++)R(-8,-52+i*13,w+16,52-i*13,c+'0a')}); // aire detrás de lo que se juega

/* == LA HELADERÍA Y LA FUENTE: techo de barquillo, la vidriera con los tachos, y todos mojando obleas en la fuente de chocolate */
const barq=(x,y,w)=>{for(let i=0;i<w;i++)P(x+i,y,(x+i+y+400)%7===0||(x+i-y+400)%7===0?'#b87840':(x+i+y+400)%7===1?'#f4c888':'#e0a864')}; // trama de barquillo
const T1={w:320,
fondo(w){
 seto(134,0,178,20);farol(142,74);farol(310,74);guirn(136,-92,310,-86,16,17);
 // el local: tablas menta, zócalo de piedra rosa
 R(8,-98,102,98,'#a4dcc8');for(let y=-96;y<0;y+=6)R(8,y,102,1,'#8cc8b4'),R(8,y+1,102,1,'#b8e8d6');R(8,-98,3,98,CR);R(8,-9,102,9,PI1);for(let x=8;x<108;x+=13)R(x,-9,1,9,PI2);R(8,-9,102,1,PI3);
 // techo de barquillo con dos ventanitas
 for(let j=0;j<27;j++){const q=fl(j*.45);barq(4+q,-99-j,106-q)}R(16,-127,94,3,CO);R(16,-127,94,1,CL);for(const x of [28,66]){pg(CR,x-4,-106,x+7,-122,x+18,-106);R(x-1,-109,16,12,CR);R(x+2,-108,10,9,'#ffe2a0');R(x+6,-108,1,9,CR);R(x+2,-104,10,1,CR);pg('#e8849c',x-5,-108,x+7,-123,x+19,-108,x+16,-108,x+7,-119,x-2,-108)}gota(3,-100,108,3);dorm(56,-127,0);
 // torre de la esquina: punta de barquillo
 R(104,-114,32,114,'#f8dcc4');R(104,-114,4,114,CR);R(130,-114,6,114,os('#f8dcc4',.14));R(104,-9,32,9,PI1);R(104,-9,32,1,PI3);R(130,-9,6,9,PI2);R(101,-62,38,4,CR);R(101,-59,38,1,PI2);for(let j=0;j<34;j++){const q=fl(j*19/34);barq(101+q,-117-j,38-q*2)}gota(100,-119,40,7,RS);EQ(116,-157,8,FR);P(118,-155,cl(FR,.7));for(const y of [-102,-49]){vent(114,y,12,20,y<-60?1:0)}flor(110,-77,20,4);
 for(const [i,c] of [[0,RS],[1,ME],[2,AM]])helado(116+i*4,-30,c);
 // balcón: tres vecinos comen al sol
 for(const x of [18,46,76]){vent(x,-88,14,20,x===46?1:0);for(const a of [x-7,x+16]){R(a,-91,4,25,'#e8849c');R(a,-91,1,25,RS);for(let y=-88;y<-68;y+=4)R(a+1,y,3,1,FO)}}
 vec(38,-59,{c:VI,p:1,la:1,br:[[-5,12],[8,7]]});helado(47,-73,RS);vec(67,-59,{c:'#e8a060',p:2,h:CR,ht:2,d:-1,br:[[-8,7],[4,13]]});helado(60,-73,ME);michi(88,-66,{c:3});
 R(12,-67,92,2,CO);R(12,-67,92,1,CL);for(let x=13;x<104;x+=4)R(x,-65,1,6,CB);R(10,-59,96,3,CB);R(10,-59,96,1,CL);for(let i=0;i<3;i++)flor(15+i*32,-65,16,i*3);
 cart(W3('HELADOS','ICE CREAM','SORVETES'),58,-54,FO);toldo(12,-41,68,'#ec7c98',8);
 // la vidriera, con los tachos de gustos; adentro la heladera sirve
 R(12,-33,68,21,'#fff0cc');for(let i=0;i<9;i++){R(15+i*7,-31+i%2*2,5,6-i%2*2,DU[i%7]);R(15+i*7,-25,5,1,CO)}R(13,-24,66,1,CO);
 R(10,-15,72,15,CR);R(10,-15,72,2,BL);for(let i=0;i<7;i++){R(13+i*10,-10,7,7,i%2?RS:'#c0e8d8');P(14+i*10,-9,BL)}for(let i=0;i<8;i++){const c=[RS,CR,CH,ME,AM,'#c890d0','#f0985c',FR][i];R(14+i*8,-17,7,3,'#c4ccd8');EB(14+i*8,-20,7,6,c);P(16+i*8,-19,cl(c,.7))}R(12,-23,1,8,BL);R(79,-23,1,8,BL);
 R(85,-34,17,34,CR);R(87,-32,13,32,'#e8849c');R(89,-30,9,15,'#ffe2a0');R(93,-30,1,15,CR);R(89,-12,9,8,FR);P(98,-13,AM);R(83,-1,21,1,PI2);toldo(85,-41,17,ME,6);
 // la fila
 vec(75,0,{c:'#f0c860',f:'#7a9cc8',p:3,la:1,pe:2,d:-1,br:[[-8,8],[4,13]]});vec(62,0,{ni:1,c:FR,p:1,d:-1,h:CE,ht:1,br:[[-6,1],[4,9]]});vec(120,0,{c:'#7ab0c8',p:2,h:CR,ht:2,br:[[-4,13],[7,7]]});helado(128,-13,AM,2);
 // la fuente: tres platos de piedra rosa, un michi de piedra arriba y chocolate con leche
 const X=252,Q1='#c4b0dc',Q2='#9c84bc',Q3='#ece2fa',cho='#a4603c',chl='#cc8c5c',plato=(y,q,h)=>{for(let j=0;j<h;j++){const a=q*Math.sqrt(1-(j/h)**2);R(X-a,y+j,a*2,1,j<2?Q3:j<h*.5?Q1:Q2);R(X+a*.55,y+j,a*.45,1,j<2?Q1:Q2)}EB(X-q+2,y-3,q*2-4,5,cho);EB(X-q+6,y-2,q*2-14,2,chl);for(let i=2;i<h-3;i+=3)R(X-q*.5,y+i,q*.5,1,Q3)};
 R(X-5,-76,10,62,Q1);R(X-5,-76,3,62,Q3);R(X+3,-76,2,62,Q2);R(X-8,-24,16,10,Q1);R(X-8,-24,16,1,Q3);
 EB(X-6,-86,12,11,Q1);EB(X-5,-94,10,10,Q1);pg(Q1,X-5,-89,X-5,-97,X,-93);pg(Q1,X+1,-93,X+5,-97,X+5,-89);EB(X-4,-93,4,5,Q3);R(X-3,-90,2,1,Q2);R(X+1,-90,2,1,Q2);R(X-3,-82,2,6,Q3);tl(Q2,2,X+5,-78,X+9,-79,X+9,-84);R(X-8,-76,17,3,Q3);
 plato(-69,17,11);plato(-46,33,15);EB(X-48,-23,96,13,cho);EB(X-43,-22,84,9,chl);EB(X-38,-20,80,8,cho);R(X-48,-17,96,17,Q1);EB(X-48,-13,96,8,Q2);R(X-48,-17,96,3,Q3);R(X-50,-18,100,2,Q3);R(X-50,-16,100,1,Q2);for(let x=X-40;x<X+40;x+=16){R(x,-11,11,8,Q3);R(x+1,-10,10,7,os(Q1,.1));EB(x+3,-9,5,5,Q3)}R(X-51,-3,102,3,Q2);R(X-51,-3,102,1,Q3);
 // chorros
 for(const [x,a,b] of [[X-16,-68,-46],[X-3,-65,-46],[X+12,-68,-46],[X-32,-45,-18],[X-17,-41,-18],[X-2,-39,-18],[X+13,-41,-18],[X+28,-45,-18]]){R(x,a,4,b-a,cho);R(x,a,1,b-a,chl);EB(x-1,a-1,6,4,cho);EB(x-3,b-2,10,3,chl)}
 vec(196,0,{ni:1,c:AM,p:2,pe:1,br:[[-4,9],[7,3]]});tl('#e8b870',2,204,-14,209,-18);vec(308,0,{c:'#8a80b8',f:'#6a5a88',p:0,pe:4,ro:1,an:1,m:CR,d:-1,br:[[-8,6],[4,13]]});tl('#e8b870',2,300,-15,296,-19);michi(276,-18,{c:1});
 aire(w)},
vivo(w,t){const n=fl(t*2)%2,m=fl(t*7)%5;
 Z('hel',[fl(t*1.3)%2,2],28,-36,32,20,i=>{vec(14,27,{c:CR,m:RS,p:1,pe:2,h:BL,br:[[-7,9],[i?11:7,i?6:12]]});if(i)helado(27,15,FR)});
 Z('cho',[m,5],221,-70,62,54,i=>{for(const [x,a,b] of [[16,3,23],[29,6,23],[44,3,23],[0,26,51],[15,30,51],[30,32,51],[45,30,51],[60,26,51]])for(let y=a+i;y<b-1;y+=5)R(x,y,2,2,'#f0c090')}); // el chocolate que baja
 Z('ond',[n,2],206,-23,92,10,i=>{for(let k=0;k<6;k++)R(8+k*14+i*4,2+(k*3+i)%5,7,1,'#e0a878')});
 Z('nin',[fl(t*1.1)%3,3],222,-32,24,32,i=>{vec(9,30,{ni:1,c:ME,p:3,pe:2,la:1,br:[[-4,9],[7,i===1?9:4]]});tl('#e8b870',2,17,i===1?25:20,20,i===1?27:15);if(i===2)R(19,14,3,3,'#a4603c')});
 const a=t*.8,x=170+sin(a)*22,y=-52+sin(a*2.3)*8;R(x-(n?2:1),y,2,2,VI);R(x+1,y,2,2,VI);P(x,y+1,PL)},
piezas:[{x:148,f:()=>S(56,52,()=>{ // cajones de frutillas y tarros de leche, recién bajados
 for(const x of [2,18]){EB(x,30,14,6,'#e8f0f8');R(x,34,14,18,'#a8c4dc');R(x,34,4,18,'#f4faff');R(x+11,34,3,18,'#6a8cb0');R(x+2,28,10,3,'#6a8cb0');R(x,39,14,2,'#3a78c8');R(x,51,14,1,'#486a90')}
 R(33,29,22,23,'#e89a4a');for(let j=0;j<3;j++){R(33,30+j*8,22,6,'#f4b468');R(33,30+j*8,22,1,'#ffd898')}R(33,29,2,23,'#a85c2c');R(53,29,2,23,'#a85c2c');EB(39,35,10,10,CR);EB(41,37,6,7,'#f03c50');R(42,37,4,1,'#38b070');
 R(0,25,56,4,'#e89a4a');R(0,25,56,1,CREAM);R(0,28,56,1,'#8a4a30');
 R(21,8,32,17,'#e89a4a');for(let j=0;j<2;j++){R(21,9+j*8,32,6,'#f4b468');R(21,9+j*8,32,1,'#ffd898')}R(21,8,2,17,'#a85c2c');R(51,8,2,17,'#a85c2c');for(let i=0;i<5;i++){EB(24+i*6,12+i%2*2,5,6,'#f03c50');P(25+i*6,14+i%2*2,'#ffc0b0');R(25+i*6,11+i%2*2,3,1,'#38b070')}
 R(19,4,36,4,'#e8486a');R(19,4,36,1,CREAM);R(19,7,36,1,'#a02c50')}),pl:[[0,56,27],[19,55,48]]}],
obst:[
 {b:'rl',v:30,n:8,fps:10,x:60,f:i=>S(17,17,()=>{ // una cereza que se escapó
  const a=i*PI/4,s=sin(a),c=cos(a);EQ(1,1,15,'#b81838');EQ(1,1,13,'#f0284c');EQ(8.5-s*-4-2,8.5-c*4-2,5,'#b81838');tl('#48b058',2,8.5+s*3,8.5-c*3,8.5+s*8,8.5-c*8);EB(3,3,5,4,'#ffa8b8');P(4,4,'#ffffff');EQ(8.5-s*4-1,8.5+c*4-1,3,'#ff7088')})},
 {b:'st',x:206,hb:[15,12],f:()=>S(19,18,()=>{ // el helado que se cayó
  EB(0,12,19,6,'#ff9ac0');R(2,15,16,3,'#ff9ac0');EB(3,7,13,10,'#ff6a9c');EB(4,8,6,4,'#ffc8dc');pg('#f0a848',5,9,14,8,11,0);L(7,8,11,3,'#b86c28');L(12,8,9,4,'#b86c28');P(3,14,BL);P(14,14,'#38c8b0');P(8,14,'#ffe060');P(16,16,BL)})}
]};

/* == LA CASA DEL PASTELERO: dos hornos blancos de barro afuera, siempre prendidos, y la casa con el techo glaseado */
const horn=(X,y,q,h,k)=>{for(let j=0;j<h;j++){const a=q*Math.sqrt(1-((h-j)/h)**2);R(X-a,y-h+j,a*2,1,'#f4e0d0');R(X-a,y-h+j,a*.4,1,CR);R(X+a*.5,y-h+j,a*.5,1,'#dcbcb4')}for(let i=0;i<7;i++){const a=PI*(1.06+i*.147);EQ(X+cos(a)*(k+3)-3,y-k*.7+sin(a)*(k*.8)-2,6,i%2?FR:'#f0b070')}EB(X-k,y-k*1.5,k*2,k*2,'#5a2c34');R(X-k,y-k*.6,k*2,k*.6,'#5a2c34');EB(X-k+2,y-k*1.1,k*2-4,k*1.6,'#c84c30');con('source-atop',()=>0);EB(X-k*.6,y-k*.75,k*1.2,k*1.2,'#ffa048');R(X-k-4,y,k*2+8,k+4,'#d89888')};
const pan=(x,y,c='#d89048',w=8)=>{EB(x,y-5,w,6,c);R(x+2,y-4,1,2,CL);R(x+5,y-4,1,2,CL)};
const torta=(x,y,c,k=0)=>{R(x-6,y-1,13,1,'#b8a8c0');R(x-5,y-6,11,5,c);R(x-5,y-7,11,2,CR);for(let i=0;i<4;i++)R(x-5+i*3,y-5,2,1+i%2,CR);if(k){R(x-3,y-11,7,4,cl(c,.3));R(x-3,y-12,7,2,CR);y-=5}EQ(x-1,y-10,3,FR)};
const T2={w:320,
fondo(w){
 // el manzano, el muro bajo
 seto(252,0,60,16,'#a8d4a8');R(284,-50,6,50,CO);R(284,-50,2,50,CB);tl(CO,3,286,-44,272,-56);tl(CO,3,288,-46,302,-58);for(const [x,y,d] of [[260,-78,34],[278,-94,36],[290,-76,28],[268,-62,24]]){EQ(x,y,d,'#7cbc94')}for(const [x,y,d] of [[263,-78,24],[281,-93,26],[293,-75,18]])EQ(x,y,d,'#9cd4a8');for(let i=0;i<34;i++){const a=hs(i,1)*7,x=286+cos(a)*hs(i,2)*22,y=-74+sin(a)*hs(i,3)*18;EB(x,y,5,3,i%2?'#b8e4bc':'#6aac88')}for(const [x,y] of [[266,-66],[276,-54],[284,-82],[294,-62],[304,-70],[296,-90],[270,-76]]){EQ(x,y,5,FR);P(x+1,y+1,CR)}
 // la casa: pan de jengibre, entramado y tejado empinado con glaseado
 const c='#d89c6c';R(142,-60,104,60,c);for(let y=-58;y<0;y+=6)for(let i=0;i<10;i++)R(142+i*11+(fl(-y/6)%2?i?-5:0:0),y,5,1,i%3?os(c,.1):cl(c,.25));R(142,-7,104,7,PI1);for(let x=142;x<246;x+=12)R(x,-7,1,7,PI2);R(142,-7,104,1,PI3);
 R(136,-102,116,44,'#fbe4cc');for(const x of [136,164,192,220,248])R(x,-102,4,44,CO);R(136,-102,116,3,CO);R(136,-61,116,4,CO);R(136,-61,116,1,CB);for(const [a,b] of [[140,164],[224,248]]){tl(CO,3,a,-62,b,-82);}for(let x=140;x<250;x+=14)R(x,-57,6,5,CO);
 const t='#9c5a48';for(let j=0;j<48;j++){const q=j*1.18;R(131+q,-103-j,126-q*2,1,j%6===5?os(t,.3):t);if(j%6===0)R(131+q,-103-j,126-q*2,1,cl(t,.25));for(let x=134+j%12;x<254-q;x+=12)if(x>133+q&&j%6<5)P(x,-103-j,os(t,.3))}
 for(const s of [-1,1])for(let j=0;j<50;j++){const x=194+s*(64-j*1.18);R(x-3,-102-j,6,2,CR);P(x-s*2,-102-j,BL);if(j%7===3)R(x-s*4-1,-101-j,3,4,CR)}gota(131,-104,126,5);EQ(190,-160,8,FR);P(192,-158,CR);
 EQ(182,-138,24,CR);EQ(184,-136,20,'#ffe2a0');R(193,-136,2,20,CR);R(184,-127,20,2,CR);R(180,-114,28,3,CB);R(180,-114,28,1,CL);
 R(222,-150,14,34,'#d08c80');for(let y=-148;y<-118;y+=5)R(222,y,14,1,'#b87070');R(220,-153,18,4,CR);
 vent(170,-93,16,22,1);vent(198,-93,16,22,1);flor(167,-68,22,2);flor(195,-68,22,6);michi(177,-71,{c:0});R(228,-91,14,18,CO);R(230,-89,10,14,'#8ab4c4');tl('#c4e0e4',2,231,-77,239,-87);
 cart(W3('PASTELES','CAKES','BOLOS'),176,-51,'#4a8478');
 // la vidriera de las tortas y la puerta
 toldo(148,-37,58,'#f0b050',7);R(148,-31,58,19,'#fff0cc');R(146,-14,62,3,CO);R(146,-14,62,1,CL);R(148,-23,58,1,CO);for(let i=0;i<5;i++){torta(155+i*11,-14,[RS,'#a86c50',ME,AM,VI][i])}for(let i=0;i<6;i++)pan(150+i*9,-23,i%2?'#e0a058':'#c87c40',7);R(148,-11,58,4,'#c88860');
 EB(215,-41,22,22,CR);R(215,-31,22,31,CR);EB(217,-39,18,18,'#5a9c8c');R(217,-30,18,30,'#5a9c8c');for(const x of [217,226])R(x,-30,1,30,MO);EQ(222,-35,8,'#ffe2a0');P(232,-15,AM);R(213,-2,26,2,PI2);
 for(const [x,k] of [[208,1],[241,0]]){R(x-3,-9,8,9,'#d08868');R(x-4,-10,10,2,CL);EQ(x-4,-21,10,k?RS:'#a8d4a8');EQ(x-2,-20,5,k?PI3:'#c8e8c4')}
 vec(163,0,{ni:1,c:CE,p:2,h:FR,ht:1,br:[[-3,2],[4,2]]});vec(176,0,{ni:1,c:AM,p:0,la:1,pe:2,d:-1,br:[[-4,2],[4,9]]});
 // los hornos sobre su mesada de piedra, con la leña guardada abajo
 R(4,-100,4,100,CO);R(112,-100,4,100,CO);R(4,-100,1,100,CB);R(112,-100,1,100,CB);
 R(82,-92,9,40,'#dcbcb4');R(82,-92,3,40,CR);R(80,-94,13,3,PI2);R(34,-118,12,56,'#e4c8bc');R(34,-118,4,56,CR);R(31,-121,18,4,PI2);R(31,-121,18,1,PI3);
 horn(40,-26,32,42,13);horn(88,-26,20,27,8);R(8,-26,104,26,PI1);for(let j=0;j<4;j++)for(let i=0;i<9;i++)R(8+i*13-j%2*6,-20+j*6,12,5,(i+j)%3?os(PI1,.06):cl(PI1,.25));R(5,-27,110,4,CR);R(5,-24,110,1,PI2);
 for(const [x,q] of [[16,34],[66,28]]){R(x,-17,q,17,'#6a3c44');EB(x,-21,q,10,'#6a3c44');for(let j=0;j<3;j++)for(let i=0;i<q/6-1;i++){EQ(x+1+i*6+j%2*2,-6-j*5,6,CB);EQ(x+3+i*6+j%2*2,-4-j*5,2,CL)}}
 // el alero de tejas, detrás de las chimeneas no: las chimeneas lo atraviesan
 pg('#c87868',0,-92,8,-104,112,-104,120,-92);for(let x=4;x<116;x+=6)R(x,-103,1,11,'#a85c5c');for(let i=0;i<20;i++)EB(i*6,-95,6,6,i%2?'#d88c78':'#c87868');R(8,-105,104,1,'#e8a890');for(const [x,q,h] of [[34,12,16],[82,9,8]]){R(x,-104-h+2,q,h-2,'#e4c8bc');R(x,-104-h+2,q*.3,h-2,CR)}R(31,-121,18,4,PI2);R(31,-121,18,1,PI3);R(79,-112,15,3,PI2);R(79,-112,15,1,PI3);dorm(62,-104,4);
 for(let i=0;i<4;i++){pan(60+i*5-i%2,-27-i%2*4,i%2?'#e0a058':'#c87c40')}for(const [x,q] of [[14,14],[22,10],[100,9],[106,13]]){R(x,-89,1,q-6,CO);EQ(x-2,-84+q-8,6,'#b86848');EQ(x-1,-83+q-8,4,'#d88860')}
 aire(w)},
vivo(w,t){const n=fl(t*6)%3,k=fl(t*1.1)%4;
 Z('fue',[n,3],27,-46,72,20,i=>{for(const [x,q] of [[4,3],[9,6],[14,4],[18,7],[57,4],[61,6],[65,3]]){const h=q+(x+i*3)%4;pg('#ffd060',x,20,x+2,20-h,x+4,20);R(x+1,18,2,2,CR)}});
 Z('pal',[[0,1,2,1][k],3],96,-26,46,26,i=>{const a=[0,3,7][i];vec(30-a,26,{c:'#f4e4d4',m:FR,p:1,h:BL,bi:1,pe:1,d:-1,br:[[-8,9],[-5,13]]});L(6-a+4,14,30-a,18,CB,2);R(2-a+4,12,8,2,CL);if(i<2)pan(5-a+3,13)}); // mete el pan con la pala
 for(let i=0;i<7;i++){const q=(t*.16+i/7)%1,b=i%2;Z('hu',[min(4,fl(q*5)),5],(b?87:40)+sin(q*4+i)*4+q*8-8,(b?-116:-126)-q*30,17,17,j=>{const d=5+j*2.5;EQ(8-d/2,8-d/2,d,'#ffffff'+['b0','98','78','50','28'][j])})}
 Z('mano',[fl(t*1.7)%2,2],196,-98,20,28,i=>{vec(10,30,{c:RS,p:3,pe:0,ro:1,br:[[-4,12],[7,i?1:4]]})})},
piezas:[{x:254,f:()=>S(58,53,()=>{ // la leña partida, en dos pilas con tablones
 const le=(x,y,d)=>{EQ(x,y,d,'#8a4428');EQ(x+1,y+1,d-2,'#d8945c');EQ(x+3,y+3,d-6,'#a86438');EQ(x+4,y+4,d-8,'#e8b078');L(x+d/2,y+d/2,x+d-3,y+2,'#8a4428');P(x+2,y+3,'#f4c898')};
 R(1,30,56,22,'#6a3020');for(let j=0;j<2;j++)for(let i=0;i<5;i++)le(2+i*11-j+(i+j)%2,30+j*11,11-(i+j)%3);R(0,26,58,4,'#38a890');R(0,26,58,1,CREAM);R(0,29,58,1,'#1f6a60');for(const x of [1,54])R(x,30,3,23,'#38a890');
 R(1,9,30,16,'#6a3020');for(const y of [9,17]){R(3,y,24,8,'#a05830');R(3,y,24,2,'#d08c54');for(let i=0;i<4;i++)R(5+i*5,y+3+i%2*2,4,1,'#6a3020');le(23,y,8)}R(0,5,33,4,'#e8486a');R(0,5,33,1,CREAM);R(0,8,33,1,'#a02c50');
 R(39,20,12,2,'#c8d8e8');pg('#e8f0f8',46,14,54,15,54,24,47,22);L(38,22,48,18,'#b86c38',3)}),pl:[[0,58,28],[0,33,49]]}],
obst:[
 {b:'wk',v:27,n:2,fps:6,x:110,hb:[17,13],f:i=>S(22,16,()=>{ // un chanchito que siguió el olor
  const c='#ff8ab0',s='#d04c80';for(const [x,q] of [[5,i],[8,1-i],[15,i],[18,1-i]])R(x-q,11,2,5,q?s:c);EB(4,2,17,12,c);EB(7,3,11,4,'#ffc4d8');EB(0,1,11,11,c);pg(s,3,3,4,-1,7,2);pg(s,7,2,10,-1,10,4);EB(-1,5,5,5,s);P(0,7,INK);P(2,7,INK);R(4,4,2,2,INK);P(4,4,BL);R(9,3,3,10,'#3a8ae0');R(9,3,3,1,'#a8d4ff');tl(s,1,20,6,22,5-i,20,3)})},
 {b:'st',x:200,hb:[18,12],f:()=>S(22,14,()=>{ // tarta de cereza, enfriándose en el camino
  EB(1,1,20,9,'#f0a848');for(let i=0;i<4;i++)EB(3+i*4,0,5,5,'#e02848');for(let i=0;i<4;i++)L(3+i*5,1,5+i*5,5,'#ffd080');R(1,6,20,3,'#f0a848');for(let i=0;i<5;i++)R(2+i*4,6,2,2,'#ffd898');pg('#40b8d8',1,9,21,9,18,14,4,14);R(1,9,20,1,'#b0ecff');R(4,13,14,1,'#2478a0')})}
]};

/* == EL VIVERO DE ALGODÓN DE AZÚCAR: el invernadero de vidrio, los almácigos afuera y el tanque de agua dulce */
const AC=[RS,CE,'#f8e0a0','#c8b0e8'];
const copo=(x,y,d,c,s=0)=>{for(let i=0;i<5;i++){const a=i*1.257+s;EQ(x+cos(a)*d*.24-d*.32,y+sin(a)*d*.2-d*.32,d*.64,os(c,.1))}EQ(x-d*.4,y-d*.42,d*.72,c);EB(x-d*.3,y-d*.38,d*.42,d*.3,cl(c,.55))};
const mata=(x,y,h,c,s=0)=>{tl('#9c6c54',2,x,y,x+hs(s,1)*3-1,y-h*.6);L(x,y-h*.35,x-5,y-h*.6,'#9c6c54');L(x,y-h*.3,x+5,y-h*.55,'#9c6c54');EB(x-6,y-5,6,3,'#7cb88c');EB(x+1,y-6,6,3,'#94cc9c');copo(x-5,y-h*.62,h*.36,c,s);copo(x+6,y-h*.58,h*.34,c,s+1);copo(x,y-h*.84,h*.48,c,s+2)};
const tierra=(x,y,w,c=CB)=>{EB(x+1,y-9,w-2,6,CO);R(x,y-6,w,6,c);R(x,y-6,w,1,cl(c,.4));for(let i=8;i<w;i+=16)R(x+i,y-5,1,5,os(c))};
const T3={w:320,
fondo(w){
 // los almácigos: tres filas de matas, de chicas a listas para juntar
 seto(0,0,72,15,'#a8d4a8');R(12,-89,59,3,CO);for(const x of [14,67]){R(x,-88,3,88,CO);R(x,-88,1,88,CB)}for(let i=0;i<4;i++)mata(8+i*19,-14,38+hs(i,4)*9,AC[(i+1)%4],i);tierra(0,-9,74,'#b87c60');for(let i=0;i<3;i++)mata(12+i*22,-5,24+i*2,AC[i%4],i+7);tierra(2,0,66);
 cart(W3('VIVERO','NURSERY','VIVEIRO'),42,-86,'#4a8478');
 // el tanque de agua, un copo grande atrás
 for(const x of [238,262,288]){R(x,-66,4,66,CO);R(x,-66,1,66,CB)}tl(CO,2,240,-10,288,-56);tl(CO,2,290,-10,242,-56);R(234,-68,62,4,CB);R(234,-68,62,1,CL);for(let j=0;j<38;j++){const q=26+sin(j/38*PI)*2;for(let i=0;i<9;i++)R(265-q+i*q*2/9,-68-38+j,q*2/9+1,1,i%2?'#c88c6c':i<4?'#dca888':'#b87c60')}for(const y of [-101,-88,-74]){R(238,y,54,2,PI2);R(238,y,54,1,PI3)}pg('#8cc0b8',233,-106,265,-126,297,-106);pg('#a8dcd0',233,-106,265,-126,258,-106);gota(233,-108,64,9,CR);EQ(262,-131,6,AM);R(250,-86,6,13,CR);R(251,-83,4,9,CE);
 tl(PI2,4,238,-78,226,-78,226,-24,214,-24);tl(PI3,1,237,-79,225,-79,225,-24);EQ(222,-52,8,FR);EQ(224,-50,4,CR);
 mata(306,-4,62,RS,3);mata(304,-1,30,'#c8b0e8',5);tierra(296,0,22);
 // el invernadero: zócalo, vidrio y hierro blanco
 const X=147,Y=-58,q=68,h=52,al=x=>Y-h*Math.sqrt(max(0,1-((x-X)/q)**2)),HI='#fff4f4',HS='#d8b8cc';
 for(let x=X-q;x<X+q;x++){const y=rd(al(x+.5));R(x,y,1,-y-10,'#d4f0ec');R(x,-46,1,34,'#c0e4dc')}
 // adentro: canteros en escalera, canastos y las matas de colores
 for(let i=0;i<7;i++)mata(92+i*18.5,-30,44+sin(i/6*PI)*16,AC[i%4],i+2);R(84,-32,126,4,CB);R(84,-32,126,1,CL);for(let i=0;i<8;i++){const x=88+i*15.5;R(x,-39,9,7,i%2?'#d08868':'#e0a080');R(x-1,-40,11,2,CL)}
 R(84,-28,126,18,'#a4d0c4');for(let i=0;i<6;i++)if(i!==3)mata(94+i*21,-12,18,AC[(i+2)%4],i+11);
 for(const [x,l,c] of [[114,18,0],[147,14,2],[180,18,1]]){const y=rd(al(x));R(x,y,1,l,HS);pg(CB,x-6,y+l,x+7,y+l,x+4,y+l+6,x-3,y+l+6);copo(x,y+l-2,13,AC[c],c)}
 // reflejos y hierros
 for(const [a,b] of [[96,14],[120,6],[168,16],[192,5]])pg('#ffffff38',a,-12,a+b,-12,a+b+24,-66,a+24,-66);
 for(let x=X-q;x<=X+q;x+=17){const y=x===X-q||x===X+q?Y:rd(al(x));R(x-1,y,2,-y-10,HI);P(x+1,y+1,HS)}for(const y of [Y,-34])R(X-q,y,q*2,2,HI),R(X-q,y+2,q*2,1,HS);{const a=rd(q*Math.sqrt(1-(26/h)**2));R(X-a,Y-26,a*2,1,HI)}
 for(let x=X-q-1;x<X+q+1;x++){const y=rd(al(x+.5)),y2=rd(al(x+1.5));R(x,min(y,y2)-2,1,abs(y-y2)+3,HI)}R(X-14,-121,28,12,HI);for(let i=0;i<4;i++)R(X-12+i*6.5,-119,5,8,'#a8dcd8');pg('#e8849c',X-18,-121,X,-131,X+18,-121);R(X-18,-121,36,1,FO);R(X,-138,1,8,CO);pg(AM,X+1,-138,X+9,-135,X+1,-133);
 R(X-q-3,-12,q*2+6,12,PI1);for(let j=0;j<2;j++)for(let i=0;i<12;i++)R(X-q-3+i*12+j*5,-11+j*6,min(11,X+q+3-(X-q-3+i*12+j*5)),5,(i+j)%3?PI1:PI3);R(X-q-4,-13,q*2+8,2,PI3);
 // la puerta abierta, y la jardinera en la entrada
 R(134,-45,28,45,HI);R(136,-43,24,43,'#a4d0c4');mata(142,-4,26,CE,4);R(136,-5,24,5,CB);R(136,-5,24,1,CL);R(161,-43,10,43,HI);R(163,-41,6,22,'#d4f0ec');R(163,-16,6,12,RS);
 for(const [x,c] of [[88,2],[104,0],[196,1],[210,3]]){pg('#d08868',x-5,-8,x+6,-8,x+4,0,x-3,0);R(x-6,-9,13,2,CL);copo(x,-14,13,AC[c],x)}
 vec(182,0,{c:VI,m:CR,p:2,pe:4,ro:1,an:1,f:'#7a6898',br:[[-5,13],[7,9]]});tl('#e8d0a8',2,190,-14,192,-20);copo(193,-25,11,RS,1);michi(120,0,{c:4});
 aire(w)},
vivo(w,t){const n=fl(t*3)%3,k=fl(t*1.2)%3;
 Z('jun',[k,3],64,-34,36,34,i=>{vec(16,34,{c:'#f0b060',m:'#7cb88c',p:0,pe:2,la:1,h:CR,ht:2,d:-1,br:[[-8,i===1?4:8],[5,13]]});const y=i===1?14:18;tl('#e8d0a8',2,8,y+3,5,y-5);copo(5,y-7,6+i*3,RS,i)}); // enrosca el copo en su palito
 Z('reg',[n,3],146,-32,30,30,i=>{vec(9,31,{c:MO,m:CR,p:2,pe:1,h:'#f0c860',ht:2,br:[[-4,13],[8,11]]});R(15,18,8,7,'#8ab4d8');R(15,18,8,1,BL);tl('#8ab4d8',2,22,22,26,18);for(let j=0;j<4;j++)R(25+j%2*2,20+(j*3+i*2)%10,1,2,CE)});
 for(let i=0;i<9;i++){const q=(t*.09+i/9)%1,x=90+hs(i,8)*120+sin(t+i*2)*7+q*14;Z('pel',[i%3,3],x,-112-q*34,6,5,j=>{EB(0,1,5,4,AC[j]+'d0');P(1,1,BL)})} // pelusas dulces que se escapan por el techo
 Z('ve',[fl(t*4)%2,2],147,-139,12,8,i=>pg(AM,1,0,10,i?2:4,1,6));
 const q=(t*.8)%1;R(226,-20+q*18,1,3,CE);if(q>.8)R(224,-1,5,1,CE)},
piezas:[{x:234,f:()=>S(58,52,()=>{ // la estantería de los plantines, en escalón
 for(const x of [1,53]){R(x,30,4,22,'#2f9a78');R(x,30,1,22,'#8ae8c0')}const mac=(x,y,c)=>{R(x+3,y-3,2,4,'#2f7a50');R(x,y-1,3,2,'#58d078');R(x+5,y-2,3,2,'#58d078');EB(x-1,y-8,5,5,c);EB(x+4,y-8,5,5,c);EB(x+1,y-10,6,6,c);R(x+2,y-9,2,2,CREAM);R(x,y+1,8,5,'#d8602c');R(x-1,y+1,10,2,'#ffa868')};
 R(3,46,52,3,'#2f9a78');for(const [x,c] of [[8,'#ff7ab0'],[24,'#58c0f0'],[40,'#ffd048']])mac(x,40,c);
 R(0,26,58,4,'#3cb890');R(0,26,58,1,CREAM);R(0,29,58,1,'#1f6a5c');for(const x of [25,53])R(x,8,3,18,'#2f9a78');for(const [x,c] of [[30,'#ffd048'],[42,'#ff7ab0']])mac(x,20,c);mac(6,20,'#b088f0');
 R(23,4,35,4,'#3cb890');R(23,4,35,1,CREAM);R(23,7,35,1,'#1f6a5c')}),pl:[[0,58,26],[23,58,48]]}],
obst:[
 {b:'wk',v:20,n:2,fps:4,x:90,hb:[15,12],f:i=>S(19,15,()=>{ // la rana del estanque, de paseo
  const c='#48c850',s='#208838',y=i?0:2;EB(6,y+3,13,10,c);EB(12,y+6,7,8,s);EB(0,y+2,11,10,c);EQ(1,y-1,5,c);EQ(6,y-1,5,c);R(2,y,2,3,INK);R(7,y,2,3,INK);P(2,y,BL);P(7,y,BL);EB(2,y+7,8,5,'#d8f8a0');R(1,y+7,7,1,s);R(1,13,6,2,s);R(12,13,7,2,s);EB(13,y+4,3,2,'#a0f090')})},
 {b:'st',x:200,hb:[17,13],f:()=>S(22,17,()=>{ // regadera olvidada
  tl('#2858b8',2,12,2,17,1,20,5,18,12);R(6,5,12,12,'#3c80f0');EB(6,2,12,6,'#3c80f0');R(6,6,3,11,'#a8d0ff');R(15,6,3,11,'#2858b8');EB(8,3,8,3,'#1c3878');tl('#3c80f0',3,7,13,2,6);pg('#ffd048',-1,5,4,2,3,7);R(9,9,5,5,'#ffd048');P(11,11,'#e8486a')})}
]};
calleSecreta(28,{tramos:[T1,T2,T3],
 cruce:{t:'fija',n:2,f:w=>S(w,22,()=>{ // tablón de turrón sobre dos barquillos, con almendras y borde de chocolate
  for(const x of [rd(w*.22),rd(w*.78)])for(let j=0;j<14;j++){const q=6-j*.42;for(let i=-q;i<q;i++)P(x+i,8+j,(fl(x+i)+j)%4===0||(fl(x+i)-j+40)%4===0?'#b86c28':'#f0a848')}
  R(0,0,w,9,'#f8d8a0');R(0,0,w,1,CREAM);R(0,1,w,1,'#fff0c8');R(0,6,w,3,'#8a4428');for(let x=1;x<w-2;x+=6)R(x,8,3,2,'#8a4428');R(0,6,w,1,'#c87848');for(let x=4,i=0;x<w-5;x+=8,i++){EB(x,2+i%2,4,3,i%3===2?'#78c068':'#c87838');P(x+1,2+i%2,i%3===2?'#c0e8a0':'#f0b070')}
 })}});
}

camino(28, { st: 'fabrica', say: ['LA FÁBRICA DE DULCES', 'THE CANDY WORKS', 'A FÁBRICA DE DOCES'], cartel: [['DULCES', 'SWEETS', 'DOCES'], '#8a4e50', '#d88a4a', '#7ad0b0'], base: '#5a342c', bajo: '#4a2c34',
  salida: () => RK.salida({ wall: '#c07868', line: '#8a4e50', cap: '#d88a4a', capS: '#a05c34', frame: '#fff0d4', door: '#d8486a', plain: 1 }),
  p: .92, max: 4, secs: 32, aire: .88, inicio: 'azucar', final: 'despacho', mazo: ['calderas', 'moldes', 'horno', 'envoltura', 'algodon', 'sabores'], foto: ['calderas', 20], ...DUL });

