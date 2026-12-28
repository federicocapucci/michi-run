'use strict';
/* ============ Bergen: el bosque de los trols ============ */
{
const BER = { esc: {} };
/* Bergen, parte A: lejos, funicular, preikestolen y cola */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),N=(n,f)=>{for(let i=0;i<n;i++)f(i)},
par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k);
const E=EB,LD=[-1,1],BL='#ffffff',OR='#ffd060',AM='#f0c040',SU='#b83c50',LV='#ffe48a',GO='#f0b45c',GS='#c8803a',al=v=>{g.globalAlpha=v},
cj=f=>(c,...l)=>{for(let i=0;i<l.length;i+=4)f(l[i],l[i+1],l[i+2],l[i+3],c)},Rs=cj(R),Es=cj(E); 
const md=(k,w,h,f)=>memo(k,()=>draw(w,h,f)),
D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),PI2=PI*2,Z=-64,
hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)},
sua=v=>{v=clamp(v,0,1);return v*v*(3-2*v)},
tinte=(c,op='source-atop')=>{const q=g.globalCompositeOperation;g.globalCompositeOperation=op;R(-40,-300,560,560,c);g.globalCompositeOperation=q},
poli=(l,x)=>{for(let i=2;i<l.length;i+=2)if(x<=l[i]){const u=(x-l[i-2])/(l[i]-l[i-2]);return l[i-1]+(l[i+1]-l[i-1])*u}return l[l.length-1]},
MU=['#a4cc62','#7aa04a','#527a44','#38604a'],TR='#5a4a50',CR='#fff4dc',LU='#ffc870',RO='#d8453a',AZ='#4a78b0';
// abeto; k0,k1: niebla arriba y abajo
const fir=(x,y,h,w,c,ve,k0=0,k1=0,s=1)=>{x=rd(x);y=rd(y);h=rd(h);const p=max(5,rd(h/12)),K={};R(x-1,y-h*.2,3,h*.2+1,mix(TR,ve||TR,k1));N(h*.94,j=>{const u=j/h,n=fl(j/p),f=(j%p)/p,q=rd((k0+(k1-k0)*u)*10)/10,a=w/2*u**.8*(.5+.6*f)*(.85+hs(n,s+x)*.3),b=w/2*u**.8*(.5+.6*f)*(.85+hs(n,s+x+3)*.3);const cc=K[q]||(K[q]=c.map(v=>ve?mix(v,ve,q):v));R(x-a,y-h+j,a+b+1,1,f<.25?cc[2]:cc[1]);if(f>.25){R(x-a,y-h+j,max(1,a*.7*f),1,cc[0]);if((j+n)%3==0)R(x+b*.3,y-h+j,b*.35,1,cc[2])}})},
abedul=(x,y,h,c='#f0ece0',v=['#c8dc80','#9cc060','#749c50'])=>{R(x-2,y-h,4,h,c);R(x+1,y-h,1,h,mix(c,'#7a8090',.35));N(h/6,i=>R(x-2+(i%2)*2,y-i*6-3-hs(i,x)*3,2,1,'#4a4450'));N(16,i=>{const a=hs(i,x)*PI2,r=hs(i,x+2);E(x-7+cos(a)*h*.17*r,y-h-6+sin(a)*h*.16*r,14,9,v[i<6?2:i<12?1:0])})},
EST={a:['#5c9484','#44786e','#325f5c'],b:['#7ab09c','#5c9488','#4a7f78'],c:['#a4ccc0','#8cbab0','#7aaaa4']};
/* lejos: bosque, gigante, niebla que se cierra y fiordo con aurora */
const NI='#bcd8cc',QF=460,
bosque=(q,n,h0,h1,k0,k1,sd,ex)=>draw(QF,h1+30,()=>{const Y=h1+26;N(n,i=>{const x=(i+hs(i,sd)*.7)*QF/n,h=h0+(h1-h0)*hs(i,sd+1)**1.3;for(const d of[-QF,0,QF])if(x+d>-60&&x+d<QF+60)fir(x+d,Y,h,h*(.32+hs(i,sd+2)*.1),q,NI,k0,k1,i)});ex&&ex(Y);
N(QF/5,i=>{const x=i*5,y=Y-3-hs(i,sd+5)*7;for(const d of[-QF,0,QF])E(x+d-6,y,15,12,mix(q[i%3?1:0],NI,k1))})});
// el gigante lejano, con un pino de bastón
const vieja=(n,k)=>md('gig'+n+k,150*k,164*k,()=>{const E=(x,y,w,h,c)=>EB(x*k,y*k,w*k,h*k,c),T=(c,w,...l)=>tl(c,w*k,...l.map(v=>v*k)),G=(c,...l)=>pg(c,...l.map(v=>v*k)),a='#5c86a0',b='#7aa6b8',s='#48708c',r=[-10,0,10,0][n],lv=[0,4,0,4][n],up=n%2;
fir(116*k,158*k-lv,150*k,34*k,EST.b,NI,.15,.35);R(114*k,30*k,4*k,130*k-lv,'#6a7a78');
T(s,5,28,104+up,12,112,8,126,14,136);E(8,132,12,14,s);E(10,130,7,8,b);
T(s,17,66-r,112,64-r*1.4,140,62-r*1.6,152);E(50-r*1.6,146,30,13,s);
E(22,40+up,80,84,a);E(26,40+up,58,46,b);
T(a,18,52+r,112,54+r*1.4,140,54+r*1.6,152);E(44+r*1.6,146,32,13,a);E(66+r*1.6,149,10,7,b);
N(26,i=>{const X=30+hs(i,3)*62,Y=62+hs(i,4)*52+up;T(i%2?s:b,1.4,X,Y,X-1,Y+6)});
for(const [x,y,h] of[[36,52,30],[52,45,40],[66,44,26]])fir(x*k,(y+up)*k,h*k,h*.46*k,EST.a,NI,.2,.2);N(8,i=>E(28+i*7,46-sin(i/7*PI)*8+up,12,9,i%2?'#86b89a':'#6fa68c'));
E(74,38+up,46,44,a);E(78,38+up,30,24,b);E(98,56+up,34,19,b);E(112,58+up,18,14,'#a8d0d0');G(a,80,56+up,58,46+up,62,60+up,80,66+up);E(100,49+up,8,8,'#fff0b0');E(103,51+up,4,5,'#2c4a5c');T(s,3,96,47+up,110,47+up);
G('#cfe4d4',86,72+up,122,72+up,112,96+up,98,110+up,86,92+up);N(6,i=>T('#a8d0d0',1.4,90+i*4,78+up,94+i*3,92+up));T(s,2,102,76+up,114,76+up);
for(const [x,y,h] of[[86,42,26],[98,41,18]])fir(x*k,(y+up)*k,h*k,h*.5*k,EST.a,NI,.2,.2);E(76,36+up,40,9,'#86b89a');
T(a,13,70,74+up,88,94+up,112,92-lv);E(106,84-lv,18,17,b);R(110*k,(88-lv)*k,1,8*k,s);R(114*k,(88-lv)*k,1,8*k,s);
E(80,16+up,7,5,'#e8f0e0');G('#e8f0e0',78,14+up,82,17+up,79,20+up)});
const nube=(w,h,sd,c)=>draw(w,h,()=>{N(3,j=>{const m=ce(w/42);N(m,i=>{const x=(i+hs(i,sd+j)*.6)*w/m,r=44+hs(i,sd+j+7)*40,y=12+j*h*.16+hs(i,sd+j+3)*8;for(const d of[-w,0,w])E(x+d-r/2,y,r,r*.5,c[j])});R(0,26+j*h*.16,w,h,c[j])})}),
flor=(x,y,c)=>{Rs(c,x-1,y,3,1,x,y-1,1,3)};
// aurora por columnas, en seis poses que se funden
const VA=['#58f0a8','#7af0c0','#b48cf0','#e08ce0'],
aurora=(n,A,B)=>draw(A,B,()=>{for(const [y0,am,al,f,c,c2,o] of[[.6,.1,.56,1,VA[0],VA[2],0],[.36,.1,.34,1.5,VA[1],VA[3],2.1],[.86,.05,.36,1.2,VA[0],VA[2],4]])for(let x=0;x<A;x+=2){const u=x/A,p=n/6*PI2+o,y=B*(y0+am*sin(u*PI2*f+p)+.035*sin(u*PI2*f*3.1-p)),k=.5+.5*sin(u*PI2*2.3+p+o)*sin(u*17+o),l=B*al*(.55+.45*hs(fl(x/4),o))*(.5+.5*k),a=.25+.75*k;for(let j=0;j<14;j++){const v=j/14,q=(1-v)**1.5*a*(j<1?.7:1);if(q<.03)continue;R(x,y-l*(j+1)/14,2,ce(l/14),mix(c,c2,min(1,v*1.7))+('0'+rd(min(1,q*1.25)*170).toString(16)).slice(-2))}}});
// el fiordo desde lo alto; hz = horizonte
const fiordo=(A,B,hz,F)=>draw(A,B,()=>{const X=A/2,q=(F-hz)/64,ag=['#8fa8d0','#7494c4','#5a84b4','#487aa4','#3e7096'];
for(let y=hz;y<B;y++){const u=clamp((y-hz)/(F-hz),0,1);R(0,y,A,1,mix(ag[fl(u*3.99)],ag[fl(u*3.99)+1],rd((u*3.99%1)*3)/3))}
N(260*q,i=>{const v=hs(i,2)**1.4,y=hz+1+v*(F-hz),w=3+v*16;R(X-210+hs(i,1)*420,y,w,1,(i%3?'#a8e8d0':'#d0b0f0')+['30','50','70'][i%3])});
N(90*q,i=>{const v=hs(i,4),y=hz+1+v*(F-hz),w=(6+v*30)*(.4+hs(i,5));R(X+8-w/2+(hs(i,6)-.5)*30*(1+v),y,w,1,i%2?'#a0ffd0a0':'#ffe0c890')});
const pic=[[-215,30,60],[-150,46,54],[-92,34,44],[-46,52,48],[8,30,40],[56,44,46],[110,58,56],[168,40,50],[222,54,60]];
N(A,x=>{let h=3,p=0;for(const [a,b,w] of pic){const v=b*q**.6*(1-(abs(x-X-a)/w)**1.15);if(v>h){h=v;p=a}}h+=hs(fl(x/2),1)*2.4+sin(x*.5)*1.2;N(h,j=>{const z=(x-X-p)/(h+8-h+j*.0+18)+hs(fl(j/4),p)*.35+sin(j*.35+p)*.3,cl=z<(j>h*.6?.1:-.25),bo=hs(fl((x+j)/3),fl(j/3));P(x,hz-j,cl?bo>.86?'#b4bce0':'#f0f0fa':bo>.72&&j<h*.7?'#6a80b0':bo>.4?'#98a8d4':'#b0bce0')})});
R(0,hz,A,1,'#dce8f0');
// paredones: [lado, borde interior, alto, pie]
for(const [d,bi,al,pie,k,sd] of[[1,34,40,8,.45,3],[-1,30,34,11,.4,5],[1,74,62,22,.25,7],[-1,66,56,28,.2,9],[1,122,78,46,.06,11],[-1,112,66,60,0,13]]){const e=X+d*bi,al2=al*q**.7,fo=hz+pie*q,co=['#a8b4c8','#7e92b0','#5e7898','#48648a'].map(c=>mix(c,'#a4b4dc',k)),ve=['#74b088','#4c8c80','#3a7078'].map(c=>mix(c,'#a4b4dc',k));
for(let i=0;i<A;i++){const x=rd(e+d*i);if(x<0||x>=A)break;const s=min(1,(i+2)/(11+al*.12)),T=fo-al2*(s**.45)*(.88+.1*sin(i*.05+sd)+.05*sin(i*.17+sd*2))+hs(fl(i/3),sd)*4,y1=fo+min(i*.1,10);
for(let y=rd(T);y<y1;y++){const v=(y-T)/(y1-T),j=hs(fl((i+sin(y*.12+sd)*2.5)/3),sd),m=hs(fl(i/4+y*.1),fl(y/3)+sd);let c=co[j>.7?0:j>.4?1:j>.15?2:3];if(d<0&&j>.55)c=co[0];if((y+fl(i*.12))%13==0)c=co[3];if(v<.12&&al>50)c=j>.3?'#f0f2fc':'#b8c4e4';else if(m>.74-v*.3+(v<.3?.2:0))c=ve[m>.9?0:m>.84?1:2];P(x,y,c)}
P(x,rd(y1),'#c8f0e4');if(i%3)P(x,rd(y1)+1,ve[2]+'a0')}}
// cascadas y granjas
for(const [a,y,l] of[[96,-34,50],[101,-28,46],[-92,-22,42],[158,-22,62]]){const x=X+a;N(l*q**.8,j=>{R(x+(j>l*.5?1:0),hz+y*q**.6+j,2,1,j%5?'#f4fcff':'#b8d8f0')})}
for(const [a,y,c] of[[-60,30,RO],[-70,28,CR],[70,24,CR],[-104,60,RO],[116,47,'#e8a83a']]){const x=rd(X+a),v=rd(hz+y*q);R(x,v-4,7,4,c);pg('#4a4a68',x-1,v-4,x+3,v-8,x+8,v-4);R(x+2,v-3,2,2,LV);R(x+1,v+2,5,1,'#ffe48a90');R(x+2,v+4,3,1,'#ffe48a60')}});
const barco=()=>md('barco',44,20,()=>{pg('#d84840',2,10,42,10,37,16,6,16);Rs(CR,2,9,40,2,7,4,24,5,11,0,13,4);R(25,-1,4,6,'#d84840');R(25,0,4,1,'#3a4a78');N(7,i=>R(8+i*3,6,2,2,'#ffd878'));N(4,i=>R(12+i*3,1,2,2,'#ffd878'));N(9,i=>P(6+i*4,12,'#ffd878'));N(8,i=>R(5+i*4,17+i%2,3,1,'#ffe48a90'))}),
ramas=(w,h,d)=>draw(w,h,()=>{N(7,i=>{const u=i/7,H2=h*(1-u*.62)*(.85+hs(i,d+5)*.15),x=d<0?u*w*.75:w-u*w*.75;fir(x,h,H2,H2*.36,i%2?EST.a:EST.b,NI,.05,.3,i)})});
BER.u={N,par,pg,tl,hs,D,cj};
BER.lejos=(F,u,av)=>{
const v=H>W,id=W+'x'+H,es=v?1.75:1,hz=F-(v?112:66),FA=max(480,W+70),Hc=v?hz:hz+6,
cap=(k,f)=>memo(k+id,f),pone=(c,Q,o,y)=>{for(let x=-((rd(o)%Q+Q)%Q);x<W;x+=Q)D(c,x,y)};
// todo se hornea en la primera llamada
const ci=cap('ci',()=>draw(W,H,()=>{const q=['#4c84a4','#6ca8b0','#94c8b8','#c8dcb0','#f8dca4','#ffc890'];GRAD(0,0,W,F-10,q,q.length*4);R(0,F-10,W,H,NI);const x=rd(W*.66),y=F-(v?150:78);for(const [r,a] of[[62,'18'],[44,'28'],[28,'48']])E(x-r,y-r,r*2,r*2,'#fff0b0'+a);E(x-13,y-13,26,26,'#fff6cc');
N(v?9:4,i=>{const X=hs(i,3)*W-30,Y=8+(v?i*hz*.095:i*14),w=40+hs(i,4)*46;for(const [a,b,k] of[[0,1,'#f0e4c8'],[7,.7,'#fff4dc'],[-10,.6,'#d4d8c8']])R(X+a,Y+(a<0?3:a?-2:0),w*b,a?2:3,k)});
if(v){const X=rd(W*.36),Y=rd(hz*.4),c='#d4e2d2',d='#f8f0da',p=(...l)=>[c,d].forEach((k,n)=>N(l.length/4,i=>{const [x,y,w,h]=l.slice(i*4,i*4+4);E(X+x,Y+y-n*2,w-n*2,h-n*2,k)}));
for(const e of[1,0]){const k=e?c:d,x=X+34-e*17,y=Y-32;tl(k,3,x,y,x-3,y-12);E(x-12,y-24,21,14,k);[-11,-6,0,6].forEach((a,i)=>tl(k,3,x-2+a,y-18,x-3+a*1.4,y-28-[0,4,4,1][i]))}
p(-36,8,11,24,-20,10,9,26,14,8,10,24,24,6,9,28);p(-46,-10,34,28,-28,-12,34,28,-6,-22,36,36,14,-26,22,26,26,-36,20,17,36,-31,20,14,34,-20,8,13,-50,-6,9,8);R(X+36,Y-31,2,2,'#7a9ca0');N(6,i=>R(X-50+i*15,Y+30+i%2*3,22,2,i%2?c:d))}}));
const no=cap('no',()=>draw(W,H,()=>{const q=['#2c2c70','#38428c','#4660a4','#5e88b4','#94a8c4','#e8b8b4','#ffcca4'];GRAD(0,0,W,hz+2,q,q.length*4);R(0,hz+2,W,H,'#5a84b4');N(v?110:64,i=>{const x=rd(hs(i,51)*W),y=rd(hs(i,52)**1.2*hz*.85);if(i%9)P(x,y,i%3?'#c4d0ff':BL);else flor(x,y,'#e8f0ff')})})),
c0=cap('c0',()=>bosque(EST.c,22,34*es,76*es,.1,.75,2)),c1=cap('c1',()=>bosque(EST.b,14,56*es,112*es,.12,.6,8,Y=>{for(const [x,c] of[[120,'#c06a5c'],[330,'#c89058']]){R(x,Y-22,26,20,mix(c,NI,.25));pg(mix(MU[1],NI,.25),x-4,Y-20,x+13,Y-35,x+30,Y-20);Rs('#ffe49a',x+5,Y-15,6,6,x+16,Y-15,6,6);E(x-4,Y-24,34,26,'#ffd88028')}})),c2=cap('c2',()=>bosque(EST.a,5,96*es,150*es,0,.42,23,Y=>{for(const x of[40,176,186,310,402])abedul(x,Y,(60+hs(x)*34)*es,mix('#f0ece0',NI,.3),['#b0cc8c','#90b880','#74a078'])})),
gk=v?1.35:.9,gi=[0,1,2,3].map(n=>vieja(n,gk)),
pasea=()=>{const q=W+210;D(gi[fl(t*1.7)%4],((t*7+W*.3+100-u*.05)%q+q)%q-150,F-164*gk+6)},
nb=cap('nb',()=>draw(W,H,()=>{GRAD(0,0,W,F,['#9cc0cc','#b0d0cc','#c8dccc','#e8e0c4'],24);R(0,F,W,H,'#e8e0c4')})),n1=memo('n1',()=>nube(480,150,3,['#d0e4d8','#c4dcd2','#bcd6cc'])),n2=memo('n2',()=>nube(400,120,30,['#e4ecdc','#d8e6d8','#cce0d4'])),
fj=cap('fj',()=>fiordo(FA,H,hz,F)),au=[0,1,2,3,4,5].map(n=>cap('au'+n,()=>aurora(n,W,rd(Hc)))),bw=rd(W*.5+46),bh=rd((v?1.5:1)*170),ri=cap('ri',()=>ramas(bw,bh,-1)),rf=cap('rd',()=>ramas(bw,bh,1)),pu=md('pu',QF,40,()=>{N(46,i=>{const x=i*10+hs(i,2)*6,h=16+hs(i,3)*20;for(const d of[-QF,0,QF])fir(x+d,42,h,h*.5,['#5c94a0','#447888','#346478'],0)})});
barco();
const den=av<.64?sua((av-.3)/.32):1-sua((av-.66)/.13),ab=sua((av-.68)/.13);
if(av<.66){D(ci,0,0);pone(c0,QF,u*.05,F+4-c0.height+14);
pone(n1,480,u*.07+t*2,F-34-den*30);pone(c1,QF,u*.12+90,F+4-c1.height+8);
pasea();
pone(n2,400,u*.16+t*3,F-22-den*40);pone(c2,QF,u*.24,F+4-c2.height+4)}
else{D(no,0,0);const f=t*.8,i=fl(f),m=f-i;al(.95*(1-m*m));D(au[i%6],0,0);al(.95*(1-(1-m)*(1-m)));D(au[(i+1)%6],0,0);al(1);
const x=rd(W/2-FA/2+(1-ab)*20);D(fj,x,0);const bt=(t*1.6)%74,by=hz+(v?64:40)-bt*.12;D(barco(),W/2-34+bt-(v?12:0),by);N(4,j=>R(W/2-42+bt-(v?12:0)-j*7,by+14+j*2,8,1,'#e0fff080'));
pone(pu,QF,u*.2,F-(v?20:15));if(ab<1){D(ri,-ab*(bw+30),F-bh+6);D(rf,W-bw+ab*(bw+30),F-bh+6)}}
if(den>0){al(min(1,den*1.02));D(nb,0,0);al(1);const y=F-20-den*(v?210:110);if(den>.05){al(min(1,den*1.6));pone(n1,480,u*.1+t*3,y);pone(n2,400,u*.2+t*5,y+60);if(v)pone(n1,480,u*.26-t*3+100,y+130);al(1)}
if(den>.55&&av<.67){al((den-.55)*.9);pasea();al(1)}}
};
// luciérnagas
BER.frente=(F,u,av)=>{if(av<.7)N(8,i=>{if(sin(t*1.3+i*2)>-.3)R(((i*83-u*1.1+sin(t*.6+i)*12)%W+W)%W,F-(H>W?90:100)-i*(H>W?16:5)+sin(t*.8+i*3)*6,2,2,'#fff0a0c0')})};
/* piezas del camino (y = pie de cada cosa) */
const G0='#e8954a',G1='#5c5870',G2='#f4e6d0',G3='#a4a0b4',MA=['#d09a5c','#a87444','#7c5238','#58403c'],RC=['#c8c4d0','#9c9cb0','#767a94','#50587a'],RS=RC.slice(1),TI=['#8a6458','#6a4c4c','#523c44'],
som=(c,k=.28)=>mix(c,'#3a4470',k),
bola=(x,y,w,h,c)=>{E(x,y,w,h,som(c,.3));E(x,y,w-w*.1,h-h*.1,c);E(x+w*.1,y+h*.06,w*.55,h*.42,lt(c,.13))},
pelo=(x,y,w,h,c,n,l=4,s=1)=>N(n,i=>{const a=hs(i,s)*PI2,r=hs(i,s+1)**.5*.92,X=x+w/2+cos(a)*r*w/2,Y=y+h/2+sin(a)*r*h/2;L(X,Y,X+(X>x+w/2?1:-1),Y+l,i%3?som(c,.22):lt(c,.25))}),
seta=(x,y,k=1,c=RO)=>{R(x-k,y-4*k,2*k+1,4*k,CR);E(x-4*k,y-8*k,8*k+1,6*k,c);R(x-3*k,y-4*k,6*k+1,k,som(c));for(const [a,b] of[[-2,-6],[1,-7],[2,-5]])R(x+a*k,y+b*k,k,k,CR)},
helecho=(x,y,n=5,k=1)=>{N(n,i=>{const a=(i-(n-1)/2)*4;N(10,j=>{const u=j/9,X=x+a*u*1.5*k,Y=y-(11*u-(abs(a)>5?u*u*5:0))*k,q=3*(1-u)*k;R(X-q,Y,q*2+1,1,MU[(i+j)%3])})})},
arand=(x,y,w=16)=>{N(w/3,i=>{const h=3+hs(i,x)*5;E(x+i*3-2,y-h-1,6,h+2,MU[1+i%3])});N(w/3,i=>{const X=x+i*3+hs(i,x+1)*2,Y=y-1-hs(i,x+2)*6;R(X,Y,2,2,i%4?'#5a5cc0':'#8a48a8');P(X,Y,'#a8b4f0')})},
musgo=(x,y,w,s=1,m=7)=>{N(w,i=>{const k=hs(fl(i/3),s+x);R(x+i,y,1,1+k*m*sin((i+1)/(w+1)*PI)**.5,MU[k>.7?0:1])});R(x,y,w,1,MU[0])},
farol=(x,y,h=26)=>{R(x-1,y-h,3,h,MA[2]);R(x-1,y-h,1,h,MA[1]);tl(MA[2],1,x,y-h+1,x+6,y-h-1);R(x+4,y-h,5,2,'#4a4460');R(x+4,y-h+2,5,6,LV);R(x+6,y-h+3,1,4,'#fffbe0');R(x+4,y-h+8,5,1,'#4a4460')},
luz=(x,y,r)=>{for(const [k,a] of[[1,'14'],[.65,'20'],[.35,'30']])E(x-r*k,y-r*k,r*2*k,r*2*k,'#ffd070'+a)},
gofre=(x,y,k=1,m)=>{N(5,i=>{const a=i*PI2/5-PI/2;E(x+cos(a)*3.2*k-2.6*k,y+sin(a)*3*k-2.6*k,5.4*k,5.4*k,GS);E(x+cos(a)*3.2*k-2.2*k,y+sin(a)*3*k-2.4*k,4.2*k,4.2*k,GO)});if(k>1.4)N(5,i=>{const a=i*PI2/5-PI/2;L(x,y,x+cos(a)*5*k,y+sin(a)*5*k,GS)});E(x-1.6*k,y-1.4*k,3.2*k,2.8*k,m||'#d83a58')};
const piedra=(x,y,w,h,c=RC)=>{E(x,y,w,h,c[2]);E(x,y,w-1,h-1,c[1]);E(x+w*.14,y,w*.55,h*.5,c[0])},
varde=(x,y,n=5,s=1)=>{let Y=y;N(n,i=>{const w=(18-i*14/n)*s,h=(6-i*.5)*s;Y-=h-1;piedra(x-w/2+(i%2?1:-1),Y,w,h)});return Y};
// michi abrigado; esp = de espaldas
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||G0,cl=lt(c,.45),co=som(c,.35),h=o.sit?18:22,T=y-h,p=o.p;if(!o.nc)tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-10,x-d*7,y-12);
if(o.sit){E(x-6,y-9,13,9,c);R(x-4,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of[-4,2]){R(x+a,y-5,3,5,o.bo||c);R(x+a,y-1,4,1,o.bo?som(o.bo):cl)}
if(p){pg(p,x-4,T+9,x+5,T+9,x+7,y-(o.sit?2:5),x-6,y-(o.sit?2:5));R(x-6,y-(o.sit?3:6),13,1,som(p));if(!o.esp){R(x,T+10,1,h-(o.sit?12:15),CR);R(x-4,y-(o.sit?5:9),2,1,som(p));R(x+3,y-(o.sit?5:9),2,1,som(p))}}else{R(x-4,T+9,9,h-13,c);E(x-1,T+10,5,6,cl)}
E(x-7,T,15,11,c);pg(c,x-7,T+4,x-7,T-4,x-2,T+1);pg(c,x+3,T+1,x+7,T-4,x+7,T+4);P(x-6,T-1,'#f0a0a0');P(x+6,T-1,'#f0a0a0');
if(o.g){R(x-4,T-2,9,4,o.g);R(x-3,T-4,7,2,o.g);R(x-5,T+1,11,2,CR);N(5,i=>P(x-4+i*2,T+1,som(o.g)));E(x-2,T-8,5,5,CR)}
if(o.b){R(x-5,T+9,11,2,o.b);R(x-d*4-1,T+10,3,6,o.b);R(x-d*4-1,T+14,3,1,CR)}
if(!o.esp){const e=x+d*2;E(e-3,T+6,7,4,cl);if(o.z){Rs(INK,e-4,T+5,2,1,e+3,T+5,2,1)}else{Rs(INK,e-3,T+4,1,2,e+3,T+4,1,2)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co)}
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],som(p||c,i?.12:.3),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const raton=(x,y,c='#c0b4c4')=>{tl('#d89aa8',1,x+5,y-1,x+9,y-2,x+11,y-5);Es(c,x-5,y-7,11,7,x-7,y-7,7,6);E(x-5,y-10,5,5,'#e8a8b0');P(x-6,y-5,INK);P(x-8,y-3,'#d06a6a')};
// m: 1 cerrados; mi = hacia dónde miran
const ojos=(x,y,s,q,m,mi=[0,0],ir='#7a5230')=>{for(const d of LD){const X=x+d*s;if(m)tl(INK,2,X-q*.45,y+1,X-q*.2,y-q*.25,X+q*.2,y-q*.25,X+q*.45,y+1);else{E(X-q/2,y-q/2,q,q*1.08,'#fffbe8');E(X-q*.32+mi[0],y-q*.3+mi[1],q*.64,q*.7,ir);E(X-q*.2+mi[0],y-q*.2+mi[1],q*.42,q*.48,INK);R(X-q*.2+mi[0],y-q*.24+mi[1],max(1,q*.2),max(1,q*.2),BL)}}},
nariz=(x,y,w,h,c)=>{E(x-w/2,y,w,h,som(c,.3));E(x-w/2,y,w-1,h-2,c);E(x-w*.34,y+h*.12,w*.42,h*.42,lt(c,.35));P(x+w*.2,y+h*.6,som(c,.35))},
oreja=(x,y,d,w,h,c)=>{pg(som(c,.18),x,y-h*.3,x+d*w,y-h*.5,x+d*w*.8,y+h*.2,x+d*w*.3,y+h*.5,x,y+h*.4);pg('#e8a090',x+d*w*.15,y-h*.1,x+d*w*.8,y-h*.32,x+d*w*.55,y+h*.18);tl(som(c),1,x+d*w,y-h*.5,x+d*w*1.2,y-h*.75)};
// el suelo; gr = granito en bloques
const suelo=(e,w,h,s,o={})=>{const K=o.k||TI,gr=o.gr;R(0,3,w,h,K[1]);
if(gr){
let x=0,i=0;while(x<w){const b=min(w-x,16+rd(hs(i,s)*22)),c=[RC[1],mix(RC[1],RC[2],.45),mix(RC[1],RC[0],.35)][i%3];let y=3,j=0;while(y<h){const a=18+rd(hs(i,s+j+2)*30),cc=mix(c,RC[2],hs(i,j+s)*.45);R(x,y,b,a,cc);R(x,y,b-1,1,lt(cc,.25));R(x,y,1,a,lt(cc,.14));R(x+b-1,y,1,a,RC[3]);R(x,y+a-1,b,1,mix(RC[2],RC[3],.7));N(4,k=>R(x+2+hs(k,i+j)*(b-6),y+4+hs(k,i+j+3)*(a-7),2+k,1,som(cc,.14)));if(hs(i,j+s+9)>.6)musgo(x,y,b-1,i+j,9);y+=a;j++}x+=b;i++}
}else{N(w*h/90,i=>{const x=hs(i,s)*w,y=14+hs(i,s+1)*(h-14),k=i%6;if(k<3)R(x,y,3+k*2,1,K[k==1?0:2]);else if(k<5)P(x,y,K[0]);else piedra(x,y,7+hs(i,s+2)*9,5+hs(i,s+3)*5,RC.map(c=>mix(c,K[1],.35)))});
N(w/38,i=>{let x=14+i*38+hs(i,s+4)*14,y=6;const d=i%2?1:-1;N(4,j=>{const x2=x+d*(4+hs(i,j)*9)*(j%2?-.6:1),y2=y+12+hs(i,j+3)*10;L(x,y,x2,y2,'#a07c64',4-j);L(x-1,y,x2-1,y2,'#c09a7c',1);if(j==1)tl('#a07c64',2,x2,y2,x2+d*14,y2+7,x2+d*20,y2+17);x=x2;y=y2})})}
N(w,x=>{const k=hs(fl(x/3),s+7),a=3+rd((gr?3:5)*k+(gr?1:4)+2*sin(x*.13));R(x,3,1,a,MU[1]);R(x,3+a,1,2,MU[2]);if(k>.72)R(x,3,1,a-2,MU[0])});
let p=perfilE(e,0);N(w,x=>{const v=perfilE(e,x+.5);if(rd(v)!==rd(p)){R(x,2,2,11,gr?RC[3]:MA[2]);R(x+2,2,1,9,gr?RC[0]:MA[0])}p=v});
R(0,0,w,1,'#fdffe4');R(0,1,w,1,'#dcf0a4');R(0,2,w,1,'#a4cc62')};
const cueva=(x,y,w,h,k=TI)=>{E(x-w/2-3,y-h-3,w+6,h+6,k[2]);E(x-w/2,y-h,w,h,'#2c3050');E(x-w*.36,y-h+3,w*.72,h*.7,'#3e4468');R(x-w*.36,y-3,w*.72,3,k[0])};
/* funicular: llega el vagón rojo del Fløibanen y la abuela trol fríe gofres para todos */
const AB='#b8a0c4',
abuela=n=>md('abu'+n,96,96,()=>{g.translate(48,92);const c=AB;
for(const d of LD){oreja(d*27,-32,d,18,22,c);E(d*39-2,-24,5,5,OR)}
bola(-31,-58,62,56,c);pelo(-28,-30,56,26,c,16,3);
fir(-12,-64,26,14,MU);fir(6,-66,18,11,MU);pg(RO,-34,-34,-31,-56,-18,-70,0,-74,18,-70,31,-56,34,-34,24,-50,0,-56,-24,-50);pg('#ee6a54',-29,-52,-18,-66,0,-71,8,-70,-8,-62,-22,-52);N(9,i=>R(-27+i*6.6,-52-sin((i+.5)/9*PI)*13,2,2,CR));N(14,i=>{const u=i/13;R(-33+u*66,-34-sin(u*PI)*21,3,2,CR)});
seta(20,-67,1.2);
for(const [x,y,w] of[[-23,-50,11],[-12,-53,9],[4,-53,9],[13,-50,11]])E(x,y,w,9,'#e8e4ee');
Es('#e88a98',-27,-22,14,9,13,-22,14,9);
ojos(0,-31,14,15,n,[-1,1],'#5a7ab0');for(const d of LD){const X=d*14;tl('#6a5444',1,X-8,-37,X-10,-31,X-8,-24,X,-22,X+8,-24,X+10,-31,X+8,-37,X,-40,X-8,-37)}R(-5,-33,10,1,'#6a5444');
nariz(0,-34,19,22,'#d898a8');
pg('#7a3050',-15,-12,15,-12,10,-5,0,-2,-10,-5);Rs(CR,-9,-12,5,4,5,-12,4,3);E(-5,-7,10,4,'#e8788a');tl(som(c),1,-18,-14,-15,-12);tl(som(c),1,18,-14,15,-12)});
const cuerpoA=X=>{const c=AB;
pg('#2f6a68',X-24,-62,X+24,-62,X+34,-8,X-34,-8);pg('#3f8078',X-22,-62,X-4,-62,X-14,-10,X-30,-10);pg(CR,X-15,-56,X+15,-56,X+20,-8,X-20,-8);N(9,i=>{R(X-17+i*4,-32,2,2,RO);R(X-15+i*4,-30,2,2,AZ)});for(const x of[-13,11])R(X+x,-60,3,26,RO);E(X-4,-58,8,8,OR);E(X-2,-56,4,4,CR);
for(const d of LD){N(6,i=>{E(X+d*(30+i*.6)-4,-62+i*7,9,9,i%2?'#d0ccda':'#e8e4ee')});R(X+d*33-3,-21,7,3,RO)}};
const brazo=n=>md('bra'+n,116,54,()=>{const c=AB;
const y=n?-4:0;tl('#2f6a68',11,30,14,16,24+y*.5,14,30+y);tl(CR,3,9,28+y,21,30+y);E(8,29+y,16,14,c);E(10,29+y,9,6,lt(c,.2));tl('#4a4a60',3,14,38+y,2,42+y);E(-6,36+y,20,7,'#5a5a74');E(-5,35+y,17,4,'#8a8aa4');
tl('#2f6a68',11,86,14,100,24,100,30);tl(CR,3,94,28,107,28);E(92,30,17,14,c);E(94,30,9,6,lt(c,.2));E(86,27,28,7,'#a8c0e0');E(87,26,26,5,'#e8f0ff');for(const [x,k] of[[92,24],[100,24],[107,24],[96,20],[103,20]])gofre(x,k,.8)});
const reno=n=>md('ren'+n,58,66,()=>{const c='#a8846c',s=som(c),l=CR,y=n==1?2:0;for(const x of[22,28,42,48]){R(x,42,4,22,x%4?s:c);R(x,62,4,3,'#4a3c44')}E(18,28,36,20,c);E(22,28,24,9,lt(c,.18));E(20,42,30,5,l);E(50,29,7,8,l);
pg(l,20,46,8,20+y,18,16+y,32,32);pg(c,22,36,16,16+y,22,16+y,34,30);E(1,14+y,21,13,c);E(-1,18+y,12,10,l);E(-1,19+y,7,6,'#e0504a');R(12,17+y,3,n==2?1:3,INK);if(n<2)P(12,17+y,BL);pg(s,20,16+y,29,12+y,22,20+y);R(4,26+y,5+n%2,1,s);
for(const [d,k] of[[0,'#d8c0a0'],[7,'#f0dcc0']]){tl(k,2,16+d*.6,15+y,20+d,7+y,16+d*1.6,-1+y);tl(k,2,19+d,8+y,26+d,4+y);tl(k,2,18+d*1.3,3+y,11+d*1.3,0+y)}
Rs(RO,9,31+y,14,4,12,35+y,5,6);R(9,32+y,14,1,CR);E(13,38+y,5,5,OR);R(26,27,16,9,AZ);R(26,27,16,1,CR);N(4,i=>R(27+i*4,30,2,3,CR));R(26,35,16,1,CR)});
const saluda=n=>md('salu'+n,26,24,()=>{michi(12,30,{c:G2,p:AZ,g:RO,nc:1,br:[[-7,17],[10,n?1:5]]})}),
termo=n=>md('ter'+n,34,34,()=>{michi(14,33,{c:G0,p:AM,g:'#3a8a8a',b:RO,bo:'#3a7a6a',br:n?[[5,8],[9,15]]:[[6,14],[10,15]]});E(n?18:20,n?9:15,5,6,CR);R(24,17,5,14,'#d8485a');R(24,17,5,3,CR);R(25,20,1,9,'#f08a90')}),
vuelta=k=>md('vue'+k,24,24,()=>{if(k%2){E(3,10,18,5,GS);E(3,9,18,4,GO)}else gofre(12,12,1.9)}),
vent=(x,y,w,h,f)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();f();g.restore()},
E1={w:380,perfil:[[314,24,44,4]],
fondo(w){const e=E1,py=x=>-rd(perfilE(e,x));
for(const [x,h,k] of[[8,150,1],[120,128,1],[146,148,0],[176,112,1],[284,132,0],[306,146,1],[352,142,0],[372,120,1]])fir(x,py(x)+2,h-(x>330?0:4),h*.36,k?EST.a:EST.b,NI,0,.3,x);
abedul(134,0,84,'#f4f0e4',MU);
// la estación
const cr='#f0e2c8',cs='#ccb8ac',te='#b0604c';R(4,-78,108,78,cr);R(104,-78,8,78,cs);R(4,-8,108,8,'#a898a4');R(4,-9,108,1,CR);pg(te,-4,-76,20,-112,96,-112,120,-76);pg('#c87860',0,-79,20,-111,40,-111,30,-79);N(40,i=>R(20+i*37%72,-108+i%8*4,3,1,'#8c4848'));R(-5,-78,126,3,'#8c4848');R(-5,-75,126,2,CR);R(18,-114,80,3,'#8c4848');
R(34,-130,48,20,'#2f5a68');R(35,-129,46,18,'#3f7078');txt('FLØYEN',58,-126,CR,1,.5);txt('320 MOH',58,-118,LU,1,.5);Rs(MA[2],40,-111,2,4,74,-111,2,4);
// vagón escalonado
R(12,-64,90,64,'#4a6a78');E(12,-72,90,30,'#4a6a78');for(const x of[12,101])R(x-1,-58,2,58,CR);N(5,i=>{R(20+i*17,-68+abs(i-2)*2,1,10,'#36525e')});N(3,i=>{luz(26+i*31,-54,13);R(25+i*31,-66,1,8,'#36525e');R(22+i*31,-58,7,3,LU)});R(12,-6,90,6,'#36525e');
N(3,i=>{const x=16+i*28,y=8-i*8;R(x,y-48,28,48,'#c8383a');R(x,y-48,28,5,'#f4e8d8');R(x,y-43,28,1,'#8a2c38');R(x,y-20,28,2,CR);R(x+3,y-39,22,17,'#ffe0a0');R(x+3,y-39,22,3,'#fff4cc');R(x+27,y-43,1,43,'#8a2c38');R(x+1,y-42,1,20,'#e8645a');E(x+9,y-15,9,9,CR);txt(''+(i+1),x+14,y-13,'#c8383a',1,.5)});R(97,-34,3,6,LV);
vent(19,-31,22,17,()=>{michi(30,-9,{c:G1,p:'#5a9a6a',nc:1,g:AM})});vent(47,-39,22,17,()=>{michi(53,-18,{c:G3,p:RO,nc:1});michi(64,-15,{c:G0,p:AZ,nc:1,z:1})});
E(92,-91,13,13,CR);E(94,-89,9,9,'#fff');L(98,-85,98,-88,INK);L(98,-85,101,-84,INK);R(18,-93,48,11,AZ);R(18,-93,48,1,'#8ab0d8');txt('FLØIBANEN',42,-90,CR,1,.5);
farol(118,0,40);
luz(222,-50,56);cuerpoA(222);
{const x=176;R(x,-24,92,24,MA[1]);N(9,i=>R(x+i*10+9,-22,1,22,MA[2]));R(x,-24,92,2,MA[3]);R(x-3,-28,98,5,MA[0]);R(x-3,-28,98,1,CR);R(x+16,-20,60,16,RO);R(x+17,-19,58,14,'#e85a4a');txt('VAFLER',x+46,-17,CR,2,.5);seta(x+7,0,1);seta(x+84,0,1);
E(x+2,-37,13,10,'#a83a58');R(x+3,-38,11,3,CR);R(x+17,-36,9,8,'#8a5a3a');R(x+17,-36,9,2,'#c08a54')}
// reno atado como bicicleta
tl('#7088a8',2,276,0,276,-13,282,-16,288,-13,288,0);tl('#7088a8',2,292,0,292,-13,298,-16,304,-13,304,0);for(const [x,c] of[[270,'#3a9a98']]){for(const a of[0,17]){E(x+a-6,-12,12,12,'#40485c');E(x+a-4,-10,8,8,'#7e9a9c')}tl(c,2,x,-6,x+6,-14,x+14,-14,x+17,-6);tl(c,1,x+6,-14,x+9,-6,x+14,-14);R(x+3,-17,6,2,INK);tl(INK,1,x+14,-14,x+13,-19,x+17,-19)}
for(let x=316;x<w;x++){const y=py(x+3);if(hs(x>>2,3)>.3)R(x,y-2-hs(x>>1,4)*5,1,8,MU[(x>>2)%3])}
for(const x of[322,370]){const y=py(x)+3;R(x-3,-116,7,116+y,MA[2]);R(x-3,-116,3,116+y,MA[1]);N(6,i=>R(x-2+i%3,-104+i*13,1,7,MA[3]));musgo(x-3,-116,7,x,14);helecho(x,y,5)}
R(316,-106,62,18,MA[3]);R(316,-107,62,17,MA[1]);R(316,-107,62,2,MA[0]);N(3,i=>R(320+i*19,-93-i%2*3,14,1,MA[2]));txt('TROLLSKOGEN',347,-101,CR,1,.5);
{const X=347,Y=-107;for(const d of LD)oreja(X+d*13,Y-11,d,10,11,'#9ab87c');bola(X-16,Y-24,32,25,'#9ab87c');for(const a of[-13,-7,0,6])E(X+a-2,Y-30,11,10,MU[a%2?1:2]);fir(X-5,Y-26,17,10,MU);fir(X+7,Y-27,12,8,MU);ojos(X,Y-14,7,7,0,[0,1],'#c8902a');nariz(X,Y-15,9,12,'#d8a878');tl(INK,1,X-8,Y-4,X-4,Y-2,X+4,Y-2,X+8,Y-4);Rs(CR,X-5,Y-2,2,3,X+3,Y-2,2,3)}
seta(337,py(337)+1,1.4);arand(352,py(362),14);
},
piso(w,h){suelo(E1,w,h,2);
// andén y, abajo, el vagón azul
R(0,3,124,h,'#8c8498');N(h/13,j=>N(9,i=>{const x=i*16-(j%2)*8,y=3+j*13;R(max(0,x),y,min(15,124-x),12,[RC[1],mix(RC[1],RC[0],.4),mix(RC[1],RC[2],.4)][(i*2+j)%3]);R(max(0,x),y,min(15,124-x),1,RC[0])}));R(123,3,2,h,RC[3]);R(0,0,124,1,'#fffdf0');R(0,1,124,1,CR);R(0,2,124,1,'#d8b888');N(8,i=>R(4+i*15,3,2,3,LU));
E(28,40,64,58,RC[3]);E(31,43,58,56,'#34506a');R(28,72,64,30,RC[3]);R(31,72,58,28,'#34506a');N(3,i=>{const x=34+i*17,y=74-i*6;R(x,y,17,24,'#3a68b0');R(x,y,17,3,CR);R(x+3,y+6,11,8,LU)});R(31,96,58,2,RC[0]);
cueva(176,92,58,30);raton(168,89);raton(184,89);gofre(176,85,1);R(188,82,1,7,CR);P(188,81,LU)},
vivo(w,t){N(4,vuelta);const s=(t*1.1)%2.4,arr=s<1.2,j=arr?s/1.2:0;D(abuela(s>1.05&&s<1.7?1:0),222-48,-150+(arr?0:rd(sin(t*5)*.6)));
D(brazo(s<.15||s>2.2?1:0),222-58,-66);if(arr)D(vuelta(fl(j*6)%4),163,-46-sin(j*PI)*58);else D(vuelta(1),163,-44);
N(3,i=>{const q=(t*.4+i/3)%1;R(170+sin(q*6+i)*3,-42-q*30,2+q*3,2+q*2,BL+(q<.5?'70':'38'))});
D(saluda(fl(t*3)%2),68,-39);D(termo((t%4)<1.3?1:0),88,-34);N(2,i=>{const q=(t*.5+i/2)%1;R(109+sin(q*6)*2,-20-q*14,2,2,BL+(q<.5?'80':'40'))});
D(reno((t%4.6)<.3?2:fl(t*2.4)%2),272,-65);tl(OR,1,284,-29,288,-20,290,-11);E(288,-13,6,6,OR)},
piezas:[{x:118,f:()=>S(44,32,()=>{
R(1,8,42,24,MA[3]);N(4,j=>N(6,i=>{const x=i*7+1-(j%2)*3,y=25-j*6;E(max(1,x),y,7,7,MA[(i+j)%3?1:2]);E(max(1,x)+1,y+1,5,5,(i*3+j)%4?'#f0c888':'#e0a868');P(max(1,x)+3,y+3,MA[2])}));R(0,4,44,4,MA[0]);R(0,7,44,1,MA[2]);R(0,3,44,2,CREAM);N(14,i=>R(i*3+1,5,2,2+i%3,MU[i%2]))}),pl:[[0,44,28]]}],
obst:[
{b:'rl',v:32,x:105,n:8,fps:10,f:i=>memo('gof',()=>giro(8,(u,v,r)=>r<6?'#e83858':r>49?'#b8682c':(abs((u*3-v*4+60)%9)<1.6||abs((u*4+v*3+60)%9)<1.6)?'#d08034':u>1&&v<-1?'#fff0b8':'#ffc050'))[i]},
{b:'wk',v:24,x:240,n:2,fps:6,hb:[14,11],f:i=>S(20,16,()=>{pg('#a86038',5,13,5,6,8,2,10,4,12,1,14,4,17,3,17,7,20,8,18,13);N(6,k=>L(8+k*2,6+k%2*3,10+k*2,3+k%2*3,'#6a3830'));E(0,6,10,8,'#ffd8a0');R(3,8,2,2,INK);E(-1,9,4,3,INK);R(8,1,8,5,'#30b0a8');R(8,1,8,1,CR);R(i?4:6,14,3,2,'#ffd8a0');R(i?14:12,14,3,2,'#ffd8a0')})},
{b:'st',x:80,f:()=>S(15,17,()=>{R(1,3,7,13,'#e83a48');R(1,3,2,13,'#ff7a78');R(1,0,7,4,CR);R(2,0,5,1,'#b8c0d8');R(1,9,7,2,CR);R(9,9,5,7,'#3a80d8');R(9,9,5,1,BL);tl('#3a80d8',1,14,10,15,12,13,14);Rs('#d8f0f8',10,6,1,2,12,5,1,3)})}
]};
BER.esc.funicular=E1;
/* preikestolen: la familia de trols sentada al borde, con las patas colgando, mira la aurora */
const PA='#8e9ec4',MO='#dca468',NE='#86c49a',VE='#58f0a812',
patas=(n,c,s,w=26)=>md('pat'+n+c,110,48,()=>{for(const d of LD){const k=[-4,0,4,0][(n+(d>0?1:0))%4],x=55+d*s;tl(som(c,.12),15,x,8,x+k*.5,20,x+k,30);E(x-10,-2,20,18,c);E(x-7,-1,11,8,lt(c,.15));pelo(x-8+k*.4,12,15,16,c,7,3);E(x+k-w/2,25,w,16,c);E(x+k-w/2+2,26,w-9,8,lt(c,.14));for(const a of[-.36,-.04,.26])E(x+k+a*w-1,32,8,8,lt(c,.22));tl(MU[1],2,x+k-6,24,x+k,26,x+k+6,24)}}),
papa=n=>md('papa'+n,100,92,()=>{g.translate(50,90);const c=PA;for(const d of LD)oreja(d*27,-46,d,17,20,c);bola(-31,-72,62,56,c);
for(const [x,y,w] of[[-30,-34,22],[8,-34,22],[-24,-26,24],[0,-26,24],[-17,-17,20],[-3,-17,20],[-10,-9,20]]){E(x,y,w,17,MU[2]);E(x,y,w-3,13,MU[1])}pelo(-26,-32,52,32,MU[1],34,4,3);seta(-19,-12,1);flor(15,-14,BL);flor(7,-5,'#ffd0e8');
pg('#5a2c48',-12,-29,12,-29,7,-21,-7,-21);Rs(CR,-8,-29,4,4,4,-29,4,4);
ojos(0,-48,13,13,n,[-2,-2],'#4a9a5a');for(const d of LD){tl(MU[2],4,d*6,-57,d*14,-60,d*22,-56);tl(MU[0],2,d*7,-59,d*14,-62,d*21,-58)}nariz(0,-52,24,25,'#c8a0b8');Es('#d890a8',-27,-40,12,8,15,-40,12,8);
for(const [x,h] of[[-20,22],[-7,30],[9,26],[21,18]])fir(x,-64,h,h*.55,MU);N(9,i=>E(-32+i*7,-70-sin(i/8*PI)*6,13,12,MU[i%3]));seta(16,-73,1.3);flor(-13,-68,BL)});
const mama=n=>md('mama'+n,92,86,()=>{g.translate(46,82);const c=MO,p='#b85a40';E(-33,-66,66,48,p);for(const d of LD)oreja(d*24,-34,d,16,18,c);bola(-27,-54,54,48,c);
pg(p,-28,-32,-28,-52,-14,-64,14,-64,28,-52,28,-32,20,-46,4,-52,-10,-47);pelo(-24,-64,48,9,p,14,3);
for(const d of LD){N(5,i=>{E(d*29-5,-30+i*7,11,10,i%2?p:'#d07450')});R(d*29-3,3,7,3,'#4ab0a8')}
N(9,i=>{const x=-26+i*6.5,y=-52-sin(i/8*PI)*11;E(x-3,y-2,8,6,MU[i%2?1:2]);flor(x,y-1,[BL,'#a8b0ff',OR,'#ffa8c0'][i%4])});
Es('#ec8878',-24,-24,13,9,11,-24,13,9);ojos(0,-31,12,13,n,[-2,-2],'#8a5ab8');for(const d of LD){tl(p,2,d*7,-41,d*13,-42,d*18,-39);if(!n)L(d*18,-35,d*21,-38,INK)}nariz(0,-33,17,18,'#e88a70');tl('#7a3a40',2,-11,-12,-5,-8,5,-8,11,-12);R(-5,-9,3,3,CR)});
const nene=n=>md('nene'+n,56,52,()=>{const c=NE,y=n==1?-1:0;tl(som(c,.15),3,38,42,48,40,50,32);E(46,26,9,9,'#e8a848');E(13,28+y,28,22,c);E(18,34+y,18,14,lt(c,.35));for(const d of LD){oreja(27+d*13,17+y,d,12,14,c);E(27+d*9-6,42+(n&&d>0?-2:0),12,9,lt(c,.12))}bola(11,5+y,32,28,c);for(const [x,h] of[[22,12],[30,9]])fir(x,8+y,h,h*.8,MU);N(5,i=>E(14+i*5,4+y-(i%4?2:0),8,7,MU[i%2]));
Es('#f09a90',13,20+y,7,5,34,20+y,7,5);ojos(27,16+y,7,9,n==2,[-1,-1],'#c8802a');nariz(27,15+y,9,10,'#e8b080');E(23,25+y,9,6,'#7a3050');R(26,25+y,2,2,CR);tl(c,4,38,32+y,44,26+y-n);tl(c,4,16,33+y,11,37+y);gofre(46,21+y-n,1.2)});
const pica=n=>md('pic'+n,56,34,()=>{michi(14,33,{sit:1,c:G0,p:AM,b:RO,br:[[-5,15],[12,n?9:13]]});michi(43,33,{sit:1,d:-1,c:G3,p:'#3a8a8a',g:RO,br:[[-12,n?9:13],[5,15]]});gofre(28,n?24:27,1.3)}),
vigia=n=>md('vig'+n,26,28,()=>{michi(13,28,{sit:1,d:-1,c:G2,g:AZ,p:RO});if(!n){tl(som(RO,.2),2,16,21,8,16);R(2,13,8,3,INK);R(1,12,3,5,'#4a4a68')}else tl(RO,2,9,21,3,14)}),
cumbre=n=>md('cum'+n,34,36,()=>{R(3,12,12,18,'#3a8a9a');R(3,12,12,3,'#6ac0c0');R(5,20,8,7,'#2c6878');R(1,8,15,5,'#f0a040');michi(19,35-n,{c:G1,p:'#e87838',g:AM,bo:'#4a5a88',br:[[9,17],[5,16]]});L(28,20-n,31,35,CR)}),
roca=(x,w,h,s)=>{let X=x,i=0;while(X<x+w){const b=min(x+w-X,13+rd(hs(i,s)*16)),c=mix(RC[1],i%2?RC[0]:RC[2],.3);R(X,-h,b,h,c);R(X,-h,1,h,RC[0]);R(X+b-1,-h,1,h,RC[3]);const a=6+rd(hs(i,s+2)*(h-10));R(X,-a,b,1,RC[2]);R(X,1-a,b-1,1,lt(c,.25));X+=b;i++}R(x,-h,w,2,lt(RC[0],.4));musgo(x,-h,w,s,8)},
E2={w:420,perfil:[[24,64,124,4]],
fondo(w){const e=E2,py=x=>-rd(perfilE(e,x));
// escalera de piedra y cartel
fir(6,2,118,44,EST.a);fir(38,py(38),84,32,EST.b);fir(74,py(74),58,24,EST.a);
for(let x=14;x<160;x++){const T=py(x+7)-9-rd(sin(x*.11)*2),b=fl(x/11);for(let y=T;y<py(x)+1;y++)P(x,y,y-T<2?MU[y-T]:x%11==0?RC[3]:(y+b*3)%9==0?RC[2]:mix(RC[1],RC[hs(b,fl((y+b*3)/9))>.5?0:2],.35))}
R(16,-52,4,52,MA[2]);R(16,-52,1,52,MA[1]);pg(MA[3],2,-59,66,-59,74,-51,66,-43,2,-43);pg(MA[1],2,-59,66,-59,73,-52,66,-45,2,-45);R(2,-59,64,1,MA[0]);txt('PREIKESTOLEN',34,-54,CR,1,.5);
helecho(56,py(60)-8,5);arand(110,py(120)-9,15);seta(34,py(34)-4,1.2);seta(136,py(140)-9,1);
g.save();g.translate(0,Z);
arand(150,0,9);varde(210,0,5,.9);
// la familia al borde
g.save();roca(224,188,30,4);
luz(311,-44,40);
bola(318,-98,86,72,PA);pelo(322,-92,78,60,PA,40,5);E(342,-52,40,24,lt(PA,.2));tl(som(PA,.12),15,392,-76,402,-56,394,-40);E(383,-46,21,17,lt(PA,.08));for(const a of[0,6,12])E(384+a,-36,7,8,lt(PA,.2));tl(som(PA,.2),4,398,-32,407,-28,406,-14);E(400,-16,12,14,MU[1]);E(402,-15,6,7,MU[0]);
E(236,-76,68,50,SU);E(238,-76,58,40,'#cc4c58');R(238,-42,64,12,SU);N(9,i=>{const x=241+i*7,y=-60;Rs(CR,x,y,1,5,x-2,y+2,5,1);P(x-1,y+1,CR);P(x+1,y+1,CR);P(x-1,y+3,CR);P(x+1,y+3,CR)});for(const y of[-66,-50])N(16,i=>R(240+i*4,y,2,2,CR));
tl(SU,12,240,-62,234,-48,246,-38);E(240,-44,16,13,MO);tl(SU,12,300,-62,306,-48,292,-38);
farol(410,-30,20);musgo(228,-30,180,9,5);
R(311,-37,17,6,'#d8485a');N(3,i=>R(312+i*6,-37,3,6,CR));tinte(VE);g.restore();g.restore()},
piso(w,h){suelo(E2,w,h,6,{gr:1});
cueva(300,98,86,44,RS);{const c='#a8b87c';bola(270,62,48,34,c);pelo(272,74,42,18,c,12);E(262,72,34,26,c);E(262,74,20,14,lt(c,.12));ojos(279,84,8,9,1);nariz(279,82,11,12,'#d8a878');N(5,i=>E(264+i*6,68+i%2*2,9,8,MU[i%2]));fir(274,70,14,9,MU);txt('Z',300,62,CR);txt('Z',306,57,CR);R(260,95,74,3,RC[1])}// un trol duerme adentro
cueva(196,76,44,22,RS);raton(196,73)},
vivo(w,t){const k=fl(t*1.6),b=(t%4.2)<.3?1:0,b2=((t+2)%5.1)<.3?1:0,o=rd(sin(t*1.3)*.7);D(patas(k%4,PA,17,28),306,Z-36);D(patas((k+2)%4,MO,14,22),215,Z-36);
D(mama(b),224,Z-142+o);D(papa(b2),311,Z-151-o);D(nene((t%3.7)<.3?2:fl(t*2.2)%2),231,Z-62);D(pica(fl(t*1.2)%2),284,Z-64);D(vigia((t%5)>3.6?1:0),342,Z-164-o);
D(cumbre(fl(t*2)%2),114,-rd(perfilE(E2,132))-43);
N(7,i=>{const q=(t*.08+i*.143)%1;R(160+i*36+sin(t+i)*8,Z-6-q*80,2,2,'#fff4a0'+(q<.7?'c0':'60'))})},
piezas:[{x:158,f:()=>S(46,54,()=>{// refugio y leñera
R(0,30,22,24,MA[3]);N(4,j=>N(3,i=>{E(i*7+(j%2),48-j*6,7,7,MA[1]);E(i*7+1+(j%2),49-j*6,5,5,(i+j)%3?'#f0c888':'#e0a868')}));
R(21,6,25,48,RC[2]);N(8,j=>N(4,i=>piedra(21+i*7-(j%2)*3+(j%2&&!i?3:0),6+j*6,min(8,46-21-i*7+(j%2)*3),6)));R(28,34,12,20,MA[2]);R(29,35,10,19,'#d8503c');R(33,35,1,19,'#a83038');P(37,45,LU);R(29,15,11,11,CR);R(30,16,9,9,OR);Rs(CR,34,16,1,9,30,20,9,1);
for(const [x,y,n] of[[0,25,22],[20,1,26]]){R(x,y+2,n,4,MA[1]);R(x,y,n,2,CREAM);R(x,y+2,n,1,MU[2]);N(n/3,i=>R(x+i*3,y+2,2,2+i%3,MU[i%2]))}}),pl:[[0,20,28],[20,46,52]]}],
obst:[
{b:'pp',x:240,n:3,per:2.6,duty:.4,hbA:[16,13],hbI:[0,0],f:i=>S(20,15,()=>{
if(i<2){E(0,11,20,8,'#6ac040');E(2,11,12,4,'#b4ec60');if(i){Es('#ffe040',4,10,5,5,11,10,5,5);Rs(INK,6,11,2,3,12,11,2,3)}}
else{pg('#ffb060',4,8,0,4,1,10,4,12);pg('#ffb060',16,8,20,4,19,10,16,12);E(2,3,16,14,'#ffb868');E(3,0,14,7,'#6ac040');E(5,0,8,3,'#b4ec60');Es(BL,4,5,6,6,10,5,6,6);Rs(INK,6,7,2,3,12,7,2,3);E(8,8,4,5,'#ff7858');E(8,12,4,3,'#7a2848');E(0,13,20,6,'#6ac040')}})},
{b:'st',x:216,f:()=>S(15,16,()=>{E(0,8,15,8,'#8c94c0');E(1,8,10,4,'#c4ccf0');E(2,3,11,7,'#a8b0d8');E(3,3,7,3,'#e4e8ff');E(4,0,7,5,'#ff5a48');R(5,0,3,2,'#ffa890');Rs('#ff3a38',5,10,5,2,7,10,2,5)})},// varde con la T del sendero
{b:'fl',v:50,x:330,n:2,fps:8,y:[8,9],amp:1,hb:[14,9],f:i=>S(20,15,()=>{E(5,4,13,8,'#2c3048');E(5,7,10,5,BL);pg('#2c3048',16,6,20,4,19,9);E(2,2,8,8,BL);E(4,1,7,4,'#2c3048');pg('#ff7a20',3,4,0,6,0,8,3,9);R(2,5,1,3,'#ffd840');P(5,5,INK);pg('#4a5078',8,6,15,6,i?17:16,i?0:14,i?12:11,i?0:14);R(14,11,4,1,'#ff7a20')})}
]};
BER.esc.preikestolen=E2;
/* cola: la roca plana, con montoncitos de piedras, faroles y arándanos */
const E3={w:240,
fondo(w){for(const [x,b,h,s] of[[4,70,9,2],[82,58,7,5],[150,84,10,8]])roca(x,b,h,s);for(const [x,n,k,y] of[[24,6,1,-9],[104,4,.8,-7],[206,7,1.1,-10]])varde(x,y,n,k);for(const [x,y] of[[60,-9],[184,-10]]){luz(x+6,y-20,20);farol(x,y,26)}arand(36,-9,16);arand(126,0,18);arand(158,-10,14);helecho(76,0,5);helecho(146,0,5);seta(92,-7,1);seta(228,-10,1.3);piedra(118,-7,13,8);tinte(VE)},
piso(w,h){suelo(E3,w,h,11,{gr:1});cueva(118,84,54,26,RS);raton(120,81)},
vivo(w,t){const n=fl(t*1.2)%2;D(md('zor'+n,34,18,()=>{const c='#e87838';E(8,5-n,22,12+n,c);tl(c,6,27,12,20,15,10,14);E(3,11,9,6,CR);pg(c,8,9,9,2,13,6);pg(c,14,7,18,2,19,9);E(7,5,13,10,c);E(6,10,8,5,CR);Rs(INK,8,9,3,1,14,9,3,1);P(7,11,INK)}),132,-24);
N(5,i=>{if(sin(t*1.7+i*2)>-.4)R(20+i*47+sin(t*.8+i)*9,-28-i%3*12+sin(t*1.1+i*2)*5,2,2,'#fff4a0c0')});for(const x of[64,188])R(x+1,x>99?-33:-32,3+fl(t*6+x)%2,3,'#fffbe0')}};
BER.esc.cola=E3;
}
/* Bergen b: las piedras que duermen (piedras), el puente del trol (puente) y los hongos gigantes (hongos) */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),pose=(k,w,h,f)=>memo(k,()=>draw(w,h,f));
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)},N=(n,f)=>{for(let i=0;i<n;i++)f(i)},F=(l,f)=>l.forEach(f);
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k),D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const sh=(c,k=.24)=>mix(c,'#2c3e5c',k),ai=(c,k=.25)=>mix(c,'#a8c8c0',k),rz=Math.sqrt;
const MU='#7aa04a',MC='#a4c45c',V0='#2f5a58',V1='#3c6c62',V2='#4a7a6a',V3='#6a9a86',TR='#5a4a50',T2='#7a6460',HO='#d8453a',LU='#ffc870',ZZ='#fff4dc',MA='#a87c58',M2='#7c5a48',GR='#94a4a8',BL='#e4e4d8',AM='#f0b840',RO='#e89c94',
TB='#c8a070',HB='#94ac58',HR='#d05848',NJ='#e09850',MR='#a8683c',PE='#a85c38',VT='#93ac84',PG1='#8c9ca0',HA='#d8a04c',EA='#eaf8f0',RS='#d8a0c4',VE='#ffd488',P1='#c4dc7c',AR='#b4ac94',RJ='#a83c3c';
const flip=c=>c._v||(c._v=draw(c.width,c.height,()=>{g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0)}));
// volúmenes con luz de arriba a la izquierda. p: 0 liso, 1 piedra, 2 pelo; m: px de musgo encima
const bola=(x,y,w,h,c,p=0,m=0,s=1)=>{const co=[lt(c,.3),lt(c,.13),c,sh(c,.18),sh(c,.34)];if(p===2)N(rd((w+h)/4),i=>{const a=i/rd((w+h)/4)*2*PI,X=x+w/2+cos(a)*w*.48,Y=y+h/2+sin(a)*h*.48,l=3+hs(i,s)*4;pg(sin(a)>.2||cos(a)>.5?co[3]:co[1],X-3,Y-1,X+3,Y-1,X+cos(a)*l,Y+max(0,sin(a))*l+2)});
EB(x,y,w,h,(i,j)=>{const u=(i+.5)/w*2-1,v=(j+.5)/h*2-1,q=p===1?hs((i+(j>>1))>>2,(j>>1)+s*7):p===2?hs(i+s,fl((j+hs(i,s)*7)/6)):.5;
if(m){const d=j-h/2*(1-rz(max(0,1-u*u))),k=m*(.6+.4*sin(i*.35+s))+hs(i,s)*3-(u>.5?(u-.5)*m:0);if(d<k)return d<2?'#b8d470':d<k*.5?MC:hs(i,j)>.7?MC:d>k-2?'#587c48':MU}
const l=-u*.42-v*.72+(q-.5)*(p?.42:0);return co[l>.62?0:l>.28?1:l>-.3?2:l>-.62?3:4]})};
const dorm=(x,y,w,c)=>{for(let i=0;i<w;i++){const u=i/(w-1)*2-1;R(x+i,y+rd((1-u*u)*w*.28),1,2,c)}}; // párpado cerrado
const ojo=(x,y,w,c='#ffd84a')=>{EB(x-1,y-1,w+2,w+2,'#3a3a4c');EB(x,y,w,w,c);EB(x+w*.28,y+w*.25,w*.5,w*.6,'#2b2440');P(x+rd(w*.35),y+rd(w*.3),'#ffffff')};
const oreja=(x,y,l,d,c)=>{pg(sh(c,.15),x,y-l*.35,x+d*l,y-l*.55,x+d*l*.7,y+l*.1,x,y+l*.4);pg(RO,x,y-l*.12,x+d*l*.72,y-l*.38,x+d*l*.5,y,x,y+l*.2)};
// bosque
const abeto=(x,y,h,c,s=1)=>{R(x-2,y-h*.14,4,h*.14+1,sh(TR,.1));const n=max(4,rd(h/11)),H1=h*.92;for(let j=0;j<H1;j++){const k=j/H1*n,f=k-fl(k),w=(1+(fl(k)+.35+f*.95)/n*h*.21),q=hs(j,s)*2;R(x-w-q,y-h+j,w*2+q*2,1,f>.8?sh(c,.1):c);R(x-w-q,y-h+j,w*(.95-f*.3),1,lt(c,.08));if(f<.2)R(x-w*.35,y-h+j,w*1.1,1,sh(c,.12))}N(n*5,i=>{const k=1+fl(i/5),u=i%5/2-1,w=(k+.3)/n*h*.21,X=x+u*w,Y=y-h+k/n*H1-1;if(k<=n)pg(u<0?lt(c,.08):c,X-3,Y,X+3,Y,X+u*2,Y+4+abs(u)*2)})};
const abedul=(x,y,h,w,s=1)=>{for(let j=0;j<h;j++){const b=rd(sin(j*.045+s)*1.4);R(x+b,y-j-1,w,1,BL);R(x+b,y-j-1,max(1,w*.25),1,'#f8f6e8');R(x+b+w*.66,y-j-1,w*.34,1,'#b4c0c0');if(hs(j,s)>.84)R(x+b+hs(j,2)*w*.5,y-j-1,2+hs(j,3)*w*.4,1,'#5c5c68')}N(fl(h/34),i=>{const Y=y-18-i*34-hs(i,s)*9;EB(x+w*.25,Y,w*.5+1,4,'#4c4c5c')});pg(BL,x-3,y,x,y-7,x+w,y-7,x+w+3,y)};
const copa=(x,y,w,h,c,s=1)=>N(rd(w*h/13),i=>{const a=hs(i,s)*6.3,q=rz(hs(i,s+1)),X=x+w/2+cos(a)*w/2*q,Y=y+h/2+sin(a)*h/2*q,v=(Y-y)/h+(hs(i,9)-.5)*.5;R(X-2,Y-1,4,3,v<.3?lt(c,.28):v<.62?c:sh(c,.22));P(X-3,Y,v<.5?lt(c,.12):sh(c,.1))});
const helecho=(x,y,r,c=V2)=>F([.4,.85,1.25,PI-1.3,PI-.9,PI-.4],(a,i)=>{const l=r*(i%3===1?1:.8);N(l,k=>{const X=x+cos(a)*k,Y=y-sin(a)*k*1.1+k*k*.4/r,q=(1-k/l)*r*.2+1;P(X,Y,sh(c));if(k%3<2){R(X,Y-q,1,q,lt(c,.16));R(X,Y+1,1,q*.8,c)}})});
const pasto=(x,y,w,s=1)=>N(w/2,i=>R(x+i*2+hs(i,s),y-1-hs(i,s+3)*5,1,6,i%3?V3:MU));
const arand=(x,y,s=1)=>{copa(x-10,y-13,21,14,V2,s);N(7,i=>{const X=x-8+hs(i,s)*16,Y=y-11+hs(i,s+2)*9;R(X,Y,2,2,'#5a6ac0');P(X,Y,'#a8b4e8')})};
const flor2=(x,y,c=RS)=>{R(x,y,1,4,V2);EB(x-2,y-3,5,4,c);P(x,y-2,AM)};
const waf=(x,y)=>{EB(x,y,12,11,'#e0a850');for(const a of [3,7])for(const b of [2,6])R(x+a,y+b,2,2,'#b07434')};
const tabla=(x,y,w,h)=>{R(x+1,y+1,w,h+1,T2);R(x,y,w,h,TB);R(x,y,w,1,ZZ)};
const farol=(x,y)=>{EB(x-10,y-7,21,21,'#ffc87026');EB(x-6,y-3,13,13,'#ffc87038');R(x-2,y-2,5,1,TR);R(x-3,y-1,7,8,'#8a5c48');R(x-2,y,5,6,'#ffe49c');R(x,y+1,1,4,'#fffbe8');R(x-2,y+7,5,1,TR)};
const seta=(x,y,h,w,a,c=HO,s=1)=>{ // hongo de lunares: pie, laminillas y sombrero de alto a
const p=max(3,w*.2);for(let j=0;j<h;j++){const q=p*(1+.35*(1-j/h)**3+.1*sin(j*.2));R(x-q,y-j-1,q*2,1,'#e8dcc4');R(x-q,y-j-1,q*.6,1,'#f8f0dc');R(x+q*.45,y-j-1,q*.55,1,'#b8aca8')}
EB(x-w*.46,y-h-a*.2,w*.92,a*.42,(i,j)=>(i+j)%4<1?'#b89c94':'#e0c8b0');if(w>24){R(x-p-3,y-h+a*.26,p*2+6,2,'#f8f0dc');N(p+3,i=>R(x-p-3+i*2,y-h+a*.26+2,1,2+i%2,'#d8ccb8'))}
const pt=[[-.55,.42,.13],[-.12,.2,.16],[.38,.34,.14],[.72,.66,.1],[-.82,.75,.08],[.02,.68,.15],[-.36,.8,.09],[.38,.8,.08]];
for(let i=0;i<w;i++){const u=(i+.5)/w*2-1,r=rz(max(0,1-u*u)),t0=-a*r,b=a*.2*r*.6;for(let j=rd(t0);j<=b;j++){const v=(j+a)/a,l=-u*.4-(v-.55)*.95+(hs(i>>1,j>>1)-.5)*.1;let k=l>.5?lt(c,.24):l>.2?lt(c,.1):l>-.25?c:l>-.5?sh(c,.2):sh(c,.34);for(const [q,n,z] of pt)if(((u-q)/z)**2+((v-n)/(z*w/a*.42))**2<1)k=l>0?ZZ:'#dccfc8';P(x-w/2+i,y-h+j,k)}}};
// bichos y gente chica
const zorro=n=>pose('zorro'+n,36,34,()=>{const c='#d8804c';bola(22,14,14,18,c,2);EB(28,12,8,8,ZZ);bola(11,14,14,19,c);R(12,30,4,3,'#5a4450');R(19,30,4,3,'#5a4450');pg(c,4,10,5,0,11,6);pg(c,14,6,20,0,20,11);pg('#5a4450',5,3,5,0,8,3);pg('#5a4450',17,3,20,0,20,4);EB(3,4,18,13,c);pg(ZZ,3,11,12,18,20,11,16,13,8,13);R(7,10,3,1,INK);R(15,10,3,1,INK);R(10,15,3,2,INK);tl(sh(c,.12),3,12,20,5,23+n*2)});
const pajaro=(x,y,c,a)=>{EB(x-4,y-7,9,7,c);EB(x-3,y-4,6,4,lt(c,.4));P(x-2,y-5,INK);pg(AM,x-4,y-5,x-8,y-4-a,x-4,y-3);if(a)pg('#c86858',x-4,y-4,x-7,y-3,x-4,y-2)};
const liebre=(x,y,c='#b8a498')=>{for(const a of [-4,2]){R(x+a,y-32,3,13,c);R(x+a+1,y-31,1,10,RO)}EB(x-6,y-14,13,14,c);EB(x-6,y-23,13,12,lt(c,.1));R(x-4,y-17,2,2,INK);R(x+3,y-17,2,2,INK);P(x,y-15,'#c86878');EB(x-3,y-10,7,9,ZZ);R(x-6,y-2,5,2,c);R(x+2,y-2,5,2,c)};
// nisse: gorro rojo, barba y buzo de lana
const nisse=(x,y,o={})=>{const c=o.c||'#7a8a9c',f=o.f||0;R(x-4,y-5,3,4,sh(c,.4));R(x+2,y-5,3,4,sh(c,.4));R(x-5,y-2,4,2,M2);R(x+2,y-2,4,2,M2);pg(c,x-4,y-13,x+5,y-13,x+7,y-4,x-6,y-4);N(5,i=>P(x-4+i*2,y-10+i%2,ZZ));EB(x-5,y-19,11,9,'#f0c4a4');if(o.m){R(x-6,y-16,2,7,AM);R(x+5,y-16,2,7,AM)}else pg('#f4f0e4',x-5,y-14,x+6,y-14,x+3,y-7,x,y-5,x-2,y-7);EB(x-1,y-15,4,3,RO);P(x-3,y-16,INK);P(x+3,y-16,INK);pg('#c8483c',x-7,y-17,x+7,y-17,x+2+f,y-29,x-1+f,y-29);R(x-6,y-18,13,2,RJ);EB(x-1+f,y-31,4,4,ZZ)};
// suelo del bosque: musgo, tierra con raíces, piedras y cuevitas
const TI=['#6e5a5c','#5f4f58','#54485a','#665458'];
const suelo=(e,w,h)=>{for(let x=0;x<w;x++)for(let y=4;y<h;y++){const v=y+6+4*sin(x*.04+e.s)+2*sin(x*.12),k=fl(v/21)%4,q=hs(x>>1,y+e.s);P(x,y,q>.94?lt(TI[k],.16):q<.05?sh(TI[k],.3):TI[k])}
N(w/11,i=>{const x=hs(i,e.s)*w,y=22+hs(i,e.s+1)*(h-26),r=3+hs(i,3)*7;bola(x-r,y,r*2,r*1.3,'#808894',1)});
N(w/26,i=>{const x=8+i*26+hs(i,e.s)*9;let a=x,b=6;const l=14+hs(i,5)*34;N(l,k=>{a+=sin(k*.23+i)*.9;R(a,b+k,max(1,4-k/l*4),1,k<l*.6?'#8c7468':'#7a6660');if(k%9===8)L(a,b+k,a+(i%2?7:-7),b+k+5,'#7a6660')})});
N(w,x=>{const l=5+hs(x>>1,e.s)*5+2*sin(x*.21);R(x,3,1,l,l>8?'#5c8450':MU);if(hs(x,2)>.6)P(x,3+l,'#46684c')});R(0,0,w,1,'#f0f8c0');R(0,1,w,1,P1);R(0,2,w,1,'#94b854');N(w/7,i=>P(i*7+hs(i,e.s)*5,2,'#d8ec98'));
let p=perfilE(e,0);N(w,x=>{const q=perfilE(e,x+.5);if(rd(q)!==rd(p)){const k=q>p?x:x-1;R(k,1,1,8,'#4c6448');R(k+(q>p?1:-1),1,1,6,P1)}p=q})};
const hoyo=(x,y,w,h,f)=>{EB(x-2,y-2,w+4,h+4,'#483c4c');EB(x,y,w,h,'#382e44');EB(x+2,y+h*.55,w-4,h*.4,'#5c4a50');f(x+w/2,y+h-4)};
const velo=(x,y,w,h)=>N(4,i=>R(x-8+i*3,y-h-8+i*3,w+16-i*6,h+8-i*3,'#c4dcd01c'));
const niebla=(x,y,w,s=1)=>N(4,i=>EB(x+hs(i,s)*w*.3,y+i*4,w*(.6+hs(i,s+1)*.4),7,'#c8e0d428'));
// monte de fondo: abetos con aire, del más lejano al más cercano
const monte=(e,w,n=1)=>N(3,k=>N(9-k,i=>{const x=8+(i+.5)*(w-16)/(9-k)+hs(i,k+n)*18-9;if(x>14&&x<w-14)abeto(x,-perfilE(e,x)+1,(118-k*20)*(.72+hs(i,k+n+5)*.38),ai([V3,V2,V1][k],.5-k*.17),i+k*9)}));
// obstáculos
const trolcito=(i,pe,pi,n)=>memo('trolc'+n+i,()=>S(20,15,()=>{const mo=h=>{EB(0,15-h,20,h*2,(a,b)=>b<h?(b<1?'#f4ffa8':(a*3+b)%5?'#8cd038':'#c4f060'):null)};if(!i)return mo(4);if(i===1){mo(9);for(const x of [4,11]){EB(x,8,5,5,'#ffe030');R(x+2,9,1,3,INK)}return}
pg(pi,1,5,-0,3,3,9);oreja(3,8,4,-1,pi);oreja(17,8,4,1,pi);EB(2,2,16,14,pi);N(7,k=>pg(pe,3+k*2,5,2+k*2.4,0+(k%2)*2,6+k*2,4));EB(3,1,14,5,pe);for(const x of [4,11]){EB(x,4,5,5,'#fff8d0');R(x+2,5,2,3,INK)}EB(7,7,6,5,lt(pi,.35));EB(8,12,4,3,'#7a2c3c');R(0,13,4,2,lt(pi,.2));R(16,13,4,2,lt(pi,.2))}));
const pinia=i=>memo('pinia',()=>giro(7,(u,v,r)=>u<-3&&abs(v)<2?'#5cc83c':(u+v+20)%4===0||(u-v+20)%4===0?'#7c3c1c':u>3?'#ffc060':'#e8863c'))[i];

/* ---------- PIEDRAS: cinco piedras con musgo que son cinco trols durmiendo apilados ---------- */
const E1={w:400,s:1,perfil:[[84,12,24,4],[306,14,30,4]]},p1=x=>-rd(perfilE(E1,x));
const hojita=(x,y,k,c)=>{k%2?R(x,y,2,4,c):R(x,y,4,2,c);P(x+(k%2?0:3),y+(k%2?3:1),lt(c,.3))};
// el abuelo ronca: boca en tres tamaños y bigotes de musgo que se levantan
const boca=n=>pose('boca'+n,54,26,()=>{const a=[3,8,13][n];if(n)EB(18-n,6,14+n*2,a+3,'#5a3a4c');else R(18,9,15,2,'#5a3a4c');if(n>1)EB(20,12,12,6,'#c8646c');R(21,n?6:9,4,4,ZZ);for(const d of [-1,1])N(6,i=>pg(i%2?'#e8ecdc':'#c8d4c8',25+d*(2+i*3),3,25+d*(6+i*3),4,25+d*(6+i*4),12-n*2+(i%3)-i*n*.5))});
const parp=(k,c,w,f)=>pose('parp'+k,w+4,w+4,()=>{EB(0,0,w+4,w+4,c);f&&ojo(2,2,w)});
const crias=n=>pose('crias'+n,34,24,()=>{F([[9,'#e0b44c'],[17,'#68a4b8'],[25,'#d88468']],([x,c],i)=>pajaro(x,(n+i)%2?13:16,c,(n+i)%2));EB(3,12,29,11,M2);N(12,i=>L(3+i*2.3,14+(i%3)*2,9+i*2,17+(i%4),i%2?TB:'#5c4448'));R(4,13,27,1,TB)});
const pata=n=>pose('rasca'+n,26,30,()=>{tl('#7c9474',7,22,22,12+n*2,16,8+n*3,6);bola(3+n*3,0,11,10,VT);N(3,i=>R(4+n*3+i*3,0,1,4,'#5c7458'))});
const pila=()=>pose('pila',212,146,()=>{g.translate(6,142); // y=0: el piso; el abuelo empieza en x=0
// 3: la trola verde, sentada, apoyada contra el montón
bola(122,-76,72,78,'#7c9474',1,5,3);
pg('#a84c48',132,-52,184,-52,190,-18,126,-18);N(9,i=>{R(130+i*6,-46,3,3,ZZ);P(131+i*6,-41,AM)});R(127,-24,62,3,AM);R(127,-20,62,2,ZZ);
bola(124,-108,64,62,'#5c7c4c',2,0,5);oreja(130,-74,13,-1,VT);oreja(182,-74,14,1,VT);bola(130,-96,54,46,VT,1,0,6);bola(127,-109,59,20,MU,2,9,7);N(12,i=>pg(i%2?MU:'#587c48',129+i*4.4,-95,135+i*4.4,-95,131+i*4.6+(i-6)*.5,-86+hs(i,5)*4+abs(i-6)*1.4));
dorm(137,-77,13,'#465c4c');dorm(163,-77,13,'#465c4c');EB(134,-68,10,6,'#d49c8c');EB(171,-68,10,6,'#d49c8c');bola(147,-78,20,23,'#c49c88');tl('#465c4c',2,146,-53,152,-51,160,-51,167,-54);R(162,-53,4,4,ZZ);
for(const x of [126,185]){N(5,i=>{EB(x-5+(i%2),-66+i*8,11,10,i%2?'#4c7048':'#6c9450')});R(x-4,-27,9,3,HO);pg('#6c9450',x-4,-24,x+5,-24,x+1,-16)}F([[134,-103],[144,-108],[155,-110],[166,-108],[176,-103]],([x,y],i)=>{EB(x-3,y-2,7,6,[ZZ,RS,'#a8b0e0'][i%3]);R(x,y,2,2,AM)});
// 1: el abuelo de piedra, base del montón
bola(24,-70,112,72,'#8494a0',1,9,1);
g.translate(0,-11);bola(-3,-60,72,73,GR,1,0,8);oreja(2,-30,15,-1,GR);oreja(64,-32,14,1,GR);bola(-1,-62,68,28,PG1,1,15,9);
pg('#dce4d8',9,-37,27,-35,28,-30,8,-31);pg('#dce4d8',39,-35,58,-37,60,-31,39,-30);dorm(12,-28,14,'#4c5868');dorm(42,-28,14,'#4c5868');EB(5,-19,13,7,'#c89c9c');EB(50,-19,13,7,'#c89c9c');bola(22,-34,25,25,'#bca0a0',1);R(28,-14,3,2,'#8c7078');R(38,-14,3,2,'#8c7078');
N(13,i=>pg(i%2?'#e8ecdc':'#c0ccc4',10+i*3.6,-4,16+i*3.6,-4,13+i*3.4,2+(i%3)));g.translate(0,11);bola(-6,-12,26,14,'#a4b4b8',1);N(3,i=>R(1+i*6,-8,1,8,'#6c7c8c'));
abeto(6,-60,24,V1,3);
// 2: el peludo, desparramado encima: el abuelo es su almohada
bola(66,-112,76,52,'#946c54',2,0,2);
RF(82,-116,58,46,(i,j)=>{const u=(i-29)/29,v=(j-23)/23;if(u*u*u*u+v*v*v*v>1||j>38+3*sin(i*.6))return null;const a=fl((i+j*.12)/9),b=fl((j+4*sin(i*.05))/8),c=['#c86058','#e0b05c','#5c94a0','#ecdcc0','#8c7cac','#84a45c'][(a*2+b*5+12)%6],x=(i+j*.12)%9,y=(j+4*sin(i*.05))%8;return x<1||y<1?sh(c,.25):(fl(x)===4&&fl(y)===4)?lt(c,.5):u+v>.9?sh(c,.16):c});
tl('#7c5844',10,76,-72,68,-58,62,-46);bola(56,-50,15,13,'#c49480');N(2,i=>R(61+i*4,-45,1,7,'#946858'));
oreja(48,-86,14,-1,'#c49480');bola(42,-116,54,54,'#a87c5c',2,0,4);bola(48,-99,40,34,'#d0a48c');bola(40,-119,54,20,'#8c6450',2,0,5);N(11,i=>pg(i%2?'#8c6450':'#7c5844',43+i*4,-104,49+i*4,-104,45+i*4+(i-5)*.7,-94+hs(i,3)*6-abs(i-5)*-1.2));dorm(52,-87,11,'#6c4844');dorm(72,-87,11,'#6c4844');EB(50,-80,9,5,'#e08c80');EB(76,-80,9,5,'#e08c80');bola(58,-90,18,18,'#dc8c80');tl('#6c4844',1,60,-70,66,-68,74,-68,79,-71);R(63,-72,3,4,ZZ);
copa(44,-124,20,10,MU,3);seta(78,-114,5,10,6,HA);
// 4: el bebé, arropado
bola(100,-137,31,29,'#a488ac',2,0,6);oreja(102,-122,8,-1,'#bca0bc');oreja(129,-122,8,1,'#bca0bc');bola(103,-131,25,22,'#bca0bc');dorm(107,-122,7,'#5c4468');dorm(119,-122,7,'#5c4468');bola(112,-122,9,9,'#dcacb4');EB(105,-117,5,3,'#e898a4');EB(122,-117,5,3,'#e898a4');EB(113,-113,7,5,'#5a3a4c');N(4,i=>L(114+i,-134,109+i*4,-141+(i%2)*2,'#8c6c98',2));EB(97,-109,38,7,'#ecdcc0');
// 5: panza arriba, con la nariz de torre
g.translate(27,0);bola(76,-32,66,34,'#a49c84',1,8,3);bola(58,-30,32,32,AR,1,0,4);oreja(78,-10,11,1,AR);bola(65,-54,15,33,'#c8a890',1);dorm(59,-19,7,'#5c5450');EB(60,-13,8,5,'#d49c8c');tl('#5c5450',2,58,-6,64,-4,70,-6);R(65,-8,3,3,ZZ);
bola(98,-25,22,12,AR,1);N(3,i=>R(101+i*5,-20,1,6,'#7c7464'));for(const x of [130,145]){bola(x,-24,15,25,AR,1);EB(x+4,-12,8,9,'#d0b49c');N(3,i=>EB(x+1+i*5,-27+(i%2),4,5,'#c8bca4'))}F([[92,-31],[110,-31],[122,-28]],([x,y],i)=>{R(x,y-4,1,4,V2);EB(x-2,y-7,5,4,i%2?ZZ:RS);P(x,y-6,AM)})});
Object.assign(E1,{
fondo(w){monte(E1,w,2);niebla(20,-60,300,1);niebla(200,-34,200,4);
abedul(0,0,150,11,1);copa(-20,-152,62,38,HB,2);L(10,-104,98,-112,BL,3);L(10,-102,98,-110,'#9cacac');copa(74,-124,34,18,HB,5);for(const x of [30,84])R(x,-107,1,16,'#c8b48c');
tabla(19,-92,76,30);R(19,-82,76,1,'#b08c60');R(19,-63,76,1,M2);txt('STILLE!',57,-88,RJ,2,.5);txt('TROLL SOVER',57,-72,'#4c3c48',1,.5);
g.save();g.translate(68,-113);EB(-9,-19,19,20,'#8c7468');EB(-6,-11,13,11,'#d8c4a4');N(6,i=>P(-4+i*2,-7+(i%2)*3,'#8c7468'));EB(-9,-19,10,10,'#e8dcc0');EB(1,-19,10,10,'#e8dcc0');R(-7,-14,6,2,INK);R(2,-14,6,2,INK);pg(AM,-1,-13,3,-13,1,-8);pg('#6c80b8',-8,-18,10,-18,4,-29,14,-23,13,-20,5,-24);EB(12,-23,5,5,ZZ);L(9,-6,3,-9,'#8c7468',3);g.restore();
arand(104,p1(104),3);helecho(116,-12,15);
D(pila(),106,-153);
helecho(312,p1(312),17);seta(326,p1(326),9,15,8,HR);
bola(338,-60,44,36,PG1,1,9,4);R(355,-44,1,3,'#5c6c78');liebre(388,-26);R(379,-39,7,1,ZZ);R(381,-45,3,6,ZZ);EB(377,-54,11,11,'#ffc87038');R(382,-49,1,4,'#ffd860');abedul(393,-26,124,8,3);copa(374,-168,46,34,HB,7);farol(371,-124);R(371,-131,1,5,TR);tl(TR,2,371,-132,392,-129);
pasto(12,0,70,2);pasto(124,-12,40,3);pasto(270,-12,36,4);velo(12,0,72,50)},
piso(w,h){suelo(E1,w,h);
hoyo(20,44,58,28,(x,y)=>{EB(x-14,y-9,28,10,'#8c7c94');EB(x-20,y-10,14,11,'#a090a8');EB(x-22,y-15,7,7,'#a090a8');R(x-17,y-6,3,1,INK);EB(x-8,y-6,28,8,'#c86058');N(4,i=>R(x-4+i*6,y-5,2,2,AM));txt('Z',x+2,y-17,ZZ)});
hoyo(206,52,80,34,(x,y)=>{for(const [a,c] of [[-22,VT],[0,'#c49480'],[22,'#a4b4b8']]){R(x+a-9,y-3,18,3,TB);EB(x+a-7,y-14,14,12,c);EB(x+a-3,y-9,6,6,RO);R(x+a-5,y-9,3,1,INK);R(x+a+3,y-9,3,1,INK);N(3,i=>L(x+a-2+i*2,y-13,x+a-5+i*5,y-18,MU))}});
hoyo(330,86,50,26,(x,y)=>arand(x,y,5))},
vivo(w,t){N(3,boca);N(2,i=>{zorro(i);crias(i);pata(i)});
const b=t*.5%2,n=b<1?fl(b*3):b<1.8?2:1,X=112,Y=-12;D(boca(b<1?0:n===2?2:1),X+9,Y-25);
N(6,i=>{const u=(t*.5+1+i*.03)%2,k=u<1?u:2-u,x=X+34-rd((20+i*9)*rz(k))+sin(t*3+i)*3,y=Y-14-(18+i*13)*k;hojita(rd(x),rd(y),fl(t*5+i),['#e0a848','#c4d060','#d87848'][i%3])});
D(crias(fl(t*4)%2),X+83,Y-71);D(zorro(fl(t*2)%2),X+122,Y-138);D(pata(fl(t*6)%2),X+176,Y-56);
const o=t%5;if(o<2.2){D(parp('t2','#d0a48c',9,1),X+73,Y-94)}const q=(t+1.5)%4;if(q<2.4){D(parp('p','#94a4a8',8,1),343,-46);D(parp('p','#94a4a8',8,1),360,-46);R(352,-34,8,1,'#5c6c78')}
N(3,i=>{const u=(t*.4+i/3)%1;txt('Z',X+184+u*10+sin(t*2+i)*2,Y-92-u*26,ZZ)})},
piezas:[{x:10,f:()=>S(74,53,()=>{ // mesa de luz: un tronco y el despertador de los trols
R(2,29,70,23,MR);N(8,i=>R(16+i*7,32+(i*5)%14,6,1,'#7c4830'));R(2,48,70,4,'#7c4830');EB(-1,29,20,23,'#7c4830');EB(1,31,16,19,'#ecc488');EB(4,34,10,13,'#c89058');EB(6,37,6,7,'#ecc488');R(30,33,34,14,'#c8844c');R(30,33,34,1,'#ecb47c');EB(45,37,5,5,AM);
R(28,5,38,22,'#e83c40');R(28,5,38,2,'#ff8878');EB(36,5,22,22,ZZ);R(46,9,2,8,INK);R(46,15,6,2,INK);for(const [a,c] of [[46,6],[46,24]])R(a,c,2,2,HO);EB(29,8,6,6,AM);EB(59,8,6,6,AM);R(29,20,5,2,ZZ);R(60,20,5,2,ZZ);
R(0,26,74,4,'#8a5a34');R(0,26,74,1,CREAM);R(26,2,42,4,'#8a2c34');R(26,2,42,1,CREAM)}),pl:[[0,74,27],[26,68,51]]}],
obst:[
{b:'pp',n:3,per:2.6,duty:.4,hbA:[16,13],hbI:[0,0],x:150,f:i=>trolcito(i,'#ff7a2c','#5cc890',1)},
{b:'rl',n:8,v:34,fps:10,x:228,f:pinia},
{b:'hg',n:2,fps:8,y:[7,7],hb:[16,12],x:290,f:i=>memo('rama'+i,()=>S(24,44,()=>{ // una urraca se lleva una rama con musgo
pg('#2c5cc0',14,9,24,14,22,17,12,13);EB(5,5,13,10,'#28283c');EB(6,9,9,6,ZZ);EB(1,2,9,8,'#28283c');P(3,5,ZZ);R(0,6,1,2,AM);i?pg('#4878e0',8,8,17,8,14,0,10,0):pg('#4878e0',8,8,17,8,18,16,12,17);R(12,14,1,12,TB);
R(1,26,22,5,MR);R(1,26,22,1,'#e0a868');R(20,24,4,4,MR);N(10,k=>{const l=5+(k*7)%8;R(2+k*2,30,2,l,k%2?'#8cd038':'#5cac34');P(2+k*2,29+l,'#d8f47c')})}))}]});
BER.esc.piedras=E1;

/* ---------- PUENTE: el trol cobra peaje y las tres cabritas hacen fila. BOMPENGER: 1 VAFFEL ---------- */
const E2={w:400,s:4,perfil:[[18,8,16,4],[366,8,16,4]],tablas:[[126,26],[212,26],[300,26]]},p2=x=>-rd(perfilE(E2,x)),Q=-8; // Q: altura del puente
const orilla=(x,s)=>9+5*sin(x*.05+s)+3*sin(x*.17+s);
// el arroyo en corte, en coordenadas fijas: lo comparten el fondo y el piso
const arroyo=(w,b)=>{for(let y=-26;y<b;y++)for(let x=0;x<w;x++){const v=sin(x*.06+y*.28+sin(y*.19)*2)+sin(x*.15-y*.42)*.6,k=clamp((y+10)/110,0,1);P(x,y,v>1.2?'#d8f0e4':v>.8?'#94ccc4':mix(v>-.4?'#5ca4a4':'#4c9098','#2e5c74',k))}
N(w,x=>R(x,-27-orilla(x,1)*.6,1,orilla(x,1)*.6+3,ai(hs(x,1)>.5?MU:V2,.25)));N(15,i=>{const x=30+hs(i,31)*330,y=-18+hs(i,32)*90,r=5+hs(i,33)*9;EB(x-r-2,y+r*.5,r*2+4,5,'#c8e8e0');bola(x-r,y-r*.5,r*2,r*1.3,PG1,1,i%2?3:0,i)});
N(w,x=>{const a=92+4*sin(x*.05)+2*sin(x*.19);for(let y=rd(a);y<b;y++)P(x,y,hs(x>>2,y>>1)>.6?'#6c7c84':hs(x>>1,y>>1)>.5?'#5c6474':'#50586c')});N(24,i=>bola(i*17-4,90+hs(i,4)*12,13,8,i%3?'#8494a0':'#a49c84',1,0,i))};
const cabra=(x,y,k,o)=>{const z=l=>l.map((v,i)=>i%2?y+v*k:x+v*k),b=(a,c,w,h,...q)=>bola(x+a*k,y+c*k,w*k,h*k,...q),c=o.c,s=sh(c,.2),G=k>1.6?2:0;
for(const [a,q] of [[-9,s],[5,s],[-6,c],[8,c]]){R(x+a*k,y-12*k,3*k,11*k,q);R(x+a*k,y-2.4*k,3.4*k,2.4*k,'#4c4450')}
pg(c,...z([-13,-21,-18,-26,-13,-26]));b(-14,-25,27,16,c,G,0,2);
if(o.su)EB(x-13*k,y-25*k,25*k,16*k,(i,j)=>{const u=fl(i/k/.8)%6,v=fl(j/k/.8);return v===3||v===12?ZZ:v>4&&v<11?(abs(u-2.5)+abs(v-7.5)<3?ZZ:sh(o.su,.1)):v>17?ZZ:i/k+j/k*.6>27?sh(o.su,.25):o.su});
pg(c,...z([5,-22,8,-34,17,-34,14,-16]));for(const d of [0,3])tl(d?'#d8c8a4':'#b8a488',max(1,rd(2.2*k)),...z([11+d,-37,9+d,-42,4+d,-45,0+d,-44]));
pg(s,...z([9,-34,3,-32,4,-29,10,-31]));b(8,-39,14,12,c,0);b(14,-35,11,8,lt(c,.25),0);P(x+23*k,y-33*k,'#8c5c64');R(x+14*k,y-36*k,max(2,1.6*k),max(2,2*k),INK);if(k>1.6)P(x+14*k+1,y-36*k,ZZ);R(x+18*k,y-29.4*k,5*k,1,'#8c5c64');pg(ZZ,...z([14,-28,19,-28,16,-21]));
R(x+8*k,y-25*k,9*k,max(1,1.6*k),HO);bola(x+11*k,y-24*k,5*k,5.5*k,AM);if(o.f)o.f(x,y)};
const TC='#9cb070',TP='#c07444';
// el cobrador: cabeza y torso; las piernas se ven abajo, metidas en el agua
const cobra=()=>pose('cobra',150,150,()=>{g.translate(75,140);bola(-50,-66,100,84,TP,2,0,3);bola(-32,-54,64,62,lt(TP,.25),2,0,6);
pg('#3c5c90',-44,-46,-20,-60,-13,8,-46,8);pg('#345080',44,-46,20,-60,13,8,46,8);for(let y=-40;y<4;y+=11){EB(-22,y,5,5,AM);EB(17,y,5,5,AM)}
bola(-42,-116,84,70,PE,2,0,4);oreja(-33,-78,20,-1,TC);oreja(33,-78,20,1,TC);bola(-34,-108,68,56,TC,1,0,2);
N(13,i=>pg(i%2?'#d88c54':PE,-34+i*5,-62,-26+i*5,-62,-32+i*5.4,-42+abs(i-6)*-1.5+(i%3)*3));
for(const x of [-25,7]){EB(x,-90,18,18,'#7c9058');EB(x+1,-89,16,16,'#fff8e0')}pg(PE,-28,-92,-8,-96,-7,-91,-26,-87);pg(PE,28,-92,8,-96,7,-91,26,-87);
EB(-31,-72,13,8,'#d89478');EB(18,-72,13,8,'#d89478');bola(-14,-84,28,30,'#c8a878',1);R(-8,-60,4,2,'#94744c');R(5,-60,4,2,'#94744c');P(-5,-75,'#94744c');bola(6,-74,5,5,'#b88c60');tl('#4c5438',2,-19,-56,-12,-51,0,-49,12,-51,19,-56);R(-11,-51,5,6,ZZ);R(8,-51,4,5,ZZ);
bola(-33,-128,66,28,'#3c5c90');R(-32,-110,64,9,'#2c4470');R(-32,-110,64,1,AM);R(-32,-103,64,1,AM);pg('#28304c',-30,-101,30,-101,22,-95,-22,-95);R(-26,-100,30,1,'#6c7898');bola(-8,-121,17,14,AM);txt('KR',1,-117,'#6c4430',1,.5);abeto(18,-120,18,V2,2);seta(-20,-124,5,11,6)});
const ojos2=n=>pose('ojos2'+n,46,20,()=>{for(const x of [0,32])if(n<2){EB(x+1+(n?0:-1),6,9,11,'#6c4430');EB(x+3+(n?0:-1),8,5,7,INK);R(x+2+(n?1:-1),8,2,2,'#ffffff')}else{EB(x-3,0,18,18,'#8ca060');dorm(x-1,8,14,'#4c5438')}});
// manos: pide y sella
const pide=n=>pose('pide'+n,64,66,()=>{g.translate(4,20+n);tl(PE,13,54,12,42,28,28,26);tl(TP,10,54,11,42,26,28,24);bola(-2,19,34,14,TC,1);N(4,i=>EB(-3+i*7,16+(i%2),8,9,lt(TC,.12)));cabra(9,19,.72,{c:'#c4c8d8'});waf(25,-11)});
const sella=n=>pose('sella'+n,50,54,()=>{L(20,0,10,36,'#6c4430',2);R(4,36,28,13,ZZ);N(3,i=>R(4,39+i*3,28,1,'#d8b0a0'));R(4,36,5,13,HO);const y=n?20:8;tl(TP,11,38,4,42,24,24,y+4);bola(14,y,17,13,TC,1);R(17,y+11,8,4,'#7c4830');R(16,y+14,10,2,HO)});
const rueda=n=>pose('rueda'+n,56,56,()=>{const X=28;for(let i=0;i<8;i++){const a=(i+n/4)*PI/4,c=cos(a),s=sin(a);L(X,X,X+c*22,X+s*22,i%2?MA:'#946c50',2);pg('#c89c70',X+c*18-s*5,X+s*18+c*5,X+c*26-s*5,X+s*26+c*5,X+c*26+s*3,X+s*26-c*3,X+c*18+s*3,X+s*18-c*3)}for(let i=0;i<80;i++){const a=i*PI/40;R(X+cos(a)*22-1,X+sin(a)*22-1,3,2,M2);P(X+cos(a)*17,X+sin(a)*17,MA)}EB(X-4,X-4,9,9,M2);EB(X-2,X-2,5,5,AM)});
const salto=n=>pose('salto'+n,40,84,()=>{const h=[18,2,22][n],X=[8,18,28][n],a=[-1.1,0,1.1][n],c=cos(a),s=sin(a),p=(u,v)=>[X+u*c-v*s,h+8+u*s+v*c];PG([p(-10,0),p(-15,-5),p(-14,5)],'#d08078');for(let u=-10;u<11;u++){const q=5*rz(1-(u/11)**2);for(let v=-q;v<=q;v+=.5){const [x,y]=p(u,v);P(rd(x),rd(y),v<-1?'#7c94a8':v<1.5?'#e09888':'#f0d8cc')}}const [x,y]=p(7,-1);R(x,y,2,2,INK)});
const cae=n=>pose('cae'+n,48,96,()=>{for(let y=0;y<96;y++)for(let x=0;x<48;x++){const a=5*sin(y*.09)+3*sin(y*.23);if(x<8+a*.6-y*.05||x>38+a*.4+y*.06)continue;const q=(y-n*4-hs(x>>1,5)*16+64)%16;P(x,y,q<4?'#f4fcf0':q<9?'#bce0dc':'#8cc4c8')}N(7,i=>EB(i*6,87+(i+n)%2*2,12,9,EA))});
const troncos=()=>S(74,53,()=>{ // leña apilada con una marmota adentro
const tr=(x,y,r,i)=>{EB(x,y,r,r,'#8a5230');EB(x+1,y+1,r-2,r-2,'#f0c484');EB(x+3,y+3,r-6,r-6,'#d09458');EB(x+5,y+5,r-10,r-10,'#f0c484')};
R(0,29,74,24,'#4c3040');N(5,i=>tr(i*15-1,41,13,i));N(5,i=>tr(i*14+3,30,14,i));R(30,5,42,22,'#4c3040');N(3,i=>tr(30+i*14,14,14,i));N(3,i=>tr(33+i*13,4,12,i));EB(26,36,21,17,'#4c3040');EB(29,38,15,16,'#c8885c');R(32,44,2,3,INK);R(39,44,2,3,INK);EB(34,47,6,4,'#ffe4c0');R(35,49,3,3,ZZ);
R(0,26,74,4,MR);R(0,26,74,1,CREAM);R(28,2,46,4,MR);R(28,2,46,1,CREAM)});
Object.assign(E2,{
fondo(w){monte(E2,w,7);niebla(120,-74,240,3);arroyo(w,20);
for(let x=22;x<128;x++){const a=-124+abs(x-74)*(x<74?.5:.95)+7*sin(x*.13)+4*sin(x*.31);if(x<58||x>92)for(let y=rd(a);y<-20;y++){const r=hs(fl((x+y*.25)/6),5),q=hs(x>>1,y>>1);P(x,y,y<a+5+r*6?(q>.5?MC:MU):q>.75?'#94a4a4':r>.6?'#7c9094':r<.3?'#546c78':'#687e88')}}R(54,-116,44,20,'#546c78');N(44,i=>R(54+i,-121-3*sin(i*.2),1,7,hs(i,1)>.5?MC:MU));
D(cae(0),51,-116);helecho(34,-52,14);helecho(108,-54,13,V3);seta(116,-70,7,12,7,HR);
for(const [x,q] of [[4,0],[380,0]]){bola(x-10,-18,36,22,PG1,1,8,x)}abedul(0,0,150,11,6);copa(-20,-156,60,40,HB,12);
// molino con techo de pasto, sobre la orilla de enfrente
R(350,-84,46,72,M2);N(9,i=>{R(350,-84+i*8,46,7,i%2?'#94705c':'#8c6854');R(350,-84+i*8,46,1,'#b08c70')});R(364,-72,14,15,M2);R(366,-70,10,11,VE);R(370,-70,1,11,M2);R(366,-65,10,1,M2);pg('#6c4c44',344,-82,373,-106,402,-82);pg(MU,340,-84,373,-112,404,-86,404,-80,373,-105,342,-79);N(31,i=>R(342+i*2,-88-(i<16?i*1.6:(31-i)*1.6)-hs(i,2)*4,1,6,i%2?MC:MU));flor2(360,-104);flor2(386,-103);
abedul(392,p2(392),140,8,3);copa(376,-164,46,36,HB,7);
R(212,-104,3,96,TR);tabla(167,-117,82,28);txt('BOMPENGER',208,-111,RJ,1,.5);R(174,-103,68,1,'#b08c60');txt('1 VAFFEL',200,-99,'#4c3c48',1,.5);waf(225,-103);farol(158,-108);L(158,-111,168,-115,TR);
D(cobra(),303-75,Q-140);
// larguero de atrás: ahí se apoyan las cabras
R(34,Q-4,332,9,M2);R(34,Q-4,332,2,'#b8906c');N(24,i=>R(38+i*14,Q-1+(i%2)*3,8,1,'#5c4448'));
cabra(156,Q-3,1.75,{c:'#c0a48c',su:'#4c6c98'});cabra(207,Q-3,1.05,{c:'#ece4d4',su:'#b04c4c'});
velo(46,Q,72,48)},
piso(w,h){const cv=draw(w,h+20,()=>{g.translate(0,10);arroyo(w,h+10);
// piernas del trol, peces y un michi buzo que espía
for(const x of [272,308]){bola(x,-20,28,74,TP,2,0,x);bola(x-6,40,38,18,TC,1);N(4,i=>EB(x-5+i*8,47,8,9,lt(TC,.2)));N(6,i=>R(x-6+i*7,8+i%2,6,1,'#d8f0e4'))}
for(const [x,y,c] of [[60,40,'#d89888'],[96,62,'#94b0b8'],[164,34,'#d89888'],[206,70,'#c8b070'],[362,44,'#94b0b8']]){EB(x-8,y-3,16,8,c);EB(x-7,y,13,4,lt(c,.4));pg(c,x+6,y,x+13,y-4,x+13,y+5);R(x-5,y-1,1,2,INK);}
EB(140,72,17,20,NJ);pg(NJ,141,78,141,68,147,74);pg(NJ,156,78,156,68,150,74);R(141,78,15,6,'#d8f0f4');R(141,78,15,1,INK);R(144,80,2,3,INK);R(151,80,2,3,INK);L(158,86,158,62,HO,2);R(138,88,22,4,NJ);
N(12,i=>{const x=26+i*32+hs(i,8)*12;N(3,k=>L(x+k*3,96,x+k*4-3+(i%3)*2,74+hs(i,k)*10,k%2?V3:V2))})});for(let x=0;x<w;x++)g.drawImage(cv,x,10+p2(x+.5),1,h,x,0,1,h);
for(const [a,b] of [[0,40],[362,400]]){for(let x=a;x<b;x++)for(let y=0;y<h;y++){const d=a?x-a:b-1-x,q=3*sin(y*.16+a)+2*sin(y*.37)+y*.04;if(d<q)continue;const r=hs(fl((x+(fl(y/9)%2)*6)/12),fl(y/9)+a),m=y%9===8||(x+(fl(y/9)%2)*6)%12===0;P(x,y,m?'#4c5868':r>.6?PG1:r<.3?'#6c7c88':'#7c8c94')}N(b-a,i=>{const x=a+i;R(x,0,1,1,'#f0f8c0');R(x,1,1,1,P1);R(x,2,1,1,'#94b854');R(x,3,1,3+hs(x,1)*6,MU)});helecho(a+20,60,14)}
// el puente: troncos atravesados sobre dos vigas
for(let x=34;x<366;x++){const i=fl((x-34)/9),k=(x-34)%9,q=E2.tablas.some(([a,n])=>x>=a&&x<a+n);if(q)continue;R(x,0,1,1,k===8?TB:ZZ);R(x,1,1,2,k===8?M2:i%3?'#e0b888':'#f0d0a0');R(x,3,1,6,k===8?'#4c3848':k<3?'#c0906c':MA);if(k===4)R(x,5,2,2,'#e8c494');R(x,9,1,5,M2);P(x,9,'#4c3848');if(i%4===1&&k<6)R(x,3,1,3+hs(x,2)*5,MU)}for(const x of [50,196,284,350]){R(x,9,7,h,'#6c5450');R(x,9,2,h,'#94705c');N(9,j=>R(x+3,16+j*13,2,5,'#4c3c48'));R(x-2,26+(x%5),11,2,'#d8f0e4')}},
vivo(w,t){N(4,i=>{cae(i);rueda(i%3)});N(3,i=>{ojos2(i);salto(i)});N(2,i=>{pide(i);sella(i)});
g.drawImage(cae(fl(t*9)%4),0,0,48,54,51,-116,48,54);D(rueda(fl(t*7)%3),340,-50);const k=t%4;D(ojos2(k>3.75?2:k>2?1:0),303-22,Q-89);D(pide(fl(t*2)%2),225,Q-56);D(sella(t%1.6<.3?1:0),301,Q-54);
// salmones
F([[128,.3,-8],[176,0,70],[104,.8,70]],([x,o,Y])=>{const u=(t*.7+o)%1.6;if(u<1){const n=u<.36?0:u<.64?1:2,y=Y-24*(Y<0)-rd(sin(u*PI)*48);g.drawImage(salto(n),0,0,40,26,x-22+rd(u*8),y,40,26)}else if(u<1.3){const y=Y-(Y<0?5:12);R(x-6,y,14,1,EA);R(x-3,y-3,2,2,EA);R(x+4,y-4,2,2,EA)}})},
piezas:[{x:44,f:troncos,pl:[[0,74,27],[28,74,51]]}],
obst:[
{b:'st',x:170,hb:[17,11],f:()=>memo('tronco',()=>S(20,13,()=>{R(3,2,16,11,'#e07838');R(3,2,16,2,'#ffb070');R(6,7,8,1,'#a04820');R(10,10,7,1,'#a04820');EB(0,1,9,12,'#a04820');EB(1,2,7,10,'#ffe0a0');EB(3,5,3,4,NJ);EB(9,-2,10,6,'#8cd038');EB(16,4,4,6,'#a04820')}))},
{b:'fl',n:2,v:48,fps:6,y:[8,8],x:262,f:i=>memo('buho'+i,()=>S(26,18,()=>{const c='#b06cd8',d='#7c40a8';EB(7,5,16,11,c);pg(d,20,8,26,6,26,13,20,13);i?pg(d,10,8,21,8,20,18,13,17):pg(d,10,9,21,9,22,0,14,1);EB(0,2,14,13,c);pg(d,1,5,1,0,6,3);pg(d,13,5,13,0,8,3);EB(0,4,8,8,'#fff4d8');EB(6,4,8,8,'#fff4d8');EB(2,5,4,5,'#ffb820');EB(8,5,4,5,'#ffb820');R(3,6,2,3,INK);R(9,6,2,3,INK);pg('#ff8820',5,9,9,9,7,13)}))},
{b:'rl',n:8,v:34,fps:10,x:345,f:pinia}]});
BER.esc.puente=E2;

/* ---------- HONGOS: la ardilla del farol y la fiesta de los nisser alrededor de la casa hongo ---------- */
const E3={w:400,s:8,perfil:[[118,28,46,4],[280,27,46,4]]},p3=x=>-rd(perfilE(E3,x));
const ardi=(x,y,n=0,d=1)=>{const c='#c87850';tl(sh(c,.1),6,x-d*6,y-4,x-d*11,y-10,x-d*9,y-17+n);EB(x-5,y-13,11,13,c);EB(x-3+d,y-9,6,8,ZZ);EB(x-5+d,y-21,11,10,c);R(x-4+d,y-24,2,4,c);R(x+3+d,y-24,2,4,c);R(x-2+d*2,y-17,2,2,INK);R(x+2+d*2,y-17,2,2,INK);P(x+1+d*2,y-14,'#6c4044')};
const gigante=()=>pose('gigante',122,142,()=>{g.translate(8,138);const c='#d07c4c',o='#b8643c';
// cola: un signo de pregunta peludo
for(const [x,y,w] of [[34,-34,40],[20,-44,42],[8,-58,44],[2,-74,46],[2,-90,46],[8,-104,44],[20,-114,38]])bola(x-6,y-6,w,w-4,o,2,0,w);for(const [x,y,w] of [[22,-40,24],[13,-54,26],[9,-70,28],[10,-86,28],[18,-98,24]])bola(x,y,w,w-4,'#e0986c',2,0,w);EB(27,-99,14,13,'#ecb488');
bola(46,-66,56,66,c,2,0,3);bola(56,-52,38,48,ZZ,2,0,4);for(const x of [42,80]){bola(x,-12,28,13,o,2);N(3,i=>R(x+8+i*6,-5,1,5,'#7c4438'))}
for(const [x,d] of [[52,-1],[90,1]]){pg(c,x-7,-98,x+d*4,-128,x+9,-98);pg('#8c4c3c',x-3,-104,x+d*3,-122,x+5,-104);N(3,i=>L(x+d*4,-124,x+d*(1+i*3),-133+i,'#8c4c3c'))}
bola(40,-108,64,50,c,2,0,6);bola(56,-84,34,26,ZZ);for(const x of [46,80]){EB(x,-96,17,19,'#fff8e8');EB(x+3,-93,12,15,'#3c2c40');EB(x+4,-91,5,5,'#ffffff');EB(x+10,-83,3,3,LU)}EB(43,-77,12,7,'#ec9c88');EB(91,-77,11,7,'#ec9c88');EB(68,-83,9,6,'#7c4048');R(72,-77,1,4,'#7c4048');tl('#7c4048',1,65,-74,69,-72,72,-74,76,-72,80,-74);R(70,-72,5,6,ZZ);R(72,-72,1,6,'#d8c8b8');
EB(48,-58,50,50,'#ffc87034');EB(55,-52,36,40,'#ffd88840');R(63,-50,20,3,M2);R(61,-47,24,28,M2);R(64,-45,18,23,'#ffd070');R(68,-42,10,18,'#fff0b0');R(72,-45,2,23,M2);R(59,-19,28,4,M2);EB(70,-37,6,9,'#fffdf0');tl(o,9,50,-50,48,-36,58,-30);tl(o,9,97,-50,99,-36,87,-30);EB(54,-36,12,12,c);EB(81,-36,12,12,c)});
const parpA=()=>pose('parpA',52,20,()=>{for(const x of [0,34]){EB(x,0,18,20,'#d07c4c');dorm(x+2,9,13,'#6c3c38')}});
// violín Hardanger
const musico=(n,k)=>pose('mus'+k+n,34,38,()=>{g.translate(15,36);nisse(0,0,{c:['#4c7c94','#8c6c9c','#5c8458'][k],f:n?2:-1,m:k===1});const v='#c07038';EB(-15,-15,9,7,v);EB(-10,-14,7,6,v);R(-13,-12,8,1,ZZ);R(-17,-13,3,2,INK);P(-11,-13,INK);L(-6,-11,-3,-13,v,2);L(5,-11,-1,-7+n,sh('#8c6c9c'),3);L(-15,-18+n*4,1,-6-n*2,'#f8ecd0');EB(-2,-8+n,4,4,'#f0c4a4')});
const baile=n=>pose('baile'+n,50,38,()=>{const y=n%2*2;g.translate(25,36);nisse(-9,-y,{c:'#b85c58',m:1,f:n?3:-3});nisse(10,y-2,{c:'#5c7ca0',f:n?3:-3});L(-4,-10-y,5,-12+y,'#f0c4a4',2);L(-14,-10,-19,-19+n*4,'#b85c58',2);L(15,-11,20,-20+(1-n)*4,'#5c7ca0',2)});
const colgada=n=>pose('colg'+n,28,46,()=>{L(14+n,0,14,12,'#e8dcc0');g.save();g.translate(0,30);ardi(13,0,n);g.restore();farol(17-n,31)});
const trampo=(w,h,k)=>S(w,h,()=>{const X=w/2;for(let j=13;j<h;j++){const q=7+(j>h-6?j-h+6:0);R(X-q,j,q*2,1,'#fff0d0');R(X+q-4,j,4,1,'#d8b898')}EB(4,10,w-8,8,'#e8b090');N(9,i=>R(8+i*(w-16)/8,12,1,5,'#b87868'));
for(let i=0;i<w;i++){const u=abs((i+.5)/w*2-1),a=rd(13*(1-(1-u**6)**.4)),b=15-rd(u*u*3);for(let j=a;j<b;j++)P(i,j,j<a+1?CREAM:j<4?'#ff7a60':j>11?'#c02838':'#f03c38')}F([[7,5,7,5],[19,3,9,6],[33,6,8,5],[w-10,4,6,5]],l=>EB(...l,'#ffffff'));R(X-5,18,2,3,INK);R(X+3,18,2,3,INK);k?EB(X-2,21,4,3,'#a83c48'):R(X-2,22,4,1,'#a83c48')});
Object.assign(E3,{
fondo(w){monte(E3,w,13);niebla(110,-110,250,2);F([[150,56,46,20],[180,86,62,28],[318,70,60,26],[352,104,76,34],[24,96,60,28]],([x,h,q,a],i)=>seta(x,p3(x),h,q,a,ai(['#c86c60','#c8906c','#a878a0'][i%3],.55),i));
abedul(0,0,150,11,4);copa(-20,-158,60,40,HB,21);D(gigante(),14,-138);ardi(86,-105,0,-1);
// la casa hongo: puerta, ventanas, chimenea y balcón
const X=232,Y=-28;EB(X-60,Y-56,120,60,'#ffc87018');seta(X,Y,66,122,56,HO,1);for(let j=0;j<64;j++){const q=26+(j>50?(j-50)*.7:0)-3*sin(j*.05);RF(X-q,Y-64+j,q*2,1,i=>i<q*.5?'#f8f0dc':i<q*1.4?'#ecdfc8':'#ccbcb0')}EB(X-34,Y-68,68,12,'#d0b0a0');N(16,i=>R(X-32+i*4,Y-66,1,7,'#b89890'));
EB(X-10,Y-32,20,22,M2);R(X-10,Y-22,20,22,M2);EB(X-8,Y-30,16,18,'#4c8078');R(X-8,Y-21,16,21,'#4c8078');R(X,Y-29,1,29,'#38645f');EB(X-4,Y-25,8,8,'#ffe098');P(X+5,Y-11,AM);for(const x of [X-21,X+13]){EB(x-1,Y-41,11,12,M2);EB(x,Y-40,9,10,VE);R(x+4,Y-40,1,10,M2);R(x-2,Y-30,13,3,V2);N(4,i=>R(x-1+i*3,Y-32,2,2,i%2?HO:ZZ))}
R(X+22,Y-118,11,22,'#8c7c80');N(4,i=>R(X+22+(i%2)*3,Y-114+i*5,6,1,'#6c5c68'));R(X+20,Y-120,15,3,'#a89c9c');EB(X-18,Y-104,20,19,M2);EB(X-16,Y-102,16,15,VE);R(X-9,Y-102,2,15,M2);
seta(X+36,Y,13,20,10,HA);seta(X-37,Y,10,15,8,HR);arand(X+52,p3(X+52),4);
seta(306,p3(306),26,34,12,HA);seta(340,-55,14,32,12,HR);seta(370,-55,30,32,13,'#a878a0');abedul(391,-55,96,9,5);copa(370,-172,54,36,HB,30);
tl('#d8c8a8',1,X+54,-108,310,-101,350,-110,392,-124);for(const [x,y] of [[300,-103],[330,-106],[360,-113]])farol(x,y+3);
helecho(140,p3(140),16);helecho(20,0,16);pasto(12,0,60,3);pasto(168,-28,30,5);pasto(326,-55,60,7);velo(22,0,50,30);velo(178,-28,46,30)},
piso(w,h){suelo(E3,w,h);N(9,i=>{const x=24+i*44+hs(i,6)*14;N(5,k=>{const X=x-16+k*8+hs(i,k)*6,Y=20+hs(k,i)*22;L(x,11,X,Y,'#a8988c');L(X,Y,X+k*3-6,Y+8,'#8c7c78')})});
hoyo(40,46,84,36,(x,y)=>{R(x-22,y-6,44,2,TB);N(4,i=>{const a=x-18+i*12;EB(a-5,y-15,10,9,['#a89098','#c0a090'][i%2]);EB(a-6,y-18,5,5,'#a89098');EB(a+2,y-18,5,5,'#a89098');R(a-2,y-12,1,1,INK);R(a+2,y-12,1,1,INK);R(a-1,y-8,4,3,AM)});farol(x,y-28)});
hoyo(196,50,74,34,(x,y)=>{N(8,i=>EB(x-26+(i%5)*9,y-4-fl(i/5)*6,8,7,i%2?'#b88454':'#94643c'));ardi(x+22,y,0,-1)});hoyo(320,60,56,28,(x,y)=>{nisse(x-8,y+2);bola(x+4,y-14,14,14,HA);R(x+10,y-12,2,3,ZZ)})},
vivo(w,t){const b=fl(t*3)%2;N(2,i=>{baile(i);colgada(i);N(3,k=>musico(i,k))});parpA();if(t%3.4<.18)D(parpA(),68,-97);
D(colgada(fl(t*1.5)%2),180,-96);N(3,k=>D(musico(fl(t*(5+k)+k)%2,k),[291,325,355][k],[p3(306)-26-12,-55-14-12,-55-30-13][k]-36+2));D(baile(b),246,-28-37);
N(3,i=>{const u=(t*.3+i/3)%1;EB(256+u*14,-150-u*16,6+u*8,5+u*6,'#f4ecdc60');const v=(t*.5+i/3)%1,x=300+i*30+sin(t*2+i)*3,y=-112-v*18;R(x,y,2,2,'#fff0b8');R(x+1,y-5,1,5,'#fff0b8');P(x+2,y-4,'#fff0b8')});
N(9,i=>{if(sin(t*3+i*2)>-.3){const x=20+i*44+sin(t*.8+i)*9,y=p3(20+i*44)-34-(i*29)%56+sin(t*1.1+i*2)*6;R(x-1,y-1,4,4,'#f0ff9040');R(x,y,2,2,'#f4ffa0')}})},
piezas:[{x:20,f:()=>trampo(52,28,1),pl:[[2,50,27,'b']]},{x:176,f:()=>trampo(48,28,0),pl:[[2,46,27,'b']]}],
obst:[
{b:'st',x:96,f:()=>memo('honguito',()=>S(14,14,()=>{R(4,7,6,7,'#f0e8ff');EB(0,0,14,16,(i,j)=>j<8?(j<2?'#80e8ff':i>10?'#1c60c0':'#2c98f0'):null);F([[3,2],[8,1],[6,5],[11,5]],([x,y])=>R(x,y,2,2,'#fffce0'));R(5,9,1,2,INK);R(8,9,1,2,INK);P(6,12,INK);P(7,12,INK)}))},
{b:'wk',n:2,v:24,fps:6,hb:[15,11],x:142,f:i=>memo('erizo'+i,()=>S(21,14,()=>{EB(3,1,18,14,'#7c4428');N(8,k=>pg(k%2?'#c87c40':'#7c4428',4+k*2,5,7+k*2,5,6+k*2.4,-1+abs(k-4)*.8));N(12,k=>L(7+(k%4)*3,4+fl(k/4)*3,9+(k%4)*3,3+fl(k/4)*3,'#e8a860'));EB(0,5,10,8,'#ffdca8');R(0,8,2,2,INK);R(4,7,2,2,INK);R(5-i,12,3,2,'#d88c58');R(13+i,12,3,2,'#d88c58');EB(12,-1,6,5,'#f03c38');P(14,0,ZZ)}))},
{b:'pp',n:3,per:2.6,duty:.4,hbA:[16,13],hbI:[0,0],x:352,f:i=>trolcito(i,'#e84cb0','#f0c060',2)}]});
BER.esc.hongos=E3;
}
/* Bergen, parte C: cabaña, cascada, stavkirke y la luz. Usa ayudas de a.js (BER.u) */
{
const {N,par,pg,tl,hs,D,cj}=BER.u,E=EB,IN=INK,PE=perfilE,CR=CREAM,JS=JSON.stringify,GC='globalCompositeOperation',LD=[-1,1],RR=cj(R),EE=cj(E),M={},me=(k,f)=>M[k]||(M[k]=f()),F=(l,f)=>l.forEach(f),
enc=f=>{let q=g[GC];g[GC]='source-atop';f();g[GC]=q}; // tiñe solo lo ya pintado
const BO='#2f5a58',B2='#4a7a6a',NI='#a8c8c0',TR='#5a4a50',MU='#7aa04a',ML='#a4c85c',MD='#547a40',RO='#d8453a',LU='#ffc870',BL='#f6f0e0',AM='#ffd050',AZ='#3a6a9c',MA='#8a6250',M1='#b08464',M2='#5e4448',RS='#f0a090',TI='#4c4250',
k0='#d4ece030',k1='#ffffff',k2='#e87a80',k3='#a88468',k4='#c89468',k5='#e85a48',k6='#8a6858',k7='#f0a0b8',k8='#6a3c48',k9='#5a9a8c',ka='#3c5a80',kb='#d8986c',kc='#3c6e66',kd='#c0b0ac',ke='#a86030',kf='#6a2c40',kg='#f4fffc',kh='#d0a070',ki='#a87454',kj='#6c4a4c',kk='#a8542c',
q0='#98a4a0',q1='#74888c',q2='#c8ac84',q3='#dcdcd4',q4='#d8eef0',q5='#fff0b8',q6='#e08878',q7='#ffe08a',q8='#f06a5a',q9='#7cc8d8',qa='#b83840',qb='#e8a860',qc='#c8743c',qd='#b4bcb8',qe='#d0c4b4',qf='#e8a040',qg='#b0a4a8',qh='#d88a30',qi='#e8b478',qj='#6cacc0',qk='#c4e4ec',ql='#34384e',qm='#84989a',qn='#c88450',qo='#8c3440',qp='#f8dcc0',qq='#8a4a34',qr='#d89850',qs='#e0c4a0',qt='#4c8c94',qu='#f0d8a0',qv='#5a7480',qw='#4c3040',qx='#d0c4cc';
const cur=l=>{let p=par(l),o=[];N(p.length-1,i=>{let a=p[max(0,i-1)],b=p[i],c=p[i+1],d=p[min(p.length-1,i+2)];N(8,k=>{let u=k/8,f=q=>.5*(2*b[q]+(c[q]-a[q])*u+(2*a[q]-5*b[q]+4*c[q]-d[q])*u*u+(3*b[q]-a[q]-3*c[q]+d[q])*u*u*u);o.push([rd(f(0)),rd(f(1))])})});o.push(p[p.length-1]);return o},
TC=(l,c,k)=>TL(cur(l),c,k),md=(k,w,h,f)=>me(k,()=>draw(w,h,f)),SP=(k,w,h,x,y,f)=>md(k,w,h,()=>{g.translate(x,y);f()}),
velo=(x,y,w,h)=>N(4,i=>R(x+i*4,y+i*3,w-i*8,h-i*3,'#d8f0e414'));
let abe=(x,y,h,c=BO,sd=1)=>{let l=lt(c,.17),s=dk(c,.2);R(x-1,y-h*.14,3,h*.14+1,mix(TR,c,.3));for(let r=0,p=0,f=0;r<h*.9;r++){let per=5+r*.07;f+=1/per;if(f>=1){f=0;p++}let w=(r*.2+1)*(.55+.55*f)+(r<5?0:1),a=rd(w*(.9+hs(p,sd)*.25)),b=rd(w*(.9+hs(p,sd+3)*.25)),Y=y-h+r;R(x-a,Y,a+b+1,1,c);R(x-a,Y,a*.55,1,f>.45?l:c);R(x+b*.35,Y,b*.65+1,1,s);if(f<.2)R(x-a*.6,Y,a+b*.6,1,s);if(f>.72){P(x-a-1,Y+1,l);P(x+b+1,Y+1,s)}}R(x,y-h-3,1,4,l)},
abd=(x,y,h,k=5,sd=1,hoja=1)=>{N(h,j=>{let X=x+rd(sin(j*.05+sd)*1.6);R(X,y-j,k,1,BL);R(X+k-1-(k>4),y-j,1+(k>4),1,qd);if(hs(j,sd)>.84)R(X+(hs(j,sd+1)>.5?0:k-3),y-j,3,1,TI)});F([.5,.62,.74,.86],(q,i)=>{let d=i%2?1:-1,Y=y-h*q,X=x+k/2;tl(q3,2,X,Y,X+d*9,Y-9,X+d*13,Y-17)});if(hoja)N(46,i=>{let a=hs(i,sd+5)*6.3,q=sqrt(hs(i,sd+6)),X=x+2+cos(a)*q*21,Y=y-h*.9+sin(a)*q*h*.24+6;E(X-3,Y-2,6+i%3,5,i%4?i%3?'#8cb060':ML:'#c8d880')})},
hel=(x,y,k=1,c='#6c9c58')=>F([-9,-6,-2,2,6,9],(a,i)=>{let h=k*(13-abs(a)*.55);let px=x,py=y;N(6,j=>{let u=(j+1)/6,X=x+a*k*u,Y=y-h*sin(u*2);L(px,py,X,Y,i%2?c:lt(c,.18));if(j>0){P(X-1,Y+1,dk(c,.12));P(X+1,Y+1,c)}px=X;py=Y})}),
seta=(x,y,k=1,c=RO)=>{R(x-1*k,y-4*k,3*k,4*k,BL);R(x+k,y-4*k,k,4*k,qe);E(x-4*k,y-8*k,9*k,6*k,c);E(x-3*k,y-8*k,4*k,2*k,lt(c,.25));R(x-4*k,y-4*k,9*k,1,dk(c,.2));F([[-2,-6],[1,-7],[2,-5]],([a,b])=>R(x+a*k,y+b*k,k,k,BL))},
pas=(x,y,n,sd=1,c=MU)=>N(n,i=>R(x+i,y-1-hs(i,sd)*3.4,1,4,i%3?i%2?c:ML:MD)),
flo=(x,y,c)=>{R(x,y,1,3,MD);RR(c,x-1,y-1,3,1,x,y-2,1,3);P(x,y-1,AM)},
far=(x,y)=>{E(x-9,y-6,19,19,'#ffd88030');E(x-6,y-3,13,13,'#ffd88040');R(x-2,y,5,7,LU);R(x-1,y+1,3,4,q5);RR(TI,x-3,y-1,7,1,x-3,y+7,7,1,x-1,y-3,3,2)},
bosque=(w,sd,alt=x=>0,k=.42)=>{let q=mix(BO,NI,k+.2),r=mix(B2,NI,k-.1);N(w/22,i=>{let x=min(w-14,13+i*21+hs(i,sd)*8);abe(x,-alt(x)+2,84+hs(i,sd+1)*44,q,i)});N(w/34,i=>{let x=min(w-18,18+i*33+hs(i,sd+2)*10);abe(x,-alt(x)+2,58+hs(i,sd+3)*34,r,i+40)});N(9,i=>{let x=hs(i,sd+7)*(w-90),y=-alt(x+40)-14-hs(i,sd+8)*62;RR(k0,x+8,y,70,1,x,y+1,92,3,x+14,y+4,60,2)})};
// roca en bloques, con musgo arriba
let roca=(x0,x1,top,bot,c=q1,mu=1)=>{let T=[dk(c,.3),dk(c,.16),c,lt(c,.13),lt(c,.26)];for(let x=x0;x<x1;x++){let a=rd(top(x)),b=rd(bot(x));for(let y=a;y<b;y++){let A=(x+y*.3+5*sin(y*.07))/11,B=(y-x*.22+3*sin(x*.13))/15,i=fl(A),j=fl(B),f=A-i,e=B-j;let k=1+fl(hs(i,j)*2.6);if(f<.1||e<.08)k++;if(f>.93||e>.94)k=max(0,k-2);if(hs(x,y)>.96)k--;P(x,y,T[clamp(k,0,4)])}if(mu&&b>a){let m=2+hs(x,3)*3+2*sin(x*.3);R(x,a-1,1,m+1,x%3?MU:MD);R(x,a-1,1,1,ML)}}};
// trols: pelo con luz de arriba a la izquierda
let pel=(cx,cy,rx,ry,c,sd=1,lg=5)=>{let T=[dk(c,.36),dk(c,.2),c,lt(c,.15),lt(c,.32)];E(cx-rx,cy-ry,rx*2,ry*2,T[1]);for(let y=-ry;y<=ry;y+=3)for(let x=-rx;x<=rx;x+=3){let q=hs(x*1.3+sd,y*2.1),X=x+q*3-1,Y=y+hs(y+sd,x)*3-1,u=X/rx,v=Y/ry;if(u*u+v*v>1)continue;let k=clamp(rd(2-u*1.2-v*1.2+q*1.8-.9),0,4);L(cx+X,cy+Y,cx+X+u*lg*.8,cy+Y+lg*(.5+q*.6),T[k],q>.6?2:1)}},
nar=(x,y,w,h,c)=>{E(x-w/2-1,y,w+2,h+1,dk(c,.22));E(x-w/2,y,w,h,c);E(x-w/2+w*.14,y+h*.12,w*.45,h*.4,lt(c,.22));E(x-w/2+w*.2,y+h*.18,w*.2,h*.16,lt(c,.6));EE(dk(c,.32),x-w*.36,y+h*.62,w*.2,h*.18,x+w*.12,y+h*.62,w*.2,h*.18)},
ojo=(x,y,r,dx=0,dy=0)=>{E(x-r-1,y-r-1,r*2+3,r*2+3,M2);E(x-r,y-r,r*2+1,r*2+1,BL);let p=max(2,r*1.35);E(x-p/2+dx,y-p/2+dy,p+1,p+1,IN);R(x-p/3+dx,y-p/3+dy,max(1,r/3),max(1,r/3),k1)},
ore=(x,y,s,l,c)=>{pg(dk(c,.15),x,y-7,x+s*l,y+2,x+s*l*.95,y+7,x+s*l*.4,y+9,x,y+8);pg(mix(c,q6,.45),x+s*2,y-3,x+s*l*.75,y+3,x+s*l*.4,y+6,x+s*2,y+4)},
cola=(c,m,...l)=>{TL(cur(l),dk(c,.2),5);TL(cur(l),c,3);let [x,y]=l.slice(-2);pel(x,y,6,7,m,3,5)},
arb=(x,y,h)=>abe(x,y,h,B2,h);
// piedra que resulta trol: 0 duerme, 1 abre un ojo, 2 bosteza
let pie=n=>md('pie'+n,44,34,()=>{let c=qm,b=n==2?2:0;E(2,5-b,40,34,dk(c,.25));E(3,6-b,36,30,c);E(6,8-b,24,15,lt(c,.15));enc(()=>{N(16,i=>R(4+hs(i,1)*34,10+hs(i,2)*24,3+hs(i,3)*5,1,dk(c,.14)));R(0,31,44,3,dk(c,.2))});E(5,4-b,32,8,MD);E(7,3-b,28,6,MU);pas(9,5-b,24,7);seta(32,5-b,.8);
let f=y=>R(10,y,8,1,IN);if(n==1){ojo(14,16,4,-1,0);R(9,11,10,2,dk(c,.3))}else{f(17);P(9,16,IN);P(18,16,IN)}R(27,17,7,1,IN);P(26,16,IN);P(34,16,IN);nar(22,14,11,11,qg);if(n==2){E(16,25,13,7,kf);E(19,28,7,3,k2);R(18,25,2,2,BL)}else R(17,28,10,1,dk(c,.45))});
let nota=(x,y,c,k)=>{if(k){R(x+3,y,1,7,c);E(x,y+5,4,3,c);R(x+4,y+1,2,1,c)}else{RR(c,x+2,y,1,6,x+7,y,1,6,x+2,y,6,2);EE(c,x,y+5,4,3,x+5,y+5,4,3)}},
sueter=(x,y,w,h,c,p=BL)=>{R(x,y,w,h,c);R(x+w-2,y,2,h,dk(c,.16));for(let i=0;i<w;i+=2)P(x+i+1,y+2,p);N(w,i=>P(x+i,y+4+(i%4==1||i%4==3?0:i%4?1:-1),p))},
mic=(c,o={})=>me('mi'+c+JS(o),()=>draw(30,34,()=>{let s=dk(c,.18),X=15,b=o.sb||BL;g.translate(0,34);
tl(s,2,X+4,-3,X+10,-5,X+10,-12);RR(s,X-4,-4,3,4,X+2,-4,3,4);sueter(X-6,-14,12,11,o.top||RO);tl(o.top||RO,3,X+6,-12,X+9,-8);tl(o.top||RO,3,X-5,-12,X-9,o.up?-17:-9);EE(c,X-11,o.up?-20:-10,4,4,X+8,-9,4,4);
pg(c,X-8,-24,X-7,-32,X-1,-27);pg(c,X+8,-24,X+7,-32,X+1,-27);P(X-6,-28,RS);P(X+5,-28,RS);E(X-8,-28,17,14,c);E(X-5,-21,10,6,b);R(X-1,-21,3,1,k2);P(X,-20,IN);F([-5,4],a=>{if(o.zz)R(X+a-1,-23,3,1,IN);else{R(X+a,-24,2,3,IN);P(X+a,-24,k1)}});
if(o.f)o.f(X)}));
let cab=(n,c=BL,m='#b89878')=>SP('ca'+n+c,30,24,2,24,()=>{let s=mix(c,q1,.28);F([8,11,18,21],(a,i)=>{R(a,-6,2,6,i%2?s:c);R(a,-1,2,1,TI)});E(6,-14,18,10,c);E(13,-14,11,8,m);R(9,-6,12,1,s);tl(c,2,23,-13,26,-16);
let y=n==1?9:0;pg(c,6,-12,11,-13,8,-17+y,3,-15+y);E(0,-19+y,10,7,c);R(0,-15+y,4,2,s);P(3,-17+y,IN);R(8,-17+y,3,2,m);TL([[5,-20+y],[8,-23+y],[11,-22+y]],k3,1);TL([[3,-20+y],[6,-23+y]],q2,1);R(2,-12+y,2,3,s);if(n==1)R(-1,-3,3,1,ML)});
let zorro=(o={})=>SP('zo'+JS(o),34,34,0,34,()=>{let c='#e07a40',s='#b85a38',X=14;pg(s,X+5,-3,X+17,-7,X+16,-17,X+10,-13);pg(BL,X+16,-10,X+17,-18,X+12,-15);RR(TI,X-5,-3,4,3,X+2,-3,4,3);E(X-7,-16,15,15,c);E(X-4,-14,9,12,BL);pg(c,X-9,-23,X-8,-32,X-1,-27);pg(c,X+9,-23,X+8,-32,X+1,-27);P(X-7,-29,TI);P(X+7,-29,TI);E(X-9,-28,19,13,c);pg(BL,X-8,-20,X,-15,X+8,-20,X+3,-22,X-3,-22);R(X-1,-17,3,2,IN);F([-5,4],a=>R(X+a-1,-22,3,1,IN));o.f(X)}),
buho=(c=k3,o={})=>SP('bu'+c+(o.a||''),20,24,10,24,()=>{E(-8,-19,16,18,c);E(-5,-13,10,11,lt(c,.35));N(6,i=>P(-3+i%3*3,-10+fl(i/3)*4,c));RR(AM,-4,-1,3,1,1,-1,3,1);pg(c,-8,-15,-8,-23,-2,-18);pg(c,8,-15,8,-23,2,-18);EE(BL,-7,-18,8,8,0,-18,8,8);RR(IN,-4,-15,3,3,2,-15,3,3);P(-4,-15,BL);P(2,-15,BL);pg(qf,-1,-13,2,-13,0,-9);if(o.a=='t'){R(-9,-10,5,8,RS);R(-9,-8,5,1,BL)}if(o.a=='o'){RR(AM,-10,-15,3,4,7,-15,3,4);TL([[-9,-16],[0,-22],[8,-16]],AM,1)}}),
ra=(c=qg,o={})=>SP('ra'+c+JS(o),16,16,8,16,()=>{tl(RS,1,3,-2,7,-3,7,-7);E(-4,-8,8,8,o.top||c);EE(c,-6,-14,5,5,1,-14,5,5);P(-4,-12,RS);P(3,-12,RS);E(-5,-12,10,7,c);P(-3,-9,IN);P(2,-9,IN);P(0,-7,k2);if(o.ca)R(-1,-6,2,2,kf);if(o.go){R(-4,-13,8,2,o.go);R(-1,-15,2,2,BL)}});
// obstáculos
let tro=i=>me('tro'+i,()=>S(20,[4,7,15][i],(w,h)=>{let c=k4;
if(i==2){pg(c,4,5,-1,2,2,10);pg(c,16,5,21,2,18,10);E(2,1,16,17,c);E(4,3,8,6,qs);E(3,0,14,4,'#3f9a38');F([4,7,10,13,16],q=>R(q,2,1,2,'#8ce050'));EE(k1,4,3,5,6,11,3,5,6);F([5,12],q=>{R(q,4,3,4,AM);R(q+1,5,2,2,IN)});E(7,6,6,5,q8);R(8,7,2,1,qp);E(8,11,4,3,kf)}
let y=h-(i==1?7:i?1:4);E(0,y,20,9,'#5ab83c');if(i<2)E(2,y,12,4,'#a4f060');for(let q=1;q<20;q+=3)R(q,h-2,1,2,'#2f8038');if(i==1){RR(AM,4,2,5,3,11,2,5,3);RR(IN,6,2,2,3,13,2,2,3)}else if(!i){P(5,1,q8);P(14,2,q8)}else{RR(c,3,h-4,3,2,14,h-4,3,2)}}));
let OB={
tro:x=>({b:'pp',n:3,per:2.6,duty:.4,hbA:[16,13],hbI:[0,0],x,f:tro}),
ovillo:x=>({b:'rl',n:8,fps:10,v:32,x,f:i=>me('ovillo',()=>giro(7,(u,v)=>{let q=u+v,p=u-v;return v>1&&u>-3?(p+40)%3?'#ff4a5a':'#a81c40':u<-2?(u+40)%3?k2:qa:(q+40)%3?'#ff5a68':'#ffc0b0'}))[i]}),
cabrita:x=>({b:'hp',n:2,v:24,bh:15,per:.85,x,hb:[15,13],f:i=>me('cabrita'+i,()=>S(20,16,()=>{let c=k1,s=qx;F(i?[[4,1],[7,3],[14,15],[17,18]]:[[5,5],[8,8],[14,14],[17,17]],([a,b],k)=>{tl(k%2?s:c,2,a+1,11,b+1,15);R(b,14,2,2,IN)});E(3,5,16,8,c);R(6,11,10,1,s);tl(c,2,18,6,19,3);E(0,2,9,7,c);R(0,6,3,2,s);R(2,4,2,2,IN);R(7,4,3,2,q6);tl(qh,2,4,2,6,0);R(2,8,2,3,s);R(4,9,6,2,'#ff4a4a');E(4,10,4,4,AM);P(5,13,'#a06a10')}))}),
bota:x=>({b:'st',x,f:()=>me('bota',()=>S(18,15,()=>{R(8,0,9,12,qc);pg(qc,0,14,0,10,3,7,9,7,17,9,17,14);R(8,1,2,9,qb);E(2,7,6,3,qb);R(0,12,18,3,k8);R(7,0,11,3,CR);P(9,3,CR);P(13,3,CR);F([5,8],y=>R(7,y,5,1,AM));R(14,5,3,3,'#5ab8d8');E(-1,9,3,4,qu)}))}),
balde:x=>({b:'st',x,f:()=>me('balde',()=>S(14,15,()=>{TL([[1,6],[3,1],[10,1],[12,6]],AM,1);pg(q8,0,5,14,5,12,15,2,15);pg('#ffa070',1,6,4,6,5,14,3,14);R(0,5,14,2,q5);E(2,2,6,5,k1);E(6,3,6,4,q4);R(2,10,11,2,CR)}))}),
zorrito:x=>({b:'wk',n:2,fps:7,v:28,x,hb:[17,12],f:i=>me('zorrito'+i,()=>S(26,16,()=>{let c='#ff7a30',s='#c84a24';pg(s,17,9,25,3,26,8,20,12);pg(CR,23,4,26,3,26,8);F(i?[7,11,16,19]:[8,9,17,18],(a,k)=>{R(a,11,2,5,k%2?s:c);R(a,14,2,2,IN)});E(6,5,15,8,c);R(8,11,10,1,CR);pg(c,2,4,2,0,5,3);pg(s,7,4,9,0,10,5);E(1,2,10,8,c);pg(CR,-1,7,6,6,8,9,2,10);RR(IN,-1,6,2,2,4,5,2,2);R(12,4,8,4,'#4ac8e8');R(12,6,8,1,CR);R(12,8,2,2,'#4ac8e8')}))}),
far:x=>({b:'hg',n:2,fps:6,x,y:[7,7],f:i=>me('farol'+i,()=>S([16,6],[18,24],()=>{let o=qn;F(LD,k=>pg(ke,8+k*4,-16,8+k*13,i?-21:-13,8+k*13,i?-14:-7,8+k*4,-9));E(2,-20,13,15,o);E(5,-13,7,7,CR);pg(o,2,-16,2,-23,8,-19);pg(o,14,-16,14,-23,8,-19);F([3,9],a=>{E(a,-18,6,6,CR);R(a+2,-16,2,3,IN)});R(7,-14,3,2,AM);tl(AM,1,6,-6,5,-1);tl(AM,1,10,-6,11,-1);
R(4,0,8,3,RO);R(1,3,14,2,k5);R(2,5,12,10,AM);R(4,6,8,8,BL);RR(qh,7,5,2,10,2,9,12,1);R(1,15,14,2,k5);R(6,17,4,1,RO)}))}),
queso:x=>({b:'rl',n:8,fps:10,v:34,x,f:i=>me('queso',()=>giro(7,(u,v,rr)=>rr>38?RO:v<0&&v>-abs(u)*1.2&&u>0?q5:(u+3)**2+(v-1)**2<4||(u-1)**2+(v-4)**2<3||(u+1)**2+(v+4)**2<3?qh:AM))[i]})};
// suelo: musgo, tierra con raíces, piedras y cuevitas
let sue=(w,h,sd,cuevas=[],raices=1)=>{let T=[kj,TR,TI,TI,ql];N(w,x=>{let y=0;N(5,i=>{let y1=i==4?h:13+i*27+rd(3*sin(x*PI/50*(1+i%2)+i*2)+1.5*sin(x*PI/25+i));R(x,y,1,max(0,y1-y),T[i]);if(i<4)P(x,y1,lt(T[i],.12));y=y1})});
N(w*h/160,i=>{let x=hs(i,sd)*w,y=14+hs(i,sd+1)*(h-16);R(x,y,2+hs(i,sd+2)*4,1,i%2?k6:TI)});
N(w/20,i=>{let x=rd(hs(i,sd+3)*(w-22)),y=rd(18+hs(i,sd+4)*(h-34)),a=8+hs(i,sd+5)*12,b=a*.6;E(x,y,a,b,q1);E(x+1,y,a*.7,b*.55,q0);R(x+a*.2,y+b-1,a*.6,1,TI)});
if(raices)N(w/34,i=>{let x=12+i*34+hs(i,sd+6)*14,q=hs(i,sd+7)>.5?1:-1,l=cur([x,6,x+q*5,17,x+q*2,29,x+q*12,41,x+q*10,54]);TL(l,k6,3);TL(l.slice(0,18),k3,1);tl(k6,1,x+q*3,21,x-q*8,31,x-q*9,39);tl(k6,1,x+q*8,36,x+q*20,42)});
F(cuevas,([x,y,a,b,f])=>{E(x-a/2-3,y-b/2-3,a+6,b+6,k6);E(x-a/2,y-b/2,a,b,ql);E(x-a/2+3,y+b*.22,a-6,b*.27,TR);f(x,rd(y+b*.36))});
N(w,x=>{let m=7+rd(2*sin(x*PI/20)+hs(x,sd)*4);R(x,3,1,m,x%3?MU:MU);R(x,3+m,1,2,MD);if(hs(x,sd+9)>.7)R(x,m,1,4,ML)});R(0,0,w,1,'#e4f4a0');R(0,1,w,2,'#b8dc70');N(w/9,i=>R(hs(i,sd+11)*w,2,3,1,ML))};
/* == 1. CABAÑA: la abuela teje una bufanda que da la vuelta a todo == */
let buf=(p,k=8)=>{let C=[RO,BL,AZ,BL,RO,qa];F([1,0],o=>{let s=0;N(p.length-1,i=>{let [a,b]=p[i],[c,d]=p[i+1],n=max(1,rd(max(abs(c-a),abs(d-b))));N(n,j=>{let x=a+(c-a)*j/n,y=b+(d-b)*j/n,q=C[fl(s/7)%6];if(o)R(x-k/2-1,y-k/2,k+2,k+1,k8);else{R(x-k/2,y-k/2,k,k,q);if(fl(s)%7==3)R(x-1,y-1,2,2,q==BL?RO:BL)}s++})})})},
flecos=(x,y,k=8)=>N(4,i=>R(x-k/2+i*2,y,1,5,i%2?RO:BL)),
CA={w:400,perfil:[[130,16,28,4]]},cy=x=>-PE(CA,x),
tec=(x0,x1,yt,yb,sd)=>{let s=5;for(let y=yt;y<yb;y++){let u=(y-yt)/(yb-yt),a=x0+s*(1-u),b=x1-s*(1-u);R(a,y,b-a,1,mix(ML,MD,u))}N((x1-x0)*(yb-yt)/9,i=>{let u=hs(i,sd),y=yt+u*(yb-yt),x=x0+s*(1-u)+hs(i,sd+1)*(x1-x0-2*s*(1-u));R(x,y,1,2+i%3,i%3?i%2?ML:MU:MD)});pas(x0+s,yt,x1-x0-s*2,sd);N((x1-x0)/8,i=>flo(x0+7+hs(i,sd+2)*(x1-x0-14),yt+3+hs(i,sd+3)*(yb-yt-8),[BL,k7,AM,'#a8a0f0'][i%4]));N(x1-x0,i=>R(x0+i,yb-1,1,1+hs(i,sd+4)*4,i%2?MU:MD));R(x0-1,yb+1,x1-x0+2,3,M1);R(x0-1,yb+4,x1-x0+2,1,M2)},
tro2=(x,y,w,h,c=MA)=>{for(let j=0;j<h;j+=6){R(x,y+j,w,6,c);R(x,y+j,w,1,lt(c,.2));R(x,y+j+4,w,2,dk(c,.2));N(w/16,i=>R(x+hs(i,j)*w,y+j+2,5,1,dk(c,.12)))}F([x-2,x+w-3],a=>{for(let j=0;j<h;j+=6){E(a,y+j,6,6,lt(c,.12));R(a+2,y+j+2,2,2,dk(c,.25))}})},
ven=(x,y,w,h,f)=>{R(x-3,y-3,w+6,h+6,BL);R(x,y,w,h,LU);R(x,y,w,h*.4,q7);if(f)f();RR(BL,x+w/2-.5,y,1,h,x,y+h*.4,w,1);R(x-4,y+h+3,w+8,2,kd);N(w/3+2,i=>E(x-3+i*3,y+h,4,4,i%2?RO:k7))},
abuela=()=>md('abuela',130,140,()=>{g.translate(62,138);let c='#a89088',pi=q2;
cola(c,q3,30,-12,48,-8,58,-20,50,-34);
E(-42,-24,84,26,TR);E(-46,-62,92,62,ka);E(-42,-60,60,40,ka);enc(()=>{for(let x=-46;x<46;x++){let y=-12+rd(5*sqrt(max(0,1-(x/46)**2)));R(x,y,1,6,RO);P(x,y,AM);P(x,y+5,AM);if(x%4==0)R(x,y+2,2,2,BL)}});
F([-26,20],(a,i)=>{pel(a+3,-5,13,6,c,i,2);F([0,6,12],q=>{E(a-9+q,-5,7,6,pi);R(a-7+q,-4,3,2,BL)})});
E(-24,-60,48,48,BL);enc(()=>{F([-30,-22],y=>{for(let x=-23;x<23;x++)if((x+60)%6<3)P(x,y+abs((x+60)%6-1),RO)});for(let x=-22;x<22;x+=5){R(x,-15,2,2,AZ);P(x+2,-17,AZ)}});
E(-36,-80,72,40,RO);E(-33,-79,40,26,q8);enc(()=>N(9,i=>{let x=-32+i*8,y=-62+rd(8*sqrt(max(0,1-(x/36)**2)));R(x,y,3,3,BL);P(x+1,y+1,RO);R(x+4,y+1,1,1,AM)})); 
E(-28,-84,56,16,qa);
ore(-26,-98,-1,17,pi);ore(26,-98,1,17,pi);EE(AM,-42,-91,4,4,38,-91,4,4);E(-30,-122,60,50,pi);E(-26,-120,40,28,lt(pi,.16));E(-26,-90,52,18,mix(pi,qs,.3));
pel(-20,-114,15,12,q3,4,5);pel(20,-114,15,12,qx,5,5);pel(0,-119,22,9,q3,6,4);E(-13,-138,26,20,q0);pel(0,-129,12,8,q3,7,3);E(-22,-121,18,6,MU);pas(-20,-118,14,3);seta(-13,-119,.9);
tl(k4,2,-17,-134,17,-126);E(-20,-137,5,5,RO);E(15,-128,5,5,AZ);
E(-27,-94,14,9,RS);E(14,-94,14,9,RS);
F([-13,13],a=>{E(a-11,-110,23,21,kj);E(a-9,-108,19,17,q4);E(a-6,-107,13,15,IN);E(a-4,-105,5,5,k1);R(a+2,-97,3,3,'#a8b0d0');E(a-8,-94,17,6,RS);TL([[a-8,-112-(a<0?0:3)],[a-2,-116],[a+3,-116],[a+8,-112-(a<0?3:0)]],BL,3)});R(-2,-101,4,2,kj);
nar(0,-102,23,25,q6);E(6,-86,3,3,'#a85a5c');
TC([-19,-83,-11,-76,0,-73,11,-76,19,-83],k8,2);RR(BL,-7,-74,4,4,4,-74,4,3);P(-21,-84,k8);P(20,-84,k8)});
// manos, agujas de tronco y el tejido que crece: dos poses
let teje=n=>SP('teje'+n,90,44,45,30,()=>{let c='#a89088',q=n?3:0;F(LD,s=>{tl(qo,12,s*31,-14,s*27,1,s*14,2);tl(k5,8,s*31,-14,s*27,0,s*14,1)});tl(qi,3,-30,-18+q,11,7);tl(qi,3,30,-16-q,-11,7);E(-34,-23+q,7,7,RO);E(29,-21-q,7,7,AZ);buf([[0,2],[0,14]],20);R(-11,0,22,3,qp);N(7,i=>R(-10+i*3,0,2,3,i%2?RO:BL));F(LD,s=>{pel(s*17,1+(s>0?q-1:1-q),8,7,c,3,3);N(3,i=>E(s*12-2+i*s*1,-3+i*4,5,4,q2))})}),
ropa=n=>md('ropa'+n,92,52,()=>{let q=n-1;TC([0,3,24,6,46,7,68,6,92,3],qp,1);
let media=(x,y,c,d)=>{let s=q*2;pg(c,x,y,x+10,y,x+10+s,y+23,x+s,y+23);pg(c,x+s,y+21,x+10+s,y+21,x+9+s,y+32,x-8+s,y+32,x-8+s,y+27);R(x,y,10,4,d);F([9,14,19],a=>R(x+s*a/23,y+a,10,2,d));R(x-8+s,y+28,4,4,d);RR(M1,x+1,y-2,2,4,x+7,y-2,2,4)};
media(12,5,RO,BL);media(30,6,k9,AM);
{let s=q,x=48,y=7;pg(ka,x+s*.5,y,x+22+s*.5,y,x+21+s*2,y+27,x+1+s*2,y+27);pg(ka,x,y,x+5,y+9,x-3+s*3,y+23,x-8+s*3,y+20);pg(ka,x+22,y,x+17,y+9,x+26+s*3,y+23,x+31+s*3,y+20);R(x+7,y,8,3,RO);F([5,9,20],a=>N(7,i=>{let X=x+2+i*3+s*a/13;P(X,y+a,BL);P(X+1,y+a+1,BL);P(X+2,y+a,BL)}));enc(()=>N(10,i=>P(x+3+i%5*4+s,y+13+fl(i/5)*3,BL)));R(x+1+s*2,y+25,20,2,RO)}
media(78,5,qf,'#a85048')});
let humo=n=>md('humo'+n,16,14,()=>{let k=[6,9,12][n];E(8-k/2,8-k/2,k,k*.8,'#e8f0ec90');E(8-k/2+1,8-k/2,k*.6,k*.5,'#ffffff90')}),
casaBase=()=>{ // cabaña de la abuela
R(2,-5,120,6,q1);N(12,i=>{E(1+i*10,-6,11,8,i%2?q0:q1);R(3+i*10,-5,5,1,qd)});tro2(5,-46,112,41,k6);
R(80,-128,15,32,qm);N(14,i=>R(80+hs(i,1)*11,-126+i*2.2,4,2,i%2?q0:q1));R(78,-131,19,4,q0);tec(-1,124,-98,-46,3);
R(50,-40,22,36,M2);R(52,-38,18,34,qa);R(52,-38,18,14,LU);D(mic(qb,{top:AZ}),46,-49);R(52,-22,18,18,qa);R(52,-22,18,2,q8);R(55,-17,12,10,qo);E(60,-15,3,3,AM);R(48,-4,26,4,q0);
ven(18,-33,20,17,()=>{E(20,-27,16,14,q1);pas(22,-26,12,2);EE(BL,22,-24,5,5,29,-24,5,5);RR(IN,24,-23,2,3,30,-23,2,3);E(25,-21,6,6,q6)});ven(86,-33,18,17,()=>{E(89,-24,12,9,kb);pg(kb,89,-21,90,-27,94,-23);pg(kb,101,-21,100,-27,96,-23);RR(IN,91,-20,3,1,96,-20,3,1);E(88,-19,16,5,AZ)});
far(78,-30);N(3,i=>E(107-i*2,-10-i*5,9,6,i%2?M1:MA));N(3,i=>E(107+i*3-3,-6,8,6,M1))};
CA.fondo=w=>{bosque(w,11,x=>PE(CA,x));abe(146,-10,122,kc,4);abe(250,-14,136,kc,9);
casaBase();D(cab(0),14,-120);
// hórreo (stabbur) sobre patas, con su cabra
F([346,362,380,390],x=>{R(x,-28,5,12,M2);E(x-2,-30,9,5,q0)});tro2(344,-62,52,32,ki);R(347,-50,9,9,LU);R(351,-50,1,9,M2);R(365,-50,9,9,LU);R(369,-50,1,9,M2);R(383,-50,9,9,LU);R(387,-50,1,9,M2);tec(338,399,-92,-62,21);D(cab(0,q3,'#6c5c64'),362,-115);
abd(262,-16,112,6,3);
// la bufanda: agujas, techo, chimenea y abedul
buf(cur([204,-48,186,-24,166,-24,150,-38,138,-62,124,-60,112,-74,100,-92,86,-108,74,-104,66,-86,48,-76,28,-78,14,-62,10,-46,9,-34]));flecos(9,-30);buf([[78,-112],[97,-108]]);
R(117,-24,3,25,TR);R(107,-37,23,14,RO);E(107,-42,23,11,RO);R(110,-40,14,2,q6);txt('POST',119,-33,BL,1,.5);RR(AM,130,-44,2,9,130,-44,6,4);
D(abuela(),150,-154);buf(cur([232,-92,250,-88,258,-76,266,-70]));buf([[259,-72],[271,-68]]);buf([[259,-58],[271,-62]]);buf(cur([270,-60,276,-50,272,-34,262,-26,254,-18,250,-14]));
D(ra(kd,{go:RO}),154,-32);D(mic(qm,{zz:1,top:k9}),236,-49);
seta(176,-15,1.4);seta(168,-15,1);hel(148,-8);hel(332,-15,1.1);hel(126,1);pas(158,-15,240,8);velo(276,-70,72,56);
tl(M1,3,357,-104,357,-80);R(290,-24,40,1,MU)};
CA.piso=(w,h)=>sue(w,h,5,[[64,36,74,36,(x,y)=>{R(x-28,y-9,30,7,M1);RR(MA,x-30,y-14,3,14,x+1,y-10,3,10);E(x-26,y-17,11,9,k4);pas(x-25,y-15,9,2);R(x-24,y-13,3,1,IN);E(x-19,y-14,5,5,q6);R(x-16,y-12,17,6,AZ);N(4,i=>R(x-14+i*4,y-10,2,2,BL));RR(M1,x+14,y-10,12,2,x+16,y-8,2,8,x+22,y-8,2,8);R(x+18,y-16,4,6,LU);E(x+13,y-21,14,14,'#ffd88030');txt('Z',x-10,y-24,NI)}],
[262,42,96,42,(x,y)=>{buf(cur([x+4,y-34,x+8,y-22,x-6,y-12,x-20,y-8,x-30,y-6]));E(x-40,y-18,18,17,'#6c6078');E(x-42,y-12,9,6,RS);P(x-41,y-11,BL);R(x-34,y-14,3,1,IN);buf([[x-33,y-5],[x-24,y-4]],5);D(ra(qg,{top:RO}),x+12,y-16);D(ra(qe,{top:AZ}),x+26,y-16)}],[350,84,70,34,(x,y)=>{N(5,i=>{E(x-26+i*11,y-9,10,9,i%2?RO:AZ);R(x-24+i*11,y-6,6,1,BL)});D(ra(kd,{go:AM}),x-6,y-24)}]]);
CA.vivo=(w,t)=>{N(4,k=>{let u=(t*.22+k/4)%1;D(humo(min(2,fl(u*3))),80+rd(sin(u*5+k)*4+u*10),-142-u*34)});D(ropa([0,1,2,1][fl(t*2.2)%4]),266,-106);D(teje(fl(t*3.4)%2),167,-86);
D(cab(fl(t*.8)%2),36,-99);D(cab(fl(t*.6+.5)%2,kd,'#8a7a80'),52,-120);let q=t%5;D(pie(q<2.8?0:q<3.8?1:2),353,-49);if(q<2.8)txt('Z',362+fl(q*2)%3*3,-56-fl(q*2)%3*5,BL);
{let y=fl(t*3)%2;E(180+y,-26,11,11,RO);R(182+y,-23,6,1,BL);R(181+y,-20,8,1,qa)}};
CA.piezas=[{x:286,f:()=>S(66,54,()=>{
R(2,46,62,3,CR);R(2,48,62,2,qc);F([6,54],x=>R(x,50,6,4,qq));R(5,26,56,20,qc);R(5,26,56,4,qr);R(5,24,56,3,CR);R(47,28,14,18,kk);R(9,32,36,10,RO);txt('BRUNOST',27,35,CR,1,.5);R(26,4,34,20,qn);R(24,0,38,3,CR);RR(ke,24,3,38,2,50,5,10,19);E(30,8,14,12,CR);E(32,11,10,7,qb);RR(ke,34,9,2,3,38,9,2,3);P(35,14,IN);P(39,14,IN)}),pl:[[5,62,30],[24,62,54]]}];
CA.obst=[OB.ovillo(110),OB.cabrita(180),OB.bota(246)];
BER.esc.cabana=CA;
/* == 2. CASCADA: el trol se ducha y el alce se lava los dientes == */
let DU={w:400,perfil:[[112,30,50,5],[290,30,50,5]]},dy=x=>-rd(PE(DU,x)),TX=226,
cima=x=>x<164?-178*min(1,max(0,(x-2)/150))**.62-6*sin(x*.11)-3*sin(x*.31):x<288?-172-4*sin((x-164)*.2):-178+max(0,x-290)*.62+5*sin(x*.13),
duc=()=>SP('ducha',120,140,60,136,()=>{let c=MU,n='#e89484',p=q2;
cola(c,qr,30,-14,46,-12,54,-26,46,-40);F([-20,18],(a,i)=>{pel(a,-10,15,13,c,i,4);F([-8,-1,6],q=>E(a+q-1,-5,8,7,p))});pel(0,-46,41,40,c,2,6);pel(-2,-42,25,26,'#b4c078',5,4);
ore(-25,-94,-1,20,p);ore(25,-94,1,20,p);pel(0,-90,31,27,c,8,5);E(-24,-102,48,36,p);E(-20,-100,30,20,lt(p,.18));
E(-34,-126,68,30,qf);E(-32,-126,56,24,AM);E(-26,-125,24,9,q7);F([[-20,-114],[-4,-119],[12,-114],[24,-107],[-28,-105],[2,-108]],([x,y])=>{E(x-3,y-3,7,7,BL);R(x-1,y-1,3,3,q8)});N(17,i=>E(-34+i*4,-102+(i%2),6,6,i%2?qf:q7));
F([-14,14],a=>TL([[a-6,-86],[a-3,-91],[a+3,-91],[a+6,-86]],M2,2));EE(RS,-25,-85,10,7,15,-85,10,7);E(-12,-76,24,15,kf);E(-7,-69,14,7,k2);RR(BL,-7,-76,5,4,3,-76,4,3);nar(0,-93,22,22,n);
tl(dk(c,.2),13,32,-58,42,-44,30,-34);pel(33,-54,9,10,c,3,4);pel(38,-43,8,9,c,4,4);pel(26,-34,9,7,c,4,3);R(8,-42,17,11,k7);R(8,-42,17,3,'#ffd0dc');
N(26,i=>{let a=i*2.4,x=cos(a)*(8+hs(i,1)*28),y=-36+sin(a)*(5+hs(i,2)*20),r=5+hs(i,3)*9;E(x-r/2,y-r/2,r,r,q4);E(x-r/2,y-r/2,r-1,r-1,kg)});N(18,i=>{let r=9+hs(i,5)*9;E(-52+i*5.8-r/2,-3-r*.55,r,r,i%2?q4:kg)})});
let brazo=n=>SP('brazo'+n,70,74,58,70,()=>{let c=MU,q=n*7;tl(qn,3,-52,-52+q,-6,-46-q);tl(qi,1,-52,-52+q,-6,-46-q);tl(ki,5,-24,-55+q*.2,-4,-52-q);N(10,i=>R(-24+i*2.2,-52-i*.2+(q*.2)*(1-i/10)-q*i/10,1,5,BL));tl(dk(c,.2),13,2,-12,-22,-22,-36,-46+q);pel(-7,-14,10,10,c,2,4);pel(-22,-24,9,10,c,3,4);pel(-33,-39+q*.7,8,10,c,4,4);E(-41,-55+q,13,11,q2);F([0,4,8],i=>E(-41+i,-57+q,5,7,qs))}),
agua=n=>md('agua'+n,126,150,()=>{N(42,i=>{let x=i*3,k=hs(i,1),o=n*8+fl(k*48);N(5,j=>{let y=j*48-48+o;R(x,y,2,16+k*14,i%3?'#ffffff70':'#8cc8d8a0');R(x+1,y+30,1,10,'#ffffffa0')})});let q=g[GC];g[GC]='destination-out';g.drawImage(duc(),TX-60-163,8);g[GC]=q}),
salpica=n=>md('salp'+n,100,40,()=>{N(22,i=>{let a=-PI*(.04+.92*i/21),r=14+(n*7+hs(i,2)*18)%24;R(50+cos(a)*r*1.7,36+sin(a)*r,2,i%2+1,i%3?kg:'#a8dce8')})}),
alce=n=>SP('alce'+n,76,94,40,94,()=>{let c=k3,s=kj,h=qs;
R(-7,-8,7,8,s);R(7,-8,7,8,s);RR(TI,-8,-3,8,3,6,-3,8,3);pg(qt,-11,-42,16,-42,20,-7,-14,-7);pg(qj,-9,-41,0,-41,-2,-8,-12,-8);RR(BL,1,-42,3,35,-12,-25,30,4);R(-2,-25,8,5,qu);R(7,-38,7,7,kc);R(8,-40,5,4,RS);
F(LD,k=>{let X=4+k*4;tl(h,4,X,-66,X+k*9,-73);pg(h,X+k*6,-70,X+k*9,-82,X+k*20,-86,X+k*22,-74,X+k*14,-69);F([[8,-91],[13,-93],[18,-93],[23,-88]],([a,b])=>tl(h,3,X+k*(a+1),-80,X+k*a,b));tl(q5,1,X+k*10,-80,X+k*18,-84)});
pg(c,-2,-40,12,-40,15,-60,-2,-60);pg(s,12,-68,24,-72,20,-62);E(-8,-72,24,22,c);pg(c,-6,-68,8,-56,4,-44,-16,-46);E(-25,-61,28,21,c);E(-28,-60,21,20,q2);EE(s,-25,-57,4,5,-18,-58,4,4);F([-7,4],a=>{E(a,-71,10,11,BL);R(a+1,-68,5,6,IN);R(a+1,-68,2,2,k1)});E(6,-59,7,5,RS);
let q=n*4;E(-28,-46,19,9,k1);E(-24,-40,11,7,kg);tl(qt,7,14,-34,6,-27,-6,-34);R(-30+q,-45,24,3,q8);R(-30+q,-49,8,4,q9);E(-9+q,-49,10,10,c);E(-29+q,-51,7,6,kg);E(-34-n*2,-60,4,4,q4)});
DU.fondo=w=>{F([20,60,104,330,372],(x,i)=>abe(x,cima(x)+8,46+hs(i,2)*30,i%2?B2:k9,i));F([176,204,250,278],(x,i)=>abe(x,-164,28+i%2*12,k9,i+9));
roca(0,w,cima,x=>dy(x)+1,qm);N(7,i=>{let x=[30,58,92,128,310,336,366][i],y=cima(x)*(.45+hs(i,8)*.3)+(x>290?-26:0);E(x-14,y,30,6,MD);E(x-13,y-2,28,6,MU);if(i%2)hel(x+4,y,.9);else seta(x,y-1)});
// el agua y las rocas mojadas
for(let x=163;x<289;x++){let a=rd(cima(x));R(x,a,1,-30-a,x%5<2?'#a8dce4':x%7<3?q9:qk);R(x,a,1,3,kg)}N(9,i=>R(163+hs(i,3)*118,-172,3+i%3,142,q4));RR(qj,163,-172,3,142,286,-172,3,142);
roca(152,166,x=>-150+(x-152)*2+3*sin(x),x=>-30,q1);roca(286,302,x=>-154+3*sin(x),x=>dy(x)+1,q1);
F([k2,qi,q7,'#98dc98',q9,'#b098e0'],(c,k)=>{for(let x=30;x<166;x++){let r=122-k*4,u=(x-150)/r;if(abs(u)<1){let y=-34-sqrt(1-u*u)*r,z=x>30?abs(sqrt(1-u*u)*r-sqrt(max(0,1-((x-1-150)/r)**2))*r):1;R(x,y,1,4+min(30,z),c+'90')}}});
D(duc(),TX-60,-166);N(20,i=>{let r=8+hs(i,6)*10;E(163+i*6.4-r/2,-30-r*.6,r,r,i%2?q4:qk)});
// la fila con toallas
roca(0,100,x=>-56-3*sin(x*.2)+(x>84?(x-84)*3:0)+(x<6?(6-x)*6:0),x=>1,q0);F([10,96],x=>{R(x,-76,3,22,M2);E(x-1,-79,5,5,M1)});TC([11,-72,34,-66,54,-65,76,-66,97,-72],qi,1);
D(zorro({f:X=>{R(X-9,-14,6,11,qj);R(X-9,-11,6,1,BL);E(X-8,-31,17,7,k7)}}),64,-92);D(buho(k3,{a:'t'}),44,-82);D(ra(kd,{go:q9}),28,-74);D(cab(0),4,-82);
R(26,-128,4,54,M2);R(6,-129,46,27,M1);R(8,-127,42,23,qt);txt('DUSJ',29,-124,BL,2,.5);txt('8 C',29,-111,'#a8ecf4',1,.5);F([[0,0],[1,-1],[1,1],[2,0]],([a,b])=>P(27+a,-111+b,'#a8ecf4'));
g.save();g.translate(-23,0);R(346,-118,3,120,M2);E(334,-128,26,34,M1);E(336,-126,22,30,qk);pg(kg,340,-104,350,-124,354,-122,343,-100);R(336,-88,24,3,M1);R(338,-95,6,7,k7);R(340,-99,1,5,RO);R(342,-98,1,4,AZ);E(347,-93,9,5,BL);g.restore();
abd(391,-58,112,6,2);abe(6,2,64,kc,2);hel(18,1,1.2);hel(104,1);hel(384,-59,1.1);seta(168,-29,1.2);
N(5,i=>{R(100+i*40,dy(100+i*40)-40-i*7,70,2,'#e8fcf428')});velo(26,-62,78,60)};
DU.piso=(w,h)=>{roca(0,w,x=>0,x=>h,q1,0);
for(let x=158;x<294;x++){let k=hs(x,2);R(x,9,1,h,k>.6?q9:k>.3?qj:q9);R(x,9+k*h*.5,1,14+k*20,q4);if(k>.5)R(x,h*.5+k*20,1,18,kg)}
F([[176,52,30,15],[262,46,30,16],[222,82,42,20]],([x,y,a,b])=>{E(x-a/2,y-b/2,a,b,qv);E(x-a/2+2,y-b/2,a*.7,b*.5,q0);E(x-a/2+3,y-b/2-1,a*.6,4,MU);E(x-a/2-3,y+b/2-3,a+6,5,kg)});
let pez=(x,y,c,o)=>{E(x-8,y-4,16,9,c);pg(c,x+6,y,x+13,y-5,x+13,y+5);E(x-7,y,11,4,BL);R(x-5,y-2,2,2,IN);N(3,i=>P(x+i*3,y-2,dk(c,.3)));if(o)E(x-9,y-8,10,5,o)};pez(222,30,q6,AM);pez(200,68,qj,k7);pez(246,64,q6);
F([[70,40,84,36],[368,44,54,36]],([x,y,a,b],i)=>{E(x-a/2-3,y-b/2-3,a+6,b+6,B2);E(x-a/2,y-b/2,a,b,ql);E(x-a/2+4,y+b*.1,a-8,b*.36,i?TR:qj);let Y=rd(y+b*.36);if(i){D(ra(kd,{go:AM}),x-24,Y-16);R(x-4,Y-9,18,9,BL);E(x-3,Y-13,16,8,kg);D(ra(qe,{go:q9}),x-3,Y-23);R(x+18,Y-14,2,14,M1);E(x+14,Y-18,10,6,RO)}else{R(x-30,Y-7,60,1,BL);E(x-20,Y-15,15,12,k4);pas(x-18,Y-13,11,3);R(x-17,Y-10,3,1,IN);E(x-14,Y-11,6,5,q6);EE(AM,x+8,Y-13,8,7,x+5,Y-10,13,6);R(x+4,Y-11,3,2,'#f08040');P(x+10,Y-11,IN);N(4,j=>E(x-6+j*5,Y-24+j%2*4,3,3,'#a8dce890'))}});
N(w,x=>{let m=6+rd(2*sin(x*.31)+hs(x,2)*3),q=x>160&&x<292;R(x,3,1,m,q?x%9?q0:qv:x%3?MU:MU);R(x,3+m,1,2,q?qv:MD)});R(0,0,w,1,BL);R(0,1,w,2,'#b8dc88');R(160,1,132,2,qk);N(8,i=>E(166+i*16,2,9,3,kg))};
const burbuja=r=>me('bur'+r,()=>draw(r+1,r+1,()=>{E(0,0,r+1,r+1,'#c8f0f4a0');P(1,1,BL)})),canto=(k,c)=>me('la'+k+c,()=>draw(16,11,()=>k==1?txt('LA',0,0,c,2):nota(0,0,c,k)));
DU.vivo=(w,t)=>{D(agua(fl(t*12)%6),163,-174);D(brazo([0,1][fl(t*3)%2]),TX-90,-134);D(salpica(fl(t*8)%4),TX-50,-187);
N(6,k=>{let u=(t*.35+k/6)%1,x=190+k*14+sin(u*6+k)*5,y=-60-u*80,r=3+k%3;D(burbuja(r),x,y)});
D(alce(fl(t*5)%2),327,-151);let n=fl(t*1.6)%4;D(canto(n%2,AZ),TX+42,-133-n*3);let q=(t+2)%6;D(pie(q<3.4?0:q<4.6?1:2),142,-60)};
DU.piezas=[{x:26,f:()=>S(68,56,()=>{ // el patito gigante, con gorra de baño plana
pg('#f0a020',0,26,8,30,8,42);E(2,24,60,32,AM);E(6,26,40,16,q7);enc(()=>E(2,44,62,18,'#f0a828'));E(12,34,26,15,'#ffbe38');E(14,34,20,8,LU);E(34,8,30,30,AM);E(37,11,14,12,q7);pg('#ff7a38',58,20,68,22,68,25,59,29);R(59,25,8,1,RO);E(50,15,8,10,IN);E(52,16,3,4,k1);E(47,25,7,5,'#ff9a70');
R(4,26,32,4,'#4ac0d0');R(4,26,32,2,CR);R(6,30,5,7,'#4ac0d0');R(6,34,5,1,CR);E(34,3,30,11,k2);R(33,2,33,4,k2);R(33,2,33,2,CR);R(33,12,32,2,k7)}),pl:[[4,36,30,'b'],[33,66,54]]}];
DU.obst=[OB.balde(130-20),OB.tro(190),OB.zorrito(270)];
BER.esc.cascada=DU;
/* == 3. STAVKIRKE: la iglesia de madera y el coro de trols == */
let SK={w:400,perfil:[[150,12,24,4]]},
tej=(cx,a,b,y0,y1,c=MA)=>{for(let y=y0;y<y1;y++){let u=(y-y0)/(y1-y0),w=rd((a+(b-a)*u**1.25)/2),j=fl((y-y0)/4),f=(y-y0)%4;for(let x=-w;x<=w;x++){let e=(x+j%2*3+300)%6;let k=mix(c,TR,.5*(x+w)/(2*w+1));if(e==0||f==3&&e!=3)k=dk(k,.28);else if(f==0)k=lt(k,.17);P(cx+x,y,k)}}R(cx-b/2-1,y1,b+3,2,kh);R(cx-b/2,y1+2,b+1,1,TI)},
dra=(x,y,s)=>{let c=k4;TC([x,y,x+s*4,y-6,x+s*4,y-12,x+s*9,y-15],kj,4);TC([x,y,x+s*4,y-6,x+s*4,y-12,x+s*9,y-15],c,2);pg(c,x+s*6,y-18,x+s*11,y-18,x+s*17,y-16,x+s*10,y-13);pg(c,x+s*8,y-13,x+s*15,y-11,x+s*9,y-10);tl(RO,1,x+s*13,y-13,x+s*18,y-13);P(x+s*10,y-16,IN);tl(c,1,x+s*6,y-18,x+s*3,y-21);N(3,i=>P(x+s*(2-i%2),y-6-i*3,AM))},
CANT=[ // cinco voces: [x, y, ancho, alto, color, nariz, detalle]
{x:206,w:21,h:27,c:k4,n:RS,k:0},{x:233,w:14,h:51,c:qr,n:qn,k:1},{x:267,w:34,h:56,c:k9,n:RS,k:2},{x:300,w:20,h:43,c:q0,n:q6,k:3}];
let can=(i,b)=>SP('can'+i+b,100,146,50,144,()=>{let {w,h,c,n,k}=CANT[i],p=mix(c,qu,.55),y=k==1?-h*2+4:-h*2+w*.95,s=k==2?1.5:k==1?1.1:1;
F(LD,q=>{E(q*w*.45-8,-6,16,7,p)});
if(k==1){pel(0,-24,14,22,c,2,4);pel(0,-60,7,28,c,3,4);pel(0,y+4,18,17,c,4,4)}else pel(0,-h,w,h,c,i+2,5+k%3);
F(LD,q=>ore(q*(k==1?14:w*.8),y,q,k==3?9:9+4*s,p));E(-13*s,y-8*s,26*s,25*s,p);E(-10*s,y-7*s,14*s,10*s,lt(p,.2));
let m=b?13*s:4*s;E(-7*s,y+9*s,14*s,m,kf);if(b){E(-4*s,y+15*s,9*s,6*s,k2)}R(-4*s,y+9*s,3*s,2*s,BL);EE(RS,-13*s,y+4*s,6*s,4*s,7*s,y+4*s,6*s,4*s);
F(LD,q=>{let X=q*7*s;if(b||k==3)TL([[X-3*s,y],[X,y-3*s],[X+3*s,y]],qw,s>1?2:1);else ojo(X,y-1,3*s,-1,0)});nar(0,y-1,11*s,11*s,n);
if(k==0){F(LD,q=>{TC([q*13,y-6,q*20,y+2,q*21,y+14],qb,5);E(q*21-3,y+12,7,6,RO)});pel(0,y-11,13,6,qb,4,3);EE(RO,-7,y-20,8,8,0,y-20,8,8);R(-1,y-18,3,4,BL)}
if(k==1){pel(0,y-10,13,6,MA,4,4);seta(-6,y-12,1.2);seta(4,y-13,1.6);R(-9,y+17,18,5,RO);pg(RO,-5,y+18,-12,y+25,-3,y+26)}
if(k==2){E(-26,y-22,52,16,MD);E(-24,y-24,48,14,MU);pas(-23,y-20,46,3);arb(-13,y-20,26);arb(4,y-22,20);D(buho(k3,{a:'o'}),9,y-44);pel(0,y+35,20,13,q3,6,8)}
if(k==3){E(-16,y-15,32,10,MA);R(-20,y-8,40,3,kj);flo(10,y-15,AM);pel(0,y+26,12,20,q3,6,7);if(b)E(-6,y+9,12,11,kf)}
let Y=k==1?-26:y+(k==2?56:k==3?46:26),q=k==2?15:10;R(-q-1,Y-1,q*2+2,q+2,kj);R(-q,Y,q*2,q,BL);R(-1,Y,1,q,kd);N(3,j=>R(-q+2,Y+2+j*3,q*2-4,1,kd));N(4,j=>R(-q+3+j*(q*.45),Y+2+(j*5)%6,2,2,IN));F(LD,z=>E(z*q-3,Y+q-6,7,7,p))});
SK.fondo=w=>{
bosque(w,31,x=>PE(SK,x));abe(8,2,112,kc,5);abe(146,0,96,kc,7);
let X=74;N(13,i=>{E(X-62+i*9.6,-7,11,9,i%2?q0:q1);R(X-60+i*9.6,-6,5,1,NI)});
R(X-58,-32,116,26,M2);for(let i=0;i<10;i++){let x=X-56+i*11.4;if(abs(x+5-X)<14)continue;E(x+1,-28,9,12,LU);R(x+1,-22,9,10,LU);R(x+1,-14,9,8,kj);R(x+4,-14,1,8,M2);R(x-1,-32,3,26,ki)}R(X+56,-32,3,26,ki);
tej(X,92,134,-50,-32);R(X-42,-62,84,12,kj);N(8,i=>{R(X-40+i*10.6,-62,2,12,ki);E(X-36+i*10.6,-59,5,6,LU)});tej(X,60,100,-80,-63);F(LD,s=>dra(X+s*46,-62,s));
// frontón y portal tallado
R(X-15,-44,30,38,MA);for(let x=X-14;x<X+15;x+=4)R(x,-44,1,38,kj);pg(MA,X-20,-42,X,-66,X+20,-42);pg(ki,X-14,-43,X,-60,X+14,-43);TL([[X-21,-41],[X,-67],[X+21,-41]],kh,3);R(X-10,-34,20,28,qw);E(X-10,-41,20,16,qw);R(X-7,-32,14,26,LU);E(X-7,-38,14,13,LU);TC([X-9,-8,X-13,-16,X-8,-24,X-13,-32,X-7,-39,X,-42,X+7,-39,X+13,-32,X+8,-24,X+13,-16,X+9,-8],qi,1);D(ra(kd,{go:RO}),X-8,-22);E(X-3,-55,6,6,LU);
R(X-26,-90,52,10,kj);N(6,i=>E(X-23+i*8,-88,5,6,LU));tej(X,18,64,-114,-90);F(LD,s=>dra(X+s*30,-89,s));R(X-9,-123,18,9,kj);F([-6,0,6],a=>R(X+a-1,-121,2,5,LU));tej(X,8,26,-134,-123);F(LD,s=>dra(X+s*12,-122,s*.7));tej(X,1,12,-147,-135);R(X,-150,1,5,AM);pg(AM,X+1,-150,X+6,-149,X+1,-147);
far(X-30,-26);far(X+30,-26);R(X-14,-4,28,4,q0);R(X-11,-6,22,2,qd);
// luna de utilería, pintada y con palo
R(323,-114,3,104,M2);E(306,-144,37,37,M1);E(308,-142,33,33,q5);E(311,-139,20,18,BL);EE(qu,330,-136,6,6,312,-119,7,5);F([317,329],x=>TL([[x-3,-126],[x,-124],[x+3,-126]],MA,1));TC([319,-119,324,-116,330,-119],MA,1);EE(RS,313,-122,5,3,331,-122,5,3);L(324,-150,324,-143,M1);
// cartel
R(142,-50,3,50,M2);R(118,-62,50,19,M1);R(120,-60,46,15,B2);txt('STILLE!',143,-58,AM,1,.5);txt('TROLL SOVER',143,-51,BL,1,.5);
// tarimas del coro y banderín
F([[186,322,-20]],([a,b,y])=>{R(a,y,b-a,8,MA);R(a,y,b-a,2,kh);for(let x=a+6;x<b;x+=14)R(x,y+2,1,6,M2)});
F([186,320],x=>{R(x,-84,3,72,M2);E(x-1,-87,5,5,M1);far(x+1,-76)});TC([188,-82,222,-74,253,-72,290,-74,321,-82],qi,1);
abd(388,-10,128,6,4);abd(372,-10,104,5,7);
hel(6,1,1.2);hel(170,-10);hel(370,-11,1.1);seta(182,-11,1.1);pas(174,-11,226,4);N(6,i=>flo(10+i*22,-3,[BL,k7][i%2]))};
SK.piso=(w,h)=>sue(w,h,17,[[76,40,96,40,(x,y)=>{N(4,i=>{R(x-32+i*4,y-20+i*3,3,20-i*3,[q3,qd][i%2])});R(x-33,y-8,20,8,M1);R(x-33,y-8,20,2,BL);D(ra(kd,{top:RO}),x-14,y-16);N(3,i=>D(ra([qe,qg,q2][i],{ca:1,top:[AZ,RO,k9][i]}),x+2+i*12,y-16));nota(x+6,y-27,AM,0);nota(x+22,y-25,BL,1)}],
[244,44,84,38,(x,y)=>{E(x-30,y-18,30,18,k6);E(x-34,y-14,16,13,k3);E(x-35,y-9,6,5,IN);R(x-28,y-9,4,1,IN);E(x-26,y-17,6,6,k3);E(x-24,y-6,34,7,AZ);N(5,i=>R(x-20+i*6,y-4,2,2,BL));txt('Z',x-14,y-27,NI);txt('Z',x-7,y-30,NI);R(x+16,y-10,12,10,M1);R(x+19,y-16,4,6,LU);E(x+12,y-22,18,18,'#ffd88028')}],[344,86,70,34,(x,y)=>{N(5,i=>seta(x-24+i*12,y,1+i%2*.6,i%3?RO:qf))}]]);
let direc=n=>md('dir'+n,40,46,()=>{g.translate(0,46);R(8,-12,20,12,M1);E(8,-15,20,6,q2);E(13,-14,10,3,M1);R(8,-9,3,9,MA);D(flipX(mic(BL,{top:ql,sb:k1,up:n,f:X=>{R(X-3,-14,7,3,RO)}})),3,-47);tl(q5,1,n?27:27,n?-31:-22,n?35:37,n?-42:-20)});
SK.vivo=(w,t)=>{let c=fl(t*2.4);D(can(2,(c>>1)%2),217,-164);D(can(1,c%2),183,-164);D(can(3,(c+1>>1)%2),250,-163);D(can(0,(c+1)%2),156,-164);D(direc(c%2),162,-57);
N(5,k=>{let u=(t*.3+k/5)%1,x=214+k*28+sin(u*7+k)*6;D(canto(k%2?2:0,[AM,BL,k7,'#a8e8d0',BL][k]),x,-92-u*42)});
let q=t%4;D(pie(q<2.4?1:0),106,-32);D(SP('almohada',42,10,-104,38,()=>{E(107,-38,36,9,qx);E(107,-38,35,7,BL);RR(BL,105,-37,4,3,141,-37,4,3);F([116,124,132],x=>R(x,-36,2,2,RO))}),104,-38)};
SK.piezas=[{x:325,f:()=>S(60,56,()=>{
R(2,28,56,28,qc);R(2,28,56,3,qb);R(6,36,30,16,qq);R(0,24,60,4,kk);R(0,24,60,2,CR);N(9,i=>R(7+i*3,38,2,6,CR));N(6,i=>R(9+i*4,38,1,4,IN));R(7,46,28,3,'#5ab0a8');E(40,34,15,17,k5);N(3,i=>R(41,38+i*4,13,1,qo));
N(7,i=>{let y=8+abs(i-3)*2;R(23+i*5,y,4,24-y,AM);R(23+i*5,y,1,24-y,q5);R(24+i*5,19,2,2,qq)});R(19,0,40,5,k5);R(19,0,40,2,CR);RR(kk,20,5,3,19,56,5,3,19)}),pl:[[0,60,32],[19,59,56]]}];
SK.obst=[OB.queso(100),OB.far(30),OB.tro(250)];
BER.esc.stavkirke=SK;
/* == LA LUZ: con la aurora, una noche azul tiñe decorado; ventanas y faroles quedan encendidos == */
let luz=0,lej=BER.lejos,up=215,ly=405;if(lej)BER.lejos=(a,u,av)=>{luz=clamp((av-.6)/.2,0,1);lej(a,u,av)};
F(Object.values(BER.esc),(e,k)=>{let v=e.vivo,W=e.w+48;e.vivo=(w,t)=>{let l=me('luz'+k,()=>draw(W,ly,()=>{g.translate(24,up);e.fondo(w);F(e.piezas||[],p=>{let q=p.f();D(q,p.x,1-q.height-PE(e,p.x+20))});N(4,i=>v(w,i*1.7));
N(w,x=>R(x,3-rd(PE(e,x+.5)),1,ly,BL));let d=g.getImageData(0,0,W,ly).data;enc(()=>R(-24,-up,W,ly,'#3230a4'));g[GC]='destination-out';N(W*ly,i=>{let j=i*4;if(d[j]>235&&d[j+1]>180&&d[j+1]-d[j+2]>(d[j+1]>249?9:45)&&d[j+3]>200)P(i%W-24,fl(i/W)-up,k1)});g[GC]='source-over'}));
v(w,t);if(luz>.02){let o=g.globalAlpha;g.globalAlpha=o*luz*(k==1?.13:.23);D(l,-24,-up);g.globalAlpha=o}}});
}
camino(22, { st: 'trols', say: ['TROLLSKOGEN', 'TROLLSKOGEN', 'TROLLSKOGEN'], cartel: ['TROLL', '#2f5a58', '#ffc870', '#d8453a'], base: '#2f5a58', bajo: '#2a3a40',
  salida: () => RK.salida({ wall: '#a8443a', line: '#883430', cap: '#7aa04a', capS: '#5a7a3a', frame: '#f4e8d0', door: '#5a4a50', plain: 1 }),
  inicio: 'funicular', final: 'preikestolen', mazo: ['piedras', 'puente', 'hongos', 'cabana', 'cascada', 'stavkirke'], foto: ['piedras', 20], ...BER });
}
