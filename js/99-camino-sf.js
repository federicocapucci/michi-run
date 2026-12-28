'use strict';
/* ============ San Francisco: el escape de Alcatraz ============ */
{
const SF = { esc: {} };
/* perro sentado que duerme, a escala: x = centro, y = pies, d = hacia dónde mira, n = respiración, u = ropa, ch = gorro de cocinero */
const perro=(x,y,o={})=>{const d=o.d||1,n=o.n||0,u=o.u||'#4a5494',us=dk(u,.28),c='#b88a5a',T=n-19,F=(a,b,w,h,k)=>R(d>0?x+a:x-a-w+1,y+b,w,h,k),E=(a,b,w,h,k)=>EB(d>0?x+a:x-a-w+1,y+b,w,h,k);
  E(-6,-14-n,12,12+n,u);E(-4,-13-n,8,6,lt(u,.16));F(-2,-6,8,4,us);F(4,-5,3,4,us);F(4,-2,5,2,INK);F(3,-10-n,1,1,'#ffd27a');F(-1,-8-n,6,2,us);F(5,-8-n,2,2,c);
  E(-5,T,11,10,c);E(-7,T+2,4,8,'#7e5848');E(0,T+5,9,5,'#e4c8a0');F(7,T+5,2,2,INK);F(2,T+4,3,1,INK);
  if(o.ch){F(-4,T-1,9,3,'#d4d4e2');E(-6,T-6,7,6,'#f0f0f6');E(-1,T-7,8,7,'#f0f0f6');E(1,T-5,5,4,'#dcdce8')}else{E(-5,T-3,11,6,dk(u,.12));F(-5,T+1,11,1,us);F(3,T+1,7,1,INK);F(1,T-2,2,2,'#e8c060')}};
/* San Francisco, la fuga de Alcatraz: la noche y la bahía (lejos), el pasillo de celdas (celdas), la orilla con la balsa (balsa) y el muelle (cola). */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+3.3)*43758.5453;return q-fl(q)};
const N=(n,f)=>{for(let i=0;i<n;i++)f(i)}; // repetir
const $0='#8a88a8',$1='#a89cb8',$2='#2c2e54',$3='#3c3e6a',$4='#6a6aa4',$5='#fff0cc',$6='#dcc8ae',$7='#5e5e9c',$8='#4a4a78',$9='#54486c',$a='#141838',$b='#ffe0a0',$c='#e2e0ee',$d='#5a5a88',$e='#c8c4d8',$f='#8a7c84',$g='#ffffff',$h='#e8d8c0',$i='#6a7a94',$j='#4f7a72',$k='#c8bc98',$l='#aab4d8',$m='#20265a',$n='#b05a4a',$o='#2a2f64',$p='#474a88',$q='#39407a',$r='#e8a45a',$s='#b8b4cc',$t='#ffe04a',$u='#6a74b0',$v='#c8c8f0',$w='#8c94bc',$x='#a07a60',$y='#7a8098',$z='#c0a888',$10='#7a6a8a',$11='#8a7464',$12='#a8483c',$13='#e0dcdc',$14='#3c3458',$15='#74566c',$16='#9a9cd0',$17='#d89a58',$18='#ffe08a',$19='#c08a98',$1a='#a89e88',$1b='#5c8a82',$1c='#948a90',$1d='#4a4460',$1e='#ff9ab0'; // la paleta: tonos que se repiten
const N1='#1c2148',N2=$3,AM='#ffd27a';
// sprite del vivo en coordenadas de la escena: hornea la caja X,Y,w,h; velo = penumbra del lugar
const fija=(k,X,Y,w,h,f,velo)=>g.drawImage(memo(k,()=>draw(w,h,()=>{g.translate(-X,-Y);f();if(velo){g.globalCompositeOperation='source-atop';R(X,Y,w,h,velo);g.globalCompositeOperation='source-over'}})),X,Y);
const po=(k,w,h,ax,ay,x,y,f)=>g.drawImage(memo(k,()=>draw(w,h,()=>{g.translate(ax,ay);f()})),rd(x)-ax,rd(y)-ay);
const halo=(x,y,r,c='#ffd27a')=>{for(const [k,a] of [[1,'14'],[.68,'1c'],[.4,'30']])EB(x-r*k,y-r*k,r*k*2,r*k*2,c+a)};
// caja con filo claro arriba (T) o a la izquierda (I)
const T=(x,y,w,h,c,d)=>{R(x,y,w,h,c);R(x,y,w,1,d)},I=(x,y,w,h,c,d,n=1)=>{R(x,y,w,h,c);R(x,y,n,h,d)};
/* ---------- lejos ---------- */
const cielo=(hz,lx,ly,r)=>draw(W,H,()=>{
  GRAD(0,0,W,hz,[$a,N1,$o,$p,$u],20);R(0,hz,W,H-hz,$o);
  for(let i=0;i<W*hz/210;i++){const x=rd(hs(i,1)*W),y=rd(hs(i,2)**1.4*(hz-16)),q=hs(i,3);if(hypot(x-lx,y-ly)<r*1.7)continue;P(x,y,q>.6?'#e8e4ff':q>.3?$16:$4);if(q>.95){R(x-1,y,3,1,$v);R(x,y-1,1,3,$v);P(x,y,$g)}}
  // la Osa Mayor, para el que mire bien arriba
  if(H>W){const c=[[108,36],[122,34],[132,41],[142,48],[145,63],[163,63],[167,48]];N(7,i=>{const a=c[i],b=c[i<6?i+1:3];for(let k=0;k<=1;k+=.17)P(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,$4)});for(const [x,y] of c){R(x-1,y,3,1,$l);R(x,y-1,1,3,$l);P(x,y,$g)}}
  for(const [k,c] of [[2.1,'#8a8cc814'],[1.7,'#9a9cd81c'],[1.35,'#c0b8e028']])EB(lx-r*k,ly-r*k,2*r*k,2*r*k,c);
  EB(lx-r,ly-r,2*r,2*r,$5);EB(lx-r,ly-r,2*r,2*r,(i,j)=>hypot(i-r*.8,j-r*.75)>r*1.04?$h:null);
  for(const [a,b,k] of [[-.62,-.3,.3],[-.3,-.74,.26],[.12,-.66,.22],[-.5,.42,.16],[.62,.3,.18],[.42,-.12,.12]])EB(lx+a*r,ly+b*r,k*r*1.3,k*r*1.1,$h);
  EB(lx-.16*r,ly+.06*r,.62*r,.5*r,$6);for(const [a,b] of [[-.3,-.14],[-.06,-.3],[.22,-.28],[.44,-.1]])EB(lx+a*r,ly+b*r,.2*r,.26*r,$6); // el cráter que parece una patita
});
const nubes=h=>draw(520,h,()=>{N(4+h/26,i=>{const y=rd(10+hs(i,31)*(h-22)),x0=(i*163+hs(i,32)*60)%520,w=50+hs(i,33)*50;for(const d of [-520,0,520])N(4,j=>R(x0+d+j*8+hs(i,j)*8,y+j*2,w-j*13,2,[$4,$7,$p,$q][j]+'c0'))})});
const agua=(h,lx,r)=>draw(W,h,()=>{GRAD(0,0,W,min(h,96),[$4,$p,$q,$m,$m],14);R(0,96,W,h,$m);R(0,0,W,1,$16);
  N(W*.5,i=>{const y=rd(hs(i,1)**1.5*90)+2;R(hs(i,2)*W,y,3+y/6,1,i%3?$4:$o)})
  for(let y=1;y<h;y++){const n=r*(.5+y*.012)+3*sin(y*1.9)+3*sin(y*.7);if(y%3<2)for(let x=-n;x<n;x+=4+y/9){const q=hs(rd(x),y);if(q>.25)R(lx+x+q*4,y,2+q*(3+y/14),1,q>.72?$5:q>.45?'#d8c8d0':$w)}}});
// la ciudad vista desde el norte: colinas, Coit, Transamerica, el Ferry Building y la antena de Sutro
const ciudad=()=>draw(300,96,()=>{g.translate(0,84);const top=x=>-(8+13*max(0,1-abs(x-62)/50)**.8+16*max(0,1-abs(x-222)/70)+5*sin(x/19)*(x>20&&x<280))*min(1,x/26,(300-x)/34);
  N(300,x=>{const y=top(x);R(x,y-9*max(0,1-abs(x-236)/60),1,99,$q)})
  {const x=242,y=-31;for(const i of [-3,0,3])L(x+i,y,x+i*.5,y-17,$4);R(x-3,y-8,7,1,$4);R(x-2,y-13,5,1,$4);P(x,y-19,'#ff7a6a');R(x-2,y-18,1,2,$4);R(x+2,y-18,1,2,$4)}
  const ed=(x,w,h,c,k)=>{const y=rd(-h);R(x,y,w,h,c);R(x+w-1,y,1,h,dk(c,.25));R(x,y,1,h,lt(c,.12));for(let j=2;j<h-2;j+=2)for(let i=1;i<w-1;i+=2)if(hs(x+i,j+k)>.52)P(x+i,y+j,hs(i+x,j)>.8?$5:'#e8b070')};
  for(let i=0;i<20;i++)ed(82+i*7,6+i%3,16+hs(i,4)*24*(1-abs(i-7)/16),i%2?$7:$d,i);
  ed(158,12,49,$8,3);ed(178,9,43,$7,5);ed(103,10,38,$7,7);
  {const x=140,h=70;PG([[x,-h],[x+1,-h],[x+10,0],[x-9,0]],$e);PG([[x+1,-h],[x+10,0],[x+2,0]],$0);R(x-6,-46,3,22,$1);R(x+4,-46,3,22,'#7a76a6');for(let j=14;j<h;j+=3){const n=(j/h)*7-1;for(let i=-n;i<n;i+=2)P(x+i,-h+j,hs(i,j)>.5?$b:'#7a76a6')}R(x,-h-3,1,4,$5);EB(x-3,-h-6,7,7,'#fff0b838')} // Transamerica
  for(let j=0;j<3;j++)for(let i=0;i<60;i++){const x=6+i*4.8+j*2,y=top(clamp(x,0,299))*(1-j*.3),q=hs(i,j+50);if(x>286||(x>40&&x<84&&j<2))continue;R(x,y,4,-y,[$4,$7,$i][(i+j)%3]);R(x,y,4,1,'#8886b8');if(q>.3)P(x+1,y+2,AM);if(q>.6)P(x+2,y+4,$r)}
  {const x=62;N(16,i=>EB(x-22+i*2.7,top(x-20+i*2.7)-3-hs(i,9)*4,7,9,i%2?'#38507a':'#2e4470'));R(x-3,-45,8,26,$h);R(x+2,-45,3,26,'#b0a0a8');R(x-1,-43,1,22,'#c8b8b0');R(x-4,-46,10,2,$5);R(x-3,-51,8,5,$6);N(3,i=>R(x-2+i*3,-50,1,4,'#ff9f5a'));R(x-3,-53,8,2,$5);halo(x+1,-40,15)} // Coit
  {const x=116;R(x-22,-7,52,7,$1);N(13,i=>R(x-20+i*4,-5,2,4,AM));R(x,-28,7,22,$s);R(x+5,-28,2,22,$0);R(x+1,-26,5,5,$5);P(x+3,-24,$9);P(x+3,-25,$9);R(x+1,-32,5,4,$1);R(x+3,-36,1,4,$1)} // Ferry Building
  N(34,i=>{const x=18+i*8,q=hs(i,60);R(x,0,1,3+q*8,q>.5?'#ffd27a90':'#e8a07070');R(x-1,4+q*6,3,1,'#ffd27a60')});R(8,-1,284,1,$b);
});
// Golden Gate en escorzo: torre cercana a la derecha, lejana a la izquierda. xb, xa = pies de las torres
const puente=(s,h0,span,der)=>{const xb=rd(96*s),xa=rd(xb+span*s),An=rd(xa+der*s),A=rd(h0*s),B=rd(A*.6),v=(1-s)*.42,c=q=>mix(q,$7,v),ro=c($n),lu=c('#e89a72'),so=c('#74405a'),cv=draw(An,A+16,()=>{g.translate(0,A+8);
  const dy=x=>x<xb?-B*.3+(xb-x)*.02:-(B*.3+(A*.3-B*.3)*(x-xb)/(xa-xb)),esp=x=>max(2,rd((2+3*clamp((x-xb)/(xa-xb),0,1.3))*s)),cab=x=>{if(x<xb){const u=(xb-x)/(xb*.8);return -B+(B*.68)*min(1,u*(1.5-.5*u))}if(x<=xa){const u=(x-xb)/(xa-xb);return -(B+(A-B)*u)+4*u*(1-u)*A*.49}const u=(x-xa)/(An-xa+20*s);return -A+A*.56*u*(1.25-.25*u)};
  // las colinas de Marin
  N(xb*1.5,x=>{const u=x/(xb*1.5),q=min(1,(1-u)*2.2,u*3.2),a=rd((B*.6+3*sin(x/7)+2*sin(x/3))*q),b=rd((B*.32+3*sin(x/9+2))*q);R(x,-a,1,a,c($3));R(x,-b,1,b,c($o))})
  const torre=(x,h,luzIzq)=>{const w=max(2,rd(h*.062)),sp=max(3,rd(h*.115)),d=rd(h*.3);T(x-sp-w,-rd(h*.05),sp*2+w*2,rd(h*.05)+2,c($0),c($s));
  N(2,k=>{const y0=-d*(k+1)/2,y1=-d*k/2;L(x-sp,y0,x+sp,y1,so,max(1,rd(2*s)));L(x+sp,y0,x-sp,y1,so,max(1,rd(2*s)))})
  for(const [i,q] of [[-1,ro],[1,mix(ro,so,.35)]]){const X=x+i*sp-(i>0?0:w);N(4,k=>{const y0=rd(-h*(k?.32+k*.17:0)),y1=rd(-h*(k<3?.32+(k+1)*.17:1)),e=k===0?1:0,n=max(2,w-(k>2?1:0));R(X-e,y1,n+e*2,y0-y1,q);R(luzIzq?X-e:X+n-1+e,y1,1,y0-y1,lu);R(luzIzq?X+n-1+e:X-e,y1,1,y0-y1,so);if(n>3)R(X+(n>>1),y1+2,1,y0-y1-4,so+'80')});R(X-1,-h,w+2,2,lu)}
  for(const f of [.47,.64,.81,.96]){const y=rd(-h*f),n=max(2,rd(h*.055));T(x-sp,y,sp*2,n,ro,lu);R(x-sp,y+n-1,sp*2,1,so);if(n>4)for(let i=x-sp+2;i<x+sp-1;i+=3)R(i,y+2,1,n-3,so)}
  R(x-1,-h-3,2,3,'#ff6a5a');EB(x-4,-h-6,8,8,'#ff6a5a38')};
  const cables=(o,q)=>{const pa=max(3,rd(7*s));for(let x=rd(xb*.24);x<An;x++){const y=cab(x)+o,z=dy(x);if(y<z){R(x,y,1,max(1,rd(1.7*s)),q);if(x%pa===0)R(x,y,1,z-y,q+'78')}}};
  cables(-2*s,so);torre(xb,B,0);
  N(An,x=>{const y=rd(dy(x)),e=esp(x);T(x,y,1,e,ro,lu);R(x,y+e-1,1,1,so);if(e>3&&x%4===0)R(x,y+1,1,e-1,so)})
  torre(xa,A,1);cables(0,lu);
  for(let x=4;x<An;x+=max(5,rd(11*s))){const y=rd(dy(x));R(x,y-2,1,2,so);R(x,y-3,1,1,$b);EB(x-2,y-5,5,5,'#ffd27a40')}
});cv.xa=xa;return cv};
// banco de niebla: lomos claros de luna, base deshecha sobre el agua
const niebla=(sd,h,a,b)=>draw(480,h,()=>{for(let k=0;k<3;k++)N(14,i=>{const w=34+hs(i,sd+k)*46,e=14+hs(i,sd+k+5)*12,x=i*34+k*13,y=k*h*.15+hs(i,sd+k+9)*h*.32;for(const d of [-480,0,480]){EB(x+d,y,w,e+8,mix(b,a,k*.3));EB(x+d+3,y+3,w-4,e+8,mix(b,a,.45+k*.25))}})
  const y0=rd(h*.62);R(0,y0,480,h-y0,a);N(40,i=>R(hs(i,sd+20)*470,y0+hs(i,sd+21)*(h-y0-14)-4,16+hs(i,sd+22)*30,1,mix(a,b,.5)));g.globalCompositeOperation='destination-out';for(let j=0;j<14;j++)for(let x=0;x<480;x++)if((x*7+j*5+(x>>2))%14<j+1)P(x,h-14+j,'#000000');g.globalCompositeOperation='source-over'});
const olas=()=>draw(320,70,()=>{N(46,i=>{const x=rd(hs(i,71)*300),y=rd(hs(i,72)*66),n=rd(4+y/7+hs(i,73)*5);R(x,y,n,1,i%4?'#4a5aa0':$w);R(x+2,y+1,n,1,$m)})});
let va=0,uu=-1e9,tt=0;
SF.lejos=(F,u,av)=>{
  const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t;
  const alto=H>W,id=W+'x'+H,b=alto?34:0,hz=rd(F-54-b),h0=GY-54-b,lx=rd(W*(alto?.36:.47)),r=alto?32:25,ly=alto?rd(h0*.42):h0-46,PASOS=9;
  const fila=(cv,off,y,a=1)=>{const Q=cv.width;g.globalAlpha=a;for(let x=-((rd(off)%Q+Q)%Q);x<W;x+=Q)g.drawImage(cv,x,rd(y));g.globalAlpha=1};
  g.drawImage(memo('ci'+id,()=>cielo(h0,lx,ly,r)),0,hz-h0);if(hz>h0)R(0,0,W,hz-h0,$a);
  // dos reflectores barren la noche
  for(const [x0,sg,f] of [[W*.12,1,.5],[W*.92,-1,.37]]){const a=sg*.42+sin(t*f+sg)*.5;const cv=memo('hz',()=>draw(130,600,()=>{for(let d=0;d<600;d+=4){const n=2+d*.1;R(65-n,d,n*2,4,'#ffe9b014');R(65-n*.45,d,n*.9,4,'#ffe9b018')}}));for(let d=0;d<hz;d+=4)g.drawImage(cv,0,d,130,4,rd(x0+d*a)-65,hz-d-4,130,4)}
  fila(memo('nu'+id,()=>nubes(max(40,h0-54))),u*.03+t*1.5,hz-h0+8,.8);
  g.drawImage(memo('ag'+id,()=>agua(H-h0+40,lx,r)),0,hz);
  const cx=alto?-52-va*230:rd(W*.03-va*(W*.03+270));if(cx>-300)g.drawImage(memo('sf',ciudad),rd(cx),hz-84);
  const fb=memo('nb',()=>niebla(3,54,'#8886b8','#b8bee0')),ff=memo('nf',()=>niebla(40,46,$16,'#d8d4ec'));
  fila(fb,u*.04+t*3,hz-10-26*va,.25+.55*va);
  // el puente, horneado en diez tamaños: crece con el camino
  const pu=memo('pu'+id,()=>Array.from({length:PASOS+1},(_,i)=>puente(.4+.6*i/PASOS,alto?146:93,alto?122:212,alto?90:170))),pq=pu[rd(va*PASOS)];
  g.drawImage(pq,rd(alto?W*(1.3-.56*va):W*(.95-.17*va))-pq.xa,hz-pq.height+8);
  fila(ff,u*.07+t*5,hz-6-20*va,.18+.62*va);
  for(let i=0;i<9;i++)if(sin(t*3+i*2.3)>0)R(lx-r*.7+hs(i,80)*r*1.4,hz+24+i*5,3+i%3,1,'#fffbe4');
  {const x=rd(((W*.3-u*.09+t*2)%(W+60)+W+60)%(W+60))-30,y=hz+30+rd(sin(t*1.4));PG([[x,y-15],[x+9,y-3],[x,y-3]],$e);PG([[x-1,y-12],[x-1,y-3],[x-6,y-3]],$16);R(x-7,y-2,16,2,$9);R(x-5,y,12,1,$3);P(x+7,y-4,AM);R(x+4,y+3,6,1,'#ffd27a70')} // un velerito
  const ol=memo('ol',olas);fila(ol,u*.3-t*2,hz+22);fila(ol,u*.42+90,hz+84);
};
/* ---------- los michis presos y el guardia ---------- */
const RAY=(i,j)=>(j>>1)%2?$c:$3,PEL=[$17,$0,$h,'#5a5478','#c07a50'];
// x = centro, y = pies, d = hacia dónde mira; ar = manos relativas a los pies; oj: 0 dormido, 1 despierto
const mg=(x,y,o={})=>{const f=PEL[o.c||0],s=mix(f,$2,.32),cl=lt(f,.5),d=o.d||1,hx=x+(o.hx||0),hy=y-20+(o.hy||0);
  TL([[x-d*5,y-3],[x-d*10,y-5],[x-d*10,y-11],[x-d*8,y-13]],s,2);
  EB(x-6,y-12,13,12,RAY);R(x-6*d-(d<0),y-9,1,6,'#2c245080');EB(x-6,y-3,6,4,f);EB(x+1,y-3,6,4,f);
  for(const i of [0,1]){const e=[[hx-7,hy+6],[hx-7,hy-2],[hx-1,hy+2]],p=e.map(q=>i?[2*hx+1-q[0],q[1]]:q);PG(p,i?f:s);P(hx+(i?5:-5),hy+1,'#e08a98')}
  EB(hx-7,hy,15,12,f);EB(hx-3,hy+6,7,5,cl);R(hx-4,hy-2,9,4,$c);R(hx-4,hy-1,9,1,$3);R(hx-5,hy+1,11,1,$3);R(hx-2,hy-3,5,1,$3);
  const ex=hx+(o.mx??d);if(o.oj===0){R(ex-4,hy+6,3,1,INK);R(ex+2,hy+6,3,1,INK)}else for(const k of [-3,2]){R(ex+k,hy+4,2,3,INK);P(ex+k,hy+4,$g)}P(ex,hy+7,'#d8687a');P(ex-1,hy+9,s);P(ex+1,hy+9,s);
  for(const [i,m] of (o.ar||[[-5,-6],[5,-6]]).entries()){const a=x+(i?4:-5);L(a,y-9,x+m[0],y+m[1],$e,3);L(a,y-8,x+m[0],y+m[1]+1,$3,1);EB(x+m[0]-1,y+m[1]-1,5,4,f)}};
const zeta=(x,y,n)=>po('z'+n,8,10,0,0,x,y,()=>txt('Z',0,0,'#f4ecd8',n)),nota=(x,y)=>po('nt',4,6,1,4,x,y,()=>{R(0,0,2,2,'#ffe0a0');R(1,-4,1,4,'#ffe0a0');P(2,-4,'#ffe0a0')});
const PE='#b4835a';
const llaves=(x,y)=>{EB(x-2,y,5,5,GOLD);R(x,y+1,1,2,$9);for(const [a,l] of [[-2,4],[0,6],[2,4]]){R(x+a,y+4,1,l,$18);R(x+a+1,y+3+l,1,1,'#d8a040')}};
const laucha=(x,y,k,l)=>{L(x+5,y-3,x+9,y-5+k,$19);EB(x-4,y-7,10,7,$1);EB(x-7,y-7,6,5,$s);EB(x-4,y-10,4,4,'#d898a8');P(x-6,y-6,INK);P(x-8,y-4,'#e87a90');R(x-3+k,y-1,2,1,$19);R(x+2-k,y-1,2,1,$19);if(l)llaves(x+5,y-10)};
/* ---------- celdas: Broadway, con el reloj de Times Square al fondo ---------- */
const PISO=[0,-47,-94];
const baranda=(x0,x1,y)=>{for(let x=ce(x0/6)*6;x<x1;x+=6)R(x,y-9,1,9,$d);for(let x=ce(x0/36)*36;x<x1;x+=36){R(x,y-10,2,10,$0);P(x,y-11,$e)}T(x0,y-10,x1-x0,2,$1,$e);R(x0,y-5,x1-x0,1,$y)};
const viga=(x0,x1,y)=>{T(x0,y,x1-x0,5,$y,$6);R(x0,y+4,x1-x0,1,$3);for(let x=ce(x0/8)*8;x<x1;x+=8)P(x,y+2,$8)};
const rejas=(x,y,w,h)=>{for(let i=1;i<w;i+=5){R(x+i,y,1,h,$1);R(x+i+1,y,1,h,$2)}R(x,y+rd(h*.36),w,1,$1);R(x,y+rd(h*.72),w,1,$0)};
const celda=(x,y,w,n,o={})=>{const h=36;T(x-3,y-h-3,w+6,h+3,$1a,$6);R(x,y-h,w,h,o.luz?'#c0a878':$9);R(x,y-15,w,15,o.luz?$1b:'#38507a');R(x,y-16,w,1,o.luz?$k:$d);
  R(x,y-h,2,h,'#22244a90');R(x,y-h,w,2,'#22244a90');if(o.luz)EB(x+w/2-13,y-h-4,26,22,'#ffe0a038');
  R(x+3,y-9,w*.6,2,$0);R(x+3,y-12,w*.6,3,o.man||'#8a6a7a');R(x+3,y-14,7,3,$e);R(x+4,y-7,1,7,$i);R(x+w*.55,y-7,1,7,$i);
  R(x+w-11,y-27,9,1,$z);N(3,i=>R(x+w-10+i*3,y-31+i%2,2,4-i%2,['#b0605c','#6a8a9a','#c09a58'][(i+n)%3]));
  rejas(x,y-h,w,h);R(x+w/2-7,y-h-5,14,7,$8);txt(''+n,x+w/2,y-h-4,$6,1,.5)};
const lampara=(x,y)=>{R(x,y,1,4,$2);PG([[x-1,y+3],[x+2,y+3],[x+6,y+8],[x-5,y+8]],$j);R(x-5,y+7,11,1,'#a8c8b0');R(x-2,y+8,5,2,$5)};
SF.esc.celdas={w:380,
fondo(){
  R(-24,-150,404,150,$f);
  // tres pisos de celdas
  const T3=[-18,26,70,114,158,200],T2=T3;
  T3.forEach((x,i)=>celda(x,-94,i<5?34:26,301+i,{luz:i%2,man:[$10,$i,'#8a5a5a'][i%3]}));
  T2.forEach((x,i)=>celda(x,-47,i<5?34:26,201+i,{luz:!(i%2),man:['#8a5a5a',$10,$i][i%3]}));
  // la celda de la fuga: cabeza de papel maché en la cama, agujero, cuchara y rejilla
  celda(-18,0,26,100);
  {const x=16,W0=60;T(x-3,-39,W0+6,39,$1a,$6);R(x,-36,W0,36,'#e0b890');R(x,-15,W0,15,'#6a9a90');R(x,-16,W0,1,'#f4e4b8');
  N(4,i=>R(x+5+i*2,-33,1,5,$11));L(x+4,-29,x+12,-32,$11);EB(x+17,-33,10,5,$x);PG([[x+26,-31],[x+30,-33],[x+30,-28]],$x);P(x+19,-31,$5);
  R(x+1,-9,36,2,$s);R(x+2,-7,2,7,$y);R(x+34,-7,2,7,$y);R(x+1,-13,14,4,'#fffbe4');EB(x+13,-18,24,10,'#b0605c');R(x+14,-13,23,4,'#b0605c');R(x+16,-14,20,1,'#d89a88');
  PG([[x+3,-21],[x+3,-27],[x+8,-23]],$5);PG([[x+17,-21],[x+17,-27],[x+12,-23]],'#d8c49c');EB(x+2,-25,16,14,$5);R(x+12,-22,4,3,$6);R(x+4,-15,3,2,$6);for(const e of [5,12]){EB(x+e,-21,3,3,'#5a8ab0');P(x+e+1,-20,INK)}P(x+10,-18,'#e05a6a');R(x+7,-15,6,1,$12);P(x+6,-16,$12);P(x+13,-16,$12);N(3,i=>R(x+7+i*3,-26,2,3,'#c8643c'));
  for(const [a,b,c] of [[39,-8,5],[38,-14,6],[42,-20,5],[47,-23,6],[53,-20,5],[55,-14,5],[54,-8,6]]){T(x+a,b,c,4,$n,'#d08a70')}PG([[x+43,0],[x+42,-10],[x+45,-17],[x+50,-19],[x+54,-15],[x+56,-8],[x+55,0]],$a);EB(x+45,-11,9,10,'#ffb85430');R(x+46,-8,2,2,$18);R(x+51,-8,2,2,$18);for(const [a,c] of [[36,5],[41,4],[54,5]])EB(x+a,-3,c,4,'#b08a78');
  R(x+43,-34,13,9,$13);R(x+44,-33,11,7,$0);N(5,i=>R(x+45+i*2,-33,1,7,$13));
  L(x+20,-1,x+29,-3,$c);EB(x+27,-5,6,4,$c);P(x+29,-4,$1);
  R(x+W0-1,-36,2,36,$13);for(const i of [0,3])R(x+W0+i-4,-36,1,36,$1);R(x+23,-41,14,7,$8);txt('104',x+30,-40,$6,1,.5)}
  celda(86,0,34,105,{luz:1});celda(132,0,38,106,{man:$i});celda(180,0,42,107,{luz:1,man:$10});
  // michis quietos, asomados
  mg(43,-94,{c:3,oj:0,ar:[[-7,-13],[7,-13]]});mg(131,-94,{c:2,d:-1,ar:[[-8,-14],[7,-17]]});L(139,-111,143,-116,'#94624c');R(139,-121,6,6,$1b);EB(138,-125,4,4,'#d8788a');EB(142,-126,4,4,'#e8c060');mg(-1,-47,{c:1,ar:[[-7,-13],[7,-13]]});mg(43,-47,{c:4,d:-1,oj:0});mg(212,-94,{c:0,oj:0,hx:-1});
  mg(175,-47,{c:1,oj:0,ar:[[-6,-14],[7,-7]]});mg(212,-47,{c:3,d:1,ar:[[-7,-13],[8,-15]]});
  for(const y of [-47,-94]){viga(-24,232,y);baranda(-24,232,y)}
  T(157,-105,36,11,$k,$h);txt('SILENCE',175,-102,'#8a4438',1,.5);
  // techo
  R(-24,-150,404,9,$8);R(-24,-150,404,2,$0);R(-24,-142,404,1,$2);for(let x=-20;x<384;x+=12)P(x,-146,$0);
  // Broadway en perspectiva: k = 1 cerca, chico lejos
  const X0=238,X1=372,Y0=-141,vx=305,vy=-50,p=(x,y,k)=>[vx+(x-vx)*k,vy+(y-vy)*k],ks=[1,.8,.65,.54,.45,.38,.33],kf=.33;
  R(X0,Y0,X1-X0,-Y0,$d);
  const cua=(a,b,c,d,q)=>PG([a,b,c,d],q);
  cua(p(X0,Y0,1),p(X1,Y0,1),p(X1,Y0,kf),p(X0,Y0,kf),$8);cua(p(280,Y0,1),p(330,Y0,1),p(330,Y0,kf),p(280,Y0,kf),$o);cua(p(286,Y0,1),p(324,Y0,1),p(324,Y0,kf),p(286,Y0,kf),$u);
  cua(p(X0,0,1),p(X1,0,1),p(X1,0,kf),p(X0,0,kf),$10);cua(p(272,0,1),p(338,0,1),p(338,0,kf),p(272,0,kf),$1c);cua(p(292,0,1),p(318,0,1),p(318,0,kf),p(292,0,kf),'#c0ac98');
  N(6,i=>{const a=ks[i],b=ks[i+1],os=i*.05;for(const X of [X0,X1])PISO.forEach((y,j)=>{const s=mix(X===X0?$1a:$f,N2,os+.05),q=(dx,dy,k)=>p(X,y+dy,k),m=a+(b-a)*.12,n=a+(b-a)*.88;
  cua(q(0,-47,a),q(0,-47,b),q(0,0,b),q(0,0,a),s);const on=hs(i+j*7,X)>.45;cua(q(0,-38,m),q(0,-38,n),q(0,0,n),q(0,0,m),on?'#e8b070':$14);if(on)cua(q(0,-14,m),q(0,-14,n),q(0,0,n),q(0,0,m),'#8a8a74');
  for(let f=0;f<=5;f++){const k=m+(n-m)*f/5,c=q(0,-38,k),e=q(0,0,k);R(c[0],c[1],1,e[1]-c[1],$9)}});
  L(...p(280,Y0,a),...p(330,Y0,a),$3,a>.6?2:1)})
  for(const y of [-47,-94])for(const X of [X0,X1]){const d=X===X0?9:-9;cua(p(X,y,1),p(X,y,kf),p(X+d,y,kf),p(X+d,y,1),$3);for(const [dy,q,n] of [[0,$6,2],[-13,$e,1],[-7,$0,1]])L(...p(X+d,y+dy,1),...p(X+d,y+dy,kf),q,n);for(let k=1;k>kf;k*=.94){const a=p(X+d,y-13,k),b=p(X+d,y,k);R(a[0],a[1],1,b[1]-a[1],$0)}}
  // Times Square: la pared del fondo con el reloj
  {const [a,b]=p(X0,Y0,kf),[c,d]=p(X1,0,kf);R(a,b,c-a,d-b,$z);R(a,d-13,c-a,13,'#6a9a90');R(a,b,c-a,2,$f);R(vx-6,d-13,12,13,$1d);R(vx-5,d-12,10,12,$b);R(vx-1,d-12,1,12,$1d);EB(vx-18,b+1,36,36,'#ffe6a830');}
  for(let i=0;i<5;i++){const [x,y]=p(305,-126,[.93,.74,.6,.49,.41][i]),n=[5,4,3,2,2][i];if(!i)continue;R(x,p(0,Y0,[.93,.74,.6,.49,.41][i])[1],1,3,$2);R(x-n,y,n*2,2,$j);R(x-n+1,y+2,n*2-2,1,$5);EB(x-n*3,y-n*2,n*6,n*5,'#ffd27a24')}
  // un guardia que se durmió parado, y michis en puntas de pie que le pasan por atrás
  EB(276,-23,9,12,$7);EB(277,-31,8,8,PE);R(276,-33,9,3,$q);R(277,-12,3,3,$2);R(281,-12,3,3,$2);EB(273,-29,5,4,'#e0b890');L(286,-33,286,-10,$x);R(283,-34,7,2,'#c0a878');
  for(const [x,y,c] of [[322,-13,$17],[331,-10,$0]]){N(7,j=>R(x,y-7+j,6,1,j%2?$c:$3));EB(x-1,y-13,8,7,c);P(x-1,y-14,c);P(x+6,y-14,c);P(x+1,y-10,INK);P(x+4,y-10,INK);R(x,y,2,2,c);R(x+4,y,2,1,c)}
  // columnas de hierro y el cartel
  for(const x of [230,368]){I(x,-141,10,141,$d,$1,2);R(x+8,-141,2,141,$2);for(let y=-136;y<-4;y+=8){P(x+4,y,$1);P(x+5,y+1,$2)}T(x-2,-6,14,6,$i,$s);R(x-2,-141,14,5,$i)}
  R(278,-141,1,12,$2);R(331,-141,1,12,$2);T(270,-130,70,15,'#3f6e66','#a8c8b0');R(272,-128,66,11,$j);txt('BROADWAY',305,-125,'#f4e4b8',1,.5);
  // el puesto del guardia: escritorio con lámpara verde, libro de guardia y teléfono; la silla
  R(187,-14,26,3,'#a87c60');R(187,-14,26,1,$6);R(188,-11,24,11,'#7a5a4c');R(188,-11,24,1,'#5a4048');for(const x of [190,202]){R(x,-9,8,4,'#946c56');R(x,-4,8,4,'#946c56');R(x+3,-7,2,1,GOLD);R(x+3,-2,2,1,GOLD)}
  R(190,-16,6,2,$2);R(192,-21,1,5,GOLD);PG([[188,-21],[190,-25],[196,-25],[198,-21]],'#4f9a7a');R(188,-21,10,1,$5);halo(193,-19,14);R(200,-17,4,3,$a);R(199,-19,6,2,$a);R(205,-16,8,2,$h);R(209,-16,1,2,$0);
  R(223,-18,2,18,'#7a5a4c');R(213,-6,12,2,$x);R(214,-4,2,4,'#7a5a4c');R(222,-14,3,1,$x);
  R(231,-9,7,9,$2);EB(231,-10,7,8,$a); // la cueva de la laucha
  // penumbra azul, y encima la luz de las lamparitas
  R(-24,-150,262,150,'#1c214846');R(238,-141,132,141,'#1c21482c');R(370,-150,10,150,'#1c214846');
  for(const [x,y] of [[20,-141],[108,-141],[194,-141],[-2,-90],[64,-90],[152,-90],[84,-42],[174,-42]]){lampara(x+1,y);PG([[x-4,y+9],[x+7,y+9],[x+20,y+46],[x-17,y+46]],'#ffd27a1e');halo(x+1,y+9,17)}
  EB(23,-36,48,36,'#ffd27a20');
  // reloj de Times Square
  {const x=305,y=-65;EB(x-13,y-13,27,27,$14);EB(x-12,y-12,25,25,'#94624c');EB(x-10,y-10,21,21,$5);N(12,i=>P(x+rd(8.6*sin(i*PI/6)),y+rd(8.6*cos(i*PI/6)),INK));L(x,y,x-3,y-5,INK);L(x,y,x-7,y+1,INK);R(x,y,1,1,'#d8584a');R(x-18,y+14,37,7,$1d);txt('TIMES SQ',x,y+15,AM,1,.5)}
},
piso(w,h){ // cemento lustrado; abajo, los arcos de ladrillo de la vieja ciudadela
  R(0,0,w,h,$1d);R(0,0,w,3,$h);R(0,2,w,1,$k);R(0,3,w,15,$10);for(let x=0;x<w;x+=20){R(x,3,1,15,'#5a5478');R(x+1,3,1,15,$0)}N(16,i=>R(8+i*24,5+i%3*3,10,1,i%2?'#d0b088':$0));T(0,18,w,4,$0,$1);R(0,21,w,1,$2);
  for(let y=22;y<h;y+=6)for(let x=-((y/6|0)%2)*7;x<w;x+=14){const q=hs(x,y);T(x,y,13,5,q>.7?$15:q>.35?$15:$9,'#80627680')}
  for(let k=0;k*76<w;k++)for(let j=0;j*78+34<h;j++){const x=12+k*76+(j%2)*38,y=36+j*78;if(x+52>w)continue;for(let i=0;i<=10;i++){const a=PI*i/10,cx=x+26-cos(a)*29,cy=y+24-sin(a)*27;EB(cx-4,cy-3,8,7,i%2?'#9a7a80':'#8a6a7a')}EB(x+1,y+1,50,48,$a);R(x+1,y+24,50,26,$a);R(x-3,y+50,58,4,$0);
  const q=(k*2+j)%3;if(q===0){R(x+20,y+40,12,10,$15);for(const [a,b] of [[14,20],[30,16]]){R(x+a,y+b,3,3,AM);R(x+a+6,y+b,3,3,AM);R(x+a+1,y+b,1,3,INK);R(x+a+7,y+b,1,3,INK)}}else if(q===1){R(x+24,y+42,3,8,$k);R(x+24,y+38,2,4,$r);EB(x+10,y+24,31,26,'#ffd27a20');P(x+25,y+37,$5);EB(x+34,y+43,10,7,$0)}else if(q===2){N(9,i=>R(x+3+i*6,y+4+abs(i-4)*3,2,46-abs(i-4)*3,'#6a6888'))}}
  T(0,26,w,4,'#7a5a4c','#b08a78');for(let x=30;x<w;x+=62)R(x,25,5,6,$11);
},
vivo(w,t){const V='#1c214846',b=fl(t*1.6)%2;
  // armónica, tejido, pesas, avioncito
  fija('ar'+b,68,-80,40,34,()=>{mg(87,-47,{c:0,oj:0,hx:b,ar:[[-3,-9],[5,-9]]});R(83+b,-59,9,3,$e);N(4,i=>P(84+b+i*2,-58,$9));baranda(70,106,-47)},V);
  N(3,i=>{const u=(t*.45+i/3)%1,x=98+u*16+sin(u*8+i)*3;nota(x,-70-u*20)})
  const k=fl(t*4)%2;fija('te'+k,114,-80,36,76,()=>{mg(131,-47,{c:4,d:1,mx:0,ar:[[-5,-14],[4,-14]]});L(123-k,-64,133,-55,$b);L(140+k,-64,130,-55,$b);for(let y=-56;y<-9;y++)R(127+rd(1.6*sin(y/8+k*.5)),y,8,1,(y+80)%10<5?'#c8705a':'#e0c080');N(4,i=>R(127+i*2+k,-9,1,3,'#e0c080'));baranda(114,127,-47);baranda(136,150,-47)},V);
  const p=[0,1,2,1][fl(t*2)%4];fija('pe'+p,82,-44,42,46,()=>{const y=[-9,-16,-24][p];mg(103,0,{c:1,mx:0,ar:[[-9,y],[7,y]]});R(89,y+1,28,1,$13);for(const x of [85,115]){R(x,y-4,6,10,$n);R(x,y-4,6,2,$13);R(x,y+4,6,2,'#9a9ab0');R(x+1,y,4,2,CREAM)}if(p>1){P(94,-26,'#a0d8f0');P(112,-24,'#a0d8f0')}},V);
  {const u=(t/6)%1,x=95+u*250,y=-112+u*34+sin(u*14)*7;fija('av'+(u<.08?1:0),72,-126,34,34,()=>{mg(87,-94,{c:2,ar:[[-5,-7],u<.08?[9,-17]:[8,-20]]});baranda(70,106,-94)},V);if(u>.03&&u<.97){PG([[rd(x)-5,rd(y)-3],[rd(x)+6,rd(y)+1],[rd(x)-3,rd(y)+3]],'#f4f0e4');L(x-4,y,x+4,y+1,$1)}}
  // el guardia ronca y la laucha se lleva las llaves
  const n=fl(t*.9)%2,s=t%6;fija('gu'+n,204,-26,24,27,()=>perro(217,0,{d:-1,n}),'#1c214824');
  N(3,i=>{const u=(t*.4+i/3)%1;zeta(206-u*10+sin(u*6)*2,-32-u*20,u>.55?2:1)})
  const la=(x,m)=>{const q=fl(t*9)%2;po('la'+q+m,26,22,12,18,x,0,()=>laucha(0,0,q,m))};
  if(s<3){po('ll'+(s>1.4?fl(t*7)%2:0),12,18,5,1,225,-14+(s>1.4?fl(t*7)%2:0),()=>llaves(0,0));if(s<1.4)la(236-s*6,0);else po('lt',16,16,8,14,228,0,()=>{EB(-3,-9,7,9,$1);EB(-5,-13,7,6,$s);EB(-2,-15,4,4,'#d898a8');P(-4,-11,INK);R(-6,-9,4,1,$19)})}else if(s<4.2)la(228+(s-3)*4,1);
},
piezas:[{x:138,f:()=>S(46,50,()=>{ // el carrito de los libros
  for(const x of [5,35]){EB(x,42,8,8,'#1c2148');EB(x+2,44,4,4,$e)}R(1,22,44,20,'#c87a3a');R(1,22,3,20,$r);R(42,22,3,20,'#8a4a2a');R(4,24,38,14,'#5a2e34');N(12,i=>{const h=9+hs(i,6)*4;if(i<4||i>6)R(5+i*3.1,38-h,3,h,['#e0503c','#2fb0a8','#ffc040',$5,'#7a5ad0'][i%5]),R(5+i*3.1,40-h,3,1,CREAM)});EB(18,30,9,8,'#ffb060');P(20,33,INK);P(24,33,INK);PG([[18,33],[18,28],[21,31]],'#ffb060');PG([[27,33],[27,28],[24,31]],'#ffb060');R(4,38,38,2,$r);
  T(0,19,46,3,'#f0b060',CREAM);I(20,0,24,19,'#2f9a94','#6ad0c4',2);R(41,0,3,19,'#1f6a70');R(24,5,14,9,CREAM);EB(27,7,6,5,'#e0503c');PG([[32,9],[36,7],[36,12]],'#e0503c');T(18,-1,28,3,'#6ad0c4',CREAM)}),pl:[[0,46,31],[18,46,51]]}],
obst:[{b:'st',x:262,f:()=>S(16,14,()=>{for(const [x,y,c] of [[0,7,'#ff5a3a'],[8,7,'#ffc02a'],[4,0,'#2fc0b0']]){T(x,y,8,7,c,$c);R(x,y+6,8,1,'#a8b0c4');R(x,y+1,1,5,lt(c,.4));R(x+2,y+2,4,3,CREAM);R(x+3,y+3,2,1,INK)}})},
 {b:'rl',x:326,n:8,v:32,fps:12,f:i=>memo('ovi',()=>giro(7,(u,v,r)=>r>50?null:u+v>5?'#ff9ac0':(v<0?(u+v*2+40)%4<1:(u*2-v+40)%5<2)?'#c02a70':u<-3&&v>0?'#ffd0e0':'#ff5a98'))[i]}, // el ovillo que se le escapó al tejedor
 {b:'wk',x:356,n:2,v:28,fps:9,f:k=>S(22,16,()=>{L(17,11,21,7+k,$1e,1);EB(5,6,13,8,'#ff7a2a');R(8,6,2,8,'#ffc040');R(13,6,2,8,'#ffc040');EB(0,6,9,7,'#d8d4ec');EB(5,2,6,6,'#d8d4ec');EB(6,3,4,4,$1e);R(2,8,2,2,INK);R(0,10,1,2,'#ff5a7a');R(6-k,14,3,2,$1e);R(13+k,14,3,2,$1e);EB(11,-1,6,6,$t);R(13,1,2,2,'#a86a10');R(16,1,6,2,$t);R(19,3,1,2,$t);R(21,3,1,2,$t)})}]};
/* ---------- orilla y muelle ---------- */
const MU='#7a6478',MS=$14;
const muelle=(x0,x1,h)=>{const n=x1-x0;R(x0,0,n,h,$m);
  for(let y=16;y<h;y++){const q=y<34?$a:mix($o,$a,min(1,(y-34)/110));R(x0,y,n,1,q)}R(x0,34,n,1,$u);
  N(n*.7,i=>{const y=36+rd(hs(i,x0+3)**1.4*(h-40)),x=x0+rd(hs(i,x0+4)*(n-14));R(x,y,4+hs(i,5)*9,1,i%5===0?$k:i%2?$p:$m)})
  for(let x=x0;x<x1;x+=40){for(const [a,q,w] of [[4,$2,5],[22,$9,8]]){const e=a>9?h:min(h,80);I(x+a,14,w,e,q,lt(q,.2),2);R(x+a+w-1,14,1,e,$a);if(a>9){R(x+a-1,30,w+2,3,$j);N(7,j=>EB(x+a+hs(j,x%80)*5,36+j*4,3,3,j%2?$0:'#4a6a70'));for(let y=70;y<h;y+=26)R(x+a+2,y,w-4,1,$14);R(x+a-3,40,w+6,1,$l)}}
  L(x+26,16,x+46>x1?x+26:x+62>x1?x1-2:x+62,33,$14,2);
  const k=(x/40|0)%3,y=62;if(k===0){EB(x+4,y+18,12,6,'#4a5aa0');PG([[x+15,y+21],[x+19,y+18],[x+19,y+24]],'#4a5aa0');P(x+6,y+20,$v)}else if(k===1)for(let i=0;i<3;i++)for(let j=0;j<h-y-20;j+=4)R(x+2+i*6+rd(2*sin(j/8+i)),y+20+i*6+j,2,5,i%2?'#2f5464':'#27465c');}
  R(x0,0,n,3,$h);R(x0,2,n,1,'#c0ac98');R(x0,3,n,7,MU);for(let x=x0;x<x1;x+=10){const q=hs(x,8);R(x,0,1,3,'#b89c94');T(x,3,9,7,q>.6?$f:q>.3?MU:$15,$1c);P(x+4,6,MS)}T(x0,10,n,5,$9,$f);R(x0,14,n,1,$a)};
const farola=(x,y,h=52)=>{R(x-3,y-4,7,4,$9);I(x-1,y-h,3,h,$d,'#9a9ac0');R(x-3,y-h-10,7,10,$9);R(x-2,y-h-9,5,8,$b);R(x,y-h-9,1,8,'#fffbe4');PG([[x-5,y-h-10],[x+.5,y-h-15],[x+6,y-h-10]],$d);halo(x+.5,y-h-5,22);EB(x-13,y-3,27,5,'#ffd27a40')};
const poste=(x,y)=>{I(x,y-15,6,15,'#5a5478',$1c,2);R(x-1,y-16,8,3,'#a894a0');R(x,y-8,6,2,$k)};
const soga=(x0,x1,y,c=$z)=>{const n=x1-x0;N(n,x=>R(x0+x,y+5*sin(x/n*PI),1,2,(x>>1)%2?c:dk(c,.3)))};
const gavD=(x,y,n)=>{EB(x-6,y-9-n,14,8+n,$c);EB(x-1,y-8-n,11,6,$w);R(x+8,y-5,5,2,$8);EB(x-5,y-12-n,8,7,'#f0f0f8');R(x-3,y-9-n,2,1,INK);R(x-1,y-7-n,5,2,$r);R(x-1,y-2,1,2,$17);R(x+2,y-2,1,2,$17)};
const foca=(x,y,o={})=>{const c=o.c||$4,s=dk(c,.25),d=o.d||1,X=(a,w)=>d>0?x+a:x-a-w+1;if(o.cu){EB(X(-22,25),y-10,25,10,c);EB(X(-17,17),y-9,17,4,lt(c,.22));PG([[x-20*d,y-5],[x-28*d,y-8],[x-26*d,y-2],[x-29*d,y]],s);PG([[x-2*d,y-5],[x+3*d,y],[x-7*d,y]],s)}EB(X(-6,11),y-16,11,16,c);EB(X(-4,4),y-13,4,10,lt(c,.18));EB(X(-5,10),y-20,10,9,c);EB(X(1,6),y-16,6,5,lt(c,.4));R(X(5,2),y-16,2,2,INK);R(X(1,1),y-18,1,2,INK);L(x+3*d,y-13,x+8*d,y-12,$v)};
const Y=36,X_B=[[62,-36,72,4]];
/* balsa: tres michis inflan con un acordeón la balsa de impermeables, frente al Golden Gate */
const COLB=['#e8b44c','#8ca070','#c07a50','#6c98ac','#c0a878'];
const tubo=(x,y,w,h,n)=>{EB(x,y,h+4,h,COLB[n%5]);EB(x+w-h-4,y,h+4,h,COLB[(n+3)%5]);const m=w-h-2,k=6;N(k,i=>{const a=rd(x+h/2+2+i*m/k),b=rd(x+h/2+2+(i+1)*m/k),c=COLB[(i+n+1)%5];R(a,y,b-a,h,c);R(a,y+1,b-a,2,lt(c,.35));R(a,y+h-3,b-a,3,dk(c,.28));for(let j=1;j<h-1;j+=2)P(a,y+j,'#4a3a50');if(i%2)N(3,j=>R(a+5,y+3+j*3,2,1,CREAM));else{T(a+4,y+h/2-1,6,4,dk(c,.18),dk(c,.35))}})};
SF.esc.balsa={w:420,perfil:X_B,
fondo(){
  // la roca de la isla, con su cartel, agaves y una linterna
  PG([[0,6],[0,-20],[2,-19],[16,-22],[30,-15],[50,-17],[64,-6],[82,0],[96,14],[116,18],[134,30],[150,42],[0,42]],$8);
  for(const [p,c] of [[[[2,-19],[16,-22],[24,-17],[14,-6],[4,-8]],$d],[[[30,-15],[50,-17],[56,-12],[44,-2],[34,-4]],$4],[[[64,-6],[82,0],[88,8],[74,12]],$d],[[[96,14],[116,18],[120,24],[104,26]],$4]])PG(p,c);
  for(const [x,y,n] of [[16,-22,8],[42,-17,9],[108,16,8]])R(x,y,n,1,$l);
  for(const [x,y] of [[70,-4],[102,17]])for(const [a,b] of [[-8,-5],[-6,-10],[-2,-13],[3,-13],[7,-9],[9,-4]]){PG([[x-2,y+2],[x+a,y+b],[x+3,y+2]],a%2?$j:$1b)}
  g.save();g.translate(12,0);for(const x of [2,70]){I(x,-62,4,54,$9,$1c)}R(-8,-64,90,36,$f);T(-7,-63,88,34,$6,$5);for(const [x,y] of [[-5,-61],[78,-61],[-5,-32],[78,-32]])P(x,y,$15);
  txt('ALCATRAZ ISLAND',37,-59,$3,1,.5);R(4,-52,66,1,$f);txt('12 ACRES',37,-49,'#8a4438',1,.5);txt('NO CATS IN WATER',37,-40,$3,1,.5);R(6,-34,62,1,$f);g.restore();
  // la garita del muelle: rocas con focas
  PG([[128,42],[134,26],[146,20],[164,22],[178,17],[194,24],[204,34],[210,42]],$3);PG([[134,26],[146,20],[164,22],[158,28],[140,32]],$4);PG([[178,17],[194,24],[196,30],[176,24]],$7);R(130,37,82,1,$l);
  foca(170,23,{cu:1,c:$0});R(165,3,10,3,$c);R(165,4,10,1,$3);R(167,2,6,1,$3); // foca con gorrito prestado
  foca(142,28,{c:$7});foca(192,27,{cu:1,c:$7,d:-1});
  for(const x of [212,344,412])poste(x,Y);soga(218,344,Y-13);soga(350,412,Y-13);
  farola(222,Y,56);
},
piso(w,h){muelle(140,w,h);
  R(0,0,140,h,$8);N(90,i=>{const x=hs(i,3)*132-6,y=16+hs(i,4)*(h-10),n=14+hs(i,5)*18,q=hs(i,6),c=q>.66?$4:q>.33?$d:$3;PG([[x,y+4],[x+n*.4,y-3],[x+n,y+2],[x+n*.8,y+11],[x+n*.2,y+12]],c);L(x+n*.1,y+3,x+n*.4,y-3,$0)})
  N(7,i=>{const y=22+i*26,x=8+hs(i,9)*100;EB(x,y,16,5,$j);EB(x+4,y-1,8,3,'#6a9a90')})
  N(10,i=>{const x=136+hs(i,12)*8;EB(x-6,16+i*20,14,24,i%2?$8:$7)})
  R(0,3,140,11,$y);for(let x=0;x<140;x+=x<60?15:8){R(x,3,1,11,$8);R(x+1,3,1,11,$1)}R(0,14,140,2,$2);R(0,0,140,3,'#ece2d0');R(0,2,140,1,$1);
},
vivo(w,t){const q=[0,1,2,1][fl(t*2.4)%4],b=fl(t*1.5)%2;
  // focas que asoman en el agua
  for(const [x,y,o] of [[264,22,0],[330,20,2.6]]){const u=sin(t*1.05+o);if(u>-.4){const z=rd((1-min(1,(u+.4)*1.6))*16),h=20-z;g.drawImage(memo('fo'+o,()=>draw(28,24,()=>{g.translate(14,22);foca(0,0,{c:o?'#7a84b0':$0,d:o?-1:1})})),0,0,28,h,x-14,y-19+z,28,h);R(x-11,y,22,1,$l);R(x-8,y+2,16,1,$u)}}
  // la balsa respira con cada fuelle
  fija('ba'+q,238,-4,106,42,()=>{const e=q;tubo(250,Y-21-e,84,10+e,2);R(252,Y-13,82,8,'#5a4a5c');for(let x=256;x<332;x+=9)R(x,Y-14,6,8,$11);tubo(244,Y-12-e*2,96,12+e*2,0);
  PG([[331,Y-14-e],[343,Y-22-e*2],[340,Y-10-e]],'#d8a040');PG([[334,Y-15-e],[341,Y-19-e*2],[339,Y-12-e]],'#7a4e40'); // capucha en la proa
  L(274,Y-7,280-e,Y-1,'#c07a50',4);R(278-e,Y-2,4,2,CREAM);R(242,Y-8,4,4,$n)},'#1c214818');
  // vigía con la linterna, de pie en la balsa, y la bandera de espina
  fija('vi'+b,270,-48,60,66,()=>{mg(296,Y-15-b,{c:2,d:1,ar:[[-7,-7],[9,-25]]});const y=Y-47-b;R(303,y,7,1,$e);R(304,y+1,5,7,$18);R(303,y+8,7,2,$n);R(306,y+2,1,5,$g);halo(306,y+4,13)});
  fija('bn'+fl(t*3)%3,318,-28,26,46,()=>{const z=fl(t*3)%3;R(320,-26,2,44,'#a88468');N(18,i=>{const s=rd(1.5*sin(i/3+z*2.1));R(322+i,-25+s,1,12,'#a8584c');if(i>3&&i<14)P(322+i,-19+s,CREAM);if(i===5||i===8||i===11)R(322+i,-21+s,1,5,CREAM);if(i===13)R(322+i,-21+s,2,4,CREAM)})});
  // el del acordeón
  fija('ac'+q,184,0,64,38,()=>{const a=8+q*6;mg(204,Y,{c:0,oj:q?1:0,mx:1,ar:[[-7,-6],[4+a*.7,-6]]});const x0=196,y=Y-11;I(x0,y,5,10,$12,'#e08a70');N(4,i=>P(x0+2,y+1+i*2,CREAM));N(a,i=>R(x0+5+i,y+(i%3?1:0),1,i%3?8:10,i%3===0?'#f4e4b8':i%3===1?'#c8705a':'#8a4438'));R(x0+5+a,y,5,10,$12);N(4,i=>R(x0+6+a,y+1+i*2,3,1,CREAM));TL([[x0+10+a,Y-6],[230,Y-2],[236,Y-3],[244,Y-6]],$j,2)});
  // el que infla a pulmón y remienda: cachetes que se hinchan
  fija('co'+(q>1?1:0),338,0,30,38,()=>{const k=q>1;mg(352,Y,{c:1,d:-1,mx:-1,ar:[[-9,-9],[-7,-5]]});if(k){EB(344,Y-14,5,5,$1);EB(354,Y-14,5,5,$1)}L(340,Y-9,348,Y-11,$j,2)});
  N(3,i=>{const u=(t*.4+i/3)%1,x=214+u*20+sin(u*8+i)*3;nota(x,8-u*30)})
  {const u=t*16%480;gav(rd(u+8),rd(-58+sin(t*.9)*6-max(0,1-u/70)**2*150),t)}
},
piezas:[{x:362,f:()=>S(54,50,()=>{const caj=(x,y,w,h,c,s)=>{R(x,y,w,h,c);for(let j=5;j<h;j+=6)R(x,y+j,w,1,dk(c,.3));R(x,y,3,h,lt(c,.25));R(x+w-3,y,3,h,dk(c,.25));T(x-1,y,w+2,3,'#ffc070',CREAM);if(s){R(x+w/2-15,y+9,30,11,'#2f9a94');txt(s,x+w/2,y+12,CREAM,1,.5)}};
  caj(1,22,52,28,'#c87a3a','DUCKIES');EB(8,2,19,19,'#ff5a3a');EB(13,7,9,9,$2);for(const [x,y] of [[15,2],[15,17],[8,9],[23,9]])R(x,y,5,4,CREAM);caj(29,0,23,22,'#d8a040');N(2,i=>{EB(34+i*7,8,6,9,$t);R(35+i*7,11,1,1,INK);R(33+i*7,13,2,1,'#ff7a2a')})}),pl:[[28,53,50],[0,28,28]]}],
obst:[{b:'st',x:250,f:()=>S(14,16,()=>{R(5,0,4,3,$t);R(6,3,2,2,$c);EB(1,4,12,12,'#ff6a2a');R(1,8,12,3,CREAM);EB(3,5,4,3,'#ffb080');R(2,14,10,2,'#c8401a')})},
 {b:'wk',x:320,n:2,v:24,fps:7,f:k=>S(22,14,()=>{EB(4,4,14,9,'#ff4a3a');EB(6,5,8,3,'#ff9a7a');for(const x of [3,7,14,18])R(x+(k?1:-1),12,1,2,'#d82a2a');R(3,9,2,2,'#d82a2a');R(17,9,2,2,'#d82a2a');EB(-1,1+k,7,6,'#ff4a3a');R(0,1+k,2,2,$a);EB(16,2-k,7,6,'#ff4a3a');R(20,2-k,2,2,$a);R(8,1,2,4,'#ff9a7a');R(12,1,2,4,'#ff9a7a');R(8,1,2,2,$g);R(12,1,2,2,$g);P(8,2,INK);P(12,2,INK);R(9,9,4,1,'#8a1a2a')})},
 {b:'fl',x:404,n:2,v:50,y:[8,8],fps:6,f:k=>S(24,16,()=>{EB(7,6,13,6,$g);PG([[18,8],[24,6],[24,11]],$q);EB(2,3,8,8,$g);R(4,5,2,2,INK);R(-1,7,4,2,'#ff9a2a');k?PG([[9,8],[17,8],[19,0],[14,1]],'#6a9ae0'):PG([[9,8],[17,8],[18,15],[13,14]],'#6a9ae0');EB(-1,9,7,4,'#2fd0c0');P(0,10,INK);PG([[5,11],[8,9],[8,13]],'#2fd0c0')})}]};
const gav=(x,y,t)=>{const k=fl(t*4)%2;po('gv'+k,24,14,12,7,x,y,()=>{EB(-5,-2,11,5,$v);EB(4,-4,5,5,$c);R(9,-2,2,1,$r);k?PG([[-3,-1],[3,-1],[-2,-7],[-6,-7]],$w):PG([[-3,0],[3,0],[-3,6],[-7,5]],$w)})};
/* ---------- cola: el muelle, con las gaviotas dormidas ---------- */
SF.esc.cola={w:240,
fondo(){
  // boyas grandes en el agua, detrás del muelle
  N(6,i=>soga(i*40+16,i*40+50,-13));
  N(6,i=>poste(10+i*40,0));
  farola(33,0);farola(153,0);
  // rollos de soga, salvavidas y cartel
  N(3,j=>{EB(68-j,-5-j*3,20+j*0,6,$11);EB(69-j,-5-j*3,18,4,$z)});EB(72,-12,10,3,'#5a4a5c');
  EB(107,-16,16,16,$n);EB(111,-12,8,8,$q);for(const [x,y] of [[113,-16],[113,-3],[107,-10],[119,-10]])R(x,y,4,3,$6);
  R(219,-20,2,20,$f);PG([[214,-26],[232,-26],[236,-22],[232,-18],[214,-18]],$z);txt('SF',222,-24,$8,1,.5);
},
piso(w,h){muelle(0,w,h)},
vivo(w,t){const n=fl(t*.8)%2;
  for(const [i,x] of [[0,53],[1,133],[2,173]])po('gd'+((n+i)%2),22,18,9,16,x,-16,()=>gavD(0,0,(n+i)%2));
  N(2,i=>{const u=(t*.4+i*.5)%1;zeta(128-u*7,-34-u*14,1)})
  for(const [i,x,c] of [[0,92,$n],[1,196,$1b]]){const s=rd(sin(t*1.6+i*2)),l=fl(t*1.4+i)%3===0?1:0;po('bo'+i+(s+1)+l,30,44,15,34,x,-14+rd(s*.8),()=>{PG([[-3,-20],[4,-20],[7+s,-4],[-6+s,-4]],c);PG([[-3,-20],[0,-20],[-2+s,-4],[-6+s,-4]],lt(c,.25));R(-5,-12,11,3,$6);EB(-9,-5,19,8,dk(c,.2));R(-1,-25,3,5,$0);R(-1,-28,3,3,l?'#fff0b0':'#8a6a7a');if(l)halo(.5,-27,7);R(-12,2,25,1,$l);R(-9,4,18,1,$u)})}
}};
}
/* Alcatraz, parte b: el pasillo de servicio con el túnel cavado (tunel), el comedor (comedor) y el lavadero (lavadero). */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+7.7)*43758.5453;return q-fl(q)};
const NO='#23244e',CR='#a09688',VE='#4e7a7c',VO='#3a5c68',PI_='#6a6a90',OX='#a8583c',AM='#ffd27a',HU='#cbb996',BL='#d6d2de',AZ='#414878',MA='#7c5a50';
const no=(c,k=.25)=>mix(c,NO,k);
const GA=['#d08a4c','#8a88a0','#4c4866','#d8cdbc','#b8926c','#c8a878'];
const pon=(k,x,y,w,h,f)=>g.drawImage(memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h-2);f()})),rd(x)-(w>>1),rd(y)-h+2); // pose horneada, anclada en los pies
const halo=(x,y,r,c=AM)=>{for(const [k,a] of [[1,'10'],[.72,'14'],[.45,'1c'],[.22,'30']])EB(x-r*k,y-r*k,2*r*k,2*r*k,c+a)};
/* michi preso: x = centro, y = pies, d = hacia dónde mira, br = manos medidas desde la cabeza, z = dormido, m = medio cuerpo */
const cara=(x,T,c,o={})=>{const d=o.d||1,s=no(c,.28);
 for(const q of [-1,1]){PG([[x+q*5.5+.5,T+5],[x+q*5+.5,T-3],[x+q*1+.5,T+1]],q*d<0?s:c);P(x+q*4,T,'#d88a90')}
 EB(x-6,T,13,10,c);EB(x-d*4-2,T+1,4,8,s);EB(x+d-3,T+5,7,5,lt(c,.45));
 R(x-3,T-3,7,4,BL);for(let i=-2;i<4;i+=2)R(x+i,T-3,1,4,AZ);R(x-4,T,9,1,AZ);
 for(const e of [-2,3])if(o.z){R(x+d*e-(d<0?1:0),T+5,2,1,INK)}else{R(x+d*e,T+4,1,2,INK);P(x+d*e,T+3,lt(c,.3))}
 P(x+d,T+6,'#e07a84');if(o.ri){R(x+d-1,T+8,3,1,INK);P(x+d,T+9,'#e07a84')}if(o.le)R(x+d-2,T+7,5,1,'#ffffff')};
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GA[0],T=y-(o.m?21:20),F=(a,b,w,h,k)=>R(d>0?x+a:x-a-w+1,T+b,w,h,k);
 if(!o.m){TL([[x-d*4,y-5],[x-d*8,y-6],[x-d*9,y-11],[x-d*7,y-14]],c,2);F(-4,18,4,2,c);F(1,18,4,2,c)}
 for(let j=9;j<(o.m?21:18);j++){const k=j%4<2?BL:AZ;if(j<16||o.m){F(-4,j,9,1,k);F(-4,j,1,1,no(k,.3))}else{F(-4,j,3,1,k);F(1,j,4,1,k)}}
 if(o.num)R(x-1,T+13,4,3,HU);
 const b=o.br||[[-4,16],[5,16]];b.forEach(([a,q],i)=>{const sx=x+(i?4:-4);L(sx,T+11,x+a,T+q,i?BL:no(BL,.2),2);R(x+a,T+q,2,2,c)});
 cara(x,T,c,o)};
const zzz=(x,y,n)=>{for(let i=0;i<3;i++){const k=(n+i)%3;pon('z'+k,x+k*6,y-k*8,14,14,()=>txt('Z',0,-11,['#e8e4f0','#c8c8e4','#9a9cc8'][k],k?1:2,.5))}};
const lampara=(x,y0,y,l=52)=>{R(x,y0,1,y-y0,'#2a2848');PG([[x-24,y+l],[x-5,y+4],[x+6,y+4],[x+25,y+l]],AM+'16');PG([[x-14,y+l],[x-3,y+4],[x+4,y+4],[x+15,y+l]],AM+'14');halo(x,y+5,26);PG([[x-8,y+4],[x-3,y-2],[x+4,y-2],[x+9,y+4]],'#5a7a80');R(x-8,y+3,17,1,'#8aa8a4');R(x-3,y+4,7,2,'#fff0c0')};
const cano=(x,y,w,h,c,v)=>{if(v){R(x,y,w,h,c);R(x+w*.15,y,max(1,w*.18),h,lt(c,.28));R(x+w*.66,y,w*.34,h,no(c,.3));R(x+w-max(1,w*.12),y,max(1,w*.12),h,no(c,.55))}else{R(x,y,w,h,c);R(x,y+h*.15,w,max(1,h*.18),lt(c,.28));R(x,y+h*.66,w,h*.34,no(c,.3));R(x,y+h-max(1,h*.12),w,max(1,h*.12),no(c,.55))}};
const brida=(x,y,w,h,c)=>{R(x,y,w,h,no(c,.2));if(w>h){R(x,y,w,1,lt(c,.35));for(let i=2;i<w-1;i+=5)R(x+i,y+1,2,2,lt(c,.4))}else{R(x,y,1,h,lt(c,.35));for(let i=2;i<h-1;i+=5)R(x+1,y+i,2,2,lt(c,.4))}};
const valvula=(x,y,r,c)=>{for(let i=0;i<4;i++)L(x,y,x+cos(i*PI/2+.5)*(r-1),y+sin(i*PI/2+.5)*(r-1),c,2);for(let i=0;i<40;i++){const a=i*PI/20;R(x+cos(a)*r,y+sin(a)*r,2,2,sin(a)<-.3?lt(c,.3):c)}EB(x-2,y-2,6,6,lt(c,.35))};
const ladr=(x,y,w,h,c)=>{R(x,y,w,h,c);for(let j=0;j<h;j+=6){R(x,y+j,w,1,no(c,.4));for(let i=(j/6%2)*6;i<w;i+=12){R(x+i,y+j,1,min(6,h-j),no(c,.4));const q=hs(x+i,y+j);if(h-j>5&&i+11<w&&q>.55)R(x+i+1,y+j+1,11,5,q>.8?lt(c,.1):no(c,.14))}}};
const azul=(x,y,w,h,c,n=8)=>{R(x,y,w,h,c);for(let j=0;j<h;j+=n)R(x,y+j,w,1,no(c,.25));for(let i=0;i<w;i+=n)R(x+i,y,1,h,no(c,.25));for(let i=0;i<w*h/260;i++){const a=fl(hs(i,x)*(w/n)),b=fl(hs(i,y+3)*(h/n));if(a*n+n<=w&&b*n+n<=h)R(x+a*n+1,y+b*n+1,n-1,n-1,i%2?lt(c,.12):no(c,.12))}};
// azotea: el edificio se ve cortado, como una casa de muñecas, y arriba queda la noche
const azotea=(x,w,y)=>{R(x,y,w,9,no(PI_,.25));R(x,y,w,2,'#aab4d8');R(x,y+8,w,2,no(PI_,.65));for(let i=6;i<w-12;i+=22)R(x+i,y+3,12,3,no(PI_,.45))};
const gaviota=(x,y,d=1)=>{EB(x-6,y-8,12,7,'#c4c8dc');R(x-(d>0?8:-3),y-6,5,2,'#6a7098');EB(x+(d>0?2:-6),y-11,6,6,'#dcdcea');R(x+(d>0?7:-8),y-8,2,1,'#d8a050');R(x+d*4,y-8,2,1,INK);R(x-1,y-2,1,2,'#d8a050');R(x+2,y-2,1,2,'#d8a050')};
// pared de afuera, vista de canto: cierra cada interior
const canto=(x,y,h)=>{R(x,y,6,h,no(PI_,.2));R(x,y,1,h,'#9a9cc0');R(x+5,y,1,h,no(PI_,.6));for(let j=8;j<h;j+=9)R(x+1,y+j,4,1,no(PI_,.55))};
const vela=(x,y)=>{halo(x+1,y-6,17);R(x,y-5,3,5,'#e8dcc0');R(x-1,y,5,1,'#8a6a5a')};
const mancha=(x,y,w,h,c)=>{for(let i=0;i<w*h/110;i++)R(x+hs(i,x+1)*(w-8),y+hs(i,y+2)*(h-2),2+hs(i,5)*7,1,i%2?c+'50':'#fff4d822')};
const cuchara=(x,y,c)=>{EB(x-1,y,3,4,c);R(x,y+3,1,5,c)};

/* ---------- tunel: detrás de las celdas y bajo la tierra, donde los arcos de la ciudadela vieja esconden el taller de la fuga ---------- */
SF.esc.tunel={w:380,perfil:[[122,-50,84,5]],
fondo(w){
 const pf=x=>-perfilE(SF.esc.tunel,x),te=x=>pf(x)-61-rd(3*sin(x*.21)+2*sin(x*.53)),su=x=>-122+rd(4*sin(x*.03)+2*sin(x*.11));
 // la tierra, por capas
 for(let x=132;x<w;x++){const s=su(x);R(x,s,1,190,'#584258');R(x,s+26+rd(4*sin(x*.05)),1,164,'#4e3a54');R(x,s+66+rd(5*sin(x*.04+2)),1,120,'#5c4452');R(x,s+92+rd(4*sin(x*.06+1)),1,100,'#4a3650');R(x,s,1,4,'#4f7a68');R(x,s,1,1,'#8ab8a0');if(x%3===0)R(x,s+4,1,2+hs(x)*4,'#4f7a68');if(hs(x,3)>.86)R(x,s-3,1,3,'#6a9a80')}
 for(let i=0;i<150;i++){const x=150+hs(i,1)*(w-160),y=-108+hs(i,2)*140,q=hs(i,3);if(q>.8){EB(x,y,7+q*5,5+q*3,'#6e5c72');EB(x+1,y,5,3,'#867490')}else R(x,y,2+q*4,1,q>.4?'#6a5062':'#3e2e48')}
 // raíces
 for(const [x,l] of [[214,30],[262,22],[318,34],[352,24]]){const s=su(x);for(const [a,b] of [[-9,.6],[-3,1],[4,.8],[10,.5]])TL([[x,s+2],[x+a*.5,s+l*b*.5],[x+a+2,s+l*b]],'#8a6a60',b>.7?2:1)}
 // la casita del topo: sillón, lámpara, cuadro y topito
 EB(156,-108,52,40,'#3a2a44');EB(159,-105,46,35,'#7a5650');R(164,-77,36,4,'#4a3650');halo(192,-94,16);R(191,-93,1,16,'#4a3650');PG([[187,-91],[190,-97],[194,-97],[197,-91]],AM);R(166,-100,9,8,HU);R(167,-99,7,6,'#6a86a0');EB(168,-97,5,4,'#4a4058');EB(171,-90,15,14,'#8a5470');R(170,-82,17,6,'#74445f');EB(174,-90,9,9,'#5a5068');R(174,-86,2,1,'#e8a0a0');P(177,-87,INK);R(173,-81,8,4,'#5f8a88');R(160,-79,6,6,'#a8785a');P(163,-80,'#d8cdbc');
 // la ciudadela de ladrillo que quedó debajo de la cárcel: tres bóvedas, cada una con una parte del plan de 1962
 const B=no(HU,.12),VB='#8a6468',cie=-24,bov=(x,f)=>{const k=22;for(let i=0;i<44;i++){const h=rd(20*sqrt(1-((i-21.5)/k)**2));R(x+i,-58-h,1,34+h,'#54405e');}
  for(let j=0;j<9;j++)for(let i=(j%2)*4;i<44;i+=8){const y=-74+j*6;if(hypot((i+3-21.5)/k,min(0,y+56)/20)<.92&&i+7<44)R(x+i,y,7,5,hs(x+i,j)>.6?'#66506e':'#5e4866')}
  for(let q=0;q<=14;q++){const a=PI+q/14*PI;EB(x+22+cos(a)*23-3,-58+sin(a)*21-3,6,6,q%2?'#b08480':'#9a7074')}f(x)};
 ladr(210,-86,162,66,VB);for(let i=0;i<11;i++){const n=3+hs(i,77)*9;R(210,-86+i*6,n,6,'#584258')}R(212,-87,160,2,'#c09890');for(let i=0;i<9;i++)R(214+i*18,-89-hs(i,78)*3,8,4,'#6e5c72');
 // 1: los impermeables en la soga y la balsa a medio pegar con el caño de vapor
 bov(218,x=>{L(x+1,-61,x+42,-61,'#d8c8a8');[['#d8a84c',4],['#7f9a70',15],['#b8784c',26]].forEach(([c,a])=>{R(x+a+2,-61,6,2,c);R(x+a,-59,10,6,c);R(x+a+2,-53,6,7,c);R(x+a+4,-59,1,13,no(c,.35));R(x+a+1,-59,1,5,lt(c,.3))});
  R(x+38,-58,3,34,no('#c8785a',.1));R(x+38,-58,1,34,'#e09a78');R(x+36,-44,7,3,'#c8a05c');EB(x+14,-34,30,11,'#7f9a70');['#d8a84c','#b8784c','#6c98ac','#d8a84c'].forEach((c,i)=>{R(x+18+i*6,-34,5,10,c);R(x+18+i*6,-33,5,2,lt(c,.35));P(x+22+i*6,-29,'#4a3a50')});R(x+14,-24,30,1,NO)});
 // 2: la mesa de las cabezas de papel maché, con pelo de la peluquería
 bov(268,x=>{halo(x+22,-56,24);R(x+22,-76,1,12,'#2a2848');PG([[x+17,-60],[x+20,-64],[x+25,-64],[x+28,-60]],'#5a8a80');R(x+18,-60,10,1,'#fff0c0');R(x+3,-50,38,2,'#a07c64');R(x+3,-48,38,1,'#5a4048');
  for(const [a,c,p] of [[5,'#f0dcc0','#c8643c'],[15,'#e4d4b8','#5a4a58'],[31,'#f4e8d0',0]]){EB(x+a,-59,9,9,c);PG([[x+a,-56],[x+a+1,-61],[x+a+3,-58]],c);PG([[x+a+8,-56],[x+a+7,-61],[x+a+5,-58]],c);R(x+a+2,-55,2,1,INK);R(x+a+5,-55,2,1,INK);P(x+a+4,-53,'#d87080');if(p)R(x+a+2,-60,5,2,p)}
  R(x+18,-36,24,2,'#c0946c');for(const a of [20,38])R(x+a,-34,2,10,'#80604f');EB(x+24,-45,9,9,'#f4e8d0');PG([[x+24,-41],[x+25,-47],[x+27,-44]],'#f4e8d0');PG([[x+32,-41],[x+31,-47],[x+29,-44]],'#f4e8d0');R(x+26,-41,2,1,INK);R(x+29,-41,2,1,INK);for(const [a,c] of [[35,'#c8705a'],[38,'#5f8a88']]){R(x+a,-39,3,3,c);R(x+a+1,-42,1,3,HU)}
  R(x+24,-29,11,5,'#a8785a');EB(x+24,-32,11,5,'#6a4a48');R(x+2,-29,8,5,'#8a8aa8');R(x+2,-29,8,1,BL)});
 // 3: el calabozo viejo, con remos de tabla, chalecos y una hamaca
 bov(318,x=>{vela(x+8,-44);R(x+5,-44,8,2,'#a07c64');for(const [a,q] of [[33,3],[38,2]]){L(x+a,-25,x+a+q,-58,'#c09468',2);EB(x+a+q-2,-67,6,12,'#c89c70')}L(x+1,-52,x+7,-41,'#d8c8a8');L(x+32,-52,x+27,-41,'#d8c8a8');PG([[x+6,-42],[x+28,-42],[x+24,-36],[x+10,-36]],'#7a9a98');R(x+7,-42,21,1,'#b0c8c0');
  for(const [a,c] of [[12,'#d8a84c'],[22,'#c8705a']]){R(x+a,-31,9,7,c);R(x+a+4,-31,1,7,no(c,.4));R(x+a+1,-31,1,6,lt(c,.35))}EB(x+2,-34,9,10,'#9a6a50');R(x+2,-31,9,1,'#5a4048');R(x+2,-28,9,1,'#5a4048')});
 R(210,cie,162,3,'#b08a80');R(210,cie+3,162,2,'#5c4250');
 // cosas enterradas
 R(214,-96,13,8,OX);R(214,-96,13,2,'#c88a5c');R(219,-93,3,3,AM);R(212,-88,17,1,'#3e2e48');cuchara(300,-104,'#a8a4b8');for(const [x,y] of [[272,-97],[356,-98]]){R(x,y,8,2,B);EB(x-2,y-1,3,2,B);EB(x-2,y+1,3,2,B);EB(x+7,y-1,3,2,B);EB(x+7,y+1,3,2,B)}
 gaviota(300,su(300),1);gaviota(318,su(318),-1);R(258,su(258)-15,2,16,MA);R(240,su(258)-24,38,11,no(HU,.15));txt('KEEP OFF',259,su(258)-21,'#5a3c50',1,.5);
 // el hueco cavado
 for(let x=140;x<w;x++){const y=te(x);R(x,y-1,1,2,'#8a6a68');R(x,y+1,1,pf(x)-y+4,'#2f2746');if(x%5<3)R(x,y+1,1,2+hs(x,9)*4,'#3e3050')}
 for(let i=0;i<70;i++){const x=150+hs(i,11)*(w-160),y=pf(x)-4-hs(i,12)*50;R(x,y,3+hs(i,13)*5,1,i%2?'#40345a':'#262040')}
 for(let i=0;i<25;i++){const x=150+i*9,y=pf(x+5);EB(x,y-3-hs(i,15)*3,10,8,'#4e3a54');EB(x+2,y-3,4,2,'#6e5262')}
 // la escalera de mano que baja del taller
 R(223,cie,10,14,'#2f2746');for(let y=-29;y<48;y+=6)R(225,y,6,1,'#b88c68');for(const q of [223,231]){R(q,-34,2,84,'#a8805c');R(q,-34,1,84,'#d0a884')}
 for(const x of [166,226,292,361]){const a=te(x);for(const q of [-9,9]){const n=pf(x+q+2)-a-4;R(x+q,a+4,4,n,'#76564e');R(x+q,a+4,1,n,'#a07c64')}R(x-14,a,32,5,'#80604f');R(x-14,a,32,1,'#b89070');P(x-8,a+2,INK);P(x+11,a+2,INK);L(x-7,a+12,x-1,a+5,'#76564e',2);L(x+9,a+12,x+3,a+5,'#76564e',2)}
 vela(196,pf(196)-24);R(193,pf(196)-24,9,2,'#76564e');vela(262,14);R(259,14,9,2,'#76564e');vela(344,12);R(341,12,9,2,'#76564e');
 PG([[266,39],[283,39],[280,47],[269,47]],'#8a8aa8');R(266,39,18,1,'#c8c8dc');EB(267,33,15,8,'#7a5a62');EB(270,33,6,3,'#96747a');L(282,41,289,39,'#a07c64',2);EB(266,45,6,6,'#3a3450');P(269,48,'#c8c8dc');R(280,46,1,4,'#6a6a8a'); // carretilla de tierra
 // pasillo de servicio: el dorso de tres pisos de celdas
 azotea(0,150,-148);R(0,-139,146,200,no(CR,.42));R(0,-139,146,5,no(CR,.7));mancha(4,-132,136,90,'#3a3a60');R(0,-46,146,100,no(VE,.28));R(0,-47,146,2,no(CR,.7));mancha(4,-40,130,80,'#23244e');
 for(let f=0;f<2;f++)for(let i=0;i<4;i++){const x=3+i*37,y=-130+f*42;R(x,y,31,36,no(CR,.55));R(x,y,31,1,no(CR,.2));R(x,y,1,36,no(CR,.25));R(x+9,y+17,14,11,no(CR,.8));for(let k=0;k<4;k++)R(x+10,y+18+k*3,12,1,CR);R(x+4,y+4,3,30,no(OX,.35));R(x+4,y+4,1,30,no(OX,.05));R(x+4,y+12,20,2,no(OX,.35))}
 R(49,-73,16,14,'#1c1a3c');cara(57,-71,GA[1],{ri:1});R(12,-114,13,10,INK);P(16,-110,AM);P(20,-110,AM); // el que se asoma por la rejilla y unos ojos curiosos
 for(const y of [-92,-50]){R(0,y,140,3,no(PI_,.2));R(0,y,140,1,'#9a9cc0');for(let x=2;x<140;x+=4)P(x,y+2,NO);for(let x=6;x<140;x+=16)R(x,y-13,1,13,no(PI_,.1));R(0,y-13,140,1,'#9a9cc0');R(0,y-7,140,1,no(PI_,.1))}
 // caños enormes
 cano(0,-140,146,20,no(OX,.18),0);for(const x of [18,70,120])brida(x,-142,5,24,OX);cano(98,-122,28,175,no('#5c8a90',.1),1);for(const y of [-108,-52,-12])brida(95,y,34,6,'#6a9a90');valvula(111,-76,13,'#c8644a');
 cano(0,-60,98,8,no('#c8a05c',.25),0);brida(22,-62,4,12,'#c8a05c');cano(76,-56,7,57,no(CR,.3),1);brida(73,-16,13,4,CR);EB(73,-44,14,14,no(CR,.6));EB(75,-42,10,10,'#e8e0cc');L(80,-37,83,-40,'#b8604a');
 // mapa de tiza
 R(5,-44,64,36,'#2c4250');R(5,-44,64,1,'#5a8088');const tz='#d8e4e0';TL([[12,-22],[16,-31],[25,-36],[37,-37],[50,-33],[55,-25],[47,-17],[34,-14],[20,-15],[12,-22]],tz,1);for(const [x,y] of [[18,-26],[21,-25],[24,-24],[27,-26],[30,-28],[33,-28],[36,-26],[39,-24],[42,-22]])R(x,y,2,1,AM);L(45,-24,49,-20,'#f08a6a');L(49,-24,45,-20,'#f08a6a');R(15,-30,5,3,tz);R(16,-32,1,2,tz);txt('EXIT',52,-14,'#f0a07a');R(28,-34,2,3,tz);PG([[61,-41],[63,-38],[60,-38]],tz);txt('N',61,-36,tz);
 lampara(34,-134,-122,40);canto(0,-139,140);
 // pared rota
 for(let j=0;j<21;j++){const y=-137+j*9,a=134+rd(hs(j,31)*9)+(j%2)*4;if(y>pf(140)+6)break;R(134,y,a-128,8,j%3?'#8a6a70':'#7c5c66');R(134,y,a-128,1,'#a88a88');R(a+5,y,1,8,'#4a3650')}
 ladr(372,su(372)-4,8,104,'#7c5c66');R(372,su(372)-4,8,2,'#a88a88');R(371,su(372),1,96,'#3e2e48')
},
piso(w,h){
 R(0,0,w,h,'#4a3650');
 for(let j=0;j<h;j+=11)for(let i=-1;i<9;i++){const x=i*17+(j%2)*8,a=max(0,x),b=min(132,x+16),q=hs(i,j);R(a,j,b-a,10,no(PI_,.32+q*.2));R(a,j,b-a,1,no(PI_,.12))}
 cano(0,24,132,14,no(OX,.2),0);for(const x of [20,84])brida(x,22,5,18,OX);cano(0,66,132,9,no('#5c8a90',.2),0);brida(52,64,5,13,'#6a9a90');
 for(let x=132;x<w;x++){R(x,0,1,h,'#543f56');R(x,20+rd(3*sin(x*.08)),1,h,'#4a3650');R(x,52+rd(5*sin(x*.05)),1,h,'#3f2f4a')}
 for(let i=0;i<h*2.2;i++){const x=136+hs(i,41)*(w-150),y=8+hs(i,42)*(h-10),q=hs(i,43);if(q>.86){EB(x,y,9+q*6,6+q*3,'#66546c');EB(x+2,y+1,6,3,'#7e6c88')}else R(x,y,2+q*5,1,q>.45?'#66506a':'#342640')}
 // hormiguero, cucharas gastadas y huesitos
 TL([[262,3],[266,16],[256,28],[270,40],[262,58],[276,74]],'#2a2040',4);for(const [x,y] of [[246,24],[268,36],[250,54],[270,72]]){EB(x,y,22,12,'#2a2040');for(let i=0;i<4;i++)R(x+5+i*4,y+7+i%2,2,1,'#c88a5c')}
 for(const [x,y,c] of [[318,14,'#a8a4b8'],[325,16,'#8a88a0'],[332,13,'#a8a4b8'],[220,26,'#8a88a0']])cuchara(x,y,c);for(const [x,y] of [[218,14],[352,34],[300,48],[230,84],[340,92]]){R(x,y,7,2,HU);for(const q of [-2,6]){EB(x+q,y-2,3,3,HU);EB(x+q,y+1,3,3,HU)}}
 R(0,0,132,3,'#d8d0c8');R(132,0,w-132,3,'#d8ae88');R(0,2,132,1,'#8a88a8');R(132,2,w-132,1,'#8a6660');R(0,3,132,2,no(PI_,.6));for(let x=134;x<w;x+=7)R(x,3,4,1+hs(x)*3,'#7c5a5c')
},
vivo(w,t){
 const n=fl(t*3),pf=x=>-perfilE(SF.esc.tunel,x);
 // vapor
 const v=n%4;pon('va'+v,26,-60,34,40,()=>{for(let i=0;i<=v;i++){const r=3+i*2;EB(-1+i*2-r+(i%2)*2,-3-i*7-r,2*r,2*r-1,['#e4e8f4c0','#ccd4eca0','#b4bee080','#aab4d850'][i])}});
 // fila que pasa la tierra: el balde va de mano en mano
 const bal=(x,y)=>{R(x-3,y,7,6,'#8a8aa8');R(x-3,y,7,1,'#c8c8dc');EB(x-3,y-3,7,4,'#8a6660')},q=fl(t*2)%4;
 [[182,GA[0]],[207,GA[3]],[234,GA[1]],[258,GA[4]]].forEach(([x,c],i)=>{const da=(q+i)%2;pon('fi'+i+da,x,pf(x)-1,40,34,()=>{michi(0,0,{c,d:-1,ri:i===1,z:i===2,num:1,br:da?[[-11,11],[-8,13]]:[[7,13],[10,11]]});bal(da?-9:10,-9)})});
 // el topo capataz, con casco y linterna, dirige subido a un balde
 const p=fl(t*1.5)%2;pon('topo'+p,295,49,34,22,()=>{R(-4,-6,8,6,'#8a8aa8');R(-3,-6,6,1,'#c8c8dc');g.translate(0,-6);PG([[4,-8],[15,-12],[15,-4]],'#fff0b038');EB(-4,-7-p,8,7+p,'#6a5e7e');EB(-1,-6-p,5,4,'#8a7e96');R(3,-6-p,2,1,'#e09098');P(1,-7-p,INK);EB(-4,-10-p,8,4,'#c8a050');R(-4,-8-p,9,1,'#8a6a40');P(3,-9-p,'#fff4c8');L(2,-3,7,-4-p*2,'#6a5e7e');P(7,-4-p*2,'#d8a0a0')});
 // llamas
 const f=fl(t*6)%3;for(const [x,y,i] of [[196,pf(196)-24,0],[262,14,1],[344,12,2]]){const k=(f+i)%3;pon('ll'+k,x+1,y-4,8,10,()=>{EB(-2,-5-(k>0),4,6,'#ffb84a');R(-1+(k>1),-4,2,3,'#fff4c8')})}
 // el taller: uno pega la balsa con vapor, otro pinta la cabeza que va a dormir en su cama y otro ya sueña con el mar
 const s=n%2;pon('peg'+s,240,-24,44,40,()=>{michi(-3,0,{c:GA[1],br:[[-4,13],[8,11+s*2]]});R(4,-8+s*2,6,2,'#e09a78');for(let i=0;i<=s+1;i++)EB(9+i*2,-12-i*5,4+i,4+i,'#d8e0f0a0')});
 pon('pin'+s,279,-24,40,30,()=>{michi(0,0,{c:GA[5],ri:1,br:[[-5,15],[9,5+s*3]]});L(10,-14+s*3,13,-16+s*3,HU);P(13,-16+s*3,'#c8643c')});
 const o=fl(t*.9)%2;pon('ham'+o,336,-36,34,18,()=>{EB(-9,-9-o,17,6+o,BL);for(let i=-7;i<7;i+=4)R(i,-8-o,2,4+o,AZ);g.translate(8,0);cara(0,-13,GA[0],{d:-1,z:1})});
},
piezas:[{x:304,f:()=>S(62,59,()=>{ // andamio de tablas con farol
 const m='#c07a48',o='#8a5038';for(const x of [2,56]){R(x,30,4,29,m);R(x,30,1,29,'#e8a868');R(x+3,30,1,29,o)}R(28,4,4,24,m);R(54,4,4,24,m);R(28,4,1,24,'#e8a868');R(54,4,1,24,'#e8a868');L(32,24,52,9,o,2);L(6,36,11,31,o,2);L(54,36,49,31,o,2);
 for(const [x,y,l] of [[0,26,62],[25,2,37]]){R(x,y,l,5,m);R(x,y,l,1,CREAM);R(x,y+1,l,1,'#e8a868');R(x,y+4,l,1,o);for(let i=9;i<l;i+=14)R(x+i,y+2,1,2,o)}
 R(41,7,1,4,'#4a3650');R(38,11,7,8,'#3f9aa0');R(39,12,5,6,'#ffe08a');R(40,14,3,3,'#fff8d8');R(38,19,7,2,'#2a6a78')}),pl:[[0,62,33],[25,62,57]],abajo:1}],
obst:[
 {b:'st',x:92,f:()=>S(14,16,()=>{EB(1,1,12,8,'#8a5a48');EB(4,1,5,3,'#b8825c');R(9,3,2,2,'#fff4d8');PG([[0,6],[14,6],[12,16],[2,16]],'#ff8a2a');R(0,6,14,2,'#ffc06a');PG([[10,8],[14,8],[12,16],[9,16]],'#d05a1c');R(1,11,12,1,'#ffb050')})},
 {b:'pp',n:3,per:2.6,duty:.4,hbA:[15,15],hbI:[0,0],x:232,f:i=>S(22,18,()=>{g.translate(0,-1);const y=i===2?1:i===1?10:19;
 if(i){g.save();g.beginPath();g.rect(0,0,22,19);g.clip();EB(4,y+3,14,18,'#7a5a9a');EB(3,y+7,9,8,'#c8a8e0');EB(1,y+9,4,4,'#ff6a8a');R(8,y+6,2,2,INK);R(12,y+6,2,2,INK);EB(4,y,14,8,'#ffd23a');R(3,y+5,16,2,'#e8932a');R(6,y+1,4,4,'#fff8d8');if(i>1){EB(1,13,5,4,'#ffb0b8');EB(16,13,5,4,'#ffb0b8')}g.restore()}
 EB(0,14,22,9,'#b0683c');EB(3,14,9,3,'#e09a5c')})},
 {b:'wk',n:2,v:24,fps:6,hb:[17,11],x:150,f:i=>S(22,14,()=>{ // escarabajo que empuja una bolita de barro
 EB(0,3,11,11,'#e8803a');EB(2,4,4,4,'#ffb468');R(3+i*3,10-i,3,2,'#b0502a');R(6-i*3,6+i,2,2,'#b0502a');EB(10,3,12,9,'#1fb8b0');EB(12,4,6,3,'#8af0dc');R(15,4,1,8,'#0f7a88');EB(8,5,6,6,'#2a4a88');P(9,7,'#ffffff');for(let k=0;k<3;k++)R(12+k*3+(k+i)%2,11,1,3,'#2a4a88')})}
]};

/* ---------- comedor: la cocina de los años 30 con su campana de cobre; el cocinero se durmió y nadie cuida las cucharas ---------- */
SF.esc.comedor={w:380,perfil:[[230,20,36,4]],
fondo(w){
 azotea(0,w,-150);R(0,-141,w,142,no(CR,.2));R(0,-141,w,4,no(CR,.62));mancha(4,-134,250,80,'#4a4668');
 for(let x=0;x<250;x+=62){R(x,-141,8,142,no(CR,.36));R(x,-141,1,142,no(CR,.05));R(x-2,-137,12,4,no(CR,.1))}
 R(0,-50,w,51,no(VE,.12));R(0,-52,w,3,no(HU,.15));R(0,-49,w,1,NO+'80');for(let x=4;x<w;x+=20)R(x,-46,1,46,no(VE,.38));mancha(4,-44,w-10,40,NO);
 // ventanales con la noche, el faro, la luna y la ciudad
 [14,76,138].forEach((x,i)=>{const W1=42,y=-130,h=74;R(x-3,y-3,W1+6,h+6,no(CR,.5));R(x-3,y+h+2,W1+6,3,HU);R(x,y,W1,h,'#2a3068');R(x,y+38,W1,20,'#3a4080');R(x,y+58,W1,16,'#4a5292');for(let k=0;k<9;k++)P(x+2+hs(k,i)*38,y+2+hs(k,i+5)*34,'#c8cce8');
 if(i===1){halo(x+24,y+20,17,'#d8dcf4');EB(x+13,y+9,22,22,'#ece8dc');EB(x+18,y+13,5,5,'#c8c8d0');EB(x+26,y+20,4,4,'#c8c8d0')}
 if(!i){R(x+24,y+34,8,40,'#23244e');R(x+21,y+30,14,5,'#23244e');R(x+25,y+24,6,6,AM);PG([[x+23,y+24],[x+28,y+19],[x+33,y+24]],'#23244e')}
 if(i===2)for(let k=0;k<11;k++){const q=4+hs(k,8)*14;R(x+k*4,y+68-q,min(4,W1-k*4),q+6,'#23244e');if(k<10)P(x+k*4+1,y+71-q,AM)}
 for(let k=1;k<4;k++)R(x+k*W1/4,y,1,h,no(CR,.55));for(let k=1;k<5;k++)R(x,y+k*15-1,W1,1,no(CR,.55));PG([[x+3,y+30],[x+22,y],[x+27,y],[x+5,y+36]],'#ffffff12')});
 // reloj, pizarra
 R(190,-114,42,54,MA);R(190,-114,42,1,'#a88068');R(192,-112,38,50,'#2f4a50');txt('TODAY',211,-109,AM,1,.5);R(196,-102,30,1,'#8aa8a4');['MASH','FISH','MILK'].forEach((s,i)=>txt(s,195,-98+i*12,'#e0e8e0'));EB(216,-97,10,5,'#e8dcb0');EB(218,-99,5,4,'#e8dcb0');EB(215,-86,8,5,'#8ab0c8');PG([[222,-84],[227,-87],[227,-81]],'#8ab0c8');P(217,-85,INK);R(218,-75,5,7,'#f0f0f4');R(219,-77,3,2,'#8ab0c8');R(198,-61,8,2,'#f0f0f4');
 EB(200,-138,22,22,no(OX,.4));EB(202,-136,18,18,'#e8e0cc');for(let i=0;i<12;i++)P(210.5+sin(i*PI/6)*7,-127.5-cos(i*PI/6)*7,INK);R(211,-133,1,6,INK);L(211,-127,215,-125,INK);
 // tablero de cucharas: quedan pocas
 R(235,-92,26,38,no(MA,.1));R(235,-92,26,1,'#a88068');txt("SPOONS",248,-89,HU,1,.5);for(let j=0;j<2;j++)for(let i=0;i<5;i++)cuchara(238+i*5,-81+j*13,(i+j*3)%5===1?'#e8e8f4':'#4a3648');
 lampara(66,-137,-116,64);lampara(130,-137,-116,64);
 // mesa larga y sus comensales
 const Y=-6;michi(18,Y,{m:1,c:GA[1],br:[[-4,14],[2,-2]]});cuchara(20,-37,'#e8e8f4'); // se la guarda en el gorro
 michi(42,Y,{m:1,c:GA[4],le:1,br:[[-5,14],[7,12]]});R(49,-18,5,7,'#e8e8f0');
 R(2,-13,126,4,'#a08478');R(2,-13,126,1,'#d8c0a0');R(2,-9,126,2,no(MA,.4));for(const x of [8,62,118]){R(x,-7,4,7,no(PI_,.2));R(x-3,-1,10,1,no(PI_,.4))}
 R(4,-5,120,2,'#7c6460');R(4,-5,120,1,'#a08478');for(let i=0;i<5;i++){const x=10+i*25;R(x,-14,14,1,'#8aa0a8');EB(x+1,-17,7,4,'#e0d4b0');if(i%2)EB(x+7,-16,6,3,'#7a9ab0')}
 R(80,-21,14,7,'#e0d4b0');for(let i=0;i<3;i++){R(79+i*6,-26,4,6,'#e0d4b0');R(79+i*6,-26,1,6,'#fff4d8')}R(85,-18,4,4,'#a89878');R(87,-33,1,7,MA);PG([[88,-33],[94,-31],[88,-29]],'#c8705a'); // castillo de puré
 // cocina, unos escalones más arriba: azulejos, campana de cobre con su chimenea y la batería colgada
 azul(262,-141,118,121,no('#a8b0b0',.2));R(262,-141,4,121,no(CR,.5));R(262,-141,1,121,HU);R(266,-64,108,3,no('#5c8a90',.1));R(266,-64,108,1,'#a8c8c8');
 const CU='#c07850',cu=no(CU,.12);halo(319,-88,46);
 cano(306,-141,26,16,cu,1);R(304,-127,30,3,no(CU,.35));PG([[304,-125],[334,-125],[362,-104],[276,-104]],cu);PG([[304,-125],[311,-125],[292,-104],[276,-104]],lt(CU,.22));PG([[327,-125],[334,-125],[362,-104],[346,-104]],no(CU,.42));for(const [a,b] of [[313,304],[325,334]])L(a,-124,b,-105,no(CU,.4));
 R(272,-104,94,6,no(CU,.25));R(272,-104,94,1,lt(CU,.45));for(let x=275;x<364;x+=6)P(x,-101,lt(CU,.4));for(const x of [297,341]){R(x-4,-98,9,2,'#fff0c0');PG([[x-5,-96],[x+6,-96],[x+18,-42],[x-17,-42]],AM+'18')}
 R(270,-93,98,2,'#8a98a8');R(270,-93,98,1,'#c8d0d8');for(const x of [272,364])R(x,-98,1,6,'#6a7088');
 for(const [x,k,r] of [[276,0,11],[288,1,13],[302,0,8],[312,2,9],[323,0,13],[338,1,10],[350,3,8],[361,0,9]]){R(x,-91,1,6,'#6a7088');P(x+1,-91,'#c8d0d8');
  if(k===0){EB(x-(r>>1),-86,r,r,no(CU,.2));EB(x-(r>>1)+1,-85,r-3,r-3,lt(CU,.12));EB(x-1,-83,3,3,lt(CU,.45))}else if(k===1){R(x-(r>>1),-85,r,8,cu);R(x-(r>>1),-85,r,1,lt(CU,.4));R(x-(r>>1)+1,-84,2,6,lt(CU,.3));R(x-(r>>1),-78,r,1,no(CU,.5))}else if(k===2){R(x,-86,1,6,'#b0b4c8');EB(x-4,-81,9,6,'#b0b4c8');EB(x-3,-80,7,3,'#7a86a0')}else{for(const q of [-2,0,2])R(x+q,-84,1,7,'#b0b4c8');EB(x-2,-79,5,4,'#8a94ac')}}
 // la cocina de hierro: tres hornos, estante para calentar y tiraje
 const FE='#474c6c',fe=(x,y,w,h)=>{R(x,y,w,h,FE);R(x,y,w,1,'#8a90b0')};cano(343,-98,7,60,no('#5a607c',.1),1);R(341,-72,11,3,'#6a7090');
 fe(286,-62,56,3);for(const x of [288,338])R(x,-59,2,19,FE);R(290,-59,48,17,'#3a3e5c');for(let i=0;i<5;i++){R(291+i*4,-66,1,4,'#e8e4ec');EB(290+i*4,-67,2,5,'#d0d4e0')}EB(312,-67,11,5,'#d8a868');EB(314,-67,6,2,'#f0cc90');EB(325,-67,11,5,'#c89058');EB(327,-67,6,2,'#e8b880');
 fe(283,-41,70,21);R(281,-42,74,3,'#6a7090');R(281,-42,74,1,'#b8c0d8');for(let i=0;i<3;i++){const x=286+i*22;R(x,-37,20,13,'#33375a');R(x,-37,20,1,'#6a7090');R(x+4,-35,12,1,'#d8dcec');if(i===1){R(x+5,-32,10,6,'#c8603c');R(x+6,-31,8,4,AM);for(const q of [8,11])R(x+q,-32,1,6,'#33375a')}else{R(x+5,-31,10,4,'#2a2d4c');R(x+5,-31,10,1,'#5a6080')}}R(284,-22,68,2,'#2c2f4e');for(const x of [285,346])R(x,-21,5,2,'#2c2f4e');
 // ollas al fuego: la de la sopa, la cacerola de cobre y la pava
 const ol=(x,y,w,h,c)=>{R(x,y,w,h,c);R(x+1,y,2,h,lt(c,.35));R(x+w-4,y,4,h,no(c,.3));R(x-1,y,w+2,1,lt(c,.45));R(x-3,y+3,3,2,no(c,.3));R(x+w,y+3,3,2,no(c,.3))};
 ol(286,-57,21,15,'#8494ac');R(288,-53,17,7,HU);txt('SOUP',297,-52,'#8a4a40',1,.5);ol(313,-51,13,9,CU);EB(331,-50,11,9,'#5f8a88');R(335,-52,3,2,'#a8c8c8');L(331,-46,328,-49,'#5f8a88',2);TL([[333,-50],[334,-54],[339,-54],[340,-50]],'#3a3e5c',1);
 // bolsas de harina, donde se sentó el cocinero, y los frascos
 EB(267,-30,15,10,'#c8bca0');EB(268,-30,12,4,'#e0d6bc');R(272,-26,5,1,'#8a7a78');
 R(357,-80,17,2,'#8a98a8');for(const [x,c] of [[358,'#c87850'],[364,'#d8c08a'],[369,'#7f9a70']]){R(x,-87,4,7,c);R(x,-88,4,2,'#e8e0cc');P(x,-85,lt(c,.4))}
 R(355,-52,19,2,'#8a98a8');EB(357,-60,8,8,'#c8a050');EB(365,-59,7,7,'#a87848');
 canto(0,-141,142);canto(w-6,-141,122)
},
piso(w,h){
 // cimientos: los arcos de ladrillo de la vieja ciudadela, sobre la roca
 ladr(0,14,w,h-14,'#6e5468');for(let i=0;i<4;i++){const x=[12,88,164,296][i];for(let q=0;q<25;q++){const a=PI+q/24*PI,X=x+28+cos(a)*30,Y=62+sin(a)*28;R(X-3,Y-3,7,7,q%4<2?'#9a7478':'#86646c')}EB(x+2,38,52,50,'#28234a');R(x+2,62,52,h,'#28234a');R(x-5,62,7,h,'#86646c');R(x+54,62,7,h,'#86646c');
 halo(x+28,55,20);R(x+28,38,1,12,'#6e5468');R(x+26,50,5,5,AM);R(x+4,90,48,3,'#7a6070');
 if(i%3===0){for(const [a,b] of [[8,78],[26,78],[17,66]]){R(x+a,b,16,12,MA);R(x+a,b,16,1,'#b08a70');L(x+a+1,b+10,x+a+14,b+2,'#5a4048')}}else if(i%3===1){R(x+8,82,36,8,'#7a86a0');R(x+8,78,36,5,BL);cara(x+18,70,GA[i],{z:1})}else{EB(x+12,70,16,20,'#9a6a50');R(x+12,76,16,1,'#5a4048');R(x+12,83,16,1,'#5a4048');cuchara(x+36,78,'#a8a4b8');cuchara(x+41,78,'#a8a4b8')}}
 for(let i=0;i<w*h/900;i++){const x=hs(i,3)*w-8,y=102+hs(i,4)*(h-90);EB(x,y,20+hs(i,5)*20,9+hs(i,6)*8,i%2?'#544a70':'#625880');R(x+6,y+1,9,1,'#7c729a')}
 for(let i=0;i<w/12;i++){R(i*12,3,12,9,i%2?'#a8a08e':'#6a7f86');R(i*12,3,12,1,i%2?'#c8c0a8':'#86a0a0')}R(0,12,w,2,'#3a3258');R(0,0,w,3,'#ece0c4');R(0,2,w,1,'#a89888')
},
vivo(w,t){
 // el haz del reflector entra por las ventanas y barre el comedor
 const x=rd(-60+((t*.16+.3)%1)*300);const s=max(0,6-x);if(x>-90&&x<160)g.drawImage(memo('haz',()=>draw(110,130,()=>{PG([[0,0],[28,0],[100,129],[44,129]],'#fff4c81c');PG([[6,0],[22,0],[86,129],[58,129]],'#fff4c820');EB(46,120,52,9,'#fff4c838')})),s,0,110-s,130,x+s,-129,110-s,130);
 const n=fl(t*2),e=n%4;
 // comensales con historia
 pon('zz1'+(e>1),66,-15,26,20,()=>{EB(-9,-3,18,5,'#e0d4b0');cara(0,-10-(e>1),GA[2],{z:1})});
 pon('alb'+(n%2),104,-16,34,26,()=>{const T=-15;for(let j=9;j<15;j++)R(-4,T+j,9,1,j%4<2?BL:AZ);L(-4,T+11,-9-(n%2),T+9,BL,2);cuchara(-11-(n%2),T+3,'#e8e8f4');cara(0,T,GA[0],{d:-1,ri:1})});
 // tapas que bailan, vapor y el cocinero que ronca con su globito
 const y=[0,0,1,1][e],tp=n%2;pon('tapa'+tp,306,-51,46,16,()=>{R(-20,-8-tp,21,2,'#a8b4c8');R(-11,-10-tp,3,2,'#5a607c');R(7,-3+tp-1,13,2,'#e0a078');R(12,-5+tp-1,3,2,'#5a607c')});
 pon('vap'+e,308,-62,50,40,()=>{for(const [x,q] of [[-13,0],[7,2],[18,1]])for(let i=0;i<3;i++){const k=(e+q+i*4)%12,r=2+i+(k>5);EB(x+((i+e)%2)*2-r,-3-i*9-((e+q)%4)*2-r,r*2,r*2,['#e4e8f490','#d4dcf068','#c0c8e440'][i])}});
 pon('coc'+y,274,-27,30,34,()=>perro(0,1,{n:y,u:'#d0d0dc',ch:1}));
 pon('glo'+e,284,-39,14,14,()=>{const k=[2,4,5,7][e];EB(0,-k,k,k,'#c8e4f0c0');P(1,1-k,'#ffffff')});zzz(270,-60,fl(t*1.4));
 // de puntitas, se lleva un pescado
 const p=n%2;pon('pes'+p,366,-21-p,40,40,()=>{michi(0,0,{c:GA[3],ri:1,br:[[-9,3],[5,15]]});EB(-17,-22,14,7,'#7aa0b8');EB(-15,-21,9,2,'#b8d4e0');PG([[-5,-19],[1,-23],[1,-14]],'#7aa0b8');P(-15,-20,INK)})
},
piezas:[{x:140,f:()=>S(74,57,()=>{ // mesa de acero con la torre de bandejas
 R(0,24,74,5,'#c8703a');R(0,24,74,1,CREAM);R(0,25,74,1,'#ffc878');R(0,28,74,1,'#8a4428');for(const x of [3,66]){R(x,29,5,28,'#5a78a8');R(x,29,1,28,'#a8c8e8');R(x+4,29,1,28,'#34487a')}
 for(let i=0;i<7;i++){const x=41+[0,2,1,-1,1,0,2][i],y=3+i*3;R(x,y,28,3,['#f0c04a','#e8605a','#38b0a8'][i%3]);R(x,y,28,1,['#ffe08a','#ff9a8a','#8ae0d0'][i%3]);R(x+2,y+2,24,1,INK+'60')}R(38,0,34,3,'#38b0a8');R(38,0,34,1,CREAM);
 EB(8,18,18,6,'#fff4d8');EB(11,15,12,6,'#ffe9a0');R(28,16,6,8,'#f4f6ff');R(28,16,6,2,'#7ac0f0')}),pl:[[0,74,33],[38,72,57]],abajo:1}],
obst:[
 {b:'st',x:60,f:()=>S([18,2],15,()=>{EB(6,0,6,4,'#ffd23a');EB(1,2,16,6,'#ff7a5a');R(0,5,18,10,'#e8403a');R(0,5,18,2,'#ffb09a');R(2,8,2,5,'#ff8a72');R(14,7,4,8,'#b02a3a');R(-2,7,2,4,'#ffd23a');R(18,7,2,4,'#ffd23a')})},
 {b:'rl',n:8,v:34,fps:10,x:112,f:i=>memo('bandeja',()=>giro(8,(u,v,rr)=>rr>42?'#1fb0b8':rr>30?'#0f7f98':abs(v+1)<(u>2?u-1:2.4-abs(u+1)*.5)&&abs(u)<5?(u===-3&&v===-1?INK:'#ff8a3a'):v>2?'#ffe9a0':'#d8f4f0'))[i]},
 {b:'wk',n:2,v:30,fps:7,hb:[16,14],x:310,f:i=>S(24,18,()=>{ // rata con la cuchara al hombro
 L(9,10,20,3,'#ffcf42',2);EB(17,0,7,6,'#ffe07a');EB(18,1,3,2,'#ffffff');TL([[15,14],[20,14],[22,11],[23,12]],'#ff9aa8',1);EB(6,8,11,9,'#e8503a');R(7,11,9,1,'#fff4d8');R(7,14,9,1,'#fff4d8');EB(1,5,10,8,'#9a8ac8');R(0,9,3,2,'#ff7a90');EB(6,2,6,6,'#9a8ac8');EB(7,3,3,3,'#ff9aa8');R(4,7,1,2,INK);R(7+i*2,16,3,2,'#ff9aa8');R(13-i*2,16,3,2,'#ff9aa8')})}
]};

/* ---------- lavadero: las lavadoras a correa de New Industries y la calandra de planchar ---------- */
const uniforme=(x,y,s,k)=>{for(let j=0;j<20;j++){const q=rd(s*j/14),c=no(j%4<2?BL:AZ,k?.25:.1);if(j<9)R(x+q-(j<4?3:0),y+j,j<4?16:10,1,c);else if(j<12)R(x+q,y+j,10,1,c);else{R(x+q,y+j,4,1,c);R(x+q+6,y+j,4,1,c)}}R(x+1,y-1,1,2,'#d8a050');R(x+8,y-1,1,2,'#d8a050')};
const trapo=(x,y,w,h,i)=>{const c=no([BL,'#7a86a8','#c8b89a','#8fa8a8',AZ,'#a87088'][i%6],.1);EB(x,y+1,w,h,no(c,.45));EB(x,y,w,h,c);EB(x+1,y,w-4,h*.4,lt(c,.2));if(i%6===0||i%6===2)for(let k=3;k<w-3;k+=4)R(x+k,y+2,2,h-4,i%6?'#8a6a80':AZ);else if(i%3===1)L(x+3,y+h*.6,x+w-4,y+h*.4,no(c,.3))};
SF.esc.lavadero={w:380,perfil:[[150,-40,72,5]],
fondo(w){
 azotea(0,w,-148);R(0,-139,w,186,no(CR,.26));R(0,-139,w,4,no(CR,.62));mancha(4,-130,w-10,90,'#4a4668');
 azul(0,-44,152,45,no(VE,.1));azul(152,-20,228,66,no(VE,.1));R(0,-46,152,3,HU);R(150,-46,3,26,HU);R(152,-22,228,3,HU);
 // eje de transmisión con poleas, como en los lavaderos viejos
 R(0,-128,w,3,no(PI_,.25));R(0,-128,w,1,'#9a9cc0');for(const x of [30,98,176,262,346]){R(x+8,-139,3,12,no(PI_,.45));EB(x,-136,19,19,no(OX,.25));EB(x+3,-133,13,13,no(OX,.6));EB(x+7,-129,5,5,CR)}
 // ventana con luna
 R(161,-97,44,50,no(CR,.5));R(161,-48,44,3,HU);R(164,-94,38,44,'#2c326c');R(164,-66,38,16,'#424a8a');for(let i=0;i<8;i++)P(164+hs(i,4)*36,-94+hs(i,6)*26,'#c8cce8');halo(184,-76,16,'#d8dcf4');EB(175,-86,19,19,'#ece8dc');EB(179,-82,5,4,'#c8c8d0');EB(186,-76,4,4,'#c8c8d0');for(const x of [176,189])R(x,-94,1,44,no(CR,.55));for(const y of [-80,-65])R(164,y,38,1,no(CR,.55));
 PG([[166,-46],[200,-46],[236,8],[190,8]],'#d8dcf412');
 R(224,-119,58,13,VO);R(224,-119,58,1,'#8ab0b0');R(224,-107,58,1,NO);txt('LAUNDRY',253,-115,HU,1,.5);
 cano(0,-122,130,6,no('#5c8a90',.2),0);cano(140,-122,8,122,no('#5c8a90',.2),1);brida(137,-66,14,4,'#6a9a90');R(128,-122,20,6,no('#5c8a90',.2));R(128,-121,18,1,lt('#5c8a90',.2));
 lampara(134,-126,-104,50);lampara(212,-126,-96,60);lampara(306,-126,-78,58);
 // ventanal de fábrica con la noche de la bahía
 R(9,-101,54,50,no(CR,.5));R(7,-52,58,3,HU);R(12,-98,48,44,'#2c326c');R(12,-72,48,18,'#424a8a');R(12,-64,48,10,'#4a5292');for(let i=0;i<10;i++)P(13+hs(i,24)*45,-97+hs(i,26)*24,'#c8cce8');for(let i=0;i<15;i++){const q=2+hs(i,28)*9;R(12+i*3.2,-64-q,4,q,'#23244e');if(i%2)P(14+i*3.2,-63-q*.6,AM)}for(let i=0;i<9;i++)R(13+hs(i,29)*42,-62+i,4,1,i%3?'#7a82b8':'#e8d8a8');
 for(let x=20;x<60;x+=8)R(x,-98,1,44,no(CR,.55));for(let y=-88;y<-56;y+=11)R(12,y,48,1,no(CR,.55));
 // el tanque de agua caliente, con remaches, reloj y bajadas
 const G='#6a8c98';for(const x of [82,114]){R(x,-116,2,14,'#3c3c5c');R(x-1,-82,4,4,no(PI_,.4))}cano(76,-104,48,22,no('#b8784c',.15),0);for(const x of [76,99,121])brida(x,-105,3,24,'#c8885c');EB(86,-99,11,11,no(CR,.6));EB(87,-98,9,9,'#e8e0cc');L(91,-94,94,-96,'#b8604a');cano(100,-82,4,40,no('#5c8a90',.1),1);cano(72,-94,5,40,no(OX,.1),1);cano(72,-56,32,4,no(OX,.1),0);valvula(74,-70,5,'#c8644a');
 R(106,-62,20,2,'#a88068');for(const [x,c] of [[107,'#c8785a'],[113,'#c8a050'],[119,'#6a9a90']]){R(x,-70,5,8,c);R(x,-70,5,1,lt(c,.35));R(x+1,-67,3,2,HU)}
 // tres lavadoras de tambor, movidas por las correas del eje
 R(6,-43,114,2,'#8a90a8');R(6,-42,114,1,'#3a3e5c');for(const x of [39,107]){R(x-4,-127,1,84,'#4a3c50');R(x+4,-127,1,84,'#4a3c50');EB(x-5,-47,11,11,no(OX,.3));EB(x-2,-44,5,5,CR)}
 R(9,-114,64,10,VO);R(9,-114,64,1,'#8ab0b0');txt('NEW INDUSTRIES',41,-112,HU,1,.5);
 for(const [k,x] of [8,46,84].entries()){R(x,-38,34,38,no(G,.12));PG([[x,-38],[x+4,-41],[x+30,-41],[x+34,-38]],lt(G,.2));R(x,-38,34,1,lt(G,.4));R(x,-38,2,38,lt(G,.15));R(x+30,-38,4,38,no(G,.42));R(x-1,-3,36,3,no(G,.6));for(const [a,b] of [[2,-6],[28,-6]])P(x+a,b,lt(G,.5));
  R(x+3,-36,26,5,no(G,.42));EB(x+4,-36,5,5,'#e8e0cc');P(x+6,-34,'#b8604a');R(x+12,-34,9,1,HU);R(x+25,-35,2,2,k===1?'#e0885a':'#8ac08a');EB(x+4,-30,25,25,no(G,.5));EB(x+5,-30,23,23,'#a8bcc4');EB(x+6,-28,21,21,'#6a8294');R(x+27,-20,4,5,'#c8d4dc');R(x+1,-20,3,5,no(G,.55))}
 // carro de los polizones
 R(124,-19,26,14,no('#b89a78',.1));R(124,-19,26,2,'#e0c8a0');for(let i=128;i<150;i+=6)R(i,-17,1,12,no('#b89a78',.4));R(126,-4,3,4,INK);R(144,-4,3,4,INK);R(122,-5,30,2,no(PI_,.2));
 // sogas
 for(const [a,b,c,d,s] of [[150,-112,296,-62,8],[262,-100,379,-58,8]]){let q;for(let i=0;i<=14;i++){const u=i/14,p=[a+(c-a)*u,b+(d-b)*u+s*4*u*(1-u)];if(q)L(...q,...p,'#d8c8a8');q=p}}
 // estantes con uniformes doblados
 R(314,-34,62,50,no(MA,.45));for(let j=0;j<3;j++){const y=-19+j*17;R(312,y,66,3,'#8a6a5c');R(312,y,66,1,'#b89070');for(let i=0;i<4;i++)for(let k=0;k<2+(i+j)%2;k++){R(316+i*15,y-4-k*4,12,3,k%2?AZ:BL);R(316+i*15,y-4-k*4,12,1,k%2?'#6068a0':'#f0ecf4')}}R(312,-36,2,76,'#8a6a5c');R(376,-36,2,76,'#8a6a5c');R(312,-36,66,2,'#b89070');
 // la calandra: rodillos calientes, bastidor de hierro y su campana de vapor
 const HI='#4c7270';cano(254,-108,13,78,no('#8a98a8',.25),1);brida(251,-72,19,4,'#8a98a8');PG([[250,-30],[271,-30],[294,-18],[228,-18]],no('#8a98a8',.2));PG([[250,-30],[255,-30],[238,-18],[228,-18]],no('#8a98a8',.02));R(226,-18,70,4,no('#8a98a8',.35));R(226,-18,70,1,'#c8d0d8');
 R(232,2,58,26,'#2c3a50');R(234,28,54,2,no(HI,.4));cano(232,0,58,11,'#d0c8b8',0);for(let x=236;x<288;x+=7)R(x,2,1,8,'#a89c98');cano(232,12,58,13,'#a0b0c0',0);R(232,16,58,1,'#e8f0f4');
 for(const x of [226,288]){R(x,-6,9,46,HI);R(x,-6,2,46,lt(HI,.3));R(x+7,-6,2,46,no(HI,.4));PG([[x,-6],[x+4,-11],[x+9,-6]],lt(HI,.15));R(x-2,37,13,3,no(HI,.4));EB(x+1,2,7,7,'#c8a05c');EB(x+3,4,3,3,no(OX,.3));EB(x,13,9,9,no(OX,.1));EB(x+2,15,5,5,no(OX,.55));P(x+4,17,CR)}
 EB(284,-15,11,11,no(CR,.6));EB(285,-14,9,9,'#e8e0cc');L(289,-10,291,-12,'#b8604a');R(289,-5,2,4,'#c8a05c');
 // la mesa por donde sale planchada, el canasto por donde entra y los atados donde se sentó el guardia
 R(236,27,50,3,'#c0946c');R(236,27,50,1,'#e8c8a0');for(const x of [239,281])R(x,30,2,10,'#80604f');for(let i=0;i<4;i++){R(262,24-i*2,18,2,i%2?'#a8b8d0':BL);R(262,24-i*2,18,1,'#f0ecf4')}R(244,33,32,5,'#7c6460');R(244,33,32,1,'#a08478');
 for(let i=0;i<5;i++)trapo(207+i*3,22-(i%2)*3,9,7,i);PG([[205,28],[224,28],[221,40],[208,40]],'#b08a60');R(205,27,20,2,'#d8b888');for(let y=31;y<40;y+=3)R(207,y,15,1,'#80604f');for(let x=209;x<222;x+=4)R(x,29,1,10,'#94704f');
 for(const [x,y,c] of [[297,30,'#c8bca0'],[308,31,'#8a94b8'],[301,24,'#d6d2de']]){EB(x,y,13,40-y>10?9:40-y,no(c,.1));EB(x+1,y,10,4,lt(c,.15));R(x+5,y,2,5,no(c,.4))}canto(0,-139,140);canto(w-6,-139,180)
},
piso(w,h){
 azul(0,3,w,30,no(VE,.38),10);R(0,30,w,3,NO+'90');ladr(0,33,w,h-33,'#5c5676');
 for(const [i,x] of [18,58,100,134,240,276,318,356].entries()){EB(x-10,7+i%2*8,26,5,'#8ab8c4');EB(x-6,8+i%2*8,12,2,'#d8eef0')}
 cano(0,42,w,12,no('#5c8a90',.2),0);for(let x=30;x<w;x+=70)brida(x,40,5,16,'#6a9a90');cano(0,78,w,8,no(OX,.25),0);for(let x=60;x<w;x+=90)brida(x,76,4,12,OX);
 for(const x of [64,250,340]){R(x,18,16,24,'#3a5068');R(x+2,19,12,2,'#a8bcc4');for(let i=0;i<4;i++)R(x+3+i*3,22,1,3,'#a8bcc4');cano(x+4,26,8,18,no('#5c8a90',.1),1)}
 for(let i=0;i<w*h/900;i++){const x=hs(i,3)*w-8,y=104+hs(i,4)*(h-90);EB(x,y,20+hs(i,5)*18,9+hs(i,6)*8,i%2?'#4c4670':'#5c5680');R(x+5,y+1,9,1,'#7c729a')}
 R(0,0,w,3,'#e4ecdc');R(0,2,w,1,'#8ab0b0')
},
vivo(w,t){
 // los tambores: ropa que da vueltas en el agua
 const tam=i=>memo('tam'+i,()=>draw(17,17,()=>{const a=i*PI/4;EB(0,0,17,17,'#2c3a68');for(let k=0;k<3;k++){const q=a+k*2*PI/3;L(8+cos(q)*8,8+sin(q)*8,8+cos(q)*5,8+sin(q)*5,'#7890a0')}for(let k=0;k<4;k++){const q=a+k*PI/2+.6,x=8+cos(q)*4,y=9+sin(q)*3.5;EB(x-3,y-2,7,5,[BL,AZ,'#c8786a','#c8b89a'][k]);R(x-2,y-1,4,1,[AZ,BL,'#e8a898','#ece0c8'][k])}
 for(let x=0;x<17;x++){const n=rd(sqrt(max(0,72-(x-8)**2))),y=11+(sin(x*.9+a)>0?1:0);if(8+n>y){R(x,y,1,8+n-y,'#a0d0e458');P(x,y,'#e8f6fc')}}L(4,6,7,3,'#ffffff70')})),a=fl(t*7);for(const [i,x] of [16,54,92].entries())g.drawImage(tam((a+i*3)%8),x,-26);
 // dos presos: uno carga la lavadora y otro alimenta la calandra; la sábana sale despacio
 const m=fl(t*2)%2;pon('car'+m,43,0,40,30,()=>{michi(0,0,{c:GA[4],d:-1,ri:1,br:[[-9,9-m*2],[-7,13-m*2]]});trapo(-15,-13-m*2,9,7,0)});
 pon('cal'+m,221,40,40,32,()=>{michi(0,0,{c:GA[1],br:[[6,12],[9,7+m]]})});
 g.drawImage(memo('sab'+fl(t*5)%4,()=>draw(46,20,()=>{const k=fl(t*5)%4;R(0,4,46,11,'#e4e2ec');for(let y=k;y<15;y+=4)if(y>4)R(0,y,46,1,'#9aa4c4');for(let x=4;x<46;x+=11)R(x,4,1,11,'#c4c4d4');R(0,15,46,2,'#c4c4d4');for(let i=0;i<3;i++){const u=(k+i)%4;EB(5+i*15-u,3-u,6+u,5,'#e8f0f880')}})),238,11);
 for(let i=0;i<3;i++){const k=(fl(t*3)+i)%4;pon('vlv'+k,240+i*20,-1,16,20,()=>EB(-2-k,-4-k*3,5+k*2,5+k,['#e4e8f490','#d4dcf070','#c0c8e450','#b0b8dc30'][k]))}
 // uniformes al aire
 const s=fl(t*2.2)%4,q=[-1,0,1,0][s];[[150,-112,296,-62,8,6],[262,-100,379,-58,8,5]].forEach(([a,b,c,d,z,n],k)=>g.drawImage(memo('so'+k+q,()=>draw(c-a+20,100,()=>{for(let i=0;i<n;i++){const u=(i+.6)/(n+.2),x=(c-a)*u-5,y=(d-b)*u+z*4*u*(1-u)+1;if((k*2+i)%4===3)for(const m of [0,7]){R(x+m,y,4,8,'#a87868');R(x+m-3+q,y+7,7,3,'#a87868');R(x+m,y+2,4,1,HU)}else uniforme(x,y,q*2*(i%2?1:-1),i%2)}})),a,b));
 // polizones del carro
 const h=[0,1,2,2,1][fl(t*1.6)%5];g.drawImage(memo('pol'+h,()=>draw(30,22,()=>{cara(8,16-h*5,GA[2]);cara(21,[11,16,6][h],GA[3],{d:-1})})),123,-41);
 // el guardia duerme sentado en los atados
 const r=fl(t*1.5)%2;pon('gua'+r,305,31,30,32,()=>perro(0,0,{d:-1,n:r}));zzz(299,4,fl(t*1.4));
 // burbujas
 for(let i=0;i<9;i++){const u=(t*.13+hs(i,61))%1,k=i%3;g.drawImage(memo('bu'+k,()=>draw(10,10,()=>{const n=4+k*2;EB(0,0,n,n,'#d8f0f8');EB(1,1,n-2,n-2,'#7aa0c0');R(1,1,1+(k>0),1+(k>1),'#ffffff')})),rd(20+hs(i,62)*200+(i>5?120:0)+4*sin(t*1.5+i*2)),rd(-10-u*110+(i>5?30:0)))}
},
piezas:[{x:316,f:()=>S(52,27,()=>{ // carro de lona: se rebota en la ropa
 PG([[1,4],[51,4],[47,21],[5,21]],'#f0a040');R(3,8,46,1,'#ffd080');for(const x of [13,26,38])R(x,6,1,15,'#b8642c');PG([[42,6],[50,6],[47,21],[41,21]],'#c87830');R(16,9,20,9,'#fff4d8');txt('26',26.5,11,'#c04a3a',1,.5);R(5,20,42,3,'#34487a');for(const x of [7,39]){EB(x,21,6,6,'#2b2440');P(x+2,23,'#c8d0e8')}
 for(let i=0;i<5;i++)R(2+i*10,1,9,4,['#f4f4fa','#5ac0c0','#ffd060','#f4f4fa','#e8705a'][i]);R(0,4,52,3,'#c04a3a');R(1,0,50,1,CREAM)}),pl:[[0,52,27,'b']]}],
obst:[
 {b:'wk',n:2,v:34,fps:5,hb:[17,10],x:86,f:i=>S(20,14,()=>{ // jabón que patina
 const y=4+i;EB(0,y,19,9,'#ff6fa0');EB(1,y,17,5,'#ffb0cc');R(4,y+2,10,1,'#ffffff');R(4,y+4,1,2,INK);R(8,y+4,1,2,INK);R(5,y+6,3,1,INK);EB(14,1-i+1,5,5,'#bff4ff');P(15,2,'#ffffff');EB(10,0,3,3,'#bff4ff');R(2,13,16,1,'#5ad8e8')})},
 {b:'hg',y:[7,7],hb:[15,12],x:250,f:()=>S(20,40,()=>{const c=j=>j%6<3?'#ff7a2a':'#fff4d8';EB(2,0,15,14,'#5ad8f0');EB(4,1,11,9,'#a8f4ff');R(5,3,3,3,'#ffffff');R(9,13,2,2,'#ffcf42');TL([[3,17],[10,13],[17,17]],'#ffcf42',1);for(let j=17;j<40;j++){if(j<23)R(0,j,20,1,c(j));else if(j<31)R(4,j,12,1,c(j));else{R(4,j,5,1,c(j));R(11,j,5,1,c(j))}}R(9,17,3,3,'#8a3a2a');R(14,23,2,17,'#c8502a60')})},
 {b:'pp',n:3,per:2.6,duty:.4,hbA:[12,15],hbI:[0,0],x:128,f:i=>S(18,18,()=>{ // caño que larga vapor
 g.translate(0,-2); if(i===2){EB(1,2,9,8,'#c8f4ff');EB(8,2,10,9,'#a0e4f4');EB(3,6,12,8,'#eafcff');EB(6,4,5,3,'#ffffff')}else if(i===1){EB(6,9,6,5,'#c8f4ff')}
 R(5,13,8,7,'#e8503a');R(5,13,2,7,'#ff9a7a');R(3,13,12,2,'#ffcf42');R(3,18,12,2,'#b02a3a')})}
]};
}
/* Alcatraz (3): el patio de recreo, el faro con su jardín y la biblioteca. */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),todas=(k,n,f)=>memo(k,()=>Array.from({length:n},(_,i)=>f(i))); // todas: hornea de una vez las n poses
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+1.7)*43758.5453;return q-fl(q)};
const N1='#1c2148',N2='#3a3f78',PI1='#6a6a90',VA='#6a9a90',CRE='#c8bc98',OX='#a8583c',LU='#ffd27a',NI='#aab4d8',RB='#d4d6ea',RN='#353a66';
const GATO=['#c98a58','#8e8cae','#cfc8d6','#4a4670','#d8b888'];
const halo=(x,y,r,c=LU)=>{for(const [k,a] of [[1,'12'],[.66,'1c'],[.36,'2c']])EB(x-r*k,y-r*k,r*2*k,r*2*k,c+a)};

/* ---------- michi preso (sin contorno): x = centro, y = pies ---------- */
// c pelo; d mirada; br manos [izq, der] desde el hombro; sit; es de espaldas; du ojos cerrados; pt puntas de pie (0/1); ti [color, fuerza] tiñe todo
const michi=(x,y,o={})=>{const d=o.d||1,ti=o.ti,q=c=>ti?mix(c,ti[0],ti[1]):c,c=q(o.c||GATO[0]),cl=lt(c,.35),co=dk(c,.25),b=q(RB),n=q(RN),h=o.sit?17:22,T=y-h-(o.pt!=null?2:0);
  TL([[x-d*3,T+17],[x-d*7,T+18],[x-d*9,T+14],[x-d*8,T+11]],co,2);
  if(o.sit){R(x-4,T+14,9,3,n);R(x-4,T+15,9,1,b);R(d>0?x+3:x-6,T+15,4,2,c)}
  else{const p=o.pt;for(const [i,a] of [[0,-3],[1,1]]){const u=p==null?0:(p===i?2:0),z=p==null?0:2;R(x+a+(p===i?d:0),T+17,3,4-u+z,i?n:b);R(x+a+(p===i?d:0),T+18,3,1,i?b:n);R(x+a+(p===i?d*2:0)+(d<0?-1:0),T+21-u+z,z?3:4,1,c)}}
  for(let j=0;j<7;j++)R(x-3-(j>3),T+11+j,7+(j>3)*2,1,j%2?n:b);
  const br=o.br||[[-5,6],[5,6]];for(const i of [0,1]){const a=x+(i?3:-3),m=br[i];L(a-(i?0:1),T+12,x+m[0],T+12+m[1],i?n:b,2);R(x+m[0]-1,T+11+m[1],3,3,c)}
  PG([[x-6,T+6],[x-6,T],[x-1,T+4]],c);PG([[x+6,T+6],[x+6,T],[x+1,T+4]],c);EB(x-6,T+3,13,9,c);P(x-5,T+3,'#d88a98');P(x+5,T+3,'#d88a98');
  if(!o.es){EB(x-3+d,T+8,7,4,cl);if(o.du){R(x-4+d,T+7,2,1,INK);R(x+3+d,T+7,2,1,INK)}else{R(x-3+d,T+6,1,2,INK);R(x+3+d,T+6,1,2,INK)}P(x+d,T+8,'#d8707a')}
  if(!o.sg){EB(x-4,T-1,9,6,b);R(x-4,T+1,9,1,n);R(x-3,T-1,7,1,n);R(x-5,T+3,11,1,n)}};
const gaviota=(x,y,o={})=>{const d=o.d||1,b='#c8cce0',F=(a,c,w,h,k)=>R(d>0?x+a:x-a-w+1,y+c,w,h,k);EB(x-7,y-8,14,8,b);EB(x-(d>0?9:2),y-8,11,5,'#7e86b0');F(-9,-6,4,2,N2);if(o.du){EB(x-4+d,y-11,7,6,b);F(-1,-8,3,1,INK);F(-3,-7,4,1,'#c8985a')}else{EB(x+d*4-3,y-11,7,7,b);F(5,-9,1,1,INK);F(8,-8,3,2,'#d8a04a')}if(o.go){F(1,-12,6,1,RB);F(1,-11,6,1,RN);F(2,-13,4,1,RB)}};
// roca: capas de bloques irregulares con filo claro
const roca=(x0,w,y0,h,c)=>{R(x0,y0,w,h,dk(c,.35));for(let j=0,y=y0;y<y0+h;j++){const a=9+fl(hs(j,3)*7);for(let x=x0-fl(hs(j,4)*24),i=0;x<x0+w;i++){const b=14+fl(hs(i,j+9)*24),l=max(x,x0),r=min(x+b-1,x0+w);if(r>l){const k=mix(c,i%3?'#4a4878':'#8a80a0',hs(i*3,j)*.35);R(l,y,r-l,a-1,k);R(l,y,r-l-2,1,lt(k,.18));R(l+2,y+a-3,max(0,r-l-5),1,dk(k,.16));if(hs(i,j+50)>.6)R(l+4,y+3,5,1,dk(k,.2));if(hs(i,j+70)>.8)L(l+8,y+2,l+5,y+a-2,dk(k,.28))}x+=b}y+=a}};
const mata=(x,y,w,h,c,f)=>{for(let i=0;i<w/5;i++)EB(x+i*5-2,y-h*(.6+hs(i,x)*.4),9,h,dk(c,.25));for(let i=0;i<w/5;i++)EB(x+i*5,y-h*(.55+hs(i,x)*.4),5,h*.5,c);if(f)for(let i=0;i<w/3.5;i++){const a=x+hs(i,x+7)*w,b=y-h*(.3+hs(i,x+8)*.65);R(a-1,b,3,1,f);R(a,b-1,1,3,f);P(a,b,'#ffe9b0')}R(x,y-1,w,1,dk(c,.35))};

/* ================= EL PATIO: gradas de cemento, la torre del reflector con su guardia dormido y las estatuas de mentira ================= */
const CE='#64648c',TX=240,TY=-82,FOCO=[218,-96];
const POSE=[[[[-8,-2],[8,-10]],0],[[[-4,5],[3,-1]],1],[[[-5,5],[6,-15]],0],[[[-5,-13],[6,-13]],0],[[[-10,0],[10,0]],0]]; // discóbolo, pensador, libertad, bailarina, equilibrista
const FILA=i=>20+i*25;
SF.esc.patio={w:404,perfil:[[116,36,64,4],[296,-48,80,4]],
fondo(w){
  // muro
  const muro=(x,n,T,B)=>{R(x,T,n,B-T,CE);for(let y=T+9;y<B;y+=11){R(x,y,n,1,dk(CE,.12));R(x,y+1,n,1,lt(CE,.05))}for(let i=0;i<n/6;i++){const a=x+hs(i,x)*(n-6),b=T+5+hs(i,2)*(B-T-12);R(a,b,3+hs(i,3)*9,1,i%2?dk(CE,.14):lt(CE,.1))}for(let i=0;i<n/16;i++)R(x+hs(i,8)*n,T+4,2,5+hs(i,9)*18,dk(CE,.1));R(x-1,T-3,n+2,4,lt(CE,.22));R(x-1,T+1,n+2,2,dk(CE,.25))};
  muro(1,295,-84,0);muro(296,107,-68,14);for(const x of [0,54,108,162,216,270,324,397]){const T=x>290?-68:-84;R(x,T+1,7,90,lt(CE,.08));R(x+6,T+3,2,88,dk(CE,.18))}
  // alambrado tejido, con un barrilete enganchado
  for(const [a,b,T] of [[0,208,-87],[274,296,-87],[296,404,-71]]){for(let x=a;x<b;x++)for(let y=0;y<20;y++)if((x+y)%6===0||(x-y+600)%6===0)P(x,T-1-y,'#7e86b478');for(let x=a+2;x<b;x+=26){R(x,T-23,2,23,'#8088b0');R(x-1,T-24,4,2,NI)}R(a,T-21,b-a,1,NI)}
  PG([[104,-117],[112,-108],[104,-96],[97,-108]],'#a87080');PG([[104,-117],[112,-108],[104,-108]],'#c8a070');TL([[104,-96],[107,-92],[103,-88],[106,-83]],NI,1);R(105,-91,3,2,'#c8a070');
  // tribuna: cuatro gradas
  for(let k=3;k>=0;k--){const T=-(k+1)*12,c=mix('#7a7a9c',N2,.06+k*.05);R(0,T,200,14,c);R(0,T,200,3,lt(c,.28));R(0,T+3,200,1,dk(c,.3));for(let x=6+k*17;x<196;x+=43)R(x,T+4,1,8,dk(c,.2));for(let i=0;i<12;i++)R(2+hs(i,k+20)*188,T+5+hs(i,k+30)*6,3+hs(i,k)*5,1,i%2?dk(c,.12):lt(c,.1))}
  // carteles y tizas
  R(44,-80,54,13,'#3e4a78');R(44,-80,54,1,NI);R(46,-78,50,9,'#c8c4b8');txt('NO RUNNING',71,-76,'#8a3c48',1,.5);
  for(let i=0;i<6;i++){R(160+i*4,-74,1,7,NI);if(i%5===4)L(157,-68,178,-73,NI)}txt('TODAY?',159,-63,'#8a90b8');
  // cosas sobre las gradas: ajedrez a medio jugar, el que espera la pelota con su guante y una gaviota
  g.save();g.translate(7,0);R(12,-15,20,3,'#8a6a58');for(let i=0;i<10;i++)R(12+i*2,-15,1,1,CRE);for(const [x,h,c] of [[14,4,CRE],[18,3,CRE],[24,5,'#4a4068'],[28,3,'#4a4068']]){R(x,-15-h,2,h,c);P(x,-16-h,c)}
  michi(4,-12,{sit:1,c:GATO[2],br:[[-4,4],[6,1]]});g.restore();
  michi(99,-12,{sit:1,c:GATO[3],br:[[-4,5],[6,-1]]});EB(103,-22,7,7,'#a8684a');EB(104,-21,4,4,'#7a4a3c');gaviota(118,-24,{d:-1});
  // torre
  const ML1='#a87c64',V='#7a6478',VO='#54466a',VL='#a8909a';for(const s of [-1,1]){L(TX+s*24,-37,TX+s*18,TY+2,V,4);L(TX+s*24,-37,TX+s*18,TY+2,VL);R(TX+s*24-3,-39,10,3,PI1)}
  L(TX-20,-40,TX+18,-62,VO,2);L(TX+22,-40,TX-18,-62,VO,2);R(TX-22,-62,46,3,V);R(TX-22,-62,46,1,VL);for(let y=-78;y<-38;y+=5)R(TX-4,y,11,1,VL);R(TX-5,-80,1,43,VL);R(TX+7,-80,1,43,VL);
  R(TX-31,TY,66,5,V);R(TX-31,TY,66,1,'#d0b0a8');R(TX-31,TY+4,66,1,VO);R(TX-27,TY-40,3,40,V);R(TX+29,TY-40,3,40,V);R(TX-24,TY-37,53,37,N1+'90');
  PG([[TX-35,TY-39],[TX+2,TY-52],[TX+39,TY-39]],OX);PG([[TX-35,TY-39],[TX+2,TY-52],[TX+4,TY-52],[TX-22,TY-39]],lt(OX,.2));R(TX-35,TY-40,74,3,dk(OX,.3));R(TX+1,TY-55,2,4,VL);R(TX+20,TY-37,1,6,VL);EB(TX+17,TY-32,7,5,LU);halo(TX+20,TY-29,16);
  // adentro: ventanas a la bahía, estante con termo, largavistas y el teléfono de pared
  for(const x of [TX-22,TX-5]){R(x,TY-33,15,15,'#5a5480');R(x+1,TY-32,13,13,'#3a4488');R(x+1,TY-24,13,5,'#5a66a8');R(x+7,TY-32,1,13,'#5a5480');P(x+3,TY-29,NI);P(x+10,TY-27,LU)}R(TX+15,TY-20,13,2,VL);R(TX+17,TY-25,3,5,OX);R(TX+17,TY-26,3,1,NI);R(TX+22,TY-23,2,3,'#2c2f58');R(TX+25,TY-23,2,3,'#2c2f58');R(TX+22,TY-24,5,1,'#2c2f58');
  R(TX+5,TY-6,12,2,ML1);R(TX+6,TY-4,2,4,V);R(TX+14,TY-4,2,4,V);R(TX+16,TY-16,2,16,V);
  // aro, tablero de tizas y puerta a la escalera del mar
  R(330,-62,34,25,'#b8b4c4');R(330,-62,34,2,'#e0dce4');R(330,-39,34,2,'#8a86a4');R(340,-54,14,1,OX);R(340,-54,1,11,OX);R(353,-54,1,11,OX);R(340,-44,14,1,OX);
  txt('CATS',302,-60,NI);txt('9',324,-60,LU);txt('DOGS',302,-51,NI);txt('2',324,-51,LU);R(301,-54,27,1,'#8a90b8');
  g.save();g.translate(-108,-48);R(382,-18,20,30,'#38305a');R(384,-16,16,28,'#e8b868');R(384,-16,5,28,'#ffd890');PG([[393,-16],[400,-18],[400,12],[393,12]],VA);R(395,1,2,2,LU);R(380,-20,24,3,lt(CE,.3));halo(390,0,24);R(385,6,6,6,'#7a6a88');EB(384,3,4,4,'#7a6a88');EB(389,3,4,4,'#7a6a88');P(387,8,INK);P(389,8,INK);txt('EXIT',392,-28,LU,1,.5);g.restore();
},
piso(w,h){
  roca(0,w,24,h-24,'#5c5884');R(0,3,w,21,'#74749a');R(0,0,w,3,'#e4e0ee');R(0,2,w,1,'#b0aeca');for(let x=0;x<w;x+=8){const e=(x>=112&&x<184)||(x>=296&&x<376);if(e){R(x,3,1,17,'#4e4e78');R(x+1,3,7,2,'#9090b2')}}
  for(let x=20;x<w;x+=46)R(x,4,1,18,'#5c5c86');R(0,22,w,2,'#48487a');R(6,8,104,2,CRE);R(186,8,104,2,CRE);R(58,8,1,8,CRE);for(let i=0;i<60;i++)R(hs(i,40)*w,11+hs(i,41)*9,2+hs(i,42)*4,1,i%2?'#66668e':'#8484a6');
  // bajo tierra: un túnel de cucharas y un hueso
  EB(192,28,92,20,'#2c2852');EB(196,30,84,16,'#1f1d44');for(const x of [214,240,262]){R(x,30,2,15,'#8a6a58');R(x-3,30,8,2,'#a88468')}halo(228,37,10);R(227,37,2,5,CRE);P(227,35,LU);P(228,36,LU);R(272,40,5,1,NI);EB(276,39,4,3,NI);EB(204,38,9,7,'#8e8cae');PG([[205,39],[205,35],[208,38]],'#8e8cae');P(210,40,INK);L(212,42,217,38,NI);
  R(36,37,9,2,CRE);for(const [a,b] of [[34,35],[34,38],[44,35],[44,38]])EB(a,b,3,3,CRE);
  for(let i=0;i<9;i++){const x=20+hs(i,60)*(w-50),y=62+hs(i,61)*(h-70);EB(x,y,9,6,'#4a4674');EB(x+2,y+1,6,4,'#6c6890')}
},
vivo(w,t){
  const NP=16,ph=t*.75,k=rd((NP-1)*(.5-.5*cos(ph))),bx=i=>6+i*12.5; // dónde cae la luz
  const lit=i=>abs(bx(k)-FILA(i))<17;
  POSE.forEach((p,i)=>{const cv=todas('es'+i,3,n=>draw(44,46,()=>michi(22,44,n<2?{c:GATO[i],d:1,pt:n,br:[[-3,1],[7,1]]}:{c:GATO[i],d:1,br:p[0],sit:p[1],du:1,ti:['#fff0c8',.62]})));const l=lit(i),x=FILA(i);if(l){R(x-7,-39,15,3,'#f4e6c0')}g.drawImage(cv[l?2:fl(t*3+i*.5)%2],x-22+(l?0:rd(sin(t*1.1+i))),(l?-83:-80))});
  // haz
  const hz=todas('haz',NP,i=>draw(236,90,()=>{const x=bx(i)+14,ox=FOCO[0]+14,oy=4;PG([[ox-3,oy-6],[ox+4,oy+4],[x+24,66],[x-24,60]],'#ffe9a840');PG([[ox-2,oy-3],[ox+2,oy+2],[x+14,65],[x-14,62]],'#fff0c03c');EB(x-26,56,52,13,'#ffe9a860');EB(x-18,58,36,9,'#fff4d070')}));g.drawImage(hz[k],14,0,222,90,0,-100,222,90); // la luz no pasa a la escena vecina
  // el reflector en su horquilla, el guardia que duerme en la silla y la baranda por delante
  const pr=todas('guar',2,n=>draw(74,48,()=>{R(12,38,4,10,'#5a5878');R(7,45,14,3,'#5a5878');R(6,38,16,2,'#7e7c9c');for(const x of [6,20])R(x,33,2,6,'#7e7c9c');EB(9,26,17,16,'#4a4870');EB(7,26,14,16,'#8a88a8');EB(5,27,10,14,'#fff0b8');EB(6,29,6,10,'#ffffff');for(const x of [18,21])R(x,29,1,9,'#2c2f58');
    perro(45,48,{d:-1,n});R(3,37,1,11,'#a8909a');for(let x=25;x<68;x+=7)R(x,37,1,11,'#a8909a');R(3,36,65,1,'#d0b0a8')}));g.drawImage(pr[fl(t*.9)%2],206,-130);
  const z=t*.7%1;for(let i=0;i<3;i++){const u=(z+i/3)%1;txt('Z',240-u*24,-106-u*9,i?NI:CREAM,u>.55?2:1)}
  // el que quiso encestar y quedó en la red
  const rd3=todas('red',3,n=>draw(34,40,()=>{const s=n-1;const c=GATO[0];PG([[11,9],[11,3],[16,6]],c);PG([[23,9],[23,3],[18,6]],c);EB(11,5,13,9,c);EB(14,9,7,4,lt(c,.35));R(14,8,1,2,INK);R(20,8,1,2,INK);P(17,10,'#d8707a');R(9,13,17,2,'#d87048');R(9,13,17,1,'#f0a070');for(let y=15;y<22;y++){const a=fl((y-15)/3),q=rd(s*(y-15)/6);R(11+a+q,y,13-a*2,1,y%3?RB:RN);P(10+a+q,y,'#e8e4f0');P(24-a+q,y,'#e8e4f0');P(10+a+q+(y*2)%(14-a*2),y,'#ffffff')}R(14+s,22,3,4,c);R(18+s,22,3,3,c);R(13+s,25,4,1,lt(c,.4));R(18+s,24,4,1,lt(c,.4));TL([[21+s,19],[25+s,22],[24+s*2,26]],dk(c,.2),2)}));g.drawImage(rd3[1+rd(sin(t*2))],331,-56);
  g.drawImage(todas('gv',2,n=>draw(26,20,()=>gaviota(12,19+0,{du:n,d:-1})))[fl(t*.6)%2],296,-94+2);
},
piezas:[
  {x:36,f:()=>S(58,31,()=>{for(const s of [6,46]){R(s,5,6,26,'#c8643a');R(s,5,2,26,'#f09a5a')}L(12,28,46,9,'#a84a30',3);L(12,9,46,28,'#a84a30',3);R(0,0,58,6,'#e88a4a');R(0,0,58,2,CREAM);R(0,5,58,1,'#a84a30');for(let i=0;i<5;i++){R(4+i*11,3,6,2,'#fff4d8');P(6+i*11,3,INK);P(8+i*11,4,INK)}}),pl:[[0,58,31]],abajo:1},
  {x:206,f:()=>S(52,28,()=>{PG([[6,6],[46,6],[52,28],[0,28]],'#e0a050');for(const y of [13,20]){R(0,y,52,1,'#8a5030')}PG([[6,6],[10,6],[5,28],[0,28]],'#ffc878');R(16,15,7,3,'#8a5030');R(30,15,7,3,'#8a5030');R(18,22,17,3,'#8a5030');EB(2,0,48,9,'#d8453a');R(4,0,44,2,CREAM);R(4,5,44,1,'#a02c3a')}),pl:[[2,50,28,'b']]}
],
obst:[
  {b:'pp',n:3,per:2.6,duty:.4,hbA:[24,10],hbI:[0,0],x:22,f:i=>i?S(34,12,()=>{if(i===1){EB(0,2,34,10,'#8a6a5a70');EB(4,4,26,6,'#c89a5a60')}else{EB(0,0,34,12,'#b8660a');EB(1,1,32,10,'#ffb02a');EB(4,2,26,8,'#ffe05a');EB(8,3,18,5,'#fffbe0')}},i===1?{ol:null}:{ol:'#7a3a08'}):draw(36,14,()=>{})},
  {b:'rl',n:8,fps:12,v:34,x:120,f:i=>memo('bas',()=>giro(7,(u,v)=>abs(v)<.6||abs(u)<.6||abs(hypot(u-9,v)-6)<.6||abs(hypot(u+9,v)-6)<.6?'#6a2a1a':u>0&&v>0?'#ffb04a':'#ff8020'))[i]},
  {b:'hp',n:2,v:24,bh:15,per:.85,fps:5,x:285,f:i=>S(17,16,()=>{const y=i;EB(1,4+y,14,11-y,'#d8402a');for(let k=0;k<4;k++)R(1+k*3,1+y+(k===0||k===3),2,7,'#f0603a');EB(11,6+y,6,6,'#f0603a');EB(3,7+y,8,6,'#a82a28');EB(3,6+y,7,7,'#ffffff');P(5,8+y,'#e8455a');P(7,10+y,'#e8455a');R(4,14,3,2,'#ffcf42');R(10,14,3,2,'#ffcf42')})}
]};

/* ================= EL FARO: escalera de roca, jardín de los presos, la campana de niebla y la luz que gira ================= */
const FX=334,FL=-52,hex2=k=>(256+rd(k)).toString(16).slice(1);
const VE='#5c8a78',VE2='#4a7270';
SF.esc.faro={w:400,perfil:[[150,-60,110,5]],
fondo(w){
  // casa del guardián, en ruinas: fachada sin techo, por las ventanas pasa el cielo
  const c='#8a80a0',hu=(x,y,n,h,arco=1)=>{R(x-3,y-3,n+6,h+5,lt(c,.22));g.clearRect(x,y,n,h);if(arco){R(x,y,n,2,lt(c,.22));g.clearRect(x+2,y,n-4,2)}R(x,y+2,2,h-2,dk(c,.4));R(x-4,y+h,n+8,3,lt(c,.35))};
  g.save();g.translate(24,0);R(-24,-70,106,70,c);for(let i=0;i<46;i++){const x=-22+hs(i,1)*98,y=-68+hs(i,2)*64;R(x,y,4+hs(i,3)*9,1,i%2?dk(c,.14):lt(c,.12))}for(const [x,y] of [[4,-34],[42,-60],[66,-26],[-18,-48]]){R(x,y,11,7,'#9a6a68');for(let j=0;j<3;j++)R(x,y+2+j*2,11,1,'#7a5264');R(x+4,y,1,7,'#7a5264')}
  for(let x=-24;x<82;x++){const k=fl((x+24)/7),z=x<4?hs(k,5)*7:x<40?10+hs(k,6)*12-abs(x-20)*.5:hs(k,7)*9+max(0,x-62)*1.1;g.clearRect(x,-72,1,rd(z)+2);P(x,-70+rd(z),lt(c,.4))}
  R(-24,-38,106,3,lt(c,.18));R(-24,-35,106,1,dk(c,.25));R(78,-50,4,50,dk(c,.2));
  hu(-16,-58,14,17);hu(10,-52,18,13,0);hu(46,-56,14,16);hu(-16,-28,14,19);hu(46,-28,14,19);
  R(12,-31,20,31,lt(c,.3));g.clearRect(15,-28,14,28);R(15,-3,14,3,'#6a6484');EB(15,-11,13,11,'#6a6484');mata(14,-6,14,8,VE,'#c87a90');
  // chimenea con el nido
  R(62,-84,15,34,'#92707c');for(let y=-82;y<-52;y+=4){R(62,y,15,1,'#74566c');for(let q=(y/4%2?2:6);q<15;q+=7)R(62+q,y,1,4,'#74566c')}R(60,-86,19,3,lt(c,.35));
  mata(-24,0,26,10,VE);mata(52,0,34,9,VE2,'#c890a8');mata(-10,-38,16,6,VE);for(const x of [-8,28,60])for(let i=0;i<9;i++)EB(x+sin(i*1.7+x)*3,-68+i*6+(x>50?14:x>20?12:0),5,5,i%2?VE:VE2);g.restore();
  // la torre de agua
  const v='#7e7490',vl='#a89ab0';for(const [a,b] of [[172,178],[190,192],[208,206]]){L(a,0,b,-46,v,3);L(a,0,b,-46,vl)}L(173,-4,206,-24,'#5a5478');L(208,-4,178,-24,'#5a5478');L(176,-26,206,-44,'#5a5478');L(207,-26,179,-44,'#5a5478');R(174,-25,34,2,v);
  R(166,-47,52,3,v);R(166,-47,52,1,vl);R(170,-76,44,29,'#8c7488');R(170,-76,8,29,'#a88c98');R(206,-76,8,29,'#6a5878');for(let x=180;x<206;x+=8)R(x,-76,1,29,'#7a647c');for(const y of [-72,-51])R(170,y,44,1,'#5c4c6c');PG([[166,-76],[192,-88],[218,-76]],OX);PG([[166,-76],[192,-88],[194,-88],[178,-76]],lt(OX,.22));R(191,-91,2,3,vl);R(174,-68,37,11,'#c8c0c4');txt('ALCATRAZ',193,-65,'#5a4068',1,.5);for(let y=-46;y<0;y+=4)R(212,y,5,1,vl);R(212,-46,1,46,v);R(216,-46,1,46,v);
  // terrazas del jardín
  const te=(x,n,T,B)=>{R(x,T,n,B-T,'#6e6890');for(let y=T,j=0;y<B;y+=6,j++)for(let q=-(j%2)*6,i=0;q<n;q+=12,i++){const a=max(x,x+q),r=min(x+n,x+q+11);if(r>a){const k=mix('#7a7498','#5a5684',hs(i+x,j)*.7);R(a,y,r-a,5,k);R(a,y,r-a,1,lt(k,.2))}}R(x-1,T-2,n+2,3,'#aaa2bc')};
  te(138,66,-10,30);te(196,50,10,46);te(238,46,30,60);
  mata(140,-12,24,11,VE,'#d87888');mata(182,-12,16,9,VE2,'#d8b060');mata(200,8,18,10,VE2,'#d890b8');mata(228,8,14,12,VE,'#d8785a');mata(242,28,16,9,VE,'#d8c070');mata(264,28,18,11,VE2,'#b890d0');
  for(let i=0;i<7;i++)EB(152+i*2+(i%2)*3,-9+i*3,5,4,i%2?VE:VE2);for(let i=0;i<5;i++)EB(206-i*1.5,11+i*4,5,4,i%2?VE:VE2);
  for(const a of [-9,-6,-3,0,3,6,9])PG([[171+a*.3-1,-12],[171+a*.3+2,-12],[171+a*1.3,-26+abs(a)]],a%2?'#6a9a98':'#83b0a4'); // agave
  // cartel de la isla
  g.save();g.translate(3,0);R(124,-46,2,46,'#7a6070');R(152,-46,2,34,'#7a6070');R(114,-60,50,21,'#5a4a78');R(115,-59,48,19,CRE);txt('WELCOME',139,-57,'#5a4068',1,.5);txt('TO THE ROCK',139.5,-49,'#8a3c48',1,.5);g.restore();
  // el faro
  const f='#b0a8bc',fs='#7c7498',fl2='#dcd2d4';R(300,30,72,30,'#8a82a0');R(300,30,72,1,fl2);R(297,27,78,4,OX);R(297,27,78,1,lt(OX,.3));for(const x of [305,357]){R(x,38,9,11,'#4a4470');R(x+1,39,7,9,LU);R(x+4,39,1,9,'#4a4470');R(x-1,49,11,1,fl2)}
  PG([[FX-17,60],[FX-12,-36],[FX+12,-36],[FX+17,60]],f);PG([[FX-17,60],[FX-12,-36],[FX-6,-36],[FX-8,60]],fl2);PG([[FX+7,60],[FX+5,-36],[FX+12,-36],[FX+17,60]],fs);for(let y=-24;y<56;y+=12)R(FX-13-(y+36)*.05,y,26+(y+36)*.1,1,'#978fae');
  for(const y of [-22,2]){R(FX-3,y,7,10,'#5a5480');R(FX-2,y+1,5,8,LU);R(FX,y+1,1,8,'#5a5480');R(FX-4,y+10,9,1,fl2)}
  R(FX-6,33,13,27,'#4a4470');R(FX-5,34,11,26,VA);R(FX-5,46,11,1,dk(VA,.3));P(FX+3,48,LU);R(FX-8,31,17,2,fl2);
  PG([[FX-12,-36],[FX-17,-42],[FX+18,-42],[FX+13,-36]],fs);R(FX-19,-43,39,2,fl2);for(let x=FX-19;x<FX+20;x+=4)R(x,-50,1,8,'#6a6290');R(FX-19,-50,39,1,fl2);
  R(FX-9,-60,19,18,'#ffe9a8');R(FX-4,-59,9,16,'#ffffff');for(const x of [-9,-4,4,9])R(FX+x,-61,1,19,'#4a4470');R(FX-9,-52,19,1,'#4a4470');PG([[FX-13,-60],[FX-5,-69],[FX+6,-69],[FX+14,-60]],OX);PG([[FX-13,-60],[FX-5,-69],[FX-2,-69],[FX-6,-60]],lt(OX,.25));EB(FX-2,-73,5,5,OX);R(FX,-79,1,7,fl2);halo(FX,FL,30,'#ffe9a8');
  // la campana de niebla en su casilla, con el banco del guardia debajo
  {const m='#8a7488',mo='#5c4c6c',ml='#b8a0ac';for(const x of [263,293]){R(x,6,4,54,m);R(x,6,1,54,ml);R(x+3,6,1,54,mo);R(x-2,57,8,3,'#6a6484')}L(266,24,274,13,mo,2);L(293,24,286,13,mo,2);PG([[256,2],[280,-16],[304,2]],OX);PG([[256,2],[280,-16],[282,-16],[268,2]],lt(OX,.2));R(256,2,49,2,dk(OX,.3));R(279,-20,2,5,ml);R(260,4,40,9,CRE);R(260,12,40,1,'#8a7a78');txt('FOG BELL',280,6,'#5a4068',1,.5);
  const b='#b88a4c';R(279,13,3,3,mo);PG([[276,16],[285,16],[287,26],[290,30],[271,30],[274,26]],b);PG([[276,16],[279,16],[277,26],[274,30],[271,30],[274,26]],lt(b,.35));PG([[283,16],[285,16],[287,26],[290,30],[285,30]],dk(b,.25));R(271,29,20,1,'#e8c888');R(279,30,3,3,mo);R(288,13,1,34,CRE);R(287,46,3,3,'#c8705a');
  R(270,51,22,2,'#a87c64');R(270,51,22,1,'#d0a88c');for(const x of [272,288])R(x,53,2,7,'#7a5c58');R(270,42,22,2,'#a87c64');for(const x of [272,288])R(x,44,2,7,'#7a5c58')}
  mata(298,60,8,7,VE,'#d87888');mata(358,60,28,9,VE2,'#d8b060');
},
piso(w,h){
  roca(0,w,3,h-3,'#625c86');R(0,0,w,3,'#dcd6e4');R(0,2,w,1,'#a09abc');for(let x=150;x<260;x+=9.17){R(x,3,1,10,'#3e3a68');R(x+1,3,8,3,'#9c94b4')}
  for(let i=0;i<34;i++){const x=hs(i,20)*w;if(x>146&&x<262)continue;mata(x,6+hs(i,21)*3,6+hs(i,22)*8,5,i%2?VE:VE2)}
  // bajo la roca: un pescadito fósil, mejillones y raíces
  const e='#c4bcc8';R(38,33,10,1,e);for(let i=0;i<4;i++)R(39+i*2,31+(i>2),1,5-(i>2)*2,e);PG([[47,33],[51,30],[51,36]],e);EB(33,31,6,5,e);P(35,32,'#4a4470');
  for(let i=0;i<26;i++){const x=270+hs(i,30)*100,y=20+hs(i,31)*22;EB(x,y,5,3,'#3a3868');R(x+1,y,2,1,'#8a90c0')}for(const x of [100,186,222])TL([[x,10],[x-3,20],[x+2,28],[x-2,38]],'#4e6a70',1);
  for(let i=0;i<8;i++){const x=20+hs(i,60)*(w-50),y=62+hs(i,61)*(h-70);EB(x,y,12,7,'#4a4674');EB(x+2,y+1,8,4,'#7a749a')}
},
vivo(w,t){
  // la luz: 16 poses de una vuelta, apuntando algo hacia arriba para no cruzar la escena vecina; se alarga hacia un costado, viene de frente y pasa al otro
  const n=16,k=fl(t*5)%n,hz=todas('fz',n,i=>draw(480,150,()=>{const a=i/n*2*PI;for(const [s,al,al2] of [[1,64,72],[-1,32,34]]){const u=cos(a)*s,z=sin(a)*s,l=u*(u<0?240:140),q=8+20*abs(u)+max(0,z)*10,ox=FX,oy=100,e=62*abs(u);if(abs(u)>.12)for(let d=0;d<abs(l);d+=2){const f=d/abs(l),y=oy-e*f,h=3+q*f,a=k=>hex2(k*(1-fl(f*8)/8)),x=ox+(u<0?-d-2:d);R(x,y-h,2,h*2,'#ffe9a8'+a(al));R(x,y-h*.45,2,h*.9,'#fff4d0'+a(al2))}if(s>0&&z>.5){const r=rd(12+z*14);EB(ox-r,oy-r,r*2,r*2,'#fff4d040');EB(ox-r/2,oy-r/2,r,r,'#ffffff90');R(ox-r*1.6,oy,r*3.2,1,'#fffbe8');R(ox,oy-r*1.4,1,r*2.8,'#fffbe8')}}}));g.drawImage(hz[k],0,FL-100);
  // jardinero: riega y las flores se estiran
  const m=fl(t*2)%2;g.drawImage(todas('jar',2,i=>draw(50,38,()=>{michi(18,36,{c:GATO[0],br:[[-2,4],[9,i]]});R(24,12+i,9,8,VA);R(24,12+i,2,8,lt(VA,.3));L(32,17+i,38,12+i,VA,2);R(37,10+i,4,3,lt(VA,.2));for(let q=0;q<6;q++)R(38+q%3*3+q/2,16+i+q*3+i,1,2,NI);PG([[12,16],[25,16],[23,13],[15,13]],'#c8a868')})) [m],204,-28);
  // gaviotas del nido
  g.drawImage(todas('nid',2,i=>draw(40,26,()=>{gaviota(20,21-i*0,{d:-1,go:1});EB(7,17,26,8,'#7a5c58');for(let q=0;q<9;q++)L(7+q*3,20+q%3,12+q*2,18+q%4,q%2?'#a8886a':'#5c4458');for(const x of [10,26]){EB(x,13-(x>20?i:1-i)*2,6,7,'#b0a8b8');R(x-2,15-(x>20?i:1-i)*2,2,2,'#d8a04a');P(x+1,15-(x>20?i:1-i)*2,INK)}}))[fl(t*3)%2],74,-109);
  // vigía en la ventana, con un catalejo de rollo de papel
  g.drawImage(todas('vig',2,i=>draw(30,22,()=>{michi(9,31,{c:GATO[2],br:[[-3,4],[7,-3]]});g.clearRect(0,21,30,3);R(13,11-i,10,3,CRE);R(21,10-i,3,5,OX)})) [fl(t*.8)%2],68,-61);
  // el guardia se durmió en el banco, leyendo el diario
  g.drawImage(todas('dia',2,i=>draw(30,28,()=>{perro(15,28,{d:-1,n:i});PG([[2,18+i],[8,16+i],[14,18+i],[14,25+i],[8,23+i],[2,25+i]],'#e4e0e0');R(8,16+i,1,7,'#a8a4b8');for(let q=0;q<2;q++){R(3,19+q*2+i,4,1,'#a8a4b8');R(10,19+q*2+i,3,1,'#a8a4b8')}}))[fl(t*.9)%2],266,32);
  const z=t*.6%1;for(let i=0;i<3;i++){const u=(z+i/3)%1;txt('Z',262-u*8+sin(u*8)*2,34-u*22,CREAM,u>.6?2:1)}
},
// invernadero de los presos
piezas:[{x:86,f:()=>S(58,50,()=>{R(2,24,54,26,'#2f7a80');R(4,26,50,13,'#9ae0d8');PG([[8,39],[18,26],[24,26],[14,39]],'#d0fff4');for(const x of [16,29,42])R(x,24,2,26,'#fff4d8');R(2,39,54,11,'#e8783a');R(2,39,54,2,'#ffb070');R(2,45,54,1,'#a84a30');for(let i=0;i<4;i++){const x=7+i*13;R(x,35,5,4,'#c8502e');EB(x-1,29,7,6,'#3fa060');R(x+1,28,3,3,['#ff5a7a','#ffd23a','#ff8fc8','#ffd23a'][i])}
  R(0,20,58,5,'#e8c078');R(0,20,58,2,CREAM);R(0,24,58,1,'#a8703a');R(4,3,20,17,'#ffb84a');R(4,3,4,17,'#ffdf8a');for(const y of [9,15])R(4,y,20,1,'#a8602a');R(10,11,8,3,'#5a3428');R(1,0,26,4,'#e88a4a');R(1,0,26,2,CREAM)}),pl:[[0,58,30],[1,27,50]]}],
obst:[
  {b:'wk',n:2,fps:6,v:26,x:300,f:i=>S(20,16,()=>{EB(5,4,13,9,'#ffffff');EB(8,4,12,6,'#7a9af0');R(17,5,3,2,'#2b2c58');EB(1,1,8,8,'#ffffff');P(3,4,INK);R(-0,5,3,2,'#ff9a1a');P(1,6,'#ff4a3a');R(2,0,6,1,'#ff4a4a');R(3,1,5,1,'#ffffff');R(i?7:9,13,1,3,'#ff9a1a');R(i?13:11,13,1,3,'#ff9a1a');P(i?6:8,15,'#ff9a1a');P(i?12:10,15,'#ff9a1a')})},
  {b:'st',x:40,f:()=>S(14,17,()=>{R(6,6,2,5,'#2f9a50');EB(1,6,6,4,'#4fc068');EB(8,7,6,4,'#4fc068');EB(3,0,8,8,'#ff4a5a');R(5,2,4,4,'#ffd23a');R(1,9,12,3,'#ff9a4a');PG([[2,12],[12,12],[11,17],[3,17]],'#e8602a');R(3,12,2,5,'#ffa860')})},
  {b:'fl',n:2,fps:6,v:52,y:[7,9],amp:1,x:352,f:i=>S(26,13,()=>{EB(8,4,14,7,'#fff0d8');PG([[21,5],[26,3],[25,9],[20,9]],'#e8b878');EB(4,2,7,7,'#fff0d8');P(6,4,INK);PG([[7,5],[-1,6],[1,9],[8,10]],'#ff9a1a');R(0,6,7,1,'#ffd23a');if(i)PG([[11,6],[20,6],[23,13],[16,12]],'#38b8c0');else PG([[11,6],[20,6],[22,0],[15,0]],'#5ad8d8')})}
]};

/* ================= LA BIBLIOTECA: estantes hasta el techo, el ventanal de la luna, un búho que pide silencio y la puerta secreta ================= */
const MA='#6a4a58',MO='#47324e',ML='#94705f',LIB=['#8a4a50','#a8784a','#5a7a80','#6a5a88','#8a8a6a','#a89a80','#4a6a78','#9a6050'];
const vela=(x,y,h=6)=>{halo(x+1,y-h-2,22);R(x-2,y-1,7,1,'#c8985a');R(x,y-h,3,h,'#e8dcc0');R(x+2,y-h+1,1,h-1,'#b8a490')};
const estante=(x,T,w,B,s=1)=>{R(x,T,w,B-T,MO);R(x+2,T+3,w-4,B-T-3,'#33264a');const n=rd((B-T-4)/16),p=(B-T-4)/n;
  for(let j=1;j<=n;j++){const y=rd(T+3+j*p),lz=clamp((y+110)/150,0,1);let a=x+3;for(let i=0;a<x+w-5;i++){const r=hs(i+s*17,j+s*5);if(r<.07){a+=5;continue}if(r>.93&&a<x+w-14){const k=(i+j)%3;if(k===0){EB(a+1,y-9,7,7,VA);R(a+3,y-3,3,1,ML);R(a+2,y-2,5,2,ML)}else if(k===1){R(a+1,y-7,8,7,'#a8845a');EB(a+2,y-6,6,5,CRE);R(a+4,y-5,1,2,INK)}else{EB(a,y-5,10,5,'#8e8cae');EB(a,y-6,5,5,'#a8a6c0');P(a+1,y-3,INK);P(a+9,y-2,'#d88a98')}a+=11;continue}
    const b=3+fl(hs(i,j+s)*3),h=8+fl(hs(i+3,j*2+s)*min(5,p-9)),c=mix(LIB[fl(hs(i+s,j*7)*8)],'#33264a',.34-lz*.2);if(r>.86&&a<x+w-13){PG([[a+4,y-h+1],[a+7,y-h],[a+4,y],[a,y]],c);a+=8;continue}R(a,y-h,b,h,c);R(a,y-h,1,h,lt(c,.2));R(a+1,y-h+2,b-1,1,i%3?lt(c,.35):LU);if(b>3)R(a+1,y-3,b-1,1,dk(c,.25));a+=b+(i%4===3)}
    R(x+1,y,w-2,2,MA);R(x+1,y,w-2,1,ML)}
  R(x,T,2,B-T,MA);R(x+w-2,T,2,B-T,MA);R(x,T,1,B-T,ML);R(x-1,T-1,w+2,4,MA);R(x-1,T-1,w+2,1,ML)};
SF.esc.biblioteca={w:404,perfil:[[140,-36,60,4]],
fondo(w){
  const TE=-104; // cielo raso
  g.save();g.beginPath();g.rect(0,-200,w,300);g.clip();R(-24,TE,w+48,140,'#56707a');for(let i=0;i<40;i++)R(-24+hs(i,1)*(w+40),TE+hs(i,2)*130,5+hs(i,3)*9,2,i%2?'#4c6472':'#627e84');
  // azotea: losa, cornisa, chimenea, claraboya y ropa a rayas
  R(-24,TE-14,w+48,15,'#4c4674');R(-24,TE-14,w+48,3,'#8e88ac');R(-24,TE-2,w+48,3,'#38305a');for(let x=-24;x<w+24;x+=14)R(x,TE-9,9,5,'#5c5684');
  for(const x of [70,250]){PG([[x,TE-14],[x+7,TE-26],[x+43,TE-26],[x+50,TE-14]],'#6a6490');PG([[x+4,TE-15],[x+9,TE-24],[x+41,TE-24],[x+46,TE-15]],'#d8b070');for(let k=0;k<3;k++)L(x+16+k*9,TE-24,x+15+k*10,TE-15,'#6a6490');R(x+5,TE-27,40,2,'#a29cbc')}
  R(156,TE-38,18,24,'#7a5a70');for(let y=TE-36;y<TE-15;y+=4)R(156,y,18,1,'#614660');R(153,TE-41,24,4,'#a29cbc');gaviota(212,TE-14,{du:1});gaviota(340,TE-14,{d:-1});R(8,TE-36,2,22,MA);R(60,TE-36,2,22,MA);for(let x=9;x<61;x++)P(x,TE-34+rd(3*sin((x-9)/52*PI)),NI);for(const x of [18,38])for(let j=0;j<11;j++){R(x,TE-31+j,9,1,j%2?RN:RB);if(j<4)R(x-3,TE-31+j,15,1,j%2?RN:RB)}
  // vigas y lámparas verdes
  R(-24,TE+1,w+48,5,MO);R(-24,TE+5,w+48,1,ML);
  roca(0,8,TE+6,99,PI1);estante(8,TE+7,36,0,1);estante(45,TE+7,39,0,2);estante(85,TE+7,43,0,3);
  estante(202,TE+7,58,36,5);estante(262,TE+7,62,36,6);
  R(9,TE+16,119,2,'#c8985a');R(9,TE+16,119,1,'#f0c888'); // riel de la escalera
  for(const [x,s] of [[26,'SEA'],[64,'MAPS'],[106,'DIGGING'],[231,'KNOTS'],[293,'RAFTS']]){const n=tw(s)+6;R(x-n/2,TE+7,n,9,CRE);R(x-n/2,TE+15,n,1,'#8a7a78');txt(s,x,TE+9,'#5a3a50',1,.5)}
  // el nicho: ventanal en arco sobre la bahía y, en el atril, el diccionario abierto
  R(130,TE+6,70,134,'#64808a');for(const x of [130,196]){R(x,TE+6,4,140,CRE);R(x+3,TE+6,1,140,'#94887e')}R(134,-2,62,38,'#4c6472');for(let x=138;x<196;x+=8)R(x,-1,1,40,'#3c5064');R(134,-3,62,2,CRE);
  EB(141,TE+9,48,48,CRE);R(141,TE+33,48,40,CRE);EB(144,TE+12,42,42,'#2c3266');R(144,TE+33,42,38,'#2c3266');R(144,-58,42,12,'#424a8a');R(144,-46,42,13,'#4a5292');for(let i=0;i<14;i++)P(147+hs(i,21)*36,TE+22+hs(i,22)*28,NI);
  halo(174,TE+31,15,'#d8dcf4');EB(166,TE+23,16,16,'#ece4dc');EB(170,TE+26,4,4,'#c4c0d0');EB(175,TE+31,4,4,'#c4c0d0');
  PG([[144,-46],[144,-50],[152,-53],[160,-48],[166,-46]],'#343a72');for(const [x,h] of [[155,17],[177,22]]){R(x,-46-h,1,h+2,OX);R(x+3,-46-h,1,h+2,OX);for(let y=-44-h;y<-46;y+=5)R(x,y,4,1,'#c87a58')}for(let x=144;x<186;x++){const u=(x-157)/21,y=x<157?-61+(157-x)*.9:x<=179?-62-u*6+12*u*(1-u)*2:-67+(x-179)*1.3;R(x,y,1,1,'#c87a58');if(x%3===0)R(x,y,1,max(0,-49-y),'#a8583c70')}R(144,-49,42,2,OX);R(144,-49,42,1,'#c87a58');for(let i=0;i<9;i++)R(168+hs(i,23)*10,-44+i,5,1,i%2?'#e8dcc8':'#7a82b8');
  R(164,TE+12,2,60,CRE);R(153,TE+16,1,55,'#a89c94');R(176,TE+16,1,55,'#a89c94');for(const y of [TE+33,-54])R(144,y,42,1,CRE);R(138,-33,54,4,lt(CRE,.3));R(138,-30,54,1,'#8a7a78');PG([[146,-30],[184,-30],[194,34],[152,34]],'#d8dcf410');
  for(const x of [136,192]){R(x,-62,2,7,'#c8985a');EB(x-2,-69,6,8,LU);R(x-1,-70,4,1,'#c8985a');halo(x+1,-65,13)}
  PG([[147,-12],[183,-12],[179,40],[151,40]],MA);PG([[147,-12],[153,-12],[156,40],[151,40]],ML);R(155,-5,20,16,MO);R(156,-4,18,14,'#7a5560');EB(162,0,8,7,LU);R(143,-15,44,4,ML);R(143,-15,44,1,'#d8b088');vela(182,-15,6);PG([[158,-16],[160,-19],[166,-17],[172,-19],[174,-16]],'#f0e4c8');R(166,-17,1,2,'#b8a490');for(const x of [161,168]){R(x,-18,4,1,'#b8a490')}R(145,-18,9,3,'#8a4a50');R(146,-20,8,2,'#5a7a80');
  // sillón con lector, a la luz de una vela
  R(103,-9,17,2,ML);R(110,-7,3,7,MA);vela(112,-9,8);R(104,-12,6,3,'#5a7a80');
  // puerta secreta: un estante que gira y deja ver el pasadizo con antorchas y huellas
  R(324,TE+6,80,134,'#64808a');R(330,-32,48,68,'#241c44');R(334,-28,40,64,'#3c3468');for(let y=-28,j=0;y<20;y+=7,j++)for(let x=334+(j%2)*5;x<372;x+=10)R(x,y,8,5,'#4a4278');PG([[334,36],[374,36],[366,16],[342,16]],'#6a5a80');PG([[342,16],[366,16],[366,-14],[360,-20],[348,-20],[342,-14]],'#ffc870');PG([[346,16],[362,16],[362,-12],[354,-17],[346,-12]],'#ffe6a8');halo(354,0,36);for(const [x,y] of [[352,32],[358,28],[353,24],[357,20]])R(x,y,3,2,'#40345c');
  estante(326,TE+7,54,-34,8);R(326,-35,54,4,ML);PG([[364,-32],[390,-38],[390,44],[364,36]],MO);for(let j=0;j<4;j++){const y=-16+j*15;PG([[366,y],[388,y+j*1.5-3],[388,y+j*1.5-1],[366,y+2]],ML);for(let i=0;i<6;i++){const h=9+hs(i,j+80)*3,x=367+i*3.6,b=y+(i/6)*(j*1.5-3);R(x,b-h,3,h,mix(LIB[(i*3+j)%8],MO,.12));R(x,b-h+2,3,1,LU)}}R(364,-32,2,68,'#d8b088');R(375,-6,3,5,LU);R(380,TE+7,24,70,'#4c6472');R(380,TE+6,3,140,CRE);R(391,-34,20,70,'#64808a');g.translate(-11,0);R(393,-58,15,20,CRE);R(394,-57,13,18,'#e8dcb8');EB(397,-54,7,6,GATO[0]);PG([[397,-52],[397,-56],[400,-54]],GATO[0]);PG([[404,-52],[404,-56],[401,-54]],GATO[0]);R(396,-46,9,1,'#8a3c48');R(397,-43,7,1,'#8a7a78');g.translate(11,0);vela(391,-14,7);R(388,-14,9,2,ML);roca(397,7,TE+1,139,PI1);
  R(342,-34,22,3,ML);
  // mesa con el plano de la fuga
  R(266,14,3,22,MA);R(318,14,3,22,MA);R(262,12,62,4,ML);PG([[262,13],[270,2],[318,2],[325,13]],'#8a6658');PG([[268,12],[274,1],[314,1],[319,12]],'#7ab0c0');PG([[268,12],[319,12],[317,28],[270,28]],'#5a94b0');R(270,27,47,1,'#d8f0f0');R(268,12,51,1,'#a8d8e0');
  EB(273,16,17,8,'#d8e8d8');R(279,14,3,4,'#d8e8d8');txt('X',277,17,'#a83c48');for(let i=0;i<7;i++)R(290+i*2.6,20+rd(sin(i)*1.5),2,1,'#fff4d8');PG([[308,17],[313,22],[308,22]],'#fff4d8');R(305,23,9,2,'#ffd27a');vela(314,2,6);R(271,-1,6,3,CRE);g.restore();
},
piso(w,h){
  R(0,0,w,h,'#4a3c5c');R(0,0,w,3,'#f0d8a8');R(0,2,w,1,'#b88c68');for(let x=0;x<w;x+=2){const e=x>=140&&x<200;if(!e&&x%8===0){const c=['#8a6058','#7a5454','#94685a'][x/8%3];R(x,3,8,9,c);L(x,11,x+7,4,dk(c,.15))}}for(let x=140;x<200;x+=6.67){R(x,3,7,9,'#8a6058');R(x,3,1,9,'#5c4050');R(x+1,3,6,2,'#c8a080')}R(0,12,w,2,'#33264a');
  // ladrillo viejo y, en los llanos, la biblioteca de los ratones
  for(let y=14,j=0;y<h;y+=7,j++)for(let x=-(j%2)*8,i=0;x<w;x+=16,i++){const c=mix('#5e4c70','#74566c',hs(i,j+3)*.8);R(x,y,15,6,c);R(x,y,15,1,lt(c,.12))}
  const raton=(x,y,d)=>{EB(x-3,y-5,7,5,'#a49ab8');EB(x+d*3-2,y-7,5,5,'#b4aac4');EB(x+d*2-3,y-10,4,4,'#b4aac4');EB(x+d*2+1,y-10,4,4,'#b4aac4');P(x+d*4,y-6,INK);L(x-d*3,y-1,x-d*8,y-3,'#c88a98')};
  for(const [x,n] of [[30,84],[246,84]]){EB(x,17,n,30,'#2a2044');R(x,32,n,15,'#2a2044');R(x,45,n,2,ML);halo(x+n/2,34,16);R(x+n/2-1,38,2,7,CRE);P(x+n/2-1,36,LU);P(x+n/2,35,LU);raton(x+n/2-14,45,1);raton(x+n/2+14,45,-1);R(x+n/2-9,42,3,3,'#d8d0c0');R(x+n/2+6,42,3,3,'#d8d0c0');for(let i=0;i<9;i++)R(x+6+i*2,39-i%3,2,6+i%3,LIB[i%8]);for(let i=0;i<7;i++)R(x+n-20+i*2,40-i%2,2,5+i%2,LIB[(i+3)%8])}
  for(let i=0;i<5;i++){const x=30+i*76,y=70+i%2*24;R(x,y,16,12,'#33264a');for(let q=2;q<16;q+=4)R(x+q,y,1,12,'#8a7a98');R(x-1,y-1,18,1,'#8a7a98')}
},
vivo(w,t){
  // la escalera corrediza: un michi va y viene buscando un libro
  const ex=rd(102+13*sin(t*.7)),de=cos(t*.7)>0?1:-1;g.drawImage(todas('escc',2,i=>draw(44,92,()=>{for(const x of [12,30]){R(x,2,2,86,'#b88458');R(x,2,1,86,'#e0b080');EB(x-1,87,5,5,'#4a4068');R(x-1,0,4,4,'#c8985a')}for(let y=8;y<86;y+=7)R(13,y,18,2,'#c8945f');const d=i?1:-1;michi(22,50,{c:GATO[4],es:0,d,br:[[-10,d<0?-5:2],[10,d>0?-5:2]]});R(d>0?31:8,d>0?34:34,6,8,'#a84a50')}))[de>0?1:0],ex-22,-92);
  // el búho bibliotecario, chiquito, parado en su pila de libros
  const q=fl(t*1.1)%5,b=q===4?2:q===2||q===3?1:0;g.drawImage(todas('buh',3,i=>draw(14,14,()=>{const P1='#9a7658',P2='#74564e',P3='#d8bc98';EB(2,4,10,9,P1);EB(4,6,6,7,P3);for(const [x,y] of [[5,8],[7,9],[8,7],[5,11],[8,11]])P(x,y,P1);PG([[2,4],[2,1],[5,3]],P2);PG([[11,4],[11,1],[8,3]],P2);EB(2,2,10,6,P1);
    for(const x of [3,7]){EB(x,2,4,4,i===2?P3:'#ffe9a0');if(i===2)R(x,4,4,1,P2);else R(x+(i?1:2),3,1,2,INK)}P(6,6,'#e8a040');P(7,6,'#e8a040');R(2,7,2,5,P2);if(i===1){L(11,9,8,7,P2,2)}else R(10,7,2,5,P2);R(4,13,2,1,'#e0a040');R(8,13,2,1,'#e0a040');R(5,8,4,1,'#a84a50')}))[b],143,-34);
  const sh=memo('shh',()=>draw(36,14,()=>{R(0,0,31,10,CREAM);PG([[24,9],[30,9],[31,13]],CREAM);txt('SHHH!',15,3,'#8a3c48',1,.5)}));if(b===1)g.drawImage(sh,113,-47);
  // lectores: el del sillón pasa la página; los de la mesa discuten el plano
  g.drawImage(todas('lec',2,i=>draw(34,32,()=>{EB(4,4,24,24,'#7a4458');R(4,16,24,14,'#7a4458');EB(8,8,16,18,'#8e5464');michi(16,30,{sit:1,c:GATO[1],br:[[-4,4],[4,4]]});EB(2,17,7,12,'#94586a');EB(24,17,7,12,'#94586a');PG([[8,21],[16,23],[24,21],[24,28],[16,30],[8,28]],'#a84a50');PG([[9,20],[16,22],[23,20],[23,26],[16,28],[9,26]],'#f0e4c8');R(16,22,1,6,'#b8a490');if(i)PG([[16,22],[19,15],[21,21],[16,28]],'#ffffff')}))[fl(t*1.3)%4===0?1:0],72,-31);
  const m=fl(t*1.6)%2;g.drawImage(todas('mes',2,i=>draw(76,26,()=>{michi(14,27,{c:GATO[0],br:[[-4,6],[8,6+i]]});michi(38,25-i,{c:GATO[4],br:[[-5,8],[5,8]],du:0});michi(60,27,{c:GATO[2],d:-1,br:[[-8,i*3-3],[4,6]]})}))[m],258,-21);
  // llamas
  const ll=todas('lla',3,i=>draw(7,9,()=>{EB(1+(i===1),2-(i===2),4,7,'#ffa040');EB(2,4,2,4,'#fff0b0');P(3+(i===1)-(i===2),0,'#ffd27a')}));[[179,-31],[111,-26],[313,-12],[391,-21]].forEach(([x,y],i)=>g.drawImage(ll[fl(t*7+i*1.7)%3],x-1,y));
  // el que ya se va: ojos y cola que asoman del pasadizo
  g.drawImage(todas('sec',2,i=>draw(26,30,()=>michi(12,28,{c:GATO[4],d:-1,br:[[-7,i?-5:-1],[5,6]]})))[fl(t*2.4)%2],342,6);
},
piezas:[
  /* cajones de libros */{x:14,f:()=>S(58,50,()=>{const ca=(x,y,w,h,m)=>{R(x,y,w,h,'#e08a3c');R(x,y,3,h,'#ffbe70');R(x+w-3,y,3,h,'#a8562c');for(let k=0;k<m;k++){const p=(h-3)/m,b=rd(y+3+(k+1)*p)-2,a=rd(y+3+k*p);R(x+3,a,w-6,b-a,'#4a2a48');let u=x+4;for(let i=0;u<x+w-6;i++){const n=2+(i*5+k*3+w)%3,q=b-a-2-(i*3+k)%3;if((i+k*2+w)%7===5){u+=2;continue}const c=['#e8553a','#2fa0a8','#ffc040','#7a5ad0','#fff0d0','#e8456a'][(i*5+k*2+w)%6];R(u,b-q,n,q,c);R(u,b-q+1,n,1,lt(c,.45));u+=n}R(x,b,w,2,'#ffb060');R(x,b+1,w,1,'#a8562c')}R(x,y,w,3,'#ffc880');R(x,y,w,2,CREAM)};
    ca(0,20,58,30,2);R(19,37,20,9,'#fff0d0');R(19,37,20,1,'#ffffff');txt('SWIM',29,39,'#a83c30',1,.5);ca(24,0,30,20,1)}),pl:[[0,58,30],[24,54,50]]},
  {x:206,f:()=>S(50,30,()=>{R(1,3,48,27,'#d8843a');R(1,3,3,27,'#ffb868');for(let j=0;j<3;j++)for(let i=0;i<4;i++){const x=4+i*11,y=6+j*8;R(x,y,10,7,'#f0a850');R(x,y+6,10,1,'#9a4a28');R(x+2,y+1,6,3,'#fff4d8');R(x+4,y+4,2,1,'#7a3a28')}R(0,0,50,4,'#f0b060');R(0,0,50,2,CREAM);R(0,3,50,1,'#9a4a28')}),pl:[[0,50,30]]}
],
obst:[
  {b:'wk',n:2,fps:7,v:28,x:112,f:i=>S(22,16,()=>{for(const [x,k] of [[5,i],[9,1-i],[13,i],[17,1-i]])L(x,11,x+(k?-2:1),15,'#ff9a2a',2);PG([[11,2],[21,8],[21,13],[11,7],[1,13],[1,8]],'#fff4d8');PG([[11,1],[22,7],[22,10],[11,4],[0,10],[0,7]],'#f0384a');R(10,1,2,4,GOLD);R(6,0,3,4,'#ffffff');P(6,2,INK);R(12,0,3,4,'#ffffff');P(12,2,INK);EB(-0,i?10:11,5,4,'#ff9a2a');P(0,i?12:13,INK)})},
  {b:'rl',n:8,fps:11,v:32,x:186,f:i=>memo('glo',()=>giro(7,(u,v,r)=>r>40?'#ffd23a':hypot(u+2.5,v+2)<3||hypot(u-2,v-3)<2.4||hypot(u-3,v+3)<1.6?'#5ad05a':'#2aa8e8'))[i]},
  {b:'fl',n:2,fps:7,v:52,y:[7,9],amp:1,x:330,f:i=>S(22,13,()=>{EB(5,2,13,10,'#ff8a2a');EB(1,1,10,10,'#ffb04a');PG([[2,3],[2,-1],[6,2]],'#d8581a');PG([[10,3],[10,-1],[6,2]],'#d8581a');EB(1,3,5,5,'#ffffff');EB(6,3,5,5,'#ffffff');R(2,5,2,2,INK);R(7,5,2,2,INK);R(5,7,2,2,'#e8384a');if(i)PG([[10,6],[18,6],[21,13],[14,12]],'#d8581a');else PG([[10,6],[18,6],[22,0],[14,0]],'#ffd07a');R(18,6,4,3,'#d8581a')})},
  {b:'st',x:270,f:()=>S(16,14,()=>{R(1,10,15,4,'#2a9ae0');R(12,11,4,2,'#fff4d8');R(0,6,14,4,'#ffc02a');R(0,7,4,2,'#fff4d8');R(2,2,13,4,'#e8384a');R(11,3,4,2,'#fff4d8');R(4,0,8,2,'#4fc068')})}
]};
}
camino(16, { st: 'alcatraz', say: ['ALCATRAZ', 'ALCATRAZ', 'ALCATRAZ'], cartel: ['PIER 33', '#3a3f78', '#ffd27a', '#6a9a90'], base: '#1c2148', bajo: '#2a2a4a',
  salida: () => RK.salida({ wall: '#6a6a90', line: '#54547a', cap: '#c8bc98', capS: '#8a8070', frame: '#c8bc98', door: '#a8583c', plain: 1 }),
  inicio: 'celdas', final: 'balsa', mazo: ['tunel', 'comedor', 'lavadero', 'patio', 'faro', 'biblioteca'], foto: ['patio', 20], ...SF });
}
