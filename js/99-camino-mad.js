'use strict';
/* ============ Madrid: del Rastro a la Gran Via ============ */
{
const MAD = { esc: {} };
/* Madrid, parte A: la luz, lejos (chapiteles, tejados y la sierra), el Rastro, la Gran Vía y la terraza. Un domingo entero */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),N=(n,f)=>{for(let i=0;i<n;++i)f(i)},LD=[-1,1],Y_=(l,f)=>l.forEach(x=>f(x)),N2=f=>[f(0),f(1)];
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k);
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),md=(a,b)=>((a%b)+b)%b;
const RL=(x,y,w,h,c,l)=>{R(x,y,w,h,c);l&&R(x,y,w,1,l)};
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)};
const CR='#fff4e0',LA='#c87858',L2='#a85a48',GR='#d0c8c0',G2='#a09aa0',PZ='#58607a',VE='#5a9060',HI='#4a4660',ORO='#e8b048',LU='#ffe0a0',TJ='#c8704c',RJ='#c84a50',AZ='#4a78b0',TQ='#4aa8a0',MA='#9a6a4c',GA=['#e8954a','#5a5468','#f4e6d0','#a89cac','#c88a58'];
const KN=SKINS,[$a,$b,$c,$d,$e,$f,$g,$h,$i,$j,$k,$l,$m,$n,$o,$p,$q,$r,$s,$t,$u,$v,$w,$x,$y,$z,$A,$B,$C,$D,$E,$F,$G,$H,$I,$J,$K,$L,$M,$N,$O,$P,$Q,$R,$S,$T,$U,$V,$W,$X,$Y,$Z,$0,$1,$2,$3,$4,$5,$6,$7,$8,$9,$aa,$ab,$ac,$ad,$ae,$af,$ag,$ah,$ai,$aj,$ak,$al,$am,$an,$ao,$ap,$aq,$ar,$as,$at,$au,$av,$aw,$ax,$ay,$az,$aA,$aB,$aC,$aD,$aE,$aF,$aG,$aH,$aI,$aJ,$aK,$aL,$aM,$aN,$aO,$aP,$aQ]='f0e6d8 ffc83c 3a3454 e8dcc8 ffffff e08aa8 2c2848 4c4478 6a5a78 fff4c0 8a4a34 e0d8d8 ffd070 ffe07a f0c050 b0a0b0 8c7078 a83850 a8dcf0 4a3438 6c5060 d8b080 d8a094 4858a0 c8d0e8 d8dcf0 5a3058 5a4a84 3c3874 8c8098 e05a60 8c84b0 5a2048 6a86a8 844a4c a82448 f0a0a0 e8c878 b4705a c8b8a8 5a4a68 ff4870 7c7490 c89858 e8b860 8c6464 d8c4a8 b8683c ff7890 d08c70 ffd488 2e2c68 7a3c34 ff5a6a d06a6a a878b8 e88a80 fff0f4 ff9048 ff78a8 8870b8 ff5a80 e4bc94 5c7498 7ca47c 7c84a0 8a4a68 a8c4d0 c0a890 d8a0a8 6a9ac8 a868a0 d83c60 30b8a8 c080ff 305880 e88850 f04860 ff90a8 5a48b0 8878e0 7ab8e8 7c9cc8 6a8abc 54608c ff9a70 ff9484 74589c 12122e 885490 ff7a70 b89888 e8a060 8cb8d8 e8d0b0 8c9cb8 88b478 2c6a70 ffe0c8 94584c 8c1c40 c87c28 e8a030 6a6890 a85870'.split(' ').map(c=>'#'+c);
const sh=(c,k=.24)=>mix(c,$B,k);
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q}; // tiñe solo lo ya pintado
/* lejos: mañana limpia, ocaso enorme y noche con oro. Tres luces por capa, que se funden */
const LZ=[
{ci:['#4a98dc',$at,$s,$z,$j],n:[$e,'#e8f0f8',$y],ve:$z,si:[$au,$av],ni:$e,c:[$X,$d,GR,$aa],pz:$H,tj:LA,v:$ab,ar:$ac,pj:$aw,k:.3},
{ci:[$x,$8,'#e4789c',$ax,$Y],n:[LU,$ay,'#b85c9c'],ve:$K,si:['#8c68a4',$az],ni:'#ffc8b4',c:[$M,$aa,$w,$X],pz:$B,tj:L2,v:$Y,ar:'#7c7468',pj:$h,k:.3},
{ci:[$aA,$g,$Z,$h,$aB],n:[$B,$C,$Z],ve:$C,si:[$C,$Z],ni:$F,c:[$h,$i,$B,$i],pz:$Z,tj:$A,v:$m,ar:$c,pj:$aA,k:.22}];
const vn=(q,n,x,y,w,h,s,dx=4,dy=5)=>{for(let b=0;b<h-1;b+=dy)for(let a=0;a<w;a+=dx){const r=hs(x+a+s,y-b);if(r>.18)R(x+a,y+b,1,2,n>1?(r>.52?mix(q.v,$ax,r>.8?.5:0):mix(q.pj,q.c[1],.2)):n&&r>.72?q.v:mix(q.v,n?q.pj:q.c[1],n?.7:.25))}};
// chapitel de pizarra: alero, linterna, aguja y bola
const chap=(x,y,w,c,k=1)=>{const l=lt(c,.22),o=dk(c,.25),f=(a,b,m)=>{R(x-m,y-a,m*2+1,b,c);R(x-m,y-a,max(1,rd(m*.7)),b,l);R(x+rd(m*.45),y-a,m-rd(m*.45)+1,b,o)};
f(1,2,rd(w/2)+1);const H=rd(w*.62*k);N(H,j=>f(j+2,1,rd((w/2)*(1-(j/H)**.62*.72))));const m=max(1,rd(w*.13));f(H+2+m*2,m*2+1,m);f(H+3+m*2,1,m+1);const T=rd(w*.7*k);N(T,j=>f(H+4+m*2+j,1,rd(m*(1-j/T))));R(x,y-H-m*2-T-8,1,6,o);R(x-1,y-H-m*2-T-6,3,2,$L)};
const domo=(x,y,r,c,al=1)=>{N(rd(r*al),j=>{const m=r*sqrt(1-(j/(r*al+.6))**2);R(x-m,y-j,m*2,1,c);R(x-m*.75,y-j,m*.36,1,lt(c,.24));R(x+m*.4,y-j,m*.6,1,dk(c,.18));Y_([-.3,.15,.6],k=>P(x+m*k,y-j,dk(c,.3)))})};
const sierra=(q,n)=>draw(720,120,()=>{g.translate(0,96);const f=(x,s)=>{const a=x/720*2*PI;return s?17+8*sin(a*2+2)+4*sin(a*5)+2.5*sin(a*11+1)+1.5*sin(a*27):40+11*sin(a+.6)+8*sin(a*3)+4*sin(a*7+2)+2.4*sin(a*17)+1.3*sin(a*37)};
N(720,x=>{const h=rd(f(x,0)),b=f(x+3,0)<h;R(x,-h,1,h+30,mix(q.si[0],q.ve,.3));N(h,j=>{if(j<h-43+3*hs(x,3)&&hs(x>>1,j>>1)>.12)P(x,-h+j,b?q.ni:mix(q.ni,q.si[0],.3));else if(hs(fl((x+j*.7)/4),j>>2)>.72)P(x,-h+j,mix(q.si[1],q.ve,.26))})})
{const c=mix(q.c[2],q.ve,.42),o=sh(c,.16),X=430;R(X,-52,3,52,o);R(X+10,-52,3,52,c);R(X,-54,13,3,c);R(X+3,-47,7,12,c);R(X+3,-32,7,13,c);R(X+3,-16,7,16,c);
R(X+22,-46,11,46,c);R(X+24,-49,7,3,c);R(X+30,-46,3,46,o);N(48,j=>{const m=5.5-(j/48)**2*3;R(X+48-m,-j,m*2,1,c);R(X+48+m*.3,-j,m*.7,1,o)});pg(c,X+62,0,X+62,-42,X+68,-52,X+74,-46,X+74,0);pg(o,X+70,0,X+68,-52,X+74,-46,X+74,0);
Y_([[X+3,7],[X+23,9],[X+44,8],[X+63,10]],([x,w])=>vn(q,n,x,-40,w,38,x,2,4));if(n>1)Y_([[X+6,-56],[X+27,-51],[X+48,-50],[X+68,-54]],([x,y])=>P(x,y,$aC))}
N(720,x=>{const h=rd(f(x,1));R(x,-h,1,h+30,mix(q.si[1],q.ar,.4));if(x%3)P(x,-h,mix(q.si[0],q.ve,.3));if(hs(x,5)>.5)R(x,-h+2+hs(x,6)*h*.6,3,1,mix(q.si[1],q.pj,.3))})});
const CI=640,ciudad=(q,n)=>draw(CI,170,()=>{g.translate(0,116);const v=(c,k=q.k)=>mix(c,q.ve,k),pz=v(q.pz,.1),la=v(q.c[0],.12),cr=v(q.c[1],.1),gr=v(q.c[2],.1),tj=v(q.tj,.12);
const bl=(x,w,h,c,s=1,te=1)=>{Y_([-CI,0],d=>{R(x+d,-h,w,h+50,c);R(x+d+w-rd(w*.22),-h,rd(w*.22),h+50,sh(c,.2));vn(q,n,x+d+2,-h+3,w-3,h-3,s);if(te){R(x+d-1,-h-3,w+2,3,tj);R(x+d,-h-4,w,1,lt(tj,.2))}else R(x+d-1,-h-1,w+2,2,lt(c,.3))})};
N(46,i=>{const x=rd(i*14+hs(i,3)*6);bl(x,12+rd(hs(i,5)*10),14+rd(hs(i,4)*16),[cr,la,v(q.c[3],.12),gr][i%4],i,i%4!==3)});
{const X=70;R(X-14,-34,70,84,cr);R(X-14,-36,70,2,lt(cr,.3));vn(q,n,X-10,-30,62,26,3,6,8);Y_([-20,0],a=>{R(X+a,-52,13,102,cr);R(X+a+9,-52,4,102,sh(cr,.2));R(X+a+4,-47,5,8,q.pj);R(X+a-1,-54,15,2,lt(cr,.4));chap(X+a+6,-54,13,pz,.8)})
R(X+24,-56,32,22,cr);R(X+48,-56,8,22,sh(cr,.2));N(6,i=>R(X+27+i*5,-52,2,10,n>1?q.v:q.pj));R(X+22,-58,36,2,lt(cr,.4));domo(X+40,-59,16,pz,1.1);R(X+37,-84,7,8,cr);domo(X+40,-84,4,pz);R(X+40,-96,1,9,q.pj);R(X+38,-93,5,1,q.pj)}
{const X=170;bl(X,66,34,la,8,0);R(X,-37,66,4,pz);N(5,i=>pg(pz,X+9+i*10,-37,X+12+i*10,-42,X+15+i*10,-37));Y_([-3,55],a=>{R(X+a,-48,14,98,la);R(X+a+10,-48,4,98,sh(la,.2));Y_([0,13],b=>R(X+a+b,-48,1,98,gr));R(X+a-1,-49,16,2,gr);R(X+a+5,-44,4,6,n>1?q.v:q.pj);chap(X+a+7,-49,14,pz)})}
{const X=290;R(X-34,-26,68,76,gr);R(X-34,-28,68,2,lt(gr,.3));vn(q,n,X-30,-22,60,16,9,6,8);R(X-25,-40,50,14,gr);N(8,i=>R(X-22+i*6,-37,2,8,n>1?q.v:q.pj));R(X-27,-42,54,2,lt(gr,.4));domo(X,-42,25,v($ad,n?.35:.15),.9);R(X-3,-72,7,8,gr);domo(X,-72,4,pz);R(X,-83,1,8,q.pj);Y_([-32,32],a=>{R(X+a-4,-42,9,20,gr);domo(X+a,-42,5,pz,1.3);R(X+a,-53,1,5,q.pj)})}
{const X=384;Y_([[0,46,50],[8,30,72],[13,20,86],[18,10,92]],([a,w,h])=>{R(X+a,-h,w,h+50,cr);R(X+a+rd(w*.74),-h,rd(w*.26),h+50,sh(cr,.22));R(X+a,-h,w,1,lt(cr,.4))});vn(q,n,X+3,-46,40,44,4,4,5);vn(q,n,X+11,-68,25,20,5);EB(X+18,-84,10,10,n>1?$aC:CR);R(X+22,-82,1,4,q.pj);R(X+22,-79,3,1,q.pj);R(X+22,-103,2,11,q.pj);if(n>1)P(X+22,-104,$ay)}
{const X=478;Y_([[0,84,44],[12,60,58],[26,32,74]],([a,w,h])=>{R(X+a,-h,w,h+50,la);R(X+a+w-6,-h,6,h+50,sh(la,.2));R(X+a-1,-h-1,w+2,2,gr);vn(q,n,X+a+3,-h+4,w-6,min(h,18),a)});chap(X+42,-75,11,pz,.8);Y_([13,70],a=>chap(X+a,-59,7,pz,.8));bl(X+92,24,92,cr,21,0)}
N(30,i=>{const x=hs(i,11)*CI,r=5+hs(i,12)*6;Y_([-CI,0,CI],d=>EB(x+d-r,-r*.9-hs(i,13)*3,r*2,r*1.8,v(q.ar,.14)))});
N(34,i=>bl(rd(i*19+hs(i,15)*6),15+rd(hs(i,16)*9),5+rd(hs(i,17)*9),[la,cr,v(q.c[3],.12)][i%3],i+60))});
const TE=480,tejados=(q,n)=>draw(TE,170,()=>{g.translate(0,60);const v=(c,k=.14)=>mix(c,q.ve,k),pj=q.pj;
const faldon=(x,y,w,h,s)=>{const c=v(mix(q.tj,q.c[0],hs(s,2)*.5));N(h,j=>{const a=rd((h-j)*.8);for(let i=x+a;i<x+w-a;i++){const k=(i-x)%4;P(i,y-h+j,j%4===3?mix(c,pj,.28):k===0?mix(c,pj,.3):k===2?lt(c,.2):c)}});R(x+rd(h*.8),y-h-1,w-rd(h*1.6),2,lt(c,.25))};
const buh=(x,y,s)=>{R(x,y-8,10,9,v(q.c[1]));R(x+8,y-8,2,9,v(sh(q.c[1])));R(x+2,y-6,5,6,n>1?(s%3?q.v:$h):n?LU:v(q.v));R(x+4,y-6,1,6,v(q.c[1]));pg(v(q.pz,.08),x-2,y-7,x+5,y-13,x+12,y-7)};
const casa=(x,y,w,s)=>{const c=v([q.c[1],q.c[0],q.c[3],q.c[2]][s%4]);R(x,y,w,110,c);R(x+w-5,y,5,110,sh(c,.2));R(x-2,y,w+4,2,lt(c,.35));N(8,j=>N(fl((w-8)/10),i=>{const X=x+5+i*10,Y=y+6+j*14,r=hs(s*9+i,j);R(X-1,Y-1,6,9,lt(c,.25));R(X,Y,4,8,n>1?(r>.45?q.v:$C):n&&r>.7?q.v:v(q.v));R(X-1,Y+6,6,3,pj+'90')}))};
for(const [fila,by,h] of [[0,-20,13],[1,0,16]])N(7,i=>{const s=i*3+fila*5,w=62+rd(hs(s,3)*14),x0=i*TE/7+fila*32+rd(hs(s,4)*8),y=by+rd((hs(s,5)-.5)*14);for(const d of [-TE,0,TE]){const x=rd(x0+d);if(x>TE+20||x+w<-20)continue;casa(x,y,w,s);
const k=s%3;if(k===1){R(x+w*.68,y-h-11,8,13,v(q.c[0]));R(x+w*.68-1,y-h-12,10,2,v(q.c[1]));Y_([0,5],a=>R(x+w*.68+a,y-h-15,3,3,v(q.tj)))}faldon(x-3,y,w+6,h,s);
if(k!==2)buh(x+16,y-3,s);if(k!==0)buh(x+w-28,y-3,s+1);
if(k===0){const X=x+rd(w*.6);R(X,y-h-17,1,17,pj);R(X-5,y-h-16,11,1,pj);R(X-3,y-h-13,7,1,pj);Y_([-5,-2,3,5],a=>R(X+a,y-h-17,1,3,pj))}
if(k===2){R(x+15,y-h-11,1,12,pj);R(x+w-18,y-h-11,1,12,pj);R(x+15,y-h-10,w-32,1,pj);N(4,j=>R(x+19+j*8,y-h-9,6,5+j%2*2,v([CR,RJ,$at,$o][j],n>1?.55:.2)))}}})});
// nubes de cielo velazqueño: hilachas largas en diagonal
const NB=560,nubes=(q,h,n)=>draw(NB,h,()=>N(h>150?11:6,i=>{const X=(i*197+hs(i,2)*60)%NB,Y=8+(i+.3)/(h>150?11:6)*(h-34),m=6+i%4*2+(n===1?3:0),w=26+hs(i,3)*40;Y_([-NB,0,NB],d=>N(m,j=>{const u=j/(m-1),l=w*(.35+sin(u*PI)*.9)*(.7+hs(i,j+9)*.5),x=X+d+j*7-l*.4+hs(i,j)*8,y=Y+j*2-m;R(x,y,l,2,q.n[u<.4?0:u<.75?1:2]);R(x+l*.2,y-1,l*.45,1,q.n[0]);if(j%2)R(x-l*.35,y+1,l*.25,1,q.n[1])}))}));
const VJ=['##.....##|.##...##.|..#####..|....#....|...#.#...','....#....|..#####..|.##...##.|##.....##|.........'];
const venc=(f,c)=>memo('v'+f+c,()=>draw(9,5,()=>VJ[f].split('|').forEach((l,y)=>[...l].forEach((q,x)=>{if(q==='#')P(x,y,c)}))));
let va=0,uu=-1e9,tt=0,AV=0;
/* la luz de todas las escenas, como en Dallas. e.lu: [x,y,ancho,alto,óvalo] queda encendido; e.halo: [x,y,radio,color]; e.osc: cuánto oscurece; e.soloDeco: no tiñe el piso; LB: focos [x,y,color] */
const sua=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
// noche de verdad: cada punto queda multiplicado por azul y con más contraste, así no se pone lechoso. q: cuánto tapa el tinte
const noche=(w,h,q)=>{const m=g.getImageData(0,0,w,h),d=m.data;for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const l=(d[i]+d[i+1]+d[i+2])/3;for(let j=0;j<3;j++){const v=clamp(l+(d[i+j]-l)*1.35,0,255);d[i+j]=clamp((v*(1-q*.92+[0,.01,.24][j])-14+[0,0,16][j]-d[i+j]*(1-q))/q,0,255)}}g.putImageData(m,0,0)};
MAD.luz=(id,e,t,LB=[])=>{const K='camT'+z+'mada_'+id,n=sua((AV-.5)/.26),ro=sua((AV-.16)/.24)*(1-n)*.17,cu=(q,f)=>{if(q>.01){g.globalAlpha=q;f();g.globalAlpha=1}};
const q=e.osc||.64,sil=(k,c)=>cache(K+k,()=>{const T=SC.get('camT'+z+id),up=T?T.up:190,cv=draw(e.w+48,up+190,()=>{if(T)D(T,0,0);g.translate(24,up);if(!T)e.fondo(e.w);const nit=k&&!e.soloDeco;N(e.w,x=>{const y=-rd(perfilE(e,x+.5));e.soloDeco?g.clearRect(x,y,1,190):R(x,y,1,190,nit?'#8a7c8c':'#000000')});
if(nit)noche(e.w+48,up+190,q);g.globalCompositeOperation='source-atop';if(!nit)R(-24,-up,e.w+48,up+190,c);g.globalCompositeOperation='destination-out';Y_(e.piezas||[],p=>{const q=p.f();D(q,p.x,1-q.height-rd(perfilE(e,p.x+q.width/2)))});if(k)Y_(e.lu||[],([a,b,w,h,o,m='c0'])=>(o?EB:R)(a,b,w,h,'#000000'+m));g.globalCompositeOperation='source-over'});cv.up=up;return cv});
const a=sil('',$W),b=sil('n','#16145e');cu(ro,()=>D(a,-24,-a.up));cu(n*q,()=>D(b,-24,-b.up));
const ha=cache(K+'h',()=>draw(e.w+20,220,()=>{g.translate(10,190);Y_(LB,([x,y,c])=>{EB(x-5,y-5,12,12,c+'18');EB(x-2,y-2,6,6,c+'40')});Y_(e.halo||[],([x,y,r,c])=>Y_([1,.8,.6,.42,.26],m=>EB(x-r*m,y-r*m,r*m*2,r*m*2,(c||LU)+'10')))}));cu(n,()=>D(ha,-10,-190));
if(LB.length)Y_([0,1],q=>{const c=cache(K+'b'+q,()=>draw(e.w,190,()=>{g.translate(0,190);LB.forEach(([x,y,c],i)=>{if(i%2===q){R(x-1,y,4,2,c);R(x,y-1,2,4,c);R(x,y,2,2,$e)}})}));if(q===fl(t*2.2)%2)D(c,0,-190)})};
MAD.lejos=(F,u,av)=>{AV=av;const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t;
const alto=H>W,id=W+'x'+H,k=va<.5?sua((va-.1)/.3):1+sua((va-.52)/.26),a=min(1,fl(k)),e=k-a,hz=F-(alto?64:38),n=rd(k);
const capa=(m,f)=>LZ.map((q,i)=>memo('l'+m+i+id,()=>f(q,i)));
const pone=(c,Q,off,y,z)=>{const x0=-md(rd(off),Q);for(const [cv,al] of [[c[a],z?1-e:1],[c[a+1],e]]){if(al<=0||(cv===c[a]&&e===1))continue;g.globalAlpha=al;for(let x=x0;x<W;x+=Q)D(cv,x,y)}g.globalAlpha=1};
pone(capa('ci',(q,m)=>draw(W,H,()=>{GRAD(0,0,W,hz,q.ci,alto?30:20);R(0,hz,W,H,q.ci[4]);if(m>1)N(alto?150:80,i=>{const x=hs(i,21)*W,y=hs(i,22)*hz*.8;P(x,y,i%3?'#a8b0e8':CR);if(i%17===0){R(x-1,y,3,1,CR);R(x,y-1,1,3,CR)}})})),W,0,0);
if(va<.7)D(capa('so',(q,m)=>draw(130,130,()=>{Y_(m?[[65,'1c'],[46,'28'],[30,'48']]:[[44,'18'],[31,'28'],[21,'48']],([r,c])=>EB(65-r,65-r,r*2,r*2,(m?LU:CR)+c));const r=m?19:13;EB(65-r,65-r,r*2,r*2,m?$j:$e)}))[min(1,n)],W*.66-65,hz-(alto?190:98)+sua(va/.62)*(alto?215:120)-65);
const lun=memo('lun',()=>draw(100,100,()=>{Y_([[50,'14'],[34,'1c'],[22,'30']],([r,c])=>EB(50-r,50-r,r*2,r*2,'#c8c0ff'+c));EB(37,37,26,26,CR);Y_([[42,42,6],[52,48,7],[44,53,4],[54,40,3]],([x,y,r])=>EB(x,y,r,r,$l))}));if(va>.6)D(lun,W*.3-50,hz-(alto?205:84)+(1-sua((va-.6)/.24))*(alto?190:100)-50);
pone(capa('nu',(q,m)=>nubes(q,rd(hz-(alto?70:44)),m)),NB,u*.02+t*1.3,0,1);
pone(capa('si',sierra),720,250+u*.012,hz-96-(alto?2:8));
pone(capa('cd',ciudad),CI,40+u*.05,hz-116+18);
pone(capa('te',tejados),TE,u*.2,F-60-10);
if(va<.74){g.globalAlpha=clamp((.74-va)*8,0,1);N(alto?10:6,i=>{const x=md(i*83+t*(34+i%3*9)-u*.1,W+60)-30,y=(alto?hz*(.24+.6*hs(i,8)):16+i*9)+sin(t*1.7+i*2)*9;D(venc(sin(t*13+i*2)>-.2?1:0,$h),x,y)});g.globalAlpha=1}else N2(m=>venc(m,$h));
};
/* gente, michis y piezas de la calle */
const gente=(x,y,o={})=>{const d=o.d||1,s=o.sk||KN[1],al=o.ch?15:21,T=y-(o.sit?16:al),c=o.top||RJ,b=o.bot||$aw,pe=o.pelo||$t,lar=al-14;
if(o.sit){R(x-3,y-5,d*8,3,b);R(d>0?x+3:x-5,y-5,3,5,b);R(d>0?x+3:x-6,y-1,4,1,HI)}else{R(x-3,T+13,3,lar,b);R(x+1,T+13,3,lar,b);R(x-3,y-1,3,1,HI);R(x+1,y-1,3,1,HI)}
if(o.fal)pg(o.fal,x-3,T+11,x+4,T+11,x+6,T+17,x-5,T+17);
R(x-4,T+7,8,o.sit?5:7,c);R(d>0?x-4:x+3,T+7,1,7,sh(c));if(o.del){RL(x-2,T+9,5,o.sit?4:8,o.del,lt(o.del,.3))}
if(o.largo)R(x-4,T+2,8,8,pe);EB(x-3,T,7,8,s);R(x-3,T,7,2,pe);R(d>0?x-3:x+3,T,1,4,pe);if(o.rod)EB(x-d*2-2,T-4,6,5,pe);P(x+d*2,T+4,INK);P(x,T+4,INK);if(o.bi)R(x-1,T+5,4,1,o.bi);
if(o.gor){R(x-4,T-1,9,2,o.gor);R(d>0?x+2:x-5,T+1,4,1,sh(o.gor,.4));R(x-2,T-2,5,1,lt(o.gor,.2))}
(o.br||[]).forEach((m,i)=>{L(x+(i?3:-4),T+9,x+m[0],T+m[1],i?c:sh(c),2);R(x+m[0],T+m[1],2,2,s)})};
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GA[0],cl=lt(c,.45),co=sh(c,.35),h=o.sit?16:20,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else Y_([-4,2],a=>{R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)})
R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,lt(top,.4));else EB(x-1,T+10,5,6,cl);
pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,$K);P(x+5,T,$K);EB(x-7,T,15,11,c);R(x-1,T,1,3,co);R(x+1,T,1,2,co);
const e=x+d*2;EB(e-3,T+6,7,4,cl);if(o.dor){R(e-4,T+5,3,1,INK);R(e+2,T+5,3,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}P(e,T+6,$2);P(e,T+7,co);
if(o.gor){EB(x-4,T-2,9,5,o.gor);P(x,T-3,o.gor)}
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,c)=>{const s=sh(c,.3);EB(x-8,y-7,16,8,c);EB(x-2,y-6,9,6,lt(c,.14));R(x-1,y-7,1,3,s);R(x+2,y-7,1,3,s);tl(s,2,x+7,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-4,y-4,2,1,INK);P(x-6,y-2,$2)};
const rato=(x,y,d,c=$p)=>{EB(x-4,y-6,8,6,c);EB(x+d*3-3,y-8,6,5,lt(c,.15));EB(x+d*2-3,y-10,4,4,$ah);P(x+d*5,y-6,INK);L(x-d*4,y-1,x-d*8,y-3,$ah)};
const cart=(s,x,y,c,f=CR,k=1)=>{const w=tw(s,k)+8,a=rd(x-w/2);R(a-1,y-1,w+2,5*k+8,dk(c,.35));R(a,y,w,5*k+6,c);R(a+1,y+1,w-2,1,lt(c,.3));txt(s,x,y+3,f,k,.5)};
const ger=(x,y,w,c=$E)=>N(rd(w/4),i=>{const a=x+i*4;EB(a-1,y-5-hs(a,2)*2,6,6,VE);if(i%2)EB(a,y-3,4,6,$ac);R(a+hs(a,3)*2,y-6-hs(a,4)*2,2,2,c);P(a+3,y-3,lt(c,.35))});
const maceta=(x,y,f,c=TJ)=>{EB(x-5,y-15,11,10,VE);N(9,i=>R(x-5+hs(i,x)*9,y-15+hs(i,x+1)*8,2,2,i%3?f:lt(f,.4)));pg(c,x-4,y-6,x+5,y-6,x+3,y,x-2,y);R(x-5,y-7,11,2,lt(c,.25))};
// farola fernandina: fuste con anillos, dos coronas y la linterna de cuatro vidrios
const farola=(x,h=52,y=0)=>{const c=HI,l=$ad;R(x-4,y-3,9,3,c);R(x-3,y-9,7,6,c);R(x-3,y-9,2,6,l);R(x-1,y-h,3,h-8,c);R(x-1,y-h,1,h-8,l);Y_([14,26,h-6],a=>R(x-2,y-a,5,2,l));R(x-5,y-h+2,11,1,c);const T=y-h-12;pg($j,x-4,T,x+5,T,x+3,T+11,x-2,T+11);R(x,T,1,11,c);L(x-5,T,x-3,T+11,c);L(x+5,T,x+3,T+11,c);R(x-5,T-1,11,2,c);pg(c,x-4,T-1,x,T-6,x+1,T-6,x+5,T-1);R(x,T-8,1,2,l);R(x-2,T+11,5,2,c)};
const soga=(x0,y0,x1,y1,s,p,f,c=$i)=>{let a=null;const n=rd((x1-x0)/2),Y=u=>y0+(y1-y0)*u+4*s*u*(1-u);N(n+1,i=>{const b=[x0+(x1-x0)*i/n,Y(i/n)];if(a)L(...a,...b,c);a=b});const m=rd((x1-x0)/p);for(let i=1;i<m;i++)f(rd(x0+(x1-x0)*i/m),rd(Y(i/m)),i)};
/* rastro: la Ribera de Curtidores un domingo a la mañana, cuesta abajo. Lámparas, discos, ropa, marcos y un ropero con inquilinos */
// balcón madrileño: puerta ventana, persiana verde echada sobre la baranda de hierro
const balc=(x,y,w,h,o={})=>{R(x-2,y-3,w+4,h+3,o.m||$d);R(x-3,y-4,w+6,2,CR);R(x,y,w,h,o.luz?LU:o.ab?$O:$H);if(!o.ab&&!o.luz)pg('#98b4c8',x+1,y+h,x+w*.6,y,x+w-1,y,x+w*.4,y+h);if(!o.ab){R(x+w/2,y,1,h,CR);R(x,y+h*.35,w,1,CR)}Y_([x,x+w-1],a=>R(a,y,1,h,CR));
if(o.q)o.q(x+w/2,y+h);if(o.pe){const p=o.pe;N(h-9,j=>R(x,y+j,w,1,j%2?p:lt(p,.2)));pg(p,x,y+h-10,x+w,y+h-10,x+w+2,y+h-1,x-2,y+h-1);for(let j=1;j<9;j+=2)R(x-1,y+h-10+j,w+2,1,lt(p,.2))}
const c=$c,X=x-5,B=w+10,Y=y+h;R(X,Y,B,3,GR);R(X,Y+3,B,1,sh(GR,.5));Y_([X+2,X+B-5],a=>{R(a,Y+4,3,2,GR);P(a,Y+6,GR)});R(X,Y-11,B,1,c);R(X,Y-2,B,1,c);for(let i=0;i<B;i+=3){R(X+i,Y-11,1,11,c);if(i%6===3)R(X+i-1,Y-7,3,2,c)}if(o.f)ger(X,Y-10,B,o.f)};
const muro=(x,top,w,bot,c,lad)=>{R(x,top,w,bot-top,c);if(lad)for(let y=top;y<bot;y+=3)for(let i=(y-top)%2*3;i<w;i+=6)R(x+i,y,min(5,w-i),2,mix(c,hs(i,y)>.5?$v:$I,hs(i+1,y)*.34));else N(rd(w*(bot-top)/90),i=>R(x+3+hs(x+i,1)*(w-12),top+5+hs(x+i,2)*(bot-top-10),3+hs(i,3)*6,1,i%2?lt(c,.25):sh(c,.12)));R(x+w-4,top,4,bot-top,sh(c,.16))};
const alero=(x,y,w)=>{N(7,j=>N(w,i=>{const k=i%5;P(x+i,y-7+j,j===6?sh(TJ,.4):k===0?sh(TJ,.34):k===2?lt(TJ,.28):TJ)}));R(x+1,y,w-2,2,CR);for(let i=2;i<w-3;i+=5)R(x+i,y+2,3,2,$aD)};
const toldo=(x,y,w,c1,c2=CR,h=10)=>{const n=rd(w/7);N(n,i=>{const a=x+w*i/n,b=x+w*(i+1)/n,k=i%2?c2:c1;pg(k,a+(x+w/2-a)*.1,y,b+(x+w/2-b)*.1,y,b,y+h,a,y+h);R(a,y+h,b-a,2,k);R(a+1,y+h+2,b-a-2,1,sh(k,.2))});R(x,y+h-1,w,1,'#5a4a8430');R(x+w*.05,y,w*.9,1,'#ffffff90')};
const mesaR=(x,y,w,c,al=13,pata=0)=>{R(x,y-al,w,al-pata,c);for(let i=3;i<w-1;i+=6)R(x+i,y-al+2,2,al-pata-2,sh(c,.22));R(x-1,y-al-1,w+2,2,CR);if(pata)Y_([x+1,x+w-3],a=>R(a,y-pata,2,pata+6,HI))};
const lamp=(x,y,c,k)=>{R(x,y-6,1,6,HI);if(k===1){pg(c,x-3,y,x+4,y,x+6,y+6,x-5,y+6);R(x-2,y+1,2,4,lt(c,.4));R(x-1,y+6,3,2,$j)}else if(k===2){EB(x-5,y,11,8,c);EB(x-3,y+1,4,4,lt(c,.45));N(4,i=>R(x-4+i*3,y+8,1,2+i%2,$j))}else{R(x-6,y+4,13,1,ORO);Y_([-6,-2,2,6],a=>{R(x+a,y+1,1,3,$j);R(x+a,y+5,1,2+(a&2),$z)});R(x-1,y,3,6,ORO)}};
const marco=(x,y,w,h,c,f)=>{RL(x,y-h,w,h,sh(c),lt(c,.4));R(x+1,y-h+1,w-2,h-2,c);R(x+3,y-h+3,w-6,h-6,$i);f&&f(x+3,y-h+3,w-6,h-6)};
const percha=n=>memo('per'+n,()=>draw(54,44,()=>{R(3,7,2,37,HI);R(49,7,2,37,HI);R(1,42,6,2,HI);R(47,42,6,2,HI);R(2,7,50,2,$ad);N(7,i=>{const x=6+i*6,c=[RJ,$o,$ai,$f,TQ,$3,$a][i],l=[25,19,27,17,24,20,26][i],s=n*(i%2?1:-1);R(x+2,7,1,3,HI);pg(c,x,11,x+6,11,x+7+s,10+l,x-1+s,10+l);R(x+1,11,1,l-2,lt(c,.35));if(i%3===0)R(x-1+s,6+l,8,1,CR);if(i%3===1)N(3,j=>P(x+3,14+j*4,CR));if(i===2)for(let j=14;j<l+8;j+=4)R(x,j,6,1,CR)});EB(5,1,10,4,$L);R(3,5,14,1,$R);EB(37,0,9,6,$ae);R(35,5,13,1,$A)}));
const regateo=n=>memo('reg'+n,()=>draw(62,46,()=>{gente(15,45,{top:$aj,fal:$B,bot:$v,pelo:$l,rod:1,sk:KN[0],br:n?[[4,13],[10,3]]:[[-1,14],[9,11]]});R(2,32,9,11,RJ);R(2,32,9,2,$4);R(4,36,5,1,CR);L(10,33,13,29,HI);EB(2,41,5,5,HI);
gente(48,45,{top:VE,del:CR,sk:KN[2],bi:$t,gor:'#7a6a80',d:-1,br:n?[[-7,13],[5,14]]:[[-9,8],[6,4]]});
const X=n?14:36,s=n?'5':'20';R(X,8,14,11,$e);R(X+1,7,12,13,$e);pg($e,n?X+2:X+8,19,n?X+6:X+12,19,n?X+2:X+11,23);txt(s,X+7,11,n?$aj:'#3a7058',1,.5)}));
const ropero=n=>memo('rop'+n,()=>draw(54,60,()=>{const c=$M,o=sh(c,.32);R(9,6,36,52,c);R(9,6,36,2,lt(c,.35));pg(lt(c,.12),7,6,27,-1,47,6);EB(23,1,8,5,o);R(7,5,40,2,lt(c,.4));R(12,10,30,43,$A);R(12,10,30,3,$c);R(12,12,30,1,ORO);Y_([[13,$ai],[37,$f]],([a,k])=>{pg(k,a,14,a+4,14,a+5,30,a-1,30)})
Y_([[0,12],[42,54]],([a,b])=>{const q=a?1:0;pg(lt(c,.1),q?a:b,8,q?b:a,5,q?b:a,60,q?a:b,56);pg(o,q?a+3:b-3,13,q?b-2:a+2,11,q?b-2:a+2,53,q?a+3:b-3,51);pg($af,q?a+4:b-4,15,q?b-3:a+3,13,q?b-3:a+3,40,q?a+4:b-4,39)})
R(12,32,30,2,c);R(9,53,36,5,lt(c,.08));R(12,58,4,2,o);R(38,58,4,2,o);dorm(28,53,GA[4]);
EB(20,24,14,9,GA[1]);const k=GA[1];pg(k,20,23,20,14,25,18);pg(k,29,18,34,14,34,23);EB(20,17,14,10,k);R(24,21,1,2,$n);R(30,21,1,2,$n);EB(25,23,5,3,G2);if(n===0){R(23,12,9,5,$L);R(20,16,15,2,$R);R(23,15,9,1,RJ)}else if(n===1){R(23,9,8,8,$c);R(23,14,8,1,RJ);R(20,16,14,2,$c)}else{EB(21,13,12,6,$f);EB(28,10,6,6,$5)}}));
const vecina=n=>memo('vec'+n,()=>draw(30,30,()=>{gente(12,30,{top:$aE,sk:KN[4],pelo:$0,largo:1,br:[[4,12],[9,n?10:12]]});const y=n?17:19;R(20,y,6,5,TQ);L(26,y+1,29,y-1,TQ);R(20,y-2,4,1,TQ);if(n){P(29,y+3,$s);P(28,y+6,$s);P(29,y+9,$s)}}));
const A0=MAD.esc.rastro={w:420,perfil:[[150,-20,80]],halo:[[33,-32,34],[210,-20,34],[386,-20,34]],lu:[[14,-32,40,10],[82,-68,14,24],[335,-54,14,25],[366,-90,14,25],[153,-79,100,19,0,'60'],[191,-46,58,46,0,'50']],
fondo(w){const e=A0,py=x=>-rd(perfilE(e,x));
muro(0,-138,112,2,$w);alero(-2,-139,116);R(0,-38,112,40,GR);for(let y=-38;y<0;y+=8)for(let i=(y&8?0:-8);i<112;i+=16){R(max(0,i),y,min(15,i+15),7,mix(GR,G2,hs(i,y)*.4))}R(0,-40,112,3,CR);R(0,-37,112,1,G2);
Y_([-72,-105],y=>R(0,y+2,112,1,$w));Y_([0,107],x=>{for(let y=-134;y<-40;y+=8)R(x,y,5,5,GR)});
const P1=VE;balc(16,-134,14,24,{pe:P1,f:$E});balc(49,-134,14,24,{ab:1});balc(82,-134,14,24,{f:$f});
balc(16,-101,14,24,{f:$f});balc(49,-101,14,24,{pe:P1});balc(82,-101,14,24,{ab:1,q:(x,y)=>dorm(x+1,y,GA[0])});
balc(16,-68,14,24,{ab:1,q:(x,y)=>michi(x,y,{c:GA[3],top:AZ})});balc(49,-68,14,24,{pe:P1,f:$E});balc(82,-68,14,24,{luz:1});
R(3,-51,8,1,CR);{const X=80;R(X-3,-32,22,32,$d);R(X,-29,16,29,$I);R(X+7,-29,1,29,$t);Y_([2,10],a=>Y_([-26,-14],b=>R(X+a,b,4,10,$T)));R(X+6,-15,1,2,ORO)}
R(4,-46,2,46,HI);R(62,-46,2,46,HI);R(6,-36,56,24,$i);lamp(12,-30,'#e88a6a',1);lamp(23,-28,'#8cc8c0',2);lamp(35,-31,ORO,3);lamp(47,-28,'#e8a0b8',2);lamp(57,-30,$L,1);toldo(0,-48,68,$2);
gente(41,-4,{top:$av,del:$d,pelo:$l,bi:$l,sk:KN[0],br:[[-7,12],[6,14]]});mesaR(4,0,58,'#8a5a78');
{EB(26,-18,8,4,$e);R(50,-21,3,7,ORO);R(48,-15,7,1,ORO);}
muro(112,-86,74,8,LA,1);alero(110,-87,78);Y_([[122,{pe:VE}],[144,{f:$o}],[166,{ab:1,q:(x,y)=>gente(x-1,y,{top:'#7ab0a0',sk:KN[3],d:-1,br:[[-6,12],[6,12]]})}]],([x,o])=>balc(x,-80,12,23,{...o,m:GR}));R(112,-44,74,3,GR);R(112,-41,74,1,G2);Y_([112,181],x=>{for(let y=-82;y<0;y+=7)R(x,y,5,5,GR)});R(116,-40,66,50,$M);R(120,-36,58,46,$u);for(let i=0;i<58;i+=6)R(120+i,-36,1,46,$u);
R(118,-108,1,16,HI);R(178,-108,1,16,HI);R(118,-107,61,1,HI);N(6,i=>{const c=[CR,$f,$aF,$L,CR,'#8cc0a0'][i];R(122+i*9,-106,8,8+i%3*2,c);R(122+i*9,-106,2,8+i%3*2,lt(c,.4))});
Y_([[186,-46,$aG,30],[215,-34,$w,36],[250,-24,$U,40]],([x,t,c,wd])=>{muro(x,t,wd,26,mix(c,$l,.25));R(x-1,t-3,wd+2,4,mix(TJ,$l,.25));for(let a=4;a<wd-4;a+=8){R(x+a,t+6,4,8,$aH);R(x+a-1,t+14,6,1,HI)}})
{const X=262,Y=py(X);R(X-2,Y-50,5,52,$q);R(X-2,Y-50,2,52,'#a88c8c');L(X,Y-46,X-12,Y-62,$q,2);L(X+1,Y-48,X+14,Y-64,$q,2);Y_([[-14,-66,15],[8,-76,18],[20,-62,13],[-2,-58,13]],([a,b,r])=>EB(X+a-r,Y+b-r*.7,r*2,r*1.4,'#6c9c68'));Y_([[-16,-70,10],[4,-82,13],[20,-67,9],[-3,-64,8]],([a,b,r])=>EB(X+a-r,Y+b-r*.65,r*1.9,r*1.1,$aI));N(34,i=>R(X-26+hs(i,41)*56,Y-90+hs(i,42)*36,4,1,i%3?'#a8cc88':VE))}
muro(292,-98,128,22,$aG);alero(290,-99,132);Y_([292,415],x=>{for(let y=-94;y<14;y+=8)R(x,y,5,5,GR)});R(292,-22,128,42,GR);for(let y=-22;y<20;y+=8)for(let i=(y&8?0:-8);i<128;i+=16)R(292+max(0,i),y,min(15,i+15,128-i),7,mix(GR,G2,hs(i,y+9)*.4));R(292,-24,128,3,CR);
Y_([-92,-57],y=>R(292,y+28,128,1,$aa));balc(304,-90,14,25,{f:$E});balc(335,-90,14,25,{pe:$H});balc(366,-90,14,25,{luz:1});balc(396,-90,14,25,{f:$o,pe:$H});
balc(304,-54,14,25,{pe:$H});balc(335,-54,14,25,{luz:1});balc(396,-54,14,25,{ab:1,f:$f});
soga(108,-98,294,-84,12,300,()=>0);{const X=203,Y=-79;Y_([-46,-16,16,44],a=>L(X+a,Y-3+(a>0?1:-1),X+a,Y+2,$i));RL(X-50,Y,100,19,$r,$4);R(X-48,Y+2,96,1,$S);R(X-48,Y+16,96,1,$S);for(let i=0;i<100;i+=5)pg($r,X-50+i,Y+19,X-45+i,Y+19,X-47.5+i,Y+23);txt('EL RASTRO',X,Y+5,CR,2,.5)}
{const X=187,Y=py(204);R(X,Y-46,2,46,HI);R(X+56,Y-46,2,56,HI);R(X+2,Y-36,54,22,PZ);N(4,i=>{const x=X+5+i*13,c=[RJ,ORO,TQ,$f][i];R(x,Y-33,11,11,c);EB(x+2,Y-31,7,7,$c);P(x+5,Y-28,CR)});toldo(X-4,Y-48,66,'#4a9a94');cart('DISCOS',X+29,Y-47,$aJ);gente(X+16,Y-11,{top:ORO,sk:KN[3],pelo:$g,br:[[-6,13],[7,12]]});EB(X+11,Y-35,11,9,$g);EB(X+12,Y-32,9,9,KN[3]);R(X+11,Y-30,2,4,RJ);R(X+20,Y-30,2,4,RJ);P(X+16,Y-28,INK);P(X+18,Y-28,INK);
mesaR(X+2,Y,54,LA,14,2);N(3,k=>{const x=X+4+k*18;N(11,i=>R(x+1+i,Y-20-(i*7)%3,1,6,[RJ,CR,AZ,ORO,TQ,$3][(i*5+k)%6]));RL(x,Y-16,14,4,MA,lt(MA,.4))})}
{const X=364,Y=20;R(X-3,Y-48,60,48,$q);R(X-3,Y-48,60,2,lt($q,.3));marco(X,Y-24,17,20,ORO,(x,y,w,h)=>{R(x,y,w,h,$aF);pg($au,x,y+9,x+5,y+3,x+11,y+9);R(x,y+9,w,5,$ac)});
R(X+36,Y-38,19,2,CR);Y_([[38,$f,$k],[45,AZ,$S],[51,ORO,$c]],([a,c,p])=>{pg(c,X+a-1,Y-42,X+a+4,Y-42,X+a+5,Y-38,X+a-2,Y-38);EB(X+a-1,Y-47,5,5,$aK);R(X+a-1,Y-47,5,2,p)})
marco(X+31,Y,25,31,ORO,(x,y,w,h)=>{R(x,y,w,h,'#5c7c80');R(x,y+h-5,w,5,PZ)});michi(X+43,Y-3,{c:GA[2],top:$i,d:-1});EB(X+40,Y-13,8,4,CR);N(3,i=>P(X+41+i*2,Y-11,G2));marco(X+2,Y,21,18,MA,(x,y,w,h)=>{R(x,y,w,h,$y);pg($e,x+1,y+h,x+7,y,x+10,y,x+4,y+h)})}
R(414,-28,6,48,GR);R(413,-30,8,3,CR);R(413,15,8,5,G2);
R(147,py(160)-2,34,8,MA);D(ropero(0),136,py(160)-61);
encima(()=>{R(-24,-170,w+48,200,'#fff0d818');R(-24,-60,w+48,90,'#ffe8d01c');R(66,-40,86,42,'#e8d0c830')});
},
piso(w,h){ // adoquín y, abajo, un viaje de agua: las galerías de ladrillo que daban de beber a Madrid
for(let y=20;y<h;y++)for(let x=0;x<w;x+=4){const v=y+3*sin(x*.05)+2*sin(x*.13);R(x,y,4,1,v<92?'#a87c6c':v<128?$T:$u)}N(rd(w*h/260),i=>R(hs(i,1)*(w-8),20+hs(i,2)*(h-24),3+hs(i,3)*6,1+i%2,i%3?'#c0988040':'#58406040'));
R(0,0,w,1,$5);R(0,1,w,2,$a);R(0,3,w,1,G2);N(3,j=>{for(let i=-1;i*9<w;i++){const x=i*9+(j%2)*4,a=max(0,x);R(a,4+j*4,min(8,x+8-a,w-a),3,mix($N,$D,hs(i,j+3)*.7));R(a+1,4+j*4,min(5,w-a),1,$l)}});R(0,16,w,1,$u);R(0,17,w,3,$q);
const Y=25;R(0,Y,w,38,L2);N(4,j=>{for(let i=0;i<w;i+=8)Y_([Y+j*3,Y+26+j*3],y=>R(i+(j%2)*4,y,7,2,mix($M,$I,hs(i,y))))});R(0,Y+8,w,22,$c);N(w,x=>{const m=x%70,a=5*(1-sqrt(max(0,1-((m-35)/35)**2)));R(x,Y+8,1,a,$aL)})
for(let x=0;x<w;x+=70){R(x,Y+8,6,22,$M);R(x+4,Y+8,2,22,$I);for(let j=0;j<7;j+=2)R(x,Y+9+j*3,4,1,$I)}RL(0,Y+25,w,5,'#4a90a8',$s);N(40,i=>R(hs(i,51)*(w-10),Y+27+i%2*2,5,1,'#7cbccc'));
N(6,i=>{const x=38+i*70;if(i%2){R(x,Y+8,1,5,HI);EB(x-8,Y+8,17,15,'#ffd07028');R(x-2,Y+13,5,5,$Y);R(x-3,Y+12,7,1,HI)}else{EB(x-5,Y+12,11,11,$g);R(x-5,Y+17,11,5,$g);R(x-6,Y+22,13,1,$X)}});
// el fontanero de la villa y su balsa; los ratones, de paseo
RL(52,Y+22,34,3,MA,$X);michi(66,Y+22,{sit:1,c:GA[0],top:AZ,gor:$o,br:[[-6,12],[9,8]]});L(76,Y+6,78,Y+29,$v);EB(174,Y+17,13,8,$e);R(174,Y+19,14,3,$e);rato(177,Y+20,1);rato(184,Y+20,1,GR);rato(320,Y+22,-1);
// lo que quedó enterrado de otros domingos: una tinaja con monedas, una llave y un reloj
EB(316,72,46,26,$T);EB(318,72,40,20,$L);EB(322,74,26,7,lt($L,.3));R(354,75,7,18,$L);EB(358,73,7,22,$u);tl($T,2,336,74,340,80,337,85,342,91);N(9,i=>{const x=366+i*4%19,y=90+i%3*2-(i<4?3:0);EB(x,y,5,4,ORO);P(x+1,y+1,LU)});
EB(236,78,13,13,ORO);EB(239,81,7,7,$T);R(248,83,26,3,ORO);R(266,86,3,5,ORO);R(271,86,3,4,ORO);R(248,83,26,1,LU);EB(98,76,22,22,$X);EB(101,79,16,16,CR);R(106,73,6,4,$X);L(109,87,109,81,HI);L(109,87,113,89,HI);
},
vivo(w,t){N(3,ropero);D(ropero([0,0,1,1,2,2][fl(t/1)%6]),136,-61);D(N2(percha)[sin(t*1.7)>0?1:0],236,-24);D(N2(vecina)[fl(t*1.4)%2],43,-140);D(N2(regateo)[fl(t/1.6)%2],256,-26);
MAD.luz('rastro',A0,t)},
piezas:[{x:64,f:()=>S(70,[54,2],()=>{
R(0,26,70,3,CREAM);RL(2,29,66,22,$V,$0);Y_([4,37],x=>Y_([31,41],y=>{RL(x,y,29,8,'#d87c50','#f0a878');R(x,y+7,29,1,'#9c4634');Y_([6,20],a=>R(x+a,y+3,4,2,$m))}));R(3,51,5,3,$k);R(62,51,5,3,$k);
EB(6,14,10,12,AZ);R(9,12,4,3,AZ);R(8,18,6,1,CREAM);R(7,21,8,1,CREAM);R(20,18,10,8,'#6cc0a8');EB(20,16,10,5,'#a8e4d0');
R(32,2,36,24,$k);R(32,0,36,3,CREAM);R(34,5,32,20,$V);R(36,7,16,13,LU);for(let y=8;y<20;y+=2)R(36,y,16,1,$R);R(54,7,10,6,LU);R(54,9,10,1,RJ);EB(54,15,5,5,CREAM);EB(60,15,5,5,CREAM);R(36,22,28,2,ORO)
}),pl:[[1,69,28],[33,67,54]]},
{x:314,f:()=>S(50,28,()=>{
R(3,24,6,4,$k);R(43,24,6,4,$k);EB(0,4,14,20,'#b82c50');EB(36,4,14,20,$aM);R(5,3,40,21,$ak);R(1,8,48,13,$ak);R(1,18,48,5,$J);N(3,j=>N(6,i=>{const x=6+i*8+j%2*4,y=6+j*5;if(x<48){R(x,y,2,2,$m);L(x-3,y+4,x,y+2,$J);L(x+4,y+4,x+1,y+2,$J)}}));R(1,0,48,3,CREAM);R(3,3,44,1,$W);for(let i=2;i<48;i+=4)R(i,23,2,3,$m)
}),pl:[[1,49,28,'b']]}],
obst:[
{b:'st',x:232,f:()=>S(16,18,()=>{
pg($b,7,9,0,6,0,0,11,-1,13,4,10,9);EB(0,-1,8,9,LU);EB(2,1,5,5,$aN);R(9,7,2,5,$aO);RL(2,12,13,5,'#c8402c','#ff8a5c');R(1,17,15,1,'#7c2430');R(4,11,8,1,$c);R(6,14,5,1,$b)})},
{b:'rl',v:34,x:206,n:8,fps:10,f:i=>memo('disco',()=>giro(8,(u,v,rr)=>rr<2?CREAM:rr<14?(v<0?$1:$b):abs(u-v)<3&&u>0?$y:abs(u-v)<2?$aH:rr>52?$x:(rr|0)%3?$C:$h))[i]},
{b:'hg',x:392,hb:[15,9],f:()=>S(20,46,()=>{
EB(6,0,8,8,$b);EB(8,2,4,4,$k);for(let y=8;y<30;y+=3)R(9,y,2,2,ORO);R(7,29,6,3,$b);N(10,j=>{const m=3+j*.75;for(let x=-ce(m);x<=m;x++)P(10+x,31+j,[$1,$b,$al,$6][md(fl((x/m+1)*3.4)+(j>5?1:0),4)])});R(1,40,19,2,$aN);Y_([3,8,13],a=>R(a,42,3,2,a===8?$1:$al));R(8,42,4,4,$j)})}
]};
/* granvia: la esquina del Metrópolis, el teatro, el autobús y el cine con su cartel luminoso. A los madrileños les dicen gatos */
const VC=[],PI2=$d,P2=$p,foco=(x,y,i)=>VC.push([x,y,[LU,'#ff9ab8'][i%2]]);
const colu=(x,y,h)=>{R(x,y-h,4,h,$a);R(x+3,y-h,1,h,P2);R(x-1,y-h-1,6,3,ORO);R(x-1,y-2,6,2,PI2)};
const vg=(x,y,w,h,l=1)=>{R(x-1,y-1,w+2,h+2,$a);R(x,y,w,h,l?LU:$aP);R(x+w/2,y,1,h,$ag);if(l)R(x,y,w,2,$m)};
const NW=112,neon=k=>memo('neo'+k,()=>draw(NW,46,()=>{ // el cartel: franjas que suben, letras una por una y todo junto
const NC=[$9,$6,'#ffe060','#60e8b0','#58b8ff',$am];RL(0,0,NW,44,$g,$F);R(0,43,NW,1,$F);R(0,0,1,44,$F);R(NW-1,0,1,44,$F);
N(6,i=>{const on=k>i,c=on?NC[i]:$C;Y_([0,1],q=>{const x=q?NW-5-i*3:3+i*3,h=36-i*4;if(on)R(x-1,41-h,4,h,c+'40');R(x,41-h,2,h,c)})});
[...'GATOS'].forEach((l,i)=>{const on=k===13||(k>6+i&&k<12),x=25+i*13,c=on?(k===13?NC[i]:$7):$h;if(on)Y_([[-1,0],[1,0],[0,-1],[0,1]],([a,b])=>txt(l,x+a,19+b,c+'60',3));txt(l,x,19,on?$5:c,3);if(on)txt(l,x,19,c+'70',3)});
{const on=k>5,c=on?$n:$h,x=56;tl(c,1,x-8,15,x-8,5,x-4,9,x+4,9,x+8,5,x+8,15,x+4,17,x-4,17,x-8,15);R(x-4,11,2,2,c);R(x+3,11,2,2,c);R(x-1,14,3,1,on?$7:c);if(on)EB(x-13,0,27,22,'#ffe88018')}}));
const V0=MAD.esc.granvia={w:420,soloDeco:1,osc:.7,
lu:[[39,-134,48,48],[50,-150,27,18],[38,-86,50,54],[2,-91,120,8],[122,-108,82,6],[14,-24,14,22],[36,-24,14,22],[58,-24,14,22],[80,-24,14,22],[45,-74,36,30],[13,-74,24,16],[90,-74,24,16],[128,-26,70,24],[134,-88,58,24],[126,-60,76,18],[199,-26,86,14],[290,-94,122,12],[290,-76,18,12],[296,-26,116,22],[288,-48,130,14],[317,-76,86,30],[201,-66,11,13]],
halo:[[63,-104,44,$m],[63,-104,20,$m],[163,-48,46],[163,-14,34],[353,-122,64,$7],[353,-34,60],[206,-60,28]],
fondo(w){
// Metrópolis: alas, rotonda de columnas dobles, cúpula de pizarra y oro, y la Victoria con alas
R(6,-84,112,84,PI2);R(104,-84,14,84,GR);N(4,i=>{const x=14+i*22;R(x-2,-27,18,27,$a);EB(x,-26,14,14,LU);R(x,-19,14,19,LU);R(x+6,-26,1,26,MA);R(x,-12,14,1,MA)});vg(102,-22,10,20,0);
dorm(18,0,GA[0]);R(4,-32,116,4,$a);R(4,-28,116,1,P2);
Y_([13,27,90,104],x=>Y_([-74,-52],y=>{vg(x,y,9,15,hs(x,y)>.25);R(x-2,y+13,13,1,HI);for(let a=0;a<13;a+=2)R(x-2+a,y+13,1,5,HI)}))
R(40,-86,46,54,GR);Y_([47,59,71],x=>Y_([-76,-54],y=>{vg(x,y,8,17);if(y<-60)EB(x+1,y-4,6,5,PI2)}));michi(75,-37,{c:GA[2],top:RJ});Y_([40,54.5,68,81],x=>colu(x,-33,49));R(40,-36,46,4,$a);
RL(2,-90,120,6,$a,CR);R(2,-84,120,1,P2);for(let x=5;x<120;x+=4)R(x,-87,2,2,P2);Y_([8,20,98,110],x=>{R(x,-97,8,7,PI2);R(x-1,-98,10,2,$a)})
Y_([41,55,69,83],x=>{R(x-1,-99,3,9,$a);EB(x-1,-102,4,4,$a);P(x+2,-96,P2)})
R(45,-103,36,13,GR);Y_([49,60,71],x=>{EB(x-1,-102,9,10,ORO);EB(x,-101,7,8,LU)});R(43,-105,40,3,$a);
{const c=$c;domo(63,-105,19,c,1.15);Y_([-.9,-.45,0,.45,.9],k=>N(20,j=>{const m=19*sqrt(1-(j/22.4)**2);R(63+m*k-(k>0?1:0),-105-j,1,1,j%4===3?LU:ORO)}));Y_([54,63,72],x=>EB(x-2,-114,4,5,ORO));R(44,-106,38,1,ORO);R(59,-131,8,5,ORO);R(60,-132,6,1,LU)}
{const X=63,c=$d,o=$p;pg(c,X-3,-132,X+3,-132,X+2,-141,X-1,-141);R(X-1,-145,3,4,c);pg(c,X-1,-140,X-11,-149,X-10,-142,X-4,-136);pg(o,X+2,-140,X+12,-149,X+11,-142,X+4,-136);L(X+1,-140,X+5,-147,c);P(X+2,-134,o)}
RL(122,-104,82,104,$w,lt($w,.4));R(198,-104,6,104,'#b88088');R(120,-108,86,4,$a);pg($d,134,-108,163,-122,192,-108);R(148,-113,30,2,P2);EB(156,-119,14,11,$a);EB(158,-117,5,7,ORO);EB(164,-117,5,7,'#c888a8');
N(3,i=>{const x=134+i*21;R(x-2,-88,20,26,$a);EB(x,-88,16,16,LU);R(x,-80,16,17,LU);R(x+8,-88,1,25,MA);R(x,-78,16,1,MA)});michi(163,-63,{c:GA[1],top:ORO,sit:1});Y_([128,151,172,195],x=>R(x-1,-102,3,42,$a));
R(125,-61,78,20,$G);R(127,-59,74,16,RJ);txt('TEATRO',164,-56,$j,2,.5);
RL(122,-40,84,8,$r,$K);R(122,-33,84,1,ORO);R(128,-32,70,32,LU);Y_([128,144,160,176,192],x=>{R(x,-32,6,32,$aL);R(x+1,-32,2,32,LA)});Y_([[135,AZ],[183,TQ]],([x,c])=>{R(x,-26,8,13,CR);R(x+1,-25,6,11,c);EB(x+2,-23,4,5,ORO);R(x+2,-17,4,2,CR)});R(122,-2,84,2,$r);
R(196,-5,96,5,$Q);{const X=198,c=RJ;R(X,-32,88,28,c);R(X,-32,88,2,$4);R(X,-9,88,5,$aM);R(X+2,-26,84,13,HI);N(6,i=>{const x=X+3+i*12;R(x,-25,10,11,LU);if(i%3===2){const k=GA[(i+1)%5];EB(x+1,-21,8,7,k);R(x+1,-23,2,4,k);R(x+7,-23,2,4,k);P(x+3,-18,INK);P(x+6,-18,INK)}else{EB(x+2,-22,6,8,KN[i%6]);R(x+2,-22,6,2,i%2?$t:$R);P(x+3,-18,INK);P(x+5,-18,INK)}});R(X+76,-26,10,20,$af);R(X+81,-26,1,20,c);R(X+30,-31,28,5,$g);txt('RETIRO',X+44,-31,$m,1,.5);R(X,-12,2,3,$j);Y_([X+12,X+66],x=>{EB(x,-10,11,11,$c);EB(x+3,-7,5,5,$p)})}
farola(206,54);
{const c=GR;for(let x=286;x<416;x++){const k=x<302?1-sqrt(1-((302-x)/16)**2):0,q=mix(c,$D,k*.7);R(x,-100+k*3,1,100,q)}R(410,-100,6,100,$p);Y_([-100,-80,-46],y=>{R(287,y,129,3,$a);R(287,y+3,129,1,P2)});Y_([-93],y=>{R(290,y,122,10,$i);for(let x=291;x<410;x+=7)R(x,y+1,5,8,hs(x,y)>.3?LU:$Q)});for(let x=290;x<312;x+=7)R(x,-74,5,10,LU);R(300,-105,108,6,$d);Y_([306,350,396],x=>{R(x,-112,3,8,HI)})
R(314,-78,92,34,$O);R(316,-76,88,30,$x);EB(326,-73,20,20,LU);EB(332,-75,18,18,$x);N(9,i=>P(350+hs(i,1)*40,-74+hs(i,2)*12,CR));for(let x=316;x<404;x++)R(x,-54+3*sin(x*.11),1,8-3*sin(x*.11),$an);{const x=352;RL(x,-60,28,8,RJ,$K);N(3,i=>R(x+3+i*8,-58,5,3,LU));pg(RJ,x-6,-52,x,-60,x,-52);N(3,i=>EB(x+2+i*9,-54,6,6,INK));R(x+2,-65,4,5,HI);Y_([[8,-70,7],[17,-74,9]],([a,b,r])=>EB(x+a,b,r,r-2,CR))}R(388,-76,16,30,$d);for(let y=-76;y<-46;y+=3)R(388-hs(y,1)*5,y,6,3,$d);
R(384,-49,24,2,MA);L(386,-49,386,-80,$N);L(405,-49,405,-80,$N);
RL(286,-48,132,14,'#3c4c88','#8ca0d8');R(286,-34,132,1,ORO);txt('CINE',352,-46,$j,2,.5);
R(294,-31,118,31,$i);R(296,-27,114,27,LU);Y_([296,318,340,362,384,406],x=>{R(x,-31,4,31,$O);});Y_([[304,$f,$i],[391,TQ,$aJ]],([x,a,b])=>{R(x,-26,11,16,CR);R(x+1,-25,9,14,b);EB(x+3,-23,5,5,a);R(x+2,-15,7,1,a);R(x+3,-13,5,1,CR)})}
Y_([0,414],x=>{R(x,-34,6,34,GR);R(x,-34,2,34,$a);R(x-1,-36,8,3,$a);R(x-1,-3,8,3,$a)})
VC.length=0;N(14,i=>{foco(125+i*5.8,-62,i);foco(125+i*5.8,-43,i+1)});N(21,i=>foco(289+i*6.3,-33,i));N(4,i=>foco([306,325,381,399][i],-42,i));
encima(()=>R(-24,-170,w+48,60,'#d8c8e010'));
},
piso(w,h){
R(0,0,w,1,CR);R(0,1,w,2,GR);R(0,3,w,1,$i);N(2,j=>{for(let i=-1;i*21<w;i++){const x=max(0,i*21+j*10);R(x,4+j*5,min(20,w-x),4,mix($D,$B,hs(i,j)));R(x+2,4+j*5,9,1,$p)}});N(26,i=>R(hs(i,4)*(w-14),5+hs(i,5)*7,5+hs(i,6)*9,1,['#ff90b0a0','#ffd890a0','#80a8f0a0'][i%3]));R(0,14,w,3,HI);
R(0,17,w,h,$c);for(let y=17;y<h;y+=5)for(let i=-1;i*11<w;i++)R(i*11+(y%2)*5,y,10,4,mix($O,$c,clamp(y/130,0,1)*.7+hs(i,y)*.3));
const sala=(x,a,c,f)=>{R(x-2,17,a+4,38,$c);R(x,18,a,34,c);R(x,18,a,2,sh(c,.4));for(let i=4;i<a;i+=8)R(x+i,20,1,28,sh(c,.12));RL(x,51,a,3,MA,$v);g.save();g.translate(x,51);f();g.restore()};
const espejo=(x,k)=>{R(x,-28,20,18,ORO);R(x+2,-26,16,14,$y);N(5,i=>R(x+i*4.5,-29,2,2,CR));Y_([-23,-17],y=>{R(x-1,y,2,2,CR);R(x+19,y,2,2,CR)});EB(x+4,-23,12,10,k);pg(k,x+4,-19,x+4,-26,x+9,-22);pg(k,x+11,-22,x+16,-26,x+16,-19);P(x+7,-18,INK);P(x+12,-18,INK);R(x-3,-9,26,2,MA);R(x-1,-7,2,7,MA);R(x+19,-7,2,7,MA)};
sala(8,78,$aQ,()=>{espejo(14,GA[2]);michi(48,0,{c:GA[2],d:-1,top:AZ,br:[[-9,8]]});R(37,-14,2,4,RJ);pg(ORO,43,-21,43,-26,46,-23,48,-27,51,-23,54,-26,54,-21);dorm(67,0,GA[3])});
sala(96,74,$ab,()=>{R(4,-28,64,2,HI);N(8,i=>{const x=6+i*8,c=[RJ,ORO,TQ,$f,$8,CR,VE,$ao][i],l=14+hs(i,2)*9;pg(c,x+1,-26,x+5,-26,x+7,-26+l,x-1,-26+l);P(x+3,-22,CR);P(x+3,-18,CR)});Y_([4,67],x=>R(x,-28,1,28,HI));gente(38,0,{top:$8,pelo:$l,rod:1,sk:KN[2],br:[[-6,10],[7,8]]})});
sala(182,112,'#6a4070',()=>{for(let i=0;i<112;i+=6)R(i,-33,3,8,i%12?$r:RJ);gente(18,-0,{top:HI,sk:KN[1],sit:1,br:[[8,8],[9,9]]});R(24,-13,26,3,$g);R(24,-10,3,10,$g);R(46,-10,3,10,$g);R(25,-12,12,1,CR);pg($g,28,-13,50,-13,46,-24);
michi(66,0,{c:GA[0],top:HI,br:[[9,10],[7,14]]});EB(70,-13,11,12,$V);EB(72,-19,7,8,$V);L(75,-18,75,-29,$t,2);R(69,-9,13,1,$aK);gente(97,0,{top:HI,sk:KN[4],largo:1,pelo:TJ,d:-1,br:[[-5,8],[-8,11]]});L(80,-13,96,-13,$z)});
sala(306,106,$x,()=>{N(9,i=>P(6+hs(i,7)*94,-32+hs(i,8)*14,LU));L(24,-33,24,-29,CR);EB(14,-30,20,20,LU);EB(20,-32,18,18,$x);pg(CR,46,-6,54,-14,72,-14,80,-6);tl(CR,3,52,-12,49,-20,53,-25,57,-23);R(57,-24,4,2,$ao);for(let x=40;x<104;x+=8){EB(x,-6,9,9,'#5898b8');EB(x+1,-6,6,3,$s)}R(38,-1,66,1,$an);gente(94,0,{top:VE,gor:HI,d:-1,br:[[-7,3],[5,12]]});L(87,-33,87,-18,$U)});
// más abajo todavía, los ratones tienen su propio estreno
const X=170,Y=92;EB(X-6,Y-28,92,36,$g);R(X+4,Y-24,72,24,$c);R(X+18,Y-24,44,22,'#ffd89038');Y_([[4,1],[62,-1]],([a,d])=>{for(let i=0;i<14;i+=3)R(X+a+i,Y-24,2,24-(d>0?i:13-i),RJ)});R(X+4,Y-24,72,4,$r);RL(X+4,Y,72,3,MA,$v);rato(X+32,Y,1);rato(X+50,Y,-1,GR);R(X+30,Y-13,6,3,HI);N(5,i=>EB(X+8+i*14,Y+3,8,7,$D));
},
vivo(w,t){
const an=(k,v,f)=>D(N2(m=>memo(k+m,()=>draw(40,30,()=>{g.translate(20,29);f(m)})))[fl(t*v)%2],0,0),en=(x,y,f)=>{g.save();g.translate(rd(x)-20,y-29);f();g.restore()};
en(172,0,()=>an('co1',1.3,m=>{gente(-6,0,{top:$aO,fal:$ae,largo:1,pelo:$t,sk:KN[4],br:[[6,m?6:11]]});gente(8,0,{top:$ab,sk:KN[2],d:-1,br:[[-6,12],[6,13]]})}));
en(396,-49,()=>an('pin',2,m=>{michi(0,0,{c:GA[3],top:RJ,gor:$S,d:-1,br:[[-9,m?5:11]]});L(-9,m?-14:-9,-12,m?-18:-13,$v)}));
{const u=md(t*9,132),d=u<66?1:-1,x=214+(d>0?u:132-u);Y_(LD,q=>en(q===d?x:-900,1,()=>an('fa'+q,5,m=>{Y_([[-9,{top:TQ,sk:KN[1]}],[9,{top:$f,fal:$aQ,largo:1,sk:KN[0]}]],([a,o])=>gente(a,0,{...o,d:q,br:[[a<0?7:-7,12]]}));gente(0,0,{ch:1,top:ORO,d:q,sk:KN[1]});if(m){R(-12,-1,3,1,$Q);R(6,-1,3,1,$Q)}})))}
MAD.luz('granvia',V0,t,VC);
N(14,neon);const q=md(t*3.4,23),k=q<12?fl(q):fl(q*2)%2?13:11;D(neon(k),297,-150);
},
piezas:[{x:32,f:()=>S(76,[54,2],()=>{
RL(3,31,70,17,'#28a090','#80e0c8');R(3,46,70,2,'#186c70');txt('CHURROS',38,34,CREAM,1,.5);Y_([9,51],a=>{EB(a,40,14,14,$k);EB(a+2,42,10,10,$b);R(a+6,41,2,12,$k);R(a+1,46,12,2,$k)})
R(0,28,76,3,CREAM);EB(3,19,13,9,$y);EB(5,19,9,3,$0);R(16,22,3,3,$y);N(4,i=>{R(21+i*2,18+i%2,2,10,ORO);P(21+i*2,20,$j)});
R(33,13,2,15,$z);R(71,13,2,15,$z);R(35,13,36,15,$A);N(5,i=>{EB(37+i*7,17,6,8,$o);EB(39+i*7,19,2,4,$A)});R(35,26,36,2,$b);N(6,i=>{R(31+i*7,3,7,8,i%2?CREAM:$ap);EB(31+i*7,7,7,7,i%2?CREAM:$ap)});R(30,0,44,4,CREAM);R(30,3,44,1,$J)
}),pl:[[1,75,26],[31,73,52]]},
{x:316,f:()=>S(60,32,()=>{
R(1,3,58,29,'#3c8c58');R(1,3,58,2,'#206048');R(5,7,50,14,'#1c4c48');N(5,i=>{const x=5+i*10,c=[$9,$b,CR,$6,$am][i];pg($af,x+1,15,x+9,15,x+8,22,x+2,22);EB(x,8,10,8,'#48a860');N(6,j=>R(x+hs(j,i)*8,7+hs(j,i+9)*6,2,2,j%3?c:lt(c,.5)))});RL(1,22,58,10,'#50b070','#a8e8b0');txt('FLORES',30,25,CREAM,1,.5);R(0,0,60,3,CREAM)
}),pl:[[1,59,31]]}],
obst:[
{b:'hp',v:24,bh:15,per:.85,x:226,n:2,fps:4,f:i=>S(18,19,()=>{
R(5,i?0:3,3,6,CR);R(10,i?0:3,3,6,CR);R(6,i?1:4,1,4,$aq);R(11,i?1:4,1,4,$aq);EB(3,i?4:6,12,8,CR);P(6,i?7:9,INK);P(10,i?7:9,INK);P(8,i?9:10,$9);R(3,10,12,7,$ar);R(3,10,3,7,$as);R(3,14,12,2,$P);RL(0,17,18,2,$ar,$as)})},
{b:'st',x:276,f:()=>S(15,17,()=>{
pg('#38b0d8',4,1,13,3,13,11,4,12);pg('#80e0f8',4,1,13,3,13,5,4,4);EB(0,0,7,13,LU);EB(1,2,4,9,$e);R(8,11,2,4,$b);L(8,13,3,16,$b,1);L(9,13,14,16,$b,1);R(6,15,5,2,$b)})},
{b:'hg',x:398,hb:[15,10],f:()=>S(18,46,()=>{
EB(5,0,8,8,$b);EB(7,2,4,4,$J);L(8,8,8,28,$P,2);L(8,24,3,31,$P,1);L(9,24,15,31,$P,1);EB(0,24,18,22,$b);R(0,27,18,8,$b);EB(2,26,8,7,LU);Y_([3,11],x=>{R(x,33,4,2,$G);P(x+1,32,$G);P(x+2,32,$G)});pg($G,4,38,14,38,12,43,6,43);R(6,38,6,1,CREAM);P(2,37,$W);P(15,37,$W)})}
]};
/* cola: la azotea. Baranda de piedra con copas, macetas, y los tejados encendidos */
const FC=[],bala=(w,x0=0)=>{for(let x=x0;x<w;x+=8){R(x+2,-14,4,12,GR);EB(x+1,-10,6,7,$d);R(x+5,-13,1,11,G2);R(x+2,-14,4,1,G2)}RL(x0,-17,w-x0,4,$a,CR);R(x0,-13,w-x0,1,G2);RL(x0,-3,w-x0,3,$d,CR)};
const pilar=(x)=>{R(x-6,-21,13,21,GR);R(x-6,-21,2,21,$a);R(x+4,-21,3,21,G2);RL(x-8,-23,17,3,$a,CR);R(x-7,-3,15,3,$d);R(x-3,-16,7,9,$N)};
const copa=(x,f)=>{R(x-2,-27,5,4,G2);pg(GR,x-7,-35,x+8,-35,x+3,-27,x-2,-27);R(x-8,-37,17,2,$a);EB(x-8,-46,17,11,VE);EB(x-6,-46,9,6,$aI);N(12,i=>R(x-7+hs(i,x)*14,-46+hs(i,x+1)*9,2,2,i%3?f:lt(f,.4)))};
const COLA=MAD.esc.cola={w:240,soloDeco:1,osc:.46,lu:[[115,-66,11,13]],halo:[[120,-62,36],[120,-62,16]],fondo(w){
FC.length=0;bala(w);Y_([[30,$E],[210,ORO]],([x,f])=>{pilar(x);copa(x,f)});pilar(120);farola(120,30,-23);
maceta(52,0,$f);maceta(65,0,$o,AZ);
R(158,-11,16,2,CR);R(165,-10,2,9,HI);R(161,-1,10,1,HI);Y_([[150,1],[182,-1]],([x,d])=>{R(x-4,-7,8,1,HI);R(x-4,-7,1,7,HI);R(x+3,-7,1,7,HI);R(x-d*4,-15,1,9,HI);R(x-d*4,-15,d*2,1,HI)});RL(160,-15,5,4,$e,$0);L(170,-13,173,-16,$aE,2);R(167,-12,7,1,$e);
michi(182,-7,{sit:1,d:-1,c:GA[2],top:TQ,br:[[-7,9]]});
Y_([30,210],x=>{R(x-1,-70,2,24,HI);})
const fo=(x,y,i)=>{R(x,y,1,1,HI);R(x-1,y+1,3,3,LU);FC.push([x-1,y+1,[LU,'#ffb870'][i%2]])};soga(30,-69,210,-69,8,11,fo);soga(-30,-69,30,-69,4,11,(x,y,i)=>{if(x>=0)fo(x,y,i)});soga(210,-69,270,-69,4,11,(x,y,i)=>{if(x<239)fo(x,y,i)});
},
piso(w,h){
R(0,0,w,1,$a);R(0,1,w,2,GR);R(0,3,w,5,$p);for(let x=0;x<w;x+=12){RL(x,3,11,4,x%24?$ag:GR,$d)}RL(0,8,w,4,$D,GR);for(let x=2;x<w;x+=8){RL(x,12,4,4,G2,GR)}
R(0,12,w,1,$aP);for(let y=16;y<h;y++)R(0,y,w,1,mix($ae,$A,clamp((y-16)/110,0,1)));for(let y=17;y<h;y+=4)for(let x=(y>>2)%2*4;x<w;x+=8)R(x,y,7,3,mix(mix($T,HI,clamp((y-16)/110,0,1)),$u,hs(x,y)*.5));for(let x=2;x<w;x+=8){RL(x,13,4,4,G2,GR)}
N(4,f=>{const y=20+f*46;RL(0,y+36,w,3,G2,GR);N(6,i=>{const x=8+i*40,s=(i*5+f*3)%7;R(x-3,y-3,30,36,'#b8b0b8');R(x-3,y-3,30,2,$l);R(x,y,24,32,s===5?$g:s===3?$O:$Y);if(s!==5&&s!==3)R(x,y,24,8,LU);
if(s===0){gente(x+10,y+32,{top:TQ,br:[[-5,13],[8,8]]});R(x+17,y+17,7,15,MA);R(x+17,y+17,7,2,CR)}if(s===1){michi(x+12,y+32,{c:GA[i%5],top:RJ,br:[[-8,6],[8,6]]})}if(s===2)maceta(x+12,y+32,ORO);if(s===4){R(x+2,y+8,20,24,MA);N(3,j=>N(6,k=>R(x+3+k*3,y+10+j*8,2,5,[RJ,AZ,ORO,TQ,CR][(j+k*2)%5])))}if(s===6){gente(x+12,y+32,{top:$3,pelo:$a,rod:1,fal:$az,d:-1,br:[[-7,12]]});dorm(x+15,y+32,GA[3])}if(s===3){R(x,y,24,32,$i);N(6,j=>R(x+j*4,y,2,32,$aB))}if(s===5){EB(x+5,y+20,12,12,$h);pg($h,x+5,y+23,x+5,y+16,x+9,y+20);pg($h,x+12,y+20,x+16,y+16,x+16,y+23);P(x+8,y+25,$n);P(x+13,y+25,$n)}
if(s!==1&&s!==6)R(x+12,y,1,32,$l);Y_([-3,26],a=>R(x+a,y+20,1,13,HI));R(x-3,y+20,30,1,HI);for(let a=0;a<28;a+=3)R(x-2+a,y+21,1,12,HI);if((i+f)%3===0)ger(x-1,y+23,24)})})
},
vivo(w,t){MAD.luz('cola',COLA,t,FC);D(N2(m=>memo('colm'+m,()=>draw(40,26,()=>{const c=GA[1];tl(sh(c,.2),2,8,12,4,14+m*3,3,19+m*2);EB(6,6,14,9,c);pg(c,18,5,18,-1,22,2);pg(c,24,2,28,-1,28,5);EB(17,1,12,9,c);R(20,5,1,2,$n);R(25,5,1,2,$n);EB(20,7,6,3,$D);R(9,13,3,2,c);R(15,13,3,2,c)})))[fl(t*1.6)%2],82,-32)}};
}
/* Madrid, parte B: la Plaza Mayor (plazamayor), el jardín de la estación (atocha) y el metro (metro). */
{
const M={},memo=(k,f)=>M['madb_'+k]||(M['madb_'+k]=f());
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+5.7)*43758.5453;return q-fl(q)};
const N=(n,f)=>{for(let i=0;i<n;i++)f(i)},Q=(l,f)=>l.forEach(f),D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const pg=(c,...l)=>PG(l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),c),tl=(c,k,...l)=>TL(l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),c,k);
const CR='#fff4dc',LA='#cc8468',LS='#a86458',GR='#dcd2c8',GS='#a8a0a8',PZ='#5c6480',NO='#4a3e5c',LU='#ffdc98',RO='#d8504c',AZ='#4a78b0',AM='#f0b848',VE='#5a9060',TE='#4aa0a0',MA='#a8744c',BR='#8a4c4c',GAT=['#e8954a','#5a5468','#f4e6d0','#a89cac','#c88a58'];
const sh=(c,k=.25)=>mix(c,'#5a4a80',k);
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q}; // tiñe solo lo ya pintado
const aire=(x,y,w,h,c='#ffe8c8',a='20')=>encima(()=>{N(4,i=>R(x+i*4,y+i*4,w-i*8,h-i*4,c+a))});
// vecinos sin contorno: x centro, y pies. 21 px de alto (15 los nenes)
const gente=(x,y,o={})=>{const d=o.d||1,n=o.ch?6:0,al=(o.sit?16:21)-n,s=o.sk||SKINS[0],T=y-al,top=o.top||AZ,bot=o.bot||'#5a5a84',pe=o.pelo||'#5a3a38',F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,T+b,w,h,c),py=al-(o.sit?3:7-(n>>1)),hh=n?6:7;
if(o.sit){F(-2,al-4,8,3,bot);F(4,al-2,2,6,bot);F(4,al+4,4,1,'#5a3a40')}else{F(-2,py,2,al-py,bot);F(1,py,2,al-py,bot);F(-2,al-2,3,2,'#5a4048');F(1,al-2,3,2,'#5a4048')}
F(-3,hh,7,py-hh+(o.sit?0:1),top);F(-3,hh,1,py-hh+1,sh(top));if(o.falda)pg(o.falda,x-3,T+py-3,x+4,T+py-3,x+5,y-3,x-4,y-3);if(o.del)F(-1,hh+1,5,py-hh+2,o.del);
EB(x-3,T,8,hh+1,s);F(-3,0,7,2,pe);F(-3,1,2,o.largo?8:4,pe);P(x+d,T+4,INK);P(x+d*3,T+4,INK);
if(o.boina){EB(x-4,T-2,9,4,o.boina);P(x,T-3,o.boina)}if(o.hat){R(x-5,T+1,11,1,o.hat);R(x-3,T-2,7,3,o.hat);R(x-3,T,7,1,sh(o.hat,.5))}
(o.br||[[-4,al*.62],[5,al*.62]]).forEach((m,i)=>{L(x+(i?3:-3),T+hh+1,x+m[0],T+m[1],sh(top,i?.05:.25),2);R(x+m[0],T+m[1],2,2,s)})};
// michi parado o sentado, 19 y 16 px
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GAT[0],cl=lt(c,.45),co=sh(c,.4),h=o.sit?16:19,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,lt(top,.4));else EB(x-1,T+10,5,6,cl);
pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);if(o.zz){R(e-4,T+5,2,1,INK);R(e+3,T+5,2,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co);
if(o.gorra){R(x-4,T-2,9,3,o.gorra);R(x-4+(d>0?4:-2),T+1,8,1,sh(o.gorra,.4))}
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,c)=>{const s=sh(c,.35);EB(x-8,y-7,17,8,c);R(x,y-7,1,3,s);R(x+3,y-7,1,3,s);tl(s,2,x+7,y-2,x+3,y-1,x-3,y-1);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-5,y-4,2,1,INK);P(x-6,y-2,'#d06a6a')};
const raton=(x,y,d=1)=>{EB(x-4,y-5,8,5,'#a89cac');EB(x+d*3-2,y-6,5,5,'#a89cac');EB(x+d*2-2,y-8,3,3,'#d8a0a8');P(x+d*4,y-4,INK);L(x-d*4,y-1,x-d*8,y-2,'#d8a0a8')};
const paloma=(x,y,d,p)=>{EB(x-4,y-6,8,5,'#8a88a8');R(x-d*6-1,y-5,3,2,'#6a688c');if(p){EB(x+d*4-1,y-4,3,3,'#6a688c');P(x+d*6,y-1,AM)}else{R(x+d*3-1,y-8,2,4,'#5a9088');EB(x+d*3-2,y-10,4,4,'#6a688c');P(x+d*5,y-8,AM)}R(x-1,y-1,1,1,RO);R(x+1,y-1,1,1,RO)};
const cart=(s,x,y,c,f=CR)=>{const w=tw(s)+8,a=rd(x-w/2);R(a-1,y-1,w+2,13,sh(c,.5));R(a,y,w,11,c);R(a+1,y+1,w-2,1,lt(c,.3));txt(s,x,y+3,f,1,.5)};
const farola=(x,y,h)=>{const c='#4a5068';R(x-1,y-h,2,h,c);R(x-3,y-5,6,5,c);R(x-2,y-12,4,2,c);pg(LU,x-4,y-h-10,x+4,y-h-10,x+3,y-h,x-3,y-h);R(x-5,y-h-11,10,1,c);R(x-3,y-h-13,6,2,c);R(x-1,y-h-15,2,2,c);};
const tabla=(x,y,w)=>{R(x,y,w,4,'#c88a50');R(x,y,w,1,CREAM);R(x,y+3,w,1,'#7a5038')};
const giro=(r,f)=>{const l=[];N(8,n=>l.push(S(r*2,r*2,()=>EB(0,0,r*2,r*2,(i,j)=>{const x=i-r+.5,y=j-r+.5,a=-n*PI/4,u=x*cos(a)-y*sin(a),v=x*sin(a)+y*cos(a);const c=f(u,v,x*x+y*y);return !c?null:x+y<-r*.75?lt(c,.22):x+y>r*.8?dk(c,.16):c}))));return l};
// cada escena toma la luz del momento (MAD.luz, en a.js)
const viste=(id,e)=>{const v=e.vivo;e.vivo=(w,t)=>{v(w,t);if(MAD.luz)MAD.luz(id,e,t,e.LB)};MAD.esc[id]=e};

/* ---------- Plaza Mayor: la Casa de la Panadería pintada, Felipe III y los sellos del domingo ---------- */
{
const e={w:420,lu:[],halo:[[98,-50,24,'#ffc870'],[260,-50,24,'#ffc870'],[320,-24,30,'#ffd890'],[190,-20,56,'#ffc070'],[16,-20,26,'#ffd890']],LB:[[97,-47,'#ffe0a0'],[259,-47,'#ffe0a0']]};
const geranio=(x,y,w)=>{R(x,y-3,w,4,'#b8705c');N(w,i=>{R(x+i,y-5-hs(i,x)*3,2,3,i%3?'#6a9460':'#54805a');if(i%3===1)R(x+i,y-7-hs(i,x)*2,2,2,i%2?'#e0586a':'#f08a90')})};
// balcón: marco de granito, hojas de vidrio y reja de hierro. l: encendido
const balcon=(x,y,l)=>{R(x-1,y-19,10,19,GR);R(x+8,y-19,1,19,GS);R(x,y-18,8,18,l?LU:'#7888a0');if(l){R(x,y-18,8,4,'#fff0c8');e.lu.push([x,y-18,8,18])}else R(x,y-18,8,5,'#9cb0c0');R(x+3,y-18,1,18,GR);R(x,y-11,8,1,GR);R(x-3,y-1,14,2,GS);R(x-3,y-8,14,1,NO);for(let i=-3;i<11;i+=2)R(x+i,y-8,1,7,NO+'c0')};
// figuras pintadas al fresco: túnica, brazo en alto y algo en la mano
const fresco=(x,y,k)=>{const c=['#5a98a0','#c86878','#e8c078','#7a84b8','#8aa870'][k%5],p='#ffe0c4',d=k%2?1:-1,f=['#b0605c','#4e7c8c','#d8a050'][k%3];R(x-6,y-18,12,18,f);R(x-6,y-18,12,1,'#f8dca8');R(x-6,y-1,12,1,'#f8dca8');EB(x-5,y-16,10,10,lt(f,.3));pg(c,x-3,y-11,x+3,y-11,x+5,y,x-4,y);pg(sh(c),x+1,y-10,x+3,y-11,x+5,y,x+2,y);R(x-2,y-13,4,4,p);R(x-1,y-16,3,3,p);R(x-1,y-17,3,1,'#7a4448');L(x+d*2,y-12,x+d*5,y-16,p);P(x+d*5,y-17,k%3?'#fff0c0':'#e87868');L(x-d*2,y-11,x-d*5,y-8,p);R(x-d*5-1,y-7,2,5,sh(c,.1))};
const chapitel=(x,w,y)=>{const m=x+w/2;N(5,i=>R(x-2+i,y-1-i,w+4-i*2,1,i%2?PZ:'#6c7694'));N(7,i=>R(x+4+i*.4,y-6-i,w-8-i*.8,1,'#6c7694'));R(m,y-13,w/2-5,8,'#4c5472');R(m-2,y-11,4,5,LU);R(m-3,y-12,6,1,GR);N(14,i=>{const q=6*(1-i/14)**1.3+.6;R(m-q,y-13-i,q*2,1,'#7480a0');R(m,y-13-i,q,1,PZ)});EB(m-1,y-29,3,3,AM)};
const ladrillo=(x,y,w,h)=>{R(x,y,w,h,LA);for(let j=0;j<h;j+=3)N(w/6,i=>{const q=hs(i+x,j+y);if(q>.45)R(x+i*6+(j%2)*3,y+j,min(4,w-i*6-(j%2)*3),1,q>.75?'#dc9c7c':'#b87060')})};
const tejado=(x,w,y,h)=>{N(h,i=>{R(x,y-i,w,1,i%3?PZ:'#6c7694');for(let a=(i%6<3?0:4);a<w;a+=8)if(i%3)P(x+a,y-i,'#4c5472')});R(x,y-h,w,1,'#98a2bc')};
const mansarda=(x,y)=>{R(x,y-8,9,8,GR);R(x+2,y-6,5,6,'#6a7890');R(x+4,y-6,1,6,GR);pg('#7480a0',x-2,y-8,x+4.5,y-12,x+11,y-8)};
const portal=(x,w,f)=>{R(x,-34,w,34,'#6e5a74');R(x,-34,w,6,'#54466a');R(x,-3,w,3,'#8a7888');if(f)f(x,w);R(x-2,-36,4,36,GR);R(x+1,-36,1,36,GS);R(x-3,-37,6,3,CR);R(x-3,-3,6,3,GS)}; // soportal con dintel, como los de los costados
e.fondo=w=>{e.lu.length=0;N(6,i=>e.lu.push([334+i*6,-112+i*8,86-i*12,124-i*16,1,'18']));e.lu.push([84,-126,212,85,0,'48'],[84,-41,212,41,0,'60'],[300,-62,40,62,0,'60']); // de noche la fachada, los soportales y la estatua están iluminados
// alas de ladrillo: tres pisos de balcones y tejado de pizarra con buhardillas
Q([[0,4,0,84],[296,6,9,124]],([x,n,k,W0])=>{ladrillo(x,-113,W0,76);tejado(x,W0,-114,12);R(x,-115,W0,3,GR);R(x,-112,W0,1,sh(LS));for(let i=0;i<W0;i+=4)R(x+i,-112,2,2,GR);R(x,-41,W0,5,GR);R(x,-37,W0,1,GS);
N(n,i=>{const a=x+6+i*20;N(3,j=>{if(x&&i<2&&j===0)return;const y=-42-j*24;balcon(a,y,hs(i+k,j)>.62&&!(a>345&&j<2));if(hs(i+k,j+4)>.6)geranio(a-2,y-1,12)});if(i%2===0)mansarda(a+(x?4:8),-115)})});
dorm(374,-125,GAT[3]);
// el cuerpo pintado
R(108,-116,164,80,'#e4ac88');N(90,i=>R(108+hs(i,1)*158,-114+hs(i,2)*70,3+hs(i,3)*6,1,i%2?'#eebc98':'#d89c80'));
for(const y of [-114,-90,-66]){R(108,y,164,2,'#c87c70');for(let i=0;i<164;i+=6)P(108+i+(y%4?2:0),y+1,'#f8e0b0')}
N(3,j=>N(7,i=>{const x=117+i*22.5,y=-42-j*24;if(i<6&&!(j===2&&(i===2||i===3)))fresco(x+15.5,y-2,i+j*2+(i>2?1:0));balcon(rd(x),y,(i+j)%3===1)}));
// tejado y el escudo de piedra, que rompe la cornisa
tejado(108,164,-118,9);R(106,-119,168,3,GR);R(106,-116,168,1,GS);Q([124,150,220,246],x=>mansarda(x,-119));
R(180,-127,22,20,GR);R(198,-127,4,20,GS);pg(CR,178,-127,191,-136,204,-127);pg(GS,191,-136,204,-127,191,-127);EB(184,-124,13,14,AM);EB(186,-122,9,10,'#b04c4c');R(188,-117,5,4,CR);Q([188,190,192],x=>R(x,-119,1,3,CR));P(190,-114,'#b04c4c');
// las dos torres
for(const x of [84,270]){R(x,-122,26,86,'#d89a7c');R(x+18,-122,8,86,'#c0806c');for(let y=-122;y<-37;y+=6)for(const a of [0,23])R(x+a,y,3+(y%4?1:0),4,a?GS:GR);R(x-1,-123,28,3,GR);R(x-1,-120,28,1,GS);N(3,j=>balcon(x+9,-42-j*24,j===(x>200?0:2)));chapitel(x,26,-123)}
// soportal de arcos de granito
R(84,-41,212,41,GR);R(84,-41,212,2,CR);R(84,-39,212,1,GS);N(8,i=>{const k=rd(90+i*25.5);R(k,-24,20,24,'#6e5a74');EB(k,-35,20,20,'#6e5a74');EB(k+3,-32,14,12,'#5a4a6c');R(k,-3,20,3,'#8a7888');R(k+9,-37,3,3,CR);R(k-3,-24,3,1,GS);R(k+20,-24,3,1,GS);if(i%2){R(k+9,-31,1,4,NO);R(k+7,-27,5,6,LU);R(k+6,-28,7,1,NO);e.lu.push([k+6,-28,7,8])}});
// vidriera de la sombrerería, en los arcos 2 y 3
Q([116,141],(x,k)=>{R(x,-22,20,19,'#f0d090');R(x,-22,20,3,'#fff0c8');e.lu.push([x,-22,20,19]);N(2,j=>{R(x,-13+j*9,20,1,MA);N(3,i=>{const c=[RO,NO,AM,VE,'#8a6a90',MA][(i+j*2+k*3)%6];R(x+1+i*7,-14+j*9,6,1,c);R(x+2+i*7,-17+j*9,4,3,c)})})});
// vecinos bajo los arcos
gente(203,0,{top:'#c87c88',falda:'#8a5a78',largo:1,d:-1});gente(228,0,{top:'#6a90a8',boina:'#4a4460',pelo:'#c8c0c8'});
// ala izquierda: el bar de bocadillos
portal(2,27,x=>{R(x+2,-28,25,28,'#f0c890');R(x+2,-28,25,4,'#fff0c8');e.lu.push([x+2,-28,25,17]);gente(x+16,-5,{top:CR,pelo:'#4a3440'});R(x+2,-12,25,12,'#8a5a50');R(x+2,-12,25,1,CR);N(3,i=>{EB(x+4+i*8,-16,7,4,'#e0a058');EB(x+5+i*8,-15,5,2,CR)})});portal(31,27);portal(58,27);R(82,-36,3,36,GR);cart('CALAMARES',23,-51,'#a84850');
// ala derecha: el arco grande que baja a la calle, y más soportales
R(300,-62,40,62,GR);R(300,-62,40,2,CR);R(303,-42,34,42,'#f8e0b8');EB(303,-58,34,34,'#f8e0b8');
R(303,-34,9,34,'#d8a088');R(328,-40,9,40,'#c88a80');N(3,i=>{R(305,-30+i*9,4,5,'#8a90a8');R(331,-34+i*9,3,5,LU)});R(312,-28,16,28,'#e8c4a4');R(312,-31,16,3,PZ);N(2,i=>R(314+i*7,-24,4,6,'#8a90a8'));N(5,i=>R(309-i,-10+i*2,22+i*2,2,i%2?GS:GR));N(9,i=>{const a=PI+i*PI/8;L(320+cos(a)*17,-41+sin(a)*17,320+cos(a)*20,-41+sin(a)*20,GS)});R(299,-44,4,44,GR);R(302,-40,1,40,GS);R(337,-44,4,44,GS);dorm(323,0,GAT[0]);
portal(342,25);portal(367,25);portal(392,24);R(414,-37,6,37,GR);R(414,-37,6,3,CR);R(419,-34,1,34,GS);
aire(-24,-160,w+48,170,'#ffe4c4','10');
// Felipe III, de bronce, en su pedestal; un gorrión le hace de sombrero
{const x=380,y=-28;encima(()=>N(4,i=>EB(344+i*5,-108+i*6,74-i*10,130-i*8,'#f8dcc424')));
R(x-17,-26,34,26,GR);R(x+9,-26,8,26,GS);R(x-20,-29,40,3,CR);R(x-20,-26,40,1,GS);R(x-20,-4,40,4,GR);R(x-20,-4,40,1,CR);R(x-11,-21,16,12,'#b8aeb0');R(x-10,-20,14,10,GR);R(x-6,-17,6,1,GS);R(x-7,-14,8,1,GS);
const c='#5e7a70',l='#8caa94',o='#3e5458';L(x+17,y-27,x+22,y-20,o,3);L(x+22,y-20,x+20,y-9,o,2);
L(x+8,y-16,x+11,y-9,o,3);L(x+11,y-9,x+8,y-1,o,2);L(x-10,y-18,x-7,y-9,o,4);L(x-7,y-9,x-9,y-1,o,2);
EB(x-17,y-29,34,14,c);EB(x+4,y-31,15,17,c);EB(x-19,y-31,15,16,c);EB(x-14,y-29,26,5,l);
L(x+13,y-18,x+17,y-10,c,4);L(x+17,y-10,x+15,y-1,c,2);R(x+13,y-2,5,2,o);R(x+6,y-2,5,2,o);R(x-10,y-2,5,2,o);
L(x-14,y-19,x-21,y-14,c,4);L(x-21,y-14,x-19,y-8,c,2);R(x-21,y-8,4,2,o);
pg(c,x-18,y-24,x-6,y-28,x-9,y-41,x-17,y-43);pg(o,x-7,y-28,x-9,y-42,x-14,y-45,x-12,y-36);pg(c,x-18,y-45,x-11,y-43,x-13,y-37,x-24,y-33,x-26,y-36);L(x-18,y-42,x-25,y-35,l);R(x-15,y-47,2,4,c);P(x-19,y-41,o);L(x-24,y-35,x-3,y-36,o);
pg(c,x-6,y-30,x+5,y-30,x+4,y-46,x-4,y-46);R(x-4,y-45,3,14,l);L(x,y-31,x-6,y-20,c,4);R(x-8,y-19,5,2,o);pg(o,x+3,y-45,x+12,y-25,x+4,y-28);L(x-4,y-42,x-11,y-37,l,2);L(x-11,y-37,x-13,y-43,o);R(x-6,y-48,9,2,l);EB(x-5,y-55,7,8,c);R(x-5,y-54,2,5,l);R(x-6,y-55,9,2,o);
EB(x-4,y-60,6,4,'#a8785c');R(x-6,y-61,3,3,'#a8785c');P(x-7,y-60,AM);
for(let i=-24;i<=24;i+=4){R(x+i,-9,1,9,'#5a5870');P(x+i,-10,AM)}R(x-24,-7,49,1,'#5a5870')}
farola(260,0,42);farola(98,0,42);
aire(108,-34,180,36,'#f8dcc4','14')};
e.piso=(w,h)=>{ // losas de granito y, abajo, las cuevas de ladrillo donde se guardan quesos y aceitunas
R(0,0,w,h,'#6a4450');R(0,0,w,1,'#fffaf0');R(0,1,w,2,'#ece4dc');R(0,3,w,10,'#b4aab0');for(let x=0;x<w;x+=20){R(x,4,19,8,x%40?'#c4bab8':'#bab0b4');R(x,4,19,1,'#dcd4d0')}R(0,12,w,2,'#7a6c80');
for(let j=0;j<h/4;j++)N(w/9+1,i=>{const x=i*9-(j%2)*4;R(max(0,x),14+j*4,8,3,mix('#a8604e','#5a3848',min(.75,.15+hs(i,j)*.35+j*.012)))});
const boveda=(x,y,w0,h0,f)=>{const m=x+w0/2,b=y+w0*.35;EB(x-3,y-3,w0+6,w0*.7+6,(i,j)=>j<w0*.35+3?'#d08868':null);R(x-3,b,w0+6,h0-w0*.35+3,'#d08868');N(11,i=>{const a=PI+i*PI/10;L(m+cos(a)*w0*.5,b+sin(a)*w0*.35,m+cos(a)*(w0*.5+3),b+sin(a)*(w0*.35+3),BR)});EB(x,y,w0,w0*.7,(i,j)=>j<w0*.35?'#40304a':null);R(x,b,w0,h0-w0*.35,'#40304a');EB(m-15,y+2,30,24,'#ffc87020');EB(m-9,y+4,18,16,'#ffc87030');R(m,y,1,7,'#2c2238');EB(m-2,y+7,5,6,LU);f(x,y+h0);R(x-3,y+h0,w0+6,3,'#c8b0a0');R(x-3,y+h0,w0+6,1,CR)};
const queso=(x,y,k)=>{const c=['#e8b858','#c8784c','#f0dca8'][k%3];R(x,y-6,11,6,c);EB(x,y-7,11,4,lt(c,.35));for(let i=1;i<11;i+=3)L(x+i,y-4,x+i+1,y-1,sh(c,.35))};
const tinaja=(x,y)=>{EB(x-7,y-18,14,18,'#c88060');EB(x-6,y-16,5,11,'#e0a080');R(x-4,y-20,9,3,'#a86450');EB(x-4,y-23,9,6,'#8aa050');N(4,i=>P(x-2+i*2,y-21+i%2,'#c0d080'))};
boveda(14,19,58,28,(x,y)=>{R(x+3,y-12,20,1,MA);N(2,i=>queso(x+2+i*11,y-12,i));N(2,i=>queso(x+2+i*11,y,i+1));michi(x+40,y,{c:GAT[2],top:'#5a90a8',br:[[-8,13],[7,9]]});R(x+45,y-13,8,2,'#e8b858')});
boveda(98,19,50,28,(x,y)=>{tinaja(x+10,y);tinaja(x+39,y);raton(x+25,y,1)});boveda(172,19,58,28,(x,y)=>{N(4,i=>queso(x+4+i*13,y,i));N(3,i=>queso(x+10+i*13,y-7,i+1));queso(x+44,y-14,2);dorm(x+24,y-14,GAT[3])});
boveda(256,19,50,28,(x,y)=>{gente(x+18,y,{top:VE,del:CR,pelo:'#c8c0c8',br:[[-5,12],[9,9]]});EB(x+26,y-15,5,5,'#8aa050');tinaja(x+39,y)});boveda(330,19,66,28,(x,y)=>{R(x+3,y-13,60,1,MA);N(5,i=>queso(x+4+i*12,y-13,i+2));N(3,i=>queso(x+4+i*12,y,i));raton(x+50,y,-1)});
Q([[40,0],[150,1],[262,0],[372,1]],([m,k])=>boveda(m-24,60,48,30,(x,y)=>{if(k){R(x+6,y-9,24,2,MA);R(x+8,y-7,2,7,MA);R(x+26,y-7,2,7,MA);raton(x+14,y-9,1);raton(x+24,y-9,-1);queso(x+34,y,0)}else{tinaja(x+12,y);queso(x+24,y,0);queso(x+27,y-7,1);queso(x+36,y,2)}}))};
// caricaturista: dibuja sin parar; en la hoja, el cliente con orejas enormes
const artista=n=>memo('art'+n,()=>draw(76,36,()=>{L(30,8,24,34,MA);L(36,8,41,34,MA);L(33,6,33,34,sh(MA));R(23,6,20,18,'#e8dcc8');R(24,7,18,16,'#fffaf0');pg('#e8954a',27,15,26,8,31,13);pg('#e8954a',34,13,40,8,38,15);EB(27,12,12,9,'#e8954a');P(31,15,INK);P(35,15,INK);R(31,18,4,1,'#a84850');
gente(12,34,{top:'#7a5a90',boina:'#a84850',pelo:'#4a3440',br:[[-5,14],n?[9,6]:[10,9]]});L(23,n?20:23,26,n?17:20,INK);EB(5,20,6,4,'#c89868');P(7,21,RO);P(9,21,AZ);
R(54,26,14,2,MA);R(56,28,2,6,MA);R(64,28,2,6,MA);michi(61,26,{c:GAT[0],sit:1,d:-1,top:TE});R(56,15,10,1,RO)}));
const burbujero=n=>memo('bur'+n,()=>draw(30,34,()=>{gente(10,32,{sk:SKINS[2],top:AM,bot:'#6a5a90',hat:'#c86858',br:[[7,5-n],[10,8+n]]});L(17,16-n,24,6-n*2,MA);L(20,20+n,27,13+n,MA);L(24,6-n*2,27,13+n,'#b8e8f0')}));
const pompa=r=>memo('pom'+r,()=>draw(r*2,r*2,()=>{EB(0,0,r*2,r*2,'#d8f4ff70');EB(1,1,r*2-2,r*2-2,'#a8d8f030');R(rd(r*.5),rd(r*.4),2,1,'#ffffff');R(rd(r*1.4),rd(r*1.4),1,1,'#ffb0d8')}));
const palo=n=>memo('pal'+n,()=>draw(32,12,()=>{paloma(8,11,1,n);paloma(23,11,-1,1-n)}));
const riega=n=>memo('rie'+n,()=>draw(22,16,()=>{gente(8,22,{top:'#c880a0',pelo:'#d8d0d8',br:[[-3,12],[8,9+n]]});R(14,8+n,5,4,TE);L(18,9+n,21,7+n,TE)}));
e.vivo=(w,t)=>{D(artista(fl(t*4)%2),150,-34);D(burbujero(fl(t*1.4)%2),266,-32);D(palo(fl(t*2.6)%2),226,-10);
N(5,i=>{const u=(t*.17+i*.2)%1,r=[4,3,5,3,4][i];D(pompa(r),293+u*26+4*sin(t+i*2)-r,-22-u*66-r)});
D(riega(fl(t*1.5)%2),25,-82);N(3,i=>{const u=(t*1.3+i/3)%1;R(47+i%2,-75+u*8,1,2,'#c8ecf8')});
N(3,i=>{const a=t*(.5+i*.1)+i*2,x=rd(196+cos(a)*(120+i*20)),y=rd(-137+sin(a*2)*6),f=sin(t*11+i)>0;R(x-3,y+(f?0:-1),3,1,'#4a4468');R(x+1,y+(f?0:-1),3,1,'#4a4468');R(x-1,y,3,1,'#4a4468')})};
e.piezas=[{x:18,f:()=>S(64,51,()=>{ // el puesto de sellos: mesa con álbumes y vitrina
R(2,27,60,24,'#2f78a8');R(2,27,60,3,'#6ac0e0');R(54,30,8,21,'#1f5a88');N(3,i=>{R(6+i*16,33,13,14,'#fff6e0');for(let k=0;k<13;k+=2){P(6+i*16+k,33,'#2f78a8');P(6+i*16+k,46,'#2f78a8')}R(8+i*16,35,9,10,['#f0605c','#50b888','#f8b838'][i])});
EB(10,37,6,6,CREAM);R(12,36,2,2,CREAM);pg(CREAM,25,44,29,37,33,44);R(41,39,7,3,CREAM);R(43,37,3,2,CREAM);
R(30,3,31,21,'#8a4a34');R(32,5,27,17,'#fff2d8');N(8,i=>{const x=33+(i%4)*7,y=6+fl(i/4)*8;R(x,y,5,6,['#e85a78','#4a90d8','#f8b838','#58b878','#a878d0','#f08a48','#40b0b0','#d04848'][i]);R(x+1,y+2,2,2,CREAM)});R(59,3,2,21,'#5a2c28');
R(6,18,16,6,'#d84a58');R(6,18,16,1,'#ff9aa0');R(8,20,13,3,CREAM);tabla(0,24,64);tabla(28,0,36)}),pl:[[0,64,27],[28,64,51]]}];
const queR=()=>memo('queR',()=>giro(8,(u,v,r)=>r>46?((Math.atan2(v,u)/PI*8+16)%2<1?'#7a3c20':'#a85a2c'):u>1&&v>-u*.7&&v<u*.35?'#7a4420':r>38?'#fff0a8':hs(rd(u),rd(v))>.9?'#e0a030':'#ffd658'));
e.obst=[
{b:'st',x:106,f:()=>S(16,17,()=>{ // balde de las burbujas, con su aro
L(9,8,12,4,'#ff8a30',2);EB(9,0,7,7,'#ff8a30');EB(11,2,3,3,'#c8f4ff');pg('#2f80f0',0,7,15,7,13,17,2,17);pg('#80c0ff',1,7,5,7,6,17,3,17);R(0,7,15,2,'#1c4ca8');R(2,12,12,2,'#ffe060');EB(1,5,6,4,'#f0fcff');EB(5,6,5,3,'#f0fcff')})},
{b:'rl',n:8,fps:10,v:32,x:236,f:i=>queR()[i]}, // un queso manchego se escapó de la cueva
{b:'hg',x:326,y:[7,7],hb:[13,16],f:()=>S(16,84,()=>{ // farol de soportal
EB(4,0,9,9,'#ffc838');EB(6,2,5,5,'#5a4a78');R(7,9,2,53,'#5a4a78');R(5,60,6,3,'#ffc838');pg('#30406a',1,68,4,62,12,62,15,68);R(1,68,14,2,'#ffc838');pg('#fff0a0',2,70,14,70,12,80,4,80);R(7,70,2,10,'#ff9a30');R(2,70,1,4,'#30406a');R(13,70,1,4,'#30406a');R(4,80,8,2,'#30406a');R(7,82,2,2,'#ffc838')})}];
viste('plazamayor',e);
}

/* ---------- Atocha: la nave vieja de hierro y vidrio, con la selva adentro, el reloj, los viajeros y las tortugas ---------- */
{
const e={w:400,osc:.38,lu:[[184,-114,32,32,1],[24,-64,48,22]],halo:[[200,-98,34,'#ffe0a0'],[48,-52,30,'#ffd080'],[110,-34,40,'#ffd890'],[300,-34,44,'#ffd890']],LB:[[90,-30,'#ffe0a0'],[272,-30,'#ffe0a0'],[374,-30,'#ffe0a0']]};
const FE='#56687c',FL='#8a9cac',cur=(x,m,a,b)=>{const u=min(1,abs(x-200)/m);return b-(b-a)*(1-u**2.3)}; // la curva de la nave
// palmera: tronco con anillos y hojas en arco con sus flecos. k: cuánto aire tiene delante
const palma=(x,y,h,r,k=0,o=0)=>{const v=c=>mix(c,'#d8e4d0',k),c1=v('#4c8058'),c2=v('#6a9c5c'),c3=v('#a0bc6c'),X=x+rd(h*.05)*(o?-1:1);N(h,j=>{const a=x+(X-x)*j/h,w=j<4?5:3;R(a-w/2,y-j,w,1,v(j%4?'#a07c64':'#7c5c58'));P(a-w/2,y-j,v('#c4a07c'))});
const T=y-h;Q([[-.75,.75],[.8,.7],[-1,.3],[1,.28],[-1,-.12],[1,-.14],[-.72,-.42],[.7,-.46],[-.3,-.62],[.34,-.6]],([a,b],i)=>{const n=rd(r*1.1),c=[c1,c1,c1,c2,c2,c1,c2,c2,c3,c2][i];for(let q=2;q<=n;q++){const u=q/n,px=X+a*r*u,py=T+b*r*u-r*.42*sin(u*PI)*(b>-.2?1:.5)+u*u*r*.22,l=r*.3*sin(min(1,u*1.15+.1)*PI*.88)+1;L(px,py,px-Math.sign(a)*2,py+l,q%2?c:mix(c,c1,.5));P(px,py-1,lt(c,.3))}});EB(X-3,T-2,6,5,v('#8a6450'));N(3,i=>EB(X-4+i*3,T+1+i%2,3,4,v(i%2?'#e0a050':'#d08848')))};
// hojas grandes del sotobosque
const banano=(x,y,h,k=0)=>{const v=c=>mix(c,'#d8e4d0',k);Q([[-.7,-.8],[.7,-.85],[-.35,-1.05],[.3,-1.1],[-1,-.45],[1,-.5]],([a,b],i)=>{const X=x+a*h*.62,Y=y+b*h,c=v(['#5a9460','#74a860','#8abc68','#64a064','#4c8458','#5c9058'][i]),mx=(x+X)/2+a*3,my=(y+Y)/2-h*.12,w=h*.13+1;pg(c,x,y,mx-w,my+1,X,Y,mx+w,my+2);tl(v('#b8d890'),1,x,y,mx,my+1,X,Y);N(3,j=>P(mx+(j-1)*2,my+j*2-1,v('#3c7050')))})};
const helecho=(x,y,r,c='#6aa060')=>N(9,i=>{const a=PI+(i+.5)*PI/9;tl(i%2?c:sh(c,.2),1,x,y,x+cos(a)*r*.6,y+sin(a)*r*.8,x+cos(a)*r,y+sin(a)*r*.45)});
const mata=(x,y,r,s)=>{EB(x-r,y-r,r*2,r*1.3,'#4a7c58');EB(x-r*.8,y-r*1.1,r*1.3,r*.8,'#62965c');N(r*1.6,i=>R(x-r*.8+hs(i,s)*r*1.6,y-r+hs(i,s+1)*r*.9,2,1,i%3?'#84b068':'#3c6c50'))};
const ave=(x,y)=>{L(x-3,y,x-7,y-13,'#5a9058');pg('#f08a48',x-7,y-13,x-1,y-16,x-2,y-13);pg('#f8c050',x-6,y-14,x-3,y-19,x-3,y-14);L(x-7,y-13,x+2,y-14,'#5a78b8')}; // flor ave del paraíso
const tortu=(x,y,d)=>{EB(x-5,y-7,10,8,'#6a8a50');EB(x-3,y-7,6,4,'#9ab068');R(x-5,y-2,10,1,'#d8c080');R(d>0?x+4:x-7,y-5,3,3,'#8aa860');P(x+d*6,y-4,INK);};
const maleta=(x,y,w,h,c)=>{R(x,y-h,w,h-1,c);R(x,y-h,w,1,lt(c,.35));R(x+w-2,y-h+1,2,h-2,sh(c,.3));for(let i=3;i<w-2;i+=3)R(x+i,y-h+2,1,h-4,sh(c,.18));R(x+1,y-1,2,1,NO);R(x+w-3,y-1,2,1,NO);R(x+w/2-2,y-h-5,1,5,NO);R(x+w/2+1,y-h-5,1,5,NO);R(x+w/2-2,y-h-6,4,1,NO)};
e.fondo=w=>{
// el gran ventanal: vidrio que deja ver el cielo, montantes y anillos de hierro
for(let x=12;x<388;x++){const T=rd(cur(x,190,-146,-70));R(x,T,1,-T-56,(x+fl(T/3))%23<3?'#f4fcff78':'#d4e8ec5c')}
for(let i=1;i<18;i++){const x=12+i*21,T=cur(x,190,-146,-70);R(x,T,i%3?1:2,-56-T,FE+(i%3?'b0':''))}
Q([[-126,150,-62],[-104,118,-58]],([a,m,b])=>{for(let x=200-m;x<=200+m;x++)R(x,rd(cur(x,m,a,b)),1,2,x%7?FE:FL)});
for(let x=8;x<392;x++){const T=rd(cur(x,192,-149,-73));R(x,T,1,7,FE);R(x,T,1,1,'#c4d0d8');R(x,T+4,1,1,FL);if(x%8===0)R(x,T+5,2,1,'#3e4c64');if(x%21===12)R(x,T-1,3,2,FL)}
// muro de ladrillo con arcos, al fondo del jardín
R(8,-58,384,58,'#d8a48c');for(let j=0;j<18;j++)N(48,i=>{if(hs(i,j)>.5)R(10+i*8+j%2*4,-52+j*3,5,1,hs(i,j+3)>.5?'#e4b89c':'#c89080')});R(8,-60,384,4,GR);R(8,-60,384,1,CR);R(8,-56,384,1,GS);
N(9,i=>{const x=20+i*42;R(x-3,-38,28,38,'#e8dcd0');EB(x-3,-52,28,28,'#e8dcd0');R(x,-38,22,38,'#a8b8b4');EB(x,-49,22,22,'#a8b8b4');R(x+10,-49,1,49,'#e8dcd0');R(x,-36,22,1,'#e8dcd0');R(x+9,-54,4,5,CR)});
aire(8,-62,384,62,'#e8f0dc','1e');
// selva de atrás, con aire
Q([[34,70],[86,58],[150,50],[262,54],[330,60],[372,74]],([x,h],i)=>palma(x,-6,h,20,.32,i%2));
Q([24,70,128,176,226,282,322,366],(x,i)=>banano(x,-6,30+i%3*7,.2));
// el reloj de la estación, sobre la viga
R(176,-68,48,3,FE);R(176,-68,48,1,FL);for(const x of [188,210])R(x,-86,2,18,FE);EB(181,-117,38,38,FE);EB(183,-115,34,34,'#e0c078');EB(185,-113,30,30,'#fffaf0');N(12,i=>{const a=i*PI/6,x=200+cos(a)*12.4,y=-98+sin(a)*12.4;R(x-.5,y-.5,i%3?1:2,i%3?1:2,NO)});R(197,-121,6,4,FE);cart('ATOCHA',200,-65,'#4a6a84');
// panel de salidas
R(22,-66,52,26,'#3c3a58');R(22,-66,52,1,FL);R(30,-76,1,10,FE);R(66,-76,1,10,FE);
// palmeras altas y sotobosque
palma(128,-4,92,30,.02);palma(294,-4,96,31,.02,1);palma(92,-4,66,18,.04);palma(346,-4,70,25,.1);palma(244,-4,58,20,.12);
Q([[72,30],[104,38],[136,24],[252,26],[274,36],[318,38],[340,28],[370,32],[24,26],[52,22]],([x,h])=>banano(x,-4,h));
Q([[36,8],[60,9],[84,10],[104,9],[124,11],[134,8],[248,8],[258,9],[280,10],[306,9],[330,8],[352,10],[378,8]],([x,r],i)=>mata(x,-3,r,i));ave(118,-10);helecho(96,-7,13);helecho(262,-6,12,'#78ac64');helecho(338,-8,11,'#78ac64');
// la baranda baja del jardín
R(76,-5,310,5,GR);R(76,-5,310,1,CR);R(76,-1,310,1,GS);
// estanque de las tortugas, con rocas y nenúfares
R(142,-14,100,10,'#5a9a98');R(142,-14,100,2,'#a8d8cc');N(18,i=>R(145+hs(i,5)*88,-11+hs(i,6)*5,4+hs(i,7)*6,1,i%3?'#8cc8bc':'#3e7c84'));EB(158,-22,30,16,'#a89ca0');EB(160,-22,20,8,'#c8bcb8');EB(204,-19,22,13,'#988c98');EB(206,-19,14,6,'#bcb0b0');R(142,-6,100,4,'#5a9a98');EB(188,-10,10,4,'#78b060');EB(226,-9,11,4,'#8abc68');EB(230,-12,4,4,'#f0a8c0');EB(147,-9,9,4,'#78b060');
tortu(172,-20,-1);tortu(172,-26,1);tortu(212,-17,1);R(138,-4,108,4,GR);R(138,-4,108,1,CR);
for(const x of [90,272,374]){R(x,-32,2,28,NO);EB(x-2,-36,6,6,LU)}
// viajeros
gente(20,0,{top:RO,pelo:'#c86a4a',largo:1});maleta(26,0,9,12,'#5a88b8');gente(44,0,{top:'#7a88a8',hat:'#8a6a58',pelo:'#c8c0c8',br:[[-4,13],[7,9]]});R(50,-14,7,5,CR);
R(94,-9,34,3,MA);R(94,-9,34,1,'#d8a878');R(97,-6,2,6,NO);R(123,-6,2,6,NO);gente(102,-0,{sit:1,top:'#c878a0',largo:1});michi(118,-8,{c:GAT[4],sit:1,top:AZ,zz:1});
gente(256,0,{ch:1,top:AM,d:-1,br:[[-7,5],[4,10]]});gente(268,0,{top:TE,pelo:'#3a2a34',sk:SKINS[2],d:-1});maleta(355,0,9,13,'#d88a48');gente(368,0,{top:'#8a70a8',falda:'#5a5a84',largo:1,d:-1,br:[[-7,12],[4,14]]});
aire(-24,-60,w+48,62,'#f0f4d8','0a');
// pilares de ladrillo y granito que cierran la nave
for(const x of [0,384]){R(x,-84,16,84,LA);for(let j=0;j<26;j++)N(2,i=>{if(hs(i+x,j)>.4)R(x+1+i*7+j%2*2,-80+j*3,5,1,hs(i+x,j+5)>.5?'#dc9c7c':'#b87060')});for(let y=-80;y<0;y+=10){R(x,y,x?3:4,6,GR);R(x+(x?12:13),y,x?4:3,6,x?GS:GR)}R(x-(x?1:0),-88,17,4,GR);R(x-(x?1:0),-88,17,1,CR);R(x+3,-95,10,7,GR);R(x+10,-95,3,7,GS);EB(x+5,-101,6,7,GR);R(x,-5,16,5,GR);R(x,-5,16,1,CR)}
};
e.piso=(w,h)=>{ // mármol, y abajo: el agua de las tortugas en corte, raíces, la bomba de riego y los objetos perdidos
R(0,0,w,h,'#6a5058');R(0,0,w,1,'#fffaf0');R(0,1,w,2,'#e8e4dc');R(0,3,w,9,'#b8b4b0');for(let x=0;x<w;x+=16){R(x,4,15,7,x%32?'#c8c4bc':'#a8b0ac');R(x,4,15,1,'#e0dcd4')}R(0,11,w,2,'#7a7480');
for(let y=13;y<h;y++)for(let x=0;x<w;x+=2){const v=y+3*sin(x*.05)+2*sin(x*.13);if(v%15<1.2)R(x,y,2,1,'#7c5e60')}N(130,i=>R(hs(i,21)*w,15+hs(i,22)*(h-20),2+hs(i,23)*3,1,i%3?'#80645f':'#54404c'));
N(26,i=>{const x=(i*53)%w;if(x>120&&x<272)return;let X=x,y=13;N(4,j=>{const a=X+(hs(i,j)-.5)*12,b=y+5+hs(i,j+4)*6;L(X,y,a,b,j<2?'#a88468':'#8a6c60');X=a;y=b})});
const cuarto=(x,y,a,b,c)=>{R(x-2,y-2,a+4,b+4,'#a89094');R(x-2,y-2,a+4,1,'#d0b8b4');R(x,y,a,b,c)};
// agua en corte
R(130,13,140,46,'#a89ca0');N(24,i=>EB(128+hs(i,31)*138,14+hs(i,32)*42,9,6,i%2?'#bcb0b0':'#90848e'));R(136,13,128,38,'#4a9098');R(136,13,128,4,'#8cc8c0');R(136,30,128,21,'#3a7888');for(let i=0;i<4;i++)pg('#a0dcd020',150+i*30,13,160+i*30,13,146+i*30,51,132+i*30,51);N(14,i=>EB(136+i*9,47+hs(i,3)*2,9,6,i%2?'#8a8890':'#a09a9c'));N(7,i=>{const x=142+i*19;L(x,50,x+2,42-i%3*3,'#5aa070');L(x+3,50,x+1,44,'#4a8a64')});
EB(158,24,15,9,'#6a9a5c');EB(161,24,9,5,'#a8c078');EB(151,26,7,5,'#a8c070');P(152,27,INK);L(159,31,154,36,'#a8c070',2);L(169,31,174,35,'#a8c070',2);L(160,24,157,21,'#a8c070',2);
Q([[200,28,'#f09050'],[224,37,'#f4e6d0'],[240,24,'#f0b850']],([x,y,c])=>{EB(x,y,13,6,c);pg(c,x+11,y+3,x+17,y-1,x+17,y+7);P(x+2,y+2,INK);R(x+5,y+1,3,2,lt(c,.4))});
// cuartito de la bomba
cuarto(24,19,78,30,'#4c465e');EB(30,27,22,22,'#5a90a8');EB(33,29,10,9,'#8cc0cc');R(24,46,78,3,'#8a7a80');EB(36,33,10,10,CR);L(41,38,44,35,RO);tl('#c88058',3,52,38,62,38,62,24,102,24,130,24);michi(78,46,{c:GAT[2],top:RO,d:-1,br:[[-12,9],[6,14]]});R(63,33,5,5,AM);EB(90,21,6,6,LU);
// semillero de los topos
cuarto(296,19,82,30,'#4c465e');EB(332,20,10,8,LU);R(300,37,34,3,MA);N(5,i=>{R(301+i*7,33,5,4,'#c87858');L(303+i*7,33,303+i*7,29,'#8ac060');R(301+i*7,28,2,2,'#a8d870');R(304+i*7,29,2,2,'#8ac060')});R(296,46,82,3,'#8a7a80');Q([[346,1],[364,-1]],([x,d])=>{EB(x-6,32,13,15,'#7a6478');EB(x+d*3-3,36,6,5,'#f0a8a8');P(x+d*1-1,35,INK);P(x+d*4,34,INK);R(x+d*6-1,42,3,2,'#f0b8a8')});EB(352,40,6,6,TE);
// objetos perdidos
cuarto(40,66,130,36,'#4a3c56');EB(100,68,10,8,LU);R(44,82,122,2,MA);R(40,99,130,3,'#8a7a80');N(7,i=>maleta(48+i*17,82,11,8+i%3,[RO,TE,AM,'#8a70b0','#d88a48',VE,AZ][i]));N(3,i=>maleta(48+i*15,99,12,10,[AM,AZ,RO][i]));L(98,98,106,86,'#c8b0a0');pg('#d86a88',100,94,112,90,104,84);dorm(132,99,GAT[0]);R(150,90,12,9,'#c8a070');EB(152,86,8,5,'#a87850');
cuarto(236,66,120,36,'#4a3c56');EB(292,68,10,8,LU);R(236,99,120,3,'#8a7a80');N(6,i=>{const x=244+i*12;EB(x,92,8,7,'#a87850');P(x+2,94,BR);if(i%2){L(x+4,92,x+3,84,'#6aa060');L(x+3,86,x-1,82,'#8ac060');L(x+3,86,x+7,82,'#8ac060')}});raton(330,99,-1);raton(344,99,-1);R(316,93,8,6,AM)};
const brazos=n=>memo('rel'+n,()=>draw(28,28,()=>{const a=n*PI/6-PI/2;L(14,14,14+cos(a)*10,14+sin(a)*10,NO,1);L(14,14,14+cos(a/12-1)*6,14+sin(a/12-1)*6,NO,2);R(13,13,3,3,RO)}));
const panel=n=>memo('pan'+n,()=>draw(44,18,()=>N(4,i=>{const q=(n+i*2)%5;R(0,i*5,14-q%3*2,2,'#ffc860');R(20,i*5,8,2,'#f0ecd8');R(34,i*5,q%2?8:5,2,i%2?'#80e0a0':'#ff9080')})));
const niebla=n=>memo('nie'+n,()=>draw(46,30,()=>N(16,i=>{const u=((i/16+n/6)%1),r=3+u*9,x=4+u*28+hs(i,2)*6,y=8+hs(i,3)*8+u*6;EB(x-r/2,y-r/3,r,r*.66,u<.4?'#ffffff50':u<.75?'#f4fcf834':'#f0f8f41c')})));
const jardinera=n=>memo('jar'+n,()=>draw(30,54,()=>{L(8,26,3,53,MA);L(15,26,20,53,MA);for(let y=30;y<52;y+=6)L(8-(y-26)*.18,y,15+(y-26)*.18,y,'#c89868');R(6,25,12,2,'#c89868');gente(12,26,{top:VE,bot:'#5a6a90',pelo:'#8a4a3a',largo:1,del:CR,br:[[-4,13],[8,4+n]]});L(20,8+n,25,4+n*2,'#a8b0c0');L(20,8+n,26,8,'#a8b0c0')}));
const nada=n=>memo('nad'+n,()=>draw(16,9,()=>{EB(4,1,10,6,'#6a8a50');EB(6,1,6,3,'#9ab068');R(0,3,5,3,'#8aa860');P(1,4,INK);R(n?6:4,6,3,2,'#8aa860');R(n?12:10,6,3,2,'#8aa860')}));
const cotorra=n=>memo('cot'+n,()=>draw(14,12,()=>{EB(3,4,8,6,'#5ab860');EB(1,2,6,6,'#68c86c');P(3,4,INK);R(0,5,2,2,'#e8a868');L(10,8,13,11,'#3f8c50',1);if(n)pg('#3f9c58',5,5,9,0,11,5);else R(6,6,5,3,'#3f9c58')}));
e.vivo=(w,t)=>{D(brazos(fl(t*2)%12),186,-112);
D(panel(fl(t*1.2)%5),26,-62);
Q([[86,-40],[140,-58],[250,-52],[356,-62]],([x,y],i)=>D(niebla((fl(t*5)+i)%6),x,y));
D(jardinera(fl(t*3)%2),214,-57);D(nada(fl(t*3)%2),150+20*sin(t*.4),-13);
D(cotorra(0),104,-104);D(cotorra(fl(t*9)%2),rd(200+cos(t*.6)*84),rd(-128+sin(t*1.3)*7))};
e.piezas=[{x:300,f:()=>S(62,54,()=>{ // carro de equipaje con baúl y valijas
R(2,30,56,17,'#d8503c');R(2,30,56,2,'#ff9078');R(2,45,56,2,'#8a2c30');for(const x of [10,42]){R(x,30,5,17,'#ffc850');R(x+1,36,3,4,'#8a5a28')}EB(20,33,9,9,'#fff0d0');EB(22,35,5,5,'#3a9a68');R(31,34,9,7,'#4aa0d8');pg(CREAM,32,41,36,36,39,41);
for(const x of [6,44]){EB(x,46,9,9,'#4a4468');EB(x+3,49,3,3,'#ffc850')}R(0,45,62,2,'#ffc850');
R(26,3,32,23,'#2f9a90');R(26,3,32,2,'#80dcd0');R(52,5,6,21,'#1f6a70');for(const x of [31,48]){R(x,3,3,23,'#ffe0a0')}R(37,10,9,8,'#fff0d0');EB(39,11,5,6,'#e86058');
R(4,18,18,8,'#8a60c8');R(4,18,18,1,'#c8a8f0');R(10,15,6,3,'#5a3a90');R(12,18,1,8,'#ffd860');tabla(0,26,62);tabla(24,0,36)}),pl:[[0,62,28],[24,60,54]]}];
e.obst=[
{b:'st',x:92,f:()=>S(20,15,()=>{ // regadera
EB(5,4,12,11,'#ffc428');R(5,6,12,8,'#ffc428');R(5,6,2,8,'#fff0a0');R(14,6,3,8,'#e08a20');R(5,13,12,2,'#c86a18');tl('#ffc428',2,6,10,2,5,1,3);R(0,1,4,3,'#ff7a38');tl('#e08a20',2,9,4,12,1,18,3,18,9);R(9,8,4,4,'#38a868');P(10,9,CREAM)})},
{b:'wk',n:2,fps:4,v:20,hb:[15,10],x:228,f:i=>S(20,12,()=>{ // tortuga que se fue del estanque, con pañuelito
EB(4,0,14,13,'#28a860');R(4,8,14,1,'#ffe070');EB(7,1,5,4,'#90e078');EB(12,3,4,4,'#90e078');EB(6,5,3,3,'#90e078');EB(0,3,7,7,'#b8e868');R(1,5,1,2,INK);R(0,8,3,1,'#5a9838');R(4,7,2,3,'#ff5a68');for(const [x,k] of [[6,i],[13,1-i]])R(x-k,9,4,k?2:3,'#b8e868');P(18,8,'#b8e868')})},
{b:'hg',x:266,y:[7,7],hb:[17,14],f:()=>S(24,92,()=>{ // canasto de helecho colgado de la nave
EB(8,0,9,9,'#ff9a50');EB(10,2,5,5,'#6a5080');R(11,9,2,53,'#6a5080');L(12,60,4,78,'#6a5080');L(12,60,20,78,'#6a5080');Q([[1,82],[3,74],[7,67],[12,64],[17,67],[21,74],[23,82]],([a,b],i)=>{tl(i%2?'#58d870':'#28a850',3,12,79,(12+a)/2,b/2+37,a,b)});pg('#f8f0dc',4,79,21,79,18,91,7,91);R(3,78,19,3,'#ff8a3c');R(6,84,13,3,'#e8504c')})}];
viste('atocha',e);
}

/* ---------- el metro en corte: arriba la vereda, abajo el andén de azulejo con filetes, la estación vieja a oscuras y la escalera mecánica ---------- */
{
const K1=20,K2=200,KW=110,B1='#2f6a9c',e={w:400,osc:.3,cintas:[[K1,KW,1.5],[K2,KW,.7]],lu:[[12,-100,168,96],[240,-108,86,104],[328,-104,66,100]],halo:[[60,-66,36,'#ffe8c0'],[130,-66,36,'#ffe8c0'],[286,-60,46,'#ffe8c0'],[362,-60,40,'#ffe8c0']],LB:[[12,-135,'#ffe0a0'],[222,-135,'#ffe0a0'],[386,-135,'#ffe0a0']]};
// azulejo blanco biselado
const azul=(x,y,w,h)=>{R(x,y,w,h,'#d0ccd4');for(let j=0;j<h;j+=4)for(let i=-(j/4%2)*4;i<w;i+=8){const a=max(0,i),b=min(w,i+7);if(b<=a)continue;R(x+a,y+j,b-a,min(3,h-j),hs(i+x,j+y)>.8?'#e4dce0':'#f0ece8');R(x+a,y+j,b-a,1,'#fffcf4')}};
const LINEAS=[[RO,10,30,24,30,34,20,54,20],['#4a90c8',14,8,14,24,26,36,50,36],[AM,8,18,30,18,42,30,56,30],[VE,20,40,20,14,32,6,52,6],['#9a70b8',40,6,40,26,30,42]];
e.fondo=w=>{
// la calle: vereda de granito, árboles, vecinos y la boca de hierro con su baranda
R(0,-112,w,112,'#5c4a60');
for(const [x,r] of [[52,13],[172,12],[350,13]]){R(x-1,-130,3,18,'#7a5a58');N(7,i=>{const a=i*.9;EB(x+cos(a)*r*.6-r*.55,-137+sin(a)*r*.3-r*.4,r*1.1,r*.8,i<3?'#5a8a5c':i<5?'#74a464':'#94bc70')})}
for(const x of [12,222,386])farola(x,-112,20);
gente(84,-112,{top:RO,falda:'#8a5070',largo:1});gente(96,-112,{ch:1,top:AM});gente(134,-112,{top:'#7a88b0',boina:'#5a5068',pelo:'#c8c0c8',d:-1});R(146,-115,7,3,'#c88a58');EB(151,-119,5,5,'#c88a58');L(140,-119,147,-115,NO);gente(200,-112,{top:TE,sk:SKINS[2],pelo:'#3a2a34'});
R(28,-122,3,10,AM);R(26,-126,9,10,AM);R(26,-126,9,2,'#ffdc80');R(28,-122,5,1,NO); // buzón amarillo
R(0,-112,238,8,GS);R(328,-112,72,8,GS);R(0,-112,238,2,CR);R(328,-112,72,2,CR);for(let x=0;x<w;x+=14)if(x<230||x>330)R(x,-109,1,5,'#8a7c90');
R(236,-104,3,10,GS);for(let x=238;x<=330;x+=4)R(x,-121,1,9,'#4a6a64');R(238,-122,92,2,'#5c8478');for(const x of [237,328]){R(x,-125,3,13,'#4a6a64');EB(x-1,-128,5,4,LU)}cart('METRO',284,-138,'#c04850');for(const x of [272,296])R(x,-126,1,5,'#4a6a64');
// andén: bóveda rebajada de azulejo, cenefa azul y ocre
azul(12,-102,168,102);for(let x=12;x<180;x++){const u=(x-96)/84,T=rd(-100+22*abs(u)**2.6);R(x,-104,1,T+104,'#5c4a60');R(x,T,1,2,B1);R(x,T+3,1,1,AM)}
for(const y of [-72,-10]){R(12,y,168,3,B1);R(12,y+4,168,1,AM);for(let x=14;x<178;x+=6)R(x,y+1,3,1,'#a8d0e4')}
Q([60,130],x=>{R(x-14,-92,28,3,'#fffbe8');R(x-14,-89,28,1,AM);R(x-9,-95,1,3,NO);R(x+8,-95,1,3,NO)});
Q([[34,'SOL'],[130,'SALIDA']],([x,s])=>{R(x-2,-69,34,14,B1);R(x,-67,30,10,'#fff8e8');txt(s,x+15,-65,B1,1,.5)});
R(74,-66,46,26,AM);R(76,-64,42,22,'#8cc8dc');R(76,-50,42,8,VE);EB(88,-60,18,16,'#fff0c0');EB(80,-54,14,9,'#5a9060');EB(100,-55,16,10,'#74a864');pg('#f0ece8',84,-46,88,-52,106,-52,110,-46); // afiche del parque
R(12,-24,168,24,'#3c3450');R(12,-7,168,2,'#8a7c90');R(12,-14,168,1,'#6c6080');for(let x=14;x<178;x+=8)R(x,-5,5,5,'#5a4a5c');
// pilar y la estación vieja, a oscuras detrás de su arco
Q([[0,12],[180,10],[232,8],[392,8]],([x,n])=>{azul(x,-104,n,104);R(x+n-2,-104,2,104,'#b8b0c0');R(x,-60,n,3,B1);R(x,-56,n,1,AM);R(x,-6,n,6,GS);R(x,-104,n,3,GR)});
azul(190,-104,42,104);R(190,-104,42,3,GR);EB(191,-80,40,40,B1);R(191,-60,40,60,B1);EB(194,-77,34,36,'#2c2648');R(194,-59,34,59,'#2c2648');for(let y=-56;y<-24;y+=4)for(let x=196;x<226;x+=8)R(x+(y/4%2?3:0),y,6,3,'#3a345a');R(196,-50,30,9,'#4a4a70');R(200,-47,9,3,'#6a6890');R(212,-47,6,3,'#6a6890');R(194,-23,34,2,'#5a5478');R(194,-21,34,21,'#241e3c');
Q([[202,GAT[1]],[219,'#6a5a68']],([x,c])=>{michi(x,-23,{c,sit:1});for(const a of [-1,5])R(x+a,-35,2,2,'#ffe86a')});raton(212,-14,1);R(206,-14,14,1,'#5a5478');R(193,-10,36,1,AM);for(const x of [193,210,227]){R(x,-14,2,14,RO);R(x,-10,2,4,CR)} // valla
// hueco de la escalera mecánica: baja de la calle al andén
R(240,-104,88,104,'#e4dcdc');azul(240,-70,88,70);pg('#fff8e0',240,-104,328,-104,328,-96,250,-104);for(let i=0;i<5;i++)pg('#fff4c838',252+i*10,-104,258+i*10,-104,286+i*10,-10,274+i*10,-10);
for(let x=240;x<328;x++){const T=rd(-101+clamp(x-244,0,78)*1.15);R(x,T+10,1,max(0,-T-10),x%9?'#b4acc0':'#9a92ac');R(x,T+9,1,2,B1)}
// tramo final: plano de líneas sobre el azulejo
azul(328,-104,64,104);R(328,-104,64,3,GR);R(328,-14,64,3,B1);R(328,-10,64,1,AM);
R(329,-100,62,44,B1);R(330,-99,60,42,'#fffaf0');Q(LINEAS,([c,...l])=>{tl(c,2,...l.map((v,i)=>i%2?v-98:v*.92+331));for(let i=0;i<l.length;i+=2)R(l[i]*.92+329,l[i+1]-100,3,3,NO),P(l[i]*.92+330,l[i+1]-99,'#ffffff')});
aire(12,-60,168,60,'#d8e0ec','18');aire(328,-54,64,54,'#e8dce8','24')};
e.piso=(w,h)=>{ // las cintas y, abajo, los fósiles que aparecieron al cavar
R(0,0,w,h,'#7a5a54');R(0,0,w,1,'#fffaf0');R(0,1,w,2,'#e4dce0');R(0,3,w,12,'#a098ac');for(let x=0;x<w;x+=10){R(x,4,9,5,x%20?'#b8b0c0':'#aca4b8');R(x,10,9,4,x%20?'#9c94ac':'#a8a0b4')}R(0,15,w,3,'#5a4a64');
for(let y=18;y<h;y++)for(let x=0;x<w;x+=2){const v=y+4*sin(x*PI/100)+2*sin(x*PI/40),k=fl(v/13)%4;R(x,y,2,1,v%13<1?'#5c4450':['#8a6458','#9c745c','#7c5854','#a8805f'][k])}N(150,i=>R(hs(i,41)*(w-4),20+hs(i,42)*(h-24),2+hs(i,43)*3,1,i%2?'#b48c68':'#644a50'));
Q([[K1,1],[K2,0]],([x,k])=>{const c=k?'#38b878':'#e87848';R(x-4,2,KW+8,17,'#3a3458');R(x,0,KW,1,'#fffaf0');R(x,1,KW,2,lt(c,.4));R(x,3,KW,12,'#2c2848');R(x,15,KW,2,c);for(const a of [x-4,x+KW-2]){R(a,0,6,17,'#ffd048');R(a,0,6,1,CREAM);R(a+4,1,2,16,'#c88830')}});
const hu='#f0dcb8',hs_='#c4a088';
// tortuga gigante fósil
EB(24,44,56,38,hs_);EB(26,42,52,34,hu);for(let i=0;i<4;i++)L(34+i*12,46,30+i*14,72,hs_);L(28,58,76,58,hs_);EB(78,52,16,12,hu);EB(86,55,4,4,'#5c4450');for(const x of [34,64])tl(hu,4,x,74,x-4,84);R(16,60,10,3,hu);
// caballito fósil, corriendo
{const x=208,y=52;tl(hu,3,x,y,x+20,y-3,x+42,y);tl(hu,3,x+42,y,x+52,y-12);pg(hu,x+48,y-18,x+56,y-18,x+66,y-8,x+62,y-5,x+52,y-9);P(x+55,y-13,'#5c4450');N(8,i=>tl(hu,1,x+8+i*4,y,x+6+i*4,y+7,x+9+i*4,y+12));tl(hu,2,x+40,y+2,x+50,y+12,x+46,y+24);tl(hu,2,x+36,y+2,x+36,y+14,x+30,y+22);tl(hu,2,x+2,y+2,x-6,y+12,x+2,y+24);tl(hu,2,x+4,y+2,x+8,y+14,x,y+18);tl(hu,2,x,y,x-10,y-3,x-16,y+3)}
// la paleontóloga y su ayudante, en su cuevita
Q([[118,30],[312,34]],([x,y],k)=>{EB(x-4,y-4,72,46,'#4a3850');R(x-2,y+32,68,8,'#6a4c4c');EB(x+22,y-2,18,16,'#ffd88028');EB(x+28,y,6,6,LU);if(k){michi(x+22,y+34,{c:GAT[3],gorra:AM,br:[[-7,14],[10,12]]});L(x+31,y+24,x+38,y+30,MA,2);EB(x+38,y+26,18,9,hu);for(let i=0;i<4;i++)L(x+41+i*4,y+27,x+40+i*4,y+33,hs_)}else{gente(x+18,y+34,{top:'#c8a868',hat:'#e8d8a8',br:[[-4,13],[9,13]]});L(x+27,y+26,x+33,y+31,MA);EB(x+30,y+25,28,14,hu);EB(x+34,y+28,5,5,'#5c4450');}})};
const tren=()=>memo('tren',()=>draw(300,54,()=>{N(3,k=>{const x=k*100;R(x+1,2,98,46,'#f0ece8');R(x+1,2,98,3,'#b8c4d4');R(x+1,32,98,12,'#3a80b8');R(x+1,32,98,2,'#8cc8e8');R(x+1,44,98,5,NO);for(const a of [14,74]){EB(x+a,44,10,9,'#3a3450');EB(x+a+3,47,4,4,GS)}
Q([[6,18],[30,40],[76,18]],([a,b],i)=>{R(x+a,9,b,19,'#ffe8b0');R(x+a,9,b,2,'#fff8e0');const q=(k*3+i)%6;if(q===1||q===4)michi(x+a+b/2,34,{c:GAT[q],top:[RO,AM][k%2],d:-1});else gente(x+a+b/2-(i===1?9:0),34,{top:[TE,RO,VE,AM,'#8a70b0',AZ][q],d:q%2?1:-1,largo:q%3===0,sk:SKINS[q%4]});if(i===1)gente(x+a+30,34,{top:['#c878a0',AM,TE][k],d:-1,pelo:'#3a2a34'});R(x+a,28,b,4,'#f0ece8');R(x+a-1,8,b+2,1,GS)});R(x+1,32,98,12,'#3a80b8');R(x+1,32,98,2,'#8cc8e8');
Q([25,71],a=>{R(x+a,8,4,35,'#cfd8e0')});R(x,6,1,38,NO)});R(1,8,4,20,'#8cc0d8');R(1,34,4,4,'#fff0a0')}));
const escal=n=>memo('esc'+n,()=>draw(86,94,()=>N(10,i=>{const m=n+i*8,y=rd(m*1.15);if(m<78){R(m,y,8,2,'#fff0d0');R(m,y+2,8,1,'#6c6484')}})));
const violin=n=>memo('vio'+n,()=>draw(34,30,()=>{gente(14,28,{top:'#7a4a78',bot:'#3a3450',pelo:'#8a4a3a',largo:1,br:[[9,8],[7,8+n*2]]});EB(16,8,8,5,'#c87038');L(23,9,29,7,NO);L(17,4+n*3,26,13-n*2,CR)}));
const baja=(k)=>memo('baj'+k,()=>draw(20,24,()=>[()=>gente(9,22,{top:AM,bot:'#4a5a88',d:1}),()=>michi(11,22,{c:GAT[2],top:AZ}),()=>gente(9,22,{top:'#c8587a',falda:'#7a5088',largo:1}),()=>gente(9,22,{top:VE,boina:NO,pelo:'#d0c8d0'})][k]()));
const flecha=(k)=>memo('fle'+k,()=>draw(132,9,()=>{for(let i=0;i<(k?9:10);i++)N(9,j=>{const q=k?4-abs(j-4):abs(j-4);R(i*(k?14:13)+q+1,j,k?5:3,1,k?'#8cf8a8':'#ffb080')})}));
e.vivo=(w,t)=>{
// el tren entra, espera y se va
const q=t%9,u=q<2?1-(1-q/2)**2:q<5.5?1:1+((q-5.5)/2)**2,X=rd(180-190*u),a=max(0,-X),b=min(300,168-X);if(q<8.6&&b>a)g.drawImage(tren(),a,0,b-a,54,12+X+a,-56,b-a,54);
R(12,-3,168,3,GS);R(12,-3,168,1,'#ffe070');
D(violin(fl(t*5)%2),144,-28);N(3,i=>{const m=(t*.4+i/3)%1,x=rd(166+i*3+3*sin(t*2+i)),y=rd(-26-m*34);if(m<.9){R(x,y,3,2,B1);R(x+2,y-5,1,5,B1);if(i%2)R(x+3,y-5,2,2,B1)}});
// escalones que bajan con su gente
D(escal(fl(t*9)%8),244,-92);
N(4,i=>{const m=(t*9+i*19.5)%78;D(baja(i),244+m-10,-101+m*1.15-13)});
D(memo('pasa',()=>draw(82,94,()=>L(0,0,78,90,NO,2))),244,-98);
Q([[K1,1,40],[K2,0,-22]],([x,k,v])=>{const p=k?14:13,o=((-t*v)%p+p)%p;g.drawImage(flecha(k),fl(o),0,KW,9,x,4,KW,9)})};
e.piezas=[{x:328,f:()=>S(60,52,()=>{ // taquilla de madera y máquina de boletos
R(1,28,58,24,'#2f58b8');R(1,28,58,2,'#80a8f8');R(50,30,9,22,'#1f3c88');for(const x of [5,28]){R(x,33,18,14,'#ffe8b0');R(x,33,18,1,CREAM)}R(9,37,10,6,'#ff7a58');R(12,39,4,2,CREAM);R(32,37,10,6,'#40b888');R(35,39,4,2,CREAM);
R(4,4,30,22,'#e84858');R(4,4,30,2,'#ff98a0');R(29,6,5,20,'#a82840');R(8,9,13,8,'#203058');R(9,10,8,1,'#80f0c0');R(9,12,11,1,'#80f0c0');R(9,14,6,1,'#80f0c0');N(6,i=>R(23+i%2*3,9+fl(i/2)*3,2,2,'#ffe070'));R(9,20,12,2,'#5a1428');R(11,21,6,4,CREAM);tabla(0,25,60);tabla(2,0,35)}),pl:[[0,60,27],[2,37,52]]}];
const parag=()=>memo('parag',()=>giro(9,(u,v,r)=>{const a=((Math.atan2(v,u)/PI*4)%8+8)%8,k=fl(a);return r<4?CREAM:r>66&&a%1>.3&&a%1<.7?null:a%1<.1?'#4a2860':['#f0485c','#ffd040','#28a8b8','#ffd040','#f0485c','#fff0d8','#28a8b8','#fff0d8'][k]}));
e.obst=[
{b:'st',x:184,f:()=>S(22,13,()=>{ // estuche de violín abierto, con monedas
EB(0,0,12,9,'#8a3cc0');EB(9,1,13,8,'#8a3cc0');EB(2,2,8,6,'#ff6888');EB(11,3,9,5,'#ff6888');R(0,7,22,6,'#6a28a0');R(0,7,22,1,'#d0a0ff');R(1,5,20,2,'#d83860');for(const x of [5,9,13])EB(x,4,4,3,'#ffe050');R(9,9,4,2,'#ffd048')})},
{b:'rl',n:8,fps:9,v:34,x:86,f:i=>parag()[i]}, // un paraguas que se escapó rodando
{b:'hg',x:262,y:[7,7],hb:[15,14],f:()=>S(18,88,()=>{ // reloj del andén
EB(5,0,9,9,'#ffd048');EB(7,2,5,5,'#4a4070');R(8,9,2,61,'#4a4070');EB(0,69,18,18,'#ffb828');EB(2,71,14,14,CREAM);for(const [x,y] of [[8,72],[8,82],[3,77],[13,77]])R(x,y,2,2,'#4a4070');L(9,78,9,74,'#e83850');L(9,78,12,80,'#4a4070')})}];
viste('metro',e);
}
}
/* Madrid, c: la Cuesta de Moyano (moyano), el estanque del Retiro (retiro) y el Palacio de Cristal (cristal) */
{
const M={},memo=(k,f)=>M['madc_'+k]||(M['madc_'+k]=f()),D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k),Q=(l,f)=>l.forEach((q,i)=>f(q,i)),N=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+5.1)*43758.5453;return q-fl(q)};
const k0='#c89868',k1='#ffd040',
k2='#8a6a98',k3='#fff8e8',k4='#b8a8b0',k5='#ffd890',k6='#f4ece0',k7='#6a4a30',k8='#6a4a44',k9='#f0f0e8',ka='#ffc840',kb='#d88a9a',kc='#1f5c60',kd='#5a4458',ke='#9ca4b0',kf='#8a94a4',kg='#5c7070',kh='#5a7068',ki='#fffbe8',kj='#8a6450',kk='#5a3440',kl='#e84a50',km='#6a4a48',kn='#96786c',ko='#fff4e8',kp='#7a9890',kq='#a83c50',kr='#ff9a20',ks='#e83a50',kt='#a87858',ku='#e8f4f0',kv='#fff4e4',kw='#e8f8f4',kx='#6aa85c',ky='#5a3038',
SK=SKINS,CM=CREAM,CR='#fff0d8',LA='#c87858',LO='#a85a48',GR='#d0c8c0',GO='#a09aa0',GN='#7c7688',W='#ffffff',HI='#46506a',VE='#5a9060',MA='#a87a58',RO='#cc5a50',AZ='#4a78a8',AM='#ecb850',LU='#ffd888',MO='#544870',GT=['#e0965a','#5e5870','#f0e4d0','#a49cac','#c08a60'];
const md=(a,b)=>((a%b)+b)%b,sh=(c,k=.22)=>mix(c,MO,k),al=(a,f)=>{const o=g.globalAlpha;g.globalAlpha=o*a;f();g.globalAlpha=o};
const aire=(x,y,w,h,a,c='#ffe4c8')=>{g.globalCompositeOperation='source-atop';R(x,y,w,h,c+a);g.globalCompositeOperation='source-over'};
const luz=(id,e,t)=>{if(MAD.luz)MAD.luz(id,e,t,e.LB||[])}; // la hora del día la pone a.js
/* ---------- vecinos (sin contorno) ---------- */
const gente=(x,y,o={})=>{const d=o.d||1,n=o.ch?1:0,a=n?16:21,s=o.sk||SK[1],T=y-a,top=o.top||AZ,bot=o.bot||'#4a5a80',pe=o.pelo||'#4a3438',F=(p,b,w,h,c)=>R(d>0?x+p:x-p-w+1,T+b,w,h,c),py=a-(n?5:7),hh=n?7:8;
if(o.sit){F(-2,py-1,8,3,bot);F(4,py+1,2,5,bot);F(4,a-1,4,1,kd)}else{F(-2,py,2,7,bot);F(1,py,2,7,bot);R(x-3,y-1,3,1,kd);R(x+1,y-1,3,1,kd);}
if(o.falda)pg(o.falda,x-3,T+py-2,x+4,T+py-2,x+6,T+py+4,x-5,T+py+4);F(-3,hh-1,7,py-hh+2,top);F(-3,hh-1,1,py-hh+2,sh(top,.35));if(o.del){F(-1,hh,5,py-hh+3,o.del)}if(o.buf){F(-3,hh-1,7,2,o.buf);F(-3,hh+1,2,5,o.buf)}
EB(x-4,T,9,hh+1,s);F(-3,0,7,2,pe);F(-4,1,3,o.largo?10:4,pe);if(o.rod)EB(x-d*2-2,T-4,6,5,pe);
if(o.atras)EB(x-4,T,9,hh,pe);else{if(o.dor){F(1,4,2,1,INK);F(4,4,1,1,INK)}else{P(x+d,T+4,INK);P(x+d*3,T+4,INK)}F(1,6,2,1,'#b8584c');if(o.big)F(0,5,5,1,pe);if(o.gaf){F(0,3,2,1,INK);F(3,3,2,1,INK)}}
if(o.som){R(x-3,T-3,7,4,o.som);R(x-6,T+1,13,1,o.som);R(x-3,T,7,1,sh(o.som,.5))}if(o.boi){EB(x-5,T-2,10,5,o.boi);P(x,T-3,o.boi)}
(o.br||[[-4,a*.62],[4,a*.62]]).forEach((m,i)=>{L(x+(i?3:-3),T+hh,x+m[0],T+m[1],sh(top,i?.05:.25),2);R(x+m[0],T+m[1],2,2,s)})};
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GT[0],cl=lt(c,.45),co=sh(c,.35),h=o.sit?16:20,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else Q([-4,2],a=>{R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)});
R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(o.del)R(x-2,T+10,6,7,o.del);else if(!top)EB(x-1,T+10,5,6,cl);
pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);const e=x+d*2;
if(!o.atras){R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);if(o.dor){R(e-4,T+5,3,1,INK);R(e+2,T+5,3,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}if(o.gaf)Q([e-5,e+1],a=>{R(a,T+3,5,1,k7);R(a,T+7,5,1,k7);R(a,T+3,1,5,k7);R(a+4,T+3,1,5,k7)});P(e,T+6,'#d06a6a')}
if(o.buf){R(x-4,T+10,9,2,o.buf);R(x+2,T+11,2,6,o.buf)}
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const ovillo=(x,y,c,d=1)=>{const F=(a,b,w,h,q)=>EB(d>0?x+a:x-a-w,y+b,w,h,q);F(-9,-8,18,8,c);F(-6,-8,11,3,lt(c,.25));F(4,-10,9,8,c);pg(c,x+d*5,y-7,x+d*5,y-13,x+d*8,y-9);pg(c,x+d*9,y-9,x+d*12,y-13,x+d*12,y-7);F(6,-6,2,1,INK);F(9,-6,2,1,INK);F(-8,-3,12,3,sh(c,.25));N(3,i=>F(-6+i*4,-8,1,4,sh(c,.3)))};
const gorrion=n=>memo('gor'+n,()=>draw(10,9,()=>{const y=n;EB(1,2+y,7,6-y,'#a88468');EB(0,1+y*2,4,4,'#8a6048');R(3,3+y,4,2,k8);P(1,2+y*2,INK);P(0,4+y*2,'#e8c088');R(7,3,3,1,k8);R(3,8,1,1,MO);R(5,8,1,1,MO)}));
/* ---------- lugar ---------- */
const cart=(s,x,y,c,f=CR)=>{const w=tw(s)+8,a=rd(x-w/2);R(a-1,y-1,w+2,13,sh(c,.5));R(a,y,w,11,c);R(a,y,w,1,lt(c,.35));txt(s,x,y+3,f,1,.5)};
// farola fernandina: fuste con anillos y farol de cuatro vidrios con corona
const farola=(x,y,e,h=66)=>{const c='#4a5a68',l='#7a8a94';R(x-4,y-3,9,3,c);R(x-3,y-13,7,10,c);R(x-3,y-13,1,10,l);R(x-4,y-14,9,2,l);R(x-1,y-h+14,3,h-26,c);R(x-1,y-h+14,1,h-26,l);Q([y-24,y-h+24],b=>R(x-2,b,5,2,l));L(x-6,y-h+18,x,y-h+20,c);L(x+6,y-h+18,x,y-h+20,c);R(x-6,y-h+16,2,2,l);R(x+5,y-h+16,2,2,l);
pg('#ffe8b0',x-5,y-h,x+6,y-h,x+3,y-h+13,x-2,y-h+13);pg('#fff8e0',x-3,y-h+1,x+1,y-h+1,x,y-h+12,x-1,y-h+12);L(x-5,y-h,x-2,y-h+13,c);L(x+5,y-h,x+2,y-h+13,c);R(x-6,y-h-1,13,1,c);pg(c,x-4,y-h-1,x+5,y-h-1,x+2,y-h-5,x-1,y-h-5);R(x,y-h-8,1,3,l);R(x-2,y-h+13,5,2,c);if(e){e.halo.push([x,y-h+6,30,'#ffd070']);e.LB.push([x,y-h+5,LU]);e.lu.push([x-5,y-h,11,13])}};
const plat=(x,y,h,w=9)=>{for(let j=0;j<h;j++){const q=w/2+(j<8?(8-j)**1.5*.22:0)+(j>h-10?(j-h+10)*.25:0);R(x-q,y-j-1,q*2,1,'#b0a48c');R(x+q*.35,y-j-1,q*.65,1,'#8c8478');P(x-q,y-j-1,'#d8ccb0')}
N(h*.5,i=>{const b=y-4-hs(i,x)*(h-8),a=x-w*.42+hs(i,x+1)*w*.62;EB(a,b,3+hs(i,x+2)*3,3+hs(i,x+3)*4,['#e0d6b8','#8a8c6c','#9c8a74','#c8bc98'][i%4])})}; // corteza a manchas del plátano
const copa=(x,y,rx,ry,C,k=1)=>{N(16,i=>{const a=i*2.4,q=sqrt(i/16),r=rx*.34;EB(x+cos(a)*rx*q*.8-r,y+sin(a)*ry*q*.7-r*.7+3,r*2,r*1.5,C[0])});N(26*k,i=>{const a=i*2.4+1,q=sqrt((i+.5)/(26*k)),r=rx*(.14+hs(i,x)*.12);EB(x+cos(a)*rx*q*.86-r-1,y+sin(a)*ry*q*.8-r-2,r*2,r*1.3,C[1])});
N(30*k,i=>{const u=x+(hs(i,x+5)-.55)*rx*1.7,v=y-ry*.85+hs(i,x+6)*ry*1.2,r=rx*(.06+hs(i,x+7)*.09);EB(u-r,v-r,r*2+1,r*1.2+1,C[2]);R(u-r+1,v-r,r,1,lt(C[2],.25))});N(rx*2.6*k,i=>{const a=hs(i,x+8)*2*PI,q=sqrt(hs(i,x+9))*1.02;R(x+cos(a)*rx*q,y+sin(a)*ry*q,2+i%2,1+(i%5>3),C[i%3])})};
const LB3=['#c0584e','#4f7ca4','#dca850','#6a9a78',k2,'#e8d8b8','#b06a48','#3f5a78','#d88a7a','#7aa8a0'];
const libros=(x,y,w,h,s=0)=>{let a=x,i=0;while(a<x+w-1){const n=min(x+w-a,1+fl(hs(i,s)*3)),q=h-fl(hs(i,s+1)*h*.34),c=LB3[fl(hs(i,s+2)*10)];R(a,y-q,n,q,c);if(n>1){R(a,y-q,1,q,lt(c,.25));R(a,y-q+2,n,1,i%3?'#f0d898':sh(c,.4))}a+=n;if(hs(i,s+3)>.93)a+=2;i++}};
const pila=(x,y,n,s,w=12)=>N(n,i=>{const c=LB3[fl(hs(i,s+9)*10)],q=w-fl(hs(i,s+4)*4),a=x-q/2+fl(hs(i,s+5)*3)-1;R(a,y-3*i-3,q,3,c);R(a,y-3*i-2,q-1,1,'#f4e8d0');R(a,y-3*i-3,2,3,sh(c,.2))});
const borde=(w,y)=>{g.clearRect(-24,y,24,300);g.clearRect(w,y,24,300)}; // nada se mete en la escena vecina, salvo ramas altas
const tabla=(x,y,w,c=MA)=>{R(x,y,w,3,c);R(x,y,w,1,CM);R(x,y+2,w,1,dk(c,.3))};
/* ---------- moyano: la cuesta de los libreros, bajo los plátanos, contra la verja del Jardín Botánico ---------- */
const caseta=(e,x,w,name,s,c=ke,v=0)=>{const y=-rd(perfilE(e,x+w/2)),H0=54,yb=-rd(perfilE(e,x));pg(GO,x-2,y-3,x+w+2,y-3,x+w+2,yb+6,x-2,yb+6);R(x-2,y-4,w+4,2,GR); // zócalo de granito que empareja la cuesta
R(x,y-H0,w,H0-4,c);N(fl(w/5),i=>R(x+i*5,y-H0,1,H0-4,sh(c,.2)));R(x+w-4,y-H0,4,H0-4,sh(c,.25));R(x,y-H0,1,H0-4,lt(c,.3));
R(x+4,y-42,w-9,25,'#5a4454');R(x+4,y-42,w-9,2,'#3c3048');EB(x+w/2-15,y-44,30,24,'#ffc87828');N(3,j=>{R(x+4,y-34+j*8,w-9,1,k0);libros(x+5,y-34+j*8,w-11,7,s+j*7)});if(v){R(x+v,y-40,24,23,'#6a4c58');R(x+v,y-40,1,23,k0);R(x+v+23,y-40,1,23,k0);EB(x+v+2,y-40,20,22,'#ffd08a40')}
pg(kf,x-3,y-H0,x+w+3,y-H0,x+w-3,y-H0-9,x+3,y-H0-9);N(fl(w/6),i=>L(x+3+i*6.2,y-H0-9,x+i*6.6,y-H0-1,'#707a90'));R(x+3,y-H0-10,w-6,2,'#c0c8d0');R(x-4,y-H0,w+8,2,'#c0c8d0');R(x-4,y-H0+2,w+8,1,sh('#707a90',.4)); // techo de cinc
pg(lt(c,.32),x+4,y-H0+5,x+w-5,y-H0+5,x+w-2,y-H0+12,x+1,y-H0+12);R(x+1,y-H0+12,w-3,1,sh(c,.35));L(x+2,y-H0+13,x+4,y-19,sh(c,.4));L(x+w-4,y-H0+13,x+w-6,y-19,sh(c,.4));txt(name,x+w/2,y-H0+6,'#3f4a68',1,.5); // el tablero levantado hace de alero
R(x+w/2-3,y-H0+15,1,4,MO);EB(x+w/2-5,y-H0+18,5,5,'#fff0b8');e.LB.push([x+w/2-3,y-H0+20,LU]);e.lu.push([x+4,y-42,w-9,25]);e.halo.push([x+w/2,y-28,34,'#ffc070']);
e.lu.push([x,y-54,w,50,0,'60']);R(x+2,y-17,w-5,13,sh(c,.12));N(3,i=>{const a=x+4+i*(w-8)/3;R(a,y-15,(w-14)/3,9,sh(c,.3));R(a,y-15,(w-14)/3,1,lt(c,.2))});R(x-1,y-18,w+1,3,'#d8b080');R(x-1,y-18,w+1,1,CR);return y};
const lib=n=>memo('lib'+n,()=>draw(34,23,()=>{michi(16,31,{c:GT[3],top:'#5a7a64',del:'#d8c8a0',gaf:1,br:[[-7,13],[8,n?3:8]]});const y=n?13:18;R(23,y,3,7,RO);R(23,y+1,3,1,CR)})); // el michi librero acomoda un tomo
const lee=n=>memo('lee'+n,()=>draw(40,26,()=>{ // lector dormido con el libro de techito
gente(12,24,{top:'#c89a58',bot:'#4a5a80',sit:1,sk:SK[0],pelo:'#d8d0d0',dor:1,br:[[-4,13],[4,14]]});const y=n;pg('#7a4a68',6,6-y,13,2-y,20,6-y,20,8-y,13,4-y,6,8-y);pg(CR,7,8-y,13,4-y,19,8-y,13,6-y);txt('Z',25+n*2,8-n*3,CR)}));
const nena=n=>memo('nen'+n,()=>draw(28,24,()=>{gente(10,23,{ch:1,top:RO,falda:'#4a78a8',pelo:'#6a4030',largo:1,br:[[5,n?6:7],[9,n?5:8]]});pg(AZ,12,14-n,18,16-n,24,13-n,24,15-n,18,18-n,12,16-n);pg(k3,13,13-n,18,15-n,23,12-n,23,14-n,18,16-n,13,15-n)}));
const hoja=n=>memo('hoj'+n,()=>draw(8,7,()=>{const c='#fffaf0';if(n===0){R(0,1,6,5,c);R(1,2,4,1,k4);R(1,4,3,1,k4)}else if(n===1){pg(c,0,3,4,0,8,2,4,5);L(2,3,5,2,k4)}else{pg(c,1,0,4,1,6,6,3,5);P(4,3,k4)}}));
const hojita=n=>memo('hjt'+n,()=>draw(5,4,()=>{const c=['#d8a848','#b8a050'][n&1];n<2?(R(0,1,4,2,c),P(4,0,c)):(R(1,0,2,4,c),P(3,1,c))}));
const plumero=n=>memo('plu'+n,()=>draw(30,23,()=>{gente(11,31,{top:'#8a5a78',pelo:'#e0d8d8',rod:1,gaf:1,sk:SK[2],del:'#e8dcc8',br:[[-4,13],[8,n?6:10]]});const y=n?12:16;L(20,y+3,23,y-2,MA);EB(21,y-8,6,8,'#d8a0b0')}));
const Mo={w:400,perfil:[[124,34,88]],lu:[],halo:[],LB:[],
fondo(w){const e=Mo,Y=x=>-rd(perfilE(e,x));e.lu.length=e.halo.length=e.LB.length=0;
// el Botánico detrás: cedros, palmera e invernadero
N(26,i=>{const x=-14+i*17,b=Y(x)-26,r=13+hs(i,1)*9;EB(x-r,b-r*1.3,r*2,r*2.4,i%3?'#8cae8c':'#7ca082');EB(x-r*.6,b-r*1.2,r,r*.7,'#a4c09c')});
Q([[196,58],[346,66]],([x,h])=>N(7,i=>{const y=Y(x)-24-i*h/7,q=17-i*2.1;pg(i%2?'#7a9c86':'#6c9080',x-q,y,x+q,y,x+2,y-14,x-2,y-14)}));
{const x=52,y=-22;EB(x,y-34,60,46,'#c4dcd8');R(x,y-12,60,12,'#c4dcd8');N(7,i=>{const a=x+i*10-(i>5?1:0);L(a,y,x+30+(a-x-30)*.55,y-32,k9)});R(x,y-12,60,1,k9);R(x+6,y-25,48,1,k9);N(6,i=>{EB(x+5+i*9,y-14-i%3*4,9,12,'#94b898')});R(x+22,y-36,16,3,k9)}
// verja: pilares de granito y lanzas de hierro, siguiendo la cuesta
for(let x=-20;x<w+20;x++){const y=Y(clamp(x,0,w));R(x,y-10,1,12,GO);R(x,y-11,1,2,GR);if(md(x,4)===0){R(x,y-42,1,31,kg);P(x,y-43,'#9ab0a0')}P(x,y-38,kg);P(x,y-16,kg)}
Q([4,50,112,246,316,396],x=>{const y=Y(x);R(x-5,y-48,11,48,GR);R(x+3,y-48,3,48,GO);R(x-7,y-51,15,3,'#e4dcd0');EB(x-4,y-59,9,9,GR);R(x-5,y-30,11,1,GO);R(x-5,y-14,11,1,GO)});
aire(-24,-170,w+48,180,'48');
// los plátanos: troncos detrás de las casetas y un techo de hojas
Q([[34,0,104],[180,-20,100],[312,-34,86]],([x,y,h])=>{plat(x,y,h);tl('#a89c84',4,x,y-h+12,x-20,y-h-10);tl('#a89c84',4,x+1,y-h+10,x+22,y-h-12)});
const C=['#7c9058','#9ca85c','#c4b468'];copa(38,-122,35,22,C);copa(76,-132,36,16,C);copa(150,-134,40,20,C);copa(210,-140,46,24,C);copa(284,-150,40,20,C);copa(338,-146,46,24,C);copa(374,-150,24,20,C);
Q([[60,-108],[128,-112],[250,-118]],([x,y])=>pg('#fff4c814',x,y,x+16,y,x-22,Y(x),x-58,Y(x))); // rayos entre las hojas
// don Claudio Moyano, de bronce, al pie de su cuesta
{const x=16;R(x-11,-6,23,6,GR);R(x-9,-30,19,25,'#dcd4c8');R(x+6,-30,4,25,GO);R(x-11,-33,23,4,'#e8e0d4');R(x-6,-22,11,1,GO);R(x-6,-18,9,1,GO);const b='#6a8a80',l='#94b0a0';pg(b,x-5,-33,x-4,-50,x+5,-50,x+6,-33);R(x-4,-50,2,17,l);R(x,-44,1,11,sh(b));EB(x-3,-58,8,9,b);EB(x-2,-58,4,5,l);R(x-3,-52,6,2,sh(b));L(x+5,-48,x+9,-42,b,2);R(x+8,-46,5,7,l);L(x-5,-48,x-8,-41,b,2)}
// casetas, y al frente las mesas de saldos
caseta(e,120,56,'CUENTOS',1,ke,26);caseta(e,184,56,'MAPAS',4,'#a4a89c');const y=caseta(e,252,62,'NOVELAS',8,ke,20);

// banco de hierro del dormilón
R(223,-39,30,2,kh);R(223,-39,30,1,'#8aa498');R(223,-49,30,2,kh);R(223,-46,30,1,kh);Q([224,251],x=>R(x,-50,1,16,'#46585a'));
michi(196,Y(196),{c:GT[0],top:'#4a78a8',som:1,br:[[-9,11],[10,11]]});pg('#f4e6c4',188,Y(196)-10,196,Y(196)-8,205,Y(196)-10,205,Y(196)+1-2,196,Y(196),188,Y(196)-2);L(190,Y(196)-7,195,Y(196)-3,RO);L(198,Y(196)-3,203,Y(196)-8,AZ);R(199,Y(196)-6,4,2,VE);
farola(388,-34,e,72);pila(262,y-18,3,2);pila(300,y-18,4,6,10);pila(136,Y(148)-18,2,3);pila(224,Y(212)-18,3,5);
ovillo(222,Y(212)-61,GT[1]);
aire(-24,-190,w+48,200,'18');Q([[30,64],[300,70]],([x,n])=>{const y=Y(x+20);aire(x,y-56,n,56,'22');aire(x+6,y-48,n-12,48,'1c')});borde(w,-240)},
piso(w,h){R(0,0,w,h,'#5c4650');
R(0,3,w,9,GO);N(w/10,i=>{const x=i*10;R(x,3,9,4,i%3?'#c0b8b4':'#b0a8ac');R(x-4,8,9,4,i%2?'#aca4a8':'#b8b0b0')});R(0,0,w,1,ki);R(0,1,w,1,'#ece0cc');R(0,2,w,1,'#b8acac');R(0,12,w,1,'#6a6072');
for(let x=0;x<w;x++){const a=17+rd(1.5*sin(x*PI/50));R(x,13,1,a-13,'#8a7a80');P(x,a,'#7a6068');const b=70+rd(3*sin(x*PI/40));R(x,b,1,h-b,kj);P(x,b,'#a87c60')}
N(w*.8,i=>{const x=hs(i,1)*(w-8),y=21+hs(i,2)*46;R(x,y,2+hs(i,3)*5,1,i%3?'#70585e':'#4a3844')});N(w*.5,i=>{const x=hs(i,31)*(w-10),y=74+hs(i,32)*(h-78);R(x,y,3+hs(i,33)*7,1,i%2?'#a07860':'#70503e')});
Q([[34,1],[180,-1],[330,1]],([x,d])=>{Q([[0,18,-26,34,-44,38],[2,16,8,40,0,62],[6,16,30,30,46,48],[3,17,18,44,30,64]],l=>{const p=l.map((v,i)=>i%2?v:x+v*d);tl('#8c7060',3,p[0],p[1],p[2],p[3]);tl('#8c7060',2,p[2],p[3],p[4],p[5]);tl('#a88a72',1,p[0]-1,p[1],p[2]-1,p[3]-1);L(p[2],p[3],p[2]+d*10,p[3]+14,'#7a6054')})});
// la biblioteca de los ratones, entre las raíces
const cu=(x,y,a,b)=>{EB(x-2,y-2,a+4,b+4,'#46343f');EB(x,y,a,b,'#6a5058')};cu(236,20,78,36);EB(262,22,36,30,'#ffc87830');EB(270,27,20,18,'#ffd89040');R(240,37,24,1,MA);libros(243,37,18,8,70);R(246,28,16,1,MA);libros(248,28,12,5,72);R(288,40,20,1,MA);libros(290,40,16,8,74);R(244,52,60,2,'#8a6a60');
R(279,22,1,5,MO);EB(276,26,7,5,'#fff0b8');const ra=(x,y,c,d)=>{EB(x-4,y-6,8,6,c);EB(x+d*2-2,y-9,6,5,c);EB(x+d*1-2,y-11,4,4,lt(c,.2));P(x+d*5,y-7,INK);L(x-d*4,y-2,x-d*8,y-1,'#d89a98')};R(268,45,9,7,RO);R(266,41,3,11,sh(RO));ra(272,46,k4,1);pg(k3,277,42,281,43,285,41,285,45,281,47,277,46);ra(292,52,'#a08878',-1);pila(300,52,3,4,8);
// más abajo, un viaje de agua: las galerías de ladrillo que llevaban agua a las fuentes
R(0,78,w,40,LO);for(let j=0;j<10;j++)for(let i=0;i<w/8;i++)R(i*8+(j%2)*4,78+j*4,7,3,mix('#a8604c','#8a4c44',hs(i,j)));for(let x=0;x<w;x++){const u=(x%50-25)/25,q=88+rd(6*u*u);R(x,q,1,24,'#46384c');P(x,q-1,'#d08c6c');R(x,107,1,5,'#5a98a8');P(x,107,x%9<5?'#a8dce0':'#7ab8c0')}Q([24,125,225,324],x=>{R(x-1,90,3,3,'#8a7a80');EB(x-7,90,15,15,'#ffc87828');R(x,93,2,4,'#ffe8a0')})},
vivo(w,t){const y=-34,n=fl(t*1.6)%2;D(plumero(fl(t*3)%2),149,-50);D(lib(fl(t*1.1)%2),268,y-41);
D(nena(n),30,-24);N(7,i=>{const u=(t*.24+i/7)%1,x=42+max(0,u-.5)*150+sin(u*9+i)*4,yy=-16-u*84+cos(u*7+i*2)*7;al(u>.85?(1-u)/.15:1,()=>D(hoja(fl(t*4+i)%3),x,yy))}); // al libro se le vuelan las hojas
D(lee(fl(t*.8)%2),220,-58);N(5,i=>{const u=(t*.11+i*.21)%1,x=[26,136,200,262,390][i]+sin(u*12+i)*7;D(hojita(fl(t*2+i)%4),x,-112+u*(112+Y1(x))) });
D(gorrion((t*.8)%1<.25?1:0),11,-67);D(gorrion((t*.7+.4)%1<.3?1:0),241,-102);luz('moyano',Mo,t)},
piezas:[{x:52,f:()=>S(60,50,()=>{ // carrito de saldos
R(22,3,36,20,'#e8b060');R(22,3,3,20,k5);R(54,3,4,20,'#b87a40');R(26,7,27,14,'#5a3848');libros(27,21,25,12,31);tabla(21,0,38,'#c8884a');R(1,25,58,16,'#3f8a78');R(1,25,3,16,'#7cc0a0');R(55,25,4,16,'#28605c');cart('LIBROS',30,28,CM,'#a83a40');R(1,40,58,2,'#28605c');tabla(0,23,60,'#58a890');Q([5,43],x=>{EB(x,38,12,12,kk);EB(x+2,40,8,8,'#e8b860');R(x+5,40,2,8,kk);R(x+2,43,8,2,kk)})}),pl:[[0,60,27],[21,59,50]]},
{x:0,f:0}],
obst:[{b:'st',x:30,f:()=>S(16,15,()=>{Q([[1,11,14,4,kl],[2,7,13,4,'#3f9ae0'],[0,3,14,4,ka],[4,0,10,3,'#48b078']],([x,y,w,h,c])=>{R(x,y,w,h,c);R(x+3,y+1,w-3,h-2,k3);R(x,y,2,h,dk(c,.2))});R(11,3,2,5,kl)})},
{b:'rl',n:8,v:32,x:160,f:i=>memo('globo',()=>giro(7,(u,v,r)=>r>42?'#e8b040':(hypot(u+2,v+2)<3.2||hypot(u-3,v-1)<2.6||(u>-3&&u<1&&v>3))?'#58c068':(u-3)**2+(v+4)**2<3?'#ffe890':'#2f8ae0'))[i]},
{b:'fl',v:52,y:[8,9],amp:1,x:240,f:i=>S(23,14,()=>{const k=i?1:0;pg('#e0404e',11,8,1,k?10:1,2,k?13:4,11,11);pg('#e0404e',12,8,22,k?10:1,21,k?13:4,12,11);pg(k3,11,7,2,k?8:0,3,k?11:3,11,10);pg(k3,12,7,21,k?8:0,20,k?11:3,12,10);R(11,6,2,6,'#a82840');L(5,k?8:3,9,7,'#b8a8b8');L(18,k?8:3,14,7,'#b8a8b8');R(12,11,1,3,ka)})}]};
Mo.piezas[1]={x:322,f:()=>S(56,52,()=>{ // fichero de cajones y baúl de mapas
R(1,28,54,24,'#c06a3c');R(1,28,3,24,'#f0a060');R(51,28,4,24,'#8a4430');N(2,j=>N(4,i=>{R(6+i*11,31+j*10,10,8,'#e89850');R(6+i*11,31+j*10,10,1,'#ffc880');R(9+i*11,34+j*10,4,3,CM)}));tabla(0,26,56,'#d88850');R(6,3,34,23,'#3a6aa8');R(6,3,3,23,'#7ab0e0');R(36,3,4,23,'#284a7c');Q([12,30],x=>R(x,3,3,23,'#e8b850'));R(19,12,8,6,'#ffd870');R(22,14,2,3,INK);tabla(5,0,36,'#e8b850')}),pl:[[0,56,26],[5,41,52]]};
const Y1=x=>-rd(perfilE(Mo,clamp(x,0,400)));
MAD.esc.moyano=Mo;
/* ---------- retiro: el estanque grande desde el embarcadero, con la columnata en semicírculo al otro lado ---------- */
const barca=(n,c,o)=>memo('bar'+n+c+o,()=>draw(58,36,()=>{const y=28; // una barca a remo: dos vecinos y los remos que van y vienen
if(o){michi(18,y+1,{c:GT[2],top:RO,sit:1,br:[[7,10+n*2]]});gente(36,y+2,{d:-1,top:'#f0d0c0',pelo:'#6a4030',largo:1,ch:1,som:'#e8d090'})}else{gente(20,y+3,{top:CR,pelo:'#4a3438',br:[[8,14],[10,13+n]]});gente(37,y+3,{d:-1,top:kb,falda:kb,pelo:'#8a5a38',rod:1,sk:SK[0]});tl('#fff0e0',1,42,y-12,45,y-19);pg('#f0b8a8',37,y-18,45,y-25,53,y-18)}
pg(c,4,y-4,53,y-4,48,y+4,10,y+4);R(4,y-5,50,2,'#f4e8d0');R(9,y+2,40,2,sh(c,.3));R(9,y-2,38,1,lt(c,.3));txt(o?'12':'7',46,y-2,CR,1,.5);const a=[[-7,5],[-3,1],[3,4]][n];L(27,y-6,24+a[0]*1.6,y+a[1]+1,k0,2);R(22+a[0]*1.6,y+a[1]+1,5,3,'#e0b888');R(8,y+4,42,1,'#d8f0f060');R(14,y+6,30,1,'#d8f0f040')}));
const patoF=(n)=>memo('paf'+n,()=>draw(14,11,()=>{EB(3,4,10,6,'#b8a090');R(6,5,5,2,'#8a7468');EB(0,n,6,6,'#5a9070');R(2,5+n,3,1,CR);R(-1,3+n,2,1,AM);P(2,2+n,INK);R(2,9,11,1,'#d8f0f070')}));
const carpa=(n,c)=>memo('crp'+n+c,()=>draw(24,11,()=>{EB(5,2,15,8,c);EB(6,3,11,3,lt(c,.35));pg(c,7,5,1,1+n,3,6,1,9-n);pg(sh(c,.2),11,2,15,-1,16,3);P(17,4,INK);R(19,6,2,1,sh(c,.4));N(3,i=>R(8+i*3,5,1,2,sh(c,.2)))}));
const acord=n=>memo('aco'+n,()=>draw(36,32,()=>{const w=n?16:11;gente(16,27,{top:'#7a5a8a',bot:'#4a4a68',boi:'#5a4a6a',big:1,pelo:'#b8a8a8',sk:SK[1],br:[[-6,11],[w-5,11]]});const x=10;R(x,14,4,10,RO);R(x+w,14,4,10,RO);N(w-4,i=>R(x+4+i,15+i%2,1,8,i%2?CR:'#b8a0a8'));N(3,i=>R(x+w+1,16+i*3,2,1,CR));R(6,27,20,3,kj);R(8,29,2,3,km);R(22,29,2,3,km)}));
const nota=n=>memo('not'+n,()=>draw(8,9,()=>{const c='#5a4a78';EB(0,5,4,3,c);R(3,0,1,7,c);if(n){R(3,0,5,2,c);R(7,0,1,6,c);EB(4,4,4,3,c)}else R(3,0,3,2,c)}));
const titere=n=>memo('tit'+n,()=>draw(40,24,()=>{const u=(k,x,y,c)=>{EB(x-3,y-13,7,7,k?SK[0]:GT[0]);if(k){pg(AZ,x-4,y-12,x+4,y-12,x,y-18);P(x,y-19,AM)}else{pg(GT[0],x-3,y-10,x-3,y-15,x,y-12);pg(GT[0],x+1,y-12,x+4,y-15,x+4,y-10)}P(x-1,y-10,INK);P(x+2,y-10,INK);pg(c,x-3,y-7,x+4,y-7,x+5,y+2,x-4,y+2)};u(1,10+n*2,22-n,RO);u(0,28-n*3,21+n,'#5aa088');L(14+n*2,17-n,19,15,RO,2);L(24-n*3,16+n,21,14,'#5aa088',2)}));
const pibe=(k,n)=>memo('pib'+k+n,()=>draw(16,20,()=>gente(8,19-n,{ch:1,atras:1,top:[AM,'#7aa8c8',kb][k],pelo:['#4a3038','#c89858','#8a5038'][k],largo:k===2,falda:k===2?kb:0,sk:SK[[3,0,1][k]],br:n?[[-5,2],[5,2]]:0})));
const Re={w:420,lu:[],halo:[],LB:[],
fondo(w){const e=Re;e.lu.length=e.halo.length=e.LB.length=0;const A=-50,cx=214;e.lu.push([92,-94,244,48,0,'58'],[202,-142,24,64,0,'60'],[20,-60,54,60,0,'58'],[338,-46,56,46,0,'58'],[-24,-43,468,43,0,'40']); // el monumento, iluminado // A = la otra orilla
// arboleda del parque
N(34,i=>{const x=-20+i*14,r=13+hs(i,1)*10,b=A-6-hs(i,2)*8;EB(x-r,b-r*1.5,r*2,r*2.3,i%3?'#7ea888':'#6e9a80');EB(x-r*.7,b-r*1.4,r*1.1,r*.8,'#9abc94')});
Q([34,70,372,398],x=>{pg('#6a9480',x-6,A,x+6,A,x+3,A-46,x,A-54,x-3,A-46);R(x-3,A-40,2,34,'#88ac90')});
R(-24,A-6,w+48,8,'#d8c8b8');
// un chopo en cada punta cierra la escena
Q([9,411],x=>{N(44,i=>{const u=i/44,q=2.5+6*sin(u*2.6+.35)*(1-u*.35),b=A-6-u*82;EB(x-q+(hs(i,x)-.5)*2,b,q*2,8,'#64907c')});N(60,i=>{const u=hs(i,33),q=5*sin(u*2.6+.35);EB(x-1-q+hs(i,34)*q*1.7,A-5-u*82,3,6,i%3?'#7aa88a':'#9cbf98')});R(x-1,A-4,3,6,kn)});
// columnata: el semicírculo en perspectiva, columnas de a dos, cornisa con remates y los pabellones de las puntas
const G='#e4dace',S1='#c4b8ba',S2='#a49cac',Yc=x=>{const u=(x-cx)/118;return -rd(9*sqrt(max(0,1-u*u)))};
for(let x=cx-116;x<=cx+116;x++){const y=A-3+Yc(x);R(x,y-27,1,30,'#8c98a0');R(x,y-1,1,5,G);P(x,y-1,k6);R(x,y-33,1,7,G);P(x,y-33,ko);P(x,y-29,S1);P(x,y-26,S2);R(x,y+3,1,A-y,S1)}
N(30,i=>{const x=cx-112+i*7.7,y=A-3+Yc(x);EB(x+1,y-24,5,15,'#7a9c88')});
N(30,i=>{const x=rd(cx-114+i*7.8),y=A-3+Yc(x);R(x,y-25,3,24,G);R(x+2,y-25,1,24,S2);R(x-1,y-26,5,2,k6);R(x-1,y-2,5,2,G);if(i%3===0){R(x,y-37,3,4,G);EB(x-1,y-40,5,4,S1)}});
Q([cx-122,cx+108],x=>{R(x,A-42,16,42,G);R(x+12,A-42,4,42,S2);R(x-2,A-44,20,3,k6);R(x+3,A-28,7,20,S2);EB(x+3,A-32,7,8,S2);pg(kp,x+4,A-44,x+12,A-44,x+10,A-56,x+6,A-56);EB(x+5,A-60,6,6,kp)});
// escalinata y pedestal con el jinete de bronce
N(7,i=>{const q=44-i*3;R(cx-q,A+6-i*2,q*2,2,i%2?S1:G)});Q([cx-46,cx+36],x=>{R(x,A-3,11,9,G);R(x,A-3,11,1,ko);const d=x<cx?1:-1,l=(a,b,q,h,c)=>EB(d>0?x+a:x+11-a-q,A-3+b,q,h,c);l(0,-6,9,6,'#d8ccc0');l(6,-10,6,7,'#d8ccc0');l(5,-9,3,6,S2)}); // los leones
R(cx-17,A-22,34,16,G);R(cx+9,A-22,8,16,S1);R(cx-19,A-24,38,3,k6);R(cx-12,A-58,24,34,G);R(cx+6,A-58,6,34,S1);R(cx-12,A-58,2,34,ko);R(cx-14,A-61,28,4,k6);R(cx-14,A-57,28,1,S2);R(cx-7,A-50,12,14,S1);EB(cx-4,A-48,6,8,'#8aa49a');R(cx-9,A-30,18,1,S1);
Q([-22,17],a=>{const x=cx+a;EB(x,A-31,5,5,'#8aa49a');pg(kp,x-1,A-26,x+6,A-26,x+7,A-20,x-2,A-20)});
{const b='#6a8a84',l='#94b0a4',y=A-61;R(cx-11,y-2,22,2,S1);EB(cx-9,y-16,17,8,b);R(cx-9,y-16,12,2,l);Q([[-8,0],[-4,1],[3,0]],([a,k])=>R(cx+a,y-9,2,8-k,b));L(cx+6,y-9,cx+10,y-7,b,2);R(cx+10,y-7,2,4,b);pg(b,cx+3,y-13,cx+8,y-22,cx+12,y-20,cx+8,y-10);EB(cx+7,y-23,7,5,b);tl(b,2,cx-8,y-13,cx-12,y-11,cx-12,y-5);R(cx-3,y-26,6,11,b);R(cx-3,y-26,2,10,l);EB(cx-2,y-31,5,6,b);L(cx+2,y-23,cx+7,y-18,b,2);R(cx-1,y-16,3,8,sh(b))}
// el agua, con el reflejo roto de las columnas
for(let y=A+7;y<4;y++){const u=(y-A-7)/52;R(-24,y,w+48,1,mix('#a8d0d0','#5a9cac',u))}
N(15,i=>{const x=cx-112+i*16,q=5+hs(i,3)*5;N(6,j=>R(x+sin(j*2+i)*2,A+9+j*3,q-j*.5,1,'#ecdccc'+['a0','90','78','60','48','30'][j]))});N(12,j=>R(cx-12+sin(j*1.9)*3,A+9+j*3,24-j,1,'#ecdccc'+(j<5?'a0':'60')));
N(130,i=>{const v=hs(i,12),y=A+8+v*44;R(-20+hs(i,11)*(w+30),y,3+v*9,1,i%3?'#d0eeec70':'#3f809870')});
// a lo lejos, más barcas
Q([[-8,-38,RO],[140,-41,AZ],[258,-39,k2],[316,-40,RO]],([x,y,c])=>{pg(c,x,y,x+20,y,x+17,y+4,x+3,y+4);R(x,y-1,20,1,CR);Q([5,12],a=>{R(x+a-1,y-5,5,4,a>5?k2:RO);EB(x+a-1,y-10,5,6,'#e0a888');R(x+a-1,y-10,5,2,'#5a3a40')});L(x+9,y-1,x+14,y+6,'#d8b088');R(x+2,y+5,16,1,'#e8fbf460')});
aire(-24,A-90,w+48,96,'3c');aire(-24,A-10,w+48,60,'18');
// teatrillo de títeres
R(20,-58,54,58,RO);N(6,i=>R(20+i*9,-58,5,58,'#f0dcc0'));R(66,-58,8,58,MO+'40');R(25,-49,44,24,'#4a3a68');N(9,i=>P(28+hs(i,41)*38,-47+hs(i,42)*12,'#fff0b0'));EB(56,-46,7,7,'#ffe8a0');pg('#5a5a88',25,-25,25,-32,36,-37,46,-31,58,-36,69,-30,69,-25);
pg(kq,25,-49,37,-49,31,-38,25,-32);pg(kq,69,-49,57,-49,63,-38,69,-32);N(8,i=>EB(18+i*7.2,-52,8,7,i%2?AM:kq));R(16,-60,62,8,'#3f7a80');R(16,-60,62,1,'#8ac0b8');txt('TÍTERES',47,-58,CR,1,.5);pg(RO,18,-60,47,-76,76,-60);pg('#f0dcc0',36,-60,47,-76,58,-60);R(47,-84,1,9,MO);pg(AM,48,-84,57,-81,48,-78);R(18,-25,58,3,'#e0b070');R(18,-25,58,1,CR);e.lu.push([25,-49,44,24]);e.halo.push([47,-37,34,'#ffc880']);Q([22,72],x=>e.LB.push([x,-50,LU]));
// caseta del embarcadero
{const x=338;R(x,-46,56,46,'#d8c4a8');N(9,i=>R(x+i*6.5,-46,1,46,'#b8a08c'));R(x+50,-46,6,46,'#b8a08c');pg('#6a8a78',x-6,-46,x+62,-46,x+50,-62,x+6,-62);N(9,i=>L(x+7+i*5.2,-62,x-4+i*8,-47,'#527264'));R(x+5,-64,46,2,'#94b09c');R(x-7,-47,70,2,'#94b09c');N(12,i=>pg('#e8dcc4',x-6+i*5.7,-45,x-0.5+i*5.7,-45,x-3+i*5.7,-41));
R(x+6,-36,26,18,'#5a4a68');EB(x+9,-38,20,20,'#ffd08a30');gente(x+18,-8,{top:'#4a78a8',pelo:'#5a3a38',big:1,d:-1,som:'#e8d8b0'});R(x+4,-18,30,18,'#c0a890');R(x+4,-19,30,2,CR);R(x+37,-32,11,32,'#7a6a78');R(x+38,-31,9,31,'#5a8080');P(x+45,-16,AM);cart('BARCAS',x+28,-60,'#a8485a');e.lu.push([x+6,-36,26,18]);e.halo.push([x+19,-28,30,'#ffc070']);e.LB.push([x+19,-34,LU]);
N(3,i=>{const a=x-4-i*4;L(a,0,a+5,-44+i*3,k0,1);EB(a+3,-51+i*3,4,9,['#e0c090','#d87a68','#e0c090'][i])});}
// baranda de hierro y faroles del muelle
R(-2,-15,18,2,HI);R(78,-15,258,1,HI);R(78,-14,258,1,kf);for(let x=80;x<336;x+=6)R(x,-14,1,14,HI);R(78,-3,258,1,HI);Q([80,144,208,272,334],x=>{R(x-1,-17,3,17,HI);EB(x-1,-20,4,4,kf)});
farola(8,0,e,70);farola(410,0,e,70);ovillo(362,-64,GT[0]);
gente(236,0,{atras:1,top:k2,pelo:'#d8d0d0',rod:1,falda:'#6a5a80'});gente(248,0,{atras:1,top:'#5a7a88',pelo:'#c8c0c4',boi:'#5a5468'});michi(262,0,{c:GT[4],atras:1,sit:1});
aire(16,-90,64,92,'20');aire(330,-70,70,72,'20');Q([[78,58],[275,60]],([x,n])=>{aire(x,-50,n,52,'20');aire(x+6,-44,n-12,46,'1c')});borde(w,-190)},
piso(w,h){ // muelle de tablas y el estanque en corte
for(let y=0;y<h;y++){const u=clamp((y-14)/80,0,1);R(0,y,w,1,mix('#4a94a4','#2f5a78',u))}
N(9,i=>{const x=10+i*50;pg('#a8e0dc1c',x,24,x+16,24,x-14,h,x-46,h)});N(60,i=>R(hs(i,1)*(w-12),26+hs(i,2)*62,4+hs(i,3)*9,1,i%2?'#7ac0c430':'#28506c60'));
R(0,0,w,10,'#b88a64');for(let x=0;x<w;x+=12){R(x,3,11,7,(x/12)%3?'#b88862':'#a87a58');R(x+11,2,1,8,'#7a5648');R(x,9,12,1,kj);P(x+2,4,k8);P(x+8,4,k8)}R(0,0,w,1,ki);R(0,1,w,1,'#ecd4b0');R(0,2,w,1,'#cca27a');R(0,10,w,4,'#7a5648');R(0,13,w,1,'#5a4048');
R(0,19,w,1,'#c8f0ec');for(let x=0;x<w;x++)if(x%14<9)P(x,18,'#e8fbf4');R(0,14,w,4,'#3a4a60');
Q([18,102,186,270,354,406],x=>{R(x,10,8,h,'#7a5a50');R(x,10,2,h,'#a07860');R(x+6,10,2,h,'#58424a');EB(x-1,20,10,5,'#5a9080');N(6,i=>R(x+i%3*2,26+i*4,3,2,'#5a907a'))});
// el fondo de barro, con lo que siempre aparece cuando vacían el estanque
for(let x=0;x<w;x++){const b=84+rd(3*sin(x*PI/35)+1.5*sin(x*PI/70*3));R(x,b,1,h-b,'#5a5058');P(x,b,'#8a7a70');if(x%7===0)R(x,b+4+(x%5)*3,3,1,'#6e6064')}
N(26,i=>{const x=hs(i,21)*w,k=8+hs(i,22)*16;tl(i%2?'#4a8a78':'#5a9c80',2,x,86,x+2,86-k*.5,x-1,86-k)});
{const c='#c89878';R(50,68,2,17,c);R(50,77,11,2,c);R(60,78,2,8,c);R(50,69,2,1,CR);R(136,80,14,5,'#8a5a50');R(136,74,6,7,'#8a5a50');R(136,74,6,1,'#b87a68');tl('#d8a868',2,220,86,250,74);R(249,70,7,5,'#d8a868');EB(306,76,12,11,AM);EB(309,79,6,5,'#8a6a48');R(311,74,2,3,AM);EB(378,79,8,7,'#d86a5a');R(378,82,8,1,CR)}},
vivo(w,t){const n=fl(t*2.2)%4,m=[0,1,2,1][n];D(barca(m,'#5a8a78',0),148+9*sin(t*.22),-66);D(barca([1,2,1,0][n],'#d88a58',1),211+7*sin(t*.19+2),-61);
Q([[143,-23,0],[155,-21,1],[165,-19,2]],([x,y,i])=>D(patoF(fl(t*1.4+i)%2),x+8*sin(t*.3)-i*0,y+rd(sin(t*2+i)*.6)));
D(titere(fl(t*3)%2),27,-49);Q([0,1,2],k=>D(pibe(k,(t*1.3+k*.4)%1<.3?1:0),22+k*16,-19));
D(acord(fl(t*2)%2),178,-31);N(3,i=>{const u=(t*.4+i/3)%1;al(1-u,()=>D(nota(i%2),200+u*16+sin(u*9+i)*3,-24-u*34))});
Q([[60,34,'#d88a50',9],[230,52,'#a8b0a8',7],[330,38,'#e0b058',-0]],([x,y,c,v],i)=>{D(carpa(fl(t*3+i)%2,c),x+rd(26*sin(t*.25+i*2)),y+rd(2*sin(t+i)))});N(4,i=>{const u=(t*.3+i/4)%1;P(256+i%2*3,78-u*56,'#d8f4f0')});luz('retiro',Re,t)},
piezas:[{x:80,f:()=>S(56,52,()=>{ // el baúl de los títeres y su decorado
R(8,5,40,22,'#5a4ab0');EB(30,7,12,12,'#ffe070');N(7,i=>P(11+hs(i,51)*20,8+hs(i,52)*9,W));pg('#38a078',8,27,8,20,18,14,28,20,38,15,48,21,48,27);R(18,15,8,12,'#f0c8a0');pg(RO,16,15,28,15,22,9);R(21,20,3,7,'#7a3a48');R(8,5,2,22,'#ffd060');R(46,5,2,22,'#ffd060');tabla(6,2,44,'#e8a840');
R(1,28,54,24,'#e0484e');R(1,28,3,24,'#ff8a7a');R(50,28,5,24,'#a8304a');Q([12,38],x=>{R(x,28,4,24,ka);P(x+1,32,CM);P(x+1,46,CM)});R(23,36,10,8,ka);R(27,39,2,3,INK);R(1,49,54,3,'#a8304a');tabla(0,25,56,'#ff7a60')}),pl:[[0,56,27],[6,50,50]]},
{x:277,f:()=>S(58,50,()=>{ // salvavidas y remos apilados
Q([0,1],i=>{const y=43-i*7;EB(1,y,20,8,'#ff6a4a');Q([3,15],x=>R(x,y,4,8,W));EB(37,y,20,8,'#ff6a4a');Q([39,51],x=>R(x,y,4,8,W))});R(3,24,52,14,'#2f88b8');R(3,24,3,14,'#7ac8e8');R(50,24,5,14,'#205a88');txt('REMOS',29,29,CM,1,.5);R(22,38,14,12,'#205a88');tabla(0,22,58,'#48a8d0');R(18,3,26,19,'#f0b048');R(18,3,2,19,'#ffe090');R(40,3,4,19,'#b87830');N(3,i=>R(21,7+i*5,18,1,'#b87830'));EB(25,7,11,11,CM);EB(28,10,5,5,'#f0b048');tabla(16,1,30,'#e89840')}),pl:[[0,58,28],[16,46,49]]}],
obst:[{b:'wk',v:24,n:2,fps:7,x:172,hb:[14,12],f:i=>S(21,17,()=>{const c='#f8f4e8';EB(5,6,15,9,c);pg(c,16,8,22,3,20,11);EB(8,7,10,6,'#c8d4e8');EB(1,0,9,9,c);R(4,7,5,3,'#40b0e0');R(-1,4,4,3,kr);R(3,3,2,2,INK);R(4,0,4,1,kl);R(9+i*3,14,2,3,kr);R(8+i*3,16,3,1,kr);R(14-i*3,14,2,3,'#e07818');R(13-i*3,16,3,1,'#e07818')})},
{b:'rl',n:8,v:34,x:246,f:i=>memo('pelota',()=>giro(7,(u,v,r)=>r>43?'#7a3a20':abs(u)<1||abs(v+u*u*.08-4)<.8||abs(v-u*u*.08+4)<.8?'#5a2a20':v<-4?'#f0b060':'#c8763a'))[i]},
{b:'hg',x:360,y:[7,7],hb:[14,10],n:2,fps:3,f:i=>S(20,54,()=>{const k=i?1:0; // marioneta colgada de su cruz
R(2,1,16,3,'#d89850');R(8,-1,4,7,'#a86a38');L(3,4,3+k,37,CM);L(16,4,16-k,37,CM);L(10,5,10,26,CM);EB(5,26,11,11,'#ffd8b0');pg('#3a9ae8',4,29,16,29,10,20);R(9,19,3,2,k1);R(7,31,2,2,INK);R(12,31,2,2,INK);R(9,33,2,2,'#ff5a5a');pg(ks,6,37,15,37,17,48,4,48);N(3,j=>R(10,39+j*3,1,1,CM));L(6,38,2+k,37-k,ks,2);L(14,38,17-k,37-k,ks,2);R(6+k,48,3,5,k1);R(12-k,48,3,5,k1);R(5+k,52,4,2,'#5a3a70');R(12-k,52,4,2,'#5a3a70')})}]};
MAD.esc.retiro=Re;
/* ---------- cristal: el Palacio de Cristal, que deja pasar el cielo de la hora, con cipreses de los pantanos en el agua ---------- */
const cipres=(x,y,h,s)=>{const C=['#a8604c','#c47c50','#dca064'];for(let j=0;j<h;j++){const q=2.2+(j<16?(16-j)**1.6*.085:0)*(1+.25*sin(j))-(j/h)*1;R(x-q,y-j-1,q*2+1,1,kn);R(x+q*.3,y-j-1,q*.7+1,1,'#745c60');P(x-q,y-j-1,'#bc9c86')}Q([[-6,14],[-2,12],[3,15],[7,10]],([a,k])=>L(x+a,y,x+a*.35,y-k,'#6a5458'));Q([-13,-9,11,15],a=>{EB(x+a,y-5,3,7,kn);P(x+a,y-4,'#bc9c86')}); // tronco acanalado y rodillas
const n=fl(h/7);N(n,i=>{const u=i/n,b=y-h*.32-u*h*.74,q=(1-u)**.8*19+3;N(3,k=>{const d=k%2?1:-1,c=C[(i+k)%3];for(let a=0;a<q;a++){const v=a/q;R(x+d*a-1,b+v*v*7+k*2,2,5*(1-v)+1,a<3?C[0]:c);if((a+i)%4===0)R(x+d*a,b+v*v*7+5+k*2,1,3,C[(i+k+1)%3])}});L(x,b,x-q*.6,b+2,'#745c60')});R(x-2,y-h*1.05,4,8,C[0]);R(x-1,y-h*1.1,2,6,C[1])};
const cisne=n=>memo('cis'+n,()=>draw(30,24,()=>{const c='#4a4460',l='#6e6888';EB(7,10,20,10,c);pg(c,22,12,29,6,27,16);N(4,i=>EB(11+i*4,9+i%2,7,5,i%2?l:'#5c5674'));const d=n;tl(c,3,10,14,5+d,11,6+d,4,3+d,3);EB(1+d,1,7,6,c);R(0+d,4,3,2,'#e0505a');P(d,4,CR);P(3+d,3,CR);R(4,20,24,1,'#e8fbf490');R(8,22,14,1,'#e8fbf450')}));
const chorro=n=>memo('cho'+n,()=>draw(34,34,()=>{N(5,k=>{const a=(k-2)*6.2,h=26-abs(k-2)*5;for(let i=0;i<14;i++){const u=i/13,x=17+a*u,y=32-h*4*u*(1-u*.62)*.72;if((i+n+k)%4)R(x,y,i<5?2:1,i<9?3:2,(i+n)%3?'#e8fafacc':'#b8e0e8cc')}});N(6,i=>R(4+i*5,31+(i+n)%2,3,1,'#f4ffff'))}));
const pintora=n=>memo('pin'+n,()=>draw(40,34,()=>{L(22,33,28,2,kt);L(34,33,29,2,kt);L(30,33,29,16,'#8a6048');R(19,8,20,17,CR);R(20,9,18,15,'#8ac4e0');R(20,19,18,5,'#7aa87a');EB(23,13,12,9,ku);R(23,17,12,5,ku);EB(26,10,6,6,ku);N(3,i=>R(24+i*4,15,1,7,'#7a98a8'));R(18,25,22,2,kt);
gente(9,32,{top:'#d8a048',falda:'#5a6a98',pelo:'#8a4a3a',rod:1,del:'#f0e8d8',br:[[-4,13],[8,n?6:10]]});L(18,n?16:20,21,n?14:18,km);P(21,n?14:18,RO);EB(2,23,7,5,k0);P(4,24,RO);P(6,25,AZ)}));
const barre=n=>memo('bre'+n,()=>draw(34,28,()=>{gente(22,27,{d:-1,top:'#5a8a6a',bot:'#4a6a58',som:'#d8b878',big:1,pelo:'#8a8088',br:[[-8,10+n],[-3,12]]});const a=n*3;L(18,10,8-a,24,k0);pg('#d8a850',9-a,22,12-a,24,7-a,28,1-a,28)}));
const monton=n=>memo('mon'+n,()=>draw(26,14,()=>{if(n){pg(GT[0],8,8,8,2,12,5);pg(GT[0],15,5,19,2,19,8);EB(7,4,13,9,GT[0]);R(10,7,2,2,INK);R(15,7,2,2,INK)}N(46,i=>{const u=hs(i,61)*2-1,v=hs(i,62);R(13+u*12*(1-v*.55),13-v*7*(n?.5:1),3,2,['#c8784a','#e0a050','#a86048','#d8b060'][i%4])})})); // en el montón de hojas hay alguien
const Cr={w:400,perfil:[[56,16,28,4],[316,-16,28,4]],lu:[],halo:[],LB:[],
fondo(w){const e=Cr;e.lu.length=e.halo.length=e.LB.length=0;Q([[96,-71,62,46],[238,-71,62,46],[156,-91,84,66],[162,-122,72,60,1]],q=>e.lu.push([q[0],q[1],q[2],q[3],q[4],"70"])); // de noche queda encendido por dentro
const B=-16,cx=198,F='#f6f6ee',F2='#8298ac',V='#c4e8f25c',HB=-28;
// castaños del parque: bajos, para que por los vidrios se vea el cielo
N(34,i=>{const x=-22+i*13.5,m=abs(x-cx)<112,r=12+hs(i,1)*8,b=HB-(m?4:10+hs(i,2)*18);EB(x-r,b-r*1.2,r*2,r*2.4,['#7ca47c','#98a468','#6e9678'][i%3]);EB(x-r*.7,b-r*1.1,r*1.1,r*.7,['#9cbc8c','#c0b474','#8cae88'][i%3])});
R(-24,HB,w+48,30,'#a4b880');N(60,i=>R(hs(i,3)*w,HB+1+hs(i,4)*6,3,1,i%2?'#c4cc94':'#88a470'));
// la laguna a los dos lados
Q([[-24,108],[292,132]],([x,n])=>{for(let y=-22;y<4;y++)R(x,y,n,1,mix('#a0c4bc','#5c94a0',(y+22)/26));R(x,-23,n,2,'#d8ccb8');N(34,i=>R(x+hs(i,5)*(n-10),-19+hs(i,6)*19,4+hs(i,7)*8,1,i%3?'#d4ece470':'#3f7c8880'))});
aire(-24,-150,w+48,156,'34');
// el palacio: primero lo de adentro, después el vidrio y los hierros
const y0=B-9,al1=y0-46;R(94,y0-3,208,4,'#d8c8b4');
Q([[112,GT[1],1],[272,GT[3],-1]],([x,c,d])=>{pg('#5e9468',x-9,y0,x-16,y0-16,x-6,y0-12,x-2,y0-22,x+2,y0-12,x+12,y0-17,x+7,y0);R(x-5,y0-6,9,7,LA)});gente(166,y0+1,{top:'#c86a6a',pelo:'#5a3a38',br:[[4,2],[7,3]]});gente(177,y0+1,{d:-1,top:AZ,som:'#e8d8a8'});gente(224,y0+1,{top:'#6a9a80',falda:'#6a9a80',pelo:'#8a5a40',largo:1});michi(234,y0+1,{c:GT[0],top:k2,d:-1});
N(7,i=>{const x=104+i*31;R(x,al1-4,1,50,'#b8c8cc80')}); // las columnas del otro lado
const vidrio=(x,n,top,arr,paso)=>{R(x,top,n,y0-top,V);const k=rd(n/paso);N(k,i=>{const a=rd(x+i*n/k),b=rd(x+(i+1)*n/k)-a;R(a,top+arr,b,1,F2);for(let y=y0-9;y>top+arr;y-=9)R(a,y,b,1,'#eef4f0d0');for(let u=1;u<b;u++){const v=(u-b/2)/(b/2),h=rd((b/2)*sqrt(max(0,1-v*v)));R(a+u,top+arr+b/2-h,1,1,F);if(b/2-h>0)R(a+u,top+arr,1,b/2-h,'#dfe6e460')}R(a+rd(b/2),top+arr+1,1,y0-top-arr,'#eef4f0d0');R(a,top,2,y0-top,F);R(a+1,top,1,y0-top,F2)});R(x+n-2,top,2,y0-top,F2);R(x-1,top-1,n+2,3,F);R(x-1,top+2,n+2,1,F2);R(x-1,y0-2,n+2,3,F)};
const curva=(x,n,y,h,q,k)=>{for(let j=0;j<h;j++){const u=(j+.5)/h,m=q+(n/2-q)*sqrt(1-u*u),c=x+n/2;R(c-m,y-j-1,m*2,1,V);P(c-m,y-j-1,F);P(c-m+1,y-j-1,F);P(c+m-1,y-j-1,F2);P(c+m-2,y-j-1,F);N(k-1,i=>P(c-m+m*2*(i+1)/k,y-j-1,i%2?F:F2));if(j%7===6)R(c-m,y-j-1,m*2,1,'#eef4f0d0')}};
curva(96,68,al1-1,17,24,8);curva(232,68,al1-1,17,24,8);R(105,al1-19,48,2,F);R(243,al1-19,48,2,F);
vidrio(94,66,al1,0,16.5);vidrio(236,66,al1,0,16.5);
// el cuerpo del medio, la cúpula y su linterna
const al2=y0-66;vidrio(154,88,al2,0,14.7);curva(158,80,al2-1,32,11,10);R(cx-13,al2-35,26,3,F);R(cx-13,al2-32,26,1,F2);R(cx-9,al2-43,18,8,V);N(5,i=>R(cx-9+i*4.4,al2-43,1,8,i%2?F2:F));curva(cx-10,20,al2-43,6,2,4);R(cx-11,al2-44,22,2,F);R(cx,al2-56,1,8,F);R(cx-1,al2-53,3,2,F);
// pórtico de columnas jónicas
N(17,i=>{const v=i/8-1,h=16*sqrt(1-v*v);R(cx-17+i*2,y0-34-h,2,h>8?4:6,F);R(cx-17+i*2,y0-30-h,2,1,F2)});Q([cx-27,cx-19,cx+15,cx+23],x=>{R(x,y0-32,4,32,F);R(x+3,y0-32,1,32,F2);R(x-1,y0-34,6,3,'#fffaf0');R(x-1,y0-3,6,3,F)});R(cx-29,y0-37,14,3,F);R(cx+13,y0-37,16,3,F);R(cx-15,y0-28,30,28,'#7a98a448');Q([cx-15,cx-1,cx+13],x=>R(x,y0-28,2,28,F));R(cx-15,y0-29,30,2,F);
// brillos que cruzan los vidrios
Q([[104,30,12],[128,30,4],[180,52,10],[196,52,3],[246,30,10],[276,30,5]],([x,h,n])=>pg('#ffffff38',x,y0-3,x+n,y0-3,x+n+h*.6,y0-3-h,x+h*.6,y0-3-h));pg('#ffffff40',172,al2-2,179,al2-2,188,al2-27,184,al2-29);
// zócalo con el friso de azulejos y las gradas
R(92,y0,212,9,GR);R(92,y0,212,1,kv);R(92,y0+8,212,1,GN);N(26,i=>{const x=94+i*8;if(abs(x+4-cx)<30)return;R(x,y0+2,7,5,'#f4ecd8');EB(x+1,y0+2,5,5,i%2?'#5a88b8':'#e0b050');P(x+3,y0+4,i%2?'#f0d070':'#5a88b8')});N(4,i=>{R(cx-30-i*2,y0+1+i*2,60+i*4,2,i%2?'#c4bab4':'#e4dcd0');R(cx-30-i*2,y0+1+i*2,60+i*4,1,kv)});
// los cipreses con los pies en el agua y el castaño de la pintora
cipres(23,-3,112);cipres(74,B-3,84);cipres(330,-8,88);
plat(384,0,64,8);copa(372,-86,26,28,['#7a8c58','#a8a458','#d8a858']);N(12,i=>{const x=354+hs(i,71)*36,y=-100+hs(i,72)*38;EB(x,y,5,5,'#a8b850');P(x+2,y+2,'#8a4a38')});
R(344,-15,38,1,HI);R(344,-9,38,1,HI);N(10,i=>R(344+i*4,-15,1,15,HI));R(20,-9,44,1,HI);R(20,-14,38,1,HI);N(9,i=>R(20+i*4.5,-14,1,14,HI));
e.halo.push([cx,-60,62,k5],[cx,-60,40,k5],[126,-46,32,k5],[268,-46,32,k5]);Q([112,143,253,284,cx],x=>e.LB.push([x,al1+12,LU]));
N(30,i=>R(90+hs(i,81)*220,B-2-hs(i,82)*2,3,1,['#d8a050','#c0704c'][i%2]));
Q([[98,60],[244,62]],([x,n])=>{aire(x,B-52,n,52,'20');aire(x+6,B-46,n-12,46,'1c')});borde(w,-240)},
piso(w,h){const cx=198;for(let y=0;y<h;y++)R(0,y,w,1,mix('#7ab0b4','#34647a',clamp((y-12)/90,0,1)));
// el palacio de cabeza en el agua, roto por las ondas
N(96,j=>{const y=16+j,o=rd(sin(j*.9)*2+sin(j*.37)*1.5),a=['60','50','40','30','20','14'][fl(j/17)],r=(x,n,c)=>R(x+o,y,n,1,c+a);if(j%5===4)return;if(j<8){r(92,212,'#f4e8d8');return}
const q=j-8;if(q<46){N(5,i=>{r(94+i*16.5,3,W);r(236+i*16.5,3,W)})}else if(q<64){const m=(q-46)*.6;r(96+m,62-m*2,kw);r(236+m,62-m*2,kw)}if(q<66)N(7,i=>r(154+i*14.4,3,W));else{const u=(q-66)/32,m=11+29*sqrt(max(0,1-u*u));r(cx-m,m*2,kw)}});
N(120,i=>R(hs(i,1)*(w-14),16+hs(i,2)*(h-18),4+hs(i,3)*11,1,i%3?'#d8f4ee50':'#28586c60'));
Q([[16,46],[74,38],[332,44],[388,30]],([x,n])=>N(n,j=>{if(j%4<3)R(x-3+sin(j*.8)*2,14+j*1.6,7-j*.08,1,'#8a5a4c70')}));
// gradas que se hunden en la laguna
N(6,i=>{const y=11+i*5,q=50-i*4;R(cx-q,y,q*2,5,mix('#d4ccc4','#5c94a0',i*.15));R(cx-q,y,q*2,1,mix(kv,'#7ab0b4',i*.15))});
R(0,3,w,9,GO);N(w/14,i=>{const x=i*14;R(x,3,13,4,i%3?'#c8c0bc':'#bab0b0');R(x-6,8,13,3,i%2?'#b4acae':'#c0b8b4')});R(0,0,w,1,ki);R(0,1,w,1,'#f0e4d0');R(0,2,w,1,'#c0b4b0');R(0,12,w,1,'#4a6a78');N(w/7,i=>{if(hs(i,9)>.55)R(i*7,12,3,2+hs(i,8)*3,'#5a9068')});
// nenúfares
Q([[36,32],[60,44],[118,56],[286,40],[306,54],[360,34],[96,84],[262,88],[20,74],[376,78]],([x,y],i)=>{EB(x-8,y,16,5,'#5a9a6c');EB(x-7,y,12,3,'#7cb884');pg('#4a8088',x,y+2,x+8,y,x+8,y+3);if(i%2===0){EB(x-4,y-4,7,5,'#f0b8c8');EB(x-2,y-5,3,5,'#fff0f0');P(x-1,y-2,AM)}});
Q([[60,42]],([x,y])=>{EB(x-3,y-4,8,5,kx);EB(x-3,y-6,3,3,kx);EB(x+1,y-6,3,3,kx);P(x-2,y-5,INK);P(x+2,y-5,INK)})},
vivo(w,t){const B=-16;D(chorro(fl(t*8)%4),30,-42);D(cisne(fl(t*.7)%2),26+rd(8*sin(t*.2)),-33);D(cisne(fl(t*.6+.5)%2),302+rd(5*sin(t*.23+1)),B+48);
D(barre(fl(t*2)%2),176,B-27);D(monton((t*.35)%1<.6?1:0),156,B-13);D(pintora(fl(t*1.5)%2),346,-33);
N(4,i=>{const s=(t*.8+i*.27)%1;if(s<.2){const [x,y]=[[186,-104],[122,-70],[262,-64],[214,-92]][i];R(x-2,y,5,1,'#ffffffd0');R(x,y-2,1,5,'#ffffffd0')}});
N(5,i=>{const u=(t*.12+i*.2)%1,x=[14,70,372,390,330][i]+sin(u*11+i)*8;D(hojita(fl(t*2+i)%4),x,-78+u*(i===1?58:72))});
Q([[110,40,'#e08a50'],[240,58,'#f0e0d0'],[330,66,'#d8a050']],([x,y,c],i)=>D(carpa(fl(t*3+i)%2,c),x+rd(18*sin(t*.3+i*2)),y+rd(2*sin(t+i))));luz('cristal',Cr,t)},
piezas:[{x:100,f:()=>S(56,52,()=>{ // jardinera de hierro y su invernadero chico
R(14,3,30,23,'#a8e8f0');EB(16,12,12,14,'#38a060');EB(28,10,13,16,'#58c070');Q([[19,13],[25,17],[32,12],[36,18]],([x,y],i)=>{EB(x,y,5,5,i%2?'#ff6a9a':k1);P(x+2,y+2,CM)});Q([14,28,42],x=>R(x,3,2,23,CM));R(14,13,30,1,CM);L(18,22,26,6,'#ffffff90',2);tabla(12,0,34,'#58a8a0');
R(2,28,52,20,'#2f8a80');R(2,28,3,20,'#70d0b8');R(50,28,4,20,kc);N(4,i=>{const x=7+i*11;EB(x,31,9,13,kc);EB(x+2,33,5,9,'#ffc848');EB(x+3,35,3,5,'#e85a50')});R(4,48,6,4,kc);R(46,48,6,4,kc);tabla(0,25,56,'#58b8a0')}),pl:[[0,56,27],[12,46,52]]},
{x:246,f:()=>S(58,54,()=>{ // el carrito de las castañas
Q([25,52],x=>R(x,6,2,24,'#8a5a40'));N(5,i=>{R(22+i*7,3,7,7,i%2?CM:'#e85048');EB(22+i*7,7,7,6,i%2?CM:'#e85048')});R(30,21,20,7,'#4a4458');N(5,i=>{EB(30+i*4,18+i%2,5,5,'#a8542c');P(32+i*4,19+i%2,'#f0b070')});R(31,26,18,2,'#ff8a30');tabla(21,1,37,'#c83a40');
R(2,28,54,15,'#c83a40');R(2,28,3,15,'#ff8070');R(52,28,4,15,'#8a2438');R(6,31,46,9,CM);txt('CASTAÑAS',29,33,'#8a3a28',1,.5);tabla(0,26,58,'#e89a48');Q([6,38],x=>{EB(x,39,14,14,ky);EB(x+2,41,10,10,'#f0b850');R(x+6,41,2,10,ky);R(x+2,45,10,2,ky)});R(5,18,10,7,'#fff0c8');R(5,18,10,2,'#e8b860');EB(6,15,8,5,'#a8542c')}),pl:[[0,58,28],[21,58,53]]}],
obst:[{b:'hp',n:2,v:24,bh:15,per:.85,x:28,hb:[14,12],f:i=>S(22,18,()=>{const c='#e8602c';EB(12,1,9,14,c);EB(14,-1,7,8,'#ff8a48');EB(15,4,3,8,'#ffb070');EB(5,7,12,9,c);EB(1,3,9,8,c);pg(c,3,5,2,-1,6,3);pg(c,6,4,8,-1,9,5);EB(4,9,6,6,'#fff0dc');R(3,6,2,2,INK);P(1,8,INK);EB(0,10,5,5,'#8a4a24');P(1,11,'#e8b070');R(i?4:6,15,4,2,c);R(i?13:11,15,4,2,'#b84420')})},
{b:'st',x:176,f:()=>S(20,14,()=>{ // caja de pinturas
Q([[4,k1,-3],[8,'#3a9ae8',-1],[12,'#e8485a',-2]],([x,c,k])=>{L(x,8,x-1,2,'#f0b060',2);R(x-1,k+3,2,3,c)});R(0,7,20,7,'#d8803a');R(0,7,20,1,CM);R(0,7,2,7,'#ffb870');R(17,8,3,6,'#a05028');N(4,i=>EB(3+i*4,9,3,3,['#e8485a',k1,'#48c078','#8a5ad8'][i]));R(2,13,16,1,'#a05028')})},
{b:'fl',v:50,y:[8,9],amp:1,n:2,x:222,f:i=>S(26,14,()=>{const c='#2e3a68';R(16,6,9,3,'#2f8a90');R(17,8,8,1,c);EB(5,4,14,7,c);EB(7,7,10,5,W);EB(1,2,8,7,c);R(-1,5,3,2,'#ffc040');R(3,4,2,2,CM);P(3,4,INK);if(i){pg('#4a6ac8',8,6,17,6,20,13,13,13);pg(W,12,10,18,10,19,13,14,13)}else{pg('#4a6ac8',8,6,17,6,21,-1,13,-1);pg(W,13,2,19,2,21,-1,14,-1)}})}]};
MAD.esc.cristal=Cr;
}
camino(17, { st: 'paseoMadrid', say: ['EL PASEO', 'THE STROLL', 'O PASSEIO'], cartel: ['EL PASEO', '#c87858', '#fff0d0', '#3f6a58'], base: '#7ab8e8', bajo: '#4c4048',
  salida: () => RK.salida({ wall: '#d8b090', line: '#b88868', cap: '#58607a', capS: '#40465c', frame: '#d0c8c0', door: '#a83a40', plain: 1 }),
  inicio: 'rastro', final: 'granvia', mazo: ['plazamayor', 'atocha', 'metro', 'moyano', 'retiro', 'cristal'], foto: ['cristal', 20], ...MAD });
}
