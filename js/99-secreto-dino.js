'use strict';
/* ============ Selva Jurásica: el valle de los dinosaurios. Dibujos en DIN.esc.<id>, el T. rex, la calle y el alta al final (motor: 99-caminos y 99-mecanicas) ============ */
const DIN = { esc: {} };

/* ============ Selva Jurásica, camino «El valle de los dinosaurios»: campamento (inicio), nidos, pantano y helechos ============ */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),N=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)};
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),EQ=(x,y,r,c)=>EB(x-r,y-r,r*2,r*2,c),dr=(w,h,f)=>()=>draw(w,h,f);
const NT=(e,n,p)=>words280(e,n,p);
const V0='#1f4640',V1='#2c5a48',V2='#4a8a54',V3='#8aba5a',V4='#c8dc7c',NI='#f0d8a0',TI='#8a5a40',RC='#6a6a62',LA='#f06a3a',AR='#dcb878',LO='#e8d4a4',MA='#9a6a44',MO='#5e4034',NV='#fff8e4',AM='#ffd050',TQ='#4ab0a8',RJ='#d84a3c';
const no=(c,k=.3)=>mix(c,'#23344c',k),ai=(c,k=.4)=>mix(c,'#ecd9a4',k); // sombra fría y niebla dorada
const atop=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q}; // tiñe solo lo ya pintado
const niebla=(w,k,y0=-260,h=420,c=NI)=>atop(()=>R(-30,y0,w+60,h,c+k));
const velo=(x,y,w,h)=>N(4,i=>R(x-6+i*3,y-6+i*3,w+12-i*6,h+6-i*3,'#f4e4b420'));
/* ---------- bichos: tubos con volumen. p = [x, y, radio] ---------- */
const suave=p=>{const q=[];for(let i=0;i<p.length-1;i++){const a=p[max(0,i-1)],b=p[i],c=p[i+1],d=p[min(p.length-1,i+2)],n=max(3,ce(hypot(c[0]-b[0],c[1]-b[1])/2));N(n,j=>{const u=j/n;q.push([0,1,2].map(k=>.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u*u*u)))})}q.push(p[p.length-1]);return q};
const tubo=(p,c,b)=>{const q=suave(p);q.forEach(([x,y,r])=>EQ(x,y,r,b||no(c,.24)));q.forEach(([x,y,r])=>EQ(x-r*.08,y-r*.2,r*.84,c));q.forEach(([x,y,r])=>EQ(x-r*.1,y-r*.44,r*.5,lt(c,.2)))};
const pata=(c,k,...p)=>{const l=[];for(let i=0;i<p.length;i+=3)l.push(p.slice(i,i+3));tubo(l,no(c,k));const [x,y,r]=l[l.length-1];R(x-r-1,y+r-2,r*2+2,2,no(c,k+.12));N(3,i=>P(x-r-1+i*r*.8,y+r-1,lt(c,.5)))};
/* ---------- plantas del Jurásico ---------- */
// fronda: sale de (x,y) con ángulo a y se va venciendo; m = largo de las hojitas
const fronda=(x,y,n,a,cae,c,m=6)=>{const cl=lt(c,.22),cs=no(c,.22);for(let i=0;i<n;i++){const u=i/n,b=a+cae*u*u,l=m*sin(PI*min(1,.14+u*.86))+.6;x+=cos(b);y+=sin(b);if(i%2){const s=cos(b)<0?-1:1;L(x,y,x+s*l*.35,y+l*.9,cs);L(x,y,x+s*l*.55,y-l*.55,cl)}P(x,y,c)}};
const mata=(x,y,r=12,c=V2,n=7)=>N(n,i=>{const u=i/(n-1),a=-PI+.25+u*(PI-.5),k=hs(i,x);fronda(x,y,r*(.8+k*.4),a,(cos(a)>0?1:-1)*(.7+k*.5),i%2?c:no(c,.14),r*.28)});
const corona=(x,y,r,c,n=13,s=0)=>{for(const z of [0,1])N(n,i=>{if((i%2)!==z)return;const u=(i+.5)/n,a=-PI-.35+u*(PI+.7),k=hs(i,x+s),d=cos(a)>0?1:-1;fronda(x,y,r*(.82+k*.34),a,d*(1.1+k*.5)*(abs(cos(a))+.35),z?mix(c,V3,.2+k*.35):no(c,.2),r*.2)})};
const tronco=(x,y0,y1,w,c=MO,cu=0)=>{for(let y=y0;y<y1;y++){const u=(y1-y)/(y1-y0),X=x+cu*u*u,q=w*(1+.5*max(0,1-(y1-y)/12));R(X-q/2,y,q,1,c);R(X-q/2,y,q*.3,1,lt(c,.18));R(X+q*.22,y,q*.3,1,no(c,.32));const m=(y%5+5)%5;if(m<2){P(X-q*.25+m,y,no(c,.4));P(X+q*.1-m,y,no(c,.4))}else if(m===3)P(X-q*.1,y,lt(c,.3))}return x+cu};
// helecho arborescente, con pollera de frondas secas
const arbol=(x,y,h,r,o={})=>{const X=tronco(x,y-h,y,o.w||6,o.t||MO,o.cu||0),c=o.c||V2;N(6,i=>fronda(X-3+i,y-h+3,r*.5,PI/2+(2.5-i)*.42,(i<3?-1:1)*-.3,mix(MA,c,.2),2));corona(X,y-h,r,c,o.n||13);EQ(X,y-h,3,no(c,.3));P(X-1,y-h-1,V4)};
// araucaria: tronco pelado y copa en pisos
const arau=(x,y,h,r,c=V1,t=MO)=>{tronco(x,y-h,y,4+h*.02,t);const E=(X,Y,a,b)=>{EB(X-a,Y-b,a*2,b*2,no(c,.2));EB(X-a,Y-b,a*2,b*1.3,c);EB(X-a*.7,Y-b,a*1.1,b*.7,lt(c,.2));N(4,i=>P(X-a+i*a*.55+1,Y+b-1,no(c,.3)))},a=max(3,r*.3),b=max(2,r*.13);[.42,.7,.96,.8,.5].forEach((q,i)=>{const Y=y-h+(4-i)*r*.34;for(const s of [-1,1]){const X=x+s*r*(1.38-q)*(i>2?.8:1);tl(t,h>60?2:1,x,Y+r*.3,x+s*r*.35,Y+r*.32,X,Y);E(X,Y,a*(i>2?.9:1.1),b);if(i&&i<4)E(x+s*r*.32,Y+2,a,b)}});E(x,y-h-r*.12,a*1.5,b*1.2)};
// cola de caballo: caña en tramos con pinchos
const cana=(x,y,h,c=V2,w=2)=>{R(x,y-h,w,h,c);R(x,y-h,1,h,lt(c,.25));for(let j=7;j<h;j+=8){const l=max(2,6*(1-j/h)+2);R(x-1,y-j,w+2,1,no(c,.4));for(const s of [-1,1])L(x+(s>0?w:-1),y-j,x+(s>0?w:-1)+s*l,y-j-l*.8,j%16<8?c:lt(c,.15))}EB(x-1,y-h-4,w+2,6,mix(c,TI,.45))};
const cica=(x,y,r=13,c=V2)=>{EB(x-5,y-11,11,12,MO);N(4,i=>R(x-4,y-9+i*3,9,1,i%2?MA:no(MO,.3)));N(9,i=>{const a=-PI+.1+i/8*(PI-.2);fronda(x,y-10,r,a,(cos(a)>0?1:-1)*.5,i%2?c:lt(c,.12),3)});EB(x-2,y-17,5,8,'#e89a4a');P(x-1,y-15,AM)};
const flor=(x,y,c=LA)=>{R(x,y-4,1,4,V2);R(x-1,y-6,3,3,c);P(x,y-5,AM)};
const piedra=(x,y,w,h,c=RC)=>{pg(c,x-w/2,y,x-w*.42,y-h*.6,x-w*.1,y-h,x+w*.3,y-h*.85,x+w/2,y-h*.3,x+w/2,y);pg(lt(c,.25),x-w*.36,y-h*.55,x-w*.1,y-h+1,x+w*.24,y-h*.8,x-w*.05,y-h*.55);pg(no(c,.25),x+w*.1,y,x+w*.2,y-h*.6,x+w/2,y-h*.3,x+w/2,y);N(3,i=>P(x-w*.3+hs(i,x)*w*.5,y-hs(i,w)*h*.5,no(c,.4)))};
/* ---------- la gente: sombrero de ala, chaleco color arena y libreta ---------- */
// p piel, c camisa, b pantalón, pelo, largo, br brazos (mano respecto del hombro), sit, d, g gorro (1 = sin), lib libreta
const gen=(x,y,o={})=>{const d=o.d||1,p=o.p||SKINS[0],c=o.c||'#7a9a6a',b=o.b||'#6a7a50',h=o.sit?17:21,T=y-h,q=o.pelo||'#5a3a34',m=d>0?0:1;
 if(o.sit){R(x-(d>0?2:6),y-5,9,3,b);R(x+d*5-m,y-4,2,3,p);R(x+d*5-1,y-1,3,1,MO)}else{R(x-3,y-7,3,4,no(b,.2));R(x+1,y-7,3,4,b);R(x-3,y-3,2,2,no(p,.15));R(x+1,y-3,2,2,p);R(x-3,y-1,3,1,MO);R(x+1,y-1,4-m,1,MO)}
 R(x-3,T+7,7,8,AR);R(x-3+m*5,T+7,2,8,no(AR,.22));R(x+(d>0?1:-2),T+7,2,7,c);R(x-3,T+13,7,1,MA);R(x-2+m*3,T+10,2,2,no(AR,.3));
 if(o.largo)R(x-4+m*7,T+2,2,9,q);EB(x-3,T,7,8,p);R(x-3,T,7,2,q);R(x-3+m*6,T,1,5,q);P(x+(d>0?1:-1),T+4,INK);P(x+(d>0?3:-3),T+4,INK);P(x+d*2,T+6,no(p,.4));if(o.bar)R(x+(d>0?0:-3),T+5,4,3,o.bar);
 if(o.g!==1){R(x-6,T+1,13,1,no(AR,.12));R(x-3,T-2,7,3,LO);R(x-3,T,7,1,o.g||TQ)}
 (o.br||[[-2,6],[2,6]]).forEach((e,i)=>{const a=x+(i?3:-3);L(a,T+8,a+e[0],T+8+e[1],i?c:no(c,.2),2);R(a+e[0],T+8+e[1],2,2,p)});
 if(o.lib){R(x+d*6-2,T+11,5,6,NV);R(x+d*6-2,T+11,5,1,RJ);N(2,i=>R(x+d*6-1,T+13+i*2,3,1,'#a8a090'))}};
// michi vecino: 20 px parado, 16 sentado
const mic=(x,y,o={})=>{const d=o.d||1,c=o.c||'#e8a05a',cl=lt(c,.5),co=no(c,.3),h=o.sit?16:20,T=y-h;tl(co,2,x-d*4,y-3,x-d*8,y-4,x-d*9,y-9,x-d*7,y-12);
 if(o.sit){EB(x-5,y-9,11,9,c);R(x-3,y-2,3,2,cl);R(x+2,y-2,3,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,3,1,cl)}
 R(x-4,T+9,9,h-13,o.t||c);if(o.t)R(x+(d>0?0:-1),T+9,2,h-13,NV);else EB(x-2,T+10,6,6,cl);pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a8a0');P(x+5,T,'#f0a8a0');EB(x-6,T,13,10,c);R(x-1,T,1,3,co);R(x+1,T,1,3,co);
 const e=x+d*2;EB(e-3,T+5,7,4,cl);if(o.z){R(e-4,T+4,3,1,INK);R(e+2,T+4,3,1,INK)}else{R(e-3,T+3,1,2,INK);R(e+3,T+3,1,2,INK)}P(e,T+5,'#d06a6a');if(o.s){R(x-5,T,11,1,no(AR,.12));R(x-3,T-2,7,2,LO)}
 (o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?o.t||c:no(o.t||c,.2),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
/* ---------- objetos ---------- */
const palo=(x,y0,y1,w=3,c=MA)=>{R(x,y0,w,y1-y0,c);R(x,y0,1,y1-y0,lt(c,.35));if(w>2)R(x+w-1,y0,1,y1-y0,no(c,.4));for(let y=y0+5;y<y1-3;y+=9)P(x+1,y,no(c,.35))};
const cartel=(s,x,y,c='#8a5a3c',f=LO,k=1)=>{const w=tw(s,k)+10,a=rd(x-w/2),h=5*k+7;R(a-1,y-1,w+2,h+2,no(c,.4));R(a,y,w,h,c);R(a,y,w,1,lt(c,.35));N(3,i=>R(a+4+hs(i,x)*(w-14),y+2+i*3,6,1,no(c,.16)));txt(s,x,y+3+(k>1?1:0),f,k,.5)};
const huella=(x,y,c=no(TI,.35),k=1)=>{for(const a of [-1,0,1])pg(c,x-3*k+a*2,y-1,x+a*9*k-2,y+4*k-abs(a)*2*k,x+a*9*k+2,y+5*k-abs(a)*2*k,x+3*k+a*2,y-1);EB(x-4*k,y-4*k,8*k,5*k,c)};
/* ---------- el suelo del valle: pasto, tierra en capas y raíces ---------- */
const suelo=(w,h,o={})=>{const T=o.t||['#9a6648',TI,'#744a3a','#5e3c38','#48303a','#38283a'],c=o.p||V2;
 for(let x=0;x<w;x++){let a=0;for(let k=0;k<6;k++){const b=k===5?h:rd(20+k*21+k*2+3*sin(x*.031+k*2)+2*sin(x*.09+k));R(x,a,1,b-a,T[k]);R(x,b-1,1,1,no(T[k],.25));if(hs(x>>2,k)>.6)P(x,b+1,lt(T[k],.18));a=b}}
 N(w*h/150,i=>{const x=hs(i,31)*w,y=12+hs(i,32)*(h-14);R(x,y,2+hs(i,33)*3,1,i%3?'#2c1c3024':'#ffe0b01c')});
 N(w/26,i=>{const x=8+i*26+hs(i,34)*14,y=16+hs(i,35)*(h*.55);EB(x,y,6+hs(i,36)*7,4+hs(i,37)*4,no(RC,.15));EB(x+1,y,4+hs(i,36)*4,2,lt(RC,.2))});
 N(w/34,i=>{let x=14+i*34+hs(i,38)*12,y=8;const n=14+hs(i,39)*30;N(n,j=>{x+=(hs(i*50+j,40)-.5)*2.2;y+=1;R(x,y,j<n*.5?2:1,1,mix(T[1],o.r||'#d0a070',.55))})});
 for(let x=0;x<w;x++){const n=6+fl(hs(x>>1,41)*5)+(hs(x,42)>.92?4:0);R(x,0,1,n,x%3?c:lt(c,.1));R(x,n-2,1,2,no(c,.28));if(hs(x,43)>.85)P(x,4+x%3,V4)}R(0,0,w,1,'#f6fbc8');R(0,1,w,1,'#cfe88e');R(0,2,w,1,'#a4cf70')};
// el prado que se aleja detrás del camino
const prado=(e,x0,x1,al,c=V3)=>{for(let x=x0;x<x1;x++){const y=-rd(perfilE(e,clamp(x,0,e.w))),a=al+rd(1.6*sin(x*.07)+sin(x*.19));N(4,k=>R(x,y-a+k*a/4,1,a/4+1,mix(c,V2,k*.24)));if(hs(x,44)>.7)R(x,y-a-1-hs(x,45)*2,1,3,mix(c,V2,.2));if(hs(x,46)>.75)R(x,y-hs(x,47)*a,1,2,lt(c,.25))}};
const charco=(x,y,w,h=5)=>{EB(x-w/2-1,y-h/2-1,w+2,h+2,'#7a7a50');EB(x-w/2,y-h/2,w,h,'#8ac0b8');EB(x-w*.3,y-h/2,w*.5,h*.5,'#f4e4b4')};
const charca=(x,y)=>{for(const a of [-1,0,1])EB(x+a*9-5,y+(a?-1:1),10,4,'#86885a');EB(x-9,y-5,18,8,'#86885a');for(const a of [-1,0,1])EB(x+a*9-4,y+(a?-1:1),8,3,'#8ad0c8');EB(x-8,y-4,16,6,'#8ad0c8');EB(x-5,y-4,8,2,'#fff0c0')}; // huella de tres dedos llena de agua
const onda=(x,y,t,i)=>{const k=fl(((t+i*.13)%2.2)*7);if(k<4)D(memo('on'+k,dr(26,9,()=>{const a=3+k*3,b=1+k;for(let j=0;j<26;j++){const u=(j-12.5)/a;if(abs(u)<=1){const v=b*sqrt(1-u*u);P(j,4-v,NV);P(j,4+v,'#e4f0d8')}}})),x-13,y-4)}; // el piso tiembla: anillos en los charcos
const DT=(k,f,x,y)=>{const c=memo(k,f);D(c,x,y);const o=memo(k+'r',()=>draw(c.width,c.height,()=>{D(c,0,0);atop(()=>R(0,0,c.width,c.height,'#d8503c'))}));if(DIN.luz>.01){g.globalAlpha=DIN.luz;D(o,x,y);g.globalAlpha=1}};
/* ---------- las obras de cada escena ---------- */

/* campamento: amanecer en la base de los guardaparques. El sismógrafo se vuelve loco, los charcos tiemblan y las huellas dicen quién viene */
// triceratops, 34 de alto: mira a la izquierda. n = mastica
const tri=(n,x,y)=>DT('tri'+n,dr(92,42,()=>{const c='#8a9a78';pata(c,.3,30,24,6,29,33,4.5,29,38,4);pata(c,.3,62,22,7,64,32,4.5,63,38,4);
 tubo([[90,30,1],[80,25,3.5],[68,19,9],[52,17,12.5],[38,18,11],[28,20,8]],c);atop(()=>N(9,i=>{EB(34+i*5.4,4+hs(i,3)*6,5,9,'#5a745f70')}));EB(38,25,28,5,lt(c,.3));
 pata(c,.04,37,23,6.5,35,32,5,35,38,4.4);pata(c,.04,69,21,7.5,71,31,5,69,38,4.4);
 g.translate(0,n);EB(17,1,21,27,'#c07850');EB(19,3,17,23,'#e0a468');N(7,i=>{const a=1.9+i*.62;R(27+11*cos(a)*-1-1,14+13*sin(a)-1,3,3,NV)});N(3,i=>EB(23+i*3,6+i*2,4,6,'#b86a48'));
 tubo([[24,17,7],[16,20,6],[9,23,3.5]],c);pg(LO,4,22,11,20,10,27,5,29);R(8,27+n,10,2,no(c,.3));pg(NV,17,13,8,1,20,11);pg(NV,23,12,17,-1,27,11);pg(NV,8,19,6,13,12,18);R(17,16,2,3,INK);P(17,16,NV);fronda(6,28,9,2.4,.6,V2,3);fronda(6,28,7,1.6,-.4,V3,3)}),x,y);
const compi=(i,c,o={})=>{const n=i%2;tl(no(c,.15),2,13,8,19,5,24,4);EB(7,4,10,8,c);EB(9,8,6,3,lt(c,.5));tl(c,3,8,7,5,3);EB(1,0,8,6,c);R(0,3,4,2,lt(c,.35));P(4,2,INK);R(4,1,2,1,NV);R(9+(n?-2:1),11,2,4,c);R(12+(n?2:-1),11,2,4,no(c,.2));R(7+(n?-2:1),14,4,1,AM);R(11+(n?2:-1),14,4,1,AM);R(5,8,3,1,no(c,.2))};
const CA={w:420,hu:[124,176,232,280],perfil:[[292,14,24]],
fondo(w){const e=CA,K=-14;
 // el bosque que asoma en la niebla
 for(const [x,h,r] of [[56,116,26],[132,134,30],[222,112,24],[292,130,28],[362,140,30]])arau(x,0,h,r,ai(V1,.5),ai(MO,.5));N(18,i=>mata(4+i*24,-8-hs(i,1)*5-(i>12?12:0),20,ai(V2,.5),7));
 for(const [x,h,r,c] of [[8,78,30,2],[200,86,30,-6],[312,74,26,5],[408,92,32,-4]])arbol(x,x>310?K:0,h,r,{c:ai(V2,.2),t:ai(MO,.15),cu:c});
 prado(e,0,w,13);
 // la carpa grande: se ve el catre, el farol y quién duerme ahí
 const X=10;L(X-12,0,X+20,-52,LO);L(X+100,0,X+80,-50,LO);pg('#e4cc98',X+18,-52,X+82,-52,X+96,-2,X+42,-2);pg('#cdb080',X+18,-52,X-2,-2,X+42,-2);N(4,i=>L(X+32+i*14,-51,X+55+i*12,-3,'#cfb482'));pg('#5a4a48',X+18,-44,X+7,-2,X+32,-2);R(X+18,-53,65,2,NV);R(X+42,-14,53,1,'#cfb482');for(let i=0;i<9;i++)pg(i%2?'#7a9a6a':NV,X+20+i*7,-51,X+27+i*7,-51,X+24+i*7,-46);
 pg('#f0dcac',X+18,-44,X+32,-2,X+38,-2,X+22,-50);pg('#bfa274',X+18,-44,X+7,-2,X+1,-2,X+15,-50);
 R(X+18,-36,1,6,MO);EB(X+13,-31,11,11,AM+'40');EB(X+16,-29,5,6,'#fff0b0');R(X+9,-9,22,2,MA);R(X+10,-7,1,6,MO);R(X+28,-7,1,6,MO);EB(X+12,-13,17,6,'#6a9a94');EB(X+9,-14,7,6,SKINS[1]);R(X+9,-14,7,2,'#5a3a34');R(X+11,-11,3,1,INK);
 R(X+52,-38,24,17,no(LO,.5));R(X+53,-37,22,15,'#fff0b8');R(X+63,-37,1,15,MA);R(X+53,-30,22,1,MA);mic(X+64,-22,{c:'#b8b0a8',z:1});R(X+50,-22,28,3,'#cdb080');for(const x of [X-12,X+100])R(x,-4,2,5,MO);
 // asta con la bandera de los guardaparques
 palo(X+48,-94,-52,2);R(X+47,-96,4,2,AM);
 // mesita con la vajilla, botas al sereno y las huellas llenas de agua
 R(X+76,-9,20,2,MA);R(X+78,-7,1,7,MO);R(X+93,-7,1,7,MO);EB(X+79,-14,7,5,'#7a8a90');R(X+88,-13,3,4,RJ);for(const x of [X+48,X+54]){R(x,-7,4,6,'#7a5038');R(x,-2,6,2,MO)}
 for(const x of CA.hu)charca(x,-6);
 // sismógrafo: el tambor escupe papel y el papel ya llega al pasto
 R(188,-15,28,3,MA);R(190,-12,2,12,MO);R(212,-12,2,12,MO);R(190,-31,23,16,'#5a7a80');R(190,-31,23,1,'#a0c0c0');R(195,-29,12,12,NV);EB(192,-29,6,12,'#d8d0b8');EB(204,-29,6,12,NV);N(4,i=>R(197,-27+i*3,10,1,i%2?'#e8a898':RJ));R(212,-28,2,10,AM);R(192,-33,3,2,RJ);pg(NV,195,-17,208,-17,206,-10,209,-4,215,-1,197,-1,195,-8);N(14,i=>R(197+hs(i,8)*8,-15+i,2,1,i%2?RJ:no(RJ,.3)));
 // el mapa del valle
 g.save();g.translate(41,0);for(const x of [197,255])palo(x,-60,0,3);R(195,-64,66,42,no(MA,.35));R(197,-62,62,38,'#f0e0b4');pg('#b8cc88',197,-34,214,-44,236,-38,259,-46,259,-24,197,-24);pg('#c08a68',238,-42,246,-58,250,-58,259,-42);R(245,-60,6,2,LA);tl('#5aa8b8',2,226,-62,222,-54,230,-46,220,-38,226,-24);for(const [x,y] of [[203,-40],[210,-43],[216,-38]]){R(x,y-6,1,6,MO);EB(x-4,y-11,9,6,V2);EB(x-3,y-11,5,3,V3)}
 N(11,i=>R(203+i*4.4,-30-8*sin(i*.6)-i*.7,2,1,RJ));tl(RJ,1,249,-44,253,-40);tl(RJ,1,253,-44,249,-40);R(200,-29,3,3,TQ);R(232,-55,9,9,NV);EB(234,-53,5,4,'#a8683c');R(195,-22,66,2,MA);cartel(NT('EL VALLE','THE VALLEY','O VALE'),228,-79);g.restore();
 // el prado de arriba: aviso para todos y merienda verde para la paciente
 g.save();g.translate(12,K);R(303,-9,16,9,no(MA,.2));R(303,-9,16,1,lt(MA,.3));N(6,i=>EB(303+i*2.4,-14+i%2*2,6,6,i%2?V3:V2));flor(330,-9);flor(385,-10,AM);
 g.translate(-20,0);palo(354,-60,0,2);palo(397,-60,0,3);R(352,-35,48,2,MA);cartel(NT('SI TIEMBLA','SHAKING?','SE TREMER'),376,-60);cartel(NT('¡CORRÉ!','RUN!','CORRA!'),376,-47,RJ,NV);g.restore();
 mata(-2,1,12,V2);mata(122,1,9,V2);mata(322,-13,8,V2);mata(416,-13,11,V2);cica(298,-4,11,V2);
 niebla(w,'20')},
piso(w,h){suelo(w,h);
 // la despensa fresca, con su escalera, y uno que bajó a escondidas
 const q='#5a3a34';for(let y=20;y<62;y++){const k=y<26?26-y:y>58?y-58:0;R(14+k,y,92-k*2,1,'#33232c')}R(34,3,14,20,'#33232c');N(12,i=>R(36,4+i*5,10,1,LO));R(35,2,1,58,MA);R(46,2,1,58,MA);for(const x of [22,64,98])R(x,21,3,40,q);R(16,21,88,3,MA);R(16,21,88,1,lt(MA,.3));R(14,58,92,4,q);
 for(const [y,l] of [[38,3],[57,4]]){R(67,y,30,2,MA);N(l+2,i=>{const x=68+i*(l>3?5:6),c=[RJ,AM,V3,LA,TQ,LO][i];y<40?(R(x,y-7,4,7,c),R(x,y-8,4,1,NV)):EQ(x+2,y-3,3,c)})}EB(80,24,11,10,AM+'30');EB(83,26,5,6,'#fff0b0');R(85,23,1,3,MO);mic(56,58,{c:'#c89a70',d:1,br:[[9,13],[7,16]]});pg(AM,60,48,69,45,69,50,60,51);P(65,48,TI);
 // la sonda del sismógrafo: allá abajo se escuchan los pasos
 R(200,3,3,58,'#8a9aa0');R(200,3,1,58,'#c8d8d8');N(6,i=>R(199,9+i*9,5,2,AM));for(let k=1;k<5;k++)for(let a=-24;a<=24;a++)if((a+48)%8<5)for(const d of [0,PI])R(201+cos(a*.042+d)*k*10,66+sin(a*.042+d)*k*10,2,1,[0,'#fff0c0','#f0c890','#d8a070','#a87058'][k]);EQ(201,66,6,'#3f5a64');EQ(200,65,4,TQ);R(199,63,2,2,NV);
 // hormiguero: galerías, reina, hojas al depósito
 g.save();g.translate(12,0);const t='#2c1e28';tl(t,4,326,3,322,18,336,30,362,34,384,28);tl(t,4,336,30,330,50,346,64);tl(t,4,362,34,372,54,366,72);for(const [x,y,a,b] of [[306,14,30,14],[376,20,30,17],[330,56,34,17],[352,68,32,15]])EB(x,y,a,b,t);N(5,i=>EB(309+i*5,20+i%2*3,5,4,i%2?V3:V2));N(5,i=>EB(381+i*4,28+i%2*3,3,5,NV));EB(341,64,12,6,'#c86a4a');EB(336,63,6,6,'#d88a5a');P(337,65,INK);N(4,i=>EB(356+i*6,75+i%2,4,4,AM));
 for(const [x,y,h] of [[324,14,1],[329,25,1],[348,31,0],[366,32,1],[333,44,0],[369,52,0],[337,59,0],[325,8,0]]){R(x,y,2,2,'#d87048');R(x+3,y,2,2,'#d87048');P(x-1,y,'#f0a070');if(h)R(x-1,y-3,5,2,V3)}g.restore()},
vivo(w,t){const n=fl(t*3)%2;CA.hu.forEach((x,i)=>onda(x,-6,t,i));
 D(memo('ban'+n,dr(26,16,()=>{pg('#5a8a5a',0,1,12,n?0:2,24,n?3:0,24,n?14:12,12,n?12:14,0,13);huella(12,6,NV,.55)})),60,-93);
 {const q=fl(t*9)%4;L(211,-25,201+[0,5,-4,3][q],-24,MO)}
 D(memo('taz'+n,dr(24,26,()=>{gen(10,25,{p:SKINS[2],largo:1,br:[[-3,5],[5,n?0:1]]});R(18,n?11:12,4,4,NV);R(22,n?12:13,1,2,NV);R(19,n?8:7,1,2,'#a86a40');P(21,n?6:9,'#a86a40')})),84,-24);
 D(memo('sis'+n,dr(30,26,()=>gen(12,25,{d:-1,c:TQ,pelo:'#c87838',br:n?[[-7,-4],[4,-6]]:[[-6,-1],[5,-3]]}))),214,-25);
 tri(fl(t*1.6)%2,328,-54);D(memo('vet'+n,dr(24,26,()=>{gen(9,25,{p:SKINS[3],c:'#d8e0d0',br:[[-2,6],[6,n?-1:1]]});R(19,n?11:13,3,3,AM)})),314,-39);
 {const k=(t*.5)%1;R(90,-15-k*9,2,2,'#fff8e480');R(93,-20-k*8,2,2,'#fff8e450')}},
piezas:[{x:108,f:()=>S(76,53,()=>{ // la camioneta, con el portaequipaje cargado
 R(3,16+10,70,4,no('#d88a3c',.1));pg('#e89a3c',22,28,72,28,74,42,74,47,2,47,2,40,18,38);pg('#a8dce0',25,30,37,30,37,38,20,38);R(40,30,14,8,'#a8dce0');R(57,30,13,8,'#a8dce0');for(const x of [26,42,59])L(x+4,31,x,37,NV);R(2,40,72,2,NV);R(2,45,72,2,'#a85c28');R(1,43,5,3,MO);R(3,41,3,3,'#fff0b0');R(38,29,2,18,'#b86a2c');R(55,29,2,18,'#b86a2c');R(42,43,3,1,MO);huella(63,43,'#a85c28',.5);
 for(const x of [18,60]){EQ(x,46,7,'#3a3448');EQ(x,46,4,'#c8ccd0');R(x-1,45,2,2,MO)}R(0,24,76,3,CREAM);R(0,26,76,1,MA);
 R(34,3,38,21,V2);R(34,3,38,2,V3);for(const x of [40,64]){R(x,3,3,21,MA);R(x,11,3,3,AM)}R(48,10,12,8,NV);huella(54,13,RJ,.5);R(32,0,42,3,CREAM);R(5,15,24,9,'#d84a3c');EB(5,14,7,10,'#f07a5a');EB(7,17,3,4,'#a83430');R(17,14,2,10,NV)}),pl:[[0,76,28],[32,74,52]]}],
obst:[
 {b:'wk',v:30,n:2,fps:9,x:246,hb:[15,14],f:i=>S(26,19,()=>{g.translate(0,4);compi(i,'#3ac0a8');R(-1,-1,11,1,NI);R(2,-4,6,3,'#fff0c0');R(2,-2,6,1,RJ)})}, // el que se robó el sombrero
 {b:'rl',v:32,n:8,fps:10,x:62,f:i=>memo('rue',()=>giro(8,(u,v,r)=>r>34?((fl(Math.atan2(v,u)*4+20)%2)?'#3a3448':'#5a5468'):r>24?'#ff8a3a':r<4?NV:abs(u)<1.6||abs(v)<1?'#ff8a3a':v<0?AM:'#e85a30'))[i]},
 {b:'st',x:352,f:()=>S(17,18,()=>{EB(2,3,12,10,'#e8453c');EB(4,4,5,4,'#ff9a80');tl('#5a6a80',1,3,5,3,0,12,0,12,5);R(13,5,4,2,'#e8453c');R(6,1,4,2,AM);R(1,13,14,2,'#5a6a80');for(const x of [1,13])R(x,15,2,3,'#5a6a80');R(5,15,6,2,AM);R(7,15,2,1,NV)})}
]};
DIN.esc.campamento=CA;

/* nidos: la ladera de los pico de pato. Cráteres de barro con hojas, mamás turnándose y un guardaparque que las crías toman por su mamá */
const huevo=(x,y,c=NV,k=1)=>{EB(x-3*k,y-9*k,7*k,9*k,no(c,.16));EB(x-3*k,y-9*k,6*k,8*k,c);EB(x-2*k,y-8*k,2*k,3*k,'#ffffff');N(4,i=>P(x-2*k+hs(i,x)*4*k,y-2*k-hs(i,x+1)*5*k,'#b89470'))};
const nido=(x,y,w,h,c='#a87850')=>{pg(no(c,.12),x-w/2-5,y,x-w*.42,y-h,x+w*.42,y-h,x+w/2+5,y);pg(c,x-w/2-5,y,x-w*.42,y-h,x-w*.1,y-h,x-w*.16,y);EB(x-w*.44,y-h-4,w*.88,8,no(c,.45));N(w/3,i=>{const u=hs(i,x)*2-1,X=x+u*w*.5,Y=y-hs(i,x+1)*h*.8;L(X,Y,X+5,Y-2+hs(i,3)*4,i%3?lt(c,.3):V3)})};
const borde=(x,y,w,h,c='#a87850')=>{N(w/2.2,i=>{const X=x-w*.45+i*2.2*.95,u=(X-x)/(w*.45),Y=y-h+3*sqrt(max(0,1-u*u));EB(X-2,Y-1,6,4,i%2?c:lt(c,.18));if(i%3===0)L(X-3,Y+1,X+4,Y-2,i%2?V3:'#d8b070')})};
// cría de pico de pato, 11 px: d hacia dónde mira
const cria=(x,y,c='#90a0a0',d=-1,o={})=>{const m=d<0?0:1,Q=(a,b,w,h,q)=>R(d<0?x+a:x-a-w,y+b,w,h,q),B=(a,b,w,h,q)=>EB(d<0?x+a:x-a-w,y+b,w,h,q);tl(no(c,.15),2,x-d*4,y-5,x-d*8,y-7);if(!o.nido){Q(-3,-3,2,3,no(c,.2));Q(3,-3,2,3,c)}B(-5,-8,11,6,c);B(-3,-5,7,2,lt(c,.45));B(-8,-12,8,7,c);Q(-10,-8,4,2,'#e8b868');Q(-6,-10,1,2,INK);Q(-7,-10,1,1,NV);Q(-3,-12,2,2,no(c,.3))};
// la mamá: 108 de largo, a escala. n = 0 mira, 1 baja la cabeza y les da de comer
const mama=n=>memo('mama'+n,dr(128,60,()=>{const c='#8696a4';pata(c,.32,50,32,5,48,44,3.4,50,55,3);pata(c,.32,80,30,8,86,42,5,82,55,3.6);
 tubo([[126,20,1],[108,24,4],[92,27,9],[74,28,14.5],[56,29,12.5],[42,28,8.5],...(n?[[31,31,6],[22,38,5]]:[[32,20,6],[25,11,5]])],c);
 atop(()=>N(12,i=>{const x=36+i*7;pg('#50607c80',x,8,x+4,8,x+2,24+i%3*4)}));EB(50,36,34,6,lt(c,.12));pata(c,.02,56,33,5.5,54,45,3.8,56,55,3.2);pata(c,.02,86,31,9,92,43,5.4,88,55,4);
 const X=n?16:20,Y=n?40:9;tubo([[X+8,Y-1,5],[X,Y,4.6],[X-7,Y+3,3]],c);pg('#d8a868',X-13,Y+4,X-6,Y-1,X-4,Y+6,X-13,Y+6);R(X-12,Y+5,8,1,no('#d8a868',.35));pg('#c86a58',X+1,Y-5,X+11,Y-7,X+13,Y-3,X+6,Y-3);if(n)R(X-1,Y-1,3,1,INK);else{R(X-1,Y-2,2,3,INK);P(X-1,Y-2,NV)}if(n)fronda(X-10,Y+6,10,2.2,.4,V2,3)}));
const echada=()=>memo('echada',dr(96,40,()=>{const c='#a89a80';tubo([[94,36,1],[82,34,4],[66,29,9],[48,27,12],[34,29,8.5],[22,33,5],[14,35,4.2],[7,37,2.6]],c);atop(()=>N(8,i=>pg('#6a5a5c80',32+i*7,12,36+i*7,12,34+i*7,26+i%2*4)));EB(54,26,20,13,no(c,.12));EB(55,26,17,9,c);pg('#d8a868',2,38,8,34,10,39);R(13,34,4,1,INK);pg('#c86a58',14,31,23,28,24,32)}));
const NI_={w:420,perfil:[[126,18,32]],
fondo(w){const K=-18;
 // la ladera con toda la colonia, cada vez más lejos
 const L0=x=>-13-rd(66*sin(PI*clamp(x/w,0,1))**.8+3*sin(x*.05)),c0='#c4b478';
 for(const [x,h,r] of [[18,104,22],[392,120,26]])arau(x,-14,h,r,ai(V1,.42),ai(MO,.45));
 for(let x=0;x<w;x++){const y=L0(x);for(let k=0;k<5;k++)R(x,y+k*(-y/5),1,-y/5+1,mix(ai('#b8b870',.35),V3,k*.2));P(x,y,'#e8e0a0');if(hs(x,50)>.6)R(x,y-2,1,2,ai(V2,.4))}
 N(17,i=>{const x=60+(i*83)%300+hs(i,51)*20,u=.18+(i%4)*.17,y=L0(x)*(1-u),r=5+u*13;EB(x-r,y-r*.3,r*2,r*.75,mix('#a88a58',c0,.35));EB(x-r*.75,y-r*.32,r*1.5,r*.45,'#7a6450');N(4,j=>EB(x-r*.55+j*r*.28,y-r*.38,max(2,r*.26),max(2,r*.34),NV))});
 const lej=memo('lejMa',()=>{const c=draw(64,30,()=>{g.scale(.5,.5);g.drawImage(mama(0),0,0)});return c});for(const [x,u] of [[112,.02],[318,.0],[214,.08]]){D(x>300?flipX(lej):lej,x-32,L0(x)*(1-u)-24)}
 atop(()=>R(-24,-100,w+48,60,NI+'38'));
 for(const [x,h,r,c] of [[2,70,28,3],[160,66,24,-4],[418,86,30,-5]])arbol(x,x>150?K:0,h,r,{c:ai(V2,.12),t:ai(MO,.1),cu:c});
 N(9,i=>mata([28,66,104,138,176,250,300,352,404][i],i>3?K-8:-7,13,mix(V2,V3,.25),7));prado(NI_,0,w,11,'#a4b868');
 // la vara para medir crías y la balanza de huevos
 palo(18,-46,0,5,'#c89a60');N(7,i=>R(18,-42+i*6,i%2?2:4,1,MO));cartel(NT('NIDOS','NESTS','NINHOS'),40,-62);palo(39,-51,-8,2);
 // el nido grande
 g.save();g.translate(0,K);nido(290,0,72,15);N(6,i=>huevo(262+i*8,-13-i%2,NV));g.restore();
 // la sombrilla de hojas, y la vecina que duerme encima de los suyos
 nido(104,-13,62,9,'#9a7450');D(echada(),58,-57);borde(104,-13,62,9,'#9a7450');
 g.save();g.translate(0,K);palo(408,-40,0,2);for(const a of [-1,1])N(4,i=>fronda(409,-40,19-i,-PI/2+a*(.7+i*.3),a*(.9+i*.2),i%2?V2:V3,5));g.restore();
 flor(120,-6);flor(168,K-3,AM);flor(236,K-4);flor(328,K-3,AM);cica(222,K-6,10,V2);mata(412,K+2,12,V2);mata(4,2,12,V2);niebla(w,'14')},
piso(w,h){suelo(w,h,{p:'#6a9a4c',t:['#b88a58','#a87048','#8c5c44','#6e4840','#523840','#3c2c3c'],r:'#e0b880'});
 // nidadas viejas, enterradas por capas, y una familia que usa las cáscaras de cama
 for(const [x,y] of [[38,30],[186,60],[384,40],[88,82]]){EB(x-16,y-4,32,9,'#6e4840');N(3+x%2,i=>huevo(x-9+i*7,y+3-i%2,'#dcc4a0'));if(x%4===0)R(x-14,y+4,27,1,'#c89868')}
 EB(232,24,74,34,'#6e4840');EB(234,26,70,30,'#2c2030');R(240,52,58,3,'#6e4840');R(252,54,40,2,'#a87048');
 for(const [x,c] of [[250,'#a89080'],[268,'#8a7a80'],[285,'#c0a890']]){EB(x-5,42,11,7,c);EB(x-7,41,7,6,c);R(x-7,40,2,2,'#e0a8a0');P(x-5,44,INK);pg(NV,x-8,46,x-5,48,x-2,46,x+1,48,x+4,46,x+7,48,x+8,46,x+6,53,x-6,53);P(x-2,50,'#c8a080');P(x+3,51,'#c8a080')}EB(263,29,11,9,AM+'50');EB(266,31,5,5,'#fff0b0');R(268,26,1,5,MO)},
vivo(w,t){const n=fl(t*3)%2,m=fl(t*.55)%2;
 // el guardaparque con pico de cartón y su fila
 D(memo('pico'+n,dr(30,28,()=>{gen(17,27-n,{d:-1,p:SKINS[1],c:'#8696a4',br:n?[[-5,4],[4,2]]:[[-4,2],[5,4]],g:'#c86a58'});pg('#e8b868',6,11-n,14,9-n,14,14-n,6,13-n);R(6,12-n,8,1,'#a87848')})),42,-28);
 N(4,i=>D(memo('fil'+(n^i&1)+i%2,dr(22,15,()=>cria(12,15-(n^i&1),i%2?'#8cc0a8':'#c0c088'))),66+i*14,-15+(i===3?-1:0)));
 // la mamá, su nido y las bocas abiertas
 DT('ma'+m,()=>mama(m),266,-18-58);D(memo('boc'+n,dr(80,34,()=>{N(3,i=>{const x=18+i*17,k=(i+n)%2;cria(x,24-k*2,i%2?'#a8a088':'#94a4a4',i===2?-1:1,{nido:1});if(k)R(x+(i===2?-9:6),17-k,3,2,'#e07a6a')});borde(40,33,72,15)})),250,-51);
 // el arbusto que anota todo
 D(memo('arb'+(fl(t*.8)%3?0:1),dr(30,26,()=>{const a=fl(t*.8)%3?0:2;EB(3,6-a,24,20+a,no(V2,.2));N(12,i=>fronda(15+(i-6)*1.6,18-a,12,-PI/2+(i-6)*.24,(i-6)*.12,i%2?V2:V3,3));R(8,12-a,5,4,MO);R(16,12-a,5,4,MO);R(13,13-a,3,2,MO);P(9,13-a,'#c8f0f0');P(17,13-a,'#c8f0f0');R(20,19,6,6,NV);R(20,19,6,1,RJ)})),134,-46);
 // el michi que empolla
 D(memo('emp',dr(26,28,()=>{nido(13,28,18,5);huevo(9,24);huevo(17,24);mic(13,22,{sit:1,c:'#e8a868',z:1,s:1})})),232,-47);{const k=(t*.5)%1;txt('Z',250+k*4,-48-k*9,NV);txt('Z',66-k*3,-32-k*10,NV+'c0')}},
piezas:[{x:166,f:()=>S(64,53,()=>{ // fardos de helechos para las camas
 for(const [x,y,w,h] of [[0,27,31,26],[32,27,32,26],[25,3,37,21]]){R(x,y,w,h,'#5cae4a');N(w*h/9,i=>{const a=x+hs(i,x+y)*(w-5),b=y+1+hs(i,y+2)*(h-3);L(a,b,a+4,b+(i%3-1),i%3?'#8ad458':'#3a7a40')});R(x+w-2,y,2,h,'#3a7a40');for(const k of [.24,.72])R(x+w*k,y,3,h,LA);N(4,i=>R(x-1+i*w/4,y+h-1,3,1,'#8ad458'))}
 R(0,24,64,3,CREAM);R(0,26,64,1,'#3a7a40');R(23,0,41,3,CREAM);R(23,2,41,1,'#3a7a40');EB(38,9,11,12,INK);cria(46,21,'#ffc04a',-1,{nido:1})}),pl:[[0,64,28],[23,64,52]]}],
obst:[
 {b:'rl',v:33,n:8,fps:10,x:112,f:i=>memo('hue',()=>giro(8,(u,v,r)=>(u-3)**2+(v+2)**2<5||(u+4)**2+(v+3)**2<4||(u+1)**2+(v-5)**2<5?'#e8543c':u<-5&&v>0?'#ffc04a':NV))[i]},
 {b:'hp',v:24,n:2,fps:5,bh:15,per:.85,x:324,hb:[13,14],f:i=>S(20,17,()=>{const c='#ff9a2c';g.translate(0,i?-1:0);cria(11,17,c);R(4,3,8,3,NV);R(5,1,6,2,NV);N(4,k=>P(4+k*2,6,NV));R(8,3,2,2,'#5ac0c8')})},
 {b:'st',x:246,hb:[18,12],f:()=>S(24,14,()=>{EB(0,8,24,6,'#c8843c');N(8,i=>L(1+i*3,12,4+i*3,8+i%2*2,i%2?'#ffd070':'#8a5030'));for(const [x,y] of [[2,1],[15,1],[8,0]]){EB(x,y,8,11,'#38c0c8');EB(x+1,y+1,4,5,'#90ecec');P(x+5,y+7,'#1a7a88');P(x+2,y+8,'#1a7a88')}R(9,3,6,4,INK);P(10,4,NV);P(13,4,NV);tl(NV,1,8,3,10,2,12,3,14,2,15,3);R(1,10,22,2,'#e8a850')})}
]};
DIN.esc.nidos=NI_;

/* pantano: el camino es una fila de troncos atados sobre el agua; los flojos se hunden. El vecino que se baña hace de isla (y en el cruce, de puente) */
const PT={w:420,tablas:[[144,26],[226,26],[322,26]],
fondo(w){const O=-34,c='#6f9c8c';
 // orilla de enfrente: colas de caballo gigantes y helechos en la niebla
 for(const [x,h,r] of [[70,104,24],[262,122,26],[352,92,22]])arau(x,O,h-20,r,ai(V1,.55),ai(MO,.6));
 N(46,i=>{const x=i*9.4+hs(i,60)*6;cana(x,O+2,rd((26+hs(i,61)*44)*(.45+.55*sin(PI*min(1,x/w)))),ai(i%2?V2:V1,.38+hs(i,62)*.2),1+i%2)});N(17,i=>mata(8+i*25,O+2,14,ai(V2,.3),7));for(let x=0;x<w;x++)R(x,O-3-hs(x>>1,63)*3,1,7,ai(V2,.25));
 // el agua en perspectiva, con el amanecer adentro
 for(let y=O;y<1;y++){const k=(y-O)/34;R(0,y,w,1,['#e4d8a0','#c4d0a0','#98bc98','#70a48c','#54907e'][clamp(fl(k*5+abs(y%2)*.35),0,4)])}R(0,O,w,1,NV);
 N(60,i=>{const x=hs(i,64)*w,l=4+hs(i,65)*14;N(l,j=>j%3<2&&R(x+j%2,O+1+j,1+i%2,1,V1+'70'))});N(70,i=>{const y=O+2+hs(i,66)*31,k=(y-O)/34;R(hs(i,67)*w,y,3+k*12,1,i%3?'#d8e8b060':'#2c5a4860')});
 // el árbol abuelo: raíces como paredes, barbas de musgo y el mirador de libélulas
 const X=196;for(const [a,b,h] of [[-40,-7,44],[-24,-5,62],[42,8,48],[26,6,66]])pg(a<0?'#7a5a48':'#543c38',X+a,-4,X+a*.62,-h*.34,X+b,-h,X+b*.2,-h,X+a*.45,-6);
 for(let y=-126;y<-6;y++){const q=26+max(0,(y+44)*.38);R(X-q/2,y,q,1,'#6e5044');R(X-q/2,y,q*.22,1,'#94705a');R(X+q*.24,y,q*.26,1,'#4c3634')}N(34,i=>{const a=X-11+hs(i,68)*22,y=-124+hs(i,69)*106;R(a,y,1,5+hs(i,70)*12,i%2?'#4c3634':'#94705a')});for(const a of [-32,-14,8,28])EB(X+a-8,-7,17,4,'#e4ecc080');
 tl('#6e5044',5,X-8,-94,X-34,-110,X-62,-114);tl('#6e5044',5,X+8,-100,X+34,-114,X+66,-116);tl('#94705a',1,X-10,-97,X-34,-112,X-62,-116);
 for(const [a,b,r] of [[-68,-118,17],[66,-120,18],[-44,-127,22],[36,-129,23],[-6,-133,27]]){EB(X+a-r,b-r*.5,r*2,r*1.1,V1);EB(X+a-r*.9,b-r*.5,r*1.6,r*.7,mix(V1,V2,.6));N(26,i=>R(X+a-r+hs(i,a+90)*r*2,b-r*.45+hs(i,a+91)*r*.9,3,1,i%3?V2:V3))}
 N(22,i=>{const a=X-82+i*7.6,l=10+hs(i,71)*20,y=-119+4*sin(i);N(l,j=>P(a+rd(1.2*sin(j*.4+i)),y+j,j%4?V3:V2))});
 // plataforma del mirador, con escalera
 R(X+10,-68,46,3,MA);R(X+10,-68,46,1,LO);L(X+14,-65,X+12,-50,MO,2);L(X+48,-65,X+14,-46,MO,2);for(const a of [12,33,54])R(X+a,-80,2,12,MA);R(X+12,-80,44,1,LO);for(const a of [16,24])R(X+a,-65,1,62,MA);N(10,i=>R(X+16,-61+i*6,9,1,LO));
 cartel(NT('LIBÉLULAS','DRAGONFLIES','LIBÉLULAS'),X-10,-97,'#7a5a44');palo(X-12,-90,-84,2);
 // el cuello largo en la bañera, con un michi que pesca desde el lomo
 tubo([[392,-6,5],[372,-13,10],[350,-15,14],[326,-14,13],[308,-22,9],[298,-42,7],[296,-64,5.6],[290,-82,5],[281,-92,4.6]],c);atop(()=>N(13,i=>EB(306+i*6.4,-28+hs(i,72)*8,4,6,'#4a786c80')));tubo([[284,-91,5],[277,-90,4.6],[270,-87,3.2]],c);R(266,-86,10,1,no(c,.4));R(277,-94,3,1,INK);R(273,-91,1,1,INK);fronda(268,-85,13,2,.5,V3,3);
 R(292,-9,112,9,'#62988a');N(9,i=>R(288+i*13,-10+i%3*3,16,1,NV+'b0'));EB(284,-9,120,3,'#e8f0c8a0');
 mic(350,-28,{sit:1,c:'#e0b078',d:-1,s:1});tl(MO,1,343,-36,330,-52,322,-54);L(322,-54,321,-10,NV);R(320,-12,3,3,RJ);
 // nenúfares, juncos y el aviso de los troncos flojos
 for(const [x,y,f] of [[24,-17,1],[52,-25,0],[92,-8,0],[128,-18,1],[260,-12,1],[250,-24,0],[410,-16,0]]){EB(x-9,y-2,18,5,V2);EB(x-8,y-2,15,3,V3);if(f){EB(x-3,y-6,7,5,'#f0b8b8');R(x-1,y-6,3,2,NV)}}
 for(const [x,n] of [[6,7],[272,4],[412,6]])N(n,i=>cana(x-8+i*3.4,1,18+hs(i,x)*30,i%2?V2:V1,2));palo(126,-27,0,2);palo(136,-27,0,2);cartel(NT('PISÁ LIVIANO','STEP LIGHTLY','PISE LEVE'),126,-39,'#8a5a3c',AM);
 niebla(w,'1c')},
piso(w,h){const c=['#3f8478','#34746e','#2a6262','#235256','#1d444a','#18363e'];R(0,0,w,h,c[5]);for(let y=6;y<h;y++)for(let x=0;x<w;x+=2)R(x,y,2,1,c[clamp(fl((y-10+3*sin(x*.04)+2*sin(x*.11+y*.05))/19),0,5)]);
 for(const [x,n] of [[60,22],[157,24],[239,24],[335,24],[285,14]])pg('#e8f0a818',x-n/2,8,x+n/2,8,x+n+20,120,x-n-8,120);
 // raíces del árbol abuelo, tallos de nenúfar y el barro del fondo
 N(9,i=>{let x=170+i*7;N(44+hs(i,73)*34,j=>{x+=(i-4)*.09+(hs(i*9+(j>>2),74)-.5)*1.4;R(x,8+j,max(1,4-j*.05),1,j%6?'#5a4640':'#7a6050')})});for(const x of [24,92,128,262,404])N(66,j=>P(x+3*sin(j*.09+x),8+j,V2));
 for(let x=0;x<w;x++){const y=80+rd(6*sin(x*.024)+3*sin(x*.08));R(x,y,1,h-y,'#5a4a40');R(x,y,1,2,'#8a7858');R(x,y+18,1,h,'#463838');R(x,y+42,1,h,'#33292f')}N(12,i=>{const x=12+i*36+hs(i,75)*10;for(let j=0;j<14+hs(i,76)*16;j++)R(x+2.4*sin(j*.3+i),82-j,2,1,j%4?V2:V3)});// una canoa que no volvió: ahora es de los cangrejos
 pg('#8a5a44',278,80,286,90,330,96,342,90,334,103,292,99);pg('#5a3a38',284,87,332,95,337,92,330,99,290,95);tl('#c08a5c',1,278,80,286,90,330,96,342,90);L(300,92,316,78,MA,2);N(8,i=>R(284+i*7,96+i%3,2,1+i%3,V2));for(const [x,y] of [[306,89],[120,84],[236,88]]){EB(x,y,10,6,'#d8785a');EB(x+1,y,6,3,'#f0a078');for(const d of [-1,1]){R(x+5+d*6-1,y-1,2,2,'#d8785a');P(x+5+d*3,y+6,'#a85040')}P(x+3,y,INK);P(x+6,y,INK)}
 // pilotes y troncos atados, vistos de costado
 for(let x=12;x<w;x+=58)if(!PT.tablas.some(([a,n])=>x>a-6&&x<a+n+4))palo(x,9,74,5,'#7a5a48');
 const lg=(a,b)=>{R(a,0,b-a,13,'#8a6248');R(a,3,b-a,3,'#a87c58');R(a,10,b-a,3,'#5e4238');N((b-a)/9,i=>R(a+4+hs(i,a)*(b-a-14),5+i%4*2,5+i%3*3,1,i%2?'#6a4a3c':'#b89068'));R(a,0,b-a,1,'#fbf8cc');R(a,1,b-a,1,'#d8e89a');R(a,2,b-a,1,'#a8cc74');N((b-a)/5,i=>hs(i,a+3)>.45&&R(a+i*5,3,3,1+hs(i,a)*3,V3));for(const x of [a,b-5]){EB(x-1,1,7,12,'#5e4238');EB(x,2,5,10,'#e0bc88');EB(x+1,4,3,6,'#b08858');P(x+2,6,'#7a5a40')}for(const x of [a+11,b-15]){R(x,0,4,14,LO);R(x+1,0,1,14,'#b89468')}};
 let a=0;for(const [x,n] of [...PT.tablas,[w,0]]){const m=(x-a)>100?rd((a+x)/2):0;if(m){lg(a,m);lg(m,x)}else lg(a,x);a=x+n}
 for(const [x,n] of PT.tablas){g.clearRect(x,0,n,5);R(x,5,n,1,'#d8f0c0');R(x,6,n,1,'#70b8a0');N(3,i=>EB(x+4+i*8,9+i%2*3,3,3,'#c8f0d890'))}},
vivo(w,t){const n=fl(t*2.4)%2,y=rd(sin(t*1.4));
 // la canoa de los que cuentan ranas
 D(memo('can'+n,dr(74,36,()=>{gen(22,28,{sit:1,p:SKINS[1],largo:1,lib:1,br:[[3,5],[6,4]]});gen(54,28,{sit:1,d:-1,p:SKINS[4],c:LA,br:n?[[-7,5],[-3,7]]:[[-5,3],[-2,6]]});L(n?50:48,9,n?42:46,34,MA,2);pg('#c86a4a',2,22,9,26,65,26,72,22,66,33,8,33);R(9,26,56,1,'#f0a878');pg('#8e4438',8,33,66,33,68,30,6,30);R(0,33,74,1,NV+'c0')})),228,-40+y);
 // la del mirador, con su red
 D(memo('red'+n,dr(38,36,()=>{gen(14,34,{p:SKINS[3],c:'#d8e0d0',br:n?[[4,-6],[7,-4]]:[[5,-2],[8,1]]});const a=n?7:12;L(20,a+10,29,a,MA);EB(26,a-7,10,10,NV+'90');EB(28,a-5,6,6,'#c0e0c890')})),210,-102);
 // libélulas chicas del fondo y burbujas
 N(4,i=>{const x=92+i*74+18*sin(t*.7+i*2),v=-58+i%2*18+7*sin(t*1.3+i);D(memo('lib'+n,dr(9,6,()=>{R(0,3,8,1,'#3a7a88');R(n?2:1,n?0:1,2,3,NV+'c0');R(5,n?0:1,2,3,NV+'c0');R(3,4,2,2,NV+'80')})),x,v)});
 for(const [i,x] of [[0,157],[1,239],[2,335]]){const k=(t*.6+i*.37)%1;EQ(x+2*sin(t*3+i),64-k*54,1+k*1.6,'#c8f0d8a0')}
 // bajo los troncos: celacanto, tortuga y la guardaparque con esnórquel
 {const a=t*.3,d=cos(a)>0,q=memo('cel'+n,dr(28,14,()=>{EB(5,2,20,9,'#5a88a8');EB(8,3,14,3,'#8ab4c8');pg('#5a88a8',7,6,0,2+n,2,6,0,11-n);P(21,5,INK);R(20,8,5,1,'#2c4a68');EB(12,9+n,5,4,'#3f6a8c');EB(12,0,5,4,'#3f6a8c');N(4,i=>P(9+i*3,6+i%2,NV))}));D(d?q:flipX(q),268+44*sin(a),32+2*sin(t))}
 D(memo('snk'+n,dr(40,24,()=>{EB(10,9,18,7,AR);EQ(29,11,4.5,SKINS[0]);R(29,8,5,4,TQ);R(26,6,5,3,'#5a3a34');tl(AM,2,27,12,25,6,25,0);L(24,14,33,18+n*2,SKINS[0],2);L(10,12,2,9+n*5,SKINS[0],2);L(10,13,2,17-n*5,SKINS[0],2);R(0,8+n*5,3,3,LA);R(0,16-n*5,3,3,LA)})),84+8*sin(t*.5),15+y)},
piezas:[{x:22,f:()=>S(66,53,()=>{ // canoas dadas vuelta, secándose en su caballete
 for(const x of [10,52]){L(x,40,x-5,52,MO,3);L(x,40,x+5,52,MO,3)}R(4,38,58,3,MA);
 const can=(x,y,n,c)=>{pg(c,x,y+18,x+3,y+8,x+9,y+2,x+n-9,y+2,x+n-3,y+8,x+n,y+18);pg(lt(c,.35),x+3,y+8,x+9,y+2,x+n-9,y+2,x+n-5,y+6,x+8,y+7);R(x+2,y+12,n-4,2,NV);R(x,y+16,n,2,no(c,.35));for(const k of [.3,.66])R(x+n*k,y+3,1,13,no(c,.25))};
 can(0,26,66,'#f0563c');R(3,24,60,3,CREAM);R(3,26,60,1,'#8a3a30');can(12,2,46,'#ffc23c');R(16,0,38,3,CREAM);R(16,2,38,1,'#a8762c');huella(35,17,'#a8762c',.5)}),pl:[[3,63,28],[16,54,52]]}],
obst:[
 {b:'fl',v:52,n:2,fps:12,y:[7,9],amp:1,x:290,hb:[18,9],f:i=>S(28,16,()=>{const y=8;EB(0,y-3,8,8,'#ff4a8a');R(1,y-1,3,3,INK);P(1,y-1,NV);EB(6,y-3,9,7,'#ff7ab0');R(13,y-1,14,3,'#ff4a8a');N(4,k=>R(15+k*3,y-1,1,3,NV));for(const [a,b] of i?[[8,-8],[15,-7]]:[[8,3],[15,2]]){pg('#a8f4ff',a,y,a+3,y+b,a+9,y+b+(i?0:3),a+5,y);L(a+1,y,a+5,y+b+(i?2:1),'#38a8c8')}})},
 {b:'wk',v:22,n:2,fps:4,x:196,hb:[18,12],f:i=>S(27,14,()=>{R(8+i*2,11,4,3,'#5ab84a');R(19-i*2,11,4,3,'#3a8a3c');pg('#5ab84a',22,8,27,10,22,11);EB(0,3+i,9,7,'#7ad05a');P(2,5+i,INK);R(0,8+i,4,1,'#3a8a3c');EB(5,0,19,16,'#ffb02c');R(4,11,21,3,'#c8642c');for(const [x,y] of [[8,4],[13,2],[18,5],[11,7],[16,8]])EB(x,y,4,3,'#e8702c')})},
 {b:'st',x:380,hb:[18,12],f:()=>S(23,15,()=>{const h=(x,y,r,b)=>{R(x-1,y,4,b-y,NV);EB(x-r+1,y-r+1,r*2,r*1.6,'#e8382c');EB(x-r+2,y-r+1,r,r*.6,'#ff8a6a');R(x-r+1,y+1,r*2,1,'#a82430');N(3,i=>R(x-r+3+i*(r*.62),y-r*.5+i%2,2,2,NV))};h(5,7,5,15);h(18,8,5,15);h(11,5,6,15)})}
],
cruce:{t:'fija',n:2,alto:15,f:w=>S(w,[126,15],()=>{ // un vecino echado en su roca: el lomo es redondo y encima lleva una manta de musgo, que es donde se pisa
 const c='#4ab09a',cx=w/2;
 for(let y=25;y<126;y++){const u=(y-25)/100,q=cx-(w*.5-1)*(1-.34*min(1,u*2.2))-rd(1.6*sin(y*.23)+1.2*sin(y*.52)),n=w-q*2;if(y<28&&n>6){R(q+3-(y-25),y,n-6+(y-25)*2,1,'#a8a890');continue}R(q,y,n,1,'#7a7a70');R(q,y,n*.2,1,'#a0a08c');R(q+n*.72,y,n*.28,1,'#54586a')}
 N(26,i=>R(6+hs(i,94)*(w-18),34+hs(i,95)*88,4+hs(i,96)*5,1,i%3?'#54586a':'#a0a08c'));N(w/4,i=>R(3+i*4,28,2,2+hs(i,97)*9,i%2?V2:V3));N(4,i=>{const x=w*(.18+i*.21);for(let j=0;j<16+i*7%13;j++)if(j%6<4)R(x,34+j,1,1,'#c8f0ec')});
 tubo([[6,16,4.5],[2,22,3],[5,27,2]],no(c,.2));EB(2,-13,w-4,40,no(c,.26));EB(2,-13,w-5,36,c);EB(w*.16,-6,w*.52,20,lt(c,.18));atop(()=>N(7,i=>EB(5+i*(w-14)/7,5+hs(i,77)*9,4,5,'#2a7a74a0')));
 for(const x of [.2,.74]){tubo([[w*x,16,w*.09+1],[w*x+1,24,w*.07+1]],no(c,.08));R(w*x-w*.09,26,w*.18+3,2,no(c,.35));N(2,k=>R(w*x-w*.06+k*4,26,2,2,'#c8f0dc'))}
 g.clearRect(-1,-16,w+2,16);
 tubo([[w-7,14,5],[w-4,3,4],[w-7,-7,3.6]],c);EB(w-17,-14,14,9,c);EB(w-15,-14,8,4,lt(c,.3));R(w-17,-8,7,1,no(c,.45));R(w-10,-12,3,1,INK);R(w-14,-15,10,3,NV);R(w-12,-15,2,3,LA);
 R(0,2,w,3,V2);N(w/4,i=>R(i*4,4,2,1+hs(i,79)*5,i%3?V2:V3));R(0,0,w,3,CREAM)})}
};
DIN.esc.pantano=PT;

/* helechos: el bosque de helechos arborescentes. Un cuello largo entero pasa entre los troncos y le están sacando el molde de una pisada */
const COL='#a08c78';
// el cuello largo, a escala: 120 de la pezuña a la cabeza, un guardaparque le pasa por debajo de la panza
const KG=.84,ek=(...l)=>l.map(v=>v*KG);
const gigante=()=>draw(200,130,()=>{const c=COL;pata(c,.34,...ek(84,92,11,82,120,8,82,144,7));pata(c,.34,...ek(150,92,13,154,120,9,152,144,7.5));
 tubo([[234,120,1.5],[214,104,4],[190,92,8],[164,82,17],[132,78,22],[100,78,21],[76,70,15],[60,54,10.5],[48,34,8],[39,18,6.4],[31,12,5.8]].map(p=>ek(...p)),c);
 atop(()=>{N(26,i=>{const u=i/26;EB(56+u*99,50+6*sin(u*3)-(u<.15?5:0)+hs(i,80)*8,4+hs(i,81)*4,5+hs(i,82)*4,'#6e5a5c60')});N(12,i=>EB(34+i*2.2,14+i*3.7,7,3,'#6e5a5c60'));N(24,i=>R(59+hs(i,83)*80,72+hs(i,84)*12,4,1,'#5a485040'));EB(70,77,64,10,no(c,.16))});
 pata(c,.03,...ek(166,88,15,172,118,9.5,168,144,8));
 tubo([[29,11,5.4],[21,11,5],[13,14,3.8]],c);pg(no(c,.1),11,14,25,13,24,17,13,17);R(10,14,13,1,no(c,.45));EB(20,4,7,4,lt(c,.15));R(21,9,2,3,INK);P(21,9,NV);P(13,12,no(c,.5));fronda(12,16,14,2.4,-.5,V3,4);fronda(15,17,12,1.6,.4,V2,4)});
const HE={w:420,perfil:[[142,-14,26],[300,16,30]],
fondo(w){const p=x=>-rd(perfilE(HE,x)),B=-p(230);
 // tres telones de bosque, del más claro al más oscuro
 for(const [n,k,h0,r,s] of [[15,.56,104,21,0],[11,.36,86,24,20]])N(n,i=>{const x=8+i*(w-16)/(n-1)+(hs(i,s+85)-.5)*12,e=min(1,.62+min(x,w-x)/120);arbol(x,p(x)-6,(h0+hs(i,s+86)*20)*e,r,{c:ai(mix(V2,'#4a9a80',hs(i,s)),k),t:ai(MO,k*.95),cu:(hs(i,s+87)-.5)*22,w:4,n:9})});
 const bj=x=>-118+4*sin(x*.05)+3*sin(x*.17+1)-26*max(0,1-min(x+4,w+4-x)/34)**2;
 N(3,z=>N(33,i=>{const x=8+i*12.7+hs(i,z+100)*6,r=9+hs(i,z+103)*5,y=bj(x)-[20,12,4][z]-hs(i,z+106)*5;if(x>w-6)return;EB(x-r,y-r*.7,r*2,r*1.3,ai(mix(V1,V2,z*.35),.3-z*.05));EB(x-r*.8,y-r*.7,r*1.4,r*.7,ai(mix(V2,V3,z*.3),.3-z*.05));N(5,j=>R(x-r+hs(j,i+z)*r*1.7,y-r*.5+hs(j,i+9)*r,3,1,ai(j%2?V3:V1,.25)))}));
 N(24,i=>{const x=14+i*17,y=bj(x),l=8+hs(i,110)*26;N(l,j=>P(x+1.4*sin(j*.3+i),y+j,ai(j%5?V2:V3,.15)));if(i%3===0)EB(x-1,y+l-1,4,4,ai('#e8809a',.25))});
 atop(()=>{for(const [x,q] of [[70,26],[196,34],[330,24]])pg('#fff0b024',x+30,-150,x+30+q,-150,x+q-24,20,x-34,20)});
 N(26,i=>{const x=i*17;mata(x,p(x)-7,17,ai(V2,.28),7)});
 // el cuello largo: detrás de los troncos de adelante
 D(gigante(),132,p(230)-122);
 prado(HE,0,w,10,'#6fa858');
 // helechos grandes de adelante, con hamaca y escalera de soga
 arbol(12,p(12),94,34,{cu:6,w:8});arbol(104,p(104),108,37,{cu:-8,w:9});arbol(388,p(388),106,36,{cu:6,w:9});arbol(410,p(410),70,26,{cu:-2,w:6});
 {const l=[];N(13,i=>{const u=i/12;l.push([16+u*84,-40+4*13*u*(1-u)])});TL(l,LO,1);pg('#d88a5a',30,-34,58,-27,84,-34,76,-24,58,-20,40,-24);N(5,i=>L(36+i*10,-32+4*sin(i*.8),40+i*9,-24,'#f4d8a8'));EB(36,-37,8,7,SKINS[5]);R(34,-39,11,2,LO);R(38,-41,5,2,LO);R(39,-33,3,1,INK);R(50,-34,12,2,NV);pg(NV,50,-34,56,-37,62,-34);R(74,-37,4,5,MO);R(79,-37,4,5,MO)}
 R(110,-88,9,1,MA);N(11,i=>{R(111,p(116)-84+i*8,8,1,LO)});R(110,p(116)-88,1,88,LO);R(119,p(116)-88,1,88,LO);
 // el molde de la pisada: bordes de tabla, yeso fresco, bolsas y baldes
 g.save();g.translate(0,p(230));pg('#6a5040',184,-9,236,-9,242,-1,178,-1);pg(NV,188,-8,232,-8,237,-2,183,-2);EB(196,-8,29,6,'#a89478');EB(198,-7,25,4,'#c0ac90');N(4,i=>EB(196+i*7,-9,5,3,'#a89478'));R(176,-3,68,3,MA);R(176,-3,68,1,LO);for(const x of [176,241])R(x,-7,3,7,MA);
 EB(262,-13,16,13,NV);EB(263,-6,14,6,'#d8ccb0');R(268,-15,4,3,NV);huella(270,-7,'#c0b090',.4);R(284,-8,9,8,TQ);R(283,-9,11,2,lt(TQ,.4));R(286,-10,5,2,NV);
 g.restore();cartel(NT('¡OJO, PISA!','BIG FEET!','OLHA O PÉ!'),318,p(318)-42,'#8a5a3c',AM);palo(317,p(318)-31,p(318),2);
 // hongos en los troncos, flores y matas
 for(const [x,y] of [[8,-30],[17,-52],[101,-46],[108,-24],[384,-34+p(388)],[392,-60+p(388)]]){EB(x-5,y,10,4,'#e8b070');R(x-4,y,7,1,NV)}N(9,i=>{const x=[30,60,82,130,176,250,300,350,366][i];flor(x,p(x)-2,[LA,NV,AM][i%3])});
 for(const x of [-2,46,126,292,352,418])mata(x,p(x)+2,13,V2);cica(74,-3,12,V2);niebla(w,'16')},
piso(w,h){suelo(w,h,{p:'#4a8a4c',t:['#6e4c40','#5c4038','#4c3634','#3e2e34','#32282f','#28222b'],r:'#b8886a'});
 // raíces gordas de los árboles y hongos que alumbran
 for(const x0 of [14,102,390])for(const s of [-2,-1,0,1,2]){let x=x0;N(26+hs(x0,s)*26,j=>{x+=s*.36+(hs(j>>2,x0+s)-.5)*.8;R(x,6+j,max(1,5-j*.09),1,'#8a6450');if(j%4===0)P(x,6+j,'#b8886a')})}
 // un topo del Jurásico, con casco y lámpara, juntando hongos
 EB(176,28,84,32,'#8a6450');EB(178,30,80,28,'#221c2a');pg('#fff0a030',214,44,188,36,186,54);EB(212,41,14,11,'#8a7a88');EB(208,42,8,7,'#a898a0');P(209,45,INK);R(206,46,2,2,'#e8a0a0');EB(209,39,8,5,AM);R(208,41,2,2,NV);R(214,51,4,2,'#e8a0a0');R(221,51,4,2,'#e8a0a0');for(const [x,y] of [[190,54],[196,55],[234,54],[241,55],[248,52]]){R(x,y-3,2,4,'#c8f0e0');EB(x-3,y-7,8,5,'#5ad0c0');EB(x-5,y-9,12,9,'#5ad0c030')}R(228,50,10,1,MA);
 // la gruta que brilla: una salamandra y su charco
 g.save();g.translate(32,0);EB(300,34,66,36,'#8a6450');EB(302,36,62,32,'#1e2430');EB(312,57,42,8,'#2c7a80');EB(316,58,30,3,'#5ad0c0');for(const [x,n] of [[312,7],[324,10],[345,8],[355,5]])pg('#4c4450',x-3,38,x+3,38,x,38+n);tl('#e87a4a',3,326,55,334,53,341,54,347,51);EB(318,51,9,6,'#f0986a');P(320,53,INK);N(4,i=>P(327+i*5,53,AM));for(const [x,y] of [[309,54],[357,55],[352,58]]){R(x,y-3,2,4,'#c8f0e0');EB(x-3,y-7,8,5,'#a8e05a');EB(x-5,y-9,12,9,'#a8e05a28')}g.restore()},
vivo(w,t){const u=(t*.32)%1,s=u<.5?max(0,sin(u*2*PI)):0,k=rd(s*3); // la pata de adelante sube despacio y cae
 const X=207,Y=-14*-1; // el llano de abajo está 14 px más bajo que el comienzo
 DT('pt'+k,dr(42,66,()=>pata(COL,.03,22,14,11.4,18-k,36-k,7.6,20-k*2,58-k*4,6.4)),X-16,Y-65);
 if(!k&&u>.5&&u<.72){const q=(u-.5)*60;for(const d of [-1,1]){EB(X+8+d*(8+q)-4,Y-5-q*.3,8,5,'#e8d8a880');R(X+8+d*(12+q),Y-3,3,2,'#e8d8a8a0')}}
 const n=fl(t*2.4)%2;
 // le miden la pata; otro revuelve el yeso; un michi dibuja
 D(memo('med'+n,dr(30,28,()=>{gen(20,27,{d:-1,p:SKINS[0],largo:1,pelo:'#c87838',br:[[-8,n?-6:-3],[-6,6]]});L(9,n?12:15,11,26,AM);R(8,n?10:13,3,3,LA)})),232,Y-28);
 D(memo('yes'+n,dr(28,28,()=>{gen(12,27,{p:SKINS[3],c:NV,br:[[4,n?2:4],[6,n?4:2]]});L(21,n?14:12,n?25:22,25,MA)})),266,Y-28);
 D(memo('dib'+n,dr(28,24,()=>{mic(12,23,{sit:1,s:1,c:'#b8a8a0',br:[[8,12],[7,n?8:10]]});R(19,14,8,9,NV);R(19,14,8,1,MA);fronda(20,21,6,-.7,.3,V2,2)})),154,Y-25);
 // hojas que caen con cada pisada
 N(6,i=>{const v=(t*.16+i*.17)%1;R(40+i*66+7*sin(v*12+i),-104+v*(104+perfilE(HE,40+i*66)*-1),3,i%2?1:2,i%2?V4:V3)})},
piezas:[{x:337,f:()=>S(72,54,()=>{ // tronco caído con un tocón encima
 pg('#a8643c',0,28,60,28,64,31,64,50,60,54,2,54,0,48);R(0,28,62,5,'#d08a54');R(0,47,62,7,'#7a4430');N(18,i=>R(3+hs(i,88)*48,33+hs(i,89)*16,6+hs(i,90)*6,1,i%2?'#7a4430':'#d89a60'));EB(54,28,18,26,'#7a4430');EB(56,30,14,22,'#f0c078');EB(59,34,8,14,'#c88448');EB(61,38,4,6,'#f0c078');
 for(const [x,y] of [[12,40],[30,44],[42,37]]){EB(x-5,y-2,11,5,'#ffb83c');R(x-4,y-2,8,1,NV)}for(let i=0;i<12;i++)R(1+i*5,28,3,2+hs(i,91)*5,'#7ac84a');R(0,25,66,3,CREAM);R(0,27,66,1,'#5a9a3a');
 R(14,3,36,22,'#c07a48');N(9,i=>R(16+i*4,5+i%3*2,1,14,i%2?'#7a4430':'#e0a068'));for(const x of [11,48])pg('#a8643c',x,25,x+3,16,x+5,25);R(12,0,40,3,CREAM);R(12,2,40,1,'#7a4430');EB(26,8,11,12,'#4a2c2c');R(28,12,2,3,AM);R(33,12,2,3,AM);P(29,13,INK);P(33,13,INK)}),pl:[[0,66,29],[12,52,54]]}],
obst:[
 {b:'hg',x:176,hb:[16,10],f:()=>S(34,140,()=>{g.translate(8,0); // liana con flor, baja desde la copa
 for(let y=0;y<22;y++)R(9+2.4*sin((y-22)*.1),y,2,1,y%7<5?'#7ac84a':'#3a7a40');for(const [x,y,d] of [[5,4,-1],[11,7,1],[6,13,-1]]){EB(x-(d<0?5:0),y,8,5,'#3f8a4a');R(x-(d<0?4:0),y+1,5,1,'#7ac84a')}g.translate(0,22);
 for(let y=0;y<100;y++){const x=9+2.4*sin(y*.1);R(x,y,2,1,y%7<5?'#7ac84a':'#3a7a40');if(y%16===6)pg('#a8e05a',x+2,y,x+8,y-3,x+6,y+3);if(y%16===14)pg('#a8e05a',x,y,x-6,y-3,x-4,y+3)}
 for(const [a,b,c] of [[0,100,'#e02c6a'],[10,100,'#e02c6a'],[5,97,'#ff5a90'],[1,107,'#ff5a90'],[9,107,'#ff5a90'],[5,109,'#ff8ab0']])EB(a,b,9,9,c);EB(6,103,7,7,AM);R(8,105,3,3,'#e87a2c')})},
 {b:'rl',v:32,n:8,fps:10,x:268,f:i=>memo('ank',()=>giro(8,(u,v,r)=>{const a=(Math.atan2(v,u)+PI)/(2*PI)*7;if(r>40)return a%1<.45?'#fff0c0':'#2a9aa8';if(u>2&&v>-4&&v<2&&r<34)return u>4?'#ffd050':(v>-2&&v<0?INK:'#ffd050');return (fl(u/3)+fl(v/3))&1?'#38c0c8':'#2a9aa8'}))[i]}, // cría de anquilosaurio hecha bolita
 {b:'wk',v:26,n:2,fps:6,x:70,hb:[18,13],f:i=>S(27,18,()=>{const c='#ff8a2c';for(const [x,h] of [[7,6],[12,8],[17,7]])pg('#d83a5a',x-3,9,x,9-h,x+3,9);L(20,11,26,6,c,2);pg(NV,23,8,22,3,25,7);pg(NV,25,7,26,2,27,6);EB(4,6,18,9,c);EB(6,11,13,4,'#ffd08a');EB(0,8,8,6,c);R(2,9,2,2,INK);P(2,9,NV);R(0,12,4,1,'#c85a1c');for(const [x,d] of [[6,1],[17,-1]]){R(x+(i?d*2:0),14,3,4,c);R(x+(i?d*2:0),17,3,1,NV)}})}
]};
DIN.esc.helechos=HE;
// el rojo de la tarde, el mismo que en las otras (DIN.tinte está en la segunda mitad)
for(const id of ['campamento','nidos','pantano','helechos']){const e=DIN.esc[id],v=e.vivo;e.vivo=(w,t)=>{DIN.tinte(id,w);v(w,t)}}
}

/* Selva Jurásica, camino «El valle de los dinosaurios», segunda mitad: lejos (el valle y su volcán), géiseres, cascada, osamenta, puente (final) y cola. Rex: rex.js */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)},rz=Math.sqrt;
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),Fn=(n,f)=>{for(let i=0;i<n;i++)f(i)},Fx=(a,b,c,f)=>{for(let i=a;i<b;i+=c)f(i)},al=a=>{g.globalAlpha=a};
const DM=(k,f,x,y)=>D(memo(k,f),x,y),T3=(...a)=>words280(...a),EQ=(x,y,d,c)=>EB(x,y,d,d,c);
const V1='#2c5a48',V2='#4a8a54',V3='#8aba5a',V4='#b8d878',RO='#6a6a62',LA='#f06a3a',CR='#fff0d0',MA='#9a6a42',MO='#6c4630',NU='#ffffff';
const J0='#e8604c',J1='#5a9ac0',J2='#c8a060',J3='#8a4a34',J4='#5c3c42',J5='#f0c060',J6='#7a4030',J7='#6a4438',J8='#fffaf0',J9='#ffe8a0',Ja='#5c6c60',Jb='#5c3c34',Jc='#5c343c',Jd='#c89858',Je='#48c8f0',Jf='#5a8a6a',Jg='#6a5048'; // colores que se repiten
const os=(c,k=.25)=>mix(c,'#3a3050',k),cl=(c,k=.25)=>mix(c,'#fff8dc',k);
const sobre=(m,f)=>{const q=g.globalCompositeOperation;g.globalCompositeOperation=m;f();g.globalCompositeOperation=q},encima=f=>sobre('source-atop',f);
const tubo=(l,c)=>DIN.rex.tubo(l,c);

/* ---------- lejos: amanecer de niebla dorada, mediodía, tarde y volcán. Cuatro lienzos por capa que se funden con av ---------- */
const LUZ=[
{ci:['#86b4b8','#a8c8b8','#d4d8b0','#f4dca0','#ffe8b4'],n:['#fff4d4','#f0dcb4','#c8c4a4'],ve:'#f0d8a0',vk:.5,ti:'#e8b070',tk:.12,ag:['#f4dca4','#b8c89c','#6a9c8c','#3c6c68'],so:'#fff8d8',sy:.8,la:.35},
{ci:['#4aa4c4','#74bccc','#a0d8d0','#c8e8d4','#e4f0d4'],n:[NU,'#e0f0ec','#a8d0d0'],ve:'#b4dccc',vk:.34,ti:'#4a8a54',tk:0,ag:['#c4ecdc','#74c4b4','#3c948c','#245e64'],so:'#fffce8',sy:.12,la:.35},
{ci:['#5a8cb0','#90acb0','#d0c4a0','#f8c884','#ffdc98'],n:['#fff0cc','#f8cc9c','#c89c90'],ve:'#e8bc88',vk:.36,ti:'#d87838',tk:.14,ag:['#fcdc9c','#d0b07c','#6c8474','#344e58'],so:'#fff4c8',sy:.5,la:.7},
{ci:['#4c3c68','#84486c','#c85a5c','#f0906a','#ffc078'],n:['#ffb884','#d87068','#7c4468'],ve:'#c0645c',vk:.38,ti:'#a03048',tk:.26,ag:['#ffb478','#c8645c','#74405c','#382844'],so:J9,sy:.84,la:1}];
const tn=(q,c,d)=>mix(mix(c,q.ti,q.tk),q.ve,d); // un color con la luz del momento y el aire que hay en el medio
const nube=(x,y,w,c,s)=>{const n=4+fl(w/16),l=[];Fn(n,i=>{const u=i/(n-1),r=w*(.05+.12*sin(PI*u)*(.6+hs(i,s)*.6));l.push([x+w*(.08+.84*u),y-r*.5,r])});for(const [a,k,q] of [[0,1,2],[-.14,.9,1],[-.3,.66,0]])for(const [X,Y,r] of l)EB(X+a*r-r*k,Y+a*r-r*k,r*2*k,r*2*k,c[q]);R(x+3,y-1,w-6,3,c[2]);R(x+w*.16,y+2,w*.66,1,c[2])};
// conífera de paraguas (araucaria) y helecho de tronco, para todas las distancias
const arau=(x,y,h,c,k=0)=>{const a=os(c,.3),b=cl(c,.22),r=h*.3;R(x-(h>24?1:0),y-h*.9,h>24?3:h>12?2:1,h*.9,k||mix(a,'#6a4a38',.5));for(const [u,m] of [[.98,.7],[.84,1],[.7,.82],[.54,.5]]){const w=r*m*2,Y=y-h*u;EB(x-w/2,Y-1,w+1,max(2,h*.11),a);EB(x-w/2,Y-2,w,max(2,h*.08),c);R(x-w*.36,Y-2,w*.4,1,b)}};
const helecho=(x,y,h,c,r=h*.5,s=0)=>{const a=os(c,.28),b=cl(c,.28);if(h>r*.4)for(let j=0;j<h;j++){const X=x+sin(j/h*1.6+s)*h*.08;R(X-1,y-j,h>20?3:2,1,j%3?mix(a,'#6a4a38',.6):mix(c,'#6a4a38',.7))}const X=x+sin(1.6+s)*h*.08;
 Fn(9,i=>{const an=PI*(.04+i/8*.92),L_=r*(.85+hs(i,s+x)*.3);for(let j=0;j<=L_;j++){const u=j/L_,px=X+cos(an)*j,py=y-h-sin(an)*j*.75+u*u*r*.62,w=(1-u)*r*.2+1;R(px,py,1,w+1,i%2?a:c);if(j%2)P(px,py-1,i%2?c:b)}})};
const cola_=(x,y,h,c)=>{Fn(fl(h/4)+1,i=>{const Y=y-i*4;R(x,Y-4,1,4,i%2?c:cl(c,.2));if(i&&i*4<h-2){const w=3-(i*4/h)*1.5;L(x-w,Y-w,x,Y,c);L(x+w,Y-w,x,Y,c)}});R(x,y-h-2,1,2,Jd)}; // cola de caballo
const mata=(x,y,r,c,s=0)=>{Fn(3,k=>Fn(5,i=>EQ(x-r+i*r*.42+k*2-r*.3,y-r*(.7+.5*sin(PI*(i+.5)/5))-hs(i,s)*r*.2+k*r*.18,r*.8-k*2,[os(c,.3),c,cl(c,.2)][k])));R(x-r*1.1,y-r*.3,r*2.3,r*.3,os(c,.3))};
/* cuello largo, k = alto de la cruz; m = cabeza: 0 pasta, 1 mira, 2 alto. Mira a la izquierda */
const sauro=(x,y,k,c,m=0,o={})=>{const a=os(c,.24),b=cl(c,.26),pz=o.pz||cl(c,.4),pi=(v,u,X,Y)=>v<-.5?pz:v>.5?b:v>-.15?((X*5+Y*11)%23===0&&k>24?a:c):a,Y=v=>y-k*v,X=v=>x+k*v;
 for(const [p,q] of [[-.42,.04],[.5,.06]]){R(X(p),Y(.6),k*.17,k*.6,os(c,.38))}
 const cu=[[[-1.0,.72,.13],[-1.4,.55,.09],[-1.72,.24,.07]],[[-1.0,1.05,.13],[-1.35,1.32,.09],[-1.62,1.55,.07]],[[-.86,1.2,.13],[-1.05,1.75,.09],[-1.16,2.2,.07]]][m];
 tubo([[2.1,.3+(o.co||0),.02],[1.5,.42,.06],[1.0,.62,.16],[.5,.72,.3],[0,.74,.36],[-.42,.78,.3],[-.72,.86,.19],...cu].map(([p,q,r])=>[X(p),Y(q),k*r]),pi);
 const [hx,hy]=cu[2];EB(X(hx)-k*.2,Y(hy)-k*.09,k*.27,k*.16,c);EB(X(hx)-k*.2,Y(hy)-k*.09,k*.2,k*.07,b);if(k>14)R(X(hx)-k*.03,Y(hy)-k*.03,max(1,k*.04),max(1,k*.04),INK);
 for(const p of [-.55,.3]){const w=k*.2;pg(c,X(p),Y(.7),X(p)+w*1.2,Y(.7),X(p)+w,y,X(p),y);R(X(p)+w*.7,Y(.55),w*.3,k*.55,a);if(k>18)R(X(p),y-1,w,1,CR)}};
// marca invisible que el perseguidor respeta: ahí no empieza un ataque (sobre el vapor y en el puente, donde el rex no sube)
const paz=x=>({x,pl:[],f:()=>draw(3,3,()=>{})});
const PV=900,PA=720,PL=640;
// meseta de paredes a pico con selva arriba y, a veces, un salto de agua
const mesa=(x,y,w,h,q,d,s,agua)=>{const c=(a,e=d)=>tn(q,a,e);Fn(w,i=>{const u=i/w,t=y-h+hs(fl(i/7),s)*h*.09+(u<.08||u>.92?h*.12:0),X=x+i,k=hs(fl(i/4),s+1);R(X,t,1,y-t,c(k>.66?'#a48a70':k>.3?'#8c7460':'#705c54'));if(k<.12)R(X,t+4,1,(y-t)*.8,c('#54484c'));if(u>.7)R(X,t,1,y-t,c('#54484c',d)+'70')});
 for(let j=.3;j<.95;j+=.22)Fn(w,i=>{if(hs(fl(i/9),j*50+s)>.4)R(x+i,y-h*(1-j)+hs(fl(i/6),s)*3,1,2,c('#5c5050'))});
 Fn(fl(w/5),i=>{const X=x+i*5,r=4+hs(i,s+2)*4;EB(X-2,y-h-r+3+hs(fl(i*5/7),s)*h*.09,r+4,r+3,c(V1));EB(X-2,y-h-r+3+hs(fl(i*5/7),s)*h*.09,r+2,r,c(i%3?V2:V3))});
 if(agua){const X=x+w*agua;Fn(7,i=>R(X+i-3,y-h+4+abs(i-3)*.6,1,h-4,c(i%2?NU:'#c8ecec',d*.45)));Fx(4,h,5,j=>R(X-2+hs(j,s)*4,y-h+j,2,3,c('#a8d8dc',d*.5)));EB(X-13,y-9,27,12,q.n[0]+'70');EB(X-8,y-13,18,12,q.n[0]+'60')}};
const lomas=(x0,x1,y,h,q,d,s,c)=>{for(let x=x0;x<x1;x++){const v=y-h*(.5+.3*sin(x/PA*PI*6+s)+.2*sin(x/PA*PI*14+s*2));R(x,v,1,60,c)}};
// el volcán: cono de laderas hundidas, cráter mellado y coladas de lava que se encienden con la tarde
const volcan=(x,y,w,h,q)=>{const c=(a,e=q.vk+.06)=>tn(q,a,e),bo=w*.085;Fn(h,j=>{const v=j/h,k=bo+(w/2-bo)*v**1.75,Y=y-h+j;for(let i=-fl(k);i<k;i++){const r=i/k,n=hs(fl((i+k*3)/(3+v*7)),3),z=r+n*.5-.25;P(x+i,Y,c(z<-.45?'#a08474':z<.1?'#84695f':z<.5?'#69535a':'#50424e'))}});
 Fn(26,i=>{const v=.1+hs(i,8)*.85,k=bo+(w/2-bo)*v**1.75,X=x+(hs(i,9)*1.8-.9)*k;R(X,y-h+h*v,1+hs(i,3)*2,3+v*9,c('#4a3c48'))});
 pg(c('#4a3444'),x-bo,y-h,x-bo*.6,y-h+3,x-bo*.1,y-h+1,x+bo*.4,y-h+4,x+bo,y-h,x+bo*.8,y-h+6,x-bo*.8,y-h+6);const l=(a,...p)=>{const e=p.map((v,i)=>i%2?y-h+v*h:x+v*w);tl(mix(c('#6a4a4c'),'#d84428',q.la),a+2,...e);tl(mix(c('#8a5a50'),'#ffb050',q.la),a,...e)};
 l(1,-.01,.03,-.03,.16,.01,.28,-.02,.42,.03,.55);l(1,.04,.05,.07,.2,.06,.3,.11,.46,.13,.66);l(1,-.02,.3,-.08,.44,-.09,.6);EB(x-bo*.8,y-h-1,bo*1.6,4,mix(c('#7a4a48'),'#ffd070',q.la));
 Fn(fl(w/4),i=>{const X=x-w/2+i*4,e=6+hs(i,4)*9;EB(X-3,y-e*.6,10,e,c(hs(i,5)>.5?V1:'#3c6c50',q.vk+.02))})};
let va=0,uu=-1e9,tt=0;
DIN.lejos=(F,u,av)=>{
 memo('rx',()=>DIN.rex.hornea()||1); // el rex, horneado de entrada
 const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t; // que la luz no salte
 const alto=H>W,id=W+'x'+H,k=clamp((va-.08)/.26,0,1)+clamp((va-.48)/.14,0,1)+clamp((va-.68)/.18,0,1),a=min(2,fl(k)),e=k-a,qi=rd(k),hz=rd(F-(alto?66:44));
 const capa=(n,f)=>LUZ.map((q,i)=>memo('l'+n+i+id,()=>f(q,i))),pone=(c,Q,off,y,x2)=>{const x0=-((rd(off)%Q+Q)%Q);for(const [cv,o] of [[c[a],x2?min(1,2-2*e):1],[c[a+1],x2?min(1,2*e):e]]){if(!cv||o<=0)continue;al(o);for(let x=x0;x<W;x+=Q)D(cv,x,y)}al(1)};
 pone(capa('ci',q=>draw(W,hz+30,()=>GRAD(0,0,W,hz+30,q.ci,q.ci.length*5))),W,0,0);
 const vh=alto?150:82,vw=alto?250:230,UP=vh+90,cx=rd(W*.66+(alto?70:60)),sx=rd(W*(alto?.3:.36)),sy=rd(24+(hz-24)*(LUZ[a].sy+(LUZ[a+1].sy-LUZ[a].sy)*e));
 pone(capa('so',q=>draw(130,130,()=>{for(const [r,c] of [[64,'14'],[46,'1c'],[31,'2c'],[20,'50']])EQ(65-r,65-r,r*2,q.so+c);EQ(51,51,28,q.so)})),1e5,65-sx,sy-65,1);
 pone(capa('ni',q=>draw(560,hz,()=>{const n=max(5,rd(hz/19));Fn(n,i=>{const x=(i*233+hs(i,2)*70)%560,y=22+(i+.3)/n*(hz-44),w=34+hs(i,3)*70;for(const d of [-560,0,560])nube(x+d,y,w,q.n,i);for(const d of [-560,0])Fn(3,j=>R((x+190+j*9)%560+d,y-9+j*3,44-j*13+hs(i,5)*30,1,mix(q.n[0],q.ci[2],.35)))})})),560,u*.02+t*2,0,1);
 // humo del volcán: bocanadas horneadas que suben y se corren con el viento
 const vx=cx-rd(u*.05)%PV,vy=hz-vh+6,hu=capa('hu',q=>[7,11,16,22].map(r=>draw(r*2+4,r*2,()=>{const c=[tn(q,'#6a5a68',.2),tn(q,'#94808a',.24),mix(tn(q,'#c0a8a4',.2),LA,q.la*.25)];Fn(3,i=>{EB(i*2,r*.3+i,r*1.5-i*4,r*1.4-i*4,c[i]);EB(r*.6+i,i,r*1.4-i*5,r*1.5-i*5,c[i])})})));
 if(vx>-90&&vx<W+90)for(let m=alto?14:9,i=m-1;i>=0;i--){const v=((i+t*.12)%m)/m,n=min(3,fl(v*4.4)),c=hu[qi][n];al((1-v)*.9);D(c,vx-c.width/2+v*v*(alto?70:90)+sin(i*2)*3,vy-c.height*.7-v*(alto?130:62))}al(1);
 pone(capa('vo',q=>draw(PV,UP+34,()=>{const b=UP;Fn(7,i=>{const w=60+hs(i,1)*60,x=PV*(i+.5)/7+hs(i,6)*30;for(const d of [-PV,0,PV])if(abs(x-cx)>90)mesa(rd(x+d-w/2),b+8,rd(w),rd((alto?84:44)*(.6+hs(i,7)*.6)),q,q.vk+.24,i,0)});for(const d of [0,-PV,PV])volcan(cx+d,b+4,vw,vh,q);lomas(0,PV,b+10,16,q,0,1,tn(q,'#4a7a5c',q.vk+.2));R(0,b+16,PV,20,tn(q,'#4a7a5c',q.vk+.2));Fn(4,i=>R(0,b+2+i*3,PV,12,q.ve+'30'))})),PV,u*.05,hz-UP);
 // el valle: mesetas con saltos, bosque de paraguas y la manada en el pastizal con niebla
 const UV=alto?150:92;
 pone(capa('va',q=>draw(PA,UV+50,()=>{const b=UV,v=q.vk;for(const [x,w,h,f] of [[20,84,.8,.62],[250,58,.55,0],[430,96,.92,.3],[596,50,.5,0]])mesa(x,b+6,w,rd(h*(alto?112:70)),q,v,x,f);
  for(let x=0;x<PA;x+=7){const h=12+hs(x,2)*(alto?26:18),X=x+hs(x,3)*5;arau(X,b+5+hs(x,4)*4,h,tn(q,hs(x,5)>.5?V1:'#3a7050',v*.8))}
  R(0,b+5,PA,60,tn(q,V3,v*.8));Fn(90,i=>R(hs(i,11)*PA,b+7+hs(i,12)*30,5+hs(i,13)*16,1,tn(q,i%3?V2:V4,v*.7)));Fn(5,i=>{for(const d of [0,-PA])R(d+i*150+hs(i,15)*60,b-2+i%3*3,90+hs(i,16)*60,3,q.ve+'78')});
  for(const [x,y,h,m,z] of [[180,16,15,2,'#7a90a0'],[214,20,11,0,'#8a9a98'],[362,17,14,1,'#a08468'],[396,22,8,1,'#b09474'],[560,18,16,2,'#7a90a0']])sauro(x,b+y,h,tn(q,z,v*.75),m);
  })),PA,u*.12,hz-UV);
 // cuellos largos que levantan la cabeza a mirar
 const sa=capa('sa',q=>[0,1,2].map(m=>draw(92,58,()=>sauro(42,56,21,tn(q,'#6c8a98',q.vk*.45),m,{pz:tn(q,'#d8d0a8',q.vk*.4)}))));
 for(const [x,s] of [[70,0],[330,2.4],[540,5]]){const X=((x-u*.19)%PL+PL)%PL-60;if(X<W+10)D(sa[qi][[0,0,1,2,2,1][fl(t*.6+s)%6]],X,hz+16-56)}
 // la laguna: orilla de juncos, reflejos, nenúfares y lomos que asoman. Llega hasta abajo de la pantalla: es lo que se ve en los vacíos
 pone(capa('la',q=>draw(PL,H-hz+20,()=>{const b=20,h=H-hz,v=q.vk*.3;for(let x=0;x<PL;x+=9)mata(x+hs(x,6)*5,b+2+hs(x,7)*4,5+hs(x,8)*5,tn(q,hs(x,9)>.5?V2:'#3c7450',v),x);
  R(0,b,PL,h,q.ag[1]);const bn=[[0,q.ag[0]],[7,mix(q.ag[0],q.ag[1],.5)],[16,q.ag[1]],[34,mix(q.ag[1],q.ag[2],.5)],[54,q.ag[2]],[90,mix(q.ag[2],q.ag[3],.5)],[130,q.ag[3]]];for(const [y,c] of bn)R(0,b+y,PL,h,c);for(const [y,c] of bn.slice(1))Fn(80,i=>R(hs(i,y+1)*PL,b+y-1-hs(i,y+2)*3,6+hs(i,y+3)*16,1,c));
  Fn(PL/4,i=>{const n=4+hs(i,30)*10;R(i*4,b,3,n,tn(q,V1,v+.1)+'50')});
  Fn(fl(h*1.3),i=>{const y=b+5+hs(i,31)*(h-6),w=4+(y-b)*.22+hs(i,32)*10;R(hs(i,33)*PL,y,w,y>b+50?2:1,i%4?q.ag[0]+(y>b+40?'50':'90'):q.ag[3]+'60')});
  Fn(26,i=>{const y=b+26+hs(i,34)*(h-30),x=hs(i,35)*(PL-30),w=8+(y-b)*.12;EB(x,y,w,w*.36,tn(q,V1,v));EB(x,y-1,w,w*.34,tn(q,V2,v));R(x+w*.2,y,w*.3,1,tn(q,V4,v));if(i%3===0){EB(x+w*.4,y-3,4,3,tn(q,'#f4c0b8',v));P(x+w*.4+1,y-3,NU)}});
  for(const x of [96,300,470,600]){Fn(9,i=>cola_(x+i*4+hs(i,x)*3,b+10+hs(i,x+1)*5,14+hs(i,x+2)*14,tn(q,i%2?V2:V3,v)));EB(x-3,b+9,44,5,tn(q,V1,v));EB(x-1,b+13,40,3,q.ag[0]+'70')}
  for(const [x,y] of [[210,44],[540,62]]){Fn(10,j=>{const m=22*rz(1-((9-j)/10)**2);R(x+22-m,y+j,m*2,1,tn(q,j<3?'#a0ac90':j<7?'#7a8a78':Ja,v))});for(let i=0;i<4;i++)pg(tn(q,Ja,v),x+9+i*7,y+2,x+12+i*7,y-3,x+15+i*7,y+2);R(x-5,y+10,54,1,q.ag[0]);R(x+4,y+12,36,1,tn(q,Ja,v)+'80');R(x+9,y+14,24,1,tn(q,Ja,v)+'60')}
 })),PL,u*.3,hz-20+18);
 // pterosaurios planeando, de ida y vuelta
 const pt=capa('pt',q=>[0,1,2].map(f=>draw(38,20,()=>{const c=tn(q,'#8a5048',q.vk*.35),b=tn(q,'#d8987c',q.vk*.35),e=[2,6,10][f],k=[6,10,17][f];pg(b,16,9,9,e,2,k,9,e+3,17,13);pg(c,18,9,27,e,37,k,28,e+4,20,14);EB(13,9,11,5,c);pg(c,5,15,12,10,16,13);pg(b,11,11,18,6,15,12)})));
 Fn(alto?4:3,i=>{const n=W+80,X=n-((t*(12+i*4)+i*170+u*.04)%n)-40,Y=(alto?[.24,.4,.56,.33][i]*hz:[40,20,62][i])+sin(t*.8+i*2)*5,f=sin(t*.9+i)>.2?1:[0,1,2,1][fl(t*6+i)%4];D(pt[qi][f],X,Y)});
};
/* ---------- los que viven y trabajan acá ---------- */
const PIE=['#e8b890','#b87a54','#7a5040','#f0c8a4'],ARE='#dcc088';
// guardaparque de 21 px (nene: k 15): sombrero de ala, chaleco arena y remera verde. o: d lado, p piel, c remera, br manos, sit, pe pelo, la largo, h sombrero (0 sin), z ojos cerrados
const gente=(x,y,o={})=>{const d=o.d||1,n=o.k||21,p=PIE[o.p||0],c=o.c||Jf,T=y-(o.sit?n-6:n),pe=o.pe||'#5a4048',cu=n-15,[A,B]=o.br||[[-5,14],[5,14]],pi=o.pa||'#6e6250',ch=o.ch||ARE;
 L(x-3,T+8,x+A[0],T+A[1],os(c),2);R(x+A[0],T+A[1],2,2,p);if(o.sit){R(x-3+(d<0?-3:0),T+n-8,9,3,pi);R(x+(d>0?4:-6),T+n-8,2,6,os(pi))}else{R(x-3,T+n-6,2,6,pi);R(x+1,T+n-6,2,6,os(pi,.2));R(x-3-(d<0?1:0),T+n-1,3,1,MO);R(x+1-(d<0?1:0),T+n-1,3,1,MO)}
 R(x-4,T+7,8,cu+2,ch);R(x-1,T+7,2,cu+1,c);R(x+3,T+7,1,cu+2,os(ch));R(x-3,T+9,2,1,os(ch,.35));EQ(x-4,T,8,p);R(x-4,T,8,2,pe);R(d>0?x-4:x+2,T,2,o.la?9:4,pe);if(o.z){R(x+(d>0?0:-4),T+4,2,1,INK);R(x+(d>0?3:-1),T+4,1,1,INK)}else{P(x+(d>0?1:-2),T+4,INK);P(x+(d>0?3:-4),T+4,INK)}
 if(o.h!==0){const h=o.h||'#c89c60';EB(x-4,T-4,8,6,h);R(x-7,T,14,2,h);R(x-7,T,14,1,cl(h,.35));R(x-4,T-1,8,1,Jf)}L(x+2,T+8,x+B[0],T+B[1],cl(c,.12),2);R(x+B[0],T+B[1],2,2,p)};
const GT=['#e09a58','#6a6e8c','#f4ead8','#b0b0c0','#8c6a5a'];
// michi de frente: sentado 16, parado 19
const michi=(x,y,o={})=>{const c=GT[o.c||0],l=cl(c,.5),s=os(c,.3),T=y-(o.pie?19:16);tl(s,2,x+4,y-2,x+8,y-3,x+9,y-9);if(o.pie){R(x-4,y-5,3,5,c);R(x+1,y-5,3,5,c);R(x-4,T+9,8,8,o.m||ARE)}else{EB(x-5,y-9,11,9,o.m||c);if(!o.m)EB(x-2,y-8,5,6,l)}
 pg(c,x-6,T+5,x-6,T-3,x-1,T+1);pg(c,x+1,T+1,x+6,T-3,x+6,T+5);P(x-5,T,'#e8a0a0');P(x+4,T,'#e8a0a0');EB(x-6,T,12,10,c);R(x-1,T,2,2,s);EB(x-3,T+5,6,4,l);if(o.z){R(x-4,T+4,2,1,INK);R(x+2,T+4,2,1,INK)}else{R(x-4,T+3,1,2,INK);R(x+3,T+3,1,2,INK)}R(x-1,T+5,2,1,'#c8646a');
 for(const [i,q] of (o.br||[]).entries()){tl(o.m||ARE,2,x+(i?3:-3),T+11,x+q[0],T+q[1]);R(x+q[0]-1,T+q[1]-1,2,2,c)}};
// anquilosaurio: caparazón con púas, 14 a 18 px de lomo; agua: solo lo que asoma
const anki=(x,y,k,c,o={})=>{const a=os(c,.28),b=cl(c,.3),h=k*.78;if(!o.agua){for(const p of [-.6,-.2,.35,.7])R(x+p*k-1,y-k*.35,k*.2,k*.35,p===-.2||p===.7?a:os(c,.15));tl(a,max(2,k*.14),x+k*.9,y-k*.45,x+k*1.35,y-k*.3,x+k*1.6,y-k*.5);EB(x+k*1.5,y-k*.72,k*.36,k*.36,b)}
 Fn(fl(h),j=>{const v=j/h,m=k*(o.agua?.95:1)*rz(max(0,1-(1-v*(o.agua?1:.86))**2));R(x-m,y-(o.agua?h:k*1.02)+j,m*2,1,v<.24?b:v<.7?c:a)});const y0=y-(o.agua?h:k*1.02);for(let r=0;r<2;r++)Fn(5,i=>{const X=x-k*.62+i*k*.3+r*k*.12,Y=y0+k*(.2+.09*abs(i-2)+r*.26);pg(CR,X-k*.08,Y+k*.12,X+k*.02,Y-k*.12,X+k*.12,Y+k*.12)});
 const hx=x-k*1.05,hy=y-k*(o.agua?.28:.56);EB(hx-k*.36,hy-k*.24,k*.66,k*.5,cl(c,.15));R(hx-k*.36,hy+k*.06,k*.3,k*.14,b);pg(CR,hx+k*.06,hy-k*.2,hx+k*.3,hy-k*.38,hx+k*.26,hy-k*.06);if(o.z)R(hx-k*.16,hy-k*.03,2,1,INK);else R(hx-k*.14,hy-k*.08,1,2,INK)};
const piedra=(x,y,w,h,c=RO)=>{EB(x-w/2,y-h,w,h*1.7,os(c,.25));EB(x-w/2,y-h,w*.92,h*1.3,c);EB(x-w/2+w*.12,y-h+1,w*.5,h*.4,cl(c,.28));};
const tinte=(id,w)=>{const e=DIN.esc[id],c=memo('tn'+id,()=>{let up=150;Fx(0,w,4,x=>{up=max(up,150+rd(perfilE(e,x)))});const p=draw(w,190,()=>e.piso(w,190)),v=draw(w+48,up+210,()=>{g.translate(24,up);e.fondo(w);for(const q of e.piezas||[]){const k=q.f();D(k,q.x,1-k.height-perfilE(e,q.x+20))}Fx(0,w,2,x=>g.drawImage(p,x,0,2,190,x,-rd(perfilE(e,x+.5)),2,190));encima(()=>R(-24,-up,w+48,up+210,'#d8503c'))});v.up=up;return v}),k=clamp((va-.55)/.35,0,1)*.24;DIN.luz=k;
 if(k>.01){al(k);g.drawImage(c,-24,-c.up);al(1)}}; // el rojo de la tarde también cae sobre las escenas
DIN.tinte=tinte;


/* ---------- géiseres: las terrazas tibias son el baño del valle; un guardaparque anota cada chorro ---------- */
const SI='#f0e4cc',SO_='#dcbc94',SN='#d88c4c',SA=J5,TU='#58c0c4',TC='#a8ecdc',TV='#2f8ca0';
const pileta=(x,y,w,h,s)=>{ // una terraza de labio festoneado: chorrea y se apaga hacia abajo y a la derecha
 Fn(w+6,i=>{const u=i/(w+5)*2-1,X=x-w/2-3+i,ar=rz(max(0,1-u*u)),fe=abs(sin(i*.42+s))*2.4,y0=y+ar*4,n=(h-4)*(.8+.2*ar)+fe,k=hs(fl(i/2),s);for(let j=0;j<n;j++){const v=j/n;let c=j<3?J8:k<.2&&v>.1?SN:k<.36&&v<.9?SA:k>.86?TC:v<.45?SI:v<.75?'#e4c8a0':'#c8a078';if(j>2)c=mix(c,'#8a6068',max(0,u*.34)+v*.14);P(X,y0+j,c)}});
 EB(x-w/2-3,y-4,w+6,9,J8);EB(x-w/2-1,y-3,w+2,7,TV);EB(x-w/2,y-2,w,5,TU);EB(x-w/2+4,y-1,w*.6,2,TC)};
DIN.esc.geiseres={w:490,perfil:[[84,14,30,4]],sopla:[[386,48,64]],
fondo(w){const F=14;
 // ladera mineral al fondo, con arbolitos secos y humitos
 Fn(w,i=>{const h=34+22*sin(i/60+.6)+9*sin(i/23)+3*hs(fl(i/4),2)-(i<40?(40-i)*.7:0)-(i>450?(i-450)*.6:0);R(i,-F-h,1,h+F+4,'#cdb48c');R(i,-F-h,1,3,'#e8d8b0');if(hs(fl(i/3),4)>.6)R(i,-F-h+8,1,h*.7,'#c0a47c')});
 Fn(46,i=>R(hs(i,20)*w,-F-hs(i,21)*40,5+hs(i,22)*12,1,i%2?'#e4d0a4':'#b4966c'));
 for(const [x,h] of [[16,40],[40,52],[318,50],[464,44]]){const y=-F-26;tl('#a89880',2,x,y,x+2,y-h*.6,x,y-h);for(const [v,d] of [[.35,-8],[.55,9],[.75,-6],[.85,5]])tl('#b8a890',1,x+1,y-h*v,x+d,y-h*v-6,x+d*1.2,y-h*v-11)}
 // las terrazas, de arriba a abajo
 pg('#c8a47c',122,-F,134,-44,160,-70,200,-92,250,-96,276,-60,292,-F);pileta(238,-90,40,26,1);pileta(200,-78,46,26,2);pileta(256,-68,50,28,3);pileta(168,-62,50,28,4);pileta(222,-59,60,30,5);pileta(144,-44,42,32,6);pileta(262,-42,50,30,8);pileta(200,-39,76,27,7);
 // el cono de donde sale el chorro grande
 pg(SO_,227,-92,232,-105,243,-105,248,-92);pg(SI,227,-92,232,-105,237,-105,235,-92);R(232,-106,11,2,Jg);for(const x of [230,240])R(x,-100,1,7,SN);
 // bañistas: anquilosaurios con una hoja en la cabeza, un michi con el agua al cuello
 anki(224,-38,16,'#7a9050',{agua:1,z:1});EB(200,-50,9,4,V2);R(202,-50,5,1,V4);anki(270,-41,10,'#b07850',{agua:1});anki(176,-61,11,'#6a9088',{agua:1,z:1});
 michi(141,-34,{c:2,z:1,m:TU});EB(132,-43,18,8,TU);R(134,-42,12,1,TC);R(137,-52,8,3,J0);R(138,-53,6,1,'#ffa088');michi(196,-68,{c:0,z:1,m:TU});EB(187,-77,18,7,TU);R(189,-76,12,1,TC);
 encima(()=>R(-24,-170,w+48,200,'#f4e8c820'));
 // al pie: baranda de sogas, toallas y chinelas
 Fx(130,282,19,x=>{R(x,-F-11,2,11,MO);R(x,-F-12,2,1,cl(MA));if(x<270)tl('#c8a870',1,x+1,-F-9,x+10,-F-6,x+20,-F-9)});for(const [x,c] of [[153,J0],[172,J1],[229,J5]]){R(x,-F-8,9,11,c);R(x,-F-8,9,2,cl(c,.4));R(x,-F+0,9,1,os(c));R(x+3,-F-6,1,8,cl(c,.5))}
 for(const [x,c] of [[158,V2],[163,V2],[196,J0],[201,J0],[206,J1],[211,J1]]){R(x,-F-2,4,2,c);P(x+1,-F-3,os(c))}
 // entrada: puesto de medición. Reloj, planilla y paraguas por las dudas
 piedra(6,2,30,22,'#b8a488');piedra(22,2,18,11,'#a89478');mata(0,-14,8,V2,3);
 {const s=T3('PRÓXIMO','NEXT','PRÓXIMO');R(28,-64,3,64,MO);R(74,-64,3,64,MO);R(28,-64,1,64,MA);R(74,-64,1,64,MA);R(22,-72,60,36,os(MA));R(22,-72,60,1,cl(MA,.5));R(24,-70,56,32,'#3c5c54');txt(s,52,-67,CR,1,.5);EQ(29,-58,18,CR);EQ(31,-56,14,NU);R(37,-55,2,7,INK);R(38,-50,5,2,LA);Fn(3,i=>{R(53,-57+i*6,20-i*5,2,[TC,SA,'#f0a07c'][i]);R(74-i*4,-58+i*6,3,3,CR)})}
 pg('#d8c49c',18,-73,52,-84,86,-73);pg('#c0a478',52,-84,86,-73,52,-73);R(18,-73,68,2,'#a8885c');Fx(24,84,8,x=>L(x,-74,52+(x-52)*.2,-82,'#b89c70'));
 gente(56,0,{d:1,p:1,br:[[6,12],[9,10]],la:1});R(62,-12,8,10,'#8a5a3c');R(63,-11,6,8,CR);for(const y of [-10,-8,-6])R(64,y,4,1,'#8a7a8a');
 // la que cocina con el vapor: pava y canasta de choclos
 gente(366,-F,{d:-1,p:3,br:[[-9,9],[-6,14]],pe:'#a8603c'});R(343,-F-6,16,6,SO_);R(342,-F-7,18,2,SI);EB(344,-F-15,11,9,'#4a7a90');R(346,-F-16,7,2,'#305868');tl('#4a7a90',2,344,-F-9,340,-F-13);tl('#305868',1,345,-F-15,349,-F-20,354,-F-15);
 // la boca que sopla: anillo mineral y mangas de viento para ver cuánto levanta
 for(const x of [380,438]){R(x,-F-66,2,66,MO);R(x,-F-66,1,66,MA);Fn(4,i=>R(x-1,-F-16-i*15,4,3,i%2?CR:LA));R(x-1,-F-68,4,3,cl(MA,.4))}
 // salida: el cono viejo, dormido, con nido
 g.save();g.translate(60,0);pg('#d8bc94',384,-F,392,-40,398,-62,404,-74,418,-74,423,-56,430,-34,430,-F);pg('#f0dcb8',384,-F,392,-40,398,-62,404,-74,409,-74,404,-46,400,-F);Fn(16,i=>{const y=-F-4-i*3.6;R(393+i*.6+hs(i,3)*18,y,5+hs(i,4)*8,1,i%3?SN:'#b89468')});R(403,-76,16,3,Jg);EB(402,-81,18,8,'#a8784c');for(const x of [404,409,414])EB(x,-84,5,7,x===409?'#d8ecd8':CR);cola_(388,-F,14,V2);cola_(394,-F,20,V3);mata(424,-F+2,7,V2,8);g.restore()},
piso(w,h){ // corteza mineral en capas y, abajo, la cañería del géiser: cámaras de agua hirviendo sobre la brasa
 R(0,0,w,h,'#b88c64');const cs=[SI,'#e8c890',SN,'#f0dcb4','#c88454','#b07858','#8c5c50','#744a48',J4];let y=3;cs.forEach((c,k)=>{const n=[6,6,4,7,8,14,22,30,120][k];Fn(w,i=>{const v=rd(2*sin(i/19+k)+1.4*sin(i/7+k*2));R(i,y+v,1,n+6,c)});y+=n});
 R(0,0,w,1,NU);R(0,1,w,2,CREAM);R(0,3,w,1,SO_);Fn(70,i=>R(hs(i,40)*w,6+hs(i,41)*60,4+hs(i,42)*10,1,i%2?'#fff0cc50':'#5c3c4240'));Fx(4,w,13,x=>R(x+hs(x,5)*7,3,1,3+hs(x,6)*4,SO_));
 const ca=[[70,58,34,13],[196,70,52,17],[410,48,44,15]];for(const [x,y,a] of ca)tl(J4,7,x,y,x-6,y+30,x+4,y+52,x,h);tl(J4,6,196,66,226,40,216,22,222,8);tl(J4,6,70,56,120,46,150,66,196,70,300,68,410,50);tl(TV,3,70,56,120,46,150,66,196,70,300,68,410,50);
 for(const [x,y,a] of ca)tl(TV,3,x,y,x-6,y+30,x+4,y+52,x,h);tl(TV,2,196,66,226,40,216,22,222,8);pg(J4,398,50,404,4,416,4,422,50);pg(TV,402,48,406,4,414,4,418,48);
 for(const [x,y,a,b] of ca){EB(x-a/2-3,y-b/2-3,a+6,b+6,J4);EB(x-a/2,y-b/2,a,b,TV);EB(x-a/2+2,y-b/2+4,a-4,b-6,TU);R(x-a*.3,y-b/2+5,a*.6,1,TC);Fn(6,i=>{const X=x-a*.35+hs(i,x)*a*.7,Y=y-3+hs(i,x+1)*b*.4;R(X,Y,2,2,'#e0fff4')})}
 R(386,0,48,5,Jg);R(388,1,44,4,'#3c2c38');Fx(390,430,8,x=>{R(x,0,4,1,LA);R(x+1,1,2,4,'#7a5a50')});for(const x of [384,432])R(x,0,4,6,'#fff8e8');
 Fn(w,i=>{const v=h-14+5*sin(i/16)+3*sin(i/6);if(h<160)return;R(i,150+v*0+5*sin(i/16),1,60,'#8c3c3c')})},
vivo(w,t){const F=14;tinte('geiseres',w);
 // chorro grande: crece, aguanta y baja, siempre con el mismo ritmo
 const c=t%5,k=c<.35?0:c<.6?1:c<3.2?2+fl(t*6)%2:c<3.5?1:0;if(k)DM('ch'+k,()=>draw(84,64,()=>{const n=k>1?46:22,b=[];Fn(n,j=>{const u=j/n,m=2+u*4+hs(j,k);R(30-m+u*u*5,64-j,m*2,1,j%3?'#f4fffc':'#c4e8e8');R(30+m*.2+u*u*5,64-j,m*.8,1,'#a4d0d8')});Fn(k>1?11:4,i=>b.push([30+(i%4-1)*(k>1?9:5)+fl(i/4)*9+hs(i,k)*4,64-n+hs(i,k+3)*8-fl(i/4)*5+(i%4===3?5:0),k>1?7+hs(i,2)*5:5]));for(const [d,q] of [[2,'#a8ccd4'],[0,'#dcf0f0'],[-2,NU]])for(const [x,y,r] of b)EQ(x-r+d,y-r+d,r*2-(d<0?4:0),q);Fn(k>1?14:5,i=>R(14+hs(i,k+5)*44,64-n+10+hs(i,k+6)*n*.7,1,3,'#dcfcf8'))}),208,-169);
 Fn(3,i=>{const u=(t*.32+i/3)%1;al((1-u)*.4);DM('va',()=>draw(16,12,()=>{EB(0,3,12,9,J8);EB(4,0,12,10,NU)}),[142,256,292][i]+sin(u*5+i)*3,[-60,-84,-52][i]-u*24)});al(1);
 // la columna que levanta: vapor en tiras y gotas que suben
 const f=fl(t*12)%4;DM('so'+f,()=>draw(56,84,()=>{Fn(76,j=>{const u=j/76,m=20-u*3+sin(j*.35+f*1.57)*2;R(28-m,83-j,m*2,1,(j<56?'#e8fcf4':'#f8fffc')+['58','4c','3c','26','14'][min(4,fl(u*5))])});Fn(9,i=>{const X=9+i*4.6,o=(f*5+hs(i,3)*20)%20;for(let j=o;j<66;j+=20){R(X,78-j,2,10,'#ffffffb8');R(X,75-j,2,2,NU)}});Fn(8,i=>{const Y=82-((hs(i,6)*70+f*4.5)%70);R(10+hs(i,7)*36,Y,3,3,TC);P(11+hs(i,7)*36,Y,NU)});Fn(3,i=>{const y=74-((i*22+f*5.5)%66),m=NU+(y<24?'70':'e0');Fn(8,j=>{R(28-j,y+j*.8,2,3,m);R(27+j,y+j*.8,2,3,m)})});Fn(5,i=>EQ(8+i*8,2+((i+f)%2)*2+abs(i-2)*3,10,'#ffffff70'))}),382,-F-82)},
piezas:[{x:284,pl:[[0,52,29],[20,52,51]],f:()=>S(54,51,()=>{ // hongo de sínter
 const pie=(a,b,y,h)=>{Fn(h,j=>{const v=j/h,m=(b-a)*(.36+.14*abs(v*2-1)**2),x=(a+b)/2;R(x-m,y+j,m*2,1,'#e89850');R(x-m,y+j,m*.7,1,'#ffd890');R(x+m*.4,y+j,m*.6,1,'#b8603c');if(j%4===2)R(x-m*.8,y+j,m*1.5,1,'#f8b868')})};pie(4,50,28,23);R(6,47,42,4,'#b8603c');R(8,47,36,2,'#e89850');pie(24,50,5,18);
 for(const [x,y,n] of [[0,23,53],[20,1,33]]){R(x+1,y,n-2,6,'#40b4bc');R(x+1,y+3,n-2,3,'#1f7f94');R(x,y-1,n,3,'#8ce8dc');R(x,y-1,n,1,CREAM);for(let i=2;i<n-2;i+=5)R(x+i,y+5,2,1+(i%3),'#8ce8dc')}R(9,15,5,8,J0);R(8,14,7,2,'#ffa088');R(10,17,3,1,CR)})},paz(390),paz(431)],
obst:[
 {b:'st',x:60,hb:[18,11],f:()=>S(22,13,()=>{EB(0,4,22,14,'#c84a2c');EB(1,4,20,8,'#e8743c');EB(3,5,16,5,'#ffb04c');EQ(6,0,8,'#ff8a40');EQ(7,1,4,'#ffe0a0');EB(14,3,5,4,'#ffd070');R(1,11,20,2,'#a83828')})}, // olla de barro que hierve
 {b:'wk',n:2,v:24,hb:[18,12],x:240,f:i=>S(30,17,()=>{const c='#3c9ac8',a='#24649c',y=17;for(const [p,q] of [[7,0],[11,1],[17,0],[21,1]])R(p+((i+q)%2?1:-1),y-5,3,5-(i+q)%2,q?a:c);tl(a,3,23,9,27,10,28,7);EQ(25,3,5,'#ffd850');EB(5,2,20,12,c);EB(6,2,16,5,'#8cdcf0');R(8,11,14,2,a);for(const x of [8,12,16,20])pg('#ffe880',x-1,5,x+1,0,x+3,5);for(const x of [10,15,19])R(x,7,2,2,'#ffe880');EB(0,5,9,8,c);R(0,9,4,2,'#8cdcf0');pg('#ffe880',5,6,8,2,8,8);R(2,7,2,2,INK);P(2,7,NU);P(4,10,'#f08080')})}, // cría de anquilosaurio
 {b:'pp',n:3,per:2.6,duty:.4,hbA:[13,18],hbI:[0,0],x:360,f:i=>S(18,20,()=>{if(i===2){Fn(16,j=>{const m=2+(j>10?j-9:0)*.8;R(9-m,17-j,m*2,1,j%3?Je:'#c8f8ff')});EB(1,0,8,7,'#e8ffff');EB(9,0,8,7,'#a0ecff');EB(5,-1,8,6,NU)}else if(i===1){EB(4,10,10,8,'#c8f8ff');R(8,6,2,3,Je);R(4,8,2,2,Je);R(13,7,2,2,Je)}pg('#e8743c',1,20,5,15,13,15,17,20);R(5,15,8,2,'#7a2c30');R(3,18,12,1,'#ffb04c')})}
]};

/* ---------- cascada: el sendero sube y pasa por la galería de atrás del salto. Se ve la selva a través del agua; la cortina va por delante del gato (DIN.frente) ---------- */
const RM='#5c7470',RN='#46605f',RP='#344a50',RL_='#86a08c',MU='#5a9a54';
// roca partida en facetas: cada una con luz arriba a la izquierda y junta oscura
const risco=(x0,x1,f,g0,c=RM,s=0,cx=17,cy=11)=>{const pt=(i,j)=>[(i+hs(i,j+s)*.9)*cx,(j+hs(i+50,j+s)*.9)*cy];for(let x=x0;x<x1;x++){const a=rd(f(x)),b=rd(g0(x)),I=fl(x/cx);for(let y=a;y<b;y++){const J=fl(y/cy);let d1=1e9,d2=1e9,q=0,ux=0,uy=0;for(let i=I-1;i<=I+1;i++)for(let j=J-1;j<=J+1;j++){const [px,py]=pt(i,j),d=((x-px)/cx)**2+((y-py)/cy)**2;if(d<d1){d2=d1;d1=d;q=hs(i,j+s+9);ux=(x-px)/cx;uy=(y-py)/cy}else if(d<d2)d2=d}
 const e=rz(d2)-rz(d1),l=-ux*.5-uy;P(x,y,e<.07?os(c,.4):mix(l>.28?cl(c,.24):l>-.2?c:os(c,.18),q>.5?'#8a9a7c':'#3c5058',abs(q-.5)*.34))}}};
const helechito=(x,y,r,c=V2)=>helecho(x,y,0,c,r,0);
DIN.esc.cascada={w:440,perfil:[[92,36,64,4],[290,-36,64,4]],
fondo(w){const e=this,pf=x=>-perfilE(e,clamp(x,0,w)),F=36;
 // el acantilado: techo de selva, y abajo el hueco de la galería
 const te=x=>x>154&&x<298?-F-104:-158-7*sin(x/21)-5*hs(fl(x/9),7)+(x<76?(76-x)**1.75*.2:0)+(x>366?(x-366)**1.75*.18:0),bo=x=>{const u=clamp((x-122)/206,0,1);return x<122||x>328?pf(x)+4:-F-6-57*rz(min(1,u*7,(1-u)*7))-11*rz(sin(PI*u))+3*hs(fl(x/6),9)};
 Fx(30,414,1,x=>P(x,te(x),RP));risco(30,414,te,x=>pf(x)+4);
 // fondo de la galería, en penumbra azul, con vetas y pinturas
 Fx(122,328,1,x=>{const y=bo(x);R(x,y,1,-F-y+3,hs(fl(x/5),3)>.5?'#2c4450':'#30495280'.slice(0,7));R(x,y,1,4,'#1c2e3c')});Fn(60,i=>{const x=126+hs(i,60)*196,y=-F-4-hs(i,61)*62;if(y>bo(x)+6)R(x,y,5+hs(i,62)*9,1,i%2?'#3c5c64':'#22363f')});
 {const o='#d88a50',n='#f0c880',y=-F-46;const gat=(x,y)=>{R(x,y,9,4,o);R(x+8,y-4,5,5,o);P(x+8,y-5,o);P(x+12,y-5,o);for(const i of [0,3,6,8])R(x+i,y+4,1,3,o);L(x,y,x-4,y-4,o)};gat(150,y+4);gat(168,y+8);gat(184,y+2);
  tl(o,3,212,y-2,226,y-6,238,y-8,246,y-15);R(244,y-19,12,6,o);R(252,y-15,5,1,'#2c4450');tl(o,2,228,y-4,226,y+6);tl(o,2,236,y-5,239,y+6);R(249,y-17,1,1,'#2c4450');for(const [x,Y] of [[200,y-20],[270,y-14]]){EQ(x,Y,7,n);for(let i=0;i<8;i++)P(x+3+cos(i*.8)*6,Y+3+sin(i*.8)*6,n)}for(const x of [142,276,284]){R(x,y+4,4,4,n);for(let i=0;i<4;i++)R(x+i*1.4-1,y+1,1,2,n)}
  // el pintor sigue trabajando
  tl(MA,2,292,-F,296,-F-26);tl(MA,2,304,-F,300,-F-26);for(let i=0;i<4;i++)R(293+i,-F-5-i*6,10-i*2,1,MA);michi(299,-F-22,{c:3,pie:1,br:[[-13,7],[5,13]]});L(286,-F-34,282,-F-37,MA);R(280,-F-39,3,3,o)}
 // estalactitas y musgo del labio
 Fx(126,326,9,x=>{const n=4+hs(x,8)*12,y=bo(x)-1;pg(RM,x-4,y,x+4,y,x+1,y+n,x,y+n);pg(RL_,x-4,y,x-1,y,x,y+n-2)});Fx(120,330,5,x=>{const y=bo(x);if(y>-F-44)return;EB(x-4,y-4,9,6,hs(x,2)>.5?MU:'#46804c');if(hs(x,3)>.6)R(x,y,1,6+hs(x,4)*8,MU)});
 // luz de afuera al final de la galería
 Fn(5,k=>Fn(34-k*6,i=>{for(const x of [124+i,325-i]){const y=bo(x)+5;R(x,y,1,max(0,-F-y),'#c8e8b812')}}));
 // arriba: el río llega entre helechos arborescentes y se tira
 Fx(34,410,6,x=>{if(x>150&&x<300)return;const y=te(x);mata(x,y+4,5+hs(x,5)*5,hs(x,6)>.5?V2:'#3c7850',x)});for(const [x,h] of [[60,16],[108,26],[322,24],[352,14],[384,20]])helecho(x,te(x)+2,h,x%4?V2:'#5c9a50',17,x);
 Fx(158,294,1,x=>{const y=te(x)-1,b=bo(x)+3;R(x,y,1,b-y,hs(x,1)>.5?'#a4dce4':hs(x,1)>.2?'#d4f4f4':'#78c0d0');if(hs(x,12)>.6)R(x,y+hs(x,13)*30,1,20,NU)});R(156,-F-107,140,5,'#e8fcfc');R(156,-F-103,140,2,'#a4dce4');Fn(9,i=>EB(158+i*15,-F-111+i%2*2,16,7,'#f4fffc'));for(const x of [154,226,298]){piedra(x,-F-94,26,24,RM);EB(x-10,-F-119,17,5,MU)}
 // hilos de agua a los costados, repisas con helechos
 for(const [x,y,n] of [[92,-92,70],[346,-96,64]]){Fn(4,i=>R(x+i,y+i,1,n+(i*5)%7,i%2?NU:'#a4dce4'));EB(x-6,y+n-2,16,6,'#e0f8f8')}for(const [x,y,r] of [[44,-34,11],[70,-60,12],[112,-70,11],[108,-104,10],[338,-62,12],[368,-52,12],[394,-28,11],[356,-104,10]]){EB(x-8,y-2,17,5,MU);helechito(x,y,r,x%3?V2:V3)}
 // un cuello largo toma agua del hilo; el cuerpo queda atrás de las matas
 tubo([[10,4,11],[14,-30,9.5],[24,-66,7.5],[44,-92,6],[66,-96,5]],(v,u,x,y)=>v<-.5?'#a8c0c0':v<.25?((x*5+y*11)%23===0?'#5c7c84':'#7c9ca0'):v<.6?'#5c7c84':'#d0d0b0');EB(62,-103,23,12,'#7c9ca0');EB(63,-103,18,6,'#a8c0c0');R(68,-95,16,1,'#4c666c');R(71,-100,3,3,INK);P(71,-100,NU);R(80,-101,2,1,'#4c666c');Fn(3,i=>R(84+i*3,-94+i*3,2,4,'#d4f4f4'));
 for(const [x,r,c] of [[-6,12,'#3c7850'],[14,13,V2],[32,9,V3]])mata(x,2,r,c,x);helechito(4,-8,14,V3);
 // subida: baranda de caña. Salida: el que presta toallas y dos crías que se sacuden
 Fx(84,164,13,x=>{const y=pf(x);R(x,y-13,2,14,MO);R(x,y-13,1,14,MA);if(x<156)L(x+1,y-12,x+14,pf(x+13)-12,'#c8a870')});
 gente(385,0,{d:-1,p:2,br:[[-8,9],[-6,15]],la:1});R(371,-13,8,9,J0);R(371,-13,8,2,'#ffa088');R(398,-17,28,3,MA);R(398,-17,28,1,cl(MA,.4));for(const x of [400,422])R(x,-14,2,14,MO);for(const [i,c] of [J1,J5,J0].entries())Fn(3,j=>{R(400+i*8,-20-j*3,7,3,mix(c,NU,j*.18));R(400+i*8,-18-j*3,7,1,os(c))});
 for(const [x,c] of [[350,Jd],[364,'#8a9a5c']]){EB(x-5,-9,11,8,c);R(x-4,-2,2,2,os(c));R(x+1,-2,2,2,os(c));EB(x-9,-14,8,7,cl(c,.2));P(x-7,-12,INK);tl(c,2,x+4,-5,x+9,-8);for(const [i,j] of [[-10,-17],[-1,-15],[5,-13],[10,-11]])R(x+i,j,2,1,'#c8f4f8')}
 mata(432,2,9,V2,4);piedra(440,2,24,13,RM);encima(()=>R(-24,-200,w+48,220,'#d8ecd01c'))},
piso(w,h){ // lajas mojadas; abajo, la olla del salto en corte, con su pez de siempre
 risco(0,w,()=>8,()=>h,'#48605f',3,22,13);Fn(26,i=>EB(hs(i,64)*w,10+hs(i,65)*(h-20),16,5,i%3?MU:'#46804c'));
 R(0,0,w,8,'#7c9488');for(let x=0;x<w;x+=21){R(x,3,1,5,RP);R(x+2,4,17,1,'#9cb4a0')}R(0,0,w,1,NU);R(0,1,w,2,'#dcecd0');R(0,3,w,1,'#a8c0ac');R(0,8,w,2,'#2c4048');Fx(5,w,17,x=>EB(x+hs(x,9)*6,6,9,4,hs(x,10)>.5?MU:V3));Fx(150,300,11,x=>{R(x,1,6,1,'#a4ecf4')});
 EB(140,44,170,h*.9,'#2c4048');EB(145,48,160,h*.9-8,'#2f7c90');EB(150,50,150,34,'#58b0b8');Fn(26,i=>{const y=56+hs(i,71)*(h-70),x=165+hs(i,72)*110;R(x,y,8+hs(i,73)*14,1,i%3?'#84d0d0':'#246478')});Fn(24,i=>{const x=180+hs(i,75)*86,y=50+hs(i,76)*30;R(x,y,2,2,'#d4f8f4')});
 {const x=196,y=96;EB(x,y,40,15,'#4c6cb0');EB(x+2,y+1,34,6,'#7c9cd4');pg('#4c6cb0',x+37,y+7,x+50,y-2,x+53,y+7,x+50,y+16);pg('#34508c',x+16,y+2,x+24,y-6,x+27,y+2);pg('#34508c',x+14,y+12,x+20,y+20,x+24,y+12);R(x+5,y+5,3,3,CR);P(x+6,y+6,INK);R(x+2,y+10,6,1,'#22386c');Fn(7,i=>P(x+12+i*4,y+5+i%2*4,'#c8dcf4'))}},
vivo(w,t){tinte('cascada',w);Fn(4,cort);const F=36;
 // agua que baja por arriba, brillitos y el guardaparque que se ducha cantando
 const f=fl(t*10)%4;DM('ca'+f,()=>draw(136,60,()=>Fn(44,i=>{const x=hs(i,80)*134,y=(hs(i,81)*60+f*15)%60;R(x,y,1+i%2,8,i%3?'#ffffffc0':'#7cc4d0c0')})),159,-F-104);
 DM('du'+(fl(t*3)%2),()=>draw(26,40,()=>{const b=fl(t*3)%2;gente(12,40,{h:J5,c:J1,ch:J1,p:0,z:1,br:[[-6,b?1:4],[6,b?4:1]]});Fn(6,i=>EQ(5+i*2.4,18+(i*3+b)%6,3,NU));EB(8,30,9,5,NU)}),100-15,-F+13-30);
 if(fl(t*2)%2)txt('♪',118,-74,'#fff4d0')},
piezas:[{x:196,pl:[[0,56,30]],f:()=>S(56,30,()=>{ // tronco con hongos
 R(2,3,52,24,'#a8643c');R(2,3,52,5,'#cc8850');R(2,21,52,6,J6);for(let i=0;i<9;i++)R(6+i*5,9+(i*5)%11,9,1,i%2?J6:'#cc8850');EB(-1,3,13,25,J6);EB(0,4,11,23,'#f0c480');EB(2,8,7,15,'#cc8850');EB(4,12,3,7,'#f0c480');for(const x of [22,36,46]){EB(x-3,14,9,5,'#ff7a5c');R(x-1,13,4,1,'#ffd0a0');R(x,18,2,3,CR)}R(12,2,42,3,'#64c058');R(12,1,43,2,'#a4e47c');R(0,1,56,2,'#a4e47c');R(0,0,56,1,CREAM);for(let x=14;x<54;x+=6)R(x,4,2,2+x%3,'#64c058');R(4,26,8,4,J6);R(40,26,9,4,J6)})}],
obst:[
 {b:'cae',x:176,alto:58,bits:['#8ce4f0','#e0fcff','#4c9cc4'],f:()=>S(11,17,()=>{pg('#4cb4dc',0,0,11,0,8,8,6,17,5,17,2,8);pg('#b8f4ff',1,0,5,0,5,14,3,8);R(0,0,11,2,NU);R(8,3,1,4,'#2474a8')}),resto:()=>S(14,10,()=>{pg('#4cb4dc',0,10,2,3,5,6,8,0,11,5,14,10);pg('#b8f4ff',1,10,2,4,4,10);pg('#b8f4ff',7,10,8,1,9,10);R(10,8,3,1,'#2474a8')})},
 {b:'rl',n:8,v:32,x:60,f:i=>memo('am',()=>giro(7,(u,v,rr)=>{const a=Math.atan2(v,u),r=rz(rr),e=((r-a*1.05/PI*1.6)%3.2+3.2)%3.2;return r>6.4&&abs(a)<.5?'#fff0c0':e<1?'#a83c50':r<2?J9:fl(a*3+20)%2?'#ff9c5c':'#ffc070'}))[i]}, // amonite
 {b:'hp',n:2,v:24,bh:15,per:.85,hb:[16,12],x:330,f:i=>S(21,17,()=>{const y=i?0:3,c='#e84c8c';if(i){tl('#b02c6c',3,14,10,19,13,17,16)}else{EB(11,9,10,8,'#b02c6c');R(9,15,10,2,'#b02c6c')}EB(2,y+3,16,11,c);EB(4,y+3,11,4,'#ff94bc');EB(2,y+8,11,5,'#ffe0c8');EB(2,y,7,7,c);EB(3,y+1,5,5,'#fff8c0');R(3,y+2,2,3,INK);R(1,y+8,8,1,'#8c1c54');for(const [a,b] of [[11,5],[14,7],[10,8]])R(a,y+b,2,2,'#ffe060');R(4,y+13,3,17-y-13,c);R(2,16,5,1,'#ff94bc')})} // rana gorda
]};
const cort=f=>memo('fr'+f,()=>draw(140,108,()=>{Fn(140,i=>{const k=hs(i,90),c=k<.3?0:k<.55?'2c':k<.8?'48':'70';if(c)R(i,0,1,k>.7?84:106,(k>.92?NU:'#c0ecf4')+c)});Fn(46,i=>R(hs(i,91)*138,(hs(i,92)*100+f*25)%100,1+i%2,14,'#ffffff78'));Fn(15,i=>EB(i*9.6-5,95+hs(i,93+f)*6,15,13,'#f4fffc80'))}));
DIN.frente=(y,camX)=>{ // la cortina del salto: tiras translúcidas por delante del gato
 for(const s of terr){if(!s.rb||s.rb.set!=='cascada')continue;const x=rd(s.x0-camX)+156;if(x>W||x<-150)continue;const Y=y+rd(camE-elev(s.x0))-36,f=fl(t*10)%4;
  D(cort(f),x,Y-105)}};

/* ---------- osamenta: la excavación. Un cuello largo entero y la cuadrilla que lo despierta a pincelitos ---------- */
const HU='#f8ecd0',HS='#cdb08c',CV=l=>{const o=[];for(let i=0;i<l.length-1;i++){const q=k=>l[clamp(k,0,l.length-1)],[A,B_,C,D_]=[q(i-1),q(i),q(i+1),q(i+2)],n=ce(hypot(C[0]-B_[0],C[1]-B_[1]));Fn(n,j=>{const t=j/n;o.push([0,1].map(k=>.5*(2*B_[k]+(C[k]-A[k])*t+(2*A[k]-5*B_[k]+4*C[k]-D_[k])*t*t+(3*B_[k]-A[k]-3*C[k]+D_[k])*t*t*t)))})}return o};
const hueso=(x0,y0,x1,y1,k=3)=>{for(const [c,d] of [[J7,1],[HS,0]]){tl(c,k+d,x0+d,y0+d,x1+d,y1+d);for(const [x,y] of [[x0,y0],[x1,y1]])EB(x-k*.9+d,y-k*.8+d,k*1.9,k*1.7,c)}tl(HU,max(1,k-1),x0-.6,y0,x1-.6,y1);for(const [x,y] of [[x0,y0],[x1,y1]])EB(x-k*.9,y-k*.8,k*1.4,k*1.2,HU)};
const CAP=['#c89058','#b87848','#d8a868','#a8683e','#c4844e','#94583c','#b47450'];
const estratos=(x,y,s=0)=>{const v=y+5*sin(x/47)+2*sin(x/13)+hs(fl(x/3),s)*1.6,i=((fl(v/13)%7)+7)%7,f=((v%13)+13)%13;return f<1.2?os(CAP[i],.3):f<3?cl(CAP[i],.16):hs(fl(x/5),fl(y/2))>.9?os(CAP[i],.14):CAP[i]};
DIN.esc.osamenta={w:440,perfil:[[40,-26,46,4],[352,26,46,4]],
fondo(w){const F=26,e=this,pf=x=>-perfilE(e,clamp(x,0,w)),te=x=>-112-9*sin(x/38)-4*hs(fl(x/8),3)+(x<60?(60-x)**1.3*.55:0)+(x>384?(x-384)**1.3*.55:0);
 for(let x=14;x<w-12;x++)for(let y=rd(te(x));y<pf(x)+4;y++)P(x,y,estratos(x,y));
 Fx(84,356,1,x=>{const a=-100-6*sin(PI*(x-84)/272)+3*hs(fl(x/5),5);R(x,a,1,F-a,'#5c343440');R(x,a,1,3,'#4c2c3870')}); // lo ya excavado, más hondo
 Fx(18,w-16,7,x=>{mata(x,te(x)+4,5+hs(x,5)*4,hs(x,6)>.5?V2:'#3c7850',x);if(hs(x,7)>.6)tl('#7a4a38',1,x,te(x)+6,x+3,te(x)+15,x-1,te(x)+22)});for(const [x,h] of [[70,22],[128,14],[372,20]])helecho(x,te(x)+1,h,x%4?V2:V3,16,x);arau(340,te(340)+3,34,V1);
 // la grilla de hilos, con sus chapitas
 Fx(96,352,42,x=>R(x,-96,1,F+96,'#fff0d058'));Fx(-90,F,34,y=>R(88,y,264,1,'#fff0d058'));Fx(0,6,1,i=>{R(100+i*42,-96,9,7,CR);txt('ABCDEF'[i],103+i*42,-95,J3)});
 // el esqueleto: cola, cadera, costillas, cuello y calavera
 const es=CV([[88,16],[112,8],[142,-16],[176,-38],[212,-44],[244,-38],[266,-54],[284,-78],[306,-88]]);
 hueso(192,-38,202,-10,4);hueso(202,-10,195,12,3);hueso(195,13,204,20,2);hueso(252,-34,244,-8,4);hueso(244,-8,250,13,3);hueso(250,14,259,20,2);
 Fn(9,i=>{const x=190+i*7,n=40-abs(i-4)*3;for(const [c,d] of [[J7,1],[i%2?HU:'#e8d4b0',0]])tl(c,2,x+d,-40+d,x-7+d,-40+n*.45+d,x-5+d,-40+n*.8+d,x+3+d,-40+n+d)});
 for(let i=0;i<es.length;i+=i<70?5:6){const [x,y]=es[rd(i)],u=i/es.length,k=u<.3?1.5+u*8:u<.65?4.4:4-(u-.65)*4;R(x-k/2+1,y-k/2+1,k+1,k+1,J7);if(u>.2)L(x,y,x-1,y-k-2,HS,u<.65?2:1);R(x-k/2,y-k/2,k+.6,k+.6,HU);R(x+k/2-1,y,1,k/2,HS)}
 EB(171,-45,24,16,J7);EB(170,-47,24,16,HU);EB(177,-42,8,7,'#8a5a44');pg(HU,246,-46,258,-36,254,-18,244,-22);R(247,-30,3,8,HS);
 EB(305,-98,18,13,J7);EB(304,-99,18,13,HU);R(314,-95,16,6,HU);R(328,-94,3,4,HU);EB(309,-95,6,5,Jc);EB(323,-94,3,2,Jc);tl(HS,2,308,-86,318,-84,329,-86);Fx(317,330,3,x=>R(x,-89,1,3,NU));
 // andamio bajo el cuello: la que cepilla la calavera, y el michi que dormita en la cadera
 for(const x of [286,340]){R(x,-60,3,F+60,MO);R(x,-60,1,F+60,MA)}tl(MA,1,288,F-4,340,-30);tl(MA,1,288,-30,340,F-4);for(const y of [-62,-30]){R(282,y,64,3,MA);R(282,y,64,1,cl(MA,.5))}gente(334,-62,{d:-1,p:1,la:1,br:[[-9,5],[-6,14]]});R(322,-79,4,2,CR);R(326,-79,3,2,LA);michi(300,-30,{c:4,br:[[-9,5]]});R(288,-41,3,3,CR);R(331,-37,7,7,J1);R(331,-37,7,2,'#a0d0e4');michi(184,-46,{c:0,z:1});
 // abajo: el que dibuja, la zaranda, los baldes
 gente(120,F,{d:1,p:2,sit:1,br:[[7,13],[9,10]]});R(115,F-6,9,6,MA);pg(CR,126,F-16,137,F-18,137,F-9,127,F-7);tl('#8a7a8a',1,128,F-10,131,F-14,135,F-14);R(158,F-15,26,3,MA);R(160,F-12,22,2,'#8a8a90');for(const x of [158,182])R(x,F-15,2,15,MO);pg('#d8a868',160,F-15,171,F-21,182,F-15);pg('#c89058',163,F,171,F-5,180,F);gente(150,F,{d:1,p:0,br:[[8,10],[10,9]],pe:'#a8603c'});
 // cartelera con la silueta y la medida: 26 metros
 for(const x of [38,80])R(x,-74+(x>60?8:0),2,x>60?92:78,MO);R(32,-78,54,34,os(MA));R(32,-78,54,1,cl(MA,.4));R(34,-76,50,30,CR);sauro(58,-59,8,Jf,1);R(39,-56,40,1,LA);for(const x of [39,78])R(x,-57,1,3,LA);txt('26 M',59,-53,J3,1,.5);R(38,-74,3,6,Jf);EQ(38,-76,3,'#e8b890');
 // salida: carpa de la cuadrilla con herramientas
 pg('#c89c60',384,0,404,-34,430,-34,440,0);pg('#e8c890',384,0,404,-34,414,-34,398,0);pg('#4a3038',404,0,414,-26,423,0);R(404,-35,26,2,cl(ARE,.4));michi(414,0,{c:2});for(const [x,c] of [[374,J0],[380,J1]]){R(x,-18,2,18,MA);pg(c,x-2,-22,x+4,-22,x+3,-16,x-1,-16)}
 for(const x of [8,24])piedra(x,2,26-x*.5,16-x*.3,'#a8744c');mata(0,0,8,V2,1);mata(438,2,6,V3,2);encima(()=>R(-24,-170,w+48,220,'#f4dcac1c'))},
piso(w,h){ // más capas para abajo, con lo que todavía nadie encontró
 for(let x=0;x<w;x++)for(let y=3;y<h;y++)P(x,y,os(estratos(x,y+40,4),min(.45,.08+y/320)));R(0,0,w,1,NU);R(0,1,w,2,'#fce4b0');R(0,3,w,1,'#8c5438');Fx(4,w,11,x=>{R(x+hs(x,2)*6,4,2,1,'#fce4b0');R(x+hs(x,3)*8,7+hs(x,4)*4,3,2,'#7a4a38')});
 for(const [x,y] of [[26,26],[166,22],[300,64],[410,30]]){EQ(x,y,15,Jc);EQ(x+1,y+1,12,HS);tl('#7a4a3c',1,x+7,y+7,x+9,y+5,x+10,y+9,x+6,y+10,x+3,y+7,x+6,y+3)}
 for(const [x,y] of [[96,30],[352,40]]){EB(x,y,20,12,Jc);EB(x+1,y,17,10,HS);EB(x+12,y+1,7,8,HU);Fn(4,i=>R(x+3+i*3,y+1,1,8,'#7a4a3c'))}
 {const x=206,y=44;EB(x-8,y-14,104,46,'#4c2c3860');pg(HU,x,y,x+8,y-8,x+26,y-9,x+44,y-4,x+46,y+3,x+20,y+5,x+4,y+7);pg(HS,x+4,y+10,x+22,y+7,x+43,y+7,x+38,y+13,x+8,y+15);EQ(x+9,y-5,7,'#4c2c38');EB(x+22,y-4,7,4,'#4c2c38');Fx(20,44,5,i=>{pg(NU,x+i,y+4,x+i+3,y+4,x+i+1,y+9);pg(NU,x+i+1,y+8,x+i+4,y+8,x+i+3,y+5)});Fn(7,i=>EB(x+50+i*6,y+4+i*2,5,5,i%2?HU:HS))}
 Fn(7,i=>{const x=40+i*58,y=88+(i%2)*9;for(const d of [-4,0,4])tl('#4c2c38',2,x,y+5,x+d,y-(d?1:3));}) }, // huellas que cruzan
vivo(w,t){tinte('osamenta',w);const f=fl(t*5)%2;DM('ce'+f,()=>draw(8,5,()=>{R(f*2,0,5,2,'#fff0d0a0');P(1+f*4,3,CR);P(5-f*3,4,CR)}),315,-81);const k=fl(t*2)%4;if(k<3)txt('Z',190+k*3,-70-k*5,CR);
 Fn(3,i=>{const u=(t*.6+i/3)%1;al(1-u);R(165+i*5,16+u*8,2,2,'#f0d098')});al(1)},
piezas:[{x:216,pl:[[0,60,28],[24,58,50]],f:()=>S(60,51,()=>{ // cajones con paja y un fémur envuelto
 const caj=(x,y,n,h,c)=>{R(x,y,n,h,c);for(let j=4;j<h;j+=8)R(x,y+j+4,n,1,os(c,.4));R(x,y+3,3,h-3,os(c,.25));R(x+n-3,y+3,3,h-3,os(c,.4));R(x-1+1,y,n,3,cl(c,.3));R(x,y,n,1,CREAM);R(x,y+3,n,1,os(c,.5))};caj(0,23,60,28,'#d88844');caj(24,1,34,22,'#3ca094');EB(30,8,6,7,HU);EB(30,12,6,6,HU);R(33,10,14,5,HU);EB(44,8,6,6,HU);EB(44,12,6,6,HU);for(const x of [36,41])R(x,9,2,7,J0);R(12,32,34,13,CR);R(12,44,34,1,HS);EQ(15,34,9,J3);EQ(17,36,5,CR);R(27,36,15,2,J3);R(27,40,10,2,J3);for(let i=0;i<7;i++)L(2+i*3,22,1+i*3+i%3,18-i%2*2,'#f4d060')})}],
obst:[
 {b:'wk',n:2,v:32,hb:[17,14],x:128,f:i=>S(28,18,()=>{const c='#5a50d0',b='#8c8cf4';tl('#3c3490',2,17,8,24,5,27,7);EB(9,5,13,8,c);EB(10,5,10,4,b);pg('#ff8a3c',14,7,22,6,20,11,15,11);tl(c,3,11,8,8,5);EB(3,1,9,7,c);pg('#ff8a3c',9,1,14,-1,12,3);R(5,3,2,2,'#fff8c0');P(5,3,INK);for(const [x,d] of [[13,i?-2:2],[17,i?2:-2]])tl('#ffc060',2,x,12,x+d,15,x+d-1,17);R(0,7,11,2,HU);EQ(-1,5,3,HU);EQ(-1,8,3,HU);EQ(9,5,3,HU);EQ(9,8,3,HU)})}, // el que se lleva un hueso
 {b:'hg',n:2,x:318,hb:[17,10],f:i=>S(34,46,()=>{const y=i?0:9;pg('#c83c5c',12,10,2,y,-1+1,y+4,9,15);pg('#ff7a8c',20,10,32,y,34,y+4,23,15);EB(11,8,13,8,'#c83c5c');EB(5,5,9,7,'#ff7a8c');pg('#ffd050',0,10,6,7,6,11);pg('#ffd050',11,6,17,2,14,8);R(8,7,2,2,INK);for(const x of [13,20])tl('#f4e0b0',1,x,15,x+(x<16?-2:2),32);EB(6,30,22,16,'#d8ccc0');EB(7,30,19,11,J8);R(12,31,3,14,J0);R(20,31,3,14,J0);})}, // pterosaurio de carga con un hueso enyesado
 {b:'st',x:22,hb:[13,13],f:()=>S(16,18,()=>{L(4,6,2,0,'#ffd060',2);R(1,-0,4,3,'#ff5a7a');L(9,6,12,0,'#ffd060',2);R(10,0,4,3,'#4ce0c0');pg('#2c8ce0',1,6,15,6,13,18,3,18);pg('#84ccff',2,6,6,6,6,18,4,18);R(0,5,16,3,'#c8ecff');R(4,11,8,2,'#fff0a0')})}
]};

/* ---------- puente (final): colgante y con límite de peso. El rex se queda del otro lado, trepa al peñón y se despide sentado como un perro ---------- */
const sogas=()=>draw(300,90,()=>{const y=x=>18+44*(1-((x-150)/140)**2);for(let x=10;x<=290;x++){R(x,y(x),1,2,J2);if(x%4===0)P(x,y(x),CR);if(x%17===10&&x>14&&x<286)R(x,y(x),1,72+16*(1-abs((x-150)/140)**1.4)-y(x),'#a87c48')}Fn(12,i=>{const x=26+i*21;pg([LA,J5,'#5ab0a0',CR][i%4],x,y(x)+2,x+8,y(x+8)+2,x+4,y(x+4)+10)})});
DIN.esc.puente={w:440,perfil:[[86,-16,70],[284,16,70]],
fondo(w){const e=this;
 // el peñón de enfrente, en medio del agua
 risco(206,338,x=>-4+abs(x-272)**2*.0016+3*hs(fl(x/7),4),x=>5-perfilE(e,x),'#7c7464',5);Fx(208,336,6,x=>EB(x-4,-7+abs(x-272)**2*.0016,10,6,hs(x,3)>.5?V2:V3));for(const [x,h] of [[322,20],[212,12]])helecho(x,2,h,V2,14,x);
 gente(312,-3,{d:-1,k:15,p:3,la:1,c:J0,br:[[-6,3],[4,12]]});michi(222,-3,{c:1});
 // orilla de este lado: cartel de peso (al rex no le gustó) y la garita
 mata(6,2,11,V1,2);arau(18,0,84,V1);helecho(-2,0,26,V2,18,1);
 for(const x of [38,66])R(x,-34,2,34,MO);R(30,-64,46,34,os(MA));R(30,-64,46,1,cl(MA,.5));R(32,-62,42,30,'#f0c040');pg('#5a3430',36,-54,46,-57,53,-58,57,-61,65,-61,65,-57,59,-56,57,-54,55,-51,56,-47,53,-47,52,-51,49,-50,49,-47,46,-47,47,-52);P(60,-60,'#f0c040');tl('#d83c34',2,40,-47,64,-61);txt(T3('MÁX. 1 T','MAX 1 T','MÁX. 1 T'),53,-42,'#5a3430',1,.5);
 // los postes de tronco y las sogas
 g.drawImage(memo('sg',sogas),70,-72);for(const x of [76,354]){R(x,-60,8,62,MA);R(x,-60,2,62,cl(MA,.35));R(x+6,-60,2,62,MO);Fn(5,i=>R(x,-52+i*11,8,2,i%2?MO:J2));R(x-2,-62,12,4,MO);R(x-2,-62,12,1,cl(MA,.5));Fn(3,i=>EB(x-3+i*4,-68+i%2*2,7,6,V2))}tl(J2,2,78,-56,58,0);tl(J2,2,360,-56,384,0);
 // orilla de llegada: refugio con farol, mate cocido y bienvenida
 pg('#8a6a40',370,-34,404,-56,440,-34);pg('#b89458',370,-34,404,-56,414,-50,390,-34);Fx(374,438,7,x=>L(x,-35,404+(x-404)*.3,-51,'#6c5034'));for(const x of [376,432]){R(x,-34,3,34,MO);R(x,-34,1,34,MA)}R(379,-32,53,32,'#6a4a4850');EB(400,-31,9,11,'#ffd060');EB(396,-35,17,19,'#ffd06040');R(402,-34,5,3,MO);gente(388,0,{d:-1,p:1,br:[[-8,2],[5,13]]});R(396,-12,24,3,MA);R(396,-12,24,1,cl(MA,.5));for(const x of [398,416])R(x,-9,2,9,MO);for(const [x,c] of [[399,J0],[405,J1],[411,V3]]){R(x,-16,4,4,c);R(x,-16,4,1,CR)}michi(425,0,{c:0});mata(438,2,7,V2,1);encima(()=>R(-24,-170,w+48,200,'#f4d0a018'))},
piso(w,h){const a=86,b=354;risco(0,a,()=>6,()=>h,'#7a6456',6);risco(b,w,()=>6,()=>h,'#7a6456',7);for(const [x0,x1] of [[0,a],[b,w]]){R(x0,3,x1-x0,6,V2);R(x0,0,x1-x0,3,'#d4ec90');R(x0,0,x1-x0,1,'#f8fcd0');Fx(x0,x1,3,x=>R(x,8,2,1+hs(x,1)*5,x%2?V2:V1))}
 Fx(12,h,1,y=>{const k=2+3*hs(fl(y/6),2)+y*.03;R(a-k,y,k+2,1,'#4a3c44');R(b-2,y,k,1,'#a08468')});Fn(9,i=>{const x=i<5?a-4-i*3:b+3+(i-5)*4;R(x,8,1,16+hs(i,3)*34,V1);for(let y=12;y<30;y+=5)EB(x-2,y+i%3,4,3,V2)});
 for(let x=a;x<b;x+=9){const k=hs(x,3);R(x,0,8,6,k>.6?'#c08850':k>.3?'#ac7644':'#9a683e');R(x,0,8,2,CREAM);R(x,5,8,1,Jb);R(x+8,1,1,5,Jb);P(x+2,3,Jb);P(x+5,3,Jb)}R(a,6,b-a,2,'#a87c48');Fx(a+4,b,18,x=>{R(x,5,3,5,J2);R(x,10,1,3+hs(x,1)*6,'#a87c48')});
 // un michi en hamaca, pescando desde abajo del puente
 for(const [x,m] of [[206,0],[244,1]])L(x,8,x+(m?-7:7),27,J2);michi(225,33,{c:2});Fn(27,i=>R(211+i,28+rz(max(0,1-((i-13)/14)**2))*8,1,3,i%6<3?LA:CR));L(236,24,250,20,MA);L(250,20,250,64,'#ffffffa0');EB(248,62,5,4,LA)},
vivo(w,t){tinte('puente',w);let d=-1;for(const s of terr)if(s.rb&&s.rb.set==='puente')d=dist-s.x0;
  const u=clamp((d-95)/45,0,1);if(u>0){const c=DIN.rex.pose(u<1?1:fl(t*5)%4),n=rd(c.height*(1-(1-u)**2));g.drawImage(c,0,0,c.width,n,222,-2-n,c.width,n);g.drawImage(memo('sg',sogas),70,-72)}
 const f=fl(t*4)%2;DM('hi'+f,()=>draw(9,13,()=>{R(4,f?2:4,1,10,MA);pg(LA,5,f?2:4,9,f?4:3,5,f?7:8)}),301,-27)},
piezas:[20,130,240,350,430].map(paz),
obst:[
 {b:'fl',n:2,v:52,y:[8,9],x:236,hb:[18,9],f:i=>S(30,19,()=>{const y=i?0:17;pg('#1c8c84',13,8,24,y,30,i?4:14,20,13);EB(8,6,15,8,'#2cc4b0');EB(3,4,9,7,'#5ce8d0');pg('#ffb040',-0,9,5,6,5,10);pg('#ff6a4c',9,5,16,0,13,7);R(5,6,2,2,INK);pg('#5ce8d0',12,9,18,y+1,8,i?2:16);R(11,13,8,5,NU);R(14,14,2,2,'#ff5a6a')})}, // cartero alado con un sobre
 {b:'st',x:50,hb:[17,12],f:()=>S(20,15,()=>{EB(1,3,18,12,'#b86ae0');EB(3,4,9,6,'#dca4ff');for(const [x,y] of [[5,9],[11,6],[14,11]])EB(x,y,3,3,'#fff0a0');pg('#f8e8ff',6,3,8,-0,10,3,12,0,14,3);R(2,13,16,2,'#e8b040');for(let i=0;i<6;i++)R(1+i*3,12+i%2,3,2,'#ffd870')})}, // huevo a lunares en su nido
 {b:'wk',n:2,v:26,hb:[17,13],x:150,f:i=>S(26,17,()=>{const c='#f08c30',a='#b85c20';tl(a,2,20,9,25,12);EB(8,4,15,10,c);EB(9,4,12,4,'#ffc470');for(const [x,q] of [[10,0],[17,1]])R(x+((i+q)%2?1:-1),12,4,5,q?a:c);pg('#e84858',9,-0,14,4,13,11,8,12);pg('#ffe070',10,2,12,4,11,9,9,10);EB(1,4,10,9,c);R(0,9,4,3,'#ffc470');pg(CR,2,5,1,1,5,4);pg(CR,0,8,-0,5,3,8);R(5,7,2,2,INK);P(5,7,NU)})} // cría de tricératops
]};
/* ---------- cola: el mirador del valle; troncos para sentarse, faroles y crías que ya bostezan ---------- */
DIN.esc.cola={w:240,
fondo(w){
 Fx(0,w,15,x=>{R(x,-13,2,13,MO);R(x,-13,1,13,MA)});R(0,-12,w,2,MA);R(0,-12,w,1,cl(MA,.45));R(0,-6,w,1,MA);
 for(const [x,h] of [[16,46],[210,30]])helecho(x,0,h,x>100?V2:'#4f9258',24,x);mata(4,2,8,V1,3);mata(224,2,10,V2,5);cola_(196,0,18,V3);cola_(201,0,13,V2);cola_(32,0,16,V2);
 for(const x of [52,172]){R(x,-46,3,46,MO);R(x,-46,1,46,MA);R(x-1,-46,12,2,MO);R(x+8,-44,1,4,'#4a3440');EB(x-1,-46,19,20,'#ffd06038');EB(x+3,-42,11,12,'#ffd06060');R(x+5,-40,7,9,J9);R(x+5,-41,7,1,MO);R(x+5,-32,7,1,MO)}
 R(66,-7,44,7,'#8a5a3c');R(66,-7,44,2,cl(MA,.35));EB(63,-7,7,8,'#d8a868');EB(65,-5,3,4,MA);gente(78,-1,{sit:1,p:1,la:1,br:[[-5,13],[8,9]]});gente(96,-1,{sit:1,p:3,d:-1,k:18,c:J0,br:[[-7,8],[5,12]]});michi(107,-7,{c:2});
 // cría de cuello largo dormida contra el tronco, y otra que mira el valle
 sauro(140,0,9,'#8aa8a4',1);anki(186,0,9,'#8a6a9c',{z:1});R(122,-2,8,2,V2);encima(()=>R(-24,-120,w+48,130,'#c86a5426'))},
piso(w,h){risco(0,w,()=>8,()=>h,'#7a6456',11,24,14);R(0,3,w,8,V2);R(0,0,w,3,'#d4ec90');R(0,0,w,1,'#f8fcd0');Fx(0,w,3,x=>R(x,10,2,1+hs(x,1)*6,x%2?V2:V1));Fx(0,w,20,x=>R(x+hs(x,2)*12,4,5,1,V3));
 Fn(8,i=>{const x=15+i*29,n=20+hs(i,3)*30;for(let y=11;y<n;y++)P(x+sin(y*.3+i)*2,y,'#4a3440')});EB(96,44,58,30,'#4a3440');EB(100,48,50,24,'#33242e');EB(104,64,42,8,'#8a6a40');for(const x of [110,121,132]){EB(x,55,10,13,x===121?'#c8e4d4':CR);P(x+3,59,Jd);P(x+6,62,Jd)}EB(144,56,9,9,'#ffd06050');EB(147,59,4,5,J9)},
vivo(w,t){tinte('cola',w);Fn(5,i=>{const x=30+i*44+sin(t*.8+i*2)*12,y=-28-hs(i,2)*34+sin(t*1.3+i)*6;if(fl(t*3+i*1.7)%4){R(x-1,y,3,1,'#ffe88060');R(x,y-1,1,3,'#ffe88060');P(x,y,'#fffcc8')}});const k=fl(t*1.6)%4;if(k<3)txt('Z',170+k*3,-14-k*5,CR)}};
}

/* El T. rex del valle: bruto pero con cara de «vení a jugar». DIN.caza lo hace correr atrás del gato; DIN.rex.pose(k) da sus dibujos (el puente usa el sentado). */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
// tubo: cuerpo blando por una curva [x,y,radio]...; col(v,u,x,y,e): v -1 lomo a 1 panza, u 0 a 1 a lo largo, e 0 centro a 1 borde
const tubo=(l,col)=>{const m=new Map(),n=l.length-1,cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t),q=i=>l[clamp(i,0,n)];
 for(let i=0;i<n;i++){const A=q(i-1),B_=q(i),C=q(i+1),D=q(i+2),pa=ce(hypot(C[0]-B_[0],C[1]-B_[1])*1.6)+1;
  for(let s=0;s<=pa;s++){const t=s/pa,[x,y]=[0,1].map(k=>cr(A[k],B_[k],C[k],D[k],t)),r=max(.6,B_[2]+(C[2]-B_[2])*t),u=(i+t)/n;let nx=-(cr(A[1],B_[1],C[1],D[1],min(1,t+.05))-cr(A[1],B_[1],C[1],D[1],max(0,t-.05))),ny=cr(A[0],B_[0],C[0],D[0],min(1,t+.05))-cr(A[0],B_[0],C[0],D[0],max(0,t-.05));const h=hypot(nx,ny)||1;nx/=h;ny/=h;
   for(let j=fl(y-r);j<=y+r;j++)for(let k=fl(x-r);k<=x+r;k++){const e=hypot(k+.5-x,j+.5-y)/r;if(e>1)continue;const z=k+','+j,o=m.get(z);if(!o||e<o[0])m.set(z,[e,((k+.5-x)*nx+(j+.5-y)*ny)/r,u,k,j])}}}
 for(const [e,v,u,x,y] of m.values()){const c=col(v,u,x,y,e);if(c)P(x,y,c)}};
const C0='#b87440',CL='#d8985a',CS='#8a5030',CR_='#6a3c2c',PZ='#f0cc94',PS='#d0a070',BO='#8a2c44',LE='#f0788a',DI_='#fff8e4',VE='#6ab04a',VL='#a4dc64';
// piel de rayas: s = cuántas rayas, a = desde dónde es panza
const piel=(s,a,o=0)=>(v,u,x,y)=>{const f=(u*s+v*.35)%1;if(v<.12-.9*abs(f-.3)&&f<.42+(-v)*.12&&f>.12)return o?'#5a3228':CR_;if(v>a)return o?PS:v>a+.32?PS:PZ;const c=v<-.62?CL:v<.3?C0:CS;return o?mix(c,'#5a3040',.35):(x*7+y*13)%29===0&&v<.2?CL:c};
/* cabeza: (x,y) la nuca, an el ángulo (positivo mira abajo), op cuánto abre la boca, ojo 0 normal 1 cerrado contento 2 bien abierto */
const cabeza=(x,y,an,op,ojo=0)=>{
 const c=cos(an),s=sin(an),T=(p,q)=>[x+p*c-q*s,y+p*s+q*c],pg=(k,...l)=>PG(l.flatMap((v,i)=>i%2?[]:[T(v,l[i+1])]),k);
 const cj=cos(op),sj=sin(op),J=(p,q)=>T(1+p*cj-q*sj,4+p*sj+q*cj),pj=(k,...l)=>PG(l.flatMap((v,i)=>i%2?[]:[J(v,l[i+1])]),k);
 if(op>.15){PG([T(0,0),T(25,2),J(25,0),J(0,2)],BO);PG([J(4,1),J(12,-3.5),J(19,-2.5),J(23,0),J(20,2),J(4,3)],LE);PG([J(8,-1),J(18,-2),J(14,0)],'#ffa8ac')}
 pj(CS,-7,-2,2,-2,26,0,28,2,26,6,18,8,2,9,-8,5);pj(PZ,-3,4,26,2,26,5,18,8,2,8);pj(PS,2,7,18,7,18,8,2,9);
 for(const p of op>.15?[7,13,19,24]:[]){const [a,b]=J(p,0),[e,f]=J(p+3,0),[h,i]=J(p+1.5,-3.5);PG([[a,b],[e,f],[h,i]],DI_)}
 pg(C0,-10,-6,-6,-13,2,-17,10,-16,14,-11,24,-11,29,-8,31,-3,30,3,20,4,8,3,2,6,-9,6);
 pg(CL,-6,-13,2,-17,10,-16,13,-12,10,-13,2,-14,-6,-11);pg(CL,14,-11,24,-11,29,-8,29,-6,22,-9,14,-9);pg(CS,-9,3,0,2,8,0,20,1,30,0,30,3,20,4,8,3,2,6,-9,6);
 for(const [p,q] of [[-7,-11],[-3,-14]])pg(CR_,p,q,p+2,q-1,p+2,q+7,p,q+5);pg(CR_,18,-11,21,-11,20,-6);
 for(const p of [9,14,19,24,28])pg(DI_,p,2,p+3,2,p+1.5,op>.15?6.5:5.5);
 {const [a,b]=T(27,-6);R(a,b,2,2,CR_)}{const [a,b]=T(4,-1);EB(a-2,b-2,5,4,'#e8806a')}
 const [a,b]=T(5,-9);if(ojo===1){TL([[a-3,b+1],[a,b-2],[a+3,b+1]],INK,2)}else{const r=ojo===2?9:8;EB(a-4,b-5,r,r,'#fffdf4');R(a,b-3,3,ojo===2?4:4,INK);P(a,b-3,'#ffffff');if(!ojo)R(a-4,b-5,r,2,C0)}
 // la rama que se llevó puesta, con sus hojas y un nido vacío
 const [m,n]=T(-1,-15);TL([[m-7,n+4],[m,n-1],[m+7,n-5]],'#7a4c34',2);for(const [i,j,q] of [[-9,0,1],[-4,-4,0],[1,-7,1],[6,-9,0],[8,-4,1]]){EB(m+i,n+j,6,4,q?VE:'#4a8a44');R(m+i+1,n+j+1,3,1,VL)}
};
const pata=(l,o,pie=0,g_=1)=>{const f=l[3];tubo(l.slice(0,3),piel(2.2,2,o));tubo([l[1],l[2],[f[0],f[1]-3,3.4]].map((p,i)=>i?p:[p[0],p[1],p[2]*.8]),piel(0,2,o));
 const k=o?mix(C0,'#5a3040',.4):C0,x=f[0],y=f[1];if(pie){EB(x-7,y-7,19,9,k);EB(x-6,y-3,17,6,PS);for(const i of [-5,1,7])EB(x+i,y-2,5,5,'#e8a08a');for(const i of [-6,1,8])R(x+i,y-9,3,3,DI_)}else{PG([[x-5,y],[x-3,y-6],[x+4,y-6],[x+12,y-3],[x+13,y]],k);R(x-2,y-6,6,1,o?k:CL);for(const i of [3,7,11]){R(x+i,y-2,3,2,DI_)}R(x-6,y-1,2,1,DI_)}};
const brazo=(x,y,a,b,o)=>{TL([[x,y],[x+a*.45,y+4],[x+a,y+b]],o?CS:C0,o?3:4);R(x+a-1,y+b-1,3,2,DI_);R(x+a+1,y+b+1,3,2,DI_)};
/* poses, todas en una caja de 190 x 92 con el piso abajo. Mira a la derecha. p: cuerpo [cola, cadera, pecho], cabeza, patas (ax,ay de la cadera a los tobillos) */
const W_=190,H_=92;
const arma=o=>S(W_,H_,()=>{const y0=H_,{ca,pe,cu,a1,a2,cb}=o; // cadera, pecho, cuello, pata lejana, pata cercana, cabeza
 const k=l=>l.map(([x,y,r])=>[x,y0+y,r]),K=([x,y])=>[x,y0+y];
 brazo(pe[0]+5,y0+pe[1]+4,...o.br2||[9,6],1);
 pata(k(a1),1,0);
 tubo(k([...o.cola,[ca[0]-10,ca[1],11],[ca[0]+6,ca[1]-1,15],[pe[0]-6,pe[1]+1,14],[pe[0]+3,pe[1]-1,12],[cu[0],cu[1],9],[cb[0]-2,cb[1]-4,9]]),(v,u,x,y)=>piel(13,.5)(v,u,x,y));
 cabeza(cb[0],y0+cb[1],cb[2],cb[3],cb[4]);
 pata(k(a2),0,o.alza);
 brazo(pe[0]+1,y0+pe[1]+6,...o.br||[10,5],0)});
const cola=d=>[[6,-42+d,1.5],[26,-40+d*.6,4],[48,-37+d*.2,8]];
const PO={
 // corre: cuatro tiempos, cabeza que sube y baja, brazos que quieren agarrar
 c0:()=>arma({cola:cola(-4),ca:[74,-38],pe:[104,-41],cu:[118,-43],cb:[129,-42,.04,.16],a1:[[74,-34,10],[62,-20,6],[52,-14,4],[44,-6]],a2:[[76,-32,12],[92,-22,7],[86,-9,4],[92,0]],br:[11,3]}),
 c1:()=>arma({cola:cola(0),ca:[74,-41],pe:[104,-44],cu:[118,-46],cb:[129,-45,-.06,.3],a1:[[74,-36,10],[78,-22,6],[66,-14,4],[62,-6]],a2:[[76,-35,12],[80,-20,7],[70,-9,4],[72,0]],br:[11,6]}),
 c2:()=>arma({cola:cola(4),ca:[74,-38],pe:[104,-41],cu:[118,-43],cb:[129,-42,.04,.16],a1:[[74,-34,10],[92,-22,6],[86,-9,4],[92,0]],a2:[[76,-32,12],[64,-20,7],[52,-15,4],[44,-6]],br:[12,7]}),
 c3:()=>arma({cola:cola(1),ca:[74,-41],pe:[104,-44],cu:[118,-46],cb:[129,-45,-.06,.34],a1:[[74,-36,10],[80,-20,6],[70,-9,4],[72,0]],a2:[[76,-35,12],[78,-22,7],[64,-14,4],[60,-7]],br:[11,4]}),
 // avisa alto: se estira para atrás con la boca de par en par
 aa:()=>arma({cola:cola(12),ca:[80,-36],pe:[106,-46],cu:[114,-58],cb:[122,-62,-.42,.95,2],a1:[[78,-32,10],[92,-20,6],[84,-9,4],[90,0]],a2:[[80,-30,12],[74,-17,7],[62,-9,4],[62,0]],br:[13,-4],br2:[14,-2]}),
 // tarascón: la boca se cierra a la altura de la cabeza del gato
 ta:()=>arma({cola:cola(-12),ca:[78,-38],pe:[108,-37],cu:[122,-33],cb:[134,-25,.02,0,1],a1:[[78,-34,10],[66,-20,6],[54,-14,4],[46,-6]],a2:[[82,-32,12],[98,-20,7],[90,-9,4],[96,0]],br:[4,9],br2:[8,8]}),
 // avisa bajo: levanta la pata bien alto y mira de reojo
 ab:()=>arma({cola:cola(10),ca:[80,-39],pe:[104,-50],cu:[112,-60],cb:[120,-65,.1,.12,2],a1:[[78,-34,10],[86,-19,6],[78,-9,4],[82,0]],a2:[[84,-34,12],[108,-39,8],[122,-34,5],[134,-23]],alza:1,br:[-2,9],br2:[14,-4]}),
 // pisotón
 pi:()=>arma({cola:cola(-10),ca:[80,-35],pe:[106,-41],cu:[118,-50],cb:[126,-54,.16,.1,1],a1:[[78,-32,10],[64,-19,6],[56,-9,4],[58,0]],a2:[[84,-30,13],[110,-24,8],[118,-11,5],[124,0]],br:[8,-4],br2:[14,-3]})
};
// sentado como un perro, para la despedida: f = 0 a 3 (la cola barre, el bracito saluda)
const sent=f=>S(112,86,()=>{const y=86,m=[0,1,2,1][f];
 brazo(72,y-36,16,5,1);tubo([[2,y-14+m*7,2],[14,y-7+m*2,4.5],[30,y-8,9],[42,y-14,13]],piel(5,.6));
 pata([[52,y-14,11],[70,y-13,7],[72,y-6,4.5],[78,y]],1);
 tubo([[40,y-13,13],[46,y-20,16],[54,y-33,14.5],[62,y-46,11],[68,y-55,9.5],[74,y-60,9]],piel(8,.42));
 cabeza(74,y-55,-.06,m===1?.2:.38,m===0?1:0);
 pata([[46,y-14,14],[66,y-15,8],[60,y-5,5],[68,y]],0);TL([[66,y-35],[82,y-24],[97,y-26-m*6]],CS,5);TL([[66,y-36],[82,y-25],[97,y-27-m*6]],C0,4);for(const i of [0,4])R(96+i,y-31-m*6+(i>>1),2,4,DI_)});
const pose=k=>memo(k,()=>typeof k==='number'?sent(k):PO[k]());
/* onda de polvo del pisotón: tres tamaños, con contorno para que se vea que hay que saltarla */
const onda=k=>memo('o'+k,()=>S(30,15,()=>{const n=[11,13,10][k],a=['#fff0c0','#e8a050','#9a5434'];for(const [x,y,r] of [[5,11,4],[12,9,5.5],[20,8,6+k%2],[25,11,4]]){const q=r*n/13;EB(x-q,15-q*2+(k%2),q*2,q*2,a[2])}for(const [x,r] of [[11,5],[20,6]]){const q=r*n/13;EB(x-q,14-q*2,q*2-1,q*2-2,a[1]);EB(x-q+1,14-q*2,q*1.2,q,a[0])}PG([[17,15],[27,15],[29,9],[24,4],[25,10]],a[1]);TL([[24,4],[28,9],[27,14]],'#fff4d0',1);R(4,13,24,2,a[2]);for(const [x,y] of [[2,4],[9,1+k],[26,2]])R(x,y,2,2,'#8a5a40')}));
const grieta=()=>memo('gr',()=>draw(46,7,()=>{TL([[0,2],[9,1],[15,4],[25,2],[33,5],[45,3]],'#3a2430',2);L(15,4,19,6,'#3a2430');L(25,2,29,0,'#3a2430')}));
const chispa=()=>memo('ch',()=>S(9,9,()=>{for(const [x,y] of [[4,0],[0,4],[8,4],[4,8]])L(4,4,x,y,'#ffe060');R(3,3,3,3,'#ffffff')}));
const pon=(k,punta,x,y)=>{const c=pose(k);g.drawImage(c,rd(x-punta),rd(y)-c.height+1)}; // punta: x del hocico dentro del dibujo
const suave=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
DIN.rex={pose,tubo,piel};
/* en el puente el rex frena: no entra. Desde ahí lo mira y se queda con la escena del final (sentado del otro lado) */
const frenado=()=>{for(const s of terr)if(s.rb&&s.rb.set==='puente'&&dist>s.x0+44)return dist-s.x0-44;return -1};
DIN.caza={cada:1.3,dib(e,tipo,u,t,y,cerca=0){
 const f=e==='corre'?frenado():-1,ce_=(cerca||0)*8;
 if(f>=0){if(f<160)pon(f<50?'pi':'c1',160,CX-34-f*1.05,y);return}
 const X=max(CX-34,20)+ce_;
 if(e==='corre'){const k=suave(1-u/.35),i=fl(t*9)%4;pon('c'+i,158,X+k*0,y-(i%2?1:0));if(i%2)g.drawImage(onda(2),rd(X-74),y-14);return}
 if(e==='avisa'){const k=suave(u/.22),v=fl(u*16)%2;
  if(tipo==='alto'){pon('aa',148,X+k*(CX>70?18:22)+v,y);return}
  pon('ab',150,X+k*(CX>70?20:28),y-v);if(k===1)g.drawImage(chispa(),rd(X+k*14)-10+v*3,y-48);return}
 // ataca
 const b=suave(u/.05),s=suave((u-.24)/.14); // golpe seco, y vuelve a su lugar
 if(tipo==='alto'){pon('ta',164,X+22+b*30-s*52,y-(1-b)*22-s*6);if(b===1&&u<.2)for(const [i,j] of [[6,-30],[-6,-40]])g.drawImage(chispa(),CX+i+18,y+j);return}
 pon('pi',154,X+26-s*26,y);g.drawImage(grieta(),CX-44,y-1);const q=clamp(u/.36,0,1);for(let i=0;i<3;i++){const x=CX-34+q*120-i*20;if(x>CX-44)g.drawImage(onda((fl(u*20)+i)%3),rd(x),y-15+i*2)}
}};
// todo horneado antes de correr
DIN.rex.hornea=()=>{for(const k in PO)pose(k);for(let i=0;i<4;i++)pose(i);for(let i=0;i<3;i++)onda(i);grieta();chispa()};
}


/* ============ Selva Jurásica, la calle: el puesto de guardaparques con su torre, la guardería de crías y la orilla donde se pesca con pico ============ */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),N=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)};
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),EQ=(x,y,r,c)=>EB(x-r,y-r,r*2,r*2,c),dr=(w,h,f)=>()=>draw(w,h,f);
const NT=(e,n,p)=>words280(e,n,p);
const V0='#1f4640',V1='#2c5a48',V2='#4a8a54',V3='#8aba5a',V4='#c8dc7c',NI='#f0d8a0',TI='#8a5a40',RC='#6a6a62',LA='#f06a3a',AR='#dcb878',LO='#e8d4a4',MA='#9a6a44',MO='#5e4034',NV='#fff8e4',AM='#ffd050',TQ='#4ab0a8',RJ='#d84a3c';
const no=(c,k=.3)=>mix(c,'#23344c',k),ai=(c,k=.4)=>mix(c,'#ecd9a4',k); // sombra fría y niebla dorada
const atop=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q}; // tiñe solo lo ya pintado
const suave=p=>{const q=[];for(let i=0;i<p.length-1;i++){const a=p[max(0,i-1)],b=p[i],c=p[i+1],d=p[min(p.length-1,i+2)],n=max(3,ce(hypot(c[0]-b[0],c[1]-b[1])/2));N(n,j=>{const u=j/n;q.push([0,1,2].map(k=>.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u*u*u)))})}q.push(p[p.length-1]);return q};
const tubo=(p,c,b)=>{const q=suave(p);q.forEach(([x,y,r])=>EQ(x,y,r,b||no(c,.24)));q.forEach(([x,y,r])=>EQ(x-r*.08,y-r*.2,r*.84,c));q.forEach(([x,y,r])=>EQ(x-r*.1,y-r*.44,r*.5,lt(c,.2)))};
const pata=(c,k,...p)=>{const l=[];for(let i=0;i<p.length;i+=3)l.push(p.slice(i,i+3));tubo(l,no(c,k));const [x,y,r]=l[l.length-1];R(x-r-1,y+r-2,r*2+2,2,no(c,k+.12));N(3,i=>P(x-r-1+i*r*.8,y+r-1,lt(c,.5)))};
const fronda=(x,y,n,a,cae,c,m=6)=>{const cl=lt(c,.22),cs=no(c,.22);for(let i=0;i<n;i++){const u=i/n,b=a+cae*u*u,l=m*sin(PI*min(1,.14+u*.86))+.6;x+=cos(b);y+=sin(b);if(i%2){const s=cos(b)<0?-1:1;L(x,y,x+s*l*.35,y+l*.9,cs);L(x,y,x+s*l*.55,y-l*.55,cl)}P(x,y,c)}};
const mata=(x,y,r=12,c=V2,n=7)=>N(n,i=>{const u=i/(n-1),a=-PI+.25+u*(PI-.5),k=hs(i,x);fronda(x,y,r*(.8+k*.4),a,(cos(a)>0?1:-1)*(.7+k*.5),i%2?c:no(c,.14),r*.28)});
const corona=(x,y,r,c,n=13,s=0)=>{for(const z of [0,1])N(n,i=>{if((i%2)!==z)return;const u=(i+.5)/n,a=-PI-.35+u*(PI+.7),k=hs(i,x+s),d=cos(a)>0?1:-1;fronda(x,y,r*(.82+k*.34),a,d*(1.1+k*.5)*(abs(cos(a))+.35),z?mix(c,V3,.2+k*.35):no(c,.2),r*.2)})};
const tronco=(x,y0,y1,w,c=MO,cu=0)=>{for(let y=y0;y<y1;y++){const u=(y1-y)/(y1-y0),X=x+cu*u*u,q=w*(1+.5*max(0,1-(y1-y)/12));R(X-q/2,y,q,1,c);R(X-q/2,y,q*.3,1,lt(c,.18));R(X+q*.22,y,q*.3,1,no(c,.32));const m=(y%5+5)%5;if(m<2){P(X-q*.25+m,y,no(c,.4));P(X+q*.1-m,y,no(c,.4))}else if(m===3)P(X-q*.1,y,lt(c,.3))}return x+cu};
const arbol=(x,y,h,r,o={})=>{const X=tronco(x,y-h,y,o.w||6,o.t||MO,o.cu||0),c=o.c||V2;N(6,i=>fronda(X-3+i,y-h+3,r*.5,PI/2+(2.5-i)*.42,(i<3?-1:1)*-.3,mix(MA,c,.2),2));corona(X,y-h,r,c,o.n||13);EQ(X,y-h,3,no(c,.3));P(X-1,y-h-1,V4)};
const arau=(x,y,h,r,c=V1,t=MO)=>{tronco(x,y-h,y,4+h*.02,t);const E=(X,Y,a,b)=>{EB(X-a,Y-b,a*2,b*2,no(c,.2));EB(X-a,Y-b,a*2,b*1.3,c);EB(X-a*.7,Y-b,a*1.1,b*.7,lt(c,.2));N(4,i=>P(X-a+i*a*.55+1,Y+b-1,no(c,.3)))},a=max(3,r*.3),b=max(2,r*.13);[.42,.7,.96,.8,.5].forEach((q,i)=>{const Y=y-h+(4-i)*r*.34;for(const s of [-1,1]){const X=x+s*r*(1.38-q)*(i>2?.8:1);tl(t,h>60?2:1,x,Y+r*.3,x+s*r*.35,Y+r*.32,X,Y);E(X,Y,a*(i>2?.9:1.1),b);if(i&&i<4)E(x+s*r*.32,Y+2,a,b)}});E(x,y-h-r*.12,a*1.5,b*1.2)};
const junco=(x,y,h,c=V2,w=2)=>{R(x,y-h,w,h,c);R(x,y-h,1,h,lt(c,.25));for(let j=7;j<h;j+=8){const l=max(2,6*(1-j/h)+2);R(x-1,y-j,w+2,1,no(c,.4));for(const s of [-1,1])L(x+(s>0?w:-1),y-j,x+(s>0?w:-1)+s*l,y-j-l*.8,j%16<8?c:lt(c,.15))}EB(x-1,y-h-4,w+2,6,mix(c,TI,.45))};
const cica=(x,y,r=13,c=V2)=>{EB(x-5,y-11,11,12,MO);N(4,i=>R(x-4,y-9+i*3,9,1,i%2?MA:no(MO,.3)));N(9,i=>{const a=-PI+.1+i/8*(PI-.2);fronda(x,y-10,r,a,(cos(a)>0?1:-1)*.5,i%2?c:lt(c,.12),3)});EB(x-2,y-17,5,8,'#e89a4a');P(x-1,y-15,AM)};
const flor=(x,y,c=LA)=>{R(x,y-4,1,4,V2);R(x-1,y-6,3,3,c);P(x,y-5,AM)};
const piedra=(x,y,w,h,c=RC)=>{pg(c,x-w/2,y,x-w*.42,y-h*.6,x-w*.1,y-h,x+w*.3,y-h*.85,x+w/2,y-h*.3,x+w/2,y);pg(lt(c,.25),x-w*.36,y-h*.55,x-w*.1,y-h+1,x+w*.24,y-h*.8,x-w*.05,y-h*.55);pg(no(c,.25),x+w*.1,y,x+w*.2,y-h*.6,x+w/2,y-h*.3,x+w/2,y);N(3,i=>P(x-w*.3+hs(i,x)*w*.5,y-hs(i,w)*h*.5,no(c,.4)))};
const gen=(x,y,o={})=>{const d=o.d||1,p=o.p||SKINS[0],c=o.c||'#7a9a6a',b=o.b||'#6a7a50',h=o.sit?17:21,T=y-h,q=o.pelo||'#5a3a34',m=d>0?0:1;
 if(o.sit){R(x-(d>0?2:6),y-5,9,3,b);R(x+d*5-m,y-4,2,3,p);R(x+d*5-1,y-1,3,1,MO)}else{R(x-3,y-7,3,4,no(b,.2));R(x+1,y-7,3,4,b);R(x-3,y-3,2,2,no(p,.15));R(x+1,y-3,2,2,p);R(x-3,y-1,3,1,MO);R(x+1,y-1,4-m,1,MO)}
 R(x-3,T+7,7,8,AR);R(x-3+m*5,T+7,2,8,no(AR,.22));R(x+(d>0?1:-2),T+7,2,7,c);R(x-3,T+13,7,1,MA);R(x-2+m*3,T+10,2,2,no(AR,.3));
 if(o.largo)R(x-4+m*7,T+2,2,9,q);EB(x-3,T,7,8,p);R(x-3,T,7,2,q);R(x-3+m*6,T,1,5,q);P(x+(d>0?1:-1),T+4,INK);P(x+(d>0?3:-3),T+4,INK);P(x+d*2,T+6,no(p,.4));if(o.bar)R(x+(d>0?0:-3),T+5,4,3,o.bar);
 if(o.g!==1){R(x-6,T+1,13,1,no(AR,.12));R(x-3,T-2,7,3,LO);R(x-3,T,7,1,o.g||TQ)}
 (o.br||[[-2,6],[2,6]]).forEach((e,i)=>{const a=x+(i?3:-3);L(a,T+8,a+e[0],T+8+e[1],i?c:no(c,.2),2);R(a+e[0],T+8+e[1],2,2,p)});
 if(o.lib){R(x+d*6-2,T+11,5,6,NV);R(x+d*6-2,T+11,5,1,RJ);N(2,i=>R(x+d*6-1,T+13+i*2,3,1,'#a8a090'))}};
const mic=(x,y,o={})=>{const d=o.d||1,c=o.c||'#e8a05a',cl=lt(c,.5),co=no(c,.3),h=o.sit?16:20,T=y-h;tl(co,2,x-d*4,y-3,x-d*8,y-4,x-d*9,y-9,x-d*7,y-12);
 if(o.sit){EB(x-5,y-9,11,9,c);R(x-3,y-2,3,2,cl);R(x+2,y-2,3,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,3,1,cl)}
 R(x-4,T+9,9,h-13,o.t||c);if(o.t)R(x+(d>0?0:-1),T+9,2,h-13,NV);else EB(x-2,T+10,6,6,cl);pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a8a0');P(x+5,T,'#f0a8a0');EB(x-6,T,13,10,c);R(x-1,T,1,3,co);R(x+1,T,1,3,co);
 const e=x+d*2;EB(e-3,T+5,7,4,cl);if(o.z){R(e-4,T+4,3,1,INK);R(e+2,T+4,3,1,INK)}else{R(e-3,T+3,1,2,INK);R(e+3,T+3,1,2,INK)}P(e,T+5,'#d06a6a');if(o.s){R(x-5,T,11,1,no(AR,.12));R(x-3,T-2,7,2,LO)}
 (o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?o.t||c:no(o.t||c,.2),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const cartel=(s,x,y,c='#8a5a3c',f=LO,k=1)=>{const w=tw(s,k)+10,a=rd(x-w/2),h=5*k+7;R(a-1,y-1,w+2,h+2,no(c,.4));R(a,y,w,h,c);R(a,y,w,1,lt(c,.35));N(3,i=>R(a+4+hs(i,x)*(w-14),y+2+i*3,6,1,no(c,.16)));txt(s,x,y+3+(k>1?1:0),f,k,.5)};
const huella=(x,y,c=no(TI,.35),k=1)=>{for(const a of [-1,0,1])pg(c,x-3*k+a*2,y-1,x+a*9*k-2,y+4*k-abs(a)*2*k,x+a*9*k+2,y+5*k-abs(a)*2*k,x+3*k+a*2,y-1);EB(x-4*k,y-4*k,8*k,5*k,c)};
/* ---------- cosas de la calle ---------- */
const V=(k,w,h,f,x,y)=>D(memo(k,()=>draw(w,h,f)),x,y); // pose horneada
const paja=(a,b,c,d,y0,y1,k='#d8b070')=>{const h=y1-y0;for(let j=0;j<h;j++){const u=j/h,x0=rd(a+(c-a)*u),x1=rd(b+(d-b)*u);R(x0,y0+j,x1-x0,1,j%7===6?no(k,.24):u<.3?lt(k,.14):k);R(x1-(x1-x0)*.16,y0+j,(x1-x0)*.16,1,no(k,.18))}N((b-a+d-c)*.5,i=>{const u=hs(i,a),x=c+(d-c)*hs(i,a+1),X=a+(b-a)*((x-c)/(d-c));L(X+(x-X)*u,y0+u*h,X+(x-X)*min(1,u+.16),y0+min(1,u+.16)*h,i%3?no(k,.2):lt(k,.35))});for(let x=c;x<d;x+=3)R(x,y1,2,1+hs(x,3)*4,x%2?k:no(k,.22));R(a-1,y0-2,b-a+2,3,no(k,.35));R(a-1,y0-2,b-a+2,1,lt(k,.3))}; // techo de paja: a, b arriba; c, d en el alero
const tablon=(x,y,w,h,c)=>{R(x,y,w,h,c);for(let i=0;i<w;i+=7){R(x+i,y,1,h,no(c,.24));R(x+i+1,y,1,h,lt(c,.14));P(x+i+4,y+3+hs(i,x)*(h-6),no(c,.35))}R(x,y,w,2,no(c,.3))}; // pared de tablas
const aire=w=>atop(()=>N(4,i=>R(-8,-64+i*15,w+16,64-i*15,'#f0e4b413'))); // velo detrás de lo que se juega
const orla=(x0,x1,c=V2)=>{for(let x=x0;x<x1;x++){const h=2+hs(x,7)*4;R(x,-h,1,h+1,x%3?c:lt(c,.2))}};
const zz=(k,t,x,y)=>{const n=fl(t*1.3)%3;V('z'+k+n,14,20,()=>N(n+1,i=>txt('Z',i*4,14-i*6,NV)),x,y)};

/* == EL PUESTO: la casilla de los guardaparques, la regla para medir visitas y la torre desde donde se vigila todo menos lo que está al lado == */
const T1={w:314,
fondo(w){
 arau(24,0,96,19,ai(V1,.2),ai(MO,.2));arau(178,0,120,26,ai(V1,.25),ai(MO,.25));for(const x of [12,120,150,196,300])mata(x,1,15,ai(V2,.12),7);
 // la casilla: ventana con el del turno noche, puerta y galería
 for(const x of [18,44,72,104]){R(x,-6,5,6,'#6a5048');R(x,-6,2,6,'#8a6c5c')}tablon(16,-46,94,40,'#b8825a');R(12,-8,102,3,MA);R(12,-8,102,1,LO);
 R(24,-36,30,18,'#5e4034');R(26,-34,26,14,'#fff0b0');gen(38,-14,{sit:1,p:SKINS[1],c:'#7a8ac0',br:[null,null].map(()=>[0,4])});R(26,-20,26,1,MO);R(23,-19,32,3,LO);R(39,-34,1,8,MA);R(44,-24,5,4,RJ);R(49,-23,1,2,RJ);
 R(66,-36,18,28,'#5e4034');R(68,-34,14,26,'#5a9a94');R(68,-34,14,1,lt(TQ,.4));R(70,-31,10,8,'#c8ecd8');R(74,-31,1,8,'#5a9a94');P(79,-20,AM);R(63,-6,24,2,'#c8683c');for(let i=0;i<4;i++)R(65+i*6,-5,2,1,AM);
 N(5,i=>{R(90+i%3*6,-38+fl(i/3)*9,5,7,[NV,'#ffe8b0','#c8e0c0'][i%3]);R(91+i%3*6,-36+fl(i/3)*9,3,1,'#a89080')});
 paja(30,96,4,122,-78,-46);R(82,-94,8,20,'#8a7468');R(80,-95,12,3,'#a89080');cartel(NT('GUARDAPARQUES','RANGERS','GUARDA-PARQUES'),58,-58,V1,LO);
 // en el techo, un nido que nadie se anima a mover
 EB(36,-84,20,8,MA);N(8,i=>L(35+i*2.6,-79+i%3,41+i*2.6,-82+i%2*3,i%2?LO:MO));for(const x of [41,46,51])EB(x-2,-87,5,6,NV);
 // botas de la cuadrilla, por tamaño; las últimas son para una pata de cuatro
 for(const [x,h,c] of [[92,5,RJ],[98,7,TQ],[105,9,AM]]){R(x,-8-h,4,h,c);R(x,-10,6,2,no(c,.3));R(x,-8-h,4,1,lt(c,.4))}
 // la regla: cuánto medís al lado de los vecinos
 R(184,-76,4,76,MA);R(184,-76,1,76,LO);R(154,-78,34,64,no(LO,.4));R(155,-77,32,62,'#f4e4bc');for(let y=0;y<60;y+=6)R(155,-17-y,y%12?4:7,1,RJ);
 for(const [h,k,c] of [[21,.5,'#5a7a8a'],[34,.8,'#8a7a4a'],[60,1.2,'#a8583c']]){R(155,-h,32,1,c);for(const a of [-1,0,1])pg(c,175-3*k+a*2,8-h+5*k,175+a*8*k-1,8-h+abs(a)*2*k,175+a*8*k+1,8-h+abs(a)*2*k,175+3*k+a*2,8-h+5*k);EB(175-4*k,8-h+4*k,8*k,5*k,c)}
txt('60',163,-75,RJ);txt('34',163,-41,'#8a7a4a');txt('21',163,-28,'#5a7a8a');
 // la torre: cuatro troncos, cruces, escalera y la garita
 for(const d of [-1,1]){L(238+d*34,0,238+d*19,-92,no(MA,.2),4);L(238+d*22,0,238+d*13,-92,MA,3)}for(const [a,b] of [[-6,-34],[-36,-64],[-66,-90]]){const q=y=>19+15*(1+y/92);L(238-q(a),a,238+q(b),b,MA,2);L(238+q(a),a,238-q(b),b,no(MA,.15),2);R(238-q(b)-2,b,q(b)*2+4,3,no(MA,.25));R(238-q(b)-2,b,q(b)*2+4,1,LO)}
 for(let y=-92;y<0;y+=6)R(232,y,11,2,LO);R(231,-94,2,94,MO);R(242,-94,2,94,MO);
 R(209,-96,58,5,MA);R(209,-96,58,1,NV);R(209,-92,58,1,MO);for(let x=211;x<266;x+=9)R(x,-108,2,12,MA);R(209,-109,58,2,LO);for(const x of [214,260])R(x,-126,3,30,MO);paja(228,248,206,270,-146,-126);
 R(219,-124,1,7,MO);EB(216,-118,7,7,AM);R(218,-112,3,2,no(AM,.4));
 cica(306,1,14,V2);mata(148,1,9,V3);orla(0,w);flor(140,0);flor(212,0,AM);flor(262,0);aire(w)},
vivo(w,t){const n=fl(t*2.2)%2,b=[0,1,2,1][fl(t*.9)%4];
 // el del binocular mira para el otro lado: el vecino le está oliendo el sombrero
 V('vig'+n,26,28,()=>{gen(12,26,{d:-1,p:SKINS[3],c:'#d8e0d0',br:[[-3,-3],[-7,-2]]});R(1,n?9:10,7,4,'#3a3448');R(0,n?9:10,2,4,'#a8dce0')},224,-122);
 V('cuel'+b,76,150,()=>{const c='#8a9a94',y=b*2;tubo([[62,152,13],[60,120,11],[58,88,9],[52,58,7.4],[42,36+y,6.4],[30,28+y,6]],c);atop(()=>N(12,i=>EB(48+hs(i,4)*14,40+i*9,6,8,'#5c706c70')));tubo([[31,28+y,6],[21,28+y,5.6],[12,31+y,4.4]],c);R(8,33+y,14,1,no(c,.45));EB(22,20+y,8,5,lt(c,.15));R(23,26+y,2,3,INK);P(23,26+y,NV);P(10,29+y,no(c,.5));mata(60,151,17,V2,9);mata(50,151,11,V3)},238,-150);
 // el canasto que sube la merienda, con pasajero
 {const k=(sin(t*.7)+1)/2,y=-26-k*46;R(203,-104,1,rd(y+92),LO);V('can',22,26,()=>{mic(11,20,{sit:1,c:'#e8a868'});R(2,15,18,10,'#c08a4c');R(2,15,18,2,LO);N(4,i=>R(4+i*4,18+i%2*3,3,1,no(MA,.3)));L(3,15,11,2,LO);L(19,15,11,2,LO)},192,y-14);R(201,-106,10,2,MO)}
 // se mide en puntas de pie; en el techo, la dueña del nido
 V('med'+n,20,28,()=>{gen(10,26-n,{p:SKINS[2],largo:1,c:RJ,k:1,br:n?[[-3,5],[3,-9]]:[[-3,5],[3,5]]})},188,-26);
 V('nid'+n,30,26,()=>{const c='#c87850';pg(no(c,.2),12,12,24,10,28,20,16,24);EB(9,11,12,12,c);tl(c,3,13,13,11,8,9,6);EB(4,3,8,6,c);pg('#f0c060',5,5,-0,n?8:7,5,8);pg(RJ,9,4,17,0,12,7);P(7,5,INK)},32,-104);
 zz('p',t,50,-46)},
piezas:[{x:119,f:()=>S(32,33,()=>{ // la garita del tiempo: persianas blancas y veleta
 R(0,0,32,3,CREAM);R(0,3,32,2,'#c8683c');R(2,5,28,20,'#ffffff');N(5,i=>{R(4,7+i*4,24,1,'#9ab8c0');R(4,8+i*4,24,1,'#d8ecec')});R(15,5,2,20,'#c8dce0');R(2,5,2,20,'#e84c3c');R(28,5,2,20,'#e84c3c');EB(9,9,14,12,'#3a4a68');EB(10,10,12,10,NV);L(16,15,19,11,RJ,2);for(const x of [3,25]){R(x,25,4,8,'#e84c3c');R(x,25,1,8,'#ff9a80')}R(3,29,26,2,'#a83428')}),pl:[[0,32,33]]}],
obst:[
 {b:'st',x:26,hb:[13,14],f:()=>S(17,18,()=>{pg('#ff7a1c',6,0,10,0,14,15,2,15);pg('#ffb060',6,0,8,0,6,15,2,15);pg(NV,5,5,11,5,12,9,4,9);R(0,15,17,3,'#c8501c');R(0,15,17,1,'#ffb060');huella(8,12,'#8a3010',.35)})}, // cono con huella
 {b:'wk',v:30,n:2,fps:8,x:262,hb:[15,15],f:i=>S(25,19,()=>{const c='#b05ae0',a='#7a34a8';tl(a,3,16,10,21,9,25,5);for(const [x,q] of [[10,0],[15,1]])R(x+((i+q)%2?2:-1),12,4,7,q?a:c);EB(7,5,13,10,c);EB(9,10,8,5,'#ecc8ff');EB(1,3,10,10,c);EB(1,-0,11,8,AM);EB(2,1,6,3,'#fff4b0');R(0,6,12,2,'#e09a2c');R(2,8,2,2,INK);P(2,8,NV);R(0,11,4,1,a);R(12,8,2,2,NV);R(16,7,2,2,NV)})} // cabeza dura con casco: viene a topar
]};

/* == LA GUARDERÍA: a la hora de la salida. Mamaderas por tamaño, bañadera, siesta colgante y un papá que espera en el portón == */
const cola3=(x,y,c,d=-1)=>{const X=v=>x+v*d*-1;tubo([[X(14),y-3,1],[X(8),y-6,2.4],[X(1),y-7,4.6],[X(-5),y-9,3],[X(-8),y-14,2]],c);for(const v of [-3,3])R(X(v)-1,y-4,3,4,no(c,.12));EB(X(-10)-3,y-18,7,5,c);R(X(-10)+d,y-17,1,2,INK)}; // cría de cuello largo, 18 con la cabeza en alto
const tri3=(x,y,c)=>{for(const v of [-3,3])R(x+v-1,y-4,3,4,no(c,.2));EB(x-5,y-10,13,8,c);EB(x-7,y-13,8,9,'#e0a468');EB(x-10,y-10,8,6,c);P(x-8,y-9,INK);R(x-10,y-12,1,3,NV);R(x-7,y-14,1,4,NV);P(x-11,y-7,AM)};
const mamad=(x,y,h,c)=>{const w=max(3,rd(h*.5));R(x,y-h+3,w,h-3,NV);R(x,y-h*.55,w,h*.55,'#fff0c0');R(x,y-h+2,w,2,c);R(x+w/2-1,y-h,2,2,'#e8a080');R(x+w-1,y-h+4,1,h-4,'#d0c4a8')};
const T2={w:316,
fondo(w){
 arbol(20,0,88,25,{c:ai(V2,.15),t:ai(MO,.15),cu:3});arau(236,0,112,24,ai(V1,.25),ai(MO,.25));for(const x of [130,164,206,246,300])mata(x,1,16,ai(V2,.14),7);
 // el galpón de las mamaderas
 for(const x of [16,62,108]){R(x,-48,4,48,MO);R(x,-48,1,48,MA)}tablon(20,-46,88,40,'#a8785a');R(20,-6,88,6,'#7a5a4a');R(20,-6,88,1,LO);
 for(const [y,h,n] of [[-30,9,8],[-17,8,4]]){R(22,y,n*6+4,2,LO);R(22,y+2,n*6+4,1,MO);N(n,i=>mamad(24+i*6,y,h,[RJ,TQ,AM,V3][i%4]))}for(const [x,h,c] of [[25,19,RJ],[37,15,TQ],[47,11,AM]])mamad(x,-6+4,h-2,c);
 R(76,-34,28,28,'#8a9ca0');R(76,-34,28,2,'#c8dce0');R(76,-34,5,28,'#b0c4c8');R(98,-34,6,28,'#64787c');for(const y of [-26,-12])R(76,y,28,1,'#64787c');EB(85,-24,10,10,NV);L(90,-19,93,-22,RJ);R(71,-13,5,2,'#8a9ca0');R(71,-13,2,4,'#8a9ca0');R(86,-52,6,18,'#8a9ca0');
 paja(28,98,6,120,-76,-48,'#c8a468');cartel(NT('GUARDERÍA','NURSERY','CRECHE'),64,-60,'#c8683c',NV);
 // la torre del molino, con su caño a la bañadera
 for(const d of [-1,1])L(216+d*11,0,216+d*3,-116,'#8a7a6c',2);for(let y=-12;y>-104;y-=18){const q=v=>3+8*(1+v/116);L(216-q(y),y,216+q(y-18),y-18,'#a89880');L(216+q(y),y,216-q(y-18),y-18,'#7a6a5e')}
 // la siesta: hamacas de hoja colgadas entre dos postes
 for(const x of [178,246]){R(x,-56,4,56,MA);R(x,-56,1,56,LO);EB(x-1,-59,6,5,AM)}TL([[180,-52],[196,-48],[213,-47],[230,-48],[247,-52]],LO,1);
 for(const [x,c,k] of [[192,'#c88a78',0],[213,'#8ab0a0',1],[234,'#c8b070',0]]){L(x-9,-34,x-4,-48,LO);L(x+9,-34,x+4,-48,LO);EB(x-7,-41,12,8,c);EB(x+1,-42,8,7,c);R(x+4,-39,3,1,INK);pg(k?V3:V2,x-11,-36,x+11,-36,x+7,-29,x,-27,x-7,-29);R(x-10,-36,20,1,V4)}
 // el corral: palos cruzados, bañadera de lata y el portón
 for(let x=122;x<250;x+=14){R(x,-17,3,17,MA);R(x,-17,1,17,LO)}for(const y of [-14,-7]){R(122,y,128,2,MA);R(122,y,128,1,LO)}
 tri3(188,-1,'#a88a9a');
 for(const x of [252,298]){R(x,-70,5,70,MO);R(x,-70,2,70,MA);EB(x-2,-76,9,9,NV);EB(x,-75,4,4,'#ffffff')}pg('#c8683c',246,-66,309,-66,305,-52,250,-52);R(246,-66,63,1,'#f0a878');txt(NT('SALIDA','WAY OUT','SAÍDA'),278,-61,NV,1,.5);
 // la fila de padres: el tricera con la mochila del nene colgada del cuerno
 orla(0,w);flor(118,0,AM);flor(244,0);mata(312,1,10,V3);aire(w)},
vivo(w,t){const n=fl(t*2.6)%2,m=fl(t*7)%4,q=fl(t*1.1)%2;
 // el molino que saca agua para la bañadera
 V('mol'+m,48,48,()=>{N(8,i=>{const a=i*PI/4+m*PI/16,c=i%2?NV:'#e8785a';pg(c,24+4*cos(a),24+4*sin(a),24+21*cos(a-.16),24+21*sin(a-.16),24+21*cos(a+.24),24+21*sin(a+.24));L(24,24,24+21*cos(a-.16),24+21*sin(a-.16),MA)});EB(20,20,9,9,MA);EB(22,22,4,4,AM)},192,-140);
 // la bañadera: espuma, patito y el que odia el jabón
 V('ban'+n,44,30,()=>{EB(17,4+n,12,10,'#b8a070');EB(11,6+n,9,7,'#c8b080');P(13,9+n,INK);R(12,12+n,4,1,no(MA,.2));N(3,i=>pg(NV,18+i*4,6+n,20+i*4,2+n,22+i*4,6+n));EB(6,14,32,10,'#a8c4c8');R(4,16,36,11,'#a8c4c8');R(4,16,36,2,'#e0f0f0');R(34,18,6,9,'#7a9aa0');R(8,27,4,2,MO);R(32,27,4,2,MO);N(9,i=>EB(5+i*4,12+(i+n)%2*2,6,6,NV));EB(29,8-n,7,5,AM);EB(33,5-n,4,4,AM);P(37,7-n,LA)},200,-29);
 // la mamadera de las cinco
 V('mam'+n,34,28,()=>{gen(10,27,{p:SKINS[4],largo:1,c:'#d8e0d0',br:[[3,3],[8,2]]});pg(NV,17,13+n,25,17+n,23,21+n,15,17+n);pg('#e8a080',25,18+n,28,20+n,24,20+n)},18,-28);
 V('cri'+n,30,22,()=>cola3(16,22-n,'#a0b878'),46,-23);
 // el papá: 34 de alto, mochila rosa en el cuerno, mueve la cabeza cuando ve al suyo
 V('pap'+q,62,42,()=>{const c='#8a94a8';for(const x of [24,46])pata(c,.3,x,24,5,x,33,4,x,38,3.6);tubo([[61,30,1],[54,24,4],[44,19,10],[32,18,11],[24,20,8]],c);EB(30,26,20,5,lt(c,.3));for(const x of [29,51])pata(c,.05,x,24,5.6,x,33,4.4,x,38,4);g.translate(0,q);EB(12,1,18,24,'#c07850');EB(14,3,14,20,'#e0a468');N(6,i=>EB(15+i*2,4+i%2*4,3,4,'#b86a48'));tubo([[20,17,6.5],[13,20,5.5],[7,23,3.2]],c);pg(LO,3,21,9,20,8,27,4,28);R(7,27,8,1,no(c,.4));pg(NV,13,13,4,3,17,11);pg(NV,7,19,5,13,11,18);R(13,16,2,3,INK);P(13,16,NV);L(7,6,5,12,'#c8507a');L(7,6,10,12,'#c8507a');R(2,12,11,9,'#e8709a');R(2,12,11,3,'#f8a8c0');R(5,16,5,4,'#c8507a')},257,-41);
 zz('s',t,198,-64);zz('t',t+1.2,238,-64)},
piezas:[{x:117,f:()=>S(56,54,()=>{ // carro lechero: tarros abajo, cajón de repasadores arriba
 R(0,24,56,3,CREAM);R(0,27,56,1,'#1a5a7a');for(let i=0;i<4;i++){const x=3+i*13;R(x+3,28,5,3,'#e8f8f8');R(x,31,11,15,'#b8d8e0');R(x,31,3,15,'#f0ffff');R(x+9,31,2,15,'#7aa0b0');R(x,36,11,2,'#3aa0d8')}R(0,43,56,5,'#2a8ac0');R(0,43,56,1,'#8ad4f4');for(const x of [6,40]){EB(x,42,12,12,'#3a3448');EB(x+3,45,6,6,AM)}
 R(20,2,30,22,'#ff8a5a');for(let x=20;x<50;x+=6)R(x,3,3,21,'#ffc09a');R(20,20,30,4,'#c8502c');EB(27,7,16,11,NV);cola3(36,17,'#4ab870');R(18,0,34,3,CREAM);R(18,3,34,1,'#a83c1c')}),pl:[[0,56,30],[18,52,54]]}],
obst:[
 {b:'wk',v:24,n:2,fps:5,x:232,hb:[16,14],f:i=>S(26,20,()=>{const c='#7ad03a',a='#4a9a1c';tl(a,3,18,12,23,14,26,11);EB(7,7,15,10,c);EB(9,7,9,4,'#c0f07a');for(const [x,q] of [[8,0],[17,1]])R(x+((i+q)%2?2:-1),15,4,5,q?a:c);pg(NV,12,10,22,9,21,16,15,16);R(16,11,3,1,'#a8c8e8');tl(c,4,9,11,6,7,5,4);EB(1,0,9,8,c);R(4,2,2,3,INK);P(4,2,NV);EB(-0,5,4,4,'#ff5a8a');R(0,6,1,2,NV)})}, // gatea con pañal y chupete
 {b:'st',x:90,hb:[13,14],f:()=>S(18,18,()=>{for(const [y,x,w,c] of [[13,0,18,'#e83c5c'],[9,2,14,'#ffa82c'],[5,3,12,'#38b8e8']]){EB(x,y,w,5,c);R(x+3,y+1,w*.4,1,NV)}EB(6,0,6,6,'#b05ae0');P(8,1,NV)})} // aros para apilar
]};

/* == LA ORILLA: peñones llenos de nidos y un muelle donde se pesca en fila, con caña o con pico == */
const penon=(x,h,w,s)=>{for(let y=0;y<h;y++){const u=y/h,l=fl((h-y)/9),q=w/2*(.62+.38*u)*(1+.1*(hs(l,s)-.5))+(y<4?y-4:0),X=x+3*sin(l+s);for(let i=-rd(q);i<q;i+=2){const v=i/q+(hs(fl(i/6),l+s)-.5)*.5;R(X+i,y-h,min(2,q-i),1,(h-y)%9<1?'#6a6460':v<-.45?'#c4b698':v<.15?'#a4967c':v<.6?'#857866':'#645c56')}}N(8,i=>EB(x-w*.3+i*w*.08,-h-2+hs(i,s)*3,8,5,i%2?V2:V3))}; // peñón de capas
const repisa=(x,y,w)=>{pg('#857866',x-w/2,y,x+w/2,y,x+w*.3,y+5,x-w*.3,y+5);R(x-w/2,y-1,w,2,'#d4c8a8');EB(x-6,y-5,13,6,MA);N(5,i=>L(x-6+i*2,y-1,x-3+i*2,y-4,i%2?LO:MO))};
// pterosaurio parado, 18 de alto: d lado, o.pez, o.cana
const ptero=(x,y,o={})=>{const d=o.d||1,c=o.c||'#b87058',X=v=>x+v*d,p=(k,...l)=>pg(k,...l.map((v,i)=>i%2?y+v:X(v)));p(no(c,.28),-2,-10,-9,-3,-7,0,1,-5);p(lt(c,.25),0,-10,-5,-2,-2,0,3,-6);for(const v of [-1,2])R(X(v),y-3,1,3,AM);EB(x-3,y-12,7,9,c);R(X(1)-1,y-9,3,5,lt(c,.45));L(x,y-11,X(2),y-15,c,3);EB(X(3)-3,y-18,7,6,c);p('#f0c060',5,-17,14,-14,5,-13);p(RJ,1,-17,-6,-21,0,-14);R(X(4)-(d<0?1:0),y-16,2,2,INK);if(o.pez){p('#a8d0e0',10,-16,14,-11,11,-10,9,-13);P(X(11),y-12,INK)}};
const cana=(x,y,X,Y,b)=>{L(x,y,X,Y,MA);R(X,Y,1,b-Y,'#ffffffb0');R(X-1,b,3,3,RJ);R(X-1,b,3,1,NV)};
const T3={w:320,
fondo(w){
 // la laguna y la otra orilla, cerradas por los dos peñones
 const A=x=>-34-2*hs(x>>2,3)+18*max(0,1-min(x-4,w-6-x)/26)**2;for(let x=8;x<w-10;x++){const y=rd(A(x));R(x,y-4,1,6,ai(V2,.2));for(let j=y+2;j<1;j++)R(x,j,1,1,j<y+7?'#d4e4bc':j<y+14?'#98ccb8':j<y+24?'#64aca4':'#3e8a8c')}N(20,i=>junco(14+i*15,-34,10+hs(i,2)*16));
 N(48,i=>R(20+hs(i,5)*(w-60),-29+hs(i,6)*27,5+hs(i,7)*12,1,i%3?'#e8f4d8b0':'#2c747a90'));
 penon(50,112,58,1);penon(276,84,54,6);penon(100,34,26,9);
 for(const [x,y] of [[36,-78],[64,-58],[40,-34],[264,-52],[288,-32]])repisa(x,y,26);EB(44,-119,16,7,MA);EB(268,-91,18,7,MA);
 for(const [x,y] of [[36,-79],[64,-59],[288,-33],[40,-35]])for(const v of [-3,1])EB(x+v,y-6,4,5,NV);
 // manchas de guano y una cuerda para la que cuenta pichones
 for(const [x,y] of [[30,-74],[70,-54],[256,-48]])N(3,i=>R(x+i*4,y+4,2,5+hs(i,x)*9,'#f0ecd8c0'));R(54,-110,1,56,LO);R(51,-112,7,3,MO);
 // el muelle, con pilotes y reflejos
 for(let x=126;x<232;x+=20){R(x,-16,4,16,MO);R(x,-16,1,16,MA);R(x-1,-2,6,1,'#e8f4d8')}R(118,-20,122,4,MA);R(118,-20,122,1,NV);for(let x=122;x<240;x+=8)R(x,-19,1,3,MO);
 for(const x of [152,212])R(x,-66,2,46,MA);R(140,-76,86,14,no('#3a7a84',.4));cartel(NT('PESCA: 2 POR PICO','FISH: 2 PER BEAK','PESCA: 2 POR BICO'),183,-75,'#3a7a84',NV);pg('#d88a5a',150,-86,216,-86,226,-76,140,-76);N(6,i=>pg(NV,146+i*13,-76,152+i*13,-86,158+i*13,-86,153+i*13,-76));
 for(let i=0;i<3;i++){const x=160+i*18;L(x,-62,x,-57,'#8a9490');pg(['#e89a7a','#a8c8d8','#e8c86a'][i],x-2,-57,x+3,-57,x+4,-50,x+1,-46,x-2,-50);pg(['#c87858','#7aa0b8','#c8a044'][i],x-2,-43,x+1,-47,x+4,-43)}
 // un bote dado vuelta que ahora es casa y las cañas de repuesto
 orla(0,24);orla(296,w);mata(8,1,13,V2);mata(312,1,13,V2);piedra(26,1,24,10,'#a4967c');piedra(292,1,26,12,'#a4967c');cica(306,0,12,V3);
 R(18,-1,284,2,LO);aire(w)},
vivo(w,t){const n=fl(t*2)%2,b=rd(sin(t*2)),k=(t*.24)%1;
 // la fila del muelle: dos gatos, una nena, el que pesca con caña y el que ya tiene lo suyo
 V('fil'+n,122,40,()=>{const y=39;gen(12,y,{p:SKINS[2],c:TQ,br:[[3,3],[7,2]]});mic(38,y,{c:'#b8b0b0',s:1,br:[[7,12],[9,11]]});ptero(62,y,{c:'#a87a90'});gen(86,y-0,{p:SKINS[0],g:1,largo:1,c:RJ,pelo:'#c87838',d:-1,br:[[-6,n?-3:3],[4,3]]});ptero(106,y,{d:-1,pez:1})},118,-59);
 for(const [x,X,i] of [[137,148,0],[165,174,1],[192,201,2]])cana(x,-30,X,-42+(i===1&&n?2:0),-12+(i%2?b:-b));
 // pichones que piden, y la que los cuenta colgada de la soga
 V('pic'+n,20,12,()=>N(3,i=>{const x=3+i*6,o=(i+n)%2;EB(x-2,6-o,6,6,'#d8987c');EB(x-2,2-o,5,5,'#d8987c');P(x,4-o,INK);if(o){pg(AM,x+2,1,x+6,-1,x+3,4);pg(RJ,x+2,3,x+5,3,x+2,5)}}),43,-128);V('pic'+(1-n),20,12,()=>{},258,-100);
 V('cue'+n,26,28,()=>{gen(12,26,{p:SKINS[1],lib:1,br:[[-4,-6],[5,4]]});R(8,17,10,2,RJ)},50,-82+n);
 V('ma1',34,24,()=>ptero(14,23,{pez:1,c:'#b86a50'}),264,-111);V('ma2',34,24,()=>ptero(20,23,{d:-1,c:'#a87a90'}),244,-75);
 // el que se zambulle: planea, cae en picada y sube con la cena
 {const a=k<.45?0:k<.6?1:k<.66?2:3,x=k<.45?134+k*220:k<.66?233+(k-.45)*40:241+(k-.66)*150,y=k<.45?-118-6*sin(k*14):k<.66?-118+((k-.45)/.21)**2*88:-30-(k-.66)*260,c='#b86a50';
  if(a===2)V('sal',30,14,()=>{N(7,i=>R(3+i*4,abs(i-3)*2,2,5,NV));EB(4,9,22,5,'#e8f8f0')},226,-22);else V('zam'+a+(a===3?n:0),44,30,()=>{if(a===1){pg(no(c,.2),20,2,8,0,16,16);pg(c,22,2,36,2,24,16);EB(16,6,9,14,c);pg('#f0c060',17,20,24,20,22,29);pg(RJ,16,19,13,11,20,14);P(20,19,INK)}else{const u=a===3&&n?6:0;pg(no(c,.25),20,12,2,3+u*1.6,12,16);pg(c,18,12,42,2+u*2,28,17);EB(15,11,15,6,c);pg('#f0c060',30,11,40,14,30,15);pg(RJ,28,11,20,6,27,14);R(30,12,1,1,INK);if(a===3)pg('#a8d0e0',37,13,42,19,38,20,35,15)}},x-22,y-14)}},
piezas:[{x:70,f:()=>S(50,30,()=>{ // la red puesta a secar en su bastidor: rebota
 R(0,0,50,3,CREAM);R(0,3,50,3,'#ff6a4a');R(0,5,50,1,'#b83c2c');for(const x of [0,45]){R(x,6,5,24,'#e8a04c');R(x,6,1,24,'#ffd890');R(x+4,6,1,24,'#a8642c')}for(let i=0;i<40;i++){const y=6+rd(9*sin(PI*i/39));if(i%4===0)R(5+i,6,1,y-6,'#48c0d8');R(5+i,y,1,2,'#48c0d8')}for(let j=9;j<15;j+=4)for(let i=0;i<40;i++)if(j<6+9*sin(PI*i/39))P(5+i,j,'#a8ecf8');for(const x of [10,24,36])EB(x,10+(x===24?5:2),6,6,AM);R(5,24,40,3,'#a8642c');R(5,24,40,1,'#ffd890')}),pl:[[0,50,30,'b']]},
 {x:246,f:()=>S(54,52,()=>{ // cajones de pescado con hielo y la heladera
 R(0,24,54,3,CREAM);R(0,27,54,1,'#1c5a8a');R(1,28,52,24,'#3a8ad8');R(1,28,52,2,'#a0d8ff');R(47,28,6,24,'#2460a0');for(const y of [35,43])R(1,y,52,1,'#2460a0');R(9,32,32,15,NV);pg('#ff7a4a',14,39,20,35,29,36,36,33,36,45,29,42,20,43);P(18,38,INK);
 R(20,3,30,21,NV);R(20,3,4,21,'#ffffff');R(45,3,5,21,'#a8c8d8');N(6,i=>EB(23+i*4,3+i%2*2,6,6,i%2?'#c8f0ff':'#8ad4f0'));R(20,12,30,4,'#e8445a');R(33,18,5,3,'#8aa4b0');R(18,0,34,3,CREAM);R(18,3,34,1,'#5a8aa0');for(const [x,c] of [[3,'#ffb03c'],[10,'#f0688a']]){pg(c,x,20,x+4,17,x+8,20,x+4,24);P(x+2,20,INK)}}),pl:[[0,54,28],[18,52,52]]}],
obst:[
 {b:'hp',n:2,v:24,bh:15,per:.85,x:178,hb:[15,12],f:i=>S(22,16,()=>{const c='#ff8a1c';g.translate(0,i?0:2);pg(c,15,6,21,i?0:3,20,i?10:13);EB(1,2,17,11,c);EB(3,3,11,4,'#ffd070');pg('#d8501c',8,2,12,-1,14,3);pg('#d8501c',8,12,12,15,13,11);R(10,4,2,7,NV);EB(3,4,5,5,NV);R(4,5,2,3,INK);R(0,8,3,2,'#c83c1c')})}, // el que se escapó del cajón
 {b:'rl',n:8,v:33,fps:10,x:70,f:i=>memo('boy',()=>giro(8,(u,v,r)=>r<8?'#3a3448':r<16?AM:((Math.atan2(v,u)+7)*4/PI&1)?'#e8304c':NV))[i]} // boya
]};

calleSecreta(49,{tramos:[T1,T2,T3],cruce:{t:'fija',n:2,alto:0,id:'cal',f:w=>S(w,146,()=>{ // balsa de troncos sobre calabazas, atada a sus estacas
 for(const x of [4,w-8]){R(x,8,4,138,'#8a5a3c');R(x,8,1,138,'#c08a5c');N(19,i=>R(x-1,16+i*7,6,2,LO))}
 const n=max(3,rd(w/12));N(n,i=>{const x=i*w/n,q=w/n;R(x,3,q,9,i%2?'#c8804c':'#b87040');EB(x+1,4,q-2,8,'#f0c890');EB(x+q*.3,6,q*.4,4,'#b87040')});R(0,0,w,3,CREAM);R(0,3,w,1,'#7a4a30');for(const x of [w*.22,w*.72]){R(x,0,3,13,LA);R(x,0,3,1,NV)}
 N(w>70?3:2,i=>{const k=w>70?3:2,x=w*(i+.5)/k;EB(x-7,12,14,12,'#e88a2c');EB(x-5,13,6,8,'#ffc060');R(x+2,13,1,10,'#b85c1c');R(x-1,11,3,3,V2)})})}});
}

camino(49, { st: 'valleDino', say: ['EL VALLE DE LOS DINOSAURIOS', 'DINOSAUR VALLEY', 'O VALE DOS DINOSSAUROS'], cartel: [['EL VALLE', 'THE VALLEY', 'O VALE'], '#2c5a48', '#f0d8a0', '#f06a3a'], base: '#5a9a8c', bajo: '#38283a',
  salida: () => RK.salida({ wall: '#e8d4a4', line: '#c8ac78', cap: '#4a8a54', capS: '#2c5a48', frame: '#fff0d0', door: '#8a4a34', plain: 1 }),
  p: .92, max: 4, secs: 32, aire: 1.1, inicio: 'campamento', final: 'puente', mazo: ['nidos', 'pantano', 'helechos', 'geiseres', 'cascada', 'osamenta'], foto: ['helechos', 60], ...DIN });

