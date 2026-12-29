'use strict';
/* ============ Hawai:del_mar_al_volcan ============ */
{
const HAW = { esc: {} };
/* Hawái, parte A: lejos, luz, la playa de Waikiki (inicio), el volcán (final) y la cola. */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),N=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k);
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),md=(a,b)=>((a%b)+b)%b;
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)};
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q}; // tiñe solo lo ya pintado
const Z='#fffdf4',CR='#fff0d0',TQ='#30b8c0',BR='#ff7a3a',RO='#ffb0a0',RJ='#d8483c',AM='#ffd060',TI='#b0583a',MA='#a87450',MO='#5a4068',AR='#f6dcac',AS='#d8a884',FU='#e85a8a';
const G0='#e8954a',G1='#6a6478',G2='#f4e6d0',G3='#a89cac',G4='#c88a58';
const sh=(c,k=.22)=>mix(c,'#4a4888',k);

/* ---------- lejos: mañana de nácar, día turquesa, ocaso magenta y noche de estrellas. Cada capa horneada con las cuatro luces ---------- */
const LZ=[
 {ci:['#4a98cc','#86c8d8','#c4e6d8','#ffe6c0','#ffc4a4'],n:[Z,'#ffe4cc','#e8b8ac'],ag:['#b8e4d4','#50bcc4','#2a8cb8'],br:'#fff6dc',ce:'#1f6c9c',ve:'#e4d4c8',k:.3,dh:['#b8a070','#8a9860','#7c7460'],pa:['#5aa468','#348458','#285c54'],es:['#7c8894','#6c7888'],so:'#fff6cc',pj:'#5a6488'},
 {ci:['#2c8cd0','#5cb4e2','#94d6ec','#c4ecee','#e6f8e8'],n:[Z,'#dcf2f4','#a8d0e0'],ag:['#6cd8cc','#30acc4','#2070b0'],br:'#f8fffa',ce:'#185c96',ve:'#b4dcdc',k:.28,dh:['#b0a068','#749454','#6c7058'],pa:['#58ac60','#2f8a54','#226050'],es:['#6c8898','#5c788c'],so:'#fffce0',pj:'#3c6488'},
 {ci:['#46388c','#94489c','#e0588a','#fc9070','#ffcc78'],n:['#ffd0a0','#f88890','#a8508c'],ag:['#ffbc78','#d4708a','#74489a'],br:'#fff0b0',ce:'#54387c',ve:'#e88690',k:.32,dh:['#b87860','#906858','#6c4c68'],pa:['#8a7c68','#5e6468','#4a4468'],es:['#74487c','#5c3a70'],so:'#fff2b8',pj:'#4a3068'},
 {ci:['#0c1030','#161a44','#24265c','#3c3276','#5e4088'],n:['#4c4684','#383870','#282a5a'],ag:['#4a5090','#2a3676','#181c4c'],br:'#a8c8f0',ce:'#10143c',ve:'#30306a',k:.24,dh:['#443e68','#343660','#282850'],pa:['#2c5060','#243e58','#1c2c4c'],es:['#342a58','#28204a'],so:'#fff2b8',pj:'#141638'}];
const PF=1160,UP=122;
const curva=(l,x)=>{for(let i=1;i<l.length;i++)if(x<=l[i][0]){const [a,b]=l[i-1],[c,d]=l[i];return b+(d-b)*(x-a)/(c-a)}return 0};
const DH=[[0,0],[14,5],[36,17],[60,25],[84,28],[112,27],[134,31],[152,39],[162,44],[172,44],[181,35],[192,23],[206,14],[220,7],[238,0]];
const PIC=[[0,0],[22,22],[40,50],[52,40],[70,62],[84,50],[104,76],[116,60],[136,72],[150,54],[172,66],[190,46],[210,72],[226,58],[246,78],[262,56],[282,60],[302,38],[322,42],[340,20],[362,0]];
const isla=(q,n)=>draw(PF,UP+8,()=>{g.translate(0,UP);const v=(c,k=q.k)=>mix(c,q.ve,k);

 {const X=900,h=x=>{const u=abs(x-X)/232;return u<1?46*(1-u**1.75)+1.2*sin(x*.11)*(1-u):0},c=v(q.es[0],.24),o=v(q.es[1],.2);
 if(n>1){N(9,i=>{const r=98-i*9.6,s=44-i*3.9;EB(X-r,-46-s,r*2,s*1.8,(n>2?BR:'#ffd080')+(i<5?'0e':'1c'))})}
 N(22,i=>{const u=i/22,r=4+u*20,x=X+4+u*46+5*sin(i*1.3);EB(x-r,-50-u*54-r*.5,r*2,r*1.1,(n>2?mix('#ff9a60','#6a4488',u):n>1?mix('#ffc890','#c06890',u):mix(Z,q.ve,.3+u*.3))+(u<.5?'50':'34'))});
 for(let x=X-232;x<X+232;x++){const t=h(x);R(x,-t,1,t+1,c);const g0=hs(fl(x/4),3);if(g0>.45)R(x,-t+4+g0*8,1,t*(.2+g0*.4),mix(c,o,.55));P(x,-t,mix(c,q.br,n>2?.12:.3))}
 R(X-17,-48,36,3,o);R(X-20,-47,3,2,c);if(n>1){R(X-14,-47,30,2,BR);R(X-8,-47,18,1,'#ffe08a');tl(n>2?BR:'#ff9a60',1,X+14,-46,X+24,-40,X+36,-37,X+44,-29,X+66,-25,X+74,-17,X+100,-12,X+108,-5,X+122,0);N(7,i=>P(X+[24,36,44,66,74,100,108][i],[-40,-37,-29,-25,-17,-12,-5][i],'#ffe08a'));N(3,i=>EB(X+114+i*6,-7-i*7,13+i*5,10+i*2,(n>2?'#c87880':'#ffd0a8')+'50'))}
 N(16,i=>{const x=X-150+i*20,y=-h(x)*.35;EB(x,y,16+hs(i,3)*18,3,v(q.pa[1],.5)+'90')})}

 for(const [x,h,w] of [[306,15,15],[712,9,13],[736,12,17]]){for(let a=-w;a<=w;a++){const t=h*(1-abs(a/w))**.72;R(x+a,-t,1,t+1,v(a>1?q.pa[2]:q.pa[1]))}R(x-w-3,-1,w*2+6,2,v(AS,.3))}

 {const X=330;if(n<2)N(6,i=>{const r=92-i*2;for(let a=0;a<=PI;a+=.009)P(X+236+cos(a)*r,1-sin(a)*r,['#ff8a90','#ffc080','#fff0a0','#98e0a8','#88c8f0','#b8a0e8'][i]+'66')}); // arco iris
 const fo=x=>x/8.5+.5*sin(x*.13);
 for(let x=0;x<362;x++){const p=fo(x),f=p-fl(p),b=hs(fl(p),2),t=curva(PIC,x)+(f<.5?f:1-f)*7-3;if(t<1)continue;N(t,y=>{const d=y/t,s=f+.12*sin(d*7+fl(p)),c=s<.16+.1*(1-d)?2:s<.5+.14*b?0:1;let k=q.k-.04+(d>.6?(d-.6)*1.25:0);P(X+x,-t+y,v(d>.82&&s>.3?mix(q.pa[1],q.pa[0],.4):q.pa[c],min(k,.78)))});P(X+x,-t,v(lt(q.pa[0],.25)))}
 for(const [x,a,b,s] of [[78,.82,16,1],[126,.8,20,2],[199,.78,12,1],[233,.8,18,2],[270,.76,14,1]]){const T=rd(curva(PIC,x)*a),m=rd(T*.5);const c=n>2?'#a8c0e8':n>1?'#ffe0c8':Z;R(X+x,-T,s,T-m,c);R(X+x-1,-m,s+1,m-b*.4,c+'c0');P(X+x-1,-T-1,c);EB(X+x-7,-b*.7,15,6,c+'50')} // cascadas finas
 N(13,i=>{const x=X+20+i*25+hs(i,8)*12,y=-curva(PIC,x-X)*(.92+hs(i,9)*.2);EB(x-15,y-2,34+hs(i,10)*16,5,q.n[n>2?0:1]+'78');EB(x-8,y-5,20,6,q.n[0]+'70')});
 for(let x=-6;x<372;x++){const h=4+2.5*sin(x*.09)+2*hs(fl(x/3),6);R(X+x,-h,1,h+1,v(x%3?q.pa[1]:q.pa[2],.34))}}

 {const X=26;N(238,x=>{const t=curva(DH,x)+1.1*sin(x*.33)+.8*sin(x*.71);N(t,y=>{const d=y/max(t,1),p=(x+(x>166?-1:1)*y*.35)/9+.4*sin(x*.2),f=p-fl(p),c=f<.24?2:f>.7?0:d>.55?1:0;P(X+x,-t+y,v(d>.74&&f>.2?q.dh[1]:q.dh[c],q.k-.05))});P(X+x,-t,v(lt(q.dh[0],.3)))});
 R(X+164,-46,5,2,v(CR,.2));P(X+166,-47,v(MO,.3));

 N(9,i=>{const x=X+2+i*11+hs(i,5)*4,h=7+hs(i,6)*13,w=6+hs(i,7)*4;R(x,-h,w,h,v(CR,.22));R(x+w-2,-h,2,h,v('#c0a8b0',.25));for(let y=-h+2;y<-3;y+=3)N(3,j=>P(x+1+j*2,y,n>2?(hs(i*9+j,y)>.4?'#ffd890':'#443e68'):v(q.es[1],.25)))});
 N(240,x=>{const h=3+1.6*sin(x*.4)+1.5*hs(x,4);R(X+x,-h,1,h+1,v(q.pa[x%4?1:2],.24))});
 N(17,i=>{const x=X+4+i*13+hs(i,12)*6,h=8+hs(i,13)*6;R(x,-h,1,h,v(q.dh[2]));for(const [a,b] of [[-3,1],[-2,-1],[2,-1],[3,1]])L(x,-h,x+a,-h+b,v(q.pa[1],.16))})}
 R(0,0,PF,1,mix(q.br,q.ag[0],.3))});
const nube=(x,y,w,q,n)=>{N(n,j=>{const u=j/max(1,n-1),a=rd(w*.36*(1-u)**1.6+(j%2)*3),b=rd(w*.3*(1-u)+(j%3)*2);R(x+a,y+j*3,w-a-b,3,q.n[u<.55?0:1]);R(x+a+3,y+j*3-1,(w-a-b)*.45,1,q.n[0])});R(x+w*.1,y+n*3,w*.7,1,q.n[2]);R(x+w*.24,y+n*3+2,w*.34,1,q.n[2])};
const PN=560,nubes=(q,h)=>draw(PN,h,()=>{const n=h>170?11:5;N(n,i=>{const x=rd((i*211+hs(i,2)*50)%PN),y=rd(6+(i+.4)/n*(h-34)),w=rd(30+hs(i,3)*46);for(const d of [-PN,0,PN])nube(x+d,y,w,q,2+i%3)})});
// nubes gordas del alisio, de base chata, paradas sobre el horizonte
const CU=[[16,34,11],[34,26,15],[54,18,17],[76,24,15],[94,32,12],[108,38,8],[44,36,13],[68,36,13]];
const alisio=q=>draw(124,48,()=>{for(const [i,k,s] of [[2,1,0],[1,.86,-1],[0,.6,-2]])for(const [x,y,r] of CU)EB(x-r*k+s,y-r*k+s*1.6,r*2*k,r*2*k,mix(q.n[i],q.ci[3],.22));g.clearRect(0,43,124,5);R(10,41,104,2,mix(q.n[2],q.ci[3],.3));R(24,43,70,1,mix(q.n[2],q.ci[3],.45))});
const cielo=(q,n,hz,alto)=>draw(W,H,()=>{GRAD(0,0,W,hz,q.ci,alto?30:22);R(0,hz,W,H,q.ci[4]);if(n<3)return;

 const A=alto?hz*.02:-18,B=alto?hz*.8:hz*.9,an=alto?40:27,ej=u=>W*(alto?1-u:.98-u*.86);
 N(46,i=>{const u=i/45,x=ej(u),y=A+(B-A)*u,r=an*(.6+.3*sin(i*1.1)+.22*hs(i,1));EB(x-r,y-r*.62,r*2,r*1.24,'#7a6ac808');EB(x-r*.62,y-r*.4,r*1.24,r*.8,i%3?'#a07ad80c':'#ff9ab00a')});
 N(alto?1100:760,i=>{const u=hs(i,31),e=(hs(i,32)+hs(i,33)+hs(i,34)-1.5)*1.15,x=ej(u)+e*an*.55,y=A+(B-A)*u+e*an*.95,gr=abs(e+.16+.18*sin(u*13))<.1;if(y<hz-8&&!gr)P(x,y,['#8a84c8','#b0a0dc','#6a68b0','#d8c8f0','#ffd8c8'][i%5]+(i%4?'a0':''))});
 N(alto?150:86,i=>{const x=hs(i,21)*W,y=hs(i,22)**1.15*hz*.94;P(x,y,i%3?'#b8b8e8':'#fff4dc');if(i%15===0){R(x-1,y,3,1,'#fff4dc');R(x,y-1,1,3,'#fff4dc')}})});
const mar=(q,n)=>draw(520,150,()=>{GRAD(0,0,520,72,q.ag,10);R(0,72,520,80,q.ag[2]);R(0,0,520,1,q.br);
 N(300,i=>{const y=fl(hs(i,1)**1.4*90)+3,x=hs(i,2)*520,w=3+y/6;for(const d of [0,-520])R(x+d,y,w,1,mix(q.ag[1],i%3?q.br:q.ce,.16+hs(i,3)*.3))});
 if(n===1)N(12,i=>{const x=hs(i,51)*520,y=30+hs(i,52)*40;for(const d of [0,-520])EB(x+d,y,30+hs(i,53)*40,4,'#2a90a850')})});
// rompientes: tres tamaños de la misma línea de espuma
const ROM=360,ola=(q,k,n)=>draw(ROM,7,()=>{for(let x=0;x<ROM;x++){const a=sin(x*2*PI/ROM*3+k)+.6*sin(x*2*PI/ROM*7+k*2);if(a<-.35)continue;const h=rd([1,1.6,3][k]*min(1,(a+.35)*.9)+hs(fl(x/3),k)*[0,.6,1][k]);R(x,5-h,1,max(1,h),n>2?'#7aa4d8':q.br);if(k)R(x,5,1,k,mix(q.ag[0],q.br,.3));if(k>1&&x%3)P(x,4,mix(q.ag[1],q.br,.4))}});
// la canoa de viaje: dos cascos, plataforma, choza y dos velas de pinza de cangrejo
const waa=(q,n)=>draw(50,42,()=>{const f=(c,k=.2)=>mix(c,n>2?'#4a3c78':q.ve,k),c=f('#7a4438'),v=f(n>2?'#e89a70':'#d8684c',.12);
 for(const x of [12,29]){pg(v,x,31,x+3,19,x+9,7,x+16,2,x+13,11,x+12,20,x+8,30);pg(f(lt('#d8684c',.3),.12),x+2,29,x+4,20,x+9,9,x+12,5,x+9,14,x+7,24);L(x,33,x+1,14,c);L(x,31,x+16,2,c)}
 pg(f(CR,.3),18,33,20,29,27,29,29,33);tl(c,3,2,31,7,35,24,36,42,35,47,30);R(6,33,36,1,f(CR,.2));R(9,37,32,1,f('#4a2c34'));P(47,29,c);for(const x of [8,33,38]){R(x,30,2,3,f('#c88a5c'));P(x,29,c)}if(n>1)R(22,30,3,2,'#ffe8a0')});
const surfi=(q,k)=>draw(22,14,()=>{const f=c=>mix(c,q.ve,.16);tl(q.br,1,0,12,5,11,13,12,21,13);R(0,13,17,1,q.br);L(4,11,16,9,f(['#fff0a0','#ff9a80'][k]),2);const s=f(['#8a5438','#c08058'][k]);L(9,9,8,6,s,2);L(12,9,10,5,s,2);R(8,3,3,3,f([RJ,TQ][k]));L(8,4,4,5-k,s);L(11,4,15,3+k,s);R(9,0,3,3,s);R(9,0,3,1,f('#3a2830'))});
const cola=(q,k)=>draw(26,18,()=>{const c=mix('#4a6078',q.ve,.25);if(k===1){pg(c,11,15,14,15,15,7,24,2,18,8,13,8);pg(c,11,15,14,15,13,8,8,8,1,3,10,6);R(6,15,14,1,q.br)}else if(k===2){EB(6,11,16,8,c);R(4,15,20,3,'#00000000');g.clearRect(0,15,26,3);R(3,15,21,1,q.br);N(9,i=>P(11+hs(i,1)*5,1+i,q.br))}else{R(5,15,16,1,q.br);R(8,14,9,1,q.br)}});
const rocas=(q,n)=>draw(620,44,()=>{const f=(c,k=q.k)=>mix(c,q.ve,k);for(const [X,w] of [[70,50],[392,34]]){EB(X-6,30,w+12,7,mix(q.ag[1],q.br,.45));N(w,x=>{const h=max(1,rd((9*sin(PI*x/w)**.7)*(.75+.35*sin(x*.23+1))+1.2*sin(x*.6)));R(X+x,33-h,1,h,f(hs(fl(x/3),X)<.4?'#3a3450':'#4c4460'));P(X+x,33-h,f('#7a7080'))});R(X-4,33,w+8,1,q.br);R(X+4,35,w-6,1,q.br)}});
const fraga=f=>memo('fg'+f,()=>draw(17,8,()=>['.......#.........|......###........|....###.###......|..###.....####...|###..........####|...............##','.................|#...............#|.###.........###.|...####.#.####...|......####.......|.......##........'][f].split('|').forEach((l,y)=>[...l].forEach((c,x)=>{if(c==='#')P(x,y,'#4a4470')}))));
let va=0,uu=-1e9,tt=0,AV=0;
/* luz común: HAW.luz(id,escena,t,focos) va PRIMERO en vivo. Magenta al ocaso, azul de noche. focos [[x,y,color]] titilan; e.lu [x,y,w,h,óvalo] sigue encendido; e.halo [x,y,radio,color]; e.osc cuánto oscurece */
const sua=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
HAW.luz=(id,e,t,LB=[])=>{const K='camT'+z+'haw_'+id,n=sua((AV-.6)/.24),ro=sua((AV-.34)/.22)*(1-n)*.17,cu=(q,f)=>{if(q>.01){g.globalAlpha=q;f();g.globalAlpha=1}};
 const sil=(k,c)=>cache(K+k,()=>{const T=SC.get('camT'+z+id),up=T?T.up:200,cv=draw(e.w+48,up+190,()=>{if(T)D(T,0,0);g.translate(24,up);if(!T)e.fondo(e.w);N(e.w,x=>{const y=-rd(perfilE(e,x+.5));R(x,y,1,190,'#000000')});
 g.globalCompositeOperation='source-atop';R(-24,-up,e.w+48,up+190,c);g.globalCompositeOperation='destination-out';for(const p of e.piezas||[]){const q=p.f();D(q,p.x,1-q.height-rd(perfilE(e,p.x+q.width/2)))}if(k)for(const [a,b,w,h,o] of e.lu||[])(o?EB:R)(a,b,w,h,'#000000b0');g.globalCompositeOperation='source-over'});cv.up=up;return cv});
 HAW.noche=n;const a=sil('','#f0608c'),b=sil('n','#0a1058');cu(ro,()=>D(a,-24,-a.up));cu(n*(e.osc||.56),()=>D(b,-24,-b.up));
 const ha=cache(K+'h',()=>draw(e.w+20,210,()=>{g.translate(10,200);for(const [x,y,c] of LB){EB(x-5,y-5,12,12,c+'18');EB(x-2,y-2,6,6,c+'40')}for(const [x,y,r,c] of e.halo||[])for(const m of [1,.84,.68,.52,.38,.24])EB(x-r*m,y-r*m,r*m*2,r*m*2,c+'0d')}));cu(n,()=>D(ha,-10,-200));
 if(LB.length)for(const q of [0,1]){const c=cache(K+'b'+q,()=>draw(e.w,200,()=>{g.translate(0,200);LB.forEach(([x,y,c],i)=>{if(i%2===q){R(x-1,y,4,2,c);R(x,y-1,2,4,c);R(x,y,2,2,'#fffdf0')}})}));if(q===fl(t*2.2)%2)cu(n,()=>D(c,0,-200))}};
HAW.lejos=(F,u,av)=>{AV=av;
 const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t;
 const alto=H>W,id=W+'x'+H,k=clamp((va-.03)/.8,0,1)*3,a=min(2,fl(k)),e=k-a,hz=F-(alto?66:58),hc=GY-(alto?66:58),q=LZ[rd(k)];
 const capa=(n,f)=>LZ.map((q,i)=>memo('l'+n+i+id,()=>f(q,i)));
 const pone=(c,Q,off,y,z)=>{const x0=-md(rd(off),Q);for(const [cv,al] of [[c[a],z?1-e:1],[c[a+1],e]]){if(al<=0||(cv===c[a]&&e===1))continue;g.globalAlpha=al;for(let x=x0;x<W;x+=Q)D(cv,x,y)}g.globalAlpha=1};
 pone(capa('ci',(q,n)=>cielo(q,n,hc,alto)),W,0,0);
 {const s=memo('sol',()=>draw(100,100,()=>{for(const [m,c] of [[50,'1c'],[34,'2c'],[22,'48']])EB(50-m,50-m,m*2,m*2,'#fff0b0'+c);EB(37,37,26,26,Z)})),m=clamp(va/.66,0,1);if(va<.7)D(s,W*(alto?.36:.44)-50,hz+(va>.6?(va-.6)*160:0)-6-(alto?150:66)*sin(PI*(.16+.84*m))-50)} // sube, cruza y se mete en el mar
 if(va>.8){N(7,i=>{if(sin(t*2+i*2.1)>.1){const x=hs(i,71)*W,y=hs(i,72)*hc*.7+4;R(x-1,y,3,1,'#fff8e8');R(x,y-1,1,3,'#fff8e8')}});const m=md(t+3,8.3);if(m<.6){const x=W*(.2+.5*hs(fl((t+3)/8.3),7))+m*70,y=hc*.12+m*26;L(x-12,y-5,x,y,'#c8d0ff80');L(x-5,y-2,x,y,Z)}}
 pone(capa('cu',q=>draw(PN,alto?170:60,()=>{const c=alisio(q);if(alto){D(c,14,108);D(c,268,112);D(c,150,20)}else{D(c,20,10);D(c,300,14)}})),PN,u*.03+t*.6,hz-(alto?172:62),1);
 pone(capa('nu',q=>nubes(q,rd(hc-(alto?90:44)))),PN,u*.02+t*1.5,0,1);
 const pan=210-W*.7+va*(690+W*.15);pone(capa('is',isla),PF,pan+u*.008,hz-UP);
 {const G=memo('glo',()=>draw(120,60,()=>{for(const [r,s] of [[60,30],[42,22],[24,14]])EB(60-r,30-s,r*2,s*2,BR+'24')}));g.globalAlpha=(.35+.25*sin(t*1.1))*clamp((va-.72)*6,0,1);D(G,md(840-pan-u*.008+300,PF)-300,hz-76);g.globalAlpha=1}
 const X0=u*.16;pone(capa('ma',mar),520,X0,hz);if(F-hz+150<H)R(0,hz+150,W,H,q.ag[2]);
 if(va<.66)for(let y=2;y<F-hz;y+=2){const n=(2+y*.16+3*sin(y*2.1+t*1.3))*min(1,(.68-va)*8);R(W*(alto?.36:.44)-n+2*sin(y*1.3+t),hz+y,n*2,1,y%3?q.br:q.so)}
 {const ho=capa('wa',waa),X=md(W*.55-u*.05+t*2.2,W+130)-60;D(ho[rd(k)],X,hz-27+(va<.5?1:2)+sin(t*1.2)*.8)}
 {const m=md(t*.4+.5,6),b=fl(t/15+.1)%3,f=m<2?(m<.5?0:m<1.2?1:0):m>3&&m<4?2:-1,cs=[0,1,2].map(j=>capa('co'+j,q=>cola(q,j)));if(f>=0)D(cs[f][rd(k)],W*[.2,.5,.8][b],hz-7)} // la ballena jorobada asoma
 const lo=[0,1,2].map(j=>capa('ro'+j,(q,n)=>ola(q,j,n)));N(5,i=>{const m=md(t*.045+i/5,1),y=hz+7+m*m*(F-hz-14),j=m<.4?0:m<.72?1:2;g.globalAlpha=min(1,m*5,(1-m)*8);pone2(lo[j],X0*(1+m)+i*77,y)});
 if(va<.5){const s=[0,1].map(j=>capa('su'+j,q=>surfi(q,j)));g.globalAlpha=min(1,(.5-va)*8);N(2,i=>{const m=md(t*.09+i*.5,1);D(s[i][rd(k)],md(W*(.75-i*.4)-u*.18-m*46,W+40)-20,hz+9+m*15)});g.globalAlpha=1}
 function pone2(c,off,y){const x0=-md(rd(off),ROM),v=c[rd(k)];for(let x=x0;x<W;x+=ROM)D(v,x,y)}
 pone(capa('pi',rocas),620,u*.3+430,F-52,0);fraga(0);fraga(1);
 N(alto?5:3,i=>{const m=md(t*(8+i*2)+i*i*37+i*61,W+60)-30,y=(alto?hc*(.2+.5*hs(i,8)):34+i*9)+sin(t*.9+i*2)*6;D(fraga(sin(t*2.6+i*2)>.2?1:0),m,y)})};

/* ---------- gente, bichos y plantas del lugar (y = pies) ---------- */
// persona sin contorno. br = manos; sit sentada; ch chica; nu torso al aire; fl flor en el pelo
const gen=(x,y,o={})=>{const d=o.d||1,n=o.ch?1:0,al=n?15:21,s=o.sk||SKINS[2],T=y-al,top=o.top||TQ,bot=o.bot||MO,pe=o.pe||'#3a2830',F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,T+b,w,h,c),py=al-(n?5:7);
 if(o.sit){F(-2,py-1,8,3,o.pi||bot);F(4,py+1,2,al-py-1,o.pi||bot)}else{F(-2,py,2,al-py,o.pi||s);F(1,py,2,al-py,o.pi||s);F(-2,al-1,3,1,o.za||sh(s,.3));F(1,al-1,3,1,o.za||sh(s,.3));F(-3,py-2,7,4,bot)}
 if(o.fa)pg(o.fa,x-3,T+py-3,x+4,T+py-3,x+6,T+al-1,x-5,T+al-1);F(-3,7,7,py-8,o.nu?s:top);F(-3,7,1,py-8,sh(o.nu?s:top,.3));if(o.nu===2)F(-3,8,7,3,top);
 EB(x-4,T,9,8,s);F(-3,0,7,2,pe);F(-4,1,3,o.la?9:4,pe);if(o.rod)EB(x-d*2-2,T-3,6,5,pe);P(x+d,T+4,INK);P(x+d*3,T+4,INK);F(1,6,2,1,'#b8604c');if(o.le)tl(o.le,1,x-3,T+8,x,T+12,x+3,T+8);if(o.fl){R(x-d*3-1,T+1,3,3,o.fl);P(x-d*3,T+2,AM)}
 
 (o.br||[[-4,13],[4,13]]).forEach((m,i)=>{L(x+(i?3:-3),T+8,x+m[0],T+m[1],o.nu?sh(s,i?.02:.2):sh(top,i?.05:.25),2);R(x+m[0],T+m[1],2,2,s)})};
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||G0,cl=lt(c,.45),co=sh(c,.35),h=o.sit?16:20,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
 if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,o.pi||c);R(x+a,y-1,4,1,cl)}
 R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,lt(top,.4));else EB(x-1,T+10,5,6,cl);
 pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
 const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK);P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co);
 if(o.ran){EB(x-5,T-4,11,6,o.ran);R(x-9,T,19,2,sh(o.ran,.15));R(x-5,T-1,11,1,MO);P(x,T-1,AM);pg(c,x-9,T+1,x-7,T-4,x-4,T+1);pg(c,x+4,T+1,x+8,T-4,x+9,T+1)}
 (o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,c)=>{const s=sh(c,.3);EB(x-8,y-7,16,8,c);EB(x-2,y-6,9,6,lt(c,.12));R(x-1,y-7,1,3,s);R(x+2,y-7,1,3,s);tl(s,2,x+7,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);P(x-9,y-4,INK);P(x-8,y-3,INK);P(x-7,y-4,INK);P(x-4,y-4,INK);P(x-3,y-3,INK);P(x-2,y-4,INK);P(x-6,y-2,'#d06a6a')};
const GR=['#2f7a5c','#4a9c68','#8cc47c'];
const frond=(cx,cy,ax,ay,dr,n,c,l=7)=>{for(let i=0;i<=n;i++){const u=i/n,X=cx+ax*u,Y=cy+ay*u+dr*u*u,m=max(1,(1-abs(u-.42)*1.35)*l);L(X,Y,X+(ax<0?-1:1)*m*.35,Y+m,i%3?c[1]:c[0])}for(let i=0;i<=n;i++){const u=i/n;R(cx+ax*u,cy+ay*u+dr*u*u,2,1,c[2])}};
const palm=(x,y,h,le,s=1,c=GR,t='#a8866c')=>{const X=x+le,Y=y-h;N(h+1,i=>{const u=i/h,w=max(1,(i<4?6-i*.4:4-u*1.4)*s),a=x+le*u*u-w/2;R(a,y-i,w,1,i%5===0?sh(t,.4):t);R(a,y-i,1,1,lt(t,.35))});
 for(const [a,b,d] of [[-20,-14,16],[20,-14,17],[-27,-3,20],[26,-4,20]])frond(X,Y,a*s,b*s,d*s,abs(a*s),[sh(c[0],.25),c[0],c[0]],7*s);for(const [a,b] of [[-4,1],[1,2],[3,-1]]){EB(X+a-1,Y+b,5,5,'#8a9a50');P(X+a,Y+b+1,'#c0c880')}
 for(const [a,b,d] of [[-25,-13,22],[25,-13,24],[-12,-21,14],[12,-21,14],[-15,2,16],[16,1,17],[1,-22,9]])frond(X,Y,a*s,b*s,d*s,max(4,max(abs(a),12)*s),c,8*s)};
// copa de hojas: racimos oscuros abajo, claros arriba a la izquierda
const copa=(l,c,k=1)=>{for(const [x,y,r] of l)EB(x-r,y-r*.8,r*2,r*1.6,c[0]);for(const [x,y,r] of l){EB(x-r*.95,y-r*.85,r*1.6,r*1.15,c[1]);N(r*r*.34*k,i=>{const a=hs(i,x+y)*2*PI,m=Math.sqrt(hs(i,x))*r,X=x+cos(a)*m,Y=y+sin(a)*m*.78,v=(Y-y)/r-.35*(x-X)/r;R(X,Y,3,1,v<-.2?c[2]:v<.3?c[1]:sh(c[0],.18));if(v<-.4&&i%3===0)R(X,Y-1,2,1,lt(c[2],.25))})}};
const hoja=(x,y,r,c)=>{EB(x-r,y-r*1.1,r*2,r*1.2,c[0]);N(r*2,i=>{const X=x-r+hs(i,x)*r*1.7,Y=y-r*1.1+hs(i,x+1)*r*.9;R(X,Y,4,2,c[1+i%2]);if(i%4===0){R(X,Y-1,3,3,i%8?FU:RO);P(X+1,Y,AM)}})};
const tabla=(x,y,h,c,b,k=0)=>{N(h,j=>{const u=j/h,m=u<.32?Math.sqrt(1-(1-u/.32)**2)*4.6:u>.86?4.6-(u-.86)*14:4.6,X=x+k*(1-u),q=u<.17?b:u>.3&&u<.34?b:u>.72&&u<.8?b:c;R(X-m,y-h+j,m*2,1,q);R(X+m-2,y-h+j,2,1,sh(q,.24));P(X-m,y-h+j,lt(q,.45))});R(x,y-h+4,1,h-6,sh(c,.2))};
const collar=(x,y,c,h=11)=>{N(14,i=>{const a=i/14*2*PI;R(x+sin(a)*3.4-1,y+h/2-cos(a)*h/2-1,2,2,i%3?c:lt(c,.5))})};

/* ---------- waikiki: la mañana en la playa. Tablas, clase de surf, la foca que duerme con su cerco, la canoa y el baniano de los collares ---------- */
const VJ=['#3a7a5c','#5a9c64','#98c478'];
const E1={w:420,perfil:[[128,10,28],[302,-10,28]],
fondo(w){const py=x=>-rd(perfilE(E1,x)),om=x=>-29+rd(2*sin(x*.05)+1.2*sin(x*.13+1));
 for(let x=-24;x<w;x++){const o=om(x),p=py(x);R(x,o-3,1,2,'#a8ecdc');R(x,o-1,1,2,Z);R(x,o+1,1,5,'#d8b498');P(x,o+2+x%2,'#f0d4b4');const m=min(o+6,p-15);R(x,m,1,p-m+2,AR);P(x,m,'#fff4d0')}
 N(170,i=>{const x=hs(i,1)*w,y=-21+hs(i,2)*20+(py(x)<-5?-4:0);R(x,y,3+hs(i,3)*9,1,i%3?'#e8c494':'#fff2d0')});
 N(30,i=>{const x=112+i*7,y=-12+3*sin(i*.5)+py(x)*.7;R(x,y,2,1,AS);R(x+3,y+2,2,1,AS)});

 palm(7,0,104,14,1);
 {const c=MA;R(3,-46,3,46,sh(c));R(62,-46,3,46,sh(c));R(0,-52,68,3,c);R(0,-52,68,1,lt(c,.4));
 [['#f4e8c8',RJ,42],['#7cc8c0',Z,38],['#f0b04c','#a84838',44],['#f4a8a0',Z,37],['#e8e4d8','#3a7cb0',43],['#8cbc78','#f8e8a8',40]].forEach(([a,b,h],i)=>tabla(10+i*10,-3,h,a,b,-2));
 R(1,-26,66,3,c);R(1,-26,66,1,lt(c,.4));R(1,-23,66,1,sh(c,.4));EB(-2,-4,72,6,AS);EB(0,-5,68,5,AR);
 R(14,-67,40,13,sh(TI,.1));R(15,-66,38,11,'#c86a48');txt('SURF',34,-63,CR,1,.5);for(const x of [20,47])L(x,-54,x,-52,MO)}

 {const x=170,y=-14,c='#7c7480',o=sh(c,.4),l=lt(c,.45);EB(x-16,y-2,36,5,sh(AR,.3));pg(c,x-11,y+1,x-13,y-6,x-6,y-10,x+4,y-9,x+13,y-4,x+16,y+1);R(x-10,y-2,22,3,l);R(x-6,y-9,9,1,lt(c,.3));EB(x-17,y-8,10,9,c);EB(x-19,y-4,6,5,l);P(x-19,y-3,INK);R(x-15,y-5,3,1,INK);pg(o,x-5,y-3,x-1,y-3,x-4,y+2,x-8,y+2);pg(o,x+13,y-3,x+21,y-7,x+18,y-3,x+22,y,x+14,y+1)}
 for(const [x,y] of [[146,-12],[158,-25],[185,-25],[195,-12]]){R(x,y-9,2,10,'#c89858');P(x,y-10,lt('#c89858',.4))}
 for(const [a,b,c,d] of [[147,-20,159,-33],[159,-33,186,-33],[186,-33,196,-20]])N(12,i=>{const u=i/11;R(a+(c-a)*u,b+(d-b)*u+3*sin(u*PI),3,1,i%2?'#f08a40':Z)});
 {R(143,-29,13,9,'#e8dcb8');R(143,-29,13,1,Z);EB(146,-26,7,4,'#8a8078');P(145,-25,'#8a8078');R(149,-20,1,8,'#c89858')}

 {const c='#a08a80',o=sh(c,.32),l=lt(c,.28);
 copa([[300,-104,17],[322,-120,21],[348,-130,22],[376,-128,22],[400,-118,20],[414,-100,12],[338,-106,20],[364,-108,22],[390,-102,18]],VJ.map(q=>sh(q,.24)),.8);
 for(const [k,...p] of [[7,362,-40,352,-72,326,-92,304,-96],[6,368,-44,372,-80,384,-104],[7,374,-40,388,-70,408,-88],[4,346,-76,340,-100,346,-116]])tl(o,k,...p),tl(c,k-2,...p.map((v,i)=>i%2?v:v-1));
 for(let y=-66;y<1;y++){const u=(y+66)/66,a=354-6*u*u-4*u**6,b=380+7*u*u+6*u**6;R(a,y,b-a,1,c);N(8,i=>{const X=a+(b-a)*(i+.5)/8+1.5*sin(y*.08+i*2);R(X,y,1+i%2,1,i%2?o:l)});R(b-5,y,5,1,o)}
 for(const [x,a,b,k] of [[312,-92,0,2],[334,-84,0,2],[400,-84,0,4],[409,-86,0,3],[392,-74,-1,2],[344,-76,0,2]]){for(let y=a;y<b;y++){const X=x+1.3*sin(y*.07+x);R(X,y,k,1,c);R(X+k-1,y,1,1,o)}EB(x-3,b-3,k+6,4,c)}
 N(26,i=>{const x=296+i*4.7,y=-92+hs(i,3)*12;R(x,y,1,12+hs(i,4)*28,i%2?o:c)});
 copa([[298,-98,13],[316,-112,17],[340,-124,18],[366,-130,18],[392,-122,17],[408,-106,13],[330,-100,14],[354,-104,15],[380,-104,15],[402,-94,11]],VJ,1)}
 dorm(330,-86,G3);

 {const c='#ecd4a4';R(308,-54,40,24,c);N(10,i=>R(308+i*4,-54,1,24,sh(c,.14)));R(307,-55,42,2,'#a8744c');R(307,-31,42,2,'#a8744c');for(const x of [309,345])R(x,-30,2,28,'#a8744c')}[FU,Z,'#e87a34','#9a68c8',RJ].forEach((c,i)=>{collar(313+i*7.5,-51,c,17)});
 R(384,-60,23,12,'#8a5a48');R(385,-59,21,10,CR);txt('LEI',396,-56,'#b8485c',1,.5);L(388,-68,388,-60,MO);L(403,-68,403,-60,MO);
 pg('#c8a468',318,-1,352,-1,348,-6,322,-6);N(8,i=>R(322+i*4,-5+i%2*2,2,1,'#e8cc90'));
 gen(328,-3,{sit:1,sk:SKINS[2],top:'#c83c70',bot:'#c83c70',pe:'#ece8ec',rod:1,fl:Z,br:[[5,11],[9,10]]});for(const [x,y] of [[326,-10],[330,-7],[328,-13]])R(x,y,2,2,'#ffe0a0');
 EB(341,-8,12,6,'#8a5a44');EB(342,-9,10,4,'#5a3a38');N(9,i=>R(342+i*1.1,-10+i%3,2,2,i%2?'#fff0d0':RO));

 hoja(414,0,8,VJ);encima(()=>{R(-24,-210,w+48,240,'#ffe0b014');N(4,i=>R(-24,-24+i*6,w+48,60,'#fff0c410'))})},
piso(w,h){
 const f=(x,a,b)=>rd(a+2.4*sin(x*2*PI/w*3+b)+1.4*sin(x*2*PI/w*8+b*2));
 N(w,x=>{const a=f(x,15,1),b=f(x,32,3),c=f(x,70,5),d=f(x,106,2);R(x,0,1,a,AR);R(x,a,1,b-a,'#ecc898');P(x,a,'#fff2d0');R(x,b,1,c-b,'#d8b094');P(x,b,'#f8dcb8');R(x,c,1,d-c,'#a88c8c');P(x,c,'#d8c0b0');R(x,d,1,h-d,'#6c5c78');P(x,d,'#a890a0')});
 N(420,i=>{const x=hs(i,21)*w,y=5+hs(i,22)*(h-6);R(x,y,1+i%3,1,i%2?'#fff4d858':'#8a506838')});
 N(70,i=>{const x=hs(i,24)*(w-10),y=f(x,40,3)+hs(i,25)*(h-52),c=i%2?'#ecd0b4':'#c09c90';i%3?(R(x,y,6,2,c),R(x+1,y-2,2,2,c),R(x+4,y-3,2,3,c)):(EB(x,y,7,5,c),R(x+2,y+1,1,3,sh(c)),R(x+4,y+1,1,3,sh(c)))});
 const poza=(x,y,a,b)=>{EB(x-a-3,y-b-3,a*2+6,b*2+6,'#f0d8b8');EB(x-a-1,y-b-1,a*2+2,b*2+2,'#7c6880');EB(x-a,y-b,a*2,b*2,'#2a90a8');EB(x-a+3,y-b+1,a*2-6,b,'#48bcc4');R(x-a*.5,y-b+2,a*.7,1,'#c0f4ec')},cama=(x,y)=>{const c='#ff9a88';tl(c,2,x,y,x+4,y-2,x+8,y-1,x+10,y+1);R(x-3,y-2,3,1,c);P(x+1,y-1,INK);R(x+3,y+1,1,2,c);R(x+6,y+1,1,2,c)};
 for(const [x,y,a,b] of [[92,60,40,10],[256,50,34,10],[372,84,30,9],[30,96,20,8]])poza(x,y,a,b);
 tl('#7c6880',7,128,64,170,76,214,62,228,54);tl('#38a4b4',4,126,64,170,76,214,62,230,54);tl('#7c6880',5,288,54,318,72,346,82);tl('#38a4b4',3,286,54,318,72,350,83);for(const [x,a,b] of [[92,50,22],[256,40,20]]){tl('#48bcc4',2,x,a,x+3,a-8,x-1,b+4,x,b);N(4,i=>R(x-1+i%2*3,b+i*5,2,2,'#d0f8f0'))}
 for(const [x,y] of [[72,60],[100,64],[242,52],[262,55],[364,86]])cama(x,y);

 EB(176,22,17,7,'#3a7cb0');EB(177,23,14,4,'#7cc0dc');tl(RJ,1,181,26,186,22,190,25);
 tl('#c89a78',6,18,3,20,12,30,20);tl('#7c5a68',3,18,3,20,12,30,21);EB(26,14,26,13,'#7c5a68');{const c='#f0e0c0';EB(33,18,11,6,c);for(const a of [-1,1]){L(38+a*5,21,38+a*9,25,c);L(38+a*5,20,38+a*8,15,c);R(38+a*2,15,1,3,c);P(38+a*2,15,INK)}}
 g.save();g.translate(330,18);pg('#30a8b0',0,3,16,0,15,13,4,15);R(1,4,14,2,'#a0ece0');tl(AM,1,0,3,-3,9,3,14);EB(6,8,5,4,Z);g.restore();
 R(0,0,w,1,'#fffbe4');R(0,1,w,1,'#fff0c8');R(0,2,w,1,'#ecc490');N(w/11,i=>R(i*11+hs(i,8)*5,3+i%2,4,1,'#e8bc8c'))},
vivo(w,t){HAW.luz('waikiki',E1,t);const n=fl(t*1.1)%2;

 D(memo('cla'+n,()=>draw(76,46,()=>{const ta=(x,y,c)=>{EB(x,y-3,32,4,c);R(x+4,y-2,24,1,lt(c,.5));R(x+2,y,28,1,AS)},ac=(x,y,s,b,m)=>{if(m){pg(G0,x+20,y-9,x+20,y-15,x+25,y-11);pg(G0,x+25,y-11,x+30,y-15,x+30,y-9);R(x+4,y-6,16,4,G0);R(x+8,y-6,7,4,b);EB(x+19,y-12,12,9,G0);P(x+24,y-8,INK);P(x+28,y-8,INK);tl(sh(G0,.35),2,x+4,y-5,x,y-9);R(x+18,y-2,4,2,lt(G0,.4))}else{R(x+2,y-5,8,2,s);R(x+9,y-6,5,3,b);R(x+13,y-6,8,3,s);EB(x+19,y-11,8,8,s);R(x+19,y-11,7,3,'#3a2830');P(x+25,y-7,INK);L(x+19,y-4,x+15,y-1,s,2)}};
 gen(8,42,{sk:SKINS[3],nu:1,bot:RJ,pe:'#2a2028',le:'#f8d0a0',br:n?[[-7,1],[8,1]]:[[-5,13],[8,9]]});
 ta(38,28,'#f0c860');ta(24,44,'#78c8c0');if(n){gen(54,26,{sk:SKINS[0],top:'#5a90d0',bot:'#5a90d0',pe:'#c88848',la:1,br:[[-8,8],[9,9]]});michi(41,42,{c:G0,top:FU,br:[[-10,9],[10,8]]})}else{ac(38,27,SKINS[1],'#5a90d0');ac(24,43,0,FU,1)}})),60,-48);
 D(memo('bri'+fl(t*1.4)%3,()=>{const f=fl(t*1.4)%3;return draw(9,9,()=>{if(f)txt('Z',f*2,4-f*2,'#7a90a8')})}),154,-38);

 {const m=md(t*.25,2),X=360+(m<1?m:2-m)*26,d=m<1?1:-1,p=fl(t*3)%2;D(memo('ga'+d+p,()=>draw(46,18,()=>{if(d<0){g.translate(46,0);g.scale(-1,1)}const c='#c87848';for(const i of [0,1,2]){const y=13-(i+p)%2;EB(1+i*7,y-1,5,4,AM);EB(3+i*7,y-3,4,4,AM);P(7+i*7,y-1,'#e87838');P(5+i*7,y-2,INK);R(3+i*7,16,1,1,'#e87838')}EB(24,5,14,9,c);pg(sh(c,.3),24,9,21,2,28,6);EB(28,7,8,5,sh(c,.16));const h=p?2:0;EB(33,1+h,6,8,c);R(34,h,3,2,RJ);P(37,3+h,INK);R(39,4+h,2,1,AM);R(37,6+h,1,2,RJ);R(29,14,1,3,'#e8a040');R(32,14,1,3,'#e8a040')})),X-22,-18)}
 N(2,i=>{const m=md(t*.16+i*.5,1);R(318+i*66+6*sin(t*1.4+i*3),-88+m*78,2,2,i?'#8cbc6c':'#d8c060')});
 for(let i=0;i<4;i++)R(84+i*52+3*sin(t+i),-31+rd(1.5*sin(t*1.2+i)),15,1,Z)},
piezas:[{x:200,f:()=>S(92,[52,3],()=>{
 for(const x of [16,66]){L(x,52,x+5,38,'#a8703c',3);L(x+11,52,x+6,38,'#a8703c',3);R(x+2,46,8,2,'#c88c50')}
 pg('#c83c30',2,24,90,24,86,34,78,41,14,41,6,34);pg('#8c2430',6,34,86,34,78,41,14,41);R(4,30,84,2,AM);for(let i=0;i<9;i++)pg(CR,10+i*8,38,14+i*8,33,18+i*8,38);
 pg('#c83c30',0,14,3,15,8,24,0,28);pg('#c83c30',92,14,89,15,84,24,92,28);
 for(const x of [27,63]){tl('#8a5a34',3,x,24,x+2,33,x+1,44);tl('#d89c58',1,x-1,24,x+1,33,x,44)}pg('#f0b838',12,45,80,45,86,42,82,49,14,49,8,46);R(14,46,66,1,'#ffe48c');
 R(4,22,84,4,CR);R(4,25,84,1,'#c89058');
 R(28,4,38,18,'#2a98a0');R(28,4,38,2,'#80e0d8');R(60,4,6,18,'#1c6c80');N(3,i=>{const x=34+i*10;R(x,7,1,13,'#ffe0a0');EB(x-2,14,5,7,'#ffe0a0')});R(26,0,42,4,CR);R(26,3,42,1,'#c89058')}),pl:[[4,88,30],[26,68,52]]}],
obst:[
 {b:'st',x:112,f:()=>S(14,20,()=>{
 pg('#ff5a80',3,20,1,8,3,3,7,0,11,3,13,8,11,20);R(6,1,2,19,Z);pg('#ffd040',2,9,12,9,13,13,1,13);R(10,5,2,14,'#c83060');EB(0,17,14,5,'#f8d898')})},
 {b:'wk',v:22,n:2,fps:5,x:352,f:i=>S(17,15,()=>{
 EB(4,0,13,12,'#f08a30');EB(6,1,8,7,'#ffc060');tl('#a84a28',1,8,9,13,9,14,5,11,3,9,5,11,6);R(4,9,12,3,'#c85c28');const c='#e84858';EB(0,6,7,6,c);R(1,3,1,4,c);R(4,3,1,4,c);R(0,2,2,2,Z);R(4,2,2,2,Z);P(0,3,INK);P(4,3,INK);for(const x of [2,6,10,14])R(x+(i&&x%4?1:0),11,1,4-(x/2+i)%2,c);EB(-1,9,5,5,'#ff7080')})},
 {b:'fl',v:52,n:2,fps:8,y:[8,8],x:300,f:i=>S(21,14,()=>{
 EB(5,5,12,6,Z);pg(Z,14,7,21,4,18,8,21,10);EB(2,3,8,7,Z);P(5,6,INK);P(4,6,INK);R(0,7,3,1,'#2860c0');pg(i?'#c8d8f4':'#ffffff',8,6,14,6,i?18:19,i?14:0,i?12:13,i?12:-1);pg('#ff8a30',0,8,3,8,2,13,0,12);P(1,10,'#ffe0a0')})}
]};
HAW.esc.waikiki=E1;

/* ---------- el volcán, de noche: la lava cordada, el mirador y la caldera que respira. Nadie tiene miedo: es lo más lindo de la isla ---------- */
const LV=['#3c3858','#2c2844','#1e1a34'],LL='#6a5c84';
// lava cordada (pahoehoe): lomos redondos con sogas curvas. x0..x1, y de arriba por columna
const soga=(x0,x1,y0,y1,s)=>{for(let y=0;y*7<y1-y0+7;y++)for(let i=-1;i<(x1-x0)/26+1;i++){const X=x0+i*26+(y%2)*13+hs(i,y+s)*6,Y=y0+y*7,w=15+hs(i,y+s+9)*9;N(4,k=>{for(let a=0;a<=w-k*2;a++){const u=a/(w-k*2)*2-1,x=rd(X+k+a),yy=rd(Y+k*2+3.2*(1-u*u));if(x>=x0&&x<x1&&yy>=y0&&yy<y1)P(x,yy,k===0?LL+'c0':k%2?LV[0]:LV[2])}})}};
const grieta=(l,k=1)=>{tl('#ff5a2830',k+4,...l);tl('#ff6a30',k+1,...l);tl('#ffc868',k,...l)};
// ohia lehua: tronco retorcido, hojas chicas y pompones rojos
const ohia=(x,y,h,s=1)=>{const c='#8a7488',o='#5a4870';tl(o,4,x,y,x-2*s,y-h*.3,x+4*s,y-h*.55,x+1*s,y-h*.8);tl(c,2,x,y,x-2*s-1,y-h*.3,x+4*s-1,y-h*.55,x+1*s,y-h*.8);tl(o,2,x+3*s,y-h*.5,x+14*s,y-h*.74);tl(o,2,x,y-h*.4,x-12*s,y-h*.68);tl(c,1,x+3*s,y-h*.52,x+13*s,y-h*.75);
 const l=[[x-13*s,y-h*.76,9],[x+15*s,y-h*.8,10],[x-3*s,y-h*.92,12],[x+7*s,y-h*1.02,10],[x-1*s,y-h*.72,8]];copa(l,['#24485a','#34685e','#6a9c70'],1);
 l.forEach(([a,b,r],j)=>N(3-j%2,i=>{const X=rd(a-r+3+(i+hs(i,j+x))*r*.62),Y=rd(b-r*.5+hs(i,j+x+3)*r*.9);N(7,k=>{const q=PI*(k/6)+PI;L(X,Y,X+cos(q)*3.4,Y+sin(q)*3.6,k%2?'#f05048':'#c82c40')});R(X-1,Y-1,3,2,'#ff8a70')}))};
const nene=(x,y,d,c=0)=>{const F=(a,b,w,h,q)=>R(d>0?x+a:x-a-w+1,y+b,w,h,q),k='#28203c';EB(x-6-(d>0?1:0),y-9,14,7,'#b89c98');N(5,i=>F(-5+i*2,-8+i%2*2,1,3,'#f0dccc'));R(x-4,y-9,9,1,'#ffc8a0');F(-8,-8,3,3,k);F(-1,-2,1,3,k);F(2,-2,1,3,k);if(c){F(6,-6,4,3,'#d8b890');F(9,-4,4,4,k);F(12,-1,2,1,k)}else{F(5,-14,3,8,'#f0d0a0');P(d>0?x+6:x-6,y-11,'#8a6870');P(d>0?x+6:x-6,y-9,'#8a6870');F(4,-17,5,4,k);F(9,-15,2,1,k);F(5,-14,3,1,'#f0d4a8')}};
const GT=[[5,-1,8,-6,13,-7,15,-13,19,-15],[8,-6,4,-10]];
const E2={w:420,perfil:[[142,24,50]],
fondo(w){const py=x=>-rd(perfilE(E2,x));

 const bo=x=>-34-rd((30+5*sin(x*.021+1)+2*sin(x*.09))*sua(x/70)*sua((w-x)/60));
 N(8,i=>{const r=150-i*15;EB(236-r,-84-r*.3,r*2,r*.72,'#ff7a3a0a')});
 N(w,x=>{const b=bo(x),lu=1-min(1,abs(x-236)/190);R(x,b,1,-b,'#2a2244');for(let y=b;y<-44;y++){const e=fl((y-b+sin(x*.05)*2+hs(fl(x/9),2)*2)/4),k=lu*(.18+.5*clamp((y-b)/18,0,1));P(x,y,mix(e%2?'#4c3a68':'#2e244a','#ff6a38',k*(hs(fl(x/3),e)<.3?.5:.85)))}P(x,b,mix('#584878','#ffb070',lu*.6));
 if(x>26&&x<w-14){const m=min(1,(x-26)/40,(w-14-x)/40);R(x,-45,1,rd(14*m)+1,'#c83c2c');R(x,-45,1,1,'#ffb060')}});

 N(150,i=>{const x=44+hs(i,1)*(w-96),y=-43+hs(i,2)*11,n=8+hs(i,3)*16;R(x,y,n,2,i%3?'#5a2438':'#7a2c34');R(x+2,y+2,n-4,1,i%2?'#ffa04c':'#ff7038')});
 N(36,i=>R(60+hs(i,4)*(w-130),-43+hs(i,5)*11,5+hs(i,6)*12,1,'#ffe08c'));
 N(7,i=>{const x=150+i*26+hs(i,7)*10,h=3+hs(i,8)*4;EB(x-5,-39-h*.4,10,4,'#ffd070');EB(x-3,-41-h*.6,6,5,'#fff0b0')});

 N(w,x=>{const h=rd(-29+3*sin(x*.045)+2*sin(x*.13+2)),b=py(x),T=min(h,b-6);R(x,T,1,b-T+2,LV[1]);P(x,T,mix(LL,'#ff9a60',.55*(1-min(1,abs(x-236)/200))));P(x,T+1,LV[0])});
 soga(0,150,-24,0,3);soga(150,w,-30,-24,8);
 for(const l of GT)grieta(l);

 N(24,x=>{const T=rd(-27*Math.sqrt(1-(x/24)**2)-2*hs(fl(x/4),5));R(x,T,1,1-T,x%9<1?LV[2]:LV[1]);R(x,T,1,2,LL);if(x%9>1)R(x,T+6+x%3,1,5,LV[0])});ohia(26,-6,58);
 for(const [x,y] of [[8,-1],[130,-2],[200,-24]])N(7,i=>{const a=-2.6+i*.35;tl(i%2?'#4a7c64':'#34605a',1,x,y,x+cos(a)*5,y+sin(a)*7,x+cos(a)*10,y+sin(a)*5)});

 {const Y=-24,x0=262,x1=408,c='#7a5a6c';for(const x of [262,308,354,400]){R(x,Y-24,8,24,'#5c5078');R(x,Y-24,3,24,'#7c6c98');N(4,i=>R(x+(i%2)*3,Y-19+i*5,4,1,'#3c3458'));R(x-1,Y-26,10,3,'#a894b0');R(x-1,Y-26,10,1,'#ffc898')}
 for(const [y,k] of [[-20,2],[-13,1],[-7,1]]){R(x0,Y+y,x1-x0,k,c);R(x0,Y+y,x1-x0,1,'#d08868')}}

 R(208,-64,2,40,'#5a4058');R(244,-64,2,40,'#5a4058');R(203,-80,48,16,'#5a3a4c');R(204,-79,46,14,'#8a5a50');R(204,-79,46,1,'#d89870');txt('MAHALO',227,-75,'#ffe8c0',1,.5);
 ohia(396,-26,66,-1);nene(220,-24,-1);nene(237,-24,1);

 michi(274,-24,{c:G2,top:'#7a8a5c',pi:'#5a6a50',ran:'#d8b070',br:[[-9,3],[7,14]]});

 const esp=(x,s,top,bot,pe,ch,la,b)=>{const al=ch?15:21,T=-24-al,k=ch?5:7;R(x-2,-24-k,2,k,s);R(x+1,-24-k,2,k,s);R(x-3,T+7,7,al-k-6,top);R(x-3,-24-k-2,7,4,bot);R(x-3,T+7,7,1,'#ffb878');EB(x-4,T,9,8,s);EB(x-4,T-1,9,7,pe);R(x-3,T-1,7,1,'#d87850');if(la)R(x-3,T+4,7,6,pe);for(const [i,m] of b.entries())L(x+(i?3:-3),T+8,x+m[0],T+m[1],top,2)};
 esp(322,SKINS[1],'#4aa0a0','#4a4470','#3a2838',0,1,[[-5,14],[8,12]]);esp(333,SKINS[3],'#e8b450','#8a4a6a','#2a2030',1,0,[[-3,6],[5,11]]);esp(344,SKINS[4],'#c85a78','#504a7c','#b08050',0,0,[[-7,11],[5,14]]);
 esp(372,SKINS[2],'#8a70c0','#3c3a64','#e8e0e8',0,0,[[-5,13],[7,10]]);R(379,-36,1,13,'#c89870');dorm(388,-24,G1);

 encima(()=>{N(5,i=>{const r=150-i*26;EB(236-r,-66-r*.36,r*2,r*.8,'#ff6a3806')})})},
piso(w,h){
 const f=(x,a,b)=>rd(a+2.6*sin(x*2*PI/w*3+b)+1.6*sin(x*2*PI/w*7+b*2));R(0,0,w,h,LV[1]);
 N(w,x=>{const a=f(x,15,1),c=f(x,64,4),d=f(x,96,2);R(x,a,1,c-a,'#342a4c');P(x,a,'#5a4a74');R(x,c,1,d-c,'#4a3050');P(x,c,'#7a5070');R(x,d,1,h-d,'#2a2042');P(x,d,'#5a4468');if(hs(fl(x/5),2)>.5)R(x,a+3,1,4,'#2a223e')});
 soga(0,w,5,14,4);N(240,i=>{const x=hs(i,21)*w,y=17+hs(i,22)*(h-18);R(x,y,1+i%4,1+i%2,i%2?'#1e1834':'#5a4668')});

 const te=x=>f(x,28,2),ba=x=>f(x,54,3);N(w,x=>{const a=te(x),b=ba(x);R(x,a-2,1,b-a+5,'#6a3a4c');R(x,a,1,b-a,'#241830');const s=hs(fl(x/3),8);if(s>.6)R(x,a,1,(s-.55)*18*(x%3===1?1:.55),'#6a3a4c');for(let y=b-12;y<b;y++)P(x,y,mix('#241830','#ff5a30',(y-b+12)/15));R(x,b-5,1,6,'#e84a2c');P(x,b-5,'#ffd070');if(hs(fl(x/6),9)>.55)P(x,b-3,'#ffb050');if(hs(fl(x/9),4)>.7)R(x,b-2,1,2,'#8a2c30')});

 N(22,i=>{const x=hs(i,41)*w,y=70+hs(i,42)*(h-76),c=['#8ad0a0','#6a9ac0','#c8e0a0'][i%3];R(x,y,3,2,c);P(x+1,y-1,lt(c,.5));P(x+3,y+1,sh(c))});for(const X of [26,396])N(5,i=>tl('#8a6a78',1,X,3,X-9+i*5,12+i%2*4,X-14+i*7,23));
 R(0,0,w,1,'#ffd8b0');R(0,1,w,1,'#c89aa8');R(0,2,w,1,'#7a6488');N(w/14,i=>R(i*14+hs(i,8)*7,1,5,1,'#8a6c94'))},
vivo(w,t){

 g.globalAlpha=.4+.35*sin(t*1.3);D(memo('lat',()=>draw(w,50,()=>{g.translate(0,50);N(6,i=>{const r=104-i*13;EB(236-r,-40-r*.12,r*2,r*.26,'#ffb0500e')});N(20,i=>R(134+hs(i,11)*220,-43+hs(i,12)*10,8+hs(i,13)*12,1,'#fff0b0'))})),0,-50);g.globalAlpha=1;
 for(const [i,l] of GT.entries()){g.globalAlpha=.5+.45*sin(t*1.9+i*1.7);D(memo('gri'+i,()=>draw(w,30,()=>{g.translate(0,30);tl('#ff8a4038',7,...l);tl('#ffe8a0',1,...l)})),0,-30)}g.globalAlpha=1;
 N(9,i=>{const m=md(t*26+i*47,w),y=perfilE(E2,m);R(m,51-y,9,1,'#ffe8a0')});

 for(const [k,X,Y] of [[0,136,-22],[1,216,-32],[2,170,-46]])N(3,i=>{const m=md(t*.22+i/3+k*.2,1),s=fl(m*3);g.globalAlpha=min(1,m*5)*(1-m)*.9;D(memo('va'+s,()=>draw(26,20,()=>{const r=6+s*3;EB(13-r,10-r*.6,r*2,r*1.2,'#d8b8d050');EB(13-r*.5,8-r*.6,r*1.3,r,'#ffd8c850')})),X-13+m*14+2*sin(t+i),Y-10-m*46)});g.globalAlpha=1;

 N(18,i=>{const m=md(t*(.1+.05*hs(i,3))+hs(i,1),1),x=130+hs(i,2)*230+8*sin(t*.9+i)+m*16;R(x,-44-m*112,m<.35?2:1,1,m<.4?'#ffe8a0':m<.75?'#ff9a4c':'#d85a4890')});

 g.globalAlpha=.75+.2*sin(t*3);D(memo('far',()=>draw(60,60,()=>{N(3,i=>EB(12+i*5,12+i*5,36-i*10,36-i*10,'#ffd08012'));R(27,24,7,9,'#4a3850');R(28,26,5,5,'#ffe8a0');R(29,22,3,2,'#4a3850')})),235,-75);g.globalAlpha=1;
 D(memo('lin'+fl(t*.8)%2,()=>{const k=fl(t*.8)%2;return draw(60,40,()=>{pg('#ffeeb028',0,30,k?40:54,k?2:12,k?54:60,k?10:22);R(0,29,3,2,'#fff8d8')})}),329,-66)},
piezas:[{x:44,f:()=>S(80,[54,2],()=>{g.translate(0,22);
 pg('#4a4470',0,31,2,12,10,4,70,4,78,12,80,31);pg('#6a5c94',2,12,10,4,40,4,34,8,12,10,6,20);N(6,i=>tl(i%2?'#2c2648':'#7c6ca8',1,8+i*11,6,14+i*11,9,20+i*11,6));pg('#1a1430',12,31,14,18,22,11,58,11,66,18,68,31);pg('#ff6a3058',20,31,24,20,32,16,50,16,57,21,60,31);R(20,28,40,3,'#ff7a3a');R(24,28,30,1,'#ffe08a');for(const [x,k] of [[24,5],[32,8],[44,6],[53,4]])pg('#4a4470',x,11,x+5,11,x+2,11+k);
 R(0,0,80,4,CR);R(0,3,80,1,'#c89068');for(const x of [6,38,70])R(x,4,4,3,'#a8703c');
 R(22,-18,38,18,'#2f8a68');R(22,-18,38,2,'#7cd0a0');R(54,-18,6,18,'#1c5c50');R(26,-14,24,11,CR);pg('#5a5078',28,-4,35,-10,41,-10,48,-4);R(36,-10,4,2,BR);L(39,-9,42,-5,BR);R(20,-22,42,4,CR);R(20,-19,42,1,'#c89058')}),pl:[[0,80,32],[20,62,54]]},],
obst:[
 {b:'st',x:24,f:()=>S(18,15,()=>{pg('#5c5488',0,15,1,7,5,1,12,0,17,6,18,15);pg('#8a7cb8',1,7,5,1,12,0,9,5,4,8);tl('#ff5a28',3,5,14,8,9,7,5);tl('#ff5a28',3,8,9,14,11);tl('#ffe080',1,5,14,8,9,7,5);tl('#ffe080',1,8,9,14,11)})},
 {b:'fl',v:48,n:2,fps:5,y:[8,8],x:300,f:i=>S(24,15,()=>{
 EB(6,5,13,7,'#c88a4c');pg('#a86838',17,7,24,5,23,9,17,10);EB(1,3,10,9,'#e8b878');EB(2,4,8,7,'#fff0d0');P(3,6,INK);R(3,6,2,2,INK);R(6,6,2,2,INK);P(3,6,AM);P(6,6,AM);R(4,9,1,2,'#5a4038');pg('#d89850',8,6,17,6,i?21:22,i?15:-1,i?14:14,i?13:-2);tl('#7a4830',1,i?18:19,i?13:1,i?13:13,i?11:1);N(3,k=>P(9+k*3,8+k%2,'#7a4830'))})},
 {b:'hg',x:262,hb:[14,9],f:()=>S(20,[24,26],()=>{
 tl('#c8a078',2,18,26,18,-20,14,-25,8,-24,7,-20);L(7,-20,7,-2,'#f0e0c0',1);R(4,-2,8,3,'#d83c30');pg('#d83c30',3,1,13,1,16,5,0,5);R(1,5,14,14,'#ffe890');R(4,7,8,10,'#fffbe0');pg('#ff8a30',8,8,11,14,8,17,5,14);for(const x of [0,14])R(x,5,2,14,'#d83c30');R(0,19,16,4,'#d83c30');R(0,19,16,1,'#ff9070')})}
]};
HAW.esc.volcan=E2;

/* ---------- cola: arena negra, lava vieja y las tortugas que duermen junto al mar que brilla ---------- */
const honu=(x,y,d=1,c='#5a8a6c')=>{const F=(a,b,w,h,q)=>R(d>0?x+a:x-a-w+1,y+b,w,h,q),s=sh(c,.35);EB(x-13,y-2,28,4,'#120f2a');F(-12,-3,5,3,s);F(5,-3,8,3,s);F(12,-1,3,1,s);N(9,j=>{const m=11*Math.sqrt(1-(j/9.4)**2);R(x-m,y-2-j,m*2,1,j<2?sh(c,.2):c)});for(const [a,b,w] of [[-7,-8,5],[-1,-9,5],[5,-7,4],[-9,-4,5],[-3,-5,6],[4,-4,5]]){F(a,b,w,3,lt(c,.22));F(a,b,w,1,lt(c,.45))}F(11,-6,7,5,lt(c,.12));F(12,-7,5,1,lt(c,.3));F(14,-4,2,1,INK);F(13,-2,5,1,'#c8c898')};
HAW.esc.cola={w:240,
fondo(w){const om=x=>-27+rd(2*sin(x*2*PI/240*2)+1.2*sin(x*2*PI/240*5+1));

 N(w,x=>{const o=om(x);R(x,o-3,1,2,'#3a78c0');R(x,o-1,1,2,'#8adcf8');R(x,o+1,1,4,'#2a3a68');R(x,o+5,1,-o-4,'#2c2848');P(x,o+5,'#46406c')});
 N(190,i=>{const x=hs(i,1)*w,y=-20+hs(i,2)*19;R(x,y,1+hs(i,3)*5,1,i%4?'#38325a':i%8?'#1e1a38':'#8a84b0')});

 for(const [X,a,h] of [[34,46,20],[178,56,25]]){for(let x=-a/2;x<a/2;x++){const T=rd(h*(1-abs(x/(a/2))**2.4)*(.85+.15*sin(x*.4+X)));R(X+x,-14-T,1,T+1,hs(fl((x+40)/4),X)<.35?LV[2]:LV[1]);P(X+x,-14-T,LL);if(T>7)P(X+x,-11-T,LV[0]);if(T>13)P(X+x,-6-T+rd(2*sin(x*.6)),LV[0])}R(X-a/2-2,-14,a+4,1,'#6ab8e8')}
 ohia(186,-34,50);N(7,i=>{const a=-2.6+i*.35;tl(i%2?'#4a7c64':'#34605a',1,34,-33,34+cos(a)*5,-33+sin(a)*7,34+cos(a)*10,-33+sin(a)*5)});

 honu(70,-4,1);honu(103,-10,-1,'#6a8c5c');honu(216,-5,-1,'#5a7e78');EB(212,-19,9,5,'#6a9478');R(219,-17,3,2,'#7aa488');

 tl('#8a7890',3,4,-3,16,-6,30,-4);tl('#b0a0b0',1,4,-4,16,-7,30,-5);
 pg('#a84a68',126,-3,162,-3,158,-9,130,-9);N(4,i=>pg('#e89a78',130+i*8,-3,133+i*8,-3,133+i*7.4,-9,131+i*7.4,-9));gen(138,-4,{sit:1,sk:SKINS[3],top:'#4a90a0',bot:'#4a4478',pi:'#4a4478',br:[[-6,14],[5,13]]});gen(151,-4,{sit:1,d:-1,ch:1,sk:SKINS[2],top:'#d8a850',bot:'#7a4a78',pi:'#7a4a78',la:1,br:[[-5,2],[4,10]]})},
piso(w,h){const f=(x,a,b)=>rd(a+2*sin(x*2*PI/w*2+b)+1.2*sin(x*2*PI/w*7+b));N(w,x=>{const a=f(x,14,1),b=f(x,36,3),c=f(x,74,2);R(x,0,1,a,'#38325a');R(x,a,1,b-a,'#2a2446');P(x,a,'#5a5480');R(x,b,1,c-b,'#1e2a58');P(x,b,'#5a98d0');R(x,c,1,h-c,'#161c44');P(x,c,'#3a4a80')});
 N(200,i=>R(hs(i,81)*(w-4),4+hs(i,82)*28,1+i%3,1,i%3?'#5a548080':'#a8a0c880'));

 N(50,i=>{const x=hs(i,83)*(w-14),y=40+hs(i,84)*(h-44);R(x,y,5+hs(i,85)*8,1,i%3?'#2c4080':'#4a88c8')});for(const [x,y,c] of [[52,52,'#e8a860'],[66,58,'#e8a860'],[172,50,'#c87aa0'],[120,86,'#78b8a0']]){EB(x,y,8,5,c);pg(c,x+7,y+2,x+11,y,x+11,y+5);P(x+2,y+2,INK);R(x+4,y+1,1,3,sh(c))}

 EB(94,13,30,15,'#4c4670');EB(96,15,26,11,'#18142e');for(const [a,b] of [[101,21],[107,21],[113,21],[104,17],[110,17]]){EB(a-2,b,6,5,'#e8e0e8');P(a,b+1,Z)}
 for(const [x,y] of [[20,58],[206,66]]){for(let i=0;i<5;i++)L(x,y+10,x-8+i*4,y-i%2*4,'#c8587c');P(x,y+3,RO)}
 R(0,0,w,1,'#e0d8f0');R(0,1,w,1,'#a098c0');R(0,2,w,1,'#5c5684');N(17,i=>R(i*14+hs(i,8)*6,3+i%2,4,1,'#544c78'))},
vivo(w,t){
 g.globalAlpha=.45+.4*sin(t*1.2);D(memo('bio',()=>draw(w,24,()=>{for(let x=0;x<w;x++){if(abs(x-34)<21||abs(x-178)<26)continue;const o=22+rd(2*sin(x*2*PI/240*2)+1.2*sin(x*2*PI/240*5+1))-6;R(x,o-5,1,8,'#40a8ff28');R(x,o-3,1,4,'#60c8ff48');P(x,o-1,'#d8ffff')}})),0,-45);g.globalAlpha=1;
 N(12,i=>{if(sin(t*1.7+i*2.4)>.2)R(hs(i,91)*w,-34-hs(i,92)*20,2,1,i%3?'#7ae0ff':'#d8ffff')});
 D(memo('zz'+fl(t*1.1)%3,()=>{const f=fl(t*1.1)%3;return draw(9,9,()=>{if(f)txt('Z',f*2,4-f*2,'#a8b8e8')})}),88,-20)}
};
}
/* Hawái, el valle: la pileta de la cascada, los campos de taro y el bosque de bambú. */
{
const cp=clamp,SK=SKINS,fx=flipX,al=v=>{g.globalAlpha=v},M={},memo=(k,f)=>M['hawb_'+k]||(M['hawb_'+k]=f());
const hs=(i,j=0)=>{let q=sin(i*127.1+j*311.7+2.3)*43758.5453;return q-fl(q)};
const N=(n,f)=>{for(let i=0;i<n;i++)f(i)},D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const pg=(c,...l)=>PG(l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),c),tl=(c,k,...l)=>TL(l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),c,k);
const $a='#c89868',$b='#ffe0a0',$c='#6c6078',$d='#3c2c38',$e='#8c6450',$f='#e84848',$g='#e0f8f0',$h='#b85c28',$i='#d8a878',$j='#a89cac',$k='#544c64',$l='#e8944c',$m='#f0a0a0',$n='#5c3040',$o='#f0dc78',$p='#ffffff',$q='#f0785c',$r='#a86c78',$s='#f4e6d0',$t='#9c8068',$u='#c8bca8',$v='#c88440',$w='#ffd040',$x='#847888',$y='#ff8830',$z='#7c9c50',$0='#2c5468',$1='#d8f4e8',$2='#c87858',$3='#98d4d8',$4='#c8f4ff',$5='#f8c0a0',$6='#8cc0a4',$7='#6ca48c',$8='#4c6c94',$9='#f0f0ec',$A='#58b050',$B='#8cc45c',$C='#74603c',$D='#78908c',$E='#4c6468',$F='#b8e4e4',$G='#b8a888',$H='#e87c94',$I='#54443c',$J='#ff8478',$K='#e8b850',$L='#b8cc58',$M='#3c5054',$N='#4cb4ac',$O='#d04868',$P='#a83058',$Q='#d8d4d4',$R='#4c8c88',$S='#a0b070',$T='#a82038',$U='#b0605c',$V='#f8b030',$W='#c8b458',$X='#a87838',$Y='#78d4c4',$Z='#d08c68';
const C0='#d8dc74',C1='#a4c454',C2='#74a848',C3='#4c8848',C4='#34684a',VE='#e4f4b8',ZZ='#fffdf2',V0='#a8cc58',V1='#6cb058',V2='#3f9a5a',V3='#2c7850',V4='#226048',MA='#a87850',M2='#7a5444',M3='#543c40',TI='#b0583a',PK='#ffb0a0',RO='#d84a50',AM='#f8c848',TQ='#30a8b0',GAT=[$l,$c,$s,$j,$a];
const sh=(c,k=.25)=>mix(c,$0,k),ai=(c,k=.3)=>mix(c,$1,k);
const OP='globalCompositeOperation',encima=f=>{let q=g[OP];g[OP]='source-atop';f();g[OP]=q},rec=(x,y,w,h)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip()};
const velo=(x,y,w,h,c=$1,a='1c')=>encima(()=>N(4,i=>R(x+i*5,y+i*4,w-i*10,h-i*4,c+a)));
// vecinos sin contorno: x centro, y pies. 21 px de alto; ch: nene
const gente=(x,y,o={})=>{let d=o.d||1,n=o.ch?6:0,al=(o.sit?16:21)-n,s=o.sk||SK[1],T=y-al,top=o.top||TQ,bot=o.bot||$c,pe=o.pelo||$d,F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,T+b,w,h,c),py=al-(o.sit?3:7-(n>>1)),hh=n?6:7;
if(o.sit){F(-2,al-4,8,3,bot);F(4,al-2,2,2,s)}else{F(-2,py,2,al-py,s);F(1,py,2,al-py,s);F(-3,py,7,3,bot)}
F(-3,hh,7,py-hh+(o.sit?0:1),top);F(-3,hh,1,py-hh+1,sh(top));if(o.fl)for(const a of [-2,1])P(x+a,T+hh+2+(a&1)*2,lt(top,.6));EB(x-3,T,8,hh+1,s);F(-3,0,7,2,pe);F(-3,1,2,o.largo?9:4,pe);P(x+d,T+4,INK);P(x+d*3,T+4,INK);
if(o.lei){R(x-2,T+hh,6,1,o.lei);R(x-1,T+hh+1,4,1,o.lei)}
if(o.hat){R(x-6,T+1,13,1,o.hat);R(x-3,T-2,7,3,o.hat);R(x-3,T-2,2,1,lt(o.hat,.3));R(x-3,T,7,1,sh(o.hat,.5))}
(o.br||[[-4,al*.62],[5,al*.62]]).forEach((m,i)=>{L(x+(i?3:-3),T+hh+1,x+m[0],T+m[1],sh(s,i?.02:.16),2);R(x+(i?3:-3)-1,T+hh,2,3,sh(top,i?.05:.25));R(x+m[0],T+m[1],2,2,s)})};
// michi parado o sentado, 19 y 16 px, con las orejas a la vista
const michi=(x,y,o={})=>{let d=o.d||1,c=o.c||GAT[0],cl=lt(c,.45),co=sh(c,.4),h=o.sit?16:19,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
if(o.capa)pg(top,x-3,T+8,x+4,T+8,x+7,y-3,x-6,y-3);else{R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,lt(top,.4));else EB(x-1,T+10,5,6,cl)}
pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,$m);P(x+5,T,$m);EB(x-7,T,15,11,c);if(o.capa){EB(x-7,T-1,15,6,top);R(x-7,T+2,2,7,top);R(x+6,T+2,2,7,top);pg(c,x-7,T+1,x-7,T-5,x-2,T);pg(c,x+2,T,x+7,T-5,x+7,T+1);P(x-5,T-2,$m);P(x+5,T-2,$m);R(x-5,T,5,1,lt(top,.5))}
const e=x+d*2;if(!o.capa){R(x-1,T,1,3,co);R(x+1,T,1,2,co)}EB(e-3,T+6,7,4,cl);if(o.zz){R(e-4,T+5,2,1,INK);R(e+3,T+5,2,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}P(e,T+6,$2);P(e-1,T+8,co);P(e+1,T+8,co);
if(o.flor){R(x-d*5-1,T+1,3,3,o.flor);P(x-d*5,T+2,AM)}
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
// fronda: sale con ángulo a, se dobla hacia el piso y termina en punta
const fronda=(x,y,a,n,c,c2,cu=1.5)=>{let s=cos(a)<0?-1:1;for(let i=0;i<n;i++){let u=i/n,q=a+s*cu*u*u,l=1+rd(n*.24*sin(PI*min(1,u*.75+.25)));x+=cos(q);y+=sin(q);L(x,y,x-s*l*.5,y+l,i%3?c:c2);if(i%2)P(x+s,y-1,c2);P(x,y,c2)}};
const mata=(x,y,r,k=0,c=q=>q)=>N(7,i=>fronda(x,y,-2.95+i*.46,r*(.75+hs(i,k)*.4),c(i%2?V2:V3),c(i%3?V1:V0),1.5));
// hapuu: helecho gigante de tronco peludo y brotes con pelusa dorada
const hapuu=(x,y,h,r,k=0,c=q=>q)=>{for(let j=0;j<h;j++){let w=11-j/h*3,X=x+rd(2*sin(j*.06+k));R(X-w/2,y-j,w,1,c(j%4<1?M3:M2));P(X-w/2+hs(j,k)*w,y-j,c($2));if(hs(j,k+4)>.7)P(X-w/2-1,y-j,c(M2))}const a=x+rd(2*sin(h*.06+k)),b=y-h;
N(8,i=>fronda(a,b,-3.2+i*.47,r,c(i%2?V3:V4),c(V2),1.9));N(7,i=>fronda(a,b-1,-2.9+i*.45,r*.82,c(i%2?V2:V1),c(V0),1.5));for(const s of [-1,1]){tl(c($v),2,a+s,b,a+s*3,b-9);R(a+s*3-(s<0?2:0),b-12,4,4,c($a));P(a+s*3,b-11,c(M2))}};
// planta de ti: penacho de hojas largas, rojas o verdes
const ti=(x,y,h,c,c2,k=0)=>{R(x,y-h,2,h,M2);N(9,i=>{let a=-2.9+i*.33,l=9+hs(i,k)*4,X=x+1+cos(a)*l,Y=y-h+sin(a)*l+(abs(a+1.57)>.9?4:0);pg(i%2?c:c2,x,y-h,x+(X-x)*.55,y-h+(Y-y+h)*.72-2,X,Y,x+(X-x)*.5+1,y-h+(Y-y+h)*.5+2)})};
const monte=(x0,x1,f,r,c,k=0)=>{for(let x=x0;x<x1;x++)R(x,f(x)+r*.6,1,170-f(x),sh(c,.13));for(let x=x0,i=0;x<x1;x+=r*.62,i++){let q=r*(.8+hs(i,k)*.6),y=f(x)+hs(i,k+1)*r*.7,d=hs(i,k+2)>.5?c:mix(c,V4,.1);EB(x-q,y-q,q*2,q*2.2,sh(d,.13));EB(x-q*.92,y-q,q*1.7,q*1.5,d);N(q*.9,j=>{let a=-2.9+hs(j,i+k)*2.3,m=q*(.35+hs(j,i+k+4)*.6);R(x+cos(a)*m-1,y+sin(a)*m,3,1,lt(d,.14+hs(j,k)*.14));P(x+cos(a)*m+1,y+sin(a)*m+1,sh(d,.16))})}};
// pali: acantilado verde acanalado. f: cresta; per: ancho de cada pliegue; q: aire
const pali=(x0,x1,f,b,per,q,k=0,c=[V0,V1,V2,V3,V4])=>{for(let x=x0;x<x1;x++){let U=y=>{let X=x+(y>0?1.8*sin(y*.045+k+x*.01)+.8*sin(y*.13+x*.02)+(x%47-23)*y*.0012:0);return X/per+.5*sin(X*.03+k)+.25*sin(X*.071)+40},u0=U(0),v0=u0-fl(u0),T=rd(f(x)+(v0<.4?.4-v0:(v0-.4)*.67)*per*(.35+hs(fl(u0),k)*.5));
for(let y=T;y<b;y++){let h=y-T,u=U(h+1),i=fl(u),v=u-i,s=(u*2.6+hs(i,k)*2)%1,m=min(1,h/40);let n=v<.4?(v<.07?4:v>.3?0:1):(v>.9?4:v<.55?2:3);if(m*.8>hs(i,k+2)*.7&&s<.3)n=min(4,n+1);if(s>.8)n=max(0,n-1);if(hs(x,y)>.86)n=cp(n+(hs(y,x)>.5?1:-1),0,4);P(x,y,ai(h<2&&v<.5?c[0]:c[n],min(.92,q+h*.0016)))}}};
// farolito de sendero: palito y caja. De noche HAW.luz lo prende
const faro=(e,l)=>l.forEach(([x,h])=>{let y=-rd(perfilE(e,x));R(x,y-h+2,2,h-2,M2);R(x-2,y-h-2,6,5,M3);R(x-1,y-h-1,4,3,$b);R(x-2,y-h-3,6,1,$a)}),prende=(e,l)=>l.map(([x,h])=>{let y=-rd(perfilE(e,x))-h;(e.halo=e.halo||[]).push([x+1,y+4,24,$o]);return [x,y-1,$b]});
let HO=0;if(HAW.lejos){let l=HAW.lejos;HAW.lejos=(F,u,av)=>{HO=av;l(F,u,av)}} // para saber qué cielo reflejan los taros
const viste=(id,e,LB)=>{let v=e.vivo,f=e.fondo;e.fondo=w=>{rec(-7,-200,w+14,300);f(w);g.restore()};e.vivo=(w,t)=>{v(w,t);if(HAW.luz)HAW.luz(id,e,t,LB)};HAW.esc[id]=e};

/* ---------- valle: la cascada larga y finita al fondo del valle, el tronco que hace de puente y la pileta ---------- */
{
const e={w:420,perfil:[[122,40,72,4]]},py=x=>-rd(perfilE(e,x)),CX_=304;
// roca de coladas viejas, mojada y con musgo
const roca=(x,y,m=.3)=>{let Y=y+500+4*sin(x*.05)+2.5*sin(x*.13+y*.05),j=fl(Y/12),a=15+hs(j,1)*14,X=x+500+j*11+3*sin(y*.3),q=fl(X/a),b=Y-j*12-hs(q,j+3)*3,h=hs(q,j),l=X-q*a;return h<m&&b<3+hs(x,3)*6?(hs(x,y)>.6?V0:V1):b<1?$D:b>10.4?$M:l<1&&b>4?'#40545a':b<5&&h>.4?'#5c7474':h>.6?'#54696c':h>.3?$E:'#465a60'};
const cae=n=>memo('cae'+n,()=>draw(44,150,()=>{for(let y=8;y<134;y++){let w=(y<14?y-10:5)+y*.055+(y>58?4:0)+(y>104?4:0),x=22-w/2+(y<58?-2:y<104?1:0);for(let i=0;i<w;i++){let c=fl(i/2),r=hs(c,y>58?y>104?3:2:1),k=(y-n*7-r*28+280)%28;P(x+i,y,k<4+r*8?$p:k<17?$g:r>.5?$F:$3)}}
for(const [y,w] of [[56,14],[102,20],[130,34]])N(w/4+1,i=>EB(22-w/2-2+i*4,y-2+(i+n)%2*2,7,5,(i+n)%3?$p:$g))}));
// el que salta: 0 toma carrera, 1 bolita en el aire, 2 y 3 salpicón
const salta=n=>memo('salta'+n,()=>draw(26,24,()=>{if(n===0)gente(12,23,{ch:1,sk:SK[2],top:SK[2],bot:RO,br:[[-6,-1],[7,-1]]});else if(n===1){EB(7,8,11,10,SK[2]);R(7,14,9,4,RO);EB(9,3,8,8,SK[2]);R(9,3,8,3,$d);P(12,7,INK);P(15,7,INK);R(6,12,3,3,sh(SK[2],.1))}else{let q=n-2;N(7,i=>{let a=-2.8+i*.42,l=7+q*4;R(13+cos(a)*l,20+sin(a)*l*(1.2-q*.3),2,q?2:3,i%2?$p:$4)});EB(5,19,17,4,$g)}}));
const nada=n=>memo('nada'+n,()=>draw(18,12,()=>{EB(5,1,8,8,SK[1]);R(5,1,8,3,$n);P(10,5,INK);P(12,5,INK);if(n){L(13,8,16,3,SK[1],2)}else L(13,8,17,8,SK[1],2);R(3,9,13,1,$g);R(1,10,17,1,$3)}));
const buzo=n=>memo('buzo'+n,()=>draw(40,16,()=>{let s=SK[3];L(14,8,24,9,RO,6);R(12,5,9,7,AM);L(24,9,34,n?6:11,s,2);L(24,10,34,n?12:8,s,2);pg(TQ,33,n?4:9,39,n?1:8,38,n?7:13);pg(TQ,33,n?11:6,39,n?10:4,39,n?14:9);EB(4,3,10,9,s);R(6,2,7,3,$d);R(3,5,6,4,$g);R(3,5,6,1,INK);P(5,7,INK);L(12,10,6,13,s,2);R(9,-1,1,5,AM)}));
const opae=n=>memo('opae'+n,()=>draw(15,9,()=>{let c='#f0a078';EB(3,2,8,4,c);pg(c,9,3,14,n?1:4,13,n?5:7);R(4,2,5,1,$b);L(4,3,0,0,$5);L(4,4,0,5,$5);N(3,i=>L(5+i*2,5,4+i*2+(i+n)%2,8,$2));P(4,3,INK)}));
const posa=n=>memo('posa'+n,()=>draw(30,24,()=>{michi(11,23,{c:GAT[0],top:$w,capa:1,br:[[4,13],[9,10+n]]});R(18,11+n,7,5,$k);EB(22,12+n,4,4,$F);if(n)R(20,8+n,3,2,ZZ)}));
// pileta: la comparten el fondo y el corte bajo el tronco
const agua=(x0,x1,y0,y1,p)=>{for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){let k=cp((y-p)/100,0,1),v=sin(x*.07+y*.5+sin(y*.3)*2)+sin(x*.16-y*.3)*.6;P(x,y,mix(v>1.1?$Y:v>-.3?$N:'#3ca4a4','#1c5a6c',k))}};
e.fondo=w=>{
rec(0,-200,w,250);
// el anfiteatro del valle, en dos telones con hilitos de agua
const f1=x=>-104-70*sin(PI*cp((x+30)/(w+20),0,1))**1.3-8*sin(x*.05)+max(0,40-x)*1.7;pali(0,w,f1,30,23,.4,1);
for(const [x,n] of [[92,46],[150,64],[206,52],[388,50]]){let y=rd(f1(x))+22;N(n,i=>R(x+rd(1.4*sin(i*.2+x)),y+i,i>n/2?2:1,1,i%5?$p:$1))}
encima(()=>N(5,i=>R(0,-96+i*15,w,150,'#d8f4e812')));
pali(0,232,x=>-46-x*.22-9*sin(x*.06+1),20,17,.24,4);
monte(0,238,x=>py(x)-30+6*sin(x*.07)-(x<60?(60-x)*.4:0),10,ai($6,.24),3);monte(0,236,x=>py(x)-14+4*sin(x*.11),8,ai(V2,.12),5);
// la pared de la cascada
for(let x=222;x<w;x++){let d=abs(x-CX_),T=rd(-176+(d>24?(d-24)*.5+(x<CX_?max(0,d-46)*1.7:max(0,d-80)*1.2):0)+3*sin(x*.3)+2*sin(x*.7));for(let y=T;y<-38;y++)P(x,y,y<T+4+hs(x,2)*7?(hs(x,y)>.5?V0:V1):ai(roca(x,y,.3-d*.001),.2))}
for(let y=-176;y<-52;y++){R(CX_-16,y,32,1,'#24404c2c');if(y%2)P(CX_-17,y,'#24404c40')}
N(20,i=>{let x=234+hs(i,9)*174,y=-140+hs(i,10)*84;if(abs(x-CX_)>19){N(5,j=>L(x+j*2,y,x+j*2+hs(j,i)*2-1,y+6+hs(j,i+3)*12,j%2?ai(V2,.15):ai(V1,.15)))}});
for(const [x,y,r] of [[268,-150,12],[340,-146,12],[250,-104,14],[362,-100,15],[276,-92,12],[334,-88,12],[392,-92,14]])mata(x,y,r,x,q=>ai(q,.16));
for(const y of [-122,-76]){EB(CX_-15,y,30,8,$E);EB(CX_-13,y,26,3,'#8ca8a4')}
D(cae(0),CX_-22,-180);
// bruma del salto
encima(()=>N(4,i=>EB(CX_-34-i*6,-82-i*5,68+i*12,44+i*6,'#e8fffa1c')));
// pileta y piedras de la orilla
agua(212,w,-58,-34,-58);R(212,-58,w,1,$g);
N(16,i=>{let x=208+i*14,q=7+hs(i,6)*6;if(abs(x-CX_)<34||x<262&&x>232)return;EB(x,-60+hs(i,7)*3-q*.4,q*1.8,q,$E);EB(x+1,-60+hs(i,7)*3-q*.4,q*1.2,q*.5,$D);R(x+3,-60+hs(i,7)*3-q*.4,q*.7,2,V1)});
// la piedra del salto
pg('#445a60',228,-38,231,-66,238,-74,258,-75,266,-64,270,-38);pg('#5c7478',231,-62,238,-74,258,-75,256,-62,244,-52);R(237,-75,22,2,V1);N(7,i=>R(238+i*3,-73,2,1+hs(i,3)*5,V1));R(246,-60,10,1,$7);R(236,-50,14,1,$M);
g.restore();
// lianas y selva del costado: cierran la escena
hapuu(22,1,66,28,1);hapuu(74,1,56,25,3,q=>ai(q,.14));hapuu(398,-40,58,27,2);hapuu(208,-40,34,24,5,q=>ai(q,.08));
// hala: el pandano con raíces en zanco y penachos de hojas largas
{let X=158,Y=py(158);for(const [a,b] of [[-13,3],[-8,1],[-3,0],[4,-2],[9,-5],[14,-9]])tl(a%2?$t:$e,2,X+a,Y+b,X+a*.4,Y-20,X,Y-27);tl($t,4,X,Y-24,X+1,Y-44);tl($t,3,X+1,Y-42,X-11,Y-58);tl($e,3,X+1,Y-42,X+13,Y-55);N(7,i=>R(X-1,Y-26-i*3,5,1,$G));
for(const [a,b,r] of [[-11,-60,19],[13,-57,18],[2,-68,17]]){N(13,i=>{let q=-3.5+i*.33,l=r*(.8+hs(i,a)*.3),x=X+a+cos(q)*l*.6,y=Y+b+sin(q)*l*.6;tl(ai(i%3?V2:V1,.08),2,X+a,Y+b,x,y,X+a+cos(q)*l,y+3+hs(i,b)*6)})}EB(X-15,Y-54,7,8,$l);N(5,i=>P(X-14+i%3*2,Y-52+i,$h));EB(X+12,Y-50,6,7,$l)}
// inicio del sendero: bastones prestados, mapa pintado y un tirolés de paraguas
R(2,-15,24,3,MA);R(2,-15,24,1,$i);R(3,-12,3,12,M2);R(21,-12,3,12,M2);N(5,i=>{L(4+i*4,-2,6+i*4,-27+hs(i,2)*6,[$a,MA,$i][i%3]);R(4+i*4,-20+i%2*2,2,3,[RO,TQ,AM][i%3])});
g.save();g.translate(22,0);R(92,-38,3,38,M2);R(74,-38,3,38,M2);R(70,-40,29,24,M3);R(71,-39,27,22,$b);R(71,-39,27,8,$3);pg(V2,71,-22,71,-32,77,-37,83,-31,89,-36,97,-28,97,-22);R(84,-32,2,11,ZZ);EB(79,-22,13,4,TQ);N(4,i=>R(73+i*3,-19-i%2,2,1,RO));pg(M2,66,-39,84,-47,103,-39);R(66,-40,37,2,$a);g.restore();
for(const [x,y,h,c,d] of [[52,0,8,$O,$P],[192,-40,9,$O,$P],[130,py(130),6,V1,V2]])ti(x,y,h,c,d,x);
for(const [x,r] of [[6,13],[62,11],[92,10],[122,12],[180,14],[222,13],[372,12],[398,15],[412,13]])mata(x,py(x)+1,r,x);
// abuela y nieta que suben, y los que miran con la toalla
gente(140,py(140),{top:$H,fl:1,bot:$c,pelo:$Q,hat:$b,br:[[-5,12],[8,10]]});L(148,py(140)-10,150,py(150)+1,MA);gente(174,py(174),{ch:1,top:AM,bot:TQ,largo:1,br:[[-6,8],[6,2]]});
gente(364,-40,{top:$q,fl:1,bot:$8,largo:1,sk:SK[0],d:-1,br:[[-8,10],[-5,12]]});pg(ZZ,354,-52,362,-51,362,-41,355,-41);R(355,-48,7,2,TQ);R(355,-44,7,1,TQ);
velo(-24,-70,w+48,110,$1,'0c');faro(e,FA)};
e.piso=(w,h)=>{let a0=238,a1=384;
// tierra colorada con piedras y raíces
for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(x>a0+6&&x<a1-6&&y>8)continue;let v=y+4*sin(x*.045)+2*sin(x*.13),b=fl(v/17),r=hs(x>>1,y>>1);P(x,y,v%17<1?$2:r>.97?$Z:r<.03?$n:['#a05038','#8c4438','#783c3c','#64343c','#54303c'][cp(b,0,4)])}
N(34,i=>{let x=hs(i,21)*w,y=16+hs(i,22)*(h-24),q=5+hs(i,23)*8;if(x>a0-14&&x<a1)return;EB(x,y,q*1.5,q,$k);EB(x+1,y,q,q*.5,$c)});
for(const [x,s] of [[10,1],[110,-1],[160,1],[208,-1],[408,-1]])N(4,i=>tl(i%2?$a:MA,i<2?2:1,x+i*3-4,6,x+(i-1)*6*s,20+i*4,x+(i-2)*11*s,38+i*9,x+(i-2)*13*s+4,52+i*12));
// madriguera de pardela: el ave marina que anida bajo tierra
EB(38,28,54,34,M2);EB(41,30,48,29,$d);EB(47,41,38,17,$n);N(14,i=>L(50+i*2.4,56,53+i*2.4,53+i%2,$a));{EB(56,41,20,12,$c);EB(54,46,16,8,ZZ);EB(50,37,10,9,$c);EB(50,42,7,4,ZZ);P(52,41,INK);R(47,41,4,1,$D);pg($I,66,43,79,45,68,50);EB(76,49,7,6,$9)}
// la pileta en corte
agua(a0,a1,9,h,-14);N(9,i=>{let x=a0+20+hs(i,3)*110;pg('#c8fff018',x,10,x+9,10,x-12,h,x-30,h)});
for(let y=9;y<h;y++){let q=rd(7+4*sin(y*.1)+y*.1),r=rd(7+4*sin(y*.13+2)+y*.1);for(let i=0;i<q;i++)P(a0+i,y,mix(roca(i,y,.16),$0,.3));for(let i=0;i<r;i++)P(a1-1-i,y,mix(roca(i+90,y,.16),$0,.3))}
for(let x=a0+8;x<a1-8;x++){let b=rd(94+7*sin(x*.05)+3*sin(x*.17));for(let y=b;y<h;y++)P(x,y,mix(roca(x,y,.05),$0,.42))}
N(11,i=>{let x=a0+12+i*11,q=7+hs(i,6)*6;EB(x,96-q*.5+hs(i,5)*8,q*1.8,q,$E);EB(x+2,96-q*.5+hs(i,5)*8,q,q*.4,$6)});
N(6,i=>N(3,k=>tl(k%2?$R:'#347c68',1,a0+22+i*21+k*3,96,a0+22+i*21+k*3+2,87,a0+21+i*21+k*4,78-hs(i,k)*8)));
// oopu: el pez que trepa cascadas con la panza, pegado a la roca
for(const [x,y] of [[a0+13,34],[a0+15,58]]){EB(x-2,y-6,6,9,$t);tl($t,2,x+1,y,x,y+9);pg($S,x-4,y+8,x+4,y+8,x,y+13);R(x-1,y-3,1,4,$I);P(x-1,y-5,INK);P(x+2,y-5,INK);R(x-3,y,2,2,$i)}
// el tronco que hace de puente
R(a0-12,0,a1-a0+24,12,$e);for(let x=a0-12;x<a1+12;x++){P(x,4+hs(x>>2,1)*6,$n);if(hs(x>>3,2)>.5)P(x,7+rd(2*sin(x*.1)),MA);P(x,12+rd(sin(x*.08)*.8),$d);if(hs(x,8)>.7)R(x,11,1,3+hs(x,9)*9,hs(x,3)>.5?V2:V3)}
EB(a0-19,-1,14,15,$n);EB(a0-18,0,12,13,$i);EB(a0-15,3,7,8,$a);EB(a0-13,5,3,4,$i);
// filo por donde se corre: pasto, y musgo sobre el tronco
for(let x=0;x<w;x++){let k=x>a0-6&&x<a1+8;P(x,0,k?$s:VE);R(x,1,1,2,k?$i:V0);if(k){if(hs(x>>2,4)>.6)R(x,3,1,2,V1)}else{R(x,3,1,3+hs(x,1)*5,hs(x,5)>.5?V1:V2);if(hs(x,8)>.7)R(x,7,1,3+hs(x,4)*4,V3)}}
let p=0;for(let x=0;x<w;x++){let q=rd(perfilE(e,x+.5));if(q!==p){R(x,2,16,9,$D);R(x,2,16,1,$Q);R(x,10,16,1,$k);R(x,3,1,8,$u);p=q}}};
e.vivo=(w,t)=>{N(4,i=>{cae(i);salta(i)});N(2,i=>{nada(i);fx(nada(i));buzo(i);fx(buzo(i));opae(i);fx(opae(i));posa(i)});
D(cae(fl(t*9)%4),CX_-22,-180);
const u=t%3.4;if(u<1.1)D(salta(0),240-(u>.8?-3:0),-98+(u>.8?-1:0));else if(u<1.8){let k=(u-1.1)/.7;D(salta(1),246+k*30,-96-22*sin(PI*k)+k*36)}else if(u<2.3)D(salta(u<2.05?2:3),277,-72);else D(fx(nada(fl(t*4)%2)),276-(u-2.3)*14,-60);
D(nada(fl(t*2.5)%2),332+4*sin(t*.6),-57+sin(t*2));
D(posa(t%3<.3?1:0),375,-63);
const X=(t*11)%150,m=fl(t*4)%2;D(fx(buzo(m)),X<75?252+X:327-(X-75),44+4*sin(t));N(3,i=>R((X<75?252+X:327-(X-75))+30-i,38-((t*14+i*9)%26),2,2,$g));
N(5,i=>{let x=262+i*21+3*sin(t*.8+i*2);D((i%2?fx:q=>q)(opae(fl(t*5+i)%2)),x,68+(i%3)*8+sin(t*1.7+i)*2)});
N(8,i=>{let k=(t*.25+i*.125)%1;R(CX_-26+hs(i,2)*52+sin(t+i)*3,-54-k*34,2,1,k>.6?'#ffffff50':'#ffffffa0')})};
// pared de piedra de lava sin mortero, con la heladera de picnic arriba
e.piezas=[{x:28,pl:[[0,66,27],[34,66,49]],f:()=>S(66,50,()=>{R(1,26,64,24,$k);let c=[$x,$c,$j,$c];N(3,j=>N(6,i=>{let x=2+i*11-(j%2)*5+hs(i,j)*2,y=27+j*8;let a=max(1,x),b=min(65,x+10);if(b>a+2){R(a,y,b-a,7,c[(i+j*2)%4]);R(a,y,b-a-1,1,'#c0b8c4');R(a,y+6,b-a,1,$k);P(a+3,y+3,$k);P(a+6,y+4,$k)}}));N(12,i=>R(2+i*5,26,3,2+(i*7)%5,$A));
R(0,24,66,3,$j);R(0,24,66,1,CREAM);R(37,5,26,19,$f);R(37,5,26,3,$J);R(59,5,4,19,'#c03848');R(41,11,14,8,CREAM);pg(TQ,42,18,46,13,50,16,53,12,54,18);R(35,1,30,4,CREAM);R(35,4,30,1,$u);R(46,2,8,1,$u)})}];
e.obst=[
{b:'wk',x:148,n:2,v:32,fps:9,hb:[17,9],f:i=>S(24,12,()=>{let c='#e08038';tl(c,3,17,6,21,4,23,2);R(20,2,4,4,$h);EB(5,2,14,8,c);R(7,3,10,1,'#ffb468');EB(0,1,9,7,c);EB(0,4,5,4,$b);EB(4,-1,4,4,$h);P(3,3,INK);P(0,5,INK);R(7,8,2,i?4:3,$h);R(10,8,2,i?2:4,$h);R(14,8,2,i?4:3,$h);R(17,7,2,i?3:4,$h)})}, // mangosta
{b:'st',x:216,hb:[12,13],f:()=>S(16,16,()=>{R(6,8,4,8,CREAM);R(9,8,1,8,$u);EB(1,1,14,10,$f);EB(2,1,8,5,$q);EB(5,3,4,3,CREAM);EB(10,5,3,3,CREAM);EB(3,7,2,2,CREAM);R(2,9,12,1,$P);R(1,12,2,4,CREAM);EB(-1,9,6,5,$y);R(13,13,2,3,CREAM);EB(11,11,6,4,$y)})},
{b:'hg',x:398,n:2,fps:7,hb:[15,9],f:i=>S(26,84,()=>{ // heliconia colgante, que trae volando un apapane
g.translate(3,-12);tl('#e8dcb8',1,9,27,10,42);pg($d,15,24,23,26,22,29,14,27);EB(3,20,15,9,'#e83038');EB(5,20,9,4,$q);R(11,27,6,2,ZZ);EB(-1,16,9,9,'#e83038');P(1,19,ZZ);P(2,19,INK);R(1,20,2,1,INK);tl(INK,1,-1,20,-3,21,-3,23);i?pg($n,7,22,17,21,20,13,12,14):pg($n,7,23,17,22,18,32,11,30);i?R(12,15,6,1,$r):R(11,28,5,1,$r)
tl(C3,2,10,40,11,60,10,92);pg($A,10,44,1,41,-1,47,9,49);pg(C3,11,44,19,41,21,47,12,49);N(6,j=>{let s=j%2?1:-1,y=50+j*7;pg($f,10,y,10+s*9,y+1,10+s*8,y+6,10,y+7);pg($w,10+s*6,y+1,10+s*10,y+1,10+s*8,y+6);R(s>0?11:4,y+1,5,1,$J)});pg($f,7,90,14,90,10,96)})}];
e.osc=.58;let FA=[[12,20],[116,16],[212,16],[374,18],[408,20]];e.halo=[[84,-26,24,$b]];
viste('valle',e,prende(e,FA))
}

/* ---------- taro: las terrazas inundadas del valle ancho, con la familia cosechando y el cielo en el agua ---------- */
{
const e={w:420,perfil:[[124,-8,14,4],[276,-8,14,4]]},py=x=>-rd(perfilE(e,x)),VX=190,VY=-104; // VX, VY: punto de fuga de las parcelas
// planta de taro: tallos que salen juntos y hojas en corazón con la punta para abajo. s: tamaño de la hoja
const hoja=(x,y,s,c)=>{for(let j=0;j<s*1.25;j++){let u=j/(s*1.25),w=s*(u<.25?.8+u*.8:1.15*(1-u)+.12);R(x-w/2,y+j,w,1,c)}if(s>5){R(x,y,1,s*.24,sh(c,.35));R(x,y+s*.24,1,s*.7,lt(c,.35));P(x-1,y+s*.45,lt(c,.3));P(x+1,y+s*.45,lt(c,.3))}else P(x,y,sh(c,.3));R(x-s*.45,y+1,s*.3,1,lt(c,.3))};
const taro=(x,y,h,s,k=0,q=c=>c)=>{let n=s>5?5:3;N(n,i=>{let u=(i-(n-1)/2)/((n-1)/2),X=x+u*h*.55,Y=y-h*(1-abs(u)*.34)-hs(k,i)*2;L(x+u,y,X,Y+1,q(i%2?$z:$r))});N(n,i=>{let o=[0,n-1,1,n-2,2][n>3?i:[0,1,4][i]],u=(o-(n-1)/2)/((n-1)/2);hoja(rd(x+u*h*.55),rd(y-h*(1-abs(u)*.34)-hs(k,o)*2),s,q([V2,V3,V1,V2,V1][o]))})};
const PAR=[[-60,-50],[-48,-37],[-34,-20],[-16,-3]]; // filas de parcelas: de, a
const px=(X,y)=>VX+(X-VX)*(y-VY)/-VY; // de la fila de adelante al fondo
const parcela=(X0,X1,y0,y1)=>[[px(X0,y0),y0],[px(X1,y0),y0],[px(X1,y1),y1],[px(X0,y1),y1]];
const CO=[[-420,-250,-90,60,190,330,480,640],[-330,-170,-20,120,250,400,560],[-160,-40,86,306,440,570],[-20,118,280,440]]; // cortes de cada fila
const cosecha=n=>memo('cos'+n,()=>draw(40,34,()=>{gente(16,30,{top:$K,bot:$8,hat:$b,sk:SK[2],br:n?[[8,3],[9,6]]:[[7,9],[8,12]]});g.clearRect(0,26,40,8);let y=n?3:9;EB(23,y+4,7,9,$r);R(24,y+6,5,1,'#d8a098');N(3,i=>L(26,y+13,24+i*2,y+16,$s));if(n)N(3,i=>L(26,y+4,24+i*2,y-2,$r));else N(3,i=>{L(26,y+4,23+i*3,y-6,$r);hoja(23+i*3,y-8,5,V1)});R(7,26,18,1,$g);R(10,25,12,1,$e)}));
const garza=n=>memo('gar'+n,()=>draw(18,17,()=>{ // aukuu, 14 px
R(9,11,1,5,$K);R(12,11,1,5,$K);EB(6,5,11,8,'#8c9cb4');pg('#6c7c9c',9,6,17,9,10,11);EB(6,7,6,5,$9);let d=n?2:0;EB(4,1+d,7,6,$9);R(4,1+d,7,2,$0);L(9,2+d,14,5+d,ZZ);R(0,4+d,5,1,$k);P(5,3+d,$f)}));
const alae=n=>memo('alae'+n,()=>draw(16,11,()=>{EB(5,3,10,6,$k);EB(2,1,6,6,$M);R(1,3,2,2,$f);P(0,4,AM);P(4,3,ZZ);pg(ZZ,13,3,15,1,14,5);R(1,9,14,1,$g);R(n?0:2,10,14,1,$F)}));
const cola=n=>memo('ropa'+n,()=>draw(44,20,()=>{[[1,$q],[12,ZZ],[23,AM],[34,$N]].forEach(([x,c],i)=>{let s=(i+n)%2;R(x,1,8,10,c);R(x-1,1,10,4,c);R(x+s,11,8,2,c);R(x,1,1,11,sh(c));P(x+3,5,lt(c,.6));P(x+5,8,lt(c,.6))})}));
const caeAgua=n=>memo('ac'+n,()=>draw(12,26,()=>{N(8,i=>N(20,y=>P(2+i,y,(y*2+i*5+n*4)%12<4?$p:$F)));EB(0,18,12,5,$g);EB(2+n,20,6,3,ZZ)}));
// el cielo en las parcelas despejadas, vivo: q = 0 día, 1 ocaso, 2 noche. Las líneas se corren
const ESP=[[1,2],[1,4],[2,2],[3,0],[3,1],[3,2]];
const brillo=(q,n)=>memo('bri'+q+n,()=>draw(420,90,()=>{g.translate(0,64);let c=[['#ffffff90','#d8f8ffa0'],['#ffa47ce0','#ffd084e0','#f07c94c0'],['#a8c4f8b0','#e8f0ffc0']][q];for(const [r,i] of ESP){let [y0,y1]=PAR[r],X0=CO[r][i],X1=CO[r][i+1]-9,o=cp(py(px((X0+X1)/2,y1)),0,16)*(r/3);
N((y1-y0)*(q===1?2.6:1.2),j=>{let u=.42+.55*hs(j,i+r*7),y=rd(y0+(y1-y0)*u),A=max(0,px(X0,y))+3,B=min(420,px(X1,y))-3,l=q===2?2+hs(j,r)*4:(6+hs(j,r)*22)*(r+2)/5,x=A+(hs(j,i+r)*(B-A)+n*(2+r)*(j%2?1:-1)+B-A)%(B-A);if(x+l>B||r===1&&x+l>32&&x<78||r>1&&(x<106||r>2&&x<168||x+l>300||x+l>238&&x<276&&r>2))return;R(x,y+o,l,1,c[j%c.length])})}}));
e.fondo=w=>{
// cordillera baja y larga, con nube apoyada
pali(0,w,x=>-94-24*sin(x*.0125+.5)-8*sin(x*.034+2)+max(0,44-x)*1.1,-40,17,.4,7);
for(const [x,n] of [[58,34],[118,40],[130,26],[206,26]])N(n,i=>R(x+(i>n/2),-104-(x<140?8:0)+(x>200?12:0)+i,1,1,i%6?$p:$1));encima(()=>N(3,i=>R(0,-84+i*8,w,90,'#d8f4e824')));
for(const [x,y,q] of [[20,-99,70],[150,-88,88],[290,-101,76]])N(4,i=>EB(x+i*q*.2,y-hs(i,x)*5,q*.42,9,i%2?'#f4fffac0':'#fffffcd0'));
monte(0,w,x=>-66+3*sin(x*.05),6,ai(V2,.26),9);
N(9,i=>{let x=16+i*47+hs(i,4)*14;if(x>316)return;R(x,-80-hs(i,5)*8,1,20,ai(M2,.2));let y=-80-hs(i,5)*8;N(6,k=>{let a=-3.1+k*.62;tl(ai(k%2?V2:V3,.1),1,x,y,x+cos(a)*5,y+sin(a)*3-1,x+cos(a)*8,y+sin(a)*3+3)})});
// el valle: parcelas en perspectiva, entre bordes de pasto
for(let x=0;x<w;x++){R(x,-62,1,64+py(x),x%3?$z:$B);R(x,py(x)-3,1,4,V1)}
rec(0,-64,w,82);
PAR.forEach(([y0,y1],r)=>N(CO[r].length-1,i=>{let X0=CO[r][i],X1=CO[r][i+1]-9,o=cp(py(px((X0+X1)/2,y1)),0,16)*(r/3),p=parcela(X0,X1,y0+o,y1+o),k=r===2?[0,2,1,0,2][i]:r===3?1:(i*2+r)%4;
PG(p.map(([x,y],j)=>[x+(j%3?1:-1),y+(j<2?-1:2)]),C3);PG(p,$e);PG(p.map(([x,y],j)=>[x,y+(j<2?1:0)]),k===1?'#a0dcf4':$Y);
for(let y=rd(y0+o+1);y<y1+o;y++){let u=(y-y0-o)/(y1-y0),a=p[0][0]+(p[3][0]-p[0][0])*u,b=p[1][0]+(p[2][0]-p[1][0])*u;if(r>1)N(b-a,j=>{let h=(y1-y0)*(.3+.13*sin((a+j)*.09)+.07*sin((a+j)*.23));if(y-y0-o<h)P(a+j,y,y-y0-o>h-2?$6:$7)});if(k===1&&r%3)for(const [m,l] of [[.3,.2],[.72,.16]]){let c=abs(u-.62);if(c<.3)R(a+(b-a)*(m-l*(.5-c)),y,(b-a)*l*(1-c*2),1,$p)}if(hs(y,i)>.75)R(a+hs(y,i+2)*(b-a-20),y,8+r*3,1,$g)}
// hileras: tupidas, ralas o recién plantadas
const s=[1.5,2.5,4,6][r];if(k!==1&&r<3)N(r===2?2:3,q=>{let u=r===2?q?.95:.45:(q+.8)/3,y=y0+o+(y1-y0)*u,a=p[0][0]+(p[3][0]-p[0][0])*u,b=p[1][0]+(p[2][0]-p[1][0])*u,d=[4,6,13][r]*(k===2?1.5:1);for(let x=a+3;x<b-2;x+=d){if(r<2){EB(x-s,y-s*2+hs(x,q)*1,s*2.4,s*2,ai([V2,V1,V3][fl(hs(x,y)*3)],.12-r*.06));P(x,y-s*2,ai(V0,.2));P(x+1,y+1,$R)}else{R(x+q*6-3,y,7,1,$R);taro(rd(x+q*6),rd(y),8,s,x,c=>ai(c,.04))}}})}));
g.restore();
// acequia de piedra con su compuerta en el escalón
for(const X of [131,283]){let y=py(X-9);N(7,i=>{EB(X-10+hs(i,X)*4,y-18+i*3.6,10,6,i%2?$x:$c);EB(X-9+hs(i,X)*4,y-18+i*3.6,6,2,$j)});R(X-1,y-17,10,3,$3);for(const a of [X-3,X+8]){R(a,y-26,3,26,M2);R(a,y-26,1,26,MA)}R(X-4,y-28,16,3,MA);R(X-4,y-28,16,1,$i);R(X,y-24,8,6,$e);N(5,i=>{EB(X+10+i%2*3,y-14+i*4,8,6,i%2?$c:$x)})}
// platanal de la izquierda: tallo, hojas rasgadas y un cacho verde
{let ba=(x,y,h,q)=>{R(x-3,y-h,6,h,ai('#98a058',q));R(x+1,y-h,2,h,ai('#6c7c48',q));N(5,i=>R(x-3,y-h+4+i*8,4,1,ai($G,q)));N(7,i=>{let a=-2.95+i*.46,l=(a<-1.6&&x<20?14:24)+hs(i,x)*6,s=cos(a)<0?-1:1;N(l,j=>{let u=j/l,X=x+cos(a)*j,Y=y-h+sin(a)*j+u*u*15,b=5.5*sin(PI*min(1,u*.9+.1));if(j%6<5)L(X,Y-b*.5,X-s,Y+b,ai(i%2?V2:V1,q));P(X,Y,ai(V0,q))})})};ba(26,1,54,.1);ba(9,1,38,0);tl($z,2,28,-50,30,-44,30,-34);N(4,j=>N(3,i=>EB(26+i*3,-36+j*4,4,5,i%2?$L:$B)));pg('#8c4468',28,-20,33,-20,30,-12)}
// la casa de tablas con techo de chapa, sobre pilotes, y el árbol del pan
{let Y=16,X=322;for(let i=0;i<5;i++)R(X+4+i*18,Y-9,4,9,$c);R(X,Y-11,84,3,M2);R(X,Y-11,84,1,$a);R(X+22,Y-43,60,32,$6);for(let y=0;y<32;y+=4)R(X+22,Y-43+y,60,1,$7);R(X+76,Y-43,6,32,$7);
R(X+30,Y-36,13,25,ZZ);R(X+32,Y-34,9,23,$k);gente(X+37,Y-11,{top:$H,fl:1,bot:$c,pelo:$s,d:-1,br:[[-7,9],[5,12]]});R(X+51,Y-35,17,15,ZZ);R(X+53,Y-33,13,11,$b);R(X+59,Y-33,1,11,ZZ);R(X+53,Y-28,13,1,ZZ);R(X+53,Y-33,4,8,$m);michi(X+61,Y-22+9,{c:GAT[3],zz:1});R(X+50,Y-22,19,11,$6);R(X+50,Y-22,19,2,ZZ);N(3,i=>{R(X+50,Y-18+i*4,19,1,$7)});
pg(TI,X-6,Y-42,X+20,Y-60,X+74,Y-60,X+92,Y-42);for(let i=0;i<24;i++){let u=i/24;L(X-6+u*98,Y-42,X+20+u*54,Y-60,i%2?$2:M2)}N(9,i=>R(X+4+hs(i,3)*70,Y-56+hs(i,4)*11,7,2,i%2?$a:$j));R(X-7,Y-43,100,2,$i);R(X+20,Y-61,54,2,$i);
for(const a of [X,X+20])R(a,Y-41,3,30,ZZ);R(X,Y-22,20,2,ZZ);N(4,i=>R(X+3+i*5,Y-20,1,9,ZZ));R(X-12,Y-4,14,2,MA);R(X-8,Y-7,10,2,MA);
R(X+26,Y-9,26,8,$a);txt('POI',X+39,Y-7,M3,1,.5);
}
{let X=400,Y=16;tl($t,6,X,Y,X-1,-28,X-6,-52);tl($t,4,X-1,-24,X+8,-50);N(17,i=>{let x=X-28+hs(i,31)*42,y=-90+hs(i,32)*38;for(const [a,b] of [[0,0],[-6,3],[6,3],[-4,8],[5,8]])EB(x+a-5,y+b-4,10,8,ai([V3,V4,V2][(i+b)%3],.12));tl(ai(V1,.1),1,x-6,y+6,x,y,x+6,y+6)});for(const [a,b] of [[-20,-56],[-2,-48],[8,-60],[-10,-74]]){EB(X+a,b,9,10,$L);EB(X+a+1,b+1,5,5,C0)}}
// familia: la mamá arma atados, la nena lleva una planta y el abuelo descansa sentado en el borde
gente(252,py(252)-5,{top:$N,bot:$c,largo:1,hat:$b,sk:SK[2],d:-1,br:[[-8,9],[-6,12]]});taro(241,py(241)-7,8,5,3);R(244,py(236)-8,17,4,$e);R(242,py(236)-8,21,1,$g);R(246,py(236)-5,12,2,$3);
gente(270,py(270),{ch:1,top:PK,fl:1,bot:$8,largo:1,sk:SK[1],br:[[-6,2],[5,2]]});taro(270,py(270)-12,9,6,5);
for(const x of [150,162]){EB(x-5,py(x)-6,10,7,$c);EB(x-4,py(x)-6,7,3,$j)}
// en primer plano, taro grande en la primera parcela
for(const [x,h,s] of [[46,18,9],[66,21,9],[88,18,9],[111,20,9],[156,17,8],[304,19,9]]){R(x-6,py(x)-4,13,1,$g);taro(x,py(x)-3,h,s,x)}R(268,-29,1,45,M2);L(268,-28,322,-24,$s);faro(e,FA)};
e.piso=(w,h)=>{let niv=x=>x<131?0:x<283?1:2;
// barro colorado, agua de la parcela y los taros en corte
for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v=y+3*sin(x*.05)+2*sin(x*.15),f=27+rd(2*sin(x*.09)+sin(x*.23)),r=hs(x>>1,y>>1);P(x,y,y<11?'#5c4c58':y<f?mix(sin(x*.12+y*.9)>.7?'#a8e0dc':'#74c0c4','#4c98a4',(y-11)/16):y<f+2?'#a07860':v<62?r>.94?'#8c6c64':r<.05?'#40303c':'#644c50':v<86?r>.95?$Z:'#8c4c40':v%15<1?'#a86454':'#6c3c40')}
for(let i=0;i<w/17;i++){let x=9+i*17+rd(hs(i,51)*5),y=31+rd(hs(i,52)*5),q=12+rd(hs(i,53)*4);if(abs(x-131)<9||abs(x-283)<9)continue;N(3,k=>L(x+(k-1)*2,y+2,x+(k-1)*4,12,k%2?'#c08490':$S));EB(x-q/2,y,q,q*1.25,$e);EB(x-q/2+1,y+1,q*.6,q*.9,'#c08490');N(3,k=>R(x-q/2+1,y+4+k*4,q-2,1,M2));
if(i%2){EB(x+q/2-2,y+5,6,7,$r);L(x+q/2+1,y+5,x+q/2+3,y-2,$S)}N(6,k=>tl('#e8dcb8',1,x-q/2+k*q/5,y+q*.95,x-q/2+k*q/5+(k-3)*1.5,y+q*1.3+4,x-q/2+k*q/5+(k-3)*2+hs(k,i)*3,y+q*1.4+9+hs(i,k)*7))}
// uno cortado al medio, violeta por dentro; un cangrejo y piedras de lava
EB(166,80,20,15,$e);EB(168,81,16,12,$Q);N(12,i=>P(171+hs(i,2)*10,84+hs(i,3)*7,'#a874a8'));N(9,i=>{let x=20+i*47,y=92+hs(i,61)*18;EB(x,y,16,11,$k);EB(x+2,y+1,10,4,$c);P(x+4,y+3,$d);P(x+8,y+5,$d)});
// compuertas en corte: columna de piedra en cada escalón
for(const X of [131,283]){for(let j=0;j<6;j++){EB(X-9+j%2*3,4+j*8,15,9,j%2?$x:$c);EB(X-8+j%2*3,4+j*8,9,3,$j)}}
// borde: piedras planas con pasto entre medio
for(let x=0;x<w;x++){let k=fl((x+3*sin(x*.3))/13),b=hs(k,71);P(x,0,$9);R(x,1,1,2,b>.4?$u:$u);if((x+rd(3*sin(x*.3)))%13<1){R(x,1,1,9,$n)}else{R(x,3,1,7,b>.6?$x:b>.3?$c:'#9c8c98');P(x,3,$j)}if(hs(x,72)>.55)R(x,9,1,2+hs(x,73)*4,hs(x,74)>.5?V1:V2);if(hs(x,75)>.86)R(x,1,1,3,V1)}
};
const pecito=n=>memo('ptar'+n,()=>draw(11,6,()=>{EB(0,1,8,4,$q);pg($q,7,3,10,n?0:1,10,n?4:5);P(2,2,INK);R(3,1,3,1,$5)}));
e.vivo=(w,t)=>{N(4,i=>N(3,q=>brillo(q,i*2)));N(2,i=>{cosecha(i);garza(i);alae(i);fx(alae(i));cola(i);pecito(i);fx(pecito(i))});N(3,caeAgua);
{let n=[0,2,4,2][fl(t*2)%4],oc=cp(1-abs(HO-.48)/.26,0,1),no=cp((HO-.6)/.2,0,1);[1-max(oc,no),oc,no].forEach((q,i)=>{if(q>.02){al(q);D(brillo(i,n),0,-64)}});al(1)}
D(cosecha(t%2.4<1?1:0),176,-24);D(garza(t%3<.5?1:0),292,-1);let X=(t*7)%72;D((X<36?fx:q=>q)(alae(fl(t*3)%2)),X<36?200+X*.6:243-X*.6,-15);
for(const x of [130,282])D(caeAgua(fl(t*8)%3),x,py(x-8)-14);
const n=fl(t*2)%2;D(cola(n),272,-27);
N(7,i=>{let a=(t*(7+i%3*2)+i*83)%(w-14)+2,d=i%2;D((d?fx:q=>q)(pecito(fl(t*5+i)%2)),d?a:w-12-a,(d?a:w-a)<131?18:(d?a:w-a)<283?26:34)});
N(3,i=>{let k=(t*.3+i/3)%1;EB(352+sin(t+i)*2+k*5,-52-k*22,3+k*4,3+k*3,$p+(k>.6?'30':'60'))})};
// cajones de cosecha: raíces abajo, atados de hojas arriba
e.piezas=[{x:32,pl:[[0,68,28],[4,40,51]],f:()=>S(68,52,()=>{R(1,26,66,26,$d);N(8,i=>{EB(3+i*8,29+i%2*2,10,12,i%3?$a:$r);R(5+i*8,33+i%2*2,6,1,$m);EB(1+i*8,41,10,10,i%2?$a:$e)});for(const y of [28,36,45]){R(0,y,68,4,$l);R(0,y,68,1,$o);R(0,y+3,68,1,$h)}for(const x of [0,32,64]){R(x,26,4,26,$v);R(x,26,1,26,$o)}
R(0,24,68,3,$v);R(0,24,68,1,CREAM);R(6,6,34,18,'#2f80c8');R(6,6,34,3,'#68b0ec');R(35,6,5,18,'#1c5494');N(4,i=>{hoja(12+i*7,9,8,i%2?$A:'#8cdc68')});R(6,19,34,5,'#2468a8');R(4,1,38,4,CREAM);R(4,4,38,1,$G)})}];
e.obst=[
{b:'st',x:316,hb:[12,14],f:()=>S(16,[18,3],()=>{pg($f,2,7,14,7,12,18,4,18);pg($J,2,7,6,7,7,18,4,18);R(1,6,14,3,CREAM);R(4,12,8,1,$T);pg('#38b048',7,4,3,-1,-1,0,2,6);pg('#58d060',9,4,10,-3,16,-1,13,5);R(7,-1,2,5,$O);EB(2,2,6,6,$U);EB(8,2,6,6,$U);EB(4,1,8,6,'#d89080');R(5,3,6,1,$U)})}, // balde con raíces
{b:'fl',x:230,n:2,v:48,y:[7,9],amp:1,fps:12,f:i=>S(24,13,()=>{ // pinao, la libélula grande
if(i){pg($4,8,6,4,0,9,-0,12,6);pg($4,11,6,13,0,18,1,14,6)}else{pg($4,8,8,4,13,9,13,12,8);pg($4,11,8,13,13,18,12,14,8)}R(5,5,8,4,$f);R(5,5,8,1,$J);for(let k=0;k<5;k++)R(13+k*2,6,2,2,k%2?$T:$f);R(22,5,2,3,$f);EB(0,4,6,6,$V);EB(1,5,3,3,$T);P(1,5,ZZ)})},
{b:'wk',x:180,n:2,v:22,fps:6,hb:[14,13],f:i=>S(20,16,()=>{ // koloa, el pato de la isla
pg(M2,15,6,20,3,18,10);EB(5,5,13,8,MA);EB(7,5,9,4,$i);pg('#2f80c8',9,8,15,8,13,11);R(9,11,5,1,ZZ);EB(2,0,8,8,M2);R(3,1,5,1,$a);pg($V,3,3,-2,5,3,6);P(4,3,INK);P(5,3,ZZ);N(4,k=>EB(3+k*2,7+k%2,3,3,k%2?$b:'#ff80a0'));R(i?7:9,12,2,3,$y);R(i?12:10,12,2,3,$y);R(i?5:8,15,4,1,$y);R(i?11:9,15,4,1,$y)})}];
e.osc=.54;let FA=[[10,18],[124,18],[172,16],[296,18]];e.lu=[[375,-17,13,11]];e.halo=[[381,-12,22,$b]];
viste('taro',e,prende(e,FA))
}

/* ---------- bambu: cañas altísimas que se hamacan, el eucalipto arco iris y el michi que afina su ukulele ---------- */
{
const e={w:400,perfil:[[108,20,32,4],[258,-20,32,4]]},py=x=>-rd(perfilE(e,x));
const av=(c,k)=>mix(c,VE,k);
// hojas finitas en abanico, colgando de un nudo
const hojas=(x,y,n,c,c2,k=0,l=8)=>N(n,i=>{let a=.2+hs(i,k)*2.7,m=l*(.6+hs(i,k+1)*.6),X=x+cos(a)*m,Y=y+sin(a)*m*.7;pg(i%2?c:c2,x,y,x+(X-x)*.5+1,y+(Y-y)*.3-1,X,Y,x+(X-x)*.4,y+(Y-y)*.6+1)});
// caña: x del pie, alto, ancho, colores, d: cuánto se dobla arriba
const cana=(x,y,h,w,c,k,d=0)=>{let [a,b,s]=c,n=13+rd(hs(k,1)*5);for(let j=0;j<h;j++){let u=j/h,X=rd(x+d*u*u+2*sin(j*.018+k)*u),q=(j+k*5)%n;R(X,y-j,w,1,q<1?s:q<2?lt(a,.35):b);if(q>1){R(X,y-j,max(1,w*.35),1,a);if(w>3)R(X+w-1,y-j,1,1,s)}}};
// matas que se mueven: tres grupos, cinco poses
const GR=[[66,[-7,8],126],[134,[-9,9],128],[262,[-21,0,17],130],[362,[0],120]];
const mece=(q,n)=>memo('mece'+q+'_'+n,()=>draw(150,196,()=>{let [,m,h]=GR[q],d=n*2.6;g.translate(75,186);
m.forEach((x,i)=>{let w=5+i%2,H_=h-hs(i,q+4)*18,D_=d+(i-m.length/2+.5)*8;cana(x,4,H_,w,[[C0,C1,C3],[C1,C2,C4],[$o,$W,$z]][(i+q)%3],i+q*4,D_);
N(5,j=>{let u=.5+j*.115,X=x+D_*u*u,Y=4-H_*u;hojas(X+(j%2?w:0),Y,7,[C2,C3][j%2],[C1,C2][j%2],i*7+j,9+j)});hojas(x+D_,4-H_,12,C2,C1,i,14)})}));
const PO=[0,1,2,1,0,-1,-2,-1];
// ukulele y su afinador
const uke=n=>memo('uke'+n,()=>draw(40,34,()=>{michi(16,28,{c:GAT[1],top:'#e8607c',flor:'#ffb0c0',br:[[5,14],[13,n?11:12]]});g.translate(0,4);EB(10,18,11,10,$h);EB(17,17,8,8,$h);EB(11,19,6,4,$a);EB(16,20,4,4,M3);L(22,20,32,13+n,M2,2);R(32,10+n,4,4,$n);P(31,10+n,ZZ);P(36,12+n,ZZ);L(14,23,31,14+n,$s);R(12,24,3,2,$j);R(28,12+n,3,3,$j)}));
const nota=n=>memo('nota'+n,()=>draw(8,9,()=>{let c=n?AM:ZZ;EB(0,5,4,4,c);R(3,0,1,7,c);R(3,0,4,2,c);if(n){EB(4,4,4,4,c);R(7,0,1,6,c)}}));
const camp=n=>memo('camp'+n,()=>draw(14,20,()=>{let x=7+n;L(7,0,x,5,M3);R(x-1,4,2,2,$X);EB(x-4,5,8,8,$l);R(x-4,9,8,5,$l);R(x-4,9,2,5,$b);R(x-5,13,10,2,$X);R(x-n,15,1,3,M3);R(x-n-1,17,3,3,$q)}));
const pajaro=n=>memo('paj'+n,()=>draw(18,12,()=>{EB(5,4,9,6,$d);EB(6,7,7,4,$v);EB(2,1,7,6,$d);L(0,4,2,4,AM);P(4,3,ZZ);pg($d,13,5,18,n?1:3,17,n?3:5,13,8);R(14,n?4:5,3,1,ZZ);R(8,10,1,2,M2)})); // shama
const rayo=n=>memo('rayo'+n,()=>draw(400,138,()=>{N(3,i=>{let x=90+i*112+n*26;pg('#fff8b81a',x+6,0,x+24,0,x-34,138,x-72,138);pg('#fff8b818',x+11,0,x+18,0,x-46,138,x-60,138)})}));
const espia=n=>memo('esp'+n,()=>draw(12,17,()=>{if(n){EB(0,0,9,9,SK[1]);R(0,0,9,3,$d);P(5,5,INK);P(7,5,INK);R(0,9,6,8,TQ)}else R(3,3,3,1,$d)}));
e.fondo=w=>{
rec(-7,-168,w+14,220);
// aire verde del bosque, con la copa despareja arriba
for(let x=0;x<w;x++){let T=-146-6*sin(x*.03+1)-5*sin(x*.09)-hs(x>>2,1)*5+max(0,34-min(x,w-x))*1.1;for(let y=rd(T);y<40;y++){if(y<-6&&min(x,w-x)<9+6*sin(y*.07+(x>200?2:0))+hs(y>>1,3)*4)continue;let u=cp((y-T)/150,0,1);P(x,y,mix(mix('#94c468','#d8ec9c',min(1,u*1.7)),'#f4f8c4',max(0,u-.55)*1.3))}}
N(46,i=>{let x=i*8.8+hs(i,1)*6;cana(x,30,172+hs(i,2)*14,2,[av(C1,.6),av(C2,.62),av(C3,.55)],i,(hs(i,3)-.5)*16)});
N(60,i=>hojas(hs(i,4)*w,-156+hs(i,5)*46,6,av(C2,.5),av(C1,.45),i,9));
N(28,i=>{let x=i*14.6+hs(i,6)*9;cana(x,30,170+hs(i,7)*16,3,[av(C0,.36),av(C1,.34),av(C3,.32)],i+50,(hs(i,8)-.5)*20)});
N(58,i=>hojas(hs(i,9)*w,-156+hs(i,10)*50,8,av(C3,.3),av(C2,.24),i+90,12));
for(let x=0;x<w;x++){let y=py(x)-13-5*sin(x*.07)-4*sin(x*.19);R(x,y,1,60,hs(x,12)>.5?av(C3,.32):av(C2,.3));if(x%2)P(x,y-1,av(C1,.2))}
N(16,i=>{let x=i*25+hs(i,13)*14;let H_=140+hs(i,14)*14,d=(hs(i,15)-.5)*18;cana(x,py(x)+2,H_,5,[av(C0,.14),av(C1,.12),av(C3,.1)],i+80,d);hojas(x+d+2,py(x)+4-H_,14,av(C3,.1),av(C2,.06),i,13);N(4,j=>hojas(x+(j%2?6:-1),py(x)-62-j*21,6,av(C3,.12),av(C2,.08),i*5+j,10))});
N(60,i=>hojas(hs(i,16)*w,-154+hs(i,17)*32,9,C3,C2,i+200,13));
encima(()=>N(4,i=>R(0,py(200)-46+i*15,w,120,'#f0f8c018')));
// eucalipto arco iris: la corteza se pela en tiras de todos los colores
{let X=338,Y=2,c=[$B,'#4c9c6c',$l,'#b8505c','#7c5c9c','#4c88a8','#d8c868','#a0c868'];tl('#8cb488',7,X-4,-118,X-22,-140,X-30,-156);tl('#c89080',7,X+4,-118,X+18,-138,X+30,-152);for(let y=-150;y<Y;y++){let b=max(0,y+22),w0=17-max(0,-112-y)*.3+b*b*.022+1.5*sin(y*.05),X0=X+3*sin(y*.02);for(let x=rd(X0-w0);x<X0+w0;x++){let u=(x-X0)/w0,k=fl((u+1)*4.6+.5*sin(y*.035+x*.1)),s=(y+400+hs(k,3)*90)/(26+hs(k,4)*22),q=hs(k,fl(s)),v=s-fl(s);let z=v<.05+hs(x,5)*.1?'#d8c0a0':c[fl(q*8)];z=u>.55?sh(z,.3):u<-.6?lt(z,.22):z;if(hs(x,y>>3)>.9)z=lt(z,.2);P(x,y,av(z,.1))}}
for(const [a,b] of [[-30,1],[-22,-1],[24,0],[31,2]])tl(av(['#4c9c6c',$l,'#7c5c9c',$B][abs(a)%4],.1),4,X+a*.5,Y-9,X+a,Y+b)}
N(26,i=>hojas(294+hs(i,51)*88,-160+hs(i,52)*30,8,av(V3,.12),av(V1,.1),i+300,10));
g.restore();
// la campanita, en su poste con techito de hojas
R(84,-46,4,47,$e);R(84,-46,1,47,$a);R(80,-44,28,3,$e);R(80,-44,28,1,$a);L(87,-32,97,-42,$e,2);pg($z,76,-46,94,-53,112,-46);pg($L,76,-46,94,-53,94,-46);N(5,i=>EB(78+i*3,-3+i%2,5,4,i%2?$x:$c));
// baranda de cañas atadas
for(let x=6;x<w;x+=24){if(x>300&&x<374||x>70&&x<108)continue;let y=py(x+1);R(x,y-15,3,15,$W);R(x,y-15,1,15,$b);R(x,y-8,3,1,$z);R(x-1,y-13,5,2,M2);if(x+24<w&&!(x+24>300&&x+24<374)&&!(x+24>70&&x+24<108))L(x+2,y-12,x+24,py(x+25)-12,$W,2)}
// paseo: una pareja de la mano, un nene que cuenta contra el eucalipto
gente(296,py(296),{top:$K,fl:1,bot:$8,sk:SK[2],hat:$b,d:1,br:[[-5,13],[8,14]]});gente(311,py(311),{top:$H,fl:1,bot:$c,largo:1,sk:SK[0],d:-1,br:[[-7,14],[5,13]]});
gente(361,1,{ch:1,top:$q,bot:$8,sk:SK[2],d:-1,br:[[-4,5],[-7,5]]});
// banco de troncos para el músico, y brotes de bambú
R(20,-5,34,5,M2);R(20,-5,34,2,$a);EB(17,-7,6,7,$i);EB(18,-6,4,5,M2);
for(const [x,h] of [[66,14],[74,9],[132,16],[354,12]]){let y=py(x);pg(MA,x-4,y+1,x,y-h,x+4,y+1);pg($i,x-3,y+1,x-.5,y-h+1,x,y+1);N(h/4,j=>L(x-3+j*.6,y-j*4,x+3-j*.6,y-2-j*4,$C))}
for(const [x,r] of [[7,12],[124,12],[230,12],[322,12],[391,12]])mata(x,py(x)+1,r,x);
velo(-20,-60,w+40,80,VE,'10');faro(e,FA)};
e.piso=(w,h)=>{
// tierra oscura del monte
for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v=y+3*sin(x*.05+2)+2*sin(x*.11),r=hs(x>>1,y>>1);P(x,y,v<24?r>.93?'#a08058':'#5c4c40':v%21<1?'#8c7458':r>.96?'#94805c':r<.04?'#30303c':[$I,'#4c403e','#443a40','#3c343e'][cp(fl((v-24)/21),0,3)])}
// rizomas: la red de cañas enterradas que une a todo el bosque
const riz=(x0,x1,y0,k)=>{for(let x=x0;x<x1;x++){let y=rd(y0+4*sin(x*.045+k)+2*sin(x*.12)),q=(x+k*7)%11;R(x,y,1,6,q<1?$C:'#d0b468');P(x,y,'#f4e4a0');P(x,y+5,'#94804c');if(q===5&&hs(x,k)>.3){tl('#c8b080',1,x,y+5,x+hs(x,2)*6-3,y+12,x+hs(x,3)*12-6,y+17+hs(x,4)*10)}if(q===3&&hs(x,k+5)>.62){pg('#c8a058',x-4,y+1,x,y-10,x+4,y+1);pg('#ecd08c',x-2,y+1,x-.5,y-8,x+1,y+1);R(x-3,y-3,6,1,'#8c6c40')}}};
riz(0,w,24,1);riz(30,w-40,54,3);riz(0,w,82,6);
for(const x of [22,68,136,182,238,292,384])for(let y=8;y<30;y++)R(x+rd(sin(y*.2)),y,4,1,y%9<1?$C:$a);
// cuevita: ratoncito que duerme con una hoja de frazada
EB(196,34,44,29,'#8c7458');EB(198,36,40,25,$d);EB(204,48,28,11,$I);EB(213,49,13,9,$j);EB(208,50,9,8,$j);EB(208,46,5,5,$u);EB(209,47,3,3,$m);R(209,54,2,1,INK);P(207,55,$H);hoja_(219,47);for(const [r,a] of [[14,'14'],[9,'20']])EB(228-r,42-r*.8,r*2,r*1.6,$b+a);EB(226,40,4,4,$b);
// piedras de lava con agua que gotea
N(15,i=>{let x=hs(i,31)*w,y=66+hs(i,32)*(h-76);if(x>186&&x<246&&y<70)return;EB(x,y,15,10,$k);EB(x+2,y+1,9,4,$c)});
// paso de tablas sobre durmientes
for(let x=0;x<w;x++){let i=fl(x/9),k=x%9;R(x,0,1,1,k===8?$a:$s);R(x,1,1,2,k===8?M2:i%3?$i:$5);R(x,3,1,6,k===8?M3:k<1?$a:i%4===1?$e:MA);R(x,9,1,3,$d);if(k===3)P(x,5,M3)}
for(let x=16;x<w;x+=42){R(x,9,7,9,$e);R(x,9,2,9,MA)}
let p=0;for(let x=0;x<w;x++){let q=rd(perfilE(e,x+.5));if(q!==p){R(x-1,1,2,11,$5);R(x+1,2,1,10,M3);p=q}}};
const hoja_=(x,y)=>{pg($B,x-5,y+10,x,y,x+9,y+2,x+8,y+11);L(x-3,y+9,x+7,y+4,C3)};
e.vivo=(w,t)=>{N(4,q=>N(5,n=>mece(q,n-2)));N(2,i=>{uke(i);nota(i);pajaro(i);rayo(i);espia(i)});for(const n of [-2,-1,0,1,2])camp(n);
const r=(sin(t*.7)+1)/2;let sol=cp((.7-HO)/.2,.04,1);al((.35+r*.65)*sol);D(rayo(0),0,-136);al((1-r*.65)*sol);D(rayo(1),0,-136);al(1);
D(espia(t%3.4<1.7?1:0),t%3.4<1.7?374:370,-16);GR.forEach(([x],q)=>D(mece(q,PO[fl(t*2.2+q*2.6)%8]),x-75,-186+py(x)));
const v=t*3,c=PO[fl(v)%8];D(camp(c),93,-41);if(abs(c)>1)N(3,i=>{R(90-i*3,-30-i*2,1,3+i*4,'#fff8c0a0');R(109+i*3,-30-i*2,1,3+i*4,'#fff8c0a0')});
const n=fl(t*2.5)%2;D(uke(n),18,-34);N(2,i=>{let u=(t*.45+i*.5)%1;D(nota(i),54+u*12+3*sin(u*9),-24-u*26)});
D(pajaro(t%2<.3?1:0),262,py(270)-23);
N(7,i=>{let u=(t*.09+i*.143)%1,x=20+i*56+14*sin(u*11+i),y=-138+u*138;R(x,y+(py(x)*u),3,1,i%2?C0:$L);P(x+(fl(t*4+i)%2?3:-1),y+(py(x)*u)-1,C1)})};
// camastro de cañas y canasto trenzado
e.piezas=[{x:160,pl:[[0,70,27],[26,64,50]],f:()=>S(70,51,()=>{R(4,31,5,20,$v);R(4,31,2,20,$o);R(61,31,5,20,$v);R(61,31,2,20,$o);R(4,40,62,4,'#c8a840');R(4,40,62,1,$b);for(let x=14;x<60;x+=9){R(x,40,1,4,$C)}for(const x of [4,61])R(x,38,5,3,$f);R(4,46,62,2,$X);
N(10,i=>{EB(i*7,26,7,7,'#c8a840');EB(1+i*7,27,5,5,$b);EB(2+i*7,28,3,3,$C)});R(0,24,70,3,$o);R(0,24,70,1,CREAM);for(const x of [10,56])R(x,24,3,9,$f);
R(28,5,34,19,$l);for(let y=5;y<24;y+=3)for(let x=28;x<62;x+=4)R(x+(y%2)*2,y,2,3,(x+y)%3?'#ffb468':$h);R(58,5,4,19,$h);R(26,1,38,4,CREAM);R(26,4,38,1,$G);EB(40,9,9,10,'#ff80a0');EB(43,12,3,4,AM)})}];
e.obst=[
{b:'st',x:252,hb:[18,11],f:()=>S(21,13,()=>{for(const [y,x,c] of [[0,3,$w],[4,1,'#ffc828'],[8,0,$w]]){R(x,y,20-x,5,c);R(x,y,20-x,1,'#f4f8c4');R(x,y+4,20-x,1,'#d08018');EB(x-1,y,5,5,$b);EB(x,y+1,3,3,$h)}R(7,0,3,13,$f);R(14,0,3,13,$f);R(7,0,1,13,$m);R(14,0,1,13,$m)})}, // cañas cortadas y atadas
{b:'rl',x:206,n:8,v:32,fps:10,f:i=>memo('lili',()=>giro(7,(u,v,rr)=>rr>38?'#6a2f9a':rr>27?(u<-2&&v<0?'#e8c8ff':'#a858d8'):rr>20?$9:(u*u+v*v<3||(u===3&&v===0)||(u===-1&&v===3)||(u===-2&&v===-3)||(u===2&&v===-3))?$d:v>0?$V:$w))[i]}, // maracuyá partida
{b:'hg',x:140,f:()=>S(18,92,()=>{ // móvil de cañitas
L(9,0,9,56,M2);pg($A,9,3,0,12,1,22,8,12);pg(C3,9,6,18,15,17,28,10,17);pg($A,9,20,2,28,3,38,9,28);R(8,50,2,6,M2);pg($f,9,54,18,62,0,62);R(0,61,18,3,'#c03848');[[1,20],[5,25],[10,28],[14,22]].forEach(([x,l],i)=>{R(x+1,64,1,3,CREAM);R(x,66,3,l-3,i%2?$w:$o);R(x+2,66,1,l-3,'#e08038');R(x,72,3,1,TQ)});R(8,64,1,26,CREAM);EB(6,86,6,6,'#30c0c8')})}];
e.halo=[[98,-30,20,$b]];
const FA=[[30,20],[126,18],[246,18],[326,18],[386,20]];e.osc=.64;viste('bambu',e,prende(e,FA))
}
}
/* Hawái, c: el bufadero de la costa de lava (bufadero), la feria de granjas (feria) y la clase de hula en el jardín (hula) */
{
const M={},memo=(k,f)=>M['hawc_'+k]||(M['hawc_'+k]=f()),D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const N=(n,f)=>{for(let i=0;i<n;i++)f(i)},F=(l,f)=>l.forEach((q,i)=>f(q,i));
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k);
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)};
const CR='#fff4dc',MA='#a87450',MO='#4a3c60',LV='#3c3650',L1='#5c5470',L2='#8c809c',L0='#2c2838',VE='#4f9a5c',V1='#7cbc6c',V0='#2f7052',RO='#d8584c',AM='#f4c048',TQ='#48b4b4',FU='#e0588c',BL='#ffffff',PL='#fff0d0',PR='#ffb0a0',TI='#b0583a',ES='#ecfaf8';
const PE=['#e8954a','#6a6480','#f4e6d0','#a89c98','#c88a58'],SK=['#e2a877','#c98a5c','#a8704a','#8f5a3c'];
const so=(c,k=.22)=>mix(c,'#4a3c78',k),ai=(c,k=.18)=>mix(c,'#cfe6dc',k);
const LS={},luz=(id,e,t)=>{if(HAW.luz)HAW.luz(id,e,t,LS[id])};
const velo=(x,y,w,h,c='#f0f4e8')=>N(4,i=>R(x-i*3,y-h+i*6,w+i*6,h-i*6,c+'1c')); // aire entre el decorado y lo que se juega
const tabla=(x,y,w,c='#e8c890')=>{R(x,y,w,4,c);R(x,y,w,1,CREAM);R(x,y+3,w,1,dk(c,.3))};
const pose=(k,w,h,f)=>memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h-2);f()})),pon=(cv,x,y)=>D(cv,rd(x)-(cv.width>>1),rd(y)-cv.height+2);
const cart=(s,x,y,c,f=CR,k=1)=>{const w=tw(s,k)+8,a=rd(x-w/2);R(a-1,y-1,w+2,5*k+8,so(c,.5));R(a,y,w,5*k+6,c);R(a,y,w,1,lt(c,.35));txt(s,x,y+3,f,k,.5)};

/* ---------- vecinos (sin contorno: son decorado) ---------- */
// persona de 21 px (ch: nene de 15). d mirada, k piel, t ropa, b pantalón, f pollera, h pelo, br manos, go gorro, pj sombrero de paja, dl delantal, la pelo largo, fl flor
const ge=(x,y,o={})=>{const d=o.d||1,n=o.ch?6:0,al=21-n,s=o.k||SK[1],T=y-al,t=o.t||TQ,b=o.b||'#5a6a90',h=o.h||'#3c2c34',A=(a,q,w,z,c)=>R(d>0?x+a:x-a-w+1,T+q,w,z,c),py=al-(n?5:7),hh=n?7:8;
A(-2,py,2,al-py,o.lg?so(b):so(s,.15));A(1,py,2,al-py,o.lg?b:s);A(-2,al-1,3,1,'#7a5048');A(1,al-1,3,1,'#7a5048');
if(o.f)pg(o.f,x-3,T+py-2,x+4,T+py-2,x+5,T+al-3,x-4,T+al-3);else A(-3,py-2,7,o.lg?2:4,b);
if(o.la)A(-4,2,3,10,h);A(-3,hh-1,7,py-hh,t);A(-3,hh-1,1,py-hh,so(t,.3));if(o.fl)F([[0,1],[3,2],[-1,4],[2,5]],([a,q])=>A(a,hh-1+q,1,1,lt(t,.6)));if(o.dl){A(-1,hh+1,5,py-hh+2,o.dl);A(-1,hh+4,5,1,so(o.dl,.15))}
EB(x-3,T,7,hh+(n?0:-1),s);A(-3,0,7,2,h);A(-4,1,3,4,h);P(x+d,T+4,INK);P(x+d*3,T+4,INK);A(1,6,2,1,'#b0504c');if(o.ro)EB(x-d*2-2,T-4,6,5,h);
if(o.go){A(-4,-1,8,3,o.go);A(3,1,4,1,so(o.go,.3))}if(o.pj){EB(x-3,T-3,7,6,'#f0d898');R(x-6,T+1,13,1,'#e0bc70');A(-3,0,7,1,o.pj)}if(o.cap){pg(o.cap,x-4,T+3,x,T-3,x+5,T+3,x+5,T+8,x-4,T+8);EB(x-2+(d>0?1:0),T+2,5,5,s);P(x+d,T+4,INK);P(x+d*3,T+4,INK)}if(o.lei)F([-2,0,2,3],(a,i)=>A(a,hh-1+i%2,2,2,i%2?PL:o.lei));
(o.br||[[-5,al*.62],[5,al*.62]]).forEach((m,i)=>{L(x+(i?3:-3),T+hh,x+m[0],T+m[1],so(t,i?.05:.25),2);R(x+m[0],T+m[1],2,2,s)})};
// michi parado o sentado, 16 a 20 px y orejas a la vista
const mi=(x,y,o={})=>{const d=o.d||1,c=o.c||PE[0],cl=lt(c,.45),co=so(c,.38),h=o.s?16:20,T=y-h,t=o.t;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
if(o.s){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else F([-4,2],a=>{R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)});
R(x-4,T+9,9,h-13,t||c);R(x-4,T+9,1,h-13,so(t||c,.35));if(t)F([[-2,11],[1,10],[3,12],[-1,13]],([a,q])=>P(x+a,T+q,lt(t,.6)));else EB(x-1,T+10,5,6,cl);
pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);
if(o.z){R(e-4,T+5,3,1,INK);R(e+2,T+5,3,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}if(o.gf){R(e-5,T+3,4,3,INK);R(e+2,T+3,4,3,INK);R(e-1,T+4,3,1,INK)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co);
if(o.pj){EB(x-4,T-3,9,6,'#f0d898');R(x-8,T+1,17,2,'#e0bc70');R(x-4,T,9,1,o.pj);pg(c,x-7,T+2,x-7,T-3,x-3,T+1);pg(c,x+4,T+1,x+7,T-3,x+7,T+2)}if(o.fl)flo(x-6,T-1,o.fl);if(o.lei)F([-4,-2,0,2,4],(a,i)=>R(x+a,T+9+(i%4?1:0),2,2,i%2?PL:o.lei));
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?t||c:so(t||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const siesta=(x,y,c)=>{const s=so(c,.3);EB(x-8,y-7,16,8,c);EB(x-2,y-6,9,6,lt(c,.15));tl(s,2,x+7,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-4,y-4,2,1,INK);P(x-6,y-3,'#d06a6a')};
const flo=(x,y,c=PL,m='#f8c048')=>{R(x+1,y,2,4,c);R(x,y+1,4,2,c);R(x+1,y+1,2,2,m)}; // plumería de 4 px

/* ---------- roca de lava: facetas, filo claro arriba y sogas de pahoehoe ---------- */
const faz=(x,y,a,b,c)=>{const q=hs(fl((x+y*.5+3*sin(y*.3))/9),fl((y+2.5*sin(x*.21))/5));return q>.78?c:q<.3?a:b};
const roca=(x0,x1,top,bot,p=[L0,LV,L1,L2],k=0)=>{for(let x=x0;x<x1;x++){const T=rd(top(x)),b=rd(typeof bot==='number'?bot:bot(x));for(let y=T;y<b;y++)P(x,y,ai(y<T+1?p[3]:y<T+3?p[2]:faz(x,y,p[0],p[1],p[2]),k))}};
const mata=(x,y,w,c=VE,n=0)=>N(ce(w/4),i=>{const X=x+i*4,h=4+hs(i,x)*5;EB(X-2,y-h,8,h+2,i%2?c:lt(c,.18));if(n&&i%3===1)flo(X,y-h+1,n)});

const X=HAW.esc;
/* == BUFADERO: el mar entra por los túneles de lava y sale en chorro. El arco iris va de un chorro al otro == */
const B1=80,B2=234,BC=B1+22,BD=B2+22,BM=179;
const hueco=(x,y)=>{for(const v of [BC,BD])if(y>0&&y<34&&abs(x-v)<11+max(0,9-y)*1.3+1.6*sin(y*.55+v))return 1;
  if(x>BC-14&&x<BD+14&&abs(y-32-2*sin(x*.07))<9+1.6*sin(x*.17))return 1;if(y>30&&abs(x-BM-3*sin(y*.12))<15+2*sin(y*.4))return 1;
  return y>58+5*sin(x*.045)+2*sin(x*.19)&&x>12+3*sin(y*.17)&&x<407+3*sin(y*.13)?2:0};
const POZ=[[36,24],[BM,27],[330,30]]; // charcos de marea: centro y medio ancho
const erizo=(x,y,c)=>{N(9,i=>{const a=PI+i*PI/8;L(x,y,x+cos(a)*5,y+sin(a)*5,c)});EB(x-2,y-3,5,4,so(c,.3))};
const humu=(x,y,d=1)=>{const A=(a,b,w,h,c)=>R(d>0?x+a:x-a-w,y+b,w,h,c);A(1,1,9,5,'#e8d0a0');A(2,0,6,7,'#e8d0a0');A(4,1,3,6,'#3a3450');A(7,3,3,3,'#3a3450');A(-2,1,3,5,AM);A(9,2,2,2,'#4aa0d0');A(8,1,1,1,INK);A(5,-1,4,1,'#e07050')}; // humuhumu, el pez del estado
// el chorro: un haz de hilos que suben, corona de gotas que se abre y bruma alrededor
const chorro=f=>memo('cho'+f,()=>draw(76,104,()=>{g.translate(38,100);
  F([[22,70,'18'],[17,58,'20']],([r,q,a])=>EB(-r,-q-14,r*2,q+14,'#d8f4f4'+a));
  for(let x=-17;x<=17;x++){const u=abs(x)/17,to=-70+u*u*30+7*hs(x,f),s=fl(hs(x,3)*30);for(let y=rd(to);y<2;y++){if(abs(x)>9.5+(-y)*.09+1.4*sin(y*.3+f*PI/3))continue;const q=(y+f*5+s+300)%30;P(x,y,u>.68?(q<12?'#c8f0f4d8':'#7cccd8a8'):q<11?BL:q<17?'#dcf4f6':q<24?'#a4dfe8':'#c0ecf0')}}
  N(26,i=>{const u=(hs(i,7)+f/6)%1,s=i%2?1:-1,v=hs(i,2),X=s*(3+u*(9+v*15)),Y=-62-(16+v*8)*sin(u*PI*.62)*1.3+u*u*(46+hs(i,4)*30),z=u<.45?4:u<.75?3:2;EB(X-z/2,Y,z,z+1,i%4?BL:'#b4e6ec')});
  N(7,i=>{const h=3+3*((i*2+f)%3);EB(-23+i*6.4,-h,9,h+3,i%2?BL:'#cceef0')});R(-22,0,44,2,BL)}));
const espuma=f=>memo('esp'+f,()=>draw(28,18,()=>{EB(5,4,18,11,'#c4eef0');EB(7,3,14,8,ES);N(7,i=>{const a=i*.9+f*.7;EB(11+cos(a)*(8+f),6+sin(a)*5,5,5,i%2?ES:'#a8e4e8')});R(9,11,11,1,'#80ccd8')}));
const RT=['#b89470','#d0ac80','#a07c68','#c49c78','#8c6c64','#d8b890'];
LS.bufadero=[[153,-15,'#ffe090']];
const eB={w:420,halo:[[154,-14,30,'#ffd880']],sopla:[[B1,44,60],[B2,44,60]],
fondo(w){
  // mar abierto, con el islote del conejo a lo lejos
  const pr=['#2f7cb4','#3488ba','#3c9cc0','#46b0c2','#58c0c4'];N(48,i=>R(0,-48+i,w,1,pr[min(4,fl(i/9))]));R(0,-48,w,1,'#a8e0e0');
  for(let x=138;x<236;x++){const u=(x-138)/98,h=u<.62?15*sin(u/.62*PI*.5)**.8:15-12*((u-.62)/.38)**.7;R(x,-47-h,1,h,mix('#a89878','#a0d0d4',.5));if(hs(fl(x/3))>.5)R(x,-46-h*.7,1,h*.5,mix('#8c7c74','#a0d0d4',.5));P(x,-47-h,mix('#90ac78','#a0d0d4',.4))}R(134,-47,108,1,ES);
  N(150,i=>{const y=-46+hs(i,1)*40;R(hs(i,2)*w-6,y,4+(y+48)/5+hs(i,3)*6,1,i%3?'#8cd8dc':i%2?'#2a70a8':ES)});
  // mirador de toba, en capas inclinadas, y los que vienen a mojarse
  for(let x=0;x<72;x++){const T=x<50?-62-2*sin(x*.2):-62+(x-50)**1.35*.95;for(let y=rd(T);y<0;y++){const q=(y+x*.22+2*sin(x*.13)+200);P(x,y,ai(y<T+2?'#90b070':hs(fl(x/3),fl(q/2))>.93?'#7c6060':q%4<1?lt(RT[fl(q/4)%6],.18):RT[fl(q/4)%6],.12))}}
  mata(0,-60,14,VE,PL);mata(34,-60,12,V1);N(7,i=>{R(1+i*8,-74,2,12,'#b8a898')});R(0,-74,51,2,CR);R(0,-68,51,1,CR);
  // arco de basalto que talló el mar
  const ar=x=>-104-5*sin((x-296)*.028)-2*sin(x*.31),bo=x=>{const u=(x-324)/25;return abs(u)<1?-60*sqrt(1-abs(u)**2.6)-1.5*sin(x*.7):0};
  roca(290,420,x=>x<300?ar(x)+(300-x)*3:ar(x),x=>bo(x)||0,['#4a4664','#5a5474','#746c8c','#b0a4b8'],.12);
  F([-86,-68,-46,-24],(y,j)=>{for(let x=294;x<420;x++)if(y<bo(x)-3&&hs(fl(x/6),j)>.3)P(x,y+2*sin(x*.09+j),'#9088a480')});for(let x=296;x<420;x+=5){const h=12+hs(x,5)*18;if(-84+h<bo(x)-2){R(x,-84,1,h,'#332f4c90');R(x+1,-84,1,h-3,'#8c84a450')}}N(26,i=>{const y=-54+i*2;R(300-i*.1,y,2,2,'#c8b8c480')});
  mata(296,ar(320)+3,124,VE);mata(340,ar(350),40,V0,PL);siesta(384,-109,PE[2]);F([[312,1],[326,-1]],([x,d])=>{EB(x-4,-113,9,5,BL);EB(x+d*3-2,-116,5,5,BL);R(x+d*5-(d<0?1:0),-114,2,1,RO);P(x+d*3,-115,INK);L(x-d*4,-111,x-d*13,-108,BL);R(x-3,-112,4,1,INK)});N(9,i=>{const x=300+i*13;tl(i%2?V1:VE,1,x,-100,x+2*sin(i),-92,x,-88+hs(i,7)*12)});
  N(5,i=>EB(298+i*10,-6-i%2*2,13,7,ES)); // espuma bajo el arco
  // la plataforma de lava donde se camina, con charquitos que copian el cielo
  roca(0,w,x=>-9-4*sin(x*.045+1)-2*sin(x*.17)-(abs(x-168)<17?8*(1-((x-168)/17)**4):0),0,[L0,LV,L1,'#a498b0']);
  F([[60,-4,18],[136,-5,22],[208,-4,20],[292,-5,22]],([x,y,q])=>{EB(x-1,y-1,q+2,5,L2);EB(x,y,q,3,'#7cd4d8');R(x+4,y+1,q-9,1,ES)});
  N(8,i=>{const v=i<4?BC:BD,s=i%2?1:-1;EB(v+s*(20+i%4*3)-4,-6-i%3*2,9,8,L1);R(v+s*(20+i%4*3)-3,-6-i%3*2,5,1,'#a498b0')});
  F([[60,-12],[222,-13],[296,-13]],([x,y],i)=>{const c='#8a4a5c';F([-1,1],s=>{L(x+s*2,y,x+s*6,y+2,c);L(x+s*2,y-1,x+s*6,y-1,c);L(x+s*2,y-2,x+s*6,y-5,c);P(x+s,y-4,ES)});EB(x-3,y-3,7,5,c);R(x-1,y-2,3,1,'#f0a07c')}); // cangrejos ʻaʻama
  ge(140,-9,{ch:1,k:SK[1],t:AM,b:TQ,d:1,go:FU,br:[[-3,11],[6,11]]});R(145,-13,5,4,RO);R(145,-13,5,1,CR);R(152,-17,4,6,'#ffe090');R(151,-18,6,1,MO);R(151,-11,6,2,MO);R(153,-20,2,2,MO);velo(358,0,54,54,'#dcd0e0')},
piso(w,h){
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=hueco(x,y);let c;
    if(v){const u=min(1,y/120),l=(x*2+y*3+rd(5*sin(y*.4)))%89<4;c=mix('#7cdcd8','#1c5c94',clamp(y/105,0,1));if(l)c=mix(c,BL,.2);if(!hueco(x,y-1))c='#1c6c88'}
    else{c=y>4&&(hueco(x-1,y)||hueco(x+1,y)||hueco(x,y+1)||hueco(x,y-1))?'#a498b4':faz(x,y,L0,LV,y<18?L1:'#4c445e');if(hs(x,y)>.985)c=L1}
    P(x,y,c)}
  // sogas de pahoehoe en la roca
  F([[14,50],[60,58],[318,42],[352,56],[384,30],[300,66],[34,34]],([x,y],i)=>N(4,j=>{for(let a=-9+j*2;a<=9-j*2;a++){const X=x+a,Y=rd(y+j*3-(81-a*a)*.06);if(!hueco(X,Y))P(X,Y,j%2?L1:'#6c6484')}}));
  R(0,0,w,3,'#c8bcd0');R(0,0,w,1,CR);R(0,3,w,1,L2);N(60,i=>R(hs(i,1)*w,1,2+hs(i,2)*5,1,'#eadff0'));N(40,i=>R(hs(i,3)*w,2,3,1,'#948aa8'));
  F([B1,B2],x=>{R(x+2,0,40,3,'#a0e4e8');R(x+2,0,40,1,BL);F([x-1,x+40],q=>{EB(q,-1,6,7,L2);R(q+1,0,3,1,CR)})});
  // charcos de marea en corte
  F(POZ,([x,r],k)=>{for(let a=-r;a<=r;a++){const d=rd(13*sqrt(1-(a/(r+1))**4)+sin(a));for(let j=0;j<d;j++)P(x+a,4+j,mix('#a8ecdc','#4ab8c0',j/13));P(x+a,4+d,'#a498b4')}R(x-r+3,5,r,1,ES);
    erizo(x-r+8,14,'#e05860');erizo(x+r-10,14,'#7a58b0');EB(x-3,12,6,5,'#f0a8b8');N(3,i=>R(x-3+i*2,10,1,3,'#f8d0c8'));if(k!==1)R(x+5,8,5,3,AM),R(x+4,8,1,3,AM),P(x+9,8,INK);else{R(x-14,8,5,3,'#f07850');P(x-10,8,INK)}F([[-6,'#f8c8a0'],[8,'#e8a0a8']],([a,c])=>{R(x+a,15,3,1,c);P(x+a+1,14,c)})});
  // el arrecife, abajo de todo
  N(22,i=>{const x=26+i*17.4,y=109+3*sin(i*2),c=['#e8907c','#d8a868','#b07cb8','#70b088'][i%4];i%3?(EB(x-7,y-12,15,22,so(c,.2)),EB(x-6,y-12,8,6,c)):N(4,j=>L(x,y,x-7+j*5,y-13+j%2*3,c,2))});for(let x=13;x<407;x++)R(x,104+3*sin(x*.07)+sin(x*.4),1,h,x%5?'#5c5480':'#6c6490');N(120,i=>R(20+hs(i,31)*380,112+hs(i,32)*(h-112),4+hs(i,33)*6,2,i%2?'#4a4470':'#746a98'));
  F([[56,82,1],[236,78,-1],[350,84,1],[136,72,-1]],q=>humu(...q));N(9,i=>{const x=74+(i%5)*11+i%2*3,y=80+fl(i/5)*8+i%3*2;EB(x,y,7,5,AM);pg(AM,x+6,y+2,x+9,y,x+9,y+5);P(x+1,y+1,INK)});
  mi(296,97,{c:PE[0],t:RO,d:-1,gf:1,br:[[-10,16],[9,8]]});L(290,76,290,71,AM,2);F([[288,68],[291,66]],([x,y])=>EB(x,y,3,3,'#d8f4f4'))},
vivo(w,t){
  // el arco iris en la bruma: nace en un chorro y cae en el otro; de noche es un arco de luna, apenas
  g.globalAlpha=1-.72*(HAW.noche||0);D(memo('iris',()=>draw(w,110,()=>{g.translate(0,110);F(['#f07a78','#f8ac60','#f8e07c','#88d488','#6cb8e4','#a88cdc'],(c,i)=>{const r=80-i*2.4;for(let a=0;a<220;a++){const q=PI+a/219*PI;R(BM+cos(q)*r,-24+sin(q)*r*1.02,3,3,c+'50')}})})),0,-110);g.globalAlpha=1;
  const f=fl(t*10),q=fl(t*2)%2;
  N(7,i=>{const u=(t*.16+i/7)%1,y=-42+30*u*u;R(74+hs(i,5)*200+6*sin(t+i),y,14+u*22,1+(u>.5),i%2?ES:'#a8e4e4')}); // rompientes
  // los del mirador se encogen con cada chorro
  pon(pose('mir'+q,60,34,()=>{ge(-18,0,{k:SK[0],t:AM,cap:AM,b:'#5a6a90',br:q?[[-6,6],[6,6]]:[[-5,13],[5,13]]});mi(0,0,{c:PE[1],t:TQ,br:[[-7,14],[7,5]]});L(7,-15,8,-23,MO);q?pg(FU,1,-23,8,-29,16,-23):pg(FU,1,-28,8,-22,16,-28);ge(19,0,{ch:1,k:SK[2],t:RO,cap:RO,br:q?[[-5,3],[5,3]]:[[-5,10],[5,10]]})}),26,-61);
  // el pescador de red redonda: la junta, la revolea y se abre como una flor
  const s=(t*.8)%4,p=s<1.4?0:s<2?1:s<2.5?2:3;pon(pose('pes'+p,84,50,()=>{const red=(x,y,a,b)=>{EB(x-a,y-b,a*2,b*2,'#f4f0e060');N(16,i=>{const u=i*PI/8,X=x+cos(u)*a,Y=y+sin(u)*b;L(x,y,X,Y,'#f4ecd8a0');R(X-1,Y,2,2,'#d8c8a8')});N(16,i=>{const u=i*PI/8;P(x+cos(u)*a*.6,y+sin(u)*b*.6,CR)})};
    ge(-14,0,{k:SK[2],t:RO,fl:1,b:'#3c5a80',pj:TQ,br:[[[-4,12],[5,11]],[[-8,9],[-5,13]],[[3,5],[7,7]],[[2,10],[6,11]]][p]});if(p<2)pg('#f0e8d0',p?-24:-10,-12,p?-20:-7,-12,p?-18:-5,-1,p?-27:-12,-1);if(p===2)red(12,-22,15,8);if(p===3){red(18,2,15,4);L(-8,-10,6,1,'#f4ecd8')}}),182,-14);
  luz('bufadero',eB,t);
  F([-1,1],s=>N(4,i=>{const u=(t*.55+i/4)%1,v=s<0?BC:BD,x=u<.35?BM:u<.8?BM+(v-BM)*(u-.35)/.45:v,y=u<.35?66-34*u/.35:u<.8?32+2*sin(x*.07):32-26*(u-.8)/.2;D(espuma((f+i)%3),x-14,y-9)}));
  D(chorro(f%6),BC-38,-100);D(chorro((f+3)%6),BD-38,-100)},
piezas:[{x:362,f:()=>S(50,54,()=>{ // cajón de pesca y heladerita
  R(1,28,48,26,'#2f8fc0');R(1,28,2,26,'#8ad0f0');R(43,28,6,26,'#1c6494');N(3,j=>R(1,35+j*7,48,1,'#1c6494'));EB(12,34,20,13,'#ffe070');pg('#ffe070',30,40,39,34,39,47);R(16,38,2,3,INK);R(22,35,2,11,'#f0983a');tabla(0,26,50);
  R(11,4,32,22,'#ff6a5a');R(11,4,2,22,'#ffb0a0');R(38,4,5,22,'#c83c40');R(11,13,32,3,BL);R(23,11,8,6,'#ffe070');R(8,8,3,10,'#d8dcec');R(43,8,3,10,'#d8dcec');tabla(9,0,36,'#f4f0ff')}),pl:[[0,50,28],[9,45,54]]}],
obst:[{b:'st',x:50,f:()=>S(18,15,()=>{ // erizo lápiz, rojo de verdad
   N(9,i=>{const a=PI+i*PI/8;L(9,10,9+cos(a)*8.4,10+sin(a)*9,i%2?'#ff4a48':'#ff8a5a',2)});EB(4,6,11,9,'#c02840');EB(5,7,6,4,'#ff6a5a');P(7,11,BL);P(11,11,BL);P(7,12,INK);P(11,12,INK)})},
 {b:'rl',n:8,v:32,x:158,f:i=>memo('boya',()=>giro(7,(u,v,r)=>u===0||v===0||abs(u)===4&&r<42?'#fff0b0':r<6?BL:u>0&&v<0?'#7affd0':'#28c89a'))[i]}, // boya de vidrio con su red
 {b:'fl',n:2,v:54,y:[8,8],amp:1,x:205,f:i=>S(24,14,()=>{ // pez volador
   pg('#ff9a5a',19,7,24,2,22,7,24,12);EB(1,4,20,7,'#3a8af8');EB(2,7,16,4,'#e8f8ff');R(4,5,2,2,INK);P(4,5,BL);pg('#ffe27a',8,6,i?17:19,i?13:-1,i?21:14,i?11:0,13,6);L(9,6,i?17:18,i?12:0,BL)})}]};
X.bufadero=eB;

/* == FERIA: el mercado de granjas bajo el árbol de la lluvia, con el campo de ananás detrás == */
const LF=LS.feria=[],YC=x=>-91+3*sin(x/400*PI*4)**2; // cable de lamparitas, de punta a punta
const anana=(x,y,k=1)=>{EB(x-3,y-8,7,8,k?'#e8a83c':'#c8903c');for(let j=0;j<4;j++)for(let i=0;i<3;i++)if((i+j)%2)P(x-2+i*2,y-7+j*2,'#a86430');P(x-2,y-6,'#ffd880');F([[-3,-12],[-1,-14],[1,-14],[3,-12],[0,-13]],([a,b],i)=>L(x,y-8,x+a,y+b,i%2?V1:VE))};
const monton=(x,y,n,r,c)=>{for(let j=0;j<n;j++)for(let i=0;i<n-j;i++){const X=x+(i-(n-j-1)/2)*r,q=c[(i+j*2)%c.length];EB(X-r/2,y-r-j*(r-1.6),r,r,q);P(X-r/4,y-r*.7-j*(r-1.6),lt(q,.5))}};
const carpa=(x,y,w,h,a,b)=>{const n=8;for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,c=i%2?b:a;pg(i>4?so(c,.12):c,x+w/2+(u-.5)*w*.34,y,x+w/2+(v-.5)*w*.34,y,x+v*w,y+h,x+u*w,y+h);const X=x+u*w;R(X,y+h,w/n,4,so(c,.08));EB(X,y+h+1,w/n,6,so(c,.08))}R(x,y+h,w,1,lt(a,.5));R(x+w*.33,y-1,w*.34,2,lt(a,.4));F([x+2,x+w-4],q=>R(q,y+h+6,2,-(y+h+6),'#e8dcd0'))};
const heli=(x,y,h,c)=>{L(x,y,x,y-h,VE);for(let j=0;j<4;j++){const s=j%2?1:-1;pg(c,x,y-h+j*3,x+s*4,y-h+j*3-2,x,y-h+j*3+2);P(x+s*3,y-h+j*3-1,'#ffe070')}}; // heliconia
const jengibre=(x,y,h)=>{L(x,y,x,y-h,VE);EB(x-2,y-h-5,5,8,'#e8506c');N(3,j=>R(x-1,y-h-4+j*2,3,1,'#ffa0a8'))};
const gallo=(n)=>pose('gallo'+n,30,24,()=>{const q=n?-2:0;pg('#2f6a5c',4,-6,8,-15,12,-13,10,-6,6,-3);pg('#4a9a7c',5,-7,10,-12,12,-8,7,-4);EB(-4,-9,11,7,'#c8643c');EB(-1,-9,7,4,'#e8a04c');pg('#f0b04c',-6,-13+q,-1,-13+q,2,-6,-4,-5);EB(-7,-16+q,6,6,'#f0b04c');R(-6,-18+q,1,2,RO);R(-4,-19+q,1,3,RO);R(-2,-18+q,1,2,RO);P(-6,-14+q,INK);n?(R(-10,-15+q,4,1,AM),R(-9,-12+q,3,1,AM)):R(-9,-13,3,2,AM);R(-6,-11+q,2,3,RO);R(0,-3,1,4,AM);R(3,-3,1,4,AM)});
const eF={w:400,osc:.56,
fondo(w){
  // campo de ananás: surcos de tierra roja que se van hacia la montaña
  for(let y=-42;y<0;y++)for(let x=100;x<w;x++){const v=(y+42)/42,s=3+v*13,q=((x-232)/s+400)%1,k=.5-v*.32,e=(y+90)**2/(26+v*60),m=.3+.13*sin(e*2.2);P(x,y,abs(q-.5)<m?mix(abs(q-.5)<m*.45&&sin(e*2.2)>-.2?'#8cc49c':'#5a9484','#d8e4c8',k):mix(abs(q-.5)>.46?'#c8785a':TI,'#f0d0b0',k))}
  R(100,-42,w-100,2,ai(V1,.4));N(14,i=>EB(100+i*21,-49+hs(i,4)*4,24,10,ai(i%2?VE:V0,.42)));
  {const x=214;R(x,-58,20,15,'#e8dcc8');pg('#b88070',x-3,-57,x+10,-66,x+23,-57);R(x+3,-54,4,4,'#7a90a0');R(x+12,-53,4,10,'#8a6a5c');R(x+26,-66,3,23,'#c8b8a0');R(x+23,-72,9,9,'#b89880')} // casa del campo y su tanque
  // árbol de la lluvia: copa de paraguas
  const tr='#8c6c60',bx=356;pg(tr,bx-12,0,bx-6,-20,bx-7,-60,bx+8,-60,bx+7,-20,bx+15,0);pg(so(tr,.25),bx+3,-60,bx+8,-60,bx+7,-20,bx+15,0,bx+6,0,bx+2,-20);F([[-92,-122],[-58,-118],[-20,-126],[26,-122],[48,-108]],([a,b])=>{tl(tr,5,bx,-54,bx+a*.35,-78,bx+a*.7,b+18);tl(tr,2,bx+a*.6,b+20,bx+a,b);});N(9,i=>L(bx-5+i%3*4,-52+i*5,bx-6+i%3*4,-46+i*5,lt(tr,.25)));
  N(70,i=>{const u=hs(i,1)*2-1,X=bx-42+u*88,Y=-128-16*sqrt(1-u*u)+hs(i,2)*26*(1-u*u*.5),r=10+hs(i,3)*9;EB(X-r,Y-r*.5,r*2,r,Y<-134?'#8ac078':i%3?'#5c9c64':'#477f5c')});N(150,i=>{const u=hs(i,5)*2-1;R(bx-42+u*100,-140+hs(i,6)*34,3,1,i%4?'#a4d08c':'#f0a8b0')});
  F([[bx-54,-86,2],[bx-34,-94,-1]],([x,y,q])=>{EB(x-3,y-5,7,5,CR);EB(x+q-1,y-8,4,4,CR);P(x+q,y-7,INK)});
  // almacén de plantación: tablas verdes, frente alto y alero de chapa
  const P1='#86b8a0';R(0,-84,104,84,P1);N(18,i=>R(i*6,-84,1,84,so(P1,.16)));R(0,-118,104,36,lt(P1,.12));pg(lt(P1,.12),22,-118,30,-130,74,-130,82,-118);N(13,j=>R(0,-117+j*3,104,1,so(P1,.09)));tl(CR,3,0,-119,22,-119,30,-131,74,-131,82,-119,104,-119);R(0,-84,104,2,CR);
  R(7,-114,90,17,so(TI,.3));R(8,-113,88,15,ai(TI,.08));R(8,-113,88,1,'#e8a080');txt('MALASADAS',52,-110,PL,2,.5);EB(46,-128,13,9,'#e0a050');EB(48,-127,6,3,'#f8dc9c');N(6,i=>P(47+i*2,-125+i%3*2,BL));
  R(0,-60,14,60,P1);R(13,-52,56,34,'#7a5450');R(13,-52,56,34,'#ffdc9450');R(16,-46,50,2,MA);N(6,i=>{EB(17+i*8,-51,7,5,'#e0a050');P(19+i*8,-50,BL);P(21+i*8,-48,BL)});R(11,-54,60,3,CR);R(11,-54,2,38,CR);R(69,-54,2,38,CR);
  R(76,-46,21,46,CR);R(78,-44,17,44,'#5c4a5c');R(78,-44,17,44,'#ffdc9430');N(4,i=>R(79+i*4,-44,2,30,[PR,TQ,AM,PL][i]+'b0'));R(75,-1,24,3,'#d8c0a8');
  N(5,i=>{const c=[RO,TQ,AM,FU,V1][i],x=72+i*6;R(x,-1-i%2,4,2,c);P(x+1,-2-i%2,PL)}); // ojotas en la puerta: adentro se anda descalzo
  pg('#a89ca4',-2,-68,104,-68,109,-56,-6,-56);N(29,i=>L(i*3.7,-68,-5+i*4.05,-57,i%2?'#c8bcc0':'#887c8c'));N(7,i=>L(8+i*15,-67,6+i*15.4,-59,'#b87858'));R(-6,-56,115,2,CR);F([2,99],x=>{R(x,-54,3,54,CR);R(x+2,-54,1,54,so(CR,.3))});
  R(8,-18,66,18,ai(TQ,.2));R(6,-20,70,3,CR);N(8,i=>R(12+i*8,-14,1,14,so(TQ,.2)));F([14,33,52],(x,i)=>{R(x,-21,16,1,'#c8c4d0');monton(x+8,-21,i%2?3:2,6,['#e0a050','#c8803c','#f0c078'])});
  siesta(88,-69,PE[3]);
  // puesto de fruta
  carpa(112,-80,84,18,'#f0e4d0','#68a89c');ge(137,-15,{k:SK[0],t:FU,fl:1,h:'#c8bcc4',ro:1,dl:PL,br:[[-6,10],[7,10]]});ge(173,-15,{k:SK[2],t:V0,fl:1,pj:RO,d:-1,br:[[-7,9],[6,13]]});
  pg('#6a5a7c50',118,-58,190,-58,193,-20,115,-20);R(114,-20,80,20,'#c08c64');N(4,i=>{R(114,-19+i*5,80,1,i?'#8c5c4c':'#ecc090')});R(112,-21,84,2,'#ecc890');
  F([[116,'#a87450'],[136,'#a87450'],[156,'#a87450'],[176,'#a87450']],([x,c])=>{pg(c,x,-27,x+18,-27,x+17,-21,x+1,-21);R(x,-27,18,1,'#e0b080')});N(3,i=>anana(118+i*5,-26,i%2));N(2,i=>anana(121+i*5,-32,1));monton(154,-26,5,5,['#f08c4c','#f0b048','#e0685c']);monton(187,-26,2,8,['#8a6448','#7a9c58']);cart('FARM',154,-62,'#4a7a5c',PL,1);
  F([[118,'2'],[178,'3']],([x,c])=>{R(x,-15,11,9,CR);txt('$'+c,x+2,-13,'#a84848')});
  // la camioneta vieja, llena de flores
  {const x=271,c='#70b0b8',o=so(c,.28);N(9,i=>heli(x+3+i*4,-15,9+i%3*4,i%2?'#e85c50':'#f08848'));N(6,i=>jengibre(x+5+i*6,-15,6+i%2*5));N(8,i=>EB(x+1+i*4,-21+i%2*2,6,6,i%2?VE:V1));N(5,i=>{EB(x+3+i*7,-20,6,5,[PR,PL,FU][i%3]);P(x+5+i*7,-18,AM)});
   R(x,-16,40,11,c);R(x,-16,40,2,lt(c,.4));R(x,-8,40,1,o);F([5,13,21,29],(a,i)=>{const c=i%2?PR:PL;R(x+a+1,-15,2,6,c);R(x+a-1,-13,6,2,c);R(x+a+1,-13,2,2,AM)});pg(c,x+38,-5,x+38,-17,x+41,-26,x+54,-26,x+57,-17,x+68,-15,x+70,-5);pg('#4a6480',x+42,-17,x+44,-24,x+53,-24,x+55,-17);L(x+45,-18,x+49,-24,'#a0c8d0');R(x+41,-27,13,1,lt(c,.45));L(x+57,-17,x+67,-15,lt(c,.4));R(x+48,-17,1,11,o);R(x+68,-12,3,4,'#fff0b0');R(x-2,-6,74,3,'#d8d0d8');F([x+7,x+54],q=>{EB(q-1,-13,14,13,o);EB(q,-11,12,12,'#3c3450');EB(q+3,-8,6,6,'#d8d0d8')});R(x-2,-14,2,3,RO)}
  // kōnane, las damas de Hawái, a la sombra
  EB(350,-3,34,5,'#5a344860');ge(350,1,{k:SK[3],t:TQ,fl:1,h:'#e0d8dc',b:'#7a6a60',pj:MO,br:[[-4,14],[8,13]]});R(361,-9,14,9,'#6c6078');R(359,-11,18,3,'#a498ac');N(6,i=>R(361+i*3,-12,2,1,i%2?INK:BL));mi(385,1,{s:1,c:PE[4],t:RO,d:-1,br:[[-8,7],[5,12]]});
  // cable de lamparitas y cierre
  R(394,-93,4,94,so(MA,.3));R(394,-93,1,94,MA);R(392,-94,8,3,MA); // el poste donde termina el cable
  for(let x=0;x<w;x++)P(x,YC(x),MO);N(27,i=>{const x=8+i*15,y=rd(YC(x));R(x,y+1,1,1,MO);R(x-1,y+2,3,3,['#ffe8a8','#ffb8a0','#a8e4d0'][i%3]);LF.push([x-1,y+3,['#ffd880','#ff9c88','#8cf0d8'][i%3]])});
  velo(198,0,62,54,'#fff0dc')},
piso(w,h){
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const b=74+4*sin(x*.05)+2*sin(x*.17),a=52+3*sin(x*.031+2);let c;if(y>b){const q=hs(fl((x+y*.6)/11),fl((y+3*sin(x*.2))/7));c=q>.7?'#5c5268':q<.3?'#3a3248':'#4a4058'}else if(y>a)c=hs(x,y)>.9?'#a87858':'#8c5c4c';else{c=mix('#b8603e','#8a4438',y/60);const q=hs(fl(x/3),y);if(q>.93)c=lt(c,.16);if(q<.06)c=dk(c,.16)}P(x,y,c)}
  N(24,i=>{const x=hs(i,1)*w,y=56+hs(i,2)*12;EB(x,y,7+hs(i,3)*6,5,'#6c5464');R(x+2,y,4,1,'#9c8490')});
  R(0,0,w,4,'#e8b890');R(0,0,w,1,CR);R(0,4,w,1,'#7c3c34');N(60,i=>R(hs(i,4)*w,1+i%2,3+hs(i,5)*5,1,i%2?'#f8d8b4':'#c88c68'));N(16,i=>{const x=12+i*25;N(4,k=>L(x+k*2,4,x+k*2+(k-1.5),0,k%2?V1:VE))});
  // raíces del árbol grande
  F([[-1,40,52],[-.5,22,70],[.1,8,82],[.6,26,60],[-1.4,70,34],[1,40,38]],([s,a,b])=>{const X=356;tl('#6c4a48',3,X+s*6,4,X+s*a*.5,b*.35,X+s*a*.7,b*.7);tl('#6c4a48',1,X+s*a*.7,b*.7,X+s*a,b,X+s*a*.9,b+8);L(X+s*6,4,X+s*a*.5,b*.35,'#a07868')});
  // la despensa fresca: dulces de guayaba, fruta que madura y el sereno dormido
  R(118,14,122,33,'#5c3c3c');R(120,16,118,29,'#8a5c4c');N(12,i=>R(120+i*10,16,1,29,'#744c44'));R(116,12,126,3,'#d8a878');R(116,45,126,3,'#d8a878');F([116,238],x=>R(x,12,4,36,'#b88058'));EB(166,16,26,26,'#ffd88830');EB(171,19,16,16,'#ffd88840');R(178,15,1,6,MO);R(176,21,5,5,'#fff0b0');
  R(122,27,40,2,'#d8a878');N(7,i=>{const c=['#e8607c','#f0a048','#a8405c'][i%3];R(124+i*5,21,4,6,c);R(124+i*5,20,4,1,CR);P(125+i*5,22,lt(c,.5))});N(3,i=>anana(128+i*8,45,1));monton(154,45,2,6,['#f08c4c','#f0b048']);siesta(184,44,PE[0]);R(172,44,24,1,TQ);txt('Z',196,33,CR);txt('Z',201,27,CR);pg('#c89460',206,37,234,37,231,45,209,45);monton(220,38,4,6,['#8a6448','#a87c58']);
  F([[40,30],[284,38]],([x,y],i)=>i?(tl('#c8c0cc',2,x,y,x-1,y+7,x+4,y+10,x+9,y+7,x+8,y)):(R(x,y,9,4,'#58a8a8'),R(x+9,y+1,4,2,'#58a8a8'),R(x+1,y+1,6,1,'#a8e0d8'))); // herradura y botella vieja
  // en el basalto, un tubito de lava con grillos ciegos
  EB(40,88,70,18,'#241e34');EB(44,91,62,12,'#342a48');F([[60,98],[84,99]],([x,y])=>{EB(x,y-3,7,4,'#e8d8c0');L(x,y-2,x-6,y-7,'#e8d8c0');L(x,y-1,x-6,y-4,'#e8d8c0');L(x+5,y,x+8,y+2,'#e8d8c0')});F([52,72,96],x=>L(x,89,x+1,94+x%3,'#8c6c60'))},
vivo(w,t){
  const q=fl(t*2)%2,f=fl(t*4)%4;
  // la que reboza malasadas en azúcar, y su vapor
  pon(pose('mal'+f,40,34,()=>{ge(0,4,{k:SK[1],t:PL,dl:RO,h:'#4a3438',go:CR,br:[[-7,11-(f%2)*2],[8,11-(f%2)*2]]});R(-9,-8-(f%2)*2,19,2,'#c8c4d0');EB(-3,[-13,-20,-24,-19][f],6,5,'#e8a854');P(-1,[-12,-19,-23,-18][f],BL);R(-20,4,40,2,'#7a5450')}),42,-24);
  N(4,i=>{const u=(t*.3+i/4)%1,k=fl(u*3);D(memo('vap'+k,()=>draw(12,8,()=>{EB(0,2,7+k,5,'#fff8ec'+['a0','70','38'][k]);EB(4,0,7,6,'#fff8ec'+['a0','70','38'][k])})),18+i*13+3*sin(u*6+i),-30-u*22)});
  // clientes
  pon(pose('cli'+q,44,34,()=>{ge(-8,0,{d:-1,k:SK[2],t:'#e8b048',fl:1,b:'#4a6a90',br:[[-7,q?6:9],[5,13]]});EB(-18,q?-17:-14,5,4,'#e8a854');ge(8,0,{ch:1,d:-1,k:SK[2],t:TQ,br:[[-6,q?2:5],[5,q?2:5]]})}),46,0);
  // la nena del carrito rojo va y viene con sus ananás
  const u=(t*.09)%1,ida=u<.5,x=rd(ida?112+u*160:192-(u-.5)*160);pon(pose('car'+(ida?1:0)+fl(t*5)%2,56,30,()=>{const s=ida?1:-1,k=fl(t*5)%2;ge(s*14,-k,{ch:1,d:s,k:SK[1],t:FU,f:FU,la:1,br:[[-7,10],[5,10]]});L(s*8,-6,-s*2,-4,MO);R(s>0?-20:2,-9,18,5,RO);R(s>0?-20:2,-9,18,1,'#ff9c88');F([0,12],a=>EB((s>0?-19:3)+a,-5,6,6,MO));N(3,i=>anana((s>0?-16:6)+i*5,-8,i%2))}),x,1);
  // el gallo canta desde el techo de la camioneta
  const c=t%3.2<1.1?1:0;pon(gallo(c),318,-27);if(c)N(2,i=>{const k=(t%3.2)/1.1;D(memo('nota'+i,()=>draw(6,8,()=>{R(3,0,1,6,PL);R(4,0,2,2,PL);EB(0,4,4,4,PL)})),299-i*8-k*6,-50-k*8+i*5)});
  // hojitas y flores que bajan de la copa
  N(5,i=>{const v=(t*.09+i*.21)%1;R(276+i*24+7*sin(t*1.4+i*2),-104+v*102,2,1,i%2?'#f4b0b8':'#b8dc98')});
  luz('feria',eF,t)},
lu:[[13,-52,56,34],[78,-44,17,40],[151,-20,1,1]],halo:[[41,-36,40,'#ffd080'],[86,-24,26,'#ffd080'],[154,-40,30,'#ffc878'],[368,-12,24,'#ffc878']],
piezas:[{x:198,f:()=>S(60,54,()=>{ // carrito de hielo raspado, con los jarabes de colores
  R(1,28,58,20,'#ff5a88');R(1,28,58,2,'#ffb0c8');R(53,28,6,20,'#c83468');R(8,33,44,11,'#fff8ec');txt('ICE',30,34,'#2878a8',1,.5);R(8,43,44,1,'#58c8d8');F([11,48],x=>{EB(x-6,41,13,13,'#3a3060');EB(x-4,43,9,9,'#ffe070');EB(x-1,46,3,3,'#3a3060')});tabla(0,26,60);
  R(12,4,36,22,'#a8f0f4');R(12,4,2,22,'#3a98b8');R(46,4,2,22,'#3a98b8');N(6,i=>{const c=['#ff4a5a','#ff9a3a','#ffe04a','#5ad06a','#3a9af0','#a85ae0'][i],x=16+i*5;R(x,13,4,12,c);R(x,13,1,12,lt(c,.5));R(x+1,10,2,3,BL)});R(12,18,36,8,'#fff8ec');txt('SHAVE',30,19,'#ff5a88',1,.5);
  tabla(8,0,44);N(9,i=>R(8+i*5,4,5,4,i%2?BL:'#ff5a88'))}),pl:[[0,60,28],[8,52,54]]}],
obst:[{b:'st',x:62,f:()=>S(13,19,()=>{EB(0,7,13,12,'#ffb82a');for(let j=0;j<5;j++)for(let i=0;i<5;i++)if((i+j)%2)P(2+i*2,9+j*2,'#c86a1a');EB(2,8,4,4,'#ffe48a');F([[1,2],[4,0],[8,0],[11,2],[6,-1]],([a,b],i)=>L(6,8,a,b,i%2?'#7ae06a':'#2fae4a',2))})},
 {b:'rl',n:8,v:34,x:148,f:i=>memo('coco',()=>giro(7,(u,v,r)=>(u+2)**2+(v+3)**2<3||(u-2)**2+(v+3)**2<3||u*u+(v-1)**2<2?'#3a2018':v>3?'#f8f0e0':(u*2+v*3+60)%5<1?'#d8985c':'#a8683a'))[i]},
 {b:'hg',x:290,f:()=>S(23,86,()=>{ // cacho de bananas en su soga, atado al cable
   R(10,0,2,57,'#c89858');R(8,0,6,2,'#c89858');R(10,55,3,26,'#5aa04a');F([57,66,74],(y,j)=>F([-1,1],q=>{const k=j>1?.7:1,B=(c,n,d)=>{tl(c,n,11+q,y+d,11+q*4*k,y+6*k+d,11+q*8*k,y+5*k+d,11+q*9*k,y+2+d)},I=(c,n)=>tl(c,n,11+q,y+3,11+q*2,y+9*k,11+q*5*k,y+11*k);I('#b87818',4);I('#ffe040',2);B('#b87818',4,0);B(q<0?'#fff07a':'#ffe040',2,0);P(11+q*9*k,y+1,'#6a4420');P(11+q*5*k,y+11*k,'#6a4420')}));EB(9,81,5,5,'#c8407a')})}]};
X.feria=eF;

/* == HULA: la clase en el pabellón de palma. La maestra marca el compás con el ipu y las alumnas bailan juntas == */
const H0=16,HB=8; // el jardín está 16 más abajo; la tarima de piedra sube 8
const hojaP=(x,y,p,q,n,a,b)=>N(n,i=>{const u=i/n,X=x+p*n*u,Y=y+q*n*.62*u+u*u*n*.5,l=rd(5*sin(PI*min(1,u*.85+.15)));L(X,Y,X-p*2,Y+l,i%3?a:b);P(X,Y,lt(a,.35))});
const palmera=(x,y,h,le,r,a,b)=>{N(h,j=>{const u=j/h,X=rd(x+le*u*u);R(X-1,y-j,j<4?5:3,1,j%5?'#a08078':'#7c6064')});F([[-1,.25],[-.85,-.4],[-.45,-.85],[.05,-1],[.5,-.8],[.88,-.35],[1,.25],[-.6,.5],[.6,.5]],([p,q],k)=>hojaP(x+le,y-h,p,q,k>6?r*.8:r,k%2?a:b,so(a,.2)));F([[-3,1],[1,2]],([p,q])=>EB(x+le+p,y-h+q,4,4,'#a8743c'))};
const antorcha=(x,y,h)=>{R(x,y-h,2,h,'#a07850');N(h/7,i=>P(x,y-i*7,'#6c4c44'));pg('#8c6450',x-2,y-h-6,x+4,y-h-6,x+2,y-h+1,x,y-h+1);R(x-2,y-h-6,6,1,'#d8b078')};
const ti=(x,y,h,c)=>{F([[-7,-.55],[-5,-.9],[-2,-1.1],[2,-1.1],[5,-.9],[7,-.55]],([a,b],i)=>{const q=i%2?c:lt(c,.2);pg(q,x-1,y,x+a*.7-2,y+h*b*.7,x+a,y+h*b,x+a*.7+2,y+h*b*.6,x+1,y);L(x,y,x+a,y+h*b,lt(q,.25))})};
// bailarina de frente, 21 px: k paso (0 a la derecha, 1 al centro, 2 a la izquierda); faldas de hojas de ti, sin apuro
const baila=(k,o)=>{const d=1-k,s=o.k,h='#33242c',ca=-d*2,ro=k===1?2:0;
  R(-3+ca/2,-4,2,4,s);R(2+ca/2,-4,2,4,s);pg(h,-4,-19+ro/2,4,-19+ro/2,5,-9,-5,-9);
  L(-3,-12,k===1?-6:d>0?1:-9,k===1?-17:d>0?-10:-14,s,2);L(3,-12,k===1?6:d>0?9:-1,k===1?-17:d>0?-14:-10,s,2);R(k===1?-7:d>0?0:-11,k===1?-20:d>0?-10:-15,2,2,s);R(k===1?6:d>0?10:-2,k===1?-20:d>0?-15:-10,2,2,s);
  R(-3,-14,7,6,o.t);R(-3,-14,7,1,s);R(3,-13,1,5,so(o.t,.2));P(-1,-10,lt(o.t,.6));P(2,-11,lt(o.t,.6));
  pg('#4a9a50',-3+ca,-9,4+ca,-9,7+ca*.4,-2,-6+ca*.4,-2);N(7,i=>L(-3+ca+i,-9,-6+ca*.4+i*2.1,-1,i%2?'#7cc468':'#357c46'));R(-3+ca,-10,7,2,'#e8b850');
  EB(-4,-21,9,8,h);EB(-3,-19,7,7,s);N(4,i=>R(-3+i*2,-19-(i%3?1:0),1+i%2,2,i%2?PL:o.l));R(-1,-17,1,1,INK);R(2,-17,1,1,INK);R(0,-15,2,1,'#b0504c');N(4,i=>R(-3+i*2,-13+(i%3?1:0),2,1,i%2?o.l:PL))};
const eH={w:400,perfil:[[22,-16,34,4]],osc:.5,halo:[[74,-32,34,'#ffb050'],[284,-32,34,'#ffb050']],lu:[[96,-20,168,30]],
fondo(w){const y0=H0,yT=H0-HB;
  // jardín: palmeras, seto de hibisco y las hojas de ti
  palmera(66,y0,104,-14,26,'#5c9c78','#80b888');palmera(306,y0,118,10,28,'#5c9c78','#80b888');
  N(44,i=>{const x=i*9.4-4;EB(x,-22+hs(i,1)*6+(x>40?6:0),15,46,ai(i%3?VE:V0,.2))});N(150,i=>R(hs(i,2)*w,-20+hs(i,3)*30,3,1,ai(i%2?V1:V0,.15)));N(34,i=>{const x=4+i*11.8,y=-17+hs(i,4)*18,c=ai([FU,'#f08858','#f4d070'][i%3],.1);EB(x,y,5,5,c);P(x+2,y+2,PL)});
  // entrada: pilar de piedra de lava con helecho y farolito
  roca(0,20,x=>-46+sin(x),x=>x<12?2:4,[LV,'#4c4664',L1,L2],.06);R(-1,-49,22,4,'#b0a4b4');R(-1,-49,22,1,CR);F([[-9,-9],[-7,-3],[-3,-13],[4,-13],[8,-8],[10,-2]],([a,b])=>{tl(V1,1,10,-49,10+a*.6,-52+b,10+a,-49+b*.6);tl(VE,1,10,-50,10+a*.7,-54+b,10+a*1.2,-48+b*.5)});mata(1,2,18,VE,PL);
  // pabellón: tarima, postes, el fondo abierto y el techo de palma
  const a=92,b=268,m=180,tm='#8c6448';R(a,yT-46,b-a,20,'#f8e8c830');for(let y=yT-27;y<yT;y++)for(let x=a+4;x<b-4;x++)P(x,y,((x>>2)+(y+90>>2))%2?'#ecdcb8':'#e0cba4');R(a+4,yT-28,b-a-8,2,'#b88c60');R(a+4,yT-28,b-a-8,1,'#d8b488');R(a+4,yT-8,b-a-8,2,'#c8a07c');
  F([a+4,a+44,b-47,b-9],x=>{R(x,yT-54,5,54,tm);R(x,yT-54,1,54,lt(tm,.35));R(x+4,yT-54,1,54,so(tm,.35));N(3,i=>R(x-1,yT-50+i*2,7,1,'#d8b078'))});R(a-2,yT-55,b-a+4,4,tm);R(a-2,yT-55,b-a+4,1,lt(tm,.35));
  for(let y=yT-126;y<yT-46;y++){const u=(y-yT+126)/80,q=rd(26+u**.86*84);for(let x=m-q;x<=m+q;x++){const v=y+300+hs(x,1)*5+u*u*3*((x-m)/q)**2,f=fl(v/9),z=hs(x,f);if(y>yT-51&&z<.45)continue;const e=v%9;P(x,y,ai(e<1.4?'#7c5c48':z>.7?'#dcb878':z<.25?'#a0784c':'#c49c60',x>m+q*.45?.02:.1))}}
  for(let i=0;i<14;i++)EB(m-29+i*4.2,yT-130+i%2,6,8,i%2?'#a87c50':'#d8b478');L(m-30,yT-128,m-37,yT-137,tm,2);L(m+30,yT-128,m+37,yT-137,tm,2);siesta(m+6,yT-128,PE[0]);
  // guirnalda de flores bajo el alero, cartel y calabazas
  for(let i=0;i<=56;i++){const u=i/56,x=a+6+u*(b-a-12),y=yT-50+22*((u*3)%1)*(1-(u*3)%1);R(x,y,2,2,[FU,PL,VE,AM][i%4])}
  cart('ALOHA',m,yT-62,'#7a4a40',PL,1);
  F([[a+12,8],[a+20,6],[b-22,7]],([x,r],i)=>{EB(x-r/2,yT-r,r,r,'#d89c54');EB(x-r/3,yT-r*1.7,r*.7,r*.8,'#e8b46c');P(x-1,yT-r+1,'#f8dca0')});
  // estera de lauhala sobre la tarima de piedra
  R(a-6,yT,b-a+12,HB,'#6c6480');for(let x=a-6,i=0;x<b+6;i++){const q=8+rd(hs(i,8)*8),n=min(q,b+6-x);R(x,yT+2,n-1,HB-2,hs(i,9)>.5?'#8c829c':'#787090');R(x,yT+2,n-1,1,'#a89cb4');x+=q}R(a-6,yT-1,b-a+12,3,'#e8c890');N(47,i=>R(a-6+i*4,yT,2,1,'#b88c58'));R(a-6,yT-1,b-a+12,1,CR);
  antorcha(73,y0,42);antorcha(283,y0,42);
  // plumería: ramas gruesas como dedos, y flores en las puntas
  const p='#a8948c';tl(p,6,366,y0,364,-14,358,-34);tl(p,4,364,-14,380,-36,384,-58);tl(p,4,358,-34,342,-54,336,-72);tl(p,3,358,-34,364,-60,358,-84);tl(p,3,380,-36,396,-52,398,-72);tl(p,3,342,-54,328,-62);tl(lt(p,.3),1,364,y0,362,-14,356,-34);
  F([[336,-74],[326,-64],[358,-88],[384,-62],[398,-76],[347,-82],[372,-80]],([x,y],i)=>{F([[-14,2],[-11,-7],[-4,-12],[5,-12],[12,-6],[14,3],[7,8],[-7,8]],([c,d],k)=>{const q=(k+i)%2?VE:V1;pg(q,x,y,x+c*.5-d*.2,y+d*.5+c*.15,x+c,y+d,x+c*.5+d*.2,y+d*.5-c*.15)});N(9,k=>flo(x-7+hs(k,i)*12,y-8+hs(i,k+20)*10,k%3?PL:PR))});
  F([[318,'#a83c5c'],[332,VE],[62,'#a83c5c'],[82,VE]],([x,c])=>ti(x,y0,15,ai(c,.1)));N(13,i=>flo(326+i*5.6,y0-3-i%3,i%3?PL:PR));
  // público en la estera chica
  EB(346,y0-3,16,4,'#d8b078');EB(376,y0-3,16,4,'#d8b078');mi(355,y0-1,{s:1,d:-1,c:PE[2],t:TQ});ge(385,y0,{ch:1,d:-1,k:SK[1],t:'#f0a050',fl:1,br:[[-6,5],[-2,5]]});
  velo(288,y0,56,40,'#fff0d8')},
piso(w,h){
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const b=66+5*sin(x*.04+1)+2*sin(x*.23),q=hs(fl((x+y*.3)/4),fl(y/2));P(x,y,y>b?(q>.7?'#6c5c78':q<.3?'#463c5c':'#584c6c'):y>b-2?'#a88878':q>.9?'#a86c50':q<.1?'#6c4040':mix('#94563f','#74444a',y/66))}
  // borde de lajas y pasto
  R(0,0,w,9,'#7c7490');for(let x=0,i=0;x<w;i++){const q=12+rd(hs(i,1)*12),n=min(q,w-x);R(x,3,n-1,6,hs(i,2)>.5?'#a498b0':'#8c829c');R(x,3,n-1,1,'#c8bccc');x+=q}R(0,0,w,3,'#c4dc98');R(0,0,w,1,'#fbffe0');N(70,i=>R(hs(i,3)*w,1+i%2,2,1,'#7cb468'));R(0,9,w,1,'#4c3c4c');N(50,i=>{const x=hs(i,4)*w;L(x,9,x-1+hs(i,5)*3,13+hs(i,6)*8,i%2?'#c8a080':'#6ca05c')});
  // el imu: horno en la tierra, piedras calientes y paquetitos de hoja de ti
  const X=186;for(let x=-50;x<=50;x++){const d=rd(27*sqrt(1-(x/51)**4));R(X+x,13,1,d,'#40303c');R(X+x,13+d,1,1,'#c88058')}R(X-52,11,104,3,'#8c6448');N(26,i=>R(X-52+i*4,10+i%2,3,2,i%3?'#6c9c58':'#94bc6c'));
  N(22,i=>{const x=X-42+(i%11)*8,y=33-fl(i/11)*5+(abs(i%11-5)>4?-5:0);EB(x-4,y-3,9,7,i%3?'#7c4c50':'#5c4058');R(x-2,y-1,4,2,i%2?'#ffa050':'#ff7040')});F([[-34,'g'],[-21,'c'],[-9,'g'],[4,'t'],[17,'g'],[30,'c']],([a,k])=>{const x=X+a;if(k==='g'){EB(x-6,18,13,9,'#4a8c50');L(x-5,22,x+5,22,'#8cc474');R(x,18,1,9,'#e8d098')}else{EB(x-6,19,12,7,k==='c'?'#a8587c':'#b89484');R(x-3,20,5,1,k==='c'?'#d88cac':'#d8bcac')}});EB(X-44,8,88,30,'#ffa05014');EB(X-30,14,60,22,'#ffa05018');
  // canastos de batata y una rana coquí que canta bajo las raíces
  F([[52,34,'#a8587c'],[84,26,'#a8587c'],[262,30,'#b89484'],[290,38,'#b89484'],[36,24,'#b89484']],([x,y,c])=>{L(x+3,10,x+4,y,'#6ca05c');EB(x,y,9,12,c);R(x+2,y+2,1,6,lt(c,.35));P(x+5,y+12,c)});
  F([[-1,34,40],[-.4,14,58],[.5,16,60],[1,30,36],[-1.2,50,26]],([s,a,b])=>tl('#7c6464',2,366+s*5,4,366+s*a*.6,b*.4,366+s*a,b));
  EB(80,74,66,24,'#2c2440');EB(82,77,62,20,'#3c3154');R(92,93,42,1,'#6c5c78');F([[102,93],[122,93]],([x,y],i)=>{EB(x-5,y-6,10,7,'#b88c5c');EB(x-4,y-8,4,4,'#b88c5c');EB(x+1,y-8,4,4,'#b88c5c');R(x-3,y-7,2,1,INK);R(x+2,y-7,2,1,INK);i&&EB(x-3,y-3,6,5,'#f0d8a8')});R(130,84,1,5,PL);R(131,84,2,2,PL);EB(128,88,3,3,PL)},
vivo(w,t){
  const yT=H0-HB-1,c=t*1.1%4,k=[0,1,2,1][fl(c)],b=fl(t*4.4)%2;
  // las alumnas, todas a la vez
  F([[151,'#d8504c',0],[169,'#e8a83c',1],[187,'#d8504c',2],[205,'#e8a83c',1]],([x,q,s],i)=>{pon(pose('bai'+k+i,34,28,()=>baila(k,{t:q,k:SK[s],l:i%2?FU:'#f08858'})),x+(k-1)*-2,yT)});
  // la maestra, sentada en la estera, golpea el ipu
  pon(pose('kum'+b,36,34,()=>{const s=SK[2];pg('#a8344c',-9,0,7,0,5,-7,-5,-7);R(-4,-15,8,9,'#a8344c');R(-4,-15,1,9,'#7c2c4c');N(4,i=>P(-2+i*2,-12+i%2*3,'#f0b8a0'));EB(-3,-22,8,8,s);R(-4,-22,8,2,'#8c8090');R(-4,-22,2,6,'#8c8090');EB(-7,-25,6,6,'#8c8090');flo(-4,-23);P(2,-18,INK);P(4,-18,INK);R(2,-16,2,1,'#b0504c');N(4,i=>R(-3+i*2,-14+(i%3?1:0),2,2,i%2?'#5c9c54':'#8cc470'));const y=b?0:-3;EB(5,-9+y,9,9,'#d89048');EB(6,-15+y,7,7,'#e8ac64');R(7,-9+y,5,1,'#8c4c30');R(6,-7+y,2,2,'#f8dca0');L(3,-12,7,-13+y,s,2);L(-1,-12,b?8:4,b?-8:-3,s,2)}),121,yT);
  // ukuleles: una persona y un michi
  const uku=(x,y,s)=>{EB(x-4,y-3,6,6,'#c87c44');EB(x-1,y-2,4,4,'#c87c44');P(x-2,y,INK);L(x+2,y-1,x+8,y-4,'#7c4c38');R(x+8,y-6,2,3,'#7c4c38')};
  pon(pose('uk'+b,50,34,()=>{ge(-9,0,{d:-1,k:SK[3],t:TQ,fl:1,b:'#e8dcc8',lg:1,lei:FU,pj:RO,br:[[4,9],[b?-4:-2,12]]});g.save();g.translate(-9,-9);g.scale(-1,1);uku(0,0);g.restore();mi(11,0,{d:-1,c:PE[1],t:'#f0a050',lei:PR,fl:PL,br:[[6,13],[b?-3:-1,14]]});uku(10,-6)}),243,yT);
  // fuego de las antorchas
  const f=fl(t*7)%3;F([74,284],(x,i)=>D(memo('fue'+(f+i)%3,()=>draw(14,18,()=>{const n=(f+i)%3;EB(1,4,12,13,'#ffb05030');pg('#f0703c',3,17,2,10,[5,8,7][n],2,11,10,10,17);pg('#ffc850',5,17,4,12,[6,8,7][n],7,9,12,8,17);R(6,13,2,3,'#fff4c0')})),x-7,H0-64));
  // plumerías que caen girando, y el vapor del imu
  N(7,i=>{const u=(t*.13+i*.143)%1,x=322+hs(i,61)*72+9*sin(u*9+i),y=-70+u*(H0+66);D(memo('flor'+(fl(t*3+i)%2),()=>draw(5,5,()=>{fl(t*3+i)%2?flo(0,0):(R(0,1,5,2,PL),R(2,1,1,2,'#f8c048'),R(1,3,3,1,PR))})),x,y)});
  luz('hula',eH,t)},
piezas:[{x:292,f:()=>S(54,54,()=>{ // baúl de los trajes y canasta de lauhala
  R(1,28,52,26,'#b8502c');R(1,28,2,26,'#f0a070');R(47,28,6,26,'#7c3020');R(1,40,52,2,'#7c3020');F([8,41],x=>{R(x,28,5,26,'#ffc848');R(x,28,1,26,'#fff0a0')});EB(18,32,18,18,'#fff0d0');F([[24,33],[29,37],[27,43],[20,43],[18,37]],([x,y])=>EB(x,y,6,6,'#ff7a9a'));EB(25,39,5,5,'#ffd84a');tabla(0,26,54);
  R(11,4,32,22,'#f0c070');for(let y=0;y<5;y++)for(let x=0;x<8;x++)if((x+y)%2)R(11+x*4,5+y*4,4,4,'#c88838');R(39,4,4,22,'#a86828');R(11,13,32,4,'#38a080');N(5,i=>EB(12+i*6,12,6,6,i%2?'#ff5a88':'#fff4d8'));tabla(9,0,36)}),pl:[[0,54,28],[9,45,54]]}],
obst:[{b:'st',x:112,f:()=>S(14,18,()=>{ // ipu heke: dos calabazas en una
   EB(0,7,14,11,'#ff9a34');EB(2,0,10,9,'#ffb850');R(4,7,6,2,'#a8481c');EB(2,9,4,5,'#ffd890');EB(4,1,3,3,'#ffe8b0');pg('#a8481c',3,14,5,11,7,14,9,11,11,14,9,16,5,16);R(5,0,4,1,'#7a3418')})},
 {b:'rl',n:8,v:32,x:206,f:i=>memo('corona',()=>giro(8,(u,v,r)=>{if(r<14)return null;const a=fl((Math.atan2(v,u)+PI)/(2*PI)*7.99);return r>58?'#2f9a50':[ '#ff4a78','#fff4d8','#ff4a78','#ffd23a','#ff8a3a','#fff4d8','#b85ae0','#ffd23a'][a]}))[i]}, // corona de flores
 {b:'fl',n:2,v:48,y:[8,8],amp:1,x:262,hb:[14,9],fps:7,f:i=>S(20,16,()=>{ // pulelehua, la mariposa Kamehameha
  const n='#50243c',o='#ff7a28',l='#ffb84a';if(i){pg(n,7,9,9,0,18,-1,20,3,16,9);pg(o,9,8,10,2,16,1,17,3,14,8);pg(o,8,9,17,9,16,14,11,14);pg(l,9,9,14,9,13,12)}else{pg(n,7,8,14,3,20,6,18,11,9,11);pg(o,9,8,14,5,17,7,15,9);pg(o,8,10,16,11,14,15,9,14);pg(l,9,11,13,11,12,13)}
  P(17,i?1:6,BL);P(15,i?0:5,BL);R(3,8,7,2,'#8a4a3a');EB(0,6,5,5,'#8a4a3a');P(1,8,BL);tl('#8a4a3a',1,1,6,-1,2);tl('#8a4a3a',1,3,6,3,2)})}]};
X.hula=eH;
}
camino(38, { st: 'islaHaw', say: ['LA ISLA', 'THE ISLAND', 'A ILHA'], cartel: ['ALOHA', '#3f9a5a', '#fff0d0', '#c84a5a'], base: '#88d0e8', bajo: '#2c2838',
  salida: () => RK.salida({ wall: '#b88858', line: '#8a6040', cap: '#d8b870', capS: '#a88848', frame: '#fff0d0', door: '#2f9aa0', plain: 1 }),
  inicio: 'waikiki', final: 'volcan', mazo: ['valle', 'taro', 'bambu', 'bufadero', 'feria', 'hula'], foto: ['valle', 20], ...HAW });
}
