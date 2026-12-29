'use strict';
/* ============ Mumbai: de la estacion a Marine Drive ============ */
{
Object.assign(WD, {
  "मुंबई": [28,19,"........................###.",".......................##.##",".......###.............##...","........##.............##...",".......................##...","############################","...##...##.......#......##..","...##...##..######..######..","...##...##.####.##..##......","...##...##.####..#..##......",".#########.##.####..######..","..###...##.###.###.......##.","...##...##..######...#...##.","........##.......#..######..","........##.......#...####...","......#####............##...","....#....##.............###.","....##...##.................",".....#####.................."],
  "चहा": [23,12,"#######################","........##......##..##.","........##..######..##.",".#########.##.......##.","...##...##.##.......##.","...##...##..#####...##.","...##..###.###..##..##.","....######.##...##..##.","........##..##.###..##.","........##..##......##.",".............###.......","...............##......"],
  "फुले": [24,18,".................###....","...................##...","....................##..",".....................##.","########################","..##..##.............##.","..##..##.......########.","..##..######..##.###.##.","..##..###..##.##..##.##.","..##..##...##.##.....##.","...#####..##...##....##.","......##.###...##....##.","......##........###..##.","......##.........##..##.",".....####...............","...#....##..............","...##...##..............","....#####..............."],
  "सिनेमा": [37,14,"..#####.........####.................","..##..###..........##................",".##.....##..........#................","..##.....##.........##...............","#####################################","..##....##..##.......##..##...##..##.","..##....##..##.......##..##...##..##.","..##....##..##.......##..##...##..##.","..##.#########.########..##...##..##.","..##..###...##.###...##.########..##.","..##..###...##...#...##.###...##..##.","..##...###..##.......##..##...##..##.","..##....###.##.......##.......##..##.","..##.....##.##.......##.......##..##."],
  "स्वागत": [37,10,"#####################################","....##......##..##...##..##......##..","....##...#####..##...##..##......##..","..#.##..##..##..##...##..##..######..",".########....#..##.####..##.##...##..","..##...##...##..##.####..##.##...##..","...##...##..##..##..###..##.##...##..","....##...#####..##.......##.###..##..","....###.....##..##.......##..##..##..",".....##.....##..##.......##...##.##.."],
  "आंबा": [28,13,"............##..............","............##..............","............................","..#####..###################",".....##..##.##.......##..##.",".....##..##.##...######..##.","...###...##.##..###.###..##.","##...######.##.##.##.##..##.",".##...##.##.##..#..####..##.",".###.###.##.##..##.####..##.","...####..##.##...######..##.",".........##.##.......##..##.",".........##.##.......##..##."],
  "धोबी घाट": [50,14,".....####.........#####...........................","........##........##.##...........................",".........##.......##..##..........................",".........##.......##..##..........................",".####.####################..######################","##.##.##..##.......#..##.....##....##..##.....##..","##.##.##..##..######..##.....##....##..##.....##..",".##...##..##.####.##..##......####.##..##..#####..","..###.##..##.####..#..##.......##..##..##.##......",".##...##..##.##.####..##......##...##..##.##......",".###..##..##.###.###..##......##..###..##.##......","..######..##..######..##.......######..##..##...#.","......##..##.......#..##...........##..##...#####.","......##..##.......#..##...........##..##........."],
  "पुस्तके": [37,18,".........................###.........","...........................##........","............................##.......",".............................##......","#####################################","..##...##...##.......##......##......","..##...##....##......##......##......","..##...##.##.##..######..##########..","..##...##.########...##..##..###.##..","..##..###..##...##...##.##...##..##..","...######..###..##...##..##.###..##..",".......##...##..##...##...#####.##...",".......##....##..##..##......##......",".......##.....##..##.##......##......",".....#####...........................","...#....##...........................","...##...##...........................","....#####............................"],
  "समुद्र": [30,14,"##############################","....##..##...##...##......##..","....##..##...##...##..######..","....##..##...##...##.###......",".#########...##...##.##.......","..###...##.#########.##...##..","...##...##..###...##..##.###..","...###..##...##...##...#####..","....###.##........##...#####..",".....##.##........##..##..##..","................#######....##.","..............#....##.........","..............##...##.........","...............#####.........."]
});
const MUM = { esc: {} };
/* Mumbai, parte A: lejos, la luz de la hora, la gran estación, Marine Drive y la cola. De la mañana dorada al collar de luces */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),N=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const OP='globalCompositeOperation',pose=(k,w,h,f)=>memo(k,()=>draw(w,h,f));
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k);
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),md=(a,b)=>((a%b)+b)%b,rz=Math.sqrt;
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)};
const CR='#fff4dc',PD='#dcb07a',PL='#f4d8a8',PS='#b4825c',PO='#7c5458',CA='#ff9a2a',AM='#ffc83a',MG='#d0407a',TQ='#38a0a0',NO='#2a2458',LU='#ffdf98',PE='#fff0c0',VE='#6a9464',AZ='#4a78b0',HI='#4a4468',GA=['#e8954a','#5a5468','#f4e6d0','#a89cac','#c88a58'],PI4=['#c88a5a','#a86e48','#8c583c','#dca878'];
const $a='#fff2d8',$b='#8a90a8',$c='#c89a80',$d='#c8ccd4',$e='#fff0a8',$f='#f8d490',$g='#8a5a50',$h='#fffdf2',$i='#57466a',$j='#f8ecd8',$k='#a8c8b8',$l='#4a5a80',$m='#e8c060',$n='#fff4e4',$o='#5c5478',$p='#2e2434',$q='#b86c5c',$r='#6a8a88',$s='#fff4e0',$t='#6a4438',$u='#c07860',$v='#2f6a78',$w='#ffffff',$x='#8a5a40',$y='#5a8280',$z='#c0b4c8',$0='#ff8a20'; // colores que se repiten
const sh=(c,k=.24)=>mix(c,'#6a4a80',k);
const encima=f=>{const q=g[OP];g[OP]='source-atop';f();g[OP]=q}; // tiñe solo lo ya pintado

/* ---------- lejos: mañana con bruma, ocaso y noche; cada capa horneada con las tres luces ---------- */
const LZ=[
 {ci:['#6cb0c8','#98c8cc','#c8dcc4','#f0e0b4','#f8d8a0'],n:['#fffaec','#f8e4c8','#d8c4c4','#b0a8bc'],ve:PL,to:['#b0c0bc','#c4c8b8','#a8b8bc'],ag:['#f0dcb0','#a8ccc0','#78b0b4'],br:'#fff4d0',v:'#fff4d4',ar:['#a4b47c','#84a070','#6a8c68'],pj:'#6a5a78',k:.34},
 {ci:['#4a4898','#8a58a4','#d46c90','#f89468','#ffc070'],n:['#ffd0a4','#f49488','#b0649c','#7c4c90'],ve:'#e88c7c',to:['#8a78a4','#a07c9c','#7c6c9c'],ag:['#ffb878','#c87890','#7a5490'],br:'#ffe8a8',v:'#ffe49c',ar:['#8a7864','#6c6464','#584c68'],pj:'#4a3468',k:.34},
 {ci:['#120f30','#1e1a48','#2f2660','#4c3478','#7c4c88'],n:['#54447c','#42366c','#30285a','#241e4a'],ve:'#4c3874',to:['#2e2a58','#3a3264','#26224e'],ag:['#4c3a78',NO,'#1c1a44'],br:'#c8a8c8',v:'#ffdc98',ar:['#3c3a64','#302e58','#25234c'],pj:'#17142f',k:.24}];
const CI=640,TO=120,VI=600,CP=480;
const vent=(x,y,w,h,q,n,s,dx=3,dy=4)=>{for(let b=0;b<h;b+=dy)for(let a=0;a<w;a+=dx){const r=hs(x+a,y+b+s);if(r>(n>1?.5:n?.62:.7))P(x+a,y+b,n>1?mix(q.v,'#8a6a90',r<.7?.5:.1):mix(q.v,q.to[0],n?.2:.4))}};
// la costa de las torres nuevas y el puente atirantado sobre la bahía (el Sea Link)
const torres=(q,n)=>draw(CI,TO+6,()=>{g.translate(0,TO);
  const to=(x,w,h,i,r=0)=>{const c=q.to[i%3];R(x,-h,w,h+4,c);R(x+w-max(2,rd(w*.28)),-h,max(2,rd(w*.28)),h+4,sh(c,.2));vent(x+1,-h+3,w-3,h-4,q,n,i);if(r===1){R(x+2,-h-4,w-4,4,c);R(x+w/2,-h-11,1,7,c)}if(r===2)pg(c,x,-h,x+w,-h-8,x+w,-h);if(r===3){R(x-1,-h-1,w+2,2,lt(c,.2));R(x+2,-h-5,3,4,c);L(x+3,-h-5,x+13,-h-9,q.pj)}if(n>1&&r)P(x+w/2,-h-(r===1?12:9),'#ff7a6a')};
  N(34,i=>{const x=rd(i*19+hs(i,3)*8);if(x>CI-14||(x>218&&x<446))return;to(x,8+rd(hs(i,5)*6),14+rd(hs(i,4)*20),i)});
  for(const [x,w,h,r] of [[20,13,74,1],[42,11,58,0],[60,15,88,2],[84,12,64,3],[110,11,96,1],[128,16,70,0],[152,12,52,2],[476,14,66,3],[500,12,84,1],[520,17,60,0],[548,12,92,2],[572,14,72,1],[600,12,54,3]])to(x,w,h,x,r);
  // el puente: tablero largo y dos pilones en diamante, con su abanico de cables
  const c=mix(CR,q.ve,n>1?.5:.24),o=sh(c,.3);R(170,-13,310,3,c);R(170,-10,310,1,o);for(let x=178;x<480;x+=18)R(x,-10,3,14,o);
  for(const m of [290,374]){for(let i=1;i<11;i++)for(const s of [-1,1])L(m,-68+i*1.6,m+s*i*3.9,-13,c+(n>1?'80':'a8'));for(const s of [-1,1]){L(m+s,-74,m+s*2,-46,c,2);L(m+s*2,-46,m+s*7,-14,s>0?o:c,2);L(m+s*7,-14,m+s*4,2,s>0?o:c,2)}R(m-1,-80,2,10,c);if(n>1)P(m,-81,'#ff7a6a')}
  if(n)N(78,i=>P(172+i*4,-14,i%2?q.v:mix(q.v,c,.5)))
});
// la curva de Marine Drive: la costa nace a la izquierda en la colina, abraza la bahía y se nos viene encima por la derecha
const cu=(u,Q)=>[Q*(.04+1.0*u),2+(u<.24?9*(1-u/.24)**2:0)+40*u**3.1];
const curva=(q,n,Q)=>draw(Q,TO+60,()=>{g.translate(0,TO);const vc=(c,k=.3)=>mix(c,q.ve,n>1?k+.28:k);
  for(let x=0;x<Q;x++){const a=x/Q,y=14*max(0,cos((a-.1)*4.2))**.7+2*sin(x*.17)+hs(fl(x/3))*3+3;R(x,-y,1,y+3,mix(q.ar[1],q.ve,.4));P(x,-y,mix(q.ar[0],q.ve,.3))} // Malabar Hill
  N(12,i=>{const x=rd(Q*(.01+i*.027)),h=16+rd(hs(i,8)*20),w=5+fl(hs(i,9)*4),c=q.to[i%3];R(x,-h-6,w,h+4,c);R(x+w-2,-h-6,2,h+4,sh(c,.2));vent(x+1,-h-4,w-2,h-6,q,n,i,2,3)});
  let u=.13;N(60,i=>{const [x,y]=cu(u,Q),w=rd(6+18*u**1.6),h=rd((9+34*u**1.5)*(.75+hs(i,12)*.5));u+=(w+.5)/Q;if(x>Q)return; // edificios déco, uno al lado del otro siguiendo la costa
    const c=vc([PL,'#e8b8a0',$j,$k,'#e0c8d0',$f][i%6],.4-.2*u),Y=y-3-4*u;R(x,Y-h,w,h+2,c);R(x+w-max(1,rd(w*.2)),Y-h,max(1,rd(w*.2)),h+2,sh(c));R(x,Y-h,w,1,lt(c,.3));if(w>9)R(x+w*.3,Y-h-3,w*.35,3,c);
    const s=max(3,rd(3+6*u));for(let b=3;b<h-2;b+=s){if(s>4)R(x,Y-h+b+s-2,w-2,1,lt(c,.22));for(let a=1;a<w-2;a+=max(2,rd(1+4*u)))if(hs(x+a,b+i)>(n>1?.42:.3))R(x+a,Y-h+b,s>5?2:1,s>4?3:1,n>1?q.v:n?mix(q.v,c,.3):sh(c,.35))}});
  for(let i=0;i<Q;i++){const [x,y]=cu(i/Q,Q),v=i/Q,e=1+3*v;R(x,y-e-1,2,e+1,vc('#a89498',.3));R(x,y,2,1+2*v,vc('#d8c0a8',.25))}
});
const PLU=(Q,f)=>N(44,i=>{const u=.02+.98*(i/43)**.72;const [x,y]=cu(u*.985,Q);f(x,y,u,i)});
const collar=(Q,k)=>draw(Q,TO+90,()=>{g.translate(0,TO);PLU(Q,(x,y,u,i)=>{const r=2.5+6*u**1.3,Y=y-2-7*u;EB(x-r,Y-r,r*2+1,r*2+1,'#ffe8a03c');EB(x-r*.55,Y-r*.55,r*1.1+1,r*1.1+1,'#ffeab070');if(u>.55)R(x,Y+1,1,y-Y-1,HI);R(x,Y,u>.3?2:1,u>.3?2:1,$n);
  const l=8+34*u;for(let b=2;b<l;b+=2){const m=(1+2.4*u)*(1-b/l*.5)*(hs(i,b+k*7)>.3?1:.4);R(x-m+hs(b,k)*2-.5,y+2+b,max(1,m*2),1,mix($e,'#7a5490',b/l*.7)+(b<l*.5?'c0':'70'))}})});
const mar=(q,n)=>draw(320,130,()=>{GRAD(0,0,320,46,q.ag,9);R(0,46,320,90,q.ag[2]);N(210,i=>{const y=1+fl(hs(i,1)**1.5*84),x=hs(i,2)*320,w=3+y*.16;for(const d of [0,-320])R(x+d,y,w,1,mix(q.ag[1],i%3?q.br:q.pj,.16+hs(i,3)*.26))})});
// nubes de monzón: torres altas, panza plomiza y una cortina de lluvia lejana
const nube=(x,y,w,q,n)=>{N(n,j=>{const u=j/(n-1),a=rd(w*.36*(1-u)**1.6+(j%2)*3),b=rd(w*.3*(1-u)+(j%3)*2);R(x+a,y+j*3,w-a-b,3,q.n[u<.55?0:1]);R(x+a+3,y+j*3-1,(w-a-b)*.45,1,q.n[0])});R(x+w*.1,y+n*3,w*.7,1,q.n[2])};
const monzon=(x,y,w,q)=>{const B=[[.5,.12,.17],[.36,.26,.17],[.64,.28,.18],[.24,.46,.18],[.5,.42,.24],[.78,.5,.18],[.12,.64,.13],[.36,.64,.2],[.62,.66,.21],[.88,.68,.12]],h=w*.62;
  for(const [a,b,r] of B)EB(x+a*w-r*w,y+b*h-r*w,r*w*2,r*w*2,q.n[2]);for(const [a,b,r] of B)EB(x+a*w-r*w,y+b*h-r*w,r*w*1.75,r*w*1.7,q.n[1]);for(const [a,b,r] of B)EB(x+a*w-r*w*.86,y+b*h-r*w*.9,r*w*1.05,r*w*.9,q.n[0]);
  N(rd(h*.24),j=>{const i=j/(h*.24);R(x+w*(.02+.1*i*i)+(j%3),y+h*.82+j,w*(.96-.2*i*i)-(j*7%5),1,q.n[2])});R(x+w*.14,y+h*1.02,w*.68,2,q.n[3]);R(x+w*.2,y+h*1.02+2,w*.54,2,q.n[3]);R(x+w*.3,y+h*1.02+5,w*.34,1,q.n[3]);for(let i=0;i<w*.8;i+=3)for(let b=0;b<h*.62;b+=3)if(hs(i,b)>.3)P(x+w*.06+i-b*.35,y+h*1.12+b,q.n[3]+(b<h*.3?'90':'50'))};
const NB=560,nubes=(q,h,n)=>draw(NB,h,()=>{const v=h>170;if(v){monzon(40,h*.42,120,q);monzon(330,h*.18,96,q);monzon(300,h*.6,84,q)}else{monzon(60,h*.12,84,q);monzon(350,h*.26,64,q)}N(v?11:6,i=>{const x=rd((i*211+hs(i,2)*50)%NB),y=rd(8+(i+.4)/(v?11:6)*(h-44)),w=rd(30+hs(i,3)*44);for(const d of [-NB,0,NB])nube(x+d,y,w,q,2+i%3)})});
// edificios de vivienda: pisos con toldos, balcones con ropa, tanques de agua en la azotea
const casas=(q,n)=>draw(VI,190,()=>{g.translate(0,100);const v=(c,k=0)=>mix(c,q.ve,q.k+k+(n>1?.24:0));
  const casa=(x,w,p,c,tl_)=>{const h=p*13+5,b=v(c),o=sh(b,.2);R(x,-h,w,h+92,b);R(x+w-5,-h,5,h+92,o);R(x-1,-h-2,w+2,3,lt(b,.25));N(rd(w/7),i=>R(x+3+hs(i,x)*(w-8),-h+4+hs(i,x+1)*h*.8,1,4+hs(i,x+2)*7,o));
    N(p,j=>{const y=-h+5+j*13;R(x,y+10,w,1,o);for(let a=4,i=0;a<w-9;a+=11,i++){const r=hs(x+i,j+3),lu=n>1?r>.4:n?r>.65:0;R(x+a,y,7,8,lu?q.v:v($o,-.1));if(lu)R(x+a+(i%2?4:1),y+3,2,5,mix(q.v,$g,.5));else R(x+a+3,y,1,8,b);
      if(r<.42){const t=v(tl_[i%tl_.length],-.12);pg(t,x+a-1,y-1,x+a+8,y-1,x+a+9,y+3,x+a-2,y+3);R(x+a-2,y+3,11,1,sh(t))}else if(r<.62){R(x+a-1,y+5,9,4,lt(b,.2));N(3,k=>R(x+a+k*3,y+6,2,3+k%2,v([MG,CR,TQ,AM][(i+k+j)%4],-.12)))}else if(r<.72)R(x+a+1,y+6,5,3,v($j,-.1));else R(x+a-1,y+8,9,1,lt(b,.25))}});
    const T=-h-2;R(x+4,T-7,9,7,v(hs(x)>.5?HI:'#4a78b0'));R(x+4,T-8,9,1,lt(b,.2));R(x+5,T-2,1,2,o);if(w>40){L(x+w-14,T,x+w-14,T-8,q.pj);L(x+w-18,T-7,x+w-10,T-9,q.pj);pg(v(AZ),x+18,T-7,x+w-20,T-5,x+w-20,T-4,x+18,T-5);R(x+19,T-5,1,5,o);R(x+w-22,T-4,1,4,o)}};
  const cs=[PL,'#e0a890',$k,PE,'#d8a8b0','#c8c4a0',PD],tt=[[TQ,CA],[MG,AM],[AZ,CR],[CA,VE]];let x=0,i=0;for(const w of [54,42,62,38,56,46,64,40,58,44,52,44]){casa(x,w,[4,6,3,5,6,4,5,3,6,4,5,3][i],cs[i%7],tt[i%4]);x+=w;i++}});
// árboles de lluvia, cocoteros y flamboyanes rojos
const copas=(q,n)=>draw(CP,240,()=>{g.translate(0,70);const v=(c,k=.2)=>mix(c,q.ve,n>1?k+.4:k);
  const ar=(x,h,r,f)=>{R(x-2,-h,4,h,v(q.pj,.12));L(x,-h*.6,x-r*.5,-h-2,v(q.pj,.12),2);L(x,-h*.6,x+r*.5,-h-2,v(q.pj,.12),2);for(const [k,s,dy] of [[2,1,0],[1,.8,-2],[0,.55,-4]])N(7,i=>{const a=(i-3)/3.4;EB(x+a*r*s*1.1-r*.42*s,-h-r*.42*(1-a*a)-r*.24+dy,r*.86*s,r*.56*s,q.ar[k])});if(f)N(rd(r*1.8),i=>R(x+(hs(i,x)-.5)*r*2.2,-h-r*.5+hs(i,x+1)*r*.6,2,1,v(f,.1)))};
  const co=(x,h,s)=>{N(h,i=>R(x+s*(i/h)**2,-i,2,1,v(i%4?q.pj:'#9a8078',.2)));const X=x+s,Y=-h;for(const [a,b] of [[-13,5],[-14,-2],[-8,-7],[8,-7],[14,-2],[13,5],[-6,9],[7,9]]){tl(q.ar[b<0?0:1],2,X,Y,X+a*.55,Y+b*.5-3,X+a,Y+b)}R(X-2,Y+1,4,3,v(PS,.2))};
  co(20,52,6);ar(64,24,22);ar(118,18,16,'#f0603a');co(160,44,-5);co(172,56,4);ar(226,26,24);ar(284,16,15);co(318,50,5);ar(362,22,20,'#f0603a');ar(414,25,22);co(452,46,-4);
  // debajo de los árboles: paredón de piedra, un tren local detenido y el canal con garzas (se ve en el vacío del cruce)
  R(0,0,CP,50,v('#b48c78',.3));for(let y=8,j=0;y<48;y+=6,j++)for(let x=(j%2)*6;x<CP;x+=12)R(x,y,11,5,v(['#c09880','#a88074','#b89080'][fl(hs(x,j)*3)],.3));for(let x=20;x<CP;x+=40){EB(x-9,14,18,22,v(HI,.25));R(x-9,25,18,20,v(HI,.25))}
  for(const x of [16,112,208]){R(x,19,93,24,v('#f0d8a8',.16));R(x,19,93,2,v($a,.1));R(x,33,93,6,v('#a83058',.16));R(x+3,43,87,3,v(HI,.1));for(let i=0;i<8;i++){const d=i===2||i===5,a=x+4+i*11;R(a,d?22:23,8,d?20:8,d?v($i,.1):mix(q.v,$f,.3));if(!d&&hs(i,x)>.35){EB(a+1,25,5,6,v(PI4[i%4],.1));R(a+1,24,5,2,v($p,.1))}else if(d)R(a+4,22,1,20,v($m,.1))}}
  R(0,46,CP,2,v('#d0c0b8',.2));for(let x=0;x<CP;x+=6)R(x,48,4,2,v('#6a4c50',.2));R(0,50,CP,3,v(PL,.2));R(0,53,CP,11,v('#8c6c70',.3));for(let x=0;x<CP;x+=16)R(x,53,1,11,v('#6c5060',.3));
  for(let y=64;y<170;y++)R(0,y,CP,1,mix(q.ag[1],q.ag[2],clamp((y-64)/50,0,1)));R(0,64,CP,1,q.br);N(150,i=>{const y=66+hs(i,61)*100,w=5+hs(i,62)*14;R(hs(i,63)*(CP-w),y,w,1,mix(q.ag[1],i%3?q.br:q.pj,.2+hs(i,64)*.25))});
  for(const x of [46,150,262,300,410]){const c=v('#fffaf0',.08);R(x,64,1,7,v(CA,.2));R(x+3,64,1,7,v(CA,.2));EB(x-2,57,9,8,c);tl(c,2,x+5,59,x+7,54,x+5,51);R(x+6,49,4,3,c);R(x+10,50,3,1,v(AM,.1))}
  for(let x=0;x<CP;x++){const h=8+3*sin(x*PI/30)+2.5*hs(fl(x/4),7);R(x,-h,1,h+7+4*sin(x*PI/15)+3*hs(fl(x/3),5),q.ar[2]);if(x%4<3)P(x,-h,q.ar[1])}
  if(n)N(16,i=>{const x=14+i*30;R(x,-13,1,9,q.pj);R(x-1,-14,3,2,q.v)})});
// pájaros: milano que planea, cuervos y loros verdes de cola larga
const ave=(k,f,c)=>pose('av'+k+f+c,18,9,()=>{if(!k){R(0,3,3,1,c);R(2,2,14,2,c);R(15,3,3,1,c);R(7,1,4,5,c);R(8,0,2,1,c);R(7,6,1,2,c);R(10,6,1,2,c);R(8,6,2,1,c)}else if(k)tl(c,1,...(f?[1,5,5,2,9,4,13,2,17,5]:[2,2,6,4,9,4,12,4,16,2])),R(7,4,5,2,c),R(k>1?2:5,5,6,1,c)});
let va=0,uu=-1e9,tt=0,AV=0;
/* la luz de todas las escenas: naranja rosado en el ocaso, ciruela azul de noche. Llamar al final de vivo: MUM.luz('id',e,t,LB).
   e.lu: [x,y,w,h,óvalo] lo que sigue encendido; e.halo: [x,y,r,color] resplandores; e.osc: cuánto oscurece (.47); LB: focos [x,y,color] que titilan */
const sua=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
MUM.luz=(id,e,t,LB=[])=>{const K='camT'+z+'mum_'+id,n=sua((AV-.36)/.36),ro=sua((AV-.12)/.24)*(1-n)*.17,cu=(q,f)=>{if(q>.01){g.globalAlpha=q;f();g.globalAlpha=1}};
  const sil=(k,c)=>cache(K+k,()=>{const T=SC.get('camT'+z+id),up=T?T.up:176,cv=draw(e.w+48,up+190,()=>{if(T)D(T,0,0);g.translate(24,up);if(!T)e.fondo(e.w);N(e.w,x=>{const y=-rd(perfilE(e,x+.5));e.soloDeco?g.clearRect(x,y,1,190):R(x,y,1,190,'#000000')});
    g[OP]='source-atop';R(-24,-up,e.w+48,up+190,c);g[OP]='destination-out';for(const p of e.piezas||[]){const q=p.f();D(q,p.x,1-q.height-rd(perfilE(e,p.x+q.width/2)))}if(k)for(const [a,b,w,h,o] of e.lu||[])(o?EB:R)(a,b,w,h,'#000000b0');g[OP]='source-over'});cv.up=up;return cv});
  const a=sil('','#f0707c'),b=sil('n','#160f54');cu(ro,()=>D(a,-24,-a.up));cu(n*(e.osc||.47),()=>D(b,-24,-b.up));
  const ha=cache(K+'h',()=>draw(e.w+20,190,()=>{g.translate(10,180);for(const [x,y,c] of LB){EB(x-5,y-5,12,12,c+'18');EB(x-2,y-2,6,6,c+'40')}for(const [x,y,r,c] of e.halo||[])for(const m of [1,.84,.68,.52,.38,.24])EB(x-r*m,y-r*m,r*m*2,r*m*2,c+'0d')}));cu(n,()=>D(ha,-10,-180));
  if(LB.length)for(const q of [0,1]){const c=cache(K+'b'+q,()=>draw(e.w,180,()=>{g.translate(0,180);LB.forEach(([x,y,c],i)=>{if(i%2===q){R(x-1,y,4,2,c);R(x,y-1,2,4,c);R(x,y,2,2,$h)}})}));if(q===fl(t*2.2)%2)cu(n,()=>D(c,0,-180))}};
MUM.lejos=(F,u,av)=>{AV=av;
  const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t; // que la luz no salte
  const alto=H>W,id=W+'x'+H,k=clamp((va-.1)/.68,0,1)*2,a=min(1,fl(k)),e=k-a,ab=sua((va-.62)/.16),q=LZ[rd(k)],hc=F-(alto?46:34),hz=rd(hc-ab*(alto?16:14)),Q=W+50;
  const capa=(n,f)=>LZ.map((q,i)=>memo('l'+n+i+id,()=>f(q,i)));
  const pone=(c,Q,off,y,z,o=1)=>{const x0=-md(rd(off),Q);for(const [cv,al] of [[c[a],z||o<1?1-e:1],[c[a+1],e]]){if(al*o<=.01||(cv===c[a]&&e===1))continue;g.globalAlpha=al*o;for(let x=x0;x<W;x+=Q)D(cv,x,y)}g.globalAlpha=1};
  pone(capa('ci',(q,n)=>draw(W,H,()=>{GRAD(0,0,W,hc,q.ci,24);R(0,hc,W,H,q.ci[4]);if(n>1)N(alto?150:80,i=>{const x=hs(i,21)*W,y=hs(i,22)*hc*.8;P(x,y,i%3?'#b8b0e0':$s);if(i%17===0){R(x-1,y,3,1,$s);R(x,y-1,1,3,$s)}})})),W,0,0);
  {const s=memo('sol',()=>draw(90,90,()=>{for(const [m,c] of [[44,'20'],[30,'30'],[20,'50']])EB(45-m,45-m,m*2,m*2,$e+c);EB(32,32,26,26,$n)})),l=memo('lun',()=>draw(90,90,()=>{for(const [m,c] of [[40,'12'],[26,'1c']])EB(45-m,45-m,m*2,m*2,'#e8dcff'+c);EB(34,34,22,22,CR);for(const [x,y,r] of [[38,40,5],[47,37,4],[45,48,6],[39,50,3]])EB(x,y,r,r,$d)}));
   if(va<.62)D(s,W*.66-45,hc-(alto?170:96)+va/.6*(alto?186:116)-45);const m=sua((va-.6)/.3);if(m>0){g.globalAlpha=m;D(l,W*.6-45,hc-(alto?70:50)-m*(alto?90:46)-45);g.globalAlpha=1}}
  pone(capa('nu',(q,i)=>nubes(q,rd(hc-(alto?86:56)),i)),NB,u*.02+t*1.4+(alto?40:0),0,1);
  const ma=capa('ma',mar);pone(ma,320,u*.05+sin(t*.5)*3,hz);
  pone(capa('to',torres),CI,150+u*.05,hz-TO,1,1-ab);
  const cv=capa('cu',(q,n)=>curva(q,n,Q)),c0=memo('co0'+id,()=>collar(Q,0)),c1=memo('co1'+id,()=>collar(Q,1));if(ab>0){const X=-clamp(va-.7,0,.3)*90;pone(cv,1e4,-X,hz-TO,1,ab);g.globalAlpha=ab*clamp((va-.55)/.15,0,1);D(fl(t*2.4)%2?c0:c1,X,hz-TO);g.globalAlpha=1}
  if(k>.4)N(alto?12:9,i=>{const y=hz+3+i*3,n=(3+i*.5+2*sin(i*2.1+t*1.4))*min(1,k-.4);R(W*.6-n+2*sin(i*1.7+t),y,n*2,1,k>1.4?$j:$e)}); // la estela del sol y de la luna
  N(3,i=>{const b=capa('bo',q=>draw(16,16,()=>{pg(mix(CR,q.ve,.35),8,1,14,11,8,11);R(7,0,1,13,q.pj);R(1,12,14,2,mix(CA,q.ve,.35));R(3,14,10,1,q.pj)}));if(ab>.5)D(b[rd(k)],md(i*137+30+t*(i%2?3:-2),W+40)-20,hz+[12,20,8][i]-12+sin(t*1.2+i))});
  pone(capa('ca',casas),VI,u*.13+30,F-100+ab*96);pone(capa('cp',copas),CP,u*.3,F-68+ab*92);
  for(const f of [0,1])for(const c of [$i,$b])ave(0,0,c),ave(1,f,c),ave(2,f,VE),ave(2,f,$l); // que no nazca ningún lienzo a mitad de camino
  N(alto?8:5,i=>{const r=i%4===3,c=r?0:1+i%2,b=c===2,m=md(t*(b?24:r?6:15)+i*83,W+60)-30,y=(alto?hc*(.2+.5*hs(i,8)):22+i*11)+sin(t*(r?.5:1.3)+i*2)*(r?9:4);if(k>1.5&&b)return;D(ave(c,r?0:fl(t*6+i)%2,b?(k>1?$l:VE):k>1.4?$b:$i),m,y)})
};
/* ---------- gente y michis ---------- */
// persona de 21 px. o: d mira, sk, top, bot, pelo, sari, ru (rodete), largo, topi, bi, sit, short, br (manos respecto de la cabeza)
const gente=(x,y,o={})=>{const d=o.d||1,s=o.sk||PI4[0],T=y-(o.sit?16:o.nene?16:21),c=o.sari||o.top||AZ,b=o.bot||$l,pe=o.pelo||$p,h=y-T;
  if(o.sit){R(x-3,y-5,d*8,3,b);R(d>0?x+3:x-5,y-5,3,5,b);R(d>0?x+3:x-6,y-1,4,1,$t)}
  else if(o.sari){pg(c,x-4,T+12,x+4,T+12,x+6,y,x-5,y);R(x-5,y-2,10,1,AM);R(x+(d>0?1:-2),T+13,1,7,sh(c,.35));R(x-3,y-1,7,1,$t)}
  else for(const a of [-3,1]){R(x+a,T+h*.66,3,h-h*.66-1,o.short?s:b);if(o.short)R(x+a,T+h*.66,3,2,b);R(x+a,y-1,3,1,$t)}
  R(x-4,T+7,8,o.sit?5:rd(h*.34),o.sari?(o.top||mix(c,AM,.4)):c);R(d>0?x-4:x+3,T+7,1,rd(h*.32),sh(c));if(o.sari){pg(c,x-d*4,T+7,x-d,T+7,x+d*4,T+13,x-d*4,T+13);L(x-d*2,T+7,x+d*3,T+12,AM);R(d>0?x-5:x+3,T+8,2,9,c)}
  if(o.ru)EB(d>0?x-6:x+2,T+2,5,5,pe);EB(x-3,T,7,8,s);R(x-3,T,7,2,pe);R(d>0?x-3:x+3,T,1,4,pe);P(x+d*2,T+4,INK);P(x,T+4,INK);if(o.bi)R(x-1,T+5,4,1,pe);
  if(o.topi){R(x-3,T-2,7,3,$h);R(x-3,T,7,1,$d);pg($h,x-d*3,T-2,x+d*3,T-3,x+d*4,T)}(o.br||[]).forEach((m,i)=>{L(x+(i?3:-4),T+9,x+m[0],T+m[1],i?(o.top||c):sh(o.top||c),2);R(x+m[0],T+m[1],2,2,s)})};
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GA[0],cl=lt(c,.45),co=sh(c,.35),h=o.sit?16:20,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
  if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
  R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,lt(top,.4));else EB(x-1,T+10,5,6,cl);
  pg(c,x-6,T+4,x-6,T-3,x-2,T+1);pg(c,x+3,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
  const e=x+d*2;EB(e-3,T+6,7,4,cl);R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK);P(e,T+6,'#d06a6a');P(e,T+7,co);
  (o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,c)=>{const s=sh(c,.3);EB(x-8,y-7,16,8,c);EB(x-2,y-6,9,6,lt(c,.12));tl(s,2,x+7,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);for(const a of [-9,-4]){P(x+a,y-4,INK);P(x+a+1,y-3,INK);P(x+a+2,y-4,INK)}P(x-6,y-2,'#d06a6a')};
// sentados de espaldas, mirando el mar; y = lo de arriba del muro
const espal=(x,y,o={})=>{const c=o.top||AZ,p=o.pelo||$p,k=o.k||0;if(o.m){const f=o.m;EB(x-6,y-11,12,12,f);EB(x-6,y-18,12,10,f);pg(f,x-6,y-13,x-6,y-20,x-1,y-17);pg(f,x+1,y-17,x+6,y-20,x+6,y-13);R(x-1,y-17,2,4,sh(f,.3));for(const a of [0,3])R(x-3,y-8+a,6,1,sh(f,.2));tl(sh(f,.25),2,x+3,y-1,x+6,y+4,x+3,y+8);return}
  R(x-4,y-9+k,8,9-k,c);R(x-4,y-9+k,2,9-k,sh(c));R(x-5,y-7+k,1,6-k,sh(c,.1));R(x+4,y-7+k,1,6-k,sh(c,.3));R(x-1,y-10+k,2,2,o.sk||PI4[0]);EB(x-3,y-16+k,7,7,p);if(o.largo)R(x-3,y-13+k,7,7,p);if(o.trenza){R(x,y-10+k,1,8,p);P(x,y-3+k,AM)}if(o.ru)EB(x-2,y-12+k,5,4,lt(p,.12));if(o.sari){pg(o.sari,x-4,y-9,x+1,y-9,x+5,y-1,x-4,y);L(x+1,y-9,x+4,y-2,AM);R(x-6,y-1,12,5,o.sari);R(x-6,y+3,12,1,AM)}if(o.jaz)R(x-2,y-12,5,1,$h)};
const cart=(s,x,y,c,f=CR,m=4)=>{const w=tw(s)+m*2,h=th(s)+6,a=rd(x-w/2);R(a-1,y-1,w+2,h+2,sh(c,.5));R(a,y,w,h,c);R(a+1,y+1,w-2,1,lt(c,.3));txt(s,x,y+3+fl((th(s)-5)/2),f,1,.5)};
const aire=(x,y,w,h,c=PL,a='22')=>encima(()=>N(4,i=>R(x+i*4,y+i*4,w-i*8,h-i*4,c+a)));
const paloma=(x,y,d,c=$b)=>{EB(x-4,y-6,8,5,c);R(x-d*6,y-4,4,2,sh(c));EB(x+d*3-2,y-9,4,5,sh(c,.3));P(x+d*3,y-5,'#6aa89c');P(x+d*5,y-7,$m);R(x-1,y-1,1,1,'#d87868');R(x+1,y-1,1,1,'#d87868')};
// vianda (dabba): tres pisos de metal con su manija y una marca de color
const vianda=(x,y,c,h=12)=>{R(x-3,y-h,7,h,$d);R(x-3,y-h,2,h,$h);R(x+2,y-h,2,h,$b);for(let a=4;a<h;a+=4)R(x-3,y-a,7,1,'#7a8098');R(x-2,y-h-1,5,1,'#e8ecf0');R(x-1,y-h-3,3,1,$b);R(x-3,y-h+1,7,2,c)};

/* ---------- estacion: la gran estación victoriana. Cúpula con estatua, reloj, torretas y ojivas; el andén a la derecha y las viandas del mediodía ---------- */
const oji=(x,y,w,h,c)=>{const ah=ce(w*.866);for(let j=0;j<h;j++){const k=j>=ah?w/2:rz(w*w-(ah-j)**2)-w/2;if(k>=.5)R(x-rd(k),y-h+j,rd(k)*2,1,c)}};
const VT=['#d86a5a',$m,'#58a0a0','#7a8ac8','#c8689a'];
// ventana ojival: marco de dovelas en dos colores, vitral y parteluz
const vg=(x,y,w,h,o={})=>{oji(x,y,w+6,h+5,PL);oji(x,y,w+4,h+3,$u);for(let j=3;j<h+4;j+=4)if(j<h)R(x-w/2-2,y-j,w+4,2,PL);oji(x,y,w,h,o.c||$o);
  if(o.vi)for(let j=0;j<h-2;j++)for(let i=0;i<w;i++){const ah=ce(w*.866),k=j>=ah?w/2:rz(max(0,w*w-(ah-j)**2))-w/2;if(abs(i-w/2+.5)<k-.6)P(x-w/2+i,y-h+j,(i%3===2||j%4===3)?$i:VT[(fl(i/3)*2+fl(j/4)*3+(o.s||0))%5])}
  else{pg($b,x-w/2+1,y-2,x-w/2+1,y-h*.45,x-1,y-h*.7,x-1,y-h*.45)}
  if(w>5)R(x-1,y-h+w*.7,1,h-w*.7,PL);R(x-w/2-3,y,w+6,2,PL);R(x-w/2-3,y+2,w+6,1,PS)};
const muro=(x,w,top,bot,c=PD)=>{const h=bot-top;R(x,top,w,h,c);for(let j=0;j<h;j+=5){R(x,top+j,w,1,mix(c,PS,.28));for(let i=(j%10)?5:0;i<w;i+=11){P(x+i,top+j+2,mix(c,PS,.5));P(x+i,top+j+3,mix(c,PS,.5));if(hs(x+i,j)>.7)R(x+i+1,top+j+1,min(10,w-i-1),4,hs(i,j+x)>.5?mix(c,PL,.35):mix(c,$c,.35))}}};
const corn=(x,y,w)=>{R(x-2,y-2,w+4,2,PL);R(x-2,y,w+4,1,PS);for(let i=0;i<w;i+=4)R(x+i,y+1,2,2,PL)};
const torreta=(x,w,top,bot,ht,k)=>{const c=PD;R(x,top,w,bot-top,c);R(x,top,2,bot-top,PL);R(x+w-rd(w*.3),top,rd(w*.3),bot-top,PS);for(let y=top+16;y<bot;y+=18)R(x-1,y,w+2,2,PL);if(w>8)for(const y of [top+13,top+31])if(y<bot-4)oji(x+w/2,y,5,9,$o);corn(x,top,w);
  const m=x+w/2;for(let j=0;j<ht;j++){const u=j/ht,r=k?(w/2+1)*rz(1-u*u):(w/2+1)*(1-u);R(m-r,top-3-j,r*2,1,k?PL:$q);R(m+r*.3,top-3-j,r*.7,1,k?$c:$g)}R(m-.5,top-7-ht,1,5,PO);R(m-1.5,top-5-ht,3,1,AM)};
const dabb=n=>pose('dab'+n,34,26,()=>{gente(12,25,{top:$n,bot:'#e8dcd0',topi:1,sk:PI4[1],bi:1,br:n?[[-7,15],[9,9]]:[[-7,14],[11,15]]});vianda(n?22:24,n?17:25,n?MG:TQ,9)});
const chai=n=>pose('chai'+n,36,42,()=>{gente(14,41,{top:TQ,bot:$o,sk:PI4[0],bi:1,br:n?[[-7,13],[10,n>1?-9:-6]]:[[-7,13],[10,8]]});const y=n>1?9:n?12:26;if(n)tl('#c07a40',1,28,y+3,29,y+10,28,32);R(23,y-3,6,5,'#e0a848');R(23,y-3,6,1,$e);P(29,y-1,'#e0a848');R(21,y-2,2,1,$x);R(26,32,5,5,CR);R(26,33,5,1,'#c07a40')});
const carga=n=>pose('car'+n,44,38,()=>{gente(21,37,{d:-1,top:$n,bot:n?$d:'#e8dcd0',topi:1,sk:PI4[2],bi:1,br:[[-7,-3],[6,-3]]});R(1,12,42,2,PS);R(1,12,42,1,PD);N(5,i=>vianda(6+i*8,12,[MG,TQ,AM,VE,AZ][i],8))});
const vuelo=n=>pose('vue'+n,11,8,()=>{const c='#77748e';EB(2,3,7,3,c);P(1,3,$m);pg(c,4,4,8,4,6,n?0:8)});
const E0={w:420,lu:[[340,-66,38,16],[37,-46,26,18],[180,-101,16,16,1],[28,-23,8,17],[50,-23,8,17],[72,-23,8,17],[94,-23,8,17],[116,-23,8,17],[172,-26,32,26],[146,-54,8,14],[222,-54,8,14],[176,-74,24,18],[312,-42,20,16],[356,-42,20,16],[394,-42,16,16]],halo:[[188,-93,26,PE],[188,-20,40,$f],[70,-16,44,$f],[340,-54,34,PL],[388,-54,34,PL]],
fondo(w){
  // alas: techo de tejas, dos galerías de ojivas y hastiales
  pg($q,14,-76,24,-93,146,-93,146,-76);for(let j=0;j<5;j++)R(18+(16-j*3.4)*.4,-79-j*3.4,130,1,$g);for(const x of [54,88])pg($g,x-5,-80,x,-90,x+5,-80);
  muro(14,130,-76,0);muro(232,68,-76,0);pg($q,232,-76,232,-93,284,-93,300,-76);for(let j=0;j<5;j++)R(232,-79-j*3.4,62-j*3,1,$g);
  for(const [a,b] of [[14,144],[232,300]]){corn(a,-76,b-a);corn(a,-37,b-a);R(a,-3,b-a,3,PO)}
  for(let i=0;i<5;i++){const x=32+i*22;oji(x,0,19,32,PL);oji(x,0,17,30,$u);for(const j of [6,12,18])R(x-8.5,-j,17,3,PL);oji(x,0,13,27,$i);oji(x,-6,8,17,i%2?PD:$f);R(x-1,-20,1,14,$i);R(x-7,-1,14,1,PS);vg(x-5,-44,6,19,{vi:i%2,s:i});vg(x+5,-44,6,19,{vi:i%2,s:i+1})}
  for(let i=0;i<3;i++){const x=246+i*20;oji(x,0,17,32,PL);oji(x,0,13,28,$i);vg(x-4,-44,6,19,{vi:1,s:i});vg(x+5,-44,6,19)}
  for(const x of [65,266]){pg(PL,x-13,-76,x,-100,x+13,-76);pg(PD,x-10,-76,x,-95,x+10,-76);EB(x-4,-87,9,9,PL);EB(x-3,-86,7,7,'#58a0a0');R(x,-86,1,7,PL);R(x-3,-83,7,1,PL);R(x-.5,-105,1,5,PO)}
  torreta(0,17,-96,0,20);torreta(106,9,-84,-37,12,1);torreta(288,11,-88,0,16);
  // cuerpo central: portal, balcón, triple vitral, el hastial del reloj, el tambor y la gran cúpula con la estatua del Progreso
  muro(144,88,-86,0);torreta(140,13,-102,0,13,1);torreta(223,13,-102,0,13,1);
  for(let j=0;j<=36;j++){const u=j/36,r=26*rz(1-u**2.1)+(u>.85?1:0),y=-106-j*.8;if(j%1===0){R(188-r,y,r*2,1,PL);R(188-r*.8,y,r*.34,1,PE);R(188+r*.35,y,r*.65,1,$c);for(const k of [-.62,-.22,.22,.62])P(188+r*k,y,'#9a7474')}}
  muro(160,56,-108,-84);corn(160,-106,56);for(let i=0;i<7;i++){oji(165+i*8,-91,5,11,PL);oji(165+i*8,-91,3,9,$o)}
  R(184,-138,8,4,PL);R(185,-141,6,3,PD);R(187,-148,3,7,PL);R(186,-149,5,1,PL);P(190,-149,AM);P(188,-149,PL);R(190,-148,1,3,PL);
  pg(PL,160,-76,188,-113,216,-76);pg(PD,164,-77,188,-108,212,-77);EB(178,-103,20,20,PO);EB(179,-102,18,18,AM);EB(180,-101,16,16,$h);for(let i=0;i<12;i++)P(187.5+cos(i*PI/6)*6.4,-93.5+sin(i*PI/6)*6.4,HI);
  L(188,-93,188,-99,HI);L(188,-93,192,-91,HI);corn(150,-76,76);for(const x of [177,188,199])vg(x,-56,7,x===188?18:15,{vi:1,s:x%5});vg(150,-40,7,15);vg(226,-40,7,15);
  R(162,-50,52,2,PL);for(let i=0;i<13;i++)R(163+i*4,-48,2,6,PL);R(160,-42,56,3,PL);R(160,-39,56,1,PS);
  oji(188,0,40,39,PL);oji(188,0,38,37,$u);for(let j=4;j<26;j+=6)R(169,-j,38,3,PL);oji(188,0,31,33,$i);oji(188,0,27,29,'#f0c078');for(let i=0;i<4;i++)R(176+i*8,-24,1,24,$g);oji(188,-13,24,13,$b);for(let i=0;i<9;i++)P(177+i*2.7,-15-hs(i)*7,VT[i%5]);R(174,-13,28,1,PL);
  gente(181,0,{d:1,sari:MG,ru:1,sk:PI4[0]});gente(196,0,{d:-1,top:CR,bot:$l,sk:PI4[1],br:[[-7,13],[5,14]]});
    // andén: columnas de hierro, techo de dientes de sierra y el tren local, con todos bien adentro
  R(300,-70,120,70,'#8c7a90');for(let i=0;i<8;i++)R(300,-66+i*8,120,1,'#988499');for(let i=0;i<5;i++){const x=300+i*24;pg('#c8b0a4',x,-70,x+24,-70,x+24,-84);pg($k,x+4,-73,x+22,-73,x+22,-82);R(x+13,-78,1,6,'#e8d8c0')}
  R(300,-72,120,4,$r);R(300,-72,120,1,$k);for(let x=302;x<418;x+=8){L(x,-68,x+4,-63,$r);L(x+4,-63,x+8,-68,$r)}R(300,-63,120,1,$r);
  R(302,-48,118,42,$m);R(302,-48,118,3,$e);R(302,-51,118,3,'#b8a498');R(302,-24,118,14,'#a05048');R(302,-24,118,1,$e);R(302,-10,118,4,HI);
  for(const [x,n] of [[312,20],[356,20],[394,16]]){R(x,-42,n,16,PE);for(let i=1;i<n/7;i++)R(x+i*7,-42,1,16,$m);for(let i=0;i<n/7-1;i++){const s=PI4[(i+x)%4];R(x+1+i*7,-31,5,5,[MG,TQ,$h,CA,AZ][(i+x)%5]);EB(x+1+i*7,-37,5,6,s);R(x+1+i*7,-38,5,2,$p)}for(let b=-40;b<-28;b+=4)R(x,b,n,1,PS)}
  for(const x of [335,378]){R(x,-44,15,38,$i);R(x,-44,15,1,CR);R(x+7,-44,1,14,$m);for(const a of [3,11]){R(x+a,-44,1,6,CR);EB(x+a-1,-39,3,4,CR)}}
  gente(342,-7,{top:$n,bot:$l,sk:PI4[1],bi:1,br:[[-3,-6],[5,14]]});michi(385,-7,{c:GA[0],top:AZ,d:-1});R(302,-6,118,6,'#b8a090');R(302,-6,118,1,CR);R(302,-4,118,1,AM);
  for(const x of [302,414]){R(x,-70,5,70,$y);R(x,-70,1,70,$k);R(x-1,-5,7,5,$y);R(x-1,-58,7,2,$k);tl($y,2,x+2,-54,x+(x<400?10:-6),-66)}
  R(341,-66,1,4,HI);R(376,-66,1,4,HI);cart('स्टेशन',359,-66,$v,PE,4);
  // vereda: puesto de té con brasero, banco y clientes
  R(36,-17,28,17,$q);R(36,-17,28,2,PD);for(let i=0;i<4;i++)R(37+i*7,-13,6,11,i%2?TQ:$m);EB(38,-26,12,9,$d);R(37,-23,14,2,'#e8ecf0');R(52,-22,5,5,CR);R(58,-21,5,4,$u);
  cart('चहा',50,-46,MG,CR,3);R(35,-27,1,27,PO);R(65,-27,1,27,PO);
  dorm(20,0,GA[1]);paloma(243,0,-1);for(const [x,y] of [[40,-93],[122,-93],[160,-106],[211,-106],[278,-93]])paloma(x,y+1,x%2?1:-1,$b);
  encima(()=>{R(-24,-160,w+48,170,'#f8dcac16');R(0,-30,w,30,'#f8dcac14')});aire(66,-62,108,62);aire(246,-56,96,56);
},
piso(w,h){ // damero de la vereda y, abajo, el paso peatonal de azulejos, que existe de verdad
  R(0,0,w,h,'#a88478');for(let i=0;i*14<w;i++){R(i*14,3,14,7,i%2?PD:$c);R(i*14,3,1,7,PS);if(i%2)pg($q,i*14+7,4,i*14+10,6.5,i*14+7,9,i*14+4,6.5)}
  R(0,0,w,1,CR);R(0,1,w,1,PL);R(0,2,w,1,PS);R(0,10,w,3,'#8a6468');for(let j=0;j*7<h;j++)for(let i=-1;i*13<w;i++){const x=i*13+(j%2)*6;R(x,13+j*7,12,6,['#96746e','#8a6868','#a07c70'][fl(hs(i,j)*3)])}
  const y0=20,y1=72;R(18,y0,384,y1-y0,'#e8dcc4');for(let y=y0+4;y<y1;y+=4)R(18,y,384,1,'#d8c4b4');for(let x=18;x<402;x+=6)R(x,y0,1,52,'#dccab8');R(18,y0,384,4,PO);R(18,y1-18,384,3,TQ);R(18,y1-14,384,1,TQ);R(18,y1,384,6,'#8a6a68');R(18,y1,384,1,CR);
  for(let i=0;i<6;i++){const x=48+i*64;R(x-9,y0+4,18,2,$s);pg('#fff4c028',x-9,y0+6,x+9,y0+6,x+24,y1,x-24,y1)}for(const x of [18,146,274,396]){R(x,y0,6,52,$c);R(x,y0,2,52,'#e8c49c')}
  N(12,i=>{const x=28+i*6,y=y1-(i+1)*4;R(x,y,6,(i+1)*4,$c);R(x,y,6,1,CR);if(i%3===0&&i<9)R(x+2,y-10,1,10,TQ)});L(30,y1-15,82,y1-50,TQ,2);
  gente(110,y1,{top:CR,bot:AZ,short:1,nene:1,sk:PI4[0],br:[[-5,11],[5,11]]});R(105,y1-10,3,5,MG);gente(122,y1,{sari:TQ,top:AM,ru:1,d:-1,sk:PI4[1]});
  R(160,y1-28,44,28,$q);for(let j=0;j<3;j++)for(let i=0;i<6;i++)R(162+i*7,y1-26+j*7,5,5,[AM,TQ,CR,MG,AZ,CA][(i+j*2)%6]);R(158,y1-30,48,3,CR);gente(214,y1,{d:-1,top:VE,bot:HI,sk:PI4[2],bi:1});cart('TICKETS',246,y0+10,$v);R(232,y1-24,28,24,'#4a8a90');R(236,y1-20,20,10,LU);EB(243,y1-19,7,8,PI4[3]);R(243,y1-19,7,2,$p);R(241,y1-12,11,2,AZ);
  gente(292,y1,{d:1,top:AM,bot:$l,sk:PI4[3]});dorm(338,y1,GA[0]);R(352,y1-9,34,2,$g);for(const x of [355,382])R(x,y1-7,2,7,$g);michi(368,y1-9,{sit:1,c:GA[1],top:MG});
  for(let y=y1+6;y<h;y++)R(0,y,w,1,mix(PO,'#4a3850',clamp((y-y1)/60,0,1)));N(90,i=>R(hs(i,31)*w,y1+9+hs(i,32)*(h-y1),8,2,i%3?'#947070':$i));R(0,y1+16,w,5,$r);R(0,y1+16,w,1,$k);for(let x=24;x<w;x+=52)R(x,y1+15,4,7,'#8aa8a8');
},
vivo(w,t){for(const n of [0,1,2])chai(n),vuelo(n&1);const c=t%4.2,k=c<2?0:c<2.3?1:c<3.6?2:1;D(chai(k),4,-41);
  if(k===0){D(pose('vap'+fl(t*3)%2,8,12,()=>N(4,i=>R(3+(i+fl(t*3))%2,i*3,2,2,'#ffffff80'))),41,-40)}
  D(dabb(fl(t*1.6)%2),206,-25);
  {const m=(t*.055)%1,f=m<.5?m*2:2-m*2,x=352+f*46,cv=carga(fl(t*5)%2),cf=flipX(cv);D(m<.5?cf:cv,x-22,-37)}
    for(const [x,y,c] of [[8,-128,CA],[293,-116,TQ]]){const n=fl(t*5+x)%3;D(pose('ban'+x+n,14,12,()=>{R(0,0,1,12,PO);N(11,i=>R(1+i,1+rd(sin(i*.8+n*2.1)*1),1,6-i*.3,c))}),x,y)}
  const v=t%7;if(v<2.6)N(5,i=>{const a=v*2.1+i*.5;D(vuelo(fl(t*9+i)%2),188+cos(a)*(46+i*4)-5,-112+sin(a)*13-i*3)});
  MUM.luz('estacion',E0,t,[[340,-58,PE],[380,-58,PE],[36,-29,LU],[64,-29,LU]])},
piezas:[{x:74,f:()=>S(92,[52,2],()=>{ // carro de viandas: tabla larga con dos ruedas y, arriba, el cajón ya clasificado
  R(2,26,88,3,CR);R(2,29,88,1,$x);for(const x of [4,85])R(x,29,3,16,'#a86a40');R(2,43,88,4,'#c88048');R(2,43,88,1,PD);for(let i=0;i<9;i++)vianda(13+i*8.2,43,[MG,TQ,AM,'#58b060',CA][(i*2)%5],10);
  for(const x of [20,72]){EB(x-8,37,16,16,INK);EB(x-6,39,12,12,'#d85a48');EB(x-4,41,8,8,'#7a3a48');R(x-1,40,2,10,AM);R(x-5,44,10,2,AM);EB(x-2,43,4,4,CR)}
  R(38,0,50,3,CR);R(38,3,50,1,$x);R(40,4,46,22,'#2f8a90');R(40,4,46,1,'#70c8c0');R(40,14,46,2,$v);for(const y of [14,25])for(let i=0;i<5;i++)vianda(46+i*8.6,y===25?26:14,[AM,MG,'#58b060',CA,'#6a8af0'][(i+y)%5],y===25?8:8);for(const x of [40,83])R(x,3,3,23,'#e8a050')}),pl:[[2,90,27],[38,88,53]]},
 {x:250,f:()=>S(88,[49,2],()=>{ // taxi negro y amarillo, con las valijas atadas en el portaequipaje
  const n=$p,l=$o;pg(AM,20,25,26,19,56,19,64,25);R(26,18,30,2,LU);pg(n,20,25,16,30,0,32,0,43,88,43,88,33,84,31,68,30,63,25);pg('#a8e0e0',24,30,27,22,40,22,40,30);pg('#a8e0e0',43,30,43,22,55,22,61,30);R(27,22,3,8,'#e0fff8');pg(AM,16,30,68,30,69,31,15,31);R(1,33,86,1,l);R(0,38,88,2,AM);R(41,31,1,11,l);R(44,33,5,1,CR);R(0,41,88,2,$d);EB(83,33,5,5,$e);R(0,34,3,4,'#e84848');
  EB(48,23,8,8,GA[0]);pg(GA[0],48,26,48,21,51,24);pg(GA[0],53,24,56,21,56,26);P(51,26,INK);P(54,26,INK);R(57,27,1,4,INK);
  for(const x of [17,70]){EB(x-7,35,14,14,INK);EB(x-4,38,8,8,'#d8dce4');EB(x-2,40,4,4,'#6a6880')}
  for(const x of [16,40,64])R(x,17,2,5,$d);R(12,14,60,3,CR);R(12,17,60,1,$g);R(33,0,36,2,CR);R(34,2,34,12,'#c83e5e');R(34,2,34,2,'#f07890');R(34,12,34,2,'#8a2448');for(const x of [41,59])R(x,2,2,12,AM);R(48,5,6,3,'#8a2448');R(49,6,4,1,'#f07890');
  }),pl:[[12,72,35],[33,69,49]]}],
obst:[
 {b:'st',x:214,f:()=>S(13,[17,2],()=>{const c=$d;R(5,-1,3,1,$b);R(2,1,1,16,$b);R(10,1,1,16,$b);R(2,0,9,1,'#e8ecf4');for(const [y,k] of [[2,'#ff4a78'],[7,'#ffc020'],[12,'#20b0b0']]){R(1,y,11,5,c);R(2,y,3,5,$w);R(9,y,3,5,$b);R(1,y+1,11,2,k);R(1,y+4,11,1,'#6a7090')}})},
 {b:'wk',v:26,x:376,n:2,fps:7,hb:[14,12],f:i=>S(20,[16,0],()=>{ // valija que se escapó rodando, con su ratoncito de pasajero
   R(3,5,14,9,'#f0503c');R(3,5,14,2,'#ff9078');R(3,12,14,2,'#a82c38');R(6,5,2,9,LU);R(13,5,2,9,LU);EB(9,8,3,3,'#40c8c0');EB(7,0,7,6,$z);EB(5,-0,4,4,$z);EB(12,0,4,4,$z);P(8,3,INK);P(11,3,INK);for(const x of [3,13]){EB(x,12,5,4,HI);P(x+(i?1:3),13+i,CR)}L(17,6,19,1,$b)})},
 {b:'hg',x:238,hb:[15,9],f:()=>S(19,[19,42],()=>{R(8,-42,3,42,$v);R(9,-42,1,42,'#70b8b8');R(4,-42,11,2,AM);EB(0,0,19,19,'#d89030');EB(1,1,17,17,'#ffd050');EB(3,3,13,13,$h);for(const [a,b] of [[9,4],[9,14],[4,9],[14,9]])P(a,b,'#c83050');L(9,9,9,5,INK);L(9,9,12,11,INK)})}
]};
MUM.esc.estacion=E0;

/* ---------- marine: Marine Drive de noche. Dos edificios déco sobre la avenida, el autobús rojo y el paseo, que sube y se abre al collar de luces ---------- */
const DE=[PL,'#e4a898',$k],tetra=(x,y,r,c,k=0)=>{const o=sh(c,.3),l=lt(c,.25),w=max(3,rd(r*.55)),pt=[[[0,-1],[-.92,.62],[.92,.62]],[[.3,-.95],[-1,.1],[.6,.85]],[[-.5,-.9],[1,-.1],[-.4,.9]]][k%3];
  pt.forEach(([a,b],i)=>{L(x,y,x+a*r,y+b*r,i===2?o:c,w);EB(x+a*r-w/2,y+b*r-w/2,w+1,w+1,i===2?sh(c,.42):i?c:l)});EB(x-w*.7,y-w*.7,w*1.4,w*1.4,mix(l,c,.5));P(x-1,y-1,l)};
const farola=(x,y)=>{const p=$r;R(x-3,y-3,7,3,p);R(x-1,y-58,3,56,p);R(x-1,y-58,1,56,lt(p,.35));for(const s of [-1,1]){tl(p,2,x,y-56,x+s*6,y-61,x+s*13,y-61);R(x+s*13-4,y-61,9,2,p);R(x+s*13-3,y-59,7,2,PE)}EB(x-2,y-61,5,5,p)};
const muroMar=(a,b,Y)=>{for(let x=a+7,i=0;x<b-5;x+=20,i++)tetra(x,Y-6-hs(i%12,3)*2,7,['#b8a8a8','#a89aa4','#c4b4ac'][i%3],i);
  R(a,Y-12,b-a,12,'#d8b8a4');R(a,Y-12,b-a,2,$j);R(a,Y-10,b-a,1,'#b08c8c');for(let x=a;x<b;x+=20){R(x,Y-9,1,9,$c);if(hs(x%240)>.4)R(x+5,Y-6,7,1,PL);R(x+3,Y-3,5,1,$c)}R(a,Y-2,b-a,2,'#a88488')};
const palma=(x,y,h,s)=>{let X=x,Y=y;N(h,i=>{X=x+s*(i/h)**1.8;Y=y-i;R(X-1,Y,3,1,i%4?'#a07c70':PO);P(X-1,Y,$c)});for(const [a,b,c] of [[-22,10,0],[-26,-1,1],[-15,-13,1],[15,-13,1],[26,-1,1],[22,10,0],[-9,16,0],[10,16,0],[0,-16,1]]){const q=['#4c7c60',VE][c];let p=[X,Y];for(let i=1;i<=9;i++){const u=i/9,A=X+a*u,B=Y+b*u-9*sin(u*PI)*.7;L(p[0],p[1],A,B,q,2);if(i>1){R(A,B,1,3+(i%3),q);R(A-1,B-1,1,1,lt(q,.25))}p=[A,B]}}for(const a of [-3,1])EB(X+a-1,Y+1,5,5,'#c8a050')};
const vd=(x,y,w,h,o={})=>{R(x-1,y-1,w+2,h+2,$a);R(x,y,w,h,o.c||$f);R(x,y+h-4,w,4,mix(o.c||$f,'#d8886a',.4));if(o.co){R(x,y,2,h,o.co);R(x+w-2,y,2,h,o.co)}if(o.f)o.f();R(x+w/2,y,1,h,$c);R(x-3,y-4,w+6,2,$a);R(x-3,y-2,w+6,1,'#a87c80')};
// edificio déco: pisos de 28, balcones curvos con franjas de velocidad
const deco=(x,w,p,c)=>{const h=36+p*28;R(x,-h,w,h,c);for(let i=0;i<6;i++){R(x+i,-h,1,h,sh(c,.3-i*.05));R(x+w-1-i,-h,1,h,sh(c,.42-i*.06))}R(x-1,-h-3,w+2,3,$a);R(x-1,-h,w+2,1,sh(c,.4));N(p,j=>{const y=-36-j*28;R(x,y-1,w,2,$a);R(x,y+1,w,1,sh(c,.4))})};
const balcon=(x,y,w,c)=>{R(x,y-10,w,11,c);R(x+w-5,y-10,5,11,sh(c));for(const j of [-10,-7,-4])R(x,y+j,w,1,$a);R(x-1,y+1,w+2,2,$a);R(x,y+3,w,1,sh(c,.45))};
const ola=k=>pose('ola'+k,34,22,()=>N(13,i=>{const a=(i/12-.5)*2.4,r=4+k*4;R(17+sin(a)*r,20-cos(a)*r*(1.1-k*.08)+k*k*.5,k<2?2:1+i%2,k<2?2:1,i%3?'#e8f0f8':'#a8c0d8')}));
const F0={w:420,perfil:[[214,12,30,4]],osc:.42,
lu:[[25,-136,36,20],[9,-60,12,16],[64,-60,12,16],[9,-88,12,16],[64,-116,12,16],[64,-88,12,16],[122,-60,12,16],[150,-60,12,16],[122,-88,12,16],[174,-88,12,16],[36,-28,14,28],[8,-25,18,14],[60,-25,18,14],[36,-59,14,12],[36,-87,14,12],[36,-115,14,12],[240,-71,7,2],[266,-71,7,2],[352,-71,7,2],[378,-71,7,2]],
halo:[[243,-68,26,PE],[270,-68,26,PE],[355,-68,26,PE],[382,-68,26,PE],[43,-16,34,$f],[43,-140,22,'#ffb0a0']],
fondo(w){
  // edificio de la izquierda: crema, simétrico, con torre escalonada y el nombre
  deco(0,88,3,DE[0]);{const X=43;R(X-13,-142,26,106,'#e4a898');R(X-13,-142,3,106,PL);R(X+9,-142,4,106,'#b87c84');for(const [a,y,n] of [[9,-147,18],[5,-151,10]])R(X-a,y,n,5,'#f0c0a8');R(X-14,-142,28,2,$a);R(X-.5,-157,1,6,PO);
    R(X-19,-137,38,22,sh(TQ,.3));R(X-18,-136,36,20,TQ);R(X-18,-136,36,1,'#8ad0c8');txt('समुद्र',X,-128,PE,1,.5);
    for(const y of [-115,-87,-59]){R(X-8,y-1,16,14,$a);R(X-7,y,14,12,$f);for(let i=0;i<4;i++)R(X-7+i*4,y,1,12,$c);R(X-7,y+6,14,1,$c)}
    for(let j=0;j<3;j++)for(const x of [9,64]){const y=-60-j*28,o=(j*2+(x>9?1:0))%3;if(x===9&&j===2){R(x-1,y-1,14,18,$a);R(x,y,12,16,$o);EB(x+1,y+3,10,8,GA[4]);pg(GA[4],x+1,y+7,x+1,y,x+5,y+4);pg(GA[4],x+7,y+4,x+11,y,x+11,y+7);P(x+3,y+7,INK);P(x+8,y+7,INK)}else vd(x,y,12,16,{co:[MG,TQ,AM][o]});}
    gente(78,-65,{d:-1,sari:VE,ru:1,sk:PI4[0]});for(let j=0;j<3;j++)for(const x of [2,56])balcon(x,-38-j*28,28,DE[0]);N(6,i=>EB(4+i*4,-79+(i%2),5,6,i%2?VE:'#86b078'));N(4,i=>R(5+i*6,-80,2,2,MG));
    R(0,-34,88,34,'#b88890');for(const x of [0,28,54,82]){R(x,-34,6,34,PE);R(x+4,-34,2,34,'#c09a9a')}R(36,-28,14,28,'#f8c878');pg('#a85a50',37,-26,42,-26,42,0,37,0);pg('#a85a50',44,-26,49,-26,49,0,44,0);for(let i=-3;i<4;i++)L(43,-28,43+i*4,-34,$a);for(const x of [8,60]){R(x,-25,18,14,$f);R(x,-25,18,1,$a);R(x+9,-25,1,14,$c)}
  }
  // edificio de la derecha: verde agua, la esquina curva mira al mar, ojos de buey y sol naciente
  deco(98,94,2,DE[2]);{for(const [i,y] of [[0,-60],[1,-88]])for(const x of [122,150,174])if(!(x===174&&i===0))vd(x,y,12,16,{co:[AM,MG,CR][(i+x)%3]});for(const y of [-54,-82]){EB(104,y,11,11,$a);EB(106,y+2,7,7,$f);R(106,y+5,7,1,$a)}
    R(126,-108,38,16,DE[2]);R(126,-108,38,2,$a);for(let i=0;i<=8;i++){const a=PI+i*PI/8;L(145,-94,145+cos(a)*15,-94+sin(a)*12,i%2?$m:$a)}EB(140,-99,10,10,'#f0a860');R(126,-94,38,3,DE[2]);R(130,-112,30,4,$a);R(144,-120,2,8,PO);
    for(const x of [118,146])balcon(x,-66,20,DE[2]);for(let j=0;j<2;j++){const y=-38-j*28;R(170,y-10,24,11,DE[2]);for(const a of [-10,-7,-4])R(170,y+a,24,1,$a);R(170,y+1,25,2,$a)}gente(180,-39,{top:CA,sk:PI4[1],d:1,br:[[-6,9],[7,8]]});R(170,-48,24,11,DE[2]);for(const a of [-48,-45,-42])R(170,a,24,1,$a);R(170,-37,25,2,$a);dorm(182,-92,GA[3]);
    R(98,-34,94,34,$b);R(98,-34,6,34,'#e0ecd8');R(186,-34,6,34,'#e0ecd8')}
  R(88,-24,10,24,VE);for(let i=0;i<9;i++)EB(85+hs(i)*9,-30+i*3,7,6,i%2?VE:'#86b078');
  palma(200,0,82,8);
  // el paseo: muro, tetrápodos y gente mirando la bahía
  {const Y=-12;for(let x=206;x<250;x++){const y=-rd(perfilE(F0,x));R(x,y-11,1,12,'#d8b8a4');R(x,y-12,1,2,$j)}muroMar(244,w,Y);
    const T=Y-12;espal(286,T,{top:$j,sk:PI4[1]});espal(297,T,{sari:MG,top:MG,ru:1,jaz:1});espal(292,T,{top:AM,k:5,sk:PI4[0]});
    espal(380,T,{m:GA[0]});espal(393,T,{m:GA[3]});espal(405,T,{top:TQ});espal(414,T,{top:CA,trenza:1});
    farola(256,Y);farola(368,Y);}
  encima(()=>R(-24,-170,216,180,'#f0b89c18'));aire(92,-54,104,54,'#e8c0a8','20');
},
piso(w,h){F0.sue(w,h,F0)},
sue(w,h,e){ // cordón a rayas, tetrápodos apilados y el mar en corte con las luces que bajan temblando
  for(let y=0;y<h;y++)R(0,y,w,1,mix($l,'#1a1c48',clamp((y-20)/90,0,1)));
  N(rd(w/9),i=>{const x=hs(i,51)*w,y=34+hs(i,52)*(h-36);R(x,y,8+hs(i,53)*18,1,i%3?'#6a80a850':'#141640')});
  for(let k=0;k*30<w;k++)for(let y=30;y<100;y+=3){const m=(3.4-y*.02)*(hs(y,k)>.35?1:.4);R(k*30+17-m+2*sin(y*.4+k),y,m*2,1,LU+(y<55?'70':y<78?'48':'28'))}
  for(let j=1;j>=0;j--)for(let i=0;i*30<w;i++){const x=i*30+j*15+7,y=25+j*13,r=hs(i%8,j+4);if(j&&r<.4)continue;tetra(x,y+r*3,11,mix(['#c0acac','#a89cb0'][(i+j)%2],$l,.12+j*.3),(i+j)%3)}
  R(0,3,w,8,'#c8a498');for(let i=0;i*10<w;i++){R(i*10,3,10,5,i%2?$j:HI);R(i*10,7,10,1,i%2?'#c8b0a8':NO)}R(0,8,w,5,'#a48488');for(let x=0;x<w;x+=20)R(x,8,1,5,'#7c6478');R(0,13,w,2,HI);
  let p=perfilE(e,0);for(let x=0;x<w;x++){const q=perfilE(e,x+.5);if(rd(q)!==rd(p)){R(x-1,3,2,12,$a);R(x+1,3,1,12,'#8a7080')}p=q}
  R(0,0,w,1,$s);R(0,1,w,1,PL);R(0,2,w,1,'#a87884');
  const pez=(x,y,c,d)=>{EB(x-4,y-2,8,5,c);pg(c,x-d*3,y,x-d*7,y-3,x-d*7,y+3);P(x+d*2,y-1,INK);R(x-1,y,3,1,lt(c,.4))};
  for(let k=0;k*140<w;k++){const x=k*140;pez(x+30,64,CA,1);pez(x+42,70,'#f0a050',1);pez(x+96,80,'#70c0c0',-1);pez(x+118,58,'#e0789c',-1);pez(x+74,94,AM,1);
    const c='#e87058',X=x+62,Y=52;EB(X-6,Y-6,12,7,c);for(const s of [-1,1]){tl(c,1,X+s*5,Y-1,X+s*9,Y,X+s*10,Y+3);EB(X+s*9-2,Y-8,5,4,c);R(X+s*3-(s<0?1:0),Y-8,1,2,c);P(X+s*3-(s<0?1:0),Y-9,INK)}}
},
vivo(w,t){const n=fl(t*2)%2,Y=-12;
  // el vendedor de té con su bicicleta: tanque de latón atrás, vasitos adelante
  D(pose('bici'+n,54,36,()=>{for(const x of [13,40]){EB(x-8,18,17,17,'#3c3a58');EB(x-6,20,13,13,PL);for(const [a,b] of [[0,6],[6,0],[4,4],[4,-4]])L(x-a,26-b,x+a,26+b,$b);EB(x-1,25,3,3,CR)}tl('#d04858',2,13,26,20,15,34,15,40,26);tl('#d04858',2,20,15,25,26,34,15);tl($d,2,37,20,35,10,42,11);L(40,26,42,11,$d);R(16,12,8,2,HI);
    R(3,14,13,2,PS);EB(4,1,11,14,'#d89838');R(5,3,3,10,$e);R(5,1,9,1,$e);R(7,-0,5,1,PO);R(14,9,3,2,'#a86a30');R(37,5,11,6,'#c88048');R(37,5,11,1,PD);N(3,i=>R(38+i*3,2,2,3,CR));R(12,30,2,5,HI)}),310,Y-35);
  D(pose('cha'+n,24,24,()=>gente(8,23,{top:$n,bot:HI,sk:PI4[1],bi:1,br:[[-5,14],[7,n?9:12]]})),297,Y-23);
  D(pose('vapo'+n,8,13,()=>N(4,i=>R(3+(i+n)%2,i*3,2,2,i<2?'#ffffff50':'#ffffff90'))),315,Y-49);
  // la ola que salpica los tetrápodos y el nene que saluda a los barcos
  for(const [x,f] of [[276,0],[390,1.7]]){const m=(t*.42+f)%1.6;if(m<.5){const k=fl(m*8);D(ola(k),x-17,Y-34)}}
  D(pose('nen'+n,16,20,()=>{gente(7,19,{d:1,top:MG,bot:'#e8dcc8',nene:1,short:1,sk:PI4[0],br:[[-5,10],[n?6:4,n?1:-1]]})}),268,Y-19);
  MUM.luz('marine',F0,t,[[243,-70,PE],[270,-70,PE],[355,-70,PE],[382,-70,PE]])},
piezas:[{x:92,f:()=>S(112,[55,2],()=>{ // el autobús rojo de dos pisos, de los viejos: la cabina baja tira del coche alto
  const r='#e03040',o='#a01c38',l='#ff7070';R(0,3,80,45,r);R(74,3,6,45,o);R(0,3,80,2,l);R(0,25,80,3,PE);R(0,28,80,1,o);R(0,44,80,4,o);
  for(const y of [8,31]){R(3,y,72,y<20?13:11,$e);for(let x=14;x<72;x+=12)R(x,y,2,13,r);R(3,y,72,1,o);const s=[0,1,2,3,4,5];for(const i of s){const x=4+i*12,k=(i*3+y)%7;if(k===2||(y>20&&i===5))continue;if(k===5){const c=GA[i%4];EB(x+1,y+5,8,7,c);pg(c,x+1,y+8,x+1,y+2,x+4,y+6);pg(c,x+6,y+6,x+9,y+2,x+9,y+8);P(x+4,y+8,INK);P(x+7,y+8,INK)}else{EB(x+1,y+3,6,7,PI4[(i+y)%4]);R(x+1,y+3,6,2,$p);P(x+5,y+6,INK);R(x,y+9,8,3,[TQ,MG,CA,$n,AZ][(i+y)%5])}}R(3,y+(y<20?12:10),72,1,$a)}
  R(63,30,12,18,'#5a2840');R(63,30,12,1,PE);R(65,31,1,15,AM);
  R(83,30,28,15,r);R(83,30,28,2,l);R(80,38,4,6,INK);R(87,32,18,8,'#b8e8e8');R(95,32,2,8,r);EB(98,32,6,7,PI4[1]);R(98,32,6,2,$h);P(102,35,INK);R(83,42,28,3,o);R(107,36,4,4,$e);R(109,41,3,4,$d);
  for(const x of [14,56,97]){EB(x-7,41,14,14,INK);EB(x-4,44,8,8,'#d8dce4');EB(x-2,46,4,4,o)}
  R(0,0,81,3,CR);R(0,3,81,1,o);R(80,25,31,3,CR);R(80,28,31,2,o);R(24,22,1,1,CR)}),pl:[[0,79,55],[82,111,29]]}],
obst:[
 {b:'wk',v:30,x:238,n:2,fps:8,hb:[15,14],f:i=>S(20,[17,1],()=>{ // coco verde que pasea en patineta
   EB(4,1,12,12,'#48c050');EB(6,2,5,5,'#a0f080');R(12,5,3,6,'#208848');R(8,1,5,2,CR);L(11,1,14,-1,'#ff4a88',1);P(7,7,INK);P(11,7,INK);P(9,9,INK);R(1,13,18,2,$0);P(0,12,$0);P(19,12,$0);for(const x of [3,13]){EB(x,14,4,4,'#40c8d8');P(x+(i?1:2),15+i,CR)}})},
 {b:'st',x:352,f:()=>S(17,[15,1],()=>{ // choclos asados al carbón, la merienda del paseo
   for(const [x,s] of [[2,-1],[7,0],[11,1]]){EB(x,0+abs(s),4,10,AM);for(let j=0;j<4;j++)P(x+1+j%2,2+j*2,'#e08a20');L(x+1,9,x-s*0+s*2,5,'#50b050')}R(1,7,15,2,'#ffb060');pg('#e8503c',1,8,16,8,13,14,4,14);R(4,10,9,2,AM);R(3,13,2,2,INK);R(12,13,2,2,INK)})},
 {b:'fl',v:46,x:392,y:[8,9],n:2,fps:7,hb:[16,9],f:i=>S(24,[14,3],()=>{ // gaviota reidora de cabeza oscura
   EB(6,5,14,7,$w);R(18,7,5,2,$w);R(21,6,3,2,INK);EB(1,3,8,7,$t);P(3,5,$w);P(4,5,INK);R(-0,7,2,2,'#ff5040');pg(i?'#d8e4f4':'#b0c4e0',9,6,17,7,i?19:20,i?13:-2,14,i?11:-1);R(i?17:18,i?12:-2,3,2,INK);R(11,11,3,1,'#ff5040')})}
]};
MUM.esc.marine=F0;

/* ---------- cola: el muro del paseo, con gente y michis que miran la bahía ---------- */
const C0={w:240,osc:.4,lu:[[41,-59,7,2],[67,-59,7,2],[161,-59,7,2],[187,-59,7,2]],halo:[[45,-56,26,PE],[71,-56,26,PE],[165,-56,26,PE],[191,-56,26,PE]],
fondo(w){muroMar(0,w,0);const T=-12;
  espal(14,T,{top:MG,trenza:1});espal(24,T,{top:$j,sk:PI4[2]});espal(42,T,{m:GA[0]});espal(76,T,{sari:'#e8a040',top:'#c85a3c',ru:1,jaz:1});espal(87,T,{top:AZ,k:5});espal(97,T,{top:VE,sk:PI4[1]});
  espal(118,T,{m:GA[2]});espal(131,T,{m:GA[1]});espal(150,T,{top:TQ,trenza:1});espal(192,T,{top:CA,k:4});espal(203,T,{sari:'#7a6ac8',top:'#7a6ac8',ru:1});espal(222,T,{m:GA[4]});
  R(107,-15,6,4,$d);R(107,-16,6,1,CR);R(160,-15,3,3,CR);farola(58,0);farola(178,0)},
piso(w,h){F0.sue(w,h,C0)},
vivo(w,t){const n=fl(t*1.7)%2;D(pose('cn'+n,20,20,()=>{tl(sh(GA[1],.1),2,4,2,n?9:3,8,n?6:8,13)}),130,-14);
  for(const [x,f] of [[30,.4],[142,1.3]]){const m=(t*.42+f)%1.6;if(m<.5){const k=fl(m*8);D(ola(k),x-17,-34)}}
  MUM.luz('cola',C0,t,[[45,-58,PE],[71,-58,PE],[165,-58,PE],[191,-58,PE]])}};
MUM.esc.cola=C0;
}
/* Mumbai, parte B: el mercado de flores bajo el puente, el lavadero Dhobi Ghat y el cine de una sala con su rodaje */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),po=(k,w,h,f)=>memo(k,()=>draw(w,h,f)),N=(n,f)=>{for(let i=0;i<n;i++)f(i)},E=EB;
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+3.7)*43758.5453;return q-fl(q)};
const pr=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(pr(l),c),tl=(c,k,...l)=>TL(pr(l),c,k);
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),so=(c,k=.25)=>mix(c,'#5a3468',k),ai=(c,k=.12)=>mix(c,'#f8dcb0',k);
const ZZ='#fff8e8',PI1='#d8a868',PI2='#c08c5c',PI3='#94644c',PI4='#6c4848',NA='#ff9a2a',AM='#ffc83a',MG='#d0407a',TQ='#38a0a0',VE='#5a9a58',VO='#3c7450',MA='#9c6444',MB='#c89060',MC='#5c3a48',HI='#5c5878',HJ='#7c7894',HK='#403c5c',RJ='#d8483c',AZ='#3c78b8',LU='#ffe2a0',NO='#30204c',RO='#f07c94',JA='#fff6e0';
const SK=['#b87a50','#9a6040','#d09868','#7c4c38'];
// el decorado y su gente toman la luz del momento (MUM.luz, en a.js)
const viste=(id,e,LB=[])=>{const v=e.vivo;e.vivo=(w,t)=>{v(w,t);if(MUM.luz)MUM.luz(id,e,t,LB)};MUM.esc[id]=e};
const velo=(x,y,w,h,c='#f8dcb0')=>{N(4,i=>R(x+i*3,y+i*4,w-i*6,h-i*4,c+'16'))};
/* ---------- vecinos ---------- */
const GC=['#e8985c','#8c88a0','#f4e8d8','#5e5670','#d4ac88'],ga=k=>ai(GC[k%5],.08);
const cara=(x,y,k,o={})=>{const c=ga(k),l=lt(c,.4),e=o.d||0;for(const s of [-1,1]){pg(c,x+s*6+.5,y+5,x+s*6+.5,y-3,x+.5+s,y+1);P(x+s*4,y+1,'#f0a0a8')}E(x-6,y,13,11,c);E(x-3+e,y+6,7,4,l);if(k%5<2)for(const a of [-2,0,2])R(x+a,y,1,2,so(c,.35));if(o.z){R(x-4+e,y+5,3,1,INK);R(x+2+e,y+5,3,1,INK)}else for(const a of [-3,3])R(x+a+e,y+4,1,2,INK);P(x+e,y+6,'#e87a8a')};
const mi=(x,y,k=0,o={})=>{const c=ga(k),t=o.t||RJ,b=o.b||so(t,.35);tl(c,2,x-3,y-4,x-7,y-4,x-8,y-9);for(const a of [-3,1]){R(x+a,y-5,3,5,b);R(x+a,y-1,3,1,c)}E(x-5,y-13,11,10,t);if(o.de)R(x-3,y-10,7,7,o.de);cara(x,y-21,k,o);(o.br||[[-6,-6],[6,-6]]).forEach((m,i)=>{L(x+(i?4:-5),y-10,x+m[0],y+m[1],so(t,.14),2);R(x+m[0],y+m[1],2,2,c)})};
const sent=(x,y,k=0,o={})=>{const c=ga(k);tl(c,2,x+4,y-1,x+8,y-2,x+8,y-7);E(x-5,y-11,11,12,c);E(x-3,y-8,6,8,lt(c,.35));cara(x,y-20,k,o)};
const dorm=(x,y,k=0,d=1)=>{const c=ga(k),F=(a,b,w,h,q)=>E(d>0?x+a:x-a-w,y+b,w,h,q);F(-9,-8,18,8,c);F(-5,-8,10,3,lt(c,.22));F(-4,-3,13,3,so(c));F(4,-9,8,8,c);for(const a of [5,9])pg(c,x+d*a-1,y-6,x+d*a+(a>5?1:0),y-12,x+d*a+3,y-6);R(d>0?x+6:x-8,y-5,2,1,INK);R(d>0?x+9:x-11,y-5,2,1,INK);N(3,i=>F(-7+i*4,-8,2,4,so(c,.22)))};
// persona de 21 px. sa: color del sari (con vuelo al hombro sv); jz: jazmín en el rodete; gor: gorrito blanco; se: sentada en el suelo
const ge=(x,y,o={})=>{const d=o.d||1,s=SK[(o.s||0)%4],h=o.h||'#2c2034',t=o.t||'#f4ecdc',F=(a,b,w,q,c)=>R(d>0?x+a:x-a-w+1,y+b,w,q,c),X=a=>d>0?x+a:x-a+1;
if(o.se){y+=7;const c=o.sa||o.b||'#5a5a8a';E(x-7,y-13,16,7,c);E(d>0?x-1:x-7,y-12,10,5,lt(c,.16));}
else if(o.sa){const c=o.sa;pg(c,x-3,y-11,x+4,y-11,x+5,y-1,x-4,y-1);for(const a of [-1,1,3])L(X(a),y-9,X(a+(a>0?1:0)),y-2,so(c,.2));R(x-4,y-2,9,1,o.sv||AM);F(0,-1,3,1,s)}
else{F(-3,-8,3,7,o.b||'#5a5a7a');F(1,-8,3,7,so(o.b||'#5a5a7a',.12));F(-3,-1,3,1,HK);F(1,-1,4,1,HK)}
F(-3,-15,7,7,t);F(-3,-15,1,7,so(t,.25));if(o.sa){pg(o.sa,X(-3),y-15,X(1),y-15,X(4),y-8,X(-3),y-8);L(X(0),y-15,X(4),y-9,o.sv||AM);F(-5,-15,2,9,o.sa);F(-5,-7,2,1,o.sv||AM)}if(o.de)F(-1,-12,5,9,o.de);
E(x-3,y-21,7,7,s);F(-3,-21,7,2,h);F(-3,-20,2,4,h);F(1,-18,1,1,INK);F(3,-18,1,1,INK);if(o.r)F(1,-16,2,1,'#fff0e0');if(o.bi)F(1,-16,3,1,h);if(o.ro||o.sa){E(X(-5)-(d>0?0:4),y-20,5,5,h);if(o.jz!==0)F(-5,-20,2,3,JA)}if(o.tr)F(-4,-18,2,8,h);if(o.gor){F(-3,-23,7,3,ZZ);F(-3,-21,7,1,'#d8ccd0')}
(o.br||[[-4,-8],[4,-8]]).forEach((m,i)=>{L(x+(i?3:-3),y-14,x+m[0],y+m[1],i&&o.sa?s:so(t,i?.06:.2),2);R(x+m[0],y+m[1],2,2,s)})};
/* ---------- flores ---------- */
// caléndula de cerca: pompón con luz arriba a la izquierda
const pom=(x,y,c,k=0)=>{E(x-2,y-2,5,4,so(c,.3+k));E(x-2,y-2,4,3,mix(c,'#8a3a40',k));P(x-1,y-2,lt(c,.5-k))};
// montaña de flores: x centro, y base
const monte=(x,y,w,h,cs,sd=1)=>{E(x-w/2,y-h,w,h*2,so(cs[0],.45));for(let j=0;j*3<h;j++){const v=j*3/h,m=w/2*sqrt(1-(1-v)**2);for(let a=-m,i=0;a<=m;a+=4,i++){const c=cs[fl(hs(i,j+sd)*cs.length)];pom(x+a+hs(i,j+sd+3)*2,y-h+j*3+1+hs(i,j)*1.5,c,clamp(a/w*.7+v*.16,0,.45))}}};
// guirnalda que cuelga
const tira=(x,y,l,c,c2)=>{for(let j=0;j<l;j+=3){const q=c2&&j%12>8?c2:c;R(x-1,y+j,3,3,so(q,.2));R(x-1,y+j,2,2,q);P(x-1,y+j,lt(q,.45))}};
const onda=(x0,x1,y,h,c,c2)=>{const n=rd((x1-x0)/3);for(let i=0;i<=n;i++){const u=i/n,q=i%4===3&&c2?c2:c,X=x0+(x1-x0)*u,Y=y+h*4*u*(1-u);R(X-1,Y,3,3,so(q,.2));R(X-1,Y,2,2,q)}};
const canasto=(x,y,w,h,cs,o={})=>{const c=o.c||MB;pg(c,x-w/2,y-h,x+w/2,y-h,x+w/2-2,y,x-w/2+2,y);for(let j=2;j<h;j+=3)for(let i=(j%2)*2;i<w-3;i+=4)R(x-w/2+1+i,y-h+j,2,1,so(c,.3));R(x-w/2-1,y-h,w+2,2,lt(c,.25));if(cs)for(let j=0;j<2;j++)for(let i=0;i<w/4;i++)pom(x-w/2+2+i*4+(j?2:0),y-h-1-j*3+(j?0:0),cs[(i+j)%cs.length],i*4>w*.7?.15:0)};
const hoja=(x,y,l,d=1,c=VE)=>{for(let i=0;i<l;i++){const u=i/l,m=4.5*sin(PI*min(1,u*1.05))**.7,Y=y-20*sin(u*PI*.62)+u*6;R(x+i*d,Y-m,1,m*2,i%5===4?so(c,.25):c);P(x+i*d,Y,lt(c,.4))}};
const foco=(x,y,l,LB)=>{R(x,y,1,l,HK);R(x-1,y+l,3,2,HK);E(x-2,y+l+2,5,5,LU);P(x-1,y+l+3,ZZ);if(LB)LB.push([x,y+l+4,'#ffe2a0'])};
const pilar=(x,w,y0,y1=0)=>{R(x,y0,w,y1-y0,PI2);for(let y=y0,j=0;y<y1;y+=8,j++)for(let i=-(j%2)*6;i<w;i+=12){const a=max(0,i),n=min(w,i+11)-a,q=hs(i+x,j);R(x+a,y,n,min(7,y1-y),ai(q>.7?PI1:q<.3?'#b47e58':'#c89464',.1));R(x+a,y,n,1,ai('#e8c088',.1))}R(x+w-4,y0,4,y1-y0,'#5a346830');R(x-2,y0,w+4,5,ai('#e0b478'));R(x-2,y0+5,w+4,2,PI3);R(x-2,y1-6,w+4,6,ai(PI1));R(x-2,y1-6,w+4,1,ai('#f0d09c'))};

/* ============ 1. FLORES: el mercado de Dadar bajo el puente, con el tránsito por encima ============ */
const LF=[];
const eF={w:400,perfil:[],osc:.42,
lu:[[181,-72,39,26],[66,-141,92,13],[66,-122,82,11],[24,-80,166,66],[214,-80,166,66]],
halo:[[70,-60,46,'#ffc070'],[158,-60,46,'#ffc070'],[252,-60,46,'#ffc070'],[338,-60,46,'#ffc070']],
fondo(w){LF.length=0;
// al fondo, la calle soleada que se ve del otro lado del puente
R(0,-90,w,90,'#f0cc98');N(9,i=>{const x=16+i*42,h=40+hs(i,2)*22,c=mix(['#d8a88c','#c8b090','#d0a0a0','#b8b0a0'][i%4],'#f4d4a4',.45);R(x,-90,40,76,c);R(x+37,-90,3,76,so(c,.12));for(let y=-84;y<-46;y+=13)N(3,j=>{R(x+4+j*11,y,7,8,mix(so(c,.25),'#ffe8b8',hs(i*3+j,y)>.6?.6:0));R(x+3+j*11,y+9,9,1,lt(c,.3))})});
N(8,i=>{const x=22+i*46,c=['#d89080','#90b8a8','#e0b070'][i%3];pg(ai(c,.35),x,-42,x+34,-42,x+38,-33,x-4,-33);N(5,j=>R(x-4+j*8.4,-33,4,2,ai(ZZ,.3)));R(x,-33,1,20,'#b08878');R(x+33,-33,1,20,'#b08878');R(x,-22,34,9,ai('#c89878',.3));N(8,j=>E(x+1+j*4,-26+j%2,5,5,mix([NA,AM,MG][(i+j)%3],'#f0cc98',.4)))});
N(12,i=>{const x=26+i*31+hs(i,9)*12;R(x-2,-28,5,14,mix([TQ,MG,AZ,VE,RJ][i%5],'#e8c094',.5));E(x-2,-33,5,5,'#a87860')});
for(const x of [44,110,236,300])pg('#fff0c030',x,-88,x+22,-88,x-6,-8,x-40,-8); // sol que entra de costado
R(0,-16,w,16,'#c89a78');N(60,i=>R(hs(i,11)*w,-15+hs(i,12)*14,5+hs(i,13)*9,1,i%2?'#dcb48c':'#a87c6c'));R(0,-16,w,1,'#e8c498');
// arriba: el puente de hierro remachado y su tránsito
{const y=-100;
// autobús rojo de dos pisos
const bx=62,c=ai('#d83c38',.06);E(bx+14,y-12,13,13,HK);E(bx+76,y-12,13,13,HK);R(bx,y-45,104,39,c);R(bx+2,y-47,100,3,lt(c,.2));R(bx,y-26,104,3,ai('#ffd060'));R(bx,y-9,104,3,so(c,.35));
N(8,i=>{R(bx+4+i*11.4,y-41,10,12,so(c,.4));R(bx+5+i*11.4,y-40,8,10,'#f4dca0');R(bx+5+i*11.4,y-40,8,2,'#fff4cc')});N(7,i=>{R(bx+4+i*11.4,y-22,10,11,so(c,.4));R(bx+5+i*11.4,y-21,8,9,'#f4dca0')});R(bx+86,y-23,16,16,'#a8d0d0');R(bx+86,y-23,16,3,'#d8ecdc');R(bx+94,y-23,1,16,c);
[[1,0,0],[2,1,1],[4,2,0],[6,3,1]].forEach(([i,s,q])=>{const x=bx+9+i*11.4;if(q)cara(x,y-39,s,{});else{E(x-3,y-37,6,6,SK[s]);R(x-3,y-38,6,2,'#2c2034');R(x-3,y-32,7,2,[TQ,AM,MG][i%3])}});[[0,1],[3,2],[5,0]].forEach(([i,s])=>{const x=bx+9+i*11.4;E(x-3,y-19,6,6,SK[s]);R(x-3,y-20,6,2,'#2c2034')});
R(bx+30,y-29,40,8,HK);txt('DADAR',bx+50,y-27.5,'#ffd870',1,.5);for(const a of [16,78]){E(bx+a-1,y-10,12,12,'#2c2440');E(bx+a+2,y-7,6,6,'#b8a8a8')}R(bx+102,y-12,3,3,LU);
// taxi negro y amarillo
{const x=196;pg('#ffc838',x+9,y-11,x+14,y-19,x+31,y-19,x+37,y-11);pg('#a8d0d0',x+12,y-12,x+16,y-17,x+22,y-17,x+22,y-12);pg('#a8d0d0',x+24,y-12,x+24,y-17,x+30,y-17,x+34,y-12);pg('#3c3450',x,y-10,x+4,y-12,x+42,y-12,x+47,y-8,x+47,y-3,x,y-3);R(x,y-8,47,1,'#6a6080');R(x+18,y-21,9,2,ZZ);for(const a of [6,33]){E(x+a,y-7,9,9,'#241c34');E(x+a+2,y-5,5,5,'#c8b8b0')}R(x+45,y-8,2,2,LU);E(x+26,y-17,5,5,SK[1])}
// gente que cruza a pie
ge(28,y+1,{t:'#7ab0c0',b:'#5a5070',s:1});ge(262,y+1,{sa:'#5a9a78',sv:AM,s:2,br:[[-4,-8],[4,-16]]});canasto(263,y-20,16,6,[NA,AM]);ge(286,y+1,{t:ZZ,b:'#4a5a8a',s:0,d:-1});ge(296,y+1,{t:ZZ,b:'#a84a5a',s:0,d:-1,tr:1});mi(372,y+1,1,{t:AZ});
R(0,y-10,w,2,ai(HJ,.2));R(0,y-5,w,1,ai(HJ,.2));N(41,i=>R(i*10,y-10,i%4?1:3,11,ai(i%4?HJ:HI,.2)));
R(0,y,w,5,ai('#d8c0a0'));R(0,y,w,1,ZZ);R(0,y+5,w,13,ai(HI,.16));R(0,y+5,w,2,ai(HJ,.2));R(0,y+16,w,3,ai(HK,.12));N(20,i=>{const x=i*20;L(x,y+15,x+10,y+7,ai('#8a849c',.15),1);L(x+10,y+7,x+20,y+15,ai('#8a849c',.15),1);R(x,y+7,2,9,ai(HK,.15));P(x+4,y+17,'#a8a0b0');P(x+14,y+17,'#a8a0b0');P(x+8,y+6,'#b0a8b8')})}
pilar(0,20,-81);pilar(191,20,-81);pilar(380,20,-81);
for(const [x,s] of [[20,1],[191,-1],[211,1],[380,-1]])pg(ai(HK,.15),x,-81,x+s*14,-81,x,-66);
// cortinas de guirnaldas
R(22,-80,96,2,MC);N(16,i=>tira(26+i*6,-78,[30,24,34,21,27][i%5],[NA,AM,NA,JA][i%4],i%4===3?MG:i%3?0:VE));
R(214,-80,64,2,MC);N(10,i=>tira(218+i*6.2,-78,[21,30,25,18][i%4],[JA,RO,JA,MG][i%4],i%2?JA:VE));
R(330,-80,48,2,MC);N(7,i=>tira(334+i*7,-78,[26,19,32][i%3],[AM,MG,NA][i%3],0));
onda(118,190,-79,9,NA,AM);onda(278,330,-79,8,AM,MG);
// el cartel
R(180,-73,41,28,PI4);R(181,-72,39,26,ai(MG,.05));R(181,-72,39,1,'#f08ab0');R(181,-47,39,1,so(MG,.4));txt('फुले',188.5,-61,'#ffe890');onda(180,221,-45,7,NA,AM);
foco(70,-81,14,LF);foco(184,-81,12,LF);foco(290,-81,16,LF);foco(326,-81,12,LF);
// las montañas de caléndulas sobre arpillera
pg('#a87c5c',16,-6,116,-8,122,1,14,1);R(16,-1,106,1,'#d0a478');
monte(48,-3,62,44,[NA,'#ff8a20',NA,'#ffae40'],2);monte(94,-2,50,30,[AM,'#ffd860','#ffbe30'],7);
// michi enterrado: cabeza, dos patas y un pompón en la cabeza
cara(50,-51,2,{z:1});for(const a of [-10,8]){E(50+a,-38,5,5,ga(2))}pom(50,-52,NA);N(14,i=>pom(34+i*2.4,-37+(i%3)*2,[NA,'#ffae40'][i%2]));
// puesto de rosas y jazmín, en gradas
for(const [y,h] of [[-34,34],[-23,23]]){R(214,y,50,h,ai(y<-30?'#8a5a4c':'#a06c50'));R(214,y,50,2,ai('#d8a878'))}
[[222,-34,MG],[238,-34,JA],[254,-34,RO]].forEach(([x,y,c])=>canasto(x,y,14,7,[c,lt(c,.25)],{c:'#b08060'}));[[223,-23,RJ],[240,-23,'#b060b8'],[256,-23,JA]].forEach(([x,y,c])=>canasto(x,y,15,6,[c,lt(c,.2)],{c:'#b88860'}));
// hojas de plátano y varas de nardo en baldes
hoja(364,-20,22,-1);hoja(362,-22,18,1,VO);hoja(366,-14,16,1);for(const [x,c] of [[356,TQ],[370,'#6a88b8']]){N(7,i=>{const a=x-6+i*2;L(x,-10,a,-30-hs(i,x)*8,VO);N(4,j=>R(a+(j%2),-30-hs(i,x)*8+j*2,2,2,i%3?JA:'#f8c8d0'))});pg(ai(c),x-6,-12,x+6,-12,x+4,0,x-4,0);R(x-7,-13,14,2,lt(c,.4))}
// la vaca del barrio prueba una guirnalda
velo(322,-46,56,46);
{const x=304,c='#fff4e4',s=so(c,.24);for(const [a,q] of [[-11,s],[8,s],[-15,c],[4,c]]){R(x+a,-10,3,10,q);R(x+a,-1,3,1,PI4)}E(x-17,-21,27,14,c);R(x-13,-21,18,3,lt(c,.4));E(x-14,-23,9,6,c);tl(s,1,x+9,-17,x+12,-10,x+11,-6);R(x+10,-7,3,3,PI4);E(x-3,-17,11,9,'#b4785c');E(x-26,-23,11,9,c);E(x-29,-18,8,6,'#e0b0a0');P(x-28,-16,PI4);R(x-23,-20,1,2,INK);tl('#a89880',2,x-22,-23,x-24,-27,x-21,-29);tl('#a89880',2,x-18,-23,x-17,-27,x-19,-29);pg(s,x-17,-21,x-12,-19,x-17,-17);N(6,i=>pom(x-16+i*1.6,-15+i*1.5,i%2?NA:AM));}
velo(122,-56,72,56);
N(90,i=>{const x=22+hs(i,61)*356;R(x,-12+hs(i,62)*12,2,1,[NA,AM,MG,JA][i%4])})},
piso(w,h){['#fff4dc','#ecd0a4','#c09878'].forEach((c,i)=>R(0,i,w,1,c));R(0,3,w,9,'#a88474');for(let i=0;i<w;i+=16){R(i,3,15,8,(i/16)%3?'#bc9880':'#b08c7c');R(i,3,15,1,'#d4b494')}N(110,i=>R(hs(i,1)*w,3+hs(i,2)*7,2,1,[NA,AM,MG,JA,NA][i%5]));R(0,12,w,2,PI4);
// debajo: el desagüe abovedado de ladrillo, con el agua de la lluvia llena de pétalos
R(0,14,w,h,'#7c4a48');for(let y=14,j=0;y<h;y+=4,j++)for(let x=-(j%2)*5;x<w;x+=10)R(max(0,x),y,x<0?4:9,3,['#a0604c','#94584c','#ac6c54','#8a504a'][fl(hs(x,j)*4)]);
const T=36;R(0,18,w,T-16,'#3c2c50');for(let i=0;i<w;i++){const u=(i%100)/100,a=18+rd(15*(1-sqrt(max(0,1-(2*u-1)**2))));R(i,18,1,a-18,'#8a504a');R(i,a,1,2,i%5?'#c88864':'#6c4048');R(i,a+2,1,2,'#5a3848')}
for(const x of [0,100,200,300,399]){R(x-5,30,10,24,'#94584c');for(let y=30;y<54;y+=4)R(x-5+(y%8?0:3),y,6,3,'#b87458');R(x-6,28,12,3,'#d0986c')}
for(const x of [50,150,250,350]){R(x-9,12,18,3,HK);N(5,i=>R(x-8+i*4,12,2,3,'#ffe8b0'));pg('#ffe8b024',x-9,15,x+9,15,x+22,T,x-20,T);} // rejillas con luz
R(0,T,w,20,'#2f8088');R(0,T,w,1,'#a8e0d0');R(0,T+1,w,2,'#54a8a4');R(0,T+14,w,6,'#28687c');N(60,i=>R(hs(i,21)*w,T+4+hs(i,22)*14,4+hs(i,23)*8,1,i%2?'#4a9c9c':'#246074'));N(70,i=>R(hs(i,31)*w,T-1+hs(i,32)*3,3,2,[NA,AM,MG,JA][i%4]));
// una rana y dos ratones navegan en hojas
{const x=146,y=T;pg(VE,x-14,y-3,x+14,y-3,x+8,y+3,x-9,y+3);L(x-12,y,x+12,y-1,'#a8d080');for(const [a,c] of [[-5,'#c8b0a8'],[5,'#a89cac']]){E(x+a-3,y-9,7,7,c);E(x+a-4,y-13,8,6,c);E(x+a-5,y-15,4,4,lt(c,.2));E(x+a+1,y-15,4,4,lt(c,.2));P(x+a,y-11,INK);P(x+a+3,y-11,INK)}L(x+9,y-6,x+16,y+5,MB,1);E(x-3,y-21,7,3,MG)}
{const x=276,y=T;E(x-11,y-3,22,5,VO);E(x-6,y-11,13,9,'#7cc060');E(x-6,y-15,5,5,'#7cc060');E(x+2,y-15,5,5,'#7cc060');P(x-4,y-13,INK);P(x+4,y-13,INK);R(x-3,y-7,7,1,'#3c7440');L(x+8,y-22,x+8,y-4,MC);E(x-2,y-26,21,8,MG);R(x-2,y-22,21,4,'#3c2c50');N(4,i=>R(x+i*5,y-22,3,1,'#f080a8'))}
R(0,T+20,w,3,'#c88864');R(0,T+23,w,2,'#5a3848');
// más hondo: la casa del ratón florista
R(0,T+26,w,h,'#5c3c48');N(w/3,i=>R(hs(i,41)*w,T+29+hs(i,42)*(h-T-30),3+hs(i,43)*6,1+i%2,i%3?'#6c4a50':'#4c3040'));
for(const x of [82,212,340]){E(x-24,T+30,48,30,'#38264a');E(x-15,T+33,30,22,'#5a3c50');R(x-20,T+51,40,2,'#c08c68');R(x,T+30,1,5,HK);E(x-2,T+34,5,5,LU);for(const a of [-12,10])canasto(x+a,T+51,10,5,[a<0?NA:RO,AM],{});E(x-4,T+43,8,8,'#c0a8b0');E(x-4,T+38,8,7,'#c0a8b0');E(x-6,T+36,4,4,'#d8bcc4');E(x+2,T+36,4,4,'#d8bcc4');P(x-2,T+41,INK);P(x+1,T+41,INK)}
N(7,i=>{const x=30+i*58;E(x,T+9+i%3*3,9,4,i%2?'#ffb060':'#f4e4c8');pg(i%2?'#ffb060':'#f4e4c8',x+8,T+11+i%3*3,x+12,T+8+i%3*3,x+12,T+14+i%3*3);P(x+2,T+10+i%3*3,INK)})
},
vivo(w,t){const q=fl(t*2.4)%2,n=fl(t*3)%4;
// dos mujeres y un michi enhebran guirnaldas
D(po('en'+q,60,40,()=>{R(2,31,56,8,ai('#a87050'));R(2,31,56,2,ai('#e0b080'));ge(14,31,{se:1,sa:MG,sv:AM,t:'#f0c050',s:0,r:1,br:[[-3,-6],[9,-6-q*3]]});ge(44,31,{se:1,d:-1,sa:TQ,sv:NA,t:'#e87858',s:1,r:1,h:'#a89cac',br:[[-10,-4-q*2],[2,-7]]});N(9,i=>pom(20+i*2.4,25+(i%4===0?0:1)+(i>5&&q?-1:0),i%2?NA:AM));tira(29,33,6,NA,JA)}),212,-38);
// lluvia fina de pétalos que tira la nena desde la baranda, y dos loros verdes de paso
D(po('ne'+q,20,30,()=>{R(6,13,9,9,ai(AZ));E(7,5,7,7,SK[0]);R(7,4,7,3,'#2c2034');R(3,6,2,3,'#c84a6a');R(16,6,2,3,'#c84a6a');R(5,8,2,3,'#2c2034');R(14,8,2,3,'#2c2034');P(9,9,INK);P(12,9,INK);L(6,15,1,12-q*4,ZZ,2);L(14,15,18,8+q*4,ZZ,2)}),318,-122);
N(16,i=>{const u=(t*.11+i*.0625)%1,x=230+hs(i,70)*140+sin(t*1.4+i*2)*5;R(x,-94+u*92,sin(t*4+i)>0?2:1,1,[NA,AM,MG,JA][i%4])});
N(8,i=>{const u=(t*.1+i*.125)%1;R(24+hs(i,71)*160+sin(t*1.2+i)*5,-78+u*76,2,1,i%2?AM:NA)});
{const a=(t*30)%520-60;N(2,i=>{const x=a-i*18,k=(fl(t*7)+i)%2;if(x>-10&&x<390)D(po('lo'+k,18,14,()=>{tl('#4aa05c',2,1,8,6,7);E(4,4,9,5,'#58b868');E(10,3,6,6,'#58b868');P(13,5,INK);R(15,6,2,2,'#e8505a');pg('#3c8850',6,6,11,6,7,k?0:13)}),x,-140+i*5+sin(t+i)*3)})}
},
piezas:[{x:128,f:()=>S(56,54,()=>{ // cajones de reparto, con pétalos asomando
const caj=(x,y,w,h,c)=>{R(x,y,w,h,c);for(let j=3;j<h;j+=6)R(x,y+j+3,w,1,so(c,.45));R(x,y,3,h,lt(c,.25));R(x+w-4,y,4,h,so(c,.3));for(const a of [4,w-6])N(fl(h/6),j=>P(x+a,y+4+j*6,NO))};
caj(1,28,54,26,'#2f98a0');R(17,34,22,13,ZZ);E(24,36,8,8,NA);E(26,38,4,4,AM);R(0,24,56,4,'#58c8c0');R(0,24,56,2,CREAM);
caj(12,4,36,20,'#e0487c');E(25,8,10,10,ZZ);E(28,11,4,4,AM);R(10,0,40,4,'#ff88ac');R(10,0,40,2,CREAM)}),pl:[[0,56,30],[10,50,54]]},
{x:321,f:()=>S(56,34,()=>{ // carrito thela
R(0,0,56,5,'#e8a848');R(0,0,56,2,CREAM);R(1,5,54,10,'#3c78c8');R(1,5,54,1,'#80b4f0');N(5,i=>{E(5+i*11,7,6,6,AM);P(8+i*11,10,RJ)});R(1,14,54,2,'#28508c');for(const x of [5,33]){E(x,15,19,19,'#4a3448');E(x+2,17,15,15,'#e8c890');E(x+4,19,11,11,'#4a3448');for(const [a,b,c,d] of [[0,8,18,8],[9,0,9,18]])L(x+a,15+b,x+c,15+d+(b?0:1),'#e8c890',1);E(x+7,22,5,5,RJ)}}),pl:[[0,56,34]]}],
obst:[{b:'st',x:205,f:()=>S(15,17,()=>{pg('#28a8b8',1,7,14,7,12,17,3,17);R(0,6,15,2,'#90ecec');R(3,9,2,7,'#90ecec');R(10,9,2,7,'#1c7088');N(5,i=>{const x=i*3,y=i%2?0:2;E(x-1,y,6,6,i%2?'#f0306c':'#ff6c98');P(x+1,y+1,'#ffd0e0')});P(4,6,'#48b050');P(10,6,'#48b050')})},
{b:'rl',v:32,n:8,x:292,f:i=>memo('ovi',()=>giro(7,(u,v,r)=>r>41?'#8c2468':abs(u-v)<2?'#fff0f8':abs(u+v)<1?'#ffc0dc':(u*2+v+40)%4<1?'#a82c78':'#e848a0'))[i]},
{b:'hg',x:108,y:[7,7],f:()=>S(18,75,()=>{L(8,0,3,51,ZZ);L(8,0,14,51,ZZ);g.translate(0,9);for(let i=0;i<14;i++){const a=i/14*2*PI,x=8+rd(6*sin(a)),y=50-rd(9*cos(a));E(x-2,y-2,5,5,i%3?'#ffffff':'#e83078')}E(6,57,5,5,'#ff3c80');R(7,61,3,5,'#40b060')})}]};
viste('flores',eF,LF);

/* ============ 2. DHOBI: el lavadero al aire libre: tanque de agua, piletas en fila y un cielo de ropa por colores ============ */
const CE0='#b8a8a0',CE1='#d4c4b4',CE2='#94848c',CE3='#6c6078',AG='#78c8d0',AG1='#a8e4e0',AG2='#4c9cb4';
// prenda tendida: x izquierda, y = soga, b = cuánto la mueve el viento
const pren=(x,y,k,c,b=0)=>{const s=so(c,.18),l=lt(c,.3);
if(k===0){for(let j=0;j<19;j++){const o=rd(b*(j/19)**2);R(x+o,y+j,15,1,j>15?s:c);P(x+o+4+(j%7<3?1:0),y+j,s);P(x+o+10,y+j,s);R(x+o,y+j,1,1,l)}R(x+b,y+17,15,1,l)}
else if(k===1){pg(c,x+2,y,x+10,y,x+13+b,y+5,x+10+b,y+7,x+10+b,y+13,x+2+b,y+13,x+2+b,y+7,x-1+b,y+5);R(x+5,y,3,1,s);R(x+6+rd(b/2),y+2,1,10,l);R(x+9+b,y+6,1,7,s)}
else if(k===2){R(x,y,9,3,c);pg(c,x,y+2,x+4.5,y+2,x+4+b,y+15,x+b,y+15);pg(s,x+5,y+2,x+9,y+2,x+9+b,y+15,x+5+b,y+15);R(x,y,9,1,l)}
else if(k===3){for(let j=0;j<29;j++){const o=rd(b*(j/26)**2);R(x+o,y+j,11,1,j>24?AM:c);P(x+o+3,y+j,s);P(x+o+7,y+j,s);R(x+o+10,y+j,1,1,AM);if(j%5===2&&j<24){P(x+o+5,y+j,l);P(x+o+1,y+j+2>y+24?y+j:y+j+2,l)}}}
else{pg(c,x+2,y,x+11,y,x+14+b,y+10,x+11+b,y+11,x+11+b,y+20,x+2+b,y+20,x+2+b,y+11,x-1+b,y+10);R(x+6+rd(b/2),y+1,1,18,s);R(x+8+b,y+12,3,1,s);R(x+4,y,5,1,s)}};
const PW=[16,14,11,13,15];
const soga=(x0,x1,y,k,cs,o={})=>{const h=o.h??3,yy=u=>y+h*4*u*(1-u);for(let x=x0;x<=x1;x++)P(x,yy((x-x0)/(x1-x0)),o.c||'#8a7484');for(let x=x0+3,i=0;x<x1-PW[k]+2;x+=PW[k]+(o.g||0),i++)pren(x,rd(yy((x+6-x0)/(x1-x0))),k,(o.f||(c=>c))(cs[i%cs.length]),o.b?o.b(i):i%3-1)};
const cana=(x,y0,y1=0)=>{R(x,y0,3,y1-y0,ai('#b8884c'));R(x,y0,1,y1-y0,ai('#e0b878'));for(let y=y0+5;y<y1;y+=11)R(x-1+1,y,3,1,ai('#7c5840'))};
// pileta de cemento vista de costado y un poco desde arriba, con su piedra de golpear
const pil=(x,y,w,h,k)=>{const d=rd(h*.52);R(x,y-h,w,h,CE0);R(x,y-h,w,2,CE1);R(x+3,y-h+2,w-6,d-2,k%3===1?'#8cccd8':AG);R(x+3,y-h+2,w-6,1,AG2);N(rd(w/7),i=>R(x+5+hs(i,x+y)*(w-14),y-h+4+hs(i,x)*(d-6),4,1,AG1));if(k%3===0)N(9,i=>E(x+4+hs(i,x+2)*(w-12),y-h+3+hs(i,3)*(d-6),4,3,ZZ));R(x,y-h+d,w,2,CE1);R(x,y-h+d+2,w,h-d-2,CE2);R(x,y-2,w,2,CE3);R(x,y-h+d,2,h-d,CE0);N(3,i=>R(x+4+hs(i,x+5)*(w-10),y-h+d+4+hs(i,6)*3,4,1,CE0));R(x+w-3,y-h,3,h,'#5a346830')};
const saris=(x,y,b)=>soga(x,x+90,y,3,[MG,NA,TQ,'#8c58a8',RJ,'#e8b030',VE],{f:c=>ai(c,.06),g:1,b:i=>[-1,1,3][(b+i)%3]}),guard=(x,y,b)=>soga(x,x+37,y,4,[ZZ,'#f0e8f0'],{b:i=>[-1,1,2][(b+i)%3],h:1});
const LD=[];
const eD={w:420,perfil:[],osc:.46,lu:[[4,-110,56,22],[306,-55,76,33]],halo:[[344,-46,44,'#ffc070']],
cruce:{id:'saba',t:'rebota',n:2,f:w=>S([w,3],[104,5],()=>{ // sábana estampada, tirante entre dos cañas
for(const x of [-3,w])for(let y=-5;y<104;y++){R(x,y,3,1,y%12===7?'#8c5c30':'#e0a850');P(x,y,'#ffd888')}
R(0,0,w,20,'#e84888');R(0,0,w,2,CREAM);R(0,2,w,1,'#ffb0cc');N(ce(w/11),i=>{const x=2+i*11;if(x+6>w)return;const y=6+i%2*6;R(x+2,y,2,6,'#ffe070');R(x,y+2,6,2,'#ffe070');R(x+2,y+2,2,2,'#fff8e8')});
for(let i=0;i<w;i++){const a=rd(2.5*sin(PI*((i%12)/12)));R(i,17,1,2,'#40b8b8');R(i,19,1,1+a,'#2c98a0')}
R(0,3,3,14,'#c02c68');R(w-3,3,3,14,'#c02c68');for(const s of [0,1]){const a=s?w-1:0,d=s?-1:1;L(a,46,a+d*8,22,'#fff0d0');R(s?w-3:0,44,3,4,'#ff6070');R(s?w-2:-2,0,4,4,'#ff6070')}})},
fondo(w){LD.length=0;const f1=c=>ai(c,.42),f2=c=>ai(c,.2);
// galpones con techo de chapa y tanques, en la bruma
for(const [x,a,h,c] of [[60,86,64,'#6c98b0'],[140,74,72,'#b87c60'],[208,92,60,'#7c90b8'],[292,70,74,'#88a894'],[352,68,64,'#b88868']]){R(x,-h,a,h,ai('#a88c84',.4));pg(ai(c,.36),x+4,-h-10,x+a-4,-h-10,x+a+3,-h+1,x-3,-h+1);for(let i=2;i<a-2;i+=4)L(x+i,-h-9,x+i-1,-h,ai(so(c,.25),.36));N(3,i=>{R(x+10+i*24,-h+9,11,11,ai('#5c5070',.4));R(x+10+i*24,-h+9,11,2,ai('#d8b898',.3))})}
for(const x of [170,322]){R(x,-94,16,14,ai('#4c5468',.35));R(x-1,-96,18,3,ai('#6c7488',.35));R(x+2,-94,2,14,ai('#7c8498',.35))}
R(60,-52,w-60,52,ai('#b09890',.3));
// tres pisos de sogas, cada uno de un color
for(const x of [104,196,288])cana(x-1,-140);cana(402,-128);
soga(66,104,-116,0,[ZZ,'#f0ece8'],{f:f1});soga(106,196,-134,0,[ZZ,'#e8f0f0',ZZ,'#fff0e0'],{f:f1});soga(198,288,-136,1,['#7cc0c8','#68b0bc'],{f:f1,g:1});soga(290,402,-126,0,[ZZ,'#f0ece8'],{f:f1});
soga(106,196,-111,1,['#58b0b8','#7cc8c8','#58b0b8'],{f:f2,g:1});soga(290,402,-101,2,['#4c70a8','#5c80b8','#445c94'],{f:f2,g:3});
soga(106,196,-88,2,['#d8788c','#e8a860','#c86878','#e8c078'],{f:f2,g:2});soga(198,300,-78,1,['#e8b0b8','#f0d8a0','#e09890'],{f:f2,g:2});saris(198,-112,1);guard(67,-90,1); // debajo de las que se mueven: así la luz de la noche también las tiñe
// piletas: fila de atrás y fila de adelante
for(let i=0;i<8;i++)pil(66+i*30,-30,29,17,i);
N(5,i=>{const x=[82,141,172,232,262][i];ge(x,-34,{t:['#e8b060','#6ca8a8','#d87868','#f0e4d0','#7c90c0'][i],b:'#5a4a6a',s:i%4,d:i%2?1:-1,h:i===3?'#a8a0ac':0,br:i%2?[[-3,-7],[7,-7]]:[[-6,-8],[5,-20]]});if(!(i%2))E(x-9,-46,6,6,ai([MG,AZ,NA][i%3]));pil(x-12,-30,25,9,1)});
R(26,-12,w-26,12,CE2);N(50,i=>R(30+hs(i,81)*(w-36),-11+hs(i,82)*10,4+hs(i,83)*8,1,i%2?CE0:'#847484'));
for(let i=0;i<6;i++)pil(66+i*39,-6,38,22,i+1);
// el tanque alto con su cartel y el chorro
{const c=ai('#c0a090');for(const x of [2,54]){R(x,-84,9,84,c);R(x,-84,2,84,ai('#dcc0a8'));R(x+7,-84,2,84,so(c,.2))}L(10,-6,54,-40,so(c,.2),2);L(10,-40,54,-6,so(c,.12),2);R(2,-44,60,5,c);R(2,-44,60,1,ai('#e4ccb4'));R(0,-118,66,36,c);R(0,-118,66,3,ai('#ecd4bc'));R(60,-118,6,36,so(c,.2));R(-1,-84,68,4,so(c,.12));N(8,i=>R(4+hs(i,91)*50,-114+hs(i,92)*28,2,4+hs(i,93)*8,so(c,.1)));
R(3,-111,58,24,AZ);R(4,-110,56,22,ai('#28689c',0));R(4,-110,56,1,'#7cb4e0');txt('धोबी घाट',7,-101.5,'#fff4d0');
R(62,-100,12,4,HI);R(71,-100,4,9,HI);R(72,-91,2,66,AG1);R(72,-91,1,66,ZZ);E(67,-28,12,5,ZZ);
N(4,i=>R(26,-78+i*18,10,2,ai(MC,.2)));R(25,-82,1,80,ai(MC,.2));R(36,-82,1,80,ai(MC,.2));dorm(30,-118,3);R(48,-128,1,10,HI);E(44,-129,9,4,HI);
R(12,-22,12,22,ai('#c8705c'));R(14,-20,8,20,PI4);canasto(44,0,18,10,['#f4ece4','#7cc0c8'],{c:'#a87858'})}
// el taller del planchador
{const y=-60;R(304,y,80,60,ai('#a86c58',.1));R(306,y+4,76,34,'#ffdca0');for(let i=0;i<6;i++){pren(310+i*12,y+5,1,ai([ZZ,'#8cc0d0',ZZ,'#f0b0b8','#c8d8a0',ZZ][i],.1),0)}R(306,y+4,76,1,MC);
for(const x of [302,382]){R(x,y-2,4,62,ai(MA));R(x,y-2,1,62,ai(MB))}pg(ai('#5c98a8'),300,y-12,388,y-12,392,y,296,y);for(let i=0;i<92;i+=4)L(300+i*.96,y-11,297+i,y-1,ai('#3c7488'));R(296,y,96,2,ai('#a0d0d0'));
R(312,-22,44,3,ai(MB));R(312,-22,44,1,ZZ);R(312,-19,44,5,ai('#e8e0f0',.1));for(const x of [314,351])R(x,-14,3,14,ai(MA));N(3,i=>{const x=362+i*7;N(5-i,j=>R(x,-3-j*4,7,3,ai([ZZ,TQ,'#f0b8c0',AM][(i+j)%4])))});foco(371,-58,8,LD)}
// montaña de guardapolvos blancos con siesta arriba
for(let j=0;j<11;j++){const m=(j>8?21:20)*sqrt(1-((10-j)/11)**2.4);for(let i=-m;i<m;i+=7){const x=393+i+hs(rd(i)+30,j)*3,y=-38+j*3.5;E(max(372,x-2),y,min(11,418-x),6,hs(rd(i)+50,j)>.5?ZZ:'#ece4ec');R(max(373,x),y+4,5,1,'#c8bccc');if((j+rd(i))%4===0)P(x+3,y+2,AZ)}}dorm(393,-35,0,-1);
velo(96,-52,64,52);velo(222,-34,64,34);
// borde: baranda de caño amarilla
R(414,-24,4,24,ai('#e8b040'));R(414,-24,1,24,'#ffe098');N(4,i=>R(414,-22+i*6,4,3,HK))},
piso(w,h){['#f8f0e4','#dcccc0','#a8949c'].forEach((c,i)=>R(0,i,w,1,c));R(0,3,w,9,CE0);N(80,i=>R(hs(i,1)*w,4+hs(i,2)*7,3+hs(i,3)*7,1,i%3?CE1:CE2));for(let i=20;i<w;i+=40)R(i,3,1,9,CE2);N(12,i=>E(10+hs(i,8)*(w-30),4+hs(i,9)*3,12,3,'#a8d8dc'));
// piletas en corte: agua celeste, espuma y ropa en remojo
const B=56;R(0,12,w,B,CE2);for(let i=0;i<6;i++){const x=6+i*70,a=[AG,'#88b8e0','#80d0c0'][i%3];R(x,12,58,B-18,CE3);R(x+2,14,54,B-22,a);for(let y=14;y<B-8;y++)R(x+2,y,54,1,mix(a,'#3878a0',fl((y-14)/6)*.09));N(14,j=>{const q=3+hs(j,i)*5;E(x+2+j*3.8,14+hs(j,i+3)*3,min(q,56-j*3.8),q*.8,ZZ)});N(12,j=>P(x+5+hs(j,i+5)*48,22+hs(j,i+6)*24,'#e8ffff'));N(4,j=>R(x+6+hs(j,i+7)*36,24+hs(j,i+8)*20,8,1,'#e8ffff50'));R(x-6,12,1,B-4,CE1);R(x+62,12,2,B-4,CE3);
if(i===0){pren(x+10,24,0,'#f0b050',2);pren(x+34,26,1,'#e87890',1)}if(i===2){pren(x+8,26,1,AZ,2);pren(x+30,17,3,MG,2)}if(i===4){pren(x+12,25,2,'#e8e0f0',2);pren(x+32,24,1,NA,-1)}
if(i===1){cara(x+20,24,0,{});R(x+15,28,11,4,HK);R(x+16,29,4,2,AG1);R(x+22,29,4,2,AG1);tl(RJ,2,x+28,32,x+30,26,x+30,14);E(x+15,34,24,8,ga(0));tl(ga(0),3,x+36,38,x+42,36);tl(ga(0),3,x+36,40,x+43,42);pg(TQ,x+42,33,x+49,31,x+47,37);pg(TQ,x+42,41,x+49,45,x+44,45)}
if(i===3){N(3,j=>{const X=x+12+j*14,Y=26+j%2*8;E(X,Y,9,5,[NA,'#f4f0e0',RO][j]);pg([NA,'#f4f0e0',RO][j],X+8,Y+2,X+13,Y-1,X+13,Y+5);P(X+2,Y+1,INK)});pren(x+34,28,2,'#4c60a0',2)}
if(i===5){E(x+18,30,20,14,'#d8b8a0');N(5,j=>R(x+20+j*4,31,1,11,'#b08c84'));sent(x+28,34,1,{})}}
// caño de desagüe y, más hondo, el museo de las medias perdidas
R(0,B,w,5,CE1);R(0,B+4,w,1,CE3);R(0,B+5,w,h,'#7c5c5c');N(w/3,i=>R(hs(i,41)*w,B+7+hs(i,42)*(h-B-8),3+hs(i,43)*7,1+i%2,i%3?'#8c6c68':'#684c54'));
for(const x of [30,170,310]){E(x,B+8,76,28,'#4c3448');R(x+6,B+28,64,2,MB);tl('#d8c0b0',1,x+8,B+14,x+38,B+17,x+68,B+14);N(6,i=>{const c=[MG,AM,TQ,RJ,ZZ,'#8cc060'][i],X=x+12+i*10,Y=B+15+(i>1&&i<4?1:0);R(X,Y,3,7,c);R(X,Y+5,6,3,c);R(X,Y+1,3,1,lt(c,.5))});E(x+34,B+22,7,7,'#c8b0b8');E(x+30,B+20,6,6,'#c8b0b8');E(x+29,B+18,4,4,'#e0c4cc');P(x+31,B+22,INK)}},
vivo(w,t){const n=fl(t*3.4)%4,b=[0,1,2,1][n],q=fl(t*2.2)%3;
// la soga del medio: saris al viento
D(po('sar'+b,96,40,()=>saris(2,2,b)),196,-114);
D(po('gua'+b,40,34,()=>guard(1,2,b)),66,-96+4);
// el lavandero: levanta, golpea y salpica
D(po('lav'+q,46,44,()=>{const c='#58a0d0';if(q===0){tl(c,4,15,14,8,6,4,12)}else if(q===1){tl(c,4,20,10,24,3,30,6)}else{tl(c,4,27,28,34,33,40,33);N(7,i=>R(26+i*3,28-hs(i,5)*14,2,2,i%2?ZZ:AG1))}ge(17,43,{t:'#f0c078',b:'#6c4c5c',s:1,bi:1,br:q===0?[[-3,-26],[2,-27]]:q===1?[[1,-28],[5,-29]]:[[4,-9],[9,-12]]})}),166,-54);
D(po('pil',30,24,()=>{pil(-24,22,38,22,4);pil(15,22,38,22,1)}),168,-28);
// planchador con su plancha de carbón y un poco de vapor
const m=[0,4,8,4][fl(t*2)%4];D(po('pla'+m,46,34,()=>{ge(12+m/3,33,{t:'#7cb0a0',b:'#5a4a6a',s:2,h:'#c8c0cc',br:[[-2,-9],[9+m*.7,-9]]});const x=18+m;pg(HK,x,24,x+11,24,x+14,28,x,28);R(x+2,25,7,1,'#ff9040');R(x+2,20,8,2,MA);R(x+2,21,1,3,HK);R(x+9,21,1,3,HK)}),312,-50);R(312,-22,44,1,ZZ);R(312,-21,44,7,'#e4d8e8');R(312,-15,44,1,'#b8a8bc');for(const x of [314,351])R(x,-14,3,14,ai(MA));
N(3,i=>{const u=(t*.4+i/3)%1;R(338+m+sin(u*6+i)*2,-30-u*16,u>.5?3:2,2,u>.6?'#ffffff50':'#ffffff90')});
N(4,i=>{const u=(t*.2+i*.25)%1,x=92+i*70+sin(t+i)*6,y=-30-u*70,r=i%2?3:2;R(x-r,y-1,1,3,'#e8ffffa0');R(x+r,y-1,1,3,'#e8ffffa0');R(x-1,y-r,3,1,'#ffffffc0');R(x-1,y+r,3,1,'#e8ffffa0')})}, // pompas de jabón
piezas:[{x:100,f:()=>S(56,56,()=>{ // dos bultos de ropa atados, con tabla arriba
const bul=(x,y,a,h,c,d)=>{E(x-1,y,a+2,h*.8,c);R(x,y+3,a,h-5,c);E(x,y+h-9,a,9,so(c,.2));for(let i=0;i<a-5;i+=9)for(let j=0;j<h-9;j+=8){R(x+3+i+(j%16?4:0),y+5+j,3,3,d)}L(x+a*.5,y+2,x+a*.5,y+h-1,ZZ,2);R(x,y+rd(h*.55),a,2,ZZ);R(x+a-4,y+4,4,h-7,so(c,.3))};
bul(1,30,54,26,'#3c80d0','#a0d0ff');bul(10,4,37,20,'#f08838','#ffd890');R(0,26,56,5,'#d89850');R(0,26,56,2,CREAM);R(8,0,41,5,'#d89850');R(8,0,41,2,CREAM)}),pl:[[0,56,30],[8,49,56]]},
{x:228,f:()=>S(54,32,()=>{ // carro de lavandería con pilas dobladas
R(0,0,54,4,'#e0a050');R(0,0,54,2,CREAM);R(2,4,50,20,'#8c3c68');N(4,i=>N(4,j=>{R(5+i*12,6+j*4,10,3,[ZZ,'#50c0c0','#ffc848','#ff7898'][(i+j)%4]);R(5+i*12,8+j*4,10,1,'#6c3458')}));R(1,23,52,3,'#d89048');for(const x of [6,38]){E(x,22,10,10,'#4a3448');E(x+3,25,4,4,'#f0d8a0')}}),pl:[[0,54,32]]}],
obst:[{b:'st',x:196,f:()=>S(21,16,()=>{pg('#6a7090',0,8,16,8,21,15,0,15);R(0,7,17,2,'#a8b0d0');R(0,14,21,2,'#40446a');N(4,i=>{R(2+i*4,10,3,3,'#ff7a28');P(3+i*4,11,'#ffe070')});R(3,0,12,3,'#e08840');R(3,0,12,1,'#ffc078');R(3,3,2,4,'#40446a');R(13,3,2,4,'#40446a')})},
{b:'rl',v:33,n:8,x:300,f:i=>memo('bal',()=>giro(7,(u,v,r)=>v>-1&&v<2&&r<44&&u<6?(abs(u)<2?'#e84848':'#404868'):r>32?(u>4&&abs(v)<3?'#ffb040':'#b8c8d8'):r>22?'#8094b0':'#40c0e0'))[i]},
{b:'fl',v:50,n:2,fps:7,y:[8,9],amp:1,x:72,f:i=>S(26,16,()=>{E(6,5,14,8,'#6c4030');E(9,8,8,5,'#d89868');E(1,3,9,8,'#30243c');R(-1,7,3,2,'#ffc030');R(3,5,3,2,'#ffd848');P(4,5,INK);R(18,8,7,3,'#4c2c28');R(22,10,3,1,ZZ);pg('#8c5438',9,7,16,7,i?17:18,i?15:-1,i?12:13,i?15:0);R(i?12:13,i?11:3,4,2,ZZ);R(0,9,3,5,'#ff4868');R(-1,12,4,3,'#ff4868');R(0,10,3,1,ZZ)})}]};
viste('dhobi',eD,LD);

/* ============ 3. CINE: la sala déco de barrio, el cartel que se pinta a mano y un número de baile que se filma en la vereda ============ */
const LC=[],GC2=-24,DE='#f0d4a8',DS='#c89c7c',DG='#2c8c8c',DR='#a83c54';
const eC={w:400,perfil:[[24,24,40,4],[336,-24,40,4]],osc:.44,lu:[[70,-126,51,24],[76,-55,40,31],[132,-122,76,52]],halo:[[96,-64,40,'#ffc878'],[276,-84,60,'#ffd890']],
fondo(w){LC.length=0;const G=GC2,py=x=>-rd(perfilE(eC,x));
// casas de departamentos con balcones, en el aire
for(const [x,a,h,c] of [[8,50,112,'#d09c88'],[206,60,96,'#a0a8b0'],[268,58,116,'#d8b080'],[328,62,100,'#c08c98']]){const q=ai(c,.42);R(x,G-h,a,h+30,q);R(x+a-5,G-h,5,h+30,so(q,.12));R(x-1,G-h,a+2,3,ai(ZZ,.4));for(let y=G-h+9;y<G-20;y+=19)for(let i=6;i<a-10;i+=16){R(x+i,y,9,10,hs(x+i,y)>.5?'#ffe6b0':so(q,.3));R(x+i-2,y+10,13,1,so(q,.25));R(x+i-2,y+7,13,1,so(q,.18));if(hs(i,y+x)>.7)R(x+i,y+11,6,4,ai([TQ,MG,AM][(i+rd(h))%3],.4))}}
// muro de afiches pintados junto a la escalinata
R(0,-84,66,84,ai('#c4846c'));R(0,-86,66,4,ai('#ecc8a0'));R(0,-82,66,1,so('#c4846c',.3));for(let y=-78,j=0;y<0;y+=7,j++)N(6,i=>R(2+i*12-(j%2)*5,y,10,1,ai('#b07460')));R(0,-86,7,86,ai('#d89c7c'));R(5,-86,2,86,so('#c4846c',.2));
const afi=(x,y,c,k)=>{R(x-1,y-1,24,32,ai(ZZ));R(x,y,22,30,ai(c));if(k===0){E(x+4,y+4,14,14,'#ffd870');pg('#5a3868',x+2,y+29,x+8,y+15,x+14,y+15,x+20,y+29);E(x+7,y+7,8,8,SK[2]);R(x+7,y+6,8,3,NO)}else{R(x,y+18,22,12,'#38688c');pg(RJ,x+4,y+18,x+18,y+18,x+15,y+23,x+7,y+23);pg(ZZ,x+11,y+3,x+11,y+16,x+18,y+16);E(x+3,y+3,6,6,ZZ)}};
afi(10,-70,DG,0);afi(37,-76,'#e8905c',1);
ge(36,py(36),{t:'#7ca8c8',b:'#5a4a6a',s:1,d:1});ge(50,py(50),{sa:'#60a080',sv:NA,s:0});
// la sala: torre con aletas, ventanas redondas y cuerpo curvo
{const c=ai(DE,.05),s=ai(DS,.1);R(122,G-126,92,126,c);R(122,G-128,92,4,ZZ);R(122,G-123,92,2,ai(DG));R(208,G-124,6,124,s);
for(const [a,h] of [[0,122],[5,132],[10,140]]){R(64+a,G-h,62-a*2,h,a%10?s:c);R(64+a,G-h,62-a*2,2,ZZ)}N(5,i=>{const x=77+i*8;R(x,G-146,4,72,ai(ZZ,.05));R(x+3,G-146,1,72,s);R(x,G-147,4,2,ai(DG))});R(93,G-149,4,8,GOLD);
R(68,G-104,55,28,NO);R(70,G-102,51,24,ai(DR,0));R(70,G-102,51,1,'#e07c8c');txt('सिनेमा',77,G-92,'#ffe890');N(14,i=>{LC.push([69+i*3.9,G-105,'#ffd878'])});
// marquesina y entrada
R(64,G-66,64,9,ai(DG));R(62,G-68,68,3,ZZ);R(62,G-58,68,2,so(DG,.4));N(15,i=>{R(64+i*4.4,G-62,2,2,i%2?LU:'#ffb070')});N(8,i=>LC.push([65+i*8.8,G-57,'#fff0c0']));
R(74,G-54,44,54,NO);R(76,G-52,40,52,'#ffd890');for(const x of [77,97]){R(x,G-34,18,34,ai(DR));R(x+2,G-31,14,16,'#f0b878');R(x+2,G-13,14,10,so(DR,.25));R(x+(x<90?15:2),G-17,1,6,GOLD)}for(const x of [80,90,100,110])E(x-2,G-47,7,9,'#fff4d0');R(64,G-6,60,6,s);
R(68,G-26,4,26,ai(HI));R(60,G-40,24,15,DR);R(61,G-39,22,13,ZZ);txt('HOUSE',72,G-38,DR,1,.5);txt('FULL',72,G-32,DR,1,.5);
for(const x of [148,170,192]){E(x-6,G-30,13,13,ai(DG));E(x-4,G-28,9,9,'#ffe4a8');R(x,G-28,1,9,ai(DG))}R(122,G-36,92,2,ai(DG));R(122,G-8,92,8,s);R(122,G-8,92,1,ZZ)}
// el cartel pintado a mano: dos enamorados bajo la lluvia, y un rincón que sigue en boceto
{const X=128,Y=G-124;R(X-2,Y-2,84,74,MC);R(X,Y,80,70,'#3c4c98');for(let j=0;j<70;j++)R(X,Y+j,80,1,mix('#5a3c98','#f08870',fl(j/7)/10));E(X+27,Y+2,27,27,'#ffc860');E(X+30,Y+5,21,21,'#fff0b0');
const cr=(x,y,s,d)=>{const q=(c,...l)=>pg(c,...l.map((v,i)=>i%2?y+v:x+d*v));q(s,-10,2,5,1,8,6,8,10,12,15,9,17,9,20,7,24,2,27,-2,27,-2,34,-10,34);q(lt(s,.22),2,3,6,3,7,10,10,15,7,17,6,13,3,12);q(so(s,.22),-10,14,-5,18,-1,26,-2,34,-10,34);tl(NO,2,x+d*2,y+8,x+d*7,y+8);R(x+d*4-(d<0?2:0),y+11,3,3,ZZ);R(x+d*5-(d<0?1:0),y+11,2,3,NO);R(x+d*6-(d<0?2:0),y+20,3,2,'#d84050')};
E(X+3,Y+42,38,24,'#3868a8');E(X+40,Y+42,40,24,MG);cr(X+22,Y+16,'#a86c44',1);E(X+8,Y+10,18,18,'#2c2038');E(X+13,Y+8,20,11,'#2c2038');E(X+16,Y+9,11,3,'#5c4870');R(X+13,Y+24,3,8,'#2c2038');tl(NO,2,X+27,Y+34,X+32,Y+34);
cr(X+59,Y+18,'#b87c54',-1);E(X+53,Y+11,20,14,'#2c2038');E(X+60,Y+12,16,26,'#2c2038');pg('#f04c88',X+58,Y+10,X+70,Y+12,X+79,Y+30,X+79,Y+60,X+66,Y+60,X+70,Y+34,X+66,Y+20);tl(AM,1,X+58,Y+10,X+66,Y+20,X+70,Y+34,X+66,Y+59);P(X+53,Y+23,RJ);R(X+53,Y+23,2,2,RJ);E(X+63,Y+36,4,6,GOLD);
N(22,i=>{const a=hs(i,3)*76,b=hs(i,4)*52;L(X+2+a,Y+b,X+1+a,Y+b+4,'#d8e4ff90')});
R(X,Y+53,58,17,NO);txt('MONSOON',X+38.5,Y+55,'#ffd860',1,.5);txt('MELODY',X+38.5,Y+62,'#ff9cb8',1,.5);
R(X+58,Y+46,22,24,'#f4e8d0');N(3,i=>{R(X+58+i*7,Y+46,1,24,'#b8a8c0');R(X+58,Y+48+i*8,22,1,'#b8a8c0')});tl('#7c6890',1,X+60,Y+68,X+66,Y+54,X+74,Y+52,X+79,Y+60);
for(const x of [X-4,X+82])cana(x,Y-8,G);cana(X+55,Y+42,G);for(const [y,a,q] of [[Y+72,-6,92],[Y+42,50,38]]){R(X+a,y,q,2,ai('#e0b070'));R(X+a,y+2,q,1,MA)}
mi(X+12,Y+72,0,{t:TQ,br:[[-6,-8],[7,-14]]});}
// el decorado del baile: palacio de telón, apuntalado con listones
{const X=226,Y=G-84;L(X+100,Y+20,X+112,G,ai(MB),2);R(X-2,Y-2,104,86,ai(MB));R(X,Y,100,84,'#4c4c98');for(let j=0;j<84;j++)R(X,Y+j,100,1,mix('#4c4490','#e890a8',fl(j/8)/11));E(X+68,Y+8,16,16,'#fff0c0');E(X+72,Y+6,14,14,'#5c4c94');N(16,i=>P(X+hs(i,5)*98,Y+hs(i,6)*30,ZZ));
for(const [x,m,h] of [[X+20,10,42],[X+50,16,54],[X+80,10,42]]){E(x-m,G-h-m*.9,m*2,m*2,'#f4c8a8');pg('#f4c8a8',x-3,G-h-m*.6,x+3,G-h-m*.6,x,G-h-m*1.5);R(x-m-1,G-h,m*2+2,h,'#e8b498');R(x-m-2,G-h,m*2+4,3,ZZ);E(x-m+4,G-h+8,m*2-8,m*2-8,'#a85c84');R(x-m+4,G-h+4+m,m*2-8,h,'#a85c84');R(x-m-1,G-h+3,2,h,'#fce0c0')}
R(X,G-20,100,20,'#d89c90');N(10,i=>{E(X+1+i*10,G-19,8,12,'#b0688c');R(X+1+i*10,G-12,8,8,'#b0688c')});R(X,G-22,100,2,ZZ);R(X,G-3,100,3,'#c06c5c');
R(X-6,Y-14,112,3,HI);R(X-6,Y-14,112,1,HJ);for(const x of [X-6,X+104]){R(x,Y-14,2,98,HI);R(x-2,G-2,6,2,HK)}for(const x of [X+10,X+36,X+62,X+88]){R(x-3,Y-11,7,6,HK);R(x-2,Y-5,5,2,LU);LC.push([x,Y-4,'#fff0c0']);pg('#fff0c01c',x-2,Y-3,x+3,Y-3,x+16,G,x-16,G)}}
// cámara, camarógrafa y la directora en su silla
{R(196,G-2,30,2,HJ);ge(212,G,{d:1,t:'#f0a858',b:'#4a5a80',s:2,tr:1,br:[[2,-12],[7,-13]]});for(const x of [218,226])L(222,G-14,x,G,HK);R(217,G-20,11,7,HK);R(228,G-18,3,4,HJ);E(215,G-26,7,7,HI);E(222,G-26,7,7,HI)}
// abajo de la otra escalera: tapia, santa rita y chicos que miran sentados
R(338,-74,62,74,ai('#d8a880'));R(336,-77,64,4,ai(ZZ));R(338,-73,62,2,so('#d8a880',.2));for(let y=-66;y<0;y+=8)R(340+(y%16?0:6),y,40,1,ai('#c49070'));R(393,-84,7,84,ai('#e0b48c'));R(391,-86,9,4,ai(ZZ));
for(const [x,m] of [[344,8],[356,10],[370,9],[382,7]]){E(x-m,-84,m*2,m*1.8,VO);E(x-m+1,-85,m*2-3,m*1.4,VE)}N(70,i=>{const x=336+hs(i,51)*50;R(x,-85+hs(i,52)*(14+4*sin(x*.3)),3,2,[MG,'#f07ca4','#b83068'][i%3])});
[[345,1,AZ],[357,0,ZZ],[369,2,AM]].forEach(([x,s,c],i)=>{const y=py(x)+1;R(x-3,y-9,7,7,c);E(x-3,y-16,7,8,SK[s]);R(x-3,y-16,7,3,NO);if(i===1)for(const a of [-5,4])R(x+a,y-14,2,5,NO);P(x-2,y-12,INK);P(x+0,y-12,INK);R(x-4,y-3,6,3,HI)});sent(383,0,4,{d:-1});
foco(388,-86,0);velo(126,G-46,70,46)},
piso(w,h){['#fff0d4','#e8c8a4','#b89080'].forEach((c,i)=>R(0,i,w,1,c));for(let i=0;i<w;i+=8){R(i,3,8,7,i%16?DR:'#e8d0b0');pg(i%16?'#e8a050':DG,i+1,9,i+4,4,i+7,9)}R(0,10,w,2,MC);R(0,12,w,h,'#7c5450');for(let y=12,j=0;y<h;y+=6,j++)for(let x=-(j%2)*7;x<w;x+=14)R(max(0,x),y,x<0?6:13,5,['#8c6058','#845854','#94685c'][fl(hs(x,j)*3)]);
// la función bajo tierra: pantalla, haz del proyector y la platea
const X=76,W1=248;R(X-3,12,W1+6,72,MC);R(X,14,W1,67,'#4c2444');for(let i=0;i<W1;i+=9)R(X+i,14,4,67,'#582c4c');N(12,i=>E(X+i*21-1,9,22,12,DR));R(X,12,W1,3,GOLD);
R(X+8,21,58,31,NO);R(X+10,23,54,27,'#ffe8b8');R(X+10,40,54,10,'#e8a070');E(X+42,26,12,12,'#ff9c60');ge(X+28,49,{sa:'#8c3c68',sv:'#c8608c',t:'#8c3c68',s:3,br:[[-7,-19],[6,-17]]});mi(X+42,49,3,{t:'#5c4870',br:[[-6,-14],[7,-14]]});
pg('#fff0b826',X+64,22,X+W1-24,24,X+W1-24,27,X+64,51);R(X+W1-26,18,26,24,HK);R(X+W1-26,42,26,2,HJ);E(X+W1-20,18,8,8,HJ);E(X+W1-11,18,8,8,HJ);R(X+W1-22,25,16,8,HI);R(X+W1-25,24,4,4,LU);cara(X+W1-7,29,1,{d:-1});
N(11,i=>{const x=X+76+i*13,y=44+fl(i*.7);R(x-5,y+3,11,14,DR);R(x-5,y+3,11,1,'#e07080');if(i%4===1)cara(x,y-7,[0,2,1][fl(i/4)],{d:-1});else if(i!==6){E(x-3,y-5,7,8,SK[i%4]);R(x-2,y-5,6,3,'#2c2034');R(x+2,y-5,2,7,'#2c2034');P(x-2,y-1,INK);if(i%3===0){pg(ZZ,x-7,y+3,x-2,y+3,x-3,y+8,x-6,y+8);R(x-7,y+1,5,2,AM)}}});
R(X,62,W1,19,'#38203c');N(17,i=>{const x=X+4+i*14.4;R(x,66,11,15,'#84304c');R(x,66,11,1,'#c05870')});R(X,81,W1,3,PI3);
// depósitos de latas a los costados
for(const x of [2,379]){R(x,24,19,38,'#4c3044');for(const y of [36,49,62]){R(x,y,19,2,MB);N(3,j=>{const c=['#a8a8c0','#8c8cac','#c0a880'][(j+y)%3];R(x+3+j%2,y-3-j*3,12,3,c);R(x+3+j%2,y-3-j*3,12,1,lt(c,.5))})}}
N(4,i=>{const x=92+i*64;R(x-6,89,56,25,PI3);R(x-4,91,52,21,'#3c2438');R(x-4,110,52,2,MB);N(3,j=>{const c=['#c85a50','#c0a880','#8c8cac'][(i+j)%3];R(x+18+j%2,107-j*4,14,4,c);R(x+18+j%2,107-j*4,14,1,lt(c,.45))});E(x+36,102,9,8,'#a89cac');E(x+35,96,9,8,'#c0b0bc');E(x+34,94,4,4,'#e0c4cc');E(x+41,94,4,4,'#e0c4cc');P(x+37,100,INK);P(x+40,100,INK);E(x,94,16,16,'#a89cac');E(x+2,96,12,12,'#6c5868');N(4,j=>E(x+6+4*cos(j*PI/2),100+4*sin(j*PI/2),4,4,'#a89cac'))})},
vivo(w,t){const G=GC2,n=fl(t*3.2)%4,q=fl(t*2)%2;
// el número: cinco en fila, todos a la vez (y uno es michi)
D(po('bai'+n,104,38,()=>{const B=[[[-7,-20],[7,-20]],[[-8,-14],[6,-20]],[[-4,-7],[4,-7]],[[-6,-20],[8,-14]]][n],y=36-(n===0?2:0),dx=[0,-2,0,2][n];N(5,i=>{const x=12+i*20+dx;E(x-6,35,13,3,'#5a344850');if(i===2)mi(x,y,0,{t:AM,b:MG,de:'#fff0a0',br:B});else ge(x,y,{d:n===3?-1:1,...(i%2?{t:'#40c8c0',b:ZZ,s:i%4,de:'#a0f0e8'}:{sa:i?'#e83c80':'#e83c80',sv:'#ffe070',t:'#ffb030',s:2,h:'#241830'}),r:1,br:B});P(x+(n*3+i)%5-2,y-8-(i+n)%4*2,ZZ);P(x-2+(n+i*2)%5,y-4,'#fff4b0')})}),224,G-37);
// pintora que da los últimos trazos en el rincón de boceto
D(po('pin'+q,30,32,()=>{ge(10,30,{t:ZZ,b:AZ,s:0,tr:1,br:[[-4,-8],[7,-13-q*4]]});L(17,18-q*4,22,14-q*4,MB);R(21,12-q*4,3,3,MG);R(2,23,5,5,HJ);R(2,23,5,1,MG)}),182,G-124+72-30);
// directora con megáfono y claquetista
D(po('dir'+q,26,34,()=>{L(4,33,14,22,MA);L(14,33,4,22,MA);R(3,21,12,2,RJ);R(3,12,2,10,RJ);const y=q;cara(9,3+y,2,{d:1});E(4,12+y,11,10,'#6c58a0');E(5,1+y,10,5,'#e8d0a0');R(3,5+y,14,1,MB);L(12,15+y,17,12+y,'#6c58a0',2);pg(ZZ,16,11+y,23,7+y,23,16+y,16,13+y)}),190,G-33);
N(10,i=>{const u=(t*.22+i*.1)%1;R(230+hs(i,71)*92+sin(t*2+i)*4,G-70+u*66,2,1,[AM,RO,'#90f0e0'][i%3])});
N(5,i=>{const k=(t*1.4+i*.37)%1,x=234+(i*37+fl(t*1.4+i*.37)*23)%86,y=G-14-(i*11)%22;if(k<.4){R(x-1,y,3,1,'#fffbe0');R(x,y-1,1,3,'#fffbe0')}})},
piezas:[{x:130,f:()=>S(56,54,()=>{ // baúles del rodaje: cámara abajo, vestuario brillante arriba
R(1,32,54,22,'#3c4c8c');R(1,32,54,2,'#7c90d0');R(48,34,7,20,'#28346c');for(const x of [1,49])for(const y of [32,48])R(x,y,6,6,'#d0d4e8');R(24,40,8,6,'#d0d4e8');R(27,42,2,3,NO);for(let i=0;i<54;i++)R(1+i,27,1,5,fl((i+0)/6)%2?ZZ:'#383050');R(0,24,56,4,'#ffc840');R(0,24,56,2,CREAM);
R(11,4,36,20,'#c83890');R(42,4,5,20,'#8c2468');for(let j=0;j<4;j++)N(7,i=>{const c=['#ffd850','#ff90c8','#70e8e0'][(i+j)%3];R(13+i*4+(j%2)*2,7+j*4,2,2,c)});R(9,0,40,4,'#ffc840');R(9,0,40,2,CREAM)}),pl:[[0,56,30],[9,49,54]]}],
obst:[{b:'rl',v:34,n:8,x:20,f:i=>memo('lat',()=>giro(7,(u,v,r)=>r>40?'#ffd040':r<3?'#383050':((abs(u)>2&&abs(u)<5&&abs(v)<2)||(abs(v)>2&&abs(v)<5&&abs(u)<2))?(u>2?'#ff4868':'#383050'):'#fff0c0'))[i]},
{b:'st',x:112,f:()=>S(21,14,()=>{E(3,1,15,13,'#d8582c');R(4,3,13,3,'#ff9050');N(4,i=>{L(4+i*4,2,6+i*4,12,'#ffe8b0')});E(0,2,6,11,'#fff0d0');E(1,4,3,6,'#a04028');E(15,2,6,11,'#ffd8a0');R(5,12,11,2,'#8c3028')})},
{b:'hg',x:204,y:[7,7],f:()=>S(22,60,()=>{R(0,0,22,4,'#ffc840');R(0,0,22,1,'#fff0b0');R(0,1,5,7,'#ff5068');R(8,3,6,4,'#404878');R(9,6,4,38,'#e0e4f4');R(9,6,1,38,'#ffffff');N(3,i=>R(8,14+i*10,6,2,'#ff5068'));g.translate(0,-18);E(1,62,20,14,'#5c58b0');E(3,63,14,6,'#8c88e0');N(9,i=>{R(1+i*2.3,75-(i%2),1,3,'#5c58b0');R(1+i*2.3,60+(i%2),1,3,'#8c88e0')});R(8,60,6,3,'#ffc840')})}]};
viste('cine',eC,LC);
}
/* Mumbai, c: el caserío de pescadores (koli), la playa al ocaso (chowpatty) y la calle de los libros (libreria) */
{
const M={},memo=(k,f)=>M['mumc_'+k]||(M['mumc_'+k]=f()),dib=(k,w,h,f)=>memo(k,()=>draw(w,h,f)),D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k),Q=(l,f)=>l.forEach((q,i)=>f(...q,i)),N=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+8.9)*43758.5453;return q-fl(q)};
const c0='#ffd080',c1='#8a6a60',c2='#3a3448',c3='#fff0c0',c4='#e86a50',c5='#d8a870',c6='#ffd884',c7='#a8704c',c8='#8a6a5a',c9='#7a68b0',c10='#ffd890',c11='#c89868',c12='#f4ecd8',c13='#6a7090',c14='#7a5a58',c15='#ffc870',c16='#a83060',c17='#f0d0a0',c18='#f4dcb0',c19='#4a5078',c20='#3a2838',c21='#d06a6a',c22='#fff0c8',c23='#c87050',c24='#2f88b0',c25='#e86a48',c26='#a87850',c27='#fffbe8',c28='#c8e8e0',c29='#b0a078',c30='#58a868',c31='#5a88b8',c32='#c8843a',c33='#4a5a88',c34='#8a6a5c',c35='#e0b898',c36='#4a3448',c37='#ff8a3c',c38='#ff4a90',c39='#ffc028',c40='#e8a8a8';
const SK=SKINS,CM=CREAM,CR='#fff4dc',PI1='#d8a868',CA='#ff9a2a',CB='#ffc83a',MG='#d0407a',TQ='#38a0a0',MO='#5a3c68',LU='#ffe0a0',MA='#a06a48',VE='#6a9458',AZ='#4a80b8',GT=['#e8954a','#5a5468','#f4e6d0','#a89c98','#c88a58'];
const sh=(c,k=.22)=>mix(c,MO,k),al=(a,f)=>{const o=g.globalAlpha;g.globalAlpha=o*a;f();g.globalAlpha=o};
const aire=(x,y,w,h,a,c='#ffdca8')=>{g.globalCompositeOperation='source-atop';R(x,y,w,h,c+a);g.globalCompositeOperation='source-over'};
/* cada foco queda anotado en LB: MUM.luz (a.js) lo hace titilar y brillar de noche */
let LB=[];const LS={};
const foco=(x,y,c=LU)=>{R(x-1,y-1,3,3,'#a8604c');R(x,y,2,2,c3);LB.push([rd(x),rd(y),c])};
const tira=(x0,y0,x1,y1,s,d=9)=>{const Y=u=>y0+(y1-y0)*u+s*4*u*(1-u);for(let x=x0;x<=x1;x++)P(x,Y((x-x0)/(x1-x0)),MO);const n=rd((x1-x0)/d);for(let i=1;i<n;i++){const u=i/n,x=rd(x0+(x1-x0)*u),y=rd(Y(u));R(x,y+1,1,1,MO);R(x,y+2,2,2,[c3,'#ffb0a0','#a8e8d8'][i%3]);LB.push([x,y+2,[LU,'#ff9a88','#8af0d8'][i%3]])}};
const luz=(id,e,t)=>MUM.luz&&MUM.luz(id,e,t,LS[id]);
/* gente y michis (sin contorno: son decorado) */
const canasto=(x,y,w,c='#c89858')=>{pg(c,x-w/2,y-5,x+w/2,y-5,x+w/2-2,y,x-w/2+2,y);R(x-w/2-1,y-6,w+2,2,lt(c,.3));N(rd(w/3),i=>R(x-w/2+2+i*3,y-4+i%2*2,2,1,sh(c,.35)))};
// sari: color de la tela (falda larga y banda cruzada); flor: jazmín en el rodete
const gente=(x,y,o={})=>{const d=o.d||1,n=o.ch?1:0,al=n?16:21,s=SK[o.sk??2],T=y-al,top=o.top||AZ,bot=o.bot||c19,pe=o.pelo||c20,F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,T+b,w,h,c),py=al-(n?5:7),hh=n?7:8,z='#6a4038',S1=o.sari;
if(!o.sent){F(-2,py,2,al-py,o.corto?s:bot);F(1,py,2,al-py,o.corto?s:bot);F(-2,al-2,2,2,z);F(1,al-2,3,2,z);if(o.corto)F(-3,py,7,2,bot)}
F(-3,hh-1,7,py-hh+1,top);F(-3,hh-1,1,py-hh+1,sh(top,.3));if(o.falda)pg(o.falda,x-3,T+py-2,x+4,T+py-2,x+5,T+py+4,x-4,T+py+4)
if(S1){pg(S1,x-3,T+py-2,x+4,T+py-2,x+5,T+al-1,x-4,T+al-1);R(x-4,T+al-2,9,1,o.ribete||CB);F(-3,hh+1,7,3,S1);F(1,hh-1,3,3,S1);F(-4,hh+2,2,8,sh(S1,.18))}
EB(x-4,T,9,hh+1,s);F(-3,0,7,2,pe);F(-4,1,3,o.largo?9:4,pe);if(o.trenza)F(-5,3,2,9,pe);if(S1&&!o.can){F(-6,2,4,4,pe);F(-6,2,1,3,CR)}
if(o.atras)EB(x-4,T,9,hh,pe);else{P(x+d,T+4,INK);P(x+d*3,T+4,INK);F(1,6,2,1,'#b85048');if(o.big)F(1,5,4,1,pe);if(o.lentes){F(0,3,2,3,INK);F(3,3,2,3,INK)}if(o.barba)F(0,6,5,2,o.barba)}
if(o.gorro){F(-4,-1,9,3,o.gorro);F(-3,-2,7,1,lt(o.gorro,.3))}if(o.can)o.can(x,T);
(o.br||[[-4,al*.62],[4,al*.62]]).forEach((m,i)=>{L(x+(i?3:-3),T+hh,x+m[0],T+m[1],sh(top,i?.05:.25),2);R(x+m[0],T+m[1],2,2,s)})};
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GT[0],cl=lt(c,.45),co=sh(c,.35),h=o.sit?16:20,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else Q([[-4],[2]],a=>{R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)});
R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,lt(top,.4));else EB(x-1,T+10,5,6,cl);
pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);if(!o.atras){EB(e-3,T+6,7,4,cl);R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK);if(o.gafas){R(e-5,T+3,4,1,INK);R(e+2,T+3,4,1,INK);R(e-1,T+4,3,1,INK);R(e-5,T+6,4,1,INK);R(e+2,T+6,4,1,INK)}P(e,T+6,c21);P(e-1,T+8,co);P(e+1,T+8,co)}
if(o.gorro){R(x-3,T-2,8,3,o.gorro);R(x-4,T+1,10,1,sh(o.gorro,.3))}
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,c)=>{const s=sh(c,.3);EB(x-8,y-7,16,8,c);EB(x-2,y-6,9,6,lt(c,.12));R(x-1,y-7,1,3,s);R(x+2,y-7,1,3,s);tl(s,2,x+7,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-4,y-4,2,1,INK);P(x-6,y-2,c21)};
/* piezas de calle */
const cart=(s,x,y,c,f=CR,k=1)=>{const w=tw(s,k)+8,a=rd(x-w/2),h=th(s);R(a-1,y-1,w+2,h*k+8,sh(c,.5));R(a,y,w,h*k+6,c);R(a,y,w,1,lt(c,.35));txt(s,x,y+3+fl((h-5)/2)*k,f,k,.5)};
const toldo=(x,y,w,h,a,b,n=6,v=3)=>{const m=rd(w/n);N(m,i=>{const c=i%2?b:a,x0=x+i*w/m,x1=x+(i+1)*w/m,f=q=>x-v+(q-x)*(w+v*2)/w;pg(c,x0,y,x1,y,f(x1),y+h,f(x0),y+h);EB(f(x0),y+h-2,f(x1)-f(x0),5,c);EB(f(x0),y+h+1,f(x1)-f(x0),2,sh(c,.25))});R(x,y,w,1,lt(a,.5));R(x-v,y+h-1,w+v*2,1,MO+'30')};
const muro=(x,top,w,bot,c)=>{const h=bot-top;R(x,top,w,h,c);N(rd(w*h/130),i=>R(x+3+hs(x+i,1)*(w-12),top+5+hs(x+i,2)*(h-9),3+hs(i,3)*5,1,i%2?lt(c,.3):sh(c,.12)));R(x+w-5,top,5,h,sh(c,.16));R(x,top,1,h,lt(c,.35));R(x,bot-5,w,5,sh(c,.2))};
const tejado=(x,y,w,r,s=5,c='#c8704c')=>{N(r,j=>{const a=rd((r-1-j)*s/r);for(let i=x+a;i<x+w-a;i++){const k=(i-x)%5;P(i,y-r+j,j%5===4?sh(c,.32):k===0?sh(c,.36):k===2?lt(c,.26):c)}});R(x+s,y-r-1,w-s*2,2,lt(c,.3));for(let i=x;i<x+w;i+=5)R(i+1,y,min(3,x+w-i-1),2,lt(c,.12))};
const vent=(x,y,w,h,o={})=>{const c=o.c||TQ;R(x-2,y-2,w+4,h+4,CR);R(x,y,w,h,o.luz?c6:'#5a5a80');if(o.f)o.f();if(!o.ab){for(let i=3;i<w;i+=4)R(x+i,y,1,h,o.luz?c7:'#a8b0c0');R(x,y+h/2,w,1,o.luz?c7:'#a8b0c0')}if(o.po)Q([[x-7],[x+w+2]],a=>{R(a,y-1,5,h+2,c);for(let j=1;j<h;j+=2)R(a+1,y+j,3,1,sh(c,.35))});R(x-3,y+h+1,w+6,2,CR);R(x-3,y+h+3,w+6,1,MO+'50')};
const puerta=(x,y,w,h,c)=>{R(x-2,y-h-2,w+4,h+2,CR);R(x,y-h,w,h,c);R(x+w/2,y-h,1,h,sh(c,.45));Q([[2],[rd(w/2)+2]],a=>{R(x+a,y-h+3,w/2-4,h*.35,sh(c,.25));R(x+a,y-h*.5,w/2-4,h*.38,sh(c,.25))});P(x+w/2-2,y-h*.5,CB)};
const maceta=(x,y,c=MG,f=CA)=>{EB(x-5,y-14,11,9,VE);N(8,i=>R(x-4+hs(i,x)*8,y-14+hs(i,x+1)*7,2,2,i%3?f:lt(f,.4)));pg(c,x-4,y-6,x+5,y-6,x+3,y,x-2,y);R(x-5,y-7,11,2,lt(c,.25))};
const cana=(x0,y0,x1,y1,c='#c8a060')=>{L(x0,y0,x1,y1,c,2);const n=rd(max(abs(x1-x0),abs(y1-y0))/9);N(n,i=>P(x0+(x1-x0)*(i+.5)/n,y0+(y1-y0)*(i+.5)/n,sh(c,.45)))};
const ropa=(x,y,k,c)=>{if(k===0){R(x,y,8,9,c);R(x-2,y,3,4,c);R(x+7,y,3,4,c);R(x+3,y,2,1,sh(c,.4))}else if(k===1){R(x,y,6,3,c);R(x,y,3,11,c);R(x+4,y,3,11,sh(c,.12))}else{R(x,y,12,15,c);R(x,y+12,12,2,CB);R(x+4,y,1,12,sh(c,.2));R(x+8,y,1,12,sh(c,.2))}};
const cuervo=n=>dib('cu'+n,15,11,()=>{const c='#4a4260';if(n)pg(c,4,5,0,0,8,4);EB(3,3,8,6,c);EB(9,n?0:1,5,5,'#7a7088');P(12,n?1:2,INK);pg(INK,13,n?2:3,15,n?3:4,13,n?4:5);tl(c,2,4,6,0,8);R(6,9,1,2,INK);R(8,9,1,2,INK)});
/* koli: Worli Koliwada baja al muelle. Casas de colores, bombil secándose en cañas y la barca con banderines */
const bombil=(x,y,w)=>{R(x,y,w,1,'#8a6a4a');N(fl(w/5),i=>{const a=x+1+i*5,l=8+fl(hs(i,x+y)*2),c=['#f8d0c0','#d8e0e8','#ffe8c8'][i%3],o=sh(c,.4);R(a,y+1,3,l-3,c);R(a+2,y+2,1,l-4,o);R(a+1,y+l-2,1,1,c);R(a,y+l-1,3,1,o);P(a,y+l,o);P(a+2,y+l,o);P(a+1,y+l-5,o);P(a+1,y+2,INK)})};
const casco=(x,y,w,h,q)=>{ // y = quilla
for(let j=0;j<h;j++){const v=j/(h-1),a=x+rd(w*.2*(v**1.5)),b=x+w-rd(w*.08*v*v),c=q[min(q.length-1,fl(v*q.length))];R(a,y-h+j,b-a,1,c)}
pg(q[0],x+w*.3,y-h+1,x,y-h+1,x-w*.05,y-h*1.55,x+w*.03,y-h*1.5);pg(sh(q[0],.15),x+w*.92,y-h+1,x+w,y-h+1,x+w+1,y-h*1.22,x+w*.96,y-h*1.2)};
const barquita=k=>dib('bq'+k,40,34,()=>{const c=[['#6aa8a8','#e8c080','#c87a70'],['#c07088','#e8d0a0','#6a90a8']][k];casco(4,30,32,9,c);R(20,4,1,20,c8);L(20,5,4,17,'#a08a80');L(20,5,37,20,'#a08a80');N(4,i=>pg([CA,TQ,MG,CB][i],17-i*4,8+i*3,14-i*4,10+i*3,16-i*4,12+i*3));R(24,16,9,6,'#d8c8b0');R(26,17,3,3,'#5a5a80');R(2,31,36,1,'#fff0c890')});
const colgando=n=>dib('kol'+n,34,40,()=>{gente(12,39,{sari:MG,top:'#3a8a70',ribete:CB,sk:2,br:n?[[6,2],[10,3]]:[[8,12],[11,9]]});if(n)R(22,19,2,8,'#f4dcd0');else R(23,28,2,7,'#f4dcd0')});
const remienda=n=>dib('rem'+n,30,26,()=>{const y=24;R(13,y-7,9,3,'#5a6a9a');R(20,y-6,3,7,'#5a6a9a');R(20,y,4,2,'#6a4038');gente(12,y+2,{top:CR,sent:1,sk:3,barba:'#d8ccd0',pelo:'#c8c0c8',gorro:'#c84a48',br:n?[[8,8],[12,11]]:[[6,13],[9,12]]});L(n?23:19,n?15:17,n?19:22,20,CB)});
const husmea=n=>dib('hus'+n,26,20,()=>{const c=GT[0],o=sh(c,.35);tl(o,2,20,12,24,8,23,3+n);EB(8,8,14,8,c);Q([[10,n],[13,1-n],[17,n],[20,1-n]],(x,k)=>R(x-1+k*2-1,14,2,5,k?c:o));pg(c,1,5,2,-1,6,3);pg(c,8,3,12,-1,12,6);EB(0,2,13,10,c);EB(0,7,6,4,lt(c,.45));P(1,7,c21);L(3,5,5,5,INK);L(8,5,10,5,INK);R(12,8,2,1,o);R(15,8,2,1,o)});
const banda=(k,n)=>dib('ban'+k+n,76,92,()=>{const [x0,y0,x1,y1]=k?[2,4,57,17]:[72,4,24,78],Y=u=>y0+(y1-y0)*u+22*u*(1-u);for(let i=0;i<=70;i++){const u=i/70;P(x0+(x1-x0)*u,Y(u),c8)}N(8,i=>{const u=(i+.6)/8.4,x=x0+(x1-x0)*u,y=Y(u)+1,q=(i+n)%2*2-1;pg([CA,MG,TQ,CB,c9][i%5],x-3,y,x+4,y,x+q*2,y+9)})});
const K1={w:400,perfil:[[122,-10,20,5],[260,-10,20,5]],lu:[[149,-88,45,16],[14,-78,13,17],[72,-58,12,15],[162,-37,14,14],[352,-24,24,12]],halo:[[20,-70,26,c0],[78,-52,24,c0],[169,-30,28,c0],[116,-40,30,'#ffc070'],[338,-88,26,c10],[364,-18,24,c0]],
fondo(w){LB=LS.koli=[];const A=10,B=20;
// la caleta
N(38,i=>{const x=108+i*7.8,h=9+hs(i,3)*13,c=mix(['#8ac0c0','#e8a0a0','#f0cc80','#c8b0d0','#f0e0c8','#90b088'][fl(hs(i,4)*6)],'#d8b8a0',.42);R(x,-24-h,9,h+4,c);R(x-1,-25-h,11,2,mix('#b86a58','#d8b8a0',.4));if(hs(i,5)>.3)R(x+3,-20-h,2,3,'#8a7888');if(i%6===2){R(x+4,-36-h,1,12,'#a08078');pg('#e09060',x+5,-36-h,x+10,-34-h,x+5,-32-h)}});
R(108,-21,w-108,42,'#78b0b0');R(108,-21,w-108,1,c22);R(108,-20,w-108,6,'#a8c8b8');N(90,i=>{const y=-19+hs(i,11)*36;R(110+hs(i,12)*(w-122),y,4+hs(i,13)*9,1,i%3?'#a8d0c4':i%2?'#5a94a0':'#f8e4b8')});
aire(100,-60,w-100,82,'24');
// casa celeste
muro(4,-90,54,0,'#7cc0cc');tejado(1,-90,60,13);R(4,-48,54,3,CR);R(4,-45,54,1,MO+'50');
vent(14,-78,13,17,{luz:1,c:'#e88a4a',po:1,ab:1,f:()=>{gente(20,-55,{sari:CB,top:MG,sk:1,sent:1});R(14,-61,13,8,'#7cc0cc')}});R(11,-61,19,2,CR);R(11,-59,19,1,MO+'50');
R(37,-78,16,30,c19);R(38,-77,14,29,'#e8b070');pg(MG,38,-77,45,-77,40,-50,38,-50);pg(sh(MG,.2),52,-77,46,-77,50,-50,52,-50);
R(32,-51,28,3,CR);N(9,i=>R(33+i*3,-61,1,10,'#c85a50'));R(32,-62,28,2,'#d87060');maceta(37,-62,c23,MG);
puerta(10,0,15,27,'#e07a4a');R(8,-30,19,1,CB);N(6,i=>EB(8+i*3,-30+(i%2),3,3,i%2?CA:CB));
R(32,-34,22,26,'#3a4a68');N(3,i=>EB(34+i*7,-32+i%2,6,6,[CA,'#e8e0c8','#c84a58'][i]));tl('#d8c8a0',1,36,-26,36,-12);for(let j=0;j<9;j++)N(5,i=>P(34+i*4+j%2*2,-24+j*2,'#6ad0b0'));R(30,-9,26,9,c11);R(30,-10,26,2,CR);
// casa rosa
muro(60,-68,56,0,'#e88a9c');tejado(57,-68,62,11,5,'#b86450');vent(72,-58,12,15,{luz:1,c:AZ,po:1});vent(98,-58,11,15,{c:AZ,f:()=>{EB(100,-52,9,8,GT[3]);pg(GT[3],100,-49,100,-55,104,-51);pg(GT[3],105,-51,109,-55,109,-49);P(102,-48,INK);P(106,-48,INK)}});
puerta(64,0,14,27,'#3a80a0');R(62,-33,54,2,CR);toldo(82,-32,34,8,'#4a90b0','#a8d8d8',5,2);R(84,-23,30,14,sh('#e88a9c',.4));R(82,-8,36,8,'#b8a090');R(82,-9,36,2,CR);N(4,i=>R(84+i*9,-5,8,4,sh('#b8a090',.18)));
EB(103,-16,15,9,'#3aa088');EB(106,-19,9,8,'#58c0a0');N(14,i=>P(104+hs(i,21)*13,-17+hs(i,22)*8,CR));Q([[105,-11],[115,-12]],(x,y)=>EB(x,y,4,4,CA));
dorm(90,-80,GT[2]);R(104,-90,9,11,'#4a5a78');R(103,-91,11,2,'#7a8aa0');R(106,-79,2,2,MO);
// escalones con macetas
maceta(124,-1,'#3a90a8',CB);maceta(136,6,'#e0a040');
// casa amarilla
muro(146,-54,50,A,'#f4c860');tejado(143,-54,56,11);vent(162,-37,14,14,{luz:1,c:'#3a9088',po:1});R(151,-14,38,24,sh('#f4c860',.45));Q([[156],[185]],x=>R(x,-70,2,8,MO));cart('स्वागत',171,-88,'#2f7888');
// secaderos
Q([[204],[222],[240],[256]],(x,i)=>{cana(x-6,A,x+6,-64,'#a07848');cana(x+6,A,x-6,-64,'#b8884c')});N(4,i=>{const y=-54+i*14;bombil(200,y,60);cana(196,y-1,264,y-1,'#a87c48')});

R(200,A-3,60,3,'#3a8a90');N(20,i=>P(201+i*3,A-2-i%2,'#a8e0d0'));
// la barca varada
Q([[312],[366]],x=>{pg('#8a6048',x-6,B,x+6,B,x+3,B-9,x-3,B-9);R(x-8,B-2,16,2,'#6a4840')});
casco(290,B-4,100,26,[c24,c24,'#ffc048',c25,c25,'#b84848']);R(294,-9,96,2,CR);R(290,-8,102,1,MO+'60');N(8,i=>EB(306+i*10,-3,5,5,i%2?CR:MG));N(12,i=>R(300+i*8,4+i%3*2,5,1,'#ffffff40'));N(9,i=>R(303+i*9,-14,1,6,PI1));R(300,-15,50,1,CR);
N(7,i=>EB(286+i*3,-21+rd(4*sin(i*.5)),4,4,i%2?CB:CA));gente(330,-10,{top:TQ,sk:3,gorro:'#c84a48',br:[[-7,3],[8,12]]});N(8,i=>P(321+i%2-rd(i*.4),-24+i,CR));R(300,-13,48,6,c24);R(294,-9,96,2,CR);
R(348,-28,32,20,c12);R(376,-28,4,20,sh(c12,.2));R(345,-31,38,4,'#38a898');R(345,-31,38,1,'#a8f0e0');R(352,-24,24,12,c6);Q([[359],[367]],x=>R(x,-24,2,12,c12));michi(364,-8,{c:GT[1],gorro:CR,sit:1});R(352,-12,24,4,c12);
R(337,-104,3,96,c7);R(339,-104,1,96,'#7a5048');R(326,-78,24,2,c7);foco(337,-90);EB(309,-20,24,14,'#e8803a');EB(313,-24,14,10,'#ffa050');N(26,i=>P(311+hs(i,25)*20,-20+hs(i,26)*11,i%2?CR:'#b85838'));Q([[311,-13],[322,-20],[329,-13]],(x,y)=>EB(x,y,4,4,CB));
// cierres
R(w-6,-92,3,112,c26);R(w-4,-92,1,112,'#7a5048');R(w-8,B-6,8,6,'#9a8a90');EB(w-9,-99,9,9,CB);R(w-6,-102,3,3,CR);R(0,-112,4,112,c1);R(3,-112,1,112,MO);R(-2,-104,8,2,c1);
tl(MO,1,3,-103,60,-93,118,-96,150,-84);tira(118,-60,146,-52,3,7);R(116,-98,3,98,c1);R(112,-94,11,2,c1);
aire(-24,-180,w+48,206,'16');aire(280,-34,116,56,'10');aire(146,-24,56,36,'2c');
// la señora koli vuelve de la subasta con el canasto lleno
gente(271,15,{sari:'#3a9a68',top:MG,ribete:CB,sk:2,d:-1,can:(x,y)=>{canasto(x,y,17);N(4,i=>EB(x-7+i*4,y-9+i%2,5,4,['#c8d8e0','#f0b0a8'][i%2]))},br:[[-5,1],[4,13]]});
gente(322,B,{ch:1,top:CR,bot:'#4a70a0',sk:2,atras:1,br:[[-4,3],[5,11]]});R(317,B-15,2,4,CB);R(330,B-6,7,6,c25);R(330,B-6,7,1,CR)},
piso(w,h){ // el muelle de basalto, con el mar entre los arcos
R(0,3,w,h,'#3f8a98');for(let y=30;y<h;y++){R(0,y,w,1,mix('#3f8a98','#2c4478',clamp((y-30)/80,0,1)))}
N(rd(w/3),i=>{const y=34+hs(i,31)*(h-40);R(hs(i,32)*(w-14),y,5+hs(i,33)*9,1,mix('#6ab8b8','#3f6a98',clamp((y-30)/70,0,1)))});
for(let k=0;k<5;k++){const x=k*80;R(x,3,14,h,'#8a7684');for(let y=6;y<h;y+=8){R(x+(y%16?0:7),y,6,7,'#a08c94');R(x+(y%16?8:0),y,5,7,'#94808c')}N(10,i=>EB(x+hs(i,k)*11,40+hs(i,k+3)*30,3,3,i%2?'#4a5868':'#6a8a68'));R(x+13,3,1,h,MO)}
for(let x=14;x<w;x++){const u=((x%80)-47)/33;if(x%80<14)continue;const a=15+rd(16*u*u);R(x,3,1,a,'#94808c');if((x%80)%9===0)R(x,8,1,a-5,'#7a6880');R(x,3+a,1,2,'#5a4a64');P(x,2+a,'#b8a4a4')}
for(let i=0;i<w/18;i++)R(i*18,4,17,6,i%3?'#c0aca4':'#b4a09c');R(0,10,w,1,'#7a6878');R(0,0,w,1,c27);R(0,1,w,1,'#f4dcb4');R(0,2,w,1,'#c89c80');
// lo que pasa abajo: cardumen, pulpo con zapatos sueltos y michi buzo
N(9,i=>{const x=30+i*5+hs(i,41)*4,y=40+hs(i,42)*14;EB(x,y,6,3,c28);P(x+6,y,c28);P(x+6,y+2,c28);P(x+1,y+1,INK)});
{const x=126,y=54,c='#d87898';N(5,i=>tl(sh(c,i%2?.2:0),2,x-5+i*3,y+7,x-8+i*4,y+11,x-9+i*4.6,y+13+i%2));EB(x-6,y-2,13,11,c);R(x-3,y+2,2,2,INK);R(x+2,y+2,2,2,INK);R(x-5,y-3,11,2,CB);R(x-3,y-5,7,2,CB)}
{const x=212,y=46,c=GT[4];EB(x-2,y,17,7,'#e8a040');EB(x+14,y+1,8,4,c);pg('#38b0a8',x+21,y+1,x+28,y-2,x+28,y+6,x+21,y+4);pg(c,x-9,y,x-9,y-6,x-4,y-3);pg(c,x-3,y-3,x+2,y-6,x+2,y);EB(x-10,y-4,13,10,c);R(x-9,y,11,4,'#bff0ec');R(x-7,y+1,1,2,INK);R(x-2,y+1,1,2,INK);R(x+1,y-8,2,7,CR);N(4,i=>EB(x+3+i%2*3,y-14-i*5,3,3,'#a8e0e0'))}
EB(276,60,18,8,c29);EB(280,58,12,7,'#c8b888');P(274,63,INK);EB(271,60,6,5,c29);Q([[280,67],[290,67]],(x,y)=>pg(c29,x,y,x+5,y,x-1,y+4));
N(5,i=>{const x=340+i*8,y=50+sin(i*2)*8;EB(x,y,7,5,CA);R(x+2,y,1,5,CR);pg(CA,x+6,y+2,x+9,y,x+9,y+4);P(x+1,y+1,INK)})},
vivo(w,t){N(2,k=>D(barquita(k),k?270:112,(k?-46:-32)+sin(t*1.3+k*2)*1.4));const n=fl(t*3)%2;D(banda(0,n),264,-104);D(banda(1,n),338,-104);
D(remienda(fl(t*2.4)%2),84,-33);D(colgando(fl(t*1.6)%2),203,-30);
D(husmea(fl(t*3)%2),236+rd(2*sin(t)),-9);
D(cuervo((t*.9)%1<.2?1:0),58,-103);D(cuervo((t*.9+.5)%1<.2?1:0),352,-42);luz('koli',K1,t)},
piezas:[{x:150,f:()=>S(52,54,()=>{ // cajones de pescado del muelle
const caj=(x,y,w,h,c)=>{R(x,y,w,h,c);R(x,y,w,2,lt(c,.4));R(x+w-4,y,4,h,dk(c,.2));for(let i=4;i<w-6;i+=7)R(x+i,y+7,4,h-11,dk(c,.45));R(x,y+h-2,w,2,dk(c,.35))};
caj(0,29,26,25,'#2f8ae0');caj(26,29,26,25,'#ff7a3c');R(0,27,52,3,CR);R(0,27,52,1,CM);caj(18,5,30,22,'#f8c030');R(17,3,32,3,CR);R(17,3,32,1,CM);Q([[5,40],[30,40]],(x,y)=>{EB(x,y,13,6,'#c8f0f0');pg('#c8f0f0',x+12,y+3,x+17,y,x+17,y+6);P(x+2,y+2,INK)})}),pl:[[0,18,27],[18,50,51]]}],
obst:[
{b:'st',x:64,f:()=>S(20,14,()=>{ // cajón de hielo
R(0,5,20,9,'#e83c50');R(0,5,20,2,'#ff8a90');R(17,5,3,9,'#a82440');R(5,8,9,3,CM);N(5,i=>pg(i%2?'#e8fcff':'#90e0f8',i*4,5,i*4+1,1+i%2,i*4+4,i%3,i*4+4,5));EB(7,-0,9,5,'#5a78c8');pg('#5a78c8',14,2,18,-1,18,4);P(9,2,CM)})},
{b:'wk',n:2,v:28,fps:7,x:226,hb:[16,9],f:i=>S(20,12,()=>{ // cangrejo de las rocas
const c='#ff5038',o='#b82438';Q([[3],[7],[11],[15]],(x,k)=>L(x,8,x+((i+x)%2?-2:2),11,o,2));EB(3,3,14,8,c);R(6,4,7,1,'#ffb090');R(7,0,1,3,o);R(11,0,1,3,o);R(6,0,2,2,CM);R(11,0,2,2,CM);P(6,1,INK);P(11,1,INK);const k=i?0:1;EB(-1,1+k,5,5,c);EB(16,2-k,5,5,c);P(1,1+k,o);P(18,2-k,o)})},
{b:'fl',n:2,v:52,fps:6,y:[7,9],x:316,hb:[17,9],f:i=>S(22,14,()=>{ // cuervo que se lleva un pescadito
const c='#5a4a9a';pg(c,9,6,i?8:10,i?13:0,17,i?12:0,16,6);pg('#8a78d8',10,6,i?10:12,i?11:2,15,6);EB(6,4,12,7,c);pg(c,16,6,22,4,22,9);EB(3,2,8,7,c);R(5,7,5,2,'#a898e8');P(5,4,CM);P(4,4,INK);pg(CB,4,5,0,6,4,8);R(-0,7,2,6,'#ffb0a0');R(0,12,3,1,'#ff7a6a')})}
]};

MUM.esc.koli=K1;
/* chowpatty: la playa cuando baja el sol. Bhel puri, molinetes, calesita de mano, burbujas y un Gateway de arena */
const palma=(x,y,h,d)=>{for(let j=0;j<h;j++){const u=j/h,X=x+d*u*u*12;R(X-2+u,y-j,4-rd(u),1,j%5===0?'#8a6a58':'#b08a68');P(X+1,y-j,'#8a6a58')}const X=x+d*12,Y=y-h;N(9,i=>{const a=-PI*.98+i*PI*1.2/8-.3+(i%2)*.12,l=21+hs(i,x)*6;let px=X,py=Y;for(let k=1;k<=l;k++){const u=k/l,qx=X+cos(a)*k,qy=Y+sin(a)*k*.7+u*u*15,c=i%3?'#6a9a60':'#4f8258';R(qx,qy,2,1,'#a8c070');R(qx,qy+1,1,k%2?rd(5*sin(u*PI)+1):rd(3*sin(u*PI)+1),c);px=qx;py=qy}});N(4,i=>EB(X-5+i*3,Y+(i%2)*3,5,5,i%2?'#8aa050':'#c8a050'))};
const aspas=(n,c,k)=>{N(4,i=>{const a=(i+n/2)*PI/2+.2,e=[cos(a),sin(a)],m=5.6;pg(c[i%c.length],k,k,k+e[0]*m,k+e[1]*m,k+(e[0]-e[1])*m*.72,k+(e[1]+e[0])*m*.72)});P(k,k,CR)};
const molino=(n,q)=>dib('mol'+n+q,13,13,()=>aspas(n,[[MG,CB],[TQ,CR],[CA,'#7a68b8'],[c30,CB]][q],6));
const vendmol=()=>{gente(103,0,{top:c31,bot:CR,sk:3,big:1,br:[[-5,13],[7,9]]});R(110,-46,2,46,c26);EB(105,-50,12,20,'#d8b060');N(12,i=>P(106+hs(i,71)*9,-48+hs(i,72)*16,'#a8803c'))};
const MOL=[[111,-56],[101,-50],[120,-50],[99,-40],[121,-40],[104,-32],[117,-31],[110,-44]];
const bhel=n=>dib('bhel'+n,34,32,()=>{gente(15,31,{top:CR,del:1,sk:2,big:1,gorro:CR,br:n?[[7,8],[12,8]]:[[7,12],[12,12]]});const y=n?17:21;pg('#c8d0dc',19,y,31,y,28,y+5,22,y+5);R(19,y,12,1,CR);N(n?7:3,i=>P(21+i*1.4,y-2-(n?(i*3)%7:0),i%3?c22:i%2?'#e05848':'#6aa858'))});
const ANI=['#f4e8d8','#e8a04a','#7ab0c0','#d87890'];
const corcel=(k,d)=>memo('cor'+k+d,()=>{const c=draw(22,40,()=>{const q=ANI[k];R(10,0,1,24,CB);R(9,0,1,24,c32);EB(4,24,13,7,q);tl(q,2,3,26,0,31);pg(q,13,27,15,19,19,19,18,28);EB(15,18,7,5,q);pg(q,15,20,15,16,18,19);P(19,20,INK);R(20,22,2,1,sh(q,.4));tl(sh(q,.4),2,14,20,12,25);Q([[5,2],[8,-1],[13,1],[15,3]],(x,o)=>L(x,29,x+o,34,q,2));R(7,24,7,3,MG);R(7,27,7,1,CB);
 const s=SK[1+k%3],t=[TQ,MG,CB,c30][k];R(8,17,5,8,t);EB(7,10,7,7,s);R(7,10,7,2,c20);R(7,10,2,k%2?7:4,c20);P(11,13,INK);P(13,13,INK);L(11,19,15,21,s,2);R(11,24,2,5,c33)});return d>0?c:flipX(c)});
const gira=n=>dib('gir'+n,24,24,()=>{gente(9,23,{top:CA,bot:c13,sk:3,big:1,br:n?[[8,8],[9,11]]:[[8,11],[9,14]]});R(18,n?10:13,5,2,c8)});
const pompa=k=>dib('pom'+k,12,12,()=>{const r=3+k*2.5;EB(0,0,r*1.6,r*1.6,'#f8d0f0a0');EB(1,1,r*1.6-2,r*1.6-2,'#b8f0f060');R(1+k*.5,1+k*.5,2,1+(k>1),'#ffffff')});
const sopla=n=>dib('sop'+n,22,20,()=>{gente(7,19,{ch:1,top:MG,falda:CB,largo:1,sk:1,br:[[5,11],[7,n?6:7]]});R(15,n?8:9,3,1,TQ);EB(17,n?6:7,4,4,'#c8f0f0a0')});
const arena=(x,y)=>{const a='#e8c080',b='#c8985c',l='#f8dca8';R(x,y-16,30,16,a);R(x+21,y-16,9,16,b+'a0');R(x-1,y-17,32,2,l);R(x+7,y-21,16,5,a);R(x+7,y-21,16,1,l);Q([[x],[x+8],[x+18],[x+26]],(q,i)=>{const h=i%3?25:21;R(q,y-h,4,h-14,a);R(q+3,y-h,1,h-14,b);EB(q-1,y-h-3,6,5,l);P(q+2,y-h-4,b)});R(x+10,y-12,10,12,c14);EB(x+10,y-15,10,8,c14);pg(c14,x+11,y-13,x+15,y-17,x+19,y-13);Q([[x+3],[x+24]],q=>{R(q,y-9,4,9,c34);pg(c34,q,y-9,q+2,y-12,q+4,y-9)});for(let i=0;i<30;i+=3)P(x+i,y-14,b);pg(l,x-5,y,x,y-3,x+30,y-3,x+36,y);R(x+15,y-32,1,8,c34);pg(MG,x+16,y-32,x+22,y-30,x+16,y-28)};
const C1={w:420,perfil:[[118,8,24],[258,-8,24]],lu:[[378,-14,30,11],[14,-60,76,34],[12,-90,80,20],[374,-60,40,14],[330,-48,14,4],[162,-66,74,16]],halo:[[52,-40,52,c15],[198,-52,46,'#ffb880'],[392,-42,40,c15],[110,-42,26,c10]],
fondo(w){LB=LS.chowpatty=[];
// Malabar Hill y el agua
for(let x=0;x<w;x++){const h=9+13*sin(clamp((x-40)/400,0,1)*PI)+2.5*sin(x*.11)+1.5*sin(x*.31);R(x,-38-h,1,h+2,mix('#7a9a78',c35,.45));if(x%3)P(x,-38-h+2,mix('#a0b888',c35,.4))}
N(26,i=>{const x=30+i*15+hs(i,61)*6,h=14+hs(i,62)*22,W0=7+hs(i,63)*5,c=mix(['#f0dcc0','#d8c0c8','#e8c8a8'][i%3],c35,.25),y=-44-8*sin(clamp((x-40)/400,0,1)*PI);R(x,y-h,W0,h,c);R(x+W0-2,y-h,2,h,sh(c,.16));for(let j=3;j<h-4;j+=4)N(2,m=>P(x+1+m*3,y-h+j,hs(i*7+m,j)>.5?'#ffe8a8':'#a890a0'))});
R(0,-37,w,30,'#78b4b0');R(0,-37,w,1,'#fff4d0');R(0,-36,w,5,'#b0d0b8');N(100,i=>{const y=-35+hs(i,64)**1.3*22;R(hs(i,65)*(w-14),y,4+hs(i,66)*10,1,i%3?'#a8d4c8':i%2?'#5898a0':c3)});
for(let x=0;x<w;x++){const a=-14+rd(1.8*sin(x*PI/35)+sin(x*PI/14));R(x,a,1,3,'#f4f4e4');R(x,a+2,1,1,'#c8d8c8');R(x,a+3,1,14,'#c8a888');if((x+rd(a))%7<3)P(x,a+4,'#e8d0b0');R(x,a+8,1,16,'#e4bc84')}N(150,i=>P(hs(i,67)*w,-6+hs(i,68)*12,i%2?'#f8dca8':c11));
// gente con los pies en el agua, de espaldas
gente(126,-14,{atras:1,sari:'#58a878',top:CB,br:[[-5,13],[6,12]]});gente(136,-13,{atras:1,ch:1,top:MG,bot:c31,corto:1,br:[[-4,4],[5,4]]});R(120,-14,22,2,'#a8d4c8');

palma(258,-7,82,-1);palma(306,0,64,1);
// bhel puri
R(10,-66,84,66,'#a8584c');R(14,-62,76,42,'#6a3c50');N(2,j=>{R(14,-50+j*13,76,1,'#c88a68');N(9,i=>{const x=18+i*8.2,y=-50+j*13;if((i+j)%3===2){R(x,y-7,5,7,[CB,TQ,'#d85848'][i%3]);R(x+1,y-8,3,1,CR)}else{EB(x-1,y-6,7,6,'#d8a048');EB(x,y-6,3,3,c10)}})});
R(6,-20,92,20,'#e8c890');for(let i=0;i<10;i++){R(8+i*9,-15,8,12,i%2?'#d84a58':CR);pg(i%2?CB:MG,8+i*9,-9,12+i*9,-14,16+i*9,-9,12+i*9,-4)}R(4,-22,96,3,'#a86a48');R(4,-22,96,1,CR);
pg(c22,12,-22,24,-37,36,-22);N(26,i=>{const v=hs(i,73);P(24+(hs(i,74)-.5)*20*v,-36+v*13,i%2?'#e0c088':'#ffffff')});pg('#f0b838',34,-22,42,-32,50,-22);N(16,i=>{const v=hs(i,75);R(42+(hs(i,76)-.5)*13*v,-31+v*8,2,1,i%2?'#c88828':'#ffe080')});
Q([[79,5],[81,4],[83,3],[85,2],[87,1]],(x,n,j)=>N(n,i=>{EB(x-3+i*4.4-2,-27-j*4,5,5,'#d8943c');P(x-3+i*4.4,-26-j*4,c10)}));Q([[52,'#5a9a50'],[60,'#a8483c'],[68,'#e05848']],(x,c)=>{pg('#c8d0dc',x,-25,x+7,-25,x+6,-22,x+1,-22);EB(x,-28,7,4,c);P(x+2,-27,lt(c,.4))});
toldo(9,-70,86,10,CA,CR,9);R(8,-92,88,23,c16);R(10,-90,84,19,MG);N(13,i=>pg('#e06898',52,-71,14+i*6.4,-90,17+i*6.4,-90));txt('BHEL PURI',53,-85,MO,2,.5);txt('BHEL PURI',52,-86,'#fff0b0',2,.5);N(12,i=>foco(12+i*7.2,-93));N(3,i=>{foco(8,-88+i*7);foco(95,-88+i*7)});
gente(34,0,{atras:1,sari:TQ,top:CA,br:[[-4,13],[6,8]]});gente(46,0,{atras:1,ch:1,top:CR,bot:c33,br:[[-5,3],[5,3]]});michi(66,0,{c:GT[3],atras:1,sit:1});R(93,-6,7,6,'#58a080');
vendmol();
// calesita
const X=198,Y=-8;for(let x=-39;x<=39;x++){const k=1-abs(x)/39,t=Y-58-rd(17*k**.8),c=[MG,CR,CA,CR,TQ,CR,CA,CR][fl((x+39)/9.9)%8];R(X+x,t,1,Y-54-t,x>14?sh(c,.13):c)}N(10,i=>EB(X-40+i*8,Y-57,8,6,i%2?CR:MG));R(X-1,Y-82,3,8,c32);EB(X-2,Y-85,5,5,CB);EB(X-38,Y-4,77,7,'#a86a58');EB(X-38,Y-6,77,7,'#d89a68');EB(X-32,Y-5,65,4,'#e8b888');R(X-39,Y-1,78,2,'#e4bc84');N(9,i=>foco(X-37+i*9.2,Y-59+(i%2)));
// kulfi
R(391,-66,2,66,c26);N(8,i=>pg(i%2?CR:TQ,392,-80,370+i*5.6,-62,375.6+i*5.6,-62));N(8,i=>EB(370+i*5.6,-64,6,5,i%2?CR:TQ));R(391,-83,3,4,CB);
gente(403,-13,{top:c9,sk:2,gorro:CR,d:-1,br:[[-9,8],[-5,12]]});R(374,-20,38,20,'#b8683c');R(374,-20,38,3,'#f0c080');R(376,-15,34,12,'#d8885c');cart('KULFI',393,-14,c16);EB(376,-36,16,17,'#d84848');EB(378,-34,6,10,'#f08070');N(3,i=>R(381+i*4,-31,1,9-i%2*2,'#a83040'));R(376,-27,16,2,CB);R(379,-40,10,5,'#c8885c');R(377,-42,14,2,'#e8b080');EB(380,-46,8,5,'#a86a48');R(383,-47,2,2,CB);Q([[395,'#f8e0b0'],[399,'#a8d090'],[403,'#f8b8a0']],(x,c)=>{pg(c,x,-27,x+3,-27,x+3,-21,x,-21);R(x+1,-21,1,2,MA)});
// Gateway de arena
arena(283,1);gente(316,0,{ch:1,d:-1,top:CB,bot:c33,corto:1,sk:2,br:[[5,8],[3,11]]});michi(272,-4,{c:GT[0],sit:1,gorro:CR,br:[[8,10],[6,13]]});R(279,-7,6,6,'#d84a58');R(279,-8,6,1,CR);
Q([[0],[w-5]],x=>{for(let y=-104;y<0;y+=6)R(x,y,5,6,(y/2)%2?CR:'#d86a58');R(x+4,-104,1,104,MO+'50');EB(x-1,-110,7,7,CB)});tira(96,-90,196,-94,14,9);tira(200,-94,w-3,-102,22,9);
aire(-24,-180,w+48,190,'16');aire(120,-60,40,54,'14')},
piso(w,h){ // arena en capas, con cuevas de cangrejos y cosas perdidas
const f=[[0,'#ecc68a'],[16,'#dcb074'],[38,'#c8965f'],[62,'#a87858'],[90,'#806058']];N(w,x=>f.forEach(([y,c],i)=>{const a=y?y+rd(3*sin(x*PI*(4+i%2*2)/w+i*1.7)+1.4*sin(x*PI*16/w+i)):0;R(x,a,1,h-a,c);if(i)P(x,a,lt(c,.3))}));N(w*1.6,i=>{const y=4+hs(i,81)*(h-4);P(hs(i,82)*w,y,i%3?'#8a605430':'#fff0c0a0')});
R(0,0,w,1,c27);R(0,1,w,1,'#ffe8b8');R(0,2,w,1,'#d8a468');
tl('#6a4a50',5,30,2,34,16,48,26);EB(40,22,44,22,'#6a4a50');EB(44,25,36,17,c36);EB(58,26,8,8,'#ffd08a40');R(61,28,2,3,'#ffe8a8');Q([[50],[68]],x=>{EB(x,33,10,6,c4);P(x+2,32,CR);P(x+7,32,CR);R(x-2,33,3,3,c4);R(x+9,33,3,3,c4)});R(60,36,6,3,MA);R(60,36,6,1,CR);
pg(MG,118,22,128,19,131,29,121,32);R(119,19,10,1,CR);L(140,20,152,32,TQ,2);EB(150,30,7,6,TQ);Q([[186,24],[250,52],[326,20],[392,48]],(x,y)=>{pg('#f8e0c0',x,y+5,x+4,y,x+8,y+5,x+4,y+7);L(x+4,y+1,x+4,y+6,'#d8a080')});
{const x=212,y=26;EB(x,y,20,20,'#8a5a48');EB(x+3,y+3,9,8,'#b88058');N(9,i=>R(x+4+i*1.4,y+8+(i*5)%9,2,1,'#6a4040'));tl(c30,2,x+10,y+1,x+9,y-6,x+4,y-11);tl('#78c070',2,x+10,y,x+13,y-7,x+17,y-9);tl('#8a6054',1,x+10,y+19,x+7,y+27,x+9,y+34);tl('#8a6054',1,x+12,y+19,x+15,y+29)}
{const x=300,y=44;EB(x-6,y-6,60,30,'#8a5a50');EB(x-2,y-3,52,24,c36);R(x+8,y+6,24,12,MA);R(x+8,y+6,24,2,CB);R(x+18,y+9,4,4,CB);N(6,i=>R(x+10+i*4,y+3+i%2,3,3,CB));EB(x+36,y+10,9,7,c4);P(x+38,y+9,CR);P(x+42,y+9,CR)}
N(5,i=>{const x=100+i*13;EB(x,70+i%2*3,9,6,'#c8a088');R(x+2,71+i%2*3,5,1,'#e8c8a8')})},
vivo(w,t){Q([[140,-15],[164,-14],[183,-16],[205,-14],[222,-15],[268,-15]],(x,y)=>R(x+rd(3*sin(t*.8+x)),y+rd(sin(t*.9+x*.1)),9,1,'#fffbe8c0')); // espuma
D(bhel(fl(t*2.6)%2),44,-51);MOL.forEach(([x,y],i)=>D(molino(fl(t*7+i)%2,i%4),x-6,y-6));
const X=198,Y=-8,c=[0,1,2,3,4].map(i=>{const a=t*.75+i*PI*2/5;return[X+cos(a)*30,Y-1+sin(a)*2.4,sin(a),i]}).sort((a,b)=>a[2]-b[2]);let eje=0;const EJ=()=>{R(X-2,Y-55,4,53,c32);R(X-2,Y-55,1,53,CB);eje=1};for(const [x,y,s,i] of c){if(s>0&&!eje)EJ();D(corcel(i%4,s>0?-1:1),x-11,y-39+rd(1.6*sin(t*2+i*2)))}if(!eje)EJ();D(gira(fl(t*3)%2),148,Y-23);
D(sopla(fl(t*1.4)%2),240,-28);N(7,i=>{const u=(t*.13+i/7)%1;al(u>.85?(1-u)*6:1,()=>D(pompa(i%3),262+u*56+8*sin(t+i*2),-24-u*74+4*sin(t*1.3+i)))});
luz('chowpatty',C1,t)},
piezas:[{x:322,f:()=>S(50,54,()=>{ // carrito de cocos verdes
const co=(x,y)=>{EB(x,y,10,10,'#58b848');EB(x+1,y+1,5,5,'#a8e870');R(x+4,y,3,1,'#c8a050')};
R(18,10,28,20,CB);R(18,10,28,2,'#ffe890');R(42,10,4,20,'#d8942a');co(20,16);co(31,16);R(17,3,30,3,CR);R(17,3,30,1,CM);R(17,6,30,5,'#e83c78');for(let i=0;i<30;i+=6)R(17+i,6,3,5,CM);
N(2,i=>co(0+i*8,19));R(0,27,50,3,CR);R(0,27,50,1,CM);R(0,30,50,13,'#1fa0a8');R(0,30,50,2,'#70e0d8');R(46,30,4,13,'#137078');N(5,i=>pg(i%2?CB:'#ff7aa0',4+i*9,37,8+i*9,33,12+i*9,37,8+i*9,41));Q([[4],[34]],x=>{EB(x,41,13,13,c37);EB(x+2,43,9,9,'#5a2c48');R(x+6,42,1,11,c37);R(x+1,47,11,1,c37)})}),pl:[[0,17,27],[17,47,51]]}],
obst:[
{b:'st',x:66,f:()=>S(15,20,()=>{ // molinete clavado en un baldecito de arena
R(7,6,2,9,c3);g.translate(0,-1);pg(c38,7,7,1,7,1,1);pg('#ffd028',8,6,8,0,14,1);pg('#38d0d8',9,7,14,8,14,13);pg('#ff8a2c',7,8,7,13,1,13);R(7,6,2,2,CM);g.translate(0,1);pg('#3a68e0',2,13,13,13,11,20,4,20);R(2,13,11,2,'#90b8ff')})},
{b:'rl',n:8,v:34,fps:9,x:226,hb:[12,12],f:i=>memo('mango',()=>giro(7,(u,v,rr)=>v<-4&&abs(u)<4?(u>0?'#38a848':'#80e058'):v<-2&&abs(u)<1?'#8a5030':u+v>4?'#ff4a48':u+v>1?'#ff8428':u<-2&&v<2?'#fff080':'#ffc020'))[i%8]}, // mango maduro
{b:'hg',x:284,y:[7,7],hb:[15,11],f:()=>S(18,58,()=>{ // campana de bronce del kulfi, con su soga
L(9,0,9,40,c3,2);R(6,0,7,3,'#c8542c');pg(c38,9,40,1,36,2,44);pg(c38,9,40,17,36,16,44);g.translate(0,42);EB(4,0,11,9,c39);R(3,5,13,6,c39);R(1,10,17,3,'#ffe070');R(5,2,2,7,'#fff4b0');R(13,4,3,6,'#d88818');EB(7,12,5,4,'#a8501c')})}
]};
MUM.esc.chowpatty=C1;
/* libreria: libros usados bajo las arcadas de Fort. Sastre, jugos, un árbol de lluvia con ardilla y la casa de galerías de hierro */
const TAP=['#b8505a','#4a7898','#d8a048','#5a8a68','#8a5a88','#e8d8b8','#c87848','#3a6a78'];
const pila=(x,y,w,n,s=0)=>N(n,j=>{const a=fl(hs(s+x,j)*3),l=w-fl(hs(s+x,j+9)*4),c=TAP[fl(hs(s+j,x+2)*8)];R(x+a,y-3-j*3,l,3,c);R(x+a,y-3-j*3,l,1,lt(c,.25));R(x+a+l-2,y-2-j*3,2,1,CR);R(x+a+2,y-2-j*3,1,1,CB)});
const pared=(x,y0,w,y1,s=0)=>{R(x,y0,w,y1-y0,'#5a4050');for(let q=x,i=0;q<x+w-5;i++){const l=min(9+fl(hs(i,s)*5),x+w-q),n=fl((y1-y0-hs(i,s+1)*7)/3);N(n,j=>{const c=mix(TAP[fl(hs(i*31+j,s+2)*8)],'#8a6a68',.18),a=hs(i+j,s+3)>.6?1:0;R(q+a,y1-3-j*3,l-1-a,2,c);R(q+a,y1-1-j*3,l-1-a,1,sh(c,.4));P(q+l-2,y1-3-j*3,CR);if(j%4===i%4)R(q+a+2,y1-3-j*3,3,1,'#f0d088')});q+=l}};
const ojiva=(x,w,ys,al,c,y1=0)=>{for(let i=0;i<w;i++){const d=abs(i+.5-w/2),h=al*rz(max(0,w*w-(d+w/2)**2))/(.866*w);R(x+i,ys-h,1,y1-ys+h,c)}};const rz=Math.sqrt;
const arco=(x,w,ys,al,c)=>{ojiva(x-4,w+8,ys,al+5,PI1);N(13,i=>{const k=(i+.5)/13*2-1,d=abs(k)*(w/2+2),h=(al+3)*rz(max(0,(w+4)**2-(d+(w+4)/2)**2))/(.866*(w+4)),X=x+w/2+k*(w/2+2);if(i%2)R(X-2,ys-h-2,4,5,'#a87868')});ojiva(x-1,w+2,ys,al+1,c17);ojiva(x,w,ys,al,c)};
const sastre=n=>dib('sas'+n,40,32,()=>{gente(11,33,{top:'#7a98b8',bot:c13,sk:2,pelo:'#c8c0c8',lentes:1,big:0,br:n?[[8,13],[13,12]]:[[9,14],[12,13]]});R(16,24,23,2,'#b87850');R(16,24,23,1,'#e0a878');tl(c2,1,19,26,17,31);tl(c2,1,36,26,38,31);EB(24,26,7,6,c2);EB(26,28,3,2,'#b87850');R(20,16,14,3,c2);R(31,18,4,6,c2);R(19,22,16,2,c2);R(20,18,3,4,c2);EB(33,14,6,6,c2);P(n?34:36,n?15:18,CB);R(23,17,6,1,CB);R(21,19+n*2,1,3,'#d0d8e0');pg('#58b0a0',12,24,20,23,18,30,11,29)});
const juguero=n=>dib('jug'+n,30,26,()=>{gente(11,33,{top:'#e8d0a8',sk:3,big:1,br:n?[[8,7],[-5,13]]:[[8,11],[-5,13]]});const y=n?12:16;L(19,y,27,y+2,'#8a92a8',2);R(23,y+2,3,4,'#a8b0c4');EB(21,y+5,7,4,CA);R(21,22,7,4,'#a8b0c4');if(n)R(24,20,1,2,CA)});
const ardilla=(n,d)=>memo('ard'+n+d,()=>{const c=draw(16,12,()=>{const q='#a88868';EB(0,n?0:1,6,8,'#c8b098');EB(1,n?1:2,3,5,c8);EB(4,4,9,5,q);R(5,5,7,1,'#fff0d8');R(5,7,6,1,'#fff0d8');EB(10,2,5,5,q);P(11,1,q);P(13,3,INK);R(6,9,2,n?2:1,q);R(11,9,2,n?1:2,q)});return d>0?c:flipX(c)});
const lee=n=>dib('lee'+n,28,26,()=>{gente(11,24,{top:CR,falda:'#4a6a98',bot:SK[1],sk:1,trenza:1,br:[[6,13],[8,13]]});R(3,11,4,8,'#c85a50');pg(c4,17,12,22,14,22,20,17,18);pg('#f8ecd0',18,11,22,13,n?20:26,n?9:11,n?20:26,n?16:18,22,20,18,18)});
const k0=i=>hs(i,5)*6;
const L1={w:400,perfil:[[172,30,50,5]],lu:[[61,-87,45,24],[116,-86,36,19],[268,-83,48,16],[10,-50,40,44],[62,-50,40,44],[114,-50,40,44],[246,-92,12,20],[326,-92,12,20],[286,-124,12,20],[366,-124,12,20],[24,-116,12,18],[242,-66,72,14]],halo:[[30,-30,38,c15],[82,-30,38,c0],[134,-30,38,'#ffb870'],[252,-82,28,c0],[332,-82,28,c0],[278,-52,40,c15],[292,-114,26,c0],[372,-114,26,c0]],
fondo(w){LB=LS.libreria=[];const Y=-30;
// calle de atrás
Q([[160,40,92],[196,46,106]],(x,l,h)=>{const c=mix('#c8a080','#e8c8a0',.45);R(x,-h,l,h,c);R(x-1,-h,l+2,3,'#f0dcb8');N(5,j=>N(4,i=>{ojiva(x+5+i*10,5,-h+14+j*18,4,'#a88890',-h+22+j*18)}))});
// arcadas góticas de piedra dorada y basalto
muro(0,-130,170,0,PI1);for(let y=-126;y<-4;y+=6)N(11,i=>{if(hs(i,y)>.72)R(max(0,i*15-(y%12?0:7)),y,14,5,hs(y,i)>.5?lt(PI1,.14):sh(PI1,.12))});R(0,-134,172,5,c17);R(0,-129,172,1,MO+'60');N(17,i=>{pg('#e8c088',i*10+1,-134,i*10+5,-141,i*10+9,-134)});R(0,-92,170,3,c17);R(0,-89,170,1,MO+'50');R(0,-62,170,2,'#a87868');
Q([[30,1],[82,0],[134,0]],(x,lz)=>{Q([[-9],[1]],a=>{ojiva(x+a-1,10,-110,8,c18,-95);ojiva(x+a,8,-110,6,lz?c6:'#6a6488',-96);R(x+a+3,-116,1,20,c18);R(x+a,-106,8,1,c18)});EB(x-2,-124,5,5,'#8a6078');P(x,-122,CB);R(x-12,-95,25,2,'#fbe8c8')});gente(134,-84,{sari:CA,top:TQ,sk:1,br:[[-6,11],[6,11]]});R(121,-95,26,2,'#fbe8c8');R(120,-93,28,1,sh(PI1,.3));R(122,-92,24,3,c17);R(122,-89,24,8,PI1);R(122,-89,24,1,MO+'50');
N(3,k=>{const x=10+k*52;arco(x,42,-36,17,['#7a5460','#6a4850','#805058'][k])});Q([[0],[53],[105],[157]],x=>{R(x,-38,9,38,c11);R(x,-38,2,38,'#e8c088');R(x+7,-38,2,38,sh(PI1,.35));R(x-1,-40,11,3,c18);R(x-1,-4,11,4,'#8a7078')});
// 1: el sastre, con rollos de tela y camisas colgadas
R(12,-33,38,1,'#c89060');Q([[14,MG],[24,CR],[35,TQ]],(x,c)=>ropa(x+1,-32,0,c));N(6,i=>{const x=12+i*3;R(x,-12-i%3*2,3,12+i%3*2,[MG,CB,TQ,c9,CA,'#58a878'][i]);R(x,-12-i%3*2,3,1,CR)});cart('TAILOR',31,-52,'#2f6a78');
// 2: libros hasta la bóveda, escalera y un michi que elige
ojiva(62,42,-36,17,'#5a4050');pared(63,-38,40,0,4);pared(70,-47,26,-38,9);Q([[86],[95]],x=>R(x,-40,1,40,c5));for(let y=-36;y<0;y+=6)R(86,y,10,1,c5);michi(80,0,{c:GT[1],gafas:1,top:CR,br:[[7,3],[-6,13]]});cart('पुस्तके',83,-87,c16);
// 3: jugos
N(9,i=>EB(116+i*4,-44+rd(4*rz(abs(i-4)))-3,5,5,i%2?CA:CB));R(116,-33,36,1,'#c89060');N(5,i=>{R(118+i*7,-39,4,6,['#f0a040','#d85870','#a8c858','#f0d060','#c84850'][i]);R(118+i*7,-40,4,1,CR)});
R(112,-14,44,14,'#3a9088');R(112,-15,44,2,CR);cart('JUICE',134,-11,'#f4e8c8','#b84848');Q([[116,3],[118,2],[120,1]],(x,n,j)=>N(n,i=>EB(x+i*5,-20-j*4,5,5,i%2?'#f0a838':'#f8c040')));cart('आंबा',134,-86,'#e08830');
pila(3,0,12,5);pila(54,0,12,7,3);pila(106,0,9,4,5);pila(158,0,13,8,7);dorm(163,-24,GT[2]);
// escalones con pilas de libros a la sombra
N(5,i=>{const x=176+i*10;pila(x,-perfilE(L1,x+5)+1,11,4+(i*3)%4,i+11)});
// galerías de hierro, como la Esplanade Mansion
R(232,-138,164,108,'#d8b088');aire(232,-138,164,108,'20');const H1='#4a8088',H2='#a8d0c8';Q([[-66],[-98],[-130]],(y,j)=>{N(4,i=>{const x=238+i*40,lz=(i+j)%2===0;if(j<2){const yy=y-26;R(x+7,yy-2,16,24,CR);R(x+9,yy,12,20,lz?c6:'#6a5a78');R(x+14,yy,1,20,CR);R(x+9,yy+7,12,1,CR);Q([[x+4],[x+23]],a=>{R(a,yy-1,4,21,'#5a9088');for(let q=0;q<20;q+=2)R(a+1,yy+q,2,1,'#3a6a70')})}})});
gente(249,-68,{top:c9,sk:2,lentes:1,br:[[4,11],[7,11]]});R(254,-80,6,4,CR);gente(330,-66,{sari:'#d85a70',top:CB,sk:1,d:-1,sent:1});gente(290,-98,{top:CB,sk:3,big:1,d:-1});maceta(268,-100,c23,MG);maceta(346,-100,c23,CA);
L(320,-120,354,-120,MO);ropa(322,-120,0,'#e87a90');ropa(334,-120,1,c31);ropa(343,-120,0,CR);
Q([[-66],[-98]],(y)=>{R(230,y,168,3,H2);R(230,y+3,168,2,H1);R(230,y-13,168,1,H1);R(230,y-12,168,1,H2);for(let x=232;x<398;x+=8){L(x,y-11,x+7,y-1,H1);L(x+7,y-11,x,y-1,H1);R(x+3,y-7,2,2,H2)}});R(228,-138,170,5,'#f0d8b0');R(228,-133,170,2,H1);for(let x=230;x<396;x+=5)pg(H2,x,-131,x+4,-131,x+2,-127);N(8,i=>R(232+i*21,-143,12,5,'#e0c098'));
Q([[232],[272],[312],[352],[391]],x=>{R(x,-131,4,101,H1);R(x,-131,1,101,H2);Q([[-131],[-93],[-61]],y=>{pg(H1,x-6,y,x+10,y,x+4,y+7,x,y+7);P(x-2,y+2,H2);P(x+5,y+2,H2)});R(x-1,Y-4,6,4,'#3a6068')});
// planta baja
pared(237,-60,35,Y,21);pared(277,-60,35,Y,33);pared(317,-60,35,Y,45);pared(357,-60,33,Y,57);cart('BOOKS',292,-83,c16,CR,2);N(5,i=>foco(272+i*10,-85));
R(247,Y-26,20,26,c36);R(248,Y-7,14,7,MA);R(248,Y-8,14,2,'#d89a68');gente(256,Y-2,{top:CR,bot:c13,sk:3,big:1,lentes:1,sent:1,br:[[6,11],[8,11]]});pg('#f4e4c0',262,Y-13,267,Y-15,267,Y-9,262,Y-7);pg(CR,267,Y-15,272,Y-13,272,Y-7,267,Y-9);R(251,Y-7,8,3,c13);pila(236,Y,12,5,2);
gente(386,Y,{top:'#58a0a8',bot:c19,sk:1,d:-1,br:[[-6,10],[-7,12]]});R(389,Y-14,5,9,'#d86a48');R(376,Y-13,6,4,CR);
// árbol de lluvia
{const q=c1,o='#5f4658';pg(q,190,-6,196,-40,190,-84,199,-88,204,-52,210,-92,218,-88,212,-40,220,-14,214,-20,200,-12);pg(o,207,-46,212,-86,218,-88,212,-40,220,-14,212,-19);N(16,i=>R(195+hs(i,91)*14,-18-i*2.3,1,4,i%2?o:'#b08a78'));tl(q,4,195,-84,176,-108,140,-122);tl(q,4,213,-88,236,-112,276,-124);tl(q,3,200,-84,205,-130);
 N(3,j=>N(34,i=>{const u=(i+hs(i,92+j))/17-1,x=203+u*104,y=-122+j*-9-13*(1-u*u)+hs(i,93+j)*7,r=(9+hs(i,94+j)*6)*(1-abs(u)*.25),c=['#4a7452','#5a8a58','#6c9c5c'][j];EB(x-r,y-r*.5,r*2,r,c);N(5,k=>{const a=hs(i*9+k,j)*2-1;R(x+a*r*.7,y-r*.42+hs(k,i+j)*r*.4,2,1,lt(c,.28))});R(x-r*.4+k0(i),y+r*.3,3,1,sh(c,.3))}));N(20,i=>{const u=i/10-1+hs(i,97)*.08,x=203+u*96,y=-140-11*(1-u*u)+hs(i,98)*20;EB(x-2,y-2,5,4,'#f0a0b8');R(x-1,y-2,3,1,'#ffe0e8')})}
N(13,i=>{const x=112+i*15+hs(i,99)*6,y=-64+hs(i,100)*52;if(x<172||x>222)EB(x,y,5,3,'#fff0b040')});
R(0,-128,3,128,c11);R(w-3,-138,3,108,H1);
dorm(374,-78,GT[4]);aire(-24,-180,w+48,190,'14');aire(312,-62,78,32,'26')},
piso(w,h){ // vereda de basalto; abajo, raíces, el sótano de los ratones de biblioteca
R(0,3,w,h,'#5a4658');N(rd(w*h/90),i=>R(hs(i,101)*w,18+hs(i,102)*(h-18),3+hs(i,103)*7,1,i%3?'#6e566a':'#48384e'));for(let j=0;j<2;j++)for(let i=0;i<=w/14;i++)R(max(0,i*14-j*7),3+j*6,min(13,w),5,mix('#a898a0','#8a7a8c',hs(i,j+104)));R(0,15,w,2,'#48384e');for(let x=0;x<w;x++){const a=62+rd(3*sin(x*PI/50)+2*sin(x*PI/20));R(x,a,1,h-a,c14);P(x,a,'#a07a68')}N(60,i=>EB(hs(i,105)*w,68+hs(i,106)*(h-70),4+hs(i,107)*7,3,i%2?'#8a6a64':'#664a54'));
let p=perfilE(L1,0);for(let x=0;x<w;x++){const q=perfilE(L1,x+.5);if(rd(q)!==rd(p)){R(x-1,2,2,14,'#d8c0b0');R(x+1,2,1,14,'#6a5668')}p=q}
Q([[-34,46],[-22,60],[-10,38],[4,70],[16,48],[30,58],[42,34]],(a,l,i)=>{let x=204+a*.6;for(let k=0;k<l;k++){x+=a*.008+.7*sin(k*.22+i*2);R(x,16+k,k<l*.4?3:k<l*.8?2:1,1,i%2?'#a07a68':c1);if(k%13===9)L(x,16+k,x+(i%2?5:-5),21+k,c1)}});
// más hondo, el metro nuevo, que en Mumbai va por acá abajo
Q([[10,150],[240,148]],(x,l,k)=>{R(x-3,63,l+6,h-63,c1);R(x,66,l,30,'#e0d0c0');for(let i=0;i<l;i+=6)R(x+i,66,1,30,'#c8b4b0');for(let y=70;y<96;y+=6)R(x,y,l,1,'#c8b4b0');R(x,66,l,3,c13);for(let i=12;i<l-16;i+=34)R(x+i,68,16,2,c3);
R(x,76,l,18,'#d8e8ec');R(x,76,l,2,'#ffffff');R(x,89,l,3,'#2f9a98');R(x,94,l,3,c2);for(let i=5,j=0;i<l-8;i+=13,j++){const p=j%4===2;R(x+i,p?78:80,10,p?15:8,p?c13:c6);if(p)R(x+i+5,78,1,15,'#d8e8ec');else if((j+k)%5===3){EB(x+i+1,80,8,8,GT[j%5]);pg(GT[j%5],x+i+1,83,x+i+1,78,x+i+4,81);pg(GT[j%5],x+i+6,81,x+i+9,78,x+i+9,83);P(x+i+3,84,INK);P(x+i+6,84,INK)}else{EB(x+i+2,81,5,6,SK[1+(j+k)%3]);R(x+i+2,80,5,2,c20)}}
R(x,97,l,3,c1);for(let i=0;i<l;i+=7)R(x+i,97,4,3,c20);for(let y=100;y<h;y+=6)for(let i=(y%12?0:6);i<l;i+=13)R(x+i,y,min(12,l-i),5,hs(i,y)>.5?'#6e566a':'#64506a')});
const sot=(x,y,l,a)=>{R(x-2,y-2,l+4,a+4,c1);R(x,y,l,a,'#4a3650');EB(x+l/2-14,y-2,28,a,'#ffd08a28');EB(x+l/2-7,y,14,a*.6,'#ffd08a38');R(x+l/2,y,1,5,MO);EB(x+l/2-2,y+4,5,5,LU)};const raton=(x,y,c,d=1)=>{EB(x-3,y-6,7,6,c);EB(x-2+d*2,y-9,5,5,c);EB(x-3+d*2,y-11,3,3,c40);EB(x+1+d*2,y-11,3,3,c40);P(x+d*3+(d>0?0:1),y-7,INK);tl(c40,1,x-d*3,y-1,x-d*7,y-2,x-d*8,y-4)};
sot(24,24,84,30);pared(26,34,20,54,71);pared(88,30,18,54,75);raton(58,54,'#c8b8c0');pg(CR,62,47,68,45,68,51,62,53);raton(78,54,'#a89098',-1);R(66,51,6,3,TAP[0]);R(65,48,8,3,TAP[1]);EB(67,44,4,4,CB);
sot(270,26,96,30);pared(272,32,26,56,81);pared(340,36,24,56,85);raton(312,56,'#a89098');pila(318,56,13,3,4);raton(325,47,'#e0d0d0',-1);R(301,42,9,1,CR);raton(305,42,'#c8b8c0');R(303,43,1,13,c5);R(308,43,1,13,c5);for(let y=45;y<56;y+=3)R(303,y,6,1,c5);
R(0,0,w,1,c27);R(0,1,w,1,'#f0dcc0');R(0,2,w,1,'#b89890')},
vivo(w,t){D(sastre(fl(t*5)%2),20,-32);D(juguero(fl(t*2)%2),122,-40);D(lee((t*.5)%1<.15?1:0),291,-54);
{const u=(t*.22)%2,s=u<1?1:-1,x=218+(u<1?u:2-u)*46;D(ardilla((t*.7)%1<.6?fl(t*8)%2:0,s),x-8,(x<236?-93-(x-218):-111-(x-236)*.3)-12)} // la ardilla va y viene por la rama
N(5,i=>{const u=(t*.12+i*.2)%1;R(130+i*36+8*sin(t*1.5+i*2),-104+u*(100-(i>2?30:0)),2,1,i%2?'#f0a0b8':'#a8c86c')});
D(cuervo((t*.8)%1<.2?1:0),358,-153);luz('libreria',L1,t)},
piezas:[{x:322,f:()=>S(52,54,()=>{ // libros atados y una caja llena
const li=(x,y,w,c)=>{R(x,y,w,6,c);R(x,y,w,1,lt(c,.45));R(x+w-5,y+1,4,4,CM);R(x+w-5,y+3,4,1,'#d8b890');R(x+4,y+1,2,5,CB)};
li(1,29,50,'#e83c68');li(0,35,48,'#2f8ae0');li(3,41,48,'#ffa028');li(1,47,50,'#28a088');R(0,27,52,3,CR);R(0,27,52,1,CM);
R(20,9,28,18,'#d88a40');R(20,9,28,2,'#ffc078');R(44,9,4,18,'#a85c28');N(5,i=>{R(23+i*4,13,3,11,['#38b8d8','#ff5a80',c3,'#7a58d0','#58c050'][i]);R(23+i*4,15,3,1,CM)});R(19,3,30,3,CR);R(19,3,30,1,CM);R(21,6,26,3,'#7a58d0');R(41,6,5,3,CM)}),pl:[[0,19,27],[19,49,51]]}],
obst:[
{b:'st',x:62,f:()=>S(16,15,()=>{ // pila de libros atada con piolín
Q([[1,11,14,'#e83c50'],[0,7,14,'#2f9ae8'],[2,3,13,c39],[1,0,12,'#38b868']],(x,y,w,c)=>{R(x,y,w,4,c);R(x,y,w,1,lt(c,.45));R(x+w-3,y+1,3,2,CM)});R(7,0,1,15,CM);R(5,-0,2,1,CM);R(8,0,2,1,CM)})},
{b:'rl',n:8,v:32,fps:9,x:140,hb:[12,12],f:i=>memo('carr',()=>giro(7,(u,v,rr)=>rr<5?'#5a2c48':rr>30?'#ffb040':abs(u)<1.1?'#fff8e0':(u*v>0?'#48d068':'#208848')))[i%8]},
{b:'fl',n:2,v:56,fps:7,y:[7,9],x:286,hb:[17,9],f:i=>S(23,14,()=>{ // loro verde de collar que se lleva un señalador
const c='#48d838';pg('#28a0a8',14,6,23,3,22,8);pg(c,8,6,i?9:11,i?13:-1,17,i?12:1,15,7);pg('#a8f860',9,6,i?11:13,i?11:2,14,6);EB(6,4,12,6,c);EB(2,2,8,7,c);R(8,3,1,6,'#ff5a90');P(4,4,INK);P(5,4,CM);pg('#ff3c48',3,4,0,6,3,8);R(0,8,2,6,CB);R(0,12,2,2,'#e83c68')})}
]};
MUM.esc.libreria=L1;
}
camino(42, { st: 'collar', say: ['MARINE DRIVE', 'MARINE DRIVE', 'MARINE DRIVE'], cartel: ['मुंबई', '#d8a868', '#fff0c0', '#a83068'], base: '#f8d8a0', bajo: '#4a3848',
  salida: () => RK.salida({ wall: '#e8c890', line: '#c09060', cap: '#38a0a0', capS: '#287878', frame: '#fff0d0', door: '#d0407a', plain: 1 }),
  inicio: 'estacion', final: 'marine', mazo: ['flores', 'dhobi', 'cine', 'koli', 'chowpatty', 'libreria'], foto: ['flores', 20], ...MUM });
}
