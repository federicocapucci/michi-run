'use strict';
/* ============ Bahía Coral: el galeón hundido. Dibujos en BAH.esc.<id>, la calle y el alta al final (motor: 99-caminos y 99-mecanicas) ============ */
const BAH = { esc: {} };
/* ============ Bahía Coral, camino «El naufragio»: cubierta (inicio), jarcia (nado), camarote y bodega ============ */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+5.7)*43758.5453;return q-fl(q)},rz=Math.sqrt;
const pon=(k,x,y,w,h,f)=>g.drawImage(memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h);f()})),rd(x)-(w>>1),rd(y)-h); // pose horneada: x al centro, y al pie
const NT=(e,n,p)=>words280(e,n,p);
const MA='#96684a',MO='#54403a',CL='#c08e5e',CO='#f07a6a',NA='#f8b06a',AL='#3a8a5a',LZ='#8af0d0',BR='#c89a50',CR='#f4ecd0',LU='#ffe0a0',VI='#9a6ab8',RS='#e88ab0',AZ='#3a7ab8',SO='#c4a878',HU='#2e2a40',TU='#5ab0a0',BL='#ffffff',AO='#ffcf42',GR='#ffd860',RO='#ff5a48',CF='#8a4a30',SK=SKINS,CZ='#c86a3a',CN='#e8e0d8';
const no=(c,k=.3)=>mix(c,'#0e3458',k),ag=(c,k=.3)=>mix(c,'#3aa8b8',k); // sombra azul y velo de agua
const BO=no(BR,.3),BS=no(BR,.2),BC=lt(BR,.4),MS=no(MA,.2),CC=lt(CL,.4),SS=no(SO,.4),AS=no(AZ,.4),V9='#5a9a6a'; // sombras y brillos de siempre
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q};
const agua=(w,k='30')=>encima(()=>R(-30,-280,w+60,460,'#2a9ab0'+k)); // el agua entre el decorado y nosotros
const rayo=(x,y,a,l,d=-.5,k='1c')=>encima(()=>{pg('#d8fff0'+k,x,y,x+a,y,x+a*1.7+d*l,y+l,x+d*l-a*.3,y+l);pg('#d8fff0'+k,x+a*.3,y,x+a*.7,y,x+a+d*l,y+l,x+a*.2+d*l,y+l)}); // sol que baja del techo del mar
const velo=(x,y,w,h)=>{for(let i=0;i<4;i++)R(x-6+i*3,y-6+i*3,w+12-i*6,h+6-i*3,'#9ae4e018')};
const spr=(s,x,y,c)=>s.split('|').forEach((l,j)=>[...l].forEach((q,i)=>{if(c[q])P(x+i,y+j,c[q])}));
/* ---------- madera, sogas y bronce ---------- */
const casco=(x,y,w,h,c=MA,s=7)=>{for(let j=0,k=0;j<h;j+=s,k++){const n=min(s,h-j);R(x,y+j,w,n,k%3===1?no(c,.08):c);for(let i=-hs(k,x)*40;i<w;i+=34+hs(k,i)*26){const a=max(0,i),b=min(w,i+30);if(hs(i,k)>.6&&b>a)R(x+a,y+j,b-a,n,lt(c,.07));if(i>0&&i<w-1){R(x+i,y+j,1,n,no(c,.42));P(x+i-2,y+j+n/2,no(c,.5));if(i<w-4)P(x+i+2,y+j+n/2,no(c,.5))}if(b-a>14)R(x+a+4+hs(i,3)*8,y+j+3,5+hs(i,4)*7,1,no(c,.16))}R(x,y+j,w,1,lt(c,.13));R(x,y+j+n-1,w,1,no(c,.4))}};
const pared=(x,y,w,h,c=MA,s=6)=>{for(let i=0;i<w;i+=s){const n=min(s,w-i),q=hs(i,y);R(x+i,y,n,h,q>.66?lt(c,.08):q<.25?no(c,.1):c);R(x+i,y,1,h,no(c,.34));R(x+i+2,y+hs(i,2)*h*.7,1,min(7,h/3),no(c,.18))}};
const tab=(x,y,w,h=4,c=CL)=>{R(x,y,w,h,c);R(x,y,w,1,lt(c,.35));if(h>2)R(x,y+h-1,w,1,no(c,.42))};
const pos=(x,y0,y1,w=4,c=MA)=>{R(x,y0,w,y1-y0,c);R(x,y0,max(1,w>>2),y1-y0,lt(c,.28));const s=max(1,rd(w*.3));if(w>2)R(x+w-s,y0,s,y1-y0,no(c,.32));for(let y=y0+7;y<y1-5;y+=15)R(x+rd(w*.4),y+hs(y,x)*6,1,5,no(c,.25))};
const zun=(x,y,w,h=3,c=BR)=>{R(x-1,y,w+2,h,c);R(x-1,y,w+2,1,lt(c,.4));R(x+w-2,y+1,3,h-1,no(c,.35))};
const soga=(x0,y0,x1,y1,b=5,c=SO,k=1)=>{const l=[];for(let i=0;i<=12;i++){const u=i/12;l.push([x0+(x1-x0)*u,y0+(y1-y0)*u+b*4*u*(1-u)])}TL(l,c,k)};
const sobre=(x0,y0,x1,y1,b,n,f)=>{for(let i=1;i<n;i++){const u=i/n;f(x0+(x1-x0)*u,y0+(y1-y0)*u+b*4*u*(1-u),i)}}; // lo que va colgado de una soga
const car=(s,x,y,c=no(AZ,.35),f=CR,k=1)=>{const w=tw(s,k)+10,a=rd(x-w/2),h=5*k+7;R(a-2,y-2,w+4,h+4,BO);R(a-2,y-2,w+4,1,lt(BR,.3));R(a,y,w,h,c);R(a,y,w,1,lt(c,.18));for(const q of [a-1,a+w])P(q,y+h/2,LU);txt(s,x,y+(k>1?4:4),f,k,.5)};
const luz=(x,y,r=13,c=LU)=>{for(const [k,a] of [[1,'16'],[.68,'20'],[.4,'30']])EB(x-r*k,y-r*k,r*2*k,r*2*k,c+a)};
const far=(x,y,r=13,c=LU)=>{luz(x,y+5,r,c);R(x-1,y-3,2,3,BO);tab(x-3,y,7,2,BR);R(x-3,y+2,7,7,lt(c,.35));R(x-1,y+4,3,4,BL);R(x-3,y+2,1,7,BR);R(x+3,y+2,1,7,BS);R(x-3,y+9,7,2,BS);P(x,y+11,BR)};
/* ---------- jardín del fondo ---------- */
const rama=(x,y,h,c=CO)=>{const o=no(c,.22);L(x,y,x,y-h*.5,o,3);for(let i=0;i<5;i++){const a=(i-2)*.42+hs(i,x)*.12,l=h*(.62-abs(i-2)*.05),bx=x+(i-2)*1.2,by=y-h*(.24+.06*(2-abs(i-2)));const ex=bx+sin(a)*l,ey=by-cos(a)*l;L(bx,by,ex,ey,i%2?o:c,2);const mx=(bx+ex)/2,my=(by+ey)/2;L(mx,my,mx+(i%2?3:-3)*h/18,my-h*.22,c,1);R(ex,ey-1,2,2,lt(c,.45))}};
const cer=(x,y,r,c=NA)=>{for(let j=0;j<=r;j++){const m=rd(r*1.25*rz(1-(j/(r+.5))**2));for(let i=-m;i<m;i++){const v=sin(i*1.1+sin(j*1.3+x)*1.7)+cos(j*1.2+i*.3);P(x+i,y-j,v>.75?no(c,.22):i<-m*.3&&j>r*.4?lt(c,.24):i>m*.5?no(c,.14):c)}}};
const tubos=(x,y,c=NA)=>[[-6,13],[-1,19],[4,10]].forEach(([a,h])=>{R(x+a,y-h,5,h,c);R(x+a,y-h,1,h,lt(c,.3));R(x+a+4,y-h,1,h,no(c,.25));EB(x+a,y-h-1,5,3,lt(c,.3));R(x+a+1,y-h,3,1,no(c,.55))});
const alga=(x,y,h,c=AL,s=0)=>{const l=[];for(let i=0;i<=h;i+=3){const q=x+2.4*sin(i*.22+s+x);l.push([q,y-i]);if(i%6===3)pg(i%12===3?lt(c,.14):no(c,.12),q,y-i,q+(i%12===3?5:-5),y-i-4,q,y-i-3)}TL(l,no(c,.1),2)};
const anem=(x,y,c=RS)=>{R(x-4,y-4,9,4,no(c,.3));R(x-3,y-5,7,2,c);for(let i=0;i<7;i++){const a=x-5+i*1.7,h=6+hs(i,x)*4;L(x-3+i,y-4,a,y-h,i%2?c:lt(c,.2));P(a,y-h-1,lt(c,.65))}};
const estre=(x,y,c=NA)=>spr('...#...|...#...|#######|.#####.|..###..|.##.##.|.#...#.',x-3,y-3,{'#':c});
const lapa=(x,y)=>{R(x,y,3,2,'#c8c4b8');P(x+1,y,HU);P(x+2,y+1,'#8a8a90')};
const canto=(x,y,n)=>{for(let i=0;i<n;i++)[(a)=>rama(a,y,13+hs(i,x)*6,[CO,RS,NA][i%3]),(a)=>cer(a,y,5+hs(i,x)*3,[NA,'#d8c070',RS][i%3]),(a)=>anem(a,y,[RS,VI,NA][i%3]),(a)=>tubos(a,y,['#e87a9a','#e8c060'][i%2])][fl(hs(i,x+2)*4)](x+i*14)}; // cantero de corales surtidos
/* ---------- los vecinos: buzos de campana de vidrio, pulpos, cangrejos, tortugas ---------- */
// p piel, t traje, b pantalón, pelo, largo, g gorro, br brazos (mano respecto del hombro), sit, d hacia dónde mira, a delantal
const gente=(x,y,o={})=>{const d=o.d||1,p=o.p||SK[0],t=o.t||AZ,b=o.b||no(t,.35),h=o.sit?17:21,T=y-h,q=o.pelo||'#6a4438',m=d>0?0:1;
 if(o.sit){R(x-(d>0?2:6),y-5,9,3,b);R(x+d*5-(m?0:1),y-4,2,4,b);R(x+d*5-1,y-1,4,1,NA)}else{R(x-3,y-7,3,7,no(b,.2));R(x+1,y-7,3,7,b);R(x-4+(m?-1:0),y-1,4,1,NA);R(x+1+(m?-1:0),y-1,4,1,NA)}
 R(x-3,T+8,7,7,t);R(x+(m?-3:2),T+8,2,7,no(t,.22));R(x-3,T+12,7,1,lt(t,.35));if(o.a){R(x-2+d,T+9,5,8,o.a);R(x-2+d,T+9,5,1,lt(o.a,.4))}
 if(o.largo)R(x-4+(m?6:0),T+2,3,6,q);EB(x-3,T,7,8,p);R(x-3,T,7,2,q);R(x-2,T-1,5,1,q);R(x-3+(m?6:0),T,1,5,q);P(x+d,T+4,INK);P(x+d*3,T+4,INK);P(x+d*2,T+6,no(p,.4));if(o.bar)R(x+(m?-3:0),T+5,4,3,o.bar);if(o.g){R(x-3,T-2,7,3,o.g);R(x+(m?-5:2),T,4,1,no(o.g,.3))}
 EB(x-5,T-3,11,12,'#c8fcff2c');for(const [a,c] of [[-3,1],[-4,2],[-4,3]])P(x+a,T+c-2,'#ffffffc0');P(x+4,T+6,'#ffffff70');tab(x-4,T+7,9,2,BR);
 (o.br||[[-2,6],[2,6]]).forEach((e,i)=>{const a=x+(i?3:-3);L(a,T+9,a+e[0],T+9+e[1],i?lt(t,.12):no(t,.12),2);R(a+e[0],T+9+e[1],2,2,p)})};
const nada=(x,y,o={})=>{const d=o.d||1,p=o.p||SK[0],t=o.t||CO,n=o.n||0,X=(a,w)=>d>0?x+a:x-a-w+1; // buzo nadando
 R(X(-10,7),y+n,7,2,no(t,.3));R(X(-10,7),y+2-n,7,2,no(t,.15));pg(NA,x-d*10,y+n,x-d*16,y-2+n*2,x-d*15,y+3+n);pg(NA,x-d*10,y+3-n,x-d*16,y+6-n*2,x-d*15,y+1-n);
 R(X(-4,8),y-1,8,5,t);R(X(-4,8),y-1,8,1,lt(t,.35));EB(X(4,7),y-3,7,7,p);R(X(4,3),y-3,3,5,o.pelo||'#6a4438');R(X(5,5),y-3,5,2,o.pelo||'#6a4438');P(x+d*8,y,INK);EB(X(2,11),y-5,11,11,'#c8fcff2c');P(X(5,1),y-4,'#ffffffc0');R(X(3,2),y-3,2,7,BR);L(x+d*2,y+3,x+d*(9+n),y+6-n*2,p,2)};
const pulpo=(x,y,o={})=>{const c=o.c||'#d8607a',s=no(c,.24),d=o.d||1,k=o.k||0;for(let i=0;i<6;i++){const a=x-5+i*2,b=x-8+i*3.2;if(o.br&&(i===5||i===0))continue;tl(i%2?c:s,2,a,y-6,a+(i-2.5)*.5,y-3,b+(k&&i%2?1:0),y-1);P(b+(i<3?-1:1),y-2,c)}EB(x-6,y-14,13,11,s);EB(x-6,y-15,12,11,c);EB(x-4,y-14,5,4,lt(c,.35));for(const a of [0,4]){R(x+d*a-(d>0?1:1),y-9,3,3,'#fff8ec');R(x+d*a-(d>0?0:1),y-8,2,2,INK)}R(x+d*2-1,y-5,3,1,no(c,.5));for(let i=0;i<3;i++)P(x-4+i,y-7+i%2,lt(c,.5));
 (o.br||[]).forEach((e,i)=>{const a=x+(i%2?5:-5);tl(i%2?c:s,2,a,y-6,(a+e[0]+x)/2+(e[2]||0),y-6+(e[1]+6)/2,x+e[0],y+e[1])});if(o.g){R(x-5,y-16,10,3,o.g);R(x-3,y-18,6,3,o.g);R(x-5,y-14,10,1,no(o.g,.3))}};
const cang=(x,y,o={})=>{const c=o.c||'#e8604c',s=no(c,.26),k=o.k||0;for(let i=0;i<3;i++){L(x-4,y-4,x-8+i*2,y-1+(i+k)%2,s);L(x+4,y-4,x+8-i*2,y-1+(i+k+1)%2,s)}EB(x-6,y-8,13,7,c);R(x-3,y-7,5,1,lt(c,.45));R(x-3,y-3,7,1,s);for(const [a,b] of [[-10,o.up?-13:-9],[6,o.up2?-13:-9]]){L(x+(a<0?-5:5),y-5,x+a+2,y+b+4,s,2);EB(x+a,y+b,5,5,c);P(x+a+2,y+b,no(c,.6));P(x+a+1,y+b+1,lt(c,.5))}for(const a of [-3,2]){R(x+a,y-10,2,3,'#fff8ec');P(x+a,y-9,INK)}if(o.g){R(x-4,y-12,9,2,o.g);R(x-3,y-13,7,1,o.g);R(x-5,y-10,4,1,no(o.g,.3))}};
const PE='...###....#|.#######.##|#o#######b#|b########b#|.#######.##|...###....#',pez=(x,y,c=NA,d=-1,b)=>{const q=PE.split('|');q.forEach((l,j)=>[...l].forEach((e,i)=>{if(e!=='.')P(x+(d<0?i-5:5-i),y+j-3,e==='o'?INK:e==='b'?b||no(c,.25):j<2?lt(c,.3):c)}))};
const pecito=(x,y,c=NA,d=-1)=>{R(x-2,y-1,5,2,c);R(x-1,y-2,3,1,lt(c,.3));P(x+d*2,y-1,INK);R(x-d*3-(d<0?0:1),y-2,2,4,no(c,.15))};
const cabal=(x,y,c=NA,d=1)=>spr(d>0?'..##...|.####..|.##o###|.####..|##b#...|##bb...|.#bb...|.###...|..##...|...#.#.|...###.':'...##..|..####.|###o##.|..####.|...#b##|...bb##|...bb#.|...###.|...##..|.#.#...|.###...',x-3,y-11,{'#':c,o:INK,b:lt(c,.4)});
const cara=(x,y,o={})=>{const c=o.c||'#e08aa8',b=o.b||'#d8c0a0',d=o.d||-1,X=(a,w)=>d<0?x+a:x-a-w+1;EB(X(-8,17),y-4,17,4,b);R(X(-9,5),y-8,5,6,b);P(X(-9,1),y-10,b);L(x+d*8,y-8,x+d*10,y-11,b);L(x+d*6,y-8,x+d*6,y-11,b);P(x+d*10,y-12,INK);P(x+d*6,y-12,INK);P(x+d*8,y-4,no(b,.5));EB(x-4+(d<0?1:-1),y-12,11,11,no(c,.2));EB(x-4+(d<0?1:-1),y-12,10,10,c);EB(x-2+(d<0?1:-1),y-10,6,6,lt(c,.35));EB(x-1+(d<0?1:-1),y-8,3,3,no(c,.35))}; // caracol
const tortu=(x,y,o={})=>{const d=o.d||1,k=o.k||0,s='#8ab87a';pg(no(s,.2),x-d*8,y-3,x-d*17,y+(k?-2:3),x-d*13,y-4);pg(s,x+d*6,y-3,x+d*2,y+(k?-1:7),x+d*11,y-4);EB(x+d*12-(d>0?0:8),y-9,9,8,s);P(x+d*18,y-6,INK);R(x+d*17-1,y-3,3,1,no(s,.4));EB(x-13,y-11,27,12,'#3a7a68');R(x-12,y-3,25,3,'#d8c890');for(const [a,b,w] of [[-9,-9,5],[-3,-10,6],[4,-9,5],[-6,-6,5],[1,-6,5]])R(x+a,y+b,w,2,'#64a886')};
const burb=(x,y,r)=>{EB(x-r,y-r,r*2,r*2,'#d8fcff50');P(x-r+1,y-r+1,'#ffffffd0');if(r>2){P(x-r+1,y-r+2,'#ffffffa0');P(x+r-2,y+r-2,'#ffffff80')}};
const sube=(k,x,y,h,n,t,v=.3)=>{for(let i=0;i<n;i++){const u=(t*v+i/n+hs(i,x)*.1)%1,r=1+fl(hs(i,k)*3);g.drawImage(memo('bu'+r,()=>draw(8,8,()=>burb(4,4,r))),rd(x+sin(u*9+i*2)*3)-4,rd(y-u*h)-4)}}; // hilera de burbujas
const banco=(k,x,y,n,c,t,d=-1)=>{const f=fl(t*4)%2;pon('car'+k+f,x+sin(t*.5+k)*9,y+sin(t*.8+k)*3,60,34,()=>{for(let i=0;i<n;i++)pecito(-22+hs(i,k)*44,-28+hs(i,k+1)*24+(i+f)%2,i%3?c:lt(c,.25),d)})};
/* ---------- suelos ---------- */
const tablones=(a,b,c='#c09468')=>{R(a,0,b-a,10,no(c,.45));for(let x=a,i=0;x<b;i++){const n=min(b-x,13+fl(hs(i,a)*9));R(x,3,n-1,6,i%3?c:lt(c,.12));R(x+1,6,n*.5,1,no(c,.18));P(x+1,4,no(c,.55));P(x+n-3,4,no(c,.55));x+=n}R(a,0,b-a,1,'#fff6dc');R(a,1,b-a,2,lt(c,.52));R(a,9,b-a,1,no(c,.62))};
const arena=(a,b,y0,h,c='#8ab4a4')=>{for(let x=a;x<b;x++){const T=y0+rd(3*sin(x*.05)+1.5*sin(x*.17));R(x,T,1,h-T,mix(c,'#1a5478',.3));R(x,T,1,2,lt(c,.2));R(x,T+2,1,6,c)}for(let i=0;i<(b-a)/3;i++)R(a+hs(i,8)*(b-a-6),y0+8+hs(i,9)*(h-y0),3+hs(i,7)*5,1,i%2?no(c,.5):mix(c,'#1a5478',.12))};

/* ---------- cubierta: la proa del barco es la plaza del pueblo. Llega gente en tortuga, la vela mayor da la bienvenida y el correo sale del castillo ---------- */
const canon=(x,y,d,c)=>{const B='#4e8288';R(x-13,y-6,24,4,'#a06a48');R(x-13,y-6,24,1,'#d09a6c');for(const a of [-11,4]){EB(x+a,y-6,7,7,MO);EB(x+a+2,y-4,3,3,BR)}pg(B,x-d*15,y-13,x+d*17,y-16,x+d*17,y-9,x-d*15,y-4);pg(lt(B,.3),x-d*15,y-13,x+d*17,y-16,x+d*17,y-14,x-d*15,y-11);EB(x-d*15-3,y-12,7,8,B);for(const a of [-7,3])R(x+a,y-14,2,9,BR);R(x+d*17-1,y-17,3,9,lt(B,.2));for(const [a,q] of [[-3,c],[1,lt(c,.3)],[4,c]])L(x+d*18,y-13,x+d*(23+a*.3),y-19+a,AL);for(const [a,b,q] of [[20,-24,c],[25,-20,lt(c,.35)],[24,-13,c],[18,-19,NA]]){EB(x+d*a-2,y+b,5,5,q);P(x+d*a,y+b+2,LU)}};
const timon=n=>memo('tim'+n,()=>draw(42,42,()=>{for(let i=0;i<8;i++){const a=i*PI/4+n*PI/16;L(21,21,21+cos(a)*19,21+sin(a)*19,i?CL:CO,2);R(21+cos(a)*18-1,21+sin(a)*18-1,3,3,i?lt(CL,.3):lt(CO,.4))}for(let y=0;y<42;y++)for(let x=0;x<42;x++){const d=hypot(x-20.5,y-20.5);if(d>11&&d<14.6)P(x,y,d>13.6?no(CL,.3):y<20?lt(CL,.25):CL)}EB(16,16,10,10,BR);EB(18,18,5,5,lt(BR,.5))}));
BAH.esc.cubierta={w:440,perfil:[[128,-32,48,4]],
fondo(w){const Y=32,E=BAH.esc.cubierta,py=x=>-rd(perfilE(E,x));
 // obenques del palo mayor, y la vela que da la bienvenida
 for(const s of [-1,1]){for(let i=0;i<5;i++)L(216+s*3,-150,216+s*(40+i*13),Y-16,no(SO,.3));for(let j=0;j<16;j++){const q=j*10.5-140,u=(q+150)/166;L(216+s*(3+u*37),q,216+s*(3+u*89),q+2,no(SO,.38))}}

 pos(210,-150,Y,13,'#8a6248');for(const y of [-122,-34,8])zun(210,y,13);EB(209,-150,15,8,BR);EB(211,-149,6,3,BC);
 const VE=ag('#e8dcc0',.16);for(let x=144;x<290;x++){const u=(x-144)/146,f=-100+3*sin(u*PI),b=-22+10*sin(u*PI)-rd(hs(x>>2,3)*7)-(x<166?(166-x)*.8:0)+(hs(x>>4,9)>.72?-9:0);for(let y=rd(f);y<b;y++){const v=sin(u*9.5+y*.016);let c=v>.45?lt(VE,.22):v<-.5?no(VE,.16):VE;if(abs(u*5-rd(u*5))<.02)c=no(VE,.24);if((y+100)%26===0)c=no(VE,.2);P(x,y,c)}}
 for(const [x,y,a,b,c] of [[156,-84,15,13,CO],[262,-48,17,14,TU],[178,-46,11,12,NA]]){R(x,y,a,b,ag(c,.2));for(let i=0;i<a;i+=3){P(x+i,y-1,CR);P(x+i,y+b,CR)}for(let i=0;i<b;i+=3){P(x-1,y+i,CR);P(x+a,y+i,CR)}}
 const [s1,s2]=NT('BAHÍA|CORAL','CORAL|BAY','BAÍA|CORAL').split('|');txt(s1,217,-82,'#c85a58',2,.5);txt(s2,217,-64,'#2a7a94',2,.5);tl('#2a7a94',1,186,-46,194,-49,202,-46,210,-49,218,-46,226,-49,234,-46,242,-49,248,-46);
 tab(138,-106,158,6,'#9a7452');for(let x=146;x<294;x+=12){R(x,-107,3,9,SO);P(x+2,-101,SS)}for(const x of [140,294])soga(x,-106,216,-150,4,SO);
 // banderas del palo al farol de popa
 soga(222,-134,430,-88,20,SO);sobre(222,-134,430,-88,20,16,(x,y,i)=>{const c=[CO,CR,NA,TU,RS][i%5];pg(ag(c,.12),x-4,y,x+4,y+1,x,y+9);R(x-3,y,6,1,lt(c,.35))});
 // la proa: tajamar, mascarón dorado, borda que se levanta y bauprés
 pg('#4c6a70',-24,10,-24,-14,-12,-20,2,-14,14,-4,30,10);canto(-20,-14,2);
 const br=x=>-20-30*max(0,(112-x)/90)**1.7;for(let x=24;x<130;x++){const T=rd(br(x));for(let y=T;y<2;y++){const k=fl((y-br(x)*.55)/7),q=((y-br(x)*.55)/7+99)%1;P(x,y,q<.15?lt(MA,.14):q>.86?no(MA,.4):hs(fl((x+k*17)/31),k)>.6?lt(MA,.07):MA)}R(x,T-3,1,4,CL);P(x,T-3,CC);P(x,T,no(MA,.5))}
 for(const x of [48,72,96,120]){pos(x,rd(br(x)),0,4,'#765844');P(x+1,rd(br(x))+4,LU)}
 pg(MO,16,0,14,-40,24,-54,30,-52,32,0);pg(lt(MO,.14),16,0,14,-40,20,-49,22,0);
 L(74,-16,-22,-96,MS,9);L(74,-19,-22,-99,CL,3);for(const [x,y] of [[46,-40],[16,-65],[-8,-85]]){L(x-2,y-6,x+4,y+4,BR,2)}soga(-18,-92,210,-140,16,SO);soga(-18,-92,24,-46,-2,SO);
 {const c=BR,s=no(BR,.32),l=BC;tl(s,6,22,-20,13,-26,9,-36,13,-46);tl(c,5,21,-22,12,-28,8,-37,12,-47);tl(l,1,9,-31,7,-38,10,-46);EB(6,-59,14,13,c);EB(8,-58,8,6,l);R(-3,-53,12,4,c);R(-3,-53,12,1,l);R(-4,-54,2,6,s);R(6,-55,2,2,INK);for(const [a,b] of [[14,-63],[19,-58],[20,-51],[18,-43],[16,-36]])pg(l,a-3,b+4,a+3,b,a+2,b+6);tl(c,3,22,-20,16,-14,9,-14,8,-19,12,-20);for(let i=0;i<4;i++)R(6+i,-42+i*5,5,1,s)} // caballito de mar
 // campana de llamada, con su arco de bronce
 for(const x of [44,68])pos(x,-34,0,3,CL);pg(no(CL,.1),40,-34,57,-45,74,-34);R(40,-35,35,3,lt(CL,.3));
 canon(100,0,1,RS);
 // escalera con pasamanos y macetas de coral
 for(let x=124;x<180;x++){const y=py(x+2);R(x,y-13,1,2,CL);P(x,y-13,CC);if(x%7===0)R(x,y-11,2,12,MA)}for(const [x,y] of [[122,0],[178,Y]]){pos(x,y-21,y,5,MA);EB(x-1,y-25,7,6,BR);P(x+1,y-24,LU)}
 // borda del combés
 casco(180,Y-20,156,20,MA,7);tab(180,Y-24,156,4);for(let x=196;x<336;x+=30)pos(x,Y-20,Y,4,'#765844');canon(202,Y,-1,NA);
 // castillo de popa: la oficina del correo
 const X=334,T=Y-54;casco(X,T,w-X,54,'#94704f',9);for(const x of [X,w-7])pos(x,T-14,Y,7,'#765844');R(X,T,w-X,5,no(MA,.25));for(let x=X+10;x<w-8;x+=9){EB(x,T+1,6,5,BR);P(x+2,T+2,LU)}
 tab(X-3,T-3,w-X+3,4,CL);for(let x=X+10;x<w-8;x+=7){R(x,T-13,3,10,MA);R(x,T-9,4,3,CL)}tab(X,T-16,w-X,4,CL);
 car(NT('CORREO','POST','CORREIO'),388,T+8,no(CO,.42),CR);
 pg(BS,360,Y,360,Y-26,366,Y-32,376,Y-32,382,Y-26,382,Y);pg('#3a5a70',362,Y,362,Y-25,367,Y-30,375,Y-30,380,Y-25,380,Y);R(371,Y-30,1,30,no('#3a5a70',.4));R(364,Y-24,5,9,LU);R(374,Y-24,5,9,LU);P(369,Y-11,BR);P(373,Y-11,BR);
 // casillero y ventanilla: las cartas del día
 R(389,Y-35,42,22,no(MA,.5));for(let i=0;i<5;i++)for(let j=0;j<2;j++){R(390+i*4,Y-33+j*6,3,5,'#2a3a50');if(hs(i,j)>.25)R(390+i*4,Y-31+j*6,3,3,[CR,'#f0c0b0','#bce0e0'][(i+j)%3])}R(411,Y-34,19,20,LU);luz(420,Y-22,12);
 pulpo(420,Y-11,{c:'#8a6ab8',d:-1,g:AZ,br:[[-10,-1],[8,-3]]});tab(387,Y-15,46,4);R(389,Y-11,42,11,no(MA,.14));pg(CR,398,Y-10,408,Y-10,408,Y-3,398,Y-3);tl(CO,1,398,Y-10,403,Y-6,408,Y-10);R(414,Y-19,6,4,CR);P(417,Y-17,CO);
 EB(341,Y-29,14,14,BR);EB(343,Y-27,10,10,LU);cabal(349,Y-17,no(NA,.35));
 // farol de popa y el timonel
 pos(428,T-52,T-14,4,BR);{const y=T-70;luz(430,y+9,26);pg(BR,420,y+4,440,y+4,436,y-3,424,y-3);R(422,y+4,16,14,lt(LU,.3));R(426,y+6,8,10,BL);for(const x of [421,429,437])R(x,y+4,2,14,BR);R(420,y+18,20,3,BS);R(429,y-7,2,4,BR)}
 pos(389,T-36,T-3,5,MA);canto(342,T-3,1);
 canto(328,Y,1);alga(184,Y-24,16);alga(322,Y-24,18,AL,2);estre(152,-12,CO);estre(240,Y-9,NA);for(let i=0;i<12;i++)lapa(26+hs(i,1)*90,-5-hs(i,2)*9);
 agua(w,'16');rayo(40,-150,34,190);rayo(250,-150,44,240);rayo(150,-150,18,200);velo(228,Y-50,92,50)},
piso(w,h){const c='#6a5046',g0=108; // el costado del casco, con las troneras hechas ventanas
 casco(24,10,w-24,h,c,10);for(let x=70;x<w;x+=74)pos(x,10,h,6,no(c,.18));R(24,24,w-24,4,no(BR,.42));R(24,24,w-24,1,BR);
 const ven=(x,q,f)=>{R(x-3,35,32,26,no(c,.45));R(x,38,26,20,q);if(f)f();tab(x-3,58,32,3);pg(no(c,.2),x-3,35,x+29,35,x+25,29,x+1,29);R(x+1,29,24,1,CL)};
 ven(32,LU,()=>{gente(45,58,{sit:1,t:RS,largo:1,p:SK[1],br:[[4,3],[4,2]]});R(50,52,7,5,CR);R(53,52,1,5,CO)});ven(92,AS,()=>{cang(105,58,{c:NA})});canto(94,30,1);
 ven(190,LU,()=>{pulpo(203,58,{c:'#e88a5a'})});ven(262,'#3a5a78',()=>{EB(264,50,20,8,CR);EB(265,45,9,9,SK[3]);R(270,51,16,7,CO);txt('Z',282,40,LZ)});ven(336,LU,()=>{gente(343,59,{t:AL,p:SK[2],br:[[-2,4],[4,-3]]});cabal(355,55,CO,-1)});ven(396,AS,()=>pez(409,49,NA));
 pg('#4c6a70',0,3,24,3,30,30,18,70,26,h,0,h);for(let i=0;i<9;i++)R(hs(i,1)*18,12+i*13,5,2,i%2?'#6a8a8a':'#3a5460');
 for(let i=0;i<34;i++)lapa(30+hs(i,5)*(w-40),68+hs(i,6)*40);for(let i=0;i<14;i++)alga(38+i*30+hs(i,3)*9,g0+6,14+hs(i,4)*16,i%3?AL:V9,i);arena(0,w,g0,h);canto(60,g0+4,2);canto(230,g0+4,3);canto(372,g0+4,2);estre(170,g0+9,NA);
 tablones(24,w);R(0,0,24,1,'#fff6dc');R(0,1,24,2,'#a8ccc0');R(0,3,24,5,'#6a9490')},
vivo(w,t){const Y=32,T=Y-54,f=fl(t*2)%2;
 // la campana que suena y el grumete que tira
 const c=rd(sin(t*3)*1.4);pon('cam'+c,57,-18,20,18,()=>{pg(BR,-4+c*.5,-15,4+c*.5,-15,6+c*2,-4,-6+c*2,-4);R(-7+c*2,-4,14,2,lt(BR,.3));L(-2+c*.5,-14,-3+c*2,-5,lt(BR,.6));EB(-1+c*3,-3,3,3,MO)});pon('gru'+f,72,0,26,26,()=>gente(3,0,{t:TU,p:SK[2],d:-1,br:f?[[-8,-4],[-6,0]]:[[-8,-1],[-6,3]]}));
 // timón que gira en manos del pulpo
 g.drawImage(timon(fl(t*3)%4),370,T-55);pon('tmn'+f,409,T-3,34,28,()=>pulpo(2,0,{c:'#e8785a',d:-1,g:CR,br:[[-13,f?-20:-16],[-11,f?-9:-12]]}));
 // la tortuga de las diez con su pasajero
 const k=fl(t*2.4)%2,x=322+rd(sin(t*.35)*22),y=-62+rd(sin(t*1.2)*3);pon('tor'+k,x,y,50,42,()=>{tortu(0,-8,{d:-1,k});R(-8,-20,14,3,CO);gente(-1,-17,{sit:1,d:-1,t:NA,b:AZ,p:SK[1],largo:1,br:[[-6,k?-6:-4],[-4,5]]});R(6,-26,7,7,CL);R(6,-26,7,1,LU);R(9,-26,1,7,MO)});
 // cartero en la baranda, vecinos y burbujas
 const m=fl(t*5)%2;pon('car'+m,350+abs((t*9)%40-20),T-16,26,18,()=>{cang(0,0,{k:m,g:AZ,up:1});R(-11,-18,7,5,CR);P(-8,-16,CO)});
 pon('lle'+f,142+0,-perfilE(BAH.esc.cubierta,142),24,26,()=>gente(0,0,{t:VI,p:SK[3],pelo:HU,br:[[-3,6],[4,f?-6:-4]]}));
 banco(1,176,-112,7,NA,t);sube(1,431,T-76,40,4,t);sube(2,20,-60,70,4,t)},
piezas:[{x:232,f:()=>S(88,56,()=>{ // bote dado vuelta con casa adentro, y campana de buzo
 for(let y=30;y<54;y++){const u=(y-30)/24,m=29*rz(1-(1-u)**2.6)+1-(u>.8?(u-.8)*4:0),k=fl((y-30)/5);R(30-m,y,m*2,1,(y-30)%5===4?'#a83438':k%2?'#f0684c':'#ff8a68');R(30-m,y,3,1,'#ffb498');R(30+m-4,y,4,1,'#b84440')}R(2,43,56,2,CREAM);R(4,28,53,3,'#d89a58');R(4,28,53,1,CREAM);EB(8,45,10,9,GR);EB(10,47,6,7,'#fff6c0');R(8,50,10,1,CF);R(24,45,11,9,'#3a7ac0');R(26,46,3,8,'#7ab8f0');P(33,50,GR);EB(41,45,9,9,GR);R(45,45,1,9,CF);
 pg('#e0a83c',64,12,82,12,86,24,87,48,59,48,60,24);pg('#ffd878',64,12,69,12,66,24,65,48,59,48,60,24);pg('#a87028',79,12,82,12,86,24,87,48,81,48,81,24);R(58,2,30,4,'#e8b858');R(58,2,30,1,CREAM);R(66,6,14,6,'#a87028');R(66,6,4,6,'#e0a83c');EB(65,20,16,16,'#a87028');EB(67,22,12,12,'#5ad0e0');EB(68,23,5,4,'#e0ffff');R(72,22,1,12,'#a87028');R(58,46,30,4,'#a87028');R(58,46,30,1,'#ffd878');for(const x of [61,72,83]){R(x,50,3,4,'#8a5830');P(x,42,'#ffe8a0')}for(const x of [62,72,83])P(x+1,16,'#fff0b0')}),pl:[[4,57,26],[58,88,52]]}],
obst:[
 {b:'wk',n:2,v:26,fps:7,x:196,hb:[14,12],f:i=>S(22,18,()=>{ // cangrejo cartero, con gorra y bolsa
  for(let k=0;k<3;k++){L(7,13,3+k*2,16+(k+i)%2,'#b02c30');L(15,13,18-k*2,16+(k+i+1)%2,'#b02c30')}EB(4,7,14,9,'#ff4a3c');R(7,8,6,1,'#ffb098');for(const [a,b] of [[0,i?4:6],[16,i?6:4]]){EB(a,b,6,6,'#ff4a3c');P(a+2,b,INK);P(a+3,b+1,INK)}R(6,4,3,4,CREAM);R(11,4,3,4,CREAM);R(6,5,2,2,INK);R(11,5,2,2,INK);R(5,2,11,3,'#2f6fd0');R(3,4,6,1,'#1c4488');P(9,3,GR);R(12,10,7,6,AO);pg(CREAM,13,9,18,9,18,12,13,12);P(15,10,'#ff4a3c')})},
 {b:'st',x:334,f:()=>S(17,14,()=>{ // erizo violeta
  for(let k=0;k<11;k++){const a=PI+k/10*PI;L(8,10,8+cos(a)*8.4,11+sin(a)*10.5,k%2?'#ff8ae8':'#c04ae0',2)}EB(3,5,11,9,'#7a2ab8');EB(4,6,5,4,'#b868f0');R(5,9,2,2,CREAM);R(10,9,2,2,CREAM);P(5,10,INK);P(10,10,INK);R(3,13,11,1,'#4a1a78')})},
 {b:'fl',n:2,v:52,fps:6,y:[8,9],amp:1,x:70,f:i=>S(22,13,()=>{ // pez mensajero con su carta
  pg('#ff9a2a',15,6,21,i?1:3,21,i?9:11);EB(3,1,15,11,'#ffc83c');EB(5,2,9,4,'#fff0a0');R(8,1,2,10,'#ff7a2a');R(13,2,2,8,'#ff7a2a');R(5,4,2,3,INK);P(5,4,CREAM);pg('#ff7a2a',9,7,13,i?11:9,8,9);R(-1+1,6,6,5,CREAM);P(2,8,'#e8384c');P(3,8,'#e8384c');R(0,6,6,1,'#c8d0e8')})}
]};
const techo=(w,y,n)=>{casco(0,y-9,w,9,MA,9);tab(0,y-12,w,4);for(let i=0;i<n;i++){const x=16+i*w/n+hs(i,8)*9;i%2?alga(x,y-12,6,AL,i):cer(x,y-12,4,i%4?NA:RS)}};
/* ---------- jarcia: se nada entre los palos rotos. Escuela de nado al empezar, el velero remendando la vela mayor, el vigía en su canasta y los que tuercen soga ---------- */
const PASOS=[{x:178,y:40,alto:50},{x:322,y:22,alto:49},{x:466,y:54,alto:49},{x:608,y:30,alto:50}];
const senda=x=>{const q=[[60,26],[120,40],...PASOS.map(p=>[p.x,p.y+p.alto/2]),[680,30]];for(let i=1;i<q.length;i++)if(x<q[i][0]){const a=q[i-1],u=clamp((x-a[0])/(q[i][0]-a[0]),0,1);return a[1]+(q[i][1]-a[1])*(.5-.5*cos(u*PI))}return 30}; // por dónde pasa la fila de alumnos
const palo=(h,arriba)=>S(30,h,()=>{const c='#e08a48',l='#ffc080',s='#a04e38',f=(y0,y1)=>{R(6,y0,18,y1-y0,c);R(6,y0,4,y1-y0,l);R(19,y0,5,y1-y0,s);for(let y=y0+4;y<y1-3;y+=9)R(12+hs(y,h)*4,y,1,6,s)},b=y=>{R(4,y,22,5,AO);R(4,y,22,1,'#fff0b0');R(4,y+4,22,1,'#a86a28');P(8,y+2,'#8a5020');P(21,y+2,'#8a5020')},cu=(y,n)=>{for(let i=0;i<n;i++){R(5,y+i*3,20,3,'#f8e8c0');R(5,y+i*3+2,20,1,'#c09868');R(20,y+i*3,5,2,'#d8b888')}};
 if(arriba){f(24,h-19);cu(h-70,5);b(h-96);b(h-48);L(3,20,3,h-14,'#f8e8c0');L(26,20,26,h-14,'#c09868');for(const [x,y,k] of [[0,8,'#4ac0d8'],[14,9,'#5ad8a8'],[7,0,'#7ae0e8']]){EB(x,y,16,16,k);EB(x+2,y+2,7,6,lt(k,.55));for(const i of [4,8,12])R(x+i,y+1,1,14,'#f8e8c0'),R(x+1,y+i,14,1,'#f8e8c0')}b(24); // punta de verga con su motón, sostenida por boyas de vidrio
  R(3,h-40,24,3,'#c09868');pg('#c85a3c',7,h-22,23,h-22,28,h-15,28,h-6,22,h,8,h,2,h-6,2,h-15);pg('#ff8a5c',7,h-22,14,h-22,12,h,8,h,2,h-6,2,h-15);EB(9,h-17,12,12,'#a86a28');EB(10,h-16,10,10,GR);EB(13,h-13,4,4,CF);R(5,h-2,20,2,CREAM)}
 else{pg(c,6,8,6,3,10,6,12,0,16,5,20,1,24,7,24,10);pg(l,6,8,6,3,9,6,10,10);f(8,h);R(8,5,14,1,'#fff0c0');b(12);if(h>34)cu(20,3);if(h>46)b(34);for(const [k,y] of [[2,h-6],[0,h-3]]){R(k,y,30-k*2,3,'#f8e8c0');R(k,y+2,30-k*2,1,'#c09868')}EB(-1,h-13,8,8,'#ff5a8a');EB(1,h-12,4,3,'#ffb0c8');spr('..#..|#####|.###.|.#.#.',18,h-13,{'#':'#ff4a5a'})}});
BAH.esc.jarcia={w:660,pasos:PASOS,anchoPaso:18,pared:palo,
fondo(w){
 // al fondo, el costado roto del barco: cuadernas peladas y casitas con luz
 for(let x=0;x<w;x++){const T=-30-18*sin(x*.011+1)-8*sin(x*.037)-(hs(x>>4,4)>.6?hs(x>>2,4)*9:0);for(let y=rd(T);y<4;y++){const k=fl(y/6);P(x,y,ag(((y%6)+6)%6===5?no(MO,.35):hs(fl((x+k*13)/27),k)>.6?lt(MO,.08):MO,.38))}P(x,rd(T),ag(CL,.35))}
 for(let i=0;i<14;i++){const x=16+i*49,k=62+hs(i,2)*22;tl(ag(MA,.5),6,x,0,x-7,-k*.45,x-4,-k*.8,x+4,-k);tl(ag(CL,.46),2,x-2,0,x-9,-k*.45,x-6,-k*.8,x+2,-k)}
 for(let i=0;i<9;i++){const x=30+i*74+hs(i,5)*16;EB(x-1,-25,9,9,ag(BR,.4));EB(x,-24,7,7,ag(LU,.12))}
 // muelle de los alumnos: tarima, cartel y aletas para prestar
 R(0,-44,92,44,MS);casco(4,-40,86,40,MA,8);pos(0,-120,0,7);pos(88,-76,0,5);tab(0,-46,96,4);R(8,-32,50,18,no(MA,.52));for(const [x,c] of [[11,CO],[23,NA],[35,TU],[47,RS]]){pg(c,x+2,-30,x+6,-30,x+9,-17,x-1,-17);R(x+2,-31,5,2,lt(c,.4));L(x+4,-28,x+4,-18,no(c,.25))}tab(6,-14,54,3);
 car(NT('¡A NADAR!','LET\'S SWIM!','A NADAR!'),48,-72,no('#2a8a90',.2),CR);for(const x of [20,76])L(x,-61,x,-46,SO);pg(LU,64,-31,72,-31,72,-36,82,-27,72,-18,72,-23,64,-23);pg('#ffffff60',64,-31,72,-31,72,-36,74,-34,73,-29,64,-29);
 gente(24,-46,{t:CO,p:SK[1],largo:1,br:[[-5,-5],[5,-5]]});far(3,-112,15);soga(4,-118,88,-76,14);sobre(4,-118,88,-76,14,8,(x,y,i)=>EB(x-2,y,5,5,[LU,CO,LZ][i%3]));
 // la vela caída hecha carpa de los que cosen
 const V=ag('#ecdcb8',.12),V2=ag('#e07868',.16);for(let x=196;x<316;x++){const u=(x-196)/120,T=u<.42?-116*(u/.42)**.72:-116+116*((u-.42)/.58)**1.5;for(let y=rd(T);y<0;y++){const r=(x-246)/(18+(y+116)*.62),q=fl(r*2.6+9),z=r*2.6+9-q;let c=q%2?V:V2;c=z<.14?no(c,.2):z>.7?no(c,.09):z<.4?lt(c,.14):c;P(x,y,c)}P(x,rd(T),lt(V,.5))}
 for(let j=0;j<62;j++){const m=j*.5+4;R(250-m,-62+j,m*2+3,1,no(MO,.2));P(250-m,-62+j,CR);P(253+m,-62+j,no(V,.3))}luz(251,-26,26);far(251,-52,16);L(251,-60,251,-54,SO);pos(244,-134,-112,5);pg(CO,249,-134,264,-129,249,-124);
 R(236,-10,34,3,CL);R(238,-7,2,7,MO);R(266,-7,2,7,MO);gente(231,0,{t:TU,p:SK[3],pelo:HU,br:[[2,2],[8,2]]});pg(CR,238,-10,268,-10,276,-2,270,0,262,-8,238,-8);tl(CO,1,246,-10,250,-9,256,-10);pulpo(278,0,{c:VI,d:-1,br:[[-13,-12],[8,-4]]});
 // el palo mayor inclinado, su canasta de vigía y la red
 L(352,0,380,-88,no(MA,.12),13);L(348,0,376,-88,MA,8);L(346,0,374,-88,lt(MA,.24),2);for(const u of [.18,.42]){const x=350+46*u,y=-150*u;L(x-7,y-1,x+8,y+3,BR,3)}
 for(let i=0;i<7;i++)L(388+i*2,-128,410+i*14,0,no(SO,.32));for(let j=1;j<13;j++){const u=j/13;L(388+22*u,-128+128*u,400+94*u,-128+128*u+2,SS)}
 pg(MA,358,-108,406,-108,400,-84,364,-84);for(let i=0;i<8;i++)R(361+i*5,-107,1,22,no(MA,.4));for(const y of [-103,-90]){tab(359,y,46,3)}tab(355,-111,54,4);EB(368,-100,9,9,LU);R(372,-100,1,9,BR);R(368,-96,9,1,BR);pg(ag(CO,.12),350,-128,382,-146,414,-128);pg(ag(CR,.12),366,-128,382,-146,376,-128);pg(ag(CR,.12),388,-128,382,-146,398,-128);for(const x of [357,406])R(x,-128,2,18,MA);
 // los que tuercen soga: dos ruedas, el rollo gigante y motones colgados
 for(const x of [508,586]){pos(x-9,-30,0,4);pos(x+6,-30,0,4);R(x-11,-3,24,3,MO)}for(let i=0;i<4;i++){EB(520+i*1,-11-i*7,46-i*2,11,no(SO,.3));EB(520+i,-12-i*7,46-i*2,9,i%2?SO:lt(SO,.12));for(let k=0;k<8;k++)L(524+k*5,-10-i*7,527+k*5,-6-i*7,no(SO,.24))}EB(532,-39,22,6,MO);
 pos(496,-104,0,5);pos(628,-104,0,5);tab(490,-106,150,5);for(const [x,l,c] of [[518,16,CO],[540,28,BR],[562,14,TU],[584,26,NA]]){L(x,-101,x,-101+l,SO);pg(no(c,.1),x-5,-101+l,x+5,-101+l,x+7,-94+l,x+4,-86+l,x-4,-86+l,x-7,-94+l);EB(x-4,-98+l,9,9,BO);EB(x-3,-97+l,7,7,lt(BR,.2));P(x,-94+l,MO)}soga(500,-90,628,-90,12,SO);
 pos(w-7,-118,0,7);far(w-4,-110,15);casco(638,-22,22,22,MA,7);tab(634,-25,26,4);
 for(const [x,n] of [[104,2],[300,1],[424,3],[472,2],[612,1]])canto(x,0,n);for(const [x,h] of [[98,40],[134,58],[142,34],[318,46],[436,38],[482,64],[490,44],[606,36]])alga(x,0,h,x%4?AL:V9,x);
 car(NT('SOGAS','ROPES','CORDAS'),562,-60,no(BR,.5),LU);agua(w,'22');for(const [x,a] of [[90,30],[260,44],[420,26],[600,40]])rayo(x,-150,a,170)
},
piso(w,h){ // arena, y abajo las cuevitas de los cangrejos
 const A='#9cc4ac';R(0,0,w,h,'#24586e');for(let x=0;x<w;x++){const a=17+3*sin(x*.06)+2*sin(x*.021),b=52+7*sin(x*.03+1)+2*sin(x*.13);for(let y=3;y<h;y++){let c=y<a?A:y<b?'#5e9494':y<b+30?'#3f7484':'#2c5c74';if(y>=a&&hs(x>>2,y>>1)>.9)c=lt(c,.1);if(hs(x>>1,y)>.93)c=no(c,.18);if(abs(y-a)<1)c=no(c,.3);if(abs(y-b)<1)c=lt(c,.2);P(x,y,c)}}
 for(let i=0;i<w/11;i++)R(i*11+hs(i,1)*8,6+hs(i,2)*7,6+hs(i,3)*5,1,i%2?'#7aa898':'#c4e0c8');R(0,0,w,1,'#fffbe4');R(0,1,w,1,'#dcf0d4');R(0,2,w,1,'#b4d8bc');
 for(const [x,q,c] of [[96,38,CO],[236,30,NA],[372,40,TU],[500,32,CR]]){EB(x-25,q-3,50,27,'#1c4a62');EB(x-22,q,44,23,'#12304a');R(x-22,q+17,44,7,'#5e9494');EB(x+7,q+3,7,7,LU);R(x-16,q+12,12,2,MA);R(x-15,q+14,2,3,MA);R(x-7,q+14,2,3,MA);cang(x+3,q+17,{c,g:x%8?CR:0})}
 for(const [x,y,c] of [[70,82,BR],[384,84,CO],[590,60,BR]]){R(x,y,26,14,no(c,.3));R(x,y,26,4,no(c,.05));R(x+11,y+3,5,5,LU);R(x,y+7,26,1,no(c,.5));for(let i=0;i<5;i++)EB(x+3+i*4,y-3+i%2,5,4,LU)}
 for(let i=0;i<26;i++){const x=hs(i,31)*w,y=64+hs(i,32)*(h-70),r=5+hs(i,33)*8;EB(x,y,r*1.5,r,'#1c4a62');EB(x,y,r*1.4,r*.8,'#4a8090')}for(const [x,y] of [[130,72],[260,84],[540,40]]){for(let i=0;i<4;i++)R(x+i*5,y-3,2,8,CR);R(x-2,y,22,2,CR);EB(x+19,y-4,9,9,CR);P(x+23,y,INK);R(x+16,y-3,2,8,CR);pg(CR,x-2,y,x-8,y-4,x-8,y+5)}
},
vivo(w,t){ // la clase nada en fila por los pasos: ahí está el camino
 for(let i=0;i<4;i++){const x=(t*30+590-i*30)%610+50,y=-senda(x)+2,n=fl(t*4+i)%2;if(i===3)pon('nh'+n,x,y+8,22,16,()=>pez(0,-7,NA,1));else pon('na'+i+n,x,y+8,42,24,()=>nada(-2,-8,{n,t:[CO,TU,NA][i],p:SK[[2,0,4][i]],pelo:[HU,'#c86a3a','#4a3040'][i]}));if(n)sube(i+3,x-14,y,18,1,t,.9)}
 const f=fl(t*2.2)%2;pon('vig'+f,382,-111,34,26,()=>{pulpo(0,0,{c:'#e8785a',d:-1,g:AZ,br:[[-9,-9],[9,f?-12:-7]]});pg(BR,-8,-11,-16,-14+f,-16,-8+f,-8,-8);R(-17,-14+f,2,7,LU)});
 for(const [x,d] of [[508,1],[586,-1]])pon('rue'+(fl(t*8)%4)+'',x,-14,26,26,()=>{const n=fl(t*8)%4;EB(-12,-25,24,24,BO);EB(-10,-23,20,20,ag(MO,.2));for(let i=0;i<4;i++){const a=i*PI/2+n*PI/8;L(0,-13,cos(a)*10,-13+sin(a)*10,CL,2)}EB(-3,-16,6,6,BR)});
 const c=fl(t*5)%2;pon('tw1'+c,524,-37,26,18,()=>cang(0,0,{k:c,up:c,up2:!c,g:CR}));pon('tw2'+c,600,0,26,18,()=>cang(0,0,{c:NA,k:c,up:!c}));
 banco(4,428,-66,9,NA,t,-1);banco(5,142,-92,6,'#a8e0e8',t,1);sube(6,250,-116,34,4,t);sube(7,382,-146,10,2,t)}
};
/* ---------- camarote: la familia vive en la cámara del capitán, con el ventanal de popa mirando al mar ---------- */
const abre=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='destination-out';f();g.globalCompositeOperation=q}; // ventanas: se ve el mar de verdad
const marco=(x,y,w,h,f)=>{R(x-4,y-4,w+8,h+8,no(BR,.35));R(x-4,y-4,w+7,h+7,BR);R(x-3,y-3,w+5,1,lt(BR,.45));R(x-1,y-1,w+2,h+2,no(BR,.45));R(x,y,w,h,'#3c5a5a');EB(x+2,y+3,w-4,h-4,'#5a8078');f();for(const [a,b] of [[-5,-5],[w+2,-5],[-5,h+2],[w+2,h+2]])EB(x+a,y+b,4,4,lt(BR,.25));R(x+w/2-3,y-6,7,3,lt(BR,.25));L(x+w/2,y-14,x+w*.2,y-5,SS);L(x+w/2,y-14,x+w*.8,y-5,SS)};
BAH.esc.camarote={w:430,perfil:[[270,20,34,4]],
fondo(w){const Y=-20,P1='#7e4c46',P2='#33646a';
 // paredes: friso de caoba, papel verde agua y vigas; todo un poco vencido por los años
 R(0,-152,w,152,P2);for(let i=0;i<w/13+1;i++)for(let j=0;j<9;j++){const x=i*13+(j%2)*6,y=-140+j*12;spr('..#..|.#.#.|#...#|.#.#.|..#..',x,y,{'#':lt(P2,.09)});P(x+2,y+2,lt(P2,.2))}
 pared(0,-46,w,48,P1,20);for(let x=2;x<w;x+=20){R(x+2,-38,14,26,no(P1,.22));R(x+3,-37,13,25,lt(P1,.08));R(x+3,-37,13,1,lt(P1,.24))}tab(0,-49,w,4,no(BR,.12));R(0,-8,w,3,BO);
 // ventanal de popa: tres arcos altos y el banco con almohadones
 const V=[[306,30],[342,34],[382,30]];R(298,-140,122,100,'#8a5248');R(298,-140,122,3,BR);for(const [x,a] of V){R(x-4,-112,a+8,74,BR);EB(x-4,-112-a/2-4,a+8,a+8,BR);R(x-3,-112,a+6,74,lt(BR,.24));EB(x-3,-112-a/2-3,a+6,a+6,lt(BR,.24))}
 abre(()=>{for(const [x,a] of V){R(x,-112,a,70,INK);EB(x,-112-a/2,a,a,INK)}for(const [x,y] of [[126,-88],[208,-88]])EB(x-12,y-12,24,24,INK)});
 for(const [x,a] of V){R(x,-112-a/2,a,70+a/2,'#a0fff01c');const m=x+a/2;R(m-1,-112-a/2,2,70+a/2,BR);for(const y of [-112,-90,-66])R(x,y,a,2,BR);for(const s of [-1,1])L(m,-112,m+s*a*.36,-112-a*.36,BR);pg('#e8fff828',x+2,-46,x+12,-46,x+a-2,-100,x+a-12,-100);EB(m-3,-132-(a>30?2:0),7,7,lt(BR,.2));P(m,-129,CO)}
 for(const [x,y] of [[126,-88],[208,-88]]){for(let j=-16;j<=16;j++)for(let i=-16;i<=16;i++){const d=hypot(i,j);if(d<12)P(x+i,y+j,'#a0fff018');else if(d<15.8)P(x+i,y+j,d>14.6?no(BR,.35):i+j<-6?lt(BR,.45):BR)}for(let k=0;k<8;k++)P(x+cos(k*PI/4)*13.5,y+sin(k*PI/4)*13.5,MO);R(x-12,y-1,24,1,BR);R(x-1,y-12,1,24,BR);R(x-7,y-7,5,1,'#ffffff90')}
 abre(()=>{R(w,-180,40,190,INK);R(-40,-180,40,190,INK)});techo(w,-146,22);
 // repisa: barco en botella, caracola y reloj de arena
 tab(240,-66,44,3);for(const x of [244,277])pg(BR,x,-63,x+4,-63,x,-57);EB(242,-78,22,12,'#c8f0f060');R(263,-74,4,4,'#b08050');pg(CR,252,-77,258,-71,252,-71);R(247,-70,11,2,CO);R(243,-76,5,1,BL);for(const y of [-79,-67])R(270,y,9,1,BR);pg('#d8f8f0',271,-78,278,-78,275,-73,278,-67,271,-67,274,-73);R(273,-69,4,2,LU);
 // techo: vigas, y el sol que se cuela
 R(0,-150,w,13,MS);R(0,-139,w,2,BS);for(let x=8;x<w;x+=46){pos(x,-150,-134,9,MA);pg(MS,x,-134,x+9,-134,x+5,-128)}
 // retratos de los fundadores
 marco(26,-104,34,38,()=>{pulpo(43,-68,{c:'#b85a78',g:'#2a3a6a'});R(37,-86,12,1,BR);R(39,-72,9,2,CR);P(43,-70,BR)});marco(74,-112,24,24,()=>{cang(86,-90,{c:'#d8705a',g:AZ})});marco(75,-78,22,18,()=>{R(76,-77,20,15,'#6a9aa0');tortu(87,-62,{d:1})});
 // la cama cucheta, con cortina, y quien no se levanta nunca
 R(18,-46,78,46,no(MA,.34));R(20,-44,74,34,'#28405a');luz(80,-34,14);pg(CO,18,-46,40,-46,30,-30,24,-12,18,-10);for(const x of [22,27,32])L(x,-45,x-2,-16,no(CO,.25));R(22,-20,5,3,BR);tab(16,-50,82,5);R(20,-16,74,8,CR);EB(36,-24,16,10,BL);EB(43,-25,9,9,SK[1]);R(43,-25,9,3,'#c86a3a');R(48,-21,2,1,INK);EB(40,-28,15,15,'#c8fcff30');pg(TU,52,-17,58,-23,84,-22,92,-16,92,-9,52,-9);for(let i=0;i<4;i++)R(57+i*9,-19+i%2*4,5,4,[NA,CR,CO,LZ][i]);tab(16,-10,82,10,MA);for(const x of [22,60]){R(x,-7,32,5,MS);R(x+13,-5,6,1,BR)}far(88,-42,10);R(100,-7,10,5,CO);R(100,-9,5,3,CO);R(113,-7,10,5,CO);R(113,-9,5,3,CO);R(100,-2,23,2,no(MA,.4));
 // escritorio de los mapas
 R(218,-44,46,24,no(BR,.4));R(219,-43,44,22,'#e4d4a8');pg('#8abcb0',222,-40,238,-42,244,-34,240,-26,226,-24);pg('#8abcb0',250,-38,260,-36,258,-27,250,-28);tl(CO,1,230,-30,238,-28,246,-31,254,-33);txt('X',253,-36,CO);
 tab(216,-15,50,4);R(219,-11,17,11,MA);R(221,-9,13,3,no(MA,.25));R(221,-5,13,3,no(MA,.25));R(260,-11,3,11,MA);EB(222,-27,11,11,'#4a90b0');pg('#8ac080',224,-25,229,-26,230,-20,226,-19);R(226,-17,3,2,BR);R(222,-16,11,1,BR);tl(BR,1,221,-20,225,-29,232,-27);gente(247,0,{t:AZ,p:SK[0],pelo:CN,bar:'#e8e0d8',d:-1,br:[[-7,1],[-9,-2]]});R(236,-18,7,3,CR);
 // araña de vidrios que brillan
 L(236,-137,236,-122,BR,2);luz(236,-112,30,LZ);tl(BR,2,218,-116,222,-108,236,-105,250,-108,254,-116);tl(BR,1,226,-114,236,-122,246,-114);for(const [x,y] of [[218,-119],[227,-113],[236,-109],[245,-113],[254,-119]]){EB(x-3,y-4,7,7,LZ);EB(x-2,y-4,4,3,BL);L(x-1,y+3,x-1,y+6,lt(LZ,.3));L(x+1,y+3,x+1,y+5,LZ)}
 // el banco del ventanal: la merienda
 for(let x=266;x<308;x++)if(x%8===0){const y=-rd(perfilE(BAH.esc.camarote,x+2));R(x,y-14,2,14,BR)}L(264,-15,306,-37,CL,3);L(264,-16,306,-38,CC);pos(306,Y-20,Y,4);
 R(312,Y-14,106,14,P1);for(let i=0;i<5;i++){R(314+i*21,Y-11,19,9,no(P1,.24));R(316+i*21,Y-9,15,5,lt(P1,.1))}tab(309,Y-17,110,4);for(let i=0;i<5;i++){EB(312+i*21,Y-22,21,7,[CO,TU,NA,RS,TU][i]);R(316+i*21,Y-21,10,1,lt([CO,TU,NA,RS,TU][i],.4))}
 gente(322,Y-21,{sit:1,t:RS,b:VI,pelo:'#e8e0e8',largo:1,br:[[4,2],[6,1]]});R(329,Y-31,5,4,CR);P(334,Y-30,CR);gente(400,Y-21,{sit:1,d:-1,t:NA,p:SK[3],pelo:HU,br:[[-6,1],[-3,3]]});R(391,Y-31,5,4,CR);cabal(380,Y-20,CO,1);
 // cortina y pilastra de los bordes
 for(const x of [0,w-9]){R(x,-150,9,x?130:150,P1);R(x,-150,2,x?130:150,lt(P1,.25));R(x+7,-150,2,x?130:150,no(P1,.35));for(const y of [-126,-50]){tab(x-1,y,11,4,BR)}}pg(CO,w-9,-137,w-24,-137,w-18,-100,w-15,-72,w-9,-60);for(const a of [20,15,11])L(w-a,-136,w-a+4,-78,no(CO,.25));R(w-18,-78,10,4,BR);
 alga(12,-137+0,1);canto(204,0,1);estre(110,-70,CO);for(const [x,y] of [[172,-54],[160,-116],[166,-110]])estre(x,y,NA);
 encima(()=>{R(-24,-160,w+48,170,'#1a6a8818')});rayo(150,-137,26,137,-.24,'26');rayo(332,-120,30,110,-.6,'22');rayo(372,-120,26,110,-.6,'1c');velo(124,-52,80,52)},
piso(w,h){const c='#6a4642'; // debajo: la cuadra donde duerme la tripulación, en hamacas
 casco(0,9,w,h,c,10);R(0,9,w,9,no(BR,.42));R(0,17,w,1,BR);for(let x=6;x<w;x+=14)spr('.###.|##.##|#...#|##.##|.###.',x,11,{'#':no(BR,.08)});
 const q=[[14,0],[98,1],[182,2],[330,3]];for(const [x,k] of q){R(x,26,72,46,'#182c48');R(x,26,72,2,no(c,.5));luz(x+36,34,16);far(x+36,30,8);pos(x-6,18,h,6,no(c,.1));soga(x,34,x+72,34,22,CR,2);const cx=x+36,y=46;
  if(k===0)cang(cx,y,{c:'#d8604c'});else if(k===1)pulpo(cx,y,{c:'#7a6ab8'});else if(k===2)tortu(cx-2,y+1,{d:-1});else{R(cx-14,y-7,24,7,CO);EB(cx+8,y-10,9,9,SK[4]);R(cx+8,y-10,9,3,HU);cara(cx-8,y-7)}pg(CR,x+16,46,x+56,46,x+46,52,x+26,52);pg(no(CR,.2),x+22,50,x+50,50,x+46,53,x+26,53);txt('Z',x+54,36,LZ);txt('Z',x+59,30,no(LZ,.3));R(x,66,72,6,no(MA,.3));for(let i=0;i<3;i++){R(x+8+i*20,58,13,8,[BR,'#5a8a90',MA][(i+k)%3]);R(x+8+i*20,58,13,2,lt(BR,.2));R(x+13+i*20,61,3,2,MO)}}
 pos(w-22,18,h,6,no(c,.1));pos(260,18,h,6,no(c,.1));tab(0,72,w,4);for(let i=0;i<30;i++)lapa(hs(i,5)*w,86+hs(i,6)*50);for(let i=0;i<12;i++)alga(16+i*36,h,24+hs(i,4)*24,AL,i);canto(60,h-8,3);canto(270,h-8,3);
 tablones(0,w,'#b47e58');R(100,3,118,5,'#c84a50');R(100,3,118,1,'#f0a08a');for(let x=104;x<216;x+=8)R(x,5,4,1,BR)},
vivo(w,t){const Y=-20,f=fl(t*2.4)%2;
 // pulpo organista y burbujas en vez de notas
 pon('org'+f,212,0,34,24,()=>pulpo(0,0,{c:'#e8785a',d:-1,br:[[-13,f?-16:-13],[-11,f?-9:-13]]}));for(let i=0;i<4;i++)sube(10+i,148+i*13,-54-(i%3)*5,56,2,t+i*.7,.35);
 pon('nen'+f,356,Y-21,26,26,()=>{gente(0,0,{t:TU,p:SK[0],pelo:CZ,d:1,br:[[5,f?-3:-2],[7,f?-3:-2]]});L(6,f?-15:-14,14,f?-19:-17,BR,2)});
 const d=fl(t*.9)%3;pon('zzz'+d,60,-26,20,20,()=>{for(let i=0;i<=d;i++)txt('Z',-6+i*5,-8-i*5,LZ)});banco(8,364,-84,5,'#d8f0e8',t);sube(15,236,-120,14,2,t)},
piezas:[{x:128,f:()=>S(76,55,()=>{ // órgano de burbujas: se sube al teclado y a los tubos
 R(30,6,44,49,'#a8443c');R(30,6,3,49,'#e07058');R(69,6,5,49,'#6a2838');R(28,3,48,4,'#e8a848');R(28,3,48,1,CREAM);R(33,9,36,24,'#4a2038');for(let i=0;i<6;i++){const y=12+abs(i-2.5)*3|0;R(34+i*6,y,5,21-(y-12),AO);R(34+i*6,y,2,21-(y-12),'#fff0a8');R(35+i*6,y+13-(y-12)*.5,3,3,'#8a5020')}R(33,33,36,3,'#e8a848');
 R(0,29,46,5,'#e8a848');R(0,29,46,1,CREAM);R(3,34,40,4,'#fff8ec');for(let i=0;i<9;i++)R(4+i*4+(i>4?1:0),34,2,2,'#4a2038');R(3,38,40,1,'#8a5020');R(4,39,38,16,'#c05444');R(4,39,3,16,'#e88468');R(10,42,26,10,'#8a3038');EB(18,42,10,10,AO);EB(20,44,6,6,'#5ad0e0');for(const x of [38,52,60])R(x,46,5,2,'#6a2838');for(const x of [48,58])EB(x,40,9,9,AO);R(0,53,76,2,'#6a2838')}),pl:[[0,29,26],[28,76,52]]}],
obst:[
 {b:'cp',x:62,hb:[13,12],f:k=>S(19,k?25:16,()=>{const y=k?10:1;const b=k?12:5;EB(9-(b>>1),0,b,b,'#2f8af0');EB(9-(b>>2),1,b>>1,b>>1,'#b0e8ff');if(k)R(8,11,3,2,AO);R(8,y+4,3,9,RO);R(8,y+4,1,9,'#ffb098');R(4,y+5,11,2,AO);tl(RO,3,2,y+8,4,y+12,9,y+13,14,y+12,16,y+8);pg(RO,-1,y+10,2,y+4,6,y+9);pg(RO,12,y+9,16,y+4,19,y+10);R(5,y+13,9,1,'#a82838');P(2,y+7,CREAM);P(16,y+7,CREAM)})}, // el ancla: su boya se infla y sube, se desinfla y baja
 {b:'hp',n:2,v:24,bh:15,per:.85,x:244,f:i=>S(17,15,()=>{ // vieira saltarina
  const o=i?3:0;pg('#c83a78',2,9,14,9,11,14,5,14);pg('#ff8ac0',1,9-o,3,3-o,8,1-o+(i?2:0),13,3-o,15,9-o);for(const a of [4,8,12])L(8,9-o,a,3-o+(i?1:0),'#ffd0e4');R(2,9-o,13,1+o,'#5a1a40');R(3,9,11,1,'#ffb0d4');if(i)EB(7,7,4,4,CREAM);R(3,8-o,3,2,CREAM);R(10,8-o,3,2,CREAM);P(4,9-o,INK);P(11,9-o,INK)})},
 {b:'wk',n:2,v:24,fps:5,x:334,hb:[13,12],f:i=>S(20,17,()=>{ // ermitaño que vive en una taza
  EB(14,5,7,8,'#3a7ae0');EB(16,7,3,4,'#24407a');pg(CREAM,5,2,18,2,16,13,7,13);R(5,1,13,2,'#3a7ae0');R(7,6,9,2,'#ff7a4a');R(15,3,2,9,'#c8c8e0');for(let k=0;k<3;k++)L(7+k*3,12,4+k*4+(k+i)%2*2,16,'#e84a30',2);EB(0,8,8,6,'#ff7a4a');EB(-1,10+i,6,5,'#ff5a3a');R(1,5,2,4,CREAM);R(5,5,2,4,CREAM);P(1,6,INK);P(5,6,INK)})}
]};
/* ---------- bodega: por el rumbo abierto en el casco entra el sol. Mercado de caracoles, edificio de toneles y una chimenea de burbujas que sirve de ascensor ---------- */
const TC=['#a87048','#9a6244','#b47c50'],tonel=(x,y,r,c,q)=>{EB(x-r,y-r,r*2,r*2,no(c,.4));EB(x-r+1,y-r,r*2-2,r*2-2,BS);EB(x-r+2,y-r+1,r*2-4,r*2-4,c);if(q){EB(x-r+4,y-r+3,r*2-8,r*2-8,q);return}for(let i=-r+5;i<r-3;i+=5){const m=rz((r-3)**2-i*i);R(x+i,y-m,1,m*2,no(c,.26))}R(x-r*.5,y-r*.55,r*.5,1,lt(c,.3))};
BAH.esc.bodega={w:430,perfil:[[124,-24,40,4]],sopla:[[206,46,76]],
fondo(w){const Y=24,E=BAH.esc.bodega,c='#74503e';
 casco(0,-140,w,140+Y,c,9);
 // el rumbo: el agujero grande por donde se hundió el barco, ahora puerta del mercado
 const bo=(x,k)=>{const u=(x-176)/112;return u<=0||u>=1?0:rz(1-(u*2-1)**2)*k-hs(x>>2,k)*7};abre(()=>{for(let x=176;x<288;x++){const a=bo(x,46),b=bo(x,42);if(a>0)R(x,-66-a,1,a+max(0,b),INK)}});
 for(let x=177;x<287;x++){const a=bo(x,46),b=bo(x,42);R(x,-68-a,1,3,lt(CL,.1));R(x,-65+b,1,3,CL);R(x,-62+b,1,2,no(c,.45))}
 // cuadernas como costillas de una catedral
 for(const x of [6,58,110,162,296,348,400]){for(let y=-140;y<Y;y++){const u=(y+140)/164,q=rd(x+13*(1-u)**2*(x<230?1:-1)*1.2);R(q,y,9,1,MA);P(q,y,lt(MA,.3));R(q+6,y,3,1,no(MA,.32))}for(const y of [-104,-58])zun(x+(x<230?1:-1)*rd(13*(1-(y+140)/164)**2*1.2),y,9,3,no(BR,.15))}
 R(0,-141,w,8,no(MA,.22));tab(0,-134,w,4);for(let x=16;x<w-9;x+=34){R(x,-141,10,11,MA);R(x,-141,1,11,lt(MA,.3))}techo(w,-131,20);
 // el puesto: medio tonel de mostrador, toldo de lona y balanza
 pos(14,-58,0,3);pos(112,-58,0,3);for(let i=0;i<13;i++){const a=11+i*8.2;pg(i%2?CR:'#d86a5c',a,-52,a+8.2,-52,16+(i+1)*7.4,-66,16+i*7.4,-66);EB(a,-55,8,6,i%2?no(CR,.1):no('#d86a5c',.12))}R(14,-67,100,2,CL);car(NT('MERCADO','MARKET','MERCADO'),63,-82,no(AL,.3),CR);for(const x of [44,82])L(x,-72,x,-67,SO);
 R(18,-46,92,18,no(MA,.5));tab(18,-29,92,3);for(let i=0;i<10;i++){const x=24+i*9,q=[RS,NA,TU,VI,CR][i%5];if(i%3===1){R(x-3,-39,7,10,'#b8e8e0');R(x-3,-36,7,7,q);R(x-2,-41,5,2,BR)}else{EB(x-4,-37,8,8,q);EB(x-2,-35,4,4,lt(q,.4));P(x,-33,no(q,.4))}}
 pulpo(48,-12,{c:'#e8885a',g:CR,br:[[-14,-10],[14,-12]]});gente(84,-2,{t:TU,p:SK[3],pelo:HU,largo:1,a:CR,br:[[-6,-2],[5,1]]});
 tab(16,-15,96,4);for(let i=0;i<4;i++){const x=18+i*24;R(x,-11,21,11,TC[i%3]);for(let k=0;k<21;k+=5)R(x+k,-11,1,11,no(TC[0],.35));R(x,-8,21,2,no(BR,.1));for(let k=0;k<4;k++)EB(x+1+k*5,-17,5,5,[[CO,NA],[VI,RS],[LZ,CR],[NA,CO]][i][k%2])}
 L(66,-28,66,-16,BR,2);L(58,-26,75,-24,BR);for(const [x,y] of [[55,-20],[72,-18]]){L(x+3,y-5,x,y,SO);L(x+3,y-5,x+6,y,SO);R(x-1,y,8,2,BR)}EB(73,-21,4,4,RS);far(26,-50,13);far(100,-50,13);
 // baranda de la escalera: los caracoles la suben de a poco
 for(let x=120;x<168;x++){const y=-rd(perfilE(E,x+2));R(x,y-14,1,3,CL);P(x,y-14,CC);if(x%8===0)R(x,y-11,2,11,MA)}
 // chimenea de burbujas: brocal de bronce y cartel de subida
 R(200,Y-7,6,7,BR);R(252,Y-7,6,7,BR);R(200,Y-7,6,1,BC);R(252,Y-7,6,1,BC);for(let i=0;i<4;i++)R(206+i,Y-96-i*4,46-i*2,97,'#c8fcff12');
 // edificio de toneles: cada uno, una casa
 R(284,Y-104,140,104,no(MO,.3));const VI_=[null,LU,null,LU,AS,LU,null,AS,LU,null,LU,LU,null,null,LU];
 for(let j=0;j<3;j++)for(let i=0;i<5;i++){const n=j*5+i,x=299+i*27+(j%2)*3-1,y=Y-15-j*31,q=VI_[n];tonel(x,y,14,TC[n%3],q);if(!q){EB(x-3,y-3,6,6,BR);continue}
  if(n===3){cara(x+1,y+9)}else if(n===5){R(x-9,y-8,4,14,CO);R(x+5,y-8,4,14,CO);cabal(x,y+8,CR)}else if(n===8)cang(x,y+9);else if(n===10)cara(x,y+9,{c:VI,d:1});else if(n===11){EB(x-6,y-1,12,10,TU);P(x-2,y+3,INK);P(x+2,y+3,INK)}else if(n===14)cara(x,y+9,{c:NA});else if(n===4)pecito(x,y,NA);tab(x-8,y+9,17,3)}
 for(const y of [Y-31,Y-62,Y-93])tab(284,y,140,3);L(290,Y,290,Y-104,CL,1);L(296,Y,296,Y-104,CL,1);for(let y=4;y<104;y+=6)R(290,Y-y,7,1,CL);
 car(NT('SE ALQUILA','FOR RENT','ALUGA-SE'),380,Y-101,CR,'#a84a48');canto(346,Y-93,1);cara(320,Y-93,{c:CO});
 // cosas que cuelgan de las vigas
 for(const [x,l] of [[142,40],[262,14]]){L(x,-130,x,-130+l,SO);pg('#a8806a',x-9,-130+l+4,x+10,-130+l+4,x+6,-130+l+17,x-5,-130+l+17);for(let i=0;i<4;i++)EB(x-8+i*4,-130+l,6,7,[RS,NA,VI,CR][i]);L(x,-130+l,x-9,-126+l,SO);L(x,-130+l,x+9,-126+l,SO)}
 for(const x of [128,280])far(x,-126,16,LZ);pos(w-8,-134,Y,8);pos(0,-134,0,7);canto(174,Y,1);canto(266,Y,1);alga(268,Y,30);
 agua(w,'18');rayo(214,-116,46,140,.16,'24');rayo(190,-110,22,140,-.9,'1a');velo(318,Y-52,84,52)},
piso(w,h){const c='#5e443e'; // el lastre, la fumarola que da las burbujas y la carrera de caracoles
 R(0,9,w,h,'#22384c');for(let j=0;j<(h-20)/11;j++)for(let i=-1;i<w/15+1;i++){const x=i*15+(j%2)*7+hs(i,j)*3,y=22+j*11,q=['#4c6070','#5a7078','#43586a'][fl(hs(i,j+2)*3)];EB(x,y,14,11,no(q,.4));EB(x,y,13,9,q);R(x+3,y+2,5,1,lt(q,.22))}
 casco(0,9,w,12,c,6);for(let x=14;x<w;x+=52)pos(x,9,h,7,no(c,.05));R(0,h-26,w,8,no(c,.1));R(0,h-26,w,1,CL);
 for(let y=9;y<h;y++){const m=20+3*sin(y*.2);R(229-m,y,m*2,1,'#12304a');R(229-m,y,3,1,'#7a6070');R(227+m,y,3,1,'#4a4058');R(223-m*.3,y,m*.9,1,'#5ad0d830')}pg('#6a4a58',204,h,218,64,240,64,254,h);pg('#8a5a5a',204,h,218,64,226,64,220,h);EB(217,61,24,7,'#f8a050');EB(222,62,14,4,LU);luz(229,62,26,'#f8a050');
 const ven=(x,y,a,b,f)=>{R(x-3,y-3,a+6,b+6,no(c,.3));R(x,y,a,b,'#17304c');f();tab(x-3,y+b,a+6,3)};
 ven(282,28,118,28,()=>{for(let i=0;i<9;i++)EB(284+i*13,31,10,10,[CO,'#5a7ab0',NA,VI][i%4]);R(282,42,118,3,CR);R(282,46,118,10,'#c8a878');R(282,51,118,1,'#a08860');cara(312,51,{c:CO});cara(346,51,{c:TU});cara(378,56,{c:NA});for(let j=0;j<5;j++)for(let i=0;i<2;i++)R(286+i*2,46+j*2,2,2,(i+j)%2?HU:CR);R(290,32,2,14,BR);pg(LU,292,32,302,35,292,38)});
 ven(24,30,84,26,()=>{luz(66,42,24);for(let i=0;i<14;i++)EB(28+hs(i,1)*22,51-hs(i,2)*9,5,5,i%3?'#f8f0f0':RS);cang(64,56,{c:'#e8704c',g:AL,up:1});EB(54,41,5,5,BL);for(let i=0;i<3;i++){R(78+i*9,46-i*3,8,10+i*3,TC[i]);R(78+i*9,48-i*3,8,1,BR)}});
 tablones(0,w,'#b0805c');R(206,0,46,9,'#12304a');for(let x=208;x<252;x+=6){R(x,0,3,9,BR);R(x,0,3,1,'#fff6dc')}R(204,0,50,2,'#ffe8a8');R(204,2,50,1,BR)},
vivo(w,t){const Y=24,f=fl(t*2.2)%2;
 // columna de burbujas que levanta, con un chico jugando arriba
 for(let i=0;i<13;i++){const u=(t*.55+i/13)%1,r=2+i%3,x=229+(hs(i,4)-.5)*36+sin(u*8+i)*2,y=Y-u*92;g.drawImage(memo('bo'+r,()=>draw(12,12,()=>burb(6,6,r+1))),rd(x)-6,rd(y)-6)}
 for(const x of [216,242]){const y=Y-8-(t*46+x)%64;g.drawImage(memo('fle',()=>draw(11,8,()=>{pg('#f4ffe0',5,0,11,6,0,6);R(3,6,5,2,'#f4ffe0')})),x-5,rd(y))}
 pon('chi'+f,229,Y-74+rd(sin(t*2)*4),40,26,()=>gente(0,0,{t:CO,p:SK[2],br:f?[[-8,-4],[8,-4]]:[[-8,-1],[8,-1]]}));
 const k=fl(t*1.6)%2,x=128+fl((t*1.5)%32);for(const [d,c] of [[0,RS],[-1,TU]]){const q=x+d*19+(d?6:0);if(q>118)pon('car'+c+k,q,-rd(perfilE(BAH.esc.bodega,q+2))-14,26,18,()=>cara(k,0,{c,d:1}))}
 pon('cli'+f,104,0,26,26,()=>{gente(0,0,{t:VI,p:SK[1],pelo:CZ,d:-1,br:[[-6,f?-1:1],[3,5]]});R(4,-6,6,6,BR);R(4,-6,6,1,LU)});
 pon('cab'+f,186,Y,30,24,()=>{tortu(0,0,{d:-1,k:0});R(-6,-15,12,5,NA);EB(-5,-18,5,5,RS);EB(1,-18,5,5,CR)});banco(16,236,-64,8,'#f0e0b0',t,-1)},
piezas:[{x:322,f:()=>S(86,56,()=>{ // toneles para trepar
 const to=(x,y,r,c,q)=>{EB(x-r,y-r,r*2,r*2,'#2f6fc0');EB(x-r+2,y-r+2,r*2-4,r*2-4,c);for(let i=-r+5;i<r-2;i+=5){const m=rz((r-2)**2-i*i)-1;R(x+i,y-m,1,m*2,dk(c,.24))}R(x-r*.6,y-r*.5,r*.7,2,lt(c,.45));EB(x-4,y-4,8,8,AO);q()};
 to(15,41,13,'#f08a40',()=>R(13,40,4,2,'#a04a20'));to(43,41,13,'#e8743c',()=>R(41,40,4,2,'#a04a20'));to(71,41,13,'#f08a40',()=>R(69,40,4,2,'#a04a20'));R(0,53,86,3,CF);for(const x of [27,55])pg('#c87840',x,53,x+4,53,x+2,49);
 R(0,26,86,4,'#e8a850');R(0,26,86,1,CREAM);R(0,29,86,1,'#9a5a30');to(60,14,11,'#ff9a4c',()=>spr('..#..|#####|.###.|#...#',58,12,{'#':'#e8384c'}));R(42,2,36,3,'#e8a850');R(42,2,36,1,CREAM);for(const y of [21,17]){EB(8,y,22,5,'#c08a50');EB(8,y-1,22,4,CREAM)}EB(14,17,10,2,CF)}),pl:[[0,42,28],[42,78,52]]}],
obst:[
 {b:'rl',n:8,v:32,fps:10,x:60,f:i=>memo('barril',()=>giro(8,(u,v,rr)=>rr>46?'#2f6fd0':rr>40?'#8ab8f8':rr<7?'#ffe060':abs(u)<1.3?'#e83a4a':v>0?(fl(u+20)%4===0?'#c0602c':'#ff9c44'):(fl(u+20)%4===0?'#a84a28':'#e87a34')))[i]}, // tonelito rodando
 {b:'st',x:176,f:()=>S(15,15,()=>{ // balde con anémona
  for(let i=0;i<7;i++){const a=1+i*2.1;L(3+i*1.5,8,a,2+(i%2)*2,i%2?'#ff5ab0':'#ff9ad4',2);R(a,1+(i%2)*2,2,2,'#fff0b0')}pg('#2f8af0',0,7,15,7,13,15,2,15);R(0,7,15,2,'#a8dcff');R(2,11,11,1,'#1c5cb0');R(3,9,2,5,'#6ab4ff')})},
 {b:'wk',n:2,v:20,fps:4,x:290,hb:[15,12],f:i=>S(22,18,()=>{ // caracol de mudanza
  EB(1-i,12,19+i,5,'#ffe08a');R(0-i,8,5,8,'#ffe08a');L(1-i,8,-0-i,4,'#ffe08a');L(4-i,8,5-i,4,'#ffe08a');P(0,4,INK);P(5-i,4,INK);R(1,12,2,1,'#e0604a');EB(6,3,14,13,'#e83a7a');EB(6,3,12,11,'#ff6aa4');EB(8,5,8,8,'#ffc0d8');EB(10,7,5,5,'#e83a7a');P(12,9,CREAM);R(8,0,9,4,'#c87a3a');R(8,0,9,1,'#ffc080');R(12,0,1,4,CREAM)})}
]};
}

/* Bahía Coral, «El naufragio», segunda mitad: lejos (el agua, la popa hundida y la ballena), algas (nado), cocina, medusas (nado), anfora (final) y cola. */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),DM=(k,f,x,y)=>D(memo(k,f),x,y),hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+2.3)*43758.5453;return q-fl(q)},W3=(...a)=>words280(...a);
const Fx=(a,b,s,f)=>{for(let x=a;x<b;x+=s)f(x)},EQ=(x,y,r,c)=>EB(x-r,y-r,r*2,r*2,c);
const AZ='#0c2c58',LV='#8af0d0',CO='#f07a6a',NA='#f8b06a',MD='#7a5c46',MO='#54403a',MC='#a8805c',BZ='#c89a50',BL='#ffe6a0',AL='#3a8a5a',CR='#fff4dc',VI='#9a7ad8',RS='#f48ab8',TQ='#2ab0c0',PI2=PI*2;
const at=Math.atan2,rz=Math.sqrt,alfa=a=>{g.globalAlpha=a};
const no=(c,k=.25)=>mix(c,AZ,k),cl=(c,k=.25)=>mix(c,'#f0fff4',k),ag=(c,k=.3)=>mix(c,'#2f8aa8',k); // sombra, luz y agua de por medio
const modo=(m,f)=>{const q=g.globalCompositeOperation;g.globalCompositeOperation=m;f();g.globalCompositeOperation=q},encima=f=>modo('source-atop',f),hueco=f=>modo('destination-out',f);
const halo=(x,y,r,c=LV,a='18')=>{for(const k of [1,.7,.42])EQ(x,y,rd(r*k),c+a)};
/* ---------- lejos: de los rayos de sol al azul profundo, y al final brilla todo solo. Tres lienzos por capa que se funden con av ---------- */
const LUZ=[
 {ci:['#d8fff0','#8ae8dc','#4cc8cc','#2ab0c0','#1f90b0','#17749e'],n:'#1c80a4',f:'#135c86',b:'#0f4a72',b2:'#0c3a60',r:1,v:0,al:'#2f9a8a',co:'#7a90a8'},
 {ci:['#58bcc8','#2c94b0','#1c789e','#16628c','#114c78','#0d3a64'],n:'#145c88',f:'#0f4570',b:'#0c365e',b2:'#0a2a4e',r:.6,v:.45,al:'#1c6a78',co:'#4a6a94'},
 {ci:['#1c5a8c','#164a80','#123c70','#0e3060','#0b2650','#081c40'],n:'#164678',f:'#103764',b:'#0b2850',b2:'#081c3e',r:.18,v:1,al:'#1a5a74',co:'#4a4a8c'}];
const agua=q=>draw(W,H,()=>{GRAD(0,0,W,H,q.ci,q.ci.length*4);for(let i=0;i<W*H/900;i++){const x=hs(i,1)*W,y=hs(i,2)*H;P(x,y,cl(q.ci[2],q.v>.6?.25:.4)+(i%3?'50':'a0'))}
 for(let j=0;j<7;j++)for(let i=0;i<W/11;i++){const w=4+hs(i,j)*13-j;if(hs(i,j+9)>.35)R(i*11+hs(i,j+5)*8,j*3+hs(i,j+3)*2,w,j<3?2:1,cl(q.ci[0],.7)+(q.v>.6?'30':j<3?'b0':'60'))}}); // la superficie, desde abajo
const rayos=()=>draw(W+90,H,()=>{for(let i=0;i<9;i++){const x=i*(W+90)/8+hs(i,4)*24-20,w=5+hs(i,5)*16,k=H*(.55+hs(i,6)*.4),s=k*.36;for(const [a,b] of [[1,'14'],[.55,'16'],[.25,'14']])pg('#f0ffe0'+b,x+w*(1-a)/2,0,x+w*(1+a)/2,0,x-s+w*(.5+a*1.1),k*(.7+.3*a),x-s+w*(.5-a*1.1),k*(.7+.3*a))}});
// la otra mitad del barco: la popa, partida, con el pueblo instalado
const PF=720,popa=(q,al)=>draw(PF,al,()=>{const B=al-60,c=q.f,s=q.b,h=mix(q.f,q.ci[2],.4),lz=q.v>.3?BL:mix(BL,q.ci[3],.35);
 const loma=(x,w,h,c)=>{for(const d of [-PF,0,PF])Fx(-w,w,1,i=>{const y=h*cos(i/w*PI/2)**1.2+sin((x+i)*.21)*2+sin((x+i)*.07)*3;R(x+i+d,B+18-y,1,300,c)})};
 loma(560,150,74,mix(q.n,q.ci[3],.35));loma(40,120,52,mix(q.n,q.ci[3],.35));
 // casco: la popa alta a la derecha, las costillas al aire donde se partió
 g.save();g.translate(190,B);const cu=x=>-54-(x>150?(x-150)*.42:0)+x*.05;
 for(let i=0;i<7;i++){const x=-34+i*9;tl(c,3,x+14,14,x,-14-i*3,x+2,-40-i*3+hs(i)*12)}
 Fx(26,236,1,x=>{const y=cu(x)+(x<40?hs(fl(x/3))*20:0),b=22-(x>190?(x-190)*.5:0);R(x,y,1,b-y,c);for(let k=y+9;k<b;k+=9)P(x,rd(k),s);R(x,y,1,2,h)});
 pg(c,158,-108,242,-116,236,-60,156,-44);R(156,-84,82,3,h);for(let i=0;i<4;i++){const x=170+i*17;R(x,-74,9,13,s);EQ(x+4.5,-74,4.5,s);R(x+2,-72,5,11,i===1?s:lz)}R(156,-112,88,3,h);for(let i=0;i<5;i++){const x=166+i*15,y=-104-i*1.4;R(x,y,8,11,s);R(x+1,y+1,6,9,lz);R(x+4,y+1,1,9,s);R(x+1,y+5,6,1,s)}
 for(let i=0;i<9;i++){const x=52+i*20,y=cu(x)+22;EQ(x,y,5,h);EQ(x,y,4,i%3===1?s:lz);if(i%3!==1){R(x-1,y-4,1,8,s)}}
 for(let i=0;i<5;i++){const x=70+i*30;R(x,-4,10,9,s);if(i%2)R(x+2,-2,6,5,lz)}
 // mástiles con velas rotas y sogas con luces
 for(const [x,t,k] of [[74,-150,-7],[142,-172,-9]]){L(x,cu(x)+2,x+k,t,c,4);for(const [y,w] of [[.45,34],[.8,24]]){const X=x+k*y,Y=cu(x)+(t-cu(x))*y;R(X-w/2,Y,w,2,h);pg(mix(c,q.ci[1],.3),X-w/2+2,Y+2,X+w/2-2,Y+2,X+w/2-6,Y+26,X+w*.2,Y+17,X,Y+30,X-w*.2,Y+18,X-w/2+5,Y+24)}R(x+k-6,t+14,15,2,h);R(x+k-5,t+8,13,6,c)}
 const so=(x0,y0,x1,y1,n)=>{let p=[x0,y0];for(let i=1;i<=n;i++){const u=i/n,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u+sin(u*PI)*13;L(p[0],p[1],x,y,s);if(i<n&&i%2){if(q.v)halo(x,y+2,5,BL,'20');R(x-1,y+1,2,2,lz)}p=[x,y]}};so(67,-140,133,-160,10);so(133,-160,196,-112,10);so(67,-140,8,-46,10);
 // chimeneas y casitas en la cubierta
 for(const [x,w,t] of [[92,16,16],[112,13,22],[46,13,14]]){const y=cu(x+w/2)+2;R(x,y-t,w,t,mix(c,h,.35));pg(s,x-2,y-t,x+w/2,y-t-8,x+w+2,y-t);R(x+w/2-2,y-t+5,4,5,lz)}
 g.restore();
 loma(250,210,26,q.n);loma(610,170,34,q.n);loma(20,130,30,q.n);R(0,B+18,PF,al,q.n);
 for(let i=0;i<60;i++){const x=hs(i,20)*PF,y=B+4+hs(i,21)*40;R(x,y,5+hs(i,22)*12,1,mix(q.n,q.ci[1],.25))}});
// arrecife del medio: rocas, corales, algas y casas en la piedra
const PM=560,coral=(x,y,h,c,l)=>{const r=(x,y,a,n,k)=>{const X=x+cos(a)*n,Y=y-sin(a)*n;L(x,y,X,Y,c,k>1?3:2);if(k<=0){R(X,Y-1,2,2,l);return}r(X,Y,a+.45,n*.72,k-1);r(X,Y,a-.42,n*.72,k-1)};r(x,y,PI/2,h*.38,2)};
const alga=(x,y,h,c,o={})=>{const s=o.s||0,A=o.a||4,l=o.l||10,d2=no(c,.22),c2=cl(c,.18),X=j=>x+sin(j*.045+s)*A*min(1,j/30)+(o.i||0)*j;for(let j=0;j<h;j+=1)R(X(j),y-j,o.g||2,1,j%9<5?d2:c);
 for(let j=o.p||8,i=0;j<h;j+=o.e||6,i++){const d=i%2?1:-1,k=l*(j>h*.75?1-(j-h*.75)/(h*.4):1)*(.8+hs(i,s)*.4),a=X(j),b=y-j;pg(i%3?c:c2,a,b,a+d*k*.4,b-4,a+d*k,b-3+hs(i,3)*4,a+d*k*.5,b+1);if(o.b!==0&&i%2)R(a+d*2-(d<0?1:0),b-1,2,2,c2)}
 L(X(h),y-h,X(h)+3,y-h-6,c2,2)};
const arrecife=(q,al)=>draw(PM,al+50,()=>{const B=al-90,al2=q.al,X2=f=>{for(const d of [-PM,0,PM]){g.save();g.translate(d,0);f();g.restore()}},top=x=>B-14-16*sin(x/PM*PI2)-9*sin(x/PM*PI2*3+1)-4*sin(x/PM*PI2*11);
 for(let i=0;i<26;i++){const x=hs(i,30)*PM;X2(()=>alga(x,top(x)+4,34+hs(i,31)*58,mix(al2,q.b,hs(i,32)*.5),{s:i,l:8,b:0}))}
 Fx(0,PM,1,x=>{const y=rd(top(x));R(x,y,1,al,q.b);R(x,y,1,2,mix(q.b,q.ci[1],.35));R(x,y+24+sin(x*.05)*5,1,al,q.b2)});
 for(let i=0;i<90;i++){const x=hs(i,33)*PM,y=top(x)+6+hs(i,34)*90;R(x,y,3+hs(i,35)*8,1,i%2?q.b2:mix(q.b,q.ci[2],.2))}
 for(let i=0;i<30;i++){const x=hs(i,36)*PM,y=top(x)+3,k=[mix(CO,q.b,.4),mix(NA,q.b,.45),mix(VI,q.b,.35),mix(RS,q.b,.45)][i%4],l=q.v>.4?[LV,BL,'#c8a8ff','#ff9ad0'][i%4]:cl(k,.3);X2(()=>{if(q.v>.4)halo(x,y-10,12,l,'10');i%3?coral(x,y,16+hs(i,37)*14,k,l):[-5,0,5].forEach((a,j)=>{const h=8+hs(i,j)*12;R(x+a,y-h,4,h+2,k);R(x+a,y-h,4,2,l)})})}
 for(let i=0;i<9;i++){const x=30+i*61,y=top(x)+18+hs(i,38)*14;R(x-1,y-1,9,10,mix(q.b,q.ci[2],.4));R(x,y,7,8,q.v>.2||i%2?BL:q.b2);R(x+3,y,1,8,q.b2);R(x-3,y+9,13,1,mix(q.b,q.ci[2],.4))}
 if(q.v>.4)for(let i=0;i<60;i++){const x=hs(i,39)*PM;P(x,top(x)+8+hs(i,40)*90,[LV,'#6ad0ff','#c8a8ff'][i%3])}});
// la ballena jorobada mira a la izquierda; f mueve la cola
const ballena=(q,L0=110,f=0)=>draw(L0+14,L0*.5,()=>{const k=L0/110,c=mix('#3f6c98',q.ci[2],q.v>.6?.1:.5),d=mix(c,q.b,.35),l=mix('#cfe4ea',q.ci[2],q.v>.6?.25:.5),my=16*k,T=x=>my-13*k*sin(PI*clamp(x/L0,0,1)**.62)**.8+(x>70*k?(x/k-70)*.06*k*(f?-1:1):0),V=x=>my+(x>70*k?(x/k-70)*.06*k*(f?-1:1):0)+15*k*sin(PI*clamp(x/L0,0,1)**.58)**.9;
 Fx(2,L0*.94,1,x=>{const a=T(x),b=max(V(x),a+2);R(x,a,1,b-a,c);R(x,a,1,1,mix(c,'#d8f8ff',.3));const m=my+3*k+(x/L0)*4*k;if(x<62*k&&b>m){R(x,m,1,b-m,l);for(let y=m+2;y<b;y+=3)P(x,rd(y),mix(l,c,.45))}});
 const e=L0*.93,y=(T(e)+V(e))/2;f?pg(c,e-3,y-1,e+6*k,y+1,e+15*k,y-1,e+11*k,y+7*k,e+4*k,y+4*k,e-3,y+3):pg(c,e-3,y-2,e+3*k,y-4*k,e+11*k,y-11*k,e+13*k,y-4*k,e+6*k,y+1,e-3,y+3);
 pg(d,68*k,T(68*k)+1,75*k,T(72*k)-4*k,78*k,T(78*k)+1);pg(d,28*k,20*k,38*k,20*k,54*k,40*k,48*k,41*k,35*k,33*k);pg(l,30*k,24*k,35*k,24*k,49*k,40*k,40*k,36*k);
 tl(d,1,3*k,my+2*k,12*k,my+4*k,20*k,my+2*k);R(19*k,my-1*k,max(1,2*k),max(1,2*k),INK);P(19*k,my-1*k,CR);for(let i=0;i<7;i++)P(5*k+i*4*k,T(5*k+i*4*k)+3*k,l);
 if(q.v>.6)for(let i=0;i<34;i++){const x=(22+hs(i,51)*74)*k,y=T(x)+2+hs(i,52)*8*k;P(x,y,i%3?LV:'#a8d8ff')}});
const cardumen=(q,f)=>draw(74,36,()=>{for(let i=0;i<30;i++){const a=hs(i,60)*PI2,m=hs(i,61)**.6,x=36+cos(a)*m*31,y=17+sin(a)*m*14,c=q.v>.6?(i%4?'#5a9ac8':LV):i%4?'#e8f8e8':NA;R(x,y,3,1,c);P(x+3,y+((i+f)%2?-1:1),c);P(x+3,y,c)}});
let va=0,uu=-1e9,tt=0,fin=0;
BAH.lejos=(F,u,av)=>{const dt=t-tt,vivo=dt>0&&dt<.3;va=vivo&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t; // que la luz no salte
 const id=W+'x'+H,k=clamp((va-.06)/.76,0,1)*2,a=min(1,fl(k)),e=k-a,alto=H>W,al=alto?330:250;
 const capa=(n,f)=>LUZ.map((q,i)=>memo('l'+n+i+id,()=>f(q,i))),pone=(c,Q,off,y,cruza)=>{const x0=-((rd(off)%Q+Q)%Q);for(const [cv,A] of [[c[a],cruza?1-e:1],[c[a+1],e]]){if(A<=0)continue;alfa(A);for(let x=x0;x<W;x+=Q)D(cv,x,y)}alfa(1)};
 pone(capa('ag',agua),W,0,0);const ry=memo('ry'+id,rayos);alfa(clamp(1.1-va*1.1,.12,1));D(ry,-45+sin(t*.23)*22,0);alfa(1);
 // la ballena: pasa lejos al principio y vuelve, con su cría, al final
 const n=fl(t*.9)%2,bl=(o,L0,x,y)=>{const c=[0,1].map(f=>LUZ.map((q,i)=>memo('ba'+L0+i+f,()=>ballena(q,L0,f))));if(x<W&&x>-L0-14)for(const [i,A] of o){alfa(A);D(c[n][i],x,y);alfa(1)}},by=alto?F-215:F-128;
 fin=va<.995?0:vivo?fin+dt:fin;bl([[0,.75]],64,W+20-(va-.02)*W*5,by+14+sin(t*.7)*3);
 pone(capa('po',q=>popa(q,al)),PF,u*.055+(alto?170:20),F-al+42,1);
 const bx=W+110-(va-.7)/.3*(W*.7+110)-fin*9;bl([[2,1]],110,bx,by+sin(t*.8)*3);bl([[2,1]],48,bx+92,by+34+sin(t*1.1+1)*4);
 const ca=[0,1].map(f=>capa('ca'+f,q=>cardumen(q,f)));for(let i=0;i<(alto?4:2);i++){const Q=W+150,x=Q-((t*(9+i*4)+u*.1+i*173)%Q)-80;D(ca[fl(t*4+i)%2][rd(k)],x,(alto?F-270+i*58:F-122+i*40)+sin(t*.8+i*2)*6)}
 pone(capa('ar',q=>arrecife(q,al)),PM,u*.22,F-al+66,1);
 for(let i=0;i<12;i++){const v=9+i%4*4,Y=H-((t*v+i*H/12+hs(i,70)*30)%(H+20)),X=((hs(i,71)*W-u*.3+sin(t+i)*4)%W+W)%W;R(X,Y,i%3?1:2,i%3?1:2,k>1.4?LV:'#d8fff4')}
};
/* ---------- el pueblo (y = pie de cada cosa; d = hacia dónde mira) ---------- */
const NU=['#8a5c44','#a8745a','#74503c'];
const nutria=(x,y,o={})=>{const d=o.d||1,c=NU[o.c||0],l='#e8c8a0',s=no(c,.35),T=y-18; // parada, 18 px
 tl(s,3,x-d*3,y-3,x-d*8,y-1);EB(x-4,y-13,9,13,c);EB(x-2+d,y-11,5,9,mix(c,l,.6));R(x-4,y-1,3,1,s);R(x+1,y-1,3,1,s);EB(x-5,T,11,9,c);P(x-5,T+1,s);P(x+5,T+1,s);EB(x-3+d,T+3,7,5,l);P(x-2+d,T+3,INK);P(x+2+d,T+3,INK);P(x+d,T+4,INK);
 if(o.h){R(x-6,T+1,13,1,no(o.h,.2));R(x-3,T-2,7,3,o.h)}if(o.m){R(x-3,y-10,7,6,o.m);R(x-3,y-10,7,1,cl(o.m,.4))}
 (o.br||[]).forEach((m,i)=>{L(x+(i?3:-4),T+9,x+m[0],T+m[1],i?c:s,2);R(x+m[0],T+m[1],2,2,l)})};
const nutNada=(f,k=0)=>draw(26,12,()=>{const c=NU[k],l='#e8c8a0',s=no(c,.35);tl(s,2,8,6+f,3,7,0,6-f*2);EB(5,3,15,7,c);EB(9,6,9,4,mix(c,l,.5));EB(16,1,9,8,c);EB(19,3,7,5,l);P(20,3,INK);P(23,3,INK);P(22,4,INK);P(17,1,s);L(13,8,f?17:12,10,s,2);L(7,8,f?4:8,10,s,2)});
const cria=(x,y,k)=>{EB(x-7,y-5,14,6,NU[k]);EB(x-9,y-7,8,7,NU[k]);EB(x-9,y-5,6,4,'#f0d8b4');P(x-8,y-4,INK);P(x-5,y-4,INK);P(x-7,y-3,INK);R(x-1,y-6,2,7,'#8ab04a');R(x+3,y-5,2,6,'#6a9a48')}; // dormida, envuelta en algas
const cangrejo=(x,y,o={})=>{const c=o.c||'#e8604c',s=no(c,.3),b=o.b||0;for(const d of [-1,1]){for(let i=0;i<3;i++)L(x+d*(3+i),y-3,x+d*(5+i*2),y-1,s);L(x+d*4,y-5,x+d*7,y-7-b,c);EB(x+d*7-2,y-10-b,5,4,c);P(x+d*7,y-10-b,s);P(x+d*2,y-8,s);R(x+d*2-(d<0?1:0),y-10,2,2,CR);P(x+d*2-(o.d<0?1:0),y-9,INK)}EB(x-5,y-7,11,6,c);R(x-3,y-6,5,1,cl(c,.3));R(x-1,y-3,3,1,s);if(o.h){R(x-3,y-11,7,2,o.h);R(x-4,y-9,9,1,no(o.h,.3))}};
const pulpo=(x,y,o={})=>{const c=o.c||'#c86a9a',s=no(c,.28),d=o.d||1,T=y-(o.a||12);for(let i=0;i<5;i++){const X=x-6+i*3;tl(i%2?c:s,2,X,y-4,X+(i<2?-1:i>2?1:0),y-1,X+(i<2?-3:i>2?3:1),y-1)}EB(x-6,T,13,y-T-2,c);EB(x-4,T+1,6,3,cl(c,.3));P(x+3,T+2,s);P(x+4,T+5,s);const e=T+(y-T)*.45;for(const a of [-3,1]){R(x+a+d,e,2,3,CR);P(x+a+d+(d>0?1:0),e+1,INK)}R(x-1+d,e+4,3,1,s);if(o.z){R(x-3+d,e,2,2,c);R(x+1+d,e,2,2,c)}
 if(o.h){R(x-4,T-1,9,2,o.h);EB(x-5,T-5,11,5,o.h);R(x-4,T,9,1,no(o.h,.2))}};
const caballito=(x,y,c=NA,d=-1)=>{const s=no(c,.25);tl(c,2,x,y-7,x+1,y-4,x,y-2);P(x-d,y-1,s);P(x-d*2,y-2,s);EB(x-2,y-8,4,5,c);R(x-1,y-11,3,4,c);R(x+(d>0?2:-3),y-10,2,1,c);P(x,y-10,INK);P(x-d,y-12,s);P(x-d*2,y-6,cl(c,.5));P(x-d*2,y-7,cl(c,.5))};
const pez=(x,y,c=NA,d=-1,k=5)=>{EB(x-k/2,y-2,k,4,c);pg(c,x-d*k*.3,y,x-d*k*.9,y-2.5,x-d*k*.9,y+2.5);P(x+d*(k/2-2),y-1,INK);R(x,y-2,1,4,cl(c,.5))};
const tortuga=f=>draw(34,20,()=>{const c='#6aa86a',s='#3f7a58';tl(c,3,9,13,f?6:4,f?18:11);tl(c,3,22,13,f?17:20,f?18:10);EB(5,3,20,11,'#a87848');EB(7,3,16,8,'#c89a60');for(let i=0;i<4;i++)R(8+i*4,5+(i%2)*2,3,3,'#8a6038');R(5,11,20,2,'#e8d4a4');EB(23,7,9,7,c);P(29,9,INK);P(30,11,s);tl(s,2,6,12,2,13)});
const tortu=(x,y)=>D(flipX(tortuga(0)),x-17,y-18);
// buzo del pueblo: 21 px con su escafandra de bronce. t traje, br brazos, sit
const buzo=(x,y,o={})=>{const d=o.d||1,t=o.t||'#d8b878',s=no(t,.28),h=o.sit?16:o.ch?16:21,T=y-h;if(o.sit){R(x-3,T+12,d>0?9:7,2,s);R(x+(d>0?4:-5),T+12,2,5,s)}else for(const a of [-4,1]){R(x+a,y-6,3,5,a<0?s:t);R(x+a-(a<0?1:0),y-2,4,2,'#5a5468')}R(x-4,T+8,9,h-13,t);R(x+3,T+9,2,h-14,s);R(x-4,T+8,9,1,BZ);
 EB(x-5,T-1,11,10,BZ);EB(x-4,T,5,4,cl(BZ,.35));EB(x-3+d*2,T+2,6,6,'#5a7a90');EB(x-2+d*2,T+3,4,4,o.p||'#f0c8a4');P(x-1+d*2,T+4,INK);P(x+1+d*2,T+4,INK);R(x-1,T-2,3,1,no(BZ,.2));
 (o.br||[]).forEach((m,i)=>{L(x+(i?3:-4),T+9,x+m[0],T+m[1],i?t:s,2);R(x+m[0],T+m[1],2,2,'#f0c8a4')})};
const cart=(s,x,y,c=MO,f=BL)=>{const w=tw(s)+10,a=rd(x-w/2);R(a-1,y-1,w+2,13,no(MC,.1));R(a,y,w,11,c);R(a,y,w,1,cl(c,.2));txt(s,x,y+3,f,1,.5)};
const farol=(x,y,c=BL,r=20)=>{halo(x,y+4,r,c,'14');R(x-1,y-3,2,3,BZ);R(x-3,y,6,2,BZ);R(x-2,y+2,4,6,'#fff4c8');R(x-3,y+2,1,6,no(BZ));R(x+2,y+2,1,6,no(BZ));R(x-3,y+8,6,1,BZ)};
/* ---------- piedras, corales y arena ---------- */
const roca=(x,y,w,h,c,k=0)=>{const f=i=>h*clamp(sin(PI*clamp((i+.5)/w,.03,.97)),0,1)**.55*(.86+.14*sin(i*.35+k))+hs(fl((i+k)/3),k)*2;Fx(0,w,1,i=>{const a=f(i),m=i/w;R(x+i,y-a,1,a,m>.68?no(c,.24):m<.22?cl(c,.08):c);R(x+i,y-a,1,1,cl(c,.28))});for(let i=0;i<w*h/60;i++){const a=hs(i,k+4)*(w-7)+2,b=hs(i,k+5)*h*.7;if(b<f(a)-3&&b<f(a+4)-3)R(x+a,y-b-1,3+hs(i,k)*4,1,i%2?no(c,.2):cl(c,.12))}};
const ramas=(x,y,h,c,l,K=2)=>{const r=(x,y,a,n,k)=>{const X=x+cos(a)*n,Y=y-sin(a)*n;L(x,y,X,Y,c,k>1?3:2);if(k<1){R(X,Y-1,2,2,l);return}r(X,Y,a+.42,n*.74,k-1);r(X,Y,a-.4,n*.74,k-1);if(k>1)r(X,Y,a,n*.6,k-2)};r(x,y,PI/2,h*(K>2?.31:.34),K)};
const tubos=(x,y,c,n=3,h=14)=>{for(let i=0;i<n;i++){const a=x+(i-(n-1)/2)*5,b=h*(.6+hs(i,x)*.5);R(a-2,y-b,5,b,c);R(a+1,y-b,2,b,no(c,.2));EB(a-3,y-b-2,7,4,cl(c,.25));EB(a-2,y-b-1,5,2,no(c,.55))}};
const anem=(x,y,c,l=cl(c,.4))=>{for(let i=-3;i<4;i++){L(x+i,y-1,x+i*2,y-6-(3-abs(i)),i%2?c:cl(c,.2));P(x+i*2,y-7-(3-abs(i)),l)}EB(x-4,y-3,8,4,no(c,.15))};
const cerebro=(x,y,r,c)=>{for(let j=0;j<r;j++){const m=rd(rz(r*r-j*j));for(let i=-m;i<m;i++)P(x+i,y-j-1,sin(i*.9+sin(j*1.1)*2)>.35?no(c,.22):i+j<-r*.2?cl(c,.2):c)}};
const conchas=(x,y,n,k=0)=>{for(let i=0;i<n;i++){const a=x+hs(i,k+x)*n*5,c=['#f4e0d0','#f0b0a0','#c8b8e0',NA][i%4];EB(a,y-3,5,3,c);R(a+1,y-3,1,2,no(c,.2));R(a+3,y-3,1,2,no(c,.2))}};
const abanico=(x,y,r,c)=>{for(let a=.35;a<2.9;a+=.16){const n=r*(.8+hs(rd(a*9),x)*.25);L(x,y,x+cos(a)*n,y-sin(a)*n,c)}for(let k=.4;k<1;k+=.2)for(let a=.4;a<2.8;a+=.09)P(x+cos(a)*r*k,y-sin(a)*r*k,cl(c,.2))};
// arena con canto claro; debajo, tierra del fondo del mar en capas y lo que quedó enterrado
const fosil=(x,y,r,c)=>{for(let a=0;a<15;a+=.12){const m=r*(1-a/16);R(x+cos(a)*m,y+sin(a)*m,2,2,fl(a*3)%2?c:cl(c,.2))}};
const guarida=(x,y,w,h,f)=>{for(const [d,c] of [[2,'#8a80a0'],[0,'#262a50']])Fx(-d,h,1,j=>{const m=(w/2+d)*(1-((h-j)/(h+d))**2)**.5;R(x+w/2-m,y+j,m*2,1,c)});f(rd(x+w/2),y+h);R(x-3,y+h,w+6,3,'#8a80a0');R(x-3,y+h,w+6,1,'#c0b8cc')}; // cuevita bajo la arena
const vasija=(x,y,h,c,k=AZ)=>{const w=h*.62;Fx(0,h,1,j=>{const u=j/h,m=u<.14?w*.2:u<.22?w*.16:w*.5*sin(PI*clamp((u-.12)*1.02,0,1)**.78)**.7+1;R(x-m,y-h+j,m*2,1,c);R(x+m*.4,y-h+j,m*.6,1,no(c,.25));R(x-m*.7,y-h+j,m*.22,1,cl(c,.3));if((j>h*.4&&j<h*.44)||(j>h*.56&&j<h*.6))R(x-m,y-h+j,m*2,1,k)});R(x-w*.26,y-h,w*.52,2,cl(c,.3));for(const d of [-1,1])tl(no(c,.15),1,x+d*w*.2,y-h*.92,x+d*w*.44,y-h*.88,x+d*w*.44,y-h*.68)};
const arena=(w,h,c,fn,b='#54607e')=>{R(0,0,w,h,b);Fx(0,w,1,x=>{const a=14+sin(x*.06)*2+sin(x*.17)*1.5,m=30+sin(x*.035+1)*4,k=62+sin(x*.05+2)*6;R(x,0,1,a,no(c,.1));R(x,a,1,2,no(c,.32));R(x,a+2,1,m-a,mix(c,b,.62));R(x,m+2,1,k-m,b);R(x,k,1,h-k,no(b,.3));R(x,k+34,1,h,no(b,.52));P(x,k,cl(b,.12))});
 for(let i=0;i<w*h/260;i++){const x=hs(i,80)*w,y=5+hs(i,81)*(h-6);R(x,y,2+hs(i,82)*7,1,y<14?no(c,.24):y<30?mix(c,b,.45):hs(i,83)>.5?cl(b,.12):no(b,.4))}
 for(let i=0;i<w/16;i++){const x=hs(i,84)*(w-16)+4,y=24+hs(i,85)*(h-30),r=4+hs(i,86)*8,k=mix(b,['#8a8ab0','#a87a8a','#6a9a9a'][i%3],.35);EB(x,y,r*1.5,r,no(k,.3));EB(x,y,r*1.4,r*.75,k);R(x+r*.3,y+1,r*.5,1,cl(k,.3))}
 fn(w>=600?40:20);R(0,0,w,1,'#fffbe0');R(0,1,w,2,cl(c,.35));R(0,3,w,1,no(c,.16));Fx(0,w,9,x=>R(x+hs(x)*6,6+hs(x,2)*5,5,1,cl(c,.3)));
 for(const x of [0,w-9])for(let y=4,i=0;y<h;y+=10,i++){R(x+(x?0:0),y,9,9,no(b,i%2?.1:.22));R(x,y,9,1,cl(b,.25))}};
/* ---------- algas: el bosque de algas gigantes. Guardería de nutrias, bote dado vuelta y mascarón que se peina ---------- */
const macizo=(x,y,h,o={})=>{const c=o.c||AL,k=o.n||3;for(let i=0;i<k;i++)alga(x+(i-(k-1)/2)*4,y,h*(1-abs(i-(k-1)/2)*.12),i%2?mix(c,'#a8b850',.3):c,{s:i*1.7+x,i:(o.i||0),A:o.a,a:o.a||5,l:o.l||14,g:3,e:7,p:12+i*3})};
const columnaRoca=(h,c,f)=>S([26,4],[h,7],(w,H)=>{for(let y=0,i=0;y<h;i++){const n=min(h-y,9+fl(hs(i,h)*5)),a=y<3?-2:rd(hs(i,h+3)*3),b=w-(y<3?-2:rd(hs(i,h+7)*3));R(a,y,b-a,n,i%2?c:cl(c,.1));R(a,y,b-a,1,cl(c,.35));R(b-6,y+1,6,n-1,no(c,.25));R(a+3,y+4,5,1,no(c,.18));R(a,y+n-1,b-a,1,no(c,.4));y+=n}f&&f(w)});
BAH.esc.algas={w:660,anchoPaso:20,pasos:[{x:176,y:20,alto:50},{x:318,y:50,alto:48},{x:462,y:20,alto:48},{x:606,y:46,alto:50}],
pared:(h,ar)=>ar?S([30,8],h,(w,H)=>{ // un atado de algas que cuelga de sus boyas de vidrio, con un farol en la punta
 for(const [x,c] of [[4,'#78c04a'],[24,'#5aa844'],[14,'#a8d058']])for(let y=12,i=0;y<H-14;y++){R(x+sin(y*.06+x)*2,y,4,1,no(c,.28));if(y%8===0){const d=(i++)%2?1:-1,a=x+2+sin(y*.06+x)*2;pg(i%3?c:cl(c,.25),a,y-3,a+d*7,y,a+d*13,y+9,a+d*4,y+6);EB(a+d*3-2,y-3,4,4,'#f0e07a')}}
 for(const [x,y,r,c] of [[4,8,7,'#5ac8c0'],[25,9,7,'#4aa8d8'],[15,5,8,'#8ae8c8']]){EQ(x,y,r,c);EB(x-r+2,y-r+2,4,4,'#f0fff4');for(let i=-1;i<2;i++)L(x+i*4,y-r+2,x+i*3,y+r-2,no(c,.3))}
 for(const y of [40,84,H-24]){R(3,y,25,4,CO);R(3,y,25,1,cl(CO,.4));R(3,y+3,25,1,no(CO,.3));R(12,y-1,5,6,cl(CO,.2))}
 pg('#78c04a',2,H-20,29,H-20,24,H-9,7,H-9);R(9,H-10,13,2,BZ);R(8,H-8,15,8,'#ffd86a');R(10,H-7,5,5,'#fff8d0');R(8,H-2,15,2,BZ);R(15,H-8,1,7,BZ)})
 :columnaRoca(h,'#a07ab0',w=>{R(-2,0,w+4,2,'#8ad070');for(let i=0;i<8;i++)R(-2+i*4,2,2,1+hs(i,h)*4,'#5aa85a');for(const [x,c] of [[5,CO],[20,NA]])for(let i=-2;i<3;i++){L(x,0,x+i*2,-5+abs(i),c);P(x+i*2,-5+abs(i),CR)}if(h>40){EB(8,14,11,11,'#5a3f78');EB(9,15,9,9,BL);R(13,15,1,9,'#5a3f78');R(9,19,9,1,'#5a3f78');R(6,25,15,2,'#d8c8e0')}else EB(9,8,7,5,'#7a5a94')}),
fondo(w){
 // al fondo, el bosque: troncos cada vez más cerca
 for(let i=0;i<34;i++){const x=6+i*19.6+hs(i,1)*9;alga(x,0,70+hs(i,2)*66,mix(AL,'#3aa0a8',.62),{s:i*2.1,a:6,l:11,b:0,g:2})}
 for(let i=0;i<9;i++)roca(-10+i*77+hs(i,6)*18,0,54+hs(i,7)*26,16+hs(i,8)*16,mix('#5a6a94','#3a98a8',.45),i);
 for(let i=0;i<15;i++){const x=22+i*44+hs(i,9)*12;if([88,248,418,540].every(q=>abs(x-q)>30))macizo(x,0,84+hs(i,10)*52,{c:mix(AL,'#3aa0a8',.34),n:2,l:13})}
 encima(()=>{for(let i=0;i<4;i++)R(-24,-60+i*12,w+48,60-i*12,'#3a98a81c')});
 // entrada: el bote dado vuelta donde viven las nutrias
 roca(0,0,30,24,'#5a6a8c',3);macizo(9,0,132,{l:15,a:3});
 {const X=88;for(const a of [-32,28]){R(X+a,-26,4,26,MO);R(X+a,-26,1,26,MC)}R(X-30,-25,60,25,'#a07c5a');Fx(0,60,6,i=>R(X-30+i,-25,1,25,MO));Fx(0,60,1,i=>{const v=hs(i,3);if(v>.7)R(X-30+i,-24+v*18,2,1,MO)});
 Fx(-46,47,1,i=>{const u=i/46,a=20*(1-u*u)**.55;R(X+i,-26-a,1,a+2,'#4a8a98');R(X+i,-26-a,1,2,'#8ac8c8');if(a>8)P(X+i,rd(-26-a*.55),'#2f6a80');if(a>13)P(X+i,rd(-26-a*.8),'#2f6a80');R(X+i,-26,1,3,i%12?CR:'#c8b898')});R(X-3,-49,6,6,'#8a7a9a');R(X-4,-50,8,2,'#b0a0b8');
 txt('N-7',X+20,-37,CR);R(X-22,-20,12,20,'#3a6a70');R(X-21,-19,10,19,'#5aa098');P(X-13,-9,BZ);EQ(X+8,-14,7,BZ);EQ(X+8,-14,5,BL);R(X+7,-19,1,10,BZ);R(X+3,-14,10,1,BZ);R(X-1,-5,18,3,MO);for(let i=0;i<4;i++)anem(X+1+i*5,-4,i%2?CO:RS);farol(X-27,-23,BL,16)}
 nutria(56,0,{c:1,d:1,h:'#e8b850',br:[[-8,9],[8,4]]});L(65,-18,65,0,MC);R(62,-3,7,3,NA);cangrejo(136,0,{h:'#3a78b8',d:-1});R(141,-14,6,5,CR);P(144,-12,CO);conchas(118,0,3);
 // la guardería: hamacas de algas entre dos troncos y la niñera que lee
 macizo(206,0,140,{a:3,l:12});macizo(290,0,138,{a:3,l:12});cart(W3('GUARDERÍA','NURSERY','BERÇÁRIO'),248,-122,'#3a5a58');L(228,-122,214,-128,MC);L(268,-122,284,-128,MC);
 [[-96,0],[-70,1],[-44,2]].forEach(([y,k])=>{for(let i=0;i<=74;i++){const u=i/74,b=y+sin(u*PI)*9;R(211+i,b,1,3,i%9<5?'#7aa84a':'#94c05a');if(i%7===3)R(211+i,b+3,2,3+hs(i,k)*4,'#5a8a48')}cria(236,y+7,k);cria(262,y+7,(k+1)%3)});
 roca(222,0,26,9,'#7a7a9c',5);nutria(236,-7,{c:2,h:RS,br:[[5,10],[8,10]]});R(243,-17,8,6,CR);R(246,-17,1,6,CO);roca(256,0,26,14,'#6a7298',8);cerebro(270,-10,8,'#c8788a');P(262,-116,BL);
 // almejería: la nutria que abre almejas sobre una piedra, y la hamaca de la nena
 macizo(346,0,146,{l:15,a:4});macizo(440,0,120,{l:13});
 tl(MC,3,344,-112,372,-116,404,-110,438,-104);for(const x of [373,391])L(x,-113,x,-42,'#e8d8a8');R(370,-42,25,3,MC);R(370,-42,25,1,CR);buzo(382,-38,{sit:1,ch:1,t:RS,br:[[-9,4],[9,4]]});R(374,-50,1,8,'#e8d8a8');
 roca(400,0,36,13,'#8a7a9c',2);EB(406,-18,11,5,'#d8d0e8');EB(406,-15,11,4,'#a898c0');R(420,-16,8,3,'#f0b0a0');nutria(429,-0,{c:0,d:-1,m:CR,br:[[-10,5],[-8,8]]});R(417,-17,5,5,'#8a8aa8');conchas(342,0,9);cangrejo(362,0,{c:NA,d:1,b:2});ramas(334,0,22,'#c8686a','#f8b0a0');
 // el mascarón de proa: una sirena de madera con pelo de algas, y dos peluqueras
 {const X=540,k='#a87e58',s='#7a5842',l='#d0a878';roca(498,0,96,15,'#66709a',4);pg(s,X-22,-6,X+24,-6,X+16,-20,X-8,-22);pg(k,X-22,-10,X-14,-24,X+8,-32,X+14,-52,X+24,-52,X+27,-36,X+16,-16,X-4,-8);for(let i=0;i<7;i++)for(let j=0;j<3;j++)EB(X-15+i*4,-22+j*4-i*.9,4,4,i%2?s:l);pg('#4a98a0',X+12,-50,X+25,-50,X+27,-36,X+13,-36);R(X+13,-43,13,1,BZ);R(X+16,-57,6,7,k);
 EB(X+11,-71,16,17,l);EB(X+14,-69,8,8,cl(l,.3));R(X+14,-63,3,1,s);R(X+21,-63,3,1,s);R(X+18,-61,1,3,s);R(X+17,-57,4,1,CO);P(X+13,-60,'#e09a7a');P(X+24,-60,'#e09a7a');tl(l,3,X+26,-46,X+34,-38,X+30,-30);
 for(let i=0;i<7;i++)tl(i%2?'#6aa04a':AL,3,X+16-i,-70+i,X+4-i*3,-68+i*2,X-8-i*3,-52+i*3,X-12-i*4,-36+i*2);for(let i=0;i<5;i++)tl('#7ab050',2,X+16+i*2,-71,X+27,-68+i,X+30+i,-58);R(X+10,-73,18,3,BZ);for(let i=0;i<4;i++)P(X+12+i*5,-74,[CO,LV,RS,NA][i]);
 R(X-44,-30,18,2,MC);L(X-43,-28,X-46,0,MO,2);L(X-28,-28,X-25,0,MO,2);R(X-43,-14,16,1,MO);nutria(X-35,-30,{c:1,m:TQ,br:[[6,3],[11,6]]});R(X-23,-43,8,2,CR);for(let i=0;i<4;i++)P(X-23+i*2,-41,CR);
 nutria(X+42,-0,{c:2,d:-1,m:RS,br:[[-7,8],[-9,2]]});R(X+30,-20,5,4,LV);R(X+31,-22,2,2,CR)}
 abanico(500,0,24,'#a86ab8');tubos(484,0,'#d89a5a',3,18);
 // cierre: roca y último macizo
 macizo(576,0,126,{l:13,a:3});roca(622,0,40,28,'#5a6a8c',7);macizo(648,0,138,{l:15,a:3});ramas(630,-22,18,'#d87a78','#f8c0a8');
 for(let i=0;i<30;i++){const x=hs(i,12)*(w-10);if([80,236,382,430,532,570].every(q=>abs(x-q)>22))alga(x,0,8+hs(i,13)*12,i%3?'#4a9a5c':'#7ab04c',{s:i,a:2,l:5,b:0,g:1,p:3,e:4})}
 tubos(150,0,'#b87ac0',4,15);anem(296,0,CO);anem(456,0,RS);cerebro(478,0,7,'#d8a060');conchas(196,0,4,2);
},
piso(w,h){arena(w,h,'#e0cf98',(X)=>{ // almejas enterradas, anguilas de jardín y un ancla olvidada
 fosil(X+250,86,11,'#8a7a9c');fosil(X+470,46,9,'#a88a8c');fosil(X+30,60,7,'#8a7a9c');guarida(X+392,38,58,24,(x,y)=>{R(x-24,y-9,20,2,MC);R(x-22,y-7,2,7,MD);R(x-8,y-7,2,7,MD);cangrejo(x+6,y,{d:-1});R(x-17,y-12,5,3,CR);farol(x+21,y-17,BL,12)});
 tl('#5a6484',4,X+92,34,X+92,70);tl('#5a6484',4,X+74,58,X+80,70,X+92,74,X+104,70,X+110,58);R(X+82,38,22,4,'#6a7698');EQ(X+92,30,5,'#6a7698');EQ(X+92,30,2,'#4a4a68');
 for(const x of [196,236]){pg('#c89a78',X+x,50,X+x+14,40,X+x+28,50);pg('#e8c8a8',X+x,51,X+x+28,51,X+x+14,59);for(let i=0;i<4;i++)L(X+x+14,42,X+x+3+i*7,50,'#a87a64');R(X+x+9,50,2,1,INK);R(X+x+16,50,2,1,INK)}
 vasija(X+300,66,22,'#c87a54');for(let i=0;i<4;i++)P(X+286-i*4,60+i%2*3,BL)},'#6a5a78')},
vivo(w,t){const n=fl(t*3)%2; // con la luz del camino, el bosque también se oscurece
 const tn=memo('tn',()=>draw(w,150,()=>{g.translate(0,150);BAH.esc.algas.fondo(w);encima(()=>R(0,-150,w,150,AZ))}));alfa(va*.32);D(tn,0,-150);R(0,3,w,200,AZ);alfa(1);
 for(const [x,y,v,r,k] of [[96,-84,.5,34,1],[300,-60,.42,46,0],[520,-104,.6,40,2]]){const u=sin(t*v+x),d=cos(t*v+x)>0,c=memo('nn'+n+k,()=>nutNada(n,k));D([flipX(c),c][+d],x+u*r-13,y+cos(t*v*2+x)*7)}
 const q=t*.07-1,T=memo('to'+n,()=>{const c=draw(34,34,()=>{g.drawImage(tortuga(n),0,14);R(9,14,13,4,CO);buzo(14,18,{sit:1,ch:1,t:'#7ac0d8'})});return c});D([flipX(T),T][+(cos(q)>0)],313+sin(q)*290,-138+sin(t*1.2)*3);
 for(let i=0;i<9;i++){const x=(i*77+30-t*(8+i%3*4))%w,X=(x+w)%w;DM('pz'+i%3,()=>draw(12,8,()=>pez(5,4,['#f8a04a',RS,'#ffe070'][i%3],-1,6)),X,-34-hs(i,14)*74+sin(t*1.5+i)*4)}
 DM('bb'+n,()=>draw(14,14,()=>{EB(2,1+n*2,4,4,'#d8fff480');P(9,8-n*3,'#d8fff4');EB(8,2,3,3,'#d8fff460')}),82,-68-(t*9%8));
 DM('cj'+n,()=>draw(24,14,()=>cangrejo(12,14,{b:n*2,c:'#e8604c'})),452,-13);
}};
/* ---------- cocina: el pulpo cocinero con ocho ollas a la vez; las burbujas de la sopa se juntan en embudos de bronce ---------- */
const tabla=(x,y,w,h,c,s=8,k=0)=>{R(x,y,w,h,c);for(let j=0;j*s<h;j++){const n=min(s,h-j*s);R(x,y+j*s,w,1,cl(c,.1));R(x,y+j*s+n-1,w,1,no(c,.42));for(let i=0,a=hs(j,k)*30;a<w;i++,a+=34+hs(i,j+k)*30){R(x+a,y+j*s,1,n,no(c,.42));P(x+a+2,y+j*s+3,no(c,.5));if(a+14<w)R(x+a+7,y+j*s+3+i%2*2,7+hs(i,j)*8>w-a?1:7,1,no(c,.15))}}};
const viga=(x,y,w,h=7,c=MD)=>{R(x,y,w,h,c);R(x,y,w,1,cl(c,.32));R(x,y+h-1,w,1,no(c,.5));for(let i=8;i<w-8;i+=23){R(x+i,y+3,7,1,no(c,.25));P(x+i-4,y+2,BZ)}};
const ojo=(x,y,r)=>{EQ(x,y,r+5,no(BZ,.35));EQ(x,y,r+4,BZ);EQ(x-1,y-1,r+2,cl(BZ,.3));EQ(x,y,r+1,no(BZ,.4));hueco(()=>EQ(x,y,r,'#000000'));for(let i=0;i<8;i++){const a=i*PI/4+.4;P(x+cos(a)*(r+3),y+sin(a)*(r+3),no(BZ,.5))}pg('#ffffff30',x-r*.6,y,x,y-r*.7,x+r*.3,y-r*.7,x-r*.4,y+r*.3)};
const olla=(x,y,c,w=12,h=11)=>{R(x-w/2,y-h,w,h,c);R(x-w/2,y-h,2,h,cl(c,.3));R(x+w/2-3,y-h,3,h,no(c,.28));R(x-w/2-1,y-h,w+2,2,cl(c,.35));R(x-w/2-2,y-h+4,2,3,no(c,.3));R(x+w/2,y-h+4,2,3,no(c,.3));EB(x-w/2+1,y-h-1,w-2,3,no(c,.4))};
const OL=[['#c87a48','#a8e070'],['#4a86b0','#ffd070'],['#c85a50','#f0f0d8'],['#d8a850','#ff9a6a'],['#5a9a7a','#f8b0d0'],['#b87048','#8af0d0'],['#6a70b0','#ffe890'],['#c86a80','#b0d870']];
const chef=n=>draw(140,66,()=>{const X=70,Y=42,c='#d8648c',s=no(c,.28); // ocho brazos, uno por olla
 for(let i=0;i<8;i++){const x=7+i*14+14,d=x<X?-1:1,f=(i+n)%2*3,k=abs(i-3.5);tl(i%2?c:s,3,X+d*4,Y-3-k*.6,X+d*(5+k*6),Y-9-k*3,x-d*2,Y-7+f,x,Y+1+f);R(x-1,Y+f-2,3,3,cl(c,.35));R(x,Y+1+f,1,13-f,CR);R(x-1,Y+11,3,3,MC);for(let j=1;j<4;j++)P(X+d*(5+k*6*j/4),Y-7-k*2.4*j/4,cl(c,.4))}
 EB(X-6,Y-10,13,11,c);EB(X-4,Y-9,6,3,cl(c,.35));P(X-4,Y-2,s);P(X+5,Y-3,s);for(const a of [-4,2]){R(X+a,Y-7,3,4,CR);R(X+a+n,Y-6,2,2,INK)}R(X-1,Y-2,3,1,s);
 R(X-5,Y-12,11,3,CR);EB(X-6,Y-16,13,6,CR);R(X-5,Y-10,11,1,'#c8b8b8');R(X-1,Y-15,1,4,'#d8c8c0');R(X+3,Y-15,1,4,'#d8c8c0')});
const tapa=()=>memo('tapa',()=>giro(7,(u,v,rr)=>rr<4?'#ff5a6a':rr>40?'#1a6a9a':abs(u)<1.2?'#ffffff':v>0&&u<0?'#a8f4ec':'#3ad0d8'));
const barrilito=()=>memo('barr',()=>giro(7,(u,v,rr)=>rr>38?'#ffd060':abs(v)<1?'#3c1c78':u>1&&v<-1&&u<5?CR:fl((v+8)/3)%2?'#a868f0':'#7a40d0'));
const colador=()=>S([22,1],88,(w,h)=>{R(10,0,1,h-26,'#e8d8a8');R(0,h-26,22,3,BZ);R(0,h-26,22,1,CR);for(const [x,c,k] of [[3,'#f0e8e0',0],[11,'#ff9a5a',1],[18,'#8ae0e8',2]]){R(x,h-23,2,12,c);k===1?(EB(x-4,h-13,9,13,c),EB(x-3,h-12,7,4,no(c,.4)),R(x-2,h-5,5,1,cl(c,.5))):(EB(x-3,h-12,7,9,c),EB(x-2,h-10,5,5,no(c,.35)))}});
const mesada=()=>S(62,55,(w,h)=>{const t=h-33;R(0,t,w,5,'#e8c088');R(0,t,w,1,CREAM);R(0,t+1,w,1,'#fff0c0');R(0,t+4,w,1,'#a87048');for(const x of [3,w-8]){R(x,t+5,5,28,'#3a8a9a');R(x,t+5,1,28,'#7ad0d0');R(x-1,h-3,7,3,'#2a6070')}L(8,t+6,14,t+11,'#2a6070',2);L(w-9,t+6,w-15,t+11,'#2a6070',2);R(20,t+5,22,3,'#3a8a9a');R(30,t+6,2,1,BZ);
 R(12,2,40,20,'#e08048');R(12,2,40,1,CREAM);R(12,3,40,2,'#ffc080');R(12,20,40,2,'#a04c38');R(10,6,2,6,BZ);R(52,6,2,6,BZ);R(8,7,2,4,BZ);R(54,7,2,4,BZ);for(let x=15;x<50;x+=5)P(x,6,'#a04c38');EB(23,9,14,8,'#fff0c8');pg('#fff0c8',35,13,41,9,41,17);P(27,12,INK);R(31,10,1,6,'#e8b070')}); // pescadera de cobre
BAH.esc.cocina={w:400,perfil:[[122,28,48,4]],
fondo(w){const Y=-28,p='#6a564e';
 // la cubierta, arriba: baranda, trapeador y macetas
 R(0,-133,w,8,MC);R(0,-133,w,1,CR);for(let x=0;x<w;x+=11)R(x,-132,1,7,MO);R(0,-125,w,3,MO);for(let x=4;x<w;x+=13)R(x,-144,3,11,MD);R(0,-146,w,3,MC);R(0,-146,w,1,cl(MC,.4));
 for(const [x,c] of [[70,CO],[206,RS],[316,NA]]){R(x-6,-140,12,7,'#a8684a');R(x-6,-140,12,1,cl('#a8684a'));anem(x-2,-140,c);anem(x+4,-140,cl(c,.2))}cangrejo(140,-133,{h:CR});L(148,-146,154,-134,CR);R(151,-135,7,2,'#a8d8d0');
 tabla(0,-122,w,126,p,9,3);
 // despensa: altillo con bolsas, redes de cebollas y el gran ojo de buey
 R(0,-98,126,98,'#0c2c5822');viga(0,-100,128,6);for(const [x,h,c] of [[18,16,'#b89a78'],[31,13,'#a88868'],[44,17,'#c0a480']]){EB(x-8,-100-h,16,h+3,c);R(x-8,-104,16,4,c);R(x-3,-101-h,6,3,no(c,.2));R(x-4,-94-h+4,8,1,CO)}pulpo(68,-100,{c:'#7a8ac8',z:1,a:11});txt('Z',78,-116,LV);for(let i=0;i<3;i++){R(90+i*11,-110,9,10,['#8a5a48','#5a7a88','#8a5a48'][i]);R(90+i*11,-110,9,1,CR);R(92+i*11,-106,5,3,CR)}
 ojo(58,-66,19);
 for(const [x,y,c,k] of [[18,-94,'#c878a0',5],[98,-94,'#e8b868',6]]){L(x,y,x,y+13,'#d8c8a0');for(let i=0;i<k;i++)EB(x-6+i%2*5+(i>3?2:0),y+12+fl(i/2)*6,8,8,i%2?c:cl(c,.15));for(let j=0;j<4;j++){L(x-7,y+14+j*5,x+6,y+19+j*5,'#e8e0c8a0');L(x+6,y+14+j*5,x-7,y+19+j*5,'#e8e0c8a0')}}
 viga(2,-34,40,3,MC);[['#6ab8b0',9],['#e8a058',12],['#c87090',8]].forEach(([c,h],i)=>{const x=9+i*12;R(x-4,-34-h,9,h,c);R(x-4,-34-h,2,h,cl(c,.4));R(x-3,-36-h,7,2,MC)});vasija(14,0,27,'#c08058','#e8d0a0');vasija(34,0,20,'#a87060');
 buzo(112,0,{t:'#c0a868',d:-1,br:[[-8,2],[-6,6]]});R(98,-24,8,15,'#c8785a');R(98,-24,8,1,CR);for(let i=0;i<3;i++)EB(98+i*3,-28,3,5,'#8ac060');
 // escalera, y el pilar que separa la despensa
 viga(118,-125,9,8,MC);R(120,-122,8,122+4,MD);R(120,-122,2,122,cl(MD,.25));R(126,-122,2,122,no(MD,.4));for(const y of [-108,-60,-14])R(119,y,10,3,BZ);
 // pared de cobre remachado detrás de la cocina
 const K='#96604a';R(166,-116,140,88,no(K,.3));for(let i=0;i<4;i++)for(let j=0;j<3;j++){const x=167+i*35,y=-115+j*29;R(x,y,34,28,no(K,.16+hs(i,j)*.1));R(x,y,34,1,cl(K,.12));for(const a of [2,31])for(const b of [2,25])P(x+a,y+b,BZ);R(x+6,y+8+hs(i,j)*8,14,1,cl(K,.06))}
 halo(236,Y-34,74,'#ffb060','12');
 // ocho embudos que juntan las burbujas en un caño
 R(180,-112,112,7,no(BZ,.2));R(180,-112,112,2,cl(BZ,.25));R(230,-126,12,16,no(BZ,.2));R(230,-126,3,16,cl(BZ,.25));for(let i=0;i<8;i++){const x=187+i*14;R(x-1,-106,3,6,no(BZ,.3));pg(no(BZ,.12),x-2,-101,x+3,-101,x+7,-94,x-6,-94);R(x-6,-95,13,1,cl(BZ,.4))}EQ(262,-108,6,BZ);EQ(262,-108,5,CR);L(262,-108,265,-111,CO);
 // la cocina de hierro calentada con piedras del volcán
 const H='#46507a';R(176,Y-30,120,30,H);R(174,Y-32,124,4,cl(H,.28));R(174,Y-32,124,1,'#c8d0e8');R(176,Y-28,120,1,no(H,.4));for(let i=0;i<3;i++){const x=181+i*38;R(x,Y-24,34,20,no(H,.3));R(x+2,Y-22,30,16,'#3a1c34');for(let j=0;j<9;j++)EB(x+2+hs(j,i)*24,Y-13+hs(j,i+4)*4,7,6,['#ff8a3a','#e85038','#ffc860'][j%3]);for(let j=7;j<32;j+=6)R(x+j,Y-22,1,16,no(H,.1));R(x+9,Y-26,16,2,BZ)}halo(236,Y-10,40,'#ff9a4a','14');for(const x of [177,290])R(x,Y-2,5,2,no(H,.5));
 R(227,Y-52,18,20,no(MC,.2));R(227,Y-52,18,2,MC);R(224,Y-54,24,3,CO);R(224,Y-54,24,1,cl(CO,.4));OL.forEach(([c],i)=>olla(187+i*14,Y-32,c));
 // pasaplatos con los pedidos colgados y la fila de mozos
 tabla(306,-116,82,60,'#5e6a78',7,5);R(330,-86,50,44,no(MO,.2));R(332,-84,46,40,'#2a4a68');halo(355,-66,22,BL,'1c');cangrejo(343,-46,{h:CR,c:'#c86a5a'});cangrejo(366,-46,{h:CR,c:'#c87a5a',d:-1});R(326,-46,58,4,MC);R(326,-46,58,1,CR);for(const x of [331,375])pg(MD,x,-42,x+6,-42,x,-34);farol(355,-82,BL,14);
 L(308,-96,390,-96,'#d8c8a0');for(let i=0;i<6;i++){const x=334+i*9;R(x,-96,6,8,i%3?CR:'#ffd890');R(x+1,-93,4,1,'#8a90a8');R(x+1,-91,3,1,'#8a90a8')}for(let i=0;i<6;i++)EB(334,-49-i*2,12,3,i%2?CR:'#a8c0d0');
 R(303,-90,25,30,MC);R(305,-88,21,26,'#2c4a4c');txt(W3('HOY','MENU','HOJE'),316,-85,CR,1,.5);EB(311,-76,9,5,LV);pg(LV,318,-74,323,-77,323,-71);R(311,-68,10,1,CR);R(311,-65,7,1,NA);
 // lo que está en el piso: fregadero de caracol, canasto y barril
 vasija(318,Y,21,'#6a8aa8','#e0e8f0');R(352,Y-14,24,14,'#a88a5a');for(let i=0;i<4;i++)R(352,Y-12+i*4,24,1,no('#a88a5a',.3));for(let i=0;i<5;i++)EB(353+i*4,Y-19+i%2,7,7,['#8ac060','#e8b060','#c870a0'][i%3]);nutria(340,Y,{c:0,d:-1,m:CR,h:CR,br:[[-7,3],[6,8]]});EB(329,Y-19,9,3,CR);EB(330,Y-22,7,4,NA);
 for(const [a,y] of [[0,0],[w-9,Y]]){R(a,-125,9,125+y,MD);R(a,-125,2,125+y,cl(MD,.25));R(a+7,-125,2,125+y,no(MD,.4));for(const b of [-112,-66,-46+y*.3])R(a-1,b,11,3,BZ)}
 viga(0,-125,w,8);farol(150,-112,BL,24);R(149,-118,2,4,BZ);
},
piso(w,h){ // tablones, vigas del casco y la sentina con su agua quieta: vecinos que viven abajo
 tabla(0,0,w,h,'#4e4448',12,9);for(let x=26;x<w;x+=74){pg('#6e564a',x,12,x+11,12,x+11,h,x,h);R(x,12,2,h,'#8e725c');R(x+9,12,2,h,'#3e3440');for(let y=24;y<h;y+=20)EB(x+4,y,3,3,BZ)}R(0,34,w,6,'#6e564a');R(0,34,w,1,'#9a7c62');R(0,39,w,1,'#342c3c');
 const nido=(x,y,w,h,f)=>{R(x-2,y-2,w+4,h+4,'#8e725c');R(x,y,w,h,'#1e2c50');halo(x+w/2,y+h/2,h*.7,BL,'16');f(x+rd(w/2),y+h);R(x-2,y+h,w+4,2,'#a88a68')};
 nido(43,16,50,17,(x,y)=>{for(let i=0;i<5;i++)EB(x-22+i*9,y-7-i%2,8,8,i%2?'#e8b868':'#c878a0')});nido(191,16,50,17,(x,y)=>{pez(x-10,y-7,NA,1,9);pez(x+10,y-7,RS,-1,9);EB(x-3,y-4,7,4,CR)});nido(265,46,50,22,(x,y)=>{pulpo(x-10,y,{c:'#7ab0c8',a:12});R(x+4,y-8,16,2,MC);R(x+6,y-6,2,6,MD);R(x+16,y-6,2,6,MD);R(x+8,y-11,5,3,CR)});nido(43,50,50,22,(x,y)=>{R(x-22,y-5,30,4,'#7a9ac0');R(x-22,y-8,3,8,MC);R(x+6,y-7,3,7,MC);cangrejo(x-8,y-5,{c:'#d8784a'});R(x-15,y-6,18,3,'#a8c4d8');farol(x+17,y-15,BL,11)});nido(339,46,50,22,(x,y)=>{for(let i=0;i<3;i++)vasija(x-15+i*14,y,16,['#c08058','#6a8aa8','#a87060'][i])});
 R(0,0,w,13,'#a47c5a');for(let i=0,x=0;x<w;i++){const n=22+hs(i,5)*14;R(x,3,n-1,8,i%2?'#b08862':'#a07656');R(x+n-1,3,1,9,'#5e443e');R(x+4,7,n*.4,1,'#8a6450');P(x+2,5,BZ);x+=n}R(0,0,w,1,'#fff4d8');R(0,1,w,2,'#e0b888');R(0,3,w,1,'#c09468');R(0,12,w,2,'#3a3040');for(const x of [0,w-9]){R(x,13,9,h,MD);R(x,13,2,h,cl(MD,.25));for(let y=20;y<h;y+=26)R(x-1,y,11,3,BZ)}},
vivo(w,t){const n=fl(t*3)%2;DM('chef'+n,()=>chef(n),166,-122);
 OL.forEach(([,c],i)=>{const k=(t*1.1+i*.37)%1,x=187+i*14;EB(x-3+sin(t*4+i),-73-k*18,k<.5?4:3,k<.5?4:3,c);P(x+3,-70-((k+.5)%1)*20,CR)});
 DM('mz'+n,()=>draw(24,20,()=>{cangrejo(12,20,{b:3+n,c:'#d8785a',h:CR});EB(4,5-n,16,3,CR);EB(8,1-n,8,5,'#f0c070')}),352+sin(t*.8)*12,-66);
 DM('ll'+n,()=>draw(40,20,()=>{halo(20,12,18+n,'#ffb060','20')}),216,-46);},
piezas:[{x:42,f:mesada,pl:[[0,62,33],[12,52,53]],abajo:1}],
obst:[{b:'rl',n:8,v:34,fps:9,f:i=>tapa()[i],x:210},{b:'rl',n:8,v:28,fps:7,f:i=>barrilito()[i],x:275},{b:'hg',y:[7,7],hb:[18,12],f:colador,x:346}]};
/* ---------- medusas: la gruta donde las medusas son ascensores. Llevan canastos con vecinos hasta las casas de la pared ---------- */
const GR='#3c3f7c',medu=(c,n,o={})=>draw(30,44,()=>{const l=cl(c,.45);halo(15,10,15,c,'16');for(let i=0;i<5;i++)tl(i%2?c:l,1,7+i*4,12,7+i*4+(i+n)%2*2-1,19,8+i*3.5,o.v?31:25);EB(4,2,22,17,c+'d0');EB(7,4,9,5,l);R(4,11,22,2,l);for(let i=0;i<4;i++)EB(5+i*5,11,5,4,i%2?l:c);if(o.v){R(8,31,14,2,'#e8c890');o.v(15,33);R(8,34,14,6,'#b8885a');for(let i=0;i<7;i++)R(8+i*2,35+i%2*2,1,2,'#8a6040');R(8,33,14,1,'#e8c890');R(9,40,12,1,'#8a6040')}});
const gota=[['#f0509a','#ffb0d8'],['#ff8a4a','#ffe08a'],['#d84ab0','#ffb8f0'],['#ffc040','#fff4b0']];
const casita=(x,y,c)=>{R(x-19,y,38,4,'#6a6ea8');R(x-19,y,38,1,'#a8b0dc');pg('#50548c',x-15,y+4,x+15,y+4,x,y+13);halo(x,y-10,20,BL,'14');EB(x-7,y-24,14,14,'#8a8ec4');R(x-7,y-17,14,17,'#8a8ec4');EB(x-5,y-22,10,12,c);R(x-5,y-16,10,16,c);R(x-5,y-16,10,1,no(c));P(x+2,y-8,BL);EQ(x-13,y-13,3,BL);EQ(x+13,y-13,3,BL);for(let i=-17;i<19;i+=5)R(x+i,y-6,1,6,BZ);R(x-19,y-7,10,1,BZ);R(x+9,y-7,10,1,BZ)};
BAH.esc.medusas={w:660,anchoPaso:20,pasos:[{x:176,y:46,alto:50},{x:318,y:16,alto:50},{x:462,y:48,alto:48},{x:606,y:18,alto:50}],
pared:(h,ar)=>ar?S([28,3],h,(w,H)=>{for(let i=0;i<4;i++){const [c,l]=gota[i],y=H-37*(4-i)-2;for(let k=0;k<6;k++)tl(k%2?l:c,2,4+k*4,y+14,3+k*4+(k%2?2:0),y+24,5+k*3.6,y+37);EB(0,y,28,24,c);R(0,y+12,28,4,c);EB(4,y+2,12,7,l);for(let k=0;k<5;k++)EB(k*5.6,y+13,6,6,k%2?l:c);R(1,y+11,26,1,l);R(8,y+8,2,3,INK);R(18,y+8,2,3,INK);R(12,y+10,4,1,INK)}R(5,H-3,18,2,'#fff4b0')})
 :S([26,5],[h,9],w=>{for(let y=0,i=0;y<h;y+=8,i++){const a=i%2*2-(y<1?4:0);R(a,y,w-a*2,min(8,h-y),i%2?'#e0704a':'#f08a58');R(a,y,w-a*2,1,'#ffc890');R(w-a-6,y+1,6,min(7,h-y-1),'#b84e48');for(let k=0;k<3;k++)P(a+4+k*6,y+4,LV)}for(let i=0;i<5;i++){const x=i*6-2,b=4+i%2*4;R(x,-b,5,b+4,i%2?'#ffa868':'#f07a5a');EB(x-1,-b-1,7,4,'#ffe0a0');EB(x,-b,5,2,'#a83e4c')}}),
fondo(w){const te=x=>-108-14*sin(x*.021+1)+hs(fl(x/5),1)*7-(hs(fl(x/17),2)>.62?-(16-abs(x%17-8)*2):0),su=x=>-146+4*sin(x*.05)+3*sin(x*.13);
 // la pared del fondo, con una boca por la que se ve el mar abierto
 Fx(0,w,1,x=>{const y=su(x);R(x,y,1,-y+2,mix(GR,AZ,.35))});for(let i=0;i<190;i++){const x=hs(i,3)*(w-30),y=-8-hs(i,4)*122;R(x,y,10+hs(i,5)*22,2,mix(GR,i%2?AZ:'#5a62a8',.3));R(x+3,y+2,8,3,mix(GR,AZ,.5))}
 hueco(()=>{for(const [x,y,a,b] of [[190,-104,104,92],[352,-92,82,78],[508,-98,72,70]])EB(x,y,a,b,'#000000')});
 for(const [x,y,a,b] of [[190,-104,104,92],[352,-92,82,78],[508,-98,72,70]])for(let i=0;i<44;i++){const q=i*PI2/44,X=x+a/2+cos(q)*a/2,Y=y+b/2+sin(q)*b/2;EQ(X,Y,3+hs(i,x)*3,mix(GR,'#5a62a8',hs(i,6)*.5));if(i%7===0){halo(X,Y,8,[LV,RS,BL][i%3]);EB(X-2,Y-2,4,4,[LV,RS,BL][i%3])}}
 Fx(0,w,1,x=>{const a=su(x),b=te(x);R(x,a,1,b-a,'#484c94');R(x,a,1,2,'#7a84c4');R(x,b-3,1,3,'#6a72b8');P(x,b,'#2a2c60')});for(let i=0;i<70;i++){const x=hs(i,8)*(w-20);R(x,-138+hs(i,9)*26,6+hs(i,10)*12,2,i%2?'#5a60aa':'#3a3e7e')}
 for(let i=0;i<16;i++){const x=14+i*42;i%3?ramas(x,su(x)+3,13,mix(CO,GR,.35),[LV,RS,BL][i%3]):tubos(x,su(x)+3,mix(VI,GR,.3),3,9)}
 for(let i=0;i<42;i++){const x=hs(i,12)*w,y=te(x);halo(x,y+2,6,LV,'1c');EB(x-1,y,3,3,i%4?LV:RS)}
 // casas en la pared, con balcón: ahí para el ascensor
 casita(40,-62,'#c8685a');casita(148,-44,'#4a98a0');casita(148,-84,'#c89a50');casita(290,-66,'#9a6ac0');casita(436,-52,'#c8685a');casita(488,-82,'#4a98a0');casita(588,-58,'#c89a50');
 cangrejo(30,-62,{h:TQ});caballito(154,-84,RS);pulpo(428,-52,{c:'#e09a5a',a:11});nutria(596,-58,{d:-1,c:1});buzo(282,-66,{t:'#d87a78',br:[[-6,2],[7,4]]});vasija(500,-82,14,'#c87a54',CR);
 // la parada y su cola de pasajeros
 R(58,-40,3,40,BZ);R(116,-40,3,40,BZ);pg('#c8586a',50,-40,127,-40,118,-50,59,-50);R(50,-40,77,2,CR);for(let i=0;i<7;i++)pg(i%2?CR:'#c8586a',50+i*11,-38,61+i*11,-38,55+i*11,-33);cart(W3('ASCENSOR','LIFT','ELEVADOR'),88,-64,'#2c2f68',LV);L(70,-53,70,-50,BZ);L(106,-53,106,-50,BZ);
 buzo(70,0,{d:-1,t:'#e8b858',br:[[-5,12],[5,12]]});R(73,-10,10,9,'#a8583c');R(76,-12,4,2,BZ);cangrejo(94,0,{h:'#e8b858',d:-1});tortu(112,0);
 // taller de canastos: el pulpo teje con todos los brazos
 for(let i=0;i<4;i++){const x=222+i*14,y=i>2?-10:0,X=i>2?236:x;R(X-6,y-10,12,10,'#b8885a');for(let k=0;k<6;k++)R(X-6+k*2,y-9+k%2*4,1,3,'#8a6040');R(X-7,y-11,14,2,'#e8c890')}pulpo(272,0,{c:'#e07a9a',a:14});tl('#e8c890',1,264,-6,258,-12,262,-18,256,-20);tl('#c86a8a',2,266,-5,261,-9);tl('#c86a8a',2,279,-5,286,-9);R(284,-14,9,8,'#b8885a');R(283,-15,11,2,'#e8c890');cart(W3('CANASTOS','BASKETS','CESTOS'),224,-32,'#4a3a58',BL);R(232,-22,2,22,MD);R(214,-22,2,22,MD);
 // árbol de coral, la vendedora de medusitas y la enfermería
 ramas(386,0,92,'#b8587c','#ffc0a0',3);R(384,-34,6,34,'#b8587c');R(384,-34,2,34,'#d87a94');halo(386,-60,44,'#ff9ab0','10');R(378,-3,17,3,'#7a4068');buzo(412,0,{t:RS,d:1,br:[[-6,10],[7,-2]]});for(const [x,y,c] of [[416,-44,LV],[426,-38,'#ffd070'],[433,-48,'#c8a0ff']]){L(420,-15,x,y,CR);halo(x,y-3,8,c,'20');EB(x-4,y-7,9,8,c);R(x-4,y-3,9,2,cl(c,.5));for(let i=0;i<3;i++)R(x-3+i*3,y-1,1,4,c)}
 buzo(440,0,{ch:1,t:'#5ab8c8',d:-1,br:[[-8,2],[5,10]]});
 R(500,-20,48,3,CR);R(502,-17,3,17,'#a8b0d8');R(543,-17,3,17,'#a8b0d8');EB(512,-32,24,13,'#8ab8e8');R(512,-25,24,3,'#c8e4f8');R(518,-31,9,3,CR);R(521,-33,3,7,CR);for(let i=0;i<5;i++)tl('#8ab8e8',1,514+i*5,-22,512+i*6,-14,514+i*5,-10);cangrejo(560,0,{h:CR,d:-1,b:3});nutria(490,0,{c:2,m:CR,br:[[-4,10],[9,2]]});R(498,-19,2,7,CO);
 for(let i=0;i<34;i++){const x=hs(i,14)*(w-12)+6,c=[LV,RS,BL,'#a8a0ff'][i%4],h=4+hs(i,15)*8;if([88,250,412,524].some(q=>abs(x-q)<30))continue;halo(x,-h,h+4,c,'18');R(x-1,-h,2,h,mix(c,GR,.5));EB(x-4,-h-3,9,5,c);R(x-3,-h-2,3,1,CR)}
 for(const x of [0,w-14]){Fx(0,14,1,i=>R(x+i,-128+hs(i,x)*5,1,128,i>10?'#2e3168':'#4a4f94'));for(let y=-118;y<0;y+=13)R(x+2,y,8,2,'#6a72b8')}},
piso(w,h){arena(w,h,'#8a90cc',X=>{for(let i=0;i<20;i++){const x=20+i*33,y=34+hs(i,16)*46,c=[LV,'#c8a8ff',RS][i%3];halo(x,y,13,c,'16');for(const [a,b] of [[-4,8],[0,13],[4,7]])pg(a?mix(c,GR,.4):c,x+a-2,y,x+a,y-b,x+a+3,y)}guarida(170,44,60,24,(x,y)=>{EB(x-20,y-10,16,9,'#8ab8e8');EB(x-1,y-8,12,7,RS);for(let i=0;i<3;i++){R(x-17+i*4,y-3,1,3,LV);R(x+1+i*3,y-3,1,3,CR)}txt('Z',x+13,y-16,LV)});fosil(400,72,12,'#7a80c0');guarida(520,42,56,22,(x,y)=>{vasija(x-14,y,16,'#c87a54');cangrejo(x+8,y,{d:-1})})},GR)},
vivo(w,t){const n=fl(t*2)%2,va=[[c=>(x,y)=>cangrejo(x,y,{c:'#e87a5a'})],[c=>(x,y)=>caballito(x,y,NA)],[c=>(x,y)=>pulpo(x,y+1,{c:'#c86a9a',a:11})]];
 [[22,-40,18,'#7ab8f0'],[132,-66,28,'#8af0d0'],[262,-52,28,'#a8a0f8'],[398,-78,16,'#8af0d0'],[556,-72,24,'#7ab8f0']].forEach(([x,y,a,c],i)=>DM('me'+i%3+c+n,()=>medu(c,n,{v:va[i%3][0]()}),x-15,y-22+sin(t*.6+i*2)*a));
 for(let i=0;i<5;i++)DM('mc'+i%2+n,()=>medu(i%2?'#f0a0d0':'#8af0d0',n),40+i*142+sin(t*.4+i)*12,-118+i%3*14+sin(t*.9+i*2)*6);
 for(let i=0;i<14;i++)P((hs(i,18)*w+t*5)%w,-20-hs(i,19)*90+sin(t+i)*5,i%2?LV:CR)}};
/* ---------- anfora: el patio del palacio hundido, todo encendido. El pueblo sale a ver pasar a la ballena y su cría ---------- */
const MR='#8c9cc8',col5=(x,y,h,roto)=>{const T=y-h;Fx(-5,6,1,i=>R(x+i,T+(roto?hs(i,x)*7:0),1,h-4,i<-3?cl(MR,.25):i>2?no(MR,.35):i%3?MR:no(MR,.18)));for(let k=y-18;k>T+8;k-=19)R(x-5,k,11,1,no(MR,.3));R(x-8,y-5,17,5,cl(MR,.1));R(x-8,y-5,17,1,cl(MR,.55));if(!roto){R(x-6,T,13,3,cl(MR,.15));R(x-9,T-3,19,4,cl(MR,.2));R(x-9,T-3,19,1,cl(MR,.6))}else ramas(x,T+5,12,'#c8687c',LV)};
const friso=(x,y,w)=>{R(x,y,w,12,MR);R(x-2,y-3,w+4,4,cl(MR,.2));R(x-2,y-3,w+4,1,cl(MR,.65));R(x,y+11,w,1,no(MR,.4));for(let i=4;i<w-7;i+=11){tl(TQ,1,x+i,y+7,x+i+3,y+3,x+i+6,y+3,x+i+6,y+6,x+i+4,y+6);P(x+i+9,y+4,BL)}};
const guirnalda=(x0,y0,x1,y1,n,q=16)=>{let a=[x0,y0];for(let i=1;i<=n;i++){const u=i/n,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u+sin(u*PI)*q;L(a[0],a[1],x,y,'#c8d0f0');if(i<n){const c=[BL,LV,RS][i%3];halo(x,y+4,9,c,'20');EB(x-3,y+1,6,5,c);R(x-2,y+6,1,2,c);R(x+1,y+6,1,2,c)}a=[x,y]}};
const panel=(x,w,f)=>{R(x,41,w,45,BZ);R(x+2,43,w-4,41,'#24407a');f();for(let i=3;i<w-2;i+=4)R(x+i,43,1,41,'#1c3468a0');for(let y=46;y<84;y+=4)R(x+2,y,w-4,1,'#1c3468a0')}; // mosaicos del basamento
const mosaico=(w,h)=>{R(0,0,w,h,'#3e4a80');for(let y=36,j=0;y<h;y+=13,j++)for(let i=-1;i<w/26;i++){const x=i*26+j%2*13,a=max(0,x),b=min(w,x+25),v=hs(i,j+3);if(b>a){R(a,y,b-a,12,v>.75?'#4c5a94':v<.2?'#343e70':'#445088');R(a,y,b-a,1,'#6474b0')}}
 R(0,11,w,24,'#24407a');for(const y of [11,33]){R(0,y,w,2,BZ);for(let x=0;x<w;x+=4)P(x+1,y,BL)}for(let x=0;x<w;x+=2)for(let y=14;y<33;y+=2){const q=y-23+3*sin(x*PI/30);R(x,y,1,1,abs(q)<1.5?LV:abs(q-5)<1.5?TQ:'#305290')}for(let x=30;x<w-10;x+=60){if(w>400&&x===90)continue;const c=x%120>60?RS:NA;EB(x-9,18,18,9,CR);EB(x-8,19,16,7,c);pg(c,x+6,22,x+13,17,x+13,27);R(x-5,21,2,2,INK);for(let i=0;i<3;i++)R(x-1+i*3,20,1,5,CR)}
 R(0,0,w,11,'#a4b0d8');for(let x=0;x<w;x+=20){R(x,3,19,7,x%40?'#b0bce0':'#98a6d0');R(x+19,3,1,8,'#5a68a0');R(x+4,7,6,1,'#8a98c8')}R(0,0,w,1,'#ffffff');R(0,1,w,2,'#dce8ff');R(0,3,w,1,'#8492c4')};
const mira=(x,y,i)=>{[()=>cangrejo(x,y,{b:3,c:'#d8685a'}),()=>nutria(x,y,{c:1,br:[[-8,4],[8,3]]}),()=>pulpo(x,y,{c:'#9a7ac8'}),()=>buzo(x,y,{ch:1,t:RS,br:[[-7,1],[7,0]]}),()=>buzo(x,y,{t:'#c8a868',br:[[-6,8],[7,1]]}),()=>tortu(x,y)][i%6]()};
BAH.esc.anfora={w:420,perfil:[[84,32,56,4]],
fondo(w){const Y=-32;
 // la calle de las ánforas: cada una es la casa de un pulpo
 R(0,-34,96,34,'#4c5a94');for(let i=0;i<14;i++)R(hs(i,20)*78,-30+hs(i,21)*26,12,1,'#6474b0');R(0,-36,96,3,cl(MR,.2));for(const [x,h,c] of [[18,40,'#c87a54'],[48,46,'#d89a5a'],[77,36,'#b86a70']]){vasija(x,0,h,c,'#3a5a90');halo(x,-h*.45,12,BL);EB(x-6,-h*.6,12,13,'#4a2c40');EB(x-5,-h*.6+1,10,11,BL);pulpo(x,-h*.32,{c:['#a87ad0','#e0708a','#5aa8b8'][x%3],a:9})}
 vasija(28,-36,17,'#8a7ab0');pulpo(60,-36,{c:'#e09a5a',a:12});R(66,-46,9,2,BZ);R(74,-47,3,4,BZ);cart(W3('ÁNFORA 3','AMPHORA 3','ÂNFORA 3'),44,-62,'#3a3f7c');R(43,-52,2,16,BZ);
 // las dos alas del patio; en el medio, el mar abierto
 R(148,Y-74,58,74,'#1a2c62b0');for(const x of [156,178,200])col5(x,Y,76);friso(146,Y-91,64);pg(MR,144,Y-94,212,Y-94,196,Y-107,178,Y-113);pg(no(MR,.3),154,Y-96,202,Y-96,178,Y-108);EQ(178,Y-101,3,BL);halo(178,Y-101,12,BL);for(const a of [167,189]){R(a,Y-79,1,36,BZ);farol(a,Y-44,BL,13)}R(7,-74,3,38,BZ);EB(6,-77,5,5,BL);vasija(190,Y,22,'#d89a5a',TQ);
 R(374,Y-74,38,74,'#1a2c62b0');for(const [x,h,q] of [[366,52,1],[382,76],[404,76]])col5(x,Y,h,q);friso(372,Y-91,42);guirnalda(208,Y-80,374,Y-80,13,24);guirnalda(8,-70,146,Y-80,9,10);
 // la fuente del ánfora, que sirve luz
 halo(262,Y-34,44,LV,'14');R(256,Y-18,12,18,MR);R(256,Y-18,3,18,cl(MR,.3));pg(MR,232,Y-24,292,Y-24,276,Y-13,248,Y-13);R(230,Y-27,64,4,cl(MR,.25));R(230,Y-27,64,1,CR);R(234,Y-28,56,2,LV);R(248,Y-4,28,4,cl(MR,.1));vasija(262,Y-28,24,'#e8a860','#3a5a90');for(const d of [-1,1])tl(LV,2,262+d*3,Y-52,262+d*10,Y-55,262+d*17,Y-46,262+d*19,Y-28);
 // el público, mirando para arriba
 [[222,0],[238,3],[286,4],[302,1],[322,0],[346,5],[370,2],[393,1]].forEach(([x,i])=>mira(x,Y,i));caballito(262,Y-51,RS);
 for(const [x,y] of [[8,0],[90,0],[140,Y],[216,Y],[328,Y],[414,Y]]){anem(x,y,'#c878d8',LV);halo(x,y-7,10,LV)}
},
piso(w,h){mosaico(w,h);const q=LUZ[0];panel(10,66,()=>{for(const x of [14,42])D(medu(x<20?RS:LV,x&1),x,43)});panel(166,134,()=>{D(ballena(q,74),176,45);D(ballena(q,38,1),254,60)});panel(330,72,()=>[344,366,388].forEach((x,i)=>vasija(x,82,34,[NA,CO,TQ][i],CR)))},
vivo(w,t){const n=fl(t*2)%2;for(let i=0;i<8;i++){const k=(t*.5+i/8)%1;EB(258+sin(i*3+t)*(4+k*14),-86-k*46,3,3,i%2?LV:BL)}
 DM('ban'+n,()=>draw(30,18,()=>{for(const [x,c] of [[4,CO],[18,BL]]){L(x,17,x+n*2,2,CR);pg(c,x+n*2,2,x+n*2+9,5,x+n*2,9)}}),212,-66);
 for(const [x,y,c] of [[120,-122,'#8af0d0'],[330,-128,'#f0a0d0']])DM('mc'+c+n,()=>medu(c,n),x-15,y+sin(t+x)*5)},
piezas:[{x:300,f:()=>S(58,53,()=>{R(0,20,58,33,'#e8d8c0');for(let x=0;x<58;x+=6)R(x+4,24,2,26,'#b89a94');R(0,20,58,1,CREAM);R(0,21,58,3,'#fff4e0');R(0,49,58,4,'#c8b0a0');R(48,24,10,25,'#0c2c5830');pg('#f0a860',12,4,46,4,40,20,18,20);R(9,0,40,5,'#ffc878');R(9,0,40,1,CREAM);R(9,4,40,1,'#b86a48');for(const x of [16,37]){EB(x,6,8,8,'#c87848');EB(x+2,8,4,4,'#fff0c0')}R(26,8,7,8,TQ);R(28,10,3,4,CR)}),pl:[[0,58,32],[9,49,52]]}],
obst:[{b:'rl',n:8,v:32,fps:8,f:i=>memo('anf',()=>giro(7,(u,v,rr)=>rr<6?'#4a2438':rr<13?'#ffd890':rr>40?'#8a3c34':(fl((at(v,u)+PI)*8/PI2)%2?'#3a78c8':'#f08a50')))[i],x:200},
 {b:'wk',n:2,v:26,f:i=>S([18,1],16,()=>{EB(5,1,13,12,'#ffb84a');tl('#c86a30',2,8,8,11,4,14,8,11,10);EB(1,7,9,7,'#f0504a');R(1,5,2,4,CR);R(5,5,2,4,CR);P(1,6,INK);P(5,6,INK);for(let k=0;k<4;k++)L(3+k*4,12,2+k*4+(k+i)%2*2,15,'#b83040');EB(-1,10,5,4,'#ff8a6a')}),x:250},
 {b:'fl',n:2,v:54,y:[8,9],amp:1,f:i=>S(20,12,()=>{pg('#ff5ab0',13,6,19,i?0:2,19,i?10:12);EB(1,1,15,10,'#ffe050');R(6,2,2,8,'#ff5ab0');R(10,2,2,8,'#ff5ab0');EB(2,3,4,4,CR);R(2,4,2,2,INK);R(2,8,3,1,'#c86a30');pg('#ff9ad0',7,1,12,1,11,-1)}),x:396}]};
/* ---------- cola: el mirador del palacio, que se repite hasta la puerta ---------- */
BAH.esc.cola={w:240,
fondo(w){for(const x of [30,150]){R(x-1,-62,3,62,BZ);R(x-4,-4,9,4,BZ);tl(BZ,2,x,-60,x+4,-66,x+10,-64);halo(x+10,-54,20,LV);EB(x+3,-62,15,11,LV);R(x+3,-55,15,2,CR);for(let i=0;i<4;i++)R(x+5+i*3,-53,1,5+i%2*3,LV)}
 guirnalda(-90,-62,30,-62,7,12);guirnalda(30,-62,150,-62,9,12);guirnalda(150,-62,270,-62,9,12);
 [[52,0],[74,3],[96,1],[176,5],[200,2],[222,4]].forEach(([x,i])=>mira(x,-15,i));
 for(let x=2;x<w;x+=8){R(x,-13,4,10,MR);R(x-1,-9,6,3,cl(MR,.15));R(x,-13,1,10,cl(MR,.4))}R(0,-16,w,4,cl(MR,.15));R(0,-16,w,1,CR);R(0,-3,w,3,cl(MR,.1));for(const x of [8,128]){R(x-7,-19,15,19,MR);R(x-7,-19,15,2,CR);R(x+4,-17,4,17,no(MR,.3));vasija(x,-19,17,'#d89a5a',TQ);anem(x,-34,RS,BL);halo(x,-40,12,RS)}},
piso(w,h){mosaico(w,h);for(const x of [18,138])panel(x,84,()=>{for(let i=0;i<7;i++)pez(x+14+i*10,54+i%3*10,[RS,NA,LV][i%3],-1,9)})},
vivo(w,t){const n=fl(t*2)%2;DM('mc#8af0d0'+n,()=>medu('#8af0d0',n),88,-120+sin(t)*6);DM('mc#f0a0d0'+n,()=>medu('#f0a0d0',n),194,-104+sin(t*.8+2)*6)}};
}


/* ============ Bahía Coral, la calle: las casas de coral y su cartero, la calesita de caballitos de mar y la plaza del ancla. Cruce sobre tortugas ============ */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+5.7)*43758.5453;return q-fl(q)},rz=Math.sqrt;
const pon=(k,x,y,w,h,f)=>g.drawImage(memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h);f()})),rd(x)-(w>>1),rd(y)-h); // pose horneada: x al centro, y al pie
const NT=(e,n,p)=>words280(e,n,p);
const MA='#96684a',MO='#54403a',CL='#c08e5e',CO='#f07a6a',NA='#f8b06a',AL='#3a8a5a',LZ='#8af0d0',BR='#c89a50',CR='#f4ecd0',LU='#ffe0a0',VI='#9a6ab8',RS='#e88ab0',AZ='#3a7ab8',SO='#c4a878',HU='#2e2a40',TU='#5ab0a0',BL='#ffffff',AO='#ffcf42',GR='#ffd860',RO='#ff5a48',CF='#8a4a30',SK=SKINS,CZ='#c86a3a',CN='#e8e0d8';
const no=(c,k=.3)=>mix(c,'#0e3458',k),ag=(c,k=.3)=>mix(c,'#3aa8b8',k); // sombra azul y velo de agua
const BO=no(BR,.3),BS=no(BR,.2),BC=lt(BR,.4),MS=no(MA,.2),CC=lt(CL,.4),SS=no(SO,.4),AS=no(AZ,.4),V9='#5a9a6a'; // sombras y brillos de siempre
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q};
const spr=(s,x,y,c)=>s.split('|').forEach((l,j)=>[...l].forEach((q,i)=>{if(c[q])P(x+i,y+j,c[q])}));
const tab=(x,y,w,h=4,c=CL)=>{R(x,y,w,h,c);R(x,y,w,1,lt(c,.35));if(h>2)R(x,y+h-1,w,1,no(c,.42))};
const pos=(x,y0,y1,w=4,c=MA)=>{R(x,y0,w,y1-y0,c);R(x,y0,max(1,w>>2),y1-y0,lt(c,.28));const s=max(1,rd(w*.3));if(w>2)R(x+w-s,y0,s,y1-y0,no(c,.32));for(let y=y0+7;y<y1-5;y+=15)R(x+rd(w*.4),y+hs(y,x)*6,1,5,no(c,.25))};
const soga=(x0,y0,x1,y1,b=5,c=SO,k=1)=>{const l=[];for(let i=0;i<=12;i++){const u=i/12;l.push([x0+(x1-x0)*u,y0+(y1-y0)*u+b*4*u*(1-u)])}TL(l,c,k)};
const sobre=(x0,y0,x1,y1,b,n,f)=>{for(let i=1;i<n;i++){const u=i/n;f(x0+(x1-x0)*u,y0+(y1-y0)*u+b*4*u*(1-u),i)}}; // lo que va colgado de una soga
const car=(s,x,y,c=no(AZ,.35),f=CR,k=1)=>{const w=tw(s,k)+10,a=rd(x-w/2),h=5*k+7;R(a-2,y-2,w+4,h+4,BO);R(a-2,y-2,w+4,1,lt(BR,.3));R(a,y,w,h,c);R(a,y,w,1,lt(c,.18));for(const q of [a-1,a+w])P(q,y+h/2,LU);txt(s,x,y+(k>1?4:4),f,k,.5)};
const luz=(x,y,r=13,c=LU)=>{for(const [k,a] of [[1,'16'],[.68,'20'],[.4,'30']])EB(x-r*k,y-r*k,r*2*k,r*2*k,c+a)};
const far=(x,y,r=13,c=LU)=>{luz(x,y+5,r,c);R(x-1,y-3,2,3,BO);tab(x-3,y,7,2,BR);R(x-3,y+2,7,7,lt(c,.35));R(x-1,y+4,3,4,BL);R(x-3,y+2,1,7,BR);R(x+3,y+2,1,7,BS);R(x-3,y+9,7,2,BS);P(x,y+11,BR)};
const rama=(x,y,h,c=CO)=>{const o=no(c,.22);L(x,y,x,y-h*.5,o,3);for(let i=0;i<5;i++){const a=(i-2)*.42+hs(i,x)*.12,l=h*(.62-abs(i-2)*.05),bx=x+(i-2)*1.2,by=y-h*(.24+.06*(2-abs(i-2)));const ex=bx+sin(a)*l,ey=by-cos(a)*l;L(bx,by,ex,ey,i%2?o:c,2);const mx=(bx+ex)/2,my=(by+ey)/2;L(mx,my,mx+(i%2?3:-3)*h/18,my-h*.22,c,1);R(ex,ey-1,2,2,lt(c,.45))}};
const tubos=(x,y,c=NA)=>[[-6,13],[-1,19],[4,10]].forEach(([a,h])=>{R(x+a,y-h,5,h,c);R(x+a,y-h,1,h,lt(c,.3));R(x+a+4,y-h,1,h,no(c,.25));EB(x+a,y-h-1,5,3,lt(c,.3));R(x+a+1,y-h,3,1,no(c,.55))});
const alga=(x,y,h,c=AL,s=0)=>{const l=[];for(let i=0;i<=h;i+=3){const q=x+2.4*sin(i*.22+s+x);l.push([q,y-i]);if(i%6===3)pg(i%12===3?lt(c,.14):no(c,.12),q,y-i,q+(i%12===3?5:-5),y-i-4,q,y-i-3)}TL(l,no(c,.1),2)};
const anem=(x,y,c=RS)=>{R(x-4,y-4,9,4,no(c,.3));R(x-3,y-5,7,2,c);for(let i=0;i<7;i++){const a=x-5+i*1.7,h=6+hs(i,x)*4;L(x-3+i,y-4,a,y-h,i%2?c:lt(c,.2));P(a,y-h-1,lt(c,.65))}};
const estre=(x,y,c=NA)=>spr('...#...|...#...|#######|.#####.|..###..|.##.##.|.#...#.',x-3,y-3,{'#':c});
const canto=(x,y,n)=>{for(let i=0;i<n;i++)[(a)=>rama(a,y,13+hs(i,x)*6,[CO,RS,NA][i%3]),(a)=>cer(a,y,5+hs(i,x)*3,[NA,'#d8c070',RS][i%3]),(a)=>anem(a,y,[RS,VI,NA][i%3]),(a)=>tubos(a,y,['#e87a9a','#e8c060'][i%2])][fl(hs(i,x+2)*4)](x+i*14)}; // cantero de corales surtidos
const cer=(x,y,r,c=NA)=>{for(let j=0;j<=r;j++){const m=rd(r*1.25*rz(1-(j/(r+.5))**2));for(let i=-m;i<m;i++){const v=sin(i*1.1+sin(j*1.3+x)*1.7)+cos(j*1.2+i*.3);P(x+i,y-j,v>.75?no(c,.22):i<-m*.3&&j>r*.4?lt(c,.24):i>m*.5?no(c,.14):c)}}};
const gente=(x,y,o={})=>{const d=o.d||1,p=o.p||SK[0],t=o.t||AZ,b=o.b||no(t,.35),h=o.sit?17:21,T=y-h,q=o.pelo||'#6a4438',m=d>0?0:1;
 if(o.sit){R(x-(d>0?2:6),y-5,9,3,b);R(x+d*5-(m?0:1),y-4,2,4,b);R(x+d*5-1,y-1,4,1,NA)}else{R(x-3,y-7,3,7,no(b,.2));R(x+1,y-7,3,7,b);R(x-4+(m?-1:0),y-1,4,1,NA);R(x+1+(m?-1:0),y-1,4,1,NA)}
 R(x-3,T+8,7,7,t);R(x+(m?-3:2),T+8,2,7,no(t,.22));R(x-3,T+12,7,1,lt(t,.35));if(o.a){R(x-2+d,T+9,5,8,o.a);R(x-2+d,T+9,5,1,lt(o.a,.4))}
 if(o.largo)R(x-4+(m?6:0),T+2,3,6,q);EB(x-3,T,7,8,p);R(x-3,T,7,2,q);R(x-2,T-1,5,1,q);R(x-3+(m?6:0),T,1,5,q);P(x+d,T+4,INK);P(x+d*3,T+4,INK);P(x+d*2,T+6,no(p,.4));if(o.bar)R(x+(m?-3:0),T+5,4,3,o.bar);if(o.g){R(x-3,T-2,7,3,o.g);R(x+(m?-5:2),T,4,1,no(o.g,.3))}
 EB(x-5,T-3,11,12,'#c8fcff2c');for(const [a,c] of [[-3,1],[-4,2],[-4,3]])P(x+a,T+c-2,'#ffffffc0');P(x+4,T+6,'#ffffff70');tab(x-4,T+7,9,2,BR);
 (o.br||[[-2,6],[2,6]]).forEach((e,i)=>{const a=x+(i?3:-3);L(a,T+9,a+e[0],T+9+e[1],i?lt(t,.12):no(t,.12),2);R(a+e[0],T+9+e[1],2,2,p)})};
const pulpo=(x,y,o={})=>{const c=o.c||'#d8607a',s=no(c,.24),d=o.d||1,k=o.k||0;for(let i=0;i<6;i++){const a=x-5+i*2,b=x-8+i*3.2;if(o.br&&(i===5||i===0))continue;tl(i%2?c:s,2,a,y-6,a+(i-2.5)*.5,y-3,b+(k&&i%2?1:0),y-1);P(b+(i<3?-1:1),y-2,c)}EB(x-6,y-14,13,11,s);EB(x-6,y-15,12,11,c);EB(x-4,y-14,5,4,lt(c,.35));for(const a of [0,4]){R(x+d*a-(d>0?1:1),y-9,3,3,'#fff8ec');R(x+d*a-(d>0?0:1),y-8,2,2,INK)}R(x+d*2-1,y-5,3,1,no(c,.5));for(let i=0;i<3;i++)P(x-4+i,y-7+i%2,lt(c,.5));
 (o.br||[]).forEach((e,i)=>{const a=x+(i%2?5:-5);tl(i%2?c:s,2,a,y-6,(a+e[0]+x)/2+(e[2]||0),y-6+(e[1]+6)/2,x+e[0],y+e[1])});if(o.g){R(x-5,y-16,10,3,o.g);R(x-3,y-18,6,3,o.g);R(x-5,y-14,10,1,no(o.g,.3))}};
const cang=(x,y,o={})=>{const c=o.c||'#e8604c',s=no(c,.26),k=o.k||0;for(let i=0;i<3;i++){L(x-4,y-4,x-8+i*2,y-1+(i+k)%2,s);L(x+4,y-4,x+8-i*2,y-1+(i+k+1)%2,s)}EB(x-6,y-8,13,7,c);R(x-3,y-7,5,1,lt(c,.45));R(x-3,y-3,7,1,s);for(const [a,b] of [[-10,o.up?-13:-9],[6,o.up2?-13:-9]]){L(x+(a<0?-5:5),y-5,x+a+2,y+b+4,s,2);EB(x+a,y+b,5,5,c);P(x+a+2,y+b,no(c,.6));P(x+a+1,y+b+1,lt(c,.5))}for(const a of [-3,2]){R(x+a,y-10,2,3,'#fff8ec');P(x+a,y-9,INK)}if(o.g){R(x-4,y-12,9,2,o.g);R(x-3,y-13,7,1,o.g);R(x-5,y-10,4,1,no(o.g,.3))}};
const PE='...###....#|.#######.##|#o#######b#|b########b#|.#######.##|...###....#',pez=(x,y,c=NA,d=-1,b)=>{const q=PE.split('|');q.forEach((l,j)=>[...l].forEach((e,i)=>{if(e!=='.')P(x+(d<0?i-5:5-i),y+j-3,e==='o'?INK:e==='b'?b||no(c,.25):j<2?lt(c,.3):c)}))};
const pecito=(x,y,c=NA,d=-1)=>{R(x-2,y-1,5,2,c);R(x-1,y-2,3,1,lt(c,.3));P(x+d*2,y-1,INK);R(x-d*3-(d<0?0:1),y-2,2,4,no(c,.15))};
const cabal=(x,y,c=NA,d=1)=>spr(d>0?'..##...|.####..|.##o###|.####..|##b#...|##bb...|.#bb...|.###...|..##...|...#.#.|...###.':'...##..|..####.|###o##.|..####.|...#b##|...bb##|...bb#.|...###.|...##..|.#.#...|.###...',x-3,y-11,{'#':c,o:INK,b:lt(c,.4)});
const cara=(x,y,o={})=>{const c=o.c||'#e08aa8',b=o.b||'#d8c0a0',d=o.d||-1,X=(a,w)=>d<0?x+a:x-a-w+1;EB(X(-8,17),y-4,17,4,b);R(X(-9,5),y-8,5,6,b);P(X(-9,1),y-10,b);L(x+d*8,y-8,x+d*10,y-11,b);L(x+d*6,y-8,x+d*6,y-11,b);P(x+d*10,y-12,INK);P(x+d*6,y-12,INK);P(x+d*8,y-4,no(b,.5));EB(x-4+(d<0?1:-1),y-12,11,11,no(c,.2));EB(x-4+(d<0?1:-1),y-12,10,10,c);EB(x-2+(d<0?1:-1),y-10,6,6,lt(c,.35));EB(x-1+(d<0?1:-1),y-8,3,3,no(c,.35))}; // caracol
const tortu=(x,y,o={})=>{const d=o.d||1,k=o.k||0,s='#8ab87a';pg(no(s,.2),x-d*8,y-3,x-d*17,y+(k?-2:3),x-d*13,y-4);pg(s,x+d*6,y-3,x+d*2,y+(k?-1:7),x+d*11,y-4);EB(x+d*12-(d>0?0:8),y-9,9,8,s);P(x+d*18,y-6,INK);R(x+d*17-1,y-3,3,1,no(s,.4));EB(x-13,y-11,27,12,'#3a7a68');R(x-12,y-3,25,3,'#d8c890');for(const [a,b,w] of [[-9,-9,5],[-3,-10,6],[4,-9,5],[-6,-6,5],[1,-6,5]])R(x+a,y+b,w,2,'#64a886')};
const burb=(x,y,r)=>{EB(x-r,y-r,r*2,r*2,'#d8fcff50');P(x-r+1,y-r+1,'#ffffffd0');if(r>2){P(x-r+1,y-r+2,'#ffffffa0');P(x+r-2,y+r-2,'#ffffff80')}};
const sube=(k,x,y,h,n,t,v=.3)=>{for(let i=0;i<n;i++){const u=(t*v+i/n+hs(i,x)*.1)%1,r=1+fl(hs(i,k)*3);g.drawImage(memo('bu'+r,()=>draw(8,8,()=>burb(4,4,r))),rd(x+sin(u*9+i*2)*3)-4,rd(y-u*h)-4)}}; // hilera de burbujas
const banco=(k,x,y,n,c,t,d=-1)=>{const f=fl(t*4)%2;pon('car'+k+f,x+sin(t*.5+k)*9,y+sin(t*.8+k)*3,60,34,()=>{for(let i=0;i<n;i++)pecito(-22+hs(i,k)*44,-28+hs(i,k+1)*24+(i+f)%2,i%3?c:lt(c,.25),d)})};
const N1='#a8745a',NS='#5a4a50';
const nutria=(x,y,o={})=>{const d=o.d||1,c=N1,l='#e8c8a0',s=no(c,.35),T=y-18;tl(s,3,x-d*3,y-3,x-d*8,y-1);EB(x-4,y-13,9,13,c);EB(x-2+d,y-11,5,9,mix(c,l,.6));R(x-4,y-1,3,1,s);R(x+1,y-1,3,1,s);EB(x-5,T,11,9,c);P(x-5,T+1,s);P(x+5,T+1,s);EB(x-3+d,T+3,7,5,l);P(x-2+d,T+3,INK);P(x+2+d,T+3,INK);P(x+d,T+4,INK);if(o.h){R(x-6,T+1,13,1,no(o.h,.2));R(x-3,T-2,7,3,o.h)}if(o.m){R(x-3,y-10,7,6,o.m);R(x-3,y-10,7,1,lt(o.m,.4))}(o.br||[]).forEach((m,i)=>{L(x+(i?3:-4),T+9,x+m[0],T+m[1],i?c:s,2);R(x+m[0],T+m[1],2,2,l)})};
/* ---------- arquitectura de coral ---------- */
// coral cerebro: cúpula con surcos que serpentean, luz desde arriba a la izquierda
const domo=(x,y,a,h,c)=>{for(let j=0;j<h;j++){const m=rd(a*(1-(j/h)**2.3)**.5);for(let i=-m;i<m;i++){const u=i/a,v=j/h,q=sin(i*.42+sin(j*.38+x)*2.1)+cos(j*.46+sin(i*.21)*1.6),s=u*.62-v*.55;let k=q>1.05?no(c,.34):q>.8?no(c,.16):q<-1.2?lt(c,.2):c;k=s>.32?no(k,.24):s>.08?no(k,.1):s<-.45?lt(k,.16):k;P(x+i,y-j-1,k)}}};
// esponja tubo: torre hueca con canaletas y poros; la boca se ve desde abajo
const torre=(x,y,w,h,c,s=0)=>{for(let j=0;j<h;j++){const b=rd(1.5*sin(j*.09+s))+(j>h-8?2:0)-(j<5?j-5:0),W=w+b*2;for(let i=0;i<W;i++){const u=i/W,q=(i+fl(sin(j*.13+s)*1.5)+40)%5;let k=q===0?no(c,.22):q===2?lt(c,.1):c;k=u<.16?lt(k,.2):u>.76?no(k,.26):u>.58?no(k,.1):k;if(hs(i>>1,j>>1)>.965)k=no(c,.45);P(x-b+i,y-j-1,k)}}EB(x-3,y-h-4,w+6,8,lt(c,.35));EB(x,y-h-2,w,5,no(c,.6))};
const vent=(x,y,r,q=LU,f)=>{EB(x-r-2,y-r-2,r*2+4,r*2+4,no(BR,.3));EB(x-r-1,y-r-2,r*2+2,r*2+2,BC);EB(x-r,y-r,r*2,r*2,q);if(f)f();else{R(x,y-r,1,r*2,BR);R(x-r,y,r*2,1,BR)}};
const puerta=(x,y,c,n)=>{EB(x-8,y-31,16,16,CR);R(x-8,y-23,16,23,CR);EB(x-6,y-29,12,12,c);R(x-6,y-23,12,23,c);R(x-6,y-23,1,23,lt(c,.35));R(x,y-29,1,29,no(c,.3));vent(x,y-21,3);R(x+3,y-12,2,3,GR);if(n)txt(n,x,y-37,CR,1,.5)};
const balcon=(x,y,w)=>{tab(x,y,w,3,'#e8b890');for(let i=1;i<w;i+=5)R(x+i,y-7,1,7,CR);R(x,y-8,w,2,CR)};
const rz1=v=>Math.sqrt(max(0,v)),velo1=(x,y,w)=>{for(let i=0;i<4;i++)R(x+i*4,y+i*4,w-i*8,-y-i*4,'#9ae4e012')}; // aire detrás de lo que se juega
const fuera=f=>{encima(()=>R(-20,-170,400,180,'#1f8ac81c'));if(f)f()};
const suelo=(w,l)=>l.forEach(([x,n])=>canto(x,0,n)); // cantero al pie
const buzon=(x,y,c)=>{R(x,y-10,2,10,MO);EB(x-4,y-17,10,9,c);R(x-4,y-13,10,4,c);R(x-4,y-13,10,1,no(c,.4));for(const a of [-2,1,4])R(x+a,y-16,1,3,lt(c,.4))}; // un buzón vieira

/* == LAS CASAS DE CORAL: el vecindario de la mañana, cuando llega el correo == */
const T1={w:316,
fondo(w){
 // la casa cerebro
 domo(54,0,48,70,'#e08a80');R(44,-86,12,20,'#c87468');R(44,-86,3,20,lt('#c87468',.3));R(42,-88,16,4,CR);
 puerta(54,0,'#2f7a94','4');vent(27,-28,7,LU,()=>{EB(23,-30,8,8,SK[1]);R(23,-31,8,3,CZ);R(23,-23,8,3,TU)});vent(82,-28,7);vent(54,-54,6,'#5a9ab8');balcon(16,-17,22);anem(21,-25,RS);anem(33,-25,NA);tab(74,-18,17,3,'#e8b890');for(const x of [77,83,89])rama(x,-18,8,AL);
 rama(8,-20,20,CO);cer(94,0,9,NA);
 // tres esponjas tubo, una familia por piso
 torre(144,0,22,88,'#c890d8',2);torre(103,0,24,104,'#e8b25c');torre(126,0,25,134,'#a878c8',5);
 puerta(115,0,CO,0);for(const [x,y,q,f] of [[115,-54,LU],[115,-80,'#5a9ab8'],[138,-34,LU],[138,-62,LU,()=>{pulpo(138,-56,{c:CO})}],[138,-94,'#5a9ab8',()=>pecito(138,-93,NA)],[138,-116,LU],[156,-48,LU],[156,-70,LU]])vent(x,y,x===138?6:5,q,f);
 balcon(103,-44,24);cabal(109,-44,NA,1);balcon(127,-24,23);alga(133,-32,7);anem(143,-32,CO);balcon(148,-38,18);
 // la soga del correo: de la torre a la mesa de coral, con su motón
 pos(134,-150,-136,3,BR);soga(135,-148,262,-104,10,SO);R(132,-151,7,3,BC);
 // coral mesa: abajo el zapatero de cangrejos, arriba dos casitas con vista
 pg('#a85a68',222,0,226,-24,216,-46,204,-58,268,-58,252,-44,244,-22,250,0);pg('#c8707a',222,0,226,-24,216,-46,204,-58,222,-58,232,-40,234,0);
 for(let i=0;i<112;i++){const x=182+i,u=(i-56)/56,b=9*rz1(1-u*u);R(x,-66,1,rd(b)+2,no('#d8808a',i>76?.28:.12));R(x,-68-(i%4<2?1:0),1,4,i%4<2?'#f0a8a0':'#e08a8c')}for(let i=0;i<20;i++){const x=184+i*5.6;R(x,-71-(i%3),2,4,'#f0a8a0');P(x,-72-(i%3),CR)}
 for(const [x,r,h,c] of [[212,17,30,'#5ab0a0'],[258,20,38,'#e8a860']]){domo(x,-68,r,h,c);EB(x-6,-86,12,12,CR);R(x-6,-80,12,12,CR);EB(x-4,-84,8,10,'#3a6a8a');R(x-4,-79,8,11,'#3a6a8a');P(x+2,-74,GR);vent(x+(x<230?10:12),-79,3);R(x-1,-70-h-6,3,8,no(c,.3));R(x-3,-70-h-7,7,2,CR)}pos(262,-114,-100,3,BR);
 tubos(284,-68,RS);gente(235,-68,{t:NA,p:SK[2],largo:1,pelo:HU,br:[[-3,6],[6,-6]]});
 // escalera de soga
 for(const x of [190,197])R(x,-66,1,66,SO);for(let y=-60;y<0;y+=6)R(190,y,8,1,CL);
 // la zapatería: diez zapatos por cliente
 R(254,-42,52,42,'#8a6a5a');for(let i=0;i<52;i+=9)R(254+i,-42,1,42,no('#8a6a5a',.3));pg('#d86a5c',248,-42,312,-42,306,-54,254,-54);for(let i=0;i<6;i+=2)pg(CR,248+i*10.7,-42,258.7+i*10.7,-42,263+i*8.7,-54,254+i*8.7,-54);R(248,-42,64,2,CL);
 car(NT('ZAPATOS X10','SHOES X10','SAPATOS X10'),280,-66,'#2f5a78',CR);for(const x of [262,298])R(x,-55,1,4,SO);
 for(const y of [-28,-16]){tab(257,y,46,2,CL);for(let i=0;i<7;i++){const c=[CO,TU,GR,RS,AZ][(i+(y>-20?2:0))%5],a=258+i*6.5;R(a,y-4,2,4,c);R(a,y-2,4,2,c);R(a,y-5,2,1,CR)}}
 tab(270,-6,34,6,'#a87858');cang(290,-6,{c:'#e87a4c',up:1});pulpo(262,0,{c:VI,d:1,g:CR,br:[[7,-9],[9,-4]]});far(251,-40,11);
 buzon(174,0,CO);buzon(184,0,TU);suelo(w,[[162,1],[208,1],[238,1],[309,1]]);alga(98,0,30);alga(170,0,46,V9,2);estre(222,-34,NA);estre(120,-20,CR);
 fuera(()=>velo1(166,-52,70))},
vivo(w,t){const f=fl(t*2.4)%2,u=(sin(t*.5)+1)/2,x=142+u*112,k=(x-135)/127,y=-148+44*k+40*k*(1-k);
 // canasto de cartas que va y viene por la soga
 pon('ces',x,y+17,20,20,()=>{L(0,-18,-6,-9,SO);L(0,-18,6,-9,SO);R(-2,-19,5,3,BR);R(-8,-10,16,9,'#c08a58');R(-8,-10,16,1,LU);for(let i=0;i<4;i++)R(-7+i*4,-7+i%2*3,2,1,MO);for(const [a,b] of [[-6,-14],[-1,-15],[3,-13]]){R(a,b,5,5,CR);P(a+2,b+2,CO)}});
 pon('ab'+f,247,-68,22,26,()=>{gente(0,0,{t:VI,d:-1,p:SK[0],pelo:CN,br:[[-6,f?-6:-3],[4,5]]})});
 pon('niñ'+f,138,-133,20,16,()=>{EB(-4,-9-f,8,9,SK[3]);R(-4,-9-f,8,3,HU);P(-2,-5-f,INK);P(2,-5-f,INK);EB(-6,-12-f,12,13,'#c8fcff30');R(-6,-3,3,2,SK[3]);R(4,-3,3,2,SK[3])});
 // el cartero reparte montado en su tortuga de carga
 const m=fl(t*4)%2,X=186+rd(sin(t*.45)*9);pon('rep'+m,X,0,50,34,()=>{tortu(0,0,{d:-1,k:0});R(-7,-16,17,6,'#3a68b0');R(-7,-16,17,1,lt('#3a68b0',.4));R(5,-22,9,7,CR);R(9,-22,1,7,CO);cang(-1,-15,{k:m,g:AZ,up:m});R(-12,-30+(m?0:4),7,5,CR);P(-9,-28+(m?0:4),CO)});
 sube(1,50,-88,46,4,t);sube(2,156,-92,36,3,t);banco(1,60,-104,7,NA,t)},
piezas:[{x:62,f:()=>S(56,54,()=>{ // encomiendas del día: dos bultos con moño y uno arriba
 const l=(x,y,w,h,c,m)=>{R(x,y,w,h,c);R(x,y,3,h,lt(c,.35));R(x+w-4,y,4,h,dk(c,.22));R(x,y+h-2,w,2,dk(c,.3));R(x+w/2-2,y,4,h,m);R(x,y+h*.5,w,3,m)};
 l(1,29,27,25,'#4a9ae0','#ffe060');l(28,29,28,25,'#ff8a5a','#fff0d0');R(5,33,7,6,CREAM);P(8,35,'#e8384c');R(46,33,7,6,CREAM);P(49,36,'#2f6fd0');l(16,5,32,20,'#ffcf4a','#e8485a');R(20,9,8,6,CREAM);P(23,11,'#2f9a6a');P(24,12,'#2f9a6a');
 R(0,25,56,4,'#e8a860');R(0,25,56,1,CREAM);R(0,28,56,1,'#9a5a34');R(14,1,36,4,'#e8a860');R(14,1,36,1,CREAM);R(14,4,36,1,'#9a5a34')}),pl:[[0,56,29],[14,50,53]]}],
obst:[
 {b:'wk',n:2,v:30,fps:8,x:20,hb:[14,12],f:i=>S(21,16,()=>{ // camarón apurado con un sobre
  const c='#ff5a7a';tl(c,1,5,5,1,1);tl(c,1,6,4,4,0);EB(3,3,9,8,c);EB(8,4,9,8,c);EB(13,7,7,7,c);pg('#ffb0b8',16,12,20,10,21,15,16,15);for(const x of [10,14])R(x,5,1,6,'#fff0e8');EB(5,4,5,3,'#ffc0c8');R(4,5,3,3,CREAM);P(4,6,INK);for(let k=0;k<4;k++)L(6+k*3,10,5+k*3+(k+i)%2*2,15,'#c02c50');R(0,8,7,5,CREAM);P(3,10,'#2f6fd0');R(0,8,7,1,'#c8d8e8')})},
 {b:'st',x:150,f:()=>S(16,14,()=>{ // la caja que viaja con algo vivo adentro
  R(1,5,14,9,'#d8904a');R(1,5,14,2,'#ffc880');R(12,7,3,7,'#a8603a');pg('#ffc880',1,5,-1,1,5,3);pg('#ffc880',15,5,17,1,11,3);EB(4,0,8,8,'#6a4ae0');R(5,3,2,3,CREAM);R(9,3,2,3,CREAM);P(5,4,INK);P(9,4,INK);R(1,6,14,1,'#a8603a');R(3,9,5,4,CREAM);P(5,10,'#e8384c')})}
]};

/* == LA CALESITA: funciona a pedal, y pedalea un cangrejo == */
const CX0=126,CAB=[CO,'#f0c860',TU,RS,'#8a9ae8',NA];
const montura=(c,k)=>memo('mon'+c+k,()=>draw(26,60,()=>{const s=no(c,.3),l=lt(c,.4);R(12,0,2,60,BC);R(12,0,1,60,'#fff0b8'); // caballito de madera pintada con su chico encima
 const Y=16;tl(c,5,13,Y+12,15,Y+19,13,Y+26,9,Y+28,8,Y+25);tl(s,1,17,Y+14,17,Y+20,15,Y+26);EB(8,Y+7,10,12,c);EB(6,Y+1,9,9,c);R(1,Y+4,7,4,c);P(1,Y+4,l);P(8,Y+4,INK);for(const y of [3,8,13])pg(l,14,Y+y-2,19,Y+y,14,Y+y+3);for(let i=0;i<4;i++)R(8,Y+9+i*3,4,1,l);R(6,Y,7,1,GR);
 const p=SK[k%4],q=[CZ,HU,'#5a4030'][k%3];EB(15,Y-6,8,8,p);R(15,Y-6,8,3,q);if(k%2)R(21,Y-3,2,5,q);P(16,Y-2,INK);R(15,Y+2,6,7,[AZ,CR,VI][k%3]);L(16,Y+4,12,Y+6,p,2);R(13,Y+9,3,5,MO)}));
const T2={w:320,
fondo(w){
 // la boletería: una caracola con ventanilla
 {const c='#e8a88c';for(let j=0;j<62;j++){const u=j/62,m=22*(1-u)**.8+1.5+(j%11<3?2:0),x=30+sin(u*3)*3;for(let i=-rd(m);i<m;i++){const q=(j+fl(i*.22)+60)%11;P(x+i,-j-1,q<2?no(c,.32):i<-m*.45?lt(c,.24):i>m*.45?no(c,.18):q<5?lt(c,.1):c)}}R(31,-66,2,6,CR);EB(29,-70,6,6,GR)}
 R(17,-30,24,18,no(MA,.4));R(18,-29,22,16,LU);nutria(29,-10,{h:'#c85a58',br:[[-8,10],[8,9]]});R(14,-13,30,13,'#c87a6c');for(let i=0;i<30;i+=4)R(14+i,-12,1,12,no('#c87a6c',.25));tab(12,-15,34,3,CL);R(20,-18,5,3,CO);R(20,-17,5,1,CR);
 // costillas de ballena que hacen de portal, con sus luces
 // plataforma y techo de la calesita
 const X=CX0;pg('#8a5a4a',X-62,0,X+62,0,X+56,-9,X-56,-9);R(X-58,-11,116,3,'#e0b070');R(X-58,-11,116,1,CR);for(let i=0;i<10;i++)R(X-54+i*12,-7,6,4,i%2?CO:LU);
 R(X-11,-86,22,75,'#a85a68');R(X-11,-86,4,75,'#c87a80');R(X+7,-86,4,75,'#7a4458');for(let i=0;i<3;i++){EB(X-6,-80+i*23,12,17,BR);EB(X-5,-79+i*23,10,15,'#a8e0e0');pg('#f0fff8',X-3,-68+i*23,X-1,-68+i*23,X+3,-76+i*23,X+1,-76+i*23)}
 const V=12;for(let i=0;i<V;i++){const a=X-66+i*11,b=X-9+i*1.6;for(let j=0;j<28;j++){const u=(j/28)**.62,x0=a+(b-a)*u,x1=a+11+(b+1.6-a-11)*u;R(x0,-90-j,max(1,ce(x1-x0)),1,i%2?mix('#f0dcc0','#3a7aa8',i>8?.24:.06):mix('#d85a60','#2a4a78',i>8?.3:.06))}EB(a,-94,11,10,i%2?'#f0dcc0':'#d85a60');EB(a+3,-88,5,3,GR)}
 R(X-66,-93,132,3,BR);R(X-66,-93,132,1,BC);R(X-9,-122,18,4,BR);R(X-1,-136,3,14,BR);pg(NA,X+2,-136,X+15,-132,X+2,-128);
 car(NT('CALESITA','CAROUSEL','CARROSSEL'),X,-108,'#2f4a78',LU);
 // la bicicleta que la mueve: correa hasta el eje
 g.save();g.translate(-33,0);L(X+90,-6,232,-12,MO,1);L(X+90,-3,232,-3,MO,1);for(const x of [235,259]){EB(x-8,-15,16,16,NS);EB(x-6,-13,12,12,'#4a90b0');R(x-6,-7,12,1,CN);R(x,-13,1,12,CN);EB(x-2,-9,4,4,BR)}tl(CO,2,235,-8,242,-19,255,-19,259,-8);tl(CO,2,242,-19,247,-8,235,-8);tl(CO,2,247,-8,255,-19);L(255,-19,253,-26,MO,2);R(250,-27,6,2,MO);R(239,-22,6,2,MO);g.restore();g.save();g.translate(15,0);
 // árbol de coral con faroles y el banco de los abuelos
 tl('#a85a78',6,284,0,282,-28,286,-52);for(const [a,b,c,d] of [[282,-28,264,-56],[284,-40,300,-66],[286,-52,280,-84],[286,-52,296,-90],[270,-46,258,-72],[264,-56,272,-78],[294,-56,304,-80]]){L(a,b,c,d,'#a85a78',3);L(a,b,c,d,'#c87890');EB(c-3,d-3,6,6,'#f0a8b0')}for(const [x,y] of [[262,-55],[299,-65],[277,-60]]){R(x,y,1,6,SO);far(x,y+7,11)}
 tab(269,-10,28,3,CL);R(271,-7,2,7,MO);R(293,-7,2,7,MO);gente(277,-11,{sit:1,p:SK[2],t:AL,pelo:CN,br:[[4,3],[5,2]]});gente(290,-11,{sit:1,d:-1,p:SK[0],t:VI,pelo:CN,largo:1,br:[[-5,2],[3,-3]]});g.restore();
 suelo(w,[[4,1],[212,2]]);alga(56,0,34);alga(236,0,28,V9,3);
 fuera(()=>velo1(196,-44,90))},
vivo(w,t){const X=CX0,l=[];for(let i=0;i<6;i++){const a=t*.7+i*PI/3;l.push([sin(a),X+cos(a)*47,i])} // seis monturas en ronda: las de atrás, más oscuras
 for(const [s,x,i] of l.sort((p,q)=>p[0]-q[0])){const c=s<0,y=-70-(c?4:0)+rd(sin(t*2.6+i*2)*4);if(abs(x-X)<12&&c)continue;const k=montura(CAB[i],i);g.drawImage(c?memo('mos'+i,()=>draw(26,60,()=>{g.drawImage(k,0,0);encima(()=>R(0,0,26,60,'#3a5a88a0'))})):k,0,6,26,50,rd(x)-13,rd(y)+8,26,50)}
 const f=fl(t*5)%2,q=fl(t*3)%6;pon('cic'+f,216,-26,30,20,()=>{cang(0,3,{c:'#e8604c',g:NA,k:f})});L(214,-22,f?210:217,f?-5:-3,'#a83c34',2);
 for(let i=0;i<12;i++)if((i+q)%3===0)R(X-61+i*11,-88,4,3,'#fffbe0');
 pon('glo'+f,57,0,26,40,()=>{gente(0,0,{t:RS,p:SK[1],pelo:HU,br:[[-4,6],[7,f?-7:-6]]});R(8,-22,1,5,BR);EB(6,-27,6,6,BR);EB(7,-26,4,4,'#c8fcff')});sube(3,65,-26,60,5,t,.24)},
piezas:[{x:237,f:()=>S(50,56,()=>{ // carrito de helados de alga, con techo de lona
 R(2,30,46,18,'#3ab8c8');R(2,30,3,18,'#a0f0f0');R(43,30,5,18,'#1f7a94');R(6,35,38,9,CREAM);for(let i=0;i<4;i++){const x=9+i*9;pg('#d8904a',x,39,x+6,39,x+3,44);EB(x-0,34,6,6,['#ff7a9a','#6ad88a','#ffd050','#b88af0'][i])}R(0,26,50,4,'#ffb84a');R(0,26,50,1,CREAM);R(0,29,50,1,'#a86030');
 for(const x of [8,40])R(x,8,2,18,'#fff0c8');for(let i=0;i<5;i++)EB(12+i*5,20,6,7,['#6ad88a','#ff7a9a','#ffd050','#b88af0','#ff9a5a'][i]);for(let i=0;i<8;i++)EB(5+i*5,4,6,8,i%2?CREAM:'#ff5a6a');R(5,2,40,4,'#ff5a6a');R(5,2,40,1,CREAM);for(const x of [6,32]){EB(x,43,12,12,'#8a4a34');EB(x+2,45,8,8,'#ffd050');EB(x+4,47,4,4,'#8a4a34')}}),pl:[[0,50,30],[5,45,54]]}],
obst:[
 {b:'rl',n:8,v:32,fps:9,x:60,f:i=>memo('aro',()=>giro(7,(u,v,rr)=>rr<8?'#8a2a4a':rr<12?'#fff4dc':(fl((Math.atan2(v,u)+PI)*3/PI)%2?'#ff4a5a':'#fff4dc')))[i]}, // aro de la sortija gigante de la plaza: salvavidas rodando
 {b:'hp',n:2,v:24,bh:14,per:.85,x:260,f:i=>S(16,17,()=>{ // pulpito con cono de helado
  const y=i?0:3,c='#8a5af0';for(let k=0;k<4;k++)tl('#5a30b8',2,4+k*3,9+y,2+k*4,i?15:15);EB(2,y,12,11,c);EB(4,y+1,5,4,'#c8a8ff');R(3,y+4,3,4,CREAM);R(8,y+4,3,4,CREAM);R(3,y+5,2,2,INK);R(8,y+5,2,2,INK);pg('#ffb060',11,y+8,16,y+8,14,y+13);EB(11,y+4,5,5,'#ff7a9a')})}
]};

/* == LA PLAZA DEL ANCLA: el ancla del barco quedó clavada, y a su sombra se armó la feria == */
const T3={w:318,
fondo(w){
 const X=156,c='#4c687e',l='#9ab8bc',s='#30465c';
 // el ancla: aro, cepo de madera, caña y brazos enterrados
 for(let a=0;a<44;a++){const q=a*PI/22;EB(X-3+cos(q)*10,-137+sin(q)*10,6,6,sin(q)+cos(q)<-.3?l:c)}
 R(X-7,-124,14,120,c);R(X-7,-124,4,120,l);R(X+4,-124,3,120,s);for(let y=-116;y<-10;y+=9)R(X-2+hs(y)*4,y,3,1,s);
 pos(X-58,-114,-104,116,'#9a6a4a');R(X-58,-114,116,10,'#9a6a4a');R(X-58,-114,116,2,'#d0a070');R(X-58,-106,116,2,no(MA,.35));for(let i=0;i<8;i++)R(X-52+i*14,-110,8,1,no('#9a6a4a',.3));for(const x of [X-58,X-24,X+20,X+54]){R(x-1,-115,5,12,BR);R(x-1,-115,5,2,BC)}
 for(const d of [-1,1]){for(let i=0;i<34;i++){const u=i/33,y=-6-40*u*u;EB(X+d*(4+i*1.55)-6,y-6+(1-u)*3,13-u*4,13-u*4,d<0?mix(c,l,.35):mix(c,s,.3))}pg(d<0?l:c,X+d*46,-36,X+d*66,-46,X+d*62,-62,X+d*50,-54);pg(s,X+d*50,-38,X+d*66,-46,X+d*64,-52)}
 pg('#d8b888',X-34,0,X+34,0,X+18,-7,X-16,-9);
 for(const [x,y,k] of [[X-6,-60,RS],[X+3,-34,NA],[X-8,-20,CO]])anem(x,y,k);estre(X+1,-78,CO);estre(X-3,-44,NA);for(let i=0;i<9;i++)R(X-6+hs(i,3)*11,-120+i*12,2,2,'#d8d8c8');
 // la cadena: baja del aro y termina de banco
 for(let i=0;i<25;i++){const u=i/24,x=X+13+u*62,y=-134+u**1.5*128;EB(x-4,y-3,9,7,i%2?s:c);EB(x-2,y-1,5,3,i%2?no(s,.5):l)}for(let i=0;i<4;i++){EB(X+74+i*9,-9,12,9,i%2?s:c);EB(X+77+i*9,-7,6,4,l)}
 // guirnaldas del cepo a los postes
 for(const [x,h] of [[6,92],[w-8,96]]){pos(x,-h,0,4);EB(x-1,-h-4,6,6,BC)}for(const [a,b,e,f] of [[8,-90,X-56,-112],[X+57,-112,w-6,-94]]){soga(a,b,e,f,12,SO);sobre(a,b,e,f,12,8,(x,y,i)=>{luz(x,y+4,7,[LU,LZ,RS][i%3]);EB(x-2,y+1,5,6,[LU,LZ,RS][i%3])})}
 // sombrerería en un bote parado
 for(let j=0;j<74;j++){const u=j/74,m=21*(1-u**2.6)**.5;R(46-m,-j-1,m*2,1,j%7===0?'#2f6a78':'#4a94a0');R(46-m,-j-1,3,1,'#8ac8c8');R(46+m-3,-j-1,3,1,'#2f6a78');const n=m-5;if(n>0&&j>10)R(46-n,-j-1,n*2,1,'#6a5046')}
 for(const [y,n] of [[-50,1],[-34,3],[-18,3]]){tab(30,y,32,2,CL);for(let i=0;i<n;i++){const x=46+(i-(n-1)/2)*11,k=[CO,GR,RS,TU,VI,NA,CR][(i-y)%7];EB(x-5,y-3,11,3,no(k,.12));EB(x-3,y-7,7,6,k);R(x-3,y-4,7,1,no(k,.4))}}tab(25,-12,44,3,CL);R(27,-9,40,9,'#3a7a88');for(let i=0;i<4;i++)EB(29+i*10,-7,6,5,'#8ac8c8');
 car(NT('SOMBREROS','HATS','CHAPÉUS'),46,-88,'#a8504c',CR);for(const x of [36,56])R(x,-77,1,4,SO);
 nutria(79,0,{d:-1,m:CR,h:GR,br:[[-7,2],[6,2]]});pulpo(16,0,{c:'#e07a9a',d:1,br:[[8,-13],[7,-4]]});
 // la perlera: mesa bajo un abanico de coral
 {const x=258;R(x-1,-62,4,62,'#8a5a98');for(let a=.16;a<3;a+=.12){const n=38+hs(rd(a*20))*4;L(x+1,-52,x+1+cos(a)*n*1.12,-52-sin(a)*n*.86,'#a878c0',1)}for(let k=.25;k<1.05;k+=.17)for(let a=.18;a<2.98;a+=.035)P(x+1+cos(a)*42*k,-52-sin(a)*33*k,k>.9?'#e8c8f0':'#c8a0d8')}
 R(230,-16,58,16,'#4a5a94');for(let i=0;i<58;i+=8)pg('#6a7cb8',230+i,-14,237+i,-14,233+i,-4);tab(227,-19,64,4,CL);for(let i=0;i<5;i++){const x=233+i*11,k=[CR,'#f0b8c8','#c0e8e0','#ffe0a0','#c8c0f0'][i];pg('#c87a8a',x-1,-19,x+9,-19,x+7,-22,x+1,-22);EB(x+1,-26,6,6,k);P(x+2,-25,BL)}
 pulpo(258,-17,{c:'#e8885a',g:AZ,d:-1});far(258,-50,14);car(NT('PERLAS','PEARLS','PÉROLAS'),258,-104,'#4a3a78',LU);for(const x of [248,268])R(x,-93,1,9,SO);
 gente(298,0,{d:-1,p:SK[3],t:CO,largo:1,pelo:HU,br:[[-7,1],[4,6]]});cabal(310,-1,NA,-1);
 suelo(w,[[96,1],[110,1],[206,1],[218,1]]);alga(92,0,38);alga(202,0,30,V9,1);alga(312,0,26);
 fuera(()=>velo1(84,-52,72))},
vivo(w,t){const f=fl(t*2.6)%2,X=156,y=-66+rd(sin(t*.6)*9);
 // dos cangrejos pintan el ancla en su andamio colgante
 for(const x of [X-24,X+24])R(x,-104,1,y+104,SO);pon('and'+f,X,y+3,60,34,()=>{R(-28,-3,57,3,CL);R(-28,-3,57,1,LU);cang(-17,-3,{k:f,g:CR,up2:f});cang(17,-3,{c:NA,k:f,g:CR,up:!f});R(-6,-9,6,6,CO);R(-6,-9,6,1,lt(CO,.5));L(-9,-14-f*2,-4,-17-f*3,MO);R(-4,-19-f*3,3,4,CO)});
 pon('vig'+f,X,-147,30,20,()=>pulpo(0,0,{c:TU,d:-1,br:[[-9,f?-14:-10],[9,-5]]}));
 // la nena que baila con los faroles y su música
 pon('bai'+f,196,-9,26,28,()=>gente(0,0,{t:GR,p:SK[1],largo:1,pelo:CZ,d:f?1:-1,br:f?[[-6,-5],[5,2]]:[[-5,2],[6,-5]]}));
 const u=fl(t*4)%4;pon('per'+u,276,-20,14,30,()=>{const h=[0,8,12,8][u];EB(-3,-8-h,6,6,CR);P(-1,-7-h,BL)});
 banco(2,112,-96,7,'#f0e0a0',t,-1);sube(4,16,-20,40,3,t)},
piezas:[{x:95,f:()=>S(60,54,()=>{ // cofre de las velas viejas, y arriba el cajón de los faroles
 R(1,30,58,24,'#c8683c');R(1,30,3,24,'#f09a68');R(1,44,58,1,'#8a3c28');for(const x of [8,46]){R(x,30,6,24,'#ffc84a');R(x,30,1,24,'#fff0a8');P(x+3,36,'#a86a28');P(x+3,49,'#a86a28')}R(24,36,12,11,'#ffc84a');EB(27,38,6,5,'#6a3020');R(29,41,2,4,'#6a3020');R(1,52,58,2,'#8a3c28');R(0,26,60,4,'#e8a860');R(0,26,60,1,CREAM);R(0,29,60,1,'#8a5030');
 R(16,5,34,21,'#3a8ae0');R(16,5,3,21,'#8ac8ff');R(47,5,3,21,'#1f5aa8');R(20,9,26,14,'#1c3a70');for(let i=0;i<3;i++){EB(21+i*8,11,8,10,['#ffe080','#8af0d0','#ff9ac0'][i]);R(23+i*8,10,4,1,'#ffc84a');EB(23+i*8,13,3,4,'#ffffff')}R(14,1,38,4,'#e8a860');R(14,1,38,1,CREAM);R(14,4,38,1,'#8a5030')}),pl:[[0,60,28],[14,52,53]]}],
obst:[
 {b:'wk',n:2,v:26,fps:6,x:210,hb:[14,13],f:i=>S(19,18,()=>{ // langosta con sombrero nuevo
  const c='#2f7ae8';for(let k=0;k<4;k++)L(8+k*3,13,6+k*3+(k+i)%2*2,17,'#1c4a9a');EB(5,7,13,8,c);EB(7,8,8,3,'#8ac0ff');pg('#1c4a9a',16,9,19,6,19,15,16,13);L(6,11,2,9,c,2);EB(-1,4+i,6,6,c);P(0,4+i,INK);R(5,5,2,4,CREAM);R(9,5,2,4,CREAM);P(5,6,INK);P(9,6,INK);EB(2,2,13,4,'#ffd040');EB(5,-1,7,6,'#ffd040');R(5,3,7,1,'#e8384c')})},
 {b:'st',x:70,hb:[17,11],f:()=>S(20,13,()=>{ // almejón de feria con su perla
  pg('#e85a9a',0,8,20,8,16,13,4,13);pg('#ff9ac8',0,7,2,2,6,0,14,0,18,2,20,7);for(const x of [5,10,15])L(10,7,x,1,'#ffd8ea');R(1,7,18,2,'#6a1c48');EB(7,4,7,7,CREAM);P(9,5,'#ffffff');R(3,11,14,1,'#a82c6a')})}
]};
calleSecreta(25,{pozo:['water','#0c3a5c'],tramos:[T1,T2,T3],
 cruce:{t:'fija',n:2,f:w=>S(w,21,()=>{ // tortuga de pasajeros: tabla atada al caparazón, y nada hacia el otro lado
  const c='#5ac878',s='#2f8a5c',l='#a8f0a0',m=w-10;pg(s,w*.24,11,w*.1,20,w*.34,16);pg(c,w*.62,11,w*.56,21,w*.76,15);pg(s,2,9,-1,14,6,12);
  EB(m-3,7,12,10,c);EB(m-1,8,6,3,l);R(m+4,10,2,3,INK);P(m+4,10,CREAM);R(m+5,14,3,1,s);
  for(let x=2;x<m;x++){const u=(x-2)/(m-2),b=11*(1-(u*2-1)**2)**.45;R(x,5,1,b,'#c8743c');R(x,5,1,b*.45,'#f0a050');if(b>3)R(x,3+b,1,2,'#fff0c0')}for(let x=7;x<m-6;x+=10){EB(x,6,8,6,'#a8542c');EB(x+1,6,6,4,'#ffc070')}
  R(0,0,w,5,'#e8b068');R(0,0,w,1,CREAM);R(0,4,w,1,'#9a5a34');for(let x=8;x<w-3;x+=9)R(x,1,1,3,'#b87a44');for(const x of [rd(w*.2),rd(w*.66)]){R(x,1,3,12,'#ff5a5a');R(x,1,1,12,'#ffb0a0')}})}});
}


/* ============ Bahía Coral, camino «El naufragio»: lo alto del mar, la luz que baja con el camino, y el registro ============ */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),AZ='#0c2c58',agua=['#2ab0c0','#1a6c94','#10386a'];
let hondo=0; // 0 = cerca de la superficie, 1 = en lo profundo
/* == LO ALTO (solo en celular vertical): los botes vistos desde abajo y las mantas que planean == */
const bote=i=>memo('bo'+i,()=>draw(96,96,()=>{const c=mix('#3a5a78',agua[i],.35),l=mix('#c8f8f0',agua[i],.3+i*.2),s=mix(c,AZ,.35),q=mix('#e8d8a8',agua[i],.35);
 for(let y=0;y<19;y++){const m=rd(33*Math.sqrt(1-(y/19)**2));R(48-m,y,m*2,1,y%5===4?s:c);R(48-m,y,3,1,l);R(48+m-6,y,6,1,s)}R(45,17,6,7,s);R(12,0,72,2,l);
 for(const [x,d] of [[20,-1],[76,1]]){L(x,2,x+d*12,20,q,2);PG([[x+d*9,16],[x+d*13,14],[x+d*18,27],[x+d*13,29]],q)}
 for(const x of [62,69])R(x,14,1,50,q);for(let y=20;y<64;y+=6)R(62,y,8,1,q);L(30,16,26,86,q);R(22,84,9,3,s);R(25,80,3,12,s);R(20,90,13,3,s);
 for(const [x,y] of [[8,3],[82,2],[88,5]])R(x,y,9,1,l)}));
const manta=(i,f)=>memo('ma'+i+f,()=>draw(66,34,()=>{const c=mix('#2c4a70',agua[i],.3),l=mix('#e0f4f0',agua[i],.45),k=f?.3:1,y=16;
 PG([[8,y],[18,y-5],[34,y-5],[48,y],[34,y+5],[18,y+5]],c);PG([[17,y-4],[34,y-4],[40,y-11-k*4],[30,y-8-k*2]],mix(c,AZ,.3));PG([[15,y+1],[37,y+2],[42,y+9+k*4],[29,y+7+k*2]],c);R(14,y+2,20,2,l);
 L(47,y,64,y+k*2,c);PG([[10,y-2],[3,y-4],[3,y-2],[9,y]],c);PG([[10,y+2],[3,y+4],[3,y+2],[9,y]],c);P(12,y-1,l);for(let j=0;j<3;j++)R(18+j*3,y+3,1,2,mix(c,AZ,.4))}));
const lejos0=BAH.lejos;BAH.lejos=(F,u,av)=>{lejos0(F,u,av);hondo=clamp((av-.2)/.6,0,1);if(H<W*1.3)return;
 const k=clamp((av-.06)/.76,0,1)*2,a=min(1,fl(k)),e=k-a,pone=(f,x,y)=>{if(x>W||x<-100)return;const o=g.globalAlpha;g.globalAlpha=o*(e<1?1:0);if(e<1)g.drawImage(f(a),rd(x),rd(y));g.globalAlpha=o*e;if(e>0)g.drawImage(f(a+1),rd(x),rd(y));g.globalAlpha=o};
 const Q=W+230,m=(v,q)=>((v%q)+q)%q;pone(bote,m(150-u*.07,Q)-100,7+sin(t*.9));
 for(let i=0;i<2;i++){const f=fl(t*1.3+i*.6)%2;pone(q=>manta(q,f),m(i*190+90-t*11-u*.1,Q+40)-70,F-256-i*38+sin(t*.7+i*2)*5)}};
/* == LA LUZ: hacia lo hondo se apagan maderas y arena, y quedan prendidos faroles y ventanas (luces: x, y, radio). Una silueta por escena, sin lo que se trepa == */
for(const [id,k,luces] of [['jarcia',.46,[[3,-107,30],[251,-47,38],[656,-105,26],[373,-95,16],[60,-26,20],[88,-24,14]]],['bodega',.36,[[26,-45,30],[100,-45,30],[128,-121,24],[280,-121,24],[229,-40,40],[326,-22,18],[380,-22,18],[299,-84,18],[326,-84,18],[407,-84,18],[299,-53,18]]],['camarote',.33,[[88,-37,26],[236,-110,44],[166,-28,40],[361,-60,42],[43,-68,20]]],['cocina',.32,[[150,-106,32],[355,-76,30],[236,-60,62],[236,-40,50],[58,-66,16]]]]){const s=BAH.esc[id],v0=s.vivo,up=175,al=up+190;
 s.vivo=(w,t)=>{const c=memo('luz'+id,()=>draw(w,al,()=>{const G=g;g.translate(0,up);s.fondo(w);
   const d=g.getImageData(0,0,w,al),p=d.data;for(let i=0;i<p.length;i+=4)p[i+3]=p[i+3]<130||p[i]>232&&p[i+1]>196&&p[i+2]<205?0:255;g.putImageData(d,0,0);
   G.globalCompositeOperation='source-atop';R(-9,-up,w+18,al,AZ);G.globalCompositeOperation='destination-out';for(const [x,y,r] of luces)for(const u of [1,.8,.6,.4])EB(x-rd(r*u),y-rd(r*u),rd(r*u)*2,rd(r*u)*2,'#00000058');for(const q of s.piezas||[]){const f=q.f();g.drawImage(f,q.x,1-f.height-rd(perfilE(s,q.x+f.width/2)))}
   G.globalCompositeOperation='source-over';for(let x=0;x<w;x++)R(x,3-rd(perfilE(s,x+.5)),1,al,AZ)}));
  if(hondo>.02){const o=g.globalAlpha;g.globalAlpha=o*hondo*k;g.drawImage(c,0,-up);g.globalAlpha=o}v0(w,t)}}
camino(25, { st: 'naufragio2', say: ['EL NAUFRAGIO', 'THE SHIPWRECK', 'O NAUFRÁGIO'], cartel: [['NAUFRAGIO', 'SHIPWRECK', 'NAUFRÁGIO'], '#7a5c46', '#c89a50', '#8af0d0'], base: '#146a94', bajo: '#54403a',
  salida: () => RK.salida({ wall: '#8a6248', line: '#54403a', cap: '#c89a50', capS: '#8a6a3a', frame: '#f4ecd0', door: '#2a8a98', plain: 1 }),
  p: .92, max: 4, secs: 34, aire: .9, inicio: 'cubierta', final: 'anfora', mazo: ['jarcia', 'camarote', 'bodega', 'algas', 'cocina', 'medusas'], foto: ['camarote', 20], ...BAH });
}

