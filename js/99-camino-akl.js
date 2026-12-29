'use strict';
/* ============ Auckland:volcanes_y_velas ============ */
{
const AKL = { esc: {} };
/* Auckland (a): la luz del camino, el golfo con Rangitoto y la ciudad que se acerca (lejos), el bosque de kauris (inicio), el puerto de noche (final) y su muelle (cola). */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),cp=clamp,ho=(k,w,h,f)=>memo(k,()=>draw(w,h,f)),N=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k);
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),md=(a,b)=>((a%b)+b)%b,rz=Math.sqrt;
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+3.9)*43758.5453;return q-fl(q)};
const al_=v=>{g.globalAlpha=v};
const sua=u=>{u=cp(u,0,1);return u*u*(3-2*u)};
const CR='#fff6dc',NU='#fffdf4',MA='#8a6048',MO='#54404c',RJ='#d83a40',AM='#f8c848',TQ='#3a98a0',PL='#c8e0d0',LU='#ffe0a0',HI='#34466c',HV='#4a8a58',HO='#2f6a4e',G0='#e8954a',G1='#5a5468',G2='#f4e6d0',G3='#a89cac';
const sh=(c,k=.24)=>mix(c,'#3a4478',k);
const OP='globalCompositeOperation',encima=f=>{const q=g[OP];g[OP]='source-atop';f();g[OP]=q}; // tiñe solo lo ya pintado
const aire=(w,c)=>encima(()=>R(-24,-210,w+48,300,c));

const $0='#ffffff',$1='#fff0b0',$2='#d8e8ff',$3='#ffd890',$4='#d4e4b4',$5='#7c5848',$6='#6c4c48',$7='#5c4448',$8='#8c6450',$9='#f0a050',$a='#6c7ca4',$b='#4c5c88',$c='#6c80a8',$d='#c8d0e0',$e='#8c9cc0',$f='#f0a8a0',$g='#ecd0a8',$h='#5c6c94',$i='#f08c70',$j='#a8d0dc',$k='#ff7048';
/* -- la luz de todas las escenas. Llamar al final de vivo: AKL.luz('id', escena, t, LB).
Durazno al ocaso y azul de noche (siluetas horneadas, sin las piezas). LB: focos [x,y,color] que titilan de noche.
escena.lu: [[x,y,w,h,redondo,'c0']] lo que sigue encendido (y cuánto); halo: [[x,y,radio,color]]; osc: cuánto oscurece (.62); soloDeco: no teñir el piso -- */
let AV=0;
AKL.noche=()=>sua((AV-.42)/.32); // 0 de día, 1 de noche: para teñir lo que vuela sobre el cielo
// el muelle está pintado de noche: de día se le aclara el agua
const deDia=(id,w)=>{const k=1-AKL.noche(),cv=ho('dia'+id,w,190,()=>{GRAD(0,0,w,90,['#7cd0d0','#48acb4','#2c84a0'],12);R(0,90,w,100,'#2c7c98');N(w/3,i=>R(hs(i,91)*w,4+hs(i,92)*80,4+hs(i,93)*8,1,'#b8f0e8a0'))});if(k>.01){al_(k*.46);D(cv,0,18);al_(1)}};
AKL.luz=(id,e,t,LB=[])=>{const K='camT'+z+'akla_'+id,n=sua((AV-.42)/.32),ro=sua((AV-.16)/.24)*(1-n)*.16,cu=(q,f)=>{if(q>.01){al_(q);f();al_(1)}};
const sil=(k,c)=>cache(K+k,()=>{const T=SC.get('camT'+z+id),up=T?T.up:196,cv=draw(e.w+48,up+190,()=>{if(T)D(T,0,0);g.translate(24,up);if(!T)e.fondo(e.w);N(e.w,x=>{const y=-rd(perfilE(e,x+.5));e.soloDeco?g.clearRect(x,y,1,190):R(x,y,1,190,'#000000')});
g[OP]='source-atop';R(-24,-up,e.w+48,up+190,c);g[OP]='destination-out';for(const p of e.piezas||[]){const q=p.f();D(q,p.x,1-q.height-rd(perfilE(e,p.x+q.width/2)))}if(k==='n')for(const [a,b,w,h,o,al] of e.lu||[])(o?EB:R)(a,b,w,h,'#000000'+(al||'c0'));g[OP]='source-over'});cv.up=up;return cv});
const a=sil('r','#ff8a70'),b=sil('n','#0a1452');cu(ro,()=>D(a,-24,-a.up));cu(n*(e.osc||.62),()=>D(b,-24,-b.up));
const ha=cache(K+'h',()=>draw(e.w+20,220,()=>{g.translate(10,200);for(const [x,y,c] of LB){EB(x-5,y-5,12,12,c+'18');EB(x-2,y-2,6,6,c+'40')}for(const [x,y,r,c] of e.halo||[])for(const m of [1,.8,.6,.42,.26])EB(x-r*m,y-r*m,r*m*2,r*m*2,(c||LU)+'10')}));cu(n,()=>D(ha,-10,-200));
if(LB.length)for(const q of [0,1]){const c=cache(K+'b'+q,()=>draw(e.w,200,()=>{g.translate(0,200);LB.forEach(([x,y,c],i)=>{if(i%2===q){R(x-1,y,4,2,c);R(x,y-1,2,4,c);R(x,y,2,2,'#fffdf0')}})}));if(q===fl(t*2.2)%2)cu(n,()=>D(c,0,-200))}};
/* -- lejos: alba de miel, mañana limpia, ocaso y noche. Todo horneado con las cuatro luces -- */
const LZ=[
{ci:['#58a4d4','#88c4dc','#bcdcd8','#f4e2b8','#ffd494'],n:[NU,'#ffeccc','#e8c8b0'],ve:'#f0dcb8',ag:['#fce4b4','#84c0c0','#3a8c9c'],br:'#fff6d0',ra:['#7ca0a8','#5c8498'],co:['#a4cc78','#78ac68','#4c8468'],ca:'#fff0d8',te:'#c88470',lu:'#8ca0b0',ed:['#94b0bc','#7898ac','#dce8e0'],pj:'#4c6484',so:'#fff8dc',k:.34},
{ci:['#3a94d0','#64b4e0','#98d4ea','#c4eaec','#e6f4e0'],n:[$0,'#e8f4f4','#b8d4e0'],ve:'#c4e4e4',ag:['#b4e4e0','#4cacb4','#2c8494'],br:'#f0fff8',ra:['#5c9498','#447888'],co:['#9cd064','#6cb058','#408860'],ca:$0,te:'#d0705c',lu:'#7c9cb4',ed:['#80a8bc','#6490ac','#e4f4f0'],pj:'#44648c',so:'#ffffe8',k:.26},
{ci:['#40509c','#8068ac','#cc7ca4','#f8a080','#ffd488'],n:['#ffd8b0','#f4a094','#a868a0'],ve:'#e8a090',ag:['#ffcc88','#c08494','#4c6090'],br:$1,ra:['#8c6890','#68548c'],co:['#a89c68','#7c7c6c','#54587c'],ca:'#ffe0b8',te:'#a85868',lu:'#ffe49c',ed:['#94749c','#745c90','#ffc498'],pj:'#4c3c70',so:'#fff0b8',k:.3},
{ci:['#0c1638','#14224c','#1c3060','#2c4a78','#4c6c90'],n:['#5c7498','#3c5280','#283c68'],ve:'#2c4870',ag:['#5c7c98','#1c3c64','#102448'],br:'#a0c8d8',ra:['#2c4468','#223658'],co:['#2c5460','#244658','#1a3048'],ca:'#5c7090',te:'#4c4668',lu:LU,ed:['#2c4470','#22365c','#5c80a8'],pj:'#0c1430',so:$0,k:.2}];
const mezc=(a,b,k)=>typeof a==='number'?a+(b-a)*k:typeof a==='string'?mix(a,b,k):Array.isArray(a)?a.map((v,i)=>mezc(v,b[i],k)):Object.fromEntries(Object.keys(a).map(q=>[q,mezc(a[q],b[q],k)]));
const fase=v=>v<.3?cp((v-.05)/.22,0,1):v<.6?1+cp((v-.36)/.2,0,1):2+cp((v-.62)/.18,0,1);
const alt=()=>H>W,hzD=()=>GY-(alt()?72:52);
const estre=(x,y,r,c)=>{EB(x-r-2,y-r-2,r*2+5,r*2+5,c+'24');R(x-r,y,r*2+1,1,c);R(x,y-r,1,r*2+1,c);if(r>1)R(x-1,y-1,3,3,c);P(x,y,$0)};
const cielo=(q,n)=>draw(W,H,()=>{const h=hzD();GRAD(0,0,W,h,q.ci,24);R(0,h,W,H,q.ag[2]);if(n===2)N(20,i=>P(hs(i,31)*W,hs(i,32)*h*.3,'#e8c8e0'));
if(n===3){N(alt()?230:120,i=>{const u=hs(i,33),y=(u*.95)*h,x=md(hs(i,34)*W+(i%2?0:(y*.7)),W);P(x,y,['#8ca4cc','#b8cce8','#6c84b4','#fff4e0'][i%4])});N(110,i=>{const y=hs(i,35)*h*.8,x=W*.95-y*(alt()?.35:1.1)+(hs(i,36)+hs(i,37)-1)*30;P(x,y,'#a8bce040')})}});
// la Cruz del Sur, con sus dos estrellas guía. Va delante de las nubes
const cruz=()=>ho('cruz'+alt(),110,70,()=>{const s=alt()?1.5:1.1;for(const [a,b,r,c] of [[2,-15,2,'#ffd8b0'],[-2,14,3,$2],[-11,1,2,$2],[9,-5,2,'#e8f0ff'],[5,3,0,'#ffe0b8'],[-31,13,2,$2],[-47,17,3,'#ffe8b8']])r?estre(rd(80+a*s),rd(32+b*s),r,c):P(80+a*s,32+b*s,c)});
// la nube larga y blanca: Aotearoa. Una sola, tendida de punta a punta sobre el golfo
const NQ=720,nubeL=q=>draw(NQ,60,()=>{const f=(x,s)=>{const a=x/NQ*2*PI;return sin(a*2+s)*3+sin(a*5+s*2)*2.4+sin(a*11+s)*1.6+abs(sin(a*9+s*3))*3};
N(NQ,x=>{const a=x/NQ*2*PI,gr=11+4*sin(a+1)+3*sin(a*3),T=rd(26-gr*.8-f(x,.6)),b=rd(33+gr*.25+sin(a*4)*1.5);R(x,T,1,b-T,q.n[0]);const m=rd(T+(b-T)*.52+sin(a*13)*1.6+sin(a*7)*1.4);R(x,m,1,b-m,q.n[1]);R(x,b-2-(x>>3)%2,1,3,q.n[2])});
N(34,i=>{const x=hs(i,41)*NQ,w=30+hs(i,42)*60,y=rd(i%3?37+hs(i,43)*12:8+hs(i,43)*7);for(const d of [-NQ,0])R(x+d,y,w,1+i%2,q.n[i%3?2:0]+(i%3?'a0':'d0'))})});
const nubes=q=>draw(540,hzD(),()=>{const h=hzD(),n=alt()?9:3;N(n,i=>{const x=rd((i*211+hs(i,2)*60)%540),y=rd(6+(i+.3)/n*(h-(alt()?96:70))),w=rd(30+hs(i,3)*46);for(const d of [-540,0])N(2+i%3,j=>{const a=rd(hs(i,j+4)*w*.4),b=rd(hs(i,j+8)*w*.4);R(x+d+a,y+j*2,w-a-b,2,q.n[j<1+i%2?0:1]);R(x+d+a+6,y+j*2+2,(w-a-b)*.5,1,q.n[1+j%2])})})});
// Rangitoto: ancho, parejo, con la cumbre de tres lomitas. Se parece a sí mismo desde todos lados
const rang=x=>{const a=abs(x)/186;return a>1?0:30*(1-a)**1.2+11*max(0,1-abs(x)/36)**.8+(abs(x)<9?-1.4:0)+(abs(x+15)<5?1:0)+(abs(x-16)<5?1:0)};
const golfo=q=>draw(700,190,()=>{g.translate(0,50);GRAD(0,0,700,84,q.ag,14);R(0,84,700,60,q.ag[2]);R(0,0,700,1,q.br);
const c=mix(q.ra[0],q.ve,.16),o=mix(q.ra[1],q.ve,.08);for(let x=-188;x<=188;x++){const h=rd(rang(x));if(h<1)continue;for(let y=0;y<=h;y++){const f=x+(h-y)*.9+4*sin(y*.5+x*.05)-6;P(370+x,y-h,f>5?o:f>0?((x+y)%2?o:c):c)}R(370+x,-h,1,1,mix(c,q.br,x>20?.12:.4));if(hs(x,8)>.6)P(370+x,-h*hs(x,9),mix(c,q.br,.22));P(370+x,1,mix(q.br,q.ag[0],.3))}
N(260,i=>{const y=2+hs(i,51)**1.4*90;R(hs(i,52)*690,y,2+y*.12+hs(i,53)*4,1,mix(q.ag[1],i%3?q.br:q.ag[2],.2+hs(i,54)*.4))})});
// conos verdes con su cráter de pasto, casas blancas al pie y ovejas arriba
const CQ=660,conos=(q,n)=>draw(CQ,150,()=>{g.translate(0,70);const cono=(X,b,w,h,cr,k)=>{const v=c=>mix(c,q.ve,k),c=q.co.map(v);for(let x=-w;x<=w;x++){const a=abs(x)/w;let y=h*(.5+.5*cos(PI*a**.92));if(cr&&abs(x)<cr)y-=(1-(x/cr)**2)*h*.17;const T=rd(b-y);for(const d of [-CQ,0,CQ]){const xx=X+x+d;if(xx<0||xx>=CQ)continue;R(xx,T,1,b-T+2+rd(4*rz(1-a*a)),c[1]);R(xx,T,1,rd((b-T)*(x<0?.42:.16)+2+sin(x*.4)*1.5),c[0]);if(x>w*.12)R(xx,T+2+rd((w-x)*.1),1,b-T,mix(c[1],c[2],.55));for(const u of [.34,.58,.8])if((b-T)>h*u+2&&(x*3+rd(u*50))%11<8)P(xx,rd(b-h*u+x*x/w/w*3),c[2]);P(xx,T,mix(c[0],q.br,.45))}}
if(cr)for(let x=-cr+2;x<cr-1;x++){const e=(1-(x/cr)**2);R(X+x,rd(b-h*.985+h*.17*e*.25),1,rd(h*.13*e)+1,c[2])}
N(rd(w/7),i=>{const x=X+(hs(i,X)-.5)*w*1.1,y=b-h*.2-hs(i,X+1)*h*.42;R(x,y,3,2,v(q.ca));P(x-1,y,v(q.pj))});
N(rd(w/4),i=>{const x=X-w*.95+i*8+hs(i,X+3)*4,y=b-hs(i,X+4)*3,s=i%4;if(s<2){EB(x-1,y-6,8,7,c[2]);EB(x,y-7,5,4,c[1])}else{R(x,y-4,6,5,v(q.ca));R(x+4,y-4,2,5,v(sh(q.ca,.25)));pg(v(q.te),x-1,y-4,x+3,y-7,x+7,y-4);P(x+1,y-2,q.lu);P(x+3,y-2,q.lu)}})};
cono(110,4,86,17,0,q.k+.2);cono(400,7,112,25,18,q.k+.1);cono(570,5,60,14,7,q.k+.2);cono(236,16,84,27,14,q.k*.6);cono(30,18,58,18,9,q.k*.5);
N(CQ,x=>{const m=md(x-560,CQ)/430,e=m<1?rz(sin(m*PI)):0,h=(3+2*sin(x*PI/33)+hs(fl(x/3),5)*2)*e;if(e>.1){R(x,18-h,1,h+3*e,mix(q.co[2],q.ve,q.k*.4));P(x,19+3*e,q.br+'90')}});
if(n===3)N(90,i=>{const x=hs(i,61)*CQ;if(x<330||x>560)P(x,12+hs(i,62)*7,i%5?LU:'#ff9c80')})});
const VC=[RJ,'#f8b838',NU,'#38a8a8','#f07838','#8c6cc0',NU];
const vela=(i,q,n)=>ho('ve'+i+n,17,25,()=>{const c=mix(VC[i],n===3?'#1c2c58':q.ve,n===3?.42:.16),o=mix(CR,q.ve,n===3?.6:.24);R(8,0,1,20,q.pj);pg(c,9,1,16,17,9,17);pg(sh(c,.2),12,9,16,17,11,17);pg(o,7,4,7,17,1,17);pg(mix(q.ca,q.pj,.1),1,19,16,19,14,22,4,22);R(4,22,10,1,mix(q.ca,q.pj,.5));R(3,24,11,1,q.br+'70');if(n===3){P(8,0,$0);EB(6,-2,5,5,'#fff0c040');P(5,20,LU)}});
// matas del frente: helechos, rojo de pohutukawa y techos
const FQ=480,frente=(q,n)=>draw(FQ,120,()=>{g.translate(0,40);const v=(c,k=.2)=>mix(c,q.ve,k);N(FQ,x=>{const h=9+4*sin(x*PI/40)+3*sin(x*PI/16+1)+hs(fl(x/3),3)*3;R(x,-h,1,h+90,v(q.co[2]));if(x%4)P(x,-h,v(q.co[1]));if(hs(x,4)>.55)R(x,-h+2+hs(x,5)*8,2,1,v(q.co[1]))});
for(const [x,h,r] of [[60,20,20],[212,18,17],[388,22,22]]){N(11,i=>EB(x-r+hs(i,x)*r*1.3,-h-r*.3+hs(i,x+1)*r*.6-4,r*.8,r*.55,v(i%2?q.co[2]:mix(q.co[2],q.co[1],.5))));N(r*3,i=>R(x-r+hs(i,x+2)*r*2.1,-h-r*.4+hs(i,x+3)*r*.75-3,2,1,v(n===3?'#7c3858':i%4?RJ:'#ff7c6c',.15)))}
for(const x of [128,300,452]){R(x-1,-22,3,22,v(q.pj,.3));N(9,i=>{const a=(i-4)/4;let px=x,py=-22;N(7,k=>{const u=(k+1)/7,X=x+a*17*u,Y=-22-9*sin(PI*u*.8)*(1.2-abs(a)*.7)+u*u*7;L(px,py,X,Y,v(q.co[i%2?1:0]));R(X,Y,1,4-u*2,v(q.co[i%2?2:1]));R(X-1,Y,1,3-u*2,v(q.co[1]));px=X;py=Y})})}});
// la ciudad: torre fina con disco, el edificio del aro y las demás. h = alto de la torre
const AT=()=>alt()?148:84,TX=()=>rd(W*.3),altoC=v=>rd(20+(AT()-20)*v**1.3),NC=9;
const FO=[[0,.034],[.06,.021],[.5,.019],[.515,.03],[.55,.056],[.56,.062],[.592,.062],[.594,.05],[.622,.044],[.64,.028],[.655,.026],[.66,.034],[.685,.034],[.7,.017],[.77,.014],[.775,.008],[.86,.006],[1,.001]];
const torre=(x,b,A,f)=>{N(A,j=>{const u=j/A,i=max(1,FO.findIndex(p=>p[0]>=u)),[u0,a0]=FO[i-1],[u1,a1]=FO[i];f(b-j,max(.5,(a0+(a1-a0)*(u-u0)/(u1-u0))*A),u)})};
const ciudad=v=>draw(W,altoC(v)+30,(w,h)=>{const s=fase(v*.94),a=min(2,fl(s)),q=mezc(LZ[a],LZ[a+1],s-a),no=cp(s-2,0,1),A=altoC(v),X=TX(),b=h-8,e=.34+A/AT()*(alt()?.8:.66);
const caja=(x,w,h,i,k)=>{const c=mix(q.ed[i%2],q.ve,k),l=mix(q.ed[2],c,.55);x=rd(x);w=max(3,rd(w));h=rd(h);R(x,b-h,w,h+2,c);R(x,b-h,max(1,rd(w*.24)),h+2,l);R(x+w-max(1,rd(w*.25)),b-h,max(1,rd(w*.25)),h+2,mix(c,q.pj,.18));R(x,b-h,w,1,mix(l,q.br,.3));if(i%7===3)R(x+w/2,b-h-4*e,1,4*e,c);if(i%7===5){EB(x-2*e,b-h-6*e,w+4*e,4*e,l);R(x+w*.3,b-h-3*e,w*.4,3*e,c)}if(i%7===1)pg(c,x,b-h,x+w,b-h,x+w,b-h-w*.6);for(let y=2;y<h-1;y+=2)for(let k=1;k<w-1;k+=2)if(hs(x+k,y+i)<.16+no*.42)P(x+k,b-h+y,no?mix(l,hs(k,y)>.8?'#a8e0f0':q.lu,no):mix(l,q.br,.4))};
N(34,i=>{const u=(i-15)*10+hs(i,71)*7;caja(X+u*e*1.05,(6+hs(i,72)*6)*e,(8+hs(i,73)*15+16*max(0,1-abs(u)/110))*e*1.25,i,.42)});
N(26,i=>{const u=(i-11)*13+hs(i,74)*8;if(abs(u+3)<9)return;caja(X+u*e,(7+hs(i,75)*7)*e,(8+hs(i,76)*20+15*max(0,1-abs(u)/90))*e*1.2,i,.14)});
const c=mix('#f0ece4',q.ve,.12+no*.1),C=mix(c,'#40588c',no*.5);torre(X,b,A,(y,m,u)=>{R(X-m,y,m*2+1,1,C);R(X+m*.3,y,m*.7+1,1,mix(C,q.pj,.3));if(u>.555&&u<.585)R(X-m,y,m*2+1,1,mix(q.ed[1],q.lu,no*.9));if(u>.86)R(X,y,1,1,rd(y/3)%2?mix(RJ,C,.3):C)});
N(w,x=>{const h=3+2*sin(x*.13)+hs(fl(x/3),4)*2;R(x,b-h,1,h+3,mix(q.co[2],q.ve,.3))});if(no)N(60,i=>P(hs(i,77)*w,b-2+hs(i,78)*4,i%4?q.lu:'#ff9c80'));R(0,b+3,w,1,q.br+'90')});
const TC=['#ff5c78','#ffc048','#48e0c0','#6c9cff'],brilla=(i,c)=>memo('br'+i+c+W+'x'+H,()=>{const A=altoC(i/(NC-1));return draw(50,A+14,()=>{const C=mix(TC[c],HI,.1);EB(9,A*.28,32,A*.3,C+'18');EB(15,A*.33,20,A*.2,C+'28');torre(25,A+13,A,(y,m,u)=>{if(u>.51){const f=u>.555&&u<.595||u>.66&&u<.685;R(25-m,y,m*2+1,1,f?mix(C,$0,.55):u>.7?mix(C,$0,.25):C);if(m>2){R(25+m*.35,y,m*.65+1,1,sh(C,f?.12:.32));if(f&&rd(y)%2)for(let k=-fl(m)+1;k<m;k+=2)P(25+k,y,sh(C,.3))}}else if(rd(y)%3)R(25-m,y,1,1,C+'b0')});R(24,12,3,3,$0)})});
// el puente del puerto: reticulado gris con el arco en el medio
const puente=(q,n)=>draw(330,80,()=>{g.translate(165,70);const c=mix('#8c9cac',q.ve,n===3?.45:.25),l=mix(c,q.br,.3),o=mix(c,q.pj,.4),dk_=x=>-13-9*cos(cp(x/165,-1,1)*PI*.5),lo=x=>dk_(x)+3+(abs(x)<46?3-3*cos(abs(x)/46*PI):6*max(0,1-abs(abs(x)-46)/40)),up=x=>dk_(x)-26*max(0,1-(x/46)**2)**.8;
for(let x=-165;x<165;x++){const y=rd(dk_(x));R(x,y,1,2,c);P(x,y-1,l);P(x,rd(lo(x))+2,o);if(abs(x)<=46){R(x,rd(up(x)),1,2,l);if(abs(x)<42)P(x,rd(up(x))+6>y-2?y-2:rd(up(x))+6,c)}}
for(let x=-160;x<160;x+=6){L(x,dk_(x)+1,x+3,lo(x+3)+2,o);L(x+3,lo(x+3)+2,x+6,dk_(x+6)+1,o)}for(let x=-42;x<=42;x+=7){R(x,up(x),1,dk_(x)-up(x),c);if(x<42)L(x,up(x)+1,x+7,min(dk_(x+7)-2,up(x+7)+6),c)}
for(const x of [-46,46,-88,88,-128,128]){R(x-2,lo(x)+2,5,2-lo(x),mix(c,CR,.2));R(x+1,lo(x)+2,2,2-lo(x),o);R(x-4,0,9,2,o)}
if(n>1){for(let x=-162;x<165;x+=6)P(x,dk_(x)-3,LU);if(n===3)for(let x=-45;x<=45;x+=3){const y=rd(up(x));P(x,y-1,TC[md(fl(x/12),4)])}}});
const GO=['#.......#|.##...##.|..##.##..|...###...|....#....','.........|...###...|.#######.|##..#..##|.........'];
const gav=(f,n)=>ho('g'+f+n,9,5,()=>GO[f].split('|').forEach((l,y)=>[...l].forEach((q,x)=>{if(q==='#')P(x,y,LZ[n].pj)})));
const solS=n=>ho('sol'+n,110,110,()=>{for(const [r,c] of [[54,'20'],[38,'2c'],[25,'50'],[13,'ff']])EB(55-r,55-r,r*2,r*2,(n===2?$3:'#fff4c0').concat(c));EB(43,43,24,24,LZ[n].so)});
let va=0,uu=-1e9,tt=0;
AKL.lejos=(F,u,av)=>{AV=av;
const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+cp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t; // que la luz no salte
const id=W+'x'+H,k=fase(va),a=min(2,fl(k)),e=k-a,n=rd(k),q=LZ[n],hz=F-(GY-hzD()),hc=hzD(),tx=TX();
const capa=(m,f)=>LZ.map((q,i)=>memo('l'+m+i+id,()=>f(q,i))),pone=(c,Q,off,y,cruza)=>{for(const [cv,al] of [[c[a],cruza?1-e:1],[c[a+1],e]]){if(al<=0||(cv===c[a]&&e===1))continue;al_(al);for(let x=-md(rd(off),Q);x<W;x+=Q)D(cv,x,y)}al_(1)};
const pu=capa('pue',puente);N(3,solS);N(2,f=>N(4,m=>gav(f,m)));N(7,i=>N(4,m=>vela(i,LZ[m],m)));for(const i of [NC-4,NC-3,NC-2,NC-1])N(4,c=>brilla(i,c)); // todo horneado desde el primer cuadro
pone(capa('cie',cielo),W,0,0);
if(va<.76){const y=hz-6-(hc*.6)*sin(PI*cp((va+.05)/.7,0,1)),m=va<.3?0:va<.5?1:2;al_(cp((.76-va)*14,0,1));D(solS(m),W*(.2+va*.86)-55,y-55);al_(1)}
pone(capa('nub',nubes),540,u*.012+t*1.1,hz-hc,1);
pone(capa('lar',nubeL),NQ,u*.02+t*2,hz-(alt()?92:74),1);
if(va>.62){al_(cp((va-.62)*6,0,1));D(cruz(),W*(alt()?.7:.86)-80,(alt()?hc*.2:30)-32);al_(1)}
cruz();const gx=rd(370-W*(alt()?.62:.7)+va*40);pone(capa('gol',golfo),700,gx+u*.004,hz-50);
const cs=Array.from({length:NC},(_,i)=>memo('ciu'+i+id,()=>ciudad(i/(NC-1)))),m=cp(va/.92,0,1)*(NC-1),i0=min(NC-2,fl(m)),f=cp((m-i0-.3)/.4,0,1);
for(const [cv,al] of [[cs[i0],1],[cs[i0+1],f]])if(al>0){al_(al);D(cv,0,hz+7-cv.height+3)}al_(1);
if(va>.64){const no=cp((va-.64)*8,0,1),w=t*.4,c=fl(w)%4,x=cp((w%1-.7)/.3,0,1);for(const [i,al] of [[i0,1-f],[i0+1,f]])if(al>0&&i>=NC-4)for(const [cc,b] of [[c,1-x],[(c+1)%4,x]])if(b>0){al_(no*al*b);const cv=brilla(i,cc);D(cv,tx-25,hz+3-cv.height)}
al_(no*.8);N(13,i=>{const n=1.5+i*.2+1.6*sin(i*2.3+t*1.8);R(tx-n+1.6*sin(i*1.3+t),hz+6+i*2.6,n*2+1,1,TC[x>.5?(c+1)%4:c])});al_(1)}
if(va>.72){const p=sua((va-.72)/.24);pone(pu,9e3,-(W*.8-165+(1-p)*(W*.4+190)),hz-61)}
const ab=sua((va-.72)/.14);if(ab<1)pone(capa('con',conos),CQ,u*.05+va*90,hz-70+ab*100);
N(alt()?7:9,i=>{const v=i%3===1?-(3+i%4):3+i%5,P0=W+50,x=md(t*v*1.2+i*P0*.37-u*(.06+i*.006),P0)-25,y=hz+4+i*3.1-(i%2)*2+sin(t*1.3+i*2);const cv=vela(i%7,q,n);D(v<0?cv:flipX(cv),x,y-19)});
if(ab<1)pone(capa('fre',frente),FQ,u*.18,F-50+ab*60);
N(alt()?8:4,i=>{const x=md(t*(11+i*3)+i*i*37+i*61,W+60)-30,y=(alt()?hc*(.2+.6*hs(i,8)):22+i*10)+sin(t*1.1+i*2)*7;if(n<3||i<2)D(gav(sin(t*6+i*2)>0?1:0,n),x,y)})
};
/* -- vecinos y plantas (y = pie) -- */
const PIEL=['#c98a5c','#e2a877','#8f5a3c','#f6c9a0','#6f4530'];
// persona de 21 px. p piel, c ropa, b pantalón, h pelo, l pelo largo, go gorro, mo mochila, sit sentada; br: manos [dx, y desde la cabeza]
const gente=(x,y,o={})=>{const d=o.d||1,k=PIEL[o.p||0],T=y-(o.ch?16:o.sit?17:21),c=o.c||TQ,s=sh(c,.26),b=o.b||HI,h=o.h||'#4a3438',a=o.ch?6:8;
if(o.mo){R(x-d*5-1,T+8,4,7,o.mo);R(x-d*5-1,T+8,4,1,lt(o.mo,.35))}
if(o.sit){R(x-2,y-5,d>0?7:5,3,b);if(d<0)R(x-4,y-5,4,3,b);R(x+(d>0?4:-4),y-4,2,4,b);R(x+(d>0?4:-5),y-1,3,1,MO)}else{const m=y-T-a-6;R(x-3,y-m,3,m,b);R(x+1,y-m,3,m,sh(b,.2));R(x-3,y-1,3,1,MO);R(x+1,y-1,3,1,MO)}
R(x-3,T+7,7,a,c);R(x-3,T+7,1,a,s);EB(x-3,T,7,8,k);const e=x+(d>0?1:-2);R(e,T+3,1,2,INK);R(e+2,T+3,1,2,INK);R(x-3,T-1,7,3,h);R(x+(d>0?-3:3),T,1,o.l?9:4,h);if(o.l)R(x+(d>0?-4:4),T+2,1,7,h);if(o.go){EB(x-3,T-3,7,5,o.go);R(x+(d>0?1:-4),T+1,5,1,o.go)}
(o.br||[]).forEach((m,i)=>{L(x+(i?2:-2),T+9,x+m[0],T+m[1],i?c:s,2);R(x+m[0],T+m[1],2,2,k)})};
// michi parado o sentado, con las orejas a la vista. bu: bufanda; z: ojos cerrados
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||G0,cl=lt(c,.45),co=sh(c,.35),T=y-(o.sit?16:20),top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
const h=y-T-13;R(x-4,T+9,9,h,top||c);R(x-4,T+9,1,h,sh(top||c,.35));if(!top)EB(x-1,T+10,5,6,cl);
pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);if(o.z){R(e-4,T+5,3,1,INK);R(e+2,T+5,3,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}P(e,T+6,'#d06a6a');P(e,T+7,co);P(e-1,T+8,co);P(e+1,T+8,co);if(o.bu)R(x-4,T+10,9,2,o.bu);
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,c)=>{const s=sh(c,.3);EB(x-8,y-7,16,8,c);EB(x-2,y-6,9,6,lt(c,.12));R(x-1,y-7,1,3,s);R(x+2,y-7,1,3,s);tl(s,2,x+7,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-4,y-4,2,1,INK);P(x-6,y-2,'#d06a6a')};
const tabla=(s,x,y,c,f=CR,k=1)=>{const w=tw(s,k)+8,a=rd(x-w/2);R(a-1,y-1,w+2,5*k+8,sh(c,.45));R(a,y,w,5*k+6,c);R(a+1,y+1,w-2,1,lt(c,.3));txt(s,x,y+3,f,k,.5)};
// ponga: helecho arborescente. r = largo de la fronda, k = cuánto aire, pl = muestra el revés plateado
const ponga=(x,y,h,r,k=0,pl=0,ve=$4)=>{const v=c=>mix(c,ve,k),t=r>14?4:3,X=x+rd(h*.05),Y=y-h;N(h,j=>{const a=x+rd(j*.05),m=t/2+(j>h-7?1.4:j<4?1:0);R(a-m,y-j,m*2+1,1,v(j%3?'#6c5450':'#4c3c44'));if(j%3===1)P(a-m+hs(j,x)*m*2,y-j,v('#94745c'))});
N(6,i=>L(X-2+i,Y+3,X-4+i*1.7,Y+9+i%3*2,v('#7c6450'))); // frondas secas, como una pollera
const fr=(a,b,c1,c2)=>{let px=X,py=Y;const n=rd(r*.62);for(let i=1;i<=n;i++){const u=i/n,nx=X+a*r*u,ny=Y-b*r*sin(PI*u*.78)+u*u*r*(.62-b*.35),q=(1-abs(u-.42)*1.35)*r*.27+1;L(px,py,nx,ny,v('#7c9c58'),1);R(nx,ny+1,1,q,v(c1));R(nx-(a>0?1:-1),ny+1,1,q*.7,v(c2));if(abs(a)<.75){P(nx,ny-1,v(c1))}px=nx;py=ny}};
for(const [a,b] of [[-.8,.2],[.8,.2],[-.45,.75],[.45,.75],[.1,.9]])fr(a,b,'#2f6a4e','#285c4c');for(const [a,b] of [[-1,.42],[1,.42],[-.66,.62],[.66,.62],[-.24,.95],[.3,.92]])fr(a,b,HV,'#3c7850');for(const [a,b] of [[-.92,.6],[.92,.58],[-.5,.3],[.52,.34]])pl?fr(a,b,PL,'#94bca8'):fr(a,b,'#78b468','#58985c');
for(const s of [-1,1]){L(X+s,Y,X+s*2,Y-6,v('#94b860'));EB(X+s*2-(s<0?2:0),Y-9,4,4,v('#b0cc70'));P(X+s*2+(s<0?0:1),Y-8,v('#5c8048'))}};
const mata=(x,y,r,c,c2)=>{N(9,i=>{const a=(i-4)/4;let px=x,py=y;for(let k=1;k<=5;k++){const u=k/5,X=x+a*r*u,Y=y-r*.7*sin(PI*u*.72)*(1.15-abs(a)*.5);L(px,py,X,Y,i%2?c:c2);R(X,Y,1,2+(1-u)*2,i%2?c2:c);px=X;py=Y}})};
// kauri: columna gris y lisa, con la corteza martillada. a, b = desde y hasta (hacia arriba)
const kauri=(x,m,a,b,k=0)=>{const v=c=>mix(c,$4,k),cs=['#cfc8b8','#b8b0a8','#a09aa0','#847e90','#6a6480'].map(v);for(let y=a;y>b;y--){const f=y>-22?((y+22)/22)**2*m*.38:0,w=m+f+sin(y*.05+x)*.8;for(let i=-rd(w);i<=w;i++){const u=i/w+hs(fl(i/3),fl((y+hs(fl(i/3))*9)/6))*.16+((i+y)&1)*.05;P(x+i,y,cs[u<-.72?1:u<-.2?0:u<.22?1:u<.55?2:u<.86?3:4])}}
N(m*(a-b)/26,i=>{const y=a-hs(i,x)*(a-b),X=x+(hs(i,x+1)-.5)*m*1.7;EB(X,y,4,3,cs[X>x+m*.3?4:2]);R(X,y+2,3,1,cs[X>x+m*.3?3:0])})};
const rama=(x,y,r,k=0)=>{const v=c=>mix(c,$4,k);N(9,i=>EB(x-r+hs(i,x)*r*1.3,y-r*.4+hs(i,y)*r*.35,r*.8,r*.5,v(HO)));N(8,i=>EB(x-r*.9+hs(i,x+2)*r*1.3,y-r*.5+hs(i,y+2)*r*.35,r*.6,r*.34,v(HV)));N(r*1.6,i=>R(x-r+hs(i,x+4)*r*2,y-r*.5+hs(i,y+4)*r*.7,2,1,v(i%3?'#6ca85c':'#a4cc74')))};
/* -- bosque: los kauris de Waitākere al alba. Pasarela, helechos plateados, el puesto para limpiarse las botas y un kiwi que duerme de día -- */
const tui=n=>ho('tui'+n,20,16,()=>{const c='#2c4470';pg('#24345c',12,9,19,12,19,15,11,13);EB(4,5,11,8,c);EB(6,6,7,4,'#3c7c94');R(7,10,5,2,'#6c5468');EB(2,1+(n?-1:0),7,7,c);R(3,2-n,3,1,'#4c94a4');P(3,3-n,$0);if(n){pg(INK,2,3,-1,0,2,2);pg(INK,2,4,-1,5,2,5)}else pg(INK,2,3,-1,5,2,5);EB(3,7-n,3,3,NU);EB(5,7-n,3,3,NU);R(8,12,1,3,MO);R(10,12,1,3,MO)});
const nota=n=>ho('nota'+n,6,8,()=>{const c=['#fff6dc','#f8c848'][n];R(3,0,1,6,c);R(3,0,3,1,c);R(5,1,1,1,c);EB(0,4,4,3,c)});
const cepilla=n=>ho('cep'+n,30,26,()=>{gente(11,25,{p:3,c:'#e07848',b:'#5c6c58',go:'#f0d080',mo:'#3c7890',br:[[4+n*3,15],[8+n*3,16]]});R(17+n*3,16,4,2,'#c89458');R(17+n*3,18,4,1,NU);R(14,20,8,2,'#e2a877');pg('#8c5438',18,17,23,17,23,20,27,21,27,23,18,23);R(18,23,9,1,INK)});
const haz=n=>ho('haz'+n,220,170,()=>{N(4,i=>{const x=70+i*36+n*5,w=9+i%2*8;pg($1+(n?'1c':'14'),x,0,x+w,0,x+w*1.5-74,170,x-74,170)})});
// lo que sigue hacia arriba en la pantalla vertical: los kauris se abren en copa por encima de todo el bosque
const copa=()=>ho('copa',330,230,()=>{g.translate(0,366);const arb=(x,m,T,k)=>{kauri(x,m,-142,T,k);const v=c=>mix(c,$4,k),o=v('#8c8490');for(const [a,b] of [[-1,-34],[1,-30],[-.62,-58],[.66,-56],[0,-66],[-1.15,-8],[1.2,-4]]){tl(o,m>14?4:2,x+a*m*.5,T+8,x+a*m*1.6,T+b*.45,x+a*m*2.4,T+b*m/22);rama(x+a*m*2.5,T+b*m/22,m*1.05,k)}rama(x-m*.9,T-m*1.2,m*1.1,k);rama(x+m,T-m*1.3,m*1.1,k)};
arb(236,12,-196,.24);arb(114,21,-246,.06)});
const B1={w:420,perfil:[[150,16,42,4]],lu:[[24,-41,36,9]],halo:[[42,-36,24,LU]],
fondo(w){const py=x=>-rd(perfilE(B1,cp(x,0,w)));
// tres telones de monte, cada uno con más aire; a la derecha se abre y aparece el golfo
const cl=x=>x>300?sua((x-300)/70):0;for(const [c,c2,T,A,s,q] of [['#c4dcb0','#d8e8bc',136,7,1,84],['#9cc49c','#b0d4a4',120,9,2,86],['#74a884','#88b888',88,9,3,58]]){for(let x=-24;x<w+24;x++){const h=rd(T-cl(x)*q+A*sin(x*.05+s*2)+A*.6*sin(x*.13+s)+hs(fl(x/4),s)*6),y=py(x);R(x,-h,1,h+y+1,c);R(x,-h,1,3,c2);N(4,k=>{const Y=-h+6+hs(x,k+s*9)*(h-14);R(x,Y,2,1,k%2?c2:mix(c,'#5c9478',.3))})}
for(let i=0;i<13;i++){const x=i*33+hs(i,s+20)*20-6;if(cl(x)>.3)continue;R(x,-T+34,2+s%2,T-34+py(x),mix(c,'#5c8478',.45));R(x,-T+34,1,T-34+py(x),mix(c,CR,.2))}}
R(-24,-60,w+48,80,'#fff0c01c');
for(const [x,h,r,k,p] of [[-4,70,24,.42,0],[74,88,23,.46,1],[196,98,26,.36,0],[284,86,26,.4,1],[330,46,20,.34,0]])ponga(x,py(x),h,r,k,p);
kauri(236,12,py(236)+2,-142,.24);kauri(114,21,2,-142,.06);
// plantas que viven prendidas del tronco, y la raíz con su colchón de cortezas
for(const [x,y,r] of [[98,-104,13],[133,-78,12],[228,-100,9]]){mata(x,y,r,'#5c9458','#3c7850')}
N(60,i=>{const x=78+hs(i,8)*74;R(x,py(x)-hs(i,9)*7*(1-abs(x-114)/38),4,2,['#b0988c','#8c7470','#c8b098'][i%3])});
tl('#7c7484',3,246,-112,262,-117,276,-114);rama(278,-120,13,.1); // la rama del que canta
ponga(6,0,56,25,.12,1);ponga(178,py(178),58,25,.1,0);ponga(322,-16,70,29,.06,1);ponga(414,-16,60,26,.06,0);
// el puesto para limpiar las botas: techito, cepillos y rociador. Así no viaja el barro que enferma a los kauris
{R(22,-46,3,46,$5);R(59,-46,3,46,$5);R(22,-46,1,46,'#b08868');pg('#4a7c68',16,-45,24,-55,60,-55,68,-45);R(16,-45,52,2,'#34584c');N(6,i=>R(24+i*7,-54,1,9,'#6ca088'));R(25,-41,34,9,'#f0e4bc');for(const [x,c] of [[29,RJ],[40,HV],[50,TQ]]){pg('#8c5438',x,-39,x+3,-39,x+3,-36,x+5,-35,x+5,-34,x,-34);P(x+6,-38,c);P(x+7,-37,c)}
R(25,-12,34,3,'#a87c58');R(25,-9,34,2,$6);N(6,i=>{R(27+i*5,-15,4,3,i%2?'#d8a860':'#c08c50');R(27+i*5,-13,4,1,NU)});R(54,-26,4,12,TQ);R(55,-29,2,3,NU);R(52,-29,3,1,NU);for(const x of [26,56])R(x,-7,2,7,$6)}
// el saludo, tallado liso en una tabla ancha
for(const x of [151,199]){const y=py(x);R(x,-54,4,54+y,'#8a6450');R(x,-54,1,54+y,'#c09870');R(x-1,-56,6,2,$7)}{R(148,-51,58,17,$6);R(149,-50,56,15,'#a87854');R(149,-50,56,1,'#dcb080');N(5,i=>R(152+i*10,-47+i%3*4,8,1,'#986c4c'));txt('KIA ORA',177,-45,'#5c4040',1,.5);txt('KIA ORA',177,-46,NU,1,.5)}
// los que caminan: una nena con binoculares, su abuelo y un michi con mochila
gente(340,-16,{ch:1,p:2,c:AM,b:'#4c6c94',l:1,d:-1,br:[[-5,4],[-4,4]]});R(333,-30,4,3,INK);gente(354,-16,{p:0,c:'#5c9078',b:'#6c5c68',h:'#d8d4d0',d:-1,mo:'#c86848',br:[[-8,2],[5,14]]});michi(376,-16,{c:G3,d:-1,top:'#d87850',br:[[-6,13],[8,12]]});L(367,-24,366,-16,'#8a6450');
// un michi que descubrió los hongos anaranjados
michi(134,1,{sit:1,c:G0,d:1,bu:RJ,br:[[8,11],[4,14]]});R(142,-9,1,5,MA);EB(140,-14,6,6,$8);EB(141,-13,4,4,'#d8f0f0');
// baranda de soga y helechos del suelo
for(let i=0;i<=11;i++){const x=196+i*20,y=-16;if(x<w-2){R(x,y-13,3,13,$8);R(x,y-13,1,13,'#c49c74');R(x-1,y-14,5,2,$6)}if(i<11)N(20,k=>R(x+k,y-10+rd(3*sin(k/20*PI)),1,1,'#e0c498'))}
for(const [x,r] of [[2,15],[76,12],[90,11],[140,13],[212,11],[300,12],[396,13]])mata(x,py(x)+1,r,HV,x%4?'#6cac60':HO);
for(const [x,c] of [[84,$9],[146,$9],[150,$9],[306,'#e8c8b0']]){const y=py(x);R(x,y-3,1,3,CR);EB(x-2,y-5,5,3,c)}
aire(w,'#fff0c818');
;g.clearRect(-24,-400,24,500)},
piso(w,h){ // tablones de la pasarela, pilotes y la tierra con raíces, resina dorada y la cueva del kiwi
R(0,0,w,h,'#54484c');const cs=['#6c5450','#5c4850','#4c3e4c','#403648','#342e44'];for(let y=12;y<h;y++)N(w,x=>{const v=y+3*sin(x*.03+1)+2*sin(x*.09),b=cp(fl((v-8)/19),0,4);P(x,y,v%19<1?lt(cs[b],.16):hs(x,y)>.985?lt(cs[b],.3):hs(fl(x/3),y)>.93?dk(cs[b],.14):cs[b])});
for(let x=0;x<w;x+=12){R(x,0,11,8,x%36?'#b08460':'#a47854');R(x,4,11,1,$8);P(x+2,5,$7);P(x+8,5,$7);R(x+11,2,1,6,'#4c3840')}R(0,0,w,1,NU);R(0,1,w,1,'#f4d8a8');R(0,2,w,1,'#d4a878');R(0,8,w,4,'#54403f');R(0,8,w,1,'#34283c');
for(let x=14;x<w;x+=44){R(x,8,6,14,'#7c5c50');R(x,8,1,14,'#a88068')}
const rz_=(k,...l)=>{tl('#8c7478',k,...l);tl('#a89490',1,...l)};rz_(5,96,10,84,26,60,38,34,60);rz_(4,112,10,114,34,102,58,108,h);rz_(5,130,10,144,24,170,34,184,58,210,72);rz_(2,60,38,40,40,20,36);rz_(2,144,24,150,46,146,66);rz_(3,236,10,232,20,214,30);rz_(2,322,10,326,30,340,44,338,70);rz_(2,322,10,308,28,304,50);
// resina fosil de kauri: gotas doradas enterradas
for(const [x,y,r] of [[24,24,4],[66,58,5],[168,56,4],[352,30,5],[392,54,6],[300,78,5],[128,84,6]]){EB(x-r-2,y-r-2,r*2+4,r*2+4,'#ffb84018');EB(x-r,y-r*.8,r*2,r*1.6,'#d88830');EB(x-r+1,y-r*.8,r*1.2,r,'#ffc860');P(x-1,y-1,NU)}
// la cueva del kiwi: 12 px de plumas, pico largo y un huevo enorme
EB(240,16,60,34,'#7c6054');EB(243,18,54,30,'#2c2440');EB(250,24,40,24,'#4c3a50');N(20,i=>L(250+i*2,46+i%3,254+i*2,43+i%4,i%2?'#a88858':'#c8a468'));for(const [r,a] of [[17,'14'],[11,'20']])EB(281-r,28-r*.7,r*2,r*1.4,$3+a);
{const c='#a07858';EB(258,34,18,12,c);N(16,i=>R(260+hs(i,2)*13,36+hs(i,3)*8,1,2,i%2?'#c89c74':$5));EB(253,38,9,7,'#b48c68');tl('#f0dcb8',1,254,43,249,45,244,46);R(256,41,2,1,INK);EB(278,37,9,10,'#f0f0e0');EB(279,38,4,5,$0)}
for(const [x,y] of [[200,40],[84,72]])tl('#d88c84',2,x,y,x+4,y-2,x+8,y,x+12,y-1);
N(26,i=>EB(hs(i,11)*w,26+hs(i,12)*(h-30),6,4,i%2?'#7c6c78':'#64586c'))},
vivo(w,t){N(2,n=>{tui(n);cepilla(n);haz(n);nota(n)});copa();
const c=(t%4)<2.4&&fl(t*5)%2;D(tui(c?1:0),254,-131);if((t%4)<2.6)N(2,i=>{const u=(t*.6+i*.5)%1;D(nota(i),246-u*16+sin(u*9)*2,-134-u*16)});
al_(.55+.4*sin(t*.7));D(haz(0),150,-150);al_(.55-.4*sin(t*.7));D(haz(1),20,-150);al_(1);
N(9,i=>{const y=md(hs(i,6)*100+t*(3+i%3),100);P(20+i*44+sin(t+i*2)*7,-112+y,'#fff4b8')});
D(cepilla(fl(t*5)%2),32,-25);const z_=(t*.5)%1;txt('Z',284+z_*3,14-z_*8,'#e8d8f0'+(z_>.7?'60':'c0'));AKL.luz('bosque',B1,t);
const no=sua((AV-.42)/.32);for(const [q,al] of [[copa(),1],[memo('copr',()=>tinted(copa(),'#ff8a70')),sua((AV-.16)/.24)*(1-no)*.16],[memo('copn',()=>tinted(copa(),'#0a1452')),no*.62]])if(al>.01){al_(al);D(q,0,-366)}al_(1)},
piezas:[{x:238,f:()=>S(66,[52,3],()=>{
EB(-1,27,18,25,'#7c5038');R(8,27,57,25,'#b87850');R(8,27,57,5,'#d8986c');R(8,45,57,7,'#8c5440');N(9,i=>R(12+hs(i,2)*42,33+hs(i,3)*12,8,1,'#94603f'));EB(0,28,16,23,'#f0c080');EB(3,32,10,15,'#d89858');EB(5,35,6,9,'#f0c080');P(8,39,'#8c5440');
for(const [x,y] of [[24,42],[30,46],[52,40]]){EB(x,y,8,4,'#f8a038');R(x,y+3,8,1,NU)}EB(38,28,16,6,'#68b050');EB(42,30,8,6,'#8ccc60');R(4,25,62,4,CR);R(4,28,62,1,'#c89868');
R(30,5,32,20,'#38887c');R(30,5,32,3,'#58b0a0');R(30,20,32,5,'#286458');for(const x of [30,59])R(x,3,3,22,'#c88848');EB(40,9,12,11,CR);pg(HV,46,10,50,15,46,18,42,15);R(45,12,1,7,HO);R(28,0,36,4,CR);R(28,3,36,1,'#c89868')}),pl:[[4,65,27],[28,63,52]]}],
obst:[
{b:'st',x:176,f:()=>S(17,16,()=>{ // el hongo celeste, el del billete
R(6,7,5,9,'#a8dcf4');R(6,7,1,9,'#e4f8ff');R(5,14,7,2,'#68a8e0');EB(0,0,17,12,'#2c78e8');EB(1,0,14,8,'#48a4ff');EB(3,1,6,4,'#a8e0ff');R(0,8,17,2,'#1c50b8');for(let i=1;i<16;i+=3)R(i,8,1,3,'#a8dcf4');R(11,3,2,2,'#d0f0ff')})},
{b:'hg',x:356,hb:[14,9],f:()=>S(18,[22,54],()=>{ // el koru: helecho sin abrir
R(-2,-54,22,4,'#8c5c40');R(-2,-54,22,1,'#c89068');for(const x of [0,5,16])pg('#3c9c38',x,-50,x+4,-50,x+1,-43);tl('#3c8c34',3,13,-50,15,-26,14,-4,14,6);EB(0,2,18,20,'#58c83c');EB(2,4,13,15,'#2c8430');EB(3,6,11,11,'#78e050');EB(5,8,7,7,'#2c8430');EB(6,9,4,4,'#d0ff80');N(8,i=>{R(12+i%2*3,-48+i*6,3,1,'#a4f060')});R(4,3,8,1,'#c8ff88')})},
{b:'fl',v:46,y:[8,8],x:214,n:2,fps:7,hb:[17,9],f:i=>S(25,[13,3],()=>{ // kererū, la paloma gorda
pg('#1c6c64',18,5,25,3,25,8,17,9);EB(4,2,17,11,'#28a088');EB(4,6,14,7,$0);EB(0,0,9,9,'#28a088');R(5,1,3,4,'#a858b0');P(2,3,'#ff4040');R(-1,4,2,2,'#ff5a3c');if(i)pg('#48c8a0',8,5,15,5,20,-3,14,-2);else pg('#187868',8,5,16,5,18,12,12,11);R(8,5,8,1,'#a0f0c8')})}
]};
AKL.esc.bosque=B1;
/* -- puerto: el muelle de noche. El edificio del ferry con su reloj, los mástiles encendidos, el puentecito que se abre y los pingüinos azules en la escollera -- */
const LD='#a4585c',LS='#74405c',PD='#c8a090',PS='#907890';
const bomb=(x,y,r=8,c=$3)=>{for(const [k,a] of [[2.1,'14'],[1.3,'24']])EB(x-r*k,y-r*k,r*k*2,r*k*2,c+a);EB(x-2,y-2,5,5,c);P(x,y,$0)};
const farol=(x,h=40)=>{R(x-2,-3,5,3,'#3c4870');R(x,-h,1,h,$a);R(x-1,-h*.5,3,1,$a);bomb(x,-h-2,8);R(x-3,-h-6,7,2,$b)};
// velero amarrado, visto de costado: casco, cabina con luz, mástil, crucetas y guirnalda
const yate=(x,y,w,h,c)=>{const m=x+w*.44;L(m,y-h,x+w+2,y-9,$c);L(m,y-h,x,y-8,$c);R(m,y-h,2,h-6,$d);R(m,y-h,1,h-6,NU);R(m-5,y-h*.62,11,1,'#a8b4cc');R(m-3,y-h*.82,7,1,'#a8b4cc');R(m-w*.36,y-14,w*.38,3,sh(c,.15));R(m-w*.36,y-14,w*.38,1,lt(c,.3));
R(m-3,y-11,w*.3,4,'#b8c0d4');N(3,i=>R(m-1+i*4,y-10,2,2,LU));pg('#dce0ec',x,y-8,x+w+4,y-9,x+w-3,y,x+4,y);pg('#98a4c4',x+3,y-3,x+w-1,y-3,x+w-3,y,x+4,y);R(x+1,y-6,w,1,c);R(m,y-h-2,2,2,$0)};
const puerta=(x,y,w,h)=>{EB(x-1,y-h-1,w+2,w+2,PD);R(x-1,y-h+w/2,w+2,h-w/2,PD);EB(x,y-h,w,w,'#ffc868');R(x,y-h+w/2,w,h-w/2,'#ffc868');R(x+2,y-h*.4,w-4,h*.4,$1);R(x,y-h+w/2,w,1,'#a87c60');R(x+w/2,y-h+1,1,h-1,'#a87c60')};
const vent=(x,y,w,h,luz)=>{R(x-1,y-2,w+2,h+3,PD);R(x,y,w,h,luz?LU:'#44547c');R(x+w/2,y,1,h,luz?'#c09068':'#6c7ca0');R(x,y+h*.45,w,1,luz?'#c09068':'#6c7ca0');R(x-2,y+h+1,w+4,1,PS)};
// una hoja del puentecito: n = cuánto está levantada (0 a 5)
const hoja=n=>ho('hoja'+n,52,50,()=>{const a=n*.2,cx=cos(a),sy=sin(a),X=2,Y=46;N(40,i=>{const x=X+i*cx,y=Y-i*sy;R(x,y-2,2,3,i%6?$d:$e);if(i%6===3){R(x-sy*7,y-2-7*cx,1,7*cx+1,$e);P(x,y-1,i%4?RJ:AM)}});L(X-sy*8,Y-10,X+39*cx-sy*7,Y-39*sy-9*cx,'#dce4f0');L(X,Y-36,X+36*cx,Y-36*sy-2,$e)});
const kororo=(n,k)=>ho('kor'+n+k,14,15,()=>{const c='#4474b0',h=k?9:13,y=15,x=6+n;EB(x-3,y-h+2,8,h-2,c);EB(x-3,y-h+4,5,h-5,NU);EB(x-4,y-h,7,6,c);P(x-3,y-h+2,$0);P(x-2,y-h+2,INK);R(x-6,y-h+3,2,1,'#3c3c54');L(x+3,y-h+5,x+5-n*2,y-3,'#2c5088',2);R(x-3,y-1,2,1,$f);R(x+1,y-1,2,1,$f)});
const nada=n=>ho('nad'+n,22,12,()=>{EB(4,3,15,6,'#5c90cc');EB(4,5,12,4,NU);EB(0,2,7,6,'#5c90cc');R(-1,5,2,1,INK);P(2,4,INK);if(n)pg('#3c68a4',9,5,14,5,16,0,13,0);else pg('#3c68a4',9,6,14,6,16,11,13,11);R(18,5,3,1,$f)});
const helado=(x,y,c)=>{pg('#e0a860',x-1,y+2,x+3,y+2,x+1,y+6);EB(x-2,y-2,5,5,c);P(x-1,y-1,NU)};
// el muelle: tablones, postes con mejillones y el agua en corte
const muelle=(w,h,s)=>{for(let y=10;y<h;y++)R(0,y,w,1,mix('#28508c','#101c44',cp((y-14)/90,0,1)));N(w*h/420,i=>R(hs(i,s)*(w-14),22+hs(i,s+1)*(h-26),4+hs(i,s+2)*9,1,i%4?'#4c78a470':'#ffd88050'));N(w,x=>{const y=17+rd(1.4*sin(x*PI/20));R(x,10,1,y-10,'#18244c');P(x,y,'#a0c8dc');if((x>>2)%2)P(x,y+2,'#5c88b0')});
for(let x=20;x<w;x+=40){R(x-3,10,7,h,'#4c4460');R(x-3,10,2,h,'#786c84');R(x-3,24,7,h,'#38446c');N(9,i=>EB(x-4+hs(i,x)*6,19+i*3,3,3,i%2?'#24305c':'#5c7c9c'))}
R(0,0,w,11,'#6c5468');for(let x=0;x<w;x+=10){R(x,3,9,6,x%30?'#94748c':'#a4808c');R(x,3,9,1,'#c09ca0');P(x+4,6,'#5c4464')}R(0,9,w,3,'#443858');R(0,0,w,1,NU);R(0,1,w,1,'#f4dcb8');R(0,2,w,1,'#b89098')};
const pez=(x,y,c)=>{EB(x-5,y-3,10,6,c);pg(c,x+3,y,x+8,y-3,x+8,y+3);R(x-2,y-3,4,1,lt(c,.4));P(x-3,y-1,INK)};
const LM=[];for(const [x,h,w] of [[150,92,40],[196,74,34],[238,104,42]])N(6,i=>{const u=i/6;LM.push([rd(x+w*.44+(w*.56+2)*u),rd(-6-h+(h-9)*u),i%3?LU:TC[i%4]])});
const F1={w:420,
fondo(w){
R(-24,-7,w+48,9,'#1c3864');N(60,i=>R(-20+hs(i,81)*(w+30),-6+hs(i,82)*6,4+hs(i,83)*8,1,i%3?'#4c78a0':'#c8a878'));g.clearRect(-24,-9,24,14);
yate(150,-6,40,92,RJ);yate(196,-6,34,74,AM);yate(238,-6,42,104,TQ);
// edificio del ferry: base de piedra con arcos, dos pisos de ladrillo, cornisa y torre con reloj
{const X=10,W1=122;R(X,-82,W1,82,LD);for(let y=-80;y<-28;y+=3)for(let x=X+(y%2?0:3);x<X+W1-3;x+=6)R(x,y,4,1,hs(x,y)>.5?'#b46864':'#94505c');R(X+W1-9,-82,9,82,LS+'90');
R(X-2,-28,W1+4,28,PD);for(let y=-24;y<0;y+=6)R(X-2,y,W1+4,1,PS);R(X-3,-31,W1+6,4,$g);R(X-3,-27,W1+6,1,PS);R(X-2,-3,W1+4,3,PS);for(let i=0;i<7;i++)if(i!==3)puerta(X+5+i*17,0,10,20);puerta(X+53,0,16,25);
for(const x of [X,X+30,X+46,X+73,X+89,X+W1-4]){R(x,-80,4,50,PD);R(x+3,-80,1,50,PS)}for(let j=0;j<2;j++)for(let i=0;i<8;i++){const x=X+7+i*14.4;if(i===3||i===4)continue;vent(rd(x),-54-j*22+(j?2:0),7,j?11:14,hs(i,j+5)>.42)}vent(X+53,-53,15,15,1);R(X+44,-34,34,3,$g);
gente(X+61,-34,{p:2,c:'#e8e4f0',b:'#e8e4f0',d:1,br:[[6,6],[-5,14]]});R(X+48,-42,27,1,'#e8d8c8');N(9,i=>R(X+48+i*3,-41,1,7,'#e8d8c8'));
R(X-4,-85,W1+8,4,$g);R(X-4,-81,W1+8,1,PS);N(20,i=>R(X-1+i*6.3,-80,2,2,PD));R(X,-92,W1,7,PD);N(24,i=>R(X+1+i*5,-91,3,5,PS));R(X-1,-94,W1+2,2,$g);for(const x of [X+1,X+W1-7]){R(x,-99,6,6,PD);EB(x,-103,6,6,'#7c9c98')}
const T=X+46;R(T,-122,30,37,PD);R(T+23,-122,7,37,PS);R(T+4,-94,4,8,LD);R(T+21,-94,4,8,LD);R(T-2,-96,34,3,$g);EB(T+4,-119,22,22,$g);EB(T+5,-118,20,20,'#5c4c64');EB(T+6,-117,18,18,'#fff0c0');N(12,i=>P(T+15+7*sin(i*PI/6),-108-7*cos(i*PI/6),'#5c4c64'));L(T+15,-108,T+15,-114,INK);L(T+15,-108,T+19,-106,INK);
R(T-2,-125,34,3,$g);R(T+5,-133,20,8,PD);for(const x of [7,13,19])R(T+x,-132,4,6,LU);R(T+3,-135,24,2,$g);N(8,j=>{const m=10*rz(1-(j/8.5)**2);R(T+15-m,-136-j,m*2,1,'#7c9c98');R(T+15+m*.3,-136-j,m*.7,1,'#54748c')});R(T+14,-150,1,8,$d);
tabla('FERRY',X+61,-93,HI,'#ffe8b0',2)}
farol(3,44);farol(143,40);farol(336,40);
// los que comen helado
gente(152,-1,{p:4,c:AM,b:'#4c5c94',d:1,br:[[-4,14],[6,8]]});helado(158,-17,'#fff0b8');gente(163,-1,{p:3,c:'#5cb0b0',b:'#6c4c74',l:1,h:'#8c4c38',d:-1,br:[[-5,8],[4,14]]});helado(157,-15,'#f8a0b0');
for(const x of [250,282])R(x,-45,2,45,$a);tabla('MARINA',267,-46,'#2c5c80');
R(252,-9,30,2,'#b88868');R(252,-7,30,1,'#6c4c60');for(const x of [254,278])R(x,-7,2,7,'#6c4c60');michi(260,-9,{sit:1,c:G0,d:1,bu:TQ,br:[[-5,13],[7,8]]});helado(267,-20,'#a8e0b0');gente(274,-5,{sit:1,ch:0,p:0,c:'#d86878',b:'#44548c',d:-1,go:'#f0e0c0',br:[[-6,7],[4,12]]});helado(267,-19,'#c89068');
// los dos pilares del puentecito, con la canaleta en el medio
for(const x of [290,372]){R(x-4,-6,9,6,$h);R(x-1,-46,4,42,$d);R(x+2,-46,1,42,'#8494b8');R(x-3,-48,8,3,RJ);bomb(x+1,-50,5,'#ff9c88')}
// la escollera y su farolito verde
N(44,i=>{const x=374+hs(i,91)*46,a=min(1,(x-368)/16),y=-hs(i,92)*17*a,r=5+hs(i,93)*4;EB(x-r,y-r*.8+2,r*2,r*1.5,['#4c5c84',$h,'#6c80a4'][i%3]);R(x-r*.5,y-r*.8+2,r,1,'#94a8c4')});R(384,-16,32,2,'#94a8c4');
R(409,-46,7,31,'#e8ece8');R(414,-46,2,31,'#94a4c0');R(409,-38,7,6,HV);R(409,-26,7,6,HV);R(407,-48,11,2,$h);bomb(412,-51,8,'#70f0a0');R(409,-55,7,1,$h);
aire(w,'#28407818');
},
piso(w,h){muelle(w,h,101);for(const [x,y,c] of [[54,44,$i],[72,50,$i],[94,40,$i],[300,46,$j],[316,40,$j],[140,72,'#f0c060'],[384,62,$i]])pez(x,y,c);
// una raya que planea sobre el fondo, y el ancla dormida
{const c='#5c749c';pg(c,196,62,212,54,230,62,214,69);pg(lt(c,.2),200,61,212,55,224,61,212,63);tl(c,1,228,62,240,64,254,60);P(204,59,INK);P(208,57,INK)}
N(w,x=>{const y=88+rd(3*sin(x*.05)+2*sin(x*.13));R(x,y,1,h,'#3c4c78');P(x,y,'#7c8cb0')});{const c='#8494b4';R(110,68,3,20,c);EB(108,63,7,7,c);R(104,73,15,2,c);tl(c,3,101,80,104,87,112,89,120,87,123,80)}N(14,i=>tl(i%2?'#3c7c7c':'#2c6470',2,12+i*31,90,14+i*31,80,11+i*31,72-hs(i,3)*8))},
vivo(w,t){deDia('puerto',w);N(6,hoja);N(2,n=>{kororo(n,0);kororo(n,1);nada(n)});
const n=cp(rd(2.6-3.4*cos(t*.55)),0,5),c=hoja(n);D(c,290,-52);D(flipX(c),321,-52);
const lu=q=>ho('mas'+q,140,120,()=>{g.translate(-150,116);LM.forEach(([x,y,c],i)=>{if(i%3!==q)R(x,y,2,2,c);else P(x,y,c);EB(x-2,y-2,6,6,c+'20')})});N(3,lu);D(lu(fl(t*2)%3),150,-116);
const p=fl(t*3)%2;D(kororo(p,0),384,-30);D(kororo(1-p,1),396,-30);const x=md(330-t*17,330);D(nada(fl(t*4)%2),x-20,30+sin(t*1.3)*5);N(3,i=>R(x+4+i*5,28+sin(t*2+i)*4-i*2,2,2,'#b8e0f080'))},
piezas:[{x:172,f:()=>S(66,[52,6],()=>{ // helado de crema con caramelo
R(0,28,64,18,'#f8c040');R(0,28,64,2,'#ffe490');R(0,42,64,4,'#c87c38');R(5,32,54,9,CR);txt('HOKEY POKEY',32,34,'#c84c3c',1,.5);R(26,8,38,20,'#38a8a8');R(57,8,7,20,'#207c8c');R(29,11,26,15,'#d8f4ec');for(const [x,c] of [[31,$1],[39,'#f8a0b0'],[47,'#a8e0a0']]){EB(x,13,7,7,c);pg('#d89850',x,18,x+7,18,x+3.5,25);P(x+2,15,'#c87830');P(x+4,16,'#c87830')}
R(-1,25,66,4,CR);R(-1,28,66,1,'#a8703c');N(10,i=>R(25+i*4,4,4,5,i%2?NU:RJ));R(24,0,41,4,CR);R(24,3,41,1,'#a8703c');for(const x of [10,52]){EB(x-6,40,13,13,INK);EB(x-5,41,11,11,RJ);EB(x-2,44,5,5,CR);R(x,41,1,11,CR);R(x-5,46,11,1,CR)}}),pl:[[0,65,27],[25,65,52]]}],
obst:[
{b:'st',x:120,f:()=>S(17,14,()=>{ // balde con cucuruchos
for(const [x,c] of [[1,'#ff88a8'],[6,$1],[11,'#78e0b0']]){EB(x-1,0,7,7,c);P(x+1,1,NU);R(x,6,5,3,'#e8a048')}pg('#e83c50',0,7,17,7,15,14,2,14);R(0,7,17,2,'#ff98a0');R(3,10,11,2,NU)})},
{b:'rl',v:32,x:314,n:8,fps:10,f:i=>memo('cabo',()=>giro(7,(u,v,rr)=>rr<5?'#7c4428':rr<12?'#fff0c0':abs(u-v)<1.6?'#38a0c8':(fl(rz(rr))%2?'#f0b050':'#c87c30')))[i]},
{b:'hg',x:352,hb:[15,9],f:()=>S(19,[20,54],()=>{
R(0,-54,19,4,'#c87838');R(0,-54,19,1,'#ffd090');EB(5,-52,9,9,$h);EB(7,-50,5,5,'#c8d4ec');N(11,i=>R(8+i%2,-44+i*4,2,3,'#f0d090'));EB(6,-2,7,7,$k);EB(8,0,3,3,INK);R(8,4,3,14,$k);R(4,6,11,2,'#ffb088');tl($k,3,1,11,4,16,9,18,14,16,17,11);R(8,4,1,12,'#ffb088');pg($k,-1,12,2,8,4,13);pg($k,19,12,16,8,14,13)})}
]};
AKL.esc.puerto=F1;
/* -- cola: muelle con norays y luces bajas. El puente del puerto queda atrás, en lejos -- */
AKL.esc.cola={w:240,
fondo(w){for(let i=0;i<=4;i++){const x=i*60;N(60,k=>P(x+k,-13+rd(5*sin(k/60*PI)),'#b89c90'))}
for(const x of [0,60,120,180,240]){R(x-4,-3,9,3,'#3c4870');R(x-3,-12,7,10,$b);R(x-3,-12,2,10,'#7c90b8');EB(x-5,-16,11,6,$c);R(x-3,-15,6,1,'#b8c8e0')}
for(const x of [30,150]){R(x-2,-10,5,10,$h);R(x-2,-10,1,10,'#94a8c8');bomb(x,-12,9);R(x-3,-15,7,2,$b)}
for(const [x,y] of [[72,0],[88,0],[80,-8]]){R(x,y-8,15,8,'#a87c64');R(x+1,y-7,13,6,'#4c4468');for(let i=2;i<14;i+=3)R(x+i,y-8,1,8,'#c89c78');R(x,y-8,15,1,'#e0b890')}EB(84,-21,6,6,RJ);dorm(168,0,G3);gente(204,0,{p:1,c:'#d87858',b:'#44548c',d:1,go:AM,br:[[7,10],[6,12]]});tl('#c8a888',1,210,-10,224,-26);R(192,-6,8,6,'#5ca0b8');R(191,-7,10,2,'#a8dce0');michi(216,0,{sit:1,c:G1,d:1,bu:RJ});aire(w,'#28407818')},
piso(w,h){muelle(w,h,121);for(const [x,y,c] of [[40,44,$j],[54,50,$j],[164,58,'#f0c060'],[212,42,$i]])pez(x,y,c);N(w,x=>{const y=88+rd(3*sin(x*PI/60)+2*sin(x*PI/24));R(x,y,1,h,'#3c4c78');P(x,y,'#7c8cb0')})},
vivo(w,t){deDia('cola',w);const b=n=>ho('bot'+n,46,34,()=>{g.translate(0,n);R(20,2,1,20,$d);P(20,1,$0);EB(18,-1,5,5,'#fff0c040');pg(TC[1],22,4,32,18,22,18);pg('#dce0ec',4,20,40,20,35,28,9,28);R(6,22,33,1,RJ);R(8,29,30,1,'#7c94bc')});N(2,b);D(b(sin(t*1.4)>0?1:0),106,-60);
L(224,-26,226+sin(t)*1.5,-2,'#a8c0d860')}
};
}
/* Auckland, los volcanes y la costa: el puente colgante del bosque, los alcatraces de Muriwai y el cráter con ovejas. */
{
const M={},memo=(k,f)=>M['aklb_'+k]||(M['aklb_'+k]=f());
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+5.7)*43758.5453;return q-fl(q)};
const N=(n,f)=>{for(let i=0;i<n;i++)f(i)},D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const pg=(c,...l)=>PG(l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),c),tl=(c,k,...l)=>TL(l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),c,k);
const ZZ='#fffdf2',PLA='#c8e0d0',V1='#6aa860',V2='#4a8a58',V3='#2f6a4e',V4='#24504a',MU='#8cb850',MA='#a87850',M2='#7a5648',M3='#54404a',TR='#5a4650',AZ='#3a78b0',RO='#d8484c',AM='#f4c048',NA='#f08838',GAT=['#e8954a','#5a5468','#f4e6d0','#a89cac','#c88a58'];
const sh=(c,k=.25)=>mix(c,'#3a4a78',k),ai=(c,k=.3)=>mix(c,'#cfe8e6',k);
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q}; // tiñe solo lo ya pintado
const velo=(x,y,w,h,c='#d8f0ea',a='20')=>encima(()=>N(4,i=>R(x+i*5,y+i*4,w-i*10,h-i*4,c+a)));
// vecinos sin contorno: x centro, y pies. 21 px de alto; mo: mochila
const gente=(x,y,o={})=>{const d=o.d||1,n=o.ch?6:0,al=(o.sit?16:21)-n,s=o.sk||SKINS[1],T=y-al,top=o.top||AZ,bot=o.bot||'#5a5a84',pe=o.pelo||'#5a3a38',F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,T+b,w,h,c),py=al-(o.sit?3:7-(n>>1)),hh=n?6:7;
if(o.mo){F(-8,hh-1,5,al*.46,o.mo);F(-8,hh-1,1,al*.46,sh(o.mo));F(-8,hh-3,6,2,lt(o.mo,.4));F(-7,hh+4,3,2,sh(o.mo))}
if(o.sit){F(-2,al-4,8,3,bot);F(4,al-2,2,2,bot)}else{F(-2,py,2,al-py,bot);F(1,py,2,al-py,bot);F(-2,al-2,3,2,o.bo||'#6a4440');F(1,al-2,3,2,o.bo||'#6a4440')}
F(-3,hh,7,py-hh+(o.sit?0:1),top);F(-3,hh,1,py-hh+1,sh(top));EB(x-3,T,8,hh+1,s);F(-3,0,7,2,pe);F(-3,1,2,o.largo?8:4,pe);P(x+d,T+4,INK);P(x+d*3,T+4,INK);
if(o.hat){R(x-6,T+1,13,1,o.hat);R(x-3,T-2,7,3,o.hat);R(x-3,T-2,2,1,lt(o.hat,.3));R(x-3,T,7,1,sh(o.hat,.5))}
(o.br||[[-4,al*.62],[5,al*.62]]).forEach((m,i)=>{L(x+(i?3:-3),T+hh+1,x+m[0],T+m[1],sh(top,i?.05:.25),2);R(x+m[0],T+m[1],2,2,s)})};
// michi parado o sentado, 20 y 17 px; el sombrero deja las orejas afuera
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GAT[0],cl=lt(c,.45),co=sh(c,.4),h=o.sit?16:19,T=y-h,top=o.top;if(o.mo){R(x-d*7-2,T+8,5,9,o.mo);R(x-d*7-2,T+6,5,2,lt(o.mo,.4))}else tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,lt(top,.4));else EB(x-1,T+10,5,6,cl);
pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);if(o.zz){R(e-4,T+5,2,1,INK);R(e+3,T+5,2,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co);
if(o.hat){R(x-4,T-4,9,5,o.hat);R(x-4,T-4,3,1,lt(o.hat,.4));R(x-4,T,9,1,sh(o.hat,.5));R(x-8,T+1,17,1,o.hat);pg(c,x-9,T+2,x-8,T-4,x-5,T+1);pg(c,x+5,T+1,x+8,T-4,x+9,T+2)}
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
// fronda de helecho: sale con ángulo a, se dobla hacia el piso y termina en punta
const fronda=(x,y,a,n,c,c2,cu=1.5)=>{const s=cos(a)<0?-1:1;for(let i=0;i<n;i++){const u=i/n,q=a+s*cu*u*u,l=1+rd(n*.17*sin(PI*min(1,u*.8+.2)));x+=cos(q);y+=sin(q);if(i%2){L(x,y,x-s*l*.4,y+l,c);P(x+s,y-1,c)}P(x,y,c2)}};
// ponga: tronco fino con cicatrices, corona de frondas; el envés plateado asoma en las de abajo
const ponga=(x,y,h,r,k=0,c=q=>q)=>{const X=u=>x+rd(3*sin(u*2+k));for(let j=0;j<h;j++){const u=j/h,a=X(u),w=6-u*2;R(a-w/2,y-j,w,1,c(j%5<1?TR:j%5<3?M2:'#8c6858'));P(a-w/2,y-j,c('#a88468'))}const a=X(1),b=y-h;
N(5,i=>fronda(a,b,-2.9+i*.65,r*.9,c(V4),c(V3),2));N(7,i=>fronda(a,b,-3.3+i*.58,r,c(i%3===1?PLA:i%2?V2:V3),c(i%3===1?'#f0fff4':V1),1.7+hs(i,k)*.5));N(5,i=>fronda(a,b-1,-2.6+i*.52,r*.72,c(V1),c(MU),1.3));
for(const s of [-1,1]){L(a+s*2,b,a+s*4,b-8,c('#a8b060'));R(a+s*4-1,b-10,3,3,c('#c8c878'));P(a+s*4,b-9,c(V3))}};
// nikau: tronco anillado, cuello verde inflado y plumero parado
const nikau=(x,y,h,r,c=q=>q)=>{R(x-2,y-h,5,h,c('#8a8a78'));R(x+1,y-h,2,h,c('#6c7070'));for(let j=4;j<h;j+=5)R(x-2,y-j,5,1,c('#b4b498'));N(7,i=>fronda(x,y-h-10,-2.5+i*.32,r,c(i%2?V3:V2),c(V1),i%6?.7:1.3));EB(x-4,y-h-10,9,12,c('#7cb058'));R(x+1,y-h-8,3,8,c(V2))};
const mata=(x,y,r,k=0,c=q=>q)=>N(7,i=>fronda(x,y,-2.95+i*.46,r*(.75+hs(i,k)*.4),c(i%2?V2:V3),c(i%3?V1:MU),1.5));
// copas del monte: hilera de árboles redondos de r a r*1.6, con luz arriba
const monte=(x0,x1,f,r,c,k=0)=>{for(let x=x0,i=0;x<x1;x+=r*.62,i++){const q=r*(.8+hs(i,k)*.6),y=f(x)+hs(i,k+1)*r*.7,d=hs(i,k+2)>.5?c:mix(c,V4,.1);EB(x-q,y-q,q*2,q*2.2,sh(d,.13));EB(x-q*.92,y-q,q*1.7,q*1.5,d);N(q*.9,j=>{const a=-2.9+hs(j,i+k)*2.3,m=q*(.35+hs(j,i+k+4)*.6);R(x+cos(a)*m-1,y+sin(a)*m,3,1,lt(d,.14+hs(j,k)*.14));P(x+cos(a)*m+1,y+sin(a)*m+1,sh(d,.16))})}for(let x=x0;x<x1;x++)R(x,f(x)+r*.6,1,150-f(x),sh(c,.13))};
// roca volcánica partida en columnas desparejas; m: cuánto musgo
const piedra=(x,y,s=0,m=.2)=>{const X=x+4*sin(y*.045+s)+2*sin(y*.13+x*.02)+400,k=fl(X/7+.8*sin(X*.05)),k2=fl((X+1)/7+.8*sin((X+1)*.05)),p=11+hs(k,s)*17,Y=y+400+hs(k,s+1)*30,f=fl(Y/p),b=Y-f*p,q=hs(k,f+s),c=q>.7?'#74868a':q>.35?'#5e7078':'#4e5e6a';return q<m&&b<3+hs(x,3)*5?(hs(x,y)>.6?MU:V1):b<1.2?lt(c,.24):k!==k2?'#3e4c5a':b>p-2?sh(c,.2):hs(x>>1,y)>.9?lt(c,.1):c};
const viste=(id,e,LB)=>{const v=e.vivo;e.vivo=(w,t)=>{v(w,t);if(AKL.luz)AKL.luz(id,e,t,LB)};AKL.esc[id]=e}; // la luz del momento es de a.js

/* ---------- puente: el colgante de los Waitakere frente a una cascada de tres saltos ---------- */
{
const e={w:420,perfil:[[94,-8,16,4],[378,8,16,4]],tablas:[[150,26],[226,26],[302,26]]},py=x=>-rd(perfilE(e,x)),AG=29; // AG: el agua de la pileta
const CAS=[[205,20,-124,-84],[196,38,-80,-36],[184,62,-32,AG]]; // x, ancho, de, a
// pared del fondo y pileta en corte: la comparten el fondo y el piso
const poza=(w,b)=>{for(let y=0;y<AG;y++)for(let x=100;x<392;x++)P(x,y,mix(piedra(x,y,2,.12),'#2c4450',.35));
for(let y=AG;y<b;y++)for(let x=100;x<392;x++){const k=clamp((y-AG)/80,0,1),v=sin(x*.07+y*.5+sin(y*.3)*2)+sin(x*.16-y*.3)*.6;P(x,y,y===AG?'#e8fff8':mix(v>1.1?'#6cc4b8':v>-.3?'#48a4a4':'#3c949c','#1c5064',k))}
N(20,i=>{const x=112+hs(i,3)*260;pg('#a8e8d818',x,AG+1,x+10,AG+1,x-14,b,x-34,b)});
for(let x=100;x<392;x++){const a=104+5*sin(x*.05)+3*sin(x*.17);for(let y=rd(a);y<b;y++)P(x,y,hs(x>>2,y>>1)>.6?'#4c6870':'#3c545e')}N(18,i=>{const x=104+i*15,r=5+hs(i,6)*7;EB(x,104+hs(i,5)*8,r*2,r*1.3,'#5c7878');EB(x+2,105+hs(i,5)*8,r*1.2,r*.5,'#84a098')});
N(9,i=>{const x=118+i*30;N(4,k=>tl(k%2?'#3c8068':'#2c6458',1,x+k*3,108,x+k*3+2,98,x+k*4-2,88-hs(i,k)*8))})};
const cae=n=>memo('cae'+n,()=>draw(90,190,()=>{g.translate(-170,130);CAS.forEach(([x,w,a,b],q)=>{for(let y=a;y<b;y++){const ab=(y-a)*.06*(q+1);for(let i=-ab;i<w+ab;i++){const c=fl(i/2+q*20+40),r=hs(c,q),k=(y-n*7-r*28+280)%28;if(r<.1&&y>a+5)continue;P(x+i,y,k<3+r*9?'#ffffff':k<17?'#dcf4f2':r>.5?'#b0e0e0':'#94d0d4')}}N(w/5+2,i=>EB(x-6+i*5,b-4+(i+n)%2*2,9,6,(i+n)%3?'#ffffff':'#d0f0ec'))})}));
// anguila de aleta larga, 34 px
const anguila=n=>memo('ang'+n,()=>draw(42,14,()=>{for(let i=0;i<36;i++){const u=i/36,y=7+3.4*sin(i*.26-n*PI/2)*(.3+u*.7),w=i<4?3:4.5*(1-u*u*.75);R(3+i,y-w/2-(i>9?1:0),1,1,'#8c9468');R(3+i,y-w/2,1,w,'#3c4438');R(3+i,y+w/2-1,1,1,'#a8a878')}const y=rd(7+3.4*sin(-n*PI/2)*.3);P(5,y-1,'#f4e08c');R(3,y+1,3,1,'#c8c490')}));
// abanico: la cola abierta es más grande que el pajarito
const abanico=n=>memo('aba'+n,()=>draw(19,16,()=>{N(7,i=>L(10,9,10+7*cos(-1.1+i*.3+n*.1),9+7*sin(-1.1+i*.3+n*.1),i%2?'#fff8e8':'#54484c'));EB(4,6,8,6,'#d89c68');EB(4,6,7,3,'#6c5850');EB(2,3,6,6,'#54484c');P(3,5,'#fff8e8');P(4,5,'#1c1430');P(1,6,INK);R(3,8,3,1,'#fff8e8');if(n)pg('#7c6458',7,7,12,2,11,8);else pg('#7c6458',7,8,13,13,8,10)}));
const nene=n=>memo('nene'+n,()=>draw(26,26,()=>{gente(12,25,{ch:1,sk:SKINS[2],top:AM,bot:AZ,hat:RO,mo:'#58a878',br:n?[[-4,9],[7,-2]]:[[-4,9],[7,3]]})}));
const colgante=()=>memo('colg',()=>draw(330,100,()=>{g.translate(-80,-0+82);
// torres y cables del puente
for(const x of [114,372]){R(x-4,-74,4,84,MA);R(x+3,-74,4,84,M2);R(x-7,-76,17,4,'#c09068');R(x-7,-76,17,1,'#e8c494');R(x-4,-50,11,3,M2);L(x-3,-72,x+4,-52,M2);R(x-1,-79,5,3,'#8c949c')}
const cab=x=>-70+44*(1-((x-243)/129)**2);for(let x=114;x<=372;x++){R(x,cab(x),1,2,'#8c8c94');P(x,cab(x),'#d8d8d0')}L(112,-72,88,-6,'#8c8c94');L(374,-72,400,-6,'#8c8c94');
for(let x=122;x<370;x+=8){L(x,cab(x),x,8,'#a8a8a4');}for(const y of [-10,-1])R(114,y,260,1,'#b8b4a8');for(let x=118;x<370;x+=4)L(x,-10,x+4,7,'#8c94907c');
// caminantes con mochila
gente(196,8,{top:RO,mo:AZ,hat:'#e8d8a8',br:[[6,8],[8,7]]});R(203,-6,4,4,'#4a4058');gente(286,8,{top:'#58a0a0',mo:NA,largo:1,sk:SKINS[0],pelo:'#8a5a3c',br:[[-5,13],[6,12]]});michi(350,8,{c:GAT[3],top:RO,mo:AM,d:-1,br:[[-7,12],[7,12]]});L(342,-6,340,8,MA)}));
e.fondo=w=>{
g.save();g.beginPath();g.rect(0,-190,w,240);g.clip();
// monte de atrás, en capas de aire
monte(0,w,x=>-112+9*sin(x*.021+1),13,ai(V2,.6),1);for(const [x,h] of [[52,14],[92,22],[322,24],[362,15]])nikau(x,-98,h,15,q=>ai(q,.5));monte(0,w,x=>-84+8*sin(x*.03),13,ai(V2,.42),2);
// acantilado con sus tres escalones, comido por el monte a los costados
for(let x=104;x<326;x++){const d=abs(x-215),T=d<28?-127:d<50?-122+(d-28)*.3:d<74?-104+(d-50)*.5:-84+(d-74)*.75,Y=rd(T+3*sin(x*.23)+2*sin(x*.61));for(let y=Y;y<14;y++)P(x,y,y<Y+3+hs(x,2)*5?(hs(x,y)>.5?MU:V1):ai(piedra(x,y,1,.13),.16))}
monte(0,142,x=>-62+x*.2+(x>104?(x-104)*.8:0),11,ai(V2,.22),3);monte(292,w,x=>-34-(x-292)*.24-(x<320?0:4),11,ai(V2,.22),4);monte(0,112,x=>-26+3*sin(x*.1),9,ai(V3,.12),5);monte(332,w,x=>-24+3*sin(x*.1),9,ai(V3,.12),6);
for(const [x,y,n] of [[190,-82,52],[180,-34,72]]){EB(x,y-2,n,7,'#48606c');EB(x+2,y-2,n-4,3,'#a8dcd8')}
poza(w,14);D(cae(0),170,-130);
for(const [x,y,r] of [[182,-84,13],[248,-82,12],[166,-40,15],[262,-40,14],[196,-122,10],[234,-122,11],[146,-14,16],[288,-12,15]])mata(x,y,r,x);
nikau(150,-34,44,20,q=>ai(q,.14));nikau(292,-38,52,22,q=>ai(q,.14));
encima(()=>N(4,i=>R(0,-112+i*26,w,140,'#d8f0ea14')));
g.restore();
// dos orillas con helechos arborescentes
ponga(60,2,84,36,1);ponga(352,8,92,38,4);ponga(14,2,112,40,2);ponga(408,2,104,36,3);
for(const [x,r] of [[4,20],[40,17],[84,18],[396,18],[416,20]])mata(x,py(x)+1,r,x);
// cartel del sendero con su triángulo naranja
R(400,-40,3,40,M2);R(385,-44,33,13,M2);R(386,-43,31,11,V3);txt('TRACK',402,-40,ZZ,1,.5);pg(NA,398,-29,405,-29,401,-23)};
e.piso=(w,h)=>{g.save();g.translate(0,-8);poza(w,h+8);g.restore();
// bota perdida en el fondo, con un cangrejo de arroyo adentro
R(262,88,8,10,'#b06848');R(262,95,14,5,'#b06848');R(262,99,15,2,M3);R(263,87,6,2,'#e8a070');EB(261,80,9,8,'#c86a50');L(262,82,257,77,'#c86a50');L(268,82,273,77,'#c86a50');EB(255,74,4,4,'#c86a50');EB(272,74,4,4,'#c86a50');P(263,82,INK);P(267,82,INK);
// orillas: tierra con raíces; a la izquierda, cueva de luciérnagas de seda
for(const [a,b] of [[0,110],[378,w]])for(let x=a;x<b;x++){const o=a?x-a:b-1-x;for(let y=0;y<h;y++){if(o<4+4*sin(y*.13+a)+2*sin(y*.4)+y*.05)continue;const r=hs(x>>1,y>>1);P(x,y,y>58+4*sin(x*.08)?piedra(x,y,7,0):r>.9?'#8c6858':r<.12?'#48343c':y>30?'#5c4448':'#6c5048')}R(x,0,1,1,'#f0f8c0');R(x,1,1,2,MU);R(x,3,1,3+hs(x,1)*6,hs(x,5)>.5?V1:V2);if(hs(x,8)>.7)R(x,7,1,3+hs(x,4)*4,V3)}
N(5,i=>tl('#94705c',2,8+i*21,8,5+i*22,24,12+i*20,40,6+i*22,56));
EB(16,18,70,48,'#2c2c44');EB(19,21,64,42,'#1c2440');N(15,i=>{const x=24+i*3.8,y=26+abs(i-7)*1.1,l=5+hs(i,2)*13;L(x,y,x,y+l,'#4c7c90');R(x-1,y+l,2,2,'#8cfff0');EB(x-3,y+l-2,7,7,'#6cf0e81c')});pg('#6c5460',58,24,64,24,65,33,61,37,57,33);EB(58,33,6,5,'#8c7078');P(59,35,INK);P(62,35,INK);R(28,58,46,3,'#48a4a4');R(34,59,20,1,'#a8f0e4');
N(3,i=>EB(388+i*11,20+i%2*16,9,7,'#8c7c78'));
// tablero: tablones sobre dos cables
for(let x=108;x<380;x++){if(e.tablas.some(([a,n])=>x>=a&&x<a+n))continue;const i=fl((x-108)/7),k=(x-108)%7;R(x,0,1,1,k===6?MA:ZZ);R(x,1,1,2,k===6?M2:i%3?'#dcb488':'#ecc898');R(x,3,1,5,k===6?M3:k<2?'#b08460':MA);R(x,8,1,2,'#6c6470');if(i%4===2&&k<5)R(x,3,1,2+hs(x,2)*5,V1);if(hs(x,6)>.86)R(x,10,1,3+hs(x,7)*8,V2)}
for(const [x,n] of e.tablas){g.clearRect(x,0,n,5);for(const a of [x-2,x+n])R(a,2,2,9,M3);R(x,8,n,1,'#8c8c94')}};
e.vivo=(w,t)=>{colgante();N(4,i=>{cae(i);flipX(anguila(i))});N(2,i=>{flipX(abanico(i));nene(i)});
const c=cae(fl(t*9)%4);g.drawImage(c,0,0,90,138,170,-130,90,138);g.drawImage(c,0,148,90,20,170,18,90,20);
D(colgante(),80,-82);const n=fl(t*5)%4;D(anguila(n),344-(t*13)%236,34);D(flipX(anguila((n+2)%4)),108+(t*9+90)%232,50);
const X=262+30*sin(t*1.3)+9*sin(t*4.1),Y=-54+12*sin(t*2.3)+5*cos(t*3.7),s=cos(t*1.3)*39+37*cos(t*4.1)>0;D((s?flipX:q=>q)(abanico(fl(t*9)%2)),X-9,Y-8);
N(5,i=>P(X+(s?14:-14)+6*sin(t*5+i*2),Y+6*cos(t*4+i*1.7),'#fff8d8'));D(nene(fl(t*2.4)%2),260,-17)};
e.piezas=[{x:16,pl:[[0,70,26],[38,70,50]],f:()=>S(70,51,()=>{ // roca de basalto con un ruru en el hueco y el armarito del mapa
for(let x=1;x<69;x++){const a=26+max(0,3-x)*2+max(0,x-66)*2;for(let y=a;y<51;y++){const k=fl((x+1.5*sin(y*.3))/9),b=(y+hs(k,3)*20)%13,q=((x+1.5*sin(y*.3))%9+9)%9;P(x,y,q<1||b<1?'#48586c':b<2||q<2?'#b4c8d0':y>45?'#607488':k%3===1?'#8ca4b0':'#7890a0')}}
EB(29,33,17,15,'#2c2438');EB(33,37,9,10,'#8a6a50');R(35,40,2,2,ZZ);R(39,40,2,2,ZZ);P(36,41,INK);P(40,41,INK);pg(AM,37,42,40,42,38,45);
for(let i=0;i<16;i++)R(2+i*4,29,3,2+(i*7)%5,'#78c048');EB(4,44,10,7,'#58a848');EB(56,43,12,8,'#58a848');EB(58,43,7,3,'#98d860');
R(40,5,27,21,'#2c8c64');R(40,5,3,21,'#60c090');R(63,5,4,21,'#1c6448');R(45,8,16,15,'#fff4d0');tl('#e07838',1,47,20,50,16,53,18,56,12,59,11);EB(47,10,5,3,'#48a8b0');pg(NA,56,17,60,17,58,21);
R(0,25,70,4,'#a8704c');R(0,25,70,1,CREAM);R(37,1,33,4,'#a8704c');R(37,1,33,1,CREAM)})}];
e.obst=[
{b:'rl',x:122,n:8,v:32,fps:10,f:i=>memo('plato',()=>giro(7,(u,v,rr)=>rr>38?'#fff8e8':rr>27?'#b82840':abs(u)<1&&v<3||abs(v+1)<1&&abs(u)<4||v>0&&v<4&&abs(abs(u)-v*.8)<1?'#ffd840':u<0?'#f04858':'#e03850'))[i]}, // plato enlozado con una estrella
{b:'st',x:92,hb:[11,13],f:()=>S(14,17,()=>{R(1,4,12,13,'#f0702c');R(1,4,3,13,'#ffa050');R(10,4,3,13,'#b84420');R(3,10,8,6,'#ffb040');R(3,10,8,1,CREAM);R(6,12,2,2,'#b84420');EB(0,0,14,5,'#3a78d8');R(3,0,1,5,CREAM);R(10,0,1,5,CREAM)})},
{b:'fl',x:276,n:2,v:56,y:[7,9],amp:1,f:i=>S(24,16,()=>{ // kotare, el martin pescador
pg('#1c70c0',17,8,24,6,24,10,17,12);EB(7,6,12,9,'#ffa848');EB(9,5,11,6,'#20b0d0');EB(4,3,10,9,'#20b0d0');R(6,4,5,1,'#88e8f0');R(4,7,9,2,'#203060');EB(5,9,8,4,ZZ);R(6,6,2,2,ZZ);P(6,7,INK);pg('#505878',5,6,-1,8,5,10);if(i){pg('#2858c8',11,7,18,7,21,-1,16,0);L(13,5,17,1,'#70a0f8')}else{pg('#2858c8',12,8,19,8,20,16,16,15);L(14,9,17,14,'#70a0f8')}})}];
e.halo=[[50,-10,20,'#8cfff0'],[215,-40,70,'#a8e0ff']];e.lu=CAS.flatMap(([x,w,a,b],q)=>Array.from({length:Math.ceil((min(b,8)-a)/4)},(_,j)=>{const s=j*.24*(q+1);return [x-s,a+j*4,w+s*2,4,0,'70']}));
viste('puente',e,[[136,-28,'#8cfff0'],[146,-40,'#8cfff0'],[158,-20,'#8cfff0'],[170,-54,'#8cfff0'],[256,-60,'#8cfff0'],[270,-34,'#8cfff0'],[282,-22,'#8cfff0'],[296,-14,'#8cfff0'],[128,-14,'#8cfff0'],[246,-94,'#8cfff0']])
}

/* ---------- muriwai: la colonia de alcatraces arriba del acantilado, con las olas abajo ---------- */
{
const e={w:420,perfil:[[112,40,84,5]]},AR='#d8b088',GU='#c8bcb0';
const flax=(x,y,h,k=0)=>N(11,i=>{const a=-2.35+i*.155,n=h*(.6+hs(i,k)*.45);tl(i%3?V2:i%2?V1:V3,2,x+i-5,y,x+i-5+cos(a)*n*.6,y+sin(a)*n*.7,x+i-5+cos(a)*n,y+sin(a)*n+(i%3?0:3));if(i===4||i===7){L(x+i-5,y,x+cos(a)*h,y-h*1.35,'#7c5048');N(4,j=>R(x+cos(a)*h*(1-j*.09)-(j%2)*2,y-h*1.35+j*3,3,2,'#c85848'))}});
// alcatraz echado en su nido, 9 px; d mira; de pie si p
const alca=(x,y,d=1,p=0)=>{const F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,y+b,w,h,c);if(!p){EB(x-5,y-1,11,3,'#94806c')}else F(0,0,2,1,'#5c6470');F(-4,-5,8,5,'#fffef6');F(-5,-3,3,2,'#40384c');F(-4,-1,6,1,'#ccd4dc');F(1,-8,3,4,'#fffef6');F(1,-10,4,3,'#f4c878');F(5,-9,3,1,'#a8b8c8');P(d>0?x+4:x-4,y-9,'#2c3c5c')};
const pichon=(x,y)=>{EB(x-4,y-6,8,7,'#ffffff');EB(x-3,y-9,6,5,'#f4f4f0');R(x-2,y-7,3,2,'#40384c');R(x-4,y-6,2,1,'#40384c');P(x+3,y-3,'#d4dce0')};
// cima chata vista un poco desde arriba: guano claro y nidos en hileras parejas, a un picotazo de distancia
const cima=(x0,x1,y,al,k)=>{for(let x=x0;x<x1;x++){const u=(x-x0)/(x1-x0),a=y-al*sin(PI*min(1,u*1.0))**.22+hs(x>>2,k)*2,b=y+3+2*sin(x*.2+k);for(let j=rd(a);j<b;j++)P(x,j,j<a+1?'#fff0d8':hs(x>>1,j)>.84?'#b4a49c':hs(x>>2,j)>.8?'#dcd4c8':GU)}
for(let r=0;r<fl(al/11);r++)for(let x=x0+9+(r%2)*7,i=0;x<x1-8;x+=15,i++){const Y=y-al+11+r*11,h=hs(i,r+k);if(sin(PI*(x-x0)/(x1-x0))**.22*al<al-r*11-2)continue;if(h>.84)pichon(x,Y);else alca(x,Y,h>.4?1:-1,h<.12)}};
// pared de arenisca ocre sobre lava negra, comida por el mar
const pared=(x0,x1,y,b,k,s0=0)=>{for(let x=x0;x<x1;x++)for(let j=y;j<b;j++){const u=(j-y)/(b-y),q=(3+5*u)*(1+.6*sin(j*.21+k)),iz=x-x0,de=x1-x;if((s0<1&&iz<q)||(s0!==1&&s0!==-1&&de<q))continue;const v=fl((j+3*sin(x*.05+k)+1.5*sin(x*.17))/6),r=hs(v,k),gr=hs(fl((x+v*5)/9),v+k);let c=u>.72?(gr>.6?'#6c6478':'#565066'):r>.7?'#e8c498':r>.35?AR:'#bc9078';if(gr<.16)c=sh(c,.22);if((j+3*sin(x*.05+k)+1.5*sin(x*.17))%6<1)c=lt(c,.18);if(iz<q+4&&s0<1)c=lt(c,.2);if(de<q+9)c=sh(c,.24);P(x,j,c)}N((x1-x0)/14,i=>{const X=x0+12+hs(i,k)*(x1-x0-26),Y=y+8+hs(i,k+1)*(b-y)*.4;EB(X-4,Y,9,4,sh(AR,.35));if(i%2&&X<300)alca(X,Y+2,i%4?1:-1);else if(X<300) mata(X,Y+3,6,i)})};
const ola=n=>memo('ola'+n,()=>draw(250,44,()=>{g.translate(0,34);N(3,q=>{for(let x=0;x<250;x++){const y=-26+q*11+2*sin(x*.07+q*2+n*PI/2)+1.5*sin(x*.19-n*PI/2);R(x,y,1,1+(sin(x*.05+q*3+n)>0?1:0),'#ffffff');if(hs(x>>1,q+n)>.45)R(x,y+2,1,2,'#c8ece4')}});
for(const [x,w] of [[24,88],[150,100]]){N(w/5,i=>{const h=[5,11,16,8][(n+i%2)%4]*(.5+hs(i,x));EB(x+i*5-4,-h*.5-4,9,8,i%3?'#ffffff':'#d8f4ee');if(h>9)N(3,j=>P(x+i*5+hs(i,j)*10-5,-h-3-hs(j,i)*8,'#ffffff'))})}}));
const vuela=n=>memo('vu'+n,()=>draw(30,22,()=>{const y=[0,3,20][n],m=[4,7,15][n],x=[11,7,9][n];pg('#d0d8dc',17,10,21,10,x+11,y,x+9,y+1);pg('#fffef6',12,11,19,11,x+5,y,x+1,y+1);pg('#40384c',x+3,(m+y)/2,x+8,(m+y)/2,x+5,y,x+1,y+1);EB(6,8,17,5,'#fffef6');R(8,12,12,1,'#d0d8dc');R(21,8,5,4,'#f4c878');R(26,9,3,1,'#a8b8c8');P(24,9,'#2c3c5c');pg('#40384c',7,10,2,8,2,12)}));
const oscu=n=>memo('osc'+n,()=>tinted(vuela(n),'#0a1452'));
const saludo=n=>memo('sal'+n,()=>draw(28,18,()=>{for(const s of [-1,1]){const x=14+s*7;EB(x-5,16,11,2,'#94806c');EB(x-4,9,8,8,'#fffef6');R(x+(s>0?2:-5),13,3,2,'#40384c');L(x-s*2,11,14+s*3,6-n,'#fffef6',2);R(13+s*3-(s>0?0:1),3-n+(s>0?n:0),4,3,'#f4c878');L(14+s*2,3-n,14-s*(n?1:0),0,'#a8b8c8')}}));
const mira=n=>memo('mir'+n,()=>draw(34,30,()=>{gente(22,29,{ch:1,sk:SKINS[0],top:AM,bot:AZ,pelo:'#c87840',largo:1,d:-1,br:n?[[-7,-3],[6,4]]:[[-6,8],[5,9]]})}));
const foca=n=>memo('foc'+n,()=>draw(38,16,()=>{EB(6,5-n,24,11+n,'#7c6468');EB(8,5-n,18,5,'#987c78');pg('#7c6468',26,9,36,11,35,15,25,15);EB(0,5,12,9,'#7c6468');EB(-1,9,6,4,'#a88c84');R(3,9,2,1,INK);P(0,9,INK);L(0,11,-1,13,ZZ);pg('#5c4850',12,12,18,12,13,16,9,16)}));
const frente=()=>memo('fre',()=>draw(224,70,()=>{g.translate(20,60);{for(let x=2;x<196;x+=24){const y=-rd(perfilE(e,x+1));R(x,y-14,3,15,MA);R(x+2,y-14,1,15,M2);R(x-1,y-15,5,2,'#d8b088')}for(let x=4;x<194;x++){const a=-rd(perfilE(e,x)),u=((x-2)%24)/24;P(x,a-11+4*sin(PI*u),'#e8d0a8');P(x,a-10+4*sin(PI*u),'#a8846c')}}flax(12,2,30,1);flax(98,1,14,5)}));
e.fondo=w=>{
// el mar cerquita, verde jade, con la playa larga y negra que se pierde al norte
for(let x=0;x<w;x++){const T=-36+rd(1.5*sin(x*.09));for(let y=T;y<8;y++){const v=sin(x*.05+y*.6)+sin(x*.13-y*.4)*.6;P(x,y,v>1.15?'#a8e0d4':v>.5?'#58b0ac':v>-.7?'#409ca0':'#348890')}}
pg('#4c4a5c',0,-44,130,-39,176,-31,0,-34);pg('#6c6880',0,-44,120,-40,130,-39,0,-41);N(26,i=>R(i*6,-46+i*.24+hs(i,1)*2,7,3,ai(V2,.4)));N(9,i=>R(8+i*17,-36+hs(i,2)*2,9,1,'#a898c0'));
// Motutara, el islote de la punta
pared(26,112,-84,4,1);cima(22,116,-83,24,1);
// el acantilado grande, que cierra a la derecha
pared(182,w,-112,-30,4,1);for(let x=150;x<184;x++){const T=-78+(184-x)*1.7+3*sin(x*.5);for(let y=rd(T);y<4;y++)P(x,y,mix(piedra(x,y,4,0),'#5c4c78',.35))}
cima(176,w,-111,34,7);
encima(()=>N(3,i=>R(-24,-90+i*30,w+48,200,'#d8f0f014')));
// mirador de madera, con baranda y largavista
{const y=-62;R(318,y,86,5,'#b08868');R(318,y,86,1,'#ecd0a4');R(318,y+4,86,1,M2);N(12,i=>R(320+i*7,y+1,1,3,M2));for(const x of [322,360,396]){R(x,y+5,4,18,MA);R(x+3,y+5,1,18,M2)}L(326,-42,358,y+5,M2,2);L(364,-42,394,y+5,M2,2);
gente(334,y,{top:RO,hat:'#e8d8a8',d:-1,br:[[-7,6],[-7,8]]});R(324,y-15,5,4,'#4a4058');gente(384,y,{top:'#8a6ab0',pelo:'#e8e0dc',largo:1,d:-1,falda:0,br:[[-6,11],[7,3]]});michi(369,y,{c:GAT[4],top:'#4a9a90',d:-1,br:[[-8,12],[6,12]]});
R(318,y-11,86,2,'#c8a07c');R(318,y-11,86,1,'#f0d8ac');for(let x=318;x<404;x+=6)R(x,y-10,1,10,'#c8a07c');for(const x of [318,360,401]){R(x,y-13,3,14,MA);R(x-1,y-16,5,4,'#e8d8a8');R(x-1,y-17,5,1,M3)}}
// escalera de acceso, soga y cartelito con la silueta de un alcatraz
D(frente(),-20,-60);
g.save();g.translate(116,-40);R(88,-32,3,33,M2);R(77,-44,25,16,M2);R(78,-43,23,14,'#3c7894');EB(84,-37,10,5,ZZ);pg(ZZ,87,-36,92,-36,95,-42);R(93,-37,3,2,AM);R(96,-36,2,1,'#c8d4dc');pg('#1c2c48',82,-36,86,-36,83,-33);g.restore();
flax(214,-39,20,2);flax(309,-39,17,6);flax(411,-39,30,3);
};
e.piso=(w,h)=>{
const cv=draw(w,h+44,()=>{g.translate(0,44);for(let x=0;x<w;x++)for(let y=-44;y<h;y++){const lv=46-36*clamp((x-90)/130,0,1),Y=y+4*sin(x*.03)+2*sin(x*.11)+80,v=fl(Y/7),r=hs(v,3),gr=hs(fl((x+v*5)/11),v);let c=Y>lv+80?'#4c4860':r>.66?'#e0b88c':r>.3?'#cca07c':'#b08470';if(gr<.18)c=sh(c,.18);if(Y%7<1)c=lt(c,.15);P(x,y,c)}
// lava almohadillada: rollos negros que se enfriaron bajo el agua
N(175,i=>{const x=(i%25)*18+(fl(i/25)%2)*9-8+hs(i,1)*4,y=56-36*clamp((x-90)/130,0,1)+fl(i/25)*14+4*sin(x*.03)+hs(i,2)*3,r=8+hs(i,3)*3;EB(x-r,y-r*.7,r*2,r*1.5,'#383448');EB(x-r+1,y-r*.7+1,r*2-3,r*1.5-3,i%4?'#5c566e':'#6c647c');EB(x-r+3,y-r*.7+2,r,3,'#8880a0');N(3,j=>L(x,y,x+(j-1)*5,y+5,'#4a445c'))});});for(let x=0;x<w;x++)g.drawImage(cv,x,53-rd(perfilE(e,x+.5)),1,h-9,x,9,1,h-9);
// cueva con agua donde duerme un lobo marino
EB(14,13,86,50,'#2c2a40');EB(18,16,78,44,'#383650');for(let x=20;x<94;x++){const b=60-abs(x-57)*.25;R(x,46+rd(sin(x*.3)),1,max(0,b-46),'#348890');P(x,46+rd(sin(x*.3)),'#c8ece4')}EB(34,41,44,12,'#6c647c');EB(38,41,34,4,'#8880a0');txt('Z',42,26,'#c8d8f0');txt('Z',47,20,'#a0b0d0');
// madrigueras de petrel
EB(345,17,38,21,'#5c4448');EB(348,19,32,16,'#3c2c3c');R(352,33,24,2,'#d8b888');EB(355,26,9,8,'#f0ecdc');EB(357,27,3,3,'#ffffff');EB(365,24,10,10,'#a8acc0');EB(364,21,8,7,'#c0c4d4');P(365,24,INK);R(362,25,2,1,'#201828');
for(const x of [246]){EB(x,17,34,20,'#5c4448');EB(x+3,19,28,15,'#3c2c3c');EB(x+9,23,17,10,'#8488a0');R(x+15,24,11,3,'#5c5c78');EB(x+5,20,10,10,'#a8acc0');R(x+8,23,2,2,INK);R(x+2,25,4,2,'#201828');R(x+7,27,4,2,'#d8dce8');R(x+7,33,19,2,'#d8b888')}
R(0,0,w,1,ZZ);R(0,1,w,2,'#e8c8a0');R(0,3,w,5,MA);R(0,8,w,2,'#5c4448');for(let x=0;x<w;x+=8){R(x+7,1,1,2,'#a87c5c');R(x+7,3,1,5,M2);P(x+2,4,M2);P(x+3,6,'#c89870')}let p=perfilE(e,0);for(let x=1;x<w;x++){const q=perfilE(e,x+.5);if(rd(q)!==rd(p)){R(x-2,2,2,14,'#ecd0a4');R(x,3,1,12,M2)}p=q}};
e.vivo=(w,t)=>{N(4,ola);N(3,i=>{flipX(vuela(i));flipX(oscu(i))});N(2,i=>{saludo(i);mira(i);foca(i)});
const o=ola(fl(t*3)%4);g.drawImage(o,0,0,113,34,0,-34,113,34);D(frente(),-20,-60);
[[70,-128,.55,44,9,0],[190,-160,.42,70,6,2],[320,-164,.5,50,5,4]].forEach(([x,y,v,a,b,f])=>{const u=t*v+f,c=vuela(sin(u*1.7)>.1?0:[0,1,2,1][fl(t*7+f)%4]);const vo=cos(u)>0?q=>q:flipX,X=x+a*sin(u)-15,Y=y+b*sin(u*2)-8,no=AKL.noche?AKL.noche():0;D(vo(c),X,Y);if(no>.01){g.globalAlpha=no*.62;D(vo(oscu([0,3,20].findIndex((_,i)=>c===vuela(i)))),X,Y);g.globalAlpha=1}});
D(saludo(fl(t*2.2)%2),226,-129);D(mira(fl(t*1.6)%2),332,-91);D(foca(fl(t*.8)%2),38,28)};
e.piezas=[{x:234,pl:[[0,72,28],[36,72,53]],f:()=>S(72,54,()=>{ // cajones de la guardafauna: huevos de práctica, catalejo y anillos
R(0,29,72,25,'#3a88b8');R(0,29,3,25,'#78c0e0');R(66,29,6,25,'#28608c');R(0,40,72,2,'#28608c');for(const x of [10,42]){R(x,34,18,15,CREAM);R(x,34,18,1,ZZ)}EB(15,37,8,9,'#a8d8d0');P(17,39,ZZ);R(43,35,16,13,'#8cd0dc');pg('#ffffff',46,48,48,42,54,42,56,48);EB(47,36,8,7,'#ffc860');pg('#5c7088',54,38,59,40,54,41);P(52,39,INK);
R(38,5,32,21,NA);R(38,5,3,21,'#ffc080');R(65,5,5,21,'#b85828');R(38,14,32,2,'#b85828');EB(47,8,14,14,CREAM);EB(49,10,10,10,'#3a88b8');EB(51,11,4,4,'#c8f0f8');
R(0,26,72,4,'#d8a070');R(0,26,72,1,CREAM);R(0,29,72,1,M2);R(35,1,37,4,'#d8a070');R(35,1,37,1,CREAM);R(35,4,37,1,M2)})}];
e.obst=[
{b:'rl',x:150,n:8,v:34,fps:10,f:i=>memo('somb',()=>giro(8,(u,v,rr)=>rr>50?'#d89840':rr>22?(u>0&&abs(v)<2?RO:'#ffd868'):rr>11?RO:v<0?'#fff4b8':'#ffd868'))[i]},
{b:'st',x:216,hb:[17,11],f:()=>S(20,13,()=>{ // prismáticos olvidados
for(const x of [0,11]){R(x+1,3,8,8,'#2c4cc8');R(x+1,3,2,8,'#6c94f8');EB(x,7,9,6,'#1c2c80');EB(x+1,8,7,4,'#ff9838');P(x+3,9,ZZ);R(x+2,0,5,4,'#f4c048')}R(8,4,4,4,'#f4c048')})},
{b:'fl',x:340,n:2,v:58,y:[7,9],amp:1,f:i=>S(23,14,()=>{ // mapa que se llevó el viento
const y=i?3:0;pg('#ffe070',0,3+y,7,0+(3-y),7,10+(3-y),0,13-(3-y));pg('#ff9068',8,3-y,15,y,15,10+y,8,13-y);pg('#ffe070',16,y,22,3,22,13,16,10+y);tl(RO,1,2,8,6,7,10,6,14,8,19,6);R(18,4,2,2,'#3aa088');R(3,5,2,2,'#3a88d8')})}];
viste('muriwai',e,[[318,-77,'#ffd890'],[360,-77,'#ffd890'],[401,-77,'#ffd890']]);
}

/* ---------- volcan: día de esquila en el borde de un cráter dormido, y abajo la burbuja tibia que ronca ---------- */
{
const e={w:420,perfil:[[18,6,20],[38,18,34],[72,6,20],[328,-6,20],[348,-18,34],[382,-6,20]]},py=x=>-rd(perfilE(e,x)),G1='#8ac058',G2='#6aa850',G3='#4e8c4c',G4='#b8dc78',CX0=176;
// oveja de 14 px; o.p pelada, o.c cara
const oveja=(x,y,d=1,o={})=>{const F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,y+b,w,h,c),l=o.l||'#fff8e8',c=o.c||'#5c5058';for(const a of [-5,-2,2,5])F(a,-4,1,4,c);if(o.p){EB(x-7,y-10,14,7,'#f4d0c0');F(-4,-10,7,1,'#fff0e4');F(-6,-4,9,1,'#d8a8a0')}else{EB(x-8,y-12,16,10,l);for(let i=0;i<5;i++){EB(x-8+i*3,y-13+(i%2),5,5,l);P(x-6+i*3,y-7+i%2*2,sh(l,.22))}F(-6,-4,10,1,sh(l,.3))}
const m=o.come?5:0;F(6,-12+m,4,6,c);F(9,-10+m,3,4,c);F(5,-12+m,2,2,sh(c));if(!o.p)F(5,-14+m,4,3,l);P(d>0?x+8:x-8,y-10+m,'#ffffff')};
const cim=x=>{const d=max(0,abs(x-CX0)-68),u=min(1,d/126);return -112+u*u*(3-2*u)*122}; // la loma del cono
const cono=w=>{for(let x=0;x<w;x++){const T=rd(cim(x)+1.2*sin(x*.3)),lu=clamp((x-CX0)/170,-1,1);for(let y=T;y<8;y++){const s=y+abs(x-CX0)*.1+2*sin(x*.05),v=((s%13)+13)%13;let c=mix(G1,G3,clamp(.25+lu*.55,0,1));if(v<1.6)c=lt(c,.3);else if(v>10.5)c=sh(c,.16);const r=hs(x,y);if(r>.93)c=lt(c,.2);else if(r<.05)c=sh(c,.15);if(y<T+2)c=G4;P(x,y,c)}}
// el cráter, un cuenco de pasto con escoria roja en la pared
for(let y=-124;y<-88;y++)for(let x=CX0-72;x<CX0+72;x++){const u=(x-CX0)/72,v=(y+107)/17;if(u*u+v*v>1)continue;const k=(x-CX0)*.4+(y+107)*1.2,r=sqrt(u*u+v*v);let c=mix('#3c7850',G1,clamp(.5+u*.4+v*.25,0,1));if(fl(r*6+.4)!==fl(r*6+.18))c=lt(c,.22);if(r>.62&&v<-.1&&hs(fl((u+1)*18),4)>.55)c=r>.8?'#b86c54':'#9c5a4c';if(r<.34)c=lt('#7cb858',hs(x,y)*.2);P(x,y,c)}
N(72,i=>{const a=i*PI/36;R(CX0+72*cos(a)-1,-107+17*sin(a),4,2,sin(a)>0?G4:'#a8c878')})};
const rebano=n=>memo('reb'+n,()=>draw(20,17,()=>{const y=16-(n%2);oveja(9,y,1);if(n%2){R(4,15,2,1,'#5c5058')}}));
const esquila=n=>memo('esq'+n,()=>draw(40,30,()=>{ // la oveja se sienta para la esquila, tranquila
EB(12,13,15,16,'#fff8e8');EB(15,17+n,10,12-n,'#f4d0c0');EB(16,6,8,9,'#fff8e8');R(17,9,6,7,'#e8ccb4');R(18,11,1,2,INK);R(21,11,1,2,INK);R(19,14,2,1,'#a87070');R(14,9,3,2,'#e8ccb4');R(23,9,3,2,'#e8ccb4');R(12,27,4,2,'#5c5058');R(24,27,4,2,'#5c5058');gente(32,29,{d:-1,sk:SKINS[2],top:'#4a4a68',bot:AZ,hat:'#c89858',br:[[-8,11+n*3],[-9,8]]});R(21-n,16+n*3,4,3,'#d8d8e0');EB(3,23,10,6,'#fffdf2');EB(8,25,9,4,'#e8e0d8')}));
const barre=n=>memo('bar'+n,()=>draw(34,28,()=>{michi(18,27,{c:GAT[4],top:RO,hat:'#e8c878',d:-1,br:[[-9,10],[-6-n*2,14]]});L(9,14,5+n*3,24,'#c89868');R(2+n*3,23,7,4,'#e8c878');R(2+n*3,25,7,1,'#a87c4c')}));
const perro=n=>memo('per'+n,()=>draw(24,17,()=>{const y=n;EB(5,5+y,13,7,'#3c3848');R(12,7+y,5,5,ZZ);for(const x of [6,9,14,16])R(x,11,2,5,x>12?ZZ:'#3c3848');L(5,7+y,1,3+n*2,'#3c3848',2);P(1,3+n*2,ZZ);EB(14,1+y,8,8,'#3c3848');R(18,1+y,1,6,ZZ);R(19,6+y,4,2,ZZ);P(23,6+y,INK);P(19,4+y,ZZ);pg('#3c3848',14,3+y,15,-1+y,18,2+y)}));
const burb=n=>memo('bur'+n,()=>draw(96,46,()=>{const h=[11,14,17,14][n];EB(48-h-3,24-h-1,h*2+6,h*2+4,'#f08848');EB(48-h,24-h,h*2,h*2,'#ffb458');EB(48-h*.65,24-h*.8,h*.6,h*.4,'#fff4c0');EB(48+h*.1,24-h*.1,h*.6,h*.5,'#ffc878'); // la burbuja asoma del charco de lava tibia
for(let x=0;x<96;x++){const u=(x-48)/48,a=24+rd(1.2*sin(x*.3+n*PI/2)),b=26+17*sqrt(max(0,1-u*u));for(let y=a;y<b;y++)P(x,y,y<a+1?'#ffe898':y<a+3?'#ffb458':hs(x>>2,(y+x*.2)>>2)>.78?'#a84c40':y<a+9?'#f08848':'#d06444')}}));
const zeta=()=>memo('zet',()=>draw(5,5,()=>txt('Z',0,0,'#ffe0b0')));
e.fondo=w=>{cono(w);
for(const [x,y,d,o] of [[130,-101,1,{come:1}],[163,-96,-1,{}],[196,-99,1,{come:1}],[212,-104,-1,{}],[26,-3,1,{come:1}],[104,-64,1,{come:1}]])oveja(x,y,d,o);
encima(()=>N(3,i=>R(-24,-104+i*30,w+48,200,'#d8f0ea14')));
// el pastor cuenta ovejas desde la ladera
michi(206,-58,{c:GAT[0],top:'#4a7ab0',hat:'#e8c878',d:-1,br:[[-9,8],[7,3]]});L(196,-76,196,-57,'#a87850',2);L(196,-77,200,-79,'#a87850',2);L(201,-78,201,-75,'#a87850',2);R(200,-52,14,2,G4);
// picnic en una terraza de la ladera
{const y=-46;pg(RO,54,y+5,96,y+5,90,y-2,60,y-2);N(4,i=>pg(ZZ,58+i*10,y+5,63+i*10,y+5,65+i*8,y-2,61+i*8,y-2));gente(60,y+2,{sit:1,top:AM,bot:AZ,pelo:'#3a2a34',sk:SKINS[3]||SKINS[2],br:[[5,9],[9,7]]});gente(90,y+2,{sit:1,d:-1,top:'#58a0a0',largo:1,br:[[-6,8],[-9,8]]});R(71,y-5,9,6,'#c08850');R(71,y-5,9,1,'#e8b878');L(72,y-6,78,y-6,'#8a5a40');EB(82,y-1,4,3,'#78b048')}
// galpón de feria: chapa acanalada, fardos y banderines
{const A=234,B=322,y=-30,T=y-54;R(A,T,B-A,54,'#9c6c5c');N(15,i=>{R(A+i*6,T,5,54,i%2?'#a87864':'#b08070');});R(A,y-22,B-A,1,'#7c5450');
N(3,i=>{const x=A+5+i*13;R(x,y-19-(i%2)*4,12,19+(i%2)*4,'#d8ccb8');R(x,y-19-(i%2)*4,12,1,ZZ);R(x+9,y-18,3,18,'#b8a89c');R(x+3,y-12,5,5,'#8a6a8c')});
EB(300,y-47,15,15,M3);EB(302,y-45,11,11,CREAM);L(307,y-39,307,y-43,M3);L(307,y-39,310,y-38,M3);
for(const x of [A,B-5]){R(x,T,5,54,MA);R(x+4,T,1,54,M2)}
pg('#7c98a8',A-10,T+4,A+4,T-14,B-4,T-14,B+10,T+4);for(let i=0;i<24;i++){const x=A-8+i*4.5;L(A+4+i*3.45,T-13,x,T+3,i%2?'#a8c0c8':'#64808f')}R(A-10,T+4,B-A+20,2,'#4c6474');R(A+4,T-15,B-A-8,2,'#c8dce0');
R(260,T-10,38,17,M3);R(261,T-9,36,15,'#3c6c84');txt('WOOL',279,T-7,CREAM,2,.5);
N(14,i=>{const x=A+2+i*6.2;pg([RO,AM,ZZ,'#58a0a0'][i%4],x,T+6,x+5,T+6,x+2.5,T+12)})}
// la que ya está pelada se mira al espejo
R(222,-54,9,24,MA);R(223,-53,7,20,'#b8dce8');L(224,-36,229,-46,'#ffffff');oveja(213,-30,1,{p:1});
// pirca de piedra volcánica a la derecha, cerco y molinete a la izquierda
for(let x=338;x<w;x++){const y=py(x)-13+rd(sin(x*.4));R(x,y,1,15,'#54485c')}N(66,i=>{const x=338+(i%11)*7.6+(fl(i/11)%2)*3,y=py(x+3)-13+fl(i/11)*4.6;if(i<33)EB(min(x,w-8),y,8,6,['#7c7084','#8c6c74','#6c6478'][i%3])});N(9,i=>R(342+i*9,py(342+i*9)-14,4,1,G2));
for(let x=2;x<54;x+=13){const y=py(x);R(x,y-17,3,18,MA);R(x+2,y-17,1,18,M2)}for(const o of [14,8])for(let x=0;x<44;x++)R(x,py(x)-o,1,2,o>9?'#c8a07c':MA);
for(const x of [6,30,332,366,398,412]){const y=py(x);N(5,i=>L(x+i*2-4,y,x+i*3-6,y-4-hs(i,x)*4,i%2?G2:G4));if(x%4)N(2,i=>R(x+i*5-3,y-7-i,2,2,i?'#fff4a0':ZZ))}
};
e.piso=(w,h)=>{const L0=[[18,'#7c5848'],[34,'#a85c4c'],[42,'#8c8090'],[64,'#64586c'],[999,'#4c4660']];
for(let x=0;x<w;x++){const lift=perfilE(e,x+.5),o=3*sin(x*.04)+1.5*sin(x*.13);for(let y=4;y<h;y++){const Y=y+o+(30-lift)*.35;let i=0;while(Y>L0[i][0])i++;let c=L0[i][1];const r=hs(x>>1,y>>1);if(i<3){if(r>.9)c=lt(c,.2);else if(r<.12)c=sh(c,.2);if(i&&Y-L0[i-1][0]<1.2)c=lt(c,.25)}else{const k=fl((x+3*sin(y*.07))/9),b=((y+hs(k,i)*40)%23);if(((x+3*sin(y*.07))%9+9)%9<1.2)c=sh(c,.35);else if(b<1)c=sh(c,.28);else if(b<2)c=lt(c,.2);else if(((x+3*sin(y*.07))%9+9)%9<3)c=lt(c,.12)}P(x,y,c)}
R(x,0,1,1,'#f4fcc0');R(x,1,1,2,G4);R(x,3,1,2+hs(x,1)*5,hs(x,3)>.4?G1:G2);if(hs(x,6)>.7)R(x,7,1,2+hs(x,2)*5,G3)}
// la cámara del volcán: una sala tibia en la roca, con su chimenea tapada
pg('#3c3450',204,28,216,28,220,13,200,13);EB(136,17,148,72,'#3c3450');EB(140,20,140,66,'#5c3c50');EB(148,26,124,56,'#74444c');EB(160,34,100,46,'#94504c');N(12,i=>{const x=148+i*11,a=23-10*(1-abs(i-5.5)/6);pg('#4c3c54',x,a+4,x+7,a+4,x+3,a+13+hs(i,1)*7)});
N(5,i=>R(22+i*22,24+hs(i,4)*4,5,3,'#d8c8b8'));EB(290,20,34,18,'#4c3440');EB(302,24,17,12,'#b89880');EB(316,29,5,5,ZZ);EB(296,26,10,9,'#c8a890');R(298,30,2,1,INK);pg('#b89880',302,27,311,21,312,24,304,29);P(296,31,'#e08890')};
e.vivo=(w,t)=>{N(4,burb);N(2,i=>{rebano(i);esquila(i);barre(i);perro(i);flipX(perro(i));flipX(rebano(i))});zeta();
D(burb([0,1,2,3][fl(t*1.4)%4]),162,-4);N(3,i=>{const u=(t*.35+i/3)%1;if(u<.85)D(zeta(),226+u*24+3*sin(u*9),2-u*8)});
const u=(t*.05)%1,ida=u<.5,X=128+(ida?u:1-u)*2*50,Y=x=>-105+17*sqrt(max(0,1-((x-CX0)/76)**2)),gi=ida?q=>q:flipX;N(4,i=>{const x=X+i*15;D(gi(rebano(fl(t*6+i)%2)),x-9,Y(x)-15)});const p=ida?X-22:X+66;D(gi(perro(fl(t*7)%2)),p-12,Y(p)-15);
D(esquila(fl(t*3)%2),272,-59);D(barre(fl(t*2.4)%2),240,-57)};
e.piezas=[{x:112,pl:[[0,76,28],[38,76,54]],f:()=>S(76,55,()=>{ // fardos de lana prensada
const fardo=(x,y,w,h,c,s)=>{R(x,y,w,h,c);R(x,y,3,h,lt(c,.4));R(x+w-5,y,5,h,sh(c,.25));for(const a of [.3,.7]){R(x+w*a,y,2,h,s)}R(x,y+h-2,w,2,sh(c,.25))};
fardo(0,30,38,25,'#fff0d0',RO);fardo(38,30,38,25,'#f4dcb8','#3a88b8');fardo(39,5,36,22,'#fff0d0','#48a068');EB(12,36,14,13,RO);EB(14,38,10,9,'#fff8e8');R(17,41,1,2,INK);R(20,41,1,2,INK);txt('35',58,41,'#3a5a88',1,.5);N(5,i=>EB(42+i*6,8-(i%2)*2,7,6,'#ffffff'));
R(0,27,76,4,'#c08a5c');R(0,27,76,1,CREAM);R(36,1,40,4,'#c08a5c');R(36,1,40,1,CREAM)})}];
e.obst=[
{b:'rl',x:216,n:8,v:32,fps:10,f:i=>memo('ovil',()=>giro(7,(u,v,rr)=>rr>40?'#c02c5c':u>0&&v>0?((u+v)%3?'#ff5c94':'#ffb0cc'):u<=0&&v<0?((u-v+20)%3?'#ff5c94':'#ffc8dc'):(v+9)%3?'#ec4080':'#ff90b8'))[i]},
{b:'st',x:252,hb:[11,14],f:()=>S(13,18,()=>{ // tarro de leche
R(1,7,11,11,'#58b8e8');R(1,7,3,11,'#b0e8ff');R(9,7,3,11,'#2c7cb8');pg('#58b8e8',1,8,3,4,10,4,12,8);R(3,2,7,3,'#2c7cb8');R(2,0,9,3,'#ffd048');R(2,0,9,1,CREAM);R(1,11,11,2,ZZ);R(4,14,5,2,ZZ)})},
{b:'fl',x:356,n:2,v:62,y:[7,9],amp:1,f:i=>S(18,8,()=>{ // disco volador del picnic
EB(0,1,18,6,'#ff7a30');EB(1,0,16,5,'#ffc040');EB(5,1,8,3,i?'#fff0a0':'#ff7a30');R(i?3:11,3,4,1,'#ffffff');R(3,6,12,1,'#c04420')})}];
e.lu=[[162,-2,96,44,1],[261,-93,36,15]];e.halo=[[279,-56,40,'#ffd890'],[210,14,60,'#ff9850']];
viste('volcan',e,[0,1,2,3,4].map(i=>[240+i*19,-74,'#ffd890']));
}
}
/* Auckland, c: la calle de las villas (villas), los invernaderos del Domain (invernadero) y la playa de arena negra (playa) */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k),Q=(l,f)=>l.forEach((q,i)=>f(q,i)),N=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+6.4)*43758.5453;return q-fl(q)};
const SK=SKINS,CR='#fffaf0',BL='#f4f2ec',MO='#3c3a68',HE='#4a8a58',HO='#2f6a4e',PL='#c8e0d0',PO='#d83a40',PA='#8ac058',MR='#3a98a0',AM='#f4c048',atan=Math.atan2,LU='#ffe4a0',LA='#a85c50',TI='#6a5464',GT=['#e8954a','#5a5468','#f4e6d0','#a89c98','#c88a58'];
const c0='#ffffff',c1='#c88880',c2='#7a4a30',c3='#5e9a70';
const sh=(c,k=.22)=>mix(c,MO,k);
const encima=f=>{g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation='source-over'},aire=(x,y,w,h,a)=>encima(()=>R(x,y,w,h,'#e0f0ec'+a));
let LB=[];const LS={villas:[],invernadero:[],playa:[]};
const foco=(x,y,c=LU)=>{R(x,y,2,2,'#fff4d0');LB.push([rd(x),rd(y),c])};
const luz=(id,e,t)=>AKL.luz&&AKL.luz(id,e,t,LS[id]);
/* ---------- gente y michis (sin contorno: son decorado) ---------- */
const gente=(x,y,o={})=>{const d=o.d||1,n=o.ch?1:0,al=n?16:21,s=o.sk||SK[1],T=y-al,top=o.top||MR,bot=o.bot||'#4a5a88',pe=o.pelo||'#4a3438',F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,T+b,w,h,c),py=al-(n?5:7),hh=n?7:8,z='#5a4a60';
F(-2,py,2,al-py,bot);F(1,py,2,al-py,bot);if(o.corto){F(-2,py+3,2,al-py-4,s);F(1,py+3,2,al-py-4,s)}F(-2,al-1,3,1,z);F(1,al-1,3,1,z);
if(o.falda)pg(o.falda,x-3,T+py-2,x+4,T+py-2,x+5,T+py+4,x-4,T+py+4);F(-3,hh-1,7,py-hh+1,top);F(-3,hh-1,1,py-hh+1,sh(top,.3));if(o.del){F(-1,hh,5,py-hh+3,o.del);F(-1,hh+3,5,1,sh(o.del,.12))}
EB(x-4,T,9,hh+1,s);F(-3,0,7,2,pe);F(-4,1,3,o.largo?9:4,pe);if(o.rod)EB(x-d*2-2,T-4,6,5,pe);
if(o.atras)EB(x-4,T,9,hh,pe);else{P(x+d,T+4,INK);P(x+d*3,T+4,INK);F(1,6,2,1,'#c8604c')}
if(o.paja){EB(x-4,T-4,9,7,'#f0dca0');R(x-7,T+1,15,1,'#e0c080');R(x-4,T,9,1,o.paja)}if(o.vis){F(-4,-1,8,3,o.vis);F(3,1,4,1,sh(o.vis,.3))}if(o.gorro){R(x-4,T-3,9,4,c0);EB(x-5,T-6,11,5,c0)}
(o.br||[[-4,al*.62],[4,al*.62]]).forEach((m,i)=>{L(x+(i?3:-3),T+hh,x+m[0],T+m[1],sh(top,i?.05:.25),2);R(x+m[0],T+m[1],2,2,s)})};
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GT[0],cl=lt(c,.45),co=sh(c,.35),h=o.sit?16:20,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else Q([-4,2],a=>{R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)});
R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,lt(top,.4));else EB(x-1,T+10,5,6,cl);
pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK);P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co);
if(o.paja){EB(x-4,T-3,9,6,'#f0dca0');R(x-9,T+1,19,1,'#e0c080');R(x-4,T,9,1,o.paja);pg(c,x-8,T+2,x-8,T-3,x-4,T+1);pg(c,x+4,T+1,x+8,T-3,x+8,T+2)}
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,c)=>{const s=sh(c,.3);EB(x-8,y-7,16,8,c);EB(x-2,y-6,9,6,lt(c,.12));R(x-1,y-7,1,3,s);R(x+2,y-7,1,3,s);tl(s,2,x+7,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);P(x-9,y-4,INK);P(x-8,y-3,INK);P(x-7,y-4,INK);P(x-4,y-4,INK);P(x-3,y-3,INK);P(x-2,y-4,INK);P(x-6,y-2,'#d06a6a')};
/* ---------- plantas y cosas ---------- */
const mata=(x,y,r,c=HE,k=1,f)=>{N(7,i=>{const a=i*.9,q=r*(.5+hs(i,x)*.25);EB(x+cos(a)*r*.6-q,y-r*.8+sin(a)*r*.35-q*.8,q*2,q*1.6,i%2?c:sh(c,.13))});N(rd(r*r*.32*k),i=>{const a=hs(i,x+1)*2*PI,m=r*sqrt(hs(i,x+2));R(x+cos(a)*m,y-r*.85+sin(a)*m*.7,2,1,f&&i%3===0?f:sin(a)<0?lt(c,.24):sh(c,.25))})};
const repollo=(x,y,h)=>{ // ti kouka, el árbol repollo: tronco fino y pompones de espadas
const tr=sh('#a89078',.15);tl(tr,3,x,y,x-1,y-h*.55);tl(tr,2,x-1,y-h*.5,x-9,y-h*.8);tl(tr,2,x-1,y-h*.5,x+8,y-h*.88);R(x+1,y-h*.5,1,h*.5,sh(tr,.3));
Q([[x-10,y-h*.84,11],[x+9,y-h*.94,12],[x-1,y-h*.7,9]],([a,b,r])=>N(17,i=>{const q=i/16*PI*1.36+PI*.82,e=r*(.8+hs(i,a)*.3);L(a,b,a+cos(q)*e,b+sin(q)*e*.95+1,i%3?'#7aa068':i%2?'#98b87c':'#587e5c',i%2?1:2)}))};
const helecho=(x,y,r,c=HE,n=7)=>N(n,i=>{const a=PI+(i+.5)/n*PI,X=x+cos(a)*r,Y=y+sin(a)*r*.75;let px=x,py=y;for(let j=1;j<=r;j+=2){const u=j/r,qx=x+(X-x)*u,qy=y+(Y-y)*u*(1.5-.5*u)+u*u*r*.42,m=(1-u)*r*.2+1;L(px,py,qx,qy,sh(c,.2));R(qx-1,qy-m*.5,1,m,i%2?c:lt(c,.18));px=qx;py=qy}});
const maceta=(x,y,w,h,c='#c87850')=>{pg(c,x-w/2,y-h,x+w/2,y-h,x+w/2-2,y,x-w/2+2,y);R(x-w/2-1,y-h-1,w+2,2,lt(c,.25));R(x+w/2-3,y-h+1,1,h-2,sh(c,.25))};
/* ---------- villas: casas eduardianas de madera, con galería calada y techo de chapa, y la esquina de los pasteles ---------- */
const tablas=(x,y,w,h,c)=>{R(x,y,w,h,c);for(let j=3;j<h;j+=3)R(x,y+j,w,1,sh(c,.13));R(x,y,1,h,lt(c,.5));R(x+w-2,y,2,h,sh(c,.16))};
const chapa=(x0,y0,x1,y1,a,b,c)=>{const h=y1-y0;for(let j=0;j<h;j++){const u=j/h,p=rd(x0+a*(1-u)),q=rd(x1-b*(1-u));for(let i=p;i<q;i++)P(i,y0+j,(i-x0)%4===0?sh(c,.2):(i-x0)%4===1?lt(c,.16):c)}R(x0+a,y0-1,x1-x0-a-b,2,lt(c,.35));R(x0-1,y1,x1-x0+2,2,CR);R(x0-1,y1+2,x1-x0+2,1,'#3c3a6850')};
const sash=(x,y,w,h,o=0)=>{R(x-2,y-2,w+4,h+4,CR);R(x-3,y-3,w+6,1,CR);R(x-3,y+h+2,w+6,1,sh(BL,.3));R(x,y,w,h,o?LU:'#7aa4b0');if(!o){pg('#a8ccd0',x,y+h*.6,x+w*.7,y,x+w,y,x,y+h)}R(x,y+h/2,w,1,CR);if(w>9)R(x+w/2,y,1,h/2,CR);if(o===2){R(x,y,2,h,'#e8b8a0');R(x+w-2,y,2,h,'#e8b8a0')}};
const calado=(x,y,w)=>{R(x,y,w,1,CR);R(x,y+4,w,1,CR);for(let i=0;i<w;i+=3){R(x+i,y+1,1,3,CR);P(x+i+1,y+2,CR)}}; // friso de madera torneada
const poste=(x,y,h)=>{R(x,y-h,2,h,CR);R(x+2,y-h,1,h,sh(BL,.35));R(x-1,y-h*.42,4,1,CR);Q([-1,1],d=>{for(let j=0;j<5;j++)P(x+(d>0?3+j:-1-j),y-h+5+(4-j),CR);R(x+(d>0?3:-3),y-h+5,3,2,CR)})};
const baranda=(x,y,w)=>{R(x,y-9,w,1,CR);R(x,y-2,w,1,CR);for(let i=1;i<w;i+=3)R(x+i,y-8,1,6,CR)};
const puerta=(x,y,c)=>{R(x-3,y-34,19,34,CR);R(x-1,y-32,15,4,LU);Q([0,5,10],a=>R(x-1+a,y-32,4,4,[PO,LU,HE][a/5]));R(x,y-27,13,27,c);R(x+2,y-25,4,11,'#f0d8a0');R(x+7,y-25,4,11,'#f0d8a0');P(x+3,y-20,PO);P(x+9,y-20,MR);R(x+2,y-11,4,8,sh(c,.25));R(x+7,y-11,4,8,sh(c,.25));P(x+11,y-13,AM)};
const chime=(x,y)=>{R(x,y-15,8,15,LA);R(x+6,y-15,2,15,sh(LA,.3));R(x-1,y-16,10,2,lt(LA,.3));R(x+1,y-20,2,4,'#c87850');R(x+5,y-20,2,4,'#c87850')};
const villa=(x,y,w,c,t,p)=>{ // baja: frente con gablete y ventanal a la izquierda, galería a la derecha
chime(x+w*.62,y-68);chapa(x+4,y-70,x+w,y-42,26,24,t);tablas(x+4,y-42,w-6,36,c);R(x+4,y-6,w-6,6,sh(TI,.1));for(let i=x+6;i<x+w-4;i+=5)R(i,y-5,1,5,sh(TI,.35));
sash(x+w-22,y-32,10,18,1);puerta(x+w-46,y-6,p);R(x+36,y-39,w-40,1,'#3c3a6860');R(x+36,y-38,w-40,4,'#3c3a6830');
chapa(x+34,y-49,x+w+3,y-40,3,3,lt(t,.1));calado(x+37,y-37,w-36);Q([x+w-24,x+w-1],a=>poste(a,y-6,32));baranda(x+w-23,y-6,22);R(x+36,y-7,w-32,2,CR);R(x+w-48,y-5,18,2,CR);R(x+w-49,y-3,20,3,BL);
tablas(x,y-44,38,38,lt(c,.15));R(x,y-6,38,6,sh(TI,.05));pg(lt(c,.15),x-1,y-43,x+19,y-70,x+39,y-43);for(let j=0;j<8;j++)R(x+18-j*2,y-64+j*3,j*4+2,1,sh(c,.12));
tl(CR,3,x-3,y-41,x+19,y-71,x+41,y-41);tl(sh(BL,.3),1,x-2,y-38,x+19,y-67,x+40,y-38);R(x+18,y-79,2,9,CR);R(x+17,y-76,4,1,CR);R(x+11,y-59,16,1,CR);N(5,i=>R(x+12+i*3,y-58,1,3+(i%2)*2,CR));R(x+18,y-59,2,8,CR);EB(x+15,y-53,8,7,sh(c,.2));EB(x+16,y-52,6,5,LU);
R(x+3,y-40,32,3,t);R(x+4,y-37,30,25,CR);sash(x+7,y-34,5,18,1);sash(x+15,y-34,9,18,2);sash(x+27,y-34,5,18,1);R(x+3,y-13,32,2,CR);R(x+5,y-11,28,5,lt(c,.1))};
const buzon=(x,y,c)=>{R(x,y-9,2,9,'#8a6a58');R(x-4,y-15,10,7,c);pg(sh(c,.4),x-6,y-15,x+1,y-20,x+8,y-15);R(x-2,y-13,6,1,sh(c,.6));R(x+6,y-17,1,5,PO);R(x+7,y-17,2,2,PO)};
const muro=(x,w,h=9)=>{R(x,-h,w,h,'#6c6880');N(rd(w/7)*2,i=>{const j=i%2,k=i>>1,a=x+k*7-j*3;EB(max(x,a),-h+j*4,min(7,x+w-a),5,['#908ca0','#7e7a92','#9c96a4','#86849c'][fl(hs(i,x)*4)]);P(max(x,a)+2,-h+j*4+1,'#b0acb8')});N(rd(w/11),i=>R(x+hs(i,x+5)*(w-5),-h-(i%2),4,2,'#88a878'))};
const pukeko=n=>memo('puk'+n,()=>draw(16,16,()=>{const c='#6474b4';R(6+(n?2:0),10,1,5,c1);R(9-(n?2:0),10,1,5,c1);R(6+(n?2:0),15,3,1,c1);R(8-(n?2:0),15,3,1,c1);EB(2,4,11,8,c);EB(3,4,9,4,'#525c98');pg(c0,2,6,0,4+n,3,8);R(10,2,3,5,c);EB(9,0,6,5,c);R(13,1,3,2,'#d07870');R(11,0,3,1,'#d07870');P(12,2,CR)}));
const pollito=n=>memo('pol'+n,()=>draw(8,7,()=>{EB(0,1,6,5,'#78748c');EB(3,0,4,4,'#78748c');R(7,1,1,1,'#d07870');P(5,1,CR);P(2+n,6,c1);P(4-n,6,c1)}));
const corta=n=>memo('cor'+n,()=>draw(40,26,()=>{gente(10,24,{top:'#e8a050',bot:'#6a7aa0',corto:1,paja:MR,sk:SK[2],br:[[2,12],[9,11]]});tl('#5a5868',1,18,14,27,20);R(24,17,11,5,'#cc7c74');R(24,17,11,1,'#f0b0a4');R(26,14,6,3,'#8a88a0');EB(23,20,5,5,'#6a6888');EB(32,20,5,5,'#6a6888');P(25,22,CR);P(34,22,CR);N(4,i=>R(18-i*3+n,19-((i*3+n*2)%6),2,1,PA))}));
const pastelero=n=>memo('pas'+n,()=>draw(30,30,()=>{gente(12,33,{top:CR,del:'#e88a80',gorro:1,sk:SK[4],br:[[-5,13],[9,n?8:10]]});const y=n?17:19;R(17,y,11,1,'#a8b0c0');EB(18,y-4,9,5,'#d89850');R(18,y-2,9,2,'#b87840')}));
const V1={w:400,lu:[[11,-44,5,18],[19,-44,9,18],[31,-44,5,18],[94,-42,10,18],[142,-78,9,17],[178,-78,9,17],[142,-42,9,18],[306,-34,54,22],[366,-32,13,24],[314,-88,68,16]],halo:[[24,-34,30,LU],[99,-34,20,LU],[333,-24,38,'#ffc070'],[163,-70,30,LU]],
fondo(w){LB=LS.villas=[];
// atrás: el vecindario, árboles y chimeneas
mata(112,-34,17,'#6f9f78');mata(222,-40,18,'#78a67c');mata(288,-30,15,'#6f9f78');mata(244,-28,14,'#86ae80');repollo(120,-10,86);repollo(275,-8,96);
villa(4,-10,104,'#f2efe6','#7a9a90','#b8504c');
// la villa de dos pisos, celeste, con doble galería
{const x=130,y=-10,W1=80,c='#b8d8dc',t='#a8685c';chime(x+14,y-98);chime(x+60,y-98);chapa(x-2,y-102,x+W1+2,y-78,20,20,t);tablas(x,y-76,W1,70,c);R(x,y-6,W1,6,TI);for(let i=x+2;i<x+W1;i+=5)R(i,y-5,1,5,sh(TI,.3));
R(x,y-76,W1,5,'#3c3a6830');sash(x+12,y-68,9,17,1);sash(x+48,y-68,9,17,2);R(x+31,y-71,9,27,CR);R(x+32,y-70,7,26,'#7aa4b0');michi(x+35,y-44,{c:GT[3],top:'#e8a0a0'});
R(x,y-41,W1,5,'#3c3a6838');puerta(x+52,y-6,HE);sash(x+12,y-32,9,18,1);sash(x+29,y-32,9,18);
R(x-3,y-44,W1+6,3,CR);R(x-3,y-41,W1+6,1,sh(BL,.35));calado(x-1,y-75,W1+2);calado(x-1,y-40,W1+2);Q([0,25,52,W1-2],a=>{poste(x+a,y-44,32);poste(x+a,y-6,36)});baranda(x,y-44,W1);baranda(x,y-6,50);R(x-3,y-7,W1+6,2,CR);R(x+50,y-5,20,2,CR);R(x+49,y-3,22,3,BL);
foco(x+44,y-34)}
dorm(72,-61,GT[0]);
// jardín: hortensias, feijoa con frutas, buzones y el muro de piedra volcánica
R(0,-11,300,11,'#8fb872');N(150,i=>R(hs(i,80)*298,-11+hs(i,81)*9,1,2,i%2?'#a8cc84':'#789f68'));R(0,-11,300,1,'#b0d08c');
Q([[52,'#b8a0e0'],[62,'#a0b8f0'],[115,'#f0a8c0'],[205,'#a0b8f0'],[216,'#e8b0d0']],([x,c])=>mata(x,-9,7,'#6a9868',1.6,c));
{const x=247,y=-8;tl('#a08a78',3,x,y,x,y-18);tl('#a08a78',2,x,y-14,x-10,y-26);tl('#a08a78',2,x,y-14,x+10,y-28);mata(x,y-20,20,'#7c9c80',1.2);N(13,i=>{const a=x-16+hs(i,61)*30,b=y-22-hs(i,62)*24;R(a,b,3,4,'#b0d070');P(a+1,b+4,'#5a7a58')});N(7,i=>{const a=x-15+hs(i,63)*30,b=y-24-hs(i,64)*20;R(a,b,3,2,'#f4e4e8');P(a+1,b,PO)})}
muro(0,124);R(126,-13,84,2,CR);R(126,-5,84,1,CR);for(let i=0;i<21;i++){R(126+i*4,-14,3,14,BL);P(127+i*4,-15,CR);R(128+i*4,-14,1,14,sh(BL,.2))}muro(212,88);buzon(121,0,'#e8b050');buzon(217,0,MR);
// la esquina de los pasteles: vidriera, alero sobre la vereda y la cola
tablas(300,-92,96,92,'#f0d8b8');R(298,-96,100,5,CR);pg('#f0d8b8',322,-96,322,-108,334,-114,362,-114,374,-108,374,-96);tl(CR,2,322,-97,322,-108,334,-114,362,-114,374,-108,374,-97);pg('#d89850',338,-101,358,-101,355,-97,341,-97);EB(337,-108,22,9,'#e8b060');N(4,i=>R(341+i*4,-107+(i%2),2,2,'#a86838'));
R(312,-90,72,20,'#9c4848');R(312,-90,72,1,'#e0a090');R(314,-88,68,16,'#b85450');txt('PIES',348,-85,'#fff0c0',2,.5);N(9,i=>foco(313+i*8.6,-69));
sash(306,-62,12,14,1);sash(378,-62,12,14);
R(303,-36,60,36,'#8a5048');R(306,-34,54,22,'#ffd898');R(306,-24,54,1,'#a87850');N(6,i=>{EB(308+i*9,-29,8,5,i%2?'#c88848':'#d89c58');R(308+i*9,-26,8,2,'#a86c40')});N(5,i=>{EB(309+i*10,-17,9,5,'#d89c58');R(309+i*10,-14,9,2,'#a86c40')});R(306,-34,54,1,sh(LU,.3));R(303,-12,60,2,CR);N(6,i=>R(305+i*10,-8,7,6,'#a86058'));
R(364,-34,17,34,CR);R(366,-32,13,24,'#ffd898');R(366,-8,13,6,'#8a5048');R(376,-18,1,4,AM);
chapa(296,-48,400,-39,4,0,'#7a9a90');Q([298,346,394],a=>poste(a,0,38));calado(299,-37,97);
R(392,-92,8,92,'#a86c60');for(let y=-92;y<0;y+=4)R(392,y,8,1,'#c89a88');R(391,-98,9,7,CR);
// los que esperan
gente(371,0,{top:'#7a68a8',pelo:'#d8d0d0',rod:1,sk:SK[0],falda:'#5a5088',d:-1});michi(383,0,{c:GT[1],top:AM,d:-1});
aire(-24,-180,w+48,190,'20');aire(-24,-30,w+48,40,'1c')
},
piso(w,h){N(w,x=>{const a=16+rd(1.4*sin(x*PI/40));R(x,12,1,a-12,'#7a9a68');R(x,a,1,h,'#6a4c50');R(x,a,1,2,'#543c48');const b=64+rd(4*sin(x*PI/50)+2*sin(x*.3));R(x,b,1,h-b,'#54506a');R(x,b,1,1,'#7a7690')});
N(rd(w*.8),i=>{const y=20+hs(i,2)*42;R(hs(i,1)*(w-6),y,2+hs(i,3)*4,1,i%3?'#7e5c5c':'#543c48')});
// abajo de todo, basalto
for(let x=0,i=0;x<w;i++){const k=9+fl(hs(i,9)*7);R(x,68+hs(i,8)*5,1,h,'#403c58');R(x+1,70,1,h,'#66627e');N(5,j=>{const y=74+j*22+hs(i,j)*14;R(x,y,k,1,'#403c58')});x+=k}
// la huerta: kumaras y zanahorias por abajo
N(9,i=>{const x=14+i*19+hs(i,5)*5;tl('#a8b888',1,x,14,x+1,24,x-2,30);N(3,j=>{const a=x-5+j*4,b=26+hs(i,j+20)*12;EB(a,b,5,9,j%2?'#b0586c':'#c87078');P(a+1,b+2,'#e8a0a0')})});
N(8,i=>{const x=302+i*12,b=17+hs(i,30)*3;pg(i%3?'#f09048':'#e87840',x-3,b,x+3,b,x,b+13+hs(i,31)*6);R(x-2,b+3,3,1,'#c86838');R(x-1,13,1,4,PA);R(x+1,12,1,5,'#a8d078')});
// erizo dormido con sus feijoas
EB(204,24,48,26,'#3c2c40');EB(206,27,44,22,'#4c3848');EB(214,34,17,12,'#8a6c60');N(9,i=>L(216+i*1.6,36+abs(i-4)*.6,215+i*1.8,32+abs(i-4),'#c8a88c'));EB(210,40,8,6,'#d8b898');P(210,42,INK);R(212,42,2,1,INK);txt('Z',222,26,'#d8c8d8');N(5,i=>EB(232+i*3,40+(i%2)*2,5,4,PA));
// tubo de lava: debajo de los jardines hay cuevas de verdad, y alguien las recorre
Q([[52,69,110,32],[262,72,86,27]],([x,y,a,b])=>{EB(x,y,a,b,'#8a86a4');EB(x+2,y+2,a-4,b-4,'#2a2440');EB(x+8,y+b-10,a-16,7,'#4a4664');N(rd(a/9),i=>pg('#5a5676',x+14+i*8,y+3+abs(i-a/18)*.7,x+18+i*8,y+3+abs(i-a/18)*.7,x+16+i*8,y+8+hs(i,x)*5))});
pg('#ffe8a030',104,82,150,73,150,96);pg('#ffe8a030',104,82,140,77,140,90);michi(94,98,{c:GT[4],top:'#e8a050',br:[[-6,14],[8,11]]});EB(89,77,11,6,'#d88070');R(98,79,3,3,'#fff4c0');michi(72,98,{c:GT[2],sit:1,top:MR});EB(286,87,40,8,MR);R(292,89,14,1,PL);R(308,91,9,1,PL);
// la vereda
R(0,3,w,9,'#b0a8a8');for(let x=0;x<w;x+=25){R(x,3,1,9,'#8a8494');R(x+1,3,1,9,'#c8c0bc')}R(0,11,w,1,'#7a7488');R(0,0,w,1,'#fffbf0');R(0,1,w,1,'#ece4d8');R(0,2,w,1,'#c0b4b4')
},
vivo(w,t){
{const u=(t*.09)%1,k=u<.5?u*2:2-u*2;D(u<.5?corta(fl(t*6)%2):memo('corE'+fl(t*6)%2,()=>flipX(corta(fl(t*6)%2))),128+k*42,-34)}
D(pastelero(fl(t*2)%2),322,-42);
// la pukeko cruza con los pollitos
{const m=(t*12)%100,v=m>50,x=v?152+(m-50):202-m,f=(k,q)=>v?q:memo(k+'E',()=>flipX(q));D(f('pu'+fl(t*5)%2,pukeko(fl(t*5)%2)),x-8,-15);N(3,i=>{const n=fl(t*7+i)%2;D(f('po'+n,pollito(n)),x-4+(v?-1:1)*(13+i*8),-6-(sin(t*8+i*2)>.6?1:0))})}
// humo del horno
N(3,i=>{const u=(t*.35+i/3)%1;g.globalAlpha=(1-u)*.5;D(memo('hum'+i,()=>draw(9,8,()=>EB(0,0,6+i,5+i,CR))),345+sin(u*6+i)*3,-120-u*26);g.globalAlpha=1});luz('villas',V1,t)},
piezas:[{x:58,f:()=>S(48,[26,2],()=>{ // cama elástica de patio
Q([4,42],x=>{R(x,4,2,22,'#8890b0');R(x-2,24,6,2,'#8890b0')});L(8,25,22,12,'#6a7098');L(40,25,26,12,'#6a7098');R(4,16,40,1,'#8890b0');R(0,1,48,6,'#2f8ae0');R(0,1,48,2,CREAM);R(0,5,48,2,'#1a5cb0');N(8,i=>R(3+i*6,7,1,3,'#c8d0e8'));EB(6,7,36,4,'#3a3a5a')}),pl:[[0,48,26,'b']]},
{x:226,f:()=>S(74,54,()=>{ // puesto de feijoas a la puerta de casa
R(0,24,74,30,'#b87840');for(let y=30;y<54;y+=8)R(0,y,74,1,'#8a5430');R(0,24,2,30,'#e0a868');R(71,24,3,30,'#8a5430');R(0,24,74,3,CREAM);R(0,27,74,1,c2);R(6,33,62,13,'#2f7a50');R(6,33,62,1,'#6ac088');txt('FEIJOAS',37,37,'#fff6c0',1,.5);
R(34,3,38,21,'#c88c50');R(34,3,2,21,'#f0b878');R(69,3,3,21,'#8a5430');R(34,13,38,1,'#8a5430');R(34,0,38,3,CREAM);R(34,3,38,1,c2);Q([5,15],y=>N(5,i=>{EB(37+i*7,y,6,8,i%2?'#8ad048':'#6ab83c');P(38+i*7,y+2,'#d8f8a0')}));
}),pl:[[0,34,30],[34,74,54]]}],
obst:[
{b:'st',x:168,f:()=>S(18,[13,5],()=>{ // pastel salado con vapor
tl(c0,1,6,-1,5,-3,7,-5);tl(c0,1,12,-1,11,-3,13,-5);EB(1,0,16,9,'#f8b848');EB(3,1,12,4,'#ffdc80');Q([5,9,13],x=>R(x-1,2,2,2,'#a85820'));R(0,5,18,2,'#e89830');N(6,i=>R(i*3,6,2,1,'#ffdc80'));pg('#d8d8e8',1,7,17,7,15,13,3,13);N(4,i=>R(4+i*3,8,1,5,'#8a8ab0'))})},
{b:'wk',v:24,x:206,n:2,fps:6,hb:[14,10],f:i=>S(20,14,()=>{ // erizo con una feijoa pinchada
EB(4,3,16,10,'#8a4a2c');N(8,k=>pg('#5a2c20',5+k*1.8,6,7+k*1.8,6,6+k*2,1+abs(k-3.5)*.7));N(5,k=>P(8+k*2,8+k%2,'#e0a068'));EB(0,6,9,7,'#ffd8a0');P(0,9,INK);R(4,8,1,2,INK);EB(7,4,3,3,'#e8a878');R(4+i*2,12,3,2,'#e8a878');R(14-i*2,12,3,2,'#e8a878');EB(10,0,6,5,'#7ad040');P(11,1,'#e0ffa8')})},
{b:'fl',v:48,x:342,n:4,fps:9,y:[8,8],amp:1,hb:[16,9],f:i=>S(20,14,()=>{ // pelota de rugby en espiral, sin marca: la costura da la vuelta
for(let y=0;y<14;y++)for(let x=0;x<20;x++){const u=(x-9.5)*.97+(y-6.5)*.2,v=(y-6.5)*.97-(x-9.5)*.2,q=1-(u/9.8)**2,m=q>0?6.6*q**.6:0;if(abs(v)>=m)continue;const a=abs(u),l=v<-m*.3,b=v>m*.45,s=abs(v-[-.75,-.25,.25,.75][i]*m)<.6;P(x,y,a>6.2?(l?'#ff8a58':b?'#b02c20':'#e84c30'):a>5.3?'#5c2410':s?'#a86830':b?'#e0a868':l?'#fffdf0':'#ffdca0')}})}
]};
AKL.esc.villas=V1;
/* ---------- invernadero: las dos casas de vidrio curvas del Domain, el patio hundido con su estanque y los helechos plateados ---------- */
const ladri=(x,y,w,h,c='#b87868')=>{R(x,y,w,h,c);for(let j=0;j*4<h;j++){R(x,y+j*4+3,w,1,lt(c,.28));for(let i=(j%2)*4;i<w;i+=8)R(x+i,y+j*4,1,3,lt(c,.28))}R(x+w-2,y,2,h,MO+'28')};
const ponga=(x,y,h,r)=>{R(x-2,y-h,4,h,'#7a6458');for(let j=0;j<h;j+=3){R(x-2,y-h+j,4,1,'#5e4c4c');P(x+(j%2?-3:2),y-h+j+1,'#8f786a')}
N(9,i=>{const a=PI*1.04+(i/8)*PI*.92,c=i%3===1?PL:i%2?'#6aa07c':HE;for(let j=1;j<=r;j++){const u=j/r,X=x+cos(a)*r*u,Y=y-h+sin(a)*r*.62*u+u*u*r*.52,m=rd((1-u)*4+1);R(X,Y,1,m,c);if(j%2)P(X,Y+m,sh(c,.2));P(X,Y,lt(c,.3))}});EB(x-2,y-h-3,5,5,HO)};
const orq=(x,y,c)=>{tl('#7aa060',1,x,y,x-1,y-6,x+3,y-9);Q([[0,-7],[3,-10],[5,-7]],([a,b])=>{R(x+a-1,y+b,3,2,c);P(x+a,y+b-1,c);P(x+a,y+b,CR)});R(x-3,y-1,3,1,HE);R(x+1,y-2,3,1,HE)};
const marmol=(x,y)=>{const c='#f0eef0',s='#c0c0d4';R(x-9,y-4,18,4,c);R(x+5,y-4,4,4,s);R(x-7,y-17,14,13,c);R(x+3,y-17,4,13,s);R(x-5,y-14,7,7,'#dcdce8');R(x-8,y-19,16,2,c);const Y=y-19;
pg(c,x-3,Y-13,x+4,Y-13,x+5,Y,x-5,Y);pg(s,x+1,Y-13,x+4,Y-13,x+5,Y,x+2,Y);L(x-2,Y-11,x-3,Y-1,s);EB(x-3,Y-21,7,8,c);R(x+2,Y-19,2,4,s);R(x-3,Y-21,6,2,s);tl(c,2,x-3,Y-12,x-7,Y-7,x-3,Y-4);tl(s,2,x+4,Y-12,x+8,Y-16,x+5,Y-20);EB(x+3,Y-27,8,6,c);R(x+5,Y-29,4,2,c);R(x+8,Y-26,2,4,s)};
const regando=n=>memo('reg'+n,()=>draw(40,30,()=>{gente(12,28,{top:'#7aa8c0',bot:'#6a7a68',del:'#a8c088',paja:PO,sk:SK[0],largo:1,pelo:'#a85a40',br:[[-4,13],[10,n?9:11]]});const y=n?14:16;R(21,y,8,7,'#8aa0b0');R(21,y,8,1,PL);tl('#8aa0b0',1,29,y+5,34,y);R(33,y-2,3,3,'#8aa0b0');tl('#8aa0b0',1,21,y-1,24,y-4,28,y-1)}));
const chorro=n=>memo('cho'+n,()=>draw(24,26,()=>N(16,i=>{const u=((i*.23+n/3)%1),d=i%2?1:-1;R(12+d*u*9,22-sin(u*PI*.8+.35)*20+u*u*14,1,2,i%3?'#e8fbff':'#b0e0ec')})));
const pinta=n=>memo('pin'+n,()=>draw(44,32,()=>{michi(13,31,{c:GT[2],top:'#8a78b0',br:[[-6,14],[10,n?8:12]]});L(23,n?18:22,27,n?17:21,'#8a6a58');tl('#a07858',1,32,8,27,31);tl('#a07858',1,34,8,39,31);R(25,9,16,14,'#c8a078');R(26,10,14,12,'#a8dcd8');EB(28,16,6,3,HE);EB(34,18,5,3,HE);R(30,14,3,2,'#f0a0b8');R(36,16,2,2,'#f0a0b8')}));
const carpa=(x,y,c,d)=>{EB(x-5,y-2,10,5,c);pg(c,x-d*4,y,x-d*9,y-3,x-d*9,y+4);R(x+d*3,y-1,1,1,INK);R(x-2,y-2,4,1,lt(c,.5))};
const I1={w:380,perfil:[[104,-16,26,4],[250,16,26,4]],lu:[[10,-90,84,78,1],[278,-52,92,34]],halo:[[52,-44,52,'#c8ffd8'],[324,-40,50,'#ffd8a0'],[190,-10,30,'#a0e8f0']],
fondo(w){LB=LS.invernadero=[];const Y=16;
// el parque atrás: arboleda redonda del Domain
Q([[116,-22,26,'#86ae8c'],[150,-20,22,'#78a27e'],[186,-22,27,'#8cb490'],[224,-20,24,'#78a27e'],[258,-24,26,'#86ae8c']],([x,y,r,c])=>mata(x,y,r,c,.7));R(100,-30,180,46,'#6a9874');for(let x=100;x<280;x+=3)R(x,-31-(x%2),2,2,'#84ac88');N(120,i=>R(100+hs(i,3)*178,-28+hs(i,4)*42,2,1,i%2?'#7ea884':'#588664'));
// casa templada, de frente: el arco de vidrio
{const cx=52,ar=u=>-46-52*sqrt(max(0,1-u*u));for(let x=4;x<100;x++){const T=rd(ar((x+.5-cx)/48));for(let y=T;y<-10;y++){const d=(x+y*.6+400)%37;P(x,y,mix('#a8d4c8',y<-60?'#d0ecec':'#8cc0a8',.5+(d<7?.35:0)))}}
// adentro: palmera y gradas con flores
R(50,-64,3,40,'#8a7a68');helecho(51,-62,27,c3,9);helecho(18,-30,14,'#6aa67c',6);helecho(86,-30,14,'#6aa67c',6);
N(3,j=>{R(8+j*3,-18-j*8,30-j*4,2,'#c8b8a0');R(66+j,-18-j*8,30-j*4,2,'#c8b8a0');N(5-j,i=>{Q([10+j*3+i*6,68+j+i*6],(x,k)=>{EB(x,-24-j*8,6,5,HE);R(x+1,-25-j*8,3,3,['#e87888','#f4c860','#c088d0','#f4f0f0'][(i+j+k)%4])})})});
const cs=c=>{for(let k=0;k<3;k++){const r=48-k*17;let q;for(let i=0;i<=40;i++){const a=PI+i/40*PI,x=cx+cos(a)*r,y=-46+sin(a)*r*52/48;if(q)L(q[0],q[1],x,y,c,k?1:3);q=[x,y]}}};cs(CR);
for(const x of [16,28,40,64,76,88]){const T=rd(ar((x-cx)/48));R(x,T,1,-10-T,CR)}R(4,-47,96,2,CR);R(4,-45,96,1,sh(BL,.3));R(4,-30,96,1,CR);R(50,-100,4,5,CR);R(51,-107,2,8,CR);EB(50,-109,4,4,CR);
ladri(2,-46,7,46);ladri(95,-46,7,46);R(1,-49,9,3,CR);R(94,-49,9,3,CR);ladri(4,-12,96,12);R(4,-13,96,2,CR);
// portal de cemento
R(33,-38,38,38,'#e8dcc8');R(66,-38,5,38,sh('#e8dcc8',.18));pg('#f4ecdc',30,-37,52,-48,74,-37);tl(sh(BL,.25),1,33,-37,71,-37);EB(48,-44,8,5,'#b8d0c0');R(40,-30,24,30,'#4a7a68');R(42,-28,9,28,'#b8e0d0');R(53,-28,9,28,'#a8d4c8');R(42,-14,20,2,'#4a7a68');R(51,-30,2,30,'#4a7a68');P(50,-16,AM);P(53,-16,AM);michi(21,-13,{sit:1,c:GT[3]})}
maceta(27,0,11,9);mata(27,-8,7,c3,1.4,'#f0a0b8');maceta(78,0,11,9);mata(78,-8,7,c3,1.4,'#f0a0b8');
// casa tropical, de costado: el lomo curvo con sus costillas
{const a=272,b=372,Tp=-92;for(let y=Tp;y<-16;y++){const u=clamp((y-Tp)/38,0,1),m=rd(16*(1-sqrt(1-(1-u)**2)));for(let x=a+m;x<b;x++)P(x,y,mix(y<-54?'#d4eef0':'#9ccab8',y<-54?'#94c8c4':'#7ab498',y<-54?u:(y+54)/38))}
N(5,i=>helecho(288+i*18,-22,13+i%2*5,i%2?'#4e8e68':'#66a478',7));Q([[284,'#e8a0c8'],[300,'#f4c860'],[334,'#f0f0f4'],[352,'#d890d8'],[364,'#f08a78']],([x,c],i)=>{const y=-38-i%2*5;L(x,-54,x,y-4,'#a08a78');R(x-3,y-4,7,4,LA);orq(x,y-4,c);tl(HE,1,x-3,y,x-5,y+4)});R(272,-23,100,2,'#c8b8a0');N(11,i=>{EB(276+i*9,-28,7,6,i%2?c3:'#78b088');R(278+i*9,-29,3,2,['#e87888','#f4f0f0','#f4c860'][i%3])});
for(let x=a;x<=b;x+=10){for(let y=Tp;y<-54;y++){const u=(y-Tp)/38,m=x-a<17?rd(16*(1-sqrt(1-(1-u)**2))):0;if(x>=a+m)P(x,y,CR)}R(x,-54,1,38,CR)}for(let y=Tp;y<-54;y++){const u=(y-Tp)/38;R(a+rd(16*(1-sqrt(1-(1-u)**2))),y,3,1,CR)}
R(a,-55,b-a,3,CR);R(a,-52,b-a,1,sh(BL,.3));R(a+7,-74,b-a-7,1,CR);R(a+15,Tp-2,b-a-15,3,CR);for(let x=a+17;x<b;x+=5){R(x,Tp-5,1,3,CR);P(x-1,Tp-5,CR);P(x+1,Tp-5,CR)}R(302,-86,18,9,CR);R(303,-85,16,6,'#5a8a88');pg('#d0ecec',301,-86,321,-86,323,-81,299,-81);R(342,-86,18,9,CR);R(343,-85,16,6,'#5a8a88');pg('#d0ecec',341,-86,361,-86,363,-81,339,-81);
ladri(a-2,-18,b-a+4,18);R(a-3,-19,b-a+6,2,CR);ladri(371,-100,9,100);R(370,-103,10,4,CR);EB(371,-110,8,8,CR);ladri(268,-56,7,56);R(267,-59,9,3,CR);dorm(304,-95,GT[1])}
// el patio hundido: pérgola con glicinas y el estanque
Q([110,148,226,262],(x,i)=>{const p=-rd(perfilE(I1,x+3));ladri(x,-46,7,46+p,'#c08a78');R(x-1,-49,9,3,CR);R(x-1,p-3,9,3,CR)});R(102,-54,176,3,'#a8886c');R(102,-54,176,1,'#d8b898');for(let x=104;x<276;x+=7)R(x,-57,3,4,'#94765e');N(34,i=>{const x=104+i*5.1,k=6+hs(i,7)*11;if(abs(x-188)>22||i%3===0){EB(x-3,-61,9,8,i%2?'#7aa878':'#90ba88');if(i%2)for(let j=0;j<k;j++)R(x-1+(j%2),-52+j,max(1,3-j*.16),1,j%3?'#b8a0dc':'#d4c0f0')}});
ponga(138,Y,64,25);ponga(244,Y,72,27);
// al fondo, el nicho de ciprés para la estatua, paseantes y un cantero de hortensias
EB(168,-66,40,60,'#4a7a60');EB(171,-62,34,56,'#3c6c58');R(168,-36,40,24,'#4a7a60');R(171,-34,34,22,'#3c6c58');gente(160,-20,{top:'#a890b8',falda:'#8a78a8',largo:1,sk:SK[3]});gente(217,-20,{ch:1,top:'#e0a878',d:-1});
Q([[152,'#a8b0e8'],[163,'#d8a8d8'],[217,'#a8b0e8'],[228,'#e8b0c4'],[240,'#d8a8d8']],([x,c])=>mata(x,-12,9,'#5a9068',1.8,c));
// agua, hojas redondas y flores
R(146,-14,98,30,'#5aa0a8');GRAD(146,-14,98,20,['#c0e4e0','#78b8bc','#4c98a4'],8);N(26,i=>R(148+hs(i,31)*84,-9+hs(i,32)*14,4+hs(i,33)*7,1,i%2?'#d8f4f0':'#4a90a0'));R(181,-10,14,14,'#e8f0f080');
marmol(188,-7);
N(13,i=>{const x=149+hs(i,41)*84,y=-10+(i%5)*3,m=9+(i%5);if(abs(x+4-188)<13)return;EB(x,y,m,4,i%2?'#3a8054':'#5aa060');R(x+1,y,m-3,1,'#a0d890');if(i%3===0){pg('#ff9ab8',x+2,y+1,x+1,y-3,x+4,y-1,x+5,y-4,x+7,y-1,x+9,y-3,x+8,y+1);P(x+5,y-1,AM)}});
R(143,5,104,11,'#d8ccc0');R(143,5,104,2,CR);R(143,7,104,1,sh('#d8ccc0',.3));for(let x=143;x<247;x+=13)R(x,8,1,8,'#b0a4a4');
gente(214,Y-11,{ch:1,sit:1,top:'#f0c060',atras:1,pelo:'#3a2c38',d:-1});
orq(256,Y,'#e8a0c8');mata(259,Y,6,c3,1.4,'#f4f0f0');
aire(-24,-180,w+48,200,'22');aire(100,-60,180,44,'1c');aire(262,-30,120,30,'20')
},
piso(w,h){R(0,3,w,h,'#5c4650');N(rd(w*1.1),i=>{const y=16+hs(i,2)*(h-18);R(hs(i,1)*(w-6),y,2+hs(i,3)*5,1,i%3?'#705660':'#4a3846')});
N(16,i=>{const x=8+i*24;if(x>126&&x<250)return;tl('#8a6c64',1,x,64,x+4-hs(i,5)*9,80,x+hs(i,6)*10-4,96+hs(i,7)*20)});N(9,i=>{const x=12+i*42,y=72+hs(i,9)*40;if(x<120||x>256)pg('#b87058',x,y,x+7,y-2,x+5,y+5,x+1,y+4)});
EB(36,72,54,24,'#3a2c3c');EB(38,75,50,20,'#4a3848');EB(58,79,9,9,'#ffe0a030');Q([[50,1],[74,-1]],([x,d])=>{EB(x-4,85,9,7,'#a898a0');EB(x+(d>0?0:-6),81,7,6,'#a898a0');EB(x+(d>0?0:-1),79,3,3,'#d0a8b0');P(x+d*3,83,INK);tl('#c898a0',1,x-d*4,91,x-d*8,90)});R(57,88,10,2,'#a87860');R(59,85,2,3,CR);R(63,85,2,3,CR);R(61,82,2,3,'#ffd070');
// la caldera: caños calientes debajo de los vidrios
const cu=(x,a)=>{ladri(x,14,a,48,'#8a5c5c');R(x+4,19,a-8,39,'#3c3044');R(x+4,19,a-8,2,'#2c2438');Q([24,31],y=>{R(x+4,y,a-8,4,'#a88078');R(x+4,y,a-8,1,'#e0b8a0');for(let i=x+14;i<x+a-8;i+=22)R(i,y-1,3,6,'#c89c88')});R(x,58,a,4,'#a87870')};
cu(4,116);cu(262,114);
EB(14,38,24,20,'#8a90a0');R(14,46,24,12,'#8a90a0');R(17,40,4,16,'#b0b8c4');EB(21,45,10,10,'#3c3044');EB(23,47,6,6,'#ffb050');EB(24,49,4,3,'#fff0a0');R(24,30,4,10,'#8a90a0');michi(50,58,{c:GT[0],top:'#7a90b8',sit:1,d:-1});R(68,54,30,4,'#7a5c58');dorm(84,54,GT[2]);txt('Z',94,41,'#d8c8d8');
N(3,j=>{R(272,41+j*8,56,1,'#a87860');N(7,i=>{const c=['#d8b888','#a8c0a0','#e0a088'][(i+j)%3];R(274+i*8,36+j*8,5,5,c);R(274+i*8,35+j*8,5,1,CR)})});michi(348,58,{c:GT[1],top:HE,d:-1,br:[[-9,12],[5,13]]});R(334,46,5,5,'#e0a088');
// corte del estanque: tallos, peces dorados y una moneda de los deseos
R(130,14,120,54,'#c8b8b0');R(130,14,120,1,'#a09098');GRAD(135,15,110,48,['#68b0b4','#3a8898','#2c6480'],10);N(20,i=>R(138+hs(i,51)*96,18+hs(i,52)*42,4+hs(i,53)*7,1,'#7cc4c470'));N(9,i=>{const x=142+i*12;tl('#5a9a70',1,x,15,x+3*sin(i*2),36,x+2-i%3*2,60);EB(x-5,15,11,3,'#4a8a60')});R(135,60,110,4,'#5c5866');N(16,i=>EB(136+i*6.7,58+i%2,6,5,i%3?'#7a7684':'#94909c'));Q([[152,30,'#f09040',1],[184,42,'#f8f0e8',-1],[206,27,'#f0a040',-1],[228,48,'#e87048',1],[166,51,'#f0a040',1]],([x,y,c,d])=>carpa(x,y,c,d));N(6,i=>R(186+i*4,57-i%2,2,2,AM));
// ladrillo en espiga
R(0,3,w,10,'#c08474');for(let x=0;x<w;x+=8){L(x,4,x+4,8,'#e0b0a0');L(x+4,8,x+8,4,'#a06860');L(x,8,x+4,12,'#e0b0a0');L(x+4,12,x+8,8,'#a06860')}R(0,13,w,1,'#7c5058');R(0,0,w,1,'#fffbf0');R(0,1,w,1,'#f4e4d4');R(0,2,w,1,'#d0aca0');
let p=0;for(let x=0;x<w;x++){const q=rd(perfilE(I1,x+.5));if(q!==p)R(x,3,1,10,'#7c5058');p=q}
},
vivo(w,t){const Y=16;
D(chorro(fl(t*7)%3),182,-58);{const n=fl(t*1.6)%2;D(regando(n),84,-28);N(5,i=>{const u=(t*1.6+i*.2)%1;R(119+u*3+i%2,(n?-15:-13)+u*14,1,2,'#c8f0f8')})}
D(pinta(fl(t*2.4)%2),226,Y-31);
N(3,i=>{const u=(t*.12+i/3)%1,x=196+sin(u*6.28+i*2)*30;D(memo('ond'+i,()=>draw(11,3,()=>{EB(0,0,11,3,'#e0f8f4');EB(1,1,9,1,'#6ab0b8')})),x,-3+i*3)});
// vapor por las ventanas del techo
N(6,i=>{const u=(t*.22+i/6)%1,k=i%3;g.globalAlpha=(1-u)*.55;D(memo('vap'+k,()=>draw(16,10,()=>{EB(0,2,9+k,7,c0);EB(5,0,10,8,c0)})),(i%2?344:304)+sin(u*5+i)*4,-94-u*34);g.globalAlpha=1});
N(3,i=>{const x=160+i*34+sin(t*.8+i*2)*14,y=-26-i*5+sin(t*1.7+i)*6,f=sin(t*12+i)>0;R(x-(f?2:1),y,f?2:1,2,['#f0a050','#f8f0a0','#a0c0f0'][i]);R(x+1,y,f?2:1,2,['#f0a050','#f8f0a0','#a0c0f0'][i])});luz('invernadero',I1,t)},
piezas:[{x:284,f:()=>S(78,56,()=>{ // mesada de trasplante con estante de orquideas
Q([2,42,72],x=>{R(x,32,4,24,'#9a6038');R(x,32,1,24,'#d89860')});R(4,46,70,3,'#b87840');N(4,i=>pg('#e07040',7+i*9,38,15+i*9,38,13+i*9,46,9+i*9,46));N(4,i=>R(7+i*9,38,8,1,'#ffb080'));R(48,37,22,9,'#38a0b0');R(48,37,22,2,'#90e0e8');R(0,28,78,4,CREAM);R(0,31,78,1,c2);
R(36,3,40,25,'#c88850');R(39,6,34,22,'#5a3a50');N(4,i=>{const x=44+i*8,c=['#ff5aa0','#ffd040',c0,'#c070ff'][i];tl('#6ac060',1,x,24,x,14);Q([[-2,11],[1,9],[1,13]],([a,b])=>{R(x+a,b,3,3,c)});P(x,12,'#a02060');R(x-3,23,7,5,'#e07040')});R(34,0,44,3,CREAM);R(34,3,44,1,c2)}),pl:[[0,34,28],[34,78,56]]}],
obst:[
{b:'st',x:46,f:()=>S([19,2],15,()=>{ // regadera
tl('#ffc830',2,5,6,2,1,12,0,15,5);R(4,5,11,10,'#ffc830');R(4,5,11,2,'#fff0a0');R(12,7,3,8,'#e09020');tl('#ffc830',2,4,12,-1,5);R(-2,2,4,4,'#e09020');P(-2,3,CREAM);R(6,9,5,3,'#ff5a50')})},
{b:'hp',v:24,bh:15,per:.85,x:166,n:2,hb:[13,11],f:i=>S(20,16,()=>{ // rana dorada con sombrero de nenufar
const c='#8ae038',s='#4a9a28';if(i){tl(s,3,14,10,18,14);tl(s,2,5,11,1,14)}else{EB(11,8,8,7,s);R(9,14,10,2,s);R(2,14,6,2,s)}EB(3,6,14,8,c);EB(1,3,9,8,c);EB(3,11,10,3,'#f8f8a0');EB(1,1,5,5,'#ffe060');P(2,3,INK);P(3,3,INK);R(1,8,5,1,s);R(9,7,6,2,'#ffc030');pg('#ff70a8',6,4,5,0,8,2,10,-1,12,2,15,0,14,4);P(10,2,'#ffe060')})},
{b:'hg',x:236,y:[7,7],hb:[17,10],f:()=>S(20,58,()=>{ // maceta de orquidea colgada
R(1,0,18,4,'#a86838');R(1,0,18,1,'#ffc890');R(8,4,5,2,c2);L(10,5,10,28,CREAM);tl(CREAM,1,2,44,10,28,18,44);tl('#5ac050',1,10,42,8,36,4,32);tl('#5ac050',1,10,42,13,35,17,33);Q([[2,30],[6,34],[15,31],[12,36]],([x,y])=>{EB(x-2,y-2,6,6,'#ff58b0');P(x,y,'#ffe060');P(x+1,y,c0)});pg('#38b070',4,42,0,39,8,44);pg('#38b070',15,42,20,39,12,44);pg('#e86830',1,45,19,45,16,57,4,57);R(0,44,20,3,'#ffa060');R(5,50,10,2,'#ffe0a0')})}
]};
AKL.esc.invernadero=I1;
/* ---------- playa: Piha, arena negra que brilla violeta, la roca del leon en el mar y el arbol de flores rojas ---------- */
const flores=(x,y,r)=>{N(8,i=>{const a=i*.8,q=r*(.42+hs(i,x)*.2);EB(x+cos(a)*r*.75-q*1.2,y+sin(a)*r*.42-q*.8,q*2.4,q*1.6,i%2?'#5a8468':'#4a7660')});N(rd(r*r*.4),i=>{const a=hs(i,x+1)*2*PI,m=r*sqrt(hs(i,x+2)),X=x+cos(a)*m*1.15,Y=y+sin(a)*m*.68;i%5<2?R(X,Y,2,1,'#86a888'):(R(X,Y,2+i%2,2,i%3?'#d8505a':'#e87878'),P(X+1,Y-1,'#ffb0a0'))})};
const peña=(pts,bas,f)=>{const n=pts.length;for(let x=pts[0][0];x<pts[n-1][0];x++){let i=0;while(pts[i+1][0]<=x)i++;const [a,b]=pts[i],[c,d]=pts[i+1],T=rd(b+(d-b)*(x-a)/(c-a)+1.6*sin(x*.9)*hs(x>>1));for(let y=T;y<bas;y++)P(x,y,f(x,y,y-T))}};
const roca=(x,y,d,m=0)=>{const q=hs(x>>1,y>>1),v=y*1.1+x*.34+sin(x*.09)*5+sin(y*.21+x*.05)*3,k=((fl(v/9)%4)+4)%4,g0=(hs(x>>2,3)*.7+.3)*(5+m*24)+sin(x*.4)*2;if(d<g0)return d<2?'#a8c088':q>.62?'#8aac7c':q<.25?'#648c70':'#74987a';if(hs((x+y*.3)/4|0,8)>.8&&hs(x>>1,y/5|0)>.3)return '#8a7680';if(m<1&&hs(x/7|0,y/6|0)>.9)return q>.5?'#84a07c':'#6e8e70';return mix(['#a89080','#b49c8a','#9c8480','#ae9488'][k],'#8894a8',.14)};
const salva=n=>memo('sal'+n,()=>draw(20,24,()=>{gente(10,30,{top:'#f0d050',bot:PO,vis:'#d85a58',sk:SK[2],br:[n?[-6,2]:[-5,13],[6,10]]});R(14,10,4,2,INK)}));
const surfer=(k,n)=>memo('sur'+k+n,()=>draw(52,28,()=>{pg('#4aa4a8',0,26,16,22-n,26,14-n,38,8-n,46,10,50,18,52,26);pg('#8cd8d0',20,24,30,15-n,40,10-n,45,13,40,20,36,26);tl(c0,3,24,14-n,38,7-n,47,10,49,15);N(12,i=>R(26+i*2.1,8-n+(i*5)%9,2,1,'#f4fffc'));tl(k?AM:PO,2,3,21-n,20,19-n);if(k)michi(12,21-n,{c:GT[0],top:'#4a5878',br:[[-8,11],[8,10]]});else gente(12,20-n,{top:'#4a5878',bot:'#4a5878',sk:SK[2],br:[[-8,8],[8,9]]});N(14,i=>R(i*3.8,23+(i*3)%4,5,2,i%3?c0:'#c8ece4'))}));
const caminante=n=>memo('cam'+n,()=>draw(34,26,()=>{michi(17,24,{c:GT[0],top:'#4a78a8',br:[[-5,15],[7,15]]});EB(0,15,34,6,'#e85c50');R(4,17,26,1,CR);R(20,16,3,3,'#ffd080');R(n?13:18,22,4,2,'#f8c890')}));
const bandera=n=>memo('ban'+n,()=>draw(20,16,()=>{for(let x=0;x<18;x++){const y=2+rd(1.4*sin(x*.45-n*1.57)*min(1,x/6));R(x,y,1,6,'#e05a50');R(x,y+6,1,5,'#f4cc50')}}));
const espuma=k=>memo('esp'+k,()=>draw(146,4,()=>N(20,i=>R(hs(i,k+70)*132,hs(i,k+71)*3,4+hs(i,k+72)*10,1,i%3?'#f4fffc':'#c0e8e0'))));
const P1={w:420,perfil:[[112,12,28],[252,-12,28]],lu:[[97,-58,26,13],[382,-18,6,9]],halo:[[110,-52,34,'#ffd080'],[385,-14,26,LU]],
fondo(w){LB=LS.playa=[];const py=x=>-rd(perfilE(P1,x));
// el mar de Tasmania con sus filas de rompientes
GRAD(0,-58,w,38,['#8cc8c8','#4aa4a8',MR,'#58acac'],10);R(0,-58,w,1,'#d8f0e8');for(const [k,c,l,a] of [[0,'#a4c4c0','#bcd8cc',92],[1,'#84aca0','#a0c4ac',70]])for(let x=44;x<w;x++){const T=-rd((a+7*sin(x*.031+k*2)+4*sin(x*.083+k)+hs(x>>1,k+90)*2)*min(1,.84+(x-44)/800));R(x,T,1,-57-T,c);P(x,T,l);if(hs(x,k+91)>.4)R(x,T+3+hs(x,k+92)*(-62-T),2,1,l)} // la sierra de los Waitakere
N(150,i=>{const y=-56+hs(i,1)**1.3*34;R(hs(i,2)*(w-14),y,3+(y+58)/4,1,i%3?'#a0dcd4':'#2f8890')});
// cabo de la izquierda y roca del leon, echada mirando al agua
peña([[0,-66],[8,-84],[24,-92],[42,-88],[56,-74],[70,-54],[84,-42],[98,-28],[104,-24]],-24,(x,y,d)=>roca(x,y,d,1));
peña([[118,-27],[122,-37],[141,-41],[146,-60],[150,-76],[157,-80],[161,-95],[170,-108],[184,-113],[198,-109],[207,-97],[213,-81],[222,-72],[246,-70],[260,-77],[276,-76],[290,-63],[298,-44],[310,-27]],-26,(x,y,d)=>{const c=roca(x,y,d,x>160&&x<214?.55:0),b=x>205+(y+90)*.25&&x<226+(y+90)*.2,e=x>282+(y+70)*.5;return y<-60&&y>-64&&x<158||x<152&&y>-46&&y<-41?mix(c,'#5a5070',.4):b||e?mix(c,'#5a5478',.3):x<166?lt(c,.16):c});
// el sendero que sube en zigzag, con gente chiquita
tl('#e0d0b0',1,282,-34,250,-42,272,-52,238,-58,258,-68,232,-74);Q([[262,-48],[246,-57],[250,-73]],([x,y],i)=>{R(x,y-4,2,3,[PO,AM,CR][i]);P(x,y-5,'#c89070')});
for(const [a,b] of [[0,106],[134,312]])for(let x=a;x<b;x++){const k=hs(x>>2,44)*4;R(x,-27-k,1,k+3,k>2?'#f4fffc':'#c8ece4')}
// rompientes cerca de la orilla y arena mojada: espejo del cielo
Q([-46,-38,-31],(y,j)=>N(9,i=>{const x=hs(i,j+50)*w-14,n=20+hs(i,j+55)*36;if(j<2&&x>120&&x<300)return;EB(x,y,n,3+j,'#eefcf8');R(x+4,y+2+j,n-6,1,'#8cd0cc')}));
R(0,-24,w,40,'#565470');GRAD(0,-24,w,20,['#c4d0dc','#a8a8c4','#807e9c','#605e7a'],8);R(0,-25,w,2,'#f4fffc');for(let x=0;x<w;x++)if(hs(x>>3,60)>.4)R(x,-23,1,2,'#e4f4f0');
for(let y=-21;y<-4;y++){const m=(y+24)*2.4;R(166+m*.6+sin(y*1.7)*3,y,104-m,1,'#5e587870');if(y%2)R(4,y,70-m,1,'#5e587860')}N(80,i=>{const y=-22+hs(i,62)*17;R(hs(i,61)*(w-16),y,5+hs(i,63)*12,1,i%3?'#e8e4f050':'#4a486450')});
for(let x=0;x<w;x++){const T=py(x)-5-rd(1.5*sin(x*PI/35)+sin(x*.17));R(x,T,1,20,'#4c4a62');P(x,T,'#8482a0');if(hs(x,64)>.6)P(x,T+2+fl(hs(x,65)*5),hs(x,66)>.5?'#a89cd0':'#6e6a8c')}
// torre de guardavidas
{const x=94,Y=0;L(x+4,-34,x-1,Y,'#b8a090',2);L(x+27,-34,x+32,Y,'#b8a090',2);L(x+5,-18,x+27,-4,'#a08c84');L(x+27,-18,x+4,-4,'#a08c84');R(x-4,-37,40,3,CR);R(x-4,-34,40,1,'#8a7a88');R(x,-62,32,25,'#f0cc58');for(let i=x+4;i<x+32;i+=5)R(i,-62,1,25,'#d8b048');R(x+3,-58,26,13,'#5a7a90');R(x+2,-45,28,2,CR);pg('#d86058',x-5,-62,x+16,-73,x+37,-62);R(x-5,-62,42,2,sh('#d86058',.3));R(x+4,-41,24,4,'#d86058');EB(x+33,-50,9,9,'#d86058');EB(x+35,-48,5,5,'#f0cc58');R(x+16,-84,1,12,'#a08c84')}
// castillo de arena negra: un volcan, claro
{const x=68,y=0;gente(x+16,y,{ch:1,d:-1,top:'#f0b0c0',corto:1,bot:'#8aa8c8',sk:SK[0],paja:MR,br:[[-9,6],[-6,9]]});pg('#6e6a88',x-14,y,x-4,y-13,x+3,y-13,x+12,y);pg('#8a86a8',x-14,y,x-4,y-13,x-1,y-13,x-6,y);R(x-3,y-13,5,2,PO);R(x-1,y-12,2,5,'#e87860');R(x-10,y-2,3,2,CR)}
// pohutukawa en flor: raices al aire, copa roja, y la siesta a la sombra
Q([[-1,0],[-9,-1],[9,0],[16,-1]],([a])=>tl('#7a6464',2,398,-24,398+a*.6,-8,398+a,0));tl('#8a7270',6,398,-4,394,-34,402,-62);tl('#8a7270',4,395,-34,372,-60,360,-72);tl('#8a7270',3,400,-50,414,-74);tl('#a08a84',1,393,-6,390,-34,398,-60);
flores(360,-78,20);flores(405,-86,21);flores(382,-94,23);flores(396,-68,13);tl('#a08a84',1,376,-56,376,-46);
R(352,-2,34,2,'#e8b0a8');for(let i=0;i<34;i+=6)R(352+i,-2,3,2,CR);dorm(366,-2,GT[3]);R(389,-10,14,10,'#6aa0b8');R(388,-12,16,3,CR);R(381,-9,8,9,'#8a7a88');R(382,-18,6,9,LU);R(381,-19,8,1,'#8a7a88');N(12,i=>R(344+hs(i,68)*70,-3+hs(i,69)*3,2,1,'#d8505a'));
R(149,-60,2,48,'#c8b8a8');R(276,-50,2,46,'#c8b8a8');
aire(-24,-180,w+48,156,'22');
},
piso(w,h){const C=['#43405a','#4e4a66','#3a3850','#575272','#322f48'];N(w,x=>{for(let y=3;y<h;y++){const v=y+3*sin(x*PI/70)+1.6*sin(x*PI/21+y*.05),k=fl(v/13);P(x,y,v-k*13<1?'#6e688c':C[((k%5)+5)%5])}});
N(rd(w*1.6),i=>R(hs(i,1)*w,5+hs(i,2)*(h-6),1+i%2,1,['#a094d0','#6e688c','#2a2740','#c8c0e8'][i%4]));
// enterrados: conchas, una ojota, un iman con barba de arena de hierro y una botella con carta
N(16,i=>{const x=6+i*26+hs(i,5)*12,y=18+hs(i,6)*66;EB(x,y,6,4,i%3?'#d8ccd4':'#e8b8a8');R(x+1,y+3,4,1,'#8a8098');P(x+2,y+1,'#a898a8')});
{const x=44,y=30;EB(x,y,20,8,PO);EB(x+2,y+1,16,5,'#f08a78');tl(CR,1,x+6,y+1,x+13,y+3,x+6,y+6)}
{const x=330,y=26;tl('#d85a58',4,x,y+14,x,y+4,x+5,y,x+11,y,x+16,y+4,x+16,y+14);Q([0,16],a=>{R(x+a-2,y+13,4,4,PL);N(7,i=>L(x+a,y+17,x+a-7+i*2.3,y+21+3*sin(i*.52),'#8a80b0'))})}
{const x=230,y=66;EB(x,y,24,9,'#8ac8b8');R(x+22,y+3,8,3,'#8ac8b8');R(x+29,y+2,3,5,'#c89868');R(x+6,y+2,11,5,CR);R(x+8,y+4,7,1,'#a08c84')}
// cuevas de cangrejos, con la cena servida
Q([[186,38],[366,64]],([x,y],k)=>{tl('#24213a',5,x-22,3,x-20,y-14,x-6,y);EB(x-14,y-10,50,24,'#24213a');EB(x-10,y+5,42,8,'#38345a');Q([x+2,x+20],(a,i)=>{const c=i^k?'#e0785c':'#d8605c';EB(a-5,y,11,8,c);R(a-3,y-2,1,3,c);R(a+3,y-2,1,3,c);P(a-3,y-3,CR);P(a+3,y-3,CR);EB(a-9,y-1,5,5,c);EB(a+5,y-1,5,5,c);R(a-5,y+7,2,2,c);R(a+4,y+7,2,2,c)});if(!k){R(x+9,y+4,5,4,'#a87860');EB(x+9,y,5,4,'#8ac8b8')}});
{const x=70,y=70;for(let i=0;i<46;i++){const a=i*.3,q=1+i*.24;EB(x+cos(a)*q-2,y+sin(a)*q-2,4,4,i%4?'#a89cb4':'#d0c4d4')}}
R(0,0,w,1,'#f4f0fa');R(0,1,w,1,'#c8c0dc');R(0,2,w,1,'#8882a8');N(rd(w/7),i=>P(hs(i,9)*w,1,c0))
},
vivo(w,t){
N(3,i=>D(espuma(i),131+sin(t*(.4+i*.1)+i*2)*7,[-44,-33,-28][i]));
// surfistas de ida, uno a la vez, entre el mangrullo y el puesto
const va=(u,f)=>{g.globalAlpha=clamp(min(u,1-u)*9,0,1);f();g.globalAlpha=1};
{const u=(t*.12)%1,v=(u*2)%1;va(v,()=>D(surfer(u<.5?0:1,fl(t*2.5)%2),188-v*46,-60+v*4))}
// caminante con tabla: sus huellas se llenan de agua
{const x=206+(t*9+20)%62;N(9,i=>{const a=fl((x-4)/7)*7-i*7;if(a>112)R(a,-17+(i+fl(x/7))%2*2,4,2,i<3?'#4a4868':i<6?'#90b8cc':'#c4dce4')});va((x-206)/62,()=>D(caminante(fl(t*5)%2),x-17,-40))}
D(salva(t%4<1.2?1:0),100,-67);R(94,-44,32,7,'#e88478');R(94,-45,32,1,'#fffaf0');const n=fl(t*5)%4;D(bandera(n),151,-61);D(bandera((n+2)%4),278,-51);luz('playa',P1,t)},
piezas:[{x:14,f:()=>S(56,[24,7],()=>{ // gomon de rescate: rebota
R(48,0,7,16,'#3a4070');R(47,-5,9,7,'#7a86c0');R(47,-5,9,2,'#b8c4f0');R(50,16,3,6,'#8a90b8');Q([12,38],x=>{EB(x-5,15,10,9,'#ff9a30');EB(x-3,17,5,4,'#ffd080')});
pg('#e02838',0,3,4,0,12,2,48,2,50,6,50,14,46,17,12,17,5,12);EB(42,2,10,15,'#e02838');R(8,3,40,4,'#ff6a68');R(9,14,38,3,'#981c38');N(4,i=>{const x=13+i*9;L(x,8,x+4,11,CREAM);L(x+4,11,x+8,8,CREAM);R(x-1,7,2,2,'#ffd030')});R(4,0,45,3,CREAM)}),pl:[[2,48,24,'b']]},
{x:288,f:()=>S(74,54,()=>{ // puesto de tablas
R(0,28,74,26,'#28889c');for(let x=6;x<74;x+=7)R(x,28,1,26,'#1c6478');R(0,28,2,26,'#60c4d0');R(0,24,74,4,CREAM);R(0,28,74,1,'#1c4a60');R(18,34,38,14,'#ffd040');R(18,34,38,1,'#fff0a0');txt('SURF',37,36,'#b83040',2,.5);
R(30,3,3,21,'#a86838');R(69,3,3,21,'#a86838');R(33,3,36,21,'#1c4a60');Q([['#ff5a50',5],['#ffe060',11],['#60d8c0',17]],([c,y])=>{EB(34,y,34,5,c);R(37,y+2,28,1,CREAM)});R(28,0,46,3,CREAM);R(28,3,46,1,c2)}),pl:[[0,28,30],[28,74,54]]}],
obst:[
{b:'st',x:196,f:()=>S(17,15,()=>{ // kina, el erizo de mar
N(15,i=>{const a=PI*1.02+i/14*PI*.96;L(8,10,8+cos(a)*8,10+sin(a)*10,i%2?'#38e0a0':'#18a880')});EB(2,5,13,10,'#8a3cc0');EB(4,6,8,4,'#c080f0');N(6,i=>P(3+i*2,9+i%2*3,'#ffd0ff'));R(5,10,2,2,INK);R(10,10,2,2,INK);P(5,10,c0);P(10,10,c0)})},
{b:'rl',v:34,x:250,n:8,fps:10,f:i=>memo('paua',()=>giro(7,(u,v,rr)=>{ // concha de paua que rueda
if(rr>38)return '#f8b048';const a=atan(v,u),q=sqrt(rr);if(u>2&&v>-4&&v<5&&abs(u-4)<1.2&&v%2===0)return INK;return ['#18c8c0','#4880f8','#a058f0','#38e0a0','#f070c8'][fl(((a+PI)/(2*PI)*5+q*.55))%5]}))[i]},
{b:'fl',v:54,x:92,n:2,fps:7,y:[8,8],amp:1,hb:[16,8],f:i=>S(24,15,()=>{ // tarapunga, la gaviota de pico rojo
EB(4,5,15,8,c0);EB(1,3,8,7,c0);pg(c0,17,7,24,6,23,10,17,11);R(20,7,4,3,INK);R(0,6,3,2,'#ff3030');R(3,5,2,2,INK);P(3,5,c0);if(i){pg('#a8b8e0',8,7,16,7,21,0,14,0);pg(INK,18,2,22,0,17,0)}else{pg('#a8b8e0',8,7,16,7,19,14,12,13);R(16,12,4,2,INK)}R(11,12,4,2,'#ff3030')})}
]};
AKL.esc.playa=P1;
}
camino(35, { st: 'velas', say: ['VOLCANES Y VELAS', 'VOLCANOES AND SAILS', 'VULCÕES E VELAS'], cartel: ['KIA ORA', '#4a8a58', '#f0f8e0', '#24485a'], base: '#a8d8e8', bajo: '#3c3a44',
  salida: () => RK.salida({ wall: '#f0ece0', line: '#c8c8c0', cap: '#5a7a78', capS: '#40585c', frame: '#ffffff', door: '#d83a40', plain: 1 }),
  inicio: 'bosque', final: 'puerto', mazo: ['puente', 'muriwai', 'volcan', 'villas', 'invernadero', 'playa'], foto: ['volcan', 20], ...AKL });
}
