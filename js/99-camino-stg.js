'use strict';
/* ============ Santiago: esquí en los Andes ============ */
{
const STG = { esc: {} };
/* Santiago, parte A: lejos, esquíes, nevada, cumbre, mirador y cola */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),N=(n,f)=>{for(let i=0;i<n;i++)f(i)},E=EB,PI2=PI*2,LD=[-1,1],BL='#ffffff',
par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k),
cj=f=>(c,...l)=>{for(let i=0;i<l.length;i+=4)f(l[i],l[i+1],l[i+2],l[i+3],c)},Rs=cj(R),Es=cj(E),
md=(k,w,h,f)=>memo(k,()=>draw(w,h,f)),D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),al=v=>{g.globalAlpha=v},
hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)},
sua=v=>{v=clamp(v,0,1);return v*v*(3-2*v)},md0=(a,b)=>((a%b)+b)%b,
// ruido suave que se repite en x cada p celdas
vn=(x,y,p,s)=>{const i=fl(x),j=fl(y),a=sua(x-i),b=sua(y-j),h=(m,n)=>hs(md0(m,p),n+s);return(h(i,j)*(1-a)+h(i+1,j)*a)*(1-b)+(h(i,j+1)*(1-a)+h(i+1,j+1)*a)*b},
RO='#d8413c',AM='#f4c23c',AZ='#3a62b0',CR='#fff2dc',LU='#ffd070',MA=['#d09a5c','#a87444','#7c5238','#54384a'],
NI=['#ffffff','#e4ecfc','#b8c8ec','#90a2d8','#6c78b8'],NO=['#dfe4ff','#aab2ea','#7e88cc','#5c64ac','#40468a'],
RK2=['#a49cbc','#7c7aa8','#5c5a8c','#444270'],
som=(c,k=.28)=>mix(c,'#3a3a78',k);
/* lejos: cordillera en capas, mar de nubes que sube y, cuando se abre, la ciudad */
// mapa de caras de una sierra: 1 a 4 nieve de luz a sombra, 5 y 6 roca, 7 hielo
const sierra=(Q,hh,pk,sd,ro=.7)=>{const m=new Uint8Array(Q*hh);N(Q,x=>{let h=0,d=0,A=1;for(const [a,b,w,e=1.1] of pk){const dx=md0(x-a+Q/2,Q)-Q/2,v=b*(1-(abs(dx)/w)**e);if(v>h){h=v;d=dx;A=b}}
h+=(vn(x/8,0,Q/8,sd)-.4)*9+(vn(x/2,1,Q/2,sd)-.5)*4;const T=max(0,rd(hh-h));
for(let y=T;y<hh;y++){const j=y-T,k=(vn(j/11,3,99,sd+A)-.5)*20*min(1,j/24),lz=d<k,s=sin((d+(lz?1:-1)*j*.62)/5.5+vn(x/14,j/14,Q/14,sd+5)*7),r=vn(x/5,j/3,Q/5,sd+9)*.62+vn(x/2,j/2,Q/2,sd+3)*.38+min(.12,j/900);
let c=lz?(s>.55?3:s>-.25?1:2):(s>.6?2:s>-.35?3:4);if(j<2)c=lz?1:2;else if(r>ro&&j>4)c=lz?5:6;else if(A>90&&j>16&&vn(x/20,(j+d*.2)/5,Q/20,sd+7)>.74)c=7;m[y*Q+x]=c}});return m},
pinta=(m,Q,hh,q,y1)=>draw(Q,y1,()=>{N(hh,y=>{let x=0;while(x<Q){const c=m[y*Q+x];let e=x+1;while(e<Q&&m[y*Q+e]===c)e++;if(c)R(x,y,e-x,1,q[c-1]);x=e}});R(0,hh,Q,y1-hh,q[1])}),
velo=(q,c,k)=>q.map(v=>mix(v,c,k)),
DIA=['#ffffff','#e2ebfc','#b0c0ea','#8a9ad2','#a096b4','#7474aa','#98dcf4'],
TAR=['#ffe8d4','#ffc6b4','#c08cc0','#8068b0','#c47c88','#68558e','#f0b0dc'],
abeto=(x,y,h,q)=>{N(h,j=>{const u=j/h,a=h*.24*u*(.55+.45*((j%6)/6));R(x-a,y-h+j,a*2+1,1,j%6<2?q[0]:j%6<4&&u>.2?q[1]:q[2])});R(x,y-1,1,2,q[2])},
// el banco de nubes
nube=(w,h,sd,c)=>draw(w,h,()=>{c=[c[0],mix(c[0],c[1],.5),c[1],mix(c[1],c[2],.5),c[2],mix(c[2],'#8c60a8',.3)];N(6,j=>{const m=ce(w/40);N(m,i=>{const x=(i+hs(i,sd+j)*.6)*w/m,r=36+hs(i,sd+j+7)*42,y=10+j*23+hs(i,sd+j+3)*14;for(const d of[-w,0,w]){E(x+d-r/2,y,r,r*.6,c[j]);E(x+d-r*.36,y+1,r*.6,r*.26,lt(c[j],.3))}});R(0,27+j*23,w,h,c[j])})}),
condor=(n,k)=>md('co'+n+k,46*k,26*k,()=>{const a=[-7,-3,1,-3][n]*k,c='#2c2a48',s='#e8ecf8',X=23*k,Y=13*k;for(const d of LD){pg(c,X,Y-2*k,X+d*10*k,Y+a*.5-2*k,X+d*19*k,Y+a,X+d*17*k,Y+a+4*k,X+d*8*k,Y+4*k,X,Y+3*k);pg(s,X+d*5*k,Y+a*.3-k,X+d*12*k,Y+a*.6-k,X+d*12*k,Y+a*.6+k,X+d*5*k,Y+a*.3+k);N(4,i=>tl(c,max(1,k*.8),X+d*(17+i*.4)*k,Y+a+i*1.2*k,X+d*(22-i)*k,Y+a+(i*2-2)*k))}pg(c,X-2*k,Y+2*k,X+2*k,Y+2*k,X+4*k,Y+8*k,X-4*k,Y+8*k);E(X-2.5*k,Y-3*k,5*k,7*k,c);R(X-2*k,Y-3*k,4*k,1.6*k,s);R(X-k,Y-5*k,2*k,2*k,'#c87878')});
// Santiago desde la montaña, de noche; hz = horizonte, q = escala
const ciudad=(A,B,hz,F,q)=>draw(A,B,()=>{const X=A/2,hd=F-hz+16;
for(const [h,c,s] of[[15,'#8a5a8c',3],[9,'#5c4078',8]])N(A,x=>{const v=(h*.45+h*vn(x/26,0,99,s)+vn(x/4,0,199,s)*2)*q**.6;R(x,hz-v,1,v+2,c)});
N(B-hz,j=>{const u=min(1,j/hd);R(0,hz+j,A,1,u<.25?mix('#c0705c','#5c3c6c',u*4):mix('#5c3c6c','#262450',min(1,(u-.25)*1.7)))});
const LZ=['#ffd070','#ffb648','#fff0c0','#ffc860','#ff9a50'],pt=(x,v,i)=>{const y=hz+v*hd,k=v>.62?2:1,c=i%29==0?'#8ae8ff':i%37==0?'#ff6a60':LZ[i%5];R(x,y,k,1,c)};
// manzanas: calles que se juntan en el horizonte y otras que las cruzan
N(46,r=>{const v=((r+1)/46)**1.75,sp=1.6+v*9;N(A/sp,i=>{if(hs(i,r)>.3)R(i*sp+hs(r,2)*sp,hz+v*hd,v>.5?2:1,1,LZ[(i*3+r)%5]+(r%6==0?'':hs(i,r+50)>.5?'c0':'70'))})});
N(33,i=>{const a=(i-16)*(i%4?1:1);N(70,j=>{const v=(j/70)**1.5,x=X+a*(5+v*64*q**.5);if(x>0&&x<A)pt(x,v,i%4?j+i:2)})});
N(A*1.1,i=>{const v=hs(i,1)**1.6;pt(hs(i,2)*A,v,i)});
// el Mapocho
let px=0,py=0;N(120,j=>{const u=j/119,v=u**1.6,x=X-A*.2+(u*.52+sin(u*9)*.05*(.4+u))*A,y=hz+2+v*hd,w=2+v*20;R(x-w/2-1,y,w+2,ce(hd/60)+1,'#2c2858');R(x-w/2,y,w,ce(hd/60)+1,j%3?'#4c62a8':'#6a84c4');if(j%4==0)R(x-w*.2+sin(j)*w*.2,y,1+w*.24,1,j%8?'#ffd890':'#b8d0ff');if(j%23==12){R(x-w,y-1,w*2,1+v*2,'#8a6078');N(5,i=>R(x-w+i*w/2.2,y-1-v,1,1,BL))}px=x;py=y});
// cerro San Cristóbal con la Virgen, funicular y antenas
{const cx=X-A*.2,b=hz+15*q,h=34*q**.7,w=66*q**.4;for(let i=-w;i<w;i++){const z=h*(.5+.5*cos(i/w*PI))*(.94+vn(i/5+40,0,99,4)*.12)+1;R(cx+i,b-z,1,z,i<0?'#3a3c6c':'#2c2c58');P(cx+i,b-z,'#6a6aa0');if(md0(i,5)<1&&z>8)R(cx+i-2,b-z*.6-hs(i)*z*.3,4,2,'#46507e')}
N(26,i=>{const u=i/26;P(cx+sin(u*13)*w*.55*(1-u*.8),b-2-u*(h-6),LU)});N(12,i=>P(cx+3+i*3.6,b-h+3+i*h/16,i%3?'#ffe8a0':'#ff8070'));
const y=b-h,k=q>1.2?1.6:1.15;for(const [r,a] of[[15,'1c'],[10,'2c'],[6,'48']])E(cx-r*k,y-6*k-r*k,r*2*k,r*2*k,'#fff4d0'+a);R(cx-3*k,y-1,6*k+1,3,'#c8c4e0');pg(BL,cx-2.4*k,y,cx-1.2*k,y-9*k,cx+1.2*k,y-9*k,cx+2.4*k,y);tl(BL,1,cx-4*k,y-5*k,cx,y-8*k,cx+4*k,y-5*k);E(cx-1.2*k,y-12*k,2.6*k,3*k,BL);R(cx,y-6*k,1,6*k,'#c8c8f0');R(cx+w*.26,y-9,1,18,'#8a80b0');R(cx+w*.26-1,y-10,2,2,'#ff5a50')}
// Sanhattan: la torre Costanera y las vecinas
{const b=hz+17*q,z=q**.75,to=(x,w,h,c,s)=>{x=rd(X+x*z);w=rd(w*z);h=rd(h*z);R(x,b-h,w,h,c);R(x,b-h,1,h,lt(c,.3));R(x+w-2,b-h,2,h,dk(c,.25));N(h/3-1,j=>N((w-2)/2,i=>{if(hs(i+x,j+s)>.42)P(x+1+i*2,b-h+2+j*3,hs(i,j+x)>.75?'#a8e0ff':'#ffd888')}));return[x,b-h,w,h]};
E(X+4*z,b-40*z,90*z,50*z,'#ffc06818');to(8,12,26,'#4a4684',1);to(82,11,22,'#4a4684',2);to(20,10,34,'#565090',3);to(72,11,31,'#504a8c',4);to(30,9,25,'#443f7c',7);
{const [x,y,w]=to(60,10,46,'#4a68a4',5);pg('#4a68a4',x,y,x+w,y-6*z,x+w,y+2,x,y+2);tl('#c8f0ff',1,x,y-1,x+w-1,y-6*z)}
{const w=13*z,h=74*z,x=X+42*z,c=['#a8d0f4','#6c98d8','#4a70b8','#34508c'];N(h,j=>{const u=j/h,a=w*(.36+.16*min(1,u*1.6)),l=x+w/2-a,n=a*2;N(4,i=>R(l+n*i/4,b-h+j,ce(n/4),1,c[i]));if(j%3==1&&j>9)N(n/2,i=>{if(hs(i,j)>.5)P(l+1+i*2,b-h+j,'#ffe8a8')})});N(5,i=>R(x+w*.17+i*w*.16,b-h-5*z+abs(i-2)*z,1,6*z,'#fff4d0'));R(x+w*.14,b-h,w*.74,2,'#fff0c0');R(x+w/2,b-h-9*z,1,6*z,'#c8c4e0');R(x+w/2-1,b-h-10*z,2,2,'#ff5a50');E(x-4*z,b-h-10*z,22*z,18*z,'#fff0c020')}
to(38,28,7,'#6c5890',6);R(X+38*z,b-7*z,28*z,1,'#fff0c0')}
// faldeos nevados que enmarcan el valle
for(const [d,w,h,s] of[[-1,A*.3,46*q,2],[1,A*.27,56*q,6]])N(w,i=>{const x=d<0?i:A-1-i,u=1-i/w,z=h*u**1.25*(.86+vn(i/9,0,99,s)*.3)+1,y=F+8-z;for(let j=0;j<z+B-F;j+=2){const n=vn(i/6+j*.12*1,j/5,99,s+1),t2=sin((i-j*.7)/5+vn(i/9,j/9,99,s)*6);R(x,y+j,1,2,n>.72?RK2[3]:j<2?NO[0]:t2>.3?NO[3]:t2>-.4?NO[2]:NO[1])}});
});
const QF=640;
STG.lejos=(F,u,av)=>{const v=H>W,id=W+'x'+H,es=v?1.5:1,hz=F-(v?112:66),A=W+44,cap=(k,f)=>memo(k+id,f),pone=(c,Q,o,y)=>{for(let x=-md0(rd(o),Q);x<W;x+=Q)D(c,x,y)},hl=rd(132*es),hm=rd(74*es);
const est=(n,y1,f)=>N(n,i=>f(rd(hs(i,51)*W),rd(hs(i,52)**1.15*y1),i)),
ci=[['#4c96dc','#6cb0ea','#8ac8f0','#b8e0f8','#e4f2fc','#fce8d8'],['#5a5ab0','#8e70bc','#cc84b8','#f89c9c','#ffc08c','#ffe0a4'],['#16163e','#22245c','#383a80','#5c509a','#a8649c','#f08c70','#ffc070']].map((q,n)=>cap('ci'+n,()=>draw(W,H,()=>{const h=n>1?hz+2:F-24;GRAD(0,0,W,h,q,q.length*4);R(0,h,W,H,q[q.length-1]);
if(n<2)N(v?7:4,i=>{const c=n?['#d880a8','#ffb0a0','#ffe0b8']:['#c4dcf4','#e8f2fc',BL],x=hs(i,3)*W-36,y=(v?30+i*H*.075:12+i*17),w=44+hs(i,4)*60;E(x,y+2,w,7,c[0]);E(x+3,y,w-8,7,c[1]);E(x+w*.2,y-3,w*.5,6,c[2])}); // lenticulares
if(v&&n<2){const c=n?['#e890a8','#ffc0a4','#ffe4c4']:['#c8def4','#ecf4fd',BL],x=rd(W*.4),y=rd(H*.27);c.forEach((k,j)=>{const o=j*2;E(x-50+o,y-22+o,92-o*2,40-o*2,k);E(x+14+o,y-34+o,46-o*2,38-o*2,k);for(const a of[20,42])pg(k,x+a+o,y-24,x+a+7,y-44+o*2,x+a+15-o,y-24);tl(k,9-o,x-44,y+6,x-62,y-4,x-60,y-20,x-50,y-26);E(x-66+o,y+12+o,140-o*2,12-o,k)});const s=n?'#b0709c':'#98b4d8';tl(s,1,x+25,y-16,x+28,y-14,x+31,y-16);tl(s,1,x+42,y-16,x+45,y-14,x+48,y-16);R(x+36,y-12,2,1,s)}
if(n>1){N(v?420:240,i=>{const x=hs(i,7)*W,y=hz*.62-x*(v?.8:.24)+(hs(i,8)+hs(i,9)-1)*(v?52:26);if(y<hz*.85)R(x,y,i%5?1:2,1,['#8c8cd860','#c8b8f050','#e8d8ff80'][i%3])});est(v?170:100,hz*.86,(x,y,i)=>{P(x,y,i%3?'#b8c4ff':BL);if(i%11==0)Rs('#e8f0ff',x-1,y,3,1,x,y-1,1,3)});const x=rd(W*.76),y=rd(hz*(v?.3:.26));for(const [a,b] of[[0,-9],[1,9],[-6,1],[6,-2]])Rs(BL,x+a-1,y+b,3,1,x+a,y+b-1,1,3)}})));
// capas de montaña
const PK=[[330,122*es,150,.95],[352,112*es,120,1],[60,84*es,110],[150,96*es,96],[232,70*es,80],[470,92*es,100],[560,78*es,92],[12,66*es,70]],PM=[[40,62*es,90],[130,44*es,80],[215,72*es,100],[330,40*es,80],[420,66*es,110],[530,52*es,90],[600,42*es,70]],
L=cap('sie',()=>[sierra(QF,hl,PK,3,.74),sierra(QF,hm,PM,11,.68)]),
cap2=n=>cap('mo'+n,()=>[pinta(L[0],QF,hl,velo([DIA,TAR][n],['#a8d4f4','#f8a0a8'][n],.3),hl+40),pinta(L[1],QF,hm,velo([DIA,TAR][n],['#9cbcec','#b478b0'][n],.26),hm+60),
draw(QF,150,()=>{const q=n?['#ffd8cc','#c498cc','#8468ac']:['#ffffff','#d4e0f8','#a4b8e6'],y=x=>20+sin(x/QF*PI2*2)*8+sin(x/QF*PI2*5+1)*4;N(QF,x=>{const Y=y(x);R(x,Y,1,150,q[1]);N(6,j=>R(x,Y+16+j*9+vn(x/9,j,71.2,4)*9,1,150,mix(n?'#8c68ac':'#7c94d8',n?'#38285c':'#30407c',j/5)));R(x,Y,1,2,q[0]);const k=vn(x/12,0,53.3,2);R(x,Y+5+k*10,1,3+k*4,q[2]+'90')});
N(34,i=>{const x=8+i*18+hs(i,2)*9;if(x<QF-8)abeto(rd(x),rd(y(x))+3,12+rd(hs(i,3)*15),n?['#e8b0c0','#6c5080','#4c3c70']:['#f4f8ff','#5c84a0','#3c5c88'])});
// Farellones: casitas en A
N(9,i=>{const x=250+i*15+hs(i)*5,Y=rd(y(x))+3,c=['#c85a50','#d89c48','#7c5a50'][i%3];pg(n?mix(c,'#7a5090',.35):c,x-6,Y,x,Y-12,x+6,Y);tl(q[0],2,x-7,Y,x,Y-13,x+7,Y);Rs('#ffe08c',x-2,Y-5,4,3)})})]),
mo=[0,1].map(cap2),cy=cap('sant',()=>ciudad(A,H,hz,F,v?1.55:1)),NQ=520,
nb=[['#e8a0b8','#d890b8','#b87cb4'],['#ffd0b8','#f4b0bc','#d494c0'],['#7c70c0','#5e54a4','#443e88'],['#a090d4','#7c70bc','#5a509c']].map((c,i)=>cap('nb'+i,()=>nube(NQ,max(190,H-F+240*es),i%2*30+3,c)));
N(4,n=>{condor(n,1)});
const pi=md('pi',QF,44,()=>{N(70,i=>{const x=6+i*9+hs(i,2)*5;if(x<QF-8)abeto(rd(x),43,14+rd(hs(i,3)*24),['#7c88c8','#343c74','#262a5c'])})});
const sol=md('sol',92,92,()=>{for(const [r,a] of[[46,'16'],[31,'24'],[20,'40']])E(46-r,46-r,r*2,r*2,'#fff4c8'+a);E(35,35,22,22,'#fffbe4')}),
s1=sua((av-.2)/.28),s2=sua((av-.62)/.2),sube=sua((av-.34)/.28),abre=sua((av-.67)/.17);
if(s2<1){if(s1<1)D(ci[0],0,0);if(s1>0){al(s1);D(ci[1],0,0)}al(1);
// nunca hay dos soles
if(s1<.45){al(1-s1/.45);D(sol,W*.3-46,(v?H*.12:26)-46)}if(s1>.55){al((s1-.55)/.45);D(sol,W*.7-46,F-76*es-46)}al(1)}if(s2>0){al(s2);D(ci[2],0,0);al(1)}
if(av<.65){const cp=(i,o,y)=>{if(s1<1)pone(mo[0][i],QF,o,y);if(s1>0){al(s1);pone(mo[1][i],QF,o,y);al(1)}};
cp(0,u*.03+(v?230:130),F-hl-8*es);if(av<.62){N(v?3:2,i=>{const x=md0(t*(7+i*3)+i*190+60-u*.06,W+120)-60;D(condor(fl(t*1.5+i*1.7)%4,1),x,F-(v?196:128)+i*(v?42:26)+sin(t*.5+i)*5)})}
if(sube>0)pone(nb[1],NQ,u*.05+t*2,F-sube*78*es);cp(1,u*.09,F-hm-2);cp(2,u*.2,F-26)}
else{D(cy,rd((W-A)/2+(1-abre)*16),0);N(9,i=>{if(sin(t*(1.6+i*.2)+i*2)>.3){const x=rd(hs(i,61)*W),y=rd(hs(i,62)*hz*.6);Rs(BL,x-1,y,3,1,x,y-1,1,3)}});N(12,i=>{if(sin(t*2+i*1.9)>.2)R(hs(i,71)*W,hz+8+hs(i,72)*(F-hz-12),2,1,'#fffbe0')});pone(pi,QF,u*.16,F-26)}
// el mar de nubes sube, tapa y se abre
if(sube>0&&abre<1){const y=F+20-sube*(v?248:176)+abre*(F+190),q=sua((av-.6)/.12);for(const [i,o,z] of[[1,u*.1+t*3,0],[0,u*.18+t*5+90,46*es]]){if(q<1){al(min(1,sube*3));pone(nb[i],NQ,o,y+z)}if(q>0){al(q);pone(nb[i+2],NQ,o,y+z)}}al(1)}};
/* los esquíes, inclinados según la bajada (0 a 4) */
const ESQ=[-7,-3,0,3,7,11],esqui=n=>memo('esq'+n,()=>S(32,20,()=>{const a=ESQ[n];for(const [d,c,l] of[[-3,'#a82838','#d85a58'],[0,'#e83c40','#ff9080']]){const p=(x,y=0)=>[x+3-d,10+d+a*(x-13)/26+y];for(let x=0;x<23;x++){const [X,Y]=p(x);R(X,Y,1,2,c);R(X,Y,1,1,x%9==4?AM:l)}const [X,Y]=p(23);R(X,Y-1,1,2,c);R(X+1,Y-3,1,3,c);R(X+2,Y-4,1,2,l)}}));
STG.tras=(x,y,c)=>{const p=c.gr===undefined?c.y<1:c.gr,m=p?clamp((elev(dist-10)-elev(dist+10))/20,-.3,.6):-.32,n=m<-.25?0:m<-.08?1:m<.08?2:m<.22?3:m<.4?4:5;N(6,esqui);D(esqui(n),x-(c.slide>0?14:16),y-10);
if(p)N(5,i=>{const q=(t*2.6+i/5)%1;R(x-13-q*17,y-1-m*(-13-q*17)*-1-sin(q*PI)*(3+i%3*2),q<.5?3:2,2,i%2?BL:'#cfe0ff')})};
STG.frente=(F,u,av)=>{N(30,i=>{const k=i%3,y=md0(i*61+t*(13+k*8),H+10)-5,x=md0(i*97.3-u*(.3+k*.35)+sin(t*.8+i)*9-t*6,W+6)-3;R(x,y,k?1+(k>1):1,k>1?2:1,k>1?'#ffffffd0':'#f0f6ffb0')})};
/* viste(id, escena): vetas de hielo que cosen los pisos y la luz del momento (silueta horneada). sil: gigante que dibuja vivo; lu: ventanas que siguen encendidas */
let AV=0;{const f=STG.lejos;STG.lejos=(F,u,av)=>{AV=av;f(F,u,av)}}
const veta=(h,X,d)=>{for(let y=4;y<h;y++){const n=rd(2+vn(y/17,d+2,99,7)**2*26*min(1,y/30)+vn(y/3,d+5,99,7)*3),c=mix(mix('#cddcfa','#6478c0',min(1,y/110)),BL,hs(y>>2)*.14),x=d>0?X:X-n;R(x,y,n,1,c);P(d>0?x+n:x-1,y,mix(c,'#f4fcff',.35));if(n>7&&y%3)P(d>0?x+n-3:x+3,y,mix(c,BL,.4))}},
silueta=(id,e,c)=>cache('camT'+z+'luz'+id+c+(H-GY),()=>{let b=0;for(let x=0;x<e.w;x+=4)b=max(b,-perfilE(e,x));const T=SC.get('camT'+z+id),up=T?T.up:150,h=max(130,H-GY+90),cv=draw(e.w+48,up+b+h,()=>{if(T)D(T,0,0);g.translate(24,up);if(!T)e.fondo(e.w);if(e.sil)e.sil();for(const p of e.piezas||[]){const q=p.f();D(q,p.x,1-q.height-perfilE(e,p.x+q.width/2))}
g.globalCompositeOperation='source-atop';R(-24,-up,e.w+48,up+b+h,c);g.globalCompositeOperation='source-over';for(let x=-24;x<e.w+24;x++){const y=-rd(perfilE(e,x+.5));g.clearRect(x,y,1,b+h);if(x>=0&&x<e.w)R(x,y,1,h,c)}for(const l of e.lu||[])g.clearRect(...l)});cv.up=up;return cv});
STG.viste=(id,e)=>{const p=e.piso,v=e.vivo;e.piso=(w,h)=>{p(w,h);veta(h,0,1);if(!e.hueco)veta(h,w,-1)};e.vivo=(w,t)=>{v(w,t);const a=silueta(id,e,'#f0708c'),b=silueta(id,e,'#342a80'),n=sua((AV-.54)/.26),k=sua((AV-.14)/.3)*(1-n)*.17;if(k>.01){al(k);D(a,-24,-a.up)}if(n>.01){al(n*.33);D(b,-24,-b.up)}al(1)};return STG.esc[id]=e};
/* piezas del camino (y = pie de cada cosa) */
const NA='#e8954a',GR='#6c6890',CE='#f4e6d0',PL='#a8a8c0',
bola=(x,y,w,h,c)=>{E(x,y,w,h,som(c,.3));E(x,y,w*.92,h*.9,c);E(x+w*.1,y+h*.06,w*.55,h*.42,lt(c,.14))},
pelo=(x,y,w,h,c,n,l=4,s=1)=>N(n,i=>{const a=hs(i,s)*PI2,r=hs(i,s+1)**.5*.92,X=x+w/2+cos(a)*r*w/2,Y=y+h/2+sin(a)*r*h/2;L(X,Y,X+(X>x+w/2?1:-1),Y+l,i%3?som(c,.2):lt(c,.25))}),
luz=(x,y,r,c='#ffc060')=>{for(const [k,a] of[[1,'16'],[.65,'22'],[.35,'34']])E(x-r*k,y-r*k,r*2*k,r*2*k,c+a)},
// montoncito de nieve
nv=(x,y,w,h,q=NI)=>{E(x,y-h,w,h*2,q[2]);E(x+1,y-h,w-3,h*1.7,q[1]);E(x+w*.15,y-h,w*.5,h*.7,q[0])},
// michi abrigado: d mira, p campera, g gorro, b bufanda, esp de espaldas, sit sentado, z dormido, br manos, m frazada
michi=(x,y,o={})=>{const d=o.d||1,c=o.c||NA,cl=lt(c,.45),co=som(c,.4),h=o.sit?18:22,T=y-h,p=o.p;if(!o.nc)tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-10,x-d*7,y-12);
if(o.sit){E(x-6,y-9,13,9,p||c);R(x-4,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of[-4,2]){R(x+a,y-5,3,5,som(p||c));R(x+a-1,y-2,5,2,o.bo||'#4a4678')}
if(p){pg(p,x-4,T+9,x+5,T+9,x+7,y-(o.sit?2:5),x-6,y-(o.sit?2:5));R(x-6,y-(o.sit?3:6),13,1,som(p));if(!o.esp)R(x,T+10,1,h-15,CR)}else{R(x-4,T+9,9,h-13,c);E(x-1,T+10,5,6,cl)}
if(o.m){pg(o.m,x-5,T+8,x+6,T+8,x+9,y,x-8,y);N(4,i=>R(x-7+i*4,T+10+i%2,1,h-11,som(o.m,.25)));for(const a of[4,8])R(x-6-a/8,T+8+a,13+a/4,1,lt(o.m,.4))}
E(x-7,T,15,11,c);pg(c,x-7,T+4,x-7,T-4,x-2,T+1);pg(c,x+3,T+1,x+7,T-4,x+7,T+4);P(x-6,T-1,'#f0a0a0');P(x+6,T-1,'#f0a0a0');
if(o.g){R(x-4,T-2,9,4,o.g);R(x-3,T-4,7,2,o.g);R(x-5,T+1,11,2,CR);E(x-2,T-8,5,5,CR)}
if(o.b){R(x-5,T+9,11,2,o.b);R(x-d*4-1,T+10,3,6,o.b)}
if(!o.esp){const e=x+d*2;E(e-3,T+6,7,4,cl);if(o.z)Rs(INK,e-4,T+5,2,1,e+3,T+5,2,1);else Rs(INK,e-3,T+4,1,2,e+3,T+4,1,2);P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co)}
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],som(p||c,.15),2);R(x+m[0]-1,T+m[1]-1,3,3,p?AM:cl)})},
ojos=(x,y,s,q,m,mi=[0,0],ir='#8a5a30')=>{for(const d of LD){const X=rd(x+d*s);if(m)tl(INK,2,X-q*.45,y+1,X-q*.2,y-q*.25,X+q*.2,y-q*.25,X+q*.45,y+1);else{E(X-q/2,y-q/2,q,q*1.08,'#fffbe8');E(X-q*.34+mi[0],y-q*.32+mi[1],q*.68,q*.74,ir);E(X-q*.22+mi[0],y-q*.2+mi[1],q*.46,q*.52,INK);R(X-q*.22+mi[0],y-q*.26+mi[1],max(1,q*.22),max(1,q*.22),BL)}}},
esq=(x,y,h,c)=>{R(x,y-h,3,h,som(c));R(x,y-h,2,h,c);R(x,y-h-2,2,2,c);R(x,y-h*.55,3,3,'#4a4678')},
// el suelo: nieve pisada, hielo y, bien abajo, la roca
nieve=(w,h,s,q=NI,k=['#cddaf6','#b4c4ee','#9aaae0','#7c84c0'],ro=['#7a74a4','#625c90','#4c477c'])=>{R(0,3,w,h,k[0]);N(w,x=>{const a=16+vn(x/22,0,99,s)*9,b=30+vn(x/30,2,99,s)*12,c=46+vn(x/34,4,99,s)*16+vn(x/5,1,99,s)*4;R(x,a,1,h,k[1]);R(x,b,1,h,k[2]);R(x,a,1,1,lt(k[0],.3));R(x,b,1,1,k[0]);R(x,c,1,h,ro[0]);R(x,c-1,1,2,k[0]);if(hs(x>>1,s)>.55)R(x,c,1,3+hs(x>>1,s+1)**3*16,x%3?k[1]:k[0]);R(x,c+26+vn(x/18,6,99,s)*20,1,h,ro[1]);R(x,c+62+vn(x/24,8,99,s)*20,1,h,ro[2])});
N(w/3,i=>R(i*3+1,5,1,4,i%2?k[2]:'#dfe8fc'));N(w*h/150,i=>{const x=hs(i,s)*w,y=12+hs(i,s+1)*(h-12);if(y<34)R(x,y,2+i%4,1,i%2?BL:k[2]);else if(y>74){const e=5+hs(i,s+2)*10;E(x,y,e,e*.6,ro[2]);E(x,y,e-1,e*.5,mix(ro[0],k[3],.4));R(x+2,y+1,e*.4,1,k[2])}});
R(0,0,w,2,q[0]);R(0,2,w,1,q[2]);R(0,3,w,1,q[3])},
cueva=(x,y,w,h)=>{E(x-w/2-3,y-h-3,w+6,h+6,'#463f74');E(x-w/2,y-h,w,h,'#2c2856');E(x-w*.36,y-h+3,w*.72,h*.7,'#3c3868');R(x-w*.38,y-3,w*.76,3,'#7a74a4')},
chin=(x,y,d=1,c='#b8b0d0')=>{tl(som(c),2,x-d*5,y-1,x-d*9,y-4,x-d*8,y-8);E(x-6,y-8,12,8,c);E(x+d*3-4,y-11,9,8,c);for(const a of[-3,3])Es('#e8a8b8',x+d*3+a-2,y-15,5,6);P(x+d*5,y-8,INK);P(x+d*2,y-8,INK);P(x+d*7,y-6,'#d06a7a')},
bandera=(n,w=34)=>md('ban'+n+w,w+2,w*.8,()=>N(w,x=>{const y=3+rd(sin(x/w*7-n/4*PI2)*2*min(1,x/8)),h=rd(w*.6);R(x,y,1,h/2,x<w*.36?AZ:BL);R(x,y+h/2,1,h/2,RO);if(sin(x/w*7-n/4*PI2)>.4)R(x,y,1,h,'#3a3a7828');const s=rd(w*.17),d=abs(x-s);if(d<3)R(x,y+rd(h*.25)-(d<1?2:1),1,d>1?1:3,BL)}));
/* cumbre: el zorro culpeo gigante da la largada con su cronómetro; los michis bajan de la telesilla como pueden */
const CU='#cc7448',GZ='#a89a9c',
zorro=n=>md('zor'+n,100,86,()=>{g.translate(50,84);const c=CU;
for(const d of LD){pg(som(c,.3),d*10,-46,d*39,-83,d*40,-34);pg(c,d*10,-46,d*36,-78,d*36,-34);pg('#f0c0a0',d*18,-46,d*33,-70,d*32,-38);pg('#4c3c50',d*33,-72,d*39,-83,d*39,-68)}
pg(som(c,.25),-40,-26,-30,-50,-14,-58,14,-58,30,-50,40,-26,24,-10,0,-4,-24,-10);pg(c,-37,-28,-28,-49,-13,-56,13,-56,27,-49,34,-28,20,-14,0,-8,-22,-14);E(-20,-56,28,12,lt(c,.16));pelo(-26,-54,52,20,c,20,3,5);
for(const d of LD)pg(CR,d*39,-25,d*22,-30,d*8,-26,0,-14,0,-4,d*24,-9);pelo(-34,-24,68,14,CR,14,3,8);E(-14,-28,28,22,'#fff8ea');E(-14,-14,28,10,CR);
E(-8,-27,16,10,'#3a3050');R(-5,-26,6,2,'#8a84a8');R(0,-17,1,5,'#7a5a60');if(n==2){E(-7,-14,14,9,'#7a2c44');E(-4,-9,8,4,'#f08890')}else tl('#7a5a60',1,-9,-14,-5,-11,0,-13,5,-11,9,-14);
ojos(0,-34,18,14,n==1,[2,1]);if(n!=1)for(const d of LD)tl('#4c3c50',2,d*10,-40,d*18,-43,d*26,-39);
// antiparras en la frente
tl('#4a4678',4,-32,-50,-14,-56,14,-56,32,-50);for(const d of LD){E(d*12-13,-65,26,18,'#4a4678');E(d*12-11,-63,22,14,'#ff9838');pg('#ffd070',d*12-6,-61,d*12,-62,d*12-5,-51,d*12-10,-54)}}),
crono=n=>md('cro'+n,44,50,()=>{const y=n%2;tl(som(CU,.2),11,42,46,28,42,17,32+y);tl(CU,8,42,44,28,40,17,31+y);E(8,26+y,17,15,CU);R(14,0+y,5,5,'#8a84a8');R(12,-1+y,9,3,AM);E(1,3+y,31,30,'#b87c2c');E(2,3+y,29,28,AM);E(5,6+y,23,22,'#fffdf0');N(12,i=>P(16+cos(i*PI/6)*9,17+y+sin(i*PI/6)*9,'#5a5688'));const a=n/8*PI2-PI/2;L(16,17+y,16+cos(a)*8,17+y+sin(a)*8,RO,2);R(16,16+y,2,2,INK);N(3,i=>E(8+i*5,28+y,6,7,lt(CU,.1)))}),
bufa=n=>md('buf'+n,34,30,()=>N(28,x=>{const y=10+sin(x/7-n/4*PI2)*4*x/28-x*.1,c=x%14<4?AM:RO;R(x,y,1,11,som(c));R(x,y,1,9,c);if(x>24)R(x,y+(x%2?1:4),4,2,c)})),
silla=n=>md('sil'+n,34,54,()=>{tl('#5a5890',2,17,0,17,10,28,14,28,33);if(n<3){R(4,31,26,3,'#c23c44');R(4,31,26,1,'#f08078');R(4,22,26,2,'#c23c44');R(3,22,2,12,'#5a5890')}
if(n==1||n==2){michi(10,34,{sit:1,nc:1,c:PL,p:AM,g:RO,br:[[-3,n>1?1:15],[8,14]]});michi(22,34,{sit:1,nc:1,c:NA,p:'#3a9a8c',b:RO});for(const x of[8,20]){R(x-2,34,2,6,'#4a4678');R(x+3,34,2,6,'#4a4678');R(x-5,40,14,2,x>9?AZ:RO);R(x+8,39,2,1,x>9?AZ:RO)}}
if(n>2){R(4,24,26,3,'#c23c44');R(4,15,26,2,'#c23c44');R(3,15,2,12,'#5a5890');const o=n-3;g.save();g.translate(0,58);g.scale(1,-1);michi(16,28,{nc:1,c:CE,p:'#8a58b0',b:AM,br:[[-9-o,20],[9+o,18]]});g.restore();tl(CE,2,15,28,11,22);for(const x of[14,20])E(x-2,45,5,5,BL),R(x-1+o,46+o,2,2,INK);R(4,27,24,2,AM);R(2,26,3,2,AM)}}),
calav=(x,y,c)=>{E(x-15,y-6,13,12,c);R(x-11,y-3,3,3,INK);R(x-15,y+2,4,1,INK);R(x-3,y-1,16,2,c);N(4,i=>R(x+i*3,y-4+i*.7,1,9-i*1.4,c));pg(c,x+11,y,x+17,y-5,x+17,y+5)},
E1={w:380,perfil:[[250,-58,112]],
fondo(w){const py=x=>-rd(perfilE(E1,x));
// lomada de atrás
N(w,x=>{const y=py(x)-10-sin(x/30)*4-vn(x/14,0,99,3)*7-(x>300?0:4);R(x,y,1,12-y+py(x),'#ccd8f4');R(x,y,1,2,BL);if(vn(x/9,3,99,2)>.5)R(x,y+5,1,3,'#b4c4ec')});
// estación de llegada
tl('#5a5890',1,-24,-78,40,-76,76,-76);tl('#7a78a8',1,-24,-84,76,-83);
Rs('#5c5a8c',6,-88,4,90,0,-88,16,3);Rs('#8a88b8',6,-88,1,90);
Rs('#5c5a8c',66,-74,12,76);R(66,-74,4,76,'#8a88b8');N(6,i=>R(66,-66+i*12,12,2,'#46447a'));pg('#46447a',58,0,64,-10,80,-10,86,0);
E(54,-84,38,12,'#46447a');E(54,-86,38,11,AM);E(60,-84,26,6,'#b87c2c');
pg('#a83444',38,-90,106,-90,100,-116,46,-116);pg(RO,38,-90,96,-90,92,-116,46,-116);R(38,-92,68,3,'#8a2c40');R(48,-111,50,14,CR);R(68,-90,8,10,'#46447a');txt('LLEGADA',73,-104,'#8a2c40',1,.5);nv(42,-114,62,7);N(9,i=>R(44+i*7,-111,3,2+hs(i,4)*3,BL));
// se bajaron todos juntos
nv(88,2,44,10);michi(100,-3,{c:GR,p:AZ,g:AM,z:1,br:[[-8,16],[9,8]]});michi(113,-1,{sit:1,c:NA,p:'#8a58b0',d:-1,br:[[-7,6],[9,8]]});tl(RO,2,92,-3,124,-14,127,-17);tl(AM,2,96,-14,122,-1,126,-3);for(const a of[0,7,14])Rs(LU,104+a,-29-(a%2)*3,2,2);
// cuerpo del zorro
{const X=158;bola(X-34,-62,68,62,GZ);pelo(X-32,-54,62,46,GZ,34,5,2);pg(CR,X-18,-50,X+18,-50,X+12,-18,X-12,-18);pelo(X-14,-48,28,30,CR,14,4,6);
for(const d of LD){bola(X+d*22-13,-24,26,24,CU);pg(CU,X+d*4,-34,X+d*15,-34,X+d*17,-3,X+d*4,-3);E(X+d*11-9,-8,18,9,'#4c3c50');N(2,i=>R(X+d*11-3+i*5,-5,1,4,'#8a748a'))}
for(const [a,b,r] of[[36,-15,24],[26,-10,20],[14,-8,17]])bola(X+a-r/2,b-r/2,r,r*.9,a>30?GZ:CU);E(X-4,-14,17,13,'#4c3c50');E(X-2,-13,10,7,'#6c5a6c');pelo(X+8,-22,38,18,GZ,16,4,4);
E(X-28,-60,56,18,som(RO));E(X-27,-61,53,15,RO);N(5,i=>R(X-22+i*10,-59+(i%4?2:0),4,11,AM))}
// apacheta con la bandera y, ladera abajo, la PISTA NEGRA
{const y=py(268);N(9,i=>{const r=9+hs(i)*7;E(256+i%5*6,y-3-fl(i/5)*8-r*.5,r+4,r,RK2[i%3])});nv(258,y-14,24,5);R(270,y-92,2,84,'#7c5238');E(269,y-95,4,4,AM)}
{const y=py(322);for(const x of[300,340]){R(x,y-70,4,72+py(x)-y,MA[2]);R(x,y-70,1,72+py(x)-y,MA[0]);nv(x-6,py(x)+3,16,5)}pg(MA[3],286,y-73,350,y-73,364,y-55,350,y-36,286,y-36);pg('#38345c',288,y-71,349,y-71,361,y-55,349,y-38,288,y-38);txt('PISTA NEGRA',320,y-67,CR,1,.5);calav(316,y-51,CR);tl(AM,3,338,y-56,348,y-48);pg(AM,353,y-44,343,y-46,351,y-54);nv(288,y-71,58,4)}
michi(334,py(334)-1,{c:CE,p:AM,b:RO,d:-1,br:[[-9,15],[4,15]]});E(356,py(370)-15,22,24,RK2[1]);E(357,py(370)-14,13,16,RK2[0]);nv(356,py(370)-10,21,7);nv(350,py(366)+4,29,6)},
piso(w,h){nieve(w,h,2);cueva(84,86,66,34);chin(66,83);chin(100,83,-1,'#d8c0a8');R(74,75,18,2,MA[1]);R(82,77,2,6,MA[2]);Rs(CR,77,73,3,2,86,73,3,2);R(83,69,2,6,LU);luz(84,70,14);cueva(226,100,52,24);E(208,88,30,10,CU);E(230,84,14,11,CU);pg(CU,232,87,233,80,238,86);R(234,90,3,1,INK);tl('#4c3c50',4,210,93,218,97,230,97);txt('Z',246,78,'#a8a0d0')},
vivo(w,t){const X=158;N(4,i=>{bufa(i);bandera(i)});N(8,crono);N(5,silla);
// sillas: llegan llenas, vuelven vacías; una sigue dando vueltas
N(4,i=>{const p=(t/16+i/4)%1,ida=p<.42,u=ida?p/.42:p<.5?(p-.42)/.08:(p-.5)/.5,x=ida?-34+u*108:p<.5?74+sin(u*PI)*14:74-u*108,y=ida?-76:p<.5?-76-u*7:-83;D(silla(i==1?3+fl(t*4)%2:ida&&u<.93?1+fl(t*2+i)%2:0),x-17,y)});
D(bufa(fl(t*6)%4),X+15,-60);D(zorro((t%4.4)<.18?1:(t%5)>3.6?2:0),X-50,-134+(sin(t*2)>0?1:0));D(crono(fl(t*2)%8),X-62,-74);D(bandera(fl(t*5)%4),272,-perfilE(E1,268)-92)},
piezas:[{x:196,f:()=>S(48,54,()=>{R(2,30,44,24,'#b8342f');R(2,30,44,3,'#8a2430');N(4,i=>R(5+i*11,34,7,19,i%2?CR:'#e8584c'));R(0,26,48,4,AM);R(0,25,48,2,CREAM);R(0,29,48,1,'#a86a20');R(9,4,30,22,'#38345c');R(7,1,34,4,'#5a5890');R(7,0,34,2,CREAM);R(12,8,24,13,'#1c1a38');txt('0:07',24,12,'#ff6a50',1,.5);R(4,39,40,9,'#fff2dc');txt('LARGADA',24,41,'#a82838',1,.5)}),pl:[[0,48,28],[7,41,53]]}],
obst:[
// flotador de nieve
{b:'rl',v:34,x:128,n:8,fps:9,f:i=>memo('flo',()=>giro(8,(u,v,r)=>r<8?(r<4?'#ffe070':'#c83070'):r>52?'#a82060':(Math.atan2(v,u)/PI2*6+6)%2<1?'#ffd040':'#e83c90'))[i]},
{b:'hp',v:24,bh:15,per:.85,x:306,n:2,fps:5,hb:[13,11],f:i=>S(18,17,()=>{tl('#6a5a98',3,13,12,16,8,16,3);E(3,6,13,10,'#8a78c0');E(8,9,7,6,'#c8b8ec');E(0,4,11,10,'#a090d4');Es('#a090d4',2,0,5,7,7,0,5,7);Es('#ff9ab0',3,1,3,4,8,1,3,4);R(2,8,2,2,INK);P(0,10,'#e04860');Rs('#ffd040',5,12,7,2,9,13,3,4);R(i?4:3,15,4,2,'#5c4c8c');R(i?12:10,15,4,2,'#5c4c8c')})},
{b:'st',x:60,f:()=>S(15,18,()=>{Rs('#28306c',1,0,2,18,12,0,2,18);R(1,2,13,10,'#2c6ae0');R(1,2,13,2,'#80b0ff');R(3,5,9,4,'#ffe050');pg(RO,5,7,8,4,8,10);R(8,6,3,2,RO)})}
]};
E1.sil=()=>D(zorro(0),108,-134);STG.viste('cumbre',E1);
/* mirador: noche. El puma de gorro, el muñeco de nieve huaso y los michis con frazada miran Santiago encendida */
const NT='#34347c',MN=['#c88a5c','#96604c','#6a4450','#463050'],
noche=(w,f)=>N(w,x=>{const k=f(x);if(k>0)R(x,0,1,300,NT+('0'+rd(k*255).toString(16)).slice(-2))}),
foco=(x,y,i)=>{E(x-3,y-2,7,7,'#ffc06038');R(x-1,y,3,3,[LU,'#ff8a70','#8ae0d0','#ffe8a8'][i%4]);P(x,y,BL)},
guirn=(x0,y0,x1,y1,s,n)=>{const p=u=>[x0+(x1-x0)*u,y0+(y1-y0)*u+sin(u*PI)*s];N(24,i=>{const a=p(i/24),b=p((i+1)/24);L(rd(a[0]),rd(a[1]),rd(b[0]),rd(b[1]),'#2c2850')});N(n,i=>{const a=p((i+.5)/n);foco(rd(a[0]),rd(a[1])+1,i)})},
poste=(x,y,h)=>{R(x-2,y-h,4,h+2,MN[2]);R(x-2,y-h,1,h+2,MN[0]);nv(x-4,y-h+1,9,4,NO);nv(x-7,y+2,15,5,NO)},
hielo=(x,y)=>{luz(x,y-6,15);pg('#8a90d8',x-6,y+1,x-5,y-11,x+5,y-11,x+6,y+1);pg('#ffc878',x-4,y-1,x-3,y-9,x+3,y-9,x+4,y-1);R(x-1,y-7,2,5,'#fff6d0');R(x-5,y-12,10,2,NO[0])},
lomaN=(w,py,k=0)=>N(w,x=>{const y=py(x)-8-sin(x/w*PI2*2)*3-vn(x/12,0,w/12,3)*6+k;R(x,y,1,py(x)-y+3,NO[2]);R(x,y,1,2,NO[0]);R(x,y+2,1,2,NO[1]);if(vn(x/8,3,w/8,2)>.55)R(x,y+6,1,2,NO[3])}),
PU='#d09058',
puma=n=>md('pum'+n,80,86,()=>{g.translate(40,84);const c=PU;
for(const d of LD){E(d*26-9,-52,18,18,som(c));E(d*26-6,-49,12,12,'#e8a890')}
bola(-31,-50,62,48,c);pelo(-28,-30,56,24,c,18,3,5);E(-31,-34,14,24,'#f0b070');
for(const d of LD)E(d*11-7,-23,14,17,'#5c3c48');E(-15,-22,30,19,CR);E(-9,-8,18,8,CR);for(const d of LD)N(3,i=>P(d*(6+i*3),-13+i%2*2,'#8a6a60'));
pg('#d07078',-5,-25,5,-25,0,-19);tl('#6a4450',1,0,-19,0,-15);tl('#6a4450',1,-8,-14,-4,-11,0,-14,4,-11,8,-14);
ojos(0,-29,16,13,n,[-2,-1],'#7a9a3c');E(-3,-14,7,5,'#7a2c44');R(-1,-11,3,2,'#f08890');for(const d of LD)Es('#e88a70',d*25-5,-22,10,6);
// gorro tejido
pg('#a82c3c',-28,-38,-24,-56,-10,-66,10,-66,24,-56,28,-38);pg(RO,-27,-40,-22,-55,-9,-65,4,-65,14,-54,16,-40);N(9,i=>{const x=-22+i*5.4;Rs(CR,x,-50,2,2,x+2,-52,2,2)});E(-31,-44,62,11,'#d8ccd8');E(-30,-44,58,9,CR);N(14,i=>R(-27+i*4,-43,1,7,'#c8b4b8'));E(-9,-79,18,17,'#d8ccd8');E(-9,-79,15,14,CR);pelo(-8,-78,16,14,CR,12,2,3)}),
fuego=n=>md('fue'+n,40,44,()=>{luz(20,24,20,'#ff9a40');for(const [c,k] of[['#e8503a',1],['#ff9838',.72],['#ffe070',.42]])N(5,i=>{const h=(16+hs(i,n)*14-abs(i-2)*5)*k,x=20+(i-2)*4.4*k;pg(c,x-4*k,38,x-3*k,38-h*.5,x+(hs(n,i)-.5)*5,38-h,x+3*k,38-h*.45,x+4*k,38)});N(3,i=>P(12+hs(i,n+4)*16,2+hs(i,n+7)*14,LU))}),
E2={w:420,perfil:[[24,-62,118]],
fondo(w){const py=x=>-rd(perfilE(E2,x)),Y=62;lomaN(150,py);
for(const x of[4,58,104])poste(x,py(x),46);poste(150,Y,52);for(const [a,b] of[[4,58],[58,104],[104,150]])guirn(a,py(a)-44,b,py(b)-(b>140?50:44),9,5);
hielo(34,py(34));hielo(84,py(84));hielo(128,py(128));
R(12,-40,54,14,MN[3]);R(12,-41,54,13,MN[1]);R(12,-41,54,1,MN[0]);txt('MIRADOR',39,-37,CR,1,.5);nv(12,-41,54,4,NO);R(20,-28,3,32,MN[2]);
// baranda con nieve
for(let x=158;x<w-10;x+=20){R(x,Y-22,3,22,MN[1]);R(x,Y-22,1,22,MN[0]);tl(MN[2],1,x+3,Y-4,x+19,Y-20);tl(MN[2],1,x+3,Y-20,x+19,Y-4)}
Rs(MN[1],150,Y-23,w-150,3,150,Y-4,w-150,2);R(150,Y-23,w-150,1,MN[0]);Rs(NO[0],150,Y-25,w-150,2);for(let x=170;x<w-14;x+=46)nv(x,Y-23,20,4,NO);N(13,i=>foco(160+i*20,Y-19,i));poste(w-4,Y,34);foco(w-4,Y-40,0);
// telescopio con michi en banquito
{const x=168;tl(MN[3],2,x+8,Y-22,x+2,Y);tl(MN[3],2,x+8,Y-22,x+15,Y);tl('#4a68b0',7,x+1,Y-23,x+20,Y-35);tl('#8ab0f0',2,x+1,Y-25,x+19,Y-37);tl(AM,8,x+19,Y-35,x+22,Y-37);R(x-3,Y-23,5,4,'#2c2850');R(x-17,Y-8,14,3,MN[0]);R(x-15,Y-5,2,5,MN[2]);R(x-7,Y-5,2,5,MN[2]);michi(x-10,Y-8,{c:CE,p:RO,g:'#3a9a8c',br:[[2,16],[8,11]]})}
// muñeco de nieve con chupalla
{const x=250;E(x-22,Y-4,44,8,'#24204c60');for(const [r,y] of[[17,17],[13,37],[11,53]]){E(x-r,Y-y-r*.95,r*2,r*1.9,NO[2]);E(x-r+2,Y-y-r*.95,r*2-3,r*1.8,NO[1]);E(x-r*.1,Y-y-r*.8,r*.95,r*1.4,'#ffe0c8')}
tl(MN[2],2,x-11,Y-40,x-22,Y-48,x-25,Y-54);tl(MN[2],1,x-22,Y-48,x-27,Y-48);tl(MN[2],2,x+11,Y-40,x+21,Y-34);
E(x+16,Y-41,12,11,'#a86830');E(x+17,Y-40,10,9,'#f0b050');for(const [a,b] of[[20,-37],[23,-36],[21,-34]])P(x+a,Y+b,'#a86830');
R(x-11,Y-46,22,4,RO);R(x-11,Y-46,7,4,AZ);R(x-4,Y-46,7,4,CR);R(x+4,Y-43,5,10,RO);N(3,i=>R(x-1,Y-36+i*7,3,3,INK));
Rs(INK,x-5,Y-58,3,3,x+4,Y-58,3,3);E(x-2,Y-56,6,5,'#ff9030');pg('#ff9030',x+1,Y-56,x+1,Y-52,x-13,Y-52);R(x-7,Y-52,8,1,'#c86020');N(4,i=>P(x-3+i*2,Y-49+(i%3?1:0),INK));
E(x-20,Y-67,40,8,'#a87838');E(x-20,Y-68,40,7,'#e8c070');R(x-9,Y-77,18,12,'#e8c070');R(x-9,Y-77,18,1,'#fff0b8');R(x+5,Y-76,4,8,'#c89850');R(x-9,Y-68,18,3,INK);N(8,i=>P(x-16+i*4,Y-65,'#c89850'))}
// banco y michis de espaldas
Rs(MN[1],274,Y-15,34,3,274,Y-10,34,3);Rs(MN[3],277,Y-15,2,15,304,Y-15,2,15);michi(283,Y-4,{sit:1,esp:1,c:PL,m:'#b84060',g:AZ});michi(299,Y-4,{sit:1,esp:1,c:NA,m:'#3a8a90',d:-1});tl(NA,2,302,Y-6,310,Y-4,313,Y-9);
luz(328,Y-14,44);
// cuerpo del puma
{const x=376;tl(som(PU),8,x+26,Y-6,x+36,Y-12,x+36,Y-28);tl(PU,5,x+26,Y-7,x+35,Y-13,x+35,Y-28);E(x+31,Y-37,9,13,'#4a3448');bola(x-32,Y-52,64,56,PU);
pg('#246878',x-26,Y-52,x+26,Y-52,x+36,Y-2,x-36,Y-2);pg('#38909c',x-26,Y-52,x+12,Y-52,x+14,Y-2,x-36,Y-2);N(6,i=>{R(x-31+i*11,Y-44+abs(i-2.5)*2,3,42-abs(i-2.5)*2,i%2?AM:'#e8604c')});N(4,i=>R(x-27-i*2,Y-42+i*11,54+i*4,2,'#ffe0a860'));N(24,i=>R(x-36+i*3,Y-2,1,3,AM));
pg(CR,x-12,Y-46,x+12,Y-46,x+7,Y-12,x-7,Y-12);for(const d of LD)bola(x+d*17-10,Y-10,21,12,PU);
R(x-10,Y-34,20,16,RO);R(x-10,Y-34,5,16,'#ff7a60');E(x-10,Y-37,20,7,CR);E(x-8,Y-36,16,5,'#6a3c34');pg(CR,x-4,Y-28,x-1,Y-26,x+2,Y-28,x+3,Y-22,x-1,Y-20,x-5,Y-22);for(const d of LD){tl(PU,8,x+d*24,Y-34,x+d*13,Y-25);N(3,i=>R(x+d*10-2,Y-29+i*3,5,2,lt(PU,.2)))}}
michi(343,Y,{sit:1,c:GR,m:'#c8a040',z:1,nc:1,d:1})},
piso(w,h){nieve(w,h,9);veta(h,0,1);noche(150,x=>.38+x/1200);R(0,0,150,2,'#eef0ff');
// tablas de la terraza y lo que hay abajo
R(150,3,w,h,'#2a2654');N(w,x=>{if(x>149){const a=52+vn(x/20,0,99,3)*14;R(x,a,1,h,'#7c84cc');R(x,a,1,2,NO[0]);R(x,a+9+vn(x/9,2,99,1)*6,1,h,'#50508c');R(x,a+36+vn(x/14,4,99,1)*14,1,h,'#3c3a72')}});
N(17,i=>{const x=150+i*16;R(x,3,15,8,MN[i%3?1:2]);R(x,3,15,1,MN[0]);R(x+2,6,8,1,MN[2]);P(x+1,5,MN[3]);P(x+13,5,MN[3])});R(150,11,w,4,MN[2]);R(150,14,w,1,MN[3]);N(4,i=>{const x=158+i*80;R(x,15,8,54,MN[2]);R(x,15,2,54,MN[1]);tl(MN[3],3,x+8,30,x+22,16);if(i)tl(MN[3],3,x,30,x-14,16);nv(x-6,60,20,7,NO)});N(60,i=>R(152+i*4.4,15,2,2+hs(i,8)**2*9,NO[i%2]));
// abajo juegan los ratones
R(197,15,1,14,MN[3]);luz(197,36,30);R(194,29,7,9,LU);R(194,28,7,1,MN[3]);chin(184,56);chin(214,56,-1,'#d8c0a8');R(192,47,14,2,MN[0]);R(198,49,2,8,MN[2]);Rs(CR,194,45,3,2,201,45,3,2);N(5,i=>E(262+i%3*9-(i>2?-4:0),48-(i>2?7:0),9,9,MN[i%2]));esq(343,57,28,RO);esq(350,57,26,AZ);michi(368,58,{sit:1,c:NA,z:1,p:AZ});txt('Z',378,34,NO[1]);
R(150,0,w,1,'#fff6dc');R(150,1,w,1,'#ffe0b0');R(150,2,w,1,'#d8a070')},
vivo(w,t){const Y=62;N(4,fuego);puma(0);
const q=(t%5)/.9;if(q<1){const x=210+q*70,y=-74+q*26;tl('#ffffff70',1,x-16,y-6,x,y);R(x,y,2,2,BL)}
D(fuego(fl(t*8)%4),308,Y-42);tl(MN[3],4,319,Y-4,337,Y-1);tl(MN[2],4,319,Y-1,337,Y-4);N(6,i=>{E(313+i*5,Y-4,7,6,i%2?RK2[1]:RK2[2])});
D(puma((t%4)<.2?1:0),336,Y-126+(sin(t*1.6)>.3?1:0));N(3,i=>{const q=(t*.4+i/3)%1;R(374+sin(q*6+i)*3,Y-39-q*18,2+q*3,2+q*2,BL+(q<.5?'70':'38'))});
N(7,i=>{if(sin(t*2.4+i*2.1)>.3){const x=160+i*40;R(x-1,Y-18,3,3,'#fffbe0')}});tl(CE,2,154,Y-13,150,Y-15,148+sin(t*3)*2,Y-22)},
piezas:[{x:194,f:()=>S(42,31,()=>{// pila de cojines tejidos: rebota
for(const [y,c,k] of[[16,'#7a4cb0','#ffd040'],[2,'#e8a020','#fff2dc']]){pg(som(c),0,y,5,y+2,36,y+2,41,y,39,y+7,41,y+15,0,y+15,2,y+7);R(3,y+2,34,10,c);R(3,y+2,34,2,lt(c,.3));N(8,i=>{const x=5+i*4;R(x,y+5+i%2*2,2,2,k);R(x+2,y+7-i%2*2,2,2,k)});N(8,i=>R(4+i*4,y+12,2,2,lt(c,.15)))}R(3,0,36,2,CREAM);R(3,2,36,1,'#a86a20')}),pl:[[3,39,30,'b']]}],
obst:[
{b:'rl',v:32,x:300,n:8,fps:9,f:i=>memo('sop',()=>giro(8,(u,v,r)=>u>3&&v>2?(r<30?'#fff0c0':null):r>50?'#b86020':[[-3,-3],[2,-4],[-4,2],[0,1]].some(([a,b])=>(u-a)**2+(v-b)**2<1.6)?'#8a4018':'#f8a830'))[i]},
{b:'wk',v:24,x:96,n:2,fps:6,hb:[14,12],f:i=>S(20,18,()=>{for(const x of[7,15])R(x+(i?0:1),12,2,6,'#7a3828');for(const x of[9,13])R(x-(i?1:0),12,2,6,'#a85030');E(5,6,14,9,'#c86438');E(7,6,9,4,'#e88850');R(17,6,2,3,CR);E(0,3,10,8,'#d87040');E(-1,6,5,4,CR);R(0,7,2,2,INK);R(4,5,2,2,INK);E(6,1,4,5,'#e88850');R(4,0,1,4,CR);R(6,0,1,3,CR);R(5,10,5,3,'#30c0b0')})},
{b:'st',x:268,f:()=>S(18,17,()=>{tl('#30b8d8',3,1,7,4,12);tl(INK,1,5,4,7,0,11,0,13,4);E(3,4,13,13,'#28a0d0');E(4,5,6,7,'#80e0f8');R(4,15,11,2,'#1c6c9c');R(6,3,7,2,'#ffe050');tl('#28a0d0',2,15,7,17,9,15,13);pg(BL,8,9,10,8,12,9,10,13)})}
]};
STG.esc.mirador=E2;
/* cola: sendero nevado con guirnaldas */
STG.esc.cola={w:240,fondo(w){lomaN(w,()=>0);for(const a of[-60,60,180])guirn(a,-50,a+120,-50,14,9);poste(60,0,52);poste(180,0,52);
for(const x of[24,222])hielo(x,0);nv(84,2,34,9,NO);tl(som(RO),4,92,-4,106,-40);tl(RO,2,92,-4,106,-40);tl(som(AM),4,108,-4,94,-40);tl(AM,2,108,-4,94,-40);tl(MN[3],1,86,-2,88,-32);tl(MN[3],1,114,-2,112,-32);E(84,-6,6,3,CR);E(111,-6,6,3,CR);
Rs(MN[1],128,-20,38,3,128,-15,38,3);Rs(MN[0],126,-10,42,3,126,-20,42,1);Rs(MN[3],130,-20,2,20,162,-20,2,20);nv(128,-20,18,3,NO);michi(154,-8,{sit:1,c:GR,m:'#b84060',z:1,g:AM,nc:1});
{const x=202;E(x-9,-14,18,16,NO[1]);E(x-7,-25,14,13,NO[0]);pg(NO[0],x-7,-20,x-6,-28,x-1,-24);pg(NO[0],x+1,-24,x+6,-28,x+7,-20);Rs(INK,x-4,-20,2,2,x+3,-20,2,2);R(x-1,-18,2,1,'#ff9030');R(x-7,-14,14,2,RO);R(x+2,-14,3,6,RO)}},
piso(w,h){nieve(w,h,0);noche(w,()=>.5);R(0,0,w,2,'#eef0ff');N(12,i=>{R(i*20+4,6,9,2,NO[3]);R(i*20+13,9,9,2,NO[3])});cueva(120,92,56,28);chin(112,89);E(122,82,12,8,'#f0b050');luz(126,80,12)},
vivo(w,t){N(6,i=>{if(sin(t*2+i*1.7)>.2)R(i*40+19,-41+abs(i%3-1)*3,3,3,'#fffbe0')});N(2,i=>{const q=(t*.35+i/2)%1;txt('Z',160+q*8,-30-q*14,NO[1])})}};
}
/* Santiago b: la escuelita de esquí del profe cóndor, el snowpark de los guanacos y la laguna del Inca en Portillo */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),pose=(k,w,h,f)=>memo(k,()=>draw(w,h,f));
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+2.3)*43758.5453;return q-fl(q)},N=(n,f)=>{for(let i=0;i<n;i++)f(i)},F=(l,f)=>l.forEach(f);
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k),D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const sh=(c,k=.24)=>mix(c,'#4a4c90',k),ai=(c,k=.3)=>mix(c,'#c0d4f4',k),rz=Math.sqrt;
const NV='#f4f8ff',N1='#dce7fb',N2='#c6d5f5',SO='#a9bbe6',S2='#8a9cd4',ZZ='#fffaf0',RJ='#d84c48',R2='#a83a50',AM='#f4bc48',AZ='#4a78c0',TQ='#4cb4b4',MA='#b07c58',M2='#80563e',M3='#d0a074',PI1='#3f6c74',PI2='#2f5464',NJ='#e8884a',RO='#e89ca0',GR='#8c90a8',CN='#4a486c',C2='#34324e',C3='#66648c',GA=['#e09850','#8a8ca0','#f0e4d0','#5c5470','#c49070','#d8d4e0'];
const giraS=(c,a)=>{const d=ce(rz(c.width**2+c.height**2)),im=c.getContext('2d').getImageData(0,0,c.width,c.height).data,C=cos(a),Z=sin(a),o=d/2-.5;return draw(d,d,()=>{for(let y=0;y<d;y++)for(let x=0;x<d;x++){const X=x-o,Y=y-o,u=rd(X*C+Y*Z+(c.width-1)/2),v=rd(Y*C-X*Z+(c.height-1)/2);if(u<0||v<0||u>=c.width||v>=c.height)continue;const i=(v*c.width+u)*4;if(im[i+3]>40)P(x,y,hex(im[i],im[i+1],im[i+2]))}})}; // copia girada, píxel a píxel
// volumen con luz de arriba a la izquierda. p: 0 liso, 2 pelo, 3 plumas
const bola=(x,y,w,h,c,p=0,s=1)=>{const co=[lt(c,.34),lt(c,.15),c,sh(c,.2),sh(c,.38)];if(p===2)N(rd((w+h)/4),i=>{const a=i/rd((w+h)/4)*2*PI,X=x+w/2+cos(a)*w*.47,Y=y+h/2+sin(a)*h*.47,l=2+hs(i,s)*3;pg(sin(a)>.2||cos(a)>.5?co[3]:co[1],X-3,Y-1,X+3,Y-1,X+cos(a)*l,Y+max(0,sin(a))*l+2)});
EB(x,y,w,h,(i,j)=>{const u=(i+.5)/w*2-1,v=(j+.5)/h*2-1,q=p===2?hs(i+s,fl((j+hs(i,s)*7)/6)):p===3?((i+(fl(j/5)%2)*4)%8>1&&j%5<4?.62:.1):.5,l=-u*.42-v*.72+(q-.5)*(p?.42:0);return co[l>.62?0:l>.28?1:l>-.3?2:l>-.62?3:4]})};
const ojo=(x,y,w,c='#ffffff',dx=0)=>{EB(x-1,y-1,w+2,w+2,C2);EB(x,y,w,w,c);EB(x+w*.28+dx,y+w*.25,w*.52,w*.6,'#2b2440');R(x+w*.34+dx,y+w*.3,max(1,w*.16),max(1,w*.16),'#ffffff')};
// michi de decorado, de frente, pies en (x,y). c pelo, r campera, h casco o gorro, e ojos (0 1 2), b brazos, s esquíes
const mic=(x,y,o={})=>{const c=o.c||GA[0],r=o.r||RJ,q=sh(r,.25),h=o.h;
if(o.s===1){tl(o.k||AM,2,x-11,y-3,x-1,y);tl(o.k||AM,2,x+11,y-3,x+2,y)}if(o.s===2){R(x-10,y-1,20,2,o.k||AM);R(x-12,y-3,2,2,o.k||AM)}
if(!o.sent){R(x-4,y-5,3,5,CN);R(x+2,y-5,3,5,CN)}else{R(x-6,y-3,5,3,CN);R(x+2,y-3,5,3,CN)}
R(x-4,y-12,9,8,r);R(x+3,y-12,2,8,q);R(x,y-11,1,6,ZZ);
const b=o.b||0;if(b===0){R(x-6,y-11,2,6,r);R(x+5,y-11,2,6,q);R(x-6,y-6,2,2,c);R(x+5,y-6,2,2,c)}if(b===1){tl(r,2,x-4,y-10,x-8,y-17);tl(q,2,x+6,y-10,x+10,y-17);R(x-10,y-20,3,3,c);R(x+9,y-20,3,3,c)}if(b===2){tl(r,2,x-4,y-10,x-10,y-9);tl(q,2,x+5,y-10,x-4,y-7);R(x-12,y-11,3,3,c)}
pg(c,x-6,y-18,x-6,y-25,x-1,y-21);pg(sh(c,.12),x+7,y-18,x+7,y-25,x+2,y-21);P(x-5,y-22,RO);P(x+5,y-22,RO);
EB(x-7,y-22,15,11,c);EB(x-3,y-16,7,5,lt(c,.5));P(x,y-16,'#d06a78');R(x+5,y-19,2,5,sh(c,.12));
if(h){R(x-5,y-22,11,3,h);R(x-6,y-20,13,1,sh(h,.2));if(o.p)EB(x-2,y-26,5,5,ZZ);else R(x-3,y-22,4,1,lt(h,.4))}
const e=o.e||0,Y=y-18;if(e===0){R(x-4,Y,2,2,INK);R(x+3,Y,2,2,INK)}if(e===1){R(x-5,Y+1,3,1,INK);R(x+3,Y+1,3,1,INK)}if(e===2){EB(x-6,Y-2,5,5,ZZ);EB(x+2,Y-2,5,5,ZZ);P(x-4,Y,INK);P(x+4,Y,INK);R(x-1,y-14,3,2,'#7a2c3c')}if(e===3){R(x-6,Y-1,13,3,C2);R(x-5,Y-1,4,1,'#7ad0f0');R(x+2,Y-1,4,1,'#7ad0f0')}
if(o.f){R(x-4,y-12,9,2,o.f);R(x+3,y-11,2,5,o.f)}};
const mcv=(k,o)=>pose('mc'+k,30,30,()=>mic(14,28,o));
// pino nevado
const pino=(x,y,h,a=0,s=1,tr=.13)=>{const c=ai(PI1,a),c2=ai(PI2,a),nv=ai(NV,a*.4),ns=ai(SO,a*.5);R(x-2,y-h*tr-2,4,h*tr+3,ai(M2,a));const n=max(4,rd(h/12)),H1=h*(1-tr);N(n,k=>{const w=(k+1.3)/n*h*.23,Y=y-h+(k+1)/n*H1,T=Y-H1/n*1.7;pg(c2,x,T,x+w,Y,x-w,Y);pg(c,x,T,x+w*.2,Y-1,x-w,Y);N(rd(w),i=>{const X=x-w+i*2+1;R(X,Y,1,1+(i+k+s)%3,X<x?c:c2)});pg(nv,x-1,T,x+w*.55,Y-H1/n*.55,x+w*.15,Y-H1/n*.75,x-w*.2,Y-H1/n*.35,x-w*.75,Y-2,x-w*.5,Y-H1/n*.6);pg(ns,x+w*.3,Y-H1/n*.8,x+w*.8,Y-2,x+w*.35,Y-H1/n*.5)})};
// loma de nieve detrás del camino, con huellas de esquí
const loma=(e,w,H1,s=1,k=0)=>{for(let x=-2;x<w+2;x++){const G=-perfilE(e,clamp(x,0,w)),h=H1*(.7+.3*sin(x*.021+s)+.12*sin(x*.06+s*2))*min(1,(x+14)/60,(w+14-x)/60)+3;for(let y=rd(G-h);y<G+2;y++){const d=y-G+h,v=d/h+(hs(x,y)-.5)*.1+.1*sin(x*.05+y*.12+s);P(x,y,ai(d<1.5?'#eef4ff':v<.35?N1:v<.75?'#cfdcf7':N2,k))}}};
const huella=(e,x0,x1,d,c=SO)=>{for(let x=x0;x<x1;x++){const y=-perfilE(e,x)-d-4*sin((x-x0)*.09);R(x,y,1,1,c);R(x,y+3,1,1,c)}};
const cartel=(x,y,w,h,c=M3)=>{R(x+1,y+1,w,h,M2);R(x,y,w,h,c);R(x,y+h-2,w,1,sh(c,.2));R(x-1,y-3,w+3,3,NV);N(w/6,i=>R(x+i*6+hs(i,w)*2,y,3,1+hs(i,h)*2,NV))};
const velo=(x,y,w,h)=>N(4,i=>R(x-8+i*3,y-h-8+i*3,w+16-i*6,h+8-i*3,'#dce8fc24'));
const nieve=(x,y,w,h=4)=>{EB(x,y-h/2,w,h,NV);R(x+3,y+h/2-1,w-6,1,SO)};
// suelo: nieve apretada, capas de hielo y piedra abajo
const suelo=(e,w,h,s)=>{const C=['#c9d7f6','#b4c5ee','#9fb2e4','#8b9dd6','#7a8ac8','#6b78b6'];for(let y=3;y<h;y++)for(let x=0;x<w;x++){const v=y+4*sin(x*.035+s)+2.4*sin(x*.11+s*2),k=clamp(fl(v/19),0,5),q=hs(x>>1,y+s),r=v/19-k;P(x,y,q>.985?NV:r<.07?lt(C[k],.3):r>.8&&(x+y)%2&&k<5?C[k+1]:q<.06?sh(C[k],.12):C[k])}
N(w/13,i=>{const x=6+hs(i,s)*(w-14),y=30+hs(i,s+1)*(h-36),r=3+hs(i,3)*6;y>58?bola(x-r,y,r*2,r*1.4,'#7078a8'):(pg('#d8f0fc',x-r,y+2,x-1,y-r*.6,x+r,y,x+1,y+r*.8),pg('#a4c8f0',x+1,y+r*.8,x+r,y,x,y+1))});
N(w,x=>{const l=3+hs(x>>2,s)*3+2*sin(x*.17+s);R(x,3,1,l,N1);P(x,3+l,'#93a8de')});R(0,0,w,2,'#ffffff');R(0,2,w,1,'#e4eeff');R(0,3,w,1,'#93a8de');N(w/9,i=>R(i*9+hs(i,s)*5,4,3,1,NV))};
const hoyo=(x,y,w,h,f)=>{EB(x-3,y-3,w+6,h+6,'#dcecfc');EB(x-1,y-1,w+3,h+3,'#7486c8');EB(x,y,w,h,'#3c3e70');EB(x+2,y+h*.6,w-4,h*.36,'#6470b0');f(x+w/2,y+h-4)};
const ondas=(x,y,d,n)=>N(n,i=>{const r=4+i*4;N(5,k=>{const a=(k-2)*.3;R(x+d*cos(a)*r,y+sin(a)*r,2,1,ZZ)})});

/* ---------- ESCUELITA: el profe cóndor enseña la cuña; la fila entera se choca ---------- */
const E1={w:400,perfil:[[118,-34,64],[318,-34,64]]},p1=x=>-rd(perfilE(E1,x));
// cóndor de pie, de frente. (0,0) = entre los esquíes. Vuelve lienzo de 170 x 124, con el piso en y 120
const ala=(d,ang)=>{ // ala abierta: dedos negros, panel blanco y cobertoras
const X=d*20,Y=-62,pl=(a,l0,l,w,c,cv)=>{for(let k=l0;k<=l;k++){const q=(k-l0)/(l-l0),r=w*(1-q**5*.75),x=X+d*cos(a)*k,y=Y+sin(a)*k-cv*q*q*9;R(x-r/2,y-r/2,r,r,c);if(q<.85)R(x-r/2,y-r/2,r,1,lt(c,.18))}};
for(let i=8;i>=0;i--)pl(ang-.42+i*.19,10,70-i*4.6,8,i%2?C2:CN,1-i*.12);
for(let i=8;i>=0;i--)pl(ang-.34+i*.19,8,45-i*2.4,8,i%2?'#f0f4fc':'#d0d8ee',.4);
for(let i=6;i>=0;i--)pl(ang-.26+i*.24,2,27-i,9,i%2?CN:C3,.2);EB(X-10,Y-10,20,26,CN);EB(X-8,Y-9,12,11,C3)};
const condor=()=>pose('condor',180,128,()=>{g.translate(88,120);
ala(-1,-.22);ala(1,-.5);
for(const d of [-1,1]){pg(RJ,d*44,-9,d*6,-1,d*4,3,d*10,4,d*46,-5);pg('#f08a70',d*44,-9,d*6,-1,d*6,1,d*45,-7);pg(RJ,d*6,-1,d*1,1,d*2,-6,d*5,-3);bola(d*16-9,-22,18,18,C2,3);R(d*16-8,-10,16,8,AM);R(d*16-8,-10,16,2,'#ffe090');R(d*16-8,-5,16,1,'#b88038');R(d*16-3,-9,6,3,'#b88038')}
bola(-29,-72,58,60,CN,3);
pg(RJ,-24,-68,24,-68,29,-44,25,-20,-25,-20,-29,-44);N(24,i=>{const x=2+i;R(x,-66,1,46,i>16?R2:i>9?sh(RJ,.14):RJ)});R(-28,-34,56,4,AM);R(-28,-31,56,1,'#c08838');R(-1,-66,2,46,ZZ);R(-26,-21,52,2,R2);
EB(7,-56,14,14,ZZ);EB(9,-54,10,10,AZ);pg(ZZ,10,-46,14,-53,18,-46);txt('PROFE',-15,-46,ZZ,1,.5);R(-26,-39,23,1,'#f08a70');

N(17,i=>{const a=PI*i/16;pg(i%2?'#ffffff':'#e0e6f6',cos(a)*20,-76,cos(a)*27-3,-69+sin(a)*8,cos(a)*30,-65+sin(a)*9,cos(a)*27+4,-70+sin(a)*7)});bola(-25,-84,50,20,'#eef2fc',2);
bola(-11,-90,22,18,'#c08c90');R(-8,-80,16,1,'#a07080');R(-9,-77,18,1,'#a07080');
bola(-19,-113,38,32,'#c89498');EB(-17,-94,9,7,'#e08890');EB(9,-94,9,7,'#e08890');
pg('#9c5c70',-7,-111,-8,-117,-4,-120,-1,-117,3,-121,6,-117,9,-116,7,-110);pg('#b87484',-6,-112,-6,-116,-3,-118,-1,-115,1,-112);
ojo(-14,-108,10,'#ffffff',1);ojo(4,-108,10,'#ffffff',-1);tl(C2,2,-15,-111,-6,-112);tl(C2,2,5,-112,14,-111);
bola(-9,-103,19,15,'#f0dcb0');pg('#e8cc94',-8,-93,9,-93,7,-85,3,-79,-1,-78,-1,-84,-6,-88);pg('#fff4dc',-5,-93,0,-93,1,-81,-1,-80);R(-5,-98,3,2,'#a08060');R(4,-98,3,2,'#a08060');tl('#b08c60',1,-9,-92,-4,-90,4,-90,9,-93)});
const silbato=n=>pose('silb'+n,16,10,()=>{EB(4,1,9,9,AM);R(1,1,9,4,AM);R(1,1,9,1,'#ffe8a0');EB(7,4,3,3,M2);if(n)R(6,0,2,1,ZZ)});
const cartas={zorro(x,y){EB(x-8,y-7,17,14,NJ);pg(NJ,x-8,y-3,x-8,y-12,x-1,y-6);pg(NJ,x+9,y-3,x+9,y-12,x+2,y-6);pg(ZZ,x-8,y+1,x,y,x+8,y+1,x+3,y+7,x-3,y+7)},puma(x,y){EB(x-9,y-11,7,7,'#c89868');EB(x+3,y-11,7,7,'#c89868');EB(x-8,y-8,17,15,'#d8b080');EB(x-5,y,11,7,ZZ)}};
const arco=(x,c,k)=>{const w=42,h=50;for(let i=0;i<=60;i++){const a=PI*i/60,X=x+w/2-cos(a)*w/2,yb=p1(clamp(X,0,400)),Y=-h*.5+p1(x+w/2)-sin(a)*h*.55,q=fl(i/6)%2?c:ZZ;R(X-2,Y-2,5,5,q);R(X+2,Y-1,1,4,sh(q,.25))}for(const X of [x-1,x+w-3]){const b=p1(X+2),T=-25+p1(x+w/2);for(let y=T;y<b;y++){const q=fl((y-T)/6)%2?ZZ:c;R(X,y,4,1,q);R(X+3,y,1,1,sh(q,.25))}}
const X=x+w/2,Y=-54+p1(X);EB(X-14,Y-15,29,29,ZZ);EB(X-12,Y-13,25,25,c);cartas[k](X,Y+1);R(X-4,Y-1,2,3,INK);R(X+4,Y-1,2,3,INK);R(X,Y+3,2,1,INK)};
const cola1=[[127,0,{c:GA[2],r:TQ,h:AM,e:2,b:1,s:1,k:RJ}],[143,.3,{c:GA[1],r:RJ,h:AZ,e:2,b:1,s:1}],[158,.62,{c:GA[0],r:AZ,h:RJ,e:1,b:1,s:1,k:TQ}],[173,1.1,{c:GA[3],r:AM,h:TQ,e:2,b:1,s:1,k:RJ}]];
const choca=i=>memo('choca'+i,()=>{const [,a,o]=cola1[i];return a?giraS(mcv('q'+i,o),a):mcv('q'+i,o)});
const cinta=n=>pose('cinta'+n,96,48,()=>{N(94,i=>{const X=304+i,y=p1(X)-34;R(i,y,1,5,(i+n*2)%8<4?RJ:'#f09080');R(i,y,1,1,(i+n*2)%8<1?ZZ:'#ffc0a8');R(i,y+4,1,1,R2)})});
Object.assign(E1,{
fondo(w){loma(E1,w,54,1,.25);F([[34,62],[62,50],[118,58],[214,50],[330,54],[350,66],[372,48]],([x,h],i)=>pino(x,p1(x)-20-(i%3)*5,h,.55,i));loma(E1,w,24,4);huella(E1,120,310,12);huella(E1,200,390,17);
// la casita de la escuela
R(6,-54,82,55,MA);N(9,j=>{R(6,-54+j*6,82,1,M2);R(6,-53+j*6,82,1,M3)});R(84,-54,4,55,sh(MA,.3));
for(const x of [13,58]){R(x-2,-42,24,24,M2);R(x,-40,20,20,'#ffe0a0');R(x,-40,20,4,'#fff0c8');mic(x+10,-16,{c:GA[x>20?4:1],r:x>20?AZ:RJ,e:1});R(x-2,-20,24,3,M3);R(x-2,-22,24,2,NV);R(x+9,-40,1,6,M2)}
R(39,-34,16,35,RJ);R(39,-34,16,1,'#f08a70');R(41,-31,12,11,'#ffe0a0');R(46,-31,1,11,R2);R(51,-14,2,2,AM);
pg(M2,-2,-52,14,-78,80,-78,96,-52);pg(NV,-6,-56,12,-84,82,-84,100,-56,97,-51,-3,-51);pg(N2,40,-54,60,-70,82,-80,99,-56,96,-51,40,-51);N(16,i=>R(-3+i*6,-52,2,2+hs(i,3)*7,i%2?'#d8f0fc':NV));
R(66,-97,9,18,'#a87c78');R(64,-99,13,3,NV);
cartel(12,-77,70,20);txt('ESCUELA',47,-73,RJ,1,.5);txt('DE ESQUÍ',47,-64,M2,1,.5);
// pino con un michi abrazado
pino(104,1,112,0,3,.42);R(100,-44,9,46,M2);R(100,-44,3,46,MA);N(7,i=>R(101+i%3*2,-42+i*6,3,1,sh(M2,.3)));nieve(94,1,22,6);
g.save();g.translate(104,-10);EB(-8,-24,17,13,GA[0]);pg(GA[0],-8,-18,-8,-28,-1,-23);pg(GA[0],9,-18,9,-28,2,-23);R(-6,-24,13,4,TQ);EB(-6,-20,5,5,ZZ);EB(2,-20,5,5,ZZ);P(-4,-18,INK);P(4,-18,INK);R(-1,-14,3,2,'#7a2c3c');EB(-6,-12,13,13,RJ);tl(RJ,3,-6,-9,-9,-6,-5,-4);tl(R2,3,6,-9,9,-6,5,-4);tl(CN,3,-4,0,-7,3,-3,5);tl(CN,3,4,0,7,3,3,5);tl(AM,2,-12,4,2,8);tl(AM,2,12,2,0,9);g.restore();
arco(120,TQ,'zorro');arco(150,'#c86c9c','puma');
D(condor(),256-88,34-120);
// pizarrón: pizza frena, papas fritas corren
R(328,-24,3,70,M2);R(374,-24,3,86,M2);cartel(320,-38,64,46);R(323,-34,58,38,'#3c5c64');R(323,-34,58,1,'#2c4450');
pg('#f4c860',328,-30,344,-30,336,-17);R(328,-31,16,2,'#c88048');for(const [x,y] of [[332,-28],[338,-27],[335,-23]])R(x,y,2,2,RJ);txt('FRENA',350,-26,ZZ);R(326,-14,52,1,'#5c8088');
N(4,i=>R(328+i*4,-11+i%2,2,12,'#f4c860'));R(327,-4,17,7,RJ);txt('CORRE',350,-7,ZZ);
pino(396,69,74,0,5);nieve(384,70,26,6);velo(20,0,64,48)},
piso(w,h){suelo(E1,w,h,1);
hoyo(40,40,72,34,(x,y)=>{N(4,i=>{const X=x-24+i*15;EB(X-6,y-13,13,13,'#a8a4c0');EB(X-7,y-19,6,7,'#c8a8b8');EB(X+1,y-19,6,7,'#c8a8b8');EB(X-3,y-8,7,7,'#e0dcec');R(X-4,y-10,2,1,INK);R(X+2,y-10,2,1,INK)});txt('Z Z',x+4,y-25,ZZ)});
hoyo(226,48,64,32,(x,y)=>{tl(AM,2,x-24,y-4,x+22,y-10);EB(x-8,y-15,20,14,'#806070');EB(x-14,y-12,12,10,'#a88490');EB(x-17,y-8,5,4,RO);R(x-10,y-10,2,1,INK);R(x-13,y-14,9,3,RJ);txt('?',x+16,y-22,ZZ)});
N(5,i=>{const x=310+i*18,y=30+i%2*12;EB(x,y,5,4,'#93a8de');for(const q of [-1,2,5])P(x+q,y-2,'#93a8de')})},
vivo(w,t){N(4,choca);N(4,cinta);N(2,silbato);const u=t%3.2,k=u<1.4?u/1.4:1,gol=u>1.4&&u<1.9;
D(mcv('v',{c:GA[5],r:'#c86c9c',h:RJ,e:2,b:1,s:1}),rd(102+13*k*k)-14,p1(102+13*k*k)-27);
N(4,i=>{const [x,a]=cola1[i],c=choca(i),j=gol?(fl(t*14)+i)%2:0;D(c,x-c.width/2+j+(i>1?2:0),p1(x)-(a?10:14)-c.height/2+(i===3?3:0)-(a?2:0)-j)});
if(gol)N(3,i=>{const X=116+i*9,Y=-30-i%2*7;R(X-1,Y,3,1,AM);R(X,Y-1,1,3,AM)});
const s=t%2<1;D(silbato(s?1:0),240,-55+(s?fl(t*16)%2:0));if(s)ondas(236,-51,-1,1+fl(t*4)%3);
D(cinta(fl(t*8)%4),304,34);N(3,i=>{const x=398-((t*13+i*31)%93);if(x>306)D(mcv('c'+i,[{c:GA[1],r:AZ,h:AM,s:2,k:RJ},{c:GA[4],r:AM,h:RJ,e:1,s:2,k:TQ},{c:GA[2],r:RJ,h:TQ,b:1,s:2}][i]),x-14,p1(x)-32)})},
piezas:[{x:14,f:()=>S(72,46,()=>{const c=(x,y,w,n,q)=>{R(x,y,w,46-y,q);R(x+w-4,y,4,46-y,dk(q,.22));R(x,y,w,3,CREAM);R(x,y+3,w,1,dk(q,.3));EB(x+w/2-8,y+7,16,15,CREAM);txt(n,x+w/2+1,y+10,dk(q,.35),2,.5)};c(0,24,24,'2','#4a9ae0');c(48,24,24,'3','#e8703c');c(24,0,24,'1','#f0b030');EB(29,28,15,14,'#c87818');EB(30,33,13,9,CREAM);for(const x of [29,34,39])EB(x,28,5,5,CREAM)}),pl:[[0,72,22],[24,48,46]]}],
obst:[{b:'st',x:216,f:()=>S(13,15,()=>{pg('#ff7a1c',5,0,8,0,12,12,1,12);R(3,5,7,2,'#ffffff');R(2,9,9,2,'#ffffff');R(0,12,13,3,'#e0541c');R(4,1,1,3,'#ffc080')})},
{b:'wk',n:2,fps:7,v:32,x:284,f:i=>S(24,19,()=>{const y=i;EB(5,1+y,12,9,'#f0a048');pg('#f0a048',5,5+y,5,-1+y,10,2+y);pg('#f0a048',17,5+y,17,-1+y,12,2+y);R(6,1+y,10,3,'#2f6ae0');R(7,5+y,2,2,INK);R(12,5+y,2,2,INK);P(10,7+y,'#d04060');R(7,9+y,10,5,'#30b070');tl('#ffe040',2,17,9+y,21,6+y+i*3,23,8+y);R(3,14,19,2,'#e83c4c');R(1,12,2,3,'#e83c4c');R(0,17,22,1,'#ffd040');R(6,16,2,1,'#a06030');R(16,16,2,1,'#a06030');tl('#a06030',1,8,11,3,12)})},
{b:'hg',y:[7,7],x:86,n:2,fps:6,f:i=>S(24,33,()=>{for(const [x,d] of [[1,1],[16,-1]]){EB(x,5,8,7,'#9a4a28');EB(x+1,7,6,5,'#f08038');P(x+2,7,INK);P(x+5,7,INK);R(x+3,9,2,3,'#ffd040');pg('#7a3820',x+(d>0?0:7),7,x+(d>0?0:7)+d*2,i?0:12,x+4+d*2,7)}tl('#fff0c0',1,4,12,1,15);tl('#fff0c0',1,20,12,22,15);R(0,15,24,3,'#a83848');R(0,15,24,1,CREAM);N(4,i=>pg(['#e83c4c','#ffd040','#3080e8','#30b070'][i],i*6,18,i*6+6,18,i*6+3,32-(i%2)*3))})}]});
E1.lu=[[13,-40,20,18],[58,-40,20,18],[41,-31,12,11]];STG.viste('escuelita',E1);
/* ---------- SNOWPARK: tres guanacos jurado (10, 9, 10) y un michi que gira en el aire ---------- */
const E2={w:420,hueco:1,perfil:[[128,-36,70],[338,-22,42]]},p2=x=>-rd(perfilE(E2,x));
const GN='#cc9060',GB='#f4e8d6',GC='#8c8498';
// guanaco de frente, asomado detrás de la mesa. (0,0) = borde de la mesa; m: 0 tranquilo, 1 mastica, 2 parpadea
const guana=(k,m)=>pose('gua'+k+m,64,86,()=>{g.translate(24,88);const col=['#d86890','#4a78c0','#48a890'][k];
bola(-22,-22,44,40,col);R(-22,-4,44,2,sh(col,.3));
for(let j=0;j<44;j++){const w=11+(j>34?(j-34)*.7:0)-(j<8?0:.5),y=-52+j;R(-w,y,w*2,1,GN);R(w*.45,y,w*.55,1,sh(GN,.2));R(-w,y,3,1,lt(GN,.25));R(-5,y,11,1,j%5?GB:'#e4d4c0')}N(8,i=>{R(-13+(i%2),-46+i*5,3,3,GN);R(10+(i%2),-44+i*5,3,3,sh(GN,.2))});
for(const d of [-1,1]){pg(GN,d*5,-70,d*8,-86,d*13,-88,d*14,-78,d*11,-66);pg('#e8b0a0',d*8,-72,d*10,-83,d*12,-84,d*12,-76,d*10,-69)}
bola(-15,-76,31,33,GC);bola(-13,-79,27,15,GN,2,3);EB(-15,-66,11,12,GB);EB(5,-66,11,12,GB);
if(m===2){R(-13,-60,7,2,INK);R(7,-60,7,2,INK)}else{EB(-13,-65,9,9,'#2b2440');EB(5,-65,9,9,'#2b2440');R(-11,-64,3,3,'#ffffff');R(7,-64,3,3,'#ffffff');P(-7,-59,'#8c7cac');P(11,-59,'#8c7cac');if(k===1){R(-14,-66,11,4,GB);R(4,-66,11,4,GB);R(-14,-62,11,1,INK);R(4,-62,11,1,INK)}}
for(const d of [-1,1]){L(d*14,-63,d*17,-65,INK);L(d*14,-61,d*17,-62,INK)}
bola(-11,-58,23,17,GB);EB(-5,-57,4,3,GC);EB(3,-57,4,3,GC);const q=m===1?3:0;if(k===1)tl(GC,1,-6,-45,-2,-48,3,-48,7,-45);else{R(0,-55,1,5,GC);tl(GC,1,-7,-50+q,-3,-48+q,0,-50,4,-48+q,8,-50+q)}EB(-16,-55,6,4,RO);EB(12,-55,6,4,RO);
if(k===0){EB(-15,-83,31,13,'#d86890');R(-16,-75,33,4,GB);N(8,i=>R(-14+i*4,-75,1,4,'#e0c8c0'));EB(-5,-91,11,10,GB);R(-13,-24,27,7,GB);N(5,i=>R(-11+i*5,-24,3,7,'#d86890'))}
if(k===1){for(const x of [-15,3]){R(x,-67,13,1,'#d8a840');R(x,-55,13,1,'#d8a840');R(x,-67,1,13,'#d8a840');R(x+12,-67,1,13,'#d8a840')}R(-2,-62,5,1,'#d8a840');pg(RJ,-9,-26,0,-21,9,-26,9,-15,0,-20,-9,-15);R(-2,-23,5,5,R2)}
if(k===2){pg(AM,-16,-70,-12,-82,0,-89,12,-82,17,-70);N(4,i=>R(-15+i*8,-76,4,3,RJ));N(5,i=>R(-13+i*6,-81,3,2,TQ));R(-16,-71,33,2,RJ);R(-19,-71,4,18,AM);R(16,-71,4,18,AM);EB(-20,-55,6,6,RJ);EB(15,-55,6,6,RJ);EB(-3,-93,7,7,RJ);R(-12,-24,25,6,AM);R(-12,-22,25,1,RJ)}});
const nota=(k,n)=>pose('nota'+k+n,24,40,()=>{R(9,18,5,20,['#d86890','#4a78c0','#48a890'][k]);R(8,20,7,6,GC);R(1,1,23,20,sh(M3,.3));R(0,0,23,20,'#ffffff');R(0,18,23,2,'#c8d0ec');R(0,0,23,1,RJ);txt(n,12,4,n==='9'?RJ:'#3868b0',2,.5)});
// público en la grada de nieve, dos poses
const hincha=n=>pose('hin'+n,112,64,()=>{N(6,i=>mic(14+i*17,36-((i+n)%2)*3,{c:GA[(i*5+1)%6],r:[AZ,RJ,AM,TQ,'#8c6cb4',NJ][i],h:i%2?[RJ,AZ][i>>1&1]:0,p:i%3===1,b:(i+n)%2,e:i===2?1:0,f:i%3?0:AM}));R(2,34,108,29,N1);R(2,34,108,3,NV);R(2,37,108,1,SO);N(8,i=>R(6+i*14,40+hs(i,2)*4,7,1,SO));
N(5,i=>mic(24+i*17,60-((i+n+1)%2)*3,{c:GA[(i*7+2)%6],r:[NJ,'#8c6cb4',TQ,RJ,AZ][i],h:i%2?0:AM,b:(i+n+1)%2,e:i===3?3:0}));R(8,60,96,3,NV);R(8,63,96,1,SO);
// bandera de Chile que ondea
const x=96;R(x,4,2,34,M2);for(let k=0;k<13;k++){const y=4+rd(1.3*sin(k*.6+n*3));R(x-k-1,y,1,5,k<5?AZ:ZZ);R(x-k-1,y+5,1,5,RJ)}P(x-3,6+n,ZZ)});
const tabla=()=>pose('tablista',34,34,()=>{g.translate(17,17);tl('#f08040',4,-15,10,15,10);tl('#ffd060',1,-15,9,15,9);pg('#f08040',-16,8,-17,5,-13,9);pg('#f08040',15,8,17,5,14,10);R(-7,3,5,6,AZ);R(3,3,5,6,AZ);R(-7,7,5,2,CN);R(3,7,5,2,CN);EB(-6,-6,13,12,'#d850a0');R(3,-4,3,8,'#a83880');tl('#d850a0',3,-5,-3,-12,-8);tl('#d850a0',3,6,-3,12,-9);EB(-15,-11,5,5,GA[2]);EB(11,-12,5,5,GA[2]);pg(GA[2],-7,-9,-8,-17,-2,-13);pg(GA[2],8,-9,9,-17,3,-13);EB(-8,-15,17,12,GA[2]);R(-7,-15,15,4,'#50b8b8');R(-7,-10,15,4,C2);R(-6,-10,6,2,'#f8a040');R(2,-10,6,2,'#f8a040');EB(-2,-7,5,3,'#7a2c3c')});
const vuelta=i=>memo('vuelta'+i,()=>giraS(tabla(),i*PI/4));
const enterr=n=>pose('ent'+n,36,34,()=>{R(12,14,5,16,AZ);R(20,14,5,16,AZ);const d=n*3;tl('#f08040',4,3,12+d,33,15-d);tl('#ffd060',1,3,11+d,33,14-d);R(12,14,5,2,CN);R(20,14,5,2,CN)});
const parla=n=>pose('parl'+n,34,66,()=>{for(const y of [0,33]){R(0,y,34,33,CN);R(0,y,34,1,GR);R(30,y,4,33,C2);R(0,y+32,34,1,C2);EB(5-n,y+9-n,22+n*2,22+n*2,GR);EB(7,y+11,18,18,C2);EB(10-n,y+14-n,12+n*2,12+n*2,'#7c80a8');EB(13,y+17,6,6,AM);EB(12,y+2,8,6,'#7c80a8')}});
const dj=n=>pose('dj'+n,40,40,()=>{const y=n*2;EB(26,20,14,14,'#a4a0c0');EB(8,14+y/2,24,26,'#b4b0cc');EB(12,20,16,18,'#e8e4f0');EB(3,-1+y,13,15,'#a4a0c0');EB(24,-1+y,13,15,'#a4a0c0');EB(6,2+y,8,10,RO);EB(26,2+y,8,10,RO);EB(8,7+y,24,18,'#b4b0cc');EB(13,15+y,14,9,'#e8e4f0');R(12,13+y,4,4,INK);R(24,13+y,4,4,INK);P(13,13+y,ZZ);P(25,13+y,ZZ);R(19,16+y,3,2,'#d06a78');tl(RJ,2,8,16+y,9,7+y,20,4+y,31,7+y,32,16+y);EB(4,12+y,7,9,RJ);EB(29,12+y,7,9,RJ);tl('#b4b0cc',4,10,28,6-n,35);tl('#b4b0cc',4,30,28,33+n,35)});
Object.assign(E2,{
fondo(w){loma(E2,w,50,3,.3);F([[150,56],[172,44],[196,60],[340,52],[362,44]],([x,h],i)=>pino(x,p2(x)-16-(i%2)*6,h,.55,i));loma(E2,w,24,5,.05);huella(E2,130,330,12);huella(E2,190,420,16);
// grada tallada en la nieve y el arco inflable
pg(N1,0,2,2,-50,8,-56,104,-56,112,2);R(4,-57,104,3,NV);N(3,j=>N(9,i=>{const y=-26+j*9;R(4+i*12+j%2*6,y,11,1,SO);R(4+i*12+j%2*6,y,1,8,N2)}));
for(const x of [2,102]){N(12,i=>{R(x,-96+i*8,9,8,i%2?ZZ:RJ);R(x+6,-96+i*8,3,8,i%2?'#d4d8ec':R2)});R(x-2,-2,13,4,NV)}
R(2,-108,109,20,RJ);R(2,-108,109,2,'#f08a78');R(2,-92,109,4,R2);nieve(4,-109,104,6);txt('SNOWPARK',57,-104,ZZ,2,.5);
// rampa grande del fondo y el montón donde cae
pg(N1,82,2,100,-3,114,-13,124,-29,128,-30,131,6);pg('#b4c6ee',124,-29,128,-30,131,6,122,4);pg(NV,82,1,100,-5,113,-15,123,-30,128,-31,126,-27,115,-11,101,-1);N(4,i=>pg(i%2?AM:AZ,122+i,-25+i*7,128+i*.8,-26+i*7,129+i*.7,-21+i*7,122+i*.6,-19+i*7));
bola(150,0,46,46,'#e4edfc');EB(158,2,24,7,NV);
// red naranja en la bajada
N(6,i=>{const x=132+i*8,y=p2(x);R(x,y-13,2,14,M2)});for(let x=132;x<174;x++){const y=p2(x)-11;N(3,k=>P(x,y+k*3,NJ));if(x%3===0)R(x,y,1,8,NJ)}
// la mesa del jurado
N(3,k=>D(guana(k,0),224+k*44-24,4-88));
R(202,2,134,35,'#44689c');R(202,2,134,4,'#5c80b4');R(202,2,134,1,'#a8c0e4');R(202,6,134,2,'#2c4a78');N(17,i=>pg(i%2?ZZ:RJ,202+i*8,7,210+i*8,7,206+i*8,13));txt('JURADO',270,20,ZZ,2,.5);R(200,36,138,2,N1);
N(3,k=>{const x=207+k*44;EB(x,-4,5,7,'#a8e0f0');R(x+1,-5,3,2,'#88b8d0')});
N(3,k=>D(nota(k,k===1?'9':'10'),244+k*42-(k?0:2),-37));
// torre de sonido y chinchilla dj
R(380,57,38,3,M2);D(hincha(0),2,-92);D(parla(0),382,-8);D(dj(0),379,-46);pino(420,59,60,.2,3);cartel(341,-6,38,17,AM);R(358,13,3,40,M2);txt('¡SALTA!',360,-2,R2,1,.5);pg(R2,366,5,372,8,366,11);R(350,7,16,2,R2);velo(236,36,78,24);velo(34,0,66,24)},
piso(w,h){suelo(E2,w,h,4);
// un mamut congelado con gorro, que mira pasar a la gente
{const X=218,Y=34;pg('#a8d8f0',X-6,Y+6,X+8,Y-7,X+96,Y-5,X+108,Y+10,X+100,Y+62,X+4,Y+64);pg('#c8ecfa',X-6,Y+6,X+8,Y-7,X+40,Y-6,X+12,Y+64,X+4,Y+64);const c='#9c7c84';bola(X+34,Y+9,56,38,c,2);for(const x of [40,54,70,80])R(X+x,Y+38,8,20,sh(c,.2));bola(X+12,Y+4,34,34,c,2,3);tl(c,7,X+18,Y+32,X+14,Y+46,X+6,Y+48);tl(ZZ,3,X+24,Y+34,X+26,Y+46,X+16,Y+52);EB(X+34,Y+12,13,17,sh(c,.2));ojo(X+18,Y+15,8,ZZ,-1);EB(X+12,Y-2,32,13,RJ);R(X+11,Y+6,34,3,ZZ);EB(X+24,Y-6,8,7,ZZ);tl(AM,3,X+32,Y+59,X+94,Y+59);L(X+60,Y-3,X+48,Y+20,'#e8faff');L(X+92,Y+2,X+80,Y+50,'#e8faff')}
hoyo(50,42,60,30,(x,y)=>{EB(x-15,y-12,28,12,'#b89890');EB(x-20,y-13,14,12,'#c8a8a0');R(x-18,y-8,3,1,INK);R(x-17,y-17,3,5,'#b89890');EB(x-14,y-6,26,6,TQ);txt('Z',x+5,y-20,ZZ)});
let y=9;for(let x=360;x<w;x++){y=9+3*sin(x*.2);R(x,y,1,2,CN)}N(h/6,i=>R(w-4-i%3*2,3+i*6,10,6,i%2?S2:'#6474b8'));N(4,i=>R(w-12+i*3,0,3,3,i%2?ZZ:RJ))},
vivo(w,t){N(2,n=>{hincha(n);parla(n);dj(n);enterr(n);N(3,k=>guana(k,n+1))});N(8,vuelta);
D(hincha(fl(t*3.4)%2),2,-92);
const u=t%3.6;if(u<1.9){const k=u/1.9,x=122+k*50,y=-40-232*k*(1-k)+k*38,c=vuelta(fl(k*16)%8);D(c,x-c.width/2,y-c.height/2)}else{D(enterr(fl(t*9)%2),155,-26);N(5,i=>EB(153+i*8,0-(u<2.3?hs(i,2)*14*(u-1.9)*4:0),7,6,NV))}
N(3,k=>{const m=(t+k*.9)%2.6;if(m<.2)D(guana(k,2),200+k*44,-84);else if(m>1.2&&fl(t*6)%2)D(guana(k,1),200+k*44,-84)});N(3,k=>D(nota(k,k===1?'9':'10'),244+k*42-(k?0:2),-37-(fl(t*2+k)%3===0?2:0)));
const b=fl(t*4)%2;D(parla(b),382,-8);D(dj(b),379,-46);N(3,i=>{const q=(t*.6+i/3)%1,x=376-q*20+sin(t*3+i*2)*3,y=-20-q*30;R(x,y,2,7,[RJ,AM,ZZ][i]);R(x-3,y+5,4,3,[RJ,AM,ZZ][i]);R(x+2,y,3,2,[RJ,AM,ZZ][i])})},
piezas:[{x:34,f:()=>S(66,28,()=>{pg('#dcecff',0,28,0,25,12,20,22,8,22,28);pg('#ffffff',0,25,12,19,22,7,24,9,14,22,0,27);R(20,5,46,23,'#8cb8f4');R(20,5,46,4,'#ffffff');R(61,9,5,19,'#6890dc');N(5,i=>pg(i%2?'#ffd040':'#e83c4c',24+i*7,12,31+i*7,12,31+i*7,24,24+i*7,24));N(3,i=>pg('#ffffff',30+i*12,21,34+i*12,14,38+i*12,21));R(18,2,48,3,'#f05028');R(18,0,48,2,CREAM);R(22,5,2,3,'#606890');R(60,5,2,3,'#606890')}),pl:[[18,66,28,'b']]},
{x:236,abajo:1,f:()=>S(78,33,()=>{R(0,0,78,2,CREAM);R(0,2,78,3,'#e83c4c');for(const x of [5,69]){R(x,5,4,26,'#ffd040');R(x+3,5,1,26,'#c08820');R(x-3,30,10,3,'#e83c4c')}}),pl:[[0,78,33]]}],
obst:[{b:'rl',n:8,v:34,x:150,f:i=>memo('bolan',()=>giro(8,(u,v,r)=>(abs(u+3)<1.6&&abs(v+2)<1.6)||(abs(u-3)<1.6&&abs(v+2)<1.6)?'#2b1838':v>=0&&v<3&&u>-2&&u<6-v?'#ff7a1c':v<-5?'#e83c4c':u<-5&&abs(v-u-7)<2?'#7a4a28':v>4&&abs(u)<4&&v<6?'#2b1838':(u*3+v*5+80)%11<2?'#7cb4f0':'#b4dcff'))[i]},
{b:'st',x:216,f:()=>S(14,19,()=>{tl('#e030a0',3,3,2,10,16);tl('#20b0d8',3,11,2,4,16);R(2,0,2,3,'#ff80d0');R(11,0,2,3,'#80e8ff');R(4,8,6,3,'#ffd040');EB(0,14,14,8,'#a8d0ff');R(0,18,14,1,'#7098e0')})},
{b:'fl',n:2,fps:6,v:54,y:[8,9],amp:1,x:120,f:i=>S(26,17,()=>{pg('#38346c',8,8,i?14:12,i?16:0,i?24:23,i?14:1,20,9);pg('#ffffff',11,8,i?15:14,i?13:3,i?20:19,i?12:4,17,9);EB(6,6,15,7,'#4a4690');pg('#38346c',18,8,25,7,25,11,18,11);EB(5,5,6,8,'#ffffff');EB(1,2,8,8,'#e87078');R(3,1,4,2,'#b83c58');pg('#ffd040',2,5,-1,7,0,9,3,8);R(3,4,2,2,INK);R(8,11,2,3,'#30b0a0')})}]});
STG.viste('snowpark',E2);
/* ---------- LAGO: Portillo, el hotel amarillo, la laguna del Inca y un pingüino gigante en la pileta ---------- */
const E3={w:400,perfil:[[130,-36,68],[330,-28,54]]},p3=x=>-rd(perfilE(E3,x));
const HA='#ecc050',HS='#c8963c',PN='#444870',PB='#eef2fa',TC='#40b0b0';
const almo=(k,a)=>memo('almo'+k+a,()=>giraS(draw(16,12,()=>{const c=['#f8b8c4','#fff0c0','#a8d4f4'][k];R(1,1,14,10,c);R(0,0,3,3,c);R(13,0,3,3,c);R(0,9,3,3,c);R(13,9,3,3,c);R(2,9,12,2,sh(c,.18));R(3,2,6,1,ZZ);N(3,i=>R(4+i*4,3,1,6,lt(c,.5)))}),a*PI/4));
const pico=(cx,top,l,r,s)=>{for(let x=cx-l;x<cx+r;x++){const u=x<cx?(cx-x)/l:(x-cx)/r,h=(1-u**.85)*(-30-top)+(hs(x>>1,s)-.5)*5*(u>.05?1:0)+sin(x*.35+s)*2*u,T=rd(-30-h);for(let y=T;y<-28;y++){const d=y-T,q=x-cx-(y-top)*.16+4*sin(y*.22+s),sun=q<0,gr=sin((q+(sun?1:-1)*d*.55)/4.2+2.2*sin(d*.09+s)+1.4*sin(x*.13+s*2))+(hs(x>>1,(y>>1)+s)-.5)*.9,nie=gr>-.45+d*.006||d<4;P(x,y,ai(nie?(sun?NV:'#b4c2ec'):(sun?'#9098c8':'#666ca8'),.16+max(0,(y+60)/150)))}}};
const pingu=n=>pose('pingu'+n,132,112,()=>{g.translate(66,104);
bola(-33,-54,66,66,PN);EB(-24,-48,48,64,PB);EB(-22,-46,34,40,'#ffffff');for(let i=0;i<=24;i++){const a=PI+PI*i/24;EB(cos(a)*23-4,-20+sin(a)*24,8,8,PN)}R(-27,-20,8,26,PN);R(19,-20,8,26,PN);
bola(-30,-92,60,52,PN);
for(let i=0;i<=30;i++){const a=PI*.86+PI*1.28*i/30;for(const d of [-1,1])EB(d*13+cos(a)*13.5*1-3,-66+sin(a)*17-3,6,6,PB)}EB(-22,-60,44,20,PN);EB(-18,-52,36,10,PB);
EB(-23,-76,22,22,PN);EB(2,-76,22,22,PN);
bola(-14,-68,28,20,'#f0a8a8');bola(-10,-64,20,15,'#54587c');R(-9,-58,18,2,'#d8d4e4');pg('#3c4064',-6,-52,6,-52,3,-46,-3,-46);tl('#2b2440',1,-9,-55,-3,-53,3,-53,9,-55);
EB(-25,-62,9,6,'#f0989c');EB(17,-62,9,6,'#f0989c');
if(n){ojo(-21,-75,13,ZZ,0);ojo(8,-75,13,ZZ,0)}else for(const x of [-21,8]){tl(ZZ,2,x,-67,x+4,-71,x+9,-71,x+13,-67)}
// toalla en la cabeza
bola(-25,-104,50,17,'#f8ecd8');R(-24,-96,48,5,RJ);R(-24,-92,48,1,R2);bola(-15,-109,28,12,'#fff8ec');
for(const d of [-1,1]){bola(d*46-14,-14,28,16,PN);EB(d*52-6,-8,12,8,sh(PN,.2))}});
const vapor=n=>pose('vap'+n,26,16,()=>{EB(0,5,16,10,'#ffffff50');EB(8,0+n,17,13,'#ffffff40');EB(5,4,10,7,'#ffffff50')});
const patin=(k,n)=>pose('pat'+k+n,40,32,()=>{const o=[{c:GA[3],r:RJ,h:AM,p:1,f:ZZ},{c:GA[0],r:TQ,h:0,f:RJ},{c:GA[2],r:'#8c6cb4',h:RJ,p:1,f:AM}][k];g.translate(19,28);mic(0,0,{...o,b:1});if(n)tl(sh(o.r),3,3,-5,10,-6);R(-5,0,5,1,ZZ);R(n?9:2,n?-3:0,5,1,ZZ);tl(o.f,2,4,-10,10,-11+n*3,15,-9-n*2)});
Object.assign(E3,{
fondo(w){
// los Tres Hermanos
pico(150,-84,60,70,3);pico(356,-92,70,50,4);pico(214,-124,54,62,1);pico(318,-120,60,58,7);pico(266,-134,58,62,2);
// la laguna, turquesa
for(let y=-30;y<66;y++)for(let x=112;x<w-6;x++){const v=(y+30)/40+.12*sin(x*.05+y*.3),q=hs(x>>3,y),m=y<4&&abs((x+3*sin(y*1.3))-[214,266,318][(x>240)+(x>292)])<(y+30<26?22-(y+30)*.7:0);P(x,y,y===-30?'#d4f4f0':m?(q>.5?'#58a4b8':'#4c94b0'):q>.88?'#a8ece0':v<.25?'#2c98a0':v<.55?'#3cb0b0':v<.85?'#5cc8c0':'#84dccc')}
for(let i=0;i<9;i++)nieve(118+i*32,-29+(i%2),24,4);
// hielo de la orilla
for(let x=124;x<w-4;x++){const T=rd(3+2*sin(x*.07)+1.5*sin(x*.23));for(let y=T;y<66;y++)P(x,y,y<T+2?NV:hs(x>>4,y)>.8?'#eefaff':(y-T)>30?'#b8dcf4':'#ccecf8')}N(16,i=>{const x=140+hs(i,1)*240,y=9+hs(i,2)*50;tl('#94c4e4',1,x,y,x+8,y+3,x+13,y+1);tl('#ffffff',1,x+3,y+6,x+14,y+4)});N(3,i=>{const x=340+i*5;tl('#ffffff',1,x-8,30+i*8,x+10,26+i*8,x+26,31+i*8)});
loma(E3,128,14,2);
// hotel amarillo
R(4,-112,118,113,HA);R(112,-112,10,113,HS);R(4,-112,3,113,'#f8dc88');for(const y of [-86,-58,-30]){R(4,y,118,2,HS);R(4,y-1,118,1,'#f8dc88')}R(0,-117,126,6,'#5c6ca0');nieve(-1,-119,128,7);N(20,i=>R(2+i*6,-113,2,1+hs(i,4)*6,'#d8f0fc'));
R(24,-126,2,8,GR);R(98,-126,2,8,GR);cartel(18,-141,88,18,'#3c6ca4');txt('PORTILLO',62,-138,ZZ,2,.5);
const lz='#ffe8a8',cie='#8cc4e4';N(3,f=>N(5,c=>{const x=11+c*21,y=-107+f*28;if(f===1&&c>2)return;const on=hs(c,f+3)>.4;R(x-1,y-1,17,20,ZZ);R(x,y,15,18,on?lz:cie);R(x,y,15,3,on?'#fff6d0':'#b4dcf0');R(x-2,y+18,19,2,NV);R(x-2,y+20,19,1,HS);
const o=c+f*5;if(o===0)mic(x+7,y+20,{c:GA[2],h:TQ,r:AZ,e:1,sent:1});if(o===2){pg(RJ,x,y,x+6,y,x+2,y+18,x,y+18);pg(RJ,x+15,y,x+9,y,x+13,y+18,x+15,y+18)}if(o===3){mic(x+7,y+21,{c:GA[1],r:ZZ,h:ZZ,sent:1})}if(o===6){EB(x+2,y+6,11,9,'#a8a4b8');EB(x,y+1,7,7,'#a8a4b8');EB(x+8,y+1,7,7,'#a8a4b8');P(x+5,y+9,INK);P(x+9,y+9,INK);R(x+3,y+14,9,4,NJ)}if(o===10){R(x+2,y+8,3,10,RJ);R(x+6,y+5,3,13,AZ);R(x+10,y+9,3,9,TQ)}if(o===14)mic(x+7,y+20,{c:GA[3],r:RJ,e:1,sent:1});if(o!==2&&o!==0&&o!==3&&o!==14&&o!==6)R(x+7,y,1,18,ZZ)}));
// ventanal de la guerra de almohadas
R(73,-80,40,21,ZZ);R(74,-79,38,20,lz);mic(83,-58,{c:GA[0],r:TQ,b:1,e:1});mic(103,-58,{c:GA[5],r:'#d86890',b:1,e:2});N(6,i=>D(almo(i%3,i%3),72+i*6,-70+hs(i,2)*4));
// planta baja y puerta
N(2,i=>{R(8+i*58,-24,30,20,ZZ);R(9+i*58,-23,28,18,lz);R(22+i*58,-23,1,18,ZZ);R(8+i*58,-4,30,3,HS)});R(44,-27,16,28,'#8c5a44');R(46,-25,12,26,'#a87050');R(47,-23,10,10,lz);pg(RJ,38,-28,66,-28,70,-20,34,-20);N(4,i=>R(38+i*8,-28,4,8,ZZ));
// montón de almohadas al pie de la ventana
N(26,i=>{const f=i<9?0:i<16?1:i<22?2:3,n=[9,7,6,4][f],j=i-[0,9,16,22][f];D(almo(i%3,(i*3)%4),96-n*3.5+j*7.6+f-4,-13-f*8+(j>5?p3(96-n*3.5+j*7.6+8):0))});g.save();g.translate(102,-36);pg(GA[1],-7,0,-6,-9,-1,-4);pg(GA[1],7,0,7,-9,2,-4);EB(-7,-6,15,12,GA[1]);R(-4,-2,2,2,INK);R(3,-2,2,2,INK);D(almo(1,0),-9,2);g.restore();
// pileta
R(198,31,128,6,N1);N(7,j=>N(16,i=>R(206+i*7,7+j*4,7,4,(i+j)%2?TC:'#e4f4f4')));N(16,i=>R(206+i*7,7,1,29,'#308c94'));R(204,2,116,6,N1);R(204,2,116,2,NV);R(204,7,116,1,SO);R(206,34,112,3,SO);
D(pingu(0),262-66,2-104);R(208,-2,108,6,'#48c4c8');R(208,-2,108,1,'#d8fff8');N(9,i=>R(212+i*12,1+i%2,7,1,'#a4f0e8'));R(204,3,116,5,NV);R(204,7,116,1,SO);for(const d of [-1,1]){bola(262+d*47-11,-6,23,12,PN);N(2,i=>R(262+d*47-4+i*6,3,1,3,'#34385c'))}
R(309,-12,8,9,RJ);R(317,-10,3,1,RJ);R(319,-10,1,5,RJ);R(317,-6,3,1,RJ);R(309,-12,8,2,M2);EB(301,-1,14,3,'#ffffff');
// roca y pino que cierran
pg('#7880b4',378,66,380,30,386,14,394,8,401,10,401,66);pg('#9ca4d0',378,66,380,30,386,14,390,24,388,66);pg(NV,379,34,386,13,394,7,401,9,401,20,394,17,390,26,385,24);pino(393,14,70,.1,3);
R(350,2,3,48,M2);cartel(330,-8,42,17);txt('LAGUNA',351,-5,AZ,1,.5);txt('DEL INCA',351,2,M2,1,.5);velo(18,0,60,46)},
piso(w,h){suelo(E3,w,h,7);
// del lado de la laguna: hielo, agua y truchas abrigadas
for(let x=176;x<388;x++){const T=x<200?13+(200-x)*3:x>366?13+(x-366)*4:12+rd(2*sin(x*.13));for(let y=T;y<h;y++){const v=(y-T)/26+.2*sin(x*.05+y*.1),q=hs(x>>3,y);P(x,y,y<T+2?'#e8fcff':q>.95?'#7cd8d4':v<.6?'#48b4bc':v<1.4?'#3498ac':v<2.6?'#2c7c9c':'#285f88')}}
const tru=(x,y,c,o)=>{EB(x-11,y-5,22,11,c);EB(x-9,y,17,5,'#e8e4d8');pg(c,x+8,y,x+17,y-6,x+15,y,x+17,y+6);N(5,i=>P(x-3+i*3,y-3+i%2,'#8c5060'));EB(x-9,y-3,4,4,ZZ);P(x-8,y-2,INK);EB(x-10,y-10,12,8,o);EB(x-6,y-12,4,4,ZZ);R(x-5,y-4,3,11,o)};
tru(232,38,'#d89878',RJ);tru(300,34,'#a8b48c',AM);tru(268,62,'#c08ca8','#8c6cb4');
g.save();g.translate(338,62);tl(M3,2,-4,-8,-4,-46);mic(0,6,{c:GA[0],r:'#3c5078',b:2,h:'#3c5078',e:3});EB(-10,-15,20,17,'#d8f8ff40');R(-14,-5,3,4,AM);pg('#fff0a030',-14,-4,-40,-14,-40,8);g.restore();N(6,i=>EB(344+hs(i,1)*9,44-i*6,2+i%3,2+i%3,'#c8f8f8'));
N(9,i=>{const x=206+i*17,l=12+hs(i,3)*16;N(l,k=>R(x+3*sin(k*.3+i),h-k-hs(i,2)*30,2,1,'#3c8c84'))});
hoyo(56,44,56,30,(x,y)=>{R(x-20,y-3,38,3,M3);N(3,i=>{const X=x-14+i*13;R(X-3,y-9,7,6,[RJ,AZ,AM][i]);R(X+4,y-8,2,3,[RJ,AZ,AM][i])});EB(x-22,y-15,13,12,'#c8a8a0');EB(x-24,y-20,7,7,'#c8a8a0');EB(x-14,y-20,7,7,'#c8a8a0');P(x-18,y-10,INK);P(x-13,y-10,INK)})},
vivo(w,t){N(2,n=>{pingu(n);vapor(n);N(3,k=>patin(k,n))});N(3,k=>N(8,a=>almo(k,a)));
N(5,i=>{const u=(t*.55+i/5)%1,x=100+(i*7)%16-8+u*(4+i*3),y=-64+u*u*34,c=almo(i%3,fl(t*5+i*2)%8);D(c,x-c.width/2,y-c.height/2-(u<.2?sin(u*5*PI)*5:0))});
const q=t%4;if(q>2.6)D(draw0(),241,-73);
const a=t*.9;D(patin(0,fl(t*1.6)%2),170+14*sin(a)-19,24+4*cos(a)-28);D(patin(1,fl(t*1.4+.5)%2),352+15*sin(a*1.1+2)-19,46+5*cos(a*1.1+2)-28);
{const X=224+4*sin(t*.7),Y=rd(sin(t*2));EB(X-11,Y-7,23,9,RJ);N(4,i=>R(X-9+i*6,Y-6,3,6,ZZ));D(mcv('flota',{c:GA[2],r:TQ,e:1,b:1,sent:1}),X-14,Y-31);EB(X-11,Y-4,23,6,RJ);N(4,i=>R(X-8+i*6,Y-4,3,5,ZZ))}
N(6,i=>{const u=(t*.22+i/6)%1;D(vapor(i%2),204+i*18+sin(t+i)*4,-12-u*46)})},
piezas:[{x:22,f:()=>S(56,48,()=>{const m=(x,y,w,h,c)=>{R(x,y,w,h,c);R(x+w-4,y,4,h,dk(c,.2));R(x,y,w,3,CREAM);R(x,y+h-2,w,2,dk(c,.3));for(const q of [7,w-11])R(x+q,y+3,4,h-3,'#ffd040');R(x+w/2-5,y+7,10,3,dk(c,.4))};m(0,26,56,22,'#d83c4c');m(9,3,38,23,'#2f80d8');R(22,0,12,2,'#7a4a30');R(21,1,2,3,'#7a4a30');R(33,1,2,3,'#7a4a30');EB(22,14,12,10,'#fff8e8');EB(25,16,6,6,'#30b070');EB(22,37,11,9,'#fff8e8');pg('#f08030',24,44,27,38,31,44)}),pl:[[0,56,22],[9,47,45]]}],
obst:[{b:'st',x:216,f:()=>S(16,20,()=>{EB(1,10,14,11,(i,j)=>i>9||j>7?'#7cace8':'#c0e0ff');EB(3,3,10,9,(i,j)=>i>7?'#7cace8':'#c0e0ff');R(0,4,16,2,'#e8a820');R(4,1,8,3,'#ffd040');R(4,3,8,1,'#d02c40');P(5,7,INK);P(9,7,INK);pg('#ff7a1c',7,8,2,9,7,10);R(3,11,10,2,'#e83c4c');R(10,12,3,5,'#e83c4c');P(7,15,INK);P(7,17,INK)})},
{b:'wk',n:2,fps:8,v:30,x:150,f:i=>S(21,18,()=>{const y=i;R(3,3+y,16,12,'#e838a0');R(3,3+y,16,2,'#ff90d0');R(16,5+y,3,10,'#a82078');R(6,3+y,2,12,'#ffe040');R(13,3+y,2,12,'#ffe040');tl('#58406c',2,14,3+y,18,-1+y,20,0+y);EB(4,6+y,5,5,'#ffffff');EB(9,6+y,5,5,'#ffffff');R(5,8+y,2,2,INK);R(10,8+y,2,2,INK);R(7,12+y,4,1,INK);EB(3,14,4,4,'#30b0d8');EB(14,14,4,4,'#30b0d8');P(i?4:5,15,ZZ);P(i?15:16,16,ZZ)})},
{b:'fl',n:2,fps:8,v:50,y:[8,9],amp:1,x:268,f:i=>S(19,15,()=>{pg('#5c3828',12,6,18,0,18,5,14,10);EB(3,3,13,11,'#7a4a34');EB(2,1,9,9,'#7a4a34');EB(2,5,8,8,'#ff8030');EB(6,9,8,5,'#d8d0dc');R(7,10,1,3,'#3c2c3c');R(10,10,1,3,'#3c2c3c');R(3,2,5,1,'#ffffff');R(4,4,2,2,INK);pg('#ffd040',2,4,-1,5,2,7);pg('#a86848',8,6,15,i?1:12,13,i?6:14,8,9)})}]});
const draw0=()=>pose('parpa',44,18,()=>{EB(0,0,15,15,PN);EB(29,0,15,15,PN);ojo(1,1,12);ojo(30,1,12)});
E3.lu=[[74,-79,38,20],[9,-23,28,18],[67,-23,28,18],[47,-23,10,10]];N(15,o=>{const c=o%5,f=fl(o/5);if((f!==1||c<3)&&hs(c,f+3)>.4)E3.lu.push([11+c*21,-107+f*28,15,18])});STG.viste('lago',E3);
}
/* Santiago C: refugio, bosque y andarivel */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),N=(n,f)=>{for(let i=0;i<n;i++)f(i)},E=EB,LD=[-1,1],
par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k),
cj=f=>(c,...l)=>{for(let i=0;i<l.length;i+=4)f(l[i],l[i+1],l[i+2],l[i+3],c)},Rs=cj(R),Es=cj(E),
md=(k,w,h,f)=>memo(k,()=>draw(w,h,f)),D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),
hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+2.3)*43758.5453;return q-fl(q)},
BL='#ffffff',N0='#f4f8ff',N1='#d6e0f8',N2='#b8c8ec',N3='#98a8dc',CR='#fff4dc',RO='#d8453a',RS='#a02c40',AM='#f4b83c',AZ='#3a6ab0',VE='#3f8a68',LU='#ffd878',CH='#6a3a28',
MA=['#d09a62','#a86c42','#8a5436','#643a30'],RC=['#a8b0d8','#8088b8','#666a9c','#4c4c7c'],
F0='#f0a050',F1='#8a90a4',F2='#4c4860',F3='#f4e8dc',F4='#c88a58',
pe=(e,x)=>-rd(perfilE(e,x)),
clip=(...a)=>{g.save();g.beginPath();g.rect(...a);g.clip()},
som=(c,k=.28)=>mix(c,'#3a3474',k),
bola=(x,y,w,h,c)=>{E(x,y,w,h,som(c,.3));E(x,y,w-w*.1,h-h*.1,c);E(x+w*.1,y+h*.06,w*.55,h*.42,lt(c,.14))},
pelo=(x,y,w,h,c,n,l=4,s=1)=>N(n,i=>{const a=hs(i,s)*2*PI,r=hs(i,s+1)**.5*.9,X=x+w/2+cos(a)*r*w/2,Y=y+h/2+sin(a)*r*h/2;L(X,Y,X+(X>x+w/2?1:-1),Y+l,i%3?som(c,.18):lt(c,.28))}),
// colchón de nieve sobre cualquier cosa
ca=(x,y,w,k=4,s=1)=>N(w,i=>{const u=(i+.5)/w,a=k*min(1,sin(u*PI)*2.4)*(.8+.2*sin(i*.35+s)),b=1+hs(fl(i/3),s+x)*k*.6;R(x+i,y-a,1,a+b,N0);R(x+i,y-a*.3,1,a*.3+b,N1);R(x+i,y+b,1,1,N2)}),
hi=(x,y,w,m=8,s=1)=>N(w/4,i=>{const h=2+hs(i,s)*m;pg('#a8d0f4',x+i*4,y,x+i*4+3,y,x+i*4+1.5,y+h);R(x+i*4+1,y,1,h*.6,BL)}),
luz=(x,y,r)=>{for(const [k,a] of[[1,'16'],[.65,'22'],[.35,'34']])E(x-r*k,y-r*k,r*2*k,r*2*k,'#ffc860'+a)},
letr=(x,y,w,h,s,c,k=1)=>{R(x,y,w,h,som(c,.4));R(x,y,w,h-1,c);R(x,y,w,1,lt(c,.35));txt(s,x+w/2,y+(h-5*k)/2,CR,k,.5)},
ojos=(x,y,s,q,m,mi=[0,0],ir='#7a4a2c')=>{for(const d of LD){const X=x+d*s;if(m)tl(INK,2,X-q*.45,y+1,X-q*.2,y-q*.25,X+q*.2,y-q*.25,X+q*.45,y+1);else{E(X-q/2,y-q/2,q,q*1.08,BL);E(X-q*.36+mi[0],y-q*.34+mi[1],q*.74,q*.8,ir);E(X-q*.27+mi[0],y-q*.26+mi[1],q*.56,q*.62,INK);R(X-q*.24+mi[0],y-q*.28+mi[1],max(1,q*.24),max(1,q*.24),BL);R(X+q*.1+mi[0],y+q*.12+mi[1],1,1,BL)}}},
// michi abrigado. c pelo, p parka, g gorro, b bufanda, br brazos, z dormido, d mirada, ch chupalla
michi=(x,y,o={})=>{const d=o.d||1,c=o.c||F0,cl=lt(c,.5),co=som(c,.35),h=o.sit?18:22,T=y-h,p=o.p||RO;if(!o.nc)tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-10,x-d*7,y-12);
if(o.sit){E(x-6,y-8,14,8,som(p));R(x+d*4-2,y-3,6,3,o.bo||co)}else for(const a of[-4,2]){R(x+a,y-6,3,6,som(p,.4));R(x+a-(d<0?1:0),y-2,4,2,o.bo||'#4a4068')}
if(o.es)for(const a of[1,-1])tl(a>0?som(o.es):o.es,1,x-d*13,y-a,x+d*13,y-a,x+d*16,y-3-a);
pg(p,x-4,T+9,x+5,T+9,x+7,y-(o.sit?3:5),x-6,y-(o.sit?3:5));R(x+(d>0?-5:4),T+11,2,h-16,som(p));R(x,T+11,1,h-16,CR);
E(x-7,T,15,11,c);pg(c,x-7,T+4,x-7,T-4,x-2,T+1);pg(c,x+3,T+1,x+7,T-4,x+7,T+4);P(x-6,T-1,'#f0a0a0');P(x+6,T-1,'#f0a0a0');
if(o.g){R(x-3,T-3,7,4,o.g);R(x-4,T,9,2,CR);E(x-2,T-6,5,4,CR)}
if(o.ch){R(x-9,T,19,2,'#e8c878');R(x-4,T-4,9,4,'#e8c878');R(x-4,T-1,9,1,INK)}
if(o.b){R(x-5,T+10,11,2,o.b);R(x-d*4-1,T+11,3,6,o.b)}
const e=x+d*2;E(e-3,T+6,7,4,cl);if(o.z)Rs(INK,e-4,T+5,2,1,e+3,T+5,2,1);else Rs(INK,e-3,T+4,1,2,e+3,T+4,1,2);P(e,T+6,'#d0606a');if(o.cho)R(e-2,T+8,5,1,CH);else{P(e-1,T+8,co);P(e+1,T+8,co)}
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],som(p,i?.1:.3),2);R(x+m[0]-1,T+m[1]-1,3,3,o.gu||CR)})},
taza=(x,y,c=RO)=>{R(x,y,6,6,c);R(x,y,6,1,CH);R(x+6,y+1,2,1,c);R(x+7,y+1,1,4,c);R(x+6,y+4,2,1,c);P(x+1,y+3,CR)},
humo=(x,y,t,a=2,n=2)=>N(n,i=>{const q=(t*.45+i/n)%1;R(x+sin(q*6+i)*2,y-q*13*a/2,1+q*a,1+q*a,BL+(q<.5?'a0':'50'))}),
zeta=(x,y,t)=>N(2,i=>{const q=(t*.4+i/2)%1;txt('Z',x+q*7,y-q*13,q<.6?AZ:N3)}),
chin=(x,y,d=-1,c='#a8a4c0')=>{tl(som(c),3,x-d*7,y-3,x-d*12,y-6,x-d*13,y-11);E(x-8,y-10,16,10,c);E(x+d*5-6,y-13,12,10,lt(c,.12));for(const a of[-4,3])E(x+d*5+a-2,y-19,6,8,c),E(x+d*5+a-1,y-18,3,6,'#e8a8b8');P(x+d*8,y-9,INK);P(x+d*8,y-8,INK);P(x+d*11,y-7,'#d0606a')},
/* araucaria, lenga rojiza y pino lejano */
arau=(x,y,h,r,v=0,sd=1)=>{const K=c=>v?mix(c,'#a8bce8',v):c,t=K('#6a5060'),ve=['#8cba7c','#4f8a66','#2f6658'].map(K),B=y-h;R(x-3,B+r*.4,6,h-r*.4,t);R(x-3,B+r*.4,2,h-r*.4,K('#9a7c84'));N(h/6,i=>R(x-3+i%2*2,B+r+i*6,4,1,K('#4a3850')));
for(let j=0;j<4;j++){const Y=B+r*.75-j*r*.2,l=r*(1-j*.17);for(const d of LD)N(3,k=>{const q=l*(1-k*.3),X=x+d*q,Z=Y-r*(.1+k*.1);tl(ve[2],2,x,Y+2,x+d*q*.6,Y+3,X,Z);N(q/3,i=>{const u=(i+1)/(q/3),px=x+d*q*u,yy=Y+2-(u>.6?(u-.6)*r*.4:0);E(px-4,yy-5,8,7,ve[(i+k)%3?1:2]);if(i%2)E(px-3,yy-5,5,3,ve[0])});E(X-4,Z-5,8,7,ve[1]);E(X-4,Z-7,8,5,K(N0));R(X-3,Z-3,6,1,K(N2))})}
E(x-r*.6,B-2,r*1.2,r*.42,ve[1]);E(x-r*.6,B-5,r*1.2,r*.32,K(N0));E(x-r*.45,B+r*.12,r*.9,r*.1,K(N1));N(r/2,i=>{const a=hs(i,sd)*2-1,yy=B+r*(.2+hs(i,sd+1)*.45);E(x+a*r*.75-3,yy-2,7,4,K(i%3?N0:N1))})},
lenga=(x,y,h,v=0,sd=1)=>{const K=c=>v?mix(c,'#b8c0ea',v):c,t=K('#7a5a64'),H1=(...l)=>tl(t,2,...l);tl(t,4,x,y,x+1,y-h*.5);H1(x+1,y-h*.4,x-h*.22,y-h*.7);H1(x+1,y-h*.45,x+h*.24,y-h*.75);H1(x+1,y-h*.5,x+2,y-h*.9);
N(26,i=>{const a=hs(i,sd)*2*PI,q=hs(i,sd+1)**.6,X=x+cos(a)*q*h*.32,Y=y-h*.74+sin(a)*q*h*.24;E(X-5,Y-3,11,7,K(['#b84c3c','#d8743c','#e89c4c'][i%3]));if(i%3==0)E(X-4,Y-5,9,4,K(N0))})},
pino=(x,y,h,v=.4)=>N(h,j=>{const n=j%8,k=fl(j/8),u=j/h,q=(u*.21*h+n*.55)*(.8+hs(k,x)*.35),p=(u*.21*h+n*.55)*(.8+hs(k,x+3)*.35),a=c=>mix(c,'#a8bce8',v),W2=q+p+1;R(x-q,y-h+j,W2,1,a(n>5?'#2c5860':'#3f7068'));R(x-q,y-h+j,W2*.3,1,a('#5c9080'));const m=W2*(.75-n*.13)*(.7+hs(k,x+5)*.6);if(n<5)R(x-q+(W2-m)*hs(k,x+7),y-h+j,min(m,W2),1,n<3?mix(N0,'#a8bce8',v*.4):N2)}),
/* terreno */
lm=(e,a,b,f)=>{for(let x=a;x<b;x++){const y=-perfilE(e,x),h=f((x-a)/(b-a),x);if(h<1)continue;R(x,y-h,1,h+6,N2);R(x,y-h,1,h*.55,mix(N1,N2,.35));R(x,y-h,1,h*.25,N1);R(x,y-h,1,2,N0)}},
corte=(cv,x,y,p)=>N(cv.width,i=>g.drawImage(cv,i,0,1,cv.height,x+i,rd(y+i*p),1,cv.height)), // copia inclinada
suelo=(w,h,s)=>{R(0,0,w,h,RC[2]);N(w,x=>{const a=13+3*sin(x*.05+s)+2*sin(x*.17),b=29+5*sin(x*.031+s*2)+2*hs(fl(x/4),s),c=54+8*sin(x*.022+s)+4*hs(fl(x/5),s+1);R(x,0,1,c,N3);R(x,0,1,b,N2);R(x,0,1,a,N1);R(x,b,1,1,'#88a0dc');R(x,a,1,1,N0);R(x,c,1,2,RC[3]);R(x,c-3,1,3,N0);if(hs(fl(x/6),s+4)>.6)R(x,c+18+6*sin(x*.03),1,2,RC[1]);R(x,c+44+7*sin(x*.04+1),1,3,RC[3]);R(x,c+47+7*sin(x*.04+1),1,h,'#5a5a8c')});
N(w/9,i=>{const x=hs(i,s)*w,y=8+hs(i,s+1)*38;R(x,y,3+i%4*3,1,i%2?N0:N3)});N(w/22,i=>{const x=hs(i,s+2)*w,y=20+hs(i,s+3)*24;E(x,y,12+i%3*6,4,'#a8d8f4');R(x+3,y+1,6,1,BL)});
N(w/11,i=>{const x=hs(i,s+5)*w,y=68+hs(i,s+6)*(h-70),q=7+hs(i,s+7)*13;E(x,y,q,q*.6,RC[3]);E(x,y,q-1,q*.6-1,RC[i%3?1:2]);E(x+q*.2,y,q*.5,q*.25,RC[0])});
R(0,0,w,2,BL);R(0,2,w,1,'#7c98e0');R(0,3,w,2,N0)},
cueva=(x,y,w,h,c='#3c3868')=>{E(x-w/2-3,y-h-3,w+6,h+7,N0);E(x-w/2-1,y-h-1,w+2,h+3,'#7c8cc8');E(x-w/2,y-h,w,h,c);E(x-w*.38,y-h+3,w*.76,h*.7,lt(c,.12));R(x-w*.38,y-4,w*.76,4,N1);R(x-w*.38,y-4,w*.76,1,BL)},
/* guanaco: cuello largo, cara gris, orejas paradas; (x,y) base del cuello */
guan=(x,y,d,o={})=>{const c='#c8854c',G='#7c7088';pg(c,x-5,y,x+5,y,x+d*3+3,y-22,x+d*3-4,y-22);pg(CR,x+d*2,y,x+d*5,y,x+d*6,y-15,x+d*3,y-15);for(const a of[-2,3])pg(a<0?som(c):c,x+d*2+a-1,y-25,x+d*2+a,y-34,x+d*2+a+3,y-25);E(x+d*4-6,y-29,12,10,c);E(x+(d>0?5:-14),y-26,9,7,G);P(x+d*12,y-24,INK);R(x+d*8-1,y-21,4,1,INK);
if(o.l){R(x+(d>0?2:-9),y-27,8,4,INK);R(x+(d>0?4:-7),y-26,2,1,'#7ad0f0');R(x+d*0-2,y-26,5,1,INK)}else{R(x+d*5-1,y-26,2,o.z?1:3,INK);if(!o.z)P(x+d*5-1,y-26,BL)}if(o.b){R(x-5,y-9,11,4,o.b);R(x-d*5-1,y-7,4,9,o.b)}if(o.g){E(x+d*3-6,y-33,12,8,o.g);R(x+d*3-6,y-28,12,2,CR);E(x+d*3-2,y-37,5,5,CR)}},
chile=(w,h,n)=>md('fl'+n,w,h+6,()=>N(w,i=>{const y=2+rd(sin(i*.32-n*PI/2)*1.8*i/w),s=sin(i*.32-n*PI/2+1)>.2;R(i,y,1,h/2,i<h/2?(s?AZ:som(AZ)):(s?BL:N2));R(i,y+h/2,1,h/2,s?RO:RS);if(i>1&&i<h/2-1)R(i,y+h/4-(i==rd(h/4)?1:0),1,i==rd(h/4)?3:1,BL)}));

/* ---- refugio: el San Bernardo gigante sirve chocolate caliente del barrilito ---- */
{
const perro=n=>md('pe'+n,136,134,()=>{g.translate(68,130);const c='#c0703c',o='#7c4034',b='#fbf4ee';
bola(-46,-70,92,70,c);pelo(-44,-66,88,60,c,60,5,3);E(-27,-72,54,68,som(b,.12));E(-24,-72,46,64,b);
for(const d of LD){bola(d*36-20,-38,40,36,c);pelo(d*36-18,-36,36,28,c,16,4,5);E(d*44-18,-13,36,13,som(b,.2));E(d*44-18,-13,33,11,b);N(3,i=>R(d*44-8+i*8,-7,1,6,som(b,.35)));
R(d*17-8,-46,17,40,som(b,.16));R(d*17-8,-46,14,40,b);E(d*17-11,-13,23,13,som(b,.22));E(d*17-11,-13,21,11,b);N(2,i=>R(d*17-4+i*7,-7,1,6,som(b,.4)))}
for(const d of LD){pg(som(o,.25),d*30,-114,d*44,-116,d*56,-96,d*55,-74,d*46,-66,d*36,-80);pg(o,d*30,-114,d*43,-114,d*53,-96,d*52,-76,d*46,-70,d*37,-84);tl(lt(o,.2),1,d*42,-110,d*49,-96,d*48,-80)}
bola(-39,-120,78,58,c);pelo(-36,-118,72,28,c,26,4,8);for(const d of LD)E(d*21-13,-109,26,27,o);
pg(b,-4,-120,4,-120,7,-104,13,-88,-13,-88,-7,-104);
E(-32,-90,34,34,som(b,.24));E(-2,-90,34,34,som(b,.24));E(-32,-91,33,31,b);E(-1,-91,33,31,b);E(-14,-94,28,20,b);
pg('#a03850',-9,-66,9,-66,7,-60,-7,-60);E(-7,-66,14,n==2?21:17,'#e8707c');R(0,-64,1,9,'#c04c60');tl(som(b,.55),1,0,-80,0,-70,-8,-66,-18,-65,-25,-69);tl(som(b,.55),1,0,-70,8,-66,18,-65,25,-69);
E(-11,-95,22,14,'#3a2c44');E(-8,-94,10,5,'#7c6c8c');P(-6,-85,INK);
N(3,i=>{P(-22+i*4,-77+i%2*3,som(b,.4));P(14+i*4,-77+i%2*3,som(b,.4))});
ojos(0,-98,20,14,n==1,[0,1]);if(n!=1)for(const d of LD){pg(o,d*12,-107,d*30,-107,d*29,-99,d*26,-102,d*20,-105,d*12,-104);R(d*20-4,-91,8,1,'#e8a080')}for(const d of LD)tl(lt(c,.35),2,d*13,-112,d*20,-115,d*27,-112);
// collar y barril
pg(RO,-32,-62,-22,-56,22,-56,32,-62,28,-50,-28,-50);pg(RS,-28,-53,28,-53,26,-50,-26,-50);
E(-29,-57,58,29,MA[3]);R(-23,-57,46,29,MA[2]);E(-26,-56,52,26,MA[1]);N(5,i=>R(-24,-52+i*5,48,1,MA[2]));R(-14,-56,28,3,MA[0]);for(const x of[-20,16])Rs(LU,x,-57,4,28),R(x+3,-57,1,28,'#b87c30');
R(-15,-50,30,13,RO);R(-15,-50,30,1,'#f08070');txt('CHOCO',0,-46,CR,1,.5);R(-2,-32,5,5,'#b87c30');R(-4,-32,9,2,LU);R(-1,-28,3,3,LU);
ca(-18,-119,36,5,3);E(8,-134,10,8,'#5a5064');E(5,-131,8,8,RO);E(12,-137,7,7,'#5a5064');R(18,-135,3,1,AM);P(15,-135,BL);R(2,-131,5,2,'#5a5064')}),
cola=n=>md('col'+n,40,40,()=>{const a=n?6:0;tl('#8a4c34',11,8,34,24,30-a,30,14-a+6);tl('#c0703c',8,8,33,23,29-a,29,15-a+6);E(23,6-a+4,13,14,'#fbf4ee')}),
coci=n=>md('coc'+n,34,34,()=>michi(16,33,{c:F3,p:BL,ch:1,nc:1,br:[[-9,n?9:13],[9,14]]})),
pisa=()=>draw(100,66,()=>{ // pisanieve, de perfil, mirando a la derecha
R(6,44,72,18,'#3c3854');E(2,42,22,22,'#3c3854');E(62,42,22,22,'#3c3854');N(17,i=>Rs('#6c6888',3+i*5,42,3,2,3+i*5,62,3,2));N(4,i=>{E(9+i*17,46,14,14,'#8c88a8');E(12+i*17,49,8,8,'#4c4868');P(16+i*17,51,BL)});
R(4,26,66,18,RO);R(4,26,66,3,'#f07c68');R(4,38,66,6,RS);R(6,31,42,8,CR);
R(36,4,34,24,RS);pg('#8cc4ec',40,7,64,7,70,26,40,26);pg('#c0e4fc',56,7,61,7,55,26,49,26);R(36,2,32,3,RO);R(8,18,24,9,'#5a5478');N(4,i=>R(10+i*6,20,3,6,'#3c3854'));R(26,8,4,11,'#8c88a8');
guan(50,30,1,{l:1,b:AM});tl('#3c3854',2,64,28,61,20);R(58,22,6,3,'#c8854c');R(36,26,34,4,RO);
tl('#8c88a8',4,74,50,88,46);pg(AM,86,32,95,30,90,48,98,63,88,63,84,48);pg('#fce08c',86,32,89,32,86,48,90,63,88,63,84,48);R(67,33,5,5,LU);tl('#8c88a8',3,4,44,-2,40)}),
e={w:400,perfil:[[150,-62,116]],
fondo(w){const y=x=>pe(e,x);
for(const [x,h] of[[122,70],[140,92],[160,76],[248,84],[266,104],[284,70],[390,96],[374,74]])pino(x,y(x)+2,h,.45);
lm(e,104,w,(u,x)=>x<272?10+22*sin((x-104)/168*PI)**.8:10+12*sin((x-272)/128*PI)**.7);
N(9,i=>N(20,j=>{const x=150+i*3+j*5;R(x,y(x)-6-i*2.4,3,1,i%2?N3:N0)})); // huella peinada
// chimenea y casa
R(82,-104,17,50,RC[2]);N(9,j=>N(3,i=>R(82+i*6-(j%2)*2,-103+j*6,5,5,RC[(i+j)%3?1:0])));R(80,-107,21,4,RC[3]);ca(80,-107,21,5);
R(4,-48,102,48,MA[2]);N(8,j=>{R(4,-48+j*6,102,5,MA[1]);R(4,-48+j*6,102,1,MA[0]);N(6,i=>R(8+hs(i,j)*88,-45+j*6,6,1,MA[2]))});pg(MA[2],2,-46,55,-94,108,-46);N(17,i=>{const x=4+i*6,q=48*(1-abs(x+3-55)/53);R(x,-46-q,5,q,MA[1]);R(x,-46-q,1,q,MA[0])});
for(const x of[4,102]){R(x,-48,5,48,MA[3]);N(8,j=>E(x-1,-48+j*6,7,6,j%2?MA[0]:MA[1]))}
R(2,-9,106,9,RC[2]);N(14,i=>{E(2+i*7.5,-9+i%2,8,8,RC[i%3])});
luz(66,-26,30);
// techo cargado
for(const d of LD){pg(MA[3],55,-96,55,-88,55+d*62,-37,55+d*62,-45);pg(N2,55,-108,55,-94,55+d*63,-41,55+d*64,-52);pg(N0,55,-110,55,-99,55+d*62,-46,55+d*64,-56,55+d*40,-80);N(9,i=>{E(55+d*(6+i*7)-6,-104+i*5.9,13,11,N0);R(55+d*(6+i*7)-3,-97+i*5.9,7,2,N1)})}
hi(-6,-41,14,9,2);hi(102,-41,14,9,3);
// altillo y nombre
for(const [d,c] of[[-1,AM],[1,'#5a8ae0']]){tl(som(c),4,55-d*20,-68,55+d*17,-98);tl(c,2,55-d*20,-68,55+d*17,-98,55+d*20,-98)}
E(47,-88,17,17,MA[3]);E(49,-86,13,13,LU);clip(49,-86,13,12);michi(55,-62,{c:F1,g:AZ,nc:1,z:1});g.restore();
R(22,-69,2,4,MA[3]);R(86,-69,2,4,MA[3]);letr(22,-66,66,15,'REFUGIO',RO,2);ca(22,-66,66,3,5);
// puerta con corona
R(11,-34,20,34,MA[3]);R(13,-32,16,32,VE);N(3,i=>R(13+i*5,-32,1,32,som(VE)));R(13,-32,16,1,lt(VE));E(16,-28,10,10,'#2f6650');E(19,-25,4,4,'#a8d0b8');P(17,-26,RO);P(24,-22,RO);P(21,-19,RO);R(26,-14,2,2,LU);R(9,-2,24,2,CR);
// mostrador
R(36,-40,64,26,MA[3]);R(38,-38,60,23,'#ffcf78');R(38,-38,60,5,'#ffe4a4');N(3,i=>{R(41+i*7,-37,1,3,MA[3]);E(39+i*7,-35,6,6,[RO,AZ,VE][i])});R(74,-29,22,2,MA[2]);N(5,i=>{R(75+i*4,-33,3,4,[RO,CR,AZ,AM,VE][i])});
pg('#fce08c',34,-46,102,-46,104,-39,32,-39);N(9,i=>pg(RO,34+i*8,-46,38+i*8,-46,38+i*8.2,-39,33+i*8.2,-39));
R(33,-15,70,15,MA[2]);R(33,-15,70,3,MA[0]);R(33,-15,70,1,CR);R(35,-11,66,11,AZ);txt('CHOCOLATE CALIENTE',68,-8,CR,1,.5);
R(72,-20,22,5,CR);N(5,i=>{E(71+i*4.5,-23+i%2,7,5,i%2?'#e89838':'#f8b850');P(74+i*4.5,-21+i%2,'#b86428')});R(44,-18,20,4,'#4a4468');R(42,-19,24,2,'#6c6888');
// esquíes en la nieve, botas y medias colgadas
tl('#8a86a8',1,106,-52,128,-53,148,-62);[[111,RO],[121,AZ],[131,AM],[139,'#8a5ac0']].forEach(([x,c],i)=>{const Y=-52-(i>1?i*2-2:0);R(x+1,Y,1,3,CR);R(x,Y+2,4,8,c);R(x,Y+8,7,3,c);if(i%2){R(x,Y+4,4,1,CR);R(x,Y+6,4,1,CR)}else{R(x,Y+11,7,1,INK);R(x,Y+2,4,2,CR)}});
R(147,-94,2,94,'#8a86a8');E(145,-97,6,6,LU);
corte(pisa(),158,y(158)-62,62/116);[...'PISANIEVE'].forEach((s,i)=>txt(s,167+i*4,rd(y(158)-24+i*2.2),RS));
ca(268,y(275)-1,20,6,4);
},
piso(w,h){suelo(w,h,1);cueva(74,60,84,36);luz(74,40,18);chin(56,56,1);chin(94,56);R(68,50,14,2,MA[0]);R(74,52,2,4,MA[2]);taza(69,44,AZ);R(76,46,3,4,RO);R(73,28,1,5,'#8c88a8');E(71,32,6,5,LU);
cueva(330,70,96,38);E(292,58,30,9,'#8a5a4c');bola(300,46,40,21,'#8a6a70');E(294,53,14,11,'#a88488');Rs(INK,297,58,4,1);E(292,59,4,3,INK);R(308,54,30,13,RO);N(4,i=>R(310+i*8,54,3,13,CR));R(350,61,14,6,MA[1]);R(355,55,3,6,CR);R(356,53,1,2,AM);txt('Z',318,41,BL);
tl(AM,2,176,40,206,26,210,27);tl(RO,3,240,96,240,88);E(232,96,20,8,RO);R(238,86,8,4,CR)},
vivo(w,t){const y=62,X=332;N(3,perro);humo(90,-108,t,7,4);D(chile(26,16,fl(t*5)%4),149,-94);
D(cola(fl(t*5)%2),X+34,y-58);D(perro(t%3.4<.18?1:fl(t*1.6)%2*2),X-68,y-130);
// chorrito que cae en la taza
R(X,y-25,1,2,CH);D(md('ven',30,34,()=>{michi(14,33,{c:F2,p:AM,g:RO,nc:1,br:[[-4,2],[5,2]]});R(10,2,10,8,AZ);R(10,2,10,2,CH);R(20,4,2,4,AZ)}),X-14,y-33);humo(X+3,y-32,t);
D(md('col2',60,32,()=>{michi(12,31,{c:F0,p:VE,b:RO,d:-1,cho:1,br:[[-8,14],[3,14]]});taza(0,10,RO);michi(38,31,{c:F1,p:RO,g:AZ,d:-1,br:[[-7,13],[5,13]]});taza(26,10,AM)}),X+20,y-31);
D(md('sies',34,20,()=>{michi(18,19,{sit:1,c:F4,p:AZ,z:1,d:-1,b:AM,g:VE});}),X-60,y-19);zeta(X-52,y-24,t);
// el cocinero y la sopaipilla que da vueltas
const q=(t*.8)%1;D(coci(q<.3?1:0),40,-49);const s=sin(q*PI);if(q>0)E(52-(q*4%2<1?3:2),-21-s*13,q*4%2<1?6:4,q*4%2<1?3:5,'#f8b040');
if(fl(t*4)%2){const bx=158+52,by=pe(e,bx)-60;R(bx,by-4,5,4,'#ffb030');E(bx-6,by-9,17,14,'#ffb03040')}else R(158+52,pe(e,210)-64,5,4,'#c86828');
N(4,i=>{const p=(t*1.3+i/4)%1,x=254+p*12;R(x,-perfilE(e,x)-4-sin(p*PI)*12-i,2,2,BL)})},
piezas:[{x:103,f:()=>S(44,34,()=>{ // tazón gigante con malvavisco que rebota
tl(RO,4,38,13,42,15,42,23,37,26);R(2,9,36,20,RO);pg(RO,2,28,38,28,33,34,7,34);R(2,9,5,20,'#f07c68');R(32,9,6,20,RS);pg(RS,32,28,38,28,33,34,28,34);R(1,7,38,3,CR);R(3,7,34,2,CH);
E(12,14,17,15,CR);pg(CR,13,20,13,12,18,16);pg(CR,28,20,28,12,23,16);Rs(INK,16,20,2,3,23,20,2,3);R(20,24,2,1,RO);
R(4,3,32,5,'#ffd0dc');R(4,2,32,2,CREAM);R(4,6,32,2,'#e8a0b8');R(14,4,1,3,'#e8a0b8');R(25,4,1,3,'#e8a0b8')}),pl:[[3,37,31,'b']]}],
obst:[
{b:'st',x:300,f:()=>S(13,17,()=>{R(2,4,9,13,'#2f9a8a');R(2,4,3,13,'#6ad0b8');R(9,4,2,13,'#1f6a68');R(2,8,9,4,AM);R(3,0,7,4,RO);R(3,0,3,4,'#f08070');R(11,6,2,7,RS);Rs(INK,4,9,1,2,8,9,1,2);P(6,11,INK)})},
{b:'wk',v:28,x:225,n:2,fps:6,hb:[17,11],f:i=>S([24,1],[15,4],()=>{R(1,12,21,2,'#e07820');pg('#e07820',0,14,0,8,3,8,3,12);R(2,9,20,3,'#ffb030');R(4,14,17,1,'#5a4a78');E(7,4,11,7,AZ);E(4,-2,12,9,F0);pg(F0,4,2,4,-5,8,-1);pg(F0,11,-1,15,-5,15,2);R(5,-2,10,2,RO);Rs(INK,6,2,1,2,11,2,1,2);R(8,4,2,1,RS);tl(RO,2,15,6,19,i?3:6,22,i?5:3)})},
{b:'hg',x:64,f:()=>S(18,34,()=>{ // una loica se lleva una bota
E(5,3,11,8,'#6a5470');E(3,5,7,6,'#f04038');E(2,0,8,7,'#6a5470');R(0,3,2,1,AM);R(4,2,2,2,BL);P(4,2,INK);pg('#8a7090',9,5,17,-1,15,8);tl('#fff',1,8,11,8,17);R(5,16,8,13,'#7a3ad0');R(5,16,3,13,'#a878f0');pg('#7a3ad0',5,24,-1,27,-1,32,13,32,13,24);R(-1,31,15,3,'#4a2a80');R(4,15,10,3,AM);R(6,21,6,1,AM);R(5,25,6,1,AM)})}]};
e.sil=()=>{D(cola(0),366,4);D(perro(0),264,-68)};e.lu=[[38,-38,60,23],[49,-86,13,12]];STG.viste('refugio',e);
}

/* ---- bosque: el huemul gigante con una casita de pájaros entre los cuernos ---- */
{
const hue=n=>md('hu'+n,150,150,()=>{g.translate(75,146);const c='#b0845c',o='#5c4048',b='#f0dcc0';
bola(-60,-52,120,52,c);pelo(-58,-50,116,46,c,70,4,3);E(38,-30,24,28,b);
for(const d of LD){bola(d*28-26,-20,52,20,lt(c,.05));R(d*28-24,-9,1,5,som(c));E(d*7-9,-10,18,10,o);R(d*7,-8,1,8,som(o,.5));E(d*7-6,-9,6,3,'#8c6c70')}
pg(som(c,.25),-22,-86,22,-86,27,-30,-27,-30);pg(c,-20,-86,16,-86,22,-30,-24,-30);E(-15,-48,30,32,b);pelo(-14,-46,28,28,b,22,4,6);
for(const d of LD){pg(som(c,.3),d*18,-106,d*36,-122,d*58,-126,d*54,-108,d*40,-96,d*22,-92);pg(c,d*18,-106,d*36,-121,d*56,-124,d*50,-108,d*38,-98,d*22,-94);pg('#f0b8a8',d*24,-102,d*38,-115,d*52,-120,d*46,-107,d*34,-100);
tl('#8a6450',5,d*11,-108,d*16,-126,d*20,-143);tl('#8a6450',4,d*13,-117,d*25,-126,d*28,-136);tl('#d8b088',2,d*10,-108,d*15,-126,d*19,-143);tl('#d8b088',1,d*14,-118,d*24,-126,d*27,-136)}
bola(-25,-113,50,42,c);pelo(-23,-112,46,18,c,18,3,9);pg(c,-22,-90,22,-90,15,-68,-15,-68);bola(-17,-86,34,27,b);
pg(o,-3,-76,3,-76,5,-94,13,-108,9,-110,0,-99,-9,-110,-13,-108,-5,-94);E(-10,-84,20,13,'#33283c');E(-7,-83,9,4,'#7c6c84');R(0,-72,1,5,o);tl(o,1,-9,-68,-4,-65,0,-67,4,-65,9,-68);
for(const d of LD){E(d*17-9,-101,18,18,lt(c,.35));E(d*19-6,-80,10,6,'#e8948870')}ojos(0,-92,17,13,n==1,[0,1]);if(n!=1)for(const d of LD){tl(INK,2,d*10,-98,d*17,-100,d*24,-97);tl(INK,1,d*24,-97,d*27,-100)}
// bufanda tejida
E(-28,-62,56,18,som(VE));E(-28,-63,55,15,VE);N(9,i=>R(-25+i*6,-61+(i%8?0:2),3,11,i%2?AM:'#64b088'));R(12,-52,14,32,VE);N(5,i=>R(12,-49+i*7,14,3,AM));N(5,i=>R(12+i*3,-20,2,4,CR));
// casita de pájaros
R(-9,-128,18,19,RO);R(-9,-128,5,19,'#f07c68');pg(MA[3],-13,-127,0,-140,13,-127);pg(N0,-13,-128,0,-143,13,-128,8,-127,0,-135,-8,-127);E(-4,-125,8,8,INK);R(-1,-116,2,4,MA[0]);ca(-22,-107,14,2);ca(8,-107,14,2)}),
zo=n=>md('zo'+n,64,52,()=>{const c='#d07c48',G='#8c7c84';tl(G,8,46,44,56,38,56,26);E(52,18,9,12,INK);E(16,22,32,29,som(c));E(16,22,28,28,c);E(24,20,20,14,G);E(12,42,20,9,c);E(10,46,12,5,'#4c3c48');E(30,46,14,5,'#4c3c48');
E(14,4,28,22,c);E(20,4,16,8,G);pg(c,14,12,13,0,22,6);pg(c,34,6,43,0,42,13);pg('#4c3c48',15,8,14,2,19,6);pg('#4c3c48',37,6,42,2,41,9);pg(CR,14,18,42,18,34,26,28,28,22,26);E(25,17,7,5,INK);if(n)Rs(INK,18,13,5,2,34,13,5,2);else for(const x of[18,34]){E(x,11,6,7,BL);E(x+1,13,4,5,INK)}tl('#8a4c34',1,18,8,23,n?8:10);tl('#8a4c34',1,38,n?6:8,34,10);
if(n==1){tl(c,5,42,32,48,20,42,8);E(39,4,7,6,'#4c3c48')}else E(44,30,7,7,'#4c3c48');
pg('#e8d4a0',2,30,16,28,30,31,46,28,46,47,30,50,16,47,2,49);pg('#fff0c4',2,30,16,28,16,47,2,49);pg('#fff0c4',30,31,46,28,46,47,30,50);tl(RO,1,6,44,12,36,20,42,26,34,34,43,40,34);Rs(RO,39,32,3,3);E(20,33,8,6,'#7ab8d8');pg(VE,8,36,11,31,14,36);pg(N3,32,39,36,33,40,39);E(0,37,6,6,'#4c3c48')}),
andino=n=>md('an'+n,92,74,()=>{g.translate(46,38);const c='#aca4bc',K='#c07c58',a=[-14,0,12][n],l=[4,0,-4][n];
for(const d of LD)N(5,i=>{const q=-16+i*8;const l=d*(44-abs(i-2)*5);pg(i%2?'#a4b6e8':'#b0c0ee',d*8,-6,l,q-3,l+d,q+2,l,q+6,d*8,2)});for(const d of LD)pg('#a4b6e8',d*4,14,d*26,30,d*12,35,0,22);E(-20,-31,40,38,'#a4b6e8');
N(18,i=>E(4+i*1.9,13-sin(i/4)*3-(i>11?(i-11)*.9:0),8,9,i%5>2?'#54486c':c));
for(const d of LD){tl(som(c),9,d*8,0,d*32,a+1);tl(c,7,d*8,-1,d*32,a);E(d*34-5,a-5,11,11,c);E(d*35-2,a-1,5,4,'#e88c90');N(3,i=>P(d*35-3+i*3,a-3,'#e88c90'));tl(c,9,d*6,16,d*(18+l),27);E(d*(19+l)-5,22,11,11,c);E(d*(19+l)-2,26,5,4,'#e88c90')}
bola(-13,-10,26,34,c);E(-8,-7,16,26,CR);for(const d of LD){pg(c,d*4,-28,d*16,-37,d*17,-20);pg('#e8a0a8',d*8,-28,d*14,-34,d*15,-24);for(const j of[-1,5,11])R(d*10-2,j,5,2,K);R(d*24-1,(a+1)*.6-4,2,7,K)}bola(-17,-31,34,27,c);E(-10,-18,20,13,CR);E(-4,-19,8,5,'#d0606a');tl(INK,1,-5,-12,0,-14,5,-12);E(-2,-12,5,5,'#e8707c');for(const d of LD){tl(INK,2,d*12,-20,d*9,-23,d*5,-20);tl('#6a4848',2,d*4,-13,d*9,-14)}N(3,i=>R(-4+i*4,-30,1,4,som(c)))}),
buho=n=>md('bu'+n,30,36,()=>{const c='#a88474';E(3,8,23,27,som(c));E(3,8,21,26,c);N(12,i=>R(8+i%4*4,20+fl(i/4)*4,2,2,som(c)));E(3,1,23,18,c);pg(c,3,8,2,0,10,4);pg(c,18,4,27,0,25,8);E(4,5,11,11,CR);E(14,5,11,11,CR);for(const x of[7,16])if(n)R(x,10,6,2,INK);else{E(x,7,7,7,AM);E(x+2,9,3,4,INK)}pg('#e08838',12,12,17,12,14,17);R(4,18,21,5,RO);N(4,i=>R(6+i*5,18,2,5,CR));R(17,22,6,10,RO);R(17,27,6,2,CR);Rs('#e08838',9,33,4,2,16,33,4,2)}),
pudu=()=>md('pud',40,24,()=>{const c='#a05c44';bola(8,7,28,16,c);E(1,9,17,12,lt(c,.08));for(const x of[3,12])E(x,3,6,9,c);E(0,14,8,6,'#d8a080');R(0,15,2,3,INK);Rs(INK,5,14,4,1);E(12,18,18,5,som(c));R(15,8,10,12,AZ);N(3,i=>R(15,9+i*4,10,1,CR))}),
e={w:400,perfil:[[140,-72,142]],
fondo(w){const y=x=>pe(e,x);
for(const [x,h,r] of[[48,104,24],[92,120,26],[176,112,26],[226,122,28],[262,96,22],[300,128,28],[386,118,24]])arau(x,y(x),h,r,.62,x);
for(const [x,h] of[[72,50],[200,58],[246,64],[288,62],[372,70]])pino(x,y(x),h,.5);
lm(e,0,w,(u,x)=>x<140?8+5*sin(x*.05):x<284?14+52*sin((x-140)/144*PI)**.8:10+5*sin(x*.06));
// cascada congelada, con un pez sorprendido adentro
{const X=84;pg(RC[2],X-24,2,X-22,-62,X-14,-88,X+8,-96,X+34,-90,X+44,-60,X+48,2);N(34,i=>{const a=hs(i,3)*60-20,b=-hs(i,4)*82;E(X+a,b-6,14,9,RC[i%4]);R(X+a+3,b-5,6,1,RC[0])});ca(X-16,-90,54,7,2);
pg('#78b4e8',X-8,-86,X+26,-86,X+32,0,X-14,0);N(12,i=>{const x=X-11+i*3.6,h=60+hs(i,1)*26;pg(['#a8dcf8','#d0f0fc','#90c8f0'][i%3],x-1,-86,x+4,-86,x+3,-86+h,x+1,-80+h);R(x+1,-84,1,h*.7,i%2?BL:'#c0e8fc')});N(8,i=>{const a=X-14+i*6;pg('#b8e4fa',a,0,a+7,0,a+3,-6-hs(i,5)*12)});
E(X-3,-66,24,16,'#5a98d8');E(X+1,-63,15,9,'#f08c50');pg('#f08c50',X+13,-58,X+19,-63,X+19,-54);E(X+3,-62,5,5,BL);P(X+5,-60,INK);R(X+1,-57,2,2,INK)}
arau(12,0,140,32,0,2);arau(154,y(154),150,34,0,5);
// flechas que no se ponen de acuerdo
R(37,-82,3,82,MA[2]);R(37,-82,1,82,MA[0]);pg(MA[1],22,-80,54,-80,60,-75,54,-70,22,-70);R(22,-80,32,1,MA[0]);txt('POR ACÁ',25,-77,CR);pg(MA[1],20,-67,54,-67,54,-56,20,-56,14,-61);R(20,-67,34,1,MA[0]);txt('POR ALLÁ',21,-63,CR);ca(22,-81,32,2);
// rama del búho
tl('#6a5060',4,156,y(156)-66,176,y(156)-70,188,y(156)-68);ca(162,y(156)-71,26,3);
lenga(278,y(278)+2,92,.05,3);lenga(384,y(384)+2,104,0,7);
for(const [x,q] of[[132,12],[268,16],[386,12]])ca(x-10,y(x)+1,22,q*.6,x);
N(5,i=>{const x=296+i*22;tl('#8a5a64',1,x,72,x-3,64);tl('#8a5a64',1,x,72,x+4,62);Rs(RO,x-4,63,2,2,x+3,61,2,2)})},
piso(w,h){suelo(w,h,4);for(const X of[12,154,278,384])for(const d of LD){tl('#7a5a64',3,X,3,X+d*8,14,X+d*7,26,X+d*18,42);tl('#7a5a64',2,X+d*7,24,X+d*22,28,X+d*28,36);tl('#a88890',1,X+d*7,13,X+d*6,25)}
cueva(88,66,84,36,'#4c3450');luz(88,46,18);E(62,45,22,16,'#d07c48');E(58,43,14,12,'#d07c48');pg('#d07c48',59,46,59,39,64,44);pg('#d07c48',66,44,71,39,71,46);Rs(INK,61,49,3,1,67,49,3,1);E(56,57,30,5,'#8c7c84');for(const [x,y] of[[92,34],[108,38]]){R(x,y,13,10,'#fff0c4');tl(RO,1,x+2,y+7,x+6,y+3,x+10,y+6)}R(96,54,22,2,MA[0]);R(99,56,2,6,MA[1]);R(114,56,2,6,MA[1]);R(104,48,3,6,CR);P(105,47,AM);
cueva(332,72,90,36);N(7,i=>E(310+i*8,60-(i%2)*5,9,7,i%2?'#c87840':'#a85c34'));N(7,i=>P(314+i*8,59-(i%2)*5,'#f0b878'));chin(300,68,1,'#b08c80');E(246,46,9,7,RO);R(253,48,4,5,RO);R(246,52,8,3,CR)},
vivo(w,t){const X=338,y=72;N(2,hue);N(3,zo);N(2,buho);D(hue(t%4<.2?1:0),X-75,y-146);if(t%3>1.4){E(X-4,y-125,8,8,'#c86838');Rs(INK,X-2,y-122,1,1,X+1,y-122,1,1);R(X-1,y-121,2,2,AM)}
D(pudu(),X-62,y-22);zeta(X-54,y-24,t);D(md('chu',44,18,()=>{for(const [x,c] of[[0,'#c86838'],[22,'#6a80b8']]){E(x+2,4,13,10,c);E(x,1,9,8,c);R(x,5,2,1,AM);R(x+4,3,1,2,INK);pg(som(c),x+12,8,x+18,1,x+16,10);Rs(INK,x+6,14,1,3,x+9,14,1,3);E(x+2,8,7,5,CR)}}),X+18,y-64+(fl(t*3)%2));
D(andino([0,1,2,1][fl(t*4)%4]),206-46,pe(e,206)-52);N(4,i=>{const q=(t*.9+i/4)%1;R(206+(i%2?1:-1)*(38+q*10),-perfilE(e,206)-18-sin(q*PI)*16+q*8,2,2,BL)});
D(zo(t%3<1?1:t%3<1.2?2:0),30,-51);if(t%3<1)txt('?',84,-58,RO,2);
D(buho(t%2.7<.25?1:0),162,pe(e,156)-104);
{const q=(t*.5)%1;N(5,i=>R(143+i*4+sin(q*5+i)*2,-96+q*96+i%2*5,2,2,BL+(q<.8?'e0':'60')))}
N(2,i=>{const q=(t*.7+i*.5)%1;R(92+i*12,-70+i*28,1,3,BL);if(q<.3){R(91+i*12,-69+i*28,3,1,BL)}})},
piezas:[{x:84,f:()=>S(52,54,()=>{ // tronco hueco con alguien adentro, y un tocón arriba
R(3,28,48,26,MA[2]);E(-1,28,16,26,MA[0]);E(2,31,11,20,'#3a2840');N(5,j=>R(16,34+j*4,30-j%2*6,1,MA[3]));N(4,i=>R(18+i*8,32+i%3*6,5,1,MA[0]));E(4,38,3,4,AM);E(9,38,3,4,AM);P(5,40,INK);P(10,40,INK);E(34,37,11,11,MA[0]);E(37,40,5,5,MA[3]);
R(2,28,49,3,N2);R(1,25,51,3,CREAM);N(12,i=>R(3+i*4,30,3,1+hs(i,1)*4,N0));
R(27,5,19,20,MA[1]);R(27,5,5,20,MA[0]);R(42,5,4,20,MA[3]);R(33,10,2,12,MA[2]);R(38,8,1,14,MA[2]);R(25,1,23,3,CREAM);R(25,4,23,2,N2);N(5,i=>R(26+i*5,5,3,1+hs(i,2)*4,N0))}),pl:[[0,51,29],[25,47,53]]}],
obst:[
{b:'wk',v:26,x:300,n:2,fps:6,hb:[17,11],f:i=>S([24,1],[16,2],()=>{const c='#f07830';tl(c,4,17,7,21,4,23,1);E(20,-2,5,6,INK);E(6,5,14,8,c);Rs('#4c2c40',i?7:9,12,2,4,i?16:14,12,2,4,11,12,2,3);E(0,0,12,10,c);pg(c,1,3,1,-3,5,1);pg(c,7,1,11,-3,11,3);R(0,6,6,3,BL);R(0,6,2,2,INK);R(4,3,2,2,INK);R(10,2,7,7,AZ);R(10,2,7,2,AM);R(9,8,3,3,RO)})},
{b:'hp',v:24,bh:15,per:.85,x:235,n:2,hb:[13,11],f:i=>S(20,18,()=>{const c='#9a6ad0';E(6,7,13,9,c);E(1,6,10,9,'#b48ae8');tl(c,3,7,7,9+i*2,0+i);tl('#b48ae8',2,4,7,5+i*3,0+i);E(16,7,4,5,BL);R(3,9,2,2,INK);P(1,11,'#ff80a0');R(5,13,7,2,AM);if(i){R(1,15,4,2,c);R(15,14,5,2,c)}else{R(5,15,4,2,c);R(12,15,6,2,c)}})},
{b:'hg',x:60,f:()=>S(24,30,()=>{ // nubecita resfriada con carámbanos
Es('#5a78d0',0,4,14,11,9,0,14,13,5,6,17,10);Es('#88a8f0',2,4,9,6,11,1,8,6);Rs(INK,6,8,2,2,14,8,2,2);R(9,11,4,1,INK);R(10,9,2,2,RO);for(const [x,h] of[[3,8],[8,15],[14,11],[19,6]]){pg('#38c8f0',x,14,x+5,14,x+2.5,14+h);R(x+1,14,1,h*.6,BL)}})}]};
e.sil=()=>{D(hue(0),263,-74);D(andino(1),160,pe(e,206)-52)};STG.viste('bosque',e);
}

/* ---- andarivel: un michi gigante hace de torre y sostiene el cable ---- */
{
const CB=[14,-88,146,-94,318,-58,388,-54],cy=x=>{let i=2;while(i<6&&x>CB[i])i+=2;const u=(x-CB[i-2])/(CB[i]-CB[i-2]);return CB[i-1]+(CB[i+1]-CB[i-1])*u+sin(u*PI)*4},
gato=n=>md('ga'+n,130,130,()=>{g.translate(65,126);const c='#f0a04c',o='#d07434',p=RO;
// piernas, parka, brazos en alto
for(const d of LD){bola(d*22-17,-18,34,18,'#4c4878');R(d*22-14,-6,28,2,AM)}bola(-38,-50,76,46,p);R(-37,-22,74,4,AM);R(-37,-18,74,1,'#b87c30');R(-1,-44,2,38,CR);E(12,-38,14,14,CR);E(15,-31,8,5,p);for(const x of[14,18,22])R(x,-35,2,3,p);
for(const d of LD){tl(som(p),15,d*32,-36,d*47,-62,d*42,-98);tl(p,12,d*32,-37,d*46,-62,d*41,-98);R(d*42-8,-94,16,4,AM);bola(d*42-10,-114,20,21,'#fbe8c8');R(d*42-6,-114,1,7,'#d8a878');R(d*42+3,-114,1,7,'#d8a878')}
for(const d of LD){pg(som(c,.2),d*8,-78,d*30,-98,d*35,-62);pg(c,d*9,-77,d*28,-94,d*32,-62);pg('#f8b0a8',d*16,-78,d*27,-89,d*29,-70)}
bola(-37,-84,74,52,c);for(const x of[-9,-1,7])pg(o,x,-84,x+4,-84,x+2,-72);for(const d of LD)N(2,i=>pg(o,d*36,-62+i*8,d*36,-58+i*8,d*25,-59+i*7));
E(-19,-58,38,24,CR);pg('#d85c6c',-5,-56,5,-56,0,-51);tl('#8a4c40',1,-10,-46,-5,-45,0,-51,5,-45,10,-46);if(n!=1)E(-4,-45,8,6,'#e8707c');for(const d of LD){E(d*27-6,-55,12,7,'#f08070');N(2,i=>tl(CR,1,d*20,-50+i*4,d*42,-53+i*7))}
ojos(0,-64,17,17,n==1,[n==2?3:0,-2],'#5a9a50');for(const d of LD)tl(o,2,d*9,-76,d*17,-79,d*25,-75);
E(-32,-39,64,12,AZ);N(8,i=>R(-27+i*7,-38,3,10,i%2?CR:'#6a9ad8'));R(-26,-32,13,24,AZ);N(3,i=>R(-26,-29+i*7,13,3,CR))}),
silla=k=>md('si'+k,44,58,()=>{ // pasajeros: 0 helado, 1 dormido, 2 guanaco con esquíes, 3 dos michis asustados
const a='#5a5880';R(20,0,4,4,a);R(21,2,2,24,a);tl(a,2,22,24,8,28,8,48);tl(a,2,22,24,36,28,36,48);R(7,33,30,10,som(RO));R(7,33,30,2,'#f07c68');
if(k==0){michi(20,49,{sit:1,c:F3,p:AZ,g:AM,br:[[-5,15],[11,8]]});pg('#e0a050',29,36,34,36,31.5,43);E(28,30,8,7,'#f8a0b8');E(29,26,6,6,'#a8e0c0')}
if(k==1){michi(22,49,{sit:1,c:F1,p:VE,b:RO,z:1});}
if(k==2){E(12,36,20,14,'#c8854c');E(20,38,12,10,CR);guan(20,40,1,{b:VE,g:RO,l:1});}
if(k==3){michi(14,49,{sit:1,c:F0,p:'#8a5ac0',g:RO,br:[[-6,5],[3,8]]});michi(29,49,{sit:1,c:F2,p:AM,g:AZ,d:-1,br:[[-3,8],[6,5]]})}
R(6,47,32,3,a);R(6,47,32,1,'#9c9ac0');if(k==2)for(const x of[14,24]){R(x,46,3,8,'#c8854c');tl(AM,2,x-8,55,x+12,55,x+16,52)}else for(const x of[15,27])Rs('#4a4068',x,49,3,5)});
const e={w:400,hueco:1,perfil:[[130,-60,118]],
fondo(w){const y=x=>pe(e,x);
for(const [x,h] of[[40,56],[58,78],[78,62],[120,72],[196,66],[216,88],[238,70],[262,80],[366,84],[352,62]])pino(x,y(x)+2,h,.5);
lm(e,0,w,(u,x)=>x<130?10+6*sin(x*.045):x<250?12+26*sin((x-130)/120*PI)**.8:12+5*sin(x*.05));
// redes naranjas al borde de la pista
N(17,i=>{const x=152+i*5;R(x,y(x)-36,5,1,'#f08c50');R(x,y(x)-31,5,1,'#f08c50');R(x,y(x)-26,5,1,'#f08c50');R(x,y(x)-36,1,11,'#f08c50');if(i%4==0)R(x,y(x)-40,2,28,AZ)});
// estación de arriba
R(0,-70,30,70,RC[1]);N(8,j=>N(4,i=>{R(i*8-(j%2)*3,-6-j*7,7,6,RC[(i+j)%3?1:0])}));R(0,-70,30,42,'#5a5880');R(2,-68,26,38,'#3c3860');R(2,-30,26,3,AM);luz(14,-52,16);michi(13,-28,{c:F4,p:AZ,g:RO,nc:1,br:[[-6,12],[8,8]]});R(24,-40,2,12,'#9c9ac0');E(22,-43,6,6,RO);
R(-2,-104,36,34,RO);R(-2,-104,36,3,'#f07c68');R(-2,-74,36,4,RS);E(5,-99,22,22,'#5a5880');E(8,-96,16,16,AM);E(13,-91,6,6,'#5a5880');ca(-3,-104,38,9,3);hi(0,-70,32,8,4);
R(40,-26,2,26,'#8a86a8');letr(1,-26,43,12,'ANDARIVEL',AZ);ca(1,-26,43,3);
// torre de verdad
{const X=146,Y=y(146);pg('#3f7a78',X-5,Y+3,X+6,Y+3,X+3,-92,X-2,-92);pg('#6ab0a8',X-5,Y+3,X-2,Y+3,X,-92,X-2,-92);R(X-14,-98,30,5,'#3f7a78');R(X-14,-98,30,1,'#a8dcd0');N(5,i=>{E(X-13+i*6,-95,5,5,'#5a5880');P(X-11+i*6,-93,LU)});N(14,i=>R(X+5,-86+i*7,6,1,'#5a5880'));R(X+10,-88,1,92,'#5a5880');E(X-7,-70,15,15,AM);txt('7',X+.5,-65,INK,1,.5);ca(X-14,-98,30,4);ca(X-9,Y+2,22,6)}
// estación de abajo con el operador
{const Y=60;R(374,Y-110,26,110,'#5a5880');R(376,Y-108,22,34,RO);R(376,Y-108,22,3,'#f07c68');E(378,Y-104,18,18,'#5a5880');E(381,Y-101,12,12,AM);ca(372,Y-110,28,7,2);R(374,Y-74,26,74,MA[2]);N(12,j=>{R(374,Y-74+j*6,26,5,MA[1]);R(374,Y-74+j*6,26,1,MA[0])});R(376,Y-56,22,24,MA[3]);R(378,Y-54,18,20,'#ffcf78');clip(378,Y-54,18,20);michi(387,Y-28,{c:F2,p:VE,nc:1,z:1,g:AM});g.restore();R(375,Y-33,25,2,CR);E(383,Y-22,9,9,LU);E(385,Y-20,5,5,RO);txt('PARE',387.5,Y-11,CR,1,.5)}
tl('#5a5880',1,...Array.from({length:42},(_,i)=>[14+i*8.9,cy(14+i*8.9)]).flat());
// un esquiador enterrado de cabeza
{const X=126;for(const d of LD){tl(d<0?'#8a5ac0':'#a878e0',4,X+d*3,-4,X+d*5,-15);R(X+d*5-3,-19,6,5,'#4a4068');tl(AM,2,X+d*5-13+d*2,-21+d*2,X+d*5+12,-19-d*3)}tl(F0,2,X+1,-6,X+8,-12,X+5,-17);ca(X-13,1,28,8,5)}
ca(262,59,22,8,2);ca(352,59,22,7,6)},
piso(w,h){suelo(w,h,7);
// milodón dormido en el hielo azul
{const X=250;pg('#5a90d8',150,46,178,30,330,34,352,58,344,h,160,h);pg('#88bcf0',156,50,180,34,326,38,344,60,336,h,168,h);N(16,i=>{const x=172+hs(i,2)*150,y=40+hs(i,3)*(h-50);tl('#b8e0fc',1,x,y,x+10,y-7,x+14,y-5);R(x-2,y+4,2,5,'#6aa4e4')});
E(X-50,50,98,46,'#6aa4e4');const c='#8a6c80';bola(X-34,52,76,42,c);pelo(X-32,54,72,36,c,50,5,3);bola(X-46,64,34,28,lt(c,.08));E(X-49,76,16,13,'#c0a0a8');E(X-49,77,6,5,INK);tl(INK,1,X-36,74,X-33,76,X-29,74);E(X-26,62,9,9,c);tl(c,8,X-16,82,X-26,90);N(3,i=>R(X-34+i*3,90,2,5,CR));E(X-44,58,26,11,AZ);R(X-45,66,28,3,CR);E(X-20,56,7,7,CR);txt('Z Z',X-60,52,BL);}
cueva(66,58,60,28);chin(54,54,1);R(68,48,12,2,MA[0]);R(73,50,2,4,MA[1]);R(70,45,8,3,CR);E(71,43,6,3,'#f8b850');
// borde de la grieta
for(let y=3;y<h;y++){const a=9+4*sin(y*.13)+3*hs(fl(y/5),1);R(w-a,y,a,1,'#78b4ec');R(w-3,y,3,1,'#4c84cc');R(w-a,y,2,1,'#c8ecff')}hi(w-22,5,22,14,3)},
vivo(w,t){const X=318,Y=60;N(3,gato);N(4,silla);
clip(32,-150,342,300);const n=4,T=92,o=(t*15)%(T*n);N(n,i=>{const x=((i*T+T*2-o)%(T*n)+T*n)%(T*n)+12,y=cy(clamp(x,14,388));D(silla(i),x-22,y-1+sin(t*2+i)*.6);if(i==1)zeta(x+8,y+24,t)});g.restore();D(gato(t%3.7<.2?1:t%5<2.5?0:2),X-65,Y-126+(fl(t*2)%2));
// la patrulla baja un muñeco de nieve con termómetro
const S0=sin(t*6)>0?1:0;D(md('res'+S0,96,64,()=>{const q=.508;const yy=x=>12+x*q;michi(84,yy(84),{c:F1,p:RO,g:AM,es:AZ,br:[[-6,15],[7,12+S0]]});michi(9,yy(9)+12,{c:F0,p:RO,g:AM,es:AZ,br:[[-5,14],[8,14+S0]]});tl(MA[3],1,17,yy(12)+4,76,yy(76)-9);
pg(AM,24,yy(24)-3,66,yy(66)-3,70,yy(66)-7,70,yy(70)+1,24,yy(24)+2);tl(MA[2],2,24,yy(24)+3,70,yy(70)+3);E(26,yy(30)-19,19,18,N2);E(26,yy(30)-19,17,16,BL);R(26,yy(30)-7,38,8,RO);pg(RO,26,yy(28)-9,62,yy(62)-9,62,yy(62)-1,26,yy(28)-1);R(37,yy(37)-9,8,12,BL);R(40,yy(38)-7,2,8,RO);R(37,yy(38)-4,8,2,RO);
E(28,4,17,16,N2);E(28,4,15,14,BL);R(25,5,22,2,'#e8c878');R(30,1,11,4,'#e8c878');R(30,4,11,1,RO);Rs(INK,32,10,2,2,38,10,2,2);pg('#f08030',35,12,35,15,43,14);tl('#88a0dc',1,33,17,38,17);tl(RO,1,40,17,47,14)}),156,pe(e,156)-12);
N(3,i=>{const q=(t*1.1+i/3)%1;R(232+q*9,-perfilE(e,240)-2-sin(q*PI)*7,2,2,BL)});
{const k=sin(t*7)>0?1:0;R(118-k*2,-24,2,3,AM);R(135+k,-26+k,2,3,AM)}},
piezas:[{x:66,f:()=>S(46,31,()=>{ // muro de sacos rojos: rebota
N(3,j=>N(j%2?4:3,i=>{const x=j%2?i*15-7:i*15.5,a=max(0,x),b=min(46,x+15);if(b-a<3)return;R(a,3+j*9,b-a,9,RS);R(a,3+j*9,b-a-1,8,'#e8483c');R(a+1,4+j*9,b-a-4,2,'#ff8a78');R(a+rd((b-a)/2),8+j*9,2,2,AM)}));R(0,0,46,2,CREAM);R(0,2,46,2,'#ffb0a0');E(16,12,14,12,CR);E(19,18,8,5,RS);for(const x of[17,21.5,26])R(x,14,2,3,RS)}),pl:[[0,46,30,'b']]}],
obst:[
{b:'rl',v:34,x:300,n:8,fps:10,f:i=>memo('pel',()=>giro(7,(u,v,r)=>r<5?AM:abs(v)<2?BL:v<-3&&u>0?'#ffd040':'#f03038'))[i]},
{b:'rl',v:30,x:205,n:8,fps:9,f:i=>memo('bni',()=>giro(8,(u,v,r)=>{ // un michi hecho bola de nieve
if(r>52)return '#4c70d0';if(v<-4&&abs(abs(u)-4)<2)return F0;if(abs(u)<5&&v>-5&&v<3)return (v==-2&&abs(u)==2)?INK:v==0&&u==0?'#f05070':F0;if(v>4&&abs(abs(u)-3)<2)return '#f03038';return (u*3+v*5+80)%7<1?'#6c94e8':'#a8c8ff'}))[i]},
{b:'st',x:30,f:()=>S(17,15,()=>{E(0,2,17,17,'#5c4c90');R(0,11,17,4,'#5c4c90');E(2,3,9,8,'#8874c0');E(1,0,15,6,BL);R(3,4,3,2,BL);R(10,4,4,2,BL);E(3,7,5,5,BL);E(9,7,5,5,BL);R(4,9,2,2,INK);R(10,9,2,2,INK);R(6,13,5,1,INK)})}]};
e.sil=()=>D(gato(0),253,-66);e.lu=[[378,6,18,20],[2,-68,26,38]];STG.viste('andarivel',e);
}
}
camino(40, { st: 'andes', say: ['LOS ANDES', 'LOS ANDES', 'LOS ANDES'], cartel: ['NIEVE', '#d8453a', '#f4f8ff', '#3a6ab0'], base: '#8ac8f0', bajo: '#8a90c0',
  salida: () => RK.salida({ wall: '#8a5a3c', line: '#6a4430', cap: '#f4f8ff', capS: '#b8c8ec', frame: '#f0c878', door: '#d8453a', plain: 1 }),
  inicio: 'cumbre', final: 'mirador', mazo: ['escuelita', 'snowpark', 'lago', 'refugio', 'bosque', 'andarivel'], foto: ['snowpark', 20], ...STG });
}
