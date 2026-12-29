'use strict';
/* ============ Cordoba: la ciudad ============ */
{
const CBA = { esc: {} };
/* Córdoba (a): el cielo y la ciudad de lejos (de la mañana a la noche), La Cañada (inicio), el Faro del Bicentenario (final) y el mirador (cola). */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),F=(l,f)=>l.forEach(f),Z=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)};
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q}; // tiñe solo lo ya pintado
const BC='#f4ead8',ZZ='#fffaf0',PI1='#c8b090',LA='#b8684a',TE='#c06a48',V1='#4f8a5a',V2='#7aa860',FA='#f0c848',MD='#7a5c50',HI='#4a5068',AZ='#4a7eb0',RJ='#d8584c',LU='#ffd890',GAT=['#e8954a','#5a5468','#f4e6d0','#a89cac','#c88a58'];
const sh=(c,k=.22)=>mix(c,'#4a4a80',k);

/* ---------- lejos: mañana, siesta dorada, atardecer y noche. Cuatro lienzos por capa que se funden con av ---------- */
const HORA=[
 {ci:['#5aa4dc','#86c0e6','#a8d0e8','#d4e8e8','#fff0d0'],n:['#ffffff','#e8f2f4','#b8d4e4'],ce:'#b0c8dc',lj:'#a8c0c8',ve:'#b4d2e4',vk:.42,lp:0,so:['#fff8d830','#fff8d860','#fffbe8'],ar:['#4c8468','#6a9c68','#92b870'],pj:'#4a6a88'},
 {ci:['#64a8d8','#94c4dc','#c8dcd4','#f0e4bc','#ffdc98'],n:['#fff8e4','#fce8c4','#d8c8b0'],ce:'#c8c0bc',lj:'#c4b89c',ve:'#e8d8b4',vk:.4,lp:.02,so:['#fff0b030','#fff0b060','#fffae0'],ar:['#5a8458','#86a05c','#b4b868'],pj:'#6a6478'},
 {ci:['#544c96','#8a5ca4','#cc78a0','#f0a0a0','#ffc09a','#ffdca4'],n:['#ffd0b0','#f09a9c','#a86a9c'],ce:'#a878a4',lj:'#b8809c',ve:'#e098a0',vk:.4,lp:.24,so:['#ffe09a30','#ffd89060','#fff0c0'],ar:['#54507c','#7a6084','#b07c80'],pj:'#4a3a70'},
 {ci:['#12163a','#1c2450','#28305c','#3e3c74','#6c4c84','#a4647c'],n:['#5a5488','#443f74','#343264'],ce:'#383866',lj:'#2c2e5a',ve:'#2a3060',vk:.6,lp:.6,so:['#fff4d000','#fff4d000','#fff4d000'],ar:['#1c2448','#283456','#3a4462'],pj:'#1c1c48'}];
const PT=620,torres=(q,k)=>draw(PT,190,()=>{const b=130,vc=(c,e=0)=>mix(c,q.ve,min(.9,q.vk+e)); // Nueva Córdoba: torres de ladrillo a la vista con losas claras
  R(0,b-20,PT,90,vc('#a89880',.1));
  Z(420,i=>{const y=b-26+hs(i,21)*76,x=hs(i,20)*PT;R(x,y,4+hs(i,22)*7,3+hs(i,23)*4,vc(['#d8c4a4',LA,'#c8a890','#e8dcc4'][i%4],.12))}); // el barrio, bajo
  Z(52,i=>{const x=hs(i,24)*PT,y=b-18+hs(i,25)*60;EB(x,y,10,6,vc(V1,.1))});
  if(q.lp>.1)Z(rd(700*q.lp),i=>P(hs(i,26)*PT,b-22+hs(i,27)*84,['#ffd890','#ffc060','#fff0c8','#f08a6a'][i%4]));
  Z(30,i=>{const fr=i%2,x=rd(i*PT/30+hs(i,1)*10-6),w=13+fl(hs(i,2)*12),h=rd((26+hs(i,3)*46+16*max(0,sin(i*.42)))*k*(fr?.8:1)),y=b-h+(fr?6:0),e=fr?0:.14,c=vc([LA,'#c47c58','#a85c46','#d8b898','#b87058'][fl(hs(i,4)*5)],e),s=mix(c,q.pj,.28);
   F([-PT,0,PT],d=>{const X=x+d;if(X>PT||X+w<0)return;R(X,y,w,h+30,c);R(X+w-4,y,4,h+30,s);R(X+3,y-4,6,4,s);if(i%3===0)R(X+5,y-10,1,6,s);if(i%4===1)R(X+w-9,y-5,5,5,vc('#e8e0d0',e));
    for(let j=0;j<h/5-1;j++){R(X,y+j*5,w,1,vc('#ead8bc',e));for(let a=0;a<(w-5)/4;a++){const n=hs(i*7+a,j+40)<q.lp;R(X+1+a*4,y+2+j*5,2,2,n?(hs(a,i+j)>.7?'#fff0c8':LU):mix(s,q.pj,.3))}if(i%3===1)R(X-1,y+4+j*5,5,1,vc(BC,e))}})})});
const PCe=560,centro=q=>draw(PCe,170,()=>{const b=120,no=q.lp>.5,vc=c=>mix(c,q.ve,q.vk*.72),mo=c=>no?mix(mix(c,q.ve,.3),'#c08850',.22):vc(c),bl=mo('#f0dcb8'),so=mix(bl,q.pj,.32),pi=mo(PI1),ps=mix(pi,q.pj,.3),u=q.lp>.2?LU:mix(so,q.pj,.35),te=vc(TE),rs=mo('#c89880');
  Z(44,i=>{const x=rd(i*PCe/44),w=12+fl(hs(i,5)*10),h=16+hs(i,6)*20,c=vc([BC,'#e8c8a0',LA,'#d8b8a0'][fl(hs(i,7)*4)]);F([-PCe,0],d=>{const X=x+d;R(X,b-h,w,90,c);R(X+w-3,b-h,3,90,mix(c,q.pj,.25));if(i%3===0)pg(te,X-1,b-h,X+3,b-h-5,X+w-3,b-h-5,X+w+1,b-h);else R(X-1,b-h-1,w+2,2,vc(ZZ));if(i%5===2)R(X+3,b-h-6,5,5,vc('#8a96a8'));Z(3,a=>Z(3,j=>R(X+2+a*4,b-h+5+j*7,2,3,hs(i+a,j+9)<q.lp*.9?LU:mix(c,q.pj,.42))))})});
  // la Catedral: cúpula grande con torrecitas y dos campanarios
  {const x=84,cl=mix(bl,'#fff8e0',.35),lo=no?LU:so,cup=(X,Y,r,al)=>{for(let j=0;j<al;j++){const m=r*sqrt(1-(j/(al+.4))**2);R(X-m,Y-j-1,m*2,1,bl);R(X+m*.35,Y-j-1,m*.65,1,so);if(r>8)F([-.72,-.3,.12],k=>P(X+m*k,Y-j-1,k>0?so:cl))}};
   R(x-36,b-34,72,60,bl);R(x+26,b-34,10,60,so);R(x-37,b-36,74,3,cl);F([-24,-8,8],a=>{R(x+a,b-26,8,20,lo);R(x+a+3,b-26,2,20,u)});
   F([-28,28],X=>{R(x+X-7,b-60,14,26,bl);R(x+X+3,b-60,4,26,so);R(x+X-8,b-61,16,2,cl);R(x+X-8,b-46,16,1,so);R(x+X-3,b-56,5,8,u);cup(x+X,b-61,6,7);R(x+X,b-73,1,5,bl)});
   R(x-17,b-52,34,18,bl);R(x+8,b-52,9,18,so);Z(5,i=>{R(x-14+i*6,b-49,4,11,u);R(x-15+i*6,b-50,1,12,cl)});R(x-19,b-54,38,3,cl);R(x-19,b-51,38,1,so);cup(x,b-54,17,23);F([-18,18],a=>{R(x+a-3,b-62,6,9,bl);R(x+a+1,b-62,2,9,so);cup(x+a,b-62,3,4);P(x+a,b-67,bl)});R(x-3,b-85,7,8,bl);R(x-1,b-83,2,5,u);cup(x+.5,b-85,4,4);R(x,b-96,1,7,cl);R(x-1,b-94,3,1,cl)}
  // los Capuchinos: neogótica, rayada, una torre con aguja y la otra sin
  {const x=262;R(x-20,b-52,42,80,rs);for(let j=0;j<74;j+=5)R(x-20,b-50+j,42,2,mo('#ecd8b4'));pg(rs,x-9,b-52,x+1,b-68,x+11,b-52);EB(x-4,b-46,11,11,u);F([-24,14],a=>{R(x+a,b-72,14,100,rs);for(let j=0;j<96;j+=5)R(x+a,b-70+j,14,2,mo('#ecd8b4'));R(x+a+10,b-72,4,100,mix(rs,q.pj,.3));R(x+a+5,b-64,4,11,u);F([0,5,11],m=>R(x+a+m,b-76,3,4,rs))});pg(vc('#8a7a88'),x-24,b-72,x-17,b-108,x-10,b-72);R(x-17,b-113,1,6,ps)}
  // la Compañía: piedra desnuda, dos torres bajas; y el Monserrat con su reloj
  {const x=404;pg(pi,x-18,b-34,x+2,b-46,x+22,b-34);R(x-18,b-34,40,60,pi);F([-28,16],a=>{R(x+a,b-52,16,80,pi);R(x+a+11,b-52,5,80,ps);R(x+a+5,b-46,5,9,u);pg(ps,x+a-1,b-52,x+a+8,b-64,x+a+17,b-52)});Z(60,i=>R(x-26+hs(i,8)*54,b-32+hs(i,9)*50,3,1,ps));
   const m=470;R(m-7,b-74,15,100,bl);R(m+4,b-74,4,100,so);EB(m-4,b-68,9,9,vc(ZZ));R(m,b-66,1,4,ps);R(m-8,b-76,17,2,vc(ZZ));pg(te,m-7,b-76,m+1,b-94,m+8,b-76);R(m+1,b-99,1,6,ps)}
  R(0,b+24,PCe,40,mix(q.ar[0],q.ve,.15))});
const PA=400,arboles=q=>draw(PA,150,()=>{ // las copas de las tipas, con su flor amarilla
  R(0,44,PA,106,q.ar[0]);const B=[];Z(24,i=>B.push([i*PA/24+hs(i,50)*8,28+7*sin(i*2.1)+hs(i,51)*5,15+hs(i,53)*7]));Z(20,i=>B.push([i*PA/20+hs(i,54)*8,46+5*sin(i*2.7),13+hs(i,55)*5]));
  F(B,([x,y,r],n)=>F([-PA,0,PA],d=>{if(x+d<-30||x+d>PA+30)return;EB(x+d-r,y-r*.7,r*2,r*1.5,q.ar[0]);Z(rd(r*1.9),i=>{const a=hs(i,n+60)*2*PI,m=sqrt(hs(i,n+110)),X=x+d+cos(a)*m*r*.95,Y=y+sin(a)*m*r*.68,v=sin(a)*m+cos(a)*m*.35;EB(X-3,Y-2,5+i%3,3+i%2,q.ar[v>.3?0:v>-.35?1:2]);if(i%6===0)R(X,Y-1,2,1,mix(FA,q.ve,q.vk*.8))})}))});
const cerros=q=>draw(500,60,()=>{for(let x=0;x<500;x++){const a=x*PI/250,h=10+4*sin(a*2+1)+2.5*sin(a*5)+1.2*sin(a*13),z=q.ci[q.ci.length-1];R(x,30-h,1,40,mix(q.ce,z,.45));R(x,24-2*sin(a*3)-1.5*sin(a*9+2),1,40,mix(q.lj,z,.25))}});
const nube=(x,y,w,q,n)=>{Z(n,j=>{const u=j/(n-1||1),a=rd(w*.34*(1-u)**1.5+(j%2)*4),b=rd(w*.3*(1-u)+(j%3)*3);R(x+a,y+j*3,w-a-b,3,q.n[u<.55?0:1]);R(x+a+4,y+j*3-1,(w-a-b)*.4,1,q.n[0])});R(x+w*.12,y+n*3,w*.66,1,q.n[2])};
const PN=540,nubes=(q,h,i2)=>draw(PN,h+20,()=>{const v=h>150;
  if(i2===3){Z(v?170:80,i=>{const y=hs(i,62)**1.3*h*.9;P(hs(i,61)*PN,y,i%4?'#a8a4d8':'#fff4dc')});Z(v?12:6,i=>{const x=hs(i,64)*PN,y=hs(i,65)*h*.6;R(x-1,y,3,1,'#d8d4f4');R(x,y-1,1,3,'#d8d4f4')}); // la Cruz del Sur, dos veces por vuelta
    F([60,330],a=>F([[0,-9],[1,9],[-6,1],[7,-1],[3,3]],([x,y],i)=>{const X=a+x,Y=(v?h*.24:26)+y;P(X,Y,'#ffffff');if(i<4)F([[-1,0],[1,0],[0,-1],[0,1]],([m,n])=>P(X+m,Y+n,'#b8b4e8'))}))}
  Z(v?13:6,i=>{if(i2===3&&i%2)return;const x=rd((i*211+hs(i,2)*50)%PN),y=rd(8+(i+.4)/(v?13:6)*(h-44)),w=rd(28+hs(i,3)*46);F([-PN,0,PN],d=>nube(x+d,y,w,q,2+i%3))})});
const VU=['#..#..|.##...|..####|...##.','......|####..|..####|.#.##.'],vuela=(f,c)=>memo('v'+f+c,()=>draw(6,4,()=>VU[f].split('|').forEach((l,y)=>[...l].forEach((q,x)=>{if(q==='#')P(x,y,c)}))));
let va=0,uu=-1e9,tt=0;
CBA.lejos=(F0,u,av)=>{
  const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t; // que la luz no salte
  const alto=H>W?1:0,k=clamp((va-.08)/.74,0,1)*3,a=min(2,fl(k)),e=k-a,id=W+'x'+H,hz=F0-62-alto*26,h0=GY-62-alto*26,baja=clamp((va-.6)/.35,0,1);
  const capa=(n,f)=>HORA.map((q,i)=>memo('l'+n+i+id,()=>f(q,i)));
  const pone=(c,Q,off,y,cruza)=>{const x0=-((rd(off)%Q+Q)%Q);for(const [cv,al] of [[c[a],cruza?1-e:1],[c[a+1],e]]){if(al<=0||(cv===c[a]&&e===1))continue;g.globalAlpha=al;for(let x=x0;x<W;x+=Q)D(cv,x,y)}g.globalAlpha=1};
  pone(capa('cielo',q=>draw(W,H,()=>{GRAD(0,0,W,h0+4,q.ci,q.ci.length*4);R(0,h0+4,W,H,q.ci[q.ci.length-1])})),W,0,0);
  const s=clamp(va/.74,0,1),sx=rd(W*(.24+.5*s)),sy=rd(hz-6-sin(PI*(.32+.68*s))*h0*.68); // el sol sube, dora la siesta y se va
  pone(capa('sol',q=>draw(100,100,()=>{F([[46,0],[32,0],[21,1]],([m,c])=>EB(50-m,50-m,m*2,m*2,q.so[c]));EB(38,38,24,24,q.so[2])})),1e4,50-sx,sy-50,1);
  pone(capa('nubes',(q,i)=>nubes(q,h0,i)),PN,u*.02+t*1.5,hz-h0-6,1);
  const luna=memo('luna',()=>draw(64,64,()=>{EB(0,0,64,64,'#fff0c812');EB(12,12,40,40,'#fff0c820');EB(20,20,24,24,'#fff4d8');EB(33,24,5,4,'#e4d4bc');EB(25,31,6,5,'#e4d4bc');EB(34,34,4,4,'#ecdcc4')})),lu=clamp((va-.68)/.24,0,1);if(lu>0)D(luna,W*(alto?.7:.84)-32,h0-(h0*(alto?.62:.7))*lu-26+(F0-GY));
  pone(capa('cerros',cerros),500,u*.03,hz-26);
  pone(capa('torres',q=>torres(q,alto?1.45:1)),PT,u*.07+90,hz-104+baja*8+alto*12);
  if(k>2.2)for(let i=0;i<3;i++){const x=((i*211+60-u*.07)%PT+PT)%PT;if(x<W&&sin(t*2+i*2)>.2)R(x,hz-66-i*8,1,1,'#ff6a5a')}
  pone(capa('centro',centro),PCe,u*.14,hz-82+baja*24+alto*20);
  pone(capa('arboles',arboles),PA,u*.3,F0-46+baja*22);
  for(const c of ['#3f8a50','#4a3a6a']){vuela(0,c);vuela(1,c)} // horneadas de entrada
  if(k<2.6)for(let i=0;i<(alto?9:6);i++){const v=16+(i%3)*2,m=((t*v+i*i*9+fl(i/3)*140)%(W+60))-30,y=(alto?h0*(.2+.22*fl(i/3)):22+fl(i/3)*18)+(i%3)*6+sin(t*1.3+i)*4;D(vuela(sin(t*9+i*2)>0?1:0,k<1.7?'#3f8a50':'#4a3a6a'),m,y)} // cotorras; de tarde, golondrinas
  else{const m=(t*11)%(W+80)-40,y=alto?h0*.38:30;R(m,y,7,1,'#c8c8e8');R(m+3,y-1,2,3,'#a8a8d0');if(sin(t*6)>0)P(m+8,y,'#ff7060');else P(m-1,y,'#ffffff')}
};

/* ---------- vecinos y cosas ---------- */
// gente sin contorno: x centro, y pies. esp: de espaldas
const gente=(x,y,o={})=>{const d=o.d||1,n=o.ch?1:0,al=n?15:21,s=o.sk||SKINS[1],T=y-al,top=o.top||AZ,bot=o.bot||'#5a5a80',pe=o.pelo||'#4a3438',G=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,T+b,w,h,c),py=al-(n?5:7),hh=n?7:8,z='#5a4a58';
  if(o.sit){G(-2,py-1,8,3,bot);G(4,py+1,2,o.sit,bot);G(4,py+o.sit,3,1,z)}else if(!o.busto){const p=o.paso||0;G(-2-p,py,2,al-py,n?s:bot);G(1+p,py,2,al-py,sh(n?s:bot,.12));G(-2-p,al-1,3,1,z);G(1+p,al-1,3,1,z)}
  if(o.falda)PG([[x-3,T+py-2],[x+4,T+py-2],[x+5,T+py+3],[x-4,T+py+3]],o.falda);G(-3,hh-1,7,py-hh+1,top);G(-3,hh-1,1,py-hh+1,sh(top,.3));if(o.del)G(-1,hh,5,py-hh+3,o.del);if(o.moch){G(-6,hh,3,6,o.moch);G(-6,hh+1,3,1,lt(o.moch,.4))}
  EB(x-4,T,9,hh+1,s);if(o.esp){EB(x-4,T-1,9,hh,pe);if(o.largo)G(-3,3,7,7,pe)}else{G(-3,0,7,2,pe);G(-4,1,3,o.largo?9:4,pe);P(x+d,T+4,INK);P(x+d*3,T+4,INK);G(1,6,2,1,'#b8604c')}if(o.rod)EB(x-d*2-2,T-4,6,5,pe);if(o.big)G(0,5,5,1,pe);
  if(o.boina){G(-4,-1,9,3,o.boina);G(3,1,3,1,sh(o.boina,.3))}
  (o.br||[[-4,al*.62],[4,al*.62]]).forEach((m,i)=>{L(x+(i?3:-3),T+hh,x+m[0],T+m[1],sh(top,i?.05:.25),2);R(x+m[0],T+m[1],2,2,s)})};
// michi parado o sentado, como persona
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GAT[0],cl=lt(c,.45),co=sh(c,.35),h=o.sit?16:20,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
  if(o.sit){EB(x-5,y-9,12,9,c);if(!o.esp){R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
  R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,lt(top,.4));else if(!o.esp)EB(x-1,T+10,5,6,cl);
  pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);if(!o.esp){P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0')}EB(x-7,T,15,11,c);R(x-1,T,1,3,co);R(x+1,T,1,2,co);
  if(!o.esp){const e=x+d*2;EB(e-3,T+6,7,4,cl);if(o.z){R(e-4,T+5,3,1,INK);R(e+2,T+5,3,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co)}
  if(o.gorra){R(x-5,T-1,10,3,o.gorra);R(x+d*4-(d<0?4:0),T+1,5,1,sh(o.gorra,.3))}
  (o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,c)=>{const s=sh(c,.3);EB(x-8,y-7,16,8,c);EB(x-2,y-6,9,6,lt(c,.12));R(x-1,y-7,1,3,s);R(x+2,y-7,1,3,s);tl(s,2,x+7,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);F([-9,-4],a=>{P(x+a,y-4,INK);P(x+a+1,y-3,INK);P(x+a+2,y-4,INK)})};
const mate=(x,y)=>{EB(x-2,y-4,5,5,'#8a4a34');R(x-1,y-5,3,1,'#c8c8d0');L(x+1,y-5,x+3,y-8,'#d8d8e4')};
const cart=(s,x,y,c,f=BC,k=1)=>{const w=tw(s,k)+8,a=rd(x-w/2);R(a-1,y-1,w+2,5*k+8,dk(c,.35));R(a,y,w,5*k+6,c);R(a+1,y+1,w-2,1,lt(c,.3));txt(s,x,y+3,f,k,.5)};
const maceta=(x,y,c=TE,f=RJ)=>{EB(x-5,y-13,11,8,V1);Z(8,i=>R(x-4+hs(i,x)*8,y-13+hs(i,x+1)*7,2,2,i%3?f:lt(f,.4)));pg(c,x-4,y-6,x+5,y-6,x+3,y,x-2,y);R(x-5,y-7,11,2,lt(c,.25))};
const vent=(x,y,w,h,o={})=>{R(x-2,y-2,w+4,h+4,ZZ);R(x,y,w,h,o.luz?LU:'#6a8ca4');if(!o.luz)pg('#94b4c0',x+1,y+h,x+w*.6,y,x+w-1,y,x+w*.4,y+h);R(x+w/2-.5,y,1,h,ZZ);R(x,y+h*.35,w,1,ZZ);if(o.p)F([x-6,x+w+1],a=>{R(a,y-1,5,h+1,o.p);for(let j=1;j<h;j+=2)R(a+1,y+j,3,1,dk(o.p,.2))});R(x-3,y+h+1,w+6,2,ZZ);R(x-3,y+h+3,w+6,1,sh(PI1,.3))};
const farola=(x,y,h,luz)=>{const c=HI;R(x-3,y-3,7,3,c);R(x-2,y-6,5,3,c);R(x,y-h,1,h,c);R(x+1,y-h,1,h,lt(c,.2));if(luz)F([[17,'16'],[11,'24'],[7,'48']],([r,a])=>EB(x-r,y-h-5-r,r*2+1,r*2+1,'#ffe49a'+a));EB(x-4,y-h-9,9,9,luz?'#fff0b8':'#f4f4ec');EB(x-3,y-h-8,4,4,'#ffffff');R(x-2,y-h-1,5,2,c);R(x-1,y-h-11,3,2,c)};
const piedra=(x,y,w,h,c=PI1,s=0)=>{R(x,y,w,h,sh(c,.34));for(let j=0,r=0;j<h;r++){const a=4+fl(hs(r,s+1)*3);for(let i=-fl(hs(r,s+2)*8),n=0;i<w;n++){const b=6+fl(hs(n,r+s)*8),q=max(0,i),m=min(w,i+b-1)-q,k=hs(n+r*3,s+4),cc=k>.72?lt(c,.24):k<.3?sh(c,.13):c;if(m>0){R(x+q,y+j,m,min(a-1,h-j),cc);if(m>3)R(x+q+1,y+j,m-2,1,lt(cc,.22))}i+=b}j+=a}};

/* ---------- canada: La Cañada a la mañana. El arroyo se va en curva entre muros de calicanto, bajo un techo de tipas en flor ---------- */
const copa=(l,s,aire=0)=>{const C=['#3a7056',V1,'#649a58','#8ab862','#b4cc74'].map(c=>mix(c,'#b8dcc8',aire));
  F(l,([x,y,r])=>EB(x-r,y-r*.62,r*2,r*1.3,C[0]));F(l,([x,y,r],n)=>Z(rd(r*r*.3),i=>{const a=hs(i,n+s)*2*PI,m=sqrt(hs(i,n+s+30)),X=x+cos(a)*m*r,Y=y+sin(a)*m*r*.6,v=(Y-y)/r*1.1+(X-x)/r*.35+hs(i,n+s+60)*.3-.15,c=v>.38?0:v>.12?1:v>-.18?2:v>-.44?3:4;EB(X-3,Y-2,6+i%3,3+i%2,C[c])}));
  F(l,([x,y,r],n)=>Z(rd(r*r*.055),i=>{const a=hs(i,n+s+90)*2*PI,m=sqrt(hs(i,n+s+91));R(x+cos(a)*m*r,y+sin(a)*m*r*.58,2,i%3?1:2,mix(i%4?FA:'#fff0a0','#d8ecd0',aire))}))};
const tronco=(x,y)=>{const c='#7a6660',s='#5c4e58';pg(c,x-9,y,x-5,y-16,x-6,y-50,x+4,y-50,x+6,y-16,x+11,y);pg(s,x+2,y,x+1,y-16,x,y-50,x+4,y-50,x+6,y-16,x+11,y);tl(c,7,x-1,y-48,x-10,y-74,x-24,y-98);tl(s,6,x+1,y-48,x+13,y-76,x+30,y-94);tl(c,4,x,y-52,x+3,y-78,x-2,y-104);tl(c,3,x+13,y-76,x+15,y-100);tl(s,3,x-10,y-74,x-8,y-98);Z(20,i=>R(x-6+hs(i,x)*9,y-4-i*2.4,1,3+i%3,i%2?s:lt(c,.2)))};
const log1=v=>v*(1.6+v*1.5); // hileras de piedra que se achican
const curva=v=>206+34*v*sin(v*2.6+.2),ancho=v=>9+49*(1-v)**1.5; // eje y medio ancho del arroyo en perspectiva (v: 0 cerca, 1 lejos)
const C1={w:400,
fondo(w){
  // casa vieja de dos pisos con balaustrada, a la izquierda
  R(0,-112,114,112,'#ecd4b0');Z(40,i=>R(4+hs(i,1)*100,-106+hs(i,2)*100,4+hs(i,3)*6,1,i%2?'#f6e6c8':'#dcbf9c'));R(0,-60,114,4,ZZ);R(0,-56,114,1,sh(PI1,.2));for(let y=-52;y<0;y+=7)R(0,y,114,1,'#d8bc98');F([0,54,107],x=>{R(x,-112,6,112,BC);R(x+5,-112,1,112,'#d0b494')});
  F([20,74],x=>{vent(x,-98,16,30,{p:'#5a8a7c'});R(x-8,-73,32,3,ZZ);for(let i=0;i<32;i+=3)R(x-8+i,-82,1,9,HI);R(x-8,-83,32,1,HI)});F([22,29,76,84],(x,i)=>EB(x,-88,7,7,i%2?V1:V2));R(68,-48,22,3,ZZ);R(70,-46,18,46,'#5a7c70');R(79,-46,1,46,'#3f5c58');R(72,-42,5,16,'#74988a');R(82,-42,5,16,'#74988a');R(94,-40,12,24,'#6a8ca4');R(92,-42,16,2,ZZ);R(92,-16,16,2,ZZ);
  // edificio de ladrillo de Nueva Córdoba, a la derecha: balcones con vida
  R(292,-148,108,148,LA);for(let y=-148;y<0;y+=3)Z(12,i=>R(293+i*9+(y%2?4:0),y,min(7,107-i*9-(y%2?4:0)),1,i%3?'#c47a58':'#a85c44'));R(394,-148,6,148,'#96543f');R(290,-151,110,4,BC);R(290,-147,110,1,sh(PI1,.3));R(352,-165,20,14,'#c8b8a8');R(352,-165,5,14,'#e4d8c8');R(350,-167,24,3,BC);R(384,-168,1,17,HI);R(381,-165,7,1,HI);
  F([-138,-100,-62],(y,j)=>{F([306,354],(x,i)=>{R(x,y,34,28,'#8a5448');R(x+2,y,30,27,(i+j)%3?'#7898a8':LU);pg((i+j)%3?'#a0bcc4':'#ffe8b8',x+3,y+27,x+16,y,x+26,y,x+13,y+27);R(x+16,y,2,27,BC);R(x-3,y+27,40,4,'#e0d0b4');R(x-3,y+30,40,1,sh(PI1,.3))})});
  gente(312,-35,{busto:1,top:'#7aa8a0',largo:1,br:[[-6,14],[7,9]]});mate(320,-45);dorm(334,-47,GAT[3]);F([311,380],x=>maceta(x,-35,TE,FA));
  F([-138,-100,-62],y=>F([303,351],x=>{for(let a=0;a<40;a+=3)R(x+a,y+16,1,11,'#5a5a70');R(x,y+15,40,1,'#5a5a70')}));
  R(296,-30,104,30,'#8a6458');R(300,-27,92,27,'#b8d0cc');R(292,-31,108,5,BC);
  // el túnel de tipas, cada vez más claro
  R(114,-100,178,100,'#d8ecc8');Z(9,i=>{const x=114+i*20,h=16+hs(i,9)*14;R(x,-54-h,19,h+2,['#ecdcb8','#e8d0b8','#f0e4c4','#dcccb4'][i%4]);R(x,-55-h,19,2,'#f8f0dc');R(x+3,-49-h+4,4,6,'#c4ccb8');R(x+11,-49-h+4,4,6,'#c4ccb8')});EB(168,-88,84,56,'#f4f6d8');
  Z(4,q=>{const k=3-q,v=.86-(3-k)*.22,a=.62-q*.13,cx=curva(v),r=ancho(v)+12+q*5,y=-54*v,c=mix(MD,'#d8ecd0',a);F([-1,1],s=>{const x=cx+s*r;tl(c,2+q,x,y,x-s*1,y-26-q*4,x-s*(9+q*5),y-42-q*6);tl(c,1+q,x,y-24-q*4,x+s*7,y-44-q*5)});copa([[cx-r-6,y-46-q*7,20+q*5],[cx+r+6,y-46-q*7,20+q*5],[cx,y-52-q*10,17+q*8]],q*9,a)});
  // veredas, muros curvos de piedra y agua que se aleja
  for(let y=0;y>=-54;y--){const v=-y/54,c=curva(v),a=ancho(v),f=v*.5,m=q=>mix(q,'#d8ecd0',f);R(114,y,178,1,m(rd(24*(1-v)**2)%2?'#e0cca4':'#d6c098'));R(c-a-13+v*6,y,a*2+26-v*12,1,m('#8cb46c'));R(c-a-4+v*2,y,a*2+9-v*4,1,m(ZZ));
    for(let x=rd(c-a);x<=c+a;x++){const u=(x-c)/a,z=(1-v)**1.5,n=abs(u)>.5?fl((abs(u)-.5)*a/(1.6+3.4*z)):0;let q;if(abs(u)>.5){const hi=(abs(u)-.5)*a%(1.6+3.4*z)<1,l=9*log1(v)+n*.5+(u>0?.3:0),h=hs(fl(l*3),n+(u>0?20:0)),jt=l*3-fl(l*3)<.14;q=u<0?(hi||jt?'#6a5c62':h>.6?'#a8927e':h>.25?'#94806e':'#867268'):(hi||jt?'#a08870':h>.6?'#f0d8b0':h>.25?'#dcc098':'#c8a884')}else{const r=sin(y*1.7+x*.13)+sin(x*.31+y*.6);q=abs(u)>.46?'#3f7c84':r>1.1?'#d0ecdc':r>.1?'#7cb8b0':'#5a9c9c'}P(x,y,m(q))}}
  Z(14,i=>{const a=(i-6.5)*30;for(let y=0;y>-54;y-=1){const v=-y/54,x=curva(v)+a*(1-v*.8);if(x>114&&x<292&&abs(x-curva(v))>ancho(v)+14-v*6)P(x,y,mix('#bca684','#d8ecd0',v*.5))}});F([.06,.17,.3,.45,.62,.82],v=>{const y=-54*v,c=curva(v),a=ancho(v)+14-v*6;R(114,y,c-a-114,1,mix('#bca684','#d8ecd0',v*.5));R(c+a,y,292-c-a,1,mix('#bca684','#d8ecd0',v*.5))});
  // vecinos chiquitos, farolitos y canteros en las dos orillas
  F([[.3,-1,RJ],[.62,-1,'#e8b050'],[.5,1,'#5a94b0'],[.24,1,'#8a78b0'],[.78,1,RJ]],([v,s,c],i)=>{const y=-54*v,x=curva(v)+s*(ancho(v)+20-v*8),e=1-v*.5,q=k=>mix(k,'#d8ecd0',v*.4);R(x-2,y-9*e,2,9*e,q('#6a6080'));R(x+1,y-9*e,2,9*e,q('#6a6080'));R(x-2,y-16*e,5,8*e,q(c));R(x-1,y-21*e,4,5*e,q(SKINS[i%5]));R(x-1,y-21*e,4,1.6,q('#4a3438'))});
  F([[.42,-1],[.7,1],[.12,1]],([v,s])=>{const y=-54*v,x=curva(v)+s*(ancho(v)+9-v*4),q=k=>mix(k,'#d8ecd0',v*.5);R(x,y-26+v*14,1,26-v*14,q(HI));EB(x-2,y-30+v*14,5,5,q(ZZ))});
  Z(26,i=>{const v=hs(i,11)*.8;P(curva(v)+(hs(i,12)-.5)*ancho(v),-54*v,FA)});F([[.2,1],[.36,-1],[.62,1]],([v,s])=>{const x=curva(v)+s*ancho(v)*.8;EB(x-5,-54*v-3,9,5,V2);EB(x-3,-54*v,6,5,V1)});
  // puentecito de arco
  {const v=.44,y=-54*v,c=curva(v),a=ancho(v);for(let x=rd(c-a-9);x<=c+a+9;x++){const u=(x-c)/(a+9),q=abs(x-c)<a*.8?rd(10*sqrt(1-((x-c)/(a*.8))**2)):-3,Y=rd(y-14+3*u*u);R(x,Y,1,max(2,y+4-q-Y),(x+fl(Y/3))%6?'#d4be9c':'#b8a084');R(x,Y,1,2,'#fff4dc');if(q>=0)P(x,y+3-q,'#9c866c')}R(c-1,y-13,3,2,'#ecd8b4')}
  // los dos troncos grandes y el techo de hojas
  tronco(122,0);tronco(292,0);
  {const l=[];Z(17,i=>l.push([8+i*24,-122+7*sin(i*1.9),25+hs(i,7)*5]));Z(13,i=>l.push([10+i*32,-100+6*sin(i*2.7)-(i>3&&i<8?6:0),16+hs(i,8)*5]));copa(l,40)}
  // rayos de sol entre las hojas
  F([[150,14],[196,9],[238,16],[60,9]],([x,n])=>pg('#fff8d026',x,-94,x+n,-94,x+n-34,0,x-38,0));
  // nido de hornero en la rama
  EB(133,-82,10,9,'#c09068');EB(134,-82,7,4,'#d8b08c');EB(138,-79,4,5,'#5a4048');
  // kiosco de diarios
  R(6,-42,54,42,'#4a8068');R(6,-42,54,1,'#7ab090');R(9,-34,48,20,'#33524c');Z(7,i=>{const x=10+i*7;if(i===2||i===3)return;R(x,-33,6,8,[RJ,BC,FA,'#7ab0c8','#e8a0b0'][i%5]);R(x+1,-31,4,1,'#5a5070');R(x+1,-29,3,3,['#fff0d0',AZ,V1][i%3]);R(x,-23,6,8,[BC,'#a8c8d8','#e8b070'][i%3]);R(x+1,-21,4,1,'#8a6070')});R(7,-13,52,2,BC);Z(8,i=>{R(8+i*6,-11,5,7,['#ece4d4','#e8c890','#d8a0a0','#a8c4c8'][i%4]);R(9+i*6,-9,3,1,'#7a7088')});R(3,-46,60,5,'#2f5c4c');cart('DIARIOS',33,-57,RJ);R(58,-41,2,41,'#33604e');
  // banco de plaza y bici contra el farol
  F([72,104],x=>R(x,-8,2,8,HI));R(69,-10,40,2,'#a8765a');R(69,-17,40,2,'#a8765a');R(69,-14,40,2,'#94664e');F([72,104],x=>R(x,-18,1,9,HI));
  farola(388,0,52);
  F([262,281],x=>{EB(x-6,-12,13,13,HI);EB(x-5,-11,11,11,'#d4c8a0');L(x-5,-6,x+4,-6,'#9a94a0');L(x,-11,x,-1,'#9a94a0')});tl('#2f8a9c',2,263,-6,268,-14,278,-14,272,-5,263,-6);tl('#2f8a9c',1,268,-14,272,-5);L(281,-6,277,-18,'#2f8a9c',1);R(274,-19,5,2,HI);R(265,-16,6,2,'#6a4048');R(280,-17,7,5,'#c8965a');R(280,-15,7,1,'#a8764a');F([[281,-19],[284,-19]],([x,y])=>EB(x,y,3,3,FA)); // bici con canasto de flores
  encima(()=>{R(-24,-160,w+48,170,'#dcecf018');F([30,22,14,8],q=>R(-24,-q,w+48,q,'#fff4dc10'))});
},
piso(w,h){const c=206,a=52; // vereda, tierra con raíces y, en el medio, el puente con el arroyo en corte
  R(0,0,w,h,'#7c6058');for(let y=10;y<h;y++)for(let x=0;x<w;x+=2){const v=y+4*sin(x*.03)+2*sin(x*.11);R(x,y,2,1,v<34?'#94735e':v<62?'#836455':v<92?'#705452':'#5e484c')}
  Z(210,i=>{const x=hs(i,1)*w,y=14+hs(i,2)*(h-16);if(i%3)R(x,y,3+hs(i,3)*5,1,i%2?'#a8866c60':'#5a445060');else{EB(x,y,5+i%4,3+i%3,'#b09a82');R(x+1,y,3,1,'#ccb89c')}});
  F([[122,1],[292,3],[122,5],[292,7]],([x,s])=>Z(4,i=>{const d=(i-1.5)*14+(hs(i,s)-.5)*12;if(x===122&&d>14||x===292&&d<-14)return;tl('#5e4a4c',i%2?2:3,x+d*.2,8,x+d*.6,20+i*4,x+d,38+hs(i,s+1)*30);tl('#5e4a4c',1,x+d*.6,20+i*4,x+d*1.5,34+i*5)}));
  // el arroyo
  piedra(c-a-13,9,a*2+27,72,PI1,3);
  for(let x=c-a;x<=c+a;x++){const u=(x-c)/a,T=rd(24-13*sqrt(max(0,1-u*u)));R(x,T-3,1,3,(x+T)%7?'#dcc6a0':'#a08870');R(x,T,1,25-T,abs(u)>.75?'#5c6c70':'#7c9890')}
  for(let x=c-a+8;x<c+a-8;x++){const u=(x-c)/(a-8),T=rd(23-9*sqrt(max(0,1-u*u)));R(x,T,1,24-T,'#c4dcbc')}Z(9,i=>EB(c-40+i*9,16+i%2+abs(i-4)*.9,11,7,i%2?'#98bc88':'#a8c894'));
  for(let y=24;y<72;y++)R(c-a,y,a*2+1,1,mix('#6cb0a8','#34687c',clamp((y-24)/42,0,1)));R(c-a,24,a*2+1,1,'#e4f8e4');for(let x=c-a;x<c+a-2;x+=2)if(hs(x,3)>.4)R(x,26+(x>>2)%2,3,1,'#a8dccc');Z(34,i=>R(c-a+hs(i,14)*(a*2-10),29+hs(i,15)*36,4+hs(i,16)*6,1,i%2?'#8cc8bc70':'#2c5c7450'));
  Z(24,i=>{const x=c-a+hs(i,17)*(a*2-8);EB(x,64+hs(i,18)*6,9,7,['#b8a488','#9c8c7c','#d0bc98','#8a8078'][i%4]);R(x+2,65+hs(i,18)*6,4,1,'#e0d0b0')});R(c-a,73,a*2+1,2,'#6a5c5c');Z(5,i=>tl('#5a9468',1,c-44+i*22,66,c-45+i*22+(i%2?3:-2),58,c-43+i*22,51));
  // la cuevita del ratón lector y la de las papas del vecino
  EB(28,50,60,36,'#4a3a48');EB(30,52,56,32,'#5c4850');R(36,78,44,3,'#a8806a');EB(42,70,14,9,'#a89cac');EB(39,66,6,6,'#c4b8c8');EB(46,66,5,6,'#c4b8c8');P(42,73,INK);P(39,75,'#e88a90');pg(ZZ,32,70,39,72,39,79,32,77);R(62,69,14,9,'#c87058');R(64,65,10,4,'#d8b890');EB(61,54,14,12,'#ffe08a40');R(67,60,2,5,'#d8c8a8');EB(65,55,6,6,'#fff0b0');
  R(306,50,94,9,'#8a94a0');R(306,51,94,2,'#b0bcc4');F([322,352,382],x=>R(x,48,4,13,'#747e90'));EB(306,48,6,13,'#747e90');txt('AGUA',338,63,'#a8bcc4');EB(320,82,60,34,'#4a3a48');Z(4,i=>EB(332+i*10,100-i%2*2,12,9,['#c88a58','#b87c50'][i%2]));EB(334,92,8,7,'#b8a0a0');P(336,95,INK);txt('Z',346,88,'#d8c8e0');
  // el borde por donde se corre y las baldosas de vainilla
  R(0,0,w,1,'#fffbea');R(0,1,w,1,'#ffeec8');R(0,2,w,1,'#c4a884');R(0,3,w,6,'#ccb088');for(let x=0;x<w;x+=8){R(x,3,7,5,x%24?'#ecd29c':'#e0c08c');R(x+3,3,1,5,'#d0b080')}R(0,8,w,1,'#9c8068');Z(30,i=>R(hs(i,19)*w,1+hs(i,20)*5,2,1,FA));
  F([154,161,248,256],(x,i)=>{EB(x-4,8,9,6,V1);Z(4,j=>R(x-3+j*2,12+j%2,1,4+hs(i,j)*9,j%2?V2:V1))})},
vivo(w,t){const q=fl(t*2)%2;
  D(memo('estu'+q,()=>draw(48,34,()=>{gente(14,32,{sit:5,top:'#e8a050',bot:'#4a6a98',pelo:'#5a3a34',largo:1,br:[[2,12],[7,q?11:14]]});gente(33,32,{d:-1,sit:5,top:'#8a78b0',bot:'#5a5a70',sk:SKINS[0],pelo:'#2f2a38',big:1,br:[[-3,14],[-7,q?14:12]]});if(q)mate(22,24);else mate(25,24);R(41,20,3,7,'#7ab0a0');R(41,19,3,1,ZZ);R(1,24,6,2,ZZ);R(1,26,6,1,AZ)})),66,-35);
  {const n=t%3<.5?1:0;D(memo('diar'+n,()=>draw(24,20,()=>{gente(12,24,{busto:1,top:'#c8b8a0',del:'#4a7a90',pelo:'#c8c0c0',big:1,boina:'#6a5a68',sk:SKINS[0],br:[[-6,15],[7,n?3:14]]});if(n)R(17,2,5,6,ZZ)})),19,-33)}
  // el vecino pasea al perro (o al revés)
  {const m=(t*18)%220,d=m<110?1:-1,x=178+(m<110?m:220-m),f=fl(t*5)%2;D(memo('vec'+d+f,()=>draw(46,26,()=>{const X=d>0?12:34,Y=X+d*20,c='#d8a468';gente(X,25,{d,paso:f,top:'#6a9c94',bot:'#8a7a68',pelo:'#d8d0c8',boina:'#8a6458',br:[[-4,13],[6,12]]});L(X+d*6,17,Y-d*3,17,RJ);EB(Y-6,14,13,8,c);R(Y-5+f,21,2,4,c);R(Y+3-f,21,2,4,sh(c));EB(Y+d*5-4,9,9,8,c);EB(Y+d*3-2,9,3,7,'#8a5a44');P(Y+d*7,12,INK);R(Y+d*9-1,14,2,2,INK);L(Y-d*6,15,Y-d*9,10+f*2,c,2)})),x-23,-25)}
  // el pescador que no pesca nada
  D(memo('pesc'+q,()=>draw(40,60,()=>{michi(12,20,{sit:1,c:GAT[3],gorra:'#4a7a90',z:!q,br:[[4,12],[8,12]]});L(20,13,33,5+q,'#8a5a44');R(33,5+q,1,43-q,'#e8f0e4');R(32,43,3,3,RJ)})),142,-20);
  {const n=t%2.4<.8?1:0;D(memo('horn'+n,()=>draw(9,7,()=>{EB(1,2,6,4,'#c88458');EB(4,n,4,4,'#d89468');P(6,1+n,INK);P(8,2+n,'#f0d080');R(0,3,2,1,'#a86444')})),139,-88)}
  // mojarritas y brillos del arroyo
  Z(4,i=>{const d=i%2?1:-1,m=(t*(9+i*3)+i*37)%86;D(memo('moj'+d,()=>draw(9,5,()=>{EB(1,0,7,4,'#e8f0dc');R(2,0,5,1,'#7a98a0');P(d>0?6:2,1,INK);R(d>0?0:7,1,2,3,'#c8d8c0')})),206+(d>0?-46+m:40-m)-4,29+i*8+sin(t*2+i)*1.5)});
  Z(5,i=>{const v=((t*.07+i*.2)%1),a=ancho(v);R(curva(v)-a*.4+hs(i,5)*a*.5,-54*v,max(2,6*(1-v)),1,'#f0fce8')});
  Z(12,i=>{const u=(t*(.11+hs(i,1)*.06)+hs(i,2))%1;R(hs(i,3)*w+sin(t*1.4+i*2)*7,-92+u*92,2,1+(fl(t*3+i)%2),i%3?FA:'#ffe890')}) // llueven florcitas
},
piezas:[{x:304,f:()=>S(74,54,()=>{const C=['#e8484c','#2f8ad0','#ffc83c','#3aa86a',BC,'#9a5ac8','#ff8a3c']; // puesto de libros usados
  R(37,2,37,52,'#8a5034');R(40,5,31,48,'#5a3030');F([5,21,37],y=>{let x=41;Z(9,i=>{const w=2+fl(hs(i,y)*3),h=10+fl(hs(i,y+1)*4);if(x+w<71){R(x,y+14-h,w,h,C[fl(hs(i,y+2)*7)]);R(x,y+16-h,w,1,'#ffffff90')}x+=w});R(40,y+14,31,2,'#c8844c')});R(36,0,38,4,'#c8844c');R(36,0,38,2,CREAM);
  R(1,30,36,24,'#a8643c');R(3,33,32,13,ZZ);txt('LIBROS',19,37,'#c03040',1,.5);R(4,48,30,6,'#6a3a30');Z(6,i=>R(5+i*5,49,4,5,C[i]));R(0,26,38,4,'#e09a54');R(0,26,38,1,CREAM);R(0,29,38,1,'#8a4a2c')}),pl:[[0,36,28],[37,74,54]]}],
obst:[
 {b:'st',x:70,f:()=>S(15,16,()=>{R(1,3,6,13,'#e83c44');R(1,3,2,13,'#ff8a80');R(6,3,1,13,'#a82038');R(1,8,6,2,ZZ);R(2,0,4,3,'#d8dce8');EB(8,7,7,9,'#9a4a24');EB(9,8,3,5,'#d07a44');R(9,6,5,2,'#e8ecf4');R(9,8,5,1,'#48b848');L(12,6,14,1,'#e8ecf4')})}, // termo y mate
 {b:'fl',v:56,n:2,fps:8,y:[7,9],amp:1,x:132,f:i=>S(21,14,()=>{const c='#38d048';EB(5,4,11,7,c);pg('#1f9c50',14,5,21,8,21,10,13,10);EB(0,2,9,9,c);EB(1,5,6,6,'#e4f0d8');R(3,4,2,2,INK);P(3,4,'#ffffff');EB(-1,5,4,4,'#ff9a2c');if(i)pg('#2470d0',7,6,14,6,15,0,11,0);else pg('#2470d0',7,6,15,6,14,13,10,12);R(8,6,6,1,'#a0f080')})}, // cotorra
 {b:'wk',v:30,n:2,fps:6,hb:[17,13],x:232,f:i=>S(24,18,()=>{const c='#ffc068';R(1,12,22,2,'#e8367c');R(0,11,3,2,'#e8367c');R(21,11,3,2,'#e8367c');R(1,12,22,1,'#ff9ac0');F([5,18],x=>{EB(x-2,14,5,4,'#38c8e0');P(x-1+i*2,15,ZZ)});EB(7,4,12,7,c);R(8,9,2,3,c);R(16,9-i*2,2,3,c);L(18,5,21,1+i*2,c,2);EB(2,0,10,10,c);EB(8,1,4,7,'#a85c34');EB(1,4,6,5,'#fff0d8');R(1,4,2,2,INK);R(5,3,1,2,INK);R(4,8,6,2,'#2f8ad0');P(3,8,'#f06a7a')})} // cuzquito en patineta
]};
CBA.esc.canada=C1;

/* ---------- faro: el Faro del Bicentenario de noche, en lo alto del Parque Sarmiento. Haz de luz, pochoclo, guitarreada y la ciudad encendida ---------- */
let FK=118;const YF=-64,FX=214,N1='#22284e',N2='#38406c',N3='#5a6290',HO='#c8cce0',NV=['#1e3448','#2a4a54','#3a6460','#5a8468'];
const noche=(n,w,h,f)=>memo(n,()=>draw(w,h,()=>{f();encima(()=>R(0,0,w,h,'#2c346c38'))}));
const pino=(x,y,h)=>{R(x-1,y-8,3,8,'#3c3450');for(let j=0;j<h-6;j++){const u=j/(h-6),m=1+(h*.24)*u*(.62+.38*((j%7)/6));R(x-m,y-h+j,m*2+1,1,NV[0]);R(x-m,y-h+j,m*.9,1,NV[1]);if(j%7>4)R(x-m,y-h+j,m*.6,1,NV[2])}};
const baranda=(x0,x1,y)=>{R(x0,y-4,x1-x0,4,'#7c84ac');for(let x=x0;x<x1;x+=6){R(x+1,y-13,3,9,HO);R(x+3,y-13,1,9,'#8a90b8');R(x,y-9,5,3,HO);R(x+3,y-9,2,3,'#8a90b8')}for(let x=x0;x<x1;x+=60){R(x,y-16,8,16,HO);R(x+6,y-16,2,16,'#8a90b8');R(x-1<x0?x0:x-1,y-18,10,3,'#f0ecf0')}R(x0,y-15,x1-x0,3,'#f0ecf0');R(x0,y-12,x1-x0,1,'#7c84ac')};
const banco=(x,y)=>{F([x+3,x+29],a=>R(a,y-7,3,7,'#6a7098'));R(x,y-9,35,3,HO);R(x,y-9,35,1,'#fff4e4')};
const F1={w:420,perfil:[[64,64,112,4]],
fondo(w){const py=x=>-rd(perfilE(F1,x));
  // la ladera del parque: coníferas y canteros en terrazas
  F([[20,-2,92],[48,-6,70],[74,-14,84],[100,-24,66],[126,-38,74],[150,-54,52]],([x,y,h])=>pino(x,y,h));
  for(let x=0;x<182;x++){const y=py(min(175,x+7));R(x,y-13-(fl(x/3)%2),1,16,NV[1]);P(x,y-13-(fl(x/3)%2),NV[3]);if(hs(x,1)>.5)P(x,y-11+hs(x,2)*8,NV[2])}
  Z(46,i=>{const x=4+i*3.7,y=py(min(175,x+7))-11+hs(i,3)*7;R(x,y,2,2,['#e88aa0','#f4c8c0','#d85a78','#f0d890'][i%4])});
  // muretes de la escalinata, con una luz en cada descanso
  for(let x=0;x<180;x++){const y=py(min(176,x+4));R(x,y-5,1,8,'#8a90b8');R(x,y-6,1,2,'#f0ecf0')}
  R(0,-22,13,22,HO);R(10,-22,3,22,'#8a90b8');R(0,-25,15,4,'#f0ecf0');farola(6,-24,38,1);farola(98,py(102)-5,38,1);
  // explanada: baranda y la vista libre
  R(176,YF-22,8,22,HO);R(182,YF-22,2,22,'#8a90b8');baranda(184,w,YF);
  // el faro: columna blanca altísima, tajo de luz, anillos y farol de vidrio
  {const y=YF,K=FK=H>W?118:88,z=y+118-K;EB(FX-60,z-152,120,70,'#fff0b80c');EB(FX-36,z-142,72,50,'#fff0b814');
   for(let j=0;j<K;j++){const m=5+3.4*(j/K)**1.4;R(FX-m,z-126+j,m*2,1,'#f4f0f4');R(FX+m*.3,z-126+j,m*.7,1,'#b4b8d8');R(FX+m*.72,z-126+j,m*.28+1,1,'#8a90bc');P(FX-m,z-126+j,'#ffffff')}
   for(let j=1;j<(K-6)/13;j++){R(FX-7,y-20-j*13,13,1,'#a8acd0');R(FX-3,y-18-j*13,2,8,LU);R(FX-3,y-18-j*13,2,1,'#fff8d8')}
   F([[-100,9],[-126,10]],([a,m])=>{R(FX-m,z+a,m*2,3,'#fffaf0');R(FX+m*.4,z+a,m*.6,3,'#a8acd0');R(FX-m,z+a+3,m*2,1,'#6a7098')});
   R(FX-6,z-138,12,12,'#fff0b0');R(FX-3,z-137,6,10,'#ffffff');F([-6,-1,5],a=>R(FX+a,z-138,1,12,'#7a80a8'));EB(FX-8,z-145,16,12,HO);R(FX-8,z-139,16,2,'#fffaf0');EB(FX+1,z-144,6,6,'#8a90bc');R(FX-.5,z-150,1,7,HO);
   F([[36,5],[30,10],[24,16]],([m,j])=>{R(FX-m,y-j,m*2,6,'#d4d6e8');R(FX+m*.5,y-j,m*.5,6,'#9ca2c8');R(FX-m,y-j,m*2,1,'#fffaf0')});R(FX-16,y-28,32,13,'#e8e6f0');R(FX+8,y-28,8,13,'#a8acd0');R(FX-17,y-30,34,3,'#fffaf0');R(FX-4,y-26,8,11,'#6a4a48');R(FX-3,y-25,6,10,LU);R(FX,y-25,1,10,'#c88a50');txt('1810 - 2010',FX,y-7,'#5a6290',1,.5)}
  // largavista, manta y canasta de la guitarreada, banco
  R(332,YF-3,56,3,RJ);Z(9,i=>R(334+i*6,YF-3,3,3,i%2?ZZ:'#e88a70'));
  encima(()=>{R(-24,-240,w+48,300,'#28305c30');F([[FX-60,120],[72,60]],([x,m])=>EB(x,(x>100?YF:-30)-26,m,40,'#ffe0a010'))});
  F([[6,-67],[98,py(102)-48]],([x,y])=>{EB(x-4,y-1,9,9,'#fff0b8')});for(let x=22;x<176;x+=21){const y=py(x+4)-3;R(x,y,3,2,'#ffe8a0');EB(x-6,y-5,15,12,'#ffe49a18')}for(let x=190;x<w;x+=60){R(x+13,YF-6,3,2,'#ffe8a0');EB(x+6,YF-10,17,11,'#ffe49a18')}
},
piso(w,h){sueloF(w,h);
  // la escalinata, por dentro: sillares grandes
  for(let j=0,r=0;12+j<h;j+=13,r++)for(let x=-(r%2)*13;x<176;x+=26){const a=max(0,x),n=min(176,x+25)-a;if(n<1)continue;const c=mix(['#7c80a4','#6c7098','#74789e'][fl(hs(x,r)*3)],'#262a50',clamp(j/110,0,.8));R(a,12+j,n,12,c);R(a,12+j,n,1,lt(c,.2));R(a,23+j,n+1,1,N1)}R(174,9,2,h,N1);
  // la sala de máquinas del faro, con su electricista de guardia
  R(180,13,74,54,'#8a90b0');R(183,14,68,50,'#4a3c50');R(183,14,68,1,'#2a2440');for(let y=18;y<60;y+=6)Z(6,i=>R(184+i*11+(y%4?5:0),y,9,1,'#5c4a5c'));R(183,58,68,6,'#7a6470');R(183,58,68,1,'#c8a890');
  EB(202,16,26,26,'#ffe49a30');R(214,14,1,6,INK);EB(211,19,8,8,'#fff4c0');
  R(187,30,22,28,'#6a7490');R(187,30,22,1,'#a8b0c8');F([[190,33],[198,33],[190,41],[198,41]],([x,y])=>{EB(x,y,7,7,ZZ);L(x+3,y+3,x+(y>40?5:2),y+1,RJ)});Z(5,i=>R(190+i*4,51,2,4,i%2?RJ:'#7ac08a'));
  michi(226,58,{c:GAT[0],top:'#4a7eb0',d:-1,gorra:FA,br:[[-10,10],[7,13]]});R(236,48,12,10,'#a8704c');R(236,48,12,1,'#d8a878');mate(241,47);R(241,36,1,1,N3);
  // la familia comadreja mirando su propia ciudad
  EB(316,46,74,38,N1);EB(319,49,68,33,'#3a3458');R(322,74,62,3,'#6a5870');Z(4,i=>{const x=334+i*11,y=74,k=i?0:2;EB(x-5,y-6-k,10,7+k,'#7a7488');EB(x-6,y-9-k,8,6,'#f0e8e0');P(x-4,y-7-k,INK);P(x-6,y-6-k,'#e88a90');EB(x-1,y-11-k,3,3,'#4a4058')});F([324,340,356,372],(x,i)=>{P(x+3,54,N3);EB(x+2,55,4,5,[LU,'#f08a7a','#8ac8b0'][i%3])});L(322,55,384,55,N3)},
vivo(w,t){const q=fl(t*2)%2,y=YF;
  // el haz: 16 poses en media vuelta
  {const n=fl(t*16/6)%16;const c=memo('haz'+n,()=>draw(420,90,()=>{const a=(n+.5)/16*PI,l=cos(a)*205,s=5+15*sin(a);F([-1,1],d=>{const X=210+l*d;Z(11,i=>{const v=1-i*.08;pg('#fff0b807',210,41,210+l*d*v,45-s*v,210+l*d*v,46+(s+4)*v,210,49)});pg('#fff4c820',210,43,210+l*d*.6,45-s*.25,210+l*d*.6,46+s*.25,210,47)});const r=6+13*sin(a)**6;EB(210-r*1.5,45-r*1.5,r*3,r*3,'#fff0b820');EB(210-r,45-r,r*2,r*2,'#fff8d850');EB(204,39,12,12,'#fffbe8')}));D(c,FX-210,y-177+118-FK)}
  // guitarreada: guitarra, bombo y palmas
  D(noche('guit'+q,64,30,()=>{gente(12,27,{sit:3,top:'#5ac0c8',bot:'#4a5a88',big:1,sk:SKINS[4],boina:'#e8705c',br:[[2,14],[9,q?11:13]]});EB(8,14,9,8,'#d8964c');EB(11,12,6,6,'#d8964c');P(13,16,INK);L(16,14,23,8,'#7a4a34',2);
    michi(33,29,{sit:1,c:GAT[2],top:null,br:[[-7,q?6:10],[7,q?10:6]]});EB(27,20,13,9,'#a86844');R(27,22,13,1,ZZ);
    gente(52,27,{d:-1,sit:3,top:'#e8a8b0',bot:'#6a5a8a',largo:1,sk:SKINS[0],pelo:'#7a4430',br:q?[[-6,10],[-4,10]]:[[-9,9],[3,10]]})}),333,y-30);
  Z(3,i=>{const u=(t*.35+i/3)%1;if(u<.92)D(memo('nota'+i%2,()=>draw(6,8,()=>{const c=i%2?'#ffd890':'#f8b0b8';R(3,0,1,6,c);EB(0,4,4,3,c);R(3,0,3,2,c)})),349+i*8+sin(t*2+i)*4,y-30-u*34)});
  // la familia que mira la ciudad y el nene del largavista
  D(noche('fam'+q,34,34,()=>{gente(8,33,{esp:1,top:'#5a94a8',br:[[-5,14],[7,14]]});gente(18,33,{esp:1,ch:1,top:FA,br:q?[[-4,3],[4,3]]:[[-4,9],[4,3]]});gente(27,33,{esp:1,largo:1,top:RJ,br:[[-6,14],[4,14]]})}),387,y-33);
  // el pochoclero y sus maíces saltarines
  D(noche('poch'+q,24,34,()=>gente(12,33,{top:ZZ,del:RJ,boina:RJ,big:1,br:[[-7,q?8:12],[7,q?12:9]]})),244-14,y-33);
  // subiendo de la mano, y bichitos de luz entre los pinos
  {const x=(t*9)%150+16,f=fl(t*5)%2,Y=-rd(perfilE(F1,x));D(noche('sube'+f,30,24,()=>{gente(9,23,{paso:f,top:'#a87ab8',falda:'#7a5a98',largo:1,br:[[-5,13],[8,13]]});gente(21,23,{ch:1,paso:f,top:'#f0a850',br:[[-5,8],[5,2+f]]})}),x-15,Y-23)}
  Z(9,i=>{if(sin(t*2.2+i*2.4)>-.1)R(10+i*18+sin(t*.8+i)*7,-rd(perfilE(F1,min(175,14+i*18)))-26-hs(i,4)*34+cos(t+i*2)*4,2,2,i%2?'#e8ff9a':'#fff0a0')})},
piezas:[{x:264,f:()=>S(66,56,()=>{ // carrito de pochoclo
  F([12,54],x=>{EB(x-8,40,16,16,'#d82c48');EB(x-6,42,12,12,'#ffd84a');EB(x-2,46,5,5,'#d82c48');R(x-6,48,12,1,'#d82c48');R(x,42,1,12,'#d82c48')});
  R(2,28,62,18,'#e8384c');R(2,44,62,2,'#a01c3c');Z(8,i=>R(4+i*8,33,4,11,CREAM));R(8,33,50,9,'#a01c3c');txt('POCHOCLO',33,35,'#ffe070',1,.5);
  R(33,4,31,22,'#ffe890');R(35,6,27,20,'#fff4c0');Z(38,i=>EB(35+hs(i,1)*23,25-hs(i,2)*9*(1-abs(i%9-4)/7)-4,5,5,i%3?'#fff8e0':'#ffd050'));EB(43,6,11,7,'#c8ccdc');R(47,3,2,4,'#8a90a8');F([33,62],x=>R(x,4,2,22,'#d82c48'));
  R(0,25,66,4,'#ff8a3c');R(0,25,66,2,CREAM);R(0,29,66,1,'#a01c3c');R(5,17,10,8,'#fff4e0');F([5,9,13],x=>R(x,17,2,8,'#e8384c'));EB(4,13,6,6,'#fff8e0');EB(8,12,6,7,'#ffe48a');R(20,19,7,6,'#38b0c0');R(20,19,7,1,'#b0f0f0');
  R(31,0,35,4,'#ff8a3c');R(31,0,35,2,CREAM);for(let i=0;i<7;i++)EB(31+i*5,2,5,5,i%2?'#e8384c':ZZ)}),pl:[[0,32,31],[31,66,56]]}],
obst:[
 {b:'st',x:236,f:()=>S(13,16,()=>{pg(ZZ,0,5,13,5,11,16,2,16);F([1,5,9],x=>R(x,5,2,11,'#ff3c50'));F([[0,2],[4,0],[8,2],[2,3],[6,3]],([x,y],i)=>EB(x,y,5,5,i%2?'#ffd040':'#fffbe8'))})}, // balde de pochoclo
 {b:'fl',v:50,n:2,fps:5,y:[7,9],amp:1,x:372,f:i=>S(24,15,()=>{pg('#ff4a78',0,7,8,0,8,7);pg('#ffd23c',8,0,16,7,8,7);pg('#38c8e8',0,7,8,7,8,14);pg('#58e070',8,7,16,7,8,14);EB(6,5,4,4,'#fffbe8');tl('#fffbe8',1,16,7,19,i?10:4,23,i?5:9);R(18,i?9:3,3,3,'#ff8a3c');R(21,i?5:8,3,3,'#c070ff')})}, // barrilete con luces
 {b:'rl',v:32,n:8,fps:10,x:118,f:i=>memo('pand',()=>giro(8,(u,v,r)=>{const d=sqrt(u*u+v*v),a=(Math.atan2(v,u)+PI)/(2*PI)*6;return d>5.2?(a-fl(a)<.42?'#ffe04a':'#e8304a'):(u>-1&&u<2&&v<-1)||(v>-2&&v<1&&u>-1&&u<4)?'#2f8ad0':v>3?'#e8d0a8':'#fff6e0'}))[i]} // pandereta que se escapó de la guitarreada
]};
const sueloF=(w,h)=>{R(0,0,w,h,'#2a2850');for(let y=9;y<h;y++)for(let x=0;x<w;x+=2){const v=y+3*sin(x*PI/60)+2*sin(x*PI/20);R(x,y,2,1,v<26?'#4c4870':v<60?'#403c64':v<96?'#343058':'#2a284e')}
  Z(rd(w*.5),i=>{const x=hs(i,31)*(w-8),y=14+hs(i,32)*(h-16);if(i%3)R(x,y,3+hs(i,33)*5,1,i%2?'#645c8480':'#24224a80');else{EB(x,y,5+i%4,3+i%3,'#6a6890');R(x+1,y,3,1,'#8a88ac')}});
  for(let j=0;j<2;j++)for(let i=-1;i<w/20;i++){const x=i*20+j*10,a=max(0,x);R(a,10+j*8,min(w,x+19)-a,7,['#6c7098','#626690','#747aa0'][fl(hs((i+99)%6,j)*3)]);R(a,10+j*8,min(w,x+19)-a,1,'#8a8eb4')}for(let x=0;x<w;x++)if(hs(fl(x/5),7)>.4)P(x,26+x%2,'#5a8468');
  for(let x=0;x<w;x++){const y=rd(100+2*sin(x*PI/30));R(x,y,1,3,x%20<2?'#8a8eb4':'#54507c');if(x%20===10)R(x-1,y+3,3,2,'#ffe8a0')}
  R(0,0,w,1,'#fff4dc');R(0,1,w,1,'#f0dcd0');R(0,2,w,1,'#9a94b8');R(0,3,w,6,'#5c628c');for(let x=0;x<w;x+=12){R(x,3,11,5,x%24?'#8a8eb4':'#7c80a8');R(x,3,11,1,'#a8acca')}for(let x=14;x<w;x+=30){R(x,4,4,2,'#ffe8a0');R(x-2,3,8,4,'#ffe49a30')}R(0,8,w,1,N1)};
CBA.esc.faro=F1;

/* ---------- cola: el mirador del parque; se repite cada 240 ---------- */
CBA.esc.cola={w:240,
fondo(w){baranda(0,w,0);F([30,150],x=>farola(x,0,50,1));banco(62,0);banco(182,0);
  R(124,-13,2,13,N2);R(121,-1,8,2,N2);pg('#8a90b8',118,-22,130,-18,130,-13,118,-17);R(129,-18,3,5,HO);F([[108,GAT[3]],[226,GAT[4]]],([x,c])=>dorm(x,-18,c));F([48,168],x=>maceta(x,0,'#a86a68','#e88aa0'));
  encima(()=>R(-24,-160,w+48,170,'#28305c30'));F([30,150],x=>{EB(x-4,-59,9,9,'#fff0b8');EB(x-22,-12,45,13,'#ffe49a18')});for(let x=0;x<w;x+=60){R(x+13,-6,3,2,'#ffe8a0');EB(x+6,-10,17,11,'#ffe49a18')}},
piso(w,h){sueloF(w,h);EB(84,40,62,34,N1);EB(87,43,56,29,'#3a3458');EB(100,58,20,12,'#7a7488');EB(95,60,12,9,'#f0e8e0');P(98,65,INK);P(95,66,'#e88a90');tl('#b8a0a8',1,119,66,126,68,130,64);txt('Z',112,50,N3);R(120,50,12,8,'#6a5870');R(121,51,10,6,LU)},
vivo(w,t){const q=fl(t*1.4)%2;
  D(noche('par'+q,36,30,()=>{gente(11,25,{esp:1,sit:0,busto:1,top:'#6a94b8',br:[[-4,14],[5,13]]});gente(21-q,25,{esp:1,busto:1,largo:1,top:'#c87a90',br:[[-5,13],[4,14]]})}),62,-31);
  D(noche('gats'+q,36,30,()=>{F([[9,GAT[0]],[24,GAT[2]]],([x,c],i)=>michi(x,20,{esp:1,sit:1,c,d:q^i?1:-1}))}),182,-29);
  D(noche('larg'+q,20,20,()=>gente(9,19-q,{d:-1,ch:1,top:'#8ac0a0',bot:'#5a5a8a',br:[[-7,4],[-5,5]]})),127,-19);
  F([30,150],(x,i)=>Z(3,j=>{const a=t*(2+j*.5)+j*2+i;R(x+cos(a)*(9+j*3),-55+sin(a*1.3)*8,1+j%2,1,'#fff4c8')}));
  Z(4,i=>{if(sin(t*2.2+i*2.4)>0)R(20+i*58+sin(t*.8+i)*7,-26-hs(i,4)*24+cos(t+i*2)*4,2,2,'#e8ff9a')})}};
}
/* Córdoba: la Manzana Jesuítica (jesuitas), el Cabildo y la Catedral con su sombra de baldosas (cabildo) y el Parque Sarmiento (parque). */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+3.3)*43758.5453;return q-fl(q)};
let sA,sB,P4,P5,TK;const Z=(n,f,s=1)=>{for(let i=0;i<n;i+=s)f(i)},F=(l,f)=>l.forEach(f),D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const $a='#ffffff',$b='#c8b090',$c='#f0c848',$d='#fff4d8',$e='#ffd23a',$f='#4a4668',$g='#2e1c28',$h='#a8906e',$i='#e0484a',$j='#c89868',$k='#f0c050',$l='#6a3a2a',$m='#f0c868',$n='#5a8a5c',$o='#fffaf0',$p='#8a88a0',$q='#8a5a40',$r='#4a5a8a',$s='#7a5a48',$t='#e08a5a',$u='#8a90b0',$v='#5aa080',$w='#d8d4d8',$x='#d8705a',$y='#64789c',$z='#d8a850',$a1='#8a4a2a',$b1='#f2d070',$c1='#e8c878',$d1='#e8965a',$e1='#f2e6d4',$f1='#d8a078',$g1='#b8503c',$h1='#5a9a62',$i1='#4a3038',$j1='#c84a4a',$k1='#c89848',$l1='#c89060',$m1='#b8a8b0',$n1='#6a9ad0',$o1='#2a2430',$p1='#c8783c',$q1='#8a86a0',$r1='#ffe08a',$s1='#fff0d0',$t1='#ff9a8a',$u1='#f6c4cc',$v1='#5a9ac0',$w1='#6aa870',$x1='#ff9a1a';
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(l,c)=>PG(par(l),c),tl=(l,c,k)=>TL(par(l),c,k);
const PI2=$b,PO=$h,BL='#f4ead8',CL=$o,TJ='#c06a48',VC='#7aa860',NO=$f,HI='#4a4a62',LU='#ffd890',RS='#e8708c',LI='#a48ad0',MA='#8a5a3c';
const sh=(c,k=.2)=>mix(c,'#4e4a86',k),ai=(c,k=.12)=>mix(c,'#dfe8f0',k);
sA=sh(BL,.22);sB=sh(BL,.32);P4=ai(lt(PI2,.4));P5=ai(PO);TK=ai('#7a5c50');
const pon=(k,x,y,w,h,f)=>g.drawImage(memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h-2);f()})),rd(x)-(w>>1),rd(y)-h+2); // pose horneada; 0,0 = pies
const ar=(x,y,w,h,c)=>{EB(x,y,w,w,c);R(x,y+w/2,w,h-w/2,c)}; // y = arriba
const tejas=(x,y,w,h,v=0)=>{const c=ai(TJ);Z(w,i=>{const q=hs(i,x),k=min(3,w-i);R(x+i,y,k,h,q>.7?lt(c,.14):q<.25?sh(c,.14):c);R(x+i,y,1,h,lt(c,.28));for(let j=3+fl(q*3);j<h-1;j+=4)R(x+i,y+j,k,1,sh(c,.3))},4);R(x-v,y+h-1,w+2*v,2,sh(c,.35))};
const cart=(s,x,y,c,f=CL)=>{const w=tw(s)+8,a=rd(x-w/2);R(a-1,y-1,w+2,13,sh(c,.4));R(a,y,w,11,c);R(a+1,y+1,w-2,1,lt(c,.3));txt(s,a+4,y+3,f)};
const hj=(l,a,b,c,f)=>{for(const [x,y,r] of l)EB(x-r,y-r*.8,r*2,r*1.6,a);for(const [x,y,r] of l)Z(r*r*.5,i=>{const q=hs(x+i,y)*6.28,m=r*sqrt(hs(i,x)),X=x+cos(q)*m,Y=y+sin(q)*m*.8,v=(Y-y)/r+(X-x)/r*.4;R(X-1,Y,3,2,f&&i%7===0?f:v<-.2?c:v<.45?b:a)})};
const reja=(x,y,w,h)=>{R(x,y,w,1,HI);R(x,y+h-1,w,1,HI);Z(w,i=>R(x+i,y,1,h,HI),3)};
const velo=(x,y,w,h,c='#eef2f4')=>{R(x,y,w,h,c+'20');R(x,y+h*.3,w,h*.7,c+'18');R(x,y+h*.6,w,h*.4,c+'18');R(x,y+h*.82,w,h*.18,c+'14')};

/* vecinos */
const GA=[$d1,$p,$e1,'#5a5270','#d8b088'],SK=['#f0c8a0',$f1,'#b07850',$q];
const cara=(x,T,c,o={})=>{const d=o.d||0,l=lt(c,.42);F([-1,1],s=>{pg([x+s*6.5,T+6,x+s*6.5,T-3,x+s*1,T+2],c);P(x+s*4,T+1,'#f0a0a8')});EB(x-6,T,13,11,c);EB(x-3+d,T+6,7,4,l);for(const s of [-3,3])if(o.z)R(x+s+d-1,T+5,3,1,INK);else R(x+s+d,T+4,1,2,INK);if(o.len){F([-5,1],s=>{R(x+s-(s<0?1:0)+d,T+3,5,1,$g1);R(x+s-(s<0?1:0)+d,T+6,5,1,$g1);P(x+s-(s<0?1:0)+d,T+5,$g1)})}P(x+d,T+6,'#e87a8a');if(o.a)R(x-1+d,T+7,3,2,'#a83a50')};
const mi=(x,y,o={})=>{const c=ai(GA[o.k||0],.06),t=ai(o.t||'#5a8ac0',.06);if(!o.m){tl([x-3,y-6,x-7,y-5,x-8,y-9],c,2);F([-3,1],a=>{R(x+a,y-5,3,4,sh(t,.35));R(x+a-(a<0),y-1,4,1,c)})}EB(x-5,y-13,11,o.m?13:10,t);R(x-1,y-12,1,8,sh(t,.14));cara(x,y-20,c,o);F(o.br||[[-6,-7],[6,-7]],(m,i)=>{L(x+(i?4:-5),y-10,x+m[0],y+m[1],sh(t,.16),2);R(x+m[0],y+m[1],2,2,c)})};
const dorm=(x,y,k=0,d=1)=>{const c=ai(GA[k],.08),E2=(a,b,w,h,q)=>EB(d>0?x+a:x-a-w,y+b,w,h,q);E2(-9,-8,18,8,c);E2(-5,-8,10,3,lt(c,.25));E2(4,-9,9,8,c);F([5,10],q=>pg([x+d*q,y-6,x+d*(q+.5),y-12,x+d*(q+3),y-7],c));R(d>0?x+6:x-8,y-5,2,1,INK);R(d>0?x+10:x-12,y-5,2,1,INK);tl([x-d*8,y-2,x-d*4,y,x+d*4,y-1],sh(c,.18),2)};
// persona de 21 px: x = centro, y = pies, d = mirada
const gt=(x,y,o={})=>{const d=o.d||1,s=o.s||SK[0],t=ai(o.t||'#5a8ac0',.06),p=o.p||'#4a3228',b=o.b||$r,f=(a,q,w,h,c)=>R(d>0?x+a:x-a-w+1,y+q,w,h,c);if(!o.m){if(o.f)pg([x-3,y-9,x+4,y-9,x+6,y-1,x-5,y-1],ai(o.f,.06));else if(o.sen){f(-2,-9,7,3,b);f(3,-9,2,8,b)}else{f(-2,-7,2,6,b);f(1,-7,2,6,b)}f(o.sen?3:-2,-1,3,1,'#4a4058');if(!o.sen)f(1,-1,3,1,'#4a4058')}
 f(-3,-15,7,8,t);f(-3,-15,1,8,sh(t,.25));if(o.de)f(-1,-13,5,10,o.de);EB(x-3,y-21,7,7,s);f(-3,-21,7,2,p);f(-3,-20,2,o.l?9:4,p);if(o.z){f(0,-17,2,1,INK);f(3,-17,1,1,INK)}else{f(1,-18,1,1,INK);f(3,-18,1,1,INK)}if(o.a)f(1,-16,3,2,'#a83a50');if(o.bi)f(1,-16,4,1,p);if(o.ro)EB(x-d*3-2,y-24,5,5,p);if(o.go){f(-3,-22,7,2,o.go);f(3,-21,3,1,sh(o.go,.3))}
 F(o.br||[[-4,-8],[4,-8]],(m,i)=>{L(x+(i?3:-3),y-14,x+m[0],y+m[1],sh(t,i?.06:.26),2);R(x+m[0],y+m[1],2,2,s)})};
const pl=(x,y,d=1,p=0,c='#8c94b4')=>{EB(x-5,y-7,10,6,c);R(d>0?x-8:x+4,y-6,4,2,sh(c,.25));R(x-2,y-6,5,2,lt(c,.35));if(p)EB(x+(d>0?3:-7),y-5,4,4,sh(c,.3));else{EB(x+(d>0?2:-6),y-10,4,5,sh(c,.3));P(x+d*6-(d<0?1:0),y-8,'#e0a060');P(x+d*3,y-6,'#7ac0a0')}P(x-1,y-1,'#d8706a');P(x+2,y-1,'#d8706a')};

/* lo que se pisa */
const tb=(x,y,w,c='#e8c890')=>{R(x,y,w,4,c);R(x,y,w,1,CREAM);R(x,y+3,w,1,dk(c,.35))};
const LC=[$i,'#2f7ad8','#f0b030','#3a9a6a','#8a5ac8','#f07a3a','#f4ead8'];
const li=(x,y,w,h,k=0)=>{for(let i=0,n=k;i<w-2;n++){const a=min(3+fl(hs(n,k)*3),w-i),b=h-fl(hs(n,k+3)*4),c=LC[fl(hs(n,k+7)*7)];R(x+i,y-b,a,b,c);R(x+i,y-b,1,b,lt(c,.35));R(x+i,y-b+2,a,1,CREAM);i+=a}};

/* == 1. JESUITAS: la iglesia de piedra desnuda y el patio de la universidad */
// piedra de calicanto: hiladas irregulares; q(x,y) dice hasta dónde
const pd=(x,y,w,h,k=0,c=PI2)=>{c=ai(c,.05);const sh=(q,v)=>mix(q,'#80586a',v*1.25);R(x,y,w,h,sh(c,.22));let j=0,n=k*31;while(j<h){const a=min(4+fl(hs(n,1)*3),h-j);let i=-fl(hs(n,2)*6);while(i<w){const b=6+fl(hs(n,3)*7),p=max(0,i),r=min(w,i+b-1)-p,q=hs(n++,4);if(r>0){R(x+p,y+j,r,a-1,q>.8?lt(c,.24):q>.55?lt(c,.1):q<.18?sh(c,.14):c);if(q>.4)R(x+p,y+j,r,1,lt(c,.2))}i+=b}j+=a;n++}};
const mechi=(x,y)=>{R(x,y,3,3,sh(PO,.62));R(x,y+3,3,1,lt(PI2,.35))}; // los agujeros del andamio, que nunca se taparon
const corn=(x,y,w)=>{R(x-2,y,w+4,3,P4);R(x-2,y+3,w+4,1,sh(PO,.35))};
const naranjo=(x,y,s=0)=>{R(x-1,y-24,3,24,$s);L(x,y-20,x-5,y-28,$s,2);L(x+1,y-20,x+6,y-28,$s,2);hj([[x-7,y-31,8],[x+7,y-31,8],[x,y-37,10],[x,y-28,8]],'#3f7a54',$h1,'#86b86e');Z(9,i=>{const a=hs(i,x+s)*22-11,b=hs(i,x+9)*18;R(x+a,y-41+b,3,3,'#f09a3c');P(x+a,y-41+b,'#ffd08a')});R(x-9,y-2,19,2,P5);R(x-9,y-3,19,1,CL)};
const eJ={w:400,perfil:[[184,12,24,4]],
fondo(w){const y1=-12;
 // la Compañía de Jesús: frente pelado, lleno de agujeritos, y dos torres bajas
 pd(44,-112,92,112,1);for(let j=0;j<4;j++)pd(46+j*11,-116-j*5,88-j*22,6,j+40);pg([44,-112,90,-133,90,-130,51,-112],CL);pg([136,-112,90,-133,90,-130,129,-112],CL);L(48,-111,90,-130,sh(PO,.3));L(90,-130,131,-111,sh(PO,.3));EB(85,-125,10,10,P4);EB(87,-123,6,6,'#5a6a94');corn(44,-111,92);corn(44,-66,92);
 F([0,134],x=>{pd(x,-104,46,104,x+2);R(x+38,-104,8,104,'#5a4a7830');R(x,-104,1,104,P4);corn(x+(x?0:2),-104,x?46:44);pd(x+4,-125,38,21,x+5);F([9,25],q=>{ar(x+q-1,-122,13,18,P4);ar(x+q+1,-120,9,16,'#6a86a8')});corn(x+4,-127,38);
  pg([x+5,-127,x+23,-147,x+41,-127],P5);pg([x+23,-147,x+41,-127,x+28,-127],sh(PO,.25));Z(4,i=>R(x+9+i*4,-131-i*4,28-i*8,1,sh(PO,.3)));R(x+22,-150,2,5,HI);R(x+20,-149,6,1,HI)});
 R(89,-143,3,11,HI);R(85,-140,11,2,HI);
 F([[8,-92],[30,-92],[8,-74],[30,-74],[8,-56],[30,-56],[52,-100],[72,-100],[106,-100],[124,-100],[52,-82],[124,-82],[52,-54],[124,-54],[52,-36],[124,-36],[142,-92],[166,-92],[142,-74],[166,-74],[142,-56],[166,-56],[142,-38],[166,-38],[166,-20]],([x,y])=>mechi(x,y));
 ar(80,-98,20,27,P4);ar(82,-96,16,25,'#5a6a94');F([87,92],x=>R(x,-94,1,22,$b));R(82,-84,16,1,$b);EB(84,-92,5,5,'#e8a060');EB(92,-80,4,4,'#78b0c0');
 F([[90,17,54],[60,9,36],[120,9,36]],([x,a,b])=>{ar(x-a,-b,a*2,b,P4);ar(x-a+3,-b+3,a*2-6,b-3,'#6a4838');R(x,-b+4,1,b-4,$i1);Z(b-14,j=>{F([-a+5,2],q=>R(x+q,-b+a+j,a-7,1,'#8a6048'))},7);F([-3,3],q=>P(x+q,-b*.45,'#ffd890'))});
 Z(3,i=>R(70-i*4,-3+i,40+i*8,1,i?P5:CL));cart('1671',90,-66,P5,sh(PO,.6));
 pl(168,-91,-1);
 F([[112,{t:$t,b:$r,sen:1,p:$l,l:1,d:1,br:[[-4,-9],[6,-13]]}],[128,{t:'#6aa0c8',b:'#5a4a68',sen:1,d:-1,s:SK[1],br:[[-6,-12],[3,-9]]}]],([x,o])=>{R(x-6,-5,13,5,P5);R(x-6,-5,13,1,CL);gt(x,-4+4,o)});
 // la bici del que llega tarde, apoyada en la torre
 F([148,166],x=>{EB(x-6,-12,13,13,NO);EB(x-5,-11,11,11,ai(PI2,.06));R(x,-11,1,11,'#8a8a9a');R(x-5,-6,11,1,'#8a8a9a')});tl([148,-6,154,-14,164,-14,158,-6,148,-6],$j1,1);L(158,-6,153,-16,$j1);L(166,-6,163,-18,$j1);R(151,-17,6,2,NO);R(161,-19,6,1,NO);
 // el patio: dos pisos de galerías con arcos, y el techo de tejas
 const x0=180,b=42;R(x0,-14,34,14,P5);R(x0,-118,172,106,ai(BL,.06));tejas(x0,-128,172,10);R(x0,-118,172,3,CL);R(x0,-115,172,1,sA);
 Z(4,i=>{const x=x0+3+i*b;ar(x+1,-110,b-7,46,sA);ar(x+3,-108,b-11,44,['#8a7a94','#94829a'][i%2]);ar(x+1,-60,b-7,48,sA);ar(x+3,-58,b-11,46,'#84708c');
  R(x+3,-68,b-11,4,'#a89aa8');R(x+3,-17,b-11,5,'#b0988c');F([-92,-42],y=>{R(x-3,y,8,3,CL);R(x+b-9,y,4,3,CL)});R(x-3,-108,6,40,CL);R(x+2,-108,1,40,sA);R(x-3,-58,6,46,CL);R(x+2,-58,1,46,sA);R(x-4,-15,8,3,sh(BL,.12))});
 F([[0,'#5a7a90'],[1,TJ],[2,'#5a7a90'],[3,'#6a8a68']],([i,c])=>{const x=x0+15+i*b;R(x,-93,14,25,ai(lt(c,.2)));R(x+7,-93,1,25,sh(c,.4));R(x-1,-94,16,1,CL)}); // puertas de aulas
 // biblioteca antigua por los arcos 2 y 3
 F([1,2],i=>{const x=x0+6+i*b;R(x,-47,b-11,35,'#7a5048');EB(x+4,-56,22,20,'#7a5048');Z(4,j=>{const y=-39+j*9;li(x+1,y,b-13,7,i*5+j);R(x,y,b-11,1,'#b08058')});R(x,-56,b-11,44,'#8a6a8a38');R(x+14,-58,1,8,HI);pg([x+10,-46,x+14,-51,x+19,-46],LU);EB(x+4,-50,22,18,'#ffe0a030')});
 L(x0+b+25,-12,x0+b+34,-48,$j,2);L(x0+b+31,-12,x0+b+39,-46,$j,1);Z(6,i=>R(x0+b+26+i*1.6,-16-i*6,6,1,'#d8a878'));
 // piso de la galería alta: baranda de hierro y entrepiso
 R(x0,-66,172,4,CL);R(x0,-62,172,1,sB);Z(4,i=>reja(x0+6+i*b,-77,b-11,11));
 // el Monserrat: torre con reloj y cupulita de azulejos
 const m=352,c=ai('#ecd4a4');R(m,-116,48,104,c);R(m+40,-116,8,104,sh(c,.16));R(m,-116,2,104,lt(c,.4));Z(26,i=>R(m+4+hs(i,1)*36,-110+hs(i,2)*92,4+hs(i,3)*4,1,i%2?lt(c,.3):sh(c,.08)));F([-118,-80,-46],y=>{R(m-(y<-100?2:0),y,y<-100?50:48,3,CL);R(m,y+3,48,1,sh(c,.3))});
 R(m+6,-131,36,14,c);F([9,20,31],q=>{ar(m+q,-129,8,12,'#6a86a8');R(m+q+3,-127,3,4,$k1)});R(m+4,-133,40,3,CL);for(let j=0;j<13;j++){const r=16*sqrt(1-(j/13.5)**2);Z(r*2,i=>R(m+24-r+i,-134-j,2,1,(fl(i/4)+fl(j/3))%2?'#5a8ab8':'#e8d8a8'),2);R(m+24+r*.4,-134-j,r*.6,1,'#4e4a8640')}R(m+23,-150,2,5,HI);
 EB(m+11,-111,26,26,sh(c,.35));EB(m+12,-111,24,24,CL);F([[0,-10],[9,0],[0,9],[-10,0]],([a,q])=>R(m+23+a,-100+q,2,2,NO));L(m+24,-99,m+24,-107,NO);L(m+24,-99,m+30,-96,NO);
 // el reloj de sol
 R(m+7,-75,34,25,CL);R(m+8,-74,32,23,'#f4dca8');EB(m+20,-74,9,9,'#f0b040');Z(7,i=>{const a=PI*(i+.5)/7;L(m+24+cos(a)*9,-70+sin(a)*8,m+24+cos(a)*14,-70+sin(a)*16,i%2?'#c87848':'#8a6050')});pg([m+24,-70,m+33,-56,m+27,-55],'#8a6a8080');
 naranjo(x0+2*b+1,y1);
 // el aljibe, con su arco de hierro, y un michi dormido en el brocal
 EB(m+6,-31,37,8,sB);R(m+8,-28,32,15,ai(BL,.1));R(m+32,-28,8,15,sA);Z(4,i=>R(m+10+i*8,-26+(i%2)*6,6,1,sA));R(m+6,-31,36,4,CL);R(m+6,-28,36,1,sB);R(m+5,-14,38,2,sB);tl([m+9,-31,m+9,-41,m+16,-47,m+24,-49,m+32,-47,m+39,-41,m+39,-31],HI,2);EB(m+21,-49,7,7,HI);EB(m+23,-47,3,3,'#a8a8b8');R(m+24,-43,1,5,'#b89060');R(m+13,-37,7,6,'#a87850');R(m+13,-37,7,1,'#d8a878');L(m+20,-37,m+24,-39,'#b89060');
 dorm(381,-31,0,1);
 velo(4,-62,172,62);velo(208,-58,140,46,'#fff0d8')},
piso(w,h){ // atrio de piedra, tierra y, abajo, la cripta jesuítica
 R(0,0,w,h,'#7a5a50');Z(w*h/60,i=>{const x=hs(i,1)*w,y=16+hs(i,2)*(h-18);R(x,y,2+hs(i,3)*5,1+i%2,['#8a6858','#6a4c4a','#94745e','#5e4446'][i%4])});
 for(let y=20,j=0;y<h;y+=17,j++)Z(w/26,i=>{const x=((i*29+j*13)%w);EB(x,y+hs(i,j)*9,7+hs(i,j+2)*6,5,$h);R(x+2,y+hs(i,j)*9+1,3,1,$b)});
 R(0,0,w,15,'#b09a80');Z(w/16+1,i=>{const x=i*16;R(x,3,15,6,hs(i,5)>.5?'#d8c4a4':'#ccb696');R(x-8,10,15,4,hs(i,6)>.5?'#b8a284':'#c4ae8e')});R(0,14,w,1,'#6a5058');R(0,0,w,3,'#fff0d4');R(0,2,w,1,$h);
 const X=[[30,1],[72,0],[114,2],[250,3],[292,0]];for(const [x] of X){ar(x-4,20,42,52,$b);Z(9,i=>{const a=PI+i*PI/8;R(x+16+cos(a)*19,40+sin(a)*18,3,2,$h)})}
 for(const [x,k] of X){ar(x,24,34,46,'#3c3050');ar(x+4,28,26,42,'#4a3c5c');EB(x+7,36,20,20,'#ffd89018');R(x+15,34,1,6,'#8a7a8a');R(x+13,40,5,4,LU);
  if(k===1){mi(x+16,70,{k:4,t:$s,len:1,br:[[-5,-7],[6,-9]]});R(x+20,59,8,6,CL);R(x+24,59,1,6,'#c8a888')}
  if(k===0){R(x+5,58,24,12,$q);R(x+5,58,24,2,$l1);li(x+7,58,20,9,x)}
  if(k===2){F([6,14,22],q=>{EB(x+q,58,8,12,'#c87a50');R(x+q+2,56,4,3,'#e0a070')})}
  if(k===3){R(x+9,60,16,2,$l1);R(x+16,62,2,8,$q);F([7,24],q=>{EB(x+q-2,63,7,7,$m1);EB(x+q-3,60,3,3,$m1);EB(x+q+2,60,3,3,$m1);P(x+q+(q<9?3:0),65,INK)});R(x+13,57,3,3,$c);R(x+18,58,3,2,'#e8d8c0')}
  R(x-6,70,46,4,$b);R(x-6,74,46,1,'#5a4048')}
 pg([200,34,210,32,218,46,196,49],'#b88a48');pg([200,34,204,33,204,48,196,49],'#e0b868');R(195,47,24,2,'#d8a858');R(203,30,4,3,'#8a6a48');EB(207,48,4,4,'#6a4c40');L(214,40,210,44,'#6a4c40');},
vivo(w,t){const n=fl(t*4)%4,q=fl(t*2)%2,s=[-2,0,2,0];
 F([[14,0],[30,2],[148,1],[164,3]],([x,k])=>{const a=s[(n+k)%4];pon('cj'+a,x,-108,14,14,()=>{pg([-2+a*.3,-10,2+a*.3,-10,4+a,-3,-4+a,-3],$k1);R(-5+a,-4,10,2,LU);P(-1-a,-1,MA)})});
 // los que van y vienen repasando por la galería alta, detrás de la baranda
 F([[0,186,72],[1,270,72]],([k,x0,L0])=>{const u=(t*.22+k*.45)%1,v=u<.5?u*2:2-u*2,d=u<.5?1:-1,x=x0+8+v*(L0-20);if(abs((x-183)%42-0)>5&&abs((x-183)%42-42)>5)pon('es'+k+q+d,x,-69,24,26,()=>{gt(0,0,{d,m:1,t:k?$t:$n1,s:SK[k],l:k,p:k?$l:$o1,a:q,br:[[-4,-8],[d*6,-11]]});R(d*7-2,-15,6,7,CL);R(d*7-1,-13,4,1,$u)})});
 // el examen: la michi profesora, y el que rinde se acuerda de todo
 pon('ex'+q,204,-12,44,44,()=>{mi(9,-3,{k:2,t:'#8a5ac8',len:1,d:-1,br:[[-5,-9],[7,-9]]});R(0,-11,20,3,$l1);R(1,-8,2,8,MA);R(17,-8,2,8,MA);R(3,-13,5,2,CL);R(13,-15,3,4,'#e05a5a');gt(-12,0,{t:$v,b:$f,a:q,p:'#3a2a30',br:[[-6,q?-20:-9],[5,q?-19:-10]]})});
 // el bedel avisa con la campanilla
 const a=[-2,1,2,-1][n];pon('be'+n,279,-12,30,34,()=>{gt(0,0,{t:$r,b:'#3a3a58',p:$w,bi:1,d:-1,s:SK[1],br:[[4,-9],[-7,-19]]});pg([-9+a,-24,-5+a,-24,-3+a,-18,-11+a,-18],'#f0c048');R(-7,-20,2,3,MA);if(n%2){P(-14,-25,CL);P(-13,-27,CL);P(0,-27,CL)}});
 pon('lee'+q,240,-12,26,26,()=>{mi(0,0,{k:3,t:$x,z:q});R(-6,-9,6,6,CL);R(1,-9,6,6,CL);R(0,-9,1,6,'#b89868')});
 F([[106,-111,0],[70,-117,1],[316,-128,0]],([x,y,k])=>pon('pj'+(k^q),x,y,20,14,()=>pl(0,0,k?-1:1,k^q)))},
piezas:[{x:12,f:()=>S(66,[55,2],()=>{ // mesa de libros usados
  R(3,29,3,26,MA);R(60,29,3,26,MA);pg([0,28,66,28,66,42,62,39,58,42,54,39,50,42,46,39,42,42,38,39,34,42,30,39,26,42,22,39,18,42,14,39,10,42,6,39,0,42],'#2f9a8a');R(0,31,66,2,'#ffd24a');R(9,44,48,11,'#c8824a');R(9,44,48,1,'#f0b87a');li(11,55,44,9,3);tb(0,25,66);
  R(24,3,38,22,'#7a4630');li(26,14,34,8,1);R(24,14,38,2,'#c8824a');li(26,25,34,8,8);tb(22,1,42);R(3,17,15,8,$d);txt('$2',7,18,'#c83a4a')}),pl:[[0,66,30],[22,64,54]]},
 {x:296,f:()=>S(60,[53,2],()=>{ // carrito de la biblioteca
  F([4,46],x=>{EB(x,44,10,10,'#3a3a5a');EB(x+3,47,4,4,'#d8d8e8')});R(2,24,56,21,$p1);R(2,24,56,2,'#f0a868');R(5,28,50,13,'#5a3040');li(6,41,48,12,5);R(2,41,56,4,'#a85a30');tb(0,22,60);R(6,4,32,18,$p1);R(9,8,26,12,'#5a3040');li(10,20,24,11,12);tb(4,0,36);R(54,8,3,15,$u);R(50,7,9,3,$i)}),pl:[[0,60,31],[4,40,53]]}],
obst:[{b:'st',x:150,f:()=>S(18,15,()=>{F([['#e8485a',0],[$a,2],['#3a8ae0',1],[$e,3],[$a,0]],([c,a],i)=>{R(a,12-i*3,15,3,c);R(a,12-i*3,15,1,lt(c,.45));R(a,14-i*3,15,1,sh(c,.3))});R(4,-0,9,1,'#4a8ae0');R(5,-0,1,3,'#4a8ae0');R(12,1,2,12,'#ff7a3a')})},
 {b:'rl',n:8,fps:10,v:34,x:250,f:i=>memo('onar',()=>giro(7,(u,v,r)=>v<-4&&abs(u)<3?'#3aa050':u>2&&v>1&&r<30?'#ffc060':r<3?'#c85a10':(u*3+v*5)%7===0?'#ffb050':'#ff8a1c'))[i]},
 {b:'fl',n:2,fps:5,v:58,y:[8,9],amp:1,x:110,f:i=>S(24,13,()=>{pg([-1,7,24,0,17,8],$a);pg([-1,7,17,8,13,12],'#8ac0f8');pg([-1,7,24,i,22,4+i,8,8],'#d8ecff');L(5,6,21,2+i,'#ff5a6a');L(8,8,19,5,'#5a9ae8')})}]};

/* == 2. CABILDO: la plaza San Martín. Recova blanca, Catedral, y en el piso la sombra de las dos hecha con baldosas claras */
const PC=ai('#dcc09a',.1);
const pinac=(x,y,h=9,c=CL)=>{R(x-2,y-2,5,2,c);R(x-1,y-h+2,3,h-3,c);EB(x-2,y-h,5,4,c);R(x+1,y-h+3,1,h-4,sh(c,.25))};
const banco=(x,y,w=30)=>{F([2,w-4],a=>{R(x+a,y-6,2,6,HI);R(x+a,y-14,2,8,HI)});F([-14,-11,-7],a=>R(x,y+a,w,2,a<-8?'#b8805a':'#c8906a'))};
// la catedral vista de frente: pórtico, dos torres con campanas y, detrás, la cúpula con sus torrecitas
const catedral=()=>{const c=PC,l=lt(c,.4),s=sh(c,.24),b=-9;
 R(52,-104,66,24,c);R(98,-104,20,24,sh(c,.14));R(50,-106,70,3,l);R(50,-103,70,1,s);Z(6,i=>{ar(56+i*10,-100,6,14,l);ar(57+i*10,-99,4,13,$y)});
 for(let j=0;j<30;j++){const m=30*(1-(j/31)**2.3)**.5,y=-107-j;for(let i=-fl(m);i<m;i++){const u=i/m,k=abs(((Math.asin(clamp(u,-1,1))/PI+.5)*7)%1-.5)>.42;P(85+i,y,k?lt(c,.5):u<-.55?lt(c,.22):u>.45?sh(c,.24):u>.1?sh(c,.1):c)}}R(56,-108,58,1,s);
 R(80,-140,11,5,l);R(82,-145,7,6,$y);R(81,-145,2,6,l);R(88,-145,2,6,l);EB(80,-149,11,7,c);R(85,-152,1,4,HI);R(84,-151,3,1,HI);
 F([47,113],x=>{R(x,-113,11,28,c);R(x+8,-113,3,28,s);ar(x+3,-110,5,11,$y);R(x-1,-115,13,2,l);EB(x,-122,11,12,c);R(x+7,-119,3,5,s);R(x-1,-116,13,2,l);R(x+5,-125,1,4,HI)});
 R(6,-80,158,80+b,c);Z(60,i=>R(9+hs(i,1)*146,-76+hs(i,2)*62,4+hs(i,3)*6,1,i%2?lt(c,.25):sh(c,.1)));R(6,-80,158,3,l);R(6,-77,158,1,s);Z(4,i=>pinac([50,64,106,120][i],-80,8,l));
 F([8,124],x=>{R(x,-108,38,99,c);R(x+31,-108,7,99,sh(c,.18));R(x,-108,2,99,l);F([-108,-80,-46],q=>{R(x-2,q,42,3,l);R(x-2,q+3,42,1,s)});
  F([5,22],q=>{ar(x+q-1,-102,13,21,l);ar(x+q+1,-100,9,19,$y)});F([2,17,34],q=>{R(x+q,-74,3,27,l);R(x+q+2,-74,1,27,s)});ar(x+8,-68,9,20,sh(c,.35));ar(x+22,-68,9,20,sh(c,.35));F([12,26],q=>{EB(x+q-1,-63,4,4,l);R(x+q-2,-59,5,10,l)});
  ar(x+10,-38,19,29,l);ar(x+12,-36,15,27,s);R(x+12,-22,15,13,'#7a5a50');R(x+19,-34,1,25,l);R(x+12,-24,15,1,l);
  R(x+3,-116,32,8,c);R(x+28,-116,7,8,s);R(x+2,-118,34,3,l);EB(x+8,-129,22,22,c);EB(x+21,-127,7,14,sh(c,.2));R(x+2,-116,34,1,s);R(x+17,-134,4,6,l);R(x+18,-139,1,6,HI);R(x+17,-137,3,1,HI);
  F([1,36],q=>{const d=q<9?-1:1;R(x+q-1,-124,3,7,l);EB(x+q-1,-127,3,4,l);L(x+q,-123,x+q+d*4,-125,$z);P(x+q+d*5,-126,$z);R(x+q-d*2-(d>0?1:0),-124,2,4,s)})}); // los ángeles con trompeta
 // pórtico
 F([50,62,104,116],x=>{R(x,-74,5,65,l);R(x+4,-74,1,65,s);R(x-1,-74,7,3,l);R(x-1,-12,7,3,l)});pg([46,-80,85,-97,124,-80],l);pg([53,-81,85,-94,117,-81],c);EB(80,-91,11,9,l);EB(82,-89,7,6,'#e8b050');R(46,-81,78,2,s);
 ar(69,-68,33,59,l);ar(72,-65,27,56,s);ar(75,-62,21,53,'#5a4660');Z(7,i=>R(76+i*3,-46,1,37,'#a89060'));R(75,-46,21,1,'#c8b070');R(75,-28,21,1,'#c8b070');EB(80,-60,11,10,LU+'90');R(66,-11,39,2,l)};
const cabildo=()=>{const x0=190,c=ai('#f6eee0',.05),s=sh(c,.2),b=-9;R(x0,-98,210,98+b,c);Z(50,i=>R(x0+4+hs(i,4)*200,-94+hs(i,5)*80,4+hs(i,6)*7,1,i%2?CL:sh(c,.07)));
 Z(6,i=>{const x=x0+i*35;ar(x+5,-44,25,35,s);ar(x+7,-42,21,33,'#7c7296');R(x+7,-16,21,7,'#8c80a0');EB(x+9,-38,17,14,'#ffe0a828');R(x+17,-42,1,7,HI);R(x+15,-35,5,5,LU);R(x-2,-26,9,3,CL);R(x-2,-23,9,1,s);
  if(i%2){R(x+12,-26,11,17,'#5a7a88');R(x+17,-26,1,17,'#3c5a70')}else{R(x+11,-29,13,12,ai($j));R(x+13,-27,9,8,'#a8c0c8')}
  R(x+10,-86,15,29,CL);R(x+12,-84,11,26,'#7890a8');pg([x+12,-60,x+21,-84,x+23,-84,x+23,-78,x+15,-58,x+12,-58],'#a8bcc8');R(x+17,-84,1,26,CL);R(x+12,-72,11,1,CL);R(x+8,-88,19,2,s);pg([x+9,-88,x+17,-93,x+26,-88],CL);R(x+6,-59,23,2,CL);R(x+6,-57,23,2,s);reja(x+7,-68,21,9);
  R(x-2,-94,6,40,CL);R(x+3,-94,1,40,s)});
 R(x0+206,-94,4,40,CL);R(x0,-53,210,4,CL);R(x0,-49,210,1,s);R(x0,-98,210,4,CL);R(x0,-94,210,1,s);R(x0,-108,210,3,CL);R(x0,-105,210,7,sh(c,.3));Z(208,i=>R(x0+i,-105,2,7,CL),4);for(let i=0;i<=6;i++){const x=min(x0+i*35,395);R(x,-108,5,14,CL);R(x+4,-108,1,14,s);pinac(x+2,-108,10)}
 pg([x0+84,-108,x0+105,-118,x0+126,-108],CL);EB(x0+100,-116,11,8,'#8ac0e0');R(x0+100,-113,11,3,CL);R(x0+105,-141,1,24,HI);EB(x0+104,-143,3,3,$z)};
const jacar=(x,y)=>{tl([x,y,x+1,y-30,x-7,y-48,x-14,y-60],'#7a5c62',4);tl([x+1,y-28,x+10,y-46,x+13,y-60],'#7a5c62',3);R(x-1,y-28,1,26,'#a08488');hj([[x-20,y-66,13],[x-4,y-74,15],[x+14,y-70,14],[x+6,y-58,11],[x-10,y-56,10],[x+22,y-60,9]],'#7c66ac',LI,'#c4b0e4')};
// el trolebús articulado, con su fuelle
const PAS=[[0,$d1],[1,$f1],[0,$e1],[2],[1,'#f0c8a0'],[0,$p],[3],[1,$q],[0,'#d8b088']];
const TR=()=>memo('trole',()=>draw(146,64,()=>{const y=26,A='#3f86c0',C='#f2ece0',V='#4a5a80';F([40,46],x=>L(x,y-3,x-26,-1+(x>40?3:0),$p));R(36,y-3,18,3,'#8a90a8');
 F([[1,60],[70,74]],([x,w])=>{R(x,y,w,30,C);R(x+1,y-1,w-2,1,CL);R(x,y+17,w,8,A);R(x,y+25,w,5,mix(A,'#2a3a70',.4));R(x,y+16,w,1,$k);R(x+2,y+3,w-4,12,V)});R(61,y+2,9,27,'#5a5670');Z(4,i=>R(62+i*2,y+2,1,27,$q1));
 PAS.forEach(([k,c],i)=>{const x=[8,20,32,51,77,89,112,123,101][i],T=y+4;if(k===0)cara(x,T+1,ai(c,.1));else if(k===1){EB(x-3,T+1,7,8,c);R(x-3,T+1,7,2,'#4a3228');P(x-1,T+5,INK);P(x+2,T+5,INK);R(x-4,T+8,9,3,$t)}else if(k===2){R(x-5,T+3,11,8,CL);R(x,T+3,1,8,'#a8a0b0');R(x-4,T+5,3,1,$u);R(x+2,T+5,3,1,$u)}});F([[1,60],[70,74]],([x,w])=>{for(let i=0;i<w-6;i+=12)R(x+i+1,y+2,2,14,C);R(x,y+15,w,2,C)});
 F([42,104],x=>{R(x,y+3,12,26,'#a8c8d8');R(x+6,y+3,1,26,V);R(x,y+3,12,1,V)});R(134,y+3,10,14,'#b8dce8');R(134,y+3,10,1,V);EB(136,y+6,7,7,$f1);R(136,y+5,7,3,V);R(141,y+20,3,4,'#fff0a8');R(1,y+20,2,4,'#e0605a');R(108,y-4,34,7,'#33304e');txt('CENTRO',113,y-3,'#ffd050');
 F([18,84,126],x=>{EB(x-6,y+24,13,13,'#3a3650');EB(x-3,y+27,7,7,'#b8b4c4');P(x,y+30,'#3a3650')})}));
const FRE=()=>memo('frente',()=>draw(400,64,()=>{g.translate(0,64);
 // cordón y faroles de la plaza; el banco con el abuelo y su diario; la familia que posa hace una hora
 R(0,-5,400,5,ai('#c8bcae'));R(0,-6,400,1,CL);R(0,-1,400,1,'#a0949c');Z(26,i=>R(i*16+4,-4,1,3,'#a89ca0'));
 F([4],x=>{R(x-3,-5,7,5,NO);R(x-1,-46,3,42,NO);R(x-1,-46,1,42,'#7a7a98');EB(x-4,-58,9,12,'#fff2c8');R(x-3,-59,7,2,NO);R(x-3,-47,7,2,NO)});
 banco(120,0,32);gt(130,-3,{s:SK[0],sen:1,p:$w,t:'#7a9a70',b:'#6a6078',bi:1,br:[[2,-10],[8,-10]]});R(131,-14,10,8,CL);R(136,-14,1,8,'#c0b8c0');R(133,-12,2,4,'#a8a0b0');dorm(145,-7,1,-1);
 gt(236,0,{d:-1,t:'#d86a70',f:'#d86a70',p:'#5a3428',ro:1,br:[[-5,-7],[4,-8]]});gt(249,0,{d:-1,t:'#5a86b8',b:$f,p:$o1,s:SK[1],bi:1,br:[[-4,-8],[5,-8]]});R(240,-8,7,8,'#f0b848');EB(240,-14,7,7,SK[0]);R(240,-14,7,2,'#5a3428');P(241,-11,INK);P(244,-11,INK);
 F([158,356],x=>{R(x,-7,22,7,P5);R(x-1,-8,24,2,CL);hj([[x+5,-11,6],[x+11,-13,7],[x+17,-11,6]],'#3f7a54',$h1,'#86b86e',x<200?$c:'#f08aa0')})}));
const crop=(cv,x,y,a,b)=>{const p=max(0,a-x),n=min(cv.width,b-x)-p;if(n>0)g.drawImage(cv,p,0,n,cv.height,x+p,y,n,cv.height)};
const eC={w:400,
fondo(w){R(0,-14,w,14,ai('#a89a98'));cabildo();catedral();
 // el pasaje Santa Catalina, entre las dos
 R(165,-9,25,9,ai('#b8a498'));Z(3,i=>R(166+i*3,-60+i*8,22-i*6,51-i*8,['#c8b0a8','#d8c0b0','#e8d4bc'][i]));
 R(0,-9,w,5,ai('#8a8498'));R(0,-10,w,1,CL);Z(w/22,i=>R(i*22+5,-7,10,1,'#d8d0c8'));jacar(177,-8);
 F([-60,-57],y=>R(0,y,w,1,'#5a5a7a'));F([6,392],x=>R(x,-66,2,58,'#7a7a92'));
 velo(0,-56,w,50,'#e8eef4')},
piso(w,h){ // baldosas grises con el dibujo claro, cabeza abajo, como una sombra al revés
 R(0,0,w,h,'#7c7890');for(let j=0;j*7<h;j++)Z(w/10+1,i=>{const q=hs(i,j+3);R(i*10-(j%2)*5,5+j*7,9,6,q>.7?'#8c889e':q<.3?'#726e88':'#807c94')});
 const S0='#efe6d4',S1='#d8cdc0',f=(x,a,n,c=S0)=>R(x,5,n,a,c),y0=5;
 // catedral
 const alto=x=>{if(x<6||x>=400)return 0;const C=(c,r,b)=>abs(x-c)<r?b+rd(sqrt(1-((x-c)/r)**2)*r):0;if(x<166){let a=x>45&&x<120?52:40;F([27,143],c=>{if(abs(x-c)<19)a=max(a,54);a=max(a,C(c,11,58));if(abs(x-c)<2)a=max(a,74)});a=max(a,C(85,30,51));if(abs(x-85)<33)a=max(a,51);F([52,118],c=>{a=max(a,C(c,5,56))});if(abs(x-85)<4)a=max(a,86);if(abs(x-85)<1)a=92;return a}if(x<190)return 0;const p=(x-190)%35;return p<5?55:(abs(x-295)<20?50+(20-abs(x-295))/3:50)};
 for(let x=0;x<w;x++){const a=rd(alto(x));if(a)f(x,a,1)}
 // puertas y arcos quedan en gris, y las juntas siguen a la vista
 const hue=(x,n,a,c=$q1)=>{Z(n,i=>{const u=(i+.5)/n*2-1;R(x+i,5,1,rd(a-n/2+sqrt(1-u*u)*n/2),c)})};hue(72,27,29);hue(20,15,17);hue(136,15,17);Z(6,i=>hue(197+i*35,21,20));
 const ven=(x,y,a,b)=>R(x,y,a,b,$q1);Z(6,i=>{ven(202+i*35,32,11,15)});F([14,30,130,146],x=>ven(x,49,8,8));Z(6,i=>ven(57+i*10,47,5,6));R(6,42,160,1,S1);R(190,28,210,1,S1);R(190,52,210,1,S1);
 for(let j=0;j*7<h;j++){R(0,4+j*7,w,1,'#5e587440');Z(w/10+1,i=>R(i*10-(j%2)*5+9,5+j*7,1,6,'#5e587440'))}
 R(0,0,w,3,'#fff0dc');R(0,2,w,1,'#c0b0b0');R(0,3,w,2,'#5e5874');
 // florcitas del jacarandá
 Z(40,i=>P(140+hs(i,7)*80,8+hs(i,8)*70,LI));},
vivo(w,t){const q=fl(t*2)%2,n=fl(t*4)%4;
 F([[18,0],[35,2],[134,1],[151,3]],([x,k])=>{const a=[-2,0,2,0][(n+k)%4];pon('cc'+a,x,-86,14,14,()=>{pg([-2+a*.3,-12,2+a*.3,-12,4+a,-4,-4+a,-4],$k1);R(-5+a,-5,10,2,LU);P(-1-a,-2,MA)})});
 pon('ban'+n,308,-124,32,22,()=>{Z(24,i=>{const y=-17+rd(1.6*sin(i*.35-n*PI/2)*(i/14));F(['#8cc4e8',$o,'#8cc4e8'],(c,j)=>R(-12+i,y+j*4,1,4,i%8>5?sh(c,.12):c))});EB(-3,-13,4,4,'#f0b840')});
 const u=(t*52)%720-150;crop(TR(),rd(u),-72,8,392);
 D(FRE(),0,-64);
 // el fotógrafo de plaza: cabeza bajo el paño y el pajarito
 pon('fot'+q,205,0,40,40,()=>{L(6,-15,1,0,MA);L(7,-15,8,0,MA);L(8,-15,14,0,MA);R(1,-26,13,11,'#a86a40');R(1,-26,13,1,'#e0a878');R(14,-24,3,7,NO);EB(15,-23,5,5,'#d8e8f0');gt(-7,0,{t:'#e8e0d0',b:$f,p:$f,br:[[-4,-8],[q?14:10,q?-29:-22]]});pg([-11,-22,2,-25,3,-14,-11,-12],NO);if(q){R(6,-32,3,3,$c);P(9,-31,'#e0784a')}});
 // el nene y su globo
 const a=rd(sin(t*1.8)*2);pon('ne'+a,106,0,30,50,()=>{gt(0,0,{t:'#f0b840',b:'#4a78b0',p:$l,br:[[-4,-8],[5,-16]]});tl([6,-17,6+a,-26,6+a,-34],'#fff8e8',1);EB(1+a,-47,12,14,'#7ab4dc');EB(3+a,-45,4,4,'#d8f0fa')});
 // la señora de las palomas
 pon('se'+q,384,0,28,30,()=>gt(0,0,{d:-1,t:'#8a6ab0',f:'#6a5a98',p:$w,ro:1,br:[[4,-8],[q?-9:-6,q?-9:-12]]}));
 Z(4,i=>pon('pp'+((q+i)%2)+(i%2),338+i*9,0,20,14,()=>pl(0,0,i%2?-1:1,(q+i)%2,i%2?'#a8a4bc':'#8c94b4')));if(q)Z(4,i=>P(372-i*4,-7+i*2-(i&1),$r1))},
piezas:[{x:22,f:()=>S(72,[55,3],()=>{ // puesto de flores
  R(2,28,68,27,'#2f8a6a');Z(5,i=>{R(5+i*13,34,10,17,'#3fae84');R(5+i*13,34,10,1,'#8ae0b8')});R(2,51,68,4,'#1f5a50');tb(0,24,72);
  Z(3,i=>{const x=6+i*22,c=['#ff5a7a',$e,'#b07af0'][i];R(x,14,12,10,['#e8f0f8','#5ab0e8','#f08a4a'][i]);R(x+8,14,4,10,'#5a6a9030');hj([[x+2,11,4],[x+10,11,4],[x+6,9,5]],'#2f8a4a','#4ab060','#7ad07a');F([[-1,8],[3,4],[8,5],[12,9],[5,9]],([a,b])=>{R(x+a,b,3,3,c);P(x+a+1,b+1,$d)})});
  tb(14,1,46);R(16,5,2,20,MA);R(56,5,2,20,MA);R(14,5,46,3,'#ff7a8a');Z(46,i=>R(14+i,5,3,3,'#fff4e8'),6);cart('FLORES',36,36,$s1,'#c83a5a')}),pl:[[0,72,31],[14,60,54]]},
 {x:268,f:()=>S(64,[55,4],()=>{ // carrito de garrapiñadas
  F([6,42],x=>{EB(x,40,16,16,$a1);EB(x+2,42,12,12,'#f0c878');R(x+7,42,2,12,$a1);R(x+2,47,12,2,$a1);EB(x+5,45,6,6,$p1)});R(2,26,60,17,$i);R(2,26,60,1,$t1);R(2,39,60,4,'#a82a3a');R(5,28,54,11,$s1);txt('GARRAPIÑADA',9,32,'#c83a3a');tb(0,22,64);
  EB(6,10,20,14,'#d88a3a');EB(8,10,16,5,'#6a3428');Z(6,i=>R(9+i*2.4,10+(i%2),2,2,'#c8683a'));R(7,12,2,6,'#ffd08a');Z(3,i=>{pg([30+i*8,12,36+i*8,12,33+i*8,22],[$d,'#8ad0f0',$e][i]);EB(30+i*8,9,6,5,'#b85a30')});
  F([18,60],x=>R(x-1,3,2,20,MA));R(16,4,46,5,$e);Z(46,i=>R(16+i,4,4,5,'#fff8e0'),8);tb(16,0,46)}),pl:[[0,64,34],[16,62,56]]}],
obst:[{b:'st',x:176,f:()=>S(20,14,()=>{R(1,5,18,9,'#ffb02a');R(1,5,18,2,$r1);R(1,12,18,2,'#c8682a');R(3,8,7,3,'#c83a3a');R(12,8,4,4,'#2f6ad0');pg([4,5,6,0,15,0,17,5],'#e8783a');R(6,0,9,1,'#ffc890');R(0,-1,8,3,'#2f6ad0');R(0,2,8,1,$d)})},
 {b:'wk',n:2,v:24,fps:6,x:356,f:i=>S(20,15,()=>{EB(5,5,13,8,'#7a9af0');pg([14,6,21,3,21,8,15,11],'#4a62c0');EB(8,5,9,5,'#b8ccff');R(10,7,7,1,'#4a62c0');EB(1,0,8,8,'#4a5ac8');pg([3,5,9,5,10,10,4,10],'#3fc89a');R(5,8,4,2,'#e87ad0');P(3,3,'#ffe04a');P(4,3,INK);R(-1,4,2,2,'#ffb03a');F([[8,i],[12,1-i]],([x,d])=>R(x-d,12,2,3,'#ff5a4a'))})},
 {b:'hg',n:2,fps:3,x:246,f:i=>S(18,[26,1],()=>{EB(1,0,16,17,'#ff4a5a');EB(3,2,5,5,'#ffc0c0');EB(11,5,4,9,'#d02a4a');pg([7,18,11,18,9,15],'#d02a4a');tl([9,18,9+(i?2:-1),21,9+(i?-1:2),25],$d,1)})}]};
CBA.esc.cabildo=eC;
CBA.esc.jesuitas=eJ;

/* == 3. PARQUE: el Parque Sarmiento. El lago con botes a pedal, la escalinata, el rosedal y la calesita */
const pino=(x,y,h,w,c='#4a8068')=>{c=ai(c,.14);R(x-2,y-10,4,10,TK);const n=max(5,rd(h/11));for(let i=n-1;i>=0;i--){const a=y-6-(h-6)*(n-i)/n+ (h/n),m=w*(i+1.4)/(n+.4)/2,T=y-h+(h-8)*i/n,B=T+h/n*1.5;pg([x,T-2,x+m,B,x-m,B],i%2?c:lt(c,.06));pg([x,T-2,x+m,B,x+m*.25,B],sh(c,.22));Z(m,k=>R(x-m+k*2,B-1+(k%2),2,2+hs(k,x+i)*2,k>m*.6?sh(c,.22):c),2);L(x-1,T+2,x-m*.7,B-2,lt(c,.22))}};
const rosa=(x,y,w,h,k=0)=>{Z(w*h/14,i=>{const a=hs(i,x+k)*w,b=hs(i,y+k)*h;EB(x+a-3,y-b-2,6,5,i%2?$h1:'#417a56')});Z(w*h/20,i=>{const a=hs(i,x+k+3)*w,b=hs(i,y+k+5)*h,c=[RS,$u1,$b1,'#d85068'][i%4];EB(x+a-2,y-b-2,4,4,c);P(x+a-1,y-b-1,lt(c,.5))})};
const YP=x=>-rd(perfilE(eP,x+.5));
// bote a pedal de dos plazas
const bote=(k,c,n)=>memo('bo'+k+n,()=>draw(48,34,()=>{const y=n;pg([2,20+y,46,20+y,42,29+y,6,29+y],ai(c,.08));R(2,20+y,44,2,ai(lt(c,.45)));R(6,26+y,36,2,sh(c,.2));F([8,38],x=>R(x,2+y,1,18,CL));pg([4,4+y,12,0+y,36,0+y,44,4+y],CL);Z(4,i=>pg([6+i*10,4+y,11+i*8,0+y,15+i*6,0+y,11+i*10,4+y],ai(c,.08)));
 F(k%2?[[16,$p],[30,$e1]]:[[16,$d1],[30,'#5a5270']],([x,q],i)=>{EB(x-5,16+y,11,8,[$n1,$x,$k,$v][k%2*2+i]);cara(x,6+y,ai(q,.08),{d:1,a:i===n%2})});R(2,20+y,44,2,ai(lt(c,.45)));pg([2,22+y,46,22+y,42,29+y,6,29+y],ai(c,.08));R(6,26+y,36,2,sh(c,.2));EB(20,22+y,7,6,CL);R(-2,30,52,1,'#d8f0f0');R(8,32,30,1,'#b8e0e4')}));
const CX0=374,CY=-50;
const calTecho=()=>memo('calt',()=>draw(84,50,()=>{const c1=ai('#e0586a'),c2=CL;L(42,0,42,10,$z,2);pg([43,1,54,4,43,7],$k);Z(8,i=>{const a=42-38+i*9.5,b=a+9.5;pg([42,9,b,34,a,34],i%2?c2:c1);if(i>4)pg([42,9,b,34,a,34],'#4e4a8622')});R(3,34,78,8,$m);R(3,34,78,1,'#fff0b8');R(3,41,78,1,'#b88848');Z(78,i=>{EB(3+i,41,8,6,i%16?c2:c1)},8);Z(7,i=>EB(8+i*10,36,4,4,CL));EB(39,6,7,6,$m)}));
const calEje=()=>memo('cale',()=>draw(30,44,()=>{R(3,0,24,44,ai($v1));Z(3,i=>{R(4+i*8,3,6,18,CL);R(5+i*8,4,4,16,['#a8d8e8','#f8d0a8','#a8d8e8'][i]);EB(5+i*8,10,4,9,[$w1,'#e08a6a',$w1][i])});R(3,23,24,2,$m);Z(3,i=>{EB(5+i*8,28,5,5,RS);EB(5+i*8,36,5,5,'#f0d070')});R(21,0,6,44,'#4e4a8630')}));
const caba=k=>memo('cab'+k,()=>draw(30,40,()=>{const c=[CL,'#e8b878','#a8a4c0','#f0a8b0'][k],s=sh(c,.25);R(13,0,2,38,$m);F([[7,-2],[10,1],[18,1],[21,3]],([x,d])=>L(x,30,x+d,36,s,2));EB(5,22,19,10,c);pg([18,24,22,14,27,14,25,26],c);EB(20,11,9,6,c);pg([21,13,21,8,24,11],c);P(25,13,INK);tl([21,13,18,18,17,23],[$x,'#5a3a30',$f,$o][k],3);tl([6,25,3,28,3,32],[$x,'#5a3a30',$f,$o][k],2);R(11,21,8,4,[RS,$v1,$k,$v][k]);R(11,21,8,1,CL);
 if(k%2)cara(14,5,GA[k===1?1:4],{d:1,a:1});else{EB(10,5,8,8,SK[k/2]);R(10,5,8,3,k?$o1:$a1);P(14,9,INK);P(16,9,INK)}EB(10,k%2?14:12,9,9,[$n1,$t,'#8a5ac0',$v][k]);L(16,16,21,17,k%2?GA[k===1?1:4]:SK[k/2],2)}));
const puente=()=>{const Y=x=>-70-rd(12*sin((x-98)/62*PI));for(let x=98;x<=160;x++){R(x,Y(x),1,4,CL);R(x,Y(x)+4,1,1,sB);R(x,Y(x)-9,1,1,CL);if(x%5===0)R(x,Y(x)-9,1,9,BL)}F([98,159],x=>R(x-1,-83,4,18,BL));Z(56,i=>R(101+i,-63+(i%3),3,1,'#e8f0e8'),6);gt(134,-81,{t:$k,f:$k,p:$l,br:[[-4,-8],[6,-13]]});mi(121,-80,{k:2,t:'#c86a8a'})};
const eP={w:420,perfil:[[170,50,90,5]],
fondo(w){
 // la otra orilla: tipas y coníferas con aire, y su reflejo
 Z(20,i=>{const x=6+i*22,q=hs(i,3),y=-78-(x>200?14:0);hj([[x,y-8-q*10,15],[x+9,y,13]],mix('#6a9a86','#c8dce0',.34),mix('#7aac84','#d8e4d8',.32),mix('#9ac48e','#e8ecd0',.3))});
 F([[40,50],[78,40],[136,56]],([x,h])=>pino(x,-70,h,24,mix('#4a8068','#c0d8dc',.4)));
 R(0,-72,230,66,'#86bccc');R(0,-72,230,2,'#d8ecd8');Z(9,i=>R(0,-70+i*2,230,1,['#6a9e9c','#78acb0'][i%2]));R(0,-30,230,24,'#74b0c4');R(0,-18,230,12,'#66a4bc');
 Z(90,i=>{const y=-68+hs(i,2)*58,l=3+hs(i,3)*(8+(y+70)*.25);R(hs(i,1)*200,y,l,1,i%3?'#b0dce0':'#5a96b0')});Z(12,i=>R(118-i*1.5+hs(i,8)*8,-66+i*5,8+i*2,1,'#fff0c8'));
 // puentecito blanco
 puente();
 velo(0,-46,232,42);
 // la loma del rosedal
 for(let x=150;x<w;x++){const u=clamp((x-150)/110,0,1),y=-10-rd(54*(u*u*(3-2*u)))+rd(sin(x*.2));R(x,y,1,120,ai('#74a868'));R(x,y,1,2,ai('#a0cc80'));if(x%3===0)P(x,y+5+hs(x,1)*20,ai($n))}
 pino(200,-34,92,40);pino(228,-46,78,34,$n);pino(252,-56,88,36);pino(338,-52,84,40,$n);pino(411,-52,90,36);
 // pérgola de rosas
 {const y=-50;F([264,295,326],x=>{R(x-2,y-42,6,42,CL);R(x+2,y-42,2,42,sA);R(x-3,y-43,8,3,CL);R(x-3,y-3,8,3,BL)});rosa(256,y-50,82,8);R(254,y-49,84,4,CL);R(254,y-45,84,2,sB);Z(84,i=>{R(255+i,y-54,3,9,CL);R(258+i,y-53,1,8,sB)},9);rosa(256,y-43,16,5,2);rosa(284,y-44,12,3,4);rosa(318,y-43,16,5,5);rosa(261,y-22,4,20,1);rosa(324,y-10,4,28,3);banco(279,y,30);gt(287,y-3,{sen:1,t:'#6aa0c8',b:'#5a4a68',s:SK[2],br:[[-3,-9],[6,-9]]});dorm(300,y-7,0,-1);F([258,328],x=>rosa(x,y-2,12,7,x))}
 // la escalinata con su baranda de piedra y rosas en cada tramo
 for(let x=166;x<264;x++){const y=YP(x);R(x,y-13,1,3,CL);R(x,y-10,1,1,sh(PO,.3));R(x,y-3,1,3,P5);if(x%5<3)R(x,y-10,1,8,x%5?ai(PI2):CL)}F([166,196,226,258],x=>{const y=YP(x+2);R(x-1,y-19,8,19,ai(PI2));R(x-2,y-20,10,2,CL);R(x+5,y-18,2,18,sh(PI2,.2));rosa(x-2,y-20,10,7,x)});
 // la calesita: tarima y base (los caballitos van en vivo)
 R(CX0-37,CY-6,74,6,ai($v1));R(CX0-37,CY-6,74,1,CL);Z(72,i=>EB(CX0-35+i,CY-4,4,4,$m),9);R(CX0-34,CY-52,68,46,'#5a4a7830');
 // la orilla de acá: pasto, juncos, y el sauce que cierra la escena
 Z(170,x=>{R(x,-7-rd(sin(x*.3)+hs(x,1)),1,9,ai('#74a868'));if(x%4===0)L(x,-6,x+hs(x,2)*4-2,-11-hs(x,3)*4,ai($n))});Z(7,i=>{const x=92+i*9+hs(i,4)*4;L(x,-6,x+1,-20-hs(i,5)*7,ai($n));R(x,-22-hs(i,5)*6,2,5,'#9a6a48')});
 R(0,-104,7,104,TK);R(0,-104,2,104,ai('#a08070'));L(6,-90,26,-112,TK,3);hj([[4,-120,16],[22,-122,16],[38,-114,12],[10,-134,12]],'#5a8a5a',VC,'#a8cc80');Z(16,i=>{const x=1+i*3.1,n=26+hs(i,6)*30;for(let j=0;j<n;j++)R(x+rd(sin(j*.14+i)*1.2),-114+j,1+(j%3===0),1,j%4?VC:'#a8cc80')});
 R(412,-74,8,24,ai(PI2));R(411,-76,9,3,CL);R(417,-73,3,23,sh(PI2,.2));rosa(411,-77,9,8);
 velo(262,-60,w-262,60)},
piso(w,h){ // césped, escalones de piedra y tierra con raíces; abajo, el hormiguero que junta pétalos y la cueva de los cuises
 R(0,0,w,h,'#7a5648');Z(w,x=>{const a=22+rd(3*sin(x/w*PI*6)+2*sin(x/w*PI*14)),b=a+40+rd(3*sin(x/w*PI*4));R(x,a,1,h,'#8a6450');P(x,a,'#a47c5c');R(x,b,1,h,'#6a4a46');R(x,b+44,1,h,'#5a403e')});
 Z(w*h/90,i=>{const x=hs(i,1)*(w-8),y=24+hs(i,2)*(h-28);if(i%4)R(x,y,2+hs(i,3)*4,1,i%2?'#a07a5c':'#5e4240');else{EB(x,y,6,4,$h);R(x+1,y,3,1,$b)}});
 for(const x0 of [14,192,236,330,404])F([-1,0,1],d=>{let x=x0,y=14;for(let j=0;j<16+d*4;j++){L(x,y,x+d*1.6+sin(j+x0)*1.4,y+3,j<8?'#a8785a':'#94684e',j<6?2:1);x+=d*1.6+sin(j+x0)*1.4;y+=3}});
 Z(w,x=>{R(x,3,1,11+hs(x,4)*5,x%3?'#5a9a58':'#4c8850');if(x%2)R(x,3,1,3+hs(x,5)*4,'#8cc070')});
 Z(19,i=>{const x=170+i*5;R(x,3,5,17,i%2?$b:'#bca484');R(x,3,1,17,'#8a7468')});R(170,3,95,1,'#e8d8b8');R(170,19,95,2,'#8a7468');
 R(0,0,w,3,'#f4f0c0');R(0,0,170,2,'#e4f0a8');R(262,0,w-262,2,'#e4f0a8');R(0,2,w,1,'#7a9a58');R(168,2,96,1,$h);
 {const T=$i1,Q='#5e4040',cam=(x,y,a,b)=>{EB(x,y,a,b,T);EB(x+2,y+2,a-4,b-4,Q)};tl([96,3,94,18,84,32,60,36],T,5);tl([86,30,108,40,128,36],T,5);tl([66,40,72,58,96,66,124,60],T,5);cam(40,28,34,18);cam(116,26,38,20);cam(80,56,44,22);
  Z(16,i=>EB(121+hs(i,1)*26,39+hs(i,2)*4-(i%4),3,3,[RS,$u1,$b1][i%3]));Z(5,i=>EB(47+i*4,39-(i%2),4,3,CL));const hor=(x,y,c)=>{R(x,y,2,2,$g);R(x+2,y,1,1,$g);R(x+3,y-1,2,2,$g);P(x+1,y+2,$g);P(x+3,y+1,$g);if(c)R(x+1,y-3,3,2,c)};
  hor(92,10,RS);hor(90,20,$b1);hor(80,33,RS);hor(100,37,$u1);hor(56,38);hor(70,52,RS);hor(104,63,$b1);EB(94,63,12,8,$g);EB(104,62,6,6,$g);R(104,59,6,2,$c);P(104,58,$c);P(107,58,$c);P(109,58,$c);P(107,64,CL);R(88,72,28,2,'#c87a90')}
 tl([336,52,352,66,360,74],$i1,6);EB(348,58,58,28,$i1);EB(351,61,52,23,'#5e4040');R(355,78,44,3,'#c8a070');EB(364,69,14,9,$j);EB(360,69,8,8,$j);P(362,72,INK);P(360,73,'#e88a90');EB(366,68,3,3,'#a07858');L(384,64,398,64,$q,1);Z(3,i=>{const a=384+i*6;R(a,65,1,2,$q);EB(a-1,66,4,5,$c);P(a,68,'#5e4040');P(a+1,68,'#5e4040')});EB(383,74,8,4,$x);EB(386,72,4,3,$b1);EB(290,30,52,30,$i1);EB(293,33,46,25,'#5e4040');R(296,52,40,3,'#c8a070');F([[300,$j,1],[311,'#a07858',.8],[321,$j,.8]],([x,c,s])=>{EB(x,52-9*s,13*s,9*s,c);EB(x-3*s,52-9*s,7*s,7*s,c);P(x-1,52-6*s,INK);EB(x,52-10*s,3,3,sh(c,.3))});R(328,43,6,9,'#f08a4a');R(329,41,1,3,'#6ab060');R(331,40,1,3,'#6ab060');
 },
vivo(w,t){const q=fl(t*2)%2,n=fl(t*3)%2;
 // botes: uno va, el otro vuelve, y el señor que rema dormido
 F([[0,'#e8a03c',0],[1,'#d8607a',125]],([k,c,d])=>crop(flipX(bote(k,c,(n+k)%2)),rd(200-(t*8+22+d)%250),-93,14,190));D(memo('puen',()=>draw(80,56,()=>{g.translate(-90,112);puente()})),90,-112); // los botes pasan por detrás del puente
 pon('rem'+q,128+rd(4*sin(t*.5)),-26,60,44,()=>{EB(-22,-3,46,2,'#b8e0e4');L(-2,-9,-20,-1-q*2,$j);gt(2,-5,{m:1,t:'#6a9a80',p:$w,bi:1,z:1,br:[[-6,-8],[5,-9]]});R(-3,-26,11,2,$c1);EB(-1,-29,7,5,$c1);pg([-20,-11,22,-11,16,-3,-14,-3],'#a86a48');R(-20,-11,42,2,'#d89a68');R(-14,-5,30,1,'#7a4a40');txt('Z',10+q*2,-34+q,CL);if(q)txt('Z',16,-41,CL)});
 // la pata y sus patitos
 {const x=112+rd(8*sin(t*.35));Z(4,i=>{const y=-12+rd(sin(t*3+i));pon('pt'+(i>0),x+i*9-(i?-3:0),y,22,14,()=>{{const s=i?0:1,c=s?CL:'#f0d060';EB(-4-s*2,-5-s,9+s*4,6+s,c);EB(-6-s*3,-8-s*2,5+s,5+s,c);R(-8-s*3,-6-s,2,1,'#e88a3a');P(-5-s*2,-7-s,INK);R(-6,0,12,1,'#d8f0f0')}})})}
 // la calesita gira: los de atrás pasan detrás del eje
 const G=[0,1,2,3].map(k=>{const a=t*.7+k*PI/2;return [k,rd(CX0+27*sin(a)),cos(a),rd(3*sin(t*2.6+k*1.7))]});
 for(const [k,x,c,y] of G)if(c<0){D(flipX(caba(k)),x-15,CY-46+y)}D(calEje(),CX0-15,CY-50);for(const [k,x,c,y] of G)if(c>=0)D(caba(k),x-15,CY-42+y);D(calTecho(),CX0-42,CY-90);
 // el calesitero ofrece la sortija
 pon('sor'+n,331,CY,34,36,()=>{gt(-3,0,{t:'#e8e0d0',b:$r,p:'#5a3a2a',bi:1,go:'#5a9a78',br:[[-4,-8],[8,-18+n*2]]});L(6,-18+n*2,11,-22+n*2,MA);EB(9,-22+n*2,5,7,'#d85a50');EB(10,-15+n*2,3,4,$c)});
 // la jardinera riega el rosedal
 pon('jar'+n,246,YP(246),44,34,()=>{gt(-4,0,{t:$w1,f:'#5a86b8',p:$l,l:1,br:[[2,-9],[6,-10]]});R(-9,-22,12,2,$c1);EB(-7,-25,8,5,$c1);R(3,-10,7,6,'#8ab0c8');L(10,-6,14,-11,'#8ab0c8',2);Z(5,i=>R(15+(i*3+n)%6,-10+i*2,1,2,'#c8ecf4'))})},
piezas:[{x:20,f:()=>S(76,[55,3],()=>{ // bote a pedal en el carro del muelle
  F([10,54],x=>{EB(x,43,12,12,'#3a3a5a');EB(x+3,46,6,6,$e)});R(4,42,68,5,'#a85a30');R(4,42,68,1,'#e89a5a');pg([0,25,76,25,70,43,8,43],'#2f8ae0');pg([4,36,73,36,70,43,8,43],'#1f5ab0');R(1,28,74,2,$d);EB(5,30,9,8,$d);EB(7,32,5,4,$i);cart('BOTES',44,31,$s1,'#c83a4a');tb(0,22,76,$e);
  R(18,14,9,9,$i);R(18,14,9,2,$t1);R(44,14,9,9,$i);R(44,14,9,2,$t1);F([15,59],x=>R(x,3,2,20,'#e8f0f8'));R(12,3,50,6,'#fff4e8');Z(50,i=>R(12+i,3,5,6,'#ff7a3a'),10);tb(12,1,50)}),pl:[[0,76,34],[12,62,55]]}],
obst:[{b:'wk',n:2,v:22,fps:5,x:142,f:i=>S(20,17,()=>{EB(5,6,14,8,$a);pg([15,7,21,4,20,10],$a);EB(9,7,8,5,'#a8c4f0');EB(2,0,8,8,'#1f9a5a');R(4,7,4,4,$a);R(4,7,4,1,$e);R(-1,4,4,2,$x1);P(4,3,$a);P(5,3,INK);EB(5,10,12,4,'#8a5030');F([[9,i],[13,1-i]],([x,d])=>{R(x-d,14,1,3,$x1);R(x-d-2,16,3,1,$x1)})})},
 {b:'rl',n:8,fps:10,v:34,x:226,f:i=>memo('ope',()=>giro(7,(u,v,r)=>r<4?$d:abs(v)<2?$e:v>0?'#e8383a':u<0?'#e8383a':'#2f6ad8'))[i]},
 {b:'fl',n:2,fps:7,v:54,y:[8,9],amp:1,x:306,f:i=>S(23,14,()=>{R(17,6,6,3,'#a85a28');EB(5,4,14,8,'#ffdc1a');EB(1,1,9,8,'#1f1a2e');R(1,2,8,1,$a);R(4,1,3,1,'#ffdc1a');R(3,7,5,2,$a);R(-1,4,3,2,'#4a4458');P(4,4,$a);PG(i?[[8,6],[17,6],[21,13],[13,12]]:[[8,6],[17,6],[20,-1],[13,0]],'#c8702a');PG(i?[[9,7],[14,7],[17,11]]:[[9,5],[14,5],[17,1]],'#f0a050')})}]};
CBA.esc.parque=eP;

/* == LA LUZ: tarde y noche según av, igual en todo el camino; y de noche se prenden los faroles */
const hal=(x,y,r)=>{EB(x-r,y-r,r*2,r*2,'#ffd89022');EB(x-r*.6,y-r*.6,r*1.2,r*1.2,'#ffe0a02c');EB(x-r*.3,y-r*.3,r*.6,r*.6,'#fff0c050')},foco=(x,y,i)=>{hal(x,y,6);R(x-1,y-1,2,2,i%2?'#fff0c0':'#ffc860')};
eJ.noche=()=>{F([11,27,145,161],x=>ar(x+2,-118,9,16,LU+'b0'));ar(82,-96,16,25,'#ffc06870');hal(90,-84,24);Z(4,i=>{const x=183+i*42;ar(x+3,-108,31,40,'#ffc87038');R(x+12,-93,14,25,LU+'80');hal(x+18,-100,11);if(i<3){ar(x+3,-58,31,44,'#ffc87034');hal(x+18,-47,15)}});EB(364,-111,24,24,'#fff0b0b0');L(376,-99,376,-107,NO);L(376,-99,382,-96,NO);hal(376,-99,24)};
eC.noche=()=>{Z(6,i=>{const x=190+i*35;if(i!==3)R(x+12,-84,11,26,LU+'b0');R(x+17,-84,1,26,BL);ar(x+7,-42,21,26,'#ffc87040');hal(x+17,-33,14);});Z(6,i=>ar(57+i*10,-99,4,13,LU));F([13,30,129,146],x=>ar(x+1,-100,9,19,LU+'90'));EB(82,-89,7,6,$r1);hal(85,-86,20);hal(4,-52,24);EB(0,-58,9,12,'#fff4d0');};
eP.noche=()=>{Z(12,i=>foco(98+i*5.6,-80-rd(12*sin(i/11*PI)),i));Z(9,i=>foco(262+i*8.5,-94+rd(6*sin(i/8*PI)),i));Z(9,i=>foco(340+i*8.5,-90,i));R(CX0-34,-97,68,42,'#ffb04026');EB(CX0-30,-98,60,44,'#ffd07028');F([169,199,229,261],x=>hal(x+1,YP(x)-23,15));Z(26,i=>R(116+hs(i,8)*22-i*.4,-66+i*2.2,4+hs(i,9)*9,1,'#ffe8b0a0'));Z(14,i=>R(160+hs(i,5)*240,-20-hs(i,6)*50-hs(i,5)*30,2,2,'#e8f08a'))};
let tarde=0,oscu=0;{const l0=CBA.lejos;if(l0)CBA.lejos=(a,u,av)=>{tarde=clamp((av-.3)/.3,0,1)*clamp((1.15-av)/.4,0,1);oscu=clamp((av-.5)/.3,0,1);l0(a,u,av)}}
for(const [id,e] of [['j',eJ],['c',eC],['p',eP]]){const pz=()=>F(e.piezas,p=>{const q=memo('pz'+id+p.x,p.f);D(q,p.x,1-q.height-rd(perfilE(e,p.x+q.width/2)))}),v1=e.vivo,v0=(w,t)=>{v1(w,t);pz()},w=e.w,up=156+(e===eP?50:0),al=up+130,capa=(k,c)=>memo('luz'+id+k,()=>draw(w+48,al,()=>{g.translate(24,up);if(!c){e.noche();for(let x=0;x<w;x++)R(x,-rd(perfilE(e,x+.5)),1,2,'#fff0dc90');return}e.fondo(w);v0(w,1);for(let x=0;x<w;x++)R(x,-rd(perfilE(e,x+.5)),1,al,BL);g.globalCompositeOperation='source-atop';R(-24,-up,w+48,al,c)}));
 e.vivo=(w,t)=>{v0(w,t);const o=g.globalAlpha;F([[capa(1,'#f07a68'),tarde*.22],[capa(2,'#222a62'),oscu*.56],[capa(3),oscu]],([c,k])=>{if(k>.02){g.globalAlpha=o*k;D(c,-24,-up)}});g.globalAlpha=o*max(tarde*.22,oscu*.55);pz();g.globalAlpha=o}}
}
/* Córdoba, parte c: las aguas danzantes frente a los Capuchinos (pastor), la feria de Güemes (guemes) y el baile de cuarteto (cuarteto). */
{
const M={},memo=(k,f)=>M['cbac_'+k]||(M['cbac_'+k]=f());
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+3.3)*43758.5453;return q-fl(q)};
const CR='#fff2da',BL='#f4ead8',PO='#a8906e',LA='#b8684a',TE='#c06a48',VE='#4f8a5a',VC='#7aa860',VO='#3c6a50',AM='#f0c848',RO='#e88a9c',AZ='#4a7ab4',CE='#8cc0dc',TQ='#4aa8a4',VI='#8a6ab0',MD='#8a5a40',ML='#c08a58',MO='#583c40',HI='#5a5470',LZ='#ffd890',FU='#d8527e';
const PE=['#e09858','#9290a4','#f4ead8','#564a60','#c49a70'],SK=['#f0c49c','#dca478','#c08860','#8a5c40'];
const N=(n,f)=>{for(let i=0;i<n;i++)f(i)},F=(l,f)=>l.forEach((q,i)=>f(q,i));
const par=l=>l.flatMap((q,i)=>i%2?[]:[[q,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,n,...l)=>TL(par(l),c,n);
const Q=(x,y,w,h,c,l)=>{R(x,y,w,h,c);R(x,y,w,1,l||lt(c,.35))};
const en=(x,y,f)=>{g.save();g.translate(x,y);f();g.restore()};
const TP=(k,n,w,h,f)=>memo(k,()=>Array.from({length:n},(_,i)=>draw(w,h,()=>{g.translate(w>>1,h-2);f(i)}))); // n poses ancladas en los pies
const pon=(cv,x,y)=>g.drawImage(cv,rd(x)-(cv.width>>1),rd(y)-cv.height+2);
const so=(c,k=.2)=>mix(c,'#5a4a80',k),ai=(c,k=.16)=>mix(c,'#f0e6dc',k);

/* -- vecinos: michi de 21 px (cabeza y cuerpo) y persona de 21 px */
const cab=(x,y,r,o={})=>{const c=o.c||PE[0],d=o.d||1,h=rd(r*1.65),t=y-(h>>1),s=so(c,.24);
 F([-1,1],q=>{pg(q*d<0?s:c,x+q*r+.5,y,x+q*r*.92+.5,t-r*.5,x+q*r*.18+.5,t+1);P(x+q*(r-2),t,'#e89a8c')});
 EB(x-r,t,r*2+1,h,c);if(o.ra)F([-1,0,1],q=>R(x+q*2+d-1,t+(q?1:0),1,2,s));EB(x+d*r*.18-r*.6,y+r*.02,r*1.2+1,r*.75,lt(c,.5));
 F([-1,1],q=>{const ex=rd(x+d*r*.2+q*r*.45),ey=rd(y-r*.14);if(o.z)R(ex-1,ey,2,1,INK);else R(ex,ey-1,1,2,INK)});
 const nx=rd(x+d*r*.2),ny=rd(y+r*.16);if(o.ab)EB(nx-1,ny+1,3,3,'#8a2c3c');P(nx,ny,'#d84a60')};
const mi=(x,y,o={})=>{const d=o.d||1,c=o.c||PE[0],T=y-(o.s?16:20),k=o.t||AZ,cs=so(c);
 tl(cs,2,x-d*3,y-3,x-d*8,y-4,x-d*9,y-9,x-d*7,y-12);if(o.s)R(d>0?x:x-7,y-3,8,3,c);else{R(x-4,y-4,3,4,cs);R(x+1,y-4,3,4,c)}
 pg(k,x-3,T+9,x+4,T+9,x+5,T+17,x-4,T+17);R(d>0?x-4:x+3,T+11,2,6,so(k));if(o.dl)R(x-2,T+11,5,6,o.dl);
 (o.br||[[-6,6],[6,6]]).forEach((m,i)=>{const a=x+(i?3:-3);L(a,T+11,x+m[0],T+11+m[1],i?k:so(k,.15),2);R(x+m[0]-1,T+10+m[1],3,3,c)});
 cab(x,T+5,6,o);if(o.go)o.go(x,T)};
const siesta=(x,y,c)=>{const s=so(c,.25);EB(x-9,y-9,19,10,c);EB(x-6,y-9,13,4,lt(c,.25));tl(s,2,x+8,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-9,y-10,x-6,y-7);pg(c,x-1,y-4,x-2,y-10,x-5,y-7);EB(x-10,y-8,10,8,c);EB(x-9,y-4,7,3,lt(c,.5));R(x-8,y-4,2,1,INK);R(x-4,y-4,2,1,INK);P(x-6,y-3,'#d84a60')};
// o: d mirada, k piel, t ropa, b pantalón, f pollera, h pelo, la pelo largo, ro rodete, bi bigote, g gorra, s sentado, br manos, dl delantal, ri ríe, z duerme
const ge=(x,y,o={})=>{const d=o.d||1,s=o.k||SK[0],t=o.t||AZ,h=o.h||'#4a3228',u=o.s?5:0,A=(a,b,w,z,c)=>R(d>0?x+a:x-a-w+1,y+b+u,w,z,c),b=o.b||'#5a5c84';
 if(o.la)A(-4,-20,3,9,h);if(o.s){A(-2,-8,8,3,o.f||b);A(4,-7,2,3,o.f||b);A(4,-5,3,1,'#5a4a68')}else{if(o.f)pg(o.f,x-3,y-9,x+4,y-9,x+6,y-1,x-5,y-1);else{A(-2,-7,2,6,so(b));A(1,-7,2,6,b)}A(-2,-1,3,1,'#5a4a68');A(1,-1,3,1,'#5a4a68')}
 A(-3,-15,7,8,t);A(-3,-15,1,8,so(t,.25));if(o.dl)A(-1,-13,5,7,o.dl);EB(x-3,y-21+u,7,7,s);A(-3,-21,7,2,h);A(-3,-20,2,4,h);
 if(o.z){A(0,-17,2,1,INK);A(3,-17,1,1,INK)}else{A(1,-18,1,1,INK);A(3,-18,1,1,INK)}if(o.ri)A(1,-16,3,1,'#a83a50');if(o.bi)A(1,-16,3,1,h);if(o.ro)EB(x-d*2-3,y-24+u,6,5,h);if(o.g){A(-3,-22,7,3,o.g);A(3,-20,3,1,so(o.g,.3))}
 (o.br||[[-4,-8],[4,-8]]).forEach((m,i)=>{L(x+(i?3:-3),y-14+u,x+m[0],y+m[1]+u,so(t,i?.05:.25),2);R(x+m[0],y+m[1]+u,2,2,s)})};

/* -- arquitectura y plantas */
const arco=(x,y,w,h,c)=>{EB(x,y,w,w,c);R(x,y+w/2,w,h-w/2,c)};
const oji=(x,y,w,h,c)=>{const H=w*.866;for(let j=0;j<h;j++){const m=j<H?sqrt(max(0,w*w-(H-j-.5)**2))-w/2:w/2;if(m>0)R(x+w/2-m,y+j,m*2,1,c)}}; // arco en punta
const mata=(x,y,w,h,a,b,c,s=1)=>{N(w*h/14,i=>{const u=hs(i,s),v=hs(i,s+1),m=1-abs(u-.5)*1.1,q=hs(i,s+2);EB(x+u*w-3,y+h*(1-m)*.5+v*h*m-2,6+q*2,5,q<.3?a:q<.72?b:c)})};
const cartel=(s,x,y,c,k=1,l=CR)=>{const n=tw(s,k)+8,h=5*k+6;Q(x-n/2,y,n,h,c);R(x-n/2,y+h-1,n,1,so(c,.3));txt(s,x+.5,y+3,l,k,.5)};
const maceta=(x,y,c=TE,f=FU)=>{pg(c,x-4,y-7,x+5,y-7,x+3,y,x-2,y);R(x-5,y-8,11,2,lt(c,.25));EB(x-6,y-15,13,9,VE);EB(x-4,y-15,6,4,VC);F([[-5,-16],[0,-18],[4,-15],[-1,-13]],([a,b])=>{EB(x+a-1,y+b,4,4,f);P(x+a,y+b+1,lt(f,.5))})};
const colgada=(x0,y0,x1,y1,c,s=6)=>{const Y=x=>{const u=(x-x0)/(x1-x0);return rd(y0+(y1-y0)*u+4*s*u*(1-u))};for(let x=x0;x<=x1;x++)P(x,Y(x),c);return Y};
const velo=(x,y,w,h)=>N(4,i=>R(x-i*3,y-h+i*7,w+i*6,h-i*7,'#f6ecdc18')); // aire entre el decorado y lo que se juega
const paloma=(x,y,d=1,c='#9a98b0')=>{EB(x-4,y-6,9,5,c);EB(x+(d>0?2:-5),y-9,4,5,c);R(d>0?x-7:x+4,y-5,4,2,so(c));P(x+d*4,y-8,INK);P(x+d*6,y-7,AM);P(x-1,y-1,'#d86a5c');P(x+1,y-1,'#d86a5c')};
const X=CBA.esc;

/* == PASTOR: el Paseo del Buen Pastor y sus aguas danzantes, con los Capuchinos rayados y su única aguja; en la torre sin aguja, un michi la completa */
const banda=(x,y,w,h,k=0)=>{N(h,j=>{const q=((j+k)/4|0)%4,c=ai(['#ecd8b4','#cc9276','#e4cca8','#a8948c'][q],.12);R(x,y+j,w,1,c);R(x+w*.76,y+j,w*.24+.5,1,so(c,.2));if((j+k)%4===3)R(x,y+j,w,1,so(c,.1))})};
const AGC=[['#48b8e8','#a8e8fc'],['#e868b0','#ffc0e0'],['#f0a838','#ffe49a'],['#50c088','#b8f4c8']]; // colores del agua
const CH=[96,284]; // las dos columnas
X.pastor={w:420,sopla:[[96,44,60],[284,44,60]],
fondo(w){const cx=212;
 // explanada y espejo de agua
 // el Buen Pastor: galería de arcos vidriada, capilla con campanita
 const m='#e8c8a0';R(0,-62,92,62,ai(m));R(0,-66,94,4,ai(BL));R(0,-62,94,1,so(m,.3));N(14,i=>R(2+i*6.6,-60,3,2,so(m,.14)));
 F([4,70],x=>{arco(x,-48,20,48,ai(BL));arco(x+2,-46,16,46,'#6a8494');arco(x+3,-45,14,20,'#8aa8b0');R(x+9,-46,2,46,ai(BL));R(x+2,-30,16,2,ai(BL));L(x+4,-14,x+8,-24,'#c0dce0');});
 pg(ai('#dcb48c'),24,-78,47,-94,70,-78);R(26,-78,42,78,ai('#f0d4ac'));R(60,-78,8,78,so('#f0d4ac',.2));tl(ai(BL),2,23,-78,47,-95,71,-78);R(23,-78,49,3,ai(BL));R(23,-75,49,1,so(m,.35));
 F([28,63],x=>{R(x,-74,4,74,ai(BL));R(x+3,-74,1,74,so(BL,.2))});EB(39,-70,17,17,ai(BL));EB(41,-68,13,13,'#6a8494');F([[45,-66,AM],[49,-63,RO],[44,-61,CE]],([x,y,c])=>EB(x-1,y,4,4,c));
 arco(36,-46,23,46,ai(BL));arco(39,-43,17,43,'#7a4a40');R(47,-42,1,42,MO);N(4,i=>{R(41,-32+i*8,5,6,'#94604c');R(49,-32+i*8,5,6,'#94604c')});
 R(40,-108,15,14,ai('#f0d4ac'));R(51,-108,4,14,so('#f0d4ac',.2));arco(44,-105,7,10,'#b0d4e4');EB(45,-102,5,5,AM);R(47,-98,1,2,MO);pg(ai(TE),38,-108,47.5,-116,57,-108);R(47,-122,1,6,MO);R(45,-120,5,1,MO);
 cartel('BUEN PASTOR',47,-56,'#8a4a48');
 // techo de tejas y paloma
 F([[2,22],[72,20]],([x,n])=>{N(n/4|0,i=>EB(x+i*4,-69,5,4,ai(TE,.1)))});paloma(84,-69,-1);paloma(8,-69);
 // torre de ladrillo de Nueva Córdoba, con sus balcones
 const e=352;R(e,-140,68,140,ai(LA,.12));N(17,j=>N(18,i=>{if(hs(i,j)>.72)R(e+1+i*3.8,-138+j*8,3,1,so(LA,.12));if(hs(i,j+9)>.8)R(e+1+i*3.8,-134+j*8,3,1,lt(LA,.2))}));R(e-2,-143,72,4,ai(BL));R(e,-139,68,1,so(LA,.4));R(e,-139,4,139,lt(LA,.12));
 N(3,k=>{const y=-128+k*34;R(e,y+27,68,3,ai('#d8c8b8'));R(e,y+30,68,1,so(LA,.35));F([6,38],(x,i)=>{R(e+x,y,24,27,'#5a6478');R(e+x,y,24,2,so(LA,.4));R(e+x+1,y+3,10,24,'#7a90a4');R(e+x+13,y+3,10,24,'#6c8298');L(e+x+3,y+16,e+x+8,y+7,'#a8c4d0');if((k+i)%2){R(e+x+14,y+3,9,23,'#e8c890');pg('#d89a6a',e+x+14,y+3,e+x+19,y+3,e+x+14,y+22)}R(e+x-2,y+16,28,1,CR);N(10,q=>R(e+x-2+q*3,y+16,1,11,ai('#d8c8b8')))})});
 en(e+20,-103,()=>ge(0,-2,{t:TQ,k:SK[1],br:[[-4,-9],[6,-10]]}));R(e+4,-114,28,1,CR);N(10,q=>R(e+4+q*3,-114,1,11,ai('#d8c8b8')));mata(e+36,-84,26,14,VO,VE,VC,4);R(e+38,-74,22,3,TE);siesta(e+20,-67-2,PE[2]);
 // los Capuchinos: nave, dos torres, una sola aguja
 const T=(x,al)=>{banda(x,-al,30,al-8);F([x-1,x+26],a=>{banda(a,-al-2,5,al-6,2)});F([-46,-74],y=>{R(x-2,y,34,2,ai('#f0e0c4'));R(x-2,y+2,34,1,so(PO,.3))});oji(x+9,-70+2,12,20,ai('#f0e0c4'));oji(x+11,-66,8,16,'#5c6a88');R(x+14,-64,2,14,ai('#f0e0c4'));F([7,17],a=>{oji(x+a,-al+8,7,20,'#5c6a88');R(x+a,-al+18,7,1,ai('#f0e0c4'));R(x+a,-al+22,7,1,ai('#f0e0c4'))});oji(x+7,-40,16,32,ai('#f0e0c4'));oji(x+9,-37,12,29,'#7a4a44');R(x+14,-34,2,26,MO)};
 const TJ='#7c86a4';banda(180,-98,64,90);T(150,106);T(244,106);
 // frontón con galería y la rosa grande
 pg(ai('#ecd8b4'),180,-97,cx,-124,244,-97);pg(ai('#cc9276'),186,-98,cx,-120,238,-98);pg(ai('#ecd8b4'),192,-98,cx,-115,232,-98);tl(ai('#f0e0c4'),2,180,-98,cx+1,-125,245,-98);oji(207,-113,10,13,'#5c6a88');R(211,-110,2,10,ai('#f0e0c4'));R(cx-1,-133,2,8,PO);R(cx-3,-131,6,2,PO);
 R(180,-97,64,2,ai('#f0e0c4'));R(180,-95,64,1,so(PO,.3));EB(cx-20,-93,41,41,so('#cc9276',.15));EB(cx-19,-92,39,39,ai('#f0e0c4'));EB(cx-16,-89,33,33,'#4c5a80');
 N(12,i=>{const a=i*(2*Math.PI)/12;EB(cx-2+rd(cos(a)*12),-75+rd(sin(a)*12),5,5,ai([RO,AM,CE,VC][i%4],.08));L(cx,-73,cx+cos(a+.26)*16,-73+sin(a+.26)*16,ai('#f0e0c4'))});EB(cx-5,-78,11,11,ai('#f0e0c4'));EB(cx-3,-76,7,7,ai('#e07a6a',.05));
 R(180,-51,64,2,ai('#f0e0c4'));N(9,i=>{oji(182+i*7,-48,5,9,'#6c6a80')});R(180,-39,64,1,so(PO,.3));
 F([[183,14,26],[cx-10,20,31],[227,14,26]],([x,a,h])=>{oji(x-1,-9-h,a+2,h+1,ai('#f0e0c4'));oji(x+1,-6-h,a-2,h-2,'#7a4a44');R(x+a/2-.5,-h,1,h-8,MO);F([.25,.75],q=>R(x+a*q-1,-20,2,3,AM))});
 // la aguja de pizarra (a la derecha, como en la de verdad; la izquierda quedó trunca) y sus pináculos
 F([[151,8],[175,8]],([x,h])=>{pg(ai('#cc9276'),x,-107,x+2,-107-h,x+5,-107)});F([[245,8],[270,8]],([x,h])=>pg(ai('#cc9276'),x,-107,x+2,-107-h,x+5,-107));
 N(39,j=>{const m=(j+1)/39*11;R(259-m,-146+j,m*2,1,ai(j%8<2?'#d8a888':TJ,.1));R(259+m*.3,-146+j,m*.7,1,so(TJ,.28))});R(258,-150,2,5,PO);
 R(152,-110,27,4,ai('#f0e0c4'));N(5,i=>R(152+i*6,-113,3,3,ai('#f0e0c4')));
 // el michi que hace de aguja, con su gorro en punta
 mi(165,-110,{c:PE[1],t:'#6a7498',br:[[-2,5],[3,5]],go:(x,y)=>{pg('#5a6490',x-3,y+1,x+.5,y-10,x+4,y+1);R(x-3,y,7,1,AM)}});
 R(146,-10,132,3,ai('#e8dcc8'));R(142,-7,140,3,ai('#d8c8b4'));R(138,-4,148,4,ai('#c8b8a4'));
 // lapacho rosado
 tl(so(MD,.15),4,334,0,335,-26,330,-44);tl(so(MD,.15),3,335,-26,344,-46);tl(so(MD,.1),2,332,-36,320,-52);mata(306,-88,50,50,'#c86a94','#e890b0','#f8bcd0',7);mata(312,-90,34,22,'#e890b0','#f8bcd0','#ffd8e4',8);
 // gradas con pasto a la derecha
 N(4,i=>{const x=344+i*4,y=-8-i*9;R(x,y,w-x,9,ai('#d0b898',.1));R(x,y,w-x,2,ai('#f0e0c8'));R(x,y+8,w-x,1,so(PO,.2));if(i%2){R(x+4,y-2,w-x-4,2,VE);for(let q=x+4;q<w-3;q+=3)R(q,y-3-(q%2),2,2,q%4?VC:VE)}});
 ge(362,-6,{s:1,d:-1,t:'#e8a040',h:'#6a4030',la:1,br:[[-2,-9],[-5,-13]]});R(355,-14,4,3,'#e8b060');ge(384,-6,{s:1,t:'#7a9ac8',k:SK[2],br:[[2,-8],[6,-10]]});R(390,-9,4,2,'#e8b060');
 pg('#d8a868',370,-9,379,-9,377,-4,372,-4);N(3,i=>EB(370+i*3,-12,4,4,'#f0c078'));ge(402,-24,{s:1,d:-1,t:'#a86a9c',h:'#c8c4d0',ro:1,br:[[-2,-9],[-6,-11]]});mi(376,-26,{s:1,c:PE[0],t:'#e8dcc0',br:[[4,2],[6,3]]});
 // espejo de agua con su borde de granito
 R(20,-13,316,13,ai('#d8ccbc'));R(22,-11,312,11,'#5c9cb8');N(70,i=>R(24+hs(i,1)*300,-10+hs(i,2)*9,5+hs(i,3)*9,1,['#88c4d4','#4a84a4','#a8dce0'][i%3]));R(20,-13,316,1,CR);N(16,i=>R(28+i*20,-13,1,2,so(PO,.2)));
 R(-2,-10,24,10,ai('#d8ccbc'));R(-2,-10,24,1,CR);
 velo(20,0,60,40);velo(146,0,130,40)},
brilla(w,t){ // las dos columnas que levantan; de noche brillan sobre la oscuridad
 F(CH,(x,j)=>{const k=fl(t*.42+j*2)%4,q=fl(t*11+j)%4;pon(TP('agua'+k,4,60,76,i=>{const [c,l]=AGC[k];
  R(-21,-56,42,56,c+'58');R(-17,-60,34,60,c+'50');
  N(9,n=>{const a=-20+n*4.8,h=[50,56,59,62,63,62,59,55,49][n];R(a,-h,3,h,n%2?c+'d0':l+'c0');R(a,-h,1,h,'#ffffff80');N(4,m=>{const y=(m*17+n*7-i*4+68)%h;R(a,-y-5,2,6,'#ffffff')});EB(a-2,-h-3,7,6,n%3===1?l:'#ffffff')});
  N(10,n=>{const s=n%2?1:-1,u=(n*.31+i/4)%1;R(s*(20+u*6)+(n%3),-54+u*46,1,2,l)});EB(-26,-4,52,6,'#ffffffb0');N(6,n=>EB(-25+n*9+(i%2)*2,-5+(n+i)%2,6,4,'#ffffff'))})[q],x+22,2)});},
noche(){ // lo que queda prendido cuando cae el sol
 F([6,72],x=>arco(x,-46,16,46,'#ffd89098'));EB(41,-68,13,13,'#ffe0a8c0');EB(196,-89,33,33,'#ffb87050');N(12,i=>{const a=i*(2*Math.PI)/12;EB(210+rd(cos(a)*12),-75+rd(sin(a)*12),5,5,['#ff9ab0','#ffe080','#a0e4ff','#b0f0a0'][i%4])});F([157,167,251,261],x=>oji(x,-98,7,20,'#ffd890'));F([161,255],x=>oji(x,-66,8,16,'#ffd890'));F([[184,-32],[203,-37],[228,-32]],([x,y],i)=>oji(x,y,i===1?18:12,-y-9,'#ffc070b0'));
 N(3,k=>F([6,38],(x,i)=>{if((k+i)%2)R(366-8+x,-125+k*34,24,24,'#ffd89090')}))},
piso(w,h){ // granito y, abajo, la sala de máquinas del agua
 R(0,0,w,h,'#6c6470');
 N(h/9+1,j=>{for(let x=-(j%2)*11;x<w;x+=22){const c=['#8a7c84','#94868a','#80747e'][fl(hs(x,j)*3)];R(x,14+j*9,21,8,c);R(x,14+j*9,21,1,lt(c,.18))}});
 R(0,0,w,14,'#b8a898');for(let x=0;x<w;x+=20){R(x,4,19,9,x%40?'#ccbcaa':'#c0ae9e');R(x,4,19,1,'#e0d0bc')}R(0,0,w,3,CR);R(0,3,w,1,'#a08c88');
 F(CH,x=>{R(x-2,0,48,5,'#3c4a68');N(9,i=>R(x+i*5,0,3,2,'#a8e8fc'));R(x-2,3,48,2,'#6a7a98');
  F([6,20,34],a=>{R(x+a,5,5,24,'#5a88a8');R(x+a,5,2,24,'#9cc8dc')});R(x-2,28,50,8,'#4a7898');R(x-2,28,50,2,'#8ab8d0');F([2,16,30],(a,i)=>{EB(x+a+2,8,8,7,AGC[(i+(x>200?1:0))%4][0]);EB(x+a+4,9,4,3,CR)})});
 R(142,30,140,5,'#4a7898');R(142,30,140,1,'#8ab8d0');R(0,31,94,4,'#4a7898');R(0,31,94,1,'#8ab8d0');R(332,31,88,4,'#4a7898');R(332,31,88,1,'#8ab8d0');F([160,262,50,360],x=>{R(x,28,6,9,'#6a98b4');R(x+1,28,2,9,'#a8d0e0')});
 // la cabina: la michi que toca el agua como un piano
 const y=62;R(172,24,80,42,'#4a4058');R(172,24,80,2,'#a08c88');R(176,28,72,36,'#5c5070');en(204,y,()=>{mi(-6,0,{c:PE[2],t:FU,br:[[7,1],[9,3]],ra:0});Q(2,-10,28,4,'#c08a58');R(4,-6,2,8,MD);R(26,-6,2,8,MD);N(8,i=>R(4+i*3,-12,2,2,AGC[i%4][0]));R(-24,-28,16,12,'#2c3854');N(6,i=>R(-22+i*2,-18-[3,6,8,5,7,3][i],1,[3,6,8,5,7,3][i],AGC[i%4][1]));EB(20,-30,8,8,CR);L(24,-26,26,-28,INK);txt('LA',-4,-30,AM)});R(172,63,80,3,'#a08c88');
 F([[40,70],[330,74]],([x,y])=>{EB(x-14,y-14,28,26,'#5a88a8');EB(x-11,y-12,16,14,'#7ab0cc');R(x-18,y+8,36,4,'#4a4058');EB(x-4,y-5,8,8,CR);L(x,y-1,x+2,y-3,INK);R(x-2,36,4,y-49,'#4a7898')})},
vivo(w,t){
 // chorros chicos del fondo: una ola que baila
 N(11,i=>{const x=146+i*12.6,k=fl(t*.5+i*.18)%4,h=fl(3+2.9*sin(t*2.2+i*.7));pon(TP('chi'+k,6,9,30,q=>{const a=6+q*4,[c,l]=AGC[k];R(-1,-a,3,a,c+'b0');R(0,-a,1,a,l);R(-1,-a-1,3,2,'#ffffff');P(-3,-a+1,l);P(3,-a+2,l);P(-3,-a+6,l);P(4,-a+7,l);P(-2,-a-1,l);P(2,-a,l);EB(-4,-2,9,3,l+'a0')})[clamp(h,0,5)],x,-5)});
 // nene que baila bajo el agua con piloto, vecina del balcón, y la que come criollitos
 const s=fl(t*3)%2;pon(TP('nene',2,24,30,i=>{en(0,-i*2,()=>{ge(0,0,{t:AM,b:AM,g:AM,br:i?[[-7,-16],[6,-17]]:[[-7,-9],[6,-9]],ri:1})});N(4,q=>P(-8+q*5,-1-(q+i)%2*3,'#c8f4ff'))})[s],222,-10);
 pon(TP('nena',2,24,30,i=>{en(0,-(1-i)*2,()=>{ge(0,0,{d:-1,t:FU,f:FU,la:1,h:'#6a4030',br:i?[[-7,-9],[6,-9]]:[[-7,-16],[6,-17]],ri:1})})})[s],196,-10);
 pon(TP('foto',2,26,30,i=>{ge(0,0,{t:'#6a9a8a',k:SK[1],h:'#5a4a48',bi:1,br:[[5,-12],[6,-11]]});R(6,-16,5,6,'#3a3a54');if(i)R(11,-15,2,2,'#ffffff')})[fl(t*1.3)%5?0:1],60,-10);
 N(5,i=>{const u=(t*.16+i/5)%1;R(306+i*10+sin(t+i)*5,-60+u*56,2,1,i%2?'#f8bcd0':'#e890b0')})},
obst:[
 {b:'st',x:36,f:()=>S(20,14,()=>{F([[2,1],[7,-1],[12,1],[5,3],[10,3]],([x,y])=>{EB(x,y,6,5,'#f0a840');R(x+1,y+1,3,1,'#ffe0a0');P(x+3,y+3,'#c87828')});pg('#d8402c',0,6,20,6,17,14,3,14);N(5,i=>R(1+i*4,6,2,8-(i%4?0:3),'#fff4e0'));R(0,6,20,2,'#fff4e0')})},
 {b:'wk',n:2,v:26,fps:7,x:190,f:i=>memo('perro'+i,()=>S(23,[16,2],()=>{const c='#c87838';F([[5,i],[8,1-i],[16,i],[19,1-i]],([x,d])=>R(x-d,11,2,5-d,'#8a4a28'));EB(4,5,17,8,c);R(7,4,11,6,'#3ab0e8');R(7,6,11,2,'#ffffff');R(7,9,11,1,'#1f7ab0');EB(0,0,10,9,c);EB(-1,4,6,5,'#ffe0b0');P(0,5,INK);R(3,3,1,2,INK);EB(6,1,4,8,'#8a4a28');R(2,8,2,2,'#f0607a');tl(c,2,20,7,22,3-i*2);P(12,1-i,'#a8f0ff');P(17,0+i,'#a8f0ff');P(21,0,'#a8f0ff')}))},
 {b:'fl',n:2,v:52,fps:4,y:[7,9],amp:1,x:372,f:i=>memo('parag'+i,()=>S(23,15,()=>{const y=i;L(9,8+y,21,8-y,'#6a4a3a',2);L(21,8-y,21,11-y,'#6a4a3a',2);pg('#ffd23a',9,-1+y,3,2+y,0,7+y,9,7+y);pg('#e8384c',0,7+y,9,7+y,9,15-i,3,12);pg('#e8384c',9,-1+y,13,1+y,11,7+y,9,7+y);pg('#ffd23a',9,7+y,11,7+y,13,12,9,14);R(2,4+y,3,1,'#fff4c0');P(-1,7+y,INK)}))}]};

/* == GÜEMES: la feria de artesanos entre casas bajas; un titiritero trabaja desde su balcón, el mural tapa la medianera y en el patio de la parra gira el torno */
const flor=(x,y,r,c,k=6,m=AM)=>{N(k,i=>{const a=i*6.283/k+.3;EB(x+cos(a)*r*.6-r*.5,y+sin(a)*r*.6-r*.5,r,r,i%2?c:lt(c,.16))});N(k,i=>{const a=i*6.283/k+.3;L(x+cos(a)*r*.35,y+sin(a)*r*.35,x+cos(a)*r*.75,y+sin(a)*r*.75,so(c,.25))});EB(x-r*.35,y-r*.35,r*.7+1,r*.7+1,m);EB(x-r*.15,y-r*.25,r*.3+1,r*.3+1,lt(m,.5))};
const reja=(x,y,w,h,c)=>{for(let i=0;i<=w;i+=3)R(x+i,y,1,h,c);R(x-1,y,w+3,1,c);R(x-1,y+h/2,w+3,1,c);R(x-1,y+h,w+3,1,c)};
const puerta=(x,y,w,h,c)=>{R(x-2,y-h-3,w+4,h+3,ai(BL));R(x-3,y-h-4,w+6,2,CR);R(x,y-h,w,h,c);R(x+1,y-h+1,w-2,6,'#f0d8a0');R(x+w/2,y-h,1,h,so(c,.4));F([1,w/2+2],a=>{R(x+a,y-h+9,w/2-3,9,so(c,.22));R(x+a,y-h+21,w/2-3,h-24,so(c,.22));R(x+a,y-h+9,w/2-3,1,lt(c,.3))});P(x+w/2-1,y-14,GOLD);R(x-2,y-2,w+4,2,ai('#d8ccbc'))};
const casa=(x,y,w,h,c,n=1)=>{R(x,y-h,w,h,c);R(x+w-4,y-h,4,h,so(c,.18));R(x,y-9,w,9,so(c,.24));R(x,y-9,w,1,lt(c,.2));R(x-1,y-h-3,w+2,4,ai(BL));R(x-1,y-h+1,w+2,1,so(c,.35));R(x,y-h+4,w,1,lt(c,.3));if(n){R(x,y-h-12,w,9,c);N(w/6-1,i=>{EB(x+4+i*6,y-h-10,4,6,ai(BL));R(x+5+i*6,y-h-10,1,6,so(c,.15))});R(x-1,y-h-14,w+2,3,ai(BL))}N(w*h/220,i=>R(x+4+hs(i,x)*(w-14),y-h+8+hs(i,x+1)*(h-20),4+hs(i,3)*5,1,i%2?lt(c,.22):so(c,.1)))};
const pote=(x,y,w,h,c)=>{N(h,j=>{const u=j/(h-1),m=max(1,rd(w/2*(u<.18?.62:u<.3?.5:.5+.5*sin((u-.3)*2.9+.35))));R(x-m,y-h+j,m*2+1,1,c);R(x-m+1,y-h+j,max(1,m*.5),1,lt(c,.3));R(x+m*.5,y-h+j,m*.5+1,1,so(c,.2))});R(x-w*.3,y-h*.55,w*.6,1,lt(c,.6))};
X.guemes={w:400,perfil:[[124,-24,40,4],[286,24,40,4]],
fondo(w){const b=24,pi=x=>rd(-perfilE(X.guemes,x));
 // el almacén de la esquina, mostaza
 casa(0,0,56,72,ai('#e0a448'));puerta(7,0,16,33,ai('#3f7a6a'));R(33,-37,16,25,ai(BL));R(35,-35,12,21,'#5c6484');pg('#f4e0c0',35,-35,41,-35,35,-20);pg('#f4e0c0',47,-35,42,-35,47,-20);reja(35,-35,12,20,'#4a4660');R(32,-12,18,2,CR);cartel('ANTIGUO',28,-56,'#7a3c4a');siesta(40,-86,PE[1]);maceta(9,-86,TE,AM);
 // casa de dos pisos con balcón: el taller de títeres
 casa(56,0,72,104,ai('#5aa8a8'),0);R(55,-107,74,4,ai(BL));N(9,i=>EB(58+i*8,-113,6,8,ai('#5aa8a8',.3)));R(55,-115,74,3,ai(BL));R(56,-50,72,3,ai(BL));R(56,-47,72,1,so('#5aa8a8',.35));
 F([64,104],x=>{R(x-2,-92,18,40,ai(BL));R(x,-90,14,38,x>70?'#5c6484':'#f0cc88');R(x+7,-90,1,38,ai(BL));R(x,-78,14,1,ai(BL));F([-7,16],q=>{R(x+q,-90,5,38,ai('#d86a50'));N(12,j=>R(x+q,-88+j*3,5,1,so('#d86a50',.2)))})});cartel('TÍTERES',92,-101,'#d86a50');
 // la medianera con su mural de flores y pájaros
 for(let x=132;x<232;x++){const y=pi(x);R(x,-92,1,92+y,'#2f5a78');R(x,y-13,1,13,ai('#b89888'));if(x%9===0)R(x,y-13,1,13,so('#b89888',.15))}R(128,-95,107,4,ai(BL));R(128,-91,107,1,so('#2f5a78',.4));R(128,-92,5,102,ai('#c8a890'));R(230,-92,5,b+92,ai('#c8a890'));R(233,-92,2,b+92,so('#c8a890',.25));
 EB(178,-88,44,44,'#3f7490');EB(184,-82,32,32,'#e8a050');EB(188,-78,24,24,'#f8cc70');
 N(14,i=>{const x=138+i*6.6,h=12+hs(i,2)*22;tl(i%2?'#5a9a6a':'#7ab87a',2,x,min(pi(rd(x)),b)-14,x+3,-6-h*.4,x-2+hs(i,3)*8,-h);EB(x-6,-h*.5,8,4,'#5a9a6a');EB(x+2,-h*.8+4,8,4,'#7ab87a')});
 flor(150,-32,18,'#e06a8c');flor(178,-20,15,'#f0e4d0',7,'#e8a040');flor(212,-32,19,'#8a78c8',7);flor(196,-4,11,'#e8784a');flor(143,-64,11,'#f0c060',6,'#b85a40');flor(221,-66,9,'#e890b0');
 // hornero en su nido de barro, y la pareja que llega volando
 tl('#7a5848',3,133,-45,160,-50,186,-46);EB(160,-73,25,23,'#a87850');EB(163,-71,17,12,'#c8986a');EB(168,-66,12,15,'#4a3440');EB(176,-65,8,8,'#c07848');P(182,-62,CR);R(184,-61,3,1,CR);
 en(203,-48,()=>{pg('#8a4a30',-17,2,-19,-3,-6,-9,-4,-3);EB(-10,-15,19,14,'#c87a48');EB(-6,-9,13,8,'#f0dcc0');pg('#94583c',-9,-12,3,-12,-1,-5,-13,-2);L(-9,-7,-1,-8,'#e8b080');EB(1,-23,12,12,'#c87a48');EB(6,-16,6,5,'#f0dcc0');R(7,-19,2,2,INK);P(7,-19,CR);pg('#5a4048',12,-18,17,-16,12,-15);R(-2,-2,1,5,'#5a4048');R(3,-2,1,5,'#5a4048');L(5,-21,9,-21,'#f0dcc0')});tl('#7a5848',3,184,-46,214,-44);
 N(16,i=>P(136+hs(i,31)*90,-88+hs(i,32)*34,'#c8e0e0'));N(5,j=>N(10,i=>{if(hs(i,j+50)>.6)R(134+i*9.6,-86+j*18,6,1,'#ffffff18')}));
 // el patio de la parra
 R(235,-26,92,b+26,ai('#e8c088'));R(235,-29,92,4,ai(TE));N(23,i=>EB(235+i*4,-30,4,4,i%2?ai(TE,.25):ai(TE,.05)));N(16,i=>R(238+hs(i,8)*80,-20+hs(i,9)*36,5,1,i%2?lt('#e8c088',.3):so('#e8c088',.08)));
 for(let x=286;x<327;x++)R(x,pi(x)-2,1,b,ai('#c8b4a0'));
 R(238,-4,38,2,ai(ML));R(238,-16,38,2,ai(ML));F([[242,-4,7,9,TE],[251,-4,6,7,AZ],[260,-4,8,8,'#e8d4b0'],[270,-4,6,9,TE],[243,-16,7,7,TQ],[253,-16,6,9,TE],[262,-16,7,6,AM],[271,-16,6,8,VI]],([x,y,a,h,c])=>pote(x,y,a,h,ai(c,.08)));
 F([240,284,318],x=>{const y=pi(x);R(x,-50,3,50+y,ai(MD));R(x,-50,1,50+y,ai(ML))});R(236,-51,92,3,ai(ML));R(236,-48,92,1,so(MD));N(12,i=>R(238+i*8,-54,2,4,ai(MD)));mata(234,-68,94,26,VO,VE,VC,21);N(9,i=>{const x=241+i*10,y=-47+hs(i,5)*3;N(4,j=>N(4-j,k=>EB(x+(k-(3-j)/2)*3-1,y+j*3,3,3,(k+j)%2?'#7a4a94':'#a878c0')))});
 F([262,302],x=>{R(x,-47,1,8,MO);pg('#d86a50',x-4,-36,x-1,-40,x+2,-40,x+5,-36);EB(x-2,-37,5,4,CR)});
 R(296,-8,22,2,ai(ML));R(299,-6,2,pi(299)+6,MD);R(313,-6,2,pi(313)+6,MD);EB(303,-14,5,6,'#7a4a40');L(306,-13,309,-17,'#c8c8d0');R(311,-15,4,7,'#8aa8b0');
 // la casa rosa de la subida
 casa(326,0,74,82,ai('#dc8088'));puerta(376,0,17,34,ai('#3f6ab0'));cartel('LAS ARTES',362,-68,'#5a4a7a');R(337,-42,20,28,ai(BL));R(339,-40,16,24,'#f0cc88');siesta(348,-17,PE[4]);reja(339,-40,16,24,'#5a4a60');R(335,-14,24,3,CR);EB(364,-50,8,8,'#f0cc88');maceta(334,-96,AZ,FU);maceta(392,-96,TE,AM);mata(358,-104,26,12,VO,VE,VC,31);
 // lamparitas de lado a lado
 const Y=colgada(128,-98,327,-84,'#5a4a68',7);for(let x=134;x<326;x+=12)EB(x-1,Y(x)+1,4,4,['#ffe0a0','#f8b8a0','#b8e0d8'][fl(x/12)%3]);
 velo(56,0,66,46);velo(170,b,64,34)},
noche(w){R(64,-90,14,38,'#ffd890c0');R(35,-35,12,21,'#ffd89070');R(339,-40,16,16,'#ffd890b0');EB(362,-52,12,12,'#ffd890');F([7,376],x=>R(x+1,-32,15,6,'#ffe4a8'));
 for(let x=134;x<326;x+=12){const u=(x-128)/199,y=rd(-98+14*u+28*u*(1-u))+1,c=['#ffe49a','#ffa890','#a0f0e0'][fl(x/12)%3];EB(x-4,y-3,10,10,c+'40');EB(x-1,y,4,4,c)}F([262,302],x=>{EB(x-16,-46,33,34,'#ffd89030');EB(x-9,-41,19,20,'#ffd89040');EB(x-2,-37,5,4,'#fff4d0')})},
piso(w,h){ // vereda de vainillas, tierra con tiestos y el horno del alfarero en el sótano
 R(0,0,w,h,'#805650');const FR=[['#a07058',16],['#8a5c50',20],['#74504c',22],['#94664e',18],['#6a4848',26],['#805650',200]];for(let x=0;x<w;x++){let y=13;F(FR,([c,n],i)=>{R(x,y,1,n+1,c);y+=n+rd(2.5*sin(x*.06+i*2)+1.2*sin(x*.17+i))})}
 N(80,i=>R(hs(i,60)*(w-6),20+hs(i,61)*(h-24),2+hs(i,62)*4,1+i%2,i%3?'#b88868':'#5c4044'));
 F([[24,34,TE],[150,44,'#d8b080'],[312,40,AZ],[386,60,TE],[60,86,TQ]],([x,y,c])=>{pg(c,x,y,x+7,y-3,x+9,y+3,x+3,y+6);L(x+2,y+1,x+7,y,lt(c,.5))});
 R(0,0,w,13,'#c8a884');for(let x=0;x<w;x+=16){R(x,4,15,8,x%32?'#dcc090':'#d0b080');N(3,i=>R(x+1,5+i*2,13,1,x%32?'#c8a878':'#bc9c70'))}R(0,0,w,3,CR);R(0,3,w,1,'#a88870');R(0,12,w,1,'#8a6458');
 en(226,58,()=>{R(-40,-36,80,40,'#a8685a');EB(-40,-48,80,40,'#a8685a');N(9,j=>N(11,i=>R(-39+i*7.4+(j%2)*3,-40+j*5,6,4,(i+j)%3?'#b87862':'#94584e')));EB(-35,-41,70,34,'#4a3444');R(-35,-25,70,27,'#4a3444');R(-40,2,80,3,'#d0b080');
  EB(8,-27,24,30,'#c06a4a');EB(12,-15,15,14,'#4a2434');EB(14,-12,11,11,'#f08a3a');EB(17,-8,6,7,'#ffe080');R(10,1,20,2,'#8a4a40');R(-32,-16,22,2,ML);F([[-28,TE],[-20,AM],[-13,TQ]],([x,c])=>pote(x,-16,6,8,c));mi(-8,2,{c:PE[0],t:'#e8dcc0',dl:TE,br:[[7,2],[8,4]]});R(-31,-2,12,4,MD);EB(-30,-7,5,5,TE);EB(-25,-6,5,5,TE)});
 en(52,60,()=>{EB(-20,-14,40,20,'#4a3440');EB(-10,-8,19,11,'#8a8094');EB(4,-9,9,9,'#9c92a6');F([4,9],x=>EB(x,-13,5,5,'#b8a0a8'));P(9,-5,INK);P(13,-4,'#e88a9c');EB(-15,-3,6,6,TE)})},
vivo(w,t){const b=24,q=fl(t*2.4)%2;
 // el titiritero del balcón mueve su títere sobre la vereda
 pon(TP('titi',4,46,70,i=>{const k=[0,1,2,1][i];ge(0,-32,{t:'#7a5a9c',k:SK[1],bi:1,g:'#d86a50',br:[[-7,-8-k],[9,-9+k]]});R(-15,-44,31,1,MO);N(11,n=>R(-15+n*3,-44,1,12,MO));R(-17,-32,35,3,'#e0d4c4');F([[-8,-41-k],[10,-42+k]],([x,y],n)=>{L(x,y,x,-30+(n?k:-k),'#e8dcc8');en(x,-23+(n?k*2:-k*2),()=>{EB(-3,-8,7,6,n?SK[2]:SK[0]);R(-3,-9,7,2,n?MO:AM);P(-1,-5,INK);P(2,-5,INK);pg(n?FU:AZ,-3,-2,4,-2,5,4,-4,4);L(-4,-1,-6,-3+k,n?FU:AZ);L(4,-1,6,-1-k,n?FU:AZ);R(-3,4,2,2,HI);R(2,4,2,2,HI)})})})[fl(t*4)%4],69,-20);
 // el alfarero y su torno
 pon(TP('alf',4,44,32,i=>{ge(-8,0,{s:1,t:'#6a8ab0',dl:'#e8d8b8',h:'#d8d4dc',bi:1,br:[[4,-9],[6,-7]]});R(-13,-4,9,4,MD);R(4,-9,2,9,MD);EB(-1,-3,13,4,'#7a6a70');EB(-2,-10,15,3,'#b0a4a8');R(i*3,-9,2,1,CR);pote(5,-10,9+i%2,10+[0,1,2,1][i],TE);R(-1+i,-15,2,1,'#f0b090')})[fl(t*9)%4],262,b);
 // la estatua viviente: aguanta, aguanta... y se rasca
 const e=t%4;pon(TP('esta',3,30,42,i=>{const s='#c8ccd8';R(-9,-8,19,8,'#9498ac');R(-10,-9,21,2,'#c8ccd8');R(-6,-5,13,3,'#7a7e94');en(0,-9,()=>{ge(0,0,{d:-1,t:s,b:'#b0b4c8',h:'#a4a8bc',k:'#d8dce4',g:'#b0b4c8',br:i?[[-9,-20],[4+i,-11+i]]:[[-9,-20],[7,-8]]});R(-9,-26,1,7,'#e8ecf0');EB(-12,-30,7,6,'#e8ecf0')});R(5,-3,8,3,'#8a5a40');P(7,-3,GOLD);P(10,-3,GOLD)})[e<2.9?0:1+q],336,0);
 pon(TP('mira',2,20,30,i=>{en(0,0,()=>{ge(0,0,{d:-1,t:AM,f:'#d86a50',la:1,h:'#6a4030',br:i?[[-6,-13],[4,-8]]:[[-5,-9],[4,-8]]})})})[q],364,0);
 pon(TP('mate',2,24,30,i=>{ge(0,0,{d:1,t:VE,k:SK[1],f:'#5a4a7a',ro:1,h:'#c8c4d0',br:[[6,-11-i*3],[4,-7]]});EB(6,-14-i*3,4,5,'#7a4a40');P(9,-15-i*3,CR)})[fl(t*1.2)%2],284,b-0);
 pon(TP('dist',2,24,26,i=>{mi(0,0,{c:PE[3],t:RO,d:-1,br:[[-7,2-i],[6,5]]});EB(-10,-10-i,5,5,AM)})[q],24,0)},
piezas:[{x:58,f:()=>S(62,52,()=>{ // el puesto de cuero y cerámica
  R(2,27,58,25,'#9a5c3a');N(8,i=>R(2+i*7.4,27,1,25,'#6e3e30'));R(2,48,58,4,'#6e3e30');R(6,31,24,15,'#4a2c34');F([[11,TE],[19,TQ],[26,GOLD]],([x,c])=>pote(x,45,7,11,c));
  F([[35,'#d8803a'],[47,'#c04a3a']],([x,c])=>{L(x+1,34,x+5,29,'#ffe0a0');L(x+9,34,x+5,29,'#ffe0a0');R(x,34,10,11,c);pg(lt(c,.25),x,34,x+10,34,x+5,41);P(x+5,39,GOLD)});
  R(0,24,62,5,'#d89a58');R(0,24,62,1,CREAM);R(0,28,62,1,'#8a4a30');
  R(27,3,32,21,'#b04a38');R(27,3,3,21,'#d8705a');R(54,3,5,21,'#8a3430');R(33,3,3,21,GOLD);R(49,3,3,21,GOLD);EB(39,9,9,9,'#ffe0a0');R(42,12,3,4,'#6e3e30');R(25,0,36,4,'#d8705a');R(25,0,36,1,CREAM);
  EB(15,18,8,6,'#48a878');R(16,18,6,1,'#a8e0b8')}),pl:[[0,62,28],[25,61,52]]},
 {x:172,f:()=>S(58,30,()=>{ // toldo de lona de las velas: rebota
  R(3,8,3,22,'#8a5230');R(52,8,3,22,'#8a5230');R(6,10,46,20,'#54365c');R(4,21,50,9,'#e8b050');R(4,21,50,2,'#fff0c0');N(6,i=>R(9+i*8,25,4,3,'#c0622c'));F([[9,'#ff7a9a'],[17,'#fff0d0'],[25,'#6ad0c0'],[33,'#ffd050'],[41,'#b890e8']],([x,c],i)=>{const h=5+i%3*2;R(x,21-h,5,h,c);R(x,21-h,1,h,'#ffffff');R(x+2,18-h,1,3,'#ff9a2a');P(x+2,17-h,'#fff4a0')});
  N(8,i=>{pg(i%2?'#fff4dc':'#e8503c',1+i*7,1,8+i*7,1,8+i*7,8,1+i*7,8);EB(1+i*7,5,7,6,i%2?'#fff4dc':'#e8503c')});R(0,0,58,3,'#ff8a6a');R(0,0,58,1,CREAM)}),pl:[[1,57,30,'b']]}],
obst:[
 {b:'hg',n:2,fps:6,y:[7,7],x:140,f:i=>memo('tit'+i,()=>S([20,5],[40,13],()=>{EB(3,-9,13,8,'#ffffff');EB(-1,-12,8,8,'#ffffff');P(1,-9,INK);R(-4,-9,3,2,'#ff9a2a');R(15,-6,6,3,'#c8d8f0');pg('#c8d8f0',...(i?[6,-6,14,-6,20,-13,11,-12]:[6,-6,14,-6,17,1,9,0]));R(1,0,18,3,'#c8803a');R(8,-1,4,5,'#e8a858');L(3,2,3,20,'#fff4dc');L(16,2,16,20,'#fff4dc');L(10,2,10,14,'#fff4dc');pg('#ffd23a',4,18,10,8,16,18);R(9,6,3,3,'#ff5a8a');EB(4,14,13,11,'#ffd8b0');EB(9,19,3,3,'#ff4a4a');R(7,18,2,2,INK);R(12,18,2,2,INK);R(8,23,5,1,'#c0384a');pg('#e03a5a',5,25,16,25,18,35,3,35);R(5,29,12,2,'#ffd23a');L(4,26,1,20,'#e03a5a',2);L(15,26,17,20,'#e03a5a',2);R(5,35,4,4,'#3a6ae0');R(12,35,4,4,'#3a6ae0');R(4,38,5,2,'#ffd23a');R(12,38,5,2,'#ffd23a')}))},
 {b:'st',x:242,f:()=>S(14,17,()=>{R(4,0,7,3,'#ffd8a0');R(5,3,5,2,'#c04a28');EB(0,4,14,13,'#e8683a');EB(1,5,5,8,'#ffa870');R(1,9,12,3,'#2f4ac0');N(4,i=>P(2+i*3,10,'#ffe060'));R(3,15,8,2,'#a83a28')})},
 {b:'rl',n:8,v:34,fps:9,x:380,f:i=>memo('ovillo',()=>giro(7,(u,v,r)=>r>45?'#c02a78':(u>0&&v>0&&u*u+v*v<34&&(u+v)%3===0)?'#ffd0ec':(u<=0&&(u-v+30)%4===0)?'#ff9ad0':(v<0&&u>0&&(u*2+v+30)%5===0)?'#8a1a5a':'#f04aa0'))[i]}]};

/* == CUARTETO: noche de baile en el salón del club, bajo su techo de chapa; piano, acordeón, güiro y contrabajo hacen tunga-tunga y las parejas giran en rueda */
const PAR='#96687e',ZO='#5e4660',tec=x=>rd(-114-30*sin(clamp(x,0,380)/380*3.1416)); // pared, zócalo y curva del techo
const bajo=(x,y)=>{EB(x-6,y-13,13,13,'#b8683a');EB(x-5,y-21,11,11,'#b8683a');EB(x-4,y-20,5,8,'#e09a5c');EB(x-5,y-11,6,8,'#e09a5c');R(x,y-37,2,20,'#5a3430');R(x-1,y-40,4,4,'#5a3430');R(x,y-20,1,16,CR);R(x-3,y-14,1,4,MO);R(x+4,y-14,1,4,MO)};
X.cuarteto={w:380,
fondo(w){
 // la nave: pared, zócalo de madera y ventanitas altas
 for(let x=0;x<w;x++){const y=tec(x);R(x,y,1,-y,PAR);if(x%3===0)R(x,y+5,1,9,so(PAR,.3))}
 N(90,i=>{const x=10+hs(i,1)*350,y=-100+hs(i,2)*58;R(x,y,4+hs(i,3)*6,1,i%2?lt(PAR,.12):so(PAR,.14))});
 R(0,-36,w,36,ZO);R(0,-37,w,2,'#b08478');for(let x=2;x<w;x+=11){R(x,-32,9,27,lt(ZO,.07));R(x,-32,9,1,lt(ZO,.2));R(x+8,-32,1,27,so(ZO,.3))}R(0,-4,w,4,'#463248');
 // techo de chapa acanalada y cabriadas
 for(let x=0;x<w;x++){const y=tec(x);R(x,y,1,5,x%4<2?'#b8a8b0':'#8c7c90');P(x,y,CR);R(x,y+17,1,2,'#c89880')}
 for(let x=6;x<w-20;x+=20){L(x,tec(x)+17,x+10,tec(x+10)+5,'#c89880');L(x+10,tec(x+10)+5,x+20,tec(x+20)+17,'#c89880')}
 F([[0,8],[w-8,8]],([x,a])=>{R(x,-114,a,114,'#a4604c');N(19,j=>{R(x,-112+j*6,a,1,'#7c4640');P(x+(j%2?2:5),-110+j*6,'#7c4640')});R(x,-116,a,3,CR)});
 en(66,tec(66),()=>{R(-10,-2,2,8,MO);R(8,-2,2,4,MO);cartel('BAILE',0,-12,'#c04a6a')});en(322,tec(322),()=>{R(-9,-2,18,4,MO);R(-8,-13,16,12,'#8a9ab4');R(-8,-13,4,12,'#b4c4d4');R(-9,-15,18,2,CR)});
 // izquierda: el aro plegado, los retratos y la copa del club
 R(14,-92,28,18,'#e8dcc8');R(14,-92,28,1,CR);R(23,-86,10,8,'#c05a4a');R(24,-85,8,6,'#e8dcc8');R(21,-75,14,2,'#e07a3a');N(5,i=>L(22+i*3,-73,24+i*2,-66,'#d8ccc8'));cartel('CLUB SOCIAL',78,-92,'#4a5a8a');
 F([[52,'#d8b880'],[70,'#c8a890'],[88,'#d8b880']],([x,c],i)=>{R(x,-72,14,17,GOLD);R(x+1,-71,12,15,c);en(x+7,-56,()=>{EB(-3,-11,7,7,SK[i]);R(-3,-11,7,2,[MO,'#d8d4dc','#3a2838'][i]);R(-5,-5,11,5,[HI,VI,TE][i])})});
 R(13,-50,26,2,'#b08478');F([16,26],(x,i)=>{pg(GOLD,x,-60+i*2,x+7,-60+i*2,x+5,-54,x+2,-54);R(x+3,-55,2,4,GOLD);R(x+1,-52,6,2,MO);P(x+2,-58,'#fff4c0')});
 // sillas contra la pared: un saco, un abuelo con bastón y una nena que ya se durmió
 F([14,30,92],x=>{R(x-5,-16,11,2,'#c08858');R(x-5,-27,2,27,'#a06c4c');R(x+4,-14,2,14,'#a06c4c');R(x-5,-26,2,3,'#c08858')});
 ge(15,-10,{s:1,t:'#7a8ab0',b:'#5a5670',h:'#dcd8e0',bi:1,br:[[7,-8],[7,-8]]});R(23,-19,1,18,ML);R(22,-20,4,2,ML);ge(31,-10,{s:1,t:RO,f:RO,la:1,h:'#8a5038',z:1});txt('Z',38,-34,CR);
 // el escenario con su telón
 N(150,i=>{const x=115+i,k=fl(i/5)%3;R(x,-104,1,74,['#6a3058','#7c3a64','#58284c'][k])});N(15,i=>EB(115+i*10,-107,11,11,i%2?'#a04870':'#b85a80'));R(113,-108,154,4,'#d8a068');R(113,-108,154,1,CR);F([111,265],x=>{R(x,-108,5,108,'#b07a5c');R(x,-108,1,108,'#d8a878')});
 const n=tw('TUNGA TUNGA',2);R(190-n/2-8,-101,n+16,18,'#f0b850');R(190-n/2-6,-99,n+12,14,'#4a2850');txt('TUNGA TUNGA',190.5,-97,'#ffe49a',2,.5);for(let x=190-n/2-7;x<190+n/2+8;x+=6){P(x,-101,'#fffbe0');P(x,-84,'#fffbe0')}
 R(108,-31,164,31,'#8a5644');R(108,-31,164,3,'#d8a070');R(108,-31,164,1,CR);for(let x=112;x<270;x+=14){R(x,-26,12,22,'#764638');R(x,-26,12,1,'#a06a50');EB(x+3,-34,6,5,'#ffe4a0')}R(108,-4,164,4,'#583440');
 F([[122,-30],[258,-30]],([x,y])=>{EB(x-7,y-3,15,4,'#583048')});
 // el buffet: ventana con gaseosas, sodas y sándwiches
 R(280,-92,84,52,'#c89878');R(280,-92,84,1,CR);R(283,-89,78,46,'#6a4458');R(283,-89,78,8,'#543650');cartel('BUFFET',322,-97,'#3f7a72');R(284,-70,34,2,'#c89878');
 F([[286,'#e0603a'],[292,'#58b070'],[298,'#f0b840'],[304,'#e0603a'],[310,'#7ac0d8']],([x,c])=>{R(x,-77,4,7,c);R(x+1,-80,2,3,c);R(x,-75,4,2,CR);P(x+1,-81,CR)});
 R(316,-81,25,23,'#3a4a4c');txt('SODA',328.5,-79,CR,1,.5);txt('PEBETE',328.5,-72,AM,1,.5);txt('FLAN',328.5,-65,CR,1,.5);
 ge(351,-43,{t:CR,dl:'#e0607a',h:'#5a3a38',ro:1,ri:1,d:-1,br:[[-8,-10],[5,-9]]});R(277,-44,90,4,'#d8a878');R(277,-44,90,1,CR);R(277,-40,90,1,MO);
 F([[282,-45],[294,-45],[334,-45]],([x,y])=>{R(x,y,11,1,CR);pg('#f4e0b8',x+1,y,x+5,y-5,x+9,y);R(x+3,y-2,5,1,'#e07a6a')});F([[356,'#7ac0d8'],[361,'#a8dcd8']],([x,c])=>{R(x,-50,4,6,c);R(x+1,-53,2,3,'#d8d8e4')});
 maceta(288,0,'#8a6a90','#f0a0b8');
 // luz de los reflectores
 F([[150,'#ffd89014'],[190,'#ffb0d014'],[230,'#a8d8ff14']],([x,c])=>{pg(c,x-3,-84,x+3,-84,x+26,-30,x-26,-30);EB(x-26,-34,52,8,c)});
 // guirnaldas de lamparitas y banderines
 const lam=(a,b,c,d,s,k)=>{const Y=colgada(a,b,c,d,'#d8b8b0',s);for(let x=a+5,i=0;x<c-2;x+=9,i++){const q=['#ffe08a','#ff9ab0','#9ae0d0','#ffc080'][(i+k)%4];if(k%2){pg(q,x-3,Y(x)+1,x+3,Y(x)+1,x,Y(x)+7)}else{EB(x-4,Y(x)-3,9,9,q+'30');EB(x-2,Y(x),4,5,q);P(x-1,Y(x)+1,'#fffbe8')}}};
 lam(8,-100,112,-108,8,1);lam(268,-108,372,-100,2,1);lam(8,-62,112,-84,5,2);
 velo(116,0,86,30);velo(278,0,78,58)},
piso(w,h){ // parqué encerado; abajo, el depósito del club, donde también se baila
 R(0,0,w,h,'#4a3648');N(h/7+1,j=>{for(let x=-(j%2)*9;x<w;x+=19){const c=['#5c4456','#54404e','#644a58'][fl(hs(x,j+3)*3)];R(x,16+j*7,18,6,c);R(x,16+j*7,18,1,lt(c,.12))}});
 R(0,0,w,16,'#8a5444');for(let x=0;x<w;x+=12){R(x,4,11,6,(x/12)%2?'#c88858':'#b87648');R(x,4,11,1,'#e0a870');R(x+5,4,1,6,'#94583c')}R(0,0,w,3,CR);R(0,3,w,1,'#a86c48');R(0,11,w,5,'#6e4040');R(0,11,w,1,'#a06a50');for(let x=20;x<w;x+=60){R(x,16,8,h,'#6e4a48');R(x,16,2,h,'#94685a')}
 const cu=(x,y,a,b,f)=>{R(x-a/2-3,y-b-3,a+6,b+6,'#a06a50');R(x-a/2-3,y-b-3,a+6,1,'#d8a070');R(x-a/2,y-b,a,b,'#382840');en(x,y,f)};
 // ratones que bailan al compás de arriba
 const ra=(x,d,c)=>{EB(x-3,-6,6,6,'#a8a0b4');pg(c,x-3,-4,x+3,-4,x+4,0,x-4,0);EB(x-3,-11,7,6,'#a8a0b4');EB(x-5,-14,4,4,'#c4bccc');EB(x+2,-14,4,4,'#c4bccc');P(x+d*2,-9,INK);P(x+d*4,-8,'#f08a9a');L(x+d*3,-5,x+d*6,-8,'#a8a0b4')};
 cu(112,50,46,26,()=>{EB(-14,-26,28,20,'#ffe08a20');EB(-2,-26,5,5,'#ffe49a');ra(-6,1,FU);ra(7,-1,AZ);EB(-20,-5,7,5,AM);P(-18,-3,'#c88a30')});
 cu(236,52,54,30,()=>{F([[-25,-2],[-8,-2],[9,-2],[-16,-15],[1,-15]],([x,y])=>{R(x,y-9,15,11,'#a87048');R(x,y-4,15,2,'#7a4c3c');F([1,6,11],a=>{R(x+a,y-10,3,6,'#7ac8d0');R(x+a,y-12,3,2,'#d8d8e4')})})});
 cu(352,56,34,32,()=>{N(3,i=>{R(-10,-9-i*8,14,2,ML);R(-10,-15-i*8,2,7,ML);R(2,-8-i*8,2,3,ML)});R(-10,-7,2,7,ML);R(2,-7,2,7,ML);siesta(-2,-25,PE[1])});
 cu(40,84,40,20,()=>{EB(-14,-16,16,16,'#7a5038');EB(-12,-14,12,12,'#d8c8b0');EB(4,-12,12,12,'#7a5038');EB(6,-10,8,8,'#d8c8b0')});cu(300,96,50,20,()=>{N(4,i=>EB(-20+i*10,-9,9,9,[AM,RO,TQ,VI][i]))})},
vivo(w,t){const q=fl(t*4)%2,k=fl(t*4)%4;
 // la orquesta: tunga (contrabajo y piano) y tunga (güiro y acordeón)
 pon(TP('pian',2,44,44,i=>{R(-18,-30,14,30,'#7a4638');R(-18,-30,14,2,'#b87a58');R(-16,-26,9,8,'#94583f');R(-4,-15,8,3,'#b87a58');R(-4,-16,7,1,CR);N(3,n=>P(-3+n*2,-16,INK));R(2,-12,2,12,'#7a4638');R(-15,-34,8,5,CR);R(-14,-32,6,1,HI);R(8,-8,10,2,'#7a4638');R(9,-6,2,6,MO);R(15,-6,2,6,MO);ge(12,-3,{s:1,d:-1,t:FU,f:FU,h:'#3a2838',ro:1,ri:1,br:i?[[-10,-12],[-7,-9]]:[[-9,-9],[-8,-12]]})})[q],136,-30);
 pon(TP('acor',4,34,30,i=>{const a=[0,2,4,2][i];ge(0,-(i%2),{t:'#f0e4d0',b:'#4a4468',k:SK[1],bi:1,ri:1,br:[[-6-a,-9],[7+a,-9]]});R(-6-a,-14,4,9,'#d8483a');N(6+a,n=>R(-2-a+n*1.5+a*.2,-13+(n%2),1,8,n%2?CR:'#8a2c38'));R(3+a,-14,4,9,'#d8483a');N(3,n=>P(4+a,-12+n*2,CR))})[k],166,-30);
 pon(TP('cant',2,30,32,i=>{ge(0,-i,{t:'#4a78c0',b:CR,k:SK[2],h:'#2c2030',ri:1,br:i?[[-8,-20],[5,-14]]:[[-7,-12],[5,-14]]});R(6,-17,3,3,'#c8c8d8');R(7,-14,1,14,'#8a8498');R(4,-1,7,1,'#8a8498')})[q],191,-30);
 pon(TP('guir',4,30,30,i=>{ge(0,-(i%2),{d:-1,t:'#58a878',b:'#4a4468',k:SK[3],h:'#2c2030',br:[[-8,-11],[-3,-13+i*2]]});L(-10,-14,-5,-6,'#e0a050',4);N(3,n=>P(-9+n*2,-12+n*3,MO));L(-3,-12+i*2,-8,-13+i*2,CR)})[k],216,-30);
 pon(TP('baj',2,32,46,i=>{ge(6,0,{d:-1,t:'#e0a040',b:'#4a4468',h:'#6a4838',g:'#4a4468',br:[[-6,-23],[-8,-11+i*3]]});bajo(-3+i,0);R(-3,-23,3,2,SK[0]);R(-5+i,-12+i*3,3,2,SK[0])})[fl(t*2)%2],242,-30);
 // la rueda de parejas, a la izquierda
 const PP=[['#e8a040','#c04a6a',MO,'#e8b060'],['#58a8a0','#8a6ac0','#8a4a38','#2c2030'],['#d8685a','#f0d070','#c8c4d0','#6a4030']];
 [0,1,2].map(i=>[i,t*.9+i*2.094]).sort((a,b)=>sin(a[1])-sin(b[1])).forEach(([i,a])=>{const [c1,c2,h1,h2]=PP[i];pon(TP('par'+i,4,42,34,n=>{const s=n<2?1:-1,u=n%2;en(0,-u,()=>{ge(-5*s,0,{d:s,t:c1,b:HI,k:SK[i],h:h1,ri:1,br:[[5*s,-11],[s*(u?7:5),u?-19:-14]]});ge(6*s,0,{d:-s,t:c2,f:c2,k:SK[(i+1)%3],h:h2,la:1,ri:1,br:[[-5*s,-11],[-s*(u?6:5),u?-19:-14]]})})})[fl(t*3.4+i)%4],80+rd(cos(a)*23),-6+rd(sin(a)*5))});
 // la señora que baila con el abuelo, y el mozo con la bandeja de sándwiches
 pon(TP('abu',4,42,34,n=>{const m=[-1,0,1,0][n];ge(-6+m,0,{d:1,t:'#8a9a6a',b:'#5a5670',h:'#e4e0e8',bi:1,br:[[5,-10],[6,-14-n%2]]});ge(6+m,0,{d:-1,t:'#b878b8',f:'#8a5098',h:'#c8c4d0',ro:1,ri:1,br:[[-5,-10],[-6,-14-n%2]]})})[fl(t*2)%4],357,-3);
 // luces de la bola de espejos que cuelga de la cabriada
 g.drawImage(memo('hilo',()=>draw(1,12,()=>R(0,0,1,12,'#d8b8b0'))),190,-138+12);pon(TP('bola',3,17,17,i=>{EB(-6,-13,13,13,'#a8b8d8');N(5,y=>N(6,x=>{const a=-5+x*2+(y%2),b=-11+y*2;if(a*a+(b+6.5)**2<34)P(a,b,(x+y+i)%3?'#dce8f8':'#6a7ab0')}));P(-3+i,-10,'#ffffff')})[fl(t*4)%3],190,-109);
 for(let i=0;i<9;i++){const u=(t*.07+i/9)%1;g.drawImage(memo('luc'+i%3,()=>draw(6,4,()=>EB(0,0,6,4,['#ffe08a50','#ff9ab050','#9ae0ff50'][i%3]))),rd(10+u*350),rd(-58-20*sin(u*9+i)))}
 for(let i=0;i<3;i++){const u=(t*.35+i/3)%1;pon(TP('nota'+i%2,1,12,14,()=>{EB(-4,-4,5,4,CR);R(0,-11,1,9,CR);R(0,-11,5,2,CR);if(i%2){R(4,-11,1,8,CR);EB(1,-5,5,4,CR)}})[0],[156,206,250][i]+rd(sin(t*2+i)*4),-58-rd(u*20))}},
piezas:[{x:124,f:()=>S(74,31,()=>{ // la mesa de los sándwiches
  R(2,6,70,25,'#fff4e4');N(9,i=>{R(4+i*8,10,3,18,i%2?'#ffd8dc':'#ffe8d0');EB(1+i*8,24,8,6,'#e8506a')});R(2,27,70,4,'#e8506a');N(9,i=>EB(1+i*8,23,8,6,'#fff4e4'));R(2,8,70,2,'#e8c8c8');R(0,5,74,4,'#f0b860');R(0,5,74,1,CREAM);R(0,8,74,1,'#a86838');F([14,37,60],x=>{pg('#ffd890',x-6,20,x,12,x+7,20);R(x-5,18,11,1,'#e8506a');R(x-6,20,13,1,'#c88a48')})}),pl:[[0,74,26]]},
 {x:276,f:()=>S(64,52,()=>{ // los parlantes
  const p=(x,y,w,h,c)=>{R(x,y,w,h,c);R(x,y,2,h,lt(c,.3));R(x+w-3,y,3,h,dk(c,.3));R(x,y+h-2,w,2,dk(c,.35))},co=(x,y,r,c)=>{EB(x-r,y-r,r*2,r*2,'#2c2040');EB(x-r+2,y-r+2,r*2-4,r*2-4,c);EB(x-3,y-3,6,6,'#2c2040');P(x-2,y-2,CREAM)};
  p(2,28,60,24,'#3a5ac0');R(0,24,64,5,'#6a8af0');R(0,24,64,1,CREAM);co(15,40,9,'#ffb03a');co(48,40,9,'#ffb03a');R(27,32,9,14,'#2c2040');N(4,i=>R(29,34+i*3,5,1,'#8ab0ff'));
  p(28,4,32,20,'#c03a6a');R(26,0,36,5,'#f07a9a');R(26,0,36,1,CREAM);co(44,14,8,'#5ad8d0');R(30,8,4,3,'#ffe060');R(54,8,3,3,'#80ff9a')}),pl:[[0,64,28],[26,62,52]]}],
obst:[
 {b:'st',x:232,f:()=>S(13,19,()=>{R(4,0,6,3,'#e8ecf8');R(9,1,4,2,'#b0b8d0');R(2,1,3,1,'#e8ecf8');R(5,3,4,2,'#9098b8');EB(1,4,11,8,'#38b8e0');R(1,8,11,11,'#38b8e0');R(2,7,2,10,'#c0f4ff');R(9,8,3,11,'#1f7ab0');R(1,11,11,5,'#ffe060');R(3,13,7,1,'#e0483a')})},
 {b:'rl',n:8,v:36,fps:10,x:108,f:i=>memo('disco',()=>giro(8,(u,v,r)=>r<2?'#fff4d8':r<16?(u>0?'#ffd040':'#ff5a4a'):r>50?'#5a4a8a':(abs(u-v)<2&&u>0)?'#b8a8f0':(r>30&&r<36)?'#5a4a8a':'#342a5a'))[i]},
 {b:'hg',y:[7,7],hb:[15,26],x:216,f:()=>{const q=S(19,26,()=>{en(0,-36,()=>{R(6,38,7,3,'#ffd23a');EB(0,40,19,18,'#ff6a2a');EB(3,40,13,18,'#ff9a3a');EB(7,40,5,18,'#ffe07a');N(4,i=>R(1+(i===0||i===3?2:0),43+i*4,17-(i===0||i===3?4:0),1,'#d8401f'));R(6,57,7,2,'#ffd23a');R(8,59,1,3,'#ff5a8a');R(10,59,1,3,'#ff5a8a')})});return draw(q.width,q.height+74,()=>{R(q.width>>1,0,1,76,'#f0c8a8');g.drawImage(q,0,74)})}}]};

/* == LA LUZ: el día avanza con av. Una silueta de color por escena apoyada encima, y a la noche lo que se prende */
let tarde=0,nocheK=0;const l0=CBA.lejos;if(l0)CBA.lejos=(a,u,av)=>{tarde=clamp((av-.3)/.3,0,1)*clamp((1.15-av)/.4,0,1);nocheK=clamp((av-.5)/.3,0,1);l0(a,u,av)};
F(['pastor','guemes'],id=>{const e=X[id];if(!e)return;const v0=e.vivo,base=(e.perfil||[]).reduce((q,p)=>max(q,-p[1]),0),up=156,al=up+base+130;
 const pz=()=>(e.piezas||[]).forEach(p=>{const q=memo('pz'+id+p.x,p.f);g.drawImage(q,p.x,1-q.height-rd(perfilE(e,p.x+q.width/2)))}),filo=(c,n)=>{for(let x=0;x<e.w;x++)R(x,-rd(perfilE(e,x+.5)),1,n,c)};
 const sil=c=>draw(e.w+48,al,()=>{g.translate(24,up);e.fondo(e.w);pz();filo(BL,al);g.globalCompositeOperation='source-atop';R(-24,-up,e.w+48,al,c);g.globalCompositeOperation='source-over'});
 e.vivo=(w,t)=>{const A=memo('sil1'+id,()=>sil('#f07a68')),B2=memo('sil2'+id,()=>sil('#222a62')),C=memo('sil3'+id,()=>draw(w+48,al,()=>{g.translate(24,up);e.noche(w);filo('#fff0dc90',2)})),o=g.globalAlpha,p=(c,k)=>{if(k>.02){g.globalAlpha=o*k;g.drawImage(c,-24,-up);g.globalAlpha=o}};
  v0(w,t);p(A,tarde*.22);p(B2,nocheK*.56);p(C,nocheK);g.globalAlpha=o*max(tarde*.22,nocheK*.55);pz();g.globalAlpha=o;if(e.brilla)e.brilla(w,t)}});
}
camino(13, { st: 'docta', say: ['LA CAÑADA', 'LA CAÑADA', 'LA CAÑADA'], cartel: ['CAÑADA', '#c8b090', '#f4ead8', '#3f7a5a'], base: '#a8d0e8', bajo: '#5a4a48',
  salida: () => RK.salida({ wall: '#f4ead8', line: '#d8c8a8', cap: '#c06a48', capS: '#944c34', frame: '#c8b090', door: '#3f7a5a', plain: 1 }),
  inicio: 'canada', final: 'faro', mazo: ['jesuitas', 'cabildo', 'pastor', 'guemes', 'cuarteto', 'parque'], foto: ['jesuitas', 20], ...CBA });
}
